"""Narração: transforma texto em áudio (com cache).

Provedores (variável de ambiente TTS):
  edge        (padrão, grátis)  pip install edge-tts      voz: TTS_VOICE (padrão pt-BR-FranciscaNeural)
  elevenlabs  (pago/limitado)   precisa de ELEVENLABS_API_KEY; voz: ELEVENLABS_VOICE_ID
  off         sem narração (os vídeos saem como antes, só com texto)
"""
import asyncio, hashlib, json, os, re, subprocess, html, urllib.request

PROVIDER = os.environ.get('TTS', 'edge')


def clean(text):
    t = html.unescape(re.sub(r'<[^>]+>', '', text))
    return re.sub(r'\s+', ' ', t).strip()


def duration(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True)
    return float(r.stdout.strip())


def _edge(text, path):
    import edge_tts
    voice = os.environ.get('TTS_VOICE', 'pt-BR-FranciscaNeural')
    rate = os.environ.get('TTS_RATE', '+0%')

    async def go():
        await edge_tts.Communicate(text, voice, rate=rate).save(path)
    for tentativa in range(5):   # o serviço às vezes derruba a conexão: tenta de novo
        try:
            asyncio.run(go())
            return
        except Exception as e:
            if tentativa == 4:
                raise
            print(f'  edge-tts falhou ({type(e).__name__}), tentando de novo...', flush=True)
            import time
            time.sleep(3 * (tentativa + 1))


def _eleven(text, path):
    key = os.environ['ELEVENLABS_API_KEY']
    voice = os.environ.get('ELEVENLABS_VOICE_ID', 'pNInz6obpgDQGcFmaJgB')
    model = os.environ.get('ELEVENLABS_MODEL', 'eleven_multilingual_v2')
    req = urllib.request.Request(
        f'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128',
        data=json.dumps({'text': text, 'model_id': model, 'language_code': 'pt'}).encode(),
        headers={'xi-api-key': key, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    with urllib.request.urlopen(req, timeout=120) as r, open(path, 'wb') as f:
        f.write(r.read())


def synth(text, cache_dir):
    """Retorna (caminho_mp3, duração_em_s), ou None se TTS=off."""
    if PROVIDER == 'off' or not text:
        return None
    text = clean(text)
    os.makedirs(cache_dir, exist_ok=True)
    key = hashlib.md5(json.dumps([PROVIDER, os.environ.get('TTS_VOICE'), os.environ.get('ELEVENLABS_VOICE_ID'), os.environ.get('TTS_RATE'), text]).encode()).hexdigest()[:16]
    path = os.path.join(cache_dir, key + '.mp3')
    if not os.path.exists(path) or os.path.getsize(path) == 0:
        tmp = path + '.part.mp3'
        if PROVIDER == 'test':   # só para testar o encadeamento: um bipe com a duração aproximada da fala
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', f'sine=f=440:d={max(1, len(text) / 15):.2f}', '-b:a', '64k', tmp], check=True)
        else:
            (_eleven if PROVIDER == 'elevenlabs' else _edge)(text, tmp)
        os.replace(tmp, path)
    return path, duration(path)


def count_chars(scenes):
    n = 0
    for s in scenes:
        say = s.get('say')
        if isinstance(say, str):
            say = [say]
        for t in say or []:
            n += len(clean(t))
    return n
