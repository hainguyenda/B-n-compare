from mrun import *
with sync_playwright() as p:
    b,pg=page(p)
    # last frame of every level: read the drawn counter through fillText
    r=pg.evaluate("""()=>{const out=[];const f=CanvasRenderingContext2D.prototype.fillText;let L=[];CanvasRenderingContext2D.prototype.fillText=function(t,...a){L.push(String(t));return f.call(this,t,...a)};for(let l=1;l<14;l++){L=[];P(TT[l+1]-1/60);const i=L.indexOf('ZOMBIES DOWN');out.push(+L[i+1].replace(/,/g,''))}return out}""")
    b.close()
print(r);k=[0,0]
for v in r:k.append(k[-1]+v)
open('kb.json','w').write(json.dumps(k[:14]));print(k)
