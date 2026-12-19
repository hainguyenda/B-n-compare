// The bunker itself: poured concrete, riveted steel and lived-in rooms, seen in cross-section.
import { materials, rnd, tone, ink } from './bunker-boss.js';
const { sin, cos, PI, max, min, floor, abs } = Math;
const TAU = 2 * PI;
export const S = 300; // Surface.
const ROWY = [326, 400, 474, 548], RH = 60, CW = 122, STEP = 130, SHAFT = [604, 640];
// [code, machine, level, row, column] ; columns run outwards from the shaft.
export const rooms = [
  ['IT', 'vault', 2, 0, 1], ['JP', 'seismic', 3, 0, -1], ['DE', 'magnet', 4, 1, -1], ['KR', 'tesla', 4, 1, 1], ['ID', 'pedal', 5, 1, -2],
  ['IN', 'gong', 6, 0, -2], ['TR', 'flame', 7, 2, -1], ['SE', 'forge', 7, 2, 1], ['CA', 'freeze', 8, 1, 2], ['MX', 'spikes', 8, 2, -2],
  ['EG', 'mirror', 9, 0, 2], ['PL', 'cart', 9, 3, 1], ['AU', 'drones', 10, 1, 3], ['NG', 'drill', 10, 3, 3], ['ZA', 'sonic', 11, 2, 2], ['SA', 'dome', 12, 3, -1],
];
const look = { vault: ['#7f7a6e', '#ffd98a'], seismic: ['#5f6f72', '#9dffe0'], magnet: ['#6f6878', '#e6c7ff'], tesla: ['#5a6a7c', '#9fe6ff'], pedal: ['#6f7a5c', '#ffe9a0'], gong: ['#8a6248', '#ffcf7a'], flame: ['#7a5a50', '#ffab6b'], forge: ['#70564c', '#ff9a4d'], freeze: ['#6c8796', '#c9f3ff'], spikes: ['#7c6a50', '#ffe0a0'], mirror: ['#86714e', '#ffe9a8'], cart: ['#66605c', '#ffd08a'], drones: ['#5c6c66', '#a8ffd0'], drill: ['#6d6454', '#ffcf7a'], sonic: ['#645c7c', '#d8b8ff'], dome: ['#566a80', '#a8ecff'] };
export function bunkerBase(c, flags, art) {
  const M = materials(c), { ramp, glow, line, at, solid, poly, block, ball: orb, crack, bolts, pipe } = M;
  const fill = (p, f) => { M.trace(p); c.closePath(); c.fillStyle = f; c.fill(); };
  const X = (col) => (col > 0 ? SHAFT[1] + 8 + (col - 1) * STEP : SHAFT[0] - 8 - CW - (-col - 1) * STEP);
  const flag = (code, x, y, w, t = 0) => { const im = flags.get(code); if (!im) return; c.save(); c.translate(x, y); c.drawImage(im, 0, 0, w, w * 0.68); c.fillStyle = ramp(0, 0, w, 0, '#0000', '#0003', '#fff3', '#0002'); c.fillRect(0, 0, w, w * 0.68); c.strokeStyle = ink; c.lineWidth = 1.2; c.strokeRect(0, 0, w, w * 0.68); c.restore(); };
  const pennant = (code, x, h, t) => { line([x, S, x, S - h], ink, 3.4); line([x, S, x, S - h], '#aab0b8', 1.6); c.save(); c.translate(x, S - h); c.transform(1, 0.09 * sin(t * 4 + x), 0, 1, 0, 0); flag(code, 1, 0, 17); c.restore(); };

  // ---------- Sky: towering clouds in evening light ----------
  function cloud(x, y, s, seed) {
    const puffs = Array.from({ length: 13 }, (_, i) => [(-92 + i * 15.5) * s, (-16 - 62 * sin((i + 0.6) / 13 * PI) * (0.55 + 0.55 * rnd(seed + i))) * s, (26 + 20 * rnd(seed + i + 20)) * s]);
    c.save(); c.translate(x, y); c.beginPath(); c.rect(-200 * s, -260 * s, 400 * s, 260 * s); c.clip();
    const pass = (dx, dy, k, f) => { c.fillStyle = f; c.beginPath(); for (const [a, b, r] of puffs) { c.moveTo(a + dx + r * k, b + dy); c.arc(a + dx, b + dy, max(1, r * k), 0, TAU); } if (k > 0.9) c.rect(-104 * s + dx, -34 * s + dy, 212 * s, 40 * s); c.fill(); };
    pass(0, 0, 1, '#8c5f86'); c.clip(); pass(5 * s, -4 * s, 0.93, '#c98295'); pass(10 * s, -10 * s, 0.76, '#eeaa98'); pass(15 * s, -17 * s, 0.5, '#ffd2a6'); c.fillStyle = ramp(0, -90 * s, 0, 0, '#c9829500', '#b0708fcc'); c.fillRect(-200 * s, -90 * s, 400 * s, 92 * s);
    c.restore();
  }
  function sky(t) {
    c.fillStyle = ramp(0, 0, 0, S, '#27345f', '#6c5a8f', '#d9798a', '#ffbe7a'); c.fillRect(0, 0, 1280, S + 4);
    glow(930, 236, 420, '#ffd08acc'); c.beginPath(); c.arc(930, 226, 44, 0, TAU); c.fillStyle = '#fff0c4'; c.fill();
    for (let i = 0; i < 40; i++) { c.fillStyle = '#ffffff' + (rnd(i) > 0.5 ? '88' : '44'); c.fillRect(rnd(i) * 1280, rnd(i + 60) * 90, 1.6, 1.6); }
    cloud(250 + t * 3, 250, 1.5, 3); cloud(690 + t * 2, 214, 1.05, 23); cloud(1130 + t * 3, 262, 1.6, 43);
    for (const [h, col, k] of [[0.8, '#a8657f', 11], [1.1, '#6f4468', 31]]) for (let i = 0; i < 34; i++) {
      const x = i * 40 - 10 + (k % 7), q = (22 + 66 * rnd(i + k) ** 1.6) * h; fill([x, S, x, S - q, x + 8, S - q - 7 * rnd(i), x + 15, S - q + 4, x + 25, S - q - 5 * rnd(i + 3), x + 33, S - q + 6, x + 33, S], col);
      if (h > 1) for (let m = 0; m < 5; m++) if (rnd(i * 7 + m) > 0.62) { c.fillStyle = '#ffc46b77'; c.fillRect(x + 6 + (m % 3) * 8, S - q + 12 + (m >> 1) * 13, 3.5, 6); }
    }
    for (const [x, k] of [[170, 1], [1040, 1.3]]) for (let i = 0; i < 9; i++) { const u = (t * 0.06 + i / 9) % 1; glow(x + 60 * u * k, S - 60 - 190 * u, (14 + 46 * u) * k, '#3a2a44', 0.5 * (1 - u)); }
    c.fillStyle = ramp(0, S - 70, 0, S, '#ffbe7a00', '#ffcf9a66'); c.fillRect(0, S - 70, 1280, 70);
  }
  // ---------- Ground: packed earth, facetted rock and forgotten things ----------
  function soil(t) {
    c.fillStyle = ramp(0, S, 0, 720, '#7d4d35', '#5c3a2e', '#3d2a2d', '#241d2a', '#15121f'); c.fillRect(0, S, 1280, 720 - S);
    for (const [y, col] of [[372, '#6a402f88'], [446, '#4a303088'], [540, '#2d232f99'], [622, '#1c182699']]) { c.beginPath(); c.moveTo(0, 720); for (let x = 0; x <= 1280; x += 32) c.lineTo(x, y + 10 * sin(x * 0.013 + y) + 8 * rnd(x + y)); c.lineTo(1280, 720); c.fillStyle = col; c.fill(); }
    for (let i = 0; i < 420; i++) { const y = S + 14 + rnd(i + 900) * 400; c.fillStyle = i % 2 ? '#ffffff12' : '#00000033'; c.fillRect(rnd(i) * 1280, y, 1 + 3 * rnd(i + 5), 1 + 2 * rnd(i + 8)); }
    for (let i = 0; i < 190; i++) {
      const d = rnd(i + 300) ** 0.55, x = rnd(i + 70) * 1300 - 10, y = S + 30 + d * 390, r = (4 + 17 * rnd(i + 500) ** 2) * (0.45 + d), col = d < 0.35 ? '#6b4936' : d < 0.7 ? '#4b4049' : '#3a3745', p = [];
      for (let k = 0; k < 7; k++) { const a = k * TAU / 7 + rnd(i + k) * 0.5, q = r * (0.75 + 0.4 * rnd(i * 3 + k)); p.push(x + cos(a) * q * 1.25, y + sin(a) * q * 0.85); }
      fill(p, tone(col, -0.35)); fill(p.map((v, k) => (k % 2 ? y + (v - y) * 0.72 - r * 0.16 : x + (v - x) * 0.8 - r * 0.08)), col); fill([x - r * 0.6, y - r * 0.28, x - r * 0.05, y - r * 0.62, x + r * 0.4, y - r * 0.36, x - r * 0.1, y - r * 0.16], tone(col, 0.22));
    }
    for (let i = 0; i < 16; i++) at(40 + rnd(i + 30) * 1200, S + 60 + rnd(i + 61) * 320, rnd(i) * 3, 0.7, () => { line([-9, 0, 9, 0], '#d8ccb0', 3); for (const q of [-1, 1]) for (const k of [-1, 1]) { c.beginPath(); c.arc(q * 10, k * 2, 2.4, 0, TAU); c.fillStyle = '#d8ccb0'; c.fill(); } });
    for (const [x, y, w] of [[20, 438, 150], [1080, 506, 170], [60, 606, 120]]) { pipe([x, y, x + w, y], '#5d6470', 6); for (let i = 0; i < 3; i++) block(x + 14 + i * w / 3, y - 5, 5, 10, '#7a828e', { w: 1.2, wear: 0 }); }
    for (let i = 0; i < 46; i++) { const x = i * 28 + 10 * rnd(i), l = 12 + 30 * rnd(i + 4); line([x, S + 4, x + 4 * sin(i), S + l * 0.5, x + 8 * sin(i * 2), S + l], '#2f1f1c99', 1.6); }
    c.beginPath(); c.moveTo(0, S + 9); for (let x = 0; x <= 1280; x += 5) c.lineTo(x, S - 2 - 5 * rnd(x)); c.lineTo(1280, S + 9); c.closePath(); c.fillStyle = ramp(0, S - 6, 0, S + 9, '#9dba55', '#4d6b32'); c.fill(); line([0, S + 9, 1280, S + 9], '#2a3320', 2);
  }
  // ---------- Rooms ----------
  const jars = (x, y, n, seed) => { for (let i = 0; i < n; i++) { const h = 5 + 5 * rnd(seed + i); c.fillStyle = ['#b5523f', '#5f8a4a', '#4a7094', '#c79a3f', '#8a8f98'][floor(rnd(seed + i * 3) * 5)]; c.fillRect(x + i * 5.4, y - h, 4.2, h); c.fillStyle = '#ffffff44'; c.fillRect(x + i * 5.4, y - h, 1.2, h); } };
  function shelf(x, y, w, seed) { for (const q of [0, 14, 28]) { c.fillStyle = '#2d2620'; c.fillRect(x, y + q, w, 2.6); jars(x + 2, y + q, floor(w / 5.6), seed + q); } line([x, y - 10, x, y + 32], '#2d2620', 2); line([x + w, y - 10, x + w, y + 32], '#2d2620', 2); }
  function crate(x, y, s = 1) { block(x, y - 13 * s, 17 * s, 13 * s, '#8a6238', { w: 1.4, wear: 0.4 }); line([x + 2, y - 11 * s, x + 15 * s, y - 2], '#4d341f', 1.4); }
  function barrel(x, y, col) { block(x, y - 17, 11, 17, col, { w: 1.4, wear: 0.5 }); line([x, y - 12, x + 11, y - 12], ink, 1); line([x, y - 5, x + 11, y - 5], ink, 1); }
  function interior(x, y, w, kind, t, seed) {
    const [wall, lamp] = look[kind] ?? ['#6f6a66', '#ffd98a'];
    c.save(); c.beginPath(); c.rect(x, y, w, RH); c.clip();
    c.fillStyle = ramp(0, y, 0, y + RH, tone(wall, -0.5), tone(wall, -0.18), tone(wall, -0.42)); c.fillRect(x, y, w, RH);
    for (let i = 0; i * 21 < w; i++) { line([x + i * 21, y, x + i * 21, y + RH], '#0000002e', 1.4); line([x + i * 21 + 1.4, y, x + i * 21 + 1.4, y + RH], '#ffffff12', 1); }
    line([x, y + 24, x + w, y + 24], '#0000002e', 1.4);
    for (let i = 0; i < 9; i++) { const u = x + rnd(seed + i) * w, v = y + rnd(seed + i + 9) * RH * 0.6; glow(u, v, 8 + 14 * rnd(seed + i + 3), '#14100e', 0.3); line([u, v, u + 1, v + 12 + 16 * rnd(i + seed)], '#1a141244', 1.6); }
    // Ceiling services and hanging lamps with real cones of light.
    pipe([x, y + 5, x + w, y + 5], '#7d6250', 3); pipe([x, y + 10.5, x + w, y + 10.5], '#59636f', 2);
    const n = max(1, Math.round(w / 64));
    for (let i = 0; i < n; i++) { const u = x + (w * (i + 0.5)) / n; line([u, y, u, y + 13], ink, 1.4); fill([u - 7, y + 17, u - 3, y + 12, u + 3, y + 12, u + 7, y + 17], '#2b2f38'); fill([u - 6, y + 17, u + 6, y + 17, u + 30, y + RH, u - 30, y + RH], lamp + '2c'); glow(u, y + 19, 26, lamp + 'aa'); c.fillStyle = '#fffbe6'; c.fillRect(u - 4.5, y + 16.4, 9, 2.4); }
    c.restore();
  }
  function floorOf(x, y, w) { c.fillStyle = ramp(0, y + RH - 7, 0, y + RH, '#8b8f95', '#4c5058'); c.fillRect(x, y + RH - 7, w, 7); for (let i = 0; i * 7 < w; i++) line([x + i * 7, y + RH - 6, x + i * 7, y + RH], '#23262c88', 1.2); line([x, y + RH - 7, x + w, y + RH - 7], '#d5d9de99', 1); }
  function room([code, id, , r, col], t) {
    const x = X(col), y = ROWY[r], w = id === 'cart' ? CW + STEP : CW, f = y + RH - 7, s = r * 10 + col * 3 + 50;
    interior(x, y, w, id, t, s);
    flag(code, x + 6, y + 17, 17);
    // Furniture behind the crew.
    if (id === 'cart') { for (let i = 0; i < 6; i++) { block(x + 14 + i * 42, y + 2, 6, RH - 8, '#6b4a31', { w: 1.4, wear: 0.5, seed: i }); } line([x, f - 1, x + w, f - 1], '#aab0b8', 2); for (let i = 0; i * 12 < w; i++) block(x + i * 12, f, 6, 4, '#5d412c', { w: 1, wear: 0 }); at(x + 172, f - 8, 0, 0.6, () => art.machines.cart(t * 0.8 + 20)); for (let i = 0; i < 4; i++) orb(x + 196 + i * 9, f - 22, 5, '#4d4a50', { w: 1.2, wear: 0.4, kind: 'stone' }); }
    else if (id === 'drill') { barrel(x + 88, f, '#a3402f'); barrel(x + 101, f, '#c79a3f'); crate(x + 66, f); }
    else if (id === 'spikes' || id === 'pedal') { for (let i = 0; i < 4; i++) { block(x + 78 + i * 10, f - 8, 8, 8, '#7a4a2f', { w: 1.2, wear: 0 }); c.fillStyle = '#6fae4a'; for (const k of [-3, 0, 3]) { c.beginPath(); c.ellipse(x + 82 + i * 10 + k, f - 12 - abs(k), 2.6, 5, k * 0.2, 0, TAU); c.fill(); } } shelf(x + 80, y + 24, 36, s); }
    else if (id === 'flame' || id === 'forge') { for (let i = 0; i < 3; i++) barrel(x + 84 + i * 12, f, ['#a3402f', '#8a6238', '#a3402f'][i]); glow(x + 60, f - 14, 40, '#ff7a2e99', 0.8 + 0.2 * sin(t * 9 + s)); }
    else if (id === 'tesla' || id === 'dome') { block(x + 82, f - 34, 32, 34, '#4b5563', { w: 1.6, wear: 0.6 }); for (let i = 0; i < 6; i++) { c.fillStyle = (floor(t * 4) + i) % 3 ? '#7dffcf' : '#ffcf4a'; c.fillRect(x + 87 + (i % 3) * 8, f - 28 + (i > 2 ? 9 : 0), 4.6, 3.4); } line([x + 86, f - 10, x + 110, f - 10], '#1d2129', 3); }
    else { shelf(x + 84, y + 24, 32, s); crate(x + 66, f, 0.85); }
    at(x + 36, f - 13.5, 0, 0.68, () => art.machines[id](t + 20 + col));
    art.ball(code, x + 24, f - 9.5, 9.5, t + col);
    floorOf(x, y, w);
    // Deep shade at the edges makes the room sit inside the concrete.
    c.save(); c.beginPath(); c.rect(x, y, w, RH); c.clip(); c.strokeStyle = '#05040aaa'; c.lineWidth = 9; c.strokeRect(x - 2, y - 2, w + 4, RH + 4); c.restore();
    c.strokeStyle = ink; c.lineWidth = 2; c.strokeRect(x, y, w, RH);
  }
  function hull(r, a, b) {
    const x = X(a) - 11, w = X(b) + (r === 3 && b === 1 ? CW + STEP : CW) + 11 - x, y = ROWY[r] - 10;
    block(x, y, w, RH + 20, '#8f9296', { kind: 'stone', wear: 3.4, seed: r * 9, w: 2.6, depth: 0.42 });
    for (let i = 0; i < w / 46; i++) { const u = x + 12 + i * 46; line([u, y + 1, u, y + 9], '#4b4e5599', 1.6); line([u, y + RH + 12, u, y + RH + 19], '#4b4e5599', 1.6); }
    bolts(x + 5, y + 5, x + w - 5, y + 5, x + 5, y + RH + 15, x + w - 5, y + RH + 15);
    for (const q of [0, 1]) { const u = q ? x + w : x; block(u - (q ? 2 : 12), y + 24, 14, 13, '#4b5563', { w: 1.8 }); pipe([u + (q ? 10 : -10), y + 30, u + (q ? 25 : -25), y + 30], '#8b929c', 4); }
  }
  // ---------- Surface works ----------
  const bags = (x, n, rows = 2) => { for (let q = 0; q < rows; q++) for (let i = 0; i < n - q; i++) { const p = new Path2D(); p.roundRect(x + i * 13 + q * 6.5, S - 8 - q * 7, 14, 8, 4); solid(p, i % 2 ? '#a08a5f' : '#8f7a52', [x + i * 13 + q * 6.5, S - 8 - q * 7, 14, 8], { w: 1.4, wear: 0.3, seed: i }); } };
  const wire = (x, w) => { for (let i = 0; i < w / 7; i++) { c.beginPath(); c.arc(x + i * 7, S - 7, 6.5, 0, TAU); c.strokeStyle = '#23262ccc'; c.lineWidth = 1.5; c.stroke(); } };
  const trap = (x) => { for (const [a, b] of [[-11, 11], [11, -11], [0, 2]]) pipe([x + a, S + 1, x + b, S - 21], '#6b5a50', 3.6); };
  const post = (code, id, x, dir, t, s = 0.78) => { at(x, S - 16, 0, dir * s, () => art.machines[id](t + 20), s); art.ball(code, x - dir * 12, S - 14, 10, t + x, { look: dir }); bags(x - 26, 4, 1); };
  function turret(x, y, dir, t) { at(x, y, 0, dir, () => { const k = 3 * max(0, sin(t * 7)); for (const q of [-5, 4]) { block(20 - k, q - 2.6, 58, 5.6, '#6b727d', { w: 1.6, wear: 0.5 }); block(70 - k, q - 4, 10, 8.4, '#4b5059', { w: 1.6, wear: 0 }); } solid('M-26 13L-22 -10L-6 -17L22 -13L30 -2L26 13Z', '#69735a', [-26, -17, 56, 30], { seed: 4 }); bolts(-16, 7, 18, 7, 4, -10); if (sin(t * 7) > 0.2) { glow(88, 0, 34, '#ffb04aee'); fill([80, -8, 112, 0, 80, 8], '#fff0b8'); } }, 1); }
  function tower(x, t) { for (const q of [-1, 1]) pipe([x + q * 17, S, x + q * 10, S - 92], '#6e5a4c', 4); for (let i = 0; i < 4; i++) { const y = S - 4 - i * 23, a = 16 - i * 1.7, b = 14.4 - i * 1.7; line([x - a, y, x + b, y - 23], ink, 3.4); line([x - a, y, x + b, y - 23], '#8a7464', 1.6); line([x + a, y, x - b, y - 23], ink, 3.4); line([x + a, y, x - b, y - 23], '#8a7464', 1.6); } block(x - 23, S - 98, 46, 8, '#5d4c40', { w: 1.8 }); art.ball('FR', x - 2, S - 108, 10, t, { look: -1 }); block(x - 23, S - 103, 46, 6, '#7a6656', { w: 1.6 }); at(x - 14, S - 112, 0, -0.62, () => art.machines.lamp(t + 20), 0.62); for (const q of [-20, 20]) line([x + q, S - 98, x + q, S - 126], ink, 3); poly([x - 30, S - 125, x, S - 140, x + 30, S - 125], '#8a3a30', { w: 2 }); }
  function dish(x, y, t) { at(x, y, -0.5 + 0.2 * sin(t), 1, () => { solid('M-19 -3C-13 15 13 15 19 -3Z', '#b5bac0', [-19, -3, 38, 18], { w: 1.8 }); line([0, 2, 0, -14], ink, 2.4); orb(0, -15, 3, '#d9503f', { w: 1.2, wear: 0 }); }); }
  function dome(t, a = 1) {
    c.save(); c.globalAlpha = a; c.beginPath(); c.ellipse(622, S, 452, 222, 0, PI, TAU); c.closePath();
    c.fillStyle = ramp(0, S - 222, 0, S, '#9fefff3d', '#5fd0ff14', '#5fd0ff22'); c.fill(); c.clip();
    c.strokeStyle = '#c8f7ff30'; c.lineWidth = 1.2; c.beginPath(); for (let r = 0; r < 16; r++) for (let k = 0; k < 40; k++) { const x = 160 + k * 24 + (r % 2) * 12, y = S - 228 + r * 15; for (let i = 0; i < 4; i++) { const q = i * PI / 3 + PI / 6; c[i ? 'lineTo' : 'moveTo'](x + 11 * cos(q), y + 11 * sin(q)); } } c.stroke(); c.restore();
    c.save(); c.globalAlpha = a; for (const [w, col] of [[9, '#7fe6ff33'], [4.5, '#9ff0ffaa'], [1.6, '#ffffff']]) { c.beginPath(); c.ellipse(622, S, 452, 222, 0, PI, TAU); c.strokeStyle = col; c.lineWidth = w; c.stroke(); } c.restore();
  }
  // ---------- Tunnels clawed through the earth ----------
  function tunnel(r, side, len, t, put) {
    const y = ROWY[r] + 4, x = side < 0 ? -10 : 1290 - len, p = [];
    for (let i = 0; i <= 24; i++) p.push(x + (len * i) / 24, y + 5 * rnd(i + r * 30 + side)); for (let i = 24; i >= 0; i--) p.push(x + (len * i) / 24, y + 52 + 5 * rnd(i + r * 50 + side));
    c.lineJoin = 'round'; M.trace(p); c.closePath(); c.strokeStyle = '#1b1218'; c.lineWidth = 7; c.stroke(); c.fillStyle = ramp(0, y, 0, y + 56, '#0a070c', '#1c1318', '#33231f'); c.fill(); put?.(x, y + 52, len);
  }
  function base(level, t) {
    const list = rooms.filter((m) => m[2] <= level), deep = level < 2 ? 0 : max(...list.map((m) => m[3]), 0);
    if (level >= 12) { // Missile silo.
      block(196, S - 14, 92, 330, '#85898e', { kind: 'stone', wear: 3, seed: 77, w: 2.6 }); c.fillStyle = ramp(206, 0, 278, 0, '#0d0f16', '#262b38', '#0d0f16'); c.fillRect(207, S, 70, 306); for (let i = 0; i < 10; i++) { line([207, S + 14 + i * 30, 277, S + 14 + i * 30], '#3b4252', 2); for (const u of [211, 269]) { c.fillStyle = (floor(t * 5) + i) % 4 ? '#ffb04a' : '#fff3c4'; c.fillRect(u, S + 20 + i * 30, 4, 9); } }
      at(242, S + 180, 0, 1, () => { glow(0, 96, 60, '#ff9a3caa'); solid('M-20 78L-20 -70C-20 -104 -8 -126 0 -134C8 -126 20 -104 20 -70L20 78Z', '#d8dbdf', [-20, -134, 40, 212], { seed: 78 }); solid('M-20 -70C-20 -104 -8 -126 0 -134C8 -126 20 -104 20 -70Z', '#b03a2f', [-20, -134, 40, 64], { seed: 79 }); for (const q of [-1, 1]) solid(`M${20 * q} 30L${33 * q} 78L${33 * q} 92L${20 * q} 78Z`, '#b03a2f', [min(20 * q, 33 * q), 30, 13, 62], { wear: 0.4 }); for (const q of [-30, 10, 44]) line([-20, q, 20, q], '#6b7078', 2); flag('TH', -12, -22, 24); bolts(-14, 60, 14, 60); }); for (const u of [214, 270]) pipe([u, S + 210, u > 240 ? 262 : 222, S + 226], '#8b929c', 5);
      block(190, S - 20, 46, 10, '#c79a3f', { w: 2 }); block(250, S - 20, 46, 10, '#c79a3f', { w: 2 });
    }
    for (let r = 0; r <= deep; r++) { const cols = list.filter((m) => m[3] === r).map((m) => m[4]); if (r === 0) cols.push(-1); if (cols.length) hull(r, min(...cols, r === 0 ? -1 : 1), max(...cols, -1)); }
    block(SHAFT[0] - 8, S - 4, SHAFT[1] - SHAFT[0] + 16, ROWY[deep] + RH + 10 - S, '#8f9296', { kind: 'stone', wear: 2.4, seed: 40, w: 2.4 });
    c.fillStyle = ramp(SHAFT[0], 0, SHAFT[1], 0, '#0c0d13', '#2b303c', '#0c0d13'); c.fillRect(SHAFT[0], S, SHAFT[1] - SHAFT[0], ROWY[deep] + RH - S);
    for (let y = S + 8; y < ROWY[deep] + RH; y += 8) line([SHAFT[0] + 8, y, SHAFT[1] - 8, y], '#b98a3c', 1.8); for (const u of [SHAFT[0] + 7, SHAFT[1] - 7]) line([u, S, u, ROWY[deep] + RH], '#8a6a34', 2);
    for (const m of list) room(m, t);
    if (!list.some((m) => m[3] === 0 && m[4] === -1)) { const x = X(-1), y = ROWY[0]; interior(x, y, CW, 'gong', t, 5); block(x + 10, y + 36, 40, 8, '#6b4a31', { w: 1.6 }); block(x + 12, y + 31, 36, 6, '#b9b2a0', { w: 1.4 }); shelf(x + 80, y + 24, 34, 3); crate(x + 60, y + RH - 7); flag('VN', x + 20, y + 16, 19); floorOf(x, y, CW); c.strokeStyle = ink; c.lineWidth = 2; c.strokeRect(x, y, CW, RH); }
    if (list.some((m) => m[1] === 'drill')) at(X(3) + CW + 12, ROWY[3] + 32, 0, 1, () => { const d = 'M0 -30L14 -26L62 0L14 26L0 30Z'; solid(d, '#a4abb5', [0, -30, 62, 60], { seed: 5 }); c.save(); c.clip(M.P(d)); for (let i = 0; i < 6; i++) line([(i * 13 + t * 30) % 72, -32, ((i * 13 + t * 30) % 72) - 12, 32], '#23262c', 4); c.restore(); });
    // Gatehouse.
    if (level < 2) { for (const x of [596, 648]) pipe([x, S, x, S - 34], '#6b4a31', 6); poly([578, S - 30, 622, S - 56, 666, S - 30], '#7a5638', { seed: 2 }); bags(580, 7, 2); at(626, S - 26, -0.05, 0.9, () => art.machines.rifle(t + 20)); art.ball('VN', 616, S - 24, 11, t, { mood: 'scared' }); return; }
    solid(`M560 ${S}L572 ${S - 40}L594 ${S - 52}L650 ${S - 52}L672 ${S - 40}L684 ${S}Z`, '#8f9296', [560, S - 52, 124, 52], { kind: 'stone', wear: 2.6, seed: 60 }); block(596, S - 36, 52, 36, '#4b5563', { w: 2.4, seed: 61 }); for (let i = 0; i < 5; i++) fill([598 + i * 10, S - 1, 604 + i * 10, S - 1, 610 + i * 10, S - 12, 604 + i * 10, S - 12].map((v, k) => (k % 2 ? v : min(647, v))), i % 2 ? '#14121c' : '#d99a2b'); orb(622, S - 22, 8, '#9aa1aa', { w: 1.6 }); bolts(602, S - 30, 642, S - 30);
    if (level >= 6) { turret(594, S - 66, -1, t + 0.4); turret(650, S - 66, 1, t); block(606, S - 84, 32, 32, '#69735a', { seed: 8 }); } art.ball('VN', 622, S - (level >= 6 ? 92 : 62), 11, t); if (level >= 6) block(604, S - 88, 36, 7, '#4b5059', { w: 1.8 }); else at(632, S - 64, -0.05, 0.9, () => art.machines.rifle(t + 20));
    line([608, S - (level >= 6 ? 88 : 50), 608, S - 136], ink, 4); flag('VN', 609, S - 136, 26);
    if (level >= 9) { const all = ['US', 'IT', 'JP', 'BR', 'DE', 'KR', 'FR', 'ID', 'IN', 'GB', 'TR', 'SE', 'MX', 'CA', 'PL', 'EG', 'AU', 'NG', 'ZA', 'AR', 'TH', 'PH', 'SA']; all.slice(0, level * 2 - 2).forEach((q, i) => pennant(q, i < 11 ? 336 + i * 21 : 700 + (i - 11) * 21, 46 + 7 * (i % 2), t)); }
    if (level >= 2) post('US', 'mg', 716, 1, t); if (level >= 3) post('BR', 'bouncer', 530, -1, t); if (level >= 5) tower(452, t); if (level >= 6) post('GB', 'cannon', 800, 1, t, 0.86); if (level >= 11) post('AR', 'crossbow', 384, -1, t, 0.86); if (level >= 12) post('PH', 'twin', 884, 1, t, 0.86);
    if (level >= 4) { dish(level >= 5 ? 452 : 686, level >= 5 ? S - 146 : S - 62, t); wire(level >= 11 ? 318 : 470, 40); wire(level >= 6 ? 930 : 780, 46); } if (level >= 8) { trap(990); trap(1016); trap(304); }
  }
  // Warm evening grade and soft vignette over the finished frame.
  function grade() { const g = c.createRadialGradient(640, 330, 360, 640, 360, 820); g.addColorStop(0, '#0000'); g.addColorStop(1, '#080512b0'); c.fillStyle = g; c.fillRect(0, 0, 1280, 720); c.fillStyle = ramp(0, 0, 0, 720, '#ffb06a12', '#2a1a4a1c'); c.fillRect(0, 0, 1280, 720); }
  return { sky, soil, base, tunnel, dome, grade, cloud, ROWY, RH };
}
