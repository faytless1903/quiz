// Siedler: Karten. Übernommen aus Philipps „Catan Map Generator“: Umrisse, Zahlen und Mischregeln der Szenarien und die Bewertung,
// wie ausgewogen eine Karte ist. Gemischt wird so lange, bis die Karte „sehr ausgewogen“ ist (ab 85 Punkten) oder die Zeit um ist. Unter 75 Punkten wird länger gesucht.
// Umrisse: # Hauptinsel oder Insel, s fremdes Land, d feste Wüste, . Meer, x Rahmen (kein Feld).
const KARTEN_SIEDLER=(()=>{
const RES=['h','w','g','l','e'];                                  // Wald, Weide, Acker, Hügel, Gebirge; x Wüste, o Goldfluss
const GITTER={basis:[[0,3],[-1,4],[-2,5],[-2,4],[-2,3]],3:[[0,4],[-1,5],[-2,6],[-3,7],[-3,6],[-3,5],[-3,4]],4:[[1,5],[0,6],[-1,7],[-1,6],[-2,7],[-2,6],[-2,5]]};   // je Reihe: erstes q, Anzahl
const T=(h,w,g,l,e,x=0,o=0)=>({h,w,g,l,e,x,o});
const Z3=[2,3,3,4,4,5,5,5,6,6,8,8,9,9,9,10,10,11,11,12],Z4=[2,3,3,4,4,4,5,5,5,6,6,8,8,9,9,9,10,10,10,11,11,11,12];
const PLAN={
 basis:{3:{land:T(4,4,4,3,3,1),zahl:[2,3,3,4,4,5,5,6,6,8,8,9,9,10,10,11,11,12]}},
 islands:{3:{u:'..#.##.####.###x.....x.##.####.####..',land:T(4,4,4,4,4),zahl:Z3,h:9},4:{u:'##.####..####...##......##...#.##..####.##',land:T(5,5,5,4,4),zahl:Z4,h:9}},
 shores:{3:{u:'#..s###.s####.sx###..x####.s.#..s...s',land:T(4,4,4,4,4,0,2),zahl:[2,3,3,4,4,4,5,5,5,6,6,8,8,8,9,9,10,10,10,11,11,12],h:8},
  4:{u:'##.ss###.s.####..s###..s####..s###.s....ss',land:T(5,5,5,5,5,1,2),zahl:[2,2,3,3,3,4,4,4,5,5,5,6,6,6,8,8,8,9,9,9,10,10,10,11,11,11,12],h:9}},
 desert:{3:{u:'.#.ssd#.sssd#..x.d###x..####s.###s.##',land:T(4,4,4,4,4,0,2),zahl:[2,3,3,4,4,4,5,5,5,6,6,6,8,8,8,9,9,9,10,10,11,12],h:8},
  4:{u:'sd#.sssd#.s..d##.s.####.s.####.s.####s.##.',land:T(5,5,5,5,5,0,2),zahl:[2,3,3,3,4,4,4,5,5,5,6,6,6,8,8,8,9,9,9,10,10,10,11,11,11,12,12],h:9}}};
PLAN.random=PLAN.islands;
const NB=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];                // Nachbarn wie die Kanten: rechts, dann im Uhrzeigersinn
const felder=(gitter,u)=>{let i=0;return GITTER[gitter].flatMap(([q,n],r)=>Array.from({length:n},(_,k)=>({q:q+k,r,art:u?u[i++]:'#'}))).filter(c=>c.art!=='x')};
const nachbarn=l=>{const m=new Map(l.map((c,i)=>[c.q+','+c.r,i]));return l.map(c=>NB.map(([q,r])=>m.get((c.q+q)+','+(c.r+r))))};
const pips=n=>n?6-Math.abs(7-n):0,rot=n=>n===6||n===8;

// Zufallsinseln: 2 bis 6 Inseln mit 3 bis 12 Feldern, die sich nie berühren
function zufallsUmriss(n,w,misch){
 const l=felder(n,PLAN.islands[n].u.replace(/#/g,'.')),nb=nachbarn(l).map(a=>a.filter(x=>x!==undefined)),ziel=n===3?20:23,max=n===3?5:6;
 let k;for(let t=0;t<3000;t++){if(t%500===0)k=2+w(max-1);const gr=Array(k).fill(3);for(let r=ziel-3*k;r>0;r--){const j=w(k);if(gr[j]<12)gr[j]++;else r++}
  const wem=Array(l.length).fill(-1),frei=(c,j)=>wem[c]<0&&nb[c].every(x=>wem[x]<0||wem[x]===j);let ok=true;
  for(let j=0;j<k&&ok;j++){const s=l.map((_,c)=>c).filter(c=>frei(c,j));if(!s.length){ok=false;break}const isl=[s[w(s.length)]];wem[isl[0]]=j;
   while(isl.length<gr[j]){const f=isl.flatMap(c=>nb[c].filter(x=>frei(x,j)));if(!f.length){ok=false;break}const p=f[w(f.length)];isl.push(p);wem[p]=j}}
  if(ok){let i=0;return[...PLAN.islands[n].u].map(c=>c==='x'?'x':wem[i++]<0?'.':'#').join('')}}
 return PLAN.islands[n].u}

// Landschaften so verteilen, dass nie zwei gleiche nebeneinanderliegen. Gold nur auf fremdem Land, die lose Wüste nur auf der Hauptinsel.
function landschaften(l,nb,land,misch){
 const t=l.map(c=>c.art==='.'?'s':c.art==='d'?'x':null),n={...land},folge=[],da=new Set();let schritte=0;
 for(const s of misch(l.map((_,i)=>i)))if(t[s]===null&&!da.has(s)){const q=[s];da.add(s);while(q.length){const v=q.shift();folge.push(v);for(const x of misch(nb[v]))if(t[x]===null&&!da.has(x)){da.add(x);q.push(x)}}}
 const geh=i=>{if(i===folge.length)return true;if(++schritte>20000)return false;const h=folge[i];
  for(const k of misch(Object.keys(n).filter(k=>n[k]>0))){if(k==='o'&&l[h].art!=='s'||k==='x'&&l[h].art!=='#'||nb[h].some(x=>t[x]===k))continue;t[h]=k;n[k]--;if(geh(i+1))return true;t[h]=null;n[k]++}return false};
 return geh(0)?t:null}
// Keine gleichen Zahlen, keine 6 und 8 und keine 2 und 12 nebeneinander, keine 6 und 8 auf Gold
function zahlen(nb,t,vorrat,inseln,misch){
 const z=t.map(()=>0),frei=new Set(t.map((_,i)=>i).filter(i=>t[i]!=='s'&&t[i]!=='x')),rang=v=>rot(v)?0:v===2||v===12?1:2,v=[...vorrat].sort((a,b)=>rang(a)-rang(b)||a-b);let schritte=0;
 const ok=(h,n)=>!(rot(n)&&t[h]==='o')&&!(inseln&&(n===2||n===12)&&(t[h]==='h'||t[h]==='w'))&&nb[h].every(x=>!z[x]||z[x]!==n&&!(rot(n)&&rot(z[x]))&&n+z[x]!==14||z[x]&&n+z[x]===14&&n!==2&&n!==12&&!rot(n));
 const geh=i=>{if(i===v.length)return true;if(++schritte>30000)return false;for(const h of misch([...frei]))if(ok(h,v[i])){z[h]=v[i];frei.delete(h);if(geh(i+1))return true;z[h]=0;frei.add(h)}return false};
 return geh(0)?z:null}

// Punkte von 0 bis 100: Rohstoffe gleich gut mit Zahlen versorgt, keine übermächtige Kreuzung, Inseln gleich gut
function wert(nb,ecken,t,z,sr,inseln,insel){
 let m=0;const s=RES.map(r=>{const l=t.flatMap((x,i)=>x===r?[pips(z[i])]:[]);return l.reduce((a,b)=>a+b,0)/l.length}),mittel=s.reduce((a,b)=>a+b,0)/5;
 for(const x of s)m+=(sr?12:8)*(x-mittel)**2;if(sr)for(const i of[2,4])if(s[i]<mittel-.25)m+=3*(mittel-s[i]);
 for(const e of ecken){const p=e.reduce((a,f)=>a+pips(z[f]),0);if(p>11)m+=1.5*(p-11)**2}
 nb.forEach((l,i)=>{if(pips(z[i])>=4)for(const j of l)if(j>i&&pips(z[j])>=4)m+=.6});
 if(inseln){const k=[...new Set(insel.filter(x=>x>0))].map(n=>insel.flatMap((x,i)=>x===n?[i]:[])),je=k.map(l=>l.reduce((a,i)=>a+pips(z[i]),0)/l.length),d=je.reduce((a,b)=>a+b,0)/je.length;for(const x of je)m+=6*(x-d)**2;
  for(const l of k){const r=l.filter(i=>rot(z[i])).length;m+=2.5*(Math.min(l.length,5)-new Set(l.map(i=>t[i])).size);if(!r&&l.length>=3)m+=1.5;if(r>1)m+=1.5*(r-1)}}
 return Math.max(0,Math.round(100-m*3))}

// Hafenplätze an der Küste, nie zwei an einer Kreuzung oder am selben Feld. In Szenarien nur an der Hauptinsel, sonst gleichmäßig auf alle Inseln.
function hafenPlaetze(B,l,t,insel,anzahl,szenario,misch){
 const land=k=>B.KANTE[k].f.filter(f=>t[f]!=='s'),k=B.KANTE.map((_,i)=>i).filter(i=>land(i).length===1&&(!szenario||l[land(i)[0]].art==='#')).map(i=>({i,h:land(i)[0],n:szenario?0:insel[land(i)[0]],e:[B.KANTE[i].a,B.KANTE[i].b]})),inseln=[...new Set(k.map(x=>x.n))];
 const greif=(streng)=>{const voll=new Set(),o=[],rest=misch(inseln).sort((a,b)=>k.filter(x=>x.n===b).length-k.filter(x=>x.n===a).length),soll=rest.map((_,i)=>Math.floor(anzahl/rest.length)+(i<anzahl%rest.length?1:0));
  rest.forEach((n,j)=>{let g=0;for(const x of misch(k.filter(x=>!streng||x.n===n))){if(streng?g>=soll[j]:o.length>=anzahl)break;if(x.e.some(e=>voll.has(e))||streng&&o.some(y=>y.h===x.h))continue;o.push(x);x.e.forEach(e=>voll.add(e));g++}});return o.length===anzahl?o:null};
 for(let v=0;v<300;v++){const o=greif(true);if(o)return o.map(x=>x.i)}for(let v=0;v<300;v++){const o=greif(false);if(o)return o.map(x=>x.i)}return k.slice(0,0)}
// Ein 2:1-Hafen liegt nie an seinem eigenen Rohstoff
function hafenArten(B,t,plaetze,misch,egal){let a;for(let v=0;v<400;v++){a=misch([...RES,...Array(plaetze.length-5).fill('?')]);if(plaetze.every((k,i)=>a[i]==='?'||![B.KANTE[k].a,B.KANTE[k].b].some(e=>B.ECKE[e].f.some(f=>t[f]===a[i]))))return a}return egal?a:null}

// art: basis, shores, desert, islands oder random. baue(felder) liefert Felder, Kreuzungen und Kanten.
function neu(art,spieler,sr,w,misch,baue,ms=700){
 const n=spieler>3?4:3,P=PLAN[art][n]||PLAN[art][3],inseln=art==='islands'||art==='random',szenario=art==='shores'||art==='desert',ab=Date.now();let best=null;
 for(let v=0;v<1e5&&(!best||best.wert<85&&Date.now()-ab<(best.wert<75?ms*4:ms));v++){
  if(v%60===0&&(v===0||art==='random')){var u=art==='random'?zufallsUmriss(n,w,misch):P.u,g=art==='basis'?'basis':String(n),l=felder(g,u),B=baue(g,u),nb=nachbarn(l).map(a=>a.filter(x=>x!==undefined)),insel=inselnVon(l,nb,szenario||art==='basis'),ecken=B.ECKE.map(e=>e.f)}
  const t=landschaften(l,nb,P.land,misch),z=t&&zahlen(nb,t,P.zahl,inseln,misch);if(!z)continue;const p=wert(nb,ecken,t,z,sr,inseln,insel);if(!best||p>best.wert)best={wert:p,land:t,zahl:z,u,g,l,B,insel}}
 const b=best;let hk,haf,pirat=-1;for(let v=0;v<20&&!haf;v++){hk=art==='basis'?b.B.HAFEN:hafenPlaetze(b.B,b.l,b.land,b.insel,P.h,szenario,misch);haf=hafenArten(b.B,b.land,hk,misch,v===19)}
 if(art!=='basis'){ // Der Seeräuber startet möglichst mittig auf dem Meer, aber nicht auf einem Hafen
  const m=hk.map(k=>{const{a,b:c,f}=b.B.KANTE[k],F=b.B.FELD[f.find(x=>b.land[x]!=='s')],x=(b.B.ECKE[a].x+b.B.ECKE[c].x)/2,y=(b.B.ECKE[a].y+b.B.ECKE[c].y)/2;return[2*x-F.x,2*y-F.y]}),meer=b.land.map((_,i)=>i).filter(i=>b.land[i]==='s').sort((i,j)=>Math.hypot(b.B.FELD[i].x,b.B.FELD[i].y)-Math.hypot(b.B.FELD[j].x,b.B.FELD[j].y));
  pirat=meer.find(i=>m.every(([x,y])=>Math.hypot(x-b.B.FELD[i].x,y-b.B.FELD[i].y)>50))??meer[0]}
 return{karte:art==='basis'?'basis':b.g+b.u,land:b.land,zahl:b.zahl,insel:b.insel,hk,haf,pirat,wert:b.wert,ziel:art==='basis'?10:szenario?14:13}}
// 0 = Hauptinsel, ab 1 jede andere Insel, -1 = Meer und feste Wüste
function inselnVon(l,nb,haupt){const o=l.map(c=>c.art==='.'||c.art==='d'?-1:haupt&&c.art==='#'?0:null);let n=0;
 o.forEach((v,i)=>{if(v!==null)return;n++;const q=[i];o[i]=n;while(q.length)for(const x of nb[q.pop()])if(o[x]===null){o[x]=n;q.push(x)}});return o}
return{neu,felder,PLAN}})();
if(typeof module!=='undefined')module.exports=KARTEN_SIEDLER;
