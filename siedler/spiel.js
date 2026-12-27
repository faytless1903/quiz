// Siedler: Aufbauspiel für 3 oder 4 Spieler. Die Regeln stehen in regeln.js, die Zeichnungen in bilder.js.
const R=REGELN_SIEDLER,RS=R.RS;
let ui={z:-1},festK='',festB='';        // ui: was gerade auf diesem Bildschirm offen ist, gilt nur bis zum nächsten Phasenwechsel
const TEXTE={
 ritter:'Versetze den Räuber und zieh einem Spieler an diesem Feld eine Karte. Drei Ritter bringen die größte Rittermacht.',
 sieg:'Zählt 1 Siegpunkt. Die Karte bleibt verdeckt, bis du damit gewinnst.',strassen:'Baue sofort zwei Straßen, ohne zu bezahlen.',
 erfindung:'Nimm dir zwei beliebige Rohstoffe aus dem Vorrat.',monopol:'Nenne einen Rohstoff. Alle anderen geben dir alle Karten davon.'};
const BAU=[['strasse','Straße','str'],['siedlung','Siedlung','sied'],['stadt','Stadt','stadt'],['karte','Entwicklung']];
const chips=k=>`<span class="chs">${RS.filter(r=>k[r]).map(r=>`${k[r]>1?`<b>${k[r]}×</b>`:''}${chip(r)}`).join('')}</span>`;
const sname=id=>e(S.pl.find(p=>p.id===id)?.name||'Jemand'),farbe=id=>S.g.reihe.indexOf(id);
const karten=n=>n===1?'1 Karte':n+' Karten';

starte({
 key:'siedler',titel:'Siedler',min:3,max:4,
 regeln:['Jeder gründet zwei Siedlungen mit je einer Straße. Die zweite bringt die ersten Rohstoffe.','Würfle. Alle Felder mit dieser Zahl liefern: 1 Karte pro Siedlung, 2 pro Stadt daneben.','Handle mit den anderen, der Bank oder über Häfen. Baue Straßen, Siedlungen und Städte.','Bei einer 7 zieht der Räuber um. Wer mehr als 7 Karten hat, wirft die Hälfte ab.','Längste Handelsstraße (ab 5) und größte Rittermacht (ab 3) bringen je 2 Siegpunkte.','Wer in seinem Zug 10 Siegpunkte hat, gewinnt.'],
 opts:[{k:'t',t:'Zeit pro Zug',a:[[0,'aus'],[90,'90 s'],[180,'3 min']],d:0}],
 neu(){H.merk={};H.g=R.neu(H.pl.map(p=>p.id));rein();this.takt()},
 takt(){const g=H.g,t=H.cfg.t;phase(g.ph,!t||g.ph==='ende'?0:g.ph==='zug'?t:Math.min(t,60))},
 danach(nr){const g=H.g;for(const p of H.pl)p.pts=g.sp[p.id]?R.punkte(g,p.id,g.ph==='ende'):0;if(g.nr!==nr)this.takt()},
 act(p,a){const g=H.g,nr=g.nr;if(R.tun(g,p.id,a))this.danach(nr)},
 fertig:()=>false,
 // Läuft jede Sekunde beim Admin: Höchstens ein Bot handelt, damit man den Zügen folgen kann. Abwerfen und Antworten geht sofort.
 bot(){const g=H.g;if(!g||g.ph==='ende')return;let was=false;H.merk??={};
  for(const p of H.pl){if(!p.bot||!g.sp[p.id])continue;const zug=R.dran(g)===p.id&&g.ph!=='abwurf',a=SIEDLER_BOT.wahl(g,p.id,H.merk[p.id]??={},Date.now()),nr=g.nr;
   if(!a)continue;if(!R.tun(g,p.id,a)&&(!zug||!R.auto(g)))continue;this.danach(nr);was=true;if(zug||g.nr!==nr)break}
  if(was)push()},
 // Wer nicht da ist, wirft bei einer 7 automatisch ab, damit niemand warten muss
 weiter(){const g=H.g;if(g?.ph!=='abwurf')return;const nr=g.nr;for(const id of Object.keys(g.ab)){const p=P(id);if(!p?.on||!p.in)R.auto(g,id)}this.danach(nr)},
 // Zeit abgelaufen oder der Admin spielt für jemanden weiter, der fehlt
 zeit(){const g=H.g,nr=g.nr;if(g.ph==='ende')return this.ende();
  if(g.ph==='abwurf')for(const id of Object.keys(g.ab))R.auto(g,id);
  else{const id=R.dran(g),r=g.runde,p=P(id),da=p?.on&&p.in;let n=0;do R.auto(g);while(!da&&++n<30&&g.runde===r&&g.ph!=='abwurf'&&g.ph!=='ende')}
  this.danach(nr);this.weiter()},
 ende(){const w=P(H.g.sieger);for(const p of H.pl)if(p!==w)p.pts=Math.min(p.pts,9);schluss()},
 sicht(){const g=H.g,aus=g.ph==='ende';return{ph:g.ph,reihe:g.reihe,dran:R.dran(g),runde:g.runde,land:g.land,zahl:g.zahl,haf:g.haf,raeuber:g.raeuber,eck:g.eck,kan:g.kan,bank:g.bank,stapel:g.stapel.length,letzte:g.letzte,wurf:g.wurf,wnr:g.wnr,frei:g.frei,gespielt:g.gespielt,strasse:g.strasse,armee:g.armee,ab:g.ab,an:g.an,log:g.log.slice(-14),sieger:g.sieger,
  offen:Object.fromEntries(g.reihe.map(id=>{const s=g.sp[id];return[id,{k:R.summe(s.k),d:s.dev.length+s.neu.length,r:s.ritter,l:s.lang,v:aus?s.dev.concat(s.neu).filter(c=>c==='sieg').length:0}]})),
  sp:g.sp}},                          // sp enthält die Handkarten, angezeigt wird immer nur die eigene Hand
 zeige(){
  const g=S.g;if(ui.z!==S.z)ui={z:S.z};
  const i=g.sp[me],mein=!!i&&ich()?.in,dran=mein&&g.dran===me,frei=dran&&!offen;
  if(ui.nr!==g.an?.nr){ui.nr=g.an?.nr;if(g.an||ui.sicht==='gegen')ui.sicht=null}
  return `<div class="sied"><div class="links">${zurueck()}<h1 class="stand ${dran?'ich':''}">${this.stand(g,mein,dran)}</h1>${chipZeit()}
  <div class="leute">${g.reihe.map((id,c)=>this.spieler(g,id,c)).join('')}</div>${i?.info?`<p class="info" role="status">${e(i.info)}</p>`:''}${this.verlauf(g)}</div>
  <div class="mitte"><div class="brett">${this.brett(g,mein,frei)}${ui.karte&&i?this.spielen(g,i,frei):''}</div>${i?this.hand(g,i):'<p class="hand zu">Diese Partie läuft schon. Du kannst zuschauen.</p>'}</div>
  <div class="rechts">${this.rechts(g,i,mein,dran,frei)}</div></div>`},
 stand(g,mein,dran){
  const n=sname(g.dran);
  if(g.ph==='ende')return g.sieger===me?'Du hast gewonnen!':`${sname(g.sieger)} hat gewonnen!`;
  if(g.ph==='abwurf')return mein&&g.ab[me]?'Der Räuber kommt: Wirf Karten ab':'Eine 7: Karten werden abgeworfen';
  if(!dran)return{gruenden:`${n} gründet`,wurf:`${n} würfelt`,raeuber:`${n} versetzt den Räuber`,opfer:`${n} zieht eine Karte`,strassen:`${n} baut Straßen`}[g.ph]||`${n} ist dran`;
  return{gruenden:g.letzte===null?'Setze eine Siedlung':'Setze eine Straße daneben',wurf:'Du bist dran',raeuber:'Wohin soll der Räuber?',opfer:'Wen bestiehlst du?',strassen:g.frei===2?'Baue zwei Straßen gratis':'Noch eine Straße gratis'}[g.ph]||(ui.bau?`Wo soll die ${{strasse:'Straße',siedlung:'Siedlung',stadt:'Stadt'}[ui.bau]} hin?`:'Du bist dran')},
 spieler(g,id,c){
  const p=S.pl.find(x=>x.id===id)||{name:'?',f:0},o=g.offen[id],s=id===me?g.sp[id].dev.concat(g.sp[id].neu).filter(x=>x==='sieg').length:0;
  const extra=[g.strasse===id?`Längste Straße (${o.l})`:'',g.armee===id?`Größte Rittermacht (${o.r})`:o.r?o.r+' Ritter':''].filter(Boolean).join(', ');
  return `<div class="sp ${g.dran===id?'dran':''} ${p.on&&p.in?'':'fehlt'}">${gesicht(p.f,c)}<b>${e(p.name)}${id===me?' (du)':''}</b><em aria-label="Siegpunkte">${g.ph==='ende'?p.pts:(p.pts||0)+s}</em><small>${!p.on?'offline, ':!p.in?'pausiert, ':''}${karten(o.k)}</small>${o.d?`<small>${o.d===1?'1 Entwicklungskarte':o.d+' Entwicklungskarten'}</small>`:''}${extra?`<small class="ehre">${extra}</small>`:''}${s&&g.ph!=='ende'?`<small>${s===1?'1 Siegpunkt':s+' Siegpunkte'} verdeckt</small>`:''}</div>`},
 verlauf(g){return `<div class="log" aria-label="Verlauf">${[...g.log].reverse().map(l=>`<p>${l.id?`<b>${sname(l.id)}</b> `:''}${e(l.t)}${l.k?' '+chips(l.k):''}${l.wen?` ${l.k?'von ':''}<b>${sname(l.wen)}</b>`:''}</p>`).join('')}</div>`},
 brett(g,mein,frei){
  const fk=g.land.join('')+g.zahl+g.haf;if(fk!==festK){festK=fk;festB=brettFest(g)}
  let ort='';const eigen=farbe(me),n=g.wurf?g.wurf[0]+g.wurf[1]:0,{ECKE,FELD}=R;
  if(frei){
   const was=g.ph==='gruenden'?(g.letzte===null?'siedlung':'strasse'):g.ph==='strassen'?'strasse':g.ph==='zug'?ui.bau:null;
   if(was)ort=R.plaetze(g,me,was).map(o=>was==='strasse'?`<g class="ort" data-ort="${o}" data-was="strasse" tabindex="0" role="button" aria-label="Straße hier bauen"><path d="${strecke(o,.05)}" stroke="transparent" stroke-width="46"/><path class="puls" d="${strecke(o,.24)}" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="${strecke(o,.24)}" stroke="${SPF[eigen]}" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 15"/></g>`
    :`<g class="ort" data-ort="${o}" data-was="${was}" tabindex="0" role="button" aria-label="${was==='stadt'?'Stadt':'Siedlung'} hier bauen"><circle cx="${ECKE[o].x}" cy="${ECKE[o].y}" r="34" fill="transparent"/><circle class="puls" cx="${ECKE[o].x}" cy="${ECKE[o].y}" r="${was==='stadt'?33:19}" fill="${was==='stadt'?'none':'#fff'}" stroke="${was==='stadt'?'#fff':SPF[eigen]}" stroke-width="7"/></g>`).join('');
   if(g.ph==='raeuber')ort=FELD.map((f,o)=>o===g.raeuber?'':`<g class="ort" data-ort="${o}" data-was="raeuber" tabindex="0" role="button" aria-label="Räuber auf ${g.land[o]==='x'?'die Wüste':R.NAME[g.land[o]]+' '+g.zahl[o]} setzen"><polygon points="${f.e.map(x=>ECKE[x].x+','+ECKE[x].y).join(' ')}" fill="transparent"/><circle class="puls" cx="${f.x}" cy="${f.y+27}" r="39" fill="none" stroke="${DUNKEL}" stroke-width="8"/></g>`).join('')}
  const r=FELD[g.raeuber];
  return `<svg viewBox="-535 -482 1070 964" role="group" aria-label="Spielbrett"><g data-fest id="feld${S.rd}">${festB}</g>
  <g>${g.ph==='zug'||g.ph==='wurf'?FELD.map((f,o)=>n&&g.zahl[o]===n&&o!==g.raeuber&&g.ph==='zug'?`<circle cx="${f.x}" cy="${f.y+27}" r="38" fill="none" stroke="#ff2f6d" stroke-width="8"/>`:'').join(''):''}</g>
  <g>${g.kan.map((id,o)=>id===null?'':strasseBild(o,farbe(id))).join('')}</g>
  <g transform="translate(${r.x+(g.zahl[g.raeuber]?0:22)} ${r.y+30})"><path d="M-24 32q0-40 15-45a19 19 0 1 1 18 0q15 5 15 45z" fill="${DUNKEL}" stroke="#fff" stroke-width="5"/><circle cx="-6" cy="-29" r="3.300" fill="#fff"/><circle cx="6" cy="-29" r="3.300" fill="#fff"/></g>
  <g>${g.eck.map((b,o)=>b?haus(ECKE[o].x,ECKE[o].y,farbe(b.id),b.s):'').join('')}</g><g>${ort}</g></svg>`},
 hand(g,i){
  const dev=['ritter','strassen','erfindung','monopol','sieg'].map(c=>[c,i.dev.filter(x=>x===c).length,i.neu.filter(x=>x===c).length]).filter(x=>x[1]+x[2]);
  const st=(t,n)=>`${[...Array(Math.min(Math.max(n,1),4)-1)].map((_,k)=>`<i style="--n:${k+1};background:${LANDF[t]||'#5b2fc4'}"></i>`).join('')}${karte(t)}${n?`<b>${n}</b>`:''}`;
  return `<div class="hand">${RS.map(r=>`<div class="kt ${i.k[r]?'':'leer'}" aria-label="${i.k[r]} ${R.NAME[r]}">${st(r,i.k[r])}</div>`).join('')}${dev.length?'<span class="strich"></span>':''}${dev.map(([c,a,n])=>`<button class="kt" data-karte="${c}" aria-label="${a+n} ${KNAME[c]}">${st(c,a+n)}${!a&&c!=='sieg'?'<u>neu</u>':''}</button>`).join('')}</div>`},
 // Fenster zum Ansehen und Ausspielen einer Entwicklungskarte
 spielen(g,i,frei){
  const c=ui.karte,da=i.dev.includes(c),k=ui.k||={};if(!da&&!i.neu.includes(c))return '';
  const n=RS.reduce((s,r)=>s+(k[r]||0),0),geht=frei&&da&&!g.gespielt&&['wurf','zug'].includes(g.ph)&&c!=='sieg',soll=Math.min(2,RS.reduce((s,r)=>s+g.bank[r],0));
  const grund=c==='sieg'?'':!da?'Diese Karte hast du gerade erst gekauft. Du kannst sie ab deinem nächsten Zug spielen.':g.dran!==me?'Du kannst sie spielen, wenn du dran bist.':g.gespielt?'Du hast in diesem Zug schon eine Entwicklungskarte gespielt.':c==='strassen'&&!R.plaetze(g,me,'strasse').length?'Du hast gerade keinen Platz für eine Straße.':'';
  return `<div class="dlg" role="dialog" aria-label="${KNAME[c]}"><div class="kt">${karte(c)}</div><div><h2>${KNAME[c]}</h2><p>${TEXTE[c]}</p>${grund?`<p class="bad">${grund}</p>`:''}
  ${geht&&!grund&&(c==='erfindung'||c==='monopol')?`<div class="wahl5">${RS.map(r=>`<button data-nimm="${r}" aria-pressed="${!!k[r]}" aria-label="${R.NAME[r]}">${chip(r)}${c==='erfindung'&&k[r]?`<b>${k[r]}</b>`:''}</button>`).join('')}</div>`:''}
  <div class="row">${geht&&!grund?`<button id="b-spiel" class="main" ${c==='erfindung'&&n!==soll||c==='monopol'&&n!==1?'disabled':''}>Karte spielen</button>`:''}<button id="b-zu">Schließen</button></div></div></div>`},
 // Zähler für Handel und Abwerfen. felder: [Schlüssel, Überschrift, Obergrenze(r)]
 zaehler(felder){return `<div class="zl" style="--f:${felder.length}"><span></span>${felder.map(f=>`<b>${f[1]}</b>`).join('')}${RS.map(r=>`${chip(r)}${felder.map(([k,t,max,zusatz])=>{const v=ui[k]?.[r]||0;return `<span class="st"><button data-m="${k}" data-r="${r}" data-d="-1" ${v?'':'disabled'} aria-label="Weniger ${R.NAME[r]}">−</button><strong>${v}</strong><button data-m="${k}" data-r="${r}" data-d="1" ${v<max(r)?'':'disabled'} aria-label="Mehr ${R.NAME[r]}">+</button>${zusatz?`<small>${zusatz(r)}</small>`:''}</span>`}).join('')}`).join('')}</div>`},
 mengen(){const f=k=>({...R.leer(),...ui[k]});return[f('gib'),f('will')]},
 handel(g,i,gegen){
  const[a,b]=this.mengen(),ok=R.tauschOk(a,b)&&R.hat(i.k,a)&&!offen,fehlt=!gegen&&ok&&!R.andere(g,me).some(x=>g.offen[x].k>=R.summe(b));
  return `<div class="feld"><h2>${gegen?'Gegenangebot':'Handeln'}</h2>${this.zaehler([['gib','Du gibst',r=>b[r]?0:i.k[r],gegen?null:r=>`Bank ${R.kurs(g,me,r)}:1`],['will','Du bekommst',r=>a[r]?0:19]])}
  ${gegen?`<button id="b-gegen" class="main" ${ok?'':'disabled'}>Vorschlagen</button>`:`<button id="b-anbieten" class="main" ${ok&&!fehlt?'':'disabled'}>Mitspielern anbieten</button><button id="b-bank" class="blau" ${!offen&&R.bankOk(g,me,a,b)?'':'disabled'}>Mit der Bank tauschen</button>`}<button id="b-handel">Schließen</button></div>`},
 rechts(g,i,mein,dran,frei){
  const w=g.wurf&&g.ph!=='gruenden'?`<div class="wurf" id="w${g.wnr}"><i>${augen(g.wurf[0])}</i><i>${augen(g.wurf[1])}</i><b>${g.wurf[0]+g.wurf[1]}</b></div>`:'';
  let t='';
  if(g.ph==='ende')return `${w}${role==='host'?'<button id="b-weiter" class="main gross">Zum Endstand</button>':'<p class="bad">Der Admin macht weiter.</p>'}`;
  if(mein&&g.ab[me]){const n=RS.reduce((s,r)=>s+(ui.weg?.[r]||0),0),m=g.ab[me];
   t=`<div class="feld"><h2>Wirf ${m} Karten ab</h2>${this.zaehler([['weg','Abwerfen',r=>n<m?i.k[r]:ui.weg?.[r]||0,r=>`von ${i.k[r]}`]])}<button id="b-abwurf" class="main" ${n===m&&!offen?'':'disabled'}>Abwerfen (${n} von ${m})</button></div>`}
  else if(g.ph==='abwurf')t=`<div class="feld"><h2>Karten abwerfen</h2>${Object.entries(g.ab).map(([id,n])=>`<p>${sname(id)} wirft noch ${karten(n)} ab.</p>`).join('')}</div>`;
  else if(g.ph==='opfer'&&dran)t=`<div class="feld">${R.opfer({...g,reihe:g.reihe,dran:g.reihe.indexOf(g.dran)}).map(id=>`<button class="main" data-opfer="${id}" ${frei?'':'disabled'}>${sname(id)} (${karten(g.offen[id].k)})</button>`).join('')}</div>`;
  else if(g.ph==='wurf'&&dran)t=`<button id="b-wurf" class="main gross" ${frei?'':'disabled'}>Würfeln</button>`;
  else if(g.an&&dran)t=this.antworten(g,i,frei);
  else if(g.an&&mein)t=ui.sicht==='gegen'?this.handel(g,i,true):this.angebot(g,i);
  else if(dran&&g.ph==='zug'&&ui.sicht==='handel')t=this.handel(g,i);
  const bauen=!t||g.ph==='wurf';
  return `${w}${t}${bauen?`<div class="feld bauen"><h2>${dran&&g.ph==='zug'?'Bauen':'Baukosten'}</h2>${BAU.map(([k,n,v])=>{const c=RS.flatMap(r=>Array(R.KOSTEN[k][r]||0).fill(r)),rest=v?i?.[v]:g.stapel,kann=frei&&g.ph==='zug'&&R.hat(i.k,R.KOSTEN[k])&&(v?R.plaetze(g,me,k).length:g.stapel);
   return `<button data-bau="${k}" aria-pressed="${ui.bau===k}" ${kann?'':'disabled'}><span>${n}${rest===undefined?'':`<small>noch ${rest}</small>`}</span>${c.map(chip).join('')}</button>`}).join('')}</div>`:''}
  ${dran&&g.ph==='zug'&&!g.an&&ui.sicht!=='handel'?`<button id="b-handel" class="blau gross" ${frei&&R.summe(i.k)?'':'disabled'}>Handeln</button><button id="b-ende" class="main gross" ${frei?'':'disabled'}>Zug beenden</button>`:''}
  ${this.fehlt(g)}`},
 fehlt(g){if(role!=='host')return '';const p=S.pl.find(x=>x.id===g.dran);return g.ph!=='abwurf'&&p&&(!p.on||!p.in)?`<p class="bad">${e(p.name)} ist gerade nicht da.</p><button id="b-weiter">Zug automatisch spielen</button>`:''},
 angebot(g,i){const a=g.an,aw=a.aw[me],kann=R.hat(i.k,a.will);
  return `<div class="feld"><h2>${sname(g.dran)} bietet an</h2><p>Du bekommst</p>${chips(a.gib)}<p>Du gibst</p>${chips(a.will)}
  ${aw?`<p class="bad">${aw.nein?'Du hast abgelehnt.':aw.ja?'Du bist einverstanden. '+sname(g.dran)+' entscheidet.':'Dein Gegenangebot ist raus.'}</p>`:kann?'':'<p class="bad">Dafür fehlen dir Karten.</p>'}
  <button id="b-ja" class="main" ${kann&&!aw?.ja&&!offen?'':'disabled'}>Annehmen</button><button id="b-gegenauf" class="blau" ${R.summe(i.k)&&!offen?'':'disabled'}>Gegenangebot</button><button id="b-nein" ${aw?.nein||offen?'disabled':''}>Ablehnen</button></div>`},
 antworten(g,i,frei){const a=g.an;
  return `<div class="feld"><h2>Dein Angebot</h2><p>Du gibst</p>${chips(a.gib)}<p>Du bekommst</p>${chips(a.will)}
  <div class="aws">${R.andere(g,me).map(id=>{const w=a.aw[id];return `<div><b>${sname(id)}</b>${!w?'<span>überlegt</span>':w.nein?'<span>lehnt ab</span>':w.ja?`<button class="main" data-an="${id}" ${frei?'':'disabled'}>Tauschen</button>`
   :`<p>Gegenangebot: Du gibst ${chips(w.will)} und bekommst ${chips(w.gib)}</p><button class="main" data-an="${id}" data-v="${w.v}" ${frei&&R.hat(i.k,w.will)?'':'disabled'}>Annehmen</button>`}</div>`}).join('')}</div><button id="b-rueck" ${frei?'':'disabled'}>Angebot zurückziehen</button></div>`},
 klick(b,d){
  const g=S?.g,i=b.id;if(!g)return;const[x,y]=this.mengen();
  if(i==='b-wurf')sende({t:'wurf'});
  else if(i==='b-ende')sende({t:'ende'});
  else if(i==='b-handel'){ui={...ui,bau:null,sicht:ui.sicht?null:'handel',gib:{},will:{}};draw()}
  else if(i==='b-gegenauf'){ui={...ui,sicht:'gegen',gib:{...g.an.will},will:{...g.an.gib}};for(const r of RS)ui.gib[r]=Math.min(ui.gib[r]||0,g.sp[me].k[r]);draw()}
  else if(i==='b-anbieten')sende({t:'angebot',gib:x,will:y});
  else if(i==='b-bank'){ui.gib={};ui.will={};sende({t:'bank',gib:x,will:y})}
  else if(i==='b-gegen'){ui.sicht=null;sende({t:'antwort',nr:g.an.nr,gib:x,will:y})}
  else if(i==='b-ja')sende({t:'antwort',nr:g.an.nr,ja:1});
  else if(i==='b-nein')sende({t:'antwort',nr:g.an.nr,nein:1});
  else if(i==='b-rueck')sende({t:'zurueck'});
  else if(i==='b-abwurf')sende({t:'abwurf',k:{...R.leer(),...ui.weg}});
  else if(i==='b-zu'){ui.karte=null;draw()}
  else if(i==='b-spiel'){const c=ui.karte,k={...R.leer(),...ui.k};ui.karte=null;sende({t:'spiel',c,k,r:RS.find(r=>k[r])})}
  else if(d.karte){ui.karte=ui.karte===d.karte?null:d.karte;ui.k={};draw()}
  else if(d.nimm){const n=RS.reduce((s,r)=>s+(ui.k[r]||0),0);if(ui.karte==='monopol')ui.k={[d.nimm]:1};else if(n>=2)ui.k={[d.nimm]:1};else if((ui.k[d.nimm]||0)<g.bank[d.nimm])ui.k[d.nimm]=(ui.k[d.nimm]||0)+1;draw()}
  else if(d.m){(ui[d.m]||={})[d.r]=(ui[d.m][d.r]||0)+ +d.d;draw()}
  else if(d.opfer)sende({t:'opfer',id:d.opfer});
  else if(d.an)sende({t:'annehmen',nr:g.an.nr,id:d.an,...(d.v?{v:+d.v}:{})});
  else if(d.bau==='karte'){ui.bau=null;sende({t:'karte'})}
  else if(d.bau){ui.bau=ui.bau===d.bau?null:d.bau;ui.karte=null;draw()}
 },
 ort(el){const t=el.dataset.was;ui.bau=null;sende({t,o:+el.dataset.ort})}
});
// Bauplätze sind gezeichnete Flächen und keine Knöpfe, deshalb eigene Klicks und Tasten
$('app')?.addEventListener('click',ev=>{const o=ev.target.closest('[data-ort]');if(o)G.ort(o)});
$('app')?.addEventListener('keydown',ev=>{const o=ev.target.closest('[data-ort]');if(o&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();G.ort(o)}});
