// Weltweite Zahlen in Millionen, Aufbau wie in kategorien.js. m:1 zeigt sie einheitlich als „13,7 Mio.“, s steht unter der Zahl, src ist die Quelle.
// google: durchschnittliche Google-Suchen im Monat, Summe aus 20 Ländern, November 2025 bis Oktober 2026.
//   Cleanor Labs, Cleanor Search Index (https://cleanor.app/trends), CC BY 4.0, Google Keyword Planner. Geändert: Auswahl, Mittelwert, gerundet.
// übrige: Aufrufe von Artikeln der englischen Wikipedia, Summe Dezember 2025 bis November 2026. Wikimedia Pageviews API, nur Menschen, CC0.
const WIKI=(()=>{
const G=`Adobe Illustrator|0.33
Airtable|0.42
Amazon Photos|0.47
Android Studio|0.4
Binance|1.5
C#|0.13
C++|0.31
Canva|113.7
CapCut|14.2
ChatGPT|779.4
Claude Code|2.5
Claude|31.0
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
JavaScript|0.72
Java|1.3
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
n8n|1.1`;
const D={
stars:`50 Cent|2.5
Adele|1.7
Al Pacino|3.3
Angelina Jolie|3.7
Arnold Schwarzenegger|4.5
Barack Obama|6.4
Beyoncé|2.6
Billie Eilish|3.4
Brad Pitt|4.7
Bryan Cranston|3.0
Bud Spencer|0.34
Charlie Chaplin|2.9
Christoph Waltz|1.6
Clint Eastwood|5.0
David Bowie|4.1
Donald Trump|19.2
Drake|2.7
Dwayne Johnson|3.8
Ed Sheeran|2.5
Elon Musk|8.7
Elvis Presley|5.2
Eminem|3.3
Emma Watson|2.9
Freddie Mercury|5.0
Heidi Klum|1.8
Jason Statham|3.7
Johnny Depp|3.6
Justin Bieber|3.4
Kanye West|3.8
Keanu Reeves|4.7
Lady Gaga|4.2
Leonardo DiCaprio|4.9
Madonna|5.3
Margot Robbie|3.6
Marilyn Monroe|3.7
Michael Jackson|16.5
Morgan Freeman|2.7
Paul Walker|2.2
Pedro Pascal|3.8
Rihanna|3.3
Robert De Niro|3.8
Ryan Gosling|5.7
Scarlett Johansson|5.3
Snoop Dogg|2.4
Sydney Sweeney|8.2
Sylvester Stallone|5.4
Taylor Swift|6.7
Terence Hill|0.53
Til Schweiger|0.31
Timothée Chalamet|7.9
Tom Cruise|5.4
Tom Hanks|3.5
Travis Scott|2.2
Vin Diesel|1.9
Will Smith|2.5
Zendaya|12.4`,
film:`Attack on Titan|1.4
Avatar (Film)|4.1
Babylon Berlin|0.47
Barbie (Film)|1.3
Better Call Saul|2.0
Breaking Bad|2.9
Bridgerton|4.9
Dark (Serie)|1.8
Das Boot (Film)|0.4
Der Herr der Ringe|1.5
Der Pate|2.5
Dexter|1.6
Die Simpsons|2.0
Die Verurteilten|2.1
Dr. House|1.6
Dune (Film von 2021)|2.4
Eurovision Song Contest|1.1
Family Guy|1.4
Fast & Furious|2.4
Fight Club|1.3
Findet Nemo|0.78
Forrest Gump|1.5
Friends (Serie)|1.7
Game of Thrones|3.6
Gladiator (Film)|1.6
Grey’s Anatomy|2.7
Harry Potter|2.4
House of the Dragon|5.5
How I Met Your Mother|1.0
Inception|2.0
Interstellar|4.1
James Bond|0.59
Jurassic Park|1.7
Kevin – Allein zu Haus|1.9
Marvel-Filme (MCU)|3.8
Matrix (Film)|1.6
Naruto|0.94
One Piece|2.3
Oppenheimer (Film)|3.5
Peaky Blinders|0.97
Prison Break|0.77
Pulp Fiction|1.7
Rick and Morty|1.5
Scarface (Film)|1.2
Shrek|1.1
South Park|1.7
SpongeBob Schwammkopf|1.6
Squid Game|1.1
Star Wars|2.3
Stranger Things|9.3
The Big Bang Theory|2.3
The Dark Knight|2.1
The Last of Us|1.8
The Walking Dead|2.1
Titanic (Film)|2.3
Two and a Half Men|1.2
Vikings (Serie)|0.81
Wednesday (Serie)|1.4`,
marken:`Adidas|0.8
Airbus|0.88
Aldi|0.73
Amazon|2.2
Apple|2.3
BMW|1.0
Boeing|0.71
Bosch|0.34
Bugatti|0.59
Burger King|0.53
Call of Duty|2.3
ChatGPT|29.0
Coca-Cola|1.3
Discord|1.2
Facebook|7.2
Ferrari|0.78
Fortnite|0.86
Google|2.8
Grand Theft Auto VI|8.5
Grand Theft Auto V|3.8
Gucci|0.5
Ikea|0.59
Instagram|12.1
Intel|0.52
KFC|0.68
Lamborghini|0.72
League of Legends|0.56
Lidl|0.4
Louis Vuitton|0.49
Lufthansa|0.7
McDonald’s|1.4
Mercedes-Benz|0.78
Microsoft|1.9
Minecraft|2.5
Nestlé|0.76
Netflix|2.8
Nike|0.87
Nintendo Switch|1.1
Nintendo|1.2
Nutella|0.3
Nvidia|3.7
Opel|0.36
OpenAI|2.7
PayPal|0.82
Pepsi|0.56
PlayStation 5|1.7
Pokémon|1.5
Porsche|0.65
Puma (Marke)|0.4
Red Bull|0.84
Reddit|2.1
Roblox|5.3
Rolex|0.42
Ryanair|0.84
SAP|0.45
Samsung|0.85
Shein|0.43
Siemens|0.47
Snapchat|2.1
Sony|0.84
SpaceX|1.6
Spotify|1.3
Starbucks|0.77
Steam|0.7
Super Mario|0.65
Temu|0.54
Tesla|1.4
Tetris|0.64
TikTok|3.8
Toyota|0.96
Twitch|0.98
Volkswagen|0.72
WhatsApp|5.0
World of Warcraft|0.79
YouTube|16.3
eBay|0.84
iPhone|1.3`,
sport:`1. FC Union Berlin|0.32
Alexander Zverev|4.8
Bastian Schweinsteiger|0.48
Bayer 04 Leverkusen|0.85
Boris Becker|0.54
Borussia Dortmund|1.4
Borussia Mönchengladbach|0.48
Conor McGregor|3.5
Cristiano Ronaldo|15.5
David Beckham|4.1
Dennis Schröder|0.56
Diego Maradona|3.9
Dirk Nowitzki|0.72
Eintracht Frankfurt|0.43
Erling Haaland|13.5
FC Arsenal|4.6
FC Barcelona|4.0
FC Bayern München|2.3
FC Liverpool|3.2
FC Schalke 04|0.61
FC St. Pauli|0.4
Florian Wirtz|0.85
Formel 1|2.2
Franz Beckenbauer|0.71
Gerd Müller|0.55
Hamburger SV|0.44
Harry Kane|7.8
Jamal Musiala|1.2
Jannik Sinner|4.5
Joachim Löw|0.36
Joshua Kimmich|0.62
Julian Nagelsmann|1.0
Jürgen Klopp|1.7
Kobe Bryant|3.1
Kylian Mbappé|10.1
Lamine Yamal|11.5
Lando Norris|2.9
LeBron James|6.8
Lewis Hamilton|4.9
Lionel Messi|15.3
Lukas Podolski|0.55
Luke Littler|1.6
Magnus Carlsen|1.6
Manchester City|4.0
Manchester United|4.7
Manuel Neuer|1.5
Max Verstappen|3.0
Mesut Özil|0.99
Michael Jordan|4.3
Michael Schumacher|2.6
Mike Tyson|3.5
Miroslav Klose|1.0
Muhammad Ali|3.5
Neymar|5.4
Niki Lauda|1.3
Novak Đoković|4.1
Pelé|3.1
Pep Guardiola|3.3
RB Leipzig|0.67
Rafael Nadal|2.5
Real Madrid|4.6
Robert Lewandowski|2.6
Roger Federer|2.4
SV Werder Bremen|0.3
Sebastian Vettel|0.78
Steffi Graf|1.2
Super Bowl|1.9
Thomas Müller|1.1
Tiger Woods|3.0
Tom Brady|3.9
Toni Kroos|0.68
Tour de France|0.53
UEFA Champions League|5.6
Usain Bolt|1.3
VfB Stuttgart|0.43
Wladimir Klitschko|3.6
Zinédine Zidane|3.6
Zlatan Ibrahimović|4.4`,
orte:`Amsterdam|1.1
Area 51|1.5
Argentinien|3.8
Australien|4.5
Bangkok|0.93
Barcelona (Stadt)|1.1
Bayern|0.88
Belgien|2.2
Berlin|1.7
Brandenburger Tor|0.33
Brasilien|3.5
Budapest|1.0
Burj Khalifa|1.6
China|4.7
Chinesische Mauer|1.4
Deutschland|4.1
Dresden|0.46
Dubai|1.8
Dänemark|2.1
Düsseldorf|0.4
Eiffelturm|1.4
Finnland|1.9
Frankfurt am Main|0.59
Frankreich|3.5
Freiheitsstatue|1.4
Grand Canyon|0.5
Griechenland|1.9
Hamburg|0.71
Hannover|0.32
Ibiza|0.51
Indien|6.2
Iran|8.5
Irland|1.7
Island|2.0
Israel|5.1
Istanbul|1.3
Italien|2.7
Japan|4.2
Kanada|4.5
Kolosseum|1.2
Kreta|0.73
Kroatien|2.3
Kölner Dom|0.73
Köln|0.69
Las Vegas|1.1
Leipzig|0.44
Liechtenstein|1.7
London|2.7
Los Angeles|2.5
Luxemburg|1.6
Machu Picchu|1.2
Madrid|0.94
Malediven|1.8
Mallorca|0.61
Malta|2.3
Marokko|3.1
Matterhorn|0.46
Mexiko|3.2
Miami|1.1
Monaco|2.4
Mont Blanc|0.51
Mount Everest|2.1
München|0.85
Neuseeland|2.9
New York City|4.5
Niagarafälle|0.62
Niederlande|3.1
Nordrhein-Westfalen|0.5
Norwegen|2.7
Nürnberg|0.76
Paris|1.8
Polen|2.6
Portugal|2.4
Prag|1.2
Rom|1.4
Russland|4.2
Sachsen|0.38
Salzburg|0.41
Schloss Neuschwanstein|0.8
Schweden|2.5
Schweiz|2.7
Singapur|3.9
Spanien|3.7
Stuttgart|0.43
Südafrika|2.8
Südkorea|2.3
Taj Mahal|1.5
Teneriffa|0.64
Thailand|2.2
Türkei|3.6
Ukraine|2.5
Vatikanstadt|1.4
Vereinigte Staaten|13.2
Vereinigtes Königreich|6.8
Vietnam|2.5
Wien|1.1
Zürich|0.5
Ägypten|2.4
Österreich|1.9`,
alltag:`Albert Einstein|4.3
Ananas|0.52
Auto|0.57
Avocado|0.63
Basketball|0.98
Bier|0.34
Bitcoin|1.3
Black Friday|0.52
Blauwal|0.86
Capybara|1.3
Computer|1.1
Diamant|0.49
Dinosaurier|1.4
Döner Kebab|0.4
Flugzeug|0.37
Gin|0.36
Giraffe|0.68
Gold|0.86
Golf (Sport)|0.3
Halloween|1.4
Hamburger|0.61
Honig|0.34
Hund|2.0
Internet|1.5
Johann Wolfgang von Goethe|0.68
Julius Caesar|2.7
Kaffee|0.63
Karneval und Fasching|0.33
Kartoffel|0.67
Katze|3.5
Kleopatra|8.9
Koffein|0.58
Kreatin|0.5
Käse|0.48
Künstliche Intelligenz|4.4
Leonardo da Vinci|2.0
Ludwig van Beethoven|1.4
Löwe|1.3
Mars (Planet)|1.2
Milchstraße|1.2
Milch|0.34
Mona Lisa|1.8
Mond|2.2
Monopoly|0.6
Muttertag|1.0
Napoleon|4.1
Neandertaler|1.1
Ostern|1.0
Pablo Picasso|1.7
Pferd|0.99
Pinguin|0.78
Pizza|0.58
Pluto|1.2
Poker|0.38
Ramadan|1.6
Schach|1.1
Schokolade|0.52
Schwarzes Loch|1.9
Silber|0.53
Silvester|0.53
Smartphone|0.42
Sonne|2.3
Sudoku|0.55
Sushi|0.55
Tee|0.49
Tennis|0.4
Tiger|1.2
Titanic (Schiff)|2.6
Tomate|0.63
Tutanchamun|1.2
Uran|0.49
Urknall|0.91
Valentinstag|1.2
Vincent van Gogh|2.0
Vitamin D|0.32
Volleyball|0.49
Waschbär|0.97
Wasser|0.88
Weihnachten|1.1
Weißer Hai|0.82
Whisky|0.35
Wodka|0.43
Wolfgang Amadeus Mozart|2.5
Wolf|1.0
Zucker|0.37`
};
const T={wiki:'Wikipedia gemischt',stars:'Stars',film:'Filme und Serien',marken:'Marken und Spiele',sport:'Sport',orte:'Länder und Orte',alltag:'Alltag und Wissen'};
D.wiki=Object.values(D).join('\n');
return [{id:'google',t:'Google-Suchen',q:'Was wird weltweit öfter gegoogelt?',lo:'seltener',hi:'öfter',u:'Mio.',m:1,s:'Google-Suchen im Monat',src:'Cleanor Labs, Cleanor Search Index (cleanor.app/trends), CC BY 4.0, Summe aus 20 Ländern',d:G},
 ...Object.keys(T).map(k=>({id:k==='wiki'?k:'w-'+k,t:T[k],q:'Was wird weltweit öfter auf Wikipedia aufgerufen?',lo:'seltener',hi:'öfter',u:'Mio.',m:1,s:'Aufrufe im Jahr',src:'Englische Wikipedia, Dezember 2025 bis November 2026',d:D[k]}))];
})();
Object.assign(ICON,{google:'<circle cx="21" cy="21" r="13"/><path d="M31 31l11 11"/>',wiki:ICON.flaeche,'w-stars':ICON.anim,'w-film':ICON.filme,'w-marken':ICON.firmen,'w-sport':'<circle cx="24" cy="24" r="18"/><path d="M24 6v36M6 24h36M11 11q12 13 0 26M37 11q-12 13 0 26"/>','w-orte':ICON.berge,'w-alltag':ICON.kcal});
