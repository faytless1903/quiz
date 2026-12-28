// Woidkönig: alle Spielregeln ohne Darstellung. tun(g,id,a) prüft jede Aktion und liefert, ob sie gegolten hat.
// Phasen: wurf, kauf, karte, aukt, zug, schuld, handel, ende
const WOID=(()=>{
 const F=FELDER,GRUPPEN=['br','hb','ro','or','rt','ge','gr','db'],HAEUSER=32,HOTELS=12,LOS=200,KAUTION=50;
 const inG={};F.forEach((f,i)=>{if(f.p&&f.a!=='s')(inG[f.a]??=[]).push(i)});
 const misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const strasse=i=>GRUPPEN.includes(F[i].a),kaufbar=i=>!!inG[F[i].a];
 const hat=(g,id,i)=>g.feld[i]?.o===id,besitz=(g,id)=>Object.keys(g.feld).map(Number).filter(i=>g.feld[i].o===id);
 const voll=(g,id,a)=>inG[a].every(i=>hat(g,id,i)),bebaut=(g,a)=>inG[a].some(i=>g.feld[i]?.h);
 const lebt=g=>g.reihe.filter(id=>!g.sp[id].tot),jetzt=g=>g.reihe[g.i];
 const lager=g=>{let h=HAEUSER,t=HOTELS;for(const f of Object.values(g.feld))f.h===5?t--:h-=f.h;return{h,t}};
 const vermoegen=(g,id)=>besitz(g,id).reduce((s,i)=>s+(g.feld[i].hyp?F[i].p/2:F[i].p)+(g.feld[i].h||0)*(F[i].h||0),Math.max(0,g.sp[id].geld));
 // Was man höchstens zu Geld machen kann
 const fluessig=(g,id)=>besitz(g,id).reduce((s,i)=>s+(g.feld[i].hyp?0:F[i].p/2)+(g.feld[i].h||0)*(F[i].h||0)/2,g.sp[id].geld);
 function miete(g,i,augen){const f=g.feld[i],x=F[i];if(!f||f.hyp)return 0;const n=inG[x.a].filter(k=>hat(g,f.o,k)).length;
  return x.a==='b'?25*2**(n-1):x.a==='w'?augen*(n===2?10:4):f.h?x.m[f.h]:x.m[0]*(voll(g,f.o,x.a)?2:1)}
 const log=(g,id,t,wen)=>{g.log.push({id,t,...(wen?{wen}:{}),z:g.zug});if(g.log.length>40)g.log.shift()};
 const eu=n=>n.toLocaleString('de-DE')+' €';
 const setz=(g,ph)=>{g.ph=ph;g.nr++};
 function neu(ids,o={}){
  const g={ph:'wurf',nr:1,zug:1,runde:1,reihe:misch(ids),i:0,sp:{},feld:{},st:{e:misch(KARTEN.e.keys()),g:misch(KARTEN.g.keys())},w:null,pasch:0,noch:0,folge:'zug',schuld:[],auks:[],auk:null,handel:null,karte:null,nachher:0,angebote:0,topf:0,jackpot:!!o.jackpot,log:[],an:null,rang:[],sieger:null,zahl:{nr:0,l:[]},stat:{ein:{},max:null,v:[]}};
  for(const id of ids)g.sp[id]={geld:1500,pos:0,knast:0,frei:[],aus:0,tot:0};
  log(g,jetzt(g),'fängt an');return g;
 }
 /* ---------- Bewegung ---------- */
 const an=(g,id,weg,x={})=>{g.an={nr:(g.an?.nr||0)+1,id,weg,...x}};
 function gehe(g,id,weg,x){const s=g.sp[id];s.pos=weg.at(-1);an(g,id,weg,x);if(!x?.rueck&&weg.includes(0)){s.geld+=LOS;g.an.los=1;log(g,id,`kommt über Los und bekommt ${eu(LOS)}`)}}
 const vor=(p,n)=>Array.from({length:n},(_,k)=>(p+k+1)%40);
 function knast(g,id,weg=[],x={}){const s=g.sp[id];s.pos=10;s.knast=1;g.noch=0;g.folge='zug';an(g,id,weg,{...x,sprung:1});log(g,id,'muss ins Gefängnis')}
 // Schulden: {id, b, an}. an ohne Wert ist die Bank
 const zahle=(g,id,b,wen,topf,f)=>{if(b>0)g.schuld.push({id,b,an:wen||null,...(topf?{topf:1}:{}),...(f!=null?{f}:{})})};
 // Für den Rückblick am Ende: Vermögen je Runde, bei langen Partien nur jede zweite
 function merke(g){const v=g.stat.v;v.push([g.runde,...g.reihe.map(p=>g.sp[p].tot?0:vermoegen(g,p))]);if(v.length>60)g.stat.v=v.filter((_,i)=>i%2===0)}
 function lande(g,id,augen){
  const s=g.sp[id],i=s.pos,x=F[i],f=g.feld[i];g.folge='zug';
  if(kaufbar(i)){if(!f)g.folge='kauf';else if(f.o!==id){const m=miete(g,i,augen);if(m){log(g,id,`zahlt ${eu(m)} Miete für ${x.n} an`,f.o);zahle(g,id,m,f.o,0,i)}else log(g,id,`ist auf ${x.n}. Dort gibt es wegen der Hypothek keine Miete`)}else log(g,id,`ist zu Hause auf ${x.n}`)}
  else if(x.a==='e'||x.a==='g'){const n=g.st[x.a].shift();g.karte={s:x.a,n};if(!KARTEN[x.a][n].frei)g.st[x.a].push(n);g.folge='karte'}
  else if(x.a==='s'){log(g,id,`zahlt ${eu(x.p)} ${x.n}`);zahle(g,id,x.p,null,1)}
  else if(i===30){const v=g.an;knast(g,id,v.weg,{w:v.w,los:v.los})}
  else if(i===20){if(g.topf){log(g,id,`bekommt ${eu(g.topf)} aus dem Topf bei Frei Parken`);s.geld+=g.topf;g.topf=0}else log(g,id,'macht Pause auf Frei Parken')}
  else if(i===10)log(g,id,'ist nur zu Besuch im Gefängnis');
 }
 // Rechnet offene Zahlungen ab und geht dann in die nächste Phase
 function weiter(g){
  if(g.ph==='ende')return;
  while(g.schuld.length){const d=g.schuld[0],s=g.sp[d.id];if(s.tot){g.schuld.shift();continue}
   if(s.geld<d.b){if(g.ph!=='schuld'||g.wer!==d.id){g.wer=d.id;setz(g,'schuld')}return}
   s.geld-=d.b;if(d.an&&!g.sp[d.an].tot){g.sp[d.an].geld+=d.b;g.zahl.nr++;g.zahl.l=[...g.zahl.l,{nr:g.zahl.nr,von:d.id,an:d.an,b:d.b}].slice(-6);if(d.f!=null){const t=g.stat;t.ein[d.f]=(t.ein[d.f]||0)+d.b;if(d.b>(t.max?.b||0))t.max={b:d.b,f:d.f,von:d.id,an:d.an,h:g.feld[d.f]?.h||0}}}else if(d.topf&&g.jackpot)g.topf+=d.b;g.schuld.shift()}
  g.wer=null;
  if(g.auks.length)return auktion(g,g.auks.shift());
  const id=jetzt(g);
  if(g.sp[id].tot)return naechster(g);
  if(g.nachher){const n=g.nachher;g.nachher=0;g.sp[id].knast=0;gehe(g,id,vor(g.sp[id].pos,n),{w:g.w});lande(g,id,n);return weiter(g)}
  const f=g.folge;g.folge='zug';setz(g,f==='zug'&&g.noch?'wurf':f);
 }
 function naechster(g){
  g.noch=g.pasch=g.angebote=0;g.karte=null;g.folge='zug';
  for(let k=0;k<20;k++){g.i=(g.i+1)%g.reihe.length;if(!g.i){merke(g);g.runde++;if(g.letzte)return ende(g)}
   const s=g.sp[jetzt(g)];if(s.tot)continue;if(s.aus){s.aus--;log(g,jetzt(g),'setzt aus');continue}break}
  g.zug++;setz(g,'wurf');
 }
 function ende(g){merke(g);const l=lebt(g).sort((a,b)=>vermoegen(g,b)-vermoegen(g,a));g.sieger=l[0];g.schuld=[];g.auks=[];g.auk=g.handel=g.karte=null;log(g,l[0],'ist Woidkönig');setz(g,'ende')}
 function wuerfeln(g,id,w){
  const s=g.sp[id],[a,b]=w||[1+Math.random()*6|0,1+Math.random()*6|0],n=a+b;g.w=[a,b];
  if(s.knast){
   g.noch=0;
   if(a===b){s.knast=0;log(g,id,`würfelt Pasch und ist frei`);gehe(g,id,vor(10,n),{w:g.w});lande(g,id,n)}
   else if(s.knast>=3){log(g,id,`zahlt nach drei Versuchen ${eu(KAUTION)} und zieht ${n}`);an(g,id,[],{w:g.w});zahle(g,id,KAUTION,null,1);g.nachher=n;
    if(s.geld>=KAUTION){g.schuld.pop();s.geld-=KAUTION;if(g.jackpot)g.topf+=KAUTION;g.nachher=0;s.knast=0;gehe(g,id,vor(10,n),{w:g.w});lande(g,id,n)}}
   else{s.knast++;an(g,id,[],{w:g.w});log(g,id,`würfelt ${a} und ${b}, kein Pasch`);g.folge='zug'}
   return weiter(g)}
  g.noch=a===b?1:0;if(a===b&&++g.pasch===3){log(g,id,'würfelt zum dritten Mal Pasch');g.folge='zug';knast(g,id,[],{w:g.w});return weiter(g)}
  log(g,id,`würfelt ${a} und ${b}`);gehe(g,id,vor(s.pos,n),{w:g.w});lande(g,id,n);weiter(g);
 }
 function karteOk(g,id){
  const k=KARTEN[g.karte.s][g.karte.n],s=g.sp[id],d=g.karte;g.karte=null;g.folge='zug';
  if(k.geld>0){s.geld+=k.geld;log(g,id,`bekommt ${eu(k.geld)}`)}else if(k.geld<0){log(g,id,`zahlt ${eu(-k.geld)}`);zahle(g,id,-k.geld,null,1)}
  else if(k.frei){s.frei.push(d.s);log(g,id,'bekommt eine Gefängnis-Freikarte')}
  else if(k.aus){s.aus++;g.noch=0;log(g,id,'muss den nächsten Zug aussetzen')}
  else if(k.alle){log(g,id,`bekommt von jedem ${eu(k.alle)}`);for(const p of lebt(g))if(p!==id)zahle(g,p,k.alle,id)}
  else if(k.knast)knast(g,id);
  else if(k.zurueck){const w=Array.from({length:k.zurueck},(_,q)=>(s.pos-q-1+40)%40);gehe(g,id,w,{rueck:1});lande(g,id,0)}
  else if(k.zu!=null){gehe(g,id,vor(s.pos,(k.zu-s.pos+40)%40||40));lande(g,id,0)}
  weiter(g);
 }
 /* ---------- Versteigerung ---------- */
 function auktion(g,f){g.auk={f,geb:0,wer:null,raus:lebt(g).filter(p=>g.sp[p].geld<1)};setz(g,'aukt');aukPruef(g)}
 const bieter=g=>lebt(g).filter(p=>p!==g.auk.wer&&!g.auk.raus.includes(p));
 function aukPruef(g){
  const a=g.auk;for(const p of bieter(g))if(g.sp[p].geld<=a.geb)a.raus.push(p);if(bieter(g).length)return;
  if(a.wer){g.sp[a.wer].geld-=a.geb;g.feld[a.f]={o:a.wer,h:0,hyp:a.hyp?1:0};log(g,a.wer,`ersteigert ${F[a.f].n} für ${eu(a.geb)}`)}else log(g,null,`${F[a.f].n} will niemand haben`);
  g.auk=null;weiter(g)}
 /* ---------- Bauen und Hypotheken ---------- */
 const inGruppe=(g,i)=>inG[F[i].a].map(k=>g.feld[k]?.h||0);
 function bauGrund(g,id,i){const f=g.feld[i];if(!hat(g,id,i)||!strasse(i))return 'nicht deins';const a=F[i].a;if(!voll(g,id,a))return 'Dir fehlt noch ein Feld dieser Farbe.';if(inG[a].some(k=>g.feld[k].hyp))return 'Löse zuerst die Hypotheken dieser Farbe aus.';if(f.h>=5)return 'Hier steht schon ein Hotel.';if(f.h>Math.min(...inGruppe(g,i)))return 'Baue gleichmäßig: Zuerst sind die anderen Felder dran.';
  if(g.sp[id].geld<F[i].h)return 'Dir fehlt das Geld.';const l=lager(g);if(f.h===4?!l.t:!l.h)return f.h===4?'Es gibt keine Hotels mehr.':'Es gibt keine Häuser mehr.';return ''}
 const verkaufbar=(g,id,i)=>hat(g,id,i)&&g.feld[i].h>0&&g.feld[i].h===Math.max(...inGruppe(g,i));
 const belastbar=(g,id,i)=>hat(g,id,i)&&!g.feld[i].hyp&&!bebaut(g,F[i].a);
 const abloese=i=>Math.ceil(F[i].p*.55);
 function verkaufe(g,id,i){const f=g.feld[i];let n=1;if(f.h===5){const k=Math.min(4,lager(g).h);n=5-k}f.h-=n;g.sp[id].geld+=n*F[i].h/2;log(g,id,`verkauft ${n>1?n+' Häuser':'ein Haus'} auf ${F[i].n}`)}
 /* ---------- Handel ---------- */
 // gib und nimm: {geld, f:[Felder], k: Freikarten} aus Sicht des Anbietenden
 const seite=x=>({geld:Math.max(0,Math.floor(+x?.geld||0)),f:[...new Set((x?.f||[]).map(Number))].filter(i=>F[i]),k:Math.max(0,x?.k|0)});
 const gebuehr=(g,l)=>l.reduce((s,i)=>s+(g.feld[i]?.hyp?Math.ceil(F[i].p*.05):0),0);
 function handelOk(g,h){const{von,an,gib,nimm}=h,a=g.sp[von],b=g.sp[an];if(!a||!b||von===an||a.tot||b.tot)return false;
  const gut=(id,x)=>x.f.every(i=>hat(g,id,i)&&!bebaut(g,F[i].a))&&g.sp[id].frei.length>=x.k&&g.sp[id].geld>=x.geld;
  if(!gut(von,gib)||!gut(an,nimm))return false;if(!gib.f.length&&!nimm.f.length&&!gib.k&&!nimm.k)return false;
  return a.geld-gib.geld+nimm.geld>=gebuehr(g,nimm.f)&&b.geld-nimm.geld+gib.geld>=gebuehr(g,gib.f)}
 function tausche(g){const{von,an,gib,nimm}=g.handel,a=g.sp[von],b=g.sp[an];a.geld+=nimm.geld-gib.geld-gebuehr(g,nimm.f);b.geld+=gib.geld-nimm.geld-gebuehr(g,gib.f);
  for(const i of gib.f)g.feld[i].o=an;for(const i of nimm.f)g.feld[i].o=von;b.frei.push(...a.frei.splice(0,gib.k));a.frei.push(...b.frei.splice(0,nimm.k));log(g,von,'handelt mit',an)}
 /* ---------- Bankrott ---------- */
 function pleite(g,id){
  const s=g.sp[id],d=g.schuld.find(x=>x.id===id),wen=d?.an&&!g.sp[d.an].tot?d.an:null,l=besitz(g,id);
  for(const i of l){s.geld+=g.feld[i].h*(F[i].h||0)/2;g.feld[i].h=0}
  if(wen){g.sp[wen].geld+=s.geld;for(const i of l)g.feld[i].o=wen;g.sp[wen].frei.push(...s.frei)}else{for(const i of l){delete g.feld[i];g.auks.push(i)}for(const k of s.frei)g.st[k].push(KARTEN[k].findIndex(x=>x.frei))}
  Object.assign(s,{geld:0,frei:[],tot:1,knast:0});g.rang.push(id);g.schuld=g.schuld.filter(x=>x.id!==id);if(jetzt(g)===id){g.nachher=0;g.karte=null;g.noch=0}log(g,id,wen?'ist pleite. Alles geht an':'ist pleite',wen);
  if(lebt(g).length<2)return ende(g);g.ph='zug';weiter(g)}
 /* ---------- Aktionen ---------- */
 const dran=g=>g.ph==='schuld'?g.wer:g.ph==='handel'?g.handel.an:g.ph==='aukt'||g.ph==='ende'?null:jetzt(g);
 const VERWALTEN=['wurf','zug','kauf','schuld'];
 function tun(g,id,a){g.zahl??={nr:0,l:[]};g.stat??={ein:{},max:null,v:[]};
  const s=g.sp[id];if(!s||s.tot||g.ph==='ende')return false;const i=+a.i,du=dran(g)===id;
  if(g.ph==='aukt'){const k=g.auk;if(k.raus.includes(id)||k.wer===id)return false;
   if(a.t==='passe'){k.raus.push(id);aukPruef(g);return true}
   if(a.t==='biete'){const b=Math.floor(+a.b);if(!(b>k.geb)||b>s.geld)return false;k.geb=b;k.wer=id;aukPruef(g);return true}return false}
  if(!du)return false;
  if(g.ph==='handel'){const h=g.handel;
   if(a.t==='nein'){log(g,id,'lehnt das Angebot ab');g.handel=null;setz(g,g.zur);return true}
   if(a.t==='ja'){if(handelOk(g,h))tausche(g);g.handel=null;setz(g,g.zur);return true}
   if(a.t==='gegen'&&!h.gegen){const n={von:id,an:h.von,gib:seite(a.gib),nimm:seite(a.nimm),gegen:1};if(!handelOk(g,n))return false;g.handel=n;log(g,id,'macht ein Gegenangebot');setz(g,'handel');return true}
   return false}
  if(VERWALTEN.includes(g.ph)){
   if(a.t==='bauen'&&['wurf','zug'].includes(g.ph)){if(bauGrund(g,id,i))return false;s.geld-=F[i].h;g.feld[i].h++;log(g,id,`baut ${g.feld[i].h===5?'ein Hotel':'ein Haus'} auf ${F[i].n}`);return true}
   if(a.t==='verkaufe'){if(!verkaufbar(g,id,i))return false;verkaufe(g,id,i);return true}
   if(a.t==='hyp'){if(!belastbar(g,id,i))return false;g.feld[i].hyp=1;s.geld+=F[i].p/2;log(g,id,`nimmt eine Hypothek auf ${F[i].n} auf`);return true}
   if(a.t==='ausl'){if(!hat(g,id,i)||!g.feld[i].hyp||s.geld<abloese(i)||g.ph==='schuld')return false;g.feld[i].hyp=0;s.geld-=abloese(i);log(g,id,`löst ${F[i].n} aus`);return true}
   if(a.t==='handel'){const h={von:id,an:a.an,gib:seite(a.gib),nimm:seite(a.nimm)};if(g.angebote>=5||!handelOk(g,h))return false;g.angebote++;g.handel=h;g.zur=g.ph;log(g,id,'macht ein Angebot an',a.an);setz(g,'handel');return true}}
  switch(g.ph+a.t){
   case 'wurfwurf':wuerfeln(g,id);return true;
   case 'wurfkaution':if(!s.knast||s.geld<KAUTION)return false;s.geld-=KAUTION;if(g.jackpot)g.topf+=KAUTION;s.knast=0;log(g,id,`zahlt ${eu(KAUTION)} und ist frei`);setz(g,'wurf');return true;
   case 'wurffrei':{if(!s.knast||!s.frei.length)return false;const k=s.frei.pop();g.st[k].push(KARTEN[k].findIndex(x=>x.frei));s.knast=0;log(g,id,'kommt mit der Freikarte frei');setz(g,'wurf');return true}
   case 'kaufja':if(s.geld<F[s.pos].p)return false;s.geld-=F[s.pos].p;g.feld[s.pos]={o:id,h:0,hyp:0};log(g,id,`kauft ${F[s.pos].n} für ${eu(F[s.pos].p)}`);g.folge='zug';weiter(g);return true;
   case 'kaufnein':g.auks.push(s.pos);g.folge='zug';weiter(g);return true;
   case 'karteok':karteOk(g,id);return true;
   case 'zugfertig':naechster(g);return true;
   case 'schuldzahle':if(s.geld<g.schuld[0].b)return false;weiter(g);return true;
   case 'schuldpleite':if(fluessig(g,id)>=g.schuld[0].b)return false;pleite(g,id);return true}
  return false;
 }
 // Geld auftreiben: erst einzelne Felder belasten, dann Häuser verkaufen, zuletzt Farbgruppen belasten
 function treib(g,id){
  const l=besitz(g,id),wert=i=>F[i].p+(voll(g,id,F[i].a)?1000:0),h=l.filter(i=>belastbar(g,id,i)).sort((a,b)=>wert(a)-wert(b)),v=l.filter(i=>verkaufbar(g,id,i)).sort((a,b)=>F[a].p-F[b].p);
  const i=h.find(i=>wert(i)<1000)??v[0]??h[0];if(i==null)return false;return tun(g,id,{t:v.includes(i)?'verkaufe':'hyp',i})}
 // Ein sicherer Schritt für jemanden, der fehlt oder zu lange braucht
 function auto(g){
  const id=dran(g);
  if(g.ph==='aukt'){for(const p of bieter(g))if(g.ph==='aukt')tun(g,p,{t:'passe'});return}
  if(g.ph==='schuld'){let n=0;while(g.sp[id].geld<g.schuld[0].b&&n++<99&&treib(g,id));if(!tun(g,id,{t:'zahle'}))pleite(g,id);return}
  const t={wurf:'wurf',kauf:'nein',karte:'ok',zug:'fertig',handel:'nein'}[g.ph];if(t)tun(g,id,{t})}
 return{F,GRUPPEN,inG,LOS,KAUTION,neu,tun,auto,treib,dran,jetzt,lebt,bieter,besitz,hat,voll,bebaut,strasse,kaufbar,lager,vermoegen,fluessig,miete,bauGrund,verkaufbar,belastbar,abloese,handelOk,gebuehr,pleite,ende,wuerfeln}})();
