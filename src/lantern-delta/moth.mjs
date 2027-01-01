import {c,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star} from './art.mjs'
import {target} from './sim.mjs'
function wing(back,light,t){
 let edge=light?'#163c4f':'#251e3a',rim=light?'#e9a346':'#a34761',face=light?'#42bab1':'#744277',bright=light?'#ffe293':'#ff9268',base=light?'#228382':'#422d60'
 if(back){
 curve([6,3,76,-166,186,-222,211,-175,241,-136,183,-72,233,-28,160,-43,126,-13,64,-4,37,0,16,2,6,3],edge,9,rim)
 curve([18,-9,78,-114,140,-207,203,-172,218,-123,177,-75,213,-42,156,-65,120,-12,18,-9],edge,5,base)
 for(let j=0;j<6;j++){
 let u=55+j*18,v=-55-j*9
 poly([14,-8,u+34,v-42,u+46,v-31,u+14,v+5],j%2?face:rim,edge,3)
 }
 at(146,-102,-.48)
 oval(0,0,48,31,face,edge,4);oval(1,0,36,24,bright,edge,4);oval(4,0,21,18,edge,edge,3);star(4,0,14,light?cream:'#e78090',6)
 end()
 for(let k=0;k<6;k++)dot(169+7*k,-61+sin(k*.7)*5,3.4,bright,edge,1.6)
 return
 }
 // Leading wings use individual veins, eye spots and a stained glass border.
 curve([-50,-5,-147,-88,-189,-241,-124,-282,-92,-307,-25,-249,48,-217,123,-188,166,-180,147,-146,140,-129,126,-129,115,-115,124,-84,96,-64,69,-59,64,-28,8,1,-50,-5],edge,9,rim)
 curve([-47,-12,-129,-86,-173,-224,-117,-266,-70,-274,-13,-235,51,-202,104,-178,123,-181,132,-151,97,-134,89,-108,71,-80,20,-40,-8,-31,-47,-12],edge,5,base)
 let panes=[[-142,-193,-110,-251,-80,-229],[-76,-227,-52,-226,-34,-207],[-29,-203,-6,-206,24,-191],[31,-186,62,-177,78,-160],[81,-153,104,-154,110,-139],[102,-129,87,-107,67,-86]]
 for(let j=0;j<panes.length;j++){let p=panes[j];poly([-36,-23,...p],j%2?face:rim,edge,4);line([-36,-26,p[2],p[3]],bright,1.8)}
 curve([-115,-235,-71,-225,40,-185,105,-142],edge,5)
 for(let j=0;j<9;j++){let x=-107+j*24,y=-253+j*10+(j>6?8:0);oval(x,y,6,4,bright,edge,2,.38)}
 for(let j=0;j<6;j++){oval(-133+j*8,-197+j*19,7,4,bright,edge,1.4,-.45)}
 at(-30,-144,.33)
 oval(0,0,57,61,base,edge,5)
 oval(0,-2,48,51,bright,edge,4)
 dot(0,-3,36,face,edge,4)
 dot(7,-7,29,edge,null)
 spark(9,-8,17,light?'#fffad2':'#f38e94');dot(-1,-21,5,cream,null)
 for(let j=0;j<12;j++)dot(cos(j*PI/6)*52,sin(j*PI/6)*56,2.3,gold,null)
 end()
 for(let j=0;j<3;j++)poly([-66+23*j,-64-5*j,-50+23*j,-57-5*j,-48+22*j,-37-5*j],bright,edge,1.7)
}
export function moth(b,t,hits){
 let [x,y]=target(b,t),ago=t-(b.marks[hits-1]??-4),flinch=clamp(1-ago/.22),released=ease(t,b.hit,b.hit+1.06)
 let flap=sin(t*5.8)+.18*sin(11.6*t)
 oval(x+40,y+45,190,171+flap*20,'#16143257',null)
 glow(x,y,389,released>.5?'#ffdc72':'#361942',.46)
 at(x+12*flinch,y-10*flinch,.055*sin(3*t)-.04*flinch,1-.05*flinch,1+.03*flinch)
 for(let j of [-1,1])for(let n of [1,0]){
 let light=hits>=[14,28,42,56][(j===-1?0:2)+1-n]
 let w=sin(t*5.8-n*.85+.08*j)
 at(0,0,j*(w*.108-.05*n),1,j*(.89+w*.159+.08*released))
 wing(n,light,t)
 if(light)for(let q=0;q<3;q++)spark(43+32*q,-109+q*29,4+2*sin(t*7+q),cream)
 end()
 }
 for(let j=0;j<6;j++){
 let d=46-j*4
 oval(137-j*22,sin(j*.9+t*4)*4,d*.87,d*.85+5,released>.5?'#19677a':'#503053',ink,4)
 poly([121-j*22,0,133-j*22,-d*.72,146-j*22,0,133-j*22,d*.72],j%2?gold:'#ec7053',ink,2.8)
 }
 for(let j of [-1,1]){
 at(-9,j*16,0,1,j)
 for(let n=0;n<3;n++){let tip=-49+n*49+sin(t*5+n)*10,dy=58+sin(t*4+n)*13
 line([-16+n*21,10,18+n*20,49,tip,dy,tip-13,dy+11],ink,12);line([-16+n*21,10,18+n*20,49,tip,dy,tip-13,dy+11],'#ad5362',6);dot(18+n*20,49,6,gold,ink,2)}
 end()
 }
 oval(-15,0,78,52,released>.5?'#4caf9d':'#813859',ink,5)
 at(-20,0,t*.4);ring(10,55,gold,ink,4);ring(10,45,'#2b2846',ink,3);ring(8,37,released>.5?sea:'#e85c63',ink,3,0,23);spark(0,0,21,cream);end()
 for(let j of [-1,1]){
 at(-85,20*j,sin(t*4+j)*.095,1,j)
 curve([0,0,-22,49,-65,88,-99,58,-125,34,-83,20,-83,52],ink,9)
 curve([0,0,-22,49,-65,88,-99,58,-125,34,-83,20,-83,52],'#d87565',4)
 dot(-83,52,8,gold,ink,3)
 end()
 }
 at(-89,0)
 ring(14,59,'#ef9753',ink,4,0,47)
 oval(-2,0,46,50,released>.5?'#1c5a67':'#322038',ink,4)
 for(let j of [-1,1]){at(-11,22*j,-j*.48);oval(0,0,22,13,released>.5?sea:'#ffb84a',ink,3)
 oval(-7,0,9,10-flinch*6,deep,null);dot(-10,-3,4,cream,null)
 oval(19,15*j,6,3,'#dc6b65',null);end()}
 poly([-45,0,-29,-9,-27,9],gold,ink,2);spark(17,0,19,cream);end()
 if(flinch>0)glow(-105,0,113,'#fff6ba',flinch*.8)
 end()
}

