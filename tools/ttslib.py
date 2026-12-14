# Sprachausgabe für die Hördateien: Textnormalisierung (Deutsch), Aussprache-Lexikon, Synthese mit piper
import re, json, sys, os, wave, subprocess, hashlib, unicodedata
import numpy as np
from num2words import num2words
from piper_tts import PiperVoice
from piper_tts.config import SynthesisConfig

SR = 16000
MONATE = 'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember'

def n2w(n):
    return num2words(int(n), lang='de')

def ordw(n, end):
    o = num2words(int(n), lang='de', to='ordinal')        # dritte
    return o + end

def year(n):
    n = int(n)
    if 1100 <= n <= 1999:
        return n2w(n // 100) + 'hundert' + (n2w(n % 100) if n % 100 else '')
    return n2w(n)

ABK = [(r'\bz\. ?B\.', 'zum Beispiel'), (r'\bca\.', 'circa'), (r'\busw\.', 'und so weiter'), (r'\bbzw\.', 'beziehungsweise'),
       (r'\bd\. ?h\.', 'das heißt'), (r'\bu\. ?a\.', 'unter anderem'), (r'\bNr\.', 'Nummer'), (r'\bDr\.', 'Doktor'),
       (r'\bStr\.', 'Straße'), (r'\bTel\.', 'Telefon'), (r'\binkl\.', 'inklusive'), (r'\bevtl\.', 'eventuell'),
       (r'\betc\.', 'et cetera'), (r'(?<=\d) ?km\b', ' Kilometer'), (r'(?<=\d) ?kg\b', ' Kilogramm'), (r'(?<=\d) ?(m²|qm)', ' Quadratmeter'),
       (r'(?<=\d) ?%', ' Prozent'), (r'(?<=\d) ?€', ' Euro'), (r'(?<=\d) ?°C?', ' Grad'), (r' & ', ' und ')]

def normalize(t):
    t = unicodedata.normalize('NFC', t)
    t = t.replace(' ', ' ').replace('„', '').replace('“', '').replace('”', '').replace('"', '').replace('‚', '').replace('‘', '')
    t = re.sub(r'\s*[–—]\s*', ', ', t).replace('…', ', ').replace('...', ', ')
    t = re.sub(r'\(([^)]*)\)', r', \1,', t)
    for p, r in ABK: t = re.sub(p, r, t)
    # Uhrzeiten
    t = re.sub(r'\b(\d{1,2})[.:](\d{2}) Uhr\b', lambda m: f"{n2w(m[1])} Uhr {n2w(m[2])}" if int(m[2]) else f"{n2w(m[1])} Uhr", t)
    t = re.sub(r'\b(\d{1,2}) Uhr (\d{1,2})\b', lambda m: f"{n2w(m[1])} Uhr {n2w(m[2])}", t)
    # Datum: 3.10.2024 / 3.10.
    # Ordnungszahlen: am 9. November, der 3. Oktober, bis zum 20.
    t = re.sub(r'\b((?i:vom|am|zum|beim|im|dem|den|des|seit dem|ab dem)) (\d{1,2})\.(?= |$|[,?!])', lambda m: f"{m[1]} {ordw(m[2], 'n')}", t)
    t = re.sub(r'\b(bis|und) (\d{1,2})\. (?=' + MONATE + ')', lambda m: f"{m[1]} {ordw(m[2], 'n')} ", t)
    t = re.sub(r'\b([Dd]er|[Dd]ie|[Dd]as) (\d{1,2})\. (?=[A-ZÄÖÜ])', lambda m: f"{m[1]} {ordw(m[2], '')} ", t)
    t = re.sub(r'\b(\d{1,2})\. (?=(' + MONATE + r')\b)', lambda m: ordw(m[1], 'r') + ' ', t)
    # Jahreszahlen
    t = re.sub(r'\b(1[1-9]\d\d|20\d\d)\b(?! (Euro|Personen|Einwohner|Meter|Kilometer|Plätze|Menschen|Stück|Mitglieder|Besucher))', lambda m: year(m[1]), t)
    # Kommazahlen, Tausenderpunkte
    t = re.sub(r'\b(\d{1,3})\.(\d{3})\b', r'\1\2', t)
    t = re.sub(r'\b(\d+),(\d+)\b', lambda m: n2w(m[1]) + ' Komma ' + ' '.join(n2w(d) for d in m[2]), t)
    t = re.sub(r'\b1 (?=(Euro|Uhr|Kilo|Liter|Meter|Jahr|Monat|Tag|Stück|Prozent|Grad|Kilometer|Zimmer)\b)', 'ein ', t)
    t = re.sub(r'\b1 (?=(Stunde|Minute|Woche|Million|Sekunde)\b)', 'eine ', t)
    t = re.sub(r'\b([A-C])([12])\b', lambda m: f"{m[1]} {n2w(m[2])}", t)
    t = re.sub(r'\d+', lambda m: n2w(m[0]), t)
    for p, r in LEX_RE: t = p.sub(r, t)
    t = re.sub(r'\s+,', ',', t); t = re.sub(r',\s*,', ',', t); t = re.sub(r',\s*([.?!])', r'\1', t)
    return re.sub(r'\s+', ' ', t).strip()

LEX = {}      # Schreibung im Text → Schreibung, die die Sprachausgabe richtig liest
LEX_RE = []
def load_lex(path):
    global LEX, LEX_RE
    LEX = json.load(open(path, encoding='utf-8'))
    LEX_RE = []
    for k in sorted(LEX, key=len, reverse=True):
        v = LEX[k]
        if k.startswith('*'):       # Wortteil (auch in Zusammensetzungen)
            LEX_RE.append((re.compile(re.escape(k[1:])), v))
        else:
            LEX_RE.append((re.compile(r'(?<![A-Za-zÄÖÜäöüß])' + re.escape(k) + r'(?![A-Za-zÄÖÜäöüß])'), v))

VOICES = {}
def voice(name):
    if name not in VOICES:
        VOICES[name] = PiperVoice.load(f'/home/claude/tts/v/voice-de-{name}-low/de-{name}-low.onnx')
    return VOICES[name]

def ipa(v, text):
    return [''.join(s).replace('ç', 'ç') for s in v.phonemize(text)]

# ---- Aussprache: espeak, korrigiert nach Aussprachewörterbuch und Handliste ----
LEXOBJ = None; NOUNS = set(); MISMATCH = []
_ES = {}
def es_word(w):
    if w not in _ES: _ES[w] = ''.join(ipa(voice('thorsten'), w))
    return _ES[w]
def init_lex(manual='/home/claude/analysis/lex_manual.json', texts=()):
    """Lexikon laden; texts = alle Texte (für die Erkennung von Nomen am Satzanfang)"""
    global LEXOBJ
    import pron
    m = json.load(open(manual, encoding='utf-8'))
    LEXOBJ = pron.Lex(es_word, exact=m['exact'], keep=m['keep'])
    for t in texts:
        for s in re.split(r'(?<=[.!?:])\s+', t):
            for w in s.split()[1:]:
                w = w.strip('.,!?;:()')
                if w[:1].isupper(): NOUNS.add(w)
NUMRE = re.compile(r'(hundert|tausend|zehn$|zig$|ßig$)')
def lex_get(core, initial):
    if not core or LEXOBJ is None or NUMRE.search(core): return None
    if core in LEXOBJ.exact: return LEXOBJ.exact[core]
    if initial and core[:1].isupper() and core not in NOUNS:
        lw = core[0].lower() + core[1:]
        if lw in LEXOBJ.D or lw in LEXOBJ.exact or not LEXOBJ.cands(core):
            return LEXOBJ.get(lw)
    return LEXOBJ.get(core)
def ipa_text(v, text):
    """Satzweise Lautschrift; einzelne Wörter werden durch die geprüfte Aussprache ersetzt"""
    sents = [s.strip() for s in ipa(v, text)]
    sents = [s for s in sents if s]
    if LEXOBJ is None: return sents
    raw = text.split(); orth = []; i = 0
    while i < len(raw):          # espeak zieht „es ist“ und „gar nicht“ zu einem Wort zusammen
        a = raw[i].lower(); b = raw[i + 1].lower().strip('.,!?;:') if i + 1 < len(raw) else ''
        if (a == 'es' and b == 'ist') or (a == 'gar' and b == 'nicht'): orth.append(None); i += 2
        else: orth.append(raw[i]); i += 1
    n = sum(len(s.split(' ')) for s in sents)
    if n != len(orth):
        MISMATCH.append(text); return sents
    k = 0; out = []
    for s in sents:
        toks = s.split(' ')
        for j, t in enumerate(toks):
            o = orth[k]; k += 1
            if o is None: continue
            core = o.strip('.,!?;:()')
            r = lex_get(core, j == 0)
            if r:
                m = re.match(r'^(.*?)([.,!?;:]*)$', t)
                toks[j] = r + m.group(2)
        out.append(' '.join(toks))
    return out

MODEL_NFD = True
# Zeichen, die das heutige espeak ausgibt, die diese Stimmmodelle (Piper v0.0.2, 2023) im Training aber nie gesehen haben.
# Nachweis: Die Einbettung des Zeichens im Modell ist unverändert klein (Norm ca. 0,35; trainierte Zeichen ≥ 0,6),
# und die Spracherkennung versteht Wörter mit kurzem ü erst mit dem Ersatz (z. B. 21 → 38 von 43 Wörtern).
MODEL_MAP = {'ʏ': 'y'}
def model_syms(v, s):
    """Lautzeichen so, wie das Stimmmodell sie beim Training bekommen hat: zerlegt (NFD), unbekannte Zeichen fallen weg.
    Wichtig für den ich-Laut: „ç“ wird zu „c“ – das zusammengesetzte Zeichen kennt das Modell nicht.
    Kurzes ü: „ʏ“ wird zu „y“ (siehe MODEL_MAP)."""
    if not MODEL_NFD: return list(s)
    m = v.config.phoneme_id_map
    return [MODEL_MAP.get(c, c) for c in unicodedata.normalize('NFD', s) if c in m]

def synth(name, text, ls=1.0, pause=0.28, ns=None, nw=None):
    """Text (bereits normalisiert) → float32-Signal; Sätze einzeln, mit Pause dazwischen."""
    v = voice(name); out = []
    cfg = SynthesisConfig(length_scale=ls, noise_scale=ns, noise_w_scale=nw, normalize_audio=False)
    for s in ipa_text(v, text):
        ids = v.phonemes_to_ids(model_syms(v, s))
        a = v.phoneme_ids_to_audio(ids, cfg)
        a = np.asarray(a, dtype=np.float32).reshape(-1)
        out.append(trim(a)); out.append(np.zeros(int(SR * pause), np.float32))
    return np.concatenate(out[:-1]) if out else np.zeros(1, np.float32)

def trim(a, thr=0.004, keep=0.03):
    idx = np.where(np.abs(a) > thr)[0]
    if not len(idx): return a
    k = int(SR * keep)
    return a[max(0, idx[0] - k): min(len(a), idx[-1] + k)]

def level(a, target=0.075):
    rms = float(np.sqrt(np.mean(a ** 2))) or 1e-6
    a = a * (target / rms)
    pk = float(np.abs(a).max())
    return a * (0.97 / pk) if pk > 0.97 else a

def pitch(a, f):
    """Stimme leicht verändern (zweite Person gleichen Geschlechts): Tonhöhe ×f, Tempo bleibt."""
    if abs(f - 1) < 1e-3: return a
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', 'pipe:0', '-af',
                        f'asetrate={int(SR * f)},aresample={SR},atempo={1 / f:.5f}', '-f', 'f32le', 'pipe:1'],
                       input=a.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, dtype=np.float32).copy()

def sil(sec): return np.zeros(int(SR * sec), np.float32)

def write_mp3(a, path, kbps=32):
    pcm = (np.clip(a, -1, 1) * 32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', 'pipe:0', '-codec:a', 'libmp3lame',
                    '-b:a', f'{kbps}k', '-ar', str(SR), path], input=pcm, check=True)
