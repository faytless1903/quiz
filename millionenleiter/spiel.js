// Millionenleiter: Alle beantworten gleichzeitig dieselben 15 Fragen. Richtig bringt eine Stufe, falsch wirft auf die letzte Sicherheitsstufe zurück.
const GELD=[0,100,250,500,1000,2500,5000,10000,20000,35000,50000,75000,125000,250000,500000,1000000],SICHER=[10,5,0];
const euro=v=>zahl(v)+' €',fall=st=>SICHER.find(x=>x<=st);
const STUFEN=[1,2,3,4,5].map(()=>[]);{let s=0;for(const z of TEXT.split('\n')){if(z[0]==='#'){s=+z.slice(2)-1;continue}const[f,...a]=z.split('|');if(a.length===4)STUFEN[s].push({f,a})}}
const JOKER={h:['50:50','<path d="M14 3v22M4 10h5M4 18h5M19 10h5M19 18h5"/>'],s:['Spicken','<path d="M2 14q12-14 24 0-12 14-24 0z"/><circle cx="14" cy="14" r="3.5"/>'],d:['Doppelte Chance','<path d="M3 15l5 5L17 9M13 19l2 2L26 9"/>']};
const HILFE={h:'Zwei falsche Antworten sind weg.',s:'Du siehst, was die anderen gerade gewählt haben. Aber Vorsicht, sie können noch wechseln.',d:'Du darfst zwei Antworten wählen.'};
let wahl={};                                     // eigene Auswahl, nur auf diesem Gerät: {k: Phase + Spieler, v: [Antworten]}
const meine=()=>wahl.k===S.z+me?wahl.v:[];
const hoehe=st=>st?8+st*4.3:3;                   // Höhe einer Stufe in Prozent der Szene
starte({
 key:'million',titel:'Millionenleiter',min:1,gut:2,wenig:'Mit mehreren Leuten oder Bots macht es mehr Spaß.',
 text:'15 Fragen bis zur Million.',
 regeln:['Alle beantworten gleichzeitig dieselbe Frage. Es gibt 15 Fragen, sie werden immer schwerer.','Richtig: Du steigst eine Stufe hoch. Falsch oder keine Antwort: Du fällst auf die letzte rote Stufe zurück, also auf 0, 2.500 oder 50.000 €.','Bis alle geantwortet haben, darfst du deine Antwort noch ändern.','Jeder hat drei Joker, höchstens einen pro Frage: 50:50, Spicken und Doppelte Chance.','Am Ende gewinnt der höchste Betrag. Bei Gleichstand zählen die richtigen Antworten.'],
 opts:[{k:'t',t:'Bedenkzeit',a:[[0,'aus'],[20,'20 s'],[30,'30 s'],[45,'45 s']],d:30}],
 lokal:g=>g.ph==='frage'?'r':null,
 lokalText:'Ihr antwortet nacheinander und gebt das Gerät weiter. Aufgelöst wird erst, wenn alle dran waren.',
 // Nachkommastellen der Punkte sind die richtigen Antworten, sie entscheiden bei Gleichstand
 pkt:p=>`${euro(Math.floor(p.pts))}, ${Math.round(p.pts%1*100)} richtig`,
 neu(){H.g={n:0,total:15,l:STUFEN.flatMap(s=>ziehe(s,x=>x.f,3)),st:{},ri:{},jo:{}};this.frage()},
 frage(){const g=H.g,q=g.l[g.n++],a=mix(q.a);Object.assign(g,{f:q.f,a,r:a.indexOf(q.a[0]),tips:{},weg:{},nutzt:{},alt:{}});rein();for(const p of H.pl)if(p.in){g.st[p.id]??=0;g.ri[p.id]??=0;g.jo[p.id]??={}}phase('frage',H.cfg.t)},
 aufl(){
  const g=H.g;g.alt={...g.st};
  for(const p of H.pl)if(p.in&&(p.on||g.tips[p.id])){const ja=!!g.tips[p.id]?.includes(g.r);if(ja)g.ri[p.id]++;g.st[p.id]=ja?Math.min(15,g.st[p.id]+1):fall(g.st[p.id]);p.pts=GELD[g.st[p.id]]+g.ri[p.id]/100}
  phase('aufl',LOKAL?0:10)},
 act(p,a){
  const g=H.g,id=p.id;if(g.ph!=='frage')return;
  if(JOKER[a.j]&&!g.jo[id]?.[a.j]&&!g.nutzt[id]){
   g.jo[id][a.j]=1;g.nutzt[id]=a.j;
   if(a.j==='h'){g.weg[id]=mix([0,1,2,3].filter(i=>i!==g.r)).slice(0,2);if(g.weg[id].includes(g.tips[id]?.[0]))delete g.tips[id]}}
  else if(Array.isArray(a.v)){const v=[...new Set(a.v)].filter(i=>[0,1,2,3].includes(i)&&!g.weg[id]?.includes(i)).slice(-(g.nutzt[id]==='d'?2:1));if(v.length)g.tips[id]=v}
 },
 fertig(id){const g=H.g;return g.ph==='frage'?(g.tips[id]?.length||0)>=(g.nutzt[id]==='d'?2:1):true},
 weiter(){const g=H.g,a=aktiv();if(g.ph==='frage'&&a.length&&a.every(p=>this.fertig(p.id)))this.aufl()},
 zeit(){const g=H.g;g.ph==='frage'?this.aufl():g.n>=g.total?schluss():this.frage()},
 sicht(){const g=H.g,a=g.ph==='aufl';return{ph:g.ph,n:g.n,total:g.total,f:g.f,a:g.a,st:g.st,jo:g.jo,weg:g.weg,nutzt:g.nutzt,tips:a||Object.values(g.nutzt).includes('s')?g.tips:null,...(a?{r:g.r,alt:g.alt}:{})}},
 treppe(g){
  const auf={},leute=S.pl.filter(p=>g.st[p.id]!=null&&(p.in||p.pts)),mein=g.st[me]||0;for(const p of leute)(auf[g.st[p.id]]??=[]).push(p.id);
  for(const l of Object.values(auf))l.sort((x,y)=>(y===me)-(x===me));
  return `<div class="szene"><div class="treppe" style="--ich:${mein}">${GELD.map((v,i)=>`<div class="st ${!i?'null':i===15?'mio':i%5?'':'rot'}" style="height:${hoehe(i)}%"><span>${!i?'Start':i===15?'1 Mio.':zahl(v)}</span></div>`).join('')}<svg class="ziel" viewBox="0 0 44 56" style="bottom:${hoehe(15)}%" aria-hidden="true"><path d="M36 56V3L4 14l32 11" fill="#ff7a66" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>
  ${leute.map(p=>{const s=g.st[p.id],l=auf[s],k=l.indexOf(p.id),reihe=k/3|0,inR=Math.min(3,l.length-reihe*3),x=((k%3)-(inR-1)/2)*22,ab=g.ph==='aufl'&&s<(g.alt[p.id]??0);
   return `<div class="fig ${p.id===me?'ich':''} ${ab?'ab':''} ${p.on&&!p.weg?'':'aus'}" style="left:calc(${((s+.5)/16*100).toFixed(2)}% + ${x}px);bottom:calc(${hoehe(s)}% + ${reihe*27}px)">${face(p.f)}${g.ph==='frage'&&p.ok?'<i>✓</i>':''}${p.id===me&&!LOKAL?'<b>du</b>':''}</div>`}).join('')}</div></div>`},
 zeige(){
  const g=S.g,i=ich(),host=role==='host',a=g.ph==='aufl',st=g.st[me]||0,mit=i?.in,nutzt=g.nutzt[me],spion=!a&&nutzt==='s',ich1=a?g.tips[me]||[]:meine();
  let titel=LOKAL&&!a?`${e(i?.name||'')} spielt um ${euro(GELD[Math.min(15,st+1)])}`:mit?`Für ${euro(GELD[Math.min(15,st+1)])}`:'Gleich bist du dabei',art='';
  if(a){const alt=g.alt[me]??0,ja=ich1.includes(g.r);titel=LOKAL||!mit?'Auflösung':ja?`Richtig! Du stehst auf ${euro(GELD[st])}`:!ich1.length?`Keine Antwort. ${st<alt?`Du fällst auf ${euro(GELD[st])}`:`Du bleibst auf ${euro(GELD[st])}`}`:st<alt?`Falsch. Du fällst auf ${euro(GELD[st])}`:`Falsch. Du bleibst auf ${euro(GELD[st])}`;art=LOKAL||!mit?'':ja?'gut':'schlecht'}
  const wer=k=>(a||spion)&&g.tips?S.pl.filter(p=>g.tips[p.id]?.includes(k)&&(a||p.id!==me)).map(p=>face(p.f)).join(''):'';
  const hinweis=a?'':!mit?'Ab der nächsten Frage spielst du mit.':nutzt?HILFE[nutzt]:i.ok?'Deine Antwort ist drin. Bis alle fertig sind, kannst du noch wechseln.':'Tippe auf eine Antwort. Joker gibt es je einmal pro Spiel.';
  return kopf(`<span class="${art}">${titel}</span>`,`<span class="chip">Frage ${g.n} von ${g.total}</span>`)+this.treppe(g)+
  `<h2 class="frage">${e(g.f)}</h2><div class="antw">${g.a.map((t,k)=>{const weg=!a&&g.weg[me]?.includes(k),an=ich1.includes(k);return `<button data-a="${k}" aria-pressed="${an}" class="${a?(k===g.r?'ja':an?'nein':'grau'):weg?'weg':an?'an':''}" ${a||weg||!mit?'disabled':''}><i>${'ABCD'[k]}</i><span>${weg?'':e(t)}</span><em>${wer(k)}</em></button>`}).join('')}</div>
  <div class="joker">${Object.entries(JOKER).map(([k,[t,b]])=>`<button data-j="${k}" class="${!a&&nutzt===k?'an':''}" ${a||!mit||g.jo[me]?.[k]||nutzt?'disabled':''}><svg viewBox="0 0 28 28" aria-hidden="true">${b}</svg><span>${t}</span></button>`).join('')}</div>
  <div class="fuss"><span class="sub">${a?(S.left?'Geht gleich automatisch weiter.':''):hinweis}</span>${host?`<button id="b-weiter" class="${a?'main':''}">${a?weiterText():LOKAL?'Überspringen':'Zeit beenden'}</button>`:''}</div>
  ${leiste(p=>a?(g.tips[p.id]?.includes(g.r)?['richtig',1]:[g.tips[p.id]?'falsch':'keine Antwort']):p.ok?['hat geantwortet',1]:['überlegt noch'])}`;
 },
 klick(b,d){
  const g=S.g;if(g?.ph!=='frage')return;
  if(d.j)sende({j:d.j});
  else if(d.a!=null){const k=+d.a,n=g.nutzt[me]==='d'?2:1,v=[...meine().filter(x=>x!==k),k].slice(-n);if(meine().length===v.length&&meine().includes(k))return;wahl={k:S.z+me,v};sende({v});if(S.phase==='play')draw()}
 },
 // Bots wissen leichte Fragen fast immer, schwere selten, und nehmen bei Unsicherheit manchmal 50:50
 bot(){
  const g=H.g;if(g?.ph!=='frage')return;
  for(const p of botsDa())if(!g.tips[p.id]&&botDran(p,4,Math.min(15,(H.cfg.t||30)-4))){
   let ja=Math.random()<[.95,.86,.72,.56,.42][Math.ceil(g.n/3)-1];
   if(!ja&&!g.jo[p.id].h&&Math.random()<.4){this.act(p,{j:'h'});ja=Math.random()<.6}
   const f=[0,1,2,3].filter(i=>i!==g.r&&!g.weg[p.id]?.includes(i));
   botTut(p,{v:[ja?g.r:mix(f)[0]]});if(H.g?.ph!=='frage')return}
 }
});
// Tasten 1 bis 4 oder A bis D
addEventListener('keydown',ev=>{if(ev.repeat||ev.ctrlKey||ev.metaKey||ev.altKey||S?.phase!=='play'||S.g?.ph!=='frage')return;const k=/^[1-4]$/.test(ev.key)?ev.key-1:'abcd'.indexOf(ev.key.toLowerCase());if(k>=0&&ev.key.length===1)document.querySelector(`[data-a="${k}"]:not(:disabled)`)?.click()});
