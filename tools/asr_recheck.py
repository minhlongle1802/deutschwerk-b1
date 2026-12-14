# Auffällige Abschnitte der Spracherkennungs-Prüfung noch einmal zeilenweise hören.
# So lässt sich unterscheiden: Fehler der Erkennung im langen Abschnitt – oder wirklich ein Problem in der Tondatei.
# Aufruf: python3 -I asr_recheck.py [Schwelle=0.12]
import sys, json, os
thr = float(sys.argv[1]) if len(sys.argv) > 1 else 0.12
sys.argv = ['asr_check.py', '--limit', '0']
exec(open('/home/claude/analysis/asr_check.py', encoding='utf-8').read().split('done = set()')[0])
OUT = '/home/claude/asr/recheck.jsonl'
rows = [json.loads(l) for l in open(RES, encoding='utf-8') if l.strip()]
flag = [r for r in rows if r['cer'] > thr and r['ty'] != 'model']
seen = set()
if os.path.exists(OUT):
    for l in open(OUT, encoding='utf-8'):
        r = json.loads(l); seen.add((r['id'], r['line']))
out = open(OUT, 'a', encoding='utf-8'); cache = {}; n = 0
print(len(flag), 'auffällige Abschnitte über', thr, flush=True)
for r in flag:
    k = r['id']; v = man[k]; q = jobs[k]
    if k not in cache: cache = {k: (load(f"{AUD}/{v['f']}"), ref_lines(q))}
    a, refs = cache[k]; st = v['s']; dur = len(a) / SR
    if len(st) != len(refs): continue
    b = [max(0.0, s - 0.12) for s in st] + [dur]
    for i in range(r['lines'][0], r['lines'][1] + 1):
        if not refs[i] or (k, i) in seen: continue
        hyp = ' '.join(asr(a[int(c0 * SR):int(c1 * SR)]) for c0, c1 in split_long(a, b[i], b[i + 1]))
        out.write(json.dumps({'id': k, 'ty': r['ty'], 'line': i, 't': [round(b[i], 2), round(b[i + 1], 2)], 'ref': refs[i], 'hyp': hyp, 'cer': cer(refs[i], hyp), 'chunk_cer': r['cer']}, ensure_ascii=False) + '\n'); out.flush(); n += 1
print('fertig:', n, 'Zeilen einzeln geprüft', flush=True)
