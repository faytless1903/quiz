// Gemeinsames Grundgerüst der zentralen Lobby und der Quizspiele: Räume, Einladungslink, Echtzeit, Zeit und Punkte.
// Braucht vorher huelle.js. Q ist die Verbindung eines Spiels zur Lobby, in der Lobby selbst ist Q leer.
// Das Spiel läuft im Browser des Admins (H). Alle anderen bekommen nur die öffentliche Sicht (S).
// Echtzeit-Verbindung: nur flüchtige Nachrichten (Supabase Broadcast), keine Tabelle, vom Spiel wird nichts gespeichert.
const SUPABASE_WS='wss://qyqiijnfuakxqhtilivk.supabase.co/realtime/v1/websocket';
const SUPABASE_KEY='sb_publishable_7b2rN3dIpoQl95c8Ei0UWw_MQ1vzLWU';

const e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),
 clip=(s,n)=>String(s??'').replace(/\s+/g,' ').trim().slice(0,n),
 rid=(n,a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789')=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>a[x%a.length]).join(''),
 mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
 zahl=(v,n=0)=>Number(v).toLocaleString('de-DE',{maximumFractionDigits:n}),
 $=i=>document.getElementById(i);

// Vergleich von Texten: Groß/klein, Artikel, Umlaute und Satzzeichen egal, kleine Tippfehler erlaubt
const glatt=s=>String(s??'').toLowerCase().replace(/ß/g,'ss').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').normalize('NFKD').replace(/[\u0300-\u036f]/g,'')
 .replace(/[^a-z0-9]+/g,' ').trim().replace(/^(der|die|das|dem|den|des|ein|eine|einen|einem|einer|the|im|in|am|an|mit|auf|sein|seine|seinen|ihr|ihre) (?=.)/,'').replace(/ /g,'');
function abstand(a,b){
 let v=null,p=[...Array(b.length+1).keys()];
 for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(v&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],v[j-2]+1)}v=p;p=c}
 return p[b.length];
}
// Verschiedene echte Wörter, die sich fast gleich schreiben. Das ist kein Tippfehler, sondern eine andere Antwort.
const ANDERS='irland island,fuchs luchs,biene birne,hammer hummer,hammer hummel,hummer hummel,baseball basketball,wasserball wasserfall,rotesmeer totesmeer,rotemeer totemeer,rotesmeer totemeer,rotemeer totesmeer,kalium kalzium,gambia sambia,neuer neuner,bratwurst blutwurst,badematte bademantel,krombacher kulmbacher,tortellini tortelloni,schreiner schneider,dunkelblau dunkelgrau,serbisch sorbisch,markus marius,martin marvin'.split(',').map(x=>x.split(' '));
const anders=(a,b)=>ANDERS.some(([x,y])=>a===x&&b===y||a===y&&b===x);
const passt=(t,liste)=>{const a=glatt(t);return !!a&&liste.some(l=>{const b=glatt(l);if(a===b)return true;if(/\d/.test(a+b)||anders(a,b))return false;const n=b.length;return abstand(a,b)<=(n<5?0:n<8?1:2)})};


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
function addPlayer(id,name,f){name=clip(name,16)||'Gast';H.pl.push({id,raw:name,name:free(name,id),pts:0,plus:0,in:false,on:true,weg:false,n:0,at:Date.now(),f:FIG.gut(f)>9?eigenFarbe(f,H.pl):figur(id,H.pl)})}
// Jeder in der Lobby hat eine eigene Spielerfarbe: die gewohnte, wenn sie frei ist, sonst die nächste freie
const eigenFarbe=(f,pl)=>pl.some(p=>FIG.nr(p.f)===FIG.nr(f))?FIG.mit(f,freieFarbe(pl)):f;
function loadCfg(){const o=store.get('cfg')||{},c={};for(const f of G.opts)c[f.k]=f.a.some(x=>x[0]===o[f.k])?o[f.k]:f.d;c.cat=G.cats?.some(x=>x.id===o.cat)?o.cat:'*';return c}
function newRoom(name,cfg){role='host';code=Q?Q.code:rid(5);H={code,lauf:Q?.lauf,phase:'lobby',cfg,pl:[],rd:0,z:0,g:null,end:0};addPlayer(me,name,IST_LOBBY?FIG.eigene():null);if(Q&&G.bot)for(const b of Q.bots(G.max||10)){addPlayer(b.id,b.name);H.pl.at(-1).bot=true}setHash(code);claim();link();push()}
// Neue Frage: Wer inzwischen dazugekommen ist, spielt ab jetzt mit
function rein(){H.z0=H.z+1;for(const p of H.pl){p.in=p.on&&!p.weg;if(p.in)p.frage=H.z0;p.plus=0;p.hint=''}}
// Neue Phase mit Bedenkzeit in Sekunden (0 = ohne Limit). z zählt hoch, damit verspätete Eingaben nicht zählen.
// H.ganz: Gesamtdauer für den Zeitbalken, falls eine Phase mit weniger Restzeit weitergeht
function phase(ph,sek){H.g.ph=ph;H.z++;H.sek=sek;H.ganz=0;H.end=sek?Date.now()+sek*1000:0;H.pl.forEach(p=>p.hint='')}
function punkte(p,x){if(p){p.pts+=x;p.plus+=x}}
// Bots kommen in der Lobby dazu und spielen in jedem Spiel mit, das G.bot hat. Sie laufen beim Admin und gelten als immer verbunden.
const BOTS=['Emma','Paul','Mia','Ben','Lea','Finn','Ida','Leo','Nora'];
function neuerBot(){const n=BOTS.find(b=>!H.pl.some(p=>p.raw==='Bot '+b));if(!n||H.pl.length>=10)return;addPlayer('bot-'+rid(8),'Bot '+n);H.pl.at(-1).bot=true;push()}
// Bedenkzeit: erst nach min bis max Sekunden ist der Bot mit dieser Sache dran (was unterscheidet mehrere in einer Phase)
function botDran(p,min,max,was=''){const m=(H.merk??={})[p.id]??={},k=H.z+was;if(m.k!==k){m.k=k;m.ab=Date.now()+(min+Math.random()*(max-min))*1000}return Date.now()>=m.ab}
const botTut=(p,a)=>{G.act(p,a);G.weiter();push()};
const botsDa=()=>H.pl.filter(p=>p.bot&&p.in);
function startMatch(){if(H.pl.filter(p=>p.on).length>(G.max||10)){setup={cfg:{...H.cfg}};return draw()}H.pl=H.pl.filter(p=>p.on);H.pl.forEach(p=>{p.pts=0;p.weg=!!p.afk});H.rd++;H.phase='play';H.g=null;H.sn=[];G.neu();push()}
function schluss(){delete H.halt;H.phase='end';H.g=null;H.end=0;H.z++}
function toLobby(){delete H.halt;H.phase='lobby';H.g=null;H.end=0;H.z++;push()}
// Was noch niemand aus der Runde kennt, kommt zuerst, danach das, was am längsten her ist. Gilt auch über neue Lobbys hinweg.
// gleich(x) nennt eine zweite Kennung, etwa die Antwort: Zwei Fragen mit derselben Antwort kommen nicht in einer Partie und auch sonst möglichst weit auseinander.
function ziehe(liste,id,anz,gleich=()=>null){
 const was=store.get('seen')||{},nr=Math.max(0,...Object.values(was))+1,da=H.pl.filter(p=>p.id!==me&&kennt[p.id]).map(p=>kennt[p.id]),
  zahlB=k=>{if(!da.length)return was[k]?1:0;const c=kurz(k);return(was[k]?1:0)+da.filter(s=>s.has(c)).length},
  l=mix(liste).map(x=>{const g=gleich(x);return{x,g,jetzt:g&&H.sn?.includes(g)?1:0,n:zahlB(id(x)),a:g&&zahlB(g)?1:0,w:was[id(x)]||0}}).sort((a,b)=>a.jetzt-b.jetzt||a.n-b.n||a.a-b.a||a.w-b.w).slice(0,anz),k=l.flatMap(o=>o.g?[id(o.x),o.g]:[id(o.x)]);
 for(const x of k)was[x]=nr;store.set('seen',was);(H.sn??=[]).push(...k);return mix(l.map(o=>o.x));
}
// Alle Mitspieler merken sich, was dran war: am Ende die ganze Partie, vorher schon das, was sie gesehen haben (G.gesehen), falls sie abgebrochen wird.
let snZ='',snNr=0,snDa=new Set();
function merkeGesehen(s){
 if(TV)return;const z=s.code+s.rd;let l=s.phase==='end'&&Array.isArray(s.sn)?s.sn.slice(0,400):s.phase==='play'&&s.g&&G.gesehen?.(s.g)||[];
 if(snZ!==z){if(!l.length)return;snZ=z;snDa=new Set();snNr=0}
 l=l.filter(x=>x&&typeof x==='string'&&x.length<300&&!snDa.has(x));if(!l.length)return;
 const was=store.get('seen')||{};snNr||=Math.max(0,...Object.values(was))+1;for(const x of l){was[x]=snNr;snDa.add(x)}store.set('seen',was);
}
// Einmal je Partie schickt jeder dem Admin, was er schon kennt, als kurze Prüfsummen mit drei Zeichen je Eintrag
const kennt={},ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';let keZ='';
function kurz(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);h^=h>>>15;return ABC[h&63]+ABC[h>>>6&63]+ABC[h>>>12&63]}
function sagKennt(s){const z=s.code+s.rd+s.phase+s.adm;if(TV||IST_LOBBY||s.phase!=='lobby'&&s.phase!=='end'||keZ===z)return;keZ=z;
 const l=Object.entries(store.get('seen')||{}).sort((a,b)=>b[1]-a[1]).slice(0,4000);if(l.length)net?.send({t:'kennt',id:me,k:l.map(x=>kurz(x[0])).join('')})}
// Phasen, die nur kurz etwas zeigen und dann von selbst weitergehen: dort läuft kein Zeitbalken
const KURZ=['laden','aufl','faufl','raus','plopp','sieger'];
function pub(){return{code:H.code,adm:me,phase:H.phase,cfg:H.cfg,rd:H.rd,z:H.z,cat:G.cats?(G.cats.find(c=>c.id===H.cfg.cat)?.t||'Zufall aus allen'):'',
 pl:H.pl.map(({id,name,pts,plus,on,f,in:i,weg,afk,n,hint,ok,bot})=>({id,...(bot?{bot}:{}),...(afk?{afk}:{}),name,pts,plus,on,f,in:i,weg,n,hint,ok:H.g?!!G.fertig(id)||!!window.Ki?.prueft(id):false,...(window.Ki?.prueft(id)?{pr:1}:{})})),
 g:H.g?G.sicht():null,...(H.phase==='end'&&H.sn?.length?{sn:H.sn}:{}),...G.mehr?.(),...(H.halt?{halt:H.halt.n}:{}),left:H.phase==='play'&&H.end?Math.max(1,H.end-(H.halt?.ab||Date.now())):0,sek:H.phase==='play'&&H.end&&H.g&&!KURZ.includes(H.g.ph)?H.ganz||H.sek:0}}
// Im Spiel reist eine Sicherung des ganzen Spielstands mit (b). Fällt der Admin aus, macht damit ein Mitspieler weiter, siehe erbe().
const funk=(s=pub())=>net?.send({t:'state',s:IST_LOBBY||LOKAL?s:{...s,b:Sicher.zu({H:{...H,merk:undefined},t:Date.now()},code)}});
function push(){if(H.phase==='end')siegMelden(H,H.pl.filter(p=>p.in||p.pts),p=>p.pts);if(LOKAL)lokalStand();S=pub();dead=Date.now()+S.left;gesendet=Date.now();funk(S);store.set(LOKAL?'save-lokal':'save',{role,code,me,H,at:Date.now()});draw()}
function handle(id,a,z,nr){
 const p=P(id);if(!p||!a)return;if(nr<=p.n||H.halt)return;p.n=nr;p.at=Date.now();
 // spaet(a): Eingaben, die auch noch zählen, wenn inzwischen die nächste Phase läuft
 if(H.phase==='play'&&p.in&&!window.Ki?.prueft(id)&&(z===H.z||G.spaet?.(a))){G.act(p,a);G.weiter()}
 push();
}
function hostMsg(m){
 if(m.t==='tv'){if(Date.now()-gesendet>700){gesendet=Date.now();funk()}return}   // Fernseher will den Stand
 if(IST_LOBBY&&m.t==='state')return streit(m.s);
  // Kommt eine ältere Nachricht verspätet an, etwa ein Abschied nach der Rückkehr, zählt sie nicht mehr
  if(m.um){const p=P(m.id);if(p){if(m.um<p.um&&p.um-m.um<60000)return;p.um=m.um}}
 if(m.t==='hi'&&m.id){let p=P(m.id);
  // Entfernt: Das nächste Lebenszeichen holt niemanden zurück, nur wer selbst wieder beitritt (m.j)
  if(!p&&H.kick?.includes(m.id)){if(!m.j)return net?.send({t:'kick',id:m.id});H.kick=H.kick.filter(x=>x!==m.id)}
  if(!p){if(H.pl.length>=10&&H.phase==='lobby'){const b=H.pl.findLastIndex(x=>x.bot);if(b>0)H.pl.splice(b,1)} // Leute gehen vor Bots
   if(H.pl.length>=10)return net?.send({t:'voll',id:m.id});addPlayer(String(m.id).slice(0,20),m.name,IST_LOBBY?m.f:null);push();return}
  p.at=Date.now();p.left=false;let ren=rename(p,m.name);if(IST_LOBBY&&FIG.gut(m.f)>9){const f=FIG.mit(m.f,FIG.nr(p.f));if(f!==p.f){p.f=f;ren=true}}if(IST_LOBBY&&G.hi(p,m))ren=true;if(!p.on||ren){if(!p.on)H.info='';p.on=true;push()}else if(m.need)funk();
  if(m.a&&m.a.nr>p.n)handle(m.id,m.a.a,m.a.z,m.a.nr);
 }else if(m.t==='act')handle(m.id,m.a,m.z,m.nr);
 else if(m.t==='raus'){const p=P(m.id);if(p&&p.id!==me){p.weg=true;p.in=false;p.at=Date.now();if(H.phase==='play'&&!H.halt)G.weiter();push()}}
 else if(m.t==='da')wiederDa(m.id);
 else if(m.t==='pause')pausiere(m.id);
 else if(m.t==='halt')halte(m.id,!!m.an)
 else if(m.t==='bye'){const p=P(m.id);if(!p||p.id===me)return;if(m.zu){p.at=Math.min(p.at,Date.now()-FERN()+8000);return}p.at=0;p.left=true;leaveCheck()}
}
function wiederDa(id){const p=P(id);if(p?.weg){p.weg=false;delete p.afk;p.at=Date.now();if(H.g&&p.frage===H.z0)p.in=true;push()}}
// Der Admin pausiert jemanden, der gerade nicht da ist. Anders als bei weg meldet sich dessen Gerät nicht von selbst zurück.
// Jeder kann sich auch selbst pausieren.
function pausiere(id){const p=P(id);if(!p||p.weg||H.halt||H.phase!=='play')return;p.weg=p.afk=true;p.in=false;G.weiter();push()}
// Pause für alle: Solange H.halt gesetzt ist, läuft keine Zeit, kein Bot und keine Eingabe. Danach rücken alle Uhrzeiten um die Dauer der Pause weiter.
function halte(id,an){const p=P(id);if(!p||H.phase!=='play'||!!H.halt===an)return;if(an)H.halt={n:p.name,ab:Date.now()};else{verschiebe(Date.now()-H.halt.ab);delete H.halt}push()}
function verschiebe(d){if(H.end)H.end+=d;if(H.warte)H.warte+=d;for(const k of G.zeiten||[])if(H.g?.[k])H.g[k]+=d}
// Der Admin entfernt jemanden aus der Lobby
function entferne(id){const p=P(id);if(!p||id===me)return;if(!p.bot){(H.kick??=[]).push(id);net?.send({t:'kick',id})}H.pl=H.pl.filter(x=>x!==p);push()}
function leaveCheck(){
 if(LOKAL||H.halt)return;
 let ch=false;const now=Date.now();
 if(warRuhe!==ruhe()){warRuhe=ruhe();for(const p of H.pl)if(p.on)p.at=now}
 for(const p of H.pl)if(p.id!==me&&!p.bot&&p.on&&now-p.at>FERN()){p.on=false;ch=true}
 if(H.phase==='lobby'){const l=H.pl.length;H.pl=H.pl.filter(p=>p.on||(p.at&&now-p.at<FERN()+60000));ch=ch||l!==H.pl.length}
 if(ch&&H.phase==='play')G.weiter();
 if(ch)push();
}

/* ---------- Admin-Wechsel im Spiel ---------- */
let sich='';                                       // letzte Sicherung vom Admin
function erbe(){
 const b=sich&&Sicher.auf(sich,code);if(!b?.H?.pl){return}
 const j=Date.now(),d=j-b.t,a=offen;role='host';setup=offen=null;msg='';H={...b.H,merk:{},code,lauf:Q.lauf};
 // Die Zeit stand still, solange niemand das Spiel geführt hat
 verschiebe(d);if(H.halt)H.halt.ab+=d;else if(H.end)H.end=Math.max(H.end,j+8000);
 for(const p of H.pl){p.at=j;delete p.um;if(p.id===S?.adm&&p.id!==me){p.on=false;p.at=0}}
 const i=P(me);if(i){i.on=true;if(i.weg){i.weg=false;delete i.afk;if(H.g&&i.frage===H.z0)i.in=true}}
 if(a&&i&&!H.halt&&a.nr>i.n&&H.phase==='play'&&i.in&&(a.z===H.z||G.spaet?.(a.a))){i.n=a.nr;G.act(i,a.a)}
 if(H.phase==='play'&&!H.halt)G.weiter();push();
}
function gebAb(){role='guest';H=setup=offen=null;seen=Date.now();store.set('save',{role,code,me,at:seen});hello(true);draw()}

/* ---------- Admin-Wechsel (nur Lobby) ---------- */
// amt zählt hoch, sobald jemand anderes Admin wird. Es gilt immer der Stand mit dem höheren amt, bei Gleichstand die kleinere Kennung.
// Läuft gerade ein Spiel, übernimmt am liebsten jemand, dessen Gerät eine Sicherung davon hat (LOBBY.bereit). Dann geht es dort weiter, sonst in der Lobby.
let tot=0,wach=Date.now(),puls=0,probe=0;          // tot: Der Admin hat seine Seite geschlossen, wach: ab da läuft dieser Tab ohne Pause
const zaehlt=(neu,alt)=>(+neu.amt||0)!==(+alt.amt||0)?(+neu.amt||0)>(+alt.amt||0):neu.adm<=alt.adm;
const erben=()=>S.pl.filter(p=>p.on&&!p.bot&&p.id!==S.adm);
function uebernimm(s,info,mitSpiel){
 const jetzt=Date.now();role='host';setup=offen=null;tot=0;msg='';
 H={code,phase:'lobby',cfg:s.cfg||{},pl:s.pl.map(p=>({id:p.id,raw:p.name,name:p.name,pts:0,plus:0,in:false,on:!!p.on,weg:false,n:0,at:jetzt,f:p.f,...(p.bot?{bot:true}:{})})),rd:+s.rd||0,z:(+s.z||0)+1,g:null,end:0,amt:(+s.amt||0)+1,info,infoAb:jetzt};
 G.erbe?.(s,mitSpiel);claim();push();
}
// Jemand anderes ist Admin geworden: als normaler Mitspieler weitermachen
function abgeben(s){role='guest';H=setup=offen=null;sure=tot=0;S=s;seen=dead=Date.now();store.set('save',{role,code,me,at:seen});hello();draw()}
function streit(s){if(!Array.isArray(s?.pl)||s.adm===me)return;if(zaehlt(s,{amt:H.amt,adm:me}))abgeben(s);else net?.send({t:'state',s:pub()})}
// Der Admin gibt freiwillig ab und bleibt als Mitspieler in der Lobby
function uebergib(id){
 const p=P(id);if(!p||!p.on||p.bot||id===me)return false;const s=pub();
 net?.send({t:'amt',id,s,info:`${p.name} ist jetzt Admin.`});
 return true;
}
// Fällt die Verbindung des Admins aus, übernimmt der Nächste in der Liste. Vorher wird nachgefragt, damit ein Aussetzer nicht reicht.
function zu(){quit(true);if(!TV)store.set('save',null);msg='Der Admin hat die Lobby verlassen, sie ist geschlossen. Erstell eine neue oder tritt einer anderen bei.';draw()}
function wache(){
 const j=Date.now();if(j-puls>4000||document.hidden||!linked)wach=j;puls=j;
 if(role!=='guest'||!S||!(ich()||TV&&tot)||j-wach<6000)return;
 const L=window.LOBBY,sp=S.spiel,hab=!!sp&&L.bereit,k=erben().findIndex(p=>p.id===me);
 const grenze=(tot?tot+15000:hab?Math.max(seen,L.gehoert)+60000:seen+(ruhe()?120000:90000))+(sp&&!hab?45000:0);
 if(j<grenze-12000)return;
 if(j-probe>3000){probe=j;hello(true)}
 if(tot&&(!sp||TV)&&j>=grenze)return zu();          // Seite geschlossen und nicht zurückgekommen: wie verlassen. Im Spiel übernimmt dagegen der Nächste.
 if(k>=0&&j>=grenze+k*6000){const alt=S.pl.find(p=>p.id===S.adm),i=ich().name;uebernimm({...S,pl:S.pl.map(p=>p.id===S.adm?{...p,on:false}:p)},`${alt?.name||'Der Admin'} ist nicht mehr da. ${i} ist jetzt Admin.`,hab)}
}

/* ---------- Mitspielen ---------- */
function link(){
 net?.close();net=null;linked=false;lostAt=Date.now();
 net=connect(code,{link(v){if(!v&&linked)lostAt=Date.now();linked=v;if(v)role==='host'?funk():hello(true);draw()},
  msg(m){if(!m||typeof m!=='object')return;if(m.t==='mal')return G.extra?.(m);if(m.t==='kennt'){if(role==='host'&&typeof m.k==='string'&&m.k.length<=12000)kennt[m.id]=new Set(m.k.match(/.{3}/g));return}if(role==='host')return hostMsg(m);
   if(m.t==='kick'){if(IST_LOBBY&&m.id===me&&!TV){quit(true);store.set('save',null);msg='Der Admin hat dich aus der Lobby entfernt.';document.querySelectorAll('dialog[open]').forEach(d=>d.close());draw()}return}
   if(m.t==='tot'){if(m.id===S?.adm)tot=Date.now();return}
   if(m.t==='amt'&&IST_LOBBY&&Array.isArray(m.s?.pl)){if(S&&m.s.adm!==S.adm)return;if(m.id===me)uebernimm(m.s,clip(m.info,120));return}
   if(m.t==='state'&&Array.isArray(m.s?.pl)){
    if(IST_LOBBY){if(m.s.adm===me||(S&&m.s.adm!==S.adm&&!zaehlt(m.s,S)))return;tot=0}
    if(Q){if(Q.adm&&m.s.adm!==Q.adm)return;if(typeof m.s.b==='string'&&!TV){sich=m.s.b;Q.hoert(true)}else Q.hoert();delete m.s.b}   // es zählt nur, wer laut Lobby Admin ist
    m.s.pl.forEach(p=>{p.pts=+p.pts||0;p.plus=+p.plus||0;p.f=FIG.gut(p.f)});
    if(!TV&&m.s.pl.length>=10&&!m.s.pl.some(p=>p.id===me)){S=null;joinAt=Date.now();msg='Die Lobby ist voll. Es können höchstens 10 Leute mitspielen.';hello();return draw()}
    S=m.s;merkeGesehen(S);sagKennt(S);seen=Date.now();dead=seen+(S.left||0);msg='';
    const i=ich();if(TV);else if(!i)hello();else{if(i.weg&&!i.afk&&!fort)net?.send({t:'da',id:me});if(offen&&(offen.nr<=i.n||offen.z!==S.z))offen=null;const o=store.get('save');if(!(o?.role==='host'&&o.code===code))store.set('save',{role,code,me,at:Date.now()})}
    draw()}
   else if(m.t==='voll'&&m.id===me&&!ich()){msg='Die Lobby ist voll. Es können höchstens 10 Leute mitspielen.';draw()}
   else if(m.t==='end')zu()}});
}
const tab=rid(8);let bc=null;
const claim=()=>bc?.postMessage({code,tab});
const hello=neu=>{gesendet=Date.now();if(TV)return net?.send({t:'tv'});net?.send({t:'hi',id:me,name:store.get('name')||'Gast',need:!S||!!neu,...(S?{}:{j:1}),a:offen,...(IST_LOBBY?{f:FIG.eigene(),...G.hallo()}:{})})}; // neu: aktuellen Stand anfordern
const setHash=c=>{if(!Q)try{history.replaceState(null,'','#'+c)}catch{}};
const clearHash=()=>{if(!Q)try{history.replaceState(null,'',location.pathname+location.search)}catch{}};
// Für „Frage melden“: Welche Frage gerade läuft und was das Spiel dazu sagt
const meldeK=()=>S.rd+'|'+(S.g.q??S.g.n);
window.meldeFrage=()=>{const x=S?.phase==='play'&&S.g&&G.melde?.();return x?{k:meldeK(),...x}:null};
// Eingabe senden. Geht sie unterwegs verloren, wird sie mit dem nächsten Lebenszeichen wiederholt.
function sende(a){if(TV||S?.halt)return;if(typeof a.t==='string'&&S?.g)window.Melden?.merke(meldeK(),a.t);if(LOKAL&&!P(me)){if(H.phase==='play'){G.act({id:me,in:true,name:''},a);G.weiter()}return push()}const nr=Date.now();if(H)return handle(me,a,H.z,Math.max(nr,(P(me)?.n||0)+1));offen={a,z:S.z,nr};net?.send({t:'act',id:me,a,z:S.z,nr});draw()}
function resume(){const s=store.get('save');me=s.me;store.set('id',me,sessionStorage);if(s.role==='guest')return join(s.code);role='host';H=s.H;code=s.code;H.pl.forEach(p=>p.at=Date.now());if(IST_LOBBY&&P(me))P(me).f=FIG.eigene();if(H.end)H.end=Math.max(H.end,Date.now()+15000);setHash(code);claim();link();push()}
function join(c){code=clip(c,8).toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==5){msg='Der Code hat 5 Zeichen.';return draw()}
 role='guest';S=H=setup=offen=null;seen=0;joinAt=Date.now();msg='';setHash(code);link();draw()}
// Raum betreten, per Link oder Code. War man dort schon Admin oder Mitspieler, geht es an derselben Stelle weiter.
function betritt(c){
  if(TV)return join(c);
  c=clip(c,8).toUpperCase().replace(/[^A-Z0-9]/g,'');const s=store.get('save');
  if(s?.me&&s.code===c&&c){
    if(s.role==='host')return s.me===me?resume():offenAnderswo(c).then(ja=>ja?join(c):resume());
    if(neuTab&&s.role==='guest'){me=s.me;store.set('id',me,sessionStorage)}}
  join(c);
}
// Läuft diese Lobby gerade in einem anderen Tab dieses Browsers?
const offenAnderswo=c=>new Promise(ok=>{if(!bc)return ok(true);const f=ev=>{if(ev.data?.hier===c)fertig(true)},fertig=x=>{clearTimeout(t);bc.removeEventListener('message',f);ok(x)},t=setTimeout(fertig,500,false);bc.addEventListener('message',f);bc.postMessage({frage:c})});
// Ein Spiel übernimmt Raum, Kennung und Namen aus der Lobby. Lädt der Admin neu, geht seine laufende Partie weiter.
function einsteigen(){const s=store.get('save');me=Q.me;if(!TV)store.set('name',Q.name);
 if(!Q.host)return join(Q.code);
 s?.role==='host'&&s.me===me&&s.H?.lauf===Q.lauf?resume():newRoom(Q.name,loadCfg())}
function boot(){if(LOKAL)return lokalStart();if(Q)return einsteigen();const c=location.hash.slice(1).toUpperCase();/^[A-Z0-9]{5}$/.test(c)?betritt(c):draw()}
// Der Raum bleibt gemerkt, damit man nach dem Verlassen zurückkann
function merke(){if(TV)return;const s=store.get('save');if(role==='host'&&code)store.set('save',{role,code,me,at:Date.now(),H:{...H,pl:H.pl.filter(p=>p.id===me)}});else if(role==='guest'&&S&&!(s?.role==='host'&&s.code===code))store.set('save',{role,code,me,at:Date.now()});else if(role==='local')store.set('save',null)}
// Verlässt der Admin die Lobby, ist sie für alle geschlossen und niemand kann in sie zurück
function quit(silent){merke();if(IST_LOBBY&&!silent&&role==='host')store.set('save',null);if(!silent)net?.send(role==='host'?{t:'end'}:{t:'bye',id:me});net?.close();net=role=H=S=setup=offen=null;msg=weg='';clearHash()}

/* ---------- Darstellung ---------- */
const chipZeit=()=>S.left?`<span class="chip" id="time">${rest()} s</span>`:'';
const kopf=(titel,chips='')=>`<div class="bar">${zurueck()}<h1 class="q">${titel}</h1>${chips}${chipZeit()}${ZEITBALKEN}</div>`;
// Spielerleiste. text(p) liefert [Text, erledigt]
const leiste=text=>`<div class="ppl" style="--c:${S.pl.length>6?5:S.pl.length}">${S.pl.map(p=>{const[t,ok]=!p.on?['offline']:p.weg?['pausiert']:!p.in?['ab der nächsten Frage dabei']:text(p);return `<div class="pp ${p.id===me?'ich':''} ${p.on&&p.in?'':'weg'}">${face(p.f)}<b>${e(p.name)}${p.id===me&&!LOKAL?' (du)':''}</b><em>${zahl(p.pts)}</em><small class="${ok?'ok':''}">${e(t)}</small></div>`}).join('')}</div>`;
// Unterste Zeile: nur der Admin kann weiterschalten
const fuss=(knopf,text='')=>`<div class="fuss"><span class="sub">${text}</span>${role==='host'?`<button id="b-weiter" class="${S.g?.ph==='aufl'?'main':''}">${LOKAL&&lok.reihum?'Überspringen':knopf}</button>`:S.g?.ph==='aufl'?'<span class="bad">Der Admin macht weiter.</span>':''}</div>`;
const weiterText=()=>S.g.n>=S.g.total?'Zum Endstand':'Weiter';
// Einstellungen vor jedem Spiel, nur beim Admin
const RND='<path d="M5 14h8l20 22h10M37 30l6 6-6 6M5 36h8l5-6M28 19l5-5h10M37 8l6 6-6 6"/>';
const katKacheln=()=>{const tile=(id,k,t)=>`<button class="tile" data-cat="${id}" aria-pressed="${setup.cfg.cat===id}">${k?`<svg viewBox="0 0 48 48" aria-hidden="true">${k}</svg>`:''}<span>${e(t)}</span></button>`;
 return G.cats?`<h2>Kategorie</h2><div class="tiles">${tile('*',RND,'Zufall aus allen')}${G.cats.map(x=>tile(x.id,x.icon,x.t)).join('')}</div>`:''};
const optListe=()=>G.opts.map(f=>[f.t,`<div class="seg ${f.a.length>4?'viele':''}" role="group" aria-label="${f.t}">${f.a.map(([v,t])=>`<button data-opt="${f.k}" data-v="${v}" aria-pressed="${setup.cfg[f.k]===v}">${t}</button>`).join('')}</div>`]);
const ORDNER=location.pathname.replace(/index\.html$/,'').split('/').filter(Boolean).pop();
function create(){const da=S.pl.filter(p=>p.on).length;
 return einstellungen({kopf:zurueck(),ordner:ORDNER,kat:katKacheln(),opts:optListe(),leute:S.pl.filter(p=>p.on).map(p=>`<span>${face(p.f)}${e(p.name)}</span>`).join(''),
  hinweis:da<G.min?`<p class="bad">${G.min-da===1?'Es fehlt noch mindestens ein Mitspieler.':`Es fehlen noch mindestens ${G.min-da} Mitspieler.`}${G.bot?' In der Lobby kannst du Bots hinzufügen.':''}</p>`:da>(G.max||10)?`<p class="bad">Hier können höchstens ${G.max} Leute mitspielen, ihr seid ${da}.</p>`:da<(G.gut||0)?`<p class="note">${e(G.wenig)}</p>`:'',
  start:`<button id="b-make" class="main" ${da<G.min||da>(G.max||10)?'disabled':''}>Spiel starten</button>`})}
const regelliste=()=>Anleitung.liste(undefined,true);
const leute=()=>`<h2>${S.pl.length===1?'1 Spieler':S.pl.length+' Spieler'}</h2><ul class="who">${S.pl.map(p=>`<li>${face(p.f)}<span>${e(p.name)}${p.id===me?' (du)':''}${p.id===S.adm?', Admin':''}${p.on?'':' – offline'}</span></li>`).join('')}</ul>`;
function final(){const r=S.pl.filter(p=>p.in||p.pts).sort((a,b)=>b.pts-a.pts),w=r.filter(p=>p.pts===r[0].pts),pk=p=>G.pkt?G.pkt(p):p.pts===1?'1 Punkt':zahl(p.pts)+' Punkte';
 return siegerehrung({kopf:zurueck(),titel:r.length<2?(r[0]?pk(r[0]):'Spiel vorbei'):w.length===r.length?'Unentschieden':w.length>3?`${w.length} Spieler teilen sich den Sieg`:e(w.map(p=>p.name).join(' und '))+(w.length>1?' gewinnen':' gewinnt'),
  liste:r.map(p=>({bild:face(p.f),name:e(p.name),platz:1+r.filter(q=>q.pts>p.pts).length,text:pk(p)})),knopf:(role==='host'?'<button id="b-lobby" class="main">Neue Runde</button>':'<p class="bad">Der Admin kann eine neue Runde starten.</p>')+(G.zugabe?.()||'')})}
let letzte='';
function draw(){const app=$('app');
  if((Q||LOKAL)&&H?.phase==='lobby')setup??={cfg:{...H.cfg}};
 const v=!role?'h':!S?'w':!Q&&!LOKAL?'l':setup?'c':LOKAL&&S.phase==='play'&&lok.ueber?'u':S.phase==='lobby'?'l':S.phase==='end'?'e':'g';
 let html=v==='u'?lokalUebergabe():v==='c'?(LOKAL?(G.lokalSeite||lokalSeite)():create()):v==='h'?G.home?.()||'':v==='w'?`<div class="wrap"><div class="bar">${Q?zurueck():'<button id="b-quit">Abbrechen</button>'}<h1>${Q?e(G.titel):'Raum '+e(code)}</h1></div><p>${msg?'':'Verbinde …'}</p><p class="bad" role="alert">${e(msg)}</p></div>`
 :v==='l'?(Q?warteraum(e(G.titel),regelliste(),leute()):G.lobby()):v==='e'?final():`<div class="wrap spiel">${role==='guest'?`<p id="lag" class="bad" ${Date.now()-seen>FERN()?'':'hidden'}>Der Admin ist gerade nicht erreichbar. Es geht weiter, sobald er zurück ist.</p>`:''}${G.zeige()}</div>`;
 if(TV)html=tvText(html);
 app.style.height=v==='h'?'100%':'';
 if(v!==letzte){letzte=v;app.innerHTML=html;scrollTo(0,0)}else{const t=document.createElement('template');t.innerHTML=html;abgleich(app,t.content)}
 if(Q)Leute.schau(!!ich()?.afk&&S.phase==='play',()=>H?wiederDa(me):net?.send({t:'da',id:me}),S?.phase==='play'&&S.halt);
 if(v==='g')G.nach?.();G.immer?.();window.Klang?.schau(G.key,S,me,LOKAL||TV);
}
const nameOk=()=>{const v=clip($('name').value,16);if(!v){msg='Gib zuerst deinen Namen ein.';draw();$('name').focus();return}store.set('name',v);msg='';return v};
let weiterAb=0;                                 // ein Doppelklick auf „Weiter“ soll nicht gleich die nächste Frage überspringen
function klick(ev){
 const b=ev.target.closest('button');if(!b||b.disabled)return;const i=b.id,d=b.dataset;if(LOKAL&&lokalKlick(b,d))return;
 if(i==='b-new'){if(nameOk())newRoom(store.get('name'),loadCfg())}
 else if(i==='b-re')resume();
 else if(i==='b-make'){H.cfg=setup.cfg;setup=null;store.set('cfg',H.cfg);startMatch()}
 else if(i==='b-bot'&&H)neuerBot();
 else if(d.botweg&&H){entferne(d.botweg)}
 else if(d.cat){setup.cfg.cat=d.cat;draw()}
 else if(d.opt){setup.cfg[d.opt]=+d.v;draw()}
 else if(i==='b-copy'){const u=location.origin+location.pathname+'#'+S.code,say=t=>{const c=$('copied');if(c)c.textContent=t};navigator.clipboard?.writeText(u).then(()=>say('Link kopiert'),()=>say(u))??say(u)}
 else if(i==='b-lobby')toLobby();
 else if(i==='b-weiter'){if(H?.phase==='play'&&!H.halt&&Date.now()-weiterAb>600&&!window.Ki?.wartet()){weiterAb=Date.now();if(LOKAL)lokalWeiter();else{G.zeit();push()}}}
 else if(i==='b-exit')zurKlick(b,{host:role==='host',frage:S?.phase==='play',raus:()=>net?.send({t:'raus',id:me}),ziel:LOKAL?lokalRaus:null});
 else if(i==='b-quit'){if(role==='host'&&S?.pl.filter(p=>p.on&&!p.bot).length>1&&Date.now()-sure>4000){sure=Date.now();b.textContent='Für alle schließen?';return}sure=0;quit();draw()}
 else G.klick?.(b,d);
}
function absenden(ev){ev.preventDefault();const f=ev.target.id;
 if(f==='f-name'){const v=clip($('myname').value,16);if(!v)return;store.set('name',v);$('myname').blur();if(H){if(rename(P(me),v))push()}else hello();G.benannt?.();draw()}
 else if(f==='f-join'){if(TV||nameOk())betritt($('code').value)}
 else G.absenden?.(f)}
let afkZ=-1,afkAb=0;
function takt(){n++;if(IST_LOBBY)wache();else if(Q&&role)adminSchau(role==='host',{erbe,geb:gebAb,neu:()=>hello(true),name:id=>S?.pl.find(p=>p.id===id)?.name,ich:()=>me});
 if(H){leaveCheck();if(H.phase==='play'&&!H.halt)G.bot?.();
  // Hat sich der Admin selbst pausiert, geht es nach jeder Auflösung von allein weiter
  if(H.phase==='play'&&!H.halt&&!H.end&&P(me)?.afk&&KURZ.includes(H.g?.ph)){if(afkZ!==H.z){afkZ=H.z;afkAb=Date.now()}else if(Date.now()-afkAb>9000){G.zeit();push()}}
  if(H.phase==='play'&&!H.halt&&H.end&&Date.now()>H.end+900&&!window.Ki?.wartet()){if(LOKAL)lokalWeiter();else{G.zeit();push()}}
  else if(Date.now()-gesendet>=TAKT()-500){gesendet=Date.now();S=pub();funk(S)}
 }else if(role==='guest'){
  const drin=!!ich();if(TV&&S?Date.now()-Math.max(seen,gesendet)>=TAKT()+8000:Date.now()-gesendet>=(offen?1000:drin?TAKT():Date.now()-joinAt>30000?10000:2000)-500)hello();
  if(!S&&Date.now()-joinAt>9000&&!msg){msg=linked?'Unter diesem Code antwortet niemand. Prüfe den Code. Der Admin muss das Spiel offen haben.':'Keine Verbindung. Prüfe dein Internet.';draw()}
  const q=$('lag');if(q)q.hidden=!(S&&Date.now()-seen>FERN())}
 $('off').hidden=!(net&&!linked&&Date.now()-lostAt>4000);
}
// Kurz vor Ablauf wird abgeschickt, was schon eingetippt ist
function uhr(){if(S?.halt)return;const t=$('time');zeitZeig(dead-Date.now(),S?.phase==='play'&&S.left?(S.sek||0)*1000:0);if(t&&S?.left)t.textContent=rest()+' s';
 if(S?.phase==='play'&&S.left&&dead-Date.now()<700&&ich()?.in&&autoZ!==code+S.z+me){autoZ=code+S.z+me;G.auto?.()}}

function starte(spiel){
 G=spiel;const pre='quiz-'+G.key+'-';
 store={get(k,s){try{return JSON.parse((s||localStorage).getItem(pre+k))}catch{return null}},set(k,v,s){if(!TV)try{(s||localStorage).setItem(pre+k,JSON.stringify(v))}catch{}}};
 // Namen aus Higher or Lower übernehmen, damit man ihn nicht in jedem Spiel neu eintippt
 try{if(!store.get('name')){const v=JSON.parse(localStorage.getItem('hol-name'));if(v)store.set('name',v)}}catch{}
 me=TV?'tv-'+rid(9):store.get('id',sessionStorage);neuTab=!TV&&!me;if(neuTab){me=rid(12);store.set('id',me,sessionStorage)}
 if(!IST_LOBBY&&!Q&&!LOKAL)return;
 document.title=G.titel;
 document.body.insertAdjacentHTML('afterbegin','<p id="off" role="status" hidden>Keine Verbindung zum Server. Ich verbinde neu …</p><main id="app"></main>');
 $('app').addEventListener('click',klick);$('app').addEventListener('submit',absenden);
 bc=!Q&&window.BroadcastChannel?new BroadcastChannel('quiz-'+G.key):null;
 if(bc)bc.onmessage=({data:m})=>{if(m?.frage){if(role==='host'&&m.frage===code)bc.postMessage({hier:code});return}if(role==='host'&&m?.code===code&&m.tab!==tab){net?.close();net=role=H=S=setup=null;msg='Du hast diese Lobby in einem anderen Tab geöffnet.';clearHash();draw()}};
 Leute.an({host:()=>role==='host',laeuft:()=>S?.phase==='play',dabei:()=>!!ich(),allein:()=>S.pl.filter(p=>p.on&&!p.weg).length<2,selbst:()=>H?pausiere(me):net?.send({t:'pause',id:me}),halt:an=>H?halte(me,an):net?.send({t:'halt',id:me,an}),liste:()=>H.pl.filter(p=>p.id!==me&&!p.bot).map(p=>({id:p.id,name:e(p.name),bild:face(p.f),fehlt:!p.on?'offline':p.weg&&!p.afk?'in der Lobby':'',pause:p.afk})),pause:pausiere,da:wiederDa});
 setInterval(takt,1000);setInterval(uhr,200);
 addEventListener('visibilitychange',()=>{if(!document.hidden&&role==='guest'&&Date.now()-seen>3000)hello(true)});
 addEventListener('pagehide',()=>{if(role==='host'&&IST_LOBBY)net?.send({t:'tot',id:me});if(role==='guest'&&!TV)net?.send({t:'bye',id:me,zu:1})}); // Tab zu: nach 8 s offline, wer nur neu lädt, ist vorher zurück
 if(!Q)addEventListener('hashchange',()=>{const c=location.hash.slice(1);if(c.toUpperCase()===code&&role)return;if(role==='guest'){quit();if(c)setHash(c)}if(!role)boot()});
 boot();
}
