# Zusatzangaben zum Lernwortschatz: Verbformen, Häufigkeitsstufe, betonte Silbe → plus-wort.js
import sys, json, re, collections
sys.path.insert(0, '/home/claude/analysis')
import ttslib as T, prondict as P, verbs
from wordfreq import zipf_frequency
V = json.load(open('/home/claude/tts/work/vocab.json'))
jobs = json.load(open('/home/claude/tts/work/jobs.json'))
T.init_lex(texts=[l for q in jobs if q['type'] != 'words' for l in q['lines']])
VOW = 'aeiouäöüy'
DIGS = [('ie', 'ei', 'ai', 'au', 'äu', 'eu', 'aa', 'ee', 'oo'), ('ie', 'ei', 'ai', 'au', 'äu', 'aa', 'ee', 'oo'), ('ei', 'ai', 'au', 'äu', 'eu', 'aa', 'ee', 'oo'), ('ei', 'ai', 'au', 'äu', 'aa', 'ee', 'oo'), ()]
def groups(w, dig):
    lw = w.lower(); out = []; i = 0
    while i < len(lw):
        ch = lw[i]
        if ch in VOW and not (ch == 'u' and i > 0 and lw[i - 1] == 'q'):
            if lw[i:i + 2] in dig: out.append((i, 2)); i += 2
            else: out.append((i, 1)); i += 1
        else: i += 1
    return out
# Handliste: Wörter, bei denen die automatische Zuordnung nicht gelingt (vor allem -ion, Fremdwörter, Bindestrich)
MANUAL = {m.replace('[', '').replace(']', ''): (m.index('['), m.index(']') - m.index('[') - 1) for m in """
Pensi[o]n H[a]lbpension R[a]dtour Souven[i]r Tour[i]steninformation Spezialit[ä]t Porti[o]n region[a]l F[i]tnessstudio
Konzentrati[o]n Demonstrati[o]n Nation[a]lfeiertag geni[a]l revolution[ä]r Ingeni[eu]r [U]-Bahn [E]ndstation Informati[o]n
Situati[o]n B[ea]mer Regi[o]n Generati[o]n Niv[eau] Motivati[o]n Lekti[o]n Reklamati[o]n Ret[ou]renschein K[u]ndenservice
funktion[ie]ren [O]nline-Shop Materi[a]l Sm[a]rtphone Kommunikati[o]n [E]-Mail H[o]meoffice Pr[ei]s-Leistungs-Verhältnis
S[o]ftware Funkti[o]n Traditi[o]n Produkti[o]n Fili[a]le Konz[e]rn Kauti[o]n B[ü]rgerinitiative Mehrgenerati[o]nenhaus
Str[ea]mingdienst [U]pdate seri[ö]s Redakti[o]n Journal[i]st Präsentati[o]n Diskussi[o]n Reakti[o]n Gymn[a]sium St[u]dium
Stip[e]ndium Sekretari[a]t Nation[a]lpark Initiat[i]ve St[a]dion S[e]rvice [U]mzugsservice Inspekti[o]n St[a]rt-up
spezialis[ie]ren Rezensi[o]n Qualifikati[o]n t[ea]mfähig [I]ch-Botschaft [Au]dioguide Kommissi[o]n Instituti[o]n Au-p[ai]r
internation[a]l R[ei]seroute [I]nterrail-Ticket
""".split()}
def stress(word):
    """→ (Start, Länge) der betonten Vokalgruppe im Wort oder None"""
    if word in MANUAL: return MANUAL[word]
    if ' ' in word or '-' in word: return None
    ipa = T.lex_get(word, False) or T.es_word(word)
    toks, k, n = P.nuclei_e(ipa)
    if n < 2 or 'ˈ' not in ipa: return None
    for dig in DIGS:
        g = groups(word, dig)
        if len(g) == n: return g[k]
    return None
def split(hw):
    """Stichwort → (Kernwort, Position im Stichwort)"""
    m = re.match(r'^(der|die|das) ([^,( ]+)', hw)
    if m: return m.group(2), m.start(2)
    m = re.match(r'^(sich )?([A-Za-zÄÖÜäöüß]+)$', hw)
    if m: return m.group(2), m.start(2)
    return None, 0
VX = {}; FQ = {}; TF = {}; st = collections.Counter(); samples = []
for (n, b, i, w, en, ex) in V:
    key = f'w{n}_{b}'
    core, off = split(w)
    z = zipf_frequency(core or re.sub(r'^sich ', '', w).split()[0], 'de')
    FQ.setdefault(key, []).append('3' if z >= 4.5 else '2' if z >= 3.5 else '1')
    s = stress(core) if core else None
    TF.setdefault(key, []).append([off + s[0], s[1]] if s else 0)
    st['betont markiert' if s else ('einsilbig/ohne' if core else 'mehrteilig')] += 1
    if s and len(samples) < 400 and (i % 6 == 0): samples.append(w[:off + s[0]] + w[off + s[0]:off + s[0] + s[1]].upper() + w[off + s[0] + s[1]:].split(',')[0])
    if en.startswith('to '): VX[w] = verbs.forms(w)
print(dict(st))
print(' | '.join(samples[:230]))
js = '/* Zusatzangaben zum Lernwortschatz (automatisch erzeugt): Verbformen, Häufigkeit (3 = sehr häufig, 1 = seltener), betonte Silbe. */\n'
js += 'window.VX=' + json.dumps(VX, ensure_ascii=False, separators=(',', ':')) + ';\n'
js += 'window.FQ=' + json.dumps({k: ''.join(v) for k, v in FQ.items()}, separators=(',', ':')) + ';\n'
js += 'window.TF=' + json.dumps(TF, separators=(',', ':')) + ';\n'
open('/home/claude/site/plus-wort.js', 'w', encoding='utf-8').write(js)
print(len(js), 'Zeichen')
