# Génère les icônes de l'app (bleu marine, cercle orange, micro blanc, ondes radio).
from PIL import Image, ImageDraw
import sys, os
out = sys.argv[1]
NAVY=(0,45,115); ORANGE=(255,127,47); WHITE=(255,255,255)
def icon(size, maskable=False, rounded=False):
    S=size*4
    im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
    if rounded: d.rounded_rectangle([0,0,S-1,S-1], radius=int(S*0.22), fill=NAVY)
    else: d.rectangle([0,0,S,S], fill=NAVY)
    c=S/2; scale=0.78 if maskable else 1.0
    r=S*0.30*scale
    d.ellipse([c-r,c-r,c+r,c+r], fill=ORANGE)
    # ondes radio
    w=int(S*0.028*scale)
    for k,rr in enumerate([0.38,0.45]):
        R=S*rr*scale
        d.arc([c-R,c-R,c+R,c+R], start=-50, end=50, fill=(255,255,255,200-k*60), width=w)
        d.arc([c-R,c-R,c+R,c+R], start=130, end=230, fill=(255,255,255,200-k*60), width=w)
    # micro
    mw=S*0.085*scale; mh=S*0.16*scale; top=c-S*0.15*scale
    d.rounded_rectangle([c-mw,top,c+mw,top+2*mh*0.9], radius=int(mw), fill=WHITE)
    ar=S*0.135*scale; ay=c-S*0.02*scale
    d.arc([c-ar,ay-ar,c+ar,ay+ar], start=10, end=170, fill=WHITE, width=int(S*0.026*scale))
    d.line([c,ay+ar,c,ay+ar+S*0.06*scale], fill=WHITE, width=int(S*0.026*scale))
    d.line([c-S*0.06*scale,ay+ar+S*0.06*scale,c+S*0.06*scale,ay+ar+S*0.06*scale], fill=WHITE, width=int(S*0.026*scale))
    return im.resize((size,size), Image.LANCZOS)
os.makedirs(out, exist_ok=True)
icon(180).convert('RGB').save(f'{out}/apple-touch-icon.png')
icon(192).save(f'{out}/icon-192.png')
icon(512).save(f'{out}/icon-512.png')
icon(512, maskable=True).save(f'{out}/icon-maskable-512.png')
icon(1024, rounded=True).save(f'{out}/icon-preview.png')
print('ok')
