# Narração: como está montado (dez/2026)

- As falas ficam em `falas_t1.py` … `falas_t6.py`: uma entrada por cena do `roteiro_tN.py`, na mesma ordem
  (string = fala no 1º passo · lista = uma fala por passo com transição · None = sem fala).
  O `engine.py` junta essas falas às cenas como `say`. Os roteiros originais não foram mexidos.
- `checar_falas.py`: confere se cada fala bate com um passo (rode depois de editar uma fala).
- `rodar.sh roteiro_tN`: gera o vídeo narrado (voz edge-tts `pt-BR-FranciscaNeural`) em
  `..\videoaulas-dubladas\`. Troque a voz com `TTS_VOICE=pt-BR-AntonioNeural ./rodar.sh roteiro_tN`,
  ou a velocidade com `TTS_RATE=+10%`.
- `transcricao.py N`: gera o `.md` da aula N (slides + narração + tempos) na mesma pasta de saída.
- Mudanças no `engine.py` para Windows: `file://` via pathlib, `/` nas listas do concat, `OUTDIR`,
  e `build/roteiro_tN/tempos.json` com o início de cada cena. O original está em `engine.orig.py`.
- Ambiente: `.venv\` (playwright, pillow, edge-tts), Chromium do Playwright, `node_modules\` (fontes),
  ffmpeg 9.1 do winget (o `rodar.sh` põe no PATH).
