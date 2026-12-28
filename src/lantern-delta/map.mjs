import {c,ink,cream,gold,sea,cos,sin,PI,tau,max,min,abs,at,end,seed,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,txt} from './art.mjs'
import {stations,hub,river,lamps,seedValue} from './levels.mjs'
let random,rand=(a,b)=>a+(b-a)*random(),pick=a=>a[Math.floor(random()*a.length)]
const W=2900,H=1900
function rough(x,y,r,d,f,l,n=14,sw=1.2){
 const p=[];for(let i=0;i<n;i++){let t=i/n*tau,k=rand(.72,1.15);p.push(x+cos(t)*r*k,y+sin(t)*d*k)}poly(p,f,l,sw)
}
function stone(x,y,z=1){at(x,y,rand(-2,2),z);oval(4,5,12,7,'#2e29334e',null);poly([-11,-1,-5,-7,7,-8,12,1,6,7,-6,6],'#807973','#413d39',1.7);poly([-10,-1,-5,-6,6,-7,3,0,-5,3],'#bfb7a0',null);line([-7,-2,-3,-5,2,-5],'#e6d7b6',1.1);end()}
function grass(x,y,z=1){at(x,y,rand(-.6,.6),z);oval(0,2,9,3,'#28292835',null);poly([-6,1,-10,-6,-3,-2,-2,-11,2,-4,8,-9,5,1],pick(['#9eab53','#acb554','#7e9548','#b8b557']),'#596640',1.2);line([-1,-2,-2,-6],'#eef296',1);end()}
function soil(){
 rect(0,0,W,H,grad(0,0,400,H,'#69794c','#989754','#a8a460','#848e51','#737c50'),null)
 for(let i=0;i<1100;i++){let x=rand(0,W),y=rand(0,H),r=rand(30,198);rough(x,y,r,r*.69,pick(['#595d3520','#c3b76e36','#869d5636','#ac8a5640','#4b60371f']),null,25)}
 for(let i=0;i<425;i++){let x=rand(0,W),y=rand(0,H),r=rand(12,84);rough(x,y,r,r*.63,pick(['#be9b67a0','#a98252a0','#cbac72a0','#607a43a0']),'#57523442',23,1);for(let n=0;n<8;n++)oval(x+rand(-r,r),y+rand(-r,r)*.7,rand(1,6),rand(.5,2),'#4d4f305a',null)}
 for(let i=0;i<4800;i++){let x=rand(0,W),y=rand(0,H);if(i<1250)grass(x,y,rand(.35,1.26));else if(i<1700)stone(x,y,rand(.26,.72));else line([x,y,x+rand(1,6),y+1],pick(['#e9d68788','#2d483b73','#675a3a80']),rand(.6,2))}
 for(let i=0;i<48;i++){let x=rand(0,W),y=rand(0,H);for(let j=0;j<16;j++){let u=x+rand(-26,26),v=y+rand(-25,25);oval(u,v,5,2,'#525e38',null,0,random()*PI);dot(u,v-1,2,pick(['#fff3b2','#eba340','#fff4cb']),null)}}
}
function roads(){
 for(let i=0;i<2;i++){
 at(...hub,i*PI/2)
 for(let k of [-1,1]){
 let p=[];for(let x=-1650;x<1650;x+=13)p.push(x,k*rand(77,92))
 line(p,'#57432a44',34);line(p,'#e4be7950',26);line(p,'#7153366b',14)
 for(let j=0;j<215;j++){let x=rand(-1500,1500),y=k*rand(72,116);if(random()>.68)stone(x,y,.3+random()*.38);else rough(x,y,rand(4,17),rand(4,9),'#76583e75',null,8)}
 }
 rect(-1650,-82,3300,164,grad(0,-82,0,82,'#98714e','#c39864','#d6af78','#ce9e67','#9b704b'),null)
 for(let k of [-1,1]){
 for(let x=-1570;x<1580;x+=rand(24,37)){let y=k*74;at(x,y,rand(-.11,.11));let w=rand(18,28);rect(-w/2,-5,w,12,pick(['#93806b','#a08c70','#837369']),'#493e35',2,1.4);line([-w/2+2,-3,w/2-1,-3],'#e8c796',1.5);end()}
 for(let j=0;j<2;j++){let p=[];for(let x=-1600;x<1600;x+=12)p.push(x,k*(39+j*8)+3*sin(x*.011));line(p,'#79523866',3)}
 for(let x=-1500;x<1500;x+=8){let y=k*42+3*sin(x*.011);line([x,y-5,x+4,y+4],'#60462b40',2)}
 }
 for(let j=0;j<1700;j++){let x=rand(-1500,1500),y=rand(-70,70);oval(x,y,rand(1,7),rand(.6,2),pick(['#ebc788a0','#88603955','#794f343b']),null)}
 for(let j=0;j<45;j++){let x=rand(-1500,1500),y=rand(-56,56);line([x-10,y-6,x,y,x+8,y-3,x+17,y+5,x+19,y+4],'#7150367a',1.3);line([x,y,x+1,y+8,x+9,y+12],'#71503665',1)}
 end()
 }
 // Hexagonal stone flags around the roundabout
 at(...hub)
 for(let i=0;i<3;i++)for(let j=0;j<36;j++){
 let a=tau*(j+i*.5)/36,r=141+i*17;at(r*cos(a),r*sin(a),a)
 poly([-8,-r*.083,8,-r*.086,8,r*.086,-8,r*.082],pick(['#988474','#ab967b','#a88e75','#b5a280']),'#564838',1.7)
 line([-7,-r*.077,6,-r*.079],'#dec69e',1.65);end()
 }
 for(let a=0;a<8;a++){at(0,0,PI/4*a);poly([121,-10,160,0,121,10],gold,ink,2);end()}
 end()
}
function stream(){
 const bank=(d,j)=>{let p=[];for(let x=-30;x<=W+30;x+=11)p.push(x,river(x)+d+rand(-j,j));return p}
 const border=(d,j)=>{let p=bank(-d,j),q=bank(d,j);for(let i=q.length-2;i>=0;i-=2)p.push(q[i],q[i+1]);return p}
 poly(border(158,10),'#a28d5c','#6a7245',2)
 poly(border(143,5),'#d2b87a','#8d7448',2)
 poly(border(127,6),'#836244','#533c38',3)
 for(let j of [-1,1])for(let i=0;i<420;i++){let x=rand(0,W),y=river(x)+j*rand(108,170);if(i%4)stone(x,y,rand(.32,1.1));else grass(x,y,rand(.6,1.8))}
 poly(border(111,4),'#4bb3a4','#333938',4)
 poly(border(102,4),'#2f9993','#80dac4',3)
 poly(border(91,5),'#247f82',null);poly(border(77,6),'#22747d',null);poly(border(52,10),'#226e79',null)
 for(let i=0;i<1900;i++){let x=rand(0,W),y=river(x)+rand(-103,103);line([x,y,x+rand(4,45),y+rand(-3,3)],pick(['#36acaa80','#95e9cd7a','#20576790','#a7ead778']),rand(.75,2.5))}
 for(let i=0;i<62;i++){let x=rand(0,W),y=river(x)+pick([1,-1])*rand(85,106);for(let j=0;j<5;j++){let u=x+rand(-14,14),v=y+rand(-10,10);oval(u,v,rand(5,11),rand(4,9),pick(['#92b553','#68a250','#478d58']),'#19594b',1.5);if(j===4)dot(u,v,3,'#ffcab6',ink,1)}}
}
function timber(x,y,w,h,z=0){
 at(x,y,z)
 rect(-w/2,-h/2,w,h,pick(['#b87d48','#b27944','#c28950','#ce9155']),'#402e27',2,1.8)
 line([-w/2+3,-h/2+2,w/2-4,-h/2+2],'#f2c87e',1.5)
 for(let i=0;i<3;i++){let u=rand(-.4,.16)*w,v=rand(-.3,.3)*h;line([u,v,u+rand(.06,.26)*w,v+1],'#733b2c88',1)}
 for(let j of [-1,1])dot(j*(w/2-6),0,1.45,'#4d3731',null)
 end()
}
export function bridge(){random=seed(75);
 at(1430,1360)
 rect(-82,-162,190,368,'#12233869',null,6)
 for(let i=-11;i<=11;i++)timber(0,i*15,rand(139,148),15,rand(-.012,.012))
 for(let k of [-1,1]){
  rect(66*k-5,-176,10,352,'#634237',ink,3);rect(66*k-2,-174,4,348,'#e4b873',null)
  for(let i=-3;i<=3;i++){let y=i*56;dot(66*k+3,y+5,11,'#29233088',null);dot(66*k,y,9,'#81503b');dot(66*k,y,6,gold,ink,1.3);screw(66*k,y,3)}
 }
 end()
 at(1156,1242,.055)
 for(let i=-4;i<=4;i++)timber(0,i*13,166,13)
 for(let j of [-1,1])for(let k of [-1,1]){dot(73*j,50*k,10,'#6f4730');dot(73*j,50*k,7,'#d89e61')}
 end()
}
function tree(x,y,r,type){
 at(x,y,random()*tau,r/40)
 const colors=type===1?['#703c2a','#bd5c2e','#d98634','#f2b142','#ffcf55']:type===2?['#173f42','#236050','#327956','#469265','#70a85c']:['#203f39','#40653c','#618538','#7c9f41','#9fba53']
 rough(0,0,43,43,colors[0],'#22362d',18,3)
 for(let i=0;i<9;i++){
 let a=i*tau/9,u=cos(a)*27,v=sin(a)*26,s=rand(13,21)
 oval(u,v,s,s*.91,colors[1],'#233b32',2.3,a)
 }
 for(let i=0;i<15;i++){
 let a=i*2.4,u=cos(a)*(i<10?24:11),v=sin(a)*(i<10?23:11),s=rand(9,18)
 rough(u,v,s,s,colors[i<10?2:3],colors[1],10,1.5)
 for(let j=0;j<3;j++){let h=u+rand(-6,6),k=v+rand(-6,6);oval(h,k,rand(3,7),rand(2,4),colors[pick([1,2,3,4])],null,0,random()*tau);line([h-2,k-3,h+2,k-2],colors[4],1.4)}
 }
 end()
}
function grove(){
 let trees=[]
 for(let i=0;i<1600;i++){
 let x=rand(0,W),y=rand(0,H)
 if(abs(x-1430)<124||abs(y-810)<130||abs(y-river(x))<162)continue
 let allowed=y<210+98*sin(x*.01)||x<490+86*cos(y*.019)||x>2480+122*sin(y*.014)||y>1785+90*cos(x*.014)
 if(!allowed&&random()>.105)continue
 if(stations.some(([a,b])=>abs(a-x)<206&&abs(b-y)<158)||hyp(x,y)<320)continue
 let r=rand(17,54)
 if(trees.some(([u,v,s])=>(x-u)**2+(v-y)**2<(.65*(s+r))**2))continue
 trees.push([x,y,r,pick([0,0,0,1,2,2,2])])
 }
 function hyp(x,y){return Math.hypot(x-1430,y-810)}
 for(let [x,y,r] of trees){oval(x+14,y+18,r*1.24,r*1.13,'#16252252',null);oval(x+8,y+9,r*1.12,r,'#18292370',null)}
 for(let t of trees.sort((a,b)=>a[1]-b[1]))tree(...t)
}
function crate(x,y,s=1,b=0){
 at(x,y,b,s);rect(-13,-12,36,36,'#1c273755',null,3)
 rect(-17,-17,34,34,'#925434',ink,3);for(let i=-1;i<=1;i++)timber(0,i*9.6,31,9)
 line([-13,13,13,-13],ink,7);line([-13,13,13,-13],'#eeb473',4);end()
}
function supplies(x,y,angle){
 at(x,y,angle)
 crate(0,0,.9,-.13);crate(32,7,.86,.1);crate(1,30,.8,.05)
 for(let i=0;i<3;i++){let u=38+i*18,v=42;dot(u+4,v+7,11,'#23312d66',null);dot(u,v,10,'#80412e');dot(u,v,7,'#d88648',ink,1.3);dot(u-2,v-3,2,cream,ink,.8)}
 for(let i=0;i<4;i++)timber(-28,15+i*8,63,7,rand(-.07,.07))
 end()
}
export function station([x,y,owner,name],idx){random=seed(117+idx);
 at(x,y)
 // Distinct footprints beyond the shared maintenance deck.
 if(idx===1||idx===6){for(let j of [-1,1]){
 at(0,j*89)
 ring(8,46,'#4e6364',ink,3);ring(8,38,'#79adb5',ink,2);ring(8,30,'#304453',ink,2)
 for(let k=-2;k<=2;k++)line([k*8,-19,k*8,19],'#8bcbce',3)
 end()
 }}
 if(idx===3){for(let j of [-1,1]){
 at(j*118,0)
 for(let n=-3;n<=3;n++){rect(-40,n*20-9,80,18,'#8f6034',ink,3)
 line([-37,n*20,36,n*20],'#ffcc82',3)}end()
 }}
 if(idx===0){for(let j of [-1,1]){at(75*j,-96)
 oval(8,6,41,40,'#22273473',null);ring(10,38,'#8d4632',ink,3);dot(0,0,31,'#d58a47');dot(0,0,26,'#353440')
 for(let k=0;k<6;k++){at(0,0,PI*k/3);poly([6,-2,19,-8,23,-1,14,6],'#918670',ink,1.4);end()}screw(0,0,6);end()}}
 if(idx===2){for(let j of [-1,1]){at(145*j,-14);rect(-16,-52,32,104,'#475257',ink,8);for(let n=-2;n<=2;n++)rect(-14,n*19-7,28,14,'#b5763d',ink,4);end()}}
 if(idx===5){for(let j of [-1,1]){at(0,95*j);rect(-76,-23,152,46,'#2d3945',ink,9);for(let n=-4;n<=4;n++)rect(n*15-5,-17,10,34,'#616a65',ink,2);end()}}
 let palette=[['#9a4332','#c9643f','#f79652'],['#305767','#458490','#88bfc0'],['#914332','#c4553d','#f6954a'],['#2d5264','#367489','#609ba5'],['#435974','#6a88a5','#dbbd91'],['#754833','#ac693d','#ec9950'],['#395479','#617bac','#9ec9d8'],['#23685b','#2e9273','#7ac67d']][idx]
 const rounded=idx===1||idx===3||idx===6
 rough(5,4,186,129,'#a6885fc0','#876841',23)
 for(let i=-6;i<=6;i++)timber(0,i*15,idx===1||idx===6?267-Math.max(0,Math.abs(i)-3)*36:263,15)
 rect(-125,-90,268,204,'#23253655',null,rounded?58:6)
 for(let k of [-1,1])for(let j of [-1,1]){rect(k*124-8,j*90-8,16,16,'#42505a',ink,3);screw(k*124,j*90,4)}
 for(let k of [-1,1]){
 rect(97*k-24,-69,48,146,'#3b4242',ink,4)
 for(let j=-3;j<=3;j++){rect(97*k-19,j*18-7,38,13,palette[1],ink,2,1.5);line([97*k-16,j*18-4,97*k+16,j*18-4],palette[2],2)}
 rect(97*k-18,-15,36,30,'#333e46',ink,3)
 for(let j=-1;j<=1;j++)line([97*k-12,7*j,97*k+12,7*j],'#a9c3b9',2.6)
 }
 if(rounded){
 ring(idx===3?8:12,89,'#44424a',ink,3);ring(12,81,palette[0]);ring(12,72,palette[1])
 for(let i=0;i<12;i++){at(0,0,i*PI/6);line([42,0,74,0],ink,2);line([49,-2,71,-2],palette[2],3);screw(81,0,3.8);end()}
 dot(0,0,52,'#cca356');dot(0,0,47,'#23323d')
 if(idx!==3){dot(0,0,39,grad(-22,-34,15,39,'#c4f4df','#52b2b6','#1c5062'));arc(0,0,29,3.5,5,'#fffadd',5);line([-36,0,36,0],ink);line([0,-36,0,36],ink)}
 }else{
 rect(-83,-79,166,162,palette[0],ink,4,3)
 for(let j of [-1,1])for(let i=0;i<6;i++){
 let y=j*(68-11*i);for(let k=-4;k<4;k++){
 let x=k*20;rect(x,y-7,20,14,palette[1],'#29212d',2,1)
 line([x+3,y-5,x+16,y-5],palette[2],2.2)
 }}
 for(let k of [-1,1])for(let j of [-1,1]){line([0,0,78*k,73*j],ink,8);line([0,-1,78*k,73*j-1],palette[2],4)}
 rect(-88,-8,176,16,'#523941',ink,4);line([-85,-4,85,-4],gold,3)
 if(idx===0){for(let k of [-1,1]){dot(k*44,0,28,'#3c4950');dot(k*44,0,22,'#b97947');dot(k*44,0,17,'#342433');dot(k*44,0,12,'#fa8737');starBurn(k*44,0)}}
 if(idx===2){for(let i of [-1,1]){dot(i*38,0,24,'#436473');dot(i*38,0,16,'#93a99b');line([i*38-12,-8,i*38+12,8],'#38464a',5)}}
 if(idx===4||idx===7){for(let j of [-1,1]){rect(-59,j*32-17,118,34,'#91cbbe',ink,3);for(let k=-3;k<=3;k++)line([k*15,j*32-16,k*15,j*32+16],ink,2)}}
 if(idx===5){rect(-69,-42,138,84,'#323c41',ink,3);for(let i=-4;i<=4;i++)line([14*i,-34,14*i,34],'#a69976',8)}
 }
 rect(-66,62,132,33,'#24323a',ink,4);txt(name.toUpperCase(),12,79,19,cream,'center')
 flag(owner,-65,78,52)
 end()
}
function starBurn(x,y){glow(x,y,42,'#ff9a2c',.58);dot(x,y,6,'#ffeb81',null)}
function fence(x,y,len,a){
 at(x,y,a)
 for(let j=0;j<len;j++){
 let v=j*44;rect(v+2,6,44,12,'#29352d66',null);timber(v+22,0,44,10)
 for(let p of [0,44]){rect(v+p-5,-8,10,16,'#8d5535',ink,2);dot(v+p,-1,3,gold,ink,1)}
 }end()
}
export function ground(){
 random=seed(seedValue)
 soil();roads();stream();grove()
 for(let [x,y,a] of [[1190,651,.15],[1690,943,.06],[1098,951,.42],[1558,563,-.78],[1896,677,-.3],[931,676,.11],[1242,1164,.1],[1847,1016,-.5],[735,935,1],[2200,925,.09],[908,421,.34],[1214,1560,.2],[1615,1546,-.3]])supplies(x,y,a)
 for(let [x,y,n,a=0] of [[950,426,7],[1649,427,7],[938,443,5,PI/2],[1929,443,5,PI/2],[941,1020,4,PI/2],[1884,1012,5,PI/2],[967,1190,3],[904,958,4],[1847,1197,4],[1133,1598,4],[1542,1620,5]])fence(x,y,n,a)
 for(let k of [-1,1]){
  curve([1420+k*117,810,1420+k*206,810,1420+k*120,616,1420+k*309,617],'#443735',8)
  curve([1420+k*117,810,1420+k*206,810,1420+k*120,616,1420+k*309,617],'#d69553',3)
 }
 for(let [x,y] of lamps){dot(x+4,y+6,14,'#20253655',null);dot(x,y,12,'#554236');dot(x,y,9,'#ad7141');dot(x,y,6,'#333a41')}
 // Grain locked to the land, independent of the camera.
 let {width,height}=c.canvas,img=c.getImageData(0,0,width,height),d=img.data
 for(let i=0;i<d.length;i+=4){let v=(random()-.5)*17;for(let j=0;j<3;j++)d[i+j]+=v}
 c.putImageData(img,0,0)
}
