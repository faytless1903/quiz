// Fotos von Wikimedia Commons, sie werden beim Spielen von dort geladen.
// Kategorie|Lösung;weitere gültige Antworten|Pfad auf Commons|Breite|Höhe|Startpunkt x %|y %|Vergrößerung am Anfang|Fotograf|Lizenz
const FOTOS=`
ding|Ampel;Verkehrsampel|9/91/Modern_British_LED_Traffic_Light.jpg|2112|2816|48|45|12|Unisouth|CC BY 3.0
ding|Büroklammer;Büroklammern|9/94/Wanzijia.jpg|2440|2115|40|60|14|Hawyih|gemeinfrei
ding|Dartscheibe;Dart;Darts;Dartpfeile;Dartpfeil;Zielscheibe|f/fb/Darts_in_a_dartboard.jpg|3008|2000|35|60|14|PeterPan23|gemeinfrei
ding|Espressokocher;Mokkakanne;Bialetti;Kaffeekocher|4/4f/Moka_Express_Bialetti.png|1126|1294|42|75|8|Bialetti Industrie|CC BY-SA 4.0
ding|Fahrrad;Rad|4/41/Left_side_of_Flying_Pigeon.jpg|3556|2371|72|60|14|齐健|CC BY 2.0
ding|Flügel;Klavier;Piano;Konzertflügel|0/01/Steinway_Vienna_002.JPG|2561|3044|50|20|14|Gryffindor|CC BY-SA 3.0
ding|Gitarre|4/45/GuitareClassique5.png|1920|1440|42|72|12|Martin Möller|CC BY-SA 2.0 DE
ding|Glühbirne;Glühlampe;Lampe;Birne;Glühbirnen|7/7b/Light-bulbs.jpg|1601|1538|86|45|12|Hidalgo944|CC BY-SA 4.0
ding|Golfball|e/e6/Golfball.jpg|1600|1200|74|45|12|Lotus Head|CC BY-SA 3.0
ding|Heißluftballon;Ballon;Heißluftballons|8/8a/2006_Ojiya_balloon_festival_011.jpg|1896|2852|55|40|12|Kropsoq|CC BY-SA 3.0
ding|Hydrant;Feuerhydrant|5/5a/Downtown_Charlottesville_fire_hydrant.jpg|1704|2272|47|40|12|Ben Schumin|CC BY-SA 2.5
ding|Kerze;Kerzenständer;Kerzenhalter|a/aa/LA2_Skultuna_kontorsljusstake.jpg|1652|2088|48|70|12|LA2|CC BY-SA 3.0
ding|Kettensäge;Motorsäge|2/25/Chainsaw.JPG|2848|3738|48|62|12|kallerna|CC BY-SA 3.0
ding|Kompass|8/8e/2016_Busola.JPG|2513|2262|35|30|14|Jacek Halicki|CC BY-SA 4.0
ding|Korkenzieher|b/bc/Corkscrews_December_2014-1.jpg|4858|3990|68|45|14|Alvesgaspar|CC BY-SA 4.0
ding|Mikrofon;Mikrophon;Mikro|0/0c/Shure_mikrofon_55S.jpg|2116|2580|45|35|12|Holger Ellgaard|CC BY-SA 3.0
ding|Mundharmonika|e/ec/16-hole_chrom_10-hole_diatonic.jpg|1334|1006|45|50|10|George Leung|CC BY-SA 3.0
ding|Objektiv;Kameraobjektiv;Kameralinse;Linse;Kamera|9/9b/Photographic_lenses_front_view.jpg|3815|2539|50|45|14|Bill Ebbesen|CC BY 3.0
ding|Reißverschluss;Reißverschlüsse;Zipper|a/a5/Coil_plastic_and_metal_zippers.jpg|3264|2448|55|50|14|Woodbine9|CC BY-SA 4.0
ding|Schachfiguren;Schach;Schachfigur|4/4e/Chess_pieces_close_up.jpg|6720|4480|50|60|14|Aaaatu|CC BY-SA 4.0
ding|Schere|9/97/Standard_household_scissors.jpg|1800|1800|72|48|12|Doggerelblogger|CC BY-SA 4.0
ding|Schreibmaschine|b/b7/MEK_II-371.jpg|3617|3450|45|30|14|GodeNehler|CC BY-SA 4.0
ding|Schwamm;Spülschwamm;Putzschwamm|7/75/Éponge_type_3_(1).jpg|3388|2343|50|40|14|Lionel Allorge|CC BY-SA 3.0
ding|Spielkarten;Karten;Spielkarte;Pokerkarten|5/58/AcetoFive.JPG|3648|2736|45|50|14|Ron Maijen|CC BY-SA 3.0
ding|Stacheldraht;Stacheldrahtzaun|e/e8/Rusted_barbed_wire.jpg|4000|2667|50|55|14|Prosthetic Head|CC BY-SA 4.0
ding|Streichholz;Zündholz|6/60/Friction_d'une_allumette.jpg|4432|3324|62|50|14|Yann SEGALEN|CC BY-SA 4.0
ding|Taschenuhr;Uhr|f/fe/Pocket_Watch_(Savonette).jpg|5862|3908|40|55|14|ElooKoN|CC BY-SA 4.0
ding|Telefon;Wählscheibe;Wählscheibentelefon;Altes Telefon|7/7b/Rotarydial.JPG|2048|2381|47|30|12|R Sull / Dhscommtech|CC BY-SA 3.0
ding|Tennisball|4/41/Closeup_of_a_tennis_ball_(2).jpg|3008|2000|42|50|14|Miscellaneous contributor|CC0
ding|Traktor;Trecker;Bulldog;Schlepper|8/85/Ford_8N.jpg|2484|1964|75|45|14|Mulad|CC BY 2.0
ding|VW Käfer;Käfer;Auto|9/96/VW_Käfer_Baujahr_1966.jpg|4317|2878|45|50|14|Vwexport1300|CC BY-SA 3.0
ding|Vespa;Roller;Motorroller|b/b8/PerthVespa.jpg|2272|1704|85|65|14|Kylet|CC BY 2.5
ding|Vorhängeschloss;Schloss;Schlüssel|6/60/Solex_99_30_padlock_with_keys_(DSCF2659).jpg|2575|2344|66|42|14|Trougnouf|CC BY 4.0
ding|Zahnbürste|c/c3/Toothbrush_20050716_004.jpg|2272|1704|35|60|14|Jonas Bergsten|gemeinfrei
essen|Apfel;Äpfel|3/30/Apples_in_basket_2018_G1.jpg|4600|4000|50|42|14|George Chernilevsky|gemeinfrei
essen|Avocado;Avocados|f/f2/Persea_americana_fruit_2.JPG|2592|3241|37|67|12|B.navez|CC BY-SA 3.0
essen|Banane;Bananen|9/9b/Cavendish_Banana_DS.jpg|3997|2664|45|60|14|Augustus Binu|CC BY-SA 3.0
essen|Breze;Brezel;Brezn;Laugenbrezel;Brezen|3/30/BrezelnSalz02_(cropped).JPG|3132|2212|78|60|14|Sundar1|CC BY-SA 3.0
essen|Brokkoli;Broccoli|3/33/Brocoli_03.jpg|3456|3456|35|35|12|Coyau|CC BY-SA 3.0
essen|Brombeere;Brombeeren|7/78/Ripe,_ripening,_and_green_blackberries.jpg|3394|2418|25|45|14|Ragesoss|CC BY-SA 3.0
essen|Burger;Hamburger;Cheeseburger|0/0b/RedDot_Burger.jpg|5616|3744|45|50|14|Hongreddotbrewhouse|CC BY-SA 3.0
essen|Croissant;Hörnchen|2/2a/Croissant-Petr_Kratochvil.jpg|1280|853|60|60|9|Petr Kratochvil|CC0
essen|Donut;Doughnut|a/a5/Glazed-Donut.jpg|2840|1860|25|45|14|Evan-Amos|gemeinfrei
essen|Drachenfrucht;Pitaya;Pitahaya|4/43/Pitaya_cross_section_ed2.jpg|1647|1345|72|50|14|SMasters|CC BY-SA 3.0
essen|Erdbeere;Erdbeeren|4/4c/Garden_strawberry_(Fragaria_×_ananassa)_single2.jpg|8256|5504|60|45|12|Ivar Leidus|CC BY-SA 4.0
essen|Espresso;Kaffee;Kaffeetasse;Espressotasse;Tasse|a/a5/Tazzina_di_caffè_a_Ventimiglia.jpg|2970|2448|50|30|14|Lemone|CC BY-SA 4.0
essen|Granatapfel|6/6a/Pomegranate_Juice_(2019).jpg|3020|2000|52|60|14|Augustus Binu|CC BY-SA 3.0
essen|Himbeere;Himbeeren|2/2b/Raspberries_(Rubus_idaeus).jpg|6000|4000|50|60|10|Ivar Leidus|CC BY-SA 4.0
essen|Honigwabe;Wabe;Bienenwabe;Honigwaben;Waben;Honig|f/f7/Honey_comb.jpg|800|600|70|40|6|Merdal|CC BY-SA 3.0
essen|Kaffeebohnen;Kaffeebohne;Kaffee;Bohnen|c/c5/Roasted_coffee_beans.jpg|1600|1200|47|50|9|MarkSweep|gemeinfrei
essen|Karotte;Karotten;Möhre;Möhren;Gelbe Rübe|a/a2/Vegetable-Carrot-Bundle-wStalks.jpg|6700|3800|72|45|10|Evan-Amos|gemeinfrei
essen|Knoblauch;Knoblauchpresse|b/b2/Garlic_Press_and_Garlic.jpg|800|550|22|50|6|Lee Kindness|CC BY 2.5
essen|Litschi;Lychee;Litschis|4/46/Litchi_chinensis_fruits.JPG|2130|1598|52|75|14|B.navez|CC BY-SA 3.0
essen|Macarons;Macaron|1/11/VanillaMacaron.jpg|2368|2085|50|45|14|Michelle Naherny|CC BY-SA 4.0
essen|Mais;Maiskörner;Popcorn;Popcornmais;Maiskorn|d/d6/Popcorn_-_Studio_-_2011.jpg|4256|2832|50|50|9|Bill Ebbesen|CC BY-SA 3.0
essen|Nudeln;Spaghetti;Pasta|9/92/Spaghettoni.jpg|2304|3072|60|55|10|Nnaluci|CC BY-SA 3.0
essen|Orange;Orangen;Apfelsine;Apfelsinen|e/e3/Oranges_-_whole-halved-segment.jpg|6000|4000|20|60|14|Ivar Leidus|CC BY-SA 4.0
essen|Pistazie;Pistazien|b/b5/Pistachio_vera.jpg|1709|961|50|50|8|THOR|CC BY 2.0
essen|Pizza|9/91/Pizza-3007395.jpg|5472|3648|40|65|14|igorovsyannykov|CC0
essen|Schokolade;Schoko|1/11/Three_Bars_(1).jpg|7216|5412|30|45|14|Lynnereal|CC BY-SA 4.0
essen|Spiegelei;Ei|f/f0/Fried_Egg_2.jpg|3641|2261|45|30|12|Matthew Murdoch|CC BY 2.0
essen|Sushi|6/60/Sushi_platter.jpg|1614|1614|50|40|10|chidorian|CC BY-SA 2.0
essen|Tomate;Tomaten|8/89/Tomato_je.jpg|1800|1497|62|38|12|Softeis|CC BY-SA 3.0
essen|Waffel;Waffeln|5/5b/Waffles_with_Strawberries.jpg|2592|1944|45|35|14|Parkerman & Christie|CC BY 2.0
essen|Walnuss;Walnüsse;Nuss|b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg|6000|4000|28|30|12|Ivar Leidus|CC BY-SA 4.0
essen|Wassermelone;Melone|4/47/Taiwan_2009_Tainan_City_Organic_Farm_Watermelon_FRD_7962.jpg|2828|4256|47|52|14|Fred Hsu|CC BY-SA 3.0
essen|Zitrone;Zitronen|e/e4/P1030323.JPG|1280|960|84|55|10|Elena Chochkova|CC BY-SA 4.0
tiere|Alpaka;Lama|0/0e/Alpaca_in_Higashiyama_Zoo_-_1.jpg|4128|3096|45|50|14|KKPCW|CC BY-SA 4.0
tiere|Biene;Honigbiene|1/11/The_Lone_Pollinator.jpg|3998|2666|58|53|16|Tanner Smida|CC BY 4.0
tiere|Chamäleon|8/8a/Panther_Chameleon_738367_(cropped).jpg|3253|2030|55|30|14|Rod Waddington|CC BY-SA 2.0
tiere|Clownfisch;Nemo;Anemonenfisch;Fisch|a/ad/Amphiprion_ocellaris_(Clown_anemonefish)_by_Nick_Hobgood.jpg|2200|1499|40|60|14|Nick Hobgood|CC BY-SA 3.0
tiere|Dalmatiner;Hund|6/68/Sun_Dog_Dalmatian.jpg|768|1024|45|55|7|Bradlien|CC BY-SA 4.0
tiere|Eichhörnchen|1/1c/Squirrel_posing.jpg|1706|1426|42|60|12|Peter Trimming|CC BY 2.0
tiere|Eisvogel|b/bc/Alcedo_atthis_-England-8_(cropped).jpg|1439|1439|55|55|11|Tony Wood|CC BY 2.0
tiere|Elefant|2/2a/Female_Bush_Elephant_Head_Kafue_Jul23_A7R_05227.jpg|7952|5304|52|40|14|Timothy A. Gonsalves|CC BY-SA 4.0
tiere|Erdmännchen|9/9a/Meerkat_(Suricata_suricatta)_Tswalu.jpg|3156|2600|44|50|14|Charles J. Sharp|CC BY-SA 4.0
tiere|Eule;Schleiereule|9/9e/American_Barn_Owl_(Tyto_furcata_guatemalae),_Orange_Walk.jpg|2362|3544|55|50|12|Charles J. Sharp|CC BY-SA 4.0
tiere|Eule;Uhu|5/56/Bubo_bubo_sibiricus_-_01.JPG|3840|5760|55|50|12|Carlos Delgado|CC BY-SA 4.0
tiere|Flamingo;Flamingos|3/38/Flamingos_Laguna_Colorada.jpg|2984|2010|35|40|14|Valdiney Pimenta|CC BY 2.0
tiere|Frosch;Laubfrosch;Rotaugenlaubfrosch|f/f5/Red-eyed_Leaf_Frog_(49661076226).jpg|1200|857|55|40|8|Charlie Jackson|CC BY 2.0
tiere|Gepard;Leopard|9/92/Male_cheetah_facing_left_in_South_Africa.jpg|4181|2787|45|45|14|AfricanConservation|CC BY-SA 4.0
tiere|Giraffe|a/a8/Kruger_National_Park_(ZA),_Giraffe_--_2024_--_0431.jpg|4480|5973|45|60|12|Dietmar Rabich|CC BY-SA 4.0
tiere|Heuschrecke;Grashüpfer|b/b7/American_Bird_Grasshopper.jpg|1960|1226|50|60|14|birdphotos.com|CC BY 3.0
tiere|Hummel|c/c4/Bombus_lapidarius_-_Melilotus_officinalis_-_Tallinn.jpg|2250|3000|36|30|14|Ivar Leidus|CC BY-SA 4.0
tiere|Hummer;Krebs|0/0b/KreeftbijDenOsse.jpg|2592|1944|45|50|12|Bart Braun|gemeinfrei
tiere|Igel|7/72/Igel.JPG|1075|846|65|25|8|Gibe|CC BY-SA 3.0
tiere|Kamel;Dromedar|4/43/07._Camel_Profile,_near_Silverton,_NSW,_07.07.2007.jpg|1300|1600|60|45|9|Jjron|CC BY-SA 3.0
tiere|Koala;Koalabär|4/49/Koala_climbing_tree.jpg|1132|1113|35|60|9|Diliff|CC BY-SA 3.0
tiere|Krokodil;Nilkrokodil;Alligator|b/bd/Nile_crocodile_head.jpg|4272|2848|80|45|14|Leigh Bedford|CC BY 2.0
tiere|Libelle|b/b4/Red_grasshawk_(Neurothemis_fluctuans)_male_Phuket_2.jpg|2286|1524|50|55|14|Charles J. Sharp|CC BY-SA 4.0
tiere|Löwe|a/a6/020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg|5168|3448|38|42|14|Giles Laurent|CC BY-SA 4.0
tiere|Marienkäfer|7/77/Coccinella-septempunctata-15-fws.jpg|1752|1296|35|45|12|Francisco Welter-Schultes|CC0
tiere|Meeresschildkröte;Schildkröte;Wasserschildkröte|6/6e/Chelonia_mydas_is_going_for_the_air_edit.jpg|2200|1650|45|50|14|Brocken Inaglory|CC BY-SA 3.0
tiere|Nashorn;Breitmaulnashorn|f/ff/081_White_rhinoceros_(male)_in_the_Kalahari_Desert_of_Namibia_Photo_by_Giles_Laurent.jpg|3845|2563|60|45|14|Giles Laurent|CC BY-SA 4.0
tiere|Nilpferd;Flusspferd;Hippo|f/f2/Portrait_Hippopotamus_in_the_water.jpg|4117|2745|60|35|14|Muhammad Mahdi Karim|CC BY-SA 4.0
tiere|Oktopus;Krake;Tintenfisch|5/57/Octopus2.jpg|2704|2058|55|50|14|albert kok|CC BY-SA 3.0
tiere|Panda;Pandabär;Großer Panda|0/0f/Grosser_Panda.JPG|4272|2848|50|60|14|J. Patrick Fischer|CC BY-SA 3.0
tiere|Papagei;Ara|e/ec/Ara_ararauna_Luc_Viatour.jpg|2936|2267|35|28|14|Luc Viatour|CC BY 2.0
tiere|Pfau;Pfauenfeder;Pfauenfedern|c/c5/Peacock_Plumage.jpg|5184|3174|57|75|14|Jatin Sindhu|CC BY-SA 4.0
tiere|Pinguin|0/08/South_Shetland-2016-Deception_Island–Chinstrap_penguin_(Pygoscelis_antarctica)_04.jpg|2312|3468|60|38|10|Godot13|CC BY-SA 4.0
tiere|Qualle;Quallen|4/44/Jelly_cc11.jpg|1024|681|60|35|8|Dan90266|CC BY-SA 2.0
tiere|Roter Panda;Kleiner Panda;Panda;Katzenbär|e/e6/Red_Panda_(24986761703).jpg|3900|2583|40|45|14|Mathias Appel|CC0
tiere|Schildkröte;Riesenschildkröte;Landschildkröte|a/aa/A._gigantea_Aldabra_Giant_Tortoise.jpg|3264|2448|65|40|14|Childzy|CC BY-SA 3.0
tiere|Schmetterling;Zitronenfalter;Falter|6/6a/Common_brimstone_butterfly_(Gonepteryx_rhamni)_male.jpg|4238|2825|45|45|14|Charles J. Sharp|CC BY-SA 4.0
tiere|Schnecke;Weinbergschnecke|c/cc/Snail.jpg|2592|1944|38|40|14|Geierunited|CC BY-SA 3.0
tiere|Schneeleopard;Leopard|a/a5/Irbis4.JPG|1575|1181|45|35|10|Irbis1983|gemeinfrei
tiere|Seepferdchen|2/25/Hippocampus_hippocampus_(on_Ascophyllum_nodosum).jpg|2533|3378|60|55|14|Hans Hillewaert|CC BY-SA 4.0
tiere|Seestern|b/bb/Asterias_rubens.jpg|1200|951|50|45|9|Hans Hillewaert|CC BY-SA 4.0
tiere|Spinne;Vogelspinne;Tarantel|9/94/Brachypelma_vagans_p1.jpg|3000|2132|45|52|14|Carlos Valenzuela Montuy|CC BY-SA 4.0
tiere|Stachelschwein;Baumstachler|8/8c/Erethizon_dorsatum_-_Prince_Rupert.jpg|4205|2645|50|45|14|The Cosmonaut|CC BY-SA 2.5 CA
tiere|Tiger|b/b0/Bengal_tiger_(Panthera_tigris_tigris)_female_3_crop.jpg|4500|3000|43|45|14|Charles J. Sharp|CC BY-SA 4.0
tiere|Waschbär|3/3e/Raccoon_in_Central_Park_(35264).jpg|3855|3019|48|40|14|Rhododendrites|CC BY-SA 4.0
tiere|Weißkopfseeadler;Adler;Seeadler|d/db/Bald_eagle_about_to_fly_in_Alaska_(2016).jpg|4007|3206|65|50|14|Andy Morffew|CC BY 2.0
tiere|Wespe|5/59/Vespula_germanica_Richard_Bartz.jpg|1499|2000|52|52|12|Richard Bartz|CC BY-SA 2.5
tiere|Zebra|c/c3/Equus_zebra_hartmannae_-_Etosha_2015.jpg|3702|2468|65|45|14|Yathin S Krishnappa|CC BY-SA 4.0
welt|Brandenburger Tor|a/a6/Brandenburger_Tor_abends.jpg|1920|1280|50|50|12|Thomas Wolf, www.foto-tw.de|CC BY-SA 3.0
welt|Eichel;Eicheln|2/2e/Quercus_robur_acorn_-_Keila.jpg|4000|6000|50|25|12|Ivar Leidus|CC BY-SA 4.0
welt|Eiffelturm|8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg|2900|4830|50|40|12|Benh LIEU SONG|gemeinfrei
welt|Erde;Weltkugel;Planet Erde|2/2d/Meteosat-12-fci-march-equinox-2025-noon.jpg|12261|12261|50|60|12|EUMETSAT|Nutzung mit Namensnennung
welt|Freiheitsstatue;Statue of Liberty|8/89/Front_view_of_Statue_of_Liberty_(cropped).jpg|2498|3828|52|45|12|AskALotl|CC0
welt|Golden Gate Bridge;Golden Gate|b/bf/Golden_Gate_Bridge_as_seen_from_Battery_East.jpg|5388|3368|53|40|14|Frank Schulenburg|CC BY-SA 4.0
welt|Kolosseum;Colosseum|d/de/Colosseo_2020.jpg|12051|8442|45|55|14|FeaturedPics|CC BY-SA 4.0
welt|Koralle;Korallen;Korallenriff;Riff|2/2e/Coral_Outcrop_Flynn_Reef.jpg|4000|3000|40|45|14|Toby Hudson|CC BY-SA 3.0
welt|Leuchtturm|a/a6/Aerial_photograph_60D_2012_05_13_8760_DxO_retusche.jpg|1376|2028|48|35|12|Walter Rademacher, bearbeitet von Lämpel|CC BY-SA 3.0
welt|Löwenzahn;Pusteblume;Butterblume|4/4f/DandelionFlower.jpg|1765|1413|50|55|12|Greg Hume|CC BY-SA 3.0
welt|Mohn;Mohnblume;Klatschmohn|7/72/Papaver_rhoeas_Lincolnshire_2026.jpg|3478|2608|45|60|14|Kieran Roy Powell|CC BY 4.0
welt|Mond;Vollmond|e/e1/FullMoon2010.jpg|2580|2452|45|45|8|Gregory H. Revera|CC BY-SA 3.0
welt|Opernhaus Sydney;Sydney Oper;Oper Sydney;Oper von Sydney;Sydney Opera House|3/38/Sydney_opera_house_side_view.jpg|3072|2048|50|45|14|Matthew Field|CC BY-SA 3.0
welt|Pilz;Pilze|6/65/Sparrige_Schüppling_(Pholiota_squarrosa).jpg|3000|2017|60|45|14|Holger Krisp|CC BY 3.0
welt|Riesenrad|8/89/Ain_Dubai_View.jpg|3468|4624|40|50|10|GenerousExistence|CC BY-SA 4.0
welt|Schiefer Turm von Pisa;Schiefer Turm;Turm von Pisa;Pisa|4/4b/Italy_-_Pisa_-_Leaning_Tower.jpg|3257|4544|58|40|12|Arne Müseler|CC BY-SA 3.0 DE
welt|Schloss Neuschwanstein;Neuschwanstein|e/ef/Schloss_Neuschwanstein_(45_mm).jpg|7904|6016|50|50|14|AuHaidhausen|CC BY 4.0
welt|Schneeflocke;Eiskristall;Schneekristall|e/e1/Snowflake_(lumehelves).jpg|4148|3319|50|50|12|Janek Lass|CC BY 4.0
welt|Sonnenblume|b/b4/Eberndorf_Köcking_Sonnenblumenfeld_Biohof_Tomic_18072014_0792.jpg|4928|3280|48|45|14|Johann Jaritz|CC BY-SA 4.0
welt|Sphinx;Sphinx von Gizeh;Pyramide;Pyramiden|4/42/Sphinx_with_the_third_pyramid.jpg|3872|2404|25|60|14|Hesham Ebaid|CC0
welt|Taj Mahal|1/1d/Taj_Mahal_(Edited).jpeg|3840|2525|50|40|14|Yann, bearbeitet von Jim Carter|CC BY-SA 4.0
welt|Tower Bridge|5/59/Tower_Bridge_at_Dawn.jpg|5554|3703|45|35|14|Fuzzypiggy|CC BY-SA 3.0
welt|Tulpe;Tulpen|9/9e/צבעונים.JPG|2816|1932|42|50|14|Dina L|CC0
welt|Windmühle;Mühle|f/fd/DK_Fanoe_Windmill01.JPG|1536|2304|55|55|12|Cnyborg|CC BY-SA 3.0
welt|Zapfen;Kiefernzapfen;Tannenzapfen;Tannenzapfen|1/1d/Pinus_coulteri_MHNT_Cone.jpg|4095|5209|50|50|12|Didier Descouens|CC BY-SA 4.0
`;
