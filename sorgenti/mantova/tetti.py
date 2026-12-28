import json
from playwright.sync_api import sync_playwright
d=json.load(open('grezzi.json'))
JS=r"""async d=>{const SB=(window.SkeletonBuilder||window.straightSkeleton?.SkeletonBuilder);await SB.init();let ok=0,ko=0;
const tetto=r=>{try{const s=SB.buildFromPolygon(r.map(a=>[...a,a[0]].map(p=>[p[0]/10,p[1]/10])));if(!s)throw 0;const base=[];r.forEach(a=>a.forEach(p=>base.push(p)));const key=new Map(base.map((p,i)=>[p.join(),i]));const ex=[],map=s.vertices.map(v=>{const x=Math.round(v[0]*10),z=Math.round(v[1]*10),t=Math.round(v[2]*10);if(key.has(x+','+z)&&t<=1)return key.get(x+','+z);ex.push(x,z,t);return base.length+ex.length/3-1});ok++;return[ex,s.polygons.map(p=>p.map(i=>map[i]).filter((v,i,a)=>v!==a[(i+1)%a.length])).filter(p=>p.length>2)]}catch(e){ko++;return null}};
const f=[];for(const b of d.out){if(b.m!==undefined)continue;if(b.t!==2){const t=tetto(b.r);if(t){b.s=t[0];b.f=t[1]}}if(!b.p.length)delete b.p;f.push(JSON.stringify(b))}
const m=d.mon.map(b=>{const t=tetto(b.r);return JSON.stringify(t?{...b,s:t[0],f:t[1]}:b)});return[f,m,ok,ko]}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.set_default_timeout(200000);g.set_content('<p>');g.add_script_tag(path='/tmp/sk/node_modules/straight-skeleton/dist/index.js')
    f,m,ok,ko=g.evaluate(JS,d);print('tetti',ok,'falliti',ko,len(f))
open('edifici.json','w').write('[\n'+',\n'.join(f)+'\n]');open('monumenti.json','w').write('[\n'+',\n'.join(m)+'\n]')
