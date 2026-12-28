// Zentrale Lobby: einmal beitreten, dann zwischen den Spielen wechseln. Das Spiel läuft in einem Rahmen über der Lobby,
// die Verbindung zur Lobby bleibt dabei bestehen. Der Admin legt mit H.spiel fest, was gerade läuft.
const spiel=id=>GAMES.find(g=>g.ordner===id);
const name=()=>store.get('name')||'';
let lokalAn=location.search==='?lokal';         // Startseite zeigt die Spiele für ein Gerät
let rahmen=null,tauf=false;                   // rahmen: geladenes Spiel, tauf: Namensfeld ist offen
// Schnittstelle für die Spiele, siehe gemeinsam/huelle.js
window.LOBBY={
 get code(){return code},get me(){return me},get name(){return name()},get host(){return role==='host'},get lauf(){return rahmen?.lauf},
 figur:id=>S?.pl.find(p=>p.id===id)?.f,
 // Bots für das Spiel, höchstens so viele, wie neben den Leuten noch Platz haben
 bots(max){const l=S?.pl||[],n=l.filter(p=>p.on&&!p.bot).length;return l.filter(p=>p.bot).slice(0,Math.max(0,max-n)).map(({id,name})=>({id,name}))},
 zurLobby(){if(H){H.spiel=null;push()}},
 raus(){weg=rahmen?.lauf||'';draw()},
 sieg(ids,runde){if(!H||H.runde===runde)return;H.runde=runde;H.siege??={};for(const id of ids)H.siege[id]=(H.siege[id]||0)+1;push()}
};
// Lädt oder entfernt das Spiel passend zum Stand der Lobby. Wer noch keinen Namen hat, gibt ihn vorher ein.
function zeigeSpiel(){
 const s=S?.spiel,da=role&&s&&spiel(s.id)&&weg!==s.lauf&&name()&&ich()?s:null;
 if(rahmen?.lauf===da?.lauf)return;
 rahmen?.el.remove();rahmen=null;$('app').hidden=!!da;if(!da)return;
 const el=document.createElement('iframe');rahmen={lauf:da.lauf,el};
 el.title=spiel(da.id).titel;el.allow='autoplay; clipboard-write';el.src=da.id;document.body.append(el);el.focus();
}
const kachel=(g,an,tag)=>`<${tag} class="spiel-k" ${tag==='button'?`data-spiel="${g.ordner}" aria-pressed="${an}"`:''}>${g.bild}<span>${e(g.titel)}</span></${tag}>`;
starte({
 key:'lobby',titel:'Quizless',min:1,opts:[],
 mehr:()=>({spiel:H.spiel||null,wahl:H.wahl||GAMES[0].ordner,siege:H.siege||{}}),
 home(){if(lokalAn)return `<div class="wrap anfang"><section><h1>Lokales Spiel</h1><p class="lead">Alle spielen zusammen an diesem Gerät. Welches Spiel soll es sein?</p><div class="spiele">${GAMES.filter(g=>g.lokal).map(g=>kachel(g,false,'button').replace('data-spiel','data-lokal').replace(' aria-pressed="false"','')).join('')}</div></section>
  <section class="rein"><h2>So funktioniert es</h2><p>Bei geheimen Antworten gebt ihr das Gerät weiter, zum Buzzern hat jeder einen eigenen Knopf.</p><p class="note">Spiele, die nur mit mehreren Geräten gehen, sind hier ausgeblendet.</p><div class="or"><button id="b-heim" class="zur" style="justify-content:center">Zurück zur Startseite</button></div></section></div>`;
  const sv=store.get('save'),re=sv&&Date.now()-sv.at<108e5;
  return `<div class="wrap anfang"><section><h1>Quizless</h1><p class="lead">Erstell eine Lobby, lade deine Freunde ein und wechselt zwischen den Spielen, so oft ihr wollt.</p><div class="spiele">${GAMES.map(g=>kachel(g,false,'div')).join('')}</div></section>
  <section class="rein"><label for="name">Dein Name<input id="name" maxlength="16" autocomplete="nickname" value="${e(name())}"></label>
  <button id="b-new" class="main go">Lobby erstellen</button>${msg?`<p class="bad" role="alert">${e(msg)}</p>`:''}
  <form id="f-join" class="or"><label for="code">Du hast einen Code?</label><div class="join"><input id="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE"><button class="blau">Beitreten</button></div></form>
  <div class="or">${re?`<button id="b-re">Zurück in den Raum ${e(sv.code)}</button>`:''}<button id="b-lokal">Lokales Spiel</button><p class="note">Alle spielen zusammen an diesem Gerät, ohne Lobby.</p></div></section></div>`},
 lobby(){
  const h=role==='host',g=spiel(S.wahl)||GAMES[0],echt=S.pl.filter(p=>p.on&&!p.bot).length,bots=S.pl.length-S.pl.filter(p=>!p.bot).length,da=echt+(g.bots?bots:0),l=S.spiel&&spiel(S.spiel.id),fehlt=da<(g.min||1),viele=echt>(g.max||10),sieg=id=>+S.siege?.[id]||0,
   pl=[...S.pl].sort((a,b)=>sieg(b.id)-sieg(a.id)),zeigen=pl.some(p=>sieg(p.id)),admin=S.pl.find(p=>p.id===S.adm)?.name||'Der Admin';
  return `<div class="wrap"><div class="bar"><h1>Lobby</h1>${window.Klang?.knopf||''}<button id="b-quit">Lobby verlassen</button></div><div class="raum"><section>
  <div class="code"><span>Raumcode</span><strong>${e(S.code)}</strong><button id="b-copy">Einladungslink kopieren</button><span id="copied" role="status" data-fest></span></div>
  ${!name()||tauf?`<form id="f-name" class="join taufe"><label for="myname">${name()?'Neuer Name':'Wie heißt du?'}</label><input id="myname" maxlength="16" autocomplete="nickname" placeholder="Dein Name" value="${e(name())}"><button class="main">Speichern</button></form>`:''}
  <div class="zeile"><h2>${S.pl.length===1?'1 Spieler':S.pl.length+' Spieler'}</h2>${zeigen?'<span class="note">Siege</span>':''}</div>
  <ul class="who">${pl.map(p=>`<li class="${p.on?'':'aus'}">${face(p.f)}<span>${e(p.name)}${p.id===me?' (du)':''}${p.id===S.adm?', Admin':''}${p.on?'':' – offline'}</span>${p.id===me&&name()?'<button id="b-tauf" class="link">Name ändern</button>':''}${p.bot&&h&&!l?`<button class="botweg" data-botweg="${p.id}" aria-label="${e(p.name)} entfernen">✕</button>`:''}${zeigen?`<b aria-label="${sieg(p.id)} Siege">${sieg(p.id)}</b>`:''}</li>`).join('')}</ul>${h&&!l?`<button id="b-bot" class="blau" ${S.pl.length>=10?'disabled':''}>Bot hinzufügen</button>`:''}</section>
  <section class="wahl"><h2>${h?'Was wollt ihr spielen?':'Spiele'}</h2><div class="spiele">${GAMES.map(x=>kachel(x,x===(l||g),h&&!l?'button':'div').replace('class="spiel-k"',`class="spiel-k ${x===(l||g)?'an':''}"`)).join('')}</div>
  <div class="los"><p><b>${e((l||g).titel)}</b><span>${e((l||g).text)}${bots&&!(l||g).bots?' <em>Bots spielen hier nicht mit.</em>':''}</span></p>${l?'<button id="b-da" class="main go">Zurück ins Spiel</button>'
   :h?`<button id="b-los" class="main go" ${fehlt||viele?'disabled':''}>${fehlt?`Ab ${g.min} Spielern`:viele?`Bis ${g.max} Spieler`:'Spielen'}</button>`:`<span class="bad">${e(admin)} sucht das Spiel aus.</span>`}</div>
  ${!h&&Date.now()-seen>FERN()?'<p class="bad">Der Admin ist gerade nicht erreichbar.</p>':''}</section></div></div>`},
 benannt(){tauf=false},
 immer:zeigeSpiel,
 fertig:()=>false,weiter(){},act(){},
 klick(b,d){
  if(d.spiel&&H){H.wahl=d.spiel;push()}
  else if(b.id==='b-los'&&H){const id=H.wahl||GAMES[0].ordner;H.wahl=id;H.spiel={id,lauf:rid(8)};push()}
  else if(b.id==='b-da'){weg='';draw()}
  else if(b.id==='b-tauf'){tauf=!tauf;draw();$('myname')?.focus()}
  else if(d.lokal)location.href=d.lokal+'?lokal';
  else if(b.id==='b-lokal'||b.id==='b-heim'){lokalAn=b.id==='b-lokal';try{history.replaceState(null,'',location.pathname+(lokalAn?'?lokal':''))}catch{}draw();scrollTo(0,0)}
 }
});
