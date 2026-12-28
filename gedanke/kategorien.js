// Kategorien für „Ein Gedanke“. Hinter dem Doppelpunkt stehen naheliegende Antworten, die häufigste zuerst. Nur Bots benutzen sie.
const KATEGORIEN=`Stadt in Frankreich: Paris, Marseille, Lyon, Nizza
Stadt in Italien: Rom, Mailand, Venedig, Florenz
Stadt in Spanien: Barcelona, Madrid, Sevilla, Valencia
Stadt in England: London, Manchester, Liverpool, Birmingham
Stadt in Österreich: Wien, Salzburg, Linz, Graz
Stadt in der Schweiz: Zürich, Bern, Basel, Genf
Stadt in den USA: New York, Los Angeles, Chicago, Miami
Stadt in Bayern: München, Nürnberg, Passau, Regensburg
Stadt in Norddeutschland: Hamburg, Bremen, Kiel, Hannover
Stadt am Meer: Barcelona, Rostock, Venedig, Miami
Ort im Bayerischen Wald: Waldkirchen, Freyung, Zwiesel, Bodenmais
Land in Afrika: Ägypten, Südafrika, Marokko, Kenia
Land in Asien: China, Japan, Indien, Thailand
Land in Südamerika: Brasilien, Argentinien, Chile, Peru
Land in Skandinavien: Schweden, Norwegen, Dänemark, Finnland
Land, das an Deutschland grenzt: Österreich, Frankreich, Polen, Schweiz
Land mit Rot in der Flagge: Österreich, Deutschland, Schweiz, Japan
Typisches Urlaubsland: Italien, Spanien, Kroatien, Griechenland
Insel im Mittelmeer: Mallorca, Kreta, Sizilien, Ibiza
Deutsche Insel: Sylt, Rügen, Norderney, Usedom
Deutsches Bundesland: Bayern, Hessen, Sachsen, Berlin
Fluss in Deutschland: Donau, Rhein, Elbe, Isar
Berg: Mount Everest, Zugspitze, Matterhorn, Dreisessel
See: Bodensee, Chiemsee, Gardasee, Königssee
Berühmtes Bauwerk: Eiffelturm, Kolosseum, Freiheitsstatue, Big Ben
Sehenswürdigkeit in Berlin: Brandenburger Tor, Fernsehturm, Reichstag, Siegessäule
Planet: Mars, Erde, Saturn, Jupiter
Sprache: Englisch, Deutsch, Spanisch, Französisch
Haustier: Hund, Katze, Hamster, Hase
Tier auf dem Bauernhof: Kuh, Schwein, Huhn, Pferd
Tier im Wald: Reh, Fuchs, Wildschwein, Hirsch
Tier in Afrika: Löwe, Elefant, Giraffe, Zebra
Tier im Meer: Hai, Delfin, Wal, Fisch
Tier, das fliegen kann: Vogel, Adler, Fledermaus, Biene
Tier mit Streifen: Zebra, Tiger, Biene, Wespe
Gefährliches Tier: Hai, Löwe, Schlange, Krokodil
Kleines Tier: Maus, Ameise, Fliege, Käfer
Langsames Tier: Schnecke, Schildkröte, Faultier, Igel
Schnelles Tier: Gepard, Pferd, Falke, Hase
Ekliges Tier: Spinne, Ratte, Kakerlake, Schlange
Hunderasse: Dackel, Schäferhund, Labrador, Pudel
Insekt: Fliege, Biene, Ameise, Mücke
Baum: Eiche, Tanne, Fichte, Birke
Blume: Rose, Tulpe, Sonnenblume, Gänseblümchen
Obst: Apfel, Banane, Birne, Orange
Gelbes Obst: Banane, Zitrone, Ananas, Birne
Beere: Erdbeere, Himbeere, Heidelbeere, Brombeere
Gemüse: Karotte, Gurke, Tomate, Brokkoli
Grünes Gemüse: Gurke, Brokkoli, Salat, Spinat
Pizzabelag: Salami, Schinken, Käse, Pilze
Eissorte: Vanille, Schokolade, Erdbeere, Stracciatella
Getränk ohne Alkohol: Wasser, Cola, Apfelschorle, Spezi
Cocktail: Mojito, Caipirinha, Sex on the Beach, Piña Colada
Schnaps: Wodka, Williams, Jägermeister, Obstler
Biermarke: Augustiner, Becks, Paulaner, Hacklberger
Bayerisches Essen: Schweinebraten, Weißwurst, Leberkäse, Knödel
Italienisches Essen: Pizza, Pasta, Lasagne, Tiramisu
Beilage: Pommes, Kartoffeln, Reis, Knödel
Etwas zum Frühstück: Semmel, Müsli, Ei, Kaffee
Etwas aufs Brot: Butter, Käse, Wurst, Nutella
Soße: Ketchup, Mayo, Senf, Bolognese
Gewürz: Salz, Pfeffer, Paprika, Curry
Nudelsorte: Spaghetti, Penne, Tortellini, Fusilli
Käsesorte: Gouda, Mozzarella, Emmentaler, Parmesan
Kuchen: Apfelkuchen, Käsekuchen, Marmorkuchen, Schokokuchen
Schokoriegel: Snickers, Mars, Twix, Bounty
Süßigkeit: Schokolade, Gummibärchen, Lutscher, Chips
Fastfood-Kette: McDonald’s, Burger King, KFC, Subway
Typisches Kantinenessen: Schnitzel, Currywurst, Spaghetti, Fischstäbchen
Essen auf dem Volksfest: Hendl, Brezen, Steckerlfisch, Mandeln
Etwas, das man grillt: Steak, Bratwurst, Mais, Käse
Etwas im Kühlschrank: Milch, Käse, Butter, Eier
Supermarkt: Edeka, Rewe, Aldi, Lidl
Automarke: BMW, Audi, VW, Mercedes
Teures Auto: Ferrari, Lamborghini, Porsche, Rolls-Royce
Teil am Auto: Reifen, Lenkrad, Motor, Tür
Verkehrsmittel: Auto, Bus, Zug, Fahrrad
Kleidermarke: Nike, Adidas, H&M, Zara
Technikmarke: Apple, Samsung, Sony, Microsoft
Kleidungsstück: Hose, T-Shirt, Pullover, Jacke
Etwas, das man im Winter anzieht: Mütze, Schal, Handschuhe, Jacke
Schmuck: Kette, Ring, Ohrringe, Armband
Farbe: Blau, Rot, Grün, Gelb
Möbelstück: Tisch, Stuhl, Sofa, Bett
Etwas im Badezimmer: Zahnbürste, Dusche, Toilette, Waschbecken
Etwas in der Küche: Herd, Topf, Messer, Kühlschrank
Etwas im Schlafzimmer: Bett, Schrank, Kissen, Decke
Küchengerät: Mixer, Toaster, Kaffeemaschine, Backofen
Werkzeug: Hammer, Schraubenzieher, Säge, Zange
Etwas in der Schultasche: Stift, Heft, Buch, Federmappe
Etwas auf dem Schreibtisch: Computer, Stift, Monitor, Maus
Etwas im Geldbeutel: Geld, Ausweis, Führerschein, Kreditkarte
Etwas, das man am Strand braucht: Handtuch, Sonnencreme, Badehose, Sonnenschirm
Etwas, das man in den Koffer packt: Unterwäsche, Zahnbürste, Socken, Ladekabel
Etwas, das man in der Früh als Erstes macht: Handy, Zähneputzen, Kaffee, Klo
Etwas, das man verliert: Schlüssel, Geld, Handy, Socken
Etwas, das man ausleiht: Buch, Geld, Auto, Stift
Etwas, das laut ist: Motorrad, Musik, Flugzeug, Baustelle
Etwas, das rund ist: Ball, Kreis, Rad, Erde
Etwas, das stinkt: Käse, Müll, Füße, Klo
Etwas Rotes: Blut, Tomate, Rose, Ampel
Etwas Weißes: Schnee, Milch, Wolke, Papier
Etwas Heißes: Feuer, Sonne, Herd, Kaffee
Etwas Kaltes: Eis, Schnee, Kühlschrank, Winter
Etwas Spitzes: Nadel, Messer, Stift, Nagel
Etwas Teures: Auto, Haus, Uhr, Gold
Etwas, das man nicht selbst bezahlt: Firmenwagen, Geschenk, Kindergarten, Essen
Etwas, das fliegt: Flugzeug, Vogel, Drohne, Ballon
Etwas, das man sammelt: Briefmarken, Münzen, Karten, Pilze
Etwas, vor dem man Angst hat: Spinne, Höhe, Tod, Zahnarzt
Etwas, das man an Silvester braucht: Raketen, Sekt, Raclette, Böller
Etwas, das zu Weihnachten gehört: Christbaum, Geschenke, Plätzchen, Schnee
Weihnachtslied: Stille Nacht, O Tannenbaum, Last Christmas, Jingle Bells
Etwas, das zu Ostern gehört: Eier, Hase, Schokolade, Lamm
Kostüm im Fasching: Pirat, Cowboy, Hexe, Clown
Sportart: Fußball, Tennis, Basketball, Handball
Sportart mit Ball: Fußball, Handball, Tennis, Basketball
Wintersport: Skifahren, Snowboard, Eishockey, Rodeln
Kampfsport: Boxen, Karate, Judo, MMA
Übung im Fitnessstudio: Bankdrücken, Kniebeuge, Kreuzheben, Klimmzug
Fußballverein in Deutschland: FC Bayern, Borussia Dortmund, Schalke, 1860
Fußballverein im Ausland: Real Madrid, Barcelona, Liverpool, Manchester United
Deutscher Fußballer: Thomas Müller, Manuel Neuer, Bastian Schweinsteiger, Toni Kroos
Internationaler Fußballstar: Messi, Ronaldo, Neymar, Mbappé
Fußballposition: Torwart, Stürmer, Verteidiger, Mittelfeld
Formel-1-Fahrer: Michael Schumacher, Max Verstappen, Lewis Hamilton, Sebastian Vettel
Brettspiel: Monopoly, Mensch ärgere dich nicht, Schach, Catan
Kartenspiel: Schafkopf, Uno, Poker, Watten
Trinkspiel: Bierpong, Flunkyball, Busfahrer, Kings Cup
Videospiel: Minecraft, GTA, Fortnite, FIFA
Ego-Shooter: Call of Duty, Counter-Strike, Valorant, Battlefield
Champion aus League of Legends: Teemo, Yasuo, Ahri, Garen
Spielekonsole: PlayStation, Xbox, Nintendo Switch, Wii
Figur aus Super Mario: Luigi, Mario, Peach, Yoshi
Pokémon: Pikachu, Glurak, Evoli, Bisasam
Superheld: Batman, Superman, Spider-Man, Iron Man
Bösewicht im Film: Joker, Darth Vader, Voldemort, Thanos
Disney-Film: König der Löwen, Frozen, Aladdin, Bambi
Zeichentrickfigur: SpongeBob, Micky Maus, Homer Simpson, Tom und Jerry
Figur aus Harry Potter: Harry, Hermine, Ron, Dumbledore
Actionfilm: Fast and Furious, Stirb langsam, James Bond, Rambo
Horrorfilm: Es, Saw, Scream, Conjuring
Serie: Breaking Bad, Game of Thrones, Friends, Dexter
Sitcom: Two and a Half Men, Friends, Big Bang Theory, How I Met Your Mother
Schauspieler: Brad Pitt, Leonardo DiCaprio, Tom Cruise, Will Smith
Schauspielerin: Angelina Jolie, Margot Robbie, Scarlett Johansson, Emma Watson
Sänger: Ed Sheeran, Justin Bieber, Michael Jackson, Bruno Mars
Sängerin: Taylor Swift, Rihanna, Lady Gaga, Adele
Deutscher Rapper: Sido, Bushido, Capital Bra, Apache 207
Amerikanischer Rapper: Eminem, Drake, Travis Scott, Kanye West
Band: Queen, Beatles, Coldplay, Rammstein
Ballermann-Hit: Layla, Johnny Däpp, Zehn nackte Friseusen, Cordula Grün
Musikinstrument: Gitarre, Klavier, Schlagzeug, Geige
Musikrichtung: Rock, Pop, Hip-Hop, Techno
Fernsehsender: RTL, ProSieben, ARD, ZDF
Fernsehshow: Wer wird Millionär, DSDS, Dschungelcamp, Germany’s Next Topmodel
Streamingdienst: Netflix, Disney+, Amazon Prime, Spotify
App auf dem Handy: WhatsApp, Instagram, TikTok, YouTube
Märchen: Rotkäppchen, Schneewittchen, Aschenputtel, Hänsel und Gretel
Kinderbuch oder Kinderserie: Benjamin Blümchen, Bibi Blocksberg, Pumuckl, Biene Maja
Beruf: Lehrer, Arzt, Polizist, Bäcker
Beruf mit Uniform: Polizist, Pilot, Soldat, Feuerwehrmann
Traumberuf von Kindern: Feuerwehrmann, Polizist, Astronaut, Tierarzt
Beruf, in dem man viel verdient: Arzt, Anwalt, Manager, Pilot
Schulfach: Mathe, Deutsch, Englisch, Sport
Körperteil: Arm, Bein, Kopf, Hand
Körperteil, das man zweimal hat: Auge, Ohr, Arm, Bein
Organ: Herz, Lunge, Leber, Niere
Männername mit M: Max, Michael, Martin, Markus
Männername mit T: Thomas, Tom, Tobias, Tim
Frauenname mit A: Anna, Andrea, Anja, Angelika
Frauenname mit S: Sarah, Sabine, Sophie, Sandra
Typischer Omaname: Maria, Hilde, Erna, Gertrud
Typischer Hundename: Bello, Rex, Luna, Balu
Monat: Dezember, Mai, Juli, August
Wochentag: Freitag, Samstag, Montag, Sonntag
Jahreszeit: Sommer, Winter, Frühling, Herbst
Zahl zwischen 1 und 10: 7, 5, 3, 8
Zahl zwischen 1 und 100: 69, 50, 42, 7
Gerade Zahl unter 20: 2, 10, 4, 8
Buchstabe: A, E, X, Z
Wetter: Regen, Sonne, Schnee, Gewitter
Metall: Gold, Eisen, Silber, Kupfer
Währung: Euro, Dollar, Pfund, Yen
Partei in Deutschland: CSU, SPD, Grüne, CDU
Bank: Sparkasse, Raiffeisenbank, Deutsche Bank, HypoVereinsbank
Baumarkt oder Möbelhaus: Obi, IKEA, Hornbach, Bauhaus
Ort für ein erstes Date: Restaurant, Kino, Café, Bar
Ausrede fürs Zuspätkommen: Stau, Verschlafen, Zug, Bus
Grund, sich krankzumelden: Erkältung, Kater, Magen-Darm, Kopfweh
Kosename: Schatz, Baby, Hase, Bärchen
Harmloses Schimpfwort: Depp, Trottel, Idiot, Dummkopf
Bayerisches Wort: Servus, Minga, Oachkatzl, Pfiat di
Hausarbeit: Putzen, Staubsaugen, Abspülen, Wäsche
Hobby: Lesen, Fußball, Zocken, Kochen
Fach im Supermarkt: Obst, Fleisch, Getränke, Käse`.split('\n').map(z=>{const i=z.lastIndexOf(': ');return{k:z.slice(0,i),a:z.slice(i+2).split(', ')}});
