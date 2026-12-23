// Even playback for the film pages. The picture runs on the screen's own clock and is only nudged
// towards the sound, and when a computer cannot draw 60 pictures a second the page first lowers the
// preview size, then settles on a steady 30. Exported files are not affected.
window.smoothPlayer = ({ sound, paint, end, steps, apply, say }) => {
  let raf = 0, on = false, pos = 0, last = 0, drawn = 0, step = 0, gaps = [];
  const use = (i) => { step = i; gaps = []; apply?.(steps[i]); say?.(steps[i]); };
  const loop = (now) => {
    if (!on) return;
    raf = requestAnimationFrame(loop);
    let dt = (now - last) / 1000; last = now;
    if (dt > .4 || dt < 0) dt = 0;
    pos += dt;
    const heard = sound();
    if (heard != null) { const off = heard - pos; if (Math.abs(off) > .15) pos = heard; else pos += off * .05; }
    if (pos >= end) { player.stop(); paint(end); player.onend?.(); return; }
    const want = 1000 / steps[step].fps;
    if (now - drawn < want - 4) return;
    if (drawn) gaps.push(now - drawn);
    drawn = now;
    paint(pos);
    if (gaps.length >= 50) {
      const late = gaps.slice(8).filter((g) => g > want * 1.35).length / (gaps.length - 8);
      if (late > .2 && step < steps.length - 1) use(step + 1); else gaps = [];
    }
  };
  const player = {
    get playing() { return on; },
    start(t) { cancelAnimationFrame(raf); on = true; pos = t; last = performance.now(); drawn = 0; use(step); raf = requestAnimationFrame(loop); },
    seek(t) { pos = t; last = performance.now(); drawn = 0; gaps = []; },
    stop() { on = false; cancelAnimationFrame(raf); },
  };
  return player;
};
