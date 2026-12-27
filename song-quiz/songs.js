// Playlists. Eine Zeile pro Song: Titel|Interpret|weitere gültige Interpreten (mit ;)|weitere gültige Titel (mit ;)
const CATS=[
{id:'pop',t:'Pop',d:`Thriller|Michael Jackson
Material Girl|Madonna
Hung Up|Madonna
Wrecking Ball|Miley Cyrus
Party in the U.S.A.|Miley Cyrus
Roar|Katy Perry
Teenage Dream|Katy Perry
Bleeding Love|Leona Lewis
Rude|MAGIC!
Diamonds|Rihanna
We Found Love|Rihanna|Calvin Harris
Don't Stop the Music|Rihanna
Moves Like Jagger|Maroon 5|Christina Aguilera
Sugar|Maroon 5
Love Story|Taylor Swift
We Are Never Ever Getting Back Together|Taylor Swift
New Rules|Dua Lipa
One Kiss|Calvin Harris|Dua Lipa
Havana|Camila Cabello
Señorita|Shawn Mendes|Camila Cabello
Treat You Better|Shawn Mendes
Stitches|Shawn Mendes
What Makes You Beautiful|One Direction
Dance Monkey|Tones and I
Someone You Loved|Lewis Capaldi
Thinking out Loud|Ed Sheeran
Castle on the Hill|Ed Sheeran
Oops!... I Did It Again|Britney Spears||Oops I Did It Again
Womanizer|Britney Spears
Born This Way|Lady Gaga
Shallow|Lady Gaga|Bradley Cooper
thank u, next|Ariana Grande||Thank you next
7 rings|Ariana Grande||Seven rings
Problem|Ariana Grande|Iggy Azalea
Love Yourself|Justin Bieber|Bieber
Set Fire to the Rain|Adele`},
{id:'deutschrap',t:'Deutschrap',d:`Easy|Cro
Traum|Cro
Bye Bye|Cro
Alles neu|Peter Fox
Haus am See|Peter Fox
Schwarz zu blau|Peter Fox
Bilder im Kopf|Sido
Mein Block|Sido
Astronaut|Sido|Andreas Bourani;Bourani
Für immer jung|Bushido|Karel Gott
Alles verloren|Bushido
Von der Skyline zum Bordstein zurück|Bushido
Palmen aus Plastik|Bonez MC|RAF Camora;Bonez;RAF
Ohne mein Team|Bonez MC|RAF Camora;Maxwell;Bonez;RAF
500 PS|Bonez MC|RAF Camora;Bonez;RAF
Was du Liebe nennst|Bausa
Roller|Apache 207|Apache
Komet|Udo Lindenberg|Apache 207;Apache;Lindenberg
Lila Wolken|Marteria|Yasha;Miss Platnum
Kids (2 Finger an den Kopf)|Marteria
OMG!|Marteria
Lieblingsmensch|Namika
Die da!?|Die Fantastischen Vier|Fanta 4;Fanta Vier;Fantastischen Vier
MfG|Die Fantastischen Vier|Fanta 4;Fanta Vier;Fantastischen Vier|Mit freundlichen Grüßen
Sie ist weg|Die Fantastischen Vier|Fanta 4;Fanta Vier;Fantastischen Vier
Jein|Fettes Brot
Emanuela|Fettes Brot
Bettina, zieh dir bitte etwas an|Fettes Brot||Bettina
A-N-N-A|Freundeskreis||Anna
Türlich, Türlich (sicher, Dicker)|Das Bo||Türlich`},
{id:'hiphop',t:'Rap international',d:`Lose Yourself|Eminem
The Real Slim Shady|Eminem
Without Me|Eminem
Stan|Eminem|Dido
Still D.R.E.|Dr. Dre|Snoop Dogg
The Next Episode|Dr. Dre|Snoop Dogg
Drop It Like It's Hot|Snoop Dogg|Pharrell
In da Club|50 Cent|Fifty Cent
Candy Shop|50 Cent|Fifty Cent;Olivia
P.I.M.P.|50 Cent|Fifty Cent
Gold Digger|Kanye West|Jamie Foxx;Kanye
Stronger|Kanye West|Kanye
Empire State of Mind|JAY-Z|Alicia Keys
99 Problems|JAY-Z
Juicy|The Notorious B.I.G.|Notorious BIG;Biggie
Hypnotize|The Notorious B.I.G.|Notorious BIG;Biggie
California Love|2Pac|Tupac;Dr. Dre
Hotline Bling|Drake
God's Plan|Drake
HUMBLE.|Kendrick Lamar
Not Like Us|Kendrick Lamar
SICKO MODE|Travis Scott|Drake
goosebumps|Travis Scott|Kendrick Lamar
Thrift Shop|Macklemore & Ryan Lewis|Macklemore
Can't Hold Us|Macklemore & Ryan Lewis|Macklemore
Black and Yellow|Wiz Khalifa
See You Again|Wiz Khalifa|Charlie Puth
Dilemma|Nelly|Kelly Rowland
Ms. Jackson|OutKast||Miss Jackson
Yeah!|USHER|Lil Jon;Ludacris
Walk This Way|Run-DMC|Aerosmith
U Can't Touch This|MC Hammer||Can't touch this`},
{id:'80er',t:'80er',d:`99 Luftballons|Nena
Take On Me|a-ha
Africa|Toto
Billie Jean|Michael Jackson
Beat It|Michael Jackson
Sweet Dreams (Are Made of This)|Eurythmics
Girls Just Want to Have Fun|Cyndi Lauper
Like a Prayer|Madonna
The Final Countdown|Europe
Livin' on a Prayer|Bon Jovi
Wake Me Up Before You Go-Go|Wham!|George Michael
Careless Whisper|George Michael|Wham
Never Gonna Give You Up|Rick Astley
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston
Every Breath You Take|The Police|Sting
Don't You (Forget About Me)|Simple Minds
Eye of the Tiger|Survivor
Jump|Van Halen
You're My Heart, You're My Soul|Modern Talking
Rock Me Amadeus|Falco
Tainted Love|Soft Cell
Forever Young|Alphaville
Purple Rain|Prince
Down Under|Men at Work
Sweet Child O' Mine|Guns N' Roses
Another One Bites the Dust|Queen
The Power of Love|Huey Lewis & The News|Huey Lewis
Time After Time|Cyndi Lauper`},
{id:'90er',t:'90er',d:`What Is Love|Haddaway
Rhythm Is a Dancer|Snap!
Mr. Vain|Culture Beat
Wannabe|Spice Girls
...Baby One More Time|Britney Spears||Baby One More Time;Hit Me Baby One More Time
I Want It That Way|Backstreet Boys
Everybody (Backstreet's Back)|Backstreet Boys||Backstreet's Back
Barbie Girl|Aqua
Blue (Da Ba Dee)|Eiffel 65||Blue;I'm Blue
Believe|Cher
My Heart Will Go On|Céline Dion
Smells Like Teen Spirit|Nirvana
Wonderwall|Oasis
Bitter Sweet Symphony|The Verve
Gangsta's Paradise|Coolio
No Diggity|Blackstreet
Torn|Natalie Imbruglia
Zombie|The Cranberries
Losing My Religion|R.E.M.
Nothing Compares 2 U|Sinéad O'Connor
Mambo No. 5|Lou Bega||Mambo Number 5
Livin' la Vida Loca|Ricky Martin
All That She Wants|Ace of Base
Coco Jamboo|Mr. President
No Limit|2 Unlimited
Genie in a Bottle|Christina Aguilera
Freed from Desire|Gala
Ice Ice Baby|Vanilla Ice`},
{id:'2000er',t:'2000er',d:`In the End|Linkin Park
Numb|Linkin Park
Crazy in Love|Beyoncé
Umbrella|Rihanna
Hips Don't Lie|Shakira
Toxic|Britney Spears
Can't Get You Out of My Head|Kylie Minogue
Mr. Brightside|The Killers
Viva la Vida|Coldplay
Clocks|Coldplay
Poker Face|Lady Gaga
Bad Romance|Lady Gaga
I Gotta Feeling|The Black Eyed Peas
Where Is the Love?|The Black Eyed Peas
Hey Ya!|OutKast
Crazy|Gnarls Barkley
Rehab|Amy Winehouse
Bring Me to Life|Evanescence
Boulevard of Broken Dreams|Green Day
Seven Nation Army|The White Stripes
Take Me Out|Franz Ferdinand
How You Remind Me|Nickelback
Complicated|Avril Lavigne
You're Beautiful|James Blunt
I'm Yours|Jason Mraz
Whenever, Wherever|Shakira
Dragostea Din Tei|O-Zone
Hot N Cold|Katy Perry
Cry Me a River|Justin Timberlake|Timberlake`},
{id:'2010er',t:'2010er',d:`Rolling in the Deep|Adele
Someone Like You|Adele
Hello|Adele
Somebody That I Used to Know|Gotye|Kimbra
Gangnam Style|PSY
Uptown Funk|Mark Ronson|Bruno Mars
Just the Way You Are|Bruno Mars
Shape of You|Ed Sheeran
Perfect|Ed Sheeran
Get Lucky|Daft Punk|Pharrell Williams;Pharrell
Happy|Pharrell Williams|Pharrell
Despacito|Luis Fonsi|Daddy Yankee
Radioactive|Imagine Dragons
Believer|Imagine Dragons
Counting Stars|OneRepublic
Take Me to Church|Hozier
Royals|Lorde
Shake It Off|Taylor Swift
Blank Space|Taylor Swift
Firework|Katy Perry
Sorry|Justin Bieber|Bieber
Chandelier|Sia
Can't Stop the Feeling!|Justin Timberlake|Timberlake
Bad Guy|Billie Eilish
Old Town Road|Lil Nas X|Billy Ray Cyrus
Riptide|Vance Joy
Call Me Maybe|Carly Rae Jepsen
Pumped Up Kicks|Foster the People
All of Me|John Legend
Stressed Out|Twenty One Pilots`},
{id:'2020er',t:'2020er',d:`Blinding Lights|The Weeknd|Weekend
Save Your Tears|The Weeknd|Weekend
Levitating|Dua Lipa
Don't Start Now|Dua Lipa
Watermelon Sugar|Harry Styles
As It Was|Harry Styles
drivers license|Olivia Rodrigo
good 4 u|Olivia Rodrigo||Good for you
Heat Waves|Glass Animals
STAY|The Kid LAROI|Justin Bieber;Bieber
MONTERO (Call Me By Your Name)|Lil Nas X
INDUSTRY BABY|Lil Nas X|Jack Harlow
Bad Habits|Ed Sheeran
Shivers|Ed Sheeran
Cold Heart (PNAU Remix)|Elton John|Dua Lipa
Easy On Me|Adele
Anti-Hero|Taylor Swift
Cruel Summer|Taylor Swift
Flowers|Miley Cyrus
Unholy|Sam Smith|Kim Petras
Beggin'|Måneskin
Espresso|Sabrina Carpenter
Beautiful Things|Benson Boone
BIRDS OF A FEATHER|Billie Eilish
Houdini|Dua Lipa
Lose Control|Teddy Swims
Paint The Town Red|Doja Cat
Roses (Imanbek Remix)|SAINt JHN|Imanbek
Die With A Smile|Lady Gaga|Bruno Mars
APT.|ROSÉ|Bruno Mars`},
{id:'deutsch',t:'Deutsche Hits',d:`Männer|Herbert Grönemeyer|Grönemeyer
Bochum|Herbert Grönemeyer|Grönemeyer
Mensch|Herbert Grönemeyer|Grönemeyer
Major Tom (völlig losgelöst)|Peter Schilling||Major Tom;Völlig losgelöst
Skandal im Sperrbezirk|Spider Murphy Gang
Westerland|Die Ärzte|Ärzte
Schrei nach Liebe|Die Ärzte|Ärzte
Männer sind Schweine|Die Ärzte|Ärzte
Tage wie diese|Die Toten Hosen|Toten Hosen
Hier kommt Alex|Die Toten Hosen|Toten Hosen
Du hast|Rammstein
Sonne|Rammstein
Engel|Rammstein
Durch den Monsun|Tokio Hotel
Perfekte Welle|Juli
Symphonie|Silbermond
Das Beste|Silbermond
Nur ein Wort|Wir sind Helden
Dieser Weg|Xavier Naidoo|Naidoo
Ein Kompliment|Sportfreunde Stiller
Auf uns|Andreas Bourani|Bourani
80 Millionen|Max Giesinger|Giesinger
Chöre|Mark Forster|Forster
Au revoir|Mark Forster|Forster;Sido
Lieder|Adel Tawil|Tawil
Applaus, Applaus|Sportfreunde Stiller
Ohne dich (schlaf' ich heut Nacht nicht ein)|Münchener Freiheit|Münchner Freiheit|Ohne dich
Sternenhimmel|Hubert Kah
Der Kommissar|Falco
Cordula Grün|Josh.`},
{id:'rock',t:'Rock',d:`Bohemian Rhapsody|Queen
We Will Rock You|Queen
Don't Stop Me Now|Queen
Highway to Hell|AC/DC
Thunderstruck|AC/DC
Back in Black|AC/DC
Smoke on the Water|Deep Purple
Stairway to Heaven|Led Zeppelin
Hotel California|Eagles
(I Can't Get No) Satisfaction|The Rolling Stones|Stones|Satisfaction
Paint It Black|The Rolling Stones|Stones
Enter Sandman|Metallica
Nothing Else Matters|Metallica
Wind of Change|Scorpions
Rock You Like a Hurricane|Scorpions
Welcome to the Jungle|Guns N' Roses
Paradise City|Guns N' Roses
Californication|Red Hot Chili Peppers|RHCP
Under the Bridge|Red Hot Chili Peppers|RHCP
Come as You Are|Nirvana
Creep|Radiohead
American Idiot|Green Day
Basket Case|Green Day
All the Small Things|blink-182
Summer of '69|Bryan Adams
Born to Be Wild|Steppenwolf
Sweet Home Alabama|Lynyrd Skynyrd
Should I Stay or Should I Go|The Clash
Use Somebody|Kings of Leon
Chop Suey!|System of a Down|SOAD
Paranoid|Black Sabbath
Dream On|Aerosmith`},
{id:'dance',t:'Dance & EDM',d:`Wake Me Up|Avicii|Aloe Blacc
Levels|Avicii
Hey Brother|Avicii
Titanium|David Guetta|Sia;Guetta
Memories|David Guetta|Kid Cudi;Guetta
Sexy Bitch|David Guetta|Akon;Guetta|Sexy Chick
One More Time|Daft Punk
Around the World|Daft Punk
Animals|Martin Garrix
Scared to Be Lonely|Martin Garrix|Dua Lipa
Don't You Worry Child|Swedish House Mafia|John Martin
Summer|Calvin Harris
Feel So Close|Calvin Harris
This Is What You Came For|Calvin Harris|Rihanna
Lean On|Major Lazer|DJ Snake;MØ
Prayer in C (Robin Schulz Radio Edit)|Lilly Wood & The Prick|Robin Schulz;Lilly Wood
Sun Goes Down|Robin Schulz|Jasmine Thompson
Sandstorm|Darude
Insomnia|Faithless
Better Off Alone|Alice Deejay
L'Amour toujours|Gigi D'Agostino|D'Agostino
Bla Bla Bla|Gigi D'Agostino|D'Agostino
Satisfaction|Benny Benassi|Benassi
Firestone|Kygo|Conrad Sewell
Faded|Alan Walker
Closer|The Chainsmokers|Halsey
Something Just Like This|The Chainsmokers|Coldplay
Clarity|Zedd|Foxes
Rather Be|Clean Bandit|Jess Glynne
Bad Ideas|Alle Farben`},
{id:'party',t:'Party & Schlager',d:`Atemlos durch die Nacht|Helene Fischer||Atemlos
Er gehört zu mir|Marianne Rosenberg
Griechischer Wein|Udo Jürgens
Ich war noch niemals in New York|Udo Jürgens
Aber bitte mit Sahne|Udo Jürgens
Ein Stern (...der deinen Namen trägt)|DJ Ötzi|Nik P.|Ein Stern
Hey Baby (Uhh, Ahh)|DJ Ötzi||Hey Baby
Anton aus Tirol|DJ Ötzi
Verdammt, ich lieb' dich|Matthias Reim|Reim
Cowboy und Indianer|Olaf Henning
Layla|DJ Robin & Schürze|DJ Robin;Schürze
Johnny Däpp|Lorenz Büffel
Mama Laudaaa|Almklausi|Specktakel|Mama Lauda
Wahnsinn|Wolfgang Petry|Petry|Hölle Hölle Hölle
Dancing Queen|ABBA
Mamma Mia|ABBA
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA||Gimme Gimme Gimme
Y.M.C.A.|Village People
Stayin' Alive|Bee Gees
I Will Survive|Gloria Gaynor
Sweet Caroline|Neil Diamond
Country Roads|Hermes House Band||Take Me Home, Country Roads
Macarena|Los del Río
Follow the Leader|The Soca Boys|Soca Boys
Moskau|Dschinghis Khan
Major Tom|Peter Schilling||Völlig losgelöst
Fürstenfeld|S.T.S.
Hulapalu|Andreas Gabalier|Gabalier`},
{id:'rnb',t:'R&B und Soul',d:`No Scrubs|TLC
Waterfalls|TLC
Say My Name|Destiny's Child|Beyoncé
Survivor|Destiny's Child|Beyoncé
If I Ain't Got You|Alicia Keys
Fallin'|Alicia Keys
No One|Alicia Keys
U Remind Me|USHER
Burn|USHER
So Sick|Ne-Yo
Family Affair|Mary J. Blige
Superstition|Stevie Wonder
Isn't She Lovely|Stevie Wonder
Respect|Aretha Franklin
Ain't No Mountain High Enough|Marvin Gaye & Tammi Terrell|Marvin Gaye;Diana Ross
Sexual Healing|Marvin Gaye
My Girl|The Temptations
Lovely Day|Bill Withers
Ain't No Sunshine|Bill Withers
Stand by Me|Ben E. King
Killing Me Softly with His Song|Fugees|Lauryn Hill;Roberta Flack|Killing Me Softly
Doo Wop (That Thing)|Lauryn Hill||Doo Wop
Halo|Beyoncé
Irreplaceable|Beyoncé
We Belong Together|Mariah Carey
Be Without You|Mary J. Blige
Back to Black|Amy Winehouse
Kiss Me More|Doja Cat|SZA
Kill Bill|SZA
Leave the Door Open|Bruno Mars|Anderson .Paak;Silk Sonic`},
{id:'xmas',t:'Weihnachten',d:`Last Christmas|Wham!|George Michael
All I Want for Christmas Is You|Mariah Carey
Driving Home for Christmas|Chris Rea
Rockin' Around the Christmas Tree|Brenda Lee
Jingle Bell Rock|Bobby Helms
Feliz Navidad|José Feliciano
Do They Know It's Christmas?|Band Aid
Santa Tell Me|Ariana Grande
Wonderful Christmastime|Paul McCartney
Happy Xmas (War Is Over)|John Lennon|Yoko Ono
Let It Snow! Let It Snow! Let It Snow!|Dean Martin||Let It Snow
It's Beginning to Look a Lot Like Christmas|Michael Bublé|Perry Como
In der Weihnachtsbäckerei|Rolf Zuckowski|Zuckowski
Underneath the Tree|Kelly Clarkson
Step Into Christmas|Elton John
Mistletoe|Justin Bieber|Bieber
White Christmas|Bing Crosby
Merry Christmas Everyone|Shakin' Stevens
Merry Xmas Everybody|Slade
It's the Most Wonderful Time of the Year|Andy Williams||The Most Wonderful Time of the Year`}
];
