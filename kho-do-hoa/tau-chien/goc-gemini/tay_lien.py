# One whole arm of the king from the three painted pieces: upper arm (shoulder on top) + forearm with hand, straight down, centred, one skin.
import sys,numpy as np,cv2
from PIL import Image
P=sys.argv[1];OUT=sys.argv[2]
load=lambda n:np.array(Image.open(f'{P}/{n}.webp').convert('RGBA')).astype(np.float32)
W=640;OFF=570;FA,FB=690,800   # forearm starts at row OFF; the upper arm fades out over rows FA..FB
def solid(a):# left/right edge of the arm itself in every row, without weed and barnacles
    m=(a[...,3]>128).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(61,61)));L=[];R=[]
    for r in m:
        x=np.where(r)[0];L.append(x[0] if len(x) else np.nan);R.append(x[-1] if len(x) else np.nan)
    L,R=np.array(L,float),np.array(R,float);i=np.arange(len(L));ok=~np.isnan(L);return np.interp(i,i[ok],L[ok]),np.interp(i,i[ok],R[ok])
sm=lambda v,k:cv2.GaussianBlur(np.pad(v,200,'edge').reshape(-1,1).astype(np.float32),(1,0+2*(k*2)+1),k)[200:-200,0]
def lay(a,cx,sx,y0,H):# rows of a, centre cx[y], width factor sx[y], put at row y0 of the arm
    h=a.shape[0];pre=a.copy();pre[...,:3]*=pre[...,3:]/255
    Y,X=np.mgrid[0:H,0:W].astype(np.float32);s=Y-y0;i=np.clip(s,0,h-1).astype(int);mx=(X-W/2)/sx[i]+cx[i]
    o=cv2.remap(pre,mx.astype(np.float32),s,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT);o[(s<0)|(s>h-1)]=0;return o
up=load('kg_up');L,R=solid(up);ucx=sm((L+R)/2,40);uw=sm(R-L,14)
def make(n,mir):
    f=load(n)
    if mir:f=f[:,::-1].copy()
    L,R=solid(f);h=f.shape[0];cx=(L+R)/2;yw=780
    base=sm(cx,45);k=np.clip((np.arange(h)-560)/160,0,1);k=k*k*(3-2*k);base=base*(1-k)+base[620]*k     # the hand is left as painted
    w=sm(R-L,14);H=OFF+h;y=np.arange(H)
    # same width on both sides of the seam
    U=np.interp(y,np.arange(len(uw)),uw);V=np.interp(y-OFF,np.arange(h),w);t=np.clip((y-(FA-60))/(FB-FA+160),0,1);t=t*t*(3-2*t);T=U*(1-t)+V*t
    su=np.where(y<len(uw),T/U,1);sf=np.where((y-OFF>=0)&(y<FB+260),T/V,1);q=np.clip((y-FB-60)/200,0,1);sf=sf*(1-q)+q
    A=lay(up,ucx,su[:len(uw)].astype(np.float32),0,H);B=lay(f,base,sf[OFF:].astype(np.float32),OFF,H)
    fade=np.clip((FB-y)/(FB-FA),0,1);fade=(fade*fade*(3-2*fade))[:,None,None].astype(np.float32)
    B[y<OFF+30]=0;A*=fade
    # nothing of the forearm may stick out beside the upper arm where that one is still whole
    lim=np.where(y<FA,U*su/2-6,1e4)[:,None];X=np.abs(np.arange(W)-W/2)[None];B*= (np.clip((lim-X)/4,0,1)[...,None]).astype(np.float32)
    o=A+B*(1-A[...,3:]/255);al=np.maximum(o[...,3:],1e-3);o[...,:3]=np.where(o[...,3:]>0,o[...,:3]*255/al,0);return np.clip(o,0,255).astype(np.uint8)
for n,m,name in(('kg_open',1,'kg_arm_o'),('kg_fist',0,'kg_arm_f')):
    o=make(n,m);Image.fromarray(o).save(f'{OUT}/{name}.webp',quality=92,alpha_quality=95,method=6);print(name,o.shape)
