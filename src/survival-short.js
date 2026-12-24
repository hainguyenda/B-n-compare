// Vertical Shorts (1080 x 1920) cut from a 16:9 episode: a cropped close view, title on top, call to action below.
(() => {
  const W = 1080, H = 1920;
  const font = new FontFace('ShortAnton', 'url(bunker/anton.woff2)');
  const ready = font.load().then((f) => document.fonts.add(f)).catch(() => {});
  const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  const at = (keys, t) => {
    if (t <= keys[0][0]) return keys[0].slice(1);
    for (let i = 1; i < keys.length; i++)
      if (t < keys[i][0]) {
        const a = keys[i - 1], b = keys[i], u = ease((t - a[0]) / (b[0] - a[0]));
        return a.slice(1).map((v, k) => v + (b[k + 1] - v) * u);
      }
    return keys.at(-1).slice(1);
  };
  const fit = (c, text, size, max) => {
    c.font = size + 'px ShortAnton, Impact, sans-serif';
    const w = c.measureText(text).width;
    if (w > max) c.font = Math.floor((size * max) / w) + 'px ShortAnton, Impact, sans-serif';
  };
  const outline = (c, text, x, y, size, fill, max = 980) => {
    fit(c, text, size, max);
    c.lineJoin = 'round';
    c.lineWidth = size * 0.17;
    c.strokeStyle = '#120b09';
    c.strokeText(text, x, y);
    c.fillStyle = fill;
    c.fillText(text, x, y);
  };
  // One line when it fits, otherwise two lines of balanced width.
  const lines = (c, text, size) => {
    c.font = size + 'px ShortAnton, Impact, sans-serif';
    if (c.measureText(text).width <= 960) return [text];
    const words = text.split(' ');
    let best = [text], score = Infinity;
    for (let k = 1; k < words.length; k++) {
      const a = words.slice(0, k).join(' '), b = words.slice(k).join(' ');
      const m = Math.max(c.measureText(a).width, c.measureText(b).width);
      if (m < score) (score = m), (best = [a, b]);
    }
    return best;
  };

  // Draws one vertical frame from a rendered 16:9 frame.
  function composer() {
    const out = document.createElement('canvas');
    out.width = W;
    out.height = H;
    const c = out.getContext('2d', { alpha: false }), blur = document.createElement('canvas');
    blur.width = 36;
    blur.height = 64;
    const b = blur.getContext('2d');
    c.textAlign = 'center';
    c.imageSmoothingQuality = 'high';
    return {
      out,
      draw(src, t, dur, p) {
        const S = src.width / 1280, aspect = p.aspect ?? 1.15;
        let [cx, cy, z] = at(p.cam ?? [[0, 640, 360, 1]], t);
        const ch = 720 / z, cw = Math.min(1280, ch * aspect);
        const sx = Math.max(0, Math.min(1280 - cw, cx - cw / 2)), sy = Math.max(0, Math.min(720 - ch, cy - ch / 2));
        b.drawImage(src, sx * S, 0, cw * S, 720 * S, 0, 0, 36, 64);
        c.filter = 'blur(18px)';
        c.drawImage(blur, -60, -60, W + 120, H + 120);
        c.filter = 'none';
        c.fillStyle = 'rgba(8,6,12,.58)';
        c.fillRect(0, 0, W, H);
        const dh = Math.round(W / aspect), TOP = Math.round(Math.max(380, 900 - dh / 2));
        c.drawImage(src, sx * S, sy * S, cw * S, ch * S, 0, TOP, W, dh);
        p.over?.(c, t, TOP + dh); // optional: a preset's own caption on the picture
        c.fillStyle = '#ffd24a';
        c.fillRect(0, TOP - 6, W, 6);
        c.fillRect(0, TOP + dh, W, 6);
        // Title pops in, then stays.
        const g = Math.min(1, t / 0.35), s = 1 + 0.35 * (1 - g) ** 2;
        c.save();
        c.globalAlpha = g;
        c.translate(W / 2, 0);
        c.scale(s, s);
        if (p.sub) outline(c, p.sub, 0, 130, 40, '#ffffff');
        const L = lines(c, p.title, 92);
        L.forEach((l, i) => outline(c, l, 0, (L.length > 1 ? 226 : 270) + i * 96, 92, '#ffd24a', 990));
        c.restore();
        // Call to action under the picture; the last seconds ask for a subscription.
        const y = TOP + dh + 96, end = t > dur - 3.2, pulse = 1 + 0.05 * Math.sin(t * 7);
        if (end && Array.isArray(p.end)) {
          p.end.forEach(([line, size, fill], i) => outline(c, line, W / 2, TOP + dh + 104 + i * 86, size, fill, 820));
          return;
        }
        c.save();
        c.translate(W / 2, y);
        c.scale(pulse, pulse);
        if (end) outline(c, p.end ?? 'SUBSCRIBE FOR THE NEXT BATTLE', 0, 0, 66, '#ffd24a', 820);
        else outline(c, p.cta ?? 'FULL BATTLE ON THE CHANNEL ▶', 0, 0, 58, '#ffffff', 820);
        c.restore();
        // Thin progress line so viewers feel the story moving.
        c.fillStyle = 'rgba(255,255,255,.25)';
        c.fillRect(90, TOP + dh + 150, 900, 6);
        c.fillStyle = '#ffd24a';
        c.fillRect(90, TOP + dh + 150, 900 * Math.min(1, t / dur), 6);
      },
    };
  }

  // Adds the Shorts panel to a page.
  // o: { host, presets, frame16(width) -> { cv, draw(t), done?() }, track(from, seconds), vol }
  function mount(o) {
    const box = document.createElement('div');
    box.className = 'pad line';
    box.style.cssText = 'margin-top:14px;padding-top:12px;border-top:1px solid #8884';
    box.innerHTML = `<h2 style="margin:0 0 8px">Short dọc 9:16</h2>
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start">
        <canvas width="270" height="480" style="width:216px;height:384px;border-radius:10px;background:#111"></canvas>
        <div style="display:flex;flex-direction:column;gap:8px;min-width:230px;flex:1">
          <select data-k="pick"></select>
          <label style="font-size:13px">Tiêu đề trên Short<input data-k="title" style="width:100%;box-sizing:border-box"></label>
          <small data-k="info" style="opacity:.75"></small>
          <div style="display:flex;gap:8px;flex-wrap:wrap"><button data-k="play">▶ Xem trước</button><button data-k="export" class="primary">Xuất Short MP4</button><button data-k="cancel" hidden>Hủy</button></div>
          <progress data-k="bar" max="1" value="0" hidden style="width:100%"></progress>
          <small data-k="status" role="status"></small>
          <small style="opacity:.65">Xem trước không có tiếng. File xuất 1080 × 1920, 60 FPS, có tiếng, mất khoảng 6–12 phút.</small>
        </div>
      </div>`;
    o.host.append(box);
    const q = (k) => box.querySelector(`[data-k="${k}"]`), view = box.querySelector('canvas'), vc = view.getContext('2d');
    o.presets.forEach((p, i) => q('pick').append(new Option(p.label, i)));
    const comp = composer();
    let p, playing = false, t0 = 0, cancel = false, busy = false, small;
    const choose = () => {
      p = { ...o.presets[+q('pick').value] };
      q('title').value = p.title;
      if (p.range) [p.from, p.to] = p.range();
      p.pace ??= 1;
      p.dur = (p.to - p.from) / p.pace;
      q('info').textContent = `Đoạn ${p.from.toFixed(1)}–${p.to.toFixed(1)} giây của tập · Short dài ${Math.round(p.dur)} giây` + (p.pace !== 1 ? ` (tua ${p.pace}×)` : '');
      still(0.8);
    };
    const fresh = () => { if (p.range) { [p.from, p.to] = p.range(); p.dur = (p.to - p.from) / p.pace; } };
    const show = (t) => {
      small ??= o.frame16(1280);
      small.draw(p.from + t * p.pace);
      comp.draw(small.cv, t, p.dur, { ...p, title: q('title').value });
      vc.drawImage(comp.out, 0, 0, 270, 480);
    };
    const still = async (t) => { await ready; show(t); };
    const loop = () => {
      if (!playing) return;
      const t = (performance.now() - t0) / 1000;
      if (t >= p.dur) return stop();
      show(t);
      requestAnimationFrame(loop);
    };
    const stop = () => { playing = false; q('play').textContent = '▶ Xem trước'; };
    q('pick').onchange = () => { stop(); choose(); };
    q('title').oninput = () => !playing && still(0.8);
    q('play').onclick = async () => {
      if (playing) return stop();
      await ready;
      fresh();
      playing = true; t0 = performance.now(); q('play').textContent = '❚❚ Dừng';
      requestAnimationFrame(loop);
    };
    q('cancel').onclick = () => (cancel = true);
    q('export').onclick = async () => {
      if (busy) return;
      stop(); fresh(); busy = true; cancel = false;
      const dur = p.dur, title = q('title').value, bar = q('bar'), say = (m) => (q('status').textContent = m);
      q('export').disabled = true; q('cancel').hidden = false; bar.hidden = false; bar.value = 0;
      let big;
      try {
        if (!window.VideoEncoder) throw Error('Cần Chrome hoặc Edge có hỗ trợ H.264.');
        await ready;
        say('Đang chuẩn bị hình và tiếng…');
        big = o.frame16(2560);
        await big.ready;
        small = null;
        const track = await o.track(p.from, dur, p.pace);
        const result = await window.renderSurvival({
          cv: comp.out, FPS: 60, N: Math.round(dur * 60), vol: o.vol ?? 85, track,
          chk: () => { if (cancel) throw Error('Đã hủy xuất.'); },
          draw: (t) => { big.draw(p.from + t * p.pace); comp.draw(big.cv, t, dur, { ...p, title }); },
          prog: (v, m) => { bar.value = v; say(m + ' · ' + Math.round(v * 100) + '%'); },
        });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(result.blob);
        a.download = p.file + '.mp4';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 60000);
        say('Đã xuất ' + p.file + '.mp4 · ' + (result.blob.size / 1048576).toFixed(1) + ' MB' + (result.warn || ''));
      } catch (e) {
        say(e.message);
      } finally {
        big?.done?.();
        small = null;
        q('export').disabled = false; q('cancel').hidden = true; bar.hidden = true; busy = false;
        still(0.8);
      }
    };
    choose();
    return { box, composer: comp };
  }
  window.SurvivalShort = { mount, composer };
})();
