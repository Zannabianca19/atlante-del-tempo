# aggiunge a vie.json i numeri civici di OpenStreetMap: "c": [[numero, x, z], ...] in decimetri
import json,re,unicodedata,math
X=lambda o:(o-10.7935)*78500;Z=lambda a:-(a-45.1565)*111200
N=lambda s:' '.join(re.sub(r'[^a-z0-9 ]',' ',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode()).split())
V=[json.loads(l.strip().rstrip(',')) for l in open('vie.json') if l.startswith('{')]
V=[v for v in V if v['l']]
for v in V:v.pop('c',None)
K={N(v['n']):v for v in V}
AL={'piazza don leoni':'piazza don eugenio leoni','piazza marconi':'piazza guglielmo marconi','via bettinelli':'via saverio bettinelli','via g oberdan':'via oberdan','a luzio':'via alessandro luzio','vivolo san celestino':'vicolo san celestino','via della concezione':'via concezione','via platina':'via bartolomeo platina','strada circonvalazione sud':'circonvallazione sud','strada circonvallazione sud':'circonvallazione sud','via fratelli bnadiera':'via fratelli bandiera'}
SALTA={'via spagnoli','via poggio reale','piazza tolazzi'}   # un solo punto, posizione dubbia
n=0
for e in json.load(open('civici_osm.json'))['elements']:
    t=e['tags'];p=e.get('center',e);s=t.get('addr:street') or '';k=AL.get(N(s),N(s))
    if not k or k in SALTA:continue
    h=re.sub(r'\s*,\s*','-',t['addr:housenumber'].strip().upper());h=re.sub(r'(\d)[ /]+([A-Z])$',r'\1\2',h)
    if not h[:1].isdigit():continue
    if k not in K:K[k]=dict(n=s,l=[]);V.append(K[k])      # via senza tracciato: solo i numeri
    c=K[k].setdefault('c',[]);x,z=round(X(p['lon'])*10),round(Z(p['lat'])*10)
    if any(a[0]==h and math.hypot(a[1]-x,a[2]-z)<120 for a in c):continue
    c.append([h,x,z]);n+=1
for v in V:
    if 'c' in v:v['c'].sort(key=lambda a:(int(re.match(r'\d+',a[0])[0]),a[0]))
V.sort(key=lambda v:v['n'])
open('vie.json','w').write('[\n'+',\n'.join(json.dumps(v,ensure_ascii=False,separators=(',',':')) for v in V)+'\n]')
print(len(V),'vie',sum('c' in v for v in V),'con numeri',n,'civici',[v['n'] for v in V if not v['l']])
