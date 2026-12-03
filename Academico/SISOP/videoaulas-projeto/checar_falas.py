"""Confere se cada falas_tN.py tem exatamente uma fala por passo com transição."""
import sys, importlib
sys.path.insert(0, '.')
import engine, tts
ok = True
for n in range(1, 7):
    SC = importlib.import_module(f'roteiro_t{n}').SCENES
    SAY = importlib.import_module(f'falas_t{n}').SAY
    if len(SAY) != len(SC):
        print(f't{n}: {len(SAY)} falas x {len(SC)} cenas'); ok = False; continue
    for i, (s, say) in enumerate(zip(SC, SAY)):
        xs = sum(1 for x in engine.plan_scene(s) if x[3] == 'x')
        k = 0 if not say else (1 if isinstance(say, str) else len(say))
        if k != xs:
            print(f't{n} cena {i} ({s["type"]} {s.get("title", "")!r}): {k} falas x {xs} passos'); ok = False
    chars = sum(len(tts.clean(t)) for x in SAY if x for t in ([x] if isinstance(x, str) else x))
    print(f't{n}: {len(SC)} cenas, {chars} caracteres')
print('OK' if ok else 'PROBLEMAS')
