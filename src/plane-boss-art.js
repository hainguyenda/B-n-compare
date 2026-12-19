// Boss paintings. Bite points, perches and gun ports sit where plane-bosses.js expects them.
// `hurt` runs from 0 to 1, `dead` stops the engines, `ko` crosses out the eyes.
const { sin, cos, PI, max, min, floor, abs } = Math;
const ink = '#1d1b2d', bone = '#fff3d2', blood = '#5c1733';
const TAU = 2 * PI;
const rnd = (n) => (((sin(n * 12.9898 + 4.137) * 43758.5453) % 1) + 1) % 1;

export function bossArt({ c, puff, fireArt, softArt, dustArt, graphic, GROUND }) {
  const paths = new Map();
  const shapeOf = (d) => paths.get(d) ?? paths.set(d, new Path2D(d)).get(d);
  const paint = (fill, edge, w) => {
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (edge) { c.strokeStyle = edge; c.lineWidth = w; c.stroke(); }
  };
  function curve(d, fill, edge = ink, w = 5) {
    const p = shapeOf(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (edge) { c.strokeStyle = edge; c.lineWidth = w; c.stroke(p); }
  }
  function poly(p, fill, edge = ink, w = 3) {
    c.beginPath();
    c.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.closePath();
    paint(fill, edge, w);
  }
  function line(p, color, w) {
    c.beginPath();
    c.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    paint(null, color, w);
  }
  function oval(x, y, rx, ry, fill, edge = null, w = 3, a = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, a, 0, TAU);
    paint(fill, edge, w);
  }
  function box(x, y, w, h, r, fill, edge = ink, lw = 3) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    paint(fill, edge, lw);
  }
  function at(x, y, a, sx, sy, draw) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(sx, sy);
    draw();
    c.restore();
  }
  function clip(d, draw) {
    c.save();
    c.clip(shapeOf(d));
    draw();
    c.restore();
  }
  function ramp(x, y, x2, y2, ...stops) {
    const g = c.createLinearGradient(x, y, x2, y2);
    stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
    return g;
  }
  // The same mad stare as the zombies: pale ball, red iris, heavy brow. `brow` slants it.
  function eye(x, y, r, white, t, { ko = false, brow = 0, look = -1 } = {}) {
    oval(x, y, r * 1.25, r * 1.28, '#1d1b2d55');
    oval(x, y, r, r * 1.04, white, ink, max(3, r * 0.2));
    if (ko) {
      for (const s of [-1, 1]) line([x - r * 0.48, y - r * 0.48 * s, x + r * 0.48, y + r * 0.48 * s], ink, r * 0.32);
    } else {
      const px = x + look * r * 0.32 + sin(t * 1.9) * r * 0.1, py = y + r * 0.1;
      oval(px, py, r * 0.46, r * 0.5, '#e0262f', '#8a1020', 2);
      oval(px, py, r * 0.2, r * 0.25, ink);
      oval(px - r * 0.2, py - r * 0.24, r * 0.15, r * 0.15, '#fff');
    }
    if (brow) line([x - r * 1.25, y - r * (1.05 - brow), x + r * 1.2, y - r * (1.05 + brow)], ink, r * 0.42);
  }
  const stitch = (x, y, x2, y2, n, color = bone) => {
    line([x, y, x2, y2], color, 2.2);
    const d = Math.hypot(x2 - x, y2 - y), nx = (-(y2 - y) / d) * 6, ny = ((x2 - x) / d) * 6;
    for (let i = 0; i <= n; i++) {
      const u = x + ((x2 - x) * i) / n, v = y + ((y2 - y) * i) / n;
      line([u - nx, v - ny, u + nx, v + ny], color, 2.2);
    }
  };
  // A burnt hole with glowing edges, shared by every wounded boss.
  function wound(x, y, r, t) {
    const p = [], rim = [];
    for (let i = 0; i < 14; i++) {
      const q = r * (0.78 + 0.42 * rnd(i + x)), a = (i / 14) * TAU;
      p.push(x + cos(a) * q * 1.15, y + sin(a) * q * 0.85);
      rim.push(x + cos(a) * (q * 1.15 + 5), y + sin(a) * (q * 0.85 + 5));
    }
    poly(rim, '#3a1b2c', ink, 2.5);
    poly(p, '#190d1c', '#ff7a2e', 2.6);
    for (let i = 0; i < 4; i++) {
      const a = i * 1.7 + x, u = x + cos(a) * r * 1.2, v = y + sin(a) * r * 0.95;
      line([u, v, u + cos(a + 0.5) * r * 0.4, v + sin(a + 0.5) * r * 0.4, u + cos(a) * r * 0.75, v + sin(a) * r * 0.75], ink, 2.8);
    }
    puff(fireArt(), x, y, r * (0.6 + 0.12 * sin(t * 13 + x)), 0.7);
  }

  // ---------- Scrapyard Sky Shark: bites at (-128, 8) ----------
  const SHARK = 'M-188 -16C-172 -56 -112 -90 -28 -90C62 -90 136 -54 184 -10C150 34 92 62 12 64C-42 65 -84 55 -106 34L-90 12C-128 12 -164 2 -188 -16Z';
  function shark(t, jaw, hurt, dead = false, ko = dead) {
    const tail = 15 * sin(t * 5.2);
    const rocket = (y) => {
      if (!dead) {
        const flame = 50 + 18 * sin(t * 43 + y);
        puff(fireArt(), 124, y + 4, 46, 0.8);
        poly([110, y - 10, 110 + flame, y + 3, 110, y + 16], '#ff8f2e', null);
        poly([110, y - 5, 110 + flame * 0.6, y + 3, 110, y + 11], '#fff3bd', null);
      }
      poly([106, y - 8, 122, y - 13, 122, y + 19, 106, y + 14], '#5d6272', ink, 4);
      box(30, y - 13, 82, 32, 9, ramp(0, y - 13, 0, y + 19, '#ff7a5c', '#e23b3b', '#93203c'), ink, 4.5);
      curve(`M32 ${y - 13}C12 ${y - 10} 2 ${y - 2} -3 ${y + 3}C2 ${y + 8} 12 ${y + 16} 32 ${y + 19}Z`, '#ffcf45', ink, 4.5);
      box(54, y - 13, 13, 32, 1, '#fff3d2', ink, 3);
      box(84, y - 16, 8, 38, 2, '#4c4a5c', ink, 3);
      line([38, y - 6, 50, y - 6], '#ffd0bd', 3.5);
    };
    // Tail, fins and the far rocket sit behind the body.
    curve(`M128 -24C158 -20 176 ${-28 + tail * 0.5} 196 ${-82 + tail}C206 ${-92 + tail} 222 ${-90 + tail} 226 ${-84 + tail}L214 ${-50 + tail}L224 ${-42 + tail}L210 ${-4 + tail}C218 ${22 + tail} 230 ${48 + tail} 236 ${70 + tail}C206 ${62 + tail} 184 ${34 + tail * 0.5} 128 22Z`, ramp(0, -80, 0, 70, '#49b5d0', '#2a6f9c', '#1d4470'));
    stitch(192, -30 + tail, 206, 18 + tail, 4);
    curve('M0 -82C22 -108 44 -138 74 -148C84 -150 90 -142 86 -134L76 -118L92 -108L82 -96L94 -70Z', ramp(0, -148, 0, -70, '#5fc9dd', '#2a6f9c'));
    oval(56, -112, 6, 8, ink);
    curve('M-24 46C-12 78 8 104 34 114C44 116 48 108 44 98L38 44Z', ramp(0, 46, 0, 114, '#2f7ea8', '#1d4470'));
    rocket(46);
    curve(SHARK, ramp(0, -90, 0, 64, '#7fe0e6', '#3b9fc4', '#256a9a', '#1c4a78'), null);
    clip(SHARK, () => {
      curve('M-200 -8C-120 14 -20 22 60 14C120 8 160 -4 200 -20L200 90L-200 90Z', ramp(0, 0, 0, 66, '#f6fbe9', '#a9cfd0'), null);
      for (const [x, y, r] of [[-20, -66, 9], [8, -52, 5], [-52, -74, 6], [92, -44, 8], [116, -28, 5], [64, -66, 5]]) oval(x, y, r, r * 0.7, '#1f5d8a88');
      curve('M-160 -54C-110 -86 40 -92 120 -48', null, '#ffffff88', 5);
    });
    curve(SHARK, null, ink, 5.5);
    for (let i = 0; i < 4; i++) curve(`M${-50 + i * 14} -30C${-62 + i * 14} -14 ${-62 + i * 14} 4 ${-50 + i * 14} 18`, null, '#16395e', 5);
    // Rotten flank with ribs, then a riveted plate.
    poly([22, 18, 44, 10, 70, 14, 84, 26, 70, 42, 40, 44, 26, 34], blood, ink, 3.5);
    for (let i = 0; i < 4; i++) line([36 + i * 11, 16 + (i % 2) * 2, 34 + i * 11, 38], bone, 5);
    poly([6, -48, 52, -50, 56, -16, 10, -12], '#ffb84a', ink, 4);
    line([13, -42, 44, -44], '#ffe2a0', 3);
    for (const [x, y] of [[13, -41], [46, -43], [49, -22], [16, -19]]) oval(x, y, 3, 3, '#6d4420');
    stitch(-84, -78, -62, -46, 4, '#16395e');
    // Mouth, upper teeth and the bear-trap jaw.
    const open = 0.1 + 0.55 * jaw;
    poly([-182, -12, -134, 6, -88, 12, -92, 36 + 30 * jaw, -150, 30 + 46 * jaw], blood, ink, 4);
    oval(-118, 26 + 18 * jaw, 25, 8, '#e8566e', null, 0, 0.35);
    for (let i = 0; i < 6; i++) { const x = -178 + i * 15, y = -10 + i * 4.1 - i * i * 0.1; poly([x, y, x + 8, y + 22, x + 15, y + 3.6], bone, ink, 2.2); }
    at(-88, 22, -open, 1, 1, () => {
      for (let i = 0; i < 6; i++) poly([-88 + i * 14, -2, -80 + i * 14, -25, -72 + i * 14, -3], '#e9f1f4', ink, 2.2);
      curve('M12 -12L-80 -7C-94 -4 -96 10 -82 19C-60 29 -18 34 18 24Z', ramp(0, -10, 0, 30, '#d3dde6', '#8996ac', '#56607c'), ink, 5);
      clip('M12 -12L-80 -7C-94 -4 -96 10 -82 19C-60 29 -18 34 18 24Z', () => { for (let i = 0; i < 6; i++) poly([-86 + i * 18, 34, -76 + i * 18, 10, -67 + i * 18, 10, -77 + i * 18, 34], '#ffc93c', null); });
      line([-78, 0, 0, -4], '#ffffffaa', 3);
      oval(0, 5, 11, 11, '#ffcf45', ink, 4);
      line([-5, 0, 5, 10], ink, 3.5);
    });
    eye(-147, -46, 13, '#ffe86b', t, { ko });
    eye(-108, -48, 20, '#fffbe0', t, { ko, brow: -0.32 });
    for (const x of [-172, -164]) oval(x, -24 + (x + 172) * 0.2, 2.6, 4, ink);
    rocket(-58);
    if (hurt > 0.15) wound(120, -22, 17, t);
    if (hurt > 0.45) wound(-22, 40, 18, t);
    if (hurt > 0.7) wound(-32, -62, 14, t);
  }

  // ---------- Ghost Galleon Zeppelin: gun ports at (-116 + 48i, 153) ----------
  const BALLOON = 'M-272 0C-266 -60 -150 -102 0 -102C150 -102 254 -56 272 0C254 56 150 102 0 102C-150 102 -266 60 -272 0Z';
  const SHIP = 'M-186 118C-150 130 60 132 104 116L112 96L150 92C146 130 132 166 108 184C70 198 -100 198 -134 184C-160 172 -178 148 -186 118Z';
  function zeppelin(t, hurt, ko = false) {
    // Propeller and torn tail fins.
    const spin = abs(sin(t * 17));
    line([262, 0, 300, 0], ink, 13); line([262, 0, 299, 0], '#b7853f', 6);
    oval(303, 0, 6, 12 + 42 * spin, '#ffd77a', ink, 4);
    curve('M180 -46C216 -84 250 -112 294 -122L284 -98L304 -86L290 -66L300 -40L238 2Z', ramp(0, -120, 0, 0, '#8a5bd0', '#4a2f86'));
    curve('M180 46C216 80 250 106 290 116L284 94L304 82L290 62L298 38L238 -2Z', ramp(0, 0, 0, 120, '#5a3a9c', '#2f2160'));
    for (const s of [-1, 1]) { oval(262, s * 66, 13, 12, bone, ink, 3); oval(258, s * 66, 3.2, 4, ink); oval(267, s * 66, 3.2, 4, ink); line([258, s * 66 + 11, 268, s * 66 + 11], ink, 3); }
    for (const x of [-156, -66, 34, 124]) { line([x, 76, x * 0.86 - 10, 122], ink, 7); line([x, 76, x * 0.86 - 10, 122], '#d9a866', 3.4); }
    curve(BALLOON, '#c8324a', null);
    clip(BALLOON, () => {
      // Circus stripes that bend around the envelope.
      for (const [ry, col] of [[78, '#ffeccb'], [53, '#c8324a'], [29, '#ffeccb'], [9, '#c8324a']]) oval(0, 0, 276, ry, col, '#7a1d3d55', 2);
      c.fillStyle = ramp(0, -102, 0, 102, '#fff6d833', '#fff6d800', '#3a16554d', '#2a1148b8');
      c.fillRect(-280, -110, 560, 220);
      for (const [x, y, w, h, col] of [[46, -66, 72, 46, '#58b6a5'], [140, 8, 60, 40, '#ffb84a'], [-24, 34, 68, 40, '#8a5bd0']]) {
        poly([x, y, x + w, y + 5, x + w - 6, y + h, x + 4, y + h - 4], col, ink, 3.5);
        for (let i = 0; i < 6; i++) line([x + 5 + i * (w / 6), y - 6, x + 9 + i * (w / 6), y + 6], bone, 2.6);
      }
      curve('M-214 -54C-130 -92 80 -98 190 -60', null, '#ffffffaa', 6);
    });
    curve(BALLOON, null, ink, 6);
    // Face: one mad eye, one patch-sized eye and a grin with a gold tooth.
    curve('M-262 12C-220 34 -150 38 -84 10C-84 46 -116 78 -168 78C-220 76 -252 48 -262 12Z', blood, ink, 5);
    oval(-160, 66, 36, 10, '#e8566e');
    for (let i = 0; i < 8; i++) {
      const x = -250 + i * 20, y = 18 + 17 * sin(((i + 0.4) / 8) * PI);
      poly([x, y - 2, x + 10, y + 21, x + 20, y + 17 * (sin(((i + 1.4) / 8) * PI) - sin(((i + 0.4) / 8) * PI)) - 2], i === 5 ? '#ffc93c' : bone, ink, 2.6);
    }
    for (let i = 0; i < 4; i++) poly([-212 + i * 24, 68 + (i % 3 ? 5 : 0), -202 + i * 24, 48, -192 + i * 24, 69 + (i % 3 ? 5 : 0)], bone, ink, 2.4);
    if (!ko) puff(softArt(), -146, -28, 62, 0.5);
    eye(-212, -22, 19, '#ffe86b', t, { ko });
    eye(-146, -30, 30, '#fffbe0', t, { ko, brow: -0.26 });
    // Captain's hat.
    at(-112, -90, 0.2, 1, 1, () => {
      curve('M-74 10C-66 -14 -44 -22 -34 -24C-26 -50 26 -52 36 -26C50 -24 72 -14 82 8C40 -6 -30 -6 -74 10Z', ramp(0, -48, 0, 10, '#4d3f78', '#2a2148'), ink, 5);
      curve('M-66 4C-30 -12 40 -13 74 3', null, '#ffc93c', 4.5);
      oval(2, -26, 10, 9, bone, ink, 2.5); oval(-2, -27, 2.4, 3, ink); oval(6, -27, 2.4, 3, ink); line([-10, -12, 14, -17], bone, 4); line([-10, -17, 14, -12], bone, 4);
    });
    // Hanging galleon with a lit stern cabin.
    box(64, 74, 78, 40, 4, ramp(0, 74, 0, 114, '#a45f3a', '#6d3a33'), ink, 4.5);
    poly([56, 78, 64, 62, 144, 60, 152, 76], '#c8324a', ink, 4.5);
    for (const x of [74, 98, 122]) { box(x, 84, 14, 18, 5, '#ffe27a', ink, 3); line([x + 7, 85, x + 7, 101], ink, 2); }
    for (let i = 0; i < 4; i++) at(-92 + i * 48, 100, 0.05 * sin(t * 7 + i), -0.8, 0.8, () => graphic.figure(0, 0, 'ground', t * 0.7 + i, 1, 1, i * 3));
    line([-178, 108, 60, 110], ink, 7); line([-178, 108, 60, 110], '#e0a45c', 3.2);
    for (let i = 0; i < 9; i++) line([-168 + i * 28, 108, -167 + i * 28, 124], '#6d3a33', 4);
    curve(SHIP, ramp(0, 96, 0, 196, '#c0764a', '#8c4b3a', '#4f2a35'), null);
    clip(SHIP, () => {
      for (const y of [140, 167, 181]) curve(`M-190 ${y - 6}C-120 ${y + 5} 60 ${y + 5} 150 ${y - 14}`, null, '#4f2a35aa', 3);
      curve('M-190 126C-120 140 60 140 152 112', null, '#ffc93c', 6);
      for (let i = 0; i < 12; i++) oval(-164 + i * 27, 177 - abs(i - 5) * 0.6, 2, 2, '#ffd98a');
    });
    curve(SHIP, null, ink, 5.5);
    curve('M-180 120C-206 116 -222 104 -228 90C-212 92 -190 98 -176 110Z', '#ffc93c', ink, 4);
    for (let i = 0; i < 5; i++) {
      box(-128 + i * 48, 142, 24, 22, 4, '#2a1a2c', '#ffc93c', 3);
      at(-116 + i * 48, 153, 0.5 + PI / 2, 1, 1, () => { box(-7, -4, 14, 23, 3, ramp(-7, 0, 7, 0, '#8d93a8', '#4a4c62'), ink, 3); box(-9, 16, 18, 7, 2, '#5b5e76', ink, 3); });
    }
    if (hurt > 0.2) wound(80, -30, 25, t);
    if (hurt > 0.45) wound(-44, -58, 22, t);
    if (hurt > 0.7) wound(166, 32, 25, t);
    if (hurt > 0.95) wound(-60, 44, 20, t);
  }

  // ---------- The Hungry Twister: base on the ground, face about 320 px above it ----------
  const axis = (t, x, u) => x + cos(t * 2.6 + u * 4) * 26 * (0.4 + u);
  const girth = (u, power) => (34 + 168 * u ** 1.25) * power;
  function twister(t, x, power, anger, front, ko = false) {
    const top = GROUND - 604, y = (u) => GROUND - 4 - 600 * u, solid = min(1, power * 1.8);
    if (!front) {
      // Storm cloud the funnel hangs from, with lightning inside.
      c.globalAlpha = solid;
      const cx = axis(t, x, 1);
      for (const [edge, col] of [[6, ink], [0, '#4a4580']])
        for (let i = 0; i < 9; i++) oval(cx + (i - 4) * 66 * power + 10 * sin(t * 0.9 + i), top + 4 - 22 * rnd(i + 3), 62 * power + edge, 40 * power + edge, col);
      for (let i = 0; i < 8; i++) oval(cx + (i - 3.5) * 68 * power + 10 * sin(t * 0.9 + i), top - 16 - 18 * rnd(i + 9), 50 * power, 28 * power, '#6f69ad');
      c.globalAlpha = 1;
      return;
    }
    const side = (s) => { const p = []; for (let j = 0; j <= 30; j++) { const u = j / 30; p.push([axis(t, x, u) + s * girth(u, power) * (1 + 0.035 * sin(j * 1.9 - t * 9)), y(u)]); } return p; };
    const left = side(-1), right = side(1).reverse();
    c.save();
    c.globalAlpha = solid;
    c.beginPath();
    [...left, ...right].forEach(([a, b], i) => (i ? c.lineTo(a, b) : c.moveTo(a, b)));
    c.closePath();
    paint(ramp(x - 180 * power, 0, x + 180 * power, 0, '#c3d3f2', '#8f9fd6', '#6065a8', '#3b3570'), ink, 6);
    c.clip();
    // Swooshes race around the cone; each is a short bent band, light above dark.
    for (let i = 0; i < 84; i++) {
      const u = ((i * 0.618 + t * 0.05) % 1), w = girth(u, power), turn = ((t * (1.1 + 0.5 * rnd(i)) + rnd(i + 7) * 2) % 2) - 0.1,
        a = PI * (1.35 - turn), z = a - (0.6 + 1.1 * rnd(i + 2));
      if (a < 0.05 || z > PI - 0.05) continue;
      c.beginPath();
      c.ellipse(axis(t, x, u), y(u), w, 14 + 20 * u, 0, max(0, z), min(PI, a));
      paint(null, i % 3 === 0 ? '#eef5ffdd' : i % 3 === 1 ? '#4a4a8abb' : '#b9c8f2cc', 4 + 8 * u);
    }
    c.restore();
    c.globalAlpha = solid;
    // The cloud deck closes over the top rim.
    for (const [edge, col] of [[5, ink], [0, '#5d579a']])
      for (let i = 0; i < 6; i++) oval(axis(t, x, 1) + (i - 2.5) * 76 * power, top + 2 + 9 * sin(i * 2.1 + t), 50 * power + edge, 24 * power + edge, col);
    for (let i = 0; i < 6; i++) oval(axis(t, x, 1) + (i - 2.6) * 76 * power, top - 6 + 9 * sin(i * 2.1 + t), 38 * power, 14 * power, '#8680c2');
    const base = axis(t, x, 0);
    for (let i = 0; i < 16; i++) {
      const a = t * 4 + i * 0.8, near = sin(a);
      puff(dustArt(), base + cos(a) * (70 + 60 * rnd(i)) * power, GROUND - 14 + 9 * near - 14 * rnd(i + 5), (36 + 16 * rnd(i + 2)) * power, 0.75 * solid);
    }
    if (power > 0.35) {
      // Wild face carried by the spin.
      const k = 0.5 + 0.55 * power;
      at(axis(t, x, 0.56) + 6, 300, 0.05 * sin(t * 3), k, k, () => {
        puff(softArt(), -44, -40, 74, 0.35 + 0.4 * anger);
        puff(softArt(), 52, -38, 62, 0.35 + 0.4 * anger);
        eye(-44, -40, 33, '#fffbe0', t, { ko, look: 1 });
        eye(51, -38, 25, '#ffe86b', t, { ko, look: 1 });
        poly([-92, -92 + 8 * anger, -84, -104 + 6 * anger, -8, -58, -14, -46], ink, null);
        poly([98, -88 + 8 * anger, 90, -100 + 6 * anger, 16, -56, 22, -44], ink, null);
        const open = 34 + 44 * anger;
        c.beginPath();
        c.moveTo(-92, 14);
        c.quadraticCurveTo(0, 36, 94, 12);
        c.quadraticCurveTo(84, 26 + open, 2, 30 + open);
        c.quadraticCurveTo(-82, 26 + open, -92, 14);
        c.closePath();
        paint(blood, ink, 6);
        c.save();
        c.clip();
        oval(4, 34 + open, 46, 10 + open * 0.28, '#e8566e');
        c.restore();
        for (let i = 0; i < 8; i++) { const a = -86 + i * 22, q = (v) => 14 + 11 * (1 - (v / 93) ** 2); poly([a, q(a), a + 11, q(a) + 21, a + 22, q(a + 22)], i === 2 ? '#ffc93c' : bone, ink, 2.8); }
        for (let i = 0; i < 4; i++) { const a = -46 + i * 26, b = 27 + open - abs(i - 1.5) * 4; poly([a, b, a + 10, b - 19, a + 20, b], bone, ink, 2.6); }
      });
    }
    c.globalAlpha = 1;
  }

  // ---------- The Ptero King: stands on (-34..18, 94) ----------
  const WING = 'M-28 10C-48 -50 -42 -124 4 -198C62 -250 140 -284 220 -294C192 -264 176 -242 166 -216C188 -208 204 -198 214 -180C188 -174 166 -162 150 -142C164 -130 172 -114 174 -96C152 -100 132 -98 114 -86C122 -70 124 -54 120 -36C96 -46 68 -38 46 12Z';
  const TRUNK = 'M-72 -14C-58 -46 -6 -54 46 -38C84 -26 104 0 92 22C72 46 24 56 -22 50C-58 46 -80 18 -72 -14Z';
  function ptero(t, flap, jaw, hurt, dead = false, ko = false) {
    const beat = dead ? 0.5 : 0.55 * sin(flap);
    const bend = (d, w, col) => { curve(d, null, ink, w + 6); curve(d, null, col, w); };
    const wing = (back) => {
      c.save();
      c.translate(back ? 36 : 8, -14);
      c.rotate((back ? 0.2 : 0) - beat * 0.5);
      c.scale(1, 1 - 0.5 * max(0, -beat));
      curve(WING, back ? ramp(0, -290, 60, 0, '#7a3478', '#43205a') : ramp(160, -290, 0, 0, '#ff9a4d', '#ec4668', '#8a2a72'), ink, 6);
      if (!back) {
        clip(WING, () => {
          for (const [x, y, r] of [[60, -110, 13], [96, -150, 9], [36, -70, 9], [140, -236, 8], [78, -66, 7]]) oval(x, y, r, r * 0.8, '#ffd07a66');
          curve('M-20 4C-34 -60 -30 -120 14 -190C70 -240 140 -272 206 -286', null, '#ffe0a8aa', 12);
        });
        poly([50, -196, 92, -192, 84, -152, 46, -158], '#58b6a5', ink, 3.5);
        for (let i = 0; i < 5; i++) line([54 + i * 8.5, -202 + i, 57 + i * 8.5, -189 + i], bone, 2.6);
      }
      const col = back ? '#a98fa8' : '#ffeec6';
      bend('M6 -192C70 -206 150 -206 206 -182', back ? 4 : 5, col);
      bend('M6 -188C60 -180 124 -146 166 -100', back ? 4 : 5, col);
      bend('M4 -184C40 -150 84 -96 114 -42', back ? 4 : 5, col);
      bend('M6 -192C60 -244 140 -276 212 -290', back ? 6 : 8, col);
      bend('M-24 2C-40 -60 -34 -130 6 -192', back ? 8 : 11, col);
      oval(6, -192, back ? 8 : 11, back ? 8 : 11, col, ink, 4);
      curve('M0 -200C-14 -206 -24 -222 -24 -236C-12 -230 4 -220 12 -204Z', bone, ink, 3.5);
      if (!back && hurt > 0.3) wound(104, -126, 19, t);
      if (!back && hurt > 0.6) wound(34, -118, 15, t);
      c.restore();
    };
    wing(true);
    // Spiked tail.
    for (let i = 0; i < 4; i++) poly([98 + i * 28, 8 - i, 112 + i * 28, -14, 122 + i * 28, 7 - i], bone, ink, 3);
    curve('M66 0C120 14 176 12 222 -2L228 -26L262 8L232 36L224 20C176 40 110 48 60 38Z', ramp(0, -10, 0, 44, '#ff9a5c', '#b23a6e'), ink, 5);
    for (const x of [-18, 34]) {
      const d = `M${x} 34C${x + 12} 52 ${x + 4} 62 ${x - 14} 78`;
      bend(d, 13, '#e8645f');
      for (const k of [-19, 0, 19]) curve(`M${x - 18} 74C${x - 18 + k * 0.8} 74 ${x - 16 + k} 82 ${x - 17 + k} 97C${x - 27 + k * 0.7} 92 ${x - 24} 84 ${x - 18} 74Z`, '#ffcf45', ink, 3);
    }
    curve(TRUNK, ramp(0, -50, 0, 52, '#ffab66', '#ee5d63', '#9c3270'), ink, 5.5);
    curve('M-44 -2C-20 -14 30 -14 58 2C58 24 30 38 0 38C-28 38 -46 22 -44 -2Z', blood, ink, 4);
    for (let i = 0; i < 5; i++) curve(`M${-30 + i * 19} -6C${-38 + i * 19} 8 ${-34 + i * 19} 22 ${-22 + i * 17} 32`, null, bone, 6.5);
    line([-40, 0, 54, 2], bone, 5);
    // Neck under a royal collar.
    const neck = 'M-46 -12C-72 -14 -88 -44 -136 -44';
    curve(neck, null, ink, 42); curve(neck, null, '#ee6a62', 31);
    curve('M-52 -24C-76 -30 -92 -54 -134 -55', null, '#ffc08a', 6);
    const fur = 'M-74 -66C-60 -74 -46 -66 -44 -54C-32 -50 -28 -38 -34 -28C-24 -20 -22 -6 -30 2C-22 12 -26 28 -38 30C-50 34 -62 26 -62 14C-72 6 -72 -8 -66 -16C-76 -24 -78 -36 -72 -44C-82 -50 -82 -60 -74 -66Z';
    curve(fur, ramp(-80, 0, -24, 0, '#ffffff', '#fff6e2', '#d9c7c4'), ink, 5);
    for (const [x, y] of [[-62, -55], [-50, -36], [-62, -28], [-46, -12], [-56, 2], [-40, 16], [-50, 22]]) curve(`M${x} ${y - 6}C${x + 4} ${y} ${x + 4} ${y + 5} ${x} ${y + 6}C${x - 4} ${y + 5} ${x - 4} ${y} ${x} ${y - 6}Z`, ink, null);
    oval(-60, -44, 7, 7, '#ffc93c', ink, 3); oval(-60, -44, 3, 3, '#e2474b');
    at(-140, -46, -0.08 + 0.05 * sin(t * 4), 1.2, 1.2, () => {
      curve('M4 -34C38 -42 70 -58 98 -88C96 -62 84 -46 88 -34C76 -32 66 -22 64 -8C44 -8 28 4 10 12Z', ramp(90, -80, 10, 0, '#ffc93c', '#ec4668'), ink, 5);
      for (const d of ['M16 -20C44 -28 66 -44 84 -66', 'M18 -8C40 -12 56 -18 70 -26']) curve(d, null, '#8a2a7288', 4);
      at(-8, 8, -0.1 - 0.42 * jaw, 1, 1, () => {
        for (let i = 0; i < 6; i++) poly([-34 - i * 19, 0, -43 - i * 19, -18, -52 - i * 19, 1], bone, ink, 2.2);
        curve('M16 -10C-30 -6 -100 -4 -168 4C-120 18 -40 30 6 24Z', ramp(0, -8, 0, 26, '#f27a5c', '#a83a6a'), ink, 5);
        curve('M-20 0C-50 -10 -90 -6 -112 2C-80 8 -40 8 -20 4Z', '#e8566e', null);
      });
      for (let i = 0; i < 7; i++) poly([-40 - i * 19, 10, -49 - i * 19, 32 - i * 1.4, -58 - i * 19, 10], bone, ink, 2.2);
      curve('M22 -20C16 -48 -20 -58 -50 -44C-62 -38 -68 -30 -80 -24C-120 -14 -164 -4 -200 12C-150 16 -50 16 8 14C18 8 24 -4 22 -20Z', ramp(0, -52, 0, 16, '#ffb770', '#f2705f', '#b0406c'), ink, 5.5);
      curve('M-84 -16C-120 -8 -150 0 -176 8', null, '#ffe2b4', 5);
      oval(-96, -5, 5, 3, ink, null, 0, -0.2);
      eye(-54, -27, 14, '#ffe86b', t, { ko });
      eye(-20, -26, 20, '#fffbe0', t, { ko, brow: -0.3 });
      // The crown makes the king easy to spot in a busy frame.
      at(-10, -46, 0.06, 1, 1, () => {
        curve('M-32 4L-40 -42L-20 -22L-2 -54L16 -22L38 -42L30 4C10 -4 -14 -4 -32 4Z', ramp(0, -54, 0, 4, '#fff0a0', '#ffc22e', '#e08a1e'), ink, 5);
        for (const [x, y, col] of [[-40, -44, '#e2474b'], [-2, -56, '#4cc9e8'], [38, -44, '#e2474b']]) { oval(x, y, 6, 6, col, ink, 3); oval(x - 2, y - 2, 1.6, 1.6, '#fff'); }
        for (const [x, col] of [[-18, '#4cc9e8'], [-1, '#e2474b'], [16, '#4cc9e8']]) oval(x, -8, 4.2, 5, col, ink, 2);
      });
    });
    wing(false);
    if (hurt > 0.2) wound(62, -14, 15, t);
  }
  return { shark, zeppelin, twister, ptero };
}
