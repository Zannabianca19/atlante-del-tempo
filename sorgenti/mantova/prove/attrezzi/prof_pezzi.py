# tempo di apertura per pezzo (file in pezzi/): ogni campione va al punto di start che lo ha chiamato
import subprocess,time,collections,glob,os,re
from playwright.sync_api import sync_playwright
Q=os.path.dirname(os.path.abspath(__file__));RD=Q+'/../../../..'
S=subprocess.Popen(['python3','-m','http.server','8159','--bind','127.0.0.1','-d',RD],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':300,'height':200});g.set_default_timeout(200000);c=g.context.new_cdp_session(g);c.send('Profiler.enable');c.send('Profiler.setSamplingInterval',{'interval':1000});c.send('Profiler.start');t=time.time();g.goto('http://127.0.0.1:8159/mantova/');g.wait_for_function('window._m');print('apertura %.1f'%(time.time()-t));r=c.send('Profiler.stop')['profile'];b.close()
finally:S.kill()
# riga di mappa.js -> pezzo
MP=[];n=1
for f in sorted(glob.glob(Q+'/../../pezzi/*.js')):
    k=open(f).read().count('\n');MP.append((n,os.path.basename(f)));n+=k
def pezzo(l):
    x='?'
    for a,f in MP:
        if a<=l:x=f
        else:break
    return x
N={x['id']:x for x in r['nodes']};par={k:x['id'] for x in r['nodes'] for k in x.get('children',[])};own=collections.Counter()
for i,d in zip(r['samples'],r['timeDeltas']):own[i]+=d/1e3
C=collections.Counter();R=collections.Counter()
def catena(i):
    a=[i]
    while a[-1] in par:a.append(par[a[-1]])
    return a[::-1]
for i,v in own.items():
    a=catena(i);k=next((j for j,x in enumerate(a) if N[x]['callFrame']['functionName']=='start'),None)
    if k is None:C['fuori: '+N[a[min(1,len(a)-1)]]['callFrame']['functionName']]+=v;continue
    if k+1<len(a):l=N[a[k+1]]['callFrame']['lineNumber']+1;C[pezzo(l)]+=v;R[(l,N[a[k+1]]['callFrame']['functionName'])]+=v
    else:
        T=N[i].get('positionTicks',[]);z=sum(q['ticks'] for q in T) or 1
        for q in T:C[pezzo(q['line'])]+=v*q['ticks']/z;R[(q['line'],'start')]+=v*q['ticks']/z
print('totale',round(sum(own.values())));[print(round(v),k) for k,v in C.most_common(45)];print('righe');[print(round(v),k) for k,v in R.most_common(45)]
