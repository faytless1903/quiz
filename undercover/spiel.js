// Undercover im Imposter-Format: Alle kennen dasselbe geheime Wort, nur der Imposter nicht. Er bekommt stattdessen einen Tipp.
// Mehrere Runden lang gibt jeder reihum ein Wort, danach wird abgestimmt.
// Stimmen kann man schon ab der ersten Runde abgeben und ändern. Legt sich mehr als die Hälfte auf dieselbe Person fest, wird sofort aufgelöst.
// Der Imposter darf jederzeit einmal das Wort raten: richtig gewinnt, falsch verliert.
let raten='';
const offenPh=g=>g.ph==='hinweis'||g.ph==='wahl';
const getroffen=(t,w)=>{const a=glatt(t),b=glatt(w);return passt(t,[w])||Math.min(a.length,b.length)>3&&Math.abs(a.length-b.length)<3&&(a.startsWith(b)||b.startsWith(a))};
const da=id=>{const p=P(id);return !!p&&p.in&&p.on&&!p.weg};
starte({
 key:'under',titel:'Undercover',min:3,gut:4,wenig:'Zu dritt geht es, ab 4 Spielern wird es spannender.',
 opts:[{k:'n',t:'Spiele',a:[[1,'1'],[3,'3'],[5,'5'],[8,'8']],d:3},{k:'r',t:'Runden bis zur Abstimmung',a:[[2,'2'],[3,'3'],[4,'4']],d:3},{k:'t',t:'Zeit pro Hinweis',a:[[0,'aus'],[30,'30 s'],[45,'45 s'],[60,'60 s']],d:45}],
 lokal:g=>g.ph==='hinweis'?[g.dran,1]:g.ph==='wahl'?{von:g.reihe.filter(da)}:null,
 lokalInfo(){const g=S.g,l=g.reihe.filter(i=>g.hin[i].length);return l.length?`<p class="sub">Bisherige Hinweise: ${l.map(i=>`<b>${e(S.pl.find(p=>p.id===i)?.name)}</b> ${e(g.hin[i].join(', '))}`).join(' · ')}</p>${g.ph==='wahl'?'<p class="sub good">Diskutiert zuerst gemeinsam, dann stimmt jeder für sich ab.</p>':''}`:''},
 lokalText:'Das Gerät geht reihum. Nur wer dran ist, sieht sein Wort und tippt seinen Hinweis. Die Hinweise sehen alle.',
 neu(){H.g={n:0,total:H.cfg.n};this.partie()},
 partie(){
  const g=H.g;rein();const r=mix(H.pl.filter(p=>p.in)).map(p=>p.id);if(r.length<3)return schluss();
  const x=ziehe(r.some(i=>P(i).bot)?WOERTER.filter(w=>w.h):WOERTER,w=>w.w,1)[0];
  Object.assign(g,{n:g.n+1,imp:mix(r)[0],reihe:r,wort:x.w,tipp:mix(x.t)[0],bh:x.h,hin:Object.fromEntries(r.map(i=>[i,[]])),rd:0,runden:H.cfg.r,raus:null,gew:'',wahl:{},ger:null});this.hinweise();
 },
 hinweise(){H.g.rd++;H.g.gab=[];this.naechster()},
 naechster(){
  const g=H.g,k=(g.rd-1)%g.reihe.length,id=[...g.reihe.slice(k),...g.reihe.slice(0,k)].find(i=>da(i)&&!g.gab.includes(i));
  if(id){g.dran=id;phase('hinweis',H.cfg.t)}else if(g.rd<g.runden)this.hinweise();
  // Haben schon alle gestimmt, bleibt nach dem letzten Hinweis noch kurz Zeit zum Ändern
  else{g.dran=null;phase('wahl',g.reihe.filter(da).every(i=>g.wahl[i])?20:H.cfg.t?90:0)}},
 gib(t){const g=H.g;g.hin[g.dran].push(t);g.gab.push(g.dran);this.naechster()},
 // Nur wer allein die meisten Stimmen hat, ist überführt. Bei Gleichstand kommt der Imposter davon.
 zaehle(){
  const g=H.g,n={};for(const z of Object.values(g.wahl))n[z]=(n[z]||0)+1;
  const m=Math.max(0,...Object.values(n)),w=Object.keys(n).filter(i=>n[i]===m);g.raus=m&&w.length===1?w[0]:null;g.gew=g.raus===g.imp?'b':'i';
  for(const id of g.reihe){if(id===g.imp){if(g.gew==='i')punkte(P(id),200)}else punkte(P(id),(g.gew==='b'?100:0)+(g.wahl[id]===g.imp?25:0))}
  phase('raus',6);
 },
 mehrheit(){const g=H.g,l=g.reihe.filter(da),n={};for(const i of l)if(g.wahl[i])n[g.wahl[i]]=(n[g.wahl[i]]||0)+1;return Object.values(n).some(x=>x>l.length/2)},
 rate(t){
  const g=H.g,ok=getroffen(t,g.wort);g.ger={t,ok};g.dran=null;g.gew=ok?'i':'b';
  for(const id of g.reihe){if(id===g.imp){if(ok)punkte(P(id),200)}else punkte(P(id),(ok?0:100)+(g.wahl[id]===g.imp?25:0))}
  phase('aufl',0);
 },
 // Stimme und Rateversuch gelten für das ganze Spiel, nicht nur für die laufende Phase
 spaet(a){return a.n===H.g?.n&&('w' in a||'r' in a)},
 abbruch(){H.g.gew='x';phase('aufl',0)},
 act(p,a){
  const g=H.g;if(!offenPh(g))return;
  if('r' in a){const t=clip(a.r,40);if(p.id===g.imp&&glatt(t))this.rate(t)}
  else if('w' in a){if(!g.reihe.includes(p.id))return;if(a.w===null){if(g.ph==='hinweis')delete g.wahl[p.id]}else if(a.w!==p.id&&g.reihe.includes(a.w))g.wahl[p.id]=a.w}
  else if(g.ph==='hinweis'&&g.dran===p.id){
   const t=clip(a.t,24),x=glatt(t),w=p.id===g.imp?'':glatt(g.wort);if(!x)return;
   if(/\s/.test(t))p.hint='Nur ein einziges Wort.';
   else if(w&&(x.includes(w)||(x.length>3&&w.includes(x))))p.hint='Das verrät das geheime Wort. Nimm etwas anderes.';
   else if(Object.values(g.hin).flat().some(h=>glatt(h)===x))p.hint=`„${t}“ gab es schon.`;
   else this.gib(t)}
 },
 // Bots kennen Hinweise aus hinweise.js. Ein Bot als Imposter bleibt allgemein oder hängt sich ab Runde 2 an das, was er gehört hat.
 bot(){
  const g=H.g,ph=g?.ph;if(ph!=='hinweis'&&ph!=='wahl')return;
  for(const p of botsDa()){const id=p.id,imp=id===g.imp;
   if(ph==='hinweis'&&g.dran===id){if(!botDran(p,3,7))continue;
    const da=[...Object.values(g.hin).flat(),g.tipp].map(glatt),w=glatt(g.wort),gut=t=>{const x=glatt(t);return !da.includes(x)&&!(x.includes(w)||x.length>3&&w.includes(x))},eig=mix(g.bh||[]).filter(gut),all=mix(ALLGEMEIN).filter(gut);
    const t=(imp?(g.rd>1&&Math.random()<.5?[...eig,...all]:all):[...eig,...all])[0];p.hint='';if(t)this.gib(t);else this.gib('–');push()}
   else if(ph==='wahl'&&!g.wahl[id]){if(!botDran(p,6,16))continue;
    const l=g.reihe.filter(i=>i!==id);botTut(p,{w:!imp&&Math.random()<.35?g.imp:mix(l)[0]})}
   else continue;
   if(H.g!==g||g.ph!==ph)return}
 },
 fertig(id){const g=H.g;return g.ph==='wahl'?!!g.wahl[id]:g.ph==='hinweis'?g.gab.includes(id):false},
 weiter(){
  const g=H.g;if(g.ph!=='hinweis'&&g.ph!=='wahl')return;const l=g.reihe.filter(da);
  if(l.length<3||!da(g.imp))return this.abbruch();
  if(g.ph==='hinweis'&&this.mehrheit())this.zaehle();
  else if(g.ph==='hinweis'&&!da(g.dran))this.naechster();
  else if(g.ph==='wahl'&&l.every(i=>g.wahl[i]))this.zaehle();
 },
 zeit(){const g=H.g;g.ph==='hinweis'?this.gib('–'):g.ph==='wahl'?this.zaehle():g.ph==='raus'?phase('aufl',0):g.n>=g.total?schluss():this.partie()},
 gesehen:g=>[g.wort],
 sicht(){const g=H.g,a=g.ph==='aufl';
  return{ph:g.ph,n:g.n,total:g.total,rd:g.rd,runden:g.runden,reihe:g.reihe,dran:g.dran,hin:g.hin,raus:g.raus,ab:offenPh(g)?Object.keys(g.wahl):[],ger:g.ger,gew:a||g.ph==='raus'?g.gew:'',wort:a?g.wort:null,tipp:a?g.tipp:null,imp:a||g.ph==='raus'&&g.raus===g.imp?g.imp:null,wahl:a||g.ph==='raus'?g.wahl:null,
   geheim:Object.fromEntries(g.reihe.map(i=>[i,verbergen(i===g.imp?'!'+g.tipp:g.wort,i)]))}},
 zeige(){
  const g=S.g,i=ich(),mit=g.reihe.includes(me),gw=mit?lesen(g.geheim[me]):null,imp=!!gw?.startsWith('!'),w=imp?gw.slice(1):gw,host=role==='host',nm=id=>S.pl.find(p=>p.id===id)?.name||'?',dran=g.ph==='hinweis'&&g.dran===me,a=g.ph==='aufl';
  const frei=mit&&offenPh(g)&&(!LOKAL||g.ph==='wahl'||dran),meine=!frei?null:offen?.a&&'w' in offen.a?offen.a.w:g.ab.includes(me)?store.get('stimme')?.[this.sk()]:null;
  const titel=g.ph==='hinweis'?(dran?'Du bist dran: ein Wort als Hinweis':`${e(nm(g.dran))} gibt einen Hinweis`):g.ph==='wahl'?'Wer ist der Imposter?':g.ph==='raus'?(g.raus?`${e(nm(g.raus))} war ${g.imp?'der Imposter!':'nicht der Imposter'}`:'Gleichstand, niemand ist überführt'):g.gew==='x'?'Abgebrochen, weil jemand fehlt':g.ger?`${e(nm(g.imp))} war der Imposter und hat ${g.ger.ok?'das Wort erraten':`falsch geraten: „${e(g.ger.t)}“`}`:g.gew==='b'?`${e(nm(g.imp))} wurde als Imposter überführt`:`${e(nm(g.imp))} war der Imposter und gewinnt`;
  const karte=id=>{const p=S.pl.find(p=>p.id===id),an=g.ph==='hinweis'&&g.dran===id,st=g.wahl?Object.entries(g.wahl).filter(([,z])=>z===id).map(([v])=>nm(v)):[];
   return `<div class="ka ${an?'an':''} ${g.ph==='raus'&&g.raus===id?'opfer':''} ${g.imp===id?'boese':''}">${face(p?.f||0)}<b>${e(nm(id))}${id===me&&!LOKAL?' (du)':''}</b>${g.imp===id?'<small class="ro">Imposter</small>':p&&(!p.on||p.weg)?`<small>${p.on?'pausiert':'offline'}</small>`:g.ph==='wahl'?`<small>${p?.ok?'hat gewählt':'überlegt'}</small>`:g.ph==='hinweis'?`<small>${g.ab.includes(id)?'hat schon gestimmt':'&nbsp;'}</small>`:''}
   <div class="hi">${g.hin[id].map((h,k)=>`<span><small>${k+1}</small>${e(h)}</span>`).join('')}${an?'<span class="leer">überlegt …</span>':''}</div>
   ${st.length?`<small>Stimmen: ${e(st.join(', '))}</small>`:''}${a&&p?.plus?`<em>+${p.plus}</em>`:''}${frei&&id!==me?`<button data-w="${e(id)}" aria-pressed="${meine===id}">${meine===id?'Deine Stimme':'Verdächtig'}</button>`:''}</div>`};
  return kopf(titel,`${g.total>1?`<span class="chip">Spiel ${g.n} von ${g.total}</span>`:''}${a||g.ph==='raus'||g.ph==='wahl'?'':`<span class="chip">Runde ${g.rd}/${g.runden}</span>`}`)+
  `<div class="karten ${g.reihe.length>5?'viele':''}" style="--c:${g.reihe.length>5?Math.ceil(g.reihe.length/2):g.reihe.length}">${g.reihe.map(karte).join('')}</div>
  <div class="unten">${a?`<div class="wort"><small>Das Wort war</small><b>${e(g.wort)}</b></div><div class="wort rot"><small>Tipp für den Imposter</small><b>${e(g.tipp)}</b></div>`:mit?`<div class="wort ${imp?'imp':''}"><small>${imp?'Du bist der Imposter. Dein Tipp':'Das geheime Wort'}</small><b>${e(w)}</b></div>`:''}
  ${dran?`<form id="f-u" class="eing"><input id="u${S.z}" maxlength="24" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Dein Hinweis" placeholder="Nur ein Wort"><button class="main">Abgeben</button></form>`
  :`<p class="sub">${a?'':!mit?LOKAL?'':'Du bist ab dem nächsten Spiel dabei.':g.ph==='wahl'?'Diskutiert und stimmt dann ab. Sobald alle gewählt haben, wird aufgelöst.':g.ph==='hinweis'?(imp?'Alle anderen kennen das geheime Wort. Bluffe und finde es heraus.':'Einer kennt das Wort nicht. Du kannst jederzeit jemanden verdächtigen und deine Stimme noch ändern.'):''}</p>`}</div>
  ${imp&&frei?`<div id="ratbox">${raten===this.sk()?`<form id="f-rat" class="eing"><input id="rat" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Das geheime Wort" placeholder="Wie heißt das Wort?"><button class="main">Festlegen</button><button type="button" id="b-ratzu">Doch nicht</button></form>`:'<button id="b-rat">Wort erraten</button>'}<p class="sub">Ein Versuch: Richtig gewinnst du sofort, falsch verlierst du.</p></div>`:''}
  ${i?.hint?`<p class="sub bad" role="status">${e(i.hint)}</p>`:''}${host||a?fuss(a?weiterText():g.ph==='hinweis'?'Überspringen':g.ph==='wahl'?'Abstimmung beenden':'Weiter'):''}`;
 },
 nach(){const x=$('u'+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}},
 melde(){const g=S.g;return g.ph==='aufl'&&{f:'Wort und Tipp',l:g.wort+' / '+g.tipp,wort:1}},
 sk(){return[S.code,S.rd,S.g.n,LOKAL?me:''].join('-')},
 klick(b,d){
  if(d.w){const w=S.g.ph==='hinweis'&&b.getAttribute('aria-pressed')==='true'?null:d.w;store.set('stimme',{...(LOKAL?store.get('stimme'):{}),[this.sk()]:w});sende({w,n:S.g.n})}
  else if(b.id==='b-rat'){raten=this.sk();draw();$('rat')?.focus()}
  else if(b.id==='b-ratzu'){raten='';draw()}},
 absenden(f){
  if(f==='f-rat'){const t=clip($('rat').value,40);if(t){raten='';sende({r:t,n:S.g.n})}return}
  if(f!=='f-u')return;const x=$('u'+S.z),t=clip(x.value,40);if(!t)return;x.value='';sende({t})},
 auto(){const x=$('u'+S.z);if(x&&clip(x.value,40))sende({t:x.value})}
});
