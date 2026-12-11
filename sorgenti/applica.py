"""Applica le correzioni a voci e date.
Uso (da sorgenti/):  python3 applica.py spec.json

spec = {
  "data": [[vecchio_testo, nuovo_testo], ...],   # sostituzioni in data.js / extra.json / extra.py
  "voci": { "<chiave o numero>": {"rep": [[vecchio, nuovo], ...],
                                  "F": [[titolo, url], ...], "V": "AAAA-MM-GG"} }
}
La chiave di una voce è il nono elemento della sua data (vedi slugs.json).
Si può usare anche il numero di posizione (ordine cronologico) PRIMA delle modifiche.
Ogni sostituzione deve trovare il testo una sola volta. Se si danno nuove fonti (F),
quelle vecchie vengono sostituite e la data di verifica V (oggi, se manca) aggiornata.
"""
import json, re, glob, sys, datetime

spec = json.load(open(sys.argv[1]))
SL = json.load(open('slugs.json'))

blocks, where = {}, {}
for f in sorted(glob.glob('voci/*.txt')):
    for b in re.split(r'(?m)^### ', open(f).read())[1:]:
        k, _, rest = b.partition('\n')
        blocks[k.strip()] = rest.strip('\n'); where[k.strip()] = f

for k, ops in spec.get('voci', {}).items():
    k = SL[int(k)] if k.isdigit() else k
    assert k in blocks, 'voce sconosciuta: %s' % k
    t = blocks[k]
    for old, new in ops.get('rep', []):
        c = t.count(old)
        assert c == 1, ('voce %s: trovato %d volte: %r' % (k, c, old[:80]))
        t = t.replace(old, new)
    if ops.get('F'):
        lines = [l for l in t.split('\n') if not l.startswith(('F: ', 'V: '))]
        i = 1 if lines and lines[0].startswith('W: ') else 0
        add = ['F: %s | %s' % (a, b) for a, b in ops['F']]
        add.append('V: ' + ops.get('V', datetime.date.today().isoformat()))
        t = '\n'.join(lines[:i] + add + lines[i:])
    blocks[k] = t

for old, new in spec.get('data', []):
    hit = 0
    for f in ['data.js', 'extra.json', 'extra.py']:
        s = open(f).read()
        if old in s:
            assert s.count(old) == 1, (f, old)
            open(f, 'w').write(s.replace(old, new)); hit += 1
    assert hit, ('dato non trovato', old)

for f in sorted(set(where.values())):
    ks = [k for k in blocks if where[k] == f]
    open(f, 'w').write('\n\n'.join('### %s\n%s' % (k, blocks[k]) for k in ks) + '\n')
print('ok:', len(spec.get('voci', {})), 'voci,', len(spec.get('data', [])), 'sostituzioni nei dati')
