/* DeutschWerk B1 – Erweiterung „Grammatik plus“, Kapitel 10–18. Reihenfolge nicht ändern, nur anhängen. */
(function(){
const G=(n,a)=>{a.s='Grammatik';window.PLUS.push([n,'g',a])};
const QF='In jedem ersten Satz (✗) ist ein Fehler. Ergänzen Sie im korrigierten Satz (✓) das richtige Wort.';
const QU='Formen Sie um. Ergänzen Sie die Lücken im neuen Satz.';
const TF=l=>'<h5>Typische Fehler</h5><ul>'+l.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const E=l=>l.flatMap(x=>Array.isArray(x)?Array(x[1]).fill(x[0]):[x]);

/* ---------- Kapitel 10 ---------- */
G(10,{k:'gap',t:'Fehler korrigieren: Konnektoren und Meinungen',q:QF,gh:[0,1,3,4],
h:TF(['Die Paare gehören fest zusammen: sowohl … <b>als auch</b>, weder … <b>noch</b>, entweder … <b>oder</b>, zwar … <b>aber</b>, nicht nur … <b>sondern auch</b>.','Nach <b>dass</b> steht das Verb am Ende: Ich finde, dass das wichtig <b>ist</b>.','Nomen aus Adjektiven haben Adjektivendungen: der Bekannt<b>e</b>, ein Bekannt<b>er</b>, die Jugendlich<b>en</b>.']),
x:`1. ✗ Ich habe weder ein Tablet oder einen Laptop.
✓ Ich habe weder ein Tablet {noch} einen Laptop.
2. ✗ Sie liest sowohl Zeitungen als Blogs.
✓ Sie liest sowohl Zeitungen als {auch} Blogs.
3. ✗ Ich finde, dass soziale Medien sind nützlich.
✓ Ich finde, dass soziale Medien nützlich {sind}.
4. ✗ Ein Bekannte von mir arbeitet bei der Zeitung.
✓ Ein {Bekannter} von mir arbeitet bei der Zeitung.
5. ✗ Ich wünschte, ich kann besser programmieren.
✓ Ich wünschte, ich {könnte} besser programmieren.
6. ✗ Entweder du schaltest das Handy aus und du gehst raus.
✓ Entweder du schaltest das Handy aus {oder} du gehst raus.
7. ✗ Die Jugendliche verbringen viel Zeit online.
✓ Die {Jugendlichen} verbringen viel Zeit online.
8. ✗ Das Internet ist zwar praktisch, sondern auch gefährlich.
✓ Das Internet ist zwar praktisch, {aber} auch gefährlich.`,
ex:['weder … noch.','sowohl … als auch.','dass-Satz: Verb am Ende.','ein + maskulin: ein Bekannter (wie: ein guter Freund).','Nach „Ich wünschte“ steht der Konjunktiv II: könnte.','entweder … oder.','Plural mit Artikel: die Jugendlichen.','zwar … aber.']});
G(10,{k:'gap',t:'Umformen: sowohl … als auch, weder … noch, Wünsche',q:QU,gh:[0,1,3,4],
x:`1. Sie hat ein Handy. Sie hat auch ein Tablet.
→ Sie hat {sowohl} ein Handy {als} auch ein Tablet.
2. Er liest keine Zeitung. Er sieht auch keine Nachrichten.
→ Er liest {weder} Zeitung, {noch} sieht er Nachrichten.
3. Meiner Meinung nach sind Handys in der Schule sinnvoll.
→ Ich bin der Meinung, {dass} Handys in der Schule sinnvoll {sind}.
4. Ich habe zu wenig Zeit.
→ Ich wünschte, ich {hätte} mehr Zeit.
5. Ich bin immer erreichbar.
→ Ich wünschte, ich {wäre} nicht immer erreichbar.
6. erwachsen
→ der {Erwachsene}, ein {Erwachsener}
7. Die App ist teuer. Aber sie ist sehr gut. (zwar … aber)
→ Die App ist {zwar} teuer, {aber} sehr gut.
8. Vielleicht chatten wir. Vielleicht telefonieren wir.
→ {Entweder} chatten wir, {oder} wir telefonieren.`,
ex:E([['sowohl … als auch = beides.',2],['weder … noch = beides nicht; nach „noch“ folgt das Verb.',2],['dass-Satz: Verb am Ende.',2],'Wunsch: Konjunktiv II von „haben“ – hätte.','Wunsch: Konjunktiv II von „sein“ – wäre.',['Nomen aus Adjektiven: der Erwachsene, ein Erwachsener.',2],['zwar … aber = Einschränkung.',2],['entweder … oder = Alternative.',2]])});

/* ---------- Kapitel 11 ---------- */
G(11,{k:'gap',t:'Fehler korrigieren: Ziele, Zeiten, Modalverben',q:QF,gh:[0,1,3,4,5],
h:TF(['<b>um … zu</b> nur bei gleichem Subjekt; sonst <b>damit</b>: Ich erkläre es, <b>damit du</b> es verstehst.','<b>nachdem</b> + Plusquamperfekt, wenn der Hauptsatz in der Vergangenheit steht.','<b>brauchen</b> mit „nicht“ oder „nur“ steht mit <b>zu</b>: Du brauchst nicht <b>zu</b> kommen.']),
x:`1. ✗ Früher musste ich jeden Tag Hausaufgaben zu machen.
✓ Früher musste ich jeden Tag Hausaufgaben {machen}.
2. ✗ Ich lerne Deutsch, um ich in Deutschland studieren kann.
✓ Ich lerne Deutsch, {damit} ich in Deutschland studieren kann.
3. ✗ Sie macht ein Praktikum, um Erfahrung sammeln.
✓ Sie macht ein Praktikum, um Erfahrung {zu} sammeln.
4. ✗ Nachdem ich das Abitur gemacht habe, begann ich eine Ausbildung.
✓ Nachdem ich das Abitur gemacht {hatte}, begann ich eine Ausbildung.
5. ✗ Du brauchst die Aufgabe nicht machen.
✓ Du brauchst die Aufgabe nicht {zu} machen.
6. ✗ Bevor er die Prüfung schrieb, er lernte drei Wochen.
✓ Bevor er die Prüfung schrieb, {lernte} er drei Wochen.
7. ✗ In der Schule dürften wir keine Handys benutzen.
✓ In der Schule {durften} wir keine Handys benutzen.
8. ✗ Ich gebe dir meine Notizen, um du besser lernen kannst.
✓ Ich gebe dir meine Notizen, {damit} du besser lernen kannst.`,
ex:['Nach Modalverben steht der Infinitiv ohne „zu“.','Mit Subjekt und konjugiertem Verb: „damit“.','um … zu + Infinitiv.','Vorzeitigkeit in der Vergangenheit: Plusquamperfekt.','nicht brauchen + zu + Infinitiv.','Nach dem Nebensatz folgt sofort das Verb.','Präteritum: durften (ohne Umlaut); „dürften“ ist Konjunktiv II.','Verschiedene Subjekte (ich – du): „damit“.']});
G(11,{k:'gap',t:'Umformen: um … zu, damit, nachdem, bevor',q:QU,gh:[0,1,3,4,5],
x:`1. Ich will Ärztin werden. Deshalb studiere ich Medizin. (um … zu)
→ Ich studiere Medizin, {um} Ärztin {zu} werden.
2. Die Lehrerin spricht langsam. Alle sollen sie verstehen. (damit)
→ Die Lehrerin spricht langsam, {damit} alle sie {verstehen}.
3. Ich kann gut rechnen. (Präteritum)
→ Ich {konnte} gut rechnen.
4. Wir dürfen im Unterricht nicht essen. (Präteritum)
→ Wir {durften} im Unterricht nicht essen.
5. Zuerst machte er die Ausbildung. Dann studierte er. (nachdem)
→ Nachdem er die Ausbildung {gemacht} {hatte}, studierte er.
6. Du musst nicht früher kommen. (nicht brauchen)
→ Du {brauchst} nicht früher {zu} kommen.
7. Ich wohne in Wien. Mein Deutsch ist besser geworden. (seitdem)
→ {Seitdem|Seit} ich in Wien wohne, {ist} mein Deutsch besser geworden.
8. Erst lesen wir den Text. Dann beantworten wir die Fragen. (bevor)
→ {Bevor} wir die Fragen beantworten, {lesen} wir den Text.`,
ex:E([['Gleiches Subjekt: um … zu + Infinitiv.',2],['Verschiedene Subjekte: damit + Verb am Ende; „sollen“ fällt weg.',2],'können – konnte.','dürfen – durfte.',['Plusquamperfekt: hatte gemacht.',2],['nicht müssen = nicht brauchen + zu.',2],['Nach dem Nebensatz folgt das Verb.',2],['„bevor“ nennt die spätere Handlung; danach folgt das Verb.',2]])});

/* ---------- Kapitel 12 ---------- */
G(12,{k:'gap',t:'Fehler korrigieren: Regeln und Anleitungen',q:QF,gh:[0,1,2,4,5],
h:TF(['Passiv mit Modalverb: Modalverb + Partizip II + <b>werden</b> (Der Müll muss getrennt <b>werden</b>).','<b>ohne … zu / statt … zu</b>: Bei trennbaren Verben steht „zu“ in der Mitte – aus<b>zu</b>machen.','Imperativ: du <b>gibst</b> → <b>Gib!</b> – ihr <b>seid</b> → <b>Seid!</b>']),
x:`1. ✗ Der Müll muss getrennt wird.
✓ Der Müll muss getrennt {werden}.
2. ✗ Er geht aus dem Haus, ohne das Licht ausmachen.
✓ Er geht aus dem Haus, ohne das Licht {auszumachen}.
3. ✗ Geb mir bitte die Tüte!
✓ {Gib} mir bitte die Tüte!
4. ✗ Im Wald liegen viele weggeworfen Flaschen.
✓ Im Wald liegen viele {weggeworfene} Flaschen.
5. ✗ Wegen der Sturm bleibt der Park geschlossen.
✓ Wegen {des} Sturms bleibt der Park geschlossen.
6. ✗ Statt mit dem Auto fahren, nehme ich das Rad.
✓ Statt mit dem Auto {zu} fahren, nehme ich das Rad.
7. ✗ Hier dürfen keine Hunde mitgebracht werdet.
✓ Hier dürfen keine Hunde mitgebracht {werden}.
8. ✗ Sei bitte ruhig, Kinder!
✓ {Seid} bitte ruhig, Kinder!`,
ex:['Passiv mit Modalverb: Infinitiv „werden“ am Ende.','ohne … zu; trennbar: aus-zu-machen.','Imperativ von „geben“: Gib!','Partizip II als Adjektiv mit Endung: weggeworfene Flaschen.','wegen + Genitiv: des Sturms.','statt … zu + Infinitiv.','Passiv mit Modalverb: „werden“ bleibt im Infinitiv.','Imperativ für „ihr“: Seid!']});
G(12,{k:'gap',t:'Umformen: Passiv mit Modalverb, statt … zu, ohne … zu',q:QU,gh:[0,1,2,4,5],
x:`1. Man muss den Müll trennen.
→ Der Müll {muss} getrennt {werden}.
2. Man darf hier kein Feuer machen.
→ Hier {darf} kein Feuer gemacht {werden}.
3. Er fährt mit dem Auto. Er nimmt nicht den Bus. (statt … zu)
→ Er fährt mit dem Auto, statt den Bus {zu} {nehmen}.
4. Sie geht vorbei. Sie grüßt nicht. (ohne … zu)
→ Sie geht vorbei, ohne {zu} {grüßen}.
5. Sie müssen den Müll trennen. (Imperativ)
→ {Trennen} Sie bitte den Müll!
6. Du sollst das Fenster schließen. (Imperativ)
→ {Schließ|Schließe} bitte das Fenster!
7. Man hat die Flaschen gesammelt.
→ die {gesammelten} Flaschen
8. Es regnet. Trotzdem gehen wir wandern. (trotz)
→ Trotz {des} {Regens} gehen wir wandern.`,
ex:E([['Modalverb + Partizip II + werden.',2],['Modalverb + Partizip II + werden.',2],['statt … zu + Infinitiv.',2],['ohne … zu + Infinitiv.',2],'Imperativ mit „Sie“: Verb + Sie.','Imperativ für „du“: Schließ(e)!','Partizip II als Adjektiv, Plural mit Artikel: -en.',['trotz + Genitiv: des Regens.',2]])});
G(12,{k:'sel',t:'Neues Thema: indem und falls',q:'Lesen Sie die Erklärung und wählen Sie das passende Wort.',
r:`<b>indem – wie macht man das?</b>
Mit „indem“ nennt man das Mittel oder die Methode. Das Verb steht am Ende.
Man spart Strom, <b>indem</b> man das Licht ausschaltet. (= dadurch, dass man das Licht ausschaltet)
<b>falls – nur für den Fall, dass …</b>
„falls“ bedeutet „wenn (vielleicht)“. Man benutzt es, wenn etwas möglich, aber nicht sicher ist.
<b>Falls</b> es regnet, findet das Fest in der Halle statt.
Steht der Nebensatz vorn, folgt im Hauptsatz sofort das Verb.`,
x:`1. Man spart Energie, {indem|falls|obwohl} man das Licht ausschaltet.
2. {Falls|Indem|Damit} es morgen regnet, bleiben wir zu Hause.
3. Sie lernt Vokabeln, {indem|falls|obwohl} sie Karteikarten schreibt.
4. {Falls|Indem|Obwohl} du Hilfe brauchst, ruf mich an.
5. Man kann Müll vermeiden, {indem|falls|bevor} man Taschen mehrmals benutzt.
6. Nimm einen Schirm mit, {falls|indem|seit} es regnet.
7. Er hat abgenommen, {indem|falls|damit} er weniger Zucker gegessen hat.
8. {Falls|Indem|Nachdem} der Zug Verspätung hat, nehme ich ein Taxi.`,
ex:['Methode: Wie spart man Energie? – indem …','Möglichkeit: falls = wenn vielleicht.','Methode: Wie lernt sie? – indem …','Möglichkeit: falls du Hilfe brauchst.','Methode: Wie vermeidet man Müll? – indem …','Für den Fall, dass es regnet: falls.','Methode: Wie hat er abgenommen? – indem …','Möglichkeit: falls der Zug Verspätung hat.']});

/* ---------- Kapitel 13 ---------- */
G(13,{k:'gap',t:'Fehler korrigieren: mich oder mir, Träume',q:QF,gh:[0,2,3,4],
h:TF(['Gibt es im Satz ein Akkusativobjekt, steht das Reflexivpronomen im <b>Dativ</b>: Ich wasche <b>mir</b> die Hände. Sonst im Akkusativ: Ich wasche <b>mich</b>.','Irreale Bedingung: <b>Wenn</b> + Konjunktiv II …, <b>würde</b> + Infinitiv (Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich kommen).','Nach dem wenn-Satz folgt sofort das Verb.']),
x:`1. ✗ Ich wasche mich die Hände.
✓ Ich wasche {mir} die Hände.
2. ✗ Ich freue mir auf das Spiel.
✓ Ich freue {mich} auf das Spiel.
3. ✗ Wenn ich Zeit habe, würde ich öfter ins Stadion gehen.
✓ Wenn ich Zeit {hätte}, würde ich öfter ins Stadion gehen.
4. ✗ Wenn ich du wäre, ich würde den Hund behalten.
✓ Wenn ich du wäre, {würde} ich den Hund behalten.
5. ✗ Hast du dir schon angemeldet?
✓ Hast du {dich} schon angemeldet?
6. ✗ Ich kann mich das nicht vorstellen.
✓ Ich kann {mir} das nicht vorstellen.
7. ✗ Er sagt, dass er kommt morgen.
✓ Er sagt, dass er morgen {kommt}.
8. ✗ Wenn ich mehr Geld hätte, kaufe ich ein Haus am Meer.
✓ Wenn ich mehr Geld hätte, {würde} ich ein Haus am Meer kaufen.`,
ex:['Mit Akkusativobjekt (die Hände) steht das Reflexivpronomen im Dativ: mir.','sich freuen: Reflexivpronomen im Akkusativ – mich.','Irreale Bedingung: Konjunktiv II – hätte.','Nach dem Nebensatz folgt sofort das Verb.','sich anmelden: Akkusativ – dich.','sich etwas vorstellen: Dativ – mir.','dass-Satz: Verb am Ende.','Irrealer Hauptsatz: würde + Infinitiv.']});
G(13,{k:'gap',t:'Umformen: Was wäre, wenn …?',q:QU,gh:[0,2,3,4],
x:`1. Ich habe keinen Hund. Ich gehe nicht jeden Tag spazieren.
→ Wenn ich einen Hund {hätte}, {würde} ich jeden Tag spazieren gehen.
2. Ich bin nicht reich. Ich reise nicht um die Welt.
→ Wenn ich reich {wäre}, {würde} ich um die Welt reisen.
3. sich die Zähne putzen (ich)
→ Ich putze {mir} die Zähne.
4. sich beeilen (du)
→ Beeil {dich}!
5. Ich will nächstes Jahr ein Instrument lernen. (Futur I)
→ Nächstes Jahr {werde} ich ein Instrument {lernen}.
6. Sie kann nicht singen. Sie tritt nicht im Chor auf.
→ Wenn sie singen {könnte}, {würde} sie im Chor auftreten.
7. Mein Team hat gewonnen. Das freut mich.
→ Es freut mich, {dass} mein Team gewonnen {hat}.
8. sich etwas wünschen (wir)
→ Wir wünschen {uns} einen Sieg.`,
ex:E([['Irreal: wenn + hätte, würde + Infinitiv.',2],['Irreal: wenn + wäre, würde + Infinitiv.',2],'Mit Akkusativobjekt (die Zähne): Dativ – mir.','sich beeilen: Akkusativ – dich.',['Futur I: werden + Infinitiv.',2],['Konjunktiv II von „können“: könnte.',2],['dass-Satz: Verb am Ende.',2],'Reflexivpronomen für „wir“: uns.'])});

/* ---------- Kapitel 14 ---------- */
G(14,{k:'gap',t:'Fehler korrigieren: lassen, Passiv, Folgen',q:QF,gh:[0,2,3,4,5],
h:TF(['<b>lassen</b> + Infinitiv <b>ohne</b> „zu“: Ich lasse das Auto <b>reparieren</b>. Im Perfekt: Ich habe es reparieren <b>lassen</b>.','Passiv Präteritum: <b>wurde</b> + Partizip II.','<b>so</b> + Adjektiv …, <b>dass</b> … – oder: …, <b>sodass</b> …']),
x:`1. ✗ Ich lasse mein Auto zu reparieren.
✓ Ich lasse mein Auto {reparieren}.
2. ✗ Ich habe mir die Haare schneiden gelassen.
✓ Ich habe mir die Haare schneiden {lassen}.
3. ✗ Das Paket wurde gestern geliefern.
✓ Das Paket wurde gestern {geliefert}.
4. ✗ Es war so laut, sodass ich nichts verstehen konnte.
✓ Es war so laut, {dass} ich nichts verstehen konnte.
5. ✗ Wenn ich das wüsste, ich würde es dir sagen.
✓ Wenn ich das wüsste, {würde} ich es dir sagen.
6. ✗ Die Rechnung muss bis Freitag bezahlt wird.
✓ Die Rechnung muss bis Freitag bezahlt {werden}.
7. ✗ Er lasst seine Wohnung renovieren.
✓ Er {lässt} seine Wohnung renovieren.
8. ✗ Gestern wird das Auto repariert.
✓ Gestern {wurde} das Auto repariert.`,
ex:['lassen + Infinitiv ohne „zu“.','Perfekt mit Infinitiv: „lassen“ statt „gelassen“.','Passiv: wurde + Partizip II (geliefert).','so + Adjektiv, dass …','Nach dem Nebensatz folgt sofort das Verb.','Passiv mit Modalverb: … bezahlt werden.','lassen: er lässt (mit Umlaut).','Vergangenheit: Passiv Präteritum – wurde.']});
G(14,{k:'gap',t:'Umformen: machen lassen, Passiv, indirekte Rede',q:QU,gh:[0,1,2,3,4,5],
x:`1. Der Friseur schneidet mir die Haare.
→ Ich {lasse} mir die Haare {schneiden}.
2. Man hat das Zimmer gestern gereinigt. (Passiv Präteritum)
→ Das Zimmer {wurde} gestern {gereinigt}.
3. Man muss die Heizung reparieren.
→ Die Heizung {muss} repariert {werden}.
4. „Ich bin zufrieden.“
→ Der Gast sagt, er {sei} zufrieden.
5. „Ich habe lange gewartet.“
→ Die Kundin sagt, sie {habe} lange gewartet.
6. Der Service war sehr schlecht. Deshalb haben wir uns beschwert. (so … dass)
→ Der Service war {so} schlecht, {dass} wir uns beschwert haben.
7. Ich weiß die Antwort nicht. Ich sage sie dir nicht.
→ Wenn ich die Antwort {wüsste}, {würde} ich sie dir sagen.
8. Er kommt nicht. Wir fangen nicht an.
→ Wenn er {käme}, {würden} wir anfangen.`,
ex:E([['etwas machen lassen: lassen + Infinitiv.',2],['Passiv Präteritum: wurde + Partizip II.',2],['Modalverb + Partizip II + werden.',2],'Indirekte Rede: Konjunktiv I von „sein“ – sei.','Indirekte Rede: Konjunktiv I von „haben“ – habe.',['so + Adjektiv, dass + Folge.',2],['Konjunktiv II von „wissen“: wüsste.',2],['Konjunktiv II von „kommen“: käme.',2]])});
G(14,{k:'sel',t:'Neues Thema: Passiv Perfekt und Zustandspassiv',q:'Lesen Sie die Erklärung und wählen Sie die richtige Form.',
r:`<b>Passiv Perfekt: Was ist passiert?</b>
sein + Partizip II + <b>worden</b>
Das Auto <b>ist</b> gestern repariert <b>worden</b>. (= Man hat das Auto repariert.)
Achtung: Das Vollverb „werden“ hat im Perfekt <b>geworden</b>: Sie ist Ärztin <b>geworden</b>. Es ist kalt <b>geworden</b>.
<b>Zustandspassiv: Wie ist es jetzt?</b>
sein + Partizip II (ohne „worden“) beschreibt das Ergebnis.
Der Laden <b>ist geöffnet</b>. Die Tür <b>ist abgeschlossen</b>. Der Tisch <b>ist reserviert</b>.
Vergleichen Sie: Der Tisch <b>wird</b> reserviert. (Vorgang, jetzt) – Der Tisch <b>ist</b> reserviert <b>worden</b>. (Vorgang, vorbei) – Der Tisch <b>ist</b> reserviert. (Zustand)`,
x:`1. Das Auto ist gestern repariert {worden|geworden|werden}.
2. Meine Schwester ist Ärztin {geworden|worden|werden}.
3. Das Paket {ist|hat|wird} gestern geliefert worden.
4. Die Rechnung ist schon bezahlt {worden|geworden|werden}.
5. Es ist in der Nacht sehr kalt {geworden|worden|werden}.
6. Die Fenster sind letzte Woche geputzt {worden|geworden|werden}.
7. Der Termin {ist|hat|wird} auf Montag verschoben worden.
8. Der Kaffee ist in diesem Jahr teurer {geworden|worden|werden}.`,
ex:['Passiv Perfekt: ist … repariert worden.','„werden“ als Vollverb (Ärztin werden): Perfekt mit „geworden“.','Passiv Perfekt wird mit „sein“ gebildet: ist … geliefert worden.','Passiv Perfekt: ist … bezahlt worden.','„kalt werden“ ist kein Passiv: geworden.','Passiv Perfekt: sind … geputzt worden.','Passiv Perfekt mit „sein“: ist … verschoben worden.','„teurer werden“ ist kein Passiv: geworden.']});

/* ---------- Kapitel 15 ---------- */
G(15,{k:'gap',t:'Fehler korrigieren: Bewerbung und Beruf',q:QF,gh:[0,1,4,6],
h:TF(['Adjektive haben feste Präpositionen: stolz <b>auf</b>, zufrieden <b>mit</b>, interessiert <b>an</b>, neugierig <b>auf</b>, gut <b>in</b>.','Im Nebensatz (bis, seit, sobald, während …) steht das Verb am Ende; danach folgt im Hauptsatz sofort das Verb.','<b>welch-</b> hat die Endungen des bestimmten Artikels: welch<b>er</b> Beruf, welch<b>e</b> Firma, in welch<b>er</b> Abteilung.']),
x:`1. ✗ Ich bin stolz über meine Arbeit.
✓ Ich bin stolz {auf} meine Arbeit.
2. ✗ Sobald ich die Zusage bekomme, ich rufe dich an.
✓ Sobald ich die Zusage bekomme, {rufe} ich dich an.
3. ✗ Sie ist neugierig für ihre neuen Kollegen.
✓ Sie ist neugierig {auf} ihre neuen Kollegen.
4. ✗ Welches Firma hat Ihnen geantwortet?
✓ {Welche} Firma hat Ihnen geantwortet?
5. ✗ Ich warte, bis du bist fertig.
✓ Ich warte, bis du fertig {bist}.
6. ✗ Seit ich arbeite hier, habe ich viel gelernt.
✓ Seit ich hier {arbeite}, habe ich viel gelernt.
7. ✗ Ich bin gut für Mathematik.
✓ Ich bin gut {in} Mathematik.
8. ✗ In welche Abteilung arbeiten Sie?
✓ In {welcher} Abteilung arbeiten Sie?`,
ex:['stolz auf + Akkusativ.','Nach dem Nebensatz folgt sofort das Verb.','neugierig auf + Akkusativ.','die Firma → welche Firma.','Nebensatz mit „bis“: Verb am Ende.','Nebensatz mit „seit“: Verb am Ende.','gut in + Dativ.','Wo? in + Dativ: in welcher Abteilung.']});
G(15,{k:'gap',t:'Umformen: bevor, sobald, während, um … zu',q:QU,gh:[0,1,4,6],
x:`1. Ich schreibe die Bewerbung. Vorher lese ich die Anzeige genau. (bevor)
→ {Bevor} ich die Bewerbung schreibe, {lese} ich die Anzeige genau.
2. Ich bekomme den Vertrag. Dann kündige ich sofort meine alte Stelle. (sobald)
→ {Sobald} ich den Vertrag bekomme, {kündige} ich meine alte Stelle.
3. Die Personalchefin telefonierte. Sie wartete im Flur. (während)
→ {Während} die Personalchefin telefonierte, {wartete} sie im Flur.
4. Ich möchte mich vorstellen. Deshalb rufe ich an. (um … zu)
→ Ich rufe an, um mich {vorzustellen}.
5. Wir warten. Der Chef kommt. (bis)
→ Wir warten, {bis} der Chef {kommt}.
6. Ich habe Erfahrung im Verkauf. (Frage mit welch-)
→ {Welche} Erfahrung haben Sie?
7. Ich interessiere mich für die Stelle.
→ Ich bin {an} der Stelle interessiert.
8. Er hat die Ausbildung beendet. Danach fand er sofort Arbeit. (nachdem)
→ Nachdem er die Ausbildung beendet {hatte}, {fand} er sofort Arbeit.`,
ex:E([['„bevor“ + spätere Handlung; danach das Verb.',2],['„sobald“ = sofort wenn; danach das Verb.',2],['„während“ = gleichzeitig; danach das Verb.',2],'um … zu; trennbar: vor-zu-stellen.',['„bis“-Satz: Verb am Ende.',2],'die Erfahrung → welche Erfahrung.','interessiert an + Dativ.',['Plusquamperfekt nach „nachdem“; danach das Verb.',2]])});

/* ---------- Kapitel 16 ---------- */
G(16,{k:'gap',t:'Fehler korrigieren: Hätte ich nur …',q:QF,gh:[0,1,4,5,6],
h:TF(['Konjunktiv II der Vergangenheit: <b>hätte/wäre</b> + Partizip II (Ich <b>wäre</b> gekommen. Ich <b>hätte</b> angerufen.).','Mit Modalverb: hätte + Infinitiv + <b>sollen/können/müssen</b> (Das hättest du sagen <b>sollen</b>).','Zwei Pronomen: <b>Akkusativ vor Dativ</b> – Ich gebe <b>es ihm</b>.']),
x:`1. ✗ Ich hätte früher gekommen.
✓ Ich {wäre} früher gekommen.
2. ✗ Das hättest du mir sagen gesollt.
✓ Das hättest du mir sagen {sollen}.
3. ✗ Ich habe mich über ihm geärgert.
✓ Ich habe mich über {ihn} geärgert.
4. ✗ Ich gebe ihm es morgen.
✓ Ich gebe {es} {ihm} morgen.
5. ✗ Wir wohnen in dasselbe Haus.
✓ Wir wohnen in {demselben} Haus.
6. ✗ Sie hat sich mit ihre Schwester gestritten.
✓ Sie hat sich mit {ihrer} Schwester gestritten.
7. ✗ Wenn du mich gefragt hättest, ich hätte dir geholfen.
✓ Wenn du mich gefragt hättest, {hätte} ich dir geholfen.
8. ✗ Er trägt jeden Tag derselbe Pullover.
✓ Er trägt jeden Tag {denselben} Pullover.`,
ex:E(['„kommen“ bildet die Vergangenheit mit „sein“: wäre gekommen.','hätte + Infinitiv + sollen (nicht „gesollt“).','sich ärgern über + Akkusativ: ihn.',['Zwei Pronomen: Akkusativ (es) vor Dativ (ihm).',2],'Wo? in + Dativ: in demselben Haus.','mit + Dativ: ihrer Schwester.','Nach dem Nebensatz folgt sofort das Verb.','Akkusativ maskulin: denselben Pullover.'])});
G(16,{k:'gap',t:'Umformen: Bedauern, Vorwürfe, Pronomen',q:QU,gh:[0,1,4,5,6],
x:`1. Ich bin nicht pünktlich gewesen. (Bedauern)
→ {Wäre} ich doch pünktlich gewesen!
2. Du hast nicht angerufen. (Vorwurf)
→ Du {hättest} anrufen {sollen}.
3. Ich habe den Schlüssel vergessen. (Bedauern)
→ {Hätte} ich den Schlüssel doch nicht vergessen!
4. Ich gebe meiner Freundin das Buch. (zwei Pronomen)
→ Ich gebe {es} {ihr}.
5. Er zeigt den Gästen die Wohnung. (zwei Pronomen)
→ Er zeigt {sie} {ihnen}.
6. Sie hat kein Geld. Sie hat auch keine Zeit.
→ Sie hat {weder} Geld {noch} Zeit.
7. Wir hatten keinen Regenschirm. Wir sind nass geworden.
→ Wenn wir einen Regenschirm gehabt {hätten}, {wären} wir nicht nass geworden.
8. Er ärgert sich. Der Grund: der Lärm.
→ Er ärgert sich {über} {den} Lärm.`,
ex:E(['Bedauern: Wäre ich doch … gewesen!',['Vorwurf: hättest + Infinitiv + sollen.',2],'Bedauern: Hätte ich doch nicht …!',['das Buch → es (Akkusativ) vor ihr (Dativ).',2],['die Wohnung → sie (Akkusativ) vor ihnen (Dativ).',2],['weder … noch = beides nicht.',2],['Irreal in der Vergangenheit: hätten gehabt, wären geworden.',2],['sich ärgern über + Akkusativ.',2]])});
G(16,{k:'sel',t:'Neues Thema: Modalpartikeln – doch, mal, ja, denn …',q:'Lesen Sie die Erklärung und wählen Sie die passende Partikel.',
r:`<b>Kleine Wörter, große Wirkung</b>
Modalpartikeln stehen im Mittelfeld, sind unbetont und zeigen, wie etwas gemeint ist. Ohne sie klingen viele Sätze unfreundlich oder steif.
• <b>doch</b> – freundliche Aufforderung oder Erinnerung: Komm <b>doch</b> herein! Du weißt <b>doch</b>, dass …
• <b>mal</b> – macht Bitten lockerer: Kannst du <b>mal</b> kommen?
• <b>ja</b> – Überraschung oder etwas Bekanntes: Du bist <b>ja</b> schon da!
• <b>denn</b> – in Fragen: Interesse oder Erstaunen: Was machst du <b>denn</b> hier?
• <b>eigentlich</b> – in Fragen: ein neues Thema, ganz nebenbei: Wo wohnst du <b>eigentlich</b>?
• <b>halt / eben</b> – das kann man nicht ändern: Das ist <b>halt</b> so.
• <b>wohl</b> – Vermutung: Er ist <b>wohl</b> krank.`,
x:`1. Komm {doch|denn|wohl} mal vorbei, wenn du Zeit hast!
2. Was machst du {denn|doch|ja} hier? Ich dachte, du bist im Urlaub!
3. Du bist {ja|denn|mal} ganz nass! Regnet es?
4. Kannst du mir {mal|ja|wohl} kurz helfen?
5. Du weißt {doch|denn|mal}, dass ich montags keine Zeit habe.
6. Wie spät ist es {eigentlich|doch|ja}?
7. Der Bus ist weg. Das ist {halt|denn|mal} so – wir nehmen den nächsten.
8. Er ist noch nicht da. Er wird {wohl|mal|denn} im Stau stehen.`,
ex:['Freundliche Aufforderung: doch (mal).','Erstaunte Frage: denn.','Überraschung: ja.','Lockere Bitte: mal.','Erinnerung an Bekanntes: doch.','Beiläufige Frage: eigentlich.','Etwas ist nicht zu ändern: halt.','Vermutung: wohl.']});

/* ---------- Kapitel 17 ---------- */
G(17,{k:'gap',t:'Fehler korrigieren: Wo oder wohin? Partizipien',q:QF,gh:[1,2,4,6],
h:TF(['Wechselpräpositionen: <b>Wo?</b> + Dativ (Das Bild hängt an <b>der</b> Wand.) – <b>Wohin?</b> + Akkusativ (Ich hänge es an <b>die</b> Wand.).','Partizipien vor dem Nomen brauchen eine Adjektivendung: die spielend<b>en</b> Kinder, das gemalt<b>e</b> Bild.','Das Relativpronomen richtet sich nach dem Verb: helfen + Dativ → die Frau, <b>der</b> ich geholfen habe.']),
x:`1. ✗ Das Bild hängt an die Wand.
✓ Das Bild hängt an {der} Wand.
2. ✗ Ich hänge das Bild an der Wand.
✓ Ich hänge das Bild an {die} Wand.
3. ✗ Die spielende Kinder stören niemanden.
✓ Die {spielenden} Kinder stören niemanden.
4. ✗ Kennst du irgendjemanden, wer Karten hat?
✓ Kennst du irgendjemanden, {der} Karten hat?
5. ✗ Das gemalt Bild gefällt mir.
✓ Das {gemalte} Bild gefällt mir.
6. ✗ Statt ins Kino gehen, bleiben wir zu Hause.
✓ Statt ins Kino {zu} gehen, bleiben wir zu Hause.
7. ✗ Die Statue steht vor das Museum.
✓ Die Statue steht vor {dem} Museum.
8. ✗ Die Frau, die ich geholfen habe, ist Malerin.
✓ Die Frau, {der} ich geholfen habe, ist Malerin.`,
ex:['Wo? → Dativ: an der Wand.','Wohin? → Akkusativ: an die Wand.','Partizip I mit Endung, Plural mit Artikel: -en.','Relativpronomen für eine Person: der (nicht „wer“).','Partizip II mit Endung: das gemalte Bild.','statt … zu + Infinitiv.','Wo? → Dativ: vor dem Museum.','helfen + Dativ: die Frau → der.']});
G(17,{k:'gap',t:'Umformen: Partizipien, Wechselpräpositionen',q:QU,gh:[1,2,4,6],
x:`1. Das Kind lacht.
→ das {lachende} Kind
2. Man hat das Bild restauriert.
→ das {restaurierte} Bild
3. Wo? Die Vase steht auf dem Tisch. – Wohin?
→ Ich stelle die Vase auf {den} Tisch.
4. Wohin? Er legt das Buch ins Regal. – Wo?
→ Das Buch liegt {im} Regal.
5. Wir gehen nicht ins Theater. Wir sehen einen Film. (statt … zu)
→ Statt ins Theater {zu} {gehen}, sehen wir einen Film.
6. Der Film war spannend. Ich habe ihn gestern gesehen.
→ Der Film, {den} ich gestern gesehen habe, war spannend.
7. Die Musiker spielen. Sie bekommen viel Applaus.
→ Die {spielenden} Musiker bekommen viel Applaus.
8. Das Publikum ist begeistert. Die Schauspieler danken dem Publikum.
→ Die Schauspieler danken dem Publikum, {das} begeistert {ist}.`,
ex:E(['Partizip I: lachen + d + Endung.','Partizip II als Adjektiv: restauriert + e.','Wohin? → Akkusativ: auf den Tisch.','Wo? → Dativ: im (in dem) Regal.',['statt … zu + Infinitiv.',2],'sehen + Akkusativ: der Film → den.','Partizip I, Plural mit Artikel: -en.',['das Publikum → das; Verb am Ende.',2]])});
G(17,{k:'sel',t:'Neues Thema: Relativpronomen im Genitiv – dessen, deren',q:'Lesen Sie die Erklärung und wählen Sie das richtige Relativpronomen.',
r:`<b>Wessen? – dessen und deren</b>
Das Relativpronomen im Genitiv zeigt, wem etwas gehört. Es richtet sich nach dem Nomen <b>vor</b> dem Relativsatz – nicht nach dem Nomen danach.
• maskulin und neutrum: <b>dessen</b> – Das ist der Maler, <b>dessen</b> Bilder ich liebe. (= seine Bilder)
• feminin und Plural: <b>deren</b> – Das ist die Autorin, <b>deren</b> Roman verfilmt wurde. (= ihr Roman)
Nach „dessen“ und „deren“ steht das Nomen <b>ohne Artikel</b>: dessen Bilder, deren Roman.
Mit Präposition: Die Nachbarn, mit <b>deren</b> Hund ich spazieren gehe, …`,
x:`1. Das ist der Maler, {dessen|deren|den} Bilder ich liebe.
2. Die Autorin, {deren|dessen|die} Roman verfilmt wurde, liest heute.
3. Das Museum, {dessen|deren|das} Eingang renoviert wird, ist geschlossen.
4. Die Künstler, {deren|dessen|die} Werke hier hängen, kommen aus Leipzig.
5. Der Schauspieler, {dessen|deren|dem} Stimme jeder kennt, spielt die Hauptrolle.
6. Die Sängerin, {deren|dessen|der} Konzert ausverkauft ist, gibt ein zweites.
7. Das Kind, {dessen|deren|das} Mutter im Chor singt, sitzt in der ersten Reihe.
8. Die Nachbarn, mit {deren|dessen|denen} Hund ich oft spazieren gehe, sind im Urlaub.`,
ex:['der Maler (maskulin) → dessen.','die Autorin (feminin) → deren.','das Museum (neutrum) → dessen.','die Künstler (Plural) → deren.','der Schauspieler (maskulin) → dessen – auch wenn „Stimme“ feminin ist.','die Sängerin (feminin) → deren – auch wenn „Konzert“ neutrum ist.','das Kind (neutrum) → dessen.','die Nachbarn (Plural) → deren; die Präposition steht davor.']});

/* ---------- Kapitel 18 ---------- */
G(18,{k:'gap',t:'Fehler korrigieren: Länder, n-Deklination',q:QF,gh:[0,1,2,4,5],
h:TF(['n-Deklination: Maskuline Nomen wie Student, Kollege, Nachbar, Herr, Präsident haben außer im Nominativ Singular die Endung <b>-(e)n</b>: den Student<b>en</b>, dem Kolleg<b>en</b>.','Länder mit Artikel: <b>in die</b> Schweiz, <b>aus der</b> Türkei, <b>in den</b> USA, <b>aus dem</b> Iran. Ohne Artikel: nach Polen, aus Polen.','Nomen auf <b>-heit, -keit, -schaft, -ung</b> sind immer feminin.']),
x:`1. ✗ Ich habe den Student gestern gesehen.
✓ Ich habe den {Studenten} gestern gesehen.
2. ✗ Wir fliegen nach die Schweiz.
✓ Wir fliegen {in} die Schweiz.
3. ✗ Er kommt aus Türkei.
✓ Er kommt aus {der} Türkei.
4. ✗ Innerhalb die EU gibt es keine Grenzkontrollen.
✓ Innerhalb {der} EU gibt es keine Grenzkontrollen.
5. ✗ Das Freiheit ist wichtig.
✓ {Die} Freiheit ist wichtig.
6. ✗ Ich spreche mit meinem Kollege.
✓ Ich spreche mit meinem {Kollegen}.
7. ✗ Sie lebt seit zwei Jahren in USA.
✓ Sie lebt seit zwei Jahren in {den} USA.
8. ✗ Je mehr Sprachen man spricht, desto leichter man findet Arbeit.
✓ Je mehr Sprachen man spricht, desto leichter {findet} man Arbeit.`,
ex:['n-Deklination: den Studenten.','Länder mit Artikel: in die Schweiz.','die Türkei hat einen Artikel: aus der Türkei.','innerhalb + Genitiv: der EU.','Nomen auf -heit sind feminin.','n-Deklination: mit meinem Kollegen.','die USA (Plural): in den USA.','Nach „desto“ + Komparativ folgt das Verb.']});
G(18,{k:'gap',t:'Umformen: n-Deklination, Wortbildung, je … desto',q:QU,gh:[0,1,4,5],
x:`1. der Nachbar (Dativ)
→ Ich helfe meinem {Nachbarn}.
2. der Herr (Akkusativ)
→ Kennen Sie {Herrn} Sousa?
3. frei, möglich (Nomen)
→ die {Freiheit}, die {Möglichkeit}
4. wohnen, freundlich, Freund (Nomen)
→ die {Wohnung}, die {Freundlichkeit}, die {Freundschaft}
5. Man reist viel. Man lernt viel. (je … desto)
→ Je {mehr} man reist, desto {mehr} lernt man.
6. Wohin? – die Niederlande
→ Wir fahren in {die} Niederlande.
7. Woher? – der Iran
→ Er kommt aus {dem} Iran.
8. der Präsident (Genitiv)
→ die Rede des {Präsidenten}`,
ex:E(['n-Deklination: dem Nachbarn.','n-Deklination: Herrn.',['Adjektiv + -heit / -keit (nach -lich, -ig: -keit).',2],['Verb + -ung; -lich + -keit; Nomen + -schaft.',3],['viel – mehr; je mehr, desto mehr.',2],'Wohin? → Akkusativ Plural: in die Niederlande.','aus + Dativ: aus dem Iran.','n-Deklination im Genitiv: des Präsidenten.'])});
})();
