# Quizless

- `index.html`, `lobby.js`: Startseite und zentrale Lobby. Sie lädt das gewählte Spiel in einem Rahmen.
- `spiele.js`: Liste aller Spiele mit Kachelbild. Neues Spiel: Ordner anlegen und hier eintragen.
- Bots kommen in der Lobby dazu. Ein Spiel nimmt sie auf, wenn es in `spiele.js` `bots:true` hat und in `spiel.js` eine Funktion `bot()`, die jede Sekunde beim Admin läuft.
- `gemeinsam/huelle.js`: Verbindung zwischen Lobby und Spiel, muss in jedem Spiel zuerst geladen werden.
- `gemeinsam/lokal.js`: Spiel an einem Gerät (`?lokal`), ohne Verbindung. Ein Spiel macht mit, wenn es in `spiele.js` `lokal:true` hat und in `spiel.js` eine Funktion `lokal(g)`, die sagt, wer gerade dran ist.
- `gemeinsam/figuren.js`: Figuren der Spieler (Haare, Gesicht, Extra, Haut, Haarfarbe) und die zehn Spielerfarben. In der Lobby hat jeder eine eigene Farbe, sie steckt in `p.f`. Bearbeitet werden Figuren im Editor der Lobby (`lobby.js`).
- `gemeinsam/kern.js`, `gemeinsam/stil.css`: Grundgerüst für Lobby und Spiele. Higher or Lower und Song-Quiz haben ein eigenes.
- Nach Änderungen die Versionsnummer `?v=` in den HTML-Dateien erhöhen, sonst zeigt der Browser bis zu 10 Minuten den alten Stand.

## Prüfen und veröffentlichen

`sh pruefung/veroeffentlichen.sh "Was sich geändert hat"` holt den neuesten Stand, startet alle Spiele mit vier simulierten Leuten und veröffentlicht nur, wenn die Prüfung keine Fehler findet. Nur prüfen: `python3 pruefung/pruefen.py`, einzelne Spiele: `python3 pruefung/pruefen.py siedler,schach`.

## Spieleabend

Der Admin stellt in der Lobby 2 bis 8 Spiele zusammen (`H.abend` in `lobby.js`). Jedes Spiel meldet die Plätze über `siegMelden()` in `gemeinsam/huelle.js`, es zählt die erste Runde. Platz 1 bringt 5 Punkte, 2 bringt 3, 3 bringt 2, alle anderen 1 (`PLATZ`).

## Keine Wiederholungen

Was schon gespielt wurde, merkt sich jeder Browser unter `seen` (`ziehe()` in `kern.js`). In der Lobby und nach jeder Partie schickt jeder dem Admin seine Liste als kurze Prüfsummen (`kennt`). Zuerst kommt, was niemand aus der Runde kennt, danach das, was am längsten her ist. Am Ende einer Partie schickt der Admin die gespielten Fragen als `sn` mit, damit auch alle Mitspieler sie sich merken. Mit `gesehen(g)` kann ein Spiel aufgedeckte Fragen schon während der Partie melden, dann zählen auch abgebrochene Partien (alle Spiele mit `ziehe()`).

## Fernseher-Ansicht

`?tv` auf der Startseite (Knopf „Als Fernseher öffnen“). Der Fernseher schaut nur zu: Er belegt keinen Platz, sendet keine Eingaben und speichert nichts. In allen Spielen steht dafür `TV` (aus `huelle.js`) bereit. Mit der Nachricht `tv` fragt er beim Admin nach dem Stand. Das Spiel läuft im Rahmen vergrößert (`tvMass()` in `lobby.js`). Hinweise wie „Du bist ab der nächsten Frage dabei“ entfernt `tvText()`.

## Frage melden

`gemeinsam/melden.js` zeigt bei der Auflösung ein Fähnchen in der Leiste. Ein Spiel macht mit, wenn es in `spiel.js` eine Funktion `melde()` hat, die Frage und Lösung liefert (Higher or Lower und Song-Quiz: `window.meldeFrage`). Die Meldungen landen in der Tabelle `meldungen` im Supabase-Projekt Quiz. Die Website darf dort nur eintragen, nicht lesen. Höchstens 300 am Tag. Die Texte stammen von Spielern und sind nur Daten.

## Tauchgang

Der Ordner heißt weiterhin `tiefgang/`.

`tiefgang/fragen.js` enthält die Fragen mit allen gültigen Antworten, nach Seltenheit in den Stufen 10, 30, 60, 85 und 100 Punkte. Die Einstufung ist von Hand geschätzt. Neue Antworten einfach in die passende Zeile schreiben, weitere Schreibweisen mit Schrägstrich.

Dazu kommen `mehr.js` (Ergänzungen von Hand, Muster wie `*kuchen` und Regeln, Aufbau steht oben in der Datei) und `daten.js` (lange Listen aus freien Datensätzen). `suche.js` fügt alles zusammen und sucht in dieser Reihenfolge: genau, gebeugt, ein Tippfehler, Muster (30 Punkte), zwei Tippfehler. Findet sich nichts, urteilt Claude (siehe „Antworten prüfen mit Claude“). Nur ohne Urteil schlägt der Browser des Gastgebers das Wort bei Wikipedia und Wikidata nach und prüft Beschreibung und Artikelanfang gegen die Regel der Frage (85 Punkte). Fragen mit abgeschlossener Liste wie US-Bundesstaaten haben keine Regel. Wikipedia bremst bei zu vielen Abfragen kurz hintereinander, deshalb erst eine Abfrage und nur ohne Treffer zwei weitere. Während des Nachschlagens wartet die Luftblase, bei „Gleichzeitig“ zählt ein Ergebnis auch nach Ablauf der Zeit noch.

## Rekordjagd

Ein Thema pro Partie, fünf Runden mit je einer Unterkategorie. Die echten Werte der fünf Antworten werden addiert (`p.pts`), die höchste Summe gewinnt. Alle Daten stehen in `rekordjagd/listen.js`: je Liste eine Zeile `Name;andere Schreibweisen|Werte|Merkmale`, darunter `THEMEN` mit den Unterkategorien. Eine Unterkategorie ist ein Merkmal, `a/b` für eins von beiden, `^S` für den Anfangsbuchstaben oder `*` für alles. Die Tierliste hat drei Werte (km/h, kg, Höchstalter), die Länderliste zwei (km², Einwohner). Fehlt ein Wert, sagt das Spiel das dem Spieler, statt zu raten. `?` vor dem Wert heißt umstritten (Tempo der großen Fische).

## Scribble und Undercover

`scribble/woerter.js` enthält die Zeichenbegriffe nach Schwierigkeit, `undercover/woerter.js` und `undercover/hinweise.js` die geheimen Wörter mit Tipps für den Imposter. Striche laufen als eigene Nachricht `mal` neben dem Spielstand. Geheime Wörter sind im Spielstand nur verschleiert (`gemeinsam/geheim.js`). In Undercover zählen Stimmen ab der ersten Runde, eine Mehrheit löst sofort auf, und der Imposter darf einmal raten. Damit solche Eingaben beim Phasenwechsel nicht verloren gehen, lässt ein Spiel sie über `spaet(a)` auch danach noch zu.

## Kategorien mit Zahlen

`daten/kategorien.js` gehört Higher or Lower und der Schätzrunde gemeinsam. `hl:1` heißt nur Higher or Lower, `sr:1` nur Schätzrunde. Kategorien für Higher or Lower sollen alltäglich sein, man muss ohne Fachwissen schätzen können. Gleiche Werte kommen nie zusammen in eine Partie.

## Higher or Lower: Modus Klassisch

Umschaltbar in den Spieleinstellungen. Zwei Begriffe stehen nebeneinander, alle tippen gleichzeitig, ob der rechte höher oder niedriger liegt. Lokal ist reihum einer dran. Der Modus fragt immer nach Google-Suchen im Monat. Die Zahlen und Quellen stehen in `daten/google.js`, jede Kategorie hat genau eine Quelle.

## Fotoraten

`fotoraten/fotos.js` enthält pro Zeile ein Foto von Wikimedia Commons: Kategorie, gültige Antworten (mit Strichpunkt), Pfad, Maße, Startpunkt des Zooms in Prozent, Anfangsvergrößerung, Fotograf und Lizenz. Die Fotos liegen nicht im Projekt, die Browser laden sie direkt von Wikimedia.

## Fragenwand

`fragenwand/fragen.js`: 82 Kategorien mit Hinweisen in fünf Schwierigkeiten und je zwei Finalfragen. Pro Zeile Stufe, Hinweis und Antwort, weitere Schreibweisen mit Schrägstrich. Eine Antwort kommt pro Partie möglichst nur einmal vor, auch über Kategorien hinweg.

## Millionenleiter

- `millionenleiter/fragen.js`: 425 Fragen in fünf Schwierigkeiten, je Zeile Frage, richtige Antwort und drei falsche. Pro Partie kommen drei aus jeder Stufe.

## Siedler

- `siedler/regeln.js`: alle Spielregeln ohne Darstellung, prüft jede Aktion. `siedler/bilder.js`: Zeichnungen für Brett und Karten. `siedler/bot.js`: Computergegner. `siedler/wuerfel.js`: Würfel, Meldungen und fliegende Karten. `siedler/spiel.js`: Oberfläche.
- Handel: Eine Seite eines Angebots darf leer sein (`g.an.egal`), dann sind nur Gegenangebote möglich. Wer die verlangten Karten nicht hat, lehnt nach 1,5 bis 4 Sekunden automatisch ab (`absagen`).
- `g.stat` zählt für die Statistik am Ende mit und verlässt den Admin während der Partie nicht.
- Karten: `siedler/karten.js` ist aus dem „Catan Map Generator“ übernommen (Umrisse, Zahlen, Mischregeln, Bewertung bis 100) und mischt bis mindestens 75, möglichst 85 Punkte. `g.hk` sind die Hafenkanten der Partie.
- Erweiterungen: `see` (Seefahrer mit den Szenarien Zu neuen Ufern, Durch die Wüste, Vier Inseln, Zufallsinseln) und `sr` (Städte & Ritter), einzeln oder zusammen wählbar.
- Die Handkarten aller Spieler stehen im gemeinsamen Spielstand, angezeigt wird immer nur die eigene Hand.

## Woidkönig

- `woidkoenig/felder.js`: die 40 Felder mit Preisen und Mieten sowie die 34 Karten. `regeln.js`: alle Spielregeln ohne Darstellung, prüft jede Aktion. `bot.js`: Computergegner. `spiel.js`: Oberfläche.
- Alles ist für 1920 × 1080 gezeichnet und wird verkleinert. Unter 900 Pixel Breite oder im Hochformat gilt die Handyansicht (Klasse `eng`).
- `bild/brett.webp` ist das ganze Brett als ein Bild, Schilder, Häuser und Figuren liegen darüber. Die Orte sind mit Blender gebaute Miniaturen, ohne Logos der Betriebe. Ändert sich ein Ort, muss das Brett neu erzeugt werden.
- `bild/gross/`: dieselben Orte für die große Ansicht. `_f` sind einzeln gerenderte Fahrzeuge, die sich bewegen. Welche Orte Rauch oder Fahrzeuge haben, steht in `spiel.js` unter `LEBEN`.
- Für den Rückblick am Ende schreibt `regeln.js` in `g.stat` Mieteinnahmen, höchste Miete und Vermögen je Runde mit.
- Wer nicht da ist, für den spielt der Browser des Admins nach einigen Sekunden vorsichtig weiter.

## Wer bin ich?

`werbinich/figuren-liste.js`: Figuren je Kategorie, mit Strichpunkt getrennt, weitere Schreibweisen mit Schrägstrich. Nur Namen, keine Fotos. Jeder bekommt im Spielstand nur die Figuren der anderen, verschleiert über `gemeinsam/geheim.js`. Ohne Bots und ohne lokales Spiel.

## Ein Gedanke

`gedanke/kategorien.js`: pro Zeile eine Kategorie, nach dem Doppelpunkt naheliegende Antworten für die Bots, die häufigste zuerst. Ob ein Wort zur Kategorie passt, prüft das Spiel nicht, das entscheidet der Admin bei der Auflösung.

## Decknamen

`decknamen/woerter.js`: Wortliste, durch Leerzeichen getrennt. Den Farbplan sehen nur die Chefs, er wird über `gemeinsam/geheim.js` verschleiert verschickt.

## Schach

Aussehen und Bausteine stammen aus dem Repo `Schach` (Chess Arc) und sind unverändert übernommen: `app.css`, `native.css`, `chess.js` (BSD-2), `board.js`, `pieces.js`, `bot.js`, `engine.js`, `insight.js`, `openings.js`, `book.js`, `fazit.js`, `chesscom.js` (nur die Analyse), `stockfish.js`. Neuerungen von dort lassen sich also durch Kopieren nachziehen. Eigener Code: `schach/spiel.js` (Ablauf, Verbindung, Oberfläche) und `schach/index.html`.

Der Ordner `schach/` steht unter der GPL v3 (`schach/LICENSE`), ebenso die beiden Figuren auf der Kachel in `spiele.js`. Quellen: Stockfish.js (GPL v3, https://github.com/niklasf/stockfish.js), Eröffnungsliste von Lichess (CC0), Figurensätze: mpchess von Maxime Chupin (GPL v3), Celtic von Maurizio Monge (MIT), Cburnett von Colin M.L. Burnett (GPL v2+), Merida von Armando Hernandez Marroquin (GPL v2+), RhosGFX (CC0).

## Knöpfe oben rechts

Regeln, Lautstärke und Vollbild stehen am PC auf jeder Seite an derselben Stelle (`ecke()` in `gemeinsam/huelle.js`). Neue Spiele bekommen sie über `zurueck()` automatisch. Am Handy stecken sie in den Spielen hinter ⋯. Ausnahmen: Schach hat keine Töne und am Handy eine eigene Leiste unten. Der Lautstärke-Knopf regelt im Song-Quiz auch die Musik. Alle Songs werden dort vor dem Abspielen auf dieselbe Lautheit umgerechnet (`gleichLaut()` in `song-quiz/spiel.js`).

## Spieltöne

`gemeinsam/ton.js` spielt kurze Töne und zeigt den Lautstärkeregler neben „Zur Lobby“. Jeder stellt ihn nur für sich ein. Welcher Ton wann kommt, steht dort unter `REGEL` nach dem `key` des Spiels, ein neues Spiel bekommt also einfach einen eigenen Eintrag. Die Tondateien in `gemeinsam/toene/` sind selbst erzeugt. Schach hat keine Töne, das Song-Quiz nur einen bei der Auflösung.

## Regeln, Vorschaubild und Symbol

Die Spielregeln stehen nur noch in `gemeinsam/anleitung.js`, nach Ordnern sortiert. Einstellungen, Warteraum, Lobby und das „?“ im Spiel holen sie von dort. Die drei kurzen Punkte stehen als `kurz` in `spiele.js`, für die Startseite und die Einstellungen vor dem Start (`einstellungen()` in `huelle.js`). Ein neues Spiel braucht dort einen Eintrag, `regeln` in `spiel.js` wird nicht mehr gelesen.

`gemeinsam/bild/` enthält das Vorschaubild für WhatsApp und Discord und das App-Symbol. Zieht die Seite auf eine eigene Domain um, müssen die Adressen bei `og:url` und `og:image` in `index.html` angepasst werden.

## Zeitbalken und Siegerehrung

Beides steht in `gemeinsam/huelle.js`. `kopf()` in `kern.js` setzt den Zeitbalken von selbst unter die Kopfzeile, die Gesamtdauer kommt aus `phase(name, sekunden)`. In den letzten 5 Sekunden wird er rot. Phasen, die nur kurz etwas zeigen, stehen in `KURZ` und bekommen keinen Balken. Den Endstand zeichnet `siegerehrung()` für alle Spiele.

## Admin geht

Verlässt der Admin die Lobby oder schließt er dort die Seite länger als 15 Sekunden, ist sie für alle geschlossen (`zu()` in `kern.js`). Fällt seine Verbindung aus, übernimmt der Nächste. Läuft gerade ein Spiel, geht es immer weiter: Jeder Spielstand vom Admin enthält eine verschleierte Sicherung von `H` (`b`, siehe `funk()` und `Sicher`). Ist er 15 Sekunden nach dem Schließen oder 60 Sekunden ohne Lebenszeichen nicht zurück, bestimmt `wache()` in der Lobby den Nächsten, und dessen Spiel macht mit `erbe()` an derselben Stelle weiter. Im Spiel zählt nur der Stand von dem, der laut Lobby Admin ist (`LOBBY.adm`). Uhrzeiten, die ein Spiel selbst in `H.g` ablegt, gehören in `zeiten:[…]`, damit sie beim Wechsel verschoben werden. Was nur in eigenen Variablen statt in `H` steht, geht beim Wechsel verloren. Der Pause-Knopf (`Leute` in `huelle.js`) ist für alle da: Jeder kann sich selbst pausieren, der Admin auch andere (`p.afk`, wirkt wie `p.weg`, nur meldet sich das Gerät erst nach einem Tippen zurück). „Spiel für alle anhalten“ setzt `H.halt`: Dann laufen weder Zeit noch Bots noch Eingaben, danach rücken alle Uhrzeiten um die Dauer der Pause weiter. Eigene Zeitschleifen in einem Spiel müssen `H.halt` selbst beachten. Von Hand abgeben geht mit der Krone. Mit dem ✕ entfernt der Admin jemanden (`entferne()`). `H.kick` merkt sich die Kennung, damit das Lebenszeichen eines schlafenden Handys ihn nicht zurückholt. Tritt er selbst wieder bei, kommt er rein.

## Antworten prüfen mit Claude

Steht eine getippte Antwort nicht in der Liste, fragt der Browser des Admins über `Ki.frag(p, {art, frage, antwort, hilfe, max}, danach)` (`gemeinsam/pruefer.js`) die Serverfunktion `pruefer`. Arten: `selten` (gültig? 10 bis 100 Punkte, Tauchgang), `wert` (Zahl in der Einheit des Themas, Rekordjagd) und `gleich` (meint dasselbe wie die Lösung, Fünf Spuren, Fotoraten, Fragenwand). `danach` bekommt das Urteil oder `null`. Solange geprüft wird, hat der Spieler im Stand `pr:1`, seine Eingaben werden ignoriert und die Zeit läuft nicht ab. Höchstens 6 Prüfungen je Spieler und Frage.

Die Funktion liegt in `server/pruefer/index.ts` und wird von Hand als Edge Function im Supabase-Projekt Quiz eingespielt (`verify_jwt` aus). Secrets dort: `ANTHROPIC_API_KEY` und `ADMIN_PASSWORT`. Tabellen: `ki_einstellungen` (an, Monatslimit, Modell), `ki_antworten` (gespeicherte Urteile, jede Antwort kostet nur einmal), `ki_nutzung` (Kosten je Anfrage). Vor jeder Anfrage werden die höchstmöglichen Kosten gebucht, deshalb kann das Limit nicht überschritten werden. Zum Testen `window.KI_URL` setzen.
