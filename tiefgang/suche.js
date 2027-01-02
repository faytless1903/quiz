// Sucht eine Antwort: erst in der Liste (fragen.js, mehr.js, daten.js), dann über Muster wie „…kuchen“, zuletzt live bei Wikipedia und Wikidata.
const MUSTERPUNKTE=30,FUNDPUNKTE=85,FRIST=3000;   // Punkte für Muster und für Nachgeschlagenes, längste Wartezeit beim Nachschlagen (ms)
const DEUTSCH='deutschland|bayer|baden-württemberg|hessen|sachsen|thüringen|niedersachsen|nordrhein|westfalen|rheinland|pfalz|saarland|brandenburg|mecklenburg|vorpommern|schleswig|holstein|franken|schwaben|schwarzwald|schwäbisch|berlin|hamburg|bremen';
const PERSONEN=/Nationalspieler|Rapper|Schauspieler|Komponist|Kanzler|Präsident/;
// Zusammensetzungen, die nur so aussehen, als würden sie zum Muster passen
const FALSCH=new Set(('einhorn nashorn ahorn augapfel adamsapfel erdapfel pferdeapfel zankapfel reichsapfel glühbirne ohrfeige leibesfrucht seehund flughund schweinehund zeitungsente badeente quietscheente superstar eisstar marathonläufer pechvogel spaßvogel angsthase blumenstrauß glücksschwein computermaus sündenbock '+
 'purzelbaum stammbaum schlagbaum maibaum gürtelrose neurose narkose windrose schneeball opernball mutterkuchen hundekuchen abendbrot hanswurst packeis blitzeis trockeneis glatteis nikolaus applaus laptop desktop biotop datenbank sandbank blutbank flussbett dänemark steiermark saal kanal '+
 'königin freundin kollegin spektrum serum forum zentrum waldbrand sonnenbrand hausbrand schutzgeist abwasser fruchtwasser hochwasser meerwasser salzwasser spülwasser klowasser sonnenmilch komitee odyssee hustensaft anzug bezug überzug vollzug schlafanzug kamerad zahnrad lenkrad riesenrad kolumbus globus kaffee unrecht vorrecht '+
 'verstand abstand widerstand bestand anstand aufstand umstand zustand notstand kopfstand stillstand festplatte festnahme festung massage massaker massentierhaltung massiv massstab kindergarten kinderzimmer kinderarzt kinderheim kindergeld spiegel vogel nagel kugel flügel bügel hagel orgel segel ziegel humus praktisch kritisch statisch optisch elektrisch').split(' ').map(glatt));
const KEIN=/(ismus|weis|preis|kreis|gleis|greis)$/;
const stamm=s=>s.replace(/([aou])e/g,'$1');   // Umlaute weg, damit Hände zu Hand passt
const bloecke=t=>{const m=new Map();for(const b of t.replace(/^\s+|\s+$/g,'').split(/\n\s*\n/)){const i=b.indexOf('\n');m.set(b.slice(0,i<0?b.length:i),i<0?[]:b.slice(i+1).split('\n'))}return m};
let BL=null;const VOLL=new Map();
// Alle Antworten einer Frage samt Ergänzungen, beim ersten Gebrauch zusammengesetzt. k: geglättete Schreibweise → Antwort
function voll(f){
 let v=VOLL.get(f.q);if(v)return v;BL??=[bloecke(MEHR),bloecke(DATEN)];
 v={k:new Map(),a:[],vorn:[],hinten:[],regel:null,name:null};const t=w=>w.trim().replaceAll('¦','/');
 const neu=(ws,x,fremd)=>{const da=ws.map(w=>v.k.get(glatt(w))).find(Boolean),z=da||{t:t(ws[0]),x,...(fremd?{z:1}:{})};if(!da)v.a.push(z);for(const w of ws){const g=glatt(w);if(g&&!v.k.has(g))v.k.set(g,z)}};
 for(const x of f.a)neu(x.w,x.x);
 BL.forEach((m,nr)=>{for(const l of m.get(f.q)||[]){const r=l.slice(2);
  if(l[0]==='=')r.split(', ').forEach(s=>neu(s.split('/'),30));
  else if(l[0]==='*')for(const s of r.split(',')){const g=glatt(s);if(g)(s.startsWith('*')?v.hinten:v.vorn).push(g)}
  else if(l[0]==='~')v.name=1;
  else if(l[0]==='?')v.regel=regel(r);
  else{const i=l.indexOf(' '),x=+l.slice(0,i);l.slice(i+1).split(', ').forEach(s=>neu(s.split('/'),x,nr))}
 }});
 if(v.name){v.name=new Map();for(const x of v.a){const w=x.t.split(/\s+/);if(w.length>1)for(const s of [w[w.length-1],w[0]]){const g=glatt(s);if(g.length>3&&!v.k.has(g)&&!/^(koenig|lord|lady|ser|meister|maester|professor|doctor|captain|prinz|prinzessin|khal|septa|general|admiral|onkel|tante|frau|herr|johann|mann|wolf|geist|junior|senior)$/.test(g)&&(!v.name.has(g)||v.name.get(g).x>x.x))v.name.set(g,x)}}}
 VOLL.set(f.q,v);return v;
}
// Listentreffer: genau, gebeugt, ein Tippfehler, Muster, zwei Tippfehler
function finde(f,text){
 const a=glatt(text),v=a&&voll(f);if(!v)return null;
 const g=v.k.get(a)||v.name?.get(a);if(g)return g;if(FALSCH.has(a))return null;
 const c=stamm(a),ziffer=/\d/.test(a);let best=null,bd=9;
 for(const[b,x]of v.k){
  const s=stamm(b);if(s.length>2&&c.startsWith(s)&&/^(e?n|e|s|er|nen)?$/.test(c.slice(s.length))&&bd>.5){best=x;bd=.5}
  if(ziffer||bd<1||Math.abs(a.length-b.length)>2||/\d/.test(b))continue;
  const n=b.length,d=n<5?9:abstand(a,b);if(d<bd&&d<=(n<8?1:2)&&!anders(a,b)){best=x;bd=d}
 }
 if(bd<=1)return best;
 return muster(v,a,text)||best;
}
const gross=s=>s.trim().replace(/^\p{L}/u,c=>c.toUpperCase());
function muster(v,a,text){
 if(KEIN.test(a))return null;
 const rest=s=>s.length>2&&/[aeiouy]/.test(s)&&/[^aeiou]/.test(s)&&!/(.)\1\1/.test(s);
 // Bei Endungen mit weniger als vier Buchstaben muss davor ein längeres Wort stehen
 const ok=v.hinten.some(h=>a.endsWith(h)&&rest(a.slice(0,-h.length))&&(h.length>3||a.length-h.length>3))||v.vorn.some(h=>a.startsWith(h)&&rest(a.slice(h.length)));
 return ok?{t:gross(text),x:MUSTERPUNKTE}:null;
}
// Regel: Bedingungen mit && verbunden, jede muss zutreffen. !! = darf nicht, ~ = auch im längeren Text suchen, # = gilt für die Eingabe
function regel(r){return r.split('&&').map(s=>{let nicht=false,wo='kurz';if(s.startsWith('!!')){nicht=true;s=s.slice(2)}if(s[0]==='~'){wo='lang';s=s.slice(1)}else if(s[0]==='#'){wo='ein';s=s.slice(1)}
 return{nicht,wo,re:new RegExp(s.replaceAll('{DE}',DEUTSCH),'i')}})}
const ERFUELLT=(r,t)=>r.every(b=>b.re.test(t[b.wo])!==b.nicht);
const MUELL=/begriffsklärung|familienname|vorname von|straße in|gemälde von|artikel in|wikimedia|wikipedia|steht für:|bezeichnet:|ist der familienname/i;
const MENSCH=/\((?:[^()]{0,80}[;,] ?)?(\*|†|geboren|born) ?|\b(deutsch|österreichisch|schweizer|amerikanisch|britisch|englisch|schottisch|irisch|französisch|italienisch|spanisch|portugiesisch|brasilianisch|argentinisch|russisch|polnisch|tschechisch|niederländisch|belgisch|schwedisch|norwegisch|dänisch|türkisch|japanisch|chinesisch|kanadisch|australisch)[\p{L}-]* [\p{L}-]*(politiker|spieler|sänger|musiker|autor|schriftsteller|maler|künstler|architekt|regisseur|journalist|sportler|fahrer|läufer|trainer|unternehmer|jurist|historiker|physiker|chemiker|mathematiker|arzt|ärzt|offizier|adlig|model|moderator|professor|philosoph|theologe|fotograf|ingenieur|boxer|rapper|komponist|wissenschaftler)(in|e|er)?\b/iu;
const GEMERKT=new Map();
// Schlägt eine unbekannte Antwort nach. Ergebnis {t,x}, null (passt nicht) oder undefined (kein Netz)
function nachschlagen(f,text){
 const a=glatt(text),v=voll(f);if(!v.regel||a.length<3||allgemein(f,v,a))return Promise.resolve(null);
 const k=f.q+'|'+a;if(GEMERKT.has(k))return GEMERKT.get(k);
 const p=suche(f,v,a,text.trim()).catch(()=>undefined).then(x=>{if(x===undefined)GEMERKT.delete(k);return x});GEMERKT.set(k,p);return p;
}
// „Vogel“ ist keine Vogelart: Wörter aus der Frage oder der Regel selbst gelten nicht
function allgemein(f,v,a){const s=stamm(a);return f.q.split(/[^\p{L}]+/u).concat((v.regel||[]).flatMap(b=>b.nicht||b.wo==='ein'?[]:b.re.source.split('|'))).some(w=>{const g=stamm(glatt(w.replace(/\\b|[^\p{L} -]/gu,'')));return g.length>2&&(g===s||g===s+'e'||s===g+'e'||s===g+'n'||s===g+'en'||s===g+'s')})}
async function suche(f,v,a,text){
 const stop=new AbortController(),uhr=setTimeout(()=>stop.abort(),FRIST);
 const hole=(host,o)=>fetch(`https://${host}/w/api.php?`+new URLSearchParams({format:'json',formatversion:'2',origin:'*',...o}),{signal:stop.signal});
 const lies=async(host,o)=>{let r=await hole(host,o);if(r.status===429||r.status===503){await new Promise(z=>setTimeout(z,700));r=await hole(host,o)}if(!r.ok)throw r.status;return r.json()};
 const klein=text.toLowerCase(),titel=s=>s.replace(/(^|[\s-])\p{L}/gu,c=>c.toUpperCase()),formen=[...new Set([gross(text),gross(klein),titel(klein)].map(s=>s.replace(/[|#<>[\]{}_]/g,' ').trim()))].join('|');
 const text3={prop:'extracts|description',exintro:'1',explaintext:'1',exchars:'450',exlimit:'20'};
 const fragen=[
  ()=>lies('de.wikipedia.org',{action:'query',titles:formen,redirects:'1',...text3}).then(j=>{const q=j.query||{},um=new Map((q.redirects||[]).map(r=>[r.to,r.from]));return(q.pages||[]).filter(p=>!p.missing&&!p.invalid).map(p=>({t:p.title,von:um.get(p.title),d:p.description||'',l:p.extract||'',um:um.has(p.title)}))}),
  ()=>lies('de.wikipedia.org',{action:'query',generator:'prefixsearch',gpssearch:text,gpsprofile:'fuzzy',gpslimit:'6',redirects:'1',...text3}).then(j=>(j.query?.pages||[]).map(p=>({t:p.title,d:p.description||'',l:p.extract||''}))),
  ()=>lies('www.wikidata.org',{action:'wbsearchentities',search:text,language:'de',uselang:'de',limit:'15'}).then(j=>(j.search||[]).map(s=>({t:s.label||s.match?.text||'',von:s.match?.text,d:s.description||'',l:''})))
 ];
 const nah=s=>{const b=glatt(String(s||'').replace(/\s*\([^)]*\)$/,''));return b&&(a===b||!/\d/.test(a+b)&&b.length>6&&abstand(a,b)<=1&&!anders(a,b))};
 const mensch=PERSONEN.test(f.q);let da=0;
 const pruef=async p=>{let l;try{l=await p();da++}catch{return Promise.reject()}
  for(const c of l){
   if(!(c.um||nah(c.t)||nah(c.von)))continue;
   // Leitet Wikipedia auf etwas weiter, das schon in der Liste steht, ist es dieselbe Antwort
   if(c.um&&!MUELL.test(c.l.slice(0,200))){const x=v.k.get(glatt(c.t));if(x)return x}
   const kurz=`${c.t} . ${c.d} . ${c.l.slice(0,230)}`;
   if(MUELL.test(kurz)||!mensch&&MENSCH.test(`${c.d} . ${c.l.slice(0,160)}`))continue;
   if(ERFUELLT(v.regel,{kurz,lang:`${c.t} . ${c.d} . ${c.l}`,ein:klein}))return{t:nah(c.t)&&!c.um?c.t.replace(/\s*\([^)]*\)$/,''):gross(text),x:FUNDPUNKTE};
  }
  return Promise.reject()};
 // Erst der genaue Titel, nur ohne Treffer die beiden unscharfen Suchen. Das hält die Zahl der Abfragen klein, Wikipedia bremst sonst.
 try{return await pruef(fragen[0]).catch(()=>Promise.any(fragen.slice(1).map(pruef)))}catch{return da?null:undefined}finally{clearTimeout(uhr);stop.abort()}
}
