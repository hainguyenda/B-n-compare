from run import *
T=sys.argv[1].split(',');out=sys.argv[2] if len(sys.argv)>2 else 't.jpg'
with sync_playwright() as p:
    b,pg=page(p);print(pg.evaluate("()=>[A.DUR,A.TOTAL,JSON.stringify(A.stat)]"))
    d=pg.evaluate("""T=>{const o=document.createElement('canvas');o.width=1920;o.height=540*Math.ceil(T.length/2);const x=o.getContext('2d');const t0=performance.now();T.forEach((s,i)=>{let t=+s;if(s.includes(':')){const[a,b]=s.split(':');t=A.LV[a-1].at+ +b}A.draw(t);x.drawImage(A.cv,i%2*960,Math.floor(i/2)*540,960,540)});return[o.toDataURL('image/jpeg',.86),(performance.now()-t0)/T.length]}""",T)
    open(out,'wb').write(base64.b64decode(d[0].split(',')[1]));print('ms',d[1]);b.close()
