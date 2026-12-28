// Scribble: Einer zeichnet ein Wort, alle anderen raten gleichzeitig. Die Striche laufen getrennt vom Spielstand (Nachricht „mal“).
const FARBEN=['#0c2459','#ffffff','#8a93a8','#ff5a4a','#ff9d2e','#ffd23f','#7be08a','#2f9e6e','#5bc0ff','#2f6bff','#9b7ff0','#f59ad0','#ffcfa8','#6b4a35'],
 FNAME=['Schwarz','Weiß','Grau','Rot','Orange','Gelb','Hellgrün','Grün','Hellblau','Blau','Lila','Rosa','Hautfarbe','Braun'],DICK=[6,14,28,54],BR=1200,HO=750,PKTMAX=30000;
let zeigWort=false; // lokal: Der Zeichner schaut sein Wort noch einmal an
const da=id=>{const p=P(id);return !!p&&p.on&&!p.weg};
/* ---------- Zeichnen ---------- */
// bild: Reihenfolge der Striche {a:'l',f:Farbe,b:Dicke,p:[x,y,…]} und Füllungen {a:'f',f,x,y}. nr zählt die gesendeten Pakete.
let bild={zug:0,nr:0,ops:[]},aus=[],strich=null,gemalt=null,gefragt=0,geantwortet=0,letztSend=0,schlange=[],lauft=false;
const W={farbe:0,dick:1,art:'stift'};
const darf=()=>S?.phase==='play'&&S.g?.ph==='mal'&&S.g.dran===me&&bild.zug===S.g.zug;
const werkzeug=()=>`<div class="wz"><div class="fa">${FARBEN.map((c,i)=>`<button data-farbe="${i}" style="background:${c}" aria-label="${FNAME[i]}" aria-pressed="${W.farbe===i&&W.art!=='weg'}"></button>`).join('')}</div><div class="fa">${DICK.map((d,i)=>`<button class="di" data-dick="${i}" aria-label="Stiftdicke ${i+1}" aria-pressed="${W.dick===i}"><i style="width:${8+i*6}px;height:${8+i*6}px"></i></button>`).join('')}</div><div class="fa">${[['stift','Stift'],['fuell','Füllen'],['weg','Radierer']].map(([k,t])=>`<button class="tx" data-art="${k}" aria-pressed="${W.art===k}">${t}</button>`).join('')}<button class="tx" data-tu="u">Rückgängig</button><button class="tx" data-tu="c">Alles löschen</button></div></div>`;
const ctx=()=>$('blatt')?.getContext('2d',{willReadFrequently:true});
const weiss=c=>{c.fillStyle='#fff';c.fillRect(0,0,BR,HO)};
// Zeichnet einen Strich ab Punkt von bis Punkt bis (Nummern der Punkte)
function linie(c,o,von,bis){const p=o.p;c.strokeStyle=FARBEN[o.f]||FARBEN[0];c.lineWidth=DICK[o.b]||DICK[1];c.lineCap=c.lineJoin='round';c.beginPath();const s=Math.max(0,von-1);c.moveTo(p[2*s],p[2*s+1]);if(bis-s<2)c.lineTo(p[2*s]+.01,p[2*s+1]);for(let i=s+1;i<bis;i++)c.lineTo(p[2*i],p[2*i+1]);c.stroke()}
function fuelle(c,o){
 const im=c.getImageData(0,0,BR,HO),d=im.data,x0=o.x|0,y0=o.y|0;if(x0<0||y0<0||x0>=BR||y0>=HO)return;
 const k=(y0*BR+x0)*4,r=d[k],g=d[k+1],b=d[k+2],h=FARBEN[o.f]||FARBEN[0],R=parseInt(h.slice(1,3),16),Gr=parseInt(h.slice(3,5),16),B=parseInt(h.slice(5),16);
 if(r===R&&g===Gr&&b===B)return;const neu=new Uint8Array(BR*HO),pass=i=>!neu[i]&&Math.abs(d[i*4]-r)+Math.abs(d[i*4+1]-g)+Math.abs(d[i*4+2]-b)<90,st=[y0*BR+x0];
 while(st.length){let i=st.pop();if(!pass(i))continue;const z=(i/BR|0)*BR;let l=i,m=i;while(l>z&&pass(l-1))l--;while(m<z+BR-1&&pass(m+1))m++;
  for(const v of [-BR,BR]){let an=false;for(let j=l;j<=m;j++){const q=j+v;if(q<0||q>=BR*HO)break;if(pass(q)){if(!an){st.push(q);an=true}}else an=false}}
  for(let j=l;j<=m;j++)neu[j]=1}
 // Einen Bildpunkt über den Rand hinaus, damit kein heller Saum bleibt
 for(let i=0;i<neu.length;i++)if(neu[i]===1||(neu[i-1]===1&&i%BR)||(neu[i+1]===1&&(i+1)%BR)||neu[i-BR]===1||neu[i+BR]===1){d[i*4]=R;d[i*4+1]=Gr;d[i*4+2]=B}
 c.putImageData(im,0,0)}
const einzeln=(c,o)=>o.a==='f'?fuelle(c,o):linie(c,o,0,o.p.length/2);
function allesNeu(){schlange=[];const c=ctx();if(!c)return;weiss(c);for(const o of bild.ops)einzeln(c,o)}
function neuesBild(zug){bild={zug,nr:0,ops:[]};aus=[];strich=null;schlange=[]}
function merken(){try{sessionStorage.setItem('scrib-bild',JSON.stringify({code,bild}))}catch{}}
// Nach jedem Neuzeichnen der Seite: neue Runde? neues Blatt?
function bildPruefen(){
 const g=S.g;if(g.zug>bild.zug){neuesBild(g.zug);gemalt=null;
  if(g.dran===me){try{const s=JSON.parse(sessionStorage.getItem('scrib-bild'));if(s?.code===code&&s.bild.zug===g.zug)bild=s.bild}catch{}}else if(g.ph!=='wahl'&&S.left<S.cfg.t*1000-2500)frag()}
 const b=$('blatt');if(b&&b!==gemalt){gemalt=b;allesNeu()}
}
// Eine Änderung anwenden: n = neuer Strich, p = weitere Punkte, u = zurück, c = alles weg
function anwenden([k,v],sofort){
 const o=bild.ops;
 if(k==='n'&&v&&(v.a==='f'||Array.isArray(v.p))){o.push(v);sofort?ctx()&&einzeln(ctx(),v):schlange.push({o:v,i:0})}
 else if(k==='p'&&Array.isArray(v)){const l=o[o.length-1];if(l?.p){const n=l.p.length/2;l.p.push(...v);if(sofort)ctx()&&linie(ctx(),l,n,l.p.length/2);else if(!schlange.some(s=>s.o===l))schlange.push({o:l,i:n})}}
 else if(k==='u'){o.pop();allesNeu()}else if(k==='c'){o.length=0;allesNeu()}
 if(!sofort&&schlange.length&&!lauft){lauft=true;requestAnimationFrame(nachmalen)}
}
// Beim Zuschauen: neue Punkte gleichmäßig nachzeichnen statt in Sprüngen
const takt2=()=>150+20*(S?.pl.length||4);
function nachmalen(){
 const c=ctx();if(!c||!schlange.length){lauft=false;return}
 const offenePkt=schlange.reduce((a,s)=>a+(s.o.p?s.o.p.length/2-s.i:1),0);let n=offenePkt>800?offenePkt:Math.max(1,Math.ceil(offenePkt/(takt2()/20)));
 while(n>0&&schlange.length){const s=schlange[0];if(!s.o.p){fuelle(c,s.o);schlange.shift();n--;continue}const ende=s.o.p.length/2,b=Math.min(ende,s.i+n);linie(c,s.o,s.i,b);n-=b-s.i;s.i=b;if(b>=ende)schlange.shift()}
 requestAnimationFrame(nachmalen)}
function tun(x){anwenden(x,true);const l=aus[aus.length-1];if(x[0]==='p'&&l?.[0]==='p')l[1].push(...x[1]);else aus.push(x[0]==='n'?['n',{...x[1],...(x[1].p?{p:[...x[1].p]}:{})}]:x[0]==='p'?['p',[...x[1]]]:x)}
const sag=m=>{net?.send({t:'mal',von:me,zug:bild.zug,...m});letztSend=Date.now()};
// Pakete bündeln. Kommt eine Weile nichts Neues, meldet ein leeres Paket den Stand, damit Verlorenes auffällt.
(function senden(){if(S?.g?.dran===me&&bild.zug===S.g.zug&&S.g.ph!=='wahl'){if(aus.length){const d=aus;aus=[];bild.nr++;sag({nr:bild.nr,d});merken()}else if(Date.now()-letztSend>4000&&bild.nr)sag({nr:bild.nr,d:[]})}setTimeout(senden,takt2())})();
function frag(){if(Date.now()-gefragt<1500)return;gefragt=Date.now();net?.send({t:'mal',von:me,zug:bild.zug,bitte:1})}
function empfang(m){
 if(m.von===me)return;
 if(m.bitte){if(S?.g?.dran===me&&m.zug===bild.zug&&bild.nr&&Date.now()-geantwortet>700){geantwortet=Date.now();if(aus.length){aus=[];bild.nr++}sag({nr:bild.nr,voll:1,d:bild.ops})}return}
 if(!(m.zug>=bild.zug)||!Array.isArray(m.d)||S?.g?.dran===me&&S.g.zug===m.zug)return;
 if(S?.g?.zug===m.zug&&m.von!==S.g.dran)return;
 if(m.zug>bild.zug){neuesBild(m.zug);allesNeu()}
 if(m.voll){if(m.nr>=bild.nr&&(m.nr>bild.nr||!bild.ops.length)){bild.ops=m.d;bild.nr=m.nr;allesNeu()}}
 else if(m.nr===bild.nr+1){bild.nr=m.nr;m.d.forEach(x=>anwenden(x,false))}
 else if(m.nr>bild.nr)frag();
}
// Maus, Stift oder Finger
const ort=ev=>{const r=$('blatt').getBoundingClientRect();return[Math.round((ev.clientX-r.left)/r.width*BR),Math.round((ev.clientY-r.top)/r.height*HO)]};
addEventListener('pointerdown',ev=>{
 if(ev.target.id!=='blatt'||!darf()||strich!==null||ev.button>0)return;ev.preventDefault();document.activeElement?.blur?.();
 const[x,y]=ort(ev);if(W.art==='fuell')return tun(['n',{a:'f',f:W.farbe,x,y}]);
 if(bild.ops.reduce((a,o)=>a+(o.p?.length||0),0)>PKTMAX*2)return;
 strich=ev.pointerId;try{ev.target.setPointerCapture(strich)}catch{}tun(['n',{a:'l',f:W.art==='weg'?1:W.farbe,b:W.art==='weg'?Math.min(3,W.dick+1):W.dick,p:[x,y]}])});
addEventListener('pointermove',ev=>{
 if(ev.pointerId!==strich)return;if(!darf()){strich=null;return}
 for(const v of ev.getCoalescedEvents?.().length?ev.getCoalescedEvents():[ev]){const[x,y]=ort(v),l=bild.ops[bild.ops.length-1]?.p;if(l&&Math.hypot(x-l[l.length-2],y-l[l.length-1])>=4)tun(['p',[x,y]])}});
for(const t of ['pointerup','pointercancel'])addEventListener(t,ev=>{if(ev.pointerId===strich)strich=null});

/* ---------- Galerie ---------- */
// Jeder Browser merkt sich von jeder Zeichnung ein kleines Bild. Über die Leitung gehen am Ende nur Nummer, Zeichner und Wort.
const GAL_MAX=12;let gal={k:'',b:{}},galZug=0;
const galK=()=>code+'-'+S.rd;
function galLaden(){if(gal.k===galK())return;gal={k:galK(),b:{}};try{const s=JSON.parse(sessionStorage.getItem('scrib-gal'));if(s?.k===gal.k)gal=s}catch{}}
function galMerken(zug){
 if(bild.zug!==zug||!bild.ops.length||S?.phase!=='play')return;galLaden();allesNeu();const b=$('blatt');if(!b)return;
 const c=document.createElement('canvas');c.width=600;c.height=375;c.getContext('2d').drawImage(b,0,0,600,375);gal.b[zug]=c.toDataURL('image/jpeg',.82);try{sessionStorage.setItem('scrib-gal',JSON.stringify(gal))}catch{}
}

/* ---------- Spielablauf ---------- */
// Muss am Ende stehen: Lädt der Admin neu, zeichnet starte() sofort.
starte({
 key:'scrib',titel:'Scribble',min:2,gut:3,wenig:'Zu zweit geht es, ab 3 Spielern macht es mehr Spaß.',
 opts:[{k:'n',t:'Runden',a:[[1,'1'],[2,'2'],[3,'3'],[5,'5']],d:2},{k:'t',t:'Zeit zum Zeichnen',a:[[60,'60 s'],[80,'80 s'],[120,'120 s']],d:80},{k:'s',t:'Wörter',a:[[1,'leicht'],[0,'gemischt'],[2,'schwer']],d:0},{k:'h',t:'Buchstaben aufdecken',a:[[0,'nein'],[1,'ja']],d:1}],
 lokal:g=>g.ph==='wahl'?[g.dran,1]:g.ph==='mal'?[g.dran]:null,lokalBuzz(id){if(H.g?.ph==='mal')lokalFuer(id,{t:H.g.wort})},
 lokalText:'Einer sucht sich heimlich ein Wort aus und zeichnet. Die anderen raten laut. Wer es hat, dessen Namen tippt ihr an.',
 neu(){H.g={rd:0,total:H.cfg.n,todo:[],gal:[]};this.naechster()},
 naechster(){
  const g=H.g;if(H.pl.filter(p=>da(p.id)).length<2)return this.galerie();
  do{if(!g.todo.length){if(g.rd>=g.total)return this.galerie();g.rd++;g.todo=mix(H.pl.filter(p=>da(p.id)&&!p.bot)).map(p=>p.id)}g.dran=g.todo.shift()}while(!da(g.dran));
  g.zug=Date.now();g.tipps=[];g.ok={};g.auf=[];g.wort='';const s=H.cfg.s,z=(k,n)=>ziehe(LISTE[k],x=>x,n);
  g.worte=s===1?z('leicht',3):s===2?z('schwer',3):[...z('leicht',1),...z('mittel',1),...z('schwer',1)];rein();phase('wahl',20);
 },
 los(i){const g=H.g;g.wort=g.worte[i]||g.worte[0];phase('mal',H.cfg.t);g.t0=Date.now()},
 zeig(){const g=H.g;if(bild.zug===g.zug&&bild.ops.length)g.gal.push({z:g.zug,dran:g.dran,w:g.wort,q:Object.keys(g.ok).length});const n=Math.max(1,H.pl.filter(p=>p.in&&p.id!==g.dran&&(p.on||g.ok[p.id])).length);punkte(P(g.dran),Math.round(Object.values(g.ok).reduce((a,b)=>a+b,0)/n));phase('zeig',8)},
 // Nach der letzten Zeichnung: alle Bilder noch einmal, jeder gibt eine Stimme. Bei vielen Bildern bleiben die am besten erratenen, jeder Zeichner ist dabei.
 galerie(){
  const g=H.g;if(g.gal.length<2)return schluss();
  if(g.gal.length>GAL_MAX){const l=[...g.gal].sort((a,b)=>b.q-a.q),erst=new Set(),w=[];for(const x of l)if(!erst.has(x.dran)){erst.add(x.dran);w.push(x)}for(const x of l)if(w.length<GAL_MAX&&!w.includes(x))w.push(x);g.gal=g.gal.filter(x=>w.includes(x))}
  g.dran=null;g.tipps=[];g.st={};H.pl.forEach(p=>p.plus=0);phase('galerie',LOKAL?0:60)},
 sieger(){
  const g=H.g,n={};for(const z of Object.values(g.st))n[z]=(n[z]||0)+1;const m=Math.max(0,...Object.values(n));g.best=m?g.gal.filter(x=>n[x.z]===m).map(x=>x.z):[];
  for(const id of new Set(g.gal.filter(x=>g.best.includes(x.z)).map(x=>x.dran)))punkte(P(id),50);phase('sieger',12)},
 act(p,a){
  const g=H.g;if(g.ph==='galerie'){const x=g.gal.find(x=>x.z===a.best);if(x&&x.dran!==p.id&&!p.bot)g.st[p.id]=x.z;return}
  if(g.ph==='wahl'){if(p.id===g.dran&&g.worte[a.w])this.los(a.w);return}
  if(g.ph!=='mal'||p.id===g.dran||g.ok[p.id])return;const t=clip(a.t,40),x=glatt(t),w=glatt(g.wort);if(!x)return;
  const d=abstand(x,w),n=w.length;p.hint='';
  if(d<=(n<7?0:n<11?1:2)){const r=Math.max(0,1-(Date.now()-g.t0)/(H.cfg.t*1000)),x=30+Math.round(70*r);g.ok[p.id]=x;punkte(p,x);g.tipps.push({id:p.id,ok:1})}
  else{if(d<=(n<5?1:2)||(n>5&&(x.includes(w)||(x.length>4&&w.includes(x)))))p.hint=`„${t}“ ist nah dran!`;g.tipps.push({id:p.id,t})}
  g.tipps=g.tipps.slice(-40);
 },
 fertig(id){const g=H.g;return g.ph==='galerie'?!!g.st[id]||!!P(id)?.bot:!!g.ok[id]},
 weiter(){const g=H.g;
  if(g.ph==='galerie'){const l=aktiv().filter(p=>!p.bot);if(l.length&&l.every(p=>g.st[p.id]))this.sieger();return}
  if(g.ph==='wahl'){if(!da(g.dran))this.naechster()}
  else if(g.ph==='mal'){const r=aktiv().filter(p=>p.id!==g.dran);if(!da(g.dran)||r.every(p=>g.ok[p.id]))this.zeig()}},
 zeit(){const g=H.g;g.ph==='galerie'?(LOKAL?schluss():this.sieger()):g.ph==='sieger'?schluss():g.ph==='wahl'?this.los(Math.random()*3|0):g.ph==='mal'?this.zeig():this.naechster()},
 // Bots raten nur mit und zeichnen nie. Sie sehen das Bild nicht: Sobald etwas gezeichnet ist, treffen sie irgendwann oder eben nicht.
 bot(){const g=H.g;if(g?.ph!=='mal'||!bild.ops.length)return;const alle=Object.values(LISTE).flat();
  for(const p of botsDa()){if(g.ok[p.id])continue;const m=(H.merk??={})[p.id]??={};if(m.zug!==g.zug){m.zug=g.zug;m.n=0;m.loes=Math.random()<.65?g.t0+H.cfg.t*1000*(.3+Math.random()*.6):0}
   if(m.loes&&Date.now()>=m.loes)botTut(p,{t:g.wort});
   else if(m.n<4&&botDran(p,8,20,'r'+m.n)){m.n++;const x=mix(alle)[0];if(abstand(glatt(x),glatt(g.wort))>2)botTut(p,{t:x})}
   if(H.g?.ph!=='mal')return}},
 // Nach der halben Zeit und nach drei Vierteln werden Buchstaben aufgedeckt
 tipp(){const g=H.g;if(!H.cfg.h||g?.ph!=='mal')return;const b=[...g.wort].map((c,i)=>/[\p{L}\d]/u.test(c)?i:-1).filter(i=>i>=0),k=Math.min(4,Math.floor(b.length/3)),r=(Date.now()-g.t0)/(H.cfg.t*1000),soll=r>.75?k:r>.5?Math.ceil(k/2):0;
  if(g.auf.length<soll){while(g.auf.length<soll)g.auf.push(mix(b.filter(i=>!g.auf.includes(i)))[0]);push()}},
 sicht(){const g=H.g,k={};if(g.ph==='galerie'||g.ph==='sieger')return{ph:g.ph,rd:g.rd,total:g.total,zug:g.zug,dran:null,tipps:[],gal:g.gal,...(g.ph==='sieger'?{st:g.st,best:g.best}:{})};if(g.ph==='wahl')k[g.dran]=verbergen(g.worte.join('|'),g.dran);if(g.ph==='mal')for(const id of [g.dran,...Object.keys(g.ok)])k[id]=verbergen(g.wort,id);
  return{ph:g.ph,rd:g.rd,total:g.total,zug:g.zug,dran:g.dran,tipps:g.tipps,wort:g.ph==='zeig'?g.wort:null,geheim:k,maske:g.ph==='mal'?[...g.wort].map((c,i)=>/[\p{L}\d]/u.test(c)&&!g.auf.includes(i)?'_':c).join(''):''}},
 zGalerie(){
  const g=S.g,a=g.ph==='sieger',host=role==='host',p=id=>S.pl.find(p=>p.id===id),nm=id=>e(p(id)?.name||'?'),n=z=>Object.values(g.st||{}).filter(x=>x===z).length,kann=!a&&!LOKAL&&ich()?.in,sp=g.gal.length<=4?2:g.gal.length<=6?3:4;galLaden();
  const best=a&&g.gal.filter(x=>g.best.includes(x.z)),meins=offen?.a?.best??store.get('best',sessionStorage)?.[S.z];
  return kopf(LOKAL?'Eure Galerie':a?(best.length?`${best.length>1?'Die besten Bilder':'Das beste Bild'}: ${[...new Set(best.map(x=>nm(x.dran)))].join(' und ')}`:'Niemand hat abgestimmt'):'Welches Bild ist das beste?')+
  `<div class="gal" style="--s:${sp};--zl:${Math.ceil(g.gal.length/sp)}">${g.gal.map(x=>{const l=n(x.z),eig=x.dran===me&&!LOKAL,b=gal.b[x.z];return `<button data-best="${x.z}" class="${a&&g.best.includes(x.z)?'sieg':''} ${!a&&meins===x.z?'an':''}" aria-pressed="${!a&&meins===x.z}" ${kann&&!eig?'':'disabled'}><span class="bi">${b?`<img src="${b}" alt="Zeichnung: ${e(x.w)}">`:'<i>Dieses Bild hast du verpasst.</i>'}</span><span class="un">${face(p(x.dran)?.f||0)}<span><b>${e(x.w)}</b><small>${nm(x.dran)}${eig?' (du)':''}</small></span>${a&&l?`<em>${l} ${l===1?'Stimme':'Stimmen'}</em>`:''}</span></button>`}).join('')}</div>
  <p class="sub">${LOKAL?'Alle Zeichnungen dieser Partie.':a?(best.length?'Dafür gibt es 50 Punkte extra.':''):!ich()?.in?'':ich().ok?'Deine Stimme ist da. Du kannst sie noch ändern, bis alle gewählt haben.':'Tippe auf dein Lieblingsbild, das eigene zählt nicht. Der Sieger bekommt 50 Punkte.'}</p>${host?fuss(a||LOKAL?'Zum Endstand':'Abstimmung beenden'):''}`},
 zeige(){
  if(S.g.gal)return this.zGalerie();
  const g=S.g,i=ich(),ich1=g.dran===me,host=role==='host',nm=id=>S.pl.find(p=>p.id===id)?.name||'?',w=lesen(g.geheim[me]),n=e(nm(g.dran));
  const luecke=`<span class="lt" aria-label="${g.maske.replace(/_/g,'').length?'Teilweise aufgedeckt':'Verdecktes Wort'}">${g.maske.split(' ').map(t=>`<span>${[...t].map(c=>c==='_'?'<i></i>':/[\p{L}\d]/u.test(c)?`<i>${e(c)}</i>`:`<u>${e(c)}</u>`).join('')}</span>`).join('')}</span>`;
  const titel=g.ph==='wahl'?(ich1?'Such dir ein Wort aus':`${n} sucht ein Wort aus`):g.ph==='zeig'?`Das Wort war: ${e(g.wort)}`:w&&(!LOKAL||zeigWort)?`${ich1?'Zeichne':'Richtig'}: ${e(w)}`:`${n} zeichnet ${luecke}`;
  const r=[...S.pl].sort((a,b)=>b.pts-a.pts);
  return kopf(titel,`<span class="chip">Runde ${g.rd} von ${g.total}</span>`)+
  `<div class="mal3"><div class="platz"><div class="papier"><canvas id="blatt" class="${ich1&&g.ph==='mal'?'frei':''}" width="${BR}" height="${HO}" data-fest aria-label="Zeichnung"></canvas>${g.ph==='wahl'?`<div class="wahl">${ich1?(w||'').split('|').map((t,k)=>`<button data-wort="${k}">${e(t)}</button>`).join(''):`<div class="denk">${face(S.pl.find(p=>p.id===g.dran)?.f||0)}</div><p>${n} überlegt …</p>`}</div>`:''}</div></div>
  <div class="spl ${r.length>6?'viele':''}">${r.map(p=>`<div class="sp ${p.id===g.dran?'an':''} ${p.on&&!p.weg?'':'aus'} ${p.id===me?'ich':''}">${face(p.f)}<span><b>${e(p.name)}</b><small class="${p.ok?'ok':''}">${!p.on?'offline':p.weg?'pausiert':!p.in?'gleich dabei':g.ph==='zeig'?(p.plus?`+${p.plus}`:'+0'):p.id===g.dran?'zeichnet':p.ok?'erraten':'rät noch'}</small></span><em>${zahl(p.pts)}</em></div>`).join('')}</div>
  <div class="tps" id="tps"><div>${LOKAL?(g.ph==='mal'?`<p class="leer">Wer hat es erraten?</p>${lokalKnoepfe(S.pl.filter(p=>p.in&&p.id!==g.dran&&!p.ok).map(p=>p.id))}<button id="b-wort" style="margin-top:12px;width:100%">Wort kurz ansehen</button>`:''):''}${g.tipps.map(t=>t.ok?`<p class="g">${e(nm(t.id))} hat es erraten</p>`:`<p><b>${e(nm(t.id))}:</b> ${e(t.t)}</p>`).join('')||LOKAL&&' '||'<p class="leer">Hier stehen gleich die Tipps.</p>'}</div></div></div>
  <div class="unt">${ich1&&g.ph==='mal'?werkzeug():g.ph==='mal'&&i?.in&&!i.ok?`<form id="f-s" class="eing"><input id="s${S.z}" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Dein Tipp" placeholder="Dein Tipp"><button class="main">Raten</button></form>`:`<p class="sub">${g.ph==='mal'?(i?.in?'Erraten! Jetzt sind die anderen dran.':'Du bist ab der nächsten Zeichnung dabei.'):g.ph==='zeig'?'Gleich geht es weiter.':''}</p>`}</div>
  ${i?.hint?`<p class="sub bad" role="status">${e(i.hint)}</p>`:''}${host&&g.ph!=='wahl'?fuss(g.ph==='mal'?'Zeichnung beenden':'Weiter'):''}`;
 },
 nach(){const g=S.g;if(g.gal)return;if(g.ph==='zeig'&&galZug!==g.zug){const z=galZug=g.zug;setTimeout(galMerken,1200,z)}const x=$('s'+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}
  bildPruefen();const t=$('tps');if(t&&t.zahl!==g.tipps.length+S.z){t.zahl=g.tipps.length+S.z;t.scrollTop=t.scrollHeight}},
 melde(){const g=S.g;return g.ph==='zeig'&&{f:'Zeichenwort',l:g.wort,wort:1}},
 klick(b,d){
  if(b.id==='b-wort'){zeigWort=true;draw();return setTimeout(()=>{zeigWort=false;draw()},1500)}
  if(d.best){store.set('best',{[S.z]:+d.best},sessionStorage);return sende({best:+d.best})}
  if(d.wort)return sende({w:+d.wort});if(!darf())return;
  if(d.farbe){W.farbe=+d.farbe;if(W.art==='weg')W.art='stift'}else if(d.dick)W.dick=+d.dick;else if(d.art)W.art=d.art;
  else if(d.tu==='u'&&bild.ops.length)tun(['u']);else if(d.tu==='c'&&bild.ops.length)tun(['c']);else return;draw()},
 absenden(f){if(f!=='f-s')return;const x=$('s'+S.z),t=clip(x.value,40);if(!t)return;x.value='';sende({t})},
 auto(){const x=$('s'+S.z);if(x&&S.g.ph==='mal'&&clip(x.value,40))sende({t:x.value})},
 extra:empfang
});
setInterval(()=>{if(H)G.tipp()},700);
