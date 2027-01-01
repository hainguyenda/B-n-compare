// ===================== The road: sky, far city, side props, asphalt =====================
// Every place of the film is a stretch of one long road out of the zombie city. The camera looks from the side;
// world y = 0 is the road surface, up is negative. cam = where the middle of the screen looks, z = zoom.
let cam={x:0,y:-260,z:1}
const W2S=(x,y)=>[960+(x-cam.x)*cam.z,540+(y-cam.y)*cam.z]
const PAL={
 dusk:{sky:['#241a46','#6e3168','#d8604a','#ffc27a'],sun:[1380,520,'#ffd9a0'],far:['#3b2552','#2a1a40'],win:'#ffcf6a',mid:'#24162f',road:['#3a3442','#221e2a'],stripe:'#f2dc8a',curb:'#8d8494',haze:'#ff9a6a'},
 grey:{sky:['#1d2f3b','#3f6470','#93b0a8','#d9d3ae'],sun:[420,300,'#fff3c8'],far:['#2d4852','#203640'],win:'#ffe39a',mid:'#1a2a30',road:['#6e6455','#463e34'],stripe:'#e0d39a',curb:'#9a9080',haze:'#c9dccc'},
 junk:{sky:['#150b26','#4a1a45','#b23a38','#f0923e'],sun:[1500,470,'#ffb86a'],far:['#381634','#230d24'],win:'#ff9a4a',mid:'#1c0c20',road:['#4c3b2f','#2b211b'],stripe:'#c8965a',curb:'#6e5648',haze:'#ff7a4a'}}
function sky(P){
 box(0,0,1920,1080,vert(0,1080,...P.sky));const [sx,sy,sc]=P.sun;
 lite(sx,sy,420,sc,.5);dot(sx,sy,64,sc);dot(sx,sy,64,null,'#ffffff55',3)
 // flat painted cloud bands with a darker belly, drifting slowly
 for(let i=0;i<7;i++){const w=380+260*rand(i*7),x=((i*443-T*(8+6*rand(i))-cam.x*.03)%2500+2500)%2500-300,y=120+300*rand(i*3+1),h=38+30*rand(i*5)
  push(x,y);blob([0,0,w*.18,-h*.9,w*.42,-h*1.3,w*.66,-h,w*.86,-h*.7,w,0],P.sky[2]+'cc',null,0,.6);blob([w*.05,0,w*.3,-h*.35,w*.62,-h*.5,w*.95,0],P.sky[1]+'aa',null,0,.6);pop()}
}
// far city: blocky towers, a few lit windows, tiled by the camera
function farCity(P){
 const k=.12,o=-cam.x*k*cam.z,base=540+(0-cam.y)*cam.z*.55+40
 for(let L=0;L<2;L++){const kk=L?1.6:1;for(let i=-2;i<16;i++){const sd=i*13+L*101,w=(90+120*rand(sd))*kk,h=(140+300*rand(sd+1))*kk*(L?.8:1),x=((i*170*kk+o*(L?1.7:1))%(2720*kk)+2720*kk)%(2720*kk)-300
  const col=P.far[L];box(x,base-h,w,h+400,col);if(rand(sd+4)<.4)box(x+w*.3,base-h-30*kk,w*.12,30*kk,col);if(rand(sd+5)<.3){line(x+w*.7,base-h,x+w*.7,base-h-60*kk,col,4*kk);}
  for(let r=0;r<h/26-1;r++)for(let q=0;q<w/22-1;q++)if(rand(sd*7+r*31+q)<.08)box(x+8+q*22,base-h+14+r*26,9*kk,12*kk,P.win+(L?'':'99'))}}
 box(0,base-10,1920,600,vert(base-10,200,P.haze+'33',P.haze+'00'))
}
// the road itself, drawn in world space
function road(P,kind){
 const x0=cam.x-960/cam.z-200,x1=cam.x+960/cam.z+200,y1=cam.y+540/cam.z+60
 box(x0,-8,x1-x0,y1+8,vert(-8,y1,...P.road));box(x0,-14,x1-x0,14,P.curb,K,3)
 if(kind==='lot'){for(let x=floor(x0/300)*300;x<x1;x+=300){poly([x,6,x+14,6,x-50,y1,x-64,y1],P.stripe+'cc')}}
 if(kind==='gravel'){for(let i=floor(x0/40);i<x1/40;i++){const x=i*40+30*rand(i),y=14+200*rand(i+9);dot(x,y,3+4*rand(i*3),'#00000033',null,0,2+2*rand(i));dot(x-1,y-1,2+3*rand(i*3),'#ffffff18')}for(let x=floor(x0/520)*520;x<x1;x+=520)box(x,40,260,10,'#00000022',null,0,5)}
 if(kind==='mud'){for(let i=floor(x0/210);i<x1/210;i++){const x=i*210+120*rand(i),y=30+150*rand(i+5),w=70+110*rand(i*2);dot(x,y,w,'#1a120e88',null,0,12+10*rand(i));dot(x-w*.2,y-3,w*.5,'#ff9a5a22',null,0,4)}}
}
function lamppost(x,on=1){push(x,0);box(-6,-420,12,420,'#3a3346',K,3,3);box(-10,-20,20,20,'#2a2434',K,3);poly([0,-420,70,-430,70,-418,0,-408],'#3a3346',K,3);box(52,-430,44,14,'#2a2434',K,3,4);if(on)lite(74,-410,120,'#ffd37a',.55*on);pop()}
// a fictional supermarket front: MEGA MART, a dead sign, automatic doors, a trolley rack
function martFront(x0,w,doorOpen){
 push(x0,0);const h=520;box(0,-h,w,h,vert(-h,h,'#c9b89a','#9a8a70'),K,5);box(-20,-h-20,w+40,40,'#7a2a2a',K,5);for(let i=0;i<w;i+=60)box(i,-h+40,30,36,'#00000018')
 // sign: one letter dead
 const L='MEGA MART';c.font='110px '+F1;for(let i=0;i<L.length;i++){const on=i!==2||(F%40<3);label(L[i],w/2-300+i*75,-h+115,110,on?'#ffe07a':'#6a5a3a',K,10,'center',F1);if(on&&i!==2)lite(w/2-300+i*75,-h+115,70,'#ffcf5a',.12)}
 // windows with posters and a broken pane
 for(const [a,b] of [[40,w/2-180],[w/2+180,w-40]]){box(a,-330,b-a,260,vert(-330,260,'#2a3a4a','#121a24'),K,5);for(let q=a+20;q<b-60;q+=120){box(q,-300,80,100,'#e8d8b0',K,3);box(q+10,-290,60,40,'#d8503a');box(q+10,-240,60,8,'#3a2a2a');box(q+10,-226,40,8,'#3a2a2a')}crk([a+60,-330,a+90,-280,a+70,-230,a+110,-190],8,'#e8f4ff88')}
 // doors
 const d=doorOpen;box(w/2-170,-330,340,330,'#0c1016',K,6);box(w/2-165,-325,160-150*d,320,'#5a7a8a88',K,3);box(w/2+5+150*d,-325,160-150*d,320,'#5a7a8a88',K,3);box(w/2-190,-350,380,26,'#3a3a44',K,4);lite(w/2,-200,140,'#8aff9a',.15*d)
 pop()
}
function rack(x,n=4){push(x,0);push();alpha(.75);for(let i=1;i<n;i++)trolley(i*-30,0,.92,{ghost:1,plain:1});pop();box(-120,-130,180,10,'#8a2a2a',K,3,3);line(-110,-120,-110,0,K,6);line(50,-120,50,0,K,6);pop()}
// chain-link fence with barbed top
function fence(x0,x1,h=260){push(0,0);for(let x=floor(x0/180)*180;x<x1;x+=180){box(x-5,-h-20,10,h+20,'#6a7078',K,3)}
 c.save();c.beginPath();c.rect(x0,-h,x1-x0,h);c.clip();c.strokeStyle='#8a929a66';c.lineWidth=2;c.beginPath();for(let x=floor(x0/22)*22-400;x<x1+400;x+=22){c.moveTo(x,-h);c.lineTo(x+h,0);c.moveTo(x,-h);c.lineTo(x-h,0)}c.stroke();c.restore()
 line(x0,-h,x1,-h,K,5);line(x0,-h,x1,-h,'#8a929a',2.5);for(let x=floor(x0/30)*30;x<x1;x+=30)wire(x,-h-16,x+30,-h-16,8,'#9aa0a8',1.8);pop()}
// a crushed car stack for the tow lot and the junkyard
function wreck(x,y,w,h,col,rot=0,sd=0){push(x,y,rot);cel([ -w/2,0,-w/2,-h*.55,-w*.32,-h*.6,-w*.18,-h,w*.22,-h,w*.36,-h*.6,w/2,-h*.5,w/2,0],[col[0],col[1],col[2]],{r:10,ink:4,sh:10,hi:5})
 if(!INKP){box(-w*.14,-h*.92,w*.32,h*.3,'#2a3a48',K,3,3);dot(-w*.3,0,h*.24,'#1a1a1e',K,4);dot(w*.3,0,h*.24,'#1a1a1e',K,4);crk([-w*.4,-h*.5,-w*.25,-h*.3,-w*.3,-h*.1],5,'#00000055')}pop()}
function junkHill(x,w,h,sd,P){ // a hill of cars in silhouette, with a few lit edges
 const p=[x-w/2,0];for(let i=0;i<=10;i++){const u=i/10;p.push(x-w/2+w*u,-h*sin(PI*u)*(.75+.35*rand(sd+i)))}p.push(x+w/2,0);poly(p,P.mid,K,4)
 for(let i=0;i<9;i++){const u=.1+.8*rand(sd+i*3),yy=-h*sin(PI*u)*.7*rand(sd+i);box(x-w/2+w*u-40,yy-30,80,30,['#4a2a3a','#3a2a44','#5a3a30'][i%3],K,3,6)}}
