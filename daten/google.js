// Google-Suchen im Monat in Millionen, nur für den Modus Klassisch. Zeilen wie in kategorien.js: "Name|Wert".
// Quelle: Google Keyword Planner über KWScanner, weltweit, Durchschnitt der letzten 12 Monate, abgefragt am 28.12.2026.
// Google rundet auf Stufen, deshalb haben viele Begriffe denselben Wert. m:1 zeigt die Zahlen einheitlich als „13,7 Mio.“.
// GESUCHT: Suchbegriff, wo er vom angezeigten Namen abweicht. Er steht im Spiel unter dem Namen.
const GESUCHT={"The Beatles": "beatles", "Novak Đoković": "novak djokovic", "FC Bayern München": "bayern munich", "Paris Saint-Germain": "psg", "Juventus Turin": "juventus", "AC Mailand": "ac milan", "Inter Mailand": "inter milan", "Formel 1": "formula 1", "Los Angeles Lakers": "lakers", "Die Simpsons": "the simpsons", "Dr. House": "house md", "Vikings (Serie)": "vikings series", "Haus des Geldes": "money heist", "Fast & Furious": "fast and furious", "Der Pate": "the godfather", "Matrix": "the matrix", "Der Herr der Ringe": "lord of the rings", "Die Verurteilten": "the shawshank redemption", "Findet Nemo": "finding nemo", "Der König der Löwen": "the lion king", "Die Eiskönigin": "frozen", "Kevin – Allein zu Haus": "home alone", "Fluch der Karibik": "pirates of the caribbean", "Booking.com": "booking", "Omega": "omega watch", "Die Sims 4": "sims 4", "Schach": "chess", "Drohne": "drone", "3D-Drucker": "3d printer", "Deutschland": "germany", "Österreich": "austria", "Schweiz": "switzerland", "Frankreich": "france", "Italien": "italy", "Spanien": "spain", "Griechenland": "greece", "Türkei": "turkey country", "Kroatien": "croatia", "Polen": "poland", "Niederlande": "netherlands", "Belgien": "belgium", "Dänemark": "denmark", "Norwegen": "norway", "Schweden": "sweden", "Finnland": "finland", "Island": "iceland", "Irland": "ireland", "Kanada": "canada", "Mexiko": "mexico", "Brasilien": "brazil", "Argentinien": "argentina", "Südkorea": "south korea", "Nordkorea": "north korea", "Indien": "india", "Indonesien": "indonesia", "Philippinen": "philippines", "Australien": "australia", "Neuseeland": "new zealand", "Ägypten": "egypt", "Marokko": "morocco", "Südafrika": "south africa", "Kenia": "kenya", "Zypern": "cyprus", "Malediven": "maldives", "Teneriffa": "tenerife", "Kreta": "crete", "Sizilien": "sicily", "Santorin": "santorini", "München": "munich", "Köln": "cologne germany", "Wien": "vienna", "Rom": "rome", "Venedig": "venice", "Mailand": "milan", "Lissabon": "lisbon", "Prag": "prague", "Kopenhagen": "copenhagen", "Tokio": "tokyo", "Singapur": "singapore", "Kapstadt": "cape town", "Eiffelturm": "eiffel tower", "Schloss Neuschwanstein": "neuschwanstein castle", "Brandenburger Tor": "brandenburg gate", "Chinesische Mauer": "great wall of china", "Kolosseum": "colosseum", "Freiheitsstatue": "statue of liberty", "Niagarafälle": "niagara falls", "Bermudadreieck": "bermuda triangle", "Döner": "doner kebab", "Lasagne": "lasagna", "Pommes": "french fries", "Pfannkuchen": "pancakes", "Käsekuchen": "cheesecake", "Eis": "ice cream", "Schokolade": "chocolate", "Banane": "banana", "Erdbeere": "strawberry", "Kartoffel": "potato", "Kaffee": "coffee", "Tee": "tea", "Bier": "beer", "Wein": "wine", "Wodka": "vodka", "Whisky": "whiskey", "Kreatin": "creatine", "Hund": "dog", "Katze": "cat", "Dackel": "dachshund", "Mops": "pug", "Pferd": "horse", "Löwe": "lion", "Elefant": "elephant", "Pinguin": "penguin", "Delfin": "dolphin", "Blauwal": "blue whale", "Weißer Hai": "great white shark", "Eichhörnchen": "squirrel", "Waschbär": "raccoon", "Faultier": "sloth", "Sonne": "sun", "Mond": "moon", "Schwarzes Loch": "black hole", "Fitnessstudio": "gym", "Fahrrad": "bicycle", "Auto": "car", "Motorrad": "motorcycle", "Künstliche Intelligenz": "artificial intelligence", "Kopfhörer": "headphones", "Kaffeemaschine": "coffee machine", "Staubsauger": "vacuum cleaner", "Matratze": "mattress", "Parfüm": "perfume", "Sneaker": "sneakers", "Weihnachten": "christmas", "Ostern": "easter", "Silvester": "new years eve", "Muttertag": "mothers day", "Valentinstag": "valentines day", "Horoskop": "horoscope", "Wetter": "weather", "Übersetzer": "translator", "Taschenrechner": "calculator", "Nachrichten": "news", "Dinosaurier": "dinosaur", "Titanic (Schiff)": "titanic ship", "Tutanchamun": "tutankhamun", "Kleopatra": "cleopatra", "Vincent van Gogh": "van gogh", "Pablo Picasso": "picasso"};
const GOOGLE=(()=>{
const D={
stars:["Stars",`50 Cent|1.2
ABBA|1.0
AC/DC|1.0
Adele|1.2
Al Pacino|2.2
Ana de Armas|3.4
Angelina Jolie|3.4
Apache 207|0.09
Ariana Grande|6.1
Arnold Schwarzenegger|2.7
BTS|7.5
Bad Bunny|6.1
Beyoncé|1.8
Bill Gates|1.5
Billie Eilish|5.0
Blackpink|1.8
Brad Pitt|5.0
Bruce Lee|1.8
Bruno Mars|2.7
Bryan Cranston|1.5
Bud Spencer|0.45
Bushido|0.3
Capital Bra|0.07
Cardi B|1.8
Charlie Chaplin|1.2
Chris Hemsworth|2.7
Christoph Waltz|0.82
Clint Eastwood|2.7
Coldplay|0.67
David Bowie|1.8
Dieter Bohlen|0.37
Drake|2.2
Dua Lipa|4.1
Dwayne Johnson|1.8
Ed Sheeran|2.2
Elon Musk|5.0
Elvis Presley|2.7
Eminem|2.2
Emma Watson|3.4
Freddie Mercury|2.2
Harry Styles|3.4
Heidi Klum|1.8
Helene Fischer|0.82
IShowSpeed|1.5
Jackie Chan|2.2
Jason Statham|3.4
Jeff Bezos|1.2
Jenna Ortega|2.7
Jennifer Aniston|2.7
Jennifer Lawrence|4.1
Jennifer Lopez|3.4
Joe Rogan|0.67
Johnny Depp|3.4
Justin Bieber|4.1
Kai Cenat|0.82
Kanye West|2.2
Katy Perry|2.2
Keanu Reeves|2.7
Kendrick Lamar|1.0
Kim Kardashian|4.1
Kylie Jenner|3.4
Lady Gaga|2.7
Leonardo DiCaprio|4.1
Linkin Park|1.2
Madonna|3.4
Margot Robbie|4.1
Marilyn Monroe|2.7
Mark Zuckerberg|1.2
Megan Fox|5.0
Metallica|1.2
Michael Jackson|13.6
Miley Cyrus|2.7
Millie Bobby Brown|7.5
Morgan Freeman|1.8
MrBeast|1.2
Nicki Minaj|2.7
Olivia Rodrigo|4.1
Paris Hilton|1.2
Paul Walker|1.8
Pedro Pascal|2.7
PewDiePie|0.3
Post Malone|1.0
Queen (Band)|0.07
Rammstein|0.67
Rihanna|2.7
Robert De Niro|2.2
Robert Downey Jr.|1.8
Ryan Gosling|4.1
Ryan Reynolds|2.7
Sabrina Carpenter|5.0
Scarlett Johansson|4.1
Selena Gomez|3.4
Shakira|6.1
Sido|0.17
Snoop Dogg|1.5
Steve Jobs|1.5
Sydney Sweeney|13.6
Sylvester Stallone|2.7
Taylor Swift|7.5
The Beatles|0.67
The Weeknd|1.8
Til Schweiger|0.25
Timothée Chalamet|2.7
Tom Cruise|4.1
Tom Hanks|2.2
Tom Holland|6.1
Travis Scott|1.8
Vin Diesel|1.5
Will Smith|1.8
Zendaya|7.5`],
sport:["Sport",`AC Mailand|7.5
Alexander Zverev|4.1
Bastian Schweinsteiger|0.25
Bayer Leverkusen|1.2
Boris Becker|0.3
Borussia Dortmund|4.1
Bundesliga|20.4
Carlos Alcaraz|6.1
Champions League|45.5
Charles Leclerc|2.2
Chicago Bulls|1.2
Conor McGregor|2.2
Cristiano Ronaldo|11.1
David Beckham|1.8
Diego Maradona|0.55
Dirk Nowitzki|0.2
Eintracht Frankfurt|2.2
Erling Haaland|6.1
FC Arsenal|37.2
FC Barcelona|30.4
FC Bayern München|7.5
FC Chelsea|16.6
FC Liverpool|5.0
Florian Wirtz|0.67
Formel 1|30.4
Franz Beckenbauer|0.2
Galatasaray|37.2
Hamburger SV|1.0
Harry Kane|5.0
Inter Mailand|5.0
Jamal Musiala|1.0
Jannik Sinner|7.5
John Cena|3.4
Joshua Kimmich|0.45
Jude Bellingham|5.0
Juventus Turin|9.1
Jürgen Klopp|0.37
Kevin De Bruyne|1.0
Kobe Bryant|1.5
Kylian Mbappé|5.0
Lamine Yamal|11.1
Lando Norris|1.8
LeBron James|6.1
Lewis Hamilton|3.4
Lionel Messi|7.5
Los Angeles Lakers|11.1
Luka Modrić|1.5
Luke Littler|0.67
Magnus Carlsen|0.67
Manchester City|24.9
Manchester United|30.4
Manuel Neuer|1.2
Max Verstappen|4.1
Mesut Özil|0.2
Michael Jordan|2.2
Michael Schumacher|1.5
Mike Tyson|1.5
Miroslav Klose|0.25
Mohamed Salah|1.8
Muhammad Ali|1.5
NBA|83.1
NFL|55.6
Neymar|7.5
Novak Đoković|4.1
Paris Saint-Germain|24.9
Patrick Mahomes|1.0
Pelé|1.8
Pep Guardiola|1.5
Premier League|83.1
RB Leipzig|2.2
Rafael Nadal|0.67
Real Madrid|83.1
Robert Lewandowski|1.2
Roger Federer|0.67
Ronaldinho|2.7
Schalke 04|0.45
Sebastian Vettel|0.25
Serena Williams|1.5
Shaquille O’Neal|0.67
Simone Biles|0.67
Steffi Graf|0.55
Stephen Curry|1.8
Super Bowl|6.1
Thomas Müller|0.25
Tiger Woods|1.5
Tom Brady|1.5
Toni Kroos|0.55
Tour de France|1.5
UFC|30.4
Usain Bolt|0.67
VfB Stuttgart|2.7
Vinícius Júnior|0.37
Wimbledon|9.1
Zinédine Zidane|0.55
Zlatan Ibrahimović|0.45`],
film:["Filme und Serien",`Avatar|6.1
Barbie|2.2
Batman|2.7
Better Call Saul|1.5
Black Mirror|1.0
Breaking Bad|4.1
Bridgerton|4.1
Deadpool|1.8
Death Note|1.5
Demon Slayer|2.7
Der Herr der Ringe|1.5
Der König der Löwen|0.3
Der Pate|1.2
Dexter|3.4
Die Eiskönigin|1.5
Die Simpsons|0.55
Die Verurteilten|0.67
Dr. House|0.37
Dragon Ball|1.5
Dune|1.8
Eurovision|0.55
Fallout|2.7
Family Guy|1.0
Fast & Furious|1.8
Fight Club|1.5
Findet Nemo|0.37
Fluch der Karibik|1.5
Forrest Gump|1.8
Game of Thrones|6.1
Gladiator|1.2
Grey’s Anatomy|0.67
Harry Potter|6.1
Haus des Geldes|1.0
House of the Dragon|2.7
How I Met Your Mother|1.2
Hunger Games|2.2
Inception|1.8
Interstellar|3.4
Iron Man|2.7
James Bond|2.2
John Wick|1.8
Joker|1.8
Jujutsu Kaisen|4.1
Jurassic Park|1.8
Kevin – Allein zu Haus|1.5
Kung Fu Panda|1.2
Lucifer|1.5
Marvel|1.5
Matrix|0.55
Minions|2.7
Mission Impossible|1.0
Narcos|0.67
Naruto|4.1
One Piece|6.1
Oppenheimer|1.8
Peaky Blinders|4.1
Prison Break|1.8
Pulp Fiction|1.5
Rick and Morty|1.5
Rocky|1.0
Scarface|1.5
Sherlock|0.67
Shrek|3.4
South Park|2.7
Spider-Man|9.1
SpongeBob|3.4
Squid Game|1.8
Star Wars|2.2
Stranger Things|20.4
Superman|2.7
Terminator|1.2
The Big Bang Theory|1.0
The Boys|5.0
The Dark Knight|1.0
The Last of Us|2.2
The Mandalorian|0.37
The Office|1.8
The Walking Dead|2.2
The Witcher|1.0
Titanic|2.7
Top Gun|1.2
Toy Story|2.2
Transformers|2.2
Twilight|2.2
Two and a Half Men|0.67
Vikings (Serie)|0.3`],
marken:["Marken und Firmen",`AMD|1.5
Adidas|20.4
Airbnb|45.5
Airbus|0.82
Aldi|30.4
AliExpress|20.4
Allianz|2.2
Amazon|414.0
Apple|24.9
Audi|4.1
BMW|9.1
Balenciaga|2.2
Boeing|0.67
Booking.com|37.2
Bosch|1.8
Bugatti|1.5
Burger King|30.4
Chanel|4.1
ChatGPT|1120.0
Claude|55.6
Coca-Cola|3.4
Costco|30.4
Crocs|9.1
DHL|9.1
Dacia|1.8
Deutsche Bahn|5.0
Dior|4.1
Discord|37.2
Disney Plus|13.6
Domino’s|13.6
Dunkin’|6.1
Dyson|5.0
Edeka|2.2
Emirates|5.0
Facebook|618.0
Fanta|0.45
FedEx|9.1
Ferrari|3.4
FlixBus|7.5
Ford|4.1
GoPro|1.5
Google|414.0
Gucci|3.4
H&M|2.2
Haribo|0.55
Harley-Davidson|2.7
Honda|7.5
Huawei|3.4
Hyundai|6.1
Ikea|45.5
Instagram|506.0
Intel|1.0
KFC|24.9
Kaufland|6.1
Kinder Bueno|0.67
Lamborghini|4.1
Lego|13.6
Levi’s|4.1
Lidl|55.6
LinkedIn|55.6
Louis Vuitton|7.5
Lufthansa|4.1
Mastercard|1.0
McDonald’s|101.0
Mercedes-Benz|3.4
Microsoft|13.6
Milka|0.45
NASA|2.7
Nestlé|1.0
Netflix|83.1
New Balance|13.6
Nike|20.4
Nokia|1.5
Nutella|1.2
Nvidia|4.1
Omega|0.67
Opel|1.2
OpenAI|7.5
Oreo|0.82
PayPal|20.4
Pepsi|0.82
Pinterest|151.0
Pizza Hut|16.6
Playmobil|0.82
Porsche|6.1
Prada|1.8
Primark|16.6
Puma|9.1
Red Bull|2.2
Reddit|55.6
Rewe|9.1
Rolex|4.1
Ryanair|20.4
SAP|1.5
Samsung|16.6
Sephora|16.6
Shein|45.5
Siemens|1.2
Snapchat|20.4
Sony|2.7
SpaceX|2.7
Spotify|68.0
Starbucks|37.2
Subway|20.4
Temu|37.2
Tesla|7.5
TikTok|151.0
Tinder|9.1
Toyota|11.1
Twitch|30.4
Uber|7.5
Vans|5.0
Visa|1.5
Volkswagen|9.1
Volvo|2.7
Walmart|68.0
WhatsApp|226.0
Wikipedia|11.1
Xiaomi|7.5
YouTube|1380.0
Zalando|20.4
Zara|37.2
eBay|55.6`],
games:["Games und Technik",`3D-Drucker|2.2
AirPods|6.1
Alexa|1.8
Among Us|2.7
Animal Crossing|0.67
Apex Legends|0.45
Apple Watch|7.5
Assassin’s Creed|0.07
Bluetooth|1.8
Brawl Stars|4.1
Call of Duty|1.8
Candy Crush|0.82
Canva|185.0
Clash Royale|2.7
Clash of Clans|1.2
Counter-Strike 2|0.3
Cyberpunk 2077|1.2
Die Sims 4|0.45
Dota 2|0.45
Drohne|1.8
Elden Ring|1.2
Excel|5.0
Fall Guys|0.55
Fire TV Stick|0.45
Fortnite|6.1
GTA 5|2.7
GTA 6|7.5
Genshin Impact|1.5
Gmail|338.0
God of War|1.2
Google Maps|185.0
Google Translate|277.0
Hogwarts Legacy|1.0
Kindle|3.4
League of Legends|1.8
MacBook|5.0
Mario Kart|0.55
Minecraft|24.9
Nintendo Switch|5.0
Overwatch 2|0.17
PS4|1.8
PS5|9.1
PUBG|1.5
Pac-Man|6.1
Photoshop|1.8
Pokémon Go|1.2
Pokémon|7.5
PowerPoint|5.0
Red Dead Redemption 2|1.5
Resident Evil|3.4
Roblox|83.1
Rocket League|1.0
Samsung Galaxy|5.0
Schach|11.1
Skyrim|0.55
Solitaire|24.9
Steam Deck|2.2
Steam|20.4
Sudoku|13.6
Super Mario|1.0
Tetris|3.4
The Witcher 3|0.25
Valorant|4.1
WLAN|2.2
Windows 11|3.4
Wordle|124.0
World of Warcraft|1.0
Xbox|7.5
Zelda|1.0
iPad|7.5
iPhone|16.6`],
orte:["Länder und Orte",`Amsterdam|2.7
Area 51|0.82
Argentinien|9.1
Australien|5.0
Bali|2.7
Bangkok|1.8
Barcelona|55.6
Belgien|1.2
Berlin|2.2
Bermudadreieck|0.55
Big Ben|1.8
Brandenburger Tor|0.3
Brasilien|2.7
Budapest|2.2
Burj Khalifa|1.8
Chicago|2.7
China|4.1
Chinesische Mauer|0.45
Deutschland|2.2
Disneyland|1.8
Dubai|5.0
Dänemark|1.0
Eiffelturm|2.2
Europa-Park|0.82
Finnland|1.0
Frankfurt|1.2
Frankreich|3.4
Freiheitsstatue|1.2
Grand Canyon|1.0
Griechenland|1.5
Hamburg|1.5
Hawaii|1.8
Hongkong|2.2
Ibiza|1.5
Indien|9.1
Indonesien|3.4
Irland|1.5
Island|2.7
Istanbul|2.7
Italien|2.2
Japan|3.4
Kanada|4.1
Kapstadt|0.82
Kenia|1.0
Kolosseum|1.5
Kopenhagen|1.0
Kreta|0.45
Kroatien|1.5
Köln|0.14
Las Vegas|1.8
Lissabon|0.67
London|2.7
Los Angeles|2.2
Machu Picchu|1.5
Madrid|5.0
Mailand|6.1
Malediven|1.8
Mallorca|1.5
Malta|3.4
Marokko|2.2
Mexiko|5.0
Miami|2.2
Mount Everest|1.5
München|0.82
Neuseeland|2.2
New York|3.4
Niagarafälle|1.2
Niederlande|1.5
Nordkorea|1.2
Norwegen|1.8
Oktoberfest|1.0
Paris|5.0
Passau|0.37
Philippinen|2.7
Polen|1.2
Portugal|9.1
Prag|1.2
Rio de Janeiro|1.5
Rom|1.2
San Francisco|2.2
Santorin|1.2
Schloss Neuschwanstein|0.37
Schweden|1.2
Schweiz|3.4
Singapur|4.1
Sizilien|0.55
Spanien|2.7
Stockholm|1.0
Stonehenge|1.0
Sydney|1.2
Südafrika|1.5
Südkorea|1.2
Taj Mahal|2.2
Teneriffa|1.5
Thailand|2.7
Tokio|1.8
Türkei|2.2
Venedig|1.0
Vietnam|3.4
Wien|1.0
Yellowstone|3.4
Zypern|1.2
Zürich|1.2
Ägypten|2.2
Österreich|1.5`],
alltag:["Alltag und Wissen",`Airfryer|4.1
Albert Einstein|1.8
Aperol Spritz|1.2
Auto|7.5
Avocado|1.5
Axolotl|2.7
Banane|2.2
Basketball|2.7
Beethoven|0.82
Bier|1.2
Black Friday|3.4
Blauwal|0.55
Bowling|1.8
Burger|3.4
Cappuccino|1.0
Capybara|4.1
Dackel|1.5
Delfin|1.5
Dinosaurier|6.1
Donuts|1.8
Döner|0.55
Eichhörnchen|1.0
Eis|5.0
Elefant|2.2
Erdbeere|1.8
Espresso|0.67
Fahrrad|1.0
Faultier|0.67
Fitnessstudio|7.5
Gin|0.82
Giraffe|1.2
Golden Retriever|3.4
Golf|2.7
Halloween|4.1
Horoskop|3.4
Hund|7.5
Julius Caesar|0.55
Kaffeemaschine|0.82
Kaffee|30.4
Kartoffel|1.0
Katze|13.6
Kleopatra|1.2
Kopfhörer|1.8
Kreatin|3.4
Käsekuchen|1.8
Künstliche Intelligenz|1.5
Laptop|4.1
Lasagne|1.0
Leonardo da Vinci|1.5
Löwe|4.1
Magnesium|1.8
Mars (Planet)|0.09
Matcha|3.4
Matratze|1.2
Mona Lisa|1.8
Mond|1.8
Monopoly|1.5
Mops|1.2
Motorrad|1.2
Mozart|1.0
Muttertag|5.0
Nachrichten|55.6
Napoleon|1.8
Ostern|1.0
Pablo Picasso|1.5
Parfüm|2.2
Pasta|2.2
Pfannkuchen|1.8
Pferd|1.8
Pinguin|1.8
Pizza|13.6
Poker|1.2
Pommes|0.45
Protein|1.2
Ramadan|1.2
Ramen|4.1
Schnitzel|0.67
Schokolade|3.4
Schwarzes Loch|1.0
Shakespeare|1.0
Silvester|5.0
Sneaker|1.8
Sonne|2.2
Staubsauger|0.82
Steak|1.8
Sushi|9.1
Tacos|4.1
Taschenrechner|55.6
Tattoo|1.8
Tee|1.8
Tennis|4.1
Tiger|3.4
Tiramisu|2.7
Titanic (Schiff)|0.17
Tutanchamun|0.25
Uno|1.5
Valentinstag|4.1
Vincent van Gogh|1.2
Vitamin D|1.8
Volleyball|1.5
Waschbär|0.67
Weihnachten|2.7
Wein|1.0
Weißer Hai|0.45
Wetter|506.0
Whisky|0.55
Wodka|1.2
Wolf|2.7
Yoga|1.5
Übersetzer|13.6`]
};
return [['google','Alles gemischt',Object.values(D).map(x=>x[1]).join('\n')],...Object.keys(D).map(k=>['g-'+k,...D[k]])].map(([id,t,d])=>({id,t,d,q:'Wonach wird öfter gegoogelt?',lo:'seltener',hi:'öfter',u:'Mio.',m:1,s:'Suchen im Monat, weltweit',src:'Google Keyword Planner, Dezember 2026, gerundet'}));
})();
Object.assign(ICON,{google:'<circle cx="21" cy="21" r="13"/><path d="M31 31l11 11"/>','g-sport':'<circle cx="24" cy="24" r="18"/><path d="M24 6v36M6 24h36M11 11q12 13 0 26M37 11q-12 13 0 26"/>','g-stars':ICON.anim,'g-film':ICON.filme,'g-marken':ICON.firmen,'g-games':ICON.games,'g-orte':ICON.berge,'g-alltag':ICON.kcal});
