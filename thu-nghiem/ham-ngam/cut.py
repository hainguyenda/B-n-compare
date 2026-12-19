# Saves every piece with the place it had on its sheet, so joints can be given in sheet coordinates.
import numpy as np,json
from PIL import Image
from scipy import ndimage as nd
import os
os.makedirs('p',exist_ok=True);meta={}
def cut(f,names,dil,mn=1500):
    im=np.asarray(Image.open(f));a=im[...,3]>40;lab,n=nd.label(nd.binary_dilation(a,iterations=dil));o=[]
    for i,s in enumerate(nd.find_objects(lab)):
        if (a[s]&(lab[s]==i+1)).sum()<mn:continue
        m=im.copy();m[lab!=i+1]=0;y,x=np.where(m[...,3]>20);o.append(((int(x.min()),int(y.min()),int(x.max())+1,int(y.max())+1),m))
    o.sort(key=lambda q:(round((q[0][1]+q[0][3])/2/ (756/names[1])-.5),q[0][0]+q[0][2]))
    for (b,m),nm in zip(o,names[0]): Image.fromarray(m).crop(b).save(f'p/{nm}.png');meta[nm]=b
    print(len(o),len(names[0]));return o
cut('boss.png',('head jaw torso arm claw drill thigh leg'.split(),2),2)
cut('zombies.png',([f'z{r}{c}' for r in range(3) for c in range(6)],3),1)
F=Image.open('fx.png')
for i,n in enumerate('dome barrel nest1 nest2 ex0 ex1 ex2 ex3 sm0 sm1 dirt rubble'.split()):
    r,q=divmod(i,4);b=(q*336+(12 if q==3 and r<1 else 0),[0,236,518][r],(q+1)*336,[236,518,756][r]);F.crop(b).save(f'p/{n}.png');meta[n]=b
L=np.asarray(Image.open('p/leg.png'));x0,y0=meta['leg'][:2];Y,X=np.mgrid[:L.shape[0],:L.shape[1]];X=X+x0;Y=Y+y0
sh=L.copy();sh[(Y>625)&(((X-1182)/52.)**2+((Y-625)/34.)**2>1)]=0
ft=L.copy();ft[(Y<622)]=0;ft[(Y<655)&(((X-1182)/58.)**2+((Y-655)/36.)**2>1)&(X<1112)]=0
Image.fromarray(sh).save('p/shin.png');Image.fromarray(ft).save('p/foot.png');meta['shin']=meta['foot']=meta['leg']
json.dump(meta,open('p/meta.json','w'))
