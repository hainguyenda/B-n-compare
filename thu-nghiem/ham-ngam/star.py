# The mark is a white overlay. Its strength is known from an empty corner of a transparent sheet, so the paint below it can be worked out.
import numpy as np
from PIL import Image
from scipy import ndimage as nd
a=np.asarray(Image.open('src/arm.png'))[...,3].astype(float)/255;m=np.zeros_like(a);m[600:674,1188:1262]=a[600:674,1188:1262];print('max',m.max())
L=lambda n,c:np.asarray(Image.open(n).convert(c)).astype(float)
tiles=[]
import os
for n in('plate','day','night','storm','boss'):
    f=f'src/{n}.png';r=f'src/{n}_goc.png'
    if not os.path.exists(r): Image.open(f).save(r)
    q=L(r,'RGBA' if n=='boss' else 'RGB');rgb=q[...,:3]
    best=None
    for dy in(-1,0,1):
        for dx in(-1,0,1):
            for g in(.9,.95,1,1.05,1.1):
                k=np.clip(nd.shift(m,(dy,dx),order=1)*g,0,.9)[...,None];o=(rgb-255*k)/(1-k);z=o[600:674,1188:1262]
                e=nd.gaussian_gradient_magnitude(z.mean(2),1);ring=(nd.gaussian_gradient_magnitude(m[600:674,1188:1262],1)>.02);s=e[ring].mean()
                if best is None or s<best[0]:best=(s,dy,dx,g,o)
    print(n,best[:4]);o=best[4].clip(0,255)
    if n=='boss':
        w=m[...,None]>0;out=q.copy();op=q[...,3:]>235;out[...,:3]=np.where(w&op,o,rgb);out[...,3:]=np.where(w&~op&(np.abs(q[...,3:]-255*m[...,None])<40),0,q[...,3:]);Image.fromarray(out.astype('uint8')).save(f);z=Image.fromarray(out.astype('uint8'))
        for im in(Image.open(r),z):
            b=Image.new('RGBA',im.size,'#c9a468');b.alpha_composite(im);tiles.append(b.crop((1060,560,1290,740)).convert('RGB').resize((460,360)))
    else:
        z=Image.fromarray(o.astype('uint8'));z.save(f)
        for im in(Image.open(r),z):tiles.append(im.convert('RGB').crop((1110,546,1340,726)).resize((460,360)))
W=Image.new('RGB',(920,1800))
for i,t in enumerate(tiles):W.paste(t,(i%2*460,i//2*360))
W.save('st.png')
