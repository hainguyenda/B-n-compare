import cv2,numpy as np,sys
v=cv2.VideoCapture(sys.argv[1]);p=None;D=[];i=0
while 1:
    ok,f=v.read()
    if not ok:break
    g=cv2.resize(cv2.cvtColor(f,6),(320,180)).astype(int)
    if p is not None:D.append((abs(g-p).mean(),i/60))
    p=g;i+=1
a=np.array([d for d,_ in D]);m=[max(np.median(a[max(0,k-4):k+5]),.5) for k in range(len(a))]
print('frames',i,'jumps',[(round(d/m[k],1),round(t,2)) for k,(d,t) in enumerate(D) if d/m[k]>2.4])
