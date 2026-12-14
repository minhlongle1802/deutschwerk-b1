(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const clean=s=>String(s).normalize('NFC').trim().replace(/\s+/g,' ').replace(/[.!?,;:]+$/,'');
const norm=s=>clean(s).toLowerCase();
const tl=s=>s.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
const para=t=>String(t).split('\n').map(p=>'<p>'+p+'</p>').join('');
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');
const wcount=s=>(String(s).trim().match(/\S+/g)||[]).length;
const PASS=.6;

/* ---------- Kurs aufbauen: 18 Kapitel × 3 Lektionen, dazu die Erweiterung je Kapitel ---------- */
COURSE.sort((a,b)=>a.n-b.n);
const VOC=window.VOC||{},IMG=window.IMG||{},XACT=window.XACT||[],XTRA=window.XTRA||[],PLUS=window.PLUS||[],AUD=window.AUD||{},GH=window.GH||{},ORDALT=window.ORDALT||{},REK=window.REK||{},EXP=window.EXP||{},LZ=window.LZ||{},VX=window.VX||{},KO=window.KO||{},TF=window.TF||{};
const NOUN=/^(der|die|das) ([A-ZÄÖÜ][^,(]*?)(, .*)?$/;
const PREPS='an|auf|aus|bei|für|gegen|in|mit|nach|über|um|von|vor|zu';
const wkey=w=>String(w).replace(/^(der|die|das) /,'').replace(/ \(Pl\.\)$/,'').replace(/^(.*) \(sich\)$/,'sich $1').replace(/ \/ .*$/,'').replace(/, .*$/,'').replace(/ \([^)]*\)$/,'').replace(new RegExp(' ('+PREPS+')$'),'').replace(/ sein$/,'').replace(/^sich etwas /,'sich ').toLowerCase();
const exShow=s=>esc(s).replace(/\{([^}|]*)[^}]*\}/g,'<b>$1</b>');
function vocabActs(n,b,block){
  const W={m:[],s:[],art:null},pre='c'+n+'w'+(b+1);
  const SZ=block.length>=48?12:9;
  for(let k=0;k*SZ<block.length;k++){const set=block.slice(k*SZ,k*SZ+SZ);
    W.m.push({id:pre+'m'+(k+1),k:'match',t:'Wörter '+(k+1)+': zuordnen',s:'Wortschatz',q:'Was bedeutet das Wort? Ziehen Sie die englische Bedeutung zum deutschen Wort.',i:set.map(v=>[v[0],v[1]]),vw:[b,k*SZ]});
    if(k===1)W.s.push({id:pre+'s'+(k+1),k:'drag',nt:1,raw:1,hl:1,t:'Wörter '+(k+1)+': hören und einsetzen',s:'Hören',q:'Hören Sie die Sätze. Welches Wort hören Sie in welchem Satz? Ziehen Sie die Wörter in die Lücken.',au:set.map(v=>v[2].replace(/\{([^}|]*)[^}]*\}/g,'$1')),x:set.map((v,i)=>(i+1)+'. '+v[2].replace(/\{([^}|]*)[^}]*\}/g,'{$1}')).join('\n'),vw:[b,k*SZ]});
    else W.s.push({id:pre+'s'+(k+1),k:'gap',ph:1,t:'Wörter '+(k+1)+': im Satz',s:'Wortschatz',q:'Ergänzen Sie das passende Wort in der richtigen Form. Die englische Bedeutung und der erste Buchstabe helfen Ihnen.',x:set.map((v,i)=>(i+1)+'. '+v[2]+' ⟦'+v[1]+'⟧').join('\n'),vw:[b,k*SZ]})}
  const nouns=block.map(v=>/\(Pl\.\)/.test(v[0])?null:v[0].match(NOUN)).filter(Boolean),pick=[],cnt={der:0,die:0,das:0};
  nouns.forEach(m=>{if(cnt[m[1]]<4){cnt[m[1]]++;pick.push(m)}});
  nouns.forEach(m=>{if(pick.length<12&&!pick.includes(m))pick.push(m)});
  const arts=['der','die','das'].filter(x=>pick.some(m=>m[1]===x));
  if(pick.length>=6&&arts.length>=2)W.art={id:pre+'a',k:'cat',t:'der, die oder das?',s:'Wortschatz',q:'Welcher Artikel passt? Ordnen Sie die Nomen zu.',c:arts,i:pick.map(m=>[m[2],arts.indexOf(m[1])])};
  return W;
}
const PGRP={g:'Grammatik plus',t:'Lesen und Hören plus',w:'Wortschatz plus',s:'Schreiben und Sprechen plus',a:'Aussprache'},PORD='gtwsa';
COURSE.forEach(c=>{
  const n=c.n,L=c.units.slice(0,3);let test=null;
  /* Kennungen der Aktivitäten aus Version 1 bleiben erhalten, damit gespeicherte Lernstände weiter gelten */
  L.forEach((u,ui)=>{const ti=u.acts.findIndex(a=>/^Kapiteltest/.test(a.t));if(ti>=0)test=u.acts.splice(ti,1)[0];u.acts.forEach((a,ai)=>a.id='c'+n+'u'+(ui+1)+'a'+(ai+1))});
  const xu=[];XTRA.forEach(([m,o])=>{if(m!==n)return;(o.g||[]).forEach(g=>c.g.push(g));(o.units||[]).forEach(u=>xu.push(u))});
  const extras=[],fin=[];xu.forEach((u,k)=>u.acts.forEach((a,j)=>{a.id='c'+n+'u'+(4+k)+'a'+(j+1);(/^Abschlusstest/.test(a.t)?fin:extras).push(a)}));
  if(test)test.id='c'+n+'u'+(5+xu.length)+'a1';
  const perL=[[],[],[]];extras.forEach((a,j)=>perL[[2,0,1][j%3]].push(a));
  const xa=[[],[],[]];XACT.filter(x=>x[0]===n).forEach((x,k)=>{x[2].id='c'+n+'x'+(k+1);xa[Math.min(2,Math.max(0,x[1]-1))].push(x[2])});
  c.vb=VOC[n]||[];
  const have={};c.vb.forEach(b=>b.forEach(v=>have[wkey(v[0])]=1));c.vx=(c.v||[]).filter(v=>!have[wkey(v[0])]);c.vx.forEach(v=>have[wkey(v[0])]=1);
  /* Bildwörter der ersten Aktivität: mit Bedeutung in der Wortliste, wenn sie dort noch nicht stehen */
  c.vi=IMG[n]&&IMG[n].g?IMG[n].i.map((e,j)=>[e[1],IMG[n].g[j]||'',e[0]]).filter(v=>v[1]&&!have[wkey(v[0])]):[];
  c.words=c.vb.reduce((s,b)=>s+b.length,0)+c.vx.length+c.vi.length;
  const mix=(P,Q)=>{const o=[];let i=0,j=0;while(i<P.length||j<Q.length){if(j>=Q.length||(i<P.length&&i*Q.length<=j*P.length))o.push(P[i++]);else o.push(Q[j++])}return o};
  /* Reihenfolge in der Lektion: Wortschatz und Inhalte wechseln sich ab; Texte (Hören/Lesen) und Übungen im Wechsel, Schreiben und Sprechen am Ende */
  L.forEach((u,b)=>{
    const W=c.vb[b]?vocabActs(n,b,c.vb[b]):{m:[],s:[],art:null},Wq=[];
    W.m.forEach((m,i)=>{Wq.push(m);if(W.s[i])Wq.push(W.s[i])});if(W.art)Wq.push(W.art);
    const all=u.acts.concat(xa[b],perL[b]),isIn=a=>!!(a.au||a.r),isOut=a=>a.k==='write'||a.k==='speak',late=a=>a.t==='Grammatik kompakt';
    const prac=all.filter(a=>!isIn(a)&&!isOut(a));
    const Cq=mix(all.filter(a=>isIn(a)&&!isOut(a)),prac.filter(a=>!late(a)).concat(prac.filter(late))).concat(all.filter(a=>a.k==='write'),all.filter(a=>a.k==='speak'));
    const out=(b===0&&IMG[n]?[{id:'c'+n+'i1',k:'imatch',t:IMG[n].t,i:IMG[n].i,g:IMG[n].g}]:[]).concat(mix(Wq,Cq));
    if(b===2){if(test)out.push(test);fin.forEach(a=>out.push(a))}
    u.acts=out;
  });
  c.units=L;
  /* Erweiterung: eigene Gruppen je Kapitel; Kennungen nach Reihenfolge in plus.js (nur anhängen!) */
  c.plus=[];const pc={};
  PLUS.forEach(x=>{if(x[0]!==n)return;const k=x[1];pc[k]=(pc[k]||0)+1;x[2].id='c'+n+'p'+k+pc[k];let g=c.plus.find(y=>y.key===k);if(!g){g={key:k,t:PGRP[k]||'Erweiterung',acts:[]};c.plus.push(g)}g.acts.push(x[2])});
  c.plus.sort((a,b)=>PORD.indexOf(a.key)-PORD.indexOf(b.key));
  c.plusAll=c.plus.flatMap(g=>g.acts);
});
const ACTS=[],BYID={},PACTS=[];
COURSE.forEach(c=>{c.units.forEach((u,ui)=>{u.id='c'+c.n+'u'+(ui+1);u.ch=c;u.acts.forEach(a=>{a.ch=c;a.unit=u;ACTS.push(a);BYID[a.id]=a})});
  c.plus.forEach(g=>g.acts.forEach(a=>{a.ch=c;a.plus=g;PACTS.push(a);BYID[a.id]=a}))});
const SKILL={mcx:'Hören',rf:'Lesen',mc:'Test',gap:'Grammatik',sel:'Grammatik',drag:'Wortschatz',cat:'Wortschatz',match:'Wortschatz',imatch:'Wortschatz',order:'Redemittel',write:'Schreiben',speak:'Sprechen',dik:'Hören',info:'Information',echo:'Aussprache'};
const INSTR={mcx:'Richtig oder falsch? Kreuzen Sie bei jeder Aussage an.',rf:'Richtig oder falsch? Kreuzen Sie an.',mc:'Was ist richtig? Wählen Sie aus.',gap:'Ergänzen Sie.',sel:'Was passt? Wählen Sie aus.',drag:'Ziehen Sie die Wörter in die Lücken.',cat:'Ordnen Sie zu.',match:'Was passt zusammen? Ordnen Sie zu.',imatch:'Was sehen Sie? Ziehen Sie die Wörter zu den Bildern.',order:'Bringen Sie die Wörter in die richtige Reihenfolge.',write:'Schreiben Sie einen Text.',speak:'Sprechen Sie.',dik:'Hören Sie und ergänzen Sie die fehlenden Wörter.',info:'',echo:'Hören Sie und sprechen Sie nach.'};
const SELF={write:1,speak:1,echo:1};
const skillOf=a=>a.s||(a.au&&a.k!=='mcx'?'Hören':SKILL[a.k]);
const audioOf=a=>a.k==='dik'?a.x.split('\n').map(l=>l.replace(/^\d+\.\s*/,'').replace(/\{([^}|]*)[^}]*\}/g,'$1')):a.au;
const target=a=>{const m=(a.p||'').match(/ca\.\s*(\d+)\s*Wörter/);return m?+m[1]:70};

/* ---------- Lernstand: im Browser, zusätzlich im Konto (falls verfügbar) ---------- */
const KEY='dw_b1_v2';
const blank=()=>({a:{},bm:{},time:{},rs:0,bmT:0,srs:{},lz:{},set:{},mv:4});
let S=blank();
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.a&&typeof x.a==='object'){const mv=x.mv||0;S=Object.assign(blank(),x);S.mv=mv;S.bm=S.bm||{};S.time=S.time||{};S.srs=S.srs||{};S.lz=S.lz||{};S.set=S.set||{};
  Object.keys(S.a).forEach(id=>{const r=S.a[id];if(!r||typeof r!=='object'){delete S.a[id];return}if(!Array.isArray(r.att))r.att=[];r.best=+r.best||0})}}catch(e){}
const saveLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
/* Version 4: Schreib- und Sprechaufgaben zählen nur noch mit Selbstkontrolle – alte automatische 100 % entfallen */
function migrate(){if(S.mv===4)return;Object.keys(S.a).forEach(id=>{const a=BYID[id],r=S.a[id];if(a&&SELF[a.k]){r.best=0;r.att.forEach(t=>{t.s=0})}});S.mv=4;saveLocal()}
migrate();
const rec=id=>S.a[id]||(S.a[id]={att:[],best:0,n:0});
const tries=id=>{const r=S.a[id];return r?Math.max(r.n||0,r.att.length):0};
const bestOf=id=>{const r=S.a[id];return r?r.best||0:0};
const isDone=id=>bestOf(id)>=PASS;
const firstOf=id=>{const r=S.a[id];if(!r)return 0;return r.f!=null?r.f:r.best||0};
const chActs=c=>c.units.flatMap(u=>u.acts);
const chStat=c=>{const ids=chActs(c).map(a=>a.id);const d=ids.filter(isDone).length,t=ids.filter(id=>tries(id)>0).length;return {d,n:ids.length,st:t===0?'ns':d===ids.length?'done':'prog'}};
const pct=()=>{const d=ACTS.filter(a=>isDone(a.id)).length;return d?Math.max(1,Math.round(100*d/ACTS.length)):0};
const starsOf=r=>r>=.9?3:r>=PASS?2:r>0?1:0;
const starStr=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const today=()=>new Date().toISOString().slice(0,10);
const dayNo=()=>Math.floor(Date.now()/864e5);
setInterval(()=>{if(document.visibilityState==='visible'){S.time[today()]=(S.time[today()]||0)+15;saveLocal()}},15000);

const pc=x=>Math.round(x*1000)/1000;
const IDRE=/^[a-z0-9]{3,16}$/,SKRE=/^[a-z0-9_.:-]{2,40}$/;
function toCloud(){
  const a={},f={};Object.keys(S.a).sort().forEach(id=>{const n=tries(id);if(!n)return;const r=S.a[id],row=[pc(r.best),n];r.att.slice(-3).forEach(t=>row.push(t.d,pc(t.s)));a[id]=row;if(r.f!=null)f[id]=pc(r.f)});
  const time={};Object.keys(S.time).sort().slice(-400).forEach(k=>time[k]=S.time[k]);
  return {v:2,mv:4,u:Date.now(),rs:S.rs||0,bmT:S.bmT||0,a,f,srs:S.srs||{},lz:S.lz||{},set:S.set||{},bm:Object.keys(S.bm).filter(k=>S.bm[k]).sort(),time};
}
function fromCloud(d){
  if(!d||typeof d!=='object'||!d.a||typeof d.a!=='object')return null;
  const o={rs:+d.rs||0,bmT:+d.bmT||0,a:{},bm:{},time:{},srs:{},lz:{},set:{}};const old=d.mv!==4;
  Object.keys(d.a).forEach(id=>{const row=d.a[id];if(!IDRE.test(id)||!Array.isArray(row))return;const att=[];const self=old&&BYID[id]&&SELF[BYID[id].k];
    for(let i=2;i+1<row.length;i+=2){const dd=+row[i],s=+row[i+1];if(dd>0&&s>=0&&s<=1)att.push({d:dd,s:self?0:s})}
    const n=Math.max(att.length,Math.floor(+row[1]||0));if(n>0){o.a[id]={att,best:self?0:Math.min(1,Math.max(0,+row[0]||0)),n};const f=d.f&&d.f[id];if(typeof f==='number'&&f>=0&&f<=1)o.a[id].f=f}});
  if(Array.isArray(d.bm))d.bm.forEach(id=>{if(typeof id==='string'&&IDRE.test(id))o.bm[id]=true});
  if(d.time&&typeof d.time==='object')Object.keys(d.time).forEach(k=>{if(/^\d{4}-\d\d-\d\d$/.test(k)&&+d.time[k]>0)o.time[k]=+d.time[k]});
  if(d.srs&&typeof d.srs==='object')Object.keys(d.srs).forEach(k=>{const e=d.srs[k];if(SKRE.test(k)&&Array.isArray(e)&&e.length>=3&&e.every(x=>typeof x==='number'))o.srs[k]=e.slice(0,4)});
  if(d.lz&&typeof d.lz==='object')Object.keys(d.lz).forEach(k=>{const e=d.lz[k];if(IDRE.test(k)&&Array.isArray(e)&&e.every(x=>typeof x==='number'))o.lz[k]=e.slice(0,12)});
  if(d.set&&typeof d.set==='object')['cap'].forEach(k=>{if(d.set[k]===1||d.set[k]===0)o.set[k]=d.set[k]});
  return o;
}
const sig=st=>JSON.stringify([st.rs||0,st.bmT||0,Object.keys(st.bm||{}).filter(k=>st.bm[k]).sort(),Object.keys(st.a).sort().map(id=>{const r=st.a[id];return [id,pc(r.best),Math.max(r.n||0,r.att.length),r.att.slice(-3).map(t=>[t.d,pc(t.s)])]}).filter(x=>x[2]>0),Object.keys(st.srs||{}).sort().map(k=>[k].concat(st.srs[k])),st.lz||{},st.set||{}]);
function mergeIn(R){
  let ch=false;
  if(R.rs>(S.rs||0)){ /* auf einem anderen Gerät zurückgesetzt */
    Object.keys(S.a).forEach(id=>{const r=S.a[id],att=r.att.filter(t=>t.d>=R.rs);if(att.length){r.att=att;r.n=att.length;r.best=Math.max(...att.filter(t=>!t.v).map(t=>t.s),0)}else delete S.a[id]});
    S.time={};S.srs={};S.lz={};S.rs=R.rs;ch=true}
  const rs=S.rs||0,old=R.rs<rs;
  Object.keys(R.a).forEach(id=>{const q=R.a[id];let att=q.att,best=q.best,n=q.n;
    if(old){att=att.filter(t=>t.d>=rs);if(!att.length)return;best=Math.max(...att.map(t=>t.s));n=att.length}
    const l=S.a[id];if(!l){S.a[id]={att:att.slice(),best,n};if(q.f!=null)S.a[id].f=q.f;ch=true;return}
    const seen={};l.att.forEach(t=>seen[t.d]=1);let add=false;att.forEach(t=>{if(!seen[t.d]){l.att.push(t);add=true}});
    if(add){l.att.sort((x,y)=>x.d-y.d);if(l.att.length>20)l.att=l.att.slice(-20);ch=true}
    const ln=Math.max(l.n||0,l.att.length);if(n>ln)ch=true;l.n=Math.max(n,ln);
    if(best>l.best){l.best=best;ch=true}
    if(l.f==null&&q.f!=null){l.f=q.f;ch=true}});
  if(R.bmT>(S.bmT||0)){S.bm=Object.assign({},R.bm);S.bmT=R.bmT;ch=true}
  else if(R.bmT===(S.bmT||0))Object.keys(R.bm).forEach(k=>{if(!S.bm[k]){S.bm[k]=true;ch=true}});
  if(!old){Object.keys(R.time).forEach(k=>{if(R.time[k]>(S.time[k]||0)){S.time[k]=R.time[k];ch=true}});
    /* Wiederholung: der zuletzt bearbeitete Eintrag gilt (Feld 2 = Zeitpunkt) */
    Object.keys(R.srs||{}).forEach(k=>{const e=R.srs[k],l=S.srs[k];if(!l||e[2]>l[2]){S.srs[k]=e;ch=true}});
    Object.keys(R.lz||{}).forEach(k=>{if(!S.lz[k]){S.lz[k]=R.lz[k];ch=true}});
    if(R.set&&R.set.cap!=null&&S.set.cap==null){S.set.cap=R.set.cap;ch=true}}
  return ch;
}
const CL={ref:null,ok:false,ro:false,busy:false,again:false,retry:false,tm:0,st:'off'};
const SYNC={off:'Lernstand: in diesem Browser gespeichert',wait:'Lernstand: Verbindung zum Konto …',ok:'Lernstand: im Konto gesichert ✓',ro:'Lernstand: nur in diesem Browser gespeichert',err:'Lernstand: Konto gerade nicht erreichbar – in diesem Browser gespeichert'};
function setSync(s){CL.st=s;const el=$('#sync');if(el)el.textContent=SYNC[s]}
function cloudPush(){if(!CL.ref||!CL.ok||CL.ro)return;clearTimeout(CL.tm);CL.tm=setTimeout(doPush,2500)}
async function doPush(){
  if(CL.busy){CL.again=true;return}
  CL.busy=true;
  try{await CL.ref.set(toCloud());CL.retry=false;setSync('ok')}
  catch(e){const code=e&&e.code;
    if(code==='unavailable'&&!CL.retry){CL.retry=true;CL.again=true}
    else if(code==='unavailable'||code==='resource_exhausted'||code==='quota_exceeded')setSync('err');
    else{CL.ro=true;setSync('ro')}}
  CL.busy=false;
  if(CL.again&&!CL.ro){CL.again=false;clearTimeout(CL.tm);CL.tm=setTimeout(doPush,3000+Math.random()*2000)}
}
const persist=()=>{saveLocal();cloudPush()};
(async()=>{try{
  if(!(window.claude&&typeof window.claude.use==='function'))return;
  const both=await Promise.all([window.claude.use('db'),window.claude.use('user')]);const db=both[0],user=both[1];
  if(!db||!user)return;
  const id=await user.id();if(!id)return;
  CL.ref=db.doc('data/users/'+id+'/progress');setSync('wait');
  const tmo=setTimeout(()=>{if(!CL.ok)setSync('err')},10000);
  CL.ref.onSnapshot(snap=>{
    let R=null;if(snap&&snap.exists){try{R=fromCloud(snap.data())}catch(e){R=null}}
    if(R&&mergeIn(R)){saveLocal();refresh()}
    if(snap&&snap.metadata&&snap.metadata.fromCache===false){clearTimeout(tmo);const first=!CL.ok;CL.ok=true;if(!CL.ro)setSync('ok');
      /* einmalig: Lernstand, der bisher nur in diesem Browser lag, ins Konto übertragen */
      if(first&&sig(S)!==sig(R||blank()))cloudPush()}
  },()=>{clearTimeout(tmo);CL.ok=false;setSync('err')});
}catch(e){}})();

const UI={openCh:{},openUn:{}};
const STXT={done:'Kapitel abgeschlossen',prog:'Kapitel in Bearbeitung',ns:'Kapitel nicht begonnen'};
const SICO={done:'✓',prog:'◌',ns:'●'};
const hue=n=>(n*47+150)%360;
const pic=(c,cls)=>`<div class="${cls}" style="background:linear-gradient(135deg,hsl(${hue(c.n)},55%,78%),hsl(${hue(c.n)+40},60%,62%))">${c.icon||'📘'}</div>`;

/* ---------- Audio: Hördatei (falls vorhanden), Claude-Stimme oder deutsche Sprachausgabe des Browsers ---------- */
const VOICES=['airy','rounded','glassy','buttery'];
const NOSPK=/^(Erstens|Zweitens|Drittens|Viertens|Und viertens|Mein Fazit|Mein Vorschlag|Thema|Interessant ist|Mein Tipp|Positiv|Antwort der Pension|Unser Konzept heißt)$|(^| )[a-zäöü]/;
const NOVOICE='<b>Auf diesem Gerät ist keine deutsche Stimme installiert.</b>Der Text wird deshalb nicht vorgelesen – eine fremdsprachige Stimme würde Deutsch falsch aussprechen. Öffnen Sie die Seite in Chrome, Edge oder Safari oder fügen Sie in den Systemeinstellungen die Sprache „Deutsch“ mit Sprachausgabe hinzu.';
const NOTTS='<b>Die Sprachausgabe ist in diesem Browser gerade nicht verfügbar.</b>';
let CT=null,PL=null,CLIP=null;
try{if(window.claude&&typeof window.claude.use==='function'){window.claude.use('tts').then(t=>{if(!t)return;CT=t;
  try{CT.onLine(l=>{if(PL&&PL.mode==='ct'&&PL.playing){PL.started=true;if(l&&l.id!=null)PL.idx=+l.id;PL.ui()}})}catch(e){}
  try{CT.onState(s=>{if(PL&&PL.mode==='ct'&&s&&s.state==='idle'&&s.reason&&s.reason!=='completed'){PL.halt()}})}catch(e){}
}).catch(()=>{})}}catch(e){}
function stopAudio(){if(PL){PL.token=0;PL.halt()}try{CLIP&&CLIP.pause()}catch(e){}try{CT&&CT.stop()}catch(e){}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
const vrank=v=>(/natural|neural|online|premium|enhanced|siri/i.test(v.name)?4:0)+(/google/i.test(v.name)?3:0)+(/^de[-_]DE/i.test(v.lang)?1:0)+(v.localService?0:1);
/* deutsche Stimmen des Browsers; null = keine Sprachausgabe, [] = keine deutsche Stimme */
function deVoices(){return new Promise(res=>{
  if(!('speechSynthesis' in window)||!window.SpeechSynthesisUtterance)return res(null);
  const pick=()=>(speechSynthesis.getVoices()||[]).filter(v=>/^de([-_]|$)/i.test(v.lang)).sort((a,b)=>vrank(b)-vrank(a));
  const v=pick();if(v.length)return res(v);let done=false;const fin=()=>{if(done)return;done=true;res(pick())};
  try{speechSynthesis.addEventListener('voiceschanged',fin,{once:true})}catch(e){}setTimeout(fin,1500)})}
async function sayText(txt,noteEl){stopAudio();
  if(CT){try{CT.speak(String(txt).slice(0,1900),{language:'de'}).catch(()=>{})}catch(e){}return true}
  const vs=await deVoices();
  if(!vs||!vs.length){if(noteEl){noteEl.classList.add('avoice');noteEl.innerHTML=vs?NOVOICE:NOTTS}return false}
  const u=new SpeechSynthesisUtterance(txt);u.lang='de-DE';u.voice=vs[0];u.rate=.95;speechSynthesis.speak(u);return true}
/* einzelner Ausschnitt aus einer Hördatei (z. B. ein Wort der Wortliste); sonst Sprachausgabe */
function playClip(key,i,text,noteEl){const m=AUD[key];
  if(!m||CT)return sayText(text,noteEl);
  stopAudio();if(!CLIP)CLIP=new Audio();
  if(CLIP.dataset.k!==key){CLIP.src='audio/'+m[0];CLIP.dataset.k=key}
  const st=m[2][i]||0,en=m[2][i+1]!=null?m[2][i+1]:m[1];
  const go=()=>{try{CLIP.currentTime=st}catch(e){}CLIP.play().catch(()=>sayText(text,noteEl))};
  CLIP.ontimeupdate=()=>{if(CLIP.currentTime>=en-.04)CLIP.pause()};
  CLIP.onerror=()=>{CLIP.dataset.k='';sayText(text,noteEl)};
  if(CLIP.readyState>=1)go();else{CLIP.onloadedmetadata=go;CLIP.load()}}
function playerHTML(nt){
  return `<div class="ap"><button type="button" class="pp" title="Abspielen" aria-label="Abspielen oder anhalten">▶</button><span class="tm">00:00</span><div class="bar" title="Position"><i></i></div><span class="spd"><select title="Geschwindigkeit" aria-label="Geschwindigkeit"><option value="0.8">0,8×</option><option value="1" selected>1×</option><option value="1.15">1,15×</option></select></span><button type="button" class="mu" title="Ton" aria-label="Ton an oder aus">🔊</button><input type="range" min="0" max="1" step="0.1" value="1" class="vol" title="Lautstärke" aria-label="Lautstärke"></div><div class="anote" role="status"></div>${nt?'':'<div id="trbox"></div>'}`;
}
function bindPlayer(root,a,lines,raw,noTone){
  const el=$('.ap',root);if(!el)return null;
  const turns=lines.map(l=>{const m=raw?null:l.match(/^([A-ZÄÖÜ][A-Za-zäöüßÄÖÜ. ]{0,22}):\s+(.*)$/);return m&&!NOSPK.test(m[1])?{sp:m[1],txt:m[2]}:{sp:'',txt:l}});
  const speakers=[...new Set(turns.map(t=>t.sp))];
  const meta=AUD[a.id],note=$('.anote',root);
  let au=null;
  const P={el,idx:0,playing:false,paused:false,mode:null,timer:null,sec:0,token:0,started:false,stopAt:null,
    ui(){$('.pp',el).textContent=P.playing&&!P.paused?'❚❚':'▶';
      const w=au&&au.duration?100*au.currentTime/au.duration:100*P.idx/turns.length;
      $('.bar i',el).style.width=Math.min(100,w)+'%';$('.tm',el).textContent=fmt(P.sec)},
    halt(){P.playing=false;P.paused=false;clearInterval(P.timer);if(au){try{au.pause()}catch(e){}}P.ui()}};
  const rate=()=>parseFloat($('.spd select',el).value)||1;
  const vol=()=>el.dataset.muted?0:parseFloat($('.vol',el).value);
  const tick=()=>{clearInterval(P.timer);P.timer=setInterval(()=>{P.sec+=.5;$('.tm',el).textContent=fmt(P.sec)},500)};
  const done=()=>{P.halt();P.idx=turns.length;P.ui()};
  const fail=html=>{P.halt();note.classList.add('avoice');note.innerHTML=html+(noTone?' <button type="button" class="pl" id="notone">Ohne Ton weiterarbeiten</button>':'');const b=$('#notone',root);if(b)b.onclick=()=>{noTone();b.remove()}};
  if(meta&&!CT){au=new Audio();au.preload='none';au.src='audio/'+meta[0];P.mode='file';
    au.addEventListener('timeupdate',()=>{P.sec=au.currentTime;if(P.stopAt!=null&&au.currentTime>=P.stopAt-.04){au.pause();P.stopAt=null}P.ui()});
    au.addEventListener('play',()=>{P.playing=true;P.paused=false;P.ui()});
    au.addEventListener('pause',()=>{P.playing=false;P.ui()});
    au.addEventListener('ended',()=>{P.playing=false;P.stopAt=null;P.ui()});
    /* Datei fehlt oder lässt sich nicht laden: auf die Sprachausgabe ausweichen */
    au.addEventListener('error',()=>{const pd=P.pending;au=null;P.mode=null;P.pending=null;if(pd)start(pd[0],pd[1])})}
  async function start(from,single){
    stopAudio();PL=P;from=Math.max(0,Math.min(turns.length-1,from||0));
    if(au){P.mode='file';P.stopAt=single&&meta[2][from+1]!=null?meta[2][from+1]:null;au.playbackRate=rate();au.volume=vol();
      const go=async()=>{P.pending=null;if(!au)return;try{au.currentTime=meta[2][from]||0}catch(e){}try{await au.play()}catch(e){if(!au||au.error){au=null;P.mode=null;start(from,single)}}};
      if(au.readyState>=1)go();else{P.pending=[from,single];au.addEventListener('loadedmetadata',go,{once:true});au.load()}
      return}
    P.idx=from;if(from===0)P.sec=0;P.playing=true;P.paused=false;P.started=false;const tk=P.token=Math.random();
    const end=single?from+1:turns.length;
    if(CT){P.mode='ct';tick();P.ui();
      const ls=turns.slice(from,end).map((t,i)=>({text:t.txt.slice(0,1900),voice:VOICES[Math.max(0,speakers.indexOf(t.sp))%4],language:'de',rate:rate(),id:String(from+i)}));
      let pr;try{pr=CT.speak(ls)}catch(e){fail(NOTTS);return}
      Promise.resolve(pr).then(()=>{if(P.token===tk)done()}).catch(()=>{if(P.token!==tk)return;if(P.started)P.halt();else fail(NOTTS)});
      return}
    const vs=await deVoices();if(P.token!==tk)return;
    if(!vs){fail(NOTTS);return}
    if(!vs.length){fail(NOVOICE);return}
    P.mode='ss';tick();P.ui();
    turns.slice(from,end).forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t.txt);u.lang='de-DE';const k=Math.max(0,speakers.indexOf(t.sp));
      u.voice=vs[k%vs.length];u.pitch=vs.length>1?1:[1,1.25,.8,1.1][k%4];u.rate=rate();u.volume=vol();
      u.onstart=()=>{if(P.token===tk){P.started=true;P.idx=from+i;P.ui()}};
      u.onend=()=>{if(P.token===tk&&from+i===end-1){if(single)P.halt();else done()}};
      speechSynthesis.speak(u)});
    setTimeout(()=>{if(P.token===tk&&P.playing&&!P.started)fail(NOTTS)},4000);
  }
  P.playTurn=i=>start(i,true);
  $('.pp',el).onclick=()=>{
    if(au){if(!au.paused){au.pause();return}if(au.currentTime>0&&!au.ended&&P.stopAt==null){stopAudio();PL=P;au.playbackRate=rate();au.volume=vol();au.play().catch(()=>{});return}
      let k=0;if(au.currentTime>0&&!au.ended)meta[2].forEach((s,j)=>{if(s<=au.currentTime+.05)k=j});start(au.ended?0:k);return}
    if(P.playing&&!P.paused){try{P.mode==='ct'?CT.pause():speechSynthesis.pause()}catch(e){}P.paused=true;clearInterval(P.timer);P.ui();return}
    if(P.playing&&P.paused){try{P.mode==='ct'?CT.resume():speechSynthesis.resume()}catch(e){}P.paused=false;tick();P.ui();return}
    start(P.idx>=turns.length?0:P.idx)};
  $('.bar',el).onclick=e=>{const r=e.currentTarget.getBoundingClientRect(),f=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
    if(au&&au.duration){P.stopAt=null;au.currentTime=f*au.duration;if(au.paused){stopAudio();PL=P;au.play().catch(()=>{})}return}
    if(au){let k=0;meta[2].forEach((s,j)=>{if(s<=f*meta[1])k=j});start(k);return}
    start(Math.floor(f*turns.length))};
  $('.mu',el).onclick=()=>{if(el.dataset.muted){delete el.dataset.muted;$('.mu',el).textContent='🔊'}else{el.dataset.muted='1';$('.mu',el).textContent='🔇'}if(au)au.volume=vol()};
  $('.vol',el).oninput=()=>{if(au)au.volume=vol()};
  $('.spd select',el).onchange=e=>{const v=parseFloat(e.target.value);if(au)au.playbackRate=v;else if(P.playing&&P.mode==='ct'){try{CT.setRate(v)}catch(x){}}};
  return P;
}

/* ---------- Aufnahme (Sprechen): bleibt im Browser, wird nicht gespeichert oder übertragen ---------- */
function recorderHTML(){return `<div class="rec"><h5>Aufnahme</h5><button type="button" class="btn ghost rb">● Aufnahme starten</button> <span class="rt note" role="status"></span><audio class="rp" controls hidden></audio><div class="note rn">Nehmen Sie sich auf und hören Sie sich danach an. Die Aufnahme bleibt auf Ihrem Gerät und wird nicht gespeichert.</div></div>`}
function bindRecorder(root,onDone){
  const b=$('.rb',root);if(!b)return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){$('.rn',root).textContent='Aufnehmen ist in diesem Browser nicht möglich. Sprechen Sie trotzdem laut und nutzen Sie danach die Selbstkontrolle.';b.disabled=true;return}
  let mr=null,chunks=[],t0=0,tm=null,stream=null;
  b.onclick=async()=>{
    if(mr&&mr.state==='recording'){mr.stop();return}
    stopAudio();
    try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){$('.rn',root).textContent='Kein Zugriff auf das Mikrofon. Erlauben Sie den Zugriff im Browser – oder sprechen Sie ohne Aufnahme.';return}
    chunks=[];try{mr=new MediaRecorder(stream)}catch(e){$('.rn',root).textContent='Aufnehmen ist in diesem Browser nicht möglich.';return}
    mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
    mr.onstop=()=>{clearInterval(tm);stream.getTracks().forEach(t=>t.stop());const p=$('.rp',root);if(p.src)URL.revokeObjectURL(p.src);p.src=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType||'audio/webm'}));p.hidden=false;
      b.textContent='● Neue Aufnahme';const sec=Math.round((Date.now()-t0)/1000);$('.rt',root).textContent='Dauer: '+fmt(sec);if(onDone)onDone(sec)};
    mr.start();t0=Date.now();b.textContent='■ Aufnahme beenden';tm=setInterval(()=>{$('.rt',root).textContent='Aufnahme läuft … '+fmt((Date.now()-t0)/1000)},500)};
}

/* ---------- Lückentexte ---------- */
function parts(text){const out=[];const re=/\{([^}]*)\}/g;let m,last=0;while((m=re.exec(text))){out.push(text.slice(last,m.index));out.push({o:m[1].split('|')});last=re.lastIndex}out.push(text.slice(last));return out}
const br=s=>esc(s).replace(/\n/g,'<br>').replace(/⟦([^⟧]*)⟧/g,'<span class="cue">$1</span>');
const inputH=(p,a)=>`<input type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" data-a="${esc(p.o.join('|'))}"${a.ph?` placeholder="${esc(p.o[0].charAt(0))}…"`:''} style="width:${Math.min(460,Math.max(64,Math.max(...p.o.map(o=>o.length))*11+26))}px"><span class="spn" hidden></span>`;
const lineBtn=i=>`<button type="button" class="pl" data-turn="${i}" aria-label="Satz ${i+1} anhören">▶ ${i+1}</button>`;
const gapHTML=a=>a.k==='dik'
  ?`<div class="cloze">${a.x.split('\n').map((ln,i)=>`<div class="hl">${lineBtn(i)}<span>${parts(ln.replace(/^\d+\.\s*/,'')).map(p=>typeof p==='string'?br(p):inputH(p,a)).join('')}</span></div>`).join('')}</div>`
  :`<div class="cloze">${parts(a.x).map(p=>typeof p==='string'?br(p):inputH(p,a)).join('')}</div>`;
const KBD=['ä','ö','ü','ß','Ä','Ö','Ü'];
const kbHTML=()=>`<div class="kb"><span class="note">Sonderzeichen:</span>${KBD.map(c=>`<button type="button" tabindex="-1" data-c="${c}">${c}</button>`).join('')}</div>`;
/* Antwort prüfen: [richtig?, Hinweis ('case' = Groß-/Kleinschreibung, 'uml' = ae/oe/ue/ss), Musterschreibung] */
function judge(val,alts){
  const v=clean(val);if(!v)return [false,'',alts[0]];
  for(const a of alts)if(v===clean(a))return [true,'',a];
  for(const a of alts)if(v.toLowerCase()===norm(a))return [!S.set.cap,'case',a];
  for(const a of alts)if(tl(v.toLowerCase())===tl(norm(a)))return [true,'uml',a];
  return [false,'',alts[0]];
}

/* ---------- Übungstypen ---------- */
const chipH=(v,txt,ex)=>`<span class="chip" tabindex="0" role="button" data-v="${esc(v)}"${ex||''}>${esc(txt==null?v:txt)}</span>`;
const slotH=(a,ex)=>`<span class="zone slot" tabindex="0"${a==null?'':` data-a="${esc(a)}"`}${ex||''}></span>`;
const rfRows=(items,hd)=>`<div class="rf"><span></span><span class="hd">${esc(hd[0])}</span><span class="hd">${esc(hd[1])}</span>${items.map((it,i)=>`<span class="st" data-t="${it[1]}" data-i="${i}">${esc(it[0])} <span class="mk"></span></span><span class="c"><input type="radio" name="r${i}" value="1" aria-label="${esc(hd[0])}"></span><span class="c"><input type="radio" name="r${i}" value="0" aria-label="${esc(hd[1])}"></span>`).join('')}</div>`;
const tokClean=t=>t.replace(/[.,!?;:]+$/,'');
const lcFirst=s=>s.charAt(0).toLowerCase()+s.slice(1);
const planH=a=>a.pts&&a.pts.length?`<details class="step"><summary>Schritt 1: Planen – Stichpunkte zu jedem Punkt</summary><p class="note">Notieren Sie zu jedem Punkt zwei oder drei Wörter. Schreiben Sie hier noch keine ganzen Sätze.</p>${a.pts.map(p=>`<label>${esc(p)}<input type="text" class="plan" autocomplete="off"></label>`).join('')}</details>`:'';
const R={
 mcx:a=>rfRows(a.i,['richtig','falsch']),
 rf:a=>rfRows(a.i,a.hd||['richtig','falsch']),
 mc:a=>a.i.map((q,i)=>`<div class="q" data-i="${i}"><b>${i+1}. ${esc(q[0])}${q[2]?` <button type="button" class="pl" data-say="${esc(q[2])}" data-clip="${i}" aria-label="Anhören">▶ anhören</button>`:''}</b>${shuffle(q[1].map((o,j)=>[o,j])).map(o=>`<label class="row"><input type="radio" name="q${i}" value="${o[1]}"><span>${esc(o[0])}</span><span class="mk"></span></label>`).join('')}</div>`).join(''),
 gap:gapHTML,dik:gapHTML,
 sel:a=>`<div class="cloze">${parts(a.x).map(p=>typeof p==='string'?br(p):`<select data-a="${esc(p.o[0])}" aria-label="Auswahl"><option value=""></option>${(a.so?p.o.slice().sort((x,y)=>x.localeCompare(y,'de')):shuffle(p.o)).map(o=>`<option>${esc(o)}</option>`).join('')}</select>`).join('')}</div>`,
 drag:a=>{const ps=parts(a.x);const words=ps.filter(p=>typeof p!=='string').map(p=>p.o[0]).concat(a.d||[]);
   const bank=`<div class="bank zone" tabindex="0" aria-label="Wörter">${shuffle(words).map(w=>chipH(w)).join('')}</div>`;
   if(a.hl)return bank+`<div class="cloze">${a.x.split('\n').map((ln,i)=>{const body=ln.replace(/^\d+\.\s*/,'');
     return `<div class="hl">${lineBtn(i)}${parts(body).filter(p=>typeof p!=='string').map(p=>slotH(p.o[0])).join(' … ')}<span class="hid" hidden>${exShow(body)}</span></div>`}).join('')}</div>`;
   return bank+`<div class="cloze">${ps.map(p=>typeof p==='string'?br(p):slotH(p.o[0])).join('')}</div>`},
 cat:a=>`<div class="bank zone" tabindex="0" aria-label="Kärtchen">${shuffle(a.i).map(it=>chipH(it[0],null,` data-c="${it[1]}"`)).join('')}</div><div class="cats">${a.c.map((c,i)=>`<div class="zone catzone" tabindex="0" data-c="${i}"><h5>${esc(c)}</h5></div>`).join('')}</div>`,
 match:a=>`<div class="bank zone" tabindex="0" aria-label="Kärtchen">${shuffle(a.i).map(it=>chipH(it[1])).join('')}</div>${a.i.map(it=>`<div class="mrow"><span class="l">${esc(it[0])}</span>${slotH(it[1])}</div>`).join('')}`,
 imatch:a=>`<div class="bank zone" tabindex="0" aria-label="Wörter">${shuffle(a.i).map(it=>chipH(it[1])).join('')}</div><div class="igrid">${a.i.map(it=>`<div class="itile"><div class="em" role="img" aria-label="Bild">${it[0]}</div>${slotH(it[1])}</div>`).join('')}</div>`,
 order:a=>a.i.map((s,i)=>{const w=s.split('|'),end=(s.match(/[.!?]$/)||['.'])[0];
   return `<div class="ord" data-i="${i}"><div class="bank zone" tabindex="0" data-g="${i}">${shuffle(w.map((x,j)=>[x,j])).map(x=>chipH(norm(tokClean(x[0])),x[1]===0&&!a.nc?lcFirst(tokClean(x[0])):tokClean(x[0]),` data-g="${i}"`)).join('')}</div><div class="line">${w.map(()=>slotH(null,` data-g="${i}"`)).join('')}<span class="endp">${end}</span></div><div class="osol" role="status"></div></div>`}).join(''),
 write:a=>`<div class="passage">${para(a.p)}${a.pts?'<ul>'+a.pts.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul>':''}</div>${planH(a)}<p class="note"><b>Schritt 2: Schreiben.</b> Nach dem Speichern folgen die Selbstkontrolle und der Vergleich mit der Beispiellösung.</p><textarea placeholder="Ihr Text …" aria-label="Ihr Text"></textarea><div class="note"><span class="wc">0</span> Wörter · Ziel: ca. ${target(a)} Wörter</div>`,
 speak:a=>`<div class="passage">${para(a.p)}${a.pts?'<ul>'+a.pts.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul>':''}</div><p class="note">Sprechen Sie laut. Notieren Sie hier Stichpunkte, wenn Sie möchten – keine ganzen Sätze.</p><textarea style="min-height:90px" placeholder="Stichpunkte …" aria-label="Stichpunkte"></textarea>${recorderHTML()}`,
 echo:a=>`<div class="cloze">${a.i.map((it,i)=>`<div class="hl"><button type="button" class="pl" data-say="${esc(it[0])}" data-clip="${i}" aria-label="Anhören">▶ anhören</button><span>${it[1]||esc(it[0])}</span></div>`).join('')}</div>${recorderHTML()}`,
 info:a=>a.html
};
const TYPED={gap:1,dik:1,write:1,speak:1};

/* ---------- Ziehen und Ablegen (Maus, Finger, Antippen oder Tastatur) ---------- */
function bindDnD(root){
  let sel=null;
  const bankFor=chip=>chip.dataset.g!==undefined?$('.bank[data-g="'+chip.dataset.g+'"]',root):$('.bank',root);
  const locked=()=>root.classList.contains('locked');
  function place(chip,z){
    if(chip.dataset.g!==undefined&&z.dataset.g!==chip.dataset.g)return;
    if(z.classList.contains('slot')){const old=$('.chip',z);if(old&&old!==chip)bankFor(old).appendChild(old)}
    z.appendChild(chip);
  }
  const unsel=()=>{if(sel)sel.classList.remove('sel');sel=null};
  function tapChip(chip){const p=chip.parentElement;
    if(sel&&sel!==chip&&p.classList.contains('slot')){place(sel,p);unsel()}
    else if(!sel&&!p.classList.contains('bank')){place(chip,bankFor(chip))}
    else if(sel===chip){unsel()}
    else{unsel();sel=chip;chip.classList.add('sel')}}
  function tapZone(z){if(!sel)return;const c=sel;place(c,z);unsel()}
  root.addEventListener('pointerdown',e=>{
    const chip=e.target.closest('.chip');if(!chip||locked())return;
    e.preventDefault();const sx=e.clientX,sy=e.clientY;let ghost=null,moved=false;
    const mv=ev=>{if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<6)return;
      if(!moved){moved=true;ghost=chip.cloneNode(true);ghost.classList.add('ghost');document.body.appendChild(ghost);chip.classList.add('dragging')}
      ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px'};
    const up=ev=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
      if(moved){ghost.remove();chip.classList.remove('dragging');const t=document.elementFromPoint(ev.clientX,ev.clientY);const z=t&&t.closest('.zone');if(z&&root.contains(z))place(chip,z)}
      else tapChip(chip)};
    document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
  });
  root.addEventListener('click',e=>{if(!sel||locked())return;if(e.target.closest('.chip'))return;const z=e.target.closest('.zone');if(z)tapZone(z)});
  root.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;if(locked())return;
    const chip=e.target.closest('.chip');
    if(chip&&e.target===chip){e.preventDefault();tapChip(chip);const c=sel||chip;if(document.activeElement!==c&&c.isConnected)c.focus();return}
    const z=e.target.classList&&e.target.classList.contains('zone')?e.target:null;
    if(z&&sel){e.preventDefault();const c=sel;tapZone(z);if(c.isConnected)c.focus()}});
}

/* ---------- Bewertung: [Punkte, mögliche Punkte, Ergebnis je Aufgabe {ok,key}] ---------- */
const mark=(el,ok)=>{el.classList.add(ok?'ok':'bad');const m=$('.mk',el);if(m)m.textContent=ok?'✓':'✗';return ok?1:0};
const ordAlts=(a,i)=>{const cl=s=>s.split(/[| ]/).map(x=>norm(tokClean(x)));return [cl(a.i[i])].concat(((ORDALT[a.id]||a.alt||{})[i]||[]).map(cl))};
const ordText=(a,i,k)=>k===0?a.i[i].replace(/\|/g,' '):(ORDALT[a.id]||a.alt)[i][k-1];
const G={
 rf:r=>{let g=0;const res=[],st=$$('.st',r);st.forEach(x=>{const c=$('input[name="r'+x.dataset.i+'"]:checked',r);const ok=!!c&&c.value===x.dataset.t;g+=mark(x,ok);res.push({ok})});return [g,st.length,res]},
 mc:r=>{let g=0;const res=[],qs=$$('.q',r);qs.forEach(q=>{const c=$('input:checked',q);const ok=!!c&&c.value==='0';if(c)mark(c.closest('.row'),ok);else q.classList.add('bad');g+=ok?1:0;res.push({ok})});return [g,qs.length,res]},
 gap:r=>{let g=0;const res=[],f=$$('input[data-a]',r);f.forEach(x=>{const alts=x.dataset.a.split('|'),j=judge(x.value,alts);x.classList.add(j[0]?'ok':'bad');
   const sp=x.nextElementSibling;if(sp&&sp.classList.contains('spn')){if(j[1]){sp.hidden=false;sp.textContent=j[1]==='case'?(j[0]?'Schreibung: '+j[2]:'Groß-/Kleinschreibung prüfen'):'Schreibung: '+j[2]}else sp.hidden=true}
   g+=j[0]?1:0;res.push({ok:j[0],key:alts[0]})});return [g,f.length,res]},
 sel:r=>{let g=0;const res=[],f=$$('select[data-a]',r);f.forEach(x=>{const ok=x.value===x.dataset.a;x.classList.add(ok?'ok':'bad');g+=ok?1:0;res.push({ok,key:x.dataset.a})});return [g,f.length,res]},
 slots:r=>{let g=0;const res=[],f=$$('.slot',r);f.forEach(x=>{const c=$('.chip',x);const ok=!!c&&c.dataset.v===x.dataset.a;x.classList.add(ok?'ok':'bad');g+=ok?1:0;res.push({ok,key:x.dataset.a})});return [g,f.length,res]},
 cat:r=>{let g=0;const res=[],f=$$('.chip',r);f.forEach(c=>{const z=c.parentElement;const ok=z.classList.contains('catzone')&&z.dataset.c===c.dataset.c;c.classList.add(ok?'ok':'bad');g+=ok?1:0;res.push({ok,key:c.dataset.v})});return [g,f.length,res]},
 order:(r,a)=>{let g=0,m=0;const res=[];$$('.ord',r).forEach((o,i)=>{const alts=ordAlts(a,i),slots=$$('.slot',o),got=slots.map(s=>{const c=$('.chip',s);return c?c.dataset.v:''});
   let bi=0,bs=-1;alts.forEach((al,k)=>{const sc=al.reduce((n,x,j)=>n+(x===got[j]?1:0),0);if(sc>bs){bs=sc;bi=k}});
   slots.forEach((s,j)=>s.classList.add(got[j]===alts[bi][j]?'ok':'bad'));g+=bs;m+=alts[0].length;const full=bs===alts[0].length;res.push({ok:full});
   $('.osol',o).textContent=full?'✓ '+ordText(a,i,bi):''});return [g,m,res]},
 free:()=>[0,1,[]]
};
G.mcx=G.rf;G.dik=G.gap;G.drag=G.match=G.imatch=G.slots;G.write=G.speak=G.echo=G.info=G.free;
const SOLVE={
 rf:r=>$$('.st',r).forEach(x=>{$('input[name="r'+x.dataset.i+'"][value="'+x.dataset.t+'"]',r).checked=true}),
 mc:r=>$$('.q',r).forEach(q=>{$('input[value="0"]',q).checked=true}),
 gap:r=>$$('input[data-a]',r).forEach(x=>{x.value=x.dataset.a.split('|')[0];const sp=x.nextElementSibling;if(sp&&sp.classList.contains('spn'))sp.hidden=true}),
 sel:r=>$$('select[data-a]',r).forEach(x=>x.value=x.dataset.a),
 slots:r=>{const bank=c=>c.dataset.g!==undefined?$('.bank[data-g="'+c.dataset.g+'"]',r):$('.bank',r);
   $$('.slot .chip',r).forEach(c=>bank(c).appendChild(c));
   $$('.slot',r).forEach(s=>{const c=$$('.chip',bank(s)).find(c=>c.dataset.v===s.dataset.a);if(c)s.appendChild(c)})},
 cat:r=>$$('.chip',r).forEach(c=>$('.catzone[data-c="'+c.dataset.c+'"]',r).appendChild(c)),
 order:(r,a)=>$$('.ord',r).forEach((o,i)=>{const bank=$('.bank',o);$$('.slot .chip',o).forEach(c=>bank.appendChild(c));const main=ordAlts(a,i)[0];
   $$('.slot',o).forEach((s,j)=>{const c=$$('.chip',bank).find(c=>c.dataset.v===main[j]);if(c)s.appendChild(c)});$('.osol',o).textContent=ordText(a,i,0)}),
 write:(r,a)=>{$('textarea',r).value=a.m},speak:()=>{},echo:()=>{},info:()=>{}
};
SOLVE.mcx=SOLVE.rf;SOLVE.dik=SOLVE.gap;SOLVE.drag=SOLVE.match=SOLVE.imatch=SOLVE.slots;
const clearMarks=r=>{$$('.ok,.bad',r).forEach(x=>x.classList.remove('ok','bad'));$$('.mk',r).forEach(x=>x.textContent='');$$('.spn',r).forEach(x=>x.hidden=true)};

/* ---------- Erklärungen ---------- */
const NOGR=/^(Redemittel|Informelle E-Mail|Formelle E-Mail|Ein Bild beschreiben|Mengenangaben)/;
function helpHTML(a){
  const c=a.ch,out=[],red=skillOf(a)==='Redemittel';
  if(a.h)out.push(a.h);
  const ref=GH[a.id]||a.gh;
  if(ref){(ref==='A'?c.g.map((g,i)=>i).filter(i=>!NOGR.test(c.g[i][0])):ref).forEach(x=>{const n=x>=100?Math.floor(x/100):c.n,k=COURSE.find(y=>y.n===n),g=k&&k.g[x%100];
    if(g)out.push(`<h5>${esc(g[0])}${n!==c.n?' (aus Kapitel '+n+')':''}</h5>${g[1]}`)})}
  else if(red)c.g.filter(g=>/^Redemittel/.test(g[0])).forEach(g=>out.push(`<h5>${esc(g[0])}</h5>${g[1]}`));
  if(!out.length)return '';
  return `<details class="hint" id="help"><summary>${red?'Redemittel-Hilfe':'Grammatik-Hilfe'}</summary>${out.join('')}<p class="note"><a href="#vg-${c.n}">Alle Übersichten zu Kapitel ${c.n}</a></p></details>`;
}
function explHTML(a,res){
  const E=EXP[a.id]||a.ex;if(!E)return '';const out=[],seen={};
  res.forEach((x,i)=>{if(x.ok)return;const t=Array.isArray(E)?E[i]:(E[norm(x.key||'')]||E['*']);if(t&&!seen[t]){seen[t]=1;out.push(`<li>${Array.isArray(E)?'<b>Nr. '+(i+1)+':</b> ':''}${t}</li>`)}});
  return out.length?`<div class="expl"><h5>Hinweise zu Ihren Fehlern</h5><ul>${out.join('')}</ul></div>`:'';
}
const KONN=/\b(weil|obwohl|deshalb|deswegen|darum|daher|trotzdem|außerdem|danach|zuerst|schließlich|denn|sondern|dass|damit|nachdem|bevor|seitdem|sobald|falls|sodass|allerdings|zwar|weder|entweder|wenn|aber)\b/gi;
const hiKonn=s=>esc(s).replace(KONN,'<mark>$1</mark>');

/* ---------- Rahmen ---------- */
const TITLE='DeutschWerk B1 – Übungskurs';
const stMark=id=>isDone(id)?'✓':tries(id)?'◌':'';
function sidebar(curCh,curAct){
  let h=`<div class="ct">${TITLE}</div><div class="tree">
  <div class="tn"><a href="#es">Erste Schritte</a></div><div class="tn"><a href="#vg">Vokabeln und Grammatik</a></div>`;
  COURSE.forEach(c=>{const st=chStat(c).st;const open=UI.openCh[c.n];
    h+=`<div class="tn ch${curCh===c?' cur':''}"><span class="st">${st==='done'?'✓':st==='prog'?'◌':''}</span><a href="#c-${c.n}">Kapitel ${c.n}: ${esc(c.t)}</a><button class="tg" data-ch="${c.n}" aria-label="Kapitel ${c.n} auf- oder zuklappen" aria-expanded="${open?'true':'false'}">${open?'–':'+'}</button></div>`;
    if(!open)return;
    c.units.forEach(u=>{const uo=UI.openUn[u.id];const ud=u.acts.every(a=>isDone(a.id));
      h+=`<div class="tn un"><span class="st">${ud?'✓':'○'}</span><a href="#a-${u.acts[0].id}">${esc(u.t)}</a><button class="tg" data-un="${u.id}" aria-label="Lektion auf- oder zuklappen" aria-expanded="${uo?'true':'false'}">${uo?'–':'+'}</button></div>`;
      if(uo)u.acts.forEach(a=>{h+=`<div class="tn ac${curAct===a?' cur':''}"><span class="st" title="${isDone(a.id)?'erledigt':tries(a.id)?'noch nicht bestanden':''}">${stMark(a.id)}</span><a href="#a-${a.id}">${esc(a.t)}</a><button class="bm${S.bm[a.id]?' on':''}" data-bm="${a.id}" title="Lesezeichen" aria-label="Lesezeichen">${S.bm[a.id]?'★':'☆'}</button></div>`})});
    if(c.plusAll.length){const pid='c'+c.n+'plus',po=UI.openUn[pid];
      h+=`<div class="tn un px"><span class="st">${c.plusAll.every(a=>isDone(a.id))?'✓':'＋'}</span><a href="#c-${c.n}">Erweiterung</a><button class="tg" data-un="${pid}" aria-label="Erweiterung auf- oder zuklappen" aria-expanded="${po?'true':'false'}">${po?'–':'+'}</button></div>`;
      if(po)c.plus.forEach(g=>{h+=`<div class="tn gh">${esc(g.t)}</div>`;g.acts.forEach(a=>{h+=`<div class="tn ac${curAct===a?' cur':''}"><span class="st">${stMark(a.id)}</span><a href="#a-${a.id}">${esc(a.t)}</a></div>`})})}});
  h+=`</div><div class="box"><h3>Kurs Teilnahme&shy;bestätigung</h3><p>Hier können Sie sich eine Teilnahmebestätigung mit Ihrem aktuellen Bearbeitungsstand in Prozent anzeigen lassen.</p><a href="#cert">Teilnahmebestätigung anzeigen</a></div>`;
  return h;
}
function bindSide(curCh,curAct){
  const re=()=>{$('.side').innerHTML=sidebar(curCh,curAct);bindSide(curCh,curAct)};
  $$('.side .tg').forEach(b=>b.onclick=()=>{if(b.dataset.ch)UI.openCh[b.dataset.ch]=!UI.openCh[b.dataset.ch];else UI.openUn[b.dataset.un]=!UI.openUn[b.dataset.un];re()});
  $$('.side .bm').forEach(b=>b.onclick=()=>{S.bm[b.dataset.bm]=!S.bm[b.dataset.bm];if(!S.bm[b.dataset.bm])delete S.bm[b.dataset.bm];S.bmT=Date.now();persist();re()});
}
const TABS=[['kurs','#home','Kurs'],['stat','#stat','Meine Lernstatistik'],['prog','#prog','Lernfortschritt']];
function shell(tab,crumbs,main,curCh,curAct){
  stopAudio();
  const p=pct();
  $('#app').innerHTML=`<header><div class="wrap"><div class="hdr"><a class="brand" href="#home"><span class="mark">DW</span><span><small>DEUTSCHWERK</small>LERNPLATTFORM</span></a><div class="hr"><a href="#es">Hilfe</a></div></div>
  <div class="sub"><div class="crumbs"><a href="#home" aria-label="Startseite">⌂</a>${crumbs.map(c=>'<span class="s">/</span>'+(c[1]?`<a href="${c[1]}">${esc(c[0])}</a>`:esc(c[0]))).join('')}</div><div class="tag">Üben. Verstehen. Sprechen.</div></div></div></header>
  <div class="wrap"><div class="prow"><span>Kursfortschritt:</span><div class="track"><div class="fill" style="width:${p}%">${p}%</div></div></div><div class="sync note" id="sync" role="status">${SYNC[CL.st]}</div>
  <div class="layout"><aside class="side">${sidebar(curCh,curAct)}</aside><main class="main"><div class="tabs">${TABS.map(t=>`<a class="tab${tab===t[0]?' on':''}" href="${t[1]}">${t[2]}${t[3]?t[3]():''}</a>`).join('')}</div><div id="view">${main}</div></main></div></div>
  <footer><div class="wrap"><div class="ft"><span>© 2026 DeutschWerk – eigenständiger Übungskurs (Demo), ohne Verbindung zu anderen Kursanbietern</span><span><a href="#es">Hilfe</a> | <a href="#vg">Vokabeln und Grammatik</a></span></div></div></footer>`;
  bindSide(curCh,curAct);
}
function cardHTML(href,imHTML,title,desc,st,extra,cls){return `<a class="card${cls?' '+cls:''}" href="${href}">${imHTML}<div class="in"><h4>${esc(title)}</h4><div class="ds">${esc(desc)}</div>${extra||''}</div>${st?`<div class="sbar">${SICO[st]} ${STXT[st]}</div>`:''}</a>`}
const CRUMB0=[['Meine Kurse'],['DeutschWerk B1']];
const HOMEX=[];

/* ---------- Ansichten ---------- */
function vHome(){
  const first=ACTS.find(a=>!isDone(a.id))||ACTS[0];
  let h=`<div class="hero"><div class="pic" style="background:linear-gradient(135deg,#cfe9e2,#8fd0c0)">📗</div><div class="pan"><h2>DeutschWerk B1 – herzlich willkommen!</h2><a class="btn primary sm" href="#a-${first.id}">${ACTS.some(a=>tries(a.id))?'Weiterlernen':'Start'}</a>${HOMEX.map(f=>f()).join('')}</div></div>
  <p><b>Herzlich willkommen in Ihrem Übungskurs „DeutschWerk B1“!</b></p>
  <p>In 18 Kapiteln mit ${ACTS.length} Aktivitäten trainieren Sie Hören, Lesen, Schreiben, Sprechen, Wortschatz und Grammatik auf dem Niveau B1. Jedes Kapitel hat drei Lektionen und endet mit einem Kapiteltest.${PACTS.length?` Zu jedem Kapitel gibt es außerdem eine <b>Erweiterung</b> mit ${PACTS.length} zusätzlichen Aktivitäten.`:''}<br>Unter <a href="#es">„Erste Schritte“</a> finden Sie Hinweise zur Bedienung, unter <a href="#vg">„Vokabeln und Grammatik“</a> alle Wortlisten mit Beispielsätzen und die Grammatikübersichten.</p><p>Viel Spaß und Erfolg!</p>
  <div class="grid">`;
  h+=cardHTML('#es','<div class="im" style="background:linear-gradient(135deg,#e6edf0,#b8cbd4)">🧭</div>','Erste Schritte','Bevor es losgeht: So ist der Kurs aufgebaut, so funktionieren die Übungen und so sehen Sie Ihren Lernstand.');
  h+=cardHTML('#vg','<div class="im" style="background:linear-gradient(135deg,#f3ead2,#e2c887)">📚</div>','Vokabeln und Grammatik','Die Wortlisten der 18 Kapitel mit Beispielsätzen und Karteikarten und ein Überblick über Grammatik und Redemittel.');
  COURSE.forEach(c=>{h+=cardHTML('#c-'+c.n,pic(c,'im'),'Kapitel '+c.n+': '+c.t,c.d,chStat(c).st)});
  shell('kurs',CRUMB0,h+'</div>');
}
function donut(p){const r=52,c=2*Math.PI*r;return `<svg viewBox="0 0 140 140" width="170" height="170" role="img" aria-label="Kursfortschritt ${p} Prozent"><circle cx="70" cy="70" r="${r}" fill="none" stroke="#d7e9f3" stroke-width="9"/><circle cx="70" cy="70" r="${r}" fill="none" stroke="#1f6f9c" stroke-width="9" stroke-dasharray="${(c*p/100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 70 70)"/><text x="70" y="72" text-anchor="middle" font-size="28" font-weight="700" fill="#566065">${p}%</text><text x="70" y="90" text-anchor="middle" font-size="9" fill="#566065">Kursfortschritt</text></svg>`}
function radar(vals){
  const n=vals.length,cx=160,cy=118,R=66;const pt=(i,f)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [(cx+R*f*Math.cos(a)).toFixed(1),(cy+R*f*Math.sin(a)).toFixed(1)]};
  let g='';[.25,.5,.75,1].forEach(f=>{g+=`<polygon points="${vals.map((_,i)=>pt(i,f).join(',')).join(' ')}" fill="none" stroke="#dde3e6"/>`});
  vals.forEach((v,i)=>{const e=pt(i,1);g+=`<line x1="${cx}" y1="${cy}" x2="${e[0]}" y2="${e[1]}" stroke="#dde3e6"/>`;const l=pt(i,1.42);g+=`<text x="${l[0]}" y="${l[1]}" text-anchor="middle" font-size="11" fill="#1f6fad">${v.k}</text><text x="${l[0]}" y="${(+l[1]+13).toFixed(1)}" text-anchor="middle" font-size="11" fill="#1f6fad">${v.n?Math.round(v.v*100)+'%':'–'}</text>`});
  g+=`<polygon points="${vals.map((v,i)=>pt(i,Math.max(.04,v.v)).join(',')).join(' ')}" fill="rgba(18,122,104,.45)" stroke="#127a68"/>`;
  return `<svg viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="Ergebnisse nach Fertigkeit">${g}</svg>`}
function timeChart(){
  const days=[];const now=Date.now();for(let i=13;i>=0;i--){const d=new Date(now-i*864e5);const k=d.toISOString().slice(0,10);days.push({l:d.getDate()+'.'+(d.getMonth()+1)+'.',m:(S.time[k]||0)/60})}
  const max=Math.max(30,...days.map(d=>d.m));let g='';
  [0,.5,1].forEach(f=>{const y=140-f*120;g+=`<line x1="46" y1="${y}" x2="600" y2="${y}" stroke="#e6eaed"/><text x="40" y="${y+4}" text-anchor="end" font-size="10" fill="#566065">${Math.round(max*f)} min</text>`});
  days.forEach((d,i)=>{const x=54+i*39,hh=120*d.m/max;g+=`<rect x="${x}" y="${(140-hh).toFixed(1)}" width="24" height="${hh.toFixed(1)}" fill="#8a7d24"/><text x="${x+12}" y="156" text-anchor="middle" font-size="9" fill="#566065">${d.l}</text>`});
  return `<svg viewBox="0 0 610 165" style="width:100%;max-width:610px" role="img" aria-label="Zeit im Kurs pro Tag">${g}</svg>`}
const STATX=[];
function vStat(){
  const order=['Hören','Wortschatz','Grammatik','Lesen','Schreiben','Redemittel','Sprechen'];const sk={};order.forEach(k=>sk[k]={n:0,s:0});
  /* Ergebnis = Durchschnitt der ersten Versuche (Schreiben/Sprechen: Selbstkontrolle) über die bearbeiteten Aktivitäten */
  ACTS.forEach(a=>{let k=skillOf(a);if(k==='Test')k='Grammatik';if(!sk[k]||!tries(a.id))return;sk[k].n++;sk[k].s+=SELF[a.k]?bestOf(a.id):firstOf(a.id)});
  const tot=Object.values(S.time).reduce((n,x)=>n+x,0);const hh=Math.floor(tot/3600),mm=Math.floor(tot%3600/60);
  const bms=Object.keys(S.bm).filter(id=>S.bm[id]&&BYID[id]);
  const weak=ACTS.filter(a=>tries(a.id)&&!isDone(a.id)).slice(0,8);const next=ACTS.find(a=>!tries(a.id));
  const h=`<div class="dash2"><div><h2 class="cht">◎ Fortschritt</h2><div style="text-align:center">${donut(pct())}</div><p class="note" style="text-align:center">${ACTS.filter(a=>isDone(a.id)).length} von ${ACTS.length} Aktivitäten erledigt (mindestens 60 %)</p></div><div><h2 class="cht">✪ Ergebnisse</h2><div style="text-align:center">${radar(order.map(k=>({k,n:sk[k].n,v:sk[k].n?sk[k].s/sk[k].n:0})))}</div><p class="note" style="text-align:center">Durchschnitt Ihrer ersten Versuche; Schreiben und Sprechen: Ihre Selbstkontrolle</p></div></div>
  ${STATX.map(f=>f()).join('')}
  <hr><div class="dhead"><h2 class="cht">◷ Zeit im Kurs</h2><span class="note">Zeit im Kurs gesamt: <b>${hh}:${String(mm).padStart(2,'0')}</b> Std.</span></div>${timeChart()}
  <hr><h2 class="cht">☆ Lesezeichen</h2>${bms.length?'<ul>'+bms.map(id=>`<li><a href="#a-${id}">Kapitel ${BYID[id].ch.n}: ${esc(BYID[id].t)}</a></li>`).join('')+'</ul>':'<p>Keine Lesezeichen angelegt</p>'}
  <hr><h2 class="cht">✎ Lernempfehlungen</h2>${weak.length?'<p>Diese Aktivitäten haben Sie bearbeitet, aber noch nicht bestanden:</p><ul>'+weak.map(a=>`<li><a href="#a-${a.id}">Kapitel ${a.ch.n}: ${esc(a.t)}</a> – bisher ${Math.round(bestOf(a.id)*100)} %</li>`).join('')+'</ul>':next?`<p>Nächste Aktivität: <a href="#a-${next.id}">Kapitel ${next.ch.n}: ${esc(next.t)}</a></p>`:'<p>Keine Empfehlungen – Sie haben alles bearbeitet.</p>'}
  <hr><h2 class="cht">⚙ Einstellungen</h2><p><label><input type="checkbox" id="setcap"${S.set.cap?' checked':''}> Groß- und Kleinschreibung in Lücken streng bewerten (z. B. „reise“ statt „Reise“ zählt als Fehler)</label></p>
  <hr><p><button class="btn ghost" id="reset">Lernstand zurücksetzen</button> <span class="note" id="resetmsg"></span></p>`;
  shell('stat',CRUMB0.concat([['Meine Lernstatistik']]),h);
  $('#setcap').onchange=e=>{S.set.cap=e.target.checked?1:0;persist()};
  const rs=$('#reset');let armed=false;rs.onclick=()=>{if(!armed){armed=true;rs.textContent='Wirklich alles löschen? Noch einmal klicken';$('#resetmsg').textContent='Der gesamte Lernstand wird gelöscht – in diesem Browser und, falls verbunden, in Ihrem Konto.';return}S=blank();S.rs=S.bmT=Date.now();persist();route()};
}
function vProg(){
  const done=ACTS.filter(a=>tries(a.id));const avg=done.length?(100*done.reduce((n,a)=>n+bestOf(a.id),0)/done.length).toFixed(1).replace('.',','):'–';
  let h=`<h2 class="cht">Lernfortschritt</h2><p>${new Date().toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'})} / A ${pct()}% / B ${avg}</p><p class="note"><b>B</b> Bewertung (bester Versuch) · <b>E</b> erster Versuch · <b>A</b> Abschluss (ab 60 %) · <b>V</b> Versuche · <b>LV</b> Letzter Versuch</p>`;
  const row=a=>{const r=S.a[a.id];const n=tries(a.id);const la=n&&r.att.length?r.att[r.att.length-1].d:0;
    return `<tr><td><a href="#a-${a.id}">${esc(a.t)}</a> <span class="note">${skillOf(a)}</span></td><td>${n?Math.round(r.best*100)+' %':'–'}</td><td>${n&&r.f!=null?Math.round(r.f*100)+' %':'–'}</td><td>${isDone(a.id)?'✓':n?'◌':'○'}</td><td>${n}</td><td>${la?new Date(la).toLocaleDateString('de-DE'):'–'}</td></tr>`};
  COURSE.forEach(c=>{const s=chStat(c);
    h+=`<details class="pg"${s.st==='prog'?' open':''}><summary>Kapitel ${c.n}: ${esc(c.t)} <span class="note">${s.d} / ${s.n} · ${STXT[s.st]}</span></summary><table class="vt"><tr><th></th><th>B</th><th>E</th><th>A</th><th>V</th><th>LV</th></tr>`;
    c.units.forEach(u=>{h+=`<tr><th colspan="6">${esc(u.t)}</th></tr>`;u.acts.forEach(a=>{h+=row(a)})});
    c.plus.forEach(g=>{h+=`<tr><th colspan="6">Erweiterung: ${esc(g.t)}</th></tr>`;g.acts.forEach(a=>{h+=row(a)})});
    h+='</table></details>'});
  shell('prog',CRUMB0.concat([['Lernfortschritt']]),h);
}
const PICO={g:'🧩',t:'📰',w:'🔗',s:'✍️',a:'👄'};
const PDESC={g:'Umformen, Fehler korrigieren, typische Fehler und weitere Grammatikthemen.',t:'Längere Texte und Hörtexte mit Aufgaben wie in der Prüfung.',w:'Wortverbindungen: Welches Verb passt zu welchem Nomen?',s:'Schritt für Schritt zu einem längeren Text.',a:'Laute, Wortakzent und Satzmelodie – hören, unterscheiden, nachsprechen. Die Beispiele spricht eine Computerstimme.'};
const CHX=[];
function vChapter(c){
  UI.openCh[c.n]=true;
  const first=chActs(c).find(a=>!isDone(a.id))||c.units[0].acts[0];
  let h=`<div class="hero">${pic(c,'pic')}<div class="pan" style="background:var(--slate)"><h2>Kapitel ${c.n}: ${esc(c.t)}</h2><a class="btn primary sm" href="#a-${first.id}">${first===c.units[0].acts[0]?'Erste Aktivität':'Weiterlernen'}</a></div></div><p>${esc(c.d)}</p><p class="note">Grammatik und Redemittel: ${c.g.map(g=>esc(g[0])).join(' · ')} — <a href="#vg-${c.n}">Wortliste (${c.words} Wörter) und Grammatik zu diesem Kapitel</a></p><div class="grid">`;
  c.units.forEach((u,i)=>{const done=u.acts.filter(a=>isDone(a.id));const r=u.acts.reduce((n,a)=>n+bestOf(a.id),0)/u.acts.length;
    h+=cardHTML('#a-'+(u.acts.find(a=>!isDone(a.id))||u.acts[0]).id,`<div class="im" style="background:linear-gradient(135deg,hsl(${hue(c.n)+i*25},50%,80%),hsl(${hue(c.n)+i*25+30},55%,66%))">${u.icon||c.icon}</div>`,'Lektion '+(i+1)+': '+u.t,u.d||'',null,`<div class="stars" title="${done.length} von ${u.acts.length} Aktivitäten erledigt">${starStr(starsOf(r))} <span class="note">${done.length}/${u.acts.length}</span></div>`)});
  h+='</div>'+CHX.map(f=>f(c)).join('');
  if(c.plus.length){h+=`<h3 class="sec">Erweiterung zu Kapitel ${c.n}</h3><p class="note">Zusätzliche Übungen. Sie gehören nicht zu den ${ACTS.length} Aktivitäten des Kurses und zählen nicht zum Kursfortschritt.</p><div class="grid">`;
    c.plus.forEach(g=>{const done=g.acts.filter(a=>isDone(a.id)).length;
      h+=cardHTML('#a-'+(g.acts.find(a=>!isDone(a.id))||g.acts[0]).id,`<div class="im">${PICO[g.key]||'➕'}</div>`,g.t,PDESC[g.key]||'',null,`<div class="stars"><span class="note">${done}/${g.acts.length} erledigt</span></div>`,'px')});
    h+='</div>'}
  shell('kurs',[['Meine Kurse','#home'],['Kapitel '+c.n+': '+c.t]],h,c);
}
const AFTER=[];   /* Funktionen (a,res,nv,t), die nach jeder Bewertung laufen */
function vAct(a){
  const c=a.ch,core=!a.plus;UI.openCh[c.n]=true;UI.openUn[core?a.unit.id:'c'+c.n+'plus']=true;
  const list=core?ACTS:c.plusAll,i=list.indexOf(a),pv=list[i-1],nx=list[i+1];const au=audioOf(a);
  const nt=a.k==='dik'||a.nt;
  let instr=a.q||INSTR[a.k];if(a.k==='mcx')instr=/Welche Aussagen (passen|stimmen)\? Wählen Sie aus\./.test(instr)?instr.replace(/Welche Aussagen (passen|stimmen)\? Wählen Sie aus\./,INSTR.mcx):instr+' '+INSTR.mcx;
  const h=`<h2 class="cht">Kapitel ${c.n}: ${esc(c.t)}${core?'':' · Erweiterung'}</h2>
  <div class="anav"><a class="sq${pv?'':' off'}" href="${pv?'#a-'+pv.id:'#home'}" title="vorherige Aktivität" aria-label="vorherige Aktivität">‹</a><h3>${esc(a.t)}</h3><a class="sq${nx?'':' off'}" href="${nx?'#a-'+nx.id:'#home'}" title="Nächste Aktivität" aria-label="Nächste Aktivität">›</a></div>
  <div class="skill">${skillOf(a)}${core?'':' · '+esc(a.plus.t)}</div>
  ${helpHTML(a)}
  ${au?playerHTML(nt):''}${a.r?`<div class="passage">${para(a.r)}</div>`:''}${a.pic||''}
  <p class="instr">${esc(instr)}</p>
  ${TYPED[a.k]?kbHTML():''}<div class="ex" id="ex">${R[a.k](a)}</div><div class="fb" id="fb"></div><div class="note" id="msg" role="status"></div>
  <div class="actions" id="acts"></div>
  ${a.k==='info'?'':'<button class="btn ghost" id="hist">Vergangene Versuche anzeigen</button><div id="histbox"></div>'}`;
  shell('kurs',[['Meine Kurse','#home'],['Kapitel '+c.n+': '+c.t,'#c-'+c.n],[a.t]],h,c,a);
  const ex=$('#ex'),view=$('#view');
  /* Transkript: erst nach dem ersten Versuch (oder wenn kein Ton möglich ist) */
  let trOpen=tries(a.id)>0;
  const showTr=open=>{const b=$('#trbox');if(!b)return;b.innerHTML=trOpen?`<details class="tr"${open?' open':''}><summary>Audiotranskript</summary>${au.map(l=>'<p>'+esc(l)+'</p>').join('')}</details>`:'<p class="note trl">🔒 Das Transkript wird nach dem ersten Versuch freigeschaltet.</p>'};
  const reveal=()=>$$('.hid',ex).forEach(x=>x.hidden=false);
  const noTone=()=>{trOpen=true;showTr(true);reveal();if(a.k==='dik')$('#msg').textContent='Ohne Ton lässt sich das Diktat nicht lösen. Bitte öffnen Sie die Seite in einem Browser mit deutscher Sprachausgabe.'};
  const P=au?bindPlayer(view,a,au,a.k==='dik'||a.raw,noTone):null;if(au)showTr(false);
  bindDnD(ex);
  /* einzelne Sätze oder Wörter anhören */
  const anote=()=>{let n=$('.anote',view);if(!n){n=document.createElement('div');n.className='anote';ex.parentNode.insertBefore(n,ex)}return n};
  view.addEventListener('click',e=>{const b=e.target.closest('.pl');if(!b)return;
    if(b.dataset.turn!=null&&P){P.playTurn(+b.dataset.turn);return}
    if(b.dataset.say!=null)playClip(a.id,+b.dataset.clip||0,b.dataset.say,anote())});
  let lastF=null;ex.addEventListener('focusin',e=>{if(e.target.matches('input[type=text],textarea'))lastF=e.target});
  $$('.kb button').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const f=lastF&&ex.contains(lastF)?lastF:$('input[type=text],textarea',ex);if(!f||f.disabled)return;
    const s=f.selectionStart==null?f.value.length:f.selectionStart,e2=f.selectionEnd==null?s:f.selectionEnd;f.value=f.value.slice(0,s)+b.dataset.c+f.value.slice(e2);f.focus();try{f.setSelectionRange(s+1,s+1)}catch(x){}f.dispatchEvent(new Event('input',{bubbles:true}))}});
  let recSec=0;
  const prep=()=>{const ta=$('textarea',ex);if(ta&&a.k==='write')ta.oninput=()=>{$('.wc',ex).textContent=wcount(ta.value)};bindRecorder(ex,s=>{recSec=Math.max(recSec,s)})};
  const acts=$('#acts');
  function fresh(){ex.classList.remove('locked');$$('input,select,textarea',ex).forEach(x=>x.disabled=false);$('#fb').innerHTML='';$('#msg').textContent='';prep();
    acts.innerHTML=a.k==='info'?(nx?`<a class="btn primary" href="#a-${nx.id}">Weiter</a>`:''):'<button class="btn primary" id="save">Speichern</button>';
    const sv=$('#save');if(sv)sv.onclick=save}
  /* Selbstkontrolle für Schreiben, Sprechen, Nachsprechen: Ergebnis = erfüllte Punkte */
  function selfCheck(t,rc,words){
    const items=[];(a.pts||[]).forEach(p=>items.push(['Inhaltspunkt bearbeitet: '+p]));
    if(a.k==='write'){
      if(/^(Sehr geehrte|Liebe|Lieber|Hallo|Guten Tag)/.test(a.m||''))items.push(['Anrede und Gruß passen zur Situation (durchgehend du oder Sie)']);
      items.push(['Sätze verbunden, z. B. mit weil, deshalb, außerdem, obwohl']);
      items.push(['Verbposition geprüft: im Hauptsatz auf Position 2, im Nebensatz am Ende']);
      items.push(['Nomen großgeschrieben, Rechtschreibung geprüft']);
      const tg=target(a);items.push([`Länge passt: ${words} Wörter (Ziel ca. ${tg})`,words>=.8*tg?1:0]);
    }else if(a.k==='speak'){
      items.push(['Laut und in ganzen Sätzen gesprochen']);
      items.push(['Ungefähr eine Minute gesprochen'+(recSec?` (Aufnahme: ${fmt(recSec)})`:''),recSec?(recSec>=40?1:0):null]);
      items.push(['Frei gesprochen, nicht abgelesen']);
      items.push(['Redemittel aus dem Kapitel verwendet']);
    }else{
      items.push(['Alle Beispiele angehört']);items.push(['Jedes Beispiel laut nachgesprochen']);items.push(['Eigene Aufnahme angehört und mit dem Vorbild verglichen',recSec?1:null]);items.push(['Die markierte Stelle klingt bei mir wie im Vorbild']);
    }
    const box=document.createElement('div');box.className='chk';
    box.innerHTML=`<h5>${a.k==='write'?'Schritt 3: ':''}Selbstkontrolle</h5><p class="note">Kreuzen Sie an, was zutrifft. Ab 60 % gilt die Aufgabe als erledigt.</p>${items.map((it,k)=>`<label><input type="checkbox" data-k="${k}"${it[1]===1?' checked':''}${it[1]===1||it[1]===0?' disabled':''}><span>${esc(it[0])}</span></label>`).join('')}<div class="res" role="status"></div>`;
    const upd=()=>{const cb=$$('input',box),n=cb.filter(x=>x.checked).length,r=n/cb.length;t.s=r;rc.best=Math.max(rc.best,r);if(rc.f==null&&n)rc.f=r;persist();
      $('.res',box).textContent=`Selbsteinschätzung: ${n} von ${cb.length} Punkten (${Math.round(r*100)} %)${r>=PASS?' – erledigt ✓':''}`;
      $('.fill').style.width=pct()+'%';$('.fill').textContent=pct()+'%';$('.side').innerHTML=sidebar(c,a);bindSide(c,a)};
    box.addEventListener('change',upd);upd();return box;
  }
  function save(){
    const ta=$('textarea',ex);let words=0;
    if(a.k==='write'){words=wcount(ta.value);const need=Math.max(15,Math.round(target(a)*.5));if(words<need){$('#msg').textContent=`Bitte schreiben Sie zuerst Ihren Text (mindestens ${need} Wörter).`;return}}
    $('#msg').textContent='';
    const out=G[a.k](ex,a),g=out[0],m=out[1],res=out[2]||[],self=!!SELF[a.k],r=self?0:g/m;
    const now=Date.now(),n0=tries(a.id),rc=rec(a.id),nv=!self&&!!rc.sv&&now-rc.sv<18e5;
    const t={d:now,s:r};if(nv)t.v=1;if(self)t.sc=1;
    rc.att.push(t);if(rc.att.length>20)rc.att.shift();rc.n=n0+1;
    if(!nv&&!self){if(rc.f==null)rc.f=r;rc.best=Math.max(rc.best,r)}
    AFTER.forEach(f=>{try{f(a,res,nv,t)}catch(e){}});
    persist();
    ex.classList.add('locked');$$('input,select,textarea',ex).forEach(x=>x.disabled=true);
    const fbEl=$('#fb');
    if(self){
      fbEl.innerHTML=`<div class="fbox"><b>Gespeichert.</b> ${a.k==='echo'?'Schätzen Sie sich jetzt selbst ein.':'Prüfen Sie Ihren Text mit der Selbstkontrolle und vergleichen Sie dann mit der Beispiellösung.'}</div>`;
      if(a.k==='write'){const used=[...new Set((ta.value.match(KONN)||[]).map(x=>x.toLowerCase()))];
        const tip=document.createElement('p');tip.className='note';tip.textContent=used.length?'In Ihrem Text gefundene Verbindungswörter: '+used.join(', ')+'.':'In Ihrem Text wurden keine Verbindungswörter wie weil, deshalb oder außerdem gefunden.';fbEl.appendChild(tip)}
      fbEl.appendChild(selfCheck(t,rc,words));
      if(a.m){const md=document.createElement('div');md.className='model';md.innerHTML=`<b>${a.k==='write'?'Schritt 4: ':''}Beispiellösung</b>${a.m.split('\n').map(p=>'<p>'+hiKonn(p)+'</p>').join('')}<p class="note">Markiert sind Wörter, die Sätze verbinden.</p>${a.k==='speak'||AUD[a.id+'m']?'<button type="button" class="btn ghost" id="say">▶ Beispiel anhören</button>':''}<div class="mnote"></div>`;fbEl.appendChild(md);
        const sy=$('#say');if(sy)sy.onclick=()=>playClip(a.id+'m',0,a.m,$('.mnote',md))}
    }else{
      fbEl.innerHTML=`<div class="fbox${nv?' nv':''}"><b>Sie haben ${g} von ${m} Punkten erreicht.</b> <span class="stars">${starStr(starsOf(r))}</span><br>${r===1?'Sehr gut – alles richtig!':r>=PASS?'Gut gemacht. Sehen Sie sich die markierten Stellen noch einmal an.':'Noch nicht bestanden (60 % nötig). Sehen Sie sich die markierten Stellen und die Hilfe an und versuchen Sie es noch einmal.'}${nv?'<br><span class="note">Dieser Versuch folgte auf die Anzeige der Lösung und zählt deshalb nicht für die Bewertung.</span>':''}</div>${explHTML(a,res)}`;
      if(r<PASS){const hp=$('#help');if(hp)hp.open=true}
    }
    trOpen=true;showTr(r<1&&!self);reveal();
    const can=self||tries(a.id)>=2||r===1;
    acts.innerHTML=`<button class="btn ghost" id="again">Wiederholen</button>${self?'':`<button class="btn ghost" id="solve"${can?'':' disabled'} title="${can?'':'Die Lösung können Sie nach dem zweiten Versuch ansehen.'}">Lösung anzeigen</button>`}${nx?`<a class="btn primary" href="#a-${nx.id}">Weiter</a>`:core?'':`<a class="btn primary" href="#c-${c.n}">Zum Kapitel</a>`}`;
    if(!self&&!can)$('#msg').textContent='Die Lösung können Sie nach dem zweiten Versuch ansehen.';
    $('#again').onclick=()=>{ex.innerHTML=R[a.k](a);recSec=0;fresh()};
    const so=$('#solve');if(so)so.onclick=()=>{clearMarks(ex);SOLVE[a.k](ex,a);if(a.k==='gap'||a.k==='dik')$$('input[data-a]',ex).forEach(x=>x.classList.add('ok'));if(a.k==='sel')$$('select',ex).forEach(x=>x.classList.add('ok'));so.disabled=true;rc.sv=Date.now();persist()};
    $('.fill').style.width=pct()+'%';$('.fill').textContent=pct()+'%';$('.side').innerHTML=sidebar(c,a);bindSide(c,a);
  }
  fresh();
  if(a.k==='info'&&!isDone(a.id)){const rc=rec(a.id);rc.att.push({d:Date.now(),s:1});rc.n=1;rc.best=1;rc.f=1;persist()}
  const hb=$('#hist');if(hb)hb.onclick=()=>{const rc=S.a[a.id];const box=$('#histbox');if(box.innerHTML){box.innerHTML='';return}const n=tries(a.id),off=rc?n-rc.att.length:0;
    box.innerHTML=`<p style="text-align:center">Bewertungsmethode: bester Versuch, erledigt ab 60 %${n?' – bisher '+n+(n===1?' Versuch':' Versuche')+', bestes Ergebnis '+Math.round(rc.best*100)+' %':''}</p><table class="vt"><tr><th>Versuch</th><th>Status</th><th>Ergebnis</th></tr>${rc&&rc.att.length?rc.att.map((t,i)=>`<tr><td>${off+i+1}</td><td>Beendet${t.v?' (nach Anzeige der Lösung, zählt nicht)':t.sc?' (Selbstkontrolle)':''}<br><span class="note">Abgeschlossen ${new Date(t.d).toLocaleString('de-DE')}</span></td><td>${Math.round(t.s*100)} % ${starStr(starsOf(t.s))}</td></tr>`).join(''):'<tr><td colspan="3">Noch kein Versuch.</td></tr>'}</table>`};
  window.__ex={a,save,solve:()=>SOLVE[a.k]($('#ex'),a)};
}
const WORDX=[];   /* Zusatzangaben zu einem Wort der Wortliste: Funktionen (v,c,b,i) → HTML */
const WORDF=[];   /* Darstellung des Stichworts (z. B. betonte Silbe): Funktion (v,c,b,i) → HTML */
const VGX=[];     /* Zusatzabschnitte der Wortschatzseite eines Kapitels: Funktionen (c) → HTML */
const rekOf=(w,n)=>REK[w+'@'+n]||REK[w]||'';
function vVG(n){
  let h=`<h2 class="cht">Vokabeln und Grammatik</h2><p>Wählen Sie ein Kapitel: ${COURSE.map(c=>`<a href="#vg-${c.n}">${c.n}</a>`).join(' · ')}</p>`;
  const c=COURSE.find(c=>c.n===n);let cards=[];
  if(c){c.vb.forEach((b,bi)=>b.forEach((v,i)=>cards.push([v[0],v[1],v[2],bi,i])));c.vx.forEach(v=>cards.push(v));c.vi.forEach(v=>cards.push([v[0],v[1]]));
    const wcell=(v,bi,i)=>{const rk=rekOf(v[0],c.n);return `<td>${WORDF.length?WORDF[0](v,c,bi,i):esc(v[0])}${rk?` <span class="wx">${esc(rk)}</span>`:''}${WORDX.map(f=>f(v,c,bi,i)).join('')}</td>`};
    h+=`<h3>Kapitel ${c.n}: ${esc(c.t)}</h3><h4>Karteikarten</h4><div class="fc" id="fc" role="button" tabindex="0" aria-label="Karteikarte umdrehen"></div><p style="text-align:center"><button class="btn ghost" id="fcp" aria-label="zurück">‹</button> <span id="fcn"></span> <button class="btn ghost" id="fcx" aria-label="weiter">›</button> <button class="btn ghost" id="fcm" title="Reihenfolge mischen">Mischen</button> <button class="btn ghost" id="fcd" title="Richtung wechseln">Deutsch ⇄ Englisch</button></p>
    <h4>Lernwortschatz (${c.words} Wörter)</h4><div id="vnote"></div>${VGX.map(f=>f(c,1)).join('')}${c.vb.map((b,bi)=>`<h5 class="vh">Lektion ${bi+1}: ${esc(c.units[bi]?c.units[bi].t:'')}</h5><table class="vt"><tr><th>Deutsch</th><th>Englisch</th><th>Beispiel</th></tr>${b.map((v,i)=>`<tr>${wcell(v,bi,i)}<td>${esc(v[1])}</td><td>${exShow(v[2])}</td></tr>`).join('')}</table>`).join('')}
    ${c.vx.length?`<h5 class="vh">Weitere Wörter aus den Texten</h5><table class="vt"><tr><th>Deutsch</th><th>Englisch</th></tr>${c.vx.map(v=>`<tr><td>${esc(v[0])}</td><td>${esc(v[1])}</td></tr>`).join('')}</table>`:''}
    ${c.vi.length?`<h5 class="vh">Bildwörter aus Lektion 1</h5><table class="vt"><tr><th>Bild</th><th>Deutsch</th><th>Englisch</th></tr>${c.vi.map(v=>`<tr><td><span role="img" aria-label="Bild">${v[2]}</span></td><td>${esc(v[0])}</td><td>${esc(v[1])}</td></tr>`).join('')}</table>`:''}
    ${VGX.map(f=>f(c)).join('')}<h4>Grammatik und Redemittel</h4>${c.g.map(g=>`<details class="hint" open><summary>${esc(g[0])}</summary>${g[1]}</details>`).join('')}`}
  else h+=`<table class="vt"><tr><th>Kapitel</th><th>Grammatik und Redemittel</th><th>Wörter</th></tr>${COURSE.map(c=>`<tr><td><a href="#vg-${c.n}">Kapitel ${c.n}: ${esc(c.t)}</a></td><td>${c.g.map(g=>esc(g[0])).join(' · ')}</td><td>${c.words}</td></tr>`).join('')}<tr><th colspan="2">Lernwortschatz gesamt</th><th>${COURSE.reduce((s,c)=>s+c.words,0)}</th></tr></table>`;
  h+=`<div class="passage"><p><b>Hinweis:</b> Wortlisten, Beispielsätze und Grammatikübersichten wurden eigens für diesen Übungskurs geschrieben. Jedes Wort der Lektionslisten wird im Kurs mindestens zweimal trainiert: beim Zuordnen der Bedeutung und im Satz (geschrieben oder gehört); ausgewählte Nomen zusätzlich mit dem Artikel. Unter dem Wort steht, mit welcher Präposition und welchem Kasus es verwendet wird.</p></div>`;
  shell('kurs',[['Meine Kurse','#home'],['Vokabeln und Grammatik',c?'#vg':null]].concat(c?[['Kapitel '+c.n]]:[]),h);
  if(c){$('#view').addEventListener('click',e=>{const b=e.target.closest('.pl');if(b&&b.dataset.say!=null)playClip(b.dataset.key||'',+b.dataset.clip||0,b.dataset.say,$('#vnote'))})}
  if(c&&cards.length){let i=0,back=false,rev=false;const fc=$('#fc');
    const show=()=>{const v=cards[i],de=esc(v[0]),en=`<b>${esc(v[1])}</b>`,exm=v[2]&&typeof v[2]==='string'&&v[2].length>3?`<div class="fex">${exShow(v[2])}</div>`:'';
      fc.innerHTML=(back?!rev:rev)?`<div>${rev?en:en+exm}</div>`:`<div>${rev?`<b>${de}</b>`+exm:de}</div>`;$('#fcn').textContent=(i+1)+' / '+cards.length};
    fc.onclick=()=>{back=!back;show()};fc.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();back=!back;show()}};
    $('#fcp').onclick=()=>{i=(i+cards.length-1)%cards.length;back=false;show()};$('#fcx').onclick=()=>{i=(i+1)%cards.length;back=false;show()};
    $('#fcm').onclick=()=>{cards=shuffle(cards);i=0;back=false;show()};$('#fcd').onclick=()=>{rev=!rev;back=false;show()};show()}
}
const ESX=[];
function vES(){
  shell('kurs',[['Meine Kurse','#home'],['Erste Schritte']],`<h2 class="cht">Erste Schritte</h2>
  <h3>Aufbau des Kurses</h3><p>Der Kurs hat 18 Kapitel mit insgesamt ${ACTS.length} Aktivitäten und einem Lernwortschatz von ${COURSE.reduce((s,c)=>s+c.words,0)} Wörtern. Jedes Kapitel besteht aus drei Lektionen. In jeder Lektion wechseln sich Hör- und Lesetexte, Grammatik, Redemittel, Wortschatztraining sowie Schreib- und Sprechaufgaben ab. Am Ende von Lektion 3 steht der Kapiteltest.${PACTS.length?' Unter jedem Kapitel finden Sie zusätzlich die <b>Erweiterung</b> mit weiteren Übungen; sie zählt nicht zum Kursfortschritt.':''}</p>
  <h3>Navigation</h3><p>Links sehen Sie die Kursstruktur. Mit <b>+</b> öffnen Sie ein Kapitel und seine Lektionen. Ein Haken ✓ zeigt erledigte Aktivitäten, ◌ bearbeitete, aber noch nicht bestandene; mit ☆ setzen Sie ein Lesezeichen. In einer Aktivität blättern Sie mit den Pfeilen ‹ › weiter. Oben wechseln Sie zwischen <b>Kurs</b>, <b>Meine Lernstatistik</b> und <b>Lernfortschritt</b>.</p>
  <h3>Übungstypen</h3><table class="vt"><tr><th>Typ</th><th>So geht es</th></tr>
  <tr><td>Auswählen</td><td>Entscheiden Sie bei jeder Aussage, ob sie richtig oder falsch ist, oder wählen Sie eine Antwort.</td></tr>
  <tr><td>Lücken</td><td>Schreiben Sie das fehlende Wort in das Feld oder wählen Sie es aus der Liste. Die Buchstaben ä, ö, ü und ß können Sie über die kleine Leiste über der Übung einfügen; ae, oe, ue und ss werden auch angenommen, die richtige Schreibung wird Ihnen dann angezeigt.</td></tr>
  <tr><td>Ziehen und ablegen</td><td>Ziehen Sie ein Kärtchen mit der Maus oder dem Finger in die Lücke, zum Bild oder in die passende Gruppe. Alternativ: Kärtchen antippen, dann das Ziel antippen. Mit der Tastatur: mit Tab zum Kärtchen, Eingabetaste, mit Tab zum Ziel, Eingabetaste. Ein Klick auf ein abgelegtes Kärtchen legt es zurück.</td></tr>
  <tr><td>Hören</td><td>Starten Sie den Hörtext mit ▶. Hören Sie zuerst und lösen Sie die Aufgabe; das Transkript wird nach dem ersten Versuch freigeschaltet. Mit den kleinen Tasten ▶ 1, ▶ 2 … hören Sie einzelne Sätze noch einmal.</td></tr>
  <tr><td>Schreiben / Sprechen</td><td>Planen Sie zuerst mit Stichpunkten, schreiben oder sprechen Sie dann frei. Nach dem Speichern prüfen Sie sich mit der Selbstkontrolle und vergleichen mit der Beispiellösung. Beim Sprechen können Sie sich aufnehmen und anhören; die Aufnahme bleibt auf Ihrem Gerät.</td></tr></table>
  <h3>Speichern und Bewertung</h3><p>Mit <b>Speichern</b> beenden Sie einen Versuch. Sie sehen sofort, was richtig und was falsch ist, und bekommen bis zu drei Sterne. Eine Aktivität gilt als <b>erledigt</b>, wenn Sie mindestens 60 % erreichen. Sie können jede Aktivität beliebig oft wiederholen – es zählt der beste Versuch; in der Statistik sehen Sie außerdem das Ergebnis Ihres ersten Versuchs. Die <b>Lösung</b> können Sie nach dem zweiten Versuch ansehen; ein Versuch direkt nach der Lösung zählt nicht für die Bewertung. Bei Schreib- und Sprechaufgaben ergibt sich das Ergebnis aus Ihrer Selbstkontrolle.</p>
  ${ESX.map(f=>f()).join('')}
  <h3>Häufige Fragen</h3><p><b>Wo wird mein Lernstand gespeichert?</b> Immer im Speicher dieses Browsers. Wenn die Seite mit Ihrem Konto verbunden ist (Anzeige unter dem Fortschrittsbalken: „im Konto gesichert“), wird der Lernstand zusätzlich dort gesichert und ist auf Ihren anderen Geräten verfügbar. Sonst beginnen Sie auf einem anderen Gerät neu.<br><b>Ich höre nichts.</b> Prüfen Sie die Lautstärke. Wenn auf Ihrem Gerät keine deutsche Stimme vorhanden ist, zeigt die Seite einen Hinweis und liest nicht vor; Sie können dann ohne Ton mit dem Transkript weiterarbeiten.<br><b>Zählt die Groß- und Kleinschreibung?</b> Normalerweise wird ein kleingeschriebenes Nomen angenommen und die richtige Schreibung angezeigt. Unter „Meine Lernstatistik“ → Einstellungen können Sie die strenge Bewertung einschalten.</p>
  <p><a class="btn primary" href="#a-${ACTS[0].id}">Zur ersten Aktivität</a></p>`);
}
function vCert(){
  shell('kurs',[['Meine Kurse','#home'],['Teilnahmebestätigung']],`<div style="border:3px double var(--slate);padding:40px;text-align:center"><h2>Teilnahmebestätigung</h2><p>${TITLE}</p><p style="font-size:40px;color:var(--pri);margin:10px 0"><b>${pct()} %</b></p><p>Bearbeitungsstand am ${new Date().toLocaleDateString('de-DE')}<br>${ACTS.filter(a=>isDone(a.id)).length} von ${ACTS.length} Aktivitäten erledigt (jeweils mindestens 60 %)</p><p class="note">Übungskurs (Demo) – kein offizielles Sprachzertifikat.</p></div>`);
}
const ROUTES=[];   /* zusätzliche Ansichten: [RegExp, Funktion(match)] */
function route(keep){
  const h=location.hash.replace(/^#/,'');let m;
  const x=ROUTES.find(r=>r[0].test(h));
  if(x)x[1](h.match(x[0]));
  else if((m=h.match(/^c-(\d+)$/))&&COURSE.find(c=>c.n==m[1]))vChapter(COURSE.find(c=>c.n==m[1]));
  else if((m=h.match(/^a-([a-z0-9]+)$/))&&BYID[m[1]])vAct(BYID[m[1]]);
  else if((m=h.match(/^vg(?:-(\d+))?$/)))vVG(m[1]?+m[1]:0);
  else if(h==='es')vES();
  else if(h==='cert')vCert();
  else if(h==='stat')vStat();
  else if(h==='prog')vProg();
  else vHome();
  if(keep!==true){try{window.scrollTo(0,0)}catch(e){}}
}
/* nach einem Abgleich mit dem Konto: Anzeige aktualisieren, ohne eine laufende Übung zu stören */
function refresh(){
  migrate();
  const m=location.hash.match(/^#a-([a-z0-9]+)$/),a=m&&BYID[m[1]];
  if(a){const f=$('.fill');if(f){f.style.width=pct()+'%';f.textContent=pct()+'%'}const sd=$('.side');if(sd){sd.innerHTML=sidebar(a.ch,a);bindSide(a.ch,a)}}
  else route(true);
}
window.addEventListener('hashchange',()=>route());
/* Schnittstelle für Erweiterungen (ext.js) und Tests */
window.DW={COURSE,ACTS,PACTS,BYID,S:()=>S,setS:x=>{S=x},G,SOLVE,R,skillOf,CL,toCloud,fromCloud,mergeIn,judge,
  ui:{$,$$,esc,shuffle,norm,clean,tl,fmt,parts,br,exShow,shell,sidebar,bindSide,cardHTML,CRUMB0,TABS,ROUTES,AFTER,HOMEX,STATX,CHX,WORDX,WORDF,VGX,ESX,route,persist,rec,tries,isDone,bestOf,pct,today,dayNo,playClip,sayText,stopAudio,bindRecorder,recorderHTML,chipH,slotH,inputH,bindDnD,kbHTML,starStr,starsOf,PASS,AUD,LZ,VX,KO,TF,REK,rekOf,wkey,NOUN,SELF}};
if(window.DWEXT)window.DWEXT.forEach(f=>{try{f(window.DW)}catch(e){console.error(e)}});
route();
})();
