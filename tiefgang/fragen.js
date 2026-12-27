// Fragen für Tiefgang. Erste Zeile: Frage. Danach je Stufe eine Zeile: Punkte und gültige Antworten.
// Komma trennt Antworten, Schrägstrich trennt Schreibweisen derselben Antwort (die erste wird angezeigt).
const TEXT=`Nenne ein Land in Europa
10 Deutschland, Frankreich, Italien, Spanien, Österreich, Schweiz, Polen, England, Großbritannien/Vereinigtes Königreich/UK
30 Niederlande/Holland, Belgien, Dänemark, Schweden, Norwegen, Portugal, Griechenland, Kroatien, Tschechien/Tschechische Republik, Ungarn, Finnland, Irland, Türkei, Russland, Ukraine
60 Rumänien, Bulgarien, Serbien, Slowenien, Slowakei, Island, Luxemburg, Schottland, Wales, Belarus/Weißrussland, Albanien
85 Bosnien und Herzegowina/Bosnien/Bosnien-Herzegowina, Estland, Lettland, Litauen, Montenegro, Malta, Monaco, Vatikanstadt/Vatikan, Zypern, Kosovo, Liechtenstein, Georgien, Nordirland
100 Andorra, San Marino, Moldau/Moldawien/Republik Moldau, Nordmazedonien/Mazedonien, Armenien, Aserbaidschan, Kasachstan

Nenne ein Land in Afrika
10 Ägypten, Südafrika, Marokko, Tunesien, Nigeria, Kenia
30 Algerien, Ghana, Kamerun, Senegal, Äthiopien, Libyen, Sudan, Somalia, Namibia, Kongo/Demokratische Republik Kongo/Republik Kongo, Elfenbeinküste/Cote d’Ivoire, Madagaskar, Tansania, Uganda
60 Mali, Angola, Simbabwe, Mosambik, Ruanda, Sambia, Niger, Tschad, Botswana, Togo, Gambia, Sierra Leone, Liberia
85 Benin, Burkina Faso, Mauretanien, Eritrea, Malawi, Guinea, Gabun, Südsudan, Mauritius, Seychellen, Burundi, Kap Verde/Cabo Verde
100 Dschibuti, Lesotho, Eswatini/Swasiland, Komoren, Guinea-Bissau, Äquatorialguinea, São Tomé und Príncipe/Sao Tome, Zentralafrikanische Republik/Zentralafrika

Nenne ein Land in Asien
10 China, Japan, Indien, Thailand, Russland, Türkei, Südkorea, Vietnam
30 Indonesien, Philippinen, Nordkorea, Iran, Irak, Saudi-Arabien, Israel, Pakistan, Afghanistan, Vereinigte Arabische Emirate/VAE/Emirate, Malaysia, Singapur, Syrien
60 Katar, Nepal, Mongolei, Kambodscha, Sri Lanka, Bangladesch, Taiwan, Kasachstan, Jordanien, Libanon, Jemen, Laos, Myanmar/Birma/Burma
85 Oman, Kuwait, Usbekistan, Georgien, Armenien, Aserbaidschan, Bahrain, Malediven, Palästina, Zypern
100 Bhutan, Brunei, Osttimor/Timor-Leste, Kirgisistan/Kirgistan, Tadschikistan, Turkmenistan

Nenne ein Land in Amerika (Nord, Mittel oder Süd)
10 USA/Vereinigte Staaten/Amerika, Kanada, Mexiko, Brasilien, Argentinien
30 Chile, Kolumbien, Peru, Kuba, Venezuela, Jamaika, Bolivien
60 Uruguay, Paraguay, Ecuador, Costa Rica, Panama, Dominikanische Republik, Haiti, Honduras, Nicaragua, Guatemala
85 El Salvador, Bahamas, Barbados, Trinidad und Tobago/Trinidad, Belize, Suriname, Guyana, Grenada
100 Antigua und Barbuda/Antigua, Dominica, St. Lucia/Saint Lucia/Santa Lucia, St. Kitts und Nevis/Saint Kitts und Nevis/St. Kitts, St. Vincent und die Grenadinen/Saint Vincent/St. Vincent

Nenne eine Hauptstadt in Europa
10 Berlin, Paris, London, Rom, Madrid, Wien
30 Prag, Warschau, Budapest, Lissabon, Athen, Kopenhagen, Stockholm, Oslo, Amsterdam, Brüssel, Bern, Moskau, Dublin, Helsinki, Kiew/Kyjiw
60 Zagreb, Belgrad, Bukarest, Sofia, Reykjavik, Bratislava, Luxemburg, Monaco, Minsk, Ankara, Edinburgh
85 Ljubljana/Laibach, Riga, Tallinn, Vilnius/Wilna, Sarajevo, Tirana, Valletta, Skopje, Nikosia, Vatikanstadt, Cardiff, Belfast, Tiflis
100 Podgorica, Chisinau/Kischinau, Vaduz, Andorra la Vella, San Marino, Pristina/Prishtina, Jerewan/Eriwan, Baku

Nenne einen Bundesstaat der USA
10 Kalifornien/California, Texas, Florida, New York, Hawaii, Alaska
30 Nevada, Arizona, Ohio, Washington, Colorado, Utah, Georgia, Virginia, Illinois, Louisiana, Michigan, New Jersey, Massachusetts
60 Pennsylvania, Alabama, Tennessee, Mississippi, Oregon, North Carolina, South Carolina, New Mexico, Kentucky, Minnesota, Wisconsin, Indiana, Kansas, Montana, Oklahoma, Maryland, Maine
85 South Dakota, North Dakota, Nebraska, Iowa, Missouri, Arkansas, Idaho, Wyoming, Connecticut, West Virginia, Vermont
100 Delaware, Rhode Island, New Hampshire

Nenne eine deutsche Großstadt (über 100.000 Einwohner)
10 Berlin, Hamburg, München, Köln, Frankfurt am Main/Frankfurt, Stuttgart
30 Düsseldorf, Leipzig, Dortmund, Essen, Bremen, Dresden, Hannover, Nürnberg, Bonn, Augsburg, Mannheim, Karlsruhe, Freiburg, Regensburg
60 Duisburg, Bochum, Wuppertal, Bielefeld, Münster, Wiesbaden, Gelsenkirchen, Aachen, Kiel, Mainz, Magdeburg, Lübeck, Rostock, Erfurt, Kassel, Potsdam, Heidelberg, Darmstadt, Würzburg, Ulm, Ingolstadt, Wolfsburg, Braunschweig, Leverkusen, Chemnitz, Halle, Saarbrücken
85 Mönchengladbach, Krefeld, Oberhausen, Hagen, Oldenburg, Osnabrück, Ludwigshafen, Paderborn, Göttingen, Heilbronn, Pforzheim, Fürth, Erlangen, Trier, Koblenz, Jena, Bremerhaven, Cottbus, Mülheim an der Ruhr/Mülheim, Offenbach, Reutlingen
100 Hamm, Herne, Neuss, Solingen, Bottrop, Recklinghausen, Remscheid, Bergisch Gladbach, Moers, Siegen, Hildesheim, Gütersloh, Kaiserslautern, Salzgitter

Nenne einen Fluss, der durch Deutschland fließt
10 Rhein, Donau, Elbe, Isar, Main
30 Inn, Mosel, Weser, Oder, Neckar, Spree, Ruhr
60 Saale, Ems, Havel, Lech, Ilz, Saar, Lahn, Neiße, Altmühl, Fulda, Werra
85 Aller, Leine, Iller, Regen, Naab, Salzach, Vils, Rott, Sieg, Lippe, Eder, Unstrut, Mulde, Peene, Trave, Wupper, Ahr, Nahe, Pegnitz, Wertach
100 Eider, Oste, Oker, Schwarze Elster/Elster, Weiße Elster, Tauber, Jagst, Kocher, Ammer, Loisach, Würm, Warnow, Hunte, Wümme, Alster, Nidda, Schwalm, Rur, Erft, Wörnitz, Amper, Alz

Nenne ein Musikinstrument
10 Gitarre, Klavier, Schlagzeug, Geige/Violine, Flöte/Blockflöte, Trompete
30 Bass/E-Bass/Bassgitarre, Saxophon/Saxofon, Cello, Harfe, Keyboard, E-Gitarre, Trommel, Akkordeon, Klarinette, Posaune, Orgel, Querflöte, Mundharmonika, Triangel, Kontrabass, Dudelsack
60 Ukulele, Bratsche/Viola, Tuba, Oboe, Horn/Waldhorn, Xylophon/Xylofon, Banjo, Panflöte, Tamburin, Bongos/Bongo, Synthesizer, Fagott, Zither, Mandoline, Pauke, Cajon, Alphorn, Becken, Gong, Rassel, Kastagnetten, Glockenspiel, Flügel, Ziehharmonika
85 Cembalo, Sitar, Laute, Didgeridoo, Vibraphon/Vibrafon, Marimba, Hackbrett, Djembe, Piccoloflöte, Maultrommel, Kazoo, Balalaika, Steeldrum/Steelpan, Okarina, Leier, Piccolo, Konzertina, Bandoneon, Conga, Celesta, Englischhorn, Euphonium, Flügelhorn, Spinett, Vuvuzela
100 Theremin, Drehleier, Glasharmonika, Serpent, Schalmei, Krummhorn, Koto, Kora, Oud, Erhu, Bouzouki, Charango, Kalimba, Sousaphon, Shamisen, Tabla, Hang/Handpan, Nyckelharpa, Harmonium, Gambe/Viola da Gamba, Melodica, Bassklarinette, Dulcimer, Shakuhachi, Zink, Güiro, Cowbell/Kuhglocke, Singende Säge

Nenne ein Obst
10 Apfel, Banane, Birne, Orange, Erdbeere, Kirsche, Traube/Weintraube
30 Ananas, Kiwi, Mango, Zitrone, Pfirsich, Himbeere, Melone, Wassermelone, Pflaume, Blaubeere/Heidelbeere, Mandarine, Clementine
60 Aprikose, Nektarine, Brombeere, Johannisbeere, Stachelbeere, Papaya, Granatapfel, Feige, Maracuja, Limette, Grapefruit, Kokosnuss, Avocado, Zwetschge, Dattel, Litschi, Drachenfrucht/Pitaya, Honigmelone, Preiselbeere, Passionsfrucht
85 Kaki/Sharon, Sternfrucht/Karambole, Physalis, Quitte, Mirabelle, Guave, Pomelo, Rambutan, Cranberry, Holunderbeere, Kumquat, Kaktusfeige, Durian, Mangostane, Blutorange, Reneklode, Sauerkirsche, Pampelmuse, Hagebutte, Olive, Acaibeere/Acai, Gojibeere
100 Jackfrucht, Mispel, Tamarillo, Cherimoya, Longan, Kiwano, Schlehe, Tamarinde, Sanddorn, Yuzu, Jostabeere, Maulbeere, Boysenbeere, Aronia/Apfelbeere, Salak/Schlangenfrucht, Vogelbeere, Moltebeere, Kornelkirsche, Noni, Felsenbirne, Indianerbanane, Zitronatzitrone, Bergamotte, Acerola

Nenne ein Gemüse
10 Karotte/Möhre/Mohrrübe/Gelbe Rübe, Tomate, Gurke, Paprika, Brokkoli, Salat, Kartoffel/Erdapfel
30 Zucchini, Zwiebel, Aubergine, Spinat, Blumenkohl/Karfiol, Erbse, Mais, Kürbis, Knoblauch, Kohlrabi, Spargel, Radieschen, Bohne, Lauch/Porree, Sellerie, Kohl
60 Rosenkohl, Rotkohl/Blaukraut, Weißkohl/Weißkraut, Fenchel, Rettich, Rote Bete/Rote Beete/Rote Rübe, Süßkartoffel, Champignon, Grünkohl, Wirsing, Chicorée, Linse, Artischocke, Mangold, Rucola, Feldsalat, Kichererbse, Eisbergsalat, Kopfsalat, Chili, Ingwer, Pilz
85 Pastinake, Pak Choi, Chinakohl, Radicchio, Okra, Schwarzwurzel, Steckrübe, Topinambur, Edamame, Romanesco, Petersilienwurzel, Endivie, Meerrettich/Kren, Schalotte, Frühlingszwiebel, Peperoni, Spitzkohl, Staudensellerie, Romanasalat, Batavia, Kresse, Dicke Bohne/Ackerbohne/Saubohne, Zuckererbse/Zuckerschote
100 Maniok, Yamswurzel/Yams, Mairübe, Haferwurzel, Portulak, Kerbelwurzel, Bittermelone, Bambussprossen, Wasserkastanie, Taro, Stielmus/Rübstiel, Queller, Catalogna, Teltower Rübchen, Kardone/Cardy, Palmkohl/Schwarzkohl, Algen, Lotuswurzel, Daikon, Brunnenkresse, Guter Heinrich

Nenne eine Hunderasse
10 Labrador, Schäferhund/Deutscher Schäferhund, Dackel, Pudel, Golden Retriever, Mops
30 Husky, Chihuahua, Rottweiler, Beagle, Dalmatiner, Boxer, Border Collie, Französische Bulldogge, Bulldogge/Englische Bulldogge, Yorkshire Terrier/Yorkshire, Jack Russell Terrier/Jack Russell, Dobermann, Collie, Bernhardiner, Dogge/Deutsche Dogge
60 Berner Sennenhund, Malteser, Shih Tzu, Pitbull, Windhund, Cocker Spaniel, Australian Shepherd, Schnauzer, Zwergspitz/Pomeranian/Spitz, Akita, Shiba Inu/Shiba, Neufundländer, Weimaraner, Havaneser, West Highland Terrier/Westie, Staffordshire Terrier, Foxterrier, Bullterrier, Riesenschnauzer, Chow-Chow
85 Basset/Basset Hound, Rhodesian Ridgeback, Pekinese, Papillon, Leonberger, Setter/Irish Setter, Magyar Vizsla/Vizsla, Shar-Pei, Whippet, Greyhound, Corgi, Malinois, Hovawart, Afghane/Afghanischer Windhund, Bichon Frisé, Bobtail, Münsterländer, Samojede, Airedale Terrier, Kangal, Mastiff, Cane Corso, Pointer, Lagotto, Rehpinscher, Zwergpinscher/Pinscher, Deutsch Kurzhaar, Eurasier, Springer Spaniel, Bloodhound/Bluthund
100 Basenji, Barsoi, Komondor, Saluki, Azawakh, Briard, Puli, Kuvasz, Bearded Collie, Dogo Argentino, Affenpinscher, Norfolk Terrier, Bedlington Terrier, Irischer Wolfshund, Xoloitzcuintle, Appenzeller Sennenhund, Entlebucher Sennenhund, Lhasa Apso, Tibet Terrier, Beauceron, Otterhund, Boston Terrier, Kromfohrländer, Kooikerhondje, Galgo, Podenco, Wolfsspitz, Coton de Tuléar, Alaskan Malamute/Malamute

Nenne ein Tier, das im Meer lebt
10 Hai, Delfin, Wal, Fisch, Krake/Oktopus/Tintenfisch, Qualle
30 Seepferdchen, Orca/Schwertwal, Krabbe, Schildkröte/Meeresschildkröte, Seestern, Thunfisch, Rochen, Robbe, Garnele/Shrimp, Hummer, Clownfisch, Lachs, Blauwal, Muschel, Seehund, Krebs, Pinguin, Hering
60 Weißer Hai, Buckelwal, Pottwal, Seeigel, Makrele, Kabeljau/Dorsch, Seelöwe, Walross, Mantarochen, Kugelfisch, Hammerhai, Walhai, Muräne, Schwertfisch, Languste, Koralle, Seekuh, Auster, Kalmar, Sardine, Aal, Scholle, Doktorfisch, Narwal, Beluga, Krill, Sardelle
85 Seegurke, Seeanemone, Schweinswal, Rotfeuerfisch, Anglerfisch, Steinfisch, Barrakuda, Finnwal, Mondfisch, Tigerhai, Einsiedlerkrebs, Grönlandhai, Stachelrochen, Heilbutt, Steinbutt, Seezunge, Zackenbarsch, Nautilus, Nacktschnecke, Seeschlange, Seeteufel, Papageifisch, Drachenkopf, Schwamm, Miesmuschel, Kaiserfisch, Bullenhai, Seeotter, Riesenkalmar, Grindwal, Dugong, Schellfisch, Seehecht
100 Blobfisch, Fangschreckenkrebs, Fetzenfisch, Pfeilschwanzkrebs, Quastenflosser, Vampirtintenfisch, Portugiesische Galeere, Koboldhai, Riesenmaulhai, Fußballfisch, Seefeder, Riemenfisch, Meerechse, Igelfisch, Seespinne, Pistolenkrebs, Schiffshalter, Sepia, Plankton, Zwergwal, Grauwal, Seenadel, Knurrhahn, Seewespe, Entenmuschel, Seepocke, Wattwurm, Seeleopard, Mördermuschel/Riesenmuschel, Dumbo-Oktopus, Viperfisch, Seehase, Teppichhai, Lippfisch, Drückerfisch

Nenne einen Vogel
10 Adler, Taube, Spatz/Haussperling/Sperling, Amsel, Ente, Papagei, Möwe, Huhn/Hahn/Henne
30 Eule, Specht, Rabe, Krähe, Schwan, Storch, Pinguin, Strauß, Gans, Meise/Kohlmeise/Blaumeise, Falke, Flamingo, Pfau, Elster, Rotkehlchen, Geier, Schwalbe, Kolibri, Wellensittich, Bussard, Kanarienvogel, Uhu
60 Fink/Buchfink, Kuckuck, Star, Fasan, Reiher/Graureiher/Fischreiher, Truthahn/Pute, Kakadu, Albatros, Pelikan, Kranich, Nachtigall, Eisvogel, Zaunkönig, Drossel, Lerche, Habicht, Emu, Turmfalke, Kiwi, Kondor, Tukan, Seeadler, Wanderfalke, Schleiereule, Rotmilan/Milan, Mauersegler, Ara, Kleiber
85 Dompfaff/Gimpel, Bachstelze, Auerhahn, Rebhuhn, Wachtel, Kiebitz, Stieglitz/Distelfink, Zeisig, Dohle, Kormoran, Marabu, Ibis, Eichelhäher, Sperber, Waldkauz/Kauz, Haubentaucher, Austernfischer, Papageientaucher, Kakapo, Nandu, Kasuar, Goldammer, Blesshuhn/Blässhuhn, Zilpzalp, Pirol, Perlhuhn, Grünfink, Nymphensittich, Fischadler, Steinadler, Lachmöwe, Mönchsgrasmücke, Tölpel/Basstölpel, Buntspecht, Säbelschnäbler, Baumläufer, Webervogel
100 Wiedehopf, Bienenfresser, Neuntöter, Schnepfe, Rohrdommel, Wendehals, Ziegenmelker, Schuhschnabel, Sekretär, Trappe/Großtrappe, Hoatzin, Seidenschwanz, Kernbeißer, Wasseramsel, Raubwürger, Kookaburra/Lachender Hans, Quetzal, Leierschwanz, Bartgeier, Kampfläufer, Löffler, Brachvogel, Birkhahn, Schneehuhn, Tannenhäher, Harpyie, Paradiesvogel, Fregattvogel, Eissturmvogel, Trottellumme, Regenpfeifer, Wachtelkönig, Kreuzschnabel, Blauracke, Fichtenkreuzschnabel

Nenne ein Insekt
10 Biene, Fliege, Ameise, Mücke/Stechmücke, Käfer, Wespe, Schmetterling
30 Marienkäfer, Hummel, Heuschrecke/Grashüpfer, Libelle, Hornisse, Floh, Grille, Kakerlake/Schabe, Motte, Maikäfer
60 Wanze/Bettwanze, Laus, Gottesanbeterin, Hirschkäfer, Ohrwurm/Ohrenkneifer, Termite, Mistkäfer, Glühwürmchen/Leuchtkäfer, Bremse, Zikade, Blattlaus, Kartoffelkäfer, Borkenkäfer, Zitronenfalter, Stabheuschrecke, Silberfischchen, Nachtfalter, Fruchtfliege, Kopflaus, Schnake
85 Feuerwanze, Eintagsfliege, Wasserläufer, Pfauenauge/Tagpfauenauge, Holzwurm, Schwebfliege, Florfliege, Nashornkäfer, Skarabäus, Bombardierkäfer, Rosenkäfer, Waldameise, Admiral, Monarchfalter, Schwalbenschwanz, Kohlweißling, Tsetsefliege, Junikäfer, Mehlkäfer, Rüsselkäfer, Stinkwanze, Wandelndes Blatt, Gallwespe, Schlupfwespe, Speckkäfer, Moskito, Tigermücke
100 Goliathkäfer, Ameisenlöwe, Gelbrandkäfer, Maulwurfsgrille, Totengräber, Köcherfliege, Kamelhalsfliege, Rückenschwimmer, Herkuleskäfer, Taubenschwänzchen, Totenkopfschwärmer, Skorpionsfliege, Trauermücke, Schnellkäfer, Steinfliege, Holzbiene, Laufkäfer, Buchsbaumzünsler, Prachtkäfer, Wasserskorpion, Bockkäfer, Seidenspinner, Aurorafalter, Prozessionsspinner

Nenne einen Baum
10 Eiche, Tanne, Buche, Birke, Apfelbaum, Palme, Fichte
30 Kastanie, Ahorn, Kiefer, Linde, Weide, Kirschbaum, Pappel, Esche, Birnbaum
60 Ulme, Lärche, Erle, Mammutbaum/Sequoia, Olivenbaum, Zypresse, Walnussbaum/Nussbaum, Eukalyptus, Trauerweide, Pflaumenbaum, Zeder, Akazie, Platane, Orangenbaum, Zitronenbaum, Kokospalme, Mahagoni, Affenbrotbaum/Baobab, Teak, Pinie, Ginkgo, Haselnuss/Hasel
85 Eberesche/Vogelbeere, Robinie, Hainbuche, Eibe, Douglasie, Magnolie, Espe/Zitterpappel, Bonsai, Mandelbaum, Feigenbaum, Ebenholz, Holunder, Rotbuche, Blutbuche, Silberpappel, Zirbe/Zirbelkiefer, Kautschukbaum/Gummibaum, Mangobaum, Stieleiche, Korkeiche, Blautanne, Nordmanntanne, Mangrove, Maulbeerbaum, Rosskastanie, Edelkastanie/Esskastanie, Lebensbaum/Thuja, Redwood, Lorbeer
100 Elsbeere, Speierling, Tulpenbaum, Trompetenbaum, Araukarie, Mispel, Götterbaum, Blauglockenbaum/Paulownie, Balsabaum/Balsa, Drachenbaum, Amberbaum, Judasbaum, Hemlocktanne, Traubeneiche, Feldahorn, Kapokbaum, Tamariske, Mehlbeere, Hickory, Taschentuchbaum, Schwarzerle, Eisenholzbaum, Zürgelbaum, Johannisbrotbaum, Neembaum/Niembaum

Nenne eine Blume
10 Rose, Tulpe, Sonnenblume, Gänseblümchen, Nelke, Lilie, Löwenzahn
30 Orchidee, Narzisse/Osterglocke, Veilchen, Mohn/Mohnblume/Klatschmohn, Lavendel, Schneeglöckchen, Krokus, Hyazinthe, Geranie, Vergissmeinnicht, Margerite, Stiefmütterchen, Maiglöckchen, Hortensie
60 Chrysantheme, Dahlie, Primel, Kornblume, Gerbera, Aster, Petunie, Edelweiß, Pfingstrose, Ringelblume, Iris/Schwertlilie, Seerose, Enzian, Fuchsie, Begonie, Anemone, Glockenblume, Butterblume, Hibiskus, Distel, Weihnachtsstern, Calla, Amaryllis, Alpenveilchen, Christrose, Lotus/Lotusblume
85 Freesie, Ranunkel, Schlüsselblume, Tagetes/Studentenblume, Akelei, Rittersporn, Fingerhut, Lupine, Phlox, Zinnie, Kamelie, Azalee, Strelitzie/Paradiesvogelblume, Gladiole, Malve/Stockrose, Klee, Buschwindröschen, Eisenhut, Märzenbecher, Arnika, Hahnenfuß, Kapuzinerkresse, Jasmin, Kamille, Echinacea/Sonnenhut, Schleierkraut, Männertreu, Schmuckkörbchen/Cosmea, Usambaraveilchen, Fleißiges Lieschen, Löwenmäulchen
100 Protea, Passionsblume, Schachbrettblume, Bougainvillea, Türkenbund, Frauenschuh, Sumpfdotterblume, Küchenschelle, Lichtnelke, Wicke, Tränendes Herz, Hundsveilchen, Leberblümchen, Traubenhyazinthe, Blaustern, Zierlauch/Allium, Silberdistel, Wiesenschaumkraut, Storchschnabel, Bartnelke, Goldlack, Frangipani, Titanwurz, Herbstzeitlose, Winterling, Engelstrompete, Flockenblume, Skabiose, Levkoje, Taglilie, Jungfer im Grünen

Nenne eine Sportart
10 Fußball, Basketball, Tennis, Handball, Volleyball, Schwimmen
30 Hockey, Eishockey, Golf, Boxen, Turnen, Leichtathletik, Skifahren/Ski/Ski Alpin, Reiten, Tischtennis, Badminton/Federball, American Football/Football, Baseball, Rugby, Judo, Karate, Radfahren/Radsport, Joggen/Laufen, Surfen, Snowboarden/Snowboard, Tanzen, Klettern, Formel 1/Motorsport
60 Fechten, Rudern, Segeln, Bogenschießen, Biathlon, Skispringen, Eiskunstlauf, Marathon, Triathlon, Ringen, Gewichtheben, Darts, Squash, Kegeln, Bowling, Billard, Schach, Wasserball, Skaten/Skateboard/Skateboarden, Langlauf/Skilanglauf, Bob/Bobfahren, Taekwondo, Cricket, Yoga, Kickboxen, Weitsprung, Hochsprung, Wandern, Beachvolleyball, Kanu/Kajak, Parkour, Bodybuilding, Crossfit, Tauchen, Angeln, Aerobic, Speerwurf, Kugelstoßen
85 Curling, Rodeln, Lacrosse, Wasserspringen, Wrestling, Stabhochsprung, Diskuswurf/Diskus, Softball, Unihockey/Floorball, Faustball, Völkerball, Bouldern, Skeleton, Eisschnelllauf, Kitesurfen, Windsurfen, Sumo, Aikido, Kung Fu, Voltigieren, Dressurreiten, Springreiten, Zehnkampf, Cheerleading, Ultimate Frisbee/Frisbee, Padel, Snooker, Polo, Schießen, Sportschießen, Trampolin, Breakdance/Breaking, Capoeira, MMA, Muay Thai/Thaiboxen, Synchronschwimmen, Eisstockschießen, Rhythmische Sportgymnastik, Wakeboarden, Nordische Kombination, Hürdenlauf, Hammerwurf, Siebenkampf, Fünfkampf, Geräteturnen, Squaredance, Radball
100 Sepak Takraw, Pelota, Hurling, Korfball, Jugger, Pickleball, Racquetball, Schlagball, Unterwasserrugby, Kabaddi, Hornussen, Schwingen, Quidditch, Kendo, Boccia, Boule/Pétanque, Krocket/Croquet, Gorodki, Bossaball, Schachboxen, Spikeball/Roundnet, Rhönrad, Drachenboot, Apnoetauchen, Bandy, Kunstradfahren, Prellball, Ringtennis, Netball, Gaelic Football, Tauziehen, Orientierungslauf, Indiaca, Tchoukball, Wingsuit, Rollkunstlauf, Rollhockey, Slacklinen/Slackline, Einradhockey

Nenne eine Automarke
10 BMW, Mercedes/Mercedes-Benz, Audi, VW/Volkswagen, Porsche, Ferrari
30 Opel, Ford, Toyota, Tesla, Lamborghini, Fiat, Renault, Skoda, Seat, Peugeot, Hyundai, Volvo, Mini, Honda, Nissan, Citroën, Kia, Mazda
60 Bugatti, Maserati, Bentley, Rolls-Royce, Jaguar, Aston Martin, McLaren, Jeep, Chevrolet, Dodge, Mitsubishi, Suzuki, Dacia, Smart, Subaru, Alfa Romeo, Land Rover/Range Rover, Cupra, Lexus, Cadillac
85 BYD, Lancia, Saab, Lotus, Chrysler, Polestar, Pagani, Koenigsegg, Infiniti, MG, Trabant, Wartburg, Daihatsu, Rover, Hummer, Lada, Alpina, Alpine, Maybach, Buick, Pontiac, GMC, Lincoln, Isuzu, DS, Daewoo, Ssangyong, Genesis, NIO, Abarth, Rivian, Lucid, Ram
100 Borgward, NSU, DeLorean, Oldsmobile, Morgan, Tata, Horch, DKW, Simca, Triumph, Auto Union, Wiesmann, Rimac, Austin, Acura, Datsun, Talbot, Mercury, Hudson, Studebaker, Plymouth, Geely, Great Wall, Xpeng, Zeekr, Ora, Tatra, Aiways, Caterham, Moskwitsch, Wolga, Hongqi, De Tomaso, Glas, Goggomobil, Isetta, Lynk & Co, Vauxhall, Holden, Hispano-Suiza, Duesenberg, Spyker, Fisker, Packard, Chery

Nenne eine Käsesorte
10 Gouda, Mozzarella, Emmentaler, Camembert, Parmesan
30 Edamer, Feta, Brie, Cheddar, Gorgonzola, Butterkäse, Tilsiter, Leerdammer, Frischkäse, Bergkäse, Schafskäse, Ziegenkäse
60 Gruyère/Greyerzer, Raclette, Ricotta, Halloumi, Mascarpone, Roquefort, Appenzeller, Burrata, Limburger, Harzer/Harzer Roller/Handkäse, Hüttenkäse, Pecorino, Manchego, Romadur, Obatzda, Maasdamer, Quark, Blauschimmelkäse, Schmelzkäse, Allgäuer
85 Grana Padano, Provolone, Stilton, Tête de Moine, Münsterkäse/Munster, Reblochon, Taleggio, Weißlacker, Vacherin, Scamorza, Havarti, Comté, Esrom, Fontina, Babybel, Pepper Jack/Monterey Jack, Paneer, Cambozola, Trappistenkäse, Olmützer Quargel/Quargel, Chaumes, Gjetost/Brunost, Asiago, Chavroux, Bavaria Blu, Ziger, Kochkäse, Rotschmierkäse, Géramont, Le Tartare
100 Époisses, Morbier, Cabrales, Caciocavallo, Livarot, Sbrinz, Wensleydale, Red Leicester, Pont-l’Évêque, Saint-Nectaire, Danablu, Stracchino, Robiola, Altenburger Ziegenkäse, Milbenkäse, Casu Marzu, Bitto, Fourme d’Ambert, Bleu d’Auvergne, Tomme de Savoie/Tomme, Crottin de Chavignol, Queso Fresco, Double Gloucester, Steinbuscher, Vieux Boulogne, Cantal, Ossau-Iraty, Neufchâtel, Mimolette, Kaschkawal, Oaxaca, Idiazabal, Beaufort

Nenne eine Nudelsorte
10 Spaghetti, Penne, Fusilli/Spiralnudeln/Spirelli, Lasagne/Lasagneplatten, Tagliatelle, Makkaroni
30 Farfalle/Schmetterlingsnudeln, Spätzle, Tortellini, Ravioli, Rigatoni, Linguine, Bandnudeln, Gnocchi, Glasnudeln, Cannelloni
60 Pappardelle, Conchiglie/Muschelnudeln, Orecchiette, Fettuccine, Capellini, Vermicelli, Tortelloni, Ramen, Udon, Reisnudeln, Maultaschen, Orzo/Kritharaki, Mie-Nudeln/Mie, Hörnchen/Hörnchennudeln, Schupfnudeln, Buchstabennudeln, Bucatini, Cappelletti, Eiernudeln
85 Soba, Trofie, Bavette, Paccheri, Strozzapreti, Calamarata, Campanelle, Mafaldine, Cavatappi, Radiatori, Agnolotti, Ditalini, Mezze Maniche, Casarecce, Gemelli, Trenette, Spaghettoni, Gigli, Knöpfle, Cellentani, Suppennudeln, Pici, Tagliolini, Cavatelli
100 Malloreddus, Garganelli, Lumache, Ziti, Busiate, Anelli, Caserecce, Fregola, Corzetti, Croxetti, Sagne, Creste di Gallo, Ruote, Mezzelune, Spaghetti alla Chitarra, Reginette, Tortiglioni, Stelline, Su Filindeu, Somen, Scialatielli, Farfalline, Tubetti, Fagottini, Lagane, Pizzoccheri, Bigoli, Culurgiones

Nenne ein Gewürz oder Küchenkraut
10 Salz, Pfeffer, Paprika/Paprikapulver, Basilikum, Petersilie, Curry
30 Oregano, Zimt, Rosmarin, Schnittlauch, Thymian, Muskat/Muskatnuss, Chili/Chilipulver, Kümmel, Knoblauch, Minze/Pfefferminze, Dill, Vanille, Ingwer
60 Kurkuma, Koriander, Nelke/Gewürznelke, Salbei, Lorbeer/Lorbeerblatt, Anis, Safran, Kreuzkümmel/Cumin, Majoran, Kardamom, Cayennepfeffer, Sesam, Wacholder/Wacholderbeere, Senf/Senfkorn, Estragon, Sternanis, Kerbel, Zitronenmelisse/Melisse
85 Bohnenkraut, Piment, Fenchel/Fenchelsamen, Liebstöckel/Maggikraut, Bärlauch, Zitronengras, Bockshornklee, Lavendel, Kresse, Borretsch, Beifuß, Garam Masala, Kapern, Rosa Pfeffer, Schwarzkümmel, Sumach, Mohn, Zatar, Meerrettich, Sauerampfer, Pimpinelle, Waldmeister, Wasabi, Szechuanpfeffer/Sichuanpfeffer
100 Macis/Muskatblüte, Ysop, Asant/Asafoetida, Galgant, Tonkabohne, Annatto, Langpfeffer/Langer Pfeffer, Currykraut, Brennnessel, Makrut-Limette/Kaffirlimette/Kaffernlimette/Limettenblätter, Epazote, Ajowan, Süßholz/Lakritz, Paradieskörner, Shiso, Perilla, Mastix, Amchur, Eberraute, Süßdolde, Giersch, Ras el Hanout, Gundermann, Quendel, Weinraute, Berbere, Tamarinde

Nenne einen Cocktail oder Longdrink
10 Mojito, Caipirinha, Sex on the Beach, Piña Colada, Gin Tonic, Cuba Libre
30 Aperol Spritz, Margarita, Tequila Sunrise, Martini, Cosmopolitan, Long Island Iced Tea, Hugo, Moscow Mule, Bloody Mary, Mai Tai, Daiquiri/Strawberry Daiquiri, Wodka Energy, Wodka Lemon, Whisky Cola/Whiskey Cola, Swimming Pool, Zombie
60 Espresso Martini, White Russian, Negroni, Old Fashioned, Whiskey Sour, Blue Lagoon, Bellini, Limoncello Spritz, Lillet Wild Berry/Wild Berry Lillet, Screwdriver, Ipanema, Gin Fizz, Black Russian, Touchdown, Planter’s Punch, Manhattan, Mimosa, Caipiroska, Campari Orange, Munich Mule, Pornstar Martini, Campari Soda, Tom Collins, Amaretto Sour
85 Gin Basil Smash/Basil Smash, Singapore Sling, Dark and Stormy, Mint Julep, Kir Royal, Paloma, Sidecar, Gimlet, Sazerac, Pisco Sour, Bramble, Grasshopper, Americano, B-52, Kamikaze, Alexander/Brandy Alexander, Hurricane, French 75, Godfather, Flying Kangaroo, Bahama Mama, Harvey Wallbanger, Clover Club, Alabama Slammer, London Mule, Sgroppino, Rob Roy, Horse’s Neck, Bay Breeze, Sea Breeze, Rusty Nail, Batida de Coco, Watermelon Man
100 Aviation, Corpse Reviver, Boulevardier, Last Word, Vesper, Penicillin, Paper Plane, Trinidad Sour, Ramos Gin Fizz, Southside, Bee’s Knees, Hemingway Special, Monkey Gland, Vieux Carré, Painkiller, Jungle Bird, Michelada, Stinger, Tommy’s Margarita, Bronx, Between the Sheets, Naked and Famous, Mary Pickford, White Lady, Angel Face, El Presidente, Fog Cutter, Tuxedo, Blood and Sand, Prince of Wales, Green Beast, Garibaldi, Spritz Veneziano, Martinez, Japanese Slipper

Nenne ein Gesellschaftsspiel (Brett, Karten oder Würfel)
10 Monopoly, Mensch ärgere Dich nicht, UNO, Schach, Risiko, Kniffel/Yahtzee
30 Die Siedler von Catan/Siedler/Catan, Scrabble, Cluedo, Memory, Mau-Mau, Poker, Activity, Tabu, Dame, Mühle, Skat, Jenga, Vier gewinnt, Spiel des Lebens, Halma, Rommé, Schafkopf, Trivial Pursuit
60 Carcassonne, Black Jack/Blackjack/17 und 4, Phase 10, Exploding Kittens, Skip-Bo, Backgammon, Scotland Yard, Wizard, Codenames, Zug um Zug, Domino, Schiffe versenken, Twister, Black Stories, Wer bin ich, Solitaire/Solitär, Ligretto, Bohnanza, Cards Against Humanity, Watten, Doppelkopf, Lotti Karotti, Stadt Land Fluss, Stratego, Looping Louie, Pictionary, Dixit, Das verrückte Labyrinth/Labyrinth, Rummikub, Quartett, Werwölfe/Die Werwölfe von Düsterwald, Munchkin, Privacy, Hotel, Schwimmen, Kakerlakak, Halli Galli, Mikado, Bridge, Canasta
85 6 nimmt, Dobble, Azul, Pandemie, Just One, Wingspan/Flügelschlag, Terraforming Mars, Qwirkle, Dog, Malefiz, Ubongo, Elfer raus, Kingdomino, Heckmeck, Camel Up, Hanabi, Sagaland, Stone Age, Dominion, Concept, Splendor, Gloomhaven, Agricola, Tac, Kuhhandel, Arschloch, Therapy, Die Legenden von Andor/Andor, Die Crew, Cabo, Outburst, Set, Tichu, Exit, Unlock, Nobody is perfect, Go, Ohne Furcht und Adel, Cascadia, Bluff, Mastermind, Colt Express, Heroquest, Sagrada, Villen des Wahnsinns, Zombicide, Mysterium, Schwarzer Peter, Das Dorf, Shut the Box, Mahjong, Mauscheln, Hase und Igel, Can’t Stop, Hol’s der Geier, Bang, Love Letter, Similo, MicroMacro, Decrypto
100 Puerto Rico, El Grande, Tikal, Torres, Elfenland, Manhattan, Café International, Barbarossa, Tigris und Euphrat/Euphrat und Tigris, Twilight Imperium, Twilight Struggle, Brass, Scythe, Gaia Project, Terra Mystica, Everdell, Ark Nova, Abalone, Reversi/Othello, Quarto, Diplomacy, Axis and Allies, Junta, Citadels, Kalaha/Mancala, Shogi, Orléans, Great Western Trail, Sky Team, Heat, Istanbul, Village, Broom Service, Qango, Hive, Pairs, Funkenschlag, Durch die Wüste, Race for the Galaxy, Root, Die Burgen von Burgund, Paleo, Dorfromantik, Living Forest, Imhotep, Raja, Tal der Könige, Keltis, Niagara, Thurn und Taxis, Zooloretto, Finca, Mölkky, Parcheesi, Senet

Nenne ein chemisches Element
10 Sauerstoff, Wasserstoff, Gold, Silber, Eisen, Kohlenstoff, Helium
30 Kupfer, Stickstoff, Aluminium, Uran, Blei, Zink, Natrium, Calcium/Kalzium, Magnesium, Kalium, Chlor, Schwefel, Quecksilber, Neon, Lithium
60 Phosphor, Platin, Titan, Zinn, Nickel, Silicium/Silizium, Jod/Iod, Fluor, Plutonium, Argon, Brom, Chrom, Kobalt/Cobalt, Radium, Arsen, Mangan, Bor, Wolfram, Krypton, Xenon, Radon, Beryllium
85 Barium, Strontium, Cäsium/Caesium, Selen, Vanadium, Palladium, Cadmium, Antimon, Polonium, Germanium, Gallium, Indium, Iridium, Osmium, Einsteinium, Bismut/Wismut, Molybdän, Rubidium, Thorium, Neodym, Rhodium, Americium, Francium, Tellur, Thallium, Zirkonium/Zirconium, Scandium, Curium, Niob, Tantal, Yttrium
100 Astat, Technetium, Ruthenium, Lanthan, Cer, Praseodym, Promethium, Samarium, Europium, Gadolinium, Terbium, Dysprosium, Holmium, Erbium, Thulium, Ytterbium, Lutetium, Hafnium, Rhenium, Actinium, Protactinium, Neptunium, Berkelium, Californium, Fermium, Mendelevium, Nobelium, Lawrencium, Rutherfordium, Dubnium, Seaborgium, Bohrium, Hassium, Meitnerium, Darmstadtium, Roentgenium, Copernicium, Nihonium, Flerovium, Moscovium, Livermorium, Tenness/Tennessine, Oganesson

Nenne einen Beruf im Handwerk
10 Bäcker/Bäckerin, Maurer, Elektriker/Elektroniker, Schreiner/Tischler, Maler/Lackierer/Maler und Lackierer, Friseur/Frisör/Friseurin
30 Metzger/Fleischer/Schlachter, Dachdecker, Zimmermann/Zimmerer, Klempner/Installateur, Schlosser, Konditor, Fliesenleger, Schmied, Mechaniker/Kfz-Mechaniker/Kfz-Mechatroniker/Automechaniker, Schornsteinfeger/Kaminkehrer, Schneider, Schuster/Schuhmacher
60 Glaser, Optiker/Augenoptiker, Goldschmied, Gärtner, Uhrmacher, Steinmetz, Müller, Brauer/Bierbrauer, Zahntechniker, Töpfer/Keramiker, Metallbauer, Hörakustiker, Heizungsbauer/Anlagenmechaniker, Spengler, Schweißer, Hufschmied, Trockenbauer, Bodenleger, Stuckateur, Sattler, Raumausstatter, Fotograf, Gerüstbauer, Kosmetiker, Buchbinder, Polsterer, Dreher
85 Orgelbauer, Geigenbauer, Instrumentenbauer, Ofenbauer/Kachelofenbauer, Kürschner, Böttcher/Fassbinder, Büchsenmacher, Drechsler, Orthopädietechniker, Orthopädieschuhmacher, Klavierbauer, Bootsbauer, Weber, Estrichleger, Karosseriebauer, Kältetechniker, Landmaschinenmechaniker/Landmaschinenmechatroniker, Graveur, Korbmacher/Korbflechter, Glasbläser, Bestatter, Drucker, Holzbildhauer, Straßenbauer, Feinwerkmechaniker, Werkzeugmacher, Winzer, Schilderhersteller, Pflasterer, Rollladenbauer, Modellbauer, Zweiradmechaniker, Silberschmied, Vergolder
100 Seiler/Reepschläger, Wagner/Stellmacher, Bürstenmacher/Bürstenbinder, Wachszieher/Kerzenmacher, Brunnenbauer, Köhler, Gerber, Hutmacher/Modist, Segelmacher, Glockengießer, Küfer, Sticker, Klöppler, Siebdrucker, Zinngießer, Schäffler, Messerschmied, Handschuhmacher, Bogenbauer, Posamentierer, Chirurgiemechaniker, Edelsteinschleifer/Edelsteinfasser, Parkettleger, Weintechnologe, Galvaniseur, Steinbildhauer, Maßschneider, Mälzer, Täschner, Schindelmacher, Harfenbauer, Perückenmacher/Maskenbildner, Holzschuhmacher

Nenne ein Werkzeug
10 Hammer, Säge, Schraubenzieher/Schraubendreher, Zange, Bohrmaschine/Bohrer
30 Akkuschrauber, Schraubenschlüssel/Maulschlüssel, Axt, Feile, Meißel, Schere, Wasserwaage, Messer, Schaufel, Spaten, Zollstock/Meterstab, Kreissäge, Stichsäge, Spachtel, Pinsel, Kettensäge/Motorsäge
60 Rohrzange, Beil, Kombizange, Inbusschlüssel/Inbus, Hobel, Pickel/Spitzhacke, Maßband, Cutter/Cuttermesser/Teppichmesser, Lötkolben, Schleifmaschine, Handsäge, Flex/Winkelschleifer, Brecheisen/Brechstange, Bohrhammer, Schraubzwinge, Tacker, Seitenschneider, Kelle/Maurerkelle, Ratsche/Knarre, Schleifpapier, Rechen/Harke, Vorschlaghammer, Kneifzange, Schraubstock, Heckenschere, Klebepistole/Heißklebepistole, Farbroller, Fräse, Laubsäge, Bügelsäge, Presslufthammer, Gummihammer, Schweißgerät, Spitzzange
85 Raspel, Drehmomentschlüssel, Messschieber/Schieblehre, Stechbeitel/Beitel, Gehrungssäge, Fuchsschwanz, Kappsäge, Oberfräse, Bandschleifer, Exzenterschleifer, Wasserpumpenzange, Stemmeisen, Phasenprüfer/Spannungsprüfer, Körner, Abisolierzange, Crimpzange, Nietzange, Bolzenschneider, Rohrschneider, Fliesenschneider, Bandsäge, Multitool, Tischkreissäge, Steckschlüssel, Nuss, Winkel/Anschlagwinkel, Säbelsäge, Heißluftpistole, Glasschneider, Lot/Senkblei, Dremel, Zirkel, Sense, Sichel, Ringschlüssel, Deltaschleifer, Gabelschlüssel, Engländer/Rollgabelschlüssel
100 Dechsel, Ahle, Zugmesser/Ziehmesser, Gewindeschneider, Reibahle, Senker, Durchschlag/Durchtreiber, Streichmaß, Amboss, Mikrometerschraube/Messschraube, Schropphobel, Spaltkeil, Nageleisen/Kuhfuß/Geißfuß, Lochzange, Lochsäge, Forstnerbohrer, Abzieher, Schränkeisen, Gratsäge, Feinsäge, Schmiege, Blechschere, Sappie, Latthammer, Drehbank, Kluppe, Knabber, Reißnadel, Glättkelle, Zahnkelle, Stockhammer, Fäustel, Zentrierbohrer, Schlagschnur, Rundzange, Feilkloben, Japansäge

Nenne einen Tanz oder Tanzstil
10 Walzer/Wiener Walzer, Tango, Salsa, Hip-Hop, Ballett, Breakdance
30 Discofox, Rumba, Cha-Cha-Cha/Cha-Cha, Samba, Jive, Foxtrott, Quickstep, Paso Doble, Flamenco, Rock ’n’ Roll, Zumba, Twist, Stepptanz/Steppen, Polka, Macarena, Lambada
60 Langsamer Walzer, Slowfox, Swing, Bachata, Schuhplattler, Contemporary, Jazzdance/Jazz, Bauchtanz, Merengue, Limbo, Capoeira, Volkstanz, Moonwalk, Twerken, Mambo, Lindy Hop, Charleston, Line Dance, Pogo, Modern Dance, Poledance, Ententanz, Sirtaki, Boogie/Boogie-Woogie, Streetdance, Headbangen, Gangnam Style, Floss
85 Kizomba, Zouk, Reggaeton, Dancehall, Krumping/Krump, Popping, Locking, Voguing, Can-Can, Bossa Nova, Menuett, Square Dance, Hustle, West Coast Swing, Shuffle, Landler/Ländler, Zwiefacher, Irish Dance/Riverdance, Kasatschok, Hula, Haka, Dabke, Electric Slide, Balboa, Jumpstyle, House, Milonga, Forró, Cumbia, Gardetanz, Tarantella, Csárdás, Waacking
100 Bhangra, Kathak, Bharatanatyam, Mazurka, Gavotte, Sarabande, Allemande, Courante, Bourrée, Gigue, Polonaise, Pavane, Quadrille, Galopp, Rheinländer, Hornpipe, Shimmy, Black Bottom, Kuduro, Halling, Halay, Hora, Butoh, Kabuki, Farandole, Saltarello, Contredanse, Française, Sevillana, Kolo, Tinikling, Sardana, Fandango, Bolero, Jarana, Danzón, Rigaudon, Siciliano

Nenne einen Disney- oder Pixar-Film
10 Der König der Löwen, Die Eiskönigin/Frozen/Die Eiskönigin – Völlig unverfroren, Findet Nemo, Toy Story, Cars, Arielle/Arielle die Meerjungfrau
30 Aladdin, Das Dschungelbuch, Bambi, Schneewittchen/Schneewittchen und die sieben Zwerge, Cinderella, Die Schöne und das Biest, Mulan, Vaiana, Ratatouille, Oben, Die Monster AG, Alles steht Kopf, Peter Pan, Rapunzel/Rapunzel – Neu verföhnt, Dumbo, Pinocchio, Zoomania, Encanto, Coco, WALL-E, 101 Dalmatiner
60 Susi und Strolch, Aristocats, Tarzan, Lilo und Stitch/Lilo & Stitch, Pocahontas, Hercules, Robin Hood, Cap und Capper, Die Unglaublichen, Dornröschen, Merida/Merida – Legende der Highlands, Findet Dorie, Alice im Wunderland, Bärenbrüder, Der Glöckner von Notre Dame, Küss den Frosch, Fluch der Karibik, Baymax, Winnie Puuh/Winnie Pooh, Bernard und Bianca, Das große Krabbeln, Mary Poppins, Soul, Luca, Ralph reichts/Ralph reicht’s, Rot, Die Monster Uni, High School Musical, Elemental
85 Basil der große Mäusedetektiv/Basil, Die Hexe und der Zauberer, Oliver und Co, Taran und der Zauberkessel, Atlantis, Der Schatzplanet, Die Kühe sind los, Himmel und Huhn, Bolt, Fantasia, Ein Königreich für ein Lama, Onward, Triff die Robinsons, Lightyear, Arlo und Spot, Maleficent, Raya und der letzte Drache/Raya, Wish, Verwünscht, Planes, Dinosaurier, Strange World, Zoomania 2, Hoppers, Ein toller Käfer, Pete’s Dragon, Elio, Cruella, Vaiana 2, Alles steht Kopf 2
100 Saludos Amigos, Drei Caballeros, Fröhlich Frei Spaß dabei, Make Mine Music, Musik Tanz und Rhythmus, Die Abenteuer von Ichabod und Taddäus Kröte, Die tollkühne Hexe in ihrem fliegenden Bett, Tron, Onkel Remus’ Wunderland, Elliot das Schmunzelmonster, Chaos im Netz, Der Fuchs und das Mädchen, Hocus Pocus, Freaky Friday, 20.000 Meilen unter dem Meer, Flubber, Die Schatzinsel, Plötzlich Prinzessin, Das Vermächtnis der Tempelritter, John Carter

Nenne eine Figur aus Harry Potter
10 Harry Potter/Harry, Hermine Granger/Hermine, Ron Weasley/Ron, Albus Dumbledore/Dumbledore, Lord Voldemort/Voldemort/Tom Riddle, Hagrid/Rubeus Hagrid
30 Severus Snape/Snape, Draco Malfoy/Draco/Malfoy, Dobby, Sirius Black/Sirius, Professor McGonagall/McGonagall/Minerva McGonagall, Ginny Weasley/Ginny, Neville Longbottom/Neville, Luna Lovegood/Luna, Fred Weasley/Fred, George Weasley/George, Hedwig
60 Bellatrix Lestrange/Bellatrix, Lucius Malfoy/Lucius, Remus Lupin/Lupin, Dolores Umbridge/Umbridge, Cedric Diggory/Cedric, Dudley Dursley/Dudley, Percy Weasley/Percy, Cho Chang/Cho, Molly Weasley/Molly, Arthur Weasley/Arthur, Vernon Dursley/Onkel Vernon, Petunia Dursley/Tante Petunia, Mad-Eye Moody/Moody/Alastor Moody, Peter Pettigrew/Wurmschwanz/Pettigrew, Fleur Delacour/Fleur, Viktor Krum/Krum, Maulende Myrte/Myrte, Kreacher, Lily Potter, James Potter, Crabbe/Vincent Crabbe, Goyle/Gregory Goyle, Fawkes, Seidenschnabel, Gilderoy Lockhart/Lockhart, Professor Quirrell/Quirrell, Filch/Argus Filch, Nagini, Krätze, Fast Kopfloser Nick, Peeves
85 Nymphadora Tonks/Tonks, Horace Slughorn/Slughorn, Seamus Finnigan/Seamus, Dean Thomas/Dean, Bill Weasley/Bill, Charlie Weasley/Charlie, Cornelius Fudge/Fudge, Professor Flitwick/Flitwick, Professor Sprout/Sprout, Professor Trelawney/Trelawney/Sybill Trelawney, Kingsley Shacklebolt/Kingsley, Rita Kimmkorn, Ollivander/Garrick Ollivander, Gellert Grindelwald/Grindelwald, Narzissa Malfoy/Narzissa, Lavender Brown/Lavender, Parvati Patil/Parvati, Padma Patil/Padma, Barty Crouch/Barty Crouch Junior, Madam Pomfrey/Pomfrey, Krummbein, Fluffy, Aragog, Xenophilius Lovegood/Xenophilius, Regulus Black/Regulus, Fenrir Greyback/Greyback, Pansy Parkinson/Pansy, Katie Bell, Angelina Johnson/Angelina, Oliver Wood/Wood, Lee Jordan, Winky, Griphook, Helena Ravenclaw/Graue Dame, Blutiger Baron, Mrs. Norris, Fang, Madame Hooch/Hooch, Olympe Maxime/Madame Maxime, Igor Karkaroff/Karkaroff, Salazar Slytherin, Godric Gryffindor, Rowena Ravenclaw, Helga Hufflepuff
100 Aberforth Dumbledore/Aberforth, Ariana Dumbledore/Ariana, Bathilda Bagshot, Mundungus Fletcher/Mundungus, Rufus Scrimgeour/Scrimgeour, Corban Yaxley/Yaxley, Antonin Dolohow/Dolohow, Theodore Nott, Blaise Zabini/Zabini, Colin Creevey, Dennis Creevey, Arabella Figg, Nicolas Flamel, Firenze, Bane, Grawp, Amos Diggory, Stan Shunpike, Ernie Macmillan, Hannah Abbott, Justin Finch-Fletchley, Susan Bones, Amelia Bones, Marietta Edgecombe, Zacharias Smith, Romilda Vane, Cormac McLaggen, Marcus Flint, Tante Magda, Madam Rosmerta/Rosmerta, Madam Pince, Alicia Spinnet, Professor Binns, Wilhelmina Raue-Pritsche, Merope Gaunt, Vorlost Gaunt, Ludo Bagman, Bertha Jorkins, Pius Thicknesse, Elphias Doge, Teddy Lupin, Albus Severus Potter, Scorpius Malfoy, Rose Weasley, Hugo Weasley, Gabrielle Delacour, Bogrod, Phineas Nigellus

Nenne einen Superhelden oder eine Superheldin
10 Superman, Batman, Spider-Man/Spiderman, Iron Man, Hulk, Captain America, Thor, Wonder Woman
30 Black Panther, Flash/The Flash, Aquaman, Deadpool, Black Widow, Wolverine, Ant-Man, Robin, Supergirl, Catwoman, Doctor Strange/Dr. Strange, Hawkeye, Green Lantern
60 Captain Marvel, Daredevil, Scarlet Witch, Batgirl, Vision, Groot, Star-Lord, Rocket Raccoon/Rocket, Falcon, Professor X, Storm, Cyclops, Shazam, Cyborg, Green Arrow, Hellboy, Venom, Punisher, Human Torch/Fackel, Silver Surfer, Das Ding/The Thing/Die Dinge, Mr. Fantastic, Invisible Woman/Die Unsichtbare, Mr. Incredible, Elastigirl, Winter Soldier, Gamora, Drax, Loki, Quicksilver, Hancock, Kick-Ass
85 Ghost Rider, Blade, Luke Cage, Jessica Jones, Iron Fist, Moon Knight, She-Hulk, Ms. Marvel, Shang-Chi, Nightwing, Starfire, Raven, Beast Boy, Jean Grey/Phoenix, Beast, Rogue, Nightcrawler, Gambit, Wasp/The Wasp, War Machine, Mantis, Nebula, Martian Manhunter, Spawn, Homelander, Starlight, Constantine, Captain Britain, Batwoman, Black Canary, Hit-Girl, Saitama/One Punch Man, Frozone, Miraculous Ladybug/Ladybug, Cat Noir, Darkwing Duck, Phantomias, Hawkgirl, Blue Beetle, Static Shock, Miles Morales, Spider-Gwen, Elektra, Doctor Fate, Zatanna, Black Adam
100 Namor, Cable, Domino, Colossus, Iceman, Angel, Kitty Pryde/Shadowcat, Bishop, Psylocke, Sentry, Nova, Adam Warlock, Sersi, Ikaris, Kate Bishop, America Chavez, Ironheart, Squirrel Girl, Cloak, Dagger, Booster Gold, Plastic Man, Swamp Thing, Animal Man, Huntress, Firestorm, Atom, Hawkman, Mister Miracle, Rorschach, Dr. Manhattan/Doctor Manhattan, Nite Owl, Ozymandias, Silk Spectre, Invincible, The Tick, The Shadow, Phantom, Wildcat, Vixen, Orion, Jubilee, Havok, Polaris, Quasar, Wonder Man, Hercules, Black Bolt, Medusa, Moon Girl, Peacemaker, Bouncing Boy, The Mask, Captain Planet, Mighty Mouse, Thunderbird, Speedball

Nenne eine Währung (auch ehemalige)
10 Euro, Dollar/US-Dollar, Yen, Pfund/Britisches Pfund, Franken/Schweizer Franken, Mark/D-Mark/Deutsche Mark
30 Rubel, Lira, Zloty, Krone, Rupie, Peso, Yuan/Renminbi, Schilling, Kuna, Franc, Forint, Bitcoin, Gulden
60 Baht, Won, Real, Dinar, Peseta, Drachme, Rand, Dirham, Lew, Leu, Schekel, Reichsmark, Rappen, Hrywnja, Pfennig, Cent, Taler, Tschechische Krone, Penny, Escudo, Riyal/Rial
85 Dong, Ringgit, Rupiah, Bolivar, Sol, Tugrik/Tögrög, Lek, Shilling, Tolar, Finnmark, Lari, Naira, Denar, Groschen, Kreuzer, Heller, Guinee, Tenge, Dukaten/Dukat, Taka, Ethereum, Kyat, Kip, Birr, Boliviano, Colon, Pesewa, Manat, Sesterz, Ostmark, Rentenmark, Kopeke, Lats, Litas, Irisches Pfund
100 Cedi, Quetzal, Lempira, Balboa, Guarani, Cordoba, Gourde, Kwacha, Metical, Pula, Dalasi, Ouguiya, Ariary, Loti, Lilangeni, Nakfa, Leone, Kwanza, Dram, Som, Sum, Somoni, Riel, Ngultrum, Rufiyaa, Pataca, Paʻanga, Tala, Vatu, Kina, Aureus, Obolus, Batzen, Sucre, Austral, Cruzeiro, Karbowanez, ECU, Afghani, Florin, Lepta

Nenne eine Sprache
10 Englisch, Deutsch, Französisch, Spanisch, Italienisch, Russisch, Chinesisch
30 Türkisch, Arabisch, Portugiesisch, Polnisch, Japanisch, Griechisch, Latein, Holländisch/Niederländisch, Schwedisch, Kroatisch, Tschechisch, Ungarisch, Koreanisch, Dänisch, Norwegisch
60 Hindi, Finnisch, Serbisch, Rumänisch, Bulgarisch, Ukrainisch, Albanisch, Hebräisch, Persisch/Farsi, Thai/Thailändisch, Vietnamesisch, Isländisch, Slowenisch, Slowakisch, Bosnisch, Mandarin, Kurdisch, Esperanto, Afrikaans, Katalanisch, Plattdeutsch/Niederdeutsch, Irisch, Swahili/Suaheli, Indonesisch, Gebärdensprache
85 Urdu, Bengalisch, Tamil/Tamilisch, Baskisch, Walisisch, Gälisch, Estnisch, Lettisch, Litauisch, Maltesisch, Luxemburgisch, Kasachisch, Mongolisch, Georgisch, Armenisch, Mazedonisch, Schottisch/Schottisch-Gälisch, Jiddisch, Rätoromanisch, Punjabi/Pandschabi, Kantonesisch, Somali, Zulu, Tagalog/Filipino, Malaiisch, Sorbisch, Friesisch, Altgriechisch, Sanskrit, Klingonisch, Aserbaidschanisch, Paschtu, Belarussisch/Weißrussisch, Aramäisch, Nepali/Nepalesisch, Dari, Romani, Galicisch, Tibetisch, Usbekisch, Elbisch, Khmer, Laotisch, Birmanisch
100 Xhosa, Yoruba, Igbo, Hausa, Amharisch, Tigrinya, Quechua, Nahuatl, Maori, Hawaiianisch, Bretonisch, Kornisch, Färöisch, Sardisch, Korsisch, Okzitanisch, Ladinisch, Friaulisch, Telugu, Marathi, Gujarati, Malayalam, Kannada, Singhalesisch, Uigurisch, Kirgisisch, Tadschikisch, Turkmenisch, Tatarisch, Tschetschenisch, Javanisch, Aymara, Guarani, Navajo, Cherokee, Inuktitut, Grönländisch, Samisch, Manx, Wolof, Lingala, Kinyarwanda, Setswana, Shona, Berberisch, Koptisch, Akkadisch, Sumerisch, Ainu, Dothraki, Na’vi, Volapük, Interlingua, Ido, Haitianisch/Haitianisches Kreol, Papiamento, Oromo, Twi, Bambara, Malagasy/Madagassisch, Samoanisch, Fidschi, Tok Pisin

Nenne einen Gott oder eine Göttin der griechischen Mythologie
10 Zeus, Poseidon, Hades, Athene/Athena, Aphrodite, Apollon/Apollo
30 Hera, Ares, Hermes, Artemis, Dionysos, Eros
60 Demeter, Hephaistos, Nike, Hestia, Persephone, Gaia, Kronos, Pan, Helios, Uranos, Morpheus, Atlas, Prometheus
85 Eris, Hypnos, Thanatos, Nemesis, Hekate, Selene, Eos, Tyche, Iris, Rhea, Chaos, Hebe, Asklepios, Themis, Nyx, Okeanos, Triton, Charon, Hygieia, Boreas, Zephyr/Zephyros, Leto, Chronos
100 Erebos, Tartaros, Äolus/Aiolos, Mnemosyne, Hyperion, Metis, Tethys, Phoebe/Phoibe, Momos, Phobos, Deimos, Amphitrite, Nereus, Proteus, Priapos, Harmonia, Euterpe, Klio, Kalliope, Terpsichore, Thalia, Urania, Erato, Melpomene, Polyhymnia, Pontos, Aither, Hemera, Moros, Notos, Euros, Eirene, Dike, Peitho, Plutos, Eileithyia, Iapetos, Koios, Krios, Theia, Epimetheus, Kratos, Klotho, Lachesis, Atropos, Ker, Paian, Hymenaios

Nenne einen Edelstein oder Schmuckstein
10 Diamant, Rubin, Smaragd, Saphir
30 Amethyst, Opal, Bernstein, Topas, Jade, Türkis, Perle, Bergkristall/Kristall, Rosenquarz, Quarz
60 Granat, Aquamarin, Turmalin, Achat, Lapislazuli, Onyx, Mondstein, Tigerauge, Citrin/Zitrin, Malachit, Jaspis, Obsidian, Koralle, Zirkon, Zirkonia
85 Peridot/Olivin, Karneol, Tansanit, Hämatit, Rauchquarz, Spinell, Labradorit, Aventurin, Beryll, Fluorit, Alexandrit, Sonnenstein, Rhodonit, Pyrit, Chalcedon, Heliotrop, Selenit, Amazonit, Sodalith, Karfunkel, Falkenauge, Lavastein
100 Morganit, Chrysopras, Iolith, Kunzit, Charoit, Larimar, Sugilith, Rhodochrosit, Azurit, Chrysoberyll, Goshenit, Heliodor, Painit, Sardonyx, Serpentin, Unakit, Apatit, Moldavit, Benitoit, Andalusit, Prehnit, Kyanit/Disthen, Sphen/Titanit, Tsavorit, Almandin, Demantoid, Rubellit, Gagat/Jett, Bronzit, Magnesit, Howlith, Ametrin, Euklas, Dumortierit, Taaffeit, Musgravit, Lepidolith, Angelit

Nenne einen Dinosaurier oder ein Urzeitreptil
10 Tyrannosaurus Rex/T-Rex/Tyrannosaurus, Triceratops, Velociraptor/Raptor, Stegosaurus, Brachiosaurus
30 Langhals/Langhalsdino, Flugsaurier, Pterodactylus/Pterodaktylus, Diplodocus, Ankylosaurus, Brontosaurus, Spinosaurus
60 Parasaurolophus, Allosaurus, Iguanodon, Mosasaurus, Pteranodon, Plesiosaurus, Dilophosaurus, Archaeopteryx, Pachycephalosaurus, Megalosaurus, Ichthyosaurus, Apatosaurus, Compsognathus
85 Gallimimus, Carnotaurus, Giganotosaurus, Baryonyx, Protoceratops, Deinonychus, Argentinosaurus, Oviraptor, Styracosaurus, Therizinosaurus, Utahraptor, Plateosaurus, Coelophysis, Quetzalcoatlus, Dimetrodon, Edmontosaurus, Dimorphodon, Troodon, Maiasaura, Elasmosaurus, Titanosaurus, Ceratosaurus
100 Kentrosaurus, Amargasaurus, Psittacosaurus, Microraptor, Hadrosaurus, Corythosaurus, Lambeosaurus, Carcharodontosaurus, Suchomimus, Albertosaurus, Gorgosaurus, Tarbosaurus, Eoraptor, Herrerasaurus, Deinocheirus, Ornithomimus, Struthiomimus, Camarasaurus, Mamenchisaurus, Patagotitan, Pachyrhinosaurus, Chasmosaurus, Torosaurus, Stygimoloch, Euoplocephalus, Hypsilophodon, Scelidosaurus, Liopleurodon, Tylosaurus, Kronosaurus, Rhamphorhynchus, Ornitholestes, Acrocanthosaurus, Megaraptor, Concavenator, Nothosaurus, Tanystropheus, Sauropelta, Nodosaurus, Ouranosaurus, Europasaurus, Dreadnoughtus, Supersaurus, Mononykus, Sinosauropteryx, Dakotaraptor

Nenne einen Körperteil oder ein Organ
10 Arm, Bein, Kopf, Hand, Fuß, Herz, Nase, Auge, Finger
30 Bauch, Ohr, Mund, Knie, Rücken, Lunge, Leber, Niere, Magen, Gehirn/Hirn, Schulter, Hals, Zeh/Zehe, Ellenbogen/Ellbogen, Po/Hintern/Gesäß, Haut, Brust, Zunge, Zahn/Zähne, Haar/Haare, Darm
60 Milz, Daumen, Ferse, Wade, Kinn, Stirn, Oberschenkel, Unterarm, Schienbein, Nacken, Bauchnabel, Hüfte, Handgelenk, Augenbraue, Wimper, Fingernagel, Gallenblase/Galle, Blinddarm, Bauchspeicheldrüse, Blase/Harnblase, Wirbelsäule, Rippe, Schläfe, Wange, Lippe, Schädel, Oberarm, Unterschenkel, Fußsohle, Zeigefinger, Achsel, Becken, Penis, Vagina, Gebärmutter, Schlüsselbein, Knöchel, Mittelfinger, Ringfinger, Augenlid/Lid, Kiefer, Leiste, Hoden, Speiseröhre, Luftröhre
85 Zwerchfell, Schilddrüse, Kniescheibe, Eierstock, Kehlkopf, Steißbein, Achillessehne, Meniskus, Mandeln, Trommelfell, Ohrläppchen, Dünndarm, Dickdarm, Netzhaut, Pupille, Iris, Hornhaut, Bizeps, Trizeps, Prostata, Kleinhirn, Brustbein, Kreuzbein, Elle, Speiche, Schulterblatt, Nasenflügel, Gaumen, Zahnfleisch, Knorpel, Rachen, Oberschenkelknochen, Wadenbein, Kreuzband, Handfläche, Kniekehle, Kleiner Finger, Damm, Zwölffingerdarm, Aorta, Nasenscheidewand, Rückenmark, Hirnanhangdrüse, Adamsapfel, Stimmbänder, Hippocampus, Muskel, Knochen, Vene, Arterie, Nerv
100 Steigbügel, Amboss, Philtrum, Zäpfchen, Thymus/Thymusdrüse, Zirbeldrüse, Nebenniere, Atlas, Mittelohr, Cochlea/Hörschnecke, Sprunggelenk, Kahnbein, Sprungbein, Mondbein, Lunula, Eustachische Röhre, Hypophyse, Hypothalamus, Zungenbein, Nagelbett, Leerdarm, Krummdarm, Perineum, Tränendrüse, Glabella, Hallux, Nasennebenhöhle, Amygdala, Bronchie/Bronchien, Alveole/Lungenbläschen, Plexus/Solarplexus, Lymphknoten, Daumenballen, Tragus, Harnleiter, Harnröhre, Nebenhoden, Jochbein, Tränenkanal, Glaskörper, Sehnerv, Daumensattelgelenk, Milchdrüse, Faszie

Nenne ein Möbelstück
10 Stuhl, Tisch, Bett, Schrank, Sofa/Couch, Sessel, Regal
30 Kommode, Schreibtisch, Hocker, Kleiderschrank, Nachttisch, Bank, Couchtisch, Esstisch, Bücherregal, Vitrine
60 Sideboard, Garderobe, Barhocker, Truhe, Hochbett, Schuhschrank, Schaukelstuhl, Wickeltisch, TV-Schrank/Fernsehtisch/Lowboard, Gartenstuhl, Eckbank, Beistelltisch, Bürostuhl, Küchenschrank, Liege, Kinderbett, Wandregal, Sitzsack, Sekretär, Klappstuhl, Futon, Spiegelschrank, Schlafsofa, Stehtisch, Boxspringbett
85 Ottomane, Chaiselongue, Anrichte, Buffet, Schminktisch, Paravent, Himmelbett, Highboard, Fußhocker, Servierwagen, Ohrensessel, Hängematte, Raumteiler, Hängesessel, Schlafcouch, Stockbett/Etagenbett, Liegestuhl, Pouf, Gitterbett, Schaukel, Strandkorb, Zeitungsständer, Hollywoodschaukel, Tresen, Freischwinger, Thron, Klappbett, Wohnwand, Apothekerschrank, Aktenschrank, Konsole, Weinregal, Daybed, Recamiere, Schublade, Wiege
100 Diwan, Kanapee, Vertiko, Tabouret, Chiffonniere, Fauteuil, Bergère, Kredenz, Stummer Diener, Betstuhl, Bauernschrank, Buffetschrank, Büfett, Rollcontainer, Schemel, Kabinettschrank, Nähtisch, Gueridon, Méridienne, Hutablage, Stehpult, Sänfte, Voltairesessel, Armoire, Etagere, Lümmelsofa, Alkoven, Tête-à-tête

Nenne ein Säugetier, das in Afrika wild lebt
10 Löwe, Elefant, Giraffe, Zebra, Affe, Nashorn
30 Nilpferd/Flusspferd, Gepard, Hyäne, Leopard, Gorilla, Antilope, Gazelle, Schimpanse, Gnu, Erdmännchen, Büffel/Kaffernbüffel
60 Warzenschwein, Pavian, Schakal, Stachelschwein, Kamel/Dromedar, Erdferkel, Impala, Lemur, Wüstenfuchs/Fennek, Fledermaus, Oryx/Oryxantilope, Mungo, Springbock, Wildhund/Afrikanischer Wildhund, Honigdachs, Mandrill, Serval, Karakal, Kudu, Flughund, Meerkatze
85 Bonobo, Okapi, Schuppentier/Pangolin, Katta, Elenantilope, Löffelhund, Zibetkatze, Erdwolf, Wasserbock, Klippschliefer, Ginsterkatze, Topi, Buschbaby/Galago, Nacktmull, Springhase, Fossa, Kuhantilope, Berggorilla, Dikdik, Bongo, Igel, Falbkatze, Husarenaffe, Mähnenspringer, Guereza, Aye-Aye/Fingertier, Maki, Tenrek, Streifenhörnchen, Berberaffe, Otter, Maus, Ratte, Hase, Ducker, Rappenantilope, Säbelantilope, Pinselohrschwein, Breitmaulnashorn, Spitzmaulnashorn
100 Sitatunga, Gerenuk/Giraffengazelle, Klippspringer, Potto, Zwergflusspferd, Rüsselspringer, Buschschwein, Riesenwaldschwein, Addax/Mendesantilope, Thomsongazelle, Bergzebra, Grevyzebra, Quagga, Goldkatze, Drill, Dschelada, Schwarzfußkatze, Seekuh, Goldmull, Moorantilope, Litschi, Nyala, Buschbock, Blessbock, Steinböckchen, Oribi, Kap-Fuchs, Zorilla, Kusimanse, Sifaka, Indri, Zwergmaus, Manguste, Buschhase, Rohrratte, Streifengnu, Weißschwanzgnu, Elefantenspitzmaus, Afrikanischer Wildesel, Wildesel

Nenne einen Bundeskanzler oder Bundespräsidenten der Bundesrepublik
10 Angela Merkel/Merkel, Olaf Scholz/Scholz, Friedrich Merz/Merz, Helmut Kohl/Kohl, Gerhard Schröder/Schröder
30 Konrad Adenauer/Adenauer, Willy Brandt/Brandt, Helmut Schmidt/Schmidt, Frank-Walter Steinmeier/Steinmeier, Joachim Gauck/Gauck
60 Ludwig Erhard/Erhard, Christian Wulff/Wulff, Horst Köhler/Köhler, Johannes Rau/Rau, Richard von Weizsäcker/Weizsäcker, Roman Herzog/Herzog
85 Kurt Georg Kiesinger/Kiesinger, Theodor Heuss/Heuss
100 Heinrich Lübke/Lübke, Gustav Heinemann/Heinemann, Walter Scheel/Scheel, Karl Carstens/Carstens

Nenne einen Präsidenten der USA
10 Donald Trump/Trump, Barack Obama/Obama, Joe Biden/Biden, George Washington/Washington, Abraham Lincoln/Lincoln
30 John F. Kennedy/Kennedy/JFK, Bill Clinton/Clinton, George W. Bush/Bush/George Bush/George H. W. Bush, Ronald Reagan/Reagan, Richard Nixon/Nixon
60 Theodore Roosevelt/Roosevelt/Franklin D. Roosevelt/Franklin Roosevelt, Jimmy Carter/Carter, Thomas Jefferson/Jefferson, Dwight D. Eisenhower/Eisenhower, Harry S. Truman/Truman/Harry Truman, Lyndon B. Johnson/Johnson/Lyndon Johnson, Gerald Ford/Ford
85 Woodrow Wilson/Wilson, John Adams/Adams/John Quincy Adams, Andrew Jackson/Jackson, Ulysses S. Grant/Grant, Herbert Hoover/Hoover, James Madison/Madison, James Monroe/Monroe, Andrew Johnson
100 William McKinley/McKinley, Calvin Coolidge/Coolidge, Warren G. Harding/Harding, William Howard Taft/Taft, Martin Van Buren/Van Buren, William Henry Harrison/Harrison/Benjamin Harrison, John Tyler/Tyler, James K. Polk/Polk, Zachary Taylor/Taylor, Millard Fillmore/Fillmore, Franklin Pierce/Pierce, James Buchanan/Buchanan, Rutherford B. Hayes/Hayes, James A. Garfield/Garfield, Chester A. Arthur/Arthur, Grover Cleveland/Cleveland

Nenne eine Videospielreihe oder ein Videospiel
10 Super Mario/Mario, Minecraft, Fortnite, GTA/Grand Theft Auto/GTA 5/GTA V, FIFA/EA FC/EA Sports FC, Call of Duty/COD, Mario Kart, Pokémon
30 Die Sims/Sims, League of Legends/LoL, Zelda/The Legend of Zelda, Tetris, Counter-Strike/CS:GO/CS2, World of Warcraft/WoW, Assassin’s Creed, Pac-Man, Roblox, Clash of Clans, Clash Royale, Among Us, Need for Speed, Red Dead Redemption, Candy Crush, Overwatch, Valorant, Animal Crossing, Wii Sports, Rocket League
60 The Witcher/Witcher, Resident Evil, Battlefield, Elden Ring, Dark Souls, Skyrim/The Elder Scrolls, Fallout, God of War, The Last of Us, Uncharted, Halo, Cyberpunk 2077/Cyberpunk, Far Cry, Sonic, Tomb Raider, Donkey Kong, Diablo, Super Smash Bros/Smash Bros, Tekken, Street Fighter, Mortal Kombat, Final Fantasy, Age of Empires, Anno, Siedler, Landwirtschafts-Simulator/Farming Simulator, Apex Legends, PUBG, Rainbow Six Siege/Rainbow Six, Angry Birds, Portal, Half-Life, Stardew Valley, Splatoon, Just Dance, Forza/Forza Horizon, Gran Turismo, NBA 2K, Doom, Hogwarts Legacy, Terraria, Dota/Dota 2, Starcraft, Warcraft, Baldur’s Gate, Kirby, Fall Guys, Subway Surfers, Temple Run, Flappy Bird, Metal Gear Solid/Metal Gear, Snake, Brawl Stars
85 Metroid, Bloodborne, Sekiro, Hollow Knight, Cuphead, Celeste, Hades, Mass Effect, Bioshock, Dead by Daylight, Borderlands, Left 4 Dead, Silent Hill, Monster Hunter, Crash Bandicoot, Spyro, Rayman, Prince of Persia, Civilization, Total War, Gothic, Moorhuhn, Crysis, Watch Dogs, Mafia, Saints Row, Dead Space, Outlast, Phasmophobia, Undertale, No Man’s Sky, Subnautica, Rust, Ark, DayZ, Factorio, Valheim, Satisfactory, Palworld, Helldivers, Genshin Impact, Horizon/Horizon Zero Dawn, Ghost of Tsushima, Death Stranding, Detroit Become Human, Life is Strange, It Takes Two, Little Nightmares, Limbo, Stray, Persona, Nier/Nier Automata, Kingdom Hearts, Guitar Hero, Singstar, Rollercoaster Tycoon, Planet Zoo, Cities Skylines, Sim City, Euro Truck Simulator, Football Manager, Professor Layton, Luigi’s Mansion, Pikmin, Command & Conquer/Command and Conquer, Stronghold, Hitman, Sniper Elite, Max Payne, Alan Wake, Space Invaders, Pong, Lara Croft, Lethal Company, Balatro, Payday, Destiny, Team Fortress, Garry’s Mod, Trackmania, Path of Exile, Dragon Age, Frogger, Slay the Spire
100 Disco Elysium, Outer Wilds, Return of the Obra Dinn, Hotline Miami, Shovel Knight, Papers Please, Spelunky, Braid, Fez, Inside, Journey, Shadow of the Colossus, Ico, Okami, Earthbound, Chrono Trigger, Castlevania, Mega Man, Monkey Island, Maniac Mansion, Day of the Tentacle, Deponia, Edna bricht aus, Grim Fandango, Myst, Baba Is You, Risen, Commandos, Black and White, Dungeon Keeper, Theme Hospital, Populous, Lemmings, Worms, Katamari Damacy, Psychonauts, Dishonored, Prey, System Shock, Deus Ex, Thief, Vampire Survivors, Kerbal Space Program, Dwarf Fortress, Rimworld, Crusader Kings, Europa Universalis, Hearts of Iron, Stellaris, XCOM, Darkest Dungeon, Bayonetta, Devil May Cry, Katana Zero, Loom, Asteroids, Galaga, Elite, Zork, Quake, Unreal Tournament, Bomberman, Clair Obscur, Pentiment, Blue Prince, Tunic, Inscryption

Nenne etwas, das man in einer Küche findet
10 Herd, Kühlschrank, Messer, Topf, Pfanne, Gabel, Löffel, Teller, Spüle/Waschbecken, Ofen/Backofen
30 Mikrowelle, Tasse, Glas, Schüssel, Spülmaschine/Geschirrspüler, Toaster, Wasserkocher, Schneidebrett/Brett, Kaffeemaschine, Kochlöffel, Mixer, Schrank, Tisch, Mülleimer, Geschirrtuch, Schwamm, Gefrierschrank/Tiefkühler, Stuhl
60 Schneebesen, Sieb, Reibe, Dosenöffner, Korkenzieher, Schere, Waage/Küchenwaage, Messbecher, Backblech, Nudelholz/Teigrolle, Pürierstab/Stabmixer, Dunstabzugshaube, Suppenkelle/Schöpfkelle/Kelle, Pfannenwender, Sparschäler/Schäler, Thermomix, Auflaufform, Alufolie, Frischhaltefolie, Backpapier, Kuchenform/Backform, Flaschenöffner, Airfryer/Heißluftfritteuse, Knoblauchpresse, Zange, Küchenrolle, Besteck, Geschirr, Schürze, Topflappen, Salz, Pfeffer, Gewürze, Eierkocher, Espressomaschine/Siebträger, Spülmittel, Tupperdose, Handmixer/Rührgerät, Küchenmaschine, Eieruhr/Küchenwecker, Brotkasten, Zitronenpresse, Fritteuse
85 Mörser, Pizzaschneider, Pfeffermühle, Salatschleuder, Kartoffelstampfer, Wok, Trichter, Teigschaber, Eierschneider, Waffeleisen, Sandwichmaker, Fleischklopfer, Teesieb, Kaffeemühle, French Press, Wasserhahn, Springform, Bräter, Bratenthermometer/Fleischthermometer, Schaumkelle, Eierbecher, Milchaufschäumer, Untersetzer, Reiskocher, Eiswürfelform, Kochbuch, Schnellkochtopf, Backpinsel, Ausstechform/Plätzchenform, Muffinform, Kuchengitter, Gemüsehobel, Topfdeckel/Deckel, Serviette, Brotmesser, Wetzstein, Messerblock, Eisportionierer, Butterdose, Zuckerdose, Gefrierbeutel, Nussknacker, Brotschneidemaschine, Entsafter, Kaffeefilter, Strohhalm, Arbeitsplatte, Kühlschrankmagnet, Induktionsfeld
100 Spritzbeutel, Mandoline, Zestenreißer, Kugelausstecher, Kirschentkerner, Apfelentkerner, Spätzlepresse, Spätzlehobel, Raclettegrill, Römertopf, Tajine, Dampfgarer, Bambusdämpfer, Flotte Lotte, Austernmesser, Sahnesiphon, Bunsenbrenner/Flambierbrenner, Fonduegabel, Fischheber, Garnierkamm, Wiegemesser, Hummerzange, Marmorplatte, Moka-Kanne/Espressokocher, Melonenlöffel, Käsehobel, Kasserolle, Pfannenschutz, Spicknadel, Küchengarn, Sous-vide-Gerät/Sous-Vide, Passiertuch, Tortenheber, Tortenring, Teigkarte, Tamper, Rouladennadel, Zuckerthermometer, Schmortopf, Nudelmaschine, Pastazange, Trüffelhobel, Samowar, Brotbackform, Fettpinsel

Nenne ein Kleidungsstück
10 Hose, T-Shirt, Pullover, Jacke, Socke/Socken, Schuhe/Schuh, Kleid, Unterhose, Rock
30 Hemd, Mütze, Schal, Bluse, Mantel, BH, Handschuh/Handschuhe, Jeans, Gürtel, Hut, Krawatte, Strumpfhose, Badehose, Bikini, Stiefel, Hoodie/Kapuzenpullover, Weste, Top, Sakko, Jogginghose, Anzug, Cap/Basecap
60 Leggings, Schlafanzug/Pyjama, Unterhemd, Cardigan/Strickjacke, Badeanzug, Sweatshirt, Boxershorts, Tanga, Fliege, Dirndl, Lederhose, Poloshirt/Polohemd, Regenjacke, Shorts/kurze Hose, Bademantel, Overall, Blazer, Sandalen, Turnschuhe/Sneaker, Strumpf, Tanktop, Winterjacke, Lederjacke, Slip, Minirock, Kniestrümpfe, Rollkragenpullover, Poncho, Latzhose, Nachthemd, Smoking, Jeansjacke, Kimono, Hosenträger, Chino, Abendkleid, Body, Korsett
85 Trenchcoat, Parka, Bolero, Tunika, Kilt, Sari, Pullunder, Stola, Bomberjacke, Culotte, Jumpsuit, Strampler, Trikot, Frack, Blouson, Pelzmantel, Kopftuch, Baskenmütze, Schürze, Negligé, Stulpen, Stirnband, Pumps, Faltenrock, Bleistiftrock, Cape, Anorak, Dufflecoat, Longsleeve, Steppjacke, Cargohose, Radlerhose, Tanzkleid, Hotpants, Etuikleid, Muff, Janker, Wams, Turban, Schlaghose, Neoprenanzug, Einstecktuch, Hausschuhe, Bermuda, Fleecejacke, Windbreaker, Ballettschuhe, Tutu, Hüfthalter, Burka, Hidschab/Hijab, Caban, Ohrenschützer, Hemdbluse, Crop-Top, Sarong, Zipfelmütze, Zylinder
100 Knickerbocker, Pluderhose, Reifrock, Krinoline, Petticoat, Cutaway, Gehrock, Talar, Toga, Kaftan, Djellaba, Chemisette, Bustier, Torselett, Jodhpurhose/Reithose, Mieder, Justaucorps, Gilet, Pelerine, Redingote, Dhoti, Hanbok, Cheongsam/Qipao, Ao Dai, Strapse/Strumpfhalter, Gamaschen, Halskrause, Plastron, Dolman, Bundhose, Haremshose, Sporran, Trachtenjanker, Spencer, Houppelande, Schaube, Norwegerpullover, Slipover, Fustanella, Boubou, Skort, Ulster, Paletot, Kummerbund, Wathose, Schapka/Uschanka, Sombrero, Fes, Balaklava/Sturmhaube, Bolerojacke
`;
const FR=TEXT.trim().split(/\n\s*\n/).map(b=>{const[q,...z]=b.split('\n'),a=[];for(const l of z){const x=parseInt(l);for(const w of l.replace(/^\d+ /,'').split(', '))a.push({t:w.split('/')[0].trim(),w:w.split('/').map(s=>s.trim()),x})}return{q:q.replace(/^Nenne /,''),a}});
