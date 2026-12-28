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
de|Wo liegt Halle an der Saale?|Halle an der Saale|51.483|11.970
de|Wo liegt Leipzig?|Leipzig|51.340|12.375
de|Wo liegt Dresden?|Dresden|51.050|13.738
de|Wo liegt Görlitz?|Görlitz|51.153|14.988
de|Wo liegt Erfurt?|Erfurt|50.978|11.029
de|Wo liegt Konstanz?|Konstanz|47.660|9.175
de|Wo liegt Augsburg?|Augsburg|48.371|10.898
de|Wo liegt Ingolstadt?|Ingolstadt|48.763|11.425
de|Wo liegt Bamberg?|Bamberg|49.892|10.892
de|Wo liegt Bayreuth?|Bayreuth|49.948|11.578
de|Wo liegt Garmisch-Partenkirchen?|Garmisch-Partenkirchen|47.500|11.095
de|Wo liegt Rothenburg ob der Tauber?|Rothenburg ob der Tauber|49.377|10.179
de|Wo liegt Heidelberg?|Heidelberg|49.412|8.710
de|Wo liegt Mannheim?|Mannheim|49.488|8.466
de|Wo liegt Heilbronn?|Heilbronn|49.140|9.220
de|Wo liegt Tübingen?|Tübingen|48.520|9.055
de|Wo liegt Friedrichshafen?|Friedrichshafen|47.654|9.479
de|Wo liegt Kaiserslautern?|Kaiserslautern|49.445|7.769
de|Wo liegt Koblenz?|Koblenz|50.357|7.594
de|Wo liegt Wiesbaden?|Wiesbaden|50.083|8.240
de|Wo liegt Darmstadt?|Darmstadt|49.873|8.651
de|Wo liegt Fulda?|Fulda|50.551|9.675
de|Wo liegt Marburg?|Marburg|50.810|8.771
de|Wo liegt Siegen?|Siegen|50.874|8.024
de|Wo liegt Bonn?|Bonn|50.734|7.100
de|Wo liegt Düsseldorf?|Düsseldorf|51.226|6.776
de|Wo liegt Essen?|Essen|51.458|7.015
de|Wo liegt Wuppertal?|Wuppertal|51.257|7.150
de|Wo liegt Paderborn?|Paderborn|51.719|8.754
de|Wo liegt Osnabrück?|Osnabrück|52.279|8.047
de|Wo liegt Oldenburg?|Oldenburg|53.144|8.214
de|Wo liegt Emden?|Emden|53.367|7.206
de|Wo liegt Bremerhaven?|Bremerhaven|53.550|8.577
de|Wo liegt Cuxhaven?|Cuxhaven|53.862|8.694
de|Wo liegt Lüneburg?|Lüneburg|53.250|10.414
de|Wo liegt Göttingen?|Göttingen|51.534|9.932
de|Wo liegt Braunschweig?|Braunschweig|52.265|10.524
de|Wo liegt Wolfsburg?|Wolfsburg|52.423|10.787
de|Wo liegt Lübeck?|Lübeck|53.866|10.685
de|Wo liegt Stralsund?|Stralsund|54.309|13.082
de|Wo liegt Greifswald?|Greifswald|54.096|13.382
de|Wo liegt Chemnitz?|Chemnitz|50.833|12.917
de|Wo liegt Zwickau?|Zwickau|50.719|12.496
de|Wo liegt Weimar?|Weimar|50.981|11.330
de|Wo liegt Jena?|Jena|50.927|11.586
de|Wo liegt Dessau?|Dessau|51.835|12.243
de|Wo liegt Frankfurt an der Oder?|Frankfurt an der Oder|52.342|14.552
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
eu|Wo liegt Bergen?|Bergen, Norwegen|60.393|5.324
eu|Wo liegt Stockholm?|Stockholm, Schweden|59.329|18.069
eu|Wo liegt Kopenhagen?|Kopenhagen, Dänemark|55.676|12.566
eu|Wo liegt Helsinki?|Helsinki, Finnland|60.170|24.935
eu|Wo liegt Tallinn?|Tallinn, Estland|59.437|24.754
eu|Wo liegt Riga?|Riga, Lettland|56.946|24.106
eu|Wo liegt Vilnius?|Vilnius, Litauen|54.689|25.280
eu|Wo liegt Kiew?|Kiew, Ukraine|50.450|30.524
eu|Wo liegt Istanbul?|Istanbul, Türkei|41.014|28.950
eu|Wo liegt Graz?|Graz, Österreich|47.071|15.438
eu|Wo liegt Innsbruck?|Innsbruck, Österreich|47.268|11.393
eu|Wo liegt Linz?|Linz, Österreich|48.306|14.286
eu|Wo liegt Zürich?|Zürich, Schweiz|47.372|8.542
eu|Wo liegt Basel?|Basel, Schweiz|47.559|7.588
eu|Wo liegt Bratislava?|Bratislava, Slowakei|48.144|17.110
eu|Wo liegt Brünn?|Brünn, Tschechien|49.195|16.607
eu|Wo liegt Danzig?|Danzig, Polen|54.352|18.647
eu|Wo liegt Breslau?|Breslau, Polen|51.110|17.033
eu|Wo liegt Posen?|Posen, Polen|52.408|16.934
eu|Wo liegt Venedig?|Venedig, Italien|45.438|12.336
eu|Wo liegt Mailand?|Mailand, Italien|45.464|9.190
eu|Wo liegt Florenz?|Florenz, Italien|43.771|11.254
eu|Wo liegt Turin?|Turin, Italien|45.068|7.683
eu|Wo liegt Bologna?|Bologna, Italien|44.494|11.343
eu|Wo liegt Verona?|Verona, Italien|45.438|10.992
eu|Wo liegt Triest?|Triest, Italien|45.650|13.777
eu|Wo liegt Cagliari?|Cagliari, Sardinien, Italien|39.216|9.117
eu|Wo liegt Valencia?|Valencia, Spanien|39.470|-0.376
eu|Wo liegt Bilbao?|Bilbao, Spanien|43.263|-2.935
eu|Wo liegt Granada?|Granada, Spanien|37.177|-3.599
eu|Wo liegt Santiago de Compostela?|Santiago de Compostela, Spanien|42.878|-8.545
eu|Wo liegt Lyon?|Lyon, Frankreich|45.764|4.836
eu|Wo liegt Nizza?|Nizza, Frankreich|43.703|7.266
eu|Wo liegt Straßburg?|Straßburg, Frankreich|48.573|7.752
eu|Wo liegt Toulouse?|Toulouse, Frankreich|43.604|1.444
eu|Wo liegt Nantes?|Nantes, Frankreich|47.218|-1.554
eu|Wo liegt Rotterdam?|Rotterdam, Niederlande|51.924|4.478
eu|Wo liegt Antwerpen?|Antwerpen, Belgien|51.221|4.400
eu|Wo liegt Luxemburg?|Luxemburg, Luxemburg|49.611|6.130
eu|Wo liegt London?|London, England|51.507|-0.128
eu|Wo liegt Manchester?|Manchester, England|53.481|-2.243
eu|Wo liegt Glasgow?|Glasgow, Schottland|55.861|-4.250
eu|Wo liegt Cardiff?|Cardiff, Wales|51.482|-3.179
eu|Wo liegt Belfast?|Belfast, Nordirland|54.597|-5.930
eu|Wo liegt Göteborg?|Göteborg, Schweden|57.707|11.967
eu|Wo liegt Malmö?|Malmö, Schweden|55.606|13.000
eu|Wo liegt Trondheim?|Trondheim, Norwegen|63.430|10.395
eu|Wo liegt Aarhus?|Aarhus, Dänemark|56.157|10.211
eu|Wo liegt Split?|Split, Kroatien|43.510|16.440
eu|Wo liegt Skopje?|Skopje, Nordmazedonien|41.996|21.432
eu|Wo liegt Thessaloniki?|Thessaloniki, Griechenland|40.640|22.944
eu|Wo liegt Lwiw?|Lwiw, Ukraine|49.839|24.030
eu|Wo liegt Odessa?|Odessa, Ukraine|46.484|30.733
eu|Wo liegt Chișinău?|Chișinău, Moldau|47.011|28.864
eu|Wo liegt Minsk?|Minsk, Belarus|53.902|27.562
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
welt|Wo liegt Lagos?|Lagos, Nigeria|6.524|3.379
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
welt|Wo liegt Perth?|Perth, Australien|-31.952|115.861
welt|Wo liegt Auckland?|Auckland, Neuseeland|-36.848|174.763
welt|Wo liegt Los Angeles?|Los Angeles, USA|34.052|-118.244
welt|Wo liegt Seattle?|Seattle, USA|47.610|-122.333
welt|Wo liegt Boston?|Boston, USA|42.358|-71.060
welt|Wo liegt Houston?|Houston, USA|29.760|-95.370
welt|Wo liegt Atlanta?|Atlanta, USA|33.749|-84.388
welt|Wo liegt Detroit?|Detroit, USA|42.332|-83.046
welt|Wo liegt Phoenix?|Phoenix, USA|33.448|-112.074
welt|Wo liegt Anchorage?|Anchorage, Alaska, USA|61.218|-149.900
welt|Wo liegt Montreal?|Montreal, Kanada|45.502|-73.567
welt|Wo liegt Calgary?|Calgary, Kanada|51.045|-114.058
welt|Wo liegt Cancún?|Cancún, Mexiko|21.161|-86.852
welt|Wo liegt Tijuana?|Tijuana, Mexiko|32.515|-117.038
welt|Wo liegt Panama-Stadt?|Panama-Stadt, Panama|8.983|-79.517
welt|Wo liegt Kingston?|Kingston, Jamaika|17.971|-76.793
welt|Wo liegt Caracas?|Caracas, Venezuela|10.488|-66.879
welt|Wo liegt La Paz?|La Paz, Bolivien|-16.496|-68.134
welt|Wo liegt Montevideo?|Montevideo, Uruguay|-34.901|-56.165
welt|Wo liegt São Paulo?|São Paulo, Brasilien|-23.550|-46.633
welt|Wo liegt Manaus?|Manaus, Brasilien|-3.119|-60.022
welt|Wo liegt Casablanca?|Casablanca, Marokko|33.573|-7.590
welt|Wo liegt Tunis?|Tunis, Tunesien|36.807|10.182
welt|Wo liegt Tripolis?|Tripolis, Libyen|32.887|13.191
welt|Wo liegt Khartum?|Khartum, Sudan|15.580|32.530
welt|Wo liegt Accra?|Accra, Ghana|5.556|-0.197
welt|Wo liegt Kinshasa?|Kinshasa, DR Kongo|-4.325|15.322
welt|Wo liegt Luanda?|Luanda, Angola|-8.838|13.234
welt|Wo liegt Windhoek?|Windhoek, Namibia|-22.570|17.084
welt|Wo liegt Johannesburg?|Johannesburg, Südafrika|-26.204|28.047
welt|Wo liegt Jerusalem?|Jerusalem|31.778|35.225
welt|Wo liegt Beirut?|Beirut, Libanon|33.889|35.495
welt|Wo liegt Riad?|Riad, Saudi-Arabien|24.633|46.717
welt|Wo liegt Doha?|Doha, Katar|25.286|51.533
welt|Wo liegt Baku?|Baku, Aserbaidschan|40.377|49.892
welt|Wo liegt Tiflis?|Tiflis, Georgien|41.717|44.783
welt|Wo liegt Kabul?|Kabul, Afghanistan|34.533|69.166
welt|Wo liegt Karatschi?|Karatschi, Pakistan|24.860|67.010
welt|Wo liegt Taschkent?|Taschkent, Usbekistan|41.311|69.280
welt|Wo liegt Kalkutta?|Kalkutta, Indien|22.573|88.364
welt|Wo liegt Dhaka?|Dhaka, Bangladesch|23.763|90.389
welt|Wo liegt Kuala Lumpur?|Kuala Lumpur, Malaysia|3.148|101.695
welt|Wo liegt Ho-Chi-Minh-Stadt?|Ho-Chi-Minh-Stadt, Vietnam|10.776|106.701
welt|Wo liegt Taipeh?|Taipeh, Taiwan|25.038|121.564
welt|Wo liegt Osaka?|Osaka, Japan|34.694|135.502
welt|Wo liegt Nowosibirsk?|Nowosibirsk, Russland|55.030|82.920
welt|Wo liegt Melbourne?|Melbourne, Australien|-37.814|144.963
welt|Wo liegt Brisbane?|Brisbane, Australien|-27.468|153.028
welt|Wo liegt Wellington?|Wellington, Neuseeland|-41.289|174.777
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
bau|Wo steht der Eiffelturm?|Paris, Frankreich|48.858|2.294
bau|Wo steht das Kolosseum?|Rom, Italien|41.890|12.492
bau|Wo steht der Big Ben?|London, England|51.501|-0.125
bau|Wo steht die Freiheitsstatue?|New York, USA|40.689|-74.044
bau|Wo steht das Weiße Haus?|Washington, D.C., USA|38.898|-77.037
bau|Wo steht das Brandenburger Tor?|Berlin|52.516|13.378
bau|Wo steht die Hagia Sophia?|Istanbul, Türkei|41.008|28.980
bau|Wo steht der Parthenon-Tempel?|Athen, Griechenland|37.971|23.727
bau|Wo steht die Frauenkirche, die nach der Wende wieder aufgebaut wurde?|Dresden|51.052|13.742
bau|Wo steht die Burg Hohenzollern?|Bei Hechingen, Baden-Württemberg|48.323|8.968
bau|Wo steht die höchste Kirche der Welt, das Münster?|Ulm|48.399|9.992
bau|Wo steht Schloss Sanssouci?|Potsdam|52.404|13.038
bau|Wo steht das Hermannsdenkmal?|Bei Detmold, Nordrhein-Westfalen|51.912|8.839
bau|Wo steht das Schloss Schönbrunn?|Wien, Österreich|48.185|16.312
bau|Wo steht das Guggenheim-Museum mit der geschwungenen Titanfassade?|Bilbao, Spanien|43.269|-2.934
bau|Wo steht das römische Aquädukt Pont du Gard?|Südfrankreich|43.947|4.535
bau|Wo steht das Viadukt von Millau?|Millau, Frankreich|44.077|3.023
bau|Wo steht der Hadrianswall?|Nordengland|55.024|-2.293
bau|Wo stehen die Meteora-Klöster auf den Felsen?|Bei Kalambaka, Griechenland|39.714|21.631
bau|Wo steht der CN Tower?|Toronto, Kanada|43.643|-79.387
bau|Wo steht die Space Needle?|Seattle, USA|47.620|-122.349
bau|Wo steht der Gateway Arch?|St. Louis, USA|38.625|-90.185
bau|Wo stehen die Petronas Towers?|Kuala Lumpur, Malaysia|3.158|101.712
bau|Wo steht die Shwedagon-Pagode?|Rangun, Myanmar|16.798|96.150
bau|Wo steht die Tempelanlage Borobudur?|Java, Indonesien|-7.608|110.204
bau|Wo steht der Goldene Tempel der Sikhs?|Amritsar, Indien|31.620|74.876
bau|Wo steht der Potala-Palast?|Lhasa, Tibet|29.658|91.117
bau|Wo steht die Kaaba?|Mekka, Saudi-Arabien|21.422|39.826
bau|Wo stehen die Tempel von Abu Simbel?|Südägypten|22.337|31.626
bau|Wo stehen die Felsenkirchen von Lalibela?|Äthiopien|12.032|39.041
bau|Wo steht der Drei-Schluchten-Damm?|Jangtse, China|30.823|111.003
bau|Wo liegt der Assuan-Staudamm?|Assuan, Ägypten|23.970|32.878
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
natur|Wo liegt Hawaii?|Hawaii, USA|21.307|-157.858
natur|Wo liegt Madagaskar?|Madagaskar|-19.400|46.700
natur|Wo liegt Mallorca?|Spanien|39.600|2.950
natur|Wo liegt Kreta?|Griechenland|35.200|24.900
natur|Wo liegt Teneriffa?|Kanarische Inseln, Spanien|28.270|-16.600
natur|Wo liegt Bali?|Indonesien|-8.400|115.150
natur|Wo liegen die Malediven?|Malé, Malediven|4.175|73.509
natur|Wo liegt Helgoland?|Nordsee, Deutschland|54.182|7.886
natur|Wo liegt der Mont Blanc?|Frankreich/Italien|45.833|6.865
natur|Wo liegt der Großglockner?|Österreich|47.074|12.695
natur|Wo liegt der Watzmann?|Berchtesgaden, Bayern|47.555|12.922
natur|Wo liegt der Feldberg im Schwarzwald?|Baden-Württemberg|47.874|8.004
natur|Wo liegt der Bodensee?|Deutschland/Schweiz/Österreich|47.650|9.330
natur|Wo liegt der Chiemsee?|Bayern|47.890|12.450
natur|Wo liegt Rügen?|Ostsee, Deutschland|54.450|13.400
natur|Wo liegt Sylt?|Nordsee, Deutschland|54.900|8.330
natur|Wo liegt der Gardasee?|Italien|45.630|10.670
natur|Wo liegt der Plattensee?|Ungarn|46.830|17.730
natur|Wo liegt der Vulkan Stromboli?|Bei Sizilien, Italien|38.789|15.213
natur|Wo liegt der Olymp?|Griechenland|40.086|22.359
natur|Wo liegt der Elbrus?|Kaukasus, Russland|43.355|42.439
natur|Wo liegt der Ararat?|Türkei|39.702|44.298
natur|Wo liegt der Denali?|Alaska, USA|63.069|-151.007
natur|Wo liegt der Aconcagua?|Argentinien|-32.653|-70.011
natur|Wo liegt der K2?|Pakistan/China|35.882|76.513
natur|Wo liegt der Popocatépetl?|Mexiko|19.022|-98.628
natur|Wo liegt der Tafelberg?|Kapstadt, Südafrika|-33.957|18.403
natur|Wo liegt der Krakatau?|Indonesien|-6.102|105.423
natur|Wo liegt der Mount Cook?|Neuseeland|-43.595|170.142
natur|Wo liegt das Death Valley?|Kalifornien, USA|36.450|-116.850
natur|Wo liegt der Yosemite-Nationalpark?|Kalifornien, USA|37.850|-119.550
natur|Wo liegt der Ngorongoro-Krater?|Tansania|-3.170|35.580
natur|Wo liegt der Aralsee?|Kasachstan/Usbekistan|44.900|59.700
natur|Wo liegt der Salto Ángel, der höchste Wasserfall der Welt?|Venezuela|5.968|-62.536
natur|Wo liegt Korsika?|Frankreich|42.150|9.080
natur|Wo liegt Zypern?|Zypern|35.050|33.200
natur|Wo liegt Rhodos?|Griechenland|36.170|27.920
natur|Wo liegt Madeira?|Portugal|32.750|-17.000
natur|Wo liegt Sansibar?|Tansania|-6.130|39.360
natur|Wo liegt Mauritius?|Mauritius|-20.280|57.550
natur|Wo liegt Tasmanien?|Australien|-42.000|146.600
natur|Wo liegt Spitzbergen?|Norwegen|78.400|16.500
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
gesch|Wo wurde Goethe geboren?|Frankfurt am Main|50.111|8.678
gesch|Wo wurde Johann Sebastian Bach geboren?|Eisenach, Thüringen|50.971|10.323
gesch|Wo wurde Karl Marx geboren?|Trier|49.754|6.636
gesch|Wo wurde William Shakespeare geboren?|Stratford-upon-Avon, England|52.194|-1.708
gesch|Wo wurde Christoph Kolumbus geboren?|Genua, Italien|44.407|8.934
gesch|Wo wurde Leonardo da Vinci geboren?|Vinci, Italien|43.783|10.917
gesch|Wo versteckte sich Anne Frank?|Amsterdam, Niederlande|52.375|4.884
gesch|Wo wurde Karl der Große begraben?|Aachen|50.775|6.084
gesch|Wo herrschten 1534 und 1535 die Täufer?|Münster|51.962|7.628
gesch|Wo tagte 1848 das erste gesamtdeutsche Parlament?|Paulskirche, Frankfurt am Main|50.111|8.681
gesch|Wo wurde 1919 die Verfassung der ersten deutschen Republik beschlossen?|Weimar|50.980|11.325
gesch|Wo wurde 1871 das Deutsche Kaiserreich ausgerufen?|Spiegelsaal, Versailles, Frankreich|48.805|2.120
gesch|Wo standen ab 1945 die Hauptkriegsverbrecher vor Gericht?|Nürnberg|49.454|11.049
gesch|Wo trafen sich Churchill, Roosevelt und Stalin im Februar 1945?|Jalta, Krim|44.468|34.143
gesch|Wo fiel die erste Atombombe?|Hiroshima, Japan|34.395|132.454
gesch|Wo lag der Stützpunkt, den Japan 1941 überfiel?|Pearl Harbor, Hawaii, USA|21.365|-157.950
gesch|Wo tobte 1916 die längste Schlacht des Ersten Weltkriegs?|Verdun, Frankreich|49.160|5.388
gesch|Wo wurde Julius Caesar ermordet?|Rom, Italien|41.895|12.477
gesch|Wo kämpften die 300 Spartaner gegen die Perser?|Thermopylen, Griechenland|38.797|22.537
gesch|Wo lag Babylon?|Irak|32.543|44.421
gesch|Wo fand man 1922 das Grab von Tutanchamun?|Tal der Könige, Ägypten|25.740|32.601
gesch|Wo lag Tenochtitlan, die Hauptstadt der Azteken?|Mexiko-Stadt|19.435|-99.132
gesch|Wo begann 1773 mit Tee im Hafenbecken der Aufstand gegen die Briten?|Boston, USA|42.352|-71.051
gesch|Wo sprang Felix Baumgartner 2012 aus der Stratosphäre ab?|Roswell, New Mexico, USA|33.307|-104.530
gesch|Wo zerbrach 1937 das Luftschiff Hindenburg?|Lakehurst, New Jersey, USA|40.030|-74.326
gesch|Wo beschädigte 2011 ein Tsunami ein Atomkraftwerk?|Fukushima, Japan|37.421|141.033
gesch|Wo fanden 1936 die Olympischen Sommerspiele statt?|Berlin|52.515|13.239
gesch|Wo fanden 1972 die Olympischen Sommerspiele statt?|München|48.173|11.546
gesch|Wo steht das berühmteste Tennisstadion mit Rasen?|Wimbledon, London, England|51.434|-0.214
gesch|Wo gewann Spanien 2010 das WM-Finale?|Johannesburg, Südafrika|-26.235|27.983
gesch|Wo steht das Sambodrom, das berühmteste Karnevalsstadion der Welt?|Rio de Janeiro, Brasilien|-22.911|-43.197
`;
