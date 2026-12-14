# Abgleich der Aussprache (espeak) mit einem Aussprachewörterbuch: Wortakzent und Lautfolge
import re, json, unicodedata
V_E = 'aeiouɑɛɪɔʊœøʏyəɜɐ'
def load_dict(path='/home/claude/dl/ipa-dict/data/de.txt'):
    D = {}
    for ln in open(path, encoding='utf-8'):
        if '\t' not in ln: continue
        w, p = ln.rstrip('\n').split('\t', 1)
        if ' ' in w: continue
        ps = [x.strip().strip('/') for x in p.split(', ')]
        D.setdefault(w, ps)
    return D
def lookup(D, w):
    for k in (w, w.lower(), w.capitalize()):
        if k in D: return D[k]
    return None
def nuclei_d(p):
    """Wörterbuch-IPA → Liste der Silbenkerne (Positionen) und Index der Hauptakzentsilbe"""
    p = unicodedata.normalize('NFD', p)
    p = p.replace('͡', '').replace('ʔ', '').replace('.', '').replace('‿', '')
    toks = []; i = 0; stress_at = None; n = 0
    while i < len(p):
        ch = p[i]
        if ch == 'ˈ':
            if stress_at is None: stress_at = n
            i += 1; continue
        if ch in 'ˌː': i += 1; continue
        nxt = p[i + 1] if i + 1 < len(p) else ''
        if ch in 'aeiouɑɛɪɔʊœøʏyəɐãõẽ' or (ch in 'aeoɛɔœ' and nxt == '̃'):
            j = i + 1
            while j < len(p) and unicodedata.combining(p[j]) and p[j] != '̯': j += 1
            if j < len(p) and p[j] == '̯':          # unsilbisch (i̯, ɐ̯, ɪ̯ …)
                if ch == 'ɐ': toks.append('r')
                elif toks and toks[-1] == 'V': pass     # Teil eines Diphthongs
                # i̯ vor Vokal: entfällt
                i = j + 1; continue
            toks.append('V'); n += 1; i = j
            if i < len(p) and p[i] == 'ː': i += 1
            continue
        if nxt == '̩':                              # silbischer Konsonant
            toks.append('V'); n += 1; toks.append(ch); i += 2; continue
        if unicodedata.combining(ch): i += 1; continue
        toks.append({'ʁ': 'r', 'ʀ': 'r', 'ɾ': 'r', 'g': 'ɡ', 'ʏ': 'V'}.get(ch, ch)); i += 1
    return toks, (stress_at if stress_at is not None else 0), n
def nuclei_e(p):
    """espeak-IPA entsprechend"""
    p = p.replace('ʊɐ', 'ʊr').replace('ɪʲ', '')
    toks = []; i = 0; stress_at = None; n = 0
    while i < len(p):
        ch = p[i]
        if ch == 'ˈ':
            if stress_at is None: stress_at = n
            i += 1; continue
        if ch in 'ˌː': i += 1; continue
        two = p[i:i + 2]
        if two in ('aɪ', 'aʊ', 'ɔø'):
            toks.append('V'); n += 1; i += 2; continue
        if ch in V_E:
            toks.append('V'); n += 1; i += 1
            if i < len(p) and p[i] == 'ː': i += 1
            if i < len(p) and p[i] == '̃': i += 1
            continue
        toks.append({'ɾ': 'r'}.get(ch, ch)); i += 1
    return toks, (stress_at if stress_at is not None else 0), n
def skel(toks):
    s = ''.join(toks)
    s = s.replace('Vr', 'V').replace('r', 'R')          # vokalisiertes r ist uneinheitlich notiert
    s = re.sub(r'V+', 'V', s)
    return s
def move_stress(p, k):
    """Hauptakzent im espeak-IPA auf den k-ten Silbenkern setzen"""
    p = p.replace('ˈ', 'ˌ')
    out = []; i = 0; n = 0; done = False
    while i < len(p):
        two = p[i:i + 2]
        isv = two in ('aɪ', 'aʊ', 'ɔø') or p[i] in V_E
        if isv:
            if n == k and not done:
                if out and out[-1] == 'ˌ': out.pop()
                out.append('ˈ'); done = True
            n += 1
            if two in ('aɪ', 'aʊ', 'ɔø'): out.append(two); i += 2
            else: out.append(p[i]); i += 1
            if i < len(p) and p[i] == 'ː': out.append('ː'); i += 1
            continue
        out.append(p[i]); i += 1
    return ''.join(out)

INV = set('ˈˌːtənaɪlsrɛfɾkʊɡmbʃdɑiɜpevozɔçŋhuxøʏyjœʲɐʒ')
ENG = [('əʊ', 'oː'), ('oʊ', 'oː'), ('ɔʊ', 'oː'), ('eɪ', 'eː'), ('ɛɪ', 'eː'), ('ɜː', 'œː'), ('ɜ', 'œ'), ('æ', 'ɛ'), ('ʌ', 'a'), ('ɒ', 'ɔ'), ('θ', 's'), ('ð', 'z'), ('ɹ', 'ʁ'), ('w', 'v'), ('ɫ', 'l'),
       ('ɑː', 'aː'), ('ɑ', 'a'), ('χ', 'x'), ('ʀ', 'ʁ'), ('ɘ', 'ə'), ('ɵ', 'ø'), ('ɨ', 'ɪ'), ('r', 'ʁ'), ('ɾ', 'ʁ')]
NS = '̯'
def d2e(p, word=''):
    """Wörterbuch-IPA → Schreibweise des espeak-Lautsystems (mit dem die Stimmen trainiert wurden)"""
    p = unicodedata.normalize('NFD', p).replace('ç', 'ç')
    for ch in ('͡', '͜', '.', '‿', 'ʔ', '(', ')', '̆', 'ˑ', '̚', '̥', 'ʰ'): p = p.replace(ch, '')
    p = p.replace('g', 'ɡ')
    p = re.sub('([aɑɛɔœoe])̃ː?', lambda m: {'a': 'a', 'ɑ': 'a', 'ɛ': 'ɛ', 'ɔ': 'ɔ', 'œ': 'œ', 'o': 'ɔ', 'e': 'ɛ'}[m[1]] + 'ŋ', p)
    p = p.replace('ŋŋ', 'ŋ')
    p = re.sub('([nlmŋ])[̩̍]', lambda m: 'ə' + ('n' if m[1] == 'ŋ' else m[1]), p)
    p = re.sub('[ɔoə][ʊu]' + NS, 'oː', p); p = re.sub('[ɛe][ɪi]' + NS, 'eː', p)
    p = re.sub('a[ɪeiɛ]' + NS, 'A', p); p = re.sub('a[ʊuo]' + NS, 'U', p); p = re.sub('ɔ[ɪʏyøi]' + NS, 'O', p)
    p = p.replace('aɪ', 'A').replace('aʊ', 'U').replace('ɔʏ', 'O').replace('ɔɪ', 'O')
    p = re.sub('ɐ' + NS, 'R', p)                       # vokalisiertes r
    p = re.sub('[iɪ]' + NS, 'I', p)                    # i̯ → ɪʲ
    p = re.sub('[uʊ]' + NS, 'u', p); p = re.sub('[yʏ]' + NS, 'y', p); p = re.sub('[oe]' + NS, '', p)
    p = ''.join(ch for ch in p if not unicodedata.combining(ch))
    for a, b in ENG: p = p.replace(a, b)
    VOW = 'aeiouɛɪɔʊœøʏyəɐAUO'
    out = []; pend = ''; seen_primary = False
    for ch in p:
        if ch in 'ˈˌ':
            pend = 'ˌ' if (ch == 'ˌ' or seen_primary) else 'ˈ'
            if ch == 'ˈ': seen_primary = True
            continue
        if ch in VOW and pend:
            out.append(pend); pend = ''
        out.append(ch)
    s = ''.join(out)
    s = re.sub('ʁ(?=[ˈˌ]?[' + VOW + 'I])', 'r', s)
    s = s.replace('ʊʁ', 'ʊɐ').replace('ʊR', 'ʊɐ').replace('ʁ', 'ɾ').replace('R', 'ɾ')
    s = s.replace('ɐ', 'ɜ').replace('ʊɜ', 'ʊɐ')
    s = s.replace('aː', 'ɑː')
    s = re.sub('([eoiuyø])(?!ː)', r'\1ː', s)
    s = re.sub('a$', 'ɑː', s)
    s = s.replace('I', 'ɪʲ').replace('tsɪʲoː', 'tsjoː').replace('tsɪʲˈoː', 'tsjˈoː').replace('tsɪʲˌoː', 'tsjˌoː')
    s = s.replace('A', 'aɪ').replace('U', 'aʊ').replace('O', 'ɔø')
    if re.search('[^aeiouäöüAEIOUÄÖÜ]ig(s?t?|keit(en)?|s)?$', word):
        s = re.sub('ɪk(?=(s?t?|kaɪt(ən)?|s)$)', 'ɪç', s)
    return s
