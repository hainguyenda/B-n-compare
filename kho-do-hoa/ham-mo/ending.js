// ===================== After the last level: twenty-five cups of tea =====================
const YE=4470,ENDX=[-640,-566,-492,-418,-344,-270,-196,-122,122,196,270,344]
const seat=i=>i<12?[ENDX[i],YE]:i<24?[ENDX[i-12]+(i<20?34:-34),YE-76]:[0,YE]
const EORD=['vn','us','gb','pl','de','ph','in','eg','it','ca','jp','mx','id','kr','br','se','th','tr','co','ng','fr','sa','ar','au']
LV.push({num:'MAX',title:'THE DEEP MINE FORTRESS',L:16,dur:27,nocard:1,noopen:0,hudT:.6,has:7,hollow:1,shaft:3500,dark:t=>.26,nozk:1,only:ALL.slice(),count:25,wrap:0,at:'deep',
 cam:[[0,-60,4330,1.16],[3,-40,4320,1.1],[7.4,40,4250,.95],[11,330,4230,.88],[22.6,330,4230,.88],[27,200,4180,.8]],
 crew:Object.fromEntries(EORD.map((n,i)=>{const [x,y]=seat(i),d=x<0?1:-1,A=['tea','wave','cheer','tea','clap','tea'][i%6];return[n,[[-3,['x',x,y],A==='cheer'||A==='wave'?0:A,0,d],[1.2+.07*i,['x',x,y],'cheer',3,d],[3.4+.05*i,['x',x,y],A,A==='tea'?0:3,d],[10.7,['x',x,y],0,1,d],[11.9+.03*i,['x',x,y],'cheer',2,d],[13.8,['x',x,y],A,3,d]]]})),
 tub:t=>[0,YE-76,0,.03*sin(t*1.6)],tubin:[['za',-9,99,-8,{m:t=>t<4.2?0:t<6?1:3,d:t=>t<6?1:-1,act:t=>t>6.4&&t<8?'wave':t>13?'cheer':'tea'}]],
 lines:[[1.2,'gb','Twenty-five cups of tea.',1.7],[4.5,'us','Was that the DOOR?',1.3],[6.3,'za','OCCUPIED!',1.5],[9.6,'vn','So... shall we oil her?',1.6],[11.5,'us','NO!',1.3],[11.5,'de','NO!',1.3],[11.6,'mx','NO!',1.3],[14.6,'za','Good girl, Squeaky.',1.8],[18.6,'br','Who wants to dig deeper?',1.8],[20.8,'pl','Sit down, Brazil.',1.7]],
 warn:[[3.6,'KNOCK! KNOCK!',0,930]],qr:[11,23.4,1],
 sfx:[[.4,'win'],[3.7,'n_bonk'],[4,'n_bonk'],[11.2,'n_new'],[11.6,'n_good'],[14.4,'screech'],[24,'harp']],sq:t=>.3*pulse(14.3,14.4,14.9,15.2),
 back(t){ // the old shell makes a very good roof
  {const G=[-1500,YE+86];for(let i=0;i<=30;i++)G.push(-1500+100*i,YE+86+10*sin(i*1.9));G.push(1500,YE+900,-1500,YE+900);blob(G,vert(YE+80,500,'#3c3d86','#15163c'),K,7,.3);for(let i=0;i<9;i++){const x=-980+235*i;gems(x,YE+92,34+30*rand(i+2),3,[['#3f6ad0','#7ab0ff','#22408a'],['#57e6f2','#b0f6ff','#2a8a9c'],['#8a5ad8','#c8a0ff','#4f2f90']][i%3],-PI/2,.9,i,3)}}
  {const A=[];for(let i=0;i<=24;i++){const a=PI+.06+i*(PI-.12)/24;A.push(776*cos(a)-40,YE+40+540*sin(a))}curve(A,K,74);curve(A,'#223a52',60);curve(A,'#35586e',30)}
  for(let i=0;i<15;i++){const a=PI+.16+i*(PI-.32)/14,x=780*cos(a)-40,y=YE+10+520*sin(a);push(x,y,a-PI/2+PI);cel([-62,-26,-20,-44,44,-38,66,-4,40,30,-30,34,-66,10],i%2?BB.S:BB.S2,{r:9,sh:18,hi:9,rim:'#6fe8ff',rw:4});pop();push(x*1.05,YE+10+(y-YE-10)*1.07,a+PI/2);const R=i%2?BB.O:BB.U;gem([-22,10,-26,-38,-4,-84,18,-42,24,10],R,{k:.42,sd:i+2,r:3});pop();if(i%3===1)lite(x*1.05,y-40,150,i%2?'#ffb04a':'#7ad8ff',.4)}
  const P=[];for(let i=0;i<=8;i++){const a=PI+.3+i*(PI-.6)/8;P.push(700*cos(a)-40,YE-10+420*sin(a)+(i%2?34:0))}garland(P,29,()=>1,2);
  // somebody very big, very soft, asleep behind them
  const br=sin(t*1.1),C=[[1900,4560],[1620,4440],[1220,4330],[820,4290],[560,4330],[430,4372+4*br]];bigBelow(0,0,{C,ha:-.1+.02*br,n:13,baby:1,brk:()=>1,lid:t>3.7&&t<6.6?mix(1.02,.1,pulse(3.8,4.1,6,6.5)):t>14.3&&t<16?mix(1.02,.3,pulse(14.4,14.6,15.4,15.9)):1.02,jaw:.05,look:[-.6,.3]});
  for(let i=0;i<3;i++){const q=(t*.3+i/3)%1;push(170+70*q+14*sin(q*7),4250-170*q,0,1.1+.9*q);alpha(1-q);label('z',0,0,40,'#fff',K,7,'center',F1);pop()}
  // the long table
  box(-700,YE,1110,20,vert(YE,20,WL,WD,WDN),K,5,5);for(const u of [-660,-340,-20,300])box(u,YE+20,26,60,WDN,K,4);box(-700,YE-76,1110,14,vert(YE-76,14,WL,WD,WDN),K,4,4)
  nugget(470,YE+76,{s:1.1,d:-1,dr:.2})},
 over(t){const k=E(7.6,8,t)*(1-E(23.6,24.1,t));if(k>0){push(t>10.9?700-0*t:960,0,0,1);push(mix(0,0,0),-170*(1-k));plaque(-440,150,880,128,['#2f7a7c','#174648']);label('THANK YOU FOR WATCHING!',0,194,58,'#ffe3a0',K,10,'center',F1);label('More countries. More floors. See you down there.',0,247,29,'#fff',K,6,'center',F1);pop();pop()}},
 last(t){const k=E(26,26.9,t);if(k>0){push();alpha(k);box(0,0,1920,1080,'#0a0612');pop()}}})
