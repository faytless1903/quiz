// Steht eine getippte Antwort nicht in der Liste, urteilt Claude. Lädt nach kern.js und vor spiel.js.
// Gefragt wird nur beim Admin, über die Serverfunktion in server/pruefer. Der API-Schlüssel liegt nur dort. Namen gehen nicht mit.
// Ohne Urteil (Limit erreicht, abgeschaltet, keine Verbindung) läuft das Spiel genau wie ohne Claude weiter.
const Ki=(()=>{
 const URL_=window.KI_URL||'https://qyqiijnfuakxqhtilivk.supabase.co/functions/v1/pruefer',SPIEL=ORDNER,MAX=6;
 const laeuft=new Map();let still=0,zahlen={};       // still: bis dahin gar nicht erst fragen, zahlen: Prüfungen je Spieler und Frage
 async function hole(x){
  try{
   const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json',apikey:SUPABASE_KEY},body:JSON.stringify({...x,spiel:SPIEL}),signal:AbortSignal.timeout(9000)}),j=await r.json();
   if(!j.fehler)return typeof j.ok==='boolean'?j:null;
   if(j.fehler!=='zeit'&&j.fehler!=='eingabe'&&j.fehler!=='antwort')still=Date.now()+(j.fehler==='zu_viele'?15e3:3e5);
  }catch(f){if(f.name!=='TimeoutError')still=Date.now()+6e4}
  return null;
 }
 // x: {art:'selten'|'wert'|'gleich', frage, antwort, hilfe, max}. Gibt false zurück, wenn nicht gefragt wird.
 // danach(urteil) läuft, wenn die Antwort da ist und noch dieselbe Phase gilt. urteil ist null, wenn es keins gibt.
 function frag(p,x,danach){
  const k=p.id+'|'+x.frage,z=H.z,h=H,rd=H.rd;
  if(p.bot||Date.now()<still||laeuft.has(p.id)||glatt(x.antwort).length<2||(zahlen[k]||0)>=MAX)return false;
  if(Object.keys(zahlen).length>300)zahlen={};zahlen[k]=(zahlen[k]||0)+1;laeuft.set(p.id,1);
  const ende=u=>{
   if(H===h&&H.halt)return setTimeout(ende,300,u);    // Pause für alle: erst danach werten
   laeuft.delete(p.id);if(H!==h||H.rd!==rd||H.phase!=='play')return;
   if(H.z===z){danach(u);G.weiter()}push()};
  hole(x).then(ende);return true;
 }
 return{frag,wartet:()=>laeuft.size>0,prueft:id=>laeuft.has(id)};
})();
window.Ki=Ki;
const KI_WARTE='Steht nicht in der Liste. Claude prüft die Antwort …';
