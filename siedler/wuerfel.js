// Siedler: Einblendungen in der Bildschirmmitte, eine nach der anderen: wer dran ist, dann rollen die Würfel,
// dann Summe und Erträge. Sie liegen über der Seite, Klicks gehen hindurch.
// Die Würfel oben rechts bleiben verborgen, bis die Würfel liegen (Klasse „rollt“ am body).
const Einblendung=(()=>{
 const SEITE=['rotateY(0deg)','rotateY(90deg)','rotateX(90deg)','rotateX(-90deg)','rotateY(-90deg)','rotateY(180deg)'],DREH=[[0,0],[0,-90],[-90,0],[90,0],[0,90],[0,180]];
 const symbol=k=>`<svg viewBox="-56 -56 112 112" aria-hidden="true">${SYMBOLE[k==='schiff'?'barbar':k]}</svg>`;
 let zeiten=[],el=null,seit=0,art='',schlange=[];
 const ruhig=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,spaeter=(f,ms)=>zeiten.push(setTimeout(f,ms));
 const raeume=()=>{zeiten.forEach(clearTimeout);zeiten=[];el?.remove();el=null;art=''};
 const naechste=()=>{raeume();const f=schlange.shift();if(f)f();else document.body.classList.remove('rollt')};
 const auf=(html,cl)=>{el=document.createElement('div');el.className='wshow '+cl;el.setAttribute('role','status');el.innerHTML=html;document.body.append(el);seit=Date.now()};
 const ende=ms=>{spaeter(()=>el.classList.add('fort'),ms);spaeter(naechste,ms+260)};
 // Kommt viel auf einmal, zählt nur das Neueste. Ein Wurf kürzt die Anzeige „ist dran“ ab.
 function dazu(f,wurf){if(schlange.length>1)schlange=[];schlange.push(f);if(!el)return naechste();if(wurf&&art==='zug'){zeiten.forEach(clearTimeout);zeiten=[];spaeter(naechste,Math.max(0,350-(Date.now()-seit)))}}
 const zug=(text,ich,bild,unter)=>dazu(()=>{auf(`<div class="wzug ${ich?'ich':''}">${bild}<b>${text}</b>${unter?`<span>${unter}</span>`:''}</div>`,'');art='zug';ende(ich?900:600)});
 const wuerfel=(seiten,z,cl)=>`<div class="w3 ${cl}"><div class="w3k" data-z="${z}">${seiten.map((s,i)=>`<i style="transform:${SEITE[i]} translateZ(calc(var(--g)/2));${s[1]?`background:${s[1]}`:''}">${s[0]}</i>`).join('')}</div></div>`;
 const wurf=(g,wer,ertrag,liegt)=>{document.body.classList.add('rollt');dazu(()=>zeig(g,wer,ertrag,liegt),true)};
 function zeig(g,wer,ertrag,liegt){
  const[a,b]=g.wurf,n=a+b,still=ruhig(),rollen=still?0:650;
  const zahlen=w=>[1,2,3,4,5,6].map(x=>[w?augen(x).replace(DUNKEL,'#fff'):augen(x)]),er=g.sr&&['schiff','wiss','schiff','hand','schiff','poli'];
  const text=n===7?(g.sr&&!g.angriffe?'Der Räuber wartet noch':'Der Räuber kommt!'):'';
  auf(`<div class="wbox"><p>${wer}</p><div class="wreihe">${wuerfel(zahlen(g.sr),a-1,g.sr?'rot':'')}${wuerfel(zahlen(),b-1,g.sr?'gelb':'')}${er?wuerfel(er.map(k=>[symbol(k),FKF[k]||DUNKEL]),er.indexOf(g.ereignis),'erg'):''}</div><div class="wsum ${n===7?'sieben':''}"><b>${n}</b>${text?`<span>${text}</span>`:''}</div>${ertrag?`<div class="wertrag">${ertrag}</div>`:''}</div>`,'');art='wurf';
  el.querySelectorAll('.w3k').forEach((k,i)=>{const[x,y]=DREH[+k.dataset.z],ziel=`rotateX(${x}deg) rotateY(${y}deg)`;k.style.transform=ziel;if(still)return;
   k.animate([{transform:`rotateX(${x+720+i*90}deg) rotateY(${y-900}deg)`},{transform:ziel}],{duration:rollen-120+i*60,easing:'cubic-bezier(.16,.7,.3,1)'});
   k.parentNode.animate([{transform:`translate(${(i-1)*160-120}px,-46vh) scale(.6)`,opacity:0},{transform:'translate(0,0)',opacity:1,offset:.42,easing:'ease-out'},{transform:'translate(0,-38px)',offset:.62,easing:'ease-in'},{transform:'translate(0,0)',offset:.82,easing:'ease-out'},{transform:'translate(0,-8px)',offset:.91},{transform:'translate(0,0)'}],{duration:rollen-120+i*60,easing:'ease-in'})});
  if(!still)window.Klang?.spiel('wuerfel');
  spaeter(()=>{el.classList.add('liegt');document.body.classList.remove('rollt');if(ertrag.includes('chs')||ertrag.includes('frei'))window.Klang?.spiel('ertrag');liegt?.()},rollen);
  ende(rollen+(ertrag.includes('chs')||ertrag.includes('frei')?1150:n===7?1000:700));
 }
 // Wer schon weiterspielen will: Ein Klick schließt den fertigen Wurf
 addEventListener('pointerdown',()=>{if(el?.classList.contains('liegt')||art==='zug')naechste()});
 // Kurze Meldung oben, etwa wenn einem etwas gestohlen wurde. Sie wartet nicht auf die Würfel und hält niemanden auf.
 let hz;function hinweis(html,cl=''){document.querySelector('.whin')?.remove();clearTimeout(hz);const h=document.createElement('div');h.className='whin '+cl;h.setAttribute('role','status');h.innerHTML=html;document.body.append(h);hz=setTimeout(()=>{h.classList.add('fort');setTimeout(()=>h.remove(),300)},4200)}
 // Karten fliegen von einer Stelle zur anderen. l: [{von:[x,y],zu:()=>[x,y],bild,an}], an läuft bei der Ankunft.
 function flug(l){const still=ruhig();l.forEach((f,i)=>{const zu=f.zu?.();if(still||!f.von||!zu)return f.an?.();
  const k=document.createElement('div');k.className='wflug';k.innerHTML=f.bild;k.style.left=f.von[0]+'px';k.style.top=f.von[1]+'px';document.body.append(k);const x=zu[0]-f.von[0],y=zu[1]-f.von[1];
  const a=k.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:0},{transform:'translate(-50%,-50%) scale(1.25)',opacity:1,offset:.22},{transform:`translate(calc(-50% + ${x*.45}px),calc(-50% + ${y*.45-34}px)) scale(1.15)`,opacity:1,offset:.6},{transform:`translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) scale(.8)`,opacity:1}],{duration:680,delay:Math.min(i,7)*85,easing:'ease-in-out',fill:'both'});
  const fertig=()=>{if(!k.isConnected)return;k.remove();f.an?.()};a.onfinish=fertig;setTimeout(fertig,1700)})}
 return{zug,wurf,hinweis,flug,an:()=>!!el}})();
