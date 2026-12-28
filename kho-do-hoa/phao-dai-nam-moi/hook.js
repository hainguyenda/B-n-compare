// ===================== The opening, same pattern in every episode =====================
// about 4 s of real trouble (never a boss) > LEVEL 1 ? > LEVEL 10 ? > LEVEL 14 ? as black shapes > LEVEL MAX ? only eyes in the dark.
// A clip is [level index, start, seconds, {cam:q=>[x,y,zoom], badge:[text,x,y,delay], sil:'#rim', title, ask:[x,y], horde:1, eyes:()=>{}}]
let HCAM=null,SA=null,SB=null
function silh(lv,t){
 const m=ctxMain.canvas,k=min(1,1920/m.width),w=round(m.width*k),h=round(m.height*k),M=c.getTransform(),mn=c
 if(!SA||SA.width!==w){SA=createCanvas(w,h);SB=createCanvas(w>>2,h>>2)}
 const a=SA.getContext('2d'),b=SB.getContext('2d');a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-over';a.globalAlpha=1;a.clearRect(0,0,w,h);a.setTransform(M.a*k,M.b*k,M.c*k,M.d*k,M.e*k,M.f*k)
 a.save();c=a;DIM=1;tower(lv,t,1)
 DIM=0;c=mn;a.restore();a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='source-in';a.fillStyle='#0c0508';a.fillRect(0,0,w,h)
 b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-over';b.clearRect(0,0,w,h);b.imageSmoothingQuality='high';b.drawImage(SA,0,0,w>>2,h>>2);b.globalCompositeOperation='source-in';b.fillStyle=SILO;b.fillRect(0,0,w,h)
 c.save();c.setTransform(m.width/1920,0,0,m.width/1920,0,0);c.globalCompositeOperation='lighter';for(const [r,al] of [[30,.07],[16,.11]])for(let i=0;i<8;i++){c.globalAlpha=al;c.drawImage(SB,r*cos(i*PI/4),r*sin(i*PI/4),1920,1080)}
 c.globalCompositeOperation='source-over';c.globalAlpha=.85;for(let i=0;i<8;i++)c.drawImage(SB,4*cos(i*PI/4),4*sin(i*PI/4),1920,1080);c.globalAlpha=1;c.drawImage(SA,0,0,1920,1080);c.restore()
 if(SILOZ){drawHorde(0);drawHorde(1)}
}
const hookBadge=(s,q,x=960,y=130)=>{if(q<=0)return;const g=sat(q/.16);push(x,y,-.022+.006*sin(q*9),1+.5*(1-g)**2);alpha(g);c.font='78px '+F1;const w=c.measureText(s).width+124;box(-w/2,-58,w,116,vert(-58,116,'#ff4f8a','#a01452'),K,8,58);label(s,0,3,78,'#fff',K,14,'center',F1);pop()}
const hookTitle=(s,q,y=140)=>{if(q<=0)return;const g=sat(q/.17);push(960,y,0,1+.7*(1-g)**2);alpha(g);label(s,6,9,146,K,K,34,'center',F1);label(s,0,0,146,'#ffd24a',K,28,'center',F1);pop()}
const hookAsk=(q,x,y,col)=>{if(q<=0)return;const z=1+.45*sin(sat(q/.3)*PI)*(1-sat(q/.3))+.05*sin(q*7);push(x,y,0,z);alpha(sat(q/.12));lite(0,0,230,col,.5);label('?',0,0,250,col,K,30,'center',F1);pop()}
// one eye in the dark. op 0..1 how far it is open, slant: angry brow, look: where the pupil sits
function hookEye(x,y,r,op,C,slant=0,look){if(op<=.01)return;lite(x,y,r*3,C[1],.36*op);push(x,y,slant);c.beginPath();c.ellipse(0,0,r*1.12,max(.5,r*.86*op),0,0,TAU);c.save();c.clip();if(slant){c.beginPath();c.rect(-r*2,-r*(.02+.34*op),r*4,r*3);c.clip()}const G=c.createRadialGradient(0,0,2,0,0,r*1.1);G.addColorStop(0,C[0]);G.addColorStop(.45,C[1]);G.addColorStop(1,C[2]);c.fillStyle=G;c.fillRect(-r*1.3,-r*1.3,r*2.6,r*2.6);if(look){dot(look[0]*r,look[1]*r,r*.3,'#05060c');dot(look[0]*r-r*.1,look[1]*r-r*.1,r*.07,'#ffffff')}c.restore();pop();if(!look)lite(x,y,r*1.1,C[0],.5*op)}
// the old year's number burning in gold above the eyes
function hookYear(s,k,q){if(k<=0)return;push();alpha(k);lite(960,186,470,'#ffb02e',.34+.04*sin(q*5),148);for(const [w,a] of [[64,.07],[44,.1],[28,.16]]){push();alpha(k*a);label(s,960,192,230,'#ffc23a','#ffb02e',w,'center',F1);pop()}
 label(s,960,192,230,K,K,26,'center',F1);label(s,960,192,230,vert(104,170,'#fffbe0','#ffe07a','#f5a81c'),'#fff3b8',5,'center',F1);pop()}
function hookOver(lv,t){let a=0,k=0;while(k<lv.hook.length-1&&t>=a+lv.hook[k][2])a+=lv.hook[k++][2];const o=lv.hook[k][3]||{},q=t-a
 if(o.badge)hookBadge(o.badge[0],q-(o.badge[3]??.1),o.badge[1],o.badge[2])
 if(o.eyes){box(0,0,1920,1080,'rgba(3,4,10,.94)');o.eyes(q,E(.16,.42,q)*(1-.94*E(1.0,1.05,q)*(1-E(1.07,1.15,q))))}
 if(o.year)hookYear(o.year,E(.2,.46,q),q)
 if(o.title)hookTitle(o.title,q-(o.eyes?.12:0),o.eyes?940:140);if(o.ask)hookAsk(q-.3,o.ask[0],o.ask[1],o.sil)
 const w=1-q/.14;if(k&&w>0){push();alpha(.95*w);box(0,0,1920,1080,'#fffaee');pop()}
 const f=E(lv.dur-lv.intro-.12,lv.dur-lv.intro-.01,t);if(f>0){push();alpha(f);box(0,0,1920,1080,'#03080e');pop()}}
