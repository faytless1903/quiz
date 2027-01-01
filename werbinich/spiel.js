// Wer bin ich? Jeder hat eine Figur, die alle anderen sehen, nur er selbst nicht. Reihum stellt man Ja/Nein-Fragen oder rät.
// m 0 (Standard): Fragen und Antworten laufen im Voicechat, die Seite zeigt Figuren, wer dran ist und ein eigenes Notizfeld.
// m 1: Fragen werden getippt, die anderen stimmen über die Antwort ab. Bei Ja geht es weiter, bei Nein ist der Nächste dran.
const da=id=>{const p=P(id);return !!p&&p.in&&p.on&&!p.weg},EIGEN='eigen';
const wert=q=>Math.max(50,200-10*q);
let gibAuf=0;
starte({
 key:'werbin',titel:'Wer bin ich?',min:2,gut:3,wenig:'Zu zweit geht es, ab 3 Spielern macht es mehr Spaß.',
 cats:[{id:EIGEN,t:'Selbst ausdenken',icon:'<path d="M8 40l3-11L33 7l8 8-22 22zM28 12l8 8"/>'},{id:'promis',t:'Promis',icon:'<path d="M24 5l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z"/>'},{id:'film',t:'Film und Serie',icon:'<path d="M6 18h36v22H6zM6 18l4-10 34 0-2 10M18 8l-4 10M30 8l-4 10"/>'},{id:'comic',t:'Comic und Märchen',icon:'<path d="M6 8h36v24H24l-10 9v-9H6zM15 20h1M24 20h1M33 20h1"/>'},{id:'sport',t:'Sportler',icon:'<circle cx="24" cy="24" r="18"/><path d="M24 15l9 6-3 10H18l-3-10z"/>'},{id:'geschichte',t:'Geschichte',icon:'<path d="M6 18L24 7l18 11zM10 18v19M20 18v19M29 18v19M38 18v19M5 41h38"/>'},{id:'tiere',t:'Tiere',icon:'<path d="M14 36c0-7 5-11 10-11s10 4 10 11c0 6-6 5-10 4-4 1-10 2-10-4zM11 21v2M19 11v3M29 11v3M37 21v2"/>'}],
 opts:[{k:'m',t:'So fragt ihr',a:[[0,'im Voicechat'],[1,'schriftlich']],d:0},{k:'n',t:'Spiele',a:[[1,'1'],[2,'2'],[3,'3'],[5,'5']],d:1},{k:'l',t:'Züge pro Person',a:[[10,'10'],[15,'15'],[20,'20'],[0,'∞']],d:0},{k:'s',t:'Zeit pro Zug',a:[[0,'aus'],[60,'60 s'],[90,'90 s'],[120,'2 min']],d:0}],
 neu(){H.g={n:0,total:H.cfg.n};this.partie()},
 partie(){
  const g=H.g;rein();const r=mix(H.pl.filter(p=>p.in)).map(p=>p.id);if(r.length<2)return schluss();
  const leer=()=>Object.fromEntries(r.map(i=>[i,0]));
  Object.assign(g,{n:g.n+1,reihe:r,fig:{},ok:{},auf:{},q:leer(),zug:leer(),fr:Object.fromEntries(r.map(i=>[i,[]])),dran:null,jetzt:null,ant:{},erg:null,gew:''});
  if(H.cfg.cat===EIGEN)return phase('denk',H.cfg.s?120:0);
  this.verteile();this.naechster()},
 // Wer beim Ausdenken nichts einträgt, dessen Nachbar bekommt eine Figur aus der Liste
 verteile(){const g=H.g,l=FIGUREN_LISTE.filter(x=>H.cfg.cat==='*'||H.cfg.cat===EIGEN||x.c===H.cfg.cat),o=g.reihe.filter(i=>!g.fig[i]),x=o.length?ziehe(l,x=>x.n,o.length):[];o.forEach((id,k)=>g.fig[id]={n:x[k].n,a:x[k].a})},
 fuer(id){const r=H.g.reihe;return r[(r.indexOf(id)+1)%r.length]},
 raet:i=>!H.g.ok[i]&&!H.g.auf[i]&&da(i)&&(!H.cfg.l||H.g.zug[i]<H.cfg.l),
 naechster(){
  const g=H.g,l=g.reihe.filter(i=>!g.ok[i]&&!g.auf[i]&&da(i));
  if(g.reihe.filter(da).length<2){g.gew='x';return phase('aufl',0)}
  const k=g.reihe.indexOf(g.dran),id=[...g.reihe.slice(k+1),...g.reihe.slice(0,k+1)].find(this.raet);
  if(!id||l.length<2)return phase('aufl',0);
  g.dran=id;g.zug[id]++;this.frage()},
 frage(){H.g.jetzt=null;H.g.ant={};phase('frage',H.cfg.s)},
 // art f: Ja/Nein-Frage, r: Rateversuch, den die anderen bei selbst ausgedachten Figuren beurteilen
 stelle(art,t){const g=H.g;g.jetzt={art,t};g.ant={};g.q[g.dran]++;phase('antw',H.cfg.s?45:0)},
 werte(){
  const g=H.g,v=Object.values(g.ant),j=v.filter(x=>x===1).length,n=v.filter(x=>x===0).length;
  if(g.jetzt.art==='r')return this.geraten(j>0&&j>=n);
  const x=j>n?1:n>j?0:2;if(x===2)g.q[g.dran]--;
  g.fr[g.dran].push([g.jetzt.t,x]);g.erg={art:'f',x,j,n};phase('plopp',3)},
 geraten(ok){const g=H.g,id=g.dran;g.fr[id].push([`Bin ich ${g.jetzt.t}?`,ok?1:0]);if(ok){g.ok[id]=Object.keys(g.ok).length+1;punkte(P(id),wert((H.cfg.m?g.q[id]:g.zug[id])-1))}g.erg={art:'r',x:ok?1:0};phase('plopp',ok?5:3)},
 act(p,a){
  const g=H.g;if(!g.reihe.includes(p.id))return;
  if(g.ph==='denk'){const t=clip(a.t,40);if(t)g.fig[this.fuer(p.id)]={n:t,a:[t],e:1};return}
  if(g.ph==='frage'&&g.dran===p.id){
   if(a.auf){g.auf[p.id]=1;return this.naechster()}
   if(a.next)return H.cfg.m?0:this.naechster();
   if(a.laut)return H.cfg.m?this.stelle('f',''):0;
   if(a.r){const t=clip(a.r,40);if(!glatt(t))return;const f=g.fig[p.id];
    if(passt(t,f.a)){g.q[p.id]++;g.jetzt={art:'r',t};this.geraten(true)}
    else if(f.e)this.stelle('r',t);
    else{g.q[p.id]++;g.jetzt={art:'r',t};this.geraten(false)}return}
   const t=clip(a.t,120);if(t&&H.cfg.m)this.stelle('f',t)}
  else if(g.ph==='antw'&&g.dran!==p.id&&[0,1,2].includes(a.j))g.ant[p.id]=a.j},
 fertig(id){const g=H.g;return g.ph==='denk'?!!g.fig[this.fuer(id)]:g.ph==='antw'?id in g.ant:false},
 weiter(){
  const g=H.g;if(!['denk','frage','antw'].includes(g.ph))return;const l=g.reihe.filter(da);
  if(l.length<2){g.gew='x';if(g.ph==='denk')this.verteile();return phase('aufl',0)}
  if(g.ph==='denk'){if(l.every(i=>g.fig[this.fuer(i)])){this.verteile();this.naechster()}}
  else if(!da(g.dran))this.naechster();
  else if(g.ph==='antw'&&l.every(i=>i===g.dran||i in g.ant))this.werte()},
 zeit(){const g=H.g;
  if(g.ph==='denk'){this.verteile();this.naechster()}
  else if(g.ph==='frage')this.naechster();
  else if(g.ph==='antw')this.werte();
  else if(g.ph==='plopp'){g.erg.art==='f'&&g.erg.x&&da(g.dran)?this.frage():this.naechster()}
  else g.n>=g.total?schluss():this.partie()},
 // Jeder bekommt nur die Figuren der anderen, verschleiert mit seiner eigenen Kennung
 gesehen:g=>g.ph==='aufl'?Object.values(g.offen):[],
 sicht(){const g=H.g,a=g.ph==='aufl',denk=g.ph==='denk',frei=i=>a||g.ok[i]||g.auf[i];
  return{ph:g.ph,m:H.cfg.m,n:g.n,total:g.total,max:H.cfg.l,reihe:g.reihe,dran:g.dran,ok:g.ok,auf:g.auf,q:g.q,zug:g.zug,jetzt:g.jetzt,erg:g.ph==='plopp'?g.erg:null,gew:g.gew,fr:g.fr,
   offen:denk?{}:Object.fromEntries(g.reihe.filter(frei).map(i=>[i,g.fig[i].n])),
   geheim:denk?{}:Object.fromEntries(g.reihe.map(i=>[i,verbergen(JSON.stringify(Object.fromEntries(g.reihe.filter(z=>z!==i&&!frei(z)).map(z=>[z,g.fig[z].n]))),i)]))}},
 zeige(){
  const g=S.g,i=ich(),mit=g.reihe.includes(me),a=g.ph==='aufl',host=role==='host',nm=id=>S.pl.find(p=>p.id===id)?.name||'?',dran=g.dran===me&&g.ph==='frage',ichDran=g.dran===me;
  let kenn={...g.offen};if(mit&&g.geheim[me])try{kenn={...JSON.parse(lesen(g.geheim[me])),...kenn}}catch{}
  if(g.ph!=='frage')gibAuf=0;
  if(g.ph==='denk'){
   const z=g.reihe[(g.reihe.indexOf(me)+1)%g.reihe.length],mein=store.get('fig')?.[S.code+S.rd+g.n];
   return kopf('Denkt euch Figuren aus',g.total>1?`<span class="chip">Spiel ${g.n} von ${g.total}</span>`:'')+
   `<div class="mitte">${mit?`<h2>Wer soll ${e(nm(z))} sein?</h2><p class="sub">Alle außer ${e(nm(z))} sehen deine Figur. Nimm jemanden, den alle kennen, gern auch aus eurer Runde.</p>
   <form id="f-fig" class="eing"><input id="u${S.z}" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Figur" placeholder="Name der Figur"><button class="main">${mein?'Ändern':'Festlegen'}</button></form>${mein?`<p class="sub good">Deine Wahl: ${e(mein)}</p>`:''}`:'<p class="sub">Gleich geht es los.</p>'}</div>`+
   leiste(p=>[p.ok?'ist fertig':'überlegt',p.ok])+(host?fuss('Weiter','Wer nichts einträgt, dessen Figur kommt aus der Liste.'):'')}
  const meine=g.ph==='antw'?(offen?.a?.j??store.get('stimme')?.[S.z]):null,JN=['Nein','Ja','Unklar'],J=g.jetzt;
  const titel=a?(g.gew==='x'?'Abgebrochen, zu wenige Spieler':'Das wart ihr'):g.ph==='plopp'?(g.erg.art==='r'?(g.erg.x?`${e(nm(g.dran))} hat es erraten!`:`Falsch geraten`):g.erg.x===1?'Ja!':g.erg.x===0?'Nein':'Unklar, noch eine Frage'):g.ph==='antw'?(ichDran?'Die anderen antworten':J.art==='r'?`Stimmt der Tipp von ${e(nm(g.dran))}?`:`${e(nm(g.dran))} fragt`):dran?'Du bist dran':`${e(nm(g.dran))} ist dran`;
  const karte=id=>{const p=S.pl.find(p=>p.id===id),k=kenn[id],an=!a&&g.dran===id,st=g.ok[id]?`${g.ok[id]}. erraten`:g.auf[id]?'aufgegeben':p&&(!p.on||p.weg)?(p.on?'pausiert':'offline'):a?'nicht erraten':g.ph==='antw'&&!an?(p?.ok?'hat geantwortet':'überlegt'):g.m?`${g.q[id]} ${g.q[id]===1?'Frage':'Fragen'}`:an?'fragt gerade':`${g.zug[id]} ${g.zug[id]===1?'Zug':'Züge'}`;
   return `<div class="ka ${an?'an':''} ${g.ok[id]?'gel':''}">${k?`<strong class="zet">${e(k)}</strong>`:`<strong class="zet gh" aria-label="${id===me?'Deine Figur ist geheim':'Geheim'}">?</strong>`}${face(p?.f||0)}<b>${e(nm(id))}${id===me?' (du)':''}</b><small class="${g.ok[id]?'ok':''}">${st}</small>${a&&p?.plus?`<em>+${p.plus}</em>`:''}</div>`};
  const wen=mit&&!ichDran?g.dran:mit?me:g.dran,l=(wen&&g.fr[wen]||[]);
  const notiz=mit?`<label class="notiz"><b>Deine Notizen</b><textarea id="no${g.n}" data-fest maxlength="2000" spellcheck="false" placeholder="Nur du siehst das, z. B.: Mann, lebt noch, kein Sportler"></textarea></label>`:'';
  const liste=`<section class="lis ${g.m?'':'nur'}">${g.m?`<h2>${wen===me?'Deine Fragen':`Fragen von ${e(nm(wen))}`}</h2>${l.length?`<ul>${l.map(([t,x])=>`<li><span>${t?e(t):'Laut gestellte Frage'}</span><b class="a${x}">${JN[x]}</b></li>`).reverse().join('')}</ul>`:'<p class="sub">Noch keine.</p>'}`:''}${notiz}</section>`;
  const spruch=J&&g.ph!=='frage'?`<p class="spr">${J.art==='r'?`Bin ich <b>${e(J.t)}</b>?`:J.t?e(J.t):ichDran?'Du hast deine Frage laut gestellt.':`Hör ${e(nm(g.dran))} zu.`}</p>`:'';
  const tun=dran&&!g.m?`<p class="spr">Stell deine Ja/Nein-Fragen im Voicechat.</p><button type="button" id="b-next" class="main naechst">Antwort war Nein: Nächster</button>
   <form id="f-r" class="eing rat"><input id="r${S.z}" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Deine Lösung" placeholder="Ich weiß es: Name"><button class="ratk">Raten</button></form>
   <p class="sub">Bei Ja fragst du einfach weiter. Ein falscher Tipp beendet deinen Zug. <button type="button" id="b-auf" class="link">${gibAuf===S.z?'Wirklich aufgeben?':'Aufgeben'}</button></p>`
   :dran?`<form id="f-u" class="eing fra"><input id="u${S.z}" maxlength="120" autocomplete="off" enterkeyhint="send" aria-label="Deine Ja/Nein-Frage" placeholder="Bin ich …?"><button class="main">Fragen</button><button type="button" id="b-laut2">Ich frage laut</button></form>
   <form id="f-r" class="eing rat"><input id="r${S.z}" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Deine Lösung" placeholder="Ich weiß es: Name"><button class="ratk">Raten</button></form>
   <p class="sub">Bei Ja darfst du weiterfragen, bei Nein oder falschem Tipp ist der Nächste dran. <button type="button" id="b-auf" class="link">${gibAuf===S.z?'Wirklich aufgeben?':'Aufgeben'}</button></p>`
   :g.ph==='antw'&&mit&&!ichDran?`${spruch}<div class="ant" role="group" aria-label="Deine Antwort">${[1,0,2].map(x=>`<button data-j="${x}" class="a${x}" aria-pressed="${meine===x}">${x===2?'Weiß nicht':J.art==='r'?(x?'Stimmt':'Stimmt nicht'):JN[x]}</button>`).join('')}</div><p class="sub">Für ${e(nm(g.dran))} als <b>${e(kenn[g.dran]||'?')}</b>. Die Mehrheit zählt.</p>`
   :g.ph==='plopp'?`${spruch}<p class="erg a${g.erg.x}">${g.erg.art==='r'?(g.erg.x?`Richtig: ${e(kenn[g.dran]||J.t)}`:'Leider nein'):JN[g.erg.x]}</p>`
   :`${spruch}<p class="sub">${!mit?'Du bist ab dem nächsten Spiel dabei.':g.ph==='antw'?'Gleich siehst du die Antwort.':!g.m&&kenn[g.dran]?`<span class="spr">${e(nm(g.dran))} ist ${e(kenn[g.dran])}</span><br>Antwortet im Voicechat mit Ja oder Nein.`:g.ok[me]?'Du hast deine Figur schon erraten und hilfst nur noch beim Antworten.':`Warte auf die Frage von ${e(nm(g.dran))}.`}</p>`;
  return kopf(titel,`${g.total>1?`<span class="chip">Spiel ${g.n} von ${g.total}</span>`:''}${!a&&g.max?`<span class="chip">Zug ${g.zug[g.dran]}/${g.max}</span>`:''}`)+
  `<div class="karten ${g.reihe.length>5?'viele':''} ${a?'gross':''}" style="--c:${g.reihe.length>5?Math.ceil(g.reihe.length/2):g.reihe.length}">${g.reihe.map(karte).join('')}</div>
  ${a?'':`<div class="zwei"><section class="tun">${tun}</section>${liste}</div>`}
  ${i?.hint?`<p class="sub bad" role="status">${e(i.hint)}</p>`:''}${host||a?fuss(a?weiterText():g.ph==='antw'?'Antworten beenden':g.ph==='frage'?'Überspringen':'Weiter'):''}`},
 nach(){
  const o=$('no'+S.g.n);if(o&&!o.da){const k=S.code+S.rd+S.g.n;o.da=1;o.value=store.get('notiz')?.[k]||'';o.oninput=()=>store.set('notiz',{[k]:o.value})}
  const x=$('u'+S.z);if(x&&!x.da){x.da=1;if(matchMedia('(pointer:fine)').matches)x.focus({preventScroll:true})}},
 klick(b,d){
  if(d.j){store.set('stimme',{[S.z]:+d.j});sende({j:+d.j})}
  else if(b.id==='b-next')sende({next:1});
  else if(b.id==='b-laut2')sende({laut:1});
  else if(b.id==='b-auf'){if(gibAuf===S.z){gibAuf=0;sende({auf:1})}else{gibAuf=S.z;draw()}}},
 absenden(f){
  const r=f==='f-r',x=$((r?'r':'u')+S.z),t=clip(x?.value,120);if(!t)return;x.value='';
  if(f==='f-fig')store.set('fig',{[S.code+S.rd+S.g.n]:clip(t,40)});sende(r?{r:t}:{t})},
 auto(){const x=$('u'+S.z);if(x&&clip(x.value,120))sende({t:x.value})}
});
