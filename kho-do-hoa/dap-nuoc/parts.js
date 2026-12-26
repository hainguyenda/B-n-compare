// ===================== Materials and fittings (from the fortress episodes) =====================
function planks(x,y,w,h,a='#9a6238',b='#6d3f24',s=17){box(x,y,w,h,vert(y,h,a,b));for(let i=y+s;i<y+h;i+=s)line(x,i,x+w,i,'#2a141255',1.6);for(let i=0;i<w*h/2600;i++){const u=x+rand(i*7+w)*w,v=y+4+floor(rand(i*11)*h/s)*s;line(u,v,u,v+s-5,'#2a141244',1.5)}}
function bricks(x,y,w,h,a='#8d94a8',b='#5a6078',bw=26,bh=15){box(x,y,w,h,vert(y,h,a,b));for(let j=0,v=y;v<y+h;v+=bh,j++){line(x,v,x+w,v,'#ffffff26',1.4);for(let u=x+(j%2?bw*.4:bw);u<x+w;u+=bw)line(u,v,u,v+bh,'#1a142a55',1.6)}for(let i=0;i<w*h/1100;i++){const j=floor(rand(i*5+w)*h/bh),u=x+floor(rand(i*3)*w/bw)*bw+(j%2?bw*.4:bw)-bw;if(u>x&&u+bw<x+w&&y+j*bh+bh<y+h)box(u+1,y+j*bh+1,bw-3,bh-2,i%2?'#ffffff1c':'#1a142a2c')}}
function log(x,y,w,r,col=['#c08a52','#8a5a34','#5a3622']){box(x,y-r,w,2*r,vert(y-r,2*r,...col),K,2.4,r*.6);for(let i=0;i<w/34;i++)line(x+10+i*34+8*rand(i),y-r*.3,x+26+i*34,y-r*.2,'#3a201688',1.5)}
function pole(x,y0,y1,r,col=['#c98a5a','#94603c','#5a3626'],bamboo=1){const h=y1-y0;box(x-r,y0,2*r,h,hor(x-r,2*r,...col),K,2.3,r*.5);if(bamboo)for(let v=y0+20;v<y1-6;v+=34){line(x-r,v,x+r,v,'#5a4018',2.4);line(x-r,v-2.4,x+r,v-2.4,'#fff0b066',1.3)}}
function beam2(x,y,u,v,w,col='#a8703e'){line(x,y,u,v,K,w+4.4);line(x,y,u,v,col,w);line(x,y-w*.22,u,v-w*.22,'#ffffff26',w*.22)}
function lash(x,y,r=8){for(let i=-1;i<2;i++)line(x-r,y+i*4+2,x+r,y+i*4-2,'#e8d8a8',2.6);dot(x,y,r+1,null,'#3a201655',1.5)}
function rivets(x0,x1,y,s=16){for(let x=x0;x<=x1;x+=s)dot(x,y,1.9,'#ffffff77',K,.8)}
function stripes(x,y,w,h,a='#ffcf3a',b='#2a2436'){box(x,y,w,h,a,K,2);clip(x,y,w,h);for(let i=-h;i<w;i+=h*1.7)poly([x+i,y+h,x+i+h*.85,y+h,x+i+h*1.7,y,x+i+h*.85,y],b);pop()}
function barrel(x,y,s=1,co){RIVER.cask(x,y,s,co)}
function sack(x,y,s=1,co='#cdb283'){push(x,y,0,s);blob([-14,0,-17,-12,-9,-23,9,-23,17,-12,14,0],co,K,2.2,.6);curve([-6,-22,0,-27,6,-22],K,2);line(-7,-10,6,-8,'#7a5a3a88',1.6);pop()}
function hangLamp(x,y,l=16){RIVER.lotus(x,y,l)}
function gear2(x,y,r,a,col='#c9a03e',n=9){RIVER.paddles(x,y,r,a,col,n)}
function flagOf(n,x,y,w,o={}){const im=flags[n],m=7,h=w*.68;push(x,y);if(o.pole)line(0,4,0,-(o.pole),K,4.4),line(0,4,0,-o.pole,'#e0d0a8',2.2);const Y0=o.pole?-o.pole+1:0,d=o.d??1;c.scale(d,1)
 const P=i=>2.6*sin(T*5+(o.sd??0)-i*.8)*(i/m)*(w/34);c.beginPath();c.moveTo(0,Y0);for(let i=1;i<=m;i++)c.lineTo(i*w/m,Y0+P(i));for(let i=m;i>=0;i--)c.lineTo(i*w/m,Y0+h+P(i));c.closePath();paint('#fff',K,Math.max(1.8,w*.07));for(let i=0;i<m;i++){c.save();c.transform(1,(P(i+1)-P(i))/(w/m),0,1,0,0);const x0=i*w/m;c.drawImage(im,i*im.width/m,0,im.width/m,im.height,x0-.3,Y0+P(i)-x0*(P(i+1)-P(i))/(w/m),w/m+.6,h);c.restore()}pop()}
function flagLine(x0,y0,x1,y1,sag,list,w=26){wire(x0,y0,x1,y1,sag*2,K,2.6);const n=list.length;list.forEach((k,i)=>{const u=(i+.5)/n,x=mix(x0,x1,u),y=mix(y0,y1,u)+4*sag*u*(1-u);push(x,y,.08*sin(T*3+i));box(-w/2-1.4,-1,w+2.8,w*.68+2.8,K);c.drawImage(flags[k],-w/2,.4,w,w*.68);pop()})}
const shelf=(x,y,w,co='#8a5228')=>box(x,y,w,7,co,K,2)
function flame(x,y,w,h,sd=0){lite(x,y-h*.4,w*2.4,'#ff8a2a',.6+.1*sin(T*13+sd));for(const [q,co] of [[1,'#ff5a1e'],[.72,'#ff9a26'],[.44,'#ffe07a']])for(let i=0;i<3;i++){const u=(i-1)*w*.27*q,l=h*q*(.7+.3*sin(T*(9+i)+i*2+sd))*(i===1?1:.72),s=w*.2*q;blob([x+u-s,y,x+u-s*.9,y-l*.35,x+u+s*.4*sin(T*8+i+sd),y-l,x+u+s*.9,y-l*.35,x+u+s,y,x+u,y+2],co)}}
