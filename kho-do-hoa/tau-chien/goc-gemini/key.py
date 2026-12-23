# Colour-key matting for flat magenta / green sheets, with the edge colour cleaned up.
import cv2,numpy as np
def key(path,mode):
    a=cv2.imread(path).astype(np.float32);b,g,r=a[...,0],a[...,1],a[...,2]
    # how much of the background colour is in every pixel
    if mode=='m': t=np.minimum(r,b)-g
    else: t=g-np.maximum(r,b)
    k=np.clip((t-28)/(255-28-14),0,1)            # 0 = object, 1 = background
    al=1-k;al=np.clip((al-.06)/.88,0,1)
    bg=np.array([255,0,255] if mode=='m' else [0,255,0],np.float32)
    rgb=(a-bg*(1-al[...,None]))/np.maximum(al[...,None],.05);rgb=np.clip(rgb,0,255)
    # despill what is left on the outline
    B,G,R=rgb[...,0],rgb[...,1],rgb[...,2]
    if mode=='m':
        s=np.clip(np.minimum(R,B)-G,0,255);e=cv2.dilate((al<.97).astype(np.uint8),np.ones((7,7)))>0;s=s*e;R-=s;B-=s
    else:
        s=np.clip(G-np.maximum(R,B),0,255);e=cv2.dilate((al<.97).astype(np.uint8),np.ones((7,7)))>0;s=s*e;G-=s
    return np.dstack([np.clip(np.dstack([B,G,R]),0,255),al*255]).astype(np.uint8)
def parts(im,min_area=3000,grow=0):
    m=(im[...,3]>60).astype(np.uint8)
    if grow:m=cv2.dilate(m,np.ones((grow,grow)))
    n,l,st,ce=cv2.connectedComponentsWithStats(m);o=[(st[i,4],i,st[i,:4]) for i in range(1,n) if st[i,4]>min_area];return l,sorted(o,reverse=True)
if __name__=='__main__':
    for p,m in(('king_body','g'),('king_head','g'),('king_arm','g'),('king_tent','g'),('snake_body','m'),('snake_head','m'),('weap1','m'),('weap2','m')):
        im=key(p+'.png',m);cv2.imwrite(p+'_k.png',im);l,o=parts(im);print(p,im.shape,[(int(a),[int(v) for v in b]) for a,i,b in o][:12])
