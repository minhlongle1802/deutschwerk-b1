# Zeilen mit bestimmten Wörtern noch einmal mit dem größeren Erkennungsmodell hören (zeilenweise)
import sys, json, re, collections
argv = sys.argv[1:]
sys.argv = ['asr_check.py', '--limit', '0', '--model', 'small']
exec(open('/home/claude/analysis/asr_check.py', encoding='utf-8').read().split('done = set()')[0])
targets = argv[0].split(','); per = int(argv[1]) if len(argv) > 1 else 6
found = collections.defaultdict(list)
for k, v in man.items():
    if v['ty'] not in ('text', 'sent', 'dik'): continue
    refs = ref_lines(jobs[k])
    if len(refs) != len(v['s']): continue
    for i, r in enumerate(refs):
        ws = set(norm(r).split())
        for t in targets:
            if norm(t) in ws and len(found[t]) < per: found[t].append((k, i))
cache = {}
for t in targets:
    hit = 0; heard = []
    for k, i in found[t]:
        if k not in cache: cache = {k: load(f"{AUD}/{man[k]['f']}")}
        a = cache[k]; st = man[k]['s']; b = [max(0.0, s - 0.12) for s in st] + [len(a) / SR]
        hyp = ' '.join(asr(a[int(c0 * SR):int(c1 * SR)]) for c0, c1 in split_long(a, b[i], b[i + 1]))
        if norm(t) in norm(hyp, 1).split(): hit += 1
        else: heard.append(f'{k}:{i} „{hyp[:70]}“')
    print(f'{t:16s} {hit}/{len(found[t])}  ' + ' | '.join(heard)[:330], flush=True)
# Wortliste: zwei auffällige Abschnitte
for k, lo, hi in (('w9_1', 24, 31), ('w12_2', 8, 15)):
    a = load(f"{AUD}/{man[k]['f']}"); st = man[k]['s']; b = [max(0.0, s - 0.12) for s in st] + [len(a) / SR]; refs = ref_lines(jobs[k])
    print(k, 'soll:', ' '.join(refs[lo:hi + 1])); print('   ist (klein→small):', asr(a[int(b[lo] * SR):int(b[hi + 1] * SR)]), flush=True)
