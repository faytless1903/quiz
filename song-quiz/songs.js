// Songs nach Genre. Eine Zeile pro Song: Jahr Titel|Interpret|weitere gültige Interpreten (mit ;)|weitere gültige Titel (mit ;)
// Das Jahr ist die Erstveröffentlichung und bestimmt das Jahrzehnt. Kein Song darf doppelt vorkommen.
const CATS=[
{id:'deutschrap',t:'Deutschrap',d:`1992 Die da!?|Die Fantastischen Vier|Fanta 4;Fanta Vier;Fantastischen Vier
1995 Sie ist weg|Die Fantastischen Vier|Fanta 4;Fanta Vier;Fantastischen Vier
1999 MfG|Die Fantastischen Vier|Fanta 4;Fanta Vier;Fantastischen Vier|Mit freundlichen Grüßen
1996 Jein|Fettes Brot
2005 Emanuela|Fettes Brot
2008 Bettina, zieh dir bitte etwas an|Fettes Brot||Bettina
1997 A-N-N-A|Freundeskreis||Anna
2000 Türlich, Türlich (sicher, Dicker)|Das Bo||Türlich
2011 Easy|Cro
2014 Traum|Cro
2015 Bye Bye|Cro
2008 Alles neu|Peter Fox
2008 Haus am See|Peter Fox
2009 Schwarz zu blau|Peter Fox
2012 Bilder im Kopf|Sido
2004 Mein Block|Sido
2015 Astronaut|Sido|Andreas Bourani;Bourani
2008 Für immer jung|Bushido|Karel Gott
2007 Alles verloren|Bushido
2006 Von der Skyline zum Bordstein zurück|Bushido
2016 Palmen aus Plastik|Bonez MC|RAF Camora;Bonez;RAF
2016 Ohne mein Team|Bonez MC|RAF Camora;Maxwell;Bonez;RAF
2018 500 PS|Bonez MC|RAF Camora;Bonez;RAF
2017 Was du Liebe nennst|Bausa
2019 Roller|Apache 207|Apache
2023 Komet|Udo Lindenberg|Apache 207;Apache;Lindenberg
2012 Lila Wolken|Marteria|Yasha;Miss Platnum
2014 Kids (2 Finger an den Kopf)|Marteria
2014 OMG!|Marteria
2015 Lieblingsmensch|Namika
1993 Tag am Meer|Die Fantastischen Vier|Fanta 4;Fanta Vier;Fantastischen Vier
2004 Troy|Die Fantastischen Vier|Fanta 4;Fanta Vier;Fantastischen Vier
2018 Zusammen|Die Fantastischen Vier|Fanta 4;Fanta Vier;Fantastischen Vier;Clueso
1995 Nordisch by Nature|Fettes Brot
2001 Schwule Mädchen|Fettes Brot
2005 An Tagen wie diesen|Fettes Brot|Pascal Finkenauer
1998 Füchse|Beginner|Absolute Beginner;Samy Deluxe
1998 Liebes Lied|Beginner|Absolute Beginner
2016 Ahnma|Beginner|Absolute Beginner;Gzuz;Gentleman
2001 Weck mich auf|Samy Deluxe
2000 Grüne Brille|Dynamite Deluxe|Samy Deluxe
1999 Reimemonster|Afrob|Ferris MC
1999 Mit Dir|Freundeskreis|Joy Denalane
1999 Esperanto|Freundeskreis
2000 King of Rap|Kool Savas|Savas
2002 Der beste Tag meines Lebens|Kool Savas|Savas
2011 Aura|Kool Savas|Savas
2006 Augen auf|Sido
2006 Straßenjunge|Sido||Strassenjunge
2009 Hey du!|Sido
2010 Der Himmel soll warten|Sido|Adel Tawil
2013 Einer dieser Steine|Sido|Mark Forster
2019 Tausend Tattoos|Sido
2006 Sonnenbank Flavour|Bushido
2006 Janine|Bushido
2010 Alles wird gut|Bushido
2018 Für euch alle|Bushido|Samra;Capital Bra
2005 NDW 2005|Fler||Neue Deutsche Welle
2001 Dickes B|Seeed|Black Kappa
2005 Ding|Seeed
2012 Augenbling|Seeed
2022 Zukunft Pink|Peter Fox|Inéz
2010 Verstrahlt|Marteria|Yasha
2012 Du|Cro
2012 Einmal um die Welt|Cro
2013 Whatever|Cro
2012 Chabos wissen wer der Babo ist|Haftbefehl|Farid Bang|Chabos
2014 Ich rolle mit meim Besten|Haftbefehl|Marteria
2018 Baller los|MERO
2019 Wolke 10|MERO
2019 Cherry Lady|Capital Bra
2019 Prinzessa|Capital Bra
2018 One Night Stand|Capital Bra
2018 Neymar|Capital Bra|Ufo361
2018 Berlin lebt|Capital Bra
2019 Tilidin|Samra|Capital Bra
2019 Wieder Lila|Samra|Capital Bra
2016 Kokaina|Miami Yacine
2018 Magisch|Olexesh|Edin
2018 Standard|KitschKrieg|Trettmann;Gringo;Ufo361;Gzuz
2019 Kein Problem|Apache 207|Apache
2019 200 km/h|Apache 207|Apache
2020 Bläulich|Apache 207|Apache
2020 Fame|Apache 207|Apache
2020 Boot|Apache 207|Apache
2023 Breaking Your Heart|Apache 207|Apache
2010 Dreh den Swag auf|Money Boy
2013 Willst du|Alligatoah
2015 Du bist schön|Alligatoah
2015 Hurra die Welt geht unter|K.I.Z|Henning May;KIZ
2017 VIP in der Psychiatrie|K.I.Z|KIZ
2011 So perfekt|Casper|Marteria
2011 Auf und davon|Casper
2013 Im Ascheregen|Casper
2013 Hinterland|Casper
2018 Champion Sound|Marteria|Casper
2016 Erfolg ist kein Glück|Kontra K
2015 Wölfe|Kontra K
2016 An deiner Seite|Kontra K
2017 Primo|RAF Camora|RAF
2017 Andere Liga|RAF Camora|RAF
2019 Gib ihm|SHIRIN DAVID
2021 Lieben wir|SHIRIN DAVID
2021 Ich darf das|SHIRIN DAVID
2024 Bauch Beine Po|SHIRIN DAVID
2020 Airwaves|Pashanim
2021 Sommergewitter|Pashanim
2023 Friesenjung|Ski Aggu|Joost;Otto Waalkes;Otto
2022 Party Sahne|Ski Aggu
2022 Beautiful Girl|Luciano
2022 Bamba|Luciano|Aitch;BIA
2021 Frisch|01099
2021 Durstlöscher|01099
2022 Nachts wach|Miksu / Macloud|makko;Miksu;Macloud
2019 Vermissen|Juju|Henning May
2015 Bist du real|KC Rebell|Moé
2018 Tamam Tamam|Summer Cem
2018 Casanova|Summer Cem|Bausa
2020 90-60-111|SHIRIN DAVID
2017 Bitte Spitte 5.0|RIN
2017 Bros|RIN
2018 Cataleya|Eno
2019 Affalterbach|Shindy
2018 DODI|Shindy
2013 Panamera Flow|Shindy
2018 Melodien|Capital Bra|Juju
2019 Hardcore High|Juju
2016 Mörder|Bonez MC|RAF Camora
2016 An ihnen vorbei|Bonez MC|RAF Camora
2018 Kokain|Bonez MC|RAF Camora;Gzuz
2018 Was hast du gedacht|Gzuz
2009 Beweg dein Arsch|Sido|Kitty Kat;Tony D
1998 Hammerhart|Beginner|Absolute Beginner
2003 Gustav Gans|Beginner|Absolute Beginner
2000 Wie jetzt|Dynamite Deluxe
2005 Aufstehn!|Seeed|Cee-Lo Green|Aufstehen
2006 Schwinger|Seeed
2019 Ticket|Seeed
2014 Bad Chick|Cro
2017 Unendlichkeit|Cro
2010 Sekundenschlaf|Marteria|Peter Fox
2017 Aliens|Marteria|Teutilla`},
{id:'deutschpop',t:'Deutschpop',d:`1983 99 Luftballons|Nena
1985 Rock Me Amadeus|Falco
1984 Männer|Herbert Grönemeyer|Grönemeyer
1984 Bochum|Herbert Grönemeyer|Grönemeyer
2002 Mensch|Herbert Grönemeyer|Grönemeyer
1983 Major Tom (völlig losgelöst)|Peter Schilling||Major Tom;Völlig losgelöst
1981 Skandal im Sperrbezirk|Spider Murphy Gang
2004 Perfekte Welle|Juli
2004 Symphonie|Silbermond
2006 Das Beste|Silbermond
2005 Nur ein Wort|Wir sind Helden
2005 Dieser Weg|Xavier Naidoo|Naidoo
2002 Ein Kompliment|Sportfreunde Stiller
2014 Auf uns|Andreas Bourani|Bourani
2016 80 Millionen|Max Giesinger|Giesinger
2016 Chöre|Mark Forster|Forster
2014 Au revoir|Mark Forster|Forster;Sido
2013 Lieder|Adel Tawil|Tawil
2013 Applaus, Applaus|Sportfreunde Stiller
1985 Ohne dich (schlaf' ich heut Nacht nicht ein)|Münchener Freiheit|Münchner Freiheit|Ohne dich
1982 Sternenhimmel|Hubert Kah
1981 Der Kommissar|Falco
2018 Cordula Grün|Josh.
1982 Nur geträumt|Nena
1983 Leuchtturm|Nena
1984 Irgendwie, irgendwo, irgendwann|Nena
2005 Liebe ist|Nena
1982 Da Da Da ich lieb dich nicht du liebst mich nicht aha aha aha|Trio||Da Da Da
1982 Ich will Spaß|Markus
1980 Hurra, hurra, die Schule brennt|Extrabreit
1981 Goldener Reiter|Joachim Witt|Witt
1981 Eisbär|Grauzone
1983 Codo|DÖF||Codo der Dritte
1982 Carbonara|Spliff
1981 Schickeria|Spider Murphy Gang
1984 Flugzeuge im Bauch|Herbert Grönemeyer|Grönemeyer;Oli P
1988 Was soll das|Herbert Grönemeyer|Grönemeyer
1984 Alkohol|Herbert Grönemeyer|Grönemeyer
2002 Der Weg|Herbert Grönemeyer|Grönemeyer
1983 Sonderzug nach Pankow|Udo Lindenberg|Lindenberg
2011 Cello|Udo Lindenberg|Lindenberg;Clueso
1985 Dein ist mein ganzes Herz|Heinz Rudolf Kunze|Kunze
2015 Wie schön du bist|Sarah Connor
2019 Vincent|Sarah Connor
1995 Abenteuerland|PUR
1990 Lena|PUR
1998 Flugzeuge im Bauch|Oli.P|Oli P;Grönemeyer
2004 Und wenn ein Lied|Söhne Mannheims|Xavier Naidoo
2003 Ich kenne nichts (das so schön ist wie du)|Xavier Naidoo|Naidoo;RZA|Ich kenne nichts
1998 Sie sieht mich nicht|Xavier Naidoo|Naidoo
2007 Vom selben Stern|Ich + Ich|Ich und Ich
2007 Stark|Ich + Ich|Ich und Ich
2009 Pflaster|Ich + Ich|Ich und Ich
2008 So soll es bleiben|Ich + Ich|Ich und Ich
2004 Liebe ist alles|Rosenstolz
2008 Gib mir Sonne|Rosenstolz
2006 Ich bin ich (Wir sind wir)|Rosenstolz
2004 Geile Zeit|Juli
2006 Dieses Leben|Juli
2010 Elektrisches Gefühl|Juli
2009 Irgendwas bleibt|Silbermond
2004 Durch die Nacht|Silbermond
2015 Leichtes Gepäck|Silbermond
2003 Guten Tag|Wir sind Helden||Guten Tag (Die Reklamation)
2003 Müssen nur wollen|Wir sind Helden
2003 Denkmal|Wir sind Helden
2005 Gekommen um zu bleiben|Wir sind Helden
2006 '54, '74, '90, 2006|Sportfreunde Stiller||54 74 90 2006
2013 New York, Rio, Rosenheim|Sportfreunde Stiller
2016 Wenn sie tanzt|Max Giesinger|Giesinger
2014 Bauch und Kopf|Mark Forster|Forster
2015 Flash mich|Mark Forster|Forster
2016 Wir sind groß|Mark Forster|Forster
2017 Sowieso|Mark Forster|Forster
2020 Übermorgen|Mark Forster|Forster
2011 Nur in meinem Kopf|Andreas Bourani|Bourani
2014 Hey|Andreas Bourani|Bourani
2017 Ist da jemand|Adel Tawil|Tawil
2017 Leiser|LEA
2018 Zu dir|LEA
2019 110|LEA|Capital Bra;Samra
2020 Treppenhaus|LEA
2016 Oft gefragt|AnnenMayKantereit|AMK
2016 Pocahontas|AnnenMayKantereit|AMK
2016 Barfuß am Klavier|AnnenMayKantereit|AMK
2018 Ausgehen|AnnenMayKantereit|AMK
2016 Musik sein|Wincent Weiss
2017 Feuerwerk|Wincent Weiss
2018 An Wunder|Wincent Weiss
2009 Stadt|Cassandra Steen|Adel Tawil
2010 Geboren um zu leben|Unheilig
2008 Allein Allein|Polarkreis 18
2007 Hamma!|Culcha Candela
2009 Monsta|Culcha Candela
2011 Still|Jupiter Jones
2010 Wie soll ein Mensch das ertragen|Philipp Poisel|Poisel
2010 Eiserner Steg|Philipp Poisel|Poisel
2006 Chicago|Clueso
2008 Gewinner|Clueso
2010 Halt dich an mir fest|Revolverheld|Marta Jandová
2013 Ich lass für dich das Licht an|Revolverheld
2014 Lass uns gehen|Revolverheld
2006 Freunde bleiben|Revolverheld
2022 Wildberry Lillet|Nina Chuba
2023 Mangos mit Chili|Nina Chuba
2022 Sie weiß|AYLIVA|Mero
2023 Hässlich|AYLIVA
2022 Bei Nacht|AYLIVA
2023 Rote Flaggen|Berq
2024 Tau mich auf|Zartmann
2024 Wunder|AYLIVA|Apache 207;Apache
2021 Drei Uhr Nachts|Mark Forster|LEA;Forster
2021 Wer wenn nicht wir|Wincent Weiss
1998 Du trägst keine Liebe in dir|Echt
1999 Weinst du|Echt
1993 Alles nur geklaut|Die Prinzen
1991 Millionär|Die Prinzen
2001 Deutschland|Die Prinzen
1992 Küssen verboten|Die Prinzen
2011 Nur noch kurz die Welt retten|Tim Bendzko
2011 Wenn Worte meine Sprache wären|Tim Bendzko
2016 Keine Maschine|Tim Bendzko
2010 Da müsste Musik sein|Wise Guys
2014 Zuhause|Adel Tawil|Matisyahu
2008 Wo fängt dein Himmel an?|Philipp Poisel
2010 Froh dabei zu sein|Philipp Poisel
2014 Wolke 4|Philipp Dittberner|Marv
2015 Das ist dein Leben|Philipp Dittberner
2001 Jetzt ist Sommer|Wise Guys
2018 Je ne parle pas français|Namika|Black M
2016 Kogong|Mark Forster
2019 194 Länder|Mark Forster
2017 Frische Luft|Wincent Weiss
2015 Regenbogenfarben|Kerstin Ott
1984 1000 und 1 Nacht (Zoom!)|Klaus Lage|Klaus Lage Band|Tausend und eine Nacht;1000 und 1 Nacht
1987 Tausendmal du|Münchener Freiheit
1981 Fred vom Jupiter|Andreas Dorau
1983 Kleine Taschenlampe brenn|Markus|Nena
1983 Bruttosozialprodukt|Geier Sturzflug
1986 Kinder an die Macht|Herbert Grönemeyer
2007 Stück vom Himmel|Herbert Grönemeyer`},
{id:'deutschrock',t:'Deutschrock',d:`1988 Westerland|Die Ärzte|Ärzte
1993 Schrei nach Liebe|Die Ärzte|Ärzte
1998 Männer sind Schweine|Die Ärzte|Ärzte
2012 Tage wie diese|Die Toten Hosen|Toten Hosen
1988 Hier kommt Alex|Die Toten Hosen|Toten Hosen
1997 Du hast|Rammstein
2001 Sonne|Rammstein
1997 Engel|Rammstein
2005 Durch den Monsun|Tokio Hotel
1984 Zu spät|Die Ärzte|Ärzte
1993 Mach die Augen zu|Die Ärzte|Ärzte
2000 Wie es geht|Die Ärzte|Ärzte
2003 Unrockbar|Die Ärzte|Ärzte
2004 Deine Schuld|Die Ärzte|Ärzte
2007 Junge|Die Ärzte|Ärzte
2008 Lasse redn|Die Ärzte|Ärzte|Lasse reden
2012 M&F|Die Ärzte|Ärzte|Männer und Frauen
1996 Zehn kleine Jägermeister|Die Toten Hosen|Toten Hosen|10 kleine Jägermeister
1993 Alles aus Liebe|Die Toten Hosen|Toten Hosen
1993 Wünsch DIR was|Die Toten Hosen|Toten Hosen
1999 Bayern|Die Toten Hosen|Toten Hosen
2002 Steh auf, wenn du am Boden bist|Die Toten Hosen|Toten Hosen
2002 Nur zu Besuch|Die Toten Hosen|Toten Hosen
2012 Altes Fieber|Die Toten Hosen|Toten Hosen
2012 Das ist der Moment|Die Toten Hosen|Toten Hosen
2017 Unter den Wolken|Die Toten Hosen|Toten Hosen
2001 Ich will|Rammstein
2001 Mein Herz brennt|Rammstein
2004 Amerika|Rammstein
2004 Ohne dich|Rammstein
2005 Rosenrot|Rammstein
2019 Deutschland|Rammstein
2019 Radio|Rammstein
2019 Ausländer|Rammstein
2022 Zeit|Rammstein
2022 Adieu|Rammstein
2005 Schrei|Tokio Hotel
2007 Übers Ende der Welt|Tokio Hotel
2007 Spring nicht|Tokio Hotel
2012 Ich will nicht nach Berlin|Kraftklub
2012 Songs für Liam|Kraftklub
2014 Unsere Fans|Kraftklub
2017 Chemie Chemie Ya|Kraftklub
2022 Fahr mit mir (4x4)|Kraftklub|Tokio Hotel
2005 Die Perfektion|Madsen
1994 Ohne Dich|Selig
1987 Freiheit|Marius Müller-Westernhagen|Westernhagen
1989 Sexy|Marius Müller-Westernhagen|Westernhagen
1978 Mit Pfefferminz bin ich dein Prinz|Marius Müller-Westernhagen|Westernhagen
1994 Es geht mir gut|Marius Müller-Westernhagen|Westernhagen
1998 Wieder hier|Marius Müller-Westernhagen|Westernhagen
1981 Verdamp lang her|BAP
2004 Augen auf!|OOMPH!
2001 Manchmal haben Frauen…|Die Ärzte||Manchmal haben Frauen
1996 3-Tage-Bart|Die Ärzte||Drei-Tage-Bart
2007 Lied vom Scheitern|Die Ärzte
2012 zeiDverschwÄndung|Die Ärzte
1990 Azzurro|Die Toten Hosen
1996 Nichts bleibt für die Ewigkeit|Die Toten Hosen
2002 Frauen dieser Welt|Die Toten Hosen
2012 Draußen vor der Tür|Die Toten Hosen
2004 Keine Lust|Rammstein
2004 Mein Teil|Rammstein
2009 Pussy|Rammstein
2001 Links 2 3 4|Rammstein
2005 Rette mich|Tokio Hotel
2013 Schüsse in die Luft|Kraftklub`},
{id:'pop',t:'Pop',d:`1983 Thriller|Michael Jackson
1985 Material Girl|Madonna
2005 Hung Up|Madonna
2013 Wrecking Ball|Miley Cyrus
2009 Party in the U.S.A.|Miley Cyrus
2013 Roar|Katy Perry
2010 Teenage Dream|Katy Perry
2007 Bleeding Love|Leona Lewis
2013 Rude|MAGIC!
2012 Diamonds|Rihanna
2011 We Found Love|Rihanna|Calvin Harris
2007 Don't Stop the Music|Rihanna
2011 Moves Like Jagger|Maroon 5|Christina Aguilera
2014 Sugar|Maroon 5
2008 Love Story|Taylor Swift
2012 We Are Never Ever Getting Back Together|Taylor Swift
2017 New Rules|Dua Lipa
2018 One Kiss|Calvin Harris|Dua Lipa
2017 Havana|Camila Cabello
2019 Cruel Summer|Taylor Swift
2019 Señorita|Shawn Mendes|Camila Cabello
2016 Treat You Better|Shawn Mendes
2015 Stitches|Shawn Mendes
2011 What Makes You Beautiful|One Direction
2019 Dance Monkey|Tones and I
2018 Someone You Loved|Lewis Capaldi
2014 Thinking out Loud|Ed Sheeran
2017 Castle on the Hill|Ed Sheeran
2000 Oops!... I Did It Again|Britney Spears||Oops I Did It Again
2008 Womanizer|Britney Spears
2011 Born This Way|Lady Gaga
2018 Shallow|Lady Gaga|Bradley Cooper
2018 thank u, next|Ariana Grande||Thank you next
2019 7 rings|Ariana Grande||Seven rings
2014 Problem|Ariana Grande|Iggy Azalea
2015 Love Yourself|Justin Bieber|Bieber
2011 Set Fire to the Rain|Adele
1985 Take On Me|a-ha
1982 Africa|Toto
1982 Billie Jean|Michael Jackson
1982 Beat It|Michael Jackson
1983 Sweet Dreams (Are Made of This)|Eurythmics
1983 Girls Just Want to Have Fun|Cyndi Lauper
1989 Like a Prayer|Madonna
1984 Wake Me Up Before You Go-Go|Wham!|George Michael
1984 Careless Whisper|George Michael|Wham
1987 Never Gonna Give You Up|Rick Astley
1987 I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston
1983 Every Breath You Take|The Police|Sting
1985 Don't You (Forget About Me)|Simple Minds
1984 You're My Heart, You're My Soul|Modern Talking
1981 Tainted Love|Soft Cell
1984 Forever Young|Alphaville
1984 Purple Rain|Prince
1981 Down Under|Men at Work
1985 The Power of Love|Huey Lewis & The News|Huey Lewis
1984 Time After Time|Cyndi Lauper
1996 Wannabe|Spice Girls
1998 ...Baby One More Time|Britney Spears||Baby One More Time;Hit Me Baby One More Time
1999 I Want It That Way|Backstreet Boys
1997 Everybody (Backstreet's Back)|Backstreet Boys||Backstreet's Back
1997 Barbie Girl|Aqua
1998 Believe|Cher
1997 My Heart Will Go On|Céline Dion
1997 Torn|Natalie Imbruglia
1990 Nothing Compares 2 U|Sinéad O'Connor
1999 Mambo No. 5|Lou Bega||Mambo Number 5
1999 Livin' la Vida Loca|Ricky Martin
1992 All That She Wants|Ace of Base
1999 Genie in a Bottle|Christina Aguilera
2005 Hips Don't Lie|Shakira
2003 Toxic|Britney Spears
2001 Can't Get You Out of My Head|Kylie Minogue
2008 Viva la Vida|Coldplay
2002 Clocks|Coldplay
2008 Poker Face|Lady Gaga
2009 Bad Romance|Lady Gaga
2009 I Gotta Feeling|The Black Eyed Peas
2003 Where Is the Love?|The Black Eyed Peas
2002 Complicated|Avril Lavigne
2005 You're Beautiful|James Blunt
2008 I'm Yours|Jason Mraz
2001 Whenever, Wherever|Shakira
2003 Dragostea Din Tei|O-Zone
2008 Hot N Cold|Katy Perry
2002 Cry Me a River|Justin Timberlake|Timberlake
2010 Rolling in the Deep|Adele
2011 Someone Like You|Adele
2015 Hello|Adele
2011 Somebody That I Used to Know|Gotye|Kimbra
2012 Gangnam Style|PSY
2014 Uptown Funk|Mark Ronson|Bruno Mars
2010 Just the Way You Are|Bruno Mars
2017 Shape of You|Ed Sheeran
2017 Perfect|Ed Sheeran
2013 Happy|Pharrell Williams|Pharrell
2017 Despacito|Luis Fonsi|Daddy Yankee
2012 Radioactive|Imagine Dragons
2017 Believer|Imagine Dragons
2013 Counting Stars|OneRepublic
2013 Take Me to Church|Hozier
2013 Royals|Lorde
2014 Shake It Off|Taylor Swift
2014 Blank Space|Taylor Swift
2010 Firework|Katy Perry
2015 Sorry|Justin Bieber|Bieber
2014 Chandelier|Sia
2016 Can't Stop the Feeling!|Justin Timberlake|Timberlake
2019 Bad Guy|Billie Eilish
2013 Riptide|Vance Joy
2011 Call Me Maybe|Carly Rae Jepsen
2010 Pumped Up Kicks|Foster the People
2013 All of Me|John Legend
2015 Stressed Out|Twenty One Pilots
2019 Blinding Lights|The Weeknd|Weekend
2020 Save Your Tears|The Weeknd|Weekend
2020 Levitating|Dua Lipa
2019 Don't Start Now|Dua Lipa
2019 Watermelon Sugar|Harry Styles
2022 As It Was|Harry Styles
2021 drivers license|Olivia Rodrigo
2021 good 4 u|Olivia Rodrigo||Good for you
2020 Heat Waves|Glass Animals
2021 STAY|The Kid LAROI|Justin Bieber;Bieber
2021 MONTERO (Call Me By Your Name)|Lil Nas X
2021 Bad Habits|Ed Sheeran
2021 Shivers|Ed Sheeran
2021 Cold Heart (PNAU Remix)|Elton John|Dua Lipa
2021 Easy On Me|Adele
2022 Anti-Hero|Taylor Swift
2023 Flowers|Miley Cyrus
2022 Unholy|Sam Smith|Kim Petras
2024 Espresso|Sabrina Carpenter
2024 Beautiful Things|Benson Boone
2024 BIRDS OF A FEATHER|Billie Eilish
2023 Houdini|Dua Lipa
2023 Lose Control|Teddy Swims
2024 Die With A Smile|Lady Gaga|Bruno Mars
2024 APT.|ROSÉ|Bruno Mars
1976 Dancing Queen|ABBA
1975 Mamma Mia|ABBA
1979 Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA||Gimme Gimme Gimme
1978 Y.M.C.A.|Village People
1977 Stayin' Alive|Bee Gees
1978 I Will Survive|Gloria Gaynor
1974 Waterloo|ABBA
1976 Money, Money, Money|ABBA
1977 Take a Chance on Me|ABBA
1980 The Winner Takes It All|ABBA
1978 Rasputin|Boney M.
1976 Daddy Cool|Boney M.
1978 Rivers of Babylon|Boney M.
1979 Don't Stop 'Til You Get Enough|Michael Jackson
1977 I Feel Love|Donna Summer
1979 Hot Stuff|Donna Summer
1979 Video Killed the Radio Star|The Buggles|Buggles
1978 Le Freak|CHIC
1978 September|Earth, Wind & Fire|Earth Wind and Fire
1977 How Deep Is Your Love|Bee Gees
1972 Rocket Man (I Think It's Going to Be a Long, Long Time)|Elton John||Rocket Man
1970 Your Song|Elton John
1965 California Dreamin'|The Mamas & The Papas|Mamas and the Papas
1966 I'm a Believer|The Monkees|Monkees
1964 Oh, Pretty Woman|Roy Orbison||Pretty Woman
1969 I Want You Back|The Jackson 5|Jackson 5;Michael Jackson
1983 Flashdance... What a Feeling|Irene Cara||What a Feeling
1986 The Final Countdown|Europe
1988 Don't Worry Be Happy|Bobby McFerrin
1985 We Are the World|U.S.A. For Africa|USA for Africa
1987 (I've Had) The Time of My Life|Bill Medley|Jennifer Warnes|Time of My Life
1988 A Little Respect|Erasure
1989 The Look|Roxette
1986 It Must Have Been Love|Roxette
1991 Joyride|Roxette
1991 Black or White|Michael Jackson
1992 I Will Always Love You|Whitney Houston
1994 Love Is All Around|Wet Wet Wet
1995 Lemon Tree|Fool's Garden|Fools Garden
1995 Back for Good|Take That
1997 Angels|Robbie Williams
2000 Rock DJ|Robbie Williams
2002 Feel|Robbie Williams
1997 Truly Madly Deeply|Savage Garden
1998 Big Big World|Emilia
2006 Chasing Cars|Snow Patrol
2006 SexyBack|Justin Timberlake|Timberlake
2007 Apologize|Timbaland|OneRepublic
2007 Big Girls Don't Cry|Fergie
2008 I Kissed a Girl|Katy Perry
2008 Disturbia|Rihanna
2004 Fairytale Gone Bad|Sunrise Avenue
2010 California Gurls|Katy Perry|Snoop Dogg
2012 Story of My Life|One Direction
2010 Satellite|Lena|Lena Meyer-Landrut
2009 Fireflies|Owl City
2015 Can't Feel My Face|The Weeknd|Weekend
2016 Starboy|The Weeknd|Weekend;Daft Punk
2018 In My Mind|Dynoro|Gigi D'Agostino
2020 positions|Ariana Grande
2023 vampire|Olivia Rodrigo
2023 Dance The Night|Dua Lipa
2024 Good Luck, Babe!|Chappell Roan
2024 Too Sweet|Hozier
2024 Please Please Please|Sabrina Carpenter
2024 A Bar Song (Tipsy)|Shaboozey||Tipsy
2023 Stick Season|Noah Kahan
2024 Taste|Sabrina Carpenter
2025 Ordinary|Alex Warren
2025 Golden|HUNTR/X|Huntrix;KPop Demon Hunters
2025 The Fate of Ophelia|Taylor Swift
2025 Abracadabra|Lady Gaga
1982 Come On Eileen|Dexys Midnight Runners
1983 Karma Chameleon|Culture Club
1983 Total Eclipse of the Heart|Bonnie Tyler
1984 Holding Out for a Hero|Bonnie Tyler
1984 Ghostbusters|Ray Parker Jr.
1985 Live Is Life|Opus
1986 Brother Louie|Modern Talking
1985 Cheri, Cheri Lady|Modern Talking
1986 Papa Don't Preach|Madonna
1987 La Isla Bonita|Madonna
1990 Vogue|Madonna
1998 Frozen|Madonna
1987 Heaven Is a Place on Earth|Belinda Carlisle
1987 Bad|Michael Jackson
1987 Smooth Criminal|Michael Jackson
1995 Earth Song|Michael Jackson
1995 They Don't Care About Us|Michael Jackson
1988 Orinoco Flow|Enya
1989 Eternal Flame|The Bangles
1986 Walk Like an Egyptian|The Bangles
1992 Would I Lie to You?|Charles & Eddie
1993 Go West|Pet Shop Boys
1987 It's a Sin|Pet Shop Boys
1984 West End Girls|Pet Shop Boys
1996 Lovefool|The Cardigans
1997 Bitch|Meredith Brooks
1998 Ray of Light|Madonna
1999 Sing It Back|Moloko
1996 2 Become 1|Spice Girls
1999 Larger Than Life|Backstreet Boys
2000 It Wasn't Me|Shaggy
2000 Bye Bye Bye|*NSYNC|NSYNC
2001 Because I Got High|Afroman
2002 Sk8er Boi|Avril Lavigne
2002 Dirrty|Christina Aguilera
2002 Beautiful|Christina Aguilera
2003 White Flag|Dido
2004 This Love|Maroon 5
2004 She Will Be Loved|Maroon 5
2005 Bad Day|Daniel Powter
2007 Bubbly|Colbie Caillat
2008 Just Dance|Lady Gaga
2008 Mercy|Duffy
2008 So What|P!nk|Pink
2001 Get the Party Started|P!nk|Pink
2012 Try|P!nk|Pink
2009 TiK ToK|Ke$ha|Kesha
2009 Paparazzi|Lady Gaga
2009 Alejandro|Lady Gaga
2010 Grenade|Bruno Mars
2010 The Lazy Song|Bruno Mars
2012 Locked Out of Heaven|Bruno Mars
2012 When I Was Your Man|Bruno Mars
2011 Price Tag|Jessie J
2011 Video Games|Lana Del Rey
2012 Summertime Sadness|Lana Del Rey
2011 Paradise|Coldplay
2005 Fix You|Coldplay
2000 Yellow|Coldplay
2014 A Sky Full of Stars|Coldplay
2012 Skyfall|Adele
2012 Let Her Go|Passenger
2011 The A Team|Ed Sheeran
2014 Sing|Ed Sheeran
2017 Galway Girl|Ed Sheeran
2014 Stay with Me|Sam Smith
2014 All About That Bass|Meghan Trainor
2014 Stolen Dance|Milky Chance
2014 Budapest|George Ezra
2018 Shotgun|George Ezra
2015 What Do You Mean?|Justin Bieber
2015 Lush Life|Zara Larsson
2016 7 Years|Lukas Graham
2016 Cheap Thrills|Sia
2016 Cake by the Ocean|DNCE
2017 Attention|Charlie Puth
2017 Look What You Made Me Do|Taylor Swift
2017 What About Us|P!nk|Pink
2018 no tears left to cry|Ariana Grande
2018 In My Blood|Shawn Mendes
2019 Sucker|Jonas Brothers
2019 Memories|Maroon 5
2019 Circles|Post Malone
2018 lovely|Billie Eilish|Khalid
2021 Happier Than Ever|Billie Eilish
2021 deja vu|Olivia Rodrigo
2021 abcdefu|GAYLE
2022 Bad Habit|Steve Lacy
2022 I Ain't Worried|OneRepublic
2023 greedy|Tate McRae
2023 What Was I Made For?|Billie Eilish
2020 Pink Pony Club|Chappell Roan
2024 Fortnight|Taylor Swift`},
{id:'hiphop',t:'Rap international',d:`2002 Lose Yourself|Eminem
2000 The Real Slim Shady|Eminem
2002 Without Me|Eminem
2000 Stan|Eminem|Dido
1999 Still D.R.E.|Dr. Dre|Snoop Dogg
1999 The Next Episode|Dr. Dre|Snoop Dogg
2004 Drop It Like It's Hot|Snoop Dogg|Pharrell
2003 In da Club|50 Cent|Fifty Cent
2005 Candy Shop|50 Cent|Fifty Cent;Olivia
2003 P.I.M.P.|50 Cent|Fifty Cent
2005 Gold Digger|Kanye West|Jamie Foxx;Kanye
2007 Stronger|Kanye West|Kanye
2009 Empire State of Mind|JAY-Z|Alicia Keys
2003 99 Problems|JAY-Z
1994 Juicy|The Notorious B.I.G.|Notorious BIG;Biggie
1997 Hypnotize|The Notorious B.I.G.|Notorious BIG;Biggie
1995 California Love|2Pac|Tupac;Dr. Dre
2015 Hotline Bling|Drake
2018 God's Plan|Drake
2017 HUMBLE.|Kendrick Lamar
2024 Not Like Us|Kendrick Lamar
2018 SICKO MODE|Travis Scott|Drake
2016 goosebumps|Travis Scott|Kendrick Lamar
2012 Thrift Shop|Macklemore & Ryan Lewis|Macklemore
2011 Can't Hold Us|Macklemore & Ryan Lewis|Macklemore
2010 Black and Yellow|Wiz Khalifa
2015 See You Again|Wiz Khalifa|Charlie Puth
2002 Dilemma|Nelly|Kelly Rowland
2000 Ms. Jackson|OutKast||Miss Jackson
2004 Yeah!|USHER|Lil Jon;Ludacris
1986 Walk This Way|Run-DMC|Aerosmith
1990 U Can't Touch This|MC Hammer||Can't touch this
1995 Gangsta's Paradise|Coolio
1996 No Diggity|Blackstreet
1990 Ice Ice Baby|Vanilla Ice
2003 Hey Ya!|OutKast
2018 Old Town Road|Lil Nas X|Billy Ray Cyrus
2021 INDUSTRY BABY|Lil Nas X|Jack Harlow
2023 Paint The Town Red|Doja Cat
1979 Rapper's Delight|The Sugarhill Gang|Sugarhill Gang
1982 The Message|Grandmaster Flash & The Furious Five|Grandmaster Flash
1988 Straight Outta Compton|N.W.A.|NWA
1986 It's Tricky|Run-DMC
1986 (You Gotta) Fight for Your Right (To Party!)|Beastie Boys||Fight for Your Right
1987 Push It|Salt-N-Pepa|Salt N Pepa
1992 Jump Around|House of Pain
1992 Nuthin' But a "G" Thang|Dr. Dre|Snoop Dogg
1993 Insane in the Brain|Cypress Hill
1994 Regulate|Warren G|Nate Dogg
1998 Changes|2Pac|Tupac
1998 Gettin' Jiggy Wit It|Will Smith
1997 Men In Black|Will Smith
1999 My Name Is|Eminem
2010 Love the Way You Lie|Eminem|Rihanna
2010 Not Afraid|Eminem
2013 The Monster|Eminem|Rihanna
2020 Godzilla|Eminem|Juice WRLD
2002 Hot in Herre|Nelly
2005 My Humps|The Black Eyed Peas|Black Eyed Peas
2007 Low|Flo Rida|T-Pain
2009 Right Round|Flo Rida|Kesha
2010 Super Bass|Nicki Minaj
2014 Black Widow|Iggy Azalea|Rita Ora
2014 Fancy|Iggy Azalea|Charli XCX
2017 rockstar|Post Malone|21 Savage
2018 Sunflower|Post Malone|Swae Lee
2018 Lucid Dreams|Juice WRLD
2016 One Dance|Drake|Wizkid;Kyla
2020 WAP|Cardi B|Megan Thee Stallion
2017 Bodak Yellow|Cardi B
2019 The Box|Roddy Ricch
2020 ROCKSTAR|DaBaby|Roddy Ricch
2020 Laugh Now Cry Later|Drake|Lil Durk
2022 Super Freaky Girl|Nicki Minaj
2022 First Class|Jack Harlow
2023 FE!N|Travis Scott|Playboi Carti
2024 luther|Kendrick Lamar|SZA
2021 Body|Russ Millions|Tion Wayne
1993 Gin and Juice|Snoop Dogg|Snoop Doggy Dogg
1993 It Was a Good Day|Ice Cube
1994 Big Poppa|The Notorious B.I.G.|Biggie
1997 Mo Money Mo Problems|The Notorious B.I.G.|Biggie;Puff Daddy
1997 I'll Be Missing You|Puff Daddy|Faith Evans;Diddy
1993 Whoomp! (There It Is)|Tag Team
1998 It's Like That|Run-DMC|Jason Nevins;Run DMC
1999 Forgot About Dre|Dr. Dre|Eminem
2002 Cleanin' Out My Closet|Eminem
2004 Mockingbird|Eminem
2013 Rap God|Eminem
2005 Hate It or Love It|The Game|50 Cent
2004 Jesus Walks|Kanye West
2008 Heartless|Kanye West
2008 Lollipop|Lil Wayne
2008 A Milli|Lil Wayne
2008 Live Your Life|T.I.|Rihanna
2010 Airplanes|B.o.B|Hayley Williams
2011 Young, Wild & Free|Snoop Dogg|Wiz Khalifa;Bruno Mars
2013 Started from the Bottom|Drake
2018 In My Feelings|Drake
2014 Trap Queen|Fetty Wap
2017 DNA.|Kendrick Lamar
2012 Swimming Pools (Drank)|Kendrick Lamar
2018 This Is America|Childish Gambino
2017 Gucci Gang|Lil Pump
2016 Black Beatles|Rae Sremmurd
2016 Bad and Boujee|Migos
2017 Mask Off|Future
2015 White Iverson|Post Malone
2020 WHATS POPPIN|Jack Harlow`},
{id:'rock',t:'Rock',d:`1975 Bohemian Rhapsody|Queen
1977 We Will Rock You|Queen
1978 Don't Stop Me Now|Queen
1979 Highway to Hell|AC/DC
1990 Thunderstruck|AC/DC
1980 Back in Black|AC/DC
1972 Smoke on the Water|Deep Purple
1971 Stairway to Heaven|Led Zeppelin
1976 Hotel California|Eagles
1965 (I Can't Get No) Satisfaction|The Rolling Stones|Stones|Satisfaction
1966 Paint It Black|The Rolling Stones|Stones
1991 Enter Sandman|Metallica
1991 Nothing Else Matters|Metallica
1990 Wind of Change|Scorpions
1984 Rock You Like a Hurricane|Scorpions
1987 Welcome to the Jungle|Guns N' Roses
1987 Paradise City|Guns N' Roses
1999 Californication|Red Hot Chili Peppers|RHCP
1991 Under the Bridge|Red Hot Chili Peppers|RHCP
1991 Come as You Are|Nirvana
1992 Creep|Radiohead
2004 American Idiot|Green Day
1994 Basket Case|Green Day
1999 All the Small Things|blink-182
1984 Summer of '69|Bryan Adams
1968 Born to Be Wild|Steppenwolf
1974 Sweet Home Alabama|Lynyrd Skynyrd
1982 Should I Stay or Should I Go|The Clash
2008 Use Somebody|Kings of Leon
2001 Chop Suey!|System of a Down|SOAD
1970 Paranoid|Black Sabbath
1973 Dream On|Aerosmith
1986 Livin' on a Prayer|Bon Jovi
1982 Eye of the Tiger|Survivor
1983 Jump|Van Halen
1987 Sweet Child O' Mine|Guns N' Roses
1980 Another One Bites the Dust|Queen
1991 Smells Like Teen Spirit|Nirvana
1995 Wonderwall|Oasis
1997 Bitter Sweet Symphony|The Verve
1994 Zombie|The Cranberries
1991 Losing My Religion|R.E.M.
2000 In the End|Linkin Park
2003 Numb|Linkin Park
2003 Mr. Brightside|The Killers
2003 Bring Me to Life|Evanescence
2004 Boulevard of Broken Dreams|Green Day
2003 Seven Nation Army|The White Stripes
2004 Take Me Out|Franz Ferdinand
2001 How You Remind Me|Nickelback
2017 Beggin'|Måneskin
1968 Hey Jude|The Beatles|Beatles
1965 Yesterday|The Beatles|Beatles
1965 Help!|The Beatles|Beatles
1969 Here Comes the Sun|The Beatles|Beatles
1970 Let It Be|The Beatles|Beatles
1967 Light My Fire|The Doors|Doors
1964 The House of the Rising Sun|The Animals|Animals
1969 Bad Moon Rising|Creedence Clearwater Revival|CCR
1969 Proud Mary|Creedence Clearwater Revival|CCR
1971 Have You Ever Seen The Rain|Creedence Clearwater Revival|CCR
1969 Space Oddity|David Bowie|Bowie
1977 "Heroes"|David Bowie|Bowie
1979 Another Brick in the Wall, Pt. 2|Pink Floyd||Another Brick in the Wall
1975 Wish You Were Here|Pink Floyd
1978 Sultans of Swing|Dire Straits
1985 Money for Nothing|Dire Straits
1971 Imagine|John Lennon
1979 I Was Made for Lovin' You|KISS
1977 We Are the Champions|Queen
1984 I Want to Break Free|Queen
1984 Radio Ga Ga|Queen
1981 Under Pressure|Queen|David Bowie
1987 With or Without You|U2
1987 I Still Haven't Found What I'm Looking For|U2
2000 Beautiful Day|U2
1984 Born in the U.S.A.|Bruce Springsteen|Springsteen
1984 Dancing in the Dark|Bruce Springsteen|Springsteen
1989 Personal Jesus|Depeche Mode
1990 Enjoy the Silence|Depeche Mode
1986 You Give Love a Bad Name|Bon Jovi
2000 It's My Life|Bon Jovi
1983 Rebel Yell|Billy Idol
1981 I Love Rock 'N' Roll|Joan Jett & the Blackhearts|Joan Jett
1998 Iris|The Goo Goo Dolls|Goo Goo Dolls
1998 The Kids Aren't Alright|The Offspring|Offspring
1998 Pretty Fly (For a White Guy)|The Offspring|Offspring
1994 Self Esteem|The Offspring|Offspring
1995 Don't Look Back in Anger|Oasis
1997 Song 2|Blur
1997 Open Your Eyes|Guano Apes
1998 Lords of the Boards|Guano Apes
2000 Supergirl|Reamonn
2000 Last Resort|Papa Roach
2000 Kryptonite|3 Doors Down
2001 Fat Lip|Sum 41
2005 Best of You|Foo Fighters
1997 Everlong|Foo Fighters
2005 Feel Good Inc.|Gorillaz
2006 Welcome to the Black Parade|My Chemical Romance
2007 Misery Business|Paramore
2013 Do I Wanna Know?|Arctic Monkeys
2005 I Bet You Look Good on the Dancefloor|Arctic Monkeys
2008 Sex on Fire|Kings of Leon
2015 Ex's & Oh's|Elle King
2012 Ho Hey|The Lumineers|Lumineers
2013 Pompeii|Bastille
2017 Feel It Still|Portugal. The Man
2015 Heathens|Twenty One Pilots
2021 I WANNA BE YOUR SLAVE|Måneskin
2021 ZITTI E BUONI|Måneskin
2024 The Emptiness Machine|Linkin Park
2023 Lost|Linkin Park
2022 Black Summer|Red Hot Chili Peppers|RHCP
1974 Killer Queen|Queen
1979 Crazy Little Thing Called Love|Queen
1986 A Kind of Magic|Queen
1991 The Show Must Go On|Queen
1980 You Shook Me All Night Long|AC/DC
1976 T.N.T.|AC/DC||TNT
1976 Go Your Own Way|Fleetwood Mac
1977 Dreams|Fleetwood Mac
1987 Everywhere|Fleetwood Mac
1969 Whole Lotta Love|Led Zeppelin
1969 Fortunate Son|Creedence Clearwater Revival|CCR
1981 Start Me Up|The Rolling Stones|Rolling Stones
1973 Angie|The Rolling Stones|Rolling Stones
1984 Still Loving You|Scorpions
1991 November Rain|Guns N' Roses
1991 Don't Cry|Guns N' Roses
1998 Whiskey in the Jar|Metallica
1986 Master of Puppets|Metallica
1991 The Unforgiven|Metallica
1999 Otherside|Red Hot Chili Peppers
1999 Scar Tissue|Red Hot Chili Peppers
2002 By the Way|Red Hot Chili Peppers
2006 Snow (Hey Oh)|Red Hot Chili Peppers
1991 Lithium|Nirvana
1993 Heart-Shaped Box|Nirvana
2000 One Step Closer|Linkin Park
2001 Crawling|Linkin Park
2007 What I've Done|Linkin Park
2004 Holiday|Green Day
2004 Wake Me Up When September Ends|Green Day
2000 Teenage Dirtbag|Wheatus
2002 The Middle|Jimmy Eat World
2003 In the Shadows|The Rasmus
2003 Somewhere I Belong|Linkin Park
2003 I Miss You|blink-182
2005 Photograph|Nickelback
2008 Human|The Killers
2004 Somebody Told Me|The Killers
2002 No One Knows|Queens of the Stone Age
2007 The Pretender|Foo Fighters
1999 Learn to Fly|Foo Fighters
2006 Supermassive Black Hole|Muse
2009 Uprising|Muse
2003 Time Is Running Out|Muse
2006 Hey There Delilah|Plain White T's
2006 When You Were Young|The Killers
2015 Ride|Twenty One Pilots
2017 Thunder|Imagine Dragons
2012 Demons|Imagine Dragons
2021 Enemy|Imagine Dragons
2016 Human|Rag'n'Bone Man`},
{id:'dance',t:'Dance & EDM',d:`1993 What Is Love|Haddaway
1992 Rhythm Is a Dancer|Snap!
1993 Mr. Vain|Culture Beat
1998 Blue (Da Ba Dee)|Eiffel 65||Blue;I'm Blue
1996 Coco Jamboo|Mr. President
1993 No Limit|2 Unlimited
1996 Freed from Desire|Gala
2013 Get Lucky|Daft Punk|Pharrell Williams;Pharrell
2019 Roses (Imanbek Remix)|SAINt JHN|Imanbek
2013 Wake Me Up|Avicii|Aloe Blacc
2011 Levels|Avicii
2013 Hey Brother|Avicii
2011 Titanium|David Guetta|Sia;Guetta
2010 Memories|David Guetta|Kid Cudi;Guetta
2009 Sexy Bitch|David Guetta|Akon;Guetta|Sexy Chick
2000 One More Time|Daft Punk
1997 Around the World|Daft Punk
2013 Animals|Martin Garrix
2017 Scared to Be Lonely|Martin Garrix|Dua Lipa
2012 Don't You Worry Child|Swedish House Mafia|John Martin
2014 Summer|Calvin Harris
2011 Feel So Close|Calvin Harris
2016 This Is What You Came For|Calvin Harris|Rihanna
2015 Lean On|Major Lazer|DJ Snake;MØ
2014 Prayer in C (Robin Schulz Radio Edit)|Lilly Wood & The Prick|Robin Schulz;Lilly Wood
2014 Sun Goes Down|Robin Schulz|Jasmine Thompson
1999 Sandstorm|Darude
1995 Insomnia|Faithless
1998 Better Off Alone|Alice Deejay
1999 L'Amour toujours|Gigi D'Agostino|D'Agostino
1999 Bla Bla Bla|Gigi D'Agostino|D'Agostino
2002 Satisfaction|Benny Benassi|Benassi
2014 Firestone|Kygo|Conrad Sewell
2015 Faded|Alan Walker
2016 Closer|The Chainsmokers|Halsey
2017 Something Just Like This|The Chainsmokers|Coldplay
2012 Clarity|Zedd|Foxes
2014 Rather Be|Clean Bandit|Jess Glynne
2016 Bad Ideas|Alle Farben
1990 The Power|Snap!
1994 Cotton Eye Joe|Rednex
1995 Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|Scatman John||Scatman
1995 Be My Lover|La Bouche
1994 Saturday Night|Whigfield
1995 Boombastic|Shaggy||Mr. Boombastic
1994 Hyper Hyper|Scooter
1998 How Much Is the Fish?|Scooter
2002 Nessaja|Scooter
2001 Ramp! (The Logical Song)|Scooter||The Logical Song
2003 Maria (I Like It Loud)|Scooter|Marc Acardipane;Dick Rules|Maria
1983 Blue Monday|New Order
1998 Children|Robert Miles
1999 9 PM (Till I Come)|ATB||9 PM
1998 Music Sounds Better with You|Stardust
2000 Lady (Hear Me Tonight)|Modjo||Lady
2000 Around the World (La La La La La)|ATC||Around the World
2004 Call on Me|Eric Prydz
2005 Axel F|Crazy Frog
2005 World, Hold On|Bob Sinclar
2005 Love Generation|Bob Sinclar
2006 Rock This Party (Everybody Dance Now)|Bob Sinclar
2007 Relax, Take It Easy|MIKA
2008 Infinity 2008|Guru Josh Project|Guru Josh|Infinity
2009 When Love Takes Over|David Guetta|Kelly Rowland;Guetta
2009 Stereo Love|Edward Maya|Vika Jigulina
2010 We No Speak Americano|Yolanda Be Cool|DCUP
2010 Barbra Streisand|Duck Sauce
2010 Nein, Mann!|Laserkraft 3D
2010 Dynamite|Taio Cruz
2011 Party Rock Anthem|LMFAO
2011 Sexy And I Know It|LMFAO
2011 Mr. Saxobeat|Alexandra Stan
2012 Scream & Shout|will.i.am|Britney Spears
2013 Waves (Robin Schulz Radio Edit)|Mr. Probz|Robin Schulz|Waves
2015 Sugar|Robin Schulz|Francesco Yates
2015 Are You With Me|Lost Frequencies
2015 Ain't Nobody (Loves Me Better)|Felix Jaehn|Jasmine Thompson|Ain't Nobody
2014 Cheerleader (Felix Jaehn Remix)|OMI|Felix Jaehn|Cheerleader
2016 Don't Let Me Down|The Chainsmokers|Daya
2018 Happier|Marshmello|Bastille
2019 Piece Of Your Heart|Meduza|Goodboys
2019 Ride It|Regard
2020 Head & Heart|Joel Corry|MNEK
2021 Bed|Joel Corry|RAYE;David Guetta
2021 Where Are You Now|Lost Frequencies|Calum Scott
2022 I'm Good (Blue)|David Guetta|Bebe Rexha;Guetta
2021 The Business|Tiësto|Tiesto
2020 Your Love (9PM)|ATB|Topic;A7S
2019 Breaking Me|Topic|A7S
2023 Prada|cassö|RAYE;D-Block Europe
2023 Miracle|Calvin Harris|Ellie Goulding
2024 Move|Adam Port|Stryv;Malachiii
2024 Somedays|Sonny Fodera|Jazzy;D.O.D
2022 Ferrari|James Hype|Miggy Dela Rosa
1994 Eins, zwei, Polizei|Mo-Do
1994 The Rhythm of the Night|Corona
1998 Horny|Mousse T.|Hot 'N' Juicy
1999 Kernkraft 400|Zombie Nation
2000 It Feels So Good|Sonique
2000 Freestyler|Bomfunk MC's
2001 Castles in the Sky|Ian Van Dahl
2001 Something|Lasgo
2002 Heaven|DJ Sammy|Yanou;Do
2006 Put Your Hands Up for Detroit|Fedde Le Grand
2005 Every Time We Touch|Cascada||Everytime We Touch
2009 Evacuate the Dancefloor|Cascada
2010 Alors on danse|Stromae
2013 Papaoutai|Stromae
2011 Turn Me On|David Guetta|Nicki Minaj
2011 Without You|David Guetta|Usher
2014 Dangerous|David Guetta|Sam Martin
2013 I Could Be the One|Avicii|Nicky Romero
2014 The Nights|Avicii
2013 You Make Me|Avicii
2015 Waiting for Love|Avicii
2017 Without You|Avicii|Sandro Cavazza
2013 Reload|Sebastian Ingrosso|Tommy Trash;John Martin
2013 Tsunami|DVBBS|Borgeous
2014 Jubel|Klingande
2015 Stole the Show|Kygo
2017 It Ain't Me|Kygo|Selena Gomez
2016 Don't Be So Shy (Filatov & Karas Remix)|Imany|Filatov & Karas|Don't Be So Shy
2018 Friends|Marshmello|Anne-Marie|FRIENDS
2018 Body|Loud Luxury
2019 Post Malone|Sam Feldt|RANI
2020 Lose Control|Meduza|Becky Hill;Goodboys`},
{id:'rnb',t:'R&B und Soul',d:`1999 No Scrubs|TLC
1995 Waterfalls|TLC
1999 Say My Name|Destiny's Child|Beyoncé
2001 Survivor|Destiny's Child|Beyoncé
2003 If I Ain't Got You|Alicia Keys
2001 Fallin'|Alicia Keys
2007 No One|Alicia Keys
2001 U Remind Me|USHER
2004 Burn|USHER
2005 So Sick|Ne-Yo
2001 Family Affair|Mary J. Blige
1972 Superstition|Stevie Wonder
1976 Isn't She Lovely|Stevie Wonder
1967 Respect|Aretha Franklin
1967 Ain't No Mountain High Enough|Marvin Gaye & Tammi Terrell|Marvin Gaye;Diana Ross
1982 Sexual Healing|Marvin Gaye
1964 My Girl|The Temptations
1977 Lovely Day|Bill Withers
1971 Ain't No Sunshine|Bill Withers
1961 Stand by Me|Ben E. King
1996 Killing Me Softly with His Song|Fugees|Lauryn Hill;Roberta Flack|Killing Me Softly
1998 Doo Wop (That Thing)|Lauryn Hill||Doo Wop
2008 Halo|Beyoncé
2006 Irreplaceable|Beyoncé
2005 We Belong Together|Mariah Carey
2005 Be Without You|Mary J. Blige
2006 Back to Black|Amy Winehouse
2021 Kiss Me More|Doja Cat|SZA
2022 Kill Bill|SZA
2021 Leave the Door Open|Bruno Mars|Anderson .Paak;Silk Sonic
2003 Crazy in Love|Beyoncé
2007 Umbrella|Rihanna
2006 Crazy|Gnarls Barkley
2006 Rehab|Amy Winehouse
1965 I Got You (I Feel Good)|James Brown||I Feel Good
1968 I Heard It Through the Grapevine|Marvin Gaye
1967 (Sittin' On) The Dock of the Bay|Otis Redding||Dock of the Bay
1959 What'd I Say|Ray Charles
1961 Hit the Road Jack|Ray Charles
1971 What's Going On|Marvin Gaye
1973 Let's Get It On|Marvin Gaye
1971 Let's Stay Together|Al Green
1984 I Just Called to Say I Love You|Stevie Wonder
1984 What's Love Got to Do with It|Tina Turner
1989 The Best|Tina Turner||Simply the Best
1983 All Night Long (All Night)|Lionel Richie||All Night Long
1983 Hello|Lionel Richie
1987 Man in the Mirror|Michael Jackson
1986 Kiss|Prince
1994 Creep|TLC
1992 End of the Road|Boyz II Men
1995 Fantasy|Mariah Carey
1998 The Boy Is Mine|Brandy & Monica|Brandy;Monica
1997 You Make Me Wanna...|USHER
1999 Heartbreaker|Mariah Carey|JAY-Z
2004 Lose My Breath|Destiny's Child|Beyoncé
2008 Single Ladies (Put a Ring on It)|Beyoncé||Single Ladies
2008 Closer|Ne-Yo
2007 Because of You|Ne-Yo
2010 DJ Got Us Fallin' In Love|USHER|Pitbull
2010 OMG|USHER|will.i.am
2013 Drunk in Love|Beyoncé|JAY-Z
2015 Earned It|The Weeknd|Weekend
2016 Work|Rihanna|Drake
2016 Love On The Brain|Rihanna
2017 That's What I Like|Bruno Mars
2016 24K Magic|Bruno Mars
2017 Location|Khalid
2018 Best Part|Daniel Caesar|H.E.R.
2021 Peaches|Justin Bieber|Daniel Caesar;Giveon;Bieber
2022 I Hate U|SZA
2022 About Damn Time|Lizzo
2022 CUFF IT|Beyoncé
2022 BREAK MY SOUL|Beyoncé
2023 Snooze|SZA
2023 Water|Tyla
2024 Saturn|SZA
2022 Calm Down|Rema|Selena Gomez
1968 I Say a Little Prayer|Aretha Franklin
1965 I Can't Help Myself|Four Tops
1967 Soul Man|Sam & Dave
1972 Papa Was a Rollin' Stone|The Temptations
1977 Easy|Commodores
1992 I'm Every Woman|Whitney Houston
1996 Un-Break My Heart|Toni Braxton
1999 Bills, Bills, Bills|Destiny's Child
2001 Bootylicious|Destiny's Child
2001 U Got It Bad|USHER
2002 Foolish|Ashanti
2003 Baby Boy|Beyoncé|Sean Paul
2003 Get Busy|Sean Paul
2002 Gimme the Light|Sean Paul
2005 Temperature|Sean Paul
2006 Sexy Love|Ne-Yo
2007 Hate That I Love You|Rihanna|Ne-Yo
2007 With You|Chris Brown
2011 Beautiful People|Chris Brown|Benny Benassi
2010 Rude Boy|Rihanna
2010 What's My Name?|Rihanna|Drake
2010 Only Girl (In the World)|Rihanna
2006 SOS|Rihanna
2005 Pon de Replay|Rihanna
2012 Stay|Rihanna|Mikky Ekko
2012 Thinkin Bout You|Frank Ocean
2016 Redbone|Childish Gambino
2015 The Hills|The Weeknd
2018 Call Out My Name|The Weeknd
2016 Needed Me|Rihanna`},
{id:'party',t:'Schlager & Party',d:`2013 Atemlos durch die Nacht|Helene Fischer||Atemlos
1975 Er gehört zu mir|Marianne Rosenberg
1974 Griechischer Wein|Udo Jürgens
1982 Ich war noch niemals in New York|Udo Jürgens
1976 Aber bitte mit Sahne|Udo Jürgens
2007 Ein Stern (...der deinen Namen trägt)|DJ Ötzi|Nik P.|Ein Stern
2000 Hey Baby (Uhh, Ahh)|DJ Ötzi||Hey Baby
1999 Anton aus Tirol|DJ Ötzi
1990 Verdammt, ich lieb' dich|Matthias Reim|Reim
2000 Cowboy und Indianer|Olaf Henning
2022 Layla|DJ Robin & Schürze|DJ Robin;Schürze
2016 Johnny Däpp|Lorenz Büffel
2018 Mama Laudaaa|Almklausi|Specktakel|Mama Lauda
1983 Wahnsinn|Wolfgang Petry|Petry|Hölle Hölle Hölle
1969 Sweet Caroline|Neil Diamond
2001 Country Roads|Hermes House Band||Take Me Home, Country Roads
1993 Macarena|Los del Río
1998 Follow the Leader|The Soca Boys|Soca Boys
1979 Moskau|Dschinghis Khan
1984 Fürstenfeld|S.T.S.
2015 Hulapalu|Andreas Gabalier|Gabalier
1979 Dschinghis Khan|Dschinghis Khan
1965 Marmor, Stein und Eisen bricht|Drafi Deutscher
1971 Schöne Maid|Tony Marshall
1977 Ti Amo|Howard Carpendale|Carpendale
1984 Hello Again|Howard Carpendale|Carpendale
1972 Fiesta Mexicana|Rex Gildo
1970 Er hat ein knallrotes Gummiboot|Wencke Myhre||Knallrotes Gummiboot;Ein knallrotes Gummiboot
1976 Ein Bett im Kornfeld|Jürgen Drews
1982 Ein bißchen Frieden|Nicole||Ein bisschen Frieden
1970 Du|Peter Maffay|Maffay
1976 Und es war Sommer|Peter Maffay|Maffay
1980 Über sieben Brücken mußt du gehn|Peter Maffay|Maffay;Karat|Über sieben Brücken musst du gehn
1972 Michaela|Bata Illic
1977 Im Wagen vor mir|Henry Valentino|Uschi
1980 Santa Maria|Roland Kaiser|Kaiser
1984 Joana|Roland Kaiser|Kaiser
1981 Dich zu lieben|Roland Kaiser|Kaiser
2014 Warum hast du nicht nein gesagt|Roland Kaiser|Maite Kelly;Kaiser
2017 Herzbeben|Helene Fischer
2017 Achterbahn|Helene Fischer
2016 Die immer lacht|Stereoact|Kerstin Ott
1999 Zehn nackte Friseusen|Mickie Krause|Krause|10 nackte Friseusen
2011 Schatzi schenk mir ein Foto|Mickie Krause|Krause
2007 Das rote Pferd|Markus Becker
2009 Das geht ab|Frauenarzt|Manny Marc;Die Atzen
2010 Disco Pogo|Die Atzen|Frauenarzt;Manny Marc
2003 Viva Colonia|Höhner||Viva Colonia (Da simmer dabei, dat es prima!)
2007 Wenn nicht jetzt, wann dann?|Höhner
2001 Superjeilezick|Brings
2018 Olivia|Die Zipfelbuben
2022 Dicht im Flieger|Julian Sommer
2023 Peter Pan|Julian Sommer
2024 Wackelkontakt|Oimara
2022 Bella Napoli|Roy Bianco & Die Abbrunzati Boys|Roy Bianco
2021 Ponte di Rialto|Roy Bianco & Die Abbrunzati Boys|Roy Bianco
2011 I sing a Liad für di|Andreas Gabalier|Gabalier
1988 Macho Macho|Rainhard Fendrich|Fendrich
1989 I Am from Austria|Rainhard Fendrich|Fendrich
1985 Ba-Ba-Banküberfall|EAV|Erste Allgemeine Verunsicherung|Banküberfall
1985 Märchenprinz|EAV|Erste Allgemeine Verunsicherung
1996 Verlieben, verloren, vergessen, verzeih'n|Wolfgang Petry|Petry
2002 Asereje|Las Ketchup||The Ketchup Song;Ketchup Song
2010 Waka Waka (This Time for Africa)|Shakira|Freshlyground|Waka Waka
2011 Ai Se Eu Te Pego|Michel Teló
1997 Samba de Janeiro|Bellini
2007 Finger im Po, Mexiko|Mickie Krause
1972 Ein bisschen Spaß muss sein|Roberto Blanco
1976 Die kleine Kneipe|Peter Alexander
1983 Jenseits von Eden|Nino de Angelo
1982 Adios Amor|Andy Borg
1999 Maschendrahtzaun|Stefan Raab|Truck Stop
2000 Wadde hadde dudde da?|Stefan Raab
2008 Sie liebt den DJ|Michael Wendler
2001 Du hast mich tausendmal belogen|Andrea Berg
1993 Kling Klang|Keimzeit
1974 Theo, wir fahr'n nach Lodz|Vicky Leandros
1989 Lambada|Kaoma
1997 Tubthumping|Chumbawamba`},
{id:'xmas',t:'Weihnachten',d:`1984 Last Christmas|Wham!|George Michael
1994 All I Want for Christmas Is You|Mariah Carey
1986 Driving Home for Christmas|Chris Rea
1958 Rockin' Around the Christmas Tree|Brenda Lee
1957 Jingle Bell Rock|Bobby Helms
1970 Feliz Navidad|José Feliciano
1984 Do They Know It's Christmas?|Band Aid
2014 Santa Tell Me|Ariana Grande
1979 Wonderful Christmastime|Paul McCartney
1971 Happy Xmas (War Is Over)|John Lennon|Yoko Ono
1959 Let It Snow! Let It Snow! Let It Snow!|Dean Martin||Let It Snow
2011 It's Beginning to Look a Lot Like Christmas|Michael Bublé|Perry Como
1987 In der Weihnachtsbäckerei|Rolf Zuckowski|Zuckowski
2013 Underneath the Tree|Kelly Clarkson
1973 Step Into Christmas|Elton John
2011 Mistletoe|Justin Bieber|Bieber
1942 White Christmas|Bing Crosby
1985 Merry Christmas Everyone|Shakin' Stevens
1973 Merry Xmas Everybody|Slade
1963 It's the Most Wonderful Time of the Year|Andy Williams||The Most Wonderful Time of the Year`}
];
const JAHRE=[['70er','60er & 70er',0,1979],['80er','80er',1980,1989],['90er','90er',1990,1999],['2000er','2000er',2000,2009],['2010er','2010er',2010,2019],['2020er','2020er',2020,2100]].map(([id,t,von,bis])=>({id,t,von,bis}));
