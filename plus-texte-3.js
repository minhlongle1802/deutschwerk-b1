/* DeutschWerk B1 – Erweiterung „Lesen und Hören plus“, Kapitel 13–18. Reihenfolge nicht ändern, nur anhängen. */
(function(){
const T=(n,a)=>window.PLUS.push([n,'t',a]);
const QA='Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt zu welcher Situation? Für eine Situation gibt es keine passende Anzeige: Wählen Sie dann X.';
const QW='Hören Sie die Diskussion. Wer sagt das? Wählen Sie die Person aus.';

/* ---------- Kapitel 13 ---------- */
T(13,{k:'sel',so:1,s:'Lesen',t:'Lesen plus: Anzeigen – Mitmachen und helfen',q:QA,
r:`<b>A · Tierheim sucht Spaziergänger</b> – Wer geht regelmäßig mit unseren Hunden spazieren? Mindestens einmal pro Woche. Einführung an jedem ersten Samstag im Monat. Erfahrung mit Hunden ist erwünscht.
<b>B · Fanclub Blau-Weiß</b> – Wir fahren gemeinsam zu allen Auswärtsspielen und feuern unsere Mannschaft an. Stammtisch an jedem ersten Freitag im Monat. Mitgliedsbeitrag: 24 Euro im Jahr.
<b>C · Chor „Klangfarben“</b> – Wir suchen Männerstimmen! Probe donnerstags um 19.30 Uhr. Noten lesen müssen Sie nicht können. Zwei Auftritte im Jahr.
<b>D · Kaninchen abzugeben</b> – Zwei zahme Kaninchen, Geschwister, nur zusammen. Mit Käfig und Zubehör. Am liebsten an eine Familie mit Garten.
<b>E · Freiwillige Feuerwehr</b> – Wir suchen neue Mitglieder ab 17 Jahren. Die Ausbildung ist kostenlos. Übung jeden Montagabend.
<b>F · Lesepaten gesucht</b> – Helfen Sie einmal pro Woche einem Grundschulkind beim Lesen. Sie brauchen Geduld und vormittags etwa eine Stunde Zeit.
<b>G · Heimatverein</b> – Für unser Volksfest im August suchen wir Helferinnen und Helfer für Aufbau und Verkauf. Auch wer neu im Ort ist, ist herzlich willkommen! Treffen: dienstags im Gasthaus am Markt.
<b>H · Volleyball-Turnier</b> – Für Hobby-Mannschaften am 14. Juni. Anmeldung nur als Team mit sechs Personen, 30 Euro pro Mannschaft.
<b>I · Aquarium zu verschenken</b> – 120 Liter, mit Zubehör, ohne Fische. Nur an Selbstabholer.`,
x:`1. Herr Brandt ist Rentner, liest gern und möchte vormittags etwas für Kinder tun. {F|A|B|C|D|E|G|H|I|X}
2. Lena liebt Hunde, darf in ihrer Wohnung aber keine Tiere halten. {A|B|C|D|E|F|G|H|I|X}
3. Familie Kowalski hat ein Haus mit Garten. Die Kinder wünschen sich Tiere, die man streicheln kann. {D|A|B|C|E|F|G|H|I|X}
4. Paulo ist gerade erst hergezogen, möchte Leute kennenlernen und hilft gern bei Festen. {G|A|B|C|D|E|F|H|I|X}
5. Jonas verpasst kein Spiel seines Vereins und möchte auch zu Spielen in anderen Städten mitfahren. {B|A|C|D|E|F|G|H|I|X}
6. Herr Aydin singt gern, kann aber keine Noten lesen. {C|A|B|D|E|F|G|H|I|X}
7. Mia ist 15 und möchte bei der Feuerwehr mitmachen. {X|A|B|C|D|E|F|G|H|I}`,
ex:['F: Lesepaten helfen Grundschulkindern – vormittags.','A: Im Tierheim kann man mit Hunden spazieren gehen, ohne selbst einen Hund zu halten.','D: Zwei zahme Kaninchen, am liebsten an eine Familie mit Garten.','G: Der Heimatverein sucht Helfer für das Volksfest; Neue sind willkommen.','B: Der Fanclub fährt „gemeinsam zu allen Auswärtsspielen“.','C: Der Chor sucht Männerstimmen; Noten lesen ist nicht nötig.','X: Die Feuerwehr (E) nimmt Mitglieder erst „ab 17 Jahren“.']});

T(13,{k:'rf',s:'Hören',t:'Hören plus: Interview im Tierheim',q:'Hören Sie das Interview. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.',
au:['Moderator: In unserer Reihe „Mit Herz dabei“ begrüße ich heute Marta Kern. Sie arbeitet seit fünfzehn Jahren als Tierpflegerin im Tierheim unserer Stadt. Frau Kern, wie viele Tiere leben im Moment bei Ihnen?',
'Frau Kern: Zurzeit sind es ungefähr 120: Hunde, Katzen, Kaninchen, Meerschweinchen, zwei Papageien und sogar eine Schildkröte. Im Sommer werden es immer mehr.',
'Moderator: Warum gerade im Sommer?',
'Frau Kern: Weil viele Leute in den Urlaub fahren und nicht wissen, wohin mit dem Tier. Manche bringen es zu uns, andere setzen es einfach aus. Das macht mich jedes Jahr wieder wütend.',
'Moderator: Was ist das Schwierigste an Ihrem Beruf?',
'Frau Kern: Nicht die Arbeit selbst, obwohl sie körperlich anstrengend ist. Schwer ist es, wenn ein alter Hund jahrelang bei uns bleibt, weil alle nur junge Hunde wollen. Dabei sind ältere Tiere oft ruhiger und anhänglicher.',
'Moderator: Kann bei Ihnen jeder ein Tier bekommen?',
'Frau Kern: Nein. Wir führen zuerst ein langes Gespräch und besuchen die Leute zu Hause. Ein großer Hund in einer Einzimmerwohnung im vierten Stock, das geht nicht. Und wir geben kein Tier als Überraschungsgeschenk ab. Die ganze Familie muss einverstanden sein.',
'Moderator: Was kostet es, ein Tier aufzunehmen?',
'Frau Kern: Für einen Hund nehmen wir 250 Euro, für eine Katze 120. Dafür ist das Tier geimpft und untersucht. Das Geld deckt aber nur einen kleinen Teil unserer Kosten. Ohne Spenden und ohne unsere freiwilligen Helfer müssten wir schließen.',
'Moderator: Wie kann man helfen, wenn man kein Tier aufnehmen kann?',
'Frau Kern: Kommen Sie zum Spazierengehen mit unseren Hunden. Oder bringen Sie alte Decken und Handtücher vorbei. Davon haben wir nie genug. Und am ersten Sonntag im Mai ist unser Fest. Da können Sie alle Tiere kennenlernen.',
'Moderator: Herzlichen Dank, Frau Kern, und alles Gute für Ihre Tiere.'],
i:[['Frau Kern arbeitet seit fünf Jahren im Tierheim.',0],['Im Sommer kommen besonders viele Tiere ins Tierheim.',1],['Am schwierigsten findet Frau Kern die körperliche Arbeit.',0],['Ältere Hunde finden schwerer ein neues Zuhause als junge.',1],['Bevor jemand ein Tier bekommt, kommt das Tierheim zu Besuch.',1],['Man kann im Tierheim ein Tier als Überraschung für jemand anderen abholen.',0],['Die Gebühren reichen aus, um das Tierheim zu finanzieren.',0],['Das Tierheim braucht alte Decken und Handtücher.',1]],
ex:['Sie arbeitet dort „seit fünfzehn Jahren“.','„Im Sommer werden es immer mehr.“','Schwierig ist „nicht die Arbeit selbst“, sondern dass alte Hunde lange bleiben.','Ein alter Hund bleibt oft jahrelang, „weil alle nur junge Hunde wollen“.','„Wir … besuchen die Leute zu Hause.“','„Wir geben kein Tier als Überraschungsgeschenk ab.“','„Das Geld deckt aber nur einen kleinen Teil unserer Kosten.“','„Bringen Sie alte Decken und Handtücher vorbei. Davon haben wir nie genug.“']});

/* ---------- Kapitel 14 ---------- */
T(14,{k:'rf',hd:['Ja','Nein'],s:'Lesen',t:'Lesen plus: Forum – Immer Trinkgeld geben?',q:'Lesen Sie die Beiträge. Findet die Person, dass man grundsätzlich Trinkgeld geben sollte? Kreuzen Sie an: Ja oder Nein.',
r:`<b>Forum „Alltag und Service“: Gehört Trinkgeld immer dazu?</b>
<b>Carolina:</b> Ich arbeite seit sechs Jahren im Service. Vom Stundenlohn allein könnte ich meine Miete kaum bezahlen. Das Trinkgeld ist für mich kein Extra, sondern ein fester Teil meines Verdienstes. Zehn Prozent sollten selbstverständlich sein.
<b>Herr Maier:</b> Ich bezahle für mein Essen, und im Preis ist die Bedienung enthalten. Wenn das Personal zu wenig verdient, soll der Chef die Löhne erhöhen – das ist nicht die Aufgabe der Gäste.
<b>Ines:</b> Beim Friseur, im Taxi, beim Lieferdienst: Überall wird etwas erwartet. Ich gebe nur dann etwas, wenn jemand wirklich mehr getan hat als nötig. Selbstverständlich ist das für mich nicht.
<b>Tom:</b> Als Student habe ich selbst Pizza ausgefahren, bei Regen und Schnee. Seitdem gebe ich immer etwas, auch wenn der Service nur normal war. Man weiß nie, wie der Tag des anderen gewesen ist.
<b>Frau Hofer:</b> In meinem Herkunftsland gibt man kein Trinkgeld; dort wäre es fast eine Beleidigung. Hier habe ich mich daran gewöhnt und finde es inzwischen eine schöne Art, Danke zu sagen. Ich gebe jedes Mal ein bisschen.
<b>Karim:</b> Am Kartengerät werden mir jetzt 15, 20 oder 25 Prozent vorgeschlagen – sogar am Kiosk, wo ich mir den Kaffee selbst hole. Das ärgert mich. Trinkgeld muss freiwillig bleiben; eine Pflicht lehne ich ab.
<b>Nora:</b> Handwerker, Paketboten, die Putzhilfe im Hotel: Sie alle machen anstrengende Arbeit für wenig Geld. Ein, zwei Euro tun mir nicht weh. Für mich gehört das einfach dazu.`,
i:[['Carolina',1],['Herr Maier',0],['Ines',0],['Tom',1],['Frau Hofer',1],['Karim',0],['Nora',1]],
ex:['Carolina: „Zehn Prozent sollten selbstverständlich sein.“','Herr Maier: Höhere Löhne sind Sache des Chefs, „nicht die Aufgabe der Gäste“.','Ines gibt nur bei besonderem Service: „Selbstverständlich ist das für mich nicht.“','Tom: „Seitdem gebe ich immer etwas.“','Frau Hofer: „Ich gebe jedes Mal ein bisschen.“','Karim: „Trinkgeld muss freiwillig bleiben; eine Pflicht lehne ich ab.“','Nora: „Für mich gehört das einfach dazu.“']});

T(14,{k:'mc',s:'Hören',t:'Hören plus: Nachrichten von Dienstleistern',q:'Sie hören sechs kurze Texte. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
au:['Nummer eins. Sie hören eine Nachricht auf der Mailbox.',
'Mitarbeiter: Guten Tag, Herr Lang, hier ist das Autohaus Wolters. Ihr Wagen ist fast fertig. Die Inspektion und der Reifenwechsel sind erledigt. Allerdings haben wir festgestellt, dass die Bremsen vorn bald erneuert werden müssen. Das würde etwa 280 Euro kosten. Sollen wir das gleich mitmachen? Dann können Sie das Auto erst morgen abholen. Bitte rufen Sie uns bis 16 Uhr zurück.',
'Nummer zwei. Sie hören eine Ansage am Telefon.',
'Ansage: Hier ist der Salon Haarscharf. Wir sind vom 3. bis 17. August im Urlaub. Termine können Sie in dieser Zeit über unsere Internetseite buchen. Ab dem 18. August sind wir wieder für Sie da, neu auch montags.',
'Nummer drei. Sie hören einen Verbrauchertipp im Radio.',
'Sprecherin: Sie haben sich ausgesperrt? Vorsicht bei Schlüsseldiensten aus dem Internet! Manche verlangen mehrere Hundert Euro für fünf Minuten Arbeit. Unser Tipp: Fragen Sie schon am Telefon nach dem Festpreis mit Anfahrt. Und speichern Sie am besten jetzt die Nummer eines Dienstes aus Ihrem Stadtteil.',
'Nummer vier. Sie hören eine Nachricht auf dem Anrufbeantworter.',
'Herr Kaya: Hallo Frau Albrecht, hier ist die Dachdeckerei Kaya. Wegen des Sturms von gestern haben wir sehr viele Notfälle. Deshalb können wir morgen leider nicht zu Ihnen kommen. Ich schlage den nächsten Dienstag um acht Uhr vor. Wenn Ihnen das nicht passt, schreiben Sie mir bitte eine Nachricht.',
'Nummer fünf. Sie hören eine Durchsage im Baumarkt.',
'Durchsage: Liebe Kundinnen und Kunden, in unserer Werkstatt im Erdgeschoss schneiden wir Holz kostenlos für Sie zu, wenn Sie es bei uns gekauft haben. Schlüssel können Sie dort ebenfalls nachmachen lassen. Die Wartezeit beträgt im Moment etwa 20 Minuten.',
'Nummer sechs. Sie hören eine Nachricht eines Lieferdienstes.',
'Mitarbeiterin: Guten Tag, hier ist der Lieferdienst Frischekiste. Ihre Bestellung kommt heute nicht wie geplant zwischen 17 und 19 Uhr, sondern erst zwischen 19 und 21 Uhr. Wenn Sie dann nicht zu Hause sind, stellen wir die Kiste vor Ihre Wohnungstür. Als Entschuldigung bekommen Sie fünf Euro Rabatt auf die nächste Bestellung.'],
i:[['Warum soll Herr Lang zurückrufen?',['Er soll entscheiden, ob die Bremsen erneuert werden.','Er soll einen Termin für die Inspektion machen.','Er soll das Auto sofort abholen.']],
['Was ist ab dem 18. August neu?',['Der Salon hat auch montags geöffnet.','Man kann Termine online buchen.','Der Salon hat eine neue Adresse.']],
['Was sollte man am Telefon tun?',['nach dem gesamten Preis fragen','die eigene Adresse nicht nennen','im Voraus bezahlen']],
['Warum kommt der Dachdecker morgen nicht?',['Er hat nach dem Unwetter zu viele dringende Aufträge.','Er ist krank.','Es fehlt Material.']],
['Für wen ist das Zuschneiden von Holz kostenlos?',['für Kunden, die das Holz im Baumarkt gekauft haben','für alle Besucher','nur für Kunden mit Kundenkarte']],
['Was passiert, wenn die Kundin am Abend nicht zu Hause ist?',['Die Kiste wird vor die Tür gestellt.','Die Lieferung kommt am nächsten Tag.','Die Kiste wird beim Nachbarn abgegeben.']]],
ex:['„Sollen wir das gleich mitmachen? … Bitte rufen Sie uns bis 16 Uhr zurück.“','„Ab dem 18. August sind wir wieder für Sie da, neu auch montags.“','„Fragen Sie schon am Telefon nach dem Festpreis mit Anfahrt.“','„Wegen des Sturms von gestern haben wir sehr viele Notfälle.“','Kostenlos, „wenn Sie es bei uns gekauft haben“.','„… stellen wir die Kiste vor Ihre Wohnungstür.“']});

/* ---------- Kapitel 15 ---------- */
T(15,{k:'mc',s:'Lesen',t:'Lesen plus: Zeitungsartikel – Quereinsteiger',q:'Lesen Sie den Zeitungsartikel. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
r:`<b>Vom Koch zum Programmierer: Quereinsteiger sind gefragt</b>
Zwölf Jahre lang stand Mateo Ruiz in Restaurantküchen, oft bis Mitternacht und an jedem Wochenende. Heute sitzt der 36-Jährige in einem Büro und schreibt Programme für eine Versicherung. Er ist Quereinsteiger – und damit keine Ausnahme mehr.
Weil in vielen Branchen Fachkräfte fehlen, schreiben immer mehr Firmen ihre Stellen auch für Bewerber ohne passende Ausbildung aus. Besonders häufig ist das in der IT, in der Pflege und im Handwerk. „Früher haben wir zuerst auf das Arbeitszeugnis geschaut“, sagt eine Personalchefin. „Heute fragen wir: Welche Fähigkeiten hat jemand, und will er dazulernen?“
Für Ruiz begann alles mit einem kostenlosen Onlinekurs, den er nachts nach der Arbeit machte. Danach besuchte er neun Monate lang eine Weiterbildung. In dieser Zeit lebte die Familie vom Gehalt seiner Frau. „Das war ein Risiko“, gibt er zu. „Aber noch zwanzig Jahre Nachtschichten wollte ich nicht.“
Im Vorstellungsgespräch überzeugte er nicht mit Noten, sondern mit Eigenschaften aus seinem alten Beruf: In einer Küche muss man unter Druck ruhig bleiben, im Team arbeiten und Fehler sofort korrigieren. Genau das braucht man auch beim Programmieren.
Ganz einfach war der Wechsel trotzdem nicht. Im ersten Jahr verdiente Ruiz weniger als vorher, und manche Kollegen zweifelten an ihm. Heute leitet er ein kleines Team. Sein Rat an andere: „Wartet nicht auf den perfekten Moment. Fangt mit einem kleinen Kurs an und schaut, ob es euch Spaß macht.“`,
i:[['Was hat Mateo Ruiz früher gemacht?',['Er hat als Koch gearbeitet.','Er hat bei einer Versicherung gearbeitet.','Er hat Informatik studiert.']],
['Warum stellen Firmen häufiger Quereinsteiger ein?',['Weil es zu wenige ausgebildete Fachkräfte gibt.','Weil Quereinsteiger weniger Gehalt verlangen.','Weil Zeugnisse nicht mehr erlaubt sind.']],
['Worauf achtet die Personalchefin heute besonders?',['auf Fähigkeiten und Lernbereitschaft','auf die Noten im Zeugnis','auf das Alter der Bewerber']],
['Wovon lebte die Familie während der Weiterbildung?',['vom Einkommen seiner Frau','von seinem Lohn als Koch','von einem Kredit']],
['Womit überzeugte Ruiz im Vorstellungsgespräch?',['mit Stärken aus seinem alten Beruf','mit sehr guten Noten','mit einer Empfehlung seines Chefs']],
['Was rät er anderen?',['klein anzufangen und es auszuprobieren','auf den richtigen Zeitpunkt zu warten','sofort die Stelle zu kündigen']]],
ex:['„Zwölf Jahre lang stand Mateo Ruiz in Restaurantküchen.“','„Weil in vielen Branchen Fachkräfte fehlen …“','„Welche Fähigkeiten hat jemand, und will er dazulernen?“','„In dieser Zeit lebte die Familie vom Gehalt seiner Frau.“','Er überzeugte „mit Eigenschaften aus seinem alten Beruf“.','„Fangt mit einem kleinen Kurs an und schaut, ob es euch Spaß macht.“']});

T(15,{k:'mc',s:'Hören',t:'Hören plus: Vortrag – Fehler im Vorstellungsgespräch',q:'Hören Sie den Vortrag. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
au:['Beraterin: Guten Abend. Schön, dass Sie zu unserem Bewerbungstraining gekommen sind. Ich bin Susanne Peters und berate seit zwanzig Jahren Menschen bei der Stellensuche. Heute spreche ich über das Vorstellungsgespräch und über Fehler, die ich immer wieder sehe.',
'Beraterin: Der häufigste Fehler passiert schon vor dem Gespräch: Die Bewerber wissen zu wenig über die Firma. Lesen Sie die Internetseite, merken Sie sich zwei, drei Fakten und überlegen Sie, warum Sie genau dort arbeiten möchten. Der Satz „Ich brauche eine Stelle“ ist ehrlich, aber keine gute Antwort.',
'Beraterin: Der nächste Punkt ist die Pünktlichkeit. Kommen Sie zehn Minuten früher, nicht eine halbe Stunde. Wer viel zu früh da ist, stört. Und wenn Sie sich wirklich verspäten, rufen Sie an. Eine Verspätung ist kein Drama, Schweigen schon.',
'Beraterin: Dann die berühmte Frage nach den Schwächen. Bitte sagen Sie nicht: „Ich bin zu perfektionistisch.“ Das hat jeder Personalchef schon hundertmal gehört. Nennen Sie eine echte kleine Schwäche und erzählen Sie, was Sie dagegen tun. Zum Beispiel: „Vor Gruppen zu sprechen fiel mir schwer, deshalb habe ich einen Kurs besucht.“',
'Beraterin: Viele vergessen außerdem, selbst Fragen zu stellen. Am Ende heißt es fast immer: „Haben Sie noch Fragen?“ Wer dann nur den Kopf schüttelt, wirkt wenig interessiert. Fragen Sie nach der Einarbeitung oder nach dem Team. Nach Urlaub und Gehalt fragen Sie besser erst, wenn die Firma das Thema anspricht.',
'Beraterin: Und schließlich die Gehaltsvorstellung. Nennen Sie eine konkrete Zahl, brutto pro Jahr, und begründen Sie sie. Informieren Sie sich vorher, was in Ihrer Branche üblich ist. Wer zögert oder sagt, das Gehalt sei ihm egal, verschenkt Geld.',
'Beraterin: Nächste Woche üben wir das alles in Rollenspielen. Bringen Sie bitte eine Stellenanzeige mit, auf die Sie sich wirklich bewerben möchten.'],
i:[['Was ist laut Frau Peters der häufigste Fehler?',['Man hat sich nicht über die Firma informiert.','Man kommt zu spät.','Man trägt die falsche Kleidung.']],
['Wann sollte man zum Gespräch erscheinen?',['zehn Minuten vor dem Termin','eine halbe Stunde vor dem Termin','auf die Minute genau']],
['Wie soll man auf die Frage nach Schwächen antworten?',['eine echte Schwäche nennen und sagen, wie man daran arbeitet','sagen, dass man zu perfektionistisch ist','sagen, dass man keine Schwächen hat']],
['Welche eigenen Fragen passen am Ende des Gesprächs?',['Fragen zur Einarbeitung und zum Team','Fragen zum Urlaub','am besten gar keine']],
['Was empfiehlt sie beim Thema Gehalt?',['eine konkrete Zahl zu nennen und zu begründen','die Firma einen Vorschlag machen zu lassen','zu sagen, dass Geld nicht wichtig ist']],
['Was sollen die Teilnehmer nächste Woche mitbringen?',['eine Stellenanzeige','ihre Zeugnisse','ein Bewerbungsfoto']]],
ex:['„Die Bewerber wissen zu wenig über die Firma.“','„Kommen Sie zehn Minuten früher, nicht eine halbe Stunde.“','„Nennen Sie eine echte kleine Schwäche und erzählen Sie, was Sie dagegen tun.“','„Fragen Sie nach der Einarbeitung oder nach dem Team.“','„Nennen Sie eine konkrete Zahl, brutto pro Jahr, und begründen Sie sie.“','„Bringen Sie bitte eine Stellenanzeige mit.“']});

/* ---------- Kapitel 16 ---------- */
T(16,{k:'rf',s:'Lesen',t:'Lesen plus: Die Schlichtungsstelle',q:'Lesen Sie die Information. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.',
r:`<b>Streit mit den Nachbarn? Die Schlichtungsstelle hilft</b>
Lärm am Abend, ein Baum an der Grundstücksgrenze, Krach im Treppenhaus: Aus kleinen Meinungsverschiedenheiten wird schnell ein großer Konflikt. Bevor Sie zum Anwalt gehen, können Sie sich an die Schlichtungsstelle der Stadt wenden.
<b>So funktioniert es:</b> Sie rufen uns an oder schreiben uns. Wir laden dann beide Seiten zu einem Gespräch ein. Die Teilnahme ist freiwillig – niemand kann gezwungen werden zu kommen. Das Gespräch leitet eine ausgebildete Schlichterin oder ein Schlichter. Sie entscheiden nicht, wer recht hat, sondern helfen beiden Seiten, selbst eine Lösung zu finden.
<b>Regeln im Gespräch:</b> Jede Seite darf ausreden. Beleidigungen und alte Vorwürfe haben keinen Platz. Alles, was gesagt wird, bleibt vertraulich.
<b>Ergebnis:</b> Wenn Sie sich einigen, schreiben wir die Vereinbarung auf, und beide unterschreiben. In etwa sieben von zehn Fällen gelingt das schon beim ersten Termin. Gibt es keine Einigung, können Sie immer noch vor Gericht gehen.
<b>Kosten und Termine:</b> Ein Gespräch dauert höchstens zwei Stunden und kostet 30 Euro pro Seite. Wer wenig Geld hat, zahlt nichts. Termine gibt es auch abends ab 18 Uhr.
<b>Was wir nicht tun:</b> Wir beraten nicht in Rechtsfragen und schlichten nicht bei Streit mit dem Vermieter. Dafür ist der Mieterverein zuständig.
Sie finden uns im Rathaus, Zimmer 114.`,
i:[['Man muss zuerst mit einem Anwalt sprechen, bevor man zur Schlichtungsstelle geht.',0],['Wer eingeladen wird, muss zum Gespräch kommen.',0],['Die Schlichter bestimmen, wer im Recht ist.',0],['Was im Gespräch besprochen wird, wird nicht weitererzählt.',1],['Die meisten Fälle werden schon beim ersten Treffen gelöst.',1],['Menschen mit wenig Geld müssen nichts bezahlen.',1],['Nach einem Schlichtungsgespräch darf man nicht mehr vor Gericht gehen.',0],['Bei Problemen mit dem Vermieter hilft die Schlichtungsstelle nicht.',1]],
ex:['„Bevor Sie zum Anwalt gehen, können Sie sich an die Schlichtungsstelle … wenden.“','„Die Teilnahme ist freiwillig.“','„Sie entscheiden nicht, wer recht hat.“','„Alles, was gesagt wird, bleibt vertraulich.“','„In etwa sieben von zehn Fällen gelingt das schon beim ersten Termin.“','„Wer wenig Geld hat, zahlt nichts.“','„Gibt es keine Einigung, können Sie immer noch vor Gericht gehen.“','Die Stelle schlichtet „nicht bei Streit mit dem Vermieter“.']});

T(16,{k:'sel',so:1,s:'Hören',t:'Hören plus: Diskussion – Streit sofort ansprechen?',q:QW,
au:['Moderator: Willkommen bei „Reden wir darüber“. Heute geht es um Streit. Soll man Ärger sofort ansprechen oder lieber eine Nacht darüber schlafen? Im Studio sind die Psychologin Frau Lang, Herr Akin, Vater von drei Kindern, und Mia, die in einer Wohngemeinschaft lebt. Mia, wie macht ihr das in der WG?',
'Mia: Früher haben wir alles in den Gruppenchat geschrieben. Das war eine Katastrophe. Ein Satz ohne Mimik und Tonfall wird sofort missverstanden. Jetzt gilt bei uns: Kritik nur persönlich, am Küchentisch.',
'Herr Akin: Bei uns zu Hause knallt es eher sofort. Ich bin ein Mensch, der sich schnell aufregt, und nach zehn Minuten ist alles vergessen. Meine Frau ist das Gegenteil. Sie sagt drei Tage nichts, und ich merke nicht einmal, dass sie verletzt ist.',
'Frau Lang: Das ist ganz typisch. Es gibt Menschen, die Streit brauchen, um sich zu befreien, und andere, die Zeit brauchen. Keins von beiden ist falsch. Schwierig wird es nur, wenn man den anderen ignoriert. Schweigen als Strafe ist das Schlimmste für eine Beziehung.',
'Mia: Was mir geholfen hat, sind Ich-Botschaften. Ich sage nicht mehr: Du räumst nie auf. Ich sage: Ich fühle mich nicht wohl, wenn die Küche schmutzig ist. Das klingt am Anfang komisch, aber niemand muss sich verteidigen.',
'Herr Akin: Mit Kindern funktioniert das erstaunlich gut. Schwerer fällt es mir, mich zu entschuldigen, wenn ich zu laut geworden bin. Aber ich finde, Kinder sollen sehen, dass auch Erwachsene Fehler zugeben.',
'Frau Lang: Da haben Sie völlig recht. Und noch ein Tipp: Vereinbaren Sie ein Wort für eine Pause. Wenn einer es sagt, hören beide auf und sprechen eine Stunde später weiter. Im Ärger sagt man Dinge, die man nicht zurücknehmen kann.',
'Mia: Und danach hilft manchmal einfach eine Umarmung.',
'Moderator: Ein versöhnliches Schlusswort. Vielen Dank!'],
x:`1. {Mia|Herr Akin|Frau Lang} hat schlechte Erfahrungen mit Kritik in schriftlichen Nachrichten gemacht.
2. {Herr Akin|Mia|Frau Lang} wird schnell wütend, beruhigt sich aber auch schnell wieder.
3. {Frau Lang|Mia|Herr Akin} erklärt, dass Menschen unterschiedlich mit Ärger umgehen.
4. {Frau Lang|Mia|Herr Akin} hält es für besonders schädlich, wenn man nicht mehr miteinander spricht.
5. {Mia|Herr Akin|Frau Lang} spricht über die eigenen Gefühle, statt Vorwürfe zu machen.
6. {Herr Akin|Mia|Frau Lang} findet es wichtig, sich bei den eigenen Kindern zu entschuldigen.
7. {Frau Lang|Mia|Herr Akin} empfiehlt, einen Streit zu unterbrechen und später weiterzureden.
8. {Herr Akin|Mia|Frau Lang} lebt mit einem Menschen zusammen, der bei Ärger lange schweigt.`,
ex:['Mia: Im Gruppenchat wird ein Satz „sofort missverstanden“.','Herr Akin: Er regt sich schnell auf, „und nach zehn Minuten ist alles vergessen“.','Frau Lang: Manche brauchen Streit, andere Zeit – „Keins von beiden ist falsch.“','Frau Lang: „Schweigen als Strafe ist das Schlimmste für eine Beziehung.“','Mia benutzt Ich-Botschaften: „Ich fühle mich nicht wohl, wenn …“','Herr Akin: Kinder sollen sehen, „dass auch Erwachsene Fehler zugeben“.','Frau Lang: „Vereinbaren Sie ein Wort für eine Pause.“','Herr Akin: Seine Frau „sagt drei Tage nichts“.']});

/* ---------- Kapitel 17 ---------- */
T(17,{k:'sel',so:1,s:'Lesen',t:'Lesen plus: Anzeigen – Kultur in der Stadt',q:QA,
r:`<b>A · Stadttheater</b> – Die Komödie „Zwei Koffer zu viel“ hat am Freitag um 19.30 Uhr Premiere. Weitere Aufführungen bis Ende Mai. Restkarten an der Abendkasse.
<b>B · Kunstmuseum</b> – Sonderausstellung „Licht und Schatten: Porträts aus fünf Jahrhunderten“. Führung sonntags um 11 Uhr. Alle Räume sind barrierefrei. Bis 30. Juni.
<b>C · Kino unter Sternen</b> – Im Schlosshof zeigen wir an jedem Freitag im Juli einen Krimi. Beginn, sobald es dunkel ist. Bitte Decken mitbringen. Bei Regen fällt die Vorstellung aus.
<b>D · Galerie am Fluss</b> – Zeitgenössische Malerei junger Künstlerinnen. Eröffnung am Donnerstag um 18 Uhr mit Musik, Eintritt frei. Alle Bilder können gekauft werden.
<b>E · Kinderoper „Der Mond im Koffer“</b> – Für Kinder ab 5 Jahren. Dauer: 50 Minuten ohne Pause. Samstag und Sonntag um 15 Uhr im Kleinen Haus.
<b>F · Aquarellkurs für Anfänger</b> – Fünf Abende in der Volkshochschule, Material inklusive. Höchstens acht Teilnehmer.
<b>G · Lange Nacht der Museen</b> – Zwölf Häuser, ein Ticket für 15 Euro. Von 18 bis 1 Uhr. Die Sonderbusse zwischen den Museen sind kostenlos.
<b>H · Lesung</b> – Die Krimiautorin Hanna Sommer liest aus der Fortsetzung ihres Erfolgsromans. Mittwoch um 20 Uhr in der Buchhandlung am Markt. Karten nur im Vorverkauf.
<b>I · Offene Werkstatt</b> – Schauen Sie zu, wie eine Skulptur aus Stein entsteht. Samstag von 10 bis 16 Uhr beim Bildhauer in der Mühlgasse. Kinder dürfen mit Ton arbeiten.
<b>J · Konzert im Dom</b> – Orgel und Chor, Sonntag um 17 Uhr. Eintritt frei, um eine Spende wird gebeten.`,
x:`1. Frau Kowalski sitzt im Rollstuhl und interessiert sich für gemalte Bilder von Menschen aus früheren Zeiten. {B|A|C|D|E|F|G|H|I|J|X}
2. Herr Okonkwo möchte selbst malen lernen, hat aber noch nie einen Pinsel in der Hand gehabt. {F|A|B|C|D|E|G|H|I|J|X}
3. Lea möchte am Wochenende mit ihrer sechsjährigen Nichte eine kurze Aufführung mit Musik besuchen. {E|A|B|C|D|F|G|H|I|J|X}
4. Paul und Greta wollen an einem Abend möglichst viele Ausstellungen sehen und das Auto stehen lassen. {G|A|B|C|D|E|F|H|I|J|X}
5. Herr Wagner liest gern spannende Kriminalromane und möchte eine Schriftstellerin persönlich erleben. {H|A|B|C|D|E|F|G|I|J|X}
6. Frau Aydin möchte für ihr Wohnzimmer ein modernes Bild kaufen. {D|A|B|C|E|F|G|H|I|J|X}
7. Tom möchte am Samstagabend ein Rockkonzert besuchen. {X|A|B|C|D|E|F|G|H|I|J}`,
ex:['B: Die Ausstellung zeigt Porträts aus fünf Jahrhunderten, und alle Räume sind barrierefrei.','F: Der Aquarellkurs ist „für Anfänger“.','E: Die Kinderoper ist für Kinder ab 5 und dauert nur 50 Minuten.','G: Zwölf Museen an einem Abend, die Sonderbusse sind kostenlos.','H: Eine Krimiautorin liest aus ihrem neuen Roman.','D: In der Galerie hängt zeitgenössische Malerei, und „alle Bilder können gekauft werden“.','X: Ein Rockkonzert wird nicht angeboten.']});

T(17,{k:'rf',s:'Hören',t:'Hören plus: Interview mit einer Restauratorin',q:'Hören Sie das Interview. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.',
au:['Moderatorin: In „Kultur am Mittag“ spreche ich heute mit Elena Castillo. Sie ist Restauratorin am Kunstmuseum und hat gerade zwei Jahre lang an einem einzigen Gemälde gearbeitet. Frau Castillo, zwei Jahre für ein Bild, wie ist das möglich?',
'Frau Castillo: Das Bild ist fast 400 Jahre alt und war in einem sehr schlechten Zustand. Früher hing es in einer Kirche, wo es feucht war und Kerzen brannten. Die Farben waren unter einer dunklen Schicht kaum noch zu erkennen. Diese Schicht habe ich Millimeter für Millimeter entfernt.',
'Moderatorin: Malen Sie denn auch selbst etwas dazu, wenn Stellen fehlen?',
'Frau Castillo: Nur sehr wenig, und immer so, dass man es später wieder entfernen kann. Das ist die wichtigste Regel in meinem Beruf: nichts tun, was man nicht rückgängig machen kann. Ich bin keine Künstlerin, ich diene dem Kunstwerk.',
'Moderatorin: Gab es bei dieser Arbeit eine Überraschung?',
'Frau Castillo: Ja, eine große! Unter dem dunklen Hintergrund kam ein Fenster mit einer Landschaft zum Vorschein, mit einem Fluss bis zum Horizont. Jemand hatte es vor langer Zeit übermalt. Jetzt wirkt das ganze Bild heller und freundlicher.',
'Moderatorin: Wie wird man eigentlich Restauratorin?',
'Frau Castillo: Man studiert fünf Jahre, und vorher macht man meistens ein Praktikum in einer Werkstatt. Man braucht Geduld, eine ruhige Hand und überraschend viel Chemie. Ich muss genau wissen, wie Farben und Lacke reagieren.',
'Moderatorin: Haben Sie keine Angst, etwas zu zerstören?',
'Frau Castillo: Respekt, ja. Angst, nein. Wir testen jedes Mittel zuerst an einer winzigen Stelle am Rand. Und wenn ich unsicher bin, höre ich für den Tag auf. Müde sollte man in diesem Beruf nicht arbeiten.',
'Moderatorin: Wo können unsere Hörerinnen und Hörer das Bild sehen?',
'Frau Castillo: Ab Samstag hängt es wieder im großen Saal im ersten Stock. Und an jedem ersten Mittwoch im Monat kann man mir in der Werkstatt über die Schulter schauen. Dafür muss man sich allerdings anmelden, weil der Raum klein ist.'],
i:[['Frau Castillo hat zwei Jahre lang an mehreren Bildern gearbeitet.',0],['Das Gemälde hing früher in einer Kirche.',1],['Was sie ergänzt, kann man später wieder entfernen.',1],['Frau Castillo sieht sich selbst als Künstlerin.',0],['Unter der dunklen Farbe wurde eine Landschaft entdeckt.',1],['Für den Beruf braucht man kein Studium.',0],['Neue Mittel probiert sie zuerst an einer kleinen Stelle aus.',1],['In die Werkstatt kann man jederzeit ohne Anmeldung kommen.',0]],
ex:['Sie arbeitete „an einem einzigen Gemälde“.','„Früher hing es in einer Kirche.“','Sie malt nur so, „dass man es später wieder entfernen kann“.','„Ich bin keine Künstlerin, ich diene dem Kunstwerk.“','„… kam ein Fenster mit einer Landschaft zum Vorschein.“','„Man studiert fünf Jahre.“','„Wir testen jedes Mittel zuerst an einer winzigen Stelle am Rand.“','„Dafür muss man sich allerdings anmelden.“']});

/* ---------- Kapitel 18 ---------- */
T(18,{k:'rf',hd:['Ja','Nein'],s:'Lesen',t:'Lesen plus: Forum – Auslandszeit als Pflicht?',q:'Lesen Sie die Beiträge. Ist die Person dafür, dass ein Auslandsaufenthalt für alle jungen Menschen Pflicht wird? Kreuzen Sie an: Ja oder Nein.',
r:`<b>Forum „Europa und wir“: Sollten alle jungen Menschen ein halbes Jahr im Ausland verbringen müssen?</b>
<b>Sofia:</b> Mein Jahr in einer Gastfamilie in Portugal hat mich mehr verändert als die ganze Schulzeit. Ich bin selbstbewusster zurückgekehrt und sehe mein eigenes Land mit anderen Augen. Diese Erfahrung sollte niemand verpassen – deshalb bin ich für eine Pflicht.
<b>Herr Petrov:</b> Eine Pflicht ist der falsche Weg. Wer nicht will, sitzt dann sechs Monate schlecht gelaunt in einem fremden Land und lernt nichts. Solche Erfahrungen muss man freiwillig machen, sonst sind sie wertlos.
<b>Lukas:</b> Ich mache eine Ausbildung zum Schreiner. Programme fürs Ausland gibt es fast nur für Studierende. Wenn die Auslandszeit für alle Pflicht wäre, müsste der Staat endlich auch für Auszubildende Plätze und Geld organisieren. Genau deshalb bin ich dafür.
<b>Frau Santos:</b> Und wer bezahlt das? Meine Tochter müsste ihren Nebenjob aufgeben, und wir könnten ihr nichts dazugeben. Solange nicht garantiert ist, dass alle Kosten übernommen werden, lehne ich so eine Vorschrift ab.
<b>Tiago:</b> Europa funktioniert nur, wenn die Menschen einander kennen. Wer ein halbes Jahr in Polen oder Griechenland gelebt hat, glaubt keine Vorurteile mehr. Für mich wäre ein Pflichtsemester die beste Investition in den Frieden.
<b>Marie:</b> Ich kümmere mich neben der Schule um meine Großmutter. Ein halbes Jahr weg, das geht bei uns nicht. Es gibt viele Gründe, warum jemand zu Hause bleiben muss. Eine Regel für alle wäre ungerecht.
<b>Herr Lindner:</b> Als Lehrer erlebe ich, wie weltoffen Schüler nach einem Austausch zurückkommen. Trotzdem: Neugier kann man nicht befehlen. Ich wünsche mir mehr Stipendien und bessere Information, aber keinen Zwang.`,
i:[['Sofia',1],['Herr Petrov',0],['Lukas',1],['Frau Santos',0],['Tiago',1],['Marie',0],['Herr Lindner',0]],
ex:['Sofia: „… deshalb bin ich für eine Pflicht.“','Herr Petrov: „Eine Pflicht ist der falsche Weg.“','Lukas: Mit einer Pflicht müsste der Staat auch Auszubildenden helfen – „Genau deshalb bin ich dafür.“','Frau Santos: „… lehne ich so eine Vorschrift ab.“','Tiago: Ein Pflichtsemester wäre „die beste Investition in den Frieden“.','Marie: „Eine Regel für alle wäre ungerecht.“','Herr Lindner wünscht sich Stipendien, „aber keinen Zwang“.']});

T(18,{k:'mc',s:'Hören',t:'Hören plus: Vortrag – Arbeiten in einem anderen EU-Land',q:'Hören Sie den Vortrag. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
au:['Referent: Guten Tag, meine Damen und Herren. Mein Name ist Paulo Sousa, ich arbeite in der Europa-Beratung der Arbeitsagentur. In der nächsten halben Stunde erkläre ich Ihnen, was Sie beachten müssen, wenn Sie in einem anderen Land der Europäischen Union arbeiten möchten.',
'Referent: Die wichtigste Nachricht zuerst: Als Bürgerin oder Bürger eines EU-Landes brauchen Sie keine Arbeitserlaubnis. Sie dürfen in jedem Mitgliedstaat eine Stelle suchen und annehmen, zu denselben Bedingungen wie die Menschen dort. Ein Visum ist nicht nötig; Ihr Personalausweis oder Reisepass genügt. Für Menschen aus Ländern außerhalb der EU gelten andere Regeln. Wenn das für Sie zutrifft, kommen Sie bitte nach dem Vortrag zu mir.',
'Referent: Wenn Sie länger als drei Monate bleiben, müssen Sie sich in vielen Ländern bei einer Behörde anmelden. Das ist meistens eine Formalität, aber vergessen Sie es nicht.',
'Referent: Schwieriger ist oft die Anerkennung Ihres Berufs. In vielen Berufen können Sie einfach anfangen. Bei anderen, zum Beispiel in der Pflege, als Ärztin oder als Lehrer, muss das Land Ihren Abschluss zuerst prüfen. Das kann einige Monate dauern. Stellen Sie den Antrag deshalb so früh wie möglich, am besten noch bevor Sie umziehen.',
'Referent: Auch die Sprache sollten Sie nicht unterschätzen. In internationalen Firmen kommen Sie oft mit Englisch zurecht. Aber beim Arzt, auf dem Amt oder im Gespräch mit den Nachbarn hilft Ihnen nur die Landessprache. Wer sie lernt, lebt sich schneller ein.',
'Referent: Und was ist mit der Rente? Keine Sorge: Die Jahre, die Sie in verschiedenen EU-Ländern gearbeitet haben, gehen nicht verloren. Sie werden später zusammengerechnet.',
'Referent: Zum Schluss ein praktischer Tipp. Auf dem europäischen Jobportal finden Sie Stellenangebote aus allen Mitgliedstaaten, und dort gibt es auch Beraterinnen und Berater, die kostenlos helfen. Die Adresse steht auf dem Blatt, das ich gleich verteile.'],
i:[['Was brauchen EU-Bürger, um in einem anderen EU-Land zu arbeiten?',['nur einen gültigen Ausweis oder Pass','ein Visum','eine Arbeitserlaubnis']],
['Was sollen Menschen aus Ländern außerhalb der EU tun?',['nach dem Vortrag mit dem Referenten sprechen','dieselben Regeln befolgen','einen Antrag am Ausgang ausfüllen']],
['Was muss man in vielen Ländern tun, wenn man länger als drei Monate bleibt?',['sich bei einer Behörde anmelden','eine Sprachprüfung machen','kurz in die Heimat zurückreisen']],
['Was sagt der Referent über die Anerkennung von Berufen?',['In manchen Berufen wird der Abschluss zuerst geprüft.','In allen Berufen kann man sofort anfangen.','Die Anerkennung dauert immer nur wenige Tage.']],
['Wann reicht Englisch nach Meinung des Referenten nicht aus?',['im Alltag, zum Beispiel beim Arzt oder auf dem Amt','in internationalen Firmen','Englisch reicht immer aus.']],
['Was passiert mit den Arbeitsjahren in verschiedenen EU-Ländern?',['Sie werden für die Rente zusammengezählt.','Es zählen nur die Jahre im letzten Land.','Sie gehen verloren.']],
['Wo findet man Stellenangebote aus allen EU-Ländern?',['auf einem europäischen Jobportal','nur in der Arbeitsagentur am Wohnort','in den Botschaften']]],
ex:['„Ein Visum ist nicht nötig; Ihr Personalausweis oder Reisepass genügt.“','„Wenn das für Sie zutrifft, kommen Sie bitte nach dem Vortrag zu mir.“','Man muss sich „in vielen Ländern bei einer Behörde anmelden“.','In manchen Berufen „muss das Land Ihren Abschluss zuerst prüfen“.','„Beim Arzt, auf dem Amt oder im Gespräch mit den Nachbarn hilft Ihnen nur die Landessprache.“','Die Jahre „werden später zusammengerechnet“.','„Auf dem europäischen Jobportal finden Sie Stellenangebote aus allen Mitgliedstaaten.“']});
})();
