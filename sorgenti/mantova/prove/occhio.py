import sys,json,time,os
os.makedirs('/tmp/oc',exist_ok=True);n=f'/tmp/oc/{time.time()}';json.dump(dict(o=sys.argv[1],v=sys.argv[2:],r=n+'.res'),open(n+'.tmp','w'));os.rename(n+'.tmp',n+'.job')
while not os.path.exists(n+'.res'):time.sleep(.1)
time.sleep(.05);print(open(n+'.res').read())
