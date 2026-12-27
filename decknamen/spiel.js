// Decknamen: Zwei Teams, 25 Wörter. Der Chef kennt alle Farben und gibt ein Wort und eine Zahl, sein Team deckt auf.
// Farben: R/B = Teams, N = neutral, X = Attentäter. g.weiss: Wer den Plan gesehen hat, darf in diesem Spiel nicht mehr raten.
const TEAM={R:'Team Rot',B:'Team Blau'},ANDERE={R:'B',B:'R'},OHNE=10;   // OHNE: Zahl „unbegrenzt“
const da=id=>{const p=P(id);return !!p&&p.in&&p.on&&!p.weg};
const zZahl=z=>z===OHNE?'∞':z;
const teamVon=(g,id)=>g.l.R.includes(id)?'R':g.l.B.includes(id)?'B':null;
const nm=id=>S.pl.find(p=>p.id===id)?.name||'?';
const darfRaten=(g,id)=>g.ph==='raten'&&teamVon(g,id)===g.dran&&!g.weiss.includes(id);
starte({
 key:'deck',titel:'Decknamen',min:4,
 opts:[{k:'n',t:'Spiele',a:[[1,'1'],[3,'3'],[5,'5']],d:1},{k:'t',t:'Zeit pro Zug',a:[[0,'aus'],[60,'1 min'],[120,'2 min'],[180,'3 min']],d:0}],
 regeln:['Zwei Teams suchen ihre Wörter. Nur die beiden Chefs sehen, welches Wort zu welchem Team gehört.','Der Chef gibt ein einziges Wort und eine Zahl, zum Beispiel „Seefahrt 3“. Drei Wörter passen also dazu.','Das Team berät sich und deckt auf, höchstens ein Wort mehr als die Zahl. Bei einem falschen Wort ist das andere Team dran.','Wer den Attentäter aufdeckt, verliert sofort. Sonst gewinnt das Team, dessen Wörter zuerst alle aufgedeckt sind.'],
 // ---------- Ablauf (nur beim Admin)
 neu(){H.g={n:0,total:H.cfg.n,l:{R:[],B:[]},chef:{}};this.teams(true)},
 // Teams auslosen oder behalten. Neue kommen ins kleinere Team, der Chef wechselt nach jedem Spiel.
 teams(neu){
  const g=H.g;rein();const a=H.pl.filter(p=>p.in).map(p=>p.id);
  if(neu)g.l={R:[],B:[]};else for(const t of'RB')g.l[t]=g.l[t].filter(i=>a.includes(i));
  for(const id of mix(a))if(!teamVon(g,id))g.l[g.l.R.length<g.l.B.length?'R':g.l.B.length<g.l.R.length?'B':mix(['R','B'])[0]].push(id);
  for(const t of'RB')if(neu||!g.l[t].includes(g.chef[t]))g.chef[t]=g.l[t][0];
  phase('teams',0);
 },
 chefWeiter(){const g=H.g;for(const t of'RB'){const l=g.l[t];g.chef[t]=l[(l.indexOf(g.chef[t])+1)%l.length]}},
 bereit(){const g=H.g;return['R','B'].every(t=>g.l[t].filter(da).length>1&&da(g.chef[t]))},
 los(){
  const g=H.g;if(!this.bereit())return;g.n++;const s=mix(['R','B'])[0];
  g.w=ziehe(WORTE,x=>x,25);g.f=mix([...s.repeat(9),...ANDERE[s].repeat(8),...'N'.repeat(7),'X']);g.auf=Array(25).fill('');
  g.dran=s;g.weiss=[g.chef.R,g.chef.B];g.verl=[];g.gew='';g.grund='';this.zug();
 },
 zug(){const g=H.g;g.mark={};g.hin=null;phase('hinweis',H.cfg.t)},
 wechsel(){H.g.dran=ANDERE[H.g.dran];this.zug()},
 rest(t){const g=H.g;return g.f.filter((f,i)=>f===t&&!g.auf[i]).length},
 ende(t,grund){const g=H.g;g.gew=t;g.grund=grund;for(const id of g.l[t])punkte(P(id),1);phase('ende',0)},
 decke(k){
  const g=H.g,f=g.f[k];g.auf[k]=f;for(const[i,m]of Object.entries(g.mark))if(m===k)delete g.mark[i];
  g.hin.w.push({t:g.w[k],f});g.hin.rest--;
  if(f==='X')return this.ende(ANDERE[g.dran],`${TEAM[g.dran]} hat den Attentäter aufgedeckt.`);
  for(const t of'RB')if(!this.rest(t))return this.ende(t,'Alle Wörter sind gefunden.');
  if(f!==g.dran||g.hin.rest<1)return this.wechsel();
  H.z++;   // die Uhr läuft weiter, aber ein gleichzeitiger zweiter Klick zählt nicht mehr
 },
 act(p,a){
  const g=H.g,t=teamVon(g,p.id),admin=p.id===me;
  if(g.ph==='teams'){if(!admin)return;
   if(a.neu)this.teams(true);
   else if(a.los)this.los();
   else if(a.um&&teamVon(g,a.um)){const v=teamVon(g,a.um),n=ANDERE[v];g.l[v]=g.l[v].filter(i=>i!==a.um);g.l[n].push(a.um);for(const x of'RB')if(!g.l[x].includes(g.chef[x]))g.chef[x]=g.l[x][0]}
   else if(a.chef&&teamVon(g,a.chef))g.chef[teamVon(g,a.chef)]=a.chef;
   return}
  if(admin&&a.ersatz&&g.ph!=='ende'){                    // Chef ist weg: Ein anderer übernimmt
   const x=a.ersatz,n=g.l[x]?.find(i=>da(i)&&!g.weiss.includes(i));if(n&&!da(g.chef[x])){g.chef[x]=n;g.weiss.push(n);delete g.mark[n]}return}
  if(g.ph==='hinweis'&&p.id===g.chef[g.dran]&&a.t!=null){
   const w=clip(a.t,24),x=glatt(w),z=a.z|0,v=x&&g.w.find((y,i)=>{const b=glatt(y);return !g.auf[i]&&(x.includes(b)&&b.length>2||x===b||x.length>3&&b.includes(x))});
   if(!x||z<0||z>OHNE)return;
   if(/\s/.test(w))p.hint='Nur ein einziges Wort.';
   else if(v)p.hint=`Zu nah an „${v}“, das liegt noch auf dem Brett.`;
   else{g.hin={t:g.dran,x:w,z,w:[],rest:z===0||z===OHNE?99:z+1};g.verl.push(g.hin);phase('raten',H.cfg.t)}
  }else if(darfRaten(g,p.id)){
   if(Number.isInteger(a.m)&&g.auf[a.m]===''){if(g.mark[p.id]===a.m)delete g.mark[p.id];else g.mark[p.id]=a.m}
   else if(Number.isInteger(a.auf)&&g.auf[a.auf]==='')this.decke(a.auf);
   else if(a.fertig&&g.hin.w.length)this.wechsel();
  }
 },
 fertig:()=>false,
 weiter(){},
 zeit(){const g=H.g;if(g.ph==='hinweis'||g.ph==='raten')this.wechsel();else if(g.ph==='ende'){if(g.n>=g.total)schluss();else{this.chefWeiter();this.teams(false)}}},
 // Der Plan geht verschleiert nur an die, die ihn sehen dürfen
 sicht(){
  const g=H.g,o={ph:g.ph,n:g.n,total:g.total,l:g.l,chef:g.chef};if(g.ph==='teams')return{...o,bereit:this.bereit()};
  return{...o,dran:g.dran,w:g.w,auf:g.auf,mark:g.mark,hin:g.hin,verl:g.verl,weiss:g.weiss,gew:g.gew,grund:g.grund,offen:{R:this.rest('R'),B:this.rest('B')},
   plan:g.ph==='ende'?g.f.join(''):'',geheim:Object.fromEntries(g.weiss.map(i=>[i,verbergen(g.f.join(''),i)]))};
 },
 // ---------- Anzeige
 zeige(){return S.g.ph==='teams'?this.zTeams():this.zBrett()},
 zTeams(){
  const g=S.g,host=role==='host',fehlt=S.pl.filter(p=>p.on&&!p.weg&&!teamVon(g,p.id));
  const spalte=t=>`<section class="tm ${t}"><h2>${TEAM[t]}</h2><ul class="who">${g.l[t].map(id=>{const p=S.pl.find(p=>p.id===id);return `<li>${face(p?.f||0)}<span>${e(nm(id))}${id===me?' (du)':''}${p?.on&&!p.weg?'':' – weg'}</span>${g.chef[t]===id?'<b class="cf">Chef</b>':host?`<button data-chef="${e(id)}">Zum Chef</button>`:''}${host?`<button data-um="${e(id)}">${t==='R'?'Zu Blau':'Zu Rot'}</button>`:''}</li>`}).join('')}</ul></section>`;
  return kopf(host?'Passen die Teams?':'Teams',g.total>1?`<span class="chip">Spiel ${g.n+1} von ${g.total}</span>`:'')+`<div class="tms">${spalte('R')}${spalte('B')}</div>
  <p class="sub">${fehlt.length?`${e(fehlt.map(p=>p.name).join(', '))} ${fehlt.length>1?'sind':'ist'} neu und kommt beim Auslosen dazu.`:'Der Chef sieht alle Farben und gibt die Hinweise.'}</p>
  <div class="fuss">${host?`<button id="b-neu">Neu auslosen</button><button id="b-start" class="main" ${g.bereit?'':'disabled'}>Los geht’s</button>${g.bereit?'':'<span class="bad">Jedes Team braucht einen Chef und mindestens einen, der rät.</span>'}`:'<span class="bad">Der Admin stellt die Teams ein.</span>'}</div>`;
 },
 zBrett(){
  const g=S.g,i=ich(),mt=teamVon(g,me),host=role==='host',end=g.ph==='ende',weiss=g.weiss.includes(me),plan=g.plan||(weiss?lesen(g.geheim[me]):''),rate=i?.in&&darfRaten(g,me),gib=i?.in&&g.ph==='hinweis'&&g.chef[g.dran]===me,T=TEAM[g.dran];
  const titel=end?`${TEAM[g.gew]} gewinnt`:gib?`Du gibst einen Hinweis für ${T}`:g.ph==='hinweis'?`${e(nm(g.chef[g.dran]))} sucht einen Hinweis für ${T}`:rate?`${T}: Ihr seid dran`:`${T} rät`;
  const wort=(w,k)=>{const a=g.auf[k],f=a||plan[k]||'',m=Object.keys(g.mark).filter(id=>g.mark[id]===k),mein=g.mark[me]===k;
   return `<div class="kt ${f} ${a?'auf':''} ${plan?'chef':''} ${m.length&&!a?'mk':''}">${rate&&!a?`<button class="wo" data-m="${k}" aria-pressed="${mein}">${e(w)}</button>`:`<span class="wo">${e(w)}</span>`}${m.length&&!a?`<small>${e(m.map(nm).join(', '))}</small>`:''}${rate&&mein&&!a?`<button class="deck" data-auf="${k}">Aufdecken</button>`:''}</div>`};
  const team=t=>`<div class="tk ${t} ${!end&&g.dran===t?'an':''}"><div><b>${TEAM[t]}${mt===t?' (dein Team)':''}</b><span>${g.l[t].map(id=>{const p=S.pl.find(p=>p.id===id);return e(nm(id))+(g.chef[t]===id?' (Chef)':'')+(p?.on&&!p.weg?'':' – weg')}).join(', ')}</span>${host&&!end&&!this.hier(g.chef[t])?`<button data-ersatz="${t}">Neuer Chef</button>`:''}</div><em>${g.offen[t]}</em></div>`;
  const h=g.hin;
  return kopf(titel,g.total>1?`<span class="chip">Spiel ${g.n} von ${g.total}</span>`:'')+`<div class="feld"><div class="brett">${g.w.map(wort).join('')}</div><aside class="rand">${team('R')}${team('B')}
  <div class="verl"><b>Hinweise</b>${g.verl.length?[...g.verl].reverse().map(v=>`<p><b class="t${v.t}">${e(v.x)} ${zZahl(v.z)}</b> ${v.w.map(x=>`<span class="p${x.f}">${e(x.t)}</span>`).join(' ')}</p>`).join(''):'<p>Noch keine.</p>'}</div>
  ${end?`<div class="hin ${g.gew}"><small>${e(g.grund)}</small></div>`:h?`<div class="hin ${g.dran}"><small>Hinweis von ${e(nm(g.chef[g.dran]))}</small><b>${e(h.x)} ${zZahl(h.z)}</b><small>${h.rest>50?'beliebig viele Versuche':h.rest===1?'noch 1 Versuch':`noch ${h.rest} Versuche`}</small></div>`:''}
  ${gib?`<form id="f-hin"><input id="hin${S.z}" maxlength="24" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Dein Hinweis" placeholder="Ein Wort"><select id="zahl${S.z}" aria-label="Anzahl">${[1,2,3,4,5,6,7,8,9,OHNE,0].map(z=>`<option value="${z}" ${z===2?'selected':''}>${zZahl(z)}</option>`).join('')}</select><button class="main">Hinweis geben</button></form>${i.hint?`<p class="bad" role="status">${e(i.hint)}</p>`:''}`
  :rate?`<button id="b-fertig" class="main" ${h.w.length?'':'disabled'}>Zug beenden</button><p class="note">${h.w.length?'':'Tippt ein Wort an und bestätigt mit „Aufdecken“.'}</p>`
  :!mt&&!end?'<p class="note">Du bist ab dem nächsten Spiel dabei.</p>':''}
  ${end?host?`<button id="b-weiter" class="main">${g.n>=g.total?'Zum Endstand':'Nächstes Spiel'}</button>`:'<p class="bad">Der Admin macht weiter.</p>':host&&!gib&&!rate?'<button id="b-weiter" class="still">Zug überspringen</button>':''}</aside></div>`;
 },
 hier:id=>{const p=S.pl.find(p=>p.id===id);return !!p&&p.on&&!p.weg},
 nach(){const x=$('hin'+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}},
 klick(b,d){
  if(d.m)sende({m:+d.m});else if(d.auf)sende({auf:+d.auf});else if(d.um)sende({um:d.um});else if(d.chef)sende({chef:d.chef});else if(d.ersatz)sende({ersatz:d.ersatz});
  else if(b.id==='b-neu')sende({neu:1});else if(b.id==='b-start')sende({los:1});else if(b.id==='b-fertig')sende({fertig:1});
 },
 absenden(f){if(f!=='f-hin')return;const t=clip($('hin'+S.z).value,24);if(t)sende({t,z:+$('zahl'+S.z).value})},
 auto(){const x=$('hin'+S.z);if(x&&clip(x.value,24))this.absenden('f-hin')}
});
