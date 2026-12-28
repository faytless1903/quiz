// Schach 1 gegen 1 im Aussehen von Chess Arc. Regeln, Brett, Figuren, Coach, Analyse und Computergegner stammen von dort (GPL v3, siehe LICENSE).
// Im Spielstand stehen nur die Züge (g.m, z. B. "e2e4"), jeder Browser baut die Stellung daraus selbst auf.
import{Chess}from'./chess.js';
import{Board,IMG,pimg,useSet,setImg}from'./board.js';
import{SET_NAMES}from'./pieces.js';
import{Engine,val,winP}from'./engine.js';
import{pickMove,botSearch}from'./bot.js';
import{opening,plan}from'./openings.js';
import{CLS,BAD,de,classify,explain,accuracy,playLine,reason,sent,isThreat,merke,W}from'./insight.js';
import{study,neutral}from'./chesscom.js';
import{fazit}from'./fazit.js';
const START=new Chess().fen(),esc=e,other=c=>c==='w'?'b':'w',sleep=ms=>new Promise(r=>setTimeout(r,ms)),FARBE={w:'Weiß',b:'Schwarz'};
const IC = { play: '<path d="M8 20h8M9 20c0-4 1-6 1-8h4c0 2 1 4 1 8M8.5 12h7"/><circle cx="12" cy="7.5" r="3.5"/>', drill: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', games: '<path d="M4 6h16M4 12h16M4 18h10"/>', me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>', puzzle: '<path d="M4 9h4a2.5 2.5 0 1 1 5 0h4v4a2.5 2.5 0 1 1 0 5v3H4z"/>', stat: '<path d="M5 20v-7M12 20V4M19 20v-11"/>', hint: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c1 1 1 1.500 1 2.500h6c0-1 0-1.500 1-2.500A6 6 0 0 0 12 3z"/>', undo: '<path d="M4 9h11a5 5 0 0 1 0 10h-4M4 9l4-4M4 9l4 4"/>', threat: '<path d="M12 3l9 17H3zM12 10v4M12 17v.1"/>', chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>', more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>', left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', send: '<path d="M12 19V5M6 11l6-6 6 6"/>', best: '<path d="M12 4l2.400 5 5.600.7-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>', next: '<path d="M5 12h14M13 6l6 6-6 6"/>' };
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const teile=m=>({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]});
const da=id=>{const p=P(id);return !!p&&p.on&&!p.weg};
const spieler=id=>S.pl.find(p=>p.id===id),name=id=>spieler(id)?.name||'?';
const stelle=l=>{const c=new Chess();for(const m of l)c.move(teile(m));return c};

let G=null,C=null,board=null,view=0,phase_='play',deco={},hold=false,thinking=false,sideOpen=false,dreh=false,tok=0,pre=null,hintLv=0,meldung='',klang='',anteil=null,follow=false; // G: angezeigte Partie im Format von Chess Arc
/* ---------- Aussehen, gemerkt in diesem Browser ---------- */
let optik={pieces:'klassisch',board:'arc'};
// Früher war „Arc“ der Standard und wurde ungefragt gespeichert (ohne v): dann einmal auf die klassischen Figuren umstellen
try{const o=JSON.parse(localStorage.getItem('schach-optik'));if(o){if(!o.v&&o.pieces==='arc')delete o.pieces;optik={...optik,...o}}}catch{}
optik.v=2;if(!SET_NAMES[optik.pieces])optik.pieces='klassisch';
const BRETTER={arc:'Nachtblau',holz:'Holz',grau:'Grau'};
function setzeOptik(){try{localStorage.setItem('schach-optik',JSON.stringify(optik))}catch{}useSet(optik.pieces);document.body.dataset.board=optik.board;board?.redraw();if(G)renderBars()}

/* ---------- Stockfish: eng rechnet Züge und Analyse, liv die laufende Stellung in der Lernpartie ---------- */
const boot=()=>new Promise(ok=>{let w;const aus=()=>{w?.terminate();ok(null)},t=setTimeout(aus,15000);try{w=new Worker('stockfish.js')}catch{clearTimeout(t);return ok(null)}
 const en=new Engine({postMessage:m=>w.postMessage(m),set onmessage(f){w.onmessage=f}});w.onerror=()=>{clearTimeout(t);aus()};en.ready.then(()=>{clearTimeout(t);ok(en)})});
let engP=null,livP=null,liv=null;const engine=()=>engP??=boot(),live2=()=>livP??=boot().then(x=>liv=x);

/* ---------- Spielleitung (nur beim Admin) ---------- */
let denkt=false,frei='';                       // frei: Für diese Stellung darf der Bot ziehen (Lernpartie: erst nach der Bewertung)
const punktzahl=x=>zahl(x,1);
async function botZug(p){
 const g=H.g,elo=H.cfg.b,ab=Date.now(),l=[...g.m];denkt=true;
 try{
  const en=await engine(),r=en?await en.search({moves:l,...botSearch(elo),movetime:1500}):{lines:[]},c=stelle(l),m=pickMove(c,r.lines,elo);
  const pause=c.moves().length<4||m.captured?500+Math.random()*500:500+Math.random()*1300,eilig=H.end&&H.end-Date.now()<20000;
  await sleep(Math.max(0,(eilig?250:pause)-(Date.now()-ab)));
  if(H?.g===g&&g.ph==='spiel'&&g.m.join()===l.join()){
   if(g.lern)botInfo={n:l.length,z:r.lines.find(x=>x.pv[0]===m.lan)};
   botTut(p,{zug:m.lan})}
 }finally{denkt=false}
}
let botInfo=null;
const ZEITEN=[[0,'Ohne Uhr'],[300,'3 Min'],[500,'5 Min'],[1000,'10 Min'],[1510,'15 | 10'],[3000,'30 Min']]; // Minuten*100 + Sekunden Zuschlag
const SPIEL={
 lokal:g=>g.ph==='spiel'?[g[g.m.length%2?'b':'w']]:null,
 lokalSeite(){
  const c=setup.cfg,feld=(i,k,t)=>`<label style="display:flex;align-items:center;gap:12px"><span style="width:40px;flex:none">${pimg(k)}</span><input data-nr="${i}" maxlength="16" autocomplete="off" value="${e(lokNamen[i]||'')}" placeholder="${t}" aria-label="Name für ${t}" style="flex:1;min-width:0;min-height:48px;font-size:17px;padding:8px 14px;border-radius:12px;border:1px solid #ffffff30;background:#ffffff12;color:#fff"></label>`;
  return `${navHtml()}<section class="neu">${hinten()}<div class="dlg"><div class="stack"><h2>Zu zweit an einem Gerät</h2>${feld(0,'wK','Weiß')}${feld(1,'bK','Schwarz')}
  <div><div class="lab">Bedenkzeit</div><div class="chips">${ZEITEN.map(([v,t])=>`<button data-opt="t" data-v="${v}" class="${c.t===v?'on':''}" aria-pressed="${c.t===v}">${t}</button>`).join('')}</div></div><button id="b-make" class="btn go big">Spielen</button><p class="note mitte">Ihr zieht abwechselnd am selben Brett.</p></div></div></section>`},
 key:'schach',titel:'Schach',min:2,max:10,
 opts:[{k:'t',a:ZEITEN,d:1000},{k:'f',a:[[0],[1],[2]],d:0},{k:'b',a:Array.from({length:45},(_,i)=>[200+i*50]),d:800},{k:'l',a:[[0],[1]],d:1}],
 neu(){
  const l=H.pl.filter(p=>p.on&&!p.weg).sort((a,b)=>(b.id===me)-(a.id===me)||!!a.bot-!!b.bot).map(p=>p.id),x=LOKAL?1:H.cfg.f||1+(Math.random()*2|0);
  H.g={w:x===1?l[0]:l[1],b:x===1?l[1]:l[0],nr:0,m:[]};l.length>2?this.wahl():this.los();
 },
 wahl(){rein();phase('wahl',0)},
 los(){
  const g=H.g;if(!da(g.w)||!da(g.b)||g.w===g.b)return;
  if(g.nr++)H.rd++;rein();const ms=(H.cfg.t/100|0)*60000;
  Object.assign(g,{m:[],remis:null,rev:{},gew:'',grund:'',uhr:{w:ms,b:ms},lern:!!H.cfg.l&&(g.w===me||g.b===me)&&!!P(g.w===me?g.b:g.w).bot});frei='';phase('spiel',0);
 },
 ende(gew,grund){
  const g=H.g;if(H.end)g.uhr[stelle(g.m).turn()]=Math.max(0,H.end-Date.now());
  g.gew=gew;g.grund=grund;g.remis=null;const l=[P(g.w),P(g.b)].filter(Boolean);
  gew?punkte(P(g[gew]),1):l.forEach(p=>punkte(p,.5));
  siegMelden(H,l,p=>+(p.id===g[gew]));phase('ende',0);for(const p of l)if(p.bot)g.rev[p.id]=1;
 },
 weiterUhr(){const g=H.g;phase('spiel',H.cfg.t&&g.m.length>1?g.uhr[g.m.length%2?'b':'w']/1000:0)},
 act(p,a){
  const g=H.g,admin=p.id===me,c=p.id===g.w?'w':p.id===g.b?'b':'';
  if(admin&&a.wahl&&(g.ph==='ende'||g.ph==='spiel'&&!(da(g.w)&&da(g.b))))return this.wahl();
  if(g.ph==='wahl'){if(!admin)return;
   if(a.los)this.los();
   else if((a.sitz==='w'||a.sitz==='b')&&P(a.id)){const o=other(a.sitz);if(g[o]===a.id)g[o]=g[a.sitz];g[a.sitz]=a.id}
  }else if(g.ph==='spiel'&&c){
   if(a.auf)return this.ende(other(c),'Aufgegeben');
   if(a.remis){if(g.remis===other(c))this.ende('','Remis vereinbart');else if(!P(g[other(c)])?.bot)g.remis=c;return}
   if(a.nein){if(g.remis===other(c))g.remis=null;return}
   if(g.lern&&a.halt){const t=g.m.length%2?'b':'w';if(H.end)g.uhr[t]=Math.max(100,H.end-Date.now());return phase('spiel',0)}
   if(g.lern&&a.weiter)return this.weiterUhr();
   if(g.lern&&a.zurueck){const t=g.m.length%2?'b':'w';if(H.end)g.uhr[t]=Math.max(100,H.end-Date.now());const n=t===c?2:1;if(g.m.length<n)return;g.m.splice(-n);return this.weiterUhr()}
   const s=stelle(g.m);if(typeof a.zug!=='string'||s.turn()!==c)return;
   let m;try{m=s.move(teile(a.zug))}catch{return}
   g.m.push(m.lan);if(H.end)g.uhr[c]=Math.max(100,H.end-Date.now());if(H.cfg.t)g.uhr[c]+=H.cfg.t%100*1000;
   if(g.remis===other(c))g.remis=null;                 // weitergezogen heißt abgelehnt
   const mt=s.isCheckmate(),r=s.isStalemate()?'Patt':s.isInsufficientMaterial()?'Zu wenig Material':s.isThreefoldRepetition()?'Dreimalige Stellungswiederholung':s.isDrawByFiftyMoves()?'50-Züge-Regel':'';
   if(mt||r){H.end=0;return this.ende(mt?c:'',mt?'Schachmatt':r)}
   this.weiterUhr();
  }else if(g.ph==='ende'&&c&&a.rev){g.rev[p.id]=1;if(g.rev[g.w]&&g.rev[g.b]&&da(g.w)&&da(g.b)){[g.w,g.b]=[g.b,g.w];this.los()}}
 },
 fertig:()=>false,weiter(){},
 zeit(){
  const g=H.g;if(g.ph!=='spiel'||!H.end)return;
  const s=stelle(g.m),c=s.turn(),o=other(c),l=s.board().flat().filter(f=>f&&f.color===o&&f.type!=='k');
  l.length>1||l.some(f=>!'nb'.includes(f.type))?this.ende(o,'Zeit abgelaufen'):this.ende('','Zeit abgelaufen, zu wenig Material');
 },
 bot(){const g=H.g;if(g?.ph!=='spiel'||denkt)return;const p=P(g[g.m.length%2?'b':'w']);if(p?.bot&&(!g.lern||frei===g.m.join()||!g.m.length))botZug(p)},
 sicht(){const{ph,w,b,nr,m,remis,rev,gew,grund,uhr,lern}=H.g;return{ph,w,b,nr,m,remis,rev,gew,grund,uhr,lern}},
 zeige(){
  const g=S.g,host=role==='host';document.body.classList.toggle('ingame',g.ph!=='wahl');
  if(g.ph!=='wahl')return navHtml()+HUELLE;
  return navHtml()+`<section class="neu">${hinten()}<div class="dlg stack"><h2>${host?'Wer spielt gegen wen?':'Gleich geht es los'}</h2><div class="grp">${S.pl.map(p=>`<div class="lrow">${face(p.f)}<p><b>${e(p.name)}${p.id===me?' (du)':''}</b>${p.on&&!p.weg?'':'<small>gerade nicht da</small>'}</p>${['w','b'].map(x=>host?`<button class="sitz ${g[x]===p.id?'on':''}" data-sitz="${x}" data-id="${e(p.id)}" aria-pressed="${g[x]===p.id}" aria-label="${e(p.name)} spielt ${FARBE[x]}">${pimg(x+'K')}</button>`:g[x]===p.id?`<span class="sitz on">${pimg(x+'K')}</span>`:'').join('')}</div>`).join('')}</div>
   ${host?`<p class="note">Alle anderen schauen zu.</p><button id="b-start" class="btn go big" ${[g.w,g.b].every(x=>spieler(x)?.on&&!spieler(x).weg)?'':'disabled'}>Spielen</button>`:'<p class="note">Der Admin wählt die beiden Spieler aus.</p>'}</div></section>`;
 },
 nach(){if(S.g.ph==='wahl'){G=null;board=null;return}verbinde();folge()},
 klick(b,d){
  if(d.sitz)sende({sitz:d.sitz,id:d.id});
  else if(b.id==='b-start')sende({los:1});
  else if(b.id==='b-optik')aussehen();
  else if(b.id==='b-voll')vollbild();
 },
 immer(){document.body.dataset.board=optik.board;if(S?.phase!=='play')document.body.classList.remove('ingame','plain')}
};

/* ---------- Rahmen: Menü links, dahinter das Brett, Einstellungen wie „Neue Partie“ in Chess Arc ---------- */
function navHtml(){return `<nav id="nav" aria-label="Menü"><h1>Schach</h1><button id="b-exit">${ic('back')}<span>${LOKAL?(S?.phase==='play'?'Beenden':'Auswahl'):'Zur Lobby'}</span></button><button id="b-optik">${ic('play')}<span>Aussehen</span></button><button id="b-regeln"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.600 2.200c-.8.400-1.100.900-1.100 1.800M12 16.700v.1"/></svg><span>Regeln</span></button><button id="b-voll" class="fs can">${ic('full')}<span>Vollbild</span></button></nav>`}
const HUELLE=`<section id="stage" data-fest aria-label="Schachbrett"><div class="left"><div class="pbar" id="pTop"></div><div class="boardrow"><div class="evalbar off" id="evalbar" role="img" aria-label="Bewertung"><i id="evalfill"></i><b id="evalnum"></b></div><div class="board" id="board"></div></div><div class="pbar" id="pBot"></div><div class="strip" id="strip"></div>
<div class="coach" id="coach"><div class="bubble"><div class="face" id="face"></div><div id="say" aria-live="polite"></div></div><button id="more" type="button" hidden aria-expanded="false">Mehr</button><div id="sayActs"></div></div><div class="acts" id="acts"></div></div><div class="right" id="right"><aside class="side" id="side"></aside></div></section>`;
function mini(fen,flip,uci,best){
 const xy=q=>{const f=q.charCodeAt(0)-97,r=8-q[1];return flip?[7-f,7-r]:[f,r]},at=(q,h,k='')=>{const[x,y]=xy(q);return `<i class="${k}" style="left:${x*12.5}%;top:${y*12.5}%">${h}</i>`};let sq='',h='';
 for(let y=0;y<8;y++)for(let x=0;x<8;x++)if((x+y)%2)sq+=`M${x} ${y}h1v1h-1z`;
 if(uci)h+=at(uci.slice(0,2),'','sqh')+at(uci.slice(2,4),'','sqh');
 fen.split(' ')[0].split('/').forEach((row,r)=>{let f=0;for(const ch of row)if(+ch)f+=+ch;else{h+=at('abcdefgh'[f]+(8-r),pimg((ch<'a'?'w':'b')+ch.toUpperCase()));f++}});
 if(best){const[a,b]=[xy(best.slice(0,2)),xy(best.slice(2,4))].map(p=>p.map(v=>v+.5)),L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,Q=(d,o)=>`${a[0]+u*d-v*o},${a[1]+v*d+u*o}`;h+=`<svg class="ma" viewBox="0 0 8 8"><polygon points="${[Q(.3,.12),Q(L-.45,.12),Q(L-.45,.3),Q(L-.02,0),Q(L-.45,-.3),Q(L-.45,-.12),Q(.3,-.12)].join(' ')}"/></svg>`}
 return `<svg viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true"><path d="${sq}"/></svg>${h}`;
}
const hinten=()=>`<div class="hinten" aria-hidden="true"><div class="mb">${mini(START,false)}</div></div>`;
const LV=x=>x<400?'Kennt die Regeln, lässt oft Figuren stehen.':x<700?'Übersieht Drohungen und einfache Taktik, so wie viele Einsteiger.':x<1000?'Entwickelt vernünftig, patzt aber noch regelmäßig.':x<1300?'Solider Hobbyspieler, nutzt einzügige Fehler meist aus.':x<1700?'Vereinsniveau, sieht kurze Taktiken zuverlässig.':x<2100?'Starker Vereinsspieler, bestraft fast jeden Fehler.':'Meisterniveau. Hier wird es sehr schwer.';
// Ersetzt für dieses Spiel die allgemeine Einstellungsseite aus kern.js
window.create=()=>{
 const c=setup.cfg,l=S.pl.filter(p=>p.on),bot=l.some(p=>p.bot),o=(k,v,t,x='')=>`<button data-opt="${k}" data-v="${v}" class="${c[k]===v?'on':''} ${x}" aria-pressed="${c[k]===v}">${t}</button>`,um=x=>Math.max(200,Math.min(2400,x));
 return `${navHtml()}<section class="neu">${hinten()}<div class="dlg"><div id="ng" class="stack"><h2>Neue Partie</h2>
 ${bot?`<div><div class="lab">Stärke des Bots</div><div class="lvl"><button data-opt="b" data-v="${um(c.b-50)}" aria-label="Bot schwächer">−</button><output>${c.b}</output><button data-opt="b" data-v="${um(c.b+50)}" aria-label="Bot stärker">+</button></div><p class="note" id="eloTxt">${LV(c.b)}</p><div class="chips">${[[500,'Leicht'],[900,'Mittel'],[1400,'Schwer'],[2000,'Sehr schwer']].map(([v,t])=>o('b',v,t)).join('')}</div></div>
 <div><div class="seg">${o('l',1,'Lernpartie')}${o('l',0,'Ohne Hilfe')}</div><p class="note">${c.l?'Mit Coach, Tipps und Zurücknehmen, wenn du selbst gegen den Bot spielst.':'Ohne Tipps und Zurücknehmen, wie gegen einen Menschen.'}</p></div>`:''}
 <div><div class="lab">Deine Farbe</div><div class="seg">${o('f',1,pimg('wK')+'Weiß')}${o('f',0,'Zufall')}${o('f',2,pimg('bK')+'Schwarz')}</div></div>
 <div><div class="lab">Bedenkzeit</div><div class="chips">${ZEITEN.map(([v,t])=>o('t',v,t)).join('')}</div></div>
 <button id="b-make" class="btn go big" ${l.length<2?'disabled':''}>Spielen</button><p class="note mitte">${l.length<2?'Es fehlt noch ein Gegner. Schick in der Lobby den Einladungslink weiter oder füge einen Bot hinzu.':l.length===2?`Du gegen ${e(l.find(p=>p.id!==me)?.name||'?')}`:'Wer gegen wen spielt, wählst du im nächsten Schritt.'}</p></div></div></section>`;
};

/* ---------- Stand vom Admin übernehmen ---------- */
const ichDabei=()=>S.g.w===me||S.g.b===me,meinZug=()=>G&&!G.over&&!hold&&(LOKAL||ichDabei()&&C.turn()===G.color);
const foe=()=>name(S.g[other(G.color)]),fenAt=n=>n?G.moves[n-1].fen:START,lans=()=>G.moves.map(m=>m.uci),last=()=>G.moves[G.moves.length-1];
function verbinde(){ // neues Brett-Element: alles anschließen
 const el=$('board');if(board?.root===el)return;
 board=new Board(el,{onMove:m=>sende({zug:m.lan}),canMove:()=>meinZug()&&view===G.moves.length&&!offen&&!!ich()?.in,legal:q=>{const p=C.get(q);return p&&p.color===(LOKAL?C.turn():G.color)?C.moves({square:q,verbose:true}):null}});
 el.addEventListener('pointerdown',()=>{if($('coach').classList.contains('open'))openSay(false);if(phase_==='play'&&G&&view<G.moves.length&&!hold)zumEnde()},true);
 $('more').onclick=()=>openSay(!$('coach').classList.contains('open'));
 $('sayActs').onclick=ev=>{const b=ev.target.closest('button');if(b)sayAct[b.dataset.i]?.[1]()};
 $('strip').onclick=ev=>{const b=ev.target.closest('[data-n]');if(b)jump(+b.dataset.n)};
 $('acts').onclick=ev=>{const a=ev.target.closest('button')?.dataset.a;if(a)TUN[a]?.()};
 $('side').onclick=ev=>{
  if(ev.target.closest('#graph')){const r=$('graph').getBoundingClientRect();if(!wide.matches){sideOpen=false;renderSide()}return jump(Math.round((ev.clientX-r.left)/r.width*G.moves.length))}
  const d=ev.target.closest('button')?.dataset;if(!d)return;
  if(d.t==='x'){sideOpen=false;return renderSide()}
  if(d.k){if(!wide.matches)sideOpen=false;jumpCls(d.k,d.by);return renderSide()}
  if(d.n)jump(+d.n);
 };
 new ResizeObserver(()=>fitSay()).observe($('say').parentNode);place();G=null;
}
function folge(){
 const g=S.g,id=S.code+'-'+S.rd+'-'+g.nr,z=offen?.a.zug&&offen.z===S.z?offen.a.zug:'',l=z?[...g.m,z]:g.m;
 if(G?.id!==id){ // neue Partie
  tok++;liv?.stop();G={id,color:g.b===me?'b':'w',moves:[],slips:[],over:false,acc:{},lern:g.lern&&role==='host',opp:'',fen0:START,mode:'cc'};C=new Chess();
  view=0;phase_='play';deco={};hold=thinking=sideOpen=false;pre=null;hintLv=0;meldung='';anteil=null;$('modal').hidden=true;klang='';sayAct=[];
  board.setFlip((G.color==='b')!==dreh);
  if(G.lern)say(`Hallo! ${foe()} spielt heute auf ${S.cfg.b}. ${G.color==='w'?'Du hast Weiß und beginnst.':'Er beginnt mit Weiß.'} Wenn ein Zug schiefgeht, halte ich kurz an.`);
 }
 G.opp=foe();G.elo=S.cfg.b;const war=G.moves.length,dran=view===war;let k=0;while(k<war&&k<l.length&&G.moves[k].uci===l[k])k++;
 if(k<war){tok++;G.moves.length=k;C=stelle(l.slice(0,k));hold=thinking=false;pre=null;deco={}}
 for(const u of l.slice(k)){const m=C.move(teile(u));G.moves.push({san:m.san,uci:m.lan,fen:C.fen(),by:m.color===G.color?'u':'b',schlag:m.captured})}
 const neu=G.moves.length!==war||k<war;
 if(neu){if(dran||view>G.moves.length||z)view=G.moves.length;G.op=opening(G.moves.map(m=>m.san)).name||G.op}
 if(!G.moves.length)G.op='';
 if(g.ph==='ende'&&!G.over)return finish();
 if(neu||!klang){klang='1';if(view===G.moves.length)deco={};renderAll();if(G.lern&&!G.over)lerne()}else{renderBars();renderActs();if(zuschauer()!==schauAlt)renderAll()}
 melde();
}
const zumEnde=()=>{view=G.moves.length;deco={};renderAll()};
// Angebote und Ausfälle stehen in der Coach-Karte. Ohne Meldung bleibt sie in Partien gegen Menschen weg.
function melde(){
 const g=S.g,o=other(G.color),weg=[g.w,g.b].filter(x=>!spieler(x)?.on||spieler(x).weg),ich_=ichDabei();let k='';
 if(g.ph==='spiel'){if(ich_&&g.remis===o)k='remis';else if(weg.length)k='weg'+weg[0];else if(ich_&&g.remis===G.color)k='mein'}
 else if(ich_&&g.rev[g[o]]&&!g.rev[me]&&!spieler(g[o])?.bot)k='rev';else if(g.rev[me])k='wart';
 if(k===meldung)return;const alt=meldung;meldung=k;
 if(k==='remis')say(`${foe()} bietet Remis an.`,null,[['Annehmen',()=>sende({remis:1}),1],['Ablehnen',()=>sende({nein:1})]]);
 else if(k==='mein')say(`Du hast Remis angeboten. Zieht ${foe()} weiter, ist es abgelehnt.`);
 else if(k.startsWith('weg'))say(`${name(weg[0])} ist gerade nicht da. Die Partie wartet${S.cfg.t?', die Uhr läuft aber weiter':''}.`,null,role==='host'?[['Partie abbrechen',()=>sende({wahl:1})]]:[]);
 else if(k==='rev')say(`${foe()} will eine Revanche.`,null,[['Annehmen',()=>sende({rev:1}),1]]);
 else if(k==='wart')say(`Warte auf ${foe()} …`);
 else if(alt&&phase_==='review')jump(view);
 plain();
}
const plain=()=>document.body.classList.toggle('plain',phase_==='play'&&!G?.lern&&!meldung);

/* ---------- Bewertung und Coach-Karte (aus Chess Arc) ---------- */
const evTxt=v=>Math.abs(v)>=9000?'M'+(10000-Math.abs(v)):(Math.abs(v)>=995?Math.round(Math.abs(v)/100)+'':(Math.abs(v)/100).toFixed(1).replace('.',','));
const you=v=>G.color==='w'?v:-v,sgn=v=>Math.abs(v)<5?'0,0':(v>0?'+':'−')+evTxt(v),pct=a=>a==null?'–':a.toFixed(1).replace('.',',');
function setBar(v,over){
 const f=$('face'),t=phase_!=='review'?'':over!=null?(over===.5?'½':(G.color==='w')===!!over?'1':'0'):v==null?'':sgn(you(v));f.hidden=!t;f.textContent=t;
 const b=$('evalbar'),n=$('evalnum');b.classList.toggle('off',phase_==='play'&&!G.lern);b.classList.toggle('flip',board.flip);
 if(v==null){$('evalfill').style.transform='scaleY(.5)';n.textContent='';return}
 const p=over!=null?over*100:Math.abs(v)>=9000?(v>0?100:0):Math.max(4,Math.min(96,winP(v)*100)),white=over!=null?over>=.5:v>=0;
 $('evalfill').style.transform=`scaleY(${p/100})`;n.textContent=over!=null?(over===.5?'½':over?'1:0':'0:1'):evTxt(v);n.classList.toggle('top',white===board.flip);n.classList.toggle('lt',!white);
 b.setAttribute('aria-label',over!=null?'Partie beendet':`Bewertung ${v>=0?'Weiß':'Schwarz'} plus ${evTxt(v)}`);
}
const barFor=n=>G.over&&n===G.moves.length?setBar(0,G.white):setBar(n?G.moves[n-1].v:20);
let sayAct=[];
function say(t,node,acts=[]){
 const c=node?.cls&&CLS[node.cls],p=$('say');p.innerHTML=c?`<b class="tag" style="color:color-mix(in srgb,${c[2]} 78%,#fff)"><i style="background:${c[2]}">${c[1]}</i>${c[0]}</b>`:'';
 const x=document.createElement('p');x.textContent=t;p.append(x);sayAct=[...acts];drawActs();openSay(false);requestAnimationFrame(fitSay);
}
const drawActs=()=>{$('sayActs').innerHTML=sayAct.map((a,i)=>`<button data-i="${i}" class="${a[2]?'go':''}">${esc(a[0])}</button>`).join('')};
const fitSay=()=>{const c=$('coach');if(!c||c.classList.contains('open'))return;const b=$('say').parentNode;$('more').hidden=!(b.clientHeight&&b.scrollHeight>b.clientHeight+4&&$('say').getBoundingClientRect().bottom>b.getBoundingClientRect().bottom+2)};
const openSay=on=>{$('coach').classList.toggle('open',on);$('more').textContent=on?'Weniger':'Mehr';$('more').setAttribute('aria-expanded',on);if(!on){$('say').parentNode.scrollTop=0;fitSay()}};
const arrow=(pv,n,c='#1fa874')=>{const m=pv&&playLine(fenAt(n),pv,1)[0];return m?[{from:m.from,to:m.to,c}]:[]};
const wpov=(l,turn)=>(turn==='w'?1:-1)*val(l);
const prevCap=n=>{if(!n)return null;const x=playLine(fenAt(n-1),[G.moves[n-1].uci],1)[0];return x&&{to:x.to,captured:x.captured}};
const ichText=t=>t.replace(/^Ich spiele/,foe()+' spielt');

/* ---------- Lernpartie gegen den Bot: bewerten, anhalten, Tipps ---------- */
async function lerne(){
 const n=last();
 if(!n)return C.turn()===G.color?denke():freigeben();
 if(n.by==='b'){
  const t=++tok,inf=botInfo?.n===G.moves.length-1?botInfo.z:null,r=reason(fenAt(G.moves.length-1),inf?.pv||[n.uci],{mate:inf?.mate,cp:inf?.cp,prev:prevCap(G.moves.length-1)});
  n.v??=G.moves.length>1?G.moves[G.moves.length-2].v:20;n.note=`${foe()} spielt ${de(n.san)}.${sent(r)}`;const x=n.note;say(x);denke();
  if(!C.inCheck()){const th=await drohung(C.fen());if(t===tok&&th?.m&&$('say').textContent===x)say(x+' Achtung, da steckt eine Drohung drin.')}
  return;
 }
 if(n.cls)return;
 const t=++tok,i=G.moves.length-1,fen=fenAt(i),mv=playLine(fen,[n.uci],1)[0],alt=pre;thinking=true;renderBars();liv?.stop();
 const en=await engine();if(t!==tok)return;if(!en){thinking=false;return freigeben()}
 const before=alt?.n===i&&alt.lines.length&&alt.depth>=10?alt.lines:(await en.search({fen,multipv:3,depth:12,movetime:1200})).lines;if(t!==tok)return;
 const r=(await en.search({moves:lans(),depth:14,movetime:1100})).lines[0];if(t!==tok)return;
 const av=r?-val(r):0,sans=G.moves.map(x=>x.san),op=opening(sans),prev=prevCap(i),k=classify({fen,before,afterV:av,reply:r,move:mv,book:op.book,legalCount:new Chess(fen).moves().length,prev});
 const ex=explain({fen,move:mv,before,reply:r,afterV:av,prev,cls:k.cls,ply:i,sans});
 Object.assign(n,{v:G.color==='w'?av:-av,cls:k.cls,loss:k.loss,note:neutral(ex.note),sol:neutral(ex.solution),mot:ex.mot,best:before[0]?.pv.slice(0,7)});
 thinking=false;if(view===G.moves.length)barFor(view);
 if(BAD.has(k.cls)&&S.g.ph==='spiel'){hold=true;sende({halt:1});haltSay(n);renderAll();return}
 renderAll();freigeben();
}
function freigeben(){frei=S.g.m.join();SPIEL.bot()}
function haltSay(n){say(n.note,n,[['Nochmal',nochmal,1],['Lösung',()=>{say(`${n.sol} ${merke(n.mot)}`,n,[['Nochmal',nochmal,1],['Weiter',weiter_]]);view=G.moves.length-1;deco={arrows:arrow(n.best,view)};renderBoard();renderMoves()}],['Weiter',weiter_]])}
function weiter_(){if(!hold)return;hold=false;deco={};view=G.moves.length;sende({weiter:1});renderAll();say('Alles klar, weiter geht’s.');freigeben()}
function nochmal(){if(!hold)return;sende({zurueck:1});say('Neuer Versuch. Prüfe vor dem Ziehen: Was wird danach angegriffen?')}
async function denke(){ // laufende Bewertung der Stellung, liefert auch die Tipps
 const n=G.moves.length,turn=C.turn(),id=G.id;await live2();if(!liv||G?.id!==id||G.moves.length!==n||G.over)return;
 const my=pre={n,lines:[],depth:0};let shown=0;
 const r=await liv.search({background:true,moves:lans(),multipv:3,depth:18,movetime:9000,onInfo:(l,d)=>{if(pre!==my)return;my.lines=l.filter(Boolean);my.depth=d;if(d>=8&&l[0]&&performance.now()-shown>180){shown=performance.now();const v=wpov(l[0],turn);if(n)G.moves[n-1].v=v;if(view===n&&phase_==='play')setBar(v)}}});
 if(pre===my&&r.lines.length){my.lines=r.lines;my.depth=r.depth}
}
async function drohung(fen){
 const p=fen.split(' ');p[1]=other(p[1]);p[3]='-';const f=p.join(' ');try{if(new Chess(f).isGameOver())return null}catch{return null}
 const en=await engine();if(!en)return null;const l=(await en.search({fen:f,depth:9,movetime:400})).lines[0];if(!l)return null;const m=isThreat(f,l);return m?{m,why:reason(f,l.pv,l)}:{none:true};
}
async function tipp(){
 if(!meinZug())return;if(view!==G.moves.length)zumEnde();const id=G.moves.length;
 while(!(pre?.lines[0]&&pre.depth>=9)){await sleep(80);if(!G||G.moves.length!==id||!liv&&!livP)return}
 const l=pre.lines[0],fen=C.fen(),m=playLine(fen,l.pv,1)[0];if(!m)return;const w=reason(fen,l.pv,{...l,prev:prevCap(id)});
 if(++hintLv===1){deco={marks:[{sq:m.from,c:'sqi'}]};say(`Schau dir ${{p:'den Bauern',n:'den Springer',b:'den Läufer',r:'den Turm',q:'die Dame',k:'den König'}[m.piece]} auf ${m.from} an. ${/Matt|matt/.test(w)?'Da geht etwas Entscheidendes!':/gewinnt|Gabel/.test(w)?'Damit kannst du Material gewinnen.':'Diese Figur hat den besten Zug.'}`,null,[['Zug zeigen',tipp]])}
 else{deco={arrows:[{from:m.from,to:m.to,c:'#1fa874'}]};say(`${de(m.san)} ist der stärkste Zug.${sent(w)}`)}
 renderBoard();
}
async function drohtWas(){
 if(!meinZug())return;if(view!==G.moves.length)zumEnde();if(C.inCheck())return say('Du stehst im Schach. Erst das Schach abwehren: ziehen, blocken oder schlagen.');
 const n=G.moves.length,th=await drohung(C.fen());if(!G||G.moves.length!==n)return;
 if(th?.m){deco={arrows:[{from:th.m.from,to:th.m.to,c:'#d9483b'}]};say(`Es droht ${de(th.m.san)}.${sent(th.why)}`)}else{deco={};say('Im Moment droht dir nichts Konkretes. Gute Gelegenheit für einen eigenen Plan.')}renderBoard();
}

/* ---------- Ende und Analyse ---------- */
function finish(){
 const g=S.g;tok++;liv?.stop();thinking=hold=false;pre=null;G.over=true;G.white=g.gew?+(g.gew==='w'):.5;G.res=G.color==='w'?G.white:1-G.white;G.why=g.grund;
 phase_='review';view=G.moves.length;deco={};klang='1';melde();renderAll();jump(view);if(G.moves.length>1){analysiere()}summary();
}
async function analysiere(){
 const g=G,en=await engine(),weg=()=>G!==g||!S?.g;if(weg())return;if(!en){anteil=null;g.fehlt=true;return jump(view)}
 anteil=0;try{
  const r=await study({...g,moves:g.moves.map(m=>({san:m.san,uci:m.uci,fen:m.fen,by:m.by,v:0}))},en,async()=>{if(weg())throw 0},p=>{anteil=p;const x=$('anBar');if(x)x.style.width=p*100+'%';const y=$('anProz');if(y)y.textContent=Math.round(p*100)+' %'});
  if(weg())return;r.moves.forEach((m,i)=>Object.assign(g.moves[i],m));g.acc=r.acc;g.slips=r.slips;g.fertig=true;anteil=null;renderAll();if(!meldung)jump(view);
  for(const k of'ub'){const x=$('mAcc'+k);if(x)x.textContent=pct(g.acc[k])}const y=$('mWarum');if(y)y.hidden=!ichDabei();
 }catch(x){if(x&&!weg()){console.warn('Analyse',x);anteil=null;g.fehlt=true;jump(view)}}
}
function summary(){
 const g=S.g,i=ichDabei(),t=!i?(g.gew?`${esc(name(g[g.gew]))} gewinnt`:'Remis'):G.res===1?'Gewonnen!':G.res?'Remis':'Verloren',w='<small class="wait">wird berechnet</small>',kurz=G.moves.length<2;
 modal(`<h2>${t}</h2><p class="note">${esc(G.why)} nach ${Math.ceil(G.moves.length/2)||0} ${G.moves.length>0&&G.moves.length<3?'Zug':'Zügen'}${G.op?' · '+esc(G.op):''}</p>${kurz?'':`<div class="acc"><div><span>${i?'Deine Genauigkeit':esc(name(g.w))}</span><b id="mAccu">${w}</b></div><div><span>${esc(foe())}</span><b id="mAccb">${w}</b></div></div>`}
 <button class="btn go big" data-a="rev">${kurz?'Schließen':'Partie analysieren'}</button><button class="btn" data-a="warum" id="mWarum" hidden>Woran lag es?</button>${i?`<button class="btn" data-a="again">Revanche</button>`:''}${role==='host'?'<button class="btn" data-a="neu">Neue Partie einstellen</button>':''}`,
 a=>{if(a==='again')sende({rev:1});else if(a==='neu')neuEinstellen();else if(a==='warum')warum();else if(a==='rev'&&!kurz)jump(0)});
}
const neuEinstellen=()=>{if(role==='host')toLobby()};
function warum(){
 const f=fazit(G),z=v=>Math.abs(v)>=9000?(v>0?'Matt für dich':'Matt gegen dich'):sgn(v);
 modal(`<h2>${f.title}</h2><p class="note">${esc(G.why)} nach ${Math.ceil(G.moves.length/2)} Zügen gegen ${esc(foe())}<br>Genauigkeit: du ${pct(G.acc?.u)}, Gegner ${pct(G.acc?.b)}</p>${f.lead.length?`<p class="fzt">${f.lead.map(esc).join(' ')}</p>`:''}
 ${f.ply?`<div class="fz"><div class="lt"><div class="mb" role="img" aria-label="Stellung vor dem Zug, Pfeil zeigt den besseren Zug">${mini(f.fen,G.color==='b',f.uci,f.best)}</div><div><span class="kick">${f.kick}</span><h2>Zug ${f.no}: ${f.san}</h2><p class="note">von ${z(f.from)}<br>auf ${z(f.to)}</p></div></div><p>${esc(f.note)}</p></div>`:''}
 ${f.text.length?`<p class="fzt">${f.text.map(esc).join(' ')}</p>`:''}${f.tip?`<p class="fzt"><b>Merke:</b> ${esc(f.tip)}</p>`:''}
 ${f.ply?'<button class="btn go" data-a="at">Zu diesem Zug</button>':''}<button class="btn${f.ply?'':' go'}" data-a="x">Von Anfang an ansehen</button>`,a=>{if(a==='at')jump(f.ply);else if(a==='x')jump(0)});
}
function jump(n){
 view=Math.max(0,Math.min(G.moves.length,n));deco={};
 if(phase_==='review'){
  const m=G.moves[view-1],i=ichDabei(),bad=m&&(BAD.has(m.cls)||m.cls==='inaccuracy'),besser=bad&&m.best&&m.best[0]!==m.uci,ans=i&&m?.by==='b'&&BAD.has(m.cls)&&G.moves[view]?.best,am=ans&&playLine(m.fen,ans,1)[0],hit=am&&G.moves[view].uci===ans[0];
  if(!G.fertig&&G.moves.length>1){$('say').innerHTML=G.fehlt?'<p>Die Analyse konnte auf diesem Gerät nicht starten. Die Züge kannst du trotzdem durchgehen.</p>':`<p>Jeder Zug wird einzeln bewertet: <b id="anProz">${Math.round((anteil||0)*100)} %</b></p><div class="prog"><i id="anBar" style="width:${(anteil||0)*100}%"></i></div>`;sayAct=[];drawActs()}
  else if(!m)say(`${G.op||'Partie'}: Geh Zug für Zug durch. Mit dem Stern siehst du jeweils den besten Zug.`,null,i&&G.fertig?[['Woran lag es?',warum]]:[]);
  else if(!i||m.by==='b'){const w=i?foe():name(S.g[view%2?'w':'b']),b=besser&&playLine(fenAt(view-1),m.best,1)[0];say(`${w} spielt ${de(m.san)}${m.san.includes('#')?' und setzt matt':''}.${am?` ${hit?`Das hast du mit ${de(am.san)} richtig bestraft.`:`Bestrafen konntest du das mit ${de(am.san)}.${sent(reason(m.fen,ans))}`}`:b?` Besser war ${de(b.san)}.${sent(reason(fenAt(view-1),m.best))}`:''}`,m)}
  else say((bad&&m.sol?m.sol+' ':'')+(m.note||'')+(bad&&m.mot&&!/Prüfe zuerst/.test(m.note||'')?' '+merke(m.mot):''),m);
  if(am)deco={arrows:arrow(ans,view)};else if(besser)deco={arrows:arrow(m.best,view-1),before:true};
 }
 renderBoard();renderBars();renderMoves();renderActs();barFor(view);
}
function jumpCls(k,by){
 const l=G.moves.map((m,i)=>m.cls===k&&m.by===by?i+1:0).filter(Boolean);if(!l.length)return;const n=Math.max(0,l.findIndex(x=>x>view));follow=true;jump(l[n]);
 if(l.length>1){const w=(n+1)%l.length;sayAct.push([`Nächster: ${w+1} von ${l.length}`,()=>jumpCls(k,by)]);drawActs()}
}
function nextSlip(){
 if(!G.fertig)return toast('Die Analyse läuft noch');const z=!ichDabei(),find=ok=>G.moves.map((m,i)=>(z||m.by==='u')&&ok(m.cls)?i+1:0).filter(Boolean);let l=find(c=>BAD.has(c)),w='Fehler';if(!l.length){l=find(c=>c==='inaccuracy');w='Ungenauigkeit'}
 if(!l.length)return toast('Keine Fehler in dieser Partie');const k=Math.max(0,l.findIndex(x=>x>view));follow=true;jump(l[k]);toast(`${w} ${k+1} von ${l.length}`);
}

/* ---------- Darstellung ---------- */
function renderBoard(){
 const before=deco.before,m=G.moves[view-1];board.set(fenAt(view),m&&{from:m.uci.slice(0,2),to:m.uci.slice(2,4)});
 const marks=[...(deco.marks||[])],c=new Chess(fenAt(view));if(m)marks.push({sq:m.uci.slice(0,2),c:'sqh'},{sq:m.uci.slice(2,4),c:'sqh'});
 if(c.inCheck())marks.push({sq:c.board().flat().find(x=>x?.type==='k'&&x.color===c.turn()).square,c:'sqc'});
 const k=m?.cls&&(phase_==='review'||hold)&&CLS[m.cls];board.deco({marks,arrows:deco.arrows,badge:k&&(before||phase_==='review'||!deco.arrows)?{sq:m.uci.slice(2,4),t:k[1],c:k[2]}:null});
}
function renderBars(){
 const g=S.g,cnt={},full={p:8,n:2,b:2,r:2,q:1},pkt=S.pl.some(p=>p.pts);for(const ch of fenAt(view).split(' ')[0])if(/[a-z]/i.test(ch))cnt[ch]=(cnt[ch]||0)+1;
 const bar=(id,s)=>{
  const p=spieler(g[s]),o=other(s);let d=0,h='';const hat=(t,f)=>cnt[f==='w'?t.toUpperCase():t]||0;
  for(const t in full){d+=(hat(t,s)-hat(t,o))*W[t];for(let i=hat(t,o);i<full[t];i++)h+=`<img${o==='b'?' class="b"':''} src="${IMG[o+t.toUpperCase()]}" alt="">`}
  const klein=[p?.bot?S.cfg.b:'',pkt?`${zahl(p?.pts||0,1)} ${p?.pts===1?'Punkt':'Punkte'}`:'',p?.on&&!p.weg?'':'gerade nicht da'].filter(Boolean).join(' · ');
  $(id).innerHTML=`<div class="ava${s==='b'?' b':''}">${pimg(s+'K')}</div><div><div class="nm">${esc(p?.name||'?')}${g[s]===me&&!LOKAL?' (du)':''} <small>${klein}</small></div><div class="cap">${h}${d>0?`<u>+${d}</u>`:''}</div></div>`+(phase_==='review'?(x=>x==null?'':`<div class="clk gen"><small>Genauigkeit</small>${pct(x)}</div>`)(G.acc?.[s===G.color?'u':'b']):S.cfg.t?`<div class="clk" data-clk="${s}"></div>`:!G.over&&C.turn()===s&&(p?.bot||g[s]!==me)?`<div class="think dots">${p?.bot?'denkt nach':'ist am Zug'}</div>`:!G.over&&C.turn()===s?`<div class="think dran">${LOKAL?'ist am Zug':'Du bist am Zug'}</div>`:'');
 };
 bar('pTop',board.flip?'w':'b');bar('pBot',board.flip?'b':'w');drawClk();
}
const mvBtn=(m,i)=>{const c=m.cls&&phase_==='review'&&CLS[m.cls];return `<button class="mv${view===i+1?' on':''}" data-n="${i+1}">${esc(de(m.san))}${c&&!['good','excellent','forced','book','best'].includes(m.cls)?`<i style="color:${c[2]}">${c[1]}</i>`:''}</button>`};
function renderMoves(){
 $('strip').innerHTML=G.moves.length?G.moves.map((m,i)=>(i%2?'':`<span>${i/2+1}.</span>`)+mvBtn(m,i)).join(''):'<em>Noch keine Züge</em>';
 const box=$('moves');if(box)box.innerHTML=G.moves.map((m,i)=>(i%2?'':`<em>${i/2+1}</em>`)+mvBtn(m,i)).join('')||'<p class="note" style="grid-column:1/-1;padding:12px">Hier erscheinen die Züge.</p>';
 for(const b of document.querySelectorAll('.mv.on')){const p=b.closest('.strip,.pbody');if(!p)continue;const r=b.getBoundingClientRect(),q=p.getBoundingClientRect();if(p.id==='strip')p.scrollLeft+=r.left-q.left-q.width/2+r.width/2;else if((phase_==='play'||follow)&&(r.top<q.top||r.bottom>q.bottom))p.scrollTop+=r.top-q.top-q.height/2}
 follow=false;drawGraph();
}
function renderActs(){
 const g=S.g,b=(k,i,t,dis,c='')=>`<button data-a="${k}" class="${c}" ${dis?'disabled':''}>${ic(i)}<span>${t}</span></button>`,o=g[other(G.color)],vor=b('prev','left','Zurück',!view)+b('next','right','Vor',view===G.moves.length);
 const h=phase_==='review'?b('menu','more','Menü')+vor+b('slip','threat','Fehler')+b('best','best','Bester',!G.moves[view-1]?.best)+(ichDabei()?b('rev','undo',g.rev[me]?'Wartet …':g.rev[o]&&!spieler(o)?.bot?'Annehmen':'Revanche',!!g.rev[me],'on'):'')+b('side','games','Details',0,'only-s')
  :G.lern?b('menu','more','Menü')+b('undo','undo','Zurück',!G.moves.some(m=>m.by==='u'))+b('hint','hint','Tipp',!meinZug())+b('threat','threat','Droht was?',!meinZug())+b('side','games','Züge',0,'only-s')
  :b('menu','more','Menü')+vor+(ichDabei()?'':b('dreh','undo','Drehen'))+b('side','games','Züge',0,'only-s');
 if($('acts').innerHTML_!==h){$('acts').innerHTML_=h;$('acts').innerHTML=h}
}
let keep='',schauAlt='';
const zuschauer=()=>S.pl.filter(p=>p.on&&!p.bot&&p.id!==S.g.w&&p.id!==S.g.b).map(p=>p.name.replaceAll('|',' ')).join('|');
function renderSide(){
 const el=$('side'),i=ichDabei(),schau=zuschauer().split('|').filter(Boolean);schauAlt=zuschauer();el.classList.toggle('open',sideOpen);
 let h=`<div class="tabs"><h2>${phase_==='review'?'Analyse':'Züge'}</h2><button class="x" data-t="x" aria-label="Schließen">${ic('x')}</button></div>`;
 if(G.op)h+=`<div class="op"><b>${esc(G.op)}</b>${i?`<span>${esc(plan(G.op,G.color))}</span>`:''}</div>`;
 h+='<div class="pbody">';
 if(phase_==='review'&&G.moves.length>1){
  h+=`<div class="acc"><div><span>${i?'Deine Genauigkeit':esc(name(S.g.w))}</span><b>${pct(G.acc?.u)}</b></div><div><span>${esc(foe())}</span><b>${pct(G.acc?.b)}</b></div></div><svg class="graph" id="graph" aria-label="Bewertungsverlauf"></svg>`;
  const n=(k,by)=>G.moves.filter(m=>m.cls===k&&m.by===by).length,z=(k,by,c,x)=>`<button data-k="${k}" data-by="${by}" style="color:${c[2]}"${x?'':' disabled'}>${x}</button>`;
  h+=`<div class="ct"><span></span><small>${i?'Du':'Weiß'}</small><span></span><small>${i?'Gegner':'Schwarz'}</small>${Object.entries(CLS).filter(([k])=>k!=='forced').map(([k,c])=>{const u=n(k,'u'),o=n(k,'b');return `<button class="nm" data-k="${k}" data-by="${u?'u':'b'}"${u+o?'':' disabled'}>${c[0]}</button>${z(k,'u',c,u)}<i class="b" style="background:${c[2]};font-style:normal">${c[1]}</i>${z(k,'b',c,o)}`}).join('')}</div>`;
 }
 h+=`<div class="moves" id="moves"></div></div>${schau.length?`<p class="op">Zuschauer: ${esc(schau.join(', '))}</p>`:''}`;
 const old=el.querySelector('.pbody')?.scrollTop||0;el.innerHTML=h;if(keep===G.id)el.querySelector('.pbody').scrollTop=old;keep=G.id;
}
function drawGraph(){
 const s=$('graph');if(!s)return;const w=s.clientWidth||300,h=92,n=Math.max(1,G.moves.length),X=i=>i/n*w,Y=v=>h-winP(v??0)*h;s.setAttribute('viewBox',`0 0 ${w} ${h}`);
 const pts=[[0,Y(20)],...G.moves.map((m,i)=>[X(i+1),Math.abs(m.v)>=9000?(m.v>0?0:h):Y(m.v)])];
 s.innerHTML=`<path d="M0 ${h}L${pts.map(p=>p.map(x=>x.toFixed(1)).join(' ')).join('L')}V${pts.at(-1)[1].toFixed(1)}H${w}V${h}Z" fill="#f3f4f6"/><path d="M0 ${h/2}H${w}" stroke="#8b93a5" stroke-dasharray="3 4"/><path d="M${X(view)} 0V${h}" stroke="#1e7bff" stroke-width="2"/>`+G.moves.map((m,i)=>m.cls&&m.by==='u'&&BAD.has(m.cls)?`<circle cx="${X(i+1)}" cy="${Math.max(5,Math.min(h-5,pts[i+1][1]))}" r="4.5" fill="${CLS[m.cls][2]}" stroke="#17181c"/>`:'').join('');
}
function renderAll(){if(!G)return;plain();renderBoard();renderBars();renderActs();barFor(view);renderSide();renderMoves()}
const TUN={hint:tipp,threat:drohtWas,slip:nextSlip,menu,
 undo(){if(hold)return nochmal();hintLv=0;sende({zurueck:1});say('Zurückgenommen. Du bist wieder dran.')},
 prev(){follow=true;jump(view-1)},next(){follow=true;jump(view+1)},side(){sideOpen=true;renderSide();renderMoves()},rev(){sende({rev:1})},dreh(){dreh=!dreh;board.setFlip((G.color==='b')!==dreh);renderAll()},
 best(){const m=G.moves[view-1];if(m?.best){deco=deco.arrows?{}:{arrows:arrow(m.best,view-1)};renderBoard();if(deco.arrows)toast('Grün: der beste Zug an dieser Stelle')}}};
function menu(){
 const g=S.g,i=ichDabei(),spielt=g.ph==='spiel',host=role==='host',bot=spieler(g[other(G.color)])?.bot,k=(a,t,x='')=>`<button class="btn" data-a="${a}" ${x}>${t}</button>`;
 modal(`<h2>Partie</h2>${spielt&&i?(LOKAL?k('rlok','Remis vereinbaren'):bot?'':k('remis',g.remis===G.color?'Remis angeboten':'Remis anbieten',g.remis===G.color||g.m.length<2?'disabled':''))+k('auf','Aufgeben'):''}${!spielt&&host?k('wahl','Spieler wählen')+k('neu','Neue Partie einstellen'):''}${k('optik','Aussehen')}${k('raus',LOKAL?'Partie beenden':'Zur Lobby')}`,a=>{
  if(a==='auf')modal('<h2>Aufgeben?</h2><button class="btn go" data-a="y">Aufgeben</button><button class="btn" data-a="n">Weiterspielen</button>',x=>x==='y'&&sende({auf:1}));
  else if(a==='rlok'){SPIEL.ende('','Remis vereinbart');push()}
  else if(a==='remis')sende({remis:1});else if(a==='wahl')sende({wahl:1});else if(a==='neu')neuEinstellen();else if(a==='optik')aussehen();else if(a==='raus')zurLobby();
 });
}
function aussehen(){
 modal(`<h2>Aussehen</h2><div class="lab">Figuren</div><div class="sets">${Object.entries(SET_NAMES).map(([k,n])=>`<button data-set="${k}" class="${optik.pieces===k?'on':''}"><div>${['wN','bQ','wK','bN'].map(p=>`<img src="${setImg(k)[p]}" alt="">`).join('')}</div>${n}</button>`).join('')}</div><div class="lab">Brett</div><div class="sws">${Object.entries(BRETTER).map(([k,n])=>`<button data-brett="${k}" data-board="${k}" class="${optik.board===k?'on':''}" aria-label="${n}"></button>`).join('')}</div><button class="btn go" data-a="x">Fertig</button>`,()=>draw());
}
// Zurück in die Lobby, mitten in der Partie erst nach Rückfrage
function zurLobby(){
 const los=()=>{if(LOKAL)lokalRaus();else if(role==='host')Q.zurLobby();else{const b=$('b-exit');b.dataset.ok=1;b.click()}};
 if(S?.phase!=='play'||S.g.ph!=='spiel'||role!=='host'&&!ichDabei())return los();
 modal(`<h2>${LOKAL?'Partie beenden?':'Zur Lobby?'}</h2><p class="note">${LOKAL?'Ihr kommt zurück zu den Einstellungen.':role==='host'?'Die laufende Partie wird für alle beendet.':'Deine Partie läuft weiter, du kannst aus der Lobby zurückkommen.'}</p><button class="btn go" data-a="y">${LOKAL?'Beenden':'Zur Lobby'}</button><button class="btn" data-a="n">Weiterspielen</button>`,a=>a==='y'&&los());
}
document.addEventListener('click',ev=>{const b=ev.target.closest?.('#b-exit');if(b&&!b.dataset.ok&&Q&&S?.phase==='play'){ev.stopPropagation();zurLobby()}},true);
let mcb=null;document.body.insertAdjacentHTML('beforeend','<div id="modal" hidden></div><div id="toast" role="status"></div>');
function modal(h,cb){mcb=cb;$('modal').innerHTML=`<div class="dlg" role="dialog" aria-modal="true">${h}</div>`;$('modal').hidden=false;$('modal').querySelector('button')?.focus({preventScroll:true})}
$('modal').onclick=ev=>{const b=ev.target.closest('button');
 if(b?.dataset.set||b?.dataset.brett){if(b.dataset.set)optik.pieces=b.dataset.set;else optik.board=b.dataset.brett;setzeOptik();b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));return}
 if(b||ev.target===$('modal')){const f=mcb;mcb=null;$('modal').hidden=true;f?.(b?.dataset.a)}};
let tt;function toast(t){$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),2200)}
async function vollbild(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{toast('Vollbild ist hier nicht möglich')}}
// PC: Coach und Knöpfe neben dem Brett, Handy: darunter
const wide=matchMedia('(min-width:900px)');
function place(){const c=$('coach'),a=$('acts');if(!c)return;if(wide.matches){$('right').prepend(c);$('right').append(a)}else document.querySelector('.left').append(c,a)}
wide.addEventListener('change',()=>{place();if(S?.phase==='play'&&G)renderAll()});addEventListener('resize',()=>{if(G)drawGraph()});
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!$('modal').hidden)return $('modal').click();if(!G||S?.g?.ph==='wahl'||!$('modal').hidden||ev.target.matches?.('input'))return;if(/^Arrow(Left|Right)$/.test(ev.key)){ev.preventDefault();follow=true;jump(view+(ev.key==='ArrowLeft'?-1:1))}if(ev.key==='f'&&!ev.metaKey&&!ev.ctrlKey)TUN.dreh()});

/* ---------- Uhren ---------- */
const uhrMs=x=>S.left&&S.g.ph==='spiel'&&(S.g.m.length%2?'b':'w')===x?Math.max(0,dead-Date.now()):S.g.uhr[x];
function drawClk(){if(!S?.g?.uhr||!S.cfg.t)return;for(const x of'wb'){const u=document.querySelector(`[data-clk=${x}]`);if(!u)continue;const t=uhrMs(x),s=Math.ceil(t/1000),h=t<10000&&t>0&&S.left?(t/1000).toFixed(1).replace('.',','):Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),an=S.g.ph==='spiel'&&(S.g.m.length%2?'b':'w')===x;if(u.textContent!==h)u.textContent=h;u.classList.toggle('on',an);u.classList.toggle('low',an&&t<20000)}}
setInterval(()=>{if(S?.phase==='play'&&G)drawClk()},100);

setzeOptik();
starte(SPIEL);
