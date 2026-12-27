// Neues Spiel: Ordner anlegen und hier einen Eintrag ergänzen. min = nötige Spielerzahl (sonst 1).
const GAMES=[
  {ordner:'higher-lower/',titel:'Higher or Lower',text:'Ordne die Karten an der richtigen Stelle ein.',
   bild:`<svg viewBox="0 0 370 290" aria-hidden="true">
<rect width="185" height="290" fill="#5bc0ff"/><rect x="185" width="185" height="290" fill="#ff7a66"/>
<path d="M36 52h298M52 36L36 52l16 16M318 36l16 16-16 16" fill="none" stroke="#0c2459" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(-43 72) scale(.6)"><g transform="rotate(-5 170 180)"><rect x="100" y="92" width="140" height="172" rx="18" fill="#fff"/><path d="M150 236v-66h40v66zM154 170v-34h32v34zM154 136l16-28 16 28z" fill="#c9983f"/><circle cx="170" cy="154" r="11" fill="#fff"/><path d="M170 147v8l5 3" stroke="#0c2459" stroke-width="3" fill="none"/></g>
<rect x="300" y="78" width="160" height="196" rx="20" fill="#fff"/><path d="M377 96h6l6 62h-18zM368 158h24l8 42h-40zM354 200h52l4 12h-60zM357 212h22q-6 26-26 46h-24q20-20 28-46zM403 212h-22q6 26 26 46h24q-20-20-28-46z" fill="#12357f"/>
<g transform="rotate(5 590 180)"><rect x="520" y="92" width="140" height="172" rx="18" fill="#fff"/><path d="M587 104h6v30h-6zM580 134h20v28h-20zM572 162h36v32h-36zM564 194h52v44h-52z" fill="#7d8da8"/><path d="M590 104h3v30h7v28h8v32h8v44h-26z" fill="#5c6c88"/></g></g>
</svg>`},
  {ordner:'song-quiz/',titel:'Song-Quiz',text:'Erkenne Titel und Interpret nach Gehör.',
   bild:`<svg viewBox="0 0 370 290" style="background:#ffd23f" aria-hidden="true">
<rect width="370" height="290" fill="#ffd23f"/>
<circle cx="222" cy="145" r="112" fill="#061334"/><g fill="none" stroke="#1d3a7d" stroke-width="3"><circle cx="222" cy="145" r="96"/><circle cx="222" cy="145" r="80"/><circle cx="222" cy="145" r="64"/></g><circle cx="222" cy="145" r="42" fill="#5bc0ff"/><circle cx="222" cy="145" r="7" fill="#061334"/>
<g transform="rotate(-5 120 150)"><rect x="34" y="52" width="172" height="190" rx="16" fill="#fff"/><path d="M98 182v-82l60-14v80" fill="none" stroke="#ff7a66" stroke-width="13" stroke-linejoin="round"/><ellipse cx="83" cy="184" rx="21" ry="16" fill="#ff7a66"/><ellipse cx="143" cy="168" rx="21" ry="16" fill="#ff7a66"/></g>
</svg>`},
  {ordner:'schaetzwette/',titel:'Schätzrunde',min:2,text:'Schätze eine Zahl. Wer am nächsten dran ist, bekommt die meisten Punkte.',
   bild:`<svg viewBox="0 0 370 290" aria-hidden="true"><rect width="370" height="290" fill="#7ff0b0"/>
<g fill="#fff"><rect x="24" y="52" width="98" height="86" rx="16"/><rect x="136" y="38" width="98" height="100" rx="16"/><rect x="248" y="52" width="98" height="86" rx="16"/></g>
<g fill="#12357f" font-family="Outfit,sans-serif" font-weight="800" text-anchor="middle"><text x="73" y="108" font-size="36">180</text><text x="185" y="102" font-size="42">275</text><text x="297" y="108" font-size="36">350</text></g>
<g fill="none" stroke="#0c2459" stroke-width="5" stroke-dasharray="11 9" stroke-linecap="round"><rect x="24" y="158" width="98" height="98" rx="16"/><rect x="136" y="158" width="98" height="98" rx="16"/><rect x="248" y="158" width="98" height="98" rx="16"/></g>
<g><circle cx="73" cy="207" r="24" fill="#f59ad0"/><circle cx="65" cy="203" r="3.4" fill="#0c2459"/><circle cx="81" cy="203" r="3.4" fill="#0c2459"/><path d="M65 213q8 9 16 0" fill="none" stroke="#0c2459" stroke-width="3.6" stroke-linecap="round"/></g><g><circle cx="166" cy="190" r="24" fill="#ff8a5c"/><circle cx="158" cy="186" r="3.4" fill="#0c2459"/><circle cx="174" cy="186" r="3.4" fill="#0c2459"/><path d="M158 196q8 9 16 0" fill="none" stroke="#0c2459" stroke-width="3.6" stroke-linecap="round"/></g><g><circle cx="204" cy="224" r="24" fill="#6fc3ff"/><circle cx="196" cy="220" r="3.4" fill="#0c2459"/><circle cx="212" cy="220" r="3.4" fill="#0c2459"/><path d="M196 230q8 9 16 0" fill="none" stroke="#0c2459" stroke-width="3.6" stroke-linecap="round"/></g></svg>`},
  {ordner:'punktlandung/',titel:'Punktlandung',text:'Finde den Ort auf der Karte ohne Namen.',
   bild:`<svg viewBox="0 0 370 290" aria-hidden="true"><rect width="370" height="290" fill="#0c2766"/>
<path d="M-10 60q60-40 110-8t96 2q40-34 90-10t94-20v120q-50 20-70 54t-62 20q-30-20-62 6t-70-14q-24-40-66-34t-70-20z" fill="#2f6bff"/><path d="M60 236q40-20 90 0t100 4q50-10 130 14v60H40z" fill="#2f6bff"/>
<path d="M118 172L238 122" stroke="#fff" stroke-width="5" stroke-dasharray="3 13" stroke-linecap="round"/>
<path d="M118 172q-36-44-36-68a36 36 0 0 1 72 0q0 24-36 68z" fill="#fff"/><g><circle cx="118" cy="104" r="24" fill="#7be08a"/><circle cx="110" cy="100" r="3.4" fill="#0c2459"/><circle cx="126" cy="100" r="3.4" fill="#0c2459"/><path d="M110 110q8 9 16 0" fill="none" stroke="#0c2459" stroke-width="3.6" stroke-linecap="round"/></g>
<circle cx="244" cy="120" r="28" fill="#ff7a66" opacity=".35"/><circle cx="244" cy="120" r="14" fill="#ff7a66" stroke="#fff" stroke-width="6"/></svg>`},
  {ordner:'flunkerrunde/',titel:'Flunkerrunde',min:2,text:'Erfinde eine Lüge und finde die Wahrheit.',
   bild:`<svg viewBox="0 0 370 290" aria-hidden="true"><rect width="370" height="290" fill="#ff7a66"/>
<path d="M54 40h170a22 22 0 0 1 22 22v54a22 22 0 0 1-22 22H112l-34 30v-30H54a22 22 0 0 1-22-22V62a22 22 0 0 1 22-22z" fill="#fff"/><path d="M62 76h152M62 104h100" stroke="#a9c3f7" stroke-width="13" stroke-linecap="round"/>
<path d="M166 156h150a22 22 0 0 1 22 22v44a22 22 0 0 1-22 22h-20v28l-32-28h-98a22 22 0 0 1-22-22v-44a22 22 0 0 1 22-22z" fill="#0c2459"/><path d="M196 200l20 20 42-42" fill="none" stroke="#7ff0b0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="296" cy="76" r="38" fill="#ffd23f"/><circle cx="284" cy="68" r="5" fill="#0c2459"/><circle cx="308" cy="68" r="5" fill="#0c2459"/><path d="M294 78h54a7 7 0 0 1 0 14h-54z" fill="#e8a820"/><path d="M280 98q14 6 26 0" fill="none" stroke="#0c2459" stroke-width="5" stroke-linecap="round"/></svg>`},
  {ordner:'spuren/',titel:'Fünf Spuren',text:'Errate den Begriff mit möglichst wenigen Hinweisen.',
   bild:`<svg viewBox="0 0 370 290" aria-hidden="true"><rect width="370" height="290" fill="#5bc0ff"/>
<g fill="#fff"><rect x="28" y="26" width="314" height="42" rx="13"/><rect x="28" y="76" width="314" height="42" rx="13"/><rect x="28" y="126" width="314" height="42" rx="13"/></g><g fill="#12357f"><rect x="28" y="176" width="314" height="42" rx="13"/><rect x="28" y="226" width="314" height="42" rx="13"/></g>
<g font-family="Outfit,sans-serif" font-weight="800" font-size="25" text-anchor="middle"><g fill="#12357f"><text x="54" y="56">5</text><text x="54" y="106">4</text></g><text x="54" y="156" fill="#e4503b">3</text><g fill="#a9c3f7"><text x="54" y="206">2</text><text x="54" y="256">1</text></g></g>
<path d="M84 47h190M84 97h140M84 147h170" stroke="#a9c3f7" stroke-width="11" stroke-linecap="round"/>
<circle cx="270" cy="164" r="50" fill="#5bc0ff" fill-opacity=".45" stroke="#0c2459" stroke-width="12"/><path d="M306 202l38 42" stroke="#0c2459" stroke-width="19" stroke-linecap="round"/></svg>`},
  {ordner:'tiefgang/',titel:'Tiefgang',text:'Finde seltene Antworten und tauche möglichst tief.',
   bild:`<svg viewBox="0 0 370 290" aria-hidden="true"><rect width="370" height="290" fill="#5bc0ff"/><path d="M0 58q23-18 46 0t46 0 46 0 46 0 46 0 46 0 46 0 48 0v232H0z" fill="#2f6bff"/><path d="M0 130h370v160H0z" fill="#1b49b8"/><path d="M0 208h370v82H0z" fill="#0a1d52"/>
<path d="M0 130h370M0 208h370" stroke="#ffffff55" stroke-width="3" stroke-dasharray="4 11" stroke-linecap="round"/><path d="M78 56v40M184 56v176M292 56v104" stroke="#fff" stroke-width="5" opacity=".6"/>
<g><circle cx="78" cy="104" r="25" fill="#7be08a"/><circle cx="70" cy="100" r="3.4" fill="#0c2459"/><circle cx="86" cy="100" r="3.4" fill="#0c2459"/><path d="M70 112h16" stroke="#0c2459" stroke-width="3.6" stroke-linecap="round"/></g>
<g><circle cx="292" cy="166" r="25" fill="#ff8a5c"/><circle cx="284" cy="162" r="3.4" fill="#0c2459"/><circle cx="300" cy="162" r="3.4" fill="#0c2459"/><path d="M284 172q8 8 16 0" fill="none" stroke="#0c2459" stroke-width="3.6" stroke-linecap="round"/></g>
<g><circle cx="184" cy="240" r="31" fill="#ffd23f"/><circle cx="174" cy="235" r="4" fill="#0c2459"/><circle cx="194" cy="235" r="4" fill="#0c2459"/><path d="M172 247q12 14 24 0z" fill="#0c2459"/></g><g fill="#cfe0ff"><circle cx="228" cy="196" r="7"/><circle cx="240" cy="172" r="4.5"/><circle cx="118" cy="84" r="5"/></g></svg>`},
  {ordner:'fotoraten/',titel:'Fotoraten',text:'Das Foto zoomt langsam heraus. Erkenne es zuerst und buzzere.',
   bild:`<svg viewBox="0 0 370 290" aria-hidden="true"><rect width="370" height="290" fill="#b79bff"/>
<g transform="rotate(-6 150 140)"><rect x="34" y="34" width="216" height="212" rx="14" fill="#fff"/><rect x="50" y="50" width="184" height="150" rx="6" fill="#0c2766"/>
<path d="M142 92c-13-11-46-6-46 24 0 32 22 62 38 62 5 0 5-3 8-3s3 3 8 3c16 0 38-30 38-62 0-30-33-35-46-24z" fill="#ff5a45"/><path d="M142 92c0-14 6-24 17-28" fill="none" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path d="M148 80c8-14 24-14 32-8-8 12-22 14-32 8z" fill="#7be08a"/></g>
<rect x="72" y="104" width="54" height="44" rx="6" fill="none" stroke="#fff" stroke-width="6"/><path d="M134 100l20-18M134 152l20 18M64 100L44 82M64 152l-20 18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="284" cy="238" rx="66" ry="24" fill="#0c2459"/><path d="M234 226a50 46 0 0 1 100 0q-50 24-100 0z" fill="#ff5a45"/><path d="M252 206q8-14 24-17" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/></svg>`}
];
