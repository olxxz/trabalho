"""Gera a transcrição .md de uma videoaula: conteúdo de cada slide + narração + tempo no vídeo.
uso: python transcricao.py 1 [2 ...]   (lê build/roteiro_tN/tempos.json, se existir)
"""
import html, importlib, json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ROOT)
OUTDIR = os.environ.get('OUTDIR', os.path.join(ROOT, 'out'))


def md(s):
    # escapa * literais fora de <code> (ex.: crontab), antes de criar os ** do negrito
    partes = re.split(r'(<code>.*?</code>)', str(s))
    s = ''.join(p if p.startswith('<code>') else p.replace('*', '\\*') for p in partes)
    s = re.sub(r'</?b>', '**', s)
    s = re.sub(r'</?i>', '_', s)
    s = re.sub(r'</?code>', '`', s)
    s = re.sub(r'<li>', '\n- ', s)
    s = re.sub(r'<[^>]+>', '', s)
    return html.unescape(s).strip()


def falas(say):
    if not say:
        return []
    return [t for t in ([say] if isinstance(say, str) else say) if t]


def ts(t):
    t = int(t)
    return f'{t // 60:02d}:{t % 60:02d}'


def slide(s):
    t, L = s['type'], []
    if t in ('cover', 'chapter', 'box'):
        for p in [s.get('sub'), s.get('pen')] + s.get('body', []):
            if p:
                L += [md(p), '']
        if L:
            L.pop()
    elif t == 'bullets':
        L += ['- ' + md(i) for i in s['items']]
    elif t == 'timeline':
        L += [f'- **{md(a)}**, {md(b)}: {md(c)}' for a, b, c in s['events']]
    elif t == 'table':
        L.append('| ' + ' | '.join(md(h) for h in s['head']) + ' |')
        L.append('|' + '---|' * len(s['head']))
        L += ['| ' + ' | '.join(md(c).replace('|', '\\|') for c in r) + ' |' for r in s['rows']]
    elif t == 'cards':
        L += [f'- **{md(c[1])}**' + (f' (`{md(c[0])}`)' if c[0] else '') + f': {md(c[2])}' for c in s['cards']]
    elif t == 'vs':
        for nome, itens in (s['a'], s['b']):
            L.append(f'**{md(nome)}**')
            L += ['- ' + md(i) for i in itens]
            L.append('')
    elif t == 'share':
        L += [f'- {md(p[0])}: {p[1]}%' for p in s['parts']]
    elif t == 'term':
        ps = s.get('ps', '$ ')
        L.append('```')
        for ln in s['lines']:
            L.append((ln[2] if len(ln) > 2 else ps) + ln[1] if ln[0] == 'cmd' else ln[1])
        L.append('```')
        if s.get('cap'):
            L.append(md(s['cap']))
    elif t == 'quiz':
        L.append(f'**Pergunta:** {md(s["q"])}')
        L.append('')
        for k, o in enumerate(s['o']):
            L.append(f'- {"ABCD"[k]}) {md(o)}' + ('  ✅' if k == s['a'] else ''))
        L.append('')
        L.append(f'**Resposta: {"ABCD"[s["a"]]}.** {md(s["e"])}')
    if s.get('foot'):
        L.append('')
        L.append(md(s['foot']))
    return L


def gerar(n):
    mod = importlib.import_module(f'roteiro_t{n}')
    SAY = importlib.import_module(f'falas_t{n}').SAY
    G, SC = mod.G, mod.SCENES
    tp = os.path.join(ROOT, 'build', f'roteiro_t{n}', 'tempos.json')
    starts = json.load(open(tp, encoding='utf-8'))['starts'] if os.path.exists(tp) else None
    titulo = md(SC[0]['title'])
    out = [f'# Videoaula {n}: {titulo}', '',
           f'Vídeo: `{G["file"]}` · Transcrição da narração, com o conteúdo de cada slide.', '',
           '> Dica: os tempos `[mm:ss]` mostram onde cada slide começa no vídeo. As perguntas de prova estão marcadas com 📝.', '']
    for i, (s, say) in enumerate(zip(SC, SAY)):
        tempo = f' `[{ts(starts[i])}]`' if starts else ''
        t = s['type']
        if t == 'cover' and i == 0:
            out += [f'_{md(s.get("kick", ""))}_{tempo}', '']
            out += slide(s)
        elif t == 'cover':
            out += ['---', '', f'## {md(s.get("kick", "Fim"))}{tempo}', '', f'**{md(s["title"])}**', '']
            out += slide(s)
        elif t == 'chapter':
            out += ['---', '', f'## Parte {s["n"]}: {md(s["title"])}{tempo}', '']
            out += slide(s)
        else:
            nome = '📝 Pergunta de prova' if t == 'quiz' else md(s.get('title') or s.get('label') or '')
            selo = f' · _{s["stamp"]}_' if s.get('stamp') else ''
            out += [f'### {nome}{selo}{tempo}', '']
            if t == 'box' and s.get('label') and s.get('title'):
                out += [f'_{md(s["label"])}_', '']
            out += slide(s)
        f = falas(say)
        if f:
            out += ['', '🎙️ **Narração:**', '']
            for x in f:
                out += ['> ' + x, '>']
            out.pop()
        out.append('')
    os.makedirs(OUTDIR, exist_ok=True)
    path = os.path.join(OUTDIR, G['file'][:-4] + '.md')
    with open(path, 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(out).rstrip() + '\n')
    print('transcrição:', path)


if __name__ == '__main__':
    for a in sys.argv[1:]:
        gerar(int(a))
