// Fotos von Wikimedia Commons, sie werden beim Spielen von dort geladen.
// Kategorie|Lösung;weitere gültige Antworten|Pfad auf Commons|Breite|Höhe|Startpunkt x %|y %|Vergrößerung am Anfang|Fotograf|Lizenz
const FOTOS=`
ding|Ampel;Verkehrsampel|9/91/Modern_British_LED_Traffic_Light.jpg|2112|2816|52|27|12|Unisouth|CC BY 3.0
ding|Büroklammer;Büroklammern|9/94/Wanzijia.jpg|2440|2115|40|60|14|Hawyih|gemeinfrei
ding|Espressokocher;Mokkakanne;Bialetti;Kaffeekocher|4/4f/Moka_Express_Bialetti.png|1126|1294|42|75|8|Bialetti Industrie|CC BY-SA 4.0
ding|Flügel;Klavier;Piano;Konzertflügel|0/01/Steinway_Vienna_002.JPG|2561|3044|50|20|14|Gryffindor|CC BY-SA 3.0
ding|Gitarre|4/45/GuitareClassique5.png|1920|1440|42|72|12|Martin Möller|CC BY-SA 2.0 DE
ding|Glühbirne;Glühlampe;Lampe;Birne;Glühbirnen|7/7b/Light-bulbs.jpg|1601|1538|86|45|12|Hidalgo944|CC BY-SA 4.0
ding|Hydrant;Feuerhydrant|5/5a/Downtown_Charlottesville_fire_hydrant.jpg|1704|2272|47|40|12|Ben Schumin|CC BY-SA 2.5
ding|Kerze;Kerzenständer;Kerzenhalter|a/aa/LA2_Skultuna_kontorsljusstake.jpg|1652|2088|48|70|12|LA2|CC BY-SA 3.0
ding|Kettensäge;Motorsäge|2/25/Chainsaw.JPG|2848|3738|48|62|12|kallerna|CC BY-SA 3.0
ding|Kompass|8/8e/2016_Busola.JPG|2513|2262|35|30|14|Jacek Halicki|CC BY-SA 4.0
ding|Korkenzieher|b/bc/Corkscrews_December_2014-1.jpg|4858|3990|68|45|14|Alvesgaspar|CC BY-SA 4.0
ding|Mikrofon;Mikrophon;Mikro|0/0c/Shure_mikrofon_55S.jpg|2116|2580|45|35|12|Holger Ellgaard|CC BY-SA 3.0
ding|Mundharmonika|e/ec/16-hole_chrom_10-hole_diatonic.jpg|1334|1006|45|50|10|George Leung|CC BY-SA 3.0
ding|Objektiv;Kameraobjektiv;Kameralinse;Linse;Kamera|9/9b/Photographic_lenses_front_view.jpg|3815|2539|50|45|14|Bill Ebbesen|CC BY 3.0
ding|Reißverschluss;Reißverschlüsse;Zipper|a/a5/Coil_plastic_and_metal_zippers.jpg|3264|2448|55|50|14|Woodbine9|CC BY-SA 4.0
ding|Schere|9/97/Standard_household_scissors.jpg|1800|1800|72|48|12|Doggerelblogger|CC BY-SA 4.0
ding|Schreibmaschine|b/b7/MEK_II-371.jpg|3617|3450|45|30|14|GodeNehler|CC BY-SA 4.0
ding|Schwamm;Spülschwamm;Putzschwamm|7/75/Éponge_type_3_(1).jpg|3388|2343|50|40|14|Lionel Allorge|CC BY-SA 3.0
ding|Spielkarten;Karten;Spielkarte;Pokerkarten|5/58/AcetoFive.JPG|3648|2736|67|53|14|Ron Maijen|CC BY-SA 3.0
ding|Stacheldraht;Stacheldrahtzaun|e/e8/Rusted_barbed_wire.jpg|4000|2667|50|55|14|Prosthetic Head|CC BY-SA 4.0
ding|Streichholz;Zündholz|6/60/Friction_d'une_allumette.jpg|4432|3324|62|50|14|Yann SEGALEN|CC BY-SA 4.0
ding|Taschenuhr;Uhr|f/fe/Pocket_Watch_(Savonette).jpg|5862|3908|40|55|14|ElooKoN|CC BY-SA 4.0
ding|Telefon;Wählscheibe;Wählscheibentelefon;Altes Telefon|7/7b/Rotarydial.JPG|2048|2381|47|30|12|R Sull / Dhscommtech|CC BY-SA 3.0
ding|Vorhängeschloss;Schloss;Schlüssel|6/60/Solex_99_30_padlock_with_keys_(DSCF2659).jpg|2575|2344|66|42|14|Trougnouf|CC BY 4.0
ding|Zahnbürste|c/c3/Toothbrush_20050716_004.jpg|2272|1704|35|60|14|Jonas Bergsten|gemeinfrei
ding|Regenschirm;Schirm|8/87/M0354_000727-005_1.jpg|1024|768|50|35|10|MONNIN Jacques|CC BY-SA 3.0
ding|Hammer|2/26/Magnum_25116_claw_hammer_(cropped,_dust_removed).jpg|3600|2400|32|42|12|Santeri Viinamäki|CC BY-SA 4.0
ding|Säge;Handsäge;Sägen|9/93/Pily_platnice.jpg|864|1422|75|40|12|Mnemosine|gemeinfrei
ding|Buch;Bibel|b/b6/Gutenberg_Bible,_Lenox_Copy,_New_York_Public_Library,_2009._Pic_01.jpg|1920|1200|40|50|12|NYC Wanderer (Kevin Eng)|CC BY-SA 2.0
ding|Bleistift;Stift;Bleistifte|0/08/Pencils_hb.jpg|600|400|40|35|8|Dmgerman|CC BY 3.0
ding|Pinsel|3/39/Paintbrushes.jpg|370|502|45|35|8|Krestavilis at English Wikipedia|gemeinfrei
ding|Geige;Violine|1/1b/Violin_VL100.png|700|951|30|65|12|Just plain Bill|CC0
ding|Trompete|1/12/Yamaha_Trumpet_YTR-8335LA_crop.jpg|1800|982|45|50|12|Yamaha Corporation|CC BY-SA 4.0
ding|Saxofon;Saxophon;Saxofone|9/97/Eight_saxophone_sizes_smaller.png|2394|1880|78|60|12|Jonathanischoice|CC BY 4.0
ding|Akkordeon;Ziehharmonika;Schifferklavier|7/79/A_converter_free-bass_piano-accordion_and_a_Russian_bayan.jpg|1268|1720|50|75|10|Necz0r|CC BY-SA 3.0
ding|Kopfhörer|0/00/Słuchawki_referencyjne_K-701_firmy_AKG.jpg|1881|2302|30|45|12|http://muzyczny.pl|CC BY-SA 4.0
ding|Wecker;Uhr|8/8b/2010-07-20_Black_windup_alarm_clock_face.jpg|1849|2350|50|24|12|Sun Ladder|CC BY-SA 3.0
ding|Sanduhr;Eieruhr|9/9e/Half-hour_sand_glass_MET_ES268.jpg|445|700|50|30|8|siehe Dateiseite|CC0
ding|Globus;Weltkugel|d/dc/The_Great_Globe,_Guyot_Hall,_Princeton_University.jpg|2384|3179|45|40|12|David Keddie|CC BY-SA 4.0
ding|Fernglas;Feldstecher|9/90/Binocular_with_8x_magnification_and_42_mm_lens_diameter.jpg|1270|870|30|55|12|Andreas Klehr|CC BY-SA 4.0
ding|Mikroskop|b/b7/Ukrainian_microscope_(cropped).jpg|3442|3456|55|35|12|Ann 2000|CC BY-SA 4.0
ding|Lupe;Vergrößerungsglas|c/c6/Mag_glass_request.jpg|456|373|80|70|8|WolfenSilva|CC BY-SA 3.0
ding|Nähmaschine|b/bc/Vesta_sewing_machine_IMGP0718.jpg|4502|3104|72|60|12|Nikodem Nijaki|CC BY-SA 3.0
ding|Wäscheklammer;Wäscheklammern;Klammer|3/3c/Clothes_pegs_2016-05-25_02.jpg|4000|3000|24|50|14|Santeri Viinamäki|CC BY-SA 4.0
ding|Knopf;Knöpfe|3/3b/Reserveknapper_til_Hans'_uniform.jpg|1600|1060|45|50|12|Europeana staff photographer|gemeinfrei
ding|Würfel;Spielwürfel|1/1c/6sided_dice_(cropped).jpg|923|802|68|30|12|Diacritica|CC BY-SA 3.0
ding|Brille;Brillen|d/d7/2023_Okulary_korekcyjne.jpg|4384|3074|18|35|12|Jacek Halicki|CC BY-SA 4.0
ding|Teekanne;Kanne|5/5b/Teapot_2010_G1.jpg|3300|2200|50|60|12|George Chernilevsky|gemeinfrei
ding|Gabel;Gabeln;Besteck|7/7c/Assorted_forks.jpg|1872|1660|45|45|12|siehe Dateiseite|CC BY-SA 3.0 us
ding|Taschenmesser;Schweizer Taschenmesser;Messer|4/48/My_swiss_army_knife.JPG|2048|1536|45|55|12|Biso|gemeinfrei
ding|Schallplatte;Schallplatten;Platte;Vinyl|e/ee/Vinilos_distintos_tamaños.jpg|1878|734|20|50|14|Banfield|CC BY-SA 3.0
ding|Kassette;Musikkassette;Tape;Audiokassette|f/f0/Compactcassette.jpg|2000|1300|32|50|12|Thegreenj|CC BY-SA 3.0
ding|Anker;Schiffsanker|d/d1/Kotwica_SS_Poznań.JPG|1048|855|58|45|12|Radomil|CC BY-SA 3.0
ding|Toaster|e/ec/Consumer_Reports_-_Hamilton_Beach_Digital_toaster.tiff|1032|989|45|20|12|Consumer Reports|CC BY-SA 4.0
ding|Bügeleisen|c/ca/Teal_and_white_electric_steam_iron_-_side_view.jpg|1466|863|62|45|12|Sokolikmawwer0|CC BY-SA 3.0
ding|Zauberwürfel;Rubiks Cube;Rubik-Würfel;Rubikwürfel|6/61/Rubiks_cube_solved.jpg|600|600|50|50|7|Mike Gonzalez (TheCoffee)|CC BY-SA 3.0
ding|Maßband;Rollmeter;Meterband;Bandmaß;Zollstock|0/03/Tape_Measure_25'_Klein_Tools.jpg|1000|1000|70|65|14|Klein Tools|CC BY-SA 4.0
ding|Schraubenschlüssel;Maulschlüssel;Schraubschlüssel|1/1c/Gedore_No._7_combination_wrenches_6–19_mm.jpg|3246|5358|25|20|10|Lucasbosch|CC BY-SA 3.0
ding|Sicherheitsnadel|4/4d/Safety_Pin.jpg|1264|924|82|60|12|Haragayato|CC BY-SA 3.0
ding|Föhn;Fön;Haartrockner|e/ea/Hairdryer_20101109.jpg|1500|2000|25|40|12|Batholith|gemeinfrei
ding|Tacker;Hefter;Klammergerät|b/b1/2017_Zszywacz_biurowy.jpg|4020|2609|70|30|12|Jacek Halicki|CC BY-SA 4.0
ding|Teddy;Teddybär;Kuscheltier;Bär|d/d8/Teddy_bear_early_1900s_-_Smithsonian_Museum_of_Natural_History.jpg|777|1000|50|60|12|Smithsonian Museum of Natural History|CC BY-SA 2.0
ding|Lichtschalter;Schalter|4/44/Double_Light_Switch.jpg|4771|4322|42|48|14|PumpkinSky|CC BY-SA 3.0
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
essen|Ananas|7/74/കൈതച്ചക്ക.jpg|1100|738|50|60|12|Suniltg at Malayalam Wikipedia|CC BY 3.0
essen|Weintrauben;Trauben;Traube;Weintraube|5/53/Grapes,_Rostov-on-Don,_Russia.jpg|4032|2688|75|45|12|Vyacheslav Argenberg|CC BY 4.0
essen|Kirsche;Kirschen|f/f6/Cherry_season_(48216568227).jpg|1079|1563|35|70|12|spurekar|CC BY 2.0
essen|Birne;Birnen|0/0b/D'anjou_pear.jpg|3758|3336|55|70|14|Rhododendrites|CC BY-SA 4.0
essen|Kürbis;Kürbisse|5/5c/FrenchMarketPumpkinsB.jpg|2816|2112|45|60|14|Infrogmation of New Orleans|CC BY-SA 3.0
essen|Gurke;Gurken|9/96/ARS_cucumber.jpg|1881|2700|42|56|14|Stephen Ausmus, USDA ARS|gemeinfrei
essen|Paprika;Paprikaschote;Paprikas|8/85/Green-Yellow-Red-Pepper-2009.jpg|1800|1200|60|35|12|Kham Tran - www.khamtran.com|CC BY-SA 3.0
essen|Aubergine;Auberginen|7/76/Solanum_melongena_24_08_2012_(1).JPG|2397|2617|35|60|12|Joydeep|CC BY-SA 3.0
essen|Radieschen;Rettich|0/0c/Radish_3371103037_4ab07db0bf_o.jpg|1536|2048|72|56|14|Self, en:User:Jengod|gemeinfrei
essen|Zwiebel;Zwiebeln|2/25/Onion_on_White.JPG|2793|2793|45|55|12|Colin|CC BY-SA 3.0
essen|Spargel;Grüner Spargel;Spargelsuppe|f/ff/Asparagus_soup_(spargelsuppe).jpg|4472|3168|22|30|14|Petar Milošević|CC BY-SA 4.0
essen|Heidelbeere;Heidelbeeren;Blaubeere;Blaubeeren|1/15/Blueberries.jpg|640|418|50|60|8|Oven Fresh|gemeinfrei
essen|Mandel;Mandeln|3/37/Almonds_-_in_shell,_shell_cracked_open,_shelled,_blanched.jpg|6000|4000|70|35|12|Ivar Leidus|CC BY-SA 4.0
essen|Käse;Emmentaler|3/38/Emmentaler_Premier_Cru.jpg|3504|2336|45|60|12|Manuel2|CC BY-SA 2.0 DE
essen|Brötchen;Brot;Semmel;Semmeln|c/c7/Korb_mit_Brötchen.JPG|3456|2592|72|72|14|3268zauber|CC BY-SA 3.0
essen|Eis;Eiswaffel;Eistüte;Speiseeis;Eiscreme|d/da/Strawberry_ice_cream_cone_(5076899310).jpg|524|714|50|75|8|TheCulinaryGeek from Chicago, USA|CC BY 2.0
essen|Pommes;Pommes frites;Fritten|8/83/French_Fries.JPG|640|428|40|45|8|StockSnap|CC0
essen|Torte;Geburtstagstorte;Kuchen|d/da/Birthday_Cake_in_Bhopal_011_(2).jpg|4786|3190|45|45|12|Suyash Dwivedi|CC BY-SA 4.0
essen|Gummibärchen;Gummibären;Gummibär|a/a6/Oursons_gélatine_marché_Rouffignac.jpg|4592|3056|45|50|12|Jebulon|CC0
essen|Chili;Chilis;Chilischote;Chilischoten;Peperoni|5/50/Madame_Jeanette_and_other_chillies.jpg|2560|2048|70|70|12|Takeaway|CC BY-SA 4.0
essen|Zimt;Zimtstange;Zimtstangen|d/de/Cinnamomum_verum_spices.jpg|4816|2760|40|40|12|Simon A. Eugster|CC BY-SA 3.0
essen|Sternanis;Anis|2/2f/Dried_Star_Anise_Fruit_Seeds.jpg|6000|4000|45|45|12|Sanjay Acharya|CC BY-SA 4.0
essen|Artischocke;Artischocken|6/6d/Artichoke_J1.jpg|2940|3990|50|50|12|Jamain|CC BY-SA 3.0
essen|Pflaume;Pflaumen;Zwetschge|e/ec/Plums_African_Rose_-_whole,_halved_and_slice.jpg|6000|4000|30|40|12|Ivar Leidus|CC BY-SA 4.0
essen|Blumenkohl;Karfiol|2/2f/Chou-fleur_02.jpg|4320|3456|45|45|14|Coyau|CC BY-SA 3.0
essen|Cupcake;Muffin;Cupcakes;Muffins|c/c6/Cupcakes,_chocolate_and_strawberry_flavour.jpg|3320|2336|65|65|12|Marc-Lautenbacher|CC BY-SA 4.0
essen|Pfannkuchen;Pancake;Pancakes;Eierkuchen|4/40/Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg|3098|3873|50|60|12|Mae Mu|CC0
essen|Mango|7/74/Mangos_-_single_and_halved.jpg|8256|5504|30|45|12|Ivar Leidus|CC BY-SA 4.0
essen|Haselnuss;Haselnüsse;Nuss|5/54/Hazelnuts_(Corylus_avellana)_-_whole_with_kernels_(cropped2).jpg|4800|3375|38|35|12|Ivar Leidus|CC BY-SA 4.0
essen|Kartoffel;Kartoffeln|0/02/Potato_with_sprouts.jpg|3840|2880|55|50|14|ZooFari|gemeinfrei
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
tiere|Panda;Pandabär;Großer Panda|0/0f/Grosser_Panda.JPG|4272|2848|50|48|14|J. Patrick Fischer|CC BY-SA 3.0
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
tiere|Strauß;Vogel Strauß;Strauße|9/9d/Struthio_camelus_-_Etosha_2014_(3).jpg|1795|1197|50|45|10|Yathin S Krishnappa|CC BY-SA 4.0
tiere|Tukan;Riesentukan|5/5a/006_Toco_toucan_in_Encontro_das_Águas_State_Park_Photo_by_Giles_Laurent_(cropped).jpg|5531|3544|78|27|12|Giles Laurent|CC BY-SA 4.0
tiere|Känguru;Kängurus|d/df/Forester_kangaroo_(Macropus_giganteus_tasmaniensis)_juvenile_hopping_Esk_Valley.jpg|6000|4000|45|50|12|Charles J. Sharp|CC BY-SA 4.0
tiere|Gorilla;Affe|b/bb/Gorille_des_plaines_de_l'ouest_à_l'Espace_Zoologique.jpg|1488|2240|60|45|10|Thurundir|CC BY-SA 4.0
tiere|Hochlandrind;Rind;Kuh;Schottisches Hochlandrind;Hochlandkuh|4/43/Cow_on_Pupers.jpg|3464|2528|60|55|12|Nilfanion|CC BY-SA 3.0
tiere|Schwein;Schweine;Hausschwein|3/3e/Pig_farm_Vampula_1.jpg|5005|3100|70|50|12|kallerna|CC BY-SA 4.0
tiere|Fuchs;Rotfuchs|c/ce/Portrait_of_a_red_fox_in_Rautas_fjällurskog_(4×3).jpg|3840|2880|45|50|12|ClaudiaTen|CC BY-SA 4.0
tiere|Wolf|6/68/Eurasian_wolf_2.jpg|3440|2664|50|60|12|Mas3cf|CC BY-SA 4.0
tiere|Orca;Schwertwal;Killerwal;Wal|3/37/Killerwhales_jumping.jpg|2186|1453|55|40|10|Robert Pittman|gemeinfrei
tiere|Fledermaus|7/77/Big-eared-townsend-fledermaus.jpg|617|375|70|45|7|PD-USGov, exact author unknown|gemeinfrei
tiere|Luchs|4/49/Lynx_Nationalpark_Bayerischer_Wald_01.jpg|3872|2592|50|50|12|Aconcagua|CC BY-SA 3.0
tiere|Schwan;Höckerschwan|a/a2/CygneVaires.jpg|3888|2592|40|65|12|Sanchezn|CC BY-SA 3.0
tiere|Eisbär;Polarbär|6/66/Polar_Bear_-_Alaska_(cropped).jpg|563|565|55|50|7|Alan Wilson|CC BY-SA 3.0
tiere|Lemur;Katta;Lemuren|e/ea/Ring_tailed_lemur_portrait.jpg|3432|2574|57|45|14|Francis C. Franklin|CC BY-SA 3.0
tiere|Hahn;Gockel;Huhn|6/60/Rooster_portrait2.jpg|1334|2000|45|60|12|Muhammad Mahdi Karim|GFDL
tiere|Faultier|b/be/Bicho-preguiça_3.jpg|3000|2000|50|55|12|Daniella Maraschiello|CC BY-SA 4.0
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
welt|Big Ben;Elizabeth Tower;Uhrturm|0/05/Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster,_London.jpg|4347|7728|50|60|12|Christian David|CC BY-SA 4.0
welt|Sagrada Família;Sagrada Familia|2/23/Fachada_de_la_Sagrada_Familia_-_2026_-_a.jpg|3712|5568|50|50|12|ProtoplasmaKid|CC BY 4.0
welt|Akropolis;Parthenon;Tempel|d/da/The_Parthenon_in_Athens.jpg|1144|804|60|55|12|Steve Swayne|CC BY 2.0
welt|Stonehenge|3/3c/Stonehenge2007_07_30.jpg|2816|2112|50|60|12|garethwiscombe|CC BY 2.0
welt|Mount Rushmore;Mt Rushmore;Präsidentenköpfe|8/87/Mount_Rushmore_detail_view_(100MP).jpg|12128|8246|30|45|14|Thomas Wolf, www.foto-tw.de|CC BY-SA 3.0
welt|Machu Picchu|b/bb/Machu_Picchu,_2023_(012).jpg|6960|4640|45|60|12|Draceane|CC BY-SA 4.0
welt|Hollywood-Schriftzug;Hollywood;Hollywood Sign|2/2f/Hollywood_sign_(8485145044).jpg|3888|2592|42|55|14|Gnaphron|CC BY-SA 2.0
welt|Cristo Redentor;Christusstatue;Jesusstatue;Christus;Jesus|4/4f/Christ_the_Redeemer_-_Cristo_Redentor.jpg|2497|3744|50|60|12|Arne Müseler|CC BY-SA 3.0 de
welt|Kölner Dom;Dom;Kathedrale|0/04/Kölner_Dom_-_Westfassade_2022_ohne_Gerüst-0968_b.jpg|3062|4969|40|50|12|Raimond Spekking|CC BY-SA 4.0
welt|Atomium|6/67/The_Atomium_during_civil_twilight_(DSCF1135).jpg|2246|2831|50|30|12|Trougnouf (Benoit Brummer)|CC BY 4.0
welt|Triumphbogen;Arc de Triomphe|1/1a/Arc_de_Triomphe_-_Août_2026.jpg|4802|3203|30|55|12|ZeusUpsistos|CC BY-SA 4.0
welt|Trevi-Brunnen;Fontana di Trevi;Trevibrunnen|0/01/Trevi_Fountain_-_Roma_cropped.jpg|6570|4380|50|60|12|NikonZ7II|CC BY-SA 4.0
welt|Matterhorn;Berg|6/60/Matterhorn_from_Domhütte_-_2.jpg|1610|1073|50|50|12|chil (Camptocamp.org), bearbeitet|CC BY-SA 3.0
welt|Uluru;Ayers Rock|a/a8/ULURU.jpg|2048|1536|45|72|14|Ek2030372672|CC BY-SA 4.0
welt|Grand Canyon;Canyon;Schlucht|3/31/Canyon_River_Tree_(165872763).jpeg|2048|1315|40|60|12|Lennart Sikkema|CC BY 3.0
welt|Niagarafälle;Wasserfall;Niagara|a/ab/3Falls_Niagara.jpg|3008|2000|25|55|12|Saffron Blaze|CC BY-SA 3.0
welt|Vulkan|4/48/Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg|3264|2448|45|40|12|Cyrus Read, USGS|gemeinfrei
welt|Eisberg;Eis|3/3d/Iceberg_in_the_Arctic_with_its_underside_exposed.jpg|5390|3032|50|60|12|AWeith|CC BY-SA 4.0
welt|Geysir;Geysire;Old Faithful|5/51/Yellowstone_National_Park_(WY,_USA),_Old_Faithful_Geyser_--_2022_--_2599.jpg|6720|4480|40|62|12|Dietmar Rabich|CC BY-SA 4.0
welt|Regenbogen|5/5c/Double-alaskan-rainbow.jpg|1919|1008|12|50|12|Eric Rolph at English Wikipedia|CC BY-SA 2.5
welt|Blitz;Blitze;Gewitter|c/c2/Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg|5681|3196|22|50|14|Maxime Raynal from France|CC BY 2.0
welt|Düne;Sanddüne;Wüste;Dünen|2/2e/006_Dune_45_in_Sossusvlei_at_sunrise_Photo_by_Giles_Laurent.jpg|5385|3590|50|45|12|Giles Laurent|CC BY-SA 4.0
welt|Kaktus;Kakteen|c/cd/At_Jardin_de_Cactus_2022_074_-_Euphorbia_caput-medusae.jpg|6960|4640|45|50|10|Mike Peel (www.mikepeel.net)|CC BY-SA 4.0
welt|Palme;Palmen;Kokospalme|7/7a/1859-Martinique.web.jpg|788|1200|50|30|12|Patrick Verdier, Free On Line Photos|freie Nutzung
welt|Bambus;Bambuswald|4/4a/Bamboo_Forest,_Arashiyama,_Kyoto,_Japan.jpg|6558|4372|50|50|10|Basile Morin|CC BY-SA 4.0
welt|Rose;Rosen|1/13/Comestible_rose_in_the_Laquenexy_orchard_garden,_Moselle,_France_(01).jpg|5169|3420|52|45|12|M0tty|CC BY-SA 4.0
welt|Orchidee;Orchideen|a/a5/Orchidaceae_flowers_-_magenta_colour.jpg|6137|4489|55|45|12|Mister rf|CC BY-SA 4.0
welt|Lavendel|7/7e/Single_lavender_flower02.jpg|1600|1200|32|50|12|Fir0002|GFDL 1.2
welt|Gänseblümchen;Gänseblume|8/89/20200325_Bellis_perennis_01.jpg|6016|4016|45|60|14|Flocci Nivis|CC BY 4.0
welt|Ahornblatt;Blatt;Ahorn;Herbstblatt;Laub|e/e6/Maple_leaf._Shevchenko_Garden_in_Kharkiv.jpg|4608|3072|50|50|14|Lystopad|CC BY-SA 4.0
welt|Angkor Wat;Tempel;Angkor|4/41/Angkor_Wat.jpg|2004|1362|45|42|12|Bjørn Christian Tørrissen|CC BY-SA 4.0
welt|Fuji;Fujiyama;Mount Fuji;Vulkan;Berg|f/f8/View_of_Mount_Fuji_from_Ōwakudani_20211202.jpg|4231|2068|50|40|12|Suicasmo|CC BY-SA 4.0
welt|Mars;Planet|0/0c/Mars_-_August_30_2021_-_Flickr_-_Kevin_M._Gill.png|1558|1558|45|45|7|Kevin Gill|CC BY 2.0
welt|Saturn;Planet|4/43/Saturn_global_view_from_Cassini,_rings_open_Better_Colour.png|5500|2200|25|52|12|NASA/JPL-Caltech/SSI|gemeinfrei
welt|Jupiter;Planet|e/e2/Jupiter_OPAL_2024.png|1810|1639|45|45|8|NASA/STSCI (S.T.A.R.S)|gemeinfrei
welt|Kleeblatt;Vierblättriges Kleeblatt;Klee;Glücksklee|7/79/Four-leaf_Clover_Trifolium_repens_2.jpg|1440|1157|52|45|14|KEBman|gemeinfrei
welt|Spinnennetz;Spinnwebe;Netz|e/ef/Spider_web_with_fog_droplets_2.jpg|2000|1912|50|50|12|Brocken Inaglory|CC BY-SA 3.0
welt|Edelweiß|3/38/Alpen_Edelweiß,_Leontopodium_alpinum_2.JPG|4288|2848|50|50|14|Böhringer Friedrich|CC BY-SA 2.5
welt|Seerose;Lotus;Lotusblume;Lotosblume;Lotusblüte|e/ed/Sacred_lotus_Nelumbo_nucifera.jpg|2312|2119|50|50|12|T.Voekler|CC BY-SA 3.0
welt|Elbphilharmonie;Elphi|c/c2/Elbphilharmonie_2025.jpg|1920|1280|45|50|12|Evgenii Salganik|CC BY 4.0
welt|Frauenkirche;Dresdner Frauenkirche;Frauenkirche Dresden|9/93/100130_150006_Dresden_Frauenkirche_winter_blue_sky-2.jpg|3075|4559|50|45|12|Netopyr|CC BY-SA 3.0
welt|Tropfsteinhöhle;Tropfsteine;Höhle;Stalaktit;Stalaktiten;Tropfstein|a/a1/Labeled_speleothems.jpg|1209|864|50|30|12|Dave Bunnell / Under Earth Images|CC BY-SA 2.5
fahr|Bagger|8/82/Excavator_Postiguet_Beach_2.jpg|5300|3345|85|30|8|kallerna|CC BY-SA 4.0
fahr|Concorde|e/eb/British_Airways_Concorde_G-BOAC_03.jpg|1024|679|60|68|8|Eduard Marmet|CC BY-SA 3.0
fahr|Containerschiff;Frachtschiff;Frachter;Schiff|1/1c/MAERSK_MC_KINNEY_MÖLLER_&_MARSEILLE_MAERSK_(48694054418).jpg|3735|1893|50|58|8|kees torn|CC BY-SA 2.0
fahr|Dampflok;Dampflokomotive;Lokomotive;Lok;Zug;Eisenbahn|5/5a/Number_4468_Mallard_in_York.jpg|4000|3000|50|66|8|PTG Dudva|CC BY-SA 3.0
fahr|Doppeldeckerbus;Doppeldecker;Bus;Londoner Bus|a/a0/Abellio_LT157_(LTZ1157)_Holborn_Viaduct_20.01.2024.jpg|2048|1360|26|68|9|Martin Ruthe|CC BY-SA 2.0
fahr|E-Scooter;Elektroroller;Roller;Scooter;Tretroller|a/a7/Xiaomi_M365_blanche.jpg|3024|2575|76|86|8|Axel.206|CC0
fahr|Ente;Citroën 2CV;Citroen;2CV;Citroen Ente;Auto|8/8a/Citroen_2CV_1X7A7979.jpg|4532|3206|70|54|10|Alexander Migl|CC BY-SA 4.0
fahr|Fahrrad;Rad|4/41/Left_side_of_Flying_Pigeon.jpg|3556|2371|72|60|14|齐健|CC BY 2.0
fahr|Feuerwehrauto;Feuerwehr;Feuerwehrwagen;Löschfahrzeug|d/d0/Dublin_Fire_Brigade_Pump_Ladder_D32.jpg|4592|3056|60|64|9|William Murphy|CC BY-SA 2.0
fahr|Flugzeug;Airbus A380;A380;Airbus;Passagierflugzeug|0/09/A6-EDY_A380_Emirates_31_jan_2013_jfk_(8442269364)_(cropped).jpg|1632|1088|36|60|9|Maarten Visser|CC BY-SA 2.0
fahr|Gondel;Venezianische Gondel|c/c8/Gondola_Ride.jpg|2684|2013|86|72|8|Njsmith3|CC BY-SA 4.0
fahr|Heißluftballon;Ballon;Heißluftballons|8/8a/2006_Ojiya_balloon_festival_011.jpg|1896|2852|55|40|12|Kropsoq|CC BY-SA 3.0
fahr|Hubschrauber;Helikopter;Heli|7/70/VH-SUF_Taking_Off.jpg|4262|2841|46|30|8|Fly45yt|CC BY 4.0
fahr|ICE;Zug;Schnellzug;Intercity Express|a/a8/ICE_3_Oberhaider-Wald-Tunnel.jpg|3456|2304|18|56|9|Sebastian Terfloth|CC BY-SA 3.0
fahr|Krankenwagen;Rettungswagen;Ambulanz;RTW;Notarzt|c/cd/Stockholm,_ambulans,_2014,_21.jpg|3888|2592|58|64|9|AleWi|CC BY-SA 4.0
fahr|Kreuzfahrtschiff;Schiff;Kreuzfahrt|6/66/Icon_of_the_Seas_Puerto_Rico_2025_(cropped).jpg|4947|2785|86|45|9|Corey Seeman|CC BY-SA 4.0
fahr|Planierraupe;Bulldozer;Raupe;Schubraupe|6/6d/CatD9T.jpg|3008|2000|57|66|9|Shaun Greiner|CC BY-SA 2.0
fahr|Schulbus;Bus|9/90/IC_CE_school_bus_(shortened_chassis).jpg|4000|3000|24|54|9|Atomic Taco|CC BY-SA 2.0
fahr|Segelflugzeug;Segelflieger|e/e1/PH-1274_Rolladen-Schneider_LS-4b.JPG|1108|831|62|52|9|AlfvanBeem|CC0
fahr|Seilbahn;Gondel;Bergbahn;Luftseilbahn;Kabinenbahn|4/46/Corona_Cable_Cars,_Table_Mountain.jpg|3456|5184|46|62|10|Fin.Seaman|CC0
fahr|Space Shuttle;Spaceshuttle;Raumfähre;Shuttle;Rakete|d/d6/STS120LaunchHiRes-edit1.jpg|1888|2956|70|24|10|NASA, jjron|gemeinfrei
fahr|Straßenbahn;Tram;Trambahn|6/60/Muzeum_MHD,_tramvaje_T3_8084_a_6149,_zepředu.jpg|3264|2448|66|60|9|ŠJů|CC BY-SA 3.0
fahr|Traktor;Trecker;Bulldog;Schlepper|8/85/Ford_8N.jpg|2484|1964|75|45|14|Mulad|CC BY 2.0
fahr|Tuk-Tuk;Tuktuk;Rikscha;Autorikscha|7/7e/Bajaj_RE_4S_CNG_-_Three-wheeler_-_New_Delhi_2014-05-06_0889_(cropped).JPG|4813|3200|30|68|8|Biswarup Ganguly|CC BY 3.0
fahr|U-Boot;Unterseeboot;Uboot|b/bb/US_Navy_040730-N-1234E-002_PCU_Virginia_(SSN_774)_returns_to_the_General_Dynamics_Electric_Boat_shipyard.jpg|3000|2400|38|32|8|General Dynamics Electric Boat|gemeinfrei
fahr|VW Käfer;Käfer;Auto|9/96/VW_Käfer_Baujahr_1966.jpg|4317|2878|45|50|14|Vwexport1300|CC BY-SA 3.0
fahr|Vespa;Roller;Motorroller|b/b8/PerthVespa.jpg|2272|1704|85|65|14|Kylet|CC BY 2.5
fahr|Zeppelin;Luftschiff|7/75/ZR3_USS_Los_Angeles_an_Kriegsschiff.jpg|5700|4066|42|38|9|U.S. Navy|gemeinfrei
fahr|Motorrad;Maschine|5/50/Istockphoto-114285168-612x612.jpg|612|408|48|60|8|Devanand.j|CC BY-SA 4.0
fahr|Kajak;Kanu;Paddelboot|3/34/Mohammad_Abubakar_Durrani_with_Kayak_paddlers_Pakistan_in_snow_training_2012_(Hanna_Lake).jpg|3062|1961|28|55|8|Simon KB|CC BY-SA 4.0
fahr|Kran;Autokran;Kranwagen;Mobilkran|4/4d/20100225-Liebherr_LTM_1200-5.jpg|2400|1600|60|60|9|© 2010 K. Krallis, SV1XV|CC BY-SA 3.0
fahr|Panzer|b/ba/Mark_I_series_tank.jpg|5376|3264|50|55|9|Bain News Service|gemeinfrei
fahr|Polizeiauto;Streifenwagen;Polizei;Polizeiwagen|e/ed/Washington_DC_Metropolitan_Police_Department_Dodge_Charger_No._1605.jpg|4931|2774|75|45|9|Raymond Wambsgans|CC BY 2.0
fahr|Taxi;Taxischild|0/03/TAXI.jpg|3935|2918|50|50|9|Petar Milošević|CC BY-SA 4.0
fahr|Wohnmobil;Camper;Campingwagen|a/ae/White_Fiat_Ducato_Campervan_2006.jpg|2918|2208|55|60|9|User3204|CC BY 4.0
fahr|Lkw;Lastwagen;Truck;Laster;Sattelschlepper|b/b4/Peterbilt_359_Classic_(1977)_pic2.JPG|3046|2281|40|55|10|AlfvanBeem|CC0
fahr|Formel-1-Auto;Formel 1;Rennwagen;Formel-1-Wagen;Rennauto|9/9f/At_London_2025_901_-_Formula_One_car.jpg|7856|5892|35|55|10|Mike Peel (www.mikepeel.net)|CC BY-SA 4.0
fahr|Kart;Gokart;Go-Kart|a/a9/Kosmic_TS28.JPG|5184|3456|35|70|10|Oscar3kings|CC BY-SA 3.0
fahr|Schneemobil;Motorschlitten;Ski-Doo|e/ed/SnowmobilesYellowstone.jpg|2000|1348|52|60|10|NPS|gemeinfrei
fahr|Pistenraupe;Pistenbully;Schneeraupe|5/5b/Oberstdorf_Germany_Nebelhornbahn-Snow-groomer-01.jpg|4104|2736|50|65|9|CEphoto, Uwe Aranas|CC BY-SA 3.0
fahr|Kutsche;Pferdekutsche;Pferdewagen|0/04/Horse_of_Buckingham_Palace,_Londres_cropped_straightened.jpg|2460|1768|60|55|10|Ibex73|CC BY 4.0
fahr|Schlitten;Hundeschlitten|c/c3/Volunteer_Mushing_on_Wonder_Lake_(7065286379).jpg|3450|2300|60|60|10|Denali National Park and Preserve|gemeinfrei
fahr|Doppeldecker;Flugzeug;Propellerflugzeug|4/4f/Sopwith_Camel_-_Season_Premiere_Airshow_2018_(42058141172).jpg|3499|2333|45|45|10|Airwolfhound from Hertfordshire, UK|CC BY-SA 2.0
fahr|Drachenflieger;Drachen;Hängegleiter;Deltasegler|d/d1/Hang_gliding_hyner.jpg|1024|768|60|45|9|Audrey from USA|CC BY 2.0
fahr|Mähdrescher|5/51/John_Deere_Combine_Harvester_Ebing_1828.jpg|4263|3197|50|55|9|Ermell|CC BY-SA 4.0
fahr|Gabelstapler;Stapler|a/a0/Yale_forklift_-_2013.JPG|3800|2400|40|55|10|High Contrast|CC BY 3.0 de
fahr|Müllauto;Müllwagen;Müllabfuhr|b/b0/Recology_Lodal_Garbage_Truck_14425_in_San_Francisco.jpg|8300|3546|75|50|9|Dllu|CC BY-SA 4.0
fahr|Einrad|f/f1/Jamesunicycle.jpg|1179|1685|50|85|10|BuckyB89|CC BY-SA 4.0
fahr|Segway|3/38/Segway_Champ-de-Mars.jpg|2006|3014|60|88|9|Jebulon|CC0
fahr|Fiat 500;Fiat;Auto;Cinquecento|e/e5/Fiat_500_in_Emilia-Romagna.jpg|4680|2300|50|50|10|Petar Milošević|CC BY-SA 4.0
fahr|Mini;Mini Cooper;Auto;Austin Mini|2/2f/Morris_Mini-Minor_1959_(621_AOK).jpg|1924|1204|55|60|10|DeFacto|CC BY-SA 2.5
fahr|Trabi;Trabant;Auto|2/2c/Trabant_P_601_S,_Bj._1986_(Foto_Sp_2016-06-05).JPG|3088|2058|30|60|9|Lothar Spurzem|CC BY-SA 2.0 DE
fahr|DeLorean;Zurück in die Zukunft Auto;Auto|2/2c/Delorean_DMC-12_side.jpg|800|571|60|60|10|Kevin Abato, www.grenexmedia.com|CC BY-SA 3.0
fahr|Porsche;Porsche 911;911;Auto;Sportwagen|d/df/Porsche_911_GT3_Touring,_IAA_2017,_Frankfurt_(1Y7A2766).jpg|5488|3659|40|55|10|Matti Blume|CC BY-SA 4.0
fahr|Jetski;Jet-Ski;Wassermotorrad|1/17/Couple_of_teenagers_riding_a_jetski_splashing_on_the_Mekong_in_Laos.jpg|6720|4480|55|65|9|Basile Morin|CC BY-SA 4.0
fahr|Luftkissenboot;Luftkissenfahrzeug;Hovercraft|2/2e/RNLI_hovercraft_on_Hoylake_beach,_May_2021-2.jpg|5082|3256|60|60|9|Rodhullandemu|CC BY-SA 4.0
fahr|Einschienenbahn;Monorail;Magnetbahn;Schwebebahn;Zug|b/be/Chongqing_Rail_Transit_Line_3_Monorail_Train_near_Xuetangwan_Station.jpg|1500|1000|35|40|9|Baycrest|CC BY-SA 2.5
fahr|Dampfwalze;Walze;Straßenwalze|3/3b/Ruston_Proctor_steam_roller_NMSCF_2019_14.JPG|3432|2598|70|70|9|Geni|CC BY-SA 4.0
fahr|Quad;ATV|0/08/Four_wheeler.jpg|1600|1067|30|70|10|fir0002/flagstaffotos.com.au|GFDL 1.2
fahr|Schubkarre;Schubkarren;Scheibtruhe|1/1f/2008-07-15_Construction_wheelbarrow_at_Duke.jpg|3888|2592|50|70|10|Ildar Sagdejev (Specious)|CC BY-SA 4.0
fahr|ISS;Raumstation;Internationale Raumstation;Satellit|5/59/The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg|7556|5020|18|50|10|NASA|gemeinfrei
fahr|Marsrover;Rover;Mars-Rover;Curiosity;Marsroboter|f/f3/Curiosity_Self-Portrait_at_'Big_Sky'_Drilling_Site.jpg|4483|6180|50|70|9|NASA|gemeinfrei
fahr|Kampfflugzeug;Kampfjet;Düsenjet;Flugzeug;Jet;Flugzeuge;Kampfflugzeuge|1/16/Formation_of_a_Legacy,_Heritage_flight_merges_aviation_past_and_present_86-16-51-22.jpg|1814|1218|75|55|9|U.S. Air Force photo by J.M. Eddins Jr|gemeinfrei
fahr|Kinderwagen|d/d0/Baby_pram.jpg|1500|1125|50|50|9|Jason7825 at en.wikipedia|gemeinfrei
fahr|Rollstuhl|6/69/Man_in_wheelchair_with_AFO_braces_and_crutches_b.jpg|828|828|55|75|10|siehe Dateiseite|CC BY-SA 4.0
fahr|Rasenmäher|1/13/Viking_lawn_mower.jpg|3080|2505|40|65|9|kallerna|CC BY-SA 3.0
fahr|Oberleitungsbus;Trolleybus;O-Bus;Obus;Bus|9/9f/S5A-0062_at_Wusong_Rd,_Tanggu_Rd_(20251029065137).jpg|6567|4378|60|60|9|N509FZ|CC BY-SA 4.0
fahr|Cadillac;Auto;Straßenkreuzer;Oldtimer;Limousine|f/fe/Cadillac_Eldorado_1970.jpg|5070|2555|60|60|10|H. Zell|CC BY-SA 3.0
sport|Billardkugeln;Billard;Billardkugel|b/b1/Billiard_ball_comparison.jpg|1226|409|50|50|5|SMcCandlish|CC BY-SA 4.0
sport|Dartscheibe;Dart;Darts;Dartpfeile;Dartpfeil;Zielscheibe|f/fb/Darts_in_a_dartboard.jpg|3008|2000|35|60|14|PeterPan23|gemeinfrei
sport|Federball;Badminton;Federbälle;Badmintonball|d/d0/Shuttlecocks_Yonex_Aerosensa_20.jpg|600|800|50|50|8|Arne Nordmann|CC BY-SA 3.0
sport|Football;American Football|6/64/Football_signed_by_Gerald_R._Ford.jpg|4000|3200|36|37|10|Ford Presidential Library|gemeinfrei
sport|Frisbee;Frisbeescheibe;Wurfscheibe|f/fa/Frisbee_090719.jpg|1024|768|50|40|9|Petey21|gemeinfrei
sport|Fußball;Ball|0/06/Adidas_Trionda_ball.jpg|4032|2268|48|38|9|OhanaUnited|CC BY-SA 4.0
sport|Golfball|e/e6/Golfball.jpg|1600|1200|74|45|12|Lotus Head|CC BY-SA 3.0
sport|Inlineskates;Inliner;Inlineskate;Rollerblades;Rollschuhe|f/f4/Roces_Impala_2023_Lightspeed_Fairy_Floss_inline_skates_w_70mm_84A_wheels-IMG_6848-bg-FRD.png|2959|2908|74|38|9|Fred Hsu|CC BY-SA 4.0
sport|Karabiner;Karabinerhaken|e/e5/Assorted_Biners.jpg|2679|2788|65|72|8|Zakabog|CC BY-SA 3.0
sport|Kettlebell;Kugelhantel;Hantel;Gewicht|1/14/Competition_kettlebell_16_kilo.jpg|3648|5472|46|62|8|Knuckles|CC BY-SA 3.0
sport|Kletterschuh;Kletterschuhe;Schuh|6/6c/Five_Ten_Anasazi_Verde.jpg|1800|1265|60|20|9|Todrick|gemeinfrei
sport|Puck;Eishockeypuck|1/1f/Ice_hockey_puck_-_2.jpg|2400|1800|60|56|10|Matt Boulton|CC BY-SA 2.0
sport|Schachfiguren;Schach;Schachfigur|4/4e/Chess_pieces_close_up.jpg|6720|4480|50|60|14|Aaaatu|CC BY-SA 4.0
sport|Schachuhr;Uhr|d/d3/Schachuhr_mechanisch.jpg|915|603|37|48|10|Michael Hofmann|CC BY-SA 3.0
sport|Surfbrett;Surfbretter;Surfboard;Surfboards|5/5d/WaikikiSurfboards.JPG|2048|1536|58|56|9|MercolaOverMerck|CC BY-SA 3.0
sport|Tennisball|4/41/Closeup_of_a_tennis_ball_(2).jpg|3008|2000|42|50|14|Miscellaneous contributor|CC0
sport|Tischkicker;Kicker;Tischfußball;Kickertisch|c/c8/Baby_foot_artlibre_jnl.jpg|600|800|50|50|8|jnl|Lizenz Freie Kunst
sport|Tischtennisschläger;Tischtennis;Tischtenniskelle;Tischtennisschlaeger|d/d4/2_Nittaku_Hammond_Pro_Beta.png|2048|1536|60|50|9|Misafir|CC BY-SA 4.0
sport|Trampolin|c/cc/Hometrampoline.jpg|2272|1704|35|83|9|Ludraman|gemeinfrei
sport|Trillerpfeife;Pfeife;Schiedsrichterpfeife|5/57/Pea_Whistle.jpg|1024|768|60|38|9|Zephyris|CC BY-SA 3.0
sport|Volleyball;Beachvolleyball|b/b7/Mikasa_VLS300_official_beach_volleyball.jpg|3445|2357|68|62|9|Petar Milošević|CC BY-SA 4.0
sport|Basketball;Ball|7/7a/Basketball.png|340|340|50|50|8|Reisio|gemeinfrei
sport|Baseballhandschuh;Fanghandschuh;Handschuh|4/4b/MAYS_THE_CATCH.JPG|690|598|50|45|8|Davidm8985|CC BY-SA 3.0
sport|Boxhandschuhe;Boxhandschuh;Boxen|2/20/Sports_Model_John_Quinlan_Autographed_Muay_Thai_Boxing_Gloves.jpg|620|569|45|50|8|Julieb2768|CC BY-SA 3.0
sport|Schlittschuhe;Schlittschuh;Eislaufen|8/8d/Tubeskate.jpg|400|300|45|50|8|Duckhunter6424|gemeinfrei
sport|Snowboard;Snowboarden;Snowboarder|2/28/Snowboard_pow.jpg|2100|1401|52|45|14|Fusaki Iida|CC BY-SA 4.0
sport|Rugbyball;Rugby;Rugby-Ei|9/91/Lions_signed_ball.jpg|2304|1728|50|30|10|siehe Dateiseite|CC BY-SA 3.0
sport|Bogenschießen;Pfeil und Bogen;Bogen;Bogenschütze|e/ea/Guinea_Fowl_Hunter_(49109425873).jpg|4152|2805|65|45|12|Rod Waddington from Kergunyah, Australia|CC BY-SA 2.0
sport|Fechten;Fechter;Degen;Florett|1/10/Final_Trophee_Monal_2012_n08.jpg|3132|2081|50|40|12|Marie-Lan Nguyen|CC BY 2.5
sport|Hanteln;Hantel;Kurzhantel;Kurzhanteln|e/e3/TwoDumbbells.JPG|573|684|35|40|8|siehe Dateiseite|CC BY-SA 3.0
sport|Gewichtheben;Langhantel;Hantel;Kniebeuge|6/6c/Man_lifting_a_heavy_barbell.jpg|4432|2955|22|40|10|Binyamin Mellish|CC0
sport|Seilspringen;Springseil;Seilhüpfen;Seil|2/24/Ghanaian_kid_(skipping_rope)_06_(cropped).jpg|2402|3746|50|60|12|Pambelle12|CC BY-SA 4.0
sport|Turnringe;Ringe;Turnen;Ringeturnen|6/6f/Arthur_Zanetti_Rio_2016.jpg|5472|3648|25|70|10|Agência Brasil Fotografias|CC BY 2.0
sport|Pauschenpferd;Seitpferd;Turnen;Pferd|a/af/2019-06-29_1st_FIG_Artistic_Gymnastics_JWCH_Men's_Apparatus_finals_Pommel_horse_(Martin_Rulsch)_080.jpg|1919|1276|50|75|12|Martin Rulsch, Wikimedia Commons|CC BY-SA 4.0
sport|Schwebebalken;Turnen;Balken|e/e5/WK_turnen_in_Rotterdam_Romeense_Daniele_Silivas_in_act,_Bestanddeelnr_934-1091.jpg|3640|2427|55|60|12|Rob Croes / Anefo|CC0
sport|Schnorcheln;Tauchen;Schnorchel|7/70/Reef_snorkeler.jpg|500|375|45|60|8|Masato Ikeda|CC BY 2.0
sport|Taucher;Tauchen;Gerätetauchen|2/29/Underwater_photograph_of_a_recreational_scuba_diver_in_Playa_del_Carmen_2006.jpg|691|691|60|40|8|Soljaguar|CC BY-SA 3.0
sport|Kitesurfen;Kitesurfer;Kiten|1/13/Kitesurfing_near_Prasonisi._Rhodes,_Greece.jpg|3530|2336|25|15|10|Ввласенко|CC BY-SA 3.0
sport|Windsurfen;Windsurfer;Surfen|4/47/Hood_river_windsurfers_20060701_0759.jpeg|2403|1548|62|50|10|EncMstr|CC BY-SA 3.0
sport|Rudern;Ruderboot;Ruderer|0/0b/Harvard_Rowing_Crew_at_Henley_2004_-2.JPG|1737|1158|50|55|10|siehe Dateiseite|gemeinfrei
sport|Klettern;Kletterer;Felsklettern;Bergsteigen|1/19/Crack_climbing_in_Indian_Creek,_Utah.jpg|2000|3008|58|45|12|Crystal|CC BY 2.0
sport|Fallschirm;Fallschirmspringen;Fallschirmspringer|4/45/Parachute_Descent.jpg|768|960|50|20|12|SkydivePhoto|CC0
sport|Springreiten;Reiten;Pferd;Reiter|b/b7/R3DE_StadiumJump.jpg|3153|2101|50|75|12|Ronjamin (Ronald C. Yochum Jr.)|CC BY 2.5
sport|Sumo;Sumoringen;Sumoringer|a/ac/Asashoryu_fight_Jan08.JPG|1046|861|65|45|12|Eckhard Pecher User:Arcimboldo|CC BY 3.0
sport|Curling;Eisstock;Eisstockschießen|4/40/Curling_World_Championship_2015.JPG|4082|2846|60|70|10|Sergei Kazantsev|CC BY-SA 4.0
sport|Bob;Bobfahren;Bobschlitten|2/20/2021-02-05_IBSF_World_Championships_Bobsleigh_and_Skeleton_Altenberg_1DX_0111_by_Stepro.jpg|3354|2236|50|50|10|Steffen Prößdorf|CC BY-SA 4.0
sport|Skispringen;Skispringer;Skisprung|b/b9/FIS_Ski_Weltcup_Titisee-Neustadt_2016_-_Peter_Prevc1.jpg|5032|2643|45|50|12|Taxiarchos228|Lizenz Freie Kunst
sport|Hürdenlauf;Hürden;Hürde|e/ee/Leichtathletik_Gala_Linz_2018_men´s_110m_hurdles_Okafor-6401.jpg|3594|2396|60|75|12|Isiwal|CC BY-SA 4.0
sport|Stabhochsprung|9/9c/Pole_Vault_Sequence_3.jpg|768|1024|52|45|12|siehe Dateiseite|CC BY-SA 3.0
sport|Stoppuhr;Uhr|d/d3/Stoppuhr_digital_noBG.jpg|560|740|50|45|8|siehe Dateiseite|CC BY-SA 3.0
sport|WM-Pokal;Pokal;Weltmeisterpokal;WM-Trophäe;Fußball-WM-Pokal|c/ce/FIFA_World_Cup_Trophy_photo_by_Djuradj_Vujcic.jpg|723|980|50|40|10|Djuradj Vujcic|CC BY 2.0
sport|Basketballkorb;Korb;Basketball|0/03/Lifetime_Elite_Basketball_hoop.jpg|1200|857|40|50|12|Tonniedixon|CC BY-SA 3.0
sport|Boule;Boulekugeln;Petanque;Boccia;Pétanque|4/4b/Boules_set.jpg|1107|1167|60|75|12|Chauki|gemeinfrei
sport|Rollschuhe;Rollschuh|5/5d/Roller-skate.jpg|1000|793|40|60|10|siehe Dateiseite|CC BY-SA 3.0
sport|Boxsack;Sandsack;Boxen|d/dd/USMC-100509-M-2339L-173.jpg|2100|1652|75|65|10|siehe Dateiseite|gemeinfrei
sport|Fahrradhelm;Helm|b/ba/Bicycle_Helmet_0085.jpg|2500|1721|50|40|10|Ashley Pomeroy|CC BY-SA 4.0
sport|Baseball;Ball|e/ea/Baseball-2.jpg|2943|1962|60|50|14|Own work|CC BY-SA 3.0
sport|Speerwurf;Speerwerfen;Speer;Speerwerfer|f/f1/Thomas_Röhler_2011.jpg|2178|2070|50|45|12|TRJavelin|CC BY-SA 3.0
sport|Minigolf;Golf|e/e3/Minigolf.jpg|1432|1900|50|55|12|me|gemeinfrei
sport|Eishockey;Hockey|3/39/Pittsburgh_Penguins,_Washington_Capitals,_Bryan_Rust_(33744033514).jpg|4203|3042|40|60|12|Keith Allison from Hanover, MD, USA|CC BY-SA 2.0
sport|Wasserball|e/e5/WaterPolo.JPG|1556|1166|60|45|12|Massimo Finizio|CC BY-SA 2.0 it
sport|Torwart;Torhüter;Tormann;Fußball;Tor|0/0e/Soccer_Youth_Goal_Keeper.jpg|2500|1666|50|50|12|Torsten Bolten, AFpix.de|CC BY-SA 3.0
sport|Gleitschirm;Paragliding;Gleitschirmfliegen;Gleitschirmflieger|e/ea/Paragliding_1350361.jpg|1920|2560|45|25|10|Nevit Dilmen|CC BY-SA 3.0
sport|Hula-Hoop;Hula-Hoop-Reifen;Hula Hoop;Hulahoop;Reifen|9/98/Girl_twirling_Hula_Hoop,_1958.jpg|640|640|45|40|8|GeorgeLouis|CC BY-SA 3.0
`;
