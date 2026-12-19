// Zombie art for the cinematic plane film. Every pose of a walk or wing cycle is painted once
// and reused as a sprite, so a crowd stays cheap and the picture still depends on time alone.
const { sin, cos, PI, abs, floor } = Math;
const ink = '#1d1b2d', RES = 2.5;
const skins = {
  green: ['#d3ee7e', '#93c950', '#4f8a44'],
  mint: ['#c4f0b4', '#78c08a', '#3d7d6c'],
  moss: ['#e6e583', '#b3bb4c', '#70803a'],
  bat: ['#e7b3ea', '#a86fbe', '#5f3d83'],
};
// Each look is a different person: skin, shirt, trousers and whatever is left on the head.
const looks = [
  { skin: 'green', top: '#e0503f', dark: '#97293a', legs: '#3d5687', shirt: 'plaid', hair: 'messy', tone: '#4a3040' },
  { skin: 'mint', top: '#f2ede0', dark: '#a9a6b4', legs: '#474a63', shirt: 'tie', hair: 'side', tone: '#2f2b3c' },
  { skin: 'moss', top: '#f08a2c', dark: '#a8502a', legs: '#4b5a6e', shirt: 'vest', hair: 'hardhat', tone: '#ffc93c' },
  { skin: 'green', top: '#8a5bc7', dark: '#533387', legs: '#37405f', shirt: 'hoodie', hair: 'brain', tone: '#f291a6' },
  { skin: 'mint', top: '#3f86c9', dark: '#265083', legs: '#2f4c78', shirt: 'overalls', hair: 'cap', tone: '#d9433f' },
  { skin: 'moss', top: '#6b7d4b', dark: '#414f38', legs: '#4d5540', shirt: 'army', hair: 'helmet', tone: '#66784a' },
  { skin: 'green', top: '#f0bd3a', dark: '#b0762a', legs: '#6b4a3f', shirt: 'stripes', hair: 'mohawk', tone: '#ff5d8f' },
  { skin: 'mint', top: '#e98aa5', dark: '#a4506f', legs: '#54466e', shirt: 'plaid', hair: 'long', tone: '#7a3f2c' },
];
const batLook = { skin: 'bat', top: '#4d3a69', dark: '#2c2344', legs: '#3a2f55', shirt: 'bat', hair: 'ears', tone: '#8a569f' };

export function planeZombies(c) {
  const sprites = new Map();
  let g = c; // Current target: the stage, or a sprite while it is being painted.
  const paint = (fill, edge, w) => {
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (edge) { g.strokeStyle = edge; g.lineWidth = w; g.stroke(); }
  };
  const shape = (p, fill, edge = ink, w = 2) => {
    g.beginPath();
    g.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
    g.closePath();
    paint(fill, edge, w);
  };
  const line = (p, color, w) => {
    g.beginPath();
    g.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
    paint(null, color, w);
  };
  const oval = (x, y, rx, ry, fill, edge = null, w = 2, a = 0) => {
    g.beginPath();
    g.ellipse(x, y, rx, ry, a, 0, 2 * PI);
    paint(fill, edge, w);
  };
  const curve = (d, fill, edge = ink, w = 2) => {
    const p = new Path2D(d);
    if (fill) { g.fillStyle = fill; g.fill(p); }
    if (edge) { g.strokeStyle = edge; g.lineWidth = w; g.stroke(p); }
  };
  // Sprites cover `w` × `h` units with the origin at (ox, oy).
  function sprite(key, w, h, ox, oy, draw) {
    let s = sprites.get(key);
    if (!s) {
      const art = document.createElement('canvas');
      art.width = w * RES;
      art.height = h * RES;
      const before = g;
      g = art.getContext('2d');
      g.scale(RES, RES);
      g.translate(ox, oy);
      g.lineCap = g.lineJoin = 'round';
      draw();
      g = before;
      s = { art, w, h, ox, oy };
      sprites.set(key, s);
    }
    return s;
  }
  const stamp = (to, s) => to.drawImage(s.art, -s.ox, -s.oy, s.w, s.h);

  // ---------- Head: centred on the skull, looking right ----------
  const skull = 'M-14 -3C-15 -13 -8 -18 1 -18C11 -18 16 -11 15.5 -3C15.3 1 16 4 14.5 8C13 13 7 14.5 1 14C-6 13.5 -9 10 -10.5 6C-13 5 -13.8 1 -14 -3Z';
  function head(L, ko) {
    const [light, mid, low] = skins[L.skin];
    if (L.hair === 'long') curve('M-12 -12C-21 -6 -18 8 -20 17L-13 13L-11 18L-5 10L-4 -10Z', L.tone);
    if (L.hair === 'ears') for (const x of [-9, 9]) {
      shape([x - 5, -11, x + (x < 0 ? -5 : 4), -29, x + 6, -14], mid, ink, 2.2);
      shape([x - 2, -14, x + (x < 0 ? -3 : 3), -24, x + 3, -15], '#6b3560', null);
    }
    const tint = g.createLinearGradient(-9, -17, 8, 15);
    tint.addColorStop(0, light); tint.addColorStop(0.5, mid); tint.addColorStop(1, low);
    curve(skull, tint, ink, 2.6);
    g.save();
    g.clip(new Path2D(skull));
    oval(-10, 8, 9, 11, low + '88');
    for (const [x, y, r] of [[-7, -9, 2], [-9, -4, 1.2], [11, -12, 1.5]]) oval(x, y, r, r * 0.8, low + '99');
    g.restore();
    // Torn ear.
    curve('M-12 -3C-18 -6 -19 2 -14 4L-13 1.5L-11.5 3Z', mid, ink, 1.9);
    // Open jaw with crooked teeth.
    curve('M-3 4C3 6 10 5.5 15 2.5C15.5 8 13.5 12 8 12C2 12 -2 9 -3 4Z', '#5c1733', ink, 1.9);
    oval(8, 10, 4, 1.9, '#e0566b');
    shape([-0.5, 5, 2.6, 5.6, 1.4, 8.2], '#fff8dc', null);
    shape([4, 5.6, 7.4, 5.5, 6, L.skin === 'bat' ? 10.5 : 8.6], '#fff8dc', null);
    shape([9.6, 5, 13.4, 3.8, 12.2, L.skin === 'bat' ? 9.5 : 7.4], '#fff8dc', null);
    shape([2.6, 11.2, 4.2, 8.8, 5.8, 11.8], '#fff8dc', null);
    line([9, 0.4, 9.6, 2], ink, 1.5); line([11.8, 0.2, 12, 1.7], ink, 1.5);
    // One big eye and one small one read clearly even in a crowd.
    const dead = (x, y, r) => { line([x - r, y - r, x + r, y + r], ink, 2.4); line([x - r, y + r, x + r, y - r], ink, 2.4); };
    oval(1, -4.5, 7.2, 7.4, low + 'bb'); oval(11.6, -5, 4.8, 5.8, low + 'bb');
    oval(1.4, -4.6, 5.8, 6, '#fffbe0', ink, 1.7);
    oval(11.4, -5, 3.7, 4.7, '#ffe86b', ink, 1.6);
    if (ko) { dead(1.4, -4.6, 2.5); dead(11.4, -5, 1.8); }
    else {
      oval(3.5, -4, 2.2, 2.4, '#d8232f'); oval(3.9, -4, 1.05, 1.2, ink); oval(2.8, -5, 0.75, 0.75, '#fff');
      oval(12.6, -4.6, 1.5, 1.8, '#d8232f'); oval(12.9, -4.6, 0.7, 0.8, ink);
      line([-5.5, -11.6, 0, -11.4, 6, -8.6], ink, 2.5); line([9, -9.4, 15, -12.2], ink, 2.4);
    }
    g.save(); g.beginPath(); g.ellipse(0, -2, 12.2, 13.4, 0, 3.5, 4.35); paint(null, '#ffffffaa', 1.6); g.restore();
    const t = L.tone;
    if (L.hair === 'messy') curve('M-14 -5L-18 -10L-13 -11L-15 -18L-8 -16L-6 -23L-1 -18L5 -23L6 -17L12 -18L10 -13L3 -14L-2 -12L-6 -13L-9 -8L-11 -9Z', t);
    if (L.hair === 'side') { curve('M-14 -4C-17 -17 -5 -22 4 -20C10 -20 14 -17 15 -12C8 -16 2 -14 -5 -13C-9 -12 -10 -8 -11 -5Z', t); line([-8, -16, 2, -18, 8, -17], '#6f6a88', 1.3); }
    if (L.hair === 'long') curve('M-14 -2C-18 -16 -6 -23 4 -20C12 -19 15 -14 15 -10C9 -15 4 -14 -2 -14C-8 -12 -10 -6 -11 0Z', t);
    if (L.hair === 'mohawk') shape([-13, -11, -19, -18, -12, -18, -13, -26, -6, -21, -4, -30, 1, -21, 6, -28, 8, -18, 2, -15, -6, -14], t, ink, 2.2);
    if (L.hair === 'brain') {
      curve('M-13 -8C-17 -18 -9 -23 -5 -21C-2 -25 5 -24 6 -21C12 -22 14 -16 13 -11L8 -13L4 -10.5L0 -13.5L-4 -11L-8 -12.5Z', t);
      curve('M-9 -15C-6 -19 -3 -14 -1 -18M2 -20C1 -16 6 -18 6 -14M9 -19C7 -16 10 -15 10 -13', null, '#b54a6b', 1.5);
    }
    if (L.hair === 'hardhat') { curve('M-14 -9C-15 -22 -6 -25 1 -25C9 -25 15 -20 15 -10Z', t); curve('M-3 -24.5C-3 -27 5 -27 5 -24.5L5 -11L-3 -11Z', '#ffe17a', ink, 1.5); shape([-17, -10, 20, -10, 19, -7, -16, -7], '#e39a25', ink, 1.9); }
    if (L.hair === 'cap') { curve('M-14 -9C-15 -21 -5 -23 2 -23C10 -22 14 -17 14 -11Z', t); shape([4, -13, 22, -12, 23, -9, 5, -9], '#9c2836', ink, 1.9); oval(3, -17, 3.6, 3.2, '#fff3d6'); }
    if (L.hair === 'helmet') { curve('M-16 -6C-18 -21 -7 -25 1 -25C11 -25 17 -19 16 -10C6 -13 -4 -12 -9 -5Z', t); curve('M-11 -13C-7 -17 -3 -13 -6 -10M3 -21C7 -22 10 -18 7 -16', null, '#48583a', 2.6); line([-9, -19, -3, -22], '#a8b97e', 1.8); }
    if (L.shirt === 'tie' || L.shirt === 'stripes') { line([-10, 2, -5, 6], '#7a2440', 1.4); for (const k of [0, 1, 2]) line([-9.5 + k * 1.9, 3.8 + k * 1.2, -8 + k * 1.9, 1.8 + k * 1.2], '#7a2440', 1.1); }
  }

  // ---------- Torso: torn shirt with bites ----------
  const coat = 'M-12 -9C-8 -13 4 -13 9 -9C12 -3 11 4 10 9L6 6L4 11L0 7L-4 11.5L-7 7L-11 10C-13 4 -14 -4 -12 -9Z';
  function torso(L) {
    const tint = g.createLinearGradient(-8, -12, 8, 11);
    tint.addColorStop(0, L.top); tint.addColorStop(0.45, L.top); tint.addColorStop(1, L.dark);
    curve(coat, tint, ink, 2.4);
    g.save();
    g.clip(new Path2D(coat));
    if (L.shirt === 'plaid') { for (const y of [-6, 0, 6]) line([-15, y, 13, y], L.dark + 'aa', 2); for (const x of [-7, 0, 7]) line([x, -13, x, 12], L.dark + '88', 1.8); }
    if (L.shirt === 'stripes') for (const y of [-7, -1, 5]) line([-15, y, 13, y], '#fff3cf', 2.6);
    if (L.shirt === 'vest') { shape([-15, -1, 14, -1, 14, 3, -15, 3], '#fff5a8', null); line([-4, -13, -4, 12], '#fff5a8', 2.8); line([6, -13, 6, 12], '#fff5a8', 2.4); }
    if (L.shirt === 'tie') { shape([2, -12, 7, -11, 6, 3, 3.6, 6, 1.6, 2], '#c73a44', ink, 1.3); line([-8, -4, -4, -4], L.dark, 1.6); }
    if (L.shirt === 'overalls') { shape([-7, -3, 9, -3, 11, 13, -9, 13], '#2f5688', ink, 1.6); line([-6, -12, -5, -3], '#2f5688', 3.4); line([6, -12, 7, -3], '#2f5688', 3.4); oval(-5, -2, 1.5, 1.5, '#ffd257'); oval(7, -2, 1.5, 1.5, '#ffd257'); }
    if (L.shirt === 'hoodie') { curve('M-5 4C-4 0 7 0 8 4L9 9L-6 9Z', L.dark, null); line([1, -9, 0, -3], '#f4eaff', 1.4); line([5, -9, 5, -4], '#f4eaff', 1.4); }
    if (L.shirt === 'army') { oval(-7, -4, 4, 2.6, L.dark); oval(4, 3, 4, 2.4, L.dark); line([-13, -11, 11, 8], '#332e31', 3); }
    if (L.shirt === 'bat') { oval(2, 0, 6, 8, '#a86fbe'); line([-1, -3, 5, -3], '#5f3d83', 1.3); line([-1, 1, 5, 1], '#5f3d83', 1.3); }
    g.restore();
    if (L.shirt !== 'bat') { // Bite wound with two ribs.
      shape([-9, 0, -5, -2, -2, 1, -3, 6, -8, 6], '#6d1b35', ink, 1.3);
      line([-8, 1.6, -3.4, 1.4], '#f5ecd0', 1.4); line([-7.8, 4.2, -3.8, 4], '#f5ecd0', 1.4);
    }
  }
  const limb = (p, color, w) => { line(p, ink, w + 3); line(p, color, w); };

  function figure(x, y, kind, t, side, scale, seed = 0, ko = false) {
    const flyer = kind === 'birds' || kind === 'bats', rider = kind === 'flak' || kind === 'ground-air';
    const look = kind === 'bats' ? 8 : abs(floor(seed * 1.37)) % looks.length;
    const steps = ko ? 6 : rider ? 14 : 24, turn = (t * (flyer ? 9 : rider ? 5.8 : 10.8)) / (2 * PI);
    const step = floor((turn - floor(turn)) * steps);
    const mode = flyer ? 2 : rider ? 1 : 0;
    const s = sprite(`z${look}/${mode}/${ko}/${step}`, flyer ? 120 : 72, 96, flyer ? 60 : 28, 58, () => pose(look, flyer, rider, (step / steps) * 2 * PI, ko));
    c.save();
    c.translate(x, y);
    c.scale(side * scale, scale);
    stamp(c, s);
    c.restore();
  }
  function pose(id, flyer, rider, phase, ko) {
    const L = looks[id] ?? batLook, [, mid, low] = skins[L.skin], s = sin(phase), lift = abs(s);
    if (!flyer && !rider) oval(-1, 29, 19, 3.6, '#16182b66');
    g.translate(0, -2.4 * lift);
    g.rotate((rider ? 0.07 : 0.12) + 0.06 * sin(phase + 1));
    if (flyer) for (const j of [-1, 1]) {
      g.save();
      g.scale(j, 1);
      g.rotate(0.1 + 0.5 * s);
      curve('M4 4L16 -20Q30 -31 49 -27Q41 -18 42 -5Q35 -9 31 2Q25 -5 20 6Q14 0 4 8Z', j < 0 ? '#6d3f7d' : '#8a4f97', ink, 2.4);
      for (const p of [[16, -19, 42, -6], [16, -19, 31, 1], [16, -19, 20, 5]]) line(p, '#4b2a5c', 1.5);
      line([7, 0, 16, -19, 46, -26], '#d99be0', 1.7);
      shape([14, -20, 16, -28, 19, -21], '#fff3d6', ink, 1.3);
      g.restore();
    }
    // Back arm, legs, torso, head, front arm.
    const arm = (j) => {
      const a = j * s * 4, hx = 25, hy = -9 + a - (j < 0 ? 4 : 0);
      limb([4, -5, 14, -3 + a * 0.6, hx - 2, hy], j < 0 ? low : mid, 4.2);
      limb([2, -6, 10, -4 + a * 0.4], j < 0 ? L.dark : L.top, 6);
      for (const [dx, dy] of [[6, -3.4], [7, 0], [5.4, 3.2]]) limb([hx, hy, hx + dx, hy + dy], j < 0 ? low : mid, 1.7);
      oval(hx - 0.6, hy, 3.3, 3.2, j < 0 ? low : mid, null);
    };
    const leg = (j) => {
      const swing = j * s, kx = rider ? -3 + 4 * swing : 1 + 7 * swing, fx = rider ? -9 + 5 * swing : -2 + 13 * swing,
        fy = 26 - (rider ? 2 : 3 * Math.max(0, cos(phase) * j));
      limb([-1, 8, kx, 16, fx, fy], mid, 4.4);
      limb([-1, 8, kx, 16, (kx + fx) / 2, (16 + fy) / 2], j < 0 ? '#2e3350' : L.legs, 6.4);
      if (j < 0) { shape([fx - 4, fy - 2, fx + 3, fy - 3, fx + 9, fy + 1, fx + 8, fy + 3, fx - 4, fy + 3], '#4a3630', ink, 1.8); }
      else { oval(fx + 2.6, fy + 0.8, 5.6, 2.7, mid, ink, 1.7); }
    };
    arm(-1);
    leg(-1);
    leg(1);
    torso(L);
    g.save();
    g.translate(3, -18);
    g.rotate(0.1 * sin(phase + 2) - 0.04);
    head(L, ko);
    g.restore();
    arm(1);
  }

  // ---------- Undead vulture ----------
  function birdHead(ko) {
    const tint = g.createLinearGradient(-6, -10, 8, 10);
    tint.addColorStop(0, '#ffc4b4'); tint.addColorStop(0.55, '#e58d86'); tint.addColorStop(1, '#a4506a');
    curve('M-10 0C-11 -9 -4 -12 2 -11C9 -10 11 -5 10 1C9 8 2 10 -4 9C-8 8 -10 5 -10 0Z', tint, ink, 2.3);
    shape([-5, -10, -9, -18, -2, -12, 0, -19, 3, -11], '#463650', ink, 1.7);
    curve('M6 2C12 1 18 3 21 8C15 7 10 9 6 8Z', '#c9812c', ink, 1.8);
    curve('M6 -6C15 -8 24 -3 23 7C20 3 13 3 6 3Z', '#ffc445', ink, 2);
    line([11, -3, 14, -2.4], '#9a5c20', 1.5);
    oval(1.6, -2.6, 5.2, 5.2, '#fffbe0', ink, 1.7);
    if (ko) { line([-1, -5, 4, 0], ink, 2.2); line([-1, 0, 4, -5], ink, 2.2); }
    else { oval(3.2, -2.2, 2, 2.2, '#d8232f'); oval(3.6, -2.2, 0.9, 1, ink); line([-5, -8.6, 7, -6.2], ink, 2.5); }
    line([-7, 3, -3, 6], '#8d3553', 1.3); line([-6.6, 5.6, -3.8, 3], '#8d3553', 1.1);
  }
  function bird(t, seed, gripping, ko = false) {
    const beat = Math.round(8 * sin(t * (gripping ? 21 : 12) + seed));
    stamp(c, sprite(`b${gripping}/${ko}/${beat}`, 116, 92, 60, 60, () => birdPose((beat / 8) * (gripping ? 0.55 : 0.85), gripping, ko)));
  }
  function birdPose(flap, gripping, ko) {
    const wing = (back) => {
      g.save();
      g.translate(-3, -3);
      g.rotate((back ? 0.2 : 0) - flap);
      curve('M-9 4C-15 -10 -22 -22 -22 -34L-16 -30L-16 -42L-9 -34L-6 -47L0 -36L6 -45L8 -32C13 -22 14 -8 10 4Z', back ? '#3c3150' : '#65507a', ink, 2.2);
      if (!back) { curve('M-7 2C-11 -8 -13 -14 -12 -22L-7 -18L-3 -25L2 -18L7 -22C10 -14 10 -6 7 2Z', '#8b6f9c', null); line([-7, -20, -11, -30], '#a58cb4', 1.4); line([0, -22, -1, -34], '#a58cb4', 1.4); }
      g.restore();
    };
    wing(true);
    shape([-13, -1, -33, -8, -28, -1, -36, 3, -28, 6, -30, 12, -12, 8], '#3c3150', ink, 2);
    curve('M-18 0C-14 -11 8 -13 15 -4C18 3 9 12 -3 12C-12 12 -18 7 -18 0Z', '#584569', ink, 2.4);
    curve('M-8 8C-4 3 8 3 12 4C8 11 -2 12 -8 8Z', '#8b6f9c', null);
    limb([12, -6, 18, -13], '#e58d86', 5);
    for (let i = 0; i < 4; i++) oval(8 + i * 3.4, -10 + i * 2.8, 4, 3.6, '#f3ead8', ink, 1.3);
    if (gripping) for (const x of [-3, 6]) limb([x, 10, x + 3, 16, x + 8, 17], '#f0a63a', 2.2);
    g.save();
    g.translate(21, -20);
    birdHead(ko);
    g.restore();
    wing(false);
  }
  return { figure, bird };
}
