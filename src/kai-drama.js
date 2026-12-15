// Shared by preview and MP4. Only use video time, never wall time.
const KaiDrama = (() => {
  function plan(items, scores, tug, pullAt) {
    const drops = items.filter(x => !x.rush && Number.isFinite(x.t1)).sort((a,b) => a.t1-b.t1);
    if (!drops.length) return [];
    const last = drops[drops.length-1], end = last.t1, cues = [];
    let leader = 0, close = false, next = 0;
    // Sample score animations near landings, not long empty gaps.
    const times = new Set();
    for (const it of drops) for (let i=0; i<=5; i++) times.add(it.t1 + i/10);
    for (const at of [...times].sort((a,b) => a-b)) {
      if (at >= end - 2.8) break;
      const [a,b] = scores(at);
      if (!a || !b) continue;
      const side = Math.sign(a-b), near = Math.abs(a-b) <= .05*Math.max(a,b);
      const [x,y] = scores(at+.55);
      const stable = side === Math.sign(x-y);
      if (!stable) continue;
      const tight = near && Math.abs(x-y) <= .05*Math.max(x,y);
      const flip = side && leader && leader !== side;
      if (at >= next && (flip || (tight && !close))) {
        cues.push({at, text: flip ? (tug ? 'TURNAROUND!' : 'NEW LEADER!') : 'TOO CLOSE!', side: flip ? side : 0, length:1.1});
        next = at + 4;
      }
      if (side) leader = side;
      close = tight;
    }
    if (tug ? pullAt > 2.3 : end > 2.3 && drops.length > 2)
      cues.push({at:(tug ? pullAt : end)-1.12, text:tug ? 'FINAL PULL!' : 'FINAL DROP!', length:1.12, final:true});
    return cues;
  }

  function title(time, scores) {
    const cue = S.drama.find(q => q.at <= time && time < q.at+q.length);
    const [a,b] = scores;
    if (!cue || (!cue.final && (cue.side ? Math.sign(a-b)!==cue.side : Math.abs(a-b)>.05*Math.max(a,b)))) {
      drawTitle(S.cfg.title || "", L.title.x, L.title.y, L.title.s, L.title.w, time/.45);
      return;
    }
    const age = time-cue.at;
    const pulse = 1 + .08*Math.sin(17*age)*Math.exp(-5*age);
    const {x,y,s,w} = L.title;
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(pulse,pulse);
    ctx.rotate(-.025);
    const width = Math.min(w*.94,s*10);
    ctx.fillStyle = "#ffcf36";
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#141a33";
    ctx.beginPath();
    ctx.roundRect(-width/2,-s*.64,width,s*1.28,18);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#141a33";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    font(s*.85,900);
    ctx.fillText(cue.text,0,2,width*.92);
    ctx.restore();
  }

  function sweat(x,y,r,dir,t) {
    if (r<29) return;
    ctx.save();
    ctx.translate(x+dir*.76*r,y-r*(.89-.31*((t*1.7)%1)));
    ctx.scale(r,r);
    ctx.fillStyle="#75e8ff"; ctx.strokeStyle="#142446"; ctx.lineWidth=.035;
    ctx.beginPath(); ctx.moveTo(0,0);
    ctx.bezierCurveTo(-.31,.42,.31,.42,0,0);
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function beats(oc,out) {
    for (const event of S.drama) {
      thud(oc,out,event.at,.26);
      if (event.final) thud(oc,out,event.at+.42,.35);
    }
  }
  return {plan,title,sweat,beats};
})();
