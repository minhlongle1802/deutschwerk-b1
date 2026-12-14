/* DeutschWerk B1 – Erweiterung „Lesen und Hören plus“, Kapitel 7–12. Reihenfolge nicht ändern, nur anhängen. */
(function(){
const T=(n,a)=>window.PLUS.push([n,'t',a]);
const QA='Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt zu welcher Situation? Für eine Situation gibt es keine passende Anzeige: Wählen Sie dann X.';
const QW='Hören Sie die Diskussion. Wer sagt das? Wählen Sie die Person aus.';

/* ---------- Kapitel 7 ---------- */
T(7,{k:'mc',s:'Lesen',t:'Lesen plus: Zeitungsartikel – Ein Dorf geht online',q:'Lesen Sie den Zeitungsartikel. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
r:`<b>Schnelles Internet statt langer Wege: Ein Dorf geht online</b>
Birkenried hat 900 Einwohner, eine Bäckerei und seit zwei Jahren das schnellste Internet im ganzen Landkreis. Die Leitung haben die Bewohner zum Teil selbst gebaut: An vier Wochenenden gruben sie die Gräben für die Kabel, um Kosten zu sparen.
Seitdem hat sich viel verändert. Früher pendelte die Grafikerin Paula Winter jeden Tag 70 Kilometer in die Stadt. Heute arbeitet sie drei Tage pro Woche im „Dorfbüro“, einem alten Stall, den die Gemeinde umgebaut hat. Dort gibt es zwölf Arbeitsplätze, einen Drucker und einen Raum für Videokonferenzen. „Zu Hause gab es zu viel Ablenkung“, sagt sie. „Hier bin ich produktiv und habe trotzdem um fünf Feierabend.“
Auch die Älteren profitieren. Einmal pro Woche erklären Jugendliche im Gemeindehaus, wie man ein Passwort ändert oder mit den Enkeln per Video telefoniert. Die Sprechstunde der Hausärztin findet jeden Mittwoch online statt.
Nicht alle sind begeistert. Landwirt Henrik Maier vermisst die Gespräche auf der Straße: „Früher hat man sich beim Bäcker getroffen. Jetzt sitzen alle vor dem Bildschirm.“ Die Bürgermeisterin bleibt trotzdem optimistisch. Seit das Netz da ist, sind acht junge Familien ins Dorf gezogen – zum ersten Mal seit Jahrzehnten wächst Birkenried wieder. Ihre Prognose: „In fünf Jahren brauchen wir eine größere Kita.“`,
i:[['Wie haben die Bewohner beim Bau der Leitung geholfen?',['Sie haben selbst Gräben für die Kabel gegraben.','Sie haben Geld für die Kabel gesammelt.','Sie haben eine Firma aus der Stadt bezahlt.']],
['Was hat sich für Paula Winter verändert?',['Sie muss nicht mehr jeden Tag in die Stadt fahren.','Sie arbeitet jetzt nur noch zu Hause.','Sie hat einen neuen Beruf gelernt.']],
['Was ist das „Dorfbüro“?',['ein umgebautes Gebäude mit Arbeitsplätzen','das Büro der Bürgermeisterin','ein Geschäft für Computer und Drucker']],
['Wer hilft den älteren Menschen mit der Technik?',['junge Leute aus dem Dorf','die Hausärztin','die Mitarbeiter des Dorfbüros']],
['Was kritisiert Henrik Maier?',['Man begegnet sich seltener persönlich.','Das Internet ist noch zu langsam.','Die Bäckerei hat geschlossen.']],
['Warum ist die Bürgermeisterin optimistisch?',['Weil wieder Familien nach Birkenried ziehen.','Weil die Kita schon vergrößert wurde.','Weil alle Bewohner zufrieden sind.']]],
ex:['„An vier Wochenenden gruben sie die Gräben für die Kabel.“','Früher pendelte sie jeden Tag; heute arbeitet sie drei Tage pro Woche im Dorf.','Das Dorfbüro ist „ein alter Stall, den die Gemeinde umgebaut hat“, mit zwölf Arbeitsplätzen.','„Einmal pro Woche erklären Jugendliche im Gemeindehaus …“','„Früher hat man sich beim Bäcker getroffen. Jetzt sitzen alle vor dem Bildschirm.“','„… sind acht junge Familien ins Dorf gezogen.“']});

T(7,{k:'mc',s:'Hören',t:'Hören plus: Vortrag – Künstliche Intelligenz im Alltag',q:'Hören Sie den Vortrag. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
au:['Referentin: Guten Abend und herzlich willkommen in der Volkshochschule. Mein Name ist Greta Albers, ich bin Informatikerin, und mein Thema heute lautet: Künstliche Intelligenz im Alltag. Fragen können Sie gern am Ende stellen.',
'Referentin: Zuerst eine Überraschung: Fast alle von Ihnen benutzen künstliche Intelligenz schon jeden Tag. Wenn Ihr Handy ein Gesicht auf einem Foto erkennt, wenn ein Sprachassistent das Licht einschaltet oder wenn Ihr E-Mail-Programm Werbung aussortiert: Überall dort arbeitet ein Programm, das aus Beispielen gelernt hat.',
'Referentin: Was wird sich in den nächsten Jahren verändern? Niemand kann die Zukunft voraussagen, aber einige Entwicklungen sind sehr wahrscheinlich. Übersetzungsprogramme werden so gut werden, dass man sich im Urlaub fast überall verständigen kann. In der Medizin werden Programme Ärztinnen und Ärzten helfen, Krankheiten früher zu erkennen. Die Entscheidung trifft aber weiterhin ein Mensch.',
'Referentin: Viele fragen mich: Bedroht diese Technologie meinen Arbeitsplatz? Meine Antwort ist: Einige Tätigkeiten werden verschwinden, vor allem solche, die sich ständig wiederholen. Gleichzeitig entstehen neue Berufe. Das war bei jeder großen Erfindung so. Wichtig ist, dass wir bereit sind, immer wieder Neues zu lernen.',
'Referentin: Zum Schluss noch drei Ratschläge. Glauben Sie nicht alles, was ein Programm schreibt. Es kann Fehler machen und klingt dabei trotzdem überzeugend. Geben Sie außerdem keine persönlichen Daten ein, zum Beispiel Passwörter oder Kontonummern. Und probieren Sie es einfach aus. Nur wer eine Technik kennt, kann mitreden. Nächste Woche zeige ich Ihnen in einem Kurs, wie das geht. Die Anmeldung liegt am Ausgang.'],
i:[['Wann können die Zuhörer Fragen stellen?',['nach dem Vortrag','jederzeit während des Vortrags','nur schriftlich am Ausgang']],
['Was sagt die Referentin über künstliche Intelligenz im Alltag?',['Die meisten Menschen nutzen sie bereits täglich.','Sie wird erst in einigen Jahren wichtig.','Nur Fachleute können sie benutzen.']],
['Was sagt sie über Programme in der Medizin?',['Sie unterstützen Ärzte, entscheiden aber nicht allein.','Sie werden Ärzte bald ersetzen.','Sie erkennen Krankheiten später als Ärzte.']],
['Welche Tätigkeiten sind ihrer Meinung nach besonders bedroht?',['Arbeiten, die sich immer wiederholen','alle Berufe im Büro','neue Berufe']],
['Warum soll man Texten eines Programms nicht blind vertrauen?',['Sie können falsch sein, obwohl sie überzeugend klingen.','Sie enthalten immer Werbung.','Sie sind meistens schwer zu verstehen.']],
['Was bietet die Referentin nächste Woche an?',['einen Kurs zum Ausprobieren','einen zweiten Vortrag','eine Beratung am Telefon']]],
ex:['„Fragen können Sie gern am Ende stellen.“','„Fast alle von Ihnen benutzen künstliche Intelligenz schon jeden Tag.“','Programme helfen – „Die Entscheidung trifft aber weiterhin ein Mensch.“','Verschwinden werden „vor allem solche, die sich ständig wiederholen“.','Ein Programm „kann Fehler machen und klingt dabei trotzdem überzeugend“.','„Nächste Woche zeige ich Ihnen in einem Kurs, wie das geht.“']});

/* ---------- Kapitel 8 ---------- */
T(8,{k:'rf',s:'Lesen',t:'Lesen plus: Regeln für den Wochenmarkt',q:'Lesen Sie die Information. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.',
r:`<b>Wochenmarkt auf dem Rathausplatz – das Wichtigste für Händler und Gäste</b>
<b>Marktzeiten:</b> Der Markt findet mittwochs und samstags von 7 bis 13 Uhr statt. Fällt ein Markttag auf einen Feiertag, wird der Markt auf den Tag davor verlegt.
<b>Wer darf verkaufen?</b> Einen Stand bekommt nur, wer Lebensmittel, Blumen oder Pflanzen anbietet. Mindestens die Hälfte des Sortiments muss aus der Region kommen. Importierte Ware ist erlaubt, wenn auf dem Etikett das Herkunftsland steht.
<b>Aufbau und Abbau:</b> Die Stände dürfen ab 5.30 Uhr aufgebaut werden. Lieferwagen müssen den Platz bis 6.45 Uhr verlassen. Um 14 Uhr muss der Platz sauber und leer sein. Ihre Abfälle nehmen die Händler selbst wieder mit.
<b>Preise und Waagen:</b> Alle Preise müssen gut sichtbar sein. Die Waagen werden einmal im Jahr von der Gemeinde kontrolliert.
<b>Probieren:</b> Kostproben, zum Beispiel eine Scheibe Wurst oder ein Stück Käse, dürfen angeboten werden, wenn sie abgedeckt sind.
<b>Für unsere Gäste:</b> Hunde sind an der Leine zu führen. Fahrräder bitte nicht über den Markt schieben, sondern an den Ständern am Rand abstellen. Bringen Sie am besten eigene Taschen mit – Plastiktüten werden auf unserem Markt nicht mehr ausgegeben.
Die Marktleitung erreichen Sie an Markttagen am Infostand neben dem Brunnen.`,
i:[['Wenn der Mittwoch ein Feiertag ist, findet der Markt am Dienstag statt.',1],['Auf dem Markt darf man auch Kleidung verkaufen.',0],['Alle Waren müssen aus der Region kommen.',0],['Um 7 Uhr dürfen keine Lieferwagen mehr auf dem Platz stehen.',1],['Die Gemeinde holt nach dem Markt den Müll der Händler ab.',0],['Kostproben sind erlaubt, wenn sie abgedeckt sind.',1],['Sein Fahrrad soll man am Rand des Marktes stehen lassen.',1]],
ex:['Der Markt „wird auf den Tag davor verlegt“ – also auf den Dienstag.','Einen Stand bekommt nur, wer „Lebensmittel, Blumen oder Pflanzen“ anbietet.','Nur „mindestens die Hälfte des Sortiments“ muss aus der Region kommen.','„Lieferwagen müssen den Platz bis 6.45 Uhr verlassen.“','„Ihre Abfälle nehmen die Händler selbst wieder mit.“','Kostproben dürfen angeboten werden, „wenn sie abgedeckt sind“.','Fahrräder soll man „an den Ständern am Rand abstellen“.']});

T(8,{k:'sel',so:1,s:'Hören',t:'Hören plus: Diskussion – Regional oder billig?',q:QW,
au:['Moderator: Willkommen bei „Markt und Meinung“. Unser Thema heute: Lebensmittel aus der Region. Können und wollen wir uns das leisten? Meine Gäste sind die Landwirtin Frau Keller, Herr Brandt, der einen Supermarkt leitet, und die Studentin Lena. Frau Keller, fangen wir bei Ihnen an.',
'Frau Keller: Gern. Wir bauen Gemüse an und halten Hühner. Im Hofladen kostet ein Ei bei uns 45 Cent. Das klingt viel, aber davon bezahle ich Futter, Stall und zwei Angestellte. Wer nur auf den Preis schaut, bekommt Ware, bei der irgendjemand in der Lieferkette schlecht bezahlt wird.',
'Herr Brandt: Da muss ich widersprechen. In meinem Markt gibt es beides: das günstige Ei und das vom Bauern aus der Nachbarschaft. Die Kunden entscheiden. Und ehrlich gesagt: Am Monatsende greifen die meisten zum billigeren Produkt.',
'Lena: Das kann ich bestätigen. Ich habe 250 Euro im Monat für Essen. Ich würde gern öfter im Bioladen einkaufen, aber das ist einfach nicht drin. Dafür kaufe ich saisonal: im Winter Kohl statt Tomaten. Das ist billig und trotzdem regional.',
'Frau Keller: Genau das meine ich! Man muss nicht alles ändern. Aber Erdbeeren im Dezember, die um die halbe Welt geflogen sind, die braucht wirklich niemand.',
'Herr Brandt: Solange die Kunden danach fragen, biete ich sie an. Allerdings haben wir seit diesem Jahr ein eigenes Regal mit Produkten von zwölf Höfen aus dem Landkreis. Das läuft besser, als ich erwartet hatte.',
'Lena: Mir fehlt oft die Information. Auf vielen Etiketten steht nur, wo etwas verpackt wurde. Ich möchte wissen, woher die Zutaten wirklich kommen.',
'Moderator: Ein Wunsch an die Politik also. Vielen Dank Ihnen dreien.'],
x:`1. {Frau Keller|Herr Brandt|Lena} erklärt, warum die eigenen Produkte mehr kosten.
2. {Herr Brandt|Frau Keller|Lena} sagt, dass viele Kunden am Monatsende sparen.
3. {Lena|Frau Keller|Herr Brandt} hat nur wenig Geld für Lebensmittel.
4. {Lena|Frau Keller|Herr Brandt} kauft Gemüse passend zur Jahreszeit.
5. {Frau Keller|Herr Brandt|Lena} findet Obst, das mit dem Flugzeug kommt, überflüssig.
6. {Herr Brandt|Frau Keller|Lena} verkauft seit Kurzem Waren von Höfen aus der Umgebung.
7. {Lena|Frau Keller|Herr Brandt} wünscht sich genauere Angaben zur Herkunft.`,
ex:['Frau Keller: Von 45 Cent pro Ei bezahlt sie „Futter, Stall und zwei Angestellte“.','Herr Brandt: „Am Monatsende greifen die meisten zum billigeren Produkt.“','Lena: „Ich habe 250 Euro im Monat für Essen.“','Lena: „Dafür kaufe ich saisonal: im Winter Kohl statt Tomaten.“','Frau Keller: Erdbeeren im Dezember „braucht wirklich niemand“.','Herr Brandt: „… ein eigenes Regal mit Produkten von zwölf Höfen aus dem Landkreis“.','Lena: „Ich möchte wissen, woher die Zutaten wirklich kommen.“']});

/* ---------- Kapitel 9 ---------- */
T(9,{k:'sel',so:1,s:'Lesen',t:'Lesen plus: Anzeigen – Wohnungssuche',q:QA,
r:`<b>A · Altbau im Zentrum</b> – 2 Zimmer, 58 m², 3. Stock ohne Aufzug, hohe Decken. Warmmiete 780 Euro. Ab sofort frei.
<b>B · Reihenhaus im Vorort</b> – 4 Zimmer, Garten und Garage. Kita und Grundschule sind zu Fuß erreichbar. 1.450 Euro kalt, frei ab 1. Juli.
<b>C · Zimmer in netter WG</b> – 16 m² in einer Dreier-WG nahe der Universität, Spülmaschine und Waschmaschine vorhanden. 390 Euro warm. Nur für Studierende.
<b>D · Wohnen auf Zeit</b> – 1 Zimmer im Dachgeschoss, 32 m², komplett möbliert. Für sechs Monate zu vermieten. 520 Euro warm.
<b>E · Neubau ohne Stufen</b> – 2 Zimmer im Erdgeschoss, 65 m², breite Türen, Terrasse. Der Hausmeister wohnt im Haus. 890 Euro warm.
<b>F · Kleingarten zu verpachten</b> – 300 m² mit Gartenhaus im Verein „Am Bach“. 280 Euro im Jahr. Wohnen ist dort nicht erlaubt.
<b>G · Über den Dächern</b> – Geräumige 3-Zimmer-Wohnung, 85 m², im 9. Stock eines Hochhauses (Aufzug). Großer Balkon mit Blick über die Stadt. Haustiere erlaubt. 980 Euro warm.
<b>H · Wohnungstausch</b> – Wir, ein älteres Ehepaar, tauschen unsere 4-Zimmer-Wohnung im Zentrum (1.100 Euro warm) gegen eine 2-Zimmer-Wohnung. Die Kinder sind ausgezogen.
<b>I · Stellplatz</b> – Platz in einer Tiefgarage am Hauptbahnhof, 60 Euro im Monat.`,
x:`1. Herr Albers ist 78 Jahre alt und sitzt im Rollstuhl. Er sucht eine Wohnung ohne Treppen. {E|A|B|C|D|F|G|H|I|X}
2. Mira beginnt im Oktober ihr Studium, hat wenig Geld und wohnt gern mit anderen zusammen. {C|A|B|D|E|F|G|H|I|X}
3. Familie Santos hat zwei kleine Kinder und möchte ein Haus mit Garten mieten, nicht mitten in der Stadt. {B|A|C|D|E|F|G|H|I|X}
4. Jamal macht ein halbes Jahr lang ein Praktikum in der Stadt und besitzt keine eigenen Möbel. {D|A|B|C|E|F|G|H|I|X}
5. Frau Hofer hat zwei Katzen und wünscht sich eine große Wohnung mit schöner Aussicht. {G|A|B|C|D|E|F|H|I|X}
6. Das Ehepaar Wagner wohnt in zwei Zimmern im Zentrum, erwartet das dritte Kind und braucht dringend mehr Platz. {H|A|B|C|D|E|F|G|I|X}
7. Herr Petrenko möchte nicht mehr mieten, sondern eine Wohnung kaufen. {X|A|B|C|D|E|F|G|H|I}`,
ex:['E: Erdgeschoss, „ohne Stufen“, breite Türen – passend für einen Rollstuhl.','C: günstiges WG-Zimmer nahe der Universität, nur für Studierende.','B: Haus mit Garten im Vorort, Kita und Schule in der Nähe.','D: möbliert und für sechs Monate zu vermieten.','G: geräumig, Blick über die Stadt, „Haustiere erlaubt“.','H: Das ältere Ehepaar tauscht vier Zimmer gegen eine 2-Zimmer-Wohnung.','X: Alle Anzeigen sind Mietangebote; nichts wird verkauft.']});

T(9,{k:'rf',s:'Hören',t:'Hören plus: Anruf beim Hausmeister',q:'Hören Sie das Telefongespräch. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.',
au:['Herr Schmitt: Schmitt, Hausmeister.',
'Frau Santos: Guten Morgen, Herr Schmitt, hier ist Santos aus dem zweiten Stock. Haben Sie kurz Zeit? Ich habe gleich mehrere Probleme.',
'Herr Schmitt: Na, dann erzählen Sie mal.',
'Frau Santos: Zuerst das Wichtigste: Im Bad haben wir Schimmel an der Decke, direkt über der Dusche. Ich lüfte jeden Tag, aber er kommt immer wieder.',
'Herr Schmitt: Hm. Das klingt nach einem Wasserschaden in der Wohnung über Ihnen. Dort ist vor einem Monat jemand eingezogen und hat das Bad umgebaut. Ich schaue mir das heute Nachmittag an. Sind Sie gegen vier zu Hause?',
'Frau Santos: Ich nicht, aber mein Mann. Dann noch etwas: Die Waschmaschine in der Waschküche ist schon wieder kaputt. Am Aushang steht, dass sie letzte Woche repariert wurde.',
'Herr Schmitt: Wurde sie auch. Aber irgendjemand stopft immer zu viel Wäsche hinein. Der Techniker kommt am Donnerstag. Bis dahin können Sie die Maschine im Nachbarhaus benutzen. Den Schlüssel bekommen Sie von mir.',
'Frau Santos: Danke. Und noch eine Sache: Im Flur stehen seit Wochen drei Fahrräder. Mit dem Kinderwagen komme ich kaum vorbei.',
'Herr Schmitt: Das ist laut Hausordnung verboten. Ich hänge heute einen Zettel auf. Wenn die Räder am Montag noch da sind, stelle ich sie in den Keller.',
'Frau Santos: Sehr gut. Und zum Schluss etwas Schönes: Wir möchten im Juni ein Hoffest organisieren. Dürfen wir dafür die Bänke aus dem Keller nehmen?',
'Herr Schmitt: Natürlich! Sagen Sie mir rechtzeitig Bescheid, dann mähe ich vorher noch den Rasen. Und wenn es Kuchen gibt, komme ich auch.',
'Frau Santos: Abgemacht. Bis heute Nachmittag!'],
i:[['Frau Santos hat Schimmel in der Küche.',0],['Der Hausmeister vermutet, dass das Wasser aus der Wohnung darüber kommt.',1],['Herr Schmitt will heute gegen 16 Uhr vorbeikommen.',1],['Die Waschmaschine ist noch nie repariert worden.',0],['Frau Santos darf vorübergehend im Nachbarhaus waschen.',1],['Laut Hausordnung dürfen Fahrräder im Flur stehen.',0],['Der Hausmeister bringt die Fahrräder noch heute in den Keller.',0],['Für das Hoffest dürfen die Mieter die Bänke benutzen.',1]],
ex:['Der Schimmel ist „im Bad … an der Decke“.','„Das klingt nach einem Wasserschaden in der Wohnung über Ihnen.“','„Ich schaue mir das heute Nachmittag an. Sind Sie gegen vier zu Hause?“','Sie wurde letzte Woche repariert: „Wurde sie auch.“','„Bis dahin können Sie die Maschine im Nachbarhaus benutzen.“','„Das ist laut Hausordnung verboten.“','Erst „wenn die Räder am Montag noch da sind“, stellt er sie in den Keller.','Auf die Frage nach den Bänken antwortet er: „Natürlich!“']});

/* ---------- Kapitel 10 ---------- */
T(10,{k:'rf',hd:['Ja','Nein'],s:'Lesen',t:'Lesen plus: Forum – Für Nachrichten im Netz bezahlen?',q:'Lesen Sie die Beiträge. Findet die Person es richtig, für Nachrichten im Internet zu bezahlen? Kreuzen Sie an: Ja oder Nein.',
r:`<b>Leserforum: Sollten Nachrichten im Internet etwas kosten?</b>
<b>Julia:</b> Guter Journalismus kostet Geld. Eine Redaktion muss recherchieren, Tatsachen prüfen und Fehler korrigieren. Wenn niemand dafür bezahlt, gibt es bald nur noch Schlagzeilen und Werbung. Deshalb habe ich zwei Zeitungen abonniert.
<b>Niklas:</b> Ich bin Student und kann mir kein Abo leisten. Wenn alle guten Artikel hinter einer Bezahlschranke verschwinden, bleiben für Leute wie mich nur die unseriösen Seiten übrig. Das kann doch nicht das Ziel sein.
<b>Frau Wagner:</b> Für meine Tageszeitung aus Papier habe ich vierzig Jahre lang bezahlt. Warum sollte derselbe Text plötzlich nichts mehr wert sein, nur weil ich ihn auf dem Bildschirm lese?
<b>Deniz:</b> Information ist ein Grundrecht. Wir zahlen doch schon den Rundfunkbeitrag. Damit sollten auch gute Nachrichtenseiten für alle finanziert werden – und nicht durch teure Abos.
<b>Hanna:</b> Kostenlos ist im Netz gar nichts. Entweder zahle ich mit Geld oder mit meinen Daten. Da gebe ich lieber ein paar Euro aus und werde nicht ständig von Werbung abgelenkt.
<b>Herr Novak:</b> Einerseits verstehe ich die Verlage. Andererseits zahle ich schon für drei Streamingdienste. Noch ein Abo kommt für mich nicht infrage. Solange es Nachrichten woanders umsonst gibt, lese ich sie dort.
<b>Lea:</b> Seit ich für eine Wochenzeitung bezahle, lese ich weniger, aber gründlicher. Früher habe ich nur Überschriften überflogen und alles weitergeleitet, ohne es zu prüfen. Das Abo war für mich die beste Entscheidung.`,
i:[['Julia',1],['Niklas',0],['Frau Wagner',1],['Deniz',0],['Hanna',1],['Herr Novak',0],['Lea',1]],
ex:['Julia: „Guter Journalismus kostet Geld.“ Sie hat zwei Zeitungen abonniert.','Niklas befürchtet, dass Leute ohne Geld nur noch unseriöse Seiten lesen können.','Frau Wagner: Ein Text ist auch auf dem Bildschirm etwas wert.','Deniz möchte Nachrichtenseiten für alle, „nicht durch teure Abos“.','Hanna: „Da gebe ich lieber ein paar Euro aus.“','Herr Novak: „Noch ein Abo kommt für mich nicht infrage.“','Lea: „Das Abo war für mich die beste Entscheidung.“']});

T(10,{k:'mc',s:'Hören',t:'Hören plus: Ansagen, Tipps und Nachrichten',q:'Sie hören sechs kurze Texte. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
au:['Nummer eins. Sie hören eine Ansage am Telefon.',
'Ansage: Willkommen beim Kundenservice von Telenova. Wegen eines Updates sind unsere Systeme heute zwischen 20 und 23 Uhr nicht erreichbar. In dieser Zeit können Sie weder Ihre Rechnung ansehen noch Ihren Tarif ändern. Telefonieren und Surfen funktionieren wie gewohnt.',
'Nummer zwei. Sie hören einen Tipp im Radio.',
'Sprecher: Was passiert mit Ihren Fotos, wenn das Handy gestohlen wird oder ins Wasser fällt? Machen Sie mindestens einmal im Monat eine Sicherungskopie. Am sichersten ist eine externe Festplatte, die nicht ständig mit dem Computer verbunden ist.',
'Nummer drei. Sie hören eine Durchsage in der Bibliothek.',
'Durchsage: Liebe Besucherinnen und Besucher, bitte denken Sie daran: Im Lesesaal sind Telefonate nicht erlaubt. Schalten Sie Ihr Handy bitte in den Flugmodus oder stellen Sie es lautlos. Zum Telefonieren benutzen Sie bitte das Treppenhaus. Ladegeräte können Sie an der Information ausleihen.',
'Nummer vier. Sie hören eine Nachricht auf der Mailbox.',
'Frau Keller: Hallo Ben, hier ist Mama. Ich habe eine Nachricht bekommen, angeblich von meiner Bank. Ich soll auf einen Link klicken und mein Passwort eingeben. Das kommt mir komisch vor. Ich habe noch nichts angeklickt. Kannst du heute Abend vorbeikommen und dir das ansehen?',
'Nummer fünf. Sie hören eine Meldung im Lokalradio.',
'Sprecherin: Für eine Umfrage hat die Hochschule tausend Jugendliche aus unserer Region befragt. Im Durchschnitt verbringen sie mehr als drei Stunden täglich am Handy. Überraschend ist: Mehr als die Hälfte findet selbst, dass das zu viel ist. Jeder Dritte hat schon einmal versucht, eine Woche lang auf soziale Medien zu verzichten.',
'Nummer sechs. Sie hören eine Information der Volkshochschule.',
'Sprecher: Im Kurs „Falschmeldungen erkennen“ lernen Sie an zwei Abenden, wie Sie Quellen prüfen und Bilder mit einer Suchmaschine zurückverfolgen. Der Kurs ist kostenlos, aber die Plätze sind begrenzt. Bitte bringen Sie ein eigenes Handy oder einen Laptop mit.'],
i:[['Was kann man heute Abend nicht tun?',['die Rechnung im Kundenkonto ansehen','telefonieren','im Internet surfen']],
['Wo sollte man die Sicherungskopie speichern?',['auf einer Festplatte, die man getrennt aufbewahrt','nur auf dem Handy','in einer E-Mail an sich selbst']],
['Wo darf man in der Bibliothek telefonieren?',['im Treppenhaus','im Lesesaal, wenn man leise spricht','an der Information']],
['Was hat die Mutter bisher gemacht?',['Sie hat nichts angeklickt.','Sie hat ihr Passwort eingegeben.','Sie hat ihre Bank angerufen.']],
['Welches Ergebnis der Umfrage ist überraschend?',['Die Mehrheit findet die eigene Handyzeit zu lang.','Die meisten Jugendlichen haben kein Handy.','Jugendliche benutzen das Handy weniger als früher.']],
['Was sollen die Teilnehmer zum Kurs mitbringen?',['ein eigenes Gerät','die Kursgebühr','eine aktuelle Zeitung']]],
ex:['„In dieser Zeit können Sie weder Ihre Rechnung ansehen noch Ihren Tarif ändern.“','Am sichersten ist „eine externe Festplatte, die nicht ständig mit dem Computer verbunden ist“.','„Zum Telefonieren benutzen Sie bitte das Treppenhaus.“','„Ich habe noch nichts angeklickt.“','„Mehr als die Hälfte findet selbst, dass das zu viel ist.“','„Bitte bringen Sie ein eigenes Handy oder einen Laptop mit.“']});

/* ---------- Kapitel 11 ---------- */
T(11,{k:'mc',s:'Lesen',t:'Lesen plus: Zeitungsartikel – Studieren ohne Abitur',q:'Lesen Sie den Zeitungsartikel. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
r:`<b>Mit 34 in den Hörsaal: Studieren ohne Abitur</b>
Tarek Mansour sitzt in der ersten Reihe des Hörsaals und schreibt mit. Die meisten seiner Kommilitonen sind fünfzehn Jahre jünger. Der 34-Jährige hat kein Abitur – und studiert trotzdem Elektrotechnik.
Möglich macht das eine Regelung für Berufstätige: Wer eine Ausbildung abgeschlossen und danach einige Jahre gearbeitet hat, darf sich an einer Hochschule bewerben. Mansour hat nach der Realschule Elektriker gelernt und zwölf Jahre in einem Betrieb gearbeitet. „Irgendwann wollte ich nicht nur Pläne ausführen, sondern selbst welche entwerfen“, sagt er.
Der Anfang war hart. In Mathematik fehlten ihm Grundlagen, die andere aus der Schule mitbrachten. Bei der ersten Prüfung ist er durchgefallen. Abbrechen wollte er trotzdem nicht: Er besuchte einen Vorkurs der Hochschule und lernte jeden Abend mit zwei Kommilitoninnen. Beim zweiten Versuch klappte es.
Dafür hat er anderen etwas voraus: Im Labor weiß er sofort, was zu tun ist. „Viele können eine Formel perfekt erklären, haben aber noch nie ein Kabel in der Hand gehabt“, sagt sein Dozent. „Herr Mansour hilft ihnen dann.“
Sein Studium bezahlt er mit einem Stipendium für Berufserfahrene und einem Nebenjob in seinem alten Betrieb. Dort kann er nach dem Bachelor als Ingenieur anfangen – das hat ihm der Chef schon versprochen.
Die Studienberatung rät allen Interessierten, sich früh zu informieren: Welche Fachrichtungen möglich sind, hängt vom gelernten Beruf ab.`,
i:[['Was ist an Tarek Mansour ungewöhnlich?',['Er studiert, obwohl er kein Abitur hat.','Er ist der jüngste Student im Hörsaal.','Er studiert zwei Fächer gleichzeitig.']],
['Wer darf ohne Abitur studieren?',['Wer eine Ausbildung abgeschlossen und Berufserfahrung hat.','Wer mindestens 34 Jahre alt ist.','Wer eine Prüfung in Mathematik bestanden hat.']],
['Warum wollte er studieren?',['Er wollte selbst planen und nicht nur ausführen.','Er hatte seine Stelle verloren.','Sein Chef hat es von ihm verlangt.']],
['Was tat er, nachdem er durchgefallen war?',['Er besuchte einen Vorkurs und lernte in einer Gruppe.','Er wechselte das Fach.','Er machte ein Jahr Pause.']],
['Was sagt der Dozent über ihn?',['Er hat praktische Erfahrung, die vielen fehlt.','Er kann Formeln am besten erklären.','Er braucht im Labor viel Hilfe.']],
['Wie bezahlt er sein Studium?',['mit einem Stipendium und einem Nebenjob','mit Geld von seinen Eltern','mit einem Kredit der Hochschule']]],
ex:['„Der 34-Jährige hat kein Abitur – und studiert trotzdem.“','„Wer eine Ausbildung abgeschlossen und danach einige Jahre gearbeitet hat, darf sich … bewerben.“','Er wollte „nicht nur Pläne ausführen, sondern selbst welche entwerfen“.','„Er besuchte einen Vorkurs der Hochschule und lernte jeden Abend mit zwei Kommilitoninnen.“','„Im Labor weiß er sofort, was zu tun ist.“ Viele andere haben „noch nie ein Kabel in der Hand gehabt“.','„… mit einem Stipendium für Berufserfahrene und einem Nebenjob in seinem alten Betrieb“.']});

T(11,{k:'mc',s:'Hören',t:'Hören plus: Infoveranstaltung zum Studienstart',q:'Hören Sie die Informationen. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
au:['Beraterin: Guten Tag und herzlich willkommen zur Infoveranstaltung für alle, die im Oktober ihr Studium bei uns beginnen. Ich bin Johanna Winter von der Studienberatung. In der nächsten halben Stunde erkläre ich Ihnen die wichtigsten Schritte bis zum Semesterstart.',
'Beraterin: Beginnen wir mit der Einschreibung. Sie haben Ihre Zulassung per E-Mail bekommen. Damit ist Ihr Platz aber noch nicht sicher. Sie müssen sich bis zum 15. September online einschreiben und den Semesterbeitrag überweisen. Wer diese Frist verpasst, verliert seinen Studienplatz.',
'Beraterin: Nun zu den Unterlagen. Laden Sie Ihr Zeugnis, ein Passfoto und die Bescheinigung Ihrer Krankenkasse hoch. Originale brauchen wir nicht, Kopien genügen. Internationale Studierende legen außerdem ihr Sprachzertifikat bei.',
'Beraterin: Der nächste Punkt ist der Stundenplan. An der Schule haben Sie ihn fertig bekommen, hier stellen Sie ihn selbst zusammen. Das klingt kompliziert, ist es aber nicht. In der Orientierungswoche vom 6. bis 10. Oktober helfen Ihnen Studierende aus höheren Semestern dabei. Bitte nehmen Sie unbedingt teil. Wer diese Woche schwänzt, hat es später schwer.',
'Beraterin: Viele von Ihnen fragen nach einem Stipendium. Es gibt mehr Möglichkeiten, als Sie denken, und nicht nur für die Allerbesten. Am Donnerstag um 14 Uhr findet dazu eine eigene Veranstaltung im Hörsaal 2 statt.',
'Beraterin: Und noch ein persönlicher Rat: Wenn Sie im ersten Semester merken, dass etwas nicht stimmt, dann warten Sie nicht bis zur Prüfung. Vielleicht passt das Fach nicht, vielleicht kommen Sie nicht mit oder fühlen sich allein. Kommen Sie in unsere Sprechstunde, dienstags und donnerstags von 10 bis 12 Uhr, ohne Termin. Dafür sind wir da. Und jetzt freue ich mich auf Ihre Fragen.'],
i:[['Was passiert, wenn man sich nicht bis zum 15. September einschreibt?',['Man verliert den Studienplatz.','Man muss eine Gebühr bezahlen.','Man beginnt ein Semester später.']],
['Welche Unterlagen genügen der Hochschule?',['Kopien','nur Originale','nur das Passfoto']],
['Was ist beim Stundenplan anders als an der Schule?',['Man stellt ihn selbst zusammen.','Er wird mit der Post geschickt.','Es gibt keinen Stundenplan.']],
['Wer hilft in der Orientierungswoche?',['erfahrene Studierende','die Krankenkasse','die Lehrer der Schule']],
['Was sagt Frau Winter über Stipendien?',['Sie sind nicht nur für die Besten.','Es gibt fast keine.','Alle bekommen automatisch eines.']],
['Was rät sie bei Problemen im ersten Semester?',['früh in die Sprechstunde zu kommen','bis nach der Prüfung zu warten','sofort das Fach zu wechseln']]],
ex:['„Wer diese Frist verpasst, verliert seinen Studienplatz.“','„Originale brauchen wir nicht, Kopien genügen.“','„… hier stellen Sie ihn selbst zusammen.“','Es helfen „Studierende aus höheren Semestern“.','Es gibt Möglichkeiten „nicht nur für die Allerbesten“.','„… dann warten Sie nicht bis zur Prüfung. Kommen Sie in unsere Sprechstunde.“']});

/* ---------- Kapitel 12 ---------- */
T(12,{k:'rf',s:'Lesen',t:'Lesen plus: Regeln am Wertstoffhof',q:'Lesen Sie die Information. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.',
r:`<b>Wertstoffhof Nord – so geht’s</b>
<b>Öffnungszeiten:</b> Dienstag bis Freitag von 9 bis 17 Uhr, Samstag von 8 bis 14 Uhr. Montags geschlossen.
<b>Was wir annehmen:</b> Altpapier, Altglas, Metall, Holz, Gartenabfälle, Elektroschrott, alte Möbel sowie Farben und Batterien. Für Privathaushalte aus dem Stadtgebiet ist die Abgabe kostenlos. Bitte bringen Sie Ihren Ausweis mit. Firmen wenden sich an die Sammelstelle im Gewerbegebiet.
<b>Was wir nicht annehmen:</b> Restmüll und Biomüll gehören in die Tonnen vor Ihrem Haus. Autoreifen nehmen wir nur gegen eine Gebühr von 3 Euro pro Stück.
<b>So bereiten Sie die Abgabe vor:</b> Sortieren Sie Ihre Wertstoffe bitte schon zu Hause. Gläser und Flaschen müssen leer sein; ausspülen müssen Sie sie nicht. Pfandflaschen geben Sie bitte im Geschäft zurück. Aus Elektrogeräten entfernen Sie vorher die Batterien.
<b>Auf dem Gelände:</b> Fahren Sie langsam und stellen Sie den Motor ab, während Sie ausladen. Kinder unter 12 Jahren bleiben bitte im Auto. Unsere Mitarbeiter beraten Sie gern; schwere Gegenstände dürfen sie aber nicht für Sie tragen.
<b>Noch brauchbar?</b> Gut erhaltene Möbel, Bücher und Geräte können Sie in unser Tauschregal stellen. Jeder darf dort etwas mitnehmen – kostenlos.
Gartenabfälle werden bei uns kompostiert. Den fertigen Kompost bekommen Sie im Frühjahr gratis, solange der Vorrat reicht.`,
i:[['Am Samstag um 15 Uhr ist der Wertstoffhof geöffnet.',0],['Privatpersonen aus der Stadt zahlen für die Abgabe von Elektroschrott nichts.',1],['Seinen Restmüll kann man auch zum Wertstoffhof bringen.',0],['Für alte Autoreifen muss man bezahlen.',1],['Flaschen muss man vor der Abgabe ausspülen.',0],['Die Mitarbeiter tragen schwere Möbel aus dem Auto.',0],['Aus dem Tauschregal darf man Dinge umsonst mitnehmen.',1]],
ex:['Samstags ist nur „von 8 bis 14 Uhr“ geöffnet.','„Für Privathaushalte aus dem Stadtgebiet ist die Abgabe kostenlos.“','„Restmüll und Biomüll gehören in die Tonnen vor Ihrem Haus.“','Autoreifen: „nur gegen eine Gebühr von 3 Euro pro Stück“.','Flaschen müssen leer sein; „ausspülen müssen Sie sie nicht“.','Schwere Gegenstände „dürfen sie aber nicht für Sie tragen“.','„Jeder darf dort etwas mitnehmen – kostenlos.“']});

T(12,{k:'sel',so:1,s:'Hören',t:'Hören plus: Diskussion – Einwegbecher verbieten?',q:QW,
au:['Moderatorin: Herzlich willkommen zum Bürgerforum. Die Stadt plant, Einwegbecher für Kaffee ab dem nächsten Jahr zu verbieten. Jeden Tag landen bei uns Tausende Becher im Müll. Frau Yilmaz, Sie besitzen ein Café am Bahnhof. Was würde ein Verbot für Sie bedeuten?',
'Frau Yilmaz: Zunächst einmal Kosten. Mehrwegbecher muss ich kaufen, spülen und lagern. Ich habe aber nur eine kleine Küche. Und morgens um sieben will niemand warten, bis ich seinen Becher ausgespült habe.',
'Herr Petrenko: Das verstehe ich. Aber die Becher sind innen mit Kunststoff beschichtet und lassen sich kaum recyceln. Sie werden fünfzehn Minuten benutzt und dann verbrannt. Das ist einfach umweltschädlich.',
'Sina: In unserer Schule haben wir vor einem Jahr ein Pfandsystem eingeführt. Jeder Becher kostet einen Euro Pfand. Am Anfang haben viele gemeckert, heute findet es fast jeder normal. Und der Schulhof ist viel sauberer.',
'Frau Yilmaz: An einer Schule kommen die Becher zurück. Meine Kunden steigen in den Zug und sind weg.',
'Herr Petrenko: Deshalb brauchen wir ein System für die ganze Stadt: Man leiht den Becher in einem Café und gibt ihn in einem anderen zurück. In anderen Städten funktioniert das seit Jahren.',
'Frau Yilmaz: Wenn die Stadt die Becher und eine zentrale Spülstation bezahlt, bin ich dabei. Allein schaffe ich das nicht.',
'Sina: Und es sollte einen Rabatt geben, wenn man den eigenen Becher mitbringt. Zwanzig Cent weniger, das merken junge Leute sofort.',
'Herr Petrenko: Einverstanden. Wichtig ist mir nur: Ein freiwilliges System reicht nicht. Ohne Verbot ändert sich nichts.',
'Moderatorin: Vielen Dank. Der Stadtrat entscheidet im März.'],
x:`1. {Frau Yilmaz|Herr Petrenko|Sina} hat zu wenig Platz, um viele Becher zu spülen.
2. {Herr Petrenko|Frau Yilmaz|Sina} erklärt, warum man die Becher schlecht wiederverwerten kann.
3. {Sina|Frau Yilmaz|Herr Petrenko} berichtet von guten Erfahrungen mit einem Pfand.
4. {Frau Yilmaz|Herr Petrenko|Sina} sagt, dass die eigenen Kunden die Becher nicht zurückbringen würden.
5. {Herr Petrenko|Frau Yilmaz|Sina} möchte, dass man Becher an verschiedenen Orten zurückgeben kann.
6. {Sina|Frau Yilmaz|Herr Petrenko} schlägt vor, dass Kaffee im eigenen Becher billiger ist.
7. {Herr Petrenko|Frau Yilmaz|Sina} ist überzeugt, dass es ohne Verbot nicht geht.
8. {Frau Yilmaz|Herr Petrenko|Sina} würde mitmachen, wenn die Stadt die Kosten übernimmt.`,
ex:['Frau Yilmaz: „Ich habe aber nur eine kleine Küche.“','Herr Petrenko: Die Becher sind „mit Kunststoff beschichtet und lassen sich kaum recyceln“.','Sina: An ihrer Schule gibt es seit einem Jahr ein Pfandsystem – „der Schulhof ist viel sauberer“.','Frau Yilmaz: „Meine Kunden steigen in den Zug und sind weg.“','Herr Petrenko: „Man leiht den Becher in einem Café und gibt ihn in einem anderen zurück.“','Sina: „Es sollte einen Rabatt geben, wenn man den eigenen Becher mitbringt.“','Herr Petrenko: „Ohne Verbot ändert sich nichts.“','Frau Yilmaz: „Wenn die Stadt die Becher und eine zentrale Spülstation bezahlt, bin ich dabei.“']});
})();
