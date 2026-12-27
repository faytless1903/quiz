// Schätzwette: Alle schätzen verdeckt, danach setzt jeder 2 Marken auf die Schätzung, die er für die beste hält.
const KAT=CATS.filter(c=>c.id!=='breite');       // Breitengrade mit Minuswerten eignen sich nicht zum Eintippen
const wert=(g,v)=>g.y?String(v):zahl(v,v<10?2:v<1000?1:0)+(g.u?' '+g.u:'');
// „1.500“, „1500,5“, „83 Mio“, „1,4 Mrd“
function lies(t){
 const m=String(t).toLowerCase().replace(/\s/g,'').match(/^([\d.,]+)(tsd|tausend|mio|millionen|mrd|milliarden)?\.?$/);if(!m)return null;
 let s=m[1];if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'').replace(',','.');else if(/^\d*,\d+$/.test(s))s=s.replace(',','.');else if(!/^\d+(\.\d+)?$/.test(s))return null;
 const f={tsd:1e3,tausend:1e3,mio:1e6,millionen:1e6,mrd:1e9,milliarden:1e9}[m[2]]||1,x=+s*f;return isFinite(x)&&x<1e15?x:null;
}
// Bei Einheit „Mio.“ zählt eine Eingabe wie „83 Mio“ als 83
const eingabe=(g,t)=>{let x=lies(t);if(x!=null&&g.u==='Mio.'&&/[a-z]/i.test(t))x=x/1e6;return x};
const rund=x=>x>=100?+x.toPrecision(2):x>=10?Math.round(x):+x.toPrecision(1);
let gesetzt=[],gZ=-1;
starte({
 key:'schaetz',titel:'Schätzwette',min:2,gut:4,cats:KAT.map(c=>({id:c.id,t:c.t,icon:ICON[c.id]})),
 text:'Keiner weiß es genau. Aber wer weiß, wer es am besten weiß?',
 regeln:['Alle schätzen gleichzeitig und verdeckt dieselbe Zahl.','Jeder setzt 2 Marken auf die Schätzungen, die er für die besten hält, auch auf fremde.','Wer auf die beste Schätzung gesetzt hat, bekommt die Quote. Wer sie abgegeben hat, 3 Punkte extra.'],
 leute:'Für 2 bis 10 Spieler, am besten ab 4. Bei weniger Schätzungen legt der Computer eigene dazu.',
 wenig:'Zu zweit oder zu dritt legt der Computer eigene Schätzungen dazu.',
 opts:[{k:'n',t:'Fragen',a:[[5,'5'],[8,'8'],[12,'12']],d:8},{k:'t',t:'Bedenkzeit',a:[[0,'aus'],[20,'20 s'],[40,'40 s'],[60,'60 s']],d:40}],
 neu(){
  const c=KAT.filter(c=>H.cfg.cat==='*'||c.id===H.cfg.cat),alle=c.map(k=>k.d.split('\n').map(l=>{const i=l.lastIndexOf('|');return{id:k.id+':'+l.slice(0,i),k:k.id,name:l.slice(0,i),v:+l.slice(i+1)}}));
  // Zufall: erst Kategorien mischen, damit sich die Themen abwechseln
  let l;if(alle.length>1){const kat=mix(alle).slice(0,H.cfg.n);l=kat.flatMap(a=>ziehe(a,x=>x.id,1))}else l=ziehe(alle[0],x=>x.id,H.cfg.n);
  H.g={n:0,total:l.length,l};this.frage();
 },
 frage(){const g=H.g,f=g.l[g.n++],k=KAT.find(c=>c.id===f.k);Object.assign(g,{f:{name:f.name,q:k.q,t:k.t,u:k.u,y:k.y,ca:k.ca},v:f.v,tips:{},felder:[],wet:{}});rein();phase('tipp',H.cfg.t)},
 wette(){
  const g=H.g,von={};for(const[id,v]of Object.entries(g.tips))(von[v]??=[]).push(id);
  const soll=4;for(let i=0;Object.keys(von).length<soll&&i<200;i++){const d=(.12+Math.random()*(g.f.y?1:.6))*(Math.random()<.5?-1:1),x=g.f.y?Math.round(g.v+d*Math.max(12,(2027-g.v)*.35)):rund(g.v*(1+d));if(x>0&&x!==g.v&&!(g.f.y&&x>2026)&&!von[x])von[x]=['pc']}
  const l=Object.keys(von).map(Number).sort((a,b)=>a-b),m=(l.length-1)/2;
  g.felder=l.map((v,i)=>({v,von:von[v],q:Math.min(6,2+Math.ceil(Math.abs(i-m)))}));phase('wette',H.cfg.t);
 },
 aufl(){
  const g=H.g,best=Math.min(...g.felder.map(f=>Math.abs(f.v-g.v)));
  for(const f of g.felder)f.sieg=Math.abs(Math.abs(f.v-g.v)-best)<1e-9;
  for(const[id,w]of Object.entries(g.wet))for(const i of w)if(g.felder[i].sieg)punkte(P(id),g.felder[i].q);
  for(const f of g.felder)if(f.sieg)for(const id of f.von)punkte(P(id),3);
  phase('aufl',0);
 },
 act(p,a){
  const g=H.g;
  if(g.ph==='tipp'&&typeof a.v==='number'&&isFinite(a.v)&&a.v>=0&&a.v<1e15&&g.tips[p.id]==null)g.tips[p.id]=a.v;
  else if(g.ph==='wette'&&Array.isArray(a.w)&&a.w.length<3&&a.w.every(i=>g.felder[i]))g.wet[p.id]=a.w;
 },
 fertig(id){const g=H.g;return g.ph==='tipp'?g.tips[id]!=null:g.ph==='wette'?g.wet[id]?.length===2:true},
 weiter(){const g=H.g,a=aktiv();if(g.ph!=='aufl'&&a.length&&a.every(p=>this.fertig(p.id)))g.ph==='tipp'?this.wette():this.aufl()},
 zeit(){const g=H.g;g.ph==='tipp'?this.wette():g.ph==='wette'?this.aufl():g.n>=g.total?schluss():this.frage()},
 sicht(){const g=H.g,a=g.ph==='aufl';return{ph:g.ph,n:g.n,total:g.total,f:g.f,felder:g.felder,wet:g.wet,v:a?g.v:null,tips:a?g.tips:null}},
 zeige(){
  const g=S.g,i=ich(),f=g.f,mit=i?.in,host=role==='host',chips=`<span class="chip">${e(f.t)}</span><span class="chip">Frage ${g.n} von ${g.total}</span>`;
  const nm=id=>id==='pc'?'Computer':S.pl.find(p=>p.id===id)?.name||'?';
  if(g.ph==='tipp'){const ok=i?.ok||offen;
   return kopf('Schätz mal',chips)+`<p class="sub">${ok?'Deine Schätzung ist drin. Die anderen überlegen noch.':'Alle schätzen gleichzeitig. Die anderen sehen deine Zahl erst danach.'}</p>
   <div class="feldbox"><div class="karte"><b>${e(f.name)}</b><span>${e(f.q)}</span></div></div>
   ${mit&&!ok?`<form id="f-tipp" class="eing"><label><input id="tipp${S.z}" inputmode="decimal" autocomplete="off" aria-label="Deine Schätzung" placeholder="${f.y?'Jahr, z. B. 1980':'Deine Schätzung'}"><span>${e(f.u||'')}</span></label><button class="main">Schätzen</button></form><p id="lesen" class="sub" data-fest role="status">&nbsp;</p>`:''}
   ${leiste(p=>p.ok?['hat geschätzt',1]:['überlegt noch'])}${host?fuss('Zeit beenden'):''}`}
  if(gZ!==S.z){gZ=S.z;gesetzt=[]}
  const wett=g.ph==='wette',w=wett&&i?gesetzt:g.wet[me]||[],n=g.felder.length;
  const wer=j=>Object.entries({...g.wet,...(wett&&mit?{[me]:w}:{})}).flatMap(([id,l])=>l.filter(x=>x===j).map(()=>S.pl.find(p=>p.id===id))).filter(Boolean);
  return kopf(`${e(f.name)}: ${e(f.q)}`,chips)+(wett?`<p class="sub">Setz deine 2 Marken auf die Schätzung, die am nächsten dran ist. Außen gibt es mehr.</p>`:`<p class="loes">Richtig ist: ${f.ca?'ca. ':''}${e(wert(f,g.v))}</p>`)+
  `<div class="feldbox" style="display:grid"><div class="felder" style="--n:${n}">${g.felder.map((x,j)=>`<button class="feld ${x.sieg?'sieg':''}" data-feld="${j}" style="--i:${j}" ${wett&&mit&&w.length<2?'':'disabled'}><span class="k"><small>${e(x.von.map(nm).join(', '))}</small><b>${e(wert(f,x.v))}</b></span><span class="s"></span><span class="z">zahlt ${x.q}-fach</span><span class="m">${wer(j).map(p=>`<span class="tok ${p.id===me?'ich':''}" title="${e(p.name)}">${face(p.f)}</span>`).join('')}</span></button>`).join('')}</div></div>
  ${wett&&mit?`<div class="fuss"><span class="sub">${w.length===2?'Beide Marken gesetzt.':w.length?'Du hast noch 1 Marke. Klick auf ein Feld.':'Du hast 2 Marken. Klick auf ein Feld.'}</span>${w.length?'<button id="b-zur">Marken zurücknehmen</button>':''}</div>`:''}
  ${leiste(p=>wett?(p.ok?['hat gesetzt',1]:['setzt noch']):[p.plus?`+${p.plus} Punkte`:'keine Punkte',p.plus>0])}${host||!wett?fuss(wett?'Zeit beenden':weiterText()):''}`;
 },
 nach(){const x=$('tipp'+S.z),l=$('lesen');if(x&&l&&!x.oninput){x.oninput=()=>{const v=eingabe(S.g.f,x.value);l.textContent=!x.value.trim()?'\u00a0':v==null?'Das ist keine Zahl.':'Du meinst: '+wert(S.g.f,v)};x.focus({preventScroll:true})}},
 klick(b,d){if(d.feld!=null){gesetzt=[...gesetzt,+d.feld].slice(0,2);sende({w:gesetzt})}else if(b.id==='b-zur'){gesetzt=[];sende({w:[]})}},
 absenden(f){if(f!=='f-tipp')return;const v=eingabe(S.g.f,$('tipp'+S.z).value);if(v==null){$('lesen').textContent='Gib eine Zahl ein.';return}sende({v})},
 auto(){const x=$('tipp'+S.z),v=x&&eingabe(S.g.f,x.value);if(v!=null&&x)sende({v})}
});
