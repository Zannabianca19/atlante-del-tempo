import json,re,html
import xml.etree.ElementTree as ET
D='/tmp/claude-tool-results/d2b2209f-c3b0-5839-83eb-adc0c13d3c76/'
files={'1':'toolu_01J8uzku8QV4oWSmdgRYQvWm-f443efe6.json','2':'toolu_014P9rg6Rnnmc8CLhJ3KzutL-7ceb32b9.json','3':'toolu_01KSTokN9iEamMkoXi4aMchR-c057c6f3.json','4':'toolu_01C6H9r6hKq1jsQcKE9taNMR-bd8e1b71.json','5':'toolu_01RHfBK6ptYTFffkKbvw2iJd-45a88dd4.json','6':'toolu_01RoxV8q9oBAHWgab6qJ5yqy-52f19f62.json','7':'toolu_01Eg2joGQfhHVH8uUDZLwTk8-42b19852.json','8':'toolu_01Ekef1Kgvg5wncNsu4hQKsc-b8c9ed97.json','9':'toolu_019P66uqMAfuYsjGV5cZbiTa-6c1cd005.json'}
esc=lambda s:html.escape(s or '',quote=True)
ROM=["I","II","III","IV","V","VI","VII","VIII","IX"]
def fmt(m):
  t=m.tag; inner=esc(m.text or '')+''.join(fmt(k)+esc(k.tail or '') for k in m)
  if t=='bold':return f'<b>{inner}</b>'
  if t=='italic':return f'<i>{inner}</i>'
  if t=='link':
    h=m.get('href','')
    return inner if h.startswith('#') else f'<a href="{esc(h)}" target="_blank" rel="noopener">{inner}</a>'
  return inner
def inl(el):
  out=''
  for c in el:
    if c.tag=='text': out+=esc(c.text or '')+''.join(fmt(m)+esc(m.tail or '') for m in c)
    elif c.tag=='mention': out+=esc(c.get('label') or c.get('name') or '')
    elif c.tag=='date': out+=esc(c.get('value',''))
  return out
def lst(l):
  tag='ol' if l.get('kind')=='ordered' else 'ul';items=[]
  for li in l.findall('listItem'):
    if li.get('suggest')=='del':continue
    b=''
    for c in li:
      if c.tag=='paragraph': b+=('<br>' if b else '')+inl(c)
      elif c.tag=='list': b+=lst(c)
    items.append(f'<li>{b}</li>')
  return f'<{tag}>{"".join(items)}</{tag}>'
def tbl(t):
  rows=[]
  for r in t.findall('row'):
    cs=[]
    for c in r.findall('cell'):
      tg='th' if c.get('header')=='true' else 'td'
      cs.append(f'<{tg}>'+'<br>'.join(inl(p) for p in c.findall('paragraph'))+f'</{tg}>')
    rows.append('<tr>'+''.join(cs)+'</tr>')
  return '<div class="tw"><table>'+''.join(rows)+'</table></div>'
out={}
for n,f in files.items():
  d=json.load(open(D+f));t=[x['text'] for x in d if x['text'].lstrip().startswith('{')][0]
  j,_=json.JSONDecoder().raw_decode(t);x=j['data']['xml']
  x=re.sub(r'<pending-suggestions>.*?</pending-suggestions>','',x,flags=re.S)
  x=re.sub(r'<suggestions>.*?</suggestions>','',x,flags=re.S)
  x=re.sub(r'<del\b[^>]*>.*?</del>','',x,flags=re.S)
  x=re.sub(r'</?ins\b[^>]*>','',x)
  root=ET.fromstring(x)
  title=None;sub=[];H=[];toc=[];words=0
  for b in root:
    if b.get('suggest')=='del':continue
    if b.tag=='paragraph':
      h=b.get('heading');tx=''.join(b.itertext()).strip()
      if not tx: continue
      if h=='1' and title is None: title=tx;continue
      if h=='1': H.append(f'<p class="part">{esc(tx)}</p>');continue
      if h=='2':
        hid='s'+str(len(toc)+1);toc.append([hid,tx]);H.append(f'<h3 id="{hid}">{esc(tx)}</h3>');continue
      if h: H.append(f'<h4>{esc(tx)}</h4>');continue
      words+=len(tx.split())
      if len(H)==0 and len(sub)<2 and len(tx)<120: sub.append(tx);continue
      H.append(f'<p>{inl(b)}</p>')
    elif b.tag=='list': H.append(lst(b)); words+=len(' '.join(b.itertext()).split())
    elif b.tag=='table': H.append(tbl(b))
    elif b.tag=='blockquote': H.append('<blockquote>'+''.join(f'<p>{inl(p)}</p>' for p in b.iter('paragraph'))+'</blockquote>')
    elif b.tag=='embed': H.append(f'<figure class="nf"><div class="nfb"><span>Tavola disegnata nel documento della Summa</span>{esc(b.get("caption",""))}</div></figure>')
    elif b.tag=='horizontalRule': H.append('<hr>')
  sub=[s for s in sub if not s.startswith('Summa del simbolismo')]
  out[f'summa-{n}']={'t':title,'lab':f'Summa · Volume {ROM[int(n)-1]}','span':' '.join(sub),'toc':toc,'min':max(1,round(words/220)),'html':''.join(H)}
  print(n,title,'|',out[f'summa-{n}']['span'],len(toc),out[f'summa-{n}']['min'])
json.dump(out,open('summa.json','w'),ensure_ascii=False)
print(sum(len(v['html']) for v in out.values()))
