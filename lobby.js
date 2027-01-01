// Zentrale Lobby: einmal beitreten, dann zwischen den Spielen wechseln. Das Spiel läuft in einem Rahmen über der Lobby,
// die Verbindung zur Lobby bleibt dabei bestehen. Der Admin legt mit H.spiel fest, was gerade läuft.
const spiel=id=>GAMES.find(g=>g.ordner===id);
const name=()=>store.get('name')||'';
let lokalAn=location.search==='?lokal';         // Startseite zeigt die Spiele für ein Gerät
let rahmen=null;                              // geladenes Spiel
// Schnittstelle für die Spiele, siehe gemeinsam/huelle.js
window.LOBBY={
 get code(){return code},get me(){return me},get name(){return name()},get host(){return role==='host'},get adm(){return S?.adm},
 // Das Spiel hört vom Admin (gehoert) und hat eine Sicherung des Spielstands (bereit), siehe wache() in kern.js
 gehoert:0,bereit:false,hoert(b){this.gehoert=Date.now();if(b)this.bereit=true},tv:TV,get lauf(){return rahmen?.lauf},
 // Läuft gerade ein Spieleabend? letztes: Nach diesem Spiel steht der Gesamtsieger fest
 get abend(){const a=S?.abend;return a&&!a.ende?{letztes:a.nr>=a.spiele.length-1}:null},
 // Ergebnis eines Spiels beim Spieleabend, es zählt die erste Runde
 rang(l,lauf){const a=H?.abend;if(!a||a.ende||a.lauf!==lauf||a.erg[a.nr])return;a.erg[a.nr]=l;push()},
 figur:id=>S?.pl.find(p=>p.id===id)?.f,
 // Bots für das Spiel, höchstens so viele, wie neben den Leuten noch Platz haben
 bots(max){const l=S?.pl||[],n=l.filter(p=>p.on&&!p.bot).length;return l.filter(p=>p.bot).slice(0,Math.max(0,max-n)).map(({id,name})=>({id,name}))},
 zurLobby(){if(H){H.spiel=null;const a=H.abend;if(a&&!a.ende&&a.erg[a.nr])abendWeiter();push()}},
 raus(){weg=rahmen?.lauf||'';draw()},
 sieg(ids,runde){if(!H||H.runde===runde)return;H.runde=runde;H.siege??={};for(const id of ids)H.siege[id]=(H.siege[id]||0)+1;push()}
};
// Lädt oder entfernt das Spiel passend zum Stand der Lobby. Wer noch keinen Namen hat, gibt ihn vorher ein.
function zeigeSpiel(){
 if(S?.spiel||!role)wunsch='';
 const s=S?.spiel,da=role&&s&&spiel(s.id)&&(TV||weg!==s.lauf&&name()&&ich())?s:null;
 if(rahmen?.lauf===da?.lauf)return;
 rahmen?.el.remove();rahmen=null;LOBBY.gehoert=0;LOBBY.bereit=false;$('app').hidden=!!da;if(!da)return;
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
const tvHome=()=>`${ecke('','ecke frei')}<div class="tvs"><h1>Fernseher</h1><p class="lead">Gib den Code eurer Lobby ein. Das Spiel läuft dann hier groß mit, gespielt wird auf den Handys.</p><form id="f-join" class="tvc"><input id="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE" aria-label="Raumcode"><button class="main">Verbinden</button></form>${msg?`<p class="bad" role="alert">${e(msg)}</p>`:''}<button id="b-tvzu">Zurück zur Startseite</button></div>`;
function tvLobby(){
 const ab=S.abend,g=spiel(ab?ab.spiele[ab.nr]:S.wahl)||GAMES[0],sieg=id=>ab?abendSumme(ab,id):+S.siege?.[id]||0,pl=[...S.pl].sort((a,b)=>sieg(b.id)-sieg(a.id)),zeigen=pl.some(p=>sieg(p.id));
 return `<div class="tvl"><div class="bar"><h1>${ab?`Spieleabend, Spiel ${ab.nr+1} von ${ab.spiele.length}`:'Quizless'}</h1><button id="b-quit">Fernseher trennen</button>${ecke('','ecke')}</div>
 <section class="tvcode"><b>Mitspielen</b>${qrBild(S.code)}<strong>${e(S.code)}</strong><span>${e((location.host+location.pathname).replace(/\/$/,''))}</span></section>
 <section class="tvpl"><div class="zeile"><h2>${S.pl.length===1?'1 Spieler':S.pl.length+' Spieler'}</h2>${zeigen?`<span class="note">${ab?'Punkte':'Siege'}</span>`:''}</div><ul class="who ${pl.length>5?'zwei':''}">${pl.map(p=>`<li class="${p.on?'':'aus'}">${face(p.f)}<span>${e(p.name)}</span>${zeigen?`<b>${sieg(p.id)}</b>`:''}</li>`).join('')}</ul></section>
 <section class="tvg">${g.bild}<p><span>Als Nächstes</span><b>${e(g.titel)}</b><span>${e(g.text)}</span></p></section></div>`;
}
/* ---------- Spieleabend ---------- */
// H.abend={spiele:[Ordner],nr,erg:[[{id,platz}]],lauf,ende}. Punkte ergeben sich aus den Plätzen, gleiche Plätze bekommen gleich viel.
let plan=null;                                // Auswahl des Admins vor dem Start, sonst null
const PLATZ=[5,3,2],proPlatz=n=>PLATZ[n-1]||1,MAXABEND=8;
const abendPkt=(a,id,k)=>{const x=a.erg[k]?.find(x=>x.id===id);return x?proPlatz(x.platz):0};
const abendSumme=(a,id)=>a.spiele.reduce((s,_,k)=>s+abendPkt(a,id,k),0);
function abendWeiter(){const a=H.abend;a.nr++;if(a.nr>=a.spiele.length)a.ende=true;else H.wahl=a.spiele[a.nr]}
// Passt das Spiel zur Zahl der Leute? Bots zählen nur, wo sie mitspielen. Schach geht mit Zuschauern, passt aber nur zu zweit.
function passtZu(g){const l=S.pl.filter(p=>p.on),n=l.filter(p=>!p.bot).length,b=l.length-n;return n+(g.bots?b:0)>=(g.min||1)&&n<=(+g.zahl||g.max||10)}
const zufall=ohne=>{const l=GAMES.filter(g=>passtZu(g)&&!ohne.includes(g.ordner));return l[Math.random()*l.length|0]?.ordner};
function startSpiel(id){H.wahl=id;H.info='';H.wunsch={};H.spiel={id,lauf:rid(8)};if(H.abend)H.abend.lauf=H.spiel.lauf}
const abendTabelle=a=>{const l=S.pl.map(p=>({p,s:abendSumme(a,p.id)})).sort((x,y)=>y.s-x.s);
 return `<table class="atab"><thead><tr><th colspan="3">Zwischenstand</th>${a.spiele.map((id,k)=>`<th class="sp" title="${e(spiel(id).titel)}">${k+1}</th>`).join('')}<th>Punkte</th></tr></thead><tbody>${l.map(({p,s})=>`<tr class="${p.on?'':'aus'} ${p.id===me?'ich':''}"><td>${1+l.filter(x=>x.s>s).length}.</td><td>${face(p.f)}</td><td class="nm">${e(p.name)}</td>${a.spiele.map((_,k)=>`<td class="sp">${a.erg[k]?abendPkt(a,p.id,k)||'–':''}</td>`).join('')}<td class="su">${s}</td></tr>`).join('')}</tbody></table>`};
function abendSeite(h,admin){
 const a=S.abend,g=spiel(a.spiele[a.nr]),echt=S.pl.filter(p=>p.on&&!p.bot).length,bots=S.pl.filter(p=>p.bot).length,fehlt=echt+(g.bots?bots:0)<(g.min||1),viele=echt>(g.max||10);
 return `<section class="wahl abend"><div class="zeile"><h2>Spieleabend</h2><span class="note">Spiel ${a.nr+1} von ${a.spiele.length}</span>${h?'<button id="b-abendweg">Abend beenden</button>':''}</div>
 <div class="spiele astr">${a.spiele.map((id,k)=>{const x=spiel(id),w=(a.erg[k]||[]).filter(r=>r.platz===1).map(r=>S.pl.find(p=>p.id===r.id)?.name).filter(Boolean);
  return kachel(x,k===a.nr,'div').replace('class="spiel-k"',`class="spiel-k ${k===a.nr?'an':k<a.nr?'war':''}"`).replace(/<b aria-label.*?<\/b>/,`<small>${k<a.nr?(a.erg[k]?.length?(w.length>2?w.length+' Sieger':e(w.join(' und '))):'übersprungen'):k===a.nr?'jetzt':'später'}</small>`).replace('<span class="kz">',`<i class="nr">${k<a.nr&&a.erg[k]?.length?'✓':k+1}</i>$&`)}).join('')}</div>
 ${abendTabelle(a)}<p class="note">Platz 1 bringt 5 Punkte, Platz 2 bringt 3, Platz 3 bringt 2, alle anderen bekommen 1.</p>
 <div class="los"><p><b>${e(g.titel)}</b><span>${e(g.text)}${bots&&!g.bots?' <em>Bots spielen hier nicht mit.</em>':''}</span></p>${h?`<button id="b-ueber">Überspringen</button><button id="b-los" class="main go" ${fehlt||viele?'disabled':''}>${fehlt?`Ab ${g.min} Spielern`:viele?`Bis ${g.max} Spieler`:'Spielen'}</button>`:`<span class="bad">${e(admin)} startet gleich.</span>`}</div></section>`;
}
function abendEnde(h){
 const a=S.abend,l=S.pl.map(p=>({p,s:abendSumme(a,p.id)})).filter(x=>x.s||x.p.on).sort((x,y)=>y.s-x.s),w=l.filter(x=>x.s===l[0]?.s);
 return siegerehrung({kopf:`<h1>Spieleabend</h1>${ecke('','ecke')}`,titel:w.length===l.length&&l.length>1?'Unentschieden':w.length>3?`${w.length} Spieler teilen sich den Abend`:e(w.map(x=>x.p.name).join(' und '))+(w.length>1?' gewinnen':' gewinnt')+' den Spieleabend',
  liste:l.map(({p,s})=>({bild:face(p.f),name:e(p.name),platz:1+l.filter(x=>x.s>s).length,text:s===1?'1 Punkt':s+' Punkte'})),knopf:h?'<button id="b-abendweg" class="main">Zurück zur Lobby</button>':'<p class="bad">Der Admin öffnet gleich wieder die Lobby.</p>'})}
const anzahl=g=>g.zahl||`${g.min||1}–${g.max||10}`,LEUTE='<svg class="pz" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="5"/><path d="M2 23c0-6 4-9 10-9s10 3 10 9z"/></svg>';
const kachel=(g,an,tag)=>`<${tag} class="spiel-k" ${tag==='button'?`data-spiel="${g.ordner}" aria-pressed="${an}"`:''}>${g.bild}<span class="kz">${e(g.titel)}<b aria-label="${anzahl(g)} Spieler">${LEUTE}${anzahl(g)}</b></span></${tag}>`;
let info='';                                  // Startseite: angeklicktes Spiel, es wird rechts erklärt
const infoSeite=g=>`<section class="rein erkl" aria-label="${e(g.titel)}"><div class="ibild">${g.bild.replace('<svg','<svg preserveAspectRatio="xMidYMid slice"')}<button id="b-infozu" class="zur"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7"/></svg><span>Zurück</span></button></div>
  <h2>${e(g.titel)}</h2><div class="fakt"><span>${anzahl(g).replace('–',' bis ')} Spieler</span>${g.bots?'<span>mit Bots</span>':''}${g.lokal?'<span>auch an einem Gerät</span>':''}</div>
  <ul class="kurz">${g.kurz.map(t=>`<li>${e(t)}</li>`).join('')}</ul><button id="b-mit" class="main go">Lobby erstellen</button></section>`;
// Editor für Name und Figur: drei Reiter mit je acht Möglichkeiten, dazu die Farbe, wo es eine gibt
const STIFT='<svg class="stift" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.500L16.500 4a2.100 2.100 0 0 1 3 0l.5.500a2.100 2.100 0 0 1 0 3L8.500 19zM14.500 6l3.500 3.500"/></svg>'; // Zeichen für „bearbeiten“
let abSicher=0,kick={id:'',ab:0};            // kick: Mitspieler, bei dem gerade „Entfernen?“ steht
// Spiele, die nicht zur Spielerzahl passen, rutschen ans Ende. Allein bleibt die gewohnte Reihenfolge, dann kommen ja noch Leute.
const reihe=l=>l||S.pl.filter(p=>p.on&&!p.bot).length<2?GAMES:[...GAMES].sort((a,b)=>passtZu(b)-passtZu(a));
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
const PFEILE=[['fr','Haare'],['ge','Gesicht'],['ex','Extra']],PFEIL=x=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${x<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
let ed=null;
const BLAU=1;   // Vor der Lobby ist die eigene Figur immer blau. Die Spielerfarbe zeigt sich erst in der Lobby.

document.body.insertAdjacentHTML('beforeend','<dialog id="editor" aria-label="Figur bearbeiten"></dialog>');
function editor(){const f=ich()?.f;ed={t:FIG.teile(f!=null?f:FIG.mit(FIG.eigene(),BLAU)),n:role?name():clip($('name')?.value,16)||name()};edZeige();$('editor').showModal()}
function edZeige(){
 const t=ed.t,punkte=(k,x)=>`<div class="ed-f" role="group" aria-label="${x}"><b>${x}</b>${FIG.NAMEN[k].map((n,i)=>`<button data-k="${k}" data-i="${i}" aria-pressed="${t[k]===i}" aria-label="${n}" style="--f:${FIG.FARBEN[k][i]}"></button>`).join('')}</div>`;
 $('editor').innerHTML=`<div class="ed-b">${face(FIG.code(t))}</div><div class="ed-r">${role?`<label>Name<input id="ed-n" maxlength="16" autocomplete="off" value="${e(ed.n)}"></label>`:''}
 ${PFEILE.map(([k,x])=>`<div class="ed-z"><button data-k="${k}" data-s="-1" aria-label="${x} zurück">${PFEIL(-1)}</button><span aria-live="polite"><small>${x}</small>${FIG.NAMEN[k][t[k]]}</span><button data-k="${k}" data-s="1" aria-label="${x} weiter">${PFEIL(1)}</button></div>`).join('')}
 ${punkte('ha','Haut')}${punkte('hf','Haarfarbe')}
 <div class="ed-k"><button data-z>Zufall</button><button data-ok class="blau">Speichern</button></div></div>`;
}
$('editor').addEventListener('input',ev=>{if(ev.target.id==='ed-n')ed.n=ev.target.value});
$('editor').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.id==='ed-n'){ev.preventDefault();edFertig()}});
$('editor').addEventListener('click',ev=>{
 if(ev.target.id==='editor')return $('editor').close();
 const b=ev.target.closest('button'),d=b?.dataset;if(!b)return;
 if('ok'in d)return edFertig();
 if('z'in d)ed.t=FIG.teile(FIG.zufall(ed.t.fa));else if(d.s){const n=FIG.MASS[d.k];ed.t[d.k]=(ed.t[d.k]+ +d.s+n)%n}else ed.t[d.k]=+d.i;
 const w='z'in d?'[data-z]':d.s?`[data-k="${d.k}"][data-s="${d.s}"]`:`[data-k="${d.k}"][data-i="${d.i}"]`;edZeige();$('editor').querySelector(w)?.focus({preventScroll:true});
});
function edFertig(){
 const f=FIG.eigene(role?FIG.code(ed.t):FIG.mit(FIG.code(ed.t),FIG.nr(FIG.eigene()))),v=role?clip(ed.n,16):'';if(v)store.set('name',v);$('editor').close();
 if(H){const p=P(me);if(p){p.f=FIG.mit(f,FIG.nr(p.f));if(v)rename(p,v);push()}}else if(role)hello();else{const x=$('name');if(x&&v)x.value=v}
 draw();
}
starte({
 key:'lobby',titel:'Quizless',min:1,opts:[],
 mehr:()=>({spiel:H.spiel||null,wahl:H.wahl||GAMES[0].ordner,siege:H.siege||{},amt:H.amt||0,abend:H.abend||null,info:Date.now()-H.infoAb<30000?H.info:'',wunsch:H.wunsch||{}}),
 // Spielwünsche der Mitspieler reisen mit dem Lebenszeichen, damit keiner verloren geht
 hallo:()=>({w:wunsch}),
 hi(p,m){const w=!H.spiel&&spiel(m.w)?m.w:'',x=H.wunsch??={};if((x[p.id]||'')===w)return false;if(w)x[p.id]=w;else delete x[p.id];return true},
 erbe(s,mitSpiel){if(mitSpiel&&spiel(s.spiel?.id))H.spiel=s.spiel;H.wahl=spiel(s.wahl)?s.wahl:undefined;H.siege={};for(const p of H.pl)if(+s.siege?.[p.id]>0)H.siege[p.id]=+s.siege[p.id];H.wunsch={};for(const p of H.pl)if(p.id!==me&&spiel(s.wunsch?.[p.id]))H.wunsch[p.id]=s.wunsch[p.id];weg=wunsch='';plan=null;const a=s.abend;H.abend=Array.isArray(a?.spiele)&&a.spiele.every(spiel)&&Array.isArray(a.erg)?a:null},
 home(){if(TV)return tvHome();if(lokalAn)return `${ecke('','ecke frei')}<div class="wrap anfang"><section><h1>Lokales Spiel</h1><p class="lead">Alle spielen zusammen an diesem Gerät. Welches Spiel soll es sein?</p><div class="spiele">${GAMES.filter(g=>g.lokal).map(g=>kachel(g,false,'button').replace('data-spiel','data-lokal').replace(' aria-pressed="false"','')).join('')}</div></section>
  <section class="rein"><h2>So funktioniert es</h2><p>Bei geheimen Antworten gebt ihr das Gerät weiter, zum Buzzern hat jeder einen eigenen Knopf.</p><p class="note">Spiele, die nur mit mehreren Geräten gehen, sind hier ausgeblendet.</p><div class="or"><button id="b-heim" class="zur" style="justify-content:center">Zurück zur Startseite</button></div></section></div>`;
  const sv=store.get('save'),re=sv&&Date.now()-sv.at<108e5;
  return `${ecke('','ecke frei')}<div class="wrap anfang"><section><h1>Quizless</h1><p class="lead">Erstell eine Lobby, lade deine Freunde ein und wechselt zwischen den Spielen.</p><div class="spiele">${GAMES.map(g=>kachel(g,g.ordner===info,'button').replace('data-spiel','data-info').replace('class="spiel-k"',`class="spiel-k ${g.ordner===info?'an':''}"`)).join('')}</div></section>
  <div class="rechts">${info?infoSeite(spiel(info)):''}<section class="rein" ${info?'style="visibility:hidden"':''}><div class="wer"><button id="b-figur" class="figur" aria-label="Figur bearbeiten">${face(FIG.mit(FIG.eigene(),BLAU))}${STIFT}</button><label for="name">Dein Name<input id="name" maxlength="16" autocomplete="nickname" value="${e(name())}"></label></div>
  <button id="b-new" class="main go">Lobby erstellen</button>${msg?`<p class="bad" role="alert">${e(msg)}</p>`:''}
  <form id="f-join" class="or"><label for="code">Du hast einen Code?</label><div class="join"><input id="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE"><button class="blau">Beitreten</button></div></form>
  <div class="or">${re?`<button id="b-re">Zurück in den Raum ${e(sv.code)}</button>`:''}<div class="zweik"><button id="b-lokal">Lokales Spiel</button><button id="b-tv">Als Fernseher öffnen</button></div></div></section></div></div>`},
 lobby(){
  const ab=S.abend;if(ab?.ende)return abendEnde(role==='host'&&!TV);if(TV)return tvLobby();if(!H||H.abend||H.spiel)plan=null;
  const h=role==='host',g=spiel(S.wahl)||GAMES[0],echt=S.pl.filter(p=>p.on&&!p.bot).length,bots=S.pl.length-S.pl.filter(p=>!p.bot).length,da=echt+(g.bots?bots:0),l=S.spiel&&spiel(S.spiel.id),fehlt=da<(g.min||1),viele=echt>(g.max||10),sieg=id=>ab?abendSumme(ab,id):+S.siege?.[id]||0,
   pl=[...S.pl].sort((a,b)=>sieg(b.id)-sieg(a.id)),zeigen=pl.some(p=>sieg(p.id)),admin=S.pl.find(p=>p.id===S.adm)?.name||'Der Admin';
  return `<div class="wrap"><div class="bar"><h1>Lobby</h1><button id="b-quit" aria-label="Lobby verlassen"><span class="lang">Lobby verlassen</span><span class="kurzt">Verlassen</span></button>${ecke(`<button id="b-regeln" class="frag" data-von="${(l||g).ordner.slice(0,-1)}" data-titel="${e((l||g).titel)}" aria-label="Spielregeln" title="Spielregeln">?</button>`,'ecke')}</div><div class="raum"><section>
  <div class="code"><span>Raumcode</span><strong>${e(S.code)}</strong><button id="b-qr" aria-label="QR-Code groß zeigen" title="QR-Code groß zeigen">${qrBild(S.code)}</button><button id="b-copy">Einladungslink kopieren</button><span id="copied" role="status" data-fest></span></div>
  ${!name()?`<form id="f-name" class="join taufe"><label for="myname">Wie heißt du?</label><input id="myname" maxlength="16" autocomplete="nickname" placeholder="Dein Name" value="${e(name())}"><button class="main">Speichern</button></form>`:''}
  <div class="zeile"><h2>${S.pl.length===1?'1 Spieler':S.pl.length+' Spieler'}</h2>${zeigen?`<span class="note">${ab?'Punkte':'Siege'}</span>`:''}</div>
  <ul class="who">${pl.map(p=>`<li class="${p.on?'':'aus'}">${p.id===me&&name()?`<button id="b-figur" class="selbst" title="Name und Figur bearbeiten">${face(p.f)}<span>${e(p.name)}${p.id===me?' (du)':''}${p.id===S.adm?', Admin':''}${p.on?'':' – offline'}</span>${STIFT}</button>`:`${face(p.f)}<span>${e(p.name)}${p.id===me?' (du)':''}${p.id===S.adm?', Admin':''}${p.on?'':' – offline'}</span>`}${p.bot&&h&&!l?`<button class="botweg" data-botweg="${p.id}" aria-label="${e(p.name)} entfernen">✕</button>`:''}${h&&!l&&p.on&&!p.bot&&p.id!==me&&kick.id!==p.id?`<button class="botweg krone" data-krone="${p.id}" aria-label="${e(p.name)} zum Admin machen" title="Zum Admin machen">${KRONE}</button>`:''}${h&&!l&&!p.bot&&p.id!==me?kick.id===p.id?`<button class="botweg ja" data-kick="${p.id}" aria-label="${e(p.name)} wirklich entfernen">Entfernen?</button>`:`<button class="botweg" data-kick="${p.id}" aria-label="${e(p.name)} entfernen" title="Entfernen">✕</button>`:''}${zeigen?`<b aria-label="${sieg(p.id)} ${ab?'Punkte':'Siege'}">${sieg(p.id)}</b>`:''}</li>`).join('')}</ul>${h&&!l?`<button id="b-bot" class="blau" ${S.pl.length>=10?'disabled':''}>Bot hinzufügen</button>`:''}${S.info?`<p class="bad wechsel" role="status">${e(S.info)}</p>`:''}</section>
  ${ab&&!l?abendSeite(h,admin):`<section class="wahl"><div class="zeile"><h2>${l?'Spiele':plan?'Welche Spiele spielt ihr heute?':h?'Was wollt ihr spielen?':'Was wünschst du dir?'}</h2>${h&&!l?`<button id="b-zufall" ${plan?.length>=MAXABEND?'disabled':''}>${plan?'Zufälliges dazu':'Zufall'}</button>${plan?'':'<button id="b-plan">Spieleabend</button>'}`:''}</div><div class="spiele">${reihe(l).map(x=>kachel(x,x===(l||g),l?'div':'button').replace('class="spiel-k"',`class="spiel-k ${plan?(plan.includes(x.ordner)?'an':''):x===(l||g)?'an':''} ${l||S.pl.filter(p=>p.on&&!p.bot).length<2||passtZu(x)?'':'unpass'}"`).replace(h?/$^/:/data-spiel="(.*?)" aria-pressed=".*?"/,(_,o)=>`data-wunsch="${o}" aria-pressed="${o===wunsch}"`).replace('<span class="kz">',l?'$&':()=>(plan?.includes(x.ordner)?`<i class="nr">${plan.indexOf(x.ordner)+1}</i>`:'')+wuensche(x)+'<span class="kz">')).join('')}</div>
  ${plan?`<div class="los"><p><b>Spieleabend</b><span>${plan.length?e(plan.map(o=>spiel(o).titel).join(', ')):'Tippt 2 bis 8 Spiele in eurer Reihenfolge an. Nach jedem gibt es Punkte, am Ende steht der Gesamtsieger fest.'}</span></p><button id="b-planweg">Abbrechen</button><button id="b-abend0" class="main go" ${plan.length<2?'disabled':''}>${plan.length<2?'Mindestens 2 Spiele':`Abend mit ${plan.length} Spielen starten`}</button></div>`:`<div class="los"><p><b>${e((l||g).titel)}</b><span>${e((l||g).text)}${bots&&!(l||g).bots?' <em>Bots spielen hier nicht mit.</em>':''}</span></p>${l?'<button id="b-da" class="main go">Zurück ins Spiel</button>'
   :h?`<button id="b-los" class="main go" ${fehlt||viele?'disabled':''}>${fehlt?`Ab ${g.min} Spielern`:viele?`Bis ${g.max} Spieler`:'Spielen'}</button>`:`<span class="bad">${e(admin)} sucht das Spiel aus.</span>`}</div>`}
  ${!h&&Date.now()-seen>FERN()?'<p class="bad">Der Admin ist gerade nicht erreichbar.</p>':''}</section>`}</div></div>`},
 immer:zeigeSpiel,
 fertig:()=>false,weiter(){},act(){},
 klick(b,d){
  if(d.spiel&&plan){const i=plan.indexOf(d.spiel);if(i>=0)plan.splice(i,1);else if(plan.length<MAXABEND)plan.push(d.spiel);draw()}
  else if(d.spiel&&H){H.wahl=d.spiel;push()}
  else if(b.id==='b-zufall'&&H){const o=zufall(plan||[H.wahl||GAMES[0].ordner]);if(o){if(plan){plan.push(o);draw()}else{H.wahl=o;push()}}}
  else if(b.id==='b-plan'){plan=[];draw()}
  else if(b.id==='b-planweg'){plan=null;draw()}
  else if(b.id==='b-abend0'&&H&&plan?.length>1){H.abend={spiele:plan,nr:0,erg:[],lauf:'',ende:false};H.wahl=plan[0];plan=null;H.wunsch={};push();scrollTo(0,0)}
  else if(b.id==='b-ueber'&&H?.abend){H.abend.erg[H.abend.nr]=[];abendWeiter();push()}
  else if(b.id==='b-abendweg'&&H?.abend){if(!H.abend.ende&&Date.now()-abSicher>4000){abSicher=Date.now();b.textContent='Wirklich beenden?';return}H.abend=null;push()}
  else if(b.id==='b-los'&&H){startSpiel(H.abend?H.abend.spiele[H.abend.nr]:H.wahl||GAMES[0].ordner);push()}
  else if(d.wunsch){wunsch=wunsch===d.wunsch?'':d.wunsch;hello();draw()}
  else if(b.id==='b-qr'){$('qr').innerHTML=`<b>Scannen und mitspielen</b>${qrBild(S.code)}<strong>${e(S.code)}</strong><button class="main">Schließen</button>`;$('qr').showModal()}
  else if(d.krone&&H)uebergib(d.krone)
  else if(d.kick&&H){
   if(kick.id===d.kick){if(Date.now()-kick.ab<400)return;kick.id='';entferne(d.kick)}   // ein Doppelklick soll nicht gleich entfernen
   else{const k=kick={id:d.kick,ab:Date.now()};draw();setTimeout(()=>{if(kick===k&&k.id){k.id='';draw()}},4000)}}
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
