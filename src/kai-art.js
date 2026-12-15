// Canvas art shared by the balance and tug renderers. All motion uses video seconds.
const KaiArt = (() => {
 const themes=['classic','stadium','meadow','sunset','snow','space','neon','auto'];
 const styles=['classic','funny','dramatic','wild'];
 const palettes={
 stadium:['#101341','#4561aa','#19264d','#31ac89'],
 meadow:['#269bdd','#fff7c6','#20866d','#a8d943'],
 sunset:['#683388','#ffab62','#6c3d77','#fa8259'],
 snow:['#314d96','#c8f7ff','#659aca','#ecffff'],
 space:['#090e39','#59298b','#251b59','#b590fa'],
 neon:['#120935','#582082','#160f38','#28f2f4']
 };
 function choose(cfg){
   const get=(key,list,def)=>{
     const val=document.getElementById(key).value||cfg[key]||def;
     if(!list.includes(val)) throw Error(key+' cần một trong các giá trị: '+list.join(', '));
     return val;
   };
   return {bg:get('background',themes,'classic'),style:get('expressionStyle',styles,'dramatic')};
 }
 const sin=Math.sin,cos=Math.cos;
 function dot(c,x,y,r,col){
   c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill();
 }
 function poly(c,col,...p){
   c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);
   for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
   c.closePath();c.fill();
 }
 function fade(c,y,h,a,b){
   const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g;
 }
 let cache,tag;
 function paint(c,b,w,h,f){
   const [top,low,far,rim]=palettes[b];
   c.fillStyle=fade(c,0,f,top,low);c.fillRect(0,0,w,f);
   if(b==='stadium'){
     for(let row=0;row<3;row++){
       const y=f*(.42+row*.18);
       c.fillStyle=far;c.fillRect(0,y,w,f*.18);
       for(let i=0;i<6;i++)for(let j=0;j<w/17;j++){
         const x=j*17+(i%2)*8,yy=y+(i+1)*f*.024;
         dot(c,x,yy,6,['#e99060','#6c93ee','#53628d','#c8c6ff','#354880'][(j*37+i*19+j*i)%5]);
       }
       c.fillStyle='#98ceff';c.fillRect(0,y,w,5);
     }
     for(const x of [w*.09,w*.91]){
       c.fillStyle='#172e54';c.fillRect(x-8,f*.21,16,f*.21);
       for(let i=-3;i<=3;i++)for(let j=0;j<3;j++)dot(c,x+i*20,f*.21+j*20,8,'#fffbe1');
     }
   }else if(b==='space'||b==='neon'){
     for(let i=0;i<280;i++)dot(c,(i*397.53)%w,(i*i*2.86)%f,1+i%3*.5,'#ffffffa6');
     const x=w*.78,y=f*.45,r=Math.min(w,f)*.18;
     dot(c,x,y,r,fade(c,y-r,2*r,'#ffcf76','#fe3d9e'));
     if(b==='space'){
       c.save();c.translate(x,y);c.rotate(-.32);
       c.strokeStyle='#ffc6f1';c.lineWidth=13;c.beginPath();c.ellipse(0,0,r*1.6,r*.36,0,0,Math.PI);c.stroke();c.restore();
       dot(c,w*.12,f*.6,65,'#8caaff');dot(c,w*.12-22,f*.6-15,61,'#47387f');
     }else{
       for(let i=0;i<9;i++){c.fillStyle=low;c.fillRect(x-r,y+i*r/9,2*r,i+2)}
       for(let i=0;i<w/54;i++){
         const y=f*(.56+.18*sin(i*48));
         c.fillStyle='#20164f';c.fillRect(i*54,y,53,f-y);
         c.fillStyle='#ed58ff';c.fillRect(i*54,y,53,4);
         for(let j=0;j<6;j++)c.fillRect(i*54+8,y+15+j*15,7,6);
       }
     }
   }else{
     dot(c,w*.79,f*.42,f*.15,'#fff6b133');dot(c,w*.79,f*.42,f*.115,'#fff3ad');
     if(b==='snow'){
       for(let j=0;j<6;j++){
         const x=j*w/5,y=f*(.28+.19*(j%3)),u=w*.28,v=f-y;
         poly(c,far,x-u,f,x,y,x+u,f);poly(c,'#4568a2',x,y,x+u,f,x+u*.17,f);
         poly(c,'#f3ffff',x,y,x-u*.4,y+v*.4,x-u*.1,y+v*.27,x+u*.1,y+v*.39,x+u*.17,y+v*.25,x+u*.4,y+v*.4);
       }
     }
     for(let j=0;j<3;j++){
       c.fillStyle=[far,top,far][j];c.globalAlpha=.58+j*.2;
       c.beginPath();c.moveTo(0,f);
       for(let x=0;x<=w+8;x+=8)c.lineTo(x,f*(.64+.12*j+.08*sin(7*x/w+j*3)+.04*cos(x/67)));
       c.lineTo(w,f);c.fill();
     }
     c.globalAlpha=1;
     for(let i=0;i<42;i++){
       const x=i*w/41,y=f-28-i*41%95;
       for(let j=0;j<3;j++)poly(c,b==='snow'?'#2e567a':far,x,y+j*22,x-24-j*6,y+j*22+59,x+24+j*6,y+j*22+59);
     }
   }
   c.fillStyle=fade(c,f,h-f,far,'#091634');c.fillRect(0,f,w,h-f);
   c.fillStyle=rim;c.fillRect(0,f-7,w,14);
   if(b==='neon'){
     c.strokeStyle='#4acbf466';c.lineWidth=2;
     for(let i=-12;i<=12;i++){c.beginPath();c.moveTo(w/2+i*w/18,f);c.lineTo(w/2+i*w/6,h);c.stroke()}
     for(let i=1;i<9;i++)c.strokeRect(0,f+(h-f)*i*i/81,w,1);
   }
 }
 function scene(c,art,w,h,f,t,end,out){
   const b=art.bg==='auto'?'meadow':art.bg;
   const key=[w,h,f,b].join('/');
   if(key!==tag){
     cache=document.createElement('canvas');cache.width=w;cache.height=h;
     paint(cache.getContext('2d'),b,w,h,f);tag=key;
   }
   c.drawImage(cache,0,0);c.save();c.beginPath();c.rect(0,0,w,f);c.clip();
   if(['meadow','sunset','snow'].includes(b)){
     for(let i=0;i<7;i++){
       const x=(i*389+t*13)%(w+360)-180,y=f*(.18+.09*(i%4));
       for(let j=-2;j<=2;j++)dot(c,x+47*j,y+8*j*j,64-10*Math.abs(j),'#ffffff55');
     }
   }
   if(b==='stadium'){
     for(const d of [-1,1]){
       const x=w*(.5+d*.41),y=f*.22,u=x-d*w*(.32+.16*sin(t*1.4));
       poly(c,fade(c,y,f-y,'#ffffeaaa','#ffffff00'),x-60,y,x+60,y,u+240,f,u-240,f);
     }
   }
   if(b==='snow'||b==='space'||b==='neon')for(let i=0;i<100;i++){
     const y=(i*97+t*(b==='snow'?75:b==='neon'?-50:0)+1000*f)%f;
     dot(c,(i*193.27)%w+12*sin(i+t),y,2.6+1.6*sin(i+t*3),b==='neon'?'#44ffff':'#fff');
   }
   if(art.bg==='auto'){
     const k=Math.min(1,Math.max(0,(t/end-.24)*2.2),Math.max(0,(out-t)/.65));
     c.globalAlpha=k;c.fillStyle='#081d4e9c';c.fillRect(0,0,w,f);
     c.strokeStyle='#c4ebffab';c.lineWidth=3;c.beginPath();
     for(let i=0;i<140;i++){const x=(w*20000+i*149-t*180)%w,y=(i*71+t*820)%f;c.moveTo(x,y);c.lineTo(x-8,y+34)}
     c.stroke();
     if(t>end-.85&&t<end-.52)poly(c,'#fff5aa',w*.94,0,w*.82,f*.29,w*.89,f*.26,w*.76,f*.56,w*.94,f*.2,w*.87,f*.22);
   }
   c.restore();
 }
 function mood(style,lead,close,late,done,arriving,t){
   if(arriving)return 'happy';
   if(done)return lead>0?'celebrate':lead<0?(style==='dramatic'?'sad':'cry'):'happy';
   if(lead===0)return 'curious';
   if(close)return lead<0?'worried':'determined';
   if(lead>0)return style==='funny'?'cool':style==='wild'?'laugh':'proud';
   if(late)return style==='dramatic'?'tired':'dizzy';
   return sin(t*3)>0?'shocked':'angry';
 }
 function decorate(c,r,m,t){
   c.save();c.scale(r,r);c.lineWidth=.055;c.lineCap='round';c.strokeStyle='#111827';
   const stroke=(x,y,u,v)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()};
   for(const d of [-1,1]){
     const x=d*.29,y=-.10+.025*sin(t*6);
     if(m==='cool'){c.fillStyle='#101933';c.beginPath();c.roundRect(x-.27,y-.21,.54,.39,.12);c.fill();c.strokeStyle='#95e7ff';stroke(x-.14,y+.05,x+.01,y-.1);c.strokeStyle='#111827';stroke(-.09,y,.09,y)}
     if(m==='worried'||m==='sad'||m==='curious')stroke(x-.14*d,-.49+(m==='curious'?d*.08:0),x+.16*d,-.35);
     if(m==='cry'||m==='sad'){dot(c,x,.15+.45*((t*1.7)%1),m==='cry'?.105:.055,'#62dfff')}
     if(m==='dizzy'){dot(c,x,y,.245,'white');c.beginPath();for(let j=0;j<45;j++){let a=j*.3+4*t;c.lineTo(x+cos(a)*j*.005,y+sin(a)*j*.005)}c.stroke()}
     if(m==='celebrate'||m==='laugh'){
       const u=d*.72,v=-.48+.08*sin(9*t);poly(c,'#ffdf43',u,v-.21,u+.05,v-.04,u+.17,v,u+.05,v+.04,u,v+.21,u-.05,v+.04,u-.17,v,u-.05,v-.04);
     }
   }
   if(m==='laugh'){dot(c,0,.31,.14+.04*sin(t*13),'#37162b');dot(c,0,.38,.075,'#fa7792')}
   c.restore();
 }
 return {choose,scene,mood,decorate};
})();
