window.makeCityBlackoutFeature=(A,show)=>{
'use strict';
const {c,canvas,W,H,ink,steel,aqua,gold,yellow,pink,paper,clamp,smooth,lerp,between,rng,rect,edged,ellipse,circ,line,poly,label,grad,glow,star,edgeLine,tile,bolts,caution,skyline,rain,street,station,stationRoof,rails,train,floorDeck,ball,zombie,gap,gantry,boss,sparks,bolt}=A;
const {sin,cos,min,max,floor}=Math,TAU=Math.PI*2;
const S=show.secondsPerShot,D=show.chapters.length*10*S;
const preset=[
 [[639,493,1],[403,474,1.5],[933,286,1.23],[688,561,1.65],[566,416,1.31],[771,435,1.28],[536,541,1.45],[685,559,1.39],[733,540,1.37],[1019,553,1.26]],
 [[657,520,1],[669,416,1.53],[406,476,1.53],[377,513,1.79],[301,535,1.28],[556,522,1.6],[716,526,1.55],[775,532,1.53],[900,502,1.22],[1006,468,1.36]],
 [[631,505,1],[919,473,1.38],[814,469,1.35],[704,518,1.47],[424,496,1.52],[568,543,1.39],[678,521,1.46],[750,510,1.51],[853,461,1.32],[937,432,1.16]],
 [[641,382,1],[446,505,1.54],[636,359,1.51],[785,353,1.52],[499,531,1.32],[771,495,1.52],[820,513,1.5],[644,385,1.32],[655,391,1.25],[950,473,1.25]],
 [[620,498,1],[382,467,1.24],[538,500,1.36],[560,380,1.48],[651,469,1.34],[585,464,1.28],[742,448,1.24],[816,505,1.18],[877,450,1.29],[969,433,1.18]],
 [[650,501,1],[979,423,1.36],[821,506,1.19],[971,510,1.31],[667,436,1.32],[820,464,1.27],[910,481,1.3],[1027,429,1.34],[900,489,1.19],[985,391,1.15]],
 [[654,501,1],[504,462,1.41],[618,485,1.31],[1037,519,1.32],[689,387,1.36],[445,484,1.29],[687,507,1.41],[565,485,1.32],[1056,496,1.44],[861,449,1.24]],
 [[642,498,1],[1049,492,1.41],[1080,473,1.45],[969,519,1.39],[770,484,1.33],[646,458,1.33],[572,514,1.39],[516,483,1.28],[748,431,1.16],[648,414,1]]
];
const rooms=['CENTRAL AVENUE','SERVICE ALLEY','SKYRAIL CENTRAL','SIGNAL CONTROL','MAINTENANCE ROOF','NORTH PLATFORM','LAST TRAIN OUT','NORTHBOUND'];
const cast=['VN','JP','BR','US','DE','KR'];
function span(t,a,b){return between(t,a,b)}
function story(t){
 t=max(0,min(D,Number(t)||0));const number=min(79,floor(t/S)),ch=floor(number/10),id=number%10,age=t-number*S,ct=t-ch*10*S;
 return {t,number,ch,id,age,ct,shot:show.chapters[ch].shots[id],chapter:show.chapters[ch],aboard:ch===7?(ct>=45?6:ct>=40?5:4):ch===6?(ct>=39?4:ct>=17?5:0):0};
}
function lineProp(x,y,n,copy,hue=aqua){
 edged(x,y,n,44,'#22344d',8,3);
 label(copy,x+n/2,y+29,min(20,n/(copy.length*.57)),hue,'center');
}
function crate(x,y,w=92,h=49,patch=false){
 edged(x,y,w,h,patch?'#718392':'#8c606f',6,4);bolts(x,y,w,h);
 for(let j=0;j<3;j++)line(x+11+j*w*.25,y+7,x+20+j*w*.25,y+h-8,3,patch?'#9eb0b2':'#b38383');
 if(patch)caution(x+8,y+h*.56,w-16);
}
function battery(x,y,power,s=1){
 c.save();c.translate(x,y);c.scale(s,s);
 edged(-21,-19,42,36,'#607e85',6,4);
 for(let i=0;i<3;i++)rect(-15+i*10,-12,6,19,power?aqua:'#726881',2);
 if(power)glow(0,0,41,'#75f8cf68');edged(-8,-26,16,7,'#bac5be',2,2);c.restore();
}
function serviceDoor(x,y,w,open,t,h=167){
 const lift=h*open;
 rect(x-w/2-5,y-h,w+10,h,'#202a45');c.save();c.beginPath();c.rect(x-w/2,y-h,w,h);c.clip();
 for(let j=0;j<8;j++)edged(x-w/2,y-h+j*h/8-lift,w,h/8-2,'#5c6f8b',2,2);
 c.restore();
 for(const d of [-1,1])edgeLine(x+d*w/2,y-h,x+d*w/2,y+2,8,'#8193a6');
 const q=open>.92?aqua:pink;tile(x-w/2,y-h-30,w,24,'SERVICE ACCESS',q);
 if(t)glow(x+w/2+9,y-35,35,q+'62');circ(x+w/2+9,y-35,4,q);
}
function group(st,points,mode='run',s=.9){
 points.forEach(([x,y,i,d],n)=>ball(i??n,x,y,s+(n%3)*.035,st.t,d??1,mode));
}
function walkers(st,x,y,count,k=0,dir=1){
 const a=st.ct*.42;
 for(let i=0;i<count;i++){
  const u=(a+(i*29)%111)*dir;
  const X=x+u+i*45,Y=y+i%4*13;
  if(X>-95&&X<1365)zombie(X,Y,.68+i%3*.12,st.t,i+k);
 }
}
function avenue(st){
 const {ct,id}=st,dark=ct>5.5;
 c.drawImage(skyline(0,dark),0,0);street(ct,dark);
 if(id<4){
  rect(556,445,172,39,'#181e35',6);label(id===0?'LAST TRAIN: 8 MIN':id===1?'GRID OFFLINE':'NO SIGNAL',640,472,16,id===0?gold:pink,'center');
 }
 const x=142+span(ct,2,59)*824;
 group(st,Array.from({length:6},(_,i)=>[x+i*37,589+i%3*26,i,id===3?-1:1]),id<2||id>6?'run':'idle',.95);
 if(id>3)crate(476+id*24,497,58,36,true);
 walkers(st,-132+id*6,559,9,1);
 if(id===3){glow(x+78,553,54,'#ffcb8864');for(let i=0;i<3;i++)line(x+74,530+i*5,x+101+i*9,527+i*4,3,gold)}
 if(ct>5.5&&ct<5.9){rect(0,0,W,H,'#beb2df44');sparks(706,447,ct,yellow,10)}
 rain(ct,dark);
}
function alley(st){
 const {ct,id}=st;
 c.drawImage(skyline(0,true),0,0);
 rect(0,486,W,234,grad(0,495,0,720,[[0,'#536079'],[1,'#263b5b']]));
 for(const d of [-1,1]){
  const x=d<0?0:907;
  poly([[x,187],[x+373,232],[x+373,573],[x,614]],d<0?'#3c506b':'#4d4265',5);
  for(let i=0;i<7;i++)line(x,235+i*51,x+370,264+i*44,2,'#b491a35c');
  for(let i=0;i<3;i++)edged(x+29+i*117,296,83,174,'#202e49',5,4);
 }
 edged(497,300,286,275,'#6e6789',6,5);
 const open=span(ct,36,45);
 serviceDoor(644,562,238,open,ct,230);
 if(open<.93)tile(574,499,125,21,'JP · TRAPPED',gold);
 crate(344,504,119,55,true);crate(310,557,86,31);
 const batteryX=lerp(437,721,span(ct,25,37));
 battery(batteryX,ct<37?513:527,ct>18,.98);
 const hand=span(ct,14,32),leave=span(ct,48,59);
 group(st,[[429+hand*236+leave*195,593,0],[454+leave*297,572,2],[374+hand*139+leave*495,580,5],[259+leave*665,608,3],[505+leave*335,590,4]],id>6?'run':id>2?'repair':'idle',.85);
 if(id>=7)ball(1,670+span(ct,42,58)*369,571,.95,ct,1,'run');
 if(id>=5&&id<=7)sparks(727,526,ct,gold,10);
 for(let i=0;i<11;i++)ellipse(rng(i+74)*W,591+rng(i+173)*117,27+rng(i)*51,2.4,'#acc0e055');
 walkers(st,-112,603,6,34);
 rain(ct,true);
}
function platform(st){
 const {ct,id}=st,t=10+ct*.19;
 c.drawImage(skyline(1,true),0,0);station(t,false);
 const repair=span(ct,29,49);
 if(id>=3)gap({broken:true,t:13.3+span(ct,18,54)*7,repair});
 if(id===2||id===3){for(let i=0;i<16;i++)circ(693+(rng(i+60)-.5)*175*span(ct,12,22),491+sin(i)*16+span(ct,13,22)*36,2+rng(i)*4,'#8e8898')}
 for(const d of [-1,1])crate(d<0?343:1006,457,80,35,true);
 const move=span(ct,25,56);
 const xs=[482,573,627,701,747,533].map((x,i)=>x+(i%2?1:-1)*25*span(ct,14,25)+move*(i===1?45:i===5?67:138));
 if(id>=4&&id<=6){edged(471+move*243,490,111,13,'#9dbace',4,3);bolts(471+move*243,490,111,13)}
 group(st,xs.map((x,i)=>[x,492-i%2*14,i,i%3?-1:1]),id>=4&&id<=7?'repair':'idle',.88);
 walkers(st,892,489,6,72,-1);
 if(id>=6&&id<=7)glow(696,497,64,'#c38dea58');
 rain(ct,true);
}
function board(st){
 const {ct,id}=st,q=span(ct,37,48),power=span(ct,7,16);
 c.drawImage(skyline(1,true),0,0);
 rect(0,545,W,175,grad(0,545,0,720,[[0,'#586781'],[1,'#222e4a']]));caution(0,550,W);
 for(const d of [-1,1]){
  const x=d<0?-78:894;edged(x,194,459,320,'#435670',12,5);
  for(let i=0;i<3;i++)edged(x+30,216+i*95,392,82,power>.9?'#2d5369':'#192c51',5,4);
 }
 edged(370,173,539,309,'#344e65',12,5);bolts(370,173,539,309);
 lineProp(401,186,477,'CENTRAL SIGNAL CONTROL',power>.8?aqua:'#ab94b8');
 edged(393,254,493,185,'#163548',11,4);
 for(let i=0;i<10;i++)line(414+i*48,273,414+i*48,420,1,'#3a5868');
 for(let i=0;i<6;i++)line(415,275+i*28,865,275+i*28,1,'#3a5868');
 const up=q>.98?aqua:gold,down=q>.98?'#69829a':pink;
 edgeLine(442,369,547,369,8,'#acc2c0');edgeLine(547,369,664,306,8,up);edgeLine(664,306,854,306,8,up);
 edgeLine(547,369,855,390,7,down);
 label('NORTH PLATFORM',849,294,12,up,'right');label('TRACK B',849,414,12,down,'right');
 if(power>.4)for(const [x,y] of [[443,370],[652,307],[819,307],[841,390]]){circ(x,y,8,q>.98?aqua:yellow);glow(x,y,41,'#75f8cf72')}
 const leverX=720+56*q;
 edgeLine(736,486,leverX,440,9,steel);circ(leverX,437,11,up);
 battery(457,504,.4<power,.88);
 if(id===6||id===7)sparks(leverX,451,ct,gold,12);
 group(st,[[495,543,4],[784,548,2,-1],[675,556,0,-1],[310,585,1,1],[926,555,3,-1],[844,566,5,-1]],id<8?'repair':'idle',.92);
}
function roof(st){
 const {ct,id}=st,t=22.65+span(ct,5,43)*7.4;
 c.drawImage(skyline(2,false),0,0);
 rails(506,ct,false);floorDeck(554);
 for(let j=0;j<7;j++)line(j*199,515,j*199,408,7,'#4e627e');
 for(const x of [147,835,1216])lineProp(x-78,294,141,x===835?'NORTH STAIRS':'MAINTENANCE',gold);
 if(id<2){crate(272,507,126,38,true);crate(692,508,192,32,true)}
 gantry({t,build:span(ct,5,33),up:span(ct,27,45)});
 const up=span(ct,26,47);
 group(st,[[368+up*92,538-75*up,5],[429+up*82,547-75*up,1],[508+span(ct,36,56)*223,558,2],[633+span(ct,39,57)*190,545,3],[705,550,4],[573,548,0]],id<5?'repair':'run',.88);
 walkers(st,1228,615,5,13,-1);
 if(id>6)bolt(791,550,911,555,ct,pink);
 rain(ct,false);
}
function giant(st){
 const {ct,id}=st;
 c.drawImage(skyline(2,true),0,0);rails(506,ct,false);floorDeck(553);
 for(const x of [127,552,1154]){edgeLine(x,549,x,239,12,steel);glow(x+28,235,101,'#b48cff40');edged(x-6,224,72,13,iceish(),4,3)}
 function iceish(){return id>6?aqua:'#c1a6ec'}
 const phase=id<3?1:id<7?2:3;
 const bT=29.35+phase*.25+ct*.069;if(id<9)boss({t:min(38.59,bT),v:54,phase});
 if(id===8||id===9){glow(980,456,160,'#ffab7d73');sparks(988,464,ct,gold,19)}
 if(id>=3&&id<=5)for(let i=0;i<7;i++)bolt(521+i*73,547,581+i*74,550,ct+i,pink);
 const up=id===4||id===5?30:0;
 group(st,[[493,554-up,0],[763+span(ct,25,43)*99,550,1],[643+sin(ct*.33)*61,550,2],[419,538-up,3],[572,552,4],[706,553-up,5]],id>=3&&id<8?'run':'idle',.9);
 if(id===6||id===7){edged(858,466,41,47,'#3d5371',5);edgeLine(879,495,896,472,6,gold);sparks(895,477,ct,aqua,10)}
 rain(ct,true);
}
function trackSet(st,rescue){
 const {ct,id,t}=st;
 c.drawImage(skyline(2,rescue&&id===9?false:true),0,0);
 rails(501,ct,rescue&&ct>49);floorDeck(553);
 for(const x of [80,471,1190]){edgeLine(x,534,x,218,10,'#5d7b94');edgeLine(x,218,x+95,179,8,'#5c7f94');edged(x+76,183,52,14,id>=7?gold:aqua,3,3);glow(x+103,193,84,id>=7?'#ffcb8861':'#75f8cf57')}
 const trainX=rescue?305+span(ct,49,59)*1180:305-(1-span(ct,0,10))*901;
 train(trainX,402,41+ct*.1,true,st.aboard<6,st.aboard);
 const gate=rescue?span(ct,13,24):0;
 serviceDoor(1072,553,128,gate,ct,178);
 if(!rescue&&id>=3||rescue&&id<4)tile(1001,462,166,25,'JP · SERVICE GATE',gold);
 const jp=rescue?span(ct,19,43):0;
 if(!rescue&&id>=3||rescue&&jp<.99)ball(1,1128-jp*655,544-29*sin(jp*Math.PI),.97,t,-1,jp?'run':'idle');
 if(!rescue&&id<4)group(st,Array.from({length:max(1,6-st.aboard)},(_,i)=>[529+i*49-span(ct,7,21)*152,544+i%2*12,i]),'run');
 if(!rescue&&id>=6||rescue&&ct<44){
  const vn=rescue?span(ct,1,13)*(1-span(ct,26,42)):span(ct,34,59);
  ball(0,621+vn*351,548,.99,t,vn>.1?-1:1,rescue&&id<3?'repair':'run');
 }
 if(rescue&&id<5)sparks(1134,481,ct,yellow,11);
 walkers(st,1198,581,7,64,-1);
 if(rescue&&id>=8){glow(1007,170,115,'#ffc88958');rect(0,115,W,156,'#ffdcb423')}
 rain(ct,!rescue||id<8);
}
const art=[avenue,alley,platform,board,roof,giant,st=>trackSet(st,false),st=>trackSet(st,true)];
function draw(t,clean){
 const st=story(t),pose=st.shot[2],camera=preset[st.ch][pose]??preset[st.ch][0],z=camera[2]+sin(st.age*.34)*.024;
 c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
 c.save();
 const dx=Math.min(0,Math.max(W-W*z,W*.50-camera[0]*z)),dy=Math.min(0,Math.max(H-H*z,H*.62-camera[1]*z));
 c.translate(dx,dy);c.scale(z,z);art[st.ch](st);c.restore();
 if(st.age<.19&&st.number)rect(0,0,W,H,'rgba(12,22,39,'+(.38*(1-st.age/.19))+')');
 if(clean)return st;
 const caption=st.shot[1],who=st.shot[0],pm=st.ch===7?aqua:st.ch===6?pink:gold;
 edged(25,21,543,74,'#14263b',12,4);rect(27,28,6,59,pm,3);label(rooms[st.ch],49,53,26);label(st.chapter.objective.toUpperCase(),49,78,14,'#b8d4e0');
 edged(996,21,259,72,'#14263b',12,4);
 const seconds=max(0,480-floor(st.t));const time=floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 label(st.ch===7&&st.aboard===6?'ALL SIX ABOARD':st.ch>=6?'ABOARD '+st.aboard+' / 6':'LAST TRAIN  '+time,1014,53,23,pm);
 label('CITY BLACKOUT · '+(st.ch+1)+' / 8',1014,76,12,'#b8d4e0');
 if(st.age>.26&&st.age<5.52){
  c.save();c.globalAlpha=between(st.age,.26,.42)*(1-between(st.age,5.37,5.52));
  edged(172,628,936,65,'#0e1c32',11,4);rect(176,634,5,53,pm,2);
  label(who,203,651,13,pm);
  label(caption,203,676,21,paper);c.restore();
 }
 if(st.t<1.46){
  c.save();c.globalAlpha=1-between(st.t,1.0,1.46);edged(158,117,333,47,'#16283f',7,3);label('COUNTRY SURVIVAL',177,147,21,aqua);c.restore();
 }
 return st;
}
return {D,draw,story,show};
};
