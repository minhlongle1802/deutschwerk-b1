/* DeutschWerk B1 – Erweiterung „Grammatik plus“, Kapitel 1–9: Fehler korrigieren, Umformen, zusätzliche Themen.
   Reihenfolge nicht ändern, nur anhängen. */
(function(){
const G=(n,a)=>{a.s='Grammatik';window.PLUS.push([n,'g',a])};
const QF='In jedem ersten Satz (✗) ist ein Fehler. Ergänzen Sie im korrigierten Satz (✓) das richtige Wort.';
const QU='Formen Sie um. Ergänzen Sie die Lücken im neuen Satz.';
const TF=l=>'<h5>Typische Fehler</h5><ul>'+l.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
/* e(Erklärung, Zahl der Lücken) → dieselbe Erklärung für alle Lücken eines Satzes */
const E=l=>l.flatMap(x=>Array.isArray(x)?Array(x[1]).fill(x[0]):[x]);

/* ---------- Kapitel 1 ---------- */
G(1,{k:'gap',t:'Fehler korrigieren: Nebensätze, Genitiv, zu',q:QF,gh:[0,1,3,5,7],
h:TF(['Im Nebensatz und in der indirekten Frage steht das Verb <b>am Ende</b>: Ich weiß nicht, wann der Bus <b>fährt</b>.','Das Relativpronomen richtet sich nach dem Verb im Relativsatz: der Mann, <b>den</b> ich kenne (kennen + Akkusativ).','Nach <b>deshalb</b> und <b>trotzdem</b> folgt sofort das Verb: …, deshalb <b>bleiben</b> wir hier.']),
x:`1. ✗ Das ist die Pension, der wir letztes Jahr gebucht haben.
✓ Das ist die Pension, {die} wir letztes Jahr gebucht haben.
2. ✗ Können Sie mir sagen, wann fährt der Bus?
✓ Können Sie mir sagen, wann der Bus {fährt}?
3. ✗ Ich weiß nicht, dass das Museum heute geöffnet ist.
✓ Ich weiß nicht, {ob} das Museum heute geöffnet ist.
4. ✗ Das ist das Auto meinem Bruders.
✓ Das ist das Auto {meines} Bruders.
5. ✗ Es regnet, deshalb wir bleiben im Hotel.
✓ Es regnet, deshalb {bleiben} wir im Hotel.
6. ✗ Ich habe keine Lust, heute wandern.
✓ Ich habe keine Lust, heute {zu} wandern.
7. ✗ Die Touristeninformation liegt gegenüber den Bahnhof.
✓ Die Touristeninformation liegt gegenüber {dem} Bahnhof.
8. ✗ Der Mann, dem wir gestern getroffen haben, ist Stadtführer.
✓ Der Mann, {den} wir gestern getroffen haben, ist Stadtführer.`,
ex:['buchen + Akkusativ; die Pension ist feminin → Relativpronomen „die“.','Indirekte Frage: Das konjugierte Verb steht am Ende.','Ohne Fragewort (Ja/Nein-Frage) beginnt die indirekte Frage mit „ob“.','Genitiv maskulin: meines Bruders.','„deshalb“ steht auf Position 1, das Verb folgt auf Position 2.','Nach „Lust haben“ steht der Infinitiv mit „zu“.','„gegenüber“ verlangt den Dativ: dem Bahnhof.','treffen + Akkusativ; der Mann → „den“.']});
G(1,{k:'gap',t:'Umformen: Sätze verbinden, indirekt fragen',q:QU,gh:[0,1,3,5,7],
x:`1. Das ist der Turm. Er ist 800 Jahre alt.
→ Das ist der Turm, {der} 800 Jahre alt {ist}.
2. Wo ist der Ausgang?
→ Wissen Sie, {wo} der Ausgang {ist}?
3. Hat das Restaurant heute Ruhetag?
→ Ich möchte wissen, {ob} das Restaurant heute Ruhetag {hat}.
4. Das Wetter ist schlecht. Wir machen eine Radtour. (trotzdem)
→ Das Wetter ist schlecht, {trotzdem} {machen} wir eine Radtour.
5. Wir wollen früh losfahren.
→ Wir haben vor, früh {loszufahren}.
6. das Dach + das Rathaus
→ das Dach {des} {Rathauses}
7. Das ist die Brücke. Wir haben sie gestern fotografiert.
→ Das ist die Brücke, {die} wir gestern fotografiert {haben}.
8. Die Altstadt ist klein. Deshalb kann man alles zu Fuß erreichen. (weil)
→ Man kann alles zu Fuß erreichen, {weil} die Altstadt klein {ist}.`,
ex:E([['Relativsatz: Pronomen „der“ (der Turm, Nominativ), Verb am Ende.',2],['Indirekte Frage: Fragewort bleibt, Verb am Ende.',2],['Ja/Nein-Frage → „ob“, Verb am Ende.',2],['Nach „trotzdem“ folgt sofort das Verb.',2],'Bei trennbaren Verben steht „zu“ zwischen Vorsilbe und Verb: los-zu-fahren.',['Genitiv neutrum: des Rathauses.',2],['fotografieren + Akkusativ: die Brücke → „die“; Verb am Ende.',2],['„weil“ leitet einen Nebensatz ein: Verb am Ende.',2]])});

/* ---------- Kapitel 2 ---------- */
G(2,{k:'gap',t:'Fehler korrigieren: Ratschläge, Adjektive, Nebensätze',q:QF,gh:[0,1,2,3,4],
h:TF(['Nach Modalverben (sollte, könnte, würde) steht der Infinitiv <b>ohne</b> „zu“: Du solltest mehr <b>trinken</b>.','<b>gern – lieber – am liebsten</b> (nicht „mehr gern“).','Nach <b>weil, da, obwohl</b> steht das Verb am Ende.']),
x:`1. ✗ Du solltest mehr Wasser zu trinken.
✓ Du solltest mehr Wasser {trinken}.
2. ✗ Ich esse Obst mehr gern als Schokolade.
✓ Ich esse Obst {lieber} als Schokolade.
3. ✗ Sie geht zum Training, obwohl ist sie erkältet.
✓ Sie geht zum Training, obwohl sie erkältet {ist}.
4. ✗ Der Arzt hat mir einen gute Tipp gegeben.
✓ Der Arzt hat mir einen {guten} Tipp gegeben.
5. ✗ Ich habe vor, mit dem Rauchen aufhören.
✓ Ich habe vor, mit dem Rauchen {aufzuhören}.
6. ✗ An deiner Stelle ich würde zum Arzt gehen.
✓ An deiner Stelle {würde} ich zum Arzt gehen.
7. ✗ Er bleibt zu Hause, weil er hat Fieber.
✓ Er bleibt zu Hause, weil er Fieber {hat}.
8. ✗ Das ist ein gesund Frühstück.
✓ Das ist ein {gesundes} Frühstück.`,
ex:['Nach „sollte“ steht der Infinitiv ohne „zu“.','Komparativ von „gern“: lieber.','Nebensatz mit „obwohl“: Verb am Ende.','Akkusativ maskulin: einen guten Tipp (-en).','„vorhaben“ + Infinitiv mit „zu“; trennbar: auf-zu-hören.','Das Verb steht auf Position 2: „An deiner Stelle“ ist Position 1.','Nebensatz mit „weil“: Verb am Ende.','ein + neutrales Nomen im Nominativ: -es (ein gesundes Frühstück).']});
G(2,{k:'gap',t:'Umformen: Ratschläge, Gründe, Vergleiche',q:QU,gh:[0,1,2,3,4],
x:`1. Geh früher ins Bett! (Ratschlag mit „sollte“)
→ Du {solltest} früher ins Bett {gehen}.
2. Ich will mehr Sport machen.
→ Ich habe mir vorgenommen, mehr Sport {zu} {machen}.
3. Er ist müde. Trotzdem geht er joggen. (obwohl)
→ Er geht joggen, {obwohl} er müde {ist}.
4. Sie hat Rückenschmerzen. Deshalb geht sie zur Gymnastik. (weil)
→ Sie geht zur Gymnastik, {weil} sie Rückenschmerzen {hat}.
5. Radfahren ist gesund. Rauchen ist nicht gesund.
→ Radfahren ist {gesünder} {als} Rauchen.
6. der Husten – stark
→ Ich habe einen {starken} Husten.
7. Nimm eine Tablette!
→ An deiner Stelle {würde} ich eine Tablette {nehmen}.
8. Ich gehe gern spazieren, ich fahre lieber Rad, aber …
→ … am {liebsten} schwimme ich.`,
ex:E([['Ratschlag: du solltest + Infinitiv am Ende.',2],['sich vornehmen + Infinitiv mit „zu“.',2],['„obwohl“ = Gegengrund; Verb am Ende.',2],['„weil“ = Grund; Verb am Ende.',2],['Komparativ mit Umlaut: gesünder; Vergleich mit „als“.',2],'Akkusativ maskulin: einen starken Husten.',['Ratschlag: An deiner Stelle würde ich + Infinitiv.',2],'gern – lieber – am liebsten.'])});

/* ---------- Kapitel 3 ---------- */
G(3,{k:'gap',t:'Fehler korrigieren: Vergangenheit erzählen',q:QF,gh:[0,1,2,4,5],
h:TF(['<b>als</b> = einmal in der Vergangenheit (Als ich klein war …); <b>wenn</b> = jedes Mal.','Nach <b>nachdem</b> steht das Plusquamperfekt, wenn der Hauptsatz im Präteritum steht: Nachdem er gegessen <b>hatte</b>, ging er.','Modalverben im Präteritum haben keinen Umlaut: <b>durfte, konnte, musste</b>.']),
x:`1. ✗ Als ich klein war, ich wohnte in Dresden.
✓ Als ich klein war, {wohnte} ich in Dresden.
2. ✗ Wenn ich 1990 nach Berlin kam, war alles neu für mich.
✓ {Als} ich 1990 nach Berlin kam, war alles neu für mich.
3. ✗ Nachdem er gegessen hat, ging er spazieren.
✓ Nachdem er gegessen {hatte}, ging er spazieren.
4. ✗ Früher dürfte man nicht in den Westen reisen.
✓ Früher {durfte} man nicht in den Westen reisen.
5. ✗ Er gehte jeden Tag zu Fuß zur Arbeit.
✓ Er {ging} jeden Tag zu Fuß zur Arbeit.
6. ✗ Die Mauer fiel in 1989.
✓ Die Mauer fiel {im} Jahr 1989.
7. ✗ Seit zwei Jahren bin ich nach Deutschland gekommen.
✓ {Vor} zwei Jahren bin ich nach Deutschland gekommen.
8. ✗ Jedes Mal, als wir die Großmutter besuchten, gab es Kuchen.
✓ Jedes Mal, {wenn} wir die Großmutter besuchten, gab es Kuchen.`,
ex:['Der Nebensatz steht auf Position 1, danach folgt sofort das Verb.','Ein einmaliges Ereignis in der Vergangenheit: „als“.','Vorzeitigkeit zum Präteritum: Plusquamperfekt (hatte gegessen).','Präteritum von „dürfen“: durfte (ohne Umlaut).','„gehen“ ist unregelmäßig: ging.','Jahreszahlen stehen ohne Präposition oder mit „im Jahr“.','Zeitpunkt in der Vergangenheit: „vor zwei Jahren“; „seit“ = bis heute.','Wiederholung in der Vergangenheit („jedes Mal“): „wenn“.']});
G(3,{k:'gap',t:'Umformen: Präteritum und Plusquamperfekt',q:QU,gh:[0,1,2,5],
x:`1. Ich komme nach Hause. (Präteritum)
→ Ich {kam} nach Hause.
2. Sie müssen lange warten. (Präteritum)
→ Sie {mussten} lange warten.
3. Er frühstückte. Dann ging er zur Arbeit. (nachdem)
→ Nachdem er {gefrühstückt} {hatte}, ging er zur Arbeit.
4. Ich war sechs Jahre alt. Ich kam in die Schule.
→ {Als} ich sechs Jahre alt war, {kam} ich in die Schule.
5. Wir kamen an. Dann fing es an zu regnen. (nachdem)
→ Nachdem wir angekommen {waren}, fing es an zu regnen.
6. Es gibt keine Handys. (Präteritum)
→ Es {gab} keine Handys.
7. Sie kann nicht kommen. (Präteritum)
→ Sie {konnte} nicht kommen.
8. Die Brüder Grimm schreiben viele Märchen auf. (Präteritum)
→ Die Brüder Grimm {schrieben} viele Märchen {auf}.`,
ex:E(['kommen – kam – gekommen.','müssen – musste (ohne Umlaut).',['Plusquamperfekt: hatte + Partizip II.',2],['„als“ für ein einmaliges Ereignis; nach dem Nebensatz folgt das Verb.',2],'Plusquamperfekt mit „sein“ bei Bewegung: waren angekommen.','geben – gab – gegeben.','können – konnte (ohne Umlaut).',['aufschreiben ist trennbar: schrieben … auf.',2]])});

/* ---------- Kapitel 4 ---------- */
G(4,{k:'gap',t:'Fehler korrigieren: unterwegs',q:QF,gh:[0,1,4,5,6],
h:TF(['<b>mit</b> + Dativ: mit <b>dem</b> Bus, mit <b>der</b> Bahn.','Indirekte Frage: Verb am Ende, kein Fragezeichen nach einem Aussagesatz.','Partizip II trennbarer Verben: vorbei<b>ge</b>fahren, zurück<b>ge</b>kommen.']),
x:`1. ✗ Ich fahre mit den Bus zur Arbeit.
✓ Ich fahre mit {dem} Bus zur Arbeit.
2. ✗ Der Zug hatte Verspätung, trotzdem ich kam pünktlich.
✓ Der Zug hatte Verspätung, trotzdem {kam} ich pünktlich.
3. ✗ Hast du jemanden gesehen? – Nein, ich habe jemanden gesehen.
✓ Hast du jemanden gesehen? – Nein, ich habe {niemanden|niemand} gesehen.
4. ✗ Sie fragt, wann kommt der nächste Zug.
✓ Sie fragt, wann der nächste Zug {kommt}.
5. ✗ Wir sind am Bahnhof vorbeifahren.
✓ Wir sind am Bahnhof {vorbeigefahren}.
6. ✗ Ich gehe zu Fuß nach die Arbeit.
✓ Ich gehe zu Fuß {zur} Arbeit.
7. ✗ Da es regnet, ich nehme die U-Bahn.
✓ Da es regnet, {nehme} ich die U-Bahn.
8. ✗ Er hat mich gefragt, ob ich habe eine Monatskarte.
✓ Er hat mich gefragt, ob ich eine Monatskarte {habe}.`,
ex:['„mit“ verlangt den Dativ: dem Bus.','Nach „trotzdem“ folgt sofort das Verb.','Verneinung von „jemand“: niemand(en).','Indirekte Frage: Verb am Ende.','Partizip II: vorbei-ge-fahren.','„zur Arbeit“ (zu + der); „nach“ steht bei Städten und Ländern.','Nebensatz auf Position 1, dann das Verb.','Indirekte Frage mit „ob“: Verb am Ende.']});
G(4,{k:'gap',t:'Umformen: Fragen weitergeben, Gründe nennen',q:QU,gh:[0,4,5,6],
x:`1. „Wo kann ich eine Fahrkarte kaufen?“
→ Er möchte wissen, wo {er} eine Fahrkarte kaufen {kann}.
2. „Fährt dieser Bus zum Bahnhof?“
→ Sie fragt, {ob} dieser Bus zum Bahnhof {fährt}.
3. Die Straße ist gesperrt. Wir müssen einen Umweg fahren. (deshalb)
→ Die Straße ist gesperrt, {deshalb} {müssen} wir einen Umweg fahren.
4. Die Fahrkarten sind teuer. Viele fahren trotzdem mit der Bahn. (obwohl)
→ Viele fahren mit der Bahn, {obwohl} die Fahrkarten teuer {sind}.
5. „Wann kommst du zurück?“
→ Meine Mutter fragt, wann {ich} {zurückkomme}.
6. Ich fahre weiter. (Perfekt)
→ Ich bin {weitergefahren}.
7. Alle wissen es. (Gegenteil)
→ {Niemand} weiß es.
8. Ich habe den Bus verpasst. Ich komme zu spät. (weil)
→ Ich komme zu spät, {weil} ich den Bus verpasst {habe}.`,
ex:E([['Das Pronomen wechselt (ich → er); das Verb steht am Ende.',2],['Ja/Nein-Frage → „ob“; Verb am Ende.',2],['Nach „deshalb“ folgt das Verb.',2],['„obwohl“-Satz: Verb am Ende.',2],['Pronomenwechsel du → ich; im Nebensatz wird das trennbare Verb zusammengeschrieben.',2],'Partizip II: weiter-ge-fahren.','alle ↔ niemand.',['„weil“-Satz: Verb am Ende.',2]])});
G(4,{k:'mc',t:'Neues Thema: Satzbau und die Stellung von „nicht“',q:'Welcher Satz ist richtig, wenn man ihn neutral – ohne besondere Betonung – sagt?',
r:`<b>Die Reihenfolge im Mittelfeld</b>
Im Hauptsatz steht das Verb auf Position 2. Danach kommen die Angaben meistens in dieser Reihenfolge: <b>Zeit – Grund – Art und Weise – Ort</b> (wann? warum? wie? wo/wohin?).
Ich fahre <b>heute</b> (wann) <b>wegen des Regens</b> (warum) <b>mit dem Bus</b> (wie) <b>zur Arbeit</b> (wohin).
<b>Wo steht „nicht“?</b>
• Wenn der ganze Satz verneint wird, steht „nicht“ möglichst weit hinten: Ich kenne ihn <b>nicht</b>.
• Aber <b>vor</b> dem zweiten Verbteil: Er hat mich <b>nicht</b> angerufen. Ich kann <b>nicht</b> kommen.
• <b>Vor</b> Adjektiven und Adverbien der Art und Weise: Das ist <b>nicht</b> schön. Sie fährt <b>nicht</b> schnell.
• <b>Vor</b> Angaben mit Präposition, die zum Verb gehören: Wir fahren <b>nicht</b> nach Berlin.
• Nomen mit „ein“ oder ohne Artikel verneint man mit <b>kein</b>: Ich habe <b>kein</b> Auto.`,
i:[['Welcher Satz ist richtig?',['Ich kenne ihn nicht.','Ich kenne nicht ihn.','Ich nicht kenne ihn.']],
['Welcher Satz ist richtig?',['Das Wetter ist heute nicht schön.','Das Wetter ist heute schön nicht.','Das Wetter nicht ist heute schön.']],
['Welcher Satz ist richtig?',['Wir fahren nicht nach Berlin.','Wir fahren nach Berlin nicht.','Wir nicht fahren nach Berlin.']],
['Welcher Satz ist richtig?',['Er hat mich gestern nicht angerufen.','Er hat mich gestern angerufen nicht.','Er hat nicht mich gestern angerufen.']],
['Welcher Satz ist richtig?',['Ich habe kein Auto.','Ich habe nicht ein Auto.','Ich habe nicht Auto.']],
['Welcher Satz ist richtig?',['Sie fährt heute mit dem Bus zur Arbeit.','Sie fährt zur Arbeit mit dem Bus heute.','Sie heute fährt mit dem Bus zur Arbeit.']],
['Welcher Satz ist richtig?',['Ich bin gestern wegen des Staus zu spät ins Büro gekommen.','Ich bin ins Büro zu spät wegen des Staus gestern gekommen.','Ich gestern bin wegen des Staus zu spät ins Büro gekommen.']],
['Welcher Satz ist richtig?',['Ich kann morgen leider nicht kommen.','Ich kann morgen leider kommen nicht.','Ich nicht kann morgen leider kommen.']]],
ex:['Satzverneinung: „nicht“ steht am Ende.','„nicht“ steht vor dem Adjektiv.','„nicht“ steht vor der Ortsangabe mit Präposition.','„nicht“ steht vor dem Partizip am Satzende.','Nomen mit unbestimmtem Artikel verneint man mit „kein“.','Reihenfolge: Zeit (heute) – Art (mit dem Bus) – Ort (zur Arbeit); Verb auf Position 2.','Reihenfolge: Zeit – Grund – Art – Ort.','„nicht“ steht vor dem Infinitiv am Satzende.']});

/* ---------- Kapitel 5 ---------- */
G(5,{k:'gap',t:'Fehler korrigieren: Verben mit Präpositionen',q:QF,gh:[0,1,3],
h:TF(['Die Präposition gehört fest zum Verb – lernen Sie beide zusammen: sich interessieren <b>für</b>, warten <b>auf</b>, denken <b>an</b>, träumen <b>von</b>.','Fragen nach Sachen: <b>wo(r)-</b> + Präposition (Worüber? Wovon?). Fragen nach Personen: Präposition + wen/wem (Auf wen?).','<b>jeder</b> + Singular, <b>alle</b> + Plural.']),
x:`1. ✗ Ich interessiere mich über Sprachen.
✓ Ich interessiere mich {für} Sprachen.
2. ✗ Über was sprecht ihr?
✓ {Worüber} sprecht ihr?
3. ✗ Ich warte auf dem Bus.
✓ Ich warte auf {den} Bus.
4. ✗ Jeder Kinder lernen anders.
✓ {Alle} Kinder lernen anders.
5. ✗ Ich freue mich an das Wochenende.
✓ Ich freue mich {auf} das Wochenende.
6. ✗ Sie denkt oft über ihre Familie.
✓ Sie denkt oft {an} ihre Familie.
7. ✗ Wofür träumst du?
✓ {Wovon} träumst du?
8. ✗ Jede Schüler hat ein Wörterbuch.
✓ {Jeder} Schüler hat ein Wörterbuch.`,
ex:['sich interessieren für + Akkusativ.','Frage nach einer Sache: wo(r) + Präposition → worüber.','warten auf + Akkusativ: den Bus.','Plural: alle Kinder; „jeder“ steht nur mit Singular.','sich freuen auf (etwas in der Zukunft).','denken an + Akkusativ; „nachdenken über“.','träumen von → Frage: wovon.','der Schüler → jeder Schüler (maskulin, Nominativ).']});
G(5,{k:'gap',t:'Umformen: wo(r)- und da(r)-',q:QU,gh:[0,1,2,3],
x:`1. Ich ärgere mich über den Lärm. (Frage)
→ {Worüber} ärgerst du dich?
2. Ich freue mich auf den Urlaub.
→ Ich freue mich {darauf}.
3. Wir sprechen über den Film.
→ Wir sprechen {darüber}.
4. Er hat Angst vor der Prüfung. (Frage)
→ {Wovor} hat er Angst?
5. Sie spricht gut Deutsch. Trotzdem versteht sie den Dialekt nicht. (obwohl)
→ {Obwohl} sie gut Deutsch spricht, {versteht} sie den Dialekt nicht.
6. alle Menschen (Singular)
→ {jeder} Mensch
7. Ich warte auf meine Freundin. (Frage nach der Person)
→ Auf {wen} wartest du?
8. Ich denke an meine Heimat. (Frage)
→ {Woran} denkst du?`,
ex:E(['über → worüber (mit r, weil die Präposition mit Vokal beginnt).','auf + Sache → darauf.','über + Sache → darüber.','vor → wovor (ohne r).',['Nach dem „obwohl“-Satz folgt sofort das Verb.',2],'alle (Plural) ↔ jeder (Singular).','Bei Personen: Präposition + wen (Akkusativ).','an → woran.'])});

/* ---------- Kapitel 6 ---------- */
G(6,{k:'gap',t:'Fehler korrigieren: einkaufen und reklamieren',q:QF,gh:[0,1,3,5],
h:TF(['Ohne Artikel trägt das Adjektiv die Endung des Artikels: schön<b>er</b> Tisch, alt<b>es</b> Sofa, neu<b>e</b> Lampe.','Höfliche Bitte: <b>Könnten/Würden Sie</b> … + Infinitiv am Ende (ohne „zu“).','Nach <b>etwas, nichts, viel, wenig</b> schreibt man das Adjektiv groß und mit -es: etwas Neu<b>es</b>.']),
x:`1. ✗ Ich suche einen gebrauchtes Fahrrad.
✓ Ich suche {ein} gebrauchtes Fahrrad.
2. ✗ Ich hätte gern ein Kilo Äpfeln.
✓ Ich hätte gern ein Kilo {Äpfel}.
3. ✗ Verkaufe schön Tisch aus Holz.
✓ Verkaufe {schönen} Tisch aus Holz.
4. ✗ Hast du etwas Neu gekauft?
✓ Hast du etwas {Neues} gekauft?
5. ✗ Würden Sie mir bitte die Quittung zu geben?
✓ Würden Sie mir bitte die Quittung {geben}?
6. ✗ Mit freundliche Grüßen
✓ Mit {freundlichen} Grüßen
7. ✗ Könnte ich mit Karte bezahle?
✓ Könnte ich mit Karte {bezahlen}?
8. ✗ Ich möchte dieser Pullover umtauschen.
✓ Ich möchte {diesen} Pullover umtauschen.`,
ex:['das Fahrrad (neutrum), Akkusativ: ein gebrauchtes Fahrrad.','Nach Mengenangaben steht das Nomen ohne Dativ-Endung: ein Kilo Äpfel.','Ohne Artikel, Akkusativ maskulin: schönen Tisch.','etwas + Adjektiv als Nomen: etwas Neues.','Nach „würden“ steht der Infinitiv ohne „zu“.','Dativ Plural: mit freundlichen Grüßen.','Nach „könnte“ steht der Infinitiv.','Akkusativ maskulin: diesen Pullover.']});
G(6,{k:'gap',t:'Umformen: höflich bitten, Anzeigen schreiben',q:QU,gh:[0,1,4],
x:`1. Geben Sie mir die Rechnung! (höflich)
→ {Könnten|Würden} Sie mir bitte die Rechnung geben?
2. Ich will das Hemd umtauschen. (höflich)
→ Ich {würde|möchte} das Hemd gern umtauschen.
3. der Tisch – alt
→ Verkaufe {alten} Tisch aus Holz.
4. die Lampe – neu
→ Ich habe eine {neue} Lampe gekauft.
5. Der Mantel ist warm.
→ Das ist ein {warmer} Mantel.
6. Die Schuhe sind bequem.
→ Ich suche {bequeme} Schuhe.
7. hell + blau
→ ein {hellblaues} Hemd
8. Haben Sie das auch in Größe 40? (höflicher)
→ {Hätten} Sie das auch in Größe 40?`,
ex:['Höfliche Bitte mit Konjunktiv II: Könnten Sie …? / Würden Sie …?','Höflicher Wunsch: Ich würde gern … / Ich möchte gern …','Ohne Artikel, Akkusativ maskulin: -en.','eine + feminin, Akkusativ: -e.','ein + maskulin, Nominativ: -er.','Plural ohne Artikel, Akkusativ: -e.','Zusammengesetztes Adjektiv; das Hemd → ein hellblaues Hemd.','Konjunktiv II von „haben“: hätten.']});

/* ---------- Kapitel 7 ---------- */
G(7,{k:'gap',t:'Fehler korrigieren: Zukunft und Wünsche',q:QF,gh:[0,1,3,4],
h:TF(['Futur I: <b>werden</b> + Infinitiv am Ende (Es <b>wird</b> morgen <b>regnen</b>).','Wünsche: <b>hätte, wäre, würde</b> + Infinitiv – nicht „habe, bin, werde“.','Nach <b>sonst</b> folgt sofort das Verb.']),
x:`1. ✗ Morgen wird es regnet.
✓ Morgen wird es {regnen}.
2. ✗ Ich wünschte, ich habe mehr Zeit.
✓ Ich wünschte, ich {hätte} mehr Zeit.
3. ✗ Das ist die App, den ich jeden Tag benutze.
✓ Das ist die App, {die} ich jeden Tag benutze.
4. ✗ Beeil dich, sonst wir verpassen den Zug.
✓ Beeil dich, sonst {verpassen} wir den Zug.
5. ✗ Ich würde gern öfter im Homeoffice arbeite.
✓ Ich würde gern öfter im Homeoffice {arbeiten}.
6. ✗ Der Kollege, der ich gestern angerufen habe, ruft zurück.
✓ Der Kollege, {den} ich gestern angerufen habe, ruft zurück.
7. ✗ Wenn ich reich wäre, ich würde ein Haus kaufen.
✓ Wenn ich reich wäre, {würde} ich ein Haus kaufen.
8. ✗ Sie wird vermutlich später kommt.
✓ Sie wird vermutlich später {kommen}.`,
ex:['Futur I: werden + Infinitiv.','Wunsch: Konjunktiv II – hätte.','die App (feminin), Akkusativ: „die“.','Nach „sonst“ steht das Verb auf Position 2.','würde + Infinitiv.','anrufen + Akkusativ: der Kollege → den.','Nach dem Nebensatz folgt sofort das Verb.','Futur I: werden + Infinitiv.']});
G(7,{k:'gap',t:'Umformen: Prognosen, Wünsche, Relativsätze',q:QU,gh:[0,1,3,4],
x:`1. Die Menschen arbeiten weniger. (Futur I)
→ Die Menschen {werden} weniger {arbeiten}.
2. Ich habe keinen Garten. (Wunsch)
→ Ich {hätte} gern einen Garten.
3. Ich bin nicht im Urlaub. (Wunsch)
→ Ich {wäre} gern im Urlaub.
4. Das ist ein Programm. Es übersetzt Texte.
→ Das ist ein Programm, {das} Texte {übersetzt}.
5. Das ist der Laptop. Ich habe ihn letzte Woche gekauft.
→ Das ist der Laptop, {den} ich letzte Woche gekauft {habe}.
6. Schreib dir das Passwort auf. Du vergisst es sonst.
→ Schreib dir das Passwort auf, {sonst} {vergisst} du es.
7. Ich kann nicht programmieren. (Wunsch)
→ Ich würde gern programmieren {können}.
8. Vielleicht kommt er morgen. (Vermutung mit Futur I)
→ Er {wird} wohl morgen {kommen}.`,
ex:E([['Futur I: werden + Infinitiv am Ende.',2],'Wunsch mit „haben“: hätte gern.','Wunsch mit „sein“: wäre gern.',['das Programm → „das“; Verb am Ende.',2],['kaufen + Akkusativ: den Laptop; Verb am Ende.',2],['Nach „sonst“ folgt das Verb.',2],'würde + Infinitiv des Modalverbs am Ende.',['Vermutung: werden + wohl + Infinitiv.',2]])});

/* ---------- Kapitel 8 ---------- */
G(8,{k:'gap',t:'Fehler korrigieren: Passiv, Genitiv, Vergleiche',q:QF,gh:[0,1,3,4,5],
h:TF(['Passiv: <b>werden</b> + Partizip II. Das Verb richtet sich nach dem Subjekt: Brot <b>wird</b> gebacken, Brötchen <b>werden</b> gebacken.','<b>wegen, trotz, während</b> + Genitiv: trotz <b>des</b> Regen<b>s</b>.','Relativsatz mit Präposition: Die Präposition bestimmt den Kasus – die Firma, bei <b>der</b> ich arbeite.']),
x:`1. ✗ Hier werden Brot gebacken.
✓ Hier {wird} Brot gebacken.
2. ✗ Die Brötchen werden jeden Morgen frisch backen.
✓ Die Brötchen werden jeden Morgen frisch {gebacken}.
3. ✗ Trotz der Regen arbeiten wir draußen.
✓ Trotz {des} Regens arbeiten wir draußen.
4. ✗ Das ist die Firma, bei die ich arbeite.
✓ Das ist die Firma, bei {der} ich arbeite.
5. ✗ Das ist das größer Unternehmen der Region.
✓ Das ist das {größte} Unternehmen der Region.
6. ✗ Heute ist der dreite Mai.
✓ Heute ist der {dritte} Mai.
7. ✗ Wir suchen einen billigerer Lieferanten.
✓ Wir suchen einen {billigeren} Lieferanten.
8. ✗ Der Kollege, mit den ich das Büro teile, ist krank.
✓ Der Kollege, mit {dem} ich das Büro teile, ist krank.`,
ex:['Das Subjekt „Brot“ steht im Singular: wird.','Passiv: werden + Partizip II (gebacken).','trotz + Genitiv: des Regens.','bei + Dativ: die Firma → der.','Superlativ vor dem Nomen: das größte Unternehmen.','Ordinalzahl: der dritte (unregelmäßig).','Komparativ + Endung: einen billiger-en Lieferanten.','mit + Dativ: der Kollege → dem.']});
G(8,{k:'gap',t:'Umformen: Aktiv → Passiv, Genitiv',q:QU,gh:[0,1,3,4],
x:`1. Man verkauft die Taschen im Internet.
→ Die Taschen {werden} im Internet {verkauft}.
2. Man produziert den Käse auf dem Hof.
→ Der Käse {wird} auf dem Hof {produziert}.
3. Es regnet. Trotzdem findet der Markt statt. (trotz)
→ Trotz {des} {Regens} findet der Markt statt.
4. Die Firma ist erfolgreich. Ich arbeite für die Firma.
→ Die Firma, für {die} ich arbeite, ist erfolgreich.
5. Das Angebot ist günstig. (Komparativ)
→ Wir suchen ein {günstigeres} Angebot.
6. der Chef + das Büro
→ das Büro {des} {Chefs}
7. Wir sprechen in der Pause über das Projekt. (während)
→ Während {der} Pause sprechen wir über das Projekt.
8. Man öffnet den Laden um 8 Uhr.
→ Der Laden {wird} um 8 Uhr {geöffnet}.`,
ex:E([['Passiv Plural: werden + Partizip II.',2],['Passiv Singular: wird + Partizip II; Verben auf -ieren ohne ge-.',2],['trotz + Genitiv: des Regens.',2],'für + Akkusativ: die Firma → die.','Komparativ + Endung (ein + neutrum): günstiger-es.',['Genitiv maskulin: des Chefs.',2],'während + Genitiv feminin: der Pause.',['Passiv: wird + geöffnet.',2]])});

/* ---------- Kapitel 9 ---------- */
G(9,{k:'gap',t:'Fehler korrigieren: Vergleiche und Relativsätze',q:QF,gh:[0,1,4],
h:TF(['Komparativ + <b>als</b>: größer <b>als</b>. Gleichheit: (genau)so groß <b>wie</b>.','<b>je</b> + Komparativ + Verb am Ende, <b>desto</b> + Komparativ + Verb: Je größer die Wohnung ist, desto teurer <b>ist</b> sie.','Nach <b>alles, nichts, etwas, das</b> steht das Relativpronomen <b>was</b>.']),
x:`1. ✗ Die Wohnung ist größer wie unsere alte.
✓ Die Wohnung ist größer {als} unsere alte.
2. ✗ Mein Zimmer ist genauso groß als deins.
✓ Mein Zimmer ist genauso groß {wie} deins.
3. ✗ Je zentraler die Wohnung liegt, desto teurer sie ist.
✓ Je zentraler die Wohnung liegt, desto teurer {ist} sie.
4. ✗ Das ist alles, das ich weiß.
✓ Das ist alles, {was} ich weiß.
5. ✗ Die Miete ist hoch als früher.
✓ Die Miete ist {höher} als früher.
6. ✗ Hier ist es am ruhigste.
✓ Hier ist es am {ruhigsten}.
7. ✗ Es gibt nichts, das mich hier stört.
✓ Es gibt nichts, {was} mich hier stört.
8. ✗ In dem Viertel, was ich wohne, gibt es viele Cafés.
✓ In dem Viertel, {wo} ich wohne, gibt es viele Cafés.`,
ex:['Nach dem Komparativ steht „als“.','Bei Gleichheit: genauso … wie.','Nach „desto“ + Komparativ folgt das Verb.','Nach „alles“ steht „was“.','Komparativ von „hoch“: höher.','Superlativ: am ruhigsten.','Nach „nichts“ steht „was“.','Bei Orten: „wo“ (oder „in dem“).']});
G(9,{k:'gap',t:'Umformen: vergleichen, je … desto',q:QU,gh:[0,1,4],
x:`1. Die alte Wohnung hat 60 m², die neue 80 m².
→ Die neue Wohnung ist {größer} {als} die alte.
2. Zimmer A hat 20 m², Zimmer B auch.
→ Zimmer A ist {genauso|so} groß {wie} Zimmer B.
3. Die Wohnung liegt zentral. Sie ist teuer. (je … desto)
→ Je {zentraler} die Wohnung liegt, desto {teurer} ist sie.
4. Ich habe etwas gefunden. Es gefällt mir.
→ Ich habe etwas gefunden, {was} mir {gefällt}.
5. Das ist das Viertel. Ich bin dort aufgewachsen.
→ Das ist das Viertel, {wo} ich aufgewachsen {bin}.
6. Man wohnt lange in einem Haus. Man kennt die Nachbarn gut. (je … desto)
→ Je {länger} man in einem Haus wohnt, desto {besser} kennt man die Nachbarn.
7. ruhig (Superlativ)
→ Im Dachgeschoss ist es am {ruhigsten}.
8. Die Miete steigt jedes Jahr.
→ Die Miete wird immer {höher|teurer}.`,
ex:E([['Komparativ mit Umlaut + als.',2],['Gleichheit: (genau)so … wie.',2],['je + Komparativ, desto + Komparativ.',2],['Nach „etwas“ steht „was“; Verb am Ende.',2],['Ort: „wo“; Verb am Ende.',2],['lang → länger; gut → besser.',2],'Superlativ: am + -sten.','immer + Komparativ beschreibt eine Veränderung: immer höher.'])});
})();
