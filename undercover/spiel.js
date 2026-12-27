// Undercover: Alle haben dasselbe geheime Wort, nur Undercover ein ähnliches. Reihum ein Wort als Hinweis, dann abstimmen.
// Rollen: b = harmlos, u = Undercover, o = ohne Wort
const ROLLE={b:'war harmlos',u:'war Undercover',o:'hatte kein Wort'},HOECHSTENS=6; // so viele Runden, dann gewinnt Undercover
const da=id=>{const p=P(id);return !!p&&p.in&&p.on&&!p.weg},lebt=id=>H.g.leben[id]&&da(id);
starte({
 key:'under',titel:'Undercover',min:3,gut:4,wenig:'Zu dritt geht es, ab 4 Spielern wird es spannender.',
 opts:[{k:'n',t:'Spiele',a:[[1,'1'],[3,'3'],[5,'5'],[8,'8']],d:3},{k:'w',t:'Spieler ohne Wort (ab 4)',a:[[0,'aus'],[1,'an']],d:0},{k:'t',t:'Zeit pro Hinweis',a:[[0,'aus'],[30,'30 s'],[45,'45 s'],[60,'60 s']],d:45}],
 regeln:['Alle bekommen dasselbe geheime Wort, nur einer ein ähnliches. Er weiß selbst nicht, dass er Undercover ist. Ab 7 Spielern sind es zwei.','Reihum gibt jeder ein einziges Wort als Hinweis. Nicht zu deutlich, sonst weiß Undercover Bescheid.','Danach stimmt ihr ab, wer verdächtig ist. Bei Gleichstand fliegt niemand raus.','Sind alle Verdächtigen raus, bekommen die Harmlosen je 100 Punkte. Ist nur noch ein Harmloser übrig, bekommt Undercover 200. Jede richtige Stimme bringt 25 extra.','Mit Spieler ohne Wort: Er muss bluffen. Fliegt er raus und errät das Wort, gewinnt er trotzdem.'],
 lokal:g=>g.ph==='hinweis'?[g.dran,1]:g.ph==='wahl'?{von:g.reihe.filter(lebt)}:g.ph==='rate'?[g.raus,1]:null,
 lokalInfo(){const g=S.g,l=g.reihe.filter(i=>g.hin[i].length);return l.length?`<p class="sub">Bisherige Hinweise: ${l.map(i=>`<b>${e(S.pl.find(p=>p.id===i)?.name)}</b> ${e(g.hin[i].join(', '))}`).join(' · ')}</p>${g.ph==='wahl'?'<p class="sub good">Diskutiert zuerst gemeinsam, dann stimmt jeder für sich ab.</p>':''}`:''},
 lokalText:'Das Gerät geht reihum. Nur wer dran ist, sieht sein Wort und tippt seinen Hinweis. Die Hinweise sehen alle.',
 neu(){H.g={n:0,total:H.cfg.n};this.partie()},
 partie(){
  const g=H.g;rein();const r=mix(H.pl.filter(p=>p.in)).map(p=>p.id);if(r.length<3)return schluss();
  g.n++;const u=r.length>=7?2:1,o=H.cfg.w&&r.length>=4?1:0,rl=mix(r.map((_,i)=>i<u?'u':i<u+o?'o':'b'));
  g.rolle=Object.fromEntries(r.map((id,i)=>[id,rl[i]]));
  g.reihe=mix(r);while(g.rolle[g.reihe[0]]==='o')g.reihe=mix(r);
  g.worte=mix(ziehe(r.some(i=>P(i).bot)?PAARE.filter(x=>hinweiseZu(x)):PAARE,x=>x[0]+x[1],1)[0]);g.leben=Object.fromEntries(r.map(i=>[i,true]));g.hin=Object.fromEntries(r.map(i=>[i,[]]));
  g.rd=0;g.raus=null;g.gew='';g.wahl={};this.hinweise();
 },
 wort(id){const g=H.g;return g.rolle[id]==='o'?'':g.worte[g.rolle[id]==='u'?1:0]},
 hinweise(){H.g.rd++;H.g.gab=[];this.naechster()},
 naechster(){const g=H.g,k=(g.rd-1)%g.reihe.length,r=[...g.reihe.slice(k),...g.reihe.slice(0,k)],id=r.find(i=>lebt(i)&&!g.gab.includes(i));
  if(id){g.dran=id;phase('hinweis',H.cfg.t)}else{g.dran=null;g.wahl={};phase('wahl',H.cfg.t?90:0)}},
 gib(t){const g=H.g;g.hin[g.dran].push(t);g.gab.push(g.dran);this.naechster()},
 zaehle(){
  const g=H.g,n={};for(const[v,z]of Object.entries(g.wahl)){n[z]=(n[z]||0)+1;if(g.rolle[v]==='b'&&g.rolle[z]!=='b')punkte(P(v),25)}
  const m=Math.max(0,...Object.values(n)),w=Object.keys(n).filter(i=>n[i]===m);g.raus=m&&w.length===1?w[0]:null;if(g.raus)g.leben[g.raus]=false;phase('raus',9);
 },
 pruef(){
  const g=H.g,l=g.reihe.filter(lebt),b=l.filter(i=>g.rolle[i]==='b').length,x=l.length-b;
  x===0?this.ende('b'):b<=1||g.rd>=HOECHSTENS?this.ende('u'):this.hinweise();
 },
 ende(w){const g=H.g;g.gew=w;for(const id of g.reihe){const r=g.rolle[id];if(w==='b'&&r==='b')punkte(P(id),100);if(w==='u'&&r!=='b'&&g.leben[id])punkte(P(id),200);if(w==='o'&&r==='o')punkte(P(id),200)}phase('aufl',0)},
 act(p,a){
  const g=H.g;
  if(g.ph==='hinweis'&&g.dran===p.id){
   const t=clip(a.t,24),x=glatt(t),w=glatt(this.wort(p.id));if(!x)return;
   if(/\s/.test(t))p.hint='Nur ein einziges Wort.';
   else if(w&&(x.includes(w)||(x.length>3&&w.includes(x))))p.hint='Das verrät dein geheimes Wort. Nimm etwas anderes.';
   else if(Object.values(g.hin).flat().some(h=>glatt(h)===x))p.hint=`„${t}“ gab es schon.`;
   else this.gib(t)}
  else if(g.ph==='wahl'&&lebt(p.id)&&a.w!==p.id&&g.leben[a.w]===true)g.wahl[p.id]=a.w;
  else if(g.ph==='rate'&&g.raus===p.id&&glatt(clip(a.t,40))){g.tipp=clip(a.t,40);passt(g.tipp,[g.worte[0]])?this.ende('o'):this.pruef()}
 },
 // Bots nehmen Hinweise aus hinweise.js: mal einen, der auf beide Wörter passt, mal einen nur zum eigenen Wort
 bot(){
  const g=H.g,ph=g?.ph;if(!['hinweis','wahl','rate'].includes(ph))return;const h=hinweiseZu(g.worte);
  for(const p of botsDa()){const id=p.id;
   if(ph==='hinweis'&&g.dran===id){if(!botDran(p,3,7))continue;
    const da=Object.values(g.hin).flat().map(glatt),w=glatt(this.wort(id)),gut=t=>{const x=glatt(t);return !da.includes(x)&&!(w&&(x.includes(w)||x.length>3&&w.includes(x)))},eig=mix(h?.[this.wort(id)]||[]).filter(gut),bei=mix(h?.beide||[]).filter(gut),all=mix(ALLGEMEIN).filter(gut);
    const t=g.rolle[id]==='o'?all[0]:(Math.random()<.5?[...eig,...bei]:[...bei,...eig])[0]||all[0];p.hint='';if(t)this.act(p,{t});if(g.gab.length&&g.dran===id||!t)this.gib('–');push()}
   else if(ph==='wahl'&&lebt(id)&&!g.wahl[id]){if(!botDran(p,6,16))continue;
    const l=g.reihe.filter(i=>i!==id&&lebt(i)),v=g.rolle[id]==='b'&&Math.random()<.35?l.filter(i=>g.rolle[i]!=='b'):[];botTut(p,{w:mix(v.length?v:l)[0]})}
   else if(ph==='rate'&&g.raus===id){if(botDran(p,4,9))botTut(p,{t:Math.random()<.35?g.worte[0]:mix(PAARE)[0][0]})}
   else continue;
   if(H.g!==g||g.ph!==ph)return}
 },
 fertig(id){const g=H.g;return g.ph==='wahl'?!!g.wahl[id]:g.ph==='hinweis'?g.gab.includes(id):false},
 weiter(){
  const g=H.g;if(!['hinweis','wahl','rate'].includes(g.ph))return;const l=g.reihe.filter(lebt);
  if(l.length<2)return this.pruef();
  if(g.ph==='hinweis'&&!lebt(g.dran))this.naechster();
  else if(g.ph==='wahl'&&l.every(i=>g.wahl[i]))this.zaehle();
  else if(g.ph==='rate'&&!da(g.raus))this.pruef();
 },
 zeit(){const g=H.g;
  g.ph==='hinweis'?this.gib('–'):g.ph==='wahl'?this.zaehle():g.ph==='raus'?(g.raus&&g.rolle[g.raus]==='o'&&da(g.raus)?(g.tipp='',phase('rate',40)):this.pruef()):g.ph==='rate'?this.pruef():g.n>=g.total?schluss():this.partie()},
 sicht(){const g=H.g,a=g.ph==='aufl';
  return{ph:g.ph,n:g.n,total:g.total,rd:g.rd,reihe:g.reihe,dran:g.dran,leben:g.leben,hin:g.hin,raus:g.raus,gew:g.gew,tipp:a?g.tipp:'',worte:a?g.worte:null,
   rolle:Object.fromEntries(g.reihe.filter(i=>a||!g.leben[i]).map(i=>[i,g.rolle[i]])),wahl:g.ph==='raus'?g.wahl:null,
   geheim:Object.fromEntries(g.reihe.map(i=>[i,verbergen(this.wort(i),i)]))}},
 zeige(){
  const g=S.g,i=ich(),mit=g.reihe.includes(me),leb=mit&&g.leben[me],w=mit?lesen(g.geheim[me]):null,host=role==='host',nm=id=>S.pl.find(p=>p.id===id)?.name||'?',dran=g.ph==='hinweis'&&g.dran===me,a=g.ph==='aufl';
  const meine=g.ph==='wahl'?(offen?.a?.w||store.get('stimme')?.[S.z+(LOKAL?me:'')]):null;
  const titel=g.ph==='hinweis'?(dran?'Du bist dran: ein Wort als Hinweis':`${e(nm(g.dran))} gibt einen Hinweis`):g.ph==='wahl'?'Wer ist verdächtig?':g.ph==='raus'?(g.raus?`${e(nm(g.raus))} fliegt raus und ${ROLLE[g.rolle[g.raus]]}`:'Gleichstand, niemand fliegt raus'):g.ph==='rate'?`${g.raus===me?'Letzte Chance: Wie lautet das Wort?':e(nm(g.raus))+' darf das Wort noch erraten'}`:g.gew==='b'?'Die Harmlosen gewinnen':g.gew==='o'?`${e(nm(g.reihe.find(x=>g.rolle[x]==='o')))} errät das Wort und gewinnt`:'Undercover gewinnt';
  const karte=id=>{const p=S.pl.find(p=>p.id===id),r=g.rolle[id],tot=!g.leben[id],an=g.ph==='hinweis'&&g.dran===id,st=g.wahl?Object.entries(g.wahl).filter(([,z])=>z===id).map(([v])=>nm(v)):[];
   return `<div class="ka ${an?'an':''} ${tot&&!a?'tot':''} ${g.ph==='raus'&&g.raus===id?'opfer':''} ${a&&r!=='b'?'boese':''}">${face(p?.f||0)}<b>${e(nm(id))}${id===me&&!LOKAL?' (du)':''}</b>${r?`<small class="ro">${ROLLE[r]}</small>`:p&&(!p.on||p.weg)?`<small>${p.on?'pausiert':'offline'}</small>`:g.ph==='wahl'?`<small>${p?.ok?'hat gewählt':'überlegt'}</small>`:a?'':''}
   <div class="hi">${g.hin[id].map((h,k)=>`<span><small>${k+1}</small>${e(h)}</span>`).join('')}${an?'<span class="leer">überlegt …</span>':''}</div>
   ${st.length?`<small>Stimmen: ${e(st.join(', '))}</small>`:''}${a&&p?.plus?`<em>+${p.plus}</em>`:''}${g.ph==='wahl'&&leb&&id!==me&&!tot?`<button data-w="${e(id)}" aria-pressed="${meine===id}">${meine===id?'Deine Stimme':'Verdächtig'}</button>`:''}</div>`};
  return kopf(titel,`${g.total>1?`<span class="chip">Spiel ${g.n} von ${g.total}</span>`:''}<span class="chip">Runde ${g.rd}</span>`)+
  `<div class="karten ${g.reihe.length>5?'viele':''}" style="--c:${g.reihe.length>5?Math.ceil(g.reihe.length/2):g.reihe.length}">${g.reihe.map(karte).join('')}</div>
  <div class="unten">${a?`<div class="wort"><small>Das Wort war</small><b>${e(g.worte[0])}</b></div><div class="wort rot"><small>Undercover hatte</small><b>${e(g.worte[1])}</b></div>`:mit?`<div class="wort ${w?'':'rot'}"><small>${w?'Dein geheimes Wort':'Du bist der Spieler'}</small><b>${w?e(w):'ohne Wort'}</b></div>`:''}
  ${dran||(g.ph==='rate'&&g.raus===me)?`<form id="f-u" class="eing"><input id="u${S.z}" maxlength="${dran?24:40}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="${dran?'Dein Hinweis':'Dein Tipp'}" placeholder="${dran?'Dein Hinweis, nur ein Wort':'Welches Wort hatten die anderen?'}"><button class="main">${dran?'Abgeben':'Raten'}</button></form>`
  :`<p class="sub">${a?(g.tipp&&g.gew!=='o'?`Der Spieler ohne Wort tippte auf „${e(g.tipp)}“.`:''):!mit?LOKAL?'':'Du bist ab dem nächsten Spiel dabei.':!leb?'Du bist raus. Verrate nichts!':g.ph==='wahl'?'Diskutiert und stimmt dann ab. Gezählt wird, sobald alle gewählt haben.':g.ph==='hinweis'?(w?'Vergleiche die Hinweise mit deinem Wort.':'Hör gut zu und bluffe.'):''}</p>`}</div>
  ${i?.hint?`<p class="sub bad" role="status">${e(i.hint)}</p>`:''}${host||a?fuss(a?weiterText():g.ph==='hinweis'?'Überspringen':g.ph==='wahl'?'Abstimmung beenden':'Weiter'):''}`;
 },
 nach(){const x=$('u'+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}},
 klick(b,d){if(d.w){store.set('stimme',{[S.z+(LOKAL?me:'')]:d.w});sende({w:d.w})}},
 absenden(f){if(f!=='f-u')return;const x=$('u'+S.z),t=clip(x.value,40);if(!t)return;x.value='';sende({t})},
 auto(){const x=$('u'+S.z);if(x&&clip(x.value,40))sende({t:x.value})}
});
