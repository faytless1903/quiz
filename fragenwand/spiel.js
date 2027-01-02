// Fragenwand: Wer ein Feld wählt, antwortet zuerst. Liegt er falsch, dürfen die anderen buzzern. Falsch oder keine Antwort kostet die Hälfte der Punkte des Feldes. Zwei Runden mit je 6 Kategorien, versteckte Risikofelder und ein Finale mit Einsatz.
// Beim Buzzern zählt die Zeit, die jeder ab der Freigabe auf seinem eigenen Bildschirm gebraucht hat, nicht die Leitung.
const SAMMELN=400,VORSPRUNG=800,BUZZZEIT=12;   // ms warten auf weitere Buzzer, ms Sperre nach falscher Antwort, Sekunden zum Buzzern
const wertVon=f=>(Math.floor(f/6)+1)*100*(H||S).g.r;
const pz=n=>zahl(n).replace('-','−'),pm=n=>(n>0?'+':'')+pz(n);
const stimmt=(t,a)=>passt(String(t).replace(/^\s*(was|wer|wo) (ist|sind|war|waren) /i,''),a);
// Gleiche Antwort heißt meist gleiche Frage in anderen Worten. Bei Zahlen nicht.
const gleich=y=>/^\d/.test(y.a[0])?null:'a:'+y.a[0].toLowerCase();
const wer=id=>S.pl.find(p=>p.id===id)?.name||'?';
let bzZ='',bzAb=0,bzFrei=0,bzWar=true;          // Buzzer auf diesem Gerät: Phase, Freigabe, eigene Freigabe nach Frühstart
const zAn=()=>code+S.z,frei=()=>Date.now()>=bzFrei;
const darf=()=>S?.phase==='play'&&S.g.ph==='buzz'&&ich()?.in&&!S.g.aus.includes(me);
function buzzern(){
 if(!darf()||offen||S.g.bz.includes(me))return;
 if(!frei()){bzFrei=Math.max(bzFrei,Date.now()+250);return}       // zu früh gedrückt: kurze Strafe
 sende({b:Date.now()-bzAb});
}
starte({
 key:'wand',titel:'Fragenwand',min:2,
 opts:[{k:'r',t:'Runden vor dem Finale',a:[[1,'1'],[2,'2']],d:2},{k:'t',t:'Zeit zum Antworten',a:[[10,'10 s'],[15,'15 s'],[25,'25 s']],d:15}],
 lokal:g=>g.ph==='wahl'?[g.dran]:g.ph==='setz'||g.ph==='antw'?[g.wer]:g.ph==='fsetz'||g.ph==='ffrag'?{von:g.fin}:null,
 lokalBuzz(id){if(H.g?.ph==='buzz'&&frei())lokalFuer(id,{b:Date.now()-bzAb})},
 lokalText:'Alle schauen gemeinsam auf die Wand. Zum Buzzern hat jeder einen eigenen Knopf, am PC auch die Zifferntasten. Nur im Finale gebt ihr das Gerät weiter.',
 // ---------- Ablauf (nur beim Admin)
 gesehen:g=>[...(g.k||[]).map(t=>'k:'+t),...(['aufl','faufl'].includes(g.ph)?[g.q,...(gleich({a:[g.a]})?[gleich({a:[g.a]})]:[])]:[])],
 ph(p,s){H.g.dauer=s;phase(p,s)},
 neu(){const n=H.cfg.r,l=ziehe(KAT,k=>'k:'+k.t,n*6+1).map(k=>k.t);H.g={r:0,rn:n,kat:l,dran:mix(H.pl.filter(p=>p.on))[0].id};this.runde()},
 runde(){
  const g=H.g;g.k=g.kat.splice(0,6);g.r++;g.weg=Array(30).fill(0);
  g.fr=g.k.map(t=>KAT.find(k=>k.t===t).s.map(x=>ziehe(x,y=>y.q,1,gleich)[0]));
  // Risikofelder liegen in den drei unteren Reihen, in Runde 2 in verschiedenen Spalten
  g.risk=mix([0,1,2,3,4,5]).slice(0,g.r).map(c=>c+6*(2+Math.floor(Math.random()*3)));
  this.wand();
 },
 wand(){const g=H.g;if(g.weg.every(x=>x))return g.r<g.rn?this.runde():this.finale();rein();this.dranDa();this.ph('wahl',40)},
 // Das Auswählen geht reihum in der Reihenfolge der Spielerliste, egal wer richtig lag
 naechster(id){const l=H.pl,i=l.findIndex(p=>p.id===id);for(let k=1;k<=l.length;k++){const p=l[(i+k)%l.length];if(p.on&&!p.weg)return p.id}return me},
 dranDa(){const g=H.g;if(!aktiv().some(p=>p.id===g.dran))g.dran=this.naechster(g.dran)},
 oeffne(f){
  const g=H.g;g.f=f;g.weg[f]=1;g.q=g.fr[f%6][Math.floor(f/6)];g.wert=wertVon(f);g.vers=[];g.wahl=g.dran;g.risiko=g.risk.includes(f);g.erst=false;g.wer=null;
  if(g.risiko){g.wer=g.dran;this.ph('setz',40)}
  else{g.wer=g.dran;g.erst=true;this.ph('antw',H.cfg.t+10)}   // wer wählt, antwortet immer zuerst
 },
 aus(){return H.g.vers.map(v=>v.id)},
 kann(){const x=this.aus();return aktiv().filter(p=>!x.includes(p.id))},
 buzz(sperre){const g=H.g;g.erst=false;g.wer=null;if(!this.kann().length)return this.aufl();g.bz=[];g.bis=0;g.sperre=sperre;this.ph('buzz',BUZZZEIT+Math.ceil(sperre/1000))},
 zuschlag(){const g=H.g,k=this.kann().map(p=>p.id),b=mix(g.bz).filter(x=>k.includes(x.id)).sort((x,y)=>x.ms-y.ms)[0];if(!b)return this.aufl();g.wer=b.id;this.ph('antw',H.cfg.t)},
 // Leer heißt aufgegeben oder Zeit abgelaufen und zählt wie eine falsche Antwort
 antwort(t,ja){
  const g=H.g,ok=!!t&&(!!ja||stimmt(t,g.q.a));g.vers.push({id:g.wer,t:t||'',ok,x:0});this.rechne();
  if(ok||g.risiko)this.aufl();else this.buzz(VORSPRUNG);
 },
 // Falsch kostet die Hälfte, auf Risikofeldern den ganzen Einsatz
 strafe:g=>g.risiko?g.wert:Math.round(g.wert/2),
 // Punkte der Frage aus allen Antworten neu berechnen. Nach der ersten richtigen zählt keine weitere.
 rechne(){
  const g=H.g;let fertig=null;
  for(const v of g.vers){const x=fertig||v.frei?0:v.ok?g.wert:-this.strafe(g);v.nix=!!fertig;punkte(P(v.id),x-v.x);v.x=x;if(v.ok&&!fertig)fertig=v.id}
 },
 aufl(){H.g.dran=this.naechster(H.g.wahl);this.ph('aufl',H.g.vers.some(v=>v.t&&!v.ok)?10:6)},
 // ---------- Finale
 finale(){
  const g=H.g;rein();g.fin=aktiv().filter(p=>p.pts>0).map(p=>p.id);if(!g.fin.length)return schluss();
  g.fk=g.kat[0];g.q=ziehe(KAT.find(k=>k.t===g.fk).f,y=>y.q,1,gleich)[0];g.set={};g.ft={};g.fok={};this.ph('fsetz',45);
 },
 fda(){return aktiv().filter(p=>H.g.fin.includes(p.id))},
 faufl(){
  const g=H.g;g.fe=g.fin.map(id=>({id,t:g.ft[id]||'',s:g.set[id]||0,vor:P(id)?.pts||0})).sort((a,b)=>a.vor-b.vor);
  for(const v of g.fe){v.ok=!!v.t&&(!!g.fok?.[v.id]||stimmt(v.t,g.q.a));v.x=v.ok?v.s:-v.s;punkte(P(v.id),v.x)}
  this.ph('faufl',0);
 },
 // Andere Worte für dieselbe Lösung erkennt Claude
 frag(p,t,danach){const q=H.g.q;return !!t&&!stimmt(t,q.a)&&Ki.frag(p,{art:'gleich',frage:q.q,antwort:t,hilfe:q.a.join(', ')},u=>danach(!!u?.ok))},
 // ----------
 act(p,a){
  const g=H.g,t=clip(a.t,50);
  if(g.ph==='wahl'){if(p.id===g.dran&&Number.isInteger(a.f)&&g.weg[a.f]===0)this.oeffne(a.f)}
  else if(g.ph==='setz'){if(p.id===g.wer&&a.s!=null){g.wert=Math.round(Math.min(this.hoch(p),Math.max(100,+a.s||0)));this.ph('antw',H.cfg.t+10)}}
  else if(g.ph==='buzz'){if(a.b!=null&&this.kann().includes(p)&&!g.bz.some(b=>b.id===p.id)){g.bz.push({id:p.id,ms:Math.max(0,+a.b||0)});g.bis||=Date.now()+SAMMELN}}
  else if(g.ph==='antw'){if(p.id===g.wer&&(t||a.p&&g.erst)&&!this.frag(p,t,ja=>this.antwort(t,ja)))this.antwort(t)}
  else if(g.ph==='aufl'){const v=g.vers[a.korr];if(p.id===me&&v&&!v.nix&&v.t){v.ok=!v.ok;this.rechne();this.ph('aufl',10)}}
  else if(g.ph==='fsetz'){if(g.fin.includes(p.id)&&a.s!=null)g.set[p.id]=Math.round(Math.min(p.pts,Math.max(0,+a.s||0)))}
  else if(g.ph==='ffrag'){if(g.fin.includes(p.id)&&t&&!g.ft[p.id]){const gib=ja=>{g.ft[p.id]=t;if(ja)g.fok[p.id]=1};if(!this.frag(p,t,gib))gib()}}
  else if(g.ph==='faufl'){const v=g.fe[a.korr];if(p.id===me&&v?.t){v.ok=!v.ok;const x=v.ok?v.s:-v.s;punkte(P(v.id),x-v.x);v.x=x}}
 },
 hoch(p){return Math.max(p.pts,500*(H||S).g.r)},
 fertig(id){const g=H.g;return g.ph==='fsetz'?g.set[id]!=null:g.ph==='ffrag'?!!g.ft[id]:false},
 // Nach jeder Eingabe und wenn jemand geht: Geht es schon weiter?
 weiter(){
  const g=H.g;if(H.phase!=='play'||!g)return;const da=id=>aktiv().some(p=>p.id===id);
  if(g.ph==='wahl'){if(!da(g.dran)){this.dranDa();this.ph('wahl',40)}}
  else if(g.ph==='setz'){if(!da(g.wer))this.aufl()}
  else if(g.ph==='antw'){if(!da(g.wer)){g.vers.push({id:g.wer,t:'',ok:false,frei:true,x:0});g.risiko?this.aufl():this.buzz(VORSPRUNG)}}
  else if(g.ph==='buzz'){const k=this.kann();if(!k.length)this.aufl();else if(k.every(p=>g.bz.some(b=>b.id===p.id)))this.zuschlag()}
  else if(g.ph==='fsetz'){if(this.fda().every(p=>g.set[p.id]!=null))this.ph('ffrag',H.cfg.t+20)}
  else if(g.ph==='ffrag'){if(this.fda().every(p=>g.ft[p.id]))this.faufl()}
 },
 zeit(){
  const g=H.g;
  if(g.ph==='wahl')this.oeffne(mix(g.weg.map((x,i)=>x?-1:i).filter(i=>i>=0))[0]);
  else if(g.ph==='setz'){g.wert=100;this.ph('antw',H.cfg.t+10)}
  else if(g.ph==='antw')this.antwort('');
  else if(g.ph==='buzz')g.bz.length?this.zuschlag():this.aufl();
  else if(g.ph==='aufl')this.wand();
  else if(g.ph==='fsetz')this.ph('ffrag',H.cfg.t+20);
  else if(g.ph==='ffrag')this.faufl();
  else if(g.ph==='faufl')schluss();
 },
 // Was alle sehen dürfen: Lösung erst bei der Auflösung, Risikofelder und Einsätze gar nicht vorher
 zeiten:['bis'],   // Uhrzeiten in H.g, die beim Admin-Wechsel verschoben werden
 sicht(){
  const g=H.g,p=g.ph,o={ph:p,r:g.r,rn:g.rn,dauer:g.dauer,dran:g.dran};
  if(p[0]==='f')return{...o,fin:g.fin,fk:g.fk,q:p==='fsetz'?'':g.q.q,a:p==='faufl'?g.q.a[0]:'',fe:p==='faufl'?g.fe:null};
  if(p==='wahl')return{...o,k:g.k,weg:g.weg};
  return{...o,kat:g.k[g.f%6],feld:wertVon(g.f),wert:g.wert,risiko:g.risiko,erst:g.erst,wer:g.wer,q:p==='setz'?'':g.q.q,a:p==='aufl'?g.q.a[0]:'',vers:g.vers,aus:this.aus(),bz:p==='buzz'?g.bz.map(b=>b.id):[],sperre:g.sperre};
 },
 // ---------- Bots: Leichte Fragen wissen sie oft, schwere selten. Beim Buzzern lassen sie den anderen etwas Zeit.
 bot(){
  const g=H.g,ph=g?.ph;if(!g)return;
  const weiss=p=>{const m=(H.merk??={})[p.id]??={};if(m.q!==g.q.q){m.q=g.q.q;m.w=Math.random()<(ph[0]==='f'?.45:[.88,.72,.5,.25,.17][Math.floor(g.f/6)])}return m.w};
  const falsch=()=>mix((ph[0]==='f'?KAT.find(k=>k.t===g.fk).f:g.fr[g.f%6]).map(x=>x.a[0]).filter(t=>!stimmt(t,g.q.a)))[0]||'keine Ahnung';
  for(const p of botsDa()){
   if(ph==='wahl'&&p.id===g.dran){if(botDran(p,2,4)){const l=g.weg.map((x,i)=>x?-1:i).filter(i=>i>=0);botTut(p,{f:mix(l)[0]})}}
   else if(ph==='setz'&&p.id===g.wer){if(botDran(p,2,4))botTut(p,{s:Math.round(this.hoch(p)*(.3+Math.random()*.4)/50)*50})}
   else if(ph==='buzz'&&this.kann().includes(p)&&!g.bz.some(b=>b.id===p.id)){const m=(H.merk??={})[p.id]??={};
    if(m.bz!==H.z){m.bz=H.z;m.los=Date.now()+g.sperre;m.ms=1800+Math.random()*6000;m.ja=weiss(p)||Math.random()<.15}
    if(m.ja&&Date.now()>=m.los+m.ms)botTut(p,{b:Math.round(m.ms)})}
   else if(ph==='antw'&&p.id===g.wer){if(botDran(p,2.5,5))botTut(p,weiss(p)?{t:g.q.a[0]}:g.erst?{p:1}:{t:falsch()})}
   else if(ph==='fsetz'&&g.fin.includes(p.id)&&g.set[p.id]==null){if(botDran(p,3,8))botTut(p,{s:Math.round(p.pts*(.2+Math.random()*.6))})}
   else if(ph==='ffrag'&&g.fin.includes(p.id)&&!g.ft[p.id]){if(botDran(p,5,13))botTut(p,{t:weiss(p)?g.q.a[0]:falsch()})}
   else continue;
   if(H.g!==g||g.ph!==ph)return}
 },
 // ---------- Anzeige
 zeige(){
  const g=S.g,i=ich(),p=g.ph,host=role==='host';
  if(p==='buzz'&&bzZ!==zAn()){bzZ=zAn();bzAb=bzFrei=Date.now()+g.sperre;bzWar=false}
  if(p==='wahl')return this.zWand(g,i,host);
  if(p[0]==='f')return this.zFinale(g,i,host);
  const mein=g.wer===me&&i?.in,karte=x=>`<div class="fk">${x}</div>`;let k,u='';
  if(p==='setz'){
   k=karte(`<p class="gross gelb">Risikofeld!</p><p class="fr klein">${mein?(LOKAL?`Nur ${e(i.name)} antwortet. Wie viele Punkte setzt du?`:'Nur du antwortest. Wie viele Punkte setzt du?'):e(wer(g.wer))+' setzt gerade Punkte.'}</p>`);
   if(mein)u=this.einsatz(100,this.hoch(i),'Setzen');
  }else if(p==='aufl'){
   k=karte(`<p class="fr klein">${e(g.q)}</p><p class="loes">${e(g.a)}</p>${g.vers.length?`<ul class="vers">${g.vers.map((v,j)=>this.zeile(v,j,host)).join('')}</ul>`:'<p class="sub">Niemand hat gebuzzert.</p>'}`);
  }else{
   // Falsche Antworten sehen alle sofort. Die Zeile steht schon vorher da, damit die Frage nicht springt.
   k=karte(`<p class="fr">${e(g.q)}</p>${g.risiko?'':`<ul class="bisher" aria-label="Bisherige Antworten" aria-live="polite">${g.vers.map(v=>`<li><b>${e(wer(v.id))}</b> ${v.t?`<s>${e(v.t)}</s>`:v.frei?'war weg':'keine Antwort'}</li>`).join('')}</ul>`}`);
   if(p==='buzz'){
    const raus=!i?.in?'Du bist ab der nächsten Frage dabei':g.aus.includes(me)?'Du hast schon geantwortet':'';const meins=offen||g.bz.includes(me);
    u=LOKAL?(frei()?lokalKnoepfe(S.pl.filter(p=>p.in&&!g.aus.includes(p.id)).map(p=>p.id)):'<p class="wart">Gleich dürft ihr buzzern …</p>'):TV?'<p class="wart">Wer es weiß, buzzert!</p>':`<button id="b-buzz" class="buzz" ${raus||meins||!frei()?'disabled':''}>${raus||(meins?'Gebuzzert!':frei()?'Buzzern (Leertaste)':'Gleich …')}</button>`;
   }else u=mein?(offen||i.pr?`<p class="wart">${i.pr?'Claude prüft deine Antwort …':'Deine Antwort ist unterwegs.'}</p>`:`<form id="f-ant" class="eing"><input id="ant${S.z}" maxlength="50" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Deine Antwort" placeholder="${LOKAL?e(i.name)+', deine Antwort':'Deine Antwort'}"><button class="main">Antworten</button>${g.erst?`<button type="button" id="b-pass">Weiß ich nicht (${pz(-this.strafe(g))})</button>`:''}</form>`)
    :`<p class="wart">${e(wer(g.wer))} ${S.pl.find(p=>p.id===g.wer)?.pr?'hat geantwortet, wird geprüft …':'antwortet …'}${g.erst?'<small>Wenn das nicht stimmt, dürft ihr buzzern.</small>':''}</p>`;
  }
  return kopf(`${e(g.kat)} für ${pz(p==='antw'&&g.risiko||p==='aufl'&&g.risiko?g.wert:g.feld)}`,this.chip(g))+k+`<div class="unten">${u}${host&&(p==='aufl'||p==='buzz')?`<button id="b-weiter" class="${p==='aufl'?'main':'still'}">${p==='aufl'?'Weiter':'Auflösen'}</button>`:''}${p==='aufl'&&!host?`<p class="wart">${e(wer(g.dran))} wählt als Nächstes.</p>`:''}</div>`
  +this.spieler(g,q=>{const v=g.vers.find(v=>v.id===q.id);return g.wer===q.id&&p!=='aufl'?(p==='setz'?'setzt':'antwortet'):v?(v.nix?'zählt nicht':v.x?pm(v.x):'war weg'):g.bz.includes(q.id)?'gebuzzert':''},p==='aufl'?'':g.wer);
 },
 chip:g=>`<span class="chip">Runde ${g.r} von ${g.rn}</span>`,
 zeile:(v,j,host)=>`<li><span>${e(wer(v.id))}: ${v.t?e(v.t):v.frei?'war weg':'keine Antwort'}</span><b class="${v.x>0?'plus':v.x<0?'neg':''}">${v.nix?'zählt nicht':pm(v.x)}</b>${host&&v.t&&!v.nix?`<button data-korr="${j}">${v.ok?'Doch falsch':'Gelten lassen'}</button>`:''}</li>`,
 zWand(g,i,host){
  const ichdran=g.dran===me&&i?.in&&!offen,uebrig=g.weg.filter(x=>!x).length;
  return kopf(ichdran&&!LOKAL?'Du bist dran: Wähle ein Feld':`${e(wer(g.dran))} wählt ein Feld`,`${this.chip(g)}${host?'<button id="b-runde">Runde beenden</button>':''}`)+
  `<div class="wand ${ichdran?'an':''}">${g.k.map(k=>`<div class="kat">${e(k)}</div>`).join('')}${g.weg.map((w,f)=>w?'<div class="feld leer"></div>':`<button class="feld" data-f="${f}" ${ichdran?'':'disabled'} aria-label="${e(g.k[f%6])} für ${wertVon(f)}">${pz(wertVon(f))}</button>`).join('')}</div>`
  +this.spieler(g,p=>p.id===g.dran?'wählt':'',g.dran)+`<p class="nur-vor" role="status">${uebrig} Felder übrig</p>`;
 },
 einsatz:(min,max,knopf)=>`<form id="f-setz" class="eing setz"><input id="satz${S.z}" type="number" inputmode="numeric" min="${min}" max="${max}" step="1" aria-label="Einsatz" placeholder="${pz(min)} bis ${pz(max)}"><button type="button" data-satz="${Math.max(min,Math.round(max/2))}">Hälfte</button><button type="button" data-satz="${max}">Alles</button><button class="main">${knopf}</button></form>`,
 zFinale(g,i,host){
  const p=g.ph,dabei=g.fin.includes(me)&&i?.in,ok=i?.ok||offen;let k,u='';
  if(p==='fsetz'){k=`<p class="gross gelb">Finale</p><p class="fr">${e(g.fk)}</p><p class="fr klein">Setzt verdeckt, bevor ihr die Frage seht.</p>`;if(dabei&&!ok)u=this.einsatz(0,i.pts,'Setzen')}
  else if(p==='ffrag'){k=`<p class="fr">${e(g.q)}</p>`;if(dabei&&!ok)u=`<form id="f-ant" class="eing"><input id="ant${S.z}" maxlength="50" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Deine Antwort" placeholder="${LOKAL?e(i.name)+', deine Antwort':'Deine Antwort'}"><button class="main">Antworten</button></form>`}
  else k=`<p class="fr klein">${e(g.q)}</p><p class="loes">${e(g.a)}</p><ul class="vers">${g.fe.map((v,j)=>this.zeile(v,j,host)).join('')}</ul>`;
  if(!u&&p!=='faufl')u=`<p class="wart">${TV?(p==='fsetz'?'Alle setzen verdeckt ihre Punkte.':'Alle schreiben ihre Antwort.'):dabei?(p==='fsetz'?'Dein Einsatz steht.':'Deine Antwort ist drin.')+' Die anderen überlegen noch.':'Im Finale spielt nur mit, wer Pluspunkte hat.'}</p>`;
  return kopf('Finale: '+e(g.fk))+`<div class="fk">${k}</div>`+`<div class="unten">${u}${host?`<button id="b-weiter" class="${p==='faufl'?'main':'still'}">${p==='faufl'?'Zum Endstand':LOKAL?'Überspringen':'Zeit beenden'}</button>`:p==='faufl'?'<p class="wart">Der Admin macht weiter.</p>':''}</div>`
  +this.spieler(g,q=>!g.fin.includes(q.id)?'schaut zu':p==='faufl'?pm(g.fe.find(v=>v.id===q.id)?.x||0):q.ok?(p==='fsetz'?'hat gesetzt':'hat geantwortet'):'überlegt','');
 },
 spieler:(g,text,an)=>`<div class="ppl" style="--c:${S.pl.length>6?5:S.pl.length}">${S.pl.map(p=>`<div class="pp ${p.id===an?'dran':''} ${p.on&&p.in?'':'weg'}">${face(p.f)}<b>${e(p.name)}${p.id===me&&!LOKAL?' (du)':''}</b><em class="${p.pts<0?'neg':''}">${pz(p.pts)}</em><small>${e(!p.on?'offline':p.weg?'pausiert':!p.in?'gleich dabei':text(p))}</small></div>`).join('')}</div>`,
 nach(){for(const id of['ant','satz']){const x=$(id+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}}},
 melde(){const g=S.g;return(g.ph==='aufl'||g.ph==='faufl')&&{titel:g.q,f:(g.kat||g.fk)+': '+g.q,l:g.a}},
 klick(b,d){
  if(d.f)sende({f:+d.f});else if(d.korr)sende({korr:+d.korr});
  else if(d.satz){const x=$('satz'+S.z);if(x)x.value=d.satz}
  else if(b.id==='b-buzz')buzzern();else if(b.id==='b-pass')sende({p:1});
  else if(b.id==='b-runde'&&H?.g?.ph==='wahl'){
   if(Date.now()-sure>4000){sure=Date.now();b.textContent='Restliche Felder weglassen?';setTimeout(()=>{if(b.isConnected)b.textContent='Runde beenden'},4000);return}
   sure=0;H.g.weg.fill(1);this.wand();push()}
 },
 absenden(f){
  if(f==='f-ant'){const t=clip($('ant'+S.z).value,50);if(t)sende({t})}
  else if(f==='f-setz'){const x=$('satz'+S.z);if(x.value!=='')sende({s:Math.min(+x.max,Math.max(+x.min,+x.value||0))})}
 },
 auto(){const a=$('ant'+S.z),s=$('satz'+S.z);if(a&&clip(a.value,50))sende({t:a.value});else if(s&&s.value!=='')this.absenden('f-setz')}
});
// Leertaste buzzert. In Eingabefeldern bleibt sie ein Leerzeichen.
for(const typ of['keydown','keyup'])addEventListener(typ,ev=>{if(ev.code!=='Space'||ev.target.closest?.('input')||S?.phase!=='play'||S.g?.ph!=='buzz')return;ev.preventDefault();if(typ==='keydown'&&!ev.repeat)buzzern()});
setInterval(()=>{
 const g=H?.g;if(!H?.halt&&g?.ph==='buzz'&&g.bis&&Date.now()>g.bis){G.zuschlag();push()}
 if(S?.phase!=='play'||!S.g)return;
 if(S.g.ph==='buzz'&&bzWar!==frei()){bzWar=frei();draw()}
},50);
