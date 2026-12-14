# deutschwerk-b1
DeutschWerk B1 – eigenständiger Übungskurs Deutsch B1 (Demo, statische Seite)

## Stand: Version 4

Der Kurs hat weiterhin 18 Kapitel mit 1122 Aktivitäten. Die Kennungen der Aktivitäten sind unverändert; ein gespeicherter Lernstand bleibt gültig. Neu sind 131 zusätzliche Übungen in der „Erweiterung“ jedes Kapitels – sie zählen nicht zum Kursfortschritt.

### Korrekturen am bestehenden Kurs
- **Hören:** Alle Hörtexte liegen als Tondateien vor (`audio/`). Fehlt eine Datei, wird die deutsche Stimme des Geräts benutzt; gibt es keine, erscheint ein Hinweis – ein Text wird nie mit einer fremdsprachigen Stimme vorgelesen. Das Transkript wird erst nach dem ersten Versuch freigegeben.
- **Bewertung:** Ankreuzaufgaben werden je Aussage bewertet (leer = 0 Punkte). Schreiben und Sprechen zählen über eine Selbstkontrolle, nicht mehr automatisch mit 100 %. „Erledigt“ ist eine Aktivität ab 60 %. Der erste Versuch wird gespeichert; die Lösung gibt es nach dem zweiten Versuch.
- **Lücken:** ae/oe/ue/ss werden angenommen; Groß- und Kleinschreibung wird angezeigt und kann in der Lernstatistik streng gestellt werden.
- **Grammatik-Hilfe** bei allen 167 Grammatikübungen, dazu Hinweise zu einzelnen Fehlern bei 100 Übungen (`plus-erklaerungen.js`).
- **Inhalt:** 28 Korrekturen in `data.js` (mehrdeutige Aufgaben, Kapiteltests, Bildwörter). Bei den Wortstellungsaufgaben werden weitere richtige Lösungen angenommen.
- **Bedienung:** Kontraste, Tastaturbedienung der Kärtchen, Smartphone (Wortkasten bleibt sichtbar, größere Tasten, 16-px-Felder), Kopfzeile ohne funktionslose Symbole.

### Ergänzungen (eigene Bereiche, Lektionen unverändert)
- **Wiederholen** (Reiter): Karteikasten mit Abständen von 1, 3, 7, 14 und 30 Tagen für Wörter und falsch gelöste Grammatikaufgaben.
- **Erweiterung je Kapitel:** Grammatik plus (Fehler korrigieren, Umformen, fünf zusätzliche Themen), Lesen und Hören plus (36 längere Texte mit Aufgaben wie in B1-Prüfungen), Wortschatz plus (feste Verbindungen), Aussprache (18 Einheiten: Regel, Hören, Nachsprechen mit Aufnahme).
- **Lernziele** je Lektion mit Selbstcheck auf der Kapitelseite.
- **Wortliste:** betonte Silbe, Tonbeispiel, Häufigkeitsstufe, Verbformen, Präposition und Kasus, feste Verbindungen.
- **Schreiben und Sprechen:** In den Schreibaufgaben gibt es einen aufklappbaren Planungsschritt und nach dem Speichern eine Selbstkontrolle mit Beispiellösung; in den Sprechaufgaben eine Aufnahme zum Anhören und eine gesprochene Beispielantwort.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Gerüst und Gestaltung |
| `data.js` | Kursdaten (Kapitel, Texte, Übungen, Wortschatz) |
| `app.js` | Programm: Ansichten, Übungstypen, Bewertung, Lernstand |
| `ext.js` | Ergänzungen: Wiederholen, Lernziele, Wortliste |
| `plus.js` | Grammatik-Hilfe je Übung, weitere Lösungen, Präposition und Kasus |
| `plus-grammatik-*.js`, `plus-texte-*.js`, `plus-aussprache.js`, `plus-lernen.js` | Übungen der Erweiterung, Lernziele, feste Verbindungen |
| `plus-erklaerungen.js` | Hinweise zu einzelnen Fehlern |
| `plus-wort.js` | Verbformen, Häufigkeit, betonte Silbe (erzeugt) |
| `audio.js`, `audio/` | Verzeichnis der Tondateien und 336 MP3-Dateien (ca. 4 Stunden, 55 MB) |
| `tools/` | Skripte, mit denen Tondateien und Wortdaten erzeugt und die Seite geprüft wurden (Pfade sind auf die Arbeitsumgebung eingestellt) |

Regel für alle Datendateien: Reihenfolge nicht ändern, nur anhängen – die Kennungen der Aktivitäten ergeben sich aus der Reihenfolge.

## Tondateien

Die Tondateien wurden mit der freien Sprachausgabe [Piper](https://github.com/rhasspy/piper) erzeugt, mit den Stimmen „thorsten“ und „kerstin“ (beide laut Modellkarte CC0). Weitere Sprecher entstehen durch eine leicht veränderte Tonhöhe derselben Stimmen. Es sind Computerstimmen, keine Aufnahmen von Menschen. Sätze zum Mitschreiben, Diktate, die Wörter der Wortliste und die Aussprachebeispiele spricht immer „thorsten“, die deutlichere der beiden Stimmen.

Vor der Ausgabe wird die Aussprache jedes Wortes mit dem Aussprachewörterbuch [ipa-dict](https://github.com/open-dict-data/ipa-dict) (MIT-Lizenz) abgeglichen – vor allem Wortakzent, Vokallänge und Fremdwörter. Das Wörterbuch selbst ist nicht Teil dieses Projekts.

**Wichtig beim Neuerzeugen:** Zwei Lautzeichen, die das heutige espeak ausgibt, kennen diese Stimmmodelle nicht – das zusammengesetzte „ç“ (ich-Laut) und „ʏ“ (kurzes ü). Unverändert weitergegeben klingen ich-Laut und kurzes ü falsch. `tools/ttslib.py` (`model_syms`) übersetzt sie deshalb in die Zeichen, mit denen die Modelle trainiert wurden („c“ und „y“). `tools/symcheck2.py` prüft, dass nur trainierte Zeichen an die Modelle gehen.

### Kontrolle der Tondateien

Alle 336 Dateien wurden nach dem Erzeugen mit einer Spracherkennung angehört (Whisper „base“ über sherpa-onnx) und mit dem Text verglichen. Abweichung in Zeichen:

| Art | Dateien | Abweichung |
|---|---|---|
| Hörtexte (Dialoge, Durchsagen, Vorträge) | 108 | 4,6 % |
| Sätze zum Hören und Einsetzen | 54 | 3,3 % |
| Diktate | 18 | 2,4 % |
| Beispielantworten zum Sprechen | 69 | 3,1 % |
| Wortliste (einzelne Wörter) | 54 | Median 5,2 % |
| Aussprachebeispiele (einzelne Wörter) | 33 | Median 10,5 % |

Bei zusammenhängender Sprache entspricht das gut verständlicher Sprache; die Abweichungen betreffen vor allem Eigennamen, Zahlen und einzelne kurze Wörter. Mit dem größeren Modell „small“ lag eine Stichprobe von Sätzen bei 2 bis 3 %. Bei einzelnen Wörtern ohne Satz ist die Erkennung selbst unzuverlässig – daraus lässt sich wenig schließen. Die Stimmen „low“ haben Grenzen: Einzelne Wörter klingen undeutlich, vor allem ohne Satzzusammenhang.

Diese Kontrolle ersetzt nicht das Anhören durch einen Menschen. Wer die Tondateien verbessern will, ersetzt sie am besten durch Aufnahmen; die Dateinamen und `audio.js` (Startzeiten der Zeilen) geben das Format vor.

## Häufigkeitsstufen

Die drei Häufigkeitsstufen in der Wortliste (`FQ` in `plus-wort.js`) wurden mit [wordfreq](https://github.com/rspeer/wordfreq) berechnet. Die Häufigkeitsdaten von wordfreq stehen unter CC BY-SA 4.0; für diese abgeleitete Tabelle gilt dieselbe Lizenz.

## Prüfen

Mit einem lokalen Server (`python3 -m http.server`) und Playwright:
- `tools/test_all.js` – jede Aktivität: leer abgegeben unter 100 %, Musterlösung 100 %, keine Skriptfehler
- `tools/test_a.js` – Bewertung, Hören, Hilfe, Tastatur, Smartphone
- `tools/test_ext.js` – Wiederholen, Lernziele, Wortliste, Tondateien
- `tools/test_file.js` – die Seite läuft auch direkt aus dem Ordner (Doppelklick auf `index.html`, ohne Server)

Tondateien: `tools/asr_check.py` (Spracherkennung über alle Dateien), `tools/asr_report.py` (Auswertung), `tools/y_test.py` (einzelne Laute im Satz vergleichen).
