/* DeutschWerk B1 – Erweiterung „Lesen und Hören plus“, Kapitel 1–6.
   Längere Texte mit Aufgabenformen wie in B1-Prüfungen. Reihenfolge nicht ändern, nur anhängen. */
(function(){
const T=(n,a)=>window.PLUS.push([n,'t',a]);
const QA='Lesen Sie die Situationen und die Anzeigen. Welche Anzeige passt zu welcher Situation? Für eine Situation gibt es keine passende Anzeige: Wählen Sie dann X.';
const QW='Hören Sie die Diskussion. Wer sagt das? Wählen Sie die Person aus.';

/* ---------- Kapitel 1 ---------- */
T(1,{k:'sel',so:1,s:'Lesen',t:'Lesen plus: Anzeigen – Urlaub an der Donau',q:QA,
r:`<b>A · Pension Uferblick</b> – Ruhige Einzel- und Doppelzimmer mit Blick auf die Donau. Auf Wunsch mit Halbpension: Frühstück und Abendessen auf unserer Terrasse. In der Nebensaison 20 % günstiger. Anreise ab 15 Uhr.
<b>B · Campingplatz Donauwiese</b> – Direkt am Fluss. Plätze für Zelte und Wohnmobile, kleiner Imbiss, Fahrradverleih. Geöffnet von April bis Oktober.
<b>C · Radtour „Von Burg zu Burg“</b> – Jeden Samstag um 10 Uhr. 35 Kilometer auf einer leichten Strecke fast ohne Hügel, Pause im Biergarten. Leihrad: 12 Euro.
<b>D · Stadtführung „Altstadt am Abend“</b> – Täglich um 19 Uhr ab Dom. In 90 Minuten zeigen wir Ihnen die Stadtmauer, das Denkmal am Rathaus und die schönsten Gassen – mit Geschichten aus 2000 Jahren. 9 Euro.
<b>E · Drei-Flüsse-Rundfahrt</b> – 45 Minuten auf dem Schiff, jede Stunde ab der Anlegestelle an der Promenade. Kinder bis 6 Jahre fahren kostenlos.
<b>F · Gasthaus „Zum Fischer“</b> – Regionale Küche: würzige Fischsuppe als Vorspeise, hausgemachte Nachspeisen. Montag Ruhetag.
<b>G · „Mitbringsel“</b> – Souvenirs aus der Region: Keramik, Honig, Postkarten. Mitten in der Fußgängerzone, auch sonntags geöffnet.
<b>H · Wanderung zur Burgruine</b> – Anderthalb Stunden steil bergauf, oben ein Aussichtspunkt mit Blick über das ganze Tal. Feste Schuhe nötig. Für Kinderwagen nicht geeignet.`,
x:`1. Herr Okafor reist allein und möchte in seiner Unterkunft auch zu Abend essen. {A|B|C|D|E|F|G|H|X}
2. Familie Brandt hat ein Zelt dabei und will nah am Wasser übernachten. {B|A|C|D|E|F|G|H|X}
3. Mia und Jonas wollen am Samstag Rad fahren, aber keine steilen Berge. {C|A|B|D|E|F|G|H|X}
4. Frau Lindner möchte an einem Sonntag noch ein Geschenk aus der Region kaufen. {G|A|B|C|D|E|F|H|X}
5. Herr Kaya sucht für heute Abend ein Programm, bei dem er etwas über die Geschichte der Stadt erfährt. {D|A|B|C|E|F|G|H|X}
6. Lea möchte mit ihrem Baby im Kinderwagen zu einer Ruine wandern. {X|A|B|C|D|E|F|G|H}
7. Die Großeltern Wolf wollen die Stadt vom Wasser aus sehen und wenig laufen. {E|A|B|C|D|F|G|H|X}`,
ex:['A: Die Pension bietet Halbpension, also auch Abendessen, und hat Einzelzimmer.','B: Der Campingplatz liegt direkt am Fluss und hat Plätze für Zelte.','C: Die Radtour findet samstags statt, die Strecke ist „fast ohne Hügel“.','G: Der Laden verkauft Souvenirs aus der Region und ist auch sonntags geöffnet.','D: Die Stadtführung beginnt um 19 Uhr und erzählt „Geschichten aus 2000 Jahren“.','X: Die Wanderung zur Ruine (H) ist „für Kinderwagen nicht geeignet“. Keine Anzeige passt.','E: Bei der Rundfahrt sitzt man auf dem Schiff und sieht die Stadt vom Wasser aus.']});

T(1,{k:'rf',s:'Hören',t:'Hören plus: In der Touristeninformation',q:'Hören Sie das Gespräch. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.',
au:['Mitarbeiterin: Touristeninformation, guten Tag! Was kann ich für Sie tun?',
'Herr Novak: Guten Tag. Ich bin gerade angekommen und bleibe bis Sonntag. Können Sie mir sagen, welche Sehenswürdigkeiten ich nicht verpassen sollte?',
'Mitarbeiterin: Gern. Den Dom sollten Sie auf jeden Fall sehen. Dort gibt es jeden Mittag um zwölf ein Orgelkonzert. Und bei sonnigem Wetter lohnt sich der Aussichtspunkt oben an der Burg.',
'Herr Novak: Wie komme ich dorthin? Ich bin zu Fuß unterwegs.',
'Mitarbeiterin: Das ist nicht weit. Sie gehen hier am Ausgang nach links und dann immer geradeaus bis zur Brücke. Sie überqueren die Donau und biegen hinter der Brücke rechts ab. Von dort führt ein Weg den Hügel hinauf. Sie brauchen ungefähr eine halbe Stunde.',
'Herr Novak: Gibt es oben etwas zu essen?',
'Mitarbeiterin: Ja, einen kleinen Imbiss mit Terrasse. Die Auswahl ist nicht groß, aber satt werden Sie. Wenn Sie abends richtig essen möchten, empfehle ich Ihnen das Gasthaus „Zur Fähre“ in der Altstadt.',
'Herr Novak: Danke. Noch eine Frage: Mein Hotel ist ziemlich laut. Wissen Sie, ob in der Pension Uferblick noch ein Einzelzimmer frei ist?',
'Mitarbeiterin: Einen Moment, ich sehe nach. Ja, ab morgen ist eins frei. In der Nebensaison kostet die Übernachtung 48 Euro mit Frühstück. Soll ich es für Sie reservieren?',
'Herr Novak: Ja, bitte, für drei Nächte. Am Sonntag reise ich dann nach dem Frühstück ab.',
'Mitarbeiterin: In Ordnung. Auf welchen Namen?',
'Herr Novak: Novak, mit V.',
'Mitarbeiterin: Notiert. Hier ist noch ein Stadtplan für Sie. Einen schönen Aufenthalt!'],
i:[['Herr Novak bleibt eine ganze Woche in der Stadt.',0],['Im Dom kann man mittags ein Konzert hören.',1],['Zum Aussichtspunkt muss Herr Novak mit dem Bus fahren.',0],['Hinter der Brücke soll er nach rechts gehen.',1],['Am Aussichtspunkt gibt es ein großes Restaurant.',0],['Herr Novak möchte die Unterkunft wechseln, weil sein Hotel zu laut ist.',1],['Das Einzelzimmer kostet 48 Euro ohne Frühstück.',0]],
ex:['Er bleibt nur bis Sonntag und reserviert für drei Nächte.','„Dort gibt es jeden Mittag um zwölf ein Orgelkonzert.“','Er geht zu Fuß: „Sie brauchen ungefähr eine halbe Stunde.“','„Sie … biegen hinter der Brücke rechts ab.“','Oben gibt es nur „einen kleinen Imbiss“.','„Mein Hotel ist ziemlich laut.“ Deshalb fragt er nach der Pension.','Der Preis gilt „mit Frühstück“.']});

/* ---------- Kapitel 2 ---------- */
T(2,{k:'rf',hd:['Ja','Nein'],s:'Lesen',t:'Lesen plus: Forum – Soll Süßes teurer werden?',q:'Lesen Sie die Beiträge. Ist die Person dafür, dass Süßigkeiten und süße Getränke teurer werden? Kreuzen Sie an: Ja oder Nein.',
r:`<b>Forum „Gesund leben“ – Frage der Woche: Sollten Süßigkeiten und süße Getränke teurer werden?</b>
<b>Jana:</b> In fast jedem Getränk steckt viel zu viel Zucker, und viele wissen das gar nicht. Wenn Limonade mehr kosten würde, würden mehr Leute Mineralwasser kaufen. Das wäre ein Gewinn für alle.
<b>Markus:</b> Was ich esse, ist meine Sache. Ich brauche keinen Staat, der mir Ratschläge gibt. Wer abnehmen will, schafft das auch ohne höhere Preise.
<b>Elif:</b> Als Ärztin sehe ich jeden Tag, wie schädlich zu viel Zucker ist – schon bei Kindern. Höhere Preise allein reichen nicht, aber sie sind ein guter Anfang.
<b>Paul:</b> So eine Steuer trifft vor allem Leute mit wenig Geld. Besser wäre es, gesunde Lebensmittel wie Obst und Vollkornbrot billiger zu machen, statt Süßes zu bestrafen.
<b>Sofia:</b> Früher habe ich jeden Tag Süßigkeiten gekauft, weil sie so billig waren. Seit ich auf die Kalorien achte, geht es mir viel besser. Teurere Schokolade hätte mir damals geholfen, früher aufzuhören.
<b>Henrik:</b> In manchen Ländern gibt es so eine Steuer schon. Warum sollten wir warten, bis noch mehr Menschen krank werden? Ich finde, wir sollten es wenigstens ausprobieren.
<b>Lena:</b> Ich glaube nicht, dass sich dadurch etwas ändert. Wer Lust auf Süßes hat, kauft es trotzdem. Wichtiger ist, dass Kinder in der Schule lernen, sich ausgewogen zu ernähren.`,
i:[['Jana',1],['Markus',0],['Elif',1],['Paul',0],['Sofia',1],['Henrik',1],['Lena',0]],
ex:['Jana: Höhere Preise wären „ein Gewinn für alle“.','Markus: Er will keine Vorschriften – „Was ich esse, ist meine Sache.“','Elif: Höhere Preise sind für sie „ein guter Anfang“.','Paul: Er möchte lieber gesunde Lebensmittel billiger machen.','Sofia: Teurere Schokolade „hätte mir damals geholfen“.','Henrik: „Wir sollten es wenigstens ausprobieren.“','Lena: Sie glaubt nicht, „dass sich dadurch etwas ändert“.']});

T(2,{k:'mc',s:'Hören',t:'Hören plus: Ansagen und Nachrichten',q:'Sie hören fünf kurze Texte. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
au:['Nummer eins. Sie hören eine Ansage am Telefon.',
'Ansage: Hier ist die Praxis Doktor Seidel. Wegen einer Fortbildung bleibt unsere Praxis am Freitag geschlossen. In dringenden Notfällen wenden Sie sich bitte an das Krankenhaus am Stadtpark. Rezepte können Sie ab Montag wieder bei uns abholen.',
'Nummer zwei. Sie hören einen Gesundheitstipp im Radio.',
'Sprecherin: Die Grippewelle ist da. Unser Tipp: Lassen Sie sich impfen. Die Impfung bekommen Sie beim Hausarzt. Wer schon Schnupfen und Husten hat, sollte zu Hause bleiben, viel trinken und sich ausruhen. So stecken Sie auch Ihre Kolleginnen und Kollegen nicht an.',
'Nummer drei. Sie hören eine Durchsage im Schwimmbad.',
'Durchsage: Liebe Badegäste, wegen eines Gewitters müssen wir das Außenbecken sofort schließen. Bitte verlassen Sie das Wasser. Das Hallenbad und die Sauna bleiben für Sie geöffnet.',
'Nummer vier. Sie hören eine Nachricht auf der Mailbox.',
'Mia: Hallo Tom, hier ist Mia. Ich habe mich gestern beim Volleyball am Fuß verletzt. Der Arzt hat mir eine Salbe verschrieben und einen Verband gemacht. Ich darf zwei Wochen keinen Sport machen. Könntest du am Samstag für mich das Training leiten? Ruf mich bitte zurück!',
'Nummer fünf. Sie hören eine Information der Volkshochschule.',
'Sprecher: Der Kurs „Ausgewogen essen im Alltag“ beginnt am vierten März und findet immer dienstags um 18 Uhr statt. Sie lernen, wie Sie ohne Diät und ohne Kalorienzählen gesünder essen. Der Kurs kostet 40 Euro. Die Anmeldung ist nur über unsere Internetseite möglich.'],
i:[['Was soll man am Freitag in einem Notfall tun?',['zum Krankenhaus am Stadtpark gehen','am Montag wiederkommen','eine Nachricht hinterlassen']],
['Was empfiehlt die Sprecherin Menschen, die schon erkältet sind?',['zu Hause bleiben und sich ausruhen','sich sofort impfen lassen','trotzdem zur Arbeit gehen']],
['Was können die Badegäste weiter benutzen?',['das Hallenbad','das Außenbecken','gar nichts']],
['Worum bittet Mia?',['Tom soll das Training übernehmen.','Tom soll sie zum Arzt fahren.','Tom soll ihr eine Salbe besorgen.']],
['Wie kann man sich für den Kurs anmelden?',['nur im Internet','am Telefon','am ersten Kursabend']]],
ex:['„In dringenden Notfällen wenden Sie sich bitte an das Krankenhaus am Stadtpark.“','Wer schon Schnupfen und Husten hat, „sollte zu Hause bleiben, viel trinken und sich ausruhen“.','„Das Hallenbad und die Sauna bleiben für Sie geöffnet.“','„Könntest du am Samstag für mich das Training leiten?“','„Die Anmeldung ist nur über unsere Internetseite möglich.“']});

/* ---------- Kapitel 3 ---------- */
T(3,{k:'mc',s:'Lesen',t:'Lesen plus: Zeitungsartikel – Das Erzählcafé',q:'Lesen Sie den Zeitungsartikel. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
r:`<b>Geschichte zum Anfassen: das Erzählcafé</b>
Jeden ersten Donnerstag im Monat wird es in der Stadtbibliothek voll. Dann lädt der Verein „Zeitzeugen“ zum Erzählcafé ein. Ältere Menschen berichten, wie sie die Jahrzehnte der deutschen Teilung erlebt haben – und Schulklassen hören zu.
Im Oktober, kurz vor dem Jahrestag der Wiedervereinigung, sprach Renate Albrecht (74). Sie war 1989 bei den Demonstrationen in Leipzig dabei. „Wir hatten Angst“, erzählt sie, „denn niemand wusste, wie die Polizei reagieren würde. Trotzdem gingen wir jeden Montag wieder auf die Straße.“ Ihr Bruder hatte schon Jahre vorher einen Antrag auf Ausreise gestellt. Danach wurde die Familie überwacht, und er verlor seine Arbeit.
Die Schülerinnen und Schüler stellen viele Fragen: Was durfte man in einer Diktatur sagen? Was gab es im Laden zu kaufen? Lehrerin Sina Kowalski ist begeistert: „Im Schulbuch stehen Daten. Hier bekommen sie ein Gesicht.“
Das Erzählcafé gibt es seit acht Jahren. Der Verein sucht dringend neue Erzählerinnen und Erzähler, denn viele Zeitzeugen sind inzwischen sehr alt. Deshalb werden die Gespräche seit diesem Jahr aufgenommen. Die Aufnahmen sollen später in der Gedenkstätte der Stadt zu hören sein. Der Eintritt ist frei; Kaffee und Kuchen gibt es gegen eine kleine Spende.`,
i:[['Was ist das Erzählcafé?',['eine Veranstaltung, bei der ältere Menschen von früher berichten','ein Café in einer Gedenkstätte','ein Geschichtskurs für Seniorinnen und Senioren']],
['Wie oft findet das Erzählcafé statt?',['einmal im Monat','jeden Donnerstag','einmal im Jahr, im Oktober']],
['Was erzählt Frau Albrecht über die Demonstrationen?',['Sie ging hin, obwohl sie Angst hatte.','Sie blieb aus Angst zu Hause.','Sie war nur ein einziges Mal dabei.']],
['Was passierte, nachdem ihr Bruder die Ausreise beantragt hatte?',['Er verlor seine Stelle.','Er durfte sofort ausreisen.','Die Familie zog nach Leipzig.']],
['Warum findet die Lehrerin das Erzählcafé gut?',['Weil Geschichte durch persönliche Berichte lebendig wird.','Weil die Klasse dann kein Schulbuch braucht.','Weil die Schüler dort Kuchen bekommen.']],
['Warum werden die Gespräche jetzt aufgenommen?',['Weil es bald weniger Zeitzeugen geben wird.','Weil die Bibliothek geschlossen wird.','Weil der Verein die Aufnahmen verkaufen will.']]],
ex:['„Ältere Menschen berichten, wie sie die Jahrzehnte der deutschen Teilung erlebt haben.“','Es findet „jeden ersten Donnerstag im Monat“ statt.','„Wir hatten Angst … Trotzdem gingen wir jeden Montag wieder auf die Straße.“','„Danach wurde die Familie überwacht, und er verlor seine Arbeit.“','„Im Schulbuch stehen Daten. Hier bekommen sie ein Gesicht.“','„… viele Zeitzeugen sind inzwischen sehr alt. Deshalb werden die Gespräche … aufgenommen.“']});

T(3,{k:'mc',s:'Hören',t:'Hören plus: Führung im Technikmuseum',q:'Hören Sie die Führung. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
au:['Museumsführerin: Herzlich willkommen im Technikmuseum! Mein Name ist Ines Lang, und ich führe Sie heute durch die Abteilung „Erfindungen, die den Alltag verändert haben“. Die Führung dauert etwa 45 Minuten. Bitte berühren Sie die Maschinen nicht. Einige sind über 200 Jahre alt.',
'Museumsführerin: Wir beginnen hier vorn mit der Dampfmaschine. Im 18. Jahrhundert war sie eine revolutionäre Erfindung: Zum ersten Mal konnten Maschinen arbeiten, ohne dass Menschen, Tiere oder Wasser sie bewegen mussten. Unsere Maschine stand früher in einer Fabrik hier in der Stadt. Um 15 Uhr schalten wir sie ein. Das sollten Sie nicht verpassen.',
'Besucher: Entschuldigung, und was ist das für ein Fahrrad ohne Pedale dort hinten?',
'Museumsführerin: Gut gesehen! Das ist ein Nachbau der Laufmaschine von Karl Drais aus dem Jahr 1817. Man saß darauf und stieß sich mit den Füßen vom Boden ab. Viele fanden das damals lächerlich. Aber die Idee war genial: Aus ihr hat sich später das Fahrrad entwickelt. Den Nachbau dürfen Sie übrigens ausprobieren, allerdings nur draußen im Hof.',
'Museumsführerin: Im nächsten Raum sehen Sie dann die ersten Telefone und Radios. Zum Schluss zeige ich Ihnen meine Lieblingsmaschine, einen der ersten Computer. Er war so groß wie ein Schrank und konnte viel weniger als Ihr Handy. Fotos sind erlaubt, aber bitte ohne Blitz.'],
i:[['Wie lange dauert die Führung?',['ungefähr eine Dreiviertelstunde','zwei Stunden','fünfzehn Minuten']],
['Was sollen die Besucher nicht tun?',['die Maschinen anfassen','fotografieren','Fragen stellen']],
['Was war an der Dampfmaschine neu?',['Sie arbeitete ohne die Kraft von Menschen, Tieren oder Wasser.','Sie war die erste Maschine aus Metall.','Sie brauchte keine Fabrik.']],
['Was passiert um 15 Uhr?',['Die Dampfmaschine wird eingeschaltet.','Das Museum schließt.','Die Führung beginnt noch einmal.']],
['Was sagt die Führerin über die Laufmaschine?',['Aus dieser Idee ist später das Fahrrad entstanden.','Sie hatte schon Pedale.','Sie war von Anfang an sehr beliebt.']],
['Was dürfen die Besucher mit dem Nachbau machen?',['im Hof damit fahren','ihn im Museum ausprobieren','ihn mit Blitz fotografieren']]],
ex:['„Die Führung dauert etwa 45 Minuten.“ – 45 Minuten sind eine Dreiviertelstunde.','„Bitte berühren Sie die Maschinen nicht.“ Fotos sind erlaubt.','Maschinen konnten arbeiten, „ohne dass Menschen, Tiere oder Wasser sie bewegen mussten“.','„Um 15 Uhr schalten wir sie ein.“','„Aus ihr hat sich später das Fahrrad entwickelt.“','Man darf ihn ausprobieren, „allerdings nur draußen im Hof“.']});

/* ---------- Kapitel 4 ---------- */
T(4,{k:'rf',s:'Lesen',t:'Lesen plus: Regeln in Bus und Bahn',q:'Lesen Sie die Information. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.',
r:`<b>Fahrgastinformation: Fahrräder, Hunde und Gepäck in Bus und Bahn</b>
Liebe Fahrgäste, damit alle gut ankommen, gelten in unseren Verkehrsmitteln folgende Regeln:
<b>Fahrräder:</b> In S-Bahnen und Regionalzügen dürfen Sie Ihr Fahrrad mitnehmen, wenn genug Platz ist. Im Berufsverkehr – montags bis freitags von 6 bis 9 Uhr und von 16 bis 18 Uhr – ist das nicht erlaubt, weil die Züge dann oft überfüllt sind. In Bussen können Fahrräder generell nicht mitfahren. Für das Fahrrad brauchen Sie eine Fahrradkarte für 2,50 Euro; sie ist den ganzen Tag gültig. Falträder gelten als Gepäck und fahren kostenlos mit.
<b>Hunde:</b> Kleine Hunde in einer Tasche fahren gratis. Für größere Hunde lösen Sie bitte eine Kinderfahrkarte. Sie müssen an der Leine bleiben.
<b>Kinderwagen und Gepäck:</b> Kinderwagen und Rollstühle haben Vorrang vor Fahrrädern. Stellen Sie Gepäck bitte nicht in die Gänge oder vor die Türen.
<b>Fundsachen:</b> Haben Sie etwas im Zug oder am Bahnsteig vergessen? Dann melden Sie sich im Fundbüro am Hauptbahnhof. Dort tragen Sie Ihre Daten in ein Formular ein. Fundsachen werden vier Wochen aufbewahrt.
Bitte beachten Sie: Wer ohne gültige Fahrkarte fährt, zahlt 60 Euro.
Ihre Stadtwerke Verkehr`,
i:[['Dienstags um 8 Uhr darf man kein Fahrrad in die S-Bahn mitnehmen.',1],['Im Bus kann man ein Fahrrad mitnehmen, wenn genug Platz ist.',0],['Mit einer Fahrradkarte kann man das Rad den ganzen Tag mitnehmen.',1],['Für ein Faltrad muss man eine Kinderfahrkarte kaufen.',0],['Größere Hunde brauchen eine eigene Fahrkarte.',1],['Wenn wenig Platz ist, muss ein Fahrrad einem Kinderwagen Platz machen.',1],['Fundsachen bleiben ein Jahr lang im Fundbüro.',0]],
ex:['Dienstag, 8 Uhr, ist Berufsverkehr (Mo–Fr 6–9 Uhr): Dann ist es nicht erlaubt.','„In Bussen können Fahrräder generell nicht mitfahren.“','Die Fahrradkarte „ist den ganzen Tag gültig“.','Falträder „fahren kostenlos mit“.','„Für größere Hunde lösen Sie bitte eine Kinderfahrkarte.“','„Kinderwagen und Rollstühle haben Vorrang vor Fahrrädern.“','„Fundsachen werden vier Wochen aufbewahrt.“']});

T(4,{k:'sel',so:1,s:'Hören',t:'Hören plus: Diskussion – Innenstadt ohne Autos?',q:QW,
au:['Moderatorin: Guten Abend bei „Stadtgespräch“. Der Stadtrat möchte die Innenstadt ab dem nächsten Jahr für Autos sperren. Darüber diskutiere ich heute mit drei Gästen. Herr Demir, Sie haben ein Geschäft in der Fußgängerzone. Was halten Sie von dem Plan?',
'Herr Demir: Ehrlich gesagt mache ich mir Sorgen. Viele meiner Kunden kommen aus den Dörfern in der Umgebung, und dort fährt abends kein Bus mehr. Wenn sie nicht mehr in der Nähe parken können, bestellen sie eben im Internet.',
'Frau Sommer: Das verstehe ich, aber ich wohne seit zwanzig Jahren am Marktplatz. Der Lärm und die Abgase sind kaum auszuhalten, besonders im Berufsverkehr. Meine Kinder können nicht einmal allein zur Schule gehen, weil die Straße so gefährlich ist.',
'Jonas: Ich glaube, beide haben recht. In meiner Heimatstadt hat man es anders gemacht: Dort ist das Zentrum nur samstags autofrei. An diesem Tag fahren die Busse kostenlos. Das könnte man hier ein Jahr lang testen.',
'Herr Demir: Ein Test wäre mir lieber als ein Verbot für immer. Aber dann brauchen wir Parkplätze am Stadtrand und einen Bus, der alle zehn Minuten fährt.',
'Frau Sommer: Einverstanden, wenn dafür endlich mehr Radwege gebaut werden. Ich würde sofort aufs Fahrrad umsteigen, aber im Moment ist mir das zu riskant.',
'Jonas: Und für Leute, die schlecht laufen können, muss es Ausnahmen geben. Meine Großmutter käme sonst gar nicht mehr zum Arzt.',
'Moderatorin: Vielen Dank. Wie es scheint, sind wir einer Lösung schon ein Stück näher gekommen.'],
x:`1. {Herr Demir|Frau Sommer|Jonas} hat Angst, Kundschaft zu verlieren.
2. {Frau Sommer|Herr Demir|Jonas} leidet unter Lärm und schlechter Luft.
3. {Jonas|Herr Demir|Frau Sommer} berichtet von einer Lösung aus einer anderen Stadt.
4. {Jonas|Herr Demir|Frau Sommer} schlägt vor, die Regelung zuerst ein Jahr zu testen.
5. {Herr Demir|Frau Sommer|Jonas} verlangt Parkplätze am Stadtrand und häufigere Busse.
6. {Frau Sommer|Herr Demir|Jonas} würde Rad fahren, wenn es sicherer wäre.
7. {Jonas|Herr Demir|Frau Sommer} denkt an Menschen, die nicht gut zu Fuß sind.`,
ex:['Herr Demir: Ohne Parkplätze „bestellen sie eben im Internet“.','Frau Sommer: „Der Lärm und die Abgase sind kaum auszuhalten.“','Jonas: „In meiner Heimatstadt hat man es anders gemacht.“','Jonas: „Das könnte man hier ein Jahr lang testen.“','Herr Demir: „… Parkplätze am Stadtrand und einen Bus, der alle zehn Minuten fährt.“','Frau Sommer: „Ich würde sofort aufs Fahrrad umsteigen, aber im Moment ist mir das zu riskant.“','Jonas: „Für Leute, die schlecht laufen können, muss es Ausnahmen geben.“']});

/* ---------- Kapitel 5 ---------- */
T(5,{k:'sel',so:1,s:'Lesen',t:'Lesen plus: Anzeigen – Sprachen lernen',q:QA,
r:`<b>A · Abendkurs „Deutsch B1 kompakt“</b> – Montags und mittwochs von 18 bis 20.30 Uhr. Wir bereiten Sie auf die Prüfung im Juni vor. Das Lehrbuch ist im Preis enthalten. Kursleiter mit langjähriger Erfahrung.
<b>B · Aussprachetraining</b> – Sechs Samstage für alle, die ihren Akzent verbessern möchten: Vokale, Betonung, Satzmelodie. Sie hören sich selbst auf Aufnahmen und merken schnell Fortschritte.
<b>C · Tandem-Börse der Universität</b> – Sie helfen jemandem mit Ihrer Muttersprache, und er oder sie hilft Ihnen mit Deutsch. Über 30 Sprachen, kostenlos. Wann und wo Sie sich treffen, entscheiden Sie selbst.
<b>D · Sprachreise nach Wien</b> – Zwei Wochen im August: vormittags Unterricht in kleinen Gruppen, nachmittags Ausflüge. Unterkunft bei Gastfamilien.
<b>E · Vortrag „Mit zwei Sprachen groß werden“</b> – Eine Expertin für zweisprachige Erziehung beantwortet Fragen von Eltern. Donnerstag, 19 Uhr, Kita Sonnenkäfer. Eintritt frei.
<b>F · Grammatiktrainer für das Handy</b> – Jede Lektion dauert nur 15 Minuten. Fehler werden sofort korrigiert und erklärt. Monatsabo: 9 Euro.
<b>G · Vorlesestunde in fünf Sprachen</b> – Bilderbücher und Kinderlieder auf Deutsch, Türkisch, Arabisch, Polnisch und Englisch. Für Kinder von 3 bis 6 Jahren. Samstags um 11 Uhr in der Stadtbibliothek.
<b>H · Schreibwerkstatt „Briefe und E-Mails im Beruf“</b> – Vier Abende: formelle Texte planen, schreiben, überarbeiten. Mit persönlicher Korrektur.`,
x:`1. Herr Petrov arbeitet tagsüber und möchte im Sommer die B1-Prüfung machen. {A|B|C|D|E|F|G|H|X}
2. Frau Chen spricht fließend Deutsch, wird aber oft nicht gut verstanden. Daran möchte sie arbeiten. {B|A|C|D|E|F|G|H|X}
3. Tiago möchte ohne Kosten Deutsch sprechen und dafür jemandem Portugiesisch beibringen. {C|A|B|D|E|F|G|H|X}
4. Familie Haddad spricht zu Hause Arabisch und fragt sich, wie ihre kleine Tochter beide Sprachen gut lernen kann. {E|A|B|C|D|F|G|H|X}
5. Agnieszka hat wenig Zeit und will jeden Tag kurz in der U-Bahn Grammatik üben. {F|A|B|C|D|E|G|H|X}
6. Herr Kaya sucht für seinen vierjährigen Sohn eine Veranstaltung mit Geschichten auf Türkisch und Deutsch. {G|A|B|C|D|E|F|H|X}
7. Mei möchte sich in einem Kurs auf die mündliche Prüfung C1 vorbereiten. {X|A|B|C|D|E|F|G|H}`,
ex:['A: Der Abendkurs bereitet „auf die Prüfung im Juni“ vor.','B: Das Aussprachetraining ist für alle, „die ihren Akzent verbessern möchten“.','C: Im Tandem hilft man sich gegenseitig – kostenlos.','E: Der Vortrag über zweisprachige Erziehung ist für Eltern.','F: Jede Lektion dauert nur 15 Minuten und läuft auf dem Handy.','G: Vorgelesen wird unter anderem auf Türkisch und Deutsch, für Kinder von 3 bis 6.','X: Kein Angebot bereitet auf eine mündliche C1-Prüfung vor.']});

T(5,{k:'rf',s:'Hören',t:'Hören plus: Interview mit einer Aussprachetrainerin',q:'Hören Sie das Interview. Sind die Aussagen richtig oder falsch? Kreuzen Sie an.',
au:['Moderator: Bei mir im Studio ist heute Katja Jansen. Sie ist Aussprachetrainerin und arbeitet mit Menschen, die Deutsch als Fremdsprache gelernt haben. Frau Jansen, wer kommt zu Ihnen?',
'Frau Jansen: Ganz unterschiedliche Leute: eine Ärztin aus Syrien, ein Ingenieur aus Brasilien, Studierende aus China. Die meisten sprechen schon fließend Deutsch. Aber sie merken, dass andere oft nachfragen, und das ist mühsam.',
'Moderator: Muss man denn ohne Akzent sprechen?',
'Frau Jansen: Nein, überhaupt nicht. Ein Akzent gehört zur eigenen Geschichte, und viele finden ihn sympathisch. Wichtig ist nur, dass man verstanden wird. Dafür sind zwei Dinge entscheidend: die Betonung der Wörter und die Länge der Vokale. Miete und Mitte: Das ist für deutsche Ohren ein großer Unterschied.',
'Moderator: Wie üben Sie das?',
'Frau Jansen: Wir beginnen immer mit dem Hören. Was man nicht hört, kann man auch nicht aussprechen. Dann sprechen meine Kursteilnehmer kurze Sätze nach und nehmen sich dabei mit dem Handy auf. Am Anfang ist das vielen peinlich, aber nach zwei Wochen hören sie selbst ihre Fortschritte.',
'Moderator: Helfen auch Lieder?',
'Frau Jansen: Sehr sogar! Beim Singen lernt man den Rhythmus einer Sprache fast automatisch. Ich empfehle auch, Gedichte oder Sprichwörter auswendig zu lernen und laut zu sprechen, am besten jeden Tag fünf Minuten.',
'Moderator: Und was raten Sie Menschen, die sich schämen, laut zu sprechen?',
'Frau Jansen: Suchen Sie sich einen Tandempartner, mit dem Sie sich wohlfühlen. Und denken Sie daran: Wer eine zweite Sprache spricht, kann mehr als die meisten, die über einen Akzent lachen.',
'Moderator: Ein schönes Schlusswort. Vielen Dank, Frau Jansen.'],
i:[['Die meisten Teilnehmer von Frau Jansen sind Anfänger.',0],['Frau Jansen findet, dass man seinen Akzent unbedingt verlieren muss.',0],['Wortbetonung und Vokallänge sind besonders wichtig, damit man verstanden wird.',1],['Im Training wird zuerst gehört und dann gesprochen.',1],['Die Teilnehmer nehmen ihre eigene Stimme auf.',1],['Singen hält Frau Jansen für Zeitverschwendung.',0],['Sie empfiehlt, jeden Tag kurz laut zu üben.',1],['Wer sich schämt, soll am besten allein üben.',0]],
ex:['„Die meisten sprechen schon fließend Deutsch.“','„Nein, überhaupt nicht. Ein Akzent gehört zur eigenen Geschichte.“','Entscheidend sind „die Betonung der Wörter und die Länge der Vokale“.','„Wir beginnen immer mit dem Hören.“','Sie „nehmen sich dabei mit dem Handy auf“.','„Beim Singen lernt man den Rhythmus einer Sprache fast automatisch.“','„… laut zu sprechen, am besten jeden Tag fünf Minuten.“','Sie rät: „Suchen Sie sich einen Tandempartner.“']});

/* ---------- Kapitel 6 ---------- */
T(6,{k:'rf',hd:['Ja','Nein'],s:'Lesen',t:'Lesen plus: Forum – Sonntags einkaufen?',q:'Lesen Sie die Beiträge. Ist die Person dafür, dass Geschäfte jeden Sonntag öffnen dürfen? Kreuzen Sie an: Ja oder Nein.',
r:`<b>Leserforum der Stadtzeitung: Sollen Geschäfte auch am Sonntag öffnen dürfen?</b>
<b>Aylin:</b> Ich arbeite im Verkauf und stehe schon samstags bis 20 Uhr im Laden. Der Sonntag ist der einzige Tag, an dem meine ganze Familie zusammen frühstückt. Den möchte ich nicht auch noch verlieren.
<b>Felix:</b> Ich pendle jeden Tag zwei Stunden und komme erst abends nach Hause. In Ruhe stöbern und in der Umkleidekabine etwas anprobieren kann ich nur am Wochenende. Für mich wären offene Läden am Sonntag ideal.
<b>Frau Gruber:</b> Ich habe einen kleinen Buchladen. Sonntags müsste ich selbst an der Kasse stehen, denn mehr Personal kann ich nicht bezahlen. Die großen Ketten würden gewinnen, wir Kleinen verlieren.
<b>Tarek:</b> Im Internet legt man rund um die Uhr Waren in den Warenkorb. Wenn die Geschäfte in der Innenstadt überleben sollen, müssen sie dann öffnen dürfen, wenn die Leute Zeit haben.
<b>Marie:</b> Brauchen wir wirklich noch einen Tag zum Geldausgeben? Ich finde es schön, dass die Stadt einmal in der Woche ruhig ist. Schnäppchen kann man auch am Montag jagen.
<b>Herr Lang:</b> Ich bin Rentner und könnte jeden Tag einkaufen. Trotzdem bin ich dafür: Meine Tochter ist Krankenschwester und hat oft nur sonntags frei. Warum soll sie dann vor geschlossenen Türen stehen?
<b>Nora:</b> Vier verkaufsoffene Sonntage im Jahr reichen völlig. Sie sind etwas Besonderes, fast wie ein Fest. Jede Woche? Nein, danke – dann wäre der Sonntag ein Tag wie jeder andere.`,
i:[['Aylin',0],['Felix',1],['Frau Gruber',0],['Tarek',1],['Marie',0],['Herr Lang',1],['Nora',0]],
ex:['Aylin möchte den freien Sonntag mit der Familie „nicht auch noch verlieren“.','Felix: „Für mich wären offene Läden am Sonntag ideal.“','Frau Gruber: Kleine Läden würden verlieren.','Tarek: Die Geschäfte müssen öffnen dürfen, „wenn die Leute Zeit haben“.','Marie findet es schön, „dass die Stadt einmal in der Woche ruhig ist“.','Herr Lang: „Trotzdem bin ich dafür.“','Nora: Vier Sonntage im Jahr reichen – „Jede Woche? Nein, danke.“']});

T(6,{k:'mc',s:'Hören',t:'Hören plus: Durchsagen und Nachrichten',q:'Sie hören sechs kurze Texte. Wählen Sie bei jeder Aufgabe die richtige Lösung.',
au:['Nummer eins. Sie hören eine Durchsage im Kaufhaus.',
'Durchsage: Sehr geehrte Kundinnen und Kunden! Nur heute erhalten Sie in unserer Herrenabteilung im zweiten Stock 30 Prozent Rabatt auf alle Hemden und Mäntel. Bereits reduzierte Ware ist von diesem Angebot ausgenommen.',
'Nummer zwei. Sie hören eine Nachricht auf dem Anrufbeantworter.',
'Mitarbeiterin: Guten Tag, Frau Peters, hier ist das Möbelhaus Lindner. Ihre Kommode ist leider noch nicht eingetroffen. Die Lieferzeit verlängert sich um etwa zwei Wochen. Wenn Sie nicht so lange warten möchten, können Sie die Bestellung kostenlos stornieren. Bitte rufen Sie uns zurück und nennen Sie Ihre Bestellnummer.',
'Nummer drei. Sie hören eine Werbung im Radio.',
'Sprecher: Am Sonntag ist wieder Flohmarkt auf dem Messeplatz, von 8 bis 16 Uhr. An über 200 Ständen können Sie stöbern und Schnäppchen machen. Wer selbst verkaufen möchte, meldet sich bis Freitag online an. Bei Regen findet der Markt in Halle 3 statt.',
'Nummer vier. Sie hören eine Nachricht auf der Mailbox.',
'Herr Wolf: Guten Tag, Frau Novak, hier ist Ihr Nachbar Holger Wolf. Der Paketbote hat ein Paket für Sie bei mir abgegeben. Ich bin heute bis 18 Uhr zu Hause, danach erst wieder morgen Vormittag. Klingeln Sie einfach bei mir.',
'Nummer fünf. Sie hören einen Verbrauchertipp im Radio.',
'Sprecherin: Sie haben im Internet bestellt, und die Ware gefällt Ihnen nicht? Dann können Sie den Kauf in der Regel innerhalb von 14 Tagen widerrufen, ohne einen Grund zu nennen. Im Geschäft ist das anders: Dort muss der Händler Ware, die in Ordnung ist, nicht zurücknehmen. Viele tun es trotzdem, aber freiwillig.',
'Nummer sechs. Sie hören eine Durchsage im Supermarkt.',
'Durchsage: Liebe Kundinnen und Kunden, an Kasse 3 wurde ein Schlüsselbund mit einem roten Anhänger gefunden. Sie können ihn an der Information am Eingang abholen. Bitte beachten Sie außerdem: Wir schließen in 15 Minuten.'],
i:[['Wofür gilt der Rabatt nicht?',['für Ware, die schon reduziert ist','für Mäntel','für Hemden']],
['Was kann Frau Peters tun, wenn sie nicht warten möchte?',['die Bestellung ohne Kosten rückgängig machen','die Kommode im Möbelhaus abholen','einen Rabatt verlangen']],
['Was passiert, wenn es am Sonntag regnet?',['Der Flohmarkt findet in einer Halle statt.','Der Flohmarkt fällt aus.','Der Flohmarkt wird auf Freitag verschoben.']],
['Wann kann Frau Novak ihr Paket heute abholen?',['bis 18 Uhr','ab 18 Uhr','heute gar nicht']],
['Was sagt die Sprecherin über Käufe im Geschäft?',['Der Händler muss einwandfreie Ware nicht zurücknehmen.','Man kann alles 14 Tage lang zurückgeben.','Man braucht immer einen Grund für den Umtausch.']],
['Wo kann man den Schlüsselbund abholen?',['an der Information','an Kasse 3','im Fundbüro der Stadt']]],
ex:['„Bereits reduzierte Ware ist von diesem Angebot ausgenommen.“','Sie kann „die Bestellung kostenlos stornieren“.','„Bei Regen findet der Markt in Halle 3 statt.“','„Ich bin heute bis 18 Uhr zu Hause.“','Im Geschäft „muss der Händler Ware, die in Ordnung ist, nicht zurücknehmen“.','„Sie können ihn an der Information am Eingang abholen.“']});
})();
