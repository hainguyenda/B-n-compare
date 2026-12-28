// ===================== The story: fifteen minutes to midnight =====================
const LV=[],JOIN={};for(const n of ALL)JOIN[n]=0
const sumK=(k,t,a=0)=>{let s=0;for(let i=1;i<k.length;i++){const a0=k[i-1][0],b0=k[i][0];if(t<=a0)break;const u=min(t,b0);s+=(u-a0)*(k[i-1][1]+mix(k[i-1][1],k[i][1],(u-a0)/(b0-a0)))/2}return s} // turning speed -> angle
const crewAt=(n,x,y,o={})=>crewBall(n,{x,y,k:o.k||'act',act:o.act||0,mood:o.m??0,d:o.d??1,hands:o.hands,ns:1,air:o.air,tilt:o.tilt,t0:undefined},{r:o.r})
