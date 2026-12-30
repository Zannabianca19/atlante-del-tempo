import sys,json,time,os
os.makedirs('/tmp/oc',exist_ok=True);n=f'/tmp/oc/{time.time()}';json.dump(dict(o=sys.argv[1],v=sys.argv[2:],r=n+'.res'),open(n+'.tmp','w'));os.rename(n+'.tmp',n+'.job')
if os.system("pgrep -f '[p]ython3 occhiod.py' >/dev/null"):os.remove(n+'.job');sys.exit("occhiod e' spento: avvialo prima (altrimenti si guardano immagini vecchie)")
t0=time.time()
while not os.path.exists(n+'.res'):
    time.sleep(.1)
    if time.time()-t0>400:sys.exit('nessuna risposta in 400 s')
time.sleep(.05);print(open(n+'.res').read())
