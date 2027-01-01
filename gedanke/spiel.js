// Ein Gedanke: Zweierteams sehen eine Kategorie und schreiben verdeckt ein Wort. Nur bei demselben Wort gibt es Punkte.
// Bei ungerader Zahl spielt ein Dreierteam: alle drei gleich zählt voll, zwei gleiche zählen halb.
const da=id=>{const p=P(id);return !!p&&p.in&&p.on&&!p.weg};
const FARBE=['#5bc0ff','#ff7a66','#7ff0b0','#ffd23f','#c9a5ff'];
// Gleiches Wort trotz Plural oder Tippfehler. Bei kurzen Wörtern kein Tippfehler, sonst gilt Birne als Biene.
const stamm=t=>{const x=glatt(t),y=x.replace(/(en|er|es|e|n|s)$/,'');return y.length>2?y:x};
function gleich(a,b){
 const x=glatt(a),y=glatt(b),n=Math.min(x.length,y.length);if(!x||!y||anders(x,y))return false;if(x===y||stamm(a)===stamm(b))return true;
 return !/\d/.test(x+y)&&x[0]===y[0]&&abstand(x,y)<=(n<6?0:n<9?1:2)}
starte({
 key:'gedanke',titel:'Ein Gedanke',min:2,gut:4,wenig:'Zu zweit seid ihr ein einziges Team. Ab 4 Spielern treten Teams gegeneinander an.',
 opts:[{k:'n',t:'Kategorien',a:[[8,'8'],[12,'12'],[20,'20'],[30,'30']],d:12},{k:'t',t:'Zeit zum Schreiben',a:[[0,'aus'],[15,'15 s'],[30,'30 s'],[45,'45 s']],d:30},{k:'m',t:'Teams',a:[[0,'zufällig'],[1,'selbst wählen'],[2,'jede Runde neu']],d:0}],
 neu(){
  H.g={n:0,total:H.cfg.n,fragen:ziehe(KATEGORIEN,x=>x.k,H.cfg.n),teams:[],wort:{},res:[],wahl:{}};rein();
  if(H.cfg.m===1&&H.pl.filter(p=>p.in).length>3)phase('team',0);else this.frage()},
 // Fehlende und einzelne Leute neu verteilen: Einzelne bilden ein Paar, wer übrig bleibt, holt sich den Dritten eines Teams oder wird selbst der Dritte
 ordne(){
  const g=H.g,alle=H.pl.filter(p=>da(p.id)).map(p=>p.id);
  if(H.cfg.m===2)g.teams=[];
  let t=g.teams.map(x=>x.filter(i=>alle.includes(i)));const fest=t.filter(x=>x.length>1),drin=fest.flat(),frei=mix(alle.filter(i=>!drin.includes(i)));
  while(frei.length>1)fest.push(frei.splice(0,2));
  if(frei.length){const d=fest.find(x=>x.length>2);if(d)fest.push([d.pop(),frei[0]]);else if(fest.length)fest.at(-1).push(frei[0])}
  g.teams=fest;return fest.length>0},
 frage(){
  const g=H.g;rein();if(!this.ordne())return schluss();
  if(g.n>=g.total)return schluss();
  g.q=g.fragen[g.n++];g.wort={};g.res=[];phase('frage',H.cfg.t)},
 werte(){
  const g=H.g;g.res=g.teams.map(t=>{
   const w=t.map(i=>g.wort[i]).filter(Boolean),m=Math.max(0,...w.map(a=>w.filter(b=>gleich(a,b)).length));
   return m===t.length?100:m>1?50:0});
  g.echt=[...g.res];g.teams.forEach((t,k)=>t.forEach(i=>punkte(P(i),g.res[k])));phase('aufl',0)},
 // Der Admin kann ein Ergebnis umdrehen, etwa bei zwei Schreibweisen oder einem Wort, das nicht passt
 dreh(k){const g=H.g;if(g?.ph!=='aufl'||!g.teams[k])return;const neu=g.res[k]?0:g.echt[k]||100,d=neu-g.res[k];g.res[k]=neu;g.teams[k].forEach(i=>punkte(P(i),d));push()},
 act(p,a){
  const g=H.g;
  if(g.ph==='team'){const z=a.team;delete g.wahl[p.id];if(Number.isInteger(z)&&z>=0&&z<this.zahlTeams()&&Object.values(g.wahl).filter(x=>x===z).length<2)g.wahl[p.id]=z;return}
  if(g.ph==='frage'&&g.teams.flat().includes(p.id)){const t=clip(a.t,40);if(glatt(t))g.wort[p.id]=t}},
 zahlTeams:()=>Math.max(1,Math.floor(H.pl.filter(p=>da(p.id)).length/2)),
 los(){const g=H.g,t=Array.from({length:this.zahlTeams()},()=>[]);for(const[i,z]of Object.entries(g.wahl))if(da(i)&&t[z])t[z].push(i);
  // Wer nicht gewählt hat, füllt die freien Plätze auf
  const frei=mix(H.pl.filter(p=>da(p.id)&&!t.flat().includes(p.id)).map(p=>p.id));for(const x of [...t].sort((a,b)=>b.length-a.length))while(x.length<2&&frei.length)x.push(frei.pop());
  g.teams=t;this.frage()},
 bot(){
  const g=H.g;if(g?.ph!=='frage')return;
  for(const p of botsDa())if(!g.wort[p.id]&&g.teams.flat().includes(p.id)&&botDran(p,3,9)){const r=Math.random(),a=g.q.a;botTut(p,{t:a[r<.55?0:r<.8?1:r<.93?2:3]||a[0]});if(H.g!==g||g.ph!=='frage')return}},
 fertig(id){const g=H.g;return g.ph==='frage'?!!g.wort[id]:g.ph==='team'?id in g.wahl:false},
 weiter(){
  const g=H.g;if(g.ph==='frage'){const l=g.teams.flat().filter(da);if(!l.length||l.every(i=>g.wort[i]))this.werte()}
  else if(g.ph==='team'){const l=H.pl.filter(p=>da(p.id)&&!p.bot);if(l.length&&l.every(p=>p.id in g.wahl))this.los()}},
 zeit(){const g=H.g;g.ph==='team'?this.los():g.ph==='frage'?this.werte():this.frage()},
 gesehen:g=>[g.q],
 sicht(){const g=H.g,a=g.ph==='aufl';return{ph:g.ph,n:g.n,total:g.total,q:g.q?.k||'',teams:g.teams,m:H.cfg.m,res:g.res,wort:a?g.wort:{},...(g.ph==='team'?{wahl:g.wahl,zt:this.zahlTeams()}:{})}},
 zeige(){
  const g=S.g,a=g.ph==='aufl',host=role==='host',pl=id=>S.pl.find(p=>p.id===id),nm=id=>pl(id)?.name||'?',mein=g.teams.findIndex(t=>t.includes(me));
  if(g.ph==='team'){
   const w=g.wahl;
   return kopf('Wer spielt mit wem?')+`<div class="teams" style="--c:${Math.min(g.zt,3)}">${Array.from({length:g.zt},(_,k)=>{const l=Object.keys(w).filter(i=>w[i]===k);
    return `<section class="tm" style="--f:${FARBE[k%5]}"><h2>Team ${k+1}</h2>${[0,1].map(x=>l[x]?`<div class="pl">${face(pl(l[x])?.f||0)}<b>${e(nm(l[x]))}${l[x]===me?' (du)':''}</b></div>`:'<div class="pl leer">frei</div>').join('')}${ich()?.in?`<button data-team="${w[me]===k?-1:k}" ${l.length>1&&w[me]!==k?'disabled':''} aria-pressed="${w[me]===k}">${w[me]===k?'Verlassen':'Hier mitspielen'}</button>`:''}</section>`}).join('')}</div>
    <p class="sub">Sobald alle gewählt haben, geht es los. ${S.pl.filter(p=>p.in).length%2?'Einer bleibt übrig und wird der Dritte in einem Team.':''}</p>`+(host?fuss('Rest zufällig verteilen'):'')}
  const partner=mein<0?[]:g.teams[mein].filter(i=>i!==me).map(nm),wer=partner.join(' und '),meins=offen?.a?.t||store.get('wort')?.[S.z];
  const karte=(t,k)=>{const r=g.res[k];return `<section class="tm ${k===mein?'ich':''} ${a?r?'gut':'nix':''}" style="--f:${FARBE[k%5]}"><h2>Team ${k+1}${a?`<em>${r?'+'+r:'0'}</em>`:''}</h2>
   ${t.map(i=>{const p=pl(i);return `<div class="pl">${face(p?.f||0)}<b>${e(nm(i))}${i===me?' (du)':''}<small>${!p||!p.on?'offline':p.weg?'pausiert':a?zahl(p.pts)+' Punkte':p.ok?'fertig':'schreibt …'}</small></b>${a?`<strong>${g.wort[i]?e(g.wort[i]):'–'}</strong>`:p?.ok?'<i class="ok">✓</i>':''}</div>`}).join('')}
   ${a&&host?`<button data-dreh="${k}">${r?'Zählt nicht':'Zählt doch'}</button>`:''}</section>`};
  const r=mein<0?null:g.res[mein];
  const titel=a?(r==null?'Auflösung':r===100?'Ein Gedanke!':r?'Zwei von drei':'Leider verschieden'):mein<0?TV?'Ein Gedanke':'Du bist ab der nächsten Kategorie dabei':`Denk wie ${e(wer)}`;
  return kopf(titel,`<span class="chip">${g.n}/${g.total}</span>`)+
  `<div class="kat"><small>Kategorie</small><b>${e(g.q)}</b></div>
  ${!a&&mein>=0?`<form id="f-w" class="eing"><input id="u${S.z}" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Dein Wort" placeholder="Dein Wort"><button class="main">${meins?'Ändern':'Abgeben'}</button></form>
  <p class="sub ${meins?'good':''}">${meins?`Dein Wort: ${e(meins)}`:`Schreib dasselbe wie ${e(wer)}. Nichts verraten!`}</p>`:''}
  <div class="teams" style="--c:${g.teams.length===4?2:Math.min(g.teams.length,3)}">${g.teams.map(karte).join('')}</div>${host||a?fuss(a?weiterText():'Auflösen'):''}`},
 nach(){const x=$('u'+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}},
 klick(b,d){if(d.team!=null)sende({team:+d.team});else if(d.dreh!=null&&H)this.dreh(+d.dreh)},
 absenden(f){if(f!=='f-w')return;const x=$('u'+S.z),t=clip(x?.value,40);if(!t)return;x.value='';store.set('wort',{[S.z]:t});sende({t})},
 auto(){const x=$('u'+S.z);if(x&&clip(x.value,40)){store.set('wort',{[S.z]:clip(x.value,40)});sende({t:x.value})}}
});
