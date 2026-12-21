s=open('/home/claude/film/film.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a);s=s.replace(a,b)
r("window.makeFilm=async()=>{","window.makeFilm=async(O={})=>{const BASE=O.base??'',KS=O.scale??1;")
r("`url(${f}.woff2)`","`url(${BASE}${f}.woff2)`");r("fetch('p/meta.json')","fetch(BASE+'p/meta.json')");r("load('p/'+n+'.png')","load(BASE+'p/'+n+'.png')");r("load('p/bg_'+n+'.png')","load(BASE+'p/bg_'+n+'.webp')");r("load('fl/'+k+'.svg')","load(BASE+'fl/'+k+'.svg')")
r("cv.width=1920;cv.height=1080;const c=cv.getContext('2d',{alpha:false});","cv.width=round(1920*KS);cv.height=round(1080*KS);const c=cv.getContext('2d',{alpha:false});const ST=(a,b,d,e,f,g)=>c.setTransform(a*KS,b*KS,d*KS,e*KS,f*KS,g*KS);")
s=s.replace("c.setTransform(","ST(").replace("const ST=(a,b,d,e,f,g)=>ST(","const ST=(a,b,d,e,f,g)=>c.setTransform(")
open('/home/claude/kho/src/bunker/film.js','w').write(s)
