#!/usr/bin/env python3
"""Korrekturen an bestehenden Inhalten in data.js (IDs und Reihenfolge bleiben unverändert).
Aufruf: python3 -I patch_data.py <pfad/zu/data.js>"""
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
N = '\\n'  # in der Datei stehen Zeilenumbrüche als Zeichenfolge \n
R = []
def rep(old, new, count=1):
    R.append((old, new, count))

# K2: gern/gut/viel – Hinweiswort je Satz, damit die Lösung eindeutig ist
rep('{k:"gap",t:"gern – lieber – am liebsten",s:"Grammatik",h:',
    '{k:"gap",t:"gern, gut, viel: lieber, besser, mehr",s:"Grammatik",q:"Ergänzen Sie den Komparativ oder Superlativ. Das Wort in der Markierung hilft Ihnen.",h:')
rep('noch {lieber} fahre ich Rad.' + N + '2. Von allen Sportarten mag Tim Fußball am {liebsten}.' + N + '3. Tee schmeckt mir gut, aber Kaffee schmeckt mir {besser}.' + N + '4. Am {besten} schlafe ich, wenn das Fenster offen ist.' + N + '5. Lena bewegt sich viel, aber ihr Bruder bewegt sich noch {mehr}.' + N + '6. Am {meisten} Spaß macht mir Sport in der Gruppe.',
    'noch {lieber} fahre ich Rad. ⟦gern⟧' + N + '2. Von allen Sportarten mag Tim Fußball am {liebsten}. ⟦gern⟧' + N + '3. Tee schmeckt mir gut, aber Kaffee schmeckt mir {besser}. ⟦gut⟧' + N + '4. Am {besten} schlafe ich, wenn das Fenster offen ist. ⟦gut⟧' + N + '5. Lena bewegt sich viel, aber ihr Bruder bewegt sich noch {mehr}. ⟦viel⟧' + N + '6. Am {meisten} Spaß macht mir Sport in der Gruppe. ⟦viel⟧')
# K2: Beispielsatz in der Übersicht (Komma vor "als zu …" fehlte)
rep('Ich fahre <b>lieber</b> Rad als zu joggen.', 'Ich fahre <b>lieber</b> Rad als Auto.')
# K4: Anweisung passte nicht zu den Sätzen
rep('q:"Ergänzen Sie die Präposition (mit Artikel, wenn nötig)."', 'q:"Ergänzen Sie die Präposition."')
# K12: um … zu bei gleichem Subjekt
rep('"Die Flaschen werden gesammelt, {um|damit|ohne} sie wiederzuverwenden."', '"Wir sammeln die Flaschen, {um|damit|ohne} sie wiederzuverwenden."')
# K14: Konjunktiv II der Vergangenheit kommt erst in Kapitel 16
rep('4. Wenn ich das früher gewusst hätte, {hätte|wäre|würde} ich einen Handwerker gerufen.', '4. Wenn ich mehr Zeit hätte, {würde|wäre|hätte} ich den Handwerker selbst anrufen.')
# K14: Distraktor "war" ergab einen möglichen Satz
rep('3. Die Pizza {wurde|wurden|war} nach zwanzig Minuten geliefert.', '3. Die Pizza {wurde|wurden|hat} nach zwanzig Minuten geliefert.')
# K17: "dessen" wird im Kurs nicht eingeführt
rep('"Der Schauspieler, {dessen|deren|dem} Film wir gesehen haben, kommt aus Wien."', '"Der Schauspieler, {dem|den|der} wir nach der Vorstellung gratuliert haben, kommt aus Wien."')
# Bildwörter: Plural kennzeichnen
rep('["🎧","die Kopfhörer"]', '["🎧","die Kopfhörer (Pl.)"]')
rep('["📚","die Bücher"]', '["📚","die Bücher (Pl.)"]')
rep('["🎨","die Farben"]', '["🎨","die Farben (Pl.)"]')

# ---- Kapiteltests: erfundene Wortformen und reine Wissensfragen ersetzen ----
rep('["Du ___ mehr schlafen.",["solltest","sollst du","würdest"]]', '["Du ___ mehr schlafen.",["solltest","soll","sollten"]]')
rep('["lieber","gerner","am liebsten"]', '["lieber","mehr gern","am liebsten"]')
rep('["Wann wurde die Berliner Mauer gebaut?",["1961","1949","1989"]]', '["Die Menschen in der DDR ___ nicht frei reisen.",["durften","dürfen","gedurft"]]')
rep('["Präteritum von „gehen“ (er):",["ging","gehte","gang"]]', '["Präteritum von „gehen“ (er):",["ging","geht","gegangen"]]')
rep('["Was machte Gutenberg möglich?",["Bücher schneller und billiger zu drucken","schneller zu reisen","Krankheiten zu erkennen"]]', '["Was ist eine Erfindung?",["etwas Neues, das es vorher noch nicht gab","ein sehr altes Gebäude","ein Fehler in einem Text"]]')
rep('["Die Preise sind um zehn Prozent ___.",["gestiegen","gestiegt","steigen"]]', '["Die Preise sind um zehn Prozent ___.",["gestiegen","stiegen","steigen"]]')
rep('["Komparativ von „hoch“:",["höher","hocher","höcher"]]', '["Die Mieten in München sind ___ als in Leipzig.",["höher","hoch","am höchsten"]]')
rep('["Meiner Meinung nach ___ das falsch.",["ist","sein","dass ist"]]', '["Meiner Meinung nach ___ das falsch.",["ist","sein","sind"]]')
rep('["Die Note 1 bedeutet in Deutschland …",["sehr gut","ungenügend","befriedigend"]]', '["Die Aufgabe ist freiwillig. Du ___ sie nicht zu machen.",["brauchst","musst","sollst"]]')
rep('["Ich ___ mein Auto waschen.",["lasse","lässt","lassen zu"]]', '["Ich ___ mein Auto waschen.",["lasse","lässt","lasst"]]')
rep('["Er sagt, er ___ krank.",["sei","ist gewesen","wäre sein"]]', '["Er sagt, er ___ krank.",["sei","seid","sein"]]')
rep('["Wie viele Mitgliedstaaten hat die EU heute?",["27","12","35"]]', '["Was ist eine Währung?",["das Geld eines Landes, zum Beispiel der Euro","die Grenze zwischen zwei Ländern","ein Gesetz der EU"]]')
rep('["Ich habe mit einem ___ gesprochen.",["Studenten","Student","Studentes"]]', '["Ich habe mit einem ___ gesprochen.",["Studenten","Student","Studentin"]]')
rep('["Wo hat das Europäische Parlament seinen Sitz?",["in Straßburg","in Berlin","in Rom"]]', '["Je länger man im Ausland lebt, ___ besser versteht man die Kultur.",["desto","als","so"]]')
rep('["Was ist Erasmus+?",["ein EU-Programm für Aufenthalte im Ausland","eine europäische Bank","ein Zugticket"]]', '["Was macht man in einem Auslandssemester?",["Man studiert einige Monate an einer Hochschule in einem anderen Land.","Man arbeitet in den Ferien im Ausland.","Man macht einen langen Urlaub."]]')
rep('"Ich habe mit einem {Studenten|Student|Studentes} aus Po', '"Ich habe mit einem {Studenten|Student|Studentin} aus Po')
rep('{Kollegen|Kollege|Kolleges}', '{Kollegen|Kollege|Kollegin}')

bad = 0
for old, new, count in R:
    n = s.count(old)
    if n != count:
        print(f'FEHLER: erwartet {count}×, gefunden {n}×: {old[:90]!r}'); bad += 1
        continue
    s = s.replace(old, new)
if bad:
    sys.exit(1)
open(p, 'w', encoding='utf-8').write(s)
print(f'{len(R)} Korrekturen in data.js angewendet')
