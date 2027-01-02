// Listen für Rekordjagd. Zeile: Name;andere Schreibweisen|Wert(e)|Merkmale für die Unterkategorien. Leerer Wert = kein verlässlicher Wert, ? = umstritten.
// Tiere: Spitzentempo in km/h und Gewicht großer ausgewachsener Tiere in kg. Länder: Fläche in km², Einwohner (Weltbank, 2025).
const LISTEN={
tiere:`Wanderfalke;Falke|320|1|v d
Steinadler;Adler;Goldadler|240|4.5|v d
Gerfalke|200|1.5|v
Stachelschwanzsegler|170|0.12|v
Baumfalke|160|0.2|v d
Fregattvogel;Prachtfregattvogel|150|1.5|v
Mittelsäger;Säger|129|1.1|v d
Albatros;Graukopfalbatros|127|3.5|v
Wanderalbatros||9|v
Brieftaube;Taube;Haustaube;Stadttaube|120|0.4|v h d
Mauersegler;Segler|110|0.04|v d
Kolibri;Annakolibri|98|0.004|v
Stockente;Ente;Hausente;Wildente;Enten|65|1.1|v h d
Eiderente|65|2|v d
Graugans;Gans;Hausgans;Wildgans|60|3.5|v h d
Kanadagans|60|5|v d
Sporngans|142|6|v a
Höckerschwan;Schwan;Schwäne|60|11|v d
Kranich|55|6|v d
Weißstorch;Storch|55|3.5|v d a
Star|60|0.08|v d
Ringeltaube|60|0.5|v d
Buchfink;Fink|55|0.022|v d
Krähe;Rabenkrähe;Saatkrähe;Krähen|50|0.5|v d
Kolkrabe;Rabe||1.2|v d
Seeadler;Weißkopfseeadler|50|5.5|v d
Mäusebussard;Bussard|45|0.9|v d
Möwe;Silbermöwe|45|1.1|v d
Rauchschwalbe;Schwalbe|40|0.02|v d
Turmfalke||0.2|v d
Habicht||1|v d
Sperber||0.25|v d
Rotmilan;Milan;Gabelweihe||1|v d
Uhu;Eule||2.5|v d
Schleiereule||0.35|v d
Schneeeule||2|v
Waldkauz;Kauz||0.5|v d
Amsel;Schwarzdrossel||0.1|v d
Drossel;Singdrossel||0.07|v d
Haussperling;Spatz;Sperling|45|0.03|v d
Rotkehlchen||0.017|v d
Kohlmeise;Meise||0.018|v d
Blaumeise||0.011|v d
Zaunkönig||0.009|v d
Elster||0.22|v d
Eichelhäher||0.17|v d
Specht;Buntspecht||0.08|v d
Kuckuck||0.11|v d
Eisvogel||0.04|v d
Graureiher;Reiher;Fischreiher||1.5|v d
Kormoran||2.5|v d
Fasan||1.3|v d
Rebhuhn||0.4|v d
Auerhahn;Auerhuhn||4|v d
Großtrappe;Trappe||13|v d
Blässhuhn||0.8|v d
Strauß;Vogelstrauß;Strauss|70|120|v a
Emu|50|45|v o
Kasuar;Helmkasuar|50|55|v o
Nandu|60|25|v
Kiwi||2.5|v
Rennkuckuck;Roadrunner;Wegekuckuck|40|0.35|v
Kaiserpinguin;Pinguin||30|v m
Königspinguin||14|v m
Eselspinguin|36|6|v m
Flamingo;Rosaflamingo||3|v a
Pelikan;Rosapelikan||10|v a
Marabu||7|v a
Andenkondor;Kondor||12|v
Geier;Gänsegeier||8|v a
Mönchsgeier||9|v
Bartgeier;Lämmergeier||6|v d a
Sekretär;Sekretärvogel||4|v a
Papagei;Ara;Gelbbrustara;Hyazinth-Ara;Papageien||1.1|v
Graupapagei||0.45|v a h
Kakadu;Gelbhaubenkakadu||0.8|v o
Wellensittich;Sittich||0.035|v h o
Kanarienvogel||0.02|v h
Nymphensittich||0.09|v h o
Tukan;Riesentukan||0.6|v
Huhn;Hahn;Henne;Haushuhn;Hühner|14|2.5|v h
Truthahn;Pute;Puter;Truthuhn|40|12|v h
Pfau;Blauer Pfau||5|v h
Wachtel||0.1|v d h
Papageientaucher||0.4|v m
Gepard;Cheetah|110|50|s a r
Gabelbock;Gabelantilope;Gabelhornantilope|88|55|s p
Springbock|88|35|s p a
Gnu;Streifengnu|80|250|s p a
Löwe|80|190|s a r
Gazelle;Thomson-Gazelle;Thomsongazelle|80|25|s p a
Impala;Schwarzfersenantilope|75|55|s p a
Antilope;Hirschziegenantilope|80|38|s p
Leierantilope;Topi|75|130|s p a
Kuhantilope|75|150|s p a
Elenantilope|65|700|s p a
Kudu;Großer Kudu||250|s p a
Oryx;Oryxantilope;Spießbock||200|s p a
Pferd;Hauspferd;Gaul;Ross;Araber;Rennpferd;Vollblut|70|550|s p h
Kaltblut;Kaltblutpferd;Shire Horse;Brauereipferd||900|s p h
Pony;Shetlandpony||180|s p h
Esel;Hausesel||200|s p h
Maultier;Muli||400|s p h
Zebra;Steppenzebra|65|300|s p a
Feldhase;Hase;Osterhase|75|4|s p d
Kaninchen;Wildkaninchen;Hauskaninchen;Karnickel;Stallhase|40|2|s p d h
Windhund;Greyhound;Whippet;Galgo|70|30|s h r
Hund;Haushund;Mischling|45|25|s h r
Schäferhund;Deutscher Schäferhund|48|35|s h r
Labrador;Golden Retriever||32|s h r
Dackel;Dachshund;Teckel||9|s h r
Dogge;Deutsche Dogge||75|s h r
Bernhardiner||80|s h r
Mops||8|s h r
Chihuahua||2.5|s h r
Katze;Hauskatze;Kater;Katzen|48|4|s h r
Maine Coon||7|s h r
Wolf;Grauwolf|60|40|s d r
Rotfuchs;Fuchs|50|6|s d r
Polarfuchs;Eisfuchs||5|s r
Kojote;Coyote|65|14|s r
Schakal;Goldschakal||11|s a r d
Dingo||16|s o r
Wildhund;Afrikanischer Wildhund|65|25|s a r
Hyäne;Tüpfelhyäne|60|60|s a r
Tiger;Sibirischer Tiger|60|215|s r
Leopard;Panther;Schwarzer Panther|58|65|s a r
Jaguar|80|95|s r
Puma;Berglöwe;Silberlöwe|72|70|s r
Schneeleopard||45|s r
Luchs;Eurasischer Luchs|70|22|s d r
Ozelot||12|s r
Serval||13|s a r
Karakal;Wüstenluchs||14|s a r
Wildkatze||5|s d r
Känguru;Rotes Riesenkänguru;Riesenkänguru;Känguruh|65|85|s p o
Wallaby||15|s p o
Koala||9|s p o
Wombat|40|30|s p o
Beutelteufel;Tasmanischer Teufel||8|s o
Schnabeltier||1.7|o
Ameisenigel||4|s o
Reh;Rehbock|60|25|s p d
Rothirsch;Hirsch;Hirschkuh;Rotwild|65|180|s p d
Damhirsch;Damwild||80|s p d
Elch|55|480|s p
Rentier;Ren;Karibu|70|150|s p
Gämse;Gams;Gemse||35|s p d
Steinbock;Alpensteinbock||90|s p d
Mufflon;Wildschaf||45|s p d
Wisent;Europäischer Bison||800|s p d
Bison;Amerikanischer Bison|55|850|s p
Büffel;Kaffernbüffel;Afrikanischer Büffel|55|700|s p a
Wasserbüffel||900|s p h
Auerochse||900|s p
Yak||700|s p h
Moschusochse||350|s p
Kuh;Hausrind;Rind;Milchkuh;Kühe;Rinder|30|700|s p h
Bulle;Stier;Ochse;Zuchtbulle||1100|s p h
Schwein;Hausschwein;Sau;Eber|17|250|s h
Wildschwein;Keiler|45|80|s d
Warzenschwein|50|80|s a
Schaf;Hausschaf;Schafbock;Widder;Lamm||80|s p h
Ziege;Hausziege;Ziegenbock;Geiß||65|s p h
Lama||130|s p h
Alpaka||65|s p h
Kamel;Dromedar|65|500|s p a h
Trampeltier;Zweihöckriges Kamel||650|s p h
Giraffe|55|1200|s p a
Okapi||250|s p a
Elefant;Afrikanischer Elefant|25|6000|s p a
Asiatischer Elefant;Indischer Elefant|25|4000|s p
Nashorn;Breitmaulnashorn;Rhinozeros;Nashörner;Rhino|50|2300|s p a
Spitzmaulnashorn|55|1100|s p a
Panzernashorn;Indisches Nashorn|55|2100|s p
Nilpferd;Flusspferd;Hippo|30|1500|s p a
Zwergflusspferd||250|s p a
Tapir||250|s p
Braunbär;Bär;Grizzly;Grizzlybär|50|300|s r
Kodiakbär||500|s r
Eisbär;Polarbär|40|450|s r
Schwarzbär|50|130|s r
Panda;Pandabär;Großer Panda|32|100|s p r
Roter Panda||5|s r
Waschbär|24|7|s d r
Dachs|30|12|s d r
Steinmarder;Marder;Baummarder||1.5|s d r
Iltis;Frettchen||1|s d h r
Hermelin;Wiesel||0.25|s d r
Vielfraß||18|s r
Honigdachs||12|s a r
Stinktier;Skunk||3|s r
Otter;Fischotter;Eurasischer Otter|12|9|s d r
Seeotter||30|m r
Erdmännchen|32|0.75|s a r
Mungo||3|s r
Igel|7|1|s d
Maulwurf|4|0.09|s d
Spitzmaus||0.01|s d
Fledermaus;Abendsegler;Großer Abendsegler;Fledermäuse|50|0.03|d
Flughund||1|
Eichhörnchen;Eichkatzl;Eichkätzchen|20|0.3|s d n
Ratte;Hausratte;Wanderratte||0.3|s d n h
Maus;Hausmaus;Feldmaus;Mäuse|13|0.02|s d n h
Hamster;Goldhamster||0.12|s n h
Feldhamster||0.4|s d n
Meerschweinchen;Meersau;Meerschwein||1|s n h p
Chinchilla||0.6|s n h
Rennmaus||0.08|s n h
Degu||0.25|s n h
Biber;Europäischer Biber||22|s d n
Nutria;Biberratte||7|s d n
Bisam;Bisamratte||1.2|s d n
Murmeltier||5|s d n
Siebenschläfer||0.12|s d n
Haselmaus||0.025|s d n
Präriehund||1|s n
Wasserschwein;Capybara|35|50|s n p
Stachelschwein||15|s n a
Streifenhörnchen;Chipmunk||0.1|s n
Agouti;Aguti||4|s n
Faultier|0.25|5|s
Gürteltier||5|s
Riesengürteltier||35|s
Ameisenbär;Großer Ameisenbär|50|35|s
Erdferkel||55|s a
Schuppentier;Pangolin||20|s a
Gorilla|40|160|s p a
Schimpanse|40|45|s a
Orang-Utan;Orang Utan||80|s
Bonobo||40|s a
Pavian|45|25|s a
Mandrill||25|s a
Rhesusaffe;Makake;Affe;Affen||8|s
Gibbon||6|s
Totenkopfaffe;Totenkopfäffchen||0.9|s
Lemur;Katta||2.5|s a
Mensch;Usain Bolt|44|80|s
Schwarzer Marlin;Marlin|?129|250|m
Fächerfisch;Segelfisch|?110|50|m
Schwertfisch|?97|300|m
Thunfisch;Gelbflossenthun|?75|60|m
Roter Thun;Blauflossenthunfisch;Roter Thunfisch|?70|300|m
Mako;Makohai;Kurzflossen-Mako|?70|130|m
Weißer Hai;Hai;Großer Weißer Hai;Haifisch;Haie|40|1100|m
Tigerhai||500|m
Hammerhai||350|m
Blauhai||100|m
Walhai|5|15000|m
Riesenhai|5|4000|m
Orca;Schwertwal;Killerwal|55|5500|m
Seiwal|50|20000|m
Finnwal|45|60000|m
Blauwal;Wal|45|150000|m
Buckelwal|27|30000|m
Pottwal|35|45000|m
Grauwal||30000|m
Grönlandwal|20|80000|m
Glattwal;Südkaper;Nordkaper|9|50000|m
Zwergwal;Minkwal|30|8000|m
Pilotwal;Grindwal|40|2000|m
Beluga;Weißwal||1300|m
Narwal||1400|m
Schweinswal|22|60|m d
Delfin;Delphin;Großer Tümmler;Tümmler;Delphine|35|250|m
Seelöwe;Kalifornischer Seelöwe|40|300|m r
Seehund;Robbe|35|100|m d r
Kegelrobbe||250|m d r
Seeelefant;See-Elefant||3000|m r
Seeleopard||350|m r
Walross|35|1200|m r
Seekuh;Manati;Dugong|25|500|m p
Kalmar;Tintenfisch|36|0.5|m
Riesenkalmar||250|m
Krake;Oktopus;Octopus|40|5|m
Fliegender Fisch|60|0.3|m
Barrakuda|43|10|m
Manta;Mantarochen;Teufelsrochen|24|1500|m
Rochen;Stachelrochen||30|m
Mondfisch||1000|m
Lederschildkröte|35|500|m k
Meeresschildkröte;Grüne Meeresschildkröte;Suppenschildkröte|35|150|m k
Seepferdchen;Seepferd|0.015|0.01|m
Kabeljau;Dorsch||10|m d
Heilbutt||100|m
Hering||0.2|m d
Makrele||0.6|m d
Lachs;Atlantischer Lachs||6|m d
Zackenbarsch||200|m
Steinbutt||5|m d
Sardine||0.05|m
Clownfisch;Nemo||0.05|m
Kugelfisch||2|m
Muräne||15|m
Hummer||1|m
Krabbe;Strandkrabbe||0.05|m d
Garnele;Nordseegarnele;Shrimp||0.005|m d
Japanische Riesenkrabbe;Riesenkrabbe||16|m
Aal;Europäischer Aal||1.5|d m
Hecht||6|d
Wels;Waller||50|d
Karpfen;Koi||6|d h
Forelle;Bachforelle||1|d
Zander||4|d
Flussbarsch;Barsch||0.5|d
Goldfisch||0.2|h
Stör||80|m
Krokodil;Leistenkrokodil;Salzwasserkrokodil|30|500|k o
Nilkrokodil|30|400|k a
Alligator;Mississippi-Alligator|30|350|k
Gavial||160|k
Kaiman||40|k
Komodowaran;Waran|20|70|k
Nilwaran||10|k a
Leguan;Grüner Leguan|35|4|k
Schwarzleguan|35|1|k
Schwarze Mamba;Mamba|20|1.6|k a
Kobra;Königskobra|19|6|k
Klapperschlange|5|4|k
Anakonda;Große Anakonda||80|k
Python;Netzpython;Schlange||75|k
Boa;Boa constrictor||20|k
Kreuzotter||0.15|k d
Ringelnatter||0.2|k d
Blindschleiche||0.03|k d
Eidechse;Zauneidechse||0.012|k d
Gecko;Tokeh||0.2|k
Chamäleon||0.15|k a
Bartagame||0.4|k h o
Riesenschildkröte;Galapagos-Riesenschildkröte;Galapagosschildkröte|0.3|250|k
Schildkröte;Landschildkröte;Griechische Landschildkröte|0.3|2.5|k h
Schnappschildkröte||12|k
Frosch;Grasfrosch;Teichfrosch||0.05|k d
Kröte;Erdkröte||0.08|k d
Goliathfrosch||3.3|k a
Feuersalamander;Salamander||0.03|k d
Axolotl||0.2|k h
Riesensalamander;Japanischer Riesensalamander||25|k
Libelle|50|0.001|i d
Honigbiene;Biene|29|0.0001|i d h
Hornisse|22|0.0005|i d
Stubenfliege;Fliege|8|0.00001|i d
Mücke;Stechmücke;Schnake|2|0.000002|i d
Ameise|0.3|0.000005|i d
Kakerlake;Schabe;Küchenschabe|5|0.0001|i d
Monarchfalter;Schmetterling;Falter|20|0.0005|i
Sandlaufkäfer;Tigerkäfer;Laufkäfer|9|0.0001|i d
Hausspinne;Spinne;Winkelspinne|1.9|0.0005|i d
Vogelspinne||0.1|i h
Skorpion;Kaiserskorpion||0.03|i a
Weinbergschnecke;Schnecke|0.003|0.03|d
Regenwurm;Wurm||0.005|d
Seestern||0.3|m d
Seeigel||0.2|m
Muschel;Miesmuschel||0.03|m d
Auster||0.1|m
Qualle;Ohrenqualle||0.5|m d
Papageifisch||10|m
Scholle;Flunder;Plattfisch||2|m d
Piranha||1|
Arapaima||100|
Perlhuhn||1.5|v a h
Wiedehopf||0.07|v d
Nachtigall||0.02|v d
Lerche;Feldlerche||0.035|v d
Kiebitz||0.2|v d`,
laender:`Afghanistan|652230|43800000|s k
Ägypten|1002450|118400000|a w
Albanien|28748|2300000|e
Algerien|2381741|47400000|a w
Andorra|468|83000|e k
Angola|1246700|39000000|a
Antigua und Barbuda;Antigua|442|94000|n i
Äquatorialguinea|28051|1900000|a
Argentinien|2780400|45900000|l
Armenien|29743|3100000|s k
Aserbaidschan|86600|10200000|e s k
Äthiopien|1104300|135500000|a k
Australien|7692024|27600000|o
Bahamas|13943|403000|n i
Bahrain|765|1600000|s w i
Bangladesch|147570|175700000|s
Barbados|430|283000|n i
Belarus;Weißrussland|207600|9100000|e k
Belgien|30528|11900000|e u
Belize|22966|423000|n
Benin|112622|14800000|a
Bhutan|38394|797000|s k
Bolivien|1098581|12600000|l k
Bosnien und Herzegowina;Bosnien;Bosnien-Herzegowina|51209|3100000|e
Botswana|582000|2600000|a k
Brasilien|8515767|212800000|l
Brunei|5765|466000|s i
Bulgarien|110879|6400000|e u
Burkina Faso|272967|24100000|a k
Burundi|27834|14400000|a k
Chile|756102|19900000|l
China;Volksrepublik China|9706961|1406600000|s
Costa Rica|51100|5200000|n
Dänemark|42951|6000000|e u
Demokratische Republik Kongo;DR Kongo;Kongo;Kongo-Kinshasa;Zaire|2344858|112800000|a
Deutschland|357114|83500000|e u
Dominica|751|66000|n i
Dominikanische Republik;Dom Rep|48671|11500000|n i
Dschibuti|23200|1200000|a w
Ecuador|276841|18300000|l
El Salvador|21041|6400000|n
Elfenbeinküste;Cote d'Ivoire|322463|32700000|a
Eritrea|117600|3600000|a
Estland|45227|1400000|e u
Eswatini;Swasiland|17364|1300000|a k
Fidschi|18272|933000|o i
Finnland|338424|5600000|e u
Frankreich|543940|69000000|e u
Gabun|267668|2600000|a
Gambia|10689|2800000|a
Georgien|69700|3900000|e s
Ghana|238533|35100000|a
Grenada|344|117000|n i
Griechenland|131990|10400000|e u
Großbritannien;Vereinigtes Königreich;England;UK|242900|69500000|e i
Guatemala|108889|18700000|n
Guinea-Bissau|36125|2200000|a
Guinea|245857|15100000|a
Guyana|214969|836000|l
Haiti|27750|11900000|n i
Honduras|112492|11000000|n
Indien|3287590|1463900000|s
Indonesien|1904569|285700000|s i
Irak|438317|47000000|s w
Iran;Persien|1648195|92400000|s
Irland|70273|5500000|e u i
Island|103000|392000|e i
Israel|22072|10100000|s
Italien|301336|58900000|e u
Jamaika|10991|2800000|n i
Japan|377930|123400000|s i
Jemen|527968|41800000|s w
Jordanien|89342|11500000|s w
Kambodscha|181035|17800000|s
Kamerun|475442|29900000|a
Kanada|9984670|41700000|n
Kap Verde;Cabo Verde|4033|527000|a i
Kasachstan|2724900|20800000|e s k
Katar|11586|2900000|s w
Kenia|580367|57500000|a
Kirgisistan;Kirgistan|199951|7300000|s k
Kiribati|811|136000|o i
Kolumbien|1141748|53400000|l
Komoren|1862|883000|a w i
Kosovo|10908|1600000|e k
Kroatien|56594|3900000|e u
Kuba|109884|10900000|n i
Kuwait|17818|4900000|s w
Laos|236800|7900000|s k
Lesotho|30355|2400000|a k
Lettland|64559|1900000|e u
Libanon|10452|5800000|s w
Liberia|111369|5700000|a
Libyen|1759540|7500000|a w
Liechtenstein|160|41000|e k
Litauen|65300|2900000|e u
Luxemburg|2586|686000|e u k
Madagaskar|587041|32700000|a i
Malawi|118484|22200000|a k
Malaysia|330803|36000000|s
Malediven|300|530000|s i
Mali|1240192|25200000|a k
Malta|316|581000|e u i
Marokko|446550|38400000|a w
Marshallinseln|181|36000|o i
Mauretanien|1030700|5300000|a w
Mauritius|2040|1200000|a i
Mexiko|1964375|131900000|n
Mikronesien|702|114000|o i
Moldau;Moldawien;Republik Moldau|33846|2400000|e k
Monaco|2.02|38000|e
Mongolei|1564110|3600000|s k
Montenegro|13812|623000|e
Mosambik|801590|35600000|a
Myanmar;Birma;Burma|676578|54900000|s
Namibia|825615|3100000|a
Nauru|21|12000|o i
Nepal|147181|29600000|s k
Neuseeland|270467|5300000|o i
Nicaragua|130373|7000000|n
Niederlande;Holland|41850|18100000|e u
Niger|1267000|27900000|a k
Nigeria|923768|237500000|a
Nordkorea|120538|26600000|s
Nordmazedonien;Mazedonien|25713|1800000|e k
Norwegen|385207|5600000|e
Oman|309500|5500000|s w
Österreich|83871|9200000|e u k
Osttimor;Timor-Leste|14874|1400000|s i
Pakistan|881912|255200000|s
Palästina|6020|5400000|s w
Palau|459|18000|o i
Panama|75417|4600000|n
Papua-Neuguinea;Papua Neuguinea|462840|10800000|o i
Paraguay|406752|7000000|l k
Peru|1285216|34600000|l
Philippinen|342353|116800000|s i
Polen|312679|36400000|e u
Portugal|92090|11400000|e u
Republik Kongo;Kongo-Brazzaville|342000|6500000|a
Ruanda|26338|14600000|a k
Rumänien|238391|19000000|e u
Russland|17098242|143500000|e s
Salomonen|28896|839000|o i
Sambia|752612|21900000|a k
Samoa|2842|219000|o i
San Marino|61|34000|e k
São Tomé und Príncipe;Sao Tome|964|240000|a i
Saudi-Arabien;Saudi Arabien|2149690|37000000|s w
Schweden|450295|10600000|e u
Schweiz|41284|9100000|e k
Senegal|196722|18900000|a
Serbien|77474|6500000|e k
Seychellen|452|123000|a i
Sierra Leone|71740|8800000|a
Simbabwe;Zimbabwe|390757|17000000|a k
Singapur|710|6100000|s i
Slowakei|49037|5400000|e u k
Slowenien|20273|2100000|e u
Somalia|637657|19700000|a w
Spanien|505992|49400000|e u
Sri Lanka;Ceylon|65610|21800000|s i
St. Kitts und Nevis;St Kitts|261|47000|n i
St. Lucia|616|180000|n i
St. Vincent und die Grenadinen;St Vincent|389|100000|n i
Südafrika|1221037|64700000|a
Sudan|1861484|51700000|a w
Südkorea;Korea|100210|51700000|s
Südsudan|619745|12200000|a k
Suriname|163820|640000|l
Syrien|185180|25700000|s w
Tadschikistan|143100|10800000|s k
Taiwan|36193|23300000|s i
Tansania|945087|70500000|a
Thailand|513120|71600000|s
Togo|56785|8600000|a
Tonga|747|104000|o i
Trinidad und Tobago;Trinidad|5130|1400000|n i
Tschad|1284000|21000000|a k
Tschechien;Tschechische Republik|78865|10900000|e u k
Tunesien|163610|12300000|a w
Türkei|783562|85900000|e s
Turkmenistan|488100|7600000|s k
Tuvalu|26|9000|o i
Uganda|241550|51400000|a k
Ukraine|603500|39000000|e
Ungarn|93028|9500000|e u k
Uruguay|181034|3400000|l
Usbekistan|447400|37100000|s k
Vanuatu|12189|335000|o i
Vatikanstadt;Vatikan|0.49|1000|e k
Venezuela|916445|28500000|l
Vereinigte Arabische Emirate;VAE;Emirate;Dubai|83600|11500000|s w
Vereinigte Staaten;USA;Amerika;US;Vereinigte Staaten von Amerika|9833517|341800000|n
Vietnam|331212|101600000|s
Zentralafrikanische Republik;Zentralafrika|622984|5500000|a k
Zypern|9251|1400000|e s u i`,
berge:`Mount Everest;Everest;Chomolungma|8849|s
K2;Chogori|8611|s
Kangchendzönga;Kangchenjunga;Kangchendzonga|8586|s
Lhotse|8516|s
Makalu|8485|s
Cho Oyu|8188|s
Dhaulagiri|8167|s
Manaslu|8163|s
Nanga Parbat|8125|s
Annapurna|8091|s
Hidden Peak;Gasherbrum I;Gasherbrum|8080|s
Broad Peak|8051|s
Shishapangma;Shisha Pangma|8027|s
Nanda Devi|7816|s
Pik Lenin|7134|s
Kailash;Kailasch|6638|s
Ama Dablam|6812|s
Ararat|5137|s v
Damavand;Demawend|5610|s v
Fuji;Fujisan;Fudschijama;Mount Fuji;Fudschi|3776|s v
Kinabalu;Mount Kinabalu|4095|s
Rinjani|3726|s v
Semeru|3676|s v
Merapi|2910|s v
Agung;Gunung Agung|3031|s v
Batur|1717|s v
Krakatau;Krakatoa|813|s v
Pinatubo|1486|s v
Mayon|2463|s v
Adam's Peak;Adams Peak|2243|s
Aconcagua|6961|m
Ojos del Salado|6893|m v
Huascaran|6768|m
Chimborazo|6263|m v
Cotopaxi|5897|m v
Illimani|6438|m
Alpamayo|5947|m
Fitz Roy;Cerro Fitz Roy|3405|m
Cerro Torre|3128|m
Denali;Mount McKinley;McKinley|6190|m
Mount Logan|5959|m
Popocatepetl|5452|m v
Pico de Orizaba;Citlaltepetl|5636|m v
Mount Whitney|4421|m
Mount Rainier;Rainier|4392|m v
Mount Shasta|4322|m v
Pikes Peak|4302|m
Mauna Kea|4207|v
Mauna Loa|4169|v
Kilauea|1247|v
Mount St. Helens;Mount Saint Helens;St Helens|2549|m v
Half Dome|2694|m
El Capitan|2308|m
Mount Hood|3429|m v
Mount Rushmore|1745|m
Zuckerhut;Pao de Acucar|396|m
Corcovado|710|m
Roraima;Mount Roraima;Roraima-Tepui|2810|m
Machu Picchu|3082|m
Kilimandscharo;Kilimanjaro;Kibo|5895|a v
Mount Kenya;Mount Kenia;Kenia;Mount Kenya Batian|5199|a v
Ruwenzori;Margherita Peak;Mount Stanley|5109|a
Ras Daschän;Ras Dashen;Ras Daschan|4550|a
Mount Meru;Meru|4562|a v
Toubkal;Dschebel Toubkal;Jbel Toubkal|4167|a
Kamerunberg;Mount Cameroon|4040|a v
Teide;Pico del Teide|3715|e v a
Nyiragongo|3470|a v
Karisimbi|4507|a v
Mount Elgon|4321|a v
Mosesberg;Berg Sinai;Sinai;Sinaiberg|2285|a
Katharinenberg|2637|a
Tafelberg;Table Mountain|1086|a
Ol Doinyo Lengai|2962|a v
Piton des Neiges|3069|a v
Piton de la Fournaise|2632|a v
Brandberg|2573|a
Thabana Ntlenyana|3482|a
Elbrus|5642|e v
Kasbek|5054|e v
Mont Blanc;Montblanc|4806|e l f i
Dufourspitze;Monte Rosa|4634|e l c i
Nordend|4609|e l c i
Dom|4545|e l c
Liskamm;Lyskamm|4527|e l c i
Weisshorn|4505|e l c
Matterhorn;Monte Cervino|4478|e l c i
Dent Blanche|4357|e l c
Grand Combin|4309|e l c
Finsteraarhorn|4274|e l c
Jungfrau|4158|e l c
Mönch|4110|e l c
Eiger|3967|e l c
Piz Bernina;Bernina|4048|e l c
Gran Paradiso|4061|e l i
Barre des Ecrins|4102|e l f
Aiguille du Midi|3842|e l f
Titlis|3238|e l c
Schilthorn|2970|e l c
Pilatus|2128|e l c
Rigi|1797|e l c
Säntis|2502|e l c
Ortler|3905|e l i
Marmolata;Marmolada|3343|e l i
Langkofel|3181|e l i
Tofana|3244|e l i
Drei Zinnen;Große Zinne;Tre Cime|2999|e l i
Großglockner;Glockner|3798|e l o
Wildspitze|3770|e l o
Großvenediger;Venediger|3657|e l o
Zuckerhütl|3507|e l o
Hoher Dachstein;Dachstein|2995|e l o
Kitzsteinhorn|3203|e l o
Hochkönig|2941|e l o
Piz Buin|3312|e l o c
Patscherkofel|2246|e l o
Nordkette;Hafelekar;Hafelekarspitze|2334|e l o
Wilder Kaiser;Ellmauer Halt|2344|e l o
Hahnenkamm;Streif|1712|e l o
Schneeberg (Österreich);Schneeberg|2076|e l o
Untersberg|1973|e l o d b
Traunstein|1691|e l o
Gaisberg|1287|e l o
Pfänder|1064|e l o
Schafberg|1783|e l o
Zugspitze|2962|e l o d b
Hochwanner|2744|e l o d b
Watzmann;Watzmann Mittelspitze|2713|e l d b
Alpspitze|2628|e l d b
Mädelegabel|2645|e l o d b
Hochfrottspitze|2649|e l o d b
Hochkalter|2607|e l d b
Karwendelspitze;Westliche Karwendelspitze|2385|e l o d b
Großer Krottenkopf|2656|e l o
Hoher Göll|2522|e l o d b
Nebelhorn|2224|e l d b
Höfats|2259|e l d b
Hochvogel|2592|e l o d b
Kehlstein;Kehlsteinhaus|1881|e l d b
Jenner|1874|e l d b
Säuling|2047|e l o d b
Tegelberg|1881|e l d b
Wendelstein|1838|e l d b
Rotwand|1884|e l d b
Herzogstand|1731|e l d b
Heimgarten|1790|e l d b
Benediktenwand|1800|e l d b
Kampenwand|1669|e l d b
Hochfelln|1674|e l d b
Hochries|1569|e l d b
Brauneck|1555|e l d b
Wallberg|1722|e l d b
Brecherspitz|1683|e l d b
Grünten|1738|e l d b
Hochgrat|1834|e l d b
Blomberg|1248|e l d b
Laber|1686|e l d b
Kofel|1342|e l d b
Großer Arber;Arber|1456|e d b g
Kleiner Arber|1384|e d b g
Großer Rachel;Rachel|1453|e d b g
Lusen|1373|e d b g
Dreisessel;Dreisesselberg|1333|e d b g o
Großer Osser;Osser|1293|e d b g
Kaitersberg|1133|e d b g
Hoher Bogen|1079|e d b g
Großer Falkenstein;Falkenstein|1315|e d b g
Geißkopf|1097|e d b g
Brotjacklriegel|1011|e d b g
Pröller|1048|e d b g
Einödriegel|1121|e d b g
Ochsenkopf|1024|e d b g
Schneeberg (Fichtelgebirge);Schneeberg|1051|e d b g
Kreuzberg;Kreuzberg Rhön|928|e d b g
Hesselberg|689|e d b g
Plöckenstein|1378|e g o d b
Feldberg;Feldberg Schwarzwald|1493|e d g
Großer Feldberg;Feldberg Taunus;Feldberg|879|e d g
Belchen|1414|e d g
Schauinsland|1284|e d g
Herzogenhorn|1415|e d g
Kandel|1241|e d g
Hornisgrinde|1163|e d g
Blauen|1165|e d g
Brocken;Blocksberg|1141|e d g
Wurmberg|971|e d g
Fichtelberg|1215|e d g
Auersberg|1019|e d g
Großer Beerberg|983|e d g
Schneekopf|978|e d g
Großer Inselsberg;Inselsberg|917|e d g
Wasserkuppe|950|e d g
Kahler Asten|842|e d g
Langenberg;Hegekopf|843|e d g
Ettelsberg|838|e d g
Hoherodskopf|764|e d g
Lemberg|1015|e d g
Hohe Acht|747|e d g v
Erbeskopf|816|e d g
Drachenfels|321|e d g
Melibokus|517|e d g
Hoher Meißner;Meißner|754|e d g
Königstuhl|567|e d g
Merkur|668|e d g
Großer Ölberg;Ölberg|460|e d g v
Bungsberg|168|e d
Teufelsberg|120|e d
Kickelhahn|861|e d g
Lilienstein|415|e d g
Ätna;Etna|3400|e v i
Vesuv;Vesuvio|1281|e v i
Stromboli|924|e v i
Gran Sasso;Corno Grande|2912|e i
Olymp;Mytikas|2918|e
Mulhacen|3479|e
Aneto;Pico de Aneto|3404|e
Gerlsdorfer Spitze;Gerlach|2655|e
Musala|2925|e
Triglav|2864|e l
Ben Nevis|1345|e
Snowdon;Yr Wyddfa|1085|e
Galdhøpiggen;Galdhopiggen|2469|e
Kebnekaise|2097|e
Preikestolen|604|e
Mont Ventoux|1910|e l f
Puy de Dome|1465|e f v
Grand Ballon|1424|e f
Schneekoppe|1603|e
Hoverla;Howerla|2061|e
Hvannadalshnukur|2110|e v
Hekla|1491|e v
Eyjafjallajökull;Eyjafjallajokull|1651|e v
Felsen von Gibraltar;Gibraltar|426|e
Monte Cinto|2706|e f
Montserrat|1236|e
Mount Kosciuszko;Kosciuszko|2228|
Uluru;Ayers Rock|863|
Mount Cook;Aoraki|3724|
Ruapehu;Mount Ruapehu|2797|v
Ngauruhoe;Schicksalsberg|2291|v
Mount Taranaki;Taranaki|2518|v
Mount Erebus|3794|v
Mount Vinson;Vinson|4892|
Puncak Jaya;Carstensz-Pyramide;Carstensz|4884|`,
fluss:`Nil;Weißer Nil|6650|a
Kongo|4700|a
Niger|4180|a
Sambesi;Zambezi|2570|a
Oranje|2160|a
Limpopo|1750|a
Senegal|1086|a
Okavango;Cubango|1700|a
Blauer Nil|1450|a
Volta|1500|a
Kasai|2150|a
Ubangi|2270|a
Gambia|1130|a
Amazonas|6400|m
Mississippi|3770|m
Missouri|3770|m
Rio Grande;Rio Bravo|3030|m
Colorado;Colorado River|2330|m
Yukon|3120|m
Mackenzie;Mackenzie River|1900|m
Sankt-Lorenz-Strom;St. Lorenz Strom;Sankt Lorenz|1200|m
Hudson;Hudson River|507|m
Ohio;Ohio River|1580|m
Arkansas River;Arkansas|2350|m
Columbia River;Columbia|1950|m
Snake River|1735|m
Potomac|652|m
Themse;Thames|346|e n
Orinoco;Orinoko|2140|m
Parana|4000|m
Paraguay|2550|m
Uruguay|1790|m
Rio Negro|2250|m
Madeira|3250|m
Tocantins|2450|m
Sao Francisco;Rio Sao Francisco|2830|m
Magdalena;Rio Magdalena|1540|m
Purus|3200|m
Jangtse;Jangtsekiang;Yangtze|6300|s
Gelber Fluss;Huang He;Hoangho|5460|s
Mekong|4350|s
Lena|4290|s
Jenissei;Jenissej|3490|s
Ob|3650|s
Irtysch|4250|s
Amur|2820|s
Indus|3180|s
Ganges|2600|s
Brahmaputra|2900|s
Euphrat|2800|s
Tigris|1900|s
Irrawaddy;Ayeyarwady|2170|s
Saluen;Salween|2800|s
Perlfluss|2200|s
Roter Fluss|1150|s
Amudarja;Amu Darja|1415|s
Syrdarja;Syr Darja|2210|s
Jordan|251|s
Chao Phraya|372|s
Kwai;River Kwai|380|s
Ural|2428|s e
Wolga|3530|e
Donau;Danube|2850|e d b o
Dnepr;Dnipro;Dnjepr|2200|e
Don|1870|e
Dnister;Dnestr;Dnjestr|1352|e
Petschora|1809|e
Kama|1805|e
Oka|1500|e
Rhein;Rhine|1230|e d n o
Elbe|1090|e d n
Weichsel|1047|e n
Tajo;Tejo|1007|e
Loire|1010|e
Maas|874|e r n
Ebro|930|e
Duero;Douro|897|e
Guadiana|818|e
Guadalquivir|657|e
Oder|870|e d n
Memel|937|e n
Düna;Daugava|1020|e n
Warthe|808|e
Rhone;Rhône|812|e
Seine|777|e
Garonne|647|e
Marne|514|e
Saone;Saône|480|e
Po|652|e
Etsch;Adige|415|e
Tiber|405|e
Arno|241|e
Piave|220|e
Mosel|544|e d r
Main|527|e d r b
Neckar|362|e d r
Lahn|246|e d r
Ruhr|219|e d r
Lippe|220|e d r
Sieg|155|e d r
Nahe|125|e d r
Wupper|117|e d r
Ahr|85|e d r
Kinzig|93|e d r
Murg|80|e d r
Aare|288|e r
Reuss|164|e
Limmat|36|e
Ill|217|e r
Weser|451|e d n
Werra|300|e d
Fulda|220|e d
Aller|215|e d
Leine|281|e d
Ems|371|e d n
Eider|188|e d n
Trave|124|e d n
Warnow|155|e d n
Peene|136|e d n
Havel|334|e d
Spree|400|e d
Saale;Thüringer Saale;Sächsische Saale|413|e d b
Fränkische Saale;Saale|142|e d b
Mulde|290|e d
Unstrut|192|e d
Weiße Elster|257|e d
Schwarze Elster|179|e d
Neiße;Lausitzer Neiße|254|e d
Ilm|128|e d
Bode|169|e d
Alster|56|e d
Isar|295|e d b u o
Inn|517|e d b u o
Lech|256|e d b u o
Altmühl|227|e d b u
Naab|165|e d b u
Regen|177|e d b u
Iller|147|e d b u
Wörnitz|132|e d b u
Ilz|65|e d b u
Vils|110|e d b u
Große Laber;Laber|87|e d b u
Paar|134|e d b u
Schmutter|76|e d b u
Brenz|56|e d b u
Günz|55|e d b u
Mindel|78|e d b u
Abens|76|e d b u
Ammer;Amper|185|e d b
Loisach|113|e d b o
Würm|40|e d b
Mangfall|58|e d b
Rott|111|e d b
Alz|63|e d b
Tiroler Ache;Tiroler Achen;Großache|79|e d b o
Saalach|103|e d b o
Salzach|225|e d b o
Pegnitz|113|e d b
Regnitz|64|e d b
Rednitz|46|e d b
Tauber|132|e d b
Aisch|83|e d b
Itz|80|e d b
Wertach|151|e d b
Pfreimd|76|e d b
Schwarzach|100|e d b
Riß|50|e d u
Enns|254|e u o
Mur|464|e o
Drau;Drava|749|e u o
Traun|153|e u o
Save;Sava|940|e u
Theiß;Tisza|966|e u
March;Morava|352|e u o
Raab|250|e u o
Thaya|235|e o
Leitha|180|e u o
Ybbs|138|e u o
Kamp|153|e u o
Gail|122|e o
Wien;Wienfluss|34|e u o
Pruth;Prut|953|e u
Sereth;Siret|647|e u
Olt;Alt|615|e u
Waag;Vah|403|e u
Große Morava;Morava|185|e u
Moldau;Vltava|430|e
Eger|305|e d b
Severn|354|e
Shannon|360|e
Trent|297|e n
Glomma|621|e n
Tornealv;Torne älv|570|e n
Murray;Murray River|2508|
Darling;Darling River|1470|
Waikato|425|
Newa;Neva|74|e n
Jagst|189|e d
Kocher|169|e d
Hunte|189|e d
Elde|208|e d
Saar|235|e d
Eder|176|e d
Isen|81|e d b
Vechte|182|e d`,
bau:`Burj Khalifa;Burj Chalifa|828|s h w
Merdeka 118;Merdeka Tower|679|s h
Shanghai Tower|632|s h
Ping An Finance Center|599|s h
Lotte World Tower|555|s h
Shanghai World Financial Center|492|s h
International Commerce Centre|484|s h
Landmark 81|461|s h
Taipei 101|508|s h
Petronas Towers;Petronas Tower;Petronas Türme|452|s h
Zifeng Tower|450|s h
Jin Mao Tower|421|s h
CITIC Tower;China Zun|528|s h
Bank of China Tower|367|s h
Abraj Al Bait;Mecca Royal Clock Tower;Abraj Al-Bait;Uhrturm von Mekka|601|s h w
Burj Al Arab|321|s h w
Princess Tower|414|s h w
23 Marina|393|s h w
Almas Tower|360|s h w
Marina Bay Sands|200|s h
Cayan Tower|306|s h w
Al Hamra Tower|413|s h w
Kingdom Centre;Kingdom Tower Riad|302|s h w
Museum der Zukunft;Museum of the Future|77|s w
Dubai Frame|150|s w
Ain Dubai|250|s w
Hassan-II.-Moschee;Hassan II Moschee|210|w k
Scheich-Zayid-Moschee;Sheikh Zayed Moschee|107|s w k
Kairo-Turm;Cairo Tower|187|w t
Iconic Tower|394|w h
Cheops-Pyramide;Pyramide;Cheopspyramide;Pyramiden von Gizeh;Große Pyramide|139|w a
Chephren-Pyramide|136|w a
Sphinx;Große Sphinx von Gizeh|20|w a
Tokyo Skytree;Skytree|634|s t
Canton Tower|600|s t
Oriental Pearl Tower|468|s t
Tokyo Tower|333|s t
Kuala Lumpur Tower;Menara KL|421|s t
Milad Tower|435|s t
Namsan Tower;N Seoul Tower|236|s t
Taj Mahal|73|s a
Blaue Moschee;Sultan-Ahmed-Moschee|64|e a k
Hagia Sophia|56|e a k
Felsendom|35|s a k
Angkor Wat|65|s a k
Potala-Palast;Potala|117|s a
Shwedagon-Pagode|112|s a k
Burg Himeji;Himeji|46|s a
CN Tower|553|m t
One World Trade Center;World Trade Center;Freedom Tower|541|m u h
Central Park Tower|472|m u h
Willis Tower;Sears Tower|442|m u h
111 West 57th Street;Steinway Tower|435|m u h
One Vanderbilt|427|m u h
432 Park Avenue|426|m u h
Trump Tower Chicago;Trump International Hotel|423|m u h
Trump Tower|202|m u h
Empire State Building|443|m u h
Chrysler Building|319|m u h
Bank of America Tower|366|m u h
30 Hudson Yards;Hudson Yards|387|m u h
Rockefeller Center;30 Rockefeller Plaza|259|m u h
Woolworth Building|241|m u h
Flatiron Building;Flatiron|87|m u h
John Hancock Center|457|m u h
Transamerica Pyramid|260|m u h
Salesforce Tower|326|m u h
Strat;Stratosphere Tower;Stratosphere|350|m u t
Space Needle|184|m u t
Gateway Arch|192|m u
Washington Monument|169|m u a
Freiheitsstatue;Statue of Liberty|93|m u a
Kapitol;Capitol|88|m u a
Weißes Haus|21|m u a
Sphere;MSG Sphere|112|m u
Hoover Dam;Hoover-Talsperre|221|m u
Mount Rushmore;Mount Rushmore National Memorial|18|m u
Golden Gate Bridge|227|m u b
Brooklyn Bridge|84|m u b a
Manhattan Bridge|102|m u b
George Washington Bridge|184|m u b
Verrazzano-Narrows Bridge;Verrazano Bridge|211|m u b
Christusstatue;Cristo Redentor;Christus der Erlöser;Christusstatue Rio|38|m
Gran Torre Santiago;Costanera Center|300|m h
Kukulcan-Pyramide;Chichen Itza|30|m a
Sonnenpyramide;Sonnenpyramide von Teotihuacan|65|m a
Ostankino-Turm;Fernsehturm Moskau;Ostankino|540|e t
Lakhta Center|462|e h
Federation Tower|374|e h
Shard;The Shard|310|e h
Varso Tower;Varso|310|e h
Kulturpalast;Kulturpalast Warschau|237|e h
One Canada Square|235|e h
The Gherkin;Gherkin|180|e h
DC Tower;DC Tower 1|250|e h
Tour Montparnasse|210|e h
Turning Torso|190|e h
Cuatro Torres;Torre de Cristal|249|e h
Eiffelturm;Tour Eiffel|330|e t a
Donauturm|252|e t
Euromast|185|e t
Fernsehturm Prag;Zizkov-Fernsehturm|216|e t
Atomium|102|e
London Eye|135|e
Wiener Riesenrad;Riesenrad Wien;Prater Riesenrad;Riesenrad|65|e a
Big Ben;Elizabeth Tower|96|e a
Tower Bridge|65|e b a
Nelson-Säule;Nelsonsäule|52|e a
Arc de Triomphe;Triumphbogen|50|e a
Kolosseum;Colosseum|48|e a
Pantheon|43|e a
Parthenon;Akropolis|14|e a
Schiefer Turm von Pisa;Turm von Pisa;Schiefer Turm|57|e a t k
Stonehenge|7|e a
Louvre-Pyramide;Louvre|22|e
Centre Pompidou|45|e
Grande Arche|110|e
Viadukt von Millau;Millau-Viadukt;Brücke von Millau|343|e b
Öresundbrücke;Öresund-Brücke|204|e b
Großer-Belt-Brücke;Storebæltsbrücke;Große-Belt-Brücke|254|e b
Pont du Gard|49|e b a
Rialtobrücke|8|e b a
Ponte 25 de Abril;Brücke des 25. April|191|e b
Pont de Normandie|215|e b
Humber Bridge|155|e b
Forth Bridge|110|e b a
Europabrücke|190|e b
Bosporus-Brücke;Bosporusbrücke|165|e s b
Akashi-Kaikyo-Brücke;Akashi Brücke|298|s b
Canakkale-Brücke;Çanakkale-1915-Brücke;Dardanellenbrücke|334|e s b
Tsing-Ma-Brücke|206|s b
Harbour Bridge;Sydney Harbour Bridge|134|b
Kölner Dom;Kölner Domm;Dom Köln|157|e d k a
Ulmer Münster;Münster Ulm|162|e d k a
Regensburger Dom|105|e d k a b2
Passauer Dom;Stephansdom Passau;Dom St. Stephan Passau;Stephansdom|68|e d k a b2
Frauenkirche München;Münchner Frauenkirche;Liebfrauenkirche;Frauenkirche|99|e d k a b2
Martinskirche Landshut;St. Martin Landshut;Sankt Martin|130|e d k a b2
Dresdner Frauenkirche;Frauenkirche Dresden;Frauenkirche|91|e d k
Hamburger Michel;Michel;St. Michaelis|132|e d k
Nikolaikirche Hamburg;St. Nikolai|147|e d k a
Berliner Dom|98|e d k
Gedächtniskirche;Kaiser-Wilhelm-Gedächtniskirche|71|e d k a
Freiburger Münster|116|e d k a
Speyerer Dom;Dom zu Speyer|71|e d k a
Aachener Dom|74|e d k a
Mainzer Dom|84|e d k a
Erfurter Dom|81|e d k a
Magdeburger Dom|104|e d k a
Lübecker Marienkirche;Marienkirche Lübeck|125|e d k a
Straßburger Münster;Liebfrauenmünster Straßburg|142|e k a
Stephansdom;Wiener Stephansdom;Steffl|136|e k a
Petersdom;St. Peter|133|e k a
Notre-Dame;Notre Dame de Paris;Notre Dame|96|e k
Sagrada Familia;Sagrada Família|172|e k
Mailänder Dom;Dom Mailand|108|e k a
Dom von Florenz;Florenz Dom|114|e k a
Markusturm;Campanile Venedig;Campanile|98|e k t
St Paul's Cathedral;St. Pauls Cathedral;Saint Pauls|111|e k a
Kathedrale von Salisbury;Salisbury Cathedral|123|e k a
Kathedrale von Rouen|151|e k a
Kathedrale von Chartres|113|e k a
Sacre-Coeur;Sacre Coeur|83|e k
Veitsdom|99|e k
Berliner Fernsehturm;Fernsehturm Berlin;Alex;Fernsehturm|368|e d t
Europaturm;Frankfurter Fernsehturm;Ginnheimer Spargel|338|e d t
Olympiaturm;Olympiaturm München|291|e d t b2
Heinrich-Hertz-Turm;Hamburger Fernsehturm;Fernsehturm Hamburg|279|e d t
Colonius;Kölner Fernsehturm|266|e d t
Fernsehturm Stuttgart;Stuttgarter Fernsehturm|217|e d t
Rheinturm;Düsseldorfer Rheinturm|240|e d t
Dresdner Fernsehturm;Fernsehturm Dresden|252|e d t
Florianturm;Florian|209|e d t
Fernmeldeturm Nürnberg;Nürnberger Fernsehturm|293|e d t b2
Testturm Rottweil;TK-Elevator-Testturm;Thyssenkrupp-Testturm|246|e d t
Berliner Funkturm;Funkturm|147|e d t
Commerzbank Tower;Commerzbank;Commerzbank-Hochhaus|259|e d h
Messeturm;Messeturm Frankfurt|257|e d h
Main Tower;Maintower|200|e d h
Europäische Zentralbank;EZB|185|e d h
Deutsche-Bank-Türme;Deutsche Bank|155|e d h
Post Tower;Posttower|162|e d h
Kölnturm|149|e d h
Uptown München;O2 Tower;Uptown|146|e d h b2
Highlight Towers|126|e d h b2
BMW-Hochhaus;BMW-Vierzylinder;BMW Turm|100|e d h b2
Jentower;Jen Tower|145|e d h
City-Hochhaus Leipzig;Uniriese;Panorama Tower|142|e d h
Messe Torhaus|117|e d h
Elbphilharmonie;Elphi|110|e d
Siegessäule|67|e d a
Brandenburger Tor|26|e d a
Reichstag;Reichstagsgebäude;Bundestag|47|e d a
Völkerschlachtdenkmal|91|e d
Schloss Neuschwanstein;Neuschwanstein|65|e d a b2
Bavaria;Bavaria-Statue|27|e d a b2
Allianz Arena;Allianz-Arena|50|e d b2
Neues Rathaus München;Münchner Rathaus;Rathaus München|85|e d b2
Hermannsdenkmal|53|e d a
Niederwalddenkmal|38|e d a
Kyffhäuserdenkmal|81|e d a
Hamburger Rathaus;Rathaus Hamburg|112|e d a
Holstentor|22|e d a
Leuchtturm Westerhever;Westerheversand|40|e d t
Leuchtturm Warnemünde|37|e d t a
Gasometer Oberhausen|117|e d
Zeche Zollverein;Zollverein|55|e d
Rheinkniebrücke|114|e d b
Köhlbrandbrücke|135|e d b
Kochertalbrücke;Kochertalviadukt|185|e d b
Hochmoselbrücke|160|e d b
Göltzschtalbrücke|78|e d b a
Rügenbrücke;Strelasundbrücke|128|e d b
Wuppertaler Schwebebahn;Schwebebahn|12|e d
Müngstener Brücke|107|e d b a
Severinsbrücke|77|e d b
Fleher Brücke|146|e d b
Q1|323|h
Oper von Sydney;Sydney Opera House;Opernhaus Sydney;Oper Sydney|65|
Sydney Tower|309|t
Eureka Tower|297|h
Sky Tower;Sky Tower Auckland|328|t
Statue der Einheit;Statue of Unity|240|s
Telemax;Fernsehturm Hannover|282|e d t
Fernmeldeturm Bremen;Bremer Fernsehturm|235|e d t
Fernmeldeturm Koblenz|255|e d t`};
// s = Spalte des Werts, x = wie stark kleine Werte abfallen (1 = im gleichen Verhältnis), u = Unterkategorien [Merkmal, Name], ^S = Anfangsbuchstabe
const THEMEN=[
{"id":"tempo","t":"Schnellste Tiere","q":"Wer nennt die schnellsten Tiere?","am":"am schnellsten","e":"km/h","x":1,"l":"tiere","s":0,"u":[["v","Vogel"],["m","Meerestier"],["a+s","Säugetier in Afrika"],["d","Heimisches Wildtier"],["h","Haus- oder Hoftier"],["s","Säugetier an Land"],["r","Raubtier mit Fell"],["p","Pflanzenfresser mit Fell"],["k","Reptil oder Amphibie"]]},
{"id":"gewicht","t":"Schwerste Tiere","q":"Wer nennt die schwersten Tiere?","am":"am schwersten","e":"kg","x":0.35,"l":"tiere","s":1,"u":[["v","Vogel"],["m","Meerestier"],["a+s","Säugetier in Afrika"],["d","Heimisches Wildtier"],["h","Haus- oder Hoftier"],["r","Raubtier mit Fell"],["p","Pflanzenfresser mit Fell"],["n","Nagetier"],["k","Reptil oder Amphibie"]]},
{"id":"flaeche","t":"Größte Länder","q":"Wer nennt die größten Länder?","am":"am größten","e":"km²","x":0.35,"l":"laender","s":0,"u":[["e","Europa"],["s","Asien"],["a","Afrika"],["l","Südamerika"],["n","Nord- und Mittelamerika"],["u","In der EU"],["i","Inselstaat"],["k","Ohne Küste"],["w","Arabische Welt"],["^S","Beginnt mit S"],["^K","Beginnt mit K"],["^M","Beginnt mit M"]]},
{"id":"ew","t":"Länder mit den meisten Menschen","q":"Wer nennt die Länder mit den meisten Menschen?","am":"am meisten Menschen","e":"ew","x":0.4,"l":"laender","s":1,"u":[["e","Europa"],["s","Asien"],["a","Afrika"],["l","Südamerika"],["n","Nord- und Mittelamerika"],["u","In der EU"],["i","Inselstaat"],["k","Ohne Küste"],["w","Arabische Welt"],["^I","Beginnt mit I"],["^B","Beginnt mit B"],["^T","Beginnt mit T"]]},
{"id":"berge","t":"Höchste Berge","q":"Wer nennt die höchsten Berge?","am":"am höchsten","e":"m","x":1.5,"l":"berge","s":0,"u":[["l","In den Alpen"],["d","In Deutschland"],["g","Mittelgebirge"],["s","In Asien"],["a","In Afrika"],["m","In Amerika"],["v","Vulkan"],["o","In Österreich"],["c","In der Schweiz"],["i","In Italien"],["b","In Bayern"]]},
{"id":"fluss","t":"Längste Flüsse","q":"Wer nennt die längsten Flüsse?","am":"am längsten","e":"km","x":0.7,"l":"fluss","s":0,"u":[["e","In Europa"],["d","In Deutschland"],["s","In Asien"],["a","In Afrika"],["m","In Amerika"],["b","In Bayern"],["u","Fließt in die Donau"],["r","Fließt in den Rhein"],["o","In Österreich"],["n","Mündet in Nord- oder Ostsee"]]},
{"id":"bau","t":"Höchste Bauwerke","q":"Wer nennt die höchsten Bauwerke?","am":"am höchsten","e":"m","x":1,"l":"bau","s":0,"u":[["d","In Deutschland"],["e","In Europa"],["u","In den USA"],["s","In Asien"],["k","Kirche, Moschee oder Tempel"],["b","Brücke"],["t","Turm, kein Hochhaus"],["h","Hochhaus"],["w","Arabische Welt"],["a","Gebaut vor 1900"],["b2","In Bayern"]]}];
