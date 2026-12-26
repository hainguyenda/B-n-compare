// ===================== The story =====================
const LV=[],JOIN={};for(const n of ALL)JOIN[n]=99
const plate=(t,a,b,s,x=960,y=950,col)=>{const k=E(a,a+.25,t)*(1-E(b-.25,b,t));if(k<=0)return;c.font='54px '+F1;const w=c.measureText(s).width+120;push(x,y+60*(1-k));alpha(k);plaque(-w/2,-50,w,96,col||['#1fa08a','#14526a']);label(s,0,2,54,'#fff',K,10,'center',F1);pop()}
// a round glass capsule that brings people. d: which way its nose points
function capsule(x,y,o={}){const co=o.col||'#ff72a4',d=o.d??1;push(x,y+4*sin(T*1.6+x*.01),(o.rot??0)+.03*sin(T*1.3));c.scale(d*(o.s??1),o.s??1);if(o.v>0)for(let i=0;i<4;i++){const q=(T*3.4+i/4)%1;puff(-70-100*q*o.v,6*sin(i*2),20+30*q,i,.6*(1-q))}
 poly([-64,-34,-92,-46,-86,0,-92,46,-64,34],'#fff6ea',K,5);blob([-70,-34,-20,-52,40,-46,78,-16,78,16,40,46,-20,52,-70,34],vert(-52,104,lit(co,.35),co,lit(co,-.4)),K,6,.5);dot(6,-6,41,'#bfeaff',K,6);dot(6,-6,41,vert(-46,82,'#1f3f8a','#4a9ae0'))
 c.save();c.beginPath();c.arc(6,-6,39,0,TAU);c.clip();c.scale(d,1);(o.crew||[]).forEach(([n,u,m],i)=>ball(n,(6+u)*d,24,20,o.face?.[i]??d,{mood:m??0,ns:1}));c.restore();curve([-22,-26,-6,-38,14,-40],'#ffffffcc',6);box(66,-19,14,38,'#ff7a5a',K,4,4);dot(-46,0,6,o.lamp===2?'#ff3a4a':'#4affa0',K,2.6);pop();if(o.lamp)lite(x-46*d,y,50,o.lamp===2?'#ff3a4a':'#4affa0',.7)}
const arrive=(t,t0,t1,x0,x1)=>x1+(x0-x1)*(1-E(t0,t1,t))
const sosRings=(t0,x,y,n=3,col='#ff6a5a')=>{for(let i=0;i<n;i++){const q=T-t0-i*.5;if(q>0&&q<1.5)dot(x,y,30+420*q,null,col,9*(1-q/1.5))}}
// stones from the dark: they come in, and break on the shield if it is up. w: {from,to,gap,on:[pods],from side}
const stones=(w,t)=>{for(let i=0;w.from+i*w.gap<w.to;i++){const t0=w.from+i*w.gap+.3*rand(i*7),q=t-t0;if(q<-1.3||q>1.6)continue;const k=w.on[i%w.on.length];if(!has(k))continue;const a=(w.a??-.9)+(rand(i*3)-.5)*(w.sp??1.1),e=edge(k,a,6),r=20+16*rand(i*5),up=S.lv.shieldT?.(t0)>.6;let D=0;if(up){for(D=0;D<900;D+=8){const x=e[0]+D*cos(a),y=e[1]+D*sin(a);if(hypot(x+50,y)>shieldR(atan2(y,x+50)))break}}const hx=e[0]+D*cos(a),hy=e[1]+D*sin(a);
 if(q<0){const u=-q/1.3;rock(hx+cos(a)*1300*u,hy+sin(a)*1300*u,r,t*3+i,i);if(u<.5){push();alpha(.4);line(hx+cos(a)*(1300*u+30),hy+sin(a)*(1300*u+30),hx+cos(a)*(1300*u+150),hy+sin(a)*(1300*u+150),'#ffe6c0',r*.5);pop()}}
 else if(up){for(let j=0;j<3;j++)dot(hx,hy,20+150*q*(1-j*.2),null,['#fff','#ffe07a','#ff9af0'][j],max(.1,6*(1-q)));for(let j=0;j<10;j++){const b=a+(rand(j+i)-.5)*2.6;dot(hx+cos(b)*280*q*(.5+rand(j)),hy+sin(b)*280*q*(.5+rand(j)),max(.1,7*(1-q/1.2)),['#ffd24a','#7af8ff','#ff9ad8'][j%3],q<1?K:null,2)}if(q<.3)lite(hx,hy,150,'#ffe07a',1-q/.3)}
 else{bits(t0,hx,hy,8,['#a88a9a','#6a5270','#fff6ea'],{a,sp:2.4,v:260});sparks(t0,hx,hy,10,'#fff2b8')}}}
const wave=(t0,x,y,col='#7af8ff',R=900,D=1.3)=>{const q=T-t0;if(q<0||q>D)return;const r=R*(1-exp(-2.6*q));for(let j=0;j<3;j++)dot(x,y,max(1,r-j*26),null,[col,'#ffffff',col][j],(16-4*j)*(1-q/D))}
const sunray=(x,y,u,v,w0,w1,k)=>{if(k<=0)return;const a=atan2(v-y,u-x)+PI/2;adding(()=>{for(const [m,al] of [[1,.3],[.6,.4],[.25,.6]]){c.globalAlpha=al*k;poly([x+cos(a)*w0*m,y+sin(a)*w0*m,u+cos(a)*w1*m,v+sin(a)*w1*m,u-cos(a)*w1*m,v-sin(a)*w1*m,x-cos(a)*w0*m,y-sin(a)*w0*m],'#ffe88a')}c.globalAlpha=1})}
LV.push({num:'?',title:'',L:1,dur:12.3,nohud:1,nocard:1,wrap:0,pal:'dawn',cam:[[0,0,0,1]],hook:[
 [13,30.2,2.15,{cam:q=>{const k=E(.1,2.1,q);return[-690+2.6*sin(q*41),6+2.2*sin(q*53+1),mix(2.05,3.35,k)]}}],
 [9,19.6,2,{cam:q=>{const p=chain(19.6+q);return[(p.us[0]+p.au[0])/2+14,(p.us[1]+p.au[1])/2+14,mix(2.9,3.7,E(0,.7,q))-.9*E(.85,1.9,q)]}}],
 [1,33.4,2,{sil:'#ff9a8a',cam:q=>[-70,-30,1.75+.05*q],title:'LEVEL 1 ?',ask:[960,560]}],
 [10,36,2,{sil:'#5af0ff',cam:q=>[-60,-20,1.1+.03*q],title:'LEVEL 10 ?',ask:[980,590]}],
 [14,5,2.2,{sil:'#ffb04a',cam:q=>[-80,-10,1.0-.03*q],title:'LEVEL 14 ?',ask:[980,590]}],
 [15,14,1.95,{sil:'#201018',cam:q=>[60,-170,.9],title:'LEVEL MAX ?',eyes:(q,op)=>{hookEye(690-8*q,430,120+8*q,op*.9,['#ffffff','#ffe07a','#e8602a'],-.16,[.2,.1]);hookEye(1230+8*q,430,92+8*q,op*.9,['#ffffff','#ffe07a','#e8602a'],.16,[-.2,.1])}}]],
 sfx:[[.05,'creak'],[.3,'alarmx'],[.8,'grind'],[1.5,'creak'],[2.15,'whoosh'],[2.5,'n_heart'],[3,'n_snap'],[3.3,'steam'],[4.15,'thud'],[4.4,'drumfist'],[6.15,'thud'],[6.4,'drumfist'],[8.15,'thud'],[8.4,'drumfist'],[10.35,'eerie'],[10.5,'boom'],[11.3,'drumfist']]})
// ---------- 1 ----------
LV.push({num:'1',title:'ONE SMALL CAN',L:1,dur:40,pal:'dawn',news:['ca'],
 cam:[[0,30,-6,2.5],[4.6,-10,-4,2.55],[7,-60,-10,1.5],[13,-40,0,1.35],[17.4,30,-20,2.0],[25,10,0,2.35],[29,-60,-6,1.9],[33,-160,-30,1.12],[40,-240,-20,1.05]],
 crew:{ca:[[-3,['core',22],'drink',3,-1],[5.7,['core',-46,14],'scared',1,-1],[8.4,'panel',0,2],[17.9,['core',34,46],'reachout',1,1],[27.6,'panel',0,1],[31,['core',-20,10],'wave',1,-1],[36,['core',-40,16],'cheer',3,-1]]},
 horde:[{from:3.2,to:15,gap:.95,mix:[0,1,2,0,4],v:210,orb:.72,hold:4.5,side:[-160,160],far:1100},{from:15,to:33,gap:.62,mix:[0,1,2,4,5],orb:.55,hold:7,v:230,stop:0,side:[-150,150]}].map(w=>({...w,stop:undefined})),
 air:t=>mix(.97,.9,sat(t/17))-.55*E(17.6,31,t),lock:t=>({out:0,in:0,lamp:t>28?'r':'g'}),alarm:t=>E(17.6,18,t),
 pst:t=>({core:{crack:E(17.5,17.8,t),cx:58,cy:-58,rot:.05*sin(t*9)*exp(-max(0,t-17.5)*1.6)*(t>17.5?1:0)}}),
 warn:[[18.2,'THE AIR IS LEAKING!',0,300],[29.8,'S.O.S.!',0,300]],
 lines:[[2.9,'ca','Best view in the world.',2],[6,'ca','Who knocks... out HERE?',2],[10,'ca','Sorry! We are closed!',2],[14.6,'ca','So, so sorry!',1.7],[19.4,'ca','My air! That is ALL my air!',2.1],[24,'ca','One hand is not enough.',2],[31.6,'ca','HELLO? ANYBODY?',2],[36.4,'ca','Lights! I see LIGHTS!',2.2]],
 shake:[[5.4,6],[17.5,22]],
 mid(t){if(t>16.2&&t<17.5){const k=(t-16.2)/1.3;rock(mix(1100,90,k),mix(-700,-100,k),34,t*4,3)}bits(17.5,92,-92,9,['#a88a9a','#6a5270','#fff6ea'],{v:330});sparks(17.5,92,-92,16,'#fff2b8',{v:420});if(t>17.6)leak(80,-84,-.8,E(17.6,17.9,t)*(t>18.8&&t<27.6?.45:1));sosRings(29.6,-254,-82);sosRings(32,-254,-82);
  if(t>34){const x=arrive(t,34,42,-1500,-420);capsule(x,60,{crew:[['in',-14,3],['eg',14,3]],v:1,lamp:1})}},
 sfx:[[1,'drip'],[5.4,'n_heart'],[5.6,'thud'],[6.6,'screech'],[17.5,'crash'],[17.8,'steam'],[20,'steam'],[23,'steam'],[28,'n_switch'],[29.6,'horn'],[32,'horn'],[34.6,'engine']]})
// ---------- 2 ----------
const door=(t,L0)=>{const o={out:0,in:0};for(const [k,a,b] of L0){const v=E(a,a+.45,t)*(1-E(b-.45,b,t));o[k]=max(o[k],v)}return o} // [which door, opens, shut again]
LV.push({num:'2',title:'SOMETHING GREEN',L:2,dur:45,pal:'day',news:['in','eg'],join:{in:5.4,eg:5.7},
 cam:[[0,-130,0,1.5],[3.4,-230,0,1.9],[8,-120,0,2.0],[10.4,-40,-30,1.1],[15,-60,-90,1.5],[18.6,-100,-180,2.3],[23,-40,-60,1.25],[31,-90,-120,1.7],[36,-30,-40,1.0],[41,-20,-20,1.5],[45,-20,-40,1.35]],
 pst:t=>{const k=E(9.4,15,t);return{garden:{dx:760*(1-k),dy:-420*(1-k),cut:t<15.2?1:0,rot:.25*(1-k)*sin(t*2)+.05*sin(t*18)*exp(-max(0,t-15.1)*2)*(t>15.1?1:0),wobble:1}}},
 lock:t=>door(t,[['out',3.6,6.3],['in',7,9.2]]),air:t=>.35-.24*E(2,14.8,t)+.86*E(15.6,27,t),flow:t=>E(15.2,17,t),airp:(k,t)=>k==='garden'?1:t<15.6?.35-.24*E(2,14.8,t):mix(.1,1,E(15.6,21,t)),
 crew:{ca:[[-3,['core',-44,16],'scared',1,-1],[4,['core',-30,16],'wave',1,-1],[9.4,['core',-36,20],'cheer',3,-1],[14,'panel',0,0],[27.4,'panel',0,1],[37,['core',10,14],'drink',3,1]],
  in:[[3.6,['x',-350,30],0,3,1],[4.9,['lock',-22],'wave',3,1],[8,['core',36,14],'cheer',3,-1],[13,['core',40,30],'point',3,1],[16.6,'plant'],[27,['garden',30,16],'scared',1,1],[34.6,['garden',34,10],'pull',2,1],[38,'plant']],
  eg:[[3.6,['x',-350,30],0,3,1],[5.4,['lock',22],'cheer',3,1],[8.3,['core',0,50],'wave',3,1],[16.9,['garden',-34,40],'bub',3,-1],[27,['garden',-34,20],'scared',1,-1],[34.4,['garden',-36,14],'push',2,-1],[38,['garden',-10,58],'cheer',3,1]]},
 hide:(n,t)=>n!=='ca'&&t<(n==='in'?4.5:5),
 horde:[{from:-3,to:22,gap:1.5,mix:[0,1,2],side:[-70,60],orb:.8,hold:2},{from:16,to:33.6,gap:.42,mix:[0,1,2,4,0,3],on:['garden','garden','garden','core'],sp:3.4,orb:.24,hold:30,stop:35,v:270}],
 qr:[17.2,28],show:[[17.4,'SPHERE GARDEN','plants breathe out, we breathe in',[-245,-300,230,230]]],warn:[[28.2,'THEY WANT THE SALAD!',0,300]],
 lines:[[2.9,'ca','You came! Come in, come in!',1.7],[6.5,'in','One door at a time, please.',1.9],[9.8,'eg','We brought you a plant.',1.8],[12.4,'ca','A... plant?',1.4],[19.6,'in','Now breathe.',1.6],[23.4,'ca','It smells like Tuesday!',1.8],[30.8,'eg','Too much air in here now!',1.8],[33.2,'in','Good. Let it OUT.',1.6],[37.6,'ca','Your salad is very strong.',2],[41.6,'eg','Is it raining?',1.7]],
 shake:[[4,6],[15.1,14],[35,14]],
 mid(t){const x=t<10?arrive(t,-1,3.4,-1300,-368):-368-900*E(10,13.4,t);capsule(x,6,{crew:t<4.4?[['in',-14,3],['eg',14,3]]:[],v:t<3.4||t>10?1:0,lamp:1,d:t>10?-1:1});if(t>3.8&&t<6.2)leak(-292,0,PI,.35*(1-E(4.6,6.2,t)));if(t>9.4&&t<15.2){const p=pod('garden');for(const d of [-1,1])puff(p[0]+110,p[1]+d*40-20*((t*3)%1),30+40*((t*3)%1),d,.4)}
  sparks(15.1,-66,-100,14,'#7af8ff');if(t>35&&t<37.4){const p=pod('garden');for(let i=0;i<6;i++){const a=-2.4+i*.75;leak(p[0]+100*cos(a),p[1]+100*sin(a),a,E(35,35.2,t)*(1-E(36.6,37.4,t)))}}wave(35,...pod('garden'),'#8affc0',620);if(t>40)stones({from:41.6,to:45,gap:.9,on:['core']},t)},
 sfx:[[1,'engine'],[3.8,'n_door'],[4.2,'steam'],[7,'n_door'],[9.4,'engine'],[15.1,'thud'],[15.4,'poweron'],[18,'win'],[24,'n_swarm'],[28.3,'screech'],[35,'steam'],[35.1,'sonic'],[41.8,'thud'],[42.7,'thud']]})
// ---------- 3 ----------
LV.push({num:'3',title:'CATCH THE LIGHT',L:3,dur:45,pal:'dusk',news:['gb','fr'],join:{gb:15.4,fr:15.8},
 cam:[[0,-40,-30,1.2],[5,-20,-50,1.45],[9.4,40,-60,1.0],[15.4,90,-130,1.55],[18.6,134,-190,2.3],[21,-20,0,.98],[28,-30,-10,1.05],[32.6,-10,-20,1.6],[36,100,-170,2.0],[40,-20,-20,1.05],[45,60,-10,.95]],
 pst:t=>{const k=E(9,15,t);return{lens:{dx:900*(1-k),dy:-360*(1-k),cut:t<15.2?1:0,rot:.3*(1-k)*sin(t*2.4)},garden:{crack:E(4.4,4.6,t),cx:-20,cy:-60},core:{crack:.9*E(7.3,7.5,t),cx:52,cy:-60}}},
 power:(k,t)=>{const f=sin(t*23)>0?1:.5;return t<31?1:t<33?mix(1,.16,E(31,33,t))*f:t<37?(k==='lens'?1:.12):t<37.6?f:k==='lens'?.9:.55},
 shieldT:t=>E(19.6,20.5,t)*(t>33?.86+.14*sin(t*9):1),air:t=>.95-.32*E(4.5,19,t)+.2*E(22,30,t),alarm:t=>E(4.4,4.8,t)*(1-E(20,21,t)),
 crew:{gb:[[9,['lens',-20,10],'scared',1,1],[15.2,'scope'],[28,['lens',-22,16],'tea',3,1],[33.6,'scope']],fr:[[9,['lens',30,10],'brace',1,1],[15.4,'dial'],[23,['lens',30,20],'cheer',3,-1],[31.4,'dial',0,1]],
  ca:[[-3,['core',20,10],'scared',1,1],[4.8,['core',30,50],'reachout',1,1],[10.4,['core',0,16],'phone',1,1],[20.6,['core',-10,20],'cheer',3,1],[27,'panel'],[34,['core',10,14],'phone',1,1]],in:[[-3,'plant'],[4.6,['garden',-30,52],'reachout',1,-1],[21,'plant']],eg:[[-3,['garden',-20,30],'scared',1,-1],[21,['garden',-20,40],'cheer',3,1],[26,['garden',-30,50],'bub']]},
 horde:[{from:-8,to:43,gap:.62,mix:[0,1,2,5,4],on:['core','garden'],sp:2.6,orb:.45,hold:6}],
 show:[[21.6,'LIGHT SHIELD','a bubble made of colours',[-370,-330,660,660]]],warn:[[5.2,'STAR STONES!',0,300],[31.4,'THE LIGHTS ARE GOING OUT!',0,300]],
 lines:[[2.9,'eg','That is not rain.',1.5],[7.6,'ca','Sorry, stop! Sorry, STOP!',1.8],[11.6,'gb','Hold on, please! Prism coming!',2],[16.6,'fr','One crystal. A little light.',1.9],[23.8,'eg','Pretty!',1.4],[26,'gb','And strong. Tea?',1.6],[33.4,'fr','Shield or lights. Not both.',2.2],[38.6,'ca','We need more power.',1.8],[41.8,'in','Then who is THAT for?',1.8]],
 shake:[[4.4,14],[5.8,9],[7.3,14],[8.7,9],[10.1,9],[15.1,8]],
 mid(t){stones({from:4.4,to:29.6,gap:1.4,on:['garden','core','garden']},t);sparks(15.1,70,-104,12,'#7af8ff');if(t>4.6&&t<21)leak(...edge('garden',-1.7,0),-1.7,.5);if(t>7.4&&t<21)leak(84,-84,-.8,.5)},
 far(t){if(t>39){const k=E(39,45,t);push(mix(1500,980,k),-250);const on=sin(t*7)>0;dot(0,0,8,on?'#ff3a4a':'#5a2a3a',K,3);if(on)lite(0,0,90,'#ff3a4a',.9);pop()}},
 sfx:[[2,'whoosh'],[4.4,'crash'],[5.8,'thud'],[7.3,'n_glass'],[8.7,'thud'],[10.1,'thud'],[15.1,'thud'],[19.6,'charge'],[20.5,'sonic'],[31.2,'poweroff'],[37,'n_switch'],[40.4,'drip'],[41.6,'drip'],[42.8,'drip'],[43.6,'n_heart']]})
