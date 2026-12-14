# Zeichenfehlerrate der Spracherkennung je Stimme/Variante in den Hörtexten (Stichprobe, zeilenweise)
import sys, json, re, collections
N = int(sys.argv[1]) if len(sys.argv) > 1 else 60
sys.argv = ['asr_check.py', '--limit', '0']
exec(open('/home/claude/analysis/asr_check.py', encoding='utf-8').read().split('done = set()')[0])
g = {}
src = open('/home/claude/analysis/gen_audio.py', encoding='utf-8').read()
exec(src[src.index('FEM = set('):src.index('def say(')], {'re': re, 'zlib': __import__('zlib'), 'print': lambda *a, **k: None}, g) if False else None
ns = {'re': re, 'zlib': __import__('zlib')}
exec(src[src.index('FEM = set('):src.index('def say(')], ns)
gender, VAR, crc = ns['gender'], ns['VAR'], ns['crc']
items = collections.defaultdict(list)
for k, v in man.items():
    if v['ty'] != 'text': continue
    q = jobs[k]; h = crc(q['id']); turns = []
    for l in q['lines']:
        m = SPK.match(l); turns.append(m.group(1) if m and not NOSPK.search(m.group(1)) else '')
    spk = list(dict.fromkeys(s for s in turns if s)); cnt = {'m': 0, 'f': 0}; vmap = {}
    for i, s in enumerate(spk):
        gg = gender(s, h + i); vmap[s] = VAR[gg][cnt[gg] % 3]; cnt[gg] += 1
    used = set(vmap.values())
    narr = next((x for x in [VAR['mf'[h % 2]][0], VAR['mf'[(h + 1) % 2]][0], VAR['m'][1], VAR['f'][1], VAR['m'][2], VAR['f'][2]] if x not in used), VAR['m'][0])
    for i, s in enumerate(turns): items[vmap.get(s, narr)].append((k, i))
print({f'{a} {b}': len(x) for (a, b), x in items.items()}, flush=True)
refs_cache = {}; res = {}; detail = []
for var, lst in sorted(items.items()):
    pick = lst[::max(1, len(lst) // N)][:N]; d = n = 0; cur = None
    for k, i in pick:
        if cur != k: a = load(f"{AUD}/{man[k]['f']}"); refs = ref_lines(jobs[k]); cur = k
        st = man[k]['s']; b = [max(0.0, s - 0.12) for s in st] + [len(a) / SR]
        if len(st) != len(refs) or not refs[i]: continue
        hyp = ' '.join(asr(a[int(c0 * SR):int(c1 * SR)]) for c0, c1 in split_long(a, b[i], b[i + 1]))
        r = norm(refs[i]).replace(' ', ''); hh = norm(hyp, 1).replace(' ', '')
        dd = Levenshtein.distance(r, hh); d += dd; n += len(r); detail.append({'var': f'{var[0]} {var[1]}', 'id': k, 'line': i, 'cer': round(dd / max(1, len(r)), 3), 'ref': refs[i], 'hyp': hyp})
    res[f'{var[0]} {var[1]}'] = round(d / max(1, n), 4)
    print(f'{var[0]:9s} ×{var[1]:<5} Zeilen {len(pick):3d}  Zeichenfehlerrate {d / max(1, n):.3f}', flush=True)
json.dump({'res': res, 'detail': detail}, open('/home/claude/asr/voice_stats.json', 'w'), ensure_ascii=False, indent=0)
