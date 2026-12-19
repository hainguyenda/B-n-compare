// Heavy, gritty bosses for the bunker film. Feet stand on y = 0 and everyone faces left.
const { sin, cos, PI, max, min, floor, abs } = Math;
const TAU = 2 * PI;
export const ink = '#14121c';
export const rnd = (n) => (((sin(n * 12.9898 + 4.137) * 43758.5453) % 1) + 1) % 1;
export const tone = (hex, k) => { const n = parseInt(hex.slice(1, 7), 16), f = (v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join(''); };

// Painter with real materials: every solid gets a light side, a shadow side, wear and an outline.
export function materials(c) {
  const cache = new Map();
  const P = (d) => (typeof d !== 'string' ? d : cache.get(d) ?? cache.set(d, new Path2D(d)).get(d));
  const ramp = (x, y, u, v, ...s) => { const g = c.createLinearGradient(x, y, u, v); s.forEach((q, i) => g.addColorStop(i / (s.length - 1), q)); return g; };
  const glow = (x, y, r, col, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col.slice(0, 7) + '00'); const o = c.globalAlpha; c.globalAlpha = o * a; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalAlpha = o; };
  const trace = (p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); };
  const line = (p, col, w) => { trace(p); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
  const at = (x, y, a, s, fn, sy = abs(s)) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, sy); fn(); c.restore(); };
  // `b` = [x, y, w, h] bounds used for shading and wear.
  function solid(d, base, b, { w = 2.4, wear = 1, seed = 1, kind = 'metal', rim = null, depth = 0.5 } = {}) {
    const p = P(d), [x, y, bw, bh] = b, m = min(bw, bh);
    c.save();
    c.fillStyle = ramp(x, y, x + bw * 0.45, y + bh, tone(base, 0.26), base, tone(base, -depth));
    c.fill(p);
    c.clip(p);
    const n = Math.round((wear * Math.sqrt(bw * bh)) / 9);
    for (let i = 0; i < n; i++) {
      const u = x + rnd(seed + i) * bw, v = y + rnd(seed + i + 40) * bh, r = 1 + 4.5 * rnd(seed + i + 80) * min(1.6, m / 60);
      if (kind === 'stone') { c.beginPath(); c.ellipse(u, v, r * 1.7, r, i, 0, TAU); c.fillStyle = i % 3 ? tone(base, -0.3) + '77' : tone(base, 0.3) + '66'; c.fill(); }
      else if (kind === 'rust') { c.beginPath(); c.ellipse(u, v, r * 2, r * 1.2, i * 2, 0, TAU); c.fillStyle = i % 2 ? '#5a2c1c88' : '#c9733a66'; c.fill(); line([u, v, u + 1, v + r * 5], '#4a241855', 1.6); }
      else if (kind === 'flesh') { c.beginPath(); c.ellipse(u, v, r * 1.4, r, i, 0, TAU); c.fillStyle = tone(base, i % 2 ? -0.35 : 0.22) + '66'; c.fill(); }
      else line([u, v, u + r * 3, v - r * 1.6], i % 3 ? tone(base, -0.4) + '88' : tone(base, 0.45) + '88', 1.1);
    }
    c.lineJoin = 'round';
    c.save(); c.translate(-m * 0.05, -m * 0.06); c.strokeStyle = tone(base, -0.62) + 'aa'; c.lineWidth = m * 0.16; c.stroke(p); c.restore();
    c.save(); c.translate(2.2, 2.6); c.strokeStyle = (rim ?? tone(base, 0.5)) + 'cc'; c.lineWidth = 2.6; c.stroke(p); c.restore();
    c.restore();
    c.strokeStyle = ink; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(p);
  }
  const poly = (p, base, o) => { let q = 'M' + p[0] + ' ' + p[1]; const X = [], Y = []; for (let i = 0; i < p.length; i += 2) { if (i) q += 'L' + p[i] + ' ' + p[i + 1]; X.push(p[i]); Y.push(p[i + 1]); } const x = min(...X), y = min(...Y); solid(new Path2D(q + 'Z'), base, [x, y, max(...X) - x, max(...Y) - y], o); };
  const block = (x, y, w, h, base, o) => poly([x, y, x + w, y, x + w, y + h, x, y + h], base, o);
  const ball = (x, y, r, base, o) => { const p = new Path2D(); p.ellipse(x, y, r, r, 0, 0, TAU); solid(p, base, [x - r, y - r, 2 * r, 2 * r], o); };
  // Molten cracks.
  const crack = (p, col, w = 2.6, pulse = 1) => { c.lineCap = c.lineJoin = 'round'; line(p, tone(col, -0.6), w + 3.4); line(p, col, w * pulse); line(p, tone(col, 0.65), w * 0.42); const k = floor(p.length / 4) * 2; glow(p[k], p[k + 1], 26, col.slice(0, 7) + '77', pulse); };
  const bolts = (...q) => { for (let i = 0; i < q.length; i += 2) { c.beginPath(); c.arc(q[i], q[i + 1], 2.5, 0, TAU); c.fillStyle = '#d5d9de'; c.fill(); c.strokeStyle = ink; c.lineWidth = 1.2; c.stroke(); } };
  const pipe = (p, base, w) => { c.lineCap = 'butt'; c.lineJoin = 'round'; line(p, ink, w + 4); line(p, tone(base, -0.35), w); c.save(); c.translate(-w * 0.16, -w * 0.2); line(p, tone(base, 0.3), w * 0.34); c.restore(); };
  const fangs = (pts, h, base = '#e6dcc0') => { for (let i = 0; i + 3 < pts.length; i += 2) { const [a, b, u, v] = [pts[i], pts[i + 1], pts[i + 2], pts[i + 3]], k = h * (0.7 + 0.5 * rnd(i + a)); trace([a, b, (a + u) / 2, (b + v) / 2 + k, u, v]); c.closePath(); c.fillStyle = ramp(0, min(b, b + k), 0, max(b, b + k), '#fffbe8', base, '#a3936f'); c.fill(); c.strokeStyle = ink; c.lineWidth = 1.7; c.stroke(); } };
  // A burning slit: no whites, no cartoon pupils.
  const stare = (x, y, w, h, a, col, t) => at(x, y, a, 1, () => { c.beginPath(); c.ellipse(0, 0, w * 1.3, h * 1.9, 0, 0, TAU); c.fillStyle = '#08060c'; c.fill(); glow(0, 0, w * 3, col + 'cc', 0.8 + 0.2 * sin(t * 5)); c.beginPath(); c.moveTo(-w, h * 0.5); c.quadraticCurveTo(-w * 0.2, -h * 1.1, w, -h * 0.7); c.quadraticCurveTo(w * 0.5, h * 1.1, -w, h * 0.5); c.fillStyle = col; c.fill(); c.beginPath(); c.ellipse(-w * 0.12, 0, w * 0.32, h * 0.42, 0, 0, TAU); c.fillStyle = '#ffffe8'; c.fill(); });
  return { P, ramp, glow, trace, line, at, solid, poly, block, ball, crack, bolts, pipe, fangs, stare };
}

export function bunkerBosses(c, zombie) {
  const M = materials(c), { ramp, glow, line, at, solid, poly, block, ball, crack, bolts, pipe, fangs, stare } = M;
  const smoke = (x, y, t, s = 1, col = '#4a4550') => { for (let i = 0; i < 6; i++) { const u = (t * 0.35 + i / 6) % 1; glow(x + 26 * u * sin(i * 3 + t), y - 90 * u * s, (12 + 34 * u) * s, col + 'bb', 1 - u); } };
  const ground = (w) => { c.beginPath(); c.ellipse(0, 3, w, 10, 0, 0, TAU); c.fillStyle = '#0a081077'; c.fill(); };

  // ---------- The Bunker King: a warlord corpse armoured with the bunker he was buried in ----------
  function king(t, { hurt = 0 } = {}) {
    const g = '#8dff4a', sway = 3 * sin(t * 1.6), pulse = 0.85 + 0.25 * sin(t * 3);
    ground(170);
    // Far arm: three blast-steel talons held high.
    at(-58, -236 + sway, 0.04 * sin(t * 1.3), 1, () => {
      solid('M22 -26L-28 -22L-92 26L-84 58L-50 62L24 20Z', '#59614e', [-92, -26, 116, 88], { kind: 'flesh', seed: 3 });
      solid('M-64 34L-100 10L-148 34L-156 72L-128 90L-78 78Z', '#5f6570', [-156, 10, 92, 80], { seed: 5 });
      for (const [a, b, r] of [[-146, 42, -0.5], [-150, 64, -0.05], [-128, 84, 0.45]]) at(a, b, r + 0.06 * sin(t * 4 + r), 1, () => solid('M6 -11L-34 -14L-82 6L-34 10L6 12Z', '#9aa1aa', [-82, -14, 88, 26], { seed: 8 + r }));
      bolts(-100, 26, -120, 42, -104, 66);
    });
    // Legs like broken pillars.
    solid('M-26 -140L-66 -84L-58 -38L-88 -14L-90 4L-18 4L-14 -30L-22 -72L26 -118Z', '#4b5244', [-90, -140, 116, 144], { kind: 'flesh', seed: 11 });
    solid('M-72 -44L-28 -46L-16 -14L-18 4L-92 4L-90 -14Z', '#6b7078', [-92, -46, 76, 50], { kind: 'stone', seed: 12 });
    // The old bunker grown into his back: lit cells, rebar, antenna.
    for (const [x, y, u, v] of [[104, -336, 122, -392], [128, -330, 160, -376], [66, -346, 68, -398], [160, -300, 204, -330], [176, -262, 222, -276]]) pipe([x, y, u, v], '#8a5a3c', 5);
    solid('M14 -340L132 -348L196 -272L190 -154L128 -104L40 -128Z', '#777c82', [14, -348, 182, 244], { kind: 'stone', seed: 14, wear: 1.8 });
    at(96, -306, 0.14, 1, () => {
      for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) {
        const x = -40 + k * 56, y = r * 56;
        c.fillStyle = ink; c.fillRect(x - 3, y - 3, 50, 46);
        const lit = (r + k) % 2 === 0;
        c.fillStyle = lit ? ramp(0, y, 0, y + 40, '#d8ff7a', '#4f8f2c') : '#12101a'; c.fillRect(x, y, 44, 40);
        if (lit) { c.save(); c.beginPath(); c.rect(x, y, 44, 40); c.clip(); at(x + 22, y + 30, 0, 0.8, () => zombie(t, r * 2 + k, k ? 1 : -1)); c.restore(); glow(x + 22, y + 20, 46, '#8dff4a55'); } else for (const s of [0, 1]) glow(x + 15 + s * 14, y + 18, 8, '#ff5340ff');
        for (let i = 1; i < 4; i++) line([x + i * 11, y, x + i * 11, y + 40], '#14121c', 2.4);
        line([x - 3, y + 42, x + 47, y + 42], '#b8bdc3', 2);
      }
    });
    crack([182, -250, 166, -226, 176, -204, 158, -176], g, 2.6, pulse);
    // Torso, ribcage and molten chest.
    solid('M-76 -262C-46 -306 36 -322 88 -286C122 -250 118 -180 92 -136C62 -100 4 -96 -28 -116C-62 -146 -92 -214 -76 -262Z', '#5d6650', [-84, -320, 204, 222], { kind: 'flesh', seed: 17, wear: 1.5 });
    c.save(); c.clip(M.P('M-70 -226C-40 -240 -4 -226 4 -190C8 -152 -14 -124 -34 -124C-60 -150 -80 -196 -70 -226Z')); c.fillStyle = '#15180f'; c.fillRect(-90, -250, 110, 140); glow(-34, -180, 62, g + 'dd', pulse); c.restore();
    for (let i = 0; i < 5; i++) { const y = -224 + i * 21; pipe([-74 + i * 6, y + 4, -40, y - 7 + i, 4 - i * 2, y + 8], '#d8ceb0', 6.5 - i * 0.5); }
    for (const p of [[30, -262, 44, -238, 34, -216, 52, -192], [56, -170, 40, -152, 48, -128], [-20, -262, -8, -246, -14, -232]]) crack(p, g, 3, pulse);
    // Belt of tombstones and chain.
    solid('M-40 -126L92 -146L102 -116L40 -92L-26 -98Z', '#4a3a33', [-40, -146, 142, 54], { seed: 19 });
    for (let i = 0; i < 4; i++) at(-24 + i * 32, -108 - i * 3, 0.05 * i - 0.1, 1, () => { solid('M-11 20L-11 -6C-11 -18 11 -18 11 -6L11 20Z', '#8d9298', [-11, -18, 22, 38], { kind: 'stone', seed: 20 + i }); line([0, -8, 0, 8], ink, 2); line([-5, -3, 5, -3], ink, 2); });
    solid('M24 -134L92 -144L124 -84L104 -40L132 -14L134 5L46 5L44 -16L58 -40L54 -78Z', '#545d48', [24, -144, 110, 149], { kind: 'flesh', seed: 24 });
    solid('M50 -48L106 -50L130 -16L134 5L44 5L44 -16Z', '#7d838a', [44, -50, 90, 55], { kind: 'stone', seed: 25 }); bolts(62, -34, 96, -36, 60, -8, 116, -8);
    solid('M46 -96L104 -104L112 -72L52 -64Z', '#6b7078', [46, -104, 66, 40], { seed: 26 }); crack([84, -134, 92, -118, 86, -106], g, 2.4, pulse);
    // Skull under a miner's war helmet, crowned with pick blades.
    at(-104, -276 + sway, 0.05 * sin(t * 1.6), 1, () => {
      solid('M46 -6L76 18L58 62L14 58L-8 34Z', '#4b5244', [-8, -6, 84, 68], { kind: 'flesh', seed: 30 });
      const open = 5 + 5 * sin(t * 2.2);
      at(20, 26, 0.02 * open, 1, () => { solid('M-54 2L24 -6L32 12C22 34 -20 44 -44 32Z', '#cfc4a2', [-54, -6, 86, 46], { kind: 'stone', seed: 32 }); fangs([-50, 6, -38, 5, -26, 4, -14, 3, -2, 1, 10, 0], -14); });
      solid('M-50 -8C-56 -50 -22 -76 16 -72C50 -68 62 -38 54 -10L40 10L34 28L4 22L-14 30L-34 24L-44 10Z', '#e0d6b6', [-54, -76, 114, 106], { kind: 'stone', seed: 34, depth: 0.6 });
      fangs([-40, 23, -30, 26, -19, 28, -7, 25, 4, 23, 15, 25, 27, 27], 17);
      solid('M-34 2L-26 -10L-18 4L-25 8Z', '#1b1716', [-34, -10, 16, 18], { w: 1.4, wear: 0 });
      stare(-32, -20, 11, 6, 0.28, g, t); stare(10, -22, 15, 8, -0.2, g, t);
      line([34, -46, 42, -28, 36, -14], '#6d6350', 2); line([20, 4, 28, 14], '#6d6350', 2);
      for (const [x, y, a, s] of [[-36, -60, -0.5, 0.9], [-8, -78, -0.16, 1.15], [24, -78, 0.18, 1.1], [50, -60, 0.55, 0.9]]) at(x, y, a, s, () => solid('M-8 10L-5 -22C-4 -44 4 -62 12 -70C10 -44 12 -14 9 10Z', '#aab0b8', [-8, -70, 20, 80], { seed: 36 + x }));
      solid('M-60 -24C-64 -70 -24 -94 16 -88C54 -82 72 -50 62 -18L50 -28L26 -38L-18 -38L-44 -30Z', '#8a6a34', [-62, -92, 128, 76], { kind: 'rust', seed: 40 });
      solid('M-66 -22L-44 -38L22 -44L58 -32L66 -16L50 -24L20 -33L-40 -28L-60 -14Z', '#b08a40', [-66, -44, 132, 30], { kind: 'rust', seed: 41 });
      ball(-16, -60, 13, '#4b4e55'); c.beginPath(); c.arc(-17, -60, 8, 0, TAU); c.fillStyle = '#f2ffc4'; c.fill(); glow(-17, -60, 46, '#d7ff8acc', pulse); bolts(-44, -46, 12, -58, 38, -50);
    });
    // Near arm: concrete pauldron and a mining drill for a fist.
    solid('M8 -250L62 -254L88 -196L78 -146L30 -144L14 -188Z', '#59624c', [8, -254, 80, 110], { kind: 'flesh', seed: 44 });
    pipe([56, -238, 92, -200, 84, -150], '#3d4048', 8);
    solid('M-20 -304L40 -330L96 -296L104 -244L66 -214L4 -226L-26 -262Z', '#868b91', [-26, -330, 130, 116], { kind: 'stone', seed: 46, wear: 1.8 });
    c.save(); c.clip(M.P('M-20 -304L40 -330L96 -296L104 -244L66 -214L4 -226L-26 -262Z')); for (let i = 0; i < 9; i++) { M.trace([-34 + i * 18, -212, -22 + i * 18, -212, -8 + i * 18, -238, -20 + i * 18, -238]); c.closePath(); c.fillStyle = i % 2 ? '#18151ecc' : '#d99a2bdd'; c.fill(); } c.restore();
    for (const [x, y, u, v] of [[30, -322, 20, -362], [62, -318, 66, -360], [88, -296, 112, -334]]) pipe([x, y, u, v], '#8a5a3c', 5);
    bolts(-8, -292, 40, -314, 84, -286, 88, -246); crack([14, -300, 28, -282, 20, -262, 36, -246], g, 2.8, pulse);
    at(50, -148, 0.06 * sin(t * 2.4), 1, () => {
      solid('M-34 -22L42 -24L44 30L-10 58L-62 44L-66 10Z', '#686e78', [-66, -24, 110, 82], { seed: 50 }); solid('M-58 2L-30 -14L-14 46L-46 52L-70 40Z', '#b5752c', [-70, -14, 56, 66], { kind: 'rust', seed: 51 }); bolts(24, -12, 30, 18, -2, 40);
      ball(22, 4, 15, '#3a3e48'); crack([14, 4, 22, -4, 30, 6], g, 2, pulse);
      at(-58, 32, -0.48, 1, () => {
        const d = 'M0 -40L-30 -34L-124 2L-30 36L0 38Z'; solid(d, '#a4abb5', [-124, -40, 124, 78], { seed: 53 });
        c.save(); c.clip(M.P(d)); for (let i = -1; i < 7; i++) { const x = -i * 22 - ((t * 46) % 22); M.trace([x, -44, x - 13, -44, x + 4, 44, x + 17, 44]); c.closePath(); c.fillStyle = '#2a2d36cc'; c.fill(); line([x - 13, -44, x + 4, 44], '#e8edf2aa', 2); } c.restore();
        c.strokeStyle = ink; c.lineWidth = 2.4; c.stroke(M.P(d)); glow(-118, 2, 30, '#ffb45caa', 0.6 + 0.4 * sin(t * 30));
      });
    });
    if (hurt) for (const [x, y, r] of [[-30, -250, 26], [96, -240, 34], [60, -70, 22]].slice(0, Math.ceil(hurt * 3))) { glow(x, y, r * 2, '#ff7a2eee'); smoke(x, y, t, 0.8); }
    smoke(150, -340, t, 0.8, '#3c4a38');
  }

  // ---------- Drill Wyrm: erupts from the ground ----------
  function wyrm(t) {
    const o = '#ff5a2e', n = 15, pts = [];
    for (let i = 0; i < n; i++) { const u = i / (n - 1); pts.push([150 - 250 * u + 26 * sin(u * 5 + t), -20 - 330 * sin(u * 2.35) ** 1 * (0.95) + 10 * sin(t * 2 + i * 0.5), 34 + 24 * sin(min(1, u * 1.3) * 1.7)]); }
    for (const [x, y, w] of [[96, 2, 70], [150, 8, 86], [206, 2, 62]]) poly([x - w / 2, 8, x - w / 4, y - 26, x + w / 6, y - 32, x + w / 2, 8], '#5a3b30', { kind: 'stone', seed: x });
    for (let i = 0; i < n; i++) {
      const [x, y, r] = pts[i], q = pts[min(n - 1, i + 1)], p = pts[max(0, i - 1)], a = Math.atan2(q[1] - p[1], q[0] - p[0]);
      at(x, y, a, 1, () => {
        glow(0, 0, r * 1.2, o + '99'); ball(0, 0, r * 0.8, '#3a1c22', { kind: 'flesh', seed: i });
        solid(`M${-r * 0.5} ${r * 0.98}C${-r * 0.78} ${r * 0.3} ${-r * 0.78} ${-r * 0.4} ${-r * 0.45} ${-r * 0.98}L${r * 0.3} ${-r * 0.9}C${r * 0.06} ${-r * 0.3} ${r * 0.06} ${r * 0.3} ${r * 0.3} ${r * 0.9}Z`, i % 2 ? '#6a5a58' : '#7d4a3c', [-r, -r, r * 1.4, r * 2], { kind: i % 2 ? 'stone' : 'rust', seed: i * 3 });
        for (const s of [1]) solid(`M${-r * 0.4} ${s * r * 0.9}L${-r * 0.75} ${s * r * 1.55}L${r * 0.16} ${s * r * 0.88}Z`, '#cfc4a2', [-r, r * 0.8, r, r * 0.8], { kind: 'stone', seed: i + 7 });
        crack([r * 0.14, -r * 0.6, r * 0.02, -r * 0.1, r * 0.12, r * 0.5], o, 2.4, 0.9 + 0.3 * sin(t * 4 + i));
      });
    }
    const [hx, hy] = pts[n - 1];
    at(hx - 22, hy + 14, 0.5 + 0.06 * sin(t * 2), 1.12, () => {
      glow(-30, 0, 120, o + '88');
      for (const s of [-1, 1]) at(0, s * 18, s * (0.34 + 0.1 * sin(t * 3)), 1, () => { solid(`M40 ${-30 * s}L-18 ${-44 * s}L-104 ${-10 * s}L-112 ${12 * s}L-30 ${16 * s}L36 ${24 * s}Z`.replace(/--/g, ''), '#7d4a3c', [-112, -44, 152, 88], { kind: 'rust', seed: 60 + s }); fangs(s > 0 ? [-104, 8, -88, 12, -72, 13, -56, 14, -40, 15, -24, 16, -8, 18] : [-104, -8, -88, -12, -72, -13, -56, -14, -40, -15, -24, -16, -8, -18], s > 0 ? -24 : 24); });
      c.beginPath(); c.ellipse(-12, 0, 26, 34, 0, 0, TAU); c.fillStyle = ramp(-40, 0, 14, 0, '#ffdf8a', '#ff5a2e', '#3a0d12'); c.fill(); c.strokeStyle = ink; c.lineWidth = 2.6; c.stroke();
      for (let k = 0; k < 10; k++) at(-12, 0, k * TAU / 10 + t * 4, 1, () => { M.trace([-5, -30, 0, -12, 5, -30]); c.closePath(); c.fillStyle = '#d9dee4'; c.fill(); c.strokeStyle = ink; c.lineWidth = 1.5; c.stroke(); });
      solid('M56 -44C22 -66 -22 -62 -42 -42L-20 -30L22 -26L52 -8Z', '#6a5a58', [-42, -66, 98, 58], { kind: 'stone', seed: 70 }); stare(0, -44, 13, 6.5, 0.1, '#ffd23c', t); stare(30, -40, 9, 5, 0.1, '#ffd23c', t);
      for (const [x, a] of [[20, 0.5], [38, 0.8], [54, 1.1]]) at(x, -54, a, 1, () => solid('M-9 6L-2 -50L10 6Z', '#cfc4a2', [-9, -50, 19, 56], { kind: 'stone', seed: x }));
    });
  }

  // ---------- Grave Excavator: a walking wreck with a skull ram ----------
  function excavator(t) {
    const r = '#ff3b2e', jolt = 1.5 * sin(t * 22); ground(190);
    // Rear arm with circular saw.
    at(70, -214, 0.05 * sin(t * 2), 1, () => { pipe([0, 0, 60, -84, 150, -60], '#8a4a2a', 22); pipe([10, -20, 62, -74], '#b9bfc7', 8); at(156, -56, t * 14, 1, () => { const p = []; for (let i = 0; i < 24; i++) { const k = i % 2 ? 40 : 50; p.push(cos(i * TAU / 24) * k, sin(i * TAU / 24) * k); } poly(p, '#a9b0b9', { seed: 80 }); ball(0, 0, 14, '#4b4e55'); }); });
    // Tracks.
    for (const [x, y, s] of [[26, -8, 0.94], [0, 0, 1]]) at(x, y, 0, s, () => { solid('M-118 -62L-92 -78L104 -78L132 -60L136 -22L108 0L-100 0L-126 -22Z', '#34343d', [-126, -78, 262, 78], { seed: 84 }); for (let i = 0; i < 15; i++) block(-112 + i * 17 - ((t * 20) % 17), -5, 10, 8, '#5d616b', { w: 1.5, wear: 0.3 }); for (let i = 0; i < 5; i++) at(-84 + i * 46, -36, t * 2, 1, () => { ball(0, 0, 22, '#6b5a50', { kind: 'rust', seed: i }); ball(0, 0, 8, '#2d2d35'); bolts(0, -15, 13, 8, -13, 8); }); });
    for (const [x, h] of [[96, 76], [118, 58]]) { pipe([x, -200, x, -220 - h], '#4b4038', 18); glow(x, -222 - h, 30, '#ff7a2ecc', 0.7 + 0.3 * sin(t * 13 + x)); smoke(x, -230 - h, t + x, 1.2); }
    at(0, jolt, 0, 1, () => {
      solid('M-112 -84L-130 -150L-84 -196L60 -206L134 -176L142 -88L110 -74Z', '#a8602f', [-130, -206, 272, 132], { kind: 'rust', seed: 90, wear: 2.2, depth: 0.62 });
      solid('M-46 -196L-34 -262L54 -270L88 -202Z', '#8a4a2a', [-46, -270, 134, 74], { kind: 'rust', seed: 92, wear: 1.6 });
      c.fillStyle = ramp(0, -256, 0, -206, '#ff6a3c', '#4a0f14'); M.trace([-24, -252, 42, -258, 60, -210, -32, -206]); c.closePath(); c.fill(); c.strokeStyle = ink; c.lineWidth = 3; c.stroke();
      c.save(); c.clip(); at(8, -208, 0, 1.05, () => zombie(t, 5, -1)); c.restore(); for (let i = 0; i < 4; i++) line([-12 + i * 18, -256, -18 + i * 22, -206], '#14121c', 4);
      for (let i = 0; i < 4; i++) at(-6 + i * 36, -188 - i * 2, 0.1 * sin(i * 4), 1, () => { solid('M-13 22L-13 -10C-13 -24 13 -24 13 -10L13 22Z', '#8d9298', [-13, -24, 26, 46], { kind: 'stone', seed: 94 + i }); line([0, -13, 0, 8], ink, 2.2); line([-6, -7, 6, -7], ink, 2.2); });
      for (const p of [[40, -150, 56, -132, 48, -112, 70, -98], [108, -150, 96, -126, 112, -108]]) crack(p, r, 3, 0.9 + 0.3 * sin(t * 6));
      for (let i = 0; i < 7; i++) { M.trace([-20 + i * 22, -84, -8 + i * 22, -84, 4 + i * 22, -104, -8 + i * 22, -104]); c.closePath(); c.fillStyle = i % 2 ? '#14121ccc' : '#e0a52ecc'; c.fill(); }
      // Skull ram.
      at(-112, -128, -0.03, 1.12, () => { solid('M-50 -14C-52 -48 -16 -66 20 -58C46 -52 54 -24 46 2L34 22L30 42L2 38L-18 46L-34 34L-44 12Z', '#d9cfb0', [-52, -66, 106, 112], { kind: 'stone', seed: 99, depth: 0.62 }); stare(-28, -14, 12, 8, 0.25, r, t); stare(14, -16, 15, 9, -0.2, r, t); solid('M-16 8L-9 -4L-2 10Z', '#1b1716', [-16, -4, 14, 14], { w: 1.4, wear: 0 }); fangs([-36, 32, -24, 38, -12, 42, 0, 37, 12, 38, 26, 40], 20); for (const s of [-1, 1]) solid(s < 0 ? 'M-36 -44L-74 -78L-112 -70L-82 -58L-46 -24Z' : 'M28 -52L50 -98L94 -108L72 -84L48 -34Z', '#b9ae8c', s < 0 ? [-112, -78, 76, 54] : [28, -108, 66, 74], { kind: 'stone', seed: 101 + s }); });
    });
    // Front boom and toothed bucket.
    at(-40, -190, 0.05 * sin(t * 1.7), 1, () => {
      pipe([0, 0, -74, -112, -186, -54], '#b5682f', 28); pipe([-10, -34, -78, -96], '#c3c9d1', 9); pipe([-92, -100, -168, -74], '#c3c9d1', 8); for (const [x, y] of [[0, 0], [-74, -112], [-186, -54]]) { ball(x, y, 17, '#6b5a50', { kind: 'rust' }); ball(x, y, 6, '#26262d'); }
      at(-196, -36, 0.15 * sin(t * 2.3), 1, () => { solid('M40 -18L50 34L16 84L-42 92L-72 58L-58 10L-24 -16Z', '#7b818b', [-72, -18, 122, 110], { seed: 104, wear: 1.6 }); solid('M-58 14L-20 -4L22 4L10 44L-40 62L-68 52Z', '#231c22', [-68, -4, 90, 66], { wear: 0.4 }); for (let i = 0; i < 5; i++) at(-70 + i * 5, 12 + i * 18, 0.5 - i * 0.32, 1, () => solid('M10 -9L-34 0L10 10Z', '#c9ced5', [-34, -9, 44, 19], { seed: 106 + i, wear: 0.6 })); });
    });
  }

  // ---------- Brood Matriarch: armoured spider carrying her nest ----------
  function matriarch(t) {
    const v = '#c24dff', g = '#a6ff4d'; ground(200);
    const leg = (x, y, kx, ky, fx, k, back) => { const s = 7 * sin(t * 3 + k * 1.7), col = back ? '#2c2438' : '#43355a'; solid(`M${x} ${y - 12}L${kx} ${ky - 14 + s}L${kx + (kx < x ? -10 : 10)} ${ky + s}L${kx} ${ky + 12 + s}L${x} ${y + 13}Z`, col, [min(x, kx) - 10, ky - 14, abs(x - kx) + 20, abs(y - ky) + 30], { seed: k }); solid(`M${kx - 10} ${ky - 8 + s}L${kx + 10} ${ky - 8 + s}L${fx + (kx < x ? 6 : -2)} -14L${fx} 4L${fx + (kx < x ? -2 : -8)} -14Z`, tone(col, 0.1), [min(kx, fx) - 10, ky, abs(kx - fx) + 20, -ky], { seed: k + 5 }); ball(kx, ky + s, 11, '#5a4678', { seed: k }); crack([kx, ky - 6 + s, (kx + fx) / 2, ky / 2], v, 1.8, 0.8); };
    for (const [i, q] of [[-20, -150, -110, -276, -190], [10, -160, -20, -300, -96], [40, -160, 130, -290, 150], [60, -150, 210, -250, 252]].entries()) leg(...q, i, true);
    // Egg sac.
    at(96, -176, 0.04 * sin(t * 2), 1 + 0.015 * sin(t * 3), () => {
      const d = 'M-70 10C-80 -60 -20 -112 50 -102C112 -92 138 -30 114 30C92 78 10 92 -34 68C-58 54 -66 36 -70 10Z'; glow(24, -10, 170, g + '66'); solid(d, '#3d5a2c', [-76, -108, 208, 192], { kind: 'flesh', seed: 120, depth: 0.7 });
      c.save(); c.clip(M.P(d)); for (let i = 0; i < 13; i++) { const x = -40 + rnd(i + 2) * 150, y = -78 + rnd(i + 50) * 138, r = 13 + 10 * rnd(i + 9), p = 0.75 + 0.25 * sin(t * 3 + i); glow(x, y, r * 2, g + 'cc', p); c.beginPath(); c.ellipse(x, y, r, r * 1.15, 0, 0, TAU); c.fillStyle = ramp(x, y - r, x, y + r, '#e8ffa8', '#79c23a', '#2f5a22'); c.fill(); c.strokeStyle = '#1b2a14'; c.lineWidth = 2; c.stroke(); c.beginPath(); c.ellipse(x + 2, y + 2, r * 0.4, r * 0.55, 0.4, 0, TAU); c.fillStyle = '#16240fcc'; c.fill(); } c.restore();
      c.strokeStyle = ink; c.lineWidth = 2.6; c.stroke(M.P(d));
      for (let i = 0; i < 5; i++) { const x = -44 + i * 36; solid(`M${x - 16} ${-70 - 22 * sin((i + 1) / 2)}L${x + 2} ${-132 - 14 * sin((i + 1) / 2)}L${x + 18} ${-66 - 24 * sin((i + 1) / 2)}Z`, '#2c2438', [x - 16, -146, 34, 70], { seed: 130 + i }); }
    });
    solid('M-74 -128C-70 -184 -14 -208 40 -190C74 -176 78 -132 56 -108C20 -84 -50 -88 -74 -128Z', '#3a2f4f', [-74, -206, 152, 118], { seed: 135, wear: 1.8, depth: 0.66 }); for (const p of [[-20, -184, -6, -164, -14, -146, 6, -128], [34, -176, 26, -150, 42, -126]]) crack(p, v, 3, 0.9 + 0.3 * sin(t * 4));
    for (const [i, q] of [[-40, -116, -150, -214, -236], [-14, -106, -70, -186, -130], [30, -106, 110, -190, 106], [52, -116, 190, -184, 214]].entries()) leg(...q, i + 4, false);
    at(-92, -138, 0.05 * sin(t * 2.2), 1.15, () => {
      for (const [x, y, a] of [[-24, -34, -0.7], [-2, -44, -0.25], [22, -42, 0.2], [40, -30, 0.6]]) at(x, y, a, 1, () => solid('M-8 8L0 -46L10 8Z', '#8d7ab0', [-8, -46, 18, 54], { seed: x }));
      solid('M-52 -2C-52 -38 -16 -50 18 -44C48 -38 56 -10 40 14C20 34 -30 34 -52 -2Z', '#4d3c69', [-52, -48, 104, 78], { seed: 140, depth: 0.66 });
      for (const [x, y, w] of [[-34, -8, 9], [-12, -14, 12], [14, -14, 9], [-26, -26, 5], [-2, -32, 5], [18, -30, 4]]) stare(x, y, w, w * 0.62, 0.1, g, t);
      for (const s of [0, 1]) at(-30 + s * 34, 16, 0.12 * sin(t * 4 + s), 1, () => solid('M-12 -6L14 -8C20 14 8 40 -14 56C-8 34 -16 18 -12 -6Z', '#cfc4a2', [-16, -8, 34, 64], { kind: 'stone', seed: 142 + s }));
      glow(-28, 52, 16, g + 'cc'); line([-34, 58, -34, 78 + 8 * sin(t * 5)], g, 3);
    });
  }
  return { king, wyrm, excavator, matriarch };
}
