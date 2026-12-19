window.DUR=12;
window.makeScene=async()=>{
 const {sin,cos,PI,max,min,hypot,atan2,exp,floor,abs,sqrt}=Math,TAU=2*PI;
 const rnd=n=>((sin(n*127.1+11.7)*43758.5453)%1+1)%1,cl=(v,a=0,b=1)=>min(b,max(a,v)),E=(a,b,t)=>{const u=cl((t-a)/(b-a));return u*u*(3-2*u)},mix=(a,b,u)=>a+(b-a)*u;
 const key=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][1],k[i][1],E(k[i-1][0],k[i][0],t));return k.at(-1)[1]};
 const load=async s=>{const i=new Image();i.src=s;await i.decode();return i};
 const plate=await createImageBitmap(await load('plate2.png')),F={};
 for(const k of 'vn us jp kr br de gb fr it tr id in ca mx pl eg au ng za ph th se'.split(' ')){const i=await load('fl/'+k+'.svg'),o=new OffscreenCanvas(96,72);o.getContext('2d').drawImage(i,0,0,96,72);F[k]=o}
 const W=1344,G=318,boss=makeBoss(I,M);
 const cv=document.createElement('canvas');cv.width=1920;cv.height=1080;const c=cv.getContext('2d');c.imageSmoothingQuality='high';
 const glow=(x,y,r,col,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
 const spr=(n,x,y,s,a=1,rot=0,ax=.5,ay=.5,fx=1)=>{if(a<=0)return;const i=I[n];c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(rot);c.scale(s*fx,s);c.drawImage(i,-i.width*ax,-i.height*ay);c.restore()};
 const ball=(k,x,y,r,o={})=>{const a=o.look??0;c.save();c.translate(x,y);c.scale(1+(o.sq??0),1-(o.sq??0));c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();c.rotate(o.rot??0);c.drawImage(F[k],-r*1.34,-r,r*2.68,r*2);c.rotate(-(o.rot??0));
  const g=c.createRadialGradient(-r*.4,-r*.5,r*.1,0,0,r*1.12);g.addColorStop(0,'#fff6d866');g.addColorStop(.45,'#00000000');g.addColorStop(1,'#140a08cc');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore();
  c.beginPath();c.arc(0,0,r,0,TAU);c.strokeStyle='#17100e';c.lineWidth=r*.11;c.stroke();
  for(const q of[-1,1]){c.save();c.translate(q*r*.36+a*r*.24,-r*.08);c.beginPath();c.ellipse(0,0,r*.27,r*.33,0,0,TAU);c.fillStyle='#fffdf2';c.fill();c.lineWidth=r*.07;c.stroke();c.clip();if(o.mad!==0){c.beginPath();c.moveTo(-r*.5,-r*.5);c.lineTo(r*.5,-r*.5);c.lineTo(r*.5,q>0?-r*.26:-r*.02);c.lineTo(-r*.5,q>0?-r*.02:-r*.26);c.fillStyle='#17100e';c.fill()}c.beginPath();c.arc(a*r*.1,r*.06,r*.1,0,TAU);c.fillStyle='#17100e';c.fill();c.restore()}
  c.restore()};
 const D={x:655,y:G,rx:478,ry:236},domeY=x=>G-D.ry*sqrt(max(0,1-((x-D.x)/D.rx)**2));
 const hex=new OffscreenCanvas(1344,400);{const h=hex.getContext('2d');h.beginPath();h.ellipse(D.x,D.y,D.rx,D.ry,0,PI,TAU);h.clip();h.strokeStyle='#bff4ff';h.lineWidth=1;for(let r=0;r<26;r++)for(let k=0;k<62;k++){const x=170+k*17+(r%2)*8.5,y=74+r*10;h.beginPath();for(let i=0;i<7;i++){const q=i*PI/3+PI/6;h[i?'lineTo':'moveTo'](x+9*cos(q),y+7.2*sin(q))}h.stroke()}}
 // Story beats.
 const STEP=[[.35,0],[1.2,1],[2.05,0],[2.9,1]],SL=[5,6.9],GR=[7.7,9.35],BIG=10.05;
 const SALVO=[1.1,1.9,2.7,3.5,5.55,5.95,6.2,7.5,7.95,8.4,8.85,BIG-.16];
 const bossX=t=>1225;
 const feet=t=>{const f=[1465,1410],l=[0,0];for(const[a,k]of STEP){const u=cl((t-a)/.62);f[k]-=(k?112:118)*(u*u*(3-2*u));if(u>0&&u<1)l[k]=sin(u*PI)*20}const b=E(BIG+.1,BIG+.6,t);f[0]+=46*b;l[0]+=14*sin(b*PI);return[f,l]};
 const aim=t=>{const[f]=feet(t);return[(f[0]+f[1])/2-18,132]};
 const SHAKE=[...STEP.map(s=>[s[0]+.62,5]),...SL.map(s=>[s,13]),[BIG,17],[5.75,4],[6.15,4],[BIG+.75,9]];
 const boomAt=SALVO.map((t,i)=>{const p=aim(t+.14);return{t:t+(i==11?.16:.14),x:p[0]+(rnd(i)-.6)*46,y:p[1]-30+rnd(i+9)*90,s:i==11?.95:.3+.1*rnd(i)}});
 // Hordes: where each one stands, and when it is shot.
 const Z=[];for(let i=0;i<40;i++)for(const side of[1,-1]){const n=i*2+(side>0),r=q=>rnd(n*7.3+q);const edge=side>0?1138+r(1)**.8*215:172-r(1)*180,v=25+r(2)*16,from=side>0?1170+i*8+r(3)*40:150-i*8-r(3)*40;Z.push({n,side,edge,v,from,k:floor(r(4)*3),ph:r(5)*6,s:.205+.03*r(6),dy:r(7)*9-2,die:r(8)<.5?.6+r(9)*11:99,sp:r(10)})}
 Z.sort((a,b)=>a.dy-b.dy);
 const zx=(z,t)=>z.side>0?max(z.edge,z.from-z.v*t):min(z.edge,z.from+z.v*t);
 const seq=[0,1,2,3,4,3,2,1];
 const zombie=(z,t)=>{let x=zx(z,t),y=G+3+z.dy,a=1,rot=0;const d=t-z.die;if(d>0){if(d>.95)return;x+=z.side*(60+90*z.sp)*d;y-=130*d*(.5+z.sp)-230*d*d;rot=z.side*d*(4+5*z.sp);a=1-E(.6,.95,d)}const st=abs(x-z.edge)<1;const f=d>0?4:seq[floor(t*(st?5:8)+z.ph)%8];spr('z'+z.k+f,x,y+(st?1.5*sin(t*9+z.ph):0),z.s,a,rot,.55,d>0?.5:1,z.side);if(d>0&&d<.3)spr('ex0',zx(z,z.die),y-26,.16,1-d/.3)};
 const NEST=[['nest1',806,'br',1],['nest2',905,'jp',1],['nest1',1005,'de',1],['nest1',505,'gb',-1],['nest2',405,'kr',-1],['nest1',318,'fr',-1]];
 const ROOM=[['us',425,404],['jp',540,404],['se',742,404],['mx',880,404],['in',420,482],['th',575,482],['tr',735,482],['it',870,482],['ca',1003,482],['id',440,557],['pl',590,557],['eg',765,557],['ph',850,557],['au',430,634],['ng',545,634],['za',712,634]];
 const TUN=[[1010,1344,401,1],[1150,1344,479,1],[1012,1344,555,1],[1200,1344,630,1],[0,178,479,-1],[0,178,555,-1]];
 const explode=(x,y,s,d)=>{if(d<0||d>2.1)return;const u=1-exp(-d*9);glow(x,y,260*s,'#ffb045ff',1.1*(1-cl(d/.5)));spr('ex3',x,y-36*d*s,s*(.8+.75*u+.3*d),.85*E(.35,.6,d)*(1-E(1.2,2.1,d)),d*.2);spr('ex2',x,y-16*d*s,s*(.5+.75*u+.15*d),E(.12,.28,d)*(1-E(.55,1.05,d)),-d*.3);spr('ex1',x,y,s*(.25+.95*u),(1-E(.22,.45,d)),d*.8);spr('ex0',x,y,s*(.7+2.4*d),1-E(.05,.17,d),.3)};
 const cam=t=>{const x=key(t,[[0,690],[3.9,820],[4.6,985],[7,985],[7.8,900],[9.6,900],[10.6,700],[12,672]]),y=key(t,[[0,330],[3.9,250],[4.6,200],[7,200],[7.8,235],[9.6,225],[10.7,360],[12,378]]),z=key(t,[[0,1.06],[3.9,1.22],[4.6,1.62],[7,1.66],[7.8,1.38],[9.6,1.46],[10.7,1.05],[12,1.0]]);return[x,y,z]};
 const draw=t=>{
  let[cx,cy,z]=cam(t),sx=0,sy=0;for(const[a,p]of SHAKE){const d=t-a;if(d>=0&&d<.9){const q=p*exp(-d*6.5);sx+=q*sin(d*71+a)*.55;sy+=q*cos(d*83+a)}}
  z*=1.012;const vw=W/z,vh=756/z;cx=cl(cx+sx*.6,vw/2,W-vw/2);cy=cl(cy+sy*.6,vh/2,756-vh/2);const S=1920/W*z;
  c.setTransform(S,0,0,S,960-cx*S,540-cy*S);c.drawImage(plate,0,0,W,756);
  // Burning city far behind.
  for(const[x,k]of[[130,0],[345,3],[1015,6],[1262,9]])for(let i=0;i<9;i++){const u=(t*.075+i/9+rnd(k))%1;spr(i%2?'ex3':'sm1',x+70*u*u+8*sin(i+t*.5),268-170*u,.16+.42*u,(.5*(1-u))*E(0,.12,u),i+u)}
  for(const[x,y]of[[130,276],[1015,274]])glow(x,y,46,'#ff7a20aa',.6+.2*sin(t*11+x));
  // Life below ground.
  for(const[x,y,r]of[[422,368,58],[566,352,50],[745,350,60],[880,352,50],[425,430,52],[560,432,52],[772,458,60],[1020,424,60],[400,520,50],[460,520,50],[540,530,60],[850,518,56],[254,612,40],[105,442,40],[1120,368,40],[1238,444,40],[1015,522,36],[1181,522,36],[1265,598,36]]){const hit=SHAKE.some(([a,p])=>p>10&&t>a&&t<a+.5);glow(x,y,r,'#ffd28a66',(.35+.1*sin(t*3+x)+.08*sin(t*17+x*3))*(hit&&sin(t*60+x)>0?.1:1))}
  for(const[a,b,y,side]of TUN){c.save();c.beginPath();c.rect(a,y-60,b-a,70);c.clip();for(let i=0;i<7;i++){const s=i*37+y,goal=side>0?a+14+i*27:b-14-i*27,x=side>0?max(goal,goal+190+30*rnd(s)-30*t):min(goal,goal-190-30*rnd(s)+30*t),st=abs(x-goal)<1;spr('z'+(i%3)+seq[floor(t*(st?5:8)+rnd(s)*8)%8],x,y+1,.185+.02*rnd(s+1),1,0,.55,1,side)}c.restore()}
  ROOM.forEach(([k,x,y],i)=>{const run=i%3==0?16*sin(t*1.7+i):4*sin(t*2+i),j=SHAKE.reduce((m,[a,p])=>{const d=t-a;return d>0&&d<.4&&p>8?max(m,9*sin(d/.4*PI)):m},0);ball(k,x+run,y-11-abs(sin(t*(i%3==0?9:4)+i))*(i%3==0?3:1.2)-j*rnd(i+2),10.5,{look:cos(t*1.7+i)>0?1:-1,rot:i%3==0?run*.02:0})});
  // Hordes behind the giant, then the giant, then the rest.
  for(const q of Z)if(q.dy<2)zombie(q,t);
  const[f,l]=feet(t),bx=(f[0]+f[1])/2+10,s=.345,land=STEP.reduce((m,[a])=>{const d=t-a-.62;return d>0&&d<.5?m+exp(-d*8)*26:m},0);
  const slam=(a)=>{const d=t-a;return d<-1?0:d<-.22?E(-1,-.28,d):d<0?1-(1+d/.22)**2*2.0+0:d<.35?-1:-1+E(.35,.95,d)};
  const sl=[SL[0],SL[1]].map(slam).find(v=>v)||0,gr=E(GR[0]-.5,GR[0],t)*(1-E(GR[1],GR[1]+.4,t)),hurt=boomAt.reduce((m,b,i)=>{const d=t-b.t;return d>0?m+(i==11?0:.09)*exp(-d*7):m},0),ko=E(BIG,BIG+.22,t),down=E(BIG+.45,BIG+.95,t);
  const roar=max(E(3.6,3.9,t)*(1-E(4.35,4.6,t)),E(5.15,5.3,t)*(1-E(5.7,6,t)),ko*(1-E(11.2,11.7,t)),.12+.1*sin(t*5));
  const jit=gr*sin(t*95)*3;
  const pose={x:bx+gr*-14+jit*.5,y:G+6,s,hip:448-land-30*max(0,-sl)-20*gr-128*down+3*sin(t*2.4),lean:-.06+.14*max(0,sl)-.2*max(0,-sl)-.12*gr+hurt+.34*ko-.5*down+.015*sin(t*2.4),head:.02-.22*max(0,sl)+.12*max(0,-sl)+hurt*.8+.5*ko-.36*down+.03*sin(t*2.1),jaw:.62*roar,armN:.1+.12*sin(t*2.4)+.3*gr-.3*ko+.1*(l[0]-l[1])*.06,elN:.1+.28*gr+jit*.01-.2*ko,armF:.5+1.5*max(0,sl)+.35*max(0,-sl)+.7*ko-.9*down+.06*sin(t*2.4+1),elF:.45+.35*max(0,sl)+.1*max(0,-sl)+.5*ko-.3*down,feet:[[(f[0]-bx)/s,l[0]/s],[(f[1]-bx)/s,l[1]/s]]};
  c.save();c.globalAlpha=.4;c.beginPath();c.ellipse(bx,G+7,96,7,0,0,TAU);c.fillStyle='#0b0706';c.fill();c.restore();
  for(let i=0;i<6;i++){const u=(t*.5+i/6)%1;spr('sm1',bx+62+30*u,78+50*down-95*u,.12+.3*u,.5*(1-u),i+u)}
  boss(c,pose);
  glow(bx-58,72+46*down,40,'#7dff3a77',.3+.35*roar);
  STEP.forEach(([a,k])=>{const d=t-a-.62;if(d>0&&d<.9){const x=(k?[1298,1186]:[1347,1229])[a>2?1:0]-14;spr('dirt',x,G+14,.26+.3*d,1-d/.9,0,.5,1);for(const q of[-1,1])spr('sm0',x+q*(20+110*d),G-4-16*d,.12+.3*d,.45*(1-d/.9),d*q)}});
  for(const q of Z)if(q.dy>=2)zombie(q,t);
  // Strongpoints on the surface.
  NEST.forEach(([n,x,k,dir],i)=>{const tgt=Z.filter(q=>q.side==dir&&t>q.die-.12&&t<q.die+.05&&abs(q.n%3-i%3)<1)[0],big=n=='nest2',fire=tgt||(!big&&sin(t*2.2+i*2)>.1),rec=fire?2*abs(sin(t*55)):0;ball(k,x-dir*21,G-22+sin(t*6+i),11,{look:dir});spr(n,x-dir*rec,G+5,.25,1,0,.5,.955,dir);const m=[x+dir*(big?40:38),G-(big?38:30)];
   if(fire&&sin(t*75+i)>-.2){spr('ex0',...m,.13,1,t*40);glow(...m,50,'#ffb84aff',.9)}
   if(fire){const u=(t*7+i*.37)%1,g=tgt?[zx(tgt,tgt.die),G-22]:[dir>0?1170:120,G-24+10*sin(i*3+floor(t*7))];const p=mix(m[0],g[0],u),q=mix(m[1],g[1],u),v=min(1,u+.16);c.save();c.globalCompositeOperation='lighter';c.lineCap='round';for(const[w,col]of[[4,'#ff8a2a66'],[1.5,'#fff0bd']]){c.beginPath();c.moveTo(p,q);c.lineTo(mix(m[0],g[0],v),mix(m[1],g[1],v));c.strokeStyle=col;c.lineWidth=w;c.stroke()}c.restore()}});
  // Main turret.
  const last=SALVO.filter(a=>a<=t).at(-1)??-9,d0=t-last,rec=d0<.35?13*exp(-d0*12):0,P=[676,236],tp=aim(t),an=atan2(tp[1]-P[1],tp[0]-P[0])+.02*sin(t);
  ball('vn',646,196+1.2*sin(t*5),13,{look:1});
  c.save();c.translate(...P);c.rotate(an);c.drawImage(I.barrel,-18-rec,-23,132,46);c.restore();spr('dome',651,266,.37,1,0,.52,.955);
  const mz=[P[0]+116*cos(an),P[1]+116*sin(an)];if(d0<.13){spr('ex0',...mz,.32,1-d0/.13,d0*9);glow(...mz,150,'#ffbb55ff',1-d0/.13)}if(d0<1)spr('sm0',mz[0]+22*d0,mz[1]-26*d0,.1+.2*d0,.6*(1-d0),d0);
  SALVO.forEach((a,i)=>{const u=(t-a)/(boomAt[i].t-a);if(u>=0&&u<1){const m=boomAt[i],x=mix(mz[0],m.x,u),y=mix(mz[1],m.y,u);c.save();c.globalCompositeOperation='lighter';c.lineCap='round';const v=max(0,u-.3);for(const[w,col]of[[i==11?16:8,'#ff9a3a77'],[i==11?6:3,'#fff6d8']]){c.beginPath();c.moveTo(mix(mz[0],m.x,v),mix(mz[1],m.y,v));c.lineTo(x,y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}c.restore()}});
  for(const b of boomAt)explode(b.x,b.y,b.s,t-b.t);
  // Dome.
  const hit=SL.map(a=>t-a).filter(d=>d>=0&&d<1.4).at(-1),flash=hit==null?0:exp(-hit*4),g=gr;
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.1+.03*sin(t*2)+.4*flash+.1*g*(.5+.5*sin(t*50));c.drawImage(hex,0,0);c.restore();
  c.save();c.beginPath();c.ellipse(D.x,D.y,D.rx,D.ry,0,PI,TAU);c.globalCompositeOperation='lighter';for(const[w,col]of[[13,'#39b8ff22'],[5,'#7fe0ff66'],[1.8,'#e8fdff']]){c.strokeStyle=col;c.lineWidth=w*(1+flash);c.stroke()}c.restore();
  const IP=[1082,domeY(1082)],arc=(n,len,a,sd)=>{c.save();c.globalCompositeOperation='lighter';c.lineJoin='round';for(let i=0;i<n;i++){let x=IP[0],y=IP[1],q=PI*.35+rnd(i+sd)*PI*1.1;c.beginPath();c.moveTo(x,y);for(let k=0;k<12;k++){q+=(rnd(sd+i*9+k)-.5)*1.9;x+=len/12*cos(q);y+=len/12*sin(q);c.lineTo(x,y)}c.strokeStyle='#58c8ff88';c.lineWidth=3.2;c.globalAlpha=a*.7;c.stroke();c.strokeStyle='#f4ffff';c.lineWidth=.9;c.stroke()}c.restore()};
  if(hit!=null){const d=hit;c.save();c.beginPath();c.ellipse(D.x,D.y,D.rx,D.ry,0,PI,TAU);c.clip();c.globalCompositeOperation='lighter';for(const q of[0,.1,.2]){const u=d-q;if(u>0){c.beginPath();c.arc(...IP,520*u,0,TAU);c.strokeStyle='#a8f0ff';c.globalAlpha=.5*exp(-u*3.4);c.lineWidth=10;c.stroke()}}c.restore();glow(...IP,210,'#9fe8ffff',.8*exp(-d*6));if(d<.5)arc(7,150,1-d/.5,floor(t*24)*13);spr('ex0',...IP,.7+d,1-cl(d/.16),d*5)}
  if(g>.5){glow(...IP,80,'#ffd27aff',.5+.3*sin(t*80));arc(4,90,.9,floor(t*24)*7);for(let i=0;i<34;i++){const u=(t*2.2+i/34)%1,q=-PI*.95+rnd(i+floor(t*2.2+i/34)*7)*PI*.9,v=150+150*rnd(i);const x=IP[0]+v*u*cos(q),y=IP[1]+v*u*sin(q)+190*u*u;c.save();c.globalCompositeOperation='lighter';c.strokeStyle=u<.5?'#fff3c0':'#ff9a3a';c.globalAlpha=1-u;c.lineWidth=1.7;c.beginPath();c.moveTo(x,y);c.lineTo(x-v*.06*cos(q),y-(v*sin(q)+380*u)*.06);c.stroke();c.restore()}}
  const kd=t-BIG-.75;if(kd>0&&kd<1.6)for(const q of[-1.4,-.6,.5,1.3])spr('sm0',bx+q*(60+70*kd),G-6-24*kd,.22+.3*kd,.7*(1-kd/1.6),q*kd);
  // Foreground haze and grade.
  for(let i=0;i<7;i++){const x=((i*230+t*16)%1600)-130;spr('ex3',x,G+2+6*sin(i),.95,.05,i)}
  for(let i=0;i<40;i++){const u=(t*.12*(1+rnd(i))+rnd(i+50))%1;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.8*sin(u*PI);c.fillStyle='#ffa040';c.fillRect(rnd(i+9)*W+30*sin(t+i),G-260*u,1.6,1.6);c.restore()}
  c.setTransform(1,0,0,1,0,0);const bf=t-BIG-.16;if(bf>0&&bf<.12){c.fillStyle='rgba(255,240,205,'+(.6*(1-bf/.12))+')';c.fillRect(0,0,1920,1080)}
  const v=c.createRadialGradient(960,520,520,960,540,1180);v.addColorStop(0,'#0000');v.addColorStop(1,'#0a050470');c.fillStyle=v;c.fillRect(0,0,1920,1080);
 };
 return{cv,draw,ev:{STEP:STEP.map(s=>s[0]+.62),SL,GR,BIG,SALVO,boom:boomAt.map(b=>b.t),die:Z.map(z=>z.die).filter(d=>d<12)}};
};
