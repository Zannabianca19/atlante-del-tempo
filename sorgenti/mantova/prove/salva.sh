# salva.sh "messaggio": commit con attribuzione e invio al ramo lavoro; si ferma se qualcun altro ha scritto
SESSIONE=${SESSIONE:-}; cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"; git add -A; git commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>${SESSIONE:+
Claude-Session: $SESSIONE}"; git fetch -q origin +refs/heads/lavoro:refs/remotes/origin/lavoro; A=$(git log --oneline HEAD..origin/lavoro); [ -n "$A" ] && { echo "QUALCUNO HA SCRITTO: $A"; exit 1; }; git push -q origin HEAD:lavoro && git log --oneline -1
