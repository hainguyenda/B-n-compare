import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt,seed,fabric} from './art.mjs'
import {river,gates} from './levels.mjs'
// This map can be baked once with the supplied headless build script.
export const W=4000,H=2900
export function crate(x,y,a=0,r=1,col='#96734a'){
 at(x,y,a,r);rect(-14,-12,34,33,'#231e2266',null,5)
 rect(-17,-17,34,34,col,ink,3);rect(-12,-12,24,24,'#342e3033','#403233',1,1)
 for(let i of [-1,1]){line([-11,i*11,11,-i*11],ink,4);line([-11,i*11,11,-i*11],'#cfa571',2)}
 for(let k of [-13,13])line([k,-16,k,16],'#e2b775',2)
 end()
}
export function bag(x,y,a=0,k=1){
 at(x,y,a,k)
 oval(3,4,17,10,'#241e2466',null)
 rect(-15,-9,30,18,'#947858',ink,7,2)
 rect(-14,-8,26,13,'#ccb17c',null,6)
 curve([-12,-2,-4,-8,6,-6,11,-4],'#f6dfa7',1.6)
 line([-10,6,-7,3,6,4,11,2],'#705640',1)
 line([-12,-5,-8,-2],'#8e704d',1.2);line([7,-6,6,-3,9,-4],'#8e704d',1.1)
 end()
}
export function wreck(x,y,angle,type,paint){
 let long=type===2?99:type===1?61:49,w=type===2?33:26
 at(x,y,angle)
 rect(-long-4,-w+4,2*long+17,2*w+8,'#221e285c',null,14)
 for(let i of [-1,1])for(let j of [-1,1]){
 at(i*long*.62,j*w);rect(-12,-6,24,12,'#343036',ink,4);line([-7,2,6,2],'#685a54',2);end()}
 rect(-long,-w,2*long,2*w,'#453637',ink,6,3)
 rect(-long+2,-w+1,2*long-5,2*w-7,paint,ink,6)
 rect(-long+8,-w+4,2*long-18,2*w-14,'#242533',ink,6)
 for(let i=0;i<(type===2?8:3);i++){
 let u=(2*long-23)/(type===2?8:3)
 for(let j of [-1,1])rect(-long+11+i*u,-3+j*(w-10)-4,u-3,8,'#5e747c',ink,2,1.7)}
 rect(-long+18,-w+11,2*long-46,2*w-28,paint,ink,3)
 rect(long-24,-w+5,14,2*w-16,'#394854',ink,3)
 line([long-18,-w+6,long-21,-9,long-16,-5,long-19,4],'#a9c3bd',1.7)
 for(let j of [-1,1]){
 rect(long-5,j*(w-11)-6,5,8,'#f3ce87',ink,1,1)
 line([-long+4,j*(w-4)-2,long-7,j*(w-4)-2],'#f6d59999',1.8)}
 if(type===2){txt('RESCUE    17',-8,-2,17,'#ffecbc','center',undefined,2);rect(-62,-12,15,17,'#645a4d',ink,2)}
 else{oval(-12,-4,12,9,'#44313377',null);line([-23,-11,-16,-5,-14,-8,-3,3],ink,2)}
 end()
}
export function makeMap(ctx){
 setContext(ctx)
 const rng=seed(89127),rnd=a=>rng()*a,between=(a,b)=>a+rnd(b-a),int=a=>floor(rnd(a))
 const rndShape=(x,y,r,fill,stroke,n=9,w=2)=>{
 let p=[];for(let j=0;j<n;j++){let a=j*tau/n,d=r*(.71+rnd(.59));p.push(x+cos(a)*d,y+sin(a)*d)}poly(p,fill,stroke,w)}
 rect(0,0,W,H,grad(0,0,470,H,'#505540','#78784e','#967957','#707053','#615e4b'),null)
 for(let i=0;i<840;i++)glow(rnd(W),rnd(H),between(45,420),['#35383a','#b9a369','#656d42','#806846','#373f32'][int(5)],.09+rnd(.32))
 for(let j=0;j<980;j++){
 let x=rnd(W),y=rnd(H),r=24+rnd(151)
 rndShape(x,y,r,['#e2ac7847','#54353146','#c6c57346','#89834a42','#7750385a'][int(5)],'#59363630',15,1.8)
}
 for(let j=0;j<18000;j++){
 let x=rnd(W),y=rnd(H),r=2+rnd(40)
 oval(x,y,r,r*.52,j%2?'#2f282a0d':'#ffe6b40c',null,0,rnd(4))}
 // Patrol paths and the marshalling yard.
 for(let p of [[1100,1220,1450,1250,1700,1220,2240,1220,2500,1240,2910,1120],[1460,1640,1650,1680,1790,1830,2180,1810,2475,1660,2710,1670],[1780,960,1790,1690],[2220,970,2240,2010]]){
 for(let [w,col] of [[144,'#765d4544'],[113,'#ae8c6050'],[92,'#c69c696b']])line(p,col,w)
 }
 function asphalt(len,v=false){
 for(let j of [-1,1])for(let k=0;k<len;k+=23){
 let y=j*(125+between(-8,12));oval(k,y,42,20,'#503e3b26',null);oval(k,y,31,15,'#cca57a29',null)}
 rect(-4,-110,len+8,220,'#67594f','#373038',2,4)
 rect(-4,-101,len+8,202,grad(0,-105,0,105,'#756964','#aba39a','#99938d','#a39d90','#6a6562'),null)
 for(let j of [-1,1]){
 for(let x=0;x<len;x+=34){
 rect(x,104*j-4,33,8,rng()>.17?'#b4a795':'#887a6f','#373137',1.2,1.5)
 line([x+2,104*j-3,x+29,104*j-3],'#ece0c2aa',1.4)}
 line([0,j*90,len,j*90],'#e0d5b460',2)}
 for(let x=4;x<len;x+=80){rect(x,-2.6,40,5.2,'#edc569',null);rect(x+4,-1,4,2,'#9a805d',null)}
 for(let j=0;j<len/5;j++){
 let x=rnd(len),y=between(-99,99)
 oval(x,y,4+rnd(29),2+rnd(14),rng()<.4?'#fff8d70c':'#3a324016',null,0,rnd(6))
 if(j%10===0){
 let p=[x,y];for(let i=1;i<=6;i++)p.push(x+i*6+rnd(4),y+i*4+rnd(12));line(p,'#27212d88',1);line([p[4],p[5],x+20,y+4,x+15,y-11],'#27212d77',1.2)}
 }
 for(let i=0;i<23;i++){
 let x=rnd(len),y=between(-75,75)
 at(x,y,between(-.24,.24));for(let j of [-1,1])for(let k=0;k<38;k++)rect(k*6,j*18,3.3,9,'#2a242c24',null);end()}
 for(let i=0;i<len*2.1;i++)dot(rnd(len),between(-99,99),.6+rnd(2),i%2?'#fcf5bf28':'#21192730',null)
 }
 at(2000,0,PI/2);asphalt(H,true);end();at(0,1450);asphalt(W);end()
 // Raised, double-track freight line.
 at(0,1745)
 for(let i=0;i<W;i+=14){
 rect(i,-21+rnd(4),7,39,rng()>.5?'#79624c':'#695441','#322b2b',1,1)}
 for(let j of [-1,1]){line([0,j*12,W,j*12],'#312c30',6);line([0,j*12-1,W,j*12-1],'#b3aa93',2)}
 end()
 for(let i=0;i<14800;i++){
 let x=rnd(W),y=rnd(H)
 if(abs(x-2000)<117||abs(y-1450)<116||abs(y-1745)<25)continue
 if(i%3){
 let z=rnd(2)+.8
 for(let k=-1;k<2;k++)line([x,y,x+z*k*2,y-rnd(3)*z-2],'#25293549',1.4)
 line([x+1,y-1,x+2,y-z*2],'#ede29163',1.2)
 }else{
 let r=.5+rnd(4)
 oval(x+1,y+1,r,r*.74,'#352c2f8a',null);oval(x,y,r,r*.7,'#ad967666','#352c2f88',.7)
 }}
 const riverBand=(width,col)=>{
 let p=[];for(let x=-50;x<W+90;x+=9)p.push(x,river(x)+between(-3,3));line(p,col,width)}
 for(let z of [[320,'#544634'],[303,'#c6aa77'],[277,'#3f4550'],[268,'#8daba4'],[245,'#507377'],[208,'#3d646c'],[163,'#36565e']])riverBand(...z)
 for(let j=0;j<2100;j++){
 let x=rnd(W),y=river(x)+between(-126,126)
 line([x,y,x+rnd(23),y-2,x+25,y],j%2?'#ecf9e62d':'#141e2e2d',1+rnd(2))}
 function tree(x,y,s,bare){
 at(x,y,rnd(6),s)
 oval(8,11,49,44,'#211c294a',null)
 for(let k=0;k<6;k++){
 at(0,0,1.05*k)
 let p=[2,0,22,-7,31,1,39,4,58,-3]
 line(p,'#201f26',8);line(p,'#625039',4)
 line([31,0,33,17,44,23],'#201f26',4)
 if(!bare){
 let l=['#4c5b37','#59613c','#606941','#3e523a'][int(4)]
 rndShape(34,0,25,'#333c30','#24242a',13)
 rndShape(32,-3,22,l,'#2e3928',12,1.6)
 rndShape(36,-7,13,'#c3bd6a30',null)
 for(let z=0;z<6;z++)line([25+rnd(21),between(-13,14),32+rnd(15),between(-10,10)],'#2a322a66',1)}
 end()}
 if(!bare){
 rndShape(1,1,36,'#515e37','#303b27',15);rndShape(-4,-6,27,'#87934c72',null)
 for(let j=0;j<14;j++)oval(between(-20,22),between(-22,22),5,3,'#ebdc832b',null,0,rnd(4))}
 else dot(0,0,11,'#644c39')
 end()
 }
 for(let i=0;i<1200;i++){
 let x=rnd(W),y=rnd(H)
 if(abs(x-2000)<340||abs(y-1450)<432||abs(y-1745)<100||abs(y-river(x))<206)continue
 if(abs(x-2000)<730&&y>730&&y<2080)continue
 tree(x,y,between(.45,1.5),rng()<.16)
 }
 for(let i=0;i<130;i++){
 let x=rnd(W),y=rnd(H)
 if(abs(x-2000)<172||abs(y-1450)<155||abs(y-1745)<94||abs(y-river(x))<166||abs(x-2000)<710&&abs(y-1450)<635)continue
 tree(x,y,between(.37,.96),true)}
 for(let [x,y,a,k,col] of [
 [649,1284,-.15,2,'#bd853e'],[805,1629,.34,0,'#7d3930'],[1090,1237,.27,0,'#dad2ac'],[1140,1690,-.21,1,'#516056'],
 [3090,1607,.17,1,'#97472e'],[3385,1265,-.54,2,'#657578'],[2807,1258,.23,0,'#b08d55'],[2240,553,.89,0,'#7e6244'],
 [1825,722,-1.73,2,'#6b7160'],[2187,2550,1.72,1,'#93814b'],[1763,2013,.42,0,'#4d6168']
 ])wreck(x,y,a,k,col)
 for(let [X,Y,A] of gates){
 at(X,Y,A)
 for(let j of [-1,1]){
 for(let k=0;k<6;k++)bag(9,j*(84+k*28),PI/2+.07*sin(k))
 for(let k=0;k<3;k++)bag(-17-k*28,j*224,k*.08)
 for(let k=0;k<3;k++)bag(14-k*31,j*(79+2*sin(k)),.09*cos(k))
 for(let k=0;k<3;k++){
 at(349+k*69,j*114)
 rect(-31,-5,62,11,'#a49c89',ink,2)
 for(let l=0;l<3;l++)poly([-29+l*20,-4,-20+l*20,-4,-15+l*20,4,-24+l*20,4],'#3d3840',null)
 end()}
 for(let k=0;k<3;k++){
 let x=477+k*37,y=j*(147+rnd(23))
 at(x,y,.15*cos(k));line([-13,-10,12,10],ink,6);line([-14,10,12,-10],ink,7);line([-14,8,12,-12],'#8a7c63',3);screw(0,0);end()}
 for(let k=0;k<4;k++)crate(-120-rnd(120),j*(109+rnd(36)),rnd(.5),between(.66,.88))
 }
 end()}
 // Fallen power lines, utility markers and broken street furniture.
 for(let y of [1140,1827])for(let off of [150,2850]){
 for(let i=0;i<4;i++){
 let x=off+i*292,u=y+sin(2*i)*26
 if(i<3)for(let j of [-1,1])curve([x,u+j*12,x+96,u+j*12+27,x+212,y+39+j*12,x+292,y+sin(2*i+2)*26+j*12],'#201f28a6',2)
 rect(x-4,u-23,8,46,'#7b6046');dot(x,u,8,'#ab9472')
 for(let j of [-1,1])dot(x,u+j*13,4,'#a4a292')}}
 for(let j=0;j<165;j++){
 let x=rnd(W),y=1450+(rng()<.5?-1:1)*between(116,278)
 if(abs(x-2000)<864)continue
 if(j%7===0){dot(x,y,14,'#332f34');dot(x,y,7,'#766951');arc(x,y,10,-3.1,-1,'#827974',2)}
 else{at(x,y,rnd(6));rect(-5,-2,11+rnd(13),4,'#bb9977','#423939',1,1);end()}}
 for(let x of [1280,2720])for(let j of [-1,1]){
 at(x,1450+j*133);rect(-17,-11,34,22,'#343534',ink,4);rect(-14,-8,28,16,'#e8c983',ink,2)
 txt('17',0,1,16,ink,'center');end()}
 for(let x of [1510,2490]){
 for(let j of [-1,1]){at(x,1450+j*46);line([-19,-13,0,0,-19,13],'#f3dba799',4);line([-36,-13,-17,0,-36,13],'#f3dba799',4);end()}}
 // Rusting yard, utility lines, drainage and old wheel ruts.
 for(let j of [-1,1]){
 for(let k=0;k<5;k++){
 let X=1990+j*(213+k*296),y=1450+(k%2?1:-1)*319
 at(X,y,0)
 rect(-6,-39,12,78,'#6a5042');dot(0,0,10,'#937555')
 for(let a of [-28,-16,16,28])dot(0,a,4,'#b4bdb7')
 end()
 for(let a of [-28,-16,16,28]){
 let yy=1450-323+a
 curve([X,yy,X-j*119,yy+20,X-j*204,yy+28,X-j*296,yy],'#241d29c9',1.6)}
 }
 for(let a of [-18,0,18])curve([1720+a,975,1755+a,1180,1766+a,1640,1720+a,1930],'#231d27cb',1.8)
 for(let n=0;n<2;n++){
 let X=2000+j*265,Y=1450+(n?1:-1)*178
 at(X,Y,.09*j);rect(-72,-40,151,93,'#1916226a',null,7)
 rect(-70,-44,140,88,'#736663',ink,3)
 for(let k of [-1,1]){
 let y=20*k
 rect(-65,y-19,132,37,k===1?'#a25640':'#69805e',ink,2)
 for(let i=-60;i<64;i+=7)line([i,y-14,i,y+15],'#27242f58',2)
 line([-63,y-15,62,y-15],'#e8cf9a',1.5)
 for(let i of [-62,62])screw(i,y,2)}
 end()
 }
 }
 for(let [x,y,r] of [[1180,1580,317],[2380,1320,287],[1820,1510,488],[2775,1450,230]]){
 for(let i=0;i<114;i++)for(let j of [r,r-48]){
 let a=i*.015+1.26
 at(x+j*cos(a),y+j*sin(a),a);rect(-6,-2,12,4,'#251e2a3d',null);end()}
 }
 for(let m=0;m<50;m++){
 let x=between(380,3600),y=between(990,2040)
 if(abs(y-1450)<120||abs(y-1745)<36||abs(x-2000)<128)continue
 at(x,y,rnd(5))
 if(m%3===0){oval(0,0,43,26,'#48353463',null);oval(-2,-5,29,16,'#46404a','#312a2e',1.5);line([-18,-7,1,-11,17,-7],'#878076',2.5)}
 else if(m%4){dot(0,0,14,'#39383d');dot(0,0,8,'#77654e');arc(0,0,10,0,2,'#96928c',2);for(let j=0;j<5;j++)dot(12+rnd(21),rnd(20),2,'#ad9a78',ink,1)}
 else{rect(-20,-18,49,35,'#49413e');for(let j=0;j<6;j++)rect(-19+j*8,-19,7,38,'#a5835a',ink,0,1.2)}
 end()}
 for(let [x,y] of [[820,1280],[2920,1615],[1830,828],[1840,2577]]){
 at(x,y,.1);rect(-2,0,6,30,'#55505b')
 rect(-30,-15,60,34,'#406658','#241d29',4)
 rect(-27,-12,54,28,null,'#d0d2bc',3,1.6)
 txt('DEPOT   17',0,0,13,'#eeeee2','center');end()}
 const bitmap=c.getImageData(0,0,W,H),data=bitmap.data
 for(let i=0;i<data.length;i+=4){
 let n=(rng()+rng()-1)*14
 data[i]+=n;data[i+1]+=n;data[i+2]+=n}
 c.putImageData(bitmap,0,0)
}
