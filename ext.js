/* DeutschWerk B1 – Erweiterungen, die den Kurs ergänzen, ohne die Lektionen zu verändern:
   Wiederholen (Karteikasten mit festen Abständen), Lernziele mit Selbstcheck, Zusatzangaben in der Wortliste. */
(window.DWEXT=window.DWEXT||[]).push(function(DW){
'use strict';
const U=DW.ui,$=U.$,$$=U.$$,esc=U.esc,shuffle=U.shuffle;
const FQ=window.FQ||{},TF=window.TF||{},VX=window.VX||{},KO=window.KO||{},LZ=window.LZ||{};
const S=()=>DW.S(),DAY=()=>U.dayNo();
const IV=[0,1,3,7,14,30];              /* Abstand in Tagen: Fach 1 → morgen, Fach 5 → in 30 Tagen */
const spoken=w=>String(w).replace(/ \(Pl\.\)$/,'').replace(/, -.*$/,'').replace(/, /,' – ');
const lemma=w=>String(w).replace(/ \(Pl\.\)$/,'').replace(/, .*$/,'');

/* ---------- Wörter des Kurses ---------- */
const WORD={};
DW.COURSE.forEach(c=>c.vb.forEach((blk,bi)=>blk.forEach((v,i)=>{WORD['w:'+c.n+':'+(bi+1)+':'+i]={de:v[0],en:v[1],ex:typeof v[2]==='string'?v[2]:'',c,bi,i}})));
const srs=()=>{const s=S();if(!s.srs)s.srs={};return s.srs};
const add=(k,due)=>{const m=srs();if(!m[k]){m[k]=[1,due,Date.now()];return true}return false};
const dueKeys=()=>{const m=srs(),d=DAY();return Object.keys(m).filter(k=>m[k][1]<=d&&(WORD[k]||/^g:/.test(k)))};
function grade(k,ok){const m=srs(),e=m[k];if(!e)return;const box=ok?Math.min(5,e[0]+1):1;m[k]=[box,DAY()+IV[box],Date.now()];U.persist()}

/* nach jeder Bewertung: Wörter der bearbeiteten Wortübung und falsch gelöste Grammatikaufgaben vormerken */
U.AFTER.push((a,res)=>{
  let ch=false;
  if(a.vw&&a.ch.vb[a.vw[0]]){const blk=a.ch.vb[a.vw[0]],SZ=blk.length>=48?12:9;
    for(let j=a.vw[1];j<Math.min(blk.length,a.vw[1]+SZ);j++)ch=add('w:'+a.ch.n+':'+(a.vw[0]+1)+':'+j,DAY()+1)||ch}
  if(DW.skillOf(a)==='Grammatik'&&(a.k==='gap'||a.k==='sel')){let n=0;
    res.forEach((x,i)=>{if(!x.ok&&n<6&&add('g:'+a.id+':'+i,DAY()+1)){n++;ch=true}})}
  if(ch)U.persist()});

/* einzelne Aufgabe aus einer Lücken- oder Auswahlübung */
function gItem(k){
  const m=k.match(/^g:([a-z0-9]+):(\d+)$/);if(!m)return null;const a=DW.BYID[m[1]];if(!a||!a.x)return null;
  const re=/\{([^}]*)\}/g;let x,idx=0,pos=-1,len=0,opts=null;
  while((x=re.exec(a.x))){if(idx===+m[2]){pos=x.index;len=x[0].length;opts=x[1].split('|');break}idx++}
  if(pos<0)return null;
  let st=a.x.lastIndexOf('\n',pos)+1,en=a.x.indexOf('\n',pos);if(en<0)en=a.x.length;
  if(/^[✓→]/.test(a.x.slice(st,st+1)))st=a.x.lastIndexOf('\n',st-2)+1;
  const fill=s=>esc(s.replace(/\{([^}|]*)[^}]*\}/g,'$1')).replace(/\n/g,'<br>').replace(/⟦([^⟧]*)⟧/g,'<span class="cue">$1</span>');
  return {a,opts,sel:a.k==='sel',before:fill(a.x.slice(st,pos)),after:fill(a.x.slice(pos+len,en))}}

const boxCount=()=>{const n=[0,0,0,0,0,0],m=srs();Object.keys(m).forEach(k=>{n[m[k][0]]=(n[m[k][0]]||0)+1});return n};
U.TABS.push(['srs','#srs','Wiederholen',()=>{const n=dueKeys().length;return n?`<span class="bdg" title="heute fällig">${n>99?'99+':n}</span>`:''}]);
U.HOMEX.push(()=>{const n=dueKeys().length;return n?` <a class="btn ghost sm" href="#srs">Wiederholen (${n})</a>`:''});

function vSRS(){
  const due=dueKeys(),bx=boxCount(),tot=Object.keys(srs()).length;
  const opts=DW.COURSE.map(c=>c.vb.map((blk,bi)=>{const inn=blk.filter((v,i)=>srs()['w:'+c.n+':'+(bi+1)+':'+i]).length;
    return `<option value="${c.n}:${bi}"${inn>=blk.length?' disabled':''}>Kapitel ${c.n}, Lektion ${bi+1}: ${esc(c.units[bi]?c.units[bi].t:'')} (${inn} von ${blk.length})</option>`}).join('')).join('');
  U.shell('srs',U.CRUMB0.concat([['Wiederholen']]),`<h2 class="cht">Wiederholen</h2>
  <p>Was man nicht wiederholt, vergisst man. Hier kommen Wörter und Grammatikaufgaben in festen Abständen wieder – zuerst nach einem Tag, dann nach 3, 7, 14 und 30 Tagen. Was Sie wissen, wandert ein Fach weiter. Was Sie nicht wissen, beginnt wieder in Fach 1.</p>
  <div class="srsm">${[1,2,3,4,5].map(b=>`<div class="lz" style="margin:0;min-width:96px;text-align:center"><b>Fach ${b}</b><br><span style="font-size:24px">${bx[b]||0}</span><br><span class="note">${b<5?'nach '+IV[b]+(IV[b]===1?' Tag':' Tagen'):'nach 30 Tagen'}</span></div>`).join('')}</div>
  <p><b>Heute fällig: ${due.length}</b>${tot?' · insgesamt '+tot+' Karten':''}</p>
  <p><button class="btn primary" id="srsgo"${due.length?'':' disabled'}>Jetzt wiederholen</button></p>
  <hr><h3>Neue Wörter aufnehmen</h3>
  <p class="note">Wörter kommen automatisch dazu, sobald Sie eine Wortschatzübung der Lektion bearbeitet haben. Grammatikaufgaben kommen dazu, wenn Sie sie falsch gelöst haben. Sie können hier auch selbst Wörter einer Lektion aufnehmen.</p>
  <p><select id="srsl" style="max-width:100%;font:inherit;padding:6px">${opts}</select> <button class="btn ghost" id="srsadd">12 Wörter aufnehmen</button> <span class="note" id="srsmsg"></span></p>
  <div id="srsbox"></div>`);
  $('#srsgo').onclick=()=>session(dueKeys());
  $('#srsadd').onclick=()=>{const v=$('#srsl').value.split(':'),c=DW.COURSE.find(c=>c.n==v[0]),bi=+v[1];let n=0;
    c.vb[bi].forEach((w,i)=>{if(n<12&&add('w:'+c.n+':'+(bi+1)+':'+i,DAY()))n++});U.persist();
    if(n)vSRS();else $('#srsmsg').textContent='Alle Wörter dieser Lektion sind schon in der Wiederholung.'}}

function session(keys){
  const m=srs();keys=keys.slice().sort((a,b)=>m[a][1]-m[b][1]||m[a][0]-m[b][0]);
  const words=shuffle(keys.filter(k=>WORD[k]).slice(0,30)),gram=shuffle(keys.filter(k=>/^g:/.test(k)).slice(0,10));
  const q=[];while(words.length||gram.length){for(let i=0;i<3&&words.length;i++)q.push(words.shift());if(gram.length)q.push(gram.shift())}
  const box=$('#srsbox');let pos=0,good=0,bad=0;const total=q.length;
  $('#srsgo').disabled=true;
  const next=ok=>{grade(q[pos],ok);ok?good++:bad++;pos++;show()};
  function show(){
    if(pos>=q.length){box.innerHTML=`<div class="fbox"><b>Fertig für jetzt.</b> ${good} gewusst, ${bad} nicht gewusst. ${bad?'Die nicht gewussten Karten kommen morgen wieder.':''}<br><button class="btn ghost sm" id="srsback" style="margin-top:10px">Zur Übersicht</button> <a class="btn ghost sm" href="#home" style="margin-top:10px">Zum Kurs</a></div>`;$('#srsback').onclick=vSRS;
      const t=$('.tabs');if(t)$$('.tab',t).forEach(x=>{if(/#srs$/.test(x.getAttribute('href'))){const b=$('.bdg',x),n=dueKeys().length;if(b){if(n)b.textContent=n;else b.remove()}}});return}
    const k=q[pos],head=`<hr><p class="note">Karte ${pos+1} von ${total} · Fach ${m[k][0]}</p>`;
    if(WORD[k]){const w=WORD[k],key='w'+w.c.n+'_'+(w.bi+1),lem=lemma(w.de);
      const audio=`<button type="button" class="pl" data-k="${key}" data-i="${w.i}" data-say="${esc(spoken(w.de))}" aria-label="anhören">▶</button>`;
      const exm=w.ex?U.exShow(w.ex):'';
      if(m[k][0]<=2){
        box.innerHTML=head+`<div class="srsq"><b>${esc(w.de)}</b> ${audio}</div><p class="note">Kapitel ${w.c.n}, Lektion ${w.bi+1} · Was bedeutet das Wort? Überlegen Sie – und sehen Sie dann nach.</p>
        <p><button class="btn primary" id="sv">Bedeutung zeigen</button></p><div id="sr" hidden><p style="font-size:17px"><b>${esc(w.en)}</b></p>${exm?'<p>'+exm+'</p>':''}
        <p><button class="btn primary" id="sy">Gewusst</button> <button class="btn ghost" id="sn">Nicht gewusst</button></p></div><div class="note" id="sa"></div>`;
        $('#sv').onclick=()=>{$('#sr').hidden=false;$('#sv').disabled=true;$('#sy').focus()};$('#sy').onclick=()=>next(true);$('#sn').onclick=()=>next(false);$('#sv').focus()}
      else{
        const alts=[lem];if(/^sich /.test(lem))alts.push(lem.slice(5));
        box.innerHTML=head+`<div class="srsq"><span class="note">Englisch:</span> <b>${esc(w.en)}</b></div>${w.ex?'<p>'+esc(w.ex.replace(/\{[^}]*\}/g,'_____'))+'</p>':''}
        <p class="note">Wie heißt das Wort auf Deutsch? Schreiben Sie die Grundform – Nomen mit Artikel.</p>
        <div class="srsq"><input type="text" id="si" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Antwort"> <button class="btn primary" id="sc">Prüfen</button></div><div id="sr"></div><div class="note" id="sa"></div>`;
        const chk=()=>{const j=DW.judge($('#si').value,alts);$('#si').disabled=true;$('#sc').disabled=true;
          $('#sr').innerHTML=`<p style="font-size:17px">${j[0]?'✓ Richtig:':'✗ Richtig wäre:'} <b>${esc(w.de)}</b> ${audio}</p>${exm?'<p>'+exm+'</p>':''}<p><button class="btn primary" id="sw">Weiter</button></p>`;
          $('#sw').onclick=()=>next(j[0]);$('#sw').focus()};
        $('#sc').onclick=chk;$('#si').onkeydown=e=>{if(e.key==='Enter')chk()};$('#si').focus()}
      return}
    const g=gItem(k);if(!g){delete m[k];pos++;show();return}
    const field=g.sel?`<select id="si" aria-label="Auswahl"><option value=""></option>${shuffle(g.opts).map(o=>'<option>'+esc(o)+'</option>').join('')}</select>`
      :'<input type="text" id="si" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Antwort">';
    box.innerHTML=head+`<p class="note">Grammatik · Kapitel ${g.a.ch.n}: ${esc(g.a.t)}</p><div class="srsq cloze">${g.before}${field}${g.after}</div>
    <p><button class="btn primary" id="sc">Prüfen</button></p><div id="sr"></div>`;
    const chk=()=>{const v=$('#si').value,ok=g.sel?v===g.opts[0]:DW.judge(v,g.opts)[0];$('#si').disabled=true;$('#sc').disabled=true;
      $('#sr').innerHTML=`<p style="font-size:17px">${ok?'✓ Richtig:':'✗ Richtig wäre:'} <b>${esc(g.opts[0])}</b></p><p><a href="#a-${g.a.id}">Zur ganzen Übung</a></p><p><button class="btn primary" id="sw">Weiter</button></p>`;
      $('#sw').onclick=()=>next(ok);$('#sw').focus()};
    $('#sc').onclick=chk;if(!g.sel)$('#si').onkeydown=e=>{if(e.key==='Enter')chk()};$('#si').focus()}
  box.onclick=e=>{const b=e.target.closest('.pl');if(b&&b.dataset.say!=null)U.playClip(b.dataset.k||'',+b.dataset.i||0,b.dataset.say,$('#sa',box)||$('#sr',box))};
  show();try{box.scrollIntoView({block:'start'})}catch(e){}}
U.ROUTES.push([/^srs$/,vSRS]);
/* Reiter „Wiederholen“ erneut anklicken: Übersicht neu aufbauen */
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('a.tab');if(t&&t.getAttribute('href')==='#srs'&&location.hash==='#srs'){e.preventDefault();vSRS()}});

/* ---------- Lernziele mit Selbstcheck (Kapitelseite) ---------- */
const lzOf=id=>{const s=S();if(!s.lz)s.lz={};return s.lz[id]||[]};
U.CHX.push(c=>{
  const us=c.units.filter(u=>LZ[u.id]);if(!us.length)return '';
  return `<h3 class="sec">Lernziele und Selbstcheck</h3><p class="note">Lesen Sie die Ziele, bevor Sie eine Lektion beginnen. Haken Sie nach der Lektion ab, was Sie schon können – was noch fehlt, üben Sie noch einmal.</p>`+
  us.map((u,i)=>{const got=lzOf(u.id);return `<div class="lz chk" style="margin-top:8px"><b>Lektion ${c.units.indexOf(u)+1}: ${esc(u.t)}</b>${LZ[u.id].map((z,j)=>`<label><input type="checkbox" class="lzc" data-u="${u.id}" data-j="${j}"${got.includes(j)?' checked':''}><span>Ich kann ${esc(z)}.</span></label>`).join('')}</div>`}).join('')+
  `<p class="note"><b>Empfohlener Lernweg:</b> Ziele lesen → Lektion von oben nach unten bearbeiten (Wörter, Text, Grammatik, zum Schluss Schreiben und Sprechen) → Erweiterung zum Kapitel → Selbstcheck → am nächsten Tag <a href="#srs">wiederholen</a>.</p>`});
document.addEventListener('change',e=>{const x=e.target;if(!x.classList||!x.classList.contains('lzc'))return;
  const s=S();if(!s.lz)s.lz={};const set=new Set(s.lz[x.dataset.u]||[]);x.checked?set.add(+x.dataset.j):set.delete(+x.dataset.j);
  s.lz[x.dataset.u]=[...set].sort((a,b)=>a-b);if(!s.lz[x.dataset.u].length)delete s.lz[x.dataset.u];U.persist()});
U.STATX.push(()=>{const all=Object.keys(LZ).reduce((n,k)=>n+LZ[k].length,0),got=Object.keys(LZ).reduce((n,k)=>n+lzOf(k).length,0),bx=boxCount(),tot=Object.keys(srs()).length;
  return `<hr><h2 class="cht">♻ Wiederholung und Lernziele</h2><p>Karten in der Wiederholung: <b>${tot}</b>${tot?' (Fach 1–5: '+[1,2,3,4,5].map(b=>bx[b]||0).join(' · ')+')':''} · heute fällig: <b>${dueKeys().length}</b> · <a href="#srs">Wiederholen</a></p><p>Lernziele im Selbstcheck abgehakt: <b>${got} von ${all}</b></p>`});

/* ---------- Wortliste: betonte Silbe, Aussprache, Häufigkeit, Verbformen, feste Verbindungen ---------- */
U.WORDF.push((v,c,bi,i)=>{const w=v[0];if(bi==null)return esc(w);const t=(TF['w'+c.n+'_'+(bi+1)]||[])[i];
  return t?esc(w.slice(0,t[0]))+'<span class="acc">'+esc(w.slice(t[0],t[0]+t[1]))+'</span>'+esc(w.slice(t[0]+t[1])):esc(w)});
const FQL={3:['B','●●●','sehr häufiges Wort'],2:['A','●●','häufiges Wort'],1:['C','●','selteneres Wort']};
U.WORDX.push((v,c,bi,i)=>{if(bi==null)return '';const key='w'+c.n+'_'+(bi+1),f=FQL[(FQ[key]||'')[i]],vx=VX[v[0]];
  return ` <button type="button" class="pl" data-key="${key}" data-clip="${i}" data-say="${esc(spoken(v[0]))}" aria-label="${esc(lemma(v[0]))} anhören">▶</button>`+
    (f?`<span class="lvl ${f[0]}" title="${f[2]}">${f[1]}</span>`:'')+(vx?`<span class="wx">${esc(vx)}</span>`:'')});
U.VGX.push((c,top)=>{
  if(top)return `<p class="note">In der Liste: <span class="acc">unterstrichen</span> = betonte Silbe · ▶ = anhören · <span class="lvl B">●●●</span> sehr häufig, <span class="lvl A">●●</span> häufig, <span class="lvl C">●</span> seltener · bei Verben: Präteritum und Perfekt (bei Vokalwechsel auch die 3. Person Präsens) · klein gedruckt: Präposition und Kasus.</p>`;
  const k=KO[c.n];if(!k)return '';const ex=(c.plus.find(g=>g.key==='w')||{acts:[]}).acts[0];
  return `<h4>Feste Verbindungen</h4><p class="note">Diese Wörter stehen oft zusammen. Lernen Sie sie als Paar.${ex?` <a href="#a-${ex.id}">Zur Übung</a>`:''}</p><table class="vt"><tr>${[0,1,2].map(col=>'<td style="vertical-align:top;border:0;padding-left:0">'+k.filter((x,j)=>j%3===col).map(x=>esc(x[0])+' <b>'+esc(x[1])+'</b>').join('<br>')+'</td>').join('')}</tr></table>`});

/* ---------- Erste Schritte: Hinweise zu den Ergänzungen ---------- */
U.ESX.push(()=>`<h3>Erweiterung, Wiederholen, Lernziele</h3>
<p><b>Erweiterung:</b> Zu jedem Kapitel gibt es zusätzliche Übungen – Grammatik plus (Fehler korrigieren, Umformen, weitere Themen), längere Lese- und Hörtexte mit Prüfungsaufgaben, feste Wortverbindungen und eine Einheit zur Aussprache. Sie finden sie auf der Kapitelseite unter „Erweiterung“. Diese Übungen zählen nicht zum Kursfortschritt.</p>
<p><b>Wiederholen:</b> Im Reiter „Wiederholen“ kommen Wörter und falsch gelöste Grammatikaufgaben in festen Abständen wieder. Die Zahl im Reiter zeigt, wie viele Karten heute fällig sind. Zehn Minuten am Tag genügen.</p>
<p><b>Lernziele:</b> Auf jeder Kapitelseite stehen die Ziele der Lektionen („Ich kann …“). Haken Sie nach der Lektion ab, was Sie schon können.</p>
<p><b>Hörtexte:</b> Alle Hörtexte, Diktate, Beispielantworten zum Sprechen und die Wörter der Wortliste liegen als Tondateien vor. Sie wurden mit einer Computerstimme erzeugt. Fehlt eine Datei, verwendet der Kurs die deutsche Stimme Ihres Geräts. Für feine Unterschiede zwischen einzelnen Lauten (zum Beispiel ü und u, ö und o) hören Sie zusätzlich Aufnahmen von Sprecherinnen und Sprechern, zum Beispiel in einem Online-Wörterbuch mit Tonaufnahmen.</p>`);
});
