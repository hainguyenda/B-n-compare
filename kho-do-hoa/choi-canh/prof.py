from serve import *
u=server()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">');pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("""async()=>{const M=await makeTowerFilm({base:''}),c=document.createElement('canvas');c.width=1920;c.height=1080;const x=c.getContext('2d');const P=CanvasRenderingContext2D.prototype,out=[];
    for(const t of [100,268,272,276,280,285,328,350,440,640]){const n={};const o={};for(const k of ['fill','stroke','drawImage','fillRect','createRadialGradient','fillText','clip','save']){o[k]=P[k];P[k]=function(...a){n[k]=(n[k]||0)+1;return o[k].apply(this,a)}}
      M.draw(x,t);for(const k in o)P[k]=o[k];let s=performance.now();for(let i=0;i<3;i++){M.draw(x,t+i/60);x.getImageData(0,0,1,1)}out.push([t,Math.round((performance.now()-s)/3),JSON.stringify(n)].join(' '))}
    return out.join('\\n')}"""));b.close()
