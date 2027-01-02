// Tauchgang: Je seltener die richtige Antwort, desto tiefer taucht man und desto mehr Punkte gibt es.
// Spielart 1 (Gleichzeitig): Alle antworten gleichzeitig. Spielart 2 (Luftblase): reihum, bis die Blase bei jemandem platzt.
const STUFE={10:['An der Oberfläche',.1],30:['Flaches Wasser',.32],60:['Dämmerzone',.56],85:['Tiefsee',.8],100:['Meeresgrund',1]};
const EXTRA=300,MAXLEBEN=5,MINZUG=8000;        // Luftblase: Punkte für ein Extraleben, höchstens so viele Leben, Mindestzeit pro Zug (ms)
// Ein paar Antworten je Stufe als Maßstab für Claude
const massstab=f=>Object.keys(STUFE).map(x=>x+' Punkte: '+f.a.filter(y=>y.x===+x).slice(0,10).map(y=>y.t).join(', ')).join(' | ');
const frageZu=q=>FR.find(f=>f.q===q);
const herzen=n=>`<span class="hz" aria-label="${n} Leben">${'♥'.repeat(n)}</span>`;
// Läuft gerade eine Suche bei Wikipedia? Spieler → {text, seit}. Nur beim Gastgeber, nicht im Spielstand
const OFFEN=new Map();
const lebt=id=>{const p=P(id);return H.g.leben[id]>0&&!!p?.on&&!p.weg};
const ALLE=[{k:'m',t:'Spielart',a:[[1,'Gleichzeitig'],[2,'Luftblase']],d:1},{k:'n',t:'Fragen',a:[[5,'5'],[7,'7'],[10,'10'],[15,'15']],d:7},{k:'t',t:'Bedenkzeit',a:[[0,'aus'],[25,'25 s'],[40,'40 s']],d:25},{k:'l',t:'Leben',a:[[1,'1'],[2,'2'],[3,'3']],d:2}];
starte({
 key:'tief',titel:'Tauchgang',
 get min(){return setup?.cfg.m===2?2:1},
 get opts(){const m=setup?.cfg.m;return ALLE.filter(o=>!m||o.k==='m'||(m===2)===(o.k==='l'))},
 // Bei der Luftblase zählen keine Punkte, sondern wie viele man überlebt hat
 get pkt(){return S?.cfg?.m===2?p=>p.pts?`${p.pts} überlebt`:'zuerst raus':null},
 lokal:g=>g.ph==='tauch'?'r':g.ph==='blase'?[g.dran]:null,
 lokalText:'Gleichzeitig: Ihr antwortet verdeckt nacheinander und gebt das Gerät weiter. Luftblase: Alle schauen zu, wer dran ist, tippt.',
 neu(){
  if(H.cfg.m===2){const r=mix(aktiv0()).map(p=>p.id);H.g={m:2,n:0,reihe:r,leben:Object.fromEntries(r.map(i=>[i,H.cfg.l])),luft:{},raus:[],dran:r[r.length-1]};return this.runde()}
  const l=ziehe(FR,x=>x.q,H.cfg.n).map(f=>f.q);H.g={m:1,n:0,total:l.length,l};this.frage();
 },
 // ---------- Gleichzeitig
 frage(){const g=H.g;g.q=g.l[g.n++];g.tips={};g.falsch={};g.tiefer=[];rein();phase('tauch',H.cfg.t)},
 aufl(){
  const g=H.g,da=new Set(Object.values(g.tips).map(t=>t.t));for(const[id,t]of Object.entries(g.tips))punkte(P(id),t.x);
  g.tiefer=mix(voll(frageZu(g.q)).a.filter(x=>!x.z&&x.x>=85&&!da.has(x.t))).slice(0,4).map(x=>x.t);phase('aufl',0);
 },
 // ---------- Luftblase
 runde(){
  const g=H.g;g.n++;g.q=ziehe(FR.filter(f=>f.a.length>=40),x=>x.q,1)[0].q;g.wort={};g.weg=[];g.opfer=null;g.tiefer=[];rein();
  this.reihum();g.platzt=Date.now()+10000+Math.random()*20000;
 },
 // Nächster in der Reihe, der noch lebt. Die Blase läuft weiter, es bleiben aber mindestens 8 Sekunden.
 reihum(){const g=H.g,r=g.reihe,i=r.indexOf(g.dran);for(let k=1;k<=r.length;k++){const id=r[(i+k)%r.length];if(lebt(id)){g.dran=id;break}}g.platzt=Math.max(g.platzt||0,Date.now()+MINZUG);phase('blase',0)},
 platzen(){
  const g=H.g,da=new Set(g.weg);g.opfer=g.dran;if(--g.leben[g.dran]<1)g.raus.push(g.dran);
  g.tiefer=mix(voll(frageZu(g.q)).a.filter(x=>!x.z&&x.x>=60&&!da.has(x.t))).slice(0,4).map(x=>x.t);phase('plopp',6);
 },
 vorbei(){return H.g.reihe.filter(lebt).length<2},
 // Endstand: ein Punkt für jeden, den man überlebt hat. Wer erst später dazukam, zählt nicht mit
 ende(){const g=H.g;for(const p of H.pl)if(!g.reihe.includes(p.id))p.in=false;g.raus.forEach((id,i)=>{const p=P(id);if(p)p.pts=i});for(const id of g.reihe)if(g.leben[id]>0){const p=P(id);if(p)p.pts=lebt(id)?g.reihe.length-1:g.raus.length}schluss()},
 // ----------
 act(p,a){
  const g=H.g,f=frageZu(g.q);
  if(g.ph==='aufl'){const t=g.falsch[a.gilt];if(p.id===me&&t&&!g.tips[a.gilt]){g.tips[a.gilt]={t,x:FUNDPUNKTE};punkte(P(a.gilt),FUNDPUNKTE)}return}
  const text=clip(a.t,40);if(!glatt(text)||g.ph==='tauch'&&g.tips[p.id]||g.ph==='blase'&&g.dran!==p.id)return;
  const x=finde(f,text);OFFEN.delete(p.id);
  if(x)return this.antwort(p,text,x);
  // Unbekanntes bewertet Claude. Gibt es kein Urteil (Limit, keine Verbindung), hilft Wikipedia
  const sonst=()=>voll(f).regel?this.suchen(p,f,text):this.antwort(p,text,null);
  const fragt=Ki.frag(p,{art:'selten',frage:'Nenne '+f.q,antwort:text,hilfe:massstab(f)},u=>{
   if(!u)return sonst();if(!u.ok)return this.antwort(p,text,null,u.grund);
   const y=finde(f,u.name);this.antwort(p,text,y||{t:u.name,x:u.punkte,ki:1})});
  if(!fragt)sonst();
 },
 // Trägt eine gefundene Antwort ein oder sagt, dass es sie nicht gibt (x leer)
 antwort(p,text,x,grund){
  const g=H.g,y=x&&{t:x.t,x:x.x,...(x.ki?{ki:1}:{})},nein=`„${text}“ ${grund?'zählt nicht. '+grund:'passt nicht oder ist nicht bekannt.'}`;
  if(g.ph==='tauch'){if(x){p.hint='';g.tips[p.id]=y}else{p.hint=nein+' Versuch etwas anderes.';g.falsch[p.id]=text}}
  else if(g.ph==='blase'&&g.dran===p.id){
   if(!x){p.hint=nein;return}
   if(g.weg.some(w=>glatt(w)===glatt(x.t))){p.hint=`„${x.t}“ war schon dran.`;return}
   g.weg.push(x.t);g.wort[p.id]=y;g.luft[p.id]=(g.luft[p.id]||0)+x.x;
   if(g.luft[p.id]>=EXTRA){g.luft[p.id]-=EXTRA;if(g.leben[p.id]<MAXLEBEN)g.leben[p.id]++}
   this.reihum();
  }
 },
 // Unbekannte Antworten werden bei Wikipedia nachgeschlagen. Kommt das Ergebnis erst nach Ablauf der Zeit, zählt es trotzdem noch.
 suchen(p,f,text){
  const g=H.g,n=g.n,id=p.id,o={text,seit:Date.now()};OFFEN.set(id,o);p.hint=`„${text}“ wird nachgeschlagen …`;if(g.falsch)g.falsch[id]=text;
  const da=x=>{
   if(OFFEN.get(id)!==o)return;if(H?.halt)return setTimeout(da,400,x);   // während der Pause warten
   OFFEN.delete(id);const q=P(id);if(H?.g!==g||g.n!==n||!q)return;
   if(g.ph==='blase')g.platzt+=Math.min(FRIST+300,Date.now()-o.seit);
   if(g.ph==='aufl'){if(x&&!g.tips[id]){g.tips[id]={t:x.t,x:x.x};punkte(q,x.x);push()}return}
   if(g.ph!=='tauch'&&g.ph!=='blase')return;
   this.antwort(q,text,x);if(H.phase==='play')this.weiter();push();
  };
  nachschlagen(f,text).then(da);
 },
 fertig(id){const g=H.g;return g.ph!=='tauch'||!!g.tips[id]},
 weiter(){
  const g=H.g,a=aktiv();
  if(g.ph==='tauch'){if(a.length&&a.every(p=>g.tips[p.id]))this.aufl()}
  else if(g.ph==='blase'){if(this.vorbei())this.ende();else if(!lebt(g.dran))this.reihum()}
 },
 zeit(){const g=H.g;g.ph==='tauch'?this.aufl():g.ph==='aufl'?(g.n>=g.total?schluss():this.frage()):g.ph==='plopp'?(this.vorbei()?this.ende():this.runde()):0},
 gesehen:g=>[g.q],
 zeiten:['platzt'],   // Uhrzeiten in H.g, die beim Admin-Wechsel verschoben werden
 sicht(){const g=H.g,a=g.ph==='aufl';return g.m===2?{m:2,ph:g.ph,n:g.n,total:g.n+1,q:g.q,reihe:g.reihe,leben:g.leben,luft:g.luft,wort:g.wort,weg:g.weg,dran:g.dran,opfer:g.opfer,tiefer:g.tiefer}
  :{m:1,ph:g.ph,n:g.n,total:g.total,q:g.q,tips:a?g.tips:null,falsch:a?g.falsch:null,tiefer:g.tiefer}},
 zeige(){return S.g.m===2?this.blase():this.meer()},
 meer(){
  const g=S.g,i=ich(),a=g.ph==='aufl',ok=i?.ok||offen,host=role==='host',pl=S.pl.filter(p=>p.in),n=Math.max(1,pl.length);
  const taucher=(p,k)=>{const t=a&&g.tips[p.id],f=a&&!t&&g.falsch[p.id];
   return `<div class="tau ${t?'st'+t.x:''} ${p.ok&&!p.pr&&!a?'ab':''}" style="--f:${t?STUFE[t.x][1]:0};--i:${k}"><div class="tk">${face(p.f)}<span><small>${e(p.name)}</small><b>${t?e(t.t):a?(f?e(f):'–'):p.pr?'wird geprüft':p.ok?'abgetaucht':'überlegt'}</b>${f?'<small>zählt nicht</small>':t?.ki?'<small>von Claude bewertet</small>':''}</span>${t?`<em>+${t.x}</em>`:f&&host?`<button data-gilt="${e(p.id)}">Gelten lassen</button>`:''}</div></div>`};
  return kopf('Nenne '+e(g.q),`<span class="chip">Frage ${g.n} von ${g.total}</span>`)+
  `<div class="meer ${n>4?'viele':''}" style="--n:${n}">${DEKO}<svg class="welle" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20q50-22 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0V40H0z" fill="#2f6bff"/></svg>
  ${Object.entries(STUFE).map(([x,[t,f]])=>`<div class="linie" style="--f:${f}"><b>${x}</b><span>${t}</span></div>`).join('')}${pl.map(taucher).join('')}</div>
  ${a?'':i?.in&&!ok?`<form id="f-tief" class="eing"><input id="tief${S.z}" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Deine Antwort" placeholder="Deine Antwort"><button class="main">Abtauchen</button><p class="hin bad" role="status">${i?.hint?e(i.hint):''}</p></form>`:''}
  <p class="sub" role="status">${a?(g.tiefer.length?'Richtig tief wären auch: '+e(g.tiefer.join(', ')):''):i?.pr?KI_WARTE:ok&&i?.in?'Deine Antwort ist drin. Die anderen überlegen noch.':(LOKAL?`${e(i?.name||'')}, deine erste gültige Antwort zählt.`:'Ihr antwortet alle gleichzeitig. Die erste gültige Antwort zählt.')}</p>
  ${leiste(p=>a?[p.plus?`+${p.plus} Punkte`:'keine Punkte',p.plus>0]:p.pr?['wird geprüft']:p.ok?['abgetaucht',1]:['überlegt noch'])}${host||a?fuss(a?weiterText():'Zeit beenden'):''}`;
 },
 blase(){
  const g=S.g,p0=g.ph==='plopp',i=ich(),mein=g.ph==='blase'&&g.dran===me&&i,host=role==='host',nm=id=>S.pl.find(p=>p.id===id)?.name||'?',n=g.reihe.length;
  const sitz=(id,k)=>{const p=S.pl.find(p=>p.id===id),w=-Math.PI/2+k*2*Math.PI/n,l=g.leben[id]||0,x=g.wort[id],an=!p0&&g.dran===id;
   return `<div class="sitz ${an?'an':''} ${l<1||!p?.on||p.weg?'raus':''} ${p0&&g.opfer===id?'opfer':''}" style="--x:${(50+39*Math.cos(w)).toFixed(1)}%;--y:${(50+(n>6?41:38)*Math.sin(w)).toFixed(1)}%">${face(p?.f||0)}<span><b>${e(nm(id))}</b>${l>0?herzen(l):'<small>raus</small>'}<small class="w">${an?p?.pr?'wird geprüft …':'überlegt …':x?`${e(x.t)} <em>+${x.x}</em>`:'–'}</small><i style="--l:${Math.min(100,(g.luft[id]||0)/EXTRA*100)}%"></i></span></div>`};
  return kopf('Nenne '+e(g.q),`<span class="chip">Runde ${g.n}</span>`)+
  `<div class="becken">${DEKO}<div class="kugel ${p0?'platt':''}"><b>${p0?'Plopp!':e(nm(g.dran))}</b><span>${p0?`${e(nm(g.opfer))} ${g.leben[g.opfer]<1?'ist raus':'verliert ein Leben'}`:mein&&!LOKAL?'du bist dran':'ist dran'}</span></div>${g.reihe.map(sitz).join('')}</div>
  ${mein&&!i.pr?`<form id="f-tief" class="eing"><input id="tief${S.z}" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Deine Antwort" placeholder="Schnell, deine Antwort"><button class="main">Weitergeben</button><p class="hin bad" role="status">${i?.hint?e(i.hint):''}</p></form>`:''}
  <p class="sub" role="status">${p0?(g.tiefer.length?'Möglich wären noch gewesen: '+e(g.tiefer.join(', ')):''):mein&&i.pr?KI_WARTE:g.weg.length?'Schon genannt: '+e(g.weg.slice(-14).join(', ')):`Seltene Antworten füllen deinen Luftvorrat. ${EXTRA} Punkte sind ein Extraleben.`}</p>
  ${host&&p0?fuss('Weiter'):''}`;
 },
 // Damit die Fische bei neuer Frage weiterschwimmen statt neu zu starten, beginnt die Bewegung an der laufenden Uhrzeit.
 nach(){const d=document.querySelector('.deko');if(d&&!d.da){d.da=1;document.documentElement.style.setProperty('--t',`-${(performance.now()/1000).toFixed(2)}s`)}
  const x=$('tief'+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}},
 melde(){const g=S.g;return(g.ph==='aufl'||g.ph==='plopp')&&{f:'Nenne '+g.q,l:'Antwortliste'}},
 klick(b,d){if(d.gilt)sende({gilt:d.gilt})},
 absenden(f){if(f!=='f-tief')return;const x=$('tief'+S.z),t=clip(x.value,40);if(!t)return;x.value='';sende({t})},
 auto(){const x=$('tief'+S.z);if(x&&S.g.m===1&&clip(x.value,40))sende({t:x.value})}
});
function aktiv0(){return H.pl.filter(p=>p.on&&!p.weg)}
// Die Blase platzt nach einer zufälligen, geheimen Zeit. War der Admin kurz weg (neu geladen), gibt es neue Luft.
setInterval(()=>{const g=H?.g;if(g?.ph!=='blase'||H.halt||OFFEN.has(g.dran))return;if(Ki.wartet()){g.platzt+=200;return} /* solange Claude prüft, bleibt die Luft stehen */const zu=Date.now()-g.platzt;if(zu>5000)g.platzt=Date.now()+MINZUG;else if(zu>0){G.platzen();push()}},200);
