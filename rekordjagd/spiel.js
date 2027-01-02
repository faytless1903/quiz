// Rekordjagd: Zu einem Oberthema („Wer nennt die schnellsten Tiere?“) gibt es fünf Runden mit je einer Unterkategorie. Die echten Werte aller fünf Antworten werden addiert, die höchste Summe gewinnt.
const RUNDEN=5;
for(const k in LISTEN)LISTEN[k]=LISTEN[k].split('\n').map(z=>{const f=z.split('|'),w=f[0].split(';');return{n:w[0],w:w.map(glatt),x:f.slice(1,-1),m:f.at(-1).split(' ')}});
const BILD={laut:'<path d="M6 19h8l14-11v32L14 29H6zM34 17q5 7 0 14M39 11q9 13 0 26"/>',alter:'<path d="M12 5h24M12 43h24M15 5v7q0 6 9 12 9-6 9-12V5M15 43v-7q0-6 9-12 9 6 9 12v7"/>',stadt:ICON.firmen,ziel:ICON.dist,film:ICON.filme,stadion:ICON.vereine};
const WAS={tiere:'ein Tier',laender:'ein Land',berge:'einen Berg',fluss:'einen Fluss',bau:'ein Bauwerk',insel:'eine Insel',stadt:'eine Stadt',ziel:'eine Stadt',stadion:'ein Stadion',film:'einen Film',kcal:'etwas zu essen oder trinken',laut:'etwas Lautes'};
// Zwei Töne der Spielerfarbe im Wechsel, helle Farben dunkler, damit weiße Schrift lesbar bleibt
const ton2=(f,k)=>{const c=FIG.farbe(f),[r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),hell=(r*.3+g*.59+b*.11)>165;return FIG.dunkel(f,(hell?.45:.28)+(k%2?.17:0))};
const thema=id=>THEMEN.find(t=>t.id===id),uName=(t,m)=>t.u.find(u=>u[0]===m)?.[1]||'';
const wertVon=(t,x)=>+String(x.x[t.s]||'').replace('?','')||0,strittig=(t,x)=>String(x.x[t.s]).startsWith('?');
const inU=(x,m)=>m==='*'||(m[0]==='^'?x.n[0]===m[1]:m.split('/').some(k=>x.m.includes(k)));
// Alles, was in dieser Runde zählt, das Beste zuerst. weg = in diesem Thema schon genannt
const moeglich=(t,m,weg)=>LISTEN[t.l].filter(x=>inU(x,m)&&wertVon(t,x)&&!weg.includes(x.n)).sort((a,b)=>wertVon(t,b)-wertVon(t,a));
const rund=x=>+x.toFixed(6);                     // Summen ohne Rundungsreste, sonst gäbe es falsche Gleichstände
function mitEinheit(e0,v,summe){
 const mio=x=>zahl(x/1e6,x<1e7?2:x<1e9?1:0)+' Mio.';
 if(e0==='ew')return(v>=1e6?mio(v):zahl(v))+(summe?'':' Menschen');
 if(e0==='$')return zahl(v/1e6)+' Mio. $';
 if(e0==='Plätze')return zahl(v)+(summe?'':' Plätze');
 if(e0==='km²'&&v>=1e6)return mio(v)+' km²';
 if(e0==='kg'&&v&&v<1)return v<.001?'unter 1 g':zahl(v*1000)+' g';
 return zahl(v,v<10?2:v<1000?1:0)+' '+(e0==='Jahre'&&v===1?'Jahr':e0);
}
// Sucht die Antwort in der Liste. Gleichnamige (zwei Feldberge) und ähnlich geschriebene: zuerst, was zur Unterkategorie passt.
function suche(t,m,text,weg=[]){
 const a=glatt(text),l=LISTEN[t.l];if(!a)return null;
 const gut=x=>(inU(x,m)?4:0)+(wertVon(t,x)?2:0)+(weg.includes(x.n)?0:1),beste=c=>c.sort((x,y)=>gut(y)-gut(x)||wertVon(t,y)-wertVon(t,x))[0];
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
// Was genau gemessen wird, damit Claude nach demselben Maßstab urteilt wie die Liste
const MASS={tempo:'Spitzentempo in km/h (Vögel auch im Sturzflug)',gewicht:'Gewicht großer ausgewachsener Tiere in kg',alter:'Höchstalter in Jahren',laut:'Lautstärke in dB aus der Nähe',kcal:'Kalorien in kcal je 100 g oder 100 ml',stadt:'Einwohner der deutschen Stadt',ziel:'Luftlinie von Berlin in km',film:'weltweites Einspielergebnis in Dollar, ganze Zahl',stadion:'Zuschauerplätze',flaeche:'Fläche in km²',ew:'Einwohner des Landes',insel:'Fläche in km²',berge:'Höhe in m über dem Meer',fluss:'Länge in km',bau:'Höhe in m'};
function massstab(t,m){const l=moeglich(t,m,[]),n=Math.min(14,l.length);return Array.from({length:n},(_,i)=>l[Math.floor(i*l.length/n)]).map(x=>x.n+' = '+wertVon(t,x)).join(', ')}
starte({
 key:'rekord',titel:'Rekordjagd',min:2,
 cats:THEMEN.map(t=>({id:t.id,t:t.t,icon:BILD[t.id]||ICON[t.id]})),
 text:'Wer nennt die Schnellsten, Größten und Höchsten?',
 leute:'Für 2 bis 10 Spieler.',
 mehr:()=>({rt:H.rt}),                         // das Thema steht auch nach dem Spiel noch im Stand, für die Einheit beim Endstand
 pkt:p=>mitEinheit((thema(S.rt)||THEMEN[0]).e,p.pts),
 opts:[{k:'t',t:'Bedenkzeit',a:[[0,'aus'],[30,'30 s'],[45,'45 s'],[60,'60 s']],d:45}],
 lokal:g=>g.ph==='tipp'?'r':null,
 lokalText:'Ihr antwortet verdeckt nacheinander und gebt das Gerät weiter.',
 neu(){
  const t=thema(H.cfg.cat)||ziehe(THEMEN,t=>'rekord:'+t.id,1)[0];
  H.g={neu:{},n:0,total:RUNDEN,t:t.id,u:ziehe(t.u,u=>t.id+':'+u[0],RUNDEN).map(u=>u[0]),lauf:{},weg:[]};H.rt=t.id;this.frage();
 },
 frage(){const g=H.g;Object.assign(g,{r:g.n++,tips:{},falsch:{}});rein();phase('tipp',H.cfg.t)},
 aufl(){
  const g=H.g,t=thema(g.t);
  for(const[id,n]of Object.entries(g.tips)){const x=LISTEN[t.l].find(y=>y.n===n),v=x?wertVon(t,x):g.neu[n],p=P(id);(g.lauf[id]??=[])[g.r]={n,v,...(!x?{s:2}:strittig(t,x)?{s:1}:{})};if(p){punkte(p,v);p.pts=rund(p.pts)}}
  for(const id in g.lauf)g.lauf[id]=Array.from({length:g.r+1},(_,i)=>g.lauf[id][i]||null);
  g.weg=[...new Set([...g.weg,...Object.values(g.tips)])];phase('aufl',0);
 },
 act(p,a){
  const g=H.g;if(g.ph!=='tipp'||g.tips[p.id])return;const text=clip(a.t,60);if(!glatt(text))return;
  const t=thema(g.t),m=g.u[g.r],nein=h=>{p.hint=h;g.falsch[p.id]=text},x=suche(t,m,text,g.weg);
  if(x)return this.nimm(p,t,m,x,nein);
  // Nicht in der Liste: Claude nennt den Wert. Meint die Antwort doch etwas aus der Liste, zählt deren Wert
  const max=Math.max(...LISTEN[t.l].map(y=>wertVon(t,y)))*1.02;
  if(!Ki.frag(p,{art:'wert',frage:`${t.q} Unterkategorie: ${uName(t,m)}. Gemessen wird: ${MASS[t.id]}.`,antwort:text,hilfe:massstab(t,m),max},u=>{
   if(!u?.ok)return nein(`„${text}“ ${u?.grund?'zählt nicht. '+u.grund:'kenne ich nicht.'} Nimm etwas anderes.`);
   const y=suche(t,m,u.name,g.weg);if(y)return this.nimm(p,t,m,y,nein);
   if(m[0]==='^'&&u.name[0].toUpperCase()!==m[1])return nein(`${u.name} passt nicht zu „${uName(t,m)}“.`);
   if(g.weg.includes(u.name))return nein(`${u.name} war bei diesem Thema schon dran.`);
   g.neu[u.name]=rund(u.wert);p.hint='';g.tips[p.id]=u.name;
  }))nein(`„${text}“ kenne ich nicht. Nimm etwas anderes.`);
 },
 nimm(p,t,m,x,nein){
  const g=H.g;
  if(!inU(x,m))return nein(`${x.n} passt nicht zu „${uName(t,m)}“.`);
  if(!wertVon(t,x))return nein(`Zu ${x.n} habe ich keinen verlässlichen Wert. Nimm etwas anderes.`);
  if(g.weg.includes(x.n))return nein(`${x.n} war bei diesem Thema schon dran.`);
  p.hint='';g.tips[p.id]=x.n;
 },
 fertig(id){const g=H.g;return g.ph!=='tipp'||!!g.tips[id]},
 weiter(){const g=H.g,a=aktiv();if(g.ph==='tipp'&&a.length&&a.every(p=>g.tips[p.id]))this.aufl()},
 zeit(){const g=H.g;g.ph==='tipp'?this.aufl():g.n>=g.total?schluss():this.frage()},
 gesehen:g=>['rekord:'+g.t,g.t+':'+g.u[g.r]],
 sicht(){const g=H.g,a=g.ph==='aufl';return{ph:g.ph,n:g.n,total:g.total,t:g.t,u:g.u,r:g.r,lauf:g.lauf,weg:g.weg,tips:a?g.tips:null,falsch:a?g.falsch:null,
  meins:a?null:Object.fromEntries(Object.keys(g.tips).map(id=>[id,1]))}},
 zeige(){
  const g=S.g,t=thema(g.t),i=ich(),a=g.ph==='aufl',ok=i?.ok||offen,host=role==='host',u=uName(t,g.u[g.r]),n=Math.max(1,S.pl.length),e1=(x,s)=>mitEinheit(t.e,x,s);
  // Der Führende füllt so viel der Bahn, wie Runden gespielt sind, alle anderen im Verhältnis dazu
  const top0=Math.max(0,...S.pl.map(p=>p.pts)),teil=v=>top0?v/top0*(a?g.r+1:g.r)/RUNDEN*100:0;
  const bahn=p=>{
   const l=g.lauf[p.id]||[],x=a&&l[g.r],f=a&&!x&&g.falsch?.[p.id],da=p.on&&p.in;
   const sag=!p.on?['ruhig','offline']:p.weg?['ruhig','pausiert']:!p.in?['ruhig','ab der nächsten Runde dabei']:x?['',`${e(x.n)} <small><em>${e(e1(x.v))}</em></small>`]:f?['nix',`<b>${e(f)}</b> <small>zählt nicht</small>`]:a?['ruhig','keine Antwort']:p.pr?['ruhig','wird geprüft …']:p.ok?['fertig','hat geantwortet']:['ruhig','überlegt noch'];
   return `<div class="bahn ${da?'':'weg'}"><div class="wer">${face(p.f)}<b>${e(p.name)}</b></div>
   <div class="spur">${l.map((y,k)=>y?`<div class="teil ${a&&k===g.r?'neu':''} ${teil(y.v)<8?'kurz':''}" style="--w:${teil(y.v).toFixed(2)};--c:${ton2(p.f,k)}" title="${e(y.n)}, ${e(e1(y.v))}"><span><b>${e(y.n)}</b><small>${e(e1(y.v))}</small></span></div>`:'').join('')}</div>
   <div class="sag ${sag[0]}">${sag[1]}</div><strong class="summe">${e(e1(p.pts,1))}</strong></div>`};
  const r=a?S.pl.map(p=>[p,g.lauf[p.id]?.[g.r]]).filter(x=>x[1]):[],top=Math.max(0,...r.map(x=>x[1].v)),sieg=r.filter(x=>x[1].v===top);
  const text=!a?'':(sieg.length?`Diese Runde ${e(t.am)}: <b>${e(sieg[0][1].n)}</b> von ${e(sieg.map(x=>x[0].name).join(', '))}, ${e(e1(top))}${sieg[0][1].s===1?' (Wert umstritten)':sieg[0][1].s===2?' (Wert von Claude)':''}`:'');
  return kopf(e(t.q),`<span class="chip">Runde ${g.r+1} von ${RUNDEN}</span>`)+
  `<div class="unter">${g.u.map((m,k)=>`<div class="${k<g.r?'zu':k===g.r?'an':''}">${e(uName(t,m))}</div>`).join('')}</div><p class="jetzt">${e(u)}</p>
  ${!a&&i?.in&&!ok?`<form id="f-rek" class="eing"><input id="rek${S.z}" maxlength="60" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Deine Antwort" placeholder="${LOKAL?e(i.name)+', nenne':'Nenne'} ${WAS[t.l]}"><button class="main">Nennen</button><p class="hin sub ${i.hint?'bad':''}" role="status">${i.hint?e(i.hint):g.weg.length?'Was bei diesem Thema schon dran war, zählt nicht mehr.':'Kleine Tippfehler sind egal.'}</p></form>`
   :!a&&i?.pr?`<p class="sub best" role="status">${KI_WARTE}</p>`:!a&&i?.in?'<p class="sub best" role="status">Deine Antwort ist drin. Die anderen überlegen noch.</p>':''}
  <div class="bahnen ${n>6?'viele':''} ${a?'':'tippt'}" style="--n:${n}">${S.pl.map(bahn).join('')}</div>
  ${a?`<p class="sub best" role="status">${text}</p>`:''}
  ${host||a?fuss(a?weiterText():'Zeit beenden'):''}`;
 },
 nach(){const x=$('rek'+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}},
 // Bots nennen meist etwas Bekanntes aus der oberen Hälfte
 bot(){const g=H.g;if(g?.ph!=='tipp')return;const t=thema(g.t);for(const p of botsDa())if(!g.tips[p.id]&&botDran(p,5,16)){const l=moeglich(t,g.u[g.r],g.weg);if(!l.length)return;botTut(p,{t:l[Math.floor(l.length*.6*Math.random()**1.5)].n});if(H.g.ph!=='tipp')return}},
 melde(){const g=S.g,t=thema(g.t),x=Object.values(g.tips||{}).join(', ');return g.ph==='aufl'&&{f:t.t+': '+uName(t,g.u[g.r]),l:x?'Genannt: '+x:'Keine gültige Antwort',ohne:1}},
 absenden(f){if(f!=='f-rek')return;const x=$('rek'+S.z),t=clip(x.value,60);if(!t)return;x.value='';sende({t})},
 auto(){const x=$('rek'+S.z);if(x&&clip(x.value,60))sende({t:x.value})}
});
