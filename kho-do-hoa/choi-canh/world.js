
// ===================== The valley of the watchtowers =====================
const W=1920,H=1080,{ceil}=Math
const RAV0=270,RAV1=700,BED=860 // the ravine: left rim, right rim, river
let cam={x:0,y:-200,z:1},wind=.3,storm=0
// Stored still pictures. Only the ones in use are kept: past 128 MB the picture not drawn for the longest time is given back
// (it is drawn again, the same, when a later level needs it). Without this a full export filled the memory of the graphics card.
const LAYER={},USED={};let DRAWN=0,HELD=0
const layer=(k,w,h,fn,s=1)=>{USED[k]=DRAWN;return LAYER[k]??=(()=>{const v=createCanvas(ceil(w*s),ceil(h*s)),o=c;c=v.getContext('2d');init();c.scale(s,s);fn();c=o;HELD+=v.width*v.height*4;return v})()}
const tidy=()=>{DRAWN++;if(HELD<=128*1048576)return;for(const k of Object.keys(LAYER).sort((a,b)=>USED[a]-USED[b])){if(HELD<=128*1048576||USED[k]>=DRAWN-2)break;const v=LAYER[k];HELD-=v.width*v.height*4;v.width=v.height=0;delete LAYER[k]}}
// sky ramp · mountain tints far→near · forest far→near · light colour · sun or moon [x,y,r,colour,kind]
const SKY={
 dusk:{s:['#33276a','#a34c78','#ff9560','#ffe2a0'],m:['#b0708e','#7d4d7e','#543a68'],f:['#5c3f62','#3b2c4e','#28213f'],g:['#8a9a4a','#5c6b36','#3a4428'],r:['#8a6250','#5a3e40','#2e2230'],sun:[1330,520,74,'#fff0b8',0],mist:'#ffb98a'},
 mist:{s:['#5f9ca6','#9ccbc0','#d8e9cb','#fbf6da'],m:['#9cc4ba','#76a69c','#54857e'],f:['#5a8a7c','#3c6a5e','#294e48'],g:['#a8c46a','#6f9148','#41602f'],r:['#8d8268','#5d564a','#33302f'],sun:[1420,330,60,'#fffbe0',0],mist:'#f4fbe8'},
 noon:{s:['#2b78cc','#66b2ea','#b5e2f5','#fff6d8'],m:['#8fb6d8','#6a93bd','#4c7499'],f:['#5d9172','#3f7257','#295240'],g:['#a6cf55','#6fa03f','#416e30'],r:['#b08a64','#77583f','#43312a'],sun:[1500,190,66,'#fffbe0',0],mist:'#e8f8ff'},
 sunset:{s:['#4a1a4c','#bf3a4c','#ff7a3c','#ffd274'],m:['#b45a5e','#803e54','#552b47'],f:['#6a3246','#44233a','#2c1a30'],g:['#b08a3c','#74562c','#463222'],r:['#9a4f3c','#613038','#331b2a'],sun:[480,560,96,'#ffe59a',0],mist:'#ff9a6a'},
 night:{s:['#050924','#0f1f4e','#234a86','#5b8cc0'],m:['#3a5c96','#294676','#1c3158'],f:['#24406a','#182c50','#0f1d3a'],g:['#3f6a68','#28464e','#172b38'],r:['#46587c','#2c3857','#171d36'],sun:[1500,190,72,'#f2f6ff',1],mist:'#8fb8e8'},
 storm:{s:['#0b131b','#22313a','#475c5f','#879a8e'],m:['#55696c','#3d4f55','#2a393f'],f:['#34484a','#233336','#152225'],g:['#5a7050','#3a4c3a','#212e27'],r:['#5b5a58','#3a3a3e','#1f1f27'],sun:[1500,190,60,'#c9d6d0',2],mist:'#a4b8b4'},
 fire:{s:['#170810','#561a1c','#c24a1e','#ffa544'],m:['#8a3a2c','#5c2628','#3a1a20'],f:['#5a2520','#38181a','#210f16'],g:['#8a5a30','#553422','#2f1e1a'],r:['#7c3f30','#4a2628','#26151d'],sun:[1330,420,80,'#ffd08a',0],mist:'#ff8a4a'},
 violet:{s:['#120a32','#3c1e72','#8a3f9a','#f08eaa'],m:['#8a5aa0','#5f3f84','#412b64'],f:['#4d3472','#332354','#20173c'],g:['#7a7aa0','#4e4d74','#2c2b4c'],r:['#6d4f80','#46335c','#241b38'],sun:[1470,260,86,'#ffd9f0',1],mist:'#d9a0e0'},
 red:{s:['#10040c','#480c1c','#a2261e','#f2783c'],m:['#6e2430','#4a1826','#2e101c'],f:['#421520','#2a0e18','#190910'],g:['#6a4a34','#432c26','#241818'],r:['#6a2c30','#401c26','#200f1a'],sun:[960,330,128,'#1a0710',3],mist:'#ff6a4a'},
 rain:{s:['#0a1c2c','#15404e','#2f7078','#79b0a4'],m:['#2a5a62','#1c434e','#132f3a'],f:['#143a40','#0d2a31','#081c22'],g:['#2f6a5a','#1c4a42','#0f2c2a'],r:['#4a5a62','#2f3f48','#18242c'],sun:[1500,190,58,'#d9efe6',1],mist:'#8fc4bc'},
 teal:{s:['#0d3a4a','#1c7a80','#ff9a5a','#ffd9a0'],m:['#3f7a84','#2c5c6a','#1e4350'],f:['#1a5a5a','#114244','#0a2c30'],g:['#4a9a6a','#2c6a50','#184236'],r:['#7a6a5a','#4d4a4a','#282c34'],sun:[420,470,100,'#ffe0a0',0],mist:'#ffc890'},
 abyss:{s:['#05070f','#0c1622','#1a2c34','#3a4a44'],m:['#18262c','#101a22','#0a1218'],f:['#0e1a1c','#081214','#050c0e'],g:['#24382c','#16241e','#0c1612'],r:['#33343a','#202228','#101218'],sun:[1420,220,46,'#a8b0a0',1],mist:'#5a7068'},
 gold:{s:['#2f7ac0','#86c6e4','#ffdf9e','#fff3cc'],m:['#a9b8a8','#839a8c','#5f7a70'],f:['#5f8a5a','#416a48','#2c4c3a'],g:['#a4d05a','#6ea044','#437036'],r:['#a8805a','#76563f','#43342f'],sun:[960,500,100,'#fff6cc',0],mist:'#ffeec0'},
 autumn:{s:['#1d6a86','#5cae9c','#ffd488','#fff0c4'],m:['#9aa890','#77826a','#565a4a'],f:['#c9823a','#9a4f2c','#5f2f26'],g:['#d9b04a','#9a7a34','#5a4a28'],r:['#a87a52','#6f4c3a','#3c2a28'],sun:[1460,420,80,'#fff2c0',0],mist:'#ffeec0'},
 dawn:{s:['#3757b0','#9a88d4','#ffb2a4','#ffeabc'],m:['#c79ac0','#9a78aa','#70598e'],f:['#7f6a90','#5a4d74','#3f3a5c'],g:['#a9c46c','#739150','#466238'],r:['#a07a72','#6d5058','#3d3040'],sun:[960,560,92,'#fff6cc',0],mist:'#ffe0d0'}
}
function skyLayer(p){return layer('sky'+p,480,270,()=>{const g=c.createLinearGradient(0,0,0,232);SKY[p].s.forEach((q,i)=>g.addColorStop([0,.42,.78,1][i],q));box(0,0,480,270,g)})}
function starLayer(){return layer('stars',1920,760,()=>{for(let i=0;i<360;i++){const x=rand(i*3)*1920,y=rand(i*7)**1.4*740,r=.5+1.5*rand(i*11)**3;dot(x,y,r,i%9?'#ffffff':'#ffe6b0');if(r>1.5)glow(x,y,r*7,'#cfe6ff',.6)}})}
function peaks(p,k){return layer('mt'+p+k,2600,540,()=>{const S=SKY[p],col=S.m[k],h=[330,250,170][k],n=[8,11,15][k]
 for(let i=-1;i<=n;i++){const x=(i+.5+.4*(rand(i*5+k)-.5))*2600/n,H2=h*(.6+.55*rand(i*9+k*7)),w=2600/n*(.95+.35*rand(i+k)),y=540-H2
  poly([x-w,540,x-w*.6,540-H2*.42,x-w*.42,540-H2*.5,x-w*.2,540-H2*.86,x-w*.08,540-H2*.9,x,y,x+w*.14,540-H2*.84,x+w*.26,540-H2*.7,x+w*.4,540-H2*.58,x+w*.66,540-H2*.3,x+w,540],vert(y,H2,col,S.m[min(2,k+1)]))
  poly([x,y,x+w*.14,540-H2*.84,x+w*.26,540-H2*.7,x+w*.4,540-H2*.58,x+w*.66,540-H2*.3,x+w,540,x+w*.22,540,x+w*.1,540-H2*.4,x+w*.03,540-H2*.64],'#0a08202e')
  for(let j=0;j<4;j++)curve([x-w*.1+j*w*.07,540-H2*(.8-j*.1),x-w*.16+j*w*.1,540-H2*(.6-j*.1),x-w*.12+j*w*.12,540-H2*(.42-j*.08)],'#ffffff1c',3)}})}
function pine(x,y,h,sd,col){ // a dark fir, lit from one side
 push(x,y);box(-h*.03,-h*.13,h*.06,h*.14,col[2]);const n=6
 for(let i=0;i<n;i++){const q=i/n,b=-h*(.09+.74*q),w=h*(.25-.19*q)*(.9+.2*rand(sd+i)),t=h*(.3-.09*q),p=[],m=5;for(let j=0;j<=m;j++)p.push(mix(-w,w,j/m),b+(j%2?-h*.012:h*.03)*(j===0||j===m?-.6:1));p.push(w*.08,b-t,-w*.08,b-t);poly(p,hor(-w,2*w,col[0],col[1],col[2]))}pop()}
function woods(p,k){const S=SKY[p];return layer('wd'+p+k,2800,420,()=>{const f=S.f,n=[74,52,38][k],h=[120,190,280][k],C=[[S.f[0],S.f[0],S.f[1]],[S.f[0],S.f[1],S.f[1]],[S.f[1],S.f[2],S.f[2]]][k]
 for(let i=0;i<n;i++)pine((i+rand(i*3+k))*2800/n,414,h*(.62+.6*rand(i*7+k)),i,C);box(0,404,2800,16,C[2])})}
// Far lookouts on the hills. They answer each other with a light, and go out one by one.
const POSTS=[[210,.62,1],[560,.8,0],[1180,.7,1],[1640,.86,0],[1880,.58,1]]
let PS=[],beacons=()=>1,pal='dusk'
function farPosts(o){POSTS.forEach(([x,s,k],i)=>{const on=beacons(i),S=SKY[pal],X=x-cam.x*.14*cam.z,Y=o+[-128,-104,-140,-96,-120][i];PS[i]=[X,Y-45*s]
 push(X,Y,0,s*(.8+.2*cam.z));for(const d of [-1,1])line(d*15,40,d*8,-34,S.f[1],4);line(-13,20,10,-8,S.f[1],2.4);line(13,20,-10,-8,S.f[1],2.4);box(-14,-54,28,20,S.f[1]);poly([-21,-54,21,-54,0,-76],S.f[2]);if(on>.03){box(-8,-50,16,10,'#ffd77a');lite(0,-45,46,'#ffc04a',on*(.75+.25*sin(T*2.3+i*2)))}pop()})}
function sky(p,o={}){
 pal=p;const S=SKY[p],dy=clamp((cam.y+260)*-.07,-40,150);c.drawImage(skyLayer(p),0,0,W,H)
 const st=o.stars??({night:1,violet:.7,red:.25,dusk:.25}[p]||0);if(st>0){push(0,dy*.5);alpha(st);c.drawImage(starLayer(),0,0);pop()}
 {const [x,y,r,co,k]=S.sun,X=x-cam.x*.03,Y=y+dy+(o.sunY??0);if(k===3){lite(X,Y,r*3.4,'#ff5a2a',.8);dot(X,Y,r*1.09,'#ffb46a');dot(X,Y,r,co)}else{lite(X,Y,r*(k===1?4:6),k===1?'#a9c8ff':co,k===2?.25:.62);dot(X,Y,r,k===1?radial(X,Y,r*1.05,'#ffffff','#eef4ff','#b9cdee'):co);if(k===1)for(const [u,v,q] of [[-22,-14,13],[18,20,17],[26,-24,8]])dot(X+u,Y+v,q,'#a9bfe466')}}
 // slow clouds
 const cl=layer('cloud'+(p==='storm'||p==='red'?1:0),700,260,()=>{for(let i=0;i<26;i++){const u=rand(i*3),q=sin(u*PI);puff(90+520*u,150+34*rand(i*7)-60*q*rand(i),120+120*q,i,.5,p==='storm'||p==='red'?1:0)}})
 for(let i=0;i<7;i++){const z=.6+.7*rand(i*5+1),x=((rand(i*3)*2900+T*(5+9*z)*(1+storm*5)-cam.x*.05)%2900)-520;push(x,60+i*47+dy*.7,0,z*1.2,z);alpha((p==='storm'?.75:p==='night'?.18:.38)*(o.clouds??1));c.drawImage(cl,0,-60);pop()}
 const hz=540+(-30-cam.y)*cam.z
 for(let k=0;k<3;k++){const f=[.06,.1,.14][k],s=.84+.16*cam.z,y=mix(840+dy*(1+k*.35),hz,.3+.2*k),m=peaks(p,k),w=2600*s;c.drawImage(m,960-w/2-cam.x*f*cam.z,y+24-540*s,w,540*s);if(k===1)haze(y-40,170,S.mist,.3);if(k===2)farPosts(y-56)}
 for(let k=0;k<2;k++){const f=[.24,.42][k],s=(.7+.3*k)*(.55+.45*cam.z),y=mix(840+dy,hz,.62+.26*k)+18,m=woods(p,k),w=2800*s;let x=960-w/2-cam.x*f*cam.z;c.drawImage(m,x,y-414*s,w,420*s);if(y<1080)box(0,y,1920,1080-y+4,SKY[p].f[min(2,k+1)]);haze(y-30,130,S.mist,.3)}
}
function haze(y,h,col,a){const t=layer('hz'+col,8,128,()=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,col+'00');g.addColorStop(.5,col+'cc');g.addColorStop(1,col+'00');box(0,0,8,128,g)});c.globalAlpha=a*(.8+.2*sin(T*.5+y));c.drawImage(t,0,y-h,1920,h*2);c.globalAlpha=1}
// Rock and earth in cross section, painted once per light
function cliff(p,side){ // side -1: plateau left of the ravine, 1: right of it
 const S=SKY[p],w=2300,h=1000;return layer('cl'+p+side,w,h,()=>{
  const X=u=>side<0?w-u:u,e=[0,46,26,60,22,96,40,150,10,214,34,280,18,372,52,450,26,540,46,640,18,760,40,880,30,1000],P=[X(w),40];P.push(X(0)*1,40);for(let i=0;i<e.length;i+=2)P.push(X(e[i]),e[i+1]);P.push(X(w),1000)
  poly(P,vert(40,900,...S.r));c.save();c.beginPath();c.moveTo(P[0],P[1]);for(let i=2;i<P.length;i+=2)c.lineTo(P[i],P[i+1]);c.closePath();c.clip()
  for(let j=0;j<9;j++){const y=110+j*96+20*rand(j),q=[];for(let i=0;i<=20;i++)q.push(i*w/20,y+22*sin(i*1.3+j*2)+12*rand(i+j*20));curve(q,j%2?'#0a061a44':'#ffffff14',j%2?7:4)}
  for(let i=0;i<150;i++){const x=rand(i*3)*w,y=74+rand(i*7)*900,r=9+24*rand(i*5);blob([x-r,y,x-r*.6,y-r*.6,x+r*.3,y-r*.7,x+r,y-r*.1,x+r*.6,y+r*.6,x-r*.4,y+r*.55],i%3?S.r[1]:S.r[0],'#0a061a55',2.4);curve([x-r*.6,y-r*.3,x,y-r*.5,x+r*.5,y-r*.3],'#ffffff22',2)}
  for(let i=0;i<30;i++){const y=60+i*30;poly([X(0),y,X(60+60*rand(i)),y+8,X(40+30*rand(i*3)),y+24,X(0),y+26],i%2?'#ffffff10':'#0a061a30')}
  c.restore();poly(P,null,K,5,false)
  for(let i=0;i<9;i++){const y=90+i*86+30*rand(i);curve([X(10),y,X(-12),y+24,X(-8),y+54+20*rand(i)],'#0a061a88',5);curve([X(10),y,X(-12),y+24,X(-8),y+54+20*rand(i)],S.g[2],2.6)}
  // soil, then grass
  const G=[X(w),14];for(let i=0;i<=60;i++)G.push(X(w-i*w/60),44+(i%2?18:4)*(.5+rand(i*3)));G.push(X(-6),30,X(-4),16);poly(G,vert(10,60,S.g[1],S.g[2]),K,4)
  poly([X(w),0+14,X(-4),14,X(0),30,X(w),30],S.g[0]);for(let i=0;i<230;i++){const x=rand(i*3)*w,l=8+16*rand(i*5);poly([x-3,18,x+3,18,x+(rand(i)-.5)*12,16-l],i%4?S.g[0]:S.g[1])}
  for(let i=0;i<50;i++){const x=rand(i*13)*w;dot(x,8-6*rand(i),3,['#ffe07a','#ff9ac0','#ffffff','#a9d8ff'][i%4],'#0a061a55',1)}
 },.9)}
function ground(p){const S=SKY[p]
 // inside the ravine: a darker far wall, falling water, mist and river
 c.drawImage(layer('rim'+p,620,200,()=>{for(let i=0;i<17;i++)pine(10+i*37,150+10*(i%3),84+70*rand(i*3+1),i,[S.f[0],S.f[1],S.f[1]]);for(let i=0;i<14;i++)pine(20+i*44,176,60+50*rand(i*7),i,[S.f[1],S.f[1],S.f[2]])},1),RAV0-95,-150,620,200)
 clip(RAV0-60,-60,RAV1-RAV0+120,1400);poly([RAV0-70,26,RAV0+30,14,RAV0+120,30,RAV0+210,12,RAV0+320,26,RAV0+430,10,RAV1+70,24,RAV1+70,1300,RAV0-70,1300],vert(0,880,S.r[1],S.r[2],'#0c0a1c'))
 c.drawImage(layer('rv'+p,560,980,()=>{for(let i=0;i<46;i++){const x=rand(i*3)*560,y=90+rand(i*7)*860,r=26+50*rand(i*5);blob([x-r,y,x-r*.5,y-r*.7,x+r*.5,y-r*.6,x+r,y,x+r*.5,y+r*.8,x-r*.5,y+r*.7],i%2?S.r[2]:S.r[1],'#0a061a44',2);curve([x-r*.7,y-r*.3,x,y-r*.6,x+r*.6,y-r*.3],'#ffffff14',4)}for(let j=0;j<7;j++){const q=[];for(let i=0;i<=8;i++)q.push(i*70,120+j*120+24*sin(i*1.7+j));curve(q,'#0a061a33',7)}const P=[0,62];for(let i=0;i<=20;i++)P.push(i*28,56+(i%2?12:0)*rand(i));P.push(560,40,0,40);poly(P,S.g[2])},.7),RAV0-65,-34,560,980)
 for(let i=0;i<4;i++){const x=RAV0+96+i*13;line(x,30,x+4*sin(T*3+i),BED,'#cfeaff55',7-i);const q=(T*1.4+i*.27)%1;line(x,mix(30,BED,q),x,mix(30,BED,q)+70,'#ffffff66',4)}
 box(RAV0-60,BED,RAV1-RAV0+120,400,vert(BED,140,'#4a8fae','#143448'));for(let i=0;i<14;i++){const x=RAV0+((i*71+T*60)%480)-20;line(x,BED+10+i*9,x+34,BED+10+i*9,'#d9f4ff88',3)}
 for(let i=0;i<7;i++)puff(RAV0+40+i*62+20*sin(T*.4+i),BED-30-26*(i%3),150,i,.4);pop()
 c.drawImage(cliff(p,-1),RAV0-2300,-20,2300,1000);c.drawImage(cliff(p,1),RAV1,-20,2300,1000)
 const half=990/cam.z;if(cam.x+half>RAV1+2295){push(RAV1+4596,-20,0,-1,1);c.drawImage(cliff(p,1),0,0,2300,1000);pop()}if(cam.x-half<RAV0-2295){push(RAV0-4596,-20,0,-1,1);c.drawImage(cliff(p,-1),-2300,0,2300,1000);pop()}
}
const groundAt=x=>x>RAV0&&x<RAV1?BED:0
// Things in front of everything: grass blades and loose leaves
function foreGrass(p,x0,x1){const S=SKY[p];for(let x=x0;x<x1;x+=17){if(abs(x-cam.x)*cam.z>1000||x>RAV0-14&&x<RAV1+14)continue;const k=floor(x),h=12+12*rand(k*3),s=4*sin(T*1.6+x*.03)*(1+wind);poly([x-4,16,x+4,16,x+s+(rand(k)-.5)*9,16-h],k%3?S.g[1]:S.g[0])}}
function weather(o={}){const S=SKY[pal]
 if(o.rain>0){const n=230*o.rain;for(let i=0;i<n;i++){const z=.5+rand(i*3),x=((rand(i*7)*2500+T*(260+520*wind)*z)%2500)-300,y=((rand(i*11)*1300+T*1500*z)%1300)-110;line(x,y,x-14*(wind+.4)*z,y-44*z,'#d8ecf488',1.6*z)}}
 if(o.fly>0)for(let i=0;i<34;i++){const a=.5+.5*sin(T*2+i*2.1);if(a<.3)continue;const x=rand(i*3)*1920+60*sin(T*.5+i),y=430+rand(i*7)*560+40*sin(T*.7+i*2);lite(x,y,18,'#d9ff7a',.8*a*o.fly);dot(x,y,2,'#f4ffb0')}
 if(o.ember>0)for(let i=0;i<90;i++){const z=.5+rand(i*3),x=((rand(i*7)*2300+T*(60+200*wind)*z)%2300)-190+20*sin(T*2+i),y=1130-((rand(i*11)*1250+T*(90+150*z))%1250);lite(x,y,9*z,'#ff8a2a',.7*o.ember);dot(x,y,2*z,i%3?'#ffb04a':'#ffe59a')}
 if(o.leaf>0)for(let i=0;i<34*o.leaf;i++){const z=.6+rand(i*3),x=((rand(i*7)*2400+T*(90+260*wind)*z)%2400)-240,y=((rand(i*11)*1250+T*(46+30*z))%1250)-80;push(x,y,T*(1+z)+i,z*1.1,z*(.4+.6*abs(sin(T*2+i))));blob([-9,0,0,-5,9,0,0,5],['#ffb04a','#d9622e','#a9c04a','#ffd97a'][i%4],'#2a1a2088',1.4);pop()}
}
