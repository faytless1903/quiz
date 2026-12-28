// „Frage melden“: Fähnchen oben in der Leiste, sobald die Lösung zu sehen ist. Braucht vorher huelle.js.
// Jedes Spiel sagt über window.meldeFrage(), worum es gerade geht: {k: eindeutige Runde, f: Frage, l: Lösung, ohne: keine eigene Antwort anbieten, wort: es geht nur um ein Wort} oder null.
// Gespeichert wird in der Tabelle „meldungen“ im Supabase-Projekt Quiz. Die Website darf dort nur eintragen, nicht lesen. Namen gehen nicht mit.
const Melden=(()=>{
 const URL_=window.MELDE_URL||'https://qyqiijnfuakxqhtilivk.supabase.co/rest/v1/meldungen',ORT=location.pathname.replace(/index\.html$/,'').split('/').filter(Boolean).pop();
 const GR={falsch:'Antwort ist falsch',auch_richtig:'Meine Antwort war auch richtig',unklar:'Frage ist unklar',schwierigkeit:'Zu leicht oder zu schwer'},WO={unpassend:'Wort passt nicht',unklar:'Wort ist unklar',schwierigkeit:'Zu leicht oder zu schwer'};
 const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),kurz=(s,n)=>String(s??'').replace(/\s+/g,' ').trim().slice(0,n);
 let eigen={k:'',l:[]},weg=new Set,box=null,jetzt=null;
 const frage=()=>{if(TV)return null;try{const x=window.meldeFrage?.();return x&&x.l!=null&&x.l!==''?x:null}catch{return null}},id=x=>x.f+'|'+x.l;
 // Merkt sich, was hier zu dieser Frage getippt wurde
 function merke(k,t){t=kurz(t,40);if(!t)return;if(eigen.k!==k)eigen={k,l:[]};if(!eigen.l.includes(t))eigen.l.push(t)}
 const knopf=()=>{const x=frage();if(!x)return '';const da=weg.has(id(x));return `<button type="button" id="b-melden" class="fahne ${da?'da':''}" ${da?'disabled':''} aria-label="${da?'Frage ist gemeldet':'Frage melden'}" title="${da?'Gemeldet':'Frage melden'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4c5-3 8 3 14 0v10c-6 3-9-3-14 0"/></svg></button>`};
 document.head.insertAdjacentHTML('beforeend',`<style>
.fahne{flex:none;order:98;width:50px;min-height:50px;padding:0;border:0;display:inline-grid;place-items:center;border-radius:14px;background:#fff;color:#12357f;cursor:pointer}.fahne svg{width:26px;height:26px}.fahne.da{background:#ff9c8c;color:#0c2459;opacity:1}
#meldebox{position:fixed;z-index:60;width:min(330px,calc(100vw - 16px));background:#fff;color:#12357f;border-radius:20px;padding:18px;display:grid;gap:9px;box-shadow:0 14px 34px #04102eaa;font:600 17px/1.3 Outfit,"Segoe UI",sans-serif}
#meldebox b{font-size:21px;font-weight:800}#meldebox p{margin:-4px 0 3px;font-size:15px;color:#4a5f8f;overflow-wrap:anywhere}#meldebox button{background:#e6eeff;color:#12357f;border:0;border-radius:12px;min-height:46px;padding:9px 14px;font:inherit;text-align:left;cursor:pointer}#meldebox button:hover{background:#d3e0ff}#meldebox small{display:block;font-size:14px;color:#4a5f8f;overflow-wrap:anywhere}
@media(max-width:800px){.fahne{width:44px;min-height:44px}.bar .fahne{order:1}}</style>`);
 const zu=()=>{box?.remove();box=null};
 function auf(b){
  jetzt=frage();if(!jetzt)return;const r=b.getBoundingClientRect(),t=!jetzt.ohne&&!jetzt.wort&&eigen.k===jetzt.k?kurz(eigen.l.join(' / '),80):'';jetzt={...jetzt,t};
  box=document.createElement('div');box.id='meldebox';box.setAttribute('role','dialog');box.setAttribute('aria-label','Frage melden');
  box.innerHTML=`<b>Was stimmt nicht?</b><p>${esc(kurz(jetzt.titel||jetzt.f,70))}: ${esc(kurz(jetzt.l,60))}</p>${Object.entries(jetzt.wort?WO:GR).filter(([g])=>g!=='auch_richtig'||t).map(([g,x])=>`<button type="button" data-grund="${g}">${x}${g==='auch_richtig'?`<small>${esc(t)}</small>`:''}</button>`).join('')}`;
  document.body.append(box);box.style.left=Math.max(8,Math.min(r.right-box.offsetWidth,innerWidth-box.offsetWidth-8))+'px';box.style.top=Math.max(8,Math.min(r.bottom+8,innerHeight-box.offsetHeight-8))+'px';box.querySelector('button').focus({preventScroll:true})}
 async function sende(grund){
  const x=jetzt,d=box,sag=t=>{if(d.isConnected)d.innerHTML=`<b>${t}</b>`};sag('Wird gesendet …');
  try{
   const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json',apikey:SUPABASE_KEY,Prefer:'return=minimal'},body:JSON.stringify({spiel:ORT,frage:kurz(x.f,400),loesung:kurz(x.l,400),grund,antwort:grund==='auch_richtig'?x.t:''})});if(!r.ok)throw 0;
   weg.add(id(x));const b=document.getElementById('b-melden');if(b&&frage()&&id(frage())===id(x))b.outerHTML=knopf();sag('Danke, ist notiert.');
  }catch{sag('Das hat nicht geklappt. Versuch es gleich noch einmal.')}
  setTimeout(()=>{if(box===d)zu()},2200)}
 document.addEventListener('click',ev=>{const b=ev.target.closest?.('#b-melden'),g=ev.target.closest?.('#meldebox [data-grund]');
  if(b){ev.stopPropagation();const da=!!box;zu();if(!da)auf(b)}else if(g){ev.stopPropagation();sende(g.dataset.grund)}else if(!ev.target.closest?.('#meldebox'))zu()},true);
 for(const t of['keydown','keyup'])addEventListener(t,ev=>{if(!box)return;if(ev.key==='Escape')zu();if(ev.target.closest?.('#meldebox'))ev.stopPropagation()},true); // damit die Leertaste nicht nebenbei buzzert
 return{knopf,merke};
})();
window.Melden=Melden;
