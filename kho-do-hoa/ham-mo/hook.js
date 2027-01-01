// ===================== The opening, same pattern in every episode =====================
// about 4 s of real trouble (never a boss) > LEVEL 1 ? > LEVEL 10 ? > LEVEL 14 ? as black shapes > LEVEL MAX ? only eyes in the dark.
// A clip is [level index, start, seconds, {cam:q=>[x,y,zoom], badge:[text,x,y,delay], sil:'#rim', title, ask:[x,y], horde:1, eyes:()=>{}}]
// the whole mine as one black shape with a bright edge: how deep it is, not what is in it
function silh(lv,t){const [x0,x1]=edgeX();box(x0,cam.y-560/cam.z,x1-x0,1120/cam.z,'#0a0612b8');const draw=()=>{c.beginPath();for(const k of FLS)if(k!=='top'&&has(k)){halfCave(k,-1);halfCave(k,1)}c.rect(-SW,-10,2*SW,SHAFT+10);c.moveTo(-120,0);c.lineTo(-40,-262);c.lineTo(40,-262);c.lineTo(120,0);c.closePath()};c.lineJoin='round';adding(()=>{for(const [w,a] of [[90,.1],[54,.16],[30,.3]]){c.globalAlpha=a;draw();c.strokeStyle=SILO;c.lineWidth=w;c.stroke()}});draw();paint(null,SILO,13);draw();c.fillStyle='#0c0508';c.fill();if(SILOZ){drawHorde(0);drawHorde(1)}}
const hookBadge=(s,q,x=960,y=130)=>{if(q<=0)return;const g=sat(q/.16);push(x,y,-.022+.006*sin(q*9),1+.5*(1-g)**2);alpha(g);c.font='78px '+F1;const w=c.measureText(s).width+124;poly([-w/2-34,-54,w/2+34,-60,w/2+14,56,-w/2-14,60],vert(-60,120,'#ff5a40','#a5201e'),K,8);label(s,0,3,78,'#fff',K,14,'center',F1);pop()}
const hookTitle=(s,q,y=140)=>{if(q<=0)return;const g=sat(q/.17);push(960,y,0,1+.7*(1-g)**2);alpha(g);label(s,6,9,146,K,K,34,'center',F1);label(s,0,0,146,'#ffd24a',K,28,'center',F1);pop()}
const hookAsk=(q,x,y,col)=>{if(q<=0)return;const z=1+.45*sin(sat(q/.3)*PI)*(1-sat(q/.3))+.05*sin(q*7);push(x,y,0,z);alpha(sat(q/.12));lite(0,0,230,col,.5);label('?',0,0,250,col,K,30,'center',F1);pop()}
// one eye in the dark. op 0..1 how far it is open, slant: angry brow, look: where the pupil sits
function hookEye(x,y,r,op,C,slant=0,look){if(op<=.01)return;lite(x,y,r*3,C[1],.36*op);push(x,y,slant);c.beginPath();c.ellipse(0,0,r*1.12,max(.5,r*.86*op),0,0,TAU);c.save();c.clip();if(slant){c.beginPath();c.rect(-r*2,-r*(.02+.34*op),r*4,r*3);c.clip()}const G=c.createRadialGradient(0,0,2,0,0,r*1.1);G.addColorStop(0,C[0]);G.addColorStop(.45,C[1]);G.addColorStop(1,C[2]);c.fillStyle=G;c.fillRect(-r*1.3,-r*1.3,r*2.6,r*2.6);if(look){dot(look[0]*r,look[1]*r,r*.3,'#05060c');dot(look[0]*r-r*.1,look[1]*r-r*.1,r*.07,'#ffffff')}c.restore();pop();if(!look)lite(x,y,r*1.1,C[0],.5*op)}
function hookOver(lv,t){let a=0,k=0;while(k<lv.hook.length-1&&t>=a+lv.hook[k][2])a+=lv.hook[k++][2];const o=lv.hook[k][3]||{},q=t-a
 if(o.badge)hookBadge(o.badge[0],q-(o.badge[3]??.1),o.badge[1],o.badge[2])
 if(o.eyes){box(0,0,1920,1080,'rgba(3,4,10,.94)');o.eyes(q,E(.16,.42,q)*(1-.94*E(1.0,1.05,q)*(1-E(1.07,1.15,q))))}
 if(o.title)hookTitle(o.title,q-(o.eyes?.12:0),o.eyes?940:140);if(o.ask)hookAsk(q-.3,o.ask[0],o.ask[1],o.sil)
 const w=1-q/.14;if(k&&w>0){push();alpha(.95*w);box(0,0,1920,1080,'#fffaee');pop()}
 const f=E(lv.dur-.12,lv.dur-.01,t);if(f>0){push();alpha(f);box(0,0,1920,1080,'#03080e');pop()}}
// real trouble first: the wall bursts, the bathtub charges, eyes in the dark. Then four promises
{const k=L=>LV.findIndex(l=>l.L===L)+1
LV.unshift({num:'?',title:'',L:.5,dur:12.3,nohud:1,nocard:1,wrap:0,cam:[[0,0,0,1]],hook:[
 [k(9),34.35,1.5,{cam:q=>[600+10*q,1330,1.5+.12*q],badge:['THEY ARE INSIDE!',960,150,.25]}],
 [k(3),31.05,1.45,{cam:q=>[-150-150*sat(q),352,1.75]}],
 [k(7),12.0,1.25,{cam:q=>[160,1262,1.9+.16*q]}],
 [k(1),4.9,1.8,{cam:q=>[20,-108,2.0+.08*q],title:'LEVEL 1 ?',sil0:1}],
 [k(10),27.5,1.9,{cam:q=>[0,2190,1.02+.06*q],title:'LEVEL 10 ?'}],
 [k(14),37.0,2.0,{cam:q=>[0,1800+40*q,.33],title:'LEVEL 14 ?',sil:'#ffc24a',horde:1}],
 [k(15),11,2.4,{cam:q=>[300,4200,.9],title:'LEVEL MAX ?',eyes:(q,o)=>{const a=o*(1-.9*E(1.35,1.4,q)*(1-E(1.43,1.52,q)));for(const [x,r,s] of [[800,58,.2],[1090,84,-.2]])hookEye(x,520,r,a,['#fff8c8','#ffcf3a','#e0601a'],s,[-.2+.34*sin(q*1.5),.1])}}]],
 sfx:[[0,'mega'],[1.5,'screech'],[2.3,'crash'],[2.95,'eerie'],[3.4,'n_heart'],[4.2,'n_new'],[6,'n_new'],[7.9,'n_new'],[9.9,'n_heart'],[10.7,'n_heart'],[11.3,'n_heart']]})}
