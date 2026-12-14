# Auswertung der Spracherkennungs-Prüfung: python3 -I asr_report.py [results.jsonl] [--worst N] [--words]
import sys, json, re, difflib, collections, statistics
sys.path.insert(0, '/home/claude/analysis')
from abdiff import norm, missed
args = sys.argv[1:]
RES = next((a for a in args if a.endswith('.jsonl')), '/home/claude/asr/results.jsonl')
worst = int(args[args.index('--worst') + 1]) if '--worst' in args else 12
rows = [json.loads(l) for l in open(RES, encoding='utf-8') if l.strip()]
from rapidfuzz.distance import Levenshtein
for r in rows:      # Fehlerrate mit der aktuellen Normalisierung neu berechnen
    x = norm(r['ref']).replace(' ', ''); y = norm(r['hyp'], 1).replace(' ', ''); r['cer'] = round(Levenshtein.distance(x, y) / max(1, len(x)), 3)
by = collections.defaultdict(list)
for r in rows: by[r['ty']].append(r)
print(f'{len(rows)} Abschnitte aus {len(set(r["id"] for r in rows))} Dateien')
for ty, rs in by.items():
    n = sum(len(norm(r['ref']).replace(' ', '')) for r in rs)
    w = sum(r['cer'] * len(norm(r['ref']).replace(' ', '')) for r in rs) / max(1, n)
    c = sorted(r['cer'] for r in rs)
    print(f'  {ty:6s} {len(rs):4d} Abschnitte  Zeichenfehler gewichtet {w:.3f}  Median {statistics.median(c):.3f}  >0.15: {sum(x > .15 for x in c):3d}  >0.30: {sum(x > .30 for x in c):3d}  leer: {sum(not r["hyp"].strip() for r in rs)}')
# Wörter, die wiederholt nicht erkannt werden
tot = collections.Counter(); bad = collections.Counter(); heard = collections.defaultdict(collections.Counter)
for r in rows:
    for w in set(norm(r['ref']).split()): tot[w] += 1
    for a, b in missed(r['ref'], r['hyp']):
        for w in set(a.split()):
            bad[w] += 1; heard[w][b[:30]] += 1
if '--words' in args:
    print('Wörter mit wiederholter Abweichung (mind. 3 Vorkommen, mind. 60 % abweichend):')
    out = [(bad[w] / tot[w], tot[w], w) for w in bad if tot[w] >= 3 and bad[w] / tot[w] >= .6 and len(w) > 3]
    for q, n, w in sorted(out, reverse=True)[:70]: print(f'   {w:22s} {bad[w]}/{n}  gehört: {", ".join(k for k, _ in heard[w].most_common(3))}')
print(f'schlechteste {worst} Abschnitte:')
for r in sorted(rows, key=lambda r: -r['cer'])[:worst]:
    print(f"  {r['id']} [{r['ty']}] Zeilen {r['lines']} Fehler {r['cer']}\n     soll: {r['ref'][:260]}\n     ist:  {r['hyp'][:260]}")
