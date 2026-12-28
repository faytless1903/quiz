// Gemeinsames Grundgerüst der zentralen Lobby und der Quizspiele: Räume, Einladungslink, Echtzeit, Zeit und Punkte.
// Braucht vorher huelle.js. Q ist die Verbindung eines Spiels zur Lobby, in der Lobby selbst ist Q leer.
// Das Spiel läuft im Browser des Admins (H). Alle anderen bekommen nur die öffentliche Sicht (S).
// Echtzeit-Verbindung: nur flüchtige Nachrichten (Supabase Broadcast), keine Tabelle, nichts wird gespeichert.
const SUPABASE_WS='wss://qyqiijnfuakxqhtilivk.supabase.co/realtime/v1/websocket';
const SUPABASE_KEY='sb_publishable_7b2rN3dIpoQl95c8Ei0UWw_MQ1vzLWU';

const e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),
 clip=(s,n)=>String(s??'').replace(/\s+/g,' ').trim().slice(0,n),
 rid=(n,a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789')=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>a[x%a.length]).join(''),
 mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
 zahl=(v,n=0)=>Number(v).toLocaleString('de-DE',{maximumFractionDigits:n}),
 $=i=>document.getElementById(i);

// Vergleich von Texten: Groß/klein, Artikel, Umlaute und Satzzeichen egal, kleine Tippfehler erlaubt
const glatt=s=>String(s??'').toLowerCase().replace(/ß/g,'ss').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 .replace(/[^a-z0-9]+/g,' ').trim().replace(/^(der|die|das|dem|den|des|ein|eine|einen|einem|einer|the|im|in|am|an|mit|auf|sein|seine|seinen|ihr|ihre) (?=.)/,'').replace(/ /g,'');
function abstand(a,b){
 let v=null,p=[...Array(b.length+1).keys()];
 for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(v&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],v[j-2]+1)}v=p;p=c}
 return p[b.length];
}
const passt=(t,liste)=>{const a=glatt(t);return !!a&&liste.some(l=>{const b=glatt(l);if(a===b)return true;if(/\d/.test(a+b))return false;const n=b.length;return abstand(a,b)<=(n<5?0:n<8?1:2)})};

const FC=['#ff8a5c','#ffd23f','#7be08a','#6fc3ff','#f59ad0','#c9b3ff','#ffffff','#5fd6c4','#e8c08a','#b7e04c'];
const face=f=>{const c=FC[f%10],m=['M14 27q7 7 14 0','M15 28h12','M14 26q7 10 14 0z','M16 29q5-5 10 0'][f%4],h=['<path d="M8 15Q21-4 34 15z"/>','<path d="M10 12l3-9 5 6 3-8 3 8 5-6 3 9z"/>','<path d="M6 14h30v-3H29V4H13v7H6z"/>','<circle cx="21" cy="5" r="3"/><path d="M20 6h2v7h-2z"/>'][(f+(f>>2))%4];
 return `<svg class="av" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="24" r="16" fill="${c}"/><g fill="#0c2459" stroke="#cfe0ff" stroke-width=".8">${h}</g><circle cx="15" cy="21" r="2.4" fill="#0c2459"/><circle cx="27" cy="21" r="2.4" fill="#0c2459"/><path d="${m}" fill="none" stroke="#0c2459" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`};

// Ändert nur, was sich geändert hat: Eingaben, Fokus und Klicks bleiben erhalten, auch wenn andere gleichzeitig spielen
function abgleich(alt,neu){
 const A=[...alt.childNodes],B=[...neu.childNodes];
 B.forEach((b,i)=>{const a=A[i];
  if(!a)return alt.append(b);
  if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName||(a.id||'')!==(b.id||''))return a.replaceWith(b);
  if(a.nodeType!==1){if(a.data!==b.data)a.data=b.data;return}
  const fest=a.hasAttribute('data-fest');
  for(const n of [...a.attributes])if(!b.hasAttribute(n.name)&&!(fest&&n.name==='style'))a.removeAttribute(n.name);
  for(const n of b.attributes)if(a.getAttribute(n.name)!==n.value)a.setAttribute(n.name,n.value);
  if(!fest)abgleich(a,b)});
 A.slice(B.length).forEach(a=>a.remove());
}

let H=null,S=null,role=null,net=null,linked=false,seen=0,dead=0,msg='',code='',setup=null,joinAt=0,lostAt=0,sure=0,weg='',n=0,offen=null,autoZ='',G=null,store=null,me='',neuTab=false;
const P=id=>H.pl.find(p=>p.id===id);
const aktiv=()=>H.pl.filter(p=>p.in&&p.on);
const ich=()=>S?.pl.find(p=>p.id===me);
const rest=()=>S?.left?Math.max(0,Math.ceil((dead-Date.now())/1000)):0;

// Lebenszeichen: Jede Nachricht zählt bei Supabase einmal fürs Senden und einmal je Empfänger, deshalb nur so oft wie nötig.
// Läuft gerade ein Spiel, meldet sich die Lobby dahinter noch seltener. Wer länger als FERN nichts von sich hören lässt, gilt als offline
// (über 60 s, weil Browser Tabs im Hintergrund nur einmal pro Minute arbeiten lassen).
let gesendet=0,warRuhe=false;
const ruhe=()=>IST_LOBBY&&!!S?.spiel,TAKT=()=>ruhe()?60000:20000,FERN=()=>ruhe()?200000:70000;

/* ---------- Verbindung ---------- */
function connect(room,on){
 let ws,ref=0,beat,wait=600,stop=false,ok=false;const topic='realtime:quiz-'+G.key+'-'+room;
 const raw=(t,ev,payload)=>ws.send(JSON.stringify({topic:t,event:ev,payload,ref:String(++ref),join_ref:'1'}));
 const open=()=>{
  if(stop)return;
  const w=ws=new WebSocket((window.HOL_WS||SUPABASE_WS)+'?apikey='+encodeURIComponent(SUPABASE_KEY)+'&vsn=1.0.0');let over=false,guard;
  const lost=()=>{if(over)return;over=true;clearInterval(beat);clearTimeout(guard);ok=false;w.onmessage=null;try{w.close()}catch{}if(stop)return;on.link(false);setTimeout(open,wait);wait=Math.min(wait*1.8,8000)};
  const watch=()=>{clearTimeout(guard);guard=setTimeout(lost,10000)};watch();
  w.onopen=()=>{ref=0;raw(topic,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{key:''},postgres_changes:[],private:false}});beat=setInterval(()=>{if(w.readyState!==1)return lost();raw('phoenix','heartbeat',{});watch()},25000)};
  w.onmessage=m=>{if(stop)return;let d;try{d=JSON.parse(m.data)}catch{return}
   if(ok)clearTimeout(guard);if(d.topic!==topic)return;
   if(d.event==='phx_reply'&&!ok&&d.payload?.status==='ok'){ok=true;clearTimeout(guard);wait=600;on.link(true)}
   else if(d.event==='phx_error'||d.event==='phx_close'||(d.event==='phx_reply'&&!ok))lost();
   else if(d.event==='broadcast'&&d.payload?.payload)on.msg(d.payload.payload)};
  w.onclose=lost;
 };
 const api={send(p){if(['hi','bye','raus','da'].includes(p.t))p.um=Date.now();if(ok&&ws.readyState===1)raw(topic,'broadcast',{type:'broadcast',event:'m',payload:p})},
  close(){stop=true;clearInterval(beat);setTimeout(()=>{try{ws.close()}catch{}},250)}};
 open();return api;
}

/* ---------- Spielleitung (nur beim Admin) ---------- */
const free=(name,id)=>{let n=name,i=2;while(H.pl.some(p=>p.id!==id&&p.name===n))n=name.slice(0,13)+' '+i++;return n};
function rename(p,name){name=clip(name,16);if(!name||name===p.raw)return false;p.raw=name;p.name=free(name,p.id);return true}
function addPlayer(id,name){name=clip(name,16)||'Gast';H.pl.push({id,raw:name,name:free(name,id),pts:0,plus:0,in:false,on:true,weg:false,n:0,at:Date.now(),f:figur(id,H.pl)})}
function loadCfg(){const o=store.get('cfg')||{},c={};for(const f of G.opts)c[f.k]=f.a.some(x=>x[0]===o[f.k])?o[f.k]:f.d;c.cat=G.cats?.some(x=>x.id===o.cat)?o.cat:'*';return c}
function newRoom(name,cfg){role='host';code=Q?Q.code:rid(5);H={code,lauf:Q?.lauf,phase:'lobby',cfg,pl:[],rd:0,z:0,g:null,end:0};addPlayer(me,name);if(Q&&G.bot)for(const b of Q.bots(G.max||10)){addPlayer(b.id,b.name);H.pl.at(-1).bot=true}setHash(code);claim();link();push()}
// Neue Frage: Wer inzwischen dazugekommen ist, spielt ab jetzt mit
function rein(){H.z0=H.z+1;for(const p of H.pl){p.in=p.on&&!p.weg;if(p.in)p.frage=H.z0;p.plus=0;p.hint=''}}
// Neue Phase mit Bedenkzeit in Sekunden (0 = ohne Limit). z zählt hoch, damit verspätete Eingaben nicht zählen.
function phase(ph,sek){H.g.ph=ph;H.z++;H.sek=sek;H.end=sek?Date.now()+sek*1000:0;H.pl.forEach(p=>p.hint='')}
function punkte(p,x){if(p){p.pts+=x;p.plus+=x}}
// Bots kommen in der Lobby dazu und spielen in jedem Spiel mit, das G.bot hat. Sie laufen beim Admin und gelten als immer verbunden.
const BOTS=['Emma','Paul','Mia','Ben','Lea','Finn','Ida','Leo','Nora'];
function neuerBot(){const n=BOTS.find(b=>!H.pl.some(p=>p.raw==='Bot '+b));if(!n||H.pl.length>=10)return;addPlayer('bot-'+rid(8),'Bot '+n);H.pl.at(-1).bot=true;push()}
// Bedenkzeit: erst nach min bis max Sekunden ist der Bot mit dieser Sache dran (was unterscheidet mehrere in einer Phase)
function botDran(p,min,max,was=''){const m=(H.merk??={})[p.id]??={},k=H.z+was;if(m.k!==k){m.k=k;m.ab=Date.now()+(min+Math.random()*(max-min))*1000}return Date.now()>=m.ab}
const botTut=(p,a)=>{G.act(p,a);G.weiter();push()};
const botsDa=()=>H.pl.filter(p=>p.bot&&p.in);
function startMatch(){if(H.pl.filter(p=>p.on).length>(G.max||10)){setup={cfg:{...H.cfg}};return draw()}H.pl=H.pl.filter(p=>p.on);H.pl.forEach(p=>{p.pts=0;p.weg=false});H.rd++;H.phase='play';H.g=null;G.neu();push()}
function schluss(){H.phase='end';H.g=null;H.end=0;H.z++}
function toLobby(){H.phase='lobby';H.g=null;H.end=0;H.z++;push()}
// Noch nie gespielte Inhalte zuerst, danach die, die am längsten her sind. Gilt auch über neue Lobbys hinweg.
function ziehe(liste,id,anz){
 const was=store.get('seen')||{},nr=Math.max(0,...Object.values(was))+1,l=mix(liste).sort((a,b)=>(was[id(a)]||0)-(was[id(b)]||0)).slice(0,anz);
 for(const x of l)was[id(x)]=nr;store.set('seen',was);return mix(l);
}
function pub(){return{code:H.code,adm:me,phase:H.phase,cfg:H.cfg,rd:H.rd,z:H.z,cat:G.cats?(G.cats.find(c=>c.id===H.cfg.cat)?.t||'Zufall aus allen'):'',
 pl:H.pl.map(({id,name,pts,plus,on,f,in:i,weg,n,hint,ok,bot})=>({id,...(bot?{bot}:{}),name,pts,plus,on,f,in:i,weg,n,hint,ok:H.g?!!G.fertig(id):false})),
 g:H.g?G.sicht():null,...G.mehr?.(),left:H.phase==='play'&&H.end?Math.max(1,H.end-Date.now()):0}}
function push(){if(H.phase==='end')siegMelden(H,H.pl.filter(p=>p.in||p.pts),p=>p.pts);if(LOKAL)lokalStand();S=pub();dead=Date.now()+S.left;gesendet=Date.now();net?.send({t:'state',s:S});store.set(LOKAL?'save-lokal':'save',{role,code,me,H,at:Date.now()});draw()}
function handle(id,a,z,nr){
 const p=P(id);if(!p||!a)return;if(nr<=p.n)return;p.n=nr;p.at=Date.now();
 if(H.phase==='play'&&p.in&&z===H.z){G.act(p,a);G.weiter()}
 push();
}
function hostMsg(m){
  // Kommt eine ältere Nachricht verspätet an, etwa ein Abschied nach der Rückkehr, zählt sie nicht mehr
  if(m.um){const p=P(m.id);if(p){if(m.um<p.um&&p.um-m.um<60000)return;p.um=m.um}}
 if(m.t==='hi'&&m.id){let p=P(m.id);
  if(!p){if(H.pl.length>=10&&H.phase==='lobby'){const b=H.pl.findLastIndex(x=>x.bot);if(b>0)H.pl.splice(b,1)} // Leute gehen vor Bots
   if(H.pl.length>=10)return net?.send({t:'voll',id:m.id});addPlayer(String(m.id).slice(0,20),m.name);push();return}
  p.at=Date.now();p.left=false;const ren=rename(p,m.name);if(!p.on||ren){p.on=true;push()}else if(m.need)net?.send({t:'state',s:pub()});
  if(m.a&&m.a.nr>p.n)handle(m.id,m.a.a,m.a.z,m.a.nr);
 }else if(m.t==='act')handle(m.id,m.a,m.z,m.nr);
 else if(m.t==='raus'){const p=P(m.id);if(p&&p.id!==me){p.weg=true;p.in=false;p.at=Date.now();if(H.phase==='play')G.weiter();push()}}
 else if(m.t==='da'){const p=P(m.id);if(p?.weg){p.weg=false;p.at=Date.now();if(H.g&&p.frage===H.z0)p.in=true;push()}}
 else if(m.t==='bye'){const p=P(m.id);if(!p||p.id===me)return;if(m.zu){p.at=Math.min(p.at,Date.now()-FERN()+8000);return}p.at=0;p.left=true;leaveCheck()}
}
function leaveCheck(){
 if(LOKAL)return;
 let ch=false;const now=Date.now();
 if(warRuhe!==ruhe()){warRuhe=ruhe();for(const p of H.pl)if(p.on)p.at=now}
 for(const p of H.pl)if(p.id!==me&&!p.bot&&p.on&&now-p.at>FERN()){p.on=false;ch=true}
 if(H.phase==='lobby'){const l=H.pl.length;H.pl=H.pl.filter(p=>p.on||(p.at&&now-p.at<FERN()+60000));ch=ch||l!==H.pl.length}
 if(ch&&H.phase==='play')G.weiter();
 if(ch)push();
}

/* ---------- Mitspielen ---------- */
function link(){
 net?.close();net=null;linked=false;lostAt=Date.now();
 net=connect(code,{link(v){if(!v&&linked)lostAt=Date.now();linked=v;if(v)role==='host'?net.send({t:'state',s:pub()}):hello(true);draw()},
  msg(m){if(!m||typeof m!=='object')return;if(m.t==='mal')return G.extra?.(m);if(role==='host')return hostMsg(m);
   if(m.t==='state'&&Array.isArray(m.s?.pl)){
    m.s.pl.forEach(p=>{p.pts=+p.pts||0;p.plus=+p.plus||0;p.f=(p.f|0)%10});
    if(m.s.pl.length>=10&&!m.s.pl.some(p=>p.id===me)){S=null;joinAt=Date.now();msg='Die Lobby ist voll. Es können höchstens 10 Leute mitspielen.';hello();return draw()}
    S=m.s;seen=Date.now();dead=seen+(S.left||0);msg='';
    const i=ich();if(!i)hello();else{if(i.weg&&!fort)net?.send({t:'da',id:me});if(offen&&(offen.nr<=i.n||offen.z!==S.z))offen=null;const o=store.get('save');if(!(o?.role==='host'&&o.code===code))store.set('save',{role,code,me,at:Date.now()})}
    draw()}
   else if(m.t==='voll'&&m.id===me&&!ich()){msg='Die Lobby ist voll. Es können höchstens 10 Leute mitspielen.';draw()}
   else if(m.t==='end'){quit(true);msg='Der Admin hat die Lobby geschlossen.';draw()}}});
}
const tab=rid(8);let bc=null;
const claim=()=>bc?.postMessage({code,tab});
const hello=neu=>{gesendet=Date.now();net?.send({t:'hi',id:me,name:store.get('name')||'Gast',need:!S||!!neu,a:offen})}; // neu: aktuellen Stand anfordern
const setHash=c=>{if(!Q)try{history.replaceState(null,'','#'+c)}catch{}};
const clearHash=()=>{if(!Q)try{history.replaceState(null,'',location.pathname+location.search)}catch{}};
// Eingabe senden. Geht sie unterwegs verloren, wird sie mit dem nächsten Lebenszeichen wiederholt.
function sende(a){if(LOKAL&&!P(me)){if(H.phase==='play'){G.act({id:me,in:true,name:''},a);G.weiter()}return push()}const nr=Date.now();if(H)return handle(me,a,H.z,Math.max(nr,(P(me)?.n||0)+1));offen={a,z:S.z,nr};net?.send({t:'act',id:me,a,z:S.z,nr});draw()}
function resume(){const s=store.get('save');me=s.me;store.set('id',me,sessionStorage);if(s.role==='guest')return join(s.code);role='host';H=s.H;code=s.code;H.pl.forEach(p=>p.at=Date.now());if(H.end)H.end=Math.max(H.end,Date.now()+15000);setHash(code);claim();link();push()}
function join(c){code=clip(c,8).toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==5){msg='Der Code hat 5 Zeichen.';return draw()}
 role='guest';S=H=setup=offen=null;seen=0;joinAt=Date.now();msg='';setHash(code);link();draw()}
// Raum betreten, per Link oder Code. War man dort schon Admin oder Mitspieler, geht es an derselben Stelle weiter.
function betritt(c){
  c=clip(c,8).toUpperCase().replace(/[^A-Z0-9]/g,'');const s=store.get('save');
  if(s?.me&&s.code===c&&c){
    if(s.role==='host')return s.me===me?resume():offenAnderswo(c).then(ja=>ja?join(c):resume());
    if(neuTab&&s.role==='guest'){me=s.me;store.set('id',me,sessionStorage)}}
  join(c);
}
// Läuft diese Lobby gerade in einem anderen Tab dieses Browsers?
const offenAnderswo=c=>new Promise(ok=>{if(!bc)return ok(true);const f=ev=>{if(ev.data?.hier===c)fertig(true)},fertig=x=>{clearTimeout(t);bc.removeEventListener('message',f);ok(x)},t=setTimeout(fertig,500,false);bc.addEventListener('message',f);bc.postMessage({frage:c})});
// Ein Spiel übernimmt Raum, Kennung und Namen aus der Lobby. Lädt der Admin neu, geht seine laufende Partie weiter.
function einsteigen(){const s=store.get('save');me=Q.me;store.set('name',Q.name);
 if(!Q.host)return join(Q.code);
 s?.role==='host'&&s.me===me&&s.H?.lauf===Q.lauf?resume():newRoom(Q.name,loadCfg())}
function boot(){if(LOKAL)return lokalStart();if(Q)return einsteigen();const c=location.hash.slice(1).toUpperCase();/^[A-Z0-9]{5}$/.test(c)?betritt(c):draw()}
// Der Raum bleibt gemerkt, damit man nach dem Verlassen zurückkann
function merke(){const s=store.get('save');if(role==='host'&&code)store.set('save',{role,code,me,at:Date.now(),H:{...H,pl:H.pl.filter(p=>p.id===me)}});else if(role==='guest'&&S&&!(s?.role==='host'&&s.code===code))store.set('save',{role,code,me,at:Date.now()});else if(role==='local')store.set('save',null)}
function quit(silent){merke();if(!silent)net?.send(role==='host'?{t:'end'}:{t:'bye',id:me});net?.close();net=role=H=S=setup=offen=null;msg=weg='';clearHash()}

/* ---------- Darstellung ---------- */
const chipZeit=()=>S.left?`<span class="chip" id="time">${rest()} s</span>`:'';
const kopf=(titel,chips='')=>`<div class="bar">${zurueck()}<h1 class="q">${titel}</h1>${chips}${chipZeit()}</div>`;
// Spielerleiste. text(p) liefert [Text, erledigt]
const leiste=text=>`<div class="ppl" style="--c:${S.pl.length>6?5:S.pl.length}">${S.pl.map(p=>{const[t,ok]=!p.on?['offline']:p.weg?['pausiert']:!p.in?['ab der nächsten Frage dabei']:text(p);return `<div class="pp ${p.id===me?'ich':''} ${p.on&&p.in?'':'weg'}">${face(p.f)}<b>${e(p.name)}${p.id===me&&!LOKAL?' (du)':''}</b><em>${zahl(p.pts)}</em><small class="${ok?'ok':''}">${e(t)}</small></div>`}).join('')}</div>`;
// Unterste Zeile: nur der Admin kann weiterschalten
const fuss=(knopf,text='')=>`<div class="fuss"><span class="sub">${text}</span>${role==='host'?`<button id="b-weiter" class="${S.g?.ph==='aufl'?'main':''}">${LOKAL&&lok.reihum?'Überspringen':knopf}</button>`:S.g?.ph==='aufl'?'<span class="bad">Der Admin macht weiter.</span>':''}</div>`;
const weiterText=()=>S.g.n>=S.g.total?'Zum Endstand':'Weiter';
// Einstellungen vor jedem Spiel, nur beim Admin
function create(){const c=setup.cfg,da=S.pl.filter(p=>p.on).length,tile=(id,k,t)=>`<button class="tile" data-cat="${id}" aria-pressed="${c.cat===id}">${k?`<svg viewBox="0 0 48 48" aria-hidden="true">${k}</svg>`:''}<span>${e(t)}</span></button>`;
 return `<div class="wrap"><div class="bar">${zurueck()}<h1 class="q">${e(G.titel)}</h1></div><div class="create"><section>
 ${G.cats?`<h2>Kategorie</h2><p class="note">Wähle eine Kategorie oder lass den Zufall entscheiden.</p><div class="tiles">${tile('*','<path d="M5 14h8l20 22h10M37 30l6 6-6 6M5 36h8l5-6M28 19l5-5h10M37 8l6 6-6 6"/>','Zufall aus allen')}${G.cats.map(x=>tile(x.id,x.icon,x.t)).join('')}</div>`:regelliste()}</section>
 <aside>${G.opts.map(f=>`<h2>${f.t}</h2><div class="seg" role="group" aria-label="${f.t}">${f.a.map(([v,t])=>`<button data-opt="${f.k}" data-v="${v}" aria-pressed="${c[f.k]===v}">${t}</button>`).join('')}</div>`).join('')}
 <button id="b-make" class="main" style="margin-top:12px" ${da<G.min||da>(G.max||10)?'disabled':''}>Spiel starten</button>${da<G.min?`<p class="bad">${G.min-da===1?'Es fehlt noch mindestens ein Mitspieler.':`Es fehlen noch mindestens ${G.min-da} Mitspieler.`}${G.bot?' In der Lobby kannst du Bots hinzufügen.':''}</p>`:da>(G.max||10)?`<p class="bad">Hier können höchstens ${G.max} Leute mitspielen, ihr seid ${da}.</p>`:da<(G.gut||0)?`<p class="note">${e(G.wenig)}</p>`:`<p class="note">${da===1?'1 Spieler ist':da+' Spieler sind'} dabei.</p>`}</aside></div></div>`}
const regelliste=()=>`<ol class="regeln">${G.regeln.map(r=>`<li>${e(r)}</li>`).join('')}</ol>`;
const leute=()=>`<h2>${S.pl.length===1?'1 Spieler':S.pl.length+' Spieler'}</h2><ul class="who">${S.pl.map(p=>`<li>${face(p.f)}<span>${e(p.name)}${p.id===me?' (du)':''}${p.id===S.adm?', Admin':''}${p.on?'':' – offline'}</span></li>`).join('')}</ul>`;
function final(){const r=S.pl.filter(p=>p.in||p.pts).sort((a,b)=>b.pts-a.pts),pl=r.map(p=>1+r.filter(q=>q.pts>p.pts).length),top=[1,0,2].filter(i=>r[i]),w=r.filter(p=>p.pts===r[0].pts),pk=p=>G.pkt?G.pkt(p):p.pts===1?'1 Punkt':zahl(p.pts)+' Punkte';
 return `<div class="wrap"><div class="bar">${zurueck()}<h1 class="q">${r.length<2?(r[0]?pk(r[0]):'Spiel vorbei'):w.length===r.length?'Unentschieden':w.length>3?`${w.length} Spieler teilen sich den Sieg`:e(w.map(p=>p.name).join(' und '))+(w.length>1?' gewinnen':' gewinnt')}</h1></div>
 <ol class="rank">${top.map(i=>`<li>${face(r[i].f)}<br>${e(r[i].name)}<div style="height:${[190,140,115][Math.min(pl[i],3)-1]}px">${pl[i]}.<small>${pk(r[i])}</small></div></li>`).join('')}</ol>
 ${r.length>3?`<ul class="who">${r.slice(3).map((p,i)=>`<li>${pl[i+3]}. ${face(p.f)}${e(p.name)}<span style="margin-left:auto">${pk(p)}</span></li>`).join('')}</ul>`:''}
 <div class="row next">${role==='host'?'<button id="b-lobby" class="main">Neue Runde</button>':'<p class="bad">Der Admin kann eine neue Runde starten.</p>'}</div></div>`}
let letzte='';
function draw(){const app=$('app');
  if((Q||LOKAL)&&H?.phase==='lobby')setup??={cfg:{...H.cfg}};
 const v=!role?'h':!S?'w':!Q&&!LOKAL?'l':setup?'c':LOKAL&&S.phase==='play'&&lok.ueber?'u':S.phase==='lobby'?'l':S.phase==='end'?'e':'g';
 const html=v==='u'?lokalUebergabe():v==='c'?(LOKAL?(G.lokalSeite||lokalSeite)():create()):v==='h'?G.home?.()||'':v==='w'?`<div class="wrap"><div class="bar">${Q?zurueck():'<button id="b-quit">Abbrechen</button>'}<h1>${Q?e(G.titel):'Raum '+e(code)}</h1></div><p>${msg?'':'Verbinde …'}</p><p class="bad" role="alert">${e(msg)}</p></div>`
 :v==='l'?(Q?warteraum(e(G.titel),regelliste(),leute()):G.lobby()):v==='e'?final():`<div class="wrap spiel">${role==='guest'?`<p id="lag" class="bad" ${Date.now()-seen>FERN()?'':'hidden'}>Der Admin ist gerade nicht erreichbar. Es geht weiter, sobald er zurück ist.</p>`:''}${G.zeige()}</div>`;
 app.style.height=v==='h'?'100%':'';
 if(v!==letzte){letzte=v;app.innerHTML=html;scrollTo(0,0)}else{const t=document.createElement('template');t.innerHTML=html;abgleich(app,t.content)}
 if(v==='g')G.nach?.();G.immer?.();window.Klang?.schau(G.key,S,me,LOKAL);
}
const nameOk=()=>{const v=clip($('name').value,16);if(!v){msg='Gib zuerst deinen Namen ein.';draw();$('name').focus();return}store.set('name',v);msg='';return v};
function klick(ev){
 const b=ev.target.closest('button');if(!b||b.disabled)return;const i=b.id,d=b.dataset;if(LOKAL&&lokalKlick(b,d))return;
 if(i==='b-new'){if(nameOk())newRoom(store.get('name'),loadCfg())}
 else if(i==='b-re')resume();
 else if(i==='b-make'){H.cfg=setup.cfg;setup=null;store.set('cfg',H.cfg);startMatch()}
 else if(i==='b-bot'&&H)neuerBot();
 else if(d.botweg&&H){H.pl=H.pl.filter(p=>p.id!==d.botweg);push()}
 else if(d.cat){setup.cfg.cat=d.cat;draw()}
 else if(d.opt){setup.cfg[d.opt]=+d.v;draw()}
 else if(i==='b-copy'){const u=location.origin+location.pathname+'#'+S.code,say=t=>{const c=$('copied');if(c)c.textContent=t};navigator.clipboard?.writeText(u).then(()=>say('Link kopiert'),()=>say(u))??say(u)}
 else if(i==='b-lobby')toLobby();
 else if(i==='b-weiter'){if(H?.phase==='play'){if(LOKAL)lokalWeiter();else{G.zeit();push()}}}
 else if(i==='b-exit')zurKlick(b,{host:role==='host',frage:S?.phase==='play'&&S.pl.filter(p=>p.on&&!p.bot).length>1,raus:()=>net?.send({t:'raus',id:me}),ziel:LOKAL?lokalRaus:null});
 else if(i==='b-quit'){if(role==='host'&&S?.pl.filter(p=>p.on&&!p.bot).length>1&&Date.now()-sure>4000){sure=Date.now();b.textContent='Für alle schließen?';return}sure=0;quit();draw()}
 else G.klick?.(b,d);
}
function absenden(ev){ev.preventDefault();const f=ev.target.id;
 if(f==='f-name'){const v=clip($('myname').value,16);if(!v)return;store.set('name',v);$('myname').blur();if(H){if(rename(P(me),v))push()}else hello();G.benannt?.();draw()}
 else if(f==='f-join'){if(nameOk())betritt($('code').value)}
 else G.absenden?.(f)}
function takt(){n++;
 if(H){leaveCheck();if(H.phase==='play')G.bot?.();
  if(H.phase==='play'&&H.end&&Date.now()>H.end+900){if(LOKAL)lokalWeiter();else{G.zeit();push()}}
  else if(Date.now()-gesendet>=TAKT()-500){gesendet=Date.now();S=pub();net?.send({t:'state',s:S})}
 }else if(role==='guest'){
  const drin=!!ich();if(Date.now()-gesendet>=(offen?1000:drin?TAKT():Date.now()-joinAt>30000?10000:2000)-500)hello();
  if(!S&&Date.now()-joinAt>9000&&!msg){msg=linked?'Unter diesem Code antwortet niemand. Prüfe den Code. Der Admin muss das Spiel offen haben.':'Keine Verbindung. Prüfe dein Internet.';draw()}
  const q=$('lag');if(q)q.hidden=!(S&&Date.now()-seen>FERN())}
 $('off').hidden=!(net&&!linked&&Date.now()-lostAt>4000);
}
// Kurz vor Ablauf wird abgeschickt, was schon eingetippt ist
function uhr(){const t=$('time');if(t&&S?.left)t.textContent=rest()+' s';
 if(S?.phase==='play'&&S.left&&dead-Date.now()<700&&ich()?.in&&autoZ!==code+S.z+me){autoZ=code+S.z+me;G.auto?.()}}

function starte(spiel){
 G=spiel;const pre='quiz-'+G.key+'-';
 store={get(k,s){try{return JSON.parse((s||localStorage).getItem(pre+k))}catch{return null}},set(k,v,s){try{(s||localStorage).setItem(pre+k,JSON.stringify(v))}catch{}}};
 // Namen aus Higher or Lower übernehmen, damit man ihn nicht in jedem Spiel neu eintippt
 try{if(!store.get('name')){const v=JSON.parse(localStorage.getItem('hol-name'));if(v)store.set('name',v)}}catch{}
 me=store.get('id',sessionStorage);neuTab=!me;if(neuTab){me=rid(12);store.set('id',me,sessionStorage)}
 if(!IST_LOBBY&&!Q&&!LOKAL)return;
 document.title=G.titel;
 document.body.insertAdjacentHTML('afterbegin','<p id="off" role="status" hidden>Keine Verbindung zum Server. Ich verbinde neu …</p><main id="app"></main>');
 $('app').addEventListener('click',klick);$('app').addEventListener('submit',absenden);
 bc=!Q&&window.BroadcastChannel?new BroadcastChannel('quiz-'+G.key):null;
 if(bc)bc.onmessage=({data:m})=>{if(m?.frage){if(role==='host'&&m.frage===code)bc.postMessage({hier:code});return}if(role==='host'&&m?.code===code&&m.tab!==tab){net?.close();net=role=H=S=setup=null;msg='Du hast diese Lobby in einem anderen Tab geöffnet.';clearHash();draw()}};
 setInterval(takt,1000);setInterval(uhr,200);
 addEventListener('visibilitychange',()=>{if(!document.hidden&&role==='guest'&&Date.now()-seen>3000)hello(true)});
 addEventListener('pagehide',()=>{if(role==='guest')net?.send({t:'bye',id:me,zu:1})}); // Tab zu: nach 8 s offline, wer nur neu lädt, ist vorher zurück
 if(!Q)addEventListener('hashchange',()=>{const c=location.hash.slice(1);if(c.toUpperCase()===code&&role)return;if(role==='guest'){quit();if(c)setHash(c)}if(!role)boot()});
 boot();
}
