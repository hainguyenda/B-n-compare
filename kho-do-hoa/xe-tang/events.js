const {createCanvas,loadImage,GlobalFonts,Path2D,DOMMatrix}=require('@napi-rs/canvas'),fs=require('fs'),path=require('path')
global.Path2D=Path2D;global.DOMMatrix=DOMMatrix;global.window=global;global.document={createElement:()=>createCanvas(8,8)}
const film=process.argv[2],base=path.dirname(path.resolve(film))+'/';eval(fs.readFileSync(film,'utf8'));
(async()=>{const M=await makeTankFilm({base,noFonts:1,loadImage:s=>loadImage(s),createCanvas:(w,h)=>createCanvas(w,h)})
 if(process.argv[3]==='causes'){console.log(JSON.stringify(M.causes()));return}
 console.log(JSON.stringify({dur:M.dur,lv:M.events()}))})()
