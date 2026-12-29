import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease as E,mix as M,clamp,at,end,rect as R,dot as D,oval as O,poly as P,line as L,curve as C,arc as A,ring as G,grad as gr,glow,screw as bolt,flag,spark,star,txt as tx,seed,fabric} from '../art.mjs'
import {teams} from '../levels.mjs'
import {stamp} from '../actors.mjs'
import {crate} from '../map.mjs'
import {hit,smash,bounce} from './action.mjs'
const coal='#272a30',iron='#636765',wheat='#ded397',sage='#7c8056',tan='#a29579',amber='#e5b345'
export function stripes(x,y,w,h){
 R(x,y,w,h,coal,ink,1)
 c.save();c.clip()
 for(let k=0;k<w+h;k+=13)L([x+k,y,x+k-h*.75,y+h],amber,6)
 end()
}
function hatch(x,y,w,h){
 R(x,y,w,h,'#343736',ink,1)
 for(let k=3;k<h;k+=5)L([x+2,y+k,x+w-3,y+k],'#8c8972',2)
}
function bags(x,y,n,r=0){
 at(x,y,r)
 for(let i=0;i<n;i++){
 at(0,i*24,sin(i)*.07)
 R(-7,-8,25,32,'#21192760',null,7)
 R(-12,-12,24,26,i%2?'#ac9464':'#b59b70',ink,6,2.5)
 L([-8,6,-8,-6,-3,-9,4,-9],wheat,2)
 L([6,-5,5,4,8,8],'#594433',1.4);end()}end()
}
function beacon(x,y,t,r=1){
 D(x,y,8,coal);D(x,y,4.8,'#e84536','#581828')
 if(sin(11*t+x*.01)>.08){glow(x,y,47*r,'#ff3024',.9);D(x,y,3,'#ffe5bc',null)}
}
function post(s){
 const rng=seed(56+s)
 O(9,16,120,104,'#27162362',null)
 for(let j=0;j<18;j++){let a=tau*j/18;at(cos(a)*99,sin(a)*89,a);R(-10,-15,23,32,'#796957',ink,5);L([-6,-9,-7,9],'#c6b895',3);end()}
 const shield=[-106,-39,-79,-77,50,-85,90,-49,90,53,51,85,-70,76,-106,43]
 at(4,15);P(shield,'#47423a',ink,4);end()
 P(shield,gr(90,-42,-92,20,'#787765','#aca489','#857e67'),ink,4)
 c.save();c.clip()
 for(let i=0;i<18;i++){at(175*(rng()-.5),180*(rng()-.5),rng()*6);P([-23,-8,-17,-22,16,-23,29,-2,5,1,-2,14,-21,18],i%2?'#5d623e75':'#59544478',null);end()}
 for(let j=0;j<550;j++)D(rng()*207-111,rng()*166-84,rng()*1.45,rng()<.5?'#fff6cd36':'#1613265c',null)
 end()
 L([-102,-40,-76,-73,48,-80,85,-47],'#dad3af',4)
 for(let j of [-1,1]){
 at(0,j*55);R(-66,-8,107,16,coal,ink,5)
 for(let k=-58;k<42;k+=23)L([k,-7,k,7],'#aa916c',4)
 end()}
 R(-98,-34,19,71,coal,ink,4);R(-95,-27,4,57,'#f5cc78',null)
 hatch(52,-16,25,36);stripes(49,-52,24,16)
 at(-8,0);G(12,46,'#747260',ink,3);D(0,0,37,coal,ink,3)
 for(let i=0;i<12;i++)bolt(40*cos(tau*i/12),40*sin(tau*i/12),2.4)
 end()
 for(let j of [-1,1]){L([76,24*j,105,49*j],ink,2);D(105,49*j,3,gold);bolt(-63,29*j)}
}
function shed(x,y,k){
 at(x,y)
 R(-119,-73,271,181,'#221c268a',null,11)
 R(-133,-91,266,182,'#45433e',ink,7,4)
 R(-130,-88,258,161,gr(-121,0,125,0,'#7a795e','#979775','#6a7058'),ink,4)
 for(let i=-117;i<121;i+=9)L([i,-84,i,67],'#494c3ec4',2)
 R(-112,-75,221,137,'#756f6038','#d7c6a4',3,1.5)
 for(let j of [-1,1]){
 R(-132,37*j-20,15,46,coal,ink,1)
 stripes(-125,37*j-14,9,27)
 hatch(77,42*j-18,31,36);hatch(-95,46*j-12,49,20)
 }
 R(-59,-50,122,75,'#3d3a36',ink,5);R(-54,-46,112,64,'#282a27',iron,2)
 if(k===0){R(-12,-38,24,51,'#ece3c3',null);R(-28,-25,57,24,'#ece3c3',null)}
 else{for(let j=-1;j<=1;j++)L([j*26-9,10,j*26,-25,j*26+9,10],'#caba91',6)}
 tx(['FIELD RESCUE','MOTOR POOL','WEST HQ'][k],0,46,19,'#f2dcb1','center','Barlow Condensed',4)
 for(let j=0;j<4;j++){R(-118+j*65,75,38,12,'#33302d',ink,2);R(-115+j*65,77,19,3,'#f5d79a',null)}
 R(112,-67,31,44,'#575851',ink,5);D(128,-46,11,'#cfc8a0');end()
}
function silo(x,y){
 at(x,y);D(7,9,54,'#20162483',null);G(12,53,'#555844',ink,3);D(0,0,44,'#b2a47c')
 D(0,0,38,'#776e54','#37312c',2)
 for(let i=-2;i<=2;i++)L([-29,i*10,28,i*10],'#a3936b',3)
 R(-18,-17,35,34,'#555947',ink,4);bolt(1,0,10);end()
}
export function terrain(make,im){
 const cv=make(2660,1590);setContext(cv.getContext('2d'))
 c.drawImage(im,30,655,2660,1590,0,0,2660,1590)
 at(1360,795)
 let rng=seed(111)
 // Layered aprons, shaded motor bays, reinforced berms and the two-circuit gate.
 for(let s of [-1,1]){
 at(0,0,0,1,s)
 P([40,109,1020,109,1080,218,1080,530,18,530,-42,443,-42,220],'#797463','#3c3830',4)
 for(let i=0;i<15;i++)for(let j=0;j<6;j++){
 let x=40+i*67,y=116+j*68
 R(x,y,66,66,i%3?'#817964':'#757365','#605d51',2,1);L([x+1,y+58,x+1,y+1,x+63,y+1],'#b1a98c',1)
 if(rng()<.24)L([x+6,y,x+21,y+14,x+17,y+33,x+29,y+36],'#473e36',1)}
 for(let i=0;i<5;i++){
 let x=227+i*158
 R(x-67,128,137,114,'#413f3c52','#c6b384',3,3)
 stripes(x-66,234,136,8)}
 for(let y of [74,108,171,224,278,312,410,445])for(let j=0;j<68;j++)L([j*11,y+4,j*11+4,y+1],'#201a244a',5)
 for(let i=0;i<2700;i++){
 let x=rng()*1650-640,y=rng()*520
 D(x,y,rng()*2.2,rng()<.5?'#2f242749':'#f4d8922f',null)}
 for(let j=0;j<21;j++){
 let x=j*56-80
 R(x,504,57,42,'#443e36',ink,2);R(x-3,496,58,35,'#88846b',ink,4)
 R(x+3,502,45,9,'#b0a485',null);R(x+13,517,27,9,'#383732',ink)
 }
 for(let j=0;j<10;j++){
 let y=126+39*j
 R(-51,y,95,42,'#302f2c',ink,2);R(-63,y-8,90,41,'#767361',ink,4)
 L([-58,y+27,-58,y-4,21,y-4],'#bdb18e',4)
 R(-44,y+2,53,20,'#4c4a40',ink,4);L([-42,y+15,-4,y+15],'#ada381',3)
 }
 bags(-82,124,15);bags(-126,111,9,.08);bags(-123,110,8,PI*.5)
 for(let j=0;j<9;j++){
 let y=147+j*40
 L([-182,y-40,-177,y+2],'#282329',3)
 for(let m=0;m<4;m++)O(-180,y-m*10,12,10,null,'#352c2a',1.6,-.36)
 }
 for(let j=0;j<5;j++)for(let u=0;u<2;u++){
 let x=-339-89*u,y=157+j*76+21*u;at(x,y,rng())
 D(0,3,32,'#54402f',ink);D(0,0,27,'#30202a');A(0,0,29,1,4.5,'#af8853',2)
 for(let n=0;n<6;n++){at(26*rng()-13,27*rng()-13,rng()-.5);P([-4,8,1,-13,5,8],tan);L([-1,5,1,-8],wheat,1.5);end()}end()}
 end()
 for(let i=0;i<9;i++)crate(158+(i%3)*38,s*(375+Math.floor(i/3)*38),.1*sin(i),.95)
 for(let i=0;i<4;i++)crate(725+39*i,s*133,-.07,.94)
 shed(837,s*353,s>0?0:1);silo(631,s*418);silo(636,s*306)
 at(10,s*340);post(s);end()
 for(let x of [-144,350,650]){
 let y=s*125
 at(x,y);R(-5,-24,10,48,iron,ink,2);D(0,0,9,coal);R(-8,-17,16,29,cream,ink,3);end()}
 for(let i=0;i<22;i++){
 let x=-246-rng()*780,y=(26+434*rng())*s
 at(x,y,6*rng());O(0,3,16+rng()*25,13+rng()*16,'#23142143',null)
 for(let j=0;j<19;j++)D(rng()*61-30,rng()*50-25,rng()*4,'#25152042',null);end()}
 }
 // Maintenance floor, pad markings and the intact inner checkpoints.
 for(let j=0;j<2;j++){let y=j?352:-352;at(416,y)
 D(0,0,127,'#595b4f',ink,3);D(0,0,108,null,'#c0b58e',5)
 for(let a=0;a<16;a++)A(0,0,119,a*PI/8,a*PI/8+.21,'#d7ac66',6)
 tx('H',0,0,132,'#c5b690','center');end()}
 for(let i=0;i<2;i++)for(let j=0;j<8;j++){
 let x=277+80*i,y=71*(i?1:-1);L([x+j*10,y,x+j*10+9,y],'#efe3a3',2)}
 for(let j of [-1,1]){
 at(984,j*169);post(j);end()
 for(let i=0;i<7;i++)crate(924+42*(i%3),j*(380+floor(i/3)*34),.1*sin(4*i),.95)
 }
 for(let x of [-238,119,530])for(let j of [-1,1]){
 at(x,j*198,.17);O(0,0,35,20,'#39282a51',null)
 for(let a=0;a<2;a++){L([-19,-15,18,15],ink,11);L([-19,-15,18,15],'#65665e',7);c.rotate(PI/2)}bolt(0,0,5);end()}
 end();return cv
}
export function defenses(t){
 for(let s of [-1,1]){
 at(2,s*340,PI+s*.12+sin(t*.9)*.22)
 for(let j of [-1,1]){R(1,12*j-6,90,12,'#686a60',ink,2);R(73,j*12-8,20,16,'#303036',ink,2);L([16,j*12-2,71,j*12-2],'#c5b995',2)}
 G(8,33,'#787652',ink,3);R(-18,-15,32,30,iron,ink,3);at(-1,0,PI-s*.12-sin(t*.9)*.22);flag(s<0?'GB':'US',0,0,30);end();end()
 beacon(88,s*300,t);beacon(95,s*393,t)
 for(let x of [-144,350,650])glow(x,s*125,79,'#ffeaaa',.48)
 for(let x of [250,459,683,870]){glow(x,s*490,54,'#ffad34',.32);D(x,s*490,4,'#fff0c3')}
 }
 // Front gate leaves are individual pieces. The upper checkpoint becomes a permanent crater.
 for(let j=0;j<10;j++){
 let p=E(t,hit,hit+.24+.23*(j%4)),a=j*61.7
 at(-10+p*(48+99*sin(a)+47),-114+26*j+p*77*cos(a),p*(j-5)*1.69,1-p*.41)
 R(-28,-14,60,29,p>.95?'#4f453c':'#8c8b79',ink,4,3);stripes(-25,-10,26,20)
 R(5,-11,16,22,'#4e5148',ink,2);bolt(13,1,4);end()}
 for(let j of [-1,1]){
 if(j<0&&t>=smash){
 at(-13,-193);D(0,0,82,'#241c20a1',null);for(let k=0;k<19;k++){
 let p=E(t,smash,smash+.35+.03*k)
 at((49+62*p)*sin(k*4),p*93*cos(k*4),p*k*.9);R(-15,-13,37,22,k%3?'#51453c':'#79684e',ink,2);end()}end();continue}
 at(-8,j*184)
 D(5,6,69,'#33292e',ink,3);G(8,68,'#8a816d',ink,3);G(8,54,iron)
 for(let k=0;k<8;k++){let a=k*PI/4;bolt(55*cos(a),55*sin(a),3)}
 R(-41,-23,80,46,'#38383a',ink,7);hatch(-34,-18,18,36);flag(j<0?'JP':'VN',9,0,43)
 beacon(-12,43,t);beacon(-12,-43,t);end()}
 let built=E(t,20.65,24.75)
 if(built){
 for(let s of [-1,1]){at(67,s*104,0,min(1,built*2))
 D(0,0,44,'#1417247b',null);G(8,40,'#4a5659',ink,3);G(8,35,'#7b8481',ink)
 at(0,0,t*3);for(let i=0;i<4;i++){c.rotate(PI/2);R(-7,-34,14,14,'#eab958',ink,3)}end()
 glow(0,0,48,'#43f7ec',.9);D(0,0,17,'#78f3e1');D(0,0,10,'#dffff6');end()}
 let b=E(t,22,24.8)
 for(let s of [-1,1])for(let j=0;j<4;j++){
 let p=clamp(b*5-j)
 if(!p)continue
 at(68+(1-p)*168,s*(12+22*j),0,p)
 R(-18,-11,36,22,'#43565b',ink,3);R(-15,-9,9,18,'#72efe8',ink,2);stripes(-2,-6,14,12);end()}
 if(t>=24.45){
 let q=E(t,24.45,25),col='#83ffeb'
 at(49,0,0,1,q||.001)
 P([-10,-108,-2,-108,-2,108,-10,108,-52,0],gr(-49,0,-3,0,'#29f6e503','#29f6e580'),col,2)
 for(let j=0;j<16;j++){let y=j*13-104;L([-11-42*(1-abs(y)/104),y,-5,y],col,1.2)}
 end()}
 }
}
