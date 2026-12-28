// Punktlandung: Alle setzen verdeckt eine Nadel. Je näher am Ziel, desto mehr Punkte (höchstens 1.000).
const OL=ORTE.trim().split('\n').map(l=>{const[k,q,t,b,g]=l.split('|');return{k,q,t,o:[+g,+b]}});
const SY={de:'<path d="M17 5l5 5 8-4 8 6-2 10 5 8-7 5 1 8-11 1-9-1 1-8-8-5 2-9-3-7 8-1z"/>',eu:'<path d="M24 5l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1zM8 34h32M12 42h24"/>',welt:'<circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6q-14 18 0 36M24 6q14 18 0 36"/>',bau:'<path d="M6 16L24 6l18 10zM10 20v16M19 20v16M29 20v16M38 20v16M6 40h36"/>',natur:'<path d="M4 42l15-30 10 18 5-8 10 20zM13 24l6 4 5-5"/>',gesch:'<path d="M24 12Q14 5 5 9v30q9-4 19 3 10-7 19-3V9q-9-4-19 3zM24 12v30"/>'};
const KAT=[['de','Deutsche Städte'],['eu','Städte in Europa'],['welt','Städte weltweit'],['bau','Bauwerke'],['natur','Berge, Seen, Inseln'],['gesch','Geschichte und Sport']].map(([id,t])=>({id,t,icon:SY[id]}));
// Kartenausschnitt zu Beginn und wie streng die Entfernung zählt
const SICHT={de:[[5.5,47.2],[15.2,55]],eu:[[-11,35.5],[33,64]]},STRENG={de:150,eu:600};const WELT=[[-125,-45],[155,66]];
const km=(a,b)=>{const r=Math.PI/180;return 2*6371*Math.asin(Math.min(1,Math.sqrt(Math.sin((b[1]-a[1])*r/2)**2+Math.cos(a[1]*r)*Math.cos(b[1]*r)*Math.sin((b[0]-a[0])*r/2)**2)))};
let nadel=null,nZ='',nPh='';
starte({
 key:'punkt',titel:'Punktlandung',min:1,cats:KAT,
 text:'Eine Karte ohne Namen, eine Nadel und dein Gefühl für Geografie.',
 regeln:['Alle bekommen dieselbe Frage und suchen den Ort auf der Karte.','Klick setzt deine Nadel, mit dem Mausrad zoomst du, mit gedrückter Maus verschiebst du.','Erst wenn alle fertig sind, erscheinen die Nadeln. Je näher dran, desto mehr Punkte.'],
 leute:'Für 1 bis 10 Spieler.',
 opts:[{k:'n',t:'Orte',a:[[5,'5'],[10,'10'],[15,'15']],d:10},{k:'t',t:'Bedenkzeit',a:[[0,'aus'],[20,'20 s'],[40,'40 s'],[60,'60 s']],d:40}],
 lokal:g=>g.ph==='setzen'?'r':null,
 lokalText:'Ihr setzt eure Nadeln nacheinander und gebt das Gerät weiter. Die Auflösung seht ihr gemeinsam.',
 neu(){
  const kat=H.cfg.cat,alle=OL.filter(o=>kat==='*'||o.k===kat);let l;
  // Zufall: jede Kategorie kommt ungefähr gleich oft
  if(kat==='*'){const f=mix(KAT.map(k=>k.id)),n=H.cfg.n;l=mix(f.flatMap((k,i)=>ziehe(alle.filter(o=>o.k===k),x=>x.q,Math.floor(n/f.length)+(i<n%f.length?1:0))))}
  else l=ziehe(alle,x=>x.q,H.cfg.n);
  H.g={n:0,total:l.length,l};this.frage()},
 frage(){const g=H.g;g.f=g.l[g.n++];g.pins={};g.erg={};rein();phase('setzen',H.cfg.t)},
 aufl(){const g=H.g;for(const[id,o]of Object.entries(g.pins)){const d=km(o,g.f.o),x=Math.round(1000*Math.exp(-Math.max(0,d-(g.f.k==='de'?5:15))/(STRENG[g.f.k]||2000)));g.erg[id]={d,x};punkte(P(id),x)}phase('aufl',0)},
 act(p,a){const g=H.g;if(g.ph==='setzen'&&!g.pins[p.id]&&Array.isArray(a.o)&&a.o.length===2&&a.o.every(Number.isFinite)&&Math.abs(a.o[0])<=180&&Math.abs(a.o[1])<=90)g.pins[p.id]=a.o},
 fertig(id){return H.g.ph==='aufl'||!!H.g.pins[id]},
 weiter(){const g=H.g,a=aktiv();if(g.ph==='setzen'&&a.length&&a.every(p=>g.pins[p.id]))this.aufl()},
 zeit(){const g=H.g;g.ph==='setzen'?this.aufl():g.n>=g.total?schluss():this.frage()},
 sicht(){const g=H.g,a=g.ph==='aufl';return{ph:g.ph,n:g.n,total:g.total,k:g.f.k,q:g.f.q,ziel:a?g.f.o:null,t:a?g.f.t:null,pins:a?g.pins:null,erg:a?g.erg:null}},
 zeige(){
  const g=S.g,i=ich(),mit=i?.in,a=g.ph==='aufl',ok=i?.ok||offen,host=role==='host';
  const nk=code+S.rd+'-'+g.n+(LOKAL?me:'');if(nZ!==nk){nZ=nk;nadel=null}
  const r=a?S.pl.filter(p=>p.in||g.erg[p.id]).sort((x,y)=>(g.erg[x.id]?.d??1e9)-(g.erg[y.id]?.d??1e9)):[];
  return kopf(e(g.q),`<span class="chip">${e(KAT.find(k=>k.id===g.k).t)}</span><span class="chip">Ort ${g.n} von ${g.total}</span>`)+
  `<div class="zwei ${a?'':'voll'}"><div id="karte" data-fest></div>${a?`<div class="liste">${r.map((p,j)=>{const x=g.erg[p.id];return `<div class="r ${!j&&x?'erst':''}">${face(p.f)}<b>${e(p.name)}</b><em>${x?zahl(x.d)+' km':'–'}</em><span>${x?`+${zahl(x.x)} Punkte`:'keine Nadel'}</span><span>gesamt ${zahl(p.pts)}</span></div>`}).join('')}</div>`:''}</div>
  ${a?fuss(weiterText(),`Gesucht war: ${e(g.t)}`):`<div class="fuss"><span class="sub">${!mit?'Du bist ab dem nächsten Ort dabei.':ok?'Deine Nadel steht. Die anderen suchen noch.':nadel?'Du kannst die Nadel noch versetzen.':'Klick auf die Karte, um deine Nadel zu setzen.'}</span>${mit&&!ok?`<button id="b-land" class="main" ${nadel?'':'disabled'}>Hier landen</button>`:''}${host?`<button id="b-weiter">${LOKAL?'Überspringen':'Zeit beenden'}</button>`:''}</div>${leiste(p=>p.ok?['ist gelandet',1]:['sucht noch'])}`}`;
 },
 nach(){
  const g=S.g,a=g.ph==='aufl',i=ich(),kl=nZ+g.ph;
  Karte.ein($('karte'),o=>{if(S?.g?.ph!=='setzen'||!ich()?.in||ich().ok||offen)return;nadel=o;window.Klang?.spiel('nadel');draw()});
  if(nPh!==kl){nPh=kl;Karte.rahmen(a?[g.ziel,...Object.values(g.pins)]:SICHT[g.k]||WELT)}
  Karte.setze(a?[...S.pl.filter(p=>g.pins[p.id]).map(p=>({o:g.pins[p.id],html:face(p.f)+(S.pl.length>6?'':e(p.name))})),{o:g.ziel,ziel:1,html:e(g.t)}]:nadel&&i?[{o:nadel,html:face(i.f)+(LOKAL?e(i.name):'Du')}]:[]);
 },
 klick(b){if(b.id==='b-land'&&nadel)sende({o:nadel})},
 auto(){if(nadel&&!ich().ok)sende({o:nadel})}
});
