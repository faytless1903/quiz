// Verschleiert Texte, die nur ein Spieler sehen soll, im gemeinsam verschickten Spielstand.
// Das verhindert zufälliges Mitlesen, ist aber keine echte Verschlüsselung.
const schl=id=>[...new TextEncoder().encode(id+code+'tiefsee')];
const verbergen=(t,id)=>{const k=schl(id);return btoa(String.fromCharCode(...[...new TextEncoder().encode(t)].map((b,i)=>b^k[i%k.length]^(i*31&255))))};
const lesen=(t,id=me)=>{if(t==null)return null;const k=schl(id);return new TextDecoder().decode(Uint8Array.from(atob(t),(c,i)=>c.charCodeAt()^k[i%k.length]^(i*31&255)))};
