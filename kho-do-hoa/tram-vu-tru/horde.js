// ===================== The drifters: zombies in fishbowl helmets, floating in from every side =====================
COAT.void=['#4a5ac8',.3];COAT.dust=['#c87a5a',.3];COAT.frozen=['#9ae8ff',.5];COAT.slime=['#8aff5a',.38]
const ZK=[104,104,104,150,70,120] // 0-2 drifters · 3 brute · 4 crawler · 5 one riding a rock
function drifter(k,i,h,o={}){ // (0,0) = its middle, facing left
 const im=n=>o.coat?coated(n,o.coat):I[n],ph=T*2.2+i*1.3
 if(k===5){rock(8,44,44,T*.5+i,i);push(0,-22);drifter(i%3,i,h*.86,o);pop();return}
 if(k===4){const g=im(sin(ph*2)>0?'cr0':'cr1'),w=h*g.width/g.height;push(0,0,-.3+.15*sin(ph));c.drawImage(g,-w/2,-h/2,w,h);pop();fish(-w*.36,-h*.2,h*.33);return}
 const n=k===3?'br'+(sin(ph)>0?0:1):o.grab?(sin(T*8+i)>0?'cl0':'cl1'):'z'+k+(floor(ph*1.2)%6),g=im(n),w=h*g.width/g.height;push(0,0,(o.grab?-.1:-.34)+.12*sin(ph*.8));bend2(g,w,h,ph,o.shake);pop();const a=(o.grab?-.1:-.34)+.12*sin(ph*.8);fish(sin(a)*h*.33-cos(a)*w*.05,-cos(a)*h*.33,h*(k===3?.2:.21))}
const bend2=(g,w,h,ph,sh)=>{c.translate(0,h*.5);bend(g,w,h,v=>h*(.05*sin(ph*1.7)*(1-v)*(1-v))+(sh??0)*sin(T*83+v*4))}
function fish(x,y,r){dot(x,y,r,'#bff4ff30',K,2.6);dot(x,y,r-2.4,null,'#dffaff99',1.6);curve([x-r*.6,y-r*.45,x-r*.2,y-r*.78,x+r*.25,y-r*.8],'#ffffffcc',2.6);pathL([x+r*.2,y+r*.1,x+r*.5,y-r*.1,x+r*.55,y+r*.3],'#ffffffaa',1.6)}
// waves: {from,to,gap,mix,on:[pods],orb:0..1 share caught by light on the way,hold:s they cling,how,v,side:[a0,a1] degrees,far}
function simulate(lv){const Z=[],shots=[];let id=0;const q0=T,w0=[RING,ROT,LX,PST];L=lv.L
 for(const w of lv.horde||[]){let t=w.from,j=0;while(t<w.to){const s=id*7+lv.L*31,on=(w.on||['core']),k=on[id%on.length],kind=(w.mix||[0,1,2])[floor(rand(s)*97)%(w.mix||[0,1,2]).length];applyState(lv,max(0,t));const pa=k==='core'?0:podAng(k),sp=w.side?mix(w.side[0],w.side[1],rand(s+1))*PI/180:k==='core'?mix(-2.6,2.6,rand(s+1)):pa+(rand(s+1)-.5)*(w.sp??1.5);
   const v=(w.v??200)*(.8+.45*rand(s+2)),D=w.far??1080,trav=D/v,z={id:id++,k:kind,t0:t,ta:t+trav,on:k,a:sp,D,h:ZK[kind]*(.92+.16*rand(s+3)),sd:s,sw:(rand(s+4)-.5)*120,coat:w.coat,bow:(rand(s+6)-.5)*.5}
   const orb=rand(s+5)<(w.orb??.6);z.tk=orb?t+trav*(.5+.42*rand(s+8)):t+trav+(w.hold??3)*(.5+.9*rand(s+9));z.how=orb?'orb':(w.how??'fling');if(w.stop&&z.tk>w.stop){z.tk=max(w.stop+rand(s)*.5,t+.3);z.how=w.stopHow??'fling'}if(w.from>-1&&0)0;Z.push(z)
   t+=w.gap*(.6+.8*rand(s+11));j++}}
 T=q0;[RING,ROT,LX,PST]=w0
 // the shield turns them back
 for(const z of Z)if(lv.shieldT){for(let u=.1;u<1;u+=.04){const t=mix(z.t0,z.ta,u);if(t>=z.tk)break;if(t<0||lv.shieldT(t)<.7)continue;applyState(lv,t);const p=zpos(z,t);if(hypot(p[0]+50,p[1])<shieldR(atan2(p[1],p[0]+50))+20){z.tk=t;z.how='bounce';z.hx=p[0];z.hy=p[1];break}}}
 applyState(lv,0);const tl=tulips();if(tl.length)for(const z of Z)if(z.how==='orb'&&z.tk>.4){shots.push({t0:z.tk-.42,t:z.tk,z,g:0})}
 shots.sort((a,b)=>a.t0-b.t0);shots.forEach(s=>{applyState(lv,s.t0);const p=zpos(s.z,s.t);let b=0,m=1e9;tl.forEach((q,i)=>{const e=tulAt(q),d=hypot(e[0]-p[0],e[1]-p[1])+(da(atan2(p[1]-e[1],p[0]-e[0]),e[2])**2)*160;if(d<m){m=d;b=i}});s.g=b;s.x=tulAt(tl[b])[0]})
 return{Z,shots,tl,kills:Z.map(z=>z.tk).filter(t=>t>0&&t<lv.dur).sort((a,b)=>a-b),hits:Z.filter(z=>z.how==='bounce'&&z.hx!==undefined).map(z=>[z.tk,z.hx,z.hy])}}
function zpos(z,t){const e=edge(z.on,z.a+(z.on==='core'||!RING?0:0),z.k===3?52:38),u=sat((t-z.t0)/(z.ta-z.t0)),r=z.D*(1-u),a=z.a+z.bow*(1-u),s=z.sw*sin(u*PI);return[e[0]+r*cos(a)-sin(a)*s,e[1]+r*sin(a)+cos(a)*s]}
function drawZ(z,front){const t=T;if(t<z.t0||t>z.tk+1.9)return;const cl=z.t0,at=min(t,z.tk),p=zpos(z,at),q=t-z.tk,grab=at>=z.ta-.05;if((z.id%3===0)!==!front&&!grab)return;if(grab&&!front)return
 const cx=pod(z.on)[0],d=p[0]<cx?-1:1 // sprites face left
 const X=960+(p[0]-cam.x)*cam.z;if(q<0&&(X<-240||X>2160))return
 if(q<=0){push(p[0]+(grab?2*sin(t*11+z.id):0),p[1],0,d,1);drifter(z.k,z.id,z.h,{coat:z.coat,grab});pop();if(grab&&sin(t*9+z.id)>.86)sparkleAt(z,p);return}
 if(z.how==='bubble'){const u=min(1,q/.3),Y=p[1]-46*q,X0=p[0]+(p[0]<cx?-1:1)*70*q;if(q<1.6){alpha(1-E(1.2,1.6,q));push(X0,Y,.3*sin(q*3),d*(1-.2*q),1-.2*q);drifter(z.k,z.id,z.h,{coat:z.coat});pop();const r=(z.h*.62)*(.4+.6*u);dot(X0,Y,r,'#8ae8ff33',K,3);dot(X0,Y,r-4,null,'#ffffff99',2.4);curve([X0-r*.6,Y-r*.4,X0-r*.3,Y-r*.7,X0+r*.1,Y-r*.76],'#ffffffdd',5);c.globalAlpha=1}else if(q<1.85)sparks(z.tk+1.6,X0,Y,8,'#bff4ff',{d:.25,v:200});return}
 // knocked away: it tumbles off, shrinks towards the Earth and burns up as a shooting star
 const a0=z.how==='fling'?z.a+1.2:z.a,v=z.how==='orb'?210:380,X1=p[0]+cos(a0)*v*q,Y1=p[1]+sin(a0)*v*q+190*q*q,s=max(.12,1-.5*q);if(q<1.25){push(X1,Y1,(z.id%2?1:-1)*q*(z.how==='orb'?3:6),d*s,s);alpha(1-E(.9,1.25,q));drifter(z.k,z.id,z.h,{coat:z.coat,shake:z.how==='zap'?4:0});pop()}
 if(q>.6){const k=q-.6,l=90*sin(sat(k/1.25)*PI);const dx=cos(a0)*v,dy=sin(a0)*v+380*q,m=hypot(dx,dy);line(X1-dx/m*l,Y1-dy/m*l,X1,Y1,'#ff9a3a',6*(1-k/1.3)+.5);line(X1-dx/m*l*.6,Y1-dy/m*l*.6,X1,Y1,'#fff4c0',2.6);lite(X1,Y1,34,'#ffb04a',1-k/1.3)}
 if(z.how==='orb'){if(q<.5){const r=16+90*q;for(let i=0;i<7;i++){const b=i*TAU/7+z.id;push(p[0]+cos(b)*r,p[1]+sin(b)*r,b);alpha(1-q/.5);blob([-9,0,0,-6,13,0,0,6],['#ffd24a','#ff9ad8','#7af8ff'][i%3],K,2);pop()}lite(p[0],p[1],110,'#ffe07a',1-q/.5)}}}
const sparkleAt=(z,p)=>{const e=edge(z.on,z.a,8);{const q=T-floor(T*4)/4;for(let i=0;i<4;i++){const a=z.a+(i-1.5)*.5;line(e[0]+cos(a)*(8+90*q),e[1]+sin(a)*(8+90*q),e[0]+cos(a)*(16+110*q),e[1]+sin(a)*(16+110*q),'#ffe07a',2.6)}}}
const drawHorde=f=>{for(const z of S.Z)drawZ(z,f)}
function drawTulips(){S.tl.forEach((q,i)=>{if(!has(q[0])||(PST[q[0]]?.k??1)<1)return;const e=tulAt(q);let a=e[2]+.25*sin(T*.8+i),k=0;const sh=S.shots.filter(s=>s.g===i),n=sh.findIndex(s=>s.t0>T-.05),nx=sh[n<0?sh.length-1:n],pv=sh[(n<0?sh.length:n)-1];const aim=s=>{const p=zpos(s.z,s.t);return atan2(p[1]-e[1],p[0]-e[0])};if(nx&&nx.t0>=T-.05){const a1=pv&&T-pv.t0<1.2?aim(pv):a,w=E(max(pv?pv.t0+.05:nx.t0-.6,nx.t0-.6),nx.t0-.05,T);a=a1+da(aim(nx),a1)*w}else if(pv&&T-pv.t0<1.2)a=a+da(aim(pv),a)*(1-E(.5,1.2,T-pv.t0));if(pv&&T-pv.t0<.25)k=1-(T-pv.t0)/.25;if(POW(q[0])<.2)k=0;tulip(e[0],e[1],a,k,1,POW(q[0])<.2?'#4a4668':'#ffd24a')})}
function drawShots(){for(const s of S.shots){const u=(T-s.t0)/(s.t-s.t0);if(u<0||u>1)continue;const e=tulAt(S.tl[s.g]),p=zpos(s.z,s.t),x=mix(e[0],p[0],u),y=mix(e[1],p[1],u)-26*sin(u*PI);for(let i=5;i>=0;i--){const v=max(0,u-i*.045),X=mix(e[0],p[0],v),Y=mix(e[1],p[1],v)-26*sin(v*PI);dot(X,Y,8-i,i?['#ffd24a99','#ff9ad877','#7af8ff66'][i%3]:'#ffffff',i?null:K,2)}lite(x,y,44,'#ffe07a',.95)}}
