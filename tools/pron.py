# Aussprache-Lexikon aufbauen: espeak-Aussprache mit dem Wörterbuch abgleichen, Korrekturen als IPA festhalten
import sys, json, re, itertools
sys.path.insert(0, '/home/claude/analysis')
import prondict as P

def lev(a, b):
    if a == b: return 0
    prev = list(range(len(b) + 1))
    for i, ca in enumerate(a, 1):
        cur = [i]
        for j, cb in enumerate(b, 1):
            cur.append(min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (ca != cb)))
        prev = cur
    return prev[-1]
seg = lambda s: s.replace('ˈ', '').replace('ˌ', '')
VOW = 'aeiouɑɛɪɔʊœøʏyəɜɐ'
def add_primary(s):
    if 'ˈ' in s: return s
    m = re.search(f'[{VOW}]', s)
    if not m: return s
    i = m.start()
    if i > 0 and s[i - 1] == 'ˌ': return s[:i - 1] + 'ˈ' + s[i:]
    return s[:i] + 'ˈ' + s[i:]
def demote(s): return s.replace('ˈ', 'ˌ')
def stress_idx(s):
    t, k, n = P.nuclei_e(s); return k, n

STOP = set("""der die das den dem des ein eine einen einem einer eines und oder aber denn weil dass ob wenn als wie in im an am auf aus bei mit nach von vom vor zu zum zur über unter um durch für gegen ohne bis seit
ich du er sie es wir ihr mich dich sich uns euch mir dir ihm ihn ihnen mein dein sein unser euer meine deine seine ihre unsere ist sind war waren bin bist seid hat haben hatte hatten habe hast wird werden wurde wurden
kann können muss müssen will wollen soll sollen darf dürfen mag mögen möchte nicht kein keine auch nur noch schon sehr so da hier dort dann man was wer wo warum ja nein doch mal wieder immer heute jetzt
her hin ab mehr viel alle alles etwas nichts dieser diese dieses jeder jede jedes welche welcher welches sondern also damit dabei dafür dazu davon daran darauf deshalb vorher nachher""".split())
class Lex:
    def __init__(self, espeak, D=None, exact=None, keep=None):
        self.es = espeak; self.D = D or P.load_dict(); self.exact = exact or {}; self.keep = set(keep or [])
        self.cache = {}; self.src = {}
    def cands(self, w):
        out = []
        for k in dict.fromkeys((w, w.lower(), w.capitalize())):
            for p in self.D.get(k, []):
                c = re.sub('ːɜ(?=[ˈˌ]?[aeiouɑɛɪɔʊœøʏy])', 'ːɾ', P.d2e(p, w))
                if c not in out: out.append(c)
            if out: break
        return out
    def split(self, w):
        """Zusammensetzung aus zwei Wörterbuchwörtern (mit Fugen-s/-n/-e)"""
        best = None
        for i in range(3, len(w) - 2):
            a, b = w[:i], w[i:]
            if len(b) < 3: continue
            bc = self.cands(b.capitalize()) or self.cands(b)
            if not bc: continue
            ac = self.cands(a); fug = ''
            if not ac:
                for f, fi in (('s', 's'), ('es', 'əs'), ('n', 'n'), ('en', 'ən'), ('e', 'ə')):
                    if a.endswith(f) and len(a) - len(f) >= 3 and self.cands(a[:-len(f)]):
                        ac = [x + fi for x in self.cands(a[:-len(f)])]; break
            if not ac: continue
            sc = min(len(a), len(b))
            if best is None or sc > best[0]: best = (sc, ac, bc)
        if not best: return []
        return [add_primary(x) + demote(add_primary(y)) for x in best[1][:3] for y in best[2][:3]]
    def get(self, w):
        """→ IPA-Ersatz oder None (espeak bleibt)"""
        if w in self.cache: return self.cache[w]
        r = self._get(w); self.cache[w] = r; return r
    def _get(self, w):
        if w in self.exact: return self.exact[w]
        if w in self.keep or w.lower() in self.keep or len(w) < 3: return None
        e = self.es(w)
        if 'ˈ' not in e or w.lower() in STOP: return None      # Funktionswörter bleiben, wie die Stimme sie kennt
        cs = self.cands(w); src = 'd'
        if not cs and '-' in w:
            parts = w.split('-'); pp = []
            for i, x in enumerate(parts):
                r = self.get(x) or self.es(x)
                pp.append(add_primary(r) if i == 0 else demote(add_primary(r)))
            c = ''.join(pp)
            return c if seg(c) != seg(e) or stress_idx(c)[0] != stress_idx(e)[0] else None
        if not cs: cs = self.split(w); src = 'c'
        self.src[w] = src
        if not cs: return None
        ke, ne = stress_idx(e)
        has_primary = 'ˈ' in e
        for c in cs:
            if seg(c) == seg(e):
                kc, nc = stress_idx(add_primary(c))
                if not has_primary or kc == ke: return None
        c = min(cs, key=lambda c: lev(seg(c), seg(e)) + (0 if stress_idx(add_primary(c))[0] == ke else .5))
        return add_primary(c)
