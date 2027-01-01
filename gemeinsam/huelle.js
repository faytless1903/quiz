// Verbindung zwischen der zentralen Lobby (Startseite) und den Spielen.
// Die Lobby lädt jedes Spiel in einem Rahmen und stellt ihm window.LOBBY bereit: Code, eigene Kennung, Name, Rolle.
const IST_LOBBY=document.documentElement.hasAttribute('data-lobby'),LOKAL=!IST_LOBBY&&location.search==='?lokal';
const Q=IST_LOBBY?null:(()=>{try{return parent!==window&&parent.LOBBY||null}catch{return null}})();
// TV: Fernseher-Ansicht (?tv). Schaut nur zu, belegt keinen Platz, sendet keine Eingaben und speichert nichts.
const TV=IST_LOBBY?location.search==='?tv':!!Q?.tv;
if(TV)document.documentElement.classList.add('tv');if(LOKAL)document.documentElement.classList.add('ort-lokal');
const tvText=h=>h.replace(/Du bist ab (?:der|dem) nächsten [^.<"]*dabei\.?/g,'');       // Hinweise an Mitspieler, die am Fernseher keinen Sinn ergeben
if(!IST_LOBBY&&!Q&&!LOKAL)location.replace('../');       // Spiele gibt es nur noch über die Lobby
// Sicherung des Spielstands für den Fall, dass der Admin ausfällt. Verschleiert wie in geheim.js, damit niemand aus Versehen Lösungen mitliest.
const Sicher={
  zu(o,c){const b=new TextEncoder().encode(JSON.stringify(o)),k=c+'riff';let t='';for(let i=0;i<b.length;i++)b[i]^=k.charCodeAt(i%k.length)^(i*31&255);for(let i=0;i<b.length;i+=8192)t+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(t)},
  auf(t,c){try{const k=c+'riff';return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t),(x,i)=>x.charCodeAt()^k.charCodeAt(i%k.length)^(i*31&255))))}catch{return null}}
};
let fort=false;                                          // fort: Dieser Mitspieler ist gerade auf dem Weg zurück in die Lobby
document.head.insertAdjacentHTML('beforeend',`<style>
.zur{background:#fff!important;color:#12357f!important;display:inline-flex;align-items:center;gap:10px;flex:none;min-height:50px;padding:6px 20px 6px 15px;font-size:18px;font-weight:700;white-space:nowrap}
.zur svg{width:22px;height:22px;flex:none}.bar .zur{margin-left:0!important}
@media(max-width:800px){.zur{min-height:44px;font-size:16px;padding:4px 15px 4px 11px}.bar .zur~h1.q{order:2}}
${TV&&!IST_LOBBY?`.tv #b-exit,.tv #b-regeln,.tv .eing,.tv #b-buzz,.tv .fuss button,.tv .joker,.tv #modal .btn,.tv #f-say,.tv #hint{display:none!important}.tv #app button:not(.laut,.vbk,#b-ton){pointer-events:none}.tv #app button:disabled{opacity:1}`:''}
</style>`);
// Vollbild oben rechts. Umgeschaltet wird immer die oberste Seite, so bleibt das Vollbild beim Wechsel zwischen Lobby und Spiel an.
// Fehlt, wo es der Browser nicht kann (iPhone) oder die Seite schon als App ohne Browserleiste läuft.
const Vollbild=(()=>{
  const d=Q?parent.document:document,w=d.documentElement,an=()=>!!(d.fullscreenElement||d.webkitFullscreenElement);
  if(!(d.fullscreenEnabled||d.webkitFullscreenEnabled)||!(w.requestFullscreen||w.webkitRequestFullscreen)||matchMedia('(display-mode:standalone)').matches)return{knopf:'',um(){}};
  const bild=(k,p)=>`<svg class="${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
  document.head.insertAdjacentHTML('beforeend',`<style>
.vbk{flex:none;order:99;width:50px;min-height:50px;padding:0;border:0;display:inline-grid;place-items:center;border-radius:14px;background:var(--deep,#0c2766);color:#fff;cursor:pointer}.vbk svg{width:26px;height:26px}
.vbk .vbk-aus,.vollbild .vbk .vbk-an{display:none}.vollbild .vbk .vbk-aus{display:inline}
@media(max-width:800px){.wrap .bar{column-gap:8px}.vbk{width:44px;min-height:44px}.bar .vbk{order:1;margin-left:auto!important}}
</style>`);
  const zeig=()=>document.documentElement.classList.toggle('vollbild',an());zeig();
  for(const t of['fullscreenchange','webkitfullscreenchange']){d.addEventListener(t,zeig);addEventListener('pagehide',()=>d.removeEventListener(t,zeig))}
  document.addEventListener('click',ev=>{if(!ev.target.closest?.('.vbk'))return;ev.stopPropagation();um()},true);
  const um=()=>{const r=an()?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(w.requestFullscreen||w.webkitRequestFullscreen).call(w);r?.catch?.(()=>{})};
  return{um,knopf:`<button type="button" class="vbk" aria-label="Vollbild ein oder aus" title="Vollbild">${bild('vbk-an','M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5')}${bild('vbk-aus','M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5')}</button>`};
})();
// Regeln, Ton und Vollbild stehen am PC auf jeder Seite an genau derselben Stelle oben rechts (Klassen mbox und ecke). regeln: anderer Fragezeichen-Knopf, etwa in der Lobby
const ecke=(regeln=window.Anleitung?.knopf||'',art='mbox')=>`<span class="${art}">${art==='mbox'?Leute.knopf():''}${regeln}${window.Klang?.knopf||''}${Vollbild.knopf}</span>`;
const zurueck=(text=LOKAL?(typeof S!=='undefined'&&S?.phase==='play'?'Beenden':'Zur Auswahl'):'Zur Lobby',extra=ecke())=>`<button id="b-exit" class="zur"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7"/></svg><span>${text}</span></button><button type="button" class="mehr" aria-label="Ton, Spielregeln und mehr" title="Mehr"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2.300"/><circle cx="12" cy="12" r="2.300"/><circle cx="19" cy="12" r="2.300"/></svg></button>${extra}${window.Melden?.knopf()||''}`;
// Der Admin beendet mit „Zur Lobby“ das Spiel für alle, deshalb fragt vorher ein Fenster nach. Ein Mitspieler geht nur selbst.
function zurKlick(b,{host,frage,raus,ziel}){
  const los=()=>{if(ziel)return ziel();if(host)return Q.zurLobby();if(!fort){fort=true;raus();setTimeout(()=>Q.raus(),150)}};
  host&&frage?beendenFrage(los):los();
}
// Pause-Knopf für alle: Jeder kann sich selbst pausieren (die anderen spielen weiter) oder das Spiel für alle anhalten (H.halt).
// Der Admin kann außerdem andere pausieren, die nicht da sind.
// Jedes Grundgerüst meldet sich mit Leute.an({host,laeuft,dabei,allein,liste,pause,da,selbst,halt}) an. liste: [{id,name,bild,fehlt,pause}]
const Leute=(()=>{
  let a=null,box=null,decke=null,art='',alt='',band=null,bandT=0;
  const BILD='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>';
  const darf=()=>!!(a&&Q&&!TV&&a.laeuft()&&a.dabei());
  const inhalt=()=>{const l=a.host()?a.liste():[],h=`<h2 id="leu-t">Pause</h2><div class="wahl2">${a.allein()?'':'<button type="button" data-selbst><b>Ich bin kurz weg</b><span>Die anderen spielen ohne dich weiter.</span></button>'}<button type="button" data-halt><b>Spiel für alle anhalten</b><span>Es geht weiter, sobald jemand auf „Weiterspielen“ tippt.</span></button></div>${l.length?`<h3>Jemand anderes ist nicht da?</h3><ul>${l.map(p=>`<li>${p.bild}<b>${p.name}</b>${p.fehlt?`<small>${p.fehlt}</small>`:`<button type="button" data-${p.pause?'da':'pause'}="${p.id}">${p.pause?'Zurückholen':'Pausieren'}</button>`}</li>`).join('')}</ul>`:''}<button type="button" class="zu">Schließen</button>`;if(alt!==h){alt=h;box.innerHTML=h}};
  function auf(){
    if(!box){box=document.createElement('dialog');box.id='leutebox';box.setAttribute('aria-labelledby','leu-t');document.body.append(box);for(const t of['keydown','keyup'])box.addEventListener(t,ev=>ev.stopPropagation());
      box.onclick=ev=>{ev.stopPropagation();const d=ev.target.closest('button')?.dataset;if(ev.target===box||ev.target.closest('.zu')||!darf())return box.close();
        if(!d)return;if('selbst'in d){box.close();a.selbst()}else if('halt'in d){box.close();a.halt(true)}else if(a.host()){if(d.pause)a.pause(d.pause);else if(d.da)a.da(d.da)}}}
    alt='';inhalt();if(!box.open)box.showModal();
  }
  document.addEventListener('click',ev=>{if(ev.target.closest?.('.leu')&&darf())auf()});
  return{an(x){a=x},knopf:()=>{const d=darf();document.documentElement.classList.toggle('mitleu',d);return d?`<button type="button" class="leu" aria-label="Pause" title="Pause">${BILD}</button>`:''},
   // Nach jedem neuen Stand. pausiert: nur dieser Spieler, halt: Name dessen, der das Spiel für alle angehalten hat
   schau(pausiert,zurueck,halt){
    const neu=halt?'h'+halt:pausiert?'p':'';
    if(box?.open){if(darf()&&!neu)inhalt();else box.close()}
    if(neu===art)return;art=neu;decke?.remove();decke=null;if(!neu)return;
    const seit=Date.now();decke=document.createElement('div');decke.id='pausedecke';decke.setAttribute('role','dialog');decke.setAttribute('aria-modal','true');
    decke.innerHTML='<b></b><span></span>'+(TV?'':`<button type="button">${halt?'Weiterspielen':'Wieder mitspielen'}</button>`);decke.firstChild.textContent=halt?'Pause':'Du bist pausiert';decke.children[1].textContent=halt?halt+' hat das Spiel angehalten.':'Die anderen spielen gerade ohne dich weiter.';
    for(const t of['keydown','keyup'])decke.addEventListener(t,ev=>ev.stopPropagation());
    decke.onclick=ev=>{ev.stopPropagation();if(ev.target.closest('button')&&Date.now()-seit>350)halt?a.halt(false):zurueck()};document.body.append(decke);decke.querySelector('button')?.focus();
   },
   band(t){band?.remove();clearTimeout(bandT);band=document.createElement('p');band.id='band';band.setAttribute('role','status');band.textContent=t;document.body.append(band);bandT=setTimeout(()=>band.remove(),7000)}};
})();
// Fällt der Admin aus, bestimmt die Lobby einen neuen (wache() in kern.js). Das Spiel fragt jede Sekunde nach, ob sich etwas geändert hat.
// erbe(): dieses Gerät führt ab jetzt das Spiel, geb(): ein anderes, neu(): nur den neuen Stand anfordern
let admAlt=null;
function adminSchau(host,{erbe,geb,neu,name,ich}){
  if(!Q)return;const jetzt=Q.adm;if(Q.host&&!host)erbe();else if(!Q.host&&host)geb();
  if(!jetzt||jetzt===admAlt)return;
  if(admAlt){if(!Q.host)neu();const a=name(admAlt),n=name(jetzt);Leute.band(`${admAlt===ich()?'Du warst nicht erreichbar.':(a||'Der Admin')+' ist nicht mehr da.'} ${jetzt===ich()?'Du bist':(n||'Jemand anderes')+' ist'} jetzt Admin.`)}
  admAlt=jetzt;
}
let endBox=null;
function beendenFrage(los){
  const seit=Date.now();                                 // ein Doppelklick auf den Knopf soll das Fenster nicht gleich wieder schließen
  if(!endBox){endBox=document.createElement('dialog');endBox.id='endbox';endBox.setAttribute('aria-labelledby','end-t');document.body.append(endBox);
    for(const t of['keydown','keyup'])endBox.addEventListener(t,ev=>ev.stopPropagation())}   // damit die Leertaste nicht nebenbei buzzert
  endBox.innerHTML=`<h2 id="end-t">Spiel beenden?</h2><p>${Q?'Das Spiel endet für alle und ihr landet wieder in der Lobby.':'Das laufende Spiel wird abgebrochen.'} Der Spielstand geht verloren.</p><div><button type="button" data-end="0" autofocus>Weiterspielen</button><button type="button" data-end="1">Spiel beenden</button></div>`;
  endBox.onclick=ev=>{ev.stopPropagation();const k=ev.target.closest('[data-end]');if(k||ev.target===endBox&&Date.now()-seit>500)endBox.close();if(k?.dataset.end==='1')los()};
  if(!endBox.open)endBox.showModal();
}
if(!IST_LOBBY)document.head.insertAdjacentHTML('beforeend',`<style>
#endbox{border:0;border-radius:28px;padding:30px;width:min(520px,calc(100vw - 24px));background:#fff;color:#0c2459;font:500 19px/1.4 Outfit,"Segoe UI",sans-serif;text-align:left}#endbox::backdrop{background:#040d2699}
#endbox h2{margin:0 0 10px;font:800 32px/1.1 Outfit,sans-serif;color:#0c2459;letter-spacing:-.02em}#endbox p{margin:0 0 24px;color:#0c2459}#endbox div{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#endbox button{min-height:56px;margin:0;padding:6px 14px;border:0;border-radius:16px;background:#2b62ee;color:#fff;font:700 19px/1.15 Outfit,sans-serif;cursor:pointer}#endbox [data-end="1"]{background:#ffe3dd;color:#a32512}#endbox button:focus-visible{outline:3px solid #0c2459;outline-offset:3px}
@media(max-width:800px){#endbox{padding:22px;border-radius:22px;font-size:17px}#endbox h2{font-size:27px}}
.leu{background:var(--deep,#0c2766);color:#fff}.leu svg{width:26px;height:26px;flex:none}
#leutebox{border:0;border-radius:28px;padding:28px;width:min(520px,calc(100vw - 24px));max-height:calc(100dvh - 24px);background:#fff;color:#0c2459;font:500 18px/1.35 Outfit,"Segoe UI",sans-serif;text-align:left}#leutebox::backdrop{background:#040d2699}
#leutebox h2{margin:0 0 8px;font:800 29px/1.1 Outfit,sans-serif;color:#0c2459;letter-spacing:-.02em}#leutebox p{margin:0 0 16px;color:#0c2459}#leutebox ul{list-style:none;margin:0 0 18px;padding:0;display:grid;gap:8px}
#leutebox li{display:flex;align-items:center;gap:12px;background:#e6eeff;border-radius:16px;padding:7px 8px 7px 12px;min-height:58px}#leutebox li svg,#leutebox li .av{width:42px;height:42px;flex:none}#leutebox li b{flex:1;min-width:0;overflow-wrap:anywhere;color:#0c2459;font-size:19px}#leutebox small{color:#46598c;font-size:16px;padding-right:8px}
#leutebox button{min-height:44px;margin:0;padding:4px 18px;border:0;border-radius:12px;background:#2b62ee;color:#fff;font:700 17px/1.1 Outfit,sans-serif;cursor:pointer}#leutebox button[data-da]{background:#0c2459}#leutebox .zu{width:100%;min-height:54px;border-radius:16px;font-size:19px}#leutebox button:focus-visible{outline:3px solid #0c2459;outline-offset:3px}
#pausedecke{position:fixed;inset:0;z-index:90;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#0a2158;color:#fff;text-align:center;font:500 20px/1.35 Outfit,"Segoe UI",sans-serif}#pausedecke b{font-size:clamp(38px,7vw,68px);font-weight:800;line-height:1.1}#pausedecke button{margin:20px 0 0;min-height:60px;border:0;border-radius:18px;padding:12px 30px;background:#fff;color:#12357f;font:700 21px/1.1 Outfit,sans-serif;cursor:pointer}#pausedecke button:focus-visible{outline:4px solid #ffd76a;outline-offset:3px}
#leutebox .wahl2{display:grid;gap:10px;margin:14px 0 18px}#leutebox .wahl2 button{display:grid;gap:3px;justify-items:start;text-align:left;padding:13px 18px;border-radius:16px}#leutebox .wahl2 b{font-size:20px}#leutebox .wahl2 span{font-weight:500;font-size:16px;line-height:1.25}#leutebox h3{margin:0 0 9px;font:700 18px/1.2 Outfit,sans-serif;color:#0c2459}#leutebox .zu{background:#e6eeff!important;color:#12357f!important}
#band{position:fixed;z-index:95;left:50%;bottom:22px;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 28px);margin:0;padding:13px 22px;border-radius:16px;background:#fff;color:#0c2459;font:700 18px/1.25 Outfit,"Segoe UI",sans-serif;text-align:center;box-shadow:0 10px 30px #04102e99;pointer-events:none}</style>`);
// Warteraum für Mitspieler, während der Admin das Spiel einstellt
const warteraum=(titel,regeln,liste,extra='')=>`<div class="wrap"><div class="bar">${zurueck()}<h1>${titel}</h1></div><div class="lobby"><section><h2>So geht’s</h2>${regeln}</section><section>${extra}<p class="bad">Gleich geht’s los. Der Admin stellt das Spiel gerade ein.</p>${liste}</section></div></div>`;
// Sieger und Plätze an die Lobby melden, einmal pro Runde. Die Plätze zählen beim Spieleabend.
// Allein oder bei komplettem Gleichstand gewinnt niemand.
function siegMelden(H,leute,wert){
  if(!Q||H.siegRd===H.rd)return;H.siegRd=H.rd;
  Q.rang?.(leute.map(p=>({id:p.id,platz:1+leute.filter(q=>wert(q)>wert(p)).length})),Q.lauf);
  const best=Math.max(...leute.map(wert)),w=leute.filter(p=>wert(p)===best);
  if(leute.length>1&&w.length<leute.length)Q.sieg(w.map(p=>p.id),Q.lauf+'-'+H.rd);
}
// Gleiche Figur wie in der Lobby, sonst eine fertige in einer Farbe, die noch niemand hat
const freieFarbe=pl=>[0,1,2,3,4,5,6,7,8,9].find(c=>!pl.some(p=>FIG.nr(p.f)===c))??0;
const figur=(id,pl)=>Q?.figur(id)??freieFarbe(pl);

/* ---------- Restzeit ---------- */
// Balken unter der Kopfzeile. In den letzten 5 Sekunden werden er und die Zeitangabe rot (Klasse knapp am html-Element).
// Aufgerufen fünfmal pro Sekunde aus uhr() in kern.js und higher-lower. Das Song-Quiz nutzt nur knapp() für seinen Ring.
const ZEITBALKEN='<div class="zl" aria-hidden="true"><i data-fest></i></div>';
const knapp=an=>document.documentElement.classList.toggle('knapp',an);
function zeitZeig(da,ganz){           // Restzeit und Gesamtdauer in Millisekunden, ganz=0: kein Balken
  const b=document.querySelector('.zl i');if(!b)return knapp(false);
  b.parentNode.classList.toggle('aus',!ganz);b.style.transform=`scaleX(${ganz?Math.max(0,Math.min(1,da/ganz)).toFixed(4):0})`;knapp(!!ganz&&da<=5000);
}

/* ---------- Siegerehrung ---------- */
// liste: nach Platz sortiert, je {bild,name,platz,text}. titel, name und text müssen schon sicheres HTML sein, bild kommt aus face(). knopf: Neue Runde oder Hinweis auf den Admin.
function siegerehrung({kopf,titel,liste,knopf,mehr=''}){
  // Beim Spieleabend geht es nach jedem Spiel mit dem Zwischenstand weiter
  if(Q?.abend)knopf=knopf.replace(/<button id="b-(lobby|again)".*?<\/button>/,`<button id="b-abend" class="main">${Q.abend.letztes?'Zum Gesamtsieger':'Zum Zwischenstand'}</button>`).replace('Der Admin kann eine neue Runde starten.','Der Admin macht gleich weiter.');
  const top=[1,0,2].filter(i=>liste[i]),bunt=['#ffd23f','#ff7a66','#5bc0ff','#7ff0b0','#fff','#b69cff'];
  return `<div class="wrap ende ${mehr?'mitmehr':''}"><div class="bar">${kopf}</div><section class="ehrung ${liste.length>7?'voll':''}">
  <div class="konf" aria-hidden="true">${liste.length>1?Array.from({length:44},(_,i)=>`<i style="left:${(i*37+11)%100}%;background:${bunt[i%6]};animation-delay:${((i*13)%23/10).toFixed(1)}s;animation-duration:${(2.6+(i*7)%10/6).toFixed(2)}s;--d:${(i%2?1:-1)*(200+(i*53)%400)}deg"></i>`).join(''):''}</div>
  <h1>${titel}</h1>
  <ol class="podest">${top.map(i=>{const p=liste[i];return `<li class="p${Math.min(p.platz,3)} s${i}">${p.bild}<b>${p.name}</b><div><span>${p.platz}.</span><small>${p.text}</small></div></li>`}).join('')}</ol>
  ${liste.length>3?`<ul class="rest">${liste.slice(3).map(p=>`<li><span>${p.platz}.</span>${p.bild}<b>${p.name}</b><small>${p.text}</small></li>`).join('')}</ul>`:''}
  <div class="nochmal">${knopf}</div></section>${mehr}</div>`;
}
document.addEventListener('click',ev=>{if(ev.target.closest?.('#b-abend')&&Q?.host){ev.stopPropagation();Q.zurLobby()}},true);
document.head.insertAdjacentHTML('beforeend',`<style>
.zl{flex:0 0 100%;order:100;height:12px;border-radius:9px;background:#0a2158;overflow:hidden}.zl.aus{visibility:hidden}
.zl i{display:block;height:100%;border-radius:9px;background:#ffd76a;transform-origin:0 50%;transition:transform .2s linear}
.sz{display:flex;gap:9px;align-items:center;order:0}.sz .zl{flex:1 1 0;order:0}@media(min-width:801px) and (max-height:800px){.zl{height:9px}.bar:has(.zl){row-gap:7px!important}}.knapp .zl i{background:#ff5c47}.knapp .zl{box-shadow:0 0 0 2px #ff5c4766}
.bar .chip#time,.sz .chip#time{font-size:clamp(20px,1.7vw,32px);font-weight:800;line-height:1.1;padding:7px 14px;font-variant-numeric:tabular-nums;white-space:nowrap}
.knapp .chip#time{background:#ff5c47!important;color:#0c2459;animation:zeitpuls 1s infinite}
@keyframes zeitpuls{0%,100%{scale:1}30%{scale:1.1}}
.ende{display:flex;flex-direction:column;min-height:100vh;min-height:100dvh;max-width:1760px;padding:14px clamp(14px,2.6vw,48px) 20px}.ende.mitmehr{min-height:0}
.ende .bar{margin:0}.ende .bar .vbk{margin-left:auto}
.ehrung{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(12px,2.2vh,28px);text-align:center}.mitmehr .ehrung{min-height:calc(100vh - 150px)}
.ehrung h1{font-size:clamp(34px,min(4.6vw,8.4vh),92px);line-height:1.05;text-wrap:balance;overflow-wrap:anywhere}
.podest{list-style:none;margin:0;padding:0;display:flex;align-items:flex-end;justify-content:center;gap:clamp(8px,1vw,18px);width:min(100%,1020px)}
.podest li{flex:1 1 0;max-width:330px;display:flex;flex-direction:column;align-items:center;min-width:0;animation:hoch .6s backwards cubic-bezier(.2,1.3,.5,1)}
.podest .s2{animation-delay:.1s}.podest .s1{animation-delay:.35s}.podest .s0{animation-delay:.65s}
.podest .av{width:clamp(58px,11vh,120px);height:clamp(58px,11vh,120px)}.podest .p1 .av{width:clamp(76px,15.5vh,180px);height:clamp(76px,15.5vh,180px);animation:jubel 1.5s 1.3s infinite ease-in-out}
.podest b{font-size:clamp(17px,1.7vw,32px);font-weight:800;line-height:1.15;margin:4px 0 8px;overflow-wrap:anywhere;max-width:100%}.podest .p1 b{font-size:clamp(20px,2.1vw,40px)}
.podest div{width:100%;border-radius:18px 18px 0 0;color:#0c2459;padding:clamp(8px,1.8vh,20px) 8px;height:calc(clamp(150px,33vh,380px)*var(--h)*var(--k,1));display:flex;flex-direction:column;align-items:center;gap:4px}
.p1{--h:1}.p2{--h:.72}.p3{--h:.54}.p1 div{background:#ffd23f}.p2 div{background:#e6eeff}.p3 div{background:#ff9d7e}
.podest span{font-size:clamp(34px,6.4vh,76px);font-weight:800;line-height:1}.podest small{font-size:clamp(15px,1.35vw,25px);font-weight:700;line-height:1.2;overflow-wrap:anywhere}
.rest{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:9px;width:min(100%,1300px)}
.rest li{display:flex;align-items:center;gap:10px;background:var(--deep);border-radius:14px;padding:5px 18px 5px 14px;font-size:clamp(16px,1.15vw,21px)}.rest .av{width:38px;height:38px}.rest span{font-weight:800}.rest small{font-size:inherit;color:var(--soft)}
.voll{--k:.78}.voll .podest .av{width:clamp(50px,9vh,100px);height:clamp(50px,9vh,100px)}.voll .podest .p1 .av{width:clamp(66px,12vh,140px);height:clamp(66px,12vh,140px)}.nochmal{width:100%}.nochmal .main{width:min(100%,340px);min-height:clamp(58px,8.4vh,82px);font-size:clamp(21px,1.7vw,32px);border-radius:20px;padding:8px 40px}.nochmal p{font-size:clamp(17px,1.4vw,25px)}
.konf{position:absolute;inset:-70px 0 0;overflow:hidden;pointer-events:none;z-index:2}.konf i{position:absolute;top:-24px;width:11px;height:18px;border-radius:3px;opacity:0;animation:konf 3s 1 both ease-in}
@keyframes konf{0%{transform:none;opacity:1}85%{opacity:1}100%{transform:translateY(105vh) rotate(var(--d));opacity:0}}
@keyframes hoch{from{transform:translateY(60px);opacity:0}}
@keyframes jubel{0%,60%,100%{transform:none}30%{transform:translateY(-9px) rotate(-3deg)}}
@media(max-width:800px){.zl{height:9px}.bar .chip#time,.sz .chip#time{font-size:18px;padding:5px 11px}.ende{padding:10px 12px 16px}.podest div{height:calc(clamp(130px,26vh,230px)*var(--h) + 14px);padding:9px 5px}.podest small{font-size:14px}.rest{display:grid;grid-template-columns:minmax(0,1fr);justify-content:stretch}.rest small{margin-left:auto}.nochmal .main{width:100%}}
</style>`);

/* ---------- Einstellungen vor dem Start ---------- */
// Links das Spiel (Bild, Titel und drei kurze Punkte aus spiele.js), rechts die Einstellungen, unten der Startknopf.
// kat: Auswahl der Kategorien, leer bei Spielen ohne. opts: Liste aus [Überschrift, Bedienung]. leute: Mitspieler, links unten bei Spielen mit vielen Kategorien, sonst rechts.
// Alle Texte müssen schon sicheres HTML sein.
function einstellungen({kopf,ordner,kat='',opts,leute='',vorn='',notiz='',hinweis='',start}){
  const g=GAMES.find(x=>x.ordner===ordner+'/'),viel=(kat.match(/class="tile/g)||[]).length>9,da=leute?`<div class="dabei"><h2>Dabei sind</h2><div>${leute}</div></div>`:'';
  return `<div class="wrap einst ${viel?'mitkat':kat?'wenigkat':''} ${LOKAL?'ort':''}"><div class="bar">${kopf}</div><div class="eblatt"><section class="espiel"><div class="ebild">${g.bild.replace('<svg','<svg preserveAspectRatio="xMidYMid slice"')}</div>
  <div class="etext"><h1>${g.titel}</h1>${LOKAL?'<p class="eort">An einem Gerät</p>':''}<ul>${g.kurz.map(t=>`<li>${t}</li>`).join('')}</ul>${notiz?`<p class="note">${notiz}</p>`:''}</div>${viel?da:''}</section>
  <section class="ewahl">${vorn}${kat?`<div class="ekat">${kat}</div>`:''}<div class="eopts">${opts.map(([t,b])=>`<div><h2>${t}</h2>${b}</div>`).join('')}</div>${viel?'':da}
  <div class="estart">${hinweis}${start}</div></section></div></div>`;
}
if(!IST_LOBBY)// Am Handy stecken Ton, Regeln und Vollbild hinter ⋯, damit die Kopfzeile in eine Reihe passt. Am PC stehen sie einzeln da.
document.addEventListener('click',ev=>document.documentElement.classList.toggle('mauf',!!ev.target.closest?.('.mehr')&&!document.documentElement.classList.contains('mauf')),true);
document.head.insertAdjacentHTML('beforeend',`<style>
.mehr{display:none}.mbox{display:contents}
@media(max-width:800px){.mehr{display:inline-grid;place-items:center;flex:none;width:44px;min-height:44px;padding:0;border-radius:14px;background:var(--deep);color:#fff;margin-left:0!important}.mehr svg{width:26px;height:26px}.mauf .mehr{background:#fff;color:#12357f}
.mbox{display:none}.mauf .mbox{display:grid;position:absolute;z-index:50;top:62px;left:12px;gap:4px;padding:8px;border-radius:18px;background:#fff;box-shadow:0 12px 34px #04102eaa}
.mbox>button,.bar .mbox .vbk{display:flex;justify-content:flex-start;align-items:center;gap:12px;width:210px;min-height:48px;margin:0!important;padding:4px 14px;background:#e6eeff;color:#12357f;font:700 18px/1 Outfit,sans-serif;border-radius:12px}.mbox>button svg{width:24px;height:24px;flex:none}.mbox>button::after{content:attr(title)}.mbox .frag{gap:19px;padding-left:20px}}
.einst{max-width:1760px;min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;gap:14px;padding:12px clamp(14px,2.6vw,48px) 16px}.einst .bar{margin:0}.einst .bar .vbk{margin-left:auto}
.eblatt{flex:1;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px}.mitkat .eblatt,.ort .eblatt{grid-template-columns:clamp(300px,25vw,440px) minmax(0,1fr)}
.espiel,.ewahl{background:var(--deep);border-radius:26px;padding:clamp(16px,1.6vw,28px);display:flex;flex-direction:column;gap:clamp(12px,1.9vh,20px);min-width:0}
.ebild{flex:1 1 0;min-height:150px;position:relative;border-radius:20px;overflow:hidden}.ebild svg{position:absolute;inset:0;width:100%;height:100%}.mitkat .ebild,.ort .ebild{flex:0 1 auto;aspect-ratio:370/290;min-height:0}
.espiel h1{font-size:clamp(30px,3.2vw,56px);overflow-wrap:anywhere}.mitkat .espiel h1,.ort .espiel h1{font-size:clamp(27px,2.4vw,42px)}
.etext ul{margin:12px 0 0;padding-left:21px;display:grid;gap:7px;font-size:clamp(16px,1.3vw,23px);line-height:1.3;color:var(--soft)}.mitkat .etext ul,.ort .etext ul{font-size:clamp(16px,1.15vw,20px)}
.eort{font-weight:700;color:#ffd76a;margin-top:5px}.etext .note{margin-top:12px;border-top:2px solid var(--line);padding-top:11px;font-size:16px;line-height:1.35}
.einst h2{font-size:clamp(19px,1.5vw,26px);margin:0 0 9px}.ekat h2:not(:first-child){margin-top:16px}.ekat .note{margin:-5px 0 9px}
.eopts{display:grid;gap:clamp(14px,2.6vh,28px)}.mitkat .eopts,.ort .eopts{grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:14px 18px}.mitkat .eopts{margin-top:auto}.wenigkat .eopts{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 18px}
.einst .seg{padding:5px;gap:3px;border-radius:16px;background:var(--bg)}.einst .seg button{min-height:clamp(46px,6.6vh,66px);font-size:clamp(17px,1.4vw,24px);border-radius:12px}
.einst .tiles{grid-template-columns:repeat(auto-fill,minmax(clamp(158px,11.5vw,220px),1fr));gap:7px}.einst .tile{background:var(--bg);min-height:clamp(42px,5.7vh,58px);font-size:clamp(15px,1.05vw,18px);padding:5px 11px;hyphens:auto}.einst .tile[aria-pressed=true]{background:var(--act)}.einst .tile.neu{background:none}.einst .tiles .mine .tile{padding-right:44px}
@media(min-width:801px) and (max-height:800px){.ort.mitkat .ewahl{gap:10px;padding-top:13px;padding-bottom:13px}.ort.mitkat .tile{min-height:38px;padding-top:2px;padding-bottom:2px;line-height:1.05}.ort.mitkat .tiles{gap:5px}.ort.mitkat h2{margin-bottom:6px}.ort.mitkat .seg button{min-height:42px}.ort.mitkat .estart .main{min-height:56px}}
.dabei{margin-top:auto}.ewahl .dabei{margin-top:0}.dabei>div{display:flex;flex-wrap:wrap;gap:7px}.dabei span{display:flex;align-items:center;gap:7px;background:var(--bg);border-radius:12px;padding:3px 12px 3px 6px;font-weight:700;font-size:16px;overflow-wrap:anywhere}.dabei .av{width:34px;height:34px}
.estart{margin-top:auto;display:grid;gap:8px;position:sticky;bottom:10px;z-index:2;background:var(--deep);box-shadow:0 0 0 10px var(--deep)}.mitkat .estart{margin-top:0}.estart .main{width:100%;min-height:clamp(58px,8.8vh,84px);font-size:clamp(21px,1.8vw,32px);font-weight:800;border-radius:20px}
@media(max-width:800px){.einst{padding:10px 12px 14px;gap:10px}.eblatt,.mitkat .eblatt,.ort .eblatt{grid-template-columns:minmax(0,1fr);gap:10px}.espiel,.ewahl{padding:14px;border-radius:22px}.espiel .ebild{flex:none;aspect-ratio:auto;height:150px}.einst .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.dabei{margin-top:0}.eopts,.mitkat .eopts,.wenigkat .eopts{grid-template-columns:minmax(0,1fr)}}
</style>`);
document.head.insertAdjacentHTML('beforeend',`<style>
.ecke{display:contents}.ecke.frei{display:flex;gap:8px;position:absolute;z-index:5;top:8px;right:12px}
@media(max-width:800px){.ecke.frei~.anfang{padding-top:62px}}
/* Die Kopfzeile lässt rechts Platz für die drei Knöpfe, im Spiel für vier (Klasse mitleu). 100% ist in padding die Breite der umgebenden Seite, daraus folgt ihr Abstand zum Fensterrand. Beim Zeitbalken ist 100% die Zeile ohne diesen Platz. */
@media(min-width:801px) and (min-height:501px){
:root{--et:14px;--ex:0px;--ey:0px}.mitleu{--ex:58px;--ey:116px}
.mbox,.ecke,.ecke.frei{display:flex;justify-content:flex-end;gap:8px;position:absolute;z-index:45;top:var(--et);right:auto;left:calc(100vw - 190px - var(--ex));width:calc(166px + var(--ex))}
.mbox>button,.ecke>button{width:50px!important;height:50px;min-height:50px!important;padding:0!important;margin:0!important;order:0!important;flex:none}
.wrap:has(>.bar .mbox,>.bar .ecke){padding-top:var(--et)!important}
.bar:has(.mbox,.ecke){padding-right:clamp(0px,202px + var(--ex) - (100vw - 100%)/2,202px + var(--ex));min-height:50px}.bar:has(.mbox,.ecke)>.zl{flex-basis:calc(100% + clamp(0px,404px + var(--ey) - (100vw - 100%),202px + var(--ex)));margin-right:calc(-1*clamp(0px,404px + var(--ey) - (100vw - 100%),202px + var(--ex)))}
/* „Zur Lobby“ steht ebenso überall an derselben Stelle oben links, ::before hält ihm in der Kopfzeile den Platz frei */
.bar>.zur,.zur.fest{position:absolute;z-index:45;top:var(--et);left:clamp(14px,2.6vw,48px);height:50px;min-height:50px!important;margin:0!important}html:not(.ort-lokal) :is(.bar>.zur,.zur.fest,.oben .zur){width:150px;padding:6px 0!important;justify-content:center}
.bar:has(>.zur)::before{content:'';height:50px;flex:0 0 clamp(0px,clamp(14px,2.6vw,48px) + 156px - (100vw - 100% - clamp(0px,404px + var(--ey) - (100vw - 100%),202px + var(--ex)))/2,204px)}.ort-lokal .bar:has(>.zur)::before{flex-basis:clamp(0px,clamp(14px,2.6vw,48px) + 170px - (100vw - 100% - clamp(0px,404px + var(--ey) - (100vw - 100%),202px + var(--ex)))/2,218px)}
.tv .bar:has(.mbox)::before{flex-basis:0px;margin-right:-18px}
}
@media(min-width:801px) and (min-height:501px) and (max-height:800px){:root{--et:9px}}
</style>`);
