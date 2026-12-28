// Siedler: reine Spielregeln ohne Darstellung, mit den Erweiterungen Seefahrer (g.see) und Städte & Ritter (g.sr).
// Der Spielstand g ist einfaches JSON, damit er ein Neuladen übersteht. tun(g,id,aktion) prüft jede Aktion und
// gibt zurück, ob sie erlaubt war. g.nr zählt bei jedem Phasenwechsel hoch.
const REGELN_SIEDLER=(()=>{
const RS=['h','l','w','g','e'],HW=['p','t','m'],K8=[...RS,...HW];   // Rohstoffe und Handelswaren (Papier, Tuch, Münzen)
const NAME={h:'Holz',l:'Lehm',w:'Wolle',g:'Getreide',e:'Erz',p:'Papier',t:'Tuch',m:'Münzen'},WARE={h:'p',w:'t',e:'m'};
const KOSTEN={strasse:{h:1,l:1},schiff:{h:1,w:1},siedlung:{h:1,l:1,w:1,g:1},stadt:{g:2,e:3},karte:{w:1,g:1,e:1},mauer:{l:2},ritter:{w:1,e:1},aktiv:{g:1},auf:{w:1,e:1}};
const BER=['wiss','hand','poli'],BWARE={wiss:'p',hand:'t',poli:'m'},BNAME={wiss:'Wissenschaft',hand:'Handel',poli:'Politik'};
const FK={wiss:{alchemie:2,kran:2,bergbau:2,bewaesserung:2,tauschchips:2,ingenieur:1,medizin:2,schmied:2,strassenbau:2,buchdruck:1},
 hand:{haendler:6,hafen:2,flotte:2,abgaben:2,warenmonopol:2,rohmonopol:4},
 poli:{steuern:2,diplomatie:2,motivation:2,hochzeit:2,intrige:2,sabotage:2,spionage:3,verrat:2,verfassung:1}};
const BEREICH={};for(const b of BER)for(const c in FK[b])BEREICH[c]=b;
let zufall=Math.random;
const wuerfel=n=>Math.floor(zufall()*n),misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=wuerfel(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const leer=()=>({h:0,l:0,w:0,g:0,e:0,p:0,t:0,m:0}),summe=k=>K8.reduce((s,r)=>s+(k[r]||0),0),hat=(k,c)=>K8.every(r=>k[r]>=(c[r]||0));
// Mengen aus Nachrichten nie ungeprüft übernehmen
const menge=x=>{const k=leer();for(const r of K8){const n=x&&x[r];if(n===undefined)continue;if(!Number.isInteger(n)||n<0||n>95)return null;k[r]=n}return k};

/* ---------- Karten ---------- */
// Zeilen: Einzug in halben Feldern und Felder: m = Hauptinsel, i = gemischtes Gebiet der kleinen Inseln, s = Meer, X = Start des Seeräubers.
// Häfen: Zeile, Feld, Kante (0 rechts, dann im Uhrzeigersinn). Seefahrer: Szenario „Zu neuen Ufern“ für 3 und 4 Spieler.
const PLAN={
 basis:{z:[[2,'mmm'],[1,'mmmm'],[0,'mmmmm'],[1,'mmmm'],[2,'mmm']]},
 see3:{z:[[3,'iiii'],[2,'sssii'],[1,'smmsii'],[0,'smmmsiX'],[1,'mmmmsi'],[2,'mmmsi'],[3,'mmsi']],h:[[2,1,3],[2,2,0],[4,0,4],[4,3,5],[4,0,2],[6,0,3],[6,1,0],[6,1,2]],
  m:'wwwwggghhhllee',mz:[4,6,2,5,10,8,10,9,8,11,3,11,6,5],i:'llooweegssss',iz:[12,5,4,9,3,4,8,10]},
 see4:{z:[[3,'iiiii'],[2,'ssssii'],[1,'smmmsii'],[0,'smmmmsiX'],[1,'mmmmmsi'],[2,'mmmmsi'],[3,'mmmsi']],h:[[2,3,4],[2,1,3],[3,4,5],[4,0,4],[4,0,2],[4,4,1],[6,0,3],[6,1,2],[6,2,0]],
  m:'hhhhwwwwggggllleeex',mz:[2,3,3,4,4,5,5,6,6,8,8,9,9,10,10,11,11,12],i:'eewoollhgssss',iz:[8,11,4,5,2,9,10,3,6]}};
const S=100,W=Math.sqrt(3),cache={};
function baue(p){
 const FELD=[],ECKE=[],KANTE=[],eI={},kI={},nr=[];
 p.z.forEach(([ein,t],r)=>{nr.push([]);[...t].forEach((art,c)=>{
  const f={x:S*W*(ein/2+c),y:S*1.5*r,e:[],k:[],art},n=FELD.length;nr[r].push(n);
  for(let i=0;i<6;i++){const w=(60*i-30)*Math.PI/180,x=f.x+S*Math.cos(w),y=f.y+S*Math.sin(w),s=Math.round(x)+'/'+Math.round(y);if(!(s in eI)){eI[s]=ECKE.length;ECKE.push({x,y,f:[],k:[],n:[]})}f.e.push(eI[s]);ECKE[eI[s]].f.push(n)}
  for(let i=0;i<6;i++){const a=f.e[i],b=f.e[(i+1)%6],s=Math.min(a,b)+'/'+Math.max(a,b);if(!(s in kI)){kI[s]=KANTE.length;KANTE.push({a,b,f:[]});ECKE[a].k.push(kI[s]);ECKE[b].k.push(kI[s]);ECKE[a].n.push(b);ECKE[b].n.push(a)}f.k.push(kI[s]);KANTE[kI[s]].f.push(n)}
  FELD.push(f)})});
 // Auf die Mitte schieben
 const xs=ECKE.map(e=>e.x),ys=ECKE.map(e=>e.y),mx=(Math.min(...xs)+Math.max(...xs))/2,my=(Math.min(...ys)+Math.max(...ys))/2;for(const o of[...FELD,...ECKE]){o.x-=mx;o.y-=my}
 let HAFEN;
 if(p.h)HAFEN=p.h.map(([r,c,k])=>FELD[nr[r][c]].k[k]);
 else{const kueste=KANTE.map((k,i)=>({i,w:Math.atan2(ECKE[k.a].y+ECKE[k.b].y,ECKE[k.a].x+ECKE[k.b].x),n:k.f.length})).filter(k=>k.n===1).sort((a,b)=>a.w-b.w).map(k=>k.i);HAFEN=[0,3,7,10,13,17,20,23,27].map(i=>kueste[i])}
 return{FELD,ECKE,KANTE,HAFEN,w:Math.max(...xs)-mx,h:Math.max(...ys)-my}}
const karte=n=>cache[n]||(cache[n]=baue(PLAN[n]));
let B=karte('basis'),FELD=B.FELD,ECKE=B.ECKE,KANTE=B.KANTE,HAFEN=B.HAFEN;
// Stellt die Karte der laufenden Partie ein. Muss vor allen anderen Funktionen einmal mit dem Spielstand laufen.
const nutze=g=>{const k=karte(g.karte||'basis');if(k!==B){B=k;({FELD,ECKE,KANTE,HAFEN}=k)}
 if(g.sp&&g.stat===undefined){g.lim??=7;g.inr??=0;g.stat={w:Array(13).fill(0),sp:Object.fromEntries(g.reihe.map(id=>[id,{e:0,g:0,v:0,a:0,t:0,b:0}]))}}   // Partie, die noch vor den Statistiken begonnen hat
 return B};
const nachbarn=i=>[...new Set(FELD[i].k.flatMap(k=>KANTE[k].f))].filter(x=>x!==i);
const rot=n=>n===6||n===8;

/* ---------- Aufbau ---------- */
const CHIPS=[5,2,6,3,8,10,9,12,11,4,8,10,9,4,5,6,3,11];           // Reihenfolge A bis R
const LAND=[...'hhhhwwwwggggllleeex'];
function neu(ids,opt={}){
 const see=!!opt.see,sr=!!opt.sr,name=see?(ids.length>3?'see4':'see3'):'basis',p=PLAN[name];nutze({karte:name});
 let land=[],zahl=Array(FELD.length).fill(0);
 if(!see){ // Zahlen spiralförmig von einer zufälligen Ecke aus, so liegen rote Zahlen nie nebeneinander
  const ring=n=>{if(!n)return[[0,0]];const o=[];let q=0,r=-n;for(const[a,b]of[[-1,1],[0,1],[1,0],[1,-1],[0,-1],[-1,0]])for(let i=0;i<n;i++){o.push([q,r]);q+=a;r+=b}return o};
  const nr=([q,r])=>FELD.findIndex(f=>Math.abs(f.x-S*W*(q+r/2))<1&&Math.abs(f.y-S*1.5*r)<1),A=ring(2).map(nr),I=ring(1).map(nr),s=wuerfel(6);
  land=misch(LAND);let c=0;for(const f of[...A.map((_,i)=>A[(i+s*2)%12]),...I.map((_,i)=>I[(i+s)%6]),nr([0,0])])if(land[f]!=='x')zahl[f]=CHIPS[c++];
 }else do{ // Hauptinsel und kleine Inseln getrennt mischen, bis keine roten Zahlen nebeneinanderliegen
  const m=misch([...p.m]),i=misch([...p.i]),mz=misch(p.mz),iz=misch(p.iz);
  land=FELD.map(f=>f.art==='m'?m.pop():f.art==='i'?i.pop():'s');zahl=land.map((t,n)=>t==='s'||t==='x'?0:FELD[n].art==='m'?mz.pop():iz.pop());
 }while(zahl.some((z,i)=>rot(z)&&nachbarn(i).some(n=>rot(zahl[n]))));
 // Inseln: 0 = Hauptinsel, ab 1 die kleinen, -1 = Meer
 const insel=land.map((t,i)=>t==='s'?-1:FELD[i].art==='m'?0:null);let n=0;
 insel.forEach((v,i)=>{if(v!==null)return;n++;const q=[i];insel[i]=n;while(q.length)for(const x of nachbarn(q.pop()))if(insel[x]===null){insel[x]=n;q.push(x)}});
 const rs=land.includes('x')?land.indexOf('x'):zahl.indexOf(12),vorrat={};for(const r of RS)vorrat[r]=19;for(const r of HW)vorrat[r]=sr?12:0;
 const g={karte:name,see,sr,ziel:(see?14:10)+(sr?(see?2:3):0)+(opt.lang||0),lim:opt.ab||7,frd:!!opt.frd,deck:opt.gleich?[]:null,inr:0,
  stat:{w:Array(13).fill(0),sp:Object.fromEntries(ids.map(id=>[id,{e:0,g:0,v:0,a:0,t:0,b:0}]))},ph:'gruenden',nr:1,reihe:misch(ids),dran:0,runde:0,land,zahl,insel,haf:misch([...RS,...Array(HAFEN.length-5).fill('?')]),
  raeuber:sr?-1:rs,rstart:rs,pirat:see?FELD.findIndex(f=>f.art==='X'):-1,
  eck:Array(ECKE.length).fill(null),kan:Array(KANTE.length).fill(null),sch:Array(KANTE.length).fill(null),bank:vorrat,
  stapel:sr?[]:misch([...Array(14).fill('ritter'),...Array(5).fill('sieg'),'strassen','strassen','erfindung','erfindung','monopol','monopol']),
  sp:{},wurf:null,wnr:0,ertr:null,letzte:null,frei:0,nach:'zug',gespielt:false,strasse:null,armee:null,soll:{},folge:[],opf:[],an:null,anr:0,log:[],sieger:null,
  neuS:[],bewegt:false};
 if(sr)Object.assign(g,{rit:Array(ECKE.length).fill(null),mauer:Array(ECKE.length).fill(false),metro:{wiss:null,hand:null,poli:null},barb:0,angriffe:0,ereignis:null,haendler:null,kran:false,flotte:[],hafen:null,nurR:'',bischof:false,wer:null,verrat:null,
  fs:Object.fromEntries(BER.map(b=>[b,misch(Object.entries(FK[b]).flatMap(([c,z])=>Array(z).fill(c)))]))});
 for(const id of ids)g.sp[id]={k:leer(),dev:[],neu:[],ritter:0,str:15,sied:5,stadt:4,schiff:see?15:0,lang:0,info:null,chips:0,inseln:[],...(sr?{stufe:{wiss:0,hand:0,poli:0},fk:[],vp:0,held:0,mauern:3}:{})};
 return g}

const dran=g=>g.reihe[g.dran],andere=(g,id)=>g.reihe.filter(x=>x!==id);
const abDran=g=>g.reihe.map((_,i)=>g.reihe[(g.dran+i)%g.reihe.length]);   // im Uhrzeigersinn ab dem Spieler am Zug
const phase=(g,ph)=>{g.ph=ph;g.nr++;if(ph!=='zug')g.an=null};
// Persönliche Meldung: @ steht für den Namen von wen, k bekommt und w verliert der Spieler
const melde=(g,id,t,wen,k,w)=>{g.sp[id].info={n:++g.inr,t,wen,...(k?{k}:{}),...(w?{w}:{})}};
// Protokoll: id = Name davor, k = Rohstoffe. Verdeckte Karten werden nie genannt.
const log=(g,id,t,k,wen)=>{g.log.push({id,t,...(k?{k}:{}),...(wen?{wen}:{})});if(g.log.length>40)g.log.shift()};
const nimm=(g,id,k)=>{for(const r of K8)if(k[r]){g.sp[id].k[r]-=k[r];g.bank[r]+=k[r]}};
const gib=(g,id,k)=>{for(const r of K8)if(k[r]){g.sp[id].k[r]+=k[r];g.bank[r]-=k[r]}};
const uebergib=(g,von,an,k)=>{for(const r of K8)if(k[r]){g.sp[von].k[r]-=k[r];g.sp[an].k[r]+=k[r]}};
// Arbeitet offene Schritte ab. Müssen Spieler etwas entscheiden (g.soll), wartet das Spiel in der Phase „warten“.
function lauf(g){for(;;){if(Object.keys(g.soll).length)return phase(g,'warten');const s=g.folge.shift();if(!s)return phase(g,g.nach);if(SCHRITT[s](g))return}}

/* ---------- Bauplätze ---------- */
const landKante=(g,o)=>KANTE[o].f.some(f=>g.land[f]!=='s'),seeKante=(g,o)=>g.see&&(KANTE[o].f.length===1||KANTE[o].f.some(f=>g.land[f]==='s'));
const landEcke=(g,e)=>ECKE[e].f.some(f=>g.land[f]!=='s');
const fremd=(g,id,e)=>!!(g.eck[e]&&g.eck[e].id!==id||g.rit?.[e]&&g.rit[e].id!==id);   // fremdes Gebäude oder fremder Ritter versperrt den Weg
const freiEcke=(g,o)=>!g.eck[o]&&!g.rit?.[o]&&landEcke(g,o)&&ECKE[o].n.every(n=>!g.eck[n]);     // Abstandsregel
const amNetz=(g,id,e)=>ECKE[e].k.some(k=>g.kan[k]===id||g.sch[k]===id);
const freiKante=(g,o)=>g.kan[o]===null&&g.sch[o]===null;
const anPirat=(g,o)=>g.see&&KANTE[o].f.includes(g.pirat);
// Straßen schließen an Straßen, Schiffe an Schiffe an. Der Wechsel gelingt nur über ein eigenes Gebäude.
const anschluss=(g,id,o,netz)=>[KANTE[o].a,KANTE[o].b].some(e=>!fremd(g,id,e)&&(g.eck[e]?.id===id||ECKE[e].k.some(k=>k!==o&&netz[k]===id)));
const strasseOk=(g,id,o)=>freiKante(g,o)&&landKante(g,o)&&anschluss(g,id,o,g.kan);
const schiffOk=(g,id,o)=>freiKante(g,o)&&seeKante(g,o)&&!anPirat(g,o)&&anschluss(g,id,o,g.sch);
const alleE=()=>ECKE.map((_,i)=>i),alleK=()=>KANTE.map((_,i)=>i);
// Ein Schiff am offenen Ende einer Linie darf versetzt werden
const offenesSchiff=(g,id,o)=>g.sch[o]===id&&!g.neuS.includes(o)&&!anPirat(g,o)&&[KANTE[o].a,KANTE[o].b].some(e=>g.eck[e]?.id!==id&&g.rit?.[e]?.id!==id&&!ECKE[e].k.some(k=>k!==o&&g.sch[k]===id));
const offeneStrasse=(g,o)=>{const id=g.kan[o];return id!==null&&[KANTE[o].a,KANTE[o].b].some(e=>g.eck[e]?.id!==id&&g.rit?.[e]?.id!==id&&!ECKE[e].k.some(k=>k!==o&&(g.kan[k]===id||g.sch[k]===id)))};
function schiffZiele(g,id,von){g.sch[von]=null;const l=alleK().filter(o=>o!==von&&schiffOk(g,id,o));g.sch[von]=id;return l}
// Wohin kann ein Ritter über das eigene Netz? Fremde Gebäude und Ritter halten ihn auf.
function ritterWege(g,id,von){const da=new Set([von]),q=[von];while(q.length){const e=q.shift();if(e!==von&&fremd(g,id,e))continue;for(const k of ECKE[e].k)if(g.kan[k]===id||g.sch[k]===id){const n=KANTE[k].a===e?KANTE[k].b:KANTE[k].a;if(!da.has(n)){da.add(n);q.push(n)}}}da.delete(von);return[...da]}
const ritterZiele=(g,id,von)=>ritterWege(g,id,von).filter(e=>!g.eck[e]&&(!g.rit[e]||g.rit[e].id!==id&&g.rit[e].n<g.rit[von].n));
const fluchtOrte=(g,id,von)=>ritterWege(g,id,von).filter(e=>!g.eck[e]&&!g.rit[e]);
const ritterFrei=(g,id,n)=>g.rit.filter(r=>r?.id===id&&r.n===n).length<2;
const kannZug=(g,r)=>r.an&&r.seit!==g.runde;                         // aktiviert, aber nicht erst in diesem Zug
function plaetze(g,id,was){
 const s=g.sp[id];
 if(was==='siedlung')return s.sied>0?alleE().filter(i=>freiEcke(g,i)&&(g.ph==='gruenden'?!g.see||ECKE[i].f.some(f=>g.insel[f]===0):amNetz(g,id,i))):[];
 if(was==='stadt'||was==='medizin')return s.stadt?alleE().filter(i=>g.eck[i]?.id===id&&g.eck[i].s===1):[];
 if(was==='strasse')return !s.str?[]:g.ph==='gruenden'?(g.letzte===null?[]:ECKE[g.letzte].k.filter(k=>freiKante(g,k)&&landKante(g,k))):alleK().filter(i=>strasseOk(g,id,i));
 if(was==='schiff')return !s.schiff?[]:g.ph==='gruenden'?(g.letzte===null?[]:ECKE[g.letzte].k.filter(k=>freiKante(g,k)&&seeKante(g,k)&&!anPirat(g,k))):alleK().filter(i=>schiffOk(g,id,i));
 if(was==='schiffweg')return g.bewegt?[]:alleK().filter(o=>offenesSchiff(g,id,o)&&schiffZiele(g,id,o).length);
 if(!g.sr)return[];
 if(was==='mauer')return s.mauern?alleE().filter(i=>g.eck[i]?.id===id&&g.eck[i].s===2&&!g.mauer[i]):[];
 if(was==='ritter')return ritterFrei(g,id,1)?alleE().filter(i=>!g.eck[i]&&!g.rit[i]&&landEcke(g,i)&&amNetz(g,id,i)):[];
 const r=f=>alleE().filter(i=>g.rit[i]?.id===id&&f(g.rit[i],i));
 if(was==='aktiv')return r(x=>!x.an);
 if(was==='auf'||was==='schmied')return r(x=>x.n<3&&(was==='schmied'||x.auf!==g.runde)&&(x.n<2||s.stufe.poli>=3)&&ritterFrei(g,id,x.n+1));
 if(was==='ritterzug')return r((x,i)=>kannZug(g,x)&&ritterZiele(g,id,i).length);
 if(was==='verjagen')return g.angriffe?r((x,i)=>kannZug(g,x)&&(ECKE[i].f.includes(g.raeuber)||g.see&&ECKE[i].f.includes(g.pirat))):[];
 if(was==='haendler')return FELD.map((_,i)=>i).filter(i=>RS.includes(g.land[i])&&g.haendler?.o!==i&&FELD[i].e.some(e=>g.eck[e]?.id===id));
 if(was==='intrige')return alleE().filter(i=>g.rit[i]&&g.rit[i].id!==id&&amNetz(g,id,i));
 if(was==='diplomatie')return alleK().filter(o=>offeneStrasse(g,o));
 if(was==='tauschchips')return g.zahl.map((z,i)=>i).filter(i=>g.zahl[i]&&![2,6,8,12].includes(g.zahl[i]));
 if(was==='verrat')return alleE().filter(i=>!g.eck[i]&&!g.rit[i]&&landEcke(g,i)&&amNetz(g,id,i));
 return []}

/* ---------- Längste Handelsstraße, Rittermacht, Punkte ---------- */
function laenge(g,id){
 const zu=new Set();let best=0;
 const geh=(e,n,typ)=>{if(n>best)best=n;if(n&&fremd(g,id,e))return;for(const k of ECKE[e].k){const t=g.kan[k]===id?1:g.sch[k]===id?2:0;if(!t||zu.has(k)||typ&&t!==typ&&g.eck[e]?.id!==id)continue;zu.add(k);geh(KANTE[k].a===e?KANTE[k].b:KANTE[k].a,n+1,t);zu.delete(k)}};
 for(let e=0;e<ECKE.length;e++)if(amNetz(g,id,e))geh(e,0,0);
 return best}
function pruefeStrasse(g){
 for(const id of g.reihe)g.sp[id].lang=laenge(g,id);
 const max=Math.max(...g.reihe.map(id=>g.sp[id].lang)),alt=g.strasse;
 if(alt&&g.sp[alt].lang>=5&&g.sp[alt].lang===max)return;          // Bei Gleichstand behält der Besitzer die Karte
 const w=max>=5?g.reihe.filter(id=>g.sp[id].lang===max):[];
 g.strasse=w.length===1?w[0]:null;                                  // Mehrere gleich lang: Die Karte liegt aus, bis einer allein vorn ist
 if(g.strasse&&g.strasse!==alt)log(g,g.strasse,g.see?'hat jetzt die längste Handelsroute.':'hat jetzt die längste Handelsstraße.')}
function pruefeArmee(g,id){const n=g.sp[id].ritter;if(n>=3&&g.armee!==id&&(!g.armee||n>g.sp[g.armee].ritter)){g.armee=id;log(g,id,'hat jetzt die größte Rittermacht.')}}
function punkte(g,id,alle){const s=g.sp[id];
 let p=g.eck.reduce((n,b)=>n+(b?.id===id?b.s:0),0)+(g.strasse===id?2:0)+(g.armee===id?2:0)+s.chips;
 if(g.sr)p+=s.vp+s.held+(g.haendler?.id===id?1:0)+BER.filter(b=>g.metro[b]?.id===id).length*2;
 return p+(alle?[...s.dev,...s.neu].filter(c=>c==='sieg').length:0)}
// Gewinnen kann nur, wer am Zug ist
function pruefeSieg(g){const id=dran(g);if(g.ph==='gruenden'||g.ph==='ende'||punkte(g,id,true)<g.ziel)return;g.sieger=id;g.an=null;g.soll={};g.folge=[];phase(g,'ende');log(g,id,'hat gewonnen!')}

/* ---------- Häfen und Handel ---------- */
function kurs(g,id,r){
 let k=4;HAFEN.forEach((o,i)=>{if([KANTE[o].a,KANTE[o].b].some(e=>g.eck[e]?.id===id)){if(g.haf[i]===r)k=2;else if(g.haf[i]==='?')k=Math.min(k,3)}});
 if(g.sr&&(g.flotte.includes(r)&&dran(g)===id||HW.includes(r)&&g.sp[id].stufe.hand>=3||g.haendler?.id===id&&g.land[g.haendler.o]===r))k=2;
 return k}
// Beide Seiten geben mindestens eine Karte, gleiche Rohstoffe gegeneinander sind verboten
const tauschOk=(a,b)=>a&&b&&summe(a)>0&&summe(b)>0&&K8.every(r=>!(a[r]&&b[r]));
function bankOk(g,id,a,b){if(!tauschOk(a,b)||!hat(g.sp[id].k,a)||!hat(g.bank,b))return false;let n=0;for(const r of K8)if(a[r]){const k=kurs(g,id,r);if(a[r]%k)return false;n+=a[r]/k}return n===summe(b)}

/* ---------- Würfeln und Erträge ---------- */
const rohImVorrat=g=>RS.reduce((s,r)=>s+g.bank[r],0);
const nehmen=(g,id,n)=>{n=Math.min(n,rohImVorrat(g));if(n)g.soll[id]={art:'nehmen',n}};
function ertrag(g,n){
 const soll={},gold={};for(const id of g.reihe){soll[id]=leer();gold[id]=0}
 FELD.forEach((f,i)=>{if(g.zahl[i]!==n||g.raeuber===i)return;const t=g.land[i];for(const e of f.e){const b=g.eck[e];if(!b)continue;
  if(t==='o')gold[b.id]+=b.s;else if(g.sr&&b.s===2&&WARE[t]){soll[b.id][t]++;soll[b.id][WARE[t]]++}else soll[b.id][t]+=b.s}});
 // Reicht der Vorrat nicht, bekommt niemand diese Karte. Ausnahme: Es betrifft nur einen Spieler, der bekommt den Rest.
 for(const r of K8){const wer=g.reihe.filter(id=>soll[id][r]),n=wer.reduce((s,id)=>s+soll[id][r],0);
  if(n>g.bank[r]){if(wer.length===1)soll[wer[0]][r]=g.bank[r];else wer.forEach(id=>soll[id][r]=0);log(g,null,`Zu wenig ${NAME[r]} im Vorrat.`)}}
 g.ertr={};let was=false;for(const id of g.reihe){if(summe(soll[id])){g.ertr[id]={...soll[id]};g.stat.sp[id].e+=summe(soll[id]);gib(g,id,soll[id]);log(g,id,'bekommt',soll[id]);was=true}}
 for(const id of g.reihe){const n=gold[id]||(g.sr&&g.sp[id].stufe.wiss>=3&&!summe(soll[id])?1:0);if(n){nehmen(g,id,n);(g.ertr[id]||={}).frei=n;was=true}}
 if(!was)log(g,null,'Niemand bekommt etwas.')}
const limit=(g,id)=>g.lim+(g.sr?2*(3-g.sp[id].mauern):0);
const SCHRITT={
 ereignis(g){
  if(g.ereignis==='schiff'){g.barb++;if(g.barb<7)return void log(g,null,`Die Barbaren kommen näher (${g.barb} von 7).`);return void angriff(g)}
  for(const id of abDran(g)){const st=g.sp[id].stufe[g.ereignis];if(st&&g.wurf[0]<=st+1)ziehen(g,id,g.ereignis)}},
 ertrag(g){const n=g.wurf[0]+g.wurf[1];if(n!==7)return void ertrag(g,n);
  for(const id of g.reihe){const s=summe(g.sp[id].k);if(s>limit(g,id))g.soll[id]={art:'abwurf',n:Math.floor(s/2)}}g.folge.unshift('raeuber')},
 raeuber(g){if(g.sr&&!g.angriffe)return void log(g,null,'Der Räuber wartet noch auf die Barbaren.');g.nurR='';g.bischof=false;phase(g,'raeuber');return true}};
function werfen(g,fest){
 // Ausgeglichene Würfel: Alle 36 Kombinationen liegen als Stapel bereit. Bei 12 übrigen wird neu gemischt, damit niemand mitzählen kann.
 if(g.deck&&g.deck.length<=12)g.deck=misch(Array.from({length:36},(_,i)=>i));
 const x=!fest&&g.deck?g.deck.pop():0,[a,b]=fest||(g.deck?[1+x%6,1+Math.floor(x/6)]:[1+wuerfel(6),1+wuerfel(6)]);g.wurf=[a,b];g.stat.w[a+b]++;g.wnr++;g.ertr=null;g.nach='zug';g.folge=['ertrag'];
 if(g.sr){const e=wuerfel(6);g.ereignis=e<3?'schiff':BER[e-3];g.folge.unshift('ereignis')}
 log(g,dran(g),`würfelt ${a+b}.`);lauf(g)}
function naechster(g){
 g.an=null;g.gespielt=false;g.neuS=[];g.bewegt=false;const s=g.sp[dran(g)];s.dev.push(...s.neu);s.neu=[];if(g.sr){g.kran=false;g.flotte=[];g.hafen=null}
 g.dran=(g.dran+1)%g.reihe.length;g.runde++;for(const id of g.reihe)g.sp[id].info=null;phase(g,'wurf');pruefeSieg(g)}

/* ---------- Räuber und Seeräuber ---------- */
const karten=(g,x)=>summe(g.sp[x].k);
function opferBei(g,o){const id=dran(g),l=g.land[o]==='s'?FELD[o].k.map(k=>g.sch[k]):FELD[o].e.map(e=>g.eck[e]?.id);return[...new Set(l)].filter(x=>x&&x!==id&&karten(g,x)>0)}
function klauen(g,id,von){
 const k=g.sp[von].k,l=K8.flatMap(r=>Array(k[r]).fill(r)),r=l[wuerfel(l.length)];k[r]--;g.sp[id].k[r]++;
 log(g,id,'zieht eine Karte von',null,von);melde(g,id,'Von @ gezogen:',von,{[r]:1});melde(g,von,'@ stiehlt dir:',id,null,{[r]:1});g.stat.sp[id].g++;g.stat.sp[von].v++}
// Monopol: x gibt n Karten r her
const beute=(g,id,x,r,n)=>{if(!n)return;uebergib(g,x,id,{[r]:n});melde(g,x,'@ spielt Monopol. Du verlierst:',id,null,{[r]:n});g.stat.sp[id].g+=n;g.stat.sp[x].v+=n};
// Freundlicher Räuber: Felder an Mitspielern mit weniger als 3 sichtbaren Punkten (mit Städte & Ritter 4) sind gesperrt, solange es andere gibt
function raeuberZiele(g){const l=FELD.map((_,i)=>i).filter(o=>g.land[o]==='s'?g.see&&o!==g.pirat&&g.nurR!=='r':o!==g.raeuber&&g.nurR!=='p');if(!g.frd)return l;
 const arm=andere(g,dran(g)).filter(x=>punkte(g,x)<(g.sr?4:3)),f=l.filter(o=>!(g.land[o]==='s'?FELD[o].k.map(k=>g.sch[k]):FELD[o].e.map(e=>g.eck[e]?.id)).some(x=>arm.includes(x)));return f.length?f:l}
const opfer=g=>g.opf;

/* ---------- Barbaren und Fortschrittskarten ---------- */
function angriff(g){
 const staedte=g.eck.filter(b=>b?.s===2).length,kraft={};for(const id of g.reihe)kraft[id]=0;for(const r of g.rit)if(r?.an)kraft[r.id]+=r.n;
 const sum=Object.values(kraft).reduce((a,b)=>a+b,0);g.angriffe++;g.barb=0;g.bericht={staedte,kraft,sieg:sum>=staedte,nr:g.angriffe};
 if(sum>=staedte){log(g,null,`Die Barbaren (${staedte}) sind besiegt, Ritter: ${sum}.`);const m=Math.max(...Object.values(kraft)),w=g.reihe.filter(id=>kraft[id]===m);
  if(m>0){if(w.length===1){g.sp[w[0]].held++;log(g,w[0],'rettet die Insel: 1 Siegpunkt.')}else for(const id of w)g.soll[id]={art:'stapel'}}
 }else{log(g,null,`Die Barbaren (${staedte}) siegen, Ritter: ${sum}.`);const ver={};for(const id of g.reihe){const l=alleE().filter(o=>g.eck[o]?.id===id&&g.eck[o].s===2&&!BER.some(b=>g.metro[b]?.o===o));if(l.length)ver[id]=l}
  const w=Object.keys(ver),m=Math.min(...w.map(id=>kraft[id]));for(const id of w)if(kraft[id]===m){if(ver[id].length===1)stadtWeg(g,id,ver[id][0]);else g.soll[id]={art:'stadt',l:ver[id]}}}
 for(const r of g.rit)if(r)r.an=false;
 if(g.angriffe===1)g.raeuber=g.rstart}
function stadtWeg(g,id,o){g.eck[o].s=1;const s=g.sp[id];s.stadt++;s.sied--;if(g.mauer[o]){g.mauer[o]=false;s.mauern++}log(g,id,'verliert eine Stadt.')}
function ziehen(g,id,b){
 const c=g.fs[b].pop(),s=g.sp[id];if(!c)return;
 if(c==='buchdruck'||c==='verfassung'){s.vp++;log(g,id,'zieht eine Siegpunktkarte.');return}
 s.fk.push(c);log(g,id,`zieht eine Karte ${BNAME[b]}.`);
 if(s.fk.length>4&&id!==dran(g))g.soll[id]={art:'ablage'}}         // Wer am Zug ist, spielt oder legt danach selbst eine ab
const weglegen=(g,id,c)=>{const s=g.sp[id];s.fk.splice(s.fk.indexOf(c),1);g.fs[BEREICH[c]].unshift(c)};
const mehrPunkte=(g,id)=>andere(g,id).filter(x=>punkte(g,x)>punkte(g,id));
function verdraenge(g,o){const r=g.rit[o],l=fluchtOrte(g,r.id,o);g.rit[o]=null;if(l.length)g.soll[r.id]={art:'flucht',l,r};else log(g,r.id,'verliert einen Ritter.')}
function freieStrassen(g){if(!g.frei||!plaetze(g,dran(g),'strasse').length&&!plaetze(g,dran(g),'schiff').length){g.frei=0;lauf(g)}}
// Kann diese Karte gerade gespielt werden? Rückgabe: Grund, warum nicht, oder ''
function kartenGrund(g,id,c){
 if(c==='alchemie')return g.ph==='wurf'?'':'Diese Karte geht nur vor dem Würfeln.';
 if(g.ph!=='zug')return'Würfle zuerst.';const k=g.sp[id].k,p=w=>plaetze(g,id,w).length;
 if(c==='steuern'&&!g.angriffe)return'Vor dem ersten Angriff der Barbaren bleibt der Räuber, wo er ist.';
 if(c==='medizin'&&(!hat(k,{e:2,g:1})||!p('medizin')))return'Du brauchst 2 Erz, 1 Getreide und eine Siedlung.';
 if(c==='ingenieur'&&!p('mauer'))return'Du hast keine Stadt ohne Mauer.';
 if(c==='schmied'&&!p('schmied'))return'Du hast keinen Ritter, den du aufwerten kannst.';
 if(c==='strassenbau'&&!p('strasse')&&!p('schiff'))return'Du hast keinen Bauplatz.';
 if(c==='haendler'&&!p('haendler'))return'Du hast kein passendes Feld.';
 if(c==='intrige'&&!p('intrige'))return'An deinem Netz steht kein fremder Ritter.';
 if(c==='diplomatie'&&!p('diplomatie'))return'Es gibt keine offene Straße.';
 if(c==='motivation'&&!p('aktiv'))return'Alle deine Ritter sind schon aktiv.';
 if(c==='hafen'&&!RS.some(r=>k[r]))return'Du hast keine Rohstoffe zum Anbieten.';
 if(c==='abgaben'&&!mehrPunkte(g,id).some(x=>karten(g,x)))return'Niemand mit mehr Punkten hat Karten.';
 if(c==='hochzeit'&&!mehrPunkte(g,id).some(x=>karten(g,x)))return'Niemand mit mehr Punkten hat Karten.';
 if(c==='spionage'&&!andere(g,id).some(x=>g.sp[x].fk.length))return'Niemand hat Fortschrittskarten.';
 if(c==='verrat'&&!g.rit.some(r=>r&&r.id!==id))return'Es gibt keinen fremden Ritter.';
 return''}
function fortschritt(g,id,a){
 const c=a.c,s=g.sp[id],o=a.o,k=s.k;if(!s.fk.includes(c)||kartenGrund(g,id,c))return false;const ok=w=>plaetze(g,id,w).includes(o),fertig=()=>{weglegen(g,id,c);g.an=null;log(g,id,'spielt '+FNAME[c]+'.')};
 const vorrat=(r,n)=>{const m=Math.min(n,g.bank[r]);if(m){gib(g,id,{[r]:m});log(g,id,'bekommt',{[r]:m})}},felder=t=>FELD.filter((f,i)=>g.land[i]===t&&f.e.some(e=>g.eck[e]?.id===id)).length;
 switch(c){
 case'alchemie':{const w=a.w;if(!Array.isArray(w)||w.length!==2||!w.every(x=>Number.isInteger(x)&&x>0&&x<7))return false;fertig();werfen(g,w);return true}
 case'kran':fertig();g.kran=true;return true;
 case'bergbau':fertig();vorrat('e',2*felder('e'));return true;
 case'bewaesserung':fertig();vorrat('g',2*felder('g'));return true;
 case'tauschchips':{const l=plaetze(g,id,c),q=a.o2;if(!l.includes(o)||!l.includes(q)||o===q)return false;fertig();[g.zahl[o],g.zahl[q]]=[g.zahl[q],g.zahl[o]];return true}
 case'ingenieur':if(!ok('mauer'))return false;fertig();g.mauer[o]=true;s.mauern--;return true;
 case'medizin':if(!ok('medizin'))return false;fertig();nimm(g,id,{e:2,g:1});g.eck[o]={id,s:2};s.sied++;s.stadt--;return true;
 case'schmied':{const l=Array.isArray(a.l)?[...new Set(a.l)]:[];if(!l.length||l.length>2)return false;const alt=JSON.stringify(g.rit);for(const x of l){if(!plaetze(g,id,'schmied').includes(x)){g.rit=JSON.parse(alt);return false}g.rit[x].n++}fertig();return true}
 case'strassenbau':fertig();g.frei=2;g.nach='zug';phase(g,'strassen');return true;
 case'haendler':if(!ok('haendler'))return false;fertig();g.haendler={id,o};return true;
 case'hafen':fertig();g.hafen=andere(g,id).filter(x=>HW.some(r=>g.sp[x].k[r]));return true;
 case'flotte':if(!K8.includes(a.r))return false;fertig();g.flotte.push(a.r);return true;
 case'abgaben':if(!mehrPunkte(g,id).includes(a.id)||!karten(g,a.id))return false;fertig();g.wer=a.id;phase(g,'abgaben');return true;
 case'warenmonopol':case'rohmonopol':{const w=c==='warenmonopol';if(!(w?HW:RS).includes(a.r))return false;fertig();let n=0;for(const x of andere(g,id)){const m=Math.min(w?1:2,g.sp[x].k[a.r]);n+=m;beute(g,id,x,a.r,m)}log(g,id,n?'bekommt':`bekommt kein ${NAME[a.r]}.`,n?{[a.r]:n}:null);return true}
 case'steuern':fertig();g.nurR='r';g.bischof=true;g.nach='zug';phase(g,'raeuber');return true;
 case'diplomatie':{if(!ok(c))return false;const wem=g.kan[o];fertig();g.kan[o]=null;g.sp[wem].str++;pruefeStrasse(g);if(wem===id){g.frei=1;g.nach='zug';phase(g,'strassen');freieStrassen(g)}return true}
 case'motivation':fertig();for(const r of g.rit)if(r?.id===id&&!r.an){r.an=true;r.seit=g.runde}return true;
 case'hochzeit':fertig();for(const x of mehrPunkte(g,id)){const n=Math.min(2,karten(g,x));if(n)g.soll[x]={art:'geben',n,an:id}}g.nach='zug';lauf(g);return true;
 case'intrige':if(!ok(c))return false;fertig();verdraenge(g,o);pruefeStrasse(g);g.nach='zug';lauf(g);return true;
 case'sabotage':fertig();for(const x of andere(g,id))if(punkte(g,x)>=punkte(g,id)){const n=Math.floor(karten(g,x)/2);if(n)g.soll[x]={art:'abwurf',n}}g.nach='zug';lauf(g);return true;
 case'spionage':if(!andere(g,id).includes(a.id)||!g.sp[a.id].fk.length)return false;fertig();g.wer=a.id;phase(g,'spion');return true;
 case'verrat':{if(!andere(g,id).includes(a.id))return false;const l=alleE().filter(e=>g.rit[e]?.id===a.id);if(!l.length)return false;fertig();g.soll[a.id]={art:'verrat',l};g.nach='zug';lauf(g);return true}}
 return false}
const FNAME={alchemie:'Alchemie',kran:'Baukran',bergbau:'Bergbau',bewaesserung:'Bewässerung',tauschchips:'Erfindung',ingenieur:'Ingenieurwesen',medizin:'Medizin',schmied:'Schmiedekunst',strassenbau:'Straßenbau',haendler:'Händler',hafen:'Handelshafen',flotte:'Handelsflotte',abgaben:'Abgaben',warenmonopol:'Waren-Monopol',rohmonopol:'Rohstoff-Monopol',steuern:'Steuern',diplomatie:'Diplomatie',motivation:'Motivation',hochzeit:'Hochzeit',intrige:'Intrige',sabotage:'Sabotage',spionage:'Spionage',verrat:'Verrat'};
// Stadtausbau: Stufe n kostet n Waren. Für Stufe 4 und 5 braucht man eine Stadt ohne Metropole oder die Metropole dieses Bereichs.
const freieStadt=(g,id)=>alleE().find(o=>g.eck[o]?.id===id&&g.eck[o].s===2&&!BER.some(b=>g.metro[b]?.o===o));
const ausbauPreis=(g,id,b)=>Math.max(0,g.sp[id].stufe[b]+1-(g.kran&&dran(g)===id?1:0));
function ausbauOk(g,id,b){const st=g.sp[id].stufe[b];if(st>=5||!g.eck.some(x=>x?.id===id&&x.s===2)||g.sp[id].k[BWARE[b]]<ausbauPreis(g,id,b))return false;return st<3||g.metro[b]?.id===id||freieStadt(g,id)!==undefined}
function ausbau(g,id,b){
 const n=ausbauPreis(g,id,b),s=g.sp[id];if(n)nimm(g,id,{[BWARE[b]]:n});g.kran=false;const st=++s.stufe[b],m=g.metro[b];log(g,id,`baut ${BNAME[b]} auf Stufe ${st} aus.`);
 if(st>=4&&(!m||m.id!==id&&st===5&&g.sp[m.id].stufe[b]<5)){g.metro[b]={id,o:freieStadt(g,id)};log(g,id,'errichtet eine Metropole.')}}

/* ---------- Aktionen ---------- */
function tun(g,id,a){nutze(g);const ok=Object.hasOwn(g.sp,id)&&a&&typeof a==='object'&&machen(g,id,a)===true;if(ok){if(g.an&&!hat(g.sp[dran(g)].k,g.an.gib))g.an=null;pruefeSieg(g)}return ok}   // Wer die angebotenen Karten ausgibt, zieht das Angebot zurück
// Antworten auf Forderungen, auch außerhalb des eigenen Zuges
function erfuelle(g,id,a){
 const f=g.soll[id],s=g.sp[id],k=menge(a.k);if(!f||a.t!==f.art)return false;const fertig=()=>{delete g.soll[id];if(!Object.keys(g.soll).length)lauf(g);return true};
 if(f.art==='abwurf'){if(!k||summe(k)!==f.n||!hat(s.k,k))return false;nimm(g,id,k);g.stat.sp[id].a+=f.n;log(g,id,`wirft ${f.n} Karten ab:`,k);return fertig()}
 if(f.art==='nehmen'){const n=Math.min(f.n,rohImVorrat(g));if(!k||HW.some(r=>k[r])||summe(k)!==n||!hat(g.bank,k))return false;gib(g,id,k);g.stat.sp[id].e+=n;if(n)log(g,id,'nimmt',k);return fertig()}
 if(f.art==='geben'){if(!k||summe(k)!==f.n||!hat(s.k,k))return false;uebergib(g,id,f.an,k);log(g,id,`gibt ${f.n} Karten an`,null,f.an);return fertig()}
 if(f.art==='ware'){if(!HW.includes(a.r)||!s.k[a.r])return false;uebergib(g,id,f.an,{[a.r]:1});log(g,f.an,'bekommt',{[a.r]:1},id);return fertig()}   // Handelshafen: Er sucht die Ware aus
 if(f.art==='ablage'){if(!s.fk.includes(a.c))return false;weglegen(g,id,a.c);return fertig()}
 if(f.art==='stapel'){if(!BER.includes(a.b))return false;delete g.soll[id];ziehen(g,id,a.b);if(!Object.keys(g.soll).length)lauf(g);return true}
 if(f.art==='stadt'){if(!f.l.includes(a.o))return false;stadtWeg(g,id,a.o);return fertig()}
 if(f.art==='flucht'){if(!f.l.includes(a.o))return false;g.rit[a.o]=f.r;pruefeStrasse(g);return fertig()}
 if(f.art==='verrat'){if(!f.l.includes(a.o))return false;const r=g.rit[a.o],d=dran(g);g.rit[a.o]=null;pruefeStrasse(g);log(g,id,'verliert einen Ritter.');let n=r.n;while(n&&!ritterFrei(g,d,n))n--;
  if(n&&plaetze(g,d,'verrat').length){g.verrat={n,an:r.an};delete g.soll[id];phase(g,'verrat');return true}return fertig()}
 return false}
function machen(g,id,a){
 const s=g.sp[id],t=a.t,o=a.o;
 if(g.ph==='warten')return erfuelle(g,id,a);
 if(t==='antwort'){if(g.ph!=='zug'||!g.an||a.nr!==g.an.nr||id===dran(g))return false;
  if(a.nein){g.an.aw[id]={nein:1};return true}
  if(a.ja){if(g.an.egal||!hat(s.k,g.an.will))return false;g.an.aw[id]={ja:1};return true}
  const x=menge(a.gib),y=menge(a.will);if(!tauschOk(x,y)||!hat(s.k,x))return false;g.an.aw[id]={gib:x,will:y,v:++g.anr};return true}
 if(id!==dran(g))return false;
 const baue=t=>{if(t==='strasse'){g.kan[o]=id;s.str--;log(g,id,'baut eine Straße.')}else{g.sch[o]=id;s.schiff--;g.neuS.push(o);log(g,id,'baut ein Schiff.')}};
 if(g.ph==='gruenden'){
  const zweite=g.runde>=g.reihe.length;
  if(t==='siedlung'&&g.letzte===null){if(!plaetze(g,id,'siedlung').includes(o))return false;const st=g.sr&&zweite;g.eck[o]={id,s:st?2:1};st?s.stadt--:s.sied--;g.letzte=o;log(g,id,st?'gründet eine Stadt.':'gründet eine Siedlung.');
   if(zweite){const k=leer();for(const f of ECKE[o].f)if(RS.includes(g.land[f]))k[g.land[f]]++;gib(g,id,k);log(g,id,'bekommt',k)}g.nr++;return true}
  if((t==='strasse'||t==='schiff')&&g.letzte!==null){if(!plaetze(g,id,t).includes(o))return false;if(t==='strasse'){g.kan[o]=id;s.str--}else{g.sch[o]=id;s.schiff--}g.letzte=null;const n=g.reihe.length;g.runde++;
   if(g.runde===2*n){g.dran=0;g.runde=0;phase(g,'wurf')}else{g.dran=g.runde<n?g.runde:2*n-1-g.runde;g.nr++}return true}
  return false}
 if(g.ph==='raeuber'){if(t!=='raeuber'||!raeuberZiele(g).includes(o))return false;const see=g.land[o]==='s';if(see)g.pirat=o;else g.raeuber=o;log(g,id,see?'versetzt den Seeräuber.':'versetzt den Räuber.');
  g.opf=opferBei(g,o);if(g.bischof){g.bischof=false;for(const x of g.opf)klauen(g,id,x);g.opf=[];lauf(g)}
  else if(g.opf.length>1)phase(g,'opfer');else{if(g.opf.length)klauen(g,id,g.opf[0]);g.opf=[];lauf(g)}return true}
 if(g.ph==='opfer'){if(t!=='opfer'||!g.opf.includes(a.id))return false;klauen(g,id,a.id);g.opf=[];lauf(g);return true}
 if(g.ph==='strassen'){if((t!=='strasse'&&t!=='schiff')||!plaetze(g,id,t).includes(o))return false;baue(t);g.frei--;pruefeStrasse(g);freieStrassen(g);return true}
 if(g.ph==='verrat'){if(t!=='verratplatz'||!plaetze(g,id,'verrat').includes(o))return false;g.rit[o]={id,n:g.verrat.n,an:g.verrat.an,seit:g.runde};g.verrat=null;pruefeStrasse(g);log(g,id,'stellt einen Ritter auf.');lauf(g);return true}
 if(g.ph==='spion'){const w=g.sp[g.wer];if(t!=='spion'||!w.fk.includes(a.c))return false;w.fk.splice(w.fk.indexOf(a.c),1);s.fk.push(a.c);melde(g,g.wer,`@ stiehlt dir die Karte ${FNAME[a.c]}.`,id);log(g,id,'nimmt eine Fortschrittskarte von',null,g.wer);g.wer=null;phase(g,'zug');return true}
 if(g.ph==='abgaben'){const w=g.sp[g.wer],k=menge(a.k);if(t!=='abgaben'||!k||summe(k)!==Math.min(2,summe(w.k))||!hat(w.k,k))return false;uebergib(g,g.wer,id,k);melde(g,g.wer,'@ nimmt dir mit Abgaben:',id,null,k);g.stat.sp[id].g+=summe(k);g.stat.sp[g.wer].v+=summe(k);log(g,id,`nimmt ${summe(k)} Karten von`,null,g.wer);g.wer=null;phase(g,'zug');return true}
 if(g.ph!=='wurf'&&g.ph!=='zug')return false;
 if(g.sr){
  if(t==='ablegen'){if(s.fk.length<5||!s.fk.includes(a.c)||g.ph!=='zug')return false;weglegen(g,id,a.c);return true}
  if(t==='fk')return fortschritt(g,id,a);
  if(g.ph==='zug'&&s.fk.length>4)return false}                       // erst eine Karte spielen oder ablegen
 if(t==='spiel'&&!g.sr){ // höchstens eine Entwicklungskarte pro Zug, nicht im Zug des Kaufs, auch vor dem Würfeln
  const c=a.c,i=s.dev.indexOf(c);if(g.gespielt||i<0||c==='sieg')return false;let k;
  if(c==='erfindung'){k=menge(a.k);if(!k||HW.some(r=>k[r])||!hat(g.bank,k)||summe(k)!==Math.min(2,rohImVorrat(g)))return false}
  if(c==='monopol'&&!RS.includes(a.r))return false;
  if(c==='strassen'&&!plaetze(g,id,'strasse').length&&!plaetze(g,id,'schiff').length)return false;
  s.dev.splice(i,1);g.gespielt=true;g.an=null;
  if(c==='ritter'){s.ritter++;log(g,id,'spielt einen Ritter.');pruefeArmee(g,id);g.nach=g.ph;g.nurR='';phase(g,'raeuber')}
  if(c==='strassen'){log(g,id,'spielt Straßenbau.');g.frei=2;g.nach=g.ph;phase(g,'strassen')}
  if(c==='erfindung'){gib(g,id,k);log(g,id,'spielt Erfindung und nimmt',k)}
  if(c==='monopol'){let n=0;for(const x of andere(g,id)){const m=g.sp[x].k[a.r];n+=m;beute(g,id,x,a.r,m)}log(g,id,`spielt Monopol auf ${NAME[a.r]} und bekommt ${n}.`)}
  return true}
 if(g.ph==='wurf'){if(t!=='wurf')return false;werfen(g);return true}
 if(t==='ende'){naechster(g);return true}
 if(t==='strasse'||t==='siedlung'||t==='stadt'||t==='schiff'){
  if(!hat(s.k,KOSTEN[t])||!plaetze(g,id,t).includes(o))return false;nimm(g,id,KOSTEN[t]);
  if(t==='strasse'||t==='schiff')baue(t);
  if(t==='siedlung'){g.eck[o]={id,s:1};s.sied--;log(g,id,'baut eine Siedlung.');
   const i=g.see?Math.max(...ECKE[o].f.map(f=>g.insel[f])):0;if(i>0&&!s.inseln.includes(i)){s.inseln.push(i);s.chips+=2;log(g,id,'entdeckt eine neue Insel: 2 Siegpunkte.')}}
  if(t==='stadt'){g.eck[o]={id,s:2};s.sied++;s.stadt--;log(g,id,'baut eine Stadt.')}
  if(t!=='stadt')pruefeStrasse(g);return true}
 if(t==='schiffzug'){if(!plaetze(g,id,'schiffweg').includes(a.von)||!schiffZiele(g,id,a.von).includes(o))return false;g.sch[a.von]=null;g.sch[o]=id;g.bewegt=true;log(g,id,'versetzt ein Schiff.');pruefeStrasse(g);return true}
 if(t==='karte'){if(g.sr||!g.stapel.length||!hat(s.k,KOSTEN.karte))return false;nimm(g,id,KOSTEN.karte);s.neu.push(g.stapel.pop());log(g,id,'kauft eine Entwicklungskarte.');return true}
 if(t==='bank'){const x=menge(a.gib),y=menge(a.will);if(!bankOk(g,id,x,y))return false;nimm(g,id,x);gib(g,id,y);g.stat.sp[id].b++;log(g,id,'tauscht mit der Bank und bekommt',y);return true}
 // Eine Seite darf leer bleiben: „Wer gibt mir Erz?“ Dann antworten die anderen mit einem Vorschlag statt mit Ja.
 if(t==='angebot'){const x=menge(a.gib),y=menge(a.will);if(!x||!y||!hat(s.k,x)||!g.sr&&HW.some(r=>y[r]))return false;const egal=!summe(x)!==!summe(y);if(!egal&&!tauschOk(x,y))return false;g.an={nr:++g.anr,gib:x,will:y,...(egal?{egal:1}:{}),aw:{}};return true}
 if(t==='zurueck'){if(!g.an)return false;g.an=null;return true}
 if(t==='annehmen'){const w=g.an&&a.nr===g.an.nr&&Object.hasOwn(g.an.aw,a.id)?g.an.aw[a.id]:null;if(!w||w.nein||(w.gib&&w.v!==a.v))return false;
  const x=w.gib?w.will:g.an.gib,y=w.gib||g.an.will;                   // x gibt der Spieler am Zug, y bekommt er
  if(!hat(s.k,x)||!hat(g.sp[a.id].k,y))return false;uebergib(g,id,a.id,x);uebergib(g,a.id,id,y);g.an=null;g.stat.sp[id].t++;g.stat.sp[a.id].t++;melde(g,id,'Tausch mit @:',a.id,y,x);melde(g,a.id,'Tausch mit @:',id,x,y);log(g,id,'bekommt',y,a.id);log(g,a.id,'bekommt',x);return true}
 if(!g.sr)return false;
 const zahle=w=>hat(s.k,KOSTEN[w])&&plaetze(g,id,w).includes(o)&&(nimm(g,id,KOSTEN[w]),true);
 if(t==='mauer'){if(!zahle('mauer'))return false;g.mauer[o]=true;s.mauern--;log(g,id,'baut eine Stadtmauer.');return true}
 if(t==='ritter'){if(!zahle('ritter'))return false;g.rit[o]={id,n:1,an:false,seit:-1};log(g,id,'stellt einen Ritter auf.');pruefeStrasse(g);return true}
 if(t==='aktiv'){if(!zahle('aktiv'))return false;g.rit[o].an=true;g.rit[o].seit=g.runde;log(g,id,'aktiviert einen Ritter.');return true}
 if(t==='auf'){if(!zahle('auf'))return false;g.rit[o].n++;g.rit[o].auf=g.runde;log(g,id,'wertet einen Ritter auf.');return true}
 if(t==='ausbau'){if(!BER.includes(a.b)||!ausbauOk(g,id,a.b))return false;ausbau(g,id,a.b);return true}
 if(t==='ritterzug'){const r=g.rit[a.von];if(!plaetze(g,id,'ritterzug').includes(a.von)||!ritterZiele(g,id,a.von).includes(o))return false;g.rit[a.von]=null;const x=g.rit[o];
  if(x)verdraenge(g,o);r.an=false;g.rit[o]=r;log(g,id,x?'vertreibt einen Ritter von':'versetzt einen Ritter.',null,x?.id);pruefeStrasse(g);if(x){g.nach='zug';lauf(g)}return true}
 if(t==='verjagen'){if(!plaetze(g,id,'verjagen').includes(o))return false;g.rit[o].an=false;const r=ECKE[o].f.includes(g.raeuber);g.nurR=r?(g.see&&ECKE[o].f.includes(g.pirat)?'':'r'):'p';g.nach='zug';log(g,id,r?'verjagt den Räuber.':'verjagt den Seeräuber.');phase(g,'raeuber');return true}
 if(t==='hafen'){if(!g.hafen?.includes(a.id)||!RS.includes(a.r)||!s.k[a.r])return false;const x=g.sp[a.id],l=HW.filter(r=>x.k[r]);g.hafen=g.hafen.filter(y=>y!==a.id);if(!l.length)return true;
  uebergib(g,id,a.id,{[a.r]:1});if(l.length===1){uebergib(g,a.id,id,{[l[0]]:1});log(g,id,'bekommt',{[l[0]]:1},a.id)}else{g.soll[a.id]={art:'ware',an:id};g.nach='zug';lauf(g)}return true}
 return false}

/* ---------- Automatik, wenn die Zeit abläuft oder jemand fehlt ---------- */
const pips=(g,f)=>g.zahl[f]?6-Math.abs(7-g.zahl[f]):0;
function auto(g,wer){
 nutze(g);const id=wer||dran(g),s=g.sp[id],eins=l=>l[wuerfel(l.length)];
 const zufaellig=(k,n)=>{const m=leer();for(const r of misch(K8.flatMap(r=>Array(k[r]).fill(r))).slice(0,n))m[r]++;return m};
 if(g.ph==='warten'){const f=g.soll[id];if(!f)return false;const t=f.art;
  if(t==='abwurf'||t==='geben')return tun(g,id,{t,k:zufaellig(s.k,f.n)});
  if(t==='nehmen')return tun(g,id,{t,k:zufaellig({...g.bank,p:0,t:0,m:0},f.n)});
  if(t==='ablage')return tun(g,id,{t,c:eins(s.fk)});if(t==='stapel')return tun(g,id,{t,b:eins(BER)});if(t==='ware')return tun(g,id,{t,r:eins(HW.filter(r=>s.k[r]))});
  return tun(g,id,{t,o:eins(f.l)})}
 if(g.ph==='gruenden'){if(g.letzte!==null)return tun(g,id,{t:'strasse',o:eins(plaetze(g,id,'strasse'))});
  const p=o=>ECKE[o].f.reduce((n,f)=>n+pips(g,f),0),l=plaetze(g,id,'siedlung'),m=Math.max(...l.map(p));return tun(g,id,{t:'siedlung',o:eins(l.filter(o=>p(o)===m))})}
 if(g.ph==='wurf')return tun(g,id,{t:'wurf'});
 if(g.ph==='raeuber'){const f=raeuberZiele(g),gut=f.filter(i=>g.land[i]!=='s'&&(b=>b.length&&!b.includes(id))(FELD[i].e.map(e=>g.eck[e]?.id).filter(Boolean)));return tun(g,id,{t:'raeuber',o:eins(gut.length?gut:f)})}
 if(g.ph==='opfer')return tun(g,id,{t:'opfer',id:eins(g.opf)});
 if(g.ph==='strassen'){const l=plaetze(g,id,'strasse');return l.length?tun(g,id,{t:'strasse',o:eins(l)}):tun(g,id,{t:'schiff',o:eins(plaetze(g,id,'schiff'))})}
 if(g.ph==='verrat')return tun(g,id,{t:'verratplatz',o:eins(plaetze(g,id,'verrat'))});
 if(g.ph==='spion')return tun(g,id,{t:'spion',c:eins(g.sp[g.wer].fk)});
 if(g.ph==='abgaben')return tun(g,id,{t:'abgaben',k:zufaellig(g.sp[g.wer].k,2)});
 if(g.ph==='zug'){while(g.sr&&s.fk.length>4)if(!tun(g,id,{t:'ablegen',c:eins(s.fk)}))return false;return tun(g,id,{t:'ende'})}
 return false}

return{RS,HW,K8,NAME,WARE,KOSTEN,BER,BWARE,BNAME,FNAME,BEREICH,S,get FELD(){return FELD},get ECKE(){return ECKE},get KANTE(){return KANTE},get HAFEN(){return HAFEN},nutze,
 neu,tun,auto,dran,andere,plaetze,schiffZiele,ritterZiele,raeuberZiele,ritterFrei,mehrPunkte,kartenGrund,ausbauOk,ausbauPreis,punkte,kurs,bankOk,tauschOk,opfer,laenge,pruefeStrasse,limit,pips,freiEcke,fremd,amNetz,schiffOk,strasseOk,summe,hat,leer,setZufall:f=>zufall=f};
})();
if(typeof module!=='undefined')module.exports=REGELN_SIEDLER;
