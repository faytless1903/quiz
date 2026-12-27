// Flunkerrunde: Jeder erfindet eine Lüge, danach suchen alle die Wahrheit zwischen den Lügen.
const FR=FRAGEN.trim().split('\n').map(l=>{const[q,w,pc]=l.split('|');return{q,w:w.split(';'),pc:pc.split(';')}});
const schoen=t=>{t=clip(t,40).replace(/[.!?,;\s]+$/,'');return t.charAt(0).toUpperCase()+t.slice(1)};
starte({
 key:'flunker',titel:'Flunkerrunde',min:2,gut:3,wenig:'Zu zweit legt der Computer mehr eigene Lügen dazu.',
 text:'Die Wahrheit klingt verrückt. Deine Lüge hoffentlich nicht.',
 regeln:['Zu einer kuriosen Frage erfindet jeder heimlich eine falsche, aber glaubwürdige Antwort.','Danach stehen alle Lügen neben der Wahrheit. Wähle, was du für wahr hältst.','2 Punkte für die Wahrheit und 1 Punkt für jeden, der auf deine Lüge hereinfällt.'],
 leute:'Für 2 bis 10 Spieler, am besten ab 4.',
 opts:[{k:'n',t:'Fragen',a:[[5,'5'],[8,'8'],[12,'12']],d:8},{k:'t',t:'Bedenkzeit',a:[[0,'aus'],[30,'30 s'],[60,'60 s'],[90,'90 s']],d:60}],
 lokal:g=>g.ph==='aufl'?null:'r',
 lokalText:'Ihr schreibt eure Lügen nacheinander und verdeckt. Danach wählt jeder für sich, was wahr ist.',
 neu(){H.g={n:0,total:H.cfg.n,l:ziehe(FR,x=>x.q,H.cfg.n)};this.frage()},
 frage(){const g=H.g;g.f=g.l[g.n++];g.lue={};g.wahl={};g.opt=[];rein();phase('luege',H.cfg.t)},
 wahl(){
  const g=H.g,o=[{t:g.f.w[0],wahr:1,ids:[]}];
  for(const[id,t]of Object.entries(g.lue)){const x=o.find(x=>!x.wahr&&glatt(x.t)===glatt(t));x?x.ids.push(id):o.push({t,ids:[id]})}
  // Der Computer lügt immer mit, bei wenigen Spielern öfter
  const frei=mix(g.f.pc).filter(t=>!o.some(x=>passt(x.t,[t])));for(let i=0;frei.length&&(i<1||o.length<5)&&o.length<12;i++)o.push({t:frei.pop(),ids:[],pc:1});
  g.opt=mix(o);phase('wahl',H.cfg.t?Math.min(60,H.cfg.t):0);
 },
 aufl(){const g=H.g;for(const[id,i]of Object.entries(g.wahl)){const x=g.opt[i];if(x.wahr)punkte(P(id),2);else x.ids.forEach(a=>punkte(P(a),1))}phase('aufl',0)},
 act(p,a){
  const g=H.g;
  if(g.ph==='luege'&&g.lue[p.id]==null){const t=schoen(a.t);if(!glatt(t))return;
   if(passt(t,g.f.w)){p.hint='Das ist zu nah an der Wahrheit. Denk dir etwas anderes aus.';return}
   p.hint='';g.lue[p.id]=t}
  else if(g.ph==='wahl'&&g.opt[a.w]&&!g.opt[a.w].ids.includes(p.id)&&g.wahl[p.id]==null)g.wahl[p.id]=a.w;
 },
 fertig(id){const g=H.g;return g.ph==='luege'?g.lue[id]!=null:g.ph==='wahl'?g.wahl[id]!=null:true},
 weiter(){const g=H.g,a=aktiv();if(g.ph!=='aufl'&&a.length&&a.every(p=>this.fertig(p.id)))g.ph==='luege'?this.wahl():this.aufl()},
 zeit(){const g=H.g;g.ph==='luege'?this.wahl():g.ph==='wahl'?this.aufl():g.n>=g.total?schluss():this.frage()},
 sicht(){const g=H.g,a=g.ph==='aufl';return{ph:g.ph,n:g.n,total:g.total,q:g.f.q,opt:a?g.opt:g.opt.map(x=>({t:x.t})),wahl:a?g.wahl:null}},
 zeige(){
  const g=S.g,i=ich(),mit=i?.in,host=role==='host',ph=['luege','wahl','aufl'].indexOf(g.ph);
  const bar=`<div class="bar">${zurueck()}<div class="schritte">${['1. Lüge erfinden','2. Wahrheit finden','3. Auflösung'].map((t,j)=>`<span class="${j===ph?'an':''}">${t}</span>`).join('')}</div><span class="chip">Frage ${g.n} von ${g.total}</span>${chipZeit()}</div>`;
  const meineL=store.get('luege'+(LOKAL?me:''),sessionStorage),luege=meineL?.k===code+S.rd+'-'+g.n?meineL.t:'';
  if(!ph){const ok=i?.ok||offen;return bar+`<div class="frage gross"><h1>${e(g.q)}</h1></div>
   <p class="sub mitte ${i?.hint?'bad':''}">${i?.hint?e(i.hint):ok?`Deine Lüge ist drin: „${e(luege)}“`:'Erfinde eine falsche Antwort, auf die die anderen hereinfallen. Kurz und glaubwürdig.'}</p>
   ${mit&&!ok?`<form id="f-luege" class="eing"><input id="luege${S.z}" maxlength="40" autocomplete="off" spellcheck="true" aria-label="Deine Lüge" placeholder="Deine Lüge"><button class="main">Abschicken</button></form>`:''}
   ${leiste(p=>p.ok?['hat gelogen',1]:['erfindet noch'])}${host?fuss('Zeit beenden'):''}`}
  const nm=id=>S.pl.find(p=>p.id===id)?.name||'?',mein=o=>luege&&glatt(o.t)===glatt(luege),m=store.get('wahl',sessionStorage),wahl=g.wahl?g.wahl[me]:m?.z===code+S.z+me?m.w:null;
  return bar+`<div class="frage"><h1>${e(g.q)}</h1></div>
  <p class="sub mitte">${ph===1?(i?.ok?'Du hast gewählt. Die anderen überlegen noch.':'Eine Antwort stimmt, die anderen sind gelogen. Welche ist die Wahrheit?'):!LOKAL&&wahl!=null&&g.opt[wahl]?.wahr?'Richtig, du hast die Wahrheit gefunden!':!LOKAL&&wahl!=null&&g.opt[wahl]?`Reingefallen auf ${g.opt[wahl].pc?'den Computer':e(g.opt[wahl].ids.map(nm).join(' und '))}.`:'So war es wirklich:'}</p>
  <div class="karten">${g.opt.map((o,j)=>ph===1?`<button class="k ${mein(o)?'mein':wahl===j?'wahl':''}" data-wahl="${j}" ${mit&&!mein(o)&&!i.ok&&!offen?'':'disabled'}>${e(o.t)}${mein(o)?'<small>Deine Lüge</small>':wahl===j?'<small>Deine Wahl</small>':''}</button>`
   :`<div class="k ${o.wahr?'wahr':'luege'}"><span>${e(o.t)}</span><small>${o.wahr?'Die Wahrheit':o.pc?'Lüge vom Computer':'Lüge von '+e(o.ids.map(nm).join(' und '))}</small><span class="wer">${Object.entries(g.wahl).filter(x=>x[1]===j).map(x=>S.pl.find(p=>p.id===x[0])).filter(Boolean).map(p=>`<span title="${e(p.name)}">${face(p.f)}</span>`).join('')}</span></div>`).join('')}</div>
  ${leiste(p=>ph===1?(p.ok?['hat gewählt',1]:['überlegt noch']):[p.plus?`+${p.plus} ${p.plus===1?'Punkt':'Punkte'}`:'keine Punkte',p.plus>0])}${host||ph===2?fuss(ph===1?'Zeit beenden':weiterText()):''}`;
 },
 nach(){const x=$('luege'+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}},
 // Bots nehmen glaubwürdige Lügen aus der Sammlung zur Frage und finden die Wahrheit in gut einem Drittel der Fälle
 bot(){const g=H.g,ph=g?.ph;if(ph!=='luege'&&ph!=='wahl')return;
  for(const p of botsDa()){if(this.fertig(p.id)||!botDran(p,ph==='wahl'?5:6,ph==='wahl'?14:18))continue;
   if(ph==='luege'){const alle=mix(g.f.pc),da=Object.values(g.lue);botTut(p,{t:alle.find(t=>!da.some(x=>passt(x,[t])))||alle[0]})}
   else{const l=g.opt.map((o,i)=>i).filter(i=>!g.opt[i].ids.includes(p.id)),w=l.find(i=>g.opt[i].wahr);botTut(p,{w:Math.random()<.36?w:mix(l.filter(i=>i!==w))[0]??w})}
   if(H.g?.ph!==ph)return}},
 schick(){const x=$('luege'+S.z),t=x&&schoen(x.value);if(!t||!glatt(t))return;store.set('luege'+(LOKAL?me:''),{k:code+S.rd+'-'+S.g.n,t},sessionStorage);sende({t})},
 klick(b,d){if(d.wahl!=null){store.set('wahl',{z:code+S.z+me,w:+d.wahl},sessionStorage);sende({w:+d.wahl})}},
 absenden(f){if(f==='f-luege')this.schick()},
 auto(){this.schick()}
});
