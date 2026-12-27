// Weltkarte zum Ziehen und Zoomen. Grenzen: Natural Earth (gemeinfrei), Paket world-atlas (Lizenz siehe LIZENZ-Karte.txt).
const Karte=(()=>{
 const R=Math.PI/180,px=l=>(l+180)/360*1000,py=b=>{b=Math.max(-85,Math.min(85,b))*R;return(1-Math.log(Math.tan(b)+1/Math.cos(b))/Math.PI)/2*1000};
 const lon=x=>x/1000*360-180,lat=y=>Math.atan(Math.sinh(Math.PI*(1-2*y/1000)))/R;
 let el=null,cv,c,W=0,HH=0,k=1,x0=0,y0=0,land=null,laden=null,bild=0,pins=[],klick=null,fehler=false;
 // TopoJSON entpacken: Bögen sind als Differenzen gespeichert
 function lade(){return laden??=fetch('welt.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(t=>{
  const[sx,sy]=t.transform.scale,[tx,ty]=t.transform.translate,arcs=t.arcs.map(a=>{let x=0,y=0;return a.map(p=>{x+=p[0];y+=p[1];return[px(x*sx+tx),py(y*sy+ty)]})});
  land=[];
  for(const g of t.objects.countries.geometries)for(const poly of g.type==='Polygon'?[g.arcs]:g.type==='MultiPolygon'?g.arcs:[]){
   if(g.id==='010')continue; // ohne Antarktis
   const p=new Path2D;let a=1e9,b=1e9,d=-1e9,f=-1e9;
   // Länder über der Datumsgrenze (Russland, Fidschi) am Stück zeichnen und am anderen Kartenrand wiederholen
   for(const ring of poly){let v=null,um=0;for(const i of ring){const arc=i<0?[...arcs[~i]].reverse():arcs[i];for(const[x0,y]of arc){let x=x0+um;if(v!=null&&Math.abs(x-v)>500){um+=x<v?1000:-1000;x=x0+um}v==null?p.moveTo(x,y):p.lineTo(x,y);v=x;a=Math.min(a,x);d=Math.max(d,x);b=Math.min(b,y);f=Math.max(f,y)}}p.closePath()}
   land.push({p,a,b,d,f});
   for(const s of [d>1000&&-1000,a<0&&1000])if(s){const w=new Path2D;w.addPath(p,new DOMMatrix([1,0,0,1,s,0]));land.push({p:w,a:a+s,b,d:d+s,f})}}
  male()}).catch(()=>{laden=null;fehler=true;male()})}
 const minK=()=>Math.max(W/1000,HH/760);
 function grenzen(){k=Math.max(minK(),Math.min(k,260));x0=Math.max(0,Math.min(x0,1000-W/k));y0=Math.max(70,Math.min(y0,Math.max(70,830-HH/k)))}
 function male(){if(bild||!el)return;bild=requestAnimationFrame(()=>{bild=0;if(!el||!W)return;const q=devicePixelRatio||1;
  c.setTransform(1,0,0,1,0,0);c.fillStyle='#0c2766';c.fillRect(0,0,cv.width,cv.height);
  if(!land){c.fillStyle='#cfe0ff';c.font=`600 ${18*q}px Outfit,sans-serif`;c.textAlign='center';c.fillText(fehler?'Die Karte konnte nicht geladen werden. Lade die Seite neu.':'Karte wird geladen …',cv.width/2,cv.height/2);return}
  c.setTransform(k*q,0,0,k*q,-x0*k*q,-y0*k*q);c.fillStyle='#2a52a8';c.strokeStyle='#7ea2ee';c.lineWidth=1.1/k;c.lineJoin='round';
  for(const l of land){if(l.d<x0||l.a>x0+W/k||l.f<y0||l.b>y0+HH/k)continue;c.fill(l.p);c.stroke(l.p)}
  const z=pins.find(p=>p.ziel);if(z){c.strokeStyle='#fff';c.lineWidth=2.4/k;c.setLineDash([3/k,7/k]);c.lineCap='round';for(const p of pins)if(!p.ziel){c.beginPath();c.moveTo(px(p.o[0]),py(p.o[1]));c.lineTo(px(z.o[0]),py(z.o[1]));c.stroke()}c.setLineDash([]);
   c.fillStyle='#ff7a6655';c.beginPath();c.arc(px(z.o[0]),py(z.o[1]),17/k,0,7);c.fill();c.fillStyle='#ff7a66';c.strokeStyle='#fff';c.lineWidth=3/k;c.beginPath();c.arc(px(z.o[0]),py(z.o[1]),8/k,0,7);c.fill();c.stroke()}
  for(const p of pins)p.n.style.transform=`translate(${(px(p.o[0])-x0)*k}px,${(py(p.o[1])-y0)*k}px)`;
 })}
 function groesse(){if(!el)return;const r=el.getBoundingClientRect();if(!r.width)return;const mx=x0+W/k/2,my=y0+HH/k/2,neu=!W;W=r.width;HH=r.height;const q=devicePixelRatio||1;cv.width=W*q;cv.height=HH*q;if(!neu){x0=mx-W/k/2;y0=my-HH/k/2}else if(wunsch)return rahmen(wunsch);grenzen();male()}
 function zoom(f,mx=W/2,my=HH/2){const x=x0+mx/k,y=y0+my/k;k=Math.max(minK(),Math.min(k*f,260));x0=x-mx/k;y0=y-my/k;grenzen();male()}
 let wunsch=null;
 // Ausschnitt so wählen, dass alle Punkte [Länge,Breite] mit Rand zu sehen sind
 function rahmen(l){wunsch=l;groesse();if(!W)return;const X=l.map(o=>px(o[0])),Y=l.map(o=>py(o[1])),a=Math.min(...X),b=Math.max(...X),d=Math.min(...Y),f=Math.max(...Y);
  k=Math.max(minK(),Math.min((W-190)/Math.max(b-a,14),(HH-150)/Math.max(f-d,14)));x0=(a+b)/2-W/k/2;y0=(d+f)/2-HH/k/2;grenzen();male()}
 function bau(){
  el=document.createElement('div');el.id='karte';el.setAttribute('data-fest','');cv=document.createElement('canvas');el.append(cv);c=cv.getContext('2d');
  const z=document.createElement('div');z.className='zoom';z.innerHTML='<button type="button" aria-label="Vergrößern">+</button><button type="button" aria-label="Verkleinern">−</button>';el.append(z);
  z.children[0].onclick=()=>zoom(1.7);z.children[1].onclick=()=>zoom(1/1.7);
  const f=new Map;let weit=0,start=null,mehr=false;const ort=ev=>{const r=el.getBoundingClientRect();return[ev.clientX-r.left,ev.clientY-r.top]};
  el.addEventListener('pointerdown',ev=>{if(ev.target.closest('.zoom')||ev.button)return;f.set(ev.pointerId,ort(ev));if(f.size===1){weit=0;mehr=false;start=ort(ev)}else mehr=true;try{el.setPointerCapture(ev.pointerId)}catch{}});
  el.addEventListener('pointermove',ev=>{const v=f.get(ev.pointerId);if(!v)return;const p=ort(ev);
   if(f.size===1){weit=Math.max(weit,Math.hypot(p[0]-start[0],p[1]-start[1]));if(weit>6){x0-=(p[0]-v[0])/k;y0-=(p[1]-v[1])/k;grenzen();male()}}
   else if(f.size===2){const o=[...f].find(x=>x[0]!==ev.pointerId)[1],a=Math.hypot(v[0]-o[0],v[1]-o[1]),b=Math.hypot(p[0]-o[0],p[1]-o[1]);if(a>5)zoom(b/a,(p[0]+o[0])/2,(p[1]+o[1])/2)}
   f.set(ev.pointerId,p)});
  const weg=ev=>{if(!f.delete(ev.pointerId))return;if(ev.type==='pointerup'&&!f.size&&!mehr&&weit<=6&&klick){const p=ort(ev);klick([lon(x0+p[0]/k),lat(y0+p[1]/k)])}};
  el.addEventListener('pointerup',weg);el.addEventListener('pointercancel',weg);
  el.addEventListener('wheel',ev=>{ev.preventDefault();const p=ort(ev);zoom(Math.exp(-Math.max(-120,Math.min(120,ev.deltaY))*.0028),p[0],p[1])},{passive:false});
  new ResizeObserver(groesse).observe(el);lade();
 }
 return{
  // Hängt die Karte in den Platzhalter der neu gezeichneten Seite
  ein(platz,beiKlick){if(!el)bau();klick=beiKlick;if(platz&&platz!==el){platz.replaceWith(el);groesse()}if(fehler&&!laden){fehler=false;lade()}},
  rahmen,
  setze(l){for(const p of pins)p.n.remove();pins=l.map(p=>{const n=document.createElement('div');n.className='nadel'+(p.ziel?' ziel':'');n.innerHTML=`<div>${p.html}</div><i></i>`;el.append(n);return{...p,n}});male()},
  punkt:o=>[(px(o[0])-x0)*k,(py(o[1])-y0)*k]
 };
})();
