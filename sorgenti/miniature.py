# Miniature delle voci (sito/img/t/<chiave>.webp, 400x300) dalle immagini del compendio e di Commons.
# Le immagini forti (campo "forte") non hanno miniatura. Rifà solo quelle mancanti; `python3 miniature.py tutte` le rifà tutte.
import json, os, sys
from PIL import Image, ImageOps
CARTA = (239, 232, 218)
def trasparente(p):
    im = Image.open(p)
    return im.mode in ('RGBA', 'LA', 'P') and im.convert('RGBA').getchannel('A').getextrema()[0] < 128
def apri(p):
    # le immagini trasparenti (emblemi neri) vanno su fondo chiaro, altrimenti sul sito notturno non si vedono
    im = Image.open(p).convert('RGBA'); b = Image.new('RGBA', im.size, CARTA + (255,)); b.alpha_composite(im)
    return b.convert('RGB')
# copertina di ogni capitolo: la voce da cui viene l'immagine
COPERTINE = ['scompaiono-i-neanderthal-fiorisce-l-arte-rupestre', 'grande-piramide-di-giza', 'costruzione-del-partenone-ad-atene', 'santa-sofia-a-costantinopoli', 'volta-della-cappella-sistina', 'rivoluzione-francese', 'grande-esposizione-nel-crystal-palace-di-londra', 'prima-guerra-mondiale', 'apre-il-guggenheim-di-bilbao-di-frank-gehry']
def fai():
    os.makedirs('../sito/img/t', exist_ok=True)
    src = dict(json.load(open('immagini.json')))
    src.update({k: v['img'] for k, v in json.load(open('immagini_commons.json')).items() if not v.get('forte')})
    for f in os.listdir('../sito/img/t'):
        if f[:-5] not in src: os.remove('../sito/img/t/' + f)
    for k, p in src.items():
        out = f'../sito/img/t/{k}.webp'
        if os.path.exists(out) and 'tutte' not in sys.argv: continue
        im = apri('../sito/' + p)
        # nelle immagini verticali si tiene la parte alta, dove di solito c'è il soggetto
        ImageOps.fit(im, (400, 300), Image.LANCZOS, centering=(.5, .3 if im.height > im.width else .5)).save(out, quality=68, method=6)
    os.makedirs('../sito/img/cap', exist_ok=True)
    for i, k in enumerate(COPERTINE):
        im = apri('../sito/' + src[k])
        ImageOps.fit(im, (900, 600), Image.LANCZOS, centering=(.5, .4)).save('../sito/img/cap/%d.webp' % (i + 1), quality=72, method=6)
    return set(src)
if __name__ == '__main__': print('Miniature:', len(fai()))
