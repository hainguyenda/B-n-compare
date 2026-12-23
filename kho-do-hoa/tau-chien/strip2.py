# Consecutive moments with the film's own camera: python3 strip2.py level u0 step count out
import sys
from run import *
n,u0,st,k=int(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4])
with sync_playwright() as p:
    b,pg=page(p,.6);shots(pg,[[n,u0+i*st] for i in range(k)],sys.argv[5],4,480,.85);b.close()
