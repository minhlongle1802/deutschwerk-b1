# Verbformen (Präsens 3. Person bei Vokalwechsel · Präteritum · Perfekt) für alle Verben des Lernwortschatzes
import json, re, sys
STRONG = {  # Grundverb: (3. Sg. Präsens oder '', Präteritum, Partizip II)
 'biegen':('', 'bog', 'gebogen'), 'brechen':('bricht','brach','gebrochen'), 'geben':('gibt','gab','gegeben'), 'nehmen':('nimmt','nahm','genommen'),
 'reißen':('', 'riss','gerissen'), 'schreiben':('', 'schrieb','geschrieben'), 'bieten':('', 'bot','geboten'), 'kommen':('', 'kam','gekommen'),
 'rufen':('', 'rief','gerufen'), 'schreien':('', 'schrie','geschrien'), 'sprechen':('spricht','sprach','gesprochen'), 'fangen':('fängt','fing','gefangen'),
 'treten':('tritt','trat','getreten'), 'wachsen':('wächst','wuchs','gewachsen'), 'halten':('hält','hielt','gehalten'), 'leihen':('', 'lieh','geliehen'),
 'steigen':('', 'stieg','gestiegen'), 'ziehen':('', 'zog','gezogen'), 'backen':('', 'backte','gebacken'), 'tragen':('trägt','trug','getragen'),
 'heben':('', 'hob','gehoben'), 'beißen':('', 'biss','gebissen'), 'schließen':('', 'schloss','geschlossen'), 'stehen':('', 'stand','gestanden'),
 'weisen':('', 'wies','gewiesen'), 'bitten':('', 'bat','gebeten'), 'braten':('brät','briet','gebraten'), 'fallen':('fällt','fiel','gefallen'),
 'frieren':('', 'fror','gefroren'), 'laden':('lädt','lud','geladen'), 'schlafen':('schläft','schlief','geschlafen'), 'fehlen':None,
 'empfangen':('empfängt','empfing','empfangen'), 'empfehlen':('empfiehlt','empfahl','empfohlen'), 'lassen':('lässt','ließ','gelassen'),
 'fahren':('fährt','fuhr','gefahren'), 'finden':('', 'fand','gefunden'), 'kennen':('', 'kannte','gekannt'), 'raten':('rät','riet','geraten'),
 'sehen':('sieht','sah','gesehen'), 'fliehen':('', 'floh','geflohen'), 'gelingen':('', 'gelang','gelungen'), 'gelten':('gilt','galt','gegolten'),
 'genießen':('', 'genoss','genossen'), 'gewinnen':('', 'gewann','gewonnen'), 'gießen':('', 'goss','gegossen'), 'gehen':('', 'ging','gegangen'),
 'klingen':('', 'klang','geklungen'), 'lügen':('', 'log','gelogen'), 'melken':('', 'melkte','gemolken'), 'messen':('misst','maß','gemessen'),
 'bringen':('', 'brachte','gebracht'), 'schlagen':('schlägt','schlug','geschlagen'), 'schmelzen':('schmilzt','schmolz','geschmolzen'),
 'schneiden':('', 'schnitt','geschnitten'), 'schwimmen':('', 'schwamm','geschwommen'), 'singen':('', 'sang','gesungen'), 'sinken':('', 'sank','gesunken'),
 'streichen':('', 'strich','gestrichen'), 'streiten':('', 'stritt','gestritten'), 'treffen':('trifft','traf','getroffen'), 'scheiden':('', 'schied','geschieden'),
 'laufen':('läuft','lief','gelaufen'), 'werben':('wirbt','warb','geworben'), 'wenden':('', 'wandte','gewandt'), 'denken':('', 'dachte','gedacht'),
 'tun':('', 'tat','getan'), 'werfen':('wirft','warf','geworfen'), 'wiegen':('', 'wog','gewogen'), 'gleichen':('', 'glich','geglichen'),
 'vergessen':('vergisst','vergaß','vergessen'), 'verlieren':('', 'verlor','verloren'), 'meiden':('', 'mied','gemieden'), 'schieben':('', 'schob','geschoben'),
 'schwinden':('', 'schwand','geschwunden'), 'zeihen':('', 'zieh','geziehen'), 'lesen':('liest','las','gelesen'), 'haben':('hat','hatte','gehabt'),
 'senden':('', 'sandte','gesandt'), 'hängen':('', 'hing','gehangen'), 'schaffen':None, 'ziehen ':None,
}
SEP = ['zusammen','zurecht','zurück','herunter','heraus','weiter','wieder','voraus','kaputt','kennen','schief','statt','durch','fest','fern','teil','hoch','nach','wohl','auf','aus','bei','dar','ein','her','hin','mit','vor','weg','weh','ab','an','um','zu']
INSEP = ['wider','über','unter','miss','emp','ent','ver','zer','be','ge','er']
INSEP_FULL = {'wiederholen','umarmen','überholen','überlegen','übernachten','übernehmen','überprüfen','überqueren','übersetzen','überwachen','überzeugen',
              'unterbrechen','unternehmen','unterrichten','unterschreiben','unterstützen','untersuchen','unterhalten','unterscheiden','widersprechen','missverstehen'}
SEIN = set('''abbiegen abreisen abstürzen ankommen aufbrechen auftreten aufwachen aufwachsen ausrutschen aussteigen auswandern ausziehen beitreten durchfallen einschlafen
einsteigen einziehen entstehen fliehen gelingen hinfallen joggen kaputtgehen klettern mitkommen passieren pendeln scheitern schiefgehen schmelzen schwimmen sinken steigen stolpern
umsteigen umziehen verreisen verschwinden wachsen wandern wegziehen zurechtkommen zurückkehren zusammenziehen'''.split())
NOSEP = {'antworten','achten','atmen','ankreuzen?'}   # an-, at- usw. sind hier keine Vorsilben
def weak(stem_inf):
    """Infinitiv ohne Vorsilbe → (Präteritum, Partizip ohne ge-)"""
    v = stem_inf
    if v.endswith('eln') or v.endswith('ern'): st = v[:-1]
    elif v.endswith('en'): st = v[:-2]
    else: st = v[:-1]
    e = 'e' if re.search(r'(t|d|[^aeiouäöülrhnm][mn]|ch[mn])$', st) else ''
    return st + e + 'te', st + e + 't'
def forms(hw):
    FIX = {'missverstehen': 'missverstand · hat missverstanden', 'recyceln': 'recycelte · hat recycelt', 'umarmen': 'umarmte · hat umarmt', 'wiederholen': 'wiederholte · hat wiederholt',
           'wehtun': 'tut weh · tat weh · hat wehgetan', 'wiederverwenden': 'verwendete wieder · hat wiederverwendet', 'vorbeugen': 'beugte vor · hat vorgebeugt'}
    if hw in FIX: return FIX[hw]
    refl = hw.startswith('sich '); v = hw[5:] if refl else hw
    tail = ''
    if v == 'Bescheid sagen': return 'sagte Bescheid · hat Bescheid gesagt'
    m = re.match(r'^(\S+) (an|von)$', v)
    if m: v, tail = m.group(1), ' ' + m.group(2)
    sep = ''; rest = v
    if v not in INSEP_FULL and v not in ('antworten', 'achten', 'atmen', 'anbieten?'):
        for p in SEP:
            if v.startswith(p) and len(v) - len(p) >= 4 and v != p + 'en':
                # keine echte Vorsilbe, wenn der Rest kein Verb ist
                if p in ('an',) and v in ('antworten',): continue
                if p == 'ein' and v in ('einigen',): continue
                if p == 'her' and v in ('herrschen',): continue
                if p == 'um' and v in ('umarmen',): continue
                if p == 'hin' and v == 'hindern': continue
                if p == 'ab' and v in ('abonnieren',): continue
                if p == 'weg' and False: continue
                if p == 'vor' and v.startswith('voraus'): continue
                if p == 'zu' and (v.startswith('zurück') or v.startswith('zusammen') or v.startswith('zurecht')): continue
                if p == 'wieder' and v == 'wiederholen': continue
                if p == 'teil' and v == 'teilen': continue
                if p == 'fest' and v == 'festen': continue
                if p == 'aus' and v == 'ausen': continue
                sep, rest = p, v[len(p):]; break
    ins = ''
    base = rest
    if rest.endswith('ieren') and rest not in ('frieren', 'verlieren'):
        pr, pp = weak(rest); p3 = ''
        noge = True
    else:
        noge = False
        for p in INSEP:
            if rest.startswith(p) and len(rest) - len(p) >= 4 and rest not in ('geben', 'gehen', 'gelten', 'gelingen?', 'gewinnen?', 'genießen?', 'bellen', 'beißen', 'besen', 'beten', 'bergen', 'erben', 'ernten', 'gehorchen?', 'gehören?', 'beobachten?'):
                cand = rest[len(p):]
                # „ge“/„be“ nur als Vorsilbe, wenn der Rest sinnvoll ist
                if p in ('ge', 'be', 'er') and rest in ('geben', 'gehen', 'gelten', 'bellen', 'beißen', 'bieten', 'bitten', 'bremsen', 'bügeln', 'bohren', 'ernten', 'backen', 'bauen', 'buchen'): continue
                ins, base = p, cand; noge = True; break
        if rest in STRONG and STRONG[rest]: ins, base, noge = '', rest, rest in ('empfangen', 'empfehlen', 'vergessen', 'verlieren', 'gelingen', 'genießen', 'gewinnen')
        if base in STRONG and STRONG[base]:
            p3, pr, pp = STRONG[base]
            if ins:
                p3 = ins + p3 if p3 else ''; pr = ins + pr; pp = ins + (pp[2:] if pp.startswith('ge') else pp)
            elif noge: pass
        else:
            pr, pp = weak(base); p3 = ''
            pr = ins + pr; pp = ins + pp
            if not noge: pp = 'ge' + pp
    aux = 'ist' if v in SEIN else 'hat'
    r = ' sich' if refl else ''
    out = []
    if p3: out.append(p3 + r + (' ' + sep if sep else '') + tail)
    out.append(pr + r + (' ' + sep if sep else '') + tail)
    out.append(aux + r + (' ' + tail.strip() + ' …' if tail else '') + ' ' + sep + pp)
    return ' · '.join(out)
if __name__ == '__main__':
    V = json.load(open('/home/claude/tts/work/vocab.json'))
    verbs = sorted(set(w for (n, b, i, w, en, ex) in V if en.startswith('to ')))
    VX = {w: forms(w) for w in verbs}
    json.dump(VX, open('/home/claude/tts/work/vx.json', 'w'), ensure_ascii=False)
    print(len(VX), 'Verben;', ' | '.join(f'{w}: {VX[w]}' for w in ['missverstehen','rechnen','zeichnen','recyceln','umarmen','wiederholen','wehtun','wiederverwenden','vorbeugen','sich eignen','atmen','warnen','sich sehnen']))
