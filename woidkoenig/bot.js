// Woidkönig: Computergegner. wahl(g,id,m) liefert die nächste Aktion oder null. m ist das Gedächtnis des Bots.
const WOID_BOT=(()=>{
 const W=WOID,F=FELDER;
 const fehlt=(g,id,a)=>W.inG[a].filter(i=>!W.hat(g,id,i));
 // Wert eines Feldes für einen Spieler in Euro: volle Farbgruppen sind viel wert, ebenso das Verhindern einer fremden
 function wert(g,id,i){
  const x=F[i],o=fehlt(g,id,x.a).filter(k=>k!==i),n=W.inG[x.a].length;let w=x.p;
  if(x.a==='b')w*=1+.18*(n-o.length-1);else if(x.a==='w')w*=o.length?.85:1.15;
  else{w*=!o.length?3:o.length<n-1?1.35:1.02;if(['or','rt','ro'].includes(x.a))w*=1.08;
   const gegner=W.lebt(g).find(p=>p!==id&&W.inG[x.a].every(k=>k===i||W.hat(g,p,k)));if(gegner)w=Math.max(w,x.p*1.7)}
  return g.feld[i]?.hyp?w-x.p*.55:w}
 const summe=(g,id,l)=>l.reduce((s,i)=>s+wert(g,id,i),0);
 const reserve=g=>{const h=Object.values(g.feld).some(f=>f.h>=3);return h?300:Object.values(g.feld).some(f=>f.h)?190:90};
 // Angebot aus Sicht von id bewerten: was kommt, minus was geht
 function gewinn(g,id,h){
  const an=h.an===id,gib=an?h.nimm:h.gib,nimm=an?h.gib:h.nimm,wer=an?h.von:h.an;
  const t=structuredClone({feld:g.feld,reihe:g.reihe,sp:g.sp});for(const i of gib.f)t.feld[i].o=wer;for(const i of nimm.f)t.feld[i].o=id;
  let d=summe(t,id,nimm.f)-summe(g,id,gib.f)+(nimm.geld-gib.geld)+45*(nimm.k-gib.k)-W.gebuehr(g,nimm.f);
  for(const i of gib.f)if(W.strasse(i)&&W.voll(t,wer,F[i].a))d-=F[i].p*.45;     // dem anderen eine volle Farbe geben ist gefährlich
  return d}
 function bauen(g,id){
  const geld=g.sp[id].geld,r=reserve(g),l=W.GRUPPEN.filter(a=>W.voll(g,id,a)).flatMap(a=>W.inG[a]).filter(i=>!W.bauGrund(g,id,i)&&geld-F[i].h>=r);
  if(l.length)return{t:'bauen',i:l.sort((a,b)=>(g.feld[a].h<3?0:1)-(g.feld[b].h<3?0:1)||(F[b].m[g.feld[b].h+1]-F[b].m[g.feld[b].h])/F[b].h-(F[a].m[g.feld[a].h+1]-F[a].m[g.feld[a].h])/F[a].h)[0]};
  const h=W.besitz(g,id).filter(i=>g.feld[i].hyp&&geld-W.abloese(i)>=r+(W.voll(g,id,F[i].a)?0:250));
  if(h.length)return{t:'ausl',i:h.sort((a,b)=>W.voll(g,id,F[b].a)-W.voll(g,id,F[a].a)||F[b].p-F[a].p)[0]};
  return null}
 // Sucht ein Feld, das eine eigene Farbe vollmacht, und bietet Geld oder ein Feld, das dem anderen nützt
 function angebot(g,id,m){
  if(m.zug===g.zug||g.runde<3||Math.random()<.35){m.zug=g.zug;return null}m.zug=g.zug;m.nein??={};
  for(const a of W.GRUPPEN){const l=fehlt(g,id,a);if(l.length!==1)continue;const i=l[0],o=g.feld[i]?.o;if(!o||g.sp[o].tot||W.bebaut(g,a)||(m.nein[i]||0)>g.runde)continue;
   const geld=g.sp[id].geld,frei=W.besitz(g,id).filter(k=>F[k].a!==a&&!W.bebaut(g,F[k].a)&&!W.voll(g,id,F[k].a)),v=[];
   for(const f of [[],...frei.map(k=>[k])])for(const q of[0,.5,1,1.6,2.3,2.8]){const e=Math.round((F[i].p*q-(f.length?F[f[0]].p*.4:0))/10)*10;if(e<0||geld-e<60)continue;const h={von:id,an:o,gib:{geld:e,f,k:0},nimm:{geld:0,f:[i],k:0}};if(!W.handelOk(g,h))continue;
     const ich=gewinn(g,id,h),du=gewinn(g,o,h);if(ich>30&&du>15)v.push([du+ich*.3-Math.max(0,du-120)*2,h])}
   m.nein[i]=g.runde+2;if(v.length){const h=v.sort((x,y)=>y[0]-x[0])[0][1];return{t:'handel',an:o,gib:h.gib,nimm:h.nimm}}}
  return null}
 function wahl(g,id,m){
  const s=g.sp[id];
  if(g.ph==='aukt'){const k=g.auk;if(k.wer===id||k.raus.includes(id))return null;m.lust??={};const key=g.zug+'-'+k.f,l=m.lust[key]??=.82+Math.random()*.3,max=Math.min(s.geld-40,wert(g,id,k.f)*l*(s.geld<400?.8:1));
   const st=k.geb<50?10+10*(Math.random()*3|0):k.geb<max*.6?20:10,b=k.geb+st;return b<=max?{t:'biete',b}:{t:'passe'}}
  if(W.dran(g)!==id)return null;
  switch(g.ph){
   case 'handel':return{t:gewinn(g,id,g.handel)>(g.handel.gib.f.length||g.handel.nimm.f.length?15:0)&&W.handelOk(g,g.handel)?'ja':'nein'};
   case 'schuld':{if(s.geld>=g.schuld[0].b)return{t:'zahle'};if(W.fluessig(g,id)<g.schuld[0].b)return{t:'pleite'};
    const vor=structuredClone(g);if(!W.treib(vor,id))return{t:'pleite'};
    const i=W.besitz(g,id).find(i=>vor.feld[i].h!==g.feld[i].h||vor.feld[i].hyp!==g.feld[i].hyp);return{t:vor.feld[i].hyp!==g.feld[i].hyp?'hyp':'verkaufe',i}}
   case 'kauf':{const i=s.pos,p=F[i].p,w=wert(g,id,i);return{t:s.geld>=p&&(s.geld-p>=reserve(g)*.6||w>p*1.5&&s.geld-p>=20)?'ja':'nein'}}
   case 'karte':return{t:'ok'};
   case 'wurf':{if(s.knast){const offen=F.some((x,i)=>W.kaufbar(i)&&!g.feld[i]);if(offen||s.knast>=3){if(s.frei.length)return{t:'frei'};if(s.geld>300)return{t:'kaution'}}return{t:'wurf'}}return bauen(g,id)||{t:'wurf'}}
   case 'zug':return bauen(g,id)||angebot(g,id,m)||{t:'fertig'}}
  return null}
 return{wahl,wert,gewinn}})();
