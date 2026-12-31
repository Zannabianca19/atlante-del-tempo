P=/tmp/ocd.pid
[ -f $P ] && kill -- -$(cat $P) 2>/dev/null; sleep 1
cd /home/claude/atlante-del-tempo/sorgenti/mantova/prove
setsid nohup python3 occhiod.py > /tmp/ocd.log 2>&1 & 
echo $! > $P
sleep ${W:-32}; python3 occhio.py /tmp/f.png "$@"; tail -4 /tmp/ocd.log
