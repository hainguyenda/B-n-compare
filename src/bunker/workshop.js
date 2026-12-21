// Shared vector art for the campaign and the 30-second Siege drill.
window.bunkerWorkshop = function({cv,ctx,scale,I,flags,meta}){
const createCanvas=(w,h)=>new OffscreenCanvas(w,h)
const {cos,sin,PI,sqrt,hypot,atan2,abs,min,max,floor,round,exp,pow}=Math,TAU=PI*2
const rand=i=>{let x=Math.imul((i*12371)|0,1597334677);x=Math.imul(x^(x>>>16),2246822519);return ((x^(x>>>13))>>>0)/4294967296}
const sat=x=>max(0,min(x,1)),ramp=(x,a,b)=>sat((x-a)/(b-a)),smooth=x=>x*x*(3-2*x),E=(a,b,t=T)=>smooth(ramp(t,a,b)),mix=(a,b,f)=>a+(b-a)*f
const K='#141425',steel='#707786',light='#e9e9e0',gold='#ffbd27',cyan='#68fcff',navy='#202c46',rust='#9d471e',G=405

let c=ctx,T=0,F=0
function init(){c.lineCap='round';c.lineJoin='round';c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low'}
function cache(w,h,fn,dx=0,dy=0,s=1){let prev=c,v=createCanvas(Math.ceil(w*s),Math.ceil(h*s));c=v.getContext('2d');init();c.scale(s,s);c.translate(-dx,-dy);fn();c=prev;return v}
function push(x=0,y=0,a=0,s=1,k=s){c.save();c.translate(x,y);if(a)c.rotate(a);if(s!==1||k!==1)c.scale(s,k)}
function pop(){c.restore()}
function alpha(v){c.globalAlpha*=sat(v)}
function paint(f,b,w=2){if(f){c.fillStyle=f;c.fill()}if(b&&w>0){c.strokeStyle=b;c.lineWidth=w;c.stroke()}}
function box(x,y,w,h,f,b=null,l=2,r=0){if(!b&&!r){c.fillStyle=f;c.fillRect(x,y,w,h);return}c.beginPath();if(r)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);paint(f,b,l)}
function dot(x,y,r,f,b=null,l=2,h=r){if(r<=0||h<=0)return;c.beginPath();c.ellipse(x,y,r,h,0,0,TAU);paint(f,b,l)}
function poly(p,f,b=null,l=2,close=true){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);if(close)c.closePath();paint(f,b,l)}
function pathL(p,b,l=2){poly(p,null,b,l,false)}
function line(x,y,u,v,b,l=2){pathL([x,y,u,v],b,l)}
function wire(x,y,u,v,s,b=K,l=2){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2,(y+v)/2+s,u,v);paint(null,b,l)}
function grad(x,y,w,h,...co){let g=c.createLinearGradient(x,y,x+w,y+h);co.forEach((col,i)=>g.addColorStop(i/(co.length-1),col));return g}
const vert=(y,h,...co)=>grad(0,y,0,h,...co),hor=(x,w,...co)=>grad(x,0,w,0,...co)
function glow(x,y,r,col='#ffc65a',a=1,h=r){if(a<=0||r<=0)return;push(x,y,0,1,h/r);alpha(a);let g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,col);g.addColorStop(.36,col+'7d');g.addColorStop(1,col+'00');box(-r,-r,r*2,r*2,g);pop()}
function clip(x,y,w,h){c.save();c.beginPath();c.rect(x,y,w,h);c.clip()}
function label(t,x,y,s,f='#fff',b=K,w=3,align='center',font='Heavy'){c.font='900 '+s+'px Arial,sans-serif';c.textAlign=align;c.textBaseline='middle';if(b&&w){c.strokeStyle=b;c.lineWidth=w;c.strokeText(t,x,y)}c.fillStyle=f;c.fillText(t,x,y)}
function spr(n,x,y,w,h=0,rot=0,a=1,ax=.5,ay=.5){if(a<=0)return;let v=I[n];push(x,y,rot);alpha(a);h=h||w/v.width*v.height;c.drawImage(v,-ax*w,-ay*h,w,h);pop()}
function bolt(x,y,r=2.4){dot(x,y,r,'#414047',K,.9);dot(x-.6,y-.8,r*.58,'#cbd2d7')}
function metal(x,y,w,h,co=steel,hi='#d5deea',lo='#333748',sw=2,rd=2){box(x,y,w,h,co,K,sw,rd);box(x+1,y+1,w-2,min(3,h*.24),hi);box(x+1,y+h-min(4,h*.25)-1,w-2,min(4,h*.25),lo)}
function stripe(x,y,w,h){box(x,y,w,h,'#25212c',K,1.8);clip(x,y,w,h);for(let i=-h;i<w;i+=h*1.46)poly([x+i,y+h,x+i+h*.7,y,x+i+h*1.4,y,x+i+h*.7,y+h],gold);pop()}
function flagsign(n,x,y,w=29,h=18){box(x-1,y-1,w+2,h+2,K);c.drawImage(flags[n],x,y,w,h)}
function pole(n,x,y,h=67,w=36){line(x,y,x,y-h,K,5);line(x-1,y,x-1,y-h,'#c9d5da',2);dot(x,y-h,3,gold,K,1);let yy=y-h+4,q=T*5-x*.05,im=flags[n];push(x,yy);for(let j=0;j<10;j++){let dy=sin(q-j*.48)*j*.27;c.drawImage(im,j*im.width/10,0,im.width/10,im.height,j*w/10,dy,w/10+.6,w*.61)}pop()}
function ladder(x,y,h){box(x-18,y,36,h,'#181b29',K,2);for(let j=6;j<h;j+=13)metal(x-14,y+j,28,5,steel,light,K,1);for(let s of [-1,1]){let i=x+14*s-3;box(i,y,6,h,'#b8ae90',K,1.5);line(i+1,y,i+1,y+h,light,1)}}
function pipe(x,y,w,h=9){box(x,y,w,h,vert(y,h,'#323542','#cfdae1','#6d7284','#303543'),K,1.4);for(let i=x+7;i<x+w-5;i+=60)metal(i,y-2,5,h+4,steel,light,'#45485b',1)}
function fan(x,y,r,speed=5){push(x,y,T*speed);dot(0,0,r,'#30333c',K,2);dot(0,0,r-4,'#181921','#adadad',1);for(let i=0;i<6;i++){c.rotate(PI/3);poly([1,1,r*.67,-r*.32,r*.8,0,r*.65,r*.23,r*.3,r*.22],'#757784',K,1)}dot(0,0,r*.2,steel,K,1.8);pop()}
function lamp(x,y,w=55){wire(x-w*.6,y-7,x+w*.6,y-7,8);metal(x-w/2,y,w,7);box(x-w*.44,y+6,w*.88,4,'#fffaab','#483635',1,2);glow(x,y+9,w*.72,'#ffcf64',.58,19);glow(x,y+38,w*1.76,'#ffdba0',.18,90)}
let world,sky,clouds,base,panels,dome
function makeSky(){
 sky=cache(3100,1100,()=>box(-600,-670,3100,1100,vert(-440,870,'#254790','#448ae0','#84c1ff','#fff1cf')),-600,-670)
 clouds=cache(3400,850,()=>{
 for(let i=0;i<7;i++){let x=i*507-600,y=i%2?239:82,s=.64+rand(100+i)*.6;push(x,y,0,s)
 let lobes=[[-310,25,114],[-190,-20,150],[-60,-54,173],[84,-75,165],[201,-19,120],[277,23,95],[20,39,310]]
 for(let k=0;k<2;k++)for(let [a,b,r] of lobes)dot(a,b+k*46,r-k*6,k?vert(-197,367,'#f4f7ff','#b4c8e0','#a6bfdf00'):vert(-200,334,'#ffffff','#ffffff','#dce7f400'),null,0,r*(r>250?.4:1))
 pop()}
 },-900,-440)
}
function makeWorld(){
 world=cache(3100,1500,()=>{
 for(let k=0;k<2;k++)for(let i=0;i<135;i++){
 let x=i*24-635+rand(i+45)*22,y=414-(25+rand(i+55*k+80)**2*117)*(k?.6:1),w=20+rand(i+166)*43
 box(x,y,w,420-y,k?'#6b839984':'#738fad66')
 if(i%4===0)line(x+4,y,x+4,y-17,'#62819488',3)
 for(let j=7;j<w-4;j+=10)for(let v=y+7;v<399;v+=14)box(x+j,v,4,6,'#dff5ff48')
 }
 for(let i=0;i<32;i++){
 let x=i*106-600,y=360+rand(i+75)*14
 if(i%3===0){let s=i%2?1:-1;push(x+50,400,0,s,.66+rand(i+477)*.55)
 let co='#4b536b9a';poly([-6,4,-1,-44,-9,-82,-4,-70,2,-57,5,-88,6,-42,27,-69,18,-49,5,-24,7,5],co);pathL([0,-33,-25,-54,-29,-72],co,3);pathL([21,-58,36,-65,42,-78],co,3);pop()}
 line(x,405,x,y-8,'#535762aa',5);wire(x,y-1,x+106,365,11,'#51576caa',2);wire(x,y+13,x+106,379,7,'#51576c88',1.5)
 for(let j=0;j<5;j++){let X=x+21*j;line(X,365,X+5,372,'#424964aa',1.6);line(X+7,366,X-2,373,'#424964aa',1.6)}
 }
 box(-600,G,3100,1100,vert(G,590,'#915933','#71452c','#543728','#3d2d2a','#221e25'))
 for(let j=0;j<14;j++){let p=[];for(let i=0;i<=100;i++){let a=i*31-600,b=425+48*j+7*sin(i*.3+j)+rand(21*i+113*j)*7;p.push(a,b)}
 poly([...p,2500,1500,-600,1500],j%2?'#ffbd6508':'#110e1812')}
 for(let i=0;i<4400;i++){let x=rand(i*7+3)*3100-600,y=408+rand(i*7+4)*800;dot(x,y,rand(i*7+5)*2.9+.4,i%2?'#ebc0803a':'#1d152644',null,0,1+rand(i+6))}
 for(let i=0;i<1270;i++){
 let x=rand(i*4+4)*3100-600,y=410+rand(i*4+5)*890,r=2+rand(i*4+6)**2*(y>893?49:14)
 push(x,y,(rand(i+7)-.5)*1.14,r,r*.8)
 poly([-1,0,-.58,-.84,.23,-1,.95,-.4,1,.32,.5,.86,-.59,.7],y>900?'#332b32':'#493532','#231a21',.08)
 poly([-1,0,-.58,-.84,.23,-1,.95,-.4,.13,-.68,-.51,-.53,-.95,.4],'#ad988d99')
 poly([.9,-.3,1,.32,.5,.86,-.59,.7,.47,.38],'#19151b7a');pop()}
 for(let i=0;i<73;i++){let x=rand(i+700)*3000-560,y=446+rand(i+800)*463;push(x,y,i);if(i%3){line(-8,0,8,0,'#d9bc8b',4);for(let a of [-8,8])for(let b of [-2,2])dot(a,b,2.5,'#ead3a0')}else{wire(-10,1,0,-1,-11,'#d38375',3);wire(0,-1,8,0,10,'#d38375',3)}pop()}
 box(-600,G-3,3100,12,'#3a251f');box(-600,G-5,3100,10,'#425722')
 for(let i=0;i<2360;i++){let x=rand(i+847)*3100-600,h=rand(i+929)*16+3;poly([x-3,404,x+rand(i+4001)*10-5,402-h,x+4,404],['#60772b','#718b37','#a1ba41','#344924'][i%4]);if(i%10===0)pathL([x,406,x+5,414,x,419,x+4,421+rand(i+40)*13],'#4c301e',1.8)}
 },-600,-50)
}

const names='vn jp us de gb fr kr it br ca in tr mx au id pl se eg ng za sa co ar th ph'.split(' ')
function beam(x,y,w,h,co='#96918b'){
 metal(x,y,w,h,co,'#efe4c7','#4d4850',2.6,1)
 if(w>h){for(let i=x+7;i<x+w-2;i+=27)bolt(i,y+h/2);for(let i=x+92;i<x+w;i+=102)line(i,y+1,i,y+h-1,'#564f50',1.6)}
 else{for(let i=y+9;i<y+h;i+=23)bolt(x+w/2,i);line(x+2,y+2,x+2,y+h-2,'#e4ddbf',1.6)}
}
function room(x,y,w,h,tone,used){
 box(x-1,y-1,w+3,h+6,'#17131e','#1a1118',5,2)
 box(x+6,y+6,w-12,h-12,vert(y,h,'#262435',tone,'#493834'))
 for(let i=0;i<h/17;i++)for(let j=0;j<(w-66)/57;j++){let X=x+12+j*57+(i%2?14:0);box(X,y+5+i*17,55,15,rand(i*12+j)>.5?'#ffdda308':'#1c192412','#20172626',1)}
 pipe(x+10,y+21,w-22,10);pipe(x+10,y+h-35,w-20,5);box(x+6,y+h-21,w-12,7,'#60514b')
 for(let k=0;k<w/128-1;k++){let X=x+27+128*k;wire(X,y+14,X+123,y+15,31,'#25212a',4);wire(X,y+15,X+123,y+15,22,'#b94537',2)}
 for(let k=0;k<used.length;k++){let X=x+(k+.5)*(w-28)/used.length;flagsign(used[k],X,y+31,31,19)}
 beam(x,y,14,h);beam(x+w-14,y,14,h);beam(x,y,w,15);beam(x,y+h-15,w,15)
}
function post(x,y,h){metal(x-10,y,20,h,'#54505a','#c6c4bb','#252538');line(x-5,y+9,x-5,y+h-10,'#968d85',2);for(let z of [0,h-19]){metal(x-15,y+z,30,19);stripe(x-14,y+z+5,28,8)}}
function crate(x,y,w=45,h=29,co='#737543'){metal(x,y,w,h,co,'#c6c6a4','#45443a');for(let j of [5,w-10])box(x+j,y,5,h,'#a19f8b',K,1);box(x+w/2-5,y+6,10,6,'#222331','#96967f',1)}
function monitor(x,y,w,h,i=0){metal(x,y,w,h,'#4c586b');box(x+4,y+4,w-8,h-8,vert(y,h,'#163753','#122134'),K,1)
 if(i%2===0){for(let j=8;j<h-5;j+=6)box(x+7,y+j,(w-13)*(.25+.7*rand(j+i*40)),2,j%3?'#41ead3':'#8cc1f8')}
 else{let p=[];for(let j=7;j<w-6;j+=3)p.push(x+j,y+h*.56-6*sin(j*.29)-3*sin(j*1.3));pathL(p,cyan,1.7)}
 glow(x+w/2,y+h*.55,w*.8,'#66e4ff',.19,h)}
function cell(x,y,w,h,col='#e23332'){box(x,y,w,h,vert(y,h,'#532132',col,'#fdf089',col,'#742239'),K,1.6,5);for(let a of [0,w-7])metal(x+a,y-1,7,h+2,'#757482',light,K,1.3);box(x+w/2-5,y-1,9,h+2,'#d5ccc2',K,1)}
function rack(x,y,w,h,type){metal(x,y,w,h,'#484150','#8c8c98','#282937');for(let j=0;j<3;j++){let a=y+6+j*h/3;box(x+5,a,w-10,h/3-7,'#312b32',K,1);line(x+3,a+h/3-6,x+w-3,a+h/3-6,'#e7c281',1.6)
 if(type===0){for(let i=0;i<w-21;i+=15){let X=x+13+i,Y=a+h/3-13;box(X-6,Y-2,12,9,'#a65731',K,1);for(let k=0;k<3;k++)dot(X+4*(k-1),Y-6-k%2*4,5,['#88b541','#a6d350','#559354'][k],'#243421',.9);if(i%2)dot(X+2,Y-4,3,'#ff4631')}}
 if(type===1){for(let i=0;i<w-18;i+=9){let X=x+10+i;poly([X-3,a+h/3-8,X-3,a+7,X,a,X+3,a+7,X+3,a+h/3-8],hor(X-3,6,'#a3541f','#ffeb78','#ba7324'),K,1)}}
 if(type===2)cell(x+11,a+2,w-22,h/3-13)
 }}
function silo(){
 room(265,405,122,520,'#635c63',['us','kr']);for(let y=479;y<894;y+=51){metal(282,y,87,10,'#383645');for(let x of [286,358])bolt(x,y+5)}
 for(let x of [283,353]){metal(x,466,14,439,'#4c4c58');for(let y=480;y<880;y+=37)stripe(x+1,y,12,7)}
 label('S – 01',325,514,17,'#fad784',K,2);for(let y of [535,618,703,791,870])lamp(326,y,36)
}
function makeBase(){
 base=cache(1360,540,()=>{
 silo()
 room(392,416,775,155,'#96644e',['br','ph','fr','ca','gb','it','se','jp','vn'])
 room(392,580,1076,166,'#7f6864',['id','za','pl','th','tr','in','mx','ng','eg','au'])
 room(392,754,1196,171,'#576378',['ar','de','kr','co','sa','us','vn','jp','se','gb','br','ca'])
 // hydroponics, medical bay, operations room
 rack(419,471,123,81,0);post(555,430,125)
 box(575,477,64,42,'#d4e5e8',K,2,3);box(600,483,14,30,'#e13234');box(592,491,30,14,'#e13234')
 metal(568,531,131,21);box(571,518,124,15,'#e7eeec',K,1.8,4);box(575,512,32,10,'#fff',K,1.5,5)
 monitor(650,473,53,31,1)
 post(731,430,125);post(826,430,125)
 for(let i=0;i<3;i++)monitor(847+i*60,477,57,34,i)
 metal(841,516,194,37,'#5d5955');stripe(844,520,184,6);for(let i=0;i<10;i++)dot(852+18*i,534,2.7,['#ed3','#98ff6a','#e86b3a'][i%3],K,1)
 post(1046,430,125);crate(1069,522,57,31);crate(1095,491,45,30)
 // batteries, heavy shells, water and filtration
 rack(420,638,95,85,1);crate(518,691,54,31);post(584,594,136)
 for(let x of [609,655]){box(x,647,34,76,hor(x,34,'#73262a','#fb6a48','#cb4035','#742636'),K,2,11);metal(x+9,636,16,12);stripe(x+1,665,32,10);box(x+1,701,32,5,light)}
 post(731,594,136);post(826,594,136);rack(849,635,111,89,2);rack(966,635,114,89,2);post(1097,594,136)
 for(let j=0;j<3;j++){metal(1118+32*j,641,31,84,'#72734c');for(let k=0;k<4;k++)line(1125+32*j,650+k*5,1142+32*j,650+k*5,K,2)}
 crate(1208,692,53,33);post(1278,594,136)
 box(1299,634,86,90,hor(1299,86,'#254665','#549fc7','#326387','#213c5e'),K,2,10);for(let y of [641,711])metal(1295,y,93,10)
 label('H₂O',1342,677,21,light,K,2);monitor(1396,638,41,51)
 // rail tunnel and generator
 for(let i=0;i<12;i++){
 let x=413+i*96;metal(x,813,93,88,'#4b4952','#787a88','#31313c',1.4);pathL([x+4,895,x+88,819],'#2e303f',6);pathL([x+4,894,x+88,818],'#858184',2)
 for(let y of [826,840])pipe(x-2,y,97,7)
 }
 for(let x of [532,731,826,1048,1241,1394])post(x,767,142)
 box(406,897,1168,12,'#342f32')
 for(let i=411;i<1573;i+=21)box(i,896,11,13,'#7d6252',K,1)
 pipe(410,891,1157,7)
 metal(1418,813,140,81,'#c88f36','#fee096','#55423c');stripe(1419,877,138,9)
 for(let i=0;i<5;i++)box(1427+i*7,828,4,38,K)
 for(let [x,y,w] of [[483,436,76],[624,436,67],[935,436,91],[1100,436,48],[502,601,67],[658,601,65],[950,601,78],[1192,601,77],[1365,601,56],[477,773,65],[623,773,64],[944,773,67],[1147,773,66],[1315,773,66],[1491,773,70]])lamp(x,y,w)
 ladder(778,395,495);ladder(1440,743,148)
 },245,393,1.35)
}

function body(n,x,y,r,d=1,hat=0,run=0,kick=0,air=0){
 let step=T*17+x*.011,hop=abs(sin(step))*6*run+air,breath=sin(T*4.5+names.indexOf(n)*2)
 dot(x,y+1,r*1.04,'#110e1f78',null,0,r*.19)
 push(x-kick*d,y-r-hop-breath*.6,run*.14*sin(step)+.032*breath-d*kick*.027,r/19)
 c.save();dot(0,0,19,'#eee');c.clip()
 c.drawImage(flags[n],-24,-19.5,48,39)
 if(n==='vn'){box(-20,-20,40,40,'#db101c');let p=[];for(let i=0;i<10;i++){let a=-PI/2+i*PI/5,r=i%2?3.8:9;p.push(-8*d+r*cos(a),3+r*sin(a))}poly(p,'#ffe331')}
 dot(0,0,19,vert(-18,37,'#ffffff42','#ffffff03','#140a2440'))
 c.beginPath();c.arc(0,0,19,-.16,PI*.86);c.quadraticCurveTo(6,15,19,-3);paint('#140e325c')
 dot(-7,-12,6,'#ffffff64',null,0,2.7);pop()
 dot(0,0,19,null,K,2.2)
 c.scale(d,1);let blink=(T+names.indexOf(n)*.91)%3.17<.092
 if(blink){line(0,-1,7,0,K,2);line(11,0,17,-1,K,2)}
 else{for(let j=0;j<2;j++){push(3+j*11,-1,j?-.22:.22);dot(0,0,j?4.1:5,'#fff',K,1.8,6.4);pop()}}
 if(hat===1||hat===2){
 let co=hat===1?'#ffae14':'#526645',hi=hat===1?'#ffe588':'#9ead73'
 c.beginPath();c.arc(-1,-9,18.2,PI,TAU);paint(co,K,2);box(-21,-12,44,5,co,K,1.7,2);line(-14,-17,-9,-22,hi,3)
 if(hat===1){box(-4,-28,7,16,gold,K,1.4,2);box(10,-18,9,7,'#fffbdd',K,1.6,2)}
 else{line(-18,-13,15,-13,'#262a25',2);box(-14,-19,6,5,'#909967')}
 }
 pop()
}
function speak(x,y,t,a,b){if(!settings.speech||T<a||T>b)return;let s=.82+.18*E(a,a+.13)+.09*sin(PI*E(a,a+.22));push(x,y-3*E(a,b),0,s)
 c.font='900 17px Arial,sans-serif';let w=c.measureText(t).width+21;alpha(E(b,b-.1));box(-w/2,-33,w,30,'#fff',K,2.8,10);poly([-6,-5,0,3,7,-5],'#fff');pathL([-6,-3,0,4,7,-3],K,2);label(t,0,-18,17,K,null);pop()}
function flash(x,y,rot=0,s=1){push(x,y,rot,s);glow(3,0,53,'#ffba21',.84);poly([0,-3,11,-4,8,-16,23,-5,43,-10,34,-3,65,0,30,5,39,9,19,6,13,15,12,6,0,3],'#ffc012','#da611a',1);poly([0,-2,18,-3,43,0,16,3,0,1],'#fffadb');pop()}
function sparks(x,y,t,n=14,r=1,blue=false,side=0){
 push(x,y,0,r)
 for(let i=0;i<n;i++){let k=i*8.1+floor(t*4+rand(i+56))*57,q=(t*4+rand(i+56))%1,a=rand(k+5)*PI,v=10+rand(k+11)*85,dx=(cos(a)+side)*v,dy=-sin(a)*v,u=q*dx,j=q*dy+56*q*q
 line(u,j,u+dx*.088,j+(dy+112*q)*.088,blue?(i%2?'#fff':'#34ffff'):(i%2?'#fff5ac':'#ffa023'),2.5*(1-q)+.5)}
 glow(0,0,49+14*sin(t*84),blue?'#30deff':'#ffb12d',.84);dot(0,0,6,'#fff');pop()
}
function truss(x,y,u,v,h=23,col=gold){let len=hypot(u-x,v-y);push(x,y,atan2(v-y,u-x));box(0,-h/2,len,h,'#18203738',K,2)
 for(let i=0;i<len-h*.8;i+=h){let p=i/h%2?1:-1;line(i,p*h/2,i+h,-p*h/2,K,6);line(i,p*h/2,i+h,-p*h/2,col,3)}
 for(let i of [-h/2,h/2]){line(0,i,len,i,K,7);line(0,i-1,len,i-1,col,3)}
 pop()}
function bore(){return 1180+308*E(-.24,2.43)}
function stage(){return 547-142*E(3,4.75)+sin(36*(T-4.75))*max(0,3-12*(T-4.75))*(T>4.75)}
function pivot(){return [1316,stage()-63]}
function build(){
 let x=bore(),jig=T<2.42?sin(T*82)*2:0
 if(T>2.71){let q=E(2.71,3.02);box(1317-122*q,393,244*q,51,'#282336');clip(1317-122*q,393,244*q,12);box(1190,392,253,14,'#88979a');pop()}
 // Open the seam in front of the cutter, then fasten the ribs behind it.
 clip(1147,407,x-1147,160)
 box(1147,410,352,160,'#2d1d20')
 for(let i=0;i<4;i++){
 let X=1155+83*i,q=E(.24+.4*i,.81+.4*i)
 if(!q)continue
 push(X,557,0,1,q);metal(0,-136,84,136,'#4c4953','#cea06e','#37323b')
 for(let k=0;k<2;k++)line(8,-120+k*107,77,-13-k*107,'#2a2530',7)
 for(let k=0;k<2;k++)line(7,-120+k*107,76,-13-k*107,'#72676a',3)
 pipe(0,-98,84);pipe(0,-91,84,6);beam(0,-144,83,14);beam(0,-6,83,16);metal(1,-130,9,124);lamp(43,-127,39)
 pop()
 }
 if(T<2.78){
 for(let i=0;i<10;i++)dot(x+rand(i+54)*7-1,420+i*15,9+rand(i)*8,'#513426')
 let fold=1-E(2.37,2.78);push(x-6-50*(1-fold),497+jig+29*(1-fold),0,fold);metal(-99,-17,72,57,'#d58b1b','#ffdc68','#684224');stripe(-98,16,67,9)
 for(let i=0;i<5;i++)dot(-92+i*14,43,8,'#656376',K,2);poly([4,-3,-47,-40,-47,37],vert(-39,76,'#414758','#dde1e4','#6d7380','#312d36'),K,2)
 for(let i=0;i<5;i++){let v=-(i+(T*14)%1)*9;line(v-4,v*.82,v+4,-v*.82,'#343140',5);line(v-6,v*.82,v+2,-v*.82,'#d6cfb6',2)}
 pop()
 }else{let q=E(2.52,2.91);beam(1478,415,14,151);fan(1446,493,27);if(q<1)box(1411,450,67,94,vert(450,94,'#686275','#423946e8'))}
 pop()
 if(T>=2.35&&T<2.86)for(let i=0;i<9;i++){let k=(T-2.35)/.51;spr('sm0',1454-67*rand(i+100)+26*k*sin(i),525-74*k,39+74*k,0,i,.68*(1-k))}
 if(T<2.75)for(let i=0;i<31;i++){let v=T*2.8+rand(91+i),q=v%1,k=floor(v)*51+i;if(T-q*.357>2.4)continue
 let X=x-q*(23+rand(k+10)*118),Y=475+rand(k+30)*54-rand(k)*123*q+153*q*q
 if(i%4===0)spr('sm0',X,Y-41*q,34+51*q,0,q,(1-q)*.43);else dot(X,Y,2+rand(k+20)*6,'#815436','#462621',1)}
 let y=stage(),sy=y+9
 // hydraulic scissor jack
 if(T>2.22){
 let q=E(2.22,3);push(1316,sy,0,q,1)
 for(let k=0;k<2;k++){let dy=(551-sy)/2;for(let d of [-1,1]){
 let w=sqrt(134**2-dy**2)*.5
 line(-d*w,k*dy,d*w,(k+1)*dy,K,16);line(-d*w,k*dy,d*w,(k+1)*dy,d===1?'#df9539':'#a95e29',11);line(-d*w,k*dy-2,d*w,(k+1)*dy-2,d===1?'#ffde78':'#ffab49',2)}
 dot(0,k*dy+dy/2,8,steel,K,2);bolt(0,k*dy+dy/2)}
 metal(-123,-10,246,17);stripe(-119,-8,238,9)
 pop()
 let k=E(2.48,3.17)
 push(1316,y,0,k,k)
 metal(-67,-20,134,19,'#545968');metal(-54,-30,108,14,'#9cabb6')
 poly([-49,-27,-36,-69,-25,-80,23,-80,52,-27],vert(-80,55,'#fcde74','#f6a924','#a45717'),K,2.8)
 stripe(-37,-39,76,9);dot(0,-60,21,steel,K,2);dot(0,-60,13,'#282634',K,2);dot(0,-60,8,T>6.3?cyan:gold)
 pop()
 }
 if(T>1.9){let k=E(1.9,2.55);for(let d of [-1,1]){let w=162*k;push(1317+d*171,405,0,-d,1);beam(0,0,max(w-124*E(2.64,3.3),5),12);pop()}}
 if(T<2.42)sparks(x-7,508,T,11,.65,false,-.7)
}
function builders(){
 for(let i=0;i<2;i++){let d=i?-1:1,n=i?'vn':'jp'
 let x=i?mix(1077,1396,E(-.45,2.61)):mix(1017,1237,E(-.45,2.66))
 let walk=T<2.6||T>6.52&&T<7.39
 x+=d*24*(E(4.96,5.52)-E(6.52,7.39))
 let y=T<2.6?550:stage()-2,m=max(0,sin((T-5.45)*PI*6+i)),weld=T>5.46&&T<6.54
 body(n,x,y,20,walk&&T<3?1:d,1,walk?1:0,0,weld?m*6:T>28.39?abs(sin(9*(T-28.39)))*13:0)
 if(weld){push(x+d*16,y-14-m*6,-d*m*.93,d,1);metal(0,-5,31,8,'#555775');metal(24,-16,12,25);pop();if(m<.45)sparks(x+31*d,y-26,T,13,.75,true)}
 if(i)speak(x,y-58,'DRILL!',0,1.14);else{speak(x,y-58,'LIFT!',2.5,3.54);speak(x,y-54,'LOCKED!',6.51,7.66)}
 }}
function rail(x,y,a=0,d=0){
 push(x,y,a);push(-d,0)
 for(let j of [-1,1]){
 let t=j*12
 metal(12,t-6,139,12,'#576274','#eef3ef','#262636',2.4)
 box(65,t-2,76,4,T>6.4?'#63fcff':'#211e2c')
 for(let i=0;i<4;i++)metal(63+11*i,t-8,5,16,'#d2802b','#ffdb8b','#683027',1.2)
 }
 poly([-54,11,-55,-13,-41,-26,36,-26,63,-15,58,20,-39,21],vert(-24,42,'#dddeda','#767f8c','#393747'),K,3)
 metal(-63,-13,22,31,'#cc8435','#ffcf53','#803528')
 for(let i=0;i<4;i++)line(-38+i*8,-11,-33+i*8,2,K,4)
 metal(7,-20,45,30,'#eda325','#ffe986','#8c4f19')
 stripe(12,-11,37,10);metal(142,-22,21,44,'#51566a','#b4c2d2','#303142',2.6)
 box(152,-19,5,38,T>6.4?cyan:gold);for(let i of [-44,49])for(let j of [-18,13])bolt(i,j)
 pop();dot(0,1,18,steel,K,2);dot(0,1,12,'#26303e',K,2);dot(0,1,8,T>6.4?cyan:gold,K,1.8);pop()
}
function crane(){
 let travel=E(2.24,4.52),drop=E(4.37,5.57),back=E(6.65,8.54)
 let x=983+333*travel-243*back,y=238-22*sin(PI*travel)+104*drop+1.8*sin(8*T)*(1-drop),top=118+back*116
 truss(1054,400,1054,top,36,'#c88828');truss(1054,top,1054,top-51,15)
 wire(1054,top-51,x+39,top,6,K,3);wire(1054,top-51,932+back*74,top,5,K,3)
 truss(932+back*74,top,x+48,top,25);metal(927+back*74,top+12,52,34);stripe(928+back*74,top+33,50,9)
 metal(1018,top+9,68,56,'#e6a333','#ffe475','#9f4f17',2.5);box(1024,top+14,54,35,vert(top,53,'#d3f4ff','#446076'),K,2,3);body('de',1052,top+53,15,1,1)
 let X=x+27+(12*sin(4*T)+sin(T*7)*3)*(1-drop),Y=y-67-119*E(5.66,6.74)+107*back
 metal(x+8,top-10,36,31,'#f3961a','#ffda56','#753618')
 for(let u of [-7,7])line(x+26+u,top+14,X+u,Y,K,2.4)
 dot(X,Y,10,'#f4a125',K,2);stripe(X-10,Y-5,20,9)
 let spread=1-E(5.64,6.35)
 if(T<6.35)for(let s of [-1,1])line(X,Y+6,X+s*55*spread,Y+46*spread,K,2.5)
 if(T<5.57)rail(X-27,y,.054*sin(T*4)*(1-drop))
}

let sim
init();makeSky();makeWorld();
function camera(){
 const k=E(5.89,8.78),b=E(16.55,19.58)-E(27.68,29.99)*.85
 let z=1.58+.075*E(-1,4)-.655*k-.168*b,px=1242+35*E(-1,4)-317*k+63*b,py=329+23*E(1.1,2.8)-32*E(3.1,5)+210*k-53*b
 push(960,540,0,z);c.translate(-px,-py)
}
function draw(f){
 if(!sim){sim=window.buildSiege();makeBase();makeDome()}
 T=f/60;F=f;c=ctx;c.setTransform(scale,0,0,scale,0,0);camera();quake()
 c.drawImage(sky,-600,-670);c.drawImage(clouds,-900+T*5,-440);c.drawImage(world,-600,-50)
 c.drawImage(base,245,393,1360,540)
 tunnel(-1);tunnel(1);shield();build();crane();siloAction();crew();upgrades();crusher();zombies();gunners()
 if(T>=5.57)railAction()
 builders();projectiles()
 pop();if(settings.hud)HUD()
}
function gunners(){
 for(let g of sim.guns){
 let {id,x,y,d,len,mode}=g,{a,last,reload}=g.history[F],q=T-last
 let heavy=mode==='heavy',rack=mode==='rocket',mort=mode==='mortar',mine=mode==='mine',kick=(heavy||mort||rack?11:5)*(1-E(0,.132,q))
 if(mine&&(abs(sim.bore(d,T)-x)>54||id==='mx'&&T<12.24))continue
 if(id==='fr'){
 truss(566,398,566,239,62,'#778493');truss(566,398,566,239,31,'#394055')
 for(let i=0;i<5;i++)metal(526,245+i*30,14,6)
 metal(505,241,124,18);stripe(506,254,122,6);metal(506,240,11,29);metal(613,240,11,29)
 poly([499,258,633,258,609,279,524,279],vert(247,30,'#cad0cf','#626e80','#434153'),K,3)
 pole('fr',611,242,102,41);metal(517,226,21,16)
 }
 let ground=id==='fr'?242:mine?729:405
 if(!mine&&id!=='fr'){
 metal(x-48,ground-12,96,14,'#54505a');metal(x-29,y+6,58,ground-y-14,'#686674')
 if(!mort&&!rack)stripe(x-23,y+10,46,6)
 }
 if(rack||mort||heavy)body(id,x-d*42,ground-8,20,d,2,0,kick*.55)
 else body(id,x-d*(id==='mx'?13:mine?32:23),ground-3,19,d,id==='fr'?0:2,0,kick*.5)
 push(x,y,0,d,1);c.rotate(a);push(-kick,0)
 if(rack||mort){
 let h=mort?14:19;metal(0,-h,len,h*2,mort?'#4f573a':'#50614a','#bfcfad','#30382f',2.3)
 metal(len-10,-h-3,12,h*2+6,'#343846');metal(6,-h-2,10,2*h+4);stripe(len-26,-h+1,13,h*2-2)
 if(rack){line(1,0,len-2,0,K,3);box(-6,-h,14,h*2,'#404539',K,2,2)}
 }else{
 if(heavy||mode==='flak')for(let j of [-7,5])metal(15,j-2,len-15,6,'#515364','#bbc7d4','#151a2a',1.5)
 metal(4,-4,len-4,8,'#4a5260','#a4b2c0','#1b1e27');metal(len-14,-7,14,14,'#333946');metal(-17,-11,48,21,heavy?'#444c4c':'#565666','#a1adbf','#2a2934')
 for(let j=0;j<4;j++)box(5+j*6,-6,3,8,'#151621')
 metal(-8,-17,16,6,'#374555');if(!mine)stripe(-15,8,27,6)
 }
 pop();dot(0,2,8,'#8a9098',K,2);bolt(0,2,4)
 if(q<.062)flash(len,0,0,(.73+.24*cos(q*67))*(mine?.62:heavy?1.12:.84))
 if(q<.22&&!rack&&!mort){push(0,0);alpha(.45*(1-q/.22));spr('sm0',len+q*68,-65*q,15+119*q);pop()}
 pop()
 if((id==='au'||id==='ca')&&!mine){
 for(let i=0;i<3;i++)metal(x+i*26-39,394,27,13,'#948465','#cfbb87','#4c4336')
 for(let i=0;i<2;i++)metal(x+i*26-25,385,26,12,'#968567','#d5c48e','#4f3f35')
 }
 if(reload>T&&q>.12&&reload-T>.03&&!rack&&!mort){
 let f=(T-last-.12)/(reload-last-.15)
 push(x-d*11,y+11,0,d,1)
 if(f<.36){let k=f/.36;push(0,19*k,k*1.7);alpha(1-k);metal(-4,0,8,16);pop()}
 else {let k=E(.34,.88,f);push(9*(1-k),14*(1-k),-.35*(1-k));alpha(k);metal(-4,0,9,16,'#2d3338');pop()}
 pop()
 }
 if(id==='fr')speak(551,132,'INCOMING!',10.25,11.38)
 if(id==='mx')speak(303,664,'LEFT!',12.56,13.37)
 if(id==='au')speak(1519,310,'HOLD!',4.54,5.75)
 if(id==='us')speak(422,292,'FIRE!',8.74,9.48)
 if(id==='ng')speak(1399,671,'DIGGERS!',15.4,16.43)
 }}
// The other thirteen countries maintain the supply chain, the silo and the lift.
function crew(){
 let v=sin(T*1.8)
 let x=mix(328-21*cos(T*1.75),381,E(22.34,23.95))
 body('sa',x,402,17,-1,2,.32)
 pole('sa',367,400,78,31)
 for(let [n,p,y,d,amp,sp,hat] of [['ph',478,554,1,48,2,0],['it',643,554,-1,53,1.64,0],['se',925,554,1,77,2.27,1],['id',451,895,1,25,1.61,1],['za',536,729,-1,62,2.53,0],['pl',663,729,1,28,2,2],['th',949,729,1,87,1.89,1],['in',1180,729,-1,69,2.3,0],['eg',1347,729,1,42,2.1,1]]){
 let q=T*sp*.73+p*.1,val=max(-1,min(1,1.14*sin(q))),speed=abs(val)>=1?.05*Math.sign(cos(q)):cos(q),dir=speed>0?1:-1,X=p+amp*val
 body(n,X,y,17.5,dir,hat,abs(speed))
 if((n==='za'&&dir===-1)||(n==='th'&&dir===1)||(n==='se'&&dir===-1))crate(X-16,y-51-abs(sin(T*17+X*.011))*5,32,17,n==='th'?'#b23d3b':'#726742')
 if(n==='it'){box(X-8,y-40,13,5,'#fff',K,1);box(X-4,y-44,5,13,'#e63736')}
 if(n==='eg')speak(X,y-49,'POWER UP!',16.85,17.8)
 }
 const l=(1-cos(T*1.69))/2
 let fy=399+483*l;metal(749,fy,58,9);stripe(750,fy+2,56,6)
 body('tr',778,fy,18,sin(T*1.69)>0?1:-1,1,.32)
 if(sin(T*1.69)<=0)cell(762,fy-61,32,16)
 let r=(1-cos(T*1.34))/2,R=635+695*r
 for(let i=0;i<2;i++){let u=R-i*88
 for(let j of [-24,24]){dot(u+j,885,10,steel,K,2);line(u+j-7*cos(u/10),885-7*sin(u/10),u+j+7*cos(u/10),885+7*sin(u/10),K,2)}
 metal(u-45,859,90,20,'#cb7326','#ffbd53','#793526');stripe(u-39,868,78,8)
 if(i===0)body('ar',u,860,18,sin(T*1.34)>0?1:-1,1,.32)
 else{crate(u-33,836,66,24);if(sin(T*1.34)>0)cell(u-31,817,62,18)}
 }
 body('co',1490+36*sin(T*2.44),892,17,cos(T*2.44)>0?1:-1,1,.82)
 fan(1508,846,25,11);fan(1105,473,21,5)
 for(let i=0;i<5;i++)dot(1480+i*15,881,3,(i+T*7)%5>1?'#61fc66':'#fb782b',K,1)
 for(let i=0;i<12;i++)box(851+i*14,500,6,-5-9*abs(sin(T*4+i*72)),'#56ffbd')
 {
 // twin shield coils on the roof
 for(let X of [483,1139]){
 metal(X-22,389,44,15);metal(X-8,324,16,67,'#d77e31','#ffeb89','#7e381c')
 for(let j=0;j<5;j++)metal(X-16,334+j*10,32,7)
 dot(X,319,14,T<22.04||T>28.6?cyan:'#55212a',K,2)
 if(T<22.04||T>28.6)glow(X,318,34+sin(T*6)*6,'#5adfff',.89)
 }}
 for(let [n,x,h] of [['ca',262,56],['us',381,89],['gb',644,86],['kr',803,100],['br',922,89],['au',1593,66]])pole(n,x,397,h,32)
 if(T>6.5){pole('vn',1417,402,98*E(6.5,7.1),36);pole('jp',1214,402,94*E(6.5,7.1),34)}
}
function tunnel(s){
 let face=sim.bore(s,T)
 if(face< -370||face>2180)return
 push(face,0,0,s,1)
 let p=[0,735];for(let i=0;i<9;i++)p.push(-rand(i+48)*10,727-i*12)
 for(let j=0;j<=100;j++)p.push(j*10,631+7*rand(j*9+6)+3*cos(j*.52))
 for(let j=100;j>=0;j--)p.push(j*10,736+rand(j+8)*8)
 poly(p,vert(634,108,'#1e1519','#332225','#24171d'),'#261a21',3)
 for(let j=0;j<29;j++)dot(j*26,737,rand(34+j)*13,'#432e29',K,.8,rand(75+j)*7)
 let drill=s===-1?12.5:15.39
 if(T<drill&&face>=-170&&face<2150){
 for(let i=0;i<17;i++){let q=(T*3.6+rand(77+i))%1;dot(q*63+4,669+q*123-rand(i+68)*38,rand(i)*7+1,'#895c44','#38262a',1)}
 spr('dirt',36,713,105,84,.15,.74)
 }
 pop()
}
function zombies(){
 for(let z of sim.mobs){
 let a=T-z.dead,q=z.seq[F]||a>=0&&z.seq[round(z.dead*60)]
 if(!q||a>.98)continue
 let {x,y,wall,hit}=q,h=z.h,step=(T-z.spawn)*z.v/71+z.j,fl=z.air,run=z.kind[0]==='z',id=z.kind+(run?floor(step*6)%6:floor(step*(fl?2.77:3.25))%2)
 if(x< -410||x>2390)continue
 if(a>=0){
 if(!z.pow&&a>.47)continue
 id=z.kind+(run?1:0)
 x+=z.dx*a;y+=z.dy*a+542*a*a
 y=min(y,q.y+h*.34)
 }
 let hurt=1-E(0,.114,T-hit),tilt=a<0?z.s*(hurt*.25+.048*sin(step*6)+(wall?.2*sin(T*11):0)):z.spin*a
 let w=fl?h*1.23:h*I[id].width/I[id].height,ax=meta._ax[id]??.53
 if(z.dig){if((x-sim.bore(z.s,T))*z.s<0)continue;clip(z.s===1?1472:-370,635,z.s===1?1000:630,107)}
 if(!fl&&a<0)dot(x,y,h*.32,'#170d1970',null,0,4.9)
 push(x,y-h*.48,tilt,z.s,1)
 if(a>=0)alpha(1-E(z.pow?.43:.17,z.pow?.97:.463,a))
 let bounce=(fl?0:-abs(sin(step*TAU))*2.5)
 c.drawImage(I[id],-ax*w,-h*.52+bounce,w,h)
 if(hurt>0&&a<0)glow(0,-h*.14,h*.48,'#ffac46',hurt*.58)
 pop();if(z.dig)pop()
 }}

function trail(x,y,u,v,w,co,core='#fffbdd'){
 line(x,y,u,v,'#45201d',w+2);line(x,y,u,v,co,w);line(x,y,u,v,core,w*.47)
}
function blast(x,y,t,r){
 if(t<0||t>1.39)return
 let w=r*(.5+1.43*E(0,.24,t)+.48*E(.2,1.1,t))
 if(t<.17){glow(x,y,r*1.7,'#ffaa1a',1-t/.17);dot(x,y,r*1.2*E(-.05,.16,t),null,'#fff2ac',4*(1-t/.17))}
 let p=t<.08?0:t<.2?1:t<.33?2:3
 if(p<3)spr('ex'+p,x,y-t*55,w,w,t*.77,1)
 if(t>.03)for(let j=0;j<4;j++){let a=sin(j*14)+j,t1=t-.039*j,X=x+r*cos(a)*(.17+t1*.33),Y=y-r*(.17+sin(a)*.23+t1*.75)
 spr('sm1',X,Y,r*(.55+t1*.63),0,a+t1,.84*E(0,.2,t1)*(1-E(.21,1.13,t1)))}
 if(t>.05)spr('ex3',x,y-t*72,w*1.1,w*1.1,t,.75*E(.05,.23,t)*(1-E(.21,.93,t)))
 if(t<.42)spr('ex'+(p===3?2:p),x,y-t*64,w*.88,w*.88,-t,.87*(1-E(.23,.42,t)))
}
function projectiles(){
 for(let p of sim.shots){
 let q=(T-p.t)/(p.at-p.t)
 if(q<0||T>p.at+.02)continue
 const at=a=>[mix(p.x,p.X,a),mix(p.y,p.Y,a)-p.arc*4*a*(1-a)]
 q=min(1,q)
 let [x,y]=at(q),[u,v]=at(max(0,q-.017/(p.at-p.t)))
 if(p.arc){
 for(let j=0;j<12;j++){let s=q-j*.021;if(s<0)break;let [x,y]=at(s);spr('sm1',x,y,9+j*2.6,0,j,.56-j*.046)}
 push(x,y,atan2(y-v,x-u));flash(-14,0,PI,.38+.12*sin(T*83));metal(-15,-5,23,10,'#919580');poly([8,-5,17,0,8,5],'#fab22c',K,1.4);pop()
 }else trail(x,y,u,v,p.mode==='heavy'?5.3:3.3,p.mode==='flak'?'#67ddff':'#ffa712')
 }
 for(let p of sim.fx){
 let q=T-p.t
 if(q<0||q>1.37)continue
 let {x,y,s,r,k}=p
 if(p.type==='blast'){blast(x,y,q,r*.75);continue}
 if(q>.49)continue
 let dark=p.type==='chip'
 if(!dark&&q>.142)continue
 if(!dark&&q<.058)spr('ex0',x,y,47,45,q*6)
 let dt=dark?.49:.146
 push(x,y,0,s,1);alpha(1-E(dt*.43,dt,q))
 for(let i=0;i<(dark?10:6);i++){
 let j=i*3+k*29,v=(rand(j+1)-.35)*435,w=(rand(j+2)-.8)*457,dx=q*v,dy=q*w+525*q*q
 if(dark){let u=3+rand(j+3)*5;poly([dx-u,dy,dx-2,dy-u,dx+u,dy+.7,dx+u*.5,dy+u*.6],['#25222b','#39333b','#32242c','#6c5446'][i%4],K,.7)}
 else line(dx,dy,dx+v*.045,dy+w*.045,i%2?'#ffda43':'#fffeda',2.6)
 }
 pop()
 }
}
function makeDome(){
 dome=cache(1480,343,()=>{
 push(740,331)
 c.beginPath();c.ellipse(0,0,712,307,0,PI,TAU);c.closePath();paint(vert(-306,306,'#7aeeff58','#88dfff24','#63bcff11'));c.clip()
 for(let i=-28;i<=28;i++)for(let j=-11;j<=0;j++){
 let x=i*26,y=j*30+(i%2)*15,p=[]
 for(let a=0;a<6;a++)p.push(x+17*cos(a*PI/3),y+17*sin(a*PI/3))
 poly(p,null,'#ddffff52',1.4)}
 pop()
 c.beginPath();c.ellipse(740,331,712,307,0,PI,TAU);paint(null,'#58deff98',12);paint(null,'#efffff',3)
 })
}
function shield(){
 let k=E(6.78,7.84)-E(21.99,22.35)+E(28.14,29.51)
 if(k>0){push(920,405,0,1,k);alpha(min(1,k*3)*(.87+.1*sin(T*4)));c.drawImage(dome,-740,-331);pop()}
 if(T>21.35&&T<23.1){
 let q=E(21.35,22.15);glow(1610,320,157,'#5cefff',q*(1-E(22.1,22.5)))
 if(T<22.13)for(let i=0;i<7;i++){let p=[1615,320];for(let j=1;j<=10*q;j++)p.push(1615-18*j*rand(i+593),320+(rand(i+183)-.63)*j*49+16*sin(i+j*9))
 pathL(p,'#3aaced',7);pathL(p,'#fff',2.4)}
 for(let i=0;i<103;i++){let f=T-21.94-.27*rand(i*32+8);if(f<0||f>.72)continue
 let a=rand(i+54)*PI,X=920+710*cos(a)-f*284*rand(i*4),Y=405-307*sin(a)+526*f*f-172*f
 push(X,Y,f*i);alpha(1-f/.72);poly([-7,-18,15,0,-11,10],'#8cecff91','#e7ffff',1.8);pop()}
 }}
function railAction(){
 let a=.057,k=0,energy=0
 for(let start of sim.rails){
 let q=T-start
 if(q>-.88&&q<1.1){energy=E(-.88,-.09,q)*(1-E(.03,.26,q));k+=25*E(-.02,.035,q)*(1-E(.043,.45,q))}
 }
 a=(a-.284*E(18.68,19.87)+.26*E(27.2,28.7))*E(6.1,7.24)
 rail(1316,342,a,k)
 let x=1316+(163-k)*cos(a),y=342+(163-k)*sin(a)
 if(energy>0){glow(x,y,89*energy,'#22ddff',.89);dot(x,y,14*energy,'#ffffff','#39efff',2);for(let i=0;i<16;i++){let q=(T*3+i/16)%1,u=86*(1-q)*energy;dot(x+cos(i*9)*u,y+sin(i*9)*u,2+q*1.76,'#eaffff')}}
 for(let start of sim.rails){
 let q=T-start
 if(q<0||q>.289)continue
 let b=start>18,[X,Y]=b?sim.boss(T):[2240,395],u=E(-.005,.051,q)
 push();alpha(1-E(.079,.289,q));for(let [w,col] of [[47,'#32deff47'],[29,'#30edff87'],[19,'#009fff'],[13,'#75feff'],[7,'#fff']])line(x,y,mix(x,X,u),mix(y,Y,u),col,w*(1-E(.07,.308,q))+.5)
 for(let j=0;j<2;j++){let p=[x,y];for(let i=1;i<=22;i++){let a=i/22*u;p.push(mix(x,X,a),mix(y,Y,a)+sin(a*PI)*sin(i*7+F*2+j*9)*22)}pathL(p,'#5efaff',3);pathL(p,'#fff',1.4)}
 spr('ex0',x,y,130,123,q*5);pop()
 }}
function siloAction(){
 let time=T-25.13
 let [x,y,angle]=sim.rocketPos(T)
 if(T<sim.boom+.51){
 if(time>-.08)for(let i=0;i<42;i++){let u=T-i*.012;if(u<25.05)break;if(u>sim.boom)continue
 let [X,Y,A]=sim.rocketPos(u)
 spr(i%4?'sm0':'sm1',X-95*cos(A)+7*sin(i+F),Y-95*sin(A)+7*cos(i*9),48+i*2.6,0,i+T,(1-i/42)*.71)}
 push(x,y,angle);alpha(1-E(sim.boom,sim.boom+.044));if(time>-.1){glow(-107,0,101,'#ff881a',.85);flash(-90,0,PI,2.2+.24*cos(T*42))}
 poly([-68,-26,-109,-46,-100,-12,-84,0,-100,14,-109,46,-68,26],'#ce3427',K,3)
 box(-91,-22,36,44,vert(-22,44,'#2c2932','#949398','#34313c'),K,2)
 box(-81,-25,153,50,vert(-25,50,'#636479','#f8f8f1','#d8e3e5','#747785'),K,3,4)
 for(let X of [-62,24])box(X,-25,12,50,'#c42d22',K,1.5)
 poly([69,-25,88,-19,117,0,90,19,69,25],vert(-25,50,'#95291d','#fc7052','#bc2721','#7a221c'),K,3)
 label('15',-14,-1,22,K,null);pop()
 }
 let u=E(23.9,24.96);for(let s of [-1,1]){let x=326+54*u*s+(s<0?-60:0);metal(x,402,60,15);stripe(x,406,60,7)}
 if(T>24.85&&T<26.5)for(let i=0;i<13;i++){let q=(T*1.2+i/13)%1;spr('sm0',326+(i%2?1:-1)*q*113,405-69*q,46+q*119,0,i+q,.65*(1-q)*E(24.85,25.25)*(1-E(25.63,26.5)))}
}

function limb(n,j1,j2,P,Q){
 let m=meta[n],a=atan2(Q[1]-P[1],Q[0]-P[0]),b=atan2(j2[1]-j1[1],j2[0]-j1[0])
 let len=hypot(...[Q[0]-P[0],Q[1]-P[1]]),s=len/hypot(j2[0]-j1[0],j2[1]-j1[1])
 push(...P,a,s,-s);c.rotate(-b);c.drawImage(I[n],m[0]-j1[0],m[1]-j1[1]);pop()
}
function crusher(){
 if(T<16.25)return
 let t=T-sim.boom,X=sim.bossX(T),j=sin(T*46)*1.9,collapse=E(0,.87,t)
 let hit=E(20.39,21.38),raise=E(19.27,20.45)
 let rx=mix(X-243,1689,hit)-58*E(22.09,22.8)+87*E(24.18,24.47)-53*E(24.74,25.89)
 let ry=193+22*sin(T*3)*(1-raise)-98*raise+218*hit+5*sin(T*31)*hit-77*E(24.2,24.6)+69*E(24.61,25.33)
 let P=[X+12,185+j+collapse*105],R=[rx,ry]
 let dx=rx-P[0],dy=ry-P[1],d=hypot(dx,dy),a=atan2(dy,dx)+Math.acos(min(.99,(d*d+234**2-204**2)/(2*d*234))),Q=[P[0]+234*cos(a),P[1]+234*sin(a)]
 dot(X,405,224,'#170e1b94',null,0,15)
 for(let i=0;i<12;i++){let q=(T*1.7+i/12)%1
 spr('sm1',X+108+q*63,142-q*196,24+q*111,0,q+i,.65*(1-q)*(1-collapse))
 if(T<21.24)spr('sm0',X+121+112*q,393-q*42,53+92*q,0,i+q,.41*(1-q))}
 spr('etrack',X,344,364,128)
 for(let i=0;i<12;i++){let x=X-140+((i*24-X%24+24)%288);line(x,394,x+2,403,'#463128',5)}
 if(t<0){
 limb('eboom',[735,211],[958,205],P,Q);limb('estick',[1092,215],[1310,212],Q,R)
 dot(...Q,21,'#ab7834',K,3);bolt(...Q,11)
 }else{
 let f=E(0,.8,t)
 spr('eboom',X+38+97*f,92+302*f-138*sin(f*PI),302,94,-.4+t*7*(1-E(.32,1,t)),1-f)
 spr('estick',X-166,85+308*f,262,79,.21+t*6,1-f)
 }
 let tx=X-22+collapse*15,ty=177+j*(1-collapse)+collapse*113
 push(tx,ty,.031*sin(T*11)*(1-collapse)-.26*collapse)
 spr('ebody',0,0,361,276)
 for(let x of [-133,-81]){dot(x,5,9,t<0?'#ffe990':'#25151b');glow(x,5,34,'#ff391b',t<0?.96:0)}
 if(T>24.21){pathL([-114,10,-119,-22,-94,-30,-99,-66,-77,-100],K,5);pathL([-114,10,-119,-22,-94,-30,-99,-66,-77,-100],'#ffb325',2)}
 pop()
 if(t>=0){rx=1665+165*E(0,1.36,t);ry=307-166*sin(PI*E(0,.78,t)) +20*E(0,.78,t)-39*sin(PI*E(.78,1.22,t))}
 spr('esaw',rx,ry,166,166,t>=0?-sim.boom*17-17*(min(t,1.5)-min(t,1.5)**2/3):-T*17)
 if(T>21.32&&T<22.24)sparks(rx-77,ry,T,39,1.45,true,-.71)
 if(T>22.5&&T<26.6&&(T<24.28||T>25.3))sparks(rx-55,ry+42,T,19,.94,false,-.62)
 if(t>=0){
 if(t<.26)blast(...sim.nose(),t,128)
 for(let i=0;i<8;i++)blast(X-123+rand(i+4)*232,148+rand(i+91)*171,t-i*.073,i?135:233)
 for(let i=0;i<44;i++){let q=t-.17*rand(i+7);if(q<0||q>1.36)continue
 let x=X-110+q*(rand(i+733)-.5)*845,y=min(398,178-q*rand(i+121)*736+650*q*q)
 push(x,y,q*i);alpha(1-E(.79,1.36,q));metal(-11,-6,13+rand(i+77)*28,8+rand(i+200)*13,['#625c5e','#582e19','#cd8737'][i%3]);pop()}
 for(let i=0;i<23;i++){let q=(t*1.23+i/23)%1;spr('sm1',X-123+rand(i+3)*197+q*25,295-182*q,62+q*113,0,i+q,.76*(1-q))}
 }
}
function HUD(){
 push(24,23);box(1,4,410,81,'#1c254168',null,0,15);box(0,0,411,80,vert(0,80,'#263953','#101931'),'#0d1c30',3,14)
 box(0,0,91,80,vert(0,80,'#ffe46d','#ffb417'),K,3,13)
 label('LEVEL',45,16,18,K,null);label('15',45,51,47,'#fff',K,6)
 label('SIEGE RAILGUN',108,25,27,'#fff',K,3,'left')
 for(let i=0;i<3;i++)flagsign(['vn','jp','de'][i],108+i*35,49,29,19)
 label('25 COUNTRIES',224,58,18,'#b9eaff',null,0,'left')
 pop()
 push(1687,23);box(1,4,207,58,'#1a234659',null,0,12);box(0,0,207,58,'#122039','#a6f579',2.7,11)
 label('KILLS',18,29,21,'#abff78',K,3,'left')
 label(String(sim.counts[F]),185,29,35,'#fff',K,3,'right');pop()
 if(T>28.51){
 let k=E(28.51,28.83);push(959,110-35*(1-k),-.038,k+.09*sin(k*PI));box(-186,-36,372,77,'#123727',K,4,11);box(-183,-39,366,72,vert(-39,72,'#6ed461','#1b9c59'),K,3,10)
 label('BASE SECURED',0,-3,42,'#fff',K,5);pop()}
}
function quake(){
 let a=0
 for(let [t,r] of [[2.43,1.6],[4.77,2.1],[5.59,2.5],[21.36,4.9],[22.1,6.5],[25.22,3.1],[27.18,13],[27.52,7],...sim.rails.map(t=>[t,4.5])]){
 if(T>t&&T<t+.63)a+=r*exp(-(T-t)*7)}
 c.translate(a*sin(137*T),a*cos(104*T))
}

function upgrades(){
 // A protected crosswalk in front of the silo. It retracts for launch.
 let cat=E(10.47,11.23)-E(23.55,24.34)
 if(cat>.01){
 let x=408-151*cat;metal(x,721,411-x,14);stripe(x+1,724,408-x,7)
 for(let j=x;j<400;j+=23)line(j,708,j,720,K,2)
 line(x,709,408,709,'#464a56',3)
 }
 if(T>=10.2&&T<12.24){let X=420-142*E(10.98,12.24);body('mx',X,722,18,-1,2,.9);speak(X,675,'ON IT!',10.77,11.59)}
 if(T>11.75){
 metal(259,658,28,70,'#4b4d58');metal(252,649,40,13);stripe(253,650,38,7)
 dot(271,670,4,'#66f386',K,1.6);box(256,681,31,23,K)
 }
 if(T>4.88){
 let p=E(4.88,6.54)
 push();alpha(p)
 let link=[1468,706,1468,562,1381,562,1381,521,1381,428,1348,407]
 pathL(link,K,10);pathL(link,'#36516d',6)
 for(let j=0;j<4;j++){
 let [x,y]=[[1468,706],[1468,562],[1381,562],[1381,521]][j];bolt(x,y,4)
 }
 for(let i=0;i<5;i++){let k=(T*.82+i/5)%1;for(let j=0;j<10;j+=2){let x=link[j],y=link[j+1],u=link[j+2],v=link[j+3],f=k*5-j/2;if(f<0||f>1)continue;let X=mix(x,u,f),Y=mix(y,v,f);dot(X,Y,3,cyan);glow(X,Y,8,'#27dfff',.6)}}
 metal(1287,473,58,39,'#344d5a');let r=sim.rails.reduce((a,t)=>T>t?t:a,5.55)
 for(let j=0;j<6;j++)box(1291+j*8.6,479,6,26,T-r>(j+1)*.29?'#6dfdba':'#142331')
 pop()
 }
 for(let n of ['ca','au','us','fr','mx','ng','br']){
 let g=sim.guns.find(v=>v.id===n)
 for(let j=sim.shots.length-1;j>=0;j--){let v=sim.shots[j],q=T-v.t;if(q<0||v.id!==n)continue;if(q>.38)break
 let z=g.x-g.d*(q*102+4),y=g.y-q*(204+40*rand(v.k))+772*q*q
 if((g.mode==='mine'?722:405)<y)continue
 push(z,y,q*24);metal(-4,-2,9,4,'#fda822','#fff6a1','#733926',1.1,0);pop()}
 }
 if(T>23.14&&T<24.82)speak(335,329,'LAUNCH!',23.14,24.82)
 if(T>24.1&&T<25.4)for(let x of [272,379])glow(x,401,28,'#ff3835',.65+.32*cos(21*T))
 if(T>28.4)for(let i=0;i<97;i++){let j=T-28.39-rand(i+79)*.35;if(j<0)continue
 let x=960+(i%2?1:-1)*(219-j*rand(i+971)*650),y=295-j*(300+rand(i+4)*327)+358*j*j
 push(x,y,j*i);alpha(1-E(29.4,30));box(-5,-2,10,5,['#ffb300','#e84844','#0fbeae','#2f9ae4'][i%4]);pop()}
}

const settings={speech:true,hud:true}
function context(target,t,fn){
 const prev=c,time=T;c=target;T=t;c.save()
 try{init();fn()}finally{c.restore();c=prev;T=time}
}
return {settings,pilot:t=>draw(max(0,min(1799,floor(t*60+1e-6)))),get sim(){return sim},
 context,art:{push,pop,alpha,clip,box,dot,line,poly,wire,pathL,vert,grad,hor,metal,bolt,stripe,beam,room,crate,rack,lamp,cell,pipe,monitor,fan,ladder,body,speak,glow,sparks,truss,rail,blast,label,flagsign,pole,spr,flash,trail,sky,clouds,world,rand}}
}
