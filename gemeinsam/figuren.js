// Figuren der Spieler: flach gezeichnete Porträts mit Haut, Frisur, Haarfarbe, Gesicht, Bart, Brille, Kleidung, Kopfbedeckung und Hintergrund.
// Eine Figur ist eine einzige Zahl: START + alle Teile nacheinander, siehe MASS. 0 bis 9 sind fertige Figuren für Bots und lokale Spieler.
// face(f) zeichnet sie. Mit scheibe (Farbe) ist der Hintergrund diese Farbe, etwa die Spielerfarbe bei Siedler.
const FIG=(()=>{
const D='#1b1a2e',START=10000,MASS={ha:6,fr:12,hf:8,ge:8,ba:3,br:3,kl:4,kf:8,ko:8,bg:8},
 HAUT=['#ffd9bf','#f6c3a0','#e0a27a','#c08256','#8f5636','#64402b'],
 FARBEN={hf:['#3a2418','#1f1a24','#8a4320','#c9752e','#e6b04f','#c9ced8','#ff7fb5','#3f8cff'],
  kf:['#2f6bff','#e8304f','#ffb02e','#1fa58a','#9b6bff','#ff7a66','#26304f','#f3f6ff'],
  bg:['#8fd0ff','#ffd976','#ffb59c','#9fe8d0','#d3bfff','#ffbdd5','#c2ea96','#a9c0ff']},
 NAMEN={ha:['Haut sehr hell','Haut hell','Haut mittel','Haut braun','Haut dunkel','Haut sehr dunkel'],
  fr:['Tolle','Kurz','Seitenscheitel','Stoppeln','Igel','Locken','Afro','Bob','Lange Haare','Dutt','Zöpfe','Glatze'],
  hf:['Dunkelbraun','Schwarz','Rotbraun','Kupfer','Blond','Grau','Rosa','Blau'],
  ge:['Fröhlich','Freundlich','Cool','Frech','Verliebt','Grimmig','Begeistert','Erstaunt'],
  ba:['Kein Bart','Vollbart','Schnurrbart'],br:['Keine Brille','Runde Brille','Eckige Brille'],
  kl:['Hoodie','T-Shirt','Rollkragen','Hemd'],kf:['Blau','Rot','Gelb','Grün','Lila','Koralle','Dunkelblau','Weiß'],
  ko:['Nichts','Mütze','Kappe','Kopfhörer','Krone','Partyhut','Zylinder','Wikingerhelm'],bg:['Hellblau','Gelb','Apricot','Mint','Flieder','Rosa','Hellgrün','Blau']};
const mische=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join(''),
 dk=(c,t=.17)=>mische(c,'#14102e',t),strich=(d,c,w=4)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// Einmal im Dokument: der runde Ausschnitt und die Kante, unter der Haare aus Hüten schauen
document.body.insertAdjacentHTML('beforeend','<svg aria-hidden="true" style="position:absolute;width:0;height:0"><defs><clipPath id="fg-rund"><circle cx="100" cy="100" r="98"/></clipPath><clipPath id="fg-hut"><path d="M0 66H200V230H0Z"/></clipPath></defs></svg>');
const kreise=(l,c)=>l.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
// Frisuren: [hinter dem Kopf, davor]. c Farbe, d dunklere Farbe
const HAAR=[
 [()=>'',(c,d)=>`<path d="M61 90C56 66 60 50 72 42 78 26 104 18 126 26 144 30 148 46 141 60 143 70 142 80 139 90 137 78 134 70 128 64 108 68 88 66 74 60 66 68 64 78 61 90Z" fill="${c}"/><path d="M74 60C84 50 106 50 128 64 136 58 141 52 141 44 148 46 146 54 141 60 143 70 142 80 139 90 137 78 134 70 128 64Q98 70 74 60Z" fill="${d}"/>`],
 [()=>'',(c,d)=>`<path d="M61 90C55 52 74 36 100 36S145 52 139 90C137 76 133 68 126 62 110 66 90 66 74 62 67 68 63 76 61 90Z" fill="${c}"/><path d="M74 62C90 66 110 66 126 62 118 56 82 56 74 62Z" fill="${d}"/>`],
 [()=>'',(c,d)=>`<path d="M61 90C54 58 66 36 94 32 124 28 148 46 139 90 137 76 133 70 129 66 108 64 88 58 78 46 78 58 66 70 61 90Z" fill="${c}"/><path d="M78 46C88 58 108 64 129 66 122 54 98 52 78 46Z" fill="${d}"/>`],
 [()=>'',(c)=>`<path d="M62 86C58 52 76 41 100 41S142 52 138 86C135 74 131 67 124 64H76C69 67 65 74 62 86Z" fill="${c}" opacity=".72"/>`],
 [()=>'',(c,d)=>`<path d="M61 90L56 72 48 62 60 58 54 44 69 47 69 30 82 39 90 22 100 36 112 21 118 38 132 30 131 47 147 45 140 58 152 63 144 72 139 90C137 78 133 70 126 65L116 70 108 62 98 70 90 62 82 70 74 64C67 70 63 78 61 90Z" fill="${c}"/>${strich('M84 52L88 42M101 50L104 38M117 53L123 44',d,3.5)}`],
 [()=>'',(c,d)=>kreise([[63,82,10],[59,67,13],[67,50,14],[81,38,14],[99,33,15],[117,37,14],[132,49,14],[141,66,13],[137,82,10],[80,55,12],[100,51,15],[120,55,12]],c)+strich('M76 44a8 8 0 0 1 12 2M101 38a8 8 0 0 1 12 4M120 53a8 8 0 0 1 10 6M64 62a7 7 0 0 1 9 5',d,3)],
 [c=>`<circle cx="100" cy="66" r="55" fill="${dk(c,.22)}"/>`,(c,d)=>`<path d="M61 92C40 88 38 60 50 42 62 18 82 12 100 12S140 18 150 42C162 60 160 88 139 92 137 76 130 66 120 62 106 58 94 58 80 62 70 66 63 76 61 92Z" fill="${c}"/>${strich('M66 42a9 9 0 0 1 14-4M94 28a9 9 0 0 1 14 2M122 40a9 9 0 0 1 11 9M54 66a8 8 0 0 1 9-5M86 48a8 8 0 0 1 12 0',d,3)}`],
 [c=>`<path d="M51 122C46 60 60 26 100 26S154 60 149 122C140 131 128 130 122 126H78C72 130 60 131 51 122Z" fill="${dk(c,.22)}"/>`,(c,d)=>`<path d="M51 122C46 62 58 28 100 28S154 62 149 122C143 129 135 130 128 127 134 110 136 90 133 72Q100 82 67 72C64 90 66 110 72 127 65 130 57 129 51 122Z" fill="${c}"/>${strich('M84 46Q80 58 82 72M116 46Q120 58 118 72',d,3)}`],
 [c=>`<path d="M57 86C52 40 74 24 100 24S148 40 143 86C142 116 154 140 158 166H42C46 140 58 116 57 86Z" fill="${dk(c,.22)}"/>`,(c,d)=>`<path d="M100 38C84 62 72 66 64 92 62 116 66 132 58 156 50 152 46 146 46 146 56 120 54 104 55 82 56 44 72 27 100 27S144 44 145 82C146 104 144 120 154 146 154 146 150 152 142 156 134 132 138 116 136 92 128 66 116 62 100 38Z" fill="${c}"/>${strich('M57 92Q58 116 54 136M143 92Q142 116 146 136',d,3)}`],
 [(c,ohne)=>ohne?'':`<circle cx="100" cy="21" r="16" fill="${dk(c,.22)}"/>${strich('M90 20a11 11 0 0 1 15-8',c,5)}`,(c,d)=>`<path d="M61 92C54 52 72 32 100 32S146 52 139 92C137 72 126 60 100 56 74 60 63 72 61 92Z" fill="${c}"/>${strich('M88 40Q78 46 73 56M112 40Q122 46 127 56',d,3)}`],
 [c=>`<path d="M58 84C38 90 34 118 42 142 48 150 58 146 60 136 66 118 62 100 66 92ZM142 84C162 90 166 118 158 142 152 150 142 146 140 136 134 118 138 100 134 92Z" fill="${dk(c,.12)}"/>`,(c,d)=>`<path d="M61 92C54 52 72 32 100 32S146 52 139 92C137 76 124 64 100 38 76 64 63 76 61 92Z" fill="${c}"/><circle cx="58" cy="89" r="6" fill="#ffd23f"/><circle cx="142" cy="89" r="6" fill="#ffd23f"/>`],
 [()=>'',()=>'<path d="M80 54Q88 48 97 48" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/>']];
const UNTER=c=>kreise([[62,82,9],[60,93,7],[138,82,9],[140,93,7]],c);   // Locken, die seitlich unter einem Hut hervorschauen
const auge=x=>`<ellipse cx="${x}" cy="90" rx="4.800" ry="6.200" fill="${D}"/><circle cx="${x+1.6}" cy="87.500" r="1.600" fill="#fff"/>`,augen=auge(84)+auge(116),brau=c=>strich('M76 78Q84 73 91 77M109 77Q116 73 124 78',c),
 grins='<path d="M85 110H115Q114 126 100 126T85 110Z" fill="#7a1f33"/><path d="M86.500 110H113.500L112 115.500H88Z" fill="#fff"/><path d="M92 122.500Q100 117 108 122.500 104 126 100 126T92 122.500Z" fill="#ff6f80"/>',lach=m=>strich('M87 112Q100 123 113 112',m);
// Gesichter: c Farbe der Brauen, m Farbe des Mundes
const GE=[c=>augen+brau(c)+grins,(c,m)=>augen+brau(c)+lach(m),
 (c,m)=>brau(c).replace('78Q84','75Q84')+`<path d="M67 82H133V88C133 99 126 102 118 102 109 102 104 97 102 90H98C96 97 91 102 82 102 74 102 67 99 67 88Z" fill="${D}"/><path d="M74 86H84L78 96Q73 92 74 86ZM108 86H117L112 95Q107 91 108 86Z" fill="#6f8fe0" opacity=".7"/>`+strich('M90 114Q104 119 113 110',m),
 (c,m)=>auge(84)+strich('M109 91Q116 84 123 91',D)+strich('M76 75Q84 70 91 75M109 79Q116 76 124 80',c)+strich('M86 111Q100 119 114 111',m)+`<path d="M100 115V121A6.500 6.500 0 0 0 113 121V112Q107 115 100 115Z" fill="#ff6f80"/>`,
 c=>[84,116].map(x=>`<path transform="translate(${x} 90)" d="M0 9C-15-1-9-12 0-5 9-12 15-1 0 9Z" fill="#ff2f55"/>`).join('')+strich('M76 75Q84 70 91 74M109 74Q116 70 124 75',c)+grins,
 (c,m)=>augen+strich('M75 75L92 82M125 75L108 82',c,5)+strich('M88 117Q100 109 112 117',m),
 c=>strich('M77 92Q84 83 91 92M109 92Q116 83 123 92',D,4.5)+brau(c).replaceAll('78','75')+grins,
 c=>augen+strich('M76 74Q84 67 91 72M109 72Q116 67 124 74',c)+'<ellipse cx="100" cy="116" rx="6.500" ry="8" fill="#7a1f33"/>'];
const BART=[()=>'',(c)=>`<path d="M63 90C66 103 74 106 82 104 92 99 108 99 118 104 126 106 134 103 137 90V98C137 125 120 140 100 140S63 125 63 98Z" fill="${c}"/>`,(c)=>`<path d="M100 104C94 100 84 102 80 110 88 112 96 111 100 108 104 111 112 112 120 110 116 102 106 100 100 104Z" fill="${c}"/>`];
const BRILLE=['',...['<circle cx="83" cy="91" r="13.500"/><circle cx="117" cy="91" r="13.500"/>','<rect x="69" y="79" width="28" height="23" rx="6"/><rect x="103" y="79" width="28" height="23" rx="6"/>'].map(x=>`<g fill="#fff" fill-opacity=".22" stroke="${D}" stroke-width="4">${x}<path d="M96.500 89Q100 86 103.500 89M69 88L62 86M131 88L138 86" fill="none"/></g>`)];
const KLEID=[(k,d)=>`<path d="M72 150Q74 138 86 138 90 156 100 164 110 156 114 138 126 138 128 150 122 170 100 182 78 170 72 150Z" fill="${d}"/>${strich('M91 176V210M109 176V210',k==='#f3f6ff'?'#9fb0d6':'#fff')}`,
 k=>strich('M80 146Q100 172 120 146',k==='#f3f6ff'?'#9fb0d6':'#fff',6),(k,d)=>`<rect x="77" y="133" width="46" height="26" rx="9" fill="${d}"/>`,
 (k,d)=>`<path d="M84 142L100 162 116 142 130 150 116 176 100 162 84 176 70 150Z" fill="${k==='#f3f6ff'?'#cfdaf2':'#fff'}"/>${strich('M100 166V210',d,3)}<circle cx="100" cy="184" r="3" fill="${k==='#f3f6ff'?'#9fb0d6':'#fff'}"/>`];
const HUT=['',
 '<path d="M59 70C56 36 76 24 100 24S144 36 141 70Z" fill="#1fa58a"/><path d="M80 30Q74 46 75 62M100 26V62M120 30Q126 46 125 62" stroke="#178a72" stroke-width="4" fill="none"/><rect x="54" y="58" width="92" height="20" rx="10" fill="#178a72"/>',
 '<path d="M60 70C57 38 74 26 100 26S143 38 140 70Z" fill="#e8304f"/><path d="M58 70C60 60 80 56 100 56S140 60 142 70C150 74 148 80 140 79 116 73 84 73 60 79 52 80 50 74 58 70Z" fill="#b81f3b"/><circle cx="100" cy="27" r="4" fill="#b81f3b"/><circle cx="100" cy="45" r="8" fill="#fff"/>',
 `<path d="M57 92C50 12 150 12 143 92" fill="none" stroke="#26304f" stroke-width="8"/><rect x="47" y="77" width="17" height="33" rx="8" fill="#ff5f6e"/><rect x="136" y="77" width="17" height="33" rx="8" fill="#ff5f6e"/><rect x="58" y="80" width="6" height="27" rx="3" fill="#26304f"/><rect x="136" y="80" width="6" height="27" rx="3" fill="#26304f"/>`,
 '<path d="M66 64L58 26 80 42 100 18 120 42 142 26 134 64Q100 54 66 64Z" fill="#ffc62e"/><path d="M66 64Q100 54 134 64L132.500 55Q100 45 67.500 55Z" fill="#e09a10"/><circle cx="100" cy="42" r="5" fill="#e8304f"/>',
 '<g transform="translate(14 12) scale(.86)"><path d="M72 62L104 4 130 60Q100 50 72 62Z" fill="#8a5bff"/><path d="M80 47L88 33 117 32 124 47Q102 41 80 47Z" fill="#ffd23f"/><circle cx="104" cy="9" r="8" fill="#ff5f9e"/></g>',
 '<path d="M72 60L68 14Q100 6 132 14L128 60Z" fill="#26304f"/><path d="M71 46L72 60H128L129 46Q100 54 71 46Z" fill="#e8304f"/><path d="M48 64Q100 48 152 64 150 76 100 70 50 76 48 64Z" fill="#1a2240"/>',
 '<path d="M64 56C42 54 36 34 42 14 48 30 58 36 70 38ZM136 56C158 54 164 34 158 14 152 30 142 36 130 38Z" fill="#fff1d6"/><path d="M59 72C56 38 76 24 100 24S144 38 141 72Q100 58 59 72Z" fill="#9aa8c6"/><path d="M94 24H106V62Q100 61 94 62Z" fill="#d9a441"/><path d="M59 72Q100 58 141 72L140 62Q100 48 60 62Z" fill="#d9a441"/>'];
const code=t=>{let n=0;for(const k of Object.keys(MASS).reverse())n=n*MASS[k]+(t[k]||0);return START+n},ENDE=START+Object.values(MASS).reduce((a,b)=>a*b,1),
 fertig=([ha,fr,hf,ge,ba,br,kl,kf,ko,bg])=>code({ha,fr,hf,ge,ba,br,kl,kf,ko,bg}),
 FERTIG=[[1,0,0,0,0,0,0,0,0,0],[2,8,2,1,0,1,1,5,0,1],[4,5,1,0,0,0,0,2,0,2],[0,7,1,1,0,0,2,4,0,3],[1,1,0,1,1,0,0,1,1,4],[3,9,0,0,0,0,1,0,0,5],[0,2,4,3,0,0,3,3,0,6],[5,4,6,0,0,0,0,6,3,7],[1,10,3,4,0,0,0,3,0,1],[2,3,1,2,2,0,3,0,0,2]].map(fertig),
 gut=f=>Number.isInteger(f)&&(f>=0&&f<10||f>=START&&f<ENDE)?f:0,
 teile=f=>{f=gut(f);if(f<10)f=FERTIG[f];f-=START;const t={};for(const k in MASS){t[k]=f%MASS[k];f=Math.floor(f/MASS[k])}return t},
 w=n=>Math.random()*n|0,
 // Zufall, der gut aussieht: Bärte nur zu kurzen Haaren, Hüte, Brillen und bunte Haare eher selten
 zufall=()=>{const fr=w(12),bg=w(8);return code({ha:w(6),fr,hf:Math.random()<.2?6+w(2):w(6),ge:w(8),ba:(fr<7||fr===11)&&Math.random()<.3?1+w(2):0,br:Math.random()<.25?1+w(2):0,kl:w(4),kf:w(8),ko:Math.random()<.4?1+w(7):0,bg})};
function bild(f,scheibe){
 const t=teile(f),c=HAUT[t.ha],s=dk(c,.15),h=FARBEN.hf[t.hf],hd=dk(h,.26),k=FARBEN.kf[t.kf],hut=t.ko>0&&t.ko!==3,tief=[1,2,6,7].includes(t.ko),kurz=tief&&t.fr<7,[hinten,vorn]=kurz?[()=>'',t.fr>4?UNTER:HAAR[1][1]]:HAAR[t.fr],bart=t.ba===1,mund=bart?'#fff':t.ha>3?'#3d1216':'#8a2f3a',
  braue=t.fr===11&&!t.ba?dk(c,.55):t.hf===4||t.hf===5?dk(h,.3):t.ha>3&&t.hf<3?'#1a1018':dk(h,.12);
 return `<svg class="av" viewBox="0 0 200 200" aria-hidden="true"><g clip-path="url(#fg-rund)"><rect width="200" height="200" fill="${scheibe||FARBEN.bg[t.bg]}"/><g transform="translate(100 106) scale(1.17) translate(-100 -94)">${hinten(h,hut)}<path d="M84 118H116V150Q100 162 84 150Z" fill="${dk(c,.22)}"/><path d="M14 230C18 166 54 152 84 146Q100 160 116 146C146 152 182 166 186 230Z" fill="${k}"/>${KLEID[t.kl](k,dk(k,.2))}<circle cx="62" cy="94" r="9" fill="${s}"/><circle cx="138" cy="94" r="9" fill="${s}"/><path d="M63 80C63 54 78 44 100 44S137 54 137 80V96C137 120 120 134 100 134S63 120 63 96Z" fill="${c}"/>${BART[t.ba](h)}${bart?'':'<g fill="#ff5a5a" opacity=".2"><circle cx="74" cy="105" r="7"/><circle cx="126" cy="105" r="7"/></g>'}${strich('M100 92Q105 101 98 102',dk(c,.3),3.5)}${GE[t.ge](braue,mund)}<g${tief?' clip-path="url(#fg-hut)"':''}>${vorn(h,hd)}</g>${t.ge===2?'':BRILLE[t.br]}${HUT[t.ko]}</g></g>${scheibe?'<circle cx="100" cy="100" r="95" fill="none" stroke="#fff" stroke-width="9"/>':''}</svg>`}
// Eigene Figur, gilt in jeder Lobby auf diesem Gerät. Zahlen aus der Zeit der alten Figuren gelten nicht mehr und werden durch eine zufällige ersetzt.
const eigene=f=>{try{if(f!=null)localStorage.setItem('quiz-figur',f);else{f=parseInt(localStorage.getItem('quiz-figur'));if(!(gut(f)>9)){f=zufall();localStorage.setItem('quiz-figur',f)}}}catch{}return gut(f)};
return{HAUT,FARBEN,NAMEN,code,teile,zufall,bild,gut,eigene};
})();
const face=FIG.bild;
