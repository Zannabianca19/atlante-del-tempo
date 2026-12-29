"""Ospedale Carlo Poma: riconosce i padiglioni in edifici.json (dal primo vertice), aggiunge il tipo di facciata "os" usato da mappa.js
e calcola il tetto a falde dei padiglioni storici. Serve: npm i straight-skeleton in /tmp/sk. Si lancia dalla cartella mantova/."""
import json
from playwright.sync_api import sync_playwright
T={'pad':[3257,8712,7958,11440,2649,11921,3336,11294,1281,3306,9230,4336,2564,7343,3551],'p2':[3580,2859,9447],'cuc':[10843,8621],'u19':[9014],'b18':[8472,10443],'bD':[8833,209],'cV':[8633],'v20':[3341],
'tw':[5265,9181,214],'low':[2718],'p6':[7453],'gal':[239],'pas':[7630,6225],'bas':[10346,1512],'pens':[13290,13291,13292,13293,13294]}
e=json.load(open('edifici.json'))
if not any(b.get('os') for b in e):
    for k,l in T.items():
        for i in l:e[i]['os']=k
# altezze della palazzina 17b corrette sulla foto di Stefano: la torre supera il corpo di due piani, l'ala nord e' alta quanto il corpo
for b in e:
    k=b['r'][0][0]
    if k==[-16783,10479]:b['h']=150
    if k==[-16791,10560]:b['h']=245
    if k in([-16783,10479],[-16791,10560],[-17109,10470]):b['p']=[v if i%2==0 else {467:247,283:152,282:152,281:152}.get(v,v) for i,v in enumerate(b.get('p',[]))]
TETTO={'pad','p2'}
JS=r"""async l=>{const SB=(window.SkeletonBuilder||window.straightSkeleton?.SkeletonBuilder);await SB.init();let ok=0,ko=0;
const tetto=r=>{try{const s=SB.buildFromPolygon(r.map(a=>[...a,a[0]].map(p=>[p[0]/10,p[1]/10])));if(!s)throw 0;const base=[];r.forEach(a=>a.forEach(p=>base.push(p)));const key=new Map(base.map((p,i)=>[p.join(),i]));const ex=[],map=s.vertices.map(v=>{const x=Math.round(v[0]*10),z=Math.round(v[1]*10),t=Math.round(v[2]*10);if(key.has(x+','+z)&&t<=1)return key.get(x+','+z);ex.push(x,z,t);return base.length+ex.length/3-1});ok++;return[ex,s.polygons.map(p=>p.map(i=>map[i]).filter((v,i,a)=>v!==a[(i+1)%a.length])).filter(p=>p.length>2)]}catch(e){ko++;return null}};
return l.map(tetto)}"""
l=[b for b in e if b.get('os') in TETTO and not b.get('f')]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.set_content('<p>');g.add_script_tag(path='/tmp/sk/node_modules/straight-skeleton/dist/index.js');R=g.evaluate(JS,[b['r'] for b in l]);b.close()
for b,t in zip(l,R):
    if t:b['s'],b['f']=t
    else:print('tetto non riuscito',b['r'][0][0])
for b in e:
    if b.get('os')=='v20':b.pop('f',None);b.pop('s',None)
open('edifici.json','w').write('[\n'+',\n'.join(json.dumps(b,separators=(',',':')) for b in e)+'\n]');print(len(l),'tetti')
