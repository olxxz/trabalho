"""Motor das videoaulas: roteiro (lista de cenas) -> quadros HTML -> MP4.
uso: python3 engine.py roteiro_t1 [--preview N,N,...] [--only i,j]
"""
import asyncio, hashlib, json, os, re, subprocess, sys, html, importlib, shutil
from PIL import Image
from playwright.async_api import async_playwright
import tts

FPS = 30
XF = 0.45            # duração do crossfade
CPS = 20.0           # caracteres por segundo de leitura
BASE = 1.6           # segundos extras por passo
ROOT = os.path.dirname(os.path.abspath(__file__))
OUTDIR = os.environ.get('OUTDIR', os.path.join(ROOT, 'out'))


def fwd(p):
    """Caminho com / (o concat do ffmpeg no Windows se perde com \\)."""
    return str(p).replace('\\', '/')


def load_falas(modname, SC):
    """Junta falas_tN.SAY (uma entrada por cena) nas cenas, como chave 'say'."""
    fname = 'falas_' + modname.split('_', 1)[1]
    try:
        SAY = importlib.import_module(fname).SAY
    except ModuleNotFoundError:
        return
    if len(SAY) != len(SC):
        raise SystemExit(f'{fname}: {len(SAY)} entradas para {len(SC)} cenas')
    for s, say in zip(SC, SAY):
        if say:
            s['say'] = say


def plain(s):
    return html.unescape(re.sub(r'<[^>]+>', '', str(s)))


def rd(*texts, base=BASE, mn=3.0):
    n = sum(len(plain(t)) for t in texts)
    return max(mn, base + n / CPS)


def fr(t):
    return max(1, round(t * FPS)) / FPS


def plan_scene(s):
    """Retorna a lista de tomadas: (args_extra_k, extra, dur, trans)."""
    t = s['type']
    shots = []
    hold = s.get('hold', 0)
    if t in ('cover', 'chapter', 'box'):
        txt = [s.get('title', ''), s.get('sub', ''), s.get('pen', '')] + s.get('body', [])
        shots.append((1, {}, rd(*txt, mn=4.5) + hold, 'x'))
    elif t == 'bullets':
        for k, it in enumerate(s['items'], 1):
            shots.append((k, {}, rd(it, s['title'] if k == 1 else '') + (hold if k == len(s['items']) else 0), 'x'))
    elif t == 'timeline':
        for k, e in enumerate(s['events'], 1):
            shots.append((k, {}, rd(e[0], e[1], e[2], s['title'] if k == 1 else '') , 'x'))
    elif t == 'table':
        for k, r in enumerate(s['rows'], 1):
            shots.append((k, {}, rd(*r, ' '.join(s['head']) if k == 1 else '', s['title'] if k == 1 else ''), 'x'))
        if s.get('foot'):
            shots.append((len(s['rows']) + 1, {}, rd(s['foot']), 'x'))
    elif t == 'cards':
        for k, c in enumerate(s['cards'], 1):
            shots.append((k, {}, rd(*c[:3], s['title'] if k == 1 else '', base=1.8), 'x'))
        if s.get('foot'):
            shots.append((len(s['cards']) + 1, {}, rd(s['foot']), 'x'))
        else:
            shots[-1] = (shots[-1][0], {}, shots[-1][2] + 1.5, 'x')
    elif t == 'share':
        for k, p in enumerate(s['parts'], 1):
            shots.append((k, {}, rd(p[0], s['title'] if k == 1 else '', mn=2.5), 'x'))
        if s.get('foot'):
            shots.append((len(s['parts']) + 1, {}, rd(s['foot']), 'x'))
    elif t == 'vs':
        items = s['a'][1] + s['b'][1]
        for k, it in enumerate(items, 1):
            shots.append((k, {}, rd(it, (s['a'][0] + s['b'][0]) if k == 1 else '', base=1.6, mn=2.4), 'x'))
        if s.get('foot'):
            shots.append((len(items) + 1, {}, rd(s['foot']), 'x'))
    elif t == 'term':
        ps = s.get('ps', '$ ')
        typed = ''
        first = True
        shots.append((1, {'typed': '', 'cursor': True}, 1.0, 'x'))
        for ln in s['lines']:
            kind, text = ln[0], ln[1]
            if kind == 'cmd':
                pre = typed + f'<span class="ps">{html.escape(ln[2] if len(ln) > 2 else ps)}</span>'
                for i in range(1, len(text) + 1, 2):
                    shots.append((1, {'typed': pre + html.escape(text[:i]), 'cursor': True}, 2 / FPS * 1.4, 'cut'))
                typed = pre + html.escape(text) + '\n'
                shots.append((1, {'typed': typed, 'cursor': True}, 0.5, 'cut'))
            elif kind == 'out':
                typed += html.escape(text) + '\n'
                shots.append((1, {'typed': typed, 'cursor': False}, rd(text, base=1.0, mn=1.2), 'cut'))
            elif kind == 'cm':
                typed += f'<span class="cm">{html.escape(text)}</span>\n'
                shots.append((1, {'typed': typed, 'cursor': False}, rd(text, base=1.0, mn=1.5), 'cut'))
        last = shots[-1]
        shots[-1] = (1, last[1], last[2] + 1.5, 'cut')
        if s.get('cap'):
            shots.append((1, dict(last[1], cap=True), rd(s['cap']), 'x'))
    elif t == 'quiz':
        shots.append((1, {}, rd(s['q'], *s['o'], base=1.5), 'x'))
        N = s.get('think', 4)
        for c in range(N, 0, -1):
            shots.append((1, {'count': c, 'of': N}, 1.0, 'cut'))
        shots.append((1, {'reveal': True}, rd(s['e'], base=3.5), 'x'))
    else:
        raise ValueError(t)
    return shots


def build(modname, only=None, preview=None):
    mod = importlib.import_module(modname)
    G0, SC = mod.G, mod.SCENES
    load_falas(modname, SC)
    out = os.path.join(ROOT, 'build', modname)
    os.makedirs(out + '/img', exist_ok=True)
    os.makedirs(out + '/scn', exist_ok=True)
    plans = [plan_scene(s) for s in SC]
    AUD = {}   # (cena, tomada) -> caminho do áudio da narração
    nchar = tts.count_chars(SC)
    if nchar:
        print(f'narração: {nchar} caracteres · provedor {tts.PROVIDER}')
    for i, (s, p) in enumerate(zip(SC, plans)):
        say = s.get('say')
        if isinstance(say, str):
            say = [say]
        if not say or tts.PROVIDER == 'off':
            continue
        xs = [j for j, x in enumerate(p) if x[3] == 'x']
        if len(say) > len(xs):
            raise SystemExit(f'cena {i}: {len(say)} falas para {len(xs)} passos')
        for t, j in zip(say, xs):
            if not t:
                continue
            a = tts.synth(t, os.path.join(out, 'tts'))
            if a:
                k, e, d, tr = p[j]
                lead = XF if tr == 'x' else 0
                p[j] = (k, e, max(d, lead + a[1] + 0.6), tr)
                AUD[(i, j)] = (a[0], lead)
    for p in plans:
        p[:] = [(k, e, fr(d), tr) for k, e, d, tr in p]
    durs = [sum(x[2] for x in p) for p in plans]
    T = sum(durs)
    starts = [sum(durs[:i]) for i in range(len(durs))]
    sect, marks = '', []
    sections = []
    for i, s in enumerate(SC):
        if s['type'] == 'chapter':
            sect = s['title'] if not s.get('short') else s['short']
            marks.append(starts[i] / T)
        sections.append(sect)
    print(f'{len(SC)} cenas · {T/60:.1f} min · {sum(len(p) for p in plans)} tomadas')
    if tts.PROVIDER != 'off':   # tempos de cada cena, para a transcrição .md
        with open(os.path.join(out, 'tempos.json'), 'w', encoding='utf-8') as f:
            json.dump({'starts': starts, 'total': T}, f)
    if preview is not None or os.environ.get('PLANONLY'):
        for i, (s, d) in enumerate(zip(SC, durs)):
            print(f'{i:3d} {s["type"]:9s} {d:6.1f}s  {starts[i]/60:5.2f}  {plain(s.get("title", s.get("q", "")))[:60]}')
        if os.environ.get('PLANONLY'):
            return
    asyncio.run(render_all(G0, SC, plans, sections, marks, out, only, preview))
    if preview is not None:
        return
    encode_all(G0, SC, plans, starts, T, out, only, AUD)


async def render_all(G0, SC, plans, sections, marks, out, only, preview):
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080})
        import pathlib
        await pg.goto(pathlib.Path(ROOT, 'stage.html').as_uri())
        await pg.wait_for_timeout(300)
        bad = []
        for i, (s, plan) in enumerate(zip(SC, plans)):
            s = {k: v for k, v in s.items() if k != 'say'}   # a fala não muda o quadro
            if preview is not None and i not in preview:
                continue
            G = dict(G0, section=sections[i] if s['type'] != 'chapter' else '', marks=marks)
            seen = {}
            for j, (k, extra, d, tr) in enumerate(plan):
                key = hashlib.md5(json.dumps([G, s, k, extra], sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:16]
                path = f'{out}/img/{key}.jpg'
                plan[j] = (k, extra, d, tr, path)
                if preview is not None:
                    if j != len(plan) - 1 and not (s['type'] == 'quiz' and j == 0):
                        continue
                    path = f'{out}/prev_{i:03d}_{j}.jpg'
                    plan[j] = (k, extra, d, tr, path)
                elif os.path.exists(path):
                    continue
                await pg.evaluate('([G,s,k,e]) => show(G,s,k,e)', [G, s, k, extra])
                if not await pg.evaluate('fits()'):
                    bad.append((i, j))
                await pg.screenshot(path=path, type='jpeg', quality=92)
        await b.close()
        if bad:
            print('NÃO COUBE:', bad)


def encode_all(G0, SC, plans, starts, T, out, only, AUD):
    color = G0['color']
    prev_last = None
    files = []
    for i, plan in enumerate(plans):
        sf = f'{out}/scn/{i:03d}.mp4'
        files.append(sf)
        sig = hashlib.md5(json.dumps([[x[4], x[2], x[3], AUD.get((i, j))] for j, x in enumerate(plan)] + [prev_last, starts[i], T, 'a1']).encode()).hexdigest()
        sigf = sf + '.sig'
        if (not only or i not in only) and os.path.exists(sf) and os.path.exists(sigf) and open(sigf).read() == sig:
            prev_last = plan[-1][4]
            continue
        fdir = f'{out}/xf/{i:03d}'
        shutil.rmtree(fdir, ignore_errors=True)
        os.makedirs(fdir)
        entries = []
        last = prev_last
        for j, (k, extra, d, tr, path) in enumerate(plan):
            if tr == 'x' and last and last != path:
                A = Image.open(last).convert('RGB'); B = Image.open(path).convert('RGB')
                n = round(XF * FPS)
                for f in range(1, n + 1):
                    a = f / (n + 1)
                    a = a * a * (3 - 2 * a)
                    fp = f'{fdir}/{j:04d}_{f:02d}.jpg'
                    Image.blend(A, B, a).save(fp, quality=92)
                    entries.append((fp, 1 / FPS))
                entries.append((path, max(1 / FPS, d - n / FPS)))
            else:
                entries.append((path, d))
            last = path
        prev_last = last
        lst = f'{fdir}/list.txt'
        with open(lst, 'w') as f:
            for p, d in entries:
                f.write(f"file '{fwd(p)}'\nduration {d:.5f}\n")
            f.write(f"file '{fwd(entries[-1][0])}'\n")
        dur = sum(d for _, d in entries)
        # trilha de áudio da cena: um pedaço por tomada, com a duração exata da tomada
        alist = f'{fdir}/alist.txt'
        with open(alist, 'w') as af:
            for j, (k, extra, d, tr, path) in enumerate(plan):
                w = f'{fdir}/a{j:04d}.wav'
                if (i, j) in AUD:
                    ap, lead = AUD[(i, j)]
                    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', ap, '-af', f'adelay={int(lead*1000)}|{int(lead*1000)},apad,atrim=0:{d:.5f}', '-ar', '44100', '-ac', '2', w], check=True)
                else:
                    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo', '-t', f'{d:.5f}', w], check=True)
                af.write(f"file '{fwd(w)}'\n")
        awav = f'{fdir}/scene.wav'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', alist, '-c', 'copy', awav], check=True)
        tmp = f'{out}/scn/tmp_{i:03d}.mp4'
        cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst,
               '-f', 'lavfi', '-i', f'color=c={color}:s=1920x10:r={FPS}', '-i', awav,
               '-filter_complex', f"[0:v]fps={FPS},format=yuv420p[b];[b][1:v]overlay=x='-w+w*(t+{starts[i]:.4f})/{T:.4f}':y=H-10:shortest=1,trim=duration={dur:.4f}[v]", '-map', '[v]',
               '-map', '2:a', '-c:a', 'aac', '-b:a', '128k', '-ar', '44100',
               '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', str(FPS), '-g', '120', tmp]
        r = subprocess.run(cmd)
        if r.returncode != 0:
            raise SystemExit(f'ffmpeg falhou na cena {i}')
        os.replace(tmp, sf)
        open(sigf, 'w').write(sig)
        shutil.rmtree(fdir, ignore_errors=True)
        print(f'cena {i} ok ({dur:.1f}s)', flush=True)
    lst = f'{out}/concat.txt'
    with open(lst, 'w') as f:
        for p in files:
            f.write(f"file '{fwd(p)}'\n")
    final = os.path.join(OUTDIR, G0['file'])
    os.makedirs(os.path.dirname(final), exist_ok=True)
    tmpf = final[:-4] + '.tmp.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', tmpf], check=True)
    os.replace(tmpf, final)
    print('pronto:', final)


if __name__ == '__main__':
    sys.path.insert(0, ROOT)
    mod = sys.argv[1]
    only = preview = None
    if '--only' in sys.argv:
        only = set(int(x) for x in sys.argv[sys.argv.index('--only') + 1].split(','))
    if '--preview' in sys.argv:
        v = sys.argv[sys.argv.index('--preview') + 1]
        preview = set(range(1000)) if v == 'all' else set(int(x) for x in v.split(','))
    build(mod, only, preview)
