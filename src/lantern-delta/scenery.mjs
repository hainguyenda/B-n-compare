import {c,setContext,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,floor,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt,seed,fabric} from './art.mjs'
import {bag,crate,wreck} from './map.mjs'
import {levels,teams} from './levels.mjs'
import {stamp} from './actors.mjs'
const rust='#934b38',olive='#777451',pale='#d7c394',steel='#52535a'
function pad(w,h,f){
 rect(-w/2+7,-h/2+7,w,h,'#28212969',null,7)
 rect(-w/2,-h/2,w,h,f,ink,6,3)
 for(let i of [-1,1]){
 line([-w/2+7,i*(h/2-5),w/2-7,i*(h/2-5)],i<0?'#e6d9a488':'#231a2855',3)
 for(let j of [-1,1])screw(i*(w/2-6),j*(h/2-6),2)}
}
function vent(x,y){
 rect(x-19,y-14,38,28,'#383337',ink,3)
 for(let i=-15;i<=15;i+=5)line([x+i,y-10,x+i,y+10],'#918778',2.5)
}
function hut(w,h,f){
 pad(w+10,h+10,steel)
 for(let j of [-1,1]){
 at(0,0,0,1,j);rect(-w/2,0,w,h*.5,f,ink,1,2)
 for(let k=-w/2+4;k<w/2-2;k+=8)line([k,3,k,h*.5-3],'#392d343f',2)
 poly([-w/2,0,-w/2,h*.5,-w*.32,0],'#251e2e3f',ink,1.2)
 if(j>0)rect(-w/2,0,w,h/2,'#30212f40',null);end()}
 line([-w/2,0,w/2,0],ink,6);line([-w/2+2,-1,w/2-2,-1],pale,2)
}
function mast(r){
 dot(0,0,r,steel,ink,3);dot(0,0,r*.8,'#778080',ink)
 for(let j=0;j<4;j++){at(0,0,PI*j/2)
 poly([-r*.8,r*.54,0,-7,-3,5],pale,ink,2);end()}
 dot(0,0,r*.33,'#e6d6ae',ink);dot(0,0,r*.19,rust)
}
export function structure(id){
 if(id===8){
 pad(159,408,'#584940')
 for(let j=-193;j<196;j+=16)rect(-74,j,148,15,j%3?'#9b8260':'#ac9067','#4a3c36',1,1.5)
 for(let j of [-1,1]){rect(j*77-5,-207,10,415,steel);rect(j*36-9,-202,18,404,'#251a2455',null)
 for(let n=-200;n<212;n+=40)rect(j*78-8,n,16,10,pale,ink,2)}
 return}
 if(id===0){
 // Two maintenance bays flank a tiled motor pool.
 pad(289,230,'#88837e')
 for(let j of [-1,1]){
 at(j*111,0)
 hut(51,176,j<0?'#547068':'#697077')
 vent(-1,-49);vent(0,28);rect(-17,53,34,23,'#b19d70');line([-12,60,11,60],ink,2)
 for(let y of [-110,105]){
 at(0,y);rect(-22,-14,44,29,'#5b5a4a');dot(0,0,12,'#9d4940');rect(-6,-5,12,10,'#ddc175');end()}
 end()
 for(let n=-2;n<=2;n++){
 at(n*27,j*99)
 rect(-12,-14,24,29,'#493e37');rect(-10,-10,20,17,'#b24d38');rect(-5,-6,10,7,'#c9c989');end()}}
 pad(178,170,'#8b4134')
 rect(-79,-75,158,150,'#c5b48e',ink,2)
 for(let m=-3;m<=3;m++){
 line([m*21,-74,m*21,74],'#6b5247',1.3);line([-78,m*21,78,m*21],'#715949',1.3)}
 for(let v of [-1,1])for(let k of [-1,1]){
 at(v*57,k*56);vent(0,0);dot(-11,1,4,'#c7b783');end()}
 rect(-78,-20,156,40,'#9d4034')
 dot(0,0,41,'#643834',ink,2.8);dot(0,0,36,'#b54a37','#f7dfb7',3)
 txt('17',0,-3,49,'#fff2c7','center',undefined,3)
 txt('OUTPOST',0,19,12,cream,'center')
 return}
 if(id===1){hut(106,68,'#956349');vent(-24,2);rect(30,-45,27,88,olive);for(let i=-35;i<=38;i+=12)rect(33,i,20,5,pale,null)
 for(let k=0;k<3;k++)crate(-64+k*22,41,.1,.65)}
 if(id===2||id===7){
 pad(96,103,'#77634d');for(let i=-35;i<=38;i+=8)line([i,-45,i,45],'#3f302f',1.5)
 if(id===2){at(0,0);mast(37);end();rect(-4,-49,8,47,rust)}
 else{dot(0,0,38,'#424847',ink,3);dot(0,0,28,'#91835f');for(let j=0;j<8;j++){at(0,0,j*PI/4);bag(0,34,0,.85);end()}vent(0,0)}
 }
 if(id===3){for(let j of [-1,1])for(let k=-2;k<3;k++)bag(k*29,19*j,0,1.05)
 rect(-65,-12,130,24,'#473f3c');for(let x=-60;x<48;x+=21)poly([x,-9,x+9,-9,x+20,9,x+11,9],gold,null)}
 if(id===4){pad(118,96,'#726b55');mast(38);vent(40,24)}
 if(id===5){hut(133,91,'#beb093');rect(-28,-10,56,20,rust,null);rect(-10,-29,20,58,rust,null);crate(-72,36,.35,.86)}
 if(id===6||id===11){
 hut(153,102,id===6?'#697050':'#796256')
 for(let j of [-1,1]){vent(49*j,0);rect(j*40-22,43,44,13,steel);for(let u=-17;u<19;u+=7)rect(j*40+u,46,2,8,pale,null)}
 if(id===11)for(let q=0;q<5;q++)crate(q*26-52,69,0,.76)
 else{dot(0,-6,23,'#857b63');txt('M',0,-8,27,cream,'center')}
 }
 if(id===9){pad(163,73,'#927557');for(let j=-74;j<=74;j+=10)line([j,-31,j,31],'#433936',1.4)
 for(let j of [-1,1]){crate(47*j,5,.02,.95);dot(j*69,32,12,'#484247');dot(j*69,32,6,'#897f6a')}}
 if(id===10){pad(136,136,'#63655a');dot(0,0,55,null,cream,4);txt('H',0,0,79,cream,'center')
 for(let i of [-1,1])for(let j of [-1,1])dot(i*56,j*56,5,'#f3ae48')}
 if(id===12){pad(87,95,steel);mast(38);for(let j of [-1,1]){at(44*j,4);vent(0,0);end()}}
 if(id===13){pad(134,105,'#72725e');for(let s of [-1,1])for(let j=-2;j<=2;j++)bag(j*25,43*s,0,.89)
 dot(0,0,35,steel);dot(0,0,29,'#64634f');vent(0,0)}
 if(id===14){pad(129,111,'#545552')
 for(let j of [-1,1]){rect(-51,j*24-19,102,38,olive,ink,11);vent(-26,j*24);dot(30,j*24,14,steel);dot(30,j*24,8,rust);line([22,j*24,38,j*24],gold,3)}}
 if(id===15){hut(122,102,steel);mast(35);crate(-66,-40,.18,.84);crate(64,38,.22,.92)}
 if(id!==8){at(0,-55);rect(-24,-12,48,26,'#4a4337',ink,3);flag(teams[id*2-2],0,0,31);end()}
}
function passenger(kind){
 if(kind===0){wreck(0,0,0,2,'#b09456');return}
 if(kind===1){wreck(0,0,0,1,'#d5d2b7');rect(-24,-5,24,8,rust,null);rect(-16,-13,8,24,rust,null);return}
 if(kind===2){
 pad(168,54,'#594d41');rect(-76,-21,152,42,rust,ink,2);for(let j=-70;j<=76;j+=8)line([j,-20,j,20],'#613b30',2)
 rect(34,-23,35,46,steel);vent(51,0);vent(-50,0);txt('K 17',0,0,21,cream,'center');return}
 if(kind===3){
 poly([-65,-26,34,-26,67,-4,67,5,34,26,-65,26],olive,ink,4);rect(-44,-19,65,38,'#483f3c',ink,4);vent(-15,0);dot(35,0,12,pale);return}
 // Medical airlift.
 poly([-88,-6,-36,-11,-9,-27,27,-24,51,-9,52,9,26,24,-12,27,-39,13,-88,7],olive,ink,3)
 rect(-82,-20,11,40,olive,ink,4);oval(28,0,16,19,'#45565b',ink,2);line([27,-17,27,17],ink,2.4)
 for(let j of [-1,1])line([-28,j*30,35,j*30],ink,5);vent(-14,0)
}
function sinkhole(k){
 let R=seed(213+k)
 oval(1,4,37,32,'#37212355',null)
 for(let j=0;j<33;j++){
 let a=j*2.39,r=31+R()*10
 oval(cos(a)*r,sin(a)*r*.91,1.4+R()*3,1.5+R()*2,j%2?'#967455':'#c6a875','#37252b',.9,a)}
 dot(0,0,32,'#614439',ink,1.8);dot(0,0,28,'#221d28','#513a34',1.8)
 for(let j=0;j<7;j++){
 let a=j*2.39,r=j?17:0
 at(r*cos(a),r*sin(a),-.45+R()*.93)
 poly([-5,8,1,-16,7,10],j%2?'#989552':'#b3a569',ink,1.6)
 line([1,-13,2,7],'#f9dd88',1.4);line([-4,5,5,5],ink,1.2);end()}
}
function emplaced(k){
 pad(122,125,'#958873')
 for(let j=0;j<10;j++)line([-56,-52+j*11,56,-52+j*11],'#54423d',1.5)
 for(let i=0;i<12;i++){at(0,0,i*PI/6);bag(0,49,0,.85);end()}
 dot(0,0,39,'#4d4a46');dot(0,0,31,'#817659')
 for(let j of [-1,1]){rect(-11,10*j-6,68,12,'#5f6161',ink,2);rect(42,10*j-7,16,14,'#968975',ink,2)}
 dot(-3,0,23,'#57574f');dot(-4,-3,15,'#8f8866')
 for(let n=0;n<5;n++)screw(19*cos(n*1.257),19*sin(n*1.257),2)
}
function fieldworks(id){
 const a=seed(478+id)
 rect(-104,-83,208,166,'#57463977','#40313b',3,2)
 for(let j of [-1,1]){
 rect(-102,77*j-4,204,8,'#9b9080',ink,1)
 for(let x=-91;x<100;x+=25)screw(x,77*j,2)
 for(let m=-3;m<=3;m++)rect(j*98-4,m*21-9,8,18,'#8a8071',ink,1,1.3)
 }
 for(let n=0;n<5;n++){let x=n%2?78:-88,y=25*floor(n/2)-28
 if(n%3===0){dot(x,y,10,'#554d47');dot(x,y,7,'#874534');line([x-4,y,x+4,y],pale,1)}
 else if(id!==6)crate(x,y,a()*.21,.49)}
 structure(id)
 at(39,69);rect(-53,-10,106,20,'#302e32');txt(levels[id-1].build.toUpperCase()+'  /  '+('0'+id).slice(-2),0,-1,13,cream,'center');end()
}
export function props(make){
 return {pits:[0,1,2].map(k=>stamp(make,95,95,()=>sinkhole(k),1.8)),turret:stamp(make,147,148,()=>emplaced(2),1.8),
 builds:[0,...levels.map(d=>d.id)].map(i=>stamp(make,i===0?330:265,i===8?460:i===0?284:205,()=>i===0||i===8?structure(i):fieldworks(i),2)),
 rides:[0,1,2,3,4].map(i=>stamp(make,245,112,()=>passenger(i),1.5))}
}
export function construction(art,n,t,T,angle=0){
 if(false){
 for(let j of [-1,1])for(let k=0;k<9;k++){
 let i=k*2+(j>0?1:0),p=n===1?ease(t,4+i*.52,4.6+i*.52):1
 if(!p)continue
 let x=1038+k%3*76,y=1450+j*(125+floor(k/3)*76+(k%3===1?33:0))
 at(x,y,0,.91*p);c.drawImage(...art.pits[k%3]);end()}
 }
 if(false)for(let j of [-1,1]){
 let p=n===2?ease(t,7,11):1
 if(p){at(1297,j*194+1450,PI+.2*sin(T*.8+j),.85*p);c.drawImage(...art.turret);end()}}
 if(false){
 for(let j of [-1,1]){
 let count=n===4?floor(10*ease(t,4,12)):10
 for(let k=0;k<count;k++){
 at(1389,1450+j*(78+k*27));rect(-16,-14,32,28,'#827764',ink,2)
 rect(-11,-12,17,24,'#bdb09e','#47383b',1,1.4);screw(9,0,3);end()}
 }}
 for(let d of levels){
 if(d.id>n)break
 let active=d.id===n,stage=active?ease(t,4.55,12.05):1
 at(d.bx,d.by,d.id===8?0:angle)
 if(stage<1){
 let r=d.id===8?205:68
 rect(-77,-r,154,2*r,'#47372970','#ffda8f',3,1.7)
 for(let k=-2;k<=2;k++){
 let yy=r*.4*k
 line([-76,yy,76,yy],'#503b34',5)
 line([-76,yy,76,yy],'#dbb471',2.2)}
 for(let k of [-1,1]){line([k*65,-r,k*65,r],ink,6);line([k*65,-r,k*65,r],steel,3)}
 }
 if(stage>0){
 c.save()
 if(stage<1){c.beginPath();let hh=d.id===8?218:88;c.rect(-125,-hh,250,hh*2*stage);c.clip()}
 c.drawImage(...art.builds[d.id]);c.restore()
 }
 if(stage<1&&stage>.1){
 for(let k=0;k<8;k++){let a=T*16+k*7.3;let y=(stage-.5)*(d.id===8?389:123)
 oval(cos(a)*73,y+sin(a*1.4)*12,9,8,'#f5d69b62',null);spark(61*cos(a*.7),y+14*sin(a),4+4*sin(a),cream)}
 }
 if(stage===1){
 if(d.id===2||d.id===12||d.id===15){
 let x=d.id===2?0:8
 dot(x,-4,6,sin(T*6)>0?'#fddc7f':'#be4139');glow(x,-4,19,'#ef6948',.46+.35*sin(T*6))}
 if(d.id===4||d.id===7){at(0,0,T*1.17)
 poly([0,0,106,-39,110,14],'#ead98a2b',null)
 rect(-15,-27,23,54,'#aea58b',ink,7);line([-7,-24,-7,23],steel,2)
 line([2,0,25,0],ink,3);dot(25,0,4,cream);end()}
 }
 end()
 }
 
}
import {trainProgress} from './encounters.mjs'
export function convoy(art,d,t,T){
 const {id,len}=d,p=ease(t,len-6.3,len-.05)
 if(id===8||id===9){
 let x=2595-1095*ease(t,23,len-6)+17*sin(t*.4)
 let crew=id===8?teams[15]:teams[16]
 c.save();c.beginPath();c.rect(0,0,4000,2900);c.rect(1918,2018,164,404);c.clip('evenodd')
 at(x,2228+sin(t*.63)*23,PI-.14+.10*cos(t*.82),1.28)
 for(let j of [-1,1]){
 for(let i=0;i<13;i++){
 let z=(i+t*11)%13,w=1-z/13,y=j*(22+2*z)+3*sin(i+t*6)
 oval(-55-z*9,y,14*w+3,6*w+2,'#dbf7e9a0',null)
 line([-56-z*9,y-3*j,-68-z*9,y+2*j],'#f3fff5ac',1+w*2)}
 line([15,j*32,44,j*28,67,j*9],'#f2fcf1cc',3)}
 oval(2,6,75,35,'#0c1a2a69',null)
 c.drawImage(...art.rides[3])
 for(let j of [-1,1]){
 rect(-66,j*27-6,108,12,'#9a9b8a',ink,3)
 for(let k=-56;k<42;k+=15)rect(k,j*27-4,8,8,'#545950',ink,1)
 dot(-59,j*22,4,j===1?'#ef7163':'#99f191',ink,1.5)
 line([42,j*26,69,j*6],cream,2)}
 rect(-52,-16,13,32,steel,ink,2)
 for(let k=-11;k<13;k+=5)line([-50,k,-40,k],ink,1)
 at(-14,0,-PI);rect(-24,-18,48,36,'#353330',ink,4);flag(crew,0,0,42);end()
 at(30,0,.9*sin(t*.72));rect(-3,-6,43,12,steel,ink,2)
 rect(35,-7,10,14,'#565945',ink,2);dot(0,0,15,'#8c8a67',ink,3);screw(0,0,7);end();end()
 c.restore()
 }
 if(id===10||id===13||id===7){
 let a=ease(t,16,29),b=ease(t,30,56)
 let x=2220+910*(1-a)-800*b,y=975+230*(1-a)+422*b;if(id===7){x=1770+450*(1-a)-1200*b;y=960+120*(1-a)+555*b}
 oval(x+20+65*(1-a+b),y+28,86,39,'#1a1c2350',null)
 at(x,y,PI+.4*capture(t));c.drawImage(...art.rides[4]);flag(teams[id*2-2],-22,0,26);at(0,0,23*t)
 for(let k=0;k<4;k++){at(0,0,k*PI/2);line([3,0,87,0],'#21242b95',8);line([76,0,87,0],'#ffdf9899',6);end()}end();end()
 }
 if(id===11||id===15||id===2){
 let u=id===11?ease(t,20,len-2):trainProgress(d,t)
 let x=-80+u*5200
 for(let i=0;i<6;i++){at(x-i*176,1450);c.drawImage(...art.rides[2]);if(!i)glow(79,0,74,'#ffe69e',.8);end()}}
 else if(t>=len-6.3&&id!==10){
 let a=d.a+PI
 let x=d.x+cos(d.a)*(1120-2090*p),y=d.y+sin(d.a)*(1120-2090*p)
 at(x,y,a);c.drawImage(...art.rides[id===5||id===14?1:0]);glow(76,0,95,'#ffe79a',.48);end()
 }
}
function capture(t){return sin(t*.63)}

