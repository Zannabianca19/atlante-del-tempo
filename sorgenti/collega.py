# Collegamenti tra le voci: trasforma i nomi di collegamenti.txt in link, solo la prima volta in ogni testo.
import re, html
def _leggi():
    V = {'it': {}, 'en': {}}; no = []
    for r in open('collegamenti.txt'):
        if r.startswith('#') or not r.strip(): continue
        if r.startswith('!'): no += [x.strip() for x in r[1:].split(';')]; continue
        k, a, b = [x.strip() for x in r.split('|')]
        for L, s in (('it', a), ('en', b)):
            for n in s.split(';'):
                n = n.strip()
                assert n not in V[L], 'nome doppio in collegamenti.txt: ' + n
                V[L][n] = k
    return V, no
NOMI, NON = _leggi()
def _norm(s): return s.replace('’', "'")
RE = {L: re.compile(r"(?<![\w-])(?:" + '|'.join(re.escape(n) for n in sorted(list(d) + NON, key=len, reverse=True)) + r")(?![\w-])") for L, d in NOMI.items()}
def testo(s, lingua, visti, href, max_=99):
    """s: testo semplice (non HTML). visti: chiavi già collegate (si aggiorna). Restituisce HTML."""
    out, at = '', 0
    for m in RE[lingua].finditer(_norm(s)):
        k = NOMI[lingua].get(m.group(0))
        if not k or k in visti or len(visti) > max_: continue
        visti.add(k)
        out += html.escape(s[at:m.start()]) + '<a class="vl" href="%s">%s</a>' % (href(k), html.escape(s[m.start():m.end()])); at = m.end()
    return out + html.escape(s[at:])
SALTA = {'a', 'h1', 'h2', 'h3', 'h4', 'figure', 'figcaption', 'blockquote', 'button', 'svg', 'script', 'style', 'th', 'sup'}
def pagina(h, lingua, href):
    """h: HTML di un capitolo. Non tocca titoli, didascalie, citazioni e link già presenti; ogni voce si collega una volta."""
    visti, pila, out = set(), [], []
    for p in re.split(r'(<[^>]+>)', h):
        if p.startswith('<'):
            m = re.match(r'<(/?)([a-zA-Z0-9]+)', p)
            if m and m.group(2).lower() in SALTA and not p.endswith('/>'):
                if m.group(1):
                    if pila: pila.pop()
                else: pila.append(m.group(2))
            out.append(p)
        elif pila or not p.strip(): out.append(p)
        else: out.append(testo(html.unescape(p), lingua, visti, href))
    return ''.join(out), visti
