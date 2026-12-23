# Turns the Gemini sheets into the sprites of the warship film. Writes ../ship/p/*.webp and ../ship/p/gem.json
import cv2,json,numpy as np
from PIL import Image
from scipy.ndimage import shift as nshift
from key import key
OUT='/home/claude/ship/p/';M={}
def save(n,im,k=1.0,q=90,**meta):
    im=im.copy();a=im[...,3:].astype(np.float32)/255
    if k!=1:
        pm=np.dstack([im[...,:3]*a,im[...,3:]]).astype(np.float32);pm=cv2.resize(pm,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);A=np.maximum(pm[...,3:]/255,1e-3);im=np.dstack([np.clip(pm[...,:3]/A,0,255),pm[...,3:]]).round().astype(np.uint8)
    # bleed the colour outwards so that resampling never pulls in dark or coloured fringes
    m=(im[...,3]<8).astype(np.uint8);rgb=im[...,:3].copy();g=cv2.dilate(rgb,np.ones((5,5)));f=cv2.GaussianBlur(np.where(m[...,None],0,rgb).astype(np.float32),(0,0),3);w=cv2.GaussianBlur((1-m).astype(np.float32),(0,0),3)[...,None];rgb=np.where((m>0)[...,None]&(w>.001),f/np.maximum(w,1e-3),rgb).clip(0,255).astype(np.uint8)
    Image.fromarray(np.dstack([rgb[...,::-1],im[...,3]])).save(OUT+n+'.webp',quality=q,exact=True,method=5);M[n]={'k':k,'w':im.shape[1],'h':im.shape[0],**meta};print(n,im.shape[:2])
def pick(im,box,only_main=True,pad=3):
    x,y,w,h=box;x0,y0=max(0,x-pad),max(0,y-pad);c=im[y0:y+h+pad,x0:x+w+pad].copy()
    if only_main:
        n,l,st,_=cv2.connectedComponentsWithStats((c[...,3]>40).astype(np.uint8));i=1+st[1:,4].argmax();keep=cv2.dilate((l==i).astype(np.uint8),np.ones((3,3)));c[...,3]=np.where(keep,c[...,3],0)
    return c,(x0,y0)
# ---------- weapons: the gun turns on its lug, the stand stays on deck ----------
S1,S2=key('weap1.png','m'),key('weap2.png','m');Q=.44
W=dict(gb=(S1,[50,369,653,390],(331,711),(690,480),[66,896,554,288],(307,970)),us=(S1,[760,346,572,412],(1050,711),(1325,475),[794,889,514,295],(1014,966)),
 tr=(S1,[1404,352,611,406],(1676,711),(1960,525),[1453,912,452,279],(1650,988)),ca=(S1,[2061,344,610,427],(2340,711),(2645,500),[2084,907,528,277],(2300,981)),
 za=(S2,[61,338,664,421],(333,711),(640,508),[66,896,554,288],(300,972)),ar=(S2,[738,368,648,390],(1050,711),(1384,460),[794,892,518,294],(1005,966)),
 ph=(S2,[1378,420,659,338],(1676,711),(2030,485),[1453,912,452,279],(1648,987)),sc=(S2,[2048,338,634,422],(2340,711),(2628,522),[2084,909,528,275],(2300,980)))
for n,(S,tb,lug,mz,bb,pv) in W.items():
    q=.9 if n=='sc' else Q
    t,(x,y)=pick(S,tb)
    if n=='za':
        t[:,int(662-x):,3]=0                    # the painted sound waves in front of the horn are drawn live instead
        w=(t[...,3]<250)&(t[...,0]>120)&(t[...,2].astype(int)>t[...,1].astype(int)-12);t[...,2]=np.where(w,t[...,1]*.55,t[...,2]).astype(np.uint8);t[...,1]=np.where(w,np.maximum(t[...,1],t[...,0]*.86),t[...,1]).astype(np.uint8)
    b,(X,Y)=pick(S,bb)
    save('g_'+n,t,q,lug=[(lug[0]-x)*q,(lug[1]-y)*q],mz=[(mz[0]-x)*q,(mz[1]-y)*q]);save('b_'+n,b,q,pv=[(pv[0]-X)*q,(pv[1]-Y)*q],bot=(bb[1]+bb[3]-Y)*q)
# ---------- the giant bolt and the harpoon as flying things ----------
def cutfree(P,n,ang,q):
    P=np.array(P,np.int32);x0,y0=P.min(0)-6;x1,y1=P.max(0)+6;c=S2[y0:y1,x0:x1].copy();m=np.zeros(c.shape[:2],np.uint8);cv2.fillPoly(m,[P-[x0,y0]],1);A=np.clip((cv2.GaussianBlur(m.astype(np.float32),(0,0),1)-.3)/.4,0,1);c[...,3]=(c[...,3]*A).astype(np.uint8)
    h,w=c.shape[:2];R=cv2.getRotationMatrix2D((w/2,h/2),np.degrees(ang),1);R[:,2]+=[20,60];pm=c.astype(np.float32);pm[...,:3]*=pm[...,3:]/255;o=cv2.warpAffine(pm,R,(w+40,h+120),flags=cv2.INTER_CUBIC);a=np.maximum(o[...,3:]/255,1e-3);o=np.dstack([np.clip(o[...,:3]/a,0,255),np.clip(o[...,3:],0,255)]).astype(np.uint8);yy,xx=np.where(o[...,3]>40);o=o[yy.min()-2:yy.max()+3,xx.min()-2:xx.max()+3];save(n,o,q)
cutfree([(868,519),(918,506),(901,497),(975,488),(992,499),(1018,497),(1258,464),(1262,461),(1276,461),(1297,459),(1282,439),(1388,459),(1290,506),(1300,483),(1278,487),(1258,487),(1255,484),(1018,516),(993,520),(966,534),(903,543),(922,523),(868,534)],'x_bolt',-.129,.6)
cutfree([(1917,486),(1945,481),(1923,451),(2037,485),(1931,540),(1950,505),(1919,511)],'x_harp',-.06,.6)
# ---------- serpent ----------
B=key('snake_body.png','m');B[1300:,2450:,3]=0;B=B[200:1262,::-1]      # mirrored: the head end is on the right
q=.22;save('sn_body',B,q,cy=(842-200)*q,body=650*q)
H=key('snake_head.png','m');h,(x,y)=pick(H,[92,275,1534,871]);j,(X,Y)=pick(H,[1722,712,906,332]);q=.52
save('sn_head',h,q,neck=[(1590-x)*q,(888-y)*q],hinge=[(858-x)*q,(862-y)*q],eye=[(632-x)*q,(702-y)*q],gum=[(560-x)*q,(912-y)*q],nh=415*q)
save('sn_jaw',j,q,hinge=[(2500-X)*q,(812-Y)*q])
# ---------- the king ----------
b=key('king_body.png','g');C,(x,y)=pick(b,[604,364,1513,1166],pad=0);fade=np.clip((1530-np.arange(y,y+C.shape[0]))/230.,0,1)**1.1;C[...,3]=(C[...,3]*fade[:,None]).astype(np.uint8)
save('kg_body',C,1,heart=[1360-x,1071-y],sh=[[792-x,770-y],[1928-x,770-y]])
def cutpoly(P,name,x0,y0,x1,y1):
    f=cv2.imread('king_body.png')[y0:y1,x0:x1];a=b[y0:y1,x0:x1];lab=cv2.cvtColor(f,cv2.COLOR_BGR2LAB).astype(int);rust=((lab[...,1]>131)|(lab[...,2]>137)|(lab[...,0]<40));p=np.zeros(f.shape[:2],np.uint8);cv2.fillPoly(p,[np.array(P,np.int32)-np.array([x0,y0])],1)
    A=cv2.GaussianBlur(p.astype(np.float32),(0,0),1.2);A=np.clip((A-.3)/.4,0,1)*a[...,3]/255.;return np.dstack([a[...,:3],(A*255).astype(np.uint8)])
PL=[(600,790),(620,750),(655,735),(655,690),(650,655),(690,640),(650,560),(680,540),(735,590),(770,570),(720,440),(745,445),(790,520),(830,545),(870,525),(840,440),(870,440),(915,505),(945,495),(958,468),(985,462),(1008,490),(1020,520),(1022,560),(1015,640),(1020,745),(985,765),(945,785),(915,790),(925,840),(905,880),(888,850),(870,890),(855,850),(815,870),(700,840),(640,860),(604,810)]
PR=[(2720-px,py) for px,py in PL]
L=cutpoly(PL,'l',590,420,1040,900);save('kg_padl',L,1,at=[590-x,420-y])
Rr=cutpoly([(px+0,py) for px,py in PR],'r',1680,390,2130,900);save('kg_padr',Rr,1,at=[1680-x,390-y])
hd=cv2.imread('head_short.png',-1);save('kg_head',hd,1,at=[980-x,0-y],eye=[[1277-980,402],[1444-980,402]],chin=[1360-980,700],neck=[1360-980,560])
A=key('king_arm.png','g')
u,(X,Y)=pick(A,[359,91,531,1079]);save('kg_up',u,.8,a=[(556-X)*.8,(1070-Y)*.8],b=[(664-X)*.8,(318-Y)*.8])
o,(X,Y)=pick(A,[1098,89,560,1399]);save('kg_open',o,.8,a=[(1370-X)*.8,(200-Y)*.8],b=[(1345-X)*.8,(1070-Y)*.8])
o,(X,Y)=pick(A,[1896,107,467,1255]);save('kg_fist',o,.8,a=[(2090-X)*.8,(200-Y)*.8],b=[(2155-X)*.8,(1110-Y)*.8])
T=key('king_tent.png','g');T=T[130:640,338:2580].copy();save('kg_tent',T,.5,cy=(390-130)*.5,base=440*.5)
# ---------- the fortress ----------
K=cv2.imread('ship5_K.png').astype(np.float32);Wh=cv2.imread('ship5_W.png').astype(np.float32);a=np.clip(1-(Wh-K).mean(2)/255,0,1);a[a<.03]=0;st=np.load('/home/claude/ship/star.npy');best=None
for dy in np.arange(-2,1.1,.5):
    for dx in np.arange(-2,1.1,.5):
        s=nshift(st,(dy,dx),order=1);r=(slice(646,668),slice(1190,1262));e=np.abs(a[r]-s[r]).mean()
        if best is None or e<best[0]:best=(e,dy,dx)
print('star',best);s=nshift(st,best[1:],order=1);s[s<.004]=0
a0=np.clip(1-(1-a)/(1-s),0,1);C0=np.clip((K-255*s[...,None])/(1-s[...,None]),0,255);a0[a0<.05]=0
rgb=np.where(a0[...,None]>0,C0/np.maximum(a0[...,None],.01),0).clip(0,255)
sm=(s>.02).astype(np.uint8);ring=(cv2.dilate(sm,np.ones((3,3)))-cv2.erode(sm,np.ones((5,5))))&(a0>.9).astype(np.uint8)
rgb=cv2.inpaint(rgb.astype(np.uint8),ring.astype(np.uint8),3,cv2.INPAINT_TELEA).astype(np.float32)
low=(np.arange(756)[:,None]>640)&(sm>0)&(a0<.5);a0[low]=0
im=np.dstack([rgb*a0[...,None],a0*255]).astype(np.float32);u=cv2.resize(im,None,fx=2,fy=2,interpolation=cv2.INTER_LANCZOS4).clip(0,255);al=np.maximum(u[...,3:]/255,.01);c=np.clip(u[...,:3]/al,0,255);c=cv2.addWeighted(c,1.5,cv2.GaussianBlur(c,(0,0),1.5),-.5,0).clip(0,255)
five=np.dstack([c,u[...,3]]).round().astype(np.uint8);Image.fromarray(five[...,[2,1,0,3]]).save(OUT+'ship5.webp',quality=90)
# gold leaf on everything that is bare steel, the rooms stay as they are
r=np.zeros((756,1344),np.uint8);cv2.fillPoly(r,[np.array([(205,439),(1140,430),(1171,455),(1169,578),(1150,609),(385,613),(300,602),(245,584),(197,522),(188,480)])],1);r=cv2.resize(r,None,fx=2,fy=2)>0
g=five.astype(np.float32);B_,G_,R_=g[...,0],g[...,1],g[...,2];mx=g[...,:3].max(2);mn=g[...,:3].min(2);lum=(R_*.35+G_*.5+B_*.15)/255
sat=(mx-mn)/np.maximum(mx,1);w=np.clip((.52-sat)/.2,0,1);w[r]=0;w=cv2.GaussianBlur(w,(0,0),1)[...,None];L=np.clip(lum*1.45+.02,0,1.2)[...,None]
gold=np.concatenate([12+118*L**2.2,18+205*L**1.25,30+240*L**.92],2).clip(0,255);o=g[...,:3]*(1-w)+gold*w
Image.fromarray(np.dstack([o[...,::-1],g[...,3]]).round().astype(np.uint8)).save(OUT+'ship6.webp',quality=90)
# how high the ship stands at every 24 picture pixels (masts and rails ignored)
for n in(4,5):
    i=np.asarray(Image.open(OUT+f'ship{n}.webp').convert('RGBA'))[::2,::2,3];m=cv2.morphologyEx((i>120).astype(np.uint8),cv2.MORPH_OPEN,np.ones((15,17)));M['sil%d'%n]=[int(np.argmax(m[:,max(0,x-10):x+11].max(1))) if m[:,max(0,x-10):x+11].any() else 420 for x in range(0,1344,24)];print(n,M['sil%d'%n])
json.dump(M,open(OUT+'gem.json','w'));print(len(M))
