# Clean cut-outs of the four painted bosses (from the original sheet inside sprites.bin) -> moon/boss.webp
import re,cv2,numpy as np,json
s=open('film0.js').read();A=cv2.imread('/tmp/bosses.png');K=1536/920
def pts(t):v=[float(x) for x in re.split(r'[ ,]+',t.strip())];return np.array(v).reshape(-1,2)
TR={6:pts('22,177 18,165 17,107 9,90 15,68 36,48 68,40 81,37 87,17 94,38 114,41 141,56 167,73 200,99 205,97 202,82 196,73 187,76 187,65 196,61 206,70 214,97 233,87 250,89 274,87 286,53 300,28 306,48 308,99 320,107 337,128 346,112 352,100 361,101 362,111 348,137 383,136 388,128 451,127 456,124 460,136 478,143 495,160 504,177 505,196 499,238 468,281 461,279 429,264 444,228 449,208 439,191 422,194 398,208 368,216 347,218 320,221 286,242 264,268 266,247 259,233 242,252 213,274 184,286 160,296 143,315 132,336 133,315 145,301 170,286 204,269 217,247 218,225 206,213 194,201 165,179 138,150 121,126 104,104 82,103 70,114 69,141 73,165 70,179'),
9:pts('13,15 40,11 69,24 117,53 161,78 185,90 173,73 146,31 176,48 200,78 204,86 219,85 217,68 212,56 213,46 229,39 226,22 243,18 248,9 252,18 265,24 268,37 278,38 293,49 292,63 283,70 302,90 306,97 311,100 317,85 333,68 345,60 374,60 400,69 395,75 372,70 350,71 338,81 329,99 328,110 340,103 351,112 384,96 418,80 457,69 496,72 476,97 447,121 423,130 374,134 366,141 379,150 406,150 411,143 430,148 432,160 445,172 442,187 445,196 462,209 470,233 462,267 442,286 408,296 365,296 340,281 336,262 325,244 306,245 282,252 263,247 250,240 228,240 216,246 214,257 185,276 142,284 112,281 71,264 49,238 25,218 20,204 23,189 8,179 8,165 20,148 25,136 13,116 18,107 38,104 42,90 48,102 71,107 71,119 88,121 90,104 105,98 125,103 128,114 166,104 178,103 166,98 117,88 83,75 40,44')}
FG={3:[pts(t) for t in ('247,26 285,41 268,53','189,60 229,62 214,83','162,98 197,96 185,117','130,132 166,127 154,151','102,192 132,180 122,205','83,243 112,231 108,258','67,285 93,277 83,306','306,18 330,45 350,40 340,28','350,16 380,36 400,34')],12:[pts('197,279 206,288 191,335 161,402 158,402 172,340 183,305')]}
BG={12:[pts(t) for t in ('0,205 7,212 14,226 0,240','490,224 512,205 512,340 500,318 482,276 476,246','164,283 184,279 170,325 154,352 138,322','212,318 236,300 246,345 252,362 182,375 198,335','292,330 308,298 336,318 348,356 344,362 262,362','366,292 384,300 398,322 362,350 358,330','150,30 172,60 210,95 240,112 200,118 150,85','300,60 380,60 400,90 352,122 325,134 316,122 340,113 380,92 385,78 345,76','262,95 280,108 262,106')],3:[pts('0,380 512,398 512,430 0,430')]}
k=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
S=2;out={}
for m in re.finditer(r'carve\((\d+),(\d+),(\d+),(\d+),(\d+),\[([\d,]+)\]\)',s):
    n,x,y,w,h=map(int,m.groups()[:5]);P=np.array(list(map(int,m.group(6).split(',')))).reshape(-1,2)*K
    X,Y0,w2,h2=round(x*K),round(y*K),round(w*K),round(h*K);im=cv2.resize(A[Y0:Y0+h2,X:X+w2],None,fx=S,fy=S,interpolation=cv2.INTER_CUBIC);hh,ww=im.shape[:2]
    if n in TR:P=TR[n]
    fill=lambda p:(lambda z:(cv2.fillPoly(z,[np.round(p*S).astype(int)],255),z)[1])(np.zeros((hh,ww),np.uint8))
    poly=fill(P)
    for p in FG.get(n,[]):poly|=fill(p)
    r=5 if n in TR else 16 if n==3 else 12
    big=cv2.dilate(poly,k(r));small=cv2.erode(poly,k(r))
    M=np.full((hh,ww),cv2.GC_BGD,np.uint8);M[big>0]=cv2.GC_PR_BGD;M[poly>0]=cv2.GC_PR_FGD;M[small>0]=cv2.GC_FGD
    for p in FG.get(n,[]):M[cv2.erode(fill(p),k(3))>0]=cv2.GC_FGD
    for p in BG.get(n,[]):M[fill(p)>0]=cv2.GC_BGD
    b,f=np.zeros((1,65)),np.zeros((1,65));cv2.grabCut(im,M,None,b,f,6,cv2.GC_INIT_WITH_MASK)
    a=np.where((M==1)|(M==3),255,0).astype(np.uint8);a=cv2.morphologyEx(cv2.morphologyEx(a,cv2.MORPH_CLOSE,k(2)),cv2.MORPH_OPEN,k(2))
    c,l,st,_=cv2.connectedComponentsWithStats(a);a=np.where(l==1+np.argmax(st[1:,4]),255,0).astype(np.uint8)
    im=im.copy()
    if n==12: # the painting stops at its frame: round the wing tips off and ink the new edge
        t=np.zeros_like(a)
        for sgn in (0,1):
            L=[(150,-20),(60,20),(26,44),(12,70),(6,104),(6,140),(12,176),(24,204),(12,330),(10,350),(20,372),(60,420),(150,440)]
            q=np.array([((511-px) if sgn else px,py-(4 if sgn else 0)) for px,py in L],float)
            # smooth the hand-drawn edge
            z=[]
            for i in range(1,len(q)-2):
                for u in np.linspace(0,1,14,endpoint=False):z.append(.5*((2*q[i])+(-q[i-1]+q[i+1])*u+(2*q[i-1]-5*q[i]+4*q[i+1]-q[i+2])*u*u+(-q[i-1]+3*q[i]-3*q[i+1]+q[i+2])*u**3))
            z=np.array(z);edge=np.round(z*S).astype(int);half=np.vstack([edge,[[ww//2,edge[-1][1]],[ww//2,edge[0][1]]]]);cv2.fillPoly(t,[half],255)
            cv2.polylines(im,[edge],False,(28,18,34),9,cv2.LINE_AA)
        a&=t
    soft=cv2.GaussianBlur(a,(0,0),1.1).astype(np.float32);soft=np.clip((soft-96)*1.9,0,255).astype(np.uint8)
    # colour under the soft edge comes from inside, so no old background shows
    core=cv2.erode(a,k(3));inv=cv2.inpaint(im,((cv2.dilate(a,k(5))>0)&(core==0)).astype(np.uint8)*255,3,cv2.INPAINT_TELEA) if 0 else im
    edge=((a>0)&(cv2.erode(a,k(2))==0));im2=inv.astype(np.float32);im2[edge]*=.55;im2=cv2.GaussianBlur(im2,(0,0),.6);im=np.where(cv2.dilate(edge.astype(np.uint8),k(1))[...,None]>0,im2,inv).astype(np.uint8)
    out[n]=np.dstack([im,soft])
W=max(o.shape[1] for o in out.values());lay={};rows=[];yy=0
for n,o in out.items():
    o=cv2.resize(o,None,fx=.75,fy=.75,interpolation=cv2.INTER_AREA);lay[n]=[0,yy,o.shape[1],o.shape[0]];rows.append(cv2.copyMakeBorder(o,0,0,0,800-o.shape[1],cv2.BORDER_CONSTANT,value=(0,0,0,0)));yy+=o.shape[0]
sheet=np.vstack(rows);cv2.imwrite('boss.png',sheet);print(json.dumps(lay),sheet.shape)
bg=np.full(sheet.shape[:2]+(3,),(190,120,220),np.uint8);al=sheet[...,3:]/255.;v=(sheet[...,:3]*al+bg*(1-al)).astype(np.uint8)
g=[v[y:y+h,:770] for _,y,_,h in lay.values()];H=max(i.shape[0] for i in g);g=[cv2.copyMakeBorder(i,0,H-i.shape[0],0,0,0) for i in g]
cv2.imwrite('/tmp/cut.jpg',np.vstack([np.hstack(g[:2]),np.hstack(g[2:])]),[1,92])
