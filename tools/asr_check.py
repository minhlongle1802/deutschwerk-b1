# Hördateien mit Spracherkennung gegenprüfen (Whisper base über sherpa-onnx).
# Aufruf: python3 -I asr_check.py [Typen …] [--limit N] [--ids a,b,c] [--fp32]
# Ergebnis: /home/claude/asr/results.jsonl (eine Zeile je Abschnitt; fortsetzbar)
import sys, json, re, os, subprocess, time
sys.path.insert(0, '/home/claude/analysis')
import numpy as np
import sherpa_onnx
from rapidfuzz.distance import Levenshtein
from num2words import num2words
import ttslib as T

AUD = '/home/claude/site/audio'; WORK = '/home/claude/tts/work'
SR = 16000; MAXLEN = 26.0
man = json.load(open(WORK + '/manifest.json'))
jobs = {q['id']: q for q in json.load(open(WORK + '/jobs.json'))}
args = sys.argv[1:]
types = [a for a in args if not a.startswith('--') and (args.index(a) == 0 or args[args.index(a) - 1] not in ('--limit', '--ids', '--model', '--out'))] or ['text', 'sent', 'dik', 'model', 'clips', 'words']
limit = int(args[args.index('--limit') + 1]) if '--limit' in args else 10 ** 9
only = set(args[args.index('--ids') + 1].split(',')) if '--ids' in args else None
q8 = '' if '--fp32' in args else '.int8'
MODEL = args[args.index('--model') + 1] if '--model' in args else 'base'
MD = f"/home/claude/asr/model{'-small' if MODEL == 'small' else ''}/sherpa-onnx-whisper-{MODEL}"
RES = args[args.index('--out') + 1] if '--out' in args else '/home/claude/asr/results.jsonl'
rec = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f'{MD}/{MODEL}-encoder{q8}.onnx', decoder=f'{MD}/{MODEL}-decoder{q8}.onnx', tokens=f'{MD}/{MODEL}-tokens.txt', language='de', task='transcribe', num_threads=2)

NOSPK = re.compile(r'^(Erstens|Zweitens|Drittens|Viertens|Und viertens|Mein Fazit|Mein Vorschlag|Thema|Interessant ist|Mein Tipp|Positiv|Antwort der Pension|Unser Konzept heißt)$|(^| )[a-zäöü]')
SPK = re.compile(r'^([A-ZÄÖÜ][A-Za-zäöüßÄÖÜ. ]{0,22}):\s+(.*)$')

def word_spoken(w):
    w = re.sub(r' \(Pl\.\)$', '', w)
    m = re.match(r'^(der|die|das) ([^,]+), (.+)$', w)
    if m:
        art, noun, pl = m.groups()
        return f"{art} {noun}, die {pl}." if not pl.startswith('-') and pl != '-' else f"{art} {noun}."
    w = re.sub(r'\s*\([^)]*\)', '', w)
    return w.split(' / ')[0].strip() + '.'

def ref_lines(q):
    ty = q['type']; out = []
    for l in q['lines']:
        if ty == 'text':
            m = SPK.match(l); l = m.group(2) if m and not NOSPK.search(m.group(1)) else l
        elif ty == 'words': l = word_spoken(l)
        out.append(T.normalize(l) if l.strip() else '')
    return out

def load(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)

def pauses(a, minlen=0.18, thr=0.008):
    """Mitten von Pausen (Sekunden) in einem Ausschnitt."""
    n = int(SR * 0.02); k = len(a) // n
    if k < 3: return []
    rms = np.sqrt((a[:k * n].reshape(k, n) ** 2).mean(1)); quiet = rms < thr
    out = []; i = 0
    while i < k:
        if quiet[i]:
            j = i
            while j < k and quiet[j]: j += 1
            if (j - i) * 0.02 >= minlen: out.append((i + j) / 2 * 0.02)
            i = j
        else: i += 1
    return out

def split_long(a, t0, t1):
    """Abschnitt [t0,t1] in Stücke ≤ MAXLEN schneiden, möglichst in Pausen."""
    if t1 - t0 <= MAXLEN: return [(t0, t1)]
    ps = [t0 + p for p in pauses(a[int(t0 * SR):int(t1 * SR)])]
    cuts = []; cur = t0
    while t1 - cur > MAXLEN:
        cand = [p for p in ps if cur + 4 < p <= cur + MAXLEN]
        nxt = cand[-1] if cand else cur + MAXLEN
        cuts.append((cur, nxt)); cur = nxt
    cuts.append((cur, t1)); return cuts

def asr(a):
    if len(a) < SR * 0.3: return ''
    s = rec.create_stream()
    try: s.set_option('max_tokens_per_second', '14')      # kurze Ausschnitte nicht vorzeitig abschneiden
    except Exception: pass
    s.accept_waveform(SR, np.ascontiguousarray(a)); rec.decode_stream(s); return s.result.text.strip()

def num_words(m):
    s = m.group(0)
    try:
        if re.fullmatch(r'\d{1,2}[:.]\d{2}', s):
            h, mi = re.split('[:.]', s); return f" {num2words(int(h), lang='de')} uhr {num2words(int(mi), lang='de') if int(mi) else ''} "
        s2 = s.replace('.', '') if re.fullmatch(r'\d{1,3}(\.\d{3})+', s) else s
        if re.fullmatch(r'\d+,\d+', s2):
            a, b = s2.split(','); return f" {num2words(int(a), lang='de')} komma {' '.join(num2words(int(c), lang='de') for c in b)} "
        n = int(re.sub(r'\D', '', s2))
        if 1100 <= n <= 1999 and re.fullmatch(r'\d{4}', s2): return ' ' + T.year(n) + ' '
        return ' ' + num2words(n, lang='de') + ' '
    except Exception: return ' '

def norm(t, hyp=False):
    t = t.lower().replace('%', ' prozent ').replace('€', ' euro ').replace('&', ' und ')
    t = re.sub(r'\d{1,2}[:.]\d{2}|\d{1,3}(\.\d{3})+|\d+,\d+|\d+', num_words, t).replace('ß', 'ss')
    t = re.sub(r'[^a-zäöü ]+', ' ', t)
    return ' '.join(t.split())

def cer(ref, hyp):
    r = norm(ref).replace(' ', ''); h = norm(hyp, 1).replace(' ', '')
    return round(Levenshtein.distance(r, h) / max(1, len(r)), 3)

done = set()
if os.path.exists(RES):
    for l in open(RES, encoding='utf-8'):
        try: done.add(json.loads(l)['id'])
        except Exception: pass
out = open(RES, 'a', encoding='utf-8'); n = 0; t0 = time.time(); secs = 0
for ty in types:
    for k, v in man.items():
        if v['ty'] != ty or k in done or (only and k not in only): continue
        if n >= limit: break
        q = jobs[k]; refs = ref_lines(q); a = load(f"{AUD}/{v['f']}"); dur = len(a) / SR
        st = v['s']
        if ty == 'model' or len(st) != len(refs):
            groups = [(list(range(len(refs))), 0.0, dur)]
        else:
            b = [max(0.0, s - 0.12) for s in st] + [dur]; groups = []; i = 0
            per = 8 if ty == 'words' else 10 ** 6
            while i < len(refs):
                j = i + 1
                while j < len(refs) and b[j + 1] - b[i] <= MAXLEN and j - i < per: j += 1
                groups.append((list(range(i, j)), b[i], b[j])); i = j
        for gi, (idx, s0, s1) in enumerate(groups):
            ref = ' '.join(refs[i] for i in idx if refs[i])
            if not ref.strip(): continue
            hyp = ' '.join(asr(a[int(c0 * SR):int(c1 * SR)]) for c0, c1 in split_long(a, s0, s1))
            out.write(json.dumps({'id': k, 'ty': ty, 'g': gi, 'lines': [idx[0], idx[-1]], 't': [round(s0, 2), round(s1, 2)], 'ref': ref, 'hyp': hyp, 'cer': cer(ref, hyp)}, ensure_ascii=False) + '\n'); out.flush()
        n += 1; secs += dur
        if n % 10 == 0 or n <= 3: print(f'{n} {k} {dur:.0f}s  gesamt {secs / 60:.1f} min Ton in {(time.time() - t0) / 60:.1f} min', flush=True)
print('fertig:', n, 'Dateien,', round(secs / 60, 1), 'min Ton,', round((time.time() - t0) / 60, 1), 'min Rechenzeit', flush=True)
