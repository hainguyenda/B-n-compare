// ===================== The player: road-sign HUD, level cards, bubbles, one picture at a time =====================
let START=[0],DUR=0,clean=0,S=null
LV.forEach((lv,i)=>{lv.i=i;START[i+1]=START[i]+lv.dur});DUR=START.at(-1)
const JOINED=i=>{let n=0;for(let j=0;j<i;j++)n+=(LV[j].news||[]).length;return n}
const COUNT=[1,15,25] // countries on board in each demo scene (L1, L8, MAX)
function greenSign(x,y,w,h,col=['#1f8a4e','#0f5a32']){box(x+4,y+8,w,h,'#0008',null,0,14);box(x,y,w,h,vert(y,h,...col),'#f4f8f0',5,14);box(x,y,w,h,null,K,2.5,14);box(x+8,y+8,w-16,h-16,null,'#f4f8f0',2.2,9);for(const u of [x+18,x+w-18])dot(u,y+h/2,4,'#c8d0c8',K,1.4)}
function diamond(x,y,s,txt){push(x,y,PI/4);box(-s/2,-s/2,s,s,'#ffd43a',K,4,8);box(-s/2+6,-s/2+6,s-12,s-12,null,K,2.4,5);pop();label(txt,x,y+3,txt.length>2?28:44,K,null,0,'center',F1)}
function hud(lv,o){if(o<=0)return
 if(!clean){push(0,-170*(1-o));greenSign(24,24,500,108);diamond(92,78,70,lv.num);label(lv.title,160,62,lv.title.length>15?28:36,'#fff',K,6,'left',F1);label(COUNT[lv.i]+' / 25 COUNTRIES',161,102,24,'#ffe07a',K,5,'left',F1);pop()
  push(0,-170*(1-o));greenSign(1500,24,396,108,['#2a3a4a','#162230']);label('ZOMBIES DOWN',1530,60,24,'#d8e0e8',K,4,'left',F1);label(String(zDown(lv.Z,T)),1866,92,52,'#ffd43a',K,8,'right',F1);pop()}
 if(lv.boss){const b=lv.boss,h=kv(b.hp),a=E(b.hp[0][0]-.1,b.hp[0][0]+.4)*(1-E(b.hp.at(-1)[0]-.2,b.hp.at(-1)[0]));if(a>0){push(0,-130*(1-a));greenSign(620,26,680,76,['#b02a2a','#6a1414']);label(b.name,960,52,28,'#fff',K,6,'center',F1);box(650,74,620,14,'#1a0a0e',K,3,7);if(h>.005)box(652,76,616*h,10,vert(76,10,'#ffd0a0','#ff8a3a','#c0401a'),null,0,5);pop()}}}
function levelCard(lv){const t=T;if(t>2.1)return;const q=E(.05,.4,t),f=1-E(1.75,2.1,t);if(f<=0)return
 push(960,-520+700*q);alpha(f);for(const s of [-1,1]){box(s*300-9,-40,18,900,'#8a929a',K,4)}greenSign(-440,-10,880,300);box(300,-64,150,60,'#ffd43a',K,4,8);label('EXIT',375,-34,34,K,null,0,'center',F1)
 label('LEVEL '+lv.num,0,92,130,'#fff',K,16,'center',F1);label(lv.title,0,214,60,'#ffe07a',K,10,'center',F1);pop()
 const N=lv.news||[];N.forEach((n,i)=>{const s=sat((t-.8-i*.16)/.24);if(s<=0)return;push(960+(i-(N.length-1)/2)*220,860-60*(1-s),0,s*(1+.3*sin(s*PI)));alpha(f);ball(n,0,18,54,1,{mood:3,ns:1});label(NAME[n],0,52,30,'#fff',K,8,'center',F1);pop()})}
function warns(lv){for(const [t0,text,good] of lv.warn||[]){const t=T-t0;if(t<0||t>1.9)continue;const q=sat(t/.14),f=1-E(1.6,1.9,t)
 push(960,lv.boss?250:220,good?0:.01*sin(T*40)*(1-sat(t*2)),1+.7*(1-q)**2);alpha(q*f);c.font='66px '+F1;const w=c.measureText(text).width+110
 if(good){box(-w/2,-50,w,100,vert(-50,100,'#3ac87a','#168a4a'),K,6,18)}else{box(-w/2,-50,w,100,'#ffd43a',K,6,6);c.save();c.beginPath();c.rect(-w/2,-50,w,100);c.clip();for(let x=-w/2-100;x<w/2;x+=44)poly([x,-50,x+22,-50,x-8,50,x-30,50],'#1c1115');c.restore();box(-w/2+16,-34,w-32,68,'#d8342c',K,4,6)}
 label(text,0,3,62,'#fff',K,12,'center',F1);pop()}}
function talk(lv){for(const [t0,n,text,len] of lv.lines||[]){const t=T-t0,D=len??2.2;if(t<0||t>D)continue;const sp=lv.spots?.[n];if(!sp)continue;const p=sp(T);if(!p)continue
 const [X,Y]=W2S(p[0],p[1]),q=sat(t/.13),f=1-E(D-.2,D,t);c.font='38px '+F1;const w=c.measureText(text).width+54,bx=clamp(X,w/2+20,1900-w/2),by=clamp(Y-60,200,1010)
 push(bx,by+34,0,q*(1+.12*sin(q*PI)));alpha(f);c.beginPath();c.roundRect(-w/2,-70,w,68,24);const a=clamp(X-bx,-w/2+34,w/2-34);paint('#fff',K,5);poly([a-13,-5,a+13,-5,a+2,17],'#fff',K,5);box(a-14,-12,28,9,'#fff');label(text,0,-35,38,'#2a1430',null,0,'center',F1);pop()}}
function shaking(lv){let a=0;for(const [t,s] of lv.shake||[]){const q=T-t;if(q>=0&&q<1.2)a+=s*exp(-4.5*q)}return min(a,24)}
let ctxMain=null
function paint1(i,t){const lv=LV[i],P=PAL[lv.pal];T=t;F=round(t*60);c=ctxMain
 const cm=lv.cam(t);cam={x:cm[0]+4*sin(t*.5)/cm[2],y:cm[1]+3*sin(t*.63+1)/cm[2],z:cm[2]};const q=shaking(lv)
 sky(P);farCity(P)
 push(960+sin(F*3.9)*q,540+cos(F*4.7)*q,0,cam.z);c.translate(-cam.x,-cam.y)
 lv.back?.(t);road(P,lv.ground)
 const Z=lv.Z||[],lying=Z.filter(z=>{const s=zState(z,t);return s&&s.st==='lie'});lying.forEach(z=>drawZombie(z,t))
 lv.main?.(t);Z.filter(z=>!lying.includes(z)).forEach(z=>drawZombie(z,t))
 pop()
 // grade: warm or cold light over the whole picture, a soft dark edge
 box(0,0,1920,1080,vert(0,1080,P.haze+'10',P.haze+'00',P.sky[0]+'30'))
 {const g=c.createRadialGradient(960,540,500,960,540,1150);g.addColorStop(0,'#00000000');g.addColorStop(1,'#0a061866');c.fillStyle=g;c.fillRect(0,0,1920,1080)}
 lv.flashes?.forEach(k=>{const u=t-k;if(u>=0&&u<.45){push();alpha((1-u/.45)*.8);box(0,0,1920,1080,'#fff8e0');pop()}})
 hud(lv,E(1.8,2.2,t));warns(lv);talk(lv);levelCard(lv)
 // between scenes: a road sign whips past
 if(t>lv.dur-.35&&i<LV.length-1){const u=sat((t-lv.dur+.35)/.35);box(-1920+3840*u-900,0,900,1080,'#1f8a4e',K,10)}
 if(t<.3&&i>0){const u=sat(t/.3);box(-900+2820*u,0,900,1080,'#1f8a4e',K,10)}}
const base0=LV.map(lv=>({title:lv.title,lines:(lv.lines||[]).map(q=>q.slice()),warn:(lv.warn||[]).map(q=>q.slice())}))
return{
 dur:DUR,levels:LV.map((lv,i)=>({t:START[i],dur:lv.dur,num:lv.num,title:lv.title,boss:!!lv.boss,news:lv.news||[]})),
 draw(ctx,t,o){clean=o?.clean?1:0;ctxMain=ctx;ctx.setTransform(ctx.canvas.width/1920,0,0,ctx.canvas.height/1080,0,0);c=ctx;init();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';t=clamp(t,0,DUR-1/120);let i=0;while(i<LV.length-1&&t>=START[i+1])i++;ctx.save();paint1(i,t-START[i]);ctx.restore()},
 getScript:()=>({version:1,film:'zombie-tank-demo',levels:LV.map(lv=>({level:lv.num,title:lv.title,countries:(lv.news||[]).map(n=>NAME[n]),lines:(lv.lines||[]).map(([t,n,s])=>({at:t,who:n,say:s})),signs:(lv.warn||[]).map(([t,s,g])=>({at:t,text:s,good:!!g}))}))}),
 setScript(j){if(!j||!Array.isArray(j.levels)||!j.levels.length)throw Error('JSON cần có danh sách "levels".');if(j.levels.length>LV.length)throw Error(`JSON có quá nhiều level, tối đa ${LV.length}.`)
  j.levels.forEach((q,i)=>{const lv=LV[i];if(!q||typeof q!=='object')throw Error(`Mục thứ ${i+1} trong "levels" không đúng dạng.`);for(const k of['lines','signs'])if(q[k]!==undefined&&!Array.isArray(q[k]))throw Error(`Level ${q.level}: "${k}" phải là danh sách.`)
   for(const r of q.signs||[]){if(!(r&&r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(typeof r.text!=='string'||r.text.length>34)throw Error(`Level ${q.level}: bảng chữ tối đa 34 ký tự.`)}
   if(q.title!==undefined&&(typeof q.title!=='string'||q.title.length>26))throw Error(`Level ${q.level}: "title" tối đa 26 ký tự.`)
   for(const r of q.lines||[]){if(!(r.at>=0&&r.at<lv.dur))throw Error(`Level ${q.level}: "at" phải từ 0 đến ${lv.dur}.`);if(!NAME[r.who])throw Error(`Level ${q.level}: không có nước "${r.who}".`);if(String(r.say).length>44)throw Error(`Level ${q.level}: câu "${r.say}" dài quá 44 ký tự.`)}})
  j.levels.forEach((q,i)=>{const lv=LV[i];if(q.title!==undefined)lv.title=q.title.toUpperCase();if(q.lines)lv.lines=q.lines.map(r=>[+r.at,r.who,String(r.say)]);if(q.signs)lv.warn=q.signs.map(r=>[+r.at,String(r.text).toUpperCase(),r.good?1:0])})},
 resetScript(){base0.forEach((b,i)=>{LV[i].title=b.title;LV[i].lines=b.lines.map(q=>q.slice());LV[i].warn=b.warn.map(q=>q.slice())})},
 events(){return LV.map((lv,i)=>({start:START[i],dur:lv.dur,num:lv.num,boss:!!lv.boss,sfx:lv.sfx||[],kills:(lv.Z||[]).filter(z=>z.fall).map(z=>[z.fall.t,z.fall.by]),warn:(lv.warn||[]).map(q=>[q[0],q[2]||0]),shake:lv.shake||[],news:(lv.news||[]).length}))},
 causes(){return LV.map(lv=>(lv.Z||[]).map(z=>({id:z.id,t:z.fall?.t,by:z.fall?.by})))},
 test(ctx,fn){c=ctx;ctxMain=ctx;init();return eval(fn)},setT(t){T=t;F=Math.round(t*60)}}
