# gu.sh viste... : accende il demone se serve e scatta in /tmp/m.png
cd /home/claude/atlante-del-tempo/sorgenti/mantova
pgrep -f 'occhio[d][.]py' >/dev/null || { setsid nohup python3 prove/occhiod.py >/tmp/occhiod.log 2>&1 & sleep 3; }
python3 prove/occhio.py /tmp/m.png "$@"
