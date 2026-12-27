// Orte: Kategorie|Frage|Lösung|Breite|Länge
const ORTE=`
de|Wo liegt Passau?|Passau|48.574|13.460
de|Wo liegt München?|München|48.137|11.575
de|Wo liegt Regensburg?|Regensburg|49.013|12.102
de|Wo liegt Nürnberg?|Nürnberg|49.453|11.077
de|Wo liegt Würzburg?|Würzburg|49.794|9.932
de|Wo liegt Stuttgart?|Stuttgart|48.776|9.183
de|Wo liegt Freiburg im Breisgau?|Freiburg|47.996|7.849
de|Wo liegt Ulm?|Ulm|48.399|9.992
de|Wo liegt Karlsruhe?|Karlsruhe|49.007|8.404
de|Wo liegt Saarbrücken?|Saarbrücken|49.235|6.997
de|Wo liegt Trier?|Trier|49.757|6.641
de|Wo liegt Mainz?|Mainz|49.993|8.247
de|Wo liegt Frankfurt am Main?|Frankfurt am Main|50.111|8.682
de|Wo liegt Kassel?|Kassel|51.316|9.498
de|Wo liegt Köln?|Köln|50.938|6.960
de|Wo liegt Aachen?|Aachen|50.776|6.084
de|Wo liegt Dortmund?|Dortmund|51.514|7.465
de|Wo liegt Münster?|Münster|51.962|7.626
de|Wo liegt Bielefeld?|Bielefeld|52.030|8.533
de|Wo liegt Hannover?|Hannover|52.375|9.732
de|Wo liegt Bremen?|Bremen|53.079|8.802
de|Wo liegt Hamburg?|Hamburg|53.551|9.994
de|Wo liegt Kiel?|Kiel|54.323|10.123
de|Wo liegt Flensburg?|Flensburg|54.784|9.437
de|Wo liegt Rostock?|Rostock|54.092|12.099
de|Wo liegt Schwerin?|Schwerin|53.629|11.413
de|Wo liegt Berlin?|Berlin|52.520|13.405
de|Wo liegt Potsdam?|Potsdam|52.391|13.065
de|Wo liegt Cottbus?|Cottbus|51.756|14.333
de|Wo liegt Magdeburg?|Magdeburg|52.121|11.628
de|Wo liegt Halle an der Saale?|Halle (Saale)|51.483|11.970
de|Wo liegt Leipzig?|Leipzig|51.340|12.375
de|Wo liegt Dresden?|Dresden|51.050|13.738
de|Wo liegt Görlitz?|Görlitz|51.153|14.988
de|Wo liegt Erfurt?|Erfurt|50.978|11.029
de|Wo liegt Konstanz?|Konstanz|47.660|9.175
eu|Wo liegt Wien?|Wien, Österreich|48.208|16.373
eu|Wo liegt Salzburg?|Salzburg, Österreich|47.800|13.044
eu|Wo liegt Prag?|Prag, Tschechien|50.088|14.421
eu|Wo liegt Krakau?|Krakau, Polen|50.062|19.937
eu|Wo liegt Warschau?|Warschau, Polen|52.230|21.012
eu|Wo liegt Budapest?|Budapest, Ungarn|47.498|19.040
eu|Wo liegt Bukarest?|Bukarest, Rumänien|44.433|26.104
eu|Wo liegt Sofia?|Sofia, Bulgarien|42.698|23.322
eu|Wo liegt Belgrad?|Belgrad, Serbien|44.804|20.465
eu|Wo liegt Sarajevo?|Sarajevo, Bosnien und Herzegowina|43.848|18.356
eu|Wo liegt Zagreb?|Zagreb, Kroatien|45.814|15.978
eu|Wo liegt Dubrovnik?|Dubrovnik, Kroatien|42.641|18.108
eu|Wo liegt Ljubljana?|Ljubljana, Slowenien|46.051|14.505
eu|Wo liegt Tirana?|Tirana, Albanien|41.328|19.819
eu|Wo liegt Athen?|Athen, Griechenland|37.984|23.728
eu|Wo liegt Rom?|Rom, Italien|41.893|12.483
eu|Wo liegt Neapel?|Neapel, Italien|40.852|14.268
eu|Wo liegt Palermo?|Palermo, Italien|38.116|13.361
eu|Wo liegt Bern?|Bern, Schweiz|46.948|7.448
eu|Wo liegt Genf?|Genf, Schweiz|46.202|6.147
eu|Wo liegt Marseille?|Marseille, Frankreich|43.297|5.381
eu|Wo liegt Bordeaux?|Bordeaux, Frankreich|44.841|-0.580
eu|Wo liegt Paris?|Paris, Frankreich|48.853|2.349
eu|Wo liegt Barcelona?|Barcelona, Spanien|41.389|2.159
eu|Wo liegt Madrid?|Madrid, Spanien|40.417|-3.703
eu|Wo liegt Sevilla?|Sevilla, Spanien|37.389|-5.984
eu|Wo liegt Lissabon?|Lissabon, Portugal|38.717|-9.133
eu|Wo liegt Porto?|Porto, Portugal|41.150|-8.611
eu|Wo liegt Brüssel?|Brüssel, Belgien|50.850|4.349
eu|Wo liegt Amsterdam?|Amsterdam, Niederlande|52.374|4.890
eu|Wo liegt Liverpool?|Liverpool, England|53.411|-2.978
eu|Wo liegt Edinburgh?|Edinburgh, Schottland|55.953|-3.196
eu|Wo liegt Dublin?|Dublin, Irland|53.333|-6.249
eu|Wo liegt Reykjavik?|Reykjavik, Island|64.136|-21.895
eu|Wo liegt Oslo?|Oslo, Norwegen|59.913|10.746
eu|Wo liegt Bergen in Norwegen?|Bergen, Norwegen|60.393|5.324
eu|Wo liegt Stockholm?|Stockholm, Schweden|59.329|18.069
eu|Wo liegt Kopenhagen?|Kopenhagen, Dänemark|55.676|12.566
eu|Wo liegt Helsinki?|Helsinki, Finnland|60.170|24.935
eu|Wo liegt Tallinn?|Tallinn, Estland|59.437|24.754
eu|Wo liegt Riga?|Riga, Lettland|56.946|24.106
eu|Wo liegt Vilnius?|Vilnius, Litauen|54.689|25.280
eu|Wo liegt Kiew?|Kiew, Ukraine|50.450|30.524
eu|Wo liegt Istanbul?|Istanbul, Türkei|41.014|28.950
welt|Wo liegt New York?|New York, USA|40.713|-74.006
welt|Wo liegt Chicago?|Chicago, USA|41.878|-87.630
welt|Wo liegt San Francisco?|San Francisco, USA|37.775|-122.419
welt|Wo liegt Las Vegas?|Las Vegas, USA|36.170|-115.140
welt|Wo liegt Miami?|Miami, USA|25.774|-80.194
welt|Wo liegt New Orleans?|New Orleans, USA|29.951|-90.072
welt|Wo liegt Denver?|Denver, USA|39.739|-104.985
welt|Wo liegt Toronto?|Toronto, Kanada|43.653|-79.383
welt|Wo liegt Vancouver?|Vancouver, Kanada|49.283|-123.121
welt|Wo liegt Mexiko-Stadt?|Mexiko-Stadt, Mexiko|19.433|-99.133
welt|Wo liegt Havanna?|Havanna, Kuba|23.113|-82.366
welt|Wo liegt Bogotá?|Bogotá, Kolumbien|4.711|-74.072
welt|Wo liegt Quito?|Quito, Ecuador|-0.180|-78.468
welt|Wo liegt Lima?|Lima, Peru|-12.046|-77.043
welt|Wo liegt Santiago de Chile?|Santiago, Chile|-33.449|-70.669
welt|Wo liegt Buenos Aires?|Buenos Aires, Argentinien|-34.604|-58.382
welt|Wo liegt Brasília?|Brasília, Brasilien|-15.794|-47.882
welt|Wo liegt Kapstadt?|Kapstadt, Südafrika|-33.925|18.424
welt|Wo liegt Nairobi?|Nairobi, Kenia|-1.286|36.817
welt|Wo liegt Lagos in Nigeria?|Lagos, Nigeria|6.524|3.379
welt|Wo liegt Dakar?|Dakar, Senegal|14.716|-17.467
welt|Wo liegt Kairo?|Kairo, Ägypten|30.044|31.236
welt|Wo liegt Marrakesch?|Marrakesch, Marokko|31.630|-7.981
welt|Wo liegt Addis Abeba?|Addis Abeba, Äthiopien|9.025|38.747
welt|Wo liegt Dubai?|Dubai, Vereinigte Arabische Emirate|25.205|55.271
welt|Wo liegt Teheran?|Teheran, Iran|35.694|51.422
welt|Wo liegt Bagdad?|Bagdad, Irak|33.341|44.401
welt|Wo liegt Mumbai?|Mumbai, Indien|19.076|72.878
welt|Wo liegt Neu-Delhi?|Neu-Delhi, Indien|28.614|77.209
welt|Wo liegt Kathmandu?|Kathmandu, Nepal|27.717|85.324
welt|Wo liegt Colombo?|Colombo, Sri Lanka|6.927|79.861
welt|Wo liegt Bangkok?|Bangkok, Thailand|13.756|100.502
welt|Wo liegt Hanoi?|Hanoi, Vietnam|21.028|105.854
welt|Wo liegt Singapur?|Singapur|1.290|103.850
welt|Wo liegt Jakarta?|Jakarta, Indonesien|-6.208|106.846
welt|Wo liegt Manila?|Manila, Philippinen|14.600|120.984
welt|Wo liegt Hongkong?|Hongkong, China|22.319|114.169
welt|Wo liegt Shanghai?|Shanghai, China|31.230|121.474
welt|Wo liegt Peking?|Peking, China|39.904|116.407
welt|Wo liegt Ulaanbaatar?|Ulaanbaatar, Mongolei|47.908|106.883
welt|Wo liegt Seoul?|Seoul, Südkorea|37.566|126.978
welt|Wo liegt Tokio?|Tokio, Japan|35.690|139.692
welt|Wo liegt Wladiwostok?|Wladiwostok, Russland|43.106|131.874
welt|Wo liegt Moskau?|Moskau, Russland|55.752|37.616
welt|Wo liegt Sydney?|Sydney, Australien|-33.868|151.207
welt|Wo liegt Perth in Australien?|Perth, Australien|-31.952|115.861
welt|Wo liegt Auckland?|Auckland, Neuseeland|-36.848|174.763
bau|Wo steht der Taj Mahal?|Agra, Indien|27.175|78.042
bau|Wo steht Machu Picchu?|Peru, bei Cusco|-13.163|-72.545
bau|Wo stehen die Pyramiden von Gizeh?|Gizeh, Ägypten|29.979|31.134
bau|Wo steht der Tempel Angkor Wat?|Siem Reap, Kambodscha|13.412|103.867
bau|Wo steht die Felsenstadt Petra?|Wadi Musa, Jordanien|30.329|35.444
bau|Wo steht Stonehenge?|Bei Salisbury, England|51.179|-1.826
bau|Wo steht die Alhambra?|Granada, Spanien|37.176|-3.589
bau|Wo steht der Schiefe Turm?|Pisa, Italien|43.723|10.397
bau|Wo steht Schloss Neuschwanstein?|Bei Füssen, Bayern|47.558|10.750
bau|Wo steht der Mont-Saint-Michel?|Normandie, Frankreich|48.636|-1.511
bau|Wo steht die Sagrada Família?|Barcelona, Spanien|41.404|2.174
bau|Wo steht die Golden Gate Bridge?|San Francisco, USA|37.820|-122.478
bau|Wo steht der Mount Rushmore mit den Präsidentenköpfen?|South Dakota, USA|43.879|-103.459
bau|Wo stehen die Steinfiguren der Osterinsel?|Osterinsel, Chile|-27.122|-109.350
bau|Wo steht die Christusstatue Cristo Redentor?|Rio de Janeiro, Brasilien|-22.952|-43.211
bau|Wo steht die Maya-Pyramide Chichén Itzá?|Yucatán, Mexiko|20.684|-88.568
bau|Wo steht der Burj Khalifa?|Dubai, Vereinigte Arabische Emirate|25.197|55.274
bau|Wo steht das Opernhaus mit den weißen Segeln?|Sydney, Australien|-33.857|151.215
bau|Wo steht die Verbotene Stadt?|Peking, China|39.916|116.397
bau|Wo steht die Terrakotta-Armee?|Bei Xi’an, China|34.384|109.279
bau|Wo steht die Basilius-Kathedrale mit den bunten Türmen?|Moskau, Russland|55.753|37.623
bau|Wo steht das Atomium?|Brüssel, Belgien|50.895|4.341
bau|Wo steht Schloss Versailles?|Versailles, Frankreich|48.805|2.120
bau|Wo steht der Hoover Dam?|Nevada/Arizona, USA|36.016|-114.738
bau|Wo ist der Panamakanal?|Panama|9.080|-79.680
bau|Wo steht die Elbphilharmonie?|Hamburg|53.541|9.984
bau|Wo steht das Völkerschlachtdenkmal?|Leipzig|51.312|12.413
bau|Wo steht die Wartburg?|Eisenach, Thüringen|50.966|10.307
natur|Wo liegt der Mount Everest?|Nepal/China|27.988|86.925
natur|Wo liegt der Kilimandscharo?|Tansania|-3.067|37.356
natur|Wo liegt der Fuji?|Japan|35.361|138.727
natur|Wo liegt der Vesuv?|Bei Neapel, Italien|40.821|14.426
natur|Wo liegt der Ätna?|Sizilien, Italien|37.751|14.993
natur|Wo liegt das Matterhorn?|Schweiz/Italien|45.976|7.658
natur|Wo liegt die Zugspitze?|Bayern/Tirol|47.421|10.985
natur|Wo liegt der Brocken?|Harz, Sachsen-Anhalt|51.799|10.616
natur|Wo liegt der Uluru?|Australien|-25.344|131.036
natur|Wo liegt der Grand Canyon?|Arizona, USA|36.100|-112.110
natur|Wo liegen die Niagarafälle?|Kanada/USA|43.080|-79.074
natur|Wo liegen die Victoriafälle?|Sambia/Simbabwe|-17.924|25.857
natur|Wo liegen die Iguazú-Wasserfälle?|Argentinien/Brasilien|-25.695|-54.437
natur|Wo liegt der Yellowstone-Nationalpark?|Wyoming, USA|44.600|-110.500
natur|Wo liegt das Tote Meer?|Israel/Jordanien|31.500|35.480
natur|Wo liegt der Baikalsee?|Sibirien, Russland|53.500|108.200
natur|Wo liegt der Titicacasee?|Peru/Bolivien|-15.800|-69.400
natur|Wo liegt der Victoriasee?|Ostafrika|-1.000|33.000
natur|Wo liegt Loch Ness?|Schottland|57.300|-4.450
natur|Wo liegt das Nordkap?|Norwegen|71.169|25.784
natur|Wo liegt das Kap Hoorn?|Chile|-55.980|-67.272
natur|Wo liegen die Galápagos-Inseln?|Ecuador|-0.600|-90.500
natur|Wo liegt Hawaii (Honolulu)?|Hawaii, USA|21.307|-157.858
natur|Wo liegt Madagaskar?|Madagaskar|-19.400|46.700
natur|Wo liegt Mallorca?|Spanien|39.600|2.950
natur|Wo liegt Kreta?|Griechenland|35.200|24.900
natur|Wo liegt Teneriffa?|Kanarische Inseln, Spanien|28.270|-16.600
natur|Wo liegt Bali?|Indonesien|-8.400|115.150
natur|Wo liegen die Malediven?|Malé, Malediven|4.175|73.509
natur|Wo liegt Helgoland?|Nordsee, Deutschland|54.182|7.886
gesch|Wo ging die Titanic unter?|Nordatlantik|41.726|-49.947
gesch|Wo verlor Napoleon seine letzte Schlacht: Waterloo?|Waterloo, Belgien|50.680|4.412
gesch|Wo starb Napoleon in der Verbannung?|St. Helena, Südatlantik|-15.950|-5.683
gesch|Wo wurde Napoleon geboren?|Ajaccio, Korsika|41.919|8.739
gesch|Wo begann mit einem Attentat 1914 die Krise zum Ersten Weltkrieg?|Sarajevo, Bosnien und Herzegowina|43.858|18.429
gesch|Wo explodierte 1986 das Atomkraftwerk Tschernobyl?|Prypjat, Ukraine|51.389|30.099
gesch|Wo wurde Kennedy 1963 erschossen?|Dallas, USA|32.779|-96.809
gesch|Wo landeten die Alliierten am D-Day?|Normandie, Frankreich|49.370|-0.870
gesch|Wo lag Troja?|Bei Çanakkale, Türkei|39.957|26.239
gesch|Wo lag Karthago?|Bei Tunis, Tunesien|36.853|10.323
gesch|Wo lag Pompeji?|Bei Neapel, Italien|40.751|14.487
gesch|Wo fanden die antiken Olympischen Spiele statt?|Olympia, Griechenland|37.638|21.630
gesch|Wo stand das Orakel von Delphi?|Delphi, Griechenland|38.482|22.501
gesch|Wo schlug Luther seine 95 Thesen an?|Wittenberg, Sachsen-Anhalt|51.867|12.645
gesch|Wo wurde Mozart geboren?|Salzburg, Österreich|47.800|13.044
gesch|Wo wurde Albert Einstein geboren?|Ulm|48.399|9.992
gesch|Wo wurde Beethoven geboren?|Bonn|50.737|7.099
gesch|Wo wurde Pablo Picasso geboren?|Málaga, Spanien|36.721|-4.421
gesch|Wo wurde die erste Fußball-WM 1930 ausgetragen?|Montevideo, Uruguay|-34.901|-56.165
gesch|Wo wurde Deutschland 2014 Fußball-Weltmeister?|Rio de Janeiro, Brasilien|-22.912|-43.230
gesch|Wo wurde Deutschland 1954 Fußball-Weltmeister?|Bern, Schweiz|46.963|7.465
gesch|Wo starteten die Mondflüge der Apollo-Missionen?|Cape Canaveral, USA|28.573|-80.649
gesch|Wo startete Juri Gagarin 1961 ins All?|Baikonur, Kasachstan|45.920|63.342
gesch|Wo flogen die Brüder Wright 1903 zum ersten Mal mit Motor?|Kitty Hawk, North Carolina, USA|36.020|-75.669
gesch|Wo fand das Woodstock-Festival 1969 statt?|Bethel, New York, USA|41.701|-74.880
gesch|Wo steht die Gefängnisinsel Robben Island, auf der Mandela saß?|Bei Kapstadt, Südafrika|-33.807|18.366
`;
