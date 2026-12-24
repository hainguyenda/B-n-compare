// ---------- MAX ----------
const KX=t=>keyed([[0,1500],[8.6,1440],[10,1330],[12.6,1420],[15.6,1290],[21.6,1290],[22.6,1560],[24.4,1420],[27.4,1420],[33,1400],[41,1010],[80,1010]],t,1)
const FIST=[110,-905],UPM=t=>300*(E(14.7,16.1,t)-E(17,20.9,t)**.8)+(t>17&&t<21.4?7*sin(t*31):0)
const jacksArt=()=>{if(UP>1)for(const x of [-520,-330,-130,130,330,540]){const h=UP*.92;box(x-11,40,22,h,hor(x-11,22,'#ffe08a','#e8a02e','#8a5a12'),K,3);for(let i=0;i<8;i++)box(x-15,40+h*(i+.5)/8,30,9,'#c9281e',K,2.4,2)}}
function crownArt(x,y,r,s){push(x,y,r,s);box(-90,-14,180,30,gold,K,5,6);for(let i=0;i<7;i++){const X=-84+i*28,h=54+36*sin((i+.5)/7*PI);poly([X-14,-12,X-4,-12-h*.7,X+2,-12-h,X+9,-12-h*.6,X+14,-12],vert(-96,90,'#8a5ac0','#2a1440'),K,4)}for(let i=0;i<4;i++)dot(-60+i*40,1,8,['#ff4a4a','#4affd0','#ff4a4a','#4affd0'][i],K,2.6);pop()}
function crownPot(x,y,t){push(x,y);for(let i=0;i<4;i++)flame(-60+i*40,-2,26,40+10*sin(t*8+i),i);pop();crownArt(x,y-128,PI,1.42);push(x,y-150);c.beginPath();c.ellipse(0,0,126,15,0,0,TAU);paint('#ffd98a',K,4);for(let i=0;i<16;i++){const u=-100+i*13;curve([u,-2,u+8,-9-4*sin(t*2+i),u+17,-1],i%2?'#fff0c0':'#ffbf5a',4)}for(const [u,co] of [[-62,'#e23a48'],[-10,'#5cb84a'],[44,'#e23a48'],[82,'#5cb84a']])dot(u,-6,8,co,K,2);pop();steam(x,y-160,130,6,.55,260)}
// marks that stay after the fight
const SCARS=[[12.9,-452,-3*RH+34,46],[13.6,96,-4*RH-52,54],[14.4,452,-3*RH-40,50],[13.9,-80,-2*RH-70,34],[17,600,-RH+30,52]]
function scars(t){for(const [s,x,y,r] of SCARS){if(t<s)continue;const k=E(s,s+.15,t);push(x,y,x,k);blob([-r,4,-r*.6,-r*.7,-r*.1,-r*.5,r*.4,-r*.9,r,-r*.1,r*.5,r*.6,-r*.1,r*.45,-r*.6,r*.75],'#1c1018cc',null,0,.25);blob([-r*.5,0,-r*.2,-r*.4,r*.3,-r*.3,r*.5,r*.1,0,r*.4],'#0a0610',null,0,.3);for(let i=0;i<5;i++){const a=i*TAU/5+x;curve([cos(a)*r*.4,sin(a)*r*.4,cos(a+.2)*r*.9,sin(a+.2)*r*.8,cos(a)*r*1.5,sin(a)*r*1.3],'#120a14',4)}pop();if(t<30&&t>s)steam(x,y-20,30,3,.35,120)}
 if(t>17.6)for(let i=0;i<4;i++){push(588+i*18,4,-.05);poly([-7,0,7,0,5,24,-5,24],'#2a3148',K,2.4);pop()}}
const MB=[[12.9,-452,-3*RH+10,{r:34}],[13.6,96,-5*RH+60,{r:30}],[14.4,452,-4*RH+30,{r:36}],[15.3,900,170,{end:'lava',r:36}],[13.2,-900,170,{end:'lava',r:40}]]
const par15=t=>t<9.9?{}:t<11.1?{x:26*E(9.9,11,t)+5*sin(t*40),tilt:.1*E(9.9,11,t)}:t<13.4?(u=>({x:26+2700*u*u+300*u,y:hutY()-170-700*sin(min(1,u*1.2)*PI*.5),tilt:.1+2.2*u}))((t-11.1)/2.3):t<56.4?{gone:1}:t<59.6?(e=>({x:FIST[0]-24+(760*sin(t*1.7))*(1-e),y:mix(-2300,FIST[1]-190,e),tilt:.14*sin(t*2.2)*(1-e)-.06*e}))(E(56.4,59.6,t)):{x:FIST[0]-24,y:FIST[1]-190,tilt:-.06+.05*exp(-3*(t-59.6))*sin((t-59.6)*14)}
const fistP=t=>{const a=[620,-1230];if(t<43.2)return a;const u=1-(1-sat((t-43.2)/7.8))**1.7;return[mix(a[0],FIST[0],u)+(t<51?3*sin(t*37)*(1-u):0),mix(a[1],FIST[1],u)]}
LV.push({num:'MAX',title:'THE LAVA KING',L:15,dur:67,pal:t=>t>55.3?'clear':t>43.25?'storm':'king',news:[],
 boss:{name:'THE LAVA KING',hp:[[2.6,1],[8.8,.96],[22.2,.95],[22.8,.86],[25,.86],[27,.72],[27.8,.72],[28.8,.95],[43.6,.95],[50.6,.03],[51,0],[53.6,0]]},
 cam:[[0,900,-420,.66],[2.8,940,-480,.74],[5.4,560,-470,.58],[9.4,540,-560,.58],[11.4,520,-760,.6],[13.2,160,-520,.72],[15.6,360,-400,.6],[17,560,-330,.68],[18.8,640,-330,.74],[21.4,540,-330,.66],[23,420,-330,.62],[26,620,-330,.68],[28.4,760,-330,.64],[30,-60,-120,1.5],[34.4,-60,-140,1.55],[35.8,0,-470,.66],[39,340,-560,.58],[41,620,-560,.7],[42.8,820,-560,.95],[43.6,500,-560,.6],[48.6,340,-640,.72],[51,70,-770,1.25],[54,60,-770,1.45],[55.4,300,-520,.58],[59.6,280,-620,.555],[61.4,250,-610,.57],[63.2,-40,-160,1.02],[67,40,-240,.86]],
 up:UPM,water:t=>1-.94*E(24.2,28.6,t)+.94*E(44.5,53,t),lava:()=>170,cool:t=>.98*E(46,54,t),erupt:t=>1.4*(1-E(44,51,t)),fan:t=>t>34.8&&t<52?1.6:.4,storm:t=>t>43&&t<54?1:0,wind:.5,parasol:par15,
 roll:t=>t>17&&t<21.8?.055*E(17,17.6,t)*(1-E(21,21.8,t))+.006*sin(t*24):0,
 twist:t=>{const p=E(17,17.8,t)*(1-E(21.1,21.9,t)),s=.01*sin(t*27)*p;return{A:{rot:.045*p+s},B:{rot:.055*p-s},C:{rot:.035*p+s}}},
 crew:{id:[[-3,'hut',-60,0,2],[11,'hut',-60,0,1],[28.6,-104,0,0,1,0,1],[31.6,-104,0,'scope',2],[34.6,-104,0,'cheer',3],[39.4,'hut',-36,0,1,0,1],[43.4,'hut',-36,'cheer',3],[46,'hut',-36,0,1],[53.4,'hut',-14,'wave',2],[54.4,'hut',-36,'cheer',3],[58,-150,0,'cheer',3,0,1]],jp:[[-3,'hearth',230,0,1],[28.6,70,0,'pot',1,0,1],[35,70,0,'shovel',2],[52,70,0,0,1],[55,96,0,'cheer',3]],th:[[-3,'hut',36,0,2],[12,'hut',36,0,1],[35,'hut',36,'cheer',2],[46,'hut',50,0,1],[54.4,'hut',50,'cheer',3]],vn:[[-3,'hut',0,0,2],[12,'hut',0,0,1],[35,'hut',0,'cheer',2],[46,'hut',20,0,1],[54.4,'hut',10,'cheer',3]],
  eg:[[-3,'core',236,'crank',2],[21,'core',236,'pull',2],[35,'core',236,'crank',2],[54.6,'core',236,'cheer']],ng:[[-3,'core',70,'wrench',2],[35,'core',70,'shovel',2],[54.6,'core',90,'cheer']],de:[[-3,'fan',60,'wrench',2],[35,'fan',60,'crank',2],[54.6,'fan',60,'cheer']],gb:[[-3,'lab',230,0,1],[35,'lab',230,'crank',2],[54.6,'lab',230,'cheer']],in:[[-3,'canteen',160,'tray',2],[35,'canteen',160,'pot',2],[54.6,'canteen',160,'cheer']],co:[[-3,'canteen',110,'pot',2],[54.6,'canteen',90,'cheer']],br:[[-3,'canteen',60,0,1],[35,'canteen',50,'shovel',2],[54.6,'canteen',40,'cheer']],za:[[-3,300,0,'crank',2],[21.6,300,0,0,1],[35,-480,0,'crank',2,0,1],[54.6,-420,0,'cheer']],sa:[[-3,160,0,'crank',2],[21.6,170,0,0,1],[35,420,0,'crank',2],[54.6,300,0,'cheer']],mx:[[-3,'gate',80,'crate',2],[35,-250,0,'pull',2],[54.6,-260,0,'cheer']],ph:[[-3,'gate',150,'crate',2],[35,-330,0,'pull',2],[54.6,-340,0,'cheer']],it:[[-3,'forge',176,'hammer',2],[35,'forge',150,'shovel',2],[54.6,'forge',150,'cheer']],fr:[[-3,'clinic',150,'tray',2],[54.6,'clinic',150,'cheer']],au:[[-3,'clinic',60,'bucket',2],[54.6,'clinic',60,'cheer']],pl:[[54.6,540,0,'cheer',3]],ar:[[54.6,480,0,'cheer',3]]},
 hide:(n,t)=>(n==='pl'||n==='ar')&&t<54.6,
 guns:[{k:'ca',n:'kr',x:-572,y:-RH-7,d:-1,ledge:1,both:1},{k:'gb',n:'tr',x:-104,y:'0',d:-1},{k:'ca',n:'se',x:600,y:-RH-7,d:1,ledge:1},{k:'ca',n:'ca',x:112,y:'0',d:1},{k:'us',n:'us',x:-560,y:-2*RH-7,d:-1,ledge:1},{k:'tesla',x:70,y:-5*RH-4,d:1,both:1,s:.85}],
 horde:[{d:-1,path:[[-2600,0],[-1290,0]],from:-9,to:46,gap:.4,mix:[0,1,2,3],skin:['ash','rock'],hold:1,rate:[[3,2],[28,2],[30,.4],[40,1]],by:['us','gb'],reach:2600,spread:180},{d:-1,path:[[-606,300],[-606,-70]],from:-3,to:44,gap:.6,mix:[0,1,2],skin:'lava',vc:1.2,rate:[[3,1.8],[28,1.6],[29,.7]],by:['ca','gb'],spread:20},{d:1,path:[[684,300],[676,-40]],from:-3,to:14,gap:.7,mix:[0,1,2],skin:'lava',vc:1.2,rate:[[3,1.4]],by:['ca'],spread:20}],
 sweeps:[[22.2,-700,800,'zap',2600,-40,400],[45,-2700,-1200,'stone',1500],[44.6,-700,800,'stone',2400]],
 bossShots:[[4,9.4,.2,['us','gb','tesla']],[19,21,.3,['us','gb']],[23.4,27,.2,['us','gb','tesla']]],aim:t=>[KX(t)-60,-330,240],
 warn:[[2.8,'IT IS THE LAVA KING!',0,300],[10,'NOT THE PARASOL!',0,300],[16.9,'HE HAS THE DECK!',0,300],[22.3,'HANDS OFF!',1,300],[28.4,'NO MORE WATER!',0,300],[34.8,'MAKE IT RAIN!',1,300],[43.5,'RAIN!',1,300]],
 lines:[[4.6,'us','Everything! Fire EVERYTHING!',1.8],[7.4,'ca','He is not even wet!',1.7],[12,'th','He took my parasol!',1.6],[14.6,'sa','UP! Take us UP!',1.6],[21.2,'eg','Hands off the metal!',1.4],[24.6,'kr','Look! Cold turns him to STONE!',2.1],[29,'se','The tank is empty!',1.4],[31.5,'id','Steam goes up...',1.4],[33,'id','RAIN COMES DOWN!',1.7],[36.4,'de','Fans to the sky!',1.7],[38.4,'eg','Core at two hundred percent!',1.9],[51.6,'vn','Is it... over?',1.5],[53.4,'id','Boop.',1.1],[60.4,'th','He even holds it for us!',1.9],[62.6,'id','So... NOODLES?',2.2]],
 shake:[[.4,14],[2.6,22],[9.9,10],[11.1,24],[12.9,16],[13.6,18],[14.4,18],[16.9,26],[17.8,14],[18.6,16],[19.4,18],[20.2,18],[20.9,16],[22.2,24],[24.2,10],[28.6,16],[36,7],[38,9],[40.4,16],[43.2,24],[45,8],[47,8],[49,8],[51,16],[56,16],[59.6,8]],flashes:[43.2,45.6,48.2],
 air:t=>({ember:t<44?1:0,rain:E(43.2,44,t)*(1-E(53,55.3,t))}),dark:t=>.55*E(28.8,29.8,t)*(1-E(34.6,35.4,t)),lamps:t=>[...lampRow(.9),[-20,-60,300,1,'#ffb03a'],[KX(t),-380,520,.9,'']],
 back(t){jacksArt()},
 mid(t){scars(t)
  // the pot from last night, and the drip that saves everybody
  if(t<55.95){push(-6,0);poly([-44,2,-20,-14,14,-16,40,2],'#3a2a3a',K,3);for(let i=0;i<4;i++)flame(-20+i*13,-6,16,(t>34.6&&t<52?56:30)+8*sin(t*8+i),i);line(-40,-4,-26,-46,K,6);line(40,-4,26,-46,K,6);blob([-38,-70,-32,-36,0,-30,32,-36,38,-70],vert(-70,40,'#5d6a86','#2f3a56'),K,4,.4);box(-44,-76,88,9,'#cfd8ea',K,3,3);pop();steam(-6,-80,60,t>34.6&&t<52?9:4,.6,t>34.6&&t<52?420:170)}
  for(const s of [30.4,31.2,32.2]){const q=t-s;if(q>0&&q<.42){const y=-RH+20+(RH-62)*(q/.42)**2;blob([-108,y,-104,y-14,-100,y,-104,y+6],'#9fe0ff',K,2,.5)}if(q>.42&&q<.7)for(let j=0;j<5;j++)dot(-104+(j-2)*9*(q-.42)*8,-48-30*(q-.42)*5+600*(q-.42)**2,3,'#bfeaff',K,1.2)}
  if(t>34.8&&t<52){const k=E(34.8,36,t)*(1-E(50,52,t));for(const [x,y,w] of [[TW.B.x+62,-5*RH-120,120],[0,hutY()-20,150],[TW.C.x,-3*RH-30,90],[168,-RH-110,60]])steam(x,y,w,9,.75*k,760);lite(0,-4.5*RH,420,'#ffd24a',.7*k)}
  if(t>=22.2&&t<23.6)for(let i=0;i<12;i++){const x=-560+i*105;lightning(x,30,x+(rand(F%60+i)-.5)*70,LAV-10,'#b98aff',1.2,i+floor(F/3),3);lite(x,60,110,'#b98aff',.6)}
  if(t>55.95)crownPot(-20,0,t);if(t>55.95&&t<56.6){shock(-20,-20,t-55.95,360,'#ffe0a0');for(let i=0;i<8;i++)puff(-20+(i-3.5)*60,-10,50,i,.6*(1-(t-55.95)/.65))}},
 front(t){for(const b of MB)bomb(b);if(t>54.3&&t<55.95){const u=(t-54.3)/1.65;crownArt(mix(1010,-20,u),mix(-790,-128,u*u)-430*4*u*(1-u)*.8,PI*u*3,mix(2.7,1.42,u))}},
 under(t){
  const x=KX(t),rise=E(0,2.4,t),y=mix(LAV+260,LAV-40,rise)+(t<43?6*sin(t*1.6):0),s=2.7,st=t<43.8?0:t<52.4?(t-43.8)/8.6:1;let hL=[x-760,y+130+20*sin(t*1.3)],hR=[x+760,y+90-20*sin(t*1.1)],o={mouth:.3+.2*sin(t*2),lean:.02*sin(t*1.1),core:.35+.15*sin(t*5),tilt:0}
  const go=(p,q,k)=>[mix(p[0],q[0],k),mix(p[1],q[1],k)]
  if(t<4){hR=go(hR,[x+620,-900],E(1.6,2.5,t)*(1-E(3.4,4,t)));hL=go(hL,[x-620,-820],E(1.6,2.5,t)*(1-E(3.4,4,t)));o.mouth=t>1.8?1:.3}
  if(t>9&&t<12.6){hL=go(hL,[600,hutY()-190],E(9,9.8,t));if(t>9.9)hL=[600+26*E(9.9,11,t),hutY()-190];if(t>11.1){const u=(t-11.1)/1.5;hL=[626+500*u,hutY()-190-260*sin(u*PI)]}o.mouth=.8;o.fist=.8}
  if(t>=12.6&&t<16){hL=swing([x-459,y-189],[1126,hutY()-190],hL,E(12.6,13.4,t));o.mouth=1;o.tilt=-.12*E(12.4,13,t)*(1-E(15,15.8,t))}
  if(t>16.2&&t<22.3){const g=E(16.2,16.9,t);hL=go(hL,[610,-4],g);hR=go(hR,[690,30],g);o.lean=-.07*g;o.mouth=.4+.6*abs(sin(t*3.2));o.fist=.8;o.tilt=.06*sin(t*13)*g}
  if(t>=22.2&&t<24){const g=E(22.3,22.6,t),b=E(23.2,24,t),SL=[x-459,y-189],SR=[x+459,y-189],l=hL,r=hR;hL=swing(SL,swing(SL,[610,-4],[x-560,-620],g),l,b);hR=swing(SR,swing(SR,[690,30],[x+560,-560],g,-PI/2),r,b);o.mouth=1}
  const hold=E(24,24.6,t)*(1-E(27.6,28.4,t));if(hold>0){hL=go(hL,[760,-420+8*sin(t*22)],hold);o.mouth=.5+.4*sin(t*9)}
  if(t>27.6&&t<29.4){hL=go(hL,[x-700,LAV+230],E(27.8,28.6,t)*(1-E(28.9,29.4,t)));o.mouth=t>28.6?1:.5}
  if(t>36){const g=E(36.4,40.6,t);hR=go(hR,[x+480,-1150],g);hL=go(hL,[620,-1230],g);o.fist=.9;o.mouth=.6}
  if(t>41.6&&t<43.2){o.tilt=.05*sin(t*9)*(t<42.4?1:0);o.mouth=.12}
  if(t>=43.2){hL=fistP(t);o.fist=.92;o.mouth=mix(1,.55,sat((t-44)/6));o.lean=-.05*E(43.2,46,t);hR=go([x+480,-1150],[x+560,-700],E(43.2,49,t));o.core=1-sat((t-43.8)/4)}
  o.crown=t<54.3?1:0;if(t>51&&t<54.3)o.cr=.05*sin(t*7)*E(53.4,54.3,t)
  lavaKing(x,y,{s,hL,hR,stone:st,...o,lav:LAV})
  // one hand turned to stone, held still by the harpoon
  if(t>25&&t<28.7){const k=E(25,26.4,t)*(1-E(28.2,28.7,t)),r=128*k;rock(hL[0]+16,hL[1]-4,r,0,STONE,33,0);for(let i=0;i<4;i++)rock(hL[0]-60,hL[1]+(i-1.5)*58,40*k,i,STONE,i+40,0);if(t<27.4)for(let i=0;i<5;i++)puff(hL[0]+40*sin(i*3+t),hL[1]-40-30*i,70,i,.5)}
  if(t>24&&t<27.2)for(const [sx,sy,h] of [[640,-RH-46,60],[150,hutY()-50,40]])iceJet(sx,sy,hL[0],hL[1],h,E(24,24.4,t)*(t>26.9?0:1))
  if(t>22.6&&t<30){const X=keyed([[22.6,-2400],[24.2,240],[27.6,300],[29.6,-1500]],t,1),fly=t>27.7?-160*sin(sat((t-27.7)/1.5)*PI):0;if(t>24&&t<27.7)ropeTo(X+150,LAV-130,mix(X+150,hL[0]+90,E(24,24.3,t)),mix(LAV-130,hL[1]+70,E(24,24.3,t)),3,7);ironclad(X,LAV-10+fly,['pl','ar'])}else if(t>=30&&t<54.6)ironclad(-860,LAV-10,['pl','ar']);else if(t>=54.6)ironclad(-860,LAV-10,[])
  if(t>=41.6&&t<42.1){const q=(t-41.6)/.5,Y=mix(-1300,-430,q*q);blob([x-8-30,Y,x-30,Y-26,x+8-30,Y,x-30,Y+11],'#9fe0ff',K,2.6,.5)}if(t>=42.1&&t<44.5){const p=[x-30,-424];rock(p[0],p[1],15*E(42.1,42.3,t),0,STONE,4,0);for(let i=0;i<4;i++)puff(p[0]+8*sin(i),p[1]-20-26*i-30*((t*.8)%1),26,i,.6*(1-E(43.4,44.4,t)))}
  if(t>43.8&&t<54)for(let i=0;i<16;i++)puff(x-560+i*74,LAV-30-((t*150+i*57)%620),90,i,.34*(1-E(51,54,t)),0)
  if(t>51&&t<51.7){shock(...FIST,t-51,240,'#ffffff');for(let i=0;i<8;i++)puff(FIST[0]+(i-3.5)*34,FIST[1]+70,40,i,.6*(1-(t-51)/.7))}
  MB.forEach(bombSplash);for(const [q,u] of [[.4,1150],[.8,1700],[1.6,1250],[2.2,1900],[22.4,1000],[28.7,x-700],[33.6,1200],[37,900],[39.6,820]])lavaSplash(q,u,2);lavaSplash(24.2,300,1);lavaSplash(29.3,-1400,1.6)},
 over(t){const k=E(35.6,41.4,t)*(1-E(53.4,56,t));if(k>0)for(let i=0;i<26;i++){const x=((i*173+t*22)%2300)-190,y=-10+110*rand(i*3)+(1-k)*-160;puff(x,y,420+160*rand(i*7),i,.62*k,1)}
  const w=E(54.7,55.3,t)*(1-E(55.3,56.6,t));if(w>0){push();alpha(w*.92);box(0,0,1920,1080,'#fff8e0');pop()}},
 sfx:[[.4,'crash'],[1.8,'roar'],[4.4,'fire'],[9.9,'grind'],[11.1,'crash'],[11.6,'whoosh'],[12.4,'roar'],[12.9,'boom'],[13.6,'boom'],[14.4,'boom'],[15,'winch'],[16.9,'mega'],[18,'grind'],[19.2,'grind'],[20.4,'grind'],[22.2,'zap'],[22.7,'zap'],[23,'roar2'],[24.1,'steam'],[25.4,'steam'],[27.7,'crash'],[28.7,'roar'],[30.7,'drip'],[31.6,'drip'],[32.6,'drip'],[34.8,'horn'],[35.4,'engine'],[36,'wind'],[37,'steam'],[39,'charge'],[41.9,'drip'],[43.2,'thunder'],[44,'rain'],[45.6,'thunder'],[48.2,'thunder'],[51,'thud'],[53.7,'drip'],[54.3,'whoosh'],[55.95,'thud'],[56.4,'win'],[59.6,'thud'],[62.8,'bell']]})
// ---------- Outro ----------
const O1=8.2,O2=12.4,O3=15.2,O4=18.2
function runs(parts,x,y,s,a,rise=0){if(a<=0)return;push(x,y+rise*(1-a));alpha(a);c.font=s+'px '+F1;c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';const w=parts.map(([t])=>c.measureText(t).width);let k=-w.reduce((p,q)=>p+q,0)/2;for(const [i,[t,col]] of parts.entries()){c.lineWidth=s*.22;c.strokeStyle='#2a1420';c.strokeText(t,k,3);c.fillStyle=col;c.fillText(t,k,0);k+=w[i]}pop()}
function subButton(x,y,k,t){push(x,y,0,k*(1+.018*sin(t*4)));const w=480,h=110;lite(0,0,330,'#ffb347',.45,150);box(-w/2,-h/2+9,w,h,'#5a0c26',K,6,h/2);box(-w/2,-h/2,w,h,vert(-h/2,h,'#ff4a55','#d5172c'),K,6,h/2);box(-w/2+30,-h/2+11,w-60,15,'#ffffff40',null,0,8);c.font='66px '+F1;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=12;c.strokeStyle='#7a0f22';c.strokeText('SUBSCRIBE',0,5);c.fillStyle='#fff';c.fillText('SUBSCRIBE',0,2);pop()}
const OUTPOS=ALL.map((n,i)=>i<13?[-958+i*188,-2]:[-864+(i-13)*188,192])
LV.push({num:'25',tag:'ALL',title:'COOL MORNING',L:15,dur:24,pal:'clear',nohud:1,nocard:1,wrap:0,ownLight:1,zoom:1,noflags:0,
 cam:[[0,170,-560,.62],[4.6,170,-440,.7],[24,170,-450,.685]],guns:[],hut:()=>({}),lava:()=>330,cool:()=>.98,erupt:()=>0,fan:()=>.2,parasol:t=>({x:FIST[0]-24,y:FIST[1]-190,tilt:-.06+.008*sin(t*1.3)}),
 crew:Object.fromEntries(ALL.map((n,i)=>{const [x,y]=OUTPOS[i];return[n,[[-3,x,y,'wave',3],[2.4+(i*.37)%2,x,y,i<13?'cheer':'wave',3],[8.6+(i*.23)%1.5,x,y,'wave',3]]]})),
 look:(n,t)=>({r:60,mood:3}),
 mid(t){scars(99);lavaKing(1010,130,{s:2.7,hL:FIST,hR:[1570,-700],stone:1,mouth:.55,lean:-.05,fist:.92,crown:0,core:0,lav:330})
  // a basalt promenade, so everybody fits in one picture
  const slab=(x,y,w)=>{box(x,y,w,28,vert(y,28,'#b8aec4','#5d5270'),K,4.4,5);for(let i=1;i<w/62;i++)line(x+i*62,y+2,x+i*62+(i%2?5:-5),y+26,'#2a203a88',2.6)};slab(-1010,8,430);slab(660,8,680);slab(-1010,206,2360)
  for(let i=0;i<8;i++){const e=(t*.13+i/8)%1;puff(-900+i*320+30*sin(t+i),300-520*e,90+90*e,i,.4*(1-e))}},
 over(t){
  const a=sat((t-.6)/.35)*(1-E(O1-.5,O1-.1,t));if(a>0){push(960,122,-.012+.008*sin(t*1.4),1+.7*(1-sat((t-.6)/.35))**2);alpha(a);label('THE VOLCANO IS ASLEEP!',0,0,126,'#ffd24a',K,26,'center',F1);pop()}
  const b=E(2.4,2.9,t)*(1-E(O1-.5,O1-.1,t));if(b>0){push(960,226);alpha(b);label('25 COUNTRIES. ONE FORTRESS. ONE VERY LARGE STATUE.',0,0,44,'#fff',K,11,'center',F1);pop()}
  const nm=E(1.2,1.8,t)*(1-E(O1-.4,O1,t));if(nm>0){push();alpha(nm);for(const [i,n] of ALL.entries()){const [x,y]=OUTPOS[i];label(NAME[n].toUpperCase().replace('UNITED STATES','USA').replace('UNITED KINGDOM','UK'),960+(x-cam.x)*cam.z,540+(y+(i<13?26:28)-cam.y)*cam.z,NAME[n].length>11?16.5:20,'#fff',K,5.5,'center',F1)}pop()}
  if(t<O1)return
  // thank-you board: the text stays high, both lower corners are free for end-screen videos
  // the board and the button step aside for the QR card; the card sits on the left so the giant keeps his face
  const as=E(O2-.1,O2+.5,t);push(mix(960,1120,as),56,0,mix(1,.84,as));push(-960,-56)
  const g=E(O1,O1+.5,t),h=mix(236,330,E(O2-.1,O2+.4,t));push(960,56+h/2,0,.94+.06*g);push(-960,-56-h/2);alpha(g*.94);box(250,63,1420,h,'#0a061f66',null,0,30);box(250,56,1420,h,vert(56,h,'#5a2c3ce8','#2f1626ee'),K,6,28);box(260,66,1400,h-20,null,'#ffd98a',2.6,20);pop();pop()
  const f1=1-E(O2-.4,O2-.05,t);runs([['Thank you for ','#fff'],['staying cool with us.','#ffe08a']],960,132,82,E(O1+.2,O1+.6,t)*f1,18);runs([['It means more than you know.','#ffd9c0']],960,232,62,E(O1+1.1,O1+1.5,t)*f1,18)
  runs([["We're a small channel, and every subscriber",'#fff']],960,126,62,E(O2+.2,O2+.6,t),18);runs([['is ','#fff'],['one more stone in our wall.','#ffe08a']],960,206,72,E(O2+.7,O2+1.1,t),18);runs([['Subscribe to ','#fff'],['Countries by Kai','#ffe08a'],[' and add yours?','#fff']],960,308,60,E(O3+.1,O3+.5,t),18)
  // one glowing stone floats in and becomes the button
  if(t>O2-.6&&t<O3+.5){const e=E(O2-.6,O3-.4,t),X=mix(1500,960,e)+16*sin(t*2)*(1-e),Y=mix(1160,520,e);push();alpha(1-E(O3+.1,O3+.45,t));lite(X,Y,190,'#ffb03a',.8);rock(X,Y,62+16*E(O3-.5,O3,t),.4*sin(t),['#c4b8d0','#8a7f98','#5a5070'],9,1);pop()}
  if(t>O3){const q=t-O3,k=sat(q/.5),z=k>=1?1:1+2.4*(k-1)**3+1.4*(k-1)**2,al=1-sat(q/.9);if(al>0){lite(960,520,520*(.4+q),'#ffe08a',.85*al);for(let i=0;i<26;i++){const u=i*TAU/26,d=(160+320*rand(i+4))*(1-exp(-4.2*q));dot(960+cos(u)*d*1.3,520+sin(u)*d*.5+110*q*q,7*al,i%2?'#ffe58a':'#fff')}}subButton(960,mix(520,476,E(0,.5,q)),max(.05,z),t);if(t>O4){push();alpha(E(O4,O4+.4,t)*.86);box(610,560,700,80,'#2f1626',K,4,22);pop();runs([['See you at the next fortress!','#fff']],960,600,50,E(O4,O4+.4,t),14)}}
  pop();pop();qrCard(26,40,E(O2,O2+.45,t),12,-1)},
 sfx:[[.6,'win'],[8.3,'card'],[15.2,'bell'],[15.4,'win']]})
