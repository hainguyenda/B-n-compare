import json,shutil,numpy as np,cv2
from PIL import Image
from mat import G
m=np.load('star.npy')[...,None];meta={}
class _E(json.JSONEncoder):
    def default(s,o):return int(o)
def crop(im,box,n,pad=2):
    c=im.crop(box);a=np.asarray(c)[...,3]>30;y,x=np.where(a);b=(max(0,x.min()-pad),max(0,y.min()-pad),min(c.width,x.max()+pad),min(c.height,y.max()+pad));c=c.crop(b);c.save(f'p/{n}.png');meta[n]=[box[0]+b[0],box[1]+b[1],c.width,c.height]
    return c
A=Image.open('src/zoma.png');B=Image.open('src/zomb.png')
for i in range(4):
    crop(A,(i*336,0,i*336+336,262),f'sw{i}');crop(A,(i*336,262,i*336+336,500),f'dv{i}')
for i,x in enumerate((90,428)):
    c=np.asarray(A.crop((x,505,x+160,752))).copy().astype(int);r,g,b=c[...,0],c[...,1],c[...,2]
    wall=(np.arange(160)[None,:]<62)&~((g-r>8)&(g-b>18));c[...,3][wall]=0
    al=cv2.morphologyEx((c[...,3]>60).astype(np.uint8),cv2.MORPH_OPEN,np.ones((2,2)));n,l,st,_=cv2.connectedComponentsWithStats(al);k=1+st[1:,4].argmax();c[...,3][cv2.dilate((l==k).astype(np.uint8),np.ones((3,3)))==0]=0
    im=Image.fromarray(c.clip(0,255).astype('uint8'));q=im.getbbox();crop(im,(0,0,160,247),f'cl{i}')
crop(A,(720,505,960,752),'raft');crop(A,(720,678,960,752),'rbase')
for n,b in dict(sh0=(0,20,336,230),sh1=(338,20,672,230),pe0=(690,10,990,240),pe1=(1030,30,1320,245),jet=(10,280,325,475),fat=(400,255,605,498),sub=(690,270,995,480),mine=(1075,270,1280,495),tox=(60,560,280,705),para=(415,505,590,750),torp=(690,580,1000,690)).items(): crop(B,b,n)
for i in(1,2,3,4):
    im=Image.open(f'src/ship{i}.png');u=im.resize((im.width*2,im.height*2),Image.LANCZOS);a=np.asarray(u).astype(np.float32);rgb=a[...,:3];sh=cv2.addWeighted(rgb,1.5,cv2.GaussianBlur(rgb,(0,0),1.5),-.5,0).clip(0,255);Image.fromarray(np.dstack([sh,a[...,3]]).astype('uint8')).save(f'p/ship{i}.webp',quality=90)
S=dict(day='ar7c5q',dusk='9g240i',night='n0uq7y',storm='yn2lcb',red='4mvbdw',fog='var5t8')
for n,k in S.items():
    K=G(k);o=((K-255*m)/(1-m)).clip(0,255).astype(np.uint8);ring=((cv2.dilate((m[...,0]>.02).astype(np.uint8),np.ones((5,5)))-cv2.erode((m[...,0]>.02).astype(np.uint8),np.ones((7,7))))>0).astype(np.uint8);o=cv2.inpaint(o.copy(),ring,4,cv2.INPAINT_TELEA);u=cv2.resize(o[...,::-1],None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4);u=cv2.addWeighted(u,1.5,cv2.GaussianBlur(u,(0,0),1.6),-.5,0);cv2.imwrite(f'p/bg_{n}.webp',u,[cv2.IMWRITE_WEBP_QUALITY,88])
F=json.load(open('../film/p/meta.json'))
for n in 'rifle light tesla flame bow quad sonic freeze drone nest1 nest2 dome barrel rocket ex0 ex1 ex2 ex3 sm0 sm1'.split():
    shutil.copy(f'../film/p/{n}.png',f'p/{n}.png');im=Image.open(f'p/{n}.png');meta[n]=[0,0,*im.size]
json.dump(meta,open('p/meta.json','w'),cls=_E);print({k:[int(q) for q in v[2:]] for k,v in meta.items()})
ns=[n for n in meta];W=Image.new('RGB',(1920,1000),'#2a7f9a');x=y=0;h=0
for n in ns:
    im=Image.open(f'p/{n}.png').convert('RGBA');im.thumbnail((190,150))
    if x+im.width>1920:x=0;y+=h+6;h=0
    W.paste(im,(x,y),im);x+=im.width+6;h=max(h,im.height)
W.save('/tmp/parts.jpg');b=cv2.imread('p/bg_day.webp');cv2.imwrite('/tmp/bgs.jpg',b[1080:1400,2250:2600])
