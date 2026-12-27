// Siedler: Computergegner. wahl(g,id,merk,zeit) liefert die nächste Aktion oder null (abwarten).
// Fair: Der Bot nutzt nur seine eigene Hand und das, was alle sehen (Brett, Kartenzahl, offene Siegpunkte).
const SIEDLER_BOT=(()=>{
const R=typeof REGELN_SIEDLER!=='undefined'?REGELN_SIEDLER:require('./regeln.js'),{RS,FELD,ECKE,KANTE,HAFEN,KOSTEN}=R;
const pips=(g,f)=>g.zahl[f]?6-Math.abs(7-g.zahl[f]):0,beste=(l,w)=>{let b=null,m=-1e9;for(const x of l){const v=w(x)+Math.random()*.01;if(v>m){m=v;b=x}}return b};
const eins=r=>({[r]:1}),frei=(g,o)=>!g.eck[o]&&ECKE[o].n.every(n=>!g.eck[n]);
function ertrag(g,id){const p=R.leer();g.eck.forEach((b,o)=>{if(b?.id===id)for(const f of ECKE[o].f)if(g.land[f]!=='x')p[g.land[f]]+=pips(g,f)*b.s});return p}
// Wie gut ist eine Ecke? Häufige Zahlen, neue Rohstoffe und passende Häfen zählen
function eckWert(g,id,o,hat=ertrag(g,id)){
 let v=0;const neu=new Set();for(const f of ECKE[o].f){const t=g.land[f];if(t==='x')continue;v+=pips(g,f)*({g:1.1,e:1.1}[t]||1);if(!hat[t]&&!neu.has(t)){neu.add(t);v+=2.2}}
 HAFEN.forEach((k,i)=>{if(KANTE[k].a===o||KANTE[k].b===o){const t=g.haf[i];v+=t==='?'?1.2:hat[t]>5?2.5:.6}});return v}
// Kürzester Weg vom eigenen Straßennetz zu einem lohnenden Bauplatz
function weg(g,id){
 const d=Array(54).fill(99),erste=Array(54).fill(null),q=[],zu=o=>g.eck[o]&&g.eck[o].id!==id;
 ECKE.forEach((e,o)=>{if(!zu(o)&&(g.eck[o]?.id===id||e.k.some(k=>g.kan[k]===id))){d[o]=0;q.push(o)}});
 while(q.length){const o=q.shift();if(zu(o)||d[o]>=4)continue;for(const k of ECKE[o].k){if(g.kan[k]!==null)continue;const n=KANTE[k].a===o?KANTE[k].b:KANTE[k].a;if(d[n]<=d[o]+1)continue;d[n]=d[o]+1;erste[n]=erste[o]??k;q.push(n)}}
 const hat=ertrag(g,id),l=ECKE.map((_,o)=>o).filter(o=>d[o]>0&&d[o]<5&&frei(g,o)),z=beste(l,o=>eckWert(g,id,o,hat)-3.5*d[o]);
 return z===null?null:{k:erste[z],d:d[z]}}
// Verlängert die eigene Straße dort, wo sie am längsten wird
function laenger(g,id){const l=R.plaetze(g,id,'strasse');return beste(l,k=>{g.kan[k]=id;const n=R.laenge(g,id);g.kan[k]=null;return n})}
function strasse(g,id){const w=g.sp[id].sied?weg(g,id):null;return w&&w.d<=3?w.k:laenger(g,id)}
const fehlt=(k,c)=>{const f=R.leer();for(const r of RS)f[r]=Math.max(0,(c[r]||0)-k[r]);return f};
function ziele(g,id){
 const s=g.sp[id],l=[],add=(t,v)=>{const f=fehlt(s.k,KOSTEN[t]);l.push({t,v:v-R.summe(f)*.75,f,c:KOSTEN[t]})};
 const platz=R.plaetze(g,id,'siedlung').length,w=!platz&&s.sied?weg(g,id):null,max=Math.max(4,...R.andere(g,id).map(x=>g.sp[x].lang));
 if(platz)add('siedlung',4.4);if(R.plaetze(g,id,'stadt').length)add('stadt',4.6);
 if(R.plaetze(g,id,'strasse').length&&(w&&w.d<=3||g.strasse!==id&&s.lang>=3&&max+1-s.lang<=2))add('strasse',2.9);
 if(g.stapel.length)add('karte',2.6);
 return l.sort((a,b)=>b.v-a.v)}
// Karten, die für das Ziel nicht gebraucht werden
const uebrig=(k,c)=>{const u=R.leer();for(const r of RS)u[r]=Math.max(0,k[r]-(c?.[r]||0));return u};
function abwurf(g,id){const k={...g.sp[id].k},z=ziele(g,id)[0],weg=R.leer();for(let n=g.ab[id];n--;){const u=uebrig(k,z?.c),r=beste(RS.filter(r=>k[r]),r=>u[r]*10+k[r]);k[r]--;weg[r]++}return{t:'abwurf',k:weg}}
const oeff=(g,x)=>R.punkte(g,x,false);
function raeuber(g,id){return{t:'raeuber',o:beste(FELD.map((_,i)=>i).filter(i=>i!==g.raeuber),i=>{let v=0;for(const e of FELD[i].e){const b=g.eck[e];if(!b)continue;v+=b.id===id?-30:pips(g,i)*b.s*(1+oeff(g,b.id)/8)+(R.summe(g.sp[b.id].k)?2:0)}return v})}}
const blockiert=(g,id)=>FELD[g.raeuber].e.some(e=>g.eck[e]?.id===id);
// Lohnt sich ein Tausch? a gibt der Bot, b bekommt er
function lohnt(g,id,a,b,mit){
 const k=g.sp[id].k;if(!R.hat(k,a)||oeff(g,mit)>=8)return false;const z=ziele(g,id).slice(0,2);
 return z.some(z=>{const n={...k};for(const r of RS)n[r]+=b[r]-a[r];return R.summe(fehlt(n,z.c))<R.summe(z.f)})&&R.summe(a)<=R.summe(b)+1}
function antwort(g,id){return{t:'antwort',nr:g.an.nr,...(lohnt(g,id,g.an.will,g.an.gib,R.dran(g))?{ja:1}:{nein:1})}}

function wahl(g,id,merk,zeit){
 const s=g.sp[id];
 if(g.ph==='abwurf')return g.ab[id]?abwurf(g,id):null;
 if(R.dran(g)!==id)return g.ph==='zug'&&g.an&&!g.an.aw[id]?antwort(g,id):null;
 if(g.ph==='gruenden'){
  if(g.letzte===null){const hat=ertrag(g,id);return{t:'siedlung',o:beste(R.plaetze(g,id,'siedlung'),o=>eckWert(g,id,o,hat))}}
  const von=g.letzte;return{t:'strasse',o:beste(R.plaetze(g,id,'strasse'),k=>{const n=KANTE[k].a===von?KANTE[k].b:KANTE[k].a;return Math.max(0,...ECKE[n].n.filter(x=>x!==von&&frei(g,x)).map(x=>eckWert(g,id,x)))})}}
 if(g.ph==='raeuber')return raeuber(g,id);
 if(g.ph==='opfer')return{t:'opfer',id:beste(R.opfer(g),x=>oeff(g,x)*2+R.summe(g.sp[x].k)*.5)};
 if(g.ph==='strassen')return{t:'strasse',o:strasse(g,id)};
 if(merk.runde!==g.runde){merk.runde=g.runde;merk.n=0;merk.an=0}
 const kann=c=>!g.gespielt&&s.dev.includes(c);
 if(kann('ritter')&&(blockiert(g,id)||g.ph==='zug'&&g.armee!==id&&s.ritter+1>=Math.max(3,(g.armee?g.sp[g.armee].ritter:0)+1)))return{t:'spiel',c:'ritter'};
 if(g.ph==='wurf')return{t:'wurf'};
 if(g.ph!=='zug')return null;
 // Eigenes Angebot läuft: auf Antworten warten, höchstens 12 Sekunden
 if(g.an){const a=g.an,ja=Object.keys(a.aw).filter(x=>!a.aw[x].nein);
  for(const x of ja){const w=a.aw[x],mein=w.gib?w.will:a.gib,dein=w.gib||a.will;if(R.hat(g.sp[x].k,dein)&&(w.ja||lohnt(g,id,mein,dein,x)))return{t:'annehmen',nr:a.nr,id:x,...(w.v?{v:w.v}:{})}}
  return Object.keys(a.aw).length>=g.reihe.length-1||zeit-merk.seit>12000?{t:'zurueck'}:null}
 if(++merk.n>25)return{t:'ende'};
 const l=ziele(g,id),z=l[0];
 if(kann('strassen')&&s.str>1&&R.plaetze(g,id,'strasse').length&&!R.plaetze(g,id,'siedlung').length)return{t:'spiel',c:'strassen'};
 if(z&&R.summe(z.f)){
  if(kann('erfindung')&&R.summe(z.f)<=2){const k={...z.f};while(R.summe(k)<2)k[beste(RS,r=>g.bank[r]>k[r]?-s.k[r]:-99)]++;if(R.hat(g.bank,k))return{t:'spiel',c:'erfindung',k}}
  if(kann('monopol')&&R.andere(g,id).reduce((n,x)=>n+R.summe(g.sp[x].k),0)>=9)return{t:'spiel',c:'monopol',r:beste(RS,r=>z.f[r]*5)}}
 const bau=z=>z.t==='karte'?{t:'karte'}:z.t==='strasse'?{t:'strasse',o:strasse(g,id)}:z.t==='siedlung'?{t:'siedlung',o:beste(R.plaetze(g,id,'siedlung'),o=>eckWert(g,id,o))}:{t:'stadt',o:beste(R.plaetze(g,id,'stadt'),o=>ECKE[o].f.reduce((n,f)=>n+pips(g,f),0))};
 if(z&&!R.summe(z.f))return bau(z);
 if(z){
  const u=uebrig(s.k,z.c),will=beste(RS.filter(r=>z.f[r]),r=>z.f[r]);
  const geb=beste(RS.filter(r=>r!==will&&g.bank[will]>0&&u[r]>=R.kurs(g,id,r)),r=>u[r]-R.kurs(g,id,r)*2);
  if(geb)return{t:'bank',gib:{[geb]:R.kurs(g,id,geb)},will:eins(will)};
  const biete=beste(RS.filter(r=>r!==will&&u[r]>0),r=>u[r]);
  if(!merk.an&&biete&&R.summe(z.f)<=2&&oeff(g,id)<9&&R.andere(g,id).some(x=>R.summe(g.sp[x].k))){merk.an=1;merk.seit=zeit;return{t:'angebot',gib:eins(biete),will:eins(will)}}
  // Sonst etwas anderes bauen, wenn es das Ziel nicht verzögert oder die Hand zu voll wird
  for(const x of l.slice(1))if(!R.summe(x.f)&&(R.summe(s.k)>7||RS.every(r=>(x.c[r]||0)<=u[r])))return bau(x)}
 return{t:'ende'}}
return{wahl}})();
if(typeof module!=='undefined')module.exports=SIEDLER_BOT;
