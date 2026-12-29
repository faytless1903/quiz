#!/bin/sh
# Prüfen und veröffentlichen in einem Schritt: sh pruefung/veroeffentlichen.sh "Was sich geändert hat"
# Holt vorher den neuesten Stand der anderen Chats. Findet die Prüfung einen Fehler, wird nichts veröffentlicht.
set -e
cd "$(dirname "$0")/.."
[ -n "$1" ] || { echo 'Bitte kurz beschreiben, was sich geändert hat.'; exit 1; }
export GIT_AUTHOR_NAME=faytless1903 GIT_AUTHOR_EMAIL=faytless1903@users.noreply.github.com GIT_COMMITTER_NAME=faytless1903 GIT_COMMITTER_EMAIL=faytless1903@users.noreply.github.com
git add -A
git diff --cached --quiet || git commit -qm "$1"
git fetch -q origin main
git merge --no-edit origin/main
python3 pruefung/pruefen.py
git push origin HEAD:main
