from mrun import *
with sync_playwright() as p:
    b,pg=page(p)
    print(pg.evaluate("""()=>{const X=CV.getContext('2d');let d=0,bad=[],n=0;const P2=CanvasRenderingContext2D.prototype,s=P2.save,r=P2.restore;P2.save=function(){if(this===X)d++;return s.call(this)};P2.restore=function(){if(this===X)d--;return r.call(this)};
     for(let t=0;t<735.9;t+=.37){d=0;try{P(t);n++}catch(e){bad.push([t.toFixed(2),String(e.stack).slice(0,300)]);if(bad.length>5)break}if(d)bad.push([t.toFixed(2),'save/restore '+d]);if(X.globalAlpha!==1||X.globalCompositeOperation!=='source-over')bad.push([t.toFixed(2),'state '+X.globalAlpha+X.globalCompositeOperation]);if(bad.length>12)break}return JSON.stringify([n,bad],null,1)}"""));b.close()
