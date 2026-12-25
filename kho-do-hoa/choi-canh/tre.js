// ===================== The bamboo look: canes, wicker, vines and leaves =====================
const BAM=['#f6dc88','#cf9f48','#8d6428'],JADE=['#c4dc74','#7dab46','#3f6b30'],WICK=['#f0c27c','#c2843f','#7c4a22'],DARKW=['#a8703a','#6f4220','#3f2412'],SILK=['#ff6a4a','#d9322e','#8a1a22']
// one cane, any direction: rounded light, rings, nothing straight-edged at the ends
function cane(x,y,u,v,r,col=BAM,o={}){const l=hypot(u-x,v-y),a=atan2(v-y,u-x);push(x,y,a);box(-2,-r,l+4,2*r,vert(-r,2*r,...col),K,o.ink??2.6,r*.6);const s=o.seg??max(24,r*4.2);for(let i=s*(.5+.3*rand(floor(x+y)));i<l-6;i+=s){line(i,-r,i,r,o.ring??'#5a3a14',2.6);line(i+3,-r*.9,i+3,r*.9,'#fff6c088',1.7)}line(6,-r*.42,l-8,-r*.42,'#fffbe055',r*.3);pop()}
const tie=(x,y,r=9,co='#a8452a')=>{for(let i=-1;i<2;i++)line(x-r,y+i*4+1.6,x+r,y+i*4-1.6,K,4.6);for(let i=-1;i<2;i++)line(x-r,y+i*4+1.6,x+r,y+i*4-1.6,co,2.8)}
function leaf(x,y,a,l,co='#7fb84a',ink=1.6){push(x,y,a);poly([0,0,l*.2,-l*.11,l*.55,-l*.12,l,0,l*.5,l*.1,l*.16,l*.08],co,K,ink);line(l*.08,0,l*.82,0,'#ffffff44',1);pop()}
// a fan of bamboo leaves; sways a little when it is live
function spray(x,y,a,s=1,n=5,sd=0,o={}){const cs=o.co||['#8ccc52','#5fa03c','#b0dc68','#4a8434'];for(let i=0;i<n;i++)leaf(x,y,a+(i-(n-1)/2)*.42+(o.sw??0)*sin(T*1.7+i+sd),(34+14*rand(sd+i*3))*s,cs[(i+sd)%4],o.ink??1.6)}
function vine(p,w=5,n=6,sd=0){curve(p,K,w+3.4);curve(p,'#5c7f35',w);curve(p,'#a5c25a66',w*.35);const m=p.length/2-1;for(let i=0;i<n;i++){const u=(i+.5)/n*m,k=min(m-1,floor(u)),f=u-k,x=mix(p[k*2],p[k*2+2],f),y=mix(p[k*2+1],p[k*2+3],f);push(x,y,(i%2?-.5:PI+.5)+(rand(sd+i)-.5));blob([0,0,7,-7,17,-5,20,1,10,7],i%3?'#6fae44':'#94c95a',K,1.5);pop()}}
// basket weave: over and under, in rows
function weave(x,y,w,h,col=WICK,n=13,m=9){box(x,y,w,h,vert(y,h,...col));for(let j=0,v=y;v<y+h;v+=m,j++)for(let u=x-(j%2)*n*.5;u<x+w;u+=n){box(u+1.2,v+1.2,n-2.4,m-2.4,(j+floor((u-x)/n))%2?'#ffffff22':'#2a120622',null,0,3);line(u+n*.94,v+1,u+n*.94,v+m-1,'#3a1c0a66',1.7)}for(let v=y;v<y+h;v+=m)line(x,v,x+w,v,'#3a1c0a55',1.5)}
// a wall of split canes side by side
function slats(x,y,w,h,col=BAM,n=15){box(x,y,w,h,col[1]);for(let u=x,i=0;u<x+w;u+=n,i++){box(u,y,n,h,hor(u,n,...col),'#3a200c77',1.3);const v=y+h*(.2+.6*rand(i*7+w));line(u,v,u+n,v,'#5a3a1499',2.2)}}
// ---------- The hanging rooms ----------
// outline of each room, right half: [height 0..1, half width as a share of the tower's half width]. sharp: corners stay corners
const PH=RH*.92
const SHAPE={
 stone:{p:[[0,1.03],[.26,1.02],[.56,.86],[.82,.55],[.98,.2]]},
 nest:{p:[[-.02,.44],[.1,.84],[.36,1.05],[.6,1.02],[.82,.72],[.97,.3]],twig:1},
 lantern:{p:[[0,.42],[.07,.42],[.26,.9],[.52,1.04],[.78,.86],[.95,.4],[1,.4]],sharp:1},
 onion:{p:[[0,.56],[.14,.92],[.36,1.04],[.58,.9],[.76,.5],[.9,.22],[1.06,.17]]},
 cage:{p:[[0,.84],[.46,.86],[.68,.8],[.88,.52],[1.02,.1]]},
 acorn:{p:[[0,.3],[.16,.68],[.44,.86],[.5,1.08],[.72,.94],[.92,.52],[1,.18]],sharp:1},
 boat:{p:[[0,.5],[.14,.98],[.34,1.14],[.42,.86],[.76,.78],[.96,.36]]},
 cocoon:{p:[[0,.36],[.12,.8],[.36,1.08],[.6,1.04],[.84,.66],[1,.2]]},
 jar:{p:[[0,.46],[.14,.72],[.46,1.04],[.72,.96],[.86,.58],[1,.62]]},
 wheel:{p:[[0,.34],[.1,.7],[.32,1],[.6,1.02],[.84,.7],[.98,.24]]},
 lotus:{p:[[0,.74],[.14,.98],[.4,1.1],[.66,.9],[.86,.46],[1.04,.06]],petal:1},
 cup:{p:[[0,.62],[.5,.8],[1,1]],sharp:1},
 shell:{p:[[0,1.14],[.14,1.1],[.42,.92],[.68,.64],[.86,.34],[.97,.1]]},
 bell:{p:[[0,1.1],[.1,.94],[.3,.76],[.62,.68],[.84,.48],[1,.12]]},
 leafy:{p:[[0,.3],[.14,.74],[.38,1.02],[.62,.88],[.84,.46],[1.06,.02]]}
}
function outline(k,W,g=0){const S=SHAPE[k],R=S.p.map(([u,f])=>[max(4,f*W-g),-u*PH+(u<=0?-g*.4:u>=.9?g*.9:0)]),p=[];for(const [x,y] of R)p.push(x,y);for(const [x,y] of R.slice().reverse())p.push(-x,y);
 c.beginPath();if(S.sharp){for(let i=0;i<p.length;i+=2)i?c.lineTo(p[i],p[i+1]):c.moveTo(p[0],p[1]);c.closePath();return}
 // smooth sides, flat floor
 const n=R.length,Q=(i,s)=>{const q=R[clamp(i,0,n-1)];return[q[0]*s,q[1]]},h=.5/3*1.15;c.moveTo(-R[0][0],R[0][1]);c.lineTo(R[0][0],R[0][1])
 for(let i=0;i<n-1;i++){const a=Q(i-1,1),q=Q(i,1),r=Q(i+1,1),z=Q(i+2,1);c.bezierCurveTo(q[0]+(r[0]-a[0])*h,q[1]+(r[1]-a[1])*h,r[0]-(z[0]-q[0])*h,r[1]-(z[1]-q[1])*h,r[0],r[1])}
 c.quadraticCurveTo(0,R[n-1][1]-(S.p[n-1][1]>.2?9:3),-R[n-1][0],R[n-1][1])
 for(let i=n-1;i>0;i--){const a=Q(i+1,-1),q=Q(i,-1),r=Q(i-1,-1),z=Q(i-2,-1);c.bezierCurveTo(q[0]+(r[0]-a[0])*h,q[1]+(r[1]-a[1])*h,r[0]-(z[0]-q[0])*h,r[1]-(z[1]-q[1])*h,r[0],r[1])}
 c.closePath()}
const halfAt=(k,W,u)=>{const p=SHAPE[k].p;for(let i=1;i<p.length;i++)if(u<=p[i][0])return W*mix(p[i-1][1],p[i][1],(u-p[i-1][0])/(p[i][0]-p[i-1][0]));return W*p.at(-1)[1]}
const RIM=15
// the shell of a room: what it is made of on the outside. Centre x=0, floor y=0
function shellOf(k,W,m){ // m: [skin, colours, band]
 const [skin,col,band]=m;outline(k,W);c.save();paint(col[1],K,6);c.clip();const X=-W*1.3,B=W*2.6
 if(skin==='weave')weave(X,-RH-6,B,RH+12,col)
 else if(skin==='twig'){box(X,-RH-6,B,RH+12,vert(-RH,RH,...col));for(let i=0;i<150;i++){const a=(rand(i*3)-.5)*1.1+(rand(i*7)>.5?.25:-.25),x=X+rand(i*5)*B,y=-RH*rand(i*11);push(x,y,a);line(-34,0,34,0,K,5.6);line(-34,0,34,0,[col[0],col[1],col[2],'#e0b878'][i%4],3.4);pop()}}
 else if(skin==='stone'){box(X,-RH-6,B,RH+12,vert(-RH,RH,...col));for(let j=0;j<7;j++)for(let i=0;i<15;i++){const x=X+(i+(j%2)*.5)*B/14,y=-j*21-6;blob([x-13,y,x-10,y-11,x+3,y-14,x+13,y-7,x+12,y+4,x-4,y+6],[col[0],col[1],'#a3a08c','#848a80'][(i*3+j)%4],K,2);curve([x-7,y-8,x,y-11,x+7,y-8],'#ffffff55',2)}for(let i=0;i<26;i++){const x=X+rand(i*3)*B;blob([x-10,-RH*rand(i*7),x-4,-RH*rand(i*7)-6,x+9,-RH*rand(i*7)-2,x+5,-RH*rand(i*7)+5],'#6f9a3f',null)}}
 else if(skin==='slat')slats(X,-RH-6,B,RH+12,col,17)
 else if(skin==='leaf'){box(X,-RH-6,B,RH+12,vert(-RH,RH,...col));for(let j=5;j>=0;j--)for(let i=0;i<11;i++){const x=X+(i+(j%2)*.5)*B/10,y=-j*25;poly([x-17,y-28,x+17,y-28,x+15,y-6,x,y+9,x-15,y-6],[col[0],col[1],'#9ccb5a'][(i+j)%3],K,2);line(x,y-26,x,y+4,'#ffffff44',1.6)}}
 else if(skin==='scale'){box(X,-RH-6,B,RH+12,vert(-RH,RH,...col));for(let j=6;j>=0;j--)for(let i=0;i<13;i++){const x=X+(i+(j%2)*.5)*B/12,y=-j*21;c.beginPath();c.moveTo(x-13,y-20);c.lineTo(x+13,y-20);c.quadraticCurveTo(x+13,y+2,x,y+5);c.quadraticCurveTo(x-13,y+2,x-13,y-20);c.closePath();paint((i+j)%2?col[0]:col[1],K,2);line(x,y-18,x,y,'#3a1c0a44',1.4)}}
 else if(skin==='glaze'){box(X,-RH-6,B,RH+12,hor(X,B,...col));for(const v of [-38,-92]){box(X,v,B,9,'#fff0c8aa');for(let i=0;i<22;i++)poly([X+i*B/22,v-3,X+(i+.5)*B/22,v-14,X+(i+1)*B/22,v-3],'#fff0c899')}}
 if(band){const y=-RH*.5;for(const v of [-RH*.24,-RH*.76]){box(X,v-5,B,10,band,K,2);for(let u=X;u<X+B;u+=14)poly([u,v,u+7,v-4,u+14,v,u+7,v+4],'#ffe6a0')}}
 {const g=c.createLinearGradient(-W*1.2,0,W*1.2,0);g.addColorStop(0,'#1a0a1e88');g.addColorStop(.2,'#1a0a1e00');g.addColorStop(.72,'#1a0a1e00');g.addColorStop(1,'#1a0a1e99');box(X,-RH-6,B,RH+12,g)}
 c.restore();outline(k,W);paint(null,K,6)}
