// Zentrale Lobby: einmal beitreten, dann zwischen den Spielen wechseln. Das Spiel läuft in einem Rahmen über der Lobby,
// die Verbindung zur Lobby bleibt dabei bestehen. Der Admin legt mit H.spiel fest, was gerade läuft.
const spiel=id=>GAMES.find(g=>g.ordner===id);
const name=()=>store.get('name')||'';
let lokalAn=location.search==='?lokal';         // Startseite zeigt die Spiele für ein Gerät
let rahmen=null;                              // geladenes Spiel
// Schnittstelle für die Spiele, siehe gemeinsam/huelle.js
window.LOBBY={
 get code(){return code},get me(){return me},get name(){return name()},get host(){return role==='host'},tv:TV,get lauf(){return rahmen?.lauf},
 figur:id=>S?.pl.find(p=>p.id===id)?.f,
 // Bots für das Spiel, höchstens so viele, wie neben den Leuten noch Platz haben
 bots(max){const l=S?.pl||[],n=l.filter(p=>p.on&&!p.bot).length;return l.filter(p=>p.bot).slice(0,Math.max(0,max-n)).map(({id,name})=>({id,name}))},
 zurLobby(){if(H){H.spiel=null;push()}},
 raus(){weg=rahmen?.lauf||'';draw()},
 sieg(ids,runde){if(!H||H.runde===runde)return;H.runde=runde;H.siege??={};for(const id of ids)H.siege[id]=(H.siege[id]||0)+1;push()}
};
// Lädt oder entfernt das Spiel passend zum Stand der Lobby. Wer noch keinen Namen hat, gibt ihn vorher ein.
function zeigeSpiel(){
 if(S?.spiel||!role)wunsch='';
 const s=S?.spiel,da=role&&s&&spiel(s.id)&&(TV||weg!==s.lauf&&name()&&ich())?s:null;
 if(rahmen?.lauf===da?.lauf)return;
 rahmen?.el.remove();rahmen=null;$('app').hidden=!!da;if(!da)return;
 const el=document.createElement('iframe');rahmen={lauf:da.lauf,el};
 el.title=spiel(da.id).titel;el.allow='autoplay; clipboard-write';el.src=da.id;document.body.append(el);el.focus();tvMass();
}
// Fernseher: Das Spiel rechnet mit einem kleineren Bildschirm und wird dann vergrößert, damit man es vom Sofa aus lesen kann
function tvMass(){
 const el=rahmen?.el;if(!TV||!el)return;const s=Math.max(1,Math.min(innerHeight/760,innerWidth/1180));
 el.style.cssText=s>1?`right:auto;bottom:auto;width:${innerWidth/s}px;height:${innerHeight/s}px;transform:scale(${s});transform-origin:0 0`:'';
}
if(TV){
 addEventListener('resize',tvMass);
 // Bildschirm nicht ausgehen lassen
 const wach=()=>{if(!document.hidden)navigator.wakeLock?.request('screen').catch(()=>{})};wach();document.addEventListener('visibilitychange',wach);document.addEventListener('click',wach,{once:true});
}
const tvHome=()=>`${Vollbild.knopf.replace('class="vbk"','class="vbk frei"')}<div class="tvs"><h1>Fernseher</h1><p class="lead">Gib den Code eurer Lobby ein. Das Spiel läuft dann hier groß mit, gespielt wird auf den Handys.</p><form id="f-join" class="tvc"><input id="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE" aria-label="Raumcode"><button class="main">Verbinden</button></form>${msg?`<p class="bad" role="alert">${e(msg)}</p>`:''}<button id="b-tvzu">Zurück zur Startseite</button></div>`;
function tvLobby(){
 const g=spiel(S.wahl)||GAMES[0],sieg=id=>+S.siege?.[id]||0,pl=[...S.pl].sort((a,b)=>sieg(b.id)-sieg(a.id)),zeigen=pl.some(p=>sieg(p.id));
 return `<div class="tvl"><div class="bar"><h1>Quizless</h1>${window.Klang?.knopf||''}<button id="b-quit">Fernseher trennen</button>${Vollbild.knopf}</div>
 <section class="tvcode"><b>Mitspielen</b>${qrBild(S.code)}<strong>${e(S.code)}</strong><span>${e((location.host+location.pathname).replace(/\/$/,''))}</span></section>
 <section class="tvpl"><div class="zeile"><h2>${S.pl.length===1?'1 Spieler':S.pl.length+' Spieler'}</h2>${zeigen?'<span class="note">Siege</span>':''}</div><ul class="who ${pl.length>5?'zwei':''}">${pl.map(p=>`<li class="${p.on?'':'aus'}">${face(p.f)}<span>${e(p.name)}</span>${zeigen?`<b>${sieg(p.id)}</b>`:''}</li>`).join('')}</ul></section>
 <section class="tvg">${g.bild}<p><span>Als Nächstes</span><b>${e(g.titel)}</b><span>${e(g.text)}</span></p></section></div>`;
}
const anzahl=g=>g.zahl||`${g.min||1}–${g.max||10}`,LEUTE='<svg class="pz" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="5"/><path d="M2 23c0-6 4-9 10-9s10 3 10 9z"/></svg>';
const kachel=(g,an,tag)=>`<${tag} class="spiel-k" ${tag==='button'?`data-spiel="${g.ordner}" aria-pressed="${an}"`:''}>${g.bild}<span class="kz">${e(g.titel)}<b aria-label="${anzahl(g)} Spieler">${LEUTE}${anzahl(g)}</b></span></${tag}>`;
let info='';                                  // Startseite: angeklicktes Spiel, es wird rechts erklärt
const infoSeite=g=>`<section class="rein erkl" aria-label="${e(g.titel)}"><div class="ibild">${g.bild.replace('<svg','<svg preserveAspectRatio="xMidYMid slice"')}<button id="b-infozu" class="zur"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7"/></svg><span>Zurück</span></button></div>
  <h2>${e(g.titel)}</h2><div class="fakt"><span>${anzahl(g).replace('–',' bis ')} Spieler</span>${g.bots?'<span>mit Bots</span>':''}${g.lokal?'<span>auch an einem Gerät</span>':''}</div>
  <ul class="kurz">${g.kurz.map(t=>`<li>${e(t)}</li>`).join('')}</ul><button id="b-mit" class="main go">Lobby erstellen</button></section>`;
// Editor für Name und Figur: drei Reiter mit je acht Möglichkeiten, dazu die Farbe, wo es eine gibt
const STIFT='<svg class="stift" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 0l.5.500a2.100 2.100 0 0 1 0 3L8.500 19zM14.500 6l3.500 3.500"/></svg>'; // Zeichen für „bearbeiten“
let wunsch='';                                // eigener Spielwunsch als Mitspieler
// Wer sich ein Spiel wünscht, sitzt mit seiner Figur auf der Kachel. Den eigenen Wunsch sieht man sofort.
function wuensche(g){
 const l=S.pl.filter(p=>p.on&&p.id!==S.adm&&(p.id===me&&!H?wunsch:S.wunsch?.[p.id])===g.ordner);if(!l.length)return '';
 const z=l.length>4?l.slice(0,3):l;return `<i class="wu" role="img" aria-label="Gewünscht von ${e(l.map(p=>p.name).join(', '))}" title="${e(l.map(p=>p.name).join(', '))}">${z.map(p=>`<i class="${p.id===me?'ich':''}">${face(p.f)}</i>`).join('')}${l.length>z.length?`<i>+${l.length-z.length}</i>`:''}</i>`}
// QR-Code mit dem Einladungslink, ein Pfad aus lauter Quadraten
let qrAlt=['',''];
function qrBild(c){
 if(qrAlt[0]===c)return qrAlt[1];const q=qrcode(0,'M');q.addData(location.origin+location.pathname+'#'+c);q.make();const n=q.getModuleCount();let d='';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;
 return (qrAlt=[c,`<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true"><path fill="#0c2459" d="${d}"/></svg>`])[1]}
document.body.insertAdjacentHTML('beforeend','<dialog id="qr" aria-label="QR-Code"></dialog>');
$('qr').addEventListener('click',ev=>{if(ev.target.id==='qr'||ev.target.closest('button'))$('qr').close()});
const KRONE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18.500h18L22 7l-5.500 4L12 4.500 7.500 11 2 7z"/></svg>';
const REITER=[['fig','Figur'],['ge','Gesicht'],['ko','Kopf']];
let ed=null;
document.body.insertAdjacentHTML('beforeend','<dialog id="editor" aria-label="Figur bearbeiten"></dialog>');
function editor(){const f=ich()?.f;ed={t:FIG.teile(f>9?f:FIG.eigene()),r:'fig',n:role?name():clip($('name')?.value,16)||name()};edZeige();$('editor').showModal()}
function edZeige(){
 const t=ed.t,d=$('editor'),feld=(k,i)=>`<button data-k="${k}" data-i="${i}" aria-pressed="${t[k]===i}" aria-label="${FIG.NAMEN[k][i]}">`;
 d.innerHTML=`<div class="ed-l"><div class="ed-b">${face(FIG.code(t))}</div><label>Name<input id="ed-n" maxlength="16" autocomplete="off" value="${e(ed.n)}"></label></div>
 <div class="ed-r"><div class="ed-t" role="group" aria-label="Was ändern?">${REITER.map(([k,x])=>`<button data-r="${k}" aria-pressed="${ed.r===k}">${x}</button>`).join('')}</div>
 <div class="ed-w">${FIG.NAMEN[ed.r].map((_,i)=>`${feld(ed.r,i)}${face(FIG.code({...t,[ed.r]:i}))}</button>`).join('')}</div>
 <div class="ed-f ${FIG.bunt(t.fig)?'':'fehlt'}" role="group" aria-label="Farbe">${FIG.FARBEN.map((c,i)=>`${feld('fa',i).replace('>',` style="--f:${c}">`)}</button>`).join('')}</div>
 <div class="ed-k"><button data-z>Zufall</button><button data-ab>Abbrechen</button><button data-ok class="blau">Speichern</button></div></div>`;
}
$('editor').addEventListener('input',ev=>{if(ev.target.id==='ed-n')ed.n=ev.target.value});
$('editor').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.id==='ed-n'){ev.preventDefault();edFertig()}});
$('editor').addEventListener('click',ev=>{
 if(ev.target.id==='editor')return $('editor').close();
 const b=ev.target.closest('button'),d=b?.dataset;if(!b)return;
 if('ok'in d)return edFertig();if('ab'in d)return $('editor').close();
 if('z'in d)ed.t=FIG.teile(FIG.zufall());else if(d.r)ed.r=d.r;else ed.t[d.k]=+d.i;
 const w='z'in d?'[data-z]':d.r?`[data-r="${d.r}"]`:`[data-k="${d.k}"][data-i="${d.i}"]`;edZeige();$('editor').querySelector(w)?.focus({preventScroll:true});
});
function edFertig(){
 const f=FIG.eigene(FIG.code(ed.t)),v=clip(ed.n,16);if(v)store.set('name',v);$('editor').close();
 if(H){const p=P(me);if(p){p.f=f;if(v)rename(p,v);push()}}else if(role)hello();else{const x=$('name');if(x&&v)x.value=v}
 draw();
}
starte({
 key:'lobby',titel:'Quizless',min:1,opts:[],
 mehr:()=>({spiel:H.spiel||null,wahl:H.wahl||GAMES[0].ordner,siege:H.siege||{},amt:H.amt||0,info:Date.now()-H.infoAb<30000?H.info:'',wunsch:H.wunsch||{}}),
 // Spielwünsche der Mitspieler reisen mit dem Lebenszeichen, damit keiner verloren geht
 hallo:()=>({w:wunsch}),
 hi(p,m){const w=!H.spiel&&spiel(m.w)?m.w:'',x=H.wunsch??={};if((x[p.id]||'')===w)return false;if(w)x[p.id]=w;else delete x[p.id];return true},
 erbe(s){H.wahl=spiel(s.wahl)?s.wahl:undefined;H.siege={};for(const p of H.pl)if(+s.siege?.[p.id]>0)H.siege[p.id]=+s.siege[p.id];H.wunsch={};for(const p of H.pl)if(p.id!==me&&spiel(s.wunsch?.[p.id]))H.wunsch[p.id]=s.wunsch[p.id];weg=wunsch=''},
 home(){if(TV)return tvHome();if(lokalAn)return `${Vollbild.knopf.replace('class="vbk"','class="vbk frei"')}<div class="wrap anfang"><section><h1>Lokales Spiel</h1><p class="lead">Alle spielen zusammen an diesem Gerät. Welches Spiel soll es sein?</p><div class="spiele">${GAMES.filter(g=>g.lokal).map(g=>kachel(g,false,'button').replace('data-spiel','data-lokal').replace(' aria-pressed="false"','')).join('')}</div></section>
  <section class="rein"><h2>So funktioniert es</h2><p>Bei geheimen Antworten gebt ihr das Gerät weiter, zum Buzzern hat jeder einen eigenen Knopf.</p><p class="note">Spiele, die nur mit mehreren Geräten gehen, sind hier ausgeblendet.</p><div class="or"><button id="b-heim" class="zur" style="justify-content:center">Zurück zur Startseite</button></div></section></div>`;
  const sv=store.get('save'),re=sv&&Date.now()-sv.at<108e5;
  return `${Vollbild.knopf.replace('class="vbk"','class="vbk frei"')}<div class="wrap anfang"><section><h1>Quizless</h1><p class="lead">Erstell eine Lobby, lade deine Freunde ein und wechselt zwischen den Spielen.</p><div class="spiele">${GAMES.map(g=>kachel(g,g.ordner===info,'button').replace('data-spiel','data-info').replace('class="spiel-k"',`class="spiel-k ${g.ordner===info?'an':''}"`)).join('')}</div></section>
  <div class="rechts">${info?infoSeite(spiel(info)):''}<section class="rein" ${info?'style="visibility:hidden"':''}><div class="wer"><button id="b-figur" class="figur" aria-label="Figur bearbeiten">${face(FIG.eigene())}${STIFT}</button><label for="name">Dein Name<input id="name" maxlength="16" autocomplete="nickname" value="${e(name())}"></label></div>
  <button id="b-new" class="main go">Lobby erstellen</button>${msg?`<p class="bad" role="alert">${e(msg)}</p>`:''}
  <form id="f-join" class="or"><label for="code">Du hast einen Code?</label><div class="join"><input id="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE"><button class="blau">Beitreten</button></div></form>
  <div class="or">${re?`<button id="b-re">Zurück in den Raum ${e(sv.code)}</button>`:''}<div class="zweik"><button id="b-lokal">Lokales Spiel</button><button id="b-tv">Als Fernseher öffnen</button></div></div></section></div></div>`},
 lobby(){
  if(TV)return tvLobby();
  const h=role==='host',g=spiel(S.wahl)||GAMES[0],echt=S.pl.filter(p=>p.on&&!p.bot).length,bots=S.pl.length-S.pl.filter(p=>!p.bot).length,da=echt+(g.bots?bots:0),l=S.spiel&&spiel(S.spiel.id),fehlt=da<(g.min||1),viele=echt>(g.max||10),sieg=id=>+S.siege?.[id]||0,
   pl=[...S.pl].sort((a,b)=>sieg(b.id)-sieg(a.id)),zeigen=pl.some(p=>sieg(p.id)),admin=S.pl.find(p=>p.id===S.adm)?.name||'Der Admin';
  return `<div class="wrap"><div class="bar"><h1>Lobby</h1>${window.Klang?.knopf||''}<button id="b-quit">Lobby verlassen</button>${Vollbild.knopf}</div><div class="raum"><section>
  <div class="code"><span>Raumcode</span><strong>${e(S.code)}</strong><button id="b-qr" aria-label="QR-Code groß zeigen" title="QR-Code groß zeigen">${qrBild(S.code)}</button><button id="b-copy">Einladungslink kopieren</button><span id="copied" role="status" data-fest></span></div>
  ${!name()?`<form id="f-name" class="join taufe"><label for="myname">Wie heißt du?</label><input id="myname" maxlength="16" autocomplete="nickname" placeholder="Dein Name" value="${e(name())}"><button class="main">Speichern</button></form>`:''}
  <div class="zeile"><h2>${S.pl.length===1?'1 Spieler':S.pl.length+' Spieler'}</h2>${zeigen?'<span class="note">Siege</span>':''}</div>
  <ul class="who">${pl.map(p=>`<li class="${p.on?'':'aus'}">${p.id===me&&name()?`<button id="b-figur" class="selbst" title="Name und Figur bearbeiten">${face(p.f)}<span>${e(p.name)}${p.id===me?' (du)':''}${p.id===S.adm?', Admin':''}${p.on?'':' – offline'}</span>${STIFT}</button>`:`${face(p.f)}<span>${e(p.name)}${p.id===me?' (du)':''}${p.id===S.adm?', Admin':''}${p.on?'':' – offline'}</span>`}${p.bot&&h&&!l?`<button class="botweg" data-botweg="${p.id}" aria-label="${e(p.name)} entfernen">✕</button>`:''}${h&&!l&&p.on&&!p.bot&&p.id!==me?`<button class="botweg krone" data-krone="${p.id}" aria-label="${e(p.name)} zum Admin machen" title="Zum Admin machen">${KRONE}</button>`:''}${zeigen?`<b aria-label="${sieg(p.id)} Siege">${sieg(p.id)}</b>`:''}</li>`).join('')}</ul>${h&&!l?`<button id="b-bot" class="blau" ${S.pl.length>=10?'disabled':''}>Bot hinzufügen</button>`:''}${S.info?`<p class="bad wechsel" role="status">${e(S.info)}</p>`:''}</section>
  <section class="wahl"><h2>${l?'Spiele':h?'Was wollt ihr spielen?':'Was wünschst du dir?'}</h2><div class="spiele">${GAMES.map(x=>kachel(x,x===(l||g),l?'div':'button').replace('class="spiel-k"',`class="spiel-k ${x===(l||g)?'an':''}"`).replace(h?/$^/:/data-spiel="(.*?)" aria-pressed=".*?"/,(_,o)=>`data-wunsch="${o}" aria-pressed="${o===wunsch}"`).replace('<span class="kz">',l?'$&':()=>wuensche(x)+'<span class="kz">')).join('')}</div>
  <div class="los"><p><b>${e((l||g).titel)}</b><span>${e((l||g).text)}${bots&&!(l||g).bots?' <em>Bots spielen hier nicht mit.</em>':''}</span></p><button id="b-regeln" class="frag" data-von="${(l||g).ordner.slice(0,-1)}" data-titel="${e((l||g).titel)}" aria-label="Spielregeln" title="Spielregeln">?</button>${l?'<button id="b-da" class="main go">Zurück ins Spiel</button>'
   :h?`<button id="b-los" class="main go" ${fehlt||viele?'disabled':''}>${fehlt?`Ab ${g.min} Spielern`:viele?`Bis ${g.max} Spieler`:'Spielen'}</button>`:`<span class="bad">${e(admin)} sucht das Spiel aus.</span>`}</div>
  ${!h&&Date.now()-seen>FERN()?'<p class="bad">Der Admin ist gerade nicht erreichbar.</p>':''}</section></div></div>`},
 immer:zeigeSpiel,
 fertig:()=>false,weiter(){},act(){},
 klick(b,d){
  if(d.spiel&&H){H.wahl=d.spiel;push()}
  else if(b.id==='b-los'&&H){const id=H.wahl||GAMES[0].ordner;H.wahl=id;H.info='';H.wunsch={};H.spiel={id,lauf:rid(8)};push()}
  else if(d.wunsch){wunsch=wunsch===d.wunsch?'':d.wunsch;hello();draw()}
  else if(b.id==='b-qr'){$('qr').innerHTML=`<b>Scannen und mitspielen</b>${qrBild(S.code)}<strong>${e(S.code)}</strong><button class="main">Schließen</button>`;$('qr').showModal()}
  else if(d.krone&&H)uebergib(d.krone)
  else if(b.id==='b-da'){weg='';draw()}
  else if(b.id==='b-figur')editor()
  else if(d.info||b.id==='b-infozu'){const alt=['name','code'].map(i=>[i,$(i)?.value||'']);info=d.info===info?'':d.info||'';draw();alt.forEach(([i,v])=>{const x=$(i);if(x&&v)x.value=v});if(info&&innerWidth<=800)scrollTo({top:0,behavior:'smooth'})}
  else if(b.id==='b-mit'){const w=info;info='';if(nameOk()){newRoom(name(),loadCfg());H.wahl=w;push()}}      // Lobby mit dem angeklickten Spiel, ohne Namen zurück zum Namensfeld
  else if(d.lokal)location.href=d.lokal+'?lokal';
  else if(b.id==='b-tv')location.href='?tv';
  else if(b.id==='b-tvzu')location.href=location.pathname;
  else if(b.id==='b-lokal'||b.id==='b-heim'){lokalAn=b.id==='b-lokal';try{history.replaceState(null,'',location.pathname+(lokalAn?'?lokal':''))}catch{}draw();scrollTo(0,0)}
 }
});
