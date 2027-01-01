// node render.js film.js out.(jpg|mp4) w fps [t0:t1 | t,t,t (stills)] ; draws the film with @napi-rs/canvas (no browser here)
const {createCanvas,loadImage,GlobalFonts,Path2D,DOMMatrix}=require('@napi-rs/canvas'),fs=require('fs'),path=require('path'),{spawn}=require('child_process')
global.Path2D=Path2D;global.DOMMatrix=DOMMatrix;global.window=global;global.document={createElement:()=>createCanvas(8,8)}
const [film,out,W,FPS,...R]=process.argv.slice(2),base=path.dirname(path.resolve(film))+'/'
GlobalFonts.registerFromPath(base+'f/lilita.woff2','Lilita')
eval(fs.readFileSync(film,'utf8'));
(async()=>{const M=await makeTankFilm({base,noFonts:1,loadImage:s=>loadImage(s),createCanvas:(w,h)=>createCanvas(w,h)})
 const w=+W,h=Math.round(w*9/16),cv=createCanvas(w,h),x=cv.getContext('2d');console.error('dur',M.dur.toFixed(2),M.levels.map(l=>l.num+'@'+l.t.toFixed(1)).join(' '))
 if(out.endsWith('.mp4')){const [a,b]=R[0].split(':').map(Number),n=Math.round((b-a)*FPS);const ff=spawn('ffmpeg',['-y','-v','error','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r',FPS,'-i','-','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart',out.replace('.mp4','.silent.mp4')],{stdio:['pipe','inherit','inherit']})
  const t0=Date.now();for(let i=0;i<n;i++){M.draw(x,a+i/FPS);const ok=ff.stdin.write(Buffer.from(x.getImageData(0,0,w,h).data.buffer));if(!ok)await new Promise(r=>ff.stdin.once('drain',r));if(i%60==0)console.error(i,'/',n,((Date.now()-t0)/(i+1)).toFixed(0)+'ms')}
  ff.stdin.end();await new Promise(r=>ff.on('close',r))}
 else{const T=R[0].split(',').map(Number),cols=+(R[1]||Math.min(3,T.length)),rows=Math.ceil(T.length/cols),sheet=createCanvas(w*cols,h*rows),sx=sheet.getContext('2d')
  T.forEach((t,i)=>{M.draw(x,t);sx.drawImage(cv,(i%cols)*w,Math.floor(i/cols)*h);if(T.length>1){sx.font='20px Lilita';sx.fillStyle='#0ff';sx.fillText(t.toFixed(2),(i%cols)*w+8,Math.floor(i/cols)*h+h-10)}})
  fs.writeFileSync(out,sheet.toBuffer(out.endsWith('.png')?'image/png':'image/jpeg'))}
 console.error('ok')})().catch(e=>{console.error('ERR',e.stack);process.exit(1)})
