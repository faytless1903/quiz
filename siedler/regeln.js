// Siedler: reine Spielregeln ohne Darstellung. Der Spielstand g ist einfaches JSON, damit er ein Neuladen übersteht.
// tun(g,id,aktion) prüft jede Aktion und gibt zurück, ob sie erlaubt war. g.nr zählt bei jedem Phasenwechsel hoch.
const REGELN_SIEDLER=(()=>{
const RS=['h','l','w','g','e'],NAME={h:'Holz',l:'Lehm',w:'Wolle',g:'Getreide',e:'Erz'};
const KOSTEN={strasse:{h:1,l:1},siedlung:{h:1,l:1,w:1,g:1},stadt:{g:2,e:3},karte:{w:1,g:1,e:1}};
let zufall=Math.random;
const wuerfel=n=>Math.floor(zufall()*n),misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=wuerfel(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const leer=()=>({h:0,l:0,w:0,g:0,e:0}),summe=k=>RS.reduce((s,r)=>s+k[r],0),hat=(k,c)=>RS.every(r=>k[r]>=(c[r]||0));
// Mengen aus Nachrichten nie ungeprüft übernehmen
const menge=x=>{const k=leer();for(const r of RS){const n=x&&x[r];if(n===undefined)continue;if(!Number.isInteger(n)||n<0||n>95)return null;k[r]=n}return k};

/* ---------- Brett: 19 Felder, 54 Ecken, 72 Kanten ---------- */
const ring=n=>{if(!n)return[[0,0]];const o=[];let q=0,r=-n;for(const[a,b]of[[-1,1],[0,1],[1,0],[1,-1],[0,-1],[-1,0]])for(let i=0;i<n;i++){o.push([q,r]);q+=a;r+=b}return o};
const S=100,W=Math.sqrt(3),FELD=[],ECKE=[],KANTE=[],eIdx={},kIdx={};
for(const[q,r]of[...ring(2),...ring(1),...ring(0)]){
 const f={x:S*W*(q+r/2),y:S*1.5*r,e:[]},nr=FELD.length;
 for(let i=0;i<6;i++){const w=(60*i-30)*Math.PI/180,x=f.x+S*Math.cos(w),y=f.y+S*Math.sin(w),s=Math.round(x)+'/'+Math.round(y);
  if(!(s in eIdx)){eIdx[s]=ECKE.length;ECKE.push({x,y,f:[],k:[],n:[]})}f.e.push(eIdx[s]);ECKE[eIdx[s]].f.push(nr)}
 for(let i=0;i<6;i++){const a=f.e[i],b=f.e[(i+1)%6],s=Math.min(a,b)+'/'+Math.max(a,b);
  if(!(s in kIdx)){kIdx[s]=KANTE.length;KANTE.push({a,b,f:[]});ECKE[a].k.push(kIdx[s]);ECKE[b].k.push(kIdx[s]);ECKE[a].n.push(b);ECKE[b].n.push(a)}KANTE[kIdx[s]].f.push(nr)}
 FELD.push(f)}
// Neun Häfen an festen Küstenkanten, Abstände 3-3-4 wie auf dem Rahmen des Originals
const kueste=KANTE.map((k,i)=>({i,w:Math.atan2(ECKE[k.a].y+ECKE[k.b].y,ECKE[k.a].x+ECKE[k.b].x),n:k.f.length})).filter(k=>k.n===1).sort((a,b)=>a.w-b.w).map(k=>k.i);
const HAFEN=[0,3,7,10,13,17,20,23,27].map(i=>kueste[i]);
const CHIPS=[5,2,6,3,8,10,9,12,11,4,8,10,9,4,5,6,3,11];           // Reihenfolge A bis R
const LAND=[...'hhhhwwwwggggllleeex'];  // 4 Wald, 4 Weide, 4 Acker, 3 Hügel, 3 Gebirge, 1 Wüste

function neu(ids){
 const land=misch(LAND),start=wuerfel(6),aussen=ring(2).map((_,i)=>(i+start*2)%12),innen=ring(1).map((_,i)=>12+(i+start)%6);
 const zahl=Array(19).fill(0);let c=0;for(const f of[...aussen,...innen,18])if(land[f]!=='x')zahl[f]=CHIPS[c++];
 const g={ph:'gruenden',nr:1,reihe:misch(ids),dran:0,runde:0,land,zahl,haf:misch(['?','?','?','?',...RS]),raeuber:land.indexOf('x'),
  eck:Array(54).fill(null),kan:Array(72).fill(null),bank:{h:19,l:19,w:19,g:19,e:19},
  stapel:misch([...Array(14).fill('ritter'),...Array(5).fill('sieg'),'strassen','strassen','erfindung','erfindung','monopol','monopol']),
  sp:{},wurf:null,wnr:0,letzte:null,frei:0,nach:null,gespielt:false,strasse:null,armee:null,ab:{},an:null,anr:0,log:[],sieger:null};
 for(const id of ids)g.sp[id]={k:leer(),dev:[],neu:[],ritter:0,str:15,sied:5,stadt:4,lang:0,info:''};
 return g}

const dran=g=>g.reihe[g.dran],andere=(g,id)=>g.reihe.filter(x=>x!==id);
const phase=(g,ph)=>{g.ph=ph;g.nr++};
// Protokoll: {id} steht für den Namen, k für Rohstoffe. Verdeckte Karten werden nie genannt.
const log=(g,id,t,k,wen)=>{g.log.push({id,t,...(k?{k}:{}),...(wen?{wen}:{})});if(g.log.length>40)g.log.shift()};
const nimm=(g,id,k)=>{for(const r of RS)if(k[r]){g.sp[id].k[r]-=k[r];g.bank[r]+=k[r]}};
const gib=(g,id,k)=>{for(const r of RS)if(k[r]){g.sp[id].k[r]+=k[r];g.bank[r]-=k[r]}};

/* ---------- Bauplätze ---------- */
const freiEcke=(g,o)=>!g.eck[o]&&ECKE[o].n.every(n=>!g.eck[n]);     // Abstandsregel
const anStrasse=(g,id,e)=>ECKE[e].k.some(k=>g.kan[k]===id);
// Eine Straße schließt an eigene Gebäude oder Straßen an, aber nicht durch ein fremdes Gebäude hindurch
const strasseOk=(g,id,o)=>g.kan[o]===null&&[KANTE[o].a,KANTE[o].b].some(e=>g.eck[e]?g.eck[e].id===id:ECKE[e].k.some(k=>k!==o&&g.kan[k]===id));
function plaetze(g,id,was){
 const s=g.sp[id];
 if(was==='siedlung')return s.sied?ECKE.map((_,i)=>i).filter(i=>freiEcke(g,i)&&(g.ph==='gruenden'||anStrasse(g,id,i))):[];
 if(was==='stadt')return s.stadt?ECKE.map((_,i)=>i).filter(i=>g.eck[i]?.id===id&&g.eck[i].s===1):[];
 if(was==='strasse')return !s.str?[]:g.ph==='gruenden'?(g.letzte===null?[]:ECKE[g.letzte].k.filter(k=>g.kan[k]===null)):KANTE.map((_,i)=>i).filter(i=>strasseOk(g,id,i));
 return []}

/* ---------- Längste Handelsstraße, Rittermacht, Punkte ---------- */
function laenge(g,id){
 const zu=new Set();let best=0;
 const lauf=(e,n)=>{if(n>best)best=n;if(n&&g.eck[e]&&g.eck[e].id!==id)return;for(const k of ECKE[e].k)if(g.kan[k]===id&&!zu.has(k)){zu.add(k);lauf(KANTE[k].a===e?KANTE[k].b:KANTE[k].a,n+1);zu.delete(k)}};
 for(let e=0;e<54;e++)if(anStrasse(g,id,e))lauf(e,0);
 return best}
function pruefeStrasse(g){
 for(const id of g.reihe)g.sp[id].lang=laenge(g,id);
 const max=Math.max(...g.reihe.map(id=>g.sp[id].lang)),alt=g.strasse;
 if(alt&&g.sp[alt].lang>=5&&g.sp[alt].lang===max)return;          // Bei Gleichstand behält der Besitzer die Karte
 const w=max>=5?g.reihe.filter(id=>g.sp[id].lang===max):[];
 g.strasse=w.length===1?w[0]:null;                                  // Mehrere gleich lang: Die Karte liegt aus, bis einer allein vorn ist
 if(g.strasse&&g.strasse!==alt)log(g,g.strasse,'hat jetzt die längste Handelsstraße.')}
function pruefeArmee(g,id){const n=g.sp[id].ritter;if(n>=3&&g.armee!==id&&(!g.armee||n>g.sp[g.armee].ritter)){g.armee=id;log(g,id,'hat jetzt die größte Rittermacht.')}}
const punkte=(g,id,alle)=>g.eck.reduce((s,b)=>s+(b?.id===id?b.s:0),0)+(g.strasse===id?2:0)+(g.armee===id?2:0)+(alle?[...g.sp[id].dev,...g.sp[id].neu].filter(c=>c==='sieg').length:0);
// Gewinnen kann nur, wer am Zug ist
function pruefeSieg(g){const id=dran(g);if(g.ph==='gruenden'||g.ph==='ende'||punkte(g,id,true)<10)return;g.sieger=id;g.an=null;phase(g,'ende');log(g,id,'hat gewonnen!')}

/* ---------- Häfen und Handel ---------- */
function kurs(g,id,r){let k=4;HAFEN.forEach((o,i)=>{if([KANTE[o].a,KANTE[o].b].some(e=>g.eck[e]?.id===id)){if(g.haf[i]===r)k=2;else if(g.haf[i]==='?')k=Math.min(k,3)}});return k}
// Beide Seiten geben mindestens eine Karte, gleiche Rohstoffe gegeneinander sind verboten
const tauschOk=(a,b)=>a&&b&&summe(a)>0&&summe(b)>0&&RS.every(r=>!(a[r]&&b[r]));
function bankOk(g,id,a,b){if(!tauschOk(a,b)||!hat(g.sp[id].k,a)||!hat(g.bank,b))return false;let n=0;for(const r of RS)if(a[r]){const k=kurs(g,id,r);if(a[r]%k)return false;n+=a[r]/k}return n===summe(b)}

/* ---------- Ablauf ---------- */
function ertrag(g,n){
 const soll={};for(const id of g.reihe)soll[id]=leer();
 FELD.forEach((f,i)=>{if(g.zahl[i]===n&&g.raeuber!==i)for(const e of f.e){const b=g.eck[e];if(b)soll[b.id][g.land[i]]+=b.s}});
 // Reicht der Vorrat nicht, bekommt niemand diesen Rohstoff. Ausnahme: Es betrifft nur einen Spieler, der bekommt den Rest.
 for(const r of RS){const wer=g.reihe.filter(id=>soll[id][r]),n=wer.reduce((s,id)=>s+soll[id][r],0);
  if(n>g.bank[r]){if(wer.length===1)soll[wer[0]][r]=g.bank[r];else wer.forEach(id=>soll[id][r]=0);log(g,null,`Zu wenig ${NAME[r]} im Vorrat.`)}}
 let was=false;for(const id of g.reihe)if(summe(soll[id])){gib(g,id,soll[id]);log(g,id,'bekommt',soll[id]);was=true}
 if(!was)log(g,null,'Niemand bekommt etwas.')}
function naechster(g){
 g.an=null;g.gespielt=false;const s=g.sp[dran(g)];s.dev.push(...s.neu);s.neu=[];
 g.dran=(g.dran+1)%g.reihe.length;g.runde++;for(const id of g.reihe)g.sp[id].info='';phase(g,'wurf');pruefeSieg(g)}
function werfen(g){
 const a=1+wuerfel(6),b=1+wuerfel(6),n=a+b;g.wurf=[a,b];g.wnr++;log(g,dran(g),`würfelt ${n}.`);
 if(n!==7){ertrag(g,n);return phase(g,'zug')}
 g.ab={};for(const id of g.reihe){const s=summe(g.sp[id].k);if(s>7)g.ab[id]=Math.floor(s/2)}
 g.nach='zug';phase(g,Object.keys(g.ab).length?'abwurf':'raeuber')}
const opfer=g=>[...new Set(FELD[g.raeuber].e.map(e=>g.eck[e]?.id).filter(x=>x&&x!==dran(g)&&summe(g.sp[x].k)>0))];
function klauen(g,id,von){
 const k=g.sp[von].k,l=RS.flatMap(r=>Array(k[r]).fill(r)),r=l[wuerfel(l.length)];k[r]--;g.sp[id].k[r]++;
 log(g,id,'zieht eine Karte von',null,von);g.sp[id].info=`Du hast 1 ${NAME[r]} gezogen.`;g.sp[von].info=`Dir wurde 1 ${NAME[r]} gestohlen.`}
function freieStrassen(g){if(!g.frei||!plaetze(g,dran(g),'strasse').length){g.frei=0;phase(g,g.nach)}}

function tun(g,id,a){const ok=Object.hasOwn(g.sp,id)&&a&&typeof a==='object'&&machen(g,id,a)===true;if(ok)pruefeSieg(g);return ok}
function machen(g,id,a){
 const s=g.sp[id],t=a.t,o=a.o;
 // Diese beiden Aktionen gehen auch außerhalb des eigenen Zuges
 if(t==='abwurf'){const k=menge(a.k);if(g.ph!=='abwurf'||!g.ab[id]||!k||summe(k)!==g.ab[id]||!hat(s.k,k))return false;
  nimm(g,id,k);log(g,id,`wirft ${g.ab[id]} Karten ab:`,k);delete g.ab[id];if(!Object.keys(g.ab).length)phase(g,'raeuber');return true}
 if(t==='antwort'){if(g.ph!=='zug'||!g.an||a.nr!==g.an.nr||id===dran(g))return false;
  if(a.nein){g.an.aw[id]={nein:1};return true}
  if(a.ja){if(!hat(s.k,g.an.will))return false;g.an.aw[id]={ja:1};return true}
  const x=menge(a.gib),y=menge(a.will);if(!tauschOk(x,y)||!hat(s.k,x))return false;g.an.aw[id]={gib:x,will:y,v:++g.anr};return true}
 if(id!==dran(g))return false;
 if(g.ph==='gruenden'){
  if(t==='siedlung'&&g.letzte===null){if(!plaetze(g,id,'siedlung').includes(o))return false;g.eck[o]={id,s:1};s.sied--;g.letzte=o;log(g,id,'gründet eine Siedlung.');
   if(g.runde>=g.reihe.length){const k=leer();for(const f of ECKE[o].f)if(g.land[f]!=='x')k[g.land[f]]++;gib(g,id,k);log(g,id,'bekommt',k)}g.nr++;return true}
  if(t==='strasse'&&g.letzte!==null){if(!plaetze(g,id,'strasse').includes(o))return false;g.kan[o]=id;s.str--;g.letzte=null;const n=g.reihe.length;g.runde++;
   if(g.runde===2*n){g.dran=0;g.runde=0;phase(g,'wurf')}else{g.dran=g.runde<n?g.runde:2*n-1-g.runde;g.nr++}return true}
  return false}
 if(g.ph==='raeuber'){if(t!=='raeuber'||!Number.isInteger(o)||o<0||o>18||o===g.raeuber)return false;g.raeuber=o;log(g,id,'versetzt den Räuber.');
  const l=opfer(g);if(l.length>1)phase(g,'opfer');else{if(l.length)klauen(g,id,l[0]);phase(g,g.nach)}return true}
 if(g.ph==='opfer'){if(t!=='opfer'||!opfer(g).includes(a.id))return false;klauen(g,id,a.id);phase(g,g.nach);return true}
 if(g.ph==='strassen'){if(t!=='strasse'||!plaetze(g,id,'strasse').includes(o))return false;g.kan[o]=id;s.str--;g.frei--;log(g,id,'baut eine Straße.');pruefeStrasse(g);freieStrassen(g);return true}
 if(g.ph!=='wurf'&&g.ph!=='zug')return false;
 if(t==='spiel'){ // höchstens eine Entwicklungskarte pro Zug, nicht im Zug des Kaufs, auch vor dem Würfeln
  const c=a.c,i=s.dev.indexOf(c);if(g.gespielt||i<0||c==='sieg')return false;let k;
  if(c==='erfindung'){k=menge(a.k);if(!k||!hat(g.bank,k)||summe(k)!==Math.min(2,summe(g.bank)))return false}
  if(c==='monopol'&&!RS.includes(a.r))return false;
  if(c==='strassen'&&!plaetze(g,id,'strasse').length)return false;
  s.dev.splice(i,1);g.gespielt=true;g.an=null;
  if(c==='ritter'){s.ritter++;log(g,id,'spielt einen Ritter.');pruefeArmee(g,id);g.nach=g.ph;phase(g,'raeuber')}
  if(c==='strassen'){log(g,id,'spielt Straßenbau.');g.frei=2;g.nach=g.ph;phase(g,'strassen')}
  if(c==='erfindung'){gib(g,id,k);log(g,id,'spielt Erfindung und nimmt',k)}
  if(c==='monopol'){const k=leer();for(const x of andere(g,id)){k[a.r]+=g.sp[x].k[a.r];g.sp[x].k[a.r]=0}s.k[a.r]+=k[a.r];log(g,id,`spielt Monopol auf ${NAME[a.r]} und bekommt ${k[a.r]}.`)}
  return true}
 if(g.ph==='wurf'){if(t!=='wurf')return false;werfen(g);return true}
 if(t==='ende'){naechster(g);return true}
 if(t==='strasse'||t==='siedlung'||t==='stadt'){
  if(!hat(s.k,KOSTEN[t])||!plaetze(g,id,t).includes(o))return false;nimm(g,id,KOSTEN[t]);
  if(t==='strasse'){g.kan[o]=id;s.str--;log(g,id,'baut eine Straße.')}
  if(t==='siedlung'){g.eck[o]={id,s:1};s.sied--;log(g,id,'baut eine Siedlung.')}
  if(t==='stadt'){g.eck[o]={id,s:2};s.sied++;s.stadt--;log(g,id,'baut eine Stadt.')}
  if(t!=='stadt')pruefeStrasse(g);return true}
 if(t==='karte'){if(!g.stapel.length||!hat(s.k,KOSTEN.karte))return false;nimm(g,id,KOSTEN.karte);s.neu.push(g.stapel.pop());log(g,id,'kauft eine Entwicklungskarte.');return true}
 if(t==='bank'){const x=menge(a.gib),y=menge(a.will);if(!bankOk(g,id,x,y))return false;nimm(g,id,x);gib(g,id,y);log(g,id,'tauscht mit der Bank und bekommt',y);return true}
 if(t==='angebot'){const x=menge(a.gib),y=menge(a.will);if(!tauschOk(x,y)||!hat(s.k,x))return false;g.an={nr:++g.anr,gib:x,will:y,aw:{}};return true}
 if(t==='zurueck'){if(!g.an)return false;g.an=null;return true}
 if(t==='annehmen'){const w=g.an&&a.nr===g.an.nr&&Object.hasOwn(g.an.aw,a.id)?g.an.aw[a.id]:null;if(!w||w.nein||(w.gib&&w.v!==a.v))return false;
  const x=w.gib?w.will:g.an.gib,y=w.gib||g.an.will,p=g.sp[a.id];       // x gibt der Spieler am Zug, y bekommt er
  if(!hat(s.k,x)||!hat(p.k,y))return false;for(const r of RS){s.k[r]+=y[r]-x[r];p.k[r]+=x[r]-y[r]}g.an=null;log(g,id,'bekommt',y,a.id);log(g,a.id,'bekommt',x);return true}
 return false}

/* ---------- Automatik, wenn die Zeit abläuft oder jemand fehlt ---------- */
function auto(g,wer){
 const id=wer||dran(g),s=g.sp[id],eins=l=>l[wuerfel(l.length)];
 if(g.ph==='abwurf'){if(!g.ab[id])return false;const k=leer();for(const r of misch(RS.flatMap(r=>Array(s.k[r]).fill(r))).slice(0,g.ab[id]))k[r]++;return tun(g,id,{t:'abwurf',k})}
 if(g.ph==='gruenden'){if(g.letzte!==null)return tun(g,id,{t:'strasse',o:eins(plaetze(g,id,'strasse'))});
  const pips=o=>ECKE[o].f.reduce((n,f)=>n+(g.zahl[f]?6-Math.abs(7-g.zahl[f]):0),0),l=plaetze(g,id,'siedlung'),m=Math.max(...l.map(pips));return tun(g,id,{t:'siedlung',o:eins(l.filter(o=>pips(o)===m))})}
 if(g.ph==='wurf')return tun(g,id,{t:'wurf'});
 if(g.ph==='raeuber'){const f=FELD.map((_,i)=>i).filter(i=>i!==g.raeuber),gut=f.filter(i=>{const b=FELD[i].e.map(e=>g.eck[e]?.id).filter(Boolean);return b.length&&!b.includes(id)});return tun(g,id,{t:'raeuber',o:eins(gut.length?gut:f)})}
 if(g.ph==='opfer')return tun(g,id,{t:'opfer',id:eins(opfer(g))});
 if(g.ph==='strassen')return tun(g,id,{t:'strasse',o:eins(plaetze(g,id,'strasse'))});
 if(g.ph==='zug')return tun(g,id,{t:'ende'});
 return false}

return{RS,NAME,KOSTEN,FELD,ECKE,KANTE,HAFEN,S,neu,tun,auto,dran,andere,plaetze,punkte,kurs,bankOk,tauschOk,opfer,laenge,pruefeStrasse,summe,hat,leer,setZufall:f=>zufall=f};
})();
if(typeof module!=='undefined')module.exports=REGELN_SIEDLER;
