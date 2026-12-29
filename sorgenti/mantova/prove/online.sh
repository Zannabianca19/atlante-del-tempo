#!/bin/bash
# controlla e manda online: online.sh "messaggio del commit". Si ferma al primo problema.
set -e
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
for f in mantova/mappa.js mantova/dati.js mantova/voci.js;do node -e "new Function(require('fs').readFileSync('$f','utf8'))";done
grep -q noindex mantova/index.html || { echo "MANCA noindex";exit 1; }
if grep -rnE "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(it|com|net)" mantova/*.{js,html,md} >/dev/null;then echo "C'E' UN INDIRIZZO EMAIL";exit 1;fi
pkill -f occhiod.py||true;pkill -f chrome-headless||true;sleep 1
R=$(timeout 500 python3 sorgenti/mantova/prove/v105.py 2>&1);echo "$R"|grep -v "GPU stall"
if echo "$R"|grep -qE "Traceback|TypeError|ReferenceError|SyntaxError";then echo "PROVA FALLITA";exit 1;fi
echo "$R"|grep -q '"guide": \[\[[0-9]*, 0, \[\]\], \[[0-9]*, 0, \[\]\], \[[0-9]*, 0, \[\]\], \[[0-9]*, 0, \[\]\]\]' || { echo "PASSEGGIATE BLOCCATE";exit 1; }
git add -A;git commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>";git pull -q --rebase;git push -q;git log --oneline|head -1
