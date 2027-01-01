'use strict';
// Echtzeit-Verbindung: nur flüchtige Nachrichten (Supabase Broadcast), keine Tabelle, nichts wird gespeichert.
const SUPABASE_WS=window.QUIZ_WS||'wss://qyqiijnfuakxqhtilivk.supabase.co/realtime/v1/websocket';
const SUPABASE_KEY='sb_publishable_7b2rN3dIpoQl95c8Ei0UWw_MQ1vzLWU';
const COUNT=3500,SHOW=9000,MAX=10;           // Countdown vor dem Song, Dauer der Auflösung (ms), Spieler pro Lobby

const $=i=>document.getElementById(i),app=$('app'),au=$('au'),
e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),
clip=(s,n)=>String(s??'').replace(/\s+/g,' ').trim().slice(0,n),
store={get(k,s){try{return JSON.parse((s||localStorage).getItem('sq-'+k))}catch{return null}},set(k,v,s){if(!TV||k!=='save')try{(s||localStorage).setItem('sq-'+k,JSON.stringify(v))}catch{}}},
rid=(n,a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789')=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>a[x%a.length]).join(''),
mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
https=u=>/^https:\/\//.test(u||'')?u:'';

let H=null,S=null,role=null,net=null,linked=false,seen=0,dead=0,msg='',code='',setup=null,joinAt=0,lostAt=0,n=0;
let ton=false,stumm=false,spielt='';          // ton: per Klick freigegeben, stumm: Browser hat das Abspielen verweigert, spielt: laufender Song
let me='';
let own=(store.get('own')||[]).filter(c=>c&&c.id&&c.d);
const allCats=()=>[...CATS,...JAHRE,...own];

/* ---------- Antworten prüfen ---------- */
// Vereinheitlicht Schreibweisen: Akzente, Umlaute (ä = ae = a), Satzzeichen, „the“ und „and/und/&“ spielen keine Rolle
const words=s=>String(s).toLowerCase().replace(/ß/g,'ss').replace(/ø/g,'o').replace(/æ/g,'a').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/\$/g,'s').replace(/(\w)[’'`´](?=\w)/g,'$1').replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u').replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(' ').filter(w=>w&&!/^(the|and|und)$/.test(w));
const flat=s=>words(s).join('');
// Anzahl der Tippfehler, ein Buchstabendreher zählt als einer
function dist(a,b){
  if(Math.abs(a.length-b.length)>3)return 9;let p2=[],p=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){const x=a[i-1]!==b[j-1];c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+x);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],p2[j-2]+1)}p2=p;p=c}
  return p[b.length];
}
const slack=k=>k<5?0:k<9?1:k<15?2:3;
// Steckt die Lösung irgendwo in der Nachricht?
function hit(text,goals){
  const m=words(text);
  return goals.some(g=>{const t=words(g).join(''),k=words(g).length;if(!t)return false;
    for(let i=0;i<m.length;i++)for(let l=1;l<=k+2&&i+l<=m.length;l++)if(dist(m.slice(i,i+l).join(''),t)<=slack(t.length))return true;return false});
}
// Fast richtig: ein markantes Wort der Lösung kommt vor
const near=(text,goals)=>{const m=words(text);return goals.some(g=>words(g).some(w=>w.length>4&&m.some(x=>dist(x,w)<=1)))};
const bare=t=>t.replace(/\([^)]*\)/g,' ').trim();
function parse(l){const[t,a,xa,xt]=l.split('|'),sp=x=>(x||'').split(';').map(s=>s.trim()).filter(Boolean);
  return{t,a,ts:[...new Set([t,bare(t),...sp(xt)])].filter(x=>flat(x)),as:[a,...sp(xa)]}}

/* ---------- Hörproben von Deezer ---------- */
function deezer(q){return new Promise((ok,no)=>{
  const cb='sq'+rid(8),s=document.createElement('script'),end=()=>{clearTimeout(t);s.remove();window[cb]=()=>{}},t=setTimeout(()=>{end();no()},9000);
  window[cb]=d=>{end();Array.isArray(d?.data)?ok(d.data):no()};s.onerror=()=>{end();no()};
  s.src='https://api.deezer.com/search?'+new URLSearchParams({q,limit:'25',output:'jsonp',callback:cb});document.head.append(s)})}
const cache=new Map;
const FAKE=/karaoke|tribute|made famous|originally performed|in the style of|instrumental|cover version|sped up|slowed|nightcore|8d audio|ringtone/i,ALT=/\b(live|remix|mix|acoustic|akustik|unplugged|demo|mixed|medley|version|edit)\b/i;
function best(list,q){
  const l=list.filter(r=>https(r?.preview)&&!FAKE.test([r.title,r.album?.title,r.artist?.name].join(' '))&&hit(r.artist?.name||'',q.as)&&q.ts.some(t=>{const y=flat(bare(t))||flat(t);return [bare(r.title_short||''),bare(r.title||'').replace(/ - .*/,''),r.title||''].some(x=>flat(x)===y||flat(x)===flat(t))}));
  return l.map((r,i)=>[(ALT.test(r.title)&&!ALT.test(q.t)?100:0)+(ALT.test(r.album?.title||'')?20:0)+i,r]).sort((a,b)=>a[0]-b[0])[0]?.[1];
}
// Liefert den Song mit Hörprobe, null wenn es keine passende gibt. Bei Netzfehlern schlägt der Aufruf fehl.
// Die Links von Deezer gelten nur 15 Minuten, deshalb wird nach 8 Minuten neu gefragt.
function find(line){
  const c=cache.get(line);if(c&&Date.now()-c.at<48e4)return c.p;
  const p=(async()=>{
    const q=parse(line),x=s=>s.replace(/"/g,' ').trim(),t=bare(q.t)||q.t;
    const r=best(await deezer(`artist:"${x(q.a)}" track:"${x(t)}"`),q)||best(await deezer(x(q.a)+' '+x(t)),q);
    return r?{...q,url:r.preview,art:https(r.album?.cover_big),link:https(r.link)}:null})();
  cache.set(line,{p,at:Date.now()});p.catch(()=>cache.delete(line));return p;
}

/* ---------- Verbindung ---------- */
function connect(room,on){
  let ws,ref=0,beat,wait=600,stop=false,ok=false;const topic='realtime:song1-'+room,out=[];
  const raw=(t,ev,payload)=>ws.send(JSON.stringify({topic:t,event:ev,payload,ref:String(++ref),join_ref:'1'}));
  const open=()=>{
    if(stop)return;
    const w=ws=new WebSocket(SUPABASE_WS+'?apikey='+encodeURIComponent(SUPABASE_KEY)+'&vsn=1.0.0');let over=false,guard;
    const lost=()=>{if(over)return;over=true;clearInterval(beat);clearTimeout(guard);ok=false;w.onmessage=null;try{w.close()}catch{}if(stop)return;on.link(false);setTimeout(open,wait);wait=Math.min(wait*1.8,8000)};
    const watch=()=>{clearTimeout(guard);guard=setTimeout(lost,10000)};watch();
    w.onopen=()=>{ref=0;raw(topic,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}});beat=setInterval(()=>{if(w.readyState!==1)return lost();raw('phoenix','heartbeat',{});watch()},25000)};
    w.onmessage=m=>{if(stop)return;let d;try{d=JSON.parse(m.data)}catch{return}
      if(ok)clearTimeout(guard);if(d.topic!==topic)return;
      if(d.event==='phx_reply'&&!ok&&d.payload?.status==='ok'){ok=true;clearTimeout(guard);wait=600;on.link(true);while(out.length)api.send(out.shift())}
      else if(d.event==='phx_error'||d.event==='phx_close'||(d.event==='phx_reply'&&!ok))lost();
      else if(d.event==='broadcast'&&d.payload?.payload)on.msg(d.payload.payload)};
    w.onclose=lost;
  };
  const api={send(p){if(['hi','bye','raus','rein'].includes(p.t))p.um=Date.now();if(ok&&ws.readyState===1)raw(topic,'broadcast',{type:'broadcast',event:'m',payload:p});else if(p.t==='say')out.push(p)},
    close(){stop=true;clearInterval(beat);setTimeout(()=>{try{ws.close()}catch{}},250)}};
  open();return api;
}

/* ---------- Spielleitung (läuft nur beim Admin) ---------- */
const P=id=>H.pl.find(p=>p.id===id);
const free=(name,id)=>{let x=name,i=2;while(H.pl.some(p=>p.id!==id&&p.name===x))x=name.slice(0,13)+' '+i++;return x};
function rename(p,name){name=clip(name,16);if(!name||name===p.raw)return false;p.raw=name;p.name=free(name,p.id);return true}
function addPlayer(id,name){name=clip(name,16)||'Gast';H.pl.push({id,raw:name,name:free(name,id),pts:0,on:true,at:Date.now(),f:figur(id,H.pl),ti:0,ar:0})}
// Gewählte Playlists, leer = Zufall aus allen. „cat“ stammt aus alten Speicherständen mit nur einer Playlist.
const known=o=>allCats().map(c=>c.id).filter(id=>(Array.isArray(o.cats)?o.cats:[o.cat]).includes(id));
// Songs zur Auswahl, eine Liste je Genre. Genre und Jahrzehnt schränken sich gegenseitig ein, eigene Playlists kommen dazu.
// Weihnachtslieder laufen nur, wenn sie ausdrücklich gewählt sind.
function auswahl(ids){
  const g=CATS.filter(c=>ids.includes(c.id)),j=JAHRE.filter(c=>ids.includes(c.id)),o=own.filter(c=>ids.includes(c.id)),alle=CATS.filter(c=>c.id!=='xmas').flatMap(c=>c.d.split('\n'));
  const im=(l,x)=>+l.slice(0,4)>=x.von&&+l.slice(0,4)<=x.bis,ohne=l=>l.map(z=>z.slice(5)),eig=c=>c.d.split('\n');
  const r=g.length?g.map(c=>ohne(eig(c).filter(l=>!j.length||j.some(x=>im(l,x))))):j.length?j.map(x=>ohne(alle.filter(l=>im(l,x)))):o.length?[]:[[...ohne(alle),...own.flatMap(eig)]];
  return[...r,...o.map(eig)].filter(l=>l.length)}
const listenname=ids=>{const t=l=>l.filter(c=>ids.includes(c.id)).map(c=>c.t).join(' + ');return[t(CATS),t(JAHRE),t(own)].filter(Boolean).join(', ')};
function loadCfg(){const o=store.get('cfg')||{};return{cats:known(o),songs:[5,10,15,20,30].includes(o.songs)?o.songs:10,sec:[15,20,30].includes(o.sec)?o.sec:30}}
function newRoom(cfg){role='host';code=Q.code;H={code,lauf:Q.lauf,phase:'lobby',cfg,pl:[],nr:0,rd:0,cur:null,q:[],log:[],li:0,hist:[],end:0};addPlayer(me,Q.name);link();push()}
function note(x){H.log.push({i:++H.li,...x});H.log=H.log.slice(-40)}
function startMatch(){
  // Noch nie gespielte Songs zuerst, danach die, deren letztes Spiel am längsten her ist
  const was=store.get('seen')||{},once=new Set,key=l=>flat(bare(l.split('|')[0])+l.split('|')[1]),
    fresh=l=>mix(l).sort((a,b)=>(was[key(a)]||0)-(was[key(b)]||0));
  // Mehrere Playlists kommen gleich oft dran, egal wie lang sie sind: pro Durchgang ein Song aus jeder, in zufälliger Reihenfolge
  const rows=auswahl(H.cfg.cats).map(fresh);H.q=[];
  while(rows.some(r=>r.length))for(const r of mix(rows)){let l;while((l=r.shift())&&once.has(key(l)));if(l){once.add(key(l));H.q.push(l)}}
  H.cfg.songs=Math.min(H.cfg.songs,H.q.length||1);
  H.pl=H.pl.filter(p=>p.on);H.pl.forEach(p=>{p.pts=0;p.left=!!p.afk});H.nr=0;H.rd++;H.hist=[];H.log=[];H.err='';nextSong();
}
async function nextSong(){
  const run=H.run=rid(6);H.pl.forEach(p=>p.ti=p.ar=0);H.cur=null;
  if(H.nr>=H.cfg.songs||(!H.q.length&&H.nr)){H.phase='end';return push()}
  H.phase='load';H.end=0;push();let fails=0,s=null;
  while(!s&&H.q.length){
    try{s=await find(H.q[0]);fails=0}catch{fails++}
    if(H?.run!==run)return;
    if(fails>2)break;if(!fails)s?s.line=H.q.shift():H.q.shift();else await new Promise(r=>setTimeout(r,1500));if(H?.run!==run)return;
  }
  while(H.halt){await new Promise(r=>setTimeout(r,300));if(H?.run!==run)return}
  if(!s){H.phase=H.nr?'end':'lobby';H.err=fails?'Deezer antwortet gerade nicht. Versuch es in einer Minute noch einmal.':'Zu dieser Playlist gibt es keine passenden Hörproben.';return push()}
  const was=store.get('seen')||{},[t,a]=s.line.split('|');was[flat(bare(t)+a)]=Date.now();store.set('seen',was);
  H.nr++;H.cur=s;H.end=Date.now()+COUNT;note({s:'Song '+H.nr});push();
  if(H.nr<H.cfg.songs)H.q.slice(0,2).forEach(l=>find(l).catch(()=>{}));
}
function step(){          // Phase abgelaufen
  if(H.phase==='load'&&H.cur){H.phase='play';H.end=Date.now()+H.cfg.sec*1000;push()}
  else if(H.phase==='play')reveal();
  else if(H.phase==='reveal')nextSong();
}
function reveal(){const c=H.cur;H.phase='reveal';H.end=Date.now()+SHOW;H.hist.push({t:c.t,a:c.a,art:c.art,link:c.link});note({s:`Das war: ${c.t} – ${c.a}`});push()}
const allDone=()=>{const l=H.pl.filter(p=>p.on&&!p.left);return l.length>0&&l.every(p=>p.ti&&p.ar)};
// Punkte je Antwort: 100 zu Beginn des Songs, fällt gleichmäßig auf 20. Wer zuerst beides hat, bekommt 50 dazu.
const tsd=x=>x.toLocaleString('de-DE');
const VOLL=100,MIN=20,BONUS=50,wert=(ms,sec)=>Math.round(MIN+(VOLL-MIN)*Math.max(0,Math.min(1,ms/(sec*1000))));
// rest: Restzeit beim Absenden laut Gerät des Spielers. Gleicht die Übertragungszeit aus, höchstens 1,5 Sekunden.
function say(id,text,rest){
  const p=P(id);text=clip(text,80);if(!p||!text||H.halt||!['load','play','reveal'].includes(H.phase))return;
  const t=Date.now();if(t-(p.sp||0)<300)return;p.sp=t;p.left=p.afk=false;
  if(H.phase!=='play'){note({w:p.name,x:text});return push()}
  const c=H.cur,ti=hit(text,c.ts),ar=hit(text,c.as),nt=ti&&!p.ti,na=ar&&!p.ar;
  const ist=H.end-t,w=wert(Math.max(ist,Math.min(Number.isFinite(rest)?rest:0,ist+1500)),H.cfg.sec);
  if(nt)p.ti=w;if(na)p.ar=w;p.pts+=w*(nt+na);
  const first=(nt||na)&&p.ti&&p.ar&&!H.pl.some(q=>q!==p&&q.ti&&q.ar);if(first)p.pts+=BONUS;
  // Richtiges und fast Richtiges bleibt verdeckt, damit niemand abschreiben kann
  if(nt||na)note({w:p.name,y:(nt&&na?'hat Titel und Interpret':nt?'hat den Titel':'hat den Interpreten')+`: +${w*(nt+na)}`+(first?` und +${BONUS} als Schnellster`:'')});
  else if(!ti&&!ar&&near(text,[...c.ts,...c.as]))note({w:p.name,n:1});
  else if(!ti&&!ar)note({w:p.name,x:text});else return;
  if(allDone())reveal();else push();
}
function pub(){
  const c=H.cur,open=H.phase==='reveal';
  return{code:H.code,adm:me,phase:H.phase,cfg:H.cfg,cat:listenname(H.cfg.cats),nr:H.nr,rd:H.rd,err:H.err||'',
    pl:H.pl.map(({id,name,pts,on,f,ti,ar,left,afk})=>({id,name,pts,on,f,ti,ar,left:!!left,afk:!!afk})),log:H.log,url:c?.url||'',
    cur:open?{t:c.t,a:c.a,art:c.art,link:c.link}:null,hist:H.phase==='end'?H.hist:[],...(H.halt?{halt:H.halt.n}:{}),left:H.end?Math.max(0,H.end-(H.halt?.ab||Date.now())):0};
}
// Im Spiel reist eine Sicherung des Spielstands mit, siehe gemeinsam/kern.js. Von den Songs nur so viele, wie noch gebraucht werden.
const funk=(s=pub())=>net?.send({t:'state',s:{...s,b:Sicher.zu({H:{...H,q:H.q.slice(0,Math.max(0,H.cfg.songs-H.nr)+12)},t:Date.now()},code)}});
function push(){if(H.phase==='end')siegMelden(H,H.pl.filter(p=>p.on||p.pts),p=>p.pts);S=pub();dead=Date.now()+S.left;funk(S);store.set('save',{role,code,me,H,at:Date.now()});draw()}
function hostMsg(m){
  if(m.t==='tv'){if(Date.now()-gesendet>700){gesendet=Date.now();funk()}return}   // Fernseher will den Stand
  // Kommt eine ältere Nachricht verspätet an, etwa ein Abschied nach der Rückkehr, zählt sie nicht mehr
  if(m.um){const p=P(m.id);if(p){if(m.um<p.um&&p.um-m.um<60000)return;p.um=m.um}}
  if(m.t==='hi'&&m.id){
    let p=P(m.id);
    if(!p){if(H.pl.length>=MAX)return net?.send({t:'voll',id:m.id});addPlayer(String(m.id).slice(0,20),m.name);return push()}
    p.at=Date.now();const ren=rename(p,m.name);if(!p.on||ren){p.on=true;push()}else if(m.need)funk();
  }else if(m.t==='say'){const p=P(m.id);if(p){p.at=Date.now();p.on=true}say(m.id,m.x,m.r)}
  else if(m.t==='raus'||m.t==='rein')weg(m.id,m.t==='raus');
  else if(m.t==='pause')weg(m.id,true,true);
  else if(m.t==='halt')halte(m.id,!!m.an)
  else if(m.t==='bye'){const p=P(m.id);if(p&&p.id!==me){if(m.zu){p.at=Math.min(p.at,Date.now()-FERN+8000);return}p.at=0;leaveCheck()}}
}
// Pause für alle, siehe gemeinsam/kern.js
function halte(id,an){const p=P(id);if(!p||!['load','play','reveal'].includes(H.phase)||!!H.halt===an)return;if(an)H.halt={n:p.name,ab:Date.now()};else{if(H.end)H.end+=Date.now()-H.halt.ab;delete H.halt}push()}
function weg(id,ja,afk=false){const p=P(id);if(!p)return;p.left=ja;p.afk=afk;if(ja&&H.phase==='play'&&!H.halt&&allDone())reveal();else push()}
// Übernahme, wenn der Admin ausfällt: Der unterbrochene Song wird nicht gewertet, es geht mit dem nächsten weiter
let sich='';
function erbe(){
  const b=sich&&Sicher.auf(sich,code);if(!b?.H?.pl)return;const j=Date.now();role='host';setup=null;msg='';H={...b.H,code,lauf:Q.lauf};
  for(const p of H.pl){p.at=j;delete p.um;if(p.id===S?.adm&&p.id!==me){p.on=false;p.at=0}if(p.id===me){p.on=true;p.left=p.afk=false}}
  app.innerHTML='';app._h='';delete H.halt;weiterSpielen();
}
function gebAb(){role='guest';H=setup=null;seen=Date.now();store.set('save',{role,code,me,at:seen});app.innerHTML='';app._h='';hello(true);draw()}
function weiterSpielen(){if(['load','play'].includes(H.phase)){if(H.cur){H.nr--;H.cur=null}nextSong()}else{if(H.end)H.end=Date.now()+3000;push()}}
function toLobby(){delete H.halt;H.phase='lobby';H.run='';H.cur=null;H.err='';H.end=0;push()}
function leaveCheck(){
  if(H.halt)return;let ch=false;const t=Date.now();
  for(const p of H.pl)if(p.id!==me&&p.on&&t-p.at>FERN){p.on=false;ch=true}
  if(H.phase==='lobby'){const k=H.pl.length;H.pl=H.pl.filter(p=>p.on||(p.at&&t-p.at<FERN+60000));ch=ch||k!==H.pl.length}
  if(ch)H.phase==='play'&&allDone()?reveal():push();
}

/* ---------- Mitspielen ---------- */
function clean(s){       // Nachrichten kommen von außen: nur erwartete Werte übernehmen
  const c=s.cfg||{};s.cfg={songs:+c.songs||0,sec:+c.sec||0};s.pl=s.pl.slice(0,MAX).map(p=>({id:String(p?.id),name:String(p?.name),pts:+p?.pts||0,on:!!p?.on,left:!!p?.left,afk:!!p?.afk,ti:+p?.ti||0,ar:+p?.ar||0,f:FIG.gut(p?.f)}));
  s.log=(Array.isArray(s.log)?s.log:[]).filter(Boolean);s.hist=(Array.isArray(s.hist)?s.hist:[]).filter(Boolean);s.url=https(s.url);s.nr=+s.nr||0;s.rd=+s.rd||0;s.left=+s.left||0;
  for(const x of[s.cur,...s.hist])if(x){x.art=https(x.art);x.link=https(x.link)}
  return s;
}
function link(){
  net?.close();net=null;linked=false;lostAt=Date.now();
  net=connect(code,{link(v){if(!v&&linked)lostAt=Date.now();linked=v;if(v)role==='host'?funk():hello(true);draw()},
    msg(m){if(!m||typeof m!=='object')return;if(role==='host')return hostMsg(m);
      if(m.t==='state'&&Array.isArray(m.s?.pl)){if(Q.adm&&m.s.adm!==Q.adm)return;if(typeof m.s.b==='string'&&!TV){sich=m.s.b;Q.hoert(true)}else Q.hoert();delete m.s.b;S=clean(m.s);if(!TV&&S.phase==='reveal'&&S.cur?.t){const w=store.get('seen')||{};w[flat(bare(String(S.cur.t))+S.cur.a)]=Date.now();store.set('seen',w)}seen=Date.now();dead=seen+S.left;msg='';const i=S.pl.find(p=>p.id===me);if(i?.left&&!i.afk&&!fort)net?.send({t:'rein',id:me});if(TV);else if(!i)hello();else if(store.get('save')?.role!=='host'||store.get('save').code!==code)store.set('save',{role,code,me,at:seen});draw()}
      else if(m.t==='voll'&&m.id===me&&!S?.pl.some(p=>p.id===me)){S=null;joinAt=Date.now();msg='Die Lobby ist voll. Es können höchstens 10 Leute mitspielen.';draw()}
    }});
}
// Seltene Lebenszeichen sparen Nachrichten bei Supabase, siehe gemeinsam/kern.js
const TAKT=20000,FERN=70000;let gesendet=0;
const hello=neu=>{gesendet=Date.now();if(TV)return net?.send({t:'tv'});net?.send({t:'hi',id:me,name:Q.name||'Gast',need:!S||!!neu})};
function resume(){
  const s=store.get('save');
  role='host';H=s.H;code=s.code;H.cfg.cats=known(H.cfg);H.pl.forEach(p=>p.at=Date.now());link();
  // Der unterbrochene Song wird nicht gewertet, es geht mit dem nächsten weiter
  weiterSpielen();
}
// Raum, Kennung und Name kommen aus der Lobby. Lädt der Admin neu, geht seine laufende Partie weiter.
function boot(){
  if(!Q)return;const s=store.get('save');me=Q.me;unlock();
  if(!Q.host)return join(Q.code);
  s?.role==='host'&&s.me===me&&s.H?.lauf===Q.lauf?resume():newRoom(loadCfg());
}
function join(c){
  code=clip(c,8).toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==5){msg='Der Code hat 5 Zeichen.';return draw()}
  role='guest';S=H=setup=null;seen=0;joinAt=Date.now();msg='';link();draw();
}
const secs=()=>Math.max(0,Math.ceil((dead-Date.now())/1000));
setInterval(()=>{
  n++;if(n%4===0&&role)adminSchau(role==='host',{erbe,geb:gebAb,neu:()=>hello(true),name:id=>S?.pl.find(p=>p.id===id)?.name,ich:()=>me});
  if(H){if(!H.halt&&H.end&&Date.now()>=H.end&&['load','play','reveal'].includes(H.phase))step();
    if(n%4===0)leaveCheck();if(H&&Date.now()-gesendet>=TAKT-500){gesendet=Date.now();S=pub();funk(S)}}
  else if(role==='guest'){
    if(TV&&S?Date.now()-Math.max(seen,gesendet)>=TAKT+8000:Date.now()-gesendet>=(S?.pl.some(p=>p.id===me)?TAKT:Date.now()-joinAt>30000?10000:2000)-200)hello();
    if(!S&&Date.now()-joinAt>9000&&!msg){msg=linked?'Unter diesem Code antwortet niemand. Prüfe den Code. Der Admin muss das Spiel offen haben.':'Keine Verbindung. Prüfe dein Internet.';draw()}
    const q=$('lag');if(q)q.hidden=!(S&&Date.now()-seen>FERN);
  }
  $('off').hidden=!(net&&!linked&&Date.now()-lostAt>4000);tick();
},250);
function tick(){if(S?.halt)return;const w=$('wert');if(w&&S?.phase==='play')w.textContent=wert(dead-Date.now(),S.cfg.sec);const t=$('sec'),r=$('ring');if(t&&S?.url)t.textContent=secs();knapp(S?.phase==='play'&&dead-Date.now()<=5000);if(r&&S?.phase==='play')r.style.strokeDashoffset=716*(1-Math.max(0,dead-Date.now())/(S.cfg.sec*1000))}
addEventListener('visibilitychange',()=>{if(!document.hidden&&role==='guest'&&Date.now()-seen>3000)hello(true)});
addEventListener('pagehide',()=>{if(role==='guest'&&!TV)net?.send({t:'bye',id:me,zu:1})});

/* ---------- Ton ---------- */
const STILL='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
// Alle Songs gleich laut: Jedes Gerät misst die Hörprobe wie im Rundfunk (LUFS nach ITU BS.1770) und rechnet sie auf ZIEL um. Das steckt im Ton selbst, denn iPhones ignorieren au.volume.
const ZIEL=-17,OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
async function lautheit(b){
  const c=new OAC(b.numberOfChannels,b.length,b.sampleRate),q=c.createBufferSource(),h=c.createBiquadFilter(),t=c.createBiquadFilter();
  q.buffer=b;h.type='highshelf';h.frequency.value=1500;h.gain.value=4;t.type='highpass';t.frequency.value=38;t.Q.value=-6;q.connect(h);h.connect(t);t.connect(c.destination);q.start();
  const r=await c.startRendering(),n=Math.round(r.sampleRate/10),z=Array(Math.floor(r.length/n)).fill(0);
  for(let k=0;k<r.numberOfChannels;k++){const d=r.getChannelData(k);z.forEach((_,i)=>{let x=0;for(let j=i*n,e=j+n;j<e;j++)x+=d[j]*d[j];z[i]+=x/n})}
  const db=x=>-.691+10*Math.log10(x),m=l=>l.reduce((x,y)=>x+y,0)/l.length;
  let l=z.slice(3).map((_,i)=>m(z.slice(i,i+4))).filter(x=>db(x)>-70);if(!l.length)return ZIEL;const g=db(m(l))-10;return db(m(l.filter(x=>db(x)>g)));
}
async function gleichLaut(url){
  const a=await fetch(url,{signal:AbortSignal.timeout?.(8000)});if(!a.ok)throw 0;
  const roh=await a.arrayBuffer(),b=await new Promise((ok,no)=>new OAC(2,44100,44100).decodeAudioData(roh,ok,no)),f=10**(Math.min(18,ZIEL-await lautheit(b))/20),k=b.numberOfChannels,n=b.length,
    v=new DataView(new ArrayBuffer(44+n*k*2)),w=(o,t)=>[...t].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0))),pcm=new Int16Array(v.buffer,44);
  w(0,'RIFF');v.setUint32(4,36+n*k*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,k,true);v.setUint32(24,b.sampleRate,true);v.setUint32(28,b.sampleRate*k*2,true);v.setUint16(32,k*2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*k*2,true);
  // Spitzen über 0,8 werden weich begrenzt, damit angehobene leise Songs nicht knacken
  for(let c=0;c<k;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++){let x=d[i]*f;const y=Math.abs(x);if(y>.8)x=Math.sign(x)*(.8+.19*Math.tanh((y-.8)/.19));pcm[i*k+c]=x*32767}}
  return URL.createObjectURL(new Blob([v.buffer],{type:'audio/wav'}));
}
// Lädt den Song ins Audio-Element. Klappt das Angleichen nicht, läuft die Hörprobe unverändert.
let bereit=false,blob='',roh=false,ladung=0;
function lade(url){
  const nr=++ladung;au.dataset.u=url;bereit=false;au.pause();$('tonerr')&&($('tonerr').hidden=true);
  const da=(src,r)=>{if(nr!==ladung||au.dataset.u!==url){if(!r)URL.revokeObjectURL(src);return}if(blob)URL.revokeObjectURL(blob);blob=r?'':src;roh=r;bereit=true;au.src=src;au.load();tonNeu();sync()};
  gleichLaut(url).then(x=>da(x,false),()=>da(url,true));
}
// Der gemeinsame Lautstärke-Knopf regelt hier auch die Musik, quadratisch, damit die unteren Stufen wirklich leise sind. Nicht angeglichene Songs sind meist gut doppelt so laut, deshalb nur halb.
window.tonNeu=()=>{const s=Klang.stand();au.volume=(roh?.5:1)*s.v**2;au.muted=s.aus||!s.v};tonNeu();
// Browser erlauben Ton erst nach einem Klick: der erste Klick gibt das Audio-Element frei
function unlock(){
  if(ton)return;
  if(S?.phase==='play'&&S.url&&bereit&&au.dataset.u===S.url){stumm=false;spielt='';sync();return draw()}
  delete au.dataset.u;au.src=STILL;
  au.play().then(()=>{ton=true;stumm=false;sync();draw()}).catch(()=>{});
}
addEventListener('click',unlock,true);addEventListener('keydown',ev=>{if(ev.key==='Enter')unlock()},true);
function sync(){
  const on=S&&S.url&&['load','play','reveal'].includes(S.phase);
  if(!on){if(au.dataset.u||spielt){au.pause();spielt='';delete au.dataset.u;au.src=STILL}return}
  const key=S.rd+'-'+S.nr;
  if((S.phase==='load'||S.halt)&&spielt){au.pause();spielt=''}
  if(au.dataset.u!==S.url)lade(S.url);
  if(S.phase!=='play'||S.halt||spielt===key||stumm||!bereit)return;
  spielt=key;const late=S.cfg.sec-(dead-Date.now())/1000;if(late>1)try{au.currentTime=late}catch{}
  au.play().then(()=>{ton=true;if(stumm){stumm=false;draw()}}).catch(x=>{if(x.name==='NotAllowedError'){ton=false;stumm=true;spielt='';draw()}});
}
au.onerror=()=>{if(au.dataset.u&&blob&&!roh){roh=true;spielt='';URL.revokeObjectURL(blob);blob='';au.src=au.dataset.u;tonNeu();return sync()}if(au.dataset.u&&$('tonerr'))$('tonerr').hidden=false};

/* ---------- Darstellung ---------- */
const disc=(spin,ring)=>`<svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="102" fill="#061334"/><g class="${spin?'spin':''}"><g fill="none" stroke="#1d3a7d" stroke-width="2"><circle cx="120" cy="120" r="90"/><circle cx="120" cy="120" r="78"/><circle cx="120" cy="120" r="66"/></g><path d="M120 26a94 94 0 0 1 66 28l-34 34a46 46 0 0 0-32-14zM120 214a94 94 0 0 1-66-28l34-34a46 46 0 0 0 32 14z" fill="#fff" opacity=".1"/><circle cx="120" cy="120" r="44" fill="#ffd23f"/><path d="M120 76a44 44 0 0 1 44 44h-8a36 36 0 0 0-36-36z" fill="#ff7a66"/></g>${ring?'<circle cx="120" cy="120" r="114" fill="none" stroke="#12357f" stroke-width="9"/><circle id="ring" cx="120" cy="120" r="114" fill="none" stroke="#5bc0ff" stroke-width="9" stroke-linecap="round" stroke-dasharray="716" transform="rotate(-90 120 120)"/>':'<circle cx="120" cy="120" r="6" fill="#0c2459"/>'}</svg>`;
const shop=x=>x.link?`<a href="${e(x.link)}" target="_blank" rel="noopener">Bei Deezer anhören</a>`:'';
const running=()=>S&&['load','play','reveal'].includes(S.phase);

const seg=(k,v,a)=>`<div class="seg" role="group">${a.map(([x,t])=>`<button id="g-${k}-${x}" data-set="${k}" data-v="${x}" aria-pressed="${x===v}">${t}</button>`).join('')}</div>`;
// Vor jedem Spiel wählt der Admin eine oder mehrere Playlists
function create(){
  const c=setup.cfg,tile=(id,t)=>`<button class="tile" id="t-${e(id)}" data-tile="${e(id)}" aria-pressed="${c.cats.includes(id)}">${e(t)}</button>`,
    alle=(k,l,t)=>`<button class="tile" id="t-alle-${k}" data-alle="${k}" aria-pressed="${!l.some(x=>c.cats.includes(x.id))}">${t}</button>`,n=new Set(auswahl(c.cats).flat()).size;
  return einstellungen({kopf:zurueck(),ordner:'song-quiz',
   kat:`${H.err?`<p class="bad" role="alert" style="margin-bottom:12px">${e(H.err)}</p>`:''}<h2>Genre</h2><div class="tiles">${alle('g',CATS,'Alle Genres')}${CATS.map(x=>tile(x.id,x.t)).join('')}</div>
  <h2>Jahrzehnt</h2><div class="tiles">${alle('j',JAHRE,'Alle Jahre')}${JAHRE.map(x=>tile(x.id,x.t)).join('')}</div>
  <h2>Eigene Playlists</h2><div class="tiles">${own.map(x=>`<div class="mine">${tile(x.id,x.t)}<button data-del="${e(x.id)}" aria-label="${e(x.t)} löschen">×</button></div>`).join('')}<button class="tile neu" id="b-own">+ Eigene Playlist</button></div>`,
   opts:[['Anzahl Songs',seg('songs',c.songs,[[5,'5'],[10,'10'],[15,'15'],[20,'20'],[30,'30']])],['Zeit pro Song',seg('sec',c.sec,[[15,'15 s'],[20,'20 s'],[30,'30 s']])]],
   notiz:'Du kannst mehrere Genres und Jahrzehnte kombinieren.',leute:S.pl.filter(p=>p.on).map(p=>`<span>${face(p.f)}${e(p.name)}</span>`).join(''),
   hinweis:`<p class="${n<c.songs?'bad':'note'}" role="status">${!n?'Zu dieser Kombination gibt es keine Songs.':n<c.songs?`Hier passen nur ${n} ${n===1?'Song':'Songs'}, das Spiel wird kürzer.`:`${n} Songs passen zu deiner Auswahl.`}</p>`,
   start:`<button id="b-make" class="main" ${n?'':'disabled'}>Spiel starten</button>`});
}
const lobby=()=>warteraum('Song-Quiz',Anleitung.liste(),`<h2>${S.pl.length===1?'1 Spieler':S.pl.length+' Spieler'}</h2><ul class="who">${S.pl.map(p=>`<li>${face(p.f)}<span>${e(p.name)}${p.id===me?' (du)':''}${p.id===S.adm?', Admin':''}${p.on?'':' – offline'}</span></li>`).join('')}</ul>`,
  ton?'':`<div class="ton need"><b>Dein Ton ist noch aus. Der Browser spielt Songs erst nach einem Klick ab.</b><button id="b-ton">Ton einschalten</button></div>`);
// Das Spielfeld bleibt stehen, nur geänderte Teile werden ersetzt. So behält das Eingabefeld Text und Fokus.
const put=(id,h)=>{const x=$(id);if(x&&x._h!==h){x._h=h;x.innerHTML=h;return true}};
function game(){
  if(!$('stage')){app.innerHTML=`<div class="wrap play"><div class="bar">${zurueck()}<h1 id="head"></h1><span class="chip cat" id="cat"></span><span id="flg" style="order:98;display:contents"></span></div>
  <p id="lag" class="bad" hidden>Der Admin ist gerade nicht erreichbar. Es geht weiter, sobald er zurück ist.</p>
  <div class="g"><section id="stage"></section><section id="ppl"></section><section id="chat"><div id="log" role="log"></div><p class="say" id="hint" role="status"></p><form id="f-say"><input id="say" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Titel und Interpret" aria-label="Titel und Interpret"><button class="main">Senden</button></form></section></div></div>`;$('say').focus({preventScroll:true})}
  const m=S.pl.find(p=>p.id===me)||{},err='<p id="tonerr" class="bad" hidden>Der Song lädt bei dir nicht.</p>',need=stumm?'<button class="main" id="b-ton">Ton einschalten</button>':'';
  put('head',S.nr?`Song ${S.nr} von ${S.cfg.songs}`:'Song-Quiz');put('cat',e(S.cat||'Zufall aus allen'));
  put('flg',window.Melden?.knopf()||'');put('stage',S.phase==='reveal'&&S.cur?`${S.cur.art?`<img class="cover" src="${e(S.cur.art)}" alt="">`:''}<p class="big">${e(S.cur.t)}</p><p class="by">${e(S.cur.a)}</p><p class="note">${shop(S.cur)}</p>${H?`<button id="b-next" class="main">${S.nr>=S.cfg.songs?'Zum Endstand':'Nächster Song'}</button>`:''}`
    :!S.url?`<div class="disc">${disc(false)}</div><p class="big">Song wird geladen</p>`
    :`<div class="disc">${disc(S.phase==='play',true)}<span id="sec">${secs()}</span></div><p class="big">${S.phase==='load'?'Gleich geht’s los':'Welcher Song ist das?'}</p>${need}${err}<p class="note">Hörprobe von Deezer</p>`);
  put('ppl',[...S.pl].sort((a,b)=>b.pts-a.pts).map(p=>`<div class="pp ${p.on&&!p.left?'':'out'} ${p.ti&&p.ar?'all':''}">${face(p.f)}<b>${e(p.name)}</b><em aria-label="${p.pts} Punkte">${tsd(p.pts)}</em><span class="pill">${!p.on?'offline':p.left?'pausiert':`<span class="${p.ti?'y':''}" title="Titel">${p.ti?'+'+p.ti:'Titel'}</span><span class="${p.ar?'y':''}" title="Interpret">${p.ar?'+'+p.ar:'Interpret'}</span>`}</span></div>`).join(''));
  const lg=$('log'),down=lg.scrollHeight-lg.scrollTop-lg.clientHeight<60;
  if(put('log',S.log.map(l=>l.s?`<p class="sys">${e(l.s)}</p>`:l.y?`<p class="y">${e(l.w)} ${e(l.y)}</p>`:l.n?`<p class="near">${e(l.w)} ist nah dran</p>`:`<p><b>${e(l.w)}:</b> ${e(l.x)}</p>`).join(''))&&down)lg.scrollTop=lg.scrollHeight;
  put('hint',S.phase!=='play'?'':m.ti&&m.ar?'Du hast beides!':m.ti?'Titel stimmt. Wer singt?':m.ar?'Interpret stimmt. Wie heißt der Song?':'Zusammen oder einzeln schreiben, du hast beliebig viele Versuche.');
  if(!m.ti||!m.ar)S.phase==='play'&&!$('wert')&&$('hint').insertAdjacentHTML('beforeend',' <b>Jetzt <span id="wert" aria-live="off"></span> Punkte pro Antwort</b>');
  tick();
}
function final(){
  const r=[...S.pl].sort((a,b)=>b.pts-a.pts),pl=r.map(p=>1+r.filter(q=>q.pts>p.pts).length),w=r.filter(p=>p.pts===r[0].pts),pt=x=>tsd(x)+' Punkte';
  return siegerehrung({kopf:zurueck(),titel:r.length<2?pt(r[0].pts):w.length===r.length?'Unentschieden':w.length>3?`${w.length} Spieler teilen sich den Sieg`:e(w.map(p=>p.name).join(' und '))+(w.length>1?' gewinnen':' gewinnt'),
   liste:r.map((p,i)=>({bild:face(p.f),name:e(p.name),platz:pl[i],text:pt(p.pts)})),knopf:(S.err?`<p class="bad">${e(S.err)}</p>`:'')+(H?'<button id="b-again" class="main">Neue Runde</button>':'<p class="bad">Der Admin kann eine neue Runde starten.</p>'),
   mehr:`<section class="hist"><h2>Diese Songs liefen</h2><ul class="who">${S.hist.map(x=>`<li>${x.art?`<img src="${e(x.art)}" alt="">`:''}<span>${e(x.t)} – ${e(x.a)}</span><span class="note">${shop(x)}</span></li>`).join('')}</ul></section>`});
}
window.meldeFrage=()=>S?.phase==='reveal'&&S.cur?{k:S.rd+'-'+S.nr,titel:'Song',f:'Song: '+S.cur.link,l:S.cur.t+' – '+S.cur.a}:null;
let tonPh='';
function draw(){
  // Ein Ton nur bei der Auflösung, damit nichts in den Song klingt.
  if(S?.phase==='reveal'&&tonPh==='play'){const m=S.pl.find(p=>p.id===me);if(m&&(m.ti||m.ar))Klang.spiel('richtig')}tonPh=S?.phase;
  sync();Leute.schau(!!S?.pl.find(p=>p.id===me)?.afk&&running(),()=>H?weg(me,false):net?.send({t:'rein',id:me}),running()&&S.halt);
  if(H?.phase==='lobby')setup??={cfg:{...H.cfg}};
  if(!setup&&running())return game();
  const h=setup?create():!S?`<div class="wrap"><div class="bar">${zurueck()}<h1>Song-Quiz</h1></div><p>${msg?'':'Verbinde …'}</p><p class="bad" role="alert">${e(msg)}</p></div>`:S.phase==='end'?final():lobby();
  if(app._h===h&&!$('stage'))return;app._h=h;app.innerHTML=h;
}
app.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;const i=b.id,d=b.dataset;
  if(i==='b-make'){H.cfg=setup.cfg;setup=null;H.err='';store.set('cfg',H.cfg);startMatch();scrollTo(0,0)}
  else if(d.alle){const l=(d.alle==='g'?CATS:JAHRE).map(x=>x.id);setup.cfg.cats=setup.cfg.cats.filter(x=>!l.includes(x));draw()}
  else if(d.tile){const c=setup.cfg,t=d.tile;c.cats=c.cats.includes(t)?c.cats.filter(x=>x!==t):[...c.cats,t];draw()}
  else if(d.set){setup.cfg[d.set]=+d.v;draw()}
  else if(i==='b-exit')zurKlick(b,{host:!!H,frage:running(),raus:()=>net?.send({t:'raus',id:me})});
  else if(i==='b-next'){if(H.phase==='reveal'&&!H.halt)nextSong()}
  else if(i==='b-again'){setup=null;toLobby();scrollTo(0,0)}
  else if(i==='b-own'){$('o-e').textContent='';$('dlg').showModal()}
  else if(d.del){own=own.filter(c=>c.id!==d.del);store.set('own',own);for(const c of [setup.cfg,H.cfg])c.cats=c.cats.filter(x=>x!==d.del);draw()}
});
app.addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target.id;
  if(f==='f-say'){const v=clip($('say').value,80);if(!v)return;$('say').value='';window.Melden?.merke(S.rd+'-'+S.nr,v);if(H)say(me,v);else net?.send({t:'say',id:me,x:v,r:dead-Date.now()})}
});
Leute.an({host:()=>role==='host',laeuft:()=>!!running(),dabei:()=>S.pl.some(p=>p.id===me),allein:()=>S.pl.filter(p=>p.on&&!p.left).length<2,selbst:()=>H?weg(me,true,true):net?.send({t:'pause',id:me}),halt:an=>H?halte(me,an):net?.send({t:'halt',id:me,an}),liste:()=>H.pl.filter(p=>p.id!==me).map(p=>({id:p.id,name:e(p.name),bild:face(p.f),fehlt:!p.on?'offline':p.left&&!p.afk?'in der Lobby':'',pause:p.afk})),pause:id=>weg(id,true,true),da:id=>weg(id,false)});
$('o-x').onclick=()=>$('dlg').close();
$('own').onsubmit=ev=>{ev.preventDefault();const rows=[],bad=[];
  for(const l of $('o-l').value.replace(/\|/g,'/').split('\n')){if(!l.trim())continue;const m=l.match(/^(.+?)\s*(?:;|\t| [–-] )\s*(.+)$/);if(!m||!flat(m[1])||!flat(m[2]))bad.push(l.trim());else rows.push(clip(m[1],80)+'|'+clip(m[2],60))}
  const err=bad.length?`Diese Zeile passt nicht zum Format „Titel; Interpret“: ${bad[0]}`:new Set(rows).size<5?'Es braucht mindestens 5 verschiedene Songs.':'';
  $('o-e').textContent=err;if(err)return;
  const c={id:'own'+rid(6),t:clip($('o-t').value,40),d:[...new Set(rows)].join('\n')};own.push(c);store.set('own',own);setup.cfg.cats=[...setup.cfg.cats,c.id];$('own').reset();$('dlg').close();draw()};
boot();
