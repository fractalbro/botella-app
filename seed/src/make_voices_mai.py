# Genera las voces de las personas de ejemplo con MAI-Voice-2.1 de Microsoft (voces neuronales nuevas, 2026).
# Solo para el contenido de prueba: la voz de las personas reales nunca se toca.
#
# Necesita UNA de estas dos claves (en variables de entorno):
#   AZURE_SPEECH_KEY + AZURE_SPEECH_REGION   recurso de Speech en Microsoft Foundry / Azure (ej. eastus)
#   AI_GATEWAY_API_KEY                        Vercel AI Gateway (modelo microsoft/mai-voice-2.1)
# Uso: python3 seed/src/make_voices_mai.py [--peru] [--model mai-voice-2.1|mai-voice-2.1-flash]
#   --peru  además guarda versiones con voces peruanas es-PE (Azure clásico) en seed/v-pe/ para comparar.
# Escribe seed/v/*.mp3, seed/v/peaks.json, seed/src/manifest.json, pixel/v/px-*.mp3, copia a nueva/v y pixel/v,
# actualiza las duraciones de nueva/app.js y el bloque de ejemplo de supabase/schema.sql.
import base64, json, os, re, shutil, subprocess, sys, time, urllib.request, urllib.error
from xml.sax.saxutils import escape
import numpy as np

root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = json.load(open(os.path.join(root, 'seed/src/personas.json')))
V = P['mai_voices']
MODEL = 'mai-voice-2.1'
if '--model' in sys.argv: MODEL = sys.argv[sys.argv.index('--model') + 1]
PERU = '--peru' in sys.argv
EDGE = '--edge' in sys.argv  # voces neuronales gratis del lector de Edge (es-PE Camila y Alex, y otras latinas); no necesita clave
AZ_KEY, AZ_REGION, GW_KEY = os.environ.get('AZURE_SPEECH_KEY'), os.environ.get('AZURE_SPEECH_REGION', 'eastus'), os.environ.get('AI_GATEWAY_API_KEY')
if not (AZ_KEY or GW_KEY or EDGE): sys.exit('Falta AZURE_SPEECH_KEY (con AZURE_SPEECH_REGION) o AI_GATEWAY_API_KEY.')
if EDGE: AZ_KEY = GW_KEY = None; MODEL = 'edge'
if PERU and not AZ_KEY: print('Aviso: las voces es-PE solo salen con la clave de Azure; se omiten.'); PERU = False
SUFFIX = {'mai-voice-2.1': 'MAI-Voice-2.1', 'mai-voice-2.1-flash': 'MAI-Voice-2.1-Flash', 'edge': ''}[MODEL]


def post(url, data, headers, tries=5):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=headers), timeout=90) as r: return r.read()
        except urllib.error.HTTPError as e:
            body = e.read()[:400].decode('utf-8', 'replace')
            if e.code in (429, 500, 502, 503, 504) and i < tries - 1: time.sleep(2 ** i * 2); continue
            sys.exit(f'Error {e.code} del servicio de voz: {body}')
        except urllib.error.URLError:
            if i < tries - 1: time.sleep(2 ** i * 2); continue
            raise


def azure(text, voice, style=None, lang='es-MX'):
    inner = escape(text)
    if style and style != 'neutral': inner = f'<mstts:express-as style="{style}">{inner}</mstts:express-as>'
    ssml = (f'<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="http://www.w3.org/2001/mstts" xml:lang="{lang}">'
            f'<voice name="{voice}">{inner}</voice></speak>')
    return post(f'https://{AZ_REGION}.tts.speech.microsoft.com/cognitiveservices/v1', ssml.encode('utf-8'),
                {'Ocp-Apim-Subscription-Key': AZ_KEY, 'Content-Type': 'application/ssml+xml',
                 'X-Microsoft-OutputFormat': 'audio-24khz-160kbitrate-mono-mp3', 'User-Agent': 'botella-seed'})


def gateway(text, voice, style=None):
    body = {'text': text, 'voice': voice, 'outputFormat': 'mp3'}
    if style and style != 'neutral': body['providerOptions'] = {'azure': {'style': style}}
    r = post('https://ai-gateway.vercel.sh/v4/ai/speech-model', json.dumps(body).encode('utf-8'),
             {'Authorization': f'Bearer {GW_KEY}', 'ai-gateway-protocol-version': '0.0.1', 'ai-speech-model-specification-version': '4',
              'ai-model-id': f'microsoft/{MODEL}', 'Content-Type': 'application/json'})
    return base64.b64decode(json.loads(r)['audio'])


def edge(text, voice):
    import asyncio, edge_tts
    async def go():
        out = b''
        async for ch in edge_tts.Communicate(text, voice).stream():
            if ch['type'] == 'audio': out += ch['data']
        return out
    for i in range(5):
        try:
            out = asyncio.run(go())
            if out: return out
        except Exception as e: print('reintento', voice, e)
        time.sleep(2 ** i * 2)
    sys.exit('No se pudo generar con Edge: ' + voice)


def synth(text, cast, peru=False):
    v = V[cast]
    if EDGE: return edge(text, v['edge'])
    if peru: return azure(text, v['pe'], None, 'es-PE')
    if AZ_KEY: return azure(text, f"{v['mai']}:{SUFFIX}", v.get('style'))
    return gateway(text, v['mai'], v.get('style'))


man = {}
AF = 'highpass=f=70,loudnorm=I=-17:TP=-2,adelay=150,apad=pad_dur=0.3'


def make(key, cast, text, outdir, peru=False):
    raw = synth(text, cast, peru)
    src = f'/tmp/mai-{key}.mp3'; open(src, 'wb').write(raw)
    os.makedirs(outdir, exist_ok=True); mp3 = os.path.join(outdir, key + '.mp3')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', AF, '-ac', '1', '-ar', '24000', '-b:a', '64k', mp3], check=True)
    pcm = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', src, '-f', 'f32le', '-ac', '1', '-ar', '24000', '-'], check=True, capture_output=True).stdout
    os.remove(src)
    x = np.frombuffer(pcm, dtype=np.float32)
    ch = np.array_split(np.abs(x), 28); pk = np.array([c.max() if len(c) else 0 for c in ch]); pk = np.maximum(.12, pk / (pk.max() or 1))
    info = {'secs': max(1, round(len(x) / 24000 + .45)), 'peaks': [round(float(v), 2) for v in pk]}
    if not peru: man[key] = info
    print(('PE ' if peru else '') + key, info['secs'], 's', flush=True)


seed = os.path.join(root, 'seed/v')
for p in P['people']:
    for part in ('say', 'reply', 'intro', 'call'): make(f"{p['id']}-{part}", p['mai'], p[part], seed)
for kind in ('answers', 'planok'):
    for i, a in enumerate(P[kind]): make(f"{'answer' if kind == 'answers' else 'planok'}-{i + 1}", a['mai'], a['say'], seed)
for a in P.get('pixel', []): make(a['id'], a['mai'], a['say'], os.path.join(root, 'pixel/v'))
if PERU:
    pe = os.path.join(root, 'seed/v-pe')
    for p in P['people']: make(f"{p['id']}-say", p['mai'], p['say'], pe, peru=True)

json.dump({k: v for k, v in man.items() if not k.startswith('px-')}, open(os.path.join(root, 'seed/src/manifest.json'), 'w'))
json.dump({f'seed/{k}.mp3': v['peaks'] for k, v in man.items() if not k.startswith('px-')}, open(os.path.join(seed, 'peaks.json'), 'w'), separators=(',', ':'))
# Las versiones elegante (nueva/) y pixel usan copias de algunos audios: se reemplazan las que ya estaban.
for d in ('nueva/v', 'pixel/v'):
    for f in os.listdir(os.path.join(root, d)):
        if f.endswith('.mp3') and not f.startswith('px-') and os.path.exists(os.path.join(seed, f)): shutil.copy(os.path.join(seed, f), os.path.join(root, d, f))
# Duraciones y picos de la elegante (const PK en nueva/app.js).
app = os.path.join(root, 'nueva/app.js'); s = open(app).read()
m = re.search(r'^const PK = (\{.*\});$', s, re.M)
if m:
    pk = json.loads(m.group(1)); pk = {k: [man[k]['secs'], man[k]['peaks']] if k in man else v for k, v in pk.items()}
    s = s[:m.start(1)] + json.dumps(pk, separators=(',', ':')) + s[m.end(1):]; open(app, 'w').write(s)
# Duraciones de la pixel (t: en la lista de botellas).
px = os.path.join(root, 'pixel/index.html'); h = open(px).read()
for a in P.get('pixel', []):
    bid = a['id'][3:]
    h = re.sub(r"(\{ id:'" + bid + r"'[^\n]*?v:')[\w-]+(', t:)\d+", lambda mm: mm.group(1) + a['id'] + mm.group(2) + str(man[a['id']]['secs']), h)
open(px, 'w').write(h)
subprocess.run([sys.executable, os.path.join(root, 'seed/src/make_sql.py')], check=True)
print('Listo:', len(man), 'audios con', MODEL)
