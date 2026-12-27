'use strict';
// Echtzeit-Verbindung: nur flüchtige Nachrichten (Supabase Broadcast), keine Tabelle, nichts wird gespeichert.
const SUPABASE_WS=window.QUIZ_WS||'wss://qyqiijnfuakxqhtilivk.supabase.co/realtime/v1/websocket';
const SUPABASE_KEY='sb_publishable_7b2rN3dIpoQl95c8Ei0UWw_MQ1vzLWU';
const COUNT=3500,SHOW=9000,MAX=10;           // Countdown vor dem Song, Dauer der Auflösung (ms), Spieler pro Lobby

const $=i=>document.getElementById(i),app=$('app'),au=$('au'),
e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),
clip=(s,n)=>String(s??'').replace(/\s+/g,' ').trim().slice(0,n),
store={get(k,s){try{return JSON.parse((s||localStorage).getItem('sq-'+k))}catch{return null}},set(k,v,s){try{(s||localStorage).setItem('sq-'+k,JSON.stringify(v))}catch{}}},
rid=(n,a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789')=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>a[x%a.length]).join(''),
mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
https=u=>/^https:\/\//.test(u||'')?u:'';

let H=null,S=null,role=null,net=null,linked=false,seen=0,dead=0,msg='',code='',setup=null,joinAt=0,lostAt=0,sure=0,weg='',n=0;
let ton=false,stumm=false,spielt='';          // ton: per Klick freigegeben, stumm: Browser hat das Abspielen verweigert, spielt: laufender Song
let me=store.get('id',sessionStorage);const neu=!me;if(neu){me=rid(12);store.set('id',me,sessionStorage)}
let own=(store.get('own')||[]).filter(c=>c&&c.id&&c.d);
const allCats=()=>[...CATS,...own];
const myName=()=>{if(store.get('name'))return store.get('name');try{return JSON.parse(localStorage.getItem('hol-name'))||''}catch{return''}};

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
function addPlayer(id,name){name=clip(name,16)||'Gast';const f=[0,1,2,3,4,5,6,7,8,9].find(f=>!H.pl.some(p=>p.f===f))??0;H.pl.push({id,raw:name,name:free(name,id),pts:0,on:true,at:Date.now(),f,ti:0,ar:0})}
// Gewählte Playlists, leer = Zufall aus allen. „cat“ stammt aus alten Speicherständen mit nur einer Playlist.
const known=o=>allCats().map(c=>c.id).filter(id=>(Array.isArray(o.cats)?o.cats:[o.cat]).includes(id));
function loadCfg(){const o=store.get('cfg')||{};return{cats:known(o),songs:[5,10,15,20].includes(o.songs)?o.songs:10,sec:[15,20,30].includes(o.sec)?o.sec:30}}
function newRoom(cfg){role='host';code=rid(5);H={code,phase:'lobby',cfg,pl:[],nr:0,rd:0,cur:null,q:[],log:[],li:0,hist:[],end:0};addPlayer(me,myName());setHash(code);claim();link();push()}
function note(x){H.log.push({i:++H.li,...x});H.log=H.log.slice(-40)}
function startMatch(){
  // Noch nie gespielte Songs zuerst, danach die, deren letztes Spiel am längsten her ist
  const cho=allCats().filter(c=>H.cfg.cats.includes(c.id)),was=store.get('seen')||{},once=new Set,key=l=>flat(bare(l.split('|')[0])+l.split('|')[1]),
    fresh=l=>mix(l).sort((a,b)=>(was[key(a)]||0)-(was[key(b)]||0));
  // Mehrere Playlists kommen gleich oft dran, egal wie lang sie sind: pro Durchgang ein Song aus jeder, in zufälliger Reihenfolge
  const rows=(cho.length?cho.map(c=>c.d.split('\n')):[allCats().flatMap(c=>c.d.split('\n'))]).map(fresh);H.q=[];
  while(rows.some(r=>r.length))for(const r of mix(rows)){let l;while((l=r.shift())&&once.has(key(l)));if(l){once.add(key(l));H.q.push(l)}}
  H.pl=H.pl.filter(p=>p.on);H.pl.forEach(p=>{p.pts=0;p.left=false});H.nr=0;H.rd++;H.hist=[];H.log=[];H.err='';nextSong();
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
function say(id,text){
  const p=P(id);text=clip(text,80);if(!p||!text||!['load','play','reveal'].includes(H.phase))return;
  const t=Date.now();if(t-(p.sp||0)<300)return;p.sp=t;p.left=false;
  if(H.phase!=='play'){note({w:p.name,x:text});return push()}
  const c=H.cur,ti=hit(text,c.ts),ar=hit(text,c.as),nt=ti&&!p.ti,na=ar&&!p.ar;
  if(nt)p.ti=1;if(na)p.ar=1;p.pts+=nt+na;
  const first=(nt||na)&&p.ti&&p.ar&&!H.pl.some(q=>q!==p&&q.ti&&q.ar);if(first)p.pts++;
  // Richtiges und fast Richtiges bleibt verdeckt, damit niemand abschreiben kann
  if(nt||na)note({w:p.name,y:(nt&&na?'hat Titel und Interpret':nt?'hat den Titel':'hat den Interpreten')+(first?' und ist am schnellsten: +1':'')});
  else if(!ti&&!ar&&near(text,[...c.ts,...c.as]))note({w:p.name,n:1});
  else if(!ti&&!ar)note({w:p.name,x:text});else return;
  if(allDone())reveal();else push();
}
function pub(){
  const c=H.cur,open=H.phase==='reveal';
  return{code:H.code,adm:me,phase:H.phase,cfg:H.cfg,cat:allCats().filter(c=>H.cfg.cats.includes(c.id)).map(c=>c.t).join(' + '),nr:H.nr,rd:H.rd,err:H.err||'',
    pl:H.pl.map(({id,name,pts,on,f,ti,ar,left})=>({id,name,pts,on,f,ti,ar,left:!!left})),log:H.log,url:c?.url||'',
    cur:open?{t:c.t,a:c.a,art:c.art,link:c.link}:null,hist:H.phase==='end'?H.hist:[],left:H.end?Math.max(0,H.end-Date.now()):0};
}
function push(){S=pub();dead=Date.now()+S.left;net?.send({t:'state',s:S});store.set('save',{role,code,me,H,at:Date.now()});draw()}
function hostMsg(m){
  // Kommt eine ältere Nachricht verspätet an, etwa ein Abschied nach der Rückkehr, zählt sie nicht mehr
  if(m.um){const p=P(m.id);if(p){if(m.um<p.um&&p.um-m.um<60000)return;p.um=m.um}}
  if(m.t==='hi'&&m.id){
    let p=P(m.id);
    if(!p){if(H.pl.length>=MAX)return net?.send({t:'voll',id:m.id});addPlayer(String(m.id).slice(0,20),m.name);return push()}
    p.at=Date.now();const ren=rename(p,m.name);if(!p.on||ren){p.on=true;push()}else if(m.need)net?.send({t:'state',s:pub()});
  }else if(m.t==='say'){const p=P(m.id);if(p){p.at=Date.now();p.on=true}say(m.id,m.x)}
  else if(m.t==='raus'||m.t==='rein'){const p=P(m.id);if(!p)return;p.left=m.t==='raus';if(H.phase==='play'&&p.left&&allDone())reveal();else push()}
  else if(m.t==='bye'){const p=P(m.id);if(p&&p.id!==me){p.at=0;leaveCheck()}}
}
function toLobby(){H.phase='lobby';H.run='';H.cur=null;H.err='';H.end=0;push()}
function leaveCheck(){
  let ch=false;const t=Date.now();
  for(const p of H.pl)if(p.id!==me&&p.on&&t-p.at>16000){p.on=false;ch=true}
  if(H.phase==='lobby'){const k=H.pl.length;H.pl=H.pl.filter(p=>p.on||(p.at&&t-p.at<60000));ch=ch||k!==H.pl.length}
  if(ch)H.phase==='play'&&allDone()?reveal():push();
}

/* ---------- Mitspielen ---------- */
function clean(s){       // Nachrichten kommen von außen: nur erwartete Werte übernehmen
  const c=s.cfg||{};s.cfg={songs:+c.songs||0,sec:+c.sec||0};s.pl=s.pl.slice(0,MAX).map(p=>({id:String(p?.id),name:String(p?.name),pts:+p?.pts||0,on:!!p?.on,left:!!p?.left,ti:!!p?.ti,ar:!!p?.ar,f:(p?.f|0)%10}));
  s.log=(Array.isArray(s.log)?s.log:[]).filter(Boolean);s.hist=(Array.isArray(s.hist)?s.hist:[]).filter(Boolean);s.url=https(s.url);s.nr=+s.nr||0;s.rd=+s.rd||0;s.left=+s.left||0;
  for(const x of[s.cur,...s.hist])if(x){x.art=https(x.art);x.link=https(x.link)}
  return s;
}
function link(){
  net?.close();net=null;linked=false;lostAt=Date.now();
  net=connect(code,{link(v){if(!v&&linked)lostAt=Date.now();linked=v;if(v)role==='host'?net.send({t:'state',s:pub()}):hello();draw()},
    msg(m){if(!m||typeof m!=='object')return;if(role==='host')return hostMsg(m);
      if(m.t==='state'&&Array.isArray(m.s?.pl)){S=clean(m.s);seen=Date.now();dead=seen+S.left;msg='';const i=S.pl.find(p=>p.id===me);if(i?.left&&!inLobby())net?.send({t:'rein',id:me});if(!i)hello();else if(store.get('save')?.role!=='host'||store.get('save').code!==code)store.set('save',{role,code,me,at:seen});draw()}
      else if(m.t==='voll'&&m.id===me&&!S?.pl.some(p=>p.id===me)){S=null;joinAt=Date.now();msg='Die Lobby ist voll. Es können höchstens 10 Leute mitspielen.';draw()}
      else if(m.t==='end'){quit(true);msg='Der Admin hat die Lobby geschlossen.';draw()}}});
}
const tab=rid(8),bc=window.BroadcastChannel?new BroadcastChannel('sq'):null;
const claim=()=>{if(role==='host')bc?.postMessage({code,tab})};
if(bc)bc.onmessage=({data:m})=>{if(m?.frage){if(role==='host'&&m.frage===code)bc.postMessage({hier:code});return}if(role==='host'&&m?.code===code&&m.tab!==tab){net?.close();net=null;role=H=S=setup=null;msg='Du hast diese Lobby in einem anderen Tab geöffnet.';clearHash();draw()}};
const hello=()=>net?.send({t:'hi',id:me,name:myName()||'Gast',need:!S});
const setHash=c=>{try{history.replaceState(null,'','#'+c)}catch{}},clearHash=()=>{try{history.replaceState(null,'',location.pathname+location.search)}catch{}};
function resume(){
  const s=store.get('save');me=s.me;store.set('id',me,sessionStorage);if(s.role==='guest')return join(s.code);
  role='host';H=s.H;code=s.code;H.cfg.cats=known(H.cfg);H.pl.forEach(p=>p.at=Date.now());setHash(code);claim();link();
  // Der unterbrochene Song wird nicht gewertet, es geht mit dem nächsten weiter
  if(['load','play'].includes(H.phase)){if(H.cur){H.nr--;H.cur=null}nextSong()}else{if(H.end)H.end=Date.now()+3000;push()}
}
// Raum betreten, per Link oder Code. War man dort schon Admin oder Mitspieler, geht es an derselben Stelle weiter.
function betritt(c){
  c=clip(c,8).toUpperCase().replace(/[^A-Z0-9]/g,'');const s=store.get('save');
  if(s?.me&&s.code===c&&c){
    if(s.role==='host')return s.me===me?resume():offenAnderswo(c).then(ja=>ja?join(c):resume());
    if(neu&&s.role==='guest'){me=s.me;store.set('id',me,sessionStorage)}}
  join(c);
}
// Läuft diese Lobby gerade in einem anderen Tab dieses Browsers?
const offenAnderswo=c=>new Promise(ok=>{if(!bc)return ok(true);const f=ev=>{if(ev.data?.hier===c)fertig(true)},fertig=x=>{clearTimeout(t);bc.removeEventListener('message',f);ok(x)},t=setTimeout(fertig,500,false);bc.addEventListener('message',f);bc.postMessage({frage:c})});
function boot(){const c=location.hash.slice(1).toUpperCase();/^[A-Z0-9]{5}$/.test(c)?betritt(c):draw()}
function join(c){
  code=clip(c,8).toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==5){msg='Der Code hat 5 Zeichen.';return draw()}
  role='guest';S=H=setup=null;seen=0;joinAt=Date.now();msg='';setHash(code);link();draw();
}
// Der Raum bleibt gemerkt, damit man nach dem Verlassen zurückkann
function merke(){const s=store.get('save');if(role==='host'&&code)store.set('save',{role,code,me,at:Date.now(),H:{...H,pl:H.pl.filter(p=>p.id===me)}});else if(role==='guest'&&S&&!(s?.role==='host'&&s.code===code))store.set('save',{role,code,me,at:Date.now()});else if(role==='local')store.set('save',null)}
function quit(silent){merke();if(!silent)net?.send(role==='host'?{t:'end'}:{t:'bye',id:me});net?.close();net=null;role=H=S=setup=null;msg='';weg='';clearHash()}
const secs=()=>Math.max(0,Math.ceil((dead-Date.now())/1000));
setInterval(()=>{
  n++;
  if(H){if(H.end&&Date.now()>=H.end&&['load','play','reveal'].includes(H.phase))step();
    if(n%4===0)leaveCheck();if(H&&n%24===0){S=pub();net?.send({t:'state',s:S})}}
  else if(role==='guest'){
    if(n%(S?.pl.some(p=>p.id===me)?20:8)===0)hello();
    if(!S&&Date.now()-joinAt>9000&&!msg){msg=linked?'Unter diesem Code antwortet niemand. Prüfe den Code. Der Admin muss das Spiel offen haben.':'Keine Verbindung. Prüfe dein Internet.';draw()}
    const q=$('lag');if(q)q.hidden=!(S&&Date.now()-seen>15000);
  }
  $('off').hidden=!(net&&!linked&&Date.now()-lostAt>4000);tick();
},250);
function tick(){const t=$('sec'),r=$('ring');if(t&&S?.url)t.textContent=secs();if(r&&S?.phase==='play')r.style.strokeDashoffset=716*(1-Math.max(0,dead-Date.now())/(S.cfg.sec*1000))}
addEventListener('visibilitychange',()=>{if(!document.hidden&&role==='guest')hello()});

/* ---------- Ton ---------- */
const STILL='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
const laut=()=>{const v=store.get('vol');return v==null?.7:+v};au.volume=laut();
// Browser erlauben Ton erst nach einem Klick: der erste Klick gibt das Audio-Element frei
function unlock(){
  if(ton)return;
  if(S?.phase==='play'&&S.url&&!inLobby()){stumm=false;spielt='';sync();return draw()}
  delete au.dataset.u;au.src=STILL;
  au.play().then(()=>{ton=true;stumm=false;sync();draw()}).catch(()=>{});
}
addEventListener('click',unlock,true);addEventListener('keydown',ev=>{if(ev.key==='Enter')unlock()},true);
function sync(){
  const on=S&&S.url&&['load','play','reveal'].includes(S.phase)&&!inLobby();
  if(!on){if(au.dataset.u||spielt){au.pause();spielt='';delete au.dataset.u;au.src=STILL}return}
  const key=S.rd+'-'+S.nr;
  if(S.phase==='load'&&spielt){au.pause();spielt=''}
  if(au.dataset.u!==S.url){au.dataset.u=S.url;au.src=S.url;au.load();$('tonerr')&&($('tonerr').hidden=true)}
  if(S.phase!=='play'||spielt===key||stumm)return;
  spielt=key;const late=S.cfg.sec-(dead-Date.now())/1000;if(late>1)try{au.currentTime=late}catch{}
  au.play().then(()=>{ton=true;if(stumm){stumm=false;draw()}}).catch(x=>{if(x.name==='NotAllowedError'){ton=false;stumm=true;spielt='';delete au.dataset.u;draw()}});
}
au.onerror=()=>{if(au.dataset.u&&$('tonerr'))$('tonerr').hidden=false};

/* ---------- Darstellung ---------- */
const FC=['#ff8a5c','#ffd23f','#7be08a','#6fc3ff','#f59ad0','#c9b3ff','#ffffff','#5fd6c4','#e8c08a','#b7e04c'];
const face=f=>{const c=FC[f%10],m=['M14 27q7 7 14 0','M15 28h12','M14 26q7 10 14 0z','M16 29q5-5 10 0'][f%4],h=['<path d="M8 15Q21-4 34 15z"/>','<path d="M10 12l3-9 5 6 3-8 3 8 5-6 3 9z"/>','<path d="M6 14h30v-3H29V4H13v7H6z"/>','<circle cx="21" cy="5" r="3"/><path d="M20 6h2v7h-2z"/>'][(f+(f>>2))%4];
  return `<svg class="av" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="24" r="16" fill="${c}"/><path d="M21 40a16 16 0 0 0 14-24q0 17-22 22a16 16 0 0 0 8 2z" fill="#0002"/><g fill="#0c2459">${h}</g><circle cx="15" cy="21" r="${f%3?2.2:3}" fill="#0c2459"/><circle cx="27" cy="21" r="${f%3?2.2:3}" fill="#0c2459"/><path d="${m}" fill="none" stroke="#0c2459" stroke-width="2.4" stroke-linecap="round"/></svg>`};
const disc=(spin,ring)=>`<svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="102" fill="#061334"/><g class="${spin?'spin':''}"><g fill="none" stroke="#1d3a7d" stroke-width="2"><circle cx="120" cy="120" r="90"/><circle cx="120" cy="120" r="78"/><circle cx="120" cy="120" r="66"/></g><path d="M120 26a94 94 0 0 1 66 28l-34 34a46 46 0 0 0-32-14zM120 214a94 94 0 0 1-66-28l34-34a46 46 0 0 0 32 14z" fill="#fff" opacity=".1"/><circle cx="120" cy="120" r="44" fill="#ffd23f"/><path d="M120 76a44 44 0 0 1 44 44h-8a36 36 0 0 0-36-36z" fill="#ff7a66"/></g>${ring?'<circle cx="120" cy="120" r="114" fill="none" stroke="#12357f" stroke-width="9"/><circle id="ring" cx="120" cy="120" r="114" fill="none" stroke="#5bc0ff" stroke-width="9" stroke-linecap="round" stroke-dasharray="716" transform="rotate(-90 120 120)"/>':'<circle cx="120" cy="120" r="6" fill="#0c2459"/>'}</svg>`;
const shop=x=>x.link?`<a href="${e(x.link)}" target="_blank" rel="noopener">Bei Deezer anhören</a>`:'';
const vol=()=>`<label class="vol">Lautstärke<input type="range" id="vol" min="0" max="1" step=".05" value="${laut()}"></label>`;
const inLobby=()=>role==='guest'&&S&&weg===code+S.rd;
const running=()=>S&&['load','play','reveal'].includes(S.phase);

function home(){
  const sv=store.get('save'),re=sv&&Date.now()-sv.at<108e5;
  return `<div class="home"><section class="demo"><h1>Song-Quiz</h1>${disc(true)}</section>
  <section class="start"><a class="home-l" href="../">Alle Spiele</a><h1 class="mob">Song-Quiz</h1>
  <label for="name">Dein Name<input id="name" maxlength="16" autocomplete="nickname" value="${e(myName())}"></label>
  <button id="b-new" class="main">Lobby erstellen</button>
  <form id="f-join" class="or"><label for="code">Du hast einen Code?</label><div class="join"><input id="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE"><button>Beitreten</button></div></form>
  ${re?`<div class="or"><button id="b-re">Zurück in den Raum ${e(sv.code)}</button></div>`:''}
  ${msg?`<p class="bad" role="alert">${e(msg)}</p>`:''}
  <p class="note">Ein Song läuft, alle schreiben Titel und Interpret in den Chat. Jeweils 1 Punkt, dazu 1 Extrapunkt für den, der zuerst beides hat. Richtige Antworten sehen die anderen nicht. Kleine Tippfehler sind egal.</p></section></div>`;
}
const seg=(k,v,a)=>`<div class="seg" role="group">${a.map(([x,t])=>`<button id="g-${k}-${x}" data-set="${k}" data-v="${x}" aria-pressed="${x===v}">${t}</button>`).join('')}</div>`;
// Vor jedem Spiel wählt der Admin eine oder mehrere Playlists
function create(){
  const c=setup.cfg,tile=(id,t)=>`<button class="tile" id="t-${e(id)}" data-tile="${e(id)}" aria-pressed="${id?c.cats.includes(id):!c.cats.length}">${e(t)}</button>`;
  return `<div class="wrap"><div class="bar"><h1>Playlists wählen</h1><button id="b-back">Zurück zur Lobby</button></div><div class="create"><section>
  <p class="note">Du kannst mehrere auswählen, sie werden gleichmäßig gemischt.</p><div class="tiles">${tile('','Zufall aus allen')}${CATS.map(x=>tile(x.id,x.t)).join('')}${own.map(x=>`<div class="mine">${tile(x.id,x.t)}<button data-del="${e(x.id)}" aria-label="${e(x.t)} löschen">×</button></div>`).join('')}<button class="tile neu" id="b-own">+ Eigene Playlist</button></div></section>
  <aside><h2>Anzahl Songs</h2>${seg('songs',c.songs,[[5,'5'],[10,'10'],[15,'15'],[20,'20']])}<h2>Zeit pro Song</h2>${seg('sec',c.sec,[[15,'15 s'],[20,'20 s'],[30,'30 s']])}<button id="b-make" class="main" style="margin-top:12px">Spiel starten</button></aside></div></div>`;
}
function lobby(){
  return `<div class="wrap"><div class="bar"><h1>Song-Quiz</h1><button id="b-quit">Lobby verlassen</button></div><div class="lobby"><section>
  <div class="code"><span>Raumcode</span><strong>${e(S.code)}</strong><button id="b-copy">Einladungslink kopieren</button><span id="copied" role="status"></span></div>
  <form id="f-name" class="join" style="margin-top:22px"><input id="myname" maxlength="16" autocomplete="nickname" placeholder="Dein Name" aria-label="Dein Name" value="${e(myName())}"><button>Name ändern</button></form></section>
  <section>${ton?`<div class="ton">${vol()}</div>`:`<div class="ton need"><b>Dein Ton ist noch aus. Der Browser spielt Songs erst nach einem Klick ab.</b><button id="b-ton">Ton einschalten</button></div>`}
  ${S.err?`<p class="bad" role="alert" style="margin-bottom:14px">${e(S.err)}</p>`:''}
  ${H?'<button id="b-start" class="main wide go">Playlists wählen und starten</button>':running()?'<p class="bad">Das aktuelle Spiel läuft noch.</p><button id="b-rein" class="main wide">Wieder mitspielen</button>':'<p class="bad">Warte, bis der Admin Playlists wählt und startet.</p>'}
  <h2>${S.pl.length===1?'1 Spieler':S.pl.length+' Spieler'}</h2><ul class="who">${S.pl.map(p=>`<li>${face(p.f)}<span>${e(p.name)}${p.id===me?' (du)':''}${p.id===S.adm?', Admin':''}${p.on?'':' – offline'}</span></li>`).join('')}</ul></section></div></div>`;
}
// Das Spielfeld bleibt stehen, nur geänderte Teile werden ersetzt. So behält das Eingabefeld Text und Fokus.
const put=(id,h)=>{const x=$(id);if(x&&x._h!==h){x._h=h;x.innerHTML=h;return true}};
function game(){
  if(!$('stage')){app.innerHTML=`<div class="wrap play"><div class="bar"><h1 id="head"></h1><span class="chip cat" id="cat"></span>${vol()}<button id="b-exit">Verlassen</button></div>
  <p id="lag" class="bad" hidden>Der Admin ist gerade nicht erreichbar. Es geht weiter, sobald er zurück ist.</p>
  <div class="g"><section id="stage"></section><section id="ppl"></section><section id="chat"><div id="log" role="log"></div><p class="say" id="hint" role="status"></p><form id="f-say"><input id="say" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="send" placeholder="Titel und Interpret" aria-label="Titel und Interpret"><button class="main">Senden</button></form></section></div></div>`;$('say').focus({preventScroll:true})}
  const m=S.pl.find(p=>p.id===me)||{},err='<p id="tonerr" class="bad" hidden>Der Song lädt bei dir nicht.</p>',need=stumm?'<button class="main" id="b-ton">Ton einschalten</button>':'';
  put('head',S.nr?`Song ${S.nr} von ${S.cfg.songs}`:'Song-Quiz');put('cat',e(S.cat||'Zufall aus allen'));
  put('stage',S.phase==='reveal'&&S.cur?`${S.cur.art?`<img class="cover" src="${e(S.cur.art)}" alt="">`:''}<p class="big">${e(S.cur.t)}</p><p class="by">${e(S.cur.a)}</p><p class="note">${shop(S.cur)}</p>${H?`<button id="b-next" class="main">${S.nr>=S.cfg.songs?'Zum Endstand':'Nächster Song'}</button>`:''}`
    :!S.url?`<div class="disc">${disc(false)}</div><p class="big">Song wird geladen</p>`
    :`<div class="disc">${disc(S.phase==='play',true)}<span id="sec">${secs()}</span></div><p class="big">${S.phase==='load'?'Gleich geht’s los':'Welcher Song ist das?'}</p>${need}${err}<p class="note">Hörprobe von Deezer</p>`);
  put('ppl',[...S.pl].sort((a,b)=>b.pts-a.pts).map(p=>`<div class="pp ${p.on&&!p.left?'':'out'} ${p.ti&&p.ar?'all':''}">${face(p.f)}<b>${e(p.name)}</b><em aria-label="${p.pts} Punkte">${p.pts}</em><span class="pill">${!p.on?'offline':p.left?'pausiert':`<span class="${p.ti?'y':''}">Titel</span><span class="${p.ar?'y':''}">Interpret</span>`}</span></div>`).join(''));
  const lg=$('log'),down=lg.scrollHeight-lg.scrollTop-lg.clientHeight<60;
  if(put('log',S.log.map(l=>l.s?`<p class="sys">${e(l.s)}</p>`:l.y?`<p class="y">${e(l.w)} ${e(l.y)}</p>`:l.n?`<p class="near">${e(l.w)} ist nah dran</p>`:`<p><b>${e(l.w)}:</b> ${e(l.x)}</p>`).join(''))&&down)lg.scrollTop=lg.scrollHeight;
  put('hint',S.phase!=='play'?'':m.ti&&m.ar?'Du hast beides!':m.ti?'Titel stimmt. Wer singt?':m.ar?'Interpret stimmt. Wie heißt der Song?':'Zusammen oder einzeln schreiben, du hast beliebig viele Versuche.');
  tick();
}
function final(){
  const r=[...S.pl].sort((a,b)=>b.pts-a.pts),pl=r.map(p=>1+r.filter(q=>q.pts>p.pts).length),top=[1,0,2].filter(i=>r[i]),w=r.filter(p=>p.pts===r[0].pts),pt=x=>x===1?'1 Punkt':x+' Punkte';
  return `<div class="wrap"><div class="bar"><h1>${r.length<2?pt(r[0].pts):w.length===r.length?'Unentschieden':e(w.map(p=>p.name).join(' und '))+(w.length>1?' gewinnen':' gewinnt')}</h1>${H?'<button id="b-again" class="main">Neue Runde</button>':'<p class="bad">Der Admin kann eine neue Runde starten.</p>'}<button id="b-exit">Verlassen</button></div>
  ${S.err?`<p class="bad">${e(S.err)}</p>`:''}<ol class="rank">${top.map(i=>`<li>${face(r[i].f)}<br>${e(r[i].name)}<div style="height:${[190,140,115][pl[i]-1]}px">${pl[i]}.<small>${pt(r[i].pts)}</small></div></li>`).join('')}</ol>
  ${r.length>3?`<ul class="who">${r.slice(3).map((p,i)=>`<li>${pl[i+3]}. ${face(p.f)}<span>${e(p.name)}</span><span>${pt(p.pts)}</span></li>`).join('')}</ul>`:''}
  <section class="hist"><h2>Diese Songs liefen</h2><ul class="who">${S.hist.map(x=>`<li>${x.art?`<img src="${e(x.art)}" alt="">`:''}<span>${e(x.t)} – ${e(x.a)}</span><span class="note">${shop(x)}</span></li>`).join('')}</ul></section></div>`;
}
function draw(){
  sync();
  app.style.height=role||setup?'':'100%';
  if(!setup&&running()&&!inLobby())return game();
  const f=document.activeElement,id=f?.id,keep=['name','code','myname'].map(i=>[i,$(i)?.value]).filter(x=>x[1]!=null),ss=f?.selectionStart;
  const h=setup?create():!role?home():!S?`<div class="wrap"><div class="bar"><h1>Raum ${e(code)}</h1><button id="b-quit">Abbrechen</button></div><p>${msg?'':'Verbinde …'}</p><p class="bad" role="alert">${e(msg)}</p>${msg&&store.get('save')?.role==='host'&&store.get('save').code===code?'<p style="margin-top:14px"><button id="b-re" class="main">Als Admin weitermachen</button></p>':''}</div>`:S.phase==='end'&&!inLobby()?final():lobby();
  if(app._h===h&&!$('stage'))return;app._h=h;app.innerHTML=h;
  for(const[i,v]of keep){const x=$(i);if(x)x.value=v}
  if(id&&$(id)&&$(id)!==document.activeElement){$(id).focus({preventScroll:true});if(ss!=null)try{$(id).setSelectionRange(ss,ss)}catch{}}
}
const pick=()=>{setup={cfg:{...H.cfg}};draw();scrollTo(0,0)};
const nameOk=()=>{const v=clip($('name').value,16);if(!v){msg='Gib zuerst deinen Namen ein.';draw();$('name').focus();return}store.set('name',v);msg='';return v};
app.addEventListener('click',ev=>{
  const b=ev.target.closest('button');if(!b)return;const i=b.id,d=b.dataset;
  if(i==='b-new'){if(nameOk()){newRoom(loadCfg());scrollTo(0,0)}}
  else if(i==='b-re'){net?.close();net=null;resume()}
  else if(i==='b-back'){setup=null;draw()}
  else if(i==='b-make'){H.cfg=setup.cfg;setup=null;store.set('cfg',H.cfg);startMatch();scrollTo(0,0)}
  else if(d.tile!=null){const c=setup.cfg,t=d.tile;c.cats=!t?[]:c.cats.includes(t)?c.cats.filter(x=>x!==t):[...c.cats,t];draw()}
  else if(d.set){setup.cfg[d.set]=+d.v;draw()}
  else if(i==='b-exit'){
    if(running()&&H&&S.pl.filter(p=>p.on).length>1&&Date.now()-sure>4000){sure=Date.now();b.textContent='Spiel für alle beenden?';setTimeout(()=>{if(b.isConnected)b.textContent='Verlassen'},4000);return}
    sure=0;if(H)toLobby();else{weg=code+S.rd;net?.send({t:'raus',id:me});draw()}scrollTo(0,0)}
  else if(i==='b-rein'){weg='';net?.send({t:'rein',id:me});draw()}
  else if(i==='b-quit'){if(H&&S?.pl.filter(p=>p.on).length>1&&Date.now()-sure>4000){sure=Date.now();b.textContent='Für alle schließen?';return}sure=0;quit();draw()}
  else if(i==='b-copy'){const u=location.origin+location.pathname+'#'+S.code,s=t=>{const c=$('copied');if(c)c.textContent=t};navigator.clipboard?.writeText(u).then(()=>s('Link kopiert'),()=>s(u))??s(u)}
  else if(i==='b-start')pick()
  else if(i==='b-next'){if(H.phase==='reveal')nextSong()}
  else if(i==='b-again'){toLobby();pick()}
  else if(i==='b-own'){$('o-e').textContent='';$('dlg').showModal()}
  else if(d.del){own=own.filter(c=>c.id!==d.del);store.set('own',own);for(const c of [setup.cfg,H.cfg])c.cats=c.cats.filter(x=>x!==d.del);draw()}
});
app.addEventListener('input',ev=>{if(ev.target.id==='vol'){au.volume=+ev.target.value;store.set('vol',+ev.target.value)}});
app.addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target.id;
  if(f==='f-say'){const v=clip($('say').value,80);if(!v)return;$('say').value='';if(H)say(me,v);else net?.send({t:'say',id:me,x:v})}
  else if(f==='f-name'){const v=clip($('myname').value,16);if(!v)return;store.set('name',v);$('myname').blur();if(H){if(rename(P(me),v))push()}else hello()}
  else if(nameOk())betritt($('code').value)});
$('o-x').onclick=()=>$('dlg').close();
$('own').onsubmit=ev=>{ev.preventDefault();const rows=[],bad=[];
  for(const l of $('o-l').value.replace(/\|/g,'/').split('\n')){if(!l.trim())continue;const m=l.match(/^(.+?)\s*(?:;|\t| [–-] )\s*(.+)$/);if(!m||!flat(m[1])||!flat(m[2]))bad.push(l.trim());else rows.push(clip(m[1],80)+'|'+clip(m[2],60))}
  const err=bad.length?`Diese Zeile passt nicht zum Format „Titel; Interpret“: ${bad[0]}`:new Set(rows).size<5?'Es braucht mindestens 5 verschiedene Songs.':'';
  $('o-e').textContent=err;if(err)return;
  const c={id:'own'+rid(6),t:clip($('o-t').value,40),d:[...new Set(rows)].join('\n')};own.push(c);store.set('own',own);setup.cfg.cats=[...setup.cfg.cats,c.id];$('own').reset();$('dlg').close();draw()};
addEventListener('hashchange',()=>{const c=location.hash.slice(1);if(c.toUpperCase()===code&&role)return;if(role==='guest'){quit();if(c)setHash(c)}if(!role)boot()});
boot();
