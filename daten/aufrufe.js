// Wie oft Artikel der deutschen Wikipedia im Monat aufgerufen werden. Durchschnitt Dezember 2025 bis November 2026, auf 100 gerundet.
// Quelle: Wikimedia Pageviews API, nur Aufrufe durch Menschen (agent=user), frei nutzbar unter CC0. Aufbau wie in kategorien.js.
const WIKI=(()=>{
const D={
stars:`50 Cent|15100
Adele|12500
Al Pacino|33600
Angelina Jolie|31100
Anke Engelke|35300
Apache 207|31100
Arnold Schwarzenegger|53800
Barack Obama|31400
Barbara Schöneberger|44400
Bastian Pastewka|24700
Beyoncé|12500
Billie Eilish|25100
Brad Pitt|52300
Bryan Cranston|19300
Bud Spencer|43400
Bushido|49900
Capital Bra|14100
Charlie Chaplin|33500
Christoph Waltz|52000
Clint Eastwood|47900
David Bowie|58200
Dieter Bohlen|50000
Donald Trump|139800
Drake|9200
Dwayne Johnson|35800
Ed Sheeran|19100
Elon Musk|67800
Elvis Presley|60600
Elyas M’Barek|50500
Eminem|30100
Emma Watson|30400
Freddie Mercury|77300
Günther Jauch|33500
Haftbefehl|26600
Hape Kerkeling|52500
Heidi Klum|52600
Helene Fischer|82600
Herbert Grönemeyer|67900
Jan Böhmermann|18700
Jason Statham|43200
Johnny Depp|42600
Joko Winterscheidt|21200
Justin Bieber|24600
Kanye West|17400
Keanu Reeves|45800
Klaas Heufer-Umlauf|22100
Kollegah|15800
Lady Gaga|40000
Leonardo DiCaprio|60700
Madonna|43700
Margot Robbie|31200
Marilyn Monroe|50800
Mario Barth|11800
Matthias Schweighöfer|31100
Michael Jackson|141600
Morgan Freeman|24800
Nena|34100
Otto Waalkes|36400
Paul Walker|27500
Pedro Pascal|32400
Peter Fox|13300
Rihanna|23000
Robert De Niro|40800
Ryan Gosling|44000
Scarlett Johansson|40700
Sido|35500
Snoop Dogg|17600
Stefan Raab|16400
Sydney Sweeney|63800
Sylvester Stallone|60100
Taylor Swift|52200
Terence Hill|53500
Thomas Gottschalk|39300
Til Schweiger|33400
Timothée Chalamet|55400
Tom Cruise|53800
Tom Hanks|41500
Travis Scott|12900
Udo Lindenberg|59800
Vin Diesel|14100
Will Smith|23200
Zendaya|104000`,
film:`Attack on Titan|13100
Avatar (Film)|25100
Babylon Berlin|90400
Barbie (Film)|10800
Better Call Saul|17500
Breaking Bad|36500
Bridgerton|59100
Dark (Serie)|35300
Das Boot (Film)|40700
Der Bachelor|7800
Der Bergdoktor|27200
Der Herr der Ringe|27600
Der Pate|43100
Der Schuh des Manitu|14500
Dexter|25000
Die Simpsons|14100
Die Verurteilten|18000
Dr. House|22100
Dschungelcamp|47200
Dune (Film von 2021)|29900
Eurovision Song Contest|27700
Fack ju Göhte|15500
Family Guy|7500
Fast & Furious|33300
Fight Club|13300
Findet Nemo|5900
Forrest Gump|21000
Friends (Serie)|14800
Game of Thrones|55600
Germany’s Next Topmodel|12200
Gladiator (Film)|24800
Grey’s Anatomy|43300
Gute Zeiten, schlechte Zeiten|30400
Harry Potter|32000
House of the Dragon|52300
How I Met Your Mother|16100
Inception|16100
Interstellar|36400
James Bond|95400
Jurassic Park|20700
Kevin – Allein zu Haus|25900
Let’s Dance|38600
Marvel-Filme (MCU)|53800
Matrix (Film)|20300
Naruto|6000
One Piece|26100
Oppenheimer (Film)|28700
Peaky Blinders|49200
Prison Break|12800
Pulp Fiction|22200
Rick and Morty|8200
Scarface (Film)|9600
Scrubs|26100
Shrek|6600
South Park|9300
SpongeBob Schwammkopf|12500
Squid Game|8700
Star Wars|40300
Stranger Things|136700
Stromberg|26300
Tatort|31300
The Big Bang Theory|23500
The Dark Knight|13300
The Last of Us|19700
The Walking Dead|26200
Titanic (Film)|21400
Two and a Half Men|23500
Vikings (Serie)|20800
Wednesday (Serie)|17200
Wer stiehlt mir die Show?|13600
Wer wird Millionär?|9000`,
marken:`Adidas|18200
Airbus|21300
Aldi|17600
Allianz|6500
Amazon|32300
Apple|17700
Audi|14000
BMW|21000
Boeing|8900
Bosch|10100
Bugatti|11300
Burger King|4500
Call of Duty|13500
ChatGPT|240200
Coca-Cola|11800
Dacia|12500
Deutsche Bahn|17000
Die Sims|2200
Discord|5600
Edeka|22900
Facebook|39000
Ferrari|15200
Ferrero|12700
Fortnite|11100
Google|64300
Grand Theft Auto VI|52000
Grand Theft Auto V|22000
Gucci|5600
Haribo|13100
Ikea|11200
Instagram|23200
Intel|3400
KFC|4000
Kaufland|8500
Lamborghini|16500
League of Legends|5300
Lego|11900
Lidl|15900
Louis Vuitton|4600
Lufthansa|31100
McDonald’s|14800
Mercedes-Benz|15800
Microsoft|10200
Minecraft|23200
Nestlé|12100
Netflix|18900
Nike|9300
Nintendo Switch|8700
Nintendo|10400
Nutella|7300
Nvidia|30800
Opel|17100
OpenAI|14200
PayPal|15800
Pepsi|4100
PlayStation 5|20600
Playmobil|9400
Pokémon|15600
Porsche|17900
Puma (Marke)|8600
Red Bull|11600
Reddit|12900
Rewe|9300
Rheinmetall|16700
Roblox|15200
Rolex|7500
Rossmann|6000
Ryanair|13800
SAP|16900
Samsung|8100
Shein|2900
Siemens|15500
Snapchat|6400
Sony|5300
SpaceX|12800
Spotify|12400
Starbucks|3100
Steam|6900
Super Mario|5300
Temu|7100
Tesla|13100
Tetris|6300
TikTok|15600
Toyota|18700
Twitch|7000
Volkswagen|16200
WhatsApp|16100
World of Warcraft|10100
YouTube|105700
Zalando|8900
dm|12000
eBay|10200
iPhone|15100`,
sport:`1. FC Köln|14400
1. FC Nürnberg|11400
1. FC Union Berlin|14800
Alexander Zverev|158000
Bastian Schweinsteiger|52200
Bayer 04 Leverkusen|13300
Boris Becker|42000
Borussia Dortmund|27200
Borussia Mönchengladbach|14500
Conor McGregor|18600
Cristiano Ronaldo|122500
David Beckham|23600
Dennis Schröder|20200
Diego Maradona|40600
Dirk Nowitzki|13000
Eintracht Frankfurt|19400
Erling Haaland|123600
FC Arsenal|20500
FC Barcelona|19800
FC Bayern München|54400
FC Liverpool|14500
FC Schalke 04|30900
FC St. Pauli|10700
Florian Wirtz|33900
Formel 1|22700
Franz Beckenbauer|37800
Gerd Müller|19200
Hamburger SV|16400
Harry Kane|60200
Hertha BSC|12900
Jamal Musiala|60200
Jannik Sinner|59100
Joachim Löw|25000
Joshua Kimmich|66900
Julian Nagelsmann|102200
Juventus Turin|9100
Jürgen Klopp|132900
Kobe Bryant|16600
Kylian Mbappé|81100
Lamine Yamal|103900
Lando Norris|25000
LeBron James|17200
Lewis Hamilton|30900
Lionel Messi|123700
Lukas Podolski|36500
Luke Littler|30500
Magnus Carlsen|15000
Manchester City|14200
Manchester United|10500
Manuel Neuer|74900
Max Verstappen|33100
Mesut Özil|30700
Michael Jordan|20200
Michael Schumacher|80200
Mike Tyson|24600
Miroslav Klose|35400
Muhammad Ali|24400
Neymar|37300
Niki Lauda|27200
Novak Đoković|34500
Paris Saint-Germain|15700
Pelé|19800
Pep Guardiola|24400
RB Leipzig|16900
Rafael Nadal|23700
Real Madrid|22200
Robert Lewandowski|24800
Roger Federer|27100
SV Werder Bremen|16100
Sebastian Vettel|22100
Steffi Graf|47200
Super Bowl|25800
TSV 1860 München|25500
Thomas Müller|37400
Tiger Woods|9900
Tom Brady|16200
Toni Kroos|23000
Tour de France|16200
UEFA Champions League|56100
Uli Hoeneß|24100
Usain Bolt|12300
VfB Stuttgart|18800
Wladimir Klitschko|37500
Zinédine Zidane|32400
Zlatan Ibrahimović|36200`,
orte:`Amsterdam|16200
Area 51|12200
Argentinien|52700
Australien|48300
Bali|11600
Bangkok|14800
Barcelona (Stadt)|20700
Bayern|61500
Belgien|44600
Berlin|105700
Bodensee|36300
Brandenburger Tor|17900
Brasilien|44400
Bremen|26600
Budapest|17700
Burj Khalifa|19000
China|49000
Chinesische Mauer|16700
Deutschland|283300
Dresden|32200
Dubai|22900
Dänemark|49900
Düsseldorf|30900
Eiffelturm|29200
Europa-Park|11400
Finnland|38600
Frankfurt am Main|44100
Frankreich|69400
Freiheitsstatue|17000
Grand Canyon|5100
Griechenland|33000
Hamburg|56000
Hannover|31600
Helgoland|29200
Ibiza|6800
Indien|46200
Iran|128400
Irland|35100
Island|50700
Israel|56500
Istanbul|21600
Italien|58300
Japan|46900
Kanada|65500
Kolosseum|18600
Kreta|22900
Kroatien|41300
Kölner Dom|26100
Köln|40900
Las Vegas|9900
Leipzig|40900
Liechtenstein|52300
London|29300
Los Angeles|21100
Luxemburg|36200
Machu Picchu|17000
Madrid|15600
Malediven|19300
Mallorca|20500
Malta|47600
Marokko|60900
Matterhorn|25200
Mexiko|34100
Miami|7900
Monaco|26800
Mont Blanc|21000
Mount Everest|34100
München|57700
Neuseeland|36100
New York City|40700
Niagarafälle|9100
Niederlande|52300
Nordrhein-Westfalen|56200
Norwegen|65000
Nürnberg|36900
Paris|30900
Passau|16400
Polen|50500
Portugal|35500
Prag|20900
Regensburg|27700
Rom|25200
Russland|77600
Rügen|13900
Sachsen|35800
Salzburg|24600
Schloss Neuschwanstein|21300
Schweden|45900
Schweiz|98200
Singapur|43500
Sizilien|18900
Spanien|54600
Stuttgart|32400
Sylt|13400
Südafrika|32200
Südkorea|25600
Taj Mahal|19800
Teneriffa|18000
Thailand|26300
Tokio|19100
Türkei|46100
Ukraine|56400
Vatikanstadt|19600
Vereinigte Staaten|121600
Vereinigtes Königreich|58200
Vietnam|33900
Wien|47600
Zugspitze|21100
Zürich|23700
Ägypten|37200
Österreich|92100`,
alltag:`Adventskalender|2600
Albert Einstein|53600
Ananas|7200
Auto|4900
Avocado|15100
Basketball|7600
Bier|7800
Bitcoin|16600
Black Friday|9800
Blauwal|22600
Capybara|30200
Cola (Getränk)|3700
Computer|5500
Currywurst|7000
Darts|6500
Delfin|9900
Diamant|8800
Dinosaurier|16600
Döner Kebab|12000
Eichhörnchen|8700
Elefant|9300
Elektroauto|4500
Espresso|4400
Ethereum|3000
Fahrrad|4300
Flugzeug|4600
Gin|7300
Giraffe|8100
Gold|13900
Golf (Sport)|4000
Halloween|22200
Hamburger|7900
Handball|8700
Honig|5200
Hund|12200
Igel|10300
Internet|10600
Johann Wolfgang von Goethe|42900
Julius Caesar|36700
Jupiter (Planet)|18000
Kaffee|11500
Karneval und Fasching|19800
Kartoffel|13200
Katze|20100
Kleopatra|24400
Koffein|9000
Kreatin|20200
Käse|3800
Künstliche Intelligenz|33200
Lasagne|2700
Leonardo da Vinci|27800
Ludwig van Beethoven|34500
Löwe|16000
Mars (Planet)|16100
Milchstraße|16300
Milch|4300
Mona Lisa|23900
Mond|21100
Monopoly|8000
Muttertag|13700
Napoleon|64200
Neandertaler|16800
Ostern|16800
Pablo Picasso|24700
Pferd|5900
Pinguin|9400
Pizza|12700
Pluto|12500
Poker|13100
Pyramiden von Gizeh|15500
Ramadan|17900
Saturn (Planet)|13400
Schach|13800
Schnitzel|5800
Schokolade|5300
Schwarzes Loch|17500
Silber|7200
Silvester|8500
Skat|7700
Smartphone|6400
Sonne|17900
Spätzle|4200
Sudoku|7500
Sushi|8300
Tee|7800
Tennis|7800
Tiger|13300
Titanic (Schiff)|57300
Tomate|10400
Tutanchamun|15100
Uran|9300
Urknall|9800
Valentinstag|18100
Vincent van Gogh|27500
Vitamin D|8300
Volleyball|5100
Waschbär|22000
Wasser|11500
Weihnachten|12300
Wein|3300
Weißer Hai|11100
Whisky|8900
Wodka|6700
Wolfgang Amadeus Mozart|77500
Wolf|16900
Zucker|6700`
};
const T={wiki:'Alles gemischt',stars:'Stars',film:'Filme und Serien',marken:'Marken und Spiele',sport:'Sport',orte:'Länder und Orte',alltag:'Alltag und Wissen'};
D.wiki=Object.values(D).join('\n');
return Object.keys(T).map(k=>({id:k==='wiki'?k:'w-'+k,t:T[k],q:'Was wird öfter auf Wikipedia aufgerufen?',lo:'seltener',hi:'öfter',u:'',s:'Aufrufe im Monat',src:'Deutsche Wikipedia, Dezember 2025 bis November 2026, gerundet',d:D[k]}));
})();
Object.assign(ICON,{wiki:ICON.flaeche,'w-stars':ICON.anim,'w-film':ICON.filme,'w-marken':ICON.firmen,'w-sport':'<circle cx="24" cy="24" r="18"/><path d="M24 6v36M6 24h36M11 11q12 13 0 26M37 11q-12 13 0 26"/>','w-orte':ICON.berge,'w-alltag':ICON.kcal});
