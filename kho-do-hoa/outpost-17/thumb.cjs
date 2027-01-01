// node thumb.cjs OUTDIR : bìa dự phòng, ảnh tham khảo 4 khung (ngang) và ảnh tham khảo Short, vẽ từ chính phim Outpost 17.
// Chạy trên bản sao tạm của src/lantern-delta (tắt bảng, vẽ bóng nét hơn), không đụng mã phim.
const {chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),http=require('http')
const src=path.resolve(__dirname,'../../src'),out=path.resolve(process.argv[2]||'.'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'op17-'))
fs.cpSync(path.join(src,'lantern-delta'),path.join(tmp,'f'),{recursive:true});fs.copyFileSync(path.join(src,'newyear/f/lilita.woff2'),path.join(tmp,'f/lilita.woff2'))
const sub=(f,a,b)=>{const p=path.join(tmp,'f',f),s=fs.readFileSync(p,'utf8');if(!s.includes(a))throw Error(f+': '+a);fs.writeFileSync(p,s.replace(a,b))}
sub('engine.mjs','function hud(t,s,u,q,score){','function hud(t,s,u,q,score){\n if(globalThis.CLEAN)return')
sub('engine.mjs',' function voices(i,u){',' function voices(i,u){if(globalThis.CLEAN)return;')
sub('engine.mjs',' function lens(i,u){',' function lens(i,u){\n  if(globalThis.CAM){const d=sims[i].d,[gx,gy,r]=sectors[d.lanes[0]],{t,q}=stage(d,u);return {...aim(gx,gy,r,globalThis.CAM,t),q}}')
sub('actors.mjs','ball(k,b%2,b>=2?-1:1),2.5)','ball(k,b%2,b>=2?-1:1),globalThis.FINE||2.5)')
const mime={'.mjs':'text/javascript','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.ttf':'font/ttf','.woff2':'font/woff2','.html':'text/html','.txt':'text/plain'}
const srv=http.createServer((q,r)=>{const p=path.join(tmp,'f',path.normalize(q.url.split('?')[0]));fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':mime[path.extname(p)]||'application/octet-stream'});r.end(d)})}).listen(0,async()=>{
 const b=await chromium.launch(),g=await b.newPage();g.on('pageerror',e=>console.log('ERR',e.message))
 await g.goto(`http://localhost:${srv.address().port}/OFL.txt`)
 const r=await g.evaluate(async()=>{
  globalThis.CLEAN=true;globalThis.FINE=10
  const L=await import('/levels.mjs'),E=await import('/engine.mjs'),A=await import('/art.mjs'),B=await import('/boss.mjs'),T=await import('/train.mjs')
  for(const [n,u,w] of [['Barlow Condensed','/BarlowCondensed_700Bold.ttf','700'],['Lilita','/lilita.woff2','400']]){const f=new FontFace(n,`url(${u})`,{weight:w});await f.load();document.fonts.add(f)}
  const im=async s=>{const i=new Image();i.src=s;await i.decode();return i},make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
  const art=await E.readyArt(make,await im('/flags.png'),await im('/terrain.webp')),cv=make(1920,1080),x=cv.getContext('2d',{alpha:false}),film=E.director(x,art,L.defaultStory)
  const shot=(t,cam)=>{globalThis.CAM=cam||null;film.draw(Math.round(t*60));const k=make(1920,1080);k.getContext('2d').drawImage(cv,0,0);return k}
  const at=(id,t)=>L.levels[id-1].start+L.screen(film.sims[id-1].d,t)
  const big=(c,k,X,Y,s,face=0,a=0)=>{A.setContext(c);c.save();c.translate(X,Y);A.oval(0,21*s,20*s,5*s,'#1b152588',null);c.rotate(a);c.scale(face>1?-s:s,s);c.drawImage(...art.bodies[k][face]);c.restore()}
  const word=(c,s,X,Y,z,col,al)=>{c.font=z+'px Lilita';c.textAlign=al;c.textBaseline='alphabetic';c.lineJoin='round';c.strokeStyle='#0d0b22';c.lineWidth=z*.33;c.strokeText(s,X,Y+z*.03);c.fillStyle=col;c.fillText(s,X,Y)}
  const lift=(k,f)=>{const o=make(k.width,k.height),c=o.getContext('2d');c.filter=f;c.drawImage(k,0,0);return o}
  // ---------- bìa ----------
  const o=make(1920,1080),c=o.getContext('2d');c.imageSmoothingQuality='high'
  const s15=film.sims[14],tb=72,R=lift(shot(at(15,69.3),[170,20,1.02]),'brightness(1.22) saturate(1.3) contrast(1.04)')
  c.drawImage(R,0,0)
  A.setContext(c)
  A.glow(930,520,760,'#c255ff',.55)
  c.save();c.translate(905,500);c.scale(2.5,2.5)
  B.monster({...s15,boss:{...s15.boss,local:()=>[0,0]}},tb,{hits:Math.floor(s15.boss.marks.length*.3)});c.restore()
  for(const [X,Y,r] of [[700,980,70],[1210,160,60]])A.glow(X,Y,r*3,'#ffae3a',.5)
  // Cả đội đứng chắn phía trước.
  const team=[[7,1745,560,3.6],[3,1610,735,3.9],[6,1420,870,5.2],[1,1160,905,5.4],[0,880,905,6]]
  for(const [k,X,Y,s] of team)big(c,k,X,Y,s,2,.03*Math.sin(k))
  A.setContext(c);T.whistle(640,985,2.9,-.2,1)
  // Trái: một bóng, một cổng gỗ, một đàn zombie.
  const l=lift(shot(at(1,18.95),[243,-20,3.1]),'brightness(1.2) saturate(1.25)')
  c.save();c.beginPath();c.moveTo(0,0);c.lineTo(610,0);c.lineTo(440,1080);c.lineTo(0,1080);c.closePath();c.clip()
  c.drawImage(l,0,0);c.restore()
  c.beginPath();c.moveTo(612,-20);c.lineTo(438,1100);c.strokeStyle='#0d0b22';c.lineWidth=40;c.stroke();c.strokeStyle='#fff';c.lineWidth=24;c.stroke()
  word(c,'LEVEL 1',40,150,140,'#ffffff','left');word(c,'LEVEL MAX',1880,168,176,'#ffd52b','right')
  // ---------- ảnh tham khảo ----------
  const grid=(list,w,h,cols)=>{const q=make(w*cols+12*(cols-1),(h+12)*Math.ceil(list.length/cols)-12),z=q.getContext('2d');z.fillStyle='#fff';z.fillRect(0,0,q.width,q.height);z.imageSmoothingQuality='high'
   list.forEach((k,i)=>{const a=w/h,sw=Math.min(k.width,k.height*a),sh=sw/a;z.drawImage(k,(k.width-sw)/2,(k.height-sh)/2,sw,sh,i%cols*(w+12),Math.floor(i/cols)*(h+12),w,h)});return q}
  const sheet=grid([lift(shot(at(1,18.7),[-60,0,1.9]),'brightness(1.12)'),lift(shot(at(15,69.3),[-250,0,1.55]),'brightness(1.12)'),lift(shot(1157.3,null),'brightness(1.1)'),lift(shot(1.2,null),'brightness(1.1)')],1080,608,2)
  const sh=make(1080,1920),hs=E.director(sh.getContext('2d',{alpha:false}),art,L.defaultStory),tall=t=>{hs.draw(Math.round(t*60));const k=make(1080,1920);k.getContext('2d').drawImage(sh,0,0);return k}
  const sheet2=grid([tall(.1),tall(2.6),tall(3.35)],700,1244,3)
  return [o,sheet,sheet2].map(k=>k.toDataURL('image/jpeg',.92))
 })
 ;['100-Outpost-17-Level-Max-DU-PHONG.jpg','100-anh-tham-khao-cho-AI.jpg','101-anh-tham-khao-cho-AI.jpg'].forEach((n,i)=>{const p=path.join(out,n);fs.writeFileSync(p,Buffer.from(r[i].split(',')[1],'base64'));console.log(p,fs.statSync(p).size)})
 await b.close();srv.close();fs.rmSync(tmp,{recursive:true})
})
