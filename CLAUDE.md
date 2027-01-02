# Quizless

Statische Seite ohne Build, GitHub Pages zeigt den Branch `main`. Aufbau und Regeln je Spiel stehen in `README.md`. Mehrere Chats arbeiten am selben Stand.

- Vor dem Bearbeiten `git fetch` und `origin/main` übernehmen.
- Bei jeder geänderten `.js`- oder `.css`-Datei die Nummer hinter `?v=` in allen `index.html` erhöhen, sonst sehen Spieler die alte Fassung.
- Veröffentlichen mit `sh pruefung/veroeffentlichen.sh "Was sich geändert hat"`. Das prüft vorher alle Spiele und bricht bei Fehlern ab. Fehler beheben statt die Prüfung zu umgehen. Kein Force-Push.
- Die Prüfung findet Abstürze, Überlappungen mit den festen Knöpfen, wandernde Elemente und vergessene Versionsnummern. Punkte und Regeln prüft sie nicht, die beim Ändern selbst durchspielen.
- Jeder Spieler hat in der Lobby eine eigene Farbe. Spielsteine, Rahmen, Linien und alles andere, was einem Spieler gehört, bekommen `FIG.farbe(p.f)` (dunkler: `FIG.dunkel(p.f)`), keine eigenen Farblisten je Spiel. Auf Spielfeldern stehen Spielfiguren in dieser Farbe statt der Porträts, siehe `woidkoenig`.
- Jedes Spiel, auch jedes neue, das getippte Antworten gegen eine Liste prüft, fragt bei unbekannten Antworten Claude über `Ki.frag()` aus `gemeinsam/pruefer.js` (Wunsch von Philipp). Ohne Urteil muss das Spiel genauso laufen wie vorher. Details in `README.md`.
- Der API-Schlüssel und das Admin-Passwort liegen nur als Secrets in Supabase. Nie in dieses öffentliche Repo schreiben.
