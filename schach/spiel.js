// Schach 1 gegen 1. Regeln, Brett, Figuren und Computergegner stammen aus Chess Arc (GPL v3, siehe LICENSE).
// Im Spielstand stehen nur die Züge (g.m, z. B. "e2e4"), jeder Browser baut die Stellung daraus selbst auf.
import{Chess}from'./chess.js';
import{Board,pimg}from'./board.js';
import{Engine}from'./engine.js';
import{pickMove,botSearch}from'./bot.js';
const FARBE={w:'Weiß',b:'Schwarz'},GEGEN={w:'b',b:'w'},WERT={p:1,n:3,b:3,r:5,q:9};
const da=id=>{const p=P(id);return !!p&&p.on&&!p.weg};
const name=id=>S.pl.find(p=>p.id===id)?.name||'?';
const teile=m=>({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]});

/* ---------- Stellung aus der Zugliste ---------- */
class Partie{
 constructor(){this.neu()}
 neu(){this.c=new Chess();this.m=[];this.z=[];this.fens=[this.c.fen()]}
 stell(liste){
  if(this.m.length>liste.length||this.m.some((x,i)=>x!==liste[i]))this.neu();
  for(const m of liste.slice(this.m.length)){this.z.push(this.c.move(teile(m)));this.m.push(m);this.fens.push(this.c.fen())}
  return this;
 }
}
const spiel=new Partie(),sicht=new Partie(); // spiel: beim Admin, sicht: Anzeige
const deutsch=s=>s.replace(/[NBRQ]/g,x=>({N:'S',B:'L',R:'T',Q:'D'})[x]);

/* ---------- Computergegner ---------- */
let motor=null,denkt='';
const starteMotor=()=>motor??=new Promise(ok=>{
 let w;const aus=()=>{w?.terminate();ok(null)},t=setTimeout(aus,15000);
 try{w=new Worker('stockfish.js')}catch{return aus()}
 const en=new Engine({postMessage:m=>w.postMessage(m),set onmessage(f){w.onmessage=f}});
 w.onerror=()=>{clearTimeout(t);aus()};en.ready.then(()=>{clearTimeout(t);ok(en)});
});
async function botZug(p){
 const g=H.g,z=H.z,elo=H.cfg.b,ab=Date.now(),liste=[...g.m];denkt=H.rd+'-'+z;
 try{
  const en=await starteMotor(),r=en?await en.search({moves:liste,...botSearch(elo),movetime:1500}):{lines:[]};
  const m=pickMove(new Partie().stell(liste).c,r.lines,elo);
  const pause=liste.length<8?600+Math.random()*700:900+Math.random()*1800;
  const eilig=H.end&&H.end-Date.now()<20000;
  await new Promise(ok=>setTimeout(ok,Math.max(0,(eilig?300:pause)-(Date.now()-ab))));
  if(H?.g===g&&H.z===z&&g.ph==='spiel')botTut(p,{zug:m.lan});
 }finally{denkt=''}
}

/* ---------- Spiel ---------- */
let brett=null,blick=null,dreh=false,gezeigt='',gehoert='',sicher=0; // blick: angesehener früherer Zug, null = aktuelle Stellung
starte({
 key:'schach',titel:'Schach',min:2,
 regeln:['Zwei spielen gegeneinander, alle anderen schauen live zu.','Zieh die Figur mit der Maus oder klick erst die Figur und dann das Feld an.','Es gelten die normalen Schachregeln, auch Rochade, Schlagen im Vorbeigehen und Umwandlung.','Mit Bedenkzeit verliert, wessen Uhr abläuft. Die Uhren starten nach dem ersten Zug von beiden.'],
 opts:[{k:'t',t:'Minuten pro Spieler',a:[[0,'ohne'],[3,'3'],[5,'5'],[10,'10'],[15,'15']],d:10},
  {k:'i',t:'Zuschlag pro Zug',a:[[0,'keiner'],[2,'2 s'],[5,'5 s'],[10,'10 s']],d:0},
  {k:'f',t:'Deine Farbe',a:[[0,'Zufall'],[1,'Weiß'],[2,'Schwarz']],d:0},
  {k:'b',t:'Stärke, falls ein Bot mitspielt',a:[[600,'leicht'],[1100,'mittel'],[1700,'schwer']],d:1100}],
 // ---------- Ablauf (nur beim Admin)
 neu(){
  const l=H.pl.filter(p=>p.on&&!p.weg).sort((a,b)=>(b.id===me)-(a.id===me)||!!a.bot-!!b.bot).map(p=>p.id),x=H.cfg.f||1+(Math.random()*2|0);
  H.g={w:x===1?l[0]:l[1],b:x===1?l[1]:l[0],nr:0,m:[]};
  l.length>2?this.wahl():this.los();
 },
 wahl(){rein();phase('wahl',0)},
 los(){
  const g=H.g;if(!da(g.w)||!da(g.b)||g.w===g.b)return;
  if(g.nr++)H.rd++;rein();spiel.neu();
  Object.assign(g,{m:[],remis:null,rev:{},gew:'',grund:'',uhr:{w:H.cfg.t*60000,b:H.cfg.t*60000}});phase('spiel',0);
 },
 ende(gew,grund){
  const g=H.g;if(H.end)g.uhr[spiel.stell(g.m).c.turn()]=Math.max(0,H.end-Date.now());
  g.gew=gew;g.grund=grund;g.remis=null;const l=[P(g.w),P(g.b)].filter(Boolean);
  gew?punkte(P(g[gew]),1):l.forEach(p=>punkte(p,.5));
  siegMelden(H,l,p=>+(p.id===g[gew]));phase('ende',0);
  for(const p of l)if(p.bot)g.rev[p.id]=1;
 },
 act(p,a){
  const g=H.g,admin=p.id===me,c=p.id===g.w?'w':p.id===g.b?'b':'';
  if(admin&&a.wahl&&(g.ph==='ende'||g.ph==='spiel'&&!(da(g.w)&&da(g.b))))return this.wahl();
  if(g.ph==='wahl'){if(!admin)return;
   if(a.los)this.los();
   else if((a.sitz==='w'||a.sitz==='b')&&P(a.id)){const o=GEGEN[a.sitz];if(g[o]===a.id)g[o]=g[a.sitz];g[a.sitz]=a.id}
  }else if(g.ph==='spiel'&&c){
   const s=spiel.stell(g.m).c;
   if(a.auf)return this.ende(GEGEN[c],`${p.name} hat aufgegeben.`);
   if(a.remis){if(g.remis===GEGEN[c])this.ende('','Beide sind mit Remis einverstanden.');else if(!P(g[GEGEN[c]])?.bot)g.remis=c;return}
   if(a.nein){if(g.remis===GEGEN[c])g.remis=null;return}
   if(typeof a.zug!=='string'||s.turn()!==c)return;
   let m;try{m=s.move(teile(a.zug))}catch{return}
   spiel.neu();g.m.push(m.lan);const n=spiel.stell(g.m).c;
   if(H.end)g.uhr[c]=Math.max(100,H.end-Date.now())+H.cfg.i*1000;
   if(g.remis===GEGEN[c])g.remis=null;               // weitergezogen heißt abgelehnt
   if(n.isCheckmate()){H.end=0;return this.ende(c,'Schachmatt.')}
   const r=n.isStalemate()?'Patt: Es gibt keinen Zug mehr.':n.isInsufficientMaterial()?'Mit diesen Figuren ist kein Matt möglich.':n.isThreefoldRepetition()?'Dreimal dieselbe Stellung.':n.isDrawByFiftyMoves()?'50 Züge ohne Schlagen und ohne Bauernzug.':'';
   if(r){H.end=0;return this.ende('',r)}
   phase('spiel',H.cfg.t&&g.m.length>1?g.uhr[n.turn()]/1000:0);
  }else if(g.ph==='ende'&&c&&a.rev){g.rev[p.id]=1;if(g.rev[g.w]&&g.rev[g.b]&&da(g.w)&&da(g.b)){[g.w,g.b]=[g.b,g.w];this.los()}}
 },
 fertig:()=>false,
 weiter(){},
 zeit(){
  const g=H.g;if(g.ph!=='spiel'||!H.end)return;
  const c=spiel.stell(g.m).c.turn(),o=GEGEN[c],rest=spiel.c.board().flat().filter(f=>f&&f.color===o&&f.type!=='k'),matt=rest.length>1||rest.some(f=>!'nb'.includes(f.type));
  matt?this.ende(o,`Die Zeit von ${P(g[c])?.name||FARBE[c]} ist abgelaufen.`):this.ende('',`Zeit abgelaufen, aber ${FARBE[o]} kann nicht mehr mattsetzen.`);
 },
 max:10,
 bot(){const g=H.g;if(g?.ph!=='spiel'||denkt)return;const p=P(g[spiel.stell(g.m).c.turn()]);if(p?.bot)botZug(p)},
 sicht(){const{ph,w,b,nr,m,remis,rev,gew,grund,uhr}=H.g;return{ph,w,b,nr,m,remis,rev,gew,grund,uhr}},
 // ---------- Anzeige
 zeige(){
  const g=S.g,host=role==='host';
  if(g.ph==='wahl')return `<div class="bar">${zurueck()}<h1 class="q">${host?'Wer spielt gegen wen?':'Gleich geht es los'}</h1></div>
   <ul class="who wahl2">${S.pl.map(p=>{const s=x=>host?`<button class="${x==='b'?'s':''}" data-sitz="${x}" data-id="${e(p.id)}" aria-pressed="${g[x]===p.id}">${FARBE[x]}</button>`:g[x]===p.id?`<b>${FARBE[x]}</b>`:'';return `<li>${face(p.f)}<span>${e(p.name)}${p.id===me?' (du)':''}${p.on&&!p.weg?'':' – weg'}</span>${s('w')}${s('b')}</li>`}).join('')}</ul>
   <div class="fuss">${host?`<span class="sub">Alle anderen schauen zu.</span><button id="b-start" class="main" ${[g.w,g.b].every(x=>S.pl.some(p=>p.id===x&&p.on&&!p.weg))?'':'disabled'}>Partie starten</button>`:'<span class="bad">Der Admin wählt die beiden Spieler aus.</span>'}</div>`;
  const s=this.stand(),c=s.c.turn(),ich=g.w===me?'w':g.b===me?'b':'',unten=this.unten(),end=g.ph==='ende',weg=[g.w,g.b].filter(x=>{const p=S.pl.find(p=>p.id===x);return !p?.on||p.weg});
  const titel=end?(g.gew?`${e(name(g[g.gew]))} gewinnt`:'Remis'):c===ich?`Du bist am Zug${s.c.inCheck()?': Schach!':''}`:`${e(name(g[c]))} ist am Zug${s.c.inCheck()?': Schach!':''}`;
  const karte=(x,wo)=>{const p=S.pl.find(p=>p.id===g[x]),ab=weg.includes(g[x]);return `<div class="sp ${wo} ${!end&&c===x?'an':''}">${face(p?.f||0)}<div><b>${e(p?.name||'?')}${g[x]===me?' (du)':''}</b><small>${ab?'gerade nicht da':this.beute(s.c,x)}</small></div>${S.cfg.t?`<span class="uhr" id="u-${x}">${uhrText(x)}</span>`:p?.pts?`<em class="uhr">${zahl(p.pts,1)}</em>`:''}</div>`};
  const n=blick??s.m.length,zg=k=>s.z[k]?`<button data-blick="${k+1}" aria-current="${n===k+1}">${e(deutsch(s.z[k].san))}</button>`:'<i></i>';
  const schau=S.pl.filter(p=>p.on&&p.id!==g.w&&p.id!==g.b&&!p.bot).map(p=>p.name+(p.id===me?' (du)':''));
  return `<div class="bar">${zurueck()}<h1 class="q">${titel}</h1></div><div class="partie"><div id="brett" class="board ${this.darf()?'zug':''}" data-fest></div><aside class="seite">${karte(GEGEN[unten],'oben')}
  <div class="zuege" id="liste">${s.m.length?s.m.map((_,k)=>k%2?'':`<span>${k/2+1}.</span>${zg(k)}${zg(k+1)}`).join(''):`<p>${ich?`Du spielst ${FARBE[ich]}.`:'Du schaust zu.'} Weiß beginnt.</p>`}</div>
  ${end?`<div class="erg"><b>${g.gew?`${FARBE[g.gew]} gewinnt`:'Unentschieden'}</b>${e(g.grund)}</div>`:''}
  <div class="kn">${blick!=null?'<button id="b-jetzt" class="breit blau">Zurück zur aktuellen Stellung</button>':''}${this.knoepfe(g,ich,end,host,weg)}</div>
  ${schau.length?`<p class="zusch">Zuschauer: ${e(schau.join(', '))}</p>`:''}${karte(unten,'unten')}</aside></div>`;
 },
 knoepfe(g,ich,end,host,weg){
  const o=GEGEN[ich];
  if(end)return (ich?(g.rev[me]?`<p class="bad">Warte auf ${e(name(g[o]))} …</p>`:`<button id="b-rev" class="main breit">${g.rev[g[o]]&&!S.pl.find(p=>p.id===g[o])?.bot?'Revanche annehmen':'Revanche'}</button>`):'')+(host?`<button id="b-wahl">Spieler wählen</button><button id="b-lobby">Einstellungen</button>`:ich?'':'<p class="bad">Gleich geht es weiter.</p>');
  let t='';
  if(ich&&g.remis===o)t+=`<p class="bad">${e(name(g[o]))} bietet Remis an.</p><button id="b-remis" class="blau">Annehmen</button><button id="b-nein">Ablehnen</button>`;
  else if(ich)t+=`<button id="b-remis" ${g.remis===ich||S.pl.find(p=>p.id===g[o])?.bot||g.m.length<2?'disabled':''}>${g.remis===ich?'Remis angeboten':'Remis anbieten'}</button><button id="b-auf">Aufgeben</button>`;
  if(!ich)t+='<button id="b-dreh" class="breit">Brett drehen</button>';
  if(host&&weg.length)t+='<button id="b-wahl" class="breit">Partie abbrechen</button>';
  return t;
 },
 // Eigener Zug steht sofort auf dem Brett, auch wenn die Bestätigung noch unterwegs ist
 stand(){const g=S.g,z=offen?.a.zug&&offen.z===S.z?offen.a.zug:'';return sicht.stell(z?[...g.m,z]:g.m)},
 unten(){const u=S.g.b===me?'b':'w';return dreh&&S.g.w!==me&&S.g.b!==me?GEGEN[u]:u},
 darf(){const g=S.g;return g.ph==='spiel'&&blick==null&&!offen&&ich()?.in&&g[sicht.c.turn()]===me},
 // Geschlagene Figuren und Vorsprung
 beute(c,x){
  const n={w:{p:0,n:0,b:0,r:0,q:0},b:{p:0,n:0,b:0,r:0,q:0}};for(const f of c.board().flat())if(f&&f.type!=='k')n[f.color][f.type]++;
  const o=GEGEN[x],voll={p:8,n:2,b:2,r:2,q:1},sum=k=>Object.keys(WERT).reduce((a,t)=>a+n[k][t]*WERT[t],0),plus=sum(x)-sum(o);
  const f=['q','r','b','n','p'].map(t=>pimg(o+t.toUpperCase()).repeat(Math.max(0,voll[t]-n[o][t]))).join('');
  return (f?`<span>${f}</span>`:'')+(plus>0?`<i>+${plus}</i>`:'');
 },
 nach(){
  const g=S.g,el=$('brett');if(!el){brett=null;return}
  if(brett?.root!==el){gezeigt='';brett=new Board(el,{canMove:()=>this.darf(),legal:q=>{const l=sicht.c.moves({square:q,verbose:true});return l.length?l:null},onMove:m=>{sende({zug:m.lan})}})}
  const s=this.stand(),schl=S.rd+'|'+s.m.length;
  if(gehoert!==schl){const neu=gehoert.split('|');if(neu[0]===String(S.rd)&&s.m.length>+neu[1])klack(s.z.at(-1));gehoert=schl;blick=null;const l=$('liste');if(l)l.scrollTop=l.scrollHeight}
  const n=blick??s.m.length,m=s.z[n-1],fen=s.fens[n],k=[fen,n,this.unten(),g.ph].join('|');if(k===gezeigt)return;gezeigt=k;
  brett.setFlip(this.unten()==='b');brett.set(fen,m);
  const c=n===s.m.length?s.c:new Chess(fen),marks=m?[m.from,m.to].map(sq=>({sq,c:'sqh'})):[];
  if(c.inCheck())for(const f of c.board().flat())if(f?.type==='k'&&f.color===c.turn())marks.push({sq:f.square,c:'sqk'});
  brett.deco({marks});
 },
 klick(b,d){
  const i=b.id;
  if(d.sitz)sende({sitz:d.sitz,id:d.id});
  else if(d.blick){blick=+d.blick===sicht.m.length?null:+d.blick;draw()}
  else if(i==='b-jetzt'){blick=null;draw()}
  else if(i==='b-dreh'){dreh=!dreh;draw()}
  else if(i==='b-start')sende({los:1});
  else if(i==='b-wahl')sende({wahl:1});
  else if(i==='b-rev')sende({rev:1});
  else if(i==='b-remis')sende({remis:1});
  else if(i==='b-nein')sende({nein:1});
  else if(i==='b-auf'){if(Date.now()-sicher>4000){sicher=Date.now();b.textContent='Wirklich?';setTimeout(()=>{if(b.isConnected&&b.id==='b-auf')b.textContent='Aufgeben'},4000)}else{sicher=0;sende({auf:1})}}
 }
});
// Uhren: Die laufende zählt bis zum Ende der Phase, die andere steht
function uhrMs(x){const g=S.g;return S.left&&g.ph==='spiel'&&(g.m.length%2?'b':'w')===x?Math.max(0,dead-Date.now()):g.uhr[x]}
function uhrText(x){const t=uhrMs(x),s=Math.ceil(t/1000);return t<10000&&t>0&&S.left?(t/1000).toFixed(1).replace('.',','):Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
setInterval(()=>{if(S?.phase!=='play'||!S.g?.uhr||!S.cfg.t)return;for(const x of'wb'){const u=$('u-'+x);if(!u)continue;const t=uhrText(x);if(u.textContent!==t)u.textContent=t;u.classList.toggle('eng',uhrMs(x)<20000&&S.g.ph==='spiel')}},100);
addEventListener('keydown',ev=>{if(!['ArrowLeft','ArrowRight'].includes(ev.key)||!S?.g?.m?.length||S.g.ph==='wahl')return;ev.preventDefault();const n=sicht.m.length,k=Math.min(n,Math.max(0,(blick??n)+(ev.key==='ArrowLeft'?-1:1)));blick=k===n?null:k;draw()});
// Leises Klacken bei jedem Zug, damit man den Gegner auch hört, wenn man gerade woanders hinschaut
let ton=null;
function klack(m){try{ton??=new AudioContext();if(ton.state==='suspended')ton.resume();const t=ton.currentTime,o=ton.createOscillator(),v=ton.createGain();o.type='triangle';o.frequency.setValueAtTime(m?.captured?300:480,t);o.frequency.exponentialRampToValueAtTime(m?.captured?90:170,t+.07);v.gain.setValueAtTime(.16,t);v.gain.exponentialRampToValueAtTime(.001,t+.1);o.connect(v).connect(ton.destination);o.start(t);o.stop(t+.11)}catch{}}
