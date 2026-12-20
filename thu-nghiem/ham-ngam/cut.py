import glob,json,numpy as np,cv2
from PIL import Image
T=glob.glob('/tmp/claude-tool-results/*/')
def G(k):
    for d in T:
        f=glob.glob(d+f'*{k}*.png')
        if f:return Image.open(f[0]).convert('RGB').crop((0,0,1344,756))
def sheet(k,w):
    k,w=[np.asarray(G(x)).astype(float) for x in(k,w)];a=np.clip(1-(w-k).mean(2)/255,0,1);a[a<.02]=0
    return Image.fromarray(np.dstack([np.where(a[...,None]>0,k/np.maximum(a[...,None],.01),0).clip(0,255),a*255]).round().astype('uint8'))
S={'arm':('w8yk3b','1n48yt'),'zom':('m21hwq','4e64ic'),'worm':('l28150','zs8bll'),'spid':('vu9ia8','gdl9vn'),'exc':('1bo9os','zwa3jf')}
for n,(a,b) in S.items(): sheet(a,b).save(f'src/{n}.png')
for n,k in {'day':'42po9n','night':'0u2zqz','storm':'m5qp9h'}.items(): G(k).save(f'src/{n}.png')
B={'arm':dict(hut=(20,30,330,235),rifle=(350,90,655,185),light=(1075,15,1250,240),tesla=(60,255,240,500),flame=(365,280,650,490),bow=(695,270,995,490),quad=(1060,270,1295,495),sonic=(45,515,285,745),freeze=(360,540,652,735),drone=(690,555,992,705)),
'zom':dict(dig0=(85,10,250,245),dig1=(410,35,600,245),br0=(730,10,925,245),br1=(1060,10,1260,245),cr0=(35,362,290,495),cr1=(368,362,625,495),ba0=(755,268,920,495),ba1=(1088,268,1250,495),bat0=(85,528,265,690),bat1=(418,565,575,735),rat=(682,625,992,740)),
'worm':dict(whead=(10,85,325,300),wjaw=(378,100,632,300),wseg=(698,80,985,300),wseg2=(1045,90,1308,290),wtail=(28,475,310,660),mound=(338,495,670,650)),
'spid':dict(sbody=(30,30,455,330),sabd=(480,25,925,362),sup=(38,350,422,548),slow=(468,382,968,578),sbaby=(35,580,270,740),segg=(288,552,540,740)),
'exc':dict(ebody=(12,72,325,312),etrack=(345,148,662,262),eboom=(685,138,998,245),estick=(1020,145,1330,238),ebucket=(22,465,318,675),esaw=(360,425,650,715))}
meta=json.load(open('../art/p/meta.json'))
import shutil
for f in glob.glob('../art/p/*.png'): shutil.copy(f,'p/')
for s,d in B.items():
    im=Image.open(f'src/{s}.png')
    for n,b in d.items(): im.crop(b).save(f'p/{n}.png');meta[n]=b
# Dark copies for far-side limbs.
for n in 'arm claw thigh shin foot sup slow'.split():
    a=np.asarray(Image.open(f'p/{n}.png')).astype(float).copy();a[...,:3]*=.62;Image.fromarray(a.astype('uint8')).save(f'p/{n}D.png');meta[n+'D']=meta[n]
# Surface structures lifted from the plate by their difference with the empty land.
P=np.asarray(Image.open('src/plate.png').convert('RGB')).astype(float);D=np.asarray(Image.open('src/day.png')).astype(float)
df=cv2.GaussianBlur(np.abs(P-D).max(2),(0,0),.7)
def lift(n,poly,box,lo,hi,solid=False):
    m=np.zeros(df.shape,np.uint8);cv2.fillPoly(m,[np.array(poly,np.int32)],255)
    a=m/255. if solid==1 else np.clip((df-lo)/(hi-lo),0,1)*(m>0)
    if solid==2:
        q=((df>lo)&(m>0)).astype(np.uint8);q=cv2.morphologyEx(q,cv2.MORPH_CLOSE,np.ones((5,5)));q=cv2.erode(q,np.ones((3,3)));a=q.astype(float)
    if solid:a=cv2.GaussianBlur(a,(0,0),.7)
    Image.fromarray(np.dstack([P,a*255]).astype('uint8')).crop(box).save(f'p/{n}.png');meta[n]=box
lift('gate',[(589,320),(602,268),(620,255),(690,256),(706,264),(720,320)],(580,245,730,325),30,1,2)
lift('tower',[(424,178),(448,172),(462,145),(496,150),(508,185),(502,222),(496,225),(498,320),(450,320),(456,225),(444,215),(430,212)],(415,138,515,325),34,30,2)
lift('hatch',[(196,293),(306,293),(306,322),(196,322)],(190,285,312,325),26,50,2);lift('fence',[(0,270),(196,270),(196,296),(310,296),(310,270),(440,270),(440,320),(310,320),(310,318),(196,318),(196,320),(0,320)],(0,265,440,322),30,60);lift('fence2',[(720,270),(1062,270),(1062,320),(720,320)],(720,265,1065,322),30,60)
R=[(233,440),(236,410),(244,383),(254,365),(264,383),(272,410),(275,440),(275,540),(288,566),(288,598),(274,588),(234,588),(220,598),(220,566),(233,540)]
lift('rocket',R,(215,360,293,602),0,1,True)
p=cv2.imread('src/plate.png');m=np.zeros(p.shape[:2],np.uint8);cv2.fillPoly(m,[np.array(R,np.int32)],255);m=cv2.dilate(m,np.ones((7,7)))
# Empty silo: darken the shaft where the rocket stood.
q=p.copy();grad=np.linspace(0,1,73)[None,:,None];dark=np.array([38,44,50])*(.45+.8*np.abs(grad-.5)*2*.6);
reg=q[360:604,218:291].astype(float);ys=np.arange(244)[:,None,None];fill=np.broadcast_to(dark,reg.shape)*(1-.12*((ys%31)<3));mm=(cv2.GaussianBlur(m.astype(np.float32),(0,0),1.2)/255)[360:604,218:291,None];q[360:604,218:291]=reg*(1-mm)+fill*mm;cv2.imwrite('src/silo_empty.png',q[290:655,190:352])
im=Image.open('p/fence.png');a=np.asarray(im).copy();a[:,192:313,3]=0;Image.fromarray(a).save('p/fence.png')
def up(n,im,o=None):
    u=cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4);cv2.imwrite(f'p/{o or n}.png',cv2.addWeighted(u,1.7,cv2.GaussianBlur(u,(0,0),1.6),-.7,0))
for n in('plate','day','night','storm'): up(n,cv2.imread(f'src/{n}.png'),'bg_'+n)
up('silo',cv2.imread('src/silo_empty.png'),'bg_silo')
for n in list(B['arm'])+list(B['zom'])+['sbaby','segg','mound']:
    im=Image.open(f'p/{n}.png');a=np.asarray(im)[...,3]>40;y,x=np.where(a);b=(x.min(),y.min(),x.max()+1,y.max()+1);im.crop(b).save(f'p/{n}.png');o=meta[n];meta[n]=[int(o[0]+b[0]),int(o[1]+b[1]),int(o[0]+b[2]),int(o[1]+b[3])]
ax={}
for n in [f'z{r}{c}' for r in range(3) for c in range(6)]+list(B['zom']):
    a=np.asarray(Image.open(f'p/{n}.png'))[...,3]>40;y,x=np.where(a);k=y>a.shape[0]-16;ax[n]=float((x[k].min()+x[k].max())/2/a.shape[1]) if n[0] in'zdb' and n[:3]!='bat' else .5
meta['_ax']=ax
json.dump(meta,open('p/meta.json','w'))
W=Image.new('RGBA',(1400,760),'#7a8aa8');W.paste(Image.open('src/night.png'),(0,0));x=0
for n in('fence','tower','gate','fence2','rocket'):
    i=Image.open(f'p/{n}.png');W.alpha_composite(i,(meta[n][0],meta[n][1]))
W.alpha_composite(Image.open('p/ebody.png'),(500,420));W.paste(Image.open('p/bg_silo.png').resize((162,365)),(900,370));W.convert('RGB').save('t.jpg')
