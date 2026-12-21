// Campaign staging. Coordinates follow the original 1344 x 756 battle map.
window.bunkerDirection=function({kit,ctx,scale,RG,OPEN,SH,TUN,LV,CC,NAME,I,sim}){
 const {push,pop,alpha,clip,box,dot,line,poly,wire,pathL,vert,grad,hor,metal,bolt,stripe,beam,room,crate,rack,lamp,cell,pipe,monitor,fan,ladder,body,speak,glow,sparks,truss,rail,blast,label,flagsign,pole,spr,flash,trail,sky,clouds,world,rand}=kit.art
 const {min,max,sin,cos,PI,abs,floor,round,sqrt,atan2,hypot}=Math
 const sat=t=>max(0,min(1,t)),E=(t,a,b)=>{let q=sat((t-a)/(b-a));return q*q*(3-2*q)},lerp=(x,y,f)=>x+f*(y-x)
 const marks=[
 [12,8,'Giữ chân bằng bọt','BOUNCE FOAM','vn','vn'],
 [16,8,'Chặn ba lối vào','TRIPLE GEL','us','it'],
 [19,8,'Lần theo dấu chân','TRACKER DYE','jp','br'],
 [7.9,8,'Hút sắt mở đường','MAGNET LIFT','de','kr'],
 [16,8,'Đẩy lùi kẻ phá cửa','AIR CUSHION','id','fr'],
 [17,8,'Giữ chân thang','SHOCK BELL','gb','in'],
 [8,8,'Bắn bật chốt khóa','BANK SHOT','tr','se'],
 [17,9,'Cấp điện đèn quét','BACKUP SCAN','co','ca'],
 [13,11,'Sàn kho bị phá','FLOOR BREACH','pl','eg'],
 [8,8,'Bịt đường nhện','ICE SEAL','ng','au'],
 [19,12,'Tời cứu người cuối','LAST LIFT','za','pl'],
 [52,12,'Rút pin dự phòng','POWER RESCUE','th','de'] ]
 const rooms={A:['jp'],B:['br'],C:['it','us'],D:['in'],E:['id'],F:['fr'],G:['de','kr'],H:['co'],gh:['mx'],fo:['se'],am:['tr'],ki:['eg'],mc:['pl'],dr:['ng','au'],ba:['za'],bo:['ar']}
 const timing=n=>marks[n-1]
 // Remote drills use an unmanned crawler when the new arrival is already on gun duty.
 const drivers={C:'it',A:'jp',G:'de',E:'id',D:'in',fo:'se',gh:'mx',H:'co',mc:'pl',ki:'eg',dr:'ng'}
 const layer=(t,fn)=>kit.context(ctx,t,fn)
 function wall(k,x,y,w,h){
  let f=rooms[k]||[]
  push(x,y,0,.5)
  w*=2;h*=2
  room(0,0,w,h,['#865f54','#686576','#695656','#565b6d'][floor((y-324)/76)]||'#72635a',f)
  lamp(w/2,19,58)
  if(['B','E','am','bo'].includes(k)){rack(25,57,w*.47,h-76,k==='am'?2:1);for(let i=0;i<3;i++)crate(w-101+35*(i%2),h-47-29*floor(i/2),35,28)}
  if(k==='gh'){rack(24,54,w-49,h-76,0)}
  if(k==='C'||k==='A'||k==='D'||k==='ba'){
   for(let i=0;i<3;i++)monitor(27+i*(w-56)/3,61,(w-56)/3-4,38,i+(k==='C'))
   metal(22,103,w-44,h-122,'#584f53')
   for(let i=0;i<11;i++)dot(30+i*(w-62)/10,111,2.4,i%2?'#b8ff83':'#ffa534')
  }
  if(k==='G'){metal(39,60,w-80,h-79,'#df9830','#ffde79','#683916');stripe(42,h-37,w-87,12)
   for(let j=0;j<3;j++){cell(w-215,67+j*17,124,14,'#e77130');monitor(49+j*49,66,48,39,j)}}
  if(k==='H'){metal(34,h-47,w-66,25);box(40,h-61,w-78,17,'#ebfff6','#262233',2,5);box(57,59,46,41,'white','#222536',2,4);box(75,64,11,30,'#db2727');box(65,74,31,11,'#db2727');monitor(w-112,57,75,40,1)}
  if(k==='fo'||k==='ki'){metal(23,h-75,w-46,56,'#665552');box(35,h-65,61,36,'#2a2328','#171921',2,3);for(let x=111;x<w-57;x+=38)box(x,h-98,32,24,'#b0c2bd','#262437',2,7);pipe(28,52,w-59)}
  if(k==='mc'||k==='dr'){for(let i=20;i<w-67;i+=66){metal(i,61,64,h-92,'#565467');line(i+7,65,i+54,h-39,'#aca799',3)}pipe(10,h-30,w-22,9);pipe(10,64,w-24,6)}
  pop()
 }
 function terrain(x,n,weather,dig){
  kit.context(x,0,()=>{
   push(0,0,0,2)
   push(0,318-.7*405,0,.7)
   ctxFor(x,sky,-600,-670);ctxFor(x,clouds,-900,-440);ctxFor(x,world,-600,-50);pop()
   if(weather==='night'){box(0,0,1344,318,vert(0,318,'#05102bfc','#173364dc','#223a57a1'));dot(929,106,48,'#e3f2fc');glow(929,106,122,'#b6efef',.4)}
   if(weather==='storm'){box(0,0,1344,318,vert(0,318,'#1d3047ee','#354a60c7','#415d70b0'))}
   for(const a of TUN)if(n+dig>a[4]){
    let [l,r,f,d]=a
    box(l,f-59,r-l,68,vert(f-59,68,'#28191c','#392224','#231821'))
    for(let j=l;j<r;j+=12){dot(j,f-58,3+rand(j)*5,'#402729');dot(j,f+6,3+rand(j+19)*5,'#51322a')}
    lamp(d>0?l+68:r-68,f-53,23)
   }
   for(let i=1;i<n;i++)for(let k of OPEN[i])if(RG[k]){const [a,b,d,f]=RG[k];wall(k,a,b,d-a,f-b)}
   if(n>1){let h=SH[n-1]-320;metal(631,320,48,h,'#4a4654');ladder(655,323,h-6);for(let i=402;i<SH[n-1];i+=78)stripe(632,i,46,6)}
   if(n===12){
    room(199,321,151,329,'#424253',['th','ph','sa'])
    for(let x of [215,291])metal(x,345,12,284)
    for(let y=363;y<628;y+=45){stripe(215,y,11,7);stripe(292,y,11,7);lamp(322,y,19)}
    box(229,350,61,273,'#191d2a')
   }
   pop()
  })
 }
 function ctxFor(x,im,a,b){x.drawImage(im,a,b)}
 function unit(country,x,y,r,o){
  layer(now,()=>{let d=(o.look??1)<0?-1:1;push(x,y,o.rot||0,1+(o.sq||0),1-(o.sq||0));body(country,0,r,r,d,0);pop()})
 }
 let now=0
 const begin=t=>{now=t}
 function camera(L,u){
  const n=L.n,[t,d]=timing(n)
  let focus=E(u,.24,1.81)*(1-E(u,L.b-.14,L.b+1.8)),danger=L.boss?E(u,L.bi-.75,L.bi+2)*(1-E(u,L.bo+1,L.bo+4)):0
  let k=OPEN[n-1][0],r=RG[k]||[200,320,350,652],x=n===1?652:n===12?359:n===6?668:(r[0]+r[2])/2,y=n===1?305:n===6?264:(r[1]+r[3])/2-36
  if(OPEN[n-1].length>1){let q=RG[OPEN[n-1][1]],f=E(u,4,5.9);x=lerp(x,(q[0]+q[2])/2,f);y=lerp(y,(q[1]+q[3])/2-50,f)}
  let zoom=[1.55,1.46,1.25,1.06,1.1,1.1,1.04,1.04,1.015,1.01,1.01,1][n-1]
  let side=sin(u*.43)*max(6,34*(zoom-1))
  if(L.boss&&n!==12){zoom+=danger*.13*(.5+.5*cos((u-L.bi)*.31));side+=danger*112}
  if(n===12&&u>64){let f=E(u,64,65.9)*(1-E(u,67.42,69.17));side-=f*290;zoom+=f*.38}
  return [lerp(666+side,x,focus),lerp(n<4?287:347,y,focus),lerp(zoom,n<3?2.15:n===12?1.43:1.77,focus)]
 }
 function action(L,u,s,have,active){
  layer(u,()=>{
   const n=L.n
   for(const k of active){let rect=RG[k];if(!rect)continue;let [x,y,w,h]=rect
    if(k==='G'||k==='C')fan(w-29,h-33,17,6)
    if(k==='fo'||k==='ki'){glow(x+32,h-22,33,'#ff8118',.68+sin(22*u)*.19);for(let j=0;j<5;j++)dot(x+22+5*j,h-22,2.76,j%2?'#ffb50c':'#fa5620',null,0,6+3*cos(21*u+j*5))}
    if(k==='A'){let a=u*2.6;dot(x+39,y+41,10,'#113c34','#53b991',1);line(x+39,y+41,x+38+10*cos(a),y+41+10*sin(a),'#70ffcd',1.5)}
    if(k==='mc'){let X=x+62+134*(.5+.5*sin(u*1.67));for(let j of [-18,18]){dot(X+j,h-19,5,'#bdb2a1','#191925',1);line(X+j,h-19,X+j+4*cos(X/5),h-19+4*sin(X/5),'#161720',1.5)}metal(X-27,h-34,54,13,'#d08e36');stripe(X-24,h-31,48,6);crate(X-16,h-52,32,18)}
    if(k==='dr'){push(w-8,h-42,0,.49);spr('drill',0,0,126,116,-2.35+.025*sin(u*39));sparks(54,1,u,6,.61);pop()}
   }
   for(const [q,x,h] of [['vn',606,60],['us',747,63],['br',511,49],['kr',804,57],['fr',443,163],['ca',379,69],['tr',892,64],['gb',702,129],['za',966,72],['ar',314,58],['ph',1095,72]]){
    if(have.includes(q))pole(q,x,317,q==='vn'&&n>1?h+54:h,24)
   }
   if(n>=11&&((n===11&&u>=timing(n)[0]+timing(n)[1])||n>11))quarantine()
  })
 }
 function quarantine(){
  box(353,573,273,73,'#211c25e8');for(let i=0;i<25;i++)dot(358+i*10.7,635-rand(i+20)*12,8+rand(i)*11,'#473536','#201922',1)
  for(let x=371;x<625;x+=63){line(x,574,x+22,642,'#67433b',8);line(x+2,574,x+24,642,'#9c7860',2)}
  metal(603,568,27,80,'#943429');stripe(606,572,20,8);stripe(606,637,20,8);dot(616,591,4,'#ff4731');glow(616,591,19,'#ff4731',.62)
  label('SEALED',478,603,17,'#ffe6a6','#211920',4)
 }
 function build(L,u){
  layer(u,()=>{
   const n=L.n
   for(let [i,k] of OPEN[n-1].entries()){
    let [a,b,x,y]=RG[k]||[195,322,350,652],d=a<640?-1:1
    let t=2.5+2*i,g=E(u,t+.1,t+1.7),f=u-t
    if(u<t||f>2.3)continue
    let X=d<0?lerp(x,a,g):lerp(a,x,g)
    push(X,y-24,0,d*.58,.58)
    alpha(E(f,0,.23)*(1-E(f,1.7,2.28)))
    metal(-64,-28,45,39,'#e59627','#ffde7b','#6e451c');stripe(-64,1,45,9)
    for(let j=0;j<4;j++)dot(-58+j*11,14,6,'#706978','#151727',1)
    poly([-20,-30,5,-6,-20,13],vert(-28,40,'#fcf3d0','#5f6a7d','#363548'),'#151724',2)
    for(let j=0;j<3;j++){let z=(j+(u*13)%1)*6;line(-22+z,-27+z,-15+z,13-z,'#383740',3)}
    if(g<1)sparks(0,-4,u,13,.8,false,-.58)
    if(f>1.5)sparks(-44,-24,u,16,.76,true)
    if(drivers[k])body(drivers[k],-82,24,19,1,1,.7)
    else {metal(-61,-49,19,17);dot(-52,-40,6,aqua,ink,1);glow(-52,-40,12,aqua,.7)}
    pop()
   }
   if(n===1&&u<=3.05){
    const go=E(u,0,1.38),to=E(u,2.32,3)
    const x=524+104*go+71*to
    body('vn',x,317,13,1,1,(1-go)+to)
    if(go<1)crate(x-15,275,30,14)
    if(u>1&&u<2.85){
      let a=-1.12+1.93*abs(sin((u-1)*5.9))
      push(638,300,a);line(0,0,29,0,'#cc9651',4);metal(23,-7,7,14);pop()
      if(a>.68)sparks(657,318,u,8,.47)
    }
   }
   if(n>1&&n!==6&&n!==12&&u<7.14){
    let [id,tool,X,Y]=L.add.find(([id,,x,y])=>y<=300)||L.add[0]
    if(Y>300)return
    let a=E(u,.25,1.38),b=E(u,1.64,3.12),d=X<650?1:-1,st=E(u,3,4.35)
    let y=281-82*a+82*b
    push(X,318,0,d,1);alpha(a*(1-st))
    truss(102,0,102,-175,13);truss(-18,-175,119,-175,13)
    for(let s of [-1,1]){line(6*s,-175,6*s,y-350,'#20202a',1.6);line(6*s,y-350,28*s,y-331,'#242534',1.5)}
    metal(-8,y-357,16,11,'#eeac2f');metal(-34,y-331,68,27,'#53596b');stripe(-30,y-324,60,8);pop()
   }
  })
 }
 function twin(u,shot){
  let result
  layer(u,()=>{
   let a=shot?atan2(shot.y-231,abs(shot.x-655)):-.09,d=shot&&shot.x<655?-1:1
   let recoil=shot?max(0,1-(u-shot.t)*4):0
   let q=E(u,.65,2.9),g=E(u,2.87,5.4),lift=81*q,ax=655+155*(1-g),ay=231-89*sin(g*PI)
   if(shot||u>=5.4)q=g=1,lift=81,ax=655,ay=231
   metal(620,307,71,11);for(let j of [-1,1]){line(655+j*25,305,655-j*25,305-lift*.83,'#242431',9);line(655+j*25,305,655-j*25,305-lift*.83,'#efa929',5)}
   metal(617,301-lift*.83,76,10);stripe(619,303-lift*.83,72,6)
   // The rifle platform travels with its lift. The gunner has a saddle on the carriage.
   const top=253-48*E(u,.68,3.1)
   for(const x of [620,646]){metal(x,top,6,291-top,'#73819a');metal(x-2,257,10,39,'#986438')}
   metal(610,top,47,8);stripe(612,top+1,43,6)
   metal(ax+5,ay-17,29,7);line(ax+10,ay-13,ax+10,ay-4,ink,3)
   if(g<1){truss(795,316,795,78,15);truss(628,78,820,78,13);for(let k of [-1,1])line(ax+8*k,79,ax+27*k,ay-10,'#171627',1.8)}
   push(ax,ay,0,.48*d,.48);rail(0,0,a,recoil*21);pop()
   if(g>=1){if(u>5.48&&u<6.27)sparks(671,239,u,8,.39,true);result=[655+78*d*cos(a),231+78*sin(a)]}
  });return result
 }

 const ink='#141525',yellow='#ffc632',aqua='#72faff'
 function count(L,u){
  const a=sim(L).D;let lo=0,hi=a.length
  while(lo<hi){const mid=(lo+hi)>>1;if(a[mid]<=u)lo=mid+1;else hi=mid}
  return L.k0+lo
 }
 function head(L,u,have,title,lane){
  if(!kit.settings.hud)return
  layer(u,()=>{
   let n=L.n,b=!!L.boss&&u>=L.bi&&u<L.bo+1,up=L.add.find((q,i)=>u>2.5+i*2&&u<4.5+i*2)
   let name=title||(up?up[1]:L.t)
   box(24,22,441,80,'#132037ef','#0a1124',3,13);box(24,22,87,80,vert(22,80,'#ffe984',yellow),ink,2,12)
   label('LEVEL',68,41,18,ink,null);label(n+'',68,74,44,'#fff',ink,6)
   label(name,128,49,25,'#fff',ink,2,'left')
   let countries=up?[up[0]]:have.slice(-3)
   countries.forEach((v,i)=>flagsign(v,128+i*33,70,28,17))
   label(up?NAME[up[0]]:have.length+' / 25 COUNTRIES',137+countries.length*33,79,17,'#b8eaff',null,0,'left')
   box(1680,22,214,64,'#142038f5','#adf881',3,11)
   label('KILLS',1696,54,19,'#b2ff7c',ink,2,'left')
   label(count(L,u).toLocaleString('en-US'),1877,55,33,'#fff',ink,3,'right')
   if(b&&!lane){
    const hits=sim(L).S.filter(q=>q.boss&&q.h<=L.bo),lost=hits.filter(q=>q.h<=u).length
    const hp=u>=L.bo?0:max(.046,1-lost/max(1,hits.length)*.96)
    label(['','','','','DRILL WYRM','','','GRAVE EXCAVATOR','','','BROOD MATRIARCH','','BUNKER KING'][n],960,46,27,'#fff4ca',ink,6)
    box(737,70,446,17,'#311725',ink,3,8);if(hp)box(741,73,438*hp,11,'#f34445',null,0,5)
   }
   const warn=L.boss?L.bi-2.05:L.warnAt
   let won=L.boss&&u>L.bo+.66&&u<L.bo+3.4
   if(!lane&&(won||u>warn&&u<warn+1.84)){
    let text=won?(n===12?'THE KING IS DOWN!':'BOSS DEFEATED'):(L.boss?'BOSS INCOMING':L.warn)
    push(960,985);box(-299,-32,598,64,won?'#12774c':'#801f31',ink,4,10)
    label(text,0,0,31,'#fff',ink,5);pop()
   }
  })
 }
 function shotFX(q,m,u){
  let f=(u-q.t)/(q.h-q.t)
  if(f<0||f>1.3||!m)return
  layer(u,()=>{
   let p=sat(f),X=lerp(m[0],q.x,p),Y=lerp(m[1],q.y,p),a=atan2(q.y-m[1],q.x-m[0])
   if(f<1.01&&q.k==='cannon'){
    let dx=lerp(m[0],q.x,max(0,p-.54)),dy=lerp(m[1],q.y,max(0,p-.54))
    line(dx,dy,X,Y,'#19acfc64',14);trail(dx,dy,X,Y,5,aqua)
    glow(X,Y,29,'#54edff',.92)
   }
   if(f<.39&&['mg','rifle','drone'].includes(q.k))flash(...m,a,q.k==='drone'?.29:.44)
   if(f>=1&&q.k!=='tesla')sparks(q.x,q.y,u,7,.27,q.k==='cannon',cos(a))
  })
 }
 function stage(L,u,hide=false){
  const n=L.n,[mark,dur,vi,name,who,other]=timing(n),t=u-mark
  if(t<0||t>=dur)return false
  ctx.setTransform(scale,0,0,scale,0,0)
  layer(t,()=>{
   const q=t/dur, e=(a,b)=>E(q,a,b),focus=n>8?e(.04,.28)*(1-e(.72,.995)):e(.01,.74)
   const sc=(n===11?1.19:1.12)+focus*(n===11?.165:.084),cx=960+(n===11?-73:78)*focus,cy=n===11?609+18*focus:550+38*focus
   push(960,540,0,sc);ctx.translate(-cx,-cy)
   const roof=n<3
   box(-100,-100,2120,1280,roof?'#8dd5fe':'#261d25')
   function ground(){
    push(0,290);ctx.drawImage(sky,-600,-670);ctx.drawImage(clouds,-900+t*6,-440);ctx.drawImage(world,-600,-50);pop()
    if(n===1){spr('hut',612,695,446,0,0,1,.5,1);for(let k=0;k<7;k++)metal(784,656-k*29,65,28,'#a36233','#e5b06f','#5e3525')}
    else{room(305,531,525,180,'#7e644f',['us','it']);ladder(422,428,265);rack(492,593,128,96,1);beam(348,518,502,22);stripe(348,519,502,8)}
    if(n===2)for(let j=0;j<3;j++){let Y=454+j*119;metal(880,Y,729,16);stripe(881,Y+3,727,8)}
   }
   function underground(){
    ctx.drawImage(world,-600,-480,3100,1580)
    box(0,0,1920,1080,'#30212e78')
    room(193,301,535,414,'#735242',[who,other])
    room(720,301,531,414,'#63545c',n>8?['jp','it','pl']:['vn','us','it'])
    for(let x of [424,885,1118])lamp(x,328,99)
    for(let i=0;i<4;i++){crate(264+i%2*73,655-Math.floor(i/2)*48,69,45);pipe(225,405+i*16,354)}
    monitor(292,493,152,88,1);fan(571,516,52,6)
    ladder(675,265,431)
    if(n>8){room(490,709,1025,254,'#53404a',['pl','de','jp']);ladder(675,647,295);lamp(963,727,98);rack(774,785,203,143,2);for(let i=0;i<3;i++)crate(1206+i*67,887,64,49)}
    if(n===9){
     box(1452,742,491,205,vert(742,205,'#32232b','#191826','#39292e'))
     for(let x=1510;x<1920;x+=162){metal(x,742,18,198,'#705549');wire(x,766,x+162,766,43,ink,5)}
     beam(1452,937,500,18);lamp(1572,756,66)
    }
    const deckY=n===11?941:694
    box(1234,deckY-243,720,252,vert(deckY-243,252,'#32232b','#191826','#39292e'))
    for(let j=0;j<44;j++)dot(1237+j*16,deckY-236,9+rand(j+185)*13,'#584239',ink,1)
    for(let x=1280;x<1900;x+=211){metal(x,deckY-244,22,248,'#846148','#c89b5f','#4a382f');wire(x,deckY-221,x+208,deckY-221,65);lamp(x+79,deckY-202,48)}
    beam(1220,deckY,720,22)
    // Cables and gauges tie the close shots to the occupied rooms above.
    for(let j=0;j<4;j++){
     let x=472+j*32
     metal(x,605,27,83,'#565343');cell(x+1,612,25,16,j%2?'#ff994e':'#72e791')
     for(let z=0;z<4;z++)line(x+6,649+z*7,x+20,649+z*7,ink,3)
    }
    pipe(729,401,499);pipe(729,418,499,6)
    if(n!==11){rack(1075,465,120,115,n%3);monitor(756,465,108,65,2);stripe(742,695,468,10)}
    for(let i=0;i<3;i++)wire(810+i*20,328,1242,339,60+i*13,['#20202e','#906343','#282838'][i],4)
   }
   if(roof)ground();else underground()
   const mob=(x,y,i,h=132,rot=0,kind='z1',mirror=1)=>{
    let id=kind+(kind[0]==='z'?floor(t*12+i)%6:floor(t*5+i)%2)
    if(kind==='rat'||kind==='sbaby')id=kind
    dot(x,y,h*.29,'#12111c88',null,0,6)
    push(x,y,rot,mirror,1);spr(id,0,-abs(sin(t*9+i))*4,h*I[id].width/I[id].height,h,0,1,.54,1);pop()
   }
   function foam(x,y,r,col='#ffe255'){
    for(let i=0;i<9;i++){let s=r*(.23+rand(i+4)*.23),a=x+sin(i*6.91)*r*.68,b=y-s-cos(i*6.91)*r*.26
     dot(a,b,s,col,'#59442c',2);dot(a-s*.32,b-s*.42,s*.24,'#fffcdb')}
   }
   const nozzle=(x,y,rot,co,fire=0)=>{
    push(x,y,rot);metal(-13,-21,53,42,co);metal(35-fire*10,-12,69,24);metal(86-fire*10,-17,19,34,co);stripe(-11,-7,34,13);pop()
   }
   const speech=(x,y,msg,a,b)=>{push(x,y,0,1.52);speak(0,0,msg,a*dur,b*dur);pop()}
   function pulse(x,y,r){
    for(let k=0;k<4;k++){let w=r-k*41;if(w>0&&w<691){push();alpha(1-E(w,361,691));dot(x,y,w,null,'#62dfff94',15);dot(x,y,w,null,'#fffeef',5);pop()}}
   }
   function patrol(x,y,n=6){for(let j=n-1;j>=0;j--)mob(x+j*92,y+j%2*4,j,112+rand(j+3)*44,0,j%3===0?'z2':'z0')}
   if(n===1){
    let f=sat((q-.28)/.34),x=lerp(883,1113,f)
    const hit=1-e(.59,.82)
    patrol(1490-379*e(0,.62),693)
    push(810,688,sin(t*28)*.045*hit)
    for(let k=0;k<5;k++)metal(-31,-40*(k+1),63,39,'#a87141','#f0c384','#67342a')
    pop()
    body('vn',728,609,41,1,1,.2)
    nozzle(785,570,-.04,yellow,1-e(.28,.35))
    if(f>0&&f<1)dot(x,f<.56?567+108*(f/.56)**2:675-56*sin((f-.56)/.44*PI),17,yellow,ink,3)
    if(f===1){foam(1100,699,62*e(.62,.7));let angle=lerp(0,-.8,e(.65,.86));push(777,586,angle);metal(-11,0,24,137,'#995529','#ffce76','#522f21');pop()}
    speech(710,488,'HOLD IT!',.05,.36)
   }else if(n===2){
    for(let i=0;i<3;i++){
     let b=e(.28+i*.037,.56+i*.024)
     let y=451+119*i,x=1670-e(0,.56)*481
     for(let j=2;j>=0;j--)mob(x+j*123,y,j,103,0,'cr')
     if(b>0&&b<1){let xx=lerp(878,1155,b),yy=lerp(545,y-23,b);trail(xx,yy,xx-35,yy-(i-1)*14,11,'#ff9e10');dot(xx,yy,16,yellow,ink,3)}
     if(b===1)foam(x-20,y,49*e(.56+i*.024,.64+i*.024),'#ffa822')
    }
    body('it',617+117*e(.62,.89),692,35,1,1,1);body('us',705,517,39,1,2)
    nozzle(775,546,0,yellow);speech(710,404,'ALL THREE!',.02,.36)
   }else if(n===3){
    let x=1510-501*e(.02,.79)
    for(let i=0;i<6;i++)mob(x+i*103,689,i,92,0,'cr')
    for(let j=0;j<11;j++)spr('sm0',1283+207*sin(j*18+q*3),575+sin(j)*43,230,0,j+t*.18,.69*(1-e(.21,.8)))
    body('jp',782,691,44,1,1);nozzle(830,649,-.12,'#bc45e8')
    if(q>.21&&q<.74)for(let j=0;j<47;j++){let a=(j/47+t*1.8)%1;dot(933+450*a,630+a*104*sin(j*77)-37*a,2+12*a,'#cf57ef9e')}
    for(let j=0;j<13*e(.24,.79);j++)dot(1531-j*41,678+j%2*12,12,'#e17aff',ink,1,5)
    body('br',422+209*e(.4,.87),690,33,q>.33?1:-1,2,1);speech(640,564,'THIS WAY!',.61,.94)
   }else if(n===4){
    const f=e(.25,.77)
    body('de',796,693,43,1,1);body('kr',1380-325*e(.68,.96),692,41,-1,1,1)
    push(923,450);metal(-48,-106,96,27);for(let k of [-1,1]){metal(k*42-14,-96,28,86,'#ce383f');metal(k*42-14,-24,28,27)}pop()
    if(q>.22&&q<.81)for(let i=0;i<4;i++){let r=(i/4+q*4)%1;dot(928,447,76+r*172,null,'#79faff97',4,35+r*127)}
    for(let i=0;i<15;i++){let k=E(f,rand(i+54)*.4,.7+rand(i+88)*.3);push(lerp(1031+sin(i)*81,919+sin(i)*41,k),lerp(661-floor(i/3)*34,463+cos(i)*19,k),k*(2+i));metal(-26,-11,56,23);bolt(13,1,4);pop()}
    speech(1093,550,'CLEAR!',.74,.98)
   }else if(n===5){
    let k=e(.42,.51)*(1-e(.51,.77)),fly=e(.46,.88)
    let x=1506-356*e(.02,.42)+493*fly
    mob(x,688-158*sin(fly*PI),0,199,fly*.76,'br')
    box(1047,664-85*k,182,27+85*k,'#fd832b',ink,5,13)
    for(let j=1;j<=3;j++)line(1054,670-k*24*j,1221,670-k*24*j,'#ffb656',4)
    body('id',797,690,42,1,2);wire(810,682,1045,677,13,ink,8);metal(834,642,91,49);dot(872,640,18,'#da512d',ink,3)
    if(fly>.76)for(let i=0;i<9;i++)pathL([1144,698,1143+35*cos(i),701+15*sin(i)],'#261a20',3)
    speech(783,567,'BOUNCE!',.2,.51)
   }else if(n===6){
    let f=e(.35,.72)
    patrol(1510-510*e(0,.36)+452*f,693)
    body('gb',751,690,40,1,2);body('in',1425+119*e(.01,.76),690,39,-1,1,.6)
    push(866,531,.4*sin(33*t)*e(.29,.36)*(1-e(.54,.94)));line(0,-101,0,0,ink,8);dot(0,6,27,'#b5752c',ink,4)
    poly([-29,-46,-49,-9,-68,4,67,4,47,-9,31,-46,0,-65],yellow,ink,4);pop()
    if(q>.35)pulse(863,561,(q-.35)*1630)
    speech(1514,542,'WAIT!',.59,.97)
   }else if(n===7){
    let f=e(.22,.68),r=f<.5?2*f:2*f-1
    body('tr',785,694,43,1,1);body('se',1446-303*e(.72,.94),693,37,-1,1,1)
    nozzle(834,625,-.74,'#48bdd7')
    let open=e(.68,.84);metal(1187,417-207*open,47,277,'#844741');stripe(1189,656-207*open,43,18)
    metal(1090,480,99,96);dot(1261,509,17,open?'#52fe92':'#fe463b',ink,4)
    metal(1030,362,122,16,'#5f7279')
    if(f>0&&f<1){let x=f<.5?lerp(909,1102,r):lerp(1102,1261,r),y=f<.5?lerp(555,398,r):lerp(398,509,r)
     line(909,555,min(x,1102),f<.5?y:398,'#4aeaff75',7);if(f>.5)line(1102,398,x,y,'#4aeaff84',6)
     dot(x,y,15,aqua,ink,3);glow(x,y,43,'#24e9ff',.85)}
    if(abs(f-.5)<.064)sparks(1100,397,t,20,1,true)
    if(open>0&&open<1)sparks(1260,505,t,15,1,true)
    speech(770,537,'ONE SHOT!',.02,.28)
   }

   if(n===8||n===12){
    let v=e(.17,.54),back=e(.5,.82),b=n===12
    body(who,770,691,44,1,1)
    if(b){patrol(1520-393*e(0,.5)+392*back,693);if(q>.48)pulse(860,569,(q-.48)*2111);if(q>.71)foam(1408,694,69*e(.71,.84),'#ffe58b')}
    let x=(b?1040:1280)-e(.52,.91)*(b?409:412)
    body(other,x,691,40,-1,1,1)
    if(b)cell(x-43,584,87,25,'#4fd7ae');else{crate(1102,643,81,51);dot(1048,606,14,'#63ffb5',ink,2)}
    metal(791,629,74,64);cell(799,646,58,21,'#4fd7ae')
    dot(824,553,43,'#5c6e7c',ink,3);dot(837,555,28,aqua,ink,2)
    let yy=312+281*v
    ctx.save();ctx.beginPath();ctx.rect(0,0,1920,1080);ctx.moveTo(840,537);ctx.lineTo(1680,yy-211);ctx.lineTo(1680,yy+256);ctx.lineTo(840,574);ctx.closePath();ctx.fillStyle='rgba(2,11,27,'+(.78-.4*back)+')';ctx.fill('evenodd');pop()
    poly([840,537,1680,yy-211,1680,yy+256,840,574],'#5bedff2f','#7de9ff94',3);glow(837,555,84,'#79f7ff',.76)
    speech(x,549,b?'POWER SAFE!':'FOUND YOU!',.63,.98)
   }else if(n===9){
    let f=e(.18,.41),p=e(.42,.67),turn=e(.55,.74)
    body('eg',540+180*e(.45,.89),692,37,1,1,1)
    body('pl',843,691,41,1,1)
    for(let j=0;j<3;j++)crate(1120+j*55,648+243*f,54,41)
    for(let i=0;i<7;i++)pathL([1160,703,1160+sin(i)*140*f,706+cos(i)*28*f],'#18121a',6)
    box(1148-96*f,689,197*f,56,'#251e29')
    for(let s of [-1,1]){push(1150+s*99,695,-s*f*1.34);beam(s===1?-96:0,0,96,20);pop()}
    if(q>.19&&q<.49)for(let i=0;i<18;i++){let r=(i*.51+t)%1;dot(1142+97*sin(i),704+202*r,6+rand(i)*8,'#724632',ink,1)}
    for(let j=0;j<7;j++)mob(1602-j*81-234*p+286*e(.78,.95),939,j,131,0,'z0')
    push(918,630,turn*.9);metal(-37,-28,137,47);stripe(-22,-18,101,15);dot(0,0,23,yellow,ink,4);pop()
    if(q>.67&&q<.76){let k=e(.67,.76);trail(976,709,976+175*k,709+138*k,8,aqua);dot(976+175*k,709+138*k,12,aqua,ink,2)}
    if(q>.76)pulse(1151,847,1852*(q-.76))
    speech(839,564,'BELOW US!',.19,.53)
   }else if(n===10){
    let f=e(.19,.48)*(1-e(.74,.93))
    for(let j=0;j<6;j++)mob(1662-450*e(0,.4)+j*70-107*e(.89,1),688,j,77,0,'sbaby')
    for(let i=0;i<7;i++)spr('sm1',1182+cos(i)*224,537-79*sin(t+i),218,0,i,.45*(1-e(.19,.58)))
    body('ng',741,688,41,1,1);nozzle(811,612,.14,'#84cff8')
    if(q>.18&&q<.55)trail(915,626,1137,649,16,'#8de7fd')
    body('au',1108-551*e(.42,.73),689,38,-1,2,1)
    for(let k=0;k<5*f;k++)foam(1180+17*sin(k),673-k*43,69,'#d7faff')
    if(q>.75&&f>0)sparks(1181,635,t,17,1,true)
    speech(726,553,'RUN!',.37,.58)
   }else if(n===11){
    let f=e(.29,.61),pass=e(.6,.76),close=e(.78,.94)
    let X=1057-403*pass,Y=938-287*f
    body('za',550,692,42,1,1,.25)
    for(let j=0;j<6;j++)mob(1652-450*e(.01,.9)+j*86,938,j,119)
    box(967,687,176,59,'#241f2a')
    truss(833,691,833,385,23);truss(585,382,1122,382,21)
    let y=477+369*e(.01,.24)-288*f
    let hookX=1057-403*pass
    for(let i of [-11,11])line(hookX+i,398,hookX+i,y,ink,5)
    metal(hookX-28,367,56,39,'#dc9e28');dot(hookX,y,20,yellow,ink,3)
    line(hookX,y+11,hookX,y+38,ink,5)
    if(q<.24){metal(1000,938,114,12);stripe(1003,940,108,8)}
    if(q>=.24){for(let i of [-48,48])line(hookX,y+25,hookX+i,Y,ink,4);metal(X-57,Y,114,12);stripe(X-54,Y+2,108,8)}
    body('pl',X,Y,39,-1,1)
    metal(918,274+close*175,58,240,'#8c4b33');stripe(921,484+close*175,52,26)
    dot(947,444+close*175,12,close>.92?'#ec3529':'#69e69d',ink,3)
    if(close>.95)sparks(944,685,t,11,.71)
    speech(X,Y-121,'PULL!',.11,.4);speech(708,526,'SEAL IT!',.73,.96)
   }
   pop()
  })
  if(!hide)head(L,u,L.have,name,true)
  return true
 }
 function final(L,d,kills){
  layer(d,()=>{
   push(0,0);box(0,0,1920,1080,'#0a102754')
   box(289,84,1342,152,'#121b32f7','#ffd244',4,22)
   label('25 FLAGS SAFE',960,139,73,'#fff3af',ink,6)
   label('LOWER VAULT LOST   /   BACKUP POWER ONLINE',960,201,33,aqua,ink,4)
   for(let i=0;i<25;i++){const k=CC[i],q=E(d,.07*i,.07*i+.24);if(!q)continue
    const x=248+i%9*178+(i>=18?178:0),y=416+183*floor(i/9)
    push(x,y,0,q);body(k,0,0,53,sin(i+d)>0?1:-1,0,.28);label(NAME[k],0,31,20,'#fff',ink,5);pop()}
   label(kills.toLocaleString('en-US')+' ZOMBIES DOWN    /    12 LEVELS',960,921,42,'#fff',ink,7)
   if(d>7)label('WHICH COUNTRY SAVED THE BUNKER?',960,998,32,yellow,ink,5);pop()
  })
 }
 return {timing,terrain,unit,begin,camera,action,build,twin,head,shotFX,stage,final}
}
