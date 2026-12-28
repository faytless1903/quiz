// Verbindung zwischen der zentralen Lobby (Startseite) und den Spielen.
// Die Lobby lädt jedes Spiel in einem Rahmen und stellt ihm window.LOBBY bereit: Code, eigene Kennung, Name, Rolle.
const IST_LOBBY=document.documentElement.hasAttribute('data-lobby'),LOKAL=!IST_LOBBY&&location.search==='?lokal';
const Q=IST_LOBBY?null:(()=>{try{return parent!==window&&parent.LOBBY||null}catch{return null}})();
if(!IST_LOBBY&&!Q&&!LOKAL)location.replace('../');       // Spiele gibt es nur noch über die Lobby
let fort=false,zurSeit=0;                                // fort: Dieser Mitspieler ist gerade auf dem Weg zurück in die Lobby
document.head.insertAdjacentHTML('beforeend',`<style>
.zur{background:#fff!important;color:#12357f!important;display:inline-flex;align-items:center;gap:10px;flex:none;min-height:50px;padding:6px 20px 6px 15px;font-size:18px;font-weight:700;white-space:nowrap}
.zur svg{width:22px;height:22px;flex:none}.bar .zur{margin-left:0!important}
@media(max-width:800px){.zur{min-height:44px;font-size:16px;padding:4px 15px 4px 11px}.bar .zur~h1.q{order:2}}
</style>`);
const zurueck=(text=LOKAL?(typeof S!=='undefined'&&S?.phase==='play'?'Beenden':'Zur Auswahl'):'Zur Lobby')=>`<button id="b-exit" class="zur"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7"/></svg><span>${text}</span></button>${window.Klang?.knopf||''}${window.Anleitung?.knopf||''}`;
// Der Admin holt alle zurück (mitten im Spiel nach Rückfrage), ein Mitspieler geht nur selbst.
function zurKlick(b,{host,frage,raus,ziel}){
  const t=b.lastElementChild;
  if(host&&frage&&Date.now()-zurSeit>4000){const alt=t.textContent;zurSeit=Date.now();t.textContent=Q?'Spiel für alle beenden?':'Spiel beenden?';setTimeout(()=>{if(b.isConnected)t.textContent=alt},4000);return}
  zurSeit=0;if(ziel)return ziel();if(host)return Q.zurLobby();
  if(!fort){fort=true;raus();setTimeout(()=>Q.raus(),150)}
}
// Warteraum für Mitspieler, während der Admin das Spiel einstellt
const warteraum=(titel,regeln,liste,extra='')=>`<div class="wrap"><div class="bar">${zurueck()}<h1>${titel}</h1></div><div class="lobby"><section><h2>So geht’s</h2>${regeln}</section><section>${extra}<p class="bad">Gleich geht’s los. Der Admin stellt das Spiel gerade ein.</p>${liste}</section></div></div>`;
// Sieger an die Lobby melden, einmal pro Runde. Allein oder bei komplettem Gleichstand gewinnt niemand.
function siegMelden(H,leute,wert){
  if(!Q||H.siegRd===H.rd)return;H.siegRd=H.rd;
  const best=Math.max(...leute.map(wert)),w=leute.filter(p=>wert(p)===best);
  if(leute.length>1&&w.length<leute.length)Q.sieg(w.map(p=>p.id),Q.lauf+'-'+H.rd);
}
// Gleiche Figur wie in der Lobby
const figur=(id,pl)=>Q?.figur(id)??[0,1,2,3,4,5,6,7,8,9].find(f=>!pl.some(p=>p.f===f))??0;
