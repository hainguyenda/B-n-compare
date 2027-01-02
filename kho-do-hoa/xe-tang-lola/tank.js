// ===================== LOLA: one old tracked carrier, and everything that grew around her =====================
let ROLL=0 // how far the tracks have run
// a running track. x0..x1 the whole length, h its height, n road wheels, r their radius. Links stand still on the ground and run back over the top
function track(x0,x1,h,n,r,o={}){const e=h*.36,lf=h*.2,X0=x0+e,X1=x1-e,P=[],add=(x,y)=>P.push([x,y]),f0=X0+e*.6,f1=X1-e*.6
 for(let i=0;i<=16;i++)add(mix(f0,f1,i/16),0);for(let i=0;i<=9;i++){const a=mix(PI*.34,-PI/2,i/9);add(X1+e*cos(a),-lf-e+e*sin(a))}for(let i=1;i<12;i++){const u=i/12;add(mix(X1,X0,u),-lf-2*e+(o.sag??6)*sin(u*PI*n)*sin(u*PI))}for(let i=0;i<=9;i++){const a=mix(-PI/2,-PI*1.34,i/9);add(X0+e*cos(a),-lf-e+e*sin(a))}add(f0,0)
 const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const Z=S.at(-1),path=()=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()}
 path();c.fillStyle='#1d1b22';c.fill();c.lineJoin='round';path();c.strokeStyle=K;c.lineWidth=h*.2+9;c.stroke()
 // wheels: two sprockets, road wheels with rubber, little return rollers
 const wheel=(x,y,R,s=0)=>{const a=ROLL/R;dot(x,y,R+3,K);dot(x,y,R,'#33363f');dot(x,y,R*.76,o.col?o.col[1]:OL[1],K,max(2.4,R*.07));c.save();c.beginPath();c.arc(x,y,R*.72,0,TAU);c.clip();dot(x+R*.2,y+R*.24,R*.74,o.col?o.col[2]:OL[2]);dot(x-R*.1,y-R*.1,R*.62,o.col?o.col[1]:OL[1]);dot(x-R*.24,y-R*.28,R*.3,o.col?o.col[0]:OL[0]);c.restore();for(let i=0;i<6;i++){const q=a+i*TAU/6;dot(x+R*.46*cos(q),y+R*.46*sin(q),R*.085,K)}dot(x,y,R*.2,ST[1],K,max(2,R*.06));if(s)for(let i=0;i<10;i++){const q=a+i*TAU/10;push(x+R*.98*cos(q),y+R*.98*sin(q),q);box(-R*.08,-R*.1,R*.22,R*.2,ST[1],K,2);pop()}}
 for(let i=0;i<max(1,n-2);i++)dot(mix(X0,X1,(i+1)/(n-1)),-lf-2*e+h*.17,h*.07,ST[1],K,2.6)
 for(let i=0;i<n;i++){const x=mix(f0+r*.3,f1-r*.3,i/(n-1)),b=(o.bump||0)*max(0,sin(ROLL*.013+i*1.9))*5;wheel(x,-r-h*.07-b,r)}wheel(X0,-lf-e,e*.8,1);wheel(X1,-lf-e,e*.8,1)
 // the links
 const w=o.link??max(20,h*.24),N=round(Z/w),st=Z/N;let j=0;for(let i=0;i<N;i++){let s=(((i*st-ROLL)%Z)+Z)%Z;j=0;while(j<S.length-2&&S[j+1]<s)j++;const u=(s-S[j])/(S[j+1]-S[j]||1),a=atan2(P[j+1][1]-P[j][1],P[j+1][0]-P[j][0]);c.save();c.translate(mix(P[j][0],P[j+1][0],u),mix(P[j][1],P[j+1][1],u));c.rotate(a);c.fillStyle='#5a616d';c.strokeStyle=K;c.lineWidth=2.6;c.beginPath();c.rect(-st*.44,-h*.085,st*.88,h*.17);c.fill();c.stroke();c.fillStyle='#939ca8';c.fillRect(-st*.36,-h*.07,st*.72,h*.04);c.fillStyle='#3a404a';c.beginPath();c.rect(-st*.16,h*.07,st*.32,h*.075);c.fill();c.stroke();c.restore()}
 if(o.mud)for(let i=0;i<n*3;i++){const s=((i/(n*3)*Z-ROLL)%Z+Z)%Z;let q=0;while(q<S.length-2&&S[q+1]<s)q++;dot(P[q][0],P[q][1],h*.06+h*.05*rand(i),'#6e5138',K,2.4)}}
const skirt=(x0,x1,y,h,n,t=OL)=>{for(let i=0;i<n;i++){const a=mix(x0,x1,i/n),b=mix(x0,x1,(i+1)/n);cel([a+2,y,b-2,y,b-2,y+h*(.86+.14*rand(i+3)),a+6,y+h],t,{ink:4,sh:9,hi:5,r:5,over(){if(i%3===1)streak(mix(a,b,.4),y+6,h*.7)}});rivets([a+13,y+11,b-13,y+11],3)}}
// a lit room cut into the side, with somebody at work. k: radio med engine galley helm bunk load map
function room(x,y,w,h,k,who=[],o={}){const warm=k==='med'?['#e8f4f0','#a8c8c4']:k==='engine'?['#ffb45a','#8a3a24']:k==='radio'?['#9fd0b8','#2f5a54']:['#ffe2a0','#b0784a'];if(o.off)warm[0]='#3c4450',warm[1]='#232a34'
 box(x-7,y-7,w+14,h+14,SD[1],K,5,9);c.save();c.beginPath();c.roundRect(x,y,w,h,6);c.clip();box(x,y,w,h,vert(y,h,warm[1],warm[0],warm[1]));box(x,y+h-9,w,9,'#4a3a34');line(x,y+h-9,x+w,y+h-9,K,3);const b=y+h-9
 if(k==='radio'){for(let i=0;i<3;i++){box(x+6+i*w*.2,b-h*.66,w*.18,h*.62,'#4b5a50',K,3,3);dot(x+6+i*w*.2+w*.09,b-h*.5,w*.05,'#bff0d0',K,2);line(x+6+i*w*.2+w*.09,b-h*.5,x+6+i*w*.2+w*.09+w*.04*cos(-PI/2+.9*sin(T*3+i)),b-h*.5+w*.04*sin(-PI/2+.9*sin(T*3+i)),K,2);for(let j=0;j<3;j++)dot(x+11+i*w*.2+j*w*.055,b-h*.24,3,(floor(T*4)+i+j)%3?'#ff8a4a':'#8aff9a',K,1.4)}}
 if(k==='med'){box(x+w*.34,b-h*.3,w*.6,h*.12,'#fff',K,3,4);line(x+w*.4,b-h*.18,x+w*.4,b,K,5);line(x+w*.88,b-h*.18,x+w*.88,b,K,5);box(x+w*.06,b-h*.86,w*.2,w*.2,'#fff',K,3,3);box(x+w*.14,b-h*.86+w*.03,w*.04,w*.14,'#d83a3a');box(x+w*.09,b-h*.86+w*.08,w*.14,w*.04,'#d83a3a');line(x+w*.82,b-h*.3,x+w*.82,b-h*.84,K,4);box(x+w*.76,b-h*.86,w*.12,h*.2,'#bfe8ff',K,2.4,4)}
 if(k==='engine'){lite(x+w*.5,b-h*.4,w*.7,'#ff9a3a',.6+.2*sin(T*19));box(x+w*.06,b-h*.5,w*.86,h*.46,SD[1],K,4,6);for(let i=0;i<4;i++){const q=h*.14*sin(ROLL*.06+T*6+i*PI/2);box(x+w*(.13+i*.2),b-h*.68+q,w*.12,h*.26,ST[1],K,3,2);line(x+w*(.19+i*.2),b-h*.6+q,x+w*(.19+i*.2),b-h*.4,K,5)}dot(x+w*.5,b-h*.22,h*.13,'#ffb02e',K,3.4);dot(x+w*.5,b-h*.22,h*.07,'#fff0a0')}
 if(k==='galley'){box(x+w*.06,b-h*.36,w*.5,h*.34,SK,K,3,3);dot(x+w*.3,b-h*.37,w*.17,'#ff9a4a',K,3,h*.07);blob([x+w*.13,b-h*.36,x+w*.16,b-h*.12,x+w*.44,b-h*.12,x+w*.47,b-h*.36],'#4f5b6e',K,3,.4);puff(x+w*.3,b-h*.56-6*sin(T*2),w*.3,1,.5);for(let i=0;i<3;i++){line(x+w*(.62+i*.13),y,x+w*(.62+i*.13),y+h*.14,K,2.4);dot(x+w*(.62+i*.13),y+h*.22,w*.06,SV,K,2.4)}}
 if(k==='bunk')for(const q of [.34,.72]){box(x+w*.06,b-h*q,w*.7,h*.1,WL,K,3,2);box(x+w*.06,b-h*(q+.09),w*.68,h*.1,q>.5?'#6a86b0':'#b0605a',K,2.6,5);box(x+w*.08,b-h*(q+.15),w*.16,h*.1,'#fff',K,2.4,4)}
 if(k==='load'){for(let i=0;i<4;i++)dot(x+w*(.16+i*.17),b-h*.13,h*.12,'#ffb03a',K,3.4);for(let i=0;i<3;i++)dot(x+w*(.24+i*.17),b-h*.34,h*.12,'#ffb03a',K,3.4);line(x+w*.86,b,x+w*.86,y,K,9);line(x+w*.86,b,x+w*.86,y,HZ[1],4)}
 if(k==='helm'){dot(x+w*.76,b-h*.4,h*.24,null,K,11);dot(x+w*.76,b-h*.4,h*.24,null,WL,6);for(let i=0;i<4;i++){const a=.5*sin(T)+i*PI/2;line(x+w*.76,b-h*.4,x+w*.76+h*.3*cos(a),b-h*.4+h*.3*sin(a),K,5)}line(x+w*.76,b-h*.2,x+w*.76,b,K,9)}
 who.forEach(([n,u,d,op])=>crew(n,x+w*u,b+1,d||1,{r:o.r??h*.19,ns:1,...op}));
 c.restore();lite(x+w/2,y+h*.16,w*.5,warm[0],o.off?0:.3);line(x+w/2-7,y+3,x+w/2+7,y+3,'#fffbe0',5)}
// ---------- her face: one good eye, one patched eye, a dented nose. She keeps it from the first picture to the last ----------
function lolaBody(o={}){const op=o.open??1,wk=o.wake??1
 // flower in the stub gun: nobody ever took it out
 push(-44,-158,-.34);box(20,-13,104,26,hor(0,1,OL[1],OL[1]),K,5,5);box(20,-13,104,9,OL[0]);box(108,-17,24,34,OD[1],K,4.6,4);if(o.flower!==0){const q=.06*sin(T*3);push(130,0,.34+q);curve([0,0,16,-10,20,-32],K,7);curve([0,0,16,-10,20,-32],'#5f9a4a',3.6);for(let i=0;i<6;i++){const a=i*TAU/6+.2;dot(20+10*cos(a),-38+10*sin(a),7.4,'#ff8ab0',K,2.4)}dot(20,-38,6,'#ffe27a',K,2.2);pop()}pop()
 o.driver?.()
 cel([-96,-138,-88,-178,-60,-190,-20,-190,8,-176,16,-138],OL,{ink:5,sh:14,hi:7,r:14,over(){seam([-80,-164,-40,-160,2,-164]);streak(-62,-180,30)}});rivets(rowR(-82,-148,4,-148,6),3)
 cel([-148,-54,-158,-112,-130,-148,44,-152,92,-138,88,-52],OL,{ink:5.4,sh:24,hi:10,r:12,in(){poly([-150,-90,-60,-150,-10,-150,-70,-52,-150,-52],OD[1]);poly([20,-152,70,-150,40,-96,10,-110],OD[1])},over(){streak(-112,-128,52,9);streak(-20,-110,40);streak(60,-120,48,8)}})
 if(!INKP){cel([-58,-128,-4,-130,0,-72,-56,-70],RE,{ink:4,sh:9,hi:5,r:6,over(){streak(-30,-122,30)}});dot(-14,-100,4.6,SV,K,2.4);label('LOLA',-104,-98,31,'#f4f0d8','#3e4a30',5,'center',F1);seam([-140,-70,-70,-66]);seam([6,-66,84,-66]);rivets(rowR(-138,-134,-70,-138,5),3);rivets(rowR(12,-140,74,-138,4),3)}
 // the face plate
 cel([84,-140,138,-116,160,-80,150,-44,84,-48],[lit(OL[0],.16),OL[1],OL[2]],{ink:5.4,sh:16,hi:9,r:10,over(){poly([126,-112,150,-96,142,-88,122,-102],OL[2]);streak(106,-92,30)}})
 if(!INKP){crk([128,-116,136,-102,130,-94],6);for(let i=0;i<4;i++)box(96+i*12,-66,7,16,'#22262a',K,2,2);box(84,-46,72,12,ST[1],K,4,4);hazard(88,-43,64,6,10)
  const eye=(x,y,r,good)=>{dot(x,y,r+6,SD[1],K,4.4);dot(x,y,r,good&&wk?'#fff6c0':good?'#9aa08a':'#565c60',K,3);if(good){if(wk){dot(x+3,y,r*.34,'#3a2a14');lite(x,y,r*4,'#ffe28a',.9*wk)}else line(x-r*.6,y-2,x+r*.6,y+2,K,3)}else{push(x,y,-.3);box(-r*1.1,-4.6,r*2.2,9,'#f0c8a0',K,2.2,4);pop();push(x,y,.9);box(-r*1.1,-4.6,r*2.2,9,'#f0c8a0',K,2.2,4);pop()}}
  eye(102,-98,13,0);eye(140,-84,16,1)
  const br=o.brow??0;line(124,-112-3*br,158,-104+6*br,K,7)}
 // the hatch on the roof
 push(-96,-148);pop();if(op>0){push(-66,-188,-1.9*op+.2);box(-4,-9,62,12,OD[1],K,4.4,4);pop()}}
// the whole little carrier on her own tracks. (0,0) = ground under her middle
function lola(x,y,o={}){push(x,y,o.tilt||0,o.s||1);const b=(o.run||0)*(2*sin(ROLL*.06)+1.4*sin(ROLL*.1+1));if(!o.nosh)dot(0,4,180,'#0f0a2e66',null,0,13)
 push(0,b,(o.run||0)*.006*sin(ROLL*.045));for(const q of [-136,-108])box(q,-176-10*(q<-120),15,54,RU[1],K,4,3);lolaBody(o);pop();track(-166,156,82,5,19,{bump:o.run||0,mud:o.mud});box(-150,-84+b,296,13,OL[1],K,4.4,4);box(-150,-84+b,296,5,OL[0]);o.over?.();pop()
 if(o.wake){const X=x+150*(o.s||1),Y=y-90*(o.s||1);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.24*o.wake;poly([X,Y-8,X+520,Y-70,X+560,Y+120,X,Y+8],grad(X,0,540,0,'#ffe9a0','#ffe9a000'));c.restore()}}
// ---------- the lookout tower: steel legs, a cabin, a dish. (0,0) = its foot on the deck ----------
function tower(o={}){for(const [a,b] of [[-44,-30],[44,30]])line(a,0,b,-170,K,17),line(a,0,b,-170,OL[1],9);for(let i=0;i<4;i++){const y=-i*42,w=u=>mix(44,30,-u/170);line(-w(y),y,w(y-42),y-42,K,10);line(-w(y),y,w(y-42),y-42,ST[1],5);line(w(y),y,-w(y-42),y-42,K,10);line(w(y),y,-w(y-42),y-42,ST[1],5)}
 cel([-78,-166,-88,-186,88,-186,78,-166],OD,{ink:5,sh:7,hi:4});c.save();box(-66,-262,132,78,vert(-262,78,'#8a5a3a','#ffdc96'),K,5);o.who?.();c.restore();box(-72,-204,144,24,OL[1],K,5,3);box(-72,-204,144,8,OL[0]);rivets(rowR(-60,-190,60,-190,6),3);for(const q of [-66,0,62])box(q,-264,9,62,OL[1],K,4);label('EYE ONE',0,-191,15,'#f4f0d8',null,0,'center',F1)
 cel([-88,-262,-60,-296,60,-296,88,-262],OL,{ink:5.4,sh:10,hi:6,over(){streak(-20,-292,26)}});push(0,-296);line(0,0,0,-36,K,10);line(0,0,0,-36,ST[1],5);push(0,-44,0,cos((o.spin??T)*1.6),1);c.beginPath();c.ellipse(0,0,40,30,-.3,0,TAU);paint(ST[1],K,5);c.beginPath();c.ellipse(5,-2,29,21,-.3,0,TAU);paint(ST[0],K,2.6);line(0,0,34,-20,K,5);dot(36,-21,6,RE[1],K,3);pop();pop()}
// ---------- the soft gun: it throws foam, and only foam ----------
function thumper(s,a,o={}){push(0,0,0,s);push(20,-52,a);const k=o.kick||0;box(20-34*k,-29,176,58,vert(-29,58,...OL),K,6,8);for(const q of [60,118])box(q-34*k,-33,16,66,OD[1],K,5,4);box(178-34*k,-38,40,76,HZ[1],K,6,8);hazard(183-34*k,-34,30,68,15);dot(216-34*k,0,12,'#241a20',K,4,30);pop()
 cel([-104,0,-112,-30,-84,-86,-30,-112,34,-108,82,-74,98,-26,90,0],OL,{ink:6,sh:26,hi:12,r:22,in(){poly([-110,-40,-40,-112,10,-112,-40,0,-110,0],OD[1])},over(){seam([-96,-22,0,-16,92,-22]);streak(-40,-84,46,9);streak(44,-70,30)}});rivets(rowR(-88,-10,78,-10,8),4);patch13(-34,-58,27,-.1);if(o.lid){dot(38,-110,24,OD[1],K,4.6,9)}pop()}
// ---------- LEVEL 8: two decks, a tower at the stern, a plough at the bow ----------
function tankMid(x,y,o={}){push(x,y,o.tilt||0);const R=o.r||{};if(!o.nosh)dot(0,4,400,'#0f0a2e66',null,0,18)
 if(!o.notower){push(-262,-238);tower({who:o.top});pop()}else{for(const q of [-306,-218]){poly([q-9,-236,q-12,-272-10*rand(q+400),q+2,-262,q+12,-280,q+9,-236],OL[1],K,5)}if(o.fresh)for(const q of [-306,-218])sparks(q,-270,(T*2+rand(q+400))%.9,7,300,q)}
 for(const q of [-356,-332])box(q,-330,19,110,RU[1],K,5,4)
 // upper deck
 cel([-206,-232,-196,-392,-170,-412,78,-412,106,-384,112,-232],OL,{ink:6,sh:26,hi:11,r:14,in(){poly([-200,-300,-90,-412,-20,-412,-110,-232,-206,-232],OD[1])},over(){streak(-176,-396,70,10);streak(60,-396,54,9)}})
 room(-180,-374,122,106,'radio',R.radio||[]);room(-38,-374,122,106,'med',R.med||[])
 rivets(rowR(-186,-246,96,-246,11),3.4);push(-60,-412);thumper(.72,o.aim??-.16,{kick:o.kick});pop();o.roof?.()
 // the old lady rides in front as the driver's cab
 push(196,-196,0,.9);lolaBody({...o.lola});pop()
 // lower hull
 cel([-360,-92,-378,-170,-346,-238,300,-240,366,-190,372,-120,330,-88],OL,{ink:6.4,sh:30,hi:12,r:14,in(){poly([-378,-170,-300,-240,-180,-240,-260,-88,-370,-88],OD[1]);poly([120,-240,230,-240,160,-88,70,-88],OD[1])},over(){streak(-320,-224,90,11);streak(30,-226,70,9);streak(270,-214,76,11);seam([-360,-112,0,-106,350,-112])}})
 room(-300,-218,150,90,'engine',R.engine||[]);room(-118,-218,150,90,'galley',R.galley||[]);patch13(98,-166,44,.06);label('LOLA',208,-166,50,'#f4f0d8','#3e4a30',7,'center',F1);rivets(rowR(-340,-226,290,-228,16),3.6)
 track(-372,352,124,7,31,{mud:o.mud,bump:1});skirt(-330,310,-108,34,9)
 // the plough
 push(0,o.plough||0);line(330,-96,402,-84,K,26);line(330,-96,402,-84,SK,15);cel([388,-196,430,-176,420,-96,446,-14,402,-8,378,-92],ST,{ink:6,sh:14,hi:8,r:6});hazard(392,-60,30,38,12);pop()
 for(let i=0;i<5;i++){const u=-120+i*44;line(u,-412,u,-412,K,1)}o.over?.();pop()}
// ---------- LEVEL MAX: one fortress on four tracks ----------
function flagsOn(x0,y0,x1,y1,sag,list,s=1){const n=list.length,f=u=>[mix(x0,x1,u),mix(y0,y1,u)+sag*4*u*(1-u)];c.beginPath();for(let i=0;i<=20;i++){const p=f(i/20);i?c.lineTo(...p):c.moveTo(...p)}paint(null,K,5);list.forEach((n2,i)=>{const [x,y]=f((i+.5)/n);push(x,y,.08*sin(T*4+i*1.3),s);c.save();c.beginPath();const w=46,h=32,q=4*sin(T*5+i);c.moveTo(-w/2,2);c.lineTo(w/2,2);c.quadraticCurveTo(w/2+q,h*.5,w/2+q*.6,h);c.lineTo(-w/2+q*.6,h);c.quadraticCurveTo(-w/2+q,h*.5,-w/2,2);c.closePath();c.fillStyle='#fff';c.fill();c.save();c.clip();c.drawImage(flags[n2],-w/2-3,1,w+8,h+2);c.restore();paint(null,K,3.4);c.restore();pop()})}
function tankMax(x,y,o={}){push(x,y,o.tilt||0);const R=o.r||{},b=o.bob||0;dot(0,6,960,'#0f0a2e77',null,0,30)
 push(0,b)
 for(const q of [-800,-752,-704]){const h=150+20*((q/48)&1);box(q,-610-h,34,h+40,RU[1],K,6,5);box(q-5,-616-h,44,22,SD[1],K,5,5);for(let i=0;i<3;i++){const u=(T*.7+i/3+q*.01)%1;puff(q+17-130*u,-620-h-120*u,60+110*u,i,.5*(1-u),1)}}
 // mast with the dish
 for(const s of [-1,1])line(-400+s*50,-800,-400+s*14,-1080,K,18),line(-400+s*50,-800,-400+s*14,-1080,ST[1],9);for(let i=0;i<6;i++){const y=-800-i*46,w=u=>mix(50,14,(-800-u)/280);line(-400-w(y),y,-400+w(y-46),y-46,K,10);line(-400-w(y),y,-400+w(y-46),y-46,ST[1],5);line(-400+w(y),y,-400-w(y-46),y-46,K,10);line(-400+w(y),y,-400-w(y-46),y-46,ST[1],5)}
 push(-400,-1092,0,cos(T*1.2),1);c.beginPath();c.ellipse(0,0,84,60,-.25,0,TAU);paint(ST[1],K,7);c.beginPath();c.ellipse(8,-4,62,44,-.25,0,TAU);paint(ST[0],K,3);line(0,0,66,-36,K,8);dot(70,-38,10,RE[1],K,4);pop()
 flagsOn(-400,-1060,-850,-560,40,ALL.slice(0,9),1.25);flagsOn(-386,-1060,70,-960,50,ALL.slice(9,17),1.25);flagsOn(300,-900,880,-430,60,ALL.slice(17),1.25)
 // third deck and the old lady on top of everything: she is the bridge
 cel([-560,-610,-540,-760,-500,-800,250,-806,330,-740,360,-610],OL,{ink:8,sh:34,hi:15,r:20,in(){poly([-560,-700,-420,-806,-280,-806,-430,-610,-560,-610],OD[1]);poly([60,-806,190,-806,90,-610,-30,-610],OD[1])},over(){streak(-480,-780,90,14);streak(150,-790,100,14)}})
 room(-500,-762,180,126,'radio',R.radio||[]);room(-290,-762,180,126,'helm',R.helm||[]);room(-80,-762,180,126,'load',R.load||[]);rivets(rowR(-530,-626,330,-626,20),5)
 push(190,-770,0,1.42);lolaBody({...o.lola});pop();o.roof?.()
 push(-560,-610,0,-1,1);thumper(1.06,-.34,{kick:0,lid:1});pop()
 // second deck
 cel([-760,-396,-744,-570,-700,-612,520,-616,610,-548,640,-396],[lit(OD[0],.06),mixc(OD[1],ST[1],.28),mixc(OD[2],SD[2],.3)],{ink:8,sh:40,hi:16,r:22,in(){poly([-760,-500,-600,-616,-430,-616,-600,-396,-760,-396],lit(OD[1],-.16));poly([250,-616,430,-616,300,-396,130,-396],lit(OD[1],-.16))},over(){streak(-690,-590,110,15);streak(-30,-600,90,13);streak(470,-590,100,15)}})
 const Q=[['bunk',-690],['med',-490],['galley',-290],['engine',-90]];for(const [k,u] of Q)room(u,-572,176,132,k,R[k]||[]);rivets(rowR(-730,-412,610,-412,28),5)
 // where the tower used to stand: a plate of other steel, and the thumb of a statue that never let go
 cel([-744,-610,-738,-640,-610,-644,-600,-610],RU,{ink:5,sh:9,hi:5});gem([-690,-640,-700,-690,-676,-716,-650,-706,-640,-664,-650,-638],['#e6e4da','#c4c1b6','#a19e94','#7c7a74','#5b5a58'],{ink:5,sd:3});
 push(330,-612);thumper(1.5,o.aim??-.12,{kick:o.kick,lid:1});pop()
 // hull
 cel([-900,-150,-930,-280,-870,-398,720,-404,880,-310,930,-196,850,-140],OL,{ink:9,sh:48,hi:18,r:26,in(){poly([-930,-280,-780,-400,-560,-400,-740,-140,-900,-140],OD[1]);poly([-60,-400,120,-400,-40,-140,-230,-140],OD[1]);poly([560,-404,700,-404,600,-140,440,-140],OD[1])},over(){streak(-820,-370,150,18);streak(-360,-380,110,15);streak(380,-380,140,17);streak(740,-340,110,16);seam([-910,-190,0,-178,900,-190],6)}})
 rivets(rowR(-860,-378,700,-382,34),5.4);patch13(520,-286,74,.06);label('LOLA',706,-268,78,'#f4f0d8','#3e4a30',10,'center',F1);label('25',-780,-286,104,'#f4f0d8','#3e4a30',12,'center',F1)
 // the gate in the side: the rescue car lives here
 box(-430,-378,330,172,SD[1],K,8,12);c.save();c.beginPath();c.roundRect(-416,-364,302,148,6);c.clip();box(-416,-364,302,148,vert(-364,148,'#5a4438','#ffce7a'));for(let i=0;i<5;i++)line(-400+i*66,-364,-400+i*66,-216,'#00000030',9);R.gate?.();c.restore();lite(-265,-340,190,'#ffd68a',.6);push(-424,-206);hazard(0,-8,318,15,20);pop()
 room(-60,-356,170,116,'bunk',R.bunk2||[]);room(150,-356,170,116,'galley',R.galley2||[])
 for(const q of [-640,-560]){dot(q,-270,36,SD[1],K,6);push(q,-270,T*3);for(let i=0;i<5;i++){push(0,0,i*TAU/5);poly([4,-4,30,-12,30,6],ST[1],K,3);pop()}pop();dot(q,-270,8,HZ[1],K,3)}
 pop()
 for(const [a,z] of [[-900,-40],[30,880]])track(a,z,212,6,60,{bump:1.4,link:46,sag:5});push(0,b*.5);skirt(-880,-70,-186,64,8);skirt(60,850,-186,64,8);pop()
 // the ram
 push(0,b);line(860,-210,960,-170,K,44);line(860,-210,960,-170,SK,28);cel([930,-360,1010,-318,994,-180,1050,-26,958,-12,916,-170],ST,{ink:8,sh:24,hi:13,r:9});hazard(936,-120,62,66,20);for(let i=0;i<3;i++)cel([1000-4*i,-290+i*84,1068,-274+i*84,1002,-254+i*84],CO,{ink:5,sh:7,hi:4,r:5});for(const [u,v] of [[820,-372],[768,-384]]){dot(u,v,24,SD[1],K,6);dot(u+4,v,16,'#fff6c0');lite(u,v,150,'#ffe28a',.9)}pop()
 o.over?.();pop()}
