# quiz

- `index.html`, `lobby.js`: Startseite und zentrale Lobby. Sie lädt das gewählte Spiel in einem Rahmen.
- `spiele.js`: Liste aller Spiele mit Kachelbild. Neues Spiel: Ordner anlegen und hier eintragen.
- `gemeinsam/huelle.js`: Verbindung zwischen Lobby und Spiel, muss in jedem Spiel zuerst geladen werden.
- `gemeinsam/kern.js`, `gemeinsam/stil.css`: Grundgerüst für Lobby und Spiele. Higher or Lower und Song-Quiz haben ein eigenes.
- Nach Änderungen die Versionsnummer `?v=` in den HTML-Dateien erhöhen, sonst zeigt der Browser bis zu 10 Minuten den alten Stand.
