// Fotoraten: Ein Foto zoomt langsam heraus. Wer buzzert, hält den Zoom an und hat einen Versuch.
const VOLL=100,MIN=20,NACH=8; // Punkte ganz am Anfang, Punkte beim ganzen Foto, Sekunden Bedenkzeit am Ende
const LISTE=FOTOS.trim().split('\n').map(l=>{const[kat,loes,pfad,b,h,x,y,zoom,von,liz]=l.split('|');return{kat,loes:loes.split(';'),pfad,b:+b,h:+h,x:+x,y:+y,zoom:+zoom,von,liz}});
// Große Fotos kommen verkleinert von Wikimedia Commons, nur Standardbreiten sind erlaubt
const adresse=f=>{const w=f.h>f.b?1280:1920,p=f.pfad.split('/').map(encodeURIComponent).join('/');return f.b<=w?'https://upload.wikimedia.org/wikipedia/commons/'+p:`https://thumb.wikimedia.org/wikipedia/commons/thumb/${p}/${w}px-${p.split('/')[2]}`};
const wert=t=>Math.round(VOLL-(VOLL-MIN)*Math.min(1,Math.max(0,t)));
const bilder={}; // Adresse → {img,ok,versuch}
function lade(u){
 let b=bilder[u];if(b)return b;b=bilder[u]={img:new Image(),ok:false,versuch:0};b.img.alt='';b.img.draggable=false;
 b.img.onload=()=>{b.ok=true;draw()};
 b.img.onerror=()=>{if(b.versuch++<4)setTimeout(()=>{b.img.removeAttribute('src');b.img.src=u},1200*b.versuch)};
 b.img.src=u;return b;
}
let start=0,lz=-1,gemeldet=-1; // start = Zeitpunkt, an dem der Zoom hier rechnerisch begonnen hat
const lief=()=>{const g=H.g;return Math.min(g.dauer,g.lief+(g.ph==='zoom'?Date.now()-g.seit:0))};
const stand=()=>{const g=S?.g;if(!g||g.ph==='laden')return 0;if(g.ph==='aufl')return 1;return Math.min(1,(g.ph==='zoom'?Date.now()-start:g.lief)/g.dauer)};
starte({
 key:'fotoraten',titel:'Fotoraten',min:1,gut:2,wenig:'Allein kannst du üben. Mit dem Buzzer macht es ab 2 Spielern Spaß.',
 text:'Ein Foto zoomt langsam heraus. Erkenne es als Erster.',
 leute:'Für 1 bis 10 Spieler.',
 cats:[{id:'tiere',t:'Tiere',icon:'<circle cx="24" cy="31" r="9"/><circle cx="11" cy="22" r="4"/><circle cx="19" cy="13" r="4"/><circle cx="29" cy="13" r="4"/><circle cx="37" cy="22" r="4"/>'},
  {id:'essen',t:'Essen',icon:'<path d="M24 15c-6-5-15-1-15 9 0 9 7 17 12 17 2 0 2-1 3-1s1 1 3 1c5 0 12-8 12-17 0-10-9-14-15-9zM24 15c0-5 2-8 6-9"/>'},
  {id:'ding',t:'Gegenstände',icon:'<path d="M17 34c0-5-6-8-6-16a13 13 0 0 1 26 0c0 8-6 11-6 16zM18 40h12"/>'},
  {id:'fahr',t:'Fahrzeuge',icon:'<path d="M5 31v-7l7-3 5-8h14l6 8 6 2v8z"/><circle cx="14" cy="33" r="4"/><circle cx="34" cy="33" r="4"/>'},
  {id:'sport',t:'Sport',icon:'<circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M12 12c7 7 7 17 0 24M36 12c-7 7-7 17 0 24"/>'},
  {id:'welt',t:'Natur und Bauwerke',icon:'<path d="M5 40l13-24 8 14 5-8 12 18zM33 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0"/>'}],
 opts:[{k:'n',t:'Fotos',a:[[6,'6'],[10,'10'],[15,'15']],d:10},{k:'t',t:'Dauer des Zooms',a:[[20,'20 s'],[35,'35 s'],[50,'50 s']],d:35},{k:'a',t:'Zeit zum Antworten',a:[[8,'8 s'],[12,'12 s'],[20,'20 s']],d:12}],
 lokal:g=>g.ph==='antwort'?[g.wer]:null,lokalBuzz(id){if(H.g?.ph==='zoom')lokalFuer(id,{buzz:1})},
 lokalText:'Alle schauen gemeinsam auf das Foto. Jeder hat einen eigenen Knopf zum Buzzern, am PC auch die Zifferntasten.',
 neu(){const l=LISTE.filter(f=>H.cfg.cat==='*'||f.kat===H.cfg.cat),n=Math.min(H.cfg.n,l.length),z=ziehe(l,f=>f.pfad,Math.min(l.length,n+3));H.g={n:0,total:n,l:z.slice(0,n),reserve:z.slice(n)};this.frage()},
 frage(){const g=H.g;g.f=g.l[g.n++];rein();this.laden()},
 // Erst wenn das Foto bei allen da ist, geht der Zoom los
 laden(){const g=H.g;g.raus={};g.tips=[];g.da={};g.wer=g.sieger=null;g.lief=0;g.dauer=H.cfg.t*1000;phase('laden',9)},
 zoom(){const g=H.g;g.wer=null;g.seit=Date.now();phase('zoom',Math.ceil((g.dauer-g.lief)/1000)+NACH);H.ganz=g.dauer/1000+NACH},
 halt(){const g=H.g;g.lief=lief();g.seit=0},
 aufl(){const g=H.g;if(g.ph==='zoom')this.halt();g.wer=null;phase('aufl',0)},
 falsch(t){const g=H.g;g.raus[g.wer]=1;g.tips.push({id:g.wer,t:t||'',w:wert(g.lief/g.dauer)});aktiv().every(p=>g.raus[p.id])?this.aufl():this.zoom()},
 act(p,a){
  const g=H.g;
  if(g.ph==='laden'){if(a.da)for(const q of LOKAL?aktiv():[p])g.da[q.id]=1}
  else if(g.ph==='zoom'){if(a.buzz&&!g.raus[p.id]){this.halt();g.wer=p.id;phase('antwort',H.cfg.a)}}
  else if(g.ph==='antwort'){if(p.id!==g.wer)return;const t=clip(a.t,40);if(!t)return;
   const ja=()=>{g.sieger=p.id;punkte(p,wert(g.lief/g.dauer));this.aufl()};
   if(passt(t,g.f.loes))ja();else if(!Ki.frag(p,{art:'gleich',frage:'Was ist auf dem Foto zu sehen?',antwort:t,hilfe:g.f.loes.join(', ')},u=>u?.ok?ja():this.falsch(t)))this.falsch(t)}
  else if(g.ph==='aufl'){const t=g.tips[a.gilt];if(p.id===me&&t&&!t.ok){t.ok=1;punkte(P(t.id),t.w)}} // Admin lässt eine Antwort nachträglich gelten
 },
 fertig(id){const g=H.g;return g.ph==='laden'?!!g.da[id]:!!g.raus[id]},
 weiter(){const g=H.g,a=aktiv();if(!a.length)return;
  if(g.ph==='laden'){if(a.every(p=>g.da[p.id]))this.zoom()}
  else if(g.ph==='antwort'){if(!a.some(p=>p.id===g.wer))this.falsch('')}
  else if(g.ph==='zoom'&&a.every(p=>g.raus[p.id]))this.aufl()},
 zeit(){const g=H.g;
  if(g.ph==='laden'){if(!Object.keys(g.da).length&&g.reserve.length){g.f=g.reserve.pop();this.laden()}else this.zoom()}
  else if(g.ph==='antwort')this.falsch('');
  else if(g.ph==='zoom')this.aufl();
  else g.n>=g.total?schluss():this.frage()},
 gesehen:g=>[g.pfad],
 zeiten:['seit'],   // Uhrzeiten in H.g, die beim Admin-Wechsel verschoben werden
 sicht(){const g=H.g,f=g.f,a=g.ph==='aufl',n=g.l[g.n];return{ph:g.ph,n:g.n,total:g.total,u:adresse(f),r:+(f.b/f.h).toFixed(4),x:f.x,y:f.y,zoom:f.zoom,vor:a&&n?adresse(n):null,lief:lief(),dauer:g.dauer,raus:g.raus,da:g.da,wer:g.wer,sieger:g.sieger,plus:g.sieger?wert(g.lief/g.dauer):0,tips:g.tips,
  loes:a?f.loes[0]:null,pfad:a?f.pfad:'',von:a?f.von:null,liz:a?f.liz:null,seite:a?'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(f.pfad.split('/')[2]):null}},
 zeige(){
  const g=S.g,i=ich(),a=g.ph==='aufl',mit=i?.in,host=role==='host',raus=g.raus[me],nm=id=>e(S.pl.find(p=>p.id===id)?.name||'?'),pl=id=>S.pl.find(p=>p.id===id);
  const da=bilder[g.u]?.ok;
  const satz=a?(g.sieger?(g.sieger===me?`Richtig! +${g.plus} Punkte für dich.`:`${nm(g.sieger)} hatte es: +${g.plus} Punkte.`):'Niemand hat es erraten.')
   :g.ph==='laden'?'Gleich geht es los.':LOKAL&&g.ph==='zoom'?'Was ist auf dem Foto? Wer es weiß, drückt seinen Knopf.':TV?(g.ph==='antwort'?'Der Zoom steht still, bis die Antwort da ist.':'Was ist auf dem Foto? Wer es weiß, buzzert.'):!mit?'Du bist ab dem nächsten Foto dabei.':raus&&g.ph!=='antwort'?'Du hattest deinen Versuch. Schau zu, ob es jemand anderes weiß.':g.ph==='antwort'?(g.wer===me?'Tipp ein, was auf dem Foto ist. Du hast einen Versuch.':'Der Zoom steht still, bis die Antwort da ist.'):'Was ist auf dem Foto? Buzzer mit Klick oder Leertaste.';
  let pult;
  if(a)pult=g.sieger?`${face(pl(g.sieger)?.f||0)}<div class="gross">${nm(g.sieger)}</div><div class="wert">+${g.plus}<small>Punkte</small></div>`:`<div class="gross">Keine Punkte bei diesem Foto</div>`;
  else if(g.ph==='antwort'&&g.wer===me)pult=`<div class="gross">${LOKAL?e(i.name)+' ist dran':'Du bist dran!'}</div><form id="f-tipp" class="eing"><input id="tipp${S.z}" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Was ist auf dem Foto?" placeholder="Was ist es?" ${offen||i?.pr?'disabled':''}><button class="main" ${offen||i?.pr?'disabled':''}>Antworten</button></form><div class="wert"><span id="wert">${wert(stand())}</span><small>Punkte, wenn es stimmt</small></div>`;
  else if(g.ph==='antwort')pult=`${face(pl(g.wer)?.f||0)}<div class="gross">${nm(g.wer)} ${pl(g.wer)?.pr?'hat geantwortet, wird geprüft …':'hat gebuzzert und antwortet …'}</div><div class="wert"><span id="wert">${wert(stand())}</span><small>Punkte, wenn es stimmt</small></div>`;
  else pult=`<div class="wert"><span id="wert">${wert(stand())}</span><small>Punkte gibt es jetzt</small></div>${LOKAL?(g.ph==='zoom'?lokalKnoepfe(S.pl.filter(p=>!g.raus[p.id]).map(p=>p.id)):''):mit&&!raus?`<button id="b-buzz" ${g.ph!=='zoom'||offen?.a.buzz?'disabled':''}>Buzzer</button>`:raus?'<div class="gross bad">Für dieses Foto gesperrt</div>':''}`;
  return kopf(a?`Es war: ${e(g.loes)}`:'Was ist das?',`<span class="chip">Foto ${g.n} von ${g.total}</span>`)+
  `<p class="sub ${a&&g.sieger===me?'good':''}">${satz}</p>
  <div class="feldbox"><div class="buehne"><div class="platz"><div id="foto" data-fest style="--r:${g.r}"></div><div class="laedt sub">${da&&g.ph!=='laden'?'':da?'Warte auf die anderen …':'Foto wird geladen …'}</div></div><div class="pult">${pult}</div></div></div>
  ${a?`<div class="quelle">Foto: ${e(g.von)}, ${e(g.liz)}, <a href="${e(g.seite)}" target="_blank" rel="noopener">Wikimedia Commons</a></div>`:''}
  <div class="tipps">${g.tips.length?`<span class="note">Falsch:</span>${g.tips.map((t,k)=>`<span class="chip">${nm(t.id)}: ${e(t.t||'keine Antwort')}${t.ok?` ✓ +${t.w}`:a&&host&&t.t?` <button data-gilt="${k}">Gelten lassen</button>`:''}</span>`).join('')}`:''}</div>
  ${leiste(p=>g.sieger===p.id?[`erkannt: +${g.plus}`,1]:a&&p.plus?[`gilt: +${p.plus}`,1]:g.wer===p.id?['antwortet …',1]:g.raus[p.id]?['gesperrt']:a?['nicht gebuzzert']:g.ph==='laden'?[g.da[p.id]?'bereit':'lädt das Foto',g.da[p.id]]:['schaut'])}${g.ph==='zoom'||a?fuss(a?weiterText():'Auflösen'):'<div class="fuss"></div>'}`;
 },
 nach(){
  const g=S.g,b=lade(g.u),box=$('foto');if(g.vor)lade(g.vor);
  box.style.setProperty('--r',g.r);
  if(box.firstChild!==b.img){box.replaceChildren(b.img)}
  b.img.hidden=!b.ok||g.ph==='laden';b.img.style.transformOrigin=g.x+'% '+g.y+'%';b.img.style.transition=g.ph==='aufl'?'transform 1.1s ease-out':'none';
  // Zoom mit dem Admin gleich halten: beim Start genau, danach nur bei spürbarer Abweichung nachstellen
  if(g.ph==='zoom'){const s=Date.now()-g.lief;if(lz!==S.z||Math.abs(s-start)>600)start=s}
  if(g.ph==='laden'&&b.ok&&(LOKAL?!Object.keys(g.da).length:ich()?.in&&!g.da[me])&&gemeldet!==S.code+S.z){gemeldet=S.code+S.z;setTimeout(()=>{if(S?.g?.ph==='laden'&&(LOKAL||ich()?.in))sende({da:1})})}
  if(lz!==S.z){lz=S.z;const x=$('tipp'+S.z)||$('b-buzz');x?.focus({preventScroll:true})}
  bewege();
 },
 melde(){const g=S.g;return g.ph==='aufl'&&{titel:'Foto',f:'Foto: '+g.seite,l:g.loes}},
 klick(b,d){if(b.id==='b-buzz')buzz();else if(d.gilt)sende({gilt:+d.gilt})},
 absenden(f){if(f==='f-tipp')antworte()},
 auto(){antworte()}
});
function buzz(){const g=S?.g;if(g?.ph==='zoom'&&ich()?.in&&!g.raus[me]&&!offen)sende({buzz:1})}
function antworte(){const x=$('tipp'+S.z);if(x&&!offen&&clip(x.value,40))sende({t:x.value})}
function bewege(){const g=S?.g,b=g&&bilder[g.u];if(!b)return;const t=stand();b.img.style.transform=`scale(${Math.pow(g.zoom,1-t).toFixed(4)})`;const w=$('wert');if(w){const v=String(wert(t));if(w.textContent!==v)w.textContent=v}}
(function bild(){if(S?.g?.ph==='zoom')bewege();requestAnimationFrame(bild)})();
addEventListener('keydown',ev=>{if(ev.code!=='Space'||ev.target.closest?.('input,select,textarea,a'))return;if(ev.target.closest?.('button:not(#b-buzz)')&&S?.g?.ph!=='zoom')return;if(S?.g){ev.preventDefault();if(!ev.repeat)buzz()}});
addEventListener('keyup',ev=>{if(ev.code==='Space'&&ev.target.id==='b-buzz')ev.preventDefault()});
