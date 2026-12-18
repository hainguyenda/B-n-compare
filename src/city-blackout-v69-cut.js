/* Camera edit for the fixed 480s City Blackout master. Times are chapter-local.
   A shot starts on the physical action, not necessarily on a subtitle boundary.
   Optional targets smoothly drift within the same shot. No timeline retiming. */
((host,factory)=>{
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else host.CityBlackoutCut=api;
})(globalThis,()=>{
 'use strict';
 const mix=(a,b,t)=>a+(b-a)*t;
 const clamp=(t,a,b)=>Math.min(b,Math.max(a,t));
 const smooth=t=>t*t*(3-2*t);
 // [start, center x, anchor y, zoom, optional end x/y/zoom]
 const cuts=[
  [ // 0: the rails, blackout, team, then hold the promise together
   [0,834,342,1.13,895,357,1.17],[1.17,640,435,1.0],
   [2.70,528,467,1.14,555,469,1.16],[4.38,640,442,1.01],
   [16.3,556,466,1.12,600,470,1.14],[29.25,640,452,1.03],
   [39.95,803,475,1.06,815,476,1.12],[48.25,710,466,1.06,868,468,1.11]],
  [ // 1: gate geography, the battery handoff, reveal that JP can cross
   [0,650,448,1.02],[10.1,490,485,1.23,495,483,1.25],
   [23.5,550,471,1.17,636,479,1.21],[36,654,473,1.18],
   [41.65,675,468,1.18,703,464,1.20],[45.15,670,454,1.02],
   [50.8,820,462,1.1,917,465,1.15]],
  [ // 2: wide before collapse, two quick detail beats, hold the crossing
   [0,650,439,1.03],[12.75,762,448,1.14],[18,695,455,1.21],
   [21.25,640,436,1.01],[26.0,593,455,1.10,677,454,1.15],
   [43.5,700,445,1.13],[49.2,674,433,1.01]],
  [ // 3: control board, lever and green northbound route
   [0,640,433,1.0],[6.4,486,467,1.24],[13.2,643,446,1.17,650,459,1.20],
   [26.8,640,449,1.01],[36.7,732,467,1.22,750,474,1.25],
   [45.95,668,461,1.21,665,454,1.16],[49.0,660,436,1.03]],
  [ // 4: roof lift assembly, test ride, then a wide shot to see the hazard
   [0,640,447,1.02],[5.0,496,454,1.20,563,442,1.24],[14.4,610,443,1.15],
   [24.8,655,428,1.06],[33.3,576,428,1.21,636,426,1.22],
   [41.7,645,451,1.01],[47.7,833,465,1.16],[51.15,701,440,1.02]],
  [ // 5: sell scale, cut between cause and response, hold the power ripple
   [0,754,427,1.02,865,434,1.12],[10.9,640,446,1.0],
   [16.8,760,462,1.12],[20.47,625,445,1.01],[25.65,745,442,1.04],
   [29.5,583,452,1.12],[32.7,775,456,1.12,882,469,1.25],
   [39.62,1042,488,1.56,1076,488,1.60],[41.45,701,443,1.02],
   [46.05,776,463,1.14,703,474,1.11],[53.6,640,452,1.0]],
  [ // 6: five aboard, look from empty window to cage, then hold VN's choice
   [0,640,445,1.0],[9.12,803,466,1.13],[17.52,666,442,1.03],
   [22.25,1069,463,1.17,1105,467,1.21],[29.0,771,455,1.03],
   [36.35,669,451,1.08,706,466,1.16],[40.05,853,465,1.1,978,466,1.14],
   [55.6,1050,468,1.14,1074,465,1.17]],
  [ // 7: release, escape, rail grab, then enough space to count six at dawn
   [0,1060,467,1.18,1070,477,1.23],[9.3,1059,482,1.26],
   [14.4,1041,466,1.11],[21.15,1025,469,1.12,992,472,1.16],
   [29.0,913,459,1.06],[38.85,836,471,1.21],[43.78,795,471,1.26],
   [45.62,584,430,1.05],[49.35,640,437,1.0,622,438,1.035]],
 ];
 const keys=Object.freeze({hook:0,tracks:216.7,boss:329.5,choice:396.35,rescue:429.3,boarding:463.78,ending:474.25});
 const hasKey=key=>Object.prototype.hasOwnProperty.call(keys,key);
 function camera({ch,ct}){
  const table=cuts[ch];
  if(!table)throw RangeError('Invalid City Blackout chapter');
  const t=clamp(ct,0,60);
  let i=table.length-1;
  while(i&&t<table[i][0])i--;
  const [start,x,y,z,ex=x,ey=y,ez=z]=table[i];
  const end=table[i+1]?.[0]??60;
  const u=smooth(clamp((t-start)/(end-start),0,1));
  return {x:mix(x,ex,u),y:mix(y,ey,u),z:mix(z,ez,u),start,end,index:i};
 }
 function frame(view,W=1280,H=720){
  const {z,x,y}=view;
  return {x:clamp(W*.5-x*z,W-W*z,0),y:clamp(H*.62-y*z,H-H*z,0),z};
 }
 return Object.freeze({camera,frame,keys,hasKey});
});
