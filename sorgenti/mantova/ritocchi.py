# portico basso davanti a Palazzo della Ragione: da casa a monumento
import json
E=json.load(open('edifici.json'));M=json.load(open('monumenti.json'))
if not any(m['n']=='Portico della Ragione' for m in M):
    def c(e):
        r=e['r'][0];return sum(a[0] for a in r)/len(r)/10,sum(a[1] for a in r)/len(r)/10
    i=[i for i,e in enumerate(E) if e['h']==113 and abs(c(e)[0]-121)<2 and abs(c(e)[1]+218)<2];assert len(i)==1
    e=E.pop(i[0]);M.append(dict(n='Portico della Ragione',h=0,r=e['r'],s=e['s'],f=e['f']))
    D=lambda o:json.dumps(o,separators=(',',':'))
    open('edifici.json','w').write('[\n'+',\n'.join(map(D,E))+'\n]');open('monumenti.json','w').write(D(M))
print(len(E),len(M))
