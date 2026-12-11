"""Correzioni ai testi del racconto (read.json / summa.json).
Uso (da sorgenti/): python3 racconto.py spec.json
spec = {"cap-1": [[vecchio_html, nuovo_html], ...], ...}; ogni vecchio testo deve comparire una volta sola."""
import json, sys
spec = json.load(open(sys.argv[1]))
for f in ['read.json', 'summa.json']:
    d = json.load(open(f)); ch = 0
    for k, reps in spec.items():
        if k not in d: continue
        h = d[k]['html']
        for a, b in reps:
            assert h.count(a) == 1, (k, h.count(a), a[:70])
            h = h.replace(a, b); ch += 1
        d[k]['html'] = h
    if ch: json.dump(d, open(f, 'w'), ensure_ascii=False); print(f, ch, 'sostituzioni')
