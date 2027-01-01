const {createCanvas,loadImage,GlobalFonts,Path2D,DOMMatrix}=require('@napi-rs/canvas'),fs=require('fs'),path=require('path')
global.Path2D=Path2D;global.DOMMatrix=DOMMatrix;global.window=global;global.document={createElement:()=>createCanvas(8,8)}
const film=process.argv[2],base=path.dirname(path.resolve(film))+'/';eval(fs.readFileSync(film,'utf8'));
(async()=>{const M=await makeTankFilm({base,noFonts:1,loadImage:s=>loadImage(s),createCanvas:(w,h)=>createCanvas(w,h)})
 const j=M.getScript();j.levels[0].title='Test cart';j.levels[0].lines[0].say='Hello there';M.setScript(JSON.parse(JSON.stringify(j)));const k=M.getScript();console.log('set',k.levels[0].title,k.levels[0].lines[0].say)
 for(const bad of [{},{levels:[{level:'1',lines:[{at:1,who:'xx',say:'a'}]}]},{levels:[{level:'1',title:'x'.repeat(40)}]}])try{M.setScript(bad);console.log('NO ERROR?')}catch(e){console.log('refused:',e.message)}
 M.resetScript();console.log('reset',M.getScript().levels[0].title)
 const cv=createCanvas(320,180),x=cv.getContext('2d');let bad=0;for(let t=0;t<M.dur;t+=0.37){M.draw(x,t);const d=x.getImageData(0,0,320,180).data;let s=0;for(let i=0;i<d.length;i+=997)s+=d[i];if(!isFinite(s)||s===0)bad++}console.log('sweep frames bad',bad)
 // seek: same picture whether we came from before or jumped straight there
 const a=createCanvas(320,180),b=createCanvas(320,180);M.draw(a.getContext('2d'),20);M.draw(x,3);M.draw(b.getContext('2d'),20);console.log('seek same',Buffer.compare(a.toBuffer('image/png'),b.toBuffer('image/png'))===0)
})()
