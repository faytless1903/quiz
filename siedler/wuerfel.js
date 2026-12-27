// Siedler: Würfel rollen in der Bildschirmmitte, danach steht die Summe groß da. Liegt über der Seite und stört keine Klicks.
// Die Würfel oben rechts bleiben verborgen, bis die Würfel liegen (Klasse „rollt“ am body).
const WuerfelShow=(()=>{
 const SEITE=['rotateY(0deg)','rotateY(90deg)','rotateX(90deg)','rotateX(-90deg)','rotateY(-90deg)','rotateY(180deg)'],DREH=[[0,0],[0,-90],[-90,0],[90,0],[0,90],[0,180]];
 const symbol=k=>`<svg viewBox="-56 -56 112 112" aria-hidden="true">${SYMBOLE[k==='schiff'?'barbar':k]}</svg>`;
 let zeiten=[],el=null;
 const weg=()=>{zeiten.forEach(clearTimeout);zeiten=[];el?.remove();el=null;document.body.classList.remove('rollt')};
 const wuerfel=(seiten,z,cl)=>`<div class="w3 ${cl}"><div class="w3k" data-z="${z}">${seiten.map((s,i)=>`<i style="transform:${SEITE[i]} translateZ(calc(var(--g)/2));${s[1]?`background:${s[1]}`:''}">${s[0]}</i>`).join('')}</div></div>`;
 function zeig(g,wer){
  weg();const[a,b]=g.wurf,n=a+b,ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches,rollen=ruhig?0:950;
  const zahlen=w=>[1,2,3,4,5,6].map(x=>[w?augen(x).replace(DUNKEL,'#fff'):augen(x)]),er=g.sr&&['schiff','wiss','schiff','hand','schiff','poli'];
  const text=n===7?(g.sr&&!g.angriffe?'Der Räuber wartet noch':'Der Räuber kommt!'):'';
  el=document.createElement('div');el.className='wshow';el.setAttribute('role','status');
  el.innerHTML=`<div class="wbox"><p>${wer}</p><div class="wreihe">${wuerfel(zahlen(g.sr),a-1,g.sr?'rot':'')}${wuerfel(zahlen(),b-1,g.sr?'gelb':'')}${er?wuerfel(er.map(k=>[symbol(k),FKF[k]||DUNKEL]),er.indexOf(g.ereignis),'erg'):''}</div><div class="wsum ${n===7?'sieben':''}"><b>${n}</b>${text?`<span>${text}</span>`:''}</div></div>`;
  document.body.append(el);
  el.querySelectorAll('.w3k').forEach((k,i)=>{const[x,y]=DREH[+k.dataset.z],ziel=`rotateX(${x}deg) rotateY(${y}deg)`;k.style.transform=ziel;if(ruhig)return;
   k.animate([{transform:`rotateX(${x+720+i*90}deg) rotateY(${y-900}deg)`},{transform:ziel}],{duration:rollen-120+i*60,easing:'cubic-bezier(.16,.7,.3,1)'});
   k.parentNode.animate([{transform:`translate(${(i-1)*160-120}px,-46vh) scale(.6)`,opacity:0},{transform:'translate(0,0)',opacity:1,offset:.42,easing:'ease-out'},{transform:'translate(0,-38px)',offset:.62,easing:'ease-in'},{transform:'translate(0,0)',offset:.82,easing:'ease-out'},{transform:'translate(0,-8px)',offset:.91},{transform:'translate(0,0)'}],{duration:rollen-120+i*60,easing:'ease-in'})});
  if(rollen)document.body.classList.add('rollt');
  const spaeter=(f,ms)=>zeiten.push(setTimeout(f,ms));
  spaeter(()=>{el.classList.add('liegt');document.body.classList.remove('rollt')},rollen);
  spaeter(()=>el.classList.add('fort'),rollen+(n===7?1700:1400));spaeter(weg,rollen+(n===7?2000:1700));
 }
 return{zeig,weg}})();
