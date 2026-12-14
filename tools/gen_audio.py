# Hördateien erzeugen: python3 -I gen_audio.py [Typen] [--limit N]
import sys, json, re, os, time, hashlib, zlib
sys.path.insert(0, '/home/claude/analysis')
import numpy as np
import ttslib as T
OUT = '/home/claude/site/audio'; WORK = '/home/claude/tts/work'
os.makedirs(OUT, exist_ok=True)
MAN = WORK + '/manifest.json'
man = json.load(open(MAN)) if os.path.exists(MAN) else {}
jobs = json.load(open(WORK + '/jobs.json'))
types = [a for a in sys.argv[1:] if not a.startswith('--')] or ['text', 'sent', 'dik', 'clips', 'words', 'model']
limit = int(sys.argv[sys.argv.index('--limit') + 1]) if '--limit' in sys.argv else 10 ** 9
T.init_lex(texts=[l for q in jobs if q['type'] != 'words' for l in q['lines']])

NOSPK = re.compile(r'^(Erstens|Zweitens|Drittens|Viertens|Und viertens|Mein Fazit|Mein Vorschlag|Thema|Interessant ist|Mein Tipp|Positiv|Antwort der Pension|Unser Konzept heißt)$|(^| )[a-zäöü]')
SPK = re.compile(r'^([A-ZÄÖÜ][A-Za-zäöüßÄÖÜ. ]{0,22}):\s+(.*)$')
FEM = set('Agnieszka Aylin Ayla Carolina Elena Elif Greta Hanna Ines Ingrid Jana Julia Lea Lena Marie Mei Mia Mira Nora Paula Rosa Sina Sofia Frau Amira Clara Giulia Irina Marta Mila Meike Daniela Susanne Anna Laura Emma Lisa Sara Eva Maria Katja Olga Yuki Linh Lan Hoa Zeynep Fatima Leyla Nadia Petra Sabine Claudia Johanna Charlotte Helga Ursula Oma Mutter Tochter Durchsage Stimme'.split())
MALE = set('Ben Deniz Felix Henrik Holger Jonas Lukas Marco Markus Mateo Mats Niklas Paul Tarek Tiago Tom Mann Gast Guide Amir Anton David Elias Jamal Karim Noah Omar Pablo Paulo Sam Said Martin Stefan Thomas Peter Klaus Jan Max Leon Tim Finn Emil Oskar Minh Long Nam Duc Ali Mehmet Yusuf Ahmed Ivan Pavel Carlos Luis Opa Vater Sohn Kevin Robin Armin Erwin Benjamin Valentin Florian Julian Fabian Adrian Christian Sebastian'.split())
def gender(sp, k):
    if not sp: return None
    w = sp.split()[0]
    if w == 'Herr' or sp in MALE or w in MALE: return 'm'
    if w == 'Frau' or sp in FEM or w in FEM: return 'f'
    if sp.endswith('in') or sp.endswith('innen'): return 'f'
    if re.search(r'(er|or|eur|ent|ant|ist|at|iker|ler|ner|e)$', sp): return 'm'
    print('  ? Geschlecht unbekannt:', sp, flush=True)
    return 'mf'[k % 2]
VAR = {'m': [('thorsten', 1.0), ('thorsten', 0.93), ('thorsten', 1.07)], 'f': [('kerstin', 1.0), ('kerstin', 1.06), ('kerstin', 0.95)]}
def crc(s): return zlib.crc32(s.encode('utf-8'))

def say(voice, f, text, ls):
    a = T.synth(voice, T.normalize(text), ls=ls)
    return T.level(T.pitch(a, f))

def word_spoken(w):
    w = re.sub(r' \(Pl\.\)$', '', w)
    m = re.match(r'^(der|die|das) ([^,]+), (.+)$', w)
    if m:
        art, noun, pl = m.groups()
        return f"{art} {noun}, die {pl}." if not pl.startswith('-') and pl != '-' else f"{art} {noun}."
    w = re.sub(r'\s*\([^)]*\)', '', w)
    return w.split(' / ')[0].strip() + '.'

def build(q):
    ty = q['type']; lines = q['lines']; h = crc(q['id'])
    parts = []; starts = []; t = 0.25; parts.append(T.sil(0.25))
    def add(a, gap):
        nonlocal t
        starts.append(round(t, 2)); parts.append(a); parts.append(T.sil(gap)); t += len(a) / T.SR + gap
    if ty == 'text':
        turns = []
        for l in lines:
            m = SPK.match(l)
            turns.append((m.group(1), m.group(2)) if m and not NOSPK.search(m.group(1)) else ('', l))
        spk = list(dict.fromkeys(s for s, _ in turns if s))
        cnt = {'m': 0, 'f': 0}; vmap = {}
        for i, s in enumerate(spk):
            g = gender(s, h + i); vmap[s] = VAR[g][cnt[g] % 3]; cnt[g] += 1
        # Erzählstimme für Zeilen ohne Sprecherangabe
        used = set(vmap.values())
        narr = next((x for x in [VAR['mf'[h % 2]][0], VAR['mf'[(h + 1) % 2]][0], VAR['m'][1], VAR['f'][1], VAR['m'][2], VAR['f'][2]] if x not in used), VAR['m'][0])
        for s, txt in turns:
            v, f = vmap.get(s, narr)
            add(say(v, f, txt, 1.12), 0.6)
    elif ty in ('sent', 'dik', 'clips'):
        # Sätze zum Mitschreiben, Diktate und Aussprachebeispiele: immer die deutlichere Stimme
        # (Spracherkennung als Messung: Thorsten ca. 5 % Zeichenfehler, Kerstin ca. 8 %)
        v, f = VAR['m'][0]
        ls, gap = {'sent': (1.08, 0.9), 'dik': (1.2, 1.1), 'clips': (1.1, 0.6)}[ty]
        for i, l in enumerate(lines):
            if not l.strip(): starts.append(round(t, 2)); continue
            add(say(v, f, l if ty != 'clips' or re.search(r'[.!?]$', l) else l + '.', ls), gap)
    elif ty == 'words':
        v, f = VAR['m'][0]
        for l in lines: add(say(v, f, word_spoken(l), 1.1), 0.4)
    elif ty == 'model':
        v, f = VAR['mf'[h % 2]][0]
        starts.append(round(t, 2))
        for l in lines:
            if l.strip(): a = say(v, f, l, 1.06); parts.append(a); parts.append(T.sil(0.5)); t += len(a) / T.SR + 0.5
    a = np.concatenate(parts)
    return a, starts

done = 0; t0 = time.time(); tot_audio = 0
for ty in types:
    for q in jobs:
        if q['type'] != ty or (ty == 'model' and q.get('k2') != 'speak'): continue
        sig = hashlib.md5((json.dumps(q['lines'], ensure_ascii=False) + ty + 'v6').encode()).hexdigest()[:10]
        fn = q['id'] + '.mp3'
        if man.get(q['id'], {}).get('sig') == sig and os.path.exists(f'{OUT}/{fn}'): continue
        if done >= limit: break
        a, starts = build(q)
        T.write_mp3(a, f'{OUT}/{fn}')
        dur = round(len(a) / T.SR, 2)
        man[q['id']] = {'f': fn, 'd': dur, 's': starts, 'sig': sig, 'ty': ty, 'ch': sum(len(l) for l in q['lines'])}
        json.dump(man, open(MAN, 'w'))
        done += 1; tot_audio += dur
        if done % 10 == 0 or done <= 3: print(f'{done} {q["id"]} {dur}s  gesamt {tot_audio / 60:.1f} min Ton in {(time.time() - t0) / 60:.1f} min', flush=True)
print('fertig:', done, 'Dateien,', round(tot_audio / 60, 1), 'min; ohne Wortabgleich:', len(T.MISMATCH), flush=True)
for m in T.MISMATCH[:10]: print('  MISMATCH', m[:100])

out = {k: [v['f'], v['d'], v['s']] for k, v in sorted(man.items()) if os.path.exists(f"{OUT}/{v['f']}")}
open('/home/claude/site/audio.js', 'w', encoding='utf-8').write('/* Hördateien: Kennung → [Datei, Dauer in Sekunden, Startzeiten der Zeilen]. Automatisch erzeugt. */\nwindow.AUD=' + json.dumps(out, separators=(',', ':')) + ';\n')
print('audio.js:', len(out), 'Einträge,', round(sum(v[1] for v in out.values()) / 60), 'min')
