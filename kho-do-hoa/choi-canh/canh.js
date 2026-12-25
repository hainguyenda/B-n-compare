// ===================== The valley of bamboo: stone pillars, groves, and a night full of lanterns =====================
Object.assign(SKY,{
 dusk:{s:['#1f6f78','#6fb8a0','#f2dc98','#fff4cc'],m:['#8fc0ae','#5f9c90','#3f7a74'],f:['#5f9a5c','#3f7a4c','#285a40'],g:['#b8d85a','#7fae42','#46742f'],r:['#a88a5c','#6f5a40','#3c3028'],sun:[1390,470,64,'#fffbe0',0],mist:'#fff2c0'},
 mist:{s:['#4f8f9a','#98cfb8','#e2edc4','#fdf8d8'],m:['#a4cdbe','#74aa9c','#4f8a7e'],f:['#6fa86a','#458058','#2b5c46'],g:['#b4d468','#76a046','#456a30'],r:['#94886a','#625a4a','#363230'],sun:[1420,330,60,'#fffbe0',0],mist:'#f8fdea'},
 night:{s:['#04142c','#0c3a50','#1f6a72','#7ab89a'],m:['#2f6a78','#1f4f62','#143a4c'],f:['#1f5a50','#14433f','#0c2e30'],g:['#3f7a56','#285640','#173a30'],r:['#46606a','#2c4450','#16262f'],sun:[1500,190,74,'#f6f8e8',1],mist:'#8fd8c8'},
 red:{s:['#050a26','#122a5c','#3a4a86','#e09a5a'],m:['#2f4a7a','#1f3560','#142648'],f:['#1c4450','#12323e','#0a222c'],g:['#3f6a50','#26483c','#15302a'],r:['#4a4a66','#2e3048','#181a2c'],sun:[960,300,104,'#fff2c8',1],mist:'#ffb46a'}
})
const LANT=['#ff9a3a','#ffb84a','#ff7a3a','#ffd06a']
const lanternPic=i=>layer('sl'+i,120,150,()=>{c.translate(60,84);dot(0,-10,58,(()=>{const g=c.createRadialGradient(0,-10,4,0,-10,58);g.addColorStop(0,'#ffcf6acc');g.addColorStop(.4,'#ff9a3a55');g.addColorStop(1,'#ff8a2a00');return g})());blob([-17,18,-24,-12,-17,-40,17,-40,24,-12,17,18],grad(-20,-40,50,60,'#fff2b8',LANT[i],'#d9582a'),'#5a1a1a',2.4,.4);for(const u of [-7,7])line(u,-38,u*.8,16,'#a83a1e66',1.6);box(-14,15,28,5,'#8a3a1a','#3a0f12',1.6,2);dot(0,12,5,'#fff8d0')},1)
// n lanterns drift up, near ones bigger. k 0..1 how many of them are out
function skyLanterns(k,o={}){if(k<=.004)return;const N=54;for(let i=0;i<N;i++){const on=sat((k*N-i)/2);if(on<=0)continue;const z=.22+.78*rand(i*7+3)**1.6,w=1500,sp=9+20*z,y=1010-((rand(i*11)*w+T*sp)%w)*.98,x=((rand(i*5)*2300+(T*6*z+22*sin(T*.32+i))-cam.x*.09*z)%2300+2300)%2300-190,fl=.82+.18*sin(T*3.1+i*2);if(y<-90)continue;push(x,y,.07*sin(T*.7+i),.34+.92*z);alpha(on*fl*sat((1010-y)/120)*(o.a??1));c.drawImage(lanternPic(i%4),-60,-84,120,150);pop()}}
let LANTERNS=()=>0
function peaks(p,k){return layer('mt'+p+k,2600,540,()=>{const S=SKY[p],col=S.m[k],h=[400,300,190][k],n=[9,12,16][k] // tall rounded stone pillars with trees on their heads
 for(let i=-1;i<=n;i++){const x=(i+.5+.55*(rand(i*5+k)-.5))*2600/n,H2=h*(.45+.62*rand(i*9+k*7)),w=2600/n*(.26+.2*rand(i+k)),y=540-H2,q=(rand(i*4+k)-.5)*w*.4
  blob([x-w*1.25,548,x-w*1.02,540-H2*.4,x-w*.86,540-H2*.8,x-w*.42+q,y+H2*.02,x+w*.3+q,y,x+w*.8,540-H2*.78,x+w*1.04,540-H2*.36,x+w*1.3,548],vert(y,H2,col,S.m[min(2,k+1)]),null,2,.55)
  blob([x+w*.28+q,y+6,x+w*.8,540-H2*.78,x+w*1.04,540-H2*.36,x+w*1.3,548,x+w*.46,548,x+w*.36,540-H2*.42],'#0a08202a',null)
  for(let j=0;j<5;j++){const u=x-w*.7+j*w*.32,v=540-H2*(.72-.1*(j%3));curve([u,v,u+w*.05,v+H2*.14,u-w*.04,v+H2*.3],'#ffffff1e',3.4)}
  blob([x-w*.74+q*.6,y+H2*.2,x-w*.5+q,y+H2*.03,x-w*.1+q,y-H2*.035,x+w*.34+q,y-H2*.03,x+w*.66+q*.8,y+H2*.09,x+w*.8,y+H2*.24,x+w*.42,y+H2*.13,x+w*.1,y+H2*.19,x-w*.3,y+H2*.12],S.f[0],null);for(let j=0;j<12;j++){const v=(j+.5)/12*1.2-.6;dot(x+q*.8+v*w*1.05,y+H2*(.02+.34*v*v)-2,w*(.075+.05*rand(i+j*3)),S.f[0])}for(let j=0;j<7;j++)dot(x-w*.75+j*w*.24,540-H2*(.36+.1*(j%3)),w*(.05+.04*rand(j+i)),S.f[0]+'99')}})}
function grove(h,sd,col){return layer('gr'+round(h/16)+'_'+sd%7+col.join(''),h*1.1,h*1.16,()=>{c.translate(h*.55,h*1.12)
 for(let i=0;i<6;i++){const u=(i-2.5)*h*.055,l=h*(.72+.3*rand(sd*3+i)),b=(i-2.5)*h*.07+(rand(sd+i*5)-.5)*h*.14,P=[u,4,u+b*.2,-l*.36,u+b*.6,-l*.72,u+b*1.7,-l*.98,u+b*2.4,-l*.95],w=max(2.4,h*.021);curve(P,col[2],w+2.6);curve(P,col[i%2],w);for(let j=1;j<7;j++){const q=j/7;dot(u+b*.6*q*q*1.4,-l*q*.9,w*.62,col[2]+'99')}
  for(let j=0;j<13;j++){const q=.34+.66*j/12,X=u+b*(q<.72?.6*q/.72:mix(.6,2.1,(q-.72)/.28)),Y=-l*min(.98,q*1.02),d=j%2?1:-1;for(let m=0;m<3;m++){push(X,Y,(d>0?-.1:PI+.1)+d*(m*.42-.1)+(rand(sd+i+j)-.5)*.5);const L2=h*(.085+.05*rand(j+m));poly([0,0,L2*.4,-L2*.12,L2,0,L2*.4,L2*.12],col[(j+m)%2]);pop()}}}},1)}
function pine(x,y,h,sd,col){const v=grove(h,sd,col),H2=round(h/16)*16;c.drawImage(v,x-h*.55,y-h*1.12,h*1.1,h*1.16)}
function woods(p,k){const S=SKY[p];return layer('wd'+p+k,2800,420,()=>{const n=[64,46,34][k],h=[130,200,290][k],C=[[S.f[0],S.m[2],S.f[1]],[S.f[0],S.f[1],S.f[2]],[S.f[1],S.f[2],S.f[2]]][k]
 for(let i=0;i<n;i++)pine((i+rand(i*3+k))*2800/n,414,h*(.62+.6*rand(i*7+k)),i,C);box(0,404,2800,16,C[2])})}
function farPosts(o){POSTS.forEach(([x,s,k],i)=>{const on=beacons(i),S=SKY[pal],X=x-cam.x*.14*cam.z,Y=o+[-128,-104,-140,-96,-120][i];PS[i]=[X,Y-45*s]
 push(X,Y,0,s*(.8+.2*cam.z));blob([-30,50,-20,38,18,37,30,49,40,150,46,330,-46,330,-38,150],vert(38,290,S.f[0],S.m[2]),null);for(const d of [-1,1])curve([d*14,42,d*12,0,d*5,-34],S.f[1],4.4);blob([-13,-34,-18,-50,-9,-64,9,-64,18,-50,13,-34],S.f[1],null);poly([-27,-60,0,-80,27,-60,0,-66],S.f[2]);if(on>.03){dot(0,-49,8,'#ffd77a');lite(0,-49,46,'#ffc04a',on*(.75+.25*sin(T*2.3+i*2)))}pop()})}
function sky(p,o={}){
 pal=p;const S=SKY[p],dy=clamp((cam.y+260)*-.07,-40,150);c.drawImage(skyLayer(p),0,0,W,H)
 const st=o.stars??({night:1,violet:.7,red:1,dusk:0}[p]||0);if(st>0){push(0,dy*.5);alpha(st);c.drawImage(starLayer(),0,0);pop()}
 {const [x,y,r,co,k]=S.sun,X=x-cam.x*.03,Y=y+dy+(o.sunY??0),warm=p==='red';lite(X,Y,r*(k===1?4:6),warm?'#ffcf8a':k===1?'#a9c8ff':co,k===2?.25:.62);dot(X,Y,r,k===1?radial(X,Y,r*1.05,'#ffffff',warm?'#fff4cc':'#eef4ff',warm?'#f0c87a':'#b9cdee'):co);if(k===1)for(const [u,v,q] of [[-22,-14,13],[18,20,17],[26,-24,8]])dot(X+u*r/72,Y+v*r/72,q*r/72,warm?'#d9a85a55':'#a9bfe466')}
 const cl=layer('cloud'+(p==='storm'?1:0),800,520,()=>{c.translate(50,130);for(let i=0;i<26;i++){const u=rand(i*3),q=sin(u*PI);puff(90+520*u,150+34*rand(i*7)-60*q*rand(i),120+120*q,i,.5,p==='storm'?1:0)}})
 for(let i=0;i<7;i++){const z=.6+.7*rand(i*5+1),x=((rand(i*3)*2900+T*(5+9*z)*(1+storm*5)-cam.x*.05)%2900)-520;push(x,60+i*47+dy*.7,0,z*1.2,z);alpha((p==='storm'?.75:p==='night'||p==='red'?.18:.38)*(o.clouds??1));c.drawImage(cl,-50,-190);pop()}
 const hz=540+(-30-cam.y)*cam.z
 for(let k=0;k<3;k++){const f=[.06,.1,.14][k],s=.84+.16*cam.z,y=mix(840+dy*(1+k*.35),hz,.3+.2*k),m=peaks(p,k),w=2600*s;if(k===1)skyLanterns(LANTERNS());c.drawImage(m,960-w/2-cam.x*f*cam.z,y+24-540*s,w,540*s);if(k===2&&y<1080)box(0,y+20,1920,1064-y,S.m[2]);if(k===1)haze(y-40,170,S.mist,.3);if(k===2)farPosts(y-56)}
 for(let k=0;k<2;k++){const f=[.24,.42][k],s=(.7+.3*k)*(.55+.45*cam.z),y=mix(840+dy,hz,.62+.26*k)+18,m=woods(p,k),w=2800*s;let x=960-w/2-cam.x*f*cam.z;c.drawImage(m,x,y-414*s,w,420*s);if(y<1080)box(0,y,1920,1080-y+4,SKY[p].f[min(2,k+1)]);haze(y-30,130,S.mist,.3)}
}
