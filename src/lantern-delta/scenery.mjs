import {c,ink,deep,gold,cream,sea,cos,sin,PI,tau,max,min,abs,atan2,hypot,ease,mix,clamp,at,end,rect,dot,oval,poly,line,curve,arc,ring,grad,glow,screw,flag,spark,star,txt} from './art.mjs'
import {setContext} from './art.mjs'
import {ground,station,bridge} from './map.mjs'
import {builtAt,stations,levels} from './levels.mjs'
import {tram} from './sim.mjs'
import {burst} from './animation.mjs'
import {jewel} from './actors.mjs'
// Render the fixed terrain once. Buildings and the bridge occupy separate surfaces.
export function sceneArt(make){
 let base=make(2900,1900),ctx=base.getContext('2d')
 setContext(ctx);ground()
 const parts=stations.map(([x,y,owner,name],j)=>{
 let m=make(480,360);setContext(m.getContext('2d'));station([240,180,owner,name],j)
 return [m,x-240,y-180,builtAt[j]]
 })
 let m=make(560,440);setContext(m.getContext('2d'));c.translate(-1040,-1150);bridge();parts.push([m,1040,1150,8])
 return {base,parts}
}
function overlay(img,x,y,h){
 if(h<=0)return
 if(h<1){
 let height=img.height*h
 c.drawImage(img,0,img.height-height,img.width,height,x,y+img.height-height,img.width,height)
 line([x+80,y+img.height-height,x+img.width-80,y+img.height-height],gold,2.7)
 for(let j=0;j<9;j++)spark(x+85+j*38,y+img.height-height+sin(h*31+j*3)*12,6+cos(j+h*20)*3,cream)
 }else c.drawImage(img,x,y)
}
function rail(t){
 let [x,y]=tram(t)
 for(let j of [-1,1]){
 let pts=[];for(let k=0;k<=32;k++){let u=k/32;pts.push(804+1210*u,1080-85*sin(PI*u)+j*23)}
 line(pts,ink,9);line(pts,'#d7aa7a',4)
 }
 for(let k=0;k<39;k++){let u=k/38;at(804+1210*u,1080-85*sin(PI*u),-.2*cos(PI*u));rect(-5,-34,10,68,'#956143',ink,2);end()}
 at(x,y,-.22*cos(PI*(x-804)/1210))
 rect(-76,-37,163,92,'#1725366b',null,22)
 rect(-77,-45,154,90,'#a34336',ink,16,4);rect(-70,-38,140,76,'#e3a049',ink,13,3)
 for(let j of [-1,1]){
 rect(j*53-10,-25,20,50,'#386175',ink,6,2)
 line([j*53-7,-7,j*53+7,-17],sea,3);dot(j*76,0,7,gold,ink)
 }
 rect(-35,-39,70,78,'#285862',ink,9);for(let i=-2;i<3;i++)line([-27,i*13,27,i*13],'#51918f',5)
 flag('DE',0,0,49);glow(76,0,50,gold,.4);end()
}
function kite(x,y,t,h,j){
 let X=x+(135+24*sin(t*2+j))*h,Y=y-(214+45*sin(t*1.7+j))*h
 curve([x,y,x+70*h,y-15*h,X-20,Y+128*h,X,Y],ink,6)
 curve([x,y,x+70*h,y-15*h,X-20,Y+128*h,X,Y],cream,2)
 at(X,Y,.23*sin(t*2+j)+.33,h)
 poly([-49,0,0,-64,49,0,0,84],j?sea:gold,ink,4)
 poly([-49,0,0,-64,0,0,49,0,0,84,0,0],j?'#2e6482':'#c54f3e',ink,2)
 line([0,-61,0,76],cream,2);dot(0,0,19,'#272b40',ink,2);star(0,0,15,gold);end()
}
export function terrain(art,id,t,T){
 for(let [im,x,y,at] of art.parts)if(id>=at)overlay(im,x,y,id===at&&id>1?ease(t,1,4.45):1)
 if(id>=2){
 let h=id===2?ease(t,1.5,6.1):1
 for(let j of [-1,1]){
 line([1330,810,1290,810+j*34,1290-588*h,810+j*34],ink,9)
 line([1330,810,1290,810+j*34,1290-588*h,810+j*34],'#dc9151',5)
 if(h>0)for(let k=0;k<6;k++){let x=1290-((T*79+98*k)%588)*h;dot(x,810+j*34,3.5,cream,null)}
 }
 }
 if(id>=3)for(let j=0;j<3;j++){
 let x=724+87*j,y=810+cos(T*3+j)*6
 at(x,y,0,id===3?ease(t,.7+j*.5,2+j*.5):1)
 ring(8,34,'#bf6a45',ink,3);ring(8,26,'#334a54');arc(0,0,19,T,T+4.9,gold,4);spark(0,0,12,sea);end()
 }
 if(id>=4){
 for(let j=0;j<4;j++){
 let x=1690+j*142,y=810+(j%2?1:-1)*67
 at(x,y,.31*sin(T+j)+j*.76,id===4?ease(t,.65*j,2.5+.65*j):1)
 ring(6,29,'#2b4659',ink,3);rect(-7,-32,14,64,sea,ink,4);line([-3,-22,-3,20],cream,3)
 poly([9,0,128,18,133,48],grad(0,0,135,0,'#fff9b469','#fff9b400'),null);end()
 }
 }
 if(id>=5)for(let j=0;j<2;j++)kite(1730+j*282,1050,T,id===5?ease(t,.2+j,4+j):1,j)
 if(id>=7){
 for(let j of [-1,1])for(let n=0;n<3;n++){
 let h=id===7?ease(t,n*.65,n*.65+4):1,x=1430+j*(84+n*93)*h,y=641-335*h
 let path=[1430+j*39,652,1430+j*183,548,1370+j*78,469,x,y]
 curve(path,ink,9);curve(path,'#61aa72',5);curve(path,'#f9dd88',1.5)
 if(id>=10)for(let k=0;k<4;k++){
 let a=k*1.8+sin(T+k)*.16
 at(x+cos(a)*41,y+sin(a)*31,a,id===10?ease(t,k*.54,2.4+k*.54):1)
 oval(11,0,35,17,k%2?'#499c74':'#91ac51',ink,2);line([-10,0,39,0],'#f4d288',2)
 jewel(0,0,.53,gold);end()
 }
 }
 }
 if(id>=9)for(let j=0;j<9;j++){
 let a=T*.48+j*tau/9
 let x=1973+181*cos(a),y=1355+66*sin(a)
 oval(x,y,31,12,null,'#97e4e3',2)
 poly([x-23,y,x+21,y,x+11,y+10,x-11,y+10],'#ab5731',ink,2)
 jewel(x,y-7,.42,sea)
 }
 if(id>=11)rail(id===11?t:25)
 if(id>=12)for(let j=0;j<8;j++){
 let a=j*2.4,x=1020+120*sin(a),y=422+87*cos(a),s=id===12?ease(t,j*.43,2.4+j*.43):1
 at(x,y,0,s)
 poly([0,-29,14,-5,0,24,-13,0],'#2d957c',ink,2);spark(0,-11,9,gold);end()
 }
 if(id>=13)for(let j=0;j<4;j++){
 let u=id===13?ease(t,j*.65,3+j*.65):1
 at(1430,810,j*PI/2)
 line([112,0,112+410*u,0],'#11233395',12);line([112,0,112+410*u,0],j%2?sea:gold,3)
 for(let k=0;k<4;k++)spark(112+((85*T+102.5*k)%410)*u,0,9,cream);end()
 }
 if(id>1&&id<=15){
 let d=levels[id-1];burst(d.bx,d.by,t-3.54,sea,1.6)
 }
}
export function relay(d,t,st){
 if(d.id===1||d.id>=13)return
 at(d.x,d.y,t*.52)
 ring(8,55,'#995438',ink,3);ring(8,47,gold);ring(8,42,'#213748',ink)
 for(let j=0;j<4;j++)arc(0,0,32,j*1.57,j*1.57+1.2,sea,4)
 end();jewel(d.x,d.y,.82+sin(t*5)*.07,gold)
}
