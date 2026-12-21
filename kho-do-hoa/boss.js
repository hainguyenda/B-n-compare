// Painted boss assembled from its parts. Joints are in sheet pixels; the giant faces left.
window.makeBoss=(I,M)=>{
 const {sin,cos,atan2,hypot,acos,max,min,PI}=Math;
 const J={torso:[823,357],head:[223,306],jaw:[574,162],arm:[1178,146],claw:[280,425],drill:[614,424],thigh:[902,466],shin:[1182,456],foot:[1180,640]};
 const at={neck:[752,128],near:[842,168],far:[750,178],elbow:[1197,341],jaw:[222,262],knee:[850,652],hipN:[846,352],hipF:[792,350]};
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]];
 return (c,o)=>{ // o: x,y ground, s scale, hip height, lean, head, jaw, armN, elN, armF, elF, feet [[x,lift],[x,lift]], flash
  const part=(n,f)=>{const m=M[n],j=J[n];c.drawImage(I[n],m[0]-j[0],m[1]-j[1]);f?.()};
  const joint=(p,j,a,fn,k=1)=>{c.save();c.translate(...sub(p,j));c.rotate(a);c.scale(k,k);fn();c.restore()};
  const L1=sub(at.knee,J.thigh),L2=sub(J.foot,J.shin),l1=hypot(...L1),l2=hypot(...L2),a1=atan2(L1[1],L1[0]),a2=atan2(L2[1],L2[0]);
  c.save();c.translate(o.x,o.y);c.scale(o.s,o.s);
  const H=o.hip??440,hx=o.hx??0;
  const leg=(hip,[fx,fl],dark)=>{
   const r0=sub(hip,J.torso),cs=cos(o.lean),sn=sin(o.lean),P=[hx+r0[0]*cs-r0[1]*sn,-H+r0[0]*sn+r0[1]*cs],Q=[fx,-98-fl];
   const dx=Q[0]-P[0],dy=Q[1]-P[1],d=min(hypot(dx,dy),l1+l2-1),b=atan2(dy,dx),k=acos((l1*l1+d*d-l2*l2)/(2*l1*d)),t1=b+k,K=[P[0]+l1*cos(t1),P[1]+l1*sin(t1)],t2=atan2(Q[1]-K[1],Q[0]-K[0]);
   c.save();if(dark)c.filter='brightness(.62)';
   c.save();c.translate(K[0]+l2*cos(t2),K[1]+l2*sin(t2));c.rotate((o.toe??0)*(fl>2?1:0)*-.2);part('foot');c.restore();
   c.save();c.translate(...K);c.rotate(t2-a2);part('shin');c.restore();
   c.save();c.translate(...P);c.rotate(t1-a1);part('thigh');c.restore();c.restore()};
  const arm=(p,a,e,n,spin)=>joint(p,J.torso,a,()=>{joint(at.elbow,J.arm,e,()=>part(n));part('arm')});
  leg(at.hipF,o.feet[1],1);
  c.save();c.translate(hx,-H);c.rotate(o.lean);
  c.save();c.filter='brightness(.66)';arm(at.far,o.armF,o.elF,'claw');c.restore();
  c.restore();
  leg(at.hipN,o.feet[0],0);
  c.save();c.translate(hx,-H);c.rotate(o.lean);
  c.save();c.scale(1.12,1.1);part('torso');c.restore();
  joint(at.neck,J.torso,o.head,()=>{joint(at.jaw,J.head,-o.jaw,()=>part('jaw'),.74);part('head')},.86);
  arm(at.near,o.armN,o.elN,'drill');
  c.restore();c.restore();
 }};
