import sys;from mrun import *
# seq.py out  t0 step n cols w  x y w h ; ...
with sync_playwright() as p:
    b,pg=page(p)
    for a in sys.argv[1:]:
        o,t0,st,n,cols,w,*cr=a.split(',');sheet(pg,[float(t0)+i*float(st) for i in range(int(n))],o,int(cols),int(w),[int(v) for v in cr] or None,.9)
    b.close()
