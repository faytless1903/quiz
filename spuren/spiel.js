// Fünf Spuren: Hinweise von schwer nach leicht. Je früher die Lösung, desto mehr Punkte (5 bis 1).
const LISTE=BEGRIFFE.trim().split('\n').map(l=>{const[art,loes,...sp]=l.split('|');return{art,loes:loes.split(';'),sp}});
let spurDa='';
starte({
 key:'spuren',titel:'Fünf Spuren',min:1,
 text:'Fünf Hinweise führen zum gesuchten Begriff, vom schwersten zum leichtesten.',
 leute:'Für 1 bis 10 Spieler.',
 opts:[{k:'n',t:'Runden',a:[[5,'5'],[8,'8'],[12,'12']],d:8},{k:'t',t:'Zeit pro Spur',a:[[0,'aus'],[15,'15 s'],[25,'25 s'],[40,'40 s']],d:25}],
 neu(){H.g={n:0,total:H.cfg.n,l:ziehe(LISTE,x=>x.loes[0],H.cfg.n)};this.frage()},
 frage(){const g=H.g;g.f=g.l[g.n++];g.auf=1;g.da={};g.geloest={};g.tips=[];rein();phase('raten',H.cfg.t)},
 naechste(){const g=H.g;if(g.auf>=5)return this.aufl();g.auf++;g.da={};phase('raten',H.cfg.t)},
 aufl(){H.g.auf=5;phase('aufl',0)},
 act(p,a){
  const g=H.g;
  if(g.ph==='aufl'){ // Admin lässt einen Tipp nachträglich gelten
   const t=g.tips[a.gilt];if(p.id===me&&t&&!t.ok&&!g.geloest[t.id]){t.ok=1;g.geloest[t.id]=6-t.k;punkte(P(t.id),6-t.k)}return}
  if(g.geloest[p.id]||g.da[p.id])return;
  if(a.pass){g.da[p.id]=1;return}
  const t=clip(a.t,40);if(!t)return;
  const ja=()=>{g.geloest[p.id]=6-g.auf;punkte(p,6-g.auf)},nein=()=>{g.da[p.id]=2;g.tips.push({id:p.id,t,k:g.auf})};
  if(passt(t,g.f.loes))ja();else if(!Ki.frag(p,{art:'gleich',frage:`Gesucht: ${g.f.art}. Hinweise: ${g.f.sp.join(' / ')}`,antwort:t,hilfe:g.f.loes.join(', ')},u=>u?.ok?ja():nein()))nein();
 },
 fertig(id){const g=H.g;return !!(g.geloest[id]||g.da[id])},
 weiter(){const g=H.g,a=aktiv();if(g.ph!=='raten'||!a.length)return;if(a.every(p=>g.geloest[p.id]))this.aufl();else if(a.every(p=>this.fertig(p.id)))this.naechste()},
 zeit(){const g=H.g;g.ph==='raten'?this.naechste():g.n>=g.total?schluss():this.frage()},
 gesehen:g=>[g.loes],
 sicht(){const g=H.g,a=g.ph==='aufl';return{ph:g.ph,n:g.n,total:g.total,art:g.f.art,auf:g.auf,sp:g.f.sp.slice(0,a?5:g.auf),geloest:g.geloest,da:g.da,tips:g.tips,loes:a?g.f.loes[0]:null}},
 zeige(){
  const g=S.g,i=ich(),mit=i?.in,a=g.ph==='aufl',gel=g.geloest[me],da=g.da[me]||offen||i?.pr,host=role==='host';
  const sieht=a||gel,fl=!a&&!gel?g.tips.findLast(t=>t.id===me&&t.k>=g.auf-1):null,tips=sieht?g.tips:g.tips.filter(t=>t.id===me);
  return kopf(a?`Es war: ${e(g.loes)}`:`Gesucht: ${e(g.art)}`,`<span class="chip">Runde ${g.n} von ${g.total}</span>`)+
  `<p class="sub ${gel?'good':fl?'bad':''}" role="status">${a?(gel?`Du hattest es bei Spur ${6-gel}: +${gel}.`:mit?'Diesmal nicht erraten.':''):i?.pr?'Claude prüft deine Antwort …':gel?`Richtig! +${gel} ${gel===1?'Punkt':'Punkte'}. Verrate nichts, die anderen raten noch.`:fl?`„${e(fl.t)}“ ist leider falsch.${g.da[me]?' Warte auf die nächste Spur.':' Hier ist die nächste Spur.'}`:'Alle raten gleichzeitig. Je früher du es weißt, desto mehr Punkte gibt es.'}</p>
  <div class="feldbox"><div class="spuren">${[0,1,2,3,4].map(k=>{const zu=k>=g.auf;return `<div class="spur ${zu?'zu':!a&&k===g.auf-1?'jetzt':''}"><i>${5-k} ${k===4?'Punkt':'Punkte'}</i><span>${zu?(k===g.auf?'Die nächste Spur':'Noch verdeckt'):e(g.sp[k])}</span></div>`}).join('')}</div></div>
  ${!a&&mit&&!gel&&!da?`<form id="f-rate" class="eing"><input id="rate${S.z}" maxlength="40" autocomplete="off" spellcheck="false" aria-label="Deine Lösung" placeholder="Deine Lösung"><button class="main">Antworten</button><button type="button" id="b-pass">Passen</button></form>`:!a&&mit&&!gel?`<p class="sub">${g.da[me]===2?'':'Warte auf die nächste Spur.'}</p>`:''}
  <div class="tipps">${tips.length?`<span class="note">Falsche Tipps:</span>${tips.map(t=>`<span class="chip">${e(S.pl.find(p=>p.id===t.id)?.name||'?')}: ${e(t.t)}${t.ok?' ✓':a&&host&&!g.geloest[t.id]?` <button data-gilt="${g.tips.indexOf(t)}">Gelten lassen</button>`:''}</span>`).join('')}`:''}</div>
  ${leiste(p=>g.geloest[p.id]?[`gelöst: +${g.geloest[p.id]}`,1]:a?['nicht gelöst']:g.da[p.id]===2?['lag daneben']:g.da[p.id]?['passt']:p.pr?['wird geprüft']:['rät noch'])}${host||a?fuss(a?weiterText():g.auf<5?'Nächste Spur':'Auflösen'):''}`;
 },
 nach(){const x=$('rate'+S.z);if(x&&!x.da){x.da=1;x.focus({preventScroll:true})}
  // Am Handy liegt das Eingabefeld unten fest: Eine neue Spur darf nicht dahinter verschwinden
  const g=S.g,k=S.code+S.rd+'.'+g.n+'.'+g.auf;if(g.ph!=='aufl'&&k!==spurDa){spurDa=k;if(matchMedia('(max-width:800px)').matches)g.auf<2?scrollTo({top:0,behavior:'smooth'}):document.querySelector('.spur.jetzt')?.scrollIntoView({block:'nearest',behavior:'smooth'})}},
 melde(){const g=S.g;return g.ph==='aufl'&&{titel:g.art,f:g.art+': '+g.sp.join(' / '),l:g.loes}},
 klick(b,d){if(b.id==='b-pass')sende({pass:1});else if(d.gilt)sende({gilt:+d.gilt})},
 absenden(f){if(f==='f-rate'){const t=clip($('rate'+S.z).value,40);if(t)sende({t})}},
 auto(){const x=$('rate'+S.z);if(x&&clip(x.value,40))sende({t:x.value})}
});
