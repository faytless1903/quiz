// Google-Suchen im Monat in Millionen, nur für den Modus Klassisch. Aufbau wie in kategorien.js.
// m:1 zeigt die Zahlen einheitlich als „13,7 Mio.“, s steht unter der Zahl, src ist die Quelle. Jede Kategorie hat genau eine Quelle, damit alle Zahlen vergleichbar sind.
// Quellen (beide aus dem Google Keyword Planner):
//  g-stars: Action Network, The Most Googled Singers, Actors & Athletes / Consoles and Video Games of 2026, weltweit, Durchschnitt über 12 Monate
//  g-apps: Cleanor Labs, Cleanor Search Index (https://cleanor.app/trends), CC BY 4.0, Summe aus 20 Ländern, November 2025 bis Oktober 2026. Geändert: Auswahl, Mittelwert, gerundet
const GOOGLE=[
{id:'g-stars',t:'Stars und Games',s:'Google-Suchen im Monat, weltweit',src:'Google Keyword Planner, ausgewertet von Action Network, 2026',d:`Anne Hathaway|7.5
Ariana Grande|9.1
BTS|20.4
Bad Bunny|11.1
Carlos Alcaraz|6.1
Cristiano Ronaldo|13.6
EA Sports FC 26|2.4
Erling Haaland|6.1
Fortnite|11.1
GTA 5|9.8
GTA 6|18.0
Jacob Elordi|7.5
Jannik Sinner|7.5
Justin Bieber|9.1
KATSEYE|13.6
Kylian Mbappé|6.1
Lamine Yamal|13.6
LeBron James|6.1
Lionel Messi|11.1
Millie Bobby Brown|9.1
Minecraft|45.5
Neymar|9.1
Nintendo Switch|6.1
Nintendo Switch 2|11.1
PS5|21.1
Roblox|101.0
Sadie Sink|6.1
Shakira|11.1
Sydney Sweeney|13.6
Taylor Swift|11.1
Tom Holland|6.1
Zendaya|7.5`},
{id:'g-apps',t:'Apps und Technik',s:'Google-Suchen im Monat, 20 Länder',src:'Cleanor Labs, Cleanor Search Index (cleanor.app/trends), CC BY 4.0, Summe aus 20 Ländern',d:`Adobe Illustrator|0.33
Airtable|0.42
Amazon Photos|0.47
Android Studio|0.4
Binance|1.5
C#|0.13
C++|0.31
Canva|113.7
CapCut|14.2
ChatGPT|779.4
Claude|31.0
Claude Code|2.5
Coinbase|1.1
Copilot AI|1.3
DeepSeek|8.6
Discord|22.0
Dropbox|3.6
Facebook|392.8
Figma|3.3
GIF|2.6
GIMP|0.57
Gemini AI|101.1
GitHub Copilot|0.49
Golang|0.12
Google Drive|25.8
Google Search Console|2.5
Grok|12.8
Instagram|389.3
JPG|0.55
Java|1.3
JavaScript|0.72
Kotlin|0.12
Kraken (Krypto-Börse)|0.94
MediaFire|0.53
Meta AI|3.7
MetaMask|0.38
Midjourney|1.2
Miro|0.98
Mistral|0.38
Netflix|55.6
Nextcloud|0.25
OneDrive|7.7
PDF|3.0
PHP|0.64
PNG|0.64
Perplexity|9.0
Photoshop|1.2
Pinterest|104.0
Power Apps|0.16
Procreate|0.32
Proton Drive|0.13
Python|2.5
Reddit|46.5
Roblox|46.7
SQL|0.55
SVG|0.16
Semrush|0.47
Similarweb|0.21
Snapchat|14.3
Spotify|46.1
TIFF|0.12
Telegram|16.0
Temu|23.9
Terabox|0.6
TikTok|71.1
Twitter|86.2
TypeScript|0.15
VS Code|2.4
Visual Studio|0.44
WeTransfer|9.3
WhatsApp|145.6
Xcode|0.12
YouTube|1012.5
Zapier|0.43
iCloud|9.7
n8n|1.1`}
].map(c=>({q:'Wonach wird öfter gegoogelt?',lo:'seltener',hi:'öfter',u:'Mio.',m:1,...c}));
Object.assign(ICON,{'g-stars':ICON.anim,'g-apps':ICON.technik});
