import re,json,html
import xml.etree.ElementTree as ET
def load(f):
  s=open(f).read()
  return ET.fromstring(s)
roots=[load('r1b.xml')]+[load(f'r{i}.xml') for i in (2,3,4)]
esc=lambda s:html.escape(s or '',quote=True)
DOC='https://claude.ai/artifact/JDcLJRC67oojRRnjmNW1Tu'
TABS={'dd2ac2c1-1021':'Approfondimenti','30a6998e-891a':'Cronologia','6e36d09a-0f4e':'Glossario','6556ac3c-4d1e':'Indice dei nomi','a8c36cc7-7967':'Cantiere','c31e6f6c-d91d':'Il racconto'}
anchors={}  # block id -> section key (filled later)
def inl(el):
  out=''
  for c in el:
    t=c.tag
    if t=='text':
      s=c.text or ''
      inner=esc(s)
      for m in c:
        inner=fmt(m)
      out+=inner
    elif t=='mention':
      ref=c.get('ref','');lab=c.get('label') or c.get('name') or ''
      if ref.startswith('file/'):
        tid=ref[5:];out+=f'<a class="dl" href="{DOC}#{tid}" target="_blank" rel="noopener">{esc(lab)}</a>'
      else: out+=esc(lab)
    elif t=='date': out+=esc(c.get('value',''))
  return out
def fmt(m):
  t=m.tag
  inner=esc(m.text or '')+''.join(fmt(k) for k in m)
  if t=='bold': return f'<b>{inner}</b>'
  if t=='italic': return f'<i>{inner}</i>'
  if t=='link':
    h=m.get('href','')
    if h.startswith('#'): return f'<a href="#ref-{esc(h[1:])}" data-ref="{esc(h[1:])}">{inner}</a>'
    return f'<a href="{esc(h)}" target="_blank" rel="noopener">{inner}</a>'
  return inner
def ptext(p): return ''.join(inl_text(c) for c in p.iter('text'))
def inl_text(t): return ''.join(t.itertext())
def lst(l):
  tag='ol' if l.get('kind')=='ordered' else 'ul'
  items=[]
  for li in l.findall('listItem'):
    body=''
    for c in li:
      if c.tag=='paragraph': body+=(('<br>' if body else '')+inl(c))
      elif c.tag=='list': body+=lst(c)
    items.append(f'<li>{body}</li>')
  return f'<{tag}>{"".join(items)}</{tag}>'
def tbl(t):
  rows=[]
  for r in t.findall('row'):
    cells=[]
    for c in r.findall('cell'):
      tg='th' if c.get('header')=='true' else 'td'
      cells.append(f'<{tg}>'+'<br>'.join(inl(p) for p in c.findall('paragraph'))+f'</{tg}>')
    rows.append('<tr>'+''.join(cells)+'</tr>')
  return '<div class="tw"><table>'+''.join(rows)+'</table></div>'
secs=[];cur=None;pending_fig=None;IMG=[0];dims=json.load(open('dims.json'))
for root in roots:
  for b in root:
    t=b.tag
    if t=='gap': continue
    if t=='paragraph':
      h=b.get('heading')
      txt=''.join(b.itertext()).strip()
      if h=='1': continue
      if h=='2':
        cur={'h':txt,'id':b.get('id'),'html':[],'toc':[],'words':0,'h3ids':{}};secs.append(cur);continue
      if cur is None: continue
      if h=='3':
        hid='s'+str(len(cur['toc'])+1);cur['h3ids'][b.get('id')]=hid;cur['toc'].append([hid,txt]);cur['html'].append(f'<h3 id="{hid}">{esc(txt)}</h3>');continue
      med=b.find('media')
      if med is not None:
        pending_fig=(med.get('alt',''),IMG[0]);IMG[0]+=1;continue
      if not txt: continue
      cur['words']+=len(txt.split())
      if pending_fig is not None:
        a,n=pending_fig;w,hh=dims[str(n)]
        cur['html'].append(f'<figure class="ph"><button class="zoom" aria-label="Ingrandisci immagine"><img src="img/{n:03d}.webp" width="{w}" height="{hh}" loading="lazy" decoding="async" alt="{esc(a)}"></button><figcaption>{inl(b)}</figcaption></figure>');pending_fig=None;continue
      cls=' class="more"' if txt.startswith('→') else ''
      cur['html'].append(f'<p{cls}>{inl(b)}</p>')
    elif cur is None: continue
    elif t=='list': cur['html'].append(lst(b)); cur['words']+=len(' '.join(b.itertext()).split())
    elif t=='table': cur['html'].append(tbl(b))
    elif t=='blockquote': cur['html'].append('<blockquote>'+''.join(f'<p>{inl(p)}</p>' for p in b.iter('paragraph'))+'</blockquote>')
    elif t=='embed': cur['html'].append(f'<figure class="nf"><div class="nfb"><span>Grafico nel compendio</span>{esc(b.get("caption",""))}</div></figure>')
    elif t=='horizontalRule': cur['html'].append('<hr>')
out={}
for s in secs:
  h=s['h']
  m=re.match(r'Capitolo (\d+) – (.*)',h); k=None
  if m: k=f'cap-{m[1]}';title=m[2];lab=f'Capitolo {m[1]}'
  m2=re.match(r'Percorso (\d+) – (.*)',h)
  if m2: k=f'perc-{m2[1]}';title=m2[2];lab=f'Percorso {m2[1]}'
  if h=='Prologo': k='prologo';title='Prologo';lab='Introduzione'
  if h.startswith('Epilogo'): k='epilogo';title=h.split(' – ')[1];lab='Epilogo'
  if not k: print('skip',h);continue
  out[k]={'t':title,'lab':lab,'id':s['id'],'toc':s['toc'],'min':max(1,round(s['words']/220)),'html':''.join(s['html'])}

idmap={}
def full(i): return i if i.startswith('mb1') else 'mb1p0zb9w4f'+i
for s_ in secs:
  for k,v in out.items():
    if v['id']==s_['id']:
      idmap[full(s_['id'])]=f'leggi-{k}'
      for bid,hid in s_['h3ids'].items(): idmap[full(bid)]=f'leggi-{k}'
miss=set()
def rep(m):
  i=m.group(1)
  for c in (i, 'mb1p0zb9w4f'+i if not i.startswith('mb1') else i):
    if c in idmap: return f'<a href="#{idmap[c]}">{m.group(2)}</a>'
  miss.add(i); return m.group(2)
for v in out.values():
  v['html']=re.sub(r'<a href="#ref-([^"]+)" data-ref="[^"]+">(.*?)</a>',rep,v['html'])
  del v['id']
print('missing refs',len(miss),list(miss)[:5],'imgs',IMG[0])
json.dump(out,open('read.json','w'),ensure_ascii=False)
print(len(out), sum(len(v['html']) for v in out.values()))
print(list(out)[:5])
