# Prüft: Jedes Lautzeichen, das an die Stimmmodelle geht, ist im Modell trainiert (Norm der Einbettung > 0,5).
import sys, json, re, collections, numpy as np, onnx
from onnx import numpy_helper
sys.argv = ['asr_check.py', '--limit', '0']
src = open('/home/claude/analysis/asr_check.py', encoding='utf-8').read()
exec(src[src.index('NOSPK = re.compile'):src.index('def load(f)')], globals())
sys.path.insert(0, '/home/claude/analysis'); import ttslib as T
jobs = json.load(open('/home/claude/tts/work/jobs.json'))
T.init_lex(texts=[l for q in jobs if q['type'] != 'words' for l in q['lines']])
ok = True
for name in ('thorsten', 'kerstin'):
    v = T.voice(name); base = f'/home/claude/tts/v/voice-de-{name}-low/de-{name}-low.onnx'
    emb = next(a for a in (numpy_helper.to_array(i) for i in onnx.load(base).graph.initializer) if a.ndim == 2 and a.shape == (len(v.config.phoneme_id_map), 192))
    cnt = collections.Counter()
    for q in jobs:
        if q['type'] == 'model' and q.get('k2') != 'speak': continue
        for r in ref_lines(q):
            if r:
                for s in T.ipa_text(v, r): cnt.update(T.model_syms(v, s))
    low = [(c, n, round(float(np.linalg.norm(emb[v.config.phoneme_id_map[c][0]])), 2)) for c, n in cnt.items() if np.linalg.norm(emb[v.config.phoneme_id_map[c][0]]) < 0.5]
    print(name, 'Zeichen:', len(cnt), 'davon untrainiert:', low or 'keine'); ok = ok and not low
print('OK' if ok else 'FEHLER')
