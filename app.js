(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).trim().replace(/\s+/g,' ').toLowerCase();
const para=t=>String(t).split('\n').map(p=>'<p>'+p+'</p>').join('');
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(Math.floor(s%60)).padStart(2,'0');

/* ---------- Kurs aufbauen: 18 Kapitel × 3 Lektionen ---------- */
COURSE.sort((a,b)=>a.n-b.n);
const VOC=window.VOC||{},IMG=window.IMG||{},XACT=window.XACT||[],XTRA=window.XTRA||[];
const NOUN=/^(der|die|das) ([A-ZÄÖÜ][^,(]*?)(, .*)?$/;
const wkey=w=>String(w).replace(/^(der|die|das) /,'').replace(/ \(Pl\.\)$/,'').replace(/ \/ .*$/,'').replace(/, .*$/,'').toLowerCase();
const exShow=s=>esc(s).replace(/\{([^}|]*)[^}]*\}/g,'<b>$1</b>');
function vocabActs(n,b,block){
  const W={m:[],s:[],art:null},pre='c'+n+'w'+(b+1);
  const SZ=block.length>=48?12:9;
  for(let k=0;k*SZ<block.length;k++){const set=block.slice(k*SZ,k*SZ+SZ);
    W.m.push({id:pre+'m'+(k+1),k:'match',t:'Wörter '+(k+1)+': zuordnen',s:'Wortschatz',q:'Was bedeutet das Wort? Ziehen Sie die englische Bedeutung zum deutschen Wort.',i:set.map(v=>[v[0],v[1]])});
    if(k===1)W.s.push({id:pre+'s'+(k+1),k:'drag',nt:1,raw:1,t:'Wörter '+(k+1)+': hören und einsetzen',s:'Hören',q:'Hören Sie die Sätze. Ziehen Sie die Wörter in die Lücken.',au:set.map(v=>v[2].replace(/\{([^}|]*)[^}]*\}/g,'$1')),x:set.map((v,i)=>(i+1)+'. '+v[2].replace(/\{([^}|]*)[^}]*\}/g,'{$1}')).join('\n')});
    else W.s.push({id:pre+'s'+(k+1),k:'gap',ph:1,t:'Wörter '+(k+1)+': im Satz',s:'Wortschatz',q:'Ergänzen Sie das passende Wort in der richtigen Form. Die englische Bedeutung und der erste Buchstabe helfen Ihnen.',x:set.map((v,i)=>(i+1)+'. '+v[2]+' ⟦'+v[1]+'⟧').join('\n')})}
  const nouns=block.map(v=>/\(Pl\.\)/.test(v[0])?null:v[0].match(NOUN)).filter(Boolean),pick=[],cnt={der:0,die:0,das:0};
  nouns.forEach(m=>{if(cnt[m[1]]<4){cnt[m[1]]++;pick.push(m)}});
  nouns.forEach(m=>{if(pick.length<12&&!pick.includes(m))pick.push(m)});
  const arts=['der','die','das'].filter(x=>pick.some(m=>m[1]===x));
  if(pick.length>=6&&arts.length>=2)W.art={id:pre+'a',k:'cat',t:'der, die oder das?',s:'Wortschatz',q:'Welcher Artikel passt? Ordnen Sie die Nomen zu.',c:arts,i:pick.map(m=>[m[2],arts.indexOf(m[1])])};
  return W;
}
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
});
const ACTS=[],BYID={};
COURSE.forEach(c=>c.units.forEach((u,ui)=>{u.id='c'+c.n+'u'+(ui+1);u.ch=c;u.acts.forEach(a=>{a.ch=c;a.unit=u;ACTS.push(a);BYID[a.id]=a})}));
const SKILL={mcx:'Hören',rf:'Lesen',mc:'Test',gap:'Grammatik',sel:'Grammatik',drag:'Wortschatz',cat:'Wortschatz',match:'Wortschatz',imatch:'Wortschatz',order:'Redemittel',write:'Schreiben',speak:'Sprechen',dik:'Hören',info:'Information'};
const INSTR={mcx:'Was passt? Wählen Sie aus.',rf:'Richtig oder falsch? Kreuzen Sie an.',mc:'Was ist richtig? Wählen Sie aus.',gap:'Ergänzen Sie.',sel:'Was passt? Wählen Sie aus.',drag:'Ziehen Sie die Wörter in die Lücken.',cat:'Ordnen Sie zu.',match:'Was passt zusammen? Ordnen Sie zu.',imatch:'Was sehen Sie? Ziehen Sie die Wörter zu den Bildern.',order:'Bringen Sie die Wörter in die richtige Reihenfolge.',write:'Schreiben Sie einen Text.',speak:'Sprechen Sie.',dik:'Hören Sie und ergänzen Sie die fehlenden Wörter.',info:''};
const skillOf=a=>a.s||(a.au&&a.k!=='mcx'?'Hören':SKILL[a.k]);
const audioOf=a=>a.k==='dik'?a.x.split('\n').map(l=>l.replace(/^\d+\.\s*/,'').replace(/\{([^}|]*)[^}]*\}/g,'$1')):a.au;

/* ---------- Lernstand: im Browser, zusätzlich im Konto (falls verfügbar) ---------- */
const KEY='dw_b1_v2';
const blank=()=>({a:{},bm:{},time:{},rs:0,bmT:0});
let S=blank();
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.a&&typeof x.a==='object'){S=Object.assign(blank(),x);S.bm=S.bm||{};S.time=S.time||{};
  Object.keys(S.a).forEach(id=>{const r=S.a[id];if(!r||typeof r!=='object'){delete S.a[id];return}if(!Array.isArray(r.att))r.att=[];r.best=+r.best||0})}}catch(e){}
const saveLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const rec=id=>S.a[id]||(S.a[id]={att:[],best:0,n:0});
const tries=id=>{const r=S.a[id];return r?Math.max(r.n||0,r.att.length):0};
const isDone=id=>tries(id)>0;
const chActs=c=>c.units.flatMap(u=>u.acts);
const chStat=c=>{const ids=chActs(c).map(a=>a.id);const d=ids.filter(isDone).length;return {d,n:ids.length,st:d===0?'ns':d===ids.length?'done':'prog'}};
const pct=()=>{const d=ACTS.filter(a=>isDone(a.id)).length;return d?Math.max(1,Math.round(100*d/ACTS.length)):0};
const starsOf=r=>r>=.9?3:r>=.6?2:r>0?1:0;
const starStr=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const today=()=>new Date().toISOString().slice(0,10);
setInterval(()=>{if(document.visibilityState==='visible'){S.time[today()]=(S.time[today()]||0)+15;saveLocal()}},15000);

const pc=x=>Math.round(x*1000)/1000;
const IDRE=/^[a-z0-9]{3,16}$/;
function toCloud(){
  const a={};Object.keys(S.a).sort().forEach(id=>{const n=tries(id);if(!n)return;const r=S.a[id],row=[pc(r.best),n];r.att.slice(-3).forEach(t=>row.push(t.d,pc(t.s)));a[id]=row});
  const time={};Object.keys(S.time).sort().slice(-400).forEach(k=>time[k]=S.time[k]);
  return {v:2,u:Date.now(),rs:S.rs||0,bmT:S.bmT||0,a,bm:Object.keys(S.bm).filter(k=>S.bm[k]).sort(),time};
}
function fromCloud(d){
  if(!d||typeof d!=='object'||!d.a||typeof d.a!=='object')return null;
  const o={rs:+d.rs||0,bmT:+d.bmT||0,a:{},bm:{},time:{}};
  Object.keys(d.a).forEach(id=>{const row=d.a[id];if(!IDRE.test(id)||!Array.isArray(row))return;const att=[];
    for(let i=2;i+1<row.length;i+=2){const dd=+row[i],s=+row[i+1];if(dd>0&&s>=0&&s<=1)att.push({d:dd,s})}
    const n=Math.max(att.length,Math.floor(+row[1]||0));if(n>0)o.a[id]={att,best:Math.min(1,Math.max(0,+row[0]||0)),n}});
  if(Array.isArray(d.bm))d.bm.forEach(id=>{if(typeof id==='string'&&IDRE.test(id))o.bm[id]=true});
  if(d.time&&typeof d.time==='object')Object.keys(d.time).forEach(k=>{if(/^\d{4}-\d\d-\d\d$/.test(k)&&+d.time[k]>0)o.time[k]=+d.time[k]});
  return o;
}
const sig=st=>JSON.stringify([st.rs||0,st.bmT||0,Object.keys(st.bm||{}).filter(k=>st.bm[k]).sort(),Object.keys(st.a).sort().map(id=>{const r=st.a[id];return [id,pc(r.best),Math.max(r.n||0,r.att.length),r.att.slice(-3).map(t=>[t.d,pc(t.s)])]}).filter(x=>x[2]>0)]);
function mergeIn(R){
  let ch=false;
  if(R.rs>(S.rs||0)){ /* auf einem anderen Gerät zurückgesetzt */
    Object.keys(S.a).forEach(id=>{const r=S.a[id],att=r.att.filter(t=>t.d>=R.rs);if(att.length){r.att=att;r.n=att.length;r.best=Math.max(...att.map(t=>t.s))}else delete S.a[id]});
    S.time={};S.rs=R.rs;ch=true}
  const rs=S.rs||0,old=R.rs<rs;
  Object.keys(R.a).forEach(id=>{const q=R.a[id];let att=q.att,best=q.best,n=q.n;
    if(old){att=att.filter(t=>t.d>=rs);if(!att.length)return;best=Math.max(...att.map(t=>t.s));n=att.length}
    const l=S.a[id];if(!l){S.a[id]={att:att.slice(),best,n};ch=true;return}
    const seen={};l.att.forEach(t=>seen[t.d]=1);let add=false;att.forEach(t=>{if(!seen[t.d]){l.att.push(t);add=true}});
    if(add){l.att.sort((x,y)=>x.d-y.d);if(l.att.length>20)l.att=l.att.slice(-20);ch=true}
    const ln=Math.max(l.n||0,l.att.length);if(n>ln)ch=true;l.n=Math.max(n,ln);
    if(best>l.best){l.best=best;ch=true}});
  if(R.bmT>(S.bmT||0)){S.bm=Object.assign({},R.bm);S.bmT=R.bmT;ch=true}
  else if(R.bmT===(S.bmT||0))Object.keys(R.bm).forEach(k=>{if(!S.bm[k]){S.bm[k]=true;ch=true}});
  if(!old)Object.keys(R.time).forEach(k=>{if(R.time[k]>(S.time[k]||0)){S.time[k]=R.time[k];ch=true}});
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

/* ---------- Audio: Claude-Stimme (falls verfügbar) oder Sprachausgabe des Browsers ---------- */
const VOICES=['airy','rounded','glassy','buttery'];
const NOSPK=/^(Erstens|Zweitens|Drittens|Viertens|Und viertens|Mein Fazit|Mein Vorschlag|Thema|Interessant ist|Mein Tipp|Positiv|Antwort der Pension|Unser Konzept heißt)$|(^| )[a-zäöü]/;
let CT=null,PL=null;
try{if(window.claude&&typeof window.claude.use==='function'){window.claude.use('tts').then(t=>{if(!t)return;CT=t;
  try{CT.onLine(l=>{if(PL&&PL.mode==='ct'&&PL.playing){PL.started=true;if(l&&l.id!=null)PL.idx=+l.id;PL.ui()}})}catch(e){}
  try{CT.onState(s=>{if(PL&&PL.mode==='ct'&&s&&s.state==='idle'&&s.reason&&s.reason!=='completed'){PL.halt()}})}catch(e){}
}).catch(()=>{})}}catch(e){}
function stopAudio(){if(PL){PL.token=0;PL.halt()}try{CT&&CT.stop()}catch(e){}try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
function sayText(txt){stopAudio();
  if(CT){try{CT.speak(String(txt).slice(0,1900),{language:'de'}).catch(()=>{})}catch(e){}}
  else if('speechSynthesis' in window){const u=new SpeechSynthesisUtterance(txt);u.lang='de-DE';speechSynthesis.speak(u)}}
function playerHTML(lines,nt){
  return `<div class="ap"><button type="button" class="pp" title="Abspielen">▶</button><span class="tm">00:00</span><div class="bar"><i></i></div><span class="spd"><select title="Geschwindigkeit"><option value="0.8">0,8×</option><option value="1" selected>1×</option><option value="1.15">1,15×</option></select></span><button type="button" class="mu" title="Ton">🔊</button><input type="range" min="0" max="1" step="0.1" value="1" class="vol" title="Lautstärke"></div><div class="note anote"></div>
  ${nt?'':`<details class="tr"><summary>Audiotranskript</summary>${lines.map(l=>'<p>'+esc(l)+'</p>').join('')}</details>`}`;
}
function bindPlayer(root,lines,raw){
  const el=$('.ap',root);if(!el)return;
  const turns=lines.map(l=>{const m=raw?null:l.match(/^([A-ZÄÖÜ][A-Za-zäöüßÄÖÜ. ]{0,22}):\s+(.*)$/);return m&&!NOSPK.test(m[1])?{sp:m[1],txt:m[2]}:{sp:'',txt:l}});
  const speakers=[...new Set(turns.map(t=>t.sp))];
  const P={el,idx:0,playing:false,paused:false,mode:null,timer:null,sec:0,token:0,started:false,
    ui(){$('.pp',el).textContent=P.playing&&!P.paused?'❚❚':'▶';$('.bar i',el).style.width=Math.min(100,100*P.idx/turns.length)+'%';$('.tm',el).textContent=fmt(P.sec)},
    halt(){P.playing=false;P.paused=false;clearInterval(P.timer);P.ui()}};
  const tick=()=>{clearInterval(P.timer);P.timer=setInterval(()=>{P.sec+=.5;$('.tm',el).textContent=fmt(P.sec)},500)};
  const done=()=>{P.halt();P.idx=turns.length;P.ui()};
  const fail=()=>{P.halt();$('.anote',root).textContent='Die Sprachausgabe ist in diesem Browser gerade nicht verfügbar. '+($('.tr',root)?'Bitte nutzen Sie das Audiotranskript.':'Lesen Sie die Sätze nach dem Speichern in der Lösung.');const tr=$('.tr',root);if(tr)tr.open=true};
  function start(from){
    stopAudio();PL=P;P.idx=from;if(from===0)P.sec=0;P.playing=true;P.paused=false;P.started=false;const tk=P.token=Math.random();tick();P.ui();
    const rate=parseFloat($('.spd select',el).value)||1;
    if(CT){P.mode='ct';
      const ls=turns.slice(from).map((t,i)=>({text:t.txt.slice(0,1900),voice:VOICES[Math.max(0,speakers.indexOf(t.sp))%4],language:'de',rate,id:String(from+i)}));
      let pr;try{pr=CT.speak(ls)}catch(e){fail();return}
      Promise.resolve(pr).then(()=>{if(P.token===tk)done()}).catch(()=>{if(P.token!==tk)return;if(P.started)P.halt();else fail()});
    }else if('speechSynthesis' in window&&window.SpeechSynthesisUtterance){P.mode='ss';
      const vs=(speechSynthesis.getVoices()||[]).filter(v=>/^de/i.test(v.lang));
      turns.slice(from).forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t.txt);u.lang='de-DE';const k=Math.max(0,speakers.indexOf(t.sp));
        if(vs.length)u.voice=vs[k%vs.length];u.pitch=[1,1.25,.8,1.1][k%4];u.rate=rate;u.volume=el.dataset.muted?0:parseFloat($('.vol',el).value);
        u.onstart=()=>{if(P.token===tk){P.started=true;P.idx=from+i;P.ui()}};
        u.onend=()=>{if(P.token===tk&&from+i===turns.length-1)done()};
        speechSynthesis.speak(u)});
      setTimeout(()=>{if(P.token===tk&&P.playing&&!P.started)fail()},4000);
    }else fail();
  }
  $('.pp',el).onclick=()=>{
    if(P.playing&&!P.paused){try{P.mode==='ct'?CT.pause():speechSynthesis.pause()}catch(e){}P.paused=true;clearInterval(P.timer);P.ui();return}
    if(P.playing&&P.paused){try{P.mode==='ct'?CT.resume():speechSynthesis.resume()}catch(e){}P.paused=false;tick();P.ui();return}
    start(P.idx>=turns.length?0:P.idx)};
  $('.bar',el).onclick=e=>{const r=e.currentTarget.getBoundingClientRect();start(Math.max(0,Math.min(turns.length-1,Math.floor((e.clientX-r.left)/r.width*turns.length))))};
  $('.mu',el).onclick=()=>{if(el.dataset.muted){delete el.dataset.muted;$('.mu',el).textContent='🔊'}else{el.dataset.muted='1';$('.mu',el).textContent='🔇'}};
  $('.spd select',el).onchange=e=>{if(P.playing&&P.mode==='ct'){try{CT.setRate(parseFloat(e.target.value))}catch(x){}}};
}

/* ---------- Lückentexte ---------- */
function parts(text){const out=[];const re=/\{([^}]*)\}/g;let m,last=0;while((m=re.exec(text))){out.push(text.slice(last,m.index));out.push({o:m[1].split('|')});last=re.lastIndex}out.push(text.slice(last));return out}
const br=s=>esc(s).replace(/\n/g,'<br>').replace(/⟦([^⟧]*)⟧/g,'<span class="cue">$1</span>');
const gapHTML=a=>`<div class="cloze">${parts(a.x).map(p=>typeof p==='string'?br(p):`<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-a="${esc(p.o.join('|'))}"${a.ph?` placeholder="${esc(p.o[0].charAt(0))}…"`:''} style="width:${Math.max(64,Math.max(...p.o.map(o=>o.length))*11+26)}px">`).join('')}</div>`;
const KBD=['ä','ö','ü','ß','Ä','Ö','Ü'];
const kbHTML=()=>`<div class="kb"><span class="note">Sonderzeichen:</span>${KBD.map(c=>`<button type="button" tabindex="-1" data-c="${c}">${c}</button>`).join('')}</div>`;

/* ---------- Übungstypen ---------- */
const R={
 mcx:a=>a.i.map(it=>`<label class="row" data-t="${it[1]}"><input type="checkbox"><span>${esc(it[0])}</span><span class="mk"></span></label>`).join(''),
 rf:a=>`<div class="rf"><span></span><span class="hd">richtig</span><span class="hd">falsch</span>${a.i.map((it,i)=>`<span class="st" data-t="${it[1]}" data-i="${i}">${esc(it[0])} <span class="mk"></span></span><span class="c"><input type="radio" name="r${i}" value="1" aria-label="richtig"></span><span class="c"><input type="radio" name="r${i}" value="0" aria-label="falsch"></span>`).join('')}</div>`,
 mc:a=>a.i.map((q,i)=>`<div class="q" data-i="${i}"><b>${i+1}. ${esc(q[0])}</b>${shuffle(q[1].map((o,j)=>[o,j])).map(o=>`<label class="row"><input type="radio" name="q${i}" value="${o[1]}"><span>${esc(o[0])}</span><span class="mk"></span></label>`).join('')}</div>`).join(''),
 gap:gapHTML,dik:gapHTML,
 sel:a=>`<div class="cloze">${parts(a.x).map(p=>typeof p==='string'?br(p):`<select data-a="${esc(p.o[0])}"><option value=""></option>${shuffle(p.o).map(o=>`<option>${esc(o)}</option>`).join('')}</select>`).join('')}</div>`,
 drag:a=>{const ps=parts(a.x);const words=ps.filter(p=>typeof p!=='string').map(p=>p.o[0]).concat(a.d||[]);
   return `<div class="bank zone">${shuffle(words).map(w=>`<span class="chip" data-v="${esc(w)}">${esc(w)}</span>`).join('')}</div><div class="cloze">${ps.map(p=>typeof p==='string'?br(p):`<span class="zone slot" data-a="${esc(p.o[0])}"></span>`).join('')}</div>`},
 cat:a=>`<div class="bank zone">${shuffle(a.i).map(it=>`<span class="chip" data-v="${esc(it[0])}" data-c="${it[1]}">${esc(it[0])}</span>`).join('')}</div><div class="cats">${a.c.map((c,i)=>`<div class="zone catzone" data-c="${i}"><h5>${esc(c)}</h5></div>`).join('')}</div>`,
 match:a=>`<div class="bank zone">${shuffle(a.i).map(it=>`<span class="chip" data-v="${esc(it[1])}">${esc(it[1])}</span>`).join('')}</div>${a.i.map(it=>`<div class="mrow"><span class="l">${esc(it[0])}</span><span class="zone slot" data-a="${esc(it[1])}"></span></div>`).join('')}`,
 imatch:a=>`<div class="bank zone">${shuffle(a.i).map(it=>`<span class="chip" data-v="${esc(it[1])}">${esc(it[1])}</span>`).join('')}</div><div class="igrid">${a.i.map(it=>`<div class="itile"><div class="em" role="img" aria-label="Bild">${it[0]}</div><span class="zone slot" data-a="${esc(it[1])}"></span></div>`).join('')}</div>`,
 order:a=>a.i.map((s,i)=>{const w=s.split('|');return `<div class="ord"><div class="bank zone" data-g="${i}">${shuffle(w).map(x=>`<span class="chip" data-v="${esc(x)}" data-g="${i}">${esc(x)}</span>`).join('')}</div><div class="line">${w.map(x=>`<span class="zone slot" data-a="${esc(x)}" data-g="${i}"></span>`).join('')}</div></div>`}).join(''),
 write:a=>`<div class="passage">${para(a.p)}${a.pts?'<ul>'+a.pts.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul>':''}</div><textarea placeholder="Ihr Text …"></textarea><div class="note"><span class="wc">0</span> Wörter</div>`,
 speak:a=>`<div class="passage">${para(a.p)}${a.pts?'<ul>'+a.pts.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul>':''}</div><p class="note">Sprechen Sie laut. Notieren Sie hier Stichpunkte, wenn Sie möchten.</p><textarea style="min-height:90px" placeholder="Stichpunkte …"></textarea>`,
 info:a=>a.html
};
const TYPED={gap:1,dik:1,write:1,speak:1};

/* ---------- Ziehen und Ablegen (Maus, Finger oder Antippen) ---------- */
function bindDnD(root){
  let sel=null;
  const bankFor=chip=>chip.dataset.g!==undefined?$('.bank[data-g="'+chip.dataset.g+'"]',root):$('.bank',root);
  function place(chip,z){
    if(chip.dataset.g!==undefined&&z.dataset.g!==chip.dataset.g)return;
    if(z.classList.contains('slot')){const old=$('.chip',z);if(old&&old!==chip)bankFor(old).appendChild(old)}
    z.appendChild(chip);
  }
  root.addEventListener('pointerdown',e=>{
    const chip=e.target.closest('.chip');if(!chip||root.classList.contains('locked'))return;
    e.preventDefault();const sx=e.clientX,sy=e.clientY;let ghost=null,moved=false;
    const mv=ev=>{if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<6)return;
      if(!moved){moved=true;ghost=chip.cloneNode(true);ghost.classList.add('ghost');document.body.appendChild(ghost);chip.classList.add('dragging')}
      ghost.style.left=ev.clientX+'px';ghost.style.top=ev.clientY+'px'};
    const up=ev=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
      if(moved){ghost.remove();chip.classList.remove('dragging');const t=document.elementFromPoint(ev.clientX,ev.clientY);const z=t&&t.closest('.zone');if(z&&root.contains(z))place(chip,z)}
      else{const p=chip.parentElement;
        if(sel&&sel!==chip&&p.classList.contains('slot')){place(sel,p);sel.classList.remove('sel');sel=null}
        else if(!sel&&!p.classList.contains('bank')){place(chip,bankFor(chip))}
        else if(sel===chip){chip.classList.remove('sel');sel=null}
        else{if(sel)sel.classList.remove('sel');sel=chip;chip.classList.add('sel')}}};
    document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
  });
  root.addEventListener('click',e=>{if(!sel||root.classList.contains('locked'))return;if(e.target.closest('.chip'))return;const z=e.target.closest('.zone');if(z){place(sel,z);sel.classList.remove('sel');sel=null}});
}

/* ---------- Bewertung ---------- */
const mark=(el,ok)=>{el.classList.add(ok?'ok':'bad');const m=$('.mk',el);if(m)m.textContent=ok?'✓':'✗';return ok?1:0};
const G={
 mcx:r=>{let g=0;const rows=$$('.row',r);rows.forEach(x=>g+=mark(x,$('input',x).checked===(x.dataset.t==='1')));return [g,rows.length]},
 rf:r=>{let g=0;const st=$$('.st',r);st.forEach(x=>{const c=$('input[name="r'+x.dataset.i+'"]:checked',r);g+=mark(x,!!c&&c.value===x.dataset.t)});return [g,st.length]},
 mc:r=>{let g=0;const qs=$$('.q',r);qs.forEach(q=>{const c=$('input:checked',q);const ok=!!c&&c.value==='0';if(c)mark(c.closest('.row'),ok);else q.classList.add('bad');g+=ok?1:0});return [g,qs.length]},
 gap:r=>{let g=0;const f=$$('input[data-a]',r);f.forEach(x=>{const ok=x.dataset.a.split('|').map(norm).includes(norm(x.value));x.classList.add(ok?'ok':'bad');g+=ok?1:0});return [g,f.length]},
 sel:r=>{let g=0;const f=$$('select[data-a]',r);f.forEach(x=>{const ok=x.value===x.dataset.a;x.classList.add(ok?'ok':'bad');g+=ok?1:0});return [g,f.length]},
 slots:r=>{let g=0;const f=$$('.slot',r);f.forEach(x=>{const c=$('.chip',x);const ok=!!c&&c.dataset.v===x.dataset.a;x.classList.add(ok?'ok':'bad');g+=ok?1:0});return [g,f.length]},
 cat:r=>{let g=0;const f=$$('.chip',r);f.forEach(c=>{const z=c.parentElement;const ok=z.classList.contains('catzone')&&z.dataset.c===c.dataset.c;c.classList.add(ok?'ok':'bad');g+=ok?1:0});return [g,f.length]},
 free:()=>[1,1]
};
G.dik=G.gap;G.drag=G.match=G.imatch=G.order=G.slots;G.write=G.speak=G.info=G.free;
const SOLVE={
 mcx:r=>$$('.row',r).forEach(x=>$('input',x).checked=x.dataset.t==='1'),
 rf:r=>$$('.st',r).forEach(x=>{$('input[name="r'+x.dataset.i+'"][value="'+x.dataset.t+'"]',r).checked=true}),
 mc:r=>$$('.q',r).forEach(q=>{$('input[value="0"]',q).checked=true}),
 gap:r=>$$('input[data-a]',r).forEach(x=>x.value=x.dataset.a.split('|')[0]),
 sel:r=>$$('select[data-a]',r).forEach(x=>x.value=x.dataset.a),
 slots:r=>{const bank=c=>c.dataset.g!==undefined?$('.bank[data-g="'+c.dataset.g+'"]',r):$('.bank',r);
   $$('.slot .chip',r).forEach(c=>bank(c).appendChild(c));
   $$('.slot',r).forEach(s=>{const c=$$('.chip',bank(s)).find(c=>c.dataset.v===s.dataset.a);if(c)s.appendChild(c)})},
 cat:r=>$$('.chip',r).forEach(c=>$('.catzone[data-c="'+c.dataset.c+'"]',r).appendChild(c)),
 write:(r,a)=>{$('textarea',r).value=a.m},speak:()=>{},info:()=>{}
};
SOLVE.dik=SOLVE.gap;SOLVE.drag=SOLVE.match=SOLVE.imatch=SOLVE.order=SOLVE.slots;
const clearMarks=r=>{$$('.ok,.bad',r).forEach(x=>x.classList.remove('ok','bad'));$$('.mk',r).forEach(x=>x.textContent='')};

/* ---------- Rahmen ---------- */
const TITLE='DeutschWerk B1 – Übungskurs';
function sidebar(curCh,curAct){
  let h=`<div class="ct">${TITLE}</div><div class="tree">
  <div class="tn"><a href="#es">Erste Schritte</a></div><div class="tn"><a href="#vg">Vokabeln und Grammatik</a></div>`;
  COURSE.forEach(c=>{const st=chStat(c).st;const open=UI.openCh[c.n];
    h+=`<div class="tn ch${curCh===c?' cur':''}"><span class="st">${st==='done'?'✓':st==='prog'?'◌':''}</span><a href="#c-${c.n}">Kapitel ${c.n}: ${esc(c.t)}</a><button class="tg" data-ch="${c.n}" aria-label="auf- oder zuklappen">${open?'–':'+'}</button></div>`;
    if(open)c.units.forEach(u=>{const uo=UI.openUn[u.id];const ud=u.acts.every(a=>isDone(a.id));
      h+=`<div class="tn un"><span class="st">${ud?'✓':'○'}</span><a href="#a-${u.acts[0].id}">${esc(u.t)}</a><button class="tg" data-un="${u.id}" aria-label="auf- oder zuklappen">${uo?'–':'+'}</button></div>`;
      if(uo)u.acts.forEach(a=>{h+=`<div class="tn ac${curAct===a?' cur':''}"><span class="st">${isDone(a.id)?'✓':''}</span><a href="#a-${a.id}">${esc(a.t)}</a><button class="bm${S.bm[a.id]?' on':''}" data-bm="${a.id}" title="Lesezeichen">${S.bm[a.id]?'★':'☆'}</button></div>`})})});
  h+=`</div><div class="box"><h3>Kurs Teilnahme&shy;bestätigung</h3><p>Hier können Sie sich eine Teilnahmebestätigung mit Ihrem aktuellen Bearbeitungsstand in Prozent anzeigen lassen.</p><a href="#cert">Teilnahmebestätigung anzeigen</a></div>`;
  return h;
}
function bindSide(curCh,curAct){
  const re=()=>{$('.side').innerHTML=sidebar(curCh,curAct);bindSide(curCh,curAct)};
  $$('.side .tg').forEach(b=>b.onclick=()=>{if(b.dataset.ch)UI.openCh[b.dataset.ch]=!UI.openCh[b.dataset.ch];else UI.openUn[b.dataset.un]=!UI.openUn[b.dataset.un];re()});
  $$('.side .bm').forEach(b=>b.onclick=()=>{S.bm[b.dataset.bm]=!S.bm[b.dataset.bm];if(!S.bm[b.dataset.bm])delete S.bm[b.dataset.bm];S.bmT=Date.now();persist();re()});
}
function shell(tab,crumbs,main,curCh,curAct){
  stopAudio();
  const p=pct();
  $('#app').innerHTML=`<header><div class="wrap"><div class="hdr"><a class="brand" href="#home"><span class="mark">DW</span><span><small>DEUTSCHWERK</small>LERNPLATTFORM</span></a><div class="hr"><span title="Mitteilungen">🔔</span><span title="Nachrichten">💬</span><span class="av">T</span><span>DE ▾</span></div></div>
  <div class="sub"><div class="crumbs"><a href="#home">⌂</a>${crumbs.map(c=>'<span class="s">/</span>'+(c[1]?`<a href="${c[1]}">${esc(c[0])}</a>`:esc(c[0]))).join('')}</div><div class="tag">Üben. Verstehen. Sprechen.</div></div></div></header>
  <div class="wrap"><div class="prow"><span>Kursfortschritt:</span><div class="track"><div class="fill" style="width:${p}%">${p}%</div></div></div><div class="sync note" id="sync" role="status">${SYNC[CL.st]}</div>
  <div class="layout"><aside class="side">${sidebar(curCh,curAct)}</aside><main class="main"><div class="tabs"><a class="tab${tab==='kurs'?' on':''}" href="#home">Kurs</a><a class="tab${tab==='stat'?' on':''}" href="#stat">Meine Lernstatistik</a><a class="tab${tab==='prog'?' on':''}" href="#prog">Lernfortschritt</a></div><div id="view">${main}</div></main></div></div>
  <footer><div class="wrap"><div class="ft"><span>© 2026 DeutschWerk – eigenständiger Übungskurs (Demo), ohne Verbindung zu anderen Kursanbietern</span><span><a href="#es">Hilfe</a> | <a href="#vg">Vokabeln und Grammatik</a></span></div></div></footer>`;
  bindSide(curCh,curAct);
}
function cardHTML(href,imHTML,title,desc,st,extra){return `<a class="card" href="${href}">${imHTML}<div class="in"><h4>${esc(title)}</h4><div class="ds">${esc(desc)}</div>${extra||''}</div>${st?`<div class="sbar">${SICO[st]} ${STXT[st]}</div>`:''}</a>`}
const CRUMB0=[['Meine Kurse'],['DeutschWerk B1']];

/* ---------- Ansichten ---------- */
function vHome(){
  const first=ACTS.find(a=>!isDone(a.id))||ACTS[0];
  let h=`<div class="hero"><div class="pic" style="background:linear-gradient(135deg,#cfe9e2,#8fd0c0)">📗</div><div class="pan"><h2>DeutschWerk B1 – herzlich willkommen!</h2><a class="btn primary sm" href="#a-${first.id}">${pct()>0?'Weiterlernen':'Start'}</a></div></div>
  <p><b>Herzlich willkommen in Ihrem Übungskurs „DeutschWerk B1“!</b></p>
  <p>In 18 Kapiteln mit ${ACTS.length} Aktivitäten trainieren Sie Hören, Lesen, Schreiben, Sprechen, Wortschatz und Grammatik auf dem Niveau B1. Jedes Kapitel hat drei Lektionen und endet mit einem Kapiteltest.<br>Unter <a href="#es">„Erste Schritte“</a> finden Sie Hinweise zur Bedienung, unter <a href="#vg">„Vokabeln und Grammatik“</a> alle Wortlisten mit Beispielsätzen und die Grammatikübersichten.</p><p>Viel Spaß und Erfolg!</p>
  <div class="grid">`;
  h+=cardHTML('#es','<div class="im" style="background:linear-gradient(135deg,#e6edf0,#b8cbd4)">🧭</div>','Erste Schritte','Bevor es losgeht: So ist der Kurs aufgebaut, so funktionieren die Übungen und so sehen Sie Ihren Lernstand.');
  h+=cardHTML('#vg','<div class="im" style="background:linear-gradient(135deg,#f3ead2,#e2c887)">📚</div>','Vokabeln und Grammatik','Die Wortlisten der 18 Kapitel mit Beispielsätzen und Karteikarten und ein Überblick über Grammatik und Redemittel.');
  COURSE.forEach(c=>{h+=cardHTML('#c-'+c.n,pic(c,'im'),'Kapitel '+c.n+': '+c.t,c.d,chStat(c).st)});
  shell('kurs',CRUMB0,h+'</div>');
}
function donut(p){const r=52,c=2*Math.PI*r;return `<svg viewBox="0 0 140 140" width="170" height="170" role="img" aria-label="Kursfortschritt ${p} Prozent"><circle cx="70" cy="70" r="${r}" fill="none" stroke="#d7e9f3" stroke-width="9"/><circle cx="70" cy="70" r="${r}" fill="none" stroke="#3aa0d8" stroke-width="9" stroke-dasharray="${(c*p/100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 70 70)"/><text x="70" y="72" text-anchor="middle" font-size="28" font-weight="700" fill="#566065">${p}%</text><text x="70" y="90" text-anchor="middle" font-size="9" fill="#566065">Kursfortschritt</text></svg>`}
function radar(vals){
  const n=vals.length,cx=160,cy=118,R=66;const pt=(i,f)=>{const a=-Math.PI/2+i*2*Math.PI/n;return [(cx+R*f*Math.cos(a)).toFixed(1),(cy+R*f*Math.sin(a)).toFixed(1)]};
  let g='';[.25,.5,.75,1].forEach(f=>{g+=`<polygon points="${vals.map((_,i)=>pt(i,f).join(',')).join(' ')}" fill="none" stroke="#dde3e6"/>`});
  vals.forEach((v,i)=>{const e=pt(i,1);g+=`<line x1="${cx}" y1="${cy}" x2="${e[0]}" y2="${e[1]}" stroke="#dde3e6"/>`;const l=pt(i,1.42);g+=`<text x="${l[0]}" y="${l[1]}" text-anchor="middle" font-size="11" fill="#2b7fc3">${v.k}</text><text x="${l[0]}" y="${(+l[1]+13).toFixed(1)}" text-anchor="middle" font-size="11" fill="#2b7fc3">${Math.round(v.v*100)}%</text>`});
  g+=`<polygon points="${vals.map((v,i)=>pt(i,Math.max(.04,v.v)).join(',')).join(' ')}" fill="rgba(23,143,122,.45)" stroke="#178f7a"/>`;
  return `<svg viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="Kenntnisse nach Fertigkeit">${g}</svg>`}
function timeChart(){
  const days=[];const now=Date.now();for(let i=13;i>=0;i--){const d=new Date(now-i*864e5);const k=d.toISOString().slice(0,10);days.push({l:d.getDate()+'.'+(d.getMonth()+1)+'.',m:(S.time[k]||0)/60})}
  const max=Math.max(30,...days.map(d=>d.m));let g='';
  [0,.5,1].forEach(f=>{const y=140-f*120;g+=`<line x1="46" y1="${y}" x2="600" y2="${y}" stroke="#e6eaed"/><text x="40" y="${y+4}" text-anchor="end" font-size="10" fill="#566065">${Math.round(max*f)} min</text>`});
  days.forEach((d,i)=>{const x=54+i*39,hh=120*d.m/max;g+=`<rect x="${x}" y="${(140-hh).toFixed(1)}" width="24" height="${hh.toFixed(1)}" fill="#a99a35"/><text x="${x+12}" y="156" text-anchor="middle" font-size="9" fill="#566065">${d.l}</text>`});
  return `<svg viewBox="0 0 610 165" style="width:100%;max-width:610px" role="img" aria-label="Zeit im Kurs pro Tag">${g}</svg>`}
function vStat(){
  const order=['Hören','Wortschatz','Grammatik','Lesen','Schreiben','Redemittel','Sprechen'];const sk={};order.forEach(k=>sk[k]={n:0,s:0});
  ACTS.forEach(a=>{let k=skillOf(a);if(k==='Test')k='Grammatik';if(!sk[k])return;sk[k].n++;if(isDone(a.id))sk[k].s+=rec(a.id).best});
  const tot=Object.values(S.time).reduce((n,x)=>n+x,0);const hh=Math.floor(tot/3600),mm=Math.floor(tot%3600/60);
  const bms=Object.keys(S.bm).filter(id=>S.bm[id]&&BYID[id]);
  const weak=ACTS.filter(a=>isDone(a.id)&&rec(a.id).best<.6).slice(0,5);const next=ACTS.find(a=>!isDone(a.id));
  const h=`<div class="dash2"><div><h2 class="cht">◎ Fortschritt</h2><div style="text-align:center">${donut(pct())}</div></div><div><h2 class="cht">✪ Kenntnisse</h2><div style="text-align:center">${radar(order.map(k=>({k,v:sk[k].n?sk[k].s/sk[k].n:0})))}</div></div></div>
  <hr><div class="dhead"><h2 class="cht">◷ Zeit im Kurs</h2><span class="note">Zeit im Kurs gesamt: <b>${hh}:${String(mm).padStart(2,'0')}</b> Std.</span></div>${timeChart()}
  <hr><h2 class="cht">☆ Lesezeichen</h2>${bms.length?'<ul>'+bms.map(id=>`<li><a href="#a-${id}">Kapitel ${BYID[id].ch.n}: ${esc(BYID[id].t)}</a></li>`).join('')+'</ul>':'<p>Keine Lesezeichen angelegt</p>'}
  <hr><h2 class="cht">✎ Lernempfehlungen</h2>${weak.length?'<p>Diese Aktivitäten sollten Sie wiederholen:</p><ul>'+weak.map(a=>`<li><a href="#a-${a.id}">Kapitel ${a.ch.n}: ${esc(a.t)}</a> – bisher ${Math.round(rec(a.id).best*100)} %</li>`).join('')+'</ul>':next?`<p>Nächste Aktivität: <a href="#a-${next.id}">Kapitel ${next.ch.n}: ${esc(next.t)}</a></p>`:'<p>Keine Empfehlungen – Sie haben alles bearbeitet.</p>'}
  <hr><p><button class="btn ghost" id="reset">Lernstand zurücksetzen</button> <span class="note" id="resetmsg"></span></p>`;
  shell('stat',CRUMB0.concat([['Meine Lernstatistik']]),h);
  const rs=$('#reset');let armed=false;rs.onclick=()=>{if(!armed){armed=true;rs.textContent='Wirklich alles löschen? Noch einmal klicken';$('#resetmsg').textContent='Der gesamte Lernstand wird gelöscht – in diesem Browser und, falls verbunden, in Ihrem Konto.';return}S=blank();S.rs=S.bmT=Date.now();persist();route()};
}
function vProg(){
  const done=ACTS.filter(a=>isDone(a.id));const avg=done.length?(100*done.reduce((n,a)=>n+rec(a.id).best,0)/done.length).toFixed(1).replace('.',','):'–';
  let h=`<h2 class="cht">Lernfortschritt</h2><p>${new Date().toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'})} / A ${pct()}% / B ${avg}</p><p class="note"><b>B</b> Bewertung (bester Versuch) · <b>A</b> Abschluss · <b>V</b> Versuche · <b>LV</b> Letzter Versuch</p>`;
  COURSE.forEach(c=>{const s=chStat(c);
    h+=`<details class="pg"${s.st==='prog'?' open':''}><summary>Kapitel ${c.n}: ${esc(c.t)} <span class="note">${s.d} / ${s.n} · ${STXT[s.st]}</span></summary><table class="vt"><tr><th></th><th>B</th><th>A</th><th>V</th><th>LV</th></tr>`;
    c.units.forEach(u=>{h+=`<tr><th colspan="5">${esc(u.t)}</th></tr>`;u.acts.forEach(a=>{const r=S.a[a.id];const n=tries(a.id);const la=n&&r.att.length?r.att[r.att.length-1].d:0;
      h+=`<tr><td><a href="#a-${a.id}">${esc(a.t)}</a> <span class="note">${skillOf(a)}</span></td><td>${n?Math.round(r.best*100)+' %':'–'}</td><td>${n?'✓':'○'}</td><td>${n}</td><td>${la?new Date(la).toLocaleDateString('de-DE'):'–'}</td></tr>`})});
    h+='</table></details>'});
  shell('prog',CRUMB0.concat([['Lernfortschritt']]),h);
}
function vChapter(c){
  UI.openCh[c.n]=true;
  const first=chActs(c).find(a=>!isDone(a.id))||c.units[0].acts[0];
  let h=`<div class="hero">${pic(c,'pic')}<div class="pan" style="background:var(--slate)"><h2>Kapitel ${c.n}: ${esc(c.t)}</h2><a class="btn primary sm" href="#a-${first.id}">${first===c.units[0].acts[0]?'Erste Aktivität':'Weiterlernen'}</a></div></div><p>${esc(c.d)}</p><p class="note">Grammatik und Redemittel: ${c.g.map(g=>esc(g[0])).join(' · ')} — <a href="#vg-${c.n}">Wortliste (${c.words} Wörter) und Grammatik zu diesem Kapitel</a></p><div class="grid">`;
  c.units.forEach((u,i)=>{const done=u.acts.filter(a=>isDone(a.id));const r=done.length?done.reduce((n,a)=>n+rec(a.id).best,0)/u.acts.length:0;
    h+=cardHTML('#a-'+(u.acts.find(a=>!isDone(a.id))||u.acts[0]).id,`<div class="im" style="background:linear-gradient(135deg,hsl(${hue(c.n)+i*25},50%,80%),hsl(${hue(c.n)+i*25+30},55%,66%))">${u.icon||c.icon}</div>`,'Lektion '+(i+1)+': '+u.t,u.d||'',null,`<div class="stars" title="${done.length} von ${u.acts.length} Aktivitäten">${starStr(starsOf(r))} <span class="note">${done.length}/${u.acts.length}</span></div>`)});
  shell('kurs',[['Meine Kurse','#home'],['Kapitel '+c.n+': '+c.t]],h+'</div>',c);
}
function vAct(a){
  const c=a.ch;UI.openCh[c.n]=true;UI.openUn[a.unit.id]=true;
  const i=ACTS.indexOf(a),pv=ACTS[i-1],nx=ACTS[i+1];const au=audioOf(a);
  const h=`<h2 class="cht">Kapitel ${c.n}: ${esc(c.t)}</h2>
  <div class="anav"><a class="sq${pv?'':' off'}" href="${pv?'#a-'+pv.id:'#home'}" title="vorherige Aktivität" aria-label="vorherige Aktivität">‹</a><h3>${esc(a.t)}</h3><a class="sq${nx?'':' off'}" href="${nx?'#a-'+nx.id:'#home'}" title="Nächste Aktivität" aria-label="Nächste Aktivität">›</a></div>
  <div class="skill">${skillOf(a)}</div>
  ${a.h?`<details class="hint"><summary>Grammatik-Hilfe</summary>${a.h}</details>`:''}
  ${au?playerHTML(au,a.k==='dik'||a.nt):''}${a.r?`<div class="passage">${para(a.r)}</div>`:''}${a.pic||''}
  <p class="instr">${esc(a.q||INSTR[a.k])}</p>
  ${TYPED[a.k]?kbHTML():''}<div class="ex" id="ex">${R[a.k](a)}</div><div class="fb" id="fb"></div><div class="note" id="msg" role="status"></div>
  <div class="actions" id="acts"></div>
  ${a.k==='info'?'':'<button class="btn ghost" id="hist">Vergangene Versuche anzeigen</button><div id="histbox"></div>'}`;
  shell('kurs',[['Meine Kurse','#home'],['Kapitel '+c.n+': '+c.t,'#c-'+c.n],[a.t]],h,c,a);
  const ex=$('#ex');if(au)bindPlayer($('#view'),au,a.k==='dik'||a.raw);bindDnD(ex);
  let lastF=null;ex.addEventListener('focusin',e=>{if(e.target.matches('input[type=text],textarea'))lastF=e.target});
  $$('.kb button').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const f=lastF&&ex.contains(lastF)?lastF:$('input[type=text],textarea',ex);if(!f||f.disabled)return;
    const s=f.selectionStart==null?f.value.length:f.selectionStart,e2=f.selectionEnd==null?s:f.selectionEnd;f.value=f.value.slice(0,s)+b.dataset.c+f.value.slice(e2);f.focus();try{f.setSelectionRange(s+1,s+1)}catch(x){}f.dispatchEvent(new Event('input',{bubbles:true}))}});
  const wc=()=>{const ta=$('textarea',ex);if(ta&&a.k==='write')ta.oninput=()=>{$('.wc',ex).textContent=(ta.value.trim().match(/\S+/g)||[]).length}};
  const acts=$('#acts');
  function fresh(){ex.classList.remove('locked');$$('input,select,textarea',ex).forEach(x=>x.disabled=false);$('#fb').innerHTML='';$('#msg').textContent='';wc();
    acts.innerHTML=a.k==='info'?(nx?`<a class="btn primary" href="#a-${nx.id}">Weiter</a>`:''):'<button class="btn primary" id="save">Speichern</button>';
    const sv=$('#save');if(sv)sv.onclick=save}
  function save(){
    const ta=$('textarea',ex);
    if(a.k==='write'&&(ta.value.trim().match(/\S+/g)||[]).length<5){$('#msg').textContent='Bitte schreiben Sie zuerst Ihren Text.';return}
    $('#msg').textContent='';
    const [g,m]=G[a.k](ex,a);const r=g/m;const n0=tries(a.id);const rc=rec(a.id);rc.att.push({d:Date.now(),s:r});if(rc.att.length>20)rc.att.shift();rc.n=n0+1;rc.best=Math.max(rc.best,r);persist();
    ex.classList.add('locked');$$('input,select,textarea',ex).forEach(x=>x.disabled=true);
    let fb;
    if(a.k==='write'||a.k==='speak')fb=`<div class="fbox"><b>Gespeichert.</b> Vergleichen Sie mit der Beispiellösung.</div><div class="model"><b>Beispiellösung</b>${para(esc(a.m))}<button type="button" class="btn ghost" id="say">▶ Beispiel anhören</button></div>`;
    else fb=`<div class="fbox"><b>Sie haben ${g} von ${m} Punkten erreicht.</b> <span class="stars">${starStr(starsOf(r))}</span><br>${r===1?'Sehr gut – alles richtig!':r>=.6?'Gut gemacht. Sehen Sie sich die markierten Stellen noch einmal an.':'Versuchen Sie es noch einmal – die Lösung, die Grammatik-Hilfe und das Transkript helfen Ihnen.'}</div>`;
    $('#fb').innerHTML=fb;
    const say=$('#say');if(say)say.onclick=()=>sayText(a.m);
    acts.innerHTML=`<button class="btn ghost" id="again">Wiederholen</button>${(a.k==='write'||a.k==='speak')?'':'<button class="btn ghost" id="solve">Lösung anzeigen</button>'}${nx?`<a class="btn primary" href="#a-${nx.id}">Weiter</a>`:''}`;
    $('#again').onclick=()=>{ex.innerHTML=R[a.k](a);fresh()};
    const so=$('#solve');if(so)so.onclick=()=>{clearMarks(ex);SOLVE[a.k](ex,a);if(a.k==='gap'||a.k==='dik')$$('input[data-a]',ex).forEach(x=>x.classList.add('ok'));if(a.k==='sel')$$('select',ex).forEach(x=>x.classList.add('ok'));so.disabled=true};
    $('.fill').style.width=pct()+'%';$('.fill').textContent=pct()+'%';$('.side').innerHTML=sidebar(c,a);bindSide(c,a);
  }
  fresh();
  if(a.k==='info'&&!isDone(a.id)){const rc=rec(a.id);rc.att.push({d:Date.now(),s:1});rc.n=1;rc.best=1;persist()}
  const hb=$('#hist');if(hb)hb.onclick=()=>{const rc=S.a[a.id];const box=$('#histbox');if(box.innerHTML){box.innerHTML='';return}const n=tries(a.id),off=rc?n-rc.att.length:0;
    box.innerHTML=`<p style="text-align:center">Bewertungsmethode: Bester Versuch${n?' – bisher '+n+(n===1?' Versuch':' Versuche')+', bestes Ergebnis '+Math.round(rc.best*100)+' %':''}</p><table class="vt"><tr><th>Versuch</th><th>Status</th><th>Ergebnis</th></tr>${rc&&rc.att.length?rc.att.map((t,i)=>`<tr><td>${off+i+1}</td><td>Beendet<br><span class="note">Abgeschlossen ${new Date(t.d).toLocaleString('de-DE')}</span></td><td>${Math.round(t.s*100)} % ${starStr(starsOf(t.s))}</td></tr>`).join(''):'<tr><td colspan="3">Noch kein Versuch.</td></tr>'}</table>`};
  window.__ex={a,save,solve:()=>SOLVE[a.k]($('#ex'),a)};
}
function vVG(n){
  let h=`<h2 class="cht">Vokabeln und Grammatik</h2><p>Wählen Sie ein Kapitel: ${COURSE.map(c=>`<a href="#vg-${c.n}">${c.n}</a>`).join(' · ')}</p>`;
  const c=COURSE.find(c=>c.n===n);let cards=[];
  if(c){c.vb.forEach(b=>b.forEach(v=>cards.push(v)));c.vx.forEach(v=>cards.push(v));c.vi.forEach(v=>cards.push([v[0],v[1]]));
    h+=`<h3>Kapitel ${c.n}: ${esc(c.t)}</h3><h4>Karteikarten</h4><div class="fc" id="fc" role="button" tabindex="0"></div><p style="text-align:center"><button class="btn ghost" id="fcp" aria-label="zurück">‹</button> <span id="fcn"></span> <button class="btn ghost" id="fcx" aria-label="weiter">›</button></p>
    <h4>Lernwortschatz (${c.words} Wörter)</h4>${c.vb.map((b,i)=>`<h5 class="vh">Lektion ${i+1}: ${esc(c.units[i]?c.units[i].t:'')}</h5><table class="vt"><tr><th>Deutsch</th><th>Englisch</th><th>Beispiel</th></tr>${b.map(v=>`<tr><td>${esc(v[0])}</td><td>${esc(v[1])}</td><td>${exShow(v[2])}</td></tr>`).join('')}</table>`).join('')}
    ${c.vx.length?`<h5 class="vh">Weitere Wörter aus den Texten</h5><table class="vt"><tr><th>Deutsch</th><th>Englisch</th></tr>${c.vx.map(v=>`<tr><td>${esc(v[0])}</td><td>${esc(v[1])}</td></tr>`).join('')}</table>`:''}
    ${c.vi.length?`<h5 class="vh">Bildwörter aus Lektion 1</h5><table class="vt"><tr><th>Bild</th><th>Deutsch</th><th>Englisch</th></tr>${c.vi.map(v=>`<tr><td><span role="img" aria-label="Bild">${v[2]}</span></td><td>${esc(v[0])}</td><td>${esc(v[1])}</td></tr>`).join('')}</table>`:''}
    <h4>Grammatik und Redemittel</h4>${c.g.map(g=>`<details class="hint" open><summary>${esc(g[0])}</summary>${g[1]}</details>`).join('')}`}
  else h+=`<table class="vt"><tr><th>Kapitel</th><th>Grammatik und Redemittel</th><th>Wörter</th></tr>${COURSE.map(c=>`<tr><td><a href="#vg-${c.n}">Kapitel ${c.n}: ${esc(c.t)}</a></td><td>${c.g.map(g=>esc(g[0])).join(' · ')}</td><td>${c.words}</td></tr>`).join('')}<tr><th colspan="2">Lernwortschatz gesamt</th><th>${COURSE.reduce((s,c)=>s+c.words,0)}</th></tr></table>`;
  h+=`<div class="passage"><p><b>Hinweis:</b> Wortlisten, Beispielsätze und Grammatikübersichten wurden eigens für diesen Übungskurs geschrieben. Jedes Wort der Lektionslisten wird im Kurs mindestens zweimal trainiert: beim Zuordnen der Bedeutung und im Satz (geschrieben oder gehört); ausgewählte Nomen zusätzlich mit dem Artikel. Die Bildwörter üben Sie in der ersten Aktivität jedes Kapitels.</p></div>`;
  shell('kurs',[['Meine Kurse','#home'],['Vokabeln und Grammatik',c?'#vg':null]].concat(c?[['Kapitel '+c.n]]:[]),h);
  if(c&&cards.length){let i=0,back=false;const fc=$('#fc');const show=()=>{const v=cards[i];fc.innerHTML=back?`<div><b>${esc(v[1])}</b>${v[2]?`<div class="fex">${exShow(v[2])}</div>`:''}</div>`:esc(v[0]);$('#fcn').textContent=(i+1)+' / '+cards.length};fc.onclick=()=>{back=!back;show()};fc.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();back=!back;show()}};$('#fcp').onclick=()=>{i=(i+cards.length-1)%cards.length;back=false;show()};$('#fcx').onclick=()=>{i=(i+1)%cards.length;back=false;show()};show()}
}
function vES(){
  shell('kurs',[['Meine Kurse','#home'],['Erste Schritte']],`<h2 class="cht">Erste Schritte</h2>
  <h3>Aufbau des Kurses</h3><p>Der Kurs hat 18 Kapitel mit insgesamt ${ACTS.length} Aktivitäten und einem Lernwortschatz von ${COURSE.reduce((s,c)=>s+c.words,0)} Wörtern. Jedes Kapitel besteht aus drei Lektionen. In jeder Lektion wechseln sich Hör- und Lesetexte, Grammatik, Redemittel, Wortschatztraining sowie Schreib- und Sprechaufgaben ab. Am Ende von Lektion 3 steht der Kapiteltest.</p>
  <h3>Navigation</h3><p>Links sehen Sie die Kursstruktur. Mit <b>+</b> öffnen Sie ein Kapitel und seine Lektionen. Ein Haken ✓ zeigt erledigte Aktivitäten, mit ☆ setzen Sie ein Lesezeichen. In einer Aktivität blättern Sie mit den Pfeilen ‹ › weiter. Oben wechseln Sie zwischen <b>Kurs</b>, <b>Meine Lernstatistik</b> und <b>Lernfortschritt</b>.</p>
  <h3>Übungstypen</h3><table class="vt"><tr><th>Typ</th><th>So geht es</th></tr>
  <tr><td>Auswählen</td><td>Kreuzen Sie die passenden Aussagen an oder wählen Sie eine Antwort.</td></tr>
  <tr><td>Lücken</td><td>Schreiben Sie das fehlende Wort in das Feld oder wählen Sie es aus der Liste. Die Buchstaben ä, ö, ü und ß können Sie über die kleine Leiste über der Übung einfügen.</td></tr>
  <tr><td>Ziehen und ablegen</td><td>Ziehen Sie ein Kärtchen mit der Maus oder dem Finger in die Lücke, zum Bild oder in die passende Gruppe. Alternativ: Kärtchen antippen, dann das Ziel antippen. Ein Klick auf ein abgelegtes Kärtchen legt es zurück.</td></tr>
  <tr><td>Hören</td><td>Starten Sie den Hörtext mit ▶. Die Texte werden von einer Computerstimme gesprochen; bei Hörübungen können Sie das Transkript aufklappen. Beim Lückendiktat sehen Sie den Text erst in der Lösung.</td></tr>
  <tr><td>Schreiben / Sprechen</td><td>Bearbeiten Sie die Aufgabe frei und vergleichen Sie danach mit der Beispiellösung.</td></tr></table>
  <h3>Speichern und Bewertung</h3><p>Mit <b>Speichern</b> beenden Sie einen Versuch. Sie sehen sofort, was richtig und was falsch ist, und bekommen bis zu drei Sterne. Sie können jede Aktivität beliebig oft wiederholen – es zählt der beste Versuch. Unter „Vergangene Versuche anzeigen“ finden Sie Ihre Versuche.</p>
  <h3>Häufige Fragen</h3><p><b>Wo wird mein Lernstand gespeichert?</b> Immer im Speicher dieses Browsers. Wenn die Seite mit Ihrem Konto verbunden ist (Anzeige unter dem Fortschrittsbalken: „im Konto gesichert“), wird der Lernstand zusätzlich dort gesichert und ist auf Ihren anderen Geräten verfügbar. Sonst beginnen Sie auf einem anderen Gerät neu.<br><b>Ich höre nichts.</b> Prüfen Sie die Lautstärke. Wenn keine Sprachausgabe verfügbar ist, nutzen Sie das Transkript.<br><b>Zählt die Groß- und Kleinschreibung?</b> In Lücken wird die Schreibung der Buchstaben geprüft, Groß- und Kleinschreibung nicht.</p>
  <p><a class="btn primary" href="#a-${ACTS[0].id}">Zur ersten Aktivität</a></p>`);
}
function vCert(){
  shell('kurs',[['Meine Kurse','#home'],['Teilnahmebestätigung']],`<div style="border:3px double var(--slate);padding:40px;text-align:center"><h2>Teilnahmebestätigung</h2><p>${TITLE}</p><p style="font-size:40px;color:var(--pri);margin:10px 0"><b>${pct()} %</b></p><p>Bearbeitungsstand am ${new Date().toLocaleDateString('de-DE')}<br>${ACTS.filter(a=>isDone(a.id)).length} von ${ACTS.length} Aktivitäten abgeschlossen</p><p class="note">Übungskurs (Demo) – kein offizielles Sprachzertifikat.</p></div>`);
}
function route(keep){
  const h=location.hash.replace(/^#/,'');let m;
  if((m=h.match(/^c-(\d+)$/))&&COURSE.find(c=>c.n==m[1]))vChapter(COURSE.find(c=>c.n==m[1]));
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
  const m=location.hash.match(/^#a-([a-z0-9]+)$/),a=m&&BYID[m[1]];
  if(a){const f=$('.fill');if(f){f.style.width=pct()+'%';f.textContent=pct()+'%'}const sd=$('.side');if(sd){sd.innerHTML=sidebar(a.ch,a);bindSide(a.ch,a)}}
  else route(true);
}
window.addEventListener('hashchange',()=>route());
window.DW={COURSE,ACTS,BYID,S:()=>S,G,SOLVE,skillOf,CL,toCloud,fromCloud,mergeIn};
route();
})();
