// Gemeinsame Zahlenwerte für Higher or Lower und Schätzrunde. Korrekturen hier gelten für beide Spiele.
// hl nur Higher or Lower, sr nur Schätzrunde, sonst beide
// Kategorien: t Titel, lo/hi Wörter, u Einheit, y Jahreszahl, ca gerundet, d "Name|Wert"
const CATS=[
{id:'anzahl',hl:1,t:'Wie viele?',q:'Wie viele sind es?',lo:'weniger',hi:'mehr',d:`Beine einer Spinne|8
Herzen eines Kraken|3
Saiten einer Geige|4
Olympische Ringe|5
Beine eines Insekts|6
Saiten einer Gitarre|6
Harry-Potter-Bücher|7
Handballer pro Team auf dem Feld|7
Kegel beim Kegeln|9
Pins beim Bowling|10
Fußballer pro Team auf dem Platz|11
Sterne auf der EU-Flagge|12
Streifen auf der USA-Flagge|13
Rugbyspieler pro Team auf dem Platz|15
Bundesländer in Deutschland|16
Löcher auf einem Golfplatz|18
Teams in der Bundesliga|18
Flaschen in einem Kasten Bier (0,5 l)|20
Milchzähne eines Kindes|20
Augen auf einem Würfel zusammen|21
Türchen im Adventskalender|24
Rippen des Menschen|24
Buchstaben im Alphabet (ohne Umlaute)|26
Kantone der Schweiz|26
Länder in der EU|27
Dominosteine in einem Satz|28
Teams in der NBA|30
Karten beim Skat|32
Zähne eines Erwachsenen (mit Weisheitszähnen)|32
Spiele pro Team in einer Bundesliga-Saison|34
Zahlenfelder beim Roulette (mit Null)|37
Felder auf dem Monopoly-Brett|40
Teams bei der Fußball-WM 2026|48
Kugeln beim Lotto „6 aus 49“|49
Bundesstaaten der USA|50
Karten in einem Pokerdeck|52
Farbfelder auf einem Zauberwürfel|54
Minuten in einer Stunde|60
Folgen von Breaking Bad|62
Felder auf einem Schachbrett|64
Folgen von Game of Thrones|73
Tasten eines Klaviers|88
Steine beim Scrabble|102
Spiele bei der Fußball-WM 2026|104
Tasten einer deutschen PC-Tastatur|105
Karten beim Rommé|110
Pokémon der ersten Generation|151
Zeichen in einer SMS|160
Stunden in einer Woche|168
Höchste Punktzahl mit drei Darts|180
Knochen eines Erwachsenen|206
Folgen von How I Met Your Mother|208
Folgen von Friends|236
Folgen von The Big Bang Theory|279
Zeichen in einem normalen Tweet|280
Punkte für ein perfektes Bowlingspiel|300
Spiele pro Bundesliga-Saison insgesamt|306
Grad eines Kreises|360
Tage im Schaltjahr|366
Startpunkte beim Darts|501
Stufen im Kölner Dom bis zur Aussicht|533
Meter in einem Kilometer|1000
Minuten an einem Tag|1440
Sekunden in einer Stunde|3600`},
{id:'dauer',hl:1,t:'Dauer',q:'Wie viele Minuten dauert das?',lo:'kürzer',hi:'länger',u:'min',ca:1,d:`Espresso durchlaufen lassen|0.5
Zähneputzen (empfohlen)|2
Boxrunde der Profis|3
Mikrowellen-Popcorn|3
Schwarzen Tee ziehen lassen|4
„Last Christmas“ von Wham!|4.4
Runde in der UFC|5
„Bohemian Rhapsody“ von Queen|5.9
Ei weich kochen|6
„Stairway to Heaven“ von Led Zeppelin|8
Spaghetti kochen|9
Ei hart kochen|10
Tiefkühlpizza im Ofen|12
Halbzeitshow beim Super Bowl|13
Tagesschau um 20 Uhr|15
Halbzeitpause beim Fußball|15
Dinner for One|18
Pommes im Backofen|20
Folge der Simpsons|22
Pellkartoffeln kochen|25
Verlängerung beim Fußball|30
5 Kilometer gemütlich joggen|35
Basketballspiel in Deutschland (reine Spielzeit)|40
Schulstunde|45
NBA-Spiel (reine Spielzeit)|48
Folge Game of Thrones|55
Handballspiel (reine Spielzeit)|60
Eishockeyspiel (reine Spielzeit)|60
Rugbyspiel (reine Spielzeit)|80
Fußballspiel ohne Nachspielzeit|90
Folge Tatort|90
Raumstation ISS einmal um die Erde|92
Fußballspiel mit Verlängerung|120
Flug Frankfurt – Mallorca|135
Film „Titanic“|194
ICE Berlin – München|240
Hobbyläufer beim Marathon|270
Normaler Arbeitstag (8 Stunden)|480
Flug Frankfurt – New York|520
Flug Frankfurt – Tokio|800
Ein ganzer Tag|1440
Eine Woche|10080`},
{id:'alltag',hl:1,t:'Gewicht im Alltag',q:'Wie viel wiegt das?',lo:'leichter',hi:'schwerer',u:'g',ca:1,d:`Teebeutel|2
1-Cent-Münze|2.3
Tischtennisball|2.7
Stück Würfelzucker|3
Blatt Papier (A4)|5
1-Euro-Münze|7.5
2-Euro-Münze|8.5
Dartpfeil|23
Golfball|46
Tennisball|58
Hühnerei (Größe L)|68
Tafel Schokolade|100
Banane mit Schale|150
Billardkugel|170
Apfel|190
Big Mac|220
iPhone 16 Pro Max|227
Stück Butter|250
Volleyball|270
PS5-Controller|280
Menschliches Herz|300
Döner Kebab|400
Nintendo Switch OLED|420
Fußball|430
Pfund Kaffee|500
Basketball|620
Speer beim Speerwurf (Männer)|800
Volle Bierflasche (0,5 l)|880
Packung Mehl|1000
MacBook Air 13 Zoll|1240
Menschliches Gehirn|1350
Diskus (Männer)|2000
Volle Maß Bier im Glaskrug|2300
Neugeborenes Baby|3400
Oscar-Statue|3850
PlayStation 5 (erstes Modell)|4500
DFB-Pokal|5700
Fußball-WM-Pokal|6175
Kugel beim Kugelstoßen (Männer)|7260
Champions-League-Pokal|7500
Profi-Rennrad|7800
Meisterschale der Bundesliga|11000
Großer Goldbarren|12500
Normales Fahrrad|15000
Voller Kasten Bier (0,5 l)|17000
E-Bike|25000
Zementsack|25000
Waschmaschine|70000`},
{id:'laenge',hl:1,t:'Größe im Alltag',q:'Wie viele Zentimeter sind das?',lo:'kleiner',hi:'größer',u:'cm',ca:1,d:`1-Cent-Münze (Durchmesser)|1.6
1-Euro-Münze (Durchmesser)|2.3
Tischtennisball (Durchmesser)|4
Golfball (Durchmesser)|4.3
Tennisball (Durchmesser)|6.7
Bankkarte (lange Seite)|8.6
Bierdeckel (Durchmesser)|10.7
5-Euro-Schein (Länge)|12
50-Euro-Schein (Länge)|14
iPhone 16 (Höhe)|14.8
200-Euro-Schein (Länge)|15.3
Neuer Bleistift (Länge)|17.5
Fußball (Durchmesser)|22
Basketball (Durchmesser)|24
Blatt A4 (lange Seite)|29.7
Schallplatte (Durchmesser)|30.5
Blatt A3 (lange Seite)|42
Neugeborenes Baby|51
Monitor mit 27 Zoll (Diagonale)|69
Tischtennisplatte (Höhe)|76
Tennisnetz in der Mitte (Höhe)|91.4
Fernseher mit 55 Zoll (Diagonale)|140
Badmintonnetz (Höhe am Rand)|155
Fernseher mit 65 Zoll (Diagonale)|165
Mitte der Dartscheibe (Höhe)|173
Matratze (Länge)|200
Abstand zur Dartscheibe|237
Volleyballnetz der Männer (Höhe)|243
Fußballtor (Höhe)|244
Smart fortwo (Länge)|270
Tischtennisplatte (Länge)|274
Handballtor (Breite)|300
Basketballkorb (Höhe)|305
VW Golf (Länge)|428
Giraffe (Höhe)|550
Fußballtor (Breite)|732
Sprungturm im Freibad, oberste Plattform|1000
Elfmeterpunkt bis zum Tor|1100
Linienbus (Länge)|1200
Sattelzug (Länge)|1650
Bowlingbahn bis zum ersten Pin|1830
Tennisplatz (Länge)|2377
Airbus A320 (Länge)|3757
Olympia-Schwimmbecken (Länge)|5000
Airbus A380 (Länge)|7270
Fußballfeld (Länge)|10500
Titanic (Länge)|26900`},
{id:'zucker',hl:1,t:'Zucker',q:'Wie viel Zucker steckt in 100 g?',lo:'weniger',hi:'mehr',u:'g',ca:1,d:`Gekochter Reis|0.1
Pommes frites|0.3
Avocado|0.7
Kartoffeln|0.8
Gurke|1.7
Zitrone|2.5
Tomate|2.6
Pizza Margherita|3
Toastbrot|4
Himbeeren|4.4
Karotten|4.7
Vollmilch|4.8
Erdbeeren|5.5
Wassermelone|6
Fanta|7.6
Cornflakes|8
Orange|9
Apfel|10
Cola|10.6
Red Bull|11
Milchreis mit Zimt (Kühlregal)|12
Ananas|13
Fruchtjoghurt|14
Weintrauben|15
Apfelmus|16
Banane|17
Knuspermüsli|20
Vanilleeis|21
Ketchup|23
Butterkeks|24
Zartbitterschokolade (70 %)|29
Barbecue-Soße|33
Oreo-Kekse|38
Kellogg’s Smacks|43
Haribo Goldbären|46
Twix|49
Snickers|52
Vollmilchschokolade|55
Nutella|56
Mars-Riegel|60
Getrocknete Datteln|65
Honig|75
Skittles|90
Würfelzucker|100`},
{id:'alkohol',hl:1,t:'Alkoholgehalt',q:'Wie viel Alkohol ist drin?',lo:'weniger',hi:'mehr',u:'% vol',d:`Alkoholfreies Bier (höchstens)|0.5
Radler (typisch)|2.5
Smirnoff Ice|4
Guinness|4.2
Corona|4.5
Krombacher Pils|4.8
Augustiner Hell|5.2
Desperados|5.9
Oktoberfestbier (typisch)|6.1
Paulaner Salvator|7.9
Glühwein (typisch)|10
Aperol|11
Rotkäppchen Sekt|11
Champagner (typisch)|12
Rotwein (typisch)|13.5
Martini Bianco|14.4
Sake (typisch)|15
Batida de Côco|16
Baileys|17
Lillet Blanc|17
Berliner Luft (Pfeffi)|18
Kleiner Feigling|20
Verpoorten Eierlikör|20
Malibu|21
Campari|25
Amaretto Disaronno|28
Averna|29
Ramazzotti Amaro|30
Licor 43|31
Jägermeister|35
Captain Morgan Spiced Gold|35
Wodka Gorbatschow|37.5
Gordon’s Gin|37.5
Sierra Tequila Silver|38
Fernet-Branca|39
Jack Daniel’s|40
Absolut Vodka|40
Killepitsch|42
Underberg|44
Monkey 47 Gin|47
Chartreuse Verte|55
Klosterfrau Melissengeist|79
Stroh-Rum (der stärkste)|80`},
{id:'snack',hl:1,t:'Snacks & Getränke',q:'Seit wann gibt es das?',lo:'früher',hi:'später',y:1,d:`Tabasco|1868
Philadelphia-Frischkäse|1872
Heinz Ketchup|1876
Dr Pepper|1885
Coca-Cola|1886
Maggi-Würze|1886
Leibniz Butterkeks|1891
Pepsi-Cola|1898
Milka|1901
Toblerone|1908
Oreo|1912
Club-Mate|1924
Ahoj-Brause|1925
PEZ|1927
7 Up|1929
Snickers|1930
Afri-Cola|1931
Ritter Sport im Quadrat|1932
Mars-Riegel|1932
KitKat|1935
Jägermeister|1935
Smarties|1937
Fanta|1940
M&M’s|1941
Currywurst|1949
Bounty|1951
Mon Chéri|1956
Almdudler|1957
Chupa Chups|1958
Hanuta|1959
Haribo Goldbären (unter diesem Namen)|1960
Sprite|1961
Mirácoli|1961
nimm2|1962
After Eight|1962
Nutella (unter diesem Namen)|1964
Nogger|1964
merci|1965
kinder Schokolade|1967
Big Mac|1967
Pringles|1968
Capri-Sun|1969
Tic Tac|1969
Starbucks|1971
Toffifee|1973
Überraschungsei|1974
Milchschnitte|1978
Hubba Bubba|1979
Ferrero Rocher|1982
Knoppers|1983
Red Bull|1987
Magnum-Eis|1989
Raffaello|1990
Bionade|1995
Monster Energy|2002
fritz-kola|2003`},
{id:'filmzeit',hl:1,t:'Filme: Länge',q:'Wie viele Minuten dauert der Film?',lo:'kürzer',hi:'länger',u:'min',ca:1,d:`Dumbo (Zeichentrick)|64
Bambi|70
Das Dschungelbuch (Zeichentrick)|78
Toy Story|81
Ice Age|81
Schneewittchen und die sieben Zwerge|83
Der Schuh des Manitu|85
Der König der Löwen (Zeichentrick)|88
Shrek|90
Minions|91
Hangover|100
Findet Nemo|100
Die Eiskönigin|102
Kevin – Allein zu Haus|103
Ghostbusters (1984)|105
The Fast and the Furious|106
Terminator|107
Deadpool|108
Top Gun|110
Ziemlich beste Freunde|112
Barbie|114
Zurück in die Zukunft|116
Fack ju Göhte|118
Star Wars (Episode IV)|121
Joker|122
Der weiße Hai|124
Jurassic Park|127
Harry Potter und die Heiligtümer des Todes 2|130
Stirb langsam|132
Matrix|136
Terminator 2|137
Fight Club|139
Forrest Gump|142
Fluch der Karibik|143
Inception|148
Avengers: Infinity War|149
The Dark Knight|152
Inglourious Basterds|153
Pulp Fiction|154
Gladiator|155
Harry Potter und die Kammer des Schreckens|161
Avatar|162
Django Unchained|165
Dune: Part Two|166
Interstellar|169
Der Pate|175
Der Herr der Ringe: Die Gefährten|178
The Wolf of Wall Street|180
Oppenheimer|180
Avengers: Endgame|181
Avatar: The Way of Water|192
Titanic|194
Der Herr der Ringe: Die Rückkehr des Königs|201
Ben Hur (1959)|212`},
{id:'promi',hl:1,t:'Stars: Körpergröße',q:'Wie groß ist die Person?',lo:'kleiner',hi:'größer',u:'cm',ca:1,d:`Danny DeVito|147
Ariana Grande|154
Lady Gaga|155
Shakira|157
Billie Eilish|161
Bruno Mars|165
Angela Merkel|165
Napoleon|168
Beyoncé|169
Lionel Messi|170
Tom Cruise|170
Philipp Lahm|170
Mark Zuckerberg|171
Rihanna|173
Eminem|173
Michael Schumacher|174
Neymar|175
Heidi Klum|176
Joshua Kimmich|177
Sylvester Stallone|177
Kylian Mbappé|178
Mike Tyson|178
Taylor Swift|180
Brad Pitt|180
Max Verstappen|181
Vin Diesel|182
Leonardo DiCaprio|183
Toni Kroos|183
Roger Federer|185
Robert Lewandowski|185
Thomas Müller|186
Cristiano Ronaldo|187
Arnold Schwarzenegger|188
Stephen Curry|188
Boris Becker|190
Manuel Neuer|193
Snoop Dogg|193
Erling Haaland|195
Usain Bolt|195
Zlatan Ibrahimović|195
Michael Jordan|198
Friedrich Merz|198
Peter Crouch|201
LeBron James|206
Tyson Fury|206
Dirk Nowitzki|213
Shaquille O’Neal|216
Victor Wembanyama|224
Yao Ming|229
Robert Wadlow (größter Mensch)|272`},
{id:'lauf',hl:1,t:'Tiere: Tempo',q:'Wie schnell ist das Tier höchstens?',lo:'langsamer',hi:'schneller',u:'km/h',ca:1,d:`Faultier|0.25
Maulwurf|4
Igel|7
Fischotter (an Land)|12
Maus|13
Huhn|14
Hausschwein|17
Eichhörnchen|20
Waschbär|24
Elefant|25
Dachs|30
Kuh|30
Nilpferd (an Land)|30
Panda|32
Wasserschwein|35
Eselspinguin (im Wasser)|36
Kaninchen|40
Eisbär|40
Truthahn|40
Wildschwein|45
Katze|48
Braunbär|50
Fuchs|50
Nashorn|50
Elch|55
Giraffe|55
Tiger|60
Reh|60
Wolf|60
Känguru|65
Stockente (im Flug)|65
Zebra|65
Strauß|70
Pferd|70
Windhund|70
Feldhase|75
Löwe|80
Gabelbock|88
Kolibri|98
Gepard|110
Brieftaube|120
Albatros|127
Wanderfalke (im Sturzflug)|320`},
{id:'alter',hl:1,t:'Tiere: Alter',q:'Wie viele Jahre wird das Tier etwa alt?',lo:'kürzer',hi:'länger',u:'Jahre',ca:1,d:`Honigbiene (Arbeiterin im Sommer)|0.1
Maus|2
Goldhamster|2.5
Ratte|3
Bienenkönigin|4
Igel|5
Meerschweinchen|7
Wellensittich|8
Huhn|8
Kaninchen|10
Hund|12
Ziege|15
Hauskatze|15
Löwe|15
Känguru|18
Kuh (ohne Schlachtung)|20
Kaiserpinguin|20
Giraffe|25
Weißstorch|25
Eisbär|25
Pferd|28
Steinadler|30
Karpfen|35
Gorilla|40
Großer Tümmler (Delfin)|40
Nilpferd|45
Ara (Papagei)|55
Elefant|65
Krokodil|70
Griechische Landschildkröte|80
Blauwal|85
Riesenschildkröte|150
Grönlandwal|200
Grönlandhai|300`},
{id:'grad',hl:1,t:'Temperaturen',q:'Wie viel Grad sind das?',lo:'kälter',hi:'wärmer',u:'°C',ca:1,d:`Absoluter Nullpunkt|-273
Flüssiger Stickstoff|-196
Kältester Messwert auf der Erde|-89
Trockeneis|-78
Gefrierschrank|-18
Schmelzendes Eis|0
Kühlschrank|7
Rotwein zum Trinken|17
Zimmertemperatur|21
Meer vor Mallorca im August|26
Wasser im Hallenbad|28
Feinwäsche|30
Schokolade schmilzt|33
Körpertemperatur|37
Ab hier spricht man von Fieber|38
Buntwäsche|40
Steak medium (innen)|56
Heißeste gemessene Luft der Erde|57
Grüner Tee (Wasser)|75
Finnische Sauna|90
Filterkaffee (Wasser)|93
Kochendes Wasser|100
Kuchen im Backofen|180
Fett in der Fritteuse|175
Bügeleisen auf höchster Stufe|200
Tiefkühlpizza im Backofen|220
Pizzaofen in der Pizzeria|450
Zigarette beim Ziehen|800
Frische Lava|1100
Gold schmilzt|1064
Eisen schmilzt|1538
Oberfläche der Sonne|5500
Blitz|30000`},
{id:'songs',t:'Songs',q:'Wann erschien der Song?',lo:'früher',hi:'später',y:1,d:`Jailhouse Rock – Elvis Presley|1957
Hit the Road Jack – Ray Charles|1961
Satisfaction – Rolling Stones|1965
Hey Jude – Beatles|1968
Imagine – John Lennon|1971
Bohemian Rhapsody – Queen|1975
Dancing Queen – ABBA|1976
Stayin’ Alive – Bee Gees|1977
Y.M.C.A. – Village People|1978
Highway to Hell – AC/DC|1979
Africa – Toto|1982
99 Luftballons – Nena|1983
Last Christmas – Wham!|1984
Rock Me Amadeus – Falco|1985
The Final Countdown – Europe|1986
Never Gonna Give You Up – Rick Astley|1987
Smells Like Teen Spirit – Nirvana|1991
What Is Love – Haddaway|1993
Gangsta’s Paradise – Coolio|1995
Wannabe – Spice Girls|1996
…Baby One More Time – Britney Spears|1998
I Want It That Way – Backstreet Boys|1999
Lose Yourself – Eminem|2002
Hey Ya! – OutKast|2003
Yeah! – Usher|2004
Umbrella – Rihanna|2007
Haus am See – Peter Fox|2008
I Gotta Feeling – Black Eyed Peas|2009
Rolling in the Deep – Adele|2010
Somebody That I Used to Know – Gotye|2011
Gangnam Style – Psy|2012
Wake Me Up – Avicii|2013
Uptown Funk – Mark Ronson|2014
Sorry – Justin Bieber|2015
Shape of You – Ed Sheeran|2017
God’s Plan – Drake|2018
Blinding Lights – The Weeknd|2019
Flowers – Miley Cyrus|2023
Blue Suede Shoes – Elvis Presley|1956
Stand by Me – Ben E. King|1961
Yesterday – Beatles|1965
Good Vibrations – Beach Boys|1966
Space Oddity – David Bowie|1969
Your Song – Elton John|1970
Smoke on the Water – Deep Purple|1972
Waterloo – ABBA|1974
Hotel California – Eagles|1977
I Will Survive – Gloria Gaynor|1978
Another Brick in the Wall – Pink Floyd|1979
Der Kommissar – Falco|1981
Billie Jean – Michael Jackson|1982
Major Tom – Peter Schilling|1983
Livin’ on a Prayer – Bon Jovi|1986
Westerland – Die Ärzte|1988
Wind of Change – Scorpions|1990
Rhythm Is a Dancer – Snap!|1992
Zombie – The Cranberries|1994
Wonderwall – Oasis|1995
Barbie Girl – Aqua|1997
Mambo No. 5 – Lou Bega|1999
Can’t Get You Out of My Head – Kylie Minogue|2001
Crazy in Love – Beyoncé|2003
Dragostea Din Tei – O-Zone|2003
Durch den Monsun – Tokio Hotel|2005
Hips Don’t Lie – Shakira|2006
Poker Face – Lady Gaga|2008
Satellite – Lena|2010
Tage wie diese – Die Toten Hosen|2012
Atemlos durch die Nacht – Helene Fischer|2013
Auf uns – Andreas Bourani|2014
Hello – Adele|2015
Closer – The Chainsmokers|2016
Despacito – Luis Fonsi|2017
Dance Monkey – Tones and I|2019
drivers license – Olivia Rodrigo|2021
As It Was – Harry Styles|2022
Beautiful Things – Benson Boone|2024
Ordinary – Alex Warren|2025`},
{id:'bau',t:'Bauwerke',q:'Wie hoch ist das Bauwerk?',lo:'niedriger',hi:'höher',u:'m',ca:1,d:`Burj Khalifa|828
Merdeka 118, Kuala Lumpur|679
Tokyo Skytree|634
CN Tower, Toronto|553
One World Trade Center|541
Taipei 101|508
Petronas Towers|452
Empire State Building (mit Antenne)|443
Berliner Fernsehturm|368
Eiffelturm|330
Chrysler Building|319
The Shard, London|310
Olympiaturm München|291
Commerzbank Tower (ohne Antenne)|259
Golden Gate Bridge|227
Space Needle, Seattle|184
Ulmer Münster|162
Kölner Dom|157
Cheops-Pyramide|139
London Eye|135
Atomium, Brüssel|102
Frauenkirche München|99
Big Ben|96
Freiheitsstatue (mit Sockel)|93
Taj Mahal|73
Oper von Sydney|65
Schiefer Turm von Pisa|57
Arc de Triomphe|50
Kolosseum|48
Christusstatue Rio (mit Sockel)|38
Brandenburger Tor|26
Stonehenge|7
Shanghai Tower|632
Abraj Al Bait, Mekka|601
Ostankino-Turm, Moskau|540
Willis Tower, Chicago (Dach)|442
Lakhta Center, Sankt Petersburg|462
Q1, Gold Coast (Australien)|323
Burj Al Arab, Dubai|321
Donauturm, Wien|252
Messeturm, Frankfurt|257
Stuttgarter Fernsehturm|217
Gateway Arch, St. Louis|192
Sagrada Família (Turm Jesu Christi)|172
Washington Monument|169
Kölnturm|149
Straßburger Münster|142
Stephansdom, Wien|136
Hamburger Michel|132
Petersdom, Rom|133
Elbphilharmonie|110
Tokyo Tower|333
Akashi-Kaikyō-Brücke, Japan|298
Viadukt von Millau|343
Notre-Dame (Spitze)|96.5
Tower Bridge|65.5
Parthenon, Athen|14
Leuchtturm Westerhever|40
Regensburger Dom|105`},
{id:'ew',t:'Länder: Einwohner',q:'Wie viele Menschen leben dort?',lo:'weniger',hi:'mehr',u:'Mio.',ca:1,d:`Indien|1450
China|1410
USA|340
Indonesien|283
Pakistan|251
Nigeria|233
Brasilien|212
Russland|144
Mexiko|131
Japan|124
Ägypten|117
Vietnam|101
Deutschland|84
Frankreich|68
Südafrika|64
Italien|59
Spanien|49
Argentinien|46
Kanada|41
Polen|37
Australien|27
Niederlande|18
Griechenland|10.4
Österreich|9.2
Norwegen|5.6
Kroatien|3.9
Luxemburg|0.7
Island|0.4
Äthiopien|132
Bangladesch|174
Philippinen|116
Türkei|87
Iran|92
Thailand|72
Vereinigtes Königreich|69
Südkorea|52
Kolumbien|53
Kenia|56
Marokko|38
Ukraine (Schätzung)|38.5
Peru|34.5
Chile|20
Rumänien|19
Belgien|11.8
Tschechien|10.9
Schweden|10.6
Portugal|10.7
Ungarn|9.6
Israel|10.1
Schweiz|9
Bulgarien|6.4
Dänemark|6
Finnland|5.6
Singapur|6.1
Irland|5.4
Neuseeland|5.3
Slowenien|2.1
Estland|1.37
Zypern|1.36
Malta|0.57
Monaco|0.04
Saudi-Arabien|35`},
{id:'flaeche',t:'Länder: Fläche',q:'Wie groß ist das Land?',lo:'kleiner',hi:'größer',u:'km²',ca:1,d:`Russland|17100000
Kanada|9980000
USA|9830000
China|9600000
Brasilien|8510000
Australien|7690000
Indien|3290000
Argentinien|2780000
Algerien|2380000
Mexiko|1960000
Südafrika|1220000
Ägypten|1000000
Spanien|506000
Schweden|450000
Norwegen (mit Spitzbergen)|385000
Japan|378000
Deutschland|358000
Polen|313000
Italien|302000
Großbritannien und Nordirland|244000
Griechenland|132000
Island|103000
Portugal|92000
Österreich|84000
Schweiz|41000
Luxemburg|2600
Malta|316
Kasachstan|2720000
Demokratische Republik Kongo|2340000
Saudi-Arabien|2150000
Indonesien|1910000
Libyen|1760000
Iran|1650000
Mongolei|1560000
Peru|1290000
Äthiopien|1100000
Kolumbien|1140000
Nigeria|924000
Türkei|784000
Chile|756000
Ukraine|604000
Kenia|580000
Frankreich (ohne Übersee)|544000
Thailand|513000
Finnland|338000
Vietnam|331000
Neuseeland|268000
Rumänien|238000
Ungarn|93000
Tschechien|79000
Irland|70000
Kroatien|57000
Dänemark (ohne Grönland)|43000
Niederlande|42000
Belgien|30700
Slowenien|20300
Israel|22000
Katar|11600
Jamaika|11000
Liechtenstein|160
San Marino|61
Monaco|2`},
{id:'filme',t:'Filme',q:'Wann kam der Film heraus?',lo:'früher',hi:'später',y:1,d:`King Kong und die weiße Frau|1933
Vom Winde verweht|1939
Casablanca|1942
Psycho|1960
2001: Odyssee im Weltraum|1968
Der Pate|1972
Der weiße Hai|1975
Rocky|1976
Krieg der Sterne|1977
Alien|1979
E.T.|1982
Terminator|1984
Zurück in die Zukunft|1985
Dirty Dancing|1987
Stirb langsam|1988
Kevin – Allein zu Haus|1990
Jurassic Park|1993
Forrest Gump|1994
Toy Story|1995
Titanic|1997
Matrix|1999
Gladiator|2000
The Fast and the Furious|2001
Findet Nemo|2003
Casino Royale|2006
The Dark Knight|2008
Avatar|2009
Inception|2010
Ziemlich beste Freunde|2011
Django Unchained|2012
Fack ju Göhte|2013
Interstellar|2014
Joker|2019
Dune (Villeneuve)|2021
Top Gun: Maverick|2022
Barbie|2023
Metropolis|1927
Der Zauberer von Oz|1939
Manche mögen’s heiß|1959
Frühstück bei Tiffany|1961
James Bond jagt Dr. No|1962
Spiel mir das Lied vom Tod|1968
Das Leben des Brian|1979
Shining|1980
Das Boot|1981
Scarface|1983
Ghostbusters|1984
Top Gun|1986
Pretty Woman|1990
Das Schweigen der Lämmer|1991
Reservoir Dogs|1992
Pulp Fiction|1994
Braveheart|1995
Independence Day|1996
Men in Black|1997
Der Soldat James Ryan|1998
Fight Club|1999
Der Schuh des Manitu|2001
Catch Me If You Can|2002
Fluch der Karibik|2003
Keinohrhasen|2007
Hangover|2009
Avengers|2012
The Wolf of Wall Street|2013
John Wick|2014
Deadpool|2016
Es (Neuverfilmung)|2017
Bohemian Rhapsody|2018
Parasite|2019
Tenet|2020
Avatar: The Way of Water|2022
Oppenheimer|2023
Dune: Part Two|2024`},
{id:'games',t:'Videospiele',q:'Wann erschien das Spiel?',lo:'früher',hi:'später',y:1,d:`Pong|1972
Space Invaders|1978
Pac-Man|1980
Super Mario Bros.|1985
The Legend of Zelda|1986
Sonic the Hedgehog|1991
Doom|1993
Pokémon Rot (Japan)|1996
Age of Empires|1997
Half-Life|1998
Die Sims|2000
GTA III|2001
Call of Duty|2003
World of Warcraft|2004
Resident Evil 4|2005
Wii Sports|2006
Crysis|2007
GTA IV|2008
League of Legends|2009
Skyrim|2011
Clash of Clans|2012
GTA V|2013
Rocket League|2015
Overwatch|2016
Fortnite|2017
Red Dead Redemption 2|2018
Valorant|2020
Elden Ring|2022
Baldur’s Gate 3|2023
Tetris|1984
Donkey Kong|1981
Street Fighter II|1991
Mortal Kombat|1992
Command & Conquer|1995
Tomb Raider|1996
Gran Turismo|1997
Zelda: Ocarina of Time|1998
Counter-Strike (Mod)|1999
Halo|2001
Mafia|2002
Need for Speed: Underground|2003
Half-Life 2|2004
God of War|2005
Assassin’s Creed|2007
Fallout 3|2008
Angry Birds|2009
Red Dead Redemption|2010
Minecraft (Vollversion)|2011
Candy Crush Saga|2012
The Last of Us|2013
Hearthstone|2014
The Witcher 3|2015
Pokémon Go|2016
Zelda: Breath of the Wild|2017
Among Us|2018
Apex Legends|2019
Cyberpunk 2077|2020
It Takes Two|2021
Hogwarts Legacy|2023
Helldivers 2|2024`},
{id:'berge',t:'Berge',q:'Wie hoch ist der Berg?',lo:'niedriger',hi:'höher',u:'m',ca:1,d:`Mount Everest|8849
K2|8611
Nanga Parbat|8125
Aconcagua|6961
Denali|6190
Kilimandscharo|5895
Elbrus|5642
Mont Blanc|4806
Matterhorn|4478
Mauna Kea|4207
Großglockner|3798
Teide|3715
Zugspitze|2962
Olymp|2918
Watzmann|2713
Mount Rushmore|1745
Feldberg (Schwarzwald)|1493
Großer Arber|1456
Lusen|1373
Ben Nevis|1345
Vesuv|1281
Fichtelberg|1215
Brocken|1141
Tafelberg|1086
Wasserkuppe|950
Uluru|863
Zuckerhut|396
Kangchendzönga|8586
Lhotse|8516
Annapurna|8091
Mount Logan|5959
Ararat|5137
Mount Vinson|4892
Dufourspitze|4634
Eiger|3967
Fuji|3776
Triglav|2864
Mount St. Helens|2549
Hochkalter|2607
Mount Kosciuszko|2228
Galdhøpiggen|2469
Rachel|1453
Dreisessel|1333
Ochsenkopf|1024
Kékes (höchster Berg Ungarns)|1014
Feldberg (Taunus)|879
Kahler Asten|842
Großer Inselsberg|917
Drachenfels|321
Kreuzberg (Rhön)|928
Teufelsberg, Berlin|120
Ätna|3400`},
{id:'firmen',t:'Firmen',q:'Wann wurde die Firma gegründet?',lo:'früher',hi:'später',y:1,d:`Siemens|1847
Levi’s|1853
Nestlé|1866
Deutsche Bank|1870
Bosch|1886
Nintendo|1889
Allianz|1890
Ford|1903
BMW|1916
Haribo|1920
Disney|1923
Porsche|1931
Lego|1932
Volkswagen|1937
Samsung|1938
IKEA|1943
Sony|1946
Puma|1948
Adidas|1949
Starbucks|1971
SAP|1972
dm-drogerie markt|1973
Microsoft|1975
Apple|1976
Amazon|1994
Netflix|1997
Google|1998
Tesla|2003
Facebook|2004
YouTube|2005
Spotify|2006
Zalando|2008
Uber|2009
OpenAI|2015
Bayer|1863
BASF|1865
Henkel|1876
Philips|1891
Coca-Cola Company|1892
Harley-Davidson|1903
Rolex|1905
IBM|1911
Hugo Boss|1924
Toyota|1937
McDonald’s (Restaurant)|1940
Ferrero|1946
Lidl (erster Discounter)|1973
Nike (als Blue Ribbon Sports)|1964
Walmart|1962
Intel|1968
H&M|1947
Zara (erster Laden)|1975
Media Markt|1979
Adobe|1982
Dell|1984
Red Bull|1984
Nvidia|1993
eBay|1995
PayPal|1998
Rossmann|1972
Xiaomi|2010
Airbnb|2008
Instagram|2010
Snapchat|2011
BioNTech|2008`},
{id:'gesch',t:'Geschichte',q:'Wann war das?',lo:'früher',hi:'später',y:1,d:`Untergang von Pompeji|79
Ende des Weströmischen Reichs|476
Kaiserkrönung Karls des Großen|800
Schlacht bei Hastings|1066
Magna Carta|1215
Kolumbus erreicht Amerika|1492
Luthers 95 Thesen|1517
Westfälischer Friede|1648
Beginn der Französischen Revolution|1789
Erstes Oktoberfest|1810
Völkerschlacht bei Leipzig|1813
Bells Telefon-Patent|1876
Benz’ Patent-Motorwagen|1886
Entdeckung der Röntgenstrahlen|1895
Erste Olympische Spiele der Neuzeit|1896
Motorflug der Brüder Wright|1903
Untergang der Titanic|1912
Entdeckung des Penicillins|1928
Erste Fußball-WM|1930
Sputnik im All|1957
Erste Herztransplantation|1967
Mondlandung|1969
Tschernobyl|1986
Mauerfall|1989
Deutsche Einheit|1990
Start von Wikipedia|2001
Euro-Bargeld|2002
Erstes iPhone|2007
Hadrianswall begonnen|122
Fall Konstantinopels|1453
Vasco da Gama erreicht Indien|1498
Beginn des Dreißigjährigen Kriegs|1618
Zweite Belagerung Wiens durch die Osmanen|1683
Erdbeben von Lissabon|1755
Unabhängigkeitserklärung der USA|1776
Schlacht bei Waterloo|1815
Erste deutsche Eisenbahn Nürnberg–Fürth|1835
Eröffnung des Suezkanals|1869
Gründung des Deutschen Reichs|1871
Eröffnung des Eiffelturms|1889
Beginn des Ersten Weltkriegs|1914
Ende des Ersten Weltkriegs|1918
Schwarzer Freitag an der Börse|1929
Beginn des Zweiten Weltkriegs|1939
Atombombe auf Hiroshima|1945
Währungsreform mit D-Mark|1948
Volksaufstand in der DDR|1953
Wunder von Bern|1954
Bau der Berliner Mauer|1961
Mord an John F. Kennedy|1963
Olympia in München|1972
Eröffnung des Eurotunnels|1994
Klonschaf Dolly geboren|1996
Tod von Lady Diana|1997
Anschläge auf das World Trade Center|2001
Tsunami im Indischen Ozean|2004
Deutsches Sommermärchen (WM)|2006
Fukushima|2011
Letzter deutscher WM-Titel der Männer|2014
Ausrufung der Corona-Pandemie|2020
Tod des Kaisers Augustus|14
Erstes 24-Stunden-Rennen von Le Mans|1923`},
{id:'tiere',sr:1,t:'Tiere: Tragzeit',q:'Wie lange dauert die Schwangerschaft?',lo:'kürzer',hi:'länger',u:'Tage',ca:1,d:`Goldhamster|16
Maus|20
Ratte|22
Kaninchen|31
Rotes Riesenkänguru|33
Fuchs|52
Hund|63
Löwe|110
Hausschwein|115
Schaf|148
Pavian|180
Schimpanse|230
Mensch (ab Befruchtung)|267
Kuh|283
Pferd|336
Esel|370
Dromedar|400
Giraffe|455
Breitmaulnashorn|490
Afrikanischer Elefant|660
Hausmeerschweinchen|68
Wolf|63.5
Katze|65
Igel|35
Eichhörnchen|38
Frettchen|42
Biber|105
Tiger|104
Ziege|150
Reh (mit Keimruhe)|290
Rothirsch|234
Orang-Utan|250
Gorilla|257
Nilpferd|240
Walross (mit Keimruhe)|450
Zebra|375
Alpaka|345
Blauwal|330
Orca|510
Wildschwein|116
Großer Tümmler|365
Opossum|12.5`},
{id:'kcal',t:'Kalorien',q:'Wie viele kcal haben 100 g?',lo:'weniger',hi:'mehr',u:'kcal',ca:1,d:`Gurke|15
Tomate|18
Erdbeeren|32
Cola|42
Apfel|52
Kartoffeln, gekocht|75
Banane|89
Reis, gekocht|130
Hühnerei|155
Hähnchenbrust, gegart|165
Lachs|208
Toastbrot|265
Honig|304
Gummibärchen|343
Gouda|356
Zucker|400
Vollmilchschokolade|535
Erdnussbutter|595
Walnüsse|654
Butter|741
Olivenöl|884
Zucchini|19
Wassermelone|30
Brokkoli|34
Karotten|41
Orangensaft|45
Orange|47
Vollmilch|64
Bier (Pils)|43
Weintrauben|69
Naturjoghurt (3,5 %)|61
Avocado|160
Pommes frites|290
Pizza Margherita|240
Nudeln, gekocht|150
Mozzarella|280
Croissant|406
Salami|380
Haferflocken|370
Parmesan|400
Chips|540
Mandeln|580
Nutella|539
Mayonnaise|700
Döner (Durchschnitt)|215
Leberkäse|295
Linsen, gekocht|116
Thunfisch in Wasser|110
Magerquark|67
Schlagsahne (30 %)|288`},
{id:'hiphop',t:'Hip-Hop',q:'Wann erschien der Track?',lo:'früher',hi:'später',y:1,d:`Rapper’s Delight – Sugarhill Gang|1979
The Message – Grandmaster Flash|1982
Walk This Way – Run-DMC|1986
Straight Outta Compton – N.W.A|1988
U Can’t Touch This – MC Hammer|1990
Die da!? – Fanta 4|1992
Juicy – The Notorious B.I.G.|1994
Regulate – Warren G|1994
California Love – 2Pac|1995
Hypnotize – The Notorious B.I.G.|1997
Hard Knock Life – Jay-Z|1998
Still D.R.E. – Dr. Dre|1999
MfG – Fanta 4|1999
The Real Slim Shady – Eminem|2000
Ms. Jackson – OutKast|2000
Dilemma – Nelly|2002
In da Club – 50 Cent|2003
Drop It Like It’s Hot – Snoop Dogg|2004
Gold Digger – Kanye West|2005
Stronger – Kanye West|2007
Alles neu – Peter Fox|2008
Empire State of Mind – Jay-Z|2009
Black and Yellow – Wiz Khalifa|2010
Thrift Shop – Macklemore|2012
Started from the Bottom – Drake|2013
Traum – Cro|2014
Hotline Bling – Drake|2015
HUMBLE. – Kendrick Lamar|2017
SICKO MODE – Travis Scott|2018
Not Like Us – Kendrick Lamar|2024
The Breaks – Kurtis Blow|1980
Fight for Your Right – Beastie Boys|1986
Push It – Salt-N-Pepa|1987
Fight the Power – Public Enemy|1989
Ice Ice Baby – Vanilla Ice|1990
Jump Around – House of Pain|1992
N.Y. State of Mind – Nas|1994
Shook Ones, Pt. II – Mobb Deep|1995
Jein – Fettes Brot|1996
A-N-N-A – Freundeskreis|1997
My Name Is – Eminem|1999
Get Ur Freak On – Missy Elliott|2001
Without Me – Eminem|2002
99 Problems – Jay-Z|2004
Mein Block – Sido|2004
Candy Shop – 50 Cent|2005
Sonnenbank Flavour – Bushido|2006
Low – Flo Rida|2007
Lollipop – Lil Wayne|2008
Love the Way You Lie – Eminem|2010
Easy – Cro|2011
Chabos wissen wer der Babo ist – Haftbefehl|2012
Rap God – Eminem|2013
Ohne mein Team – Bonez MC|2016
goosebumps – Travis Scott|2016
Was du Liebe nennst – Bausa|2017
500 PS – Bonez MC|2018
Roller – Apache 207|2019
The Box – Roddy Ricch|2019
WAP – Cardi B|2020
INDUSTRY BABY – Lil Nas X|2021
Komet – Udo Lindenberg & Apache 207|2023`},
{id:'serien',t:'Serien',q:'Wann startete die Serie?',lo:'früher',hi:'später',y:1,d:`Raumschiff Enterprise|1966
Tatort|1970
Knight Rider|1982
Die Simpsons|1989
Akte X|1993
Friends|1994
South Park|1997
Sex and the City|1998
Die Sopranos|1999
Scrubs|2001
Two and a Half Men|2003
Lost|2004
Prison Break|2005
Dexter|2006
The Big Bang Theory|2007
Breaking Bad|2008
The Walking Dead|2010
Game of Thrones|2011
Suits|2011
Peaky Blinders|2013
Better Call Saul|2015
Stranger Things|2016
Dark|2017
Haus des Geldes|2017
Chernobyl|2019
Squid Game|2021
Wednesday|2022
The Last of Us|2023
Bonanza|1959
Columbo|1971
Dallas|1978
Das A-Team|1983
Lindenstraße|1985
Alf|1986
Baywatch|1989
Der Prinz von Bel-Air|1990
Gute Zeiten, schlechte Zeiten|1992
Emergency Room|1994
Alarm für Cobra 11|1996
Buffy|1997
King of Queens|1998
Family Guy|1999
Malcolm mittendrin|2000
24|2001
The Wire|2002
Navy CIS|2003
Desperate Housewives|2004
How I Met Your Mother|2005
Grey’s Anatomy|2005
Mad Men|2007
Sherlock|2010
American Horror Story|2011
Brooklyn Nine-Nine|2013
Fargo|2014
Narcos|2015
Westworld|2016
Babylon Berlin|2017
4 Blocks|2017
Yellowstone|2018
The Mandalorian|2019
Das Damengambit|2020
Arcane|2021
House of the Dragon|2022
Fallout|2024`},
{id:'anim',t:'Animationsfilme',q:'Wann kam der Film heraus?',lo:'früher',hi:'später',y:1,d:`Schneewittchen und die sieben Zwerge|1937
Pinocchio|1940
Dumbo|1941
Bambi|1942
Cinderella|1950
Peter Pan|1953
Susi und Strolch|1955
Dornröschen|1959
101 Dalmatiner|1961
Das Dschungelbuch|1967
Aristocats|1970
Robin Hood|1973
Arielle, die Meerjungfrau|1989
Die Schöne und das Biest|1991
Aladdin|1992
Der König der Löwen|1994
Pocahontas|1995
Mulan|1998
Shrek|2001
Ice Age|2002
Die Unglaublichen|2004
Madagascar|2005
Cars|2006
Ratatouille|2007
WALL-E|2008
Oben|2009
Rapunzel – Neu verföhnt|2010
Alles steht Kopf|2015
Zoomania|2016
Coco|2017
Encanto|2021
Fantasia|1940
Alice im Wunderland|1951
Bernard und Bianca|1977
Cap und Capper|1981
Mein Nachbar Totoro|1988
Nightmare Before Christmas|1993
Toy Story|1995
Der Glöckner von Notre Dame|1996
Hercules|1997
Das große Krabbeln|1998
Tarzan|1999
Chicken Run|2000
Die Monster AG|2001
Lilo & Stitch|2002
Findet Nemo|2003
Bärenbrüder|2003
Die Simpsons – Der Film|2007
Kung Fu Panda|2008
Küss den Frosch|2009
Drachenzähmen leicht gemacht|2010
Rango|2011
Merida|2012
Die Eiskönigin|2013
Baymax|2014
Minions|2015
Vaiana|2016
The Boss Baby|2017
Spider-Man: A New Universe|2018
Toy Story 4|2019
Soul|2020
Rot|2022
Elemental|2023
Alles steht Kopf 2|2024
Die Hexe und der Zauberer|1963`},
{id:'buch',t:'Bücher',q:'Wann erschien das Buch?',lo:'früher',hi:'später',y:1,d:`Don Quijote (Teil 1)|1605
Robinson Crusoe|1719
Die Leiden des jungen Werthers|1774
Faust I|1808
Grimms Märchen|1812
Frankenstein|1818
Moby-Dick|1851
Alice im Wunderland|1865
Krieg und Frieden|1869
Dracula|1897
Buddenbrooks|1901
Die Verwandlung|1915
Im Westen nichts Neues|1929
Der Hobbit|1937
Der kleine Prinz|1943
Pippi Langstrumpf|1945
1984|1949
Der Fänger im Roggen|1951
Der Herr der Ringe (Band 1)|1954
Momo|1973
Die unendliche Geschichte|1979
Der Name der Rose|1980
Das Parfum|1985
Es|1986
Harry Potter und der Stein der Weisen|1997
Sakrileg|2003
Bis(s) zum Morgengrauen|2005
Die Tribute von Panem (Band 1)|2008
Tschick|2010
Romeo und Julia (Erstdruck)|1597
Gullivers Reisen|1726
Die Räuber|1781
Stolz und Vorurteil|1813
Die drei Musketiere|1844
Das Kapital (Band 1)|1867
Onkel Toms Hütte|1852
Schuld und Sühne|1866
Die Abenteuer des Tom Sawyer|1876
Heidi|1880
Die Schatzinsel|1883
Der Zauberberg|1924
Der Steppenwolf|1927
Emil und die Detektive|1929
Schöne neue Welt|1932
Mord im Orientexpress|1934
Farm der Tiere|1945
Der alte Mann und das Meer|1952
Die Blechtrommel|1959
Die kleine Raupe Nimmersatt|1969
Per Anhalter durch die Galaxis|1979
Shining|1977
Der Vorleser|1995
Eine Geschichte von Eis und Feuer (Band 1)|1996
Der Schwarm|2004
Fifty Shades of Grey|2011
Gregs Tagebuch (Band 1, USA)|2007`},
{id:'technik',t:'Technik',q:'Wann kam es heraus?',lo:'früher',hi:'später',y:1,d:`Atari 2600|1977
Sony Walkman|1979
IBM PC|1981
C64|1982
Apple Macintosh|1984
Game Boy|1989
Erste SMS|1992
PlayStation 1|1994
Windows 95|1995
Nintendo 64|1996
Nokia 3310|2000
Windows XP|2001
Skype|2003
Nintendo Wii|2006
Erstes iPhone|2007
Google Chrome|2008
WhatsApp|2009
Erstes iPad|2010
Snapchat|2011
Tesla Model S|2012
PlayStation 4|2013
Apple Watch|2015
AirPods|2016
Nintendo Switch|2017
PlayStation 5|2020
ChatGPT|2022
Taschenrechner Texas Instruments TI-30|1976
Zauberwürfel (weltweit)|1980
Audio-CD-Player|1982
Nintendo NES (Europa)|1986
Super Nintendo (Japan)|1990
Linux (erste Version)|1991
MP3-Dateiendung .mp3|1995
Tamagotchi|1996
Google-Suche|1998
USB-Stick|2000
Apple iPod|2001
Xbox (Europa)|2002
Facebook|2004
YouTube|2005
Xbox 360|2005
Erstes Android-Handy|2008
Bitcoin|2009
Instagram|2010
Siri|2011
Amazon Echo|2014
TikTok (außerhalb Chinas)|2017
Xbox One|2013
Nintendo Switch 2|2025
Threads|2023`},
{id:'person',t:'Berühmte Personen',q:'Wann wurde die Person geboren?',lo:'früher',hi:'später',y:1,d:`Leonardo da Vinci|1452
Michelangelo|1475
Martin Luther|1483
William Shakespeare|1564
Johann Sebastian Bach|1685
Friedrich der Große|1712
Immanuel Kant|1724
Johann Wolfgang von Goethe|1749
Wolfgang Amadeus Mozart|1756
Napoleon Bonaparte|1769
Ludwig van Beethoven|1770
Charles Darwin|1809
Karl Marx|1818
Vincent van Gogh|1853
Sigmund Freud|1856
Marie Curie|1867
Mahatma Gandhi|1869
Albert Einstein|1879
Pablo Picasso|1881
Charlie Chaplin|1889
Walt Disney|1901
Frida Kahlo|1907
Marilyn Monroe|1926
Elvis Presley|1935
Muhammad Ali|1942
Arnold Schwarzenegger|1947
Steve Jobs|1955
Michael Jackson|1958
Lady Diana|1961
Eminem|1972
Beyoncé|1981
Lionel Messi|1987
Taylor Swift|1989
Dschingis Khan (ungefähr)|1162
Johannes Gutenberg (ungefähr)|1400
Christoph Kolumbus|1451
Nikolaus Kopernikus|1473
Galileo Galilei|1564
Isaac Newton|1643
Maria Theresia|1717
George Washington|1732
Friedrich Schiller|1759
Abraham Lincoln|1809
Otto von Bismarck|1815
Ludwig II. von Bayern|1845
Kaiserin Elisabeth (Sisi)|1837
Nikola Tesla|1856
Winston Churchill|1874
Konrad Adenauer|1876
Astrid Lindgren|1907
Mutter Teresa|1910
Nelson Mandela|1918
Elizabeth II.|1926
Martin Luther King|1929
Neil Armstrong|1930
Franz Beckenbauer|1945
Angela Merkel|1954
Bill Gates|1955
Barack Obama|1961
Michael Jordan|1963
Michael Schumacher|1969
Elon Musk|1971
Dwayne Johnson|1972
Heidi Klum|1973
Leonardo DiCaprio|1974
Helene Fischer|1984
Cristiano Ronaldo|1985
Ed Sheeran|1991
Kylian Mbappé|1998
Greta Thunberg|2003`},
{id:'vereine',sr:1,t:'Fußballvereine',q:'Wann wurde der Verein gegründet?',lo:'früher',hi:'später',y:1,d:`Manchester United|1878
Manchester City|1880
Tottenham Hotspur|1882
FC Arsenal|1886
Hamburger SV|1887
Hertha BSC|1892
VfB Stuttgart|1893
Juventus Turin|1897
FC Barcelona|1899
FC Bayern München|1900
Real Madrid|1902
Atlético Madrid|1903
FC Schalke 04|1904
FC Chelsea|1905
Inter Mailand|1908
Borussia Dortmund|1909
FC St. Pauli|1910
SSC Neapel|1926
AS Rom|1927
VfL Wolfsburg|1945
1. FC Köln|1948
1. FC Union Berlin|1966
Paris Saint-Germain|1970
RB Leipzig|2009
Aston Villa|1874
FC Everton|1878
FC Liverpool|1892
FC Genua 1893|1893
FC Basel|1893
Werder Bremen|1899
Eintracht Frankfurt|1899
AC Mailand|1899
SC Rapid Wien|1899
Lazio Rom|1900
Borussia Mönchengladbach|1900
Ajax Amsterdam|1900
VfL Osnabrück|1899
Bayer 04 Leverkusen|1904
1. FSV Mainz 05|1905
SC Freiburg|1904
Benfica Lissabon|1904
Fenerbahçe|1907
Galatasaray|1905
TSV 1860 München (Verein)|1860
VfL Bochum (älteste Wurzel)|1848
FC Augsburg|1907
Feyenoord Rotterdam|1908
PSV Eindhoven|1913
FC Valencia|1919
SK Sturm Graz|1909
Celtic Glasgow|1887
Dynamo Dresden|1953
Inter Miami|2018
FC Salzburg (als Austria)|1933`},
{id:'autos',t:'Automarken',q:'Wann wurde die Marke gegründet?',lo:'früher',hi:'später',y:1,d:`Opel|1862
Škoda|1895
Fiat|1899
Cadillac|1902
Ford|1903
Audi|1909
Chevrolet|1911
Aston Martin|1913
Maserati|1914
BMW|1916
Bentley|1919
Mazda|1920
Mercedes-Benz|1926
Volvo|1927
Porsche|1931
Volkswagen|1937
Jeep|1941
Kia|1944
Ferrari|1947
Honda|1948
Seat|1950
Lamborghini|1963
Dacia|1966
Hyundai|1967
Smart|1994
Tesla|2003
Renault|1898
Rolls-Royce|1904
Lancia|1906
Bugatti|1909
Alfa Romeo|1910
Citroën|1919
Chrysler|1925
Nissan|1933
Toyota|1937
Subaru|1953
McLaren (Rennteam)|1963
Pagani|1992
Koenigsegg|1994
Lexus|1989
Mini (erstes Modell)|1959
Rimac|2009
Infiniti|1989
Cupra (eigene Marke)|2018
Maybach|1909
Saab (erstes Auto)|1949
Peugeot (als Autofirma)|1896`},
{id:'fluss',sr:1,t:'Flüsse',q:'Wie lang ist der Fluss?',lo:'kürzer',hi:'länger',u:'km',ca:1,d:`Nil|6650
Jangtse|6300
Gelber Fluss|5460
Kongo|4700
Niger|4180
Mississippi (ohne Missouri)|3770
Wolga|3530
Donau|2850
Ganges|2600
Colorado|2330
Dnepr|2200
Rhein|1230
Elbe|1090
Loire|1010
Oder|870
Seine|777
Po|652
Mosel|544
Main|527
Weser|451
Spree|400
Neckar|362
Themse|346
Isar|295
Amazonas|6400
Mekong|4350
Lena|4290
Murray|2508
Indus|3180
Euphrat|2800
Rio Grande|3030
Sambesi|2570
Ural|2428
Rhone|812
Tajo|1007
Weichsel|1047
Inn|517
Ems|371
Lech|256
Havel|334
Ruhr|219
Saale|413
Fulda|220
Maas|874
Tiber|405
Moldau|430
Salzach|225
Drau|749
Altmühl|227`},
{id:'insel',sr:1,t:'Inseln',q:'Wie groß ist die Insel?',lo:'kleiner',hi:'größer',u:'km²',ca:1,d:`Grönland|2166000
Neuguinea|786000
Madagaskar|587000
Sumatra|473000
Honshu (Japan)|228000
Großbritannien|209000
Kuba|105000
Island|103000
Irland|84400
Sizilien|25700
Sardinien|24000
Jamaika|11000
Zypern|9250
Korsika|8700
Kreta|8300
Mallorca|3640
Teneriffa|2030
Fuerteventura|1660
Rhodos|1400
Rügen|926
Ibiza|572
Usedom|445
Fehmarn|185
Sylt|99
Santorin|76
Helgoland|1
Borneo|743000
Baffininsel|507000
Victoria-Insel (Kanada)|217000
Sulawesi|174000
Java|129000
Neuseeland Südinsel|150000
Luzon|110000
Neufundland|109000
Hispaniola|76200
Tasmanien|64500
Sri Lanka|65600
Taiwan|36000
Hawaii (Big Island)|10430
Bali|5780
Puerto Rico|8900
Seeland (Dänemark)|7030
Gran Canaria|1560
Lanzarote|846
Madeira|741
Korfu|585
Mauritius|1865
Bornholm|588
Menorca|696
Elba|224
Malta (Hauptinsel)|246
Föhr|83
Amrum|20
Norderney|26
Capri|10
Manhattan|59`},
{id:'land',sr:1,t:'Bundesländer: Fläche',q:'Wie groß ist das Bundesland?',lo:'kleiner',hi:'größer',u:'km²',ca:1,d:`Bayern|70550
Niedersachsen|47700
Baden-Württemberg|35750
Nordrhein-Westfalen|34110
Brandenburg|29650
Mecklenburg-Vorpommern|23300
Hessen|21110
Sachsen-Anhalt|20450
Rheinland-Pfalz|19860
Sachsen|18450
Thüringen|16200
Schleswig-Holstein|15800
Saarland|2570
Berlin|891
Hamburg|755
Bremen|420`},
{id:'dist',t:'Entfernung ab Berlin',q:'Wie weit ist es von Berlin (Luftlinie)?',lo:'näher',hi:'weiter',u:'km',ca:1,d:`Prag|280
Kopenhagen|360
München|500
Wien|520
Paris|880
London|930
Rom|1180
Oslo|840
Madrid|1870
Athen|1800
Istanbul|1740
Lissabon|2310
Reykjavik|2390
Moskau|1610
Kairo|2890
Dubai|4620
New York|6390
Nairobi|6370
Peking|7360
Bangkok|8600
Tokio|8920
Los Angeles|9310
Kapstadt|9620
Rio de Janeiro|10010
Singapur|9920
Buenos Aires|11910
Sydney|16090
Auckland|17750
Hamburg|255
Köln|478
Frankfurt am Main|423
Passau|440
Warschau|517
Zürich|670
Amsterdam|577
Budapest|688
Stockholm|811
Brüssel|651
Venedig|791
Barcelona|1500
Dublin|1320
Helsinki|1110
Palma de Mallorca|1660
Teneriffa|3620
Neu-Delhi|5780
Havanna|8360
Seoul|8130
Mumbai|6290
Chicago|7090
Miami|7990
Hongkong|8750
Lima|11100
Perth|13580
Honolulu|11760
Mexiko-Stadt|9730`},
{id:'planet',sr:1,t:'Himmelskörper',q:'Wie groß ist der Durchmesser?',lo:'kleiner',hi:'größer',u:'km',ca:1,d:`Sonne|1392700
Jupiter|139800
Saturn|116500
Uranus|50700
Neptun|49200
Erde|12740
Venus|12100
Mars|6780
Ganymed (Jupitermond)|5270
Titan (Saturnmond)|5150
Merkur|4880
Io (Jupitermond)|3640
Erdmond|3470
Europa (Jupitermond)|3120
Triton (Neptunmond)|2710
Pluto|2380
Ceres (Zwergplanet)|940
Rhea (Saturnmond)|1530
Kallisto (Jupitermond)|4820
Titania (Uranusmond)|1580
Eris (Zwergplanet)|2330
Phobos (Marsmond)|22
Deimos (Marsmond)|12
Charon (Plutomond)|1210
Sirius A|2380000
Enceladus (Saturnmond)|504
Vesta (Asteroid)|525
Iapetus (Saturnmond)|1470
Mimas (Saturnmond)|396`},
{id:'element',sr:1,t:'Chemische Elemente',q:'Welche Ordnungszahl hat das Element?',lo:'niedriger',hi:'höher',d:`Wasserstoff|1
Helium|2
Lithium|3
Kohlenstoff|6
Stickstoff|7
Sauerstoff|8
Neon|10
Natrium|11
Magnesium|12
Aluminium|13
Silizium|14
Schwefel|16
Chlor|17
Kalium|19
Calcium|20
Titan|22
Eisen|26
Nickel|28
Kupfer|29
Zink|30
Silber|47
Zinn|50
Jod|53
Wolfram|74
Platin|78
Gold|79
Quecksilber|80
Blei|82
Radium|88
Uran|92
Plutonium|94
Beryllium|4
Bor|5
Fluor|9
Phosphor|15
Argon|18
Chrom|24
Mangan|25
Kobalt|27
Gallium|31
Arsen|33
Selen|34
Brom|35
Krypton|36
Strontium|38
Zirkonium|40
Palladium|46
Cadmium|48
Antimon|51
Xenon|54
Cäsium|55
Barium|56
Neodym|60
Iridium|77
Osmium|76
Polonium|84
Radon|86
Thorium|90
Americium|95
Einsteinium|99
Nobelium|102
Neptunium|93`},
{id:'gewicht',t:'Tiere: Gewicht',q:'Wie viel wiegt das ausgewachsene Tier?',lo:'leichter',hi:'schwerer',u:'kg',ca:1,d:`Blauwal|150000
Buckelwal|30000
Afrikanischer Elefant|6000
Breitmaulnashorn|2300
Giraffe|1200
Hausrind|700
Pferd|550
Eisbär|450
Löwe|190
Strauß|120
Wolf|40
Kaiserpinguin|30
Rotfuchs|6
Hauskatze|4
Igel|1
Eichhörnchen|0.3
Haussperling|0.03
Finnwal|60000
Orca (Männchen)|5500
Nilpferd (Männchen)|1500
Walross (Männchen)|1200
Dromedar|500
Elch|480
Bison (Männchen)|850
Zebra (Steppe)|300
Tiger (Sibirischer, Männchen)|215
Gorilla (Männchen)|160
Panda|100
Wildschwein|80
Schimpanse|45
Gepard|50
Deutscher Schäferhund|35
Biber|22
Dachs|12
Koala|9
Erdmännchen|0.75
Steinadler|4.5
Uhu|2.5
Hausratte|0.2
Maulwurf|0.09
Kolibri (Bienenelfe)|0.002
Königspinguin|14
Stockente|1.1
Alpaka|65
Rotkehlchen|0.017
Komodowaran|70
Leistenkrokodil (Männchen)|500
Großer Weißer Hai|1100`},
{id:'tempo',t:'Geschwindigkeit',q:'Wie schnell ist das?',lo:'langsamer',hi:'schneller',u:'km/h',ca:1,d:`Fußgänger|5
E-Scooter (Deutschland)|20
Mofa|25
Usain Bolt (Spitze)|44
Windhund|70
Gepard|110
Schnellster Tennisaufschlag (Groth, 2012)|263
ICE 3 (Tempo in Deutschland)|300
Wanderfalke im Sturzflug|320
Transrapid Shanghai (bis 2021)|431
TGV-Weltrekord|575
Passagierflugzeug|850
Schall in der Luft|1235
Concorde|2180
SR-71 Blackbird|3500
Raumstation ISS|27600
Erde um die Sonne|107000
Faultier|0.25
Schwimm-Weltrekord 50 m Freistil|8.6
Marathon-Weltrekord (Schnitt)|21
Innerorts erlaubt|50
Feldhase|75
Landstraße erlaubt|100
Löwe|80
Autobahn-Richtgeschwindigkeit|130
Brieftaube (Spitze)|120
Formel-1-Auto (Rekord im Rennen)|372
Bugatti Chiron Super Sport (2019)|490
Skirennfahrer am Lauberhorn (Rekord)|162
Speedski-Weltrekord|255
Fallschirmspringer im freien Fall|200
Mond um die Erde|3680
Erddrehung am Äquator|1670
Apollo 10 beim Rückflug|39897
Hausfliege|8
E-Bike-Klasse S-Pedelec|45
Hurrikan der höchsten Stufe, ab|252
Weinbergschnecke|0.003
Pedelec (Hilfe bis)|25
Shinkansen (Japan)|320
Orca|55`},
{id:'breite',sr:1,t:'Städte: Nord oder Süd',q:'Auf welchem Breitengrad liegt die Stadt?',lo:'südlicher',hi:'nördlicher',u:'° Breite',d:`Prag|50.1
Kopenhagen|55.7
München|48.1
Wien|48.2
Paris|48.9
London|51.5
Rom|41.9
Oslo|59.9
Madrid|40.4
Athen|38.0
Istanbul|41.0
Lissabon|38.7
Reykjavik|64.2
Moskau|55.8
Kairo|30.0
Dubai|25.2
New York|40.7
Nairobi|-1.3
Peking|39.9
Bangkok|13.8
Tokio|35.7
Los Angeles|34.0
Kapstadt|-33.9
Rio de Janeiro|-22.9
Singapur|1.4
Buenos Aires|-34.6
Sydney|-33.9
Auckland|-36.9
Hamburg|53.6
Passau|48.6
Zürich|47.4
Palma de Mallorca|39.6
Stockholm|59.3
Helsinki|60.2
Dublin|53.3
Nizza|43.7
Neapel|40.9
Budapest|47.5
Barcelona|41.4
Tromsø|69.6
Edinburgh|55.95
Longyearbyen (Spitzbergen)|78.2
Kiew|50.45
Tel Aviv|32.1
Marrakesch|31.6
Mumbai|19.1
Hongkong|22.3
Hanoi|21.0
Lagos|6.5
Bogotá|4.7
Quito|-0.2
Jakarta|-6.2
Lima|-12.0
La Paz|-16.5
Johannesburg|-26.2
Perth|-32.0
Melbourne|-37.8
Ushuaia|-54.8
Honolulu|21.3
Mexiko-Stadt|19.4
Miami|25.8
Chicago|41.9
Montreal|45.5
Anchorage|61.2
Vancouver|49.3
San Francisco|37.8
Seoul|37.6`}];
