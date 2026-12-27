// Siedler: Oberfläche. Die Regeln stehen in regeln.js, die Zeichnungen in bilder.js, die Computergegner in bot.js.
const R=REGELN_SIEDLER,RS=R.RS,K8=R.K8;
// ui: was gerade auf diesem Bildschirm offen ist, gilt nur bis zum nächsten Phasenwechsel. Reiter und Hand bleiben, wie man sie stellt.
let gesehen=null;                       // Zug und Wurf, die auf diesem Bildschirm schon gezeigt wurden
let ui={z:-1},festK='',festB='',reiter='bauen',handAuf=false,handZu=0;      // handZu: Zeitgeber, solange die Hand gerade einklappt
const TEXTE={
 ritter:'Versetze den Räuber und zieh einem Spieler an diesem Feld eine Karte. Drei Ritter bringen die größte Rittermacht.',
 sieg:'Zählt 1 Siegpunkt. Die Karte bleibt verdeckt, bis du damit gewinnst.',strassen:'Baue sofort zwei Straßen oder Schiffe, ohne zu bezahlen.',
 erfindung:'Nimm dir zwei beliebige Rohstoffe aus dem Vorrat.',monopol:'Nenne einen Rohstoff. Alle anderen geben dir alle Karten davon.'};
const FTEXT={
 alchemie:'Bestimme beide Augenwürfel selbst. Nur das Ereignis wird gewürfelt.',kran:'Dein nächster Stadtausbau in diesem Zug kostet eine Ware weniger.',bergbau:'Du bekommst 2 Erz für jedes Gebirge, an dem du baust.',
 bewaesserung:'Du bekommst 2 Getreide für jedes Ackerland, an dem du baust.',tauschchips:'Vertausche zwei Zahlen auf dem Brett. 2, 6, 8 und 12 bleiben liegen.',ingenieur:'Baue kostenlos eine Stadtmauer.',
 medizin:'Mach für 2 Erz und 1 Getreide aus einer Siedlung eine Stadt.',schmied:'Werte bis zu zwei Ritter kostenlos auf.',strassenbau:'Baue zwei Straßen oder Schiffe kostenlos.',
 haendler:'Stell den Händler auf ein Feld neben deinem Gebäude. Du tauschst dessen Rohstoff 2:1 und hast 1 Siegpunkt, solange er dir gehört.',hafen:'Biete jedem Mitspieler einen Rohstoff an. Wer Handelswaren hat, muss dir eine dafür geben.',
 flotte:'Tausche eine Sorte bis zum Ende deines Zuges 2:1.',abgaben:'Sieh dir die Hand eines Spielers mit mehr Punkten an und nimm 2 Karten.',warenmonopol:'Nenne eine Handelsware. Jeder gibt dir 1 davon.',rohmonopol:'Nenne einen Rohstoff. Jeder gibt dir bis zu 2 davon.',
 steuern:'Versetze den Räuber und zieh jedem an diesem Feld eine Karte.',diplomatie:'Entferne eine offene Straße. War es deine eigene, baust du sie woanders neu.',motivation:'Aktiviere alle deine Ritter kostenlos.',
 hochzeit:'Jeder mit mehr Punkten schenkt dir 2 Karten.',intrige:'Vertreibe einen fremden Ritter, der an deinem Netz steht.',sabotage:'Alle mit mindestens so vielen Punkten wie du werfen die Hälfte ihrer Karten ab.',
 spionage:'Sieh dir die Fortschrittskarten eines Spielers an und nimm eine.',verrat:'Ein Spieler verliert einen Ritter. Du stellst einen gleich starken auf.'};
const BAUNAME={strasse:'die Straße',schiff:'das Schiff',siedlung:'die Siedlung',stadt:'die Stadt',mauer:'die Mauer',ritter:'der Ritter'};
const STUFE3={wiss:'Aquädukt: ein Rohstoff, wenn du leer ausgehst',hand:'Gilde: Waren 2:1 tauschen',poli:'Festung: mächtige Ritter'};
const chips=k=>`<span class="chs">${K8.filter(r=>k[r]).map(r=>`${k[r]>1?`<b>${k[r]}×</b>`:''}${chip(r)}`).join('')}</span>`;
const sname=id=>e(S.pl.find(p=>p.id===id)?.name||'Jemand'),farbe=id=>S.g.reihe.indexOf(id);
const karten=n=>n===1?'1 Karte':n+' Karten',anz=id=>R.summe(S.g.sp[id].k),kraft=(g,id)=>g.rit.reduce((n,r)=>n+(r?.id===id&&r.an?r.n:0),0);

starte({
 key:'siedler',titel:'Siedler',min:3,max:4,
 regeln:['Jeder gründet zwei Siedlungen mit je einer Straße. Die zweite bringt die ersten Rohstoffe.','Würfle. Alle Felder mit dieser Zahl liefern: 1 Karte pro Siedlung, 2 pro Stadt daneben.','Handle mit den anderen, der Bank oder über Häfen. Baue Straßen, Siedlungen und Städte.','Bei einer 7 zieht der Räuber um. Wer mehr als 7 Karten hat, wirft die Hälfte ab.','Wer in seinem Zug 10 Siegpunkte hat, gewinnt.','Seefahrer: Baue Schiffe und besiedle neue Inseln, das bringt je 2 Punkte extra. Ziel: 14 Punkte.','Städte & Ritter: Baue Städte mit Handelswaren aus und halte mit Rittern die Barbaren auf. Ziel: 13 Punkte, mit Seefahrer 16.'],
 opts:[{k:'see',t:'Seefahrer',a:[[0,'aus'],[1,'an']],d:0},{k:'sr',t:'Städte & Ritter',a:[[0,'aus'],[1,'an']],d:0},{k:'t',t:'Zeit pro Zug',a:[[0,'aus'],[90,'90 s'],[180,'3 min']],d:0}],
 /* ---------- Ablauf beim Admin ---------- */
 neu(){H.merk={};H.g=R.neu(H.pl.map(p=>p.id),{see:H.cfg.see,sr:H.cfg.sr});rein();this.takt()},
 takt(){const g=H.g,t=H.cfg.t;phase(g.ph,!t||g.ph==='ende'?0:g.ph==='zug'?t:Math.min(t,60))},
 danach(nr){const g=H.g;for(const p of H.pl)p.pts=g.sp[p.id]?R.punkte(g,p.id,g.ph==='ende'):0;if(g.nr!==nr)this.takt()},
 act(p,a){const g=H.g,nr=g.nr;if(R.tun(g,p.id,a))this.danach(nr)},
 fertig:()=>false,
 // Läuft jede Sekunde beim Admin: Höchstens ein Bot handelt, damit man den Zügen folgen kann. Antworten geht sofort.
 bot(){const g=H.g;if(!g||g.ph==='ende')return;let was=false;H.merk??={};const show=Einblendung.an();
  for(const p of H.pl){if(!p.bot||!g.sp[p.id])continue;const zug=R.dran(g)===p.id&&g.ph!=='warten';if(zug&&show)continue;      // erst weiterspielen, wenn alle den Wurf gesehen haben
   const a=SIEDLER_BOT.wahl(g,p.id,H.merk[p.id]??={},Date.now()),nr=g.nr;
   if(!a)continue;if(!R.tun(g,p.id,a)){if(!zug&&g.ph!=='warten')continue;R.auto(g,zug?undefined:p.id)}this.danach(nr);was=true;if(zug||g.nr!==nr)break}
  if(was)push()},
 // Wer nicht da ist, antwortet auf Forderungen automatisch, damit niemand warten muss
 weiter(){const g=H.g;for(let n=0;g?.ph==='warten'&&n<9;n++){const nr=g.nr,id=Object.keys(g.soll).find(id=>{const p=P(id);return !p?.on||!p.in});if(!id)return;R.auto(g,id);this.danach(nr)}},
 // Zeit abgelaufen oder der Admin spielt für jemanden weiter, der fehlt
 zeit(){const g=H.g,nr=g.nr;if(g.ph==='ende')return this.ende();
  if(g.ph==='warten')for(const id of Object.keys(g.soll))R.auto(g,id);
  else{const id=R.dran(g),r=g.runde,p=P(id),da=p?.on&&p.in;let n=0;do R.auto(g);while(!da&&++n<40&&g.runde===r&&g.ph!=='warten'&&g.ph!=='ende')}
  this.danach(nr);this.weiter()},
 ende(){const g=H.g,w=P(g.sieger);for(const p of H.pl)if(p!==w)p.pts=Math.min(p.pts,g.ziel-1);schluss()},
 // Die Handkarten stehen im gemeinsamen Stand, angezeigt wird immer nur die eigene Hand
 sicht(){const g=H.g;return{...g,am:R.dran(g),stapel:g.stapel.length,fs:null,folge:null,log:g.log.slice(-16)}},

 /* ---------- Anzeige ---------- */
 zeige(){
  const g=S.g;R.nutze(g);if(ui.z!==S.z)ui={z:S.z};
  const i=g.sp[me],mein=!!i&&ich()?.in,dran=mein&&g.am===me,frei=!!mein&&!offen;
  if(ui.nr!==g.an?.nr){ui.nr=g.an?.nr;if(g.an||ui.sicht==='gegen')ui.sicht=null}
  const w=this.wahl(g,frei);
  return `<div class="sied ${g.sr?'sr':''} ${g.see?'see':''}"><div class="links"><div class="oben">${zurueck()}${chipZeit()}</div><h1 class="stand ${dran||g.soll[me]?'ich':''}">${this.stand(g,mein,dran)}</h1>
  <div class="leute">${g.reihe.map((id,c)=>this.spieler(g,id,c)).join('')}</div>${i?.info?`<p class="info" role="status">${e(i.info)}</p>`:''}${this.verlauf(g)}${i?this.handKlein(g,i):'<p class="note">Diese Partie läuft schon. Du kannst zuschauen.</p>'}</div>
  <div class="mitte">${g.sr?this.barbaren(g):''}<div class="brett">${this.brett(g,w)}</div>${i&&handAuf?this.hand(g,i):''}${i&&ui.karte?this.spielen(g,i,frei&&dran):''}${i&&ui.fk?this.fkFenster(g,i,frei&&dran):''}${dran&&g.ph==='spion'?this.spion(g,frei):''}</div>
  <div class="rechts">${this.rechts(g,i,mein,dran,frei&&dran,frei)}</div></div>`},
 stand(g,mein,dran){
  const n=sname(g.am),f=mein&&g.soll[me];
  if(g.ph==='ende')return g.sieger===me?'Du hast gewonnen!':`${sname(g.sieger)} hat gewonnen!`;
  if(f)return{abwurf:'Wirf Karten ab',nehmen:'Nimm dir Rohstoffe',geben:`Gib ${sname(f.an)} Karten`,ware:`Gib ${sname(f.an)} eine Ware`,ablage:'Du hast zu viele Karten',stapel:'Zieh eine Fortschrittskarte',stadt:'Welche Stadt verlierst du?',flucht:'Wohin flieht dein Ritter?',verrat:'Welchen Ritter gibst du auf?'}[f.art];
  if(g.ph==='warten')return 'Warten auf '+Object.keys(g.soll).map(sname).join(', ');
  if(!dran)return{gruenden:`${n} gründet`,wurf:`${n} würfelt`,raeuber:`${n} versetzt den Räuber`,opfer:`${n} zieht eine Karte`,strassen:`${n} baut Straßen`}[g.ph]||`${n} ist dran`;
  if(ui.wo==='schiffweg')return ui.von==null?'Welches Schiff?':'Wohin mit dem Schiff?';if(ui.wo==='ritterzug')return ui.von==null?'Welcher Ritter?':'Wohin mit dem Ritter?';
  if(ui.wo==='aktiv')return 'Welchen Ritter aktivieren?';if(ui.wo==='auf')return 'Welchen Ritter aufwerten?';if(ui.wo==='verjagen')return 'Welcher Ritter verjagt ihn?';
  if(ui.spiel)return{tauschchips:ui.von==null?'Welche zwei Zahlen?':'Und die zweite Zahl?',haendler:'Wohin soll der Händler?',diplomatie:'Welche Straße entfernst du?',intrige:'Welchen Ritter vertreibst du?',schmied:'Welche Ritter aufwerten?',medizin:'Welche Siedlung?',ingenieur:'Welche Stadt?'}[ui.spiel];
  return{gruenden:g.letzte===null?(g.sr&&g.runde>=g.reihe.length?'Setze eine Stadt':'Setze eine Siedlung'):g.see?'Setze eine Straße oder ein Schiff':'Setze eine Straße daneben',wurf:'Du bist dran',raeuber:g.see&&g.nurR!=='r'?'Räuber oder Seeräuber versetzen':'Wohin soll der Räuber?',opfer:'Wen bestiehlst du?',strassen:g.frei===2?'Baue zweimal gratis':'Noch einmal gratis bauen',verrat:'Wohin mit dem neuen Ritter?',spion:'Nimm eine Karte',abgaben:'Nimm dir 2 Karten'}[g.ph]||(ui.wo?`Wohin soll ${BAUNAME[ui.wo]}?`:'Du bist dran')},
 spieler(g,id,c){
  const p=S.pl.find(x=>x.id===id)||{name:'?',f:0},s=g.sp[id],v=id===me?s.dev.concat(s.neu).filter(x=>x==='sieg').length:0,d=g.sr?s.fk.length:s.dev.length+s.neu.length;
  const extra=[g.strasse===id?`Längste ${g.see?'Route':'Straße'} (${s.lang})`:'',g.armee===id?`Größte Rittermacht (${s.ritter})`:s.ritter?s.ritter+' Ritter':'',s.held?`${s.held}× Retter`:''].filter(Boolean).join(', ');
  return `<div class="sp ${g.am===id?'dran':''} ${p.on&&p.in?'':'fehlt'}">${gesicht(p.f,c)}<b>${e(p.name)}${id===me?' (du)':''}</b><em aria-label="Siegpunkte">${g.ph==='ende'?p.pts:(p.pts||0)+v}</em>
  <small>${!p.on?'offline, ':!p.in?'pausiert, ':''}${karten(anz(id))}${d?`<i class="dk" title="${g.sr?'Fortschrittskarten':'Entwicklungskarten'}" aria-label="${d} ${g.sr?'Fortschrittskarten':'Entwicklungskarten'}">+${d}</i>`:''}</small>${g.sr?`<span class="mini">${R.BER.map(b=>`<i style="background:${FKF[b]}" title="${R.BNAME[b]}">${s.stufe[b]}</i>`).join('')}<small>Ritter ${kraft(g,id)}</small></span>`:''}${extra?`<small class="ehre">${extra}</small>`:''}${v&&g.ph!=='ende'?`<small>${v===1?'1 Siegpunkt':v+' Siegpunkte'} verdeckt</small>`:''}</div>`},
 verlauf(g){return `<div class="log" aria-label="Verlauf">${[...g.log].reverse().map(l=>`<p>${l.id?`<b>${sname(l.id)}</b> `:''}${e(l.t)}${l.k?' '+chips(l.k):''}${l.wen?` ${l.k?'von ':''}<b>${sname(l.wen)}</b>`:''}</p>`).join('')}</div>`},
 barbaren(g){const st=g.eck.filter(b=>b?.s===2).length,r=g.reihe.reduce((n,id)=>n+kraft(g,id),0);
  return `<div class="barb" aria-label="Barbaren: Feld ${g.barb} von 7"><b>Barbaren</b><div class="bahn">${[0,1,2,3,4,5,6,7].map(k=>`<i class="${k<g.barb?'weg':k===7?'ziel':''}">${k===g.barb?`<svg viewBox="-56 -56 112 112">${SYMBOLE.barbar}</svg>`:k===7?`<svg viewBox="-56 -56 112 112">${SYMBOLE.mauer}</svg>`:''}</i>`).join('')}</div><span>Stärke <b>${st}</b></span><span class="${r>=st?'gut':'schlecht'}">Ritter <b>${r}</b></span></div>`},

 /* ---------- Auswahl auf dem Brett ---------- */
 // Was kann man gerade anklicken? {art: e Ecke, k Kante, f Feld; l: Orte; tu: Klick}
 wahl(g,frei){
  if(!frei)return null;const f=g.soll[me],P=w=>R.plaetze(g,me,w),art=w=>({strasse:'k',schiff:'k',diplomatie:'k',schiffweg:'k',haendler:'f',tauschchips:'f'}[w]||'e');
  if(f?.l)return{art:'e',l:f.l,tu:o=>sende({t:f.art,o})};
  if(g.ph==='warten'||g.am!==me)return null;
  const bau=w=>({art:art(w),was:w,l:P(w),tu:o=>{ui.wo=null;sende({t:w,o})}});
  if(g.ph==='gruenden')return g.letzte===null?bau('siedlung'):bau(this.netz(g));
  if(g.ph==='strassen')return bau(this.netz(g));
  if(g.ph==='raeuber')return{art:'f',was:'raeuber',l:R.raeuberZiele(g),tu:o=>sende({t:'raeuber',o})};
  if(g.ph==='verrat')return{art:'e',l:P('verrat'),tu:o=>sende({t:'verratplatz',o})};
  if(g.ph!=='zug')return null;
  if(ui.wo==='schiffweg'||ui.wo==='ritterzug'){const s=ui.wo==='schiffweg';if(ui.von==null)return{art:s?'k':'e',l:P(ui.wo),tu:o=>{ui.von=o;draw()}};
   const von=ui.von;return{art:s?'k':'e',was:s?'schiff':'',l:s?R.schiffZiele(g,me,von):R.ritterZiele(g,me,von),tu:o=>{ui.wo=ui.von=null;sende({t:s?'schiffzug':'ritterzug',von,o})}}}
  if(ui.wo)return bau(ui.wo);
  const c=ui.spiel;if(!c)return null;const spiel=a=>{ui.spiel=ui.von=null;sende({t:'fk',c,...a})},w={ingenieur:'mauer'}[c]||c;
  if(c==='tauschchips')return{art:'f',l:P(c).filter(o=>o!==ui.von),tu:o=>{if(ui.von==null){ui.von=o;draw()}else spiel({o:ui.von,o2:o})}};
  if(c==='schmied'){const l=ui.l||[];return{art:'e',l:P(c).filter(o=>!l.includes(o)),tu:o=>{ui.l=[...l,o];if(ui.l.length===2||P(c).length<2)spiel({l:ui.l});else draw()}}}
  return{art:art(c),l:P(w),tu:o=>spiel({o})}},
 // Beim kostenlosen Bauen mit Seefahrern: Straße oder Schiff
 netz(g){const p=w=>R.plaetze(g,me,w).length;return ui.netz&&p(ui.netz)?ui.netz:p('strasse')?'strasse':'schiff'},
 brett(g,w){
  const fk=g.land.join('')+g.zahl+g.haf;if(fk!==festK){festK=fk;festB=brettFest(g)}
  const B=R.nutze(g),{ECKE,FELD}=B,eigen=farbe(me),n=g.wurf?g.wurf[0]+g.wurf[1]:0,mb=g.see?48:98,mh=g.see?46:86;let ort='';
  if(w)ort=w.l.map(o=>{const a=`class="ort" data-ort="${o}" tabindex="0" role="button"`;
   if(w.art==='k'){if(w.was==='schiff'){const[x,y]=mitteK(o);return `<g ${a} aria-label="Schiff hier"><path d="${strecke(o,.05)}" stroke="transparent" stroke-width="46"/><circle class="puls" cx="${x}" cy="${y}" r="20" fill="#fff" stroke="${SPF[eigen]}" stroke-width="7"/></g>`}
    return `<g ${a} aria-label="Diese Kante"><path d="${strecke(o,.05)}" stroke="transparent" stroke-width="46"/><path class="puls" d="${strecke(o,.24)}" stroke="#fff" stroke-width="22" stroke-linecap="round"/><path d="${strecke(o,.24)}" stroke="${SPF[eigen]===`#ffffff`?DUNKEL:SPF[eigen]}" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 15"/></g>`}
   if(w.art==='f'){const f=FELD[o],see=g.land[o]==='s';return `<g ${a} aria-label="${see?'Meerfeld':g.land[o]==='x'?'Wüste':g.land[o]==='o'?'Goldfluss '+g.zahl[o]:R.NAME[g.land[o]]+' '+g.zahl[o]}"><polygon points="${f.e.map(x=>ECKE[x].x+','+ECKE[x].y).join(' ')}" fill="transparent"/><circle class="puls" cx="${f.x}" cy="${f.y+(see?0:30)}" r="${see?24:41}" fill="none" stroke="${see?'#fff':DUNKEL}" stroke-width="8"/></g>`}
   const gr=g.eck[o]||g.rit?.[o];return `<g ${a} aria-label="Diese Kreuzung"><circle cx="${ECKE[o].x}" cy="${ECKE[o].y}" r="36" fill="transparent"/><circle class="puls" cx="${ECKE[o].x}" cy="${ECKE[o].y}" r="${gr?41:20}" fill="${gr?'none':'#fff'}" stroke="${gr?'#fff':SPF[eigen]==='#ffffff'?DUNKEL:SPF[eigen]}" stroke-width="8"/></g>`}).join('');
  const r=FELD[g.raeuber],p=FELD[g.pirat],h=g.haendler&&FELD[g.haendler.o];
  return `<svg viewBox="${-B.w-mb} ${-B.h-mh} ${2*(B.w+mb)} ${2*(B.h+mh)}" role="group" aria-label="Spielbrett"><g data-fest id="feld${S.rd}-${g.zahl.join('')}">${festB}</g>
  <g>${n&&g.ph==='zug'?FELD.map((f,o)=>g.zahl[o]===n&&o!==g.raeuber?`<circle cx="${f.x}" cy="${f.y+30}" r="40" fill="none" stroke="#ff2f6d" stroke-width="9"/>`:'').join(''):''}</g>
  <g>${g.kan.map((id,o)=>id===null?'':strasseBild(o,farbe(id))).join('')}</g>
  <g>${h?haendlerBild(h.x+48,h.y-22,farbe(g.haendler.id)):''}${r?raeuberBild(r.x+(g.zahl[g.raeuber]?0:24),r.y+34):''}${p?piratBild(p.x,p.y):''}</g>
  <g>${g.sch.map((id,o)=>id===null?'':schiffBild(o,farbe(id))).join('')}</g>
  <g>${g.eck.map((b,o)=>{if(!b)return '';const{x,y}=ECKE[o],m=g.sr&&g.mauer[o],k=g.sr&&R.BER.find(k=>g.metro[k]?.o===o);return (m?mauerBild(x,y):'')+haus(x,y-(m?9:0),farbe(b.id),b.s)+(k?metroBild(x-16,y-(m?9:0),FKF[k]):'')}).join('')}${g.sr?g.rit.map((r,o)=>r?ritterBild(ECKE[o].x,ECKE[o].y,farbe(r.id),r):'').join(''):''}</g>
  ${ui.von!=null&&(ui.wo||ui.spiel)?this.gewaehlt(B):''}<g>${ort}</g></svg>`},
 gewaehlt(B){const[x,y]=ui.wo==='schiffweg'?mitteK(ui.von):ui.spiel?[B.FELD[ui.von].x,B.FELD[ui.von].y+30]:[B.ECKE[ui.von].x,B.ECKE[ui.von].y];return `<circle cx="${x}" cy="${y}" r="45" fill="none" stroke="#ff2f6d" stroke-width="9"/>`},

 /* ---------- Handkarten ---------- */
 // Eingeklappt zeigt die Hand nur Symbole mit Anzahl, ausgeklappt die Karten
 handKlein(g,i){const l=g.sr?K8:RS,d=g.sr?i.fk.length:i.dev.length+i.neu.length;
  return `<button id="b-hand" class="hk" aria-expanded="${handAuf&&!handZu}"><span class="ht">Deine Karten: ${R.summe(i.k)}${g.sr?`/${R.limit(g,me)}`:''}<u>${handAuf&&!handZu?'Einklappen':'Ausklappen'}</u></span><span class="hz">${l.map(r=>`<span class="${i.k[r]?'':'leer'}">${chip(r)}<b>${i.k[r]}</b></span>`).join('')}</span>${d?`<span class="hd">${d===1?'1 '+(g.sr?'Fortschrittskarte':'Entwicklungskarte'):d+' '+(g.sr?'Fortschrittskarten':'Entwicklungskarten')}</span>`:''}</button>`},
 hand(g,i){
  const st=(t,n,fk)=>`${[...Array(Math.min(Math.max(n,1),4)-1)].map((_,k)=>`<i style="--n:${k+1};background:${fk?FKF[R.BEREICH[t]]:KFARBE(t)}"></i>`).join('')}${karte(t,fk)}${n?`<b>${n}</b>`:''}`;
  const dev=g.sr?[...new Set(i.fk)].map(c=>[c,i.fk.filter(x=>x===c).length,0]):['ritter','strassen','erfindung','monopol','sieg'].map(c=>[c,i.dev.filter(x=>x===c).length,i.neu.filter(x=>x===c).length]).filter(x=>x[1]+x[2]);
  return `<div id="hand" class="hand ${handZu?'zu':''}"><button id="b-hand2" aria-label="Karten einklappen">✕</button>${(g.sr?K8:RS).map((r,j)=>`${j===5?'<span class="strich"></span>':''}<div class="kt ${i.k[r]?'':'leer'}" aria-label="${i.k[r]} ${R.NAME[r]}">${st(r,i.k[r])}</div>`).join('')}${dev.length?'<span class="strich"></span>':''}${dev.map(([c,a,n])=>`<button class="kt" ${g.sr?`data-fk="${c}"`:`data-karte="${c}"`} aria-label="${a+n} ${g.sr?R.FNAME[c]:KNAME[c]}">${st(c,a+n,g.sr)}${!g.sr&&!a&&c!=='sieg'?'<u>neu</u>':''}</button>`).join('')}</div>`},
 // Fenster zum Ansehen und Ausspielen einer Entwicklungskarte
 spielen(g,i,frei){
  const c=ui.karte,da=i.dev.includes(c),k=ui.k||={};if(!da&&!i.neu.includes(c))return '';
  const n=R.summe(k),geht=frei&&da&&!g.gespielt&&['wurf','zug'].includes(g.ph)&&c!=='sieg',soll=Math.min(2,RS.reduce((s,r)=>s+g.bank[r],0));
  const grund=c==='sieg'?'':!da?'Diese Karte hast du gerade erst gekauft. Du kannst sie ab deinem nächsten Zug spielen.':g.am!==me?'Du kannst sie spielen, wenn du dran bist.':g.gespielt?'Du hast in diesem Zug schon eine Entwicklungskarte gespielt.':c==='strassen'&&!R.plaetze(g,me,'strasse').length&&!R.plaetze(g,me,'schiff').length?'Du hast gerade keinen Bauplatz.':'';
  return `<div class="dlg" role="dialog" aria-label="${KNAME[c]}"><div class="kt">${karte(c)}</div><div><h2>${c==='erfindung'?'Erfindung':KNAME[c]}</h2><p>${TEXTE[c]}</p>${grund?`<p class="bad">${grund}</p>`:''}
  ${geht&&!grund&&(c==='erfindung'||c==='monopol')?this.sorten(RS,k,c==='erfindung'):''}
  <div class="row">${geht&&!grund?`<button id="b-spiel" class="main" ${c==='erfindung'&&n!==soll||c==='monopol'&&n!==1?'disabled':''}>Karte spielen</button>`:''}<button id="b-zu">Schließen</button></div></div></div>`},
 sorten:(l,k,zahl)=>`<div class="wahl5">${l.map(r=>`<button data-nimm="${r}" aria-pressed="${!!k[r]}" aria-label="${R.NAME[r]}">${chip(r)}${zahl&&k[r]?`<b>${k[r]}</b>`:''}</button>`).join('')}</div>`,
 // Fortschrittskarte ansehen, Angaben machen und spielen
 fkFenster(g,i,frei){
  const c=ui.fk;if(!i.fk.includes(c))return '';const k=ui.k||={},viel=i.fk.length>4&&g.am===me&&g.ph==='zug',grund=g.am!==me?'Du kannst sie spielen, wenn du dran bist.':!['wurf','zug'].includes(g.ph)?'Das geht gerade nicht.':R.kartenGrund(g,me,c);let u='',ok=true;
  if(!grund){
   if(c==='alchemie'){u=[0,1].map(j=>`<div class="wahl5 zahlen">${[1,2,3,4,5,6].map(n=>`<button data-w="${j}" data-n="${n}" aria-pressed="${ui.w?.[j]===n}" class="${j?'gelb':'rot'}">${n}</button>`).join('')}</div>`).join('');ok=ui.w?.[0]&&ui.w[1]}
   const s={flotte:K8,rohmonopol:RS,warenmonopol:R.HW}[c];if(s){u=this.sorten(s,k);ok=R.summe(k)===1}
   const l={abgaben:()=>R.mehrPunkte(g,me).filter(x=>anz(x)),spionage:()=>R.andere(g,me).filter(x=>g.sp[x].fk.length),verrat:()=>R.andere(g,me).filter(x=>g.rit.some(r=>r?.id===x))}[c]?.();
   if(l){u=`<div class="row">${l.map(x=>`<button data-wen="${x}" aria-pressed="${ui.wen===x}">${sname(x)}</button>`).join('')}</div>`;ok=l.includes(ui.wen)}}
  return `<div class="dlg" role="dialog" aria-label="${R.FNAME[c]}"><div class="kt">${karte(c,1)}</div><div><h2>${R.FNAME[c]}</h2><p>${FTEXT[c]}</p>${grund?`<p class="bad">${grund}</p>`:''}${u}
  <div class="row">${!grund?`<button id="b-fk" class="main" ${ok&&frei?'':'disabled'}>Karte spielen</button>`:''}${viel?`<button id="b-ablegen" ${frei?'':'disabled'}>Ablegen</button>`:''}<button id="b-zu">Schließen</button></div></div></div>`},
 spion(g,frei){const f=g.sp[g.wer].fk;return `<div class="dlg breit" role="dialog" aria-label="Spionage"><div><h2>Karten von ${sname(g.wer)}</h2><p>Nimm eine davon.</p><div class="reihe">${f.map(c=>`<button class="kt" data-spion="${c}" ${frei?'':'disabled'} aria-label="${R.FNAME[c]}">${karte(c,1)}</button>`).join('')}</div></div></div>`},

 /* ---------- Rechte Seite ---------- */
 // Zähler für Handel und Abwerfen. felder: [Schlüssel, Überschrift, Obergrenze(r), Zusatz(r)]
 zaehler(l,felder){return `<div class="zl ${l.length>5?'eng':''}" style="--f:${felder.length}"><span></span>${felder.map(f=>`<b>${f[1]}</b>`).join('')}${l.map(r=>`${chip(r)}${felder.map(([k,t,max,zusatz])=>{const v=ui[k]?.[r]||0;return `<span class="st"><button data-m="${k}" data-r="${r}" data-d="-1" ${v?'':'disabled'} aria-label="Weniger ${R.NAME[r]}">−</button><strong>${v}${zusatz?`<small>${zusatz(r)}</small>`:''}</strong><button data-m="${k}" data-r="${r}" data-d="1" ${v<max(r)?'':'disabled'} aria-label="Mehr ${R.NAME[r]}">+</button></span>`}).join('')}`).join('')}</div>`},
 mengen(){const f=k=>({...R.leer(),...ui[k]});return[f('gib'),f('will')]},
 handel(g,i,gegen){
  const[a,b]=this.mengen(),ok=R.tauschOk(a,b)&&R.hat(i.k,a)&&!offen,fehlt=!gegen&&ok&&!R.andere(g,me).some(x=>anz(x)>=R.summe(b));
  return `<div class="feld"><h2>${gegen?'Gegenangebot':'Handeln'}</h2>${this.zaehler(g.sr?K8:RS,[['gib','Du gibst',r=>b[r]?0:i.k[r],gegen?null:r=>R.kurs(g,me,r)+':1'],['will','Du bekommst',r=>a[r]?0:19]])}
  ${gegen?`<button id="b-gegen" class="main" ${ok?'':'disabled'}>Vorschlagen</button>`:`<button id="b-anbieten" class="main" ${ok&&!fehlt?'':'disabled'}>Mitspielern anbieten</button><button id="b-bank" class="blau" ${!offen&&R.bankOk(g,me,a,b)?'':'disabled'}>Mit der Bank tauschen</button>`}<button id="b-handel">Schließen</button></div>`},
 forderung(g,i,frei){
  const f=g.soll[me],n=R.summe(ui.weg||{}),z=(l,titel,m,max,zu,knopf,id='b-soll')=>`<div class="feld"><h2>${titel}</h2>${this.zaehler(l,[['weg','Anzahl',r=>n<m?max(r):ui.weg?.[r]||0,zu]])}<button id="${id}" class="main" ${n===m&&frei?'':'disabled'}>${knopf} (${n} von ${m})</button></div>`;
  if(g.ph==='abgaben'){const v=g.sp[g.wer].k;return z(K8,`Hand von ${sname(g.wer)}`,Math.min(2,R.summe(v)),r=>v[r],r=>`von ${v[r]}`,'Nehmen','b-abgaben')}
  const l=g.sr?K8:RS;
  if(f.art==='abwurf')return z(l,`Wirf ${f.n} Karten ab`,f.n,r=>i.k[r],r=>`von ${i.k[r]}`,'Abwerfen');
  if(f.art==='geben')return z(l,`Gib ${karten(f.n)} an ${sname(f.an)}`,f.n,r=>i.k[r],r=>`von ${i.k[r]}`,'Geben');
  if(f.art==='nehmen')return z(RS,`Nimm ${f.n===1?'1 Rohstoff':f.n+' Rohstoffe'}`,f.n,r=>g.bank[r],null,'Nehmen');
  if(f.art==='ware')return `<div class="feld"><h2>Welche Ware gibst du her?</h2><div class="wahl5">${R.HW.filter(r=>i.k[r]).map(r=>`<button data-ware="${r}" ${frei?'':'disabled'} aria-label="${R.NAME[r]}">${chip(r)}</button>`).join('')}</div></div>`;
  if(f.art==='ablage')return `<div class="feld"><h2>Lege eine Karte ab</h2><p>Du darfst höchstens 4 Fortschrittskarten haben.</p>${[...new Set(i.fk)].map(c=>`<button data-ablage="${c}" ${frei?'':'disabled'}>${R.FNAME[c]}</button>`).join('')}</div>`;
  if(f.art==='stapel')return `<div class="feld"><h2>Zieh eine Karte</h2><p>Du hast mit anderen am meisten zur Abwehr beigetragen.</p>${R.BER.map(b=>`<button data-stapel="${b}" style="background:${FKF[b]}" ${frei?'':'disabled'}>${R.BNAME[b]}</button>`).join('')}</div>`;
  return `<div class="feld"><p>Wähle auf dem Brett.</p></div>`},
 rechts(g,i,mein,dran,frei,darf){
  const w=g.wurf&&g.ph!=='gruenden'?`<div class="wurf" id="w${g.wnr}"><i ${g.sr?'class="rot"':''}>${g.sr?augen(g.wurf[0]).replace(DUNKEL,'#fff'):augen(g.wurf[0])}</i><i ${g.sr?'class="gelb"':''}>${augen(g.wurf[1])}</i>${g.sr?`<i style="background:${FKF[g.ereignis]||DUNKEL}"><svg viewBox="-56 -56 112 112">${SYMBOLE[g.ereignis==='schiff'?'barbar':g.ereignis]}</svg></i>`:''}<b>${g.wurf[0]+g.wurf[1]}</b></div>`:'';
  if(g.ph==='ende')return `${w}${role==='host'?'<button id="b-weiter" class="main gross">Zum Endstand</button>':'<p class="bad">Der Admin macht weiter.</p>'}`;
  let t='',nurT=false;const zug=dran&&g.ph==='zug';
  if(mein&&(g.soll[me]||dran&&g.ph==='abgaben')){t=this.forderung(g,i,darf);nurT=true}
  else if(g.ph==='opfer'&&dran){t=`<div class="feld">${g.opf.map(id=>`<button class="main" data-opfer="${id}" ${frei?'':'disabled'}>${sname(id)} (${karten(anz(id))})</button>`).join('')}</div>`}
  else if(dran&&g.see&&(g.ph==='strassen'||g.ph==='gruenden'&&g.letzte!==null)){const n=this.netz(g);t=`<div class="reiter">${['strasse','schiff'].map(k=>`<button data-netz="${k}" aria-pressed="${n===k}" ${R.plaetze(g,me,k).length?'':'disabled'}>${k==='strasse'?'Straße':'Schiff'}</button>`).join('')}</div>`}
  else if(g.ph==='wurf'&&dran)t=`<button id="b-wurf" class="main gross" ${frei?'':'disabled'}>Würfeln</button>`;
  else if(g.an&&dran){t=this.antworten(g,i,frei);nurT=true}
  else if(g.an&&mein){t=ui.sicht==='gegen'?this.handel(g,i,true):this.angebot(g,i);nurT=true}
  else if(zug&&ui.sicht==='handel'){t=this.handel(g,i);nurT=true}
  else if(zug&&g.sr&&i.fk.length>4)t=`<div class="feld"><h2>Zu viele Karten</h2><p>Spiele eine Fortschrittskarte oder lege eine ab.</p>${[...new Set(i.fk)].map(c=>`<button data-fk="${c}">${R.FNAME[c]}</button>`).join('')}</div>`;
  else if(zug&&g.hafen?.length)t=`<div class="feld"><h2>Handelshafen</h2><p>Gib einen Rohstoff, bekomme eine Ware.</p>${g.hafen.map(x=>`<div class="hf"><b>${sname(x)}</b>${RS.filter(r=>i.k[r]).map(r=>`<button data-hafen="${x}" data-r="${r}" ${frei?'':'disabled'} aria-label="${R.NAME[r]}">${chip(r)}</button>`).join('')}</div>`).join('')}</div>`;
  if(ui.spiel==='schmied'&&ui.l?.length)t=`<button id="b-schmied" class="main">Fertig (1 Ritter)</button>`;
  if(ui.wo||ui.spiel)t+=`<button id="b-abbruch">Abbrechen</button>`;
  return `${w}${t}${nurT?'':this.bauen(g,i,dran,frei)}
  ${zug&&!g.an&&!nurT?`<div class="ende"><button id="b-handel" class="blau gross" ${frei&&R.summe(i.k)?'':'disabled'}>Handeln</button><button id="b-ende" class="main gross" ${frei&&!(g.sr&&i.fk.length>4)?'':'disabled'}>Zug beenden</button></div>`:''}${this.fehlt(g)}`},
 bauen(g,i,dran,frei){
  const zug=frei&&g.ph==='zug'&&!(g.sr&&i.fk.length>4),z=(k,n,rest,kost)=>{const c=kost?K8.flatMap(r=>Array(kost[r]||0).fill(r)):[],kann=zug&&(!kost||R.hat(i.k,kost))&&(k==='karte'?g.stapel:R.plaetze(g,me,k).length);
   return `<button data-bau="${k}" aria-pressed="${ui.wo===k}" ${kann?'':'disabled'}><span>${n}${rest==null?'':`<small>noch ${rest}</small>`}</span>${c.map(chip).join('')}</button>`},K=R.KOSTEN;
  const rz=n=>i?2-g.rit.filter(r=>r?.id===me&&r.n===n).length:null;let l;
  if(g.sr&&reiter==='ritter')l=[z('ritter','Ritter aufstellen',rz(1),K.ritter),z('aktiv','Aktivieren',null,K.aktiv),z('auf','Aufwerten',null,K.auf),z('ritterzug','Versetzen'),z('verjagen',g.see?'Räuber verjagen':'Räuber verjagen')].join('')+`<p class="note">Aktive Ritter haben einen gelben Ring. Jede Aktion macht sie wieder inaktiv.</p>`;
  else if(g.sr&&reiter==='ausbau')l=R.BER.map(b=>{const s=i?.stufe[b]||0,m=g.metro[b],ok=zug&&R.ausbauOk(g,me,b),n=i?R.ausbauPreis(g,me,b):s+1;
   return `<div class="ab" style="--c:${FKF[b]}"><p>${chip(b)}<b>${R.BNAME[b]}</b>${m?`<small>Metropole: ${sname(m.id)}</small>`:''}</p><div class="pkt">${[1,2,3,4,5].map(x=>`<i class="${x<=s?'voll':''}">${x===3?'★':x===4?'⚑':''}</i>`).join('')}</div><small>${STUFE3[b]}${s>=3?' ✓':''}</small>${s<5?`<button data-ausbau="${b}" ${ok?'':'disabled'}>Stufe ${s+1} für ${n} ${chip(R.BWARE[b])}</button>`:''}</div>`}).join('')+'<p class="note">★ Dauerbonus, ⚑ Metropole (2 Siegpunkte)</p>';
  else l=[z('strasse','Straße',i?.str,K.strasse),g.see?z('schiff','Schiff',i?.schiff,K.schiff):'',z('siedlung','Siedlung',i&&Math.max(0,i.sied),K.siedlung),z('stadt','Stadt',i?.stadt,K.stadt),g.sr?z('mauer','Stadtmauer',i?.mauern,K.mauer):z('karte','Entwicklung',g.stapel,K.karte),g.see?z('schiffweg','Schiff versetzen'):''].join('');
  return `${g.sr?`<div class="reiter">${[['bauen','Bauen'],['ritter','Ritter'],['ausbau','Ausbau']].map(([k,n])=>`<button data-reiter="${k}" aria-pressed="${reiter===k}">${n}</button>`).join('')}</div>`:''}<div class="feld bauen">${g.sr?'':`<h2>${dran&&g.ph==='zug'?'Bauen':'Baukosten'}</h2>`}${l}</div>`},
 fehlt(g){if(role!=='host')return '';const p=S.pl.find(x=>x.id===g.am);return g.ph!=='warten'&&p&&(!p.on||!p.in)?`<p class="bad">${e(p.name)} ist gerade nicht da.</p><button id="b-weiter">Zug automatisch spielen</button>`:''},
 angebot(g,i){const a=g.an,aw=a.aw[me],kann=R.hat(i.k,a.will);
  return `<div class="feld"><h2>${sname(g.am)} bietet an</h2><p>Du bekommst</p>${chips(a.gib)}<p>Du gibst</p>${chips(a.will)}
  ${aw?`<p class="bad">${aw.nein?'Du hast abgelehnt.':aw.ja?'Du bist einverstanden. '+sname(g.am)+' entscheidet.':'Dein Gegenangebot ist raus.'}</p>`:kann?'':'<p class="bad">Dafür fehlen dir Karten.</p>'}
  <button id="b-ja" class="main" ${kann&&!aw?.ja&&!offen?'':'disabled'}>Annehmen</button><button id="b-gegenauf" class="blau" ${R.summe(i.k)&&!offen?'':'disabled'}>Gegenangebot</button><button id="b-nein" ${aw?.nein||offen?'disabled':''}>Ablehnen</button></div>`},
 antworten(g,i,frei){const a=g.an;
  return `<div class="feld"><h2>Dein Angebot</h2><p>Du gibst</p>${chips(a.gib)}<p>Du bekommst</p>${chips(a.will)}
  <div class="aws">${R.andere(g,me).map(id=>{const w=a.aw[id];return `<div><b>${sname(id)}</b>${!w?'<span>überlegt</span>':w.nein?'<span>lehnt ab</span>':w.ja?`<button class="main" data-an="${id}" ${frei?'':'disabled'}>Tauschen</button>`
   :`<p>Gegenangebot: Du gibst ${chips(w.will)} und bekommst ${chips(w.gib)}</p><button class="main" data-an="${id}" data-v="${w.v}" ${frei&&R.hat(i.k,w.will)?'':'disabled'}>Annehmen</button>`}</div>`}).join('')}</div><button id="b-rueck" ${frei?'':'disabled'}>Angebot zurückziehen</button></div>`},

 // Einblendungen in der Mitte: wer dran ist, was gewürfelt wurde und wer was bekommt. Beim Einsteigen oder Neuladen nicht.
 nach(){
  const g=S.g,zug=S.rd+'-'+(g.ph==='gruenden'?'g'+g.runde+(g.letzte===null):g.runde),wurf=S.rd+'-'+g.wnr,alt=gesehen;gesehen={zug,wurf};if(!alt||g.ph==='ende')return;
  const ich=g.am===me,p=S.pl.find(x=>x.id===g.am);
  if(alt.zug!==zug&&(g.ph!=='gruenden'||ich&&g.letzte===null))Einblendung.zug(ich?'Du bist dran!':sname(g.am)+' ist dran',ich,gesicht(p?.f||0,farbe(g.am)),g.ph==='gruenden'?'Setze eine '+(g.sr&&g.runde>=g.reihe.length?'Stadt':'Siedlung'):'');
  if(alt.wurf!==wurf&&g.wurf)Einblendung.wurf(g,ich?'Du würfelst':sname(g.am)+' würfelt',this.ertrag(g))},
 ertrag(g){if(!g.ertr)return '';const k=x=>chips(x)+(x.frei?`<b class="frei">${x.frei} nach Wahl</b>`:''),mein=g.ertr[me],l=g.reihe.filter(id=>id!==me&&g.ertr[id]);if(!mein&&!l.length)return '<p>Niemand bekommt etwas.</p>';
  return `${g.sp[me]?`<div class="mein"><span>${mein?'Du bekommst':'Du bekommst nichts'}</span>${mein?k(mein):''}</div>`:''}${l.map(id=>`<div><span>${sname(id)}</span>${k(g.ertr[id])}</div>`).join('')}`},

 /* ---------- Klicks ---------- */
 klick(b,d){
  const g=S?.g,i=b.id;if(!g)return;const[x,y]=this.mengen(),weg=()=>({...R.leer(),...ui.weg}),neu=o=>{ui={z:ui.z,nr:ui.nr,...o};draw()};
  if(i==='b-hand'||i==='b-hand2'){ui.karte=ui.fk=null;if(handZu){clearTimeout(handZu);handZu=0}else if(handAuf)handZu=setTimeout(()=>{handZu=0;handAuf=false;if(S?.g)draw()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:240);else handAuf=true;draw()}
  else if(d.reiter){reiter=d.reiter;ui.wo=ui.von=null;draw()}
  else if(d.netz){ui.netz=d.netz;draw()}
  else if(i==='b-wurf')sende({t:'wurf'});
  else if(i==='b-ende')sende({t:'ende'});
  else if(i==='b-abbruch')neu({});
  else if(i==='b-handel')neu(ui.sicht?{}:{sicht:'handel'});
  else if(i==='b-gegenauf'){const gib={...g.an.will};for(const r of K8)gib[r]=Math.min(gib[r]||0,g.sp[me].k[r]);neu({sicht:'gegen',gib,will:{...g.an.gib}})}
  else if(i==='b-anbieten')sende({t:'angebot',gib:x,will:y});
  else if(i==='b-bank'){ui.gib={};ui.will={};sende({t:'bank',gib:x,will:y})}
  else if(i==='b-gegen'){ui.sicht=null;sende({t:'antwort',nr:g.an.nr,gib:x,will:y})}
  else if(i==='b-ja')sende({t:'antwort',nr:g.an.nr,ja:1});
  else if(i==='b-nein')sende({t:'antwort',nr:g.an.nr,nein:1});
  else if(i==='b-rueck')sende({t:'zurueck'});
  else if(i==='b-soll')sende({t:g.soll[me].art,k:weg()});
  else if(i==='b-abgaben')sende({t:'abgaben',k:weg()});
  else if(i==='b-zu')neu({});
  else if(i==='b-spiel'){const c=ui.karte,k={...R.leer(),...ui.k};ui.karte=null;handAuf=false;sende({t:'spiel',c,k,r:RS.find(r=>k[r])})}
  else if(i==='b-ablegen'){const c=ui.fk;ui.fk=null;sende({t:'ablegen',c})}
  else if(i==='b-fk'){const c=ui.fk;handAuf=false;if(['tauschchips','haendler','diplomatie','intrige','schmied','medizin','ingenieur'].includes(c))return neu({spiel:c});
   const a={t:'fk',c,r:K8.find(r=>ui.k?.[r]),w:ui.w,id:ui.wen};ui.fk=null;sende(a)}
  else if(i==='b-schmied'){const l=ui.l;ui.spiel=ui.l=null;sende({t:'fk',c:'schmied',l})}
  else if(d.karte)neu(ui.karte===d.karte?{}:{karte:d.karte});
  else if(d.fk)neu(ui.fk===d.fk?{}:{fk:d.fk});
  else if(d.nimm){const n=R.summe(ui.k);if(ui.karte!=='erfindung'||n>=2)ui.k={[d.nimm]:1};else if((ui.k[d.nimm]||0)<g.bank[d.nimm])ui.k[d.nimm]=(ui.k[d.nimm]||0)+1;draw()}
  else if(d.w){(ui.w||=[0,0])[+d.w]=+d.n;draw()}
  else if(d.wen){ui.wen=d.wen;draw()}
  else if(d.m){(ui[d.m]||={})[d.r]=(ui[d.m][d.r]||0)+ +d.d;draw()}
  else if(d.opfer)sende({t:'opfer',id:d.opfer});
  else if(d.spion)sende({t:'spion',c:d.spion});
  else if(d.ware)sende({t:'ware',r:d.ware});
  else if(d.ablage)sende({t:'ablage',c:d.ablage});
  else if(d.stapel)sende({t:'stapel',b:d.stapel});
  else if(d.hafen)sende({t:'hafen',id:d.hafen,r:d.r});
  else if(d.ausbau)sende({t:'ausbau',b:d.ausbau});
  else if(d.an)sende({t:'annehmen',nr:g.an.nr,id:d.an,...(d.v?{v:+d.v}:{})});
  else if(d.bau==='karte'){ui.wo=null;sende({t:'karte'})}
  else if(d.bau)neu(ui.wo===d.bau?{}:{wo:d.bau});
 },
 ort(el){const w=this.wahl(S.g,ich()?.in&&!offen),o=+el.dataset.ort;if(w?.l.includes(o))w.tu(o)}
});
// Bauplätze sind gezeichnete Flächen und keine Knöpfe, deshalb eigene Klicks und Tasten
$('app')?.addEventListener('click',ev=>{const o=ev.target.closest('[data-ort]');if(o)G.ort(o)});
$('app')?.addEventListener('keydown',ev=>{const o=ev.target.closest('[data-ort]');if(o&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();G.ort(o)}});
