// Rekordjagd: Zu einem Oberthema („Wer nennt die schnellsten Tiere?“) gibt es fünf Runden mit je einer Unterkategorie. Je größer der Wert der Antwort, desto mehr Punkte.
const RUNDEN=5;
for(const k in LISTEN)LISTEN[k]=LISTEN[k].split('\n').map(z=>{const f=z.split('|'),w=f[0].split(';');return{n:w[0],w:w.map(glatt),x:f.slice(1,-1),m:f.at(-1).split(' ')}});
const WAS={tiere:'ein Tier',laender:'ein Land',berge:'einen Berg',fluss:'einen Fluss',bau:'ein Bauwerk'};
// Zwei Töne der Spielerfarbe im Wechsel, helle Farben dunkler, damit weiße Schrift lesbar bleibt
const ton2=(f,k)=>{const c=FIG.farbe(f),[r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),hell=(r*.3+g*.59+b*.11)>165;return FIG.dunkel(f,(hell?.45:.28)+(k%2?.17:0))};
const thema=id=>THEMEN.find(t=>t.id===id),uName=(t,m)=>t.u.find(u=>u[0]===m)?.[1]||'';
const wertVon=(t,x)=>+String(x.x[t.s]||'').replace('?','')||0,strittig=(t,x)=>String(x.x[t.s]).startsWith('?');
const inU=(x,m)=>m[0]==='^'?x.n[0]===m[1]:m.split('+').every(k=>x.m.includes(k));
// Alles, was in dieser Runde zählt, das Beste zuerst. weg = in diesem Thema schon genannt
const moeglich=(t,m,weg)=>LISTEN[t.l].filter(x=>inU(x,m)&&wertVon(t,x)&&!weg.includes(x.n)).sort((a,b)=>wertVon(t,b)-wertVon(t,a));
const lohn=(t,v,max)=>Math.max(1,Math.min(100,Math.round(100*(v/max)**t.x)));
function mitEinheit(e0,v){
 if(e0==='ew')return v>=1e6?zahl(v/1e6,v<1e8?1:0)+' Mio. Menschen':zahl(v,0)+' Menschen';
 if(e0==='kg'&&v<1)return v<.001?'unter 1 g':zahl(v*1000,0)+' g';
 return zahl(v,v<10?2:v<100?1:0)+' '+e0;
}
// Sucht die Antwort in der Liste. Gleichnamige (zwei Feldberge) und ähnlich geschriebene: zuerst, was zur Unterkategorie passt.
function suche(t,m,text){
 const a=glatt(text),l=LISTEN[t.l];if(!a)return null;
 const gut=x=>(inU(x,m)?2:0)+(wertVon(t,x)?1:0),beste=c=>c.sort((x,y)=>gut(y)-gut(x)||wertVon(t,y)-wertVon(t,x))[0];
 const genau=l.filter(x=>x.w.includes(a));if(genau.length)return beste(genau);
 let bd=3,c=[];
 for(const x of l)for(const b of x.w){
  const rest=b.length>3&&a.startsWith(b)?a.slice(b.length):null;let d=9;
  if(rest!=null&&/^(e?n|e|s|er|berg|fluss|gebirge)$/.test(rest))d=.5;
  else if(!/\d/.test(a+b)&&!anders(a,b)&&a.length>3){const n=b.length;d=abstand(a,b);if(d>(n<4?0:n<5?(inU(x,m)&&a[0]===b[0]?1:0):n<8?1:2))d=9}
  if(d<bd){bd=d;c=[x]}else if(d===bd&&d<9)c.push(x);
 }
 return c.length?beste(c):null;
}
starte({
 key:'rekord',titel:'Rekordjagd',min:2,
 cats:THEMEN.map(t=>({id:t.id,t:t.t,icon:ICON[t.id]})),
 text:'Wer nennt die Schnellsten, Größten und Höchsten?',
 leute:'Für 2 bis 10 Spieler.',
 opts:[{k:'n',t:'Themen',a:[[1,'1'],[2,'2'],[3,'3']],d:2},{k:'t',t:'Bedenkzeit',a:[[0,'aus'],[30,'30 s'],[45,'45 s'],[60,'60 s']],d:45}],
 lokal:g=>g.ph==='tipp'?'r':null,
 lokalText:'Ihr antwortet verdeckt nacheinander und gebt das Gerät weiter.',
 neu(){
  const c=H.cfg.cat,n=H.cfg.n,th=thema(c)?Array(n).fill(thema(c)):ziehe(THEMEN,t=>'rekord:'+t.id,n),frei={},l=[];
  for(const t of th){frei[t.id]??=ziehe(t.u,u=>t.id+':'+u[0],t.u.length);if(frei[t.id].length<RUNDEN)frei[t.id]=mix(t.u);l.push({t:t.id,u:frei[t.id].splice(0,RUNDEN).map(u=>u[0])})}
  H.g={n:0,total:l.length*RUNDEN,l};this.frage();
 },
 frage(){
  const g=H.g,r=g.n++%RUNDEN;if(!r)Object.assign(g,g.l[(g.n-1)/RUNDEN],{lauf:{},weg:[]});
  Object.assign(g,{r,tips:{},falsch:{},best:null});rein();phase('tipp',H.cfg.t);
 },
 aufl(){
  const g=H.g,t=thema(g.t),m=g.u[g.r],frei=moeglich(t,m,g.weg),max=wertVon(t,frei[0]||{x:[]})||1;
  for(const[id,n]of Object.entries(g.tips)){const x=LISTEN[t.l].find(y=>y.n===n),v=wertVon(t,x),pkt=lohn(t,v,max);(g.lauf[id]??=[])[g.r]={n,v,pkt};punkte(P(id),pkt)}
  for(const id in g.lauf)g.lauf[id]=Array.from({length:g.r+1},(_,i)=>g.lauf[id][i]||null);
  g.best=frei[0]?{n:frei[0].n,v:max,s:strittig(t,frei[0])}:null;
  g.weg=[...new Set([...g.weg,...Object.values(g.tips)])];phase('aufl',0);
 },
 act(p,a){
  const g=H.g;if(g.ph!=='tipp'||g.tips[p.id])return;const text=clip(a.t,40);if(!glatt(text))return;
  const t=thema(g.t),m=g.u[g.r],x=suche(t,m,text),nein=h=>{p.hint=h;g.falsch[p.id]=text};
  if(!x)return nein(`„${text}“ kenne ich nicht. Nimm etwas anderes.`);
  if(!inU(x,m))return nein(`${x.n} passt nicht zu „${uName(t,m)}“.`);
  if(!wertVon(t,x))return nein(`Zu ${x.n} habe ich keinen verlässlichen Wert. Nimm etwas anderes.`);
  if(g.weg.includes(x.n))return nein(`${x.n} war bei diesem Thema schon dran.`);
  p.hint='';g.tips[p.id]=x.n;
 },
 fertig(id){const g=H.g;return g.ph!=='tipp'||!!g.tips[id]},
 weiter(){const g=H.g,a=aktiv();if(g.ph==='tipp'&&a.length&&a.every(p=>g.tips[p.id]))this.aufl()},
 zeit(){const g=H.g;g.ph==='tipp'?this.aufl():g.n>=g.total?schluss():this.frage()},
 gesehen:g=>['rekord:'+g.t,g.t+':'+g.u[g.r]],
 sicht(){const g=H.g,a=g.ph==='aufl';return{ph:g.ph,n:g.n,total:g.total,t:g.t,u:g.u,r:g.r,lauf:g.lauf,weg:g.weg,best:a?g.best:null,tips:a?g.tips:null,falsch:a?g.falsch:null,
  meins:a?null:Object.fromEntries(Object.keys(g.tips).map(id=>[id,1]))}},
 zeige(){
  const g=S.g,t=thema(g.t),i=ich(),a=g.ph==='aufl',ok=i?.ok||offen,host=role==='host',u=uName(t,g.u[g.r]),n=Math.max(1,S.pl.length),e1=x=>mitEinheit(t.e,x);
  const bahn=p=>{
   const l=g.lauf[p.id]||[],x=a&&l[g.r],f=a&&!x&&g.falsch?.[p.id],da=p.on&&p.in;
   const sag=!p.on?['ruhig','offline']:p.weg?['ruhig','pausiert']:!p.in?['ruhig','ab der nächsten Runde dabei']:x?['',`${e(x.n)} <em>+${x.pkt}</em> <small>${e(e1(x.v))}</small>`]:f?['nix',`<b>${e(f)}</b> <small>zählt nicht</small>`]:a?['ruhig','keine Antwort']:p.ok?['fertig','hat geantwortet']:['ruhig','überlegt noch'];
   return `<div class="bahn ${da?'':'weg'}"><div class="wer">${face(p.f)}<b>${e(p.name)}</b></div>
   <div class="spur">${l.map((y,k)=>y?`<div class="teil ${a&&k===g.r?'neu':''} ${y.pkt<38?'kurz':''}" style="--w:${y.pkt/RUNDEN};--c:${ton2(p.f,k)}" title="${e(y.n)}, ${e(e1(y.v))}"><span><b>${e(y.n)}</b><small>${e(e1(y.v))}</small></span></div>`:'').join('')}</div>
   <div class="sag ${sag[0]}">${sag[1]}</div><strong class="summe">${zahl(p.pts)}</strong></div>`};
  const r=a?S.pl.map(p=>[p,g.lauf[p.id]?.[g.r]]).filter(x=>x[1]):[],top=Math.max(0,...r.map(x=>x[1].v)),sieg=r.filter(x=>x[1].v===top);
  const text=!a?'':(sieg.length?`Diese Runde ${e(t.am)}: <b>${e(sieg[0][1].n)}</b> von ${e(sieg.map(x=>x[0].name).join(', '))}, ${e(e1(top))}. `:'')+(g.best&&g.best.v>top?`Möglich gewesen: <b>${e(g.best.n)}</b>, ${e(e1(g.best.v))}${g.best.s?' (Wert umstritten)':''}.`:sieg.length?'Mehr ging nicht.':'');
  return kopf(e(t.q),`<span class="chip">${g.total>RUNDEN?`<span class="breit">Thema ${Math.ceil(g.n/RUNDEN)}/${g.total/RUNDEN}, </span>Runde ${g.r+1}/${RUNDEN}`:`Runde ${g.r+1} von ${RUNDEN}`}</span>`)+
  `<div class="unter">${g.u.map((m,k)=>`<div class="${k<g.r?'zu':k===g.r?'an':''}">${e(uName(t,m))}</div>`).join('')}</div><p class="jetzt">${e(u)}</p>
  ${!a&&i?.in&&!ok?`<form id="f-rek" class="eing"><input id="rek${S.z}" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Deine Antwort" placeholder="${LOKAL?e(i.name)+', nenne':'Nenne'} ${WAS[t.l]}"><button class="main">Nennen</button><p class="hin sub ${i.hint?'bad':''}" role="status">${i.hint?e(i.hint):g.weg.length?'Was bei diesem Thema schon dran war, zählt nicht mehr.':'Kleine Tippfehler sind egal.'}</p></form>`
   :!a&&i?.in?'<p class="sub best" role="status">Deine Antwort ist drin. Die anderen überlegen noch.</p>':''}
  <div class="bahnen ${n>6?'viele':''} ${a?'':'tippt'}" style="--n:${n}">${S.pl.map(bahn).join('')}</div>
  ${a?`<p class="sub best" role="status">${text}</p>`:g.weg.length?`<p class="sub schon">Schon dran: ${e(g.weg.slice().reverse().join(', '))}</p>`:''}
  ${host||a?fuss(a?weiterText():'Zeit beenden'):''}`;
 },
 nach(){const x=$('rek'+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}},
 // Bots nennen meist etwas Bekanntes aus der oberen Hälfte
 bot(){const g=H.g;if(g?.ph!=='tipp')return;const t=thema(g.t);for(const p of botsDa())if(!g.tips[p.id]&&botDran(p,5,16)){const l=moeglich(t,g.u[g.r],g.weg);if(!l.length)return;botTut(p,{t:l[Math.floor(l.length*.6*Math.random()**1.5)].n});if(H.g.ph!=='tipp')return}},
 melde(){const g=S.g,t=thema(g.t),x=Object.values(g.tips||{}).join(', ');return g.ph==='aufl'&&{f:t.t+': '+uName(t,g.u[g.r]),l:(x?'Genannt: '+x+'. ':'')+(g.best?`Bestes: ${g.best.n}, ${mitEinheit(t.e,g.best.v)}`:''),ohne:1}},
 absenden(f){if(f!=='f-rek')return;const x=$('rek'+S.z),t=clip(x.value,40);if(!t)return;x.value='';sende({t})},
 auto(){const x=$('rek'+S.z);if(x&&clip(x.value,40))sende({t:x.value})}
});
