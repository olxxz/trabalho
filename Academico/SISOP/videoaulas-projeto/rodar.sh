#!/usr/bin/env bash
# uso: ./rodar.sh roteiro_t1 [--preview 3,4]   (PLANONLY=1 ./rodar.sh roteiro_t1 para só planejar)
cd "$(dirname "$0")"
export PATH="/c/Users/2699/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin:$PATH"
export PYTHONUTF8=1 PYTHONIOENCODING=utf-8
export TTS="${TTS:-edge}" TTS_VOICE="${TTS_VOICE:-pt-BR-FranciscaNeural}"
export OUTDIR="${OUTDIR:-C:/Users/2699/Desktop/Workspace/Academico/SISOP/videoaulas-dubladas}"
exec .venv/Scripts/python.exe engine.py "$@"
