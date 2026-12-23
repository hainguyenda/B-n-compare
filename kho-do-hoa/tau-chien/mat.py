import glob,sys,numpy as np
from PIL import Image
D='/tmp/claude-tool-results/*/*'
def G(k):
    f=glob.glob(D+k+'*.png');assert f,k
    im=Image.open(f[0]).convert('RGB');return np.asarray(im.resize((1344,756),Image.LANCZOS) if im.size!=(1344,756) else im).astype(float)
def matte(kb,kw,star=True):
    k,w=G(kb),G(kw);a=np.clip(1-(w-k).mean(2)/255,0,1);a[a<.03]=0
    rgb=np.where(a[...,None]>0,k/np.maximum(a[...,None],.01),0).clip(0,255)
    if star:
        b=(slice(604,668),slice(1192,1256));z=a[b];lum=rgb[b].mean(2)
        m=(z<.75);z[m]=0
    return Image.fromarray(np.dstack([rgb,a*255]).round().astype('uint8'))
if __name__=='__main__':
    for n,a,b in [x.split(':') for x in sys.argv[1:]]:
        im=matte(a,b);im.save(f'src/{n}.png');al=np.asarray(im)[...,3]>40;y,x=np.where(al);print(n,x.min(),y.min(),x.max(),y.max())
