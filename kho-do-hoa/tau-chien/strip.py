# Same spot, consecutive moments: python3 strip.py level u0 step count cx cy z out
import sys
from run import *
n,u0,st,k,cx,cy,z=[float(x) for x in sys.argv[1:8]]
with sync_playwright() as p:
    b,pg=page(p,.6);shots(pg,[[int(n),u0+i*st,[cx,cy,z]] for i in range(int(k))],sys.argv[8],4,480,.85);b.close()
