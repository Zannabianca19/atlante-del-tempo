#!/bin/bash
# online.sh "messaggio"  controlli veloci, commit e invio al ramo "prova": GitHub fa le prove lunghe mentre si continua a lavorare
# online.sh --esito      aspetta l'esito; se tutto passa mette online (main) proprio la versione provata e scarica il foglio dei 40 punti in /tmp/giro
set -e
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
if [ "$1" = "--esito" ];then
  C=$(git ls-remote origin refs/heads/prova|cut -f1)
  for i in $(seq 62);do R=$(gh run list -w mantova-prova.yml -b prova -L 5 --json headSha,status,conclusion,databaseId -q ".[]|select(.headSha==\"$C\")|[.status,.conclusion,.databaseId]|@tsv"|head -1);[ "${R%%	*}" = completed ]&&break;sleep 9;done
  echo "$R";ID=${R##*	};rm -rf /tmp/giro;git fetch -q origin giro-prova&&mkdir -p /tmp/giro&&git archive FETCH_HEAD|tar x -C /tmp/giro||true
  case "$R" in *success*) git fetch -q;git push -q origin $C:main;exec "$(pwd)/sorgenti/mantova/prove/online.sh" --sito $C;; *) echo "NON PUBBLICATO";gh run view $ID --log-failed|tail -25;exit 1;; esac
  exit
fi
# --sito [commit]: "ONLINE" si dice solo quando GitHub Pages ha davvero pubblicato quel commit; se GitHub sbaglia si riprova
if [ "$1" = "--sito" ];then
  C=$(git rev-parse ${2:-origin/main});P=0
  for i in $(seq 45);do R=$(gh run list -w pages-build-deployment -L 5 --json headSha,status,conclusion,databaseId -q ".[]|select(.headSha==\"$C\")|[.status,.conclusion,.databaseId]|@tsv"|head -1)
    case "$R" in *success*) echo "ONLINE $(git log --oneline -1 $C)";exit;; completed*) P=$((P+1));[ $P -gt 3 ]&&{ echo "SITO NON AGGIORNATO: GitHub Pages fallisce";exit 1; };sleep 20;gh run rerun ${R##*	} --failed||true;; esac;sleep 9;done
  echo "SITO NON ANCORA AGGIORNATO, ripetere: ./online.sh --sito";exit 1
fi
python3 sorgenti/mantova/monta.py
for f in mantova/dati.js mantova/voci.js;do node -e "new Function(require('fs').readFileSync('$f','utf8'))";done
grep -q noindex mantova/index.html||{ echo "MANCA noindex";exit 1; }
if grep -rnE "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(it|com|net)" mantova/*.{js,html,md} >/dev/null;then echo "C'E' UN INDIRIZZO EMAIL";exit 1;fi
git add -A;git commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>${SESSIONE:+
Claude-Session: $SESSIONE}";git pull -q --rebase;git push -q -f origin HEAD:prova 2>/dev/null;git log --oneline|head -1
