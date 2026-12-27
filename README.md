# Quizless

- `index.html`, `lobby.js`: Startseite und zentrale Lobby. Sie lädt das gewählte Spiel in einem Rahmen.
- `spiele.js`: Liste aller Spiele mit Kachelbild. Neues Spiel: Ordner anlegen und hier eintragen.
- `gemeinsam/huelle.js`: Verbindung zwischen Lobby und Spiel, muss in jedem Spiel zuerst geladen werden.
- `gemeinsam/kern.js`, `gemeinsam/stil.css`: Grundgerüst für Lobby und Spiele. Higher or Lower und Song-Quiz haben ein eigenes.
- Nach Änderungen die Versionsnummer `?v=` in den HTML-Dateien erhöhen, sonst zeigt der Browser bis zu 10 Minuten den alten Stand.

## Tiefgang

`tiefgang/fragen.js` enthält die Fragen mit allen gültigen Antworten, nach Seltenheit in den Stufen 10, 30, 60, 85 und 100 Punkte. Die Einstufung ist von Hand geschätzt. Neue Antworten einfach in die passende Zeile schreiben, weitere Schreibweisen mit Schrägstrich.

## Scribble und Undercover

`scribble/woerter.js` enthält die Zeichenbegriffe nach Schwierigkeit, `undercover/paare.js` die Wortpaare (eine Zeile pro Paar). Striche laufen als eigene Nachricht `mal` neben dem Spielstand. Geheime Wörter sind im Spielstand nur verschleiert (`gemeinsam/geheim.js`).
