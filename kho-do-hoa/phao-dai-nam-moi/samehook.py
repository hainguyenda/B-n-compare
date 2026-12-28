# the opening (0-15.1 s) and the ending must be the pictures of commit 645faf5
from serve import *
u=server()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_default_timeout(0);pg.goto(u+'fl/');pg.set_content(f'<base href="{u}">')
    pg.add_script_tag(url=u+'film_645.js');pg.evaluate("()=>{window.old=window.makeNewYearFilm;return 1}");pg.add_script_tag(url=u+'film.js')
    print(pg.evaluate("""async()=>{const A=await old({base:''}),B=await makeNewYearFilm({base:''}),mk=()=>{const v=document.createElement('canvas');v.width=1280;v.height=720;return v.getContext('2d',{alpha:false,willReadFrequently:true})},a=mk(),b=mk(),g=x=>x.getImageData(0,0,1280,720).data,R={dur:[A.dur,B.dur],hook:0,hookDiff:[],end:0,endDiff:[]};
     const cmp=(t,D)=>{A.draw(a,t);B.draw(b,t);const p=g(a),q=g(b);let c=0;for(let i=0;i<p.length;i++)if(Math.abs(p[i]-q[i])>6)c++;if(c>60)D.push([+t.toFixed(2),c])};
     for(let f=0;f<906;f++){cmp(f/60,R.hookDiff);R.hook++}const e=A.levels.at(-1);for(let k=0;k<=140;k++){cmp(e.t+k*.2,R.endDiff);R.end++}return R}"""));b.close()
