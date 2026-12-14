/* plus.js – Ergänzungen zum Kurs (eigene Zusammenstellung). Bestehende Aktivitäten und ihre Kennungen bleiben unverändert. */
(function(){
'use strict';

/* ---------- Grammatik-Hilfe: welche Erklärung gehört zu welcher Übung? ----------
   Zahl = Nummer des Themas in der Grammatikliste des Kapitels (ab 0);
   Kapitel*100+Nummer = Thema aus einem anderen Kapitel. "A" = alle Grammatikthemen des Kapitels. */
window.GH={
 c1u1a4:[0],c1x8:[0],c1u4a2:[4],c1u4a5:[7],c1u2a1:[1],c1x9:[3,7],c1u4a3:[5],c1x17:[6,3],c1u4a1:[3],c1u4a4:[6],c1x3:'A',
 c2u1a4:[0],c2x8:[4],c2u4a2:[4],c2u2a1:[1],c2u2a3:[2],c2x9:[0,3,1],c2u4a3:[4],c2x17:[3],c2u4a1:[3],c2x3:'A',
 c3u1a3:[0],c3x8:[0],c3u4a2:[5],c3u2a2:[2],c3u2a3:[1],c3x9:[2,1,5],c3u4a3:[6],c3x17:[0],c3u4a1:[4],c3x3:'A',
 c4u1a3:[0],c4u1a4:[1],c4x8:[0],c4u4a2:[5],c4x9:[1],c4u4a3:[6],c4x17:[101,5],c4u4a1:[4],c4x3:'A',
 c5x8:[0],c5u4a2:[4],c5u2a2:[0],c5u2a3:[1],c5u2a4:[2],c5x9:[1],c5x17:[3],c5u4a1:[3],c5x3:'A',
 c6u1a2:[0],c6x8:[0],c6u2a3:[1],c6x9:[1],c6x17:[4],c6u4a1:[3],c6x3:'A',
 c7u1a4:[0],c7x8:[0,2],c7u4a2:[4],c7u2a2:[1],c7x9:[1],c7x17:[3],c7u4a1:[3],c7x3:'A',
 c8u1a4:[0],c8x8:[0],c8u4a2:[4],c8u2a2:[1],c8u2a3:[1],c8x9:[1],c8u4a3:[5],c8x17:[3],c8u4a1:[3],c8x3:'A',
 c9u1a4:[0],c9x8:[0],c9u4a2:[5],c9u2a2:[1,0],c9x9:[0,4],c9x17:[0,1],c9u4a1:[4],c9x3:'A',
 c10u1a2:[0],c10x8:[0],c10u4a2:[4],c10u2a2:[1],c10x9:[4],c10x17:[3],c10u4a1:[3],c10x3:'A',
 c11u1a3:[0],c11x8:[0],c11u4a2:[4],c11u2a3:[1],c11x9:[1,3],c11u4a3:[5],c11x17:[3,4],c11u4a1:[3],c11x3:'A',
 c12u1a3:[1],c12x8:[2],c12u4a2:[5],c12u2a3:[2],c12x9:[4],c12u4a3:[6],c12x17:[4],c12u4a1:[4],c12x3:'A',
 c13u1a2:[0],c13u1a4:[500,1501],c13x8:[0],c13u4a2:[4],c13u2a2:[1],c13x9:[2],c13u4a3:[1205,1103],c13u3a1:[2],c13x17:[2],c13u4a1:[3,4],c13x3:'A',
 c14u1a2:[0],c14x8:[0],c14u4a2:[3],c14u2a3:[2,5],c14x9:[3],c14u4a3:[4],c14u3a1:[1],c14x17:[1],c14u4a1:[3],c14u4a4:[5],c14x3:'A',
 c15u1a3:[1],c15x8:[5,0],c15u4a2:[5],c15u2a2:[0],c15x9:[1],c15u4a3:[6],c15x17:[4],c15u4a1:[4],c15x3:'A',
 c16u1a4:[0],c16x8:[0],c16u4a2:[4],c16u2a4:[1],c16x9:[4],c16u4a3:[1000],c16x17:[6],c16u4a1:[4],c16u4a4:[6],c16x3:'A',
 c17u1a4:[2],c17x8:[2],c17u4a2:[5],c17u2a2:[1],c17x9:[1],c17u4a3:[6],c17x17:[4],c17u4a1:[4],c17x3:'A',
 c18u1a4:[0],c18x8:[0],c18u4a2:[5],c18u2a3:[1,2],c18x9:[1],c18u4a3:[6,2],c18x17:[4],c18u4a1:[4],c18x3:'A'
};

/* ---------- Wortstellung: weitere richtige Lösungen (Satznummer ab 0) ---------- */
window.ORDALT={
 c1u4a3:{0:["Das Museum ist geschlossen, wir gehen deshalb spazieren."],1:["Es regnet stark, wir machen trotzdem die Schifffahrt."],2:["Der Zug fällt aus, wir nehmen also den Bus."],3:["Die Burg liegt sehr hoch, der Weg ist daher anstrengend."]},
 c1u3a1:{1:["Ich möchte wissen, ob heute das Museum geöffnet hat."]},
 c2u3a1:{0:["Ich würde an deiner Stelle zum Arzt gehen."]},
 c3u5a2:{0:["Es geht in dem Text um die Berliner Mauer.","Um die Berliner Mauer geht es in dem Text."],2:["Man erfährt am Ende, wie die Mauer fiel."]},
 c3u3a2:{1:["Er wurde ein Prinz, als die Prinzessin den Frosch küsste."],2:["Sie fanden ein kleines Haus, nachdem sie lange gewandert waren."]},
 c5u3a1:{0:["Mit zwei Sprachen bin ich aufgewachsen."],1:["Für Dialekte interessiere ich mich sehr."]},
 c6u3a1:{0:["Über die Lieferung möchte ich mich beschweren."],2:["Mein Geld hätte ich gern zurück."],3:["Leider funktioniert das Gerät nicht richtig."]},
 c6u5a1:{0:["Du vergleichst am besten zuerst die Preise.","Zuerst vergleichst du am besten die Preise.","Am besten vergleichst du die Preise zuerst."],1:["Das Gerät würde ich sofort zurückschicken.","Ich würde sofort das Gerät zurückschicken."],2:["Die Quittung solltest du unbedingt aufheben.","Du solltest die Quittung unbedingt aufheben."],3:["Diesen Laden kann ich dir wirklich empfehlen.","Ich kann dir wirklich diesen Laden empfehlen."]},
 c7u3a1:{0:["Ich bin überzeugt, dass uns Roboter helfen werden."],3:["Vieles wird in zehn Jahren anders sein."]},
 c10u3a1:{0:["Wir verbringen meiner Meinung nach zu viel Zeit online."],2:["Zwar ist das Gerät teuer, aber sehr zuverlässig."],3:["Er hat weder einen Fernseher noch ein Handy."]},
 c13u3a2:{0:["An meine Kindheit erinnere ich mich gern.","Gern erinnere ich mich an meine Kindheit."],2:["Ich würde öfter nach Hause fahren, wenn ich Zeit hätte."],3:["Für alles, was ich gelernt habe, bin ich dankbar."]},
 c13u4a1:{0:["Ich werde eines Tages ein Haus am Meer haben."],1:["Bestimmt werden wir uns bald wiedersehen.","Bald werden wir uns bestimmt wiedersehen.","Wir werden uns bald bestimmt wiedersehen."],3:["Ich fühle mich zu Hause, obwohl ich weit weg wohne."]},
 c15u3a2:{0:["Besonders hat mir gefallen, dass alles so klar war.","Besonders gefallen hat mir, dass alles so klar war."],3:["Ich fand Ihr Beispiel am Anfang sehr interessant.","Ihr Beispiel am Anfang fand ich sehr interessant."]},
 c16u4a1:{0:["Meiner Freundin schenke ich einen Glücksbringer.","Einen Glücksbringer schenke ich meiner Freundin."],1:["Die ganze Geschichte hat er ihr erzählt."],3:["Ich habe es ihm gestern schon gegeben.","Gestern habe ich es ihm schon gegeben.","Schon gestern habe ich es ihm gegeben."]},
 c17u3a1:{2:["Man sieht im Vordergrund eine Frau mit einem Hut.","Eine Frau mit einem Hut sieht man im Vordergrund."],3:["Von einer ungewöhnlichen Freundschaft handelt der Film."]},
 c17u4a1:{0:["Wir lesen ein Buch, statt ins Kino zu gehen."],1:["Er hat den ganzen Abend ferngesehen, anstatt zu lernen.","Den ganzen Abend hat er ferngesehen, anstatt zu lernen."],2:["Statt ins Museum zu gehen, malt sie lieber."],3:["Wir hören das Konzert im Radio, statt Karten zu kaufen."]}
};

/* ---------- Rektion: feste Präpositionen und Kasus zu Verben und Adjektiven der Wortlisten ----------
   Schlüssel = Stichwort der Wortliste; "Wort@Kapitel", wenn dasselbe Stichwort in zwei Kapiteln Verschiedenes bedeutet. */
window.REK={
 "sich erholen":"von + Dat.","empfehlen":"jdm. etw.","begeistert":"von + Dat.","sich erkundigen":"nach + Dat.","entfernt":"von + Dat.","schmecken":"+ Dat.",
 "verzichten":"auf + Akk.","sich ernähren":"von + Dat.","sich vornehmen":"sich (Dat.) etw. vornehmen","wehtun":"+ Dat.","verschreiben":"jdm. etw.","aufhören":"mit + Dat.","raten":"jdm. zu + Dat.","vorbeugen":"+ Dat.","schädlich":"für + Akk.","sich verletzen":"an + Dat.",
 "fliehen":"vor + Dat. / aus + Dat.","demonstrieren":"für / gegen + Akk.","kämpfen":"für / gegen + Akk.","sich verwandeln":"in + Akk.","sich verstecken":"vor + Dat.","befreien":"von / aus + Dat.","bekannt":"für + Akk.","belohnen":"für + Akk.","bestrafen":"für + Akk.","retten":"vor + Dat.","erzählen":"von + Dat. / über + Akk.","verbieten":"jdm. etw.",
 "einsteigen":"in + Akk.","aussteigen":"aus + Dat.","umsteigen":"in + Akk.","gelten":"für + Akk.","sich bedanken":"bei + Dat. für + Akk.","sich freuen":"auf + Akk. (Zukunft) / über + Akk.","gratulieren":"jdm. zu + Dat.","erfahren":"von + Dat.","vorstellen":"jdm. etw. / jdn.","pendeln":"zwischen + Dat.",
 "sich schämen":"für + Akk.","stolz":"auf + Akk.","sich unterscheiden":"von + Dat.","sich unterhalten":"mit + Dat. über + Akk.","sich gewöhnen":"an + Akk.","sich interessieren":"für + Akk.","sich erinnern":"an + Akk.","teilnehmen":"an + Dat.","träumen":"von + Dat.","antworten":"jdm. / auf + Akk.","typisch":"für + Akk.","ähnlich":"+ Dat.","verwechseln":"mit + Dat.","übersetzen":"aus + Dat. in + Akk.",
 "handeln":"um + Akk. (den Preis)","ausgeben":"für + Akk.","sparen":"für + Akk. / auf + Akk.","sich beschweren":"bei + Dat. über + Akk.","sich weigern":"+ zu + Infinitiv","passen":"+ Dat. / zu + Dat.","suchen":"nach + Dat.","anbieten":"jdm. etw.","erstatten":"jdm. etw.",
 "sich konzentrieren":"auf + Akk.","sich bewerben":"um + Akk. / bei + Dat.","sich verabreden":"mit + Dat.","sich verlieben":"in + Akk.","telefonieren":"mit + Dat.","sich wünschen":"sich (Dat.) etw. wünschen","überzeugt":"von + Dat.","zufrieden":"mit + Dat.","zusammenziehen":"mit + Dat.","schicken":"jdm. etw. / an + Akk.",
 "achten":"auf + Akk.","sich leisten":"sich (Dat.) etw. leisten","vergleichen":"mit + Dat.","investieren":"in + Akk.","ziehen":"nach … / in + Akk.",
 "sich ärgern":"über + Akk.","hoffen":"auf + Akk.","sich melden":"bei + Dat.","enttäuscht":"von + Dat.","verärgert":"über + Akk.","protestieren":"gegen + Akk.","beliebt":"bei + Dat.","tauschen":"gegen + Akk.","einziehen":"in + Akk.","ausziehen":"aus + Dat.","kündigen":"jdm. / etw. (den Vertrag)","versprechen":"jdm. etw.","leihen":"jdm. etw.",
 "ablenken":"von + Dat.","süchtig":"nach + Dat.","abhängig":"von + Dat.","zweifeln":"an + Dat.","zustimmen":"+ Dat.","widersprechen":"+ Dat.","überzeugen":"von + Dat.","sich äußern":"zu + Dat.","diskutieren":"über + Akk. (mit + Dat.)","glauben":"an + Akk. / jdm.","verbringen":"Zeit mit + Dat.","erklären":"jdm. etw.","zeigen":"jdm. etw.",
 "sich einschreiben":"für + Akk. / an + Dat.","sich anmelden":"für + Akk. / zu + Dat.","bitten":"jdn. um + Akk.","sich wenden an":"+ Akk.","berichten":"über + Akk. / von + Dat.","sich beziehen":"auf + Akk.","aufpassen":"auf + Akk.","mitteilen":"jdm. etw.","zusenden":"jdm. etw.","durchfallen":"in / bei + Dat.",
 "schützen":"vor + Dat.","sich engagieren":"für + Akk.","warnen":"vor + Dat.",
 "sich begeistern":"für + Akk.","sich einsetzen":"für + Akk.","sich treffen":"mit + Dat.","sich kümmern":"um + Akk.","sich sehnen":"nach + Dat.","gehören":"+ Dat. / zu + Dat.","gehorchen":"+ Dat.","dankbar":"jdm. für + Akk.","zurückdenken":"an + Akk.","gelingen":"+ Dat. (es gelingt mir)","vertraut":"mit + Dat.",
 "beauftragen":"jdn. mit + Dat.","vereinbaren":"mit + Dat.","sich spezialisieren":"auf + Akk.","sich entschuldigen":"bei + Dat. für + Akk.","reagieren":"auf + Akk.","scheitern":"an + Dat.","versichern":"jdm. etw.","vermitteln":"jdm. etw.",
 "sich eignen":"für + Akk.","zuständig":"für + Akk.","erfahren@15":"in + Dat.","sich vorbereiten":"auf + Akk.","einladen":"zu + Dat.","sich informieren":"über + Akk.","sich einarbeiten":"in + Akk.","zusammenarbeiten":"mit + Dat.","verlangen":"von + Dat.","sich vorstellen":"bei + Dat.",
 "sich streiten":"mit + Dat. über + Akk.","sich versöhnen":"mit + Dat.","sich aufregen":"über + Akk.","sich einigen":"auf + Akk. (mit + Dat.)","wütend":"auf + Akk.","zuhören":"+ Dat.","sich vertragen":"mit + Dat.","schimpfen":"über + Akk. / mit + Dat.","eifersüchtig":"auf + Akk.","verzeihen":"jdm. etw.","nachgeben":"+ Dat.","genervt":"von + Dat.","stolpern":"über + Akk.","passieren":"+ Dat. (jdm. passiert etw.)",
 "stammen":"aus + Dat.","handeln von":"+ Dat.","erkennen":"an + Dat.",
 "beitreten":"+ Dat.","sich einleben":"in + Dat.","sich anpassen":"an + Akk.","sich verständigen":"mit + Dat.","zurechtkommen":"mit + Dat.","sich verabschieden":"von + Dat.","sich entscheiden":"für / gegen + Akk.","einverstanden":"mit + Dat.","sich absprechen":"mit + Dat.","gespannt":"auf + Akk.","neugierig":"auf + Akk.","auswandern":"nach + Dat. / in + Akk.","sich integrieren":"in + Akk.","verhandeln":"mit + Dat. über + Akk.","unterstützen":"jdn. bei + Dat."
};
})();
