// Lokales Spiel: Alle sitzen an einem Gerät (Adresse endet auf ?lokal). Braucht vorher huelle.js und kern.js.
// Das Spiel läuft wie beim Admin, nur ohne Verbindung. „me“ wechselt auf den, der gerade dran ist.
// Ein Spiel macht mit, wenn es lokal(g) hat. Rückgabe:
//   'r' oder {von:[ids]}  alle nacheinander und verdeckt, das Gerät wird weitergegeben
//   [id] / [id,1]         nur dieser Spieler, offen / verdeckt
//   null                  alle schauen gemeinsam zu
// Weitere Angaben: lokalSeite() statt der allgemeinen Einstellungen, lokalText (Hinweis bei den Einstellungen), lokalBuzz(id), lokalInfo() für die Übergabe.
const ALLE_ID='lokal';
let lok={wer:null,reihum:false,ueber:false,ok:'',aus:{}}; // ok: bestätigte Übergabe, aus: in dieser Phase übersprungen
document.head.insertAdjacentHTML('beforeend',`<style>
.geben{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;text-align:center}.geben .av{width:clamp(90px,17vh,170px);height:clamp(90px,17vh,170px)}.geben h2{font-size:clamp(30px,4vw,64px)}.geben .main{min-height:70px;padding:10px 46px;font-size:clamp(20px,1.8vw,30px)}
.namen{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:9px;margin:12px 0 26px}.namen label{display:grid;grid-template-columns:42px minmax(0,1fr);gap:10px;align-items:center}.lokal .anz{max-width:560px;margin-top:10px}.lokal .anz button,.lokal .viele button{color:#fff}.lokal .seg [aria-pressed=true]{color:var(--dark,#12357f)}.lokal .viele{flex-wrap:wrap}.lokal .viele button{flex:1 0 30%}
.knoepfe{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;width:100%}.knoepfe button{background:var(--hi);color:#0c2459;font-weight:800;font-size:clamp(18px,1.7vw,30px);min-height:64px;border-radius:18px;overflow-wrap:anywhere;touch-action:manipulation}.knoepfe button:active{transform:translateY(3px)}.knoepfe small{opacity:.65;margin-right:9px;font-weight:700}
@media(max-width:800px){.knoepfe small{display:none}}
</style>`);
const lokName=id=>H.pl.find(p=>p.id===id)?.name||'?';
// Vor jedem Anzeigen: Wer ist dran, muss das Gerät weitergegeben werden?
function lokalStand(){
 for(let k=0;k<9;k++){
  lok.reihum=false;lok.ueber=false;let id=null,geheim=0;
  if(H.phase==='play'&&H.g){
   const w=G.lokal(H.g);
   if(w==='r'||w?.von){
    if(lok.aus.z!==H.z)lok.aus={z:H.z};
    const l=aktiv().filter(p=>!w.von||w.von.includes(p.id)),s=(H.g.n||0)%Math.max(1,l.length);
    id=[...l.slice(s),...l.slice(0,s)].find(p=>!lok.aus[p.id]&&!G.fertig(p.id))?.id;
    if(!id){G.zeit();continue}                       // alle durch oder übersprungen
    lok.reihum=true;geheim=l.length>1;
   }else if(w){id=w[0];geheim=w[1]}
  }
  lok.wer=id;me=id||ALLE_ID;
  if(geheim&&lok.ok!==H.z+id){lok.ueber=true;H.end=0}
  return;
 }
}
const lokalWeiter=()=>{if(lok.reihum)lok.aus[lok.wer]=1;else G.zeit();push()};
// Aktion für einen bestimmten Spieler, etwa ein Buzzer-Knopf
function lokalFuer(id,a){const p=P(id);if(H?.phase!=='play'||!p?.in)return;G.act(p,a);G.weiter();push()}
const lokalKnoepfe=ids=>`<div class="knoepfe">${S.pl.map((p,i)=>ids.includes(p.id)?`<button data-fuer="${p.id}"><small>${(i+1)%10}</small>${e(p.name)}</button>`:'').join('')}</div>`;
const lokalUebergabe=()=>{const p=S.pl.find(p=>p.id===lok.wer);return `<div class="wrap spiel">${kopf(e(G.titel))}<div class="geben">${face(p.f)}<h2>Gib das Gerät an ${e(p.name)}</h2>${G.lokalInfo?.()||''}<p class="sub">Alle anderen schauen weg.</p><button id="b-ich" class="main">Ich bin ${e(p.name)}</button><button id="b-weiter" class="link">Überspringen</button></div></div>`};
/* ---------- Einstellungen ---------- */
const lokMin=()=>Math.max(2,G.min||2),lokMax=()=>G.max||10;
let lokNamen=[],lokAnz=0;
function lokalLies(){try{const o=JSON.parse(localStorage.getItem('quiz-lokal'))||JSON.parse(localStorage.getItem('hol-lokal'));if(o){lokNamen=(o.names||[]).map(x=>clip(x,16));lokAnz=o.cnt|0}}catch{}}
function lokalMerke(){document.querySelectorAll('[data-nr]').forEach(x=>lokNamen[+x.dataset.nr]=clip(x.value,16));try{localStorage.setItem('quiz-lokal',JSON.stringify({cnt:lokAnz,names:lokNamen}))}catch{}}
function lokalSeite(){
 const c=setup.cfg,a=lokMin(),b=lokMax(),n=Math.min(b,Math.max(a,lokAnz)),opts=G.opts,tile=(id,k,t)=>`<button class="tile" data-cat="${id}" aria-pressed="${c.cat===id}">${k?`<svg viewBox="0 0 48 48" aria-hidden="true">${k}</svg>`:''}<span>${e(t)}</span></button>`;
 return `<div class="wrap lokal"><div class="bar">${zurueck()}<h1 class="q">${e(G.titel)} an einem Gerät</h1></div><div class="create"><section>
 <h2>Wer spielt mit?</h2>${a<b?`<div class="seg anz" role="group" aria-label="Spielerzahl">${Array.from({length:b-a+1},(_,i)=>`<button data-anz="${a+i}" aria-pressed="${a+i===n}">${a+i}</button>`).join('')}</div>`:''}
 <div class="namen">${Array.from({length:n},(_,i)=>`<label>${face(i)}<input data-nr="${i}" maxlength="16" autocomplete="off" value="${e(lokNamen[i]||'')}" placeholder="Spieler ${i+1}" aria-label="Name von Spieler ${i+1}"></label>`).join('')}</div>
 ${G.lokalText?`<p class="note" style="font-size:17px">${e(G.lokalText)}</p>`:''}
 ${G.cats?`<h2 style="margin:18px 0 10px">Kategorie</h2><div class="tiles">${tile('*','<path d="M5 14h8l20 22h10M37 30l6 6-6 6M5 36h8l5-6M28 19l5-5h10M37 8l6 6-6 6"/>','Zufall aus allen')}${G.cats.map(x=>tile(x.id,x.icon,x.t)).join('')}</div>`:''}</section>
 <aside>${opts.map(f=>`<h2>${f.t}</h2><div class="seg ${f.a.length>4?'viele':''}" role="group" aria-label="${f.t}">${f.a.map(([v,t])=>`<button data-opt="${f.k}" data-v="${v}" aria-pressed="${c[f.k]===v}">${t}</button>`).join('')}</div>`).join('')}
 <button id="b-make" class="main" style="margin-top:12px">Spiel starten</button></aside></div></div>`;
}
function lokalNeu(){role='host';code='LOKAL';me=ALLE_ID;setup=null;H={code,phase:'lobby',cfg:loadCfg(),pl:[],rd:0,z:0,g:null,end:0};push()}
// Aus der Partie zurück zu den Einstellungen, von dort zur Auswahl
function lokalRaus(){if(S?.phase==='play')toLobby();else location.href='../?lokal'}
function lokalStart(){
 lokalLies();const s=store.get('save-lokal');
 if(s?.H?.phase==='play'&&s.H.g&&Date.now()-s.at<108e5){role='host';code='LOKAL';H=s.H;if(H.end)H.end=Math.max(H.end,Date.now()+15000);return push()}
 lokalNeu();
}
// Gibt true zurück, wenn der Klick hier erledigt ist
function lokalKlick(b,d){
 if(b.id==='b-ich'){lok.ok=H.z+lok.wer;H.end=H.sek?Date.now()+H.sek*1000:0;push();return true}
 if(d.anz){lokalMerke();lokAnz=+d.anz;lokalMerke();draw();return true}
 if(d.fuer){G.lokalBuzz(d.fuer);return true}
 if(d.cat||d.opt)lokalMerke();
 if(b.id==='b-make'){const n=document.querySelectorAll('[data-nr]').length;if(!G.lokalSeite)lokAnz=n;lokalMerke();lok={wer:null,reihum:false,ueber:false,ok:'',aus:{}};H.pl=[];for(let i=0;i<n;i++)addPlayer('l'+i,lokNamen[i]||'Spieler '+(i+1))}
}
// Buzzern mit den Zifferntasten, in der Reihenfolge der Spieler
addEventListener('keydown',ev=>{if(!LOKAL||ev.repeat||!/^(Digit|Numpad)\d$/.test(ev.code)||ev.target.closest?.('input'))return;const b=document.querySelector(`[data-fuer="l${(+ev.code.slice(-1)+9)%10}"]`);if(b&&!b.disabled){ev.preventDefault();G.lokalBuzz(b.dataset.fuer)}});
