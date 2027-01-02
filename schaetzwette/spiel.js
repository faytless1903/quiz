// Schätzrunde: Alle schätzen verdeckt dieselbe Zahl. Je näher dran, desto mehr Punkte.
const KAT=CATS.filter(c=>!c.hl&&c.id!=='breite');       // Breitengrade mit Minuswerten eignen sich nicht zum Eintippen
const wert=(g,v)=>g.y?String(v):zahl(v,v<100?2:v<1000?1:0)+(g.u?' '+g.u:'');
// „1.500“, „1500,5“, „83 Mio“, „1,4 Mrd“
function lies(t){
 const m=String(t).toLowerCase().replace(/\s/g,'').match(/^([\d.,]+)(tsd|tausend|mio|millionen|mrd|milliarden)?\.?$/);if(!m)return null;
 let s=m[1];if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'').replace(',','.');else if(/^\d*,\d+$/.test(s))s=s.replace(',','.');else if(!/^\d+(\.\d+)?$/.test(s))return null;
 const f={tsd:1e3,tausend:1e3,mio:1e6,millionen:1e6,mrd:1e9,milliarden:1e9}[m[2]]||1,x=+s*f;return isFinite(x)&&x<1e15?x:null;
}
// Bei Einheit „Mio.“ zählt eine Eingabe wie „83 Mio“ als 83
const eingabe=(g,t)=>{let x=lies(t);if(x!=null&&/^Mio/.test(g.u)&&/[a-z]/i.test(t))x=x/1e6;return x};
const LOHN=[3,2,1];                              // Punkte für Platz 1, 2 und 3, wenn die Schätzung nah genug dran ist
// Bis „nah“ gibt es volle Punkte, bis „fern“ einen weniger, darüber nichts. Zahlen: 20 % und 50 % der richtigen Antwort.
// Jahreszahlen: 5 und 15 Jahre, bei lange zurückliegenden Ereignissen entsprechend mehr.
const grenzen=(f,v)=>{if(f.y){const alt=new Date().getFullYear()-v;return[Math.max(5,alt*.1),Math.max(15,alt*.25)]}return[v*.2,Math.max(v*.5,Number.isInteger(v)?1:0)]};
function lohn(f,v,d,platz){const[nah,fern]=grenzen(f,v),x=(LOHN[platz-1]||0)-(d>nah*1.000001?1:0),p=d>fern*1.000001?0:Math.max(0,x);return platz===1?Math.max(1,p):p}
const TOPF={mix:FRAGEN};for(const k of KAT)TOPF[k.id]=k.d.split('\n').map(l=>{const i=l.lastIndexOf('|');return{id:k.id+':'+l.slice(0,i),k:k.id,name:l.slice(0,i),v:+l.slice(i+1)}});
// Zahlenstrahl für die Auflösung: erst die Schätzungen von der schlechtesten zur besten, dann die Lösung.
// Liegen die Werte sehr weit auseinander, ist der Strahl verkürzt (logarithmisch), sonst klebt alles am Rand.
function strahl(f,v,l,wer,weg){
 const nah=grenzen(f,v)[0],alle=[v,...l.map(x=>x.v)],pos=alle.filter(x=>x>0),log=!f.y&&pos.length>1&&Math.max(...pos)/Math.min(...pos)>12,
  t=x=>log?Math.log10(Math.max(x,Math.min(...pos)/2)):x,band=[Math.max(log?Math.min(...pos)/2:0,v-nah),v+nah],T=[...alle,...band].map(t),a=Math.min(...T),b=Math.max(...T)-a||1,X=x=>6+88*(t(x)-a)/b;
 // Beschriftungen auseinanderziehen, die Linie zeigt weiter auf den echten Wert
 const n=l.length,ab=Math.min(13,88/Math.max(1,n-1)),p=l.map(x=>({...x,x:X(x.v)})).sort((q,r)=>q.x-r.x);p.forEach((q,i)=>q.lx=i?Math.max(q.x,p[i-1].lx+ab):q.x);
 for(let i=n-1;i>=0;i--)p[i].lx=Math.min(p[i].lx,i===n-1?94:p[i+1].lx-ab);
 const reihe=[...l].sort((q,r)=>r.d-q.d),st=Math.min(.4,2/Math.max(1,n)),ende=n*st+.35,ton=x=>`animation-delay:${x.toFixed(2)}s`;
 // Nah am Rand rückt das Schild zur Mitte, sonst ragen lange Zahlen aus dem Bild
 const xv=X(v),rand=xv>75?(75-xv)*1.9:xv<25?(25-xv)*1.9:0;
 return `<div class="strahl" style="--ende:${ende.toFixed(2)}s"><div class="oben"><div class="flagge" style="left:${X(v)}%;${ton(ende)}"><div${rand?` style="transform:translateX(${rand.toFixed(1)}%)"`:''}><small>Richtig ist</small><b>${f.ca?'ca. ':''}${e(wert(f,v))}</b></div></div></div>
 <div class="linie"><i class="band" style="left:${X(band[0])}%;width:${X(band[1])-X(band[0])}%;${ton(ende)}"></i></div>
 <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">${p.map(q=>`<path d="M${q.x} 0L${q.lx} 20" style="${ton(reihe.findIndex(r=>r.v===q.v)*st)}"/>`).join('')}</svg>
 <div class="tipps">${p.map(q=>`<div class="tp ${q.platz===1?'sieg':''}" style="left:${q.lx}%;width:${Math.max(ab,9)}%;${ton(reihe.findIndex(r=>r.v===q.v)*st)}"><span class="koepfe">${wer(q).map(m=>face(m.f)).join('')}</span><b>${e(wert(f,q.v))}</b><small>${e(wer(q).map(m=>m.name).join(', '))}</small><em>${q.pkt?'+'+q.pkt:'0'}</em></div>`).join('')}</div></div>`;
}
starte({
 key:'schaetz2',titel:'Schätzrunde',min:2,cats:[{id:'mix',t:'Gemischte Fragen',icon:'<path d="M17 17q0-9 8-9t8 8q0 6-8 9v6M25 40v.1"/>'},...KAT.map(c=>({id:c.id,t:c.t,icon:ICON[c.id]}))],
 text:'Keiner weiß es genau. Wer am nächsten dran ist, punktet.',
 leute:'Für 2 bis 10 Spieler.',
 opts:[{k:'n',t:'Fragen',a:[[10,'10'],[15,'15'],[20,'20'],[30,'30']],d:10},{k:'t',t:'Bedenkzeit',a:[[0,'aus'],[20,'20 s'],[40,'40 s'],[60,'60 s']],d:40}],
 lokal:g=>g.ph==='tipp'?'r':null,
 lokalText:'Ihr schätzt nacheinander und gebt das Gerät weiter. Aufgelöst wird erst, wenn alle dran waren.',
 neu(){
  const c=H.cfg.cat,n=H.cfg.n;let l;
  if(TOPF[c])l=ziehe(TOPF[c],x=>x.id,n);
  else{ // Zufall: ein Drittel gemischte Fragen, der Rest reihum aus allen Kategorien
   const m=Math.round(n/3),kat=mix(KAT),anz={};for(let i=0;i<n-m;i++){const id=kat[i%kat.length].id;anz[id]=(anz[id]||0)+1}
   l=mix([...ziehe(FRAGEN,x=>x.id,m),...Object.entries(anz).flatMap(([id,z])=>ziehe(TOPF[id],x=>x.id,z))]);
  }
  H.g={n:0,total:l.length,l};this.frage();
 },
 frage(){const g=H.g,f=g.l[g.n++],k=KAT.find(c=>c.id===f.k)||{q:'',t:'Gemischte Fragen',u:f.u,ca:f.ca};Object.assign(g,{f:{id:f.id,name:f.name,q:k.q,t:k.t,u:k.u,y:k.y,ca:k.ca},v:f.v,tips:{},felder:[]});rein();phase('tipp',H.cfg.t)},
 // Gleiche Schätzungen teilen sich eine Karte, gleich weit entfernte den Platz
 aufl(){
  const g=H.g,von={},weit=v=>+Math.abs(v-g.v).toPrecision(9);for(const[id,v]of Object.entries(g.tips))(von[v]??=[]).push(id);
  const l=Object.keys(von).map(v=>({v:+v,von:von[v],d:weit(+v)})).sort((a,b)=>a.d-b.d);
  for(const f of l){f.platz=1+l.filter(x=>x.d<f.d).reduce((s,x)=>s+x.von.length,0);f.pkt=lohn(g.f,g.v,f.d,f.platz);for(const id of f.von)punkte(P(id),f.pkt)}
  g.felder=l;phase('aufl',0);
 },
 act(p,a){const g=H.g;if(g.ph==='tipp'&&typeof a.v==='number'&&isFinite(a.v)&&a.v>=0&&a.v<1e15&&g.tips[p.id]==null)g.tips[p.id]=a.v},
 fertig(id){const g=H.g;return g.ph==='tipp'?g.tips[id]!=null:true},
 weiter(){const g=H.g,a=aktiv();if(g.ph==='tipp'&&a.length&&a.every(p=>this.fertig(p.id)))this.aufl()},
 zeit(){const g=H.g;g.ph==='tipp'?this.aufl():g.n>=g.total?schluss():this.frage()},
 gesehen:g=>[g.f.id],
 sicht(){const g=H.g,a=g.ph==='aufl';return{ph:g.ph,n:g.n,total:g.total,f:g.f,felder:g.felder,v:a?g.v:null}},
 zeige(){
  const g=S.g,i=ich(),f=g.f,mit=i?.in,host=role==='host',chips=`<span class="chip">${e(f.t)}</span><span class="chip">Frage ${g.n} von ${g.total}</span>`;
  if(g.ph==='tipp'){const ok=i?.ok||offen;
   return kopf('Schätz mal',chips)+`<p class="sub">${ok?'Deine Schätzung ist drin. Die anderen überlegen noch.':(LOKAL?`${e(i?.name||'')}, was schätzt du?`:'Alle schätzen gleichzeitig. Die anderen sehen deine Zahl erst danach.')}</p>
   <div class="feldbox"><div class="karte ${f.q?'':'lang'}"><b>${e(f.name)}</b>${f.q?`<span>${e(f.q)}</span>`:''}</div></div>
   ${mit&&!ok?`<form id="f-tipp" class="eing"><label style="--u:${(f.u||'').length}"><input id="tipp${S.z}" inputmode="decimal" autocomplete="off" aria-label="Deine Schätzung" placeholder="${f.y?'Jahr, z. B. 1980':'Deine Schätzung'}"><span>${e(f.u||'')}</span></label><button class="main">Schätzen</button></form><p id="lesen" class="sub" data-fest role="status">&nbsp;</p>`:''}
   ${leiste(p=>p.ok?['hat geschätzt',1]:['überlegt noch'])}${host?fuss('Zeit beenden'):''}`}
  const wer=x=>x.von.map(id=>S.pl.find(p=>p.id===id)).filter(Boolean),n=Math.max(1,g.felder.length);
  const weg=x=>!x.d?'genau richtig':f.y?`${x.d===1?'1 Jahr':x.d+' Jahre'} daneben`:wert(f,x.d)+' daneben';
  return kopf(`${e(f.name)}${f.q?': '+e(f.q):''}`,chips)+(n>0&&g.felder.length?strahl(f,g.v,g.felder,wer,weg):'')+`<p class="loes">Richtig ist: ${f.ca?'ca. ':''}${e(wert(f,g.v))}</p>
  <div class="feldbox liste"><div class="felder" style="--n:${n}">${g.felder.map(x=>`<div class="feld ${x.platz===1?'sieg':''}"><div class="k"><span class="koepfe">${wer(x).map(p=>face(p.f)).join('')}</span><small>${e(wer(x).map(p=>p.name).join(', '))}</small><b>${e(wert(f,x.v))}</b><i>${e(weg(x))}</i></div><span class="z">${x.pkt?`+${x.pkt} ${x.pkt===1?'Punkt':'Punkte'}`:x.platz<4?'zu weit weg':'0 Punkte'}</span></div>`).join('')||'<p class="sub" style="text-align:center">Niemand hat geschätzt.</p>'}</div></div>
  ${leiste(p=>[p.plus?`+${p.plus} ${p.plus===1?'Punkt':'Punkte'}`:'keine Punkte',p.plus>0])}${fuss(weiterText())}`;
 },
 nach(){const x=$('tipp'+S.z),l=$('lesen');if(x&&l&&!x.oninput){x.oninput=()=>{const v=eingabe(S.g.f,x.value);l.textContent=!x.value.trim()?'\u00a0':v==null?'Das ist keine Zahl.':'Du meinst: '+wert(S.g.f,v)};x.focus({preventScroll:true})}},
 // Bots schätzen um die richtige Antwort herum, meist grob und nur selten genau
 bot(){const g=H.g;if(g?.ph!=='tipp')return;for(const p of botsDa())if(g.tips[p.id]==null&&botDran(p,4,14)){botTut(p,{v:this.botZahl(g.f,g.v)});if(H.g.ph!=='tipp')return}},
 botZahl(f,v){
  const n=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());
  if(f.y){const jetzt=new Date().getFullYear();return Math.max(0,Math.min(jetzt,Math.round(v+n()*grenzen(f,v)[1]*.9)))}
  const x=v*Math.exp(n()*.5),st=10**(Math.floor(Math.log10(x||1))-1);if(!v)return Math.floor(Math.random()*3);
  return Number.isInteger(v)&&x<100?Math.max(1,Math.round(x)):+(Math.round(x/st)*st).toPrecision(2)},
 melde(){const g=S.g,f=g.f;return g.ph==='aufl'&&{f:f.name+(f.q?': '+f.q:''),l:wert(f,g.v),ohne:1}},
 absenden(f){if(f!=='f-tipp')return;const v=eingabe(S.g.f,$('tipp'+S.z).value);if(v==null){$('lesen').textContent='Gib eine Zahl ein.';return}sende({v})},
 auto(){const x=$('tipp'+S.z),v=x&&eingabe(S.g.f,x.value);if(v!=null&&x)sende({v})}
});
