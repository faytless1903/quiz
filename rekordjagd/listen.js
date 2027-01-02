// Listen für Rekordjagd. Zeile: Name;andere Schreibweisen|Wert(e)|Merkmale für die Unterkategorien. Leerer Wert = kein verlässlicher Wert, ? = umstritten.
// Tiere: Spitzentempo in km/h, Gewicht großer ausgewachsener Tiere in kg, Höchstalter in Jahren. Lautstärken sind Richtwerte aus der Nähe (Wale: im Wasser). Kalorien je 100 g oder 100 ml. Filme: Einspielergebnis in Dollar, Stand 1.1.2027. Ziel: Luftlinie von Berlin. Städte: amtliche Einwohner 31.12.2025. Länder: Fläche in km², Einwohner (Weltbank, 2025).
const LISTEN={
tiere:`Wanderfalke;Falke|320|1|20|v d a
Steinadler;Adler;Goldadler|240|4.5|46|v d
Gerfalke|200|1.5||v
Stachelschwanzsegler|170|0.12||v
Baumfalke|160|0.2||v d
Fregattvogel;Prachtfregattvogel|150|1.5||v
Mittelsäger;Säger|129|1.1||v d
Albatros;Graukopfalbatros|127|3.5|60|v
Wanderalbatros||9|60|v
Brieftaube;Taube;Haustaube;Stadttaube|120|0.4|20|v h d
Mauersegler;Segler|110|0.04|21|v d
Kolibri;Annakolibri|98|0.004|12|v
Stockente;Ente;Hausente;Wildente;Enten|65|1.1|29|v h d
Eiderente|65|2||v d
Graugans;Gans;Hausgans;Wildgans|60|3.5|31|v h d
Kanadagans|60|5|33|v d
Höckerschwan;Schwan;Schwäne|60|11|40|v d
Kranich|55|6|43|v d
Weißstorch;Storch|55|3.5|39|v d a
Star|60|0.08|22|v d
Ringeltaube|60|0.5|18|v d
Buchfink;Fink|55|0.022|15|v d
Krähe;Rabenkrähe;Saatkrähe;Krähen|50|0.5|20|v d
Kolkrabe;Rabe||1.2|69|v d
Seeadler;Weißkopfseeadler|50|5.5|42|v d
Mäusebussard;Bussard|45|0.9|29|v d
Möwe;Silbermöwe|45|1.1|49|v d
Rauchschwalbe;Schwalbe|40|0.02|11|v d
Turmfalke||0.2|16|v d
Habicht||1||v d
Sperber||0.25||v d
Rotmilan;Milan;Gabelweihe||1||v d
Uhu;Eule||2.5|60|v d
Schleiereule||0.35|30|v d
Schneeeule||2||v
Waldkauz;Kauz||0.5|27|v d
Amsel;Schwarzdrossel||0.1|21|v d
Drossel;Singdrossel||0.07||v d
Haussperling;Spatz;Sperling|45|0.03|23|v d
Rotkehlchen||0.017|19|v d
Kohlmeise;Meise||0.018|15|v d
Blaumeise||0.011|11|v d
Zaunkönig||0.009||v d
Elster||0.22|21|v d
Eichelhäher||0.17||v d
Specht;Buntspecht||0.08|13|v d
Kuckuck||0.11|13|v d
Eisvogel||0.04||v d
Graureiher;Reiher;Fischreiher||1.5|37|v d
Kormoran||2.5||v d
Fasan||1.3||v d
Rebhuhn||0.4||v d
Auerhahn;Auerhuhn||4||v d
Großtrappe;Trappe||13||v d
Blässhuhn||0.8||v d
Strauß;Vogelstrauß;Strauss|70|120|62|v a
Emu|50|45|38|v o
Kasuar;Helmkasuar|50|55|61|v o
Nandu|60|25||v
Kiwi||2.5|50|v
Rennkuckuck;Roadrunner;Wegekuckuck|40|0.35||v
Kaiserpinguin;Pinguin||30|50|v m
Königspinguin||14|41|v m
Eselspinguin|36|6|33|v m
Flamingo;Rosaflamingo||3|83|v a
Pelikan;Rosapelikan||10|54|v a
Marabu||7||v a
Andenkondor;Kondor||12|79|v
Geier;Gänsegeier||8|41|v a
Mönchsgeier||9|39|v
Bartgeier;Lämmergeier||6|45|v d a
Sekretär;Sekretärvogel||4||v a
Papagei;Ara;Gelbbrustara;Hyazinth-Ara;Papageien||1.1|85|v
Graupapagei||0.45|60|v a h
Kakadu;Gelbhaubenkakadu||0.8|120|v o
Wellensittich;Sittich||0.035|29|v h o
Kanarienvogel||0.02|24|v h
Nymphensittich||0.09|35|v h o
Tukan;Riesentukan||0.6|26|v
Huhn;Hahn;Henne;Haushuhn;Hühner|14|2.5|16|v h
Truthahn;Pute;Puter;Truthuhn|40|12|15|v h
Pfau;Blauer Pfau||5|25|v h
Wachtel||0.1||v d h
Papageientaucher||0.4|41|v m
Gepard;Cheetah|110|50|20|s a r c 4
Gabelbock;Gabelantilope;Gabelhornantilope|88|55||s p 4
Springbock|88|35|20|s p a 4
Gnu;Streifengnu|80|250|24|s p a 4
Löwe|80|190|30|s a r c 4
Gazelle;Thomson-Gazelle;Thomsongazelle|80|25|20|s p a 4
Impala;Schwarzfersenantilope|75|55|25|s p a 4
Antilope;Hirschziegenantilope|80|38|24|s p 4
Leierantilope;Topi|75|130||s p a 4
Kuhantilope|75|150||s p a 4
Elenantilope|65|700||s p a 4
Kudu;Großer Kudu||250||s p a 4
Oryx;Oryxantilope;Spießbock||200||s p a 4
Pferd;Hauspferd;Gaul;Ross;Araber;Rennpferd;Vollblut|70|550|62|s p h 4
Kaltblut;Kaltblutpferd;Shire Horse;Brauereipferd||900||s p h 4
Pony;Shetlandpony||180|54|s p h 4
Esel;Hausesel||200|54|s p h 4
Maultier;Muli||400||s p h 4
Zebra;Steppenzebra|65|300|40|s p a 4
Feldhase;Hase;Osterhase|75|4|12|s p d 4
Kaninchen;Wildkaninchen;Hauskaninchen;Karnickel;Stallhase|40|2|18|s p d h 4
Windhund;Greyhound;Whippet;Galgo|70|30||s h r 4
Hund;Haushund;Mischling|45|25|29|s h r 4
Schäferhund;Deutscher Schäferhund|48|35||s h r 4
Labrador;Golden Retriever||32|27|s h r 4
Dackel;Dachshund;Teckel||9||s h r 4
Dogge;Deutsche Dogge||75||s h r 4
Bernhardiner||80||s h r 4
Mops||8||s h r 4
Chihuahua||2.5||s h r 4
Katze;Hauskatze;Kater;Katzen|48|4|38|s h r 4
Maine Coon||7||s h r 4
Wolf;Grauwolf|60|40|20|s d r 4
Rotfuchs;Fuchs|50|6|21|s d r 4
Polarfuchs;Eisfuchs||5|16|s r 4
Kojote;Coyote|65|14|21|s r 4
Schakal;Goldschakal||11||s a r d 4
Dingo||16||s o r 4
Wildhund;Afrikanischer Wildhund|65|25||s a r 4
Hyäne;Tüpfelhyäne|60|60|41|s a r 4
Tiger;Sibirischer Tiger|60|215|26|s r c 4
Leopard;Panther;Schwarzer Panther|58|65|27|s a r c 4
Jaguar|80|95|28|s r c 4
Puma;Berglöwe;Silberlöwe|72|70|29|s r c 4
Schneeleopard||45|28|s r c 4
Luchs;Eurasischer Luchs|70|22|27|s d r c 4
Ozelot||12|28|s r c 4
Serval||13|23|s a r c 4
Karakal;Wüstenluchs||14||s a r c 4
Wildkatze||5||s d r c 4
Känguru;Rotes Riesenkänguru;Riesenkänguru;Känguruh|65|85|25|s p o
Wallaby||15||s p o
Koala||9|25|s p o 4
Wombat|40|30|34|s p o 4
Beutelteufel;Tasmanischer Teufel||8||s o 4
Schnabeltier||1.7|24|o
Ameisenigel||4|50|s o 4
Reh;Rehbock|60|25|17|s p d 4
Rothirsch;Hirsch;Hirschkuh;Rotwild|65|180|31|s p d 4
Damhirsch;Damwild||80||s p d 4
Elch|55|480|27|s p 4
Rentier;Ren;Karibu|70|150|21|s p 4
Gämse;Gams;Gemse||35|22|s p d 4
Steinbock;Alpensteinbock||90|24|s p d 4
Mufflon;Wildschaf||45||s p d 4
Wisent;Europäischer Bison||800|27|s p d 4
Bison;Amerikanischer Bison|55|850|33|s p 4
Büffel;Kaffernbüffel;Afrikanischer Büffel|55|700|32|s p a 4
Wasserbüffel||900|34|s p h 4
Auerochse||900||s p 4
Yak||700|26|s p h 4
Moschusochse||350||s p 4
Kuh;Hausrind;Rind;Milchkuh;Kühe;Rinder|30|700|48|s p h 4
Bulle;Stier;Ochse;Zuchtbulle||1100||s p h 4
Schwein;Hausschwein;Sau;Eber|17|250|27|s h 4
Wildschwein;Keiler|45|80|27|s d 4
Warzenschwein|50|80|21|s a 4
Schaf;Hausschaf;Schafbock;Widder;Lamm||80|28|s p h 4
Ziege;Hausziege;Ziegenbock;Geiß||65|24|s p h 4
Lama||130|28|s p h 4
Alpaka||65|27|s p h 4
Kamel;Dromedar|65|500|40|s p a h 4
Trampeltier;Zweihöckriges Kamel||650|35|s p h 4
Giraffe|55|1200|39|s p a 4
Okapi||250|33|s p a 4
Elefant;Afrikanischer Elefant|25|6000|74|s p a 4
Asiatischer Elefant;Indischer Elefant|25|4000|89|s p 4
Nashorn;Breitmaulnashorn;Rhinozeros;Nashörner;Rhino|50|2300|50|s p a 4
Spitzmaulnashorn|55|1100|49|s p a 4
Panzernashorn;Indisches Nashorn|55|2100|47|s p 4
Nilpferd;Flusspferd;Hippo|30|1500|65|s p a 4
Zwergflusspferd||250|48|s p a 4
Tapir||250|41|s p 4
Braunbär;Bär;Grizzly;Grizzlybär|50|300|50|s r 4
Kodiakbär||500||s r 4
Eisbär;Polarbär|40|450|45|s r 4
Schwarzbär|50|130|39|s r 4
Panda;Pandabär;Großer Panda|32|100|38|s p r 4
Roter Panda||5|24|s r 4
Waschbär|24|7|21|s d r 4
Dachs|30|12|19|s d r 4
Steinmarder;Marder;Baummarder||1.5||s d r 4
Iltis;Frettchen||1||s d h r 4
Hermelin;Wiesel||0.25||s d r 4
Vielfraß||18||s r 4
Honigdachs||12||s a r 4
Stinktier;Skunk||3||s r 4
Otter;Fischotter;Eurasischer Otter|12|9|22|s d r 4
Seeotter||30|27|m r
Erdmännchen|32|0.75|20|s a r 4
Mungo||3||s r 4
Igel|7|1|14|s d 4
Maulwurf|4|0.09||s d 4
Spitzmaus||0.01||s d 4
Fledermaus;Abendsegler;Großer Abendsegler;Fledermäuse|50|0.03|12|d
Flughund||1||x
Eichhörnchen;Eichkatzl;Eichkätzchen|20|0.3|16|s d n 4
Ratte;Hausratte;Wanderratte||0.3|5|s d n h 4
Maus;Hausmaus;Feldmaus;Mäuse|13|0.02|4|s d n h 4
Hamster;Goldhamster||0.12|4|s n h 4
Feldhamster||0.4||s d n 4
Meerschweinchen;Meersau;Meerschwein||1|15|s n h p 4
Chinchilla||0.6|29|s n h 4
Rennmaus||0.08||s n h 4
Degu||0.25||s n h 4
Biber;Europäischer Biber||22|24|s d n 4
Nutria;Biberratte||7||s d n 4
Bisam;Bisamratte||1.2||s d n 4
Murmeltier||5|21|s d n 4
Siebenschläfer||0.12||s d n 4
Haselmaus||0.025||s d n 4
Präriehund||1||s n 4
Wasserschwein;Capybara|35|50|15|s n p 4
Stachelschwein||15|27|s n a 4
Streifenhörnchen;Chipmunk||0.1||s n 4
Agouti;Aguti||4||s n 4
Faultier|0.25|5|50|s 4
Gürteltier||5||s 4
Riesengürteltier||35||s 4
Ameisenbär;Großer Ameisenbär|50|35|31|s 4
Erdferkel||55||s a 4
Schuppentier;Pangolin||20||s a 4
Gorilla|40|160|60|s p a 4
Schimpanse|40|45|68|s a 4
Orang-Utan;Orang Utan||80|61|s 4
Bonobo||40|55|s a 4
Pavian|45|25|45|s a 4
Mandrill||25||s a 4
Rhesusaffe;Makake;Affe;Affen||8|40|s 4
Gibbon||6||s 4
Totenkopfaffe;Totenkopfäffchen||0.9||s 4
Lemur;Katta||2.5|39|s a 4
Mensch;Usain Bolt|44|80|122|s
Schwarzer Marlin;Marlin|?129|250||m
Fächerfisch;Segelfisch|?110|50|15|m
Schwertfisch|?97|300|15|m
Thunfisch;Gelbflossenthun|?75|60|9|m
Roter Thun;Blauflossenthunfisch;Roter Thunfisch|?70|300|40|m
Mako;Makohai;Kurzflossen-Mako|?70|130||m
Weißer Hai;Hai;Großer Weißer Hai;Haifisch;Haie|40|1100|73|m
Tigerhai||500||m
Hammerhai||350||m
Blauhai||100||m
Walhai|5|15000|130|m
Riesenhai|5|4000||m
Orca;Schwertwal;Killerwal|55|5500|90|m
Seiwal|50|20000|74|m
Finnwal|45|60000|114|m
Blauwal;Wal|45|150000|110|m
Buckelwal|27|30000|95|m
Pottwal|35|45000|77|m
Grauwal||30000|77|m
Grönlandwal|20|80000|211|m
Glattwal;Südkaper;Nordkaper|9|50000||m
Zwergwal;Minkwal|30|8000|50|m
Pilotwal;Grindwal|40|2000|63|m
Beluga;Weißwal||1300|80|m
Narwal||1400|115|m
Schweinswal|22|60|28|m d
Delfin;Delphin;Großer Tümmler;Tümmler;Delphine|35|250|67|m
Seelöwe;Kalifornischer Seelöwe|40|300|31|m r
Seehund;Robbe|35|100|48|m d r
Kegelrobbe||250|43|m d r
Seeelefant;See-Elefant||3000|23|m r
Seeleopard||350||m r
Walross|35|1200|40|m r
Seekuh;Manati;Dugong|25|500|73|m p
Kalmar;Tintenfisch|36|0.5|2|m
Riesenkalmar||250||m
Krake;Oktopus;Octopus|40|5|5|m
Fliegender Fisch|60|0.3||m
Barrakuda|43|10||m
Manta;Mantarochen;Teufelsrochen|24|1500||m
Rochen;Stachelrochen||30||m
Mondfisch||1000||m
Lederschildkröte|35|500|50|m k
Meeresschildkröte;Grüne Meeresschildkröte;Suppenschildkröte|35|150|80|m k
Seepferdchen;Seepferd|0.015|0.01||m
Kabeljau;Dorsch||10|25|m d
Heilbutt||100|55|m
Hering||0.2|25|m d
Makrele||0.6||m d
Lachs;Atlantischer Lachs||6|13|m d
Zackenbarsch||200||m
Steinbutt||5||m d
Sardine||0.05||m
Clownfisch;Nemo||0.05||m
Kugelfisch||2||m
Muräne||15||m
Hummer||1|100|m
Krabbe;Strandkrabbe||0.05||m d
Garnele;Nordseegarnele;Shrimp||0.005||m d
Japanische Riesenkrabbe;Riesenkrabbe||16||m
Aal;Europäischer Aal||1.5|88|d m
Hecht||6|30|d
Wels;Waller||50|80|d
Karpfen;Koi||6|70|d h
Forelle;Bachforelle||1|38|d
Zander||4||d
Flussbarsch;Barsch||0.5||d
Goldfisch||0.2|43|h
Stör||80|152|m
Krokodil;Leistenkrokodil;Salzwasserkrokodil|30|500|70|k o 4
Nilkrokodil|30|400|80|k a 4
Alligator;Mississippi-Alligator|30|350|85|k 4
Gavial||160||k 4
Kaiman||40||k 4
Komodowaran;Waran|20|70|30|k 4
Nilwaran||10||k a 4
Leguan;Grüner Leguan|35|4|20|k 4
Schwarzleguan|35|1||k 4
Schwarze Mamba;Mamba|20|1.6||k a
Kobra;Königskobra|19|6|22|k
Klapperschlange|5|4|30|k
Anakonda;Große Anakonda||80|37|k
Python;Netzpython;Schlange||75|48|k
Boa;Boa constrictor||20|40|k
Kreuzotter||0.15|19|k d
Ringelnatter||0.2||k d
Blindschleiche||0.03|54|k d
Eidechse;Zauneidechse||0.012||k d 4
Gecko;Tokeh||0.2|24|k 4
Chamäleon||0.15||k a 4
Bartagame||0.4||k h o 4
Riesenschildkröte;Galapagos-Riesenschildkröte;Galapagosschildkröte|0.3|250|190|k 4
Schildkröte;Landschildkröte;Griechische Landschildkröte|0.3|2.5|127|k h 4
Schnappschildkröte||12||k 4
Frosch;Grasfrosch;Teichfrosch||0.05|16|d 4
Kröte;Erdkröte||0.08|40|d 4
Goliathfrosch||3.3||a 4
Feuersalamander;Salamander||0.03|50|d 4
Axolotl||0.2|17|h 4
Riesensalamander;Japanischer Riesensalamander||25||4
Libelle|50|0.001||i d
Honigbiene;Biene|29|0.0001|5|i d h
Hornisse|22|0.0005||i d
Stubenfliege;Fliege|8|0.00001|0.15|i d
Mücke;Stechmücke;Schnake|2|0.000002||i d
Ameise|0.3|0.000005|29|i d
Kakerlake;Schabe;Küchenschabe|5|0.0001||i d
Monarchfalter;Schmetterling;Falter|20|0.0005||i
Sandlaufkäfer;Tigerkäfer;Laufkäfer|9|0.0001||i d
Hausspinne;Spinne;Winkelspinne|1.9|0.0005||i d
Vogelspinne||0.1|30|i h
Skorpion;Kaiserskorpion||0.03||i a
Weinbergschnecke;Schnecke|0.003|0.03|35|d
Regenwurm;Wurm||0.005|10|d
Seestern||0.3||m d
Seeigel||0.2||m
Muschel;Miesmuschel||0.03||m d
Auster||0.1||m
Qualle;Ohrenqualle||0.5|1|m d
Papageifisch||10||m
Scholle;Flunder;Plattfisch||2||m d
Piranha||1||x
Arapaima||100||x
Perlhuhn||1.5||v a h
Wiedehopf||0.07||v d
Nachtigall||0.02||v d
Lerche;Feldlerche||0.035||v d
Kiebitz||0.2||v d
Islandmuschel||0.2|507|m
Grönlandhai;Eishai||1000|390|m
Eintagsfliege||0.00001|0.01|i d`,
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
Belgien|30528|11900000|e u g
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
Dänemark|42951|6000000|e u g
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
Frankreich|543940|69000000|e u g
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
Luxemburg|2586|686000|e u k g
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
Niederlande;Holland|41850|18100000|e u g
Niger|1267000|27900000|a k
Nigeria|923768|237500000|a
Nordkorea|120538|26600000|s
Nordmazedonien;Mazedonien|25713|1800000|e k
Norwegen|385207|5600000|e
Oman|309500|5500000|s w
Österreich|83871|9200000|e u k g
Osttimor;Timor-Leste|14874|1400000|s i
Pakistan|881912|255200000|s
Palästina|6020|5400000|s w
Palau|459|18000|o i
Panama|75417|4600000|n
Papua-Neuguinea;Papua Neuguinea|462840|10800000|o i
Paraguay|406752|7000000|l k
Peru|1285216|34600000|l
Philippinen|342353|116800000|s i
Polen|312679|36400000|e u g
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
Schweiz|41284|9100000|e k g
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
Tschechien;Tschechische Republik|78865|10900000|e u k g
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
Hassan-II.-Moschee;Hassan II Moschee|210|w
Scheich-Zayid-Moschee;Sheikh Zayed Moschee|107|s w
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
Blaue Moschee;Sultan-Ahmed-Moschee|64|e a
Hagia Sophia|56|e a
Felsendom|35|s a
Angkor Wat|65|s a
Potala-Palast;Potala|117|s a
Shwedagon-Pagode|112|s a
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
Oper von Sydney;Sydney Opera House;Opernhaus Sydney;Oper Sydney|65|x
Sydney Tower|309|t
Eureka Tower|297|h
Sky Tower;Sky Tower Auckland|328|t
Statue der Einheit;Statue of Unity|240|s
Telemax;Fernsehturm Hannover|282|e d t
Fernmeldeturm Bremen;Bremer Fernsehturm|235|e d t
Fernmeldeturm Koblenz|255|e d t`,
laut:`Pottwal|230|t
Pistolenkrebs;Knallkrebs|200|t
Blauwal;Wal|188|t
Buckelwal|170|t
Löwe|114|t
Tiger|114|t
Elefant|117|t
Hyäne|112|t
Wolf|115|t
Brüllaffe;Affe|120|t
Nilpferd|115|t
Hund;Bellen;Hundebellen;Schäferhund|100|t
Papagei|100|t
Kakadu|110|t
Zikade;Grille|100|t
Hahn;Gockel;Hahnenschrei|100|t
Pfau|100|t
Esel|100|t
Schwein|110|t
Kuh;Muhen|90|t
Gans|90|t
Ente|75|t
Frosch|90|t
Glockenvogel;Zapfenglöckner|125|t
Nachtigall|90|t
Schaf|80|t
Pferd;Wiehern|90|t
Katze;Miauen|60|t
Schnurren|30|t
Vogelgezwitscher;Vogel;Vögel|55|t n
Biene;Hummel|40|t
Mücke|35|t
Maus|30|t
Fuchs|85|t
Hirsch;Röhrender Hirsch|100|t
Saturn V;Rakete;Raketenstart;Mondrakete;Spaceshuttle|190|f k
Kampfjet;Düsenjet;Düsenjäger;Eurofighter|140|f
Flugzeug;Düsenflugzeug;Passagierflugzeug;Jumbojet|130|f
Concorde|135|f
Hubschrauber;Helikopter|105|f
Formel-1-Auto;Formel 1;Formel-1-Wagen|130|f
Dragster|150|f
Monstertruck|105|f
Motorrad;Harley|100|f
Auto;Pkw|75|f
Sportwagen;Ferrari;Lamborghini;Porsche|100|f
Elektroauto;E-Auto;Tesla|60|f
Lkw;Lastwagen;Laster;LKW|90|f
Bus|85|f
Traktor;Bulldog|95|f
Panzer|115|f
U-Bahn|95|f
Zug;ICE;Schnellzug;Güterzug|95|f
Straßenbahn;Tram|80|f
Dampflok;Dampflokomotive|110|f
Moped;Mofa;Roller;Motorroller|85|f
Schneemobil|100|f
Jetski;Motorboot|95|f
Schiffshorn;Nebelhorn;Kreuzfahrtschiff|140|f
Zughorn;Zughupe|130|f
Hupe;Autohupe|110|f
Krankenwagen;Martinshorn;Feuerwehr;Polizeisirene;Feuerwehrauto;Polizeiauto;Blaulicht|115|f
Bagger|95|f w
Fahrrad|40|f
Fahrradklingel;Klingel|75|f
E-Scooter|55|f
Staubsauger|75|h
Waschmaschine|70|h
Waschmaschine beim Schleudern;Schleudern|75|h
Trockner|65|h
Spülmaschine;Geschirrspüler|45|h
Kühlschrank|38|h
Mikrowelle|60|h
Mixer;Standmixer;Blender|90|h
Kaffeemühle;Mühle|80|h
Kaffeemaschine;Siebträger;Kaffeevollautomat|65|h
Wasserkocher|65|h
Dunstabzugshaube;Abzugshaube|65|h
Föhn;Haartrockner;Fön|80|h
Rasierer;Elektrorasierer|65|h
Elektrische Zahnbürste;Zahnbürste|60|h
Wecker|80|h
Rauchmelder;Feuermelder|85|h
Türklingel|75|h
Telefon;Handy;Klingelton|70|h
Fernseher;TV|65|h m
Radio|65|h m
Klospülung;Toilette;Toilettenspülung;Klo|75|h
Dusche|65|h
Ventilator|45|h
Klimaanlage|50|h
Heizung|30|h
Uhr;Tickende Uhr;Wanduhr|25|h
Computer;PC;Laptop|40|h
Drucker|55|h
Drohne|80|f
Saugroboter;Staubsaugerroboter|65|h
Nähmaschine|70|h
Küchenmaschine;Thermomix|80|h
Topf;Töpfe;Kochtopf;Topfschlagen|100|h
Rockkonzert;Konzert;Heavy-Metal-Konzert;Metalkonzert|115|m
Disco;Club;Diskothek;Techno-Club|105|m
Festival|110|m
Lautsprecher;Box;Boxen;Musikbox|100|m
Kopfhörer|100|m
Schlagzeug;Drums|115|m
Trompete|110|m
Posaune|110|m
Tuba|105|m
E-Gitarre;Elektrische Gitarre|110|m
Gitarre;Akustikgitarre|80|m
Bassdrum;Trommel;Pauke|110|m
Becken|115|m
Klavier;Flügel;Piano|90|m
Geige;Violine|90|m
Flöte;Blockflöte|85|m
Querflöte;Piccoloflöte|100|m
Saxofon;Saxophon|105|m
Klarinette|95|m
Dudelsack|110|m
Orgel;Kirchenorgel|105|m
Orchester|105|m
Akkordeon;Ziehharmonika|90|m
Harfe|80|m
Triangel|90|m
Vuvuzela|120|m s
Opernsänger;Opernsängerin;Oper;Sänger|110|m p
Alphorn|100|m
Gong|110|m
Kirchenglocke;Glocke;Kirchenglocken|110|m
Kuhglocke|100|m
Presslufthammer;Pressluftbohrer|120|w
Kettensäge;Motorsäge|110|w
Kreissäge|105|w
Flex;Winkelschleifer|105|w
Bohrmaschine;Bohrer|95|w
Bohrhammer;Schlagbohrmaschine;Schlagbohrer|105|w
Hammer|100|w
Vorschlaghammer|110|w
Nagelpistole;Nagler|120|w
Rasenmäher;Benzinrasenmäher|95|w
Laubbläser|105|w
Heckenschere|95|w
Motorsense;Freischneider|105|w
Hochdruckreiniger;Kärcher|90|w
Akkuschrauber|75|w
Stichsäge|90|w
Handsäge;Säge|80|w
Schleifmaschine;Exzenterschleifer|85|w
Kompressor|90|w
Häcksler;Schredder|105|w
Ramme;Dampframme;Rammbock|120|w
Rüttelplatte|105|w
Betonmischer|85|w
Generator;Stromaggregat|90|w
Schraubenzieher;Schraubendreher|30|w
Schrei;Schreien;Mensch;Brüllen|110|p
Babygeschrei;Baby;Schreiendes Baby|110|p
Schnarchen|80|p
Niesen|90|p
Husten|75|p
Rülpsen;Rülpser|85|p
Furz;Pups;Furzen|70|p
Klatschen;Applaus|85|p
Pfeifen;Pfiff|105|p
Lachen|80|p
Singen|85|p
Reden;Gespräch;Sprechen;Unterhaltung|60|p
Flüstern|30|p
Atmen;Atem|10|p
Herzschlag|20|p
Weinen|80|p
Fußballstadion;Stadion;Torjubel;Fußballfans;Fans|120|p
Schulklasse;Kinder;Kindergarten;Schule;Pausenhof|85|p
Ohrfeige|95|p
Schmatzen|45|p
Kauen;Kaugummi|35|p
Schluckauf|55|p
Trillerpfeife;Pfeife|120|p s
Megafon;Megaphon|115|p
Vulkanausbruch;Vulkan;Krakatau;Krakatau-Ausbruch|180|n k
Donner;Gewitter;Blitz;Blitzeinschlag|120|n k
Erdbeben|100|n
Meteorit;Meteoriteneinschlag;Asteroid|200|n k
Tornado;Hurrikan;Orkan;Wirbelsturm|110|n
Sturm|90|n
Wasserfall;Niagarafälle|95|n
Lawine|100|n
Meer;Brandung;Wellen;Meeresrauschen|75|n
Regen|50|n
Hagel|80|n
Wind|45|n
Blätterrauschen;Blätter;Laub;Rascheln|20|n
Schneefall;Schnee|5|n
Bach;Fluss|55|n
Feuer;Lagerfeuer|45|n
Atombombe;Wasserstoffbombe;Atomexplosion;Atombombenexplosion|240|k
Bombe;Explosion;Dynamit;TNT;Sprengstoff|200|k
Handgranate;Granate|165|k
Pistole;Revolver;Schuss;Pistolenschuss|160|k
Gewehr;Sturmgewehr;Maschinengewehr;AK-47;Schrotflinte|165|k
Kanone;Haubitze;Artillerie|180|k
Silvesterböller;Böller;Knaller;China-Böller;Kracher;Polenböller|150|k
Feuerwerk;Silvesterrakete;Feuerwerksrakete|145|k
Luftballon;Platzender Luftballon;Ballon|125|k
Airbag|165|k
Peitsche;Peitschenknall|130|k
Überschallknall|140|k
Sektkorken;Champagnerkorken;Korken|110|k
Fehlzündung|120|k
Reifenplatzer;Geplatzter Reifen;Reifen|140|k
Türknallen;Tür;Zugeschlagene Tür|95|k h
Sirene;Alarmsirene;Luftschutzsirene|130|k
Autoalarm;Alarmanlage|110|f k
Stille;Nichts|0.1|n
Stecknadel|15|n`,
kcal:`Apfel|52|o
Banane|89|o
Birne|57|o
Orange;Apfelsine|47|o
Mandarine;Clementine|53|o
Zitrone|29|o
Limette|30|o
Grapefruit|42|o
Erdbeere;Erdbeeren|32|o
Himbeere;Himbeeren|52|o
Heidelbeere;Blaubeere;Blaubeeren;Heidelbeeren|57|o
Brombeere|43|o
Johannisbeere|56|o
Stachelbeere|44|o
Kirsche;Kirschen|63|o
Weintraube;Trauben;Traube;Weintrauben|69|o
Wassermelone;Melone|30|o
Honigmelone|36|o
Ananas|50|o
Mango|60|o
Kiwi|61|o
Pfirsich|39|o
Nektarine|44|o
Aprikose;Marille|48|o
Pflaume;Zwetschge|46|o
Granatapfel|83|o
Feige|74|o
Dattel;Datteln|282|o
Rosinen;Rosine|299|o
Papaya|43|o
Maracuja;Passionsfrucht|97|o
Litschi|66|o
Kokosnuss|354|o n
Avocado|160|o g
Olive;Oliven|145|g
Gurke;Salatgurke|15|g
Tomate|18|g
Kartoffel;Kartoffeln|75|g
Süßkartoffel|86|g
Karotte;Möhre;Gelbe Rübe|41|g
Brokkoli;Broccoli|34|g
Blumenkohl|25|g
Zucchini|19|g
Aubergine|25|g
Paprika|31|g
Zwiebel|40|g
Knoblauch|149|g
Mais|96|g
Erbsen;Erbse|81|g
Bohnen;Kidneybohnen;Bohne|127|g
Linsen|116|g
Kichererbsen;Kichererbse|164|g
Sojabohne;Edamame|122|g
Spinat|23|g
Salat;Kopfsalat;Eisbergsalat|15|g
Rucola|25|g
Kohl;Weißkohl;Kraut|25|g
Sauerkraut|19|g
Rotkohl;Blaukraut|31|g
Rosenkohl|43|g
Kohlrabi|27|g
Spargel|20|g
Radieschen;Rettich|16|g
Rote Bete;Rote Rübe|43|g
Kürbis|26|g
Lauch;Porree|61|g
Sellerie|16|g
Pilze;Champignon;Champignons;Pilz|22|g
Ingwer|80|g
Chili;Peperoni|40|g
Schokolade;Vollmilchschokolade;Milka|535|s
Zartbitterschokolade;Dunkle Schokolade;Bitterschokolade|546|s
Weiße Schokolade|540|s
Nutella;Nuss-Nougat-Creme;Nussnougatcreme|539|s f
Gummibärchen;Gummibären;Haribo|343|s
Honig|304|s f
Marmelade;Konfitüre|250|s f
Zucker|400|s
Lakritz|375|s
Marzipan|460|s
Marshmallow;Marshmallows|325|s
Bonbon;Bonbons;Lutscher|390|s
Kaugummi|250|s
Keks;Kekse;Cookie;Butterkeks|480|s
Oreo|480|s
Snickers|485|s
Mars|450|s
Twix|495|s
Bounty|487|s
KitKat|515|s
Kinderriegel;Kinder Riegel|566|s
Kinder Bueno|572|s
Duplo|555|s
Hanuta|540|s
Ferrero Rocher;Rocher|600|s
Raffaello|625|s
Milchschnitte|420|s
Toffifee|520|s
M&Ms;M&M's|510|s
Eis;Speiseeis;Vanilleeis;Eiscreme|205|s
Kuchen;Rührkuchen;Marmorkuchen|390|s
Käsekuchen|300|s
Apfelkuchen|240|s
Schwarzwälder Kirschtorte;Torte;Sahnetorte|300|s
Tiramisu|290|s
Donut|430|s
Berliner;Krapfen;Pfannkuchen Berliner|330|s
Muffin|400|s
Brownie|440|s
Waffel;Waffeln|310|s
Croissant|406|s f
Nougat|500|s
Lebkuchen|390|s
Zimtschnecke;Franzbrötchen|370|s
Pudding;Schokopudding|120|s
Popcorn|390|s k
Zuckerwatte|390|s
Wasser;Mineralwasser|0.1|t
Cola;Coca-Cola;Pepsi|42|t
Cola Light;Cola Zero|0.3|t
Fanta|39|t
Sprite|37|t
Spezi|43|t
Eistee|30|t
Energydrink;Red Bull;Energy|46|t
Monster|47|t
Orangensaft;O-Saft|45|t f
Apfelsaft;Saft|46|t
Apfelschorle|26|t
Traubensaft|68|t
Limonade;Limo|40|t
Milch;Vollmilch|64|t m f
Hafermilch;Haferdrink|45|t
Kakao;Heiße Schokolade|80|t f
Kaffee;Schwarzer Kaffee;Espresso|2|t f
Cappuccino;Milchkaffee;Latte Macchiato;Flat White|40|t f
Tee|1|t f
Bier;Pils;Helles|43|t
Weizen;Weißbier;Weizenbier|45|t
Radler|38|t
Wein;Rotwein|83|t
Weißwein|80|t
Glühwein|95|t
Sekt;Champagner;Prosecco|80|t
Aperol Spritz;Aperol|85|t
Wodka;Vodka;Schnaps|231|t
Whisky;Whiskey|245|t
Rum|231|t
Gin|231|t
Jägermeister;Kräuterlikör|250|t
Baileys;Eierlikör;Likör|320|t
Milchshake;Milkshake|115|t
Smoothie|55|t
Gin Tonic|75|t
Pizza;Pizza Margherita;Margherita|240|w
Salamipizza;Pizza Salami|265|w
Döner;Kebab;Dönerkebab|215|w
Dürüm|210|w
Burger;Hamburger|250|w
Cheeseburger;Big Mac|260|w
Pommes;Pommes frites;Fritten|290|w
Chicken Nuggets;Nuggets|260|w
Currywurst|230|w
Hotdog;Hot Dog|270|w
Lasagne|150|w
Spaghetti Bolognese;Bolognese;Spaghetti|130|w
Spaghetti Carbonara;Carbonara|190|w
Nudeln;Pasta;Gekochte Nudeln|150|w
Reis;Gekochter Reis|130|w
Sushi|145|w
Burrito|200|w
Taco;Tacos|220|w
Falafel|330|w
Käsespätzle;Kässpatzen|230|w
Spätzle|150|w
Knödel;Semmelknödel;Klöße|170|w
Maultaschen|190|w
Gulasch|120|w
Schnitzel;Wiener Schnitzel|230|w i
Cordon Bleu|230|w i
Schweinebraten;Schweinsbraten|200|w i
Kartoffelsalat|130|w
Kartoffelpüree;Kartoffelbrei|105|w
Bratkartoffeln|150|w
Rösti;Reiberdatschi;Kartoffelpuffer|200|w
Flammkuchen|260|w
Quiche|270|w
Pfannkuchen;Pancake;Pancakes|220|w s f
Kaiserschmarrn|230|w s
Milchreis|120|w s
Suppe;Tomatensuppe;Gemüsesuppe|45|w
Hühnersuppe|30|w
Ravioli|100|w
Tortellini|210|w
Gyros|210|w i
Fischstäbchen|200|w i
Ei;Hühnerei;Spiegelei;Gekochtes Ei|155|f
Rührei|170|f
Hähnchen;Hähnchenbrust;Huhn;Hühnchen;Hühnerbrust|165|i
Chicken Wings;Wings|270|i
Hähnchenschenkel|210|i
Putenbrust;Pute;Truthahn|135|i
Rindersteak;Steak;Rumpsteak|200|i
Rinderfilet;Filet|150|i
Hackfleisch;Gemischtes Hack;Hack|240|i
Frikadelle;Fleischpflanzerl;Bulette|250|i
Schweinefilet|140|i
Schweinebauch;Bauchfleisch|390|i
Speck;Bacon;Frühstücksspeck|540|i f
Salami|380|i f
Schinken;Kochschinken|110|i f
Serrano;Parmaschinken;Roher Schinken|240|i
Leberwurst|320|i f
Mettwurst;Teewurst|390|i
Leberkäse;Leberkas;Fleischkäse|295|i
Bratwurst|300|i
Wiener;Wiener Würstchen;Würstchen|280|i
Weißwurst|290|i f
Mortadella;Lyoner|300|i
Chorizo|430|i
Ente;Entenbrust|240|i
Gans;Gänsebraten|340|i
Lamm;Lammfleisch|260|i
Lachs|208|i
Thunfisch|130|i
Garnelen;Shrimps|95|i
Forelle|120|i
Hering;Matjes|250|i
Schweineschmalz;Schmalz|890|i
Butter|741|m f
Käse;Gouda|356|m f
Emmentaler;Bergkäse|390|m f
Parmesan|400|m
Mozzarella|280|m
Camembert;Brie|300|m f
Feta;Schafskäse|265|m
Cheddar|405|m
Frischkäse;Philadelphia|250|m f
Joghurt;Naturjoghurt|61|m f
Fruchtjoghurt|95|m f
Griechischer Joghurt|120|m f
Quark;Magerquark|67|m f
Skyr|63|m f
Sahne;Schlagsahne|288|m
Schmand|240|m
Saure Sahne|115|m
Crème fraîche;Creme fraiche|300|m
Mascarpone|430|m
Ricotta|170|m
Hüttenkäse;Körniger Frischkäse|100|m f
Buttermilch|37|m t
Milchpulver|500|m
Blauschimmelkäse;Gorgonzola|355|m
Raclette;Raclettekäse|360|m
Butterkäse;Scheibenkäse|340|m f
Brötchen;Semmel|270|f
Toast;Toastbrot|265|f
Brot;Mischbrot;Graubrot|230|f
Vollkornbrot;Schwarzbrot|210|f
Brezel;Breze;Brezn;Laugenbrezel|250|f k
Knäckebrot|350|f
Müsli|370|f
Haferflocken;Porridge|370|f
Cornflakes|375|f
Schokomüsli;Knuspermüsli|440|f
Chips;Kartoffelchips;Pringles|540|k
Erdnussflips;Flips|510|k
Nachos;Tortillachips;Doritos|490|k
Salzstangen|390|k
Cracker;TUC|490|k
Erdnuss;Erdnüsse|590|k n
Mandel;Mandeln|580|k n
Walnuss;Walnüsse|654|k n
Haselnuss;Haselnüsse|640|k n
Cashew;Cashewkerne;Cashews|570|k n
Pistazie;Pistazien|570|k n
Macadamia;Macadamianuss|720|k n
Paranuss|660|k n
Pekannuss|690|k n
Studentenfutter|480|k n
Sonnenblumenkerne|585|k n
Kürbiskerne|560|k n
Pinienkerne|675|k n
Chiasamen|445|n
Leinsamen|490|n
Erdnussbutter|595|n f
Reiswaffel|385|k
Proteinriegel;Müsliriegel|390|k s
Olivenöl;Öl;Sonnenblumenöl;Rapsöl|884|l
Kokosöl|890|l
Margarine|720|l f
Mayonnaise;Mayo|700|l
Ketchup|105|l
Senf|100|l
Remoulade|480|l
Pesto|450|l
Hummus|240|l
Sojasoße;Sojasauce|60|l
Mehl|345|l
Tofu|125|l`,
film:`Avengers: Endgame;Endgame;Avengers 4|2943000000|h x
Avatar;Avatar 1;Avatar – Aufbruch nach Pandora|2924000000|y x
Spider-Man: Brand New Day;Brand New Day;Spiderman 4|2541000000|h x n
Avatar: The Way of Water;Avatar 2;The Way of Water|2323000000|y x n
Titanic|2223000000|v
Star Wars: Das Erwachen der Macht;Star Wars 7;Das Erwachen der Macht;Star Wars Episode 7;Star Wars|2056000000|y x
Avengers: Infinity War;Infinity War;Avengers 3|2048000000|h x
Ne Zha 2|2004000000|a n
Spider-Man: No Way Home;No Way Home;Spiderman;Spider-Man|1921000000|h x n
Zoomania 2;Zootopia 2|1870000000|a n
Die Odyssee;The Odyssey;Odyssey|1813000000|y x n
Avengers: Doomsday;Doomsday|1710000000|h x n
Alles steht Kopf 2;Inside Out 2|1699000000|a n
Jurassic World|1671000000|y x
Der König der Löwen (2019);König der Löwen;König der Löwen Realfilm|1662000000|a
Avengers;The Avengers;Marvel's The Avengers|1515000000|h x
Fast & Furious 7;Fast and Furious 7;Furious 7;Fast and Furious|1510000000|x
Avatar: Fire and Ash;Avatar 3;Fire and Ash|1490000000|y x n
Top Gun: Maverick;Top Gun 2;Maverick|1452000000|x n
Die Eiskönigin 2;Frozen 2;Eiskönigin 2|1452000000|a
Barbie|1448000000|n
Avengers: Age of Ultron;Age of Ultron;Avengers 2|1395000000|h x
Der Super Mario Bros. Film;Super Mario;Super Mario Film;Super Mario Bros;Mario|1367000000|a n
Deadpool & Wolverine;Deadpool 3;Deadpool und Wolverine|1338000000|h x n
Black Panther|1334000000|h x
Star Wars: Die letzten Jedi;Star Wars 8;Die letzten Jedi|1323000000|y x
Jurassic World: Das gefallene Königreich;Jurassic World 2|1312000000|y x
Harry Potter und die Heiligtümer des Todes: Teil 2;Harry Potter 7;Harry Potter 8;Harry Potter;Heiligtümer des Todes;Heiligtümer des Todes 2|1312000000|y
Die Eiskönigin;Frozen;Eiskönigin|1269000000|a
Die Schöne und das Biest|1260000000|y
Die Unglaublichen 2;Incredibles 2|1243000000|a h
Iron Man 3|1215000000|h x
Fast & Furious 8;Fast and Furious 8|1198000000|x
Minions|1157000000|a
Captain America: Civil War;The First Avenger: Civil War;Civil War|1152000000|h x
Toy Story 5|1150000000|a n
Aquaman|1149000000|h x
Spider-Man: Far From Home;Far From Home|1137000000|h x
Captain Marvel|1130000000|h x
Der Herr der Ringe: Die Rückkehr des Königs;Herr der Ringe 3;Die Rückkehr des Königs;Herr der Ringe|1126000000|y x
Transformers 3|1124000000|y x
Skyfall;James Bond;James Bond Skyfall|1111000000|x
Transformers 4;Transformers: Ära des Untergangs;Transformers|1104000000|y x
The Dark Knight Rises;Batman 3|1082000000|h x
Joker|1079000000|h
Toy Story 4|1071000000|a
Star Wars: Der Aufstieg Skywalkers;Star Wars 9;Der Aufstieg Skywalkers|1070000000|y x
Toy Story 3;Toy Story|1069000000|a
Fluch der Karibik 2|1065000000|y x
Vaiana 2;Moana 2|1059000000|a n
Jurassic Park|1059000000|y x v
Rogue One;Rogue One: A Star Wars Story|1055000000|y x
Star Wars: Die dunkle Bedrohung;Star Wars 1;Die dunkle Bedrohung|1047000000|y x v
Fluch der Karibik 4|1046000000|y x
Aladdin;Aladdin 2019|1042000000|y
Lilo & Stitch;Lilo und Stitch|1038000000|y n
Ich – Einfach unverbesserlich 3;Einfach unverbesserlich 3|1035000000|a
Alice im Wunderland|1026000000|y
Findet Dorie|1025000000|a
Michael;Michael Jackson Film|1029000000|n
Zoomania;Zootopia|1019000000|a
Der Hobbit: Eine unerwartete Reise;Der Hobbit;Hobbit;Der Hobbit 1|1015000000|y x
Der Super Mario Galaxy Film;Super Mario Galaxy;Super Mario 2|1013000000|a n
The Dark Knight;Batman;Dark Knight;Batman 2|1010000000|h x
Jurassic World: Ein neues Zeitalter;Jurassic World 3|1004000000|y x n
Der König der Löwen (1994);König der Löwen Original;König der Löwen Zeichentrick;König der Löwen|988000000|a v
Ich – Einfach unverbesserlich 4;Einfach unverbesserlich 4|987000000|a n
Oppenheimer|986000000|n
Ich – Einfach unverbesserlich 2;Einfach unverbesserlich 2|975000000|a
Harry Potter und der Stein der Weisen;Harry Potter 1;Stein der Weisen|967000000|y
Jumanji: Willkommen im Dschungel;Jumanji 2|962000000|y x
Ein Minecraft Film;Minecraft;Minecraft Film|960000000|y x n
Fluch der Karibik 3|960000000|y x
Der Hobbit: Smaugs Einöde;Der Hobbit 2;Hobbit 2|959000000|y x
Doctor Strange 2;Doctor Strange in the Multiverse of Madness|956000000|h x n
The Jungle Book;Das Dschungelbuch;Dschungelbuch|951000000|y
Harry Potter und die Heiligtümer des Todes: Teil 1;Heiligtümer des Todes 1|944000000|y
Minions 2|942000000|a n
Der Hobbit 3;Der Hobbit: Die Schlacht der fünf Heere;Hobbit 3|940000000|y x
Harry Potter und der Orden des Phönix;Harry Potter 5;Orden des Phönix|937000000|y
Findet Nemo;Nemo|936000000|a
Shrek 2|934000000|a
Der Herr der Ringe: Die zwei Türme;Herr der Ringe 2;Die zwei Türme|927000000|y x
Harry Potter und der Halbblutprinz;Harry Potter 6;Halbblutprinz|926000000|y
Star Wars: Die Rache der Sith;Star Wars 3;Die Rache der Sith|903000000|y x
Der Herr der Ringe: Die Gefährten;Herr der Ringe 1;Die Gefährten|902000000|y x
Spider-Man 3;Spiderman 3|896000000|h x
Harry Potter und der Feuerkelch;Harry Potter 4;Feuerkelch|887000000|y
Ice Age 3|887000000|a
Pets|886000000|a
Spider-Man: Homecoming;Homecoming|884000000|h x
Ice Age 4;Ice Age|880000000|a
Bohemian Rhapsody|879000000|z
Spectre;James Bond Spectre|879000000|x
Harry Potter und die Kammer des Schreckens;Harry Potter 2;Kammer des Schreckens|877000000|y
Batman v Superman;Batman vs Superman|874000000|h x
Jurassic World: Die Wiedergeburt;Jurassic World 4|872000000|y x n
Guardians of the Galaxy 2|869000000|h x
Die Tribute von Panem 2;Tribute von Panem;Catching Fire;Die Tribute von Panem;Hunger Games|865000000|y x
Black Panther 2;Wakanda Forever|859000000|h x n
Venom|856000000|h x
Thor 3;Thor: Tag der Entscheidung;Thor|855000000|h x
Inside Out;Alles steht Kopf|859000000|a
Guardians of the Galaxy 3|845000000|h x n
Inception|839000000|y x
Transformers 2|836000000|y x
Twilight: Breaking Dawn 2;Twilight;Breaking Dawn|829000000|y
Spider-Man 1;Spider-Man (2002);Spiderman 1|825000000|h x
Wonder Woman|824000000|h x
Independence Day|817000000|y x v
Coco|814000000|a
Phantastische Tierwesen|814000000|y
Shrek 3;Shrek|813000000|a
E.T.;E.T. – Der Außerirdische;ET|797000000|y v
Harry Potter und der Gefangene von Askaban;Harry Potter 3;Gefangene von Askaban|797000000|y
Mission: Impossible 6;Mission Impossible;Mission Impossible Fallout|791000000|x
Indiana Jones 4;Indiana Jones|790000000|x
Spider-Man 2;Spiderman 2|789000000|h x
Fast & Furious 6;Fast and Furious 6|788000000|x
Deadpool 2|786000000|h x
Deadpool|783000000|h x
Krieg der Sterne;Star Wars 4;Star Wars: Eine neue Hoffnung|775000000|y x v
Keine Zeit zu sterben;No Time to Die|774000000|x n
Guardians of the Galaxy|773000000|h x
The Batman|772000000|h x n
Thor 4;Thor: Love and Thunder|761000000|h x n
Der Da Vinci Code;Da Vinci Code;Sakrileg|760000000|z
Wicked|756000000|y n
Madagascar 3;Madagascar|747000000|a
X-Men: Zukunft ist Vergangenheit;X-Men|746000000|h x
Matrix Reloaded;Matrix 2|741000000|y x
Oben|735000000|a
Interstellar|730000000|y
Fast & Furious 9;Fast and Furious 9|726000000|x n
Captain America 2;The Return of the First Avenger;Captain America|714000000|h x
Dune 2;Dune: Part Two|714000000|y x n
Transformers 1|709000000|y x
Fast X;Fast and Furious 10;Fast & Furious 10|704000000|x n
Es|704000000|z
Der Teufel trägt Prada 2|694000000|n
Vaiana;Moana|687000000|a
Der Astronaut – Project Hail Mary;Project Hail Mary|686000000|y n
Forrest Gump|678000000|v
Doctor Strange|678000000|h x
Man of Steel|670000000|h x
Ice Age 2|667000000|a
Kung Fu Panda 2;Kung Fu Panda|665000000|a
Fluch der Karibik;Fluch der Karibik 1;Pirates of the Caribbean|654000000|y x
Kung Fu Panda 1|632000000|a
Wonka|634000000|y n
F1;F1 – Der Film|630000000|x n
Fast & Furious 5;Fast and Furious 5|626000000|x
Ratatouille|624000000|a
Iron Man 2|624000000|h x
Logan|619000000|h x
Superman;Superman 2025|616000000|h x n
Casino Royale|616000000|x
Mamma Mia|694000000|z
Die Passion Christi|612000000|z
Die Tribute von Panem: Der Tag bricht an|599000000|y n
Mission: Impossible 8|599000000|x n
Rapunzel;Rapunzel – Neu verföhnt|592000000|a
Men in Black|589000000|y x v
Iron Man|585000000|h x
Die Monster AG;Monster AG|579000000|a
Fifty Shades of Grey;50 Shades of Grey|570000000|z
Godzilla x Kong;Godzilla|572000000|y x n
Kong: Skull Island;Kong|568000000|y x
King Kong|556000000|y x
Ted|549000000|z
Star Wars: Das Imperium schlägt zurück;Star Wars 5;Das Imperium schlägt zurück|538000000|y x v
Die Simpsons;Die Simpsons – Der Film;Simpsons|536000000|a
WALL-E;Wall E|533000000|a
Madagascar 1|533000000|a
Dunkirk|530000000|x
Terminator 2|520000000|y x v
Shrek 1|488000000|a
Der Soldat James Ryan;James Ryan|482000000|x v
Star Wars: Die Rückkehr der Jedi-Ritter;Star Wars 6;Die Rückkehr der Jedi-Ritter|475000000|y x v
Der weiße Hai;Weißer Hai|477000000|v
Kevin – Allein zu Haus;Kevin allein zu Haus;Kevin|476000000|v
La La Land|472000000|z
Hangover|467000000|z
Matrix|467000000|y x v
Gladiator|465000000|x
Pretty Woman|463000000|v
Cars|462000000|a
Gladiator 2|462000000|x n
Sonic 3;Sonic|492000000|a n
Django Unchained;Django|426000000|x
Ziemlich beste Freunde|426000000|z
Armageddon|554000000|y x v
The Sixth Sense;Sixth Sense|673000000|v
Ghost;Ghost – Nachricht von Sam|505000000|v
Der Exorzist;Exorzist|441000000|v
John Wick 4;John Wick|440000000|x n
The Wolf of Wall Street;Wolf of Wall Street|407000000|z
Dune;Dune 1|407000000|y x n
Chihiros Reise ins Zauberland;Chihiros Reise|395000000|a
Zurück in die Zukunft|381000000|y v
Toy Story 1|374000000|a v
Conjuring|319000000|z
The Nun|366000000|z
Tenet|365000000|y x n
Top Gun|357000000|x v
Schindlers Liste|322000000|v
Ghostbusters|295000000|y v
Parasite|262000000|z
Der Pate|250000000|v
Dirty Dancing|214000000|v
Pulp Fiction|213000000|v
Grease|396000000|v
Rocky|225000000|v
Dune 3;Dune: Part Three|373000000|y x n
Minions 3;Minions & Monsters|532000000|a n
Die Mumie|417000000|y x v
Die Maske|352000000|v
Speed|350000000|x v
Stirb langsam 3|366000000|x v
Stirb langsam|141000000|x v
Mrs. Doubtfire;Mrs Doubtfire|441000000|v`,
stadion:`Signal Iduna Park;Westfalenstadion;Dortmund;BVB-Stadion|81365|d e b
Allianz Arena;München;Bayern-Stadion|75024|d e b
Olympiastadion Berlin;Olympiastadion;Berlin;Hertha|74475|d e
Olympiastadion München|63118|d e
Veltins-Arena;Arena auf Schalke;Schalke;Gelsenkirchen|62271|d e
MHP Arena;Stuttgart;Mercedes-Benz-Arena;Neckarstadion;Gottlieb-Daimler-Stadion|60058|d e b
Deutsche Bank Park;Waldstadion;Commerzbank-Arena;Frankfurt|59500|d e b
Volksparkstadion;Hamburg;HSV-Stadion;HSV|57000|d e b
Merkur Spiel-Arena;Düsseldorf;Esprit Arena|54600|d e
Borussia-Park;Gladbach;Mönchengladbach|54022|d e b
Max-Morlock-Stadion;Nürnberg;Frankenstadion;Grundig-Stadion|50000|d e
Rhein-Energie-Stadion;Köln;Müngersdorfer Stadion|49698|d e b
Fritz-Walter-Stadion;Kaiserslautern;Betzenberg;Betze|49327|d e
Heinz-von-Heiden-Arena;Hannover;Niedersachsenstadion;HDI-Arena|49000|d e
Red Bull Arena Leipzig;Leipzig;Red-Bull-Arena;Zentralstadion|47800|d e b
Weserstadion;Bremen|42100|d e b
Europa-Park-Stadion;Freiburg|34700|d e b
Wildparkstadion;Karlsruhe|34140|d e
Mewa Arena;Mainz;Opel Arena|34034|d e b
Tivoli;Aachen|32960|d e
Rudolf-Harbig-Stadion;Dresden|32066|d e
MSV-Arena;Duisburg|31514|d e
WWK Arena;Augsburg;WWK-Arena|30660|d e b
BayArena;Leverkusen|30210|d e b
PreZero Arena;Hoffenheim;Sinsheim;Rhein-Neckar-Arena|30150|d e b
Avnet Arena;Magdeburg|30098|d e
Volkswagen Arena;Wolfsburg;VW-Arena|30000|d e
Millerntor-Stadion;Millerntor;St. Pauli|29546|d e
Ostseestadion;Rostock|29000|d e
Ruhrstadion;Bochum;Vonovia Ruhrstadion|27599|d e
Bielefelder Alm;Schüco-Arena;Bielefeld;Alm|27300|d e
Dreisamstadion|24000|d e
Eintracht-Stadion;Braunschweig|23325|d e
Stadion der Freundschaft;Cottbus|22528|d e
Alte Försterei;An der Alten Försterei;Union Berlin|22012|d e b
Stadion an der Hafenstraße;Essen|20650|d e
Bieberer Berg;Offenbach|20500|d e
Grotenburg;Krefeld|20200|d e
Camp Nou;Barcelona;Nou Camp;Spotify Camp Nou|99354|e s
Santiago Bernabéu;Bernabeu;Real Madrid;Estadio Santiago Bernabeu;Madrid|83186|e s
Metropolitano;Wanda Metropolitano;Atletico Madrid|70813|e s
La Cartuja|71374|e s
Benito Villamarín;Betis|60721|e s
San Mamés;Bilbao|53332|e s
Mestalla;Valencia|49430|e s
Sánchez Pizjuán;Sevilla|42714|e s
Olympiastadion Barcelona;Montjuic|55926|e s
Anoeta;San Sebastian|42247|e s
Wembley;Wembley-Stadion;London|90000|e g
Twickenham|82000|e g
Old Trafford;Manchester United;Manchester|74244|e g
London Stadium;West Ham|68013|e g
Tottenham Hotspur Stadium;Tottenham|62850|e g
Etihad Stadium;Manchester City;Etihad|61470|e g
Anfield;Liverpool;Anfield Road|61276|e g
Emirates Stadium;Arsenal;Emirates|60704|e g
St. James' Park;Newcastle|52719|e g
Hill Dickinson Stadium;Everton;Goodison Park|52769|e g
Stadium of Light;Sunderland|48095|e g
Villa Park;Aston Villa|43205|e g
Stamford Bridge;Chelsea|40341|e g
Elland Road;Leeds|37645|e g
Selhurst Park;Crystal Palace|25486|e g
Craven Cottage;Fulham|29600|e g
Principality Stadium;Millennium Stadium;Cardiff|73952|e
Celtic Park;Celtic Glasgow|60411|e
Ibrox;Rangers;Ibrox Stadium|51700|e
Hampden Park|52032|e
Murrayfield|67144|e
Croke Park|69100|e
San Siro;Giuseppe-Meazza-Stadion;Mailand;Giuseppe Meazza|75817|e i
Stadio Olimpico;Olympiastadion Rom;Rom|70634|e i
San Nicola;Bari|58248|e i
Diego Armando Maradona;Neapel;San Paolo|54732|e i
Juventus Stadium;Allianz Stadium;Turin;Juventus|41507|e i
Stade de France;Paris|81338|e f
Stade Vélodrome;Marseille;Velodrome|67394|e f
Groupama Stadium;Lyon|59186|e f
Parc des Princes;Prinzenpark;Prinzenparkstadion;PSG;Paris Saint-Germain|48229|e f
Stade Pierre-Mauroy;Lille|50157|e f
Johan-Cruijff-Arena;Amsterdam;Amsterdam Arena;Ajax|55445|e
De Kuip;Feyenoord;Rotterdam|47500|e
Estádio da Luz;Benfica;Lissabon|68100|e
Estádio José Alvalade;Sporting Lissabon|52095|e
Estádio do Dragão;Porto|50033|e
Luschniki;Luzhniki;Moskau;Olympiastadion Luschniki|81000|e
Krestowski-Stadion;Sankt Petersburg;Zenit|63145|e
Atatürk-Olympiastadion;Istanbul|77563|e
Galatasaray;Türk Telekom Stadion;Rams Park;Ali Sami Yen|53978|e
Besiktas;Vodafone Park|42590|e
Fenerbahce;Sükrü-Saracoglu-Stadion|47834|e
Olympiastadion Kiew;Kiew|70050|e
Donbass Arena;Donezk|52187|e
Olympiastadion Athen;Athen|69618|e
Puskás Aréna;Budapest|67155|e
Nationalstadion Warschau;Warschau|58580|e
Ernst-Happel-Stadion;Wien;Prater-Stadion;Praterstadion|50865|e
St. Jakob-Park;Basel|38512|e
Red Bull Arena Salzburg;Salzburg|30188|e
Marakana Belgrad;Roter Stern Belgrad;Belgrad|53000|e
König-Baudouin-Stadion;Brüssel;Heysel|50024|e
Michigan Stadium;Big House|107601|w u
AT&T Stadium;Dallas Cowboys;Dallas|80000|w u
MetLife Stadium;New York;Giants Stadium|82500|w u
SoFi Stadium;Los Angeles|70240|w u
Rose Bowl|89702|w u
Arrowhead Stadium;Kansas City|76416|w u
Lambeau Field;Green Bay|81441|w u
Mercedes-Benz Stadium;Atlanta|71000|w u
Hard Rock Stadium;Miami|65326|w u
Levi's Stadium;San Francisco|68500|w u
Soldier Field;Chicago|61500|w u
Gillette Stadium;Boston;New England Patriots|65878|w u
Lincoln Financial Field;Philadelphia|69796|w u
Lumen Field;Seattle|68740|w u
Allegiant Stadium;Las Vegas|65000|w u
Aztekenstadion;Azteca;Estadio Azteca;Mexiko-Stadt;Aztekenstadium|87523|w
Maracanã;Maracana;Rio de Janeiro|78838|w
Monumental;River Plate;Buenos Aires|85018|w
La Bombonera;Bombonera;Boca Juniors|54000|w
Melbourne Cricket Ground;Melbourne|100024|w
Narendra-Modi-Stadion;Narendra Modi Stadium;Ahmedabad|132000|w
Stadion Erster Mai;Rungrado;Stadion Erster Mai Pjöngjang;Pjöngjang|114000|w
Soccer City;FNB Stadium;Johannesburg|94736|w
Lusail-Stadion;Lusail;Katar|88966|w
Nationalstadion Peking;Vogelnest;Peking|80000|w
Nationalstadion Tokio;Tokio|67750|w`,
insel:`Grönland|2166000|w
Neuguinea|786000|w
Borneo|743000|w s
Madagaskar|587000|w
Baffininsel|507000|w
Sumatra|473000|w s
Honshu;Honschu;Japan|228000|w s
Großbritannien;England|209000|e
Java|129000|w s
Sulawesi|174000|w s
Südinsel Neuseeland;Neuseeland Südinsel;Neuseeland|150000|w
Nordinsel Neuseeland|114000|w
Luzon;Philippinen|110000|w s
Kuba|105000|w k
Island|103000|e
Irland|84400|e
Hispaniola;Dominikanische Republik;Haiti;Dom Rep|76200|w k
Neufundland|109000|w
Tasmanien|64500|w
Hokkaido|77980|w s
Sri Lanka|65600|w s u
Taiwan|36000|w s
Hainan|33900|w s
Sizilien|25700|e t u i
Sardinien|24000|e t u i
Jamaika|11000|w k u
Puerto Rico|8900|w k u
Hawaii;Big Island|10430|w u
Zypern|9250|e t u
Korsika|8700|e t u
Kreta|8300|e t u g
Seeland|7030|e
Bali|5780|w s u
Mallorca|3640|e t u p
Teneriffa|2030|w u p
Fuerteventura|1660|w u p
Gran Canaria|1560|w u p
Lanzarote|846|w u p
La Palma|708|w u p
La Gomera|370|w u p
El Hierro|269|w u p
Menorca|696|e t u p
Ibiza|572|e t u p
Formentera|83|e t u p
Mauritius|1865|w u
Rhodos|1400|e t u g
Euböa|3680|e t g
Lesbos|1630|e t g
Korfu|585|e t u g
Kos|290|e t u g
Zakynthos;Zante|406|e t u g
Kefalonia|773|e t u g
Naxos|430|e t u g
Samos|477|e t u g
Paros|196|e t u g
Mykonos|85|e t u g
Santorin;Santorini;Thira|76|e t u g
Karpathos|301|e t g
Chios|842|e t g
Thassos|380|e t g u
Madeira|741|w u
Azoren;São Miguel|745|w u
Malta|246|e t u
Gozo|67|e t u
Elba|224|e t u i
Ischia|46|e t u i
Capri|10|e t u i
Krk|405|e t u
Cres|405|e t
Brac;Brač|395|e t u
Hvar|297|e t u
Djerba|514|t u w
Gotland|2994|e
Öland|1342|e
Bornholm|588|e
Fünen;Fyn|2985|e
Åland|685|e
Isle of Man;Man|572|e
Isle of Wight|380|e
Jersey|118|e
Guernsey|65|e
Skye|1656|e
Rügen|926|e d u
Usedom|445|e d u
Fehmarn|185|e d u
Sylt|99|e d u
Föhr|83|e d u
Pellworm|37|e d
Poel|36|e d
Borkum|31|e d u
Norderney|26|e d u
Amrum|20|e d u
Langeoog|20|e d u
Spiekeroog|18|e d u
Juist|16|e d u
Hiddensee|19|e d u
Baltrum|6.5|e d u
Wangerooge|8|e d u
Neuwerk|3|e d
Helgoland|1|e d u
Reichenau|4.3|e d
Herrenchiemsee;Herreninsel|2.4|e d
Mainau|0.45|e d u
Fraueninsel;Frauenchiemsee|0.12|e d
Lindau|0.68|e d u
Texel|161|e u
Sansibar;Zanzibar|1666|w u
La Réunion;Réunion;Reunion|2512|w u
Mahé;Seychellen|157|w u
Barbados|431|w k u
Trinidad|4770|w k
Guadeloupe|1628|w k u
Martinique|1128|w k u
St. Lucia|617|w k u
Aruba|180|w k u
Curaçao;Curacao|444|w k u
Tobago|300|w k u
Grenada|312|w k u
Cozumel|478|w k u
Saint Martin;Sint Maarten;St. Martin|87|w k u
Phuket|543|w s u
Koh Samui;Ko Samui|229|w s u
Lombok|4725|w s u
Phú Quốc;Phu Quoc|574|w s u
Singapur|720|w s u
Penang|295|w s u
Langkawi|363|w s u
Tahiti|1042|w u
Maui|1883|w u
Oahu|1545|w u
Fidschi;Viti Levu|10388|w u
Bora Bora|30|w u
Osterinsel|164|w
Manhattan|59|w
Long Island|3630|w
Alcatraz|0.09|w
Sal|216|w u
Boa Vista|620|w u
Spitzbergen|37670|e
Feuerland|47990|w
Galapagos;Isabela|4590|w`,
stadt:`Berlin|3700577|o
Hamburg|1869473|n
München|1505036|s b
Köln|1025523|w h
Frankfurt am Main;Frankfurt|760656|m
Düsseldorf|619444|w h
Leipzig|615932|o
Stuttgart|609365|s
Dortmund|600880|w r
Bremen|588413|n
Essen|573618|w r
Dresden|562764|o
Nürnberg|531159|s b
Hannover|522803|n
Duisburg|500810|w r h
Bochum|358880|w r
Wuppertal|357243|w
Bielefeld|331419|w
Bonn|323587|w h
Mannheim|319536|s h
Karlsruhe|309247|s h
Münster|306368|w
Augsburg|301786|s b
Wiesbaden|288584|m h
Mönchengladbach;Gladbach|267176|w
Gelsenkirchen|266199|w r
Aachen|263703|w
Braunschweig|252811|n
Kiel|251842|n
Chemnitz|247252|o
Magdeburg|244499|o
Freiburg im Breisgau;Freiburg|238299|s
Krefeld|230738|w h
Halle (Saale);Halle|226186|o
Mainz|223888|m h
Erfurt|217159|o
Lübeck|217061|n
Oberhausen|213178|w r
Rostock|204929|o n
Kassel|196799|m
Hagen|189983|w r
Potsdam|185137|o
Saarbrücken|182859|m
Hamm|179108|w r
Oldenburg|177355|n
Ludwigshafen am Rhein;Ludwigshafen|177055|m h
Mülheim an der Ruhr;Mülheim|171674|w r
Leverkusen|168299|w h
Darmstadt|168253|m
Osnabrück|166257|n
Solingen|164621|w
Herne|156266|w r
Heidelberg|156092|s
Paderborn|155906|w
Neuss|153767|w h
Regensburg|151517|s b
Ingolstadt|140799|s b
Pforzheim|134422|s
Würzburg|133753|s b
Offenbach am Main;Offenbach|133195|m
Heilbronn|132516|s
Fürth|131344|s b
Göttingen|130521|n
Ulm|130288|s
Wolfsburg|129813|n
Reutlingen|119040|s
Bremerhaven|118502|n
Bottrop|118482|w r
Erlangen|116450|s b
Recklinghausen|114851|w r
Remscheid|113333|w
Koblenz|113020|m h
Bergisch Gladbach|111174|w
Jena|109353|o
Trier|105054|m
Salzgitter|104433|n
Siegen|102450|w
Moers|101298|w r
Kaiserslautern|100247|m
Passau||x
Landshut||x
Rosenheim||x
Bayreuth||x
Bamberg||x
Kempten||x
Aschaffenburg||x
Schweinfurt||x
Straubing||x
Deggendorf||x
Hof||x
Coburg||x
Ansbach||x
Memmingen||x
Amberg||x
Weiden||x
Neu-Ulm||x
Hanau||x
Cottbus||x
Schwerin||x
Zwickau||x
Gera||x
Plauen||x
Görlitz||x
Stralsund||x
Greifswald||x
Wismar||x
Flensburg||x
Neumünster||x
Lüneburg||x
Celle||x
Hildesheim||x
Emden||x
Wilhelmshaven||x
Gießen||x
Marburg||x
Fulda||x
Worms||x
Konstanz||x
Ludwigsburg||x
Esslingen||x
Tübingen||x
Villingen-Schwenningen||x
Friedrichshafen||x
Ravensburg||x
Baden-Baden||x
Weimar||x
Eisenach||x
Dessau||x
Gütersloh||x
Witten||x
Iserlohn||x
Düren||x
Ratingen||x
Lünen||x
Marl||x
Velbert||x
Minden||x
Dorsten||x
Gladbeck||x`,
ziel:`Shanghai;Schanghai|8400|s
Istanbul|1740|e s
Buenos Aires|11910|m c
Mumbai;Bombay|6290|s
Mexiko-Stadt;Mexico City;Mexiko City|9730|m c
Peking;Beijing|7360|s c
Karatschi|5400|s
Tianjin|7460|s
Guangzhou;Kanton|8620|s
Delhi|5780|s
Moskau|1610|e c
Shenzhen|8720|s
Dhaka|7070|s c
Seoul|8130|s c
Sao Paulo|10250|m
Wuhan|8030|s
Lagos|5200|a
Jakarta|10790|s c
Tokio;Tokyo|8920|s c
New York;New York City;NYC|6380|m u
Dongguan|8660|s
Taipei|8950|s c
Kinshasa|6320|a c
Lima|11100|m c
Kairo|2890|a c
Bogota|9430|m c
London|930|e c
Chongqing|7640|s
Chengdu|7390|s
Bagdad|3260|s c
Nanjing|8170|s
Teheran|3510|s c
Nanchong|7510|s
Hongkong;Hong Kong|8750|s c
Xi’an|7400|s
Lahore|5350|s
Shenyang|7570|s
Hangzhou|8410|s
Rio de Janeiro;Rio|10010|m
Harbin|7380|s
Tai’an|7720|s
Suzhou|8340|s
Shantou|8810|s
Bangkok|8600|s c
Bengaluru|7130|s
Sankt Petersburg;St. Petersburg;Petersburg|1320|e
Santiago de Chile;Santiago|12520|m c
Kalkutta;Kolkata|7030|s
Sydney|16090|o
Rangun;Yangon|8050|s
Jinan|7670|s
Chennai|7300|s
Zhengzhou|7640|s
Melbourne|15970|o
Riad|4170|s c
Changchun|7480|s
Dalian|7730|s
Los Angeles;LA|9310|m u
Chittagong|7280|s
Alexandria|2720|a
Busan|8460|s
Abidjan|5480|a
Kano|4530|a
Yokohama|8940|s
Ibadan|5090|a
Singapur|9920|s c
Ankara|2040|s c
Ho-Chi-Minh-Stadt;Saigon;Ho Chi Minh City|9270|s
Kapstadt|9620|a c
Madrid|1870|e p c
Pjöngjang|7930|s c
Casablanca|2690|a
Durban|9320|a
Kabul|4780|s c
Caracas|8430|m c
Dubai|4640|s
Dschidda|4090|s
Kiew;Kyiv|1200|e c
Luanda|6820|a c
Quezon City|9870|s
Addis Abeba|5350|a c
Nairobi|6370|a c
Chicago|7090|m u
Salvador|8810|m
Daressalam;Dar es Salaam|7040|a
Incheon|8120|s
Toronto|6470|m
Basrah|3710|s
Osaka|8820|s
Mogadischu|6340|a c
Daegu|8360|s
Faisalabad|5280|s
Izmir|1890|s
Dakar|5010|a c
Giza|2890|a
Fortaleza|7910|m
Cali|9700|m
Surabaya|11280|s
Belo Horizonte|9760|m
Rom|1180|e i c
Mashhad|4000|s
Brooklyn|6390|m u
Houston|8570|m u
Queens|6380|m u
Maracaibo|8730|m
Brasilia|9590|m c
Santo Domingo|7940|m c
Nagoya|8840|s
Brisbane|15680|o
Havanna|8360|m c
Paris|880|e c
Johannesburg|8870|a
Kowloon|8750|s
Almaty|4690|s
Medellin|9390|m
Taschkent|4300|s c
Algier|1930|a c
Khartum|4440|a c
Accra|5370|a c
Guayaquil|10420|m
Sanaa|4940|s c
Beirut|2720|s c
Perth|13580|o
Sapporo|8280|s
Bukarest|1290|e c
Camayenne|5370|a
Iztapalapa|9730|m
Conakry|5370|a c
Maracay|8500|m
Medan|9370|s
Rawalpindi|5110|s
Minsk|950|e c
Budapest|690|e c
Mosul|2930|s
Hamburg|260|e d
Curitiba|10570|m
Warschau|520|e c
Bandung|10900|s
Soweto|8870|a
Wien|520|e c
Rabat|2610|a c
Ecatepec de Morelos|9710|m
Barcelona|1500|e p
Pretoria|8820|a c
Aleppo|2600|s
Montréal|6000|m
Manila|9870|s c
Manaus|9170|m
Kaduna|4700|a
Phnom Penh|9090|s c
Damaskus|2790|s c
Philadelphia|6510|m u
Phoenix|9100|m u
Isfahan|3770|s
Harare|8010|a c
Kobe|8800|s
Bekasi|10800|s
Kaohsiung|9100|s
Stockholm|810|e c
Caloocan City|9860|s
Guadalajara|9860|m
Manhattan|6380|m u
Asunción|11030|m c
Recife|8130|m
Daejeon|8260|s
San Antonio|8780|m u
Kumasi|5280|a
Kota Bharu|9390|s
Kyoto|8800|s
Kuala Lumpur|9610|s c
Karaj|3470|s
Kathmandu|6400|s c
Palembang|10360|s
Multan|5270|s
Puebla|9710|m
Hanoi|8330|s c
Charkiw;Charkow|1610|e
Córdoba|11960|m
Tabriz|2990|s
Nowosibirsk|4390|s
Gwangju|8340|s
Bursa|1810|s
Belém|8290|m
Quito|10160|m c
San Diego|9400|m u
Fukuoka|8670|s
Antananarivo|8600|a c
Hyderabad|5450|s
The Bronx|6370|m u
Valencia|8530|m
Gujranwala|5300|s
Barranquilla|8920|m
Lubumbashi|7260|a
Porto Alegre|11110|m
Tangerang|10770|s
Santa Cruz de la Sierra|10700|m
Kampala|6070|a c
Jekaterinburg|3010|s
Khulna|7090|s
Douala|5400|a
Sharjah|4620|s
Mekka|4130|s
Makassar|11540|s
Juárez|8990|m
Kawasaki|8930|s
South Tangerang|10790|s
Tijuana|9410|m
Dallas|8380|m u
Medina|3820|s
Yaoundé|5410|a c
Bamako|4830|a c
Semarang|11100|s
Brazzaville|6320|a c
Nizhniy Novgorod|2010|e
Amman|2920|s c
Budta|10760|s
Belgrad|1000|e c
Montevideo|11820|m c
Lusaka|7690|a c
München|500|e d
Shiraz|4070|s
Adana|2430|s
Suwon|8150|s
León de los Aldama|9720|m
Mailand|840|e i
Port-au-Prince|8100|m c
Adelaide|15330|o
Peshawar|4980|s
Davao|10840|s
Mandalay|7600|s
Santiago de los Caballeros|7910|m
Omdurman|4430|a
Depok|10800|s
Saitama|8890|s
Maputo|8920|a c
Gustavo Adolfo Madero|9720|m
Rosario|11890|m
Goiânia|9750|m
Guarulhos|10240|m
Prag|280|e c
Batam|9950|s
Kopenhagen|360|e c
Sofia|1320|e c
Tripolis|2180|a c
Port Harcourt|5340|a
Hiroshima|8690|s
Zapopan|9850|m
Monterrey|9220|m
Samara|2440|e
Omsk|3830|s
Benin City|5180|a
Malingao|10760|s
Baku|3060|s c
Maiduguri|4520|a
Kasan|2330|e
Ciudad Nezahualcoyotl|9720|m
Eriwan;Jerewan|2720|s c
Ouagadougou|4660|a c
Yono|8890|s
Rostov-na-Donu|1960|e
Goyang-si|8110|s
Gaziantep|2530|s
Sendai|8720|s
Chelyabinsk|3100|s
Tiflis|2640|s c
Taichung|8990|s
Ufa|2770|e
Dnipro|1590|e
Seongnam-si|8150|s
Campinas|10220|m
San Jose|9130|m u
Donetsk|1790|e
Dublin|1320|e c
Calgary|7490|m
Brüssel|650|e c
Volgograd|2220|e
Nova Iguaçu|10010|m
Odessa;Odesa|1420|e
Kitakyushu|8670|s
Guatemala City|9630|m c
Birmingham|1030|e
Zaria|4630|a
Managua|9580|m c
Port Elizabeth|9690|a
Fès|2520|a
Köln|480|e d
Ulsan|8430|s
Neapel|1300|e i
Maceió|8340|m
Cartagena|9020|m
Sulţānah|3820|s
Monrovia|5590|a c
Kingston|8440|m c
Erbil|3000|s
Austin|8660|m u
Nay Pyi Taw|7790|s c
Chiba|8940|s
São Luís|8130|m
Sale|2610|a
Cochabamba|10850|m
Abobo|5480|a
Abū Ghurayb|3250|s
Qom|3550|s
Bishkek|4560|s c
Aba|5300|a
Klang|9610|s
Mendoza|12370|m
Konya|2200|s
Mbuji-Mayi|6590|a
Pikine|5000|a
Turin|930|e i
Jacksonville|7700|m u
San Francisco|9110|m u
Liverpool|1100|e
Tegucigalpa|9470|m c
Bucheon-si|8120|s
Columbus|6980|m u
Ulan Bator|6190|s
Takeo|9130|s
Ahvaz|3690|s
Arequipa|11110|m
Padang|9890|s
Marrakesch|2890|a
Denpasar;Bali|11570|s
Kampung Baru Subang|9600|s
Fort Worth|8410|m u
Indianapolis|7180|m u
Charlotte|7240|m u
Duque de Caxias|10000|m
Jos|4750|a
Ilorin|4960|a
Callao|11100|m
La Paz|10900|m
Ottawa|6130|m c
Barquisimeto|8630|m
Chihuahua|9260|m
Freetown|5460|a c
Johor Bahru|9900|s
Jerusalem|2900|s c
Bandar Lampung|10610|s
Bogor|10820|s
Mombasa|6760|a
Cebu City|10440|s
Maskat|4960|s c
Zaporizhia|1630|e
Marseille|1190|e
Zarqa|2920|s
Naucalpan de Juárez|9730|m
Çankaya|2040|s
Rahim Yar Khan|5330|s
Pasragad Branch|3390|s
Boumerdas|1920|a
Sakai|8830|s
San Miguel de Tucumán|11620|m
Cotonou|5230|a
Mérida|9010|m
Homs|2700|s
Niamey|4450|a c
Tainan|9060|s
Lodz|420|e
Dammam|4200|s
Kahrīz|3330|s
Natal|7930|m
Antalya|2200|s
Krakau|530|e
Da Nang|8920|s
Pietermaritzburg|9280|a
Lomé|5280|a c
Trujillo|10890|m
Malang|11330|s
Ciudad Guayana|8330|m
Kigali|6250|a c
Teresina|8290|m
São Bernardo do Campo|10260|m
Riga|840|e c
Amsterdam|580|e c
Oyo|5040|a
Quetta|4970|s
Nottingham|980|e
Campo Grande|10420|m
Ashgabat|3800|s c
Muzaffarābād|5080|s
Bağcılar|1730|s
As Sulaymānīyah|3140|s
San Luis Potosí|9580|m
Aguascalientes|9680|m
Cúcuta|9040|m
N'Djamena|4500|a c
Lemberg;Lwiw|800|e
Hermosillo|9460|m
Edmonton|7240|m
Jeonju|8290|s
Saltillo|9280|m
Pekanbaru|9830|s
Sevilla|2260|e p
Jaboatão|8150|m
Shizuoka|8920|s
Santo Domingo Oeste|7950|m
Rājshāhi|6900|s
Zagreb|770|e c
Sarajevo|1030|e c
Tunis|1760|a c
Sheffield|1000|e
Seattle|8120|m u
Denver|8170|m u
El Paso|8980|m u
Dushanbe|4460|s c
Detroit|6790|m u
Saragossa;Zaragoza|1620|e p
Mississauga|6500|m
Boston|6080|m u
Athen|1800|e c
Nouakchott|4600|a c
Memphis|7790|m u
Frankfurt;Frankfurt am Main|420|e d
Palermo|1600|e i
Colombo|7820|s c
Lilongwe|7650|a c
North York|6470|m
Chisinau;Kischinau|1260|e c
Breslau|300|e
Portland|8340|m u
Winnipeg|6900|m
Oklahoma City|8180|m u
Cancun|8820|m
Djibouti|5270|a c
Las Vegas|8970|m u
Baltimore|6650|m u
Bristol|1100|e
Abu Dhabi|4640|s c
Washington;Washington D.C.|6710|m u c
Islamabad|5100|s c
Milwaukee|7000|m u
Vancouver|7980|m
Scarborough|6460|m
Rotterdam|610|e
Essen|450|e d
Glasgow|1200|e
Gold Coast|15750|o
Abuja|4860|a c
Stuttgart|510|e d
Dortmund|420|e d
Genua|960|e i
Oslo|840|e c
Libreville|5810|a c
Düsseldorf|480|e d
Göteborg|580|e
Posen|240|e
Malaga|2240|e p
Asmara|4710|a c
Albuquerque|8680|m u
Helsinki|1110|e c
Pristina|1240|e c
Bremen|320|e d
Bangui|5380|a c
Vilnius|820|e c
Tucson|9160|m u
Nashville|7510|m u
Québec|5770|m
San Salvador|9630|m c
Macau|8720|s c
Fresno|9110|m u
Hamilton|6530|m
Lissabon|2310|e c
Hannover|250|e d
Leicester|980|e
Leipzig|150|e d
Duisburg|470|e d
Nürnberg|380|e d
Sacramento|8990|m u
Dresden|160|e d
Homyel'|1190|e
Kansas City|7700|m u
Skopje|1320|e c
Den Haag|620|e
Long Beach|9340|m u
Lyon|980|e
Mesa|9090|m u
Staten Island|6400|m u
Edinburgh|1140|e
Atlanta|7580|m u
Bloemfontein|9160|a c
Danzig;Gdansk|400|e
Antwerpen|630|e
Colorado Springs|8240|m u
Leeds|1010|e
Virginia Beach|6810|m u
Raleigh|7060|m u
Juba|5560|a c
Cardiff|1140|e
Omaha|7580|m u
Miami|7990|m u
Murcia|1970|e p
Brampton|6500|m
Toulouse|1330|e
Tel Aviv|2850|s
Bratislava|550|e c
Oakland|9100|m u
San Juan|7690|m c
Auckland|17750|o
Minneapolis|7120|m u
Panamá|9410|m c
Stettin|130|e
Tulsa|8030|m u
Palma de Mallorca;Palma;Mallorca|1660|e p
Manchester|1050|e
Tallinn|1040|e c
Wichita|7970|m u
New Orleans|8240|m u
Arlington|8400|m u
Cleveland|6780|m u
Bissau|5210|a c
Bochum|440|e d
Wellington|18140|o c
Las Palmas;Gran Canaria|3610|e p
Tirana|1340|e c
Kaunas|740|e
Bakersfield|9210|m u
Stoke-on-Trent|1050|e
Honolulu;Hawaii|11760|m u
Brno|430|e
Mahilyow|1140|e
Tampa|7950|m u
Canberra|16070|o c
Bydgoszcz|320|e
Bologna|910|e i
Christchurch|18190|o
Manukau City|17770|o
Wuppertal|450|e d
Lublin|640|e
Aurora|8160|m u
Coventry|1010|e
Bilbao|1590|e p
Thessaloníki|1510|e
Anaheim|9320|m u
Florenz|980|e i
Nur-Sultan|3880|s c
Doha|4390|s c
Vitebsk|1140|e
Zürich|670|e
Plowdiw|1430|e
Nizza|1080|e
Sunderland|1010|e
Santa Ana|9320|m u
San José|9630|m c
Alicante|1910|e p
Bielefeld|340|e d
Birkenhead|1100|e
Corpus Christi|8860|m u
Riverside|9280|m u
Islington|930|e
Reading|990|e
Iaşi|1180|e
Valladolid|1820|e p
Neu-Delhi;New Delhi;Delhi|5780|s c
Hrodna|710|e
Katowice|460|e
Cluj-Napoca|970|e
St. Louis|7500|m u
Timişoara|940|e
Lexington-Fayette|7220|m u
Kingston upon Hull|930|e
Preston|1080|e
Bonn|480|e d
Ostrava|450|e
Varna|1490|e
Cusco|10890|m
Newcastle|16060|o
Mannheim|480|e d
Newport|1120|e
Stockton|9040|m u
Pittsburgh|6760|m u
Craiova|1190|e
Constanţa|1450|e
Malmö|340|e
Brest|700|e
Swansea|1190|e
Bradford|1020|e
Anchorage|7280|m u
Vigo|2010|e p
Southend-on-Sea|870|e
Galaţi|1320|e
Wollongong|16120|o
Białystok|660|e
Catania|1680|e i
Utrecht|560|e
Karlsruhe|530|e d
Port Moresby|13680|o c
Logan City|15700|o
Gijón|1730|e p
Bari|1290|e i
Nantes|1220|e
Braşov|1170|e
Straßburg|590|e
Belfast|1290|e
Wiesbaden|450|e d
Ljubljana|720|e c
Orlando|7830|m u
Derby|1000|e
Münster|400|e d
Gelsenkirchen|450|e d
Windhoek|8360|a c
Aachen|540|e d
Mönchengladbach|500|e d
Plymouth|1240|e
Augsburg|490|e d
Luton|940|e
L'Hospitalet de Llobregat|1500|e p
Espoo|1100|e
Gdynia|410|e
Wolverhampton|1050|e
Niš|1200|e
Porto|2080|e
Montpellier|1220|e
Częstochowa|440|e
City of Westminster|930|e
Chemnitz|190|e d
Southampton|1030|e
A Coruña;La Coruna;Coruna|1900|e p
Braunschweig|200|e d
Blackpool|1100|e
Krefeld|490|e d
Århus|450|e
Košice|700|e
Sant Martí|1500|e p
Gasteiz / Vitoria|1610|e p
Georgetown|8170|m c
Granada|2160|e p
Porto-Novo|5210|a c
Halle|150|e d
Kiel|300|e d
Bordeaux|1330|e
Gent|690|e
Elche|1920|e p
Milton Keynes|960|e
Magdeburg|130|e d
Ploieşti|1250|e
Lille|740|e
Ciudad Lineal|1860|e p
Bexley|910|e
Nassau|7870|m c
Sosnowiec|470|e
Radom|540|e
Geelong|15960|o
Sucre|10940|m c
Oviedo|1750|e p
Paramaribo|8050|m c
Santa Cruz de Tenerife;Teneriffa|3620|e p
Graz|620|e
Banja Luka|900|e
Babruysk|1060|e
Messina|1600|e i
Badalona|1490|e p
Oberhausen|460|e d
Verona|810|e i
Hobart|16470|o
Freiburg|640|e d
Northampton|970|e
Archway|930|e
Novi Sad|930|e
Bergen|1000|e
Brăila|1330|e
Norwich|820|e
Mokotów|520|e
Lübeck|240|e d
Terrassa|1490|e p
Eindhoven|560|e
Rennes|1170|e
Toruń|350|e
Kielce|530|e
Gaborone|8670|a c
Jerez de la Frontera|2330|e p
Oradea|860|e
Sabadell|1490|e p
Móstoles|1890|e p
Linz|470|e
Alcalá de Henares|1850|e p
Debrecen|810|e
Padua|800|e i
Erfurt|240|e d
Tampere|1180|e
Nicosia|2490|e s c
Charleroi|660|e
Tilburg|580|e
Dudley|1050|e
Hagen|430|e d
Gliwice|440|e
Pamplona|1550|e p
Rostock|190|e d
Fuenlabrada|1890|e p
Vientiane|8380|s c
Aberdeen|1110|e
Reims|750|e
Townsville|14570|o
Burgas|1530|e
Yamoussoukro|5360|a c
Kassel|300|e d
Portsmouth|1020|e
Newcastle upon Tyne|1020|e
Klaipėda|620|e
Zabrze|450|e
Cork|1490|e
Vantaa|1120|e
Bytom|450|e
Almería|2140|e p
Praga Południe|520|e
Sutton|940|e
Trieste|760|e i
Leganés|1880|e p
Le Havre|990|e
Swindon|1040|e
San Sebastian|1530|e p
Hamm|390|e d
Mainz|450|e d
Brescia|810|e i
Genf|880|e
Cergy-Pontoise|880|e
Santander|1620|e p
Liège|580|e
Prato|980|e i
Saarbrücken|580|e d
Groningen|470|e
Taranto|1370|e i
Dodoma|6860|a c
Crawley|950|e
Castelló de la Plana|1730|e p
Burgos|1710|e p
Split|1030|e
Herne|440|e d
Mülheim|460|e d
Albacete|1910|e p
Reggio Calabria|1610|e i
Alcorcón|1880|e p
Getafe|1880|e p
Osnabrück|360|e d
Basel|690|e
Solingen|460|e d
Ludwigshafen am Rhein|480|e d
Leverkusen|470|e d
Oldenburg|360|e d
Modena|890|e i
Malabo|5440|a c
Salamanca|1930|e p
Port Louis|9130|a c
Livorno|1020|e i
Salzburg|530|e
Cairns|14290|o
Neuss|480|e d
Logroño|1630|e p
La Laguna|3620|e p
Dili|12250|s c
Cagliari|1510|e i
Huelva|2320|e p
Badajoz|2180|e p
Mestre|790|e i
Manama|4250|s c
Parma|890|e i
Potsdam|30|e d
Heidelberg|480|e d
Paderborn|330|e d
Darmstadt|440|e d
Tarragona|1560|e p
Chamartín|1860|e p
Saint-Denis|9120|a c
Foggia|1240|e i
Podgorica|1200|e c
Lleida|1550|e p
Marbella|2280|e p
León|1790|e p
Würzburg|390|e d
Reggio nell'Emilia|890|e i
Innsbruck|600|e
Toowoomba|15620|o
Acilia-Castel Fusano-Ostia Antica|1200|e i
Regensburg|400|e d
Darwin|12950|o
Cadiz|2350|e p
Salerno|1320|e i
Willemstad|8430|m c
Wolfsburg|180|e d
Dos Hermanas|2260|e p
Recklinghausen|440|e d
Göttingen|260|e d
Mataró|1470|e p
Bern|750|e c
Heilbronn|480|e d
Ingolstadt|440|e d
Ulm|520|e d
Perugia|1050|e i
Bottrop|460|e d
Santa Coloma de Gramenet|1490|e p
Monza|830|e i
Pforzheim|520|e d
Offenbach|420|e d
Reykjavik|2390|e c
Rimini|940|e i
Maseru|9200|a c
Torrejón de Ardoz|1850|e p
Bremerhaven|340|e d
Remscheid|450|e d
Brugge|710|e
Pescara|1120|e i
Jaén|2110|e p
Algeciras|2350|e p
Parla|1890|e p
Dunedin|18200|o
Bergamo|810|e i
Praia|5290|a c
Reutlingen|540|e d
Fürth|380|e d
Tauranga|17890|o
Rockingham|13590|o
Moers|480|e d
Ourense|1950|e p
Alcobendas|1850|e p
Koblenz|470|e d
Siegen|410|e d
Vicenza|790|e i
Reus|1570|e p
Bergisch Gladbach|460|e d
Launceston|16370|o
Jena|220|e d
Gera|200|e d
Male|7660|s c
Hildesheim|240|e d
Erlangen|370|e d
Torrevieja|1950|e p
Witten|430|e d
Lower Hutt|18140|o
Salzgitter|210|e d
Bendigo|15850|o
Trier|560|e d
Telde|3620|e p
Bozen|690|e i
Zwickau|210|e d
Kaiserslautern|520|e d
Thimphu|6710|s c
Bridgetown|7710|m c
Barakaldo|1590|e p
Andria|1270|e i
Ballarat|15880|o
Iserlohn|410|e d
Udine|720|e i
Syrakus|1720|e i
Terni|1110|e i
Lugo|1880|e p
Schwerin|180|e d
San Fernando|2350|e p
Girona|1410|e p
Gütersloh|350|e d
Santiago de Compostela|1950|e p
Düren|510|e d
Nouméa|15940|o c
Esslingen|510|e d
Ratingen|470|e d
Marl|440|e d
Lünen|410|e d
Fort-de-France|7680|m c
Phuket|8970|s
Hanau|410|e d
Velbert|460|e d
Ludwigsburg|500|e d
Flensburg|360|e d
Cottbus|110|e d
Wilhelmshaven|370|e d
Tübingen|540|e d
Minden|310|e d
Villingen-Schwenningen|610|e d
Konstanz|620|e d
Worms|480|e d
Dorsten|450|e d
Lüdenscheid|420|e d
Marburg an der Lahn|370|e d
Neumünster|290|e d
Castrop-Rauxel|430|e d
Suva|15980|o c
Dessau|110|e d
Pisa|1000|e i
Gladbeck|450|e d
Luxemburg|600|e c
Arnsberg|390|e d
Rheine|410|e d
Mbabane|8930|a c
Viersen|500|e d
Delmenhorst|330|e d
Bayreuth|310|e d
Troisdorf|470|e d
Gießen|390|e d
Bocholt|470|e d
Detmold|320|e d
Norderstedt|260|e d
Lüneburg|220|e d
Celle|220|e d
Dinslaken|470|e d
Bamberg|340|e d
Cannes|1100|e
Aschaffenburg|410|e d
Neubrandenburg|120|e d
Lippstadt|360|e d
Aalen|470|e d
Neuwied|470|e d
Unna|410|e d
Plauen|240|e d
Herten|440|e d
Herford|320|e d
Grevenbroich|500|e d
Weimar|220|e d
Bandar Seri Begawan|10350|s c
Kerpen|500|e d
Fulda|340|e d
Dormagen|480|e d
Bergheim|500|e d
Garbsen|260|e d
Wesel|470|e d
Cayenne|7950|m c
Kempten|580|e d
Schwäbisch Gmünd|490|e d
Sindelfingen|530|e d
Landshut|450|e d
Rosenheim|530|e d
Kuwait-Stadt;Kuwait|3820|s c
Ushuaia|14090|m
Luzern|710|e
Honiara|14360|o c
Mamoudzou|7870|a c
São Tomé|5840|a c
Venedig|790|e i
Passau|440|e d
Port of Spain|8050|m c
Ibiza|1770|e p
Saipan|11210|o c
Moroni|7690|a c
Siena|1030|e i
Gitega|6410|a c
Apia|15690|o c
Tarawa|13730|o c
Port-Vila|15570|o c
Banjul|5090|a c
Monaco|1070|e c
Oranjestad|8460|m c
Bregenz|620|e
George Town|8630|m c
Dubrovnik|1150|e
Saint Helier|1150|e c
Gibraltar|2340|e c
Papeete|15850|o c
Douglas|1200|e c
Majuro|13070|o c
Ramallah|2890|s c
Kingstown|7810|m c
Saint John’s|7510|m c
Victoria|7480|a c
Nuku‘alofa|16450|o c
Andorra la Vella|1420|e c
Castries|7730|m c
Charlotte Amalie|7620|m c
Roseau|7640|m c
Saint Peter Port|1160|e c
Nuuk|3820|m c
Belmopan|9290|m c
Avarua|16480|o c
Tórshavn|1600|e c
Basseterre|7560|m c
Pago Pago|15750|o c
Basse-Terre|7600|m c
Mariehamn|930|e c
Queenstown|18030|o
Road Town|7590|m c
Saint George's|7940|m c
Valletta|1850|e c
Saint-Pierre|4850|m c
Gustavia|7510|m c
Marigot|7520|m c
Vaduz|660|e c
Interlaken|760|e
San Marino|960|e c
Funafuti|14960|o c
Cockburn Town|7770|m c
Kralendijk|8380|m c
Stanley|13350|m c
Longyearbyen|2860|e c
The Valley|7500|m c
Philipsburg|7520|m c
Mata-Utu|15570|o c
Yaren|13730|o c
Hagåtña|11330|o c
Vatican City|1180|e c
Jamestown|7830|a c
Alofi|16280|o c
Flying Fish Cove|11080|o c
West Island|10640|o c
Adamstown|15700|o c
Port-aux-Français|12530|x c
Grytviken|12740|x c
Palikir - National Government Center|12610|o c
Ngerulmud|11350|o c`};
// s = Spalte des Werts, e = Einheit, u = Unterkategorien [Merkmal, Name]: a/b = eins von beiden, ^S = Anfangsbuchstabe, * = alles
const THEMEN=[
{"id":"tempo","t":"Schnellste Tiere","q":"Wer nennt die schnellsten Tiere?","am":"am schnellsten","e":"km/h","l":"tiere","s":0,"u":[["v","Vogel"],["m","Meerestier"],["a","Tier aus Afrika"],["d","Tier aus Deutschland"],["h","Haustier oder Bauernhof"],["4","Tier mit vier Beinen"],["c","Raubkatze"],["*","Freie Wahl"]]},
{"id":"gewicht","t":"Schwerste Tiere","q":"Wer nennt die schwersten Tiere?","am":"am schwersten","e":"kg","l":"tiere","s":1,"u":[["v","Vogel"],["m","Meerestier"],["a","Tier aus Afrika"],["d","Tier aus Deutschland"],["h","Haustier oder Bauernhof"],["4","Tier mit vier Beinen"],["c","Raubkatze"],["*","Freie Wahl"]]},
{"id":"alter","t":"Älteste Tiere","q":"Welche Tiere werden am ältesten?","am":"am ältesten","e":"Jahre","l":"tiere","s":2,"u":[["v","Vogel"],["m","Meerestier"],["a","Tier aus Afrika"],["d","Tier aus Deutschland"],["h","Haustier oder Bauernhof"],["4","Tier mit vier Beinen"],["c","Raubkatze"],["*","Freie Wahl"]]},
{"id":"laut","t":"Lauteste Dinge","q":"Wer nennt die lautesten Dinge?","am":"am lautesten","e":"dB","l":"laut","s":0,"u":[["t","Tier"],["f","Fahrzeug"],["h","Im Haushalt"],["m","Musik"],["w","Werkzeug"],["p","Mensch"],["n","Natur"],["k","Explosion oder Knall"],["*","Freie Wahl"]]},
{"id":"kcal","t":"Meiste Kalorien","q":"Was hat die meisten Kalorien?","am":"am meisten Kalorien","e":"kcal","l":"kcal","s":0,"u":[["o","Obst"],["g","Gemüse"],["s","Süßes"],["t","Getränk"],["w","Warmes Essen"],["i","Fleisch, Wurst oder Fisch"],["m","Aus Milch"],["f","Zum Frühstück"],["k","Zum Knabbern"],["*","Freie Wahl"]]},
{"id":"stadt","t":"Größte deutsche Städte","q":"Wer nennt die größten deutschen Städte?","am":"am größten","e":"ew","l":"stadt","s":0,"u":[["n","Im Norden"],["s","Im Süden"],["o","Im Osten"],["w","In Nordrhein-Westfalen"],["b","In Bayern"],["r","Im Ruhrgebiet"],["h","Am Rhein"],["^B","Beginnt mit B"],["^H","Beginnt mit H"],["^M","Beginnt mit M"],["*","Freie Wahl"]]},
{"id":"ziel","t":"Weiteste Städte","q":"Welche Städte sind am weitesten weg von Berlin?","am":"am weitesten weg","e":"km","l":"ziel","s":0,"u":[["e","In Europa"],["d","In Deutschland"],["s","In Asien"],["a","In Afrika"],["m","In Amerika"],["u","In den USA"],["i","In Italien"],["p","In Spanien"],["c","Hauptstadt"],["*","Freie Wahl"]]},
{"id":"film","t":"Erfolgreichste Filme","q":"Welche Filme haben weltweit am meisten eingespielt?","am":"am erfolgreichsten","e":"$","l":"film","s":0,"u":[["a","Animationsfilm"],["h","Superhelden"],["x","Action"],["y","Fantasy und Science-Fiction"],["v","Vor 2000"],["n","Seit 2020"],["*","Freie Wahl"]]},
{"id":"stadion","t":"Größte Stadien","q":"Wer nennt die größten Stadien?","am":"am größten","e":"Plätze","l":"stadion","s":0,"u":[["d","In Deutschland"],["b","In der Bundesliga"],["g","In England"],["s","In Spanien"],["e","In Europa"],["w","Außerhalb von Europa"],["*","Freie Wahl"]]},
{"id":"flaeche","t":"Größte Länder","q":"Wer nennt die größten Länder?","am":"am größten","e":"km²","l":"laender","s":0,"u":[["e","In Europa"],["s","In Asien"],["a","In Afrika"],["n/l","In Amerika"],["u","In der EU"],["i","Insel"],["g","Nachbar von Deutschland"],["*","Freie Wahl"],["^S","Beginnt mit S"],["^K","Beginnt mit K"],["^M","Beginnt mit M"]]},
{"id":"ew","t":"Länder mit den meisten Menschen","q":"Wer nennt die Länder mit den meisten Menschen?","am":"am meisten Menschen","e":"ew","l":"laender","s":1,"u":[["e","In Europa"],["s","In Asien"],["a","In Afrika"],["n/l","In Amerika"],["u","In der EU"],["i","Insel"],["g","Nachbar von Deutschland"],["*","Freie Wahl"],["^I","Beginnt mit I"],["^B","Beginnt mit B"],["^T","Beginnt mit T"]]},
{"id":"insel","t":"Größte Inseln","q":"Wer nennt die größten Inseln?","am":"am größten","e":"km²","l":"insel","s":0,"u":[["d","In Deutschland"],["e","In Europa"],["t","Im Mittelmeer"],["g","In Griechenland"],["p","In Spanien"],["k","In der Karibik"],["s","In Asien"],["u","Urlaubsinsel"],["*","Freie Wahl"]]},
{"id":"berge","t":"Höchste Berge","q":"Wer nennt die höchsten Berge?","am":"am höchsten","e":"m","l":"berge","s":0,"u":[["l","In den Alpen"],["d","In Deutschland"],["b","In Bayern"],["o","In Österreich"],["e","In Europa"],["s","In Asien"],["v","Vulkan"],["*","Freie Wahl"]]},
{"id":"fluss","t":"Längste Flüsse","q":"Wer nennt die längsten Flüsse?","am":"am längsten","e":"km","l":"fluss","s":0,"u":[["d","In Deutschland"],["b","In Bayern"],["o","In Österreich"],["e","In Europa"],["s","In Asien"],["a","In Afrika"],["m","In Amerika"],["*","Freie Wahl"]]},
{"id":"bau","t":"Höchste Bauwerke","q":"Wer nennt die höchsten Bauwerke?","am":"am höchsten","e":"m","l":"bau","s":0,"u":[["d","In Deutschland"],["e","In Europa"],["u","In den USA"],["s","In Asien"],["k","Kirche"],["b","Brücke"],["t","Turm"],["h","Hochhaus"],["*","Freie Wahl"]]}];
