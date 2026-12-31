import re,subprocess
s=open('../pezzi/290-visitatori-nelle-sale.js').read()
PU={m[1]:[float(v) for v in m[2].split(',')] for m in re.finditer(r'(\w+):\[([-\d.]+,[-\d.]+,[-\d.]+,[-\d.]+)\]',s)}
import json
js='''const P=%s,E=[1115,1190,1328,1474,1535,1630,1770,1866];const r=[];for(const k in P){const l=P[k];const D=Math.hypot(l[2]-l[0],l[3]-l[1]);const b=[];for(const y of E){let n=0,c=0;for(const s of[-3,0,3])for(let t=0;t<D-3.5;t+=1){const ux=(l[2]-l[0])/D,uz=(l[3]-l[1])/D,x=l[0]+ux*t-uz*s,z=l[1]+uz*t+ux*s;c++;if(_m.PO.some(o=>o.nuA&&o.y<=y&&!(o.f<=y)&&x>o.b[0]&&x<o.b[2]&&z>o.b[1]&&z<o.b[3]&&_m.inP2(x,z,o.r[0])))n++}if(n>c*.12)b.push(y+":"+Math.round(n/c*100))}if(b.length)r.push(k+" "+b.join(" "))}return r.join("\\n")'''%json.dumps(PU)
js=js.replace('o.nuA&&','o.i===undefined&&').replace('_m.inP2(x,z,o.r[0])','(()=>{let c=false;const r=o.r[0];for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>z)!==(r[j][1]>z)&&x<(r[j][0]-r[i][0])*(z-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c})()')
print(subprocess.run(['python3','zz.py','5:'+js],capture_output=True,text=True,timeout=110).stdout)
