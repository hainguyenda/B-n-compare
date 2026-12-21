from run import *
with sync_playwright() as p:
    b,pg=page(p);d=pg.evaluate("""()=>{const o=document.createElement('canvas');const n=60;o.width=384*6;o.height=216*10;const x=o.getContext('2d');let bad=[],k=0;const step=A.DUR/n;for(let t=0;t<A.DUR;t+=1.37){try{A.draw(t)}catch(e){bad.push([t,e.message])}}for(let i=0;i<n;i++){A.draw((i+.45)*step);x.drawImage(A.cv,i%6*384,Math.floor(i/6)*216,384,216)}return[o.toDataURL('image/jpeg',.88),bad,A.TOTAL]}""")
    open('scan.jpg','wb').write(base64.b64decode(d[0].split(',')[1]));print(d[1:]);b.close()
