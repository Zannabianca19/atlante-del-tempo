import subprocess,time,json,collections
from playwright.sync_api import sync_playwright
S=subprocess.Popen(['python3','-m','http.server','8159','--bind','127.0.0.1','-d','/home/claude/atlante-del-tempo'],stdout=-3,stderr=-3);time.sleep(.6)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':300,'height':200});g.set_default_timeout(120000)
    c=g.context.new_cdp_session(g);c.send('Profiler.enable');c.send('Profiler.setSamplingInterval',{'interval':2000});c.send('Profiler.start');t=time.time()
    g.goto('http://127.0.0.1:8159/mantova/');g.wait_for_function('window._m');print('apertura',time.time()-t);r=c.send('Profiler.stop')['profile'];b.close()
finally:S.kill()
N={n['id']:n for n in r['nodes']};par={}
for n in r['nodes']:
    for k in n.get('children',[]):par[k]=n['id']
L=collections.Counter();F=collections.Counter()
for i,d in zip(r['samples'],r['timeDeltas']):
    f=N[i]['callFrame'];F[f['functionName']+':'+str(f['lineNumber']+1)]+=d/1e3
    # riga di primo livello: il chiamante piu' in alto con posizione
    for q in N[i].get('positionTicks',[]):pass
    j=i;top=None
    while j in par:
        j=par[j]
tk=collections.Counter()
for n in r['nodes']:
    for q in n.get('positionTicks',[]):tk[(n['callFrame']['functionName'],q['line'])]+=q['ticks']
print('funzioni');[print(round(v),k) for k,v in F.most_common(28)]
print('righe');[print(v*2,k) for k,v in tk.most_common(28)]

# tempo per riga di primo livello: il fotogramma dentro start (o anonimo) piu' vicino alla radice
C=collections.Counter()
SR=open('/home/claude/atlante-del-tempo/mantova/mappa.js').read().split('\n')
# tempo proprio per nodo, distribuito sulla catena: si attribuisce al figlio diretto di start
st=[n['id'] for n in r['nodes'] if n['callFrame']['functionName']=='start']
own=collections.Counter()
for i,d in zip(r['samples'],r['timeDeltas']):own[i]+=d/1e3
for i,v in own.items():
    j=i;prev=None
    while j in par and N[j]['callFrame']['functionName']!='start':prev=j;j=par[j]
    if N[j]['callFrame']['functionName']=='start':C[(N[prev]['callFrame']['functionName'],N[prev]['callFrame']['lineNumber']+1) if prev else ('start',0)]+=v
    else:C['fuori']+=v
print('figli di start');[print(round(v),k) for k,v in C.most_common(30)]
# chi chiama le funzioni piu' costose
for fn in('inP','casa','(garbage collector)','seg','uni','','quadrati','t','mn','Ce','p'):
    Q=collections.Counter()
    for i,v in own.items():
        if N[i]['callFrame']['functionName']!=fn or v<1:continue
        a=i;k=[]
        for _ in range(3):
            if a not in par:break
            a=par[a];k.append(N[a]['callFrame']['functionName']+':'+str(N[a]['callFrame']['lineNumber']+1))
        Q[(N[i]['callFrame']['lineNumber']+1,' < '.join(k))]+=v
    print('##',fn or 'anonime');[print('  ',round(v),k) for k,v in Q.most_common(7)]
