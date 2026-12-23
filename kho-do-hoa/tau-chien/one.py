import sys,json
from run import *
with sync_playwright() as p:
    b,pg=page(p,1)
    for i,(n,u,*cam) in enumerate(json.loads(sys.argv[1])):
        d=pg.evaluate("([n,u,cam])=>{A.frame(A.LV[n-1],u,cam?{cam}:{});return A.cv.toDataURL('image/jpeg',.9)}",[n,u,cam[0] if cam else None]);open(f'/tmp/o{i}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
    b.close()
