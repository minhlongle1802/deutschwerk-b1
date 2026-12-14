# Kurzes ü im Satz: Werden die Wörter erkannt – mit dem normalen Lautzeichen ʏ und mit dem Ersatz y?
import sys, json, re, time
argv = sys.argv[1:]
sys.argv = ['asr_check.py', '--limit', '0', '--model', 'small']
exec(open('/home/claude/analysis/asr_check.py', encoding='utf-8').read().split('done = set()')[0])
from piper_tts.config import SynthesisConfig
T.init_lex(texts=[l for q in jobs.values() if q['type'] != 'words' for l in q['lines']])
SYM = argv[0] if argv else 'ʏ'; ALT = json.loads(argv[1]) if len(argv) > 1 else {'normal': None, 'Ersatz y': 'y'}
N = int(argv[2]) if len(argv) > 2 else 40
ANY = len(argv) > 3
v0 = T.voice('thorsten'); cand = []
for q in jobs.values():
    if q['type'] not in ('text', 'sent'): continue
    for r in ref_lines(q):
        if not (30 < len(r) < 110): continue
        tw = [w.strip('.,!?;:()') for w in r.split() if (SYM if ANY else 'ˈ' + SYM) in ''.join(T.ipa_text(v0, w.strip('.,!?;:()')))]
        tw = [w for w in tw if len(w) > 3]
        if tw: cand.append((r, tw))
cand = cand[::max(1, len(cand) // N)][:N]
print('Sätze:', len(cand), 'Zielwörter:', sum(len(t) for _, t in cand), flush=True)
cfg = SynthesisConfig(length_scale=1.12, normalize_audio=False)
def syn(v, text, alt):
    out = []
    for s in T.ipa_text(v, text):
        if alt: s = s.replace(SYM, alt)
        out += [T.trim(np.asarray(v.phoneme_ids_to_audio(v.phonemes_to_ids(T.model_syms(v, s)), cfg), np.float32).reshape(-1)), T.sil(0.28)]
    return T.level(np.concatenate(out[:-1]))
for name in ('thorsten', 'kerstin'):
    v = T.voice(name)
    for lab, alt in ALT.items():
        hit = tot = 0; d = n = 0; miss = []
        for r, tw in cand:
            hyp = asr(syn(v, r, alt)); hw = norm(hyp, 1).split()
            x = norm(r).replace(' ', ''); y = norm(hyp, 1).replace(' ', ''); d += Levenshtein.distance(x, y); n += len(x)
            for w in tw:
                tot += 1
                if norm(w) in hw: hit += 1
                else: miss.append(w)
        print(f'{name:9s} {lab:10s} Zielwörter erkannt {hit}/{tot}  Zeichenfehler gesamt {d / n:.3f}  nicht: {" ".join(miss)[:230]}', flush=True)
