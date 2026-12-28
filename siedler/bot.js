// Siedler: Computergegner. wahl(g,id,merk,zeit) liefert die nächste Aktion oder null (abwarten).
// Fair: Der Bot nutzt nur seine eigene Hand und das, was alle sehen (Brett, Kartenzahl, offene Siegpunkte).
const SIEDLER_BOT=(()=>{
const R=typeof REGELN_SIEDLER!=='undefined'?REGELN_SIEDLER:require('./regeln.js'),{RS,HW,K8,BER,BWARE,KOSTEN}=R;
let FELD,ECKE,KANTE,HAFEN;
const pips=R.pips,beste=(l,w)=>{let b=null,m=-1e9;for(const x of l){const v=w(x)+Math.random()*.01;if(v>m){m=v;b=x}}return b};
const eins=r=>({[r]:1}),frei=(g,o)=>R.freiEcke(g,o);
function ertrag(g,id){const p=R.leer();g.eck.forEach((b,o)=>{if(b?.id===id)for(const f of ECKE[o].f)if(RS.includes(g.land[f]))p[g.land[f]]+=pips(g,f)*b.s});return p}
// Wie gut ist eine Ecke? Häufige Zahlen, neue Rohstoffe und passende Häfen zählen
function eckWert(g,id,o,hat=ertrag(g,id)){
 let v=0;const neu=new Set();for(const f of ECKE[o].f){const t=g.land[f];if(t==='x'||t==='s')continue;v+=pips(g,f)*({g:1.1,e:1.1,o:1.5}[t]||1);if(t==='o')continue;if(!hat[t]&&!neu.has(t)){neu.add(t);v+=2.2}}
 HAFEN.forEach((k,i)=>{if(KANTE[k].a===o||KANTE[k].b===o){const t=g.haf[i];v+=t==='?'?1.2:hat[t]>5?2.5:.6}});
 const i=g.see?Math.max(...ECKE[o].f.map(f=>g.insel[f])):0;if(i>0&&!g.sp[id].inseln.includes(i))v+=7;return v}
// Kürzester Weg vom eigenen Straßennetz zu einem lohnenden Bauplatz
function weg(g,id){
 const q=[],da={},ziel={};
 const setz=(o,art,d,erst)=>{const k=o+art;if(k in da)return;da[k]=1;q.push([o,art,d,erst]);if(d&&!(o in ziel)&&frei(g,o))ziel[o]={d,...erst}};
 ECKE.forEach((e,o)=>{if(R.fremd(g,id,o))return;const b=g.eck[o]?.id===id;if(b||e.k.some(k=>g.kan[k]===id))setz(o,'strasse',0);if(g.see&&(b||e.k.some(k=>g.sch[k]===id)))setz(o,'schiff',0)});
 while(q.length){const[o,art,d,erst]=q.shift();if(d>=5||R.fremd(g,id,o))continue;for(const k of ECKE[o].k){if(g.kan[k]!==null||g.sch[k]!==null)continue;const land=KANTE[k].f.some(f=>g.land[f]!=='s'),see=g.see&&(KANTE[k].f.length===1||KANTE[k].f.some(f=>g.land[f]==='s'))&&!KANTE[k].f.includes(g.pirat);
  if(art==='strasse'?!land:!see)continue;setz(KANTE[k].a===o?KANTE[k].b:KANTE[k].a,art,d+1,erst||{t:art,o:k})}}
 const hat=ertrag(g,id),z=beste(Object.keys(ziel).map(Number),o=>eckWert(g,id,o,hat)-(ziel[o].t==='schiff'?2.4:3.5)*ziel[o].d);
 return z===null?null:ziel[z]}
// Verlängert die eigene Straße dort, wo sie am längsten wird
function laenger(g,id){const l=R.plaetze(g,id,'strasse');return beste(l,k=>{g.kan[k]=id;const n=R.laenge(g,id);g.kan[k]=null;return n})}
function strasse(g,id,nur){const s=g.sp[id],w=s.sied>0?weg(g,id):null;if(w&&w.d<=5&&(!nur||nur===w.t)&&(w.t==='strasse'?s.str:s.schiff))return{t:w.t,o:w.o};const o=laenger(g,id);return o===null?{t:'schiff',o:R.plaetze(g,id,'schiff')[0]}:{t:'strasse',o}}
const fehlt=(k,c)=>{const f=R.leer();for(const r of K8)f[r]=Math.max(0,(c[r]||0)-k[r]);return f};
function ziele(g,id){
 const s=g.sp[id],l=[],add=(t,v)=>{const f=fehlt(s.k,KOSTEN[t]);l.push({t,v:v-R.summe(f)*.75,f,c:KOSTEN[t]})};
 const platz=R.plaetze(g,id,'siedlung').length,w=!platz&&s.sied>0?weg(g,id):null,max=Math.max(4,...R.andere(g,id).map(x=>g.sp[x].lang));
 if(platz)add('siedlung',4.4);if(R.plaetze(g,id,'stadt').length)add('stadt',4.6);
 if(w&&w.d<=(w.t==='schiff'?5:3)&&(w.t==='strasse'?s.str:s.schiff))add(w.t,3.1);else if(R.plaetze(g,id,'strasse').length&&g.strasse!==id&&s.lang>=3&&max+1-s.lang<=2)add('strasse',2.9);
 if(!g.sr&&g.stapel.length)add('karte',2.6);
 if(g.sr){ // Ritter werden wichtiger, je näher die Barbaren sind
  const kraft=g.rit.reduce((n,x)=>n+(x?.id===id&&x.an?x.n:0),0),mein=g.rit.filter(x=>x?.id===id),not=g.barb/7*(kraft<2?2.6:.8)+(g.eck.some(b=>b?.id===id&&b.s===2)?.5:0);
  if(mein.some(x=>!x.an))add('aktiv',2.2+not);if(mein.length<3&&R.plaetze(g,id,'ritter').length)add('ritter',2+not);if(R.plaetze(g,id,'auf').length)add('auf',1.5+not*.5);if(R.plaetze(g,id,'mauer').length)add('mauer',1.7)}
 return l.sort((a,b)=>b.v-a.v)}
// Karten, die für das Ziel nicht gebraucht werden
const uebrig=(k,c)=>{const u=R.leer();for(const r of K8)u[r]=Math.max(0,k[r]-(c?.[r]||0));return u};
function abwurf(g,id){const k={...g.sp[id].k},z=ziele(g,id)[0],weg=R.leer();for(let n=g.soll[id].n;n--;){const u=uebrig(k,z?.c),r=beste(K8.filter(r=>k[r]),r=>u[r]*10+k[r]-(HW.includes(r)?4:0));k[r]--;weg[r]++}return{t:g.soll[id].art,k:weg}}
const oeff=(g,x)=>R.punkte(g,x,false);
function raeuber(g,id){return{t:'raeuber',o:beste(R.raeuberZiele(g),i=>{let v=0;if(g.land[i]==='s')return FELD[i].k.reduce((n,k)=>n+(g.sch[k]===id?-20:g.sch[k]?2:0),0);for(const e of FELD[i].e){const b=g.eck[e];if(!b)continue;v+=b.id===id?-30:pips(g,i)*b.s*(1+oeff(g,b.id)/8)+(R.summe(g.sp[b.id].k)?2:0)}return v})}}
const blockiert=(g,id)=>FELD[g.raeuber].e.some(e=>g.eck[e]?.id===id);
// Lohnt sich ein Tausch? a gibt der Bot, b bekommt er
function lohnt(g,id,a,b,mit){
 const k=g.sp[id].k;if(!R.hat(k,a)||oeff(g,mit)>=g.ziel-2)return false;const z=ziele(g,id).slice(0,2);
 return z.some(z=>{const n={...k};for(const r of K8)n[r]+=b[r]-a[r];return R.summe(fehlt(n,z.c))<R.summe(z.f)})&&R.summe(a)<=R.summe(b)+1}
function antwort(g,id){return{t:'antwort',nr:g.an.nr,...(!g.an.egal&&lohnt(g,id,g.an.will,g.an.gib,R.dran(g))?{ja:1}:{nein:1})}}

// Forderungen: abwerfen, Rohstoffe nehmen, Karte ablegen und so weiter
function antwortAuf(g,id){
 const f=g.soll[id],s=g.sp[id],t=f.art;
 if(t==='abwurf'||t==='geben')return abwurf(g,id);
 if(t==='nehmen'){const k=R.leer(),z=ziele(g,id)[0];let n=Math.min(f.n,RS.reduce((a,r)=>a+g.bank[r],0));while(n--){const r=beste(RS.filter(r=>g.bank[r]>k[r]),r=>Math.max(0,(z?.f[r]||0)-k[r])*5-s.k[r]-k[r]);k[r]++}return{t,k}}
 if(t==='ablage')return{t,c:schlechteste(g,id)};
 if(t==='stapel')return{t,b:beste(BER,b=>s.stufe[b])};
 if(t==='ware')return{t,r:beste(HW.filter(r=>s.k[r]),r=>s.k[r])};
 if(t==='stadt')return{t,o:beste(f.l,o=>-ECKE[o].f.reduce((n,x)=>n+pips(g,x),0)-(g.mauer[o]?3:0))};
 if(t==='verrat')return{t,o:beste(f.l,o=>-g.rit[o].n)};
 return{t,o:beste(f.l,()=>0)}}
const KWERT={haendler:5,rohmonopol:6,warenmonopol:5,kran:4,bergbau:4,bewaesserung:4,strassenbau:5,medizin:4,schmied:4,hochzeit:5,sabotage:4,steuern:5,motivation:4,flotte:2,alchemie:2,ingenieur:4,abgaben:5,spionage:4,verrat:3,hafen:2,intrige:2,diplomatie:1,tauschchips:1};
const schlechteste=(g,id)=>beste(g.sp[id].fk,c=>-KWERT[c]);
// Spielt eine Fortschrittskarte, wenn sie gerade etwas bringt
function fortschritt(g,id){
 const s=g.sp[id],feld=t=>FELD.filter((f,i)=>g.land[i]===t&&f.e.some(e=>g.eck[e]?.id===id)).length,p=w=>R.plaetze(g,id,w),mehr=R.mehrPunkte(g,id).filter(x=>R.summe(g.sp[x].k)>2);
 for(const c of[...s.fk].sort((a,b)=>KWERT[b]-KWERT[a])){if(R.kartenGrund(g,id,c))continue;const a={t:'fk',c};
  if(c==='haendler'){a.o=beste(p('haendler'),o=>pips(g,o));if(g.haendler?.id===id)continue;return a}
  if(c==='rohmonopol'){const z=ziele(g,id)[0];a.r=beste(RS,r=>(z?.f[r]||0)*3-s.k[r]);return a}
  if(c==='warenmonopol'){a.r=beste(HW,r=>-s.k[r]);return a}
  if(c==='bergbau'&&feld('e')&&g.bank.e>1||c==='bewaesserung'&&feld('g')&&g.bank.g>1||c==='strassenbau'||c==='motivation'||c==='hochzeit'&&mehr.length)return a;
  if(c==='kran'&&BER.some(b=>s.stufe[b]<5&&s.k[BWARE[b]]===s.stufe[b]&&g.eck.some(x=>x?.id===id&&x.s===2)))return a;
  if(c==='steuern'||c==='sabotage'&&R.andere(g,id).filter(x=>R.punkte(g,x)>=R.punkte(g,id)&&R.summe(g.sp[x].k)>3).length)return a;
  if(c==='medizin'||c==='ingenieur'){a.o=p(c==='medizin'?'medizin':'mauer')[0];return a}
  if(c==='schmied'){a.l=p('schmied').slice(0,1);return a}
  if((c==='abgaben')&&mehr.length){a.id=mehr[0];return a}
  if(c==='spionage'){a.id=R.andere(g,id).find(x=>g.sp[x].fk.length);return a}
  if(c==='verrat'){a.id=g.rit.find(r=>r&&r.id!==id).id;return a}}
 return null}

function wahl(g,id,merk,zeit){
 ({FELD,ECKE,KANTE,HAFEN}=R.nutze(g));const s=g.sp[id];
 if(g.ph==='warten')return g.soll[id]?antwortAuf(g,id):null;
 if(R.dran(g)!==id)return g.ph==='zug'&&g.an&&!g.an.aw[id]?antwort(g,id):null;
 if(g.ph==='gruenden'){
  if(g.letzte===null){const hat=ertrag(g,id);return{t:'siedlung',o:beste(R.plaetze(g,id,'siedlung'),o=>eckWert(g,id,o,hat))}}
  const von=g.letzte;return{t:'strasse',o:beste(R.plaetze(g,id,'strasse'),k=>{const n=KANTE[k].a===von?KANTE[k].b:KANTE[k].a;return Math.max(0,...ECKE[n].n.filter(x=>x!==von&&frei(g,x)).map(x=>eckWert(g,id,x)))})}}
 if(g.ph==='raeuber')return raeuber(g,id);
 if(g.ph==='opfer')return{t:'opfer',id:beste(R.opfer(g),x=>oeff(g,x)*2+R.summe(g.sp[x].k)*.5)};
 if(g.ph==='strassen')return strasse(g,id);
 if(g.ph==='verrat')return{t:'verratplatz',o:R.plaetze(g,id,'verrat')[0]};
 if(g.ph==='spion')return{t:'spion',c:beste(g.sp[g.wer].fk,c=>KWERT[c])};
 if(g.ph==='abgaben'){const v=g.sp[g.wer].k,k=R.leer();for(let n=Math.min(2,R.summe(v));n--;)k[beste(K8.filter(r=>v[r]>k[r]),r=>(HW.includes(r)?2:0)-s.k[r])]++;return{t:'abgaben',k}}
 if(merk.runde!==g.runde){merk.runde=g.runde;merk.n=0;merk.an=0}
 const kann=c=>!g.sr&&!g.gespielt&&s.dev.includes(c);
 if(kann('ritter')&&(blockiert(g,id)||g.ph==='zug'&&g.armee!==id&&s.ritter+1>=Math.max(3,(g.armee?g.sp[g.armee].ritter:0)+1)))return{t:'spiel',c:'ritter'};
 if(g.ph==='wurf')return{t:'wurf'};
 if(g.ph!=='zug')return null;
 // Eigenes Angebot läuft: auf Antworten warten, höchstens 12 Sekunden
 if(g.an){const a=g.an,ja=Object.keys(a.aw).filter(x=>!a.aw[x].nein);
  for(const x of ja){const w=a.aw[x],mein=w.gib?w.will:a.gib,dein=w.gib||a.will;if(R.hat(g.sp[x].k,dein)&&(w.ja||lohnt(g,id,mein,dein,x)))return{t:'annehmen',nr:a.nr,id:x,...(w.v?{v:w.v}:{})}}
  return Object.keys(a.aw).length>=g.reihe.length-1||zeit-merk.seit>12000?{t:'zurueck'}:null}
 if(++merk.n>30)return g.sr&&s.fk.length>4?{t:'ablegen',c:schlechteste(g,id)}:{t:'ende'};
 if(g.sr){
  const f=fortschritt(g,id);if(f)return f;if(s.fk.length>4)return{t:'ablegen',c:schlechteste(g,id)};
  const b=beste(BER.filter(b=>R.ausbauOk(g,id,b)),b=>s.stufe[b]);if(b)return{t:'ausbau',b};
  if(g.angriffe&&g.barb<5&&blockiert(g,id)&&R.plaetze(g,id,'verjagen').length)return{t:'verjagen',o:R.plaetze(g,id,'verjagen')[0]}}
 const l=ziele(g,id),z=l[0];
 if(kann('strassen')&&s.str>1&&R.plaetze(g,id,'strasse').length&&!R.plaetze(g,id,'siedlung').length)return{t:'spiel',c:'strassen'};
 if(z&&R.summe(z.f)){
  if(kann('erfindung')&&R.summe(z.f)<=2){const k={...z.f};while(R.summe(k)<2)k[beste(RS,r=>g.bank[r]>k[r]?-s.k[r]:-99)]++;if(R.hat(g.bank,k))return{t:'spiel',c:'erfindung',k}}
  if(kann('monopol')&&R.andere(g,id).reduce((n,x)=>n+R.summe(g.sp[x].k),0)>=9)return{t:'spiel',c:'monopol',r:beste(RS,r=>z.f[r]*5)}}
 const bau=z=>z.t==='karte'?{t:'karte'}:z.t==='strasse'||z.t==='schiff'?strasse(g,id,z.t):z.t==='ritter'||z.t==='mauer'?{t:z.t,o:beste(R.plaetze(g,id,z.t),()=>0)}:z.t==='aktiv'||z.t==='auf'?{t:z.t,o:beste(R.plaetze(g,id,z.t),o=>g.rit[o].n)}:z.t==='siedlung'?{t:'siedlung',o:beste(R.plaetze(g,id,'siedlung'),o=>eckWert(g,id,o))}:{t:'stadt',o:beste(R.plaetze(g,id,'stadt'),o=>ECKE[o].f.reduce((n,f)=>n+pips(g,f),0))};
 if(z&&!R.summe(z.f))return bau(z);
 if(z){
  const u=uebrig(s.k,z.c),will=beste(K8.filter(r=>z.f[r]),r=>z.f[r]);
  const geb=beste(K8.filter(r=>r!==will&&g.bank[will]>0&&u[r]>=R.kurs(g,id,r)),r=>u[r]-R.kurs(g,id,r)*2);
  if(geb)return{t:'bank',gib:{[geb]:R.kurs(g,id,geb)},will:eins(will)};
  const biete=beste(RS.filter(r=>r!==will&&u[r]>0),r=>u[r]);
  if(!merk.an&&biete&&R.summe(z.f)<=2&&oeff(g,id)<g.ziel-1&&R.andere(g,id).some(x=>R.summe(g.sp[x].k))){merk.an=1;merk.seit=zeit;return{t:'angebot',gib:eins(biete),will:eins(will)}}
  // Sonst etwas anderes bauen, wenn es das Ziel nicht verzögert oder die Hand zu voll wird
  for(const x of l.slice(1))if(!R.summe(x.f)&&(R.summe(s.k)>7||K8.every(r=>(x.c[r]||0)<=u[r])))return bau(x)}
 return{t:'ende'}}
return{wahl}})();
if(typeof module!=='undefined')module.exports=SIEDLER_BOT;
