// Woidkönig: Oberfläche. Die Regeln stehen in regeln.js, Felder und Karten in felder.js, die Computergegner in bot.js.
// Das Brett ist ein fertiges Bild (bild/brett.webp), darüber liegen Schilder, Häuser und Figuren. Alles ist für 1920 × 1080 gezeichnet und wird passend verkleinert.
const W=WOID,B=n=>`bild/${n}.webp?v=6`,eu=n=>zahl(n)+' €';
const SF=['#ffd23f','#4fbcff','#ff6f5e','#5fe39a','#c08bff','#ff9ad5'];                     // Farben der Spieler nach Zugreihenfolge
const GF={br:['#8a5636','#5e3620'],hb:['#8fd6f5','#4aa6d6'],ro:['#ef6fae','#c23f86'],or:['#fb9a3c','#d86f12'],rt:['#ee4b40','#b8211c'],ge:['#ffd83f','#e0aa0c'],gr:['#2fae66','#157a42'],db:['#3a6bf0','#1c3fb4'],b:['#39435c','#1f2638'],w:['#cfd9ea','#9caccb'],g:['#4fb0e6','#2682bd'],e:['#ff9a3a','#e06a10'],s:['#6f83b0','#465a88'],x:['#22375f','#14234a']};
const HELL=['hb','ge','w'],GN={br:'Braun',hb:'Hellblau',ro:'Rosa',or:'Orange',rt:'Rot',ge:'Gelb',gr:'Grün',db:'Dunkelblau',b:'Bahnhöfe',w:'Werke'},grund=a=>`background:linear-gradient(${GF[a]});color:${HELL.includes(a)?'#14264f':'#fff'}`;
const UMBRUCH={Gemeinschaft:'Gemein-<br>schaft',Stadtgalerie:'Stadt-<br>galerie',Luxussteuer:'Luxus-<br>steuer',Einkommensteuer:'Einkommen-<br>steuer',Dreiländerhalle:'Dreiländer-<br>halle','Erlauzwieseler See':'Erlauzwie-<br>seler See','Gehe ins Gefängnis':'Gehe ins<br>Gefängnis'};
/* ---------- Geometrie: Feld (c, r) in Rasterschritten, jedes Feld ist 1 breit und mit Gehweg 1 + D tief, Ecken sind K × K, damit sich die Seiten dort nicht verdecken ---------- */
const D=.44,K=2.05,N=9+2*K,T=1892/N,PH=39,E1=1+D;
const XY=(c,r)=>[960+(c-r)*T/2,56+(c+r)*T/4];
const FELDP=F40().map(([c,r,f])=>({c,r,f}));
function F40(){return FELDER.map((_,i)=>{const s=i/10|0,k=i%10;return s===0?(k?[N-K-k,N-E1,'r']:[N-K,N-K,'rc']):s===1?(k?[0,N-K-k,'c']:[0,N-K,'rc']):s===2?(k?[K+k-1,0,'r']:[0,0,'rc']):(k?[N-E1,K+k-1,'c']:[N-K,0,'rc'])})}
// Platz auf dem Gehweg: Figur j von m. Im Gefängnis stehen Gefangene auf dem Gebäude, Besucher davor.
function platz(i,j=0,m=1,haft){
 const{c,r,f}=FELDP[i];if(haft)return XY(c+.73+(m>1?.5*j/(m-1)-.25:0),r+1.12-(m>1?.5*j/(m-1)-.25:0));
 const rh=m>3?2:1,pr=Math.ceil(m/rh),z=m>3?j/pr|0:0,l=((j-z*pr)+.5)/pr,ti=1+D*(rh===1?.5:z?.76:.26);
 if(f==='rc'){const q=(j-(m-1)/2)*.24;return i===10?XY(c+1.75,r+1.38-q):i===30?XY(c+1.38+q,r+1.75):XY(c+1.79-q,r+1.79+q)}
 return f==='r'?XY(c+l,r+ti):XY(c+ti,r+l)}
const FIGG=m=>m===1?50:m<=3?42:36;

/* ---------- Brett: bleibt stehen, geändert werden nur Besitz, Häuser und Figuren ---------- */
let gebaut=null,brettK='';
function brettFest(el){
 const pkt=(l)=>l.map(([x,y])=>x.toFixed(1)+','+y.toFixed(1)).join(' ');
 el.innerHTML=`<img src="${B('brett')}" alt="" draggable="false">${FELDER.map((x,i)=>{const{c,r,f}=FELDP[i],fr=f.includes('r'),b=f==='rc'?K:fr?1:E1,t=f==='rc'?K:fr?E1:1,[lx,ly]=XY(c,r+t),[ux,uy]=XY(c+b,r+t),n=UMBRUCH[x.n]||x.n.replace(' ','<br>');
  const pl=(q,txt)=>q?`<div class="pl" data-pl="${i}" style="left:${lx}px;top:${ly}px;width:${ux-lx+.6}px;height:${PH}px;transform:skewY(26.565deg);${grund(x.a)}">${txt}</div>`:`<div class="pl re" data-pl="${i}" style="left:${ux-.3}px;top:${uy}px;width:${t*T/2}px;height:${PH}px;transform:skewY(-26.565deg);${grund(x.a)}">${txt}</div>`;
  return f==='rc'?(i===0||i===10?pl(1,`<b>${n}</b>`):'')+(i===0||i===30?pl(0,i?`<b>${n}</b>`:''):''):pl(fr,`<b>${n}</b><i></i>`)}).join('')}
 <div id="leben">${Object.keys(LEBEN).map(n=>{const i=FELDER.findIndex(x=>x.bild===n),{c,r}=FELDP[i],[x,y]=XY(c+.5,r+.5),w=T*15.2/14.142*.87;return `<div class="lb" style="left:${(x-w/2).toFixed(1)}px;top:${(y-w*.6253-3).toFixed(1)}px;width:${w.toFixed(1)}px;height:${w.toFixed(1)}px;font-size:${(w/100).toFixed(2)}px">${leben(n)}</div>`}).join('')}</div><div id="haeuser"></div><svg id="flaechen" viewBox="0 0 1920 1080">${FELDER.map((x,i)=>{const{c,r,f}=FELDP[i],b=f==='rc'?K:f==='r'?1:E1,t=f==='rc'?K:f==='c'?1:E1,q=XY(c+b,r+t),u=XY(c+b,r),l=XY(c,r+t);return `<polygon data-feld="${i}" points="${pkt([XY(c,r),u,...(f!=='r'?[[u[0],u[1]+PH]]:[]),[q[0],q[1]+PH],...(f!=='c'?[[l[0],l[1]+PH]]:[]),l])}"/>`}).join('')}</svg><div id="figuren"></div><div id="tipp" hidden></div>`;
}
// Volle Farbgruppe: Wer sie neu zusammen hat, wird kurz groß gezeigt, die Schilder leuchten mit
let vollK=null,vollR=null;
function gruppen(g){
 const n=new Set();for(const a of[...W.GRUPPEN,'b','w'])for(const id of W.lebt(g))if(W.inG[a].every(i=>W.hat(g,id,i)))n.add(a+':'+id);
 const alt=vollR===S.rd?vollK:null;vollK=n;vollR=S.rd;if(!alt||document.hidden)return;
 for(const k of n)if(!alt.has(k)){const[a,id]=[k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1)],el=$('blasen');if(!el)return;
  const d=document.createElement('div');d.className='ganz';d.style.cssText=`${grund(a)};--f:${SF[g.reihe.indexOf(id)]}`;
  d.innerHTML=`<div>${W.inG[a].map(i=>`<img src="${B(FELDER[i].bild)}" alt="">`).join('')}</div><b>${a==='b'?'Alle vier Bahnhöfe':a==='w'?'Beide Werke':`Alle Felder in ${GN[a]}`}</b><span>${id===me&&!LOKAL?'gehören jetzt dir':`gehören jetzt ${spn(id)}`}${W.GRUPPEN.includes(a)?'. Hier darf gebaut werden!':'.'}</span>`;
  el.querySelector('.ganz')?.remove();el.append(d);setTimeout(()=>d.remove(),3600);Klang?.spiel('siedlung');
  for(const i of W.inG[a])document.querySelectorAll(`[data-pl="${i}"]`).forEach(p=>{p.classList.remove('glanz');void p.offsetWidth;p.classList.add('glanz');setTimeout(()=>p.classList.remove('glanz'),3600)})}
}
function brettNeu(g){
 const el=$('brett');if(!el)return;if(gebaut!==el){gebaut=el;brettK='';brettFest(el);Zug.leer()}
 const k=JSON.stringify([g.feld,g.reihe]);if(k===brettK)return;brettK=k;let h='';
 el.querySelectorAll('[data-pl]').forEach(p=>{const f=g.feld[p.dataset.pl];p.classList.toggle('hat',!!f);p.classList.toggle('hyp',!!f?.hyp);p.style.setProperty('--b',f?SF[g.reihe.indexOf(f.o)]:'')});
 for(const[i,f]of Object.entries(g.feld)){if(!f.h)continue;const{c,r,f:v}=FELDP[i],hot=f.h===5,n=hot?1:f.h,w=hot?56:30;for(let j=0;j<n;j++){const q=hot?.5:(j+.5)/n,[x,y]=v==='r'?XY(c+q,r+.98):XY(c+.98,r+q);h+=`<img src="${B(hot?'hotel':'haus')}" alt="" style="left:${x-w/2}px;top:${y-w*.8}px;width:${w}px;z-index:${y|0}">`}}
 $('haeuser').innerHTML=h;gruppen(g);
}

/* ---------- Ein Zug läuft ab: Würfel rollen, Figur wandert Feld für Feld ---------- */
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const HOP=210,WURFZ=1250,ZAHLZ=800,dauer=a=>!a?0:(a.w?WURFZ+ZAHLZ:0)+a.weg.length*HOP+(a.sprung?900:0)+(a.weg.length||a.sprung?250:500);
const Zug={
 nr:null,laeuft:false,wuerfel:false,lauf:0,alt:null,fig:{},
 leer(){this.fig={}},
 // Neue Bewegung im Stand? Dann abspielen. Beim ersten Stand (Einsteigen, Neuladen) stehen alle gleich richtig.
 schau(g){const a=g.an,nr=S.rd+'-'+(a?.nr||0);if(this.nr===null||this.rd!==S.rd||!a){this.rd=S.rd;this.nr=nr;this.laeuft=false}else if(nr!==this.nr){this.nr=nr;if(!ruhig&&!document.hidden){this.laeuft=true;this.wuerfel=!!a.w;this.start=true}}},
 stelle(g,ausser){
  const el=$('figuren');if(!el)return;const da={};
  for(const id of g.reihe){const s=g.sp[id];if(s.tot){this.fig[id]?.remove();delete this.fig[id];continue}(da[s.pos+(s.knast?'k':'')]??=[]).push(id);
   if(!this.fig[id]?.isConnected){const p=S.pl.find(p=>p.id===id),d=document.createElement('div');d.className='fg';d.innerHTML=`<svg class="fuss2" viewBox="0 0 50 24"><ellipse cx="25" cy="15" rx="27" ry="12" fill="#0007"/><path d="M1 7v5a24 11 0 0 0 48 0V7Z" fill="${SF[g.reihe.indexOf(id)]}" style="filter:brightness(.7)"/><ellipse cx="25" cy="7" rx="24" ry="10.500" fill="${SF[g.reihe.indexOf(id)]}"/><ellipse cx="25" cy="7" rx="18" ry="7.500" fill="#fff" opacity=".3"/></svg>${face(p?.f||0)}`;el.append(d);this.fig[id]=d}}
  for(const[k,l]of Object.entries(da))l.forEach((id,j)=>{if(id===ausser)return;const d=this.fig[id],m=l.length,gr=FIGG(m),[x,y]=platz(parseInt(k),j,m,k.endsWith('k'));this.setz(d,x,y,gr)});
  for(const id in this.fig)this.fig[id].classList.toggle('dran',id===(g.am??W.jetzt(g)))},
 setz(d,x,y,gr){d.style.width=d.style.height=gr+'px';d.style.transform=`translate(${(x-gr/2).toFixed(1)}px,${(y-gr*1.04).toFixed(1)}px)`;d.style.zIndex=y|0;d.xy=[x,y,gr]},
 async spiele(g){
  this.start=false;const tp=$('tipp');if(tp)tp.hidden=true;const lauf=++this.lauf,a=g.an,ab=()=>lauf!==this.lauf,schlaf=ms=>new Promise(r=>setTimeout(r,ms));
  try{
   this.stelle(g,a.id);
   if(a.w){Klang?.spiel('wurf'+(1+a.nr%3));await schlaf(WURFZ);if(ab())return;this.wuerfel=false;draw();await schlaf(ZAHLZ);if(ab())return}
   const d=this.fig[a.id];if(d){
    const hop=async(x,y,gr,ms,hoch)=>{const[ax,ay,ag]=d.xy||[x,y,gr],t=(x,y,g)=>`translate(${x-g/2}px,${y-g*1.04}px)`;d.style.zIndex=(Math.max(y,ay)|0)+1;this.setz(d,x,y,gr);
     const an=d.animate([{transform:t(ax,ay,ag)},{transform:t((ax+x)/2,(ay+y)/2-hoch,(ag+gr)/2)},{transform:t(x,y,gr)}],{duration:ms,easing:'ease-in-out'});this.kamera(x,y);await schlaf(ms);an.cancel()};
    for(const i of a.weg){const[x,y]=platz(i);await hop(x,y,50,HOP,20);if(ab())return}
    if(a.sprung){const[x,y]=platz(10,0,1,1);await hop(x,y,50,900,190);if(ab())return}}
   await schlaf(120);
  }catch(x){console.warn(x)}
  if(ab())return;this.laeuft=this.wuerfel=false;if(S?.phase==='play'){draw();this.geld()}},
 // Am Handy folgt der Ausschnitt der Figur
 kamera(x,y,weich=true){const f=$('fenster');if(!f||!eng())return;const k=+f.dataset.k||1;f.scrollTo({left:x*k-f.clientWidth/2,top:y*k-f.clientHeight*.56,behavior:weich&&!ruhig?'smooth':'auto'})},
 // Zeigt bei jedem Spieler, was sich am Geld geändert hat
 // Miete und andere Zahlungen zwischen Spielern: Münzen fliegen von Karte zu Karte, der Betrag steht groß in der Mitte
 muenzen(){
  const g=S.g,z=g.zahl;if(!z)return;const ab=this.mnr;this.mnr=z.nr;if(ab==null||this.mrd!==S.rd){this.mrd=S.rd;return}if(ab>=z.nr||document.hidden)return;
  const el=$('blasen'),R=el?.getBoundingClientRect(),k=R?.width/el?.offsetWidth||1,wo=id=>{const r=document.querySelector(`.spk[data-wer="${CSS.escape(id)}"] .av`)?.getBoundingClientRect();return r&&[(r.left+r.width/2-R.left)/k,(r.top+r.height/2-R.top)/k]};if(!el)return;
  const neu=z.l.filter(x=>x.nr>ab),an=[...new Set(neu.map(x=>x.an))],von=[...new Set(neu.map(x=>x.von))],sum=neu.reduce((s,x)=>s+x.b,0);
  el.querySelector('.miete')?.remove();const m=document.createElement('div');m.className='miete'+(el.querySelector('.ganz')?' hoch':'');
  m.innerHTML=von.length>1?`<span>Alle zahlen an ${an.map(spn).join(' und ')}</span><b>${eu(sum)}</b>`:`<span>${duo(von[0],'zahlst','zahlt')} an ${an[0]===me&&!LOKAL?'dich':an.map(spn).join(' und ')}</span><b>${eu(sum)}</b>`;el.append(m);setTimeout(()=>m.remove(),2100);
  if(ruhig)return;
  for(const x of neu){const A=wo(x.von),Z=wo(x.an);if(!A||!Z)continue;const n=Math.min(16,4+Math.round(x.b/45)),gr=eng()?18:34;
   for(let i=0;i<n;i++){const c=document.createElement('i');c.className='mz';c.style.width=c.style.height=gr+'px';el.append(c);
    const dx=Z[0]-A[0],dy=Z[1]-A[1],mx=A[0]+dx/2+(Math.random()-.5)*(eng()?40:170)+(Math.abs(dx)<60?(eng()?0:(A[0]<960?1:-1)*190):0),my=A[1]+dy/2-(eng()?-46:60)+(Math.random()-.5)*(eng()?30:130),t=(x,y,s,r)=>`translate(${x-gr/2}px,${y-gr/2}px) scale(${s}) rotateY(${r}deg)`;
    c.animate([{transform:t(...A,.4,0),opacity:0},{transform:t(...A,1,40),opacity:1,offset:.12},{transform:t(mx,my,1.15,400),opacity:1,offset:.55},{transform:t(...Z,.75,720),opacity:1,offset:.95},{transform:t(...Z,.3,760),opacity:0}],{duration:950,delay:i*48,easing:'ease-in-out',fill:'both'}).onfinish=()=>c.remove()}}
 },
 geld(){const g=S.g;this.muenzen();for(const id of g.reihe){const n=g.sp[id].geld,v=this.konto?.[id];if(v==null||v===n)continue;const el=document.querySelector(`[data-geld="${CSS.escape(id)}"]`);if(el){const s=document.createElement('span');s.className='plus '+(n>v?'gut':'weg');s.textContent=(n>v?'+':'−')+zahl(Math.abs(n-v));$('blasen')?.append(s);const r=el.getBoundingClientRect(),b=$('blasen').getBoundingClientRect(),k=b.width/$('blasen').offsetWidth||1;const q=el.closest('.spk').getBoundingClientRect(),re=!!el.closest('.leute.re');if(eng()){s.style.left=(r.right-b.left)/k+'px';s.style.top=(r.top-b.top)/k-19+'px'}else{s.classList.add(re?'nl':'nr');s.style.left=((re?q.left:q.right)-b.left)/k+(re?-12:12)+'px';s.style.top=(q.top+q.height/2-b.top)/k-21+'px'};setTimeout(()=>s.remove(),1900)}
   if(id===me)Klang?.spiel(n>v?'ertrag':'neutral',{g:.8})}
  this.konto=Object.fromEntries(g.reihe.map(id=>[id,g.sp[id].geld]))}
};
// Leben auf dem Brett und in der großen Ansicht. Koordinaten wie in den 3D-Szenen (x, y, z), rauch: Kamine, fz: Fahrzeug mit Spur y, von und bis in Feldern, halt: hält an
const LEBEN={kani:{rauch:[[.4,2.9,4.5]]},welcome:{rauch:[[-2.56,2.21,6.8],[1.19,2.21,7.4]]},dreisessel:{rauch:[[-2.95,-2.4,3.2]]},knaus:{rauch:[[4.35,3.8,4.35]]},
 bahnhof:{rauch:[[-2,3.2,4.25],[-.5,3.2,4.25]],fz:{y:-1.35,von:-8.4,bis:9,halt:1,d:17}},ilztalbahn:{fz:{y:-.3,von:-9.7,bis:8.8,d:15}},zobpassau:{fz:{y:-3.9,von:-4.5,bis:8.9,d:13}},zobwaldkirchen:{fz:{y:-3.4,von:-5.2,bis:8.4,halt:1,d:19}},stadtwerke:{fz:{y:-4.3,von:-7,bis:5.8,d:14}}};
function leben(n,gross){
 const l=LEBEN[n],u=(x,y)=>50+(x+y)*4.652,v=(x,y,z)=>{const q=50-((z-2.2)*.866-(x-y)*.35355)/.152;return gross?(q-4)/.905:q},f=l.fz,h=gross?1/.905:1;
 return `${f?`<div class="sp" style="--l:${(u(-5,f.y)-1.5).toFixed(1)}%;--r:${(u(5,f.y)+1.5).toFixed(1)}%"><img class="${f.halt?'halt':'durch'}" src="${B((gross?'gross/':'')+n+'_f')}" alt="" style="--ax:${(f.von*4.652).toFixed(1)}%;--ay:${(f.von*2.326*h).toFixed(1)}%;--zx:${(f.bis*4.652).toFixed(1)}%;--zy:${(f.bis*2.326*h).toFixed(1)}%;animation-duration:${f.d}s"></div>`:''}${(l.rauch||[]).map(([x,y,z],i)=>`<div class="rauch" style="left:${u(x,y).toFixed(1)}%;top:${v(x,y,z).toFixed(1)}%"><i></i><i></i><i></i><i></i></div>`).join('')}`}
const eng=()=>innerWidth<900||innerWidth/innerHeight<1.15;
const spn=id=>e(S.pl.find(p=>p.id===id)?.name||'Jemand'),duo=(id,du,er)=>id===me&&!LOKAL?`Du ${du}`:`${spn(id)} ${er}`;
let ui={dlg:null},handelU=null,altNr=null;
const leerH=an=>({an,gib:{geld:0,f:[],k:0},nimm:{geld:0,f:[],k:0}});

starte({
 key:'woid',titel:'Woidkönig',min:2,max:6,gut:3,wenig:'Zu zweit geht es, ab 3 Spielern oder mit Bots macht es mehr Spaß.',
 opts:[{k:'d',t:'Spieldauer',a:[[0,'bis zum Ende'],[45,'45 min'],[90,'90 min']],d:0},{k:'t',t:'Zeit pro Zug',a:[[0,'aus'],[60,'60 s'],[120,'2 min']],d:0},{k:'j',t:'Topf bei Frei Parken',a:[[0,'aus'],[1,'an']],d:0}],
 lokal:g=>g.ph==='aukt'?[W.bieter(g)[0]]:g.ph==='ende'?null:[W.dran(g)],lokalText:'Ihr spielt reihum an diesem Gerät. Bei Versteigerungen und Angeboten zeigt die Seite an, wer gerade entscheidet.',
 pkt:p=>p.pts<1?'pleite':eu(Math.floor(p.pts))+' Vermögen',
 /* ---------- Ablauf beim Admin ---------- */
 neu(){H.merk={};H.g=W.neu(H.pl.map(p=>p.id),{jackpot:H.cfg.j});if(H.cfg.d)H.g.bis=Date.now()+H.cfg.d*60000;rein();this.takt()},
 takt(){const g=H.g,t=H.cfg.t,rest=Math.max(0,(H.warte||0)-Date.now())/1000|0;phase(g.ph,g.ph==='ende'?7:LOKAL?0:g.ph==='aukt'?20+rest:!t?0:(g.ph==='handel'||g.ph==='schuld'?Math.max(60,t):t)+rest)},
 danach(nr,an,geb){
  const g=H.g;for(const p of H.pl)p.pts=!g.sp[p.id]?0:g.sp[p.id].tot?(g.rang.indexOf(p.id)+1)/100:W.vermoegen(g,p.id);
  if(g.bis&&Date.now()>g.bis&&!g.letzte){g.letzte=1;g.log.push({id:null,t:'Die Zeit ist um. Diese Runde wird noch fertig gespielt.',z:g.zug})}
  if(g.an?.nr!==an)H.warte=Date.now()+dauer(g.an);
  if(g.nr!==nr)this.takt();else if(g.ph==='aukt'&&g.auk.geb!==geb&&!LOKAL){H.end=Date.now()+15000;H.ganz=20}},
 tu(id,a){const g=H.g,nr=g.nr,an=g.an?.nr,geb=g.auk?.geb,ja=W.tun(g,id,a);if(ja)this.danach(nr,an,geb);return ja},
 act(p,a){this.tu(p.id,a)},fertig:()=>false,weiter(){},
 zeit(){const g=H.g;if(g.ph==='ende'){const s=g.stat,b=Object.entries(s.ein).sort((x,y)=>y[1]-x[1]).slice(0,3).map(([f,b])=>({f:+f,b,o:g.feld[f]?.o}));H.merk.rb={r:g.runde,wer:g.reihe.map(id=>({id,n:P(id)?.name||'?',f:P(id)?.f||0})),v:s.v,max:s.max,top:b};return schluss()}const nr=g.nr,an=g.an?.nr;W.auto(g);this.danach(nr,an)},
 // Läuft jede Sekunde beim Admin. Wer nicht da ist, für den geht es nach ein paar Sekunden von selbst weiter.
 bot(){
  const g=H.g;if(!g||g.ph==='ende'||Date.now()<(H.warte||0)+400||LOKAL)return;
  for(const id of g.ph==='aukt'?mix(W.bieter(g)):[W.dran(g)]){const p=P(id),da=p?.on&&p.in;if(da&&!p.bot)continue;
   const was=g.nr+'-'+(g.auk?.geb??'')+g.log.at(-1)?.t;if(!botDran(p||{id},...(p?.bot?g.ph==='aukt'?[1,3.5]:g.ph==='karte'?[2,3]:g.ph==='wurf'?[.8,1.6]:[1.2,2.4]:g.ph==='wurf'?[6,8]:[2,3]),was))continue;
   if(p?.bot){const a=WOID_BOT.wahl(g,id,(H.merk[id]??={}).hirn??={});if(!a||!this.tu(id,a)){const nr=g.nr,an=g.an?.nr;W.auto(g);this.danach(nr,an)}}
   else if(g.ph==='aukt')this.tu(id,{t:'passe'});else{const nr=g.nr,an=g.an?.nr;W.auto(g);this.danach(nr,an)}
   return push()}},
 sicht(){const g=H.g;return{...g,am:W.dran(g),st:null,schuld:g.schuld.slice(0,1),folge:null,log:g.log.slice(-14),stat:null}},
 mehr:()=>H.phase==='end'&&H.merk?.rb?{rb:H.merk.rb}:{},
 // Knopf und Fenster auf dem Siegerbildschirm
 zugabe(){const r=S.rb;return !r||r.v.length<2?'':`<button class="zweit" data-rueck>Rückblick</button>${ui.rueck?rueckblick(r):''}`},

 /* ---------- Anzeige ---------- */
 zeige(){
  const g=S.g,i=g.sp[me],mein=!!i&&!i.tot&&ich()?.in!==false&&!TV,dran=mein&&(g.am===me||g.ph==='aukt'&&W.bieter(g).includes(me));Zug.schau(g);
  if(altNr!==g.nr+'-'+S.rd){altNr=g.nr+'-'+S.rd;if(['aukt','handel','ende'].includes(g.ph)||LOKAL)ui.dlg=null;ui.sure=ui.rueck=0;if(dran)ui.gross=null}
  const zieht=Zug.laeuft,frei=dran&&!zieht&&!offen,konto=zieht&&Zug.konto?Zug.konto:null;
  const leute=(a,b)=>g.reihe.slice(a,b).map(id=>this.spieler(g,id,konto)).join(''),halb=eng()?6:3;
  return `<div class="wk ${eng()?'eng':''}"><div class="buehne"><div class="kz">${eng()?zurueck():''}</div><div class="sz">${S.left&&!zieht?ZEITBALKEN+chipZeit():''}</div>
  <div class="fenster" id="fenster"><div class="bk"><div id="brett" data-fest></div></div></div>
  <div class="leute li n${g.reihe.length}">${leute(0,halb)}</div><div class="leute re">${leute(halb,6)}</div>
  <div class="mitte ${zieht?'zieht':''}">${zieht?this.unterwegs(g):this.mitte(g,mein,dran,frei)}</div>
  <div class="log" aria-label="Verlauf"><b>Zuletzt</b>${(zieht?g.log.filter(l=>l.z<g.zug):g.log).slice(-4).map(l=>`<p>${l.id?`<b>${spn(l.id)}</b> `:''}${e(l.t)}${l.wen?` <b>${spn(l.wen)}</b>`:''}</p>`).join('')}${g.jackpot?`<p class="topf">Topf bei Frei Parken: <b>${eu(g.topf)}</b></p>`:''}</div>
  <div class="tun">${mein?`<button class="kn d" data-dlg="karten">Karten & Bauen</button><button class="kn d" data-dlg="handel" ${this.darfHandeln(g)&&frei?'':'disabled'}>Handeln</button>`:''}${role==='host'&&!LOKAL&&!dran&&g.am&&!zieht&&!S.pl.find(p=>p.id===g.am)?.bot?'<button id="b-weiter" class="kn k">Zug überspringen</button>':''}</div>
  ${ui.dlg?this.dialog(g,mein,frei):''}<div id="blasen" data-fest></div></div>${eng()?'':zurueck().replace('class="zur"','class="zur fest"')}${ui.gross!=null?this.gross():''}</div>`},
 darfHandeln:g=>g.am===me&&['wurf','zug','kauf','schuld'].includes(g.ph)&&g.angebote<5&&W.lebt(g).length>1,
 spieler(g,id,konto){
  const p=S.pl.find(x=>x.id===id)||{name:'?',f:0,on:false},s=g.sp[id],l=W.besitz(g,id).sort((a,b)=>a-b),an=(g.am??W.jetzt(g))===id;
  return `<button class="spk ${an&&g.ph!=='ende'?'an':''} ${s.tot?'tot':''}" data-dlg="spieler" data-wer="${id}" style="--f:${SF[g.reihe.indexOf(id)]}">${face(p.f)}<b>${e(p.name)}</b><em data-geld="${id}">${s.tot?'pleite':eu(konto?.[id]??s.geld)}</em><span class="bes">${!p.on||!p.in?'<small>nicht da</small>':''}${s.knast?'<small>im Gefängnis</small>':''}${l.map(i=>`<i class="${g.feld[i].hyp?'h':''}" style="background:linear-gradient(${GF[FELDER[i].a]})"></i>`).join('')}</span></button>`},
 // Beim Rollen verdeckt, danach springt die Summe über den Würfeln auf und bleibt, bis die Figur angekommen ist
 unterwegs(g){const a=g.an,w=a.w;return `${w?`<div class="summe ${Zug.wuerfel?'':'da'}"><b>${Zug.wuerfel?'':w[0]+w[1]}</b></div><div id="wurf" class="wurf"><img src="${B('w0'+w[0])}" alt="${w[0]}"><img src="${B('w1'+w[1])}" alt="${w[1]}"></div>`:''}<h2>${!w?spn(a.id):Zug.wuerfel?duo(a.id,'würfelst','würfelt'):`${duo(a.id,'hast','hat')} ${w[0]+w[1]} gewürfelt${w[0]===w[1]?', Pasch!':''}`}</h2>`},
 // Bleibt auch nach dem Laufen stehen, solange derselbe Zug läuft
 zahl(g){const a=g.an;return a?.w&&a.id===g.am?`<p class="zahl">Gewürfelt <b>${a.w[0]+a.w[1]}</b></p>`:''},
 held:(i,klein)=>FELDER[i].bild?W.kaufbar(i)?`<button class="hb" data-gross="${i}" aria-label="${e(FELDER[i].n)} groß ansehen"><img class="held ${klein?'kl':''}" src="${B(FELDER[i].bild)}" alt=""><svg viewBox="0 0 24 24"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg></button>`:`<img class="held ${klein?'kl':''}" src="${B(FELDER[i].bild)}" alt="">`:'',
 // Große Ansicht: ganzer Bildschirm, mit Rauch und fahrenden Bussen und Zügen
 gross(){const x=FELDER[ui.gross];return `<div class="gv" role="dialog" aria-label="${e(x.n)}"><div class="gk"><h2>${e(x.n)}</h2>${x.ort?`<p>${e(x.ort)}</p>`:''}<button data-gzu aria-label="Schließen">✕</button></div><div class="gb"><div class="gr" data-n="${x.bild}"><img class="vor" src="${B(x.bild)}" alt=""><img class="gi" src="${B('gross/'+x.bild)}" alt="${e(x.n)}">${LEBEN[x.bild]?`<div class="lb">${leben(x.bild,1)}</div>`:''}</div></div></div>`},
 miettext(g,i){const x=FELDER[i];return x.m?`Miete ${eu(x.m[0])}, mit Hotel ${eu(x.m[5])}`:x.a==='b'?'Miete 25, 50, 100 oder 200 €, je nach Zahl der Bahnhöfe':'Miete: 4-facher Wurf, mit beiden Werken 10-facher'},
 // Was gerade zu entscheiden ist, steht mitten auf dem Brett
 mitte(g,mein,dran,frei){
  const id=g.am,s=g.sp[id],pos=s?.pos,x=FELDER[pos],nm=spn(id),aus=frei?'':'disabled',zug=g.log.filter(l=>l.z===g.zug).slice(-2).map(l=>`${l.id?spn(l.id)+' ':''}${e(l.t)}${l.wen?' '+spn(l.wen):''}.`.replace('..','.')).join('<br>');
  if(g.ph==='ende')return `<div class="krone">${KRONE}</div><h2>${g.sieger===me&&!LOKAL?'Du bist Woidkönig!':`${spn(g.sieger)} ist Woidkönig!`}</h2>`;
  if(g.ph==='wurf'){const h=s.knast;return `${this.held(pos)||`<div class="wurf klein"><img src="${B('w05')}" alt=""><img src="${B('w12')}" alt=""></div>`}<h2>${dran?LOKAL?`${nm} ist dran`:'Du bist dran':`${nm} ist dran`}</h2>${h?`<p>${dran&&!LOKAL?'Du sitzt':nm+' sitzt'} im Gefängnis, Versuch ${h} von 3. Mit einem Pasch geht es raus.</p>`:g.noch?'<p>Pasch! Es wird noch einmal gewürfelt.</p>':''}
   ${dran?`<div class="kns"><button class="kn g" data-t="wurf" ${aus}>${g.noch?'Nochmal würfeln':'Würfeln'}</button>${h?`<button class="kn" data-t="kaution" ${s.geld>=50?aus:'disabled'}>50 € zahlen</button>${s.frei.length?`<button class="kn" data-t="frei" ${aus}>Freikarte</button>`:''}`:''}</div>`:''}`}
  if(g.ph==='kauf')return `${this.zahl(g)}${this.held(pos)}<h2>${e(x.n)}</h2><p>${this.miettext(g,pos)}</p>${dran?`<div class="kns"><button class="kn g" data-t="ja" ${s.geld>=x.p?aus:'disabled'}>Kaufen für ${eu(x.p)}</button><button class="kn" data-t="nein" ${aus}>Versteigern</button></div>${s.geld<x.p?`<p class="warn">Dir fehlen ${eu(x.p-s.geld)}. Du kannst Hypotheken aufnehmen oder handeln.</p>`:''}`:`<p class="wer">${nm} überlegt, für ${eu(x.p)} zu kaufen.</p>`}`;
  if(g.ph==='karte'){const k=KARTEN[g.karte.s][g.karte.n];return `${this.zahl(g)}<div class="zk ${g.karte.s}"><img src="${B(g.karte.s==='e'?'frage':'truhe')}" alt=""><div><small>${g.karte.s==='e'?'Ereignis':'Gemeinschaft'}${dran&&!LOKAL?'':` für ${nm}`}</small><p>${e(k.t)}</p><b>${kartenFolge(k)}</b></div></div>${dran?`<div class="kns"><button class="kn g" data-t="ok" ${aus}>Weiter</button></div>`:''}`}
  if(g.ph==='aukt'){const a=g.auk,y=FELDER[a.f],i=g.sp[me],kann=mein&&!a.raus.includes(me)&&a.wer!==me,wer=LOKAL&&kann?`<p class="wer">${spn(me)} bietet</p>`:'';
   return `${this.held(a.f,1)}<h2>${e(y.n)} wird versteigert</h2><p class="gebot">${a.wer?`<b>${eu(a.geb)}</b> von ${spn(a.wer)}${a.wer===me&&!LOKAL?' (du)':''}`:`Noch kein Gebot. Der normale Preis ist ${eu(y.p)}.`}</p>${wer}
   ${kann?`<div class="kns">${[10,50,100].map((n,k)=>`<button class="kn ${k?'':'g'}" data-biete="${a.geb+n}" ${i.geld>=a.geb+n?aus:'disabled'}>${eu(a.geb+n)}</button>`).join('')}<button class="kn d" data-t="passe" ${aus}>Passen</button></div>`:mein?`<p class="wer">${a.wer===me?'Du hast das höchste Gebot.':'Du bist raus.'}</p>`:''}<div class="bieter">${g.reihe.filter(p=>!g.sp[p].tot).map(p=>`<span class="${a.raus.includes(p)?'raus':''} ${a.wer===p?'vorn':''}">${face(S.pl.find(q=>q.id===p)?.f||0)}</span>`).join('')}</div>`}
  if(g.ph==='schuld'){const d=g.schuld[0],f=d.b-s.geld;return `<h2>${dran&&!LOKAL?'Du musst':nm+' muss'} ${eu(d.b)} zahlen</h2><p>${d.an?`an ${spn(d.an)}, `:''}${f>0?`es fehlen ${eu(f)}.`:'das Geld ist jetzt da.'}</p>${dran?`<div class="kns">${f>0?'<button class="kn g" data-dlg="karten">Geld auftreiben</button>':`<button class="kn g" data-t="zahle" ${aus}>Bezahlen</button>`}${W.fluessig(g,id)<d.b?`<button class="kn rot" data-pleite ${aus}>${ui.sure?'Wirklich aufgeben?':'Pleite erklären'}</button>`:''}</div><p>${W.fluessig(g,id)<d.b?'Selbst mit allen Hypotheken und Hausverkäufen reicht es nicht. Nur ein Handel kann dich noch retten.':'Verkaufe Häuser oder nimm Hypotheken auf.'}</p>`:''}`}
  if(g.ph==='handel')return this.angebot(g,dran,aus);
  return `${this.zahl(g)}${this.held(pos)||`<div class="wurf klein"></div>`}<h2>${e(x.n)}</h2><p>${zug}</p>${dran?`<div class="kns"><button class="kn g" data-t="fertig" ${aus}>Zug beenden</button></div>`:`<p class="wer">${nm} ist noch am Zug.</p>`}`},
 ding(g,x){return `${x.f.map(i=>`<span class="ch" style="${grund(FELDER[i].a)}">${e(FELDER[i].n)}${g.feld[i].hyp?' (Hypothek)':''}</span>`).join('')}${x.k?`<span class="ch">${x.k===1?'Freikarte':x.k+' Freikarten'}</span>`:''}${x.geld?`<span class="ch geld">${eu(x.geld)}</span>`:''}${!x.f.length&&!x.k&&!x.geld?'<span class="ch leer">nichts</span>':''}`},
 angebot(g,dran,aus){const h=g.handel,du=dran&&!LOKAL,fee=W.gebuehr(g,h.gib.f);return `<h2>${h.gegen?'Gegenangebot':'Angebot'} von ${spn(h.von)}</h2><div class="hz"><div><b>${du?'Du bekommst':spn(h.an)+' bekommt'}</b>${this.ding(g,h.gib)}</div><div><b>${du?'Du gibst':spn(h.an)+' gibt'}</b>${this.ding(g,h.nimm)}</div></div>${fee&&dran?`<p>Für übernommene Hypotheken zahlst du ${eu(fee)} Gebühr an die Bank.</p>`:''}
  ${dran?`<div class="kns"><button class="kn g" data-t="ja" ${aus}>Annehmen</button><button class="kn" data-t="nein" ${aus}>Ablehnen</button>${h.gegen?'':`<button class="kn d" data-gegen ${aus}>Gegenangebot</button>`}</div>`:`<p class="wer">${spn(h.an)} überlegt.</p>`}`},

 /* ---------- Fenster ---------- */
 dialog(g,mein,frei){
  let t='',b='';const id=ui.dlg==='karten'?me:ui.wer;
  if(ui.dlg==='karten'||ui.dlg==='spieler'){const s=g.sp[id];if(!s)return '';const l=W.besitz(g,id),eig=id===me&&mein;t=eig&&!LOKAL?'Deine Karten':`Karten von ${spn(id)}`;
   const schuld=eig&&g.ph==='schuld'&&g.am===me?g.schuld[0].b-s.geld:0;
   b=`<p class="kopfz">${eu(s.geld)} Bargeld, ${eu(W.vermoegen(g,id))} Vermögen${s.frei.length?`, ${s.frei.length===1?'1 Freikarte':s.frei.length+' Freikarten'}`:''}${schuld>0?` <b class="warn">Es fehlen noch ${eu(schuld)}</b>`:''}</p>
   ${l.length?`<div class="kl">${[...W.GRUPPEN,'b','w'].map(a=>{const m=W.inG[a].filter(i=>l.includes(i));return m.length?m.map(i=>this.mini(g,i,eig,frei)).join(''):''}).join('')}</div>`:'<p>Noch keine Grundstücke.</p>'}
   ${eig&&l.length?`<p class="hinw">${g.am===me&&!['wurf','zug','kauf','schuld'].includes(g.ph)||g.am!==me?'Bauen und Hypotheken gehen nur, wenn du dran bist.':W.GRUPPEN.some(a=>W.voll(g,me,a))?`Übrig sind ${W.lager(g).h} Häuser und ${W.lager(g).t} Hotels.`:'Häuser kannst du bauen, sobald dir alle Felder einer Farbe gehören.'}</p>`:''}`}
  else if(ui.dlg==='feld'){t=FELDER[ui.feld].n;b=this.urkunde(g,ui.feld)}
  else if(ui.dlg==='handel'){t=ui.gegen?'Gegenangebot':'Handeln';b=this.handelsfenster(g,frei)}
  return `<div class="dlgh" data-zu></div><div class="dlg ${ui.dlg}" role="dialog" aria-label="${e(t)}"><div class="dk"><h2>${e(t)}</h2><button data-zu aria-label="Schließen">✕</button></div><div class="db">${b}</div></div>`},
 mini(g,i,eig,frei){
  const x=FELDER[i],f=g.feld[i],k=[];if(eig){const darf=frei&&['wurf','zug','kauf','schuld'].includes(g.ph)&&g.am===me;
   if(x.h&&W.voll(g,me,x.a)&&!f.hyp){const gr=W.bauGrund(g,me,i);if(f.h<5)k.push(`<button data-t="bauen" data-i="${i}" title="${e(gr)}" ${darf&&!gr&&['wurf','zug'].includes(g.ph)?'':'disabled'}>${f.h===4?'Hotel':'Haus'} für ${eu(x.h)}</button>`);if(f.h)k.push(`<button class="r" data-t="verkaufe" data-i="${i}" ${darf&&W.verkaufbar(g,me,i)?'':'disabled'}>Verkaufen, +${eu(x.h/2)}</button>`)}
   if(f.hyp)k.push(`<button data-t="ausl" data-i="${i}" ${darf&&g.ph!=='schuld'&&g.sp[me].geld>=W.abloese(i)?'':'disabled'}>Auslösen für ${eu(W.abloese(i))}</button>`);else if(!f.h&&!W.bebaut(g,x.a))k.push(`<button class="r" data-t="hyp" data-i="${i}" ${darf?'':'disabled'}>Hypothek, +${eu(x.p/2)}</button>`)}
  return `<div class="mk ${f.hyp?'hyp':''}"><button class="mb" data-feld="${i}" aria-label="${e(x.n)} ansehen"><span class="ms" style="${grund(x.a)}">${f.h?f.h===5?`<img src="${B('hotel')}" alt="Hotel">`:`<img src="${B('haus')}" alt="Haus">`.repeat(f.h):''}</span><img class="mi" src="${B(x.bild)}" alt=""><b>${e(x.n)}</b><small>${f.hyp?'Hypothek, keine Miete':x.a==='w'?'Miete nach Wurf':'Miete '+eu(W.miete(g,i,0))}</small></button>${k.join('')}</div>`},
 urkunde(g,i){
  const x=FELDER[i],f=g.feld[i],n=x.a==='b'&&f?W.inG.b.filter(k=>W.hat(g,f.o,k)).length:0,z=x.m?[['Miete',x.m[0],0],['mit allen Feldern dieser Farbe',x.m[0]*2,-1],['mit 1 Haus',x.m[1],1],['mit 2 Häusern',x.m[2],2],['mit 3 Häusern',x.m[3],3],['mit 4 Häusern',x.m[4],4],['mit Hotel',x.m[5],5]]:x.a==='b'?[[`1 Bahnhof`,25,1],['2 Bahnhöfe',50,2],['3 Bahnhöfe',100,3],['4 Bahnhöfe',200,4]]:null;
  const jetzt=x.m?f&&!f.hyp?f.h||(W.voll(g,f.o,x.a)?-1:0):null:n&&!f.hyp?n:null,sonder={0:'Wer hier landet oder vorbeikommt, bekommt 200 €.',10:'Hier bist du nur zu Besuch. Gefangene kommen mit einem Pasch, 50 € oder einer Freikarte frei.',20:g.jackpot?`Wer hier landet, bekommt den Topf: ${eu(g.topf)}.`:'Hier passiert nichts.',30:'Wer hier landet, muss sofort ins Gefängnis und bekommt keine 200 €.'}[i];
  return `<div class="ur"><div class="ub">${this.held(i)}</div><div><p class="kopfz">${x.ort?e(x.ort)+'. ':''}${x.p&&x.a!=='s'?`Kaufpreis ${eu(x.p)}. `:''}${W.kaufbar(i)?f?`Gehört ${f.o===me&&!LOKAL?'dir':spn(f.o)}.${f.hyp?' <b class="warn">Mit Hypothek belastet, keine Miete.</b>':''}`:'Noch frei.':''}</p>
  ${z?`<table>${z.map(([t,v,k])=>`<tr class="${k===jetzt?'jetzt':''}"><td>${t}<td>${eu(v)}`).join('')}</table>`:x.a==='w'?'<p>Mit einem Werk zahlt man das 4-Fache der gewürfelten Augen, mit beiden das 10-Fache.</p>':x.a==='s'?`<p>Zahle ${eu(x.p)}.</p>`:x.a==='e'||x.a==='g'?'<p>Wer hier landet, zieht eine Karte.</p>':`<p>${sonder}</p>`}
  ${x.h?`<p class="hinw">Ein Haus kostet ${eu(x.h)}, das Hotel nach vier Häusern noch einmal ${eu(x.h)}. Hypothek ${eu(x.p/2)}.</p>`:''}</div></div>`},
 handelsfenster(g,frei){
  const h=handelU,wer=W.lebt(g).filter(p=>p!==me);if(!h)return '';
  const seite=(k,id,t)=>{const x=h[k],s=g.sp[id],l=W.besitz(g,id);return `<div class="hs"><h3>${t}</h3><p>${spn(id)} hat ${eu(s.geld)}</p><div class="hg">${[-100,-10].map(n=>`<button data-hg="${k}" data-n="${n}" ${x.geld?'':'disabled'} aria-label="${-n} weniger">−${-n}</button>`).join('')}<b>${eu(x.geld)}</b>${[10,100].map(n=>`<button data-hg="${k}" data-n="${n}" ${x.geld<s.geld?'':'disabled'} aria-label="${n} mehr">+${n}</button>`).join('')}</div>
   <div class="hf">${l.map(i=>{const zu=W.bebaut(g,FELDER[i].a);return `<button data-hf="${k}" data-i="${i}" aria-pressed="${x.f.includes(i)}" style="--c:${GF[FELDER[i].a][0]}" ${zu?'disabled title="Verkaufe zuerst die Häuser dieser Farbe."':''}>${e(FELDER[i].n)}${g.feld[i].hyp?' <small>Hypothek</small>':''}</button>`}).join('')||'<p class="hinw">Keine Grundstücke</p>'}${s.frei.length?`<button data-hk="${k}" aria-pressed="${!!x.k}">Gefängnis-Freikarte</button>`:''}</div></div>`};
  const ok=W.handelOk(g,{von:me,...h});
  return `${wer.length>1&&!ui.gegen?`<div class="hw">${wer.map(p=>`<button data-hw="${p}" aria-pressed="${h.an===p}">${face(S.pl.find(q=>q.id===p)?.f||0)}${spn(p)}</button>`).join('')}</div>`:''}<div class="hh">${seite('gib',me,'Du gibst')}${seite('nimm',h.an,'Du bekommst')}</div><div class="kns"><button class="kn g" data-hok ${ok&&frei?'':'disabled'}>${ui.gegen?'Gegenangebot senden':`${spn(h.an)} anbieten`}</button></div>`},

 /* ---------- Bedienung ---------- */
 klick(b,d){
  const g=S.g;if(!g)return;const t=d.t;
  if('zu'in d){ui.dlg=null;return draw()}
  if(d.dlg){if(d.dlg==='handel'){ui.gegen=0;handelU=leerH(ui.wer&&W.lebt(g).includes(ui.wer)&&ui.wer!==me?ui.wer:W.lebt(g).find(p=>p!==me))}if(d.wer)ui.wer=d.wer;ui.dlg=d.dlg;return draw()}
  if(d.feld){ui.dlg='feld';ui.feld=+d.feld;return draw()}
  if('gegen'in d){const h=g.handel;ui.gegen=1;handelU={an:h.von,gib:structuredClone(h.nimm),nimm:structuredClone(h.gib)};ui.dlg='handel';return draw()}
  if('pleite'in d){if(!ui.sure){ui.sure=1;return draw()}return sende({t:'pleite'})}
  if(d.biete)return sende({t:'biete',b:+d.biete});
  if(handelU){const h=handelU;
   if(d.hw){handelU={...h,an:d.hw,nimm:{geld:0,f:[],k:0}};return draw()}
   if(d.hg){const x=h[d.hg],s=g.sp[d.hg==='gib'?me:h.an];x.geld=Math.max(0,Math.min(s.geld,x.geld+ +d.n));return draw()}
   if(d.hf){const x=h[d.hf],i=+d.i;x.f=x.f.includes(i)?x.f.filter(k=>k!==i):[...x.f,i];return draw()}
   if(d.hk){h[d.hk].k=h[d.hk].k?0:1;return draw()}
   if('hok'in d){ui.dlg=null;return sende({t:ui.gegen?'gegen':'handel',an:h.an,gib:h.gib,nimm:h.nimm})}}
  if(t)sende({t,...(d.i?{i:+d.i}:{})})},
 nach(){
  const g=S.g;passend();brettNeu(g);
  if(Zug.start)Zug.spiele(g);else if(!Zug.laeuft){Zug.stelle(g);if(!Zug.konto||Zug.kr!==S.rd){Zug.kr=S.rd;Zug.konto=null}Zug.geld()}
  const ort=g.nr+'|'+S.rd+eng();if(!Zug.laeuft&&this.ort!==ort){const erst=!this.ort;this.ort=ort;const p=g.sp[g.ph==='aukt'?W.jetzt(g):g.am]?.pos;if(p!=null){const[x,y]=g.ph==='aukt'?platz(g.auk.f):platz(p);Zug.kamera(x,y,!erst)}}
  const l=$('wurf');if(l&&Zug.laeuft&&!l.dataset.an){l.dataset.an=1}}
});
// Rückblick auf dem Siegerbildschirm
document.addEventListener('click',ev=>{if(S?.phase!=='end')return;const t=ev.target;if(t.closest?.('[data-rueck]')){ui.rueck=1;draw()}else if(t.closest?.('[data-rzu]')){ui.rueck=0;draw()}});
function rueckblick(r){
 const w=r.wer,V=r.v,n=V.length,hoch=Math.max(1000,...V.flatMap(z=>z.slice(1))),st=[200,250,500,1000,2000,2500,5000,10000].find(s=>hoch/s<=5)||20000,oben=Math.ceil(hoch/st)*st,X=i=>96+i*(664/(n-1)),Y=v=>250-v/oben*225,nm=id=>e(w.find(p=>p.id===id)?.n||'Jemand'),ort=(f,t,b,z)=>`<div class="rk"><img src="${B(FELDER[f].bild)}" alt=""><small>${t}</small><b>${b}</b><span>${z}</span></div>`,a=r.top[0],m=r.max;
 return `<div class="rh" data-rzu></div><div class="rw" role="dialog" aria-label="Rückblick"><div class="dk"><h2>Rückblick</h2><button data-rzu aria-label="Schließen">✕</button></div>
 <div class="rz">${a?ort(a.f,'Bestes Feld',e(FELDER[a.f].n),`brachte ${eu(a.b)} Miete`):''}${m?ort(m.f,'Höchste Miete',eu(m.b),`${nm(m.von)} an ${nm(m.an)}, ${e(FELDER[m.f].n)}${m.h===5?' mit Hotel':m.h?` mit ${m.h===1?'1 Haus':m.h+' Häusern'}`:''}`):''}<div class="rk ohne"><small>Gespielt</small><b>${r.r===1?'1 Runde':r.r+' Runden'}</b>${r.top.slice(1).map(q=>`<span>${e(FELDER[q.f].n)}: ${eu(q.b)} Miete</span>`).join('')}</div></div>
 <h3>Vermögen im Lauf der Partie</h3><svg class="rv" viewBox="0 0 780 285" role="img" aria-label="Vermögen je Runde">${Array.from({length:Math.round(oben/st)+1},(_,k)=>`<path d="M96 ${Y(k*st)}H760" class="gl"/><text x="86" y="${Y(k*st)+5}" text-anchor="end">${zahl(k*st)}</text>`).join('')}<text x="96" y="277">Runde ${V[0][0]}</text><text x="760" y="277" text-anchor="end">Runde ${V[n-1][0]}</text>${w.map((p,j)=>{const tot=V.findIndex((z,i)=>i&&!z[j+1]),l=tot<0?V:V.slice(0,tot+1);return `<polyline points="${l.map((z,i)=>X(i).toFixed(1)+','+Y(z[j+1]).toFixed(1)).join(' ')}" stroke="${SF[j]}"/><circle cx="${X(l.length-1)}" cy="${Y(l.at(-1)[j+1])}" r="6" fill="${SF[j]}"/>`}).join('')}</svg>
 <ul class="rl">${w.map((p,j)=>`<li style="--f:${SF[j]}">${face(p.f)}<b>${e(p.n)}</b><span>${V[n-1][j+1]?eu(Math.round(V[n-1][j+1])):'pleite'}</span></li>`).join('')}</ul></div>`}
const KRONE='<svg viewBox="0 0 120 90"><path d="M8 24l26 22L60 8l26 38 26-22-10 52H18Z" fill="#ffd23f"/><path d="M60 8l26 38 26-22-10 52H60Z" fill="#f5a916"/><path d="M18 80h84v8H18Z" fill="#ffd23f"/><circle cx="60" cy="58" r="8" fill="#e5483f"/><circle cx="34" cy="60" r="5" fill="#4fbcff"/><circle cx="86" cy="60" r="5" fill="#4fbcff"/></svg>';
// Bühne in den Bildschirm einpassen
function passend(){const b=document.querySelector('.buehne');if(!b)return;const n=eng();
 if(n){b.style.transform='';const f=$('fenster'),k=Math.max(.52,Math.min(.8,innerWidth/760)),z=f.firstElementChild;f.dataset.k=k;z.style.width=1920*k+'px';z.style.height=1125*k+'px';$('brett').style.transform=`scale(${k})`}
 else{const k=Math.min(innerWidth/1920,innerHeight/1080);b.style.transform=`translate(${(innerWidth-1920*k)/2}px,${(innerHeight-1080*k)/2}px) scale(${k})`;const z=$('fenster').firstElementChild;z.style.width=z.style.height='';$('brett').style.transform=''}}
let warEng=eng();addEventListener('resize',()=>{if(S?.phase!=='play'||!S.g)return;if(warEng!==eng()){warEng=eng();draw()}passend()});
// Klick auf ein Feld öffnet seine Karte, mit der Maus darüber erscheint sie klein
document.addEventListener('click',ev=>{const t=ev.target;if(S?.phase!=='play'||!S.g)return;if(t.closest?.('[data-zu]')&&!t.closest('button')){ui.dlg=null;return draw()}const gr=t.closest?.('[data-gross]');if(gr){ui.gross=+gr.dataset.gross;draw();const b=document.querySelector('.gb');if(b)b.scrollLeft=(b.scrollWidth-b.clientWidth)/2;return}if(ui.gross!=null&&t.closest?.('.gv')&&(t.closest('[data-gzu]')||!t.closest('.gr'))){ui.gross=null;return draw()}const f=t.closest?.('polygon[data-feld]');if(f){ui.dlg='feld';ui.feld=+f.dataset.feld;draw()}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&ui.gross!=null){ui.gross=null;return draw()}if(ev.key==='Escape'&&ui.rueck){ui.rueck=0;return draw()}if(ev.key==='Escape'&&ui.dlg){ui.dlg=null;draw()}});
document.addEventListener('pointerover',ev=>{
 const el=$('tipp');if(!el||ev.pointerType!=='mouse')return;const f=ev.target.closest?.('polygon[data-feld]');if(!f||!S?.g||Zug.laeuft){el.hidden=true;return}
 const i=+f.dataset.feld,x=FELDER[i],g=S.g,b=g.feld[i],{c,r}=FELDP[i],[px,py]=XY(c+.5,r+.5),m=b&&!b.hyp?x.a==='w'?'Miete nach Wurf':'Miete '+eu(W.miete(g,i,0)):'';
 el.innerHTML=`<div style="${grund(x.a)}">${e(x.n)}</div>${x.bild?`<img src="${B(x.bild)}" alt="">`:''}<p>${W.kaufbar(i)?b?`<b>${b.o===me&&!LOKAL?'Gehört dir':'Gehört '+spn(b.o)}</b>${b.hyp?'Hypothek, keine Miete':m}${b.h?b.h===5?', Hotel':b.h===1?', 1 Haus':`, ${b.h} Häuser`:''}`:`<b>Frei für ${eu(x.p)}</b>${x.m?'Miete ab '+eu(x.m[0]):''}`:x.a==='s'?`<b>Zahle ${eu(x.p)}</b>`:x.a==='e'||x.a==='g'?'<b>Zieh eine Karte</b>':'<b>Klick für mehr</b>'}</p>`;
 el.hidden=false;const li=px>960;el.style.left=Math.max(8,Math.min(1652,li?px-370:px+110))+'px';el.style.top=Math.max(8,Math.min(700,py-130))+'px'});
// Bilder schon im Einstellungsfenster laden, damit das Brett sofort dasteht
for(const n of['brett','haus','hotel',...[1,2,3,4,5,6].flatMap(k=>['w0'+k,'w1'+k])])new Image().src=B(n);
