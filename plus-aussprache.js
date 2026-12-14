/* DeutschWerk B1 – Erweiterung „Aussprache“: je Kapitel eine Einheit (Regel + Hören, Nachsprechen).
   Reihenfolge nicht ändern, nur anhängen. */
(function(){
const A=(n,a)=>{a.s='Aussprache';window.PLUS.push([n,'a',a])};
const QH='Lesen Sie zuerst die Regel. Hören Sie dann jedes Beispiel (▶) und wählen Sie aus.';
const QN='Hören Sie (▶) und sprechen Sie laut nach. Nehmen Sie sich danach auf und vergleichen Sie Ihre Aufnahme mit dem Vorbild.';
const W='Was hören Sie?', S='Welche Silbe ist betont?';
/* Hörauswahl: [richtig, falsch] – gesprochen wird das erste Wort */
const P=(a,b)=>[W,[a,b],a];
const N=(n,t,regel,items,nach)=>{
  A(n,{k:'mc',t:'Aussprache '+n+': '+t,q:QH,r:regel,i:items});
  A(n,{k:'echo',t:'Nachsprechen: '+t,q:QN,i:nach})};

N(1,'Wortakzent – die Grundregel',`<b>Welche Silbe ist betont?</b>
In deutschen Wörtern ist meistens die <b>Stammsilbe</b> betont – das ist oft die erste Silbe: <b>REI</b>se, <b>AUS</b>flug, <b>UN</b>terkunft.
Die Vorsilben <b>be-, ge-, er-, ver-, zer-, ent-, emp-</b> sind nie betont: be<b>SU</b>chen, emp<b>FEH</b>len, Ver<b>SPÄ</b>tung.
Die betonte Silbe spricht man lauter, höher und etwas länger. Alle anderen Silben sind kurz und schwach.`,
[[S,['UN-ter-kunft','un-ter-KUNFT'],'Unterkunft'],[S,['be-SICH-ti-gen','BE-sich-ti-gen'],'besichtigen'],[S,['AUS-flug','aus-FLUG'],'Ausflug'],[S,['emp-FEH-lung','EMP-feh-lung'],'Empfehlung'],[S,['REI-se-ziel','rei-se-ZIEL'],'Reiseziel'],[S,['ver-SPÄ-tung','VER-spä-tung'],'Verspätung']],
[['die Reise','die <b>Rei</b>se'],['der Ausflug','der <b>Aus</b>flug'],['die Unterkunft','die <b>Un</b>terkunft'],['besichtigen','be<b>sich</b>tigen'],['empfehlen','emp<b>feh</b>len'],['die Sehenswürdigkeit','die <b>Se</b>henswürdigkeit'],['die Übernachtung','die Über<b>nach</b>tung'],['Ich möchte ein Zimmer reservieren.','Ich möchte ein <b>Zim</b>mer reser<b>vie</b>ren.']]);

N(2,'Lange und kurze Vokale',`<b>Lang oder kurz?</b>
Im Deutschen ändert die Länge des Vokals die Bedeutung: <b>Miete</b> (lang) – <b>Mitte</b> (kurz).
<b>Lang</b> ist der Vokal meistens vor einem einzelnen Konsonanten, bei <b>ie</b>, bei doppeltem Vokal und vor <b>h</b>: Name, Liebe, Tee, Zahl.
<b>Kurz</b> ist er vor doppeltem Konsonanten und vor mehreren Konsonanten: Mitte, Bett, kommen, Stadt.
Tipp: Halten Sie lange Vokale wirklich lang – fast doppelt so lang wie kurze.`,
[P('Miete','Mitte'),P('Stadt','Staat'),P('offen','Ofen'),P('fühlen','füllen'),P('Bett','Beet'),P('Höhle','Hölle')],
[['Miete, Mitte','M<b>ie</b>te – M<b>i</b>tte'],['Staat, Stadt','St<b>aa</b>t – St<b>a</b>dt'],['Ofen, offen','<b>O</b>fen – <b>o</b>ffen'],['fühlen, füllen','f<b>üh</b>len – f<b>ü</b>llen'],['Beet, Bett','B<b>ee</b>t – B<b>e</b>tt'],['Ich fühle mich gut.','Ich f<b>üh</b>le mich g<b>u</b>t.'],['Die Miete in der Stadtmitte ist hoch.','Die M<b>ie</b>te in der St<b>a</b>dtm<b>i</b>tte ist h<b>o</b>ch.']]);

N(3,'ü, u und i',`<b>Das ü</b>
Für <b>ü</b> sagen Sie „i“ und machen dabei die Lippen rund wie bei „u“. Die Zunge bleibt vorn.
<b>i</b> – Lippen breit: <b>Tier</b>, vier, spielen
<b>ü</b> – Lippen rund, Zunge vorn: <b>Tür</b>, für, spülen
<b>u</b> – Lippen rund, Zunge hinten: <b>Tour</b>, Uhr, Schule
Auch das ü kann lang (Tür, fühlen) oder kurz (Mütter, müssen) sein.`,
[P('Tür','Tier'),P('vier','für'),P('spülen','spielen'),P('Mutter','Mütter'),P('Kissen','küssen'),P('drücken','drucken')],
[['Tier, Tür','T<b>ie</b>r – T<b>ü</b>r'],['vier, für','v<b>ie</b>r – f<b>ü</b>r'],['spielen, spülen','sp<b>ie</b>len – sp<b>ü</b>len'],['Mutter, Mütter','M<b>u</b>tter – M<b>ü</b>tter'],['fünf Brüder','f<b>ü</b>nf Br<b>ü</b>der'],['Wir müssen früh frühstücken.','Wir m<b>ü</b>ssen fr<b>üh</b> fr<b>üh</b>st<b>ü</b>cken.'],['Die Brüder Grimm schrieben viele Bücher.','Die Br<b>ü</b>der Grimm schrieben viele B<b>ü</b>cher.']]);

N(4,'ö, o und e',`<b>Das ö</b>
Für <b>ö</b> sagen Sie „e“ und machen dabei die Lippen rund wie bei „o“.
<b>e</b> – Lippen breit: <b>lesen</b>, kennen
<b>ö</b> – Lippen rund, Zunge vorn: <b>lösen</b>, können
<b>o</b> – Lippen rund, Zunge hinten: <b>losen</b>, schon
Lang ist das ö in „schön, hören, Söhne“, kurz in „können, öffnen, zwölf“.`,
[P('schön','schon'),P('kennen','können'),P('lösen','lesen'),P('Töchter','Tochter'),P('Ofen','Öfen'),P('Böden','Boden')],
[['schon, schön','sch<b>o</b>n – sch<b>ö</b>n'],['kennen, können','k<b>e</b>nnen – k<b>ö</b>nnen'],['lesen, lösen','l<b>e</b>sen – l<b>ö</b>sen'],['Tochter, Töchter','T<b>o</b>chter – T<b>ö</b>chter'],['zwölf Brötchen','zw<b>ö</b>lf Br<b>ö</b>tchen'],['Können Sie mich hören?','K<b>ö</b>nnen Sie mich h<b>ö</b>ren?'],['Am Bahnsteig ist es schön ruhig.','Am Bahnsteig ist es sch<b>ö</b>n ruhig.']]);

N(5,'Die Endungen -e, -en und -er',`<b>Schwache Endungen</b>
Unbetonte Endungen spricht man kurz und schwach.
<b>-e</b> ist ein schwaches „e“ [ə]: bitt<b>e</b>, ein<b>e</b>, Sprach<b>e</b>.
<b>-er</b> klingt wie ein kurzes, dunkles „a“ [ɐ] – man hört <b>kein r</b>: bitt<b>er</b>, ein<b>er</b>, Lehr<b>er</b>.
<b>-en</b> wird sehr kurz gesprochen, das „e“ fällt fast weg: les<b>en</b>, sprech<b>en</b>.
Der Unterschied zwischen -e und -er ist wichtig: eine – einer, Lehre – Lehrer.`,
[P('Lehrer','Lehre'),P('bitte','bitter'),P('einer','eine'),P('Fische','Fischer'),P('lieber','Liebe'),P('diese','dieser')],
[['bitte, bitter','bitt<b>e</b> – bitt<b>er</b>'],['eine, einer','ein<b>e</b> – ein<b>er</b>'],['Lehre, Lehrer','Lehr<b>e</b> – Lehr<b>er</b>'],['diese Sprache','dies<b>e</b> Sprach<b>e</b>'],['meine Mutter, mein Vater','mein<b>e</b> Mutt<b>er</b>, mein Vat<b>er</b>'],['Wir sprechen über Dialekte.','Wir sprech<b>en</b> üb<b>er</b> Dialekt<b>e</b>.'],['Jeder Schüler lernt anders.','Jed<b>er</b> Schül<b>er</b> lernt and<b>er</b>s.']]);

N(6,'ich-Laut und ach-Laut',`<b>Zwei Laute für „ch“</b>
Nach <b>a, o, u, au</b> spricht man den <b>ach-Laut</b> hinten im Hals: ma<b>ch</b>en, Bu<b>ch</b>, To<b>ch</b>ter, au<b>ch</b>.
Sonst spricht man den <b>ich-Laut</b> vorn am Gaumen, fast wie ein geflüstertes „j“: i<b>ch</b>, ni<b>ch</b>t, Bü<b>ch</b>er, mö<b>ch</b>te, Mil<b>ch</b>.
Deshalb wechselt der Laut im Plural: Buch (ach) – Bücher (ich), Nacht – Nächte.
Die Endung <b>-ig</b> klingt wie „ich“: billi<b>g</b>, wichti<b>g</b>, zwanzi<b>g</b>.`,
[['Welcher Laut ist das?',['ich-Laut','ach-Laut'],'Küche'],['Welcher Laut ist das?',['ach-Laut','ich-Laut'],'Kuchen'],['Welcher Laut ist das?',['ach-Laut','ich-Laut'],'Nacht'],['Welcher Laut ist das?',['ich-Laut','ach-Laut'],'Nächte'],['Welcher Laut ist das?',['ich-Laut','ach-Laut'],'billig'],['Welcher Laut ist das?',['ach-Laut','ich-Laut'],'gebraucht']],
[['ich, ach','i<b>ch</b> – a<b>ch</b>'],['nicht, Nacht','ni<b>ch</b>t – Na<b>ch</b>t'],['Buch, Bücher','Bu<b>ch</b> – Bü<b>ch</b>er'],['Tochter, Töchter','To<b>ch</b>ter – Tö<b>ch</b>ter'],['Kuchen, Küche','Ku<b>ch</b>en – Kü<b>ch</b>e'],['billig, wichtig, zwanzig','billi<b>g</b>, wichti<b>g</b>, zwanzi<b>g</b>'],['Ich möchte auch noch acht Brötchen.','I<b>ch</b> mö<b>ch</b>te au<b>ch</b> no<b>ch</b> a<b>ch</b>t Bröt<b>ch</b>en.']]);

N(7,'s, ß, z und sch',`<b>Vier Laute – genau hinhören</b>
<b>s</b> am Wort- oder Silbenanfang vor Vokal ist <b>weich</b> (stimmhaft): <b>S</b>onne, rei<b>s</b>en, <b>s</b>ehr.
<b>ß</b> und <b>ss</b> sind <b>scharf</b> (stimmlos): rei<b>ß</b>en, Ka<b>ss</b>e, hei<b>ß</b>.
<b>z</b> spricht man immer <b>ts</b>: <b>Z</b>eit, <b>z</b>ehn, Kat<b>z</b>e.
<b>sch</b> wie in <b>Sch</b>ule, Ta<b>sch</b>e. Am Wortanfang spricht man auch <b>st</b> und <b>sp</b> mit „sch“: <b>St</b>adt, <b>sp</b>rechen. In der Wortmitte nicht: Fen<b>st</b>er, Po<b>st</b>.`,
[P('Zeit','seit'),P('so','Zoo'),P('reisen','reißen'),P('Katze','Kasse'),P('Tasche','Tasse'),P('zehn','sehen')],
[['seit, Zeit','<b>s</b>eit – <b>Z</b>eit'],['reisen, reißen','rei<b>s</b>en – rei<b>ß</b>en'],['Kasse, Katze','Ka<b>ss</b>e – Kat<b>z</b>e'],['Tasse, Tasche','Ta<b>ss</b>e – Ta<b>sch</b>e'],['Stadt, sprechen, Fenster','<b>St</b>adt, <b>sp</b>rechen, Fen<b>st</b>er'],['Zehn Zimmer sind zu teuer.','<b>Z</b>ehn <b>Z</b>immer <b>s</b>ind <b>z</b>u teuer.'],['Ich schreibe später eine Sprachnachricht.','Ich <b>sch</b>reibe <b>sp</b>äter eine <b>Sp</b>rachnachricht.']]);

N(8,'Das r',`<b>r ist nicht gleich r</b>
<b>Vor einem Vokal</b> hört man das r deutlich. Im Deutschen entsteht es meistens hinten im Hals: <b>r</b>ot, <b>R</b>eise, fah<b>r</b>en, B<b>r</b>ot.
<b>Nach einem Vokal am Silbenende</b> wird r zu einem schwachen „a“ [ɐ]: Tü<b>r</b>, vie<b>r</b>, Uh<b>r</b>, Wo<b>r</b>t.
Vergleichen Sie: hö<b>r</b>en (deutliches r) – er hö<b>r</b>t (kein deutliches r).
Auch die Endung <b>-er</b> hat kein deutliches r: Wass<b>er</b>, Mitarbeit<b>er</b>.`,
[['Hören Sie ein deutliches r?',['ja','nein'],'rot'],['Hören Sie ein deutliches r?',['nein','ja'],'Uhr'],['Hören Sie ein deutliches r?',['ja','nein'],'Brot'],['Hören Sie ein deutliches r?',['nein','ja'],'vier'],['Hören Sie ein deutliches r?',['ja','nein'],'fahren'],['Hören Sie ein deutliches r?',['nein','ja'],'Wort']],
[['rot, Reise, Brot','<b>r</b>ot, <b>R</b>eise, B<b>r</b>ot'],['Tür, vier, Uhr','Tü<b>r</b>, vie<b>r</b>, Uh<b>r</b>'],['hören, er hört','hö<b>r</b>en – er hö<b>r</b>t'],['fahren, er fährt','fah<b>r</b>en – er fäh<b>r</b>t'],['der Bäcker, die Bäckerei','der Bäck<b>er</b> – die Bäcke<b>r</b>ei'],['Die Firma produziert frische Brötchen.','Die Fi<b>r</b>ma p<b>r</b>oduzie<b>r</b>t f<b>r</b>ische B<b>r</b>ötchen.'],['Unser Betrieb hat vier Mitarbeiter.','Unse<b>r</b> Bet<b>r</b>ieb hat vie<b>r</b> Mita<b>r</b>beite<b>r</b>.']]);

N(9,'b, d, g am Wortende',`<b>Am Ende wird es hart</b>
Am Wort- und Silbenende spricht man <b>b, d, g</b> hart – wie <b>p, t, k</b>:
Ta<b>g</b> klingt wie „Tak“, aber: Ta<b>g</b>e (weich).
Hun<b>d</b> klingt wie „Hunt“, aber: Hun<b>d</b>e (weich).
gel<b>b</b> klingt wie „gelp“, aber: gel<b>b</b>e (weich).
Das gilt auch für <b>s</b>: Hau<b>s</b> (scharf) – Häu<b>s</b>er (weich).
Wichtig: Sprechen Sie den letzten Konsonanten immer deutlich aus – er darf nicht wegfallen.`,
[['„Hund“ – wie klingt das d?',['hart (wie t)','weich (wie d)'],'Hund'],['„Hunde“ – wie klingt das d?',['weich (wie d)','hart (wie t)'],'Hunde'],['„Tag“ – wie klingt das g?',['hart (wie k)','weich (wie g)'],'Tag'],['„Tage“ – wie klingt das g?',['weich (wie g)','hart (wie k)'],'Tage'],['„gelb“ – wie klingt das b?',['hart (wie p)','weich (wie b)'],'gelb'],['„lieben“ – wie klingt das b?',['weich (wie b)','hart (wie p)'],'lieben']],
[['Tag, Tage','Ta<b>g</b> – Ta<b>g</b>e'],['Hund, Hunde','Hun<b>d</b> – Hun<b>d</b>e'],['gelb, gelbe','gel<b>b</b> – gel<b>b</b>e'],['Haus, Häuser','Hau<b>s</b> – Häu<b>s</b>er'],['Weg, Wege','We<b>g</b> – We<b>g</b>e'],['Das Kind sitzt am Abend im Bad.','Das Kin<b>d</b> sitzt am Aben<b>d</b> im Ba<b>d</b>.'],['Der Zug fährt um halb sieben ab.','Der Zu<b>g</b> fährt um hal<b>b</b> sieben a<b>b</b>.']]);

N(10,'h und der neue Einsatz bei Vokalen',`<b>h hören – oder nicht</b>
Am Wort- und Silbenanfang hört man <b>h</b> als Hauch: <b>H</b>aus, <b>h</b>eute, ge<b>h</b>abt.
Nach einem Vokal ist h <b>stumm</b> und macht den Vokal lang: ge<b>h</b>en, U<b>h</b>r, Wo<b>h</b>nung.
<b>Neuer Einsatz</b>
Beginnt ein Wort oder eine Silbe mit einem Vokal, setzt man neu an – man verbindet nicht mit dem Wort davor: ein | Ei, im | Auto, be|antworten, Spiegel|ei.
Achten Sie auf den Unterschied: <b>H</b>alle – alle, <b>H</b>aus – aus, <b>h</b>eiß – Eis.`,
[P('Halle','alle'),P('aus','Haus'),P('Eis','heiß'),P('hier','ihr'),P('und','Hund'),P('Hecke','Ecke')],
[['alle, Halle','alle – <b>H</b>alle'],['aus, Haus','aus – <b>H</b>aus'],['Eis, heiß','Eis – <b>h</b>eiß'],['gehen, Uhr, Wohnung','ge<b>h</b>en, U<b>h</b>r, Wo<b>h</b>nung (h stumm)'],['beantworten, das Spiegelei','be|antworten, das Spiegel|ei'],['Ich esse ein Ei im Auto.','Ich | esse | ein | Ei | im | Auto.'],['Hast du heute dein Handy zu Hause?','<b>H</b>ast du <b>h</b>eute dein <b>H</b>andy zu <b>H</b>ause?']]);

N(11,'Mehrere Konsonanten hintereinander',`<b>Konsonanten ohne Pause</b>
Im Deutschen stehen oft mehrere Konsonanten zusammen. Man spricht sie direkt nacheinander – <b>ohne</b> einen Vokal dazwischen und <b>ohne</b> einen Laut wegzulassen.
Am Anfang: <b>Pf</b>und, <b>Z</b>ahl (ts), <b>Qu</b>alität (kw), <b>Str</b>aße (schtr), <b>Spr</b>ache (schpr), <b>zw</b>ei (tsw).
Am Ende: Ar<b>zt</b>, Mar<b>kt</b>, je<b>tzt</b>, Her<b>bst</b>, du hil<b>fst</b>, du schrei<b>bst</b>.
Tipp: Üben Sie von hinten: „st“ – „bst“ – „eibst“ – „schreibst“.`,
[P('Arzt','Art'),P('Mark','Markt'),P('nachts','Nacht'),P('Fund','Pfund'),P('Zahl','Saal'),P('bringst','bringt')],
[['Art, Arzt','Art – Ar<b>zt</b>'],['Markt, jetzt, Herbst','Mar<b>kt</b>, je<b>tzt</b>, Her<b>bst</b>'],['Pfund, Pflicht, Kopf','<b>Pf</b>und, <b>Pfl</b>icht, Ko<b>pf</b>'],['Straße, Sprache, zwei','<b>Str</b>aße, <b>Spr</b>ache, <b>zw</b>ei'],['du hilfst, du schreibst','du hil<b>fst</b>, du schrei<b>bst</b>'],['Im Herbst schreibst du die Abschlussprüfung.','Im Her<b>bst</b> schrei<b>bst</b> du die A<b>bschl</b>u<b>sspr</b>üfung.'],['Jetzt brauchst du einen Arzt.','Je<b>tzt</b> brau<b>chst</b> du einen Ar<b>zt</b>.']]);

N(12,'ng und nk',`<b>ng – ein Laut, kein g</b>
<b>ng</b> ist ein einziger Laut [ŋ]. Die Zunge berührt hinten den Gaumen, die Luft geht durch die Nase. Man hört <b>kein g</b>: si<b>ng</b>en, la<b>ng</b>, Wohnu<b>ng</b>, Fi<b>ng</b>er.
Bei <b>nk</b> hört man denselben Laut und danach ein <b>k</b>: da<b>nk</b>en, Ba<b>nk</b>, tri<b>nk</b>en.
Vergleichen Sie: si<b>ng</b>en – si<b>nk</b>en, E<b>ng</b>el – E<b>nk</b>el.`,
[P('singen','sinken'),P('Enkel','Engel'),P('dringen','trinken'),P('Land','lang'),P('Bank','bang'),P('sinken','singen')],
[['singen, sinken','si<b>ng</b>en – si<b>nk</b>en'],['Engel, Enkel','E<b>ng</b>el – E<b>nk</b>el'],['lang, länger, am längsten','la<b>ng</b>, lä<b>ng</b>er, am lä<b>ng</b>sten'],['die Wohnung, die Zeitung, die Übung','die Wohnu<b>ng</b>, die Zeitu<b>ng</b>, die Übu<b>ng</b>'],['danken, trinken, die Bank','da<b>nk</b>en, tri<b>nk</b>en, die Ba<b>nk</b>'],['Die Verpackung gehört in die gelbe Tonne.','Die Verpacku<b>ng</b> gehört in die gelbe Tonne.'],['Wir bringen die Zeitungen zur Sammelstelle.','Wir bri<b>ng</b>en die Zeitu<b>ng</b>en zur Sammelstelle.']]);

N(13,'Wortakzent bei Verben mit Vorsilbe',`<b>Trennbar = betont</b>
<b>Trennbare</b> Vorsilben sind betont: <b>AN</b>rufen, <b>EIN</b>kaufen, <b>AUF</b>stehen, <b>MIT</b>kommen.
<b>Untrennbare</b> Vorsilben (be-, ge-, er-, ver-, zer-, ent-, emp-) sind unbetont: be<b>SU</b>chen, ver<b>KAU</b>fen, ent<b>SCHEI</b>den.
Bei <b>über-, unter-, um-, wieder-, durch-</b> gibt es beides: über<b>SET</b>zen (einen Text), wieder<b>HO</b>len (eine Übung) – aber: <b>WIE</b>derkommen, <b>UM</b>ziehen.
Der Akzent zeigt also, ob das Verb trennbar ist.`,
[[S,['EIN-kau-fen','ein-KAU-fen'],'einkaufen'],[S,['ver-KAU-fen','VER-kau-fen'],'verkaufen'],[S,['AN-ru-fen','an-RU-fen'],'anrufen'],[S,['be-SU-chen','BE-su-chen'],'besuchen'],[S,['wie-der-HO-len','WIE-der-ho-len'],'wiederholen'],[S,['UM-zie-hen','um-ZIE-hen'],'umziehen']],
[['einkaufen, verkaufen','<b>ein</b>kaufen – ver<b>kau</b>fen'],['anrufen, besuchen','<b>an</b>rufen – be<b>su</b>chen'],['aufstehen, verstehen','<b>auf</b>stehen – ver<b>ste</b>hen'],['wiederholen, wiederkommen','wieder<b>ho</b>len – <b>wie</b>derkommen'],['übersetzen, umziehen','über<b>set</b>zen – <b>um</b>ziehen'],['Ich rufe dich an, wenn ich ankomme.','Ich rufe dich <b>an</b>, wenn ich <b>an</b>komme.'],['Wir besuchen euch und bringen Kuchen mit.','Wir be<b>su</b>chen euch und bringen Kuchen <b>mit</b>.']]);

N(14,'Wortakzent bei Fremdwörtern',`<b>Betonung am Ende</b>
Viele internationale Wörter sind auf der <b>letzten</b> Silbe betont, vor allem mit diesen Endungen:
<b>-ion</b>: Informa<b>TION</b> · <b>-tät</b>: Quali<b>TÄT</b> · <b>-ie</b>: Garan<b>TIE</b> · <b>-ei</b>: Bäcke<b>REI</b> · <b>-ent / -ant</b>: Präsi<b>DENT</b> · <b>-ist</b>: Tou<b>RIST</b> · <b>-ur</b>: Kul<b>TUR</b> · <b>-ell / -al</b>: aktu<b>ELL</b>, zen<b>TRAL</b>.
Verben auf <b>-ieren</b> sind auf dem „ie“ betont: repa<b>RIE</b>ren, reser<b>VIE</b>ren.
Achtung: Die Betonung ist oft anders als im Englischen: Stu<b>DENT</b>, Ho<b>TEL</b>, Bü<b>RO</b>, Mu<b>SIK</b>.`,
[[S,['in-for-ma-TION','in-FOR-ma-tion'],'Information'],[S,['qua-li-TÄT','QUA-li-tät'],'Qualität'],[S,['re-pa-RIE-ren','re-PA-rie-ren'],'reparieren'],[S,['ga-ran-TIE','GA-ran-tie'],'Garantie'],[S,['ho-TEL','HO-tel'],'Hotel'],[S,['bü-RO','BÜ-ro'],'Büro']],
[['die Information, die Reparatur','die Informa<b>tion</b>, die Repara<b>tur</b>'],['die Qualität, die Universität','die Quali<b>tät</b>, die Universi<b>tät</b>'],['reparieren, reservieren, studieren','repa<b>rie</b>ren, reser<b>vie</b>ren, stu<b>die</b>ren'],['die Garantie, die Energie','die Garan<b>tie</b>, die Ener<b>gie</b>'],['das Hotel, das Büro, die Musik','das Ho<b>tel</b>, das Bü<b>ro</b>, die Mu<b>sik</b>'],['Der Student braucht eine Information.','Der Stu<b>dent</b> braucht eine Informa<b>tion</b>.'],['Ich möchte einen Termin für die Reparatur.','Ich möchte einen Ter<b>min</b> für die Repara<b>tur</b>.']]);

N(15,'Wortakzent bei zusammengesetzten Wörtern',`<b>Der erste Teil gewinnt</b>
In zusammengesetzten Nomen trägt der <b>erste Teil</b> den Hauptakzent. Der zweite Teil ist schwächer betont:
<b>AR</b>beits|platz · <b>LE</b>bens|lauf · <b>STEL</b>len|anzeige · <b>VOR</b>stellungs|gespräch.
Hat der erste Teil seinen Akzent nicht auf der ersten Silbe, bleibt er dort: Be<b>WER</b>bungs|mappe, Be<b>RUFS</b>|erfahrung.
Sprechen Sie lange Wörter in einem Bogen – ohne Pause zwischen den Teilen.`,
[['Welcher Teil ist stärker betont?',['ARBEITS-platz','arbeits-PLATZ'],'Arbeitsplatz'],['Welcher Teil ist stärker betont?',['LEBENS-lauf','lebens-LAUF'],'Lebenslauf'],['Welcher Teil ist stärker betont?',['STELLEN-anzeige','stellen-ANZEIGE'],'Stellenanzeige'],['Welcher Teil ist stärker betont?',['VORSTELLUNGS-gespräch','vorstellungs-GESPRÄCH'],'Vorstellungsgespräch'],['Welcher Teil ist stärker betont?',['BEWERBUNGS-mappe','bewerbungs-MAPPE'],'Bewerbungsmappe'],['Welcher Teil ist stärker betont?',['TEILZEIT-stelle','teilzeit-STELLE'],'Teilzeitstelle']],
[['der Arbeitsplatz','der <b>Ar</b>beitsplatz'],['der Lebenslauf','der <b>Le</b>benslauf'],['die Stellenanzeige','die <b>Stel</b>lenanzeige'],['das Vorstellungsgespräch','das <b>Vor</b>stellungsgespräch'],['die Berufserfahrung','die Be<b>rufs</b>erfahrung'],['Ich habe drei Jahre Berufserfahrung.','Ich habe drei Jahre Be<b>rufs</b>erfahrung.'],['Mein Lebenslauf liegt der Bewerbung bei.','Mein <b>Le</b>benslauf liegt der Be<b>wer</b>bung bei.']]);

N(16,'Der Satzakzent',`<b>Das Wichtigste betonen</b>
In jedem Satz ist ein Wort am stärksten betont – das Wort mit der <b>neuen oder wichtigsten Information</b>.
Wer kommt morgen? – <b>ANNA</b> kommt morgen.
Wann kommt Anna? – Anna kommt <b>MORGEN</b>.
Mit dem Akzent kann man auch korrigieren oder widersprechen:
Ich habe das <b>NICHT</b> gesagt. · Nicht am Montag – am <b>DIENSTAG</b>!
Artikel, Präpositionen und Pronomen sind normalerweise unbetont.`,
[['Wer hat angerufen? – Welches Wort ist betont?',['Meine SCHWESTER hat angerufen.','Meine Schwester hat ANGERUFEN.']],['Wann beginnt der Kurs? – Welches Wort ist betont?',['Der Kurs beginnt am MONTAG.','Der KURS beginnt am Montag.']],['Wohin fahrt ihr im Sommer? – Welches Wort ist betont?',['Wir fahren nach ITALIEN.','WIR fahren nach Italien.']],['Kommst du mit dem Bus? – Welches Wort ist betont?',['Nein, mit dem FAHRRAD.','Nein, MIT dem Fahrrad.']],['Hast du das gesagt? – Welches Wort ist betont?',['Nein, das habe ich NICHT gesagt.','Nein, das HABE ich nicht gesagt.']],['Was trinkst du? – Welches Wort ist betont?',['Ich trinke einen TEE.','ICH trinke einen Tee.']]],
[['Das tut mir wirklich leid.','Das tut mir <b>wirk</b>lich leid.'],['Ich habe mich sehr geärgert.','Ich habe mich <b>sehr</b> geärgert.'],['Können wir kurz darüber reden?','Können wir <b>kurz</b> darüber reden?'],['Das war nicht so gemeint.','Das war <b>nicht</b> so gemeint.'],['Ich wünsche mir mehr Rücksicht.','Ich wünsche mir mehr <b>Rück</b>sicht.'],['Lass uns morgen noch einmal sprechen.','Lass uns <b>mor</b>gen noch einmal sprechen.'],['Vielen Dank für dein Verständnis.','Vielen <b>Dank</b> für dein Ver<b>ständ</b>nis.']]);

N(17,'Die Satzmelodie',`<b>Die Stimme fällt oder steigt</b>
<b>Fallend ↘</b> am Ende von Aussagen, Aufforderungen und Fragen mit Fragewort:
Das Bild gefällt mir. ↘ · Gib mir bitte das Programm. ↘ · Wann beginnt der Film? ↘
<b>Steigend ↗</b> am Ende von Ja/Nein-Fragen und bei Rückfragen:
Kommst du mit? ↗ · Wie bitte? ↗ · Und du? ↗
<b>Gleichbleibend →</b> vor einem Komma, wenn der Satz weitergeht:
Wenn du Zeit hast, → gehen wir ins Museum. ↘`,
[['Wann beginnt der Film?',['fallend ↘','steigend ↗']],['Kommst du mit ins Theater?',['steigend ↗','fallend ↘']],['Das Bild gefällt mir sehr gut.',['fallend ↘','steigend ↗']],['Hast du die Karten schon gekauft?',['steigend ↗','fallend ↘']],['Wo ist der Eingang?',['fallend ↘','steigend ↗']],['Gib mir bitte das Programm.',['fallend ↘','steigend ↗']]],
[['Das Bild gefällt mir sehr gut.','Das Bild gefällt mir sehr gut. ↘'],['Kommst du mit ins Theater?','Kommst du mit ins Theater? ↗'],['Die Ausstellung ist bis Sonntag geöffnet.','Die Ausstellung ist bis Sonntag geöffnet. ↘'],['Hast du die Karten schon gekauft?','Hast du die Karten schon gekauft? ↗'],['Ich finde den Film sehr spannend.','Ich finde den Film sehr spannend. ↘'],['Ist das Museum heute geöffnet?','Ist das Museum heute geöffnet? ↗'],['Wenn du Zeit hast, gehen wir ins Museum.','Wenn du Zeit hast, → gehen wir ins Museum. ↘']]);

N(18,'Rhythmus und flüssiges Sprechen',`<b>In Wortgruppen sprechen</b>
Flüssig klingt Deutsch, wenn man nicht Wort für Wort spricht, sondern in <b>Wortgruppen</b>. Eine Wortgruppe gehört inhaltlich zusammen und hat einen Hauptakzent. Zwischen den Gruppen darf man eine kleine Pause machen:
Im <b>Sommer</b> | fahre ich mit meiner Fa<b>mi</b>lie | nach <b>Por</b>tugal.
Artikel, Präposition und Nomen bleiben zusammen: <i>mit meiner Familie</i> – nie: mit | meiner | Familie.
Vor „dass, weil, wenn, obwohl“ beginnt eine neue Gruppe.
Betonte Silben sind lang und deutlich, unbetonte kurz – so entsteht der typische Rhythmus.`,
[['Wo sind die Pausen richtig?',['Nach dem Studium | möchte ich | im Ausland arbeiten.','Nach dem | Studium möchte | ich im Ausland | arbeiten.']],['Wo sind die Pausen richtig?',['Ich glaube, | dass Europa | eine gute Idee ist.','Ich glaube, dass | Europa eine | gute Idee ist.']],['Wo sind die Pausen richtig?',['In den Ferien | besuchen wir | unsere Freunde in Polen.','In den | Ferien besuchen | wir unsere | Freunde in Polen.']],['Wo sind die Pausen richtig?',['Obwohl es regnet, | machen wir | einen Ausflug.','Obwohl es | regnet, machen | wir einen Ausflug.']],['Wo sind die Pausen richtig?',['Mit dem Zug | fährt man | in vier Stunden | nach Prag.','Mit | dem Zug fährt | man in vier | Stunden nach Prag.']],['Wo sind die Pausen richtig?',['Je mehr man reist, | desto mehr | lernt man.','Je mehr | man reist, desto | mehr lernt man.']]],
[['Im Sommer fahre ich mit meiner Familie nach Portugal.','Im <b>Som</b>mer | fahre ich mit meiner Fa<b>mi</b>lie | nach <b>Por</b>tugal.'],['Nach dem Studium möchte ich im Ausland arbeiten.','Nach dem <b>Stu</b>dium | möchte ich im <b>Aus</b>land arbeiten.'],['Ich glaube, dass Europa eine gute Idee ist.','Ich <b>glau</b>be, | dass Eu<b>ro</b>pa | eine gute I<b>dee</b> ist.'],['Obwohl es regnet, machen wir einen Ausflug.','Ob<b>wohl</b> es <b>reg</b>net, | machen wir einen <b>Aus</b>flug.'],['Mit dem Zug fährt man in vier Stunden nach Prag.','Mit dem <b>Zug</b> | fährt man in vier <b>Stun</b>den | nach <b>Prag</b>.'],['Je mehr man reist, desto mehr lernt man.','Je mehr man <b>reist</b>, | desto mehr <b>lernt</b> man.'],['Vielen Dank, dass Sie mit uns gelernt haben!','Vielen <b>Dank</b>, | dass Sie mit uns ge<b>lernt</b> haben!']]);
})();
