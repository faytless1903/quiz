// Spieltöne mit Lautstärkeregler. Braucht vorher huelle.js. Schach hat keine Töne. Im Song-Quiz regelt derselbe Knopf auch die Musik, siehe tonNeu dort.
// Alle Töne kommen aus der Lobby-Seite, die Spiele im Rahmen reichen nur weiter. So reicht ein Klick, damit der Browser Ton erlaubt.
// Einen Ton für ein neues Spiel ergänzen: unten bei REGEL einen Eintrag mit dem key des Spiels anlegen.
const Klang=(()=>{
 const oben=typeof Q!=='undefined'&&Q&&parent.Klang||null,ORT=new URL('toene/',document.currentScript.src).href;
 const NAMEN='richtig falsch abgabe karten buzzer nadel aufl rein enth neutral erraten flip tauch wuerfel ertrag strasse siedlung spur eigen hoch tiefe wurf1 wurf2 wurf3'.split(' ');
 const ohne=/\/schach\//.test(location.pathname);
 let ctx=null,puffer={},st={v:.6,aus:false};
 try{const x=JSON.parse(localStorage.getItem('quiz-ton'));if(x&&x.v>=0&&x.v<=1)st={v:+x.v,aus:!!x.aus}}catch{}
 // Browser erlauben Ton erst nach einem Klick oder Tastendruck
 function wach(){
  if(oben)return oben.wach();const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!ctx){try{ctx=new AC()}catch{return}for(const n of NAMEN)fetch(ORT+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((ok,nein)=>ctx.decodeAudioData(b,ok,nein))).then(b=>{puffer[n]=b}).catch(()=>{})}
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
 }
 // ht: Halbtöne höher oder tiefer, nach: Sekunden Verzögerung, seite: -1 links bis 1 rechts, g: Anteil der Lautstärke, laut: eigener Regler
 function spiel(name,o={}){
  if(oben)return oben.spiel(name,o);
  const l=o.laut??(st.aus?0:st.v);if(!l||!ctx||ctx.state!=='running'||!puffer[name])return false;
  const q=ctx.createBufferSource(),g=ctx.createGain();q.buffer=puffer[name];q.playbackRate.value=2**((o.ht||0)/12);g.gain.value=l**1.5*(o.g??1);q.connect(g);
  if(o.seite&&ctx.createStereoPanner){const p=ctx.createStereoPanner();p.pan.value=o.seite;g.connect(p).connect(ctx.destination)}else g.connect(ctx.destination);
  q.start(ctx.currentTime+(o.nach||0));return true;
 }
 const stand=()=>oben?oben.stand():{...st};
 function setze(x){if(oben)oben.setze(x);else{Object.assign(st,x);try{localStorage.setItem('quiz-ton',JSON.stringify(st))}catch{}}zeig()}
 const zeig=()=>{const s=stand(),stumm=s.aus||!s.v;document.documentElement.classList.toggle('stumm',stumm);window.tonNeu?.();
  const f=document.getElementById('lautfeld');if(f){f.querySelector('input').value=s.aus?0:s.v;f.querySelector('button').textContent=stumm?'Ton einschalten':'Stummschalten'}};

 /* ---------- Regler ---------- */
 const knopf=ohne?'':'<button id="b-laut" class="laut" aria-label="Lautstärke" title="Lautstärke"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor"/><path class="an" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/><path class="weg" d="M16 9.500l5 5M21 9.500l-5 5"/></svg></button>';
 document.head.insertAdjacentHTML('beforeend',`<style>
.laut{flex:none;width:50px;min-height:50px;padding:0;display:inline-grid;place-items:center;border-radius:14px;background:var(--deep,#0c2766);color:#fff}.laut svg{width:28px;height:28px}
.laut .weg,.stumm .laut .an{display:none}.stumm .laut .weg{display:inline}.stumm .laut{color:#ffd76a}
#lautfeld{position:fixed;z-index:60;width:250px;background:#fff;color:#12357f;border-radius:18px;padding:16px;display:grid;gap:12px;box-shadow:0 12px 34px #04102eaa;font-weight:700}
#lautfeld input{width:100%;min-height:30px;padding:0;border:0;background:none;accent-color:#2f6bff;color-scheme:light}#lautfeld button{background:#12357f;color:#fff}
@media(max-width:800px){.laut{width:44px;min-height:44px}}</style>`);
 const zu=()=>document.getElementById('lautfeld')?.remove();
 function auf(b){
  const r=(b.offsetParent?b:document.querySelector('.mehr')||b).getBoundingClientRect(),d=document.createElement('div');d.id='lautfeld';d.setAttribute('role','group');d.setAttribute('aria-label','Lautstärke');
  d.innerHTML='<label>Lautstärke<input type="range" min="0" max="1" step=".05"></label><button type="button"></button>';
  d.style.left=Math.max(8,Math.min(r.left,innerWidth-258))+'px';d.style.top=Math.min(r.bottom+8,innerHeight-150)+'px';document.body.append(d);zeig();
  const i=d.querySelector('input');i.oninput=()=>setze({v:+i.value,aus:false});i.onchange=()=>window.tonNeu||spiel('richtig');
  d.querySelector('button').onclick=()=>{const s=stand(),stumm=s.aus||!s.v;setze(stumm?{aus:false,v:s.v||.6}:{aus:true});if(stumm&&!window.tonNeu)spiel('richtig')};i.focus({preventScroll:true});
 }
 for(const t of['pointerdown','keydown'])addEventListener(t,wach,{capture:true,passive:true});
 document.addEventListener('click',ev=>{const b=ev.target.closest?.('#b-laut');if(b){ev.stopPropagation();const da=document.getElementById('lautfeld');zu();if(!da)auf(b)}else if(!ev.target.closest?.('#lautfeld'))zu()},true);
 addEventListener('keydown',ev=>{if(ev.key==='Escape')zu()});addEventListener('resize',zu);
 addEventListener('storage',ev=>{if(ev.key==='quiz-ton'&&!oben){try{Object.assign(st,JSON.parse(ev.newValue))}catch{}zeig()}});
 zeig();

 /* ---------- Welcher Ton wann ---------- */
 // a und b sind der letzte und der neue gemeinsame Stand. ich: eigene Kennung, im lokalen Spiel leer, dann zählt, was irgendwer tut.
 const neu=(a,b)=>a.ph!==b.ph;                                        // andere Phase
 const fertig=(A,B,ich)=>B.pl.some(p=>(!ich||p.id===ich)&&p.ok&&!A.pl.find(q=>q.id===p.id)?.ok);
 const urteil=x=>x==null?'aufl':x?'richtig':'falsch';
 const REGEL={
  rekord:(a,b,ich,A,B)=>neu(a,b)?b.ph==='aufl'&&'aufl':fertig(A,B,ich)&&'abgabe',
  schaetz2:(a,b,ich,A,B)=>neu(a,b)?b.ph==='aufl'&&'aufl':fertig(A,B,ich)&&'abgabe',
  punkt:(a,b)=>neu(a,b)&&b.ph==='aufl'&&'aufl',
  flunker:(a,b,ich,A,B)=>{if(!neu(a,b))return fertig(A,B,ich)&&'abgabe';if(b.ph==='wahl')return 'karten';if(b.ph!=='aufl')return;const w=ich?b.wahl?.[ich]:null;return w==null?'aufl':b.opt[w]?.wahr?'richtig':'rein'},
  spuren:(a,b,ich)=>{if(a.n!==b.n)return;if(b.geloest[ich]&&!a.geloest[ich])return 'richtig';if(neu(a,b))return b.ph==='aufl'&&'aufl';if(b.auf>a.auf)return ['spur',{ht:[0,2,4,7,9][b.auf-1]}];if(b.da[ich]===2&&a.da[ich]!==2)return 'falsch'},
  tief:(a,b,ich,A,B)=>{
   if(b.m===2){if(b.ph==='plopp')return neu(a,b)&&'falsch';if(a.n!==b.n)return;if(b.reihe.some(i=>b.leben[i]>a.leben[i]))return 'richtig';return b.weg.length>a.weg.length&&'tauch'}
   if(!neu(a,b))return fertig(A,B)&&'tauch';if(b.ph!=='aufl')return;
   const t=[...new Set(Object.values(b.tips||{}).map(t=>t.x))];if(!t.length)return 'falsch';
   for(const x of t)spiel('tiefe',{ht:({10:5,30:2,60:-2,85:-7}[x]??-12),nach:.25+x/100*1.15})},
  fotoraten:(a,b)=>{if(a.n!==b.n)return;if(b.ph==='antwort'&&neu(a,b))return 'buzzer';if(b.ph==='aufl'&&neu(a,b)&&b.sieger)return 'richtig';if(b.tips.length>a.tips.length)return 'falsch';return b.ph==='aufl'&&neu(a,b)&&'aufl'},
  wand:(a,b,ich)=>{if(neu(a,b)&&a.ph==='wahl'&&b.ph!=='wahl')return b.ph[0]!=='f'&&'flip';if(b.ph==='faufl')return neu(a,b)&&urteil(b.fe.find(v=>v.id===ich)?.ok);if(!b.vers||!a.vers)return;
   if(b.vers.length>a.vers.length){const v=b.vers.at(-1);return v.ok?'richtig':v.t?'falsch':b.ph==='aufl'&&'aufl'}if(neu(a,b))return a.ph==='buzz'?b.ph==='antw'?'buzzer':'aufl':0},
  siedler:(a,b,ich)=>{ // Würfel und Erträge meldet wuerfel.js passend zur Einblendung
   const g=id=>({g:id===ich?1:.45});for(let i=0;i<b.eck.length;i++){const x=b.eck[i],y=a.eck[i];if(x&&(!y||x.s>y.s))return ['siedlung',g(x.id)]}
   for(const f of['kan','sch'])for(let i=0;i<b[f].length;i++)if(b[f][i]!==null&&a[f][i]===null)return ['strasse',g(b[f][i])]},
  woid:(a,b)=>{ // Würfel, Miete und Einnahmen meldet spiel.js passend zur Bewegung
   if(b.auk&&a.auk&&b.auk.geb>a.auk.geb)return 'abgabe';if(neu(a,b)&&b.ph==='handel')return 'karten';if(neu(a,b)&&b.ph==='ende')return 'richtig';
   const w=Object.keys(b.feld).find(i=>!a.feld[i]||b.feld[i].h>a.feld[i].h);return w&&(a.feld[w]?'siedlung':'strasse')},
  scrib:(a,b,ich,A,B)=>{if(b.gal)return neu(a,b)?b.ph==='sieger'?'richtig':'karten':fertig(A,B,ich)&&'abgabe';const n=fertig(A,B);if(neu(a,b)&&b.ph==='zeig')return n||B.pl.some(p=>p.id!==b.dran&&p.plus)?'richtig':'aufl';return n&&(fertig(A,B,ich||'-')?'richtig':'erraten')},
  under:(a,b)=>neu(a,b)&&({wahl:'karten',raus:b.raus?'enth':'neutral',aufl:'aufl'})[b.ph],
  werbin:(a,b,ich,A,B)=>neu(a,b)?b.ph==='plopp'?['falsch','richtig','neutral'][b.erg.x]:b.ph==='aufl'?'aufl':b.ph==='antw'?'karten':b.ph==='frage'&&b.dran===ich&&'eigen':b.dran!==a.dran?b.dran===ich&&'eigen':fertig(A,B,ich)&&'abgabe',
  gedanke:(a,b,ich,A,B)=>{if(!neu(a,b))return a.n===b.n&&fertig(A,B,ich)&&'abgabe';if(b.ph!=='aufl')return 0;const k=b.teams.findIndex(t=>t.includes(ich));return urteil(k<0?null:b.res[k]>0)},
  deck:(a,b)=>{if(!a.auf||!b.auf||a.n!==b.n)return;const k=b.auf.findIndex((x,i)=>x&&!a.auf[i]);if(k<0)return;const f=b.auf[k];if(f==='X')return 'enth';if(f==='N')return 'neutral';if(f!==a.dran)return 'falsch';
   return ['eigen',{ht:Math.min(12,4*b.auf.filter((x,i)=>x===f&&a.hin?.w.some(w=>w.t===b.w[i])).length)}]},
  million:(a,b,ich,A,B)=>{if(!neu(a,b))return a.n===b.n&&fertig(A,B,ich)&&'abgabe';if(b.ph==='aufl'){const t=ich?b.tips?.[ich]:null;return urteil(t?.length?t.includes(b.r):null)}},
 };
 let alt=null,war=null;
 // Nach jeder Anzeige aufgerufen. Beim ersten Stand (Einsteigen, Neuladen) bleibt es still.
 function schau(key,S,ich,lokal){
  if(!REGEL[key]||S===war)return;war=S;const A=alt,B=S?JSON.parse(JSON.stringify(S)):null;alt=B;
  if(!A||!B||A.rd!==B.rd||A.phase!=='play'||B.phase!=='play'||!A.g||!B.g)return;
  try{const t=REGEL[key](A.g,B.g,lokal?'':ich,A,B);if(t)Array.isArray(t)?spiel(...t):spiel(t)}catch(x){console.warn('Ton',x)}
 }
 return{spiel,wach,stand,setze,schau,knopf};
})();
window.Klang=Klang;
