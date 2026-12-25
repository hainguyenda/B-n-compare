// An 11-second vertical teaser cut from an episode's own opening: two moments of danger, the LEVEL ? shadows,
// two eyes in the dark, then the call to action. It never shows a whole boss, the finished base or a result.
(() => {
  const TOTAL = 11, CTA = 8, TOP = 360, SIDE = 1080, FADE = 0.05, FLASH = 0.2;
  const soft = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
  // o: { host, vol, label, sub, title, file, cuts, frame16(width), track(from, seconds) }
  // A cut is { from, to, box: [cx, cy, height], box2?, len? } in the film's seconds and 1280 x 720 units. The picture
  // is square. The film's white flash at a cut is skipped: the picture waits FLASH seconds, the sound does not.
  // The last cut sits higher, with room for the call to action under it, and fills the time that is left: its picture
  // is slowed down, its sound is not.
  function mount(o) {
    let k = 0;
    const cuts = o.cuts.map((c, i) => {
      const len = i === o.cuts.length - 1 ? TOTAL - k : c.len ?? c.to - c.from, x = { ...c, at: k, len };
      k += len;
      return x;
    });
    const cutAt = (t) => cuts.findLast((c) => t >= c.at - 1e-6) ?? cuts[0];
    const source = (t) => { const c = cutAt(t), u = Math.min(1, (t - c.at) / c.len), skip = c.joined ? 0 : FLASH; return c === cuts.at(-1) ? c.from + skip + (c.to - c.from - skip) * u : c.from + Math.min(c.to - c.from - 0.034, Math.max(skip, t - c.at)); };
    const back = document.createElement('canvas'), b = back.getContext('2d');
    back.width = 27; back.height = 48;
    const paint = (c, src, t, dur, p, { outline, lines }) => {
      const S = src.width / 1280, cut = cutAt(t), u = Math.min(1, (t - cut.at) / cut.len), last = cut === cuts.at(-1), to = cut.box2 ?? cut.box;
      const [cx, cy, h] = cut.box.map((v, i) => v + (to[i] - v) * u);
      const sx = Math.max(0, Math.min(1280 - h, cx - h / 2)), sy = Math.max(0, last ? cy - h / 2 : Math.min(720 - h, cy - h / 2)), seen = Math.min(h, 720 - sy);
      b.drawImage(src, sx * S, sy * S, h * S, seen * S, 0, 0, 27, 48);
      c.filter = 'blur(22px)'; c.drawImage(back, -70, -70, 1220, 2060); c.filter = 'none';
      c.fillStyle = 'rgba(8,6,12,.62)'; c.fillRect(0, 0, 1080, 1920);
      if (last) { c.fillStyle = '#05040a'; c.fillRect(0, TOP, SIDE, SIDE); }
      if (cut.dark) c.filter = 'contrast(1.28)'; // keeps the eyes, hides what is behind them
      c.drawImage(src, sx * S, sy * S, h * S, seen * S, 0, TOP, SIDE, SIDE * seen / h);
      c.filter = 'none';
      if (last) {
        const g = c.createLinearGradient(0, 1190, 0, 1250);
        g.addColorStop(0, 'rgba(5,4,10,0)'); g.addColorStop(1, '#05040a');
        c.fillStyle = g; c.fillRect(0, 1190, SIDE, TOP + SIDE - 1190);
        c.fillStyle = '#05040a'; c.fillRect(0, TOP + SIDE, 1080, 1920);
      }
      c.fillStyle = '#ffd24a'; c.fillRect(0, TOP - 6, 1080, 6); c.fillRect(0, TOP + SIDE, 1080, 6);
      outline(c, p.sub, 540, 118, 38, '#ffffff');
      const L = lines(c, p.title, 92);
      L.forEach((l, i) => outline(c, l, 540, (L.length > 1 ? 218 : 262) + i * 98, 92, '#ffd24a', 990));
      const say = (from, text, y, size, fill) => {
        const q = Math.min(1, (t - from) / 0.25);
        if (q <= 0) return;
        const s = (0.6 + 0.4 * soft(q)) * (1 + 0.025 * Math.sin((t - from) * 7) * q);
        c.save(); c.globalAlpha = soft(q); c.translate(540, y); c.scale(s, s); outline(c, text, 0, 0, size, fill, 820); c.restore();
      };
      say(CTA, 'WATCH THE FULL EPISODE!', 1312, 86, '#ffffff');
      say(CTA + 0.45, 'SUBSCRIBE FOR THE NEXT SURVIVAL!', 1404, 62, '#ffd24a');
    };
    // The film's own sound: one stretch per cut, neighbours overlap for a blink so nothing clicks.
    const track = async (_, seconds) => {
      const end = Math.max(...cuts.map((c) => c.from + c.len)) + 0.2, base = await o.track(0, end), sr = base.sampleRate, n = Math.min(base.length, Math.round(end * sr)), raw = new Float32Array(n * 2);
      base.read(0, n, raw, 1); base.release?.();
      const N = Math.round(seconds * sr), out = [new Float32Array(N), new Float32Array(N)];
      cuts.forEach((c, i) => {
        const joined = (a, z) => a && z && Math.abs(a.from + a.len - z.from) < 1e-3, first = joined(cuts[i - 1], c) || !i, last = joined(c, cuts[i + 1]), pad = FADE / 2;
        for (let j = Math.round((c.at - (first ? 0 : pad)) * sr); j < Math.round((c.at + c.len + (last || i === cuts.length - 1 ? 0 : pad)) * sr); j++) {
          if (j < 0 || j >= N) continue;
          const t = j / sr - c.at, q = Math.round((c.from + t) * sr);
          if (q < 0 || q >= n) continue;
          const g = (first ? 1 : Math.min(1, (t + pad) / FADE)) * (last ? 1 : i === cuts.length - 1 ? Math.min(1, (c.len - t) / 0.7) : Math.min(1, (c.len + pad - t) / FADE));
          out[0][j] += raw[q] * g; out[1][j] += raw[n + q] * g;
        }
      });
      return { sampleRate: sr, length: N, read(at, count, data, vol) { for (let i = 0; i < count; i++) { data[i] = (out[0][at + i] ?? 0) * vol; data[count + i] = (out[1][at + i] ?? 0) * vol; } } };
    };
    return window.SurvivalShort.mount({
      host: o.host, vol: o.vol ?? 100, track,
      presets: [{ label: o.label, sub: o.sub, title: o.title, file: o.file, from: 0, to: TOTAL, paint, info: `Lấy từ đoạn mở đầu của tập · teaser dài ${TOTAL} giây` }],
      frame16(w) { const f = o.frame16(w), draw = f.draw; return { ...f, draw: (t) => draw(source(t)) }; },
    });
  }
  window.SurvivalTeaser = { mount };
})();
