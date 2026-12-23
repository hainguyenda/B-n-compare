import sys
from run import *
with sync_playwright() as p:
    b,pg=page(p,1);print(pg.evaluate("""()=>{const r=[];for(const n of[1,4,8,10]){const L=A.LV[n-1];A.frame(L,30);A.cv.getContext('2d').getImageData(0,0,1,1);const t=performance.now();for(let i=0;i<12;i++){A.frame(L,L.sec-12+i/3);A.cv.getContext('2d').getImageData(0,0,1,1)}r.push([n,Math.round((performance.now()-t)/12)])}return JSON.stringify(r)}"""));b.close()
