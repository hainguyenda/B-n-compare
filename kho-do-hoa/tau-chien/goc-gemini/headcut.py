import cv2,numpy as np
from key import key
F=cv2.imread('king_full.png');B=cv2.imread('king_body.png');H=cv2.imread('king_head.png')
g=lambda i:cv2.cvtColor(i,cv2.COLOR_BGR2GRAY).astype(np.float32)
# register the torso picture and the head picture on the full design
def reg(A,box,init=None):
    x,y,w,h=box;t=g(F)[y:y+h,x:x+w];M=np.eye(2,3,dtype=np.float32)
    s=.5;a=cv2.resize(t,None,fx=s,fy=s);b=cv2.resize(g(A)[y:y+h,x:x+w],None,fx=s,fy=s)
    try:cc,M=cv2.findTransformECC(a,b,M,cv2.MOTION_AFFINE,(3,300,1e-6),None,5)
    except cv2.error as e:print(e);return None
    M[:,2]/=s;M[:,2]+=np.array([x,y])-M[:,:2]@np.array([x,y],np.float32);print(cc,M.round(4).tolist());return M
Mb=reg(B,(1100,850,520,560));B2=cv2.warpAffine(B,Mb,(2720,1530),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP)
d=np.abs(F.astype(int)-B2.astype(int)).max(2).astype(np.uint8);d=cv2.GaussianBlur(d,(0,0),2)
x0,y0,x1,y1=1000,0,1720,1010
v=np.hstack([F[y0:y1,x0:x1],B2[y0:y1,x0:x1],cv2.cvtColor(d[y0:y1,x0:x1],cv2.COLOR_GRAY2BGR)*2]);cv2.imwrite('/tmp/d.jpg',cv2.resize(v,None,fx=.8,fy=.8),[1,88]);np.save('/tmp/Mb.npy',Mb)
