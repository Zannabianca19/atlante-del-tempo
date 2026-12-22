# Mappa del mondo (proiezione Natural Earth I). xy(lat, lon) -> coordinate nel disegno 1000 x 480.
# `python3 mappa.py land-110m.json` ridisegna ../sito/img/mappa.svg dai confini di Natural Earth (pubblico dominio,
# pacchetto npm world-atlas). Serve solo se si cambia il disegno: i punti delle voci stanno in luoghi.txt.
import json, math, sys

W, HH, LAT0, LAT1 = 1000, 480, 83.7, -57
def _p(lat, lon):
    f = math.radians(lat); l = math.radians(lon); a = f * f; b = a * a
    return l * (0.8707 - 0.131979 * a + b * (-0.013791 + b * (0.003971 * a - 0.001529 * b))), f * (1.007226 + a * (0.015085 + b * (-0.044475 + 0.028874 * a - 0.005916 * b)))
_K = W / (2 * _p(0, 180)[0]); _Y = _p(LAT0, 0)[1]
def xy(lat, lon):
    x, y = _p(lat, lon); return round(W / 2 + x * _K, 1), round((_Y - y) * _K, 1)

def luoghi(path='luoghi.txt'):
    out = {}
    for r in open(path):
        if r.startswith('#') or not r.strip(): continue
        k, it, en, la, lo = [x.strip() for x in r.split('|')]
        assert k not in out, 'luogo doppio: ' + k
        out[k] = (it, en, *xy(float(la), float(lo)))
    return out

if __name__ == '__main__':
    t = json.load(open(sys.argv[1])); sx, sy = t['transform']['scale']; tx, ty = t['transform']['translate']
    arcs = []
    for a in t['arcs']:
        x = y = 0; o = []
        for dx, dy in a:
            x += dx; y += dy; o.append((x * sx + tx, y * sy + ty))
        arcs.append(o)
    def ring(r):
        o = []
        for i in r:
            a = arcs[i] if i >= 0 else arcs[~i][::-1]
            o += a[1:] if o else a
        return o
    polys = []
    for g in t['objects']['land']['geometries']:
        polys += [g['arcs']] if g['type'] == 'Polygon' else g['arcs']
    def taglia(pts):
        # le terre che attraversano il 180° meridiano (Russia, Figi) vanno divise in due, altrimenti la mappa si riga
        o = [pts[0]]; s = 0
        for a, b in zip(pts, pts[1:]):
            if b[0] - a[0] > 180: s -= 360
            elif b[0] - a[0] < -180: s += 360
            o.append((b[0] + s, b[1]))
        if all(-180 <= p[0] <= 180 for p in o): return [o]
        def lato(r, lim, sg):
            out = []
            for a, b in zip(r, r[1:] + r[:1]):
                ia, ib = sg * (a[0] - lim) <= 0, sg * (b[0] - lim) <= 0
                if ia: out.append(a)
                if ia != ib: k = (lim - a[0]) / (b[0] - a[0]); out.append((lim, a[1] + k * (b[1] - a[1])))
            return out
        ris = []
        for sh in (-360, 0, 360):
            r = lato([(x + sh, y) for x, y in o], 180, 1)
            if r: r = lato(r, -180, -1)
            if r: ris.append(r)
        return ris
    d = ''
    for p in polys:
        for r in p:
            pts = ring(r)
            if max(q[1] for q in pts) < -60: continue
            for parte in taglia(pts):
                q = [xy(max(min(la, LAT0), -60), lo) for lo, la in parte]
                if len(q) > 3: d += 'M' + 'L'.join('%g %g' % c for c in q) + 'z'
    gr = ''
    for lon in range(-150, 180, 30): gr += 'M' + 'L'.join('%g %g' % xy(la, lon) for la in range(-57, 84, 7))
    for lat in range(-30, 80, 30): gr += 'M' + 'L'.join('%g %g' % xy(lat, lo) for lo in range(-180, 181, 15))
    open('../sito/img/mappa.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {HH}" width="2000" height="{HH*2}"><path d="{gr}" fill="none" stroke="#7f8fd0" stroke-opacity=".16" stroke-width=".6"/><path d="{d}" fill="#27336b" stroke="#6a7cc4" stroke-width=".7" stroke-linejoin="round"/></svg>')
