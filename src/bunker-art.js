// The Bunker Under the Bunker: rooms, machines, zombies and bosses.
// Everything is drawn from time alone, so seeking and export always agree.
import { planeZombies } from './plane-zombies.js';
const { sin, cos, PI, max, min, abs, floor } = Math;
const TAU = 2 * PI, ink = '#1d1b2d', bone = '#fff3d2', blood = '#5c1733', gold = '#ffc93c';
const rnd = (n) => (((sin(n * 12.9898 + 4.137) * 43758.5453) % 1) + 1) % 1;

// Joining order: country, module id, level, room row/column (or 'top' with x on the surface).
export const crew = [
  ['VN', 'rifle', 1, 'hut'], ['US', 'mg', 2, 'top', 742], ['IT', 'vault', 2, 0, 1],
  ['JP', 'seismic', 3, 0, -1], ['BR', 'bouncer', 3, 'top', 520], ['DE', 'magnet', 4, 1, -1], ['KR', 'tesla', 4, 1, 1],
  ['FR', 'lamp', 5, 'top', 430], ['ID', 'pedal', 5, 1, -2], ['IN', 'gong', 6, 0, -2], ['GB', 'cannon', 6, 'top', 856],
  ['TR', 'flame', 7, 2, -1], ['SE', 'forge', 7, 2, 1], ['MX', 'spikes', 8, 2, -2], ['CA', 'freeze', 8, 1, 2],
  ['PL', 'cart', 9, 3, 1], ['EG', 'mirror', 9, 0, 2], ['AU', 'drones', 10, 0, 3], ['NG', 'drill', 10, 3, 2],
  ['ZA', 'sonic', 11, 2, 2], ['AR', 'crossbow', 11, 'top', 338], ['TH', 'silo', 12, 'silo'], ['PH', 'twin', 12, 'top', 960], ['SA', 'dome', 12, 3, -1],
];

export function bunkerArt(c, flags) {
  const zombies = planeZombies(c);
  const paint = (f, e, w) => { if (f) { c.fillStyle = f; c.fill(); } if (e) { c.strokeStyle = e; c.lineWidth = w; c.stroke(); } };
  const cache = new Map(), pathOf = (d) => cache.get(d) ?? cache.set(d, new Path2D(d)).get(d);
  const curve = (d, f, e = ink, w = 3) => { const p = pathOf(d); if (f) { c.fillStyle = f; c.fill(p); } if (e) { c.strokeStyle = e; c.lineWidth = w; c.stroke(p); } };
  const trace = (p) => { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); };
  const poly = (p, f, e = ink, w = 2.6) => { trace(p); c.closePath(); paint(f, e, w); };
  const line = (p, col, w) => { trace(p); paint(null, col, w); };
  const rod = (p, col, w) => { line(p, ink, w + 4); line(p, col, w); };
  const oval = (x, y, rx, ry, f, e = null, w = 2.6, a = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); paint(f, e, w); };
  const box = (x, y, w, h, f, r = 4, e = ink, lw = 2.6) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(f, e, lw); };
  const at = (x, y, a, s, fn, sy = abs(s)) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, sy); fn(); c.restore(); };
  const clip = (d, fn) => { c.save(); c.clip(typeof d === 'string' ? pathOf(d) : d); fn(); c.restore(); };
  const ramp = (x, y, u, v, ...s) => { const g = c.createLinearGradient(x, y, u, v); s.forEach((q, i) => g.addColorStop(i / (s.length - 1), q)); return g; };
  const glow = (x, y, r, col, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, col.slice(0, 7) + '00'); c.globalAlpha *= a; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalAlpha /= a; };
  const bolt = (x, y, u, v, col, t, w = 3) => { const p = [x, y]; for (let i = 1; i < 6; i++) p.push(x + (u - x) * i / 6 + 7 * sin(i * 9 + floor(t * 14) * 5), y + (v - y) * i / 6 + 7 * cos(i * 7 + floor(t * 14) * 3)); p.push(u, v); line(p, col, w + 4); line(p, '#fff', w); };
  const teeth = (x, y, n, step, h, up = 1, f = bone) => { for (let i = 0; i < n; i++) poly([x + i * step, y, x + (i + 0.5) * step, y + h * up * (0.8 + 0.3 * rnd(i + n)), x + (i + 1) * step, y], f, ink, 2); };
  function eye(x, y, r, white, t, { look = -1, brow = 0, ko = false } = {}) {
    oval(x, y, r * 1.22, r * 1.25, '#1d1b2d66');
    oval(x, y, r, r, white, ink, max(2.4, r * 0.2));
    if (ko) for (const s of [-1, 1]) line([x - r * 0.5, y - r * 0.5 * s, x + r * 0.5, y + r * 0.5 * s], ink, r * 0.3);
    else { const u = x + look * r * 0.3 + sin(t * 1.8) * r * 0.1; oval(u, y + r * 0.08, r * 0.46, r * 0.5, '#e0262f', '#8a1020', 1.6); oval(u, y + r * 0.08, r * 0.2, r * 0.24, ink); oval(u - r * 0.2, y - r * 0.2, r * 0.14, r * 0.14, '#fff'); }
    if (brow) line([x - r * 1.2, y - r * (1.05 - brow), x + r * 1.2, y - r * (1.05 + brow)], ink, r * 0.4);
  }

  // ---------- Crew: plain flag balls in miner helmets ----------
  function ball(code, x, y, r, t = 0, { look = 1, mood = 'angry', hat = true } = {}) {
    at(x, y + sin(t * 5 + x) * r * 0.03, 0.04 * sin(t * 3 + x), r / 20, () => {
      c.save();
      c.beginPath(); c.arc(0, 0, 20, 0, TAU); c.clip();
      c.fillStyle = '#ddd'; c.fillRect(-20, -20, 40, 40);
      const im = flags.get(code);
      if (im) c.drawImage(im, -27, -20, 54, 40);
      c.fillStyle = ramp(-12, -18, 12, 20, '#ffffff55', '#ffffff00', '#1d1b2d66'); c.fillRect(-20, -20, 40, 40);
      c.restore();
      oval(0, 0, 20, 20, null, ink, 3);
      for (const s of [-1, 1]) {
        const ex = look * 4 + s * 6.6;
        oval(ex, -2, 5, mood === 'scared' ? 6.2 : 5.2, '#fff', ink, 1.8);
        oval(ex + look * 1.6, -1.4, 1.9, 2.3, ink);
        if (mood === 'angry') line([ex - 5.4, -7.6 + s * -1.5, ex + 5.4, -7.6 + s * 1.5], ink, 2.8);
      }
      if (mood === 'scared') for (const s of [-1, 1]) line([look * 4 + s * 4, -8, look * 4 + s * 11, -6], ink, 2.2);
      if (hat) {
        curve('M-14 -13.5C-13 -26 13 -26 14 -13.5Z', ramp(0, -23, 0, -8, '#ffe17a', '#f2a52c'), ink, 2.8);
        box(-17, -15.5, 34, 4.4, '#e08d25', 2.2, ink, 2);
        oval(look * 6, -19, 3.6, 3.6, '#fffbd8', ink, 1.8); glow(look * 6, -19, 12, '#fff6b0aa');
      }
    });
  }
  const hand = (x, y) => oval(x, y, 3.6, 3.6, '#fff', ink, 1.9);

  // ---------- Machines: drawn to the right of their ball, floor at y = 20 ----------
  const steel = (y, h, a = '#b9c3d6', b = '#5b6682') => ramp(0, y, 0, y + h, a, b);
  const flash = (x, y, t, s = 1) => { const k = s * (0.75 + 0.35 * sin(t * 40)); glow(x, y, 26 * k, '#ff9a2ecc'); poly([x - 4, y - 5 * k, x + 22 * k, y, x - 4, y + 5 * k], '#ffdf6b', null); };
  const machines = {
    rifle(t) { at(4, 0, -0.12, 1, () => { box(-16, -2, 24, 8, '#8a5533', 3); box(4, -2, 44, 5, steel(-2, 5), 2); box(10, -8, 14, 5, '#39415a', 2); flash(50, 0, t, 0.8); }); hand(-4, 4); },
    mg(t) { poly([14, 20, 26, 0, 38, 20], '#5b6682'); at(26, -6, -0.1, 1, () => { box(-18, -8, 34, 16, '#6d7b4f', 4); for (const y of [-5, 2]) box(14, y, 40, 4.5, steel(y, 5), 2); for (let i = 0; i < 5; i++) box(-12 + i * 6, 8 + i * 2.4, 4, 9, gold, 1, ink, 1.4); flash(56, 0, t); }); hand(8, -2); },
    vault(t) { oval(32, -8, 27, 27, steel(-35, 54), ink, 3.4); oval(32, -8, 19, 19, '#7f8aa5', ink, 2.4); at(32, -8, t * 1.4, 1, () => { for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); rod([0, 0, 0, -14], gold, 3); } oval(0, 0, 5, 5, '#e2475a', ink, 2); }); for (let i = 0; i < 8; i++) oval(32 + cos(i * PI / 4) * 23, -8 + sin(i * PI / 4) * 23, 2, 2, ink); hand(10, 2); },
    seismic(t) { box(8, -26, 44, 32, '#39415a', 5); box(12, -22, 36, 24, '#0d3a3e', 3, '#59e0b5', 1.8); const p = []; for (let i = 0; i <= 18; i++) p.push(12 + i * 2, -10 + sin(i * 1.4 + t * 9) * 8 * (i > 6 && i < 13 ? 1 : 0.2)); line(p, '#7dffcf', 2); rod([30, 6, 30, 20], '#8a93ab', 4); rod([58, -24, 58, 18], '#e79a2d', 4); poly([52, 14, 64, 14, 58, 24], '#e2475a'); hand(8, 0); },
    bouncer(t) { at(22, -2, -0.5, 1, () => { box(-14, -12, 40, 24, '#36a866', 9); box(20, -15, 12, 30, '#ffd736', 4); }); for (let i = 0; i < 3; i++) at(52 + i * 9, -30 + 11 * abs(sin(t * 4 + i * 2)), t * 5, 0.62, () => { oval(0, 0, 11, 11, '#fff', ink, 3); for (let k = 0; k < 5; k++) { c.rotate(TAU / 5); poly([0, -4, 4, -9, -4, -9], ink, null); } }); hand(6, 2); },
    magnet(t) { rod([14, 20, 14, -34, 46, -34], '#e79a2d', 6); line([44, -34, 44, -22], ink, 3); at(44, -12, 0.12 * sin(t * 3), 1, () => { curve('M-15 12L-15 -2C-15 -18 15 -18 15 -2L15 12L6 12L6 -1C6 -8 -6 -8 -6 -1L-6 12Z', '#e2405a'); for (const x of [-15, 6]) box(x, 6, 9, 8, '#e9eef6', 1, ink, 2); }); for (let i = 0; i < 4; i++) at(32 + i * 8, 13 - 5 * abs(sin(t * 5 + i)), i + t, 1, () => box(-4, -2, 8, 4, '#9aa5bd', 1, ink, 1.5)); hand(8, 4); },
    tesla(t) { poly([18, 20, 24, -8, 40, -8, 46, 20], '#4c5675'); for (let i = 0; i < 4; i++) oval(32, -12 - i * 7, 12 - i * 1.5, 4.5, i % 2 ? '#e79a2d' : '#b9c3d6', ink, 2); oval(32, -42, 8, 8, '#cfffff', ink, 2.6); glow(32, -42, 30, '#58d8ffcc'); bolt(38, -42, 64, -22, '#4cb8ff', t, 2); hand(10, 4); },
    lamp(t) { rod([22, 20, 30, -8], '#8a93ab', 4); rod([38, 20, 30, -8], '#8a93ab', 4); at(30, -16, -0.12 + 0.12 * sin(t), 1, () => { poly([16, -14, 74, -32, 74, 30, 16, 12], '#fff3a855', null); curve('M-18 -10C-10 -18 8 -17 16 -15L16 13C8 16 -10 16 -18 9Z', '#39415a'); oval(16, -1, 5, 14, '#fffbd0', ink, 2.6); glow(16, -1, 26, '#fff3a8cc'); }); hand(8, 0); },
    pedal(t) { oval(34, 2, 18, 18, null, ink, 7); oval(34, 2, 18, 18, null, '#b9c3d6', 3.4); at(34, 2, t * 8, 1, () => { for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); line([0, 0, 0, -16], '#8a93ab', 2); } }); oval(34, 2, 5, 5, gold, ink, 2); box(48, -32, 14, 26, '#36a866', 3); for (let i = 0; i < 3; i++) box(51, -13 - i * 7, 8, 4, (t * 3 | 0) % 4 > i ? '#d7ff6b' : '#1c5a3c', 1, null); line([34, 2, 52, -8], ink, 2.4); hand(12, 8); },
    gong(t) { rod([14, 20, 14, -34, 54, -34, 54, 20], '#a3402f', 5); at(34, -30, 0.18 * sin(t * 6), 1, () => { line([0, -4, 0, 6], ink, 2); oval(0, 20, 16, 16, ramp(0, 4, 0, 36, '#ffe58a', '#c9812c'), ink, 3); oval(0, 20, 7, 7, '#e0a23a', ink, 2); }); for (const k of [0, 0.5]) { const u = (t + k) % 1; c.globalAlpha *= 1 - u; oval(34, -10, 18 + 26 * u, 18 + 26 * u, null, '#fff3a8', 3); c.globalAlpha /= 1 - u || 1; } rod([4, 2, 18, -8], '#8a5533', 3); oval(19, -9, 5, 5, '#e2405a', ink, 2); },
    cannon(t) { curve('M4 20L8 -10C14 -24 42 -24 48 -10L52 20Z', '#8d94a6'); for (const [x, y] of [[14, 6], [30, -14], [42, 8]]) box(x - 5, y, 9, 5, '#757d92', 1, ink, 1.4); box(20, -8, 24, 12, '#2a2f45', 3); at(36, -2, -0.1, 1, () => { box(-4, -6, 46, 12, steel(-6, 12, '#9aa5bd', '#454e6b'), 3); box(36, -8, 9, 16, '#39415a', 2); flash(48, 0, t, 1.2); }); hand(6, 4); },
    flame(t) { box(8, -18, 18, 38, '#e2405a', 8); box(11, -24, 12, 8, '#8a93ab', 2); line([20, -2, 34, 4], ink, 5); at(34, 0, -0.1, 1, () => { box(-4, -5, 24, 9, '#39415a', 3); for (let i = 0; i < 6; i++) { const u = (t * 2 + i / 6) % 1; glow(24 + 50 * u, -2 - 6 * u, 9 + 16 * u, i % 2 ? '#ff7a2ecc' : '#ffd84ccc', 1 - u * 0.7); } }); hand(30, 4); },
    forge(t) { box(6, -4, 50, 24, '#6d4a3a', 3); box(16, 2, 26, 14, '#ff8f2e', 2); glow(29, 9, 24, '#ffb13ccc'); poly([14, -4, 14, -14, 6, -18, 50, -18, 42, -12, 42, -4], steel(-18, 14)); at(20, -30 + 8 * abs(sin(t * 5)), -0.5, 1, () => { rod([0, 0, 24, 6], '#8a5533', 3); box(18, -3, 12, 17, '#8a93ab', 2); }); hand(16, -24); },
    spikes(t) { box(4, 10, 60, 10, '#6d4a3a', 2); const u = abs(sin(t * 4)); for (let i = 0; i < 5; i++) { at(11 + i * 11, 12, 0, 1, () => { curve(`M-5 0L-4 ${-16 - 18 * u}C-3 ${-24 - 18 * u} 3 ${-24 - 18 * u} 4 ${-16 - 18 * u}L5 0Z`, '#4fa74f'); for (const y of [-6, -14, -22]) line([-7, y * (0.5 + u * 0.8), 7, y * (0.5 + u * 0.8)], bone, 1.6); }); } rod([-2, 18, 4, -6], '#e2405a', 3); hand(4, -8); },
    freeze(t) { box(8, -22, 20, 34, '#58c7e8', 8); oval(18, -8, 6, 6, '#e9fbff', ink, 2); at(32, -2, -0.08, 1, () => { box(-6, -6, 26, 12, '#e9eef6', 4); poly([18, -8, 30, -12, 30, 12, 18, 8], '#58c7e8'); for (let i = 0; i < 7; i++) { const u = (t * 1.6 + i / 7) % 1; at(32 + 42 * u, (rnd(i) - 0.5) * 30 * u, t * 3 + i, 0.5 + 0.5 * u, () => { for (let k = 0; k < 3; k++) { c.rotate(PI / 3); line([-7, 0, 7, 0], '#dffaff', 2.6); } }); } }); hand(28, 4); },
    cart(t) { line([-30, 22, 70, 22], '#8a93ab', 3); for (let i = 0; i < 8; i++) box(-28 + i * 13, 22, 6, 4, '#6d4a3a', 1, ink, 1.2); poly([2, -10, 56, -10, 49, 12, 9, 12], '#a3402f'); for (const x of [17, 41]) at(x, 15, t * 7, 1, () => { oval(0, 0, 7, 7, '#39415a', ink, 2.4); line([-5, 0, 5, 0], '#b9c3d6', 2); }); at(32, -16, -0.15, 1, () => { box(-12, -7, 24, 13, '#6d7b4f', 3); box(10, -4, 32, 6, steel(-4, 6), 2); flash(44, -1, t, 0.9); }); },
    mirror(t) { poly([24, 20, 30, 0, 36, 0, 42, 20], '#d9a441'); at(33, -18, 0.3 * sin(t * 1.5) - 0.3, 1, () => { oval(0, 0, 8, 21, '#f6d271', ink, 3); oval(1, 0, 4.6, 16, '#dffaff', ink, 1.8); glow(4, 0, 22, '#fff3a8cc'); line([5, 0, 60, 6], '#ffb13c', 7); line([5, 0, 60, 6], '#fffbe0', 3); }); hand(16, 0); },
    drones(t) { box(8, 2, 34, 18, '#39415a', 4); box(13, 6, 14, 9, '#59e0b5', 2, ink, 1.6); for (const [i, x, y] of [[0, 18, -20], [1, 48, -32], [2, 58, -8]]) at(x, y + 4 * sin(t * 5 + i * 2), 0.1 * sin(t * 4 + i), 1, () => { for (const s of [-1, 1]) { line([0, 0, s * 12, -5], ink, 3); oval(s * 12, -7, 9 * abs(cos(t * 30)) + 2, 1.8, '#dfe6f2', ink, 1.2); } box(-7, -5, 14, 10, gold, 4); oval(0, 1, 2.6, 2.6, '#e2405a', ink, 1.4); }); hand(8, 4); },
    drill(t) { box(0, -14, 34, 30, gold, 5); for (let i = 0; i < 3; i++) poly([4 + i * 10, 16, 10 + i * 10, 4, 14 + i * 10, 4, 8 + i * 10, 16], ink, null); box(6, -10, 16, 10, '#bfeaff', 2); curve('M34 -14L74 1L34 16Z', steel(-14, 30)); for (let i = 0; i < 4; i++) { const u = ((t * 2 + i / 4) % 1) * 38; line([35 + u, -13 + u * 0.36, 39 + u, 15 - u * 0.36], '#39415a', 2.6); } for (const x of [8, 26]) oval(x, 18, 6, 6, '#39415a', ink, 2.4); },
    sonic(t) { poly([8, -8, 22, -8, 46, -28, 46, 26, 22, 8, 8, 8], '#8a5bd0'); oval(46, -1, 6, 27, '#4a2f86', ink, 2.6); oval(46, -1, 3, 12, gold, ink, 1.8); for (let i = 0; i < 3; i++) { const u = (t * 2 + i / 3) % 1; c.globalAlpha *= 1 - u * 0.8; c.beginPath(); c.arc(38, -1, 20 + 34 * u, -0.7, 0.7); paint(null, '#e3c8ff', 4); c.globalAlpha /= 1 - u * 0.8; } hand(12, 8); },
    crossbow(t) { poly([18, 20, 28, 2, 38, 20], '#6d4a3a'); at(28, -4, -0.22, 1, () => { box(-16, -4, 46, 8, '#8a5533', 3); curve('M18 -30C34 -18 34 18 18 30', null, ink, 8); curve('M18 -30C34 -18 34 18 18 30', null, '#58c7e8', 4.4); line([18, -30, -8, 0, 18, 30], '#fff', 1.8); rod([-8, 0, 46, 0], '#b9c3d6', 2.6); poly([44, -6, 58, 0, 44, 6], '#e2405a'); }); hand(8, 2); },
    silo(t) { box(10, -46, 40, 66, '#2a2f45', 4); box(14, -42, 32, 58, '#151a2c', 2, '#59e0b5', 1.4); at(30, -8 + 2 * sin(t * 3), 0, 1, () => { curve('M-8 18L-8 -12C-8 -24 0 -32 0 -32C0 -32 8 -24 8 -12L8 18Z', '#f4f6fb'); curve('M-8 -12C-8 -24 0 -32 0 -32C0 -32 8 -24 8 -12Z', '#e2405a'); for (const s of [-1, 1]) poly([s * 8, 6, s * 14, 20, s * 8, 18], '#3f8fe0'); oval(0, -4, 3.6, 3.6, '#58c7e8', ink, 1.8); }); hand(8, 4); },
    twin(t) { poly([16, 20, 24, 2, 40, 2, 48, 20], '#4c5675'); box(18, -14, 28, 18, '#3f8fe0', 5); for (const y of [-16, -3]) at(42, y, -0.14, 1, () => { box(-2, -4, 14, 9, '#39415a', 3); for (const k of [-3, 0, 3]) box(10, k - 1, 24, 2.6, '#c9d2e2', 1, ink, 1.4); flash(36, 0, t + y, 0.8); }); hand(10, 2); },
    dome(t) { box(10, 4, 46, 16, '#39415a', 4); oval(33, -8, 13, 13, '#8ff3ff', ink, 2.8); glow(33, -8, 36, '#58d8ffcc'); for (let i = 0; i < 2; i++) oval(33, -8, 22, 7, null, '#dffaff', 2, t * 1.5 + i * 1.5); for (let i = 0; i < 4; i++) oval(17 + i * 10, 12, 2.4, 2.4, ['#e2405a', gold, '#59e0b5', '#58c7e8'][i], ink, 1.2); hand(10, 2); },
  };
  const station = (code, id, x, y, s, t, opt) => at(x, y, 0, s, () => { machines[id](t + 20); ball(code, -14, 1, 19, t, opt); }, abs(s));

  // ---------- Zombies ----------
  const walker = (x, y, s, t, side, seed, ko) => zombies.figure(x, y, 'ground', t, side, s, seed, ko);
  const kinds = {
    walker(t, i = 0) { walker(0, 0, 1, t, 1, i); },
    digger(t) { at(26, -4, 0.5 + 0.6 * sin(t * 7), 1, () => { rod([0, 12, 0, -30], '#8a5533', 3); curve('M-20 -24C-10 -36 10 -36 20 -24C10 -29 -10 -29 -20 -24Z', '#b9c3d6', ink, 2.4); }); walker(0, 0, 1, t, 1, 1.5); oval(12, -39, 4, 4, '#fffbd8', ink, 1.8); glow(12, -39, 24, '#fff3a8cc'); },
    door(t) { walker(-6, 0, 1, t, 1, 3.7); at(20, -6, 0.05 * sin(t * 8), 1, () => { box(-5, -32, 15, 62, steel(-32, 62, '#a9b4ca', '#4c5675'), 3); for (const y of [-26, -2, 22]) oval(2, y, 2, 2, ink); line([-3, -16, 8, -10], ink, 2); }); },
    barrel(t) { at(-17, -8, 0.14, 1, () => { box(-11, -18, 21, 34, '#e2405a', 5); for (const y of [-10, 6]) line([-11, y, 10, y], ink, 2.6); oval(0, -2, 5, 5, gold, ink, 1.8); line([0, -18, 3, -26], bone, 2.6); glow(3, -27, 13, '#ffdf6bff'); }); walker(0, 0, 1, t, 1, 0); },
    crawler(t) { c.save(); c.beginPath(); c.rect(-50, -60, 120, 66); c.clip(); at(0, 6, 0.5, 1, () => walker(0, 0, 1, t * 0.6, 1, 4.6)); c.restore(); line([-22, 4, -8, 2], '#93c950', 6); },
    bat(t) { zombies.figure(0, 0, 'bats', t, 1, 1); },
    rat(t) { const s = sin(t * 14); curve('M-26 6C-46 2 -44 -14 -56 -10', null, ink, 6); curve('M-26 6C-46 2 -44 -14 -56 -10', null, '#e58d86', 3); for (const x of [-16, -4, 10]) line([x, 12, x + 5 * s, 21], ink, 5); curve('M-28 8C-30 -14 6 -18 18 -10C32 -10 42 0 46 6C38 14 12 16 -28 14Z', ramp(0, -16, 0, 16, '#9a8fae', '#5a4a70')); oval(12, -13, 8, 9, '#e58d86', ink, 2.4); oval(46, 6, 3, 2.6, '#e2405a', ink, 1.6); teeth(32, 9, 3, 4, 6); eye(28, -2, 5.6, '#ffe86b', t, { look: 1 }); for (const x of [-18, -8]) line([x, -8, x + 4, 4], '#3f3355', 2); },
    worm(t) { for (let i = 6; i >= 0; i--) oval(-38 + i * 12, 2 + 8 * sin(t * 5 + i * 0.9), 12 + i * 0.8, 12 + i * 0.8, i % 2 ? '#c65f7b' : '#e58d9c', ink, 2.6); const y = 2 + 8 * sin(t * 5 + 6.3); oval(42, y, 17, 18, '#e58d9c', ink, 3); oval(48, y + 1, 10, 13, blood, ink, 2.4); for (let i = 0; i < 8; i++) at(48, y + 1, i * TAU / 8, 1, () => poly([-3, -12, 0, -5, 3, -12], bone, ink, 1.4)); eye(33, y - 14, 5.4, '#fffbe0', t, { look: 1 }); },
    brute(t) { at(0, -22, 0, 1.75, () => walker(0, 0, 1, t * 0.6, 1, 5)); at(52, -34, 0.1 * sin(t * 5), 1, () => { box(-16, -11, 18, 22, '#39415a', 4); curve('M2 -13L38 0L2 13Z', steel(-13, 26)); for (let i = 0; i < 3; i++) { const u = ((t * 2 + i / 3) % 1) * 30; line([4 + u, -12 + u * 0.35, 8 + u, 12 - u * 0.35], ink, 2.2); } }); },
  };

  // ---------- Bosses ----------
  const bosses = {
    // Tunnel Centipede: armoured carriages pulled by a drill-mouthed head, facing left.
    centipede(t, hurt = 0) {
      for (let i = 9; i >= 0; i--) {
        const x = -70 + i * 33, y = 16 * sin(t * 3 + i * 0.7), r = 35 - i * 1.7;
        for (const s of [-1, 1]) { const k = 9 * sin(t * 9 + i * 1.3 + s); rod([x, y + r * 0.5, x + s * 10 + k, y + r + 13, x + s * 6 + k * 1.6, y + r + 27], '#e79a2d', 4); }
        oval(x, y, r * 0.78, r, ramp(0, y - r, 0, y + r, i % 2 ? '#ff9a5c' : '#e8505f', i % 2 ? '#b04a35' : '#7d2148'), ink, 4);
        poly([x - 6, y - r + 3, x + 2, y - r - 14, x + 10, y - r + 4], bone, ink, 2.6); oval(x, y + 2, 7, 9, gold, ink, 2.4); glow(x, y + 2, 18, '#ffdf6baa');
        if (hurt && i % 3 === 1) poly([x - 10, y - 6, x - 2, y - 16, x + 8, y - 6, x + 2, y + 6], '#2a1426', '#ff8a3c', 3);
      }
      const y = 16 * sin(t * 3 - 0.7);
      at(-118, y, 0, 1, () => {
        for (const s of [-1, 1]) curve(`M20 ${s * 34}C-10 ${s * 66} -62 ${s * 58} -74 ${s * 26}C-56 ${s * 36} -34 ${s * 34} -20 ${s * 20}Z`, '#ffcf8a', ink, 4);
        curve('M44 -4C44 -46 8 -58 -20 -44C-44 -32 -46 30 -20 42C10 54 44 40 44 -4Z', ramp(0, -54, 0, 48, '#ffb070', '#e8505f', '#7d2148'), ink, 5);
        at(-34, 4, 0, 1, () => { oval(0, 0, 22, 26, blood, ink, 4); for (let i = 0; i < 10; i++) at(0, 0, i * TAU / 10 + t * 5, 1, () => poly([-5, -24, 0, -9, 5, -24], '#e9eef6', ink, 2)); });
        eye(8, -28, 16, '#fffbe0', t, { brow: -0.3 }); eye(-20, -38, 10, '#ffe86b', t);
        for (const s of [0, 1]) curve(`M${10 + s * 14} -50C${4 + s * 20} -84 ${-20 + s * 24} -92 ${-38 + s * 26} ${-96 - s * 6}`, null, ink, 5);
      });
    },
    // Grave Excavator: a rusted digger fused with its zombie driver, facing left.
    excavator(t, hurt = 0) {
      box(-52, 60, 190, 42, '#39415a', 20, ink, 5); for (let i = 0; i < 6; i++) at(-32 + i * 30, 81, t * 3, 1, () => { oval(0, 0, 13, 13, '#8a93ab', ink, 3); line([-9, 0, 9, 0], ink, 3); });
      curve('M-40 60L-44 8L10 -4L14 -66L112 -70L134 -8L134 60Z', ramp(0, -70, 0, 60, '#ffc93c', '#e58a2a', '#9a4b2a'), ink, 5);
      for (let i = 0; i < 5; i++) poly([-34 + i * 34, 60, -20 + i * 34, 40, -6 + i * 34, 40, -20 + i * 34, 60], ink, null);
      box(24, -58, 78, 46, '#26304d', 6, ink, 4); at(62, -20, 0, 1.15, () => { c.save(); c.beginPath(); c.rect(-34, -34, 68, 40); c.clip(); walker(0, 8, 1.05, t, -1, 6); c.restore(); });
      for (const x of [116, 128]) rod([x, -66, x, -96 + (x % 5)], '#5d6272', 6); glow(122, -108, 26 + 4 * sin(t * 8), '#5b5566cc');
      // Headlights are its eyes, the bucket is its mouth.
      eye(-20, 22, 20, '#fffbe0', t, { brow: -0.3 }); eye(26, 20, 13, '#ffe86b', t);
      const a = 0.12 * sin(t * 2);
      at(-34, -2, a, 1, () => {
        rod([0, 0, -62, -76, -132, -30], '#e58a2a', 15); for (const [x, y] of [[0, 0], [-62, -76], [-132, -30]]) oval(x, y, 10, 10, '#5d6272', ink, 3.4);
        at(-134, -22, 0.2 + 0.25 * sin(t * 3), 1, () => { curve('M-34 6C-40 44 20 60 40 30L34 2Z', ramp(0, 0, 0, 52, '#b9c3d6', '#4c5675'), ink, 5); oval(0, 12, 26, 10, blood, ink, 3); teeth(-34, 4, 6, 11.4, 20, -1, '#e9eef6'); });
      });
      for (const [x, y] of [[40, 8], [96, 14]]) { box(x - 9, y - 8, 18, 22, '#8d94a6', 7, ink, 2.6); line([x - 4, y + 2, x + 4, y + 2], ink, 2); line([x, y - 3, x, y + 8], ink, 2); }
      if (hurt) { glow(80, 20, 40, '#ff7a2ecc'); poly([62, 24, 74, 6, 92, 14, 96, 30, 78, 36], '#2a1426', '#ff8a3c', 4); }
    },
    // Spore Queen: a mushroom mother in a glowing nest, facing the viewer's left.
    queen(t, hurt = 0) {
      for (let i = 0; i < 7; i++) { const x = -130 + i * 43, r = 17 + 7 * rnd(i); oval(x, 92, r, r * 1.2, ramp(0, 70, 0, 110, '#d6ff8a', '#5fae4a'), ink, 3.4); glow(x, 92, r * 2, '#b8ff6b99'); oval(x - 4, 90 + 2 * sin(t * 4 + i), r * 0.35, r * 0.45, '#37692f', null); }
      curve('M-44 20C-60 60 -70 92 -96 108L92 108C66 92 58 60 44 20Z', ramp(0, 10, 0, 110, '#ffe9d0', '#e2a6b8', '#8a4f7d'), ink, 5);
      for (const s of [-1, 1]) for (let k = 0; k < 2; k++) { const w = 10 * sin(t * 3 + k + s); const d = `M${s * 40} ${38 + k * 22}C${s * 84} ${24 + k * 26 + w} ${s * 104} ${58 + k * 10} ${s * 128} ${26 + k * 34 + w}`; curve(d, null, ink, 17); curve(d, null, '#e2a6b8', 11); oval(s * 128, 26 + k * 34 + w, 9, 9, '#b8ff6b', ink, 3); }
      curve('M-132 8C-140 -76 -62 -122 0 -122C62 -122 140 -76 132 8C92 34 -92 34 -132 8Z', ramp(0, -122, 0, 26, '#ff7ac0', '#c0358f', '#5f1f72'), ink, 6);
      for (const [x, y, r] of [[-86, -42, 18], [-38, -86, 14], [34, -92, 18], [88, -46, 22], [4, -56, 11], [-112, -8, 9], [112, -2, 10]]) oval(x, y, r, r * 0.8, '#ffe9a8', ink, 3);
      for (let i = 0; i < 9; i++) poly([-96 + i * 22, 22, -86 + i * 22, 34 + 3 * (i % 2), -76 + i * 22, 22], '#5f1f72', null);
      eye(-28, 8, 22, '#fffbe0', t, { brow: -0.28 }); eye(22, 10, 15, '#ffe86b', t);
      curve('M-44 48C-20 60 22 60 42 46C40 80 -38 84 -44 48Z', blood, ink, 4); teeth(-40, 51, 7, 11.5, 13); oval(0, 71, 15, 5, '#e8566e');
      for (let i = 0; i < 14; i++) { const u = (t * 0.25 + rnd(i)) % 1; oval(-140 + 280 * rnd(i + 5), 20 - 170 * u, 3 + 3 * rnd(i), 3 + 3 * rnd(i), '#d6ff8a' + floor(200 * (1 - u)).toString(16).padStart(2, '0')); }
      curve('M-40 -118L-46 -150L-24 -134L-2 -162L20 -134L42 -152L38 -118C14 -126 -16 -126 -40 -118Z', '#b8ff6b', ink, 4);
      if (hurt) for (const [x, y] of [[60, -14], [-66, -70]]) { poly([x - 16, y, x - 4, y - 14, x + 14, y - 4, x + 6, y + 12], '#2a1426', '#ff8a3c', 3.4); glow(x, y, 26, '#ff7a2ebb'); }
    },
    // The Bunker King: the lower bunker is his shell, worn like a hermit crab.
    king(t, hurt = 0) {
      for (const [i, x] of [[0, -96], [1, -40], [2, 60], [3, 116]]) { const k = 8 * sin(t * 3 + i * 1.7); rod([x, 66, x + (x < 0 ? -30 : 30), 92 + k * 0.4, x + (x < 0 ? -22 : 24) + k, 138], '#7fae58', 17); poly([x + (x < 0 ? -40 : 6) + k, 144, x + (x < 0 ? -22 : 24) + k, 126, x + (x < 0 ? -2 : 44) + k, 144], bone, ink, 3); }
      // Shell: two storeys of old rooms.
      box(-70, -118, 236, 190, ramp(0, -118, 0, 72, '#8d94a6', '#5b6682', '#333b57'), 16, ink, 7);
      for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) {
        const x = -54 + k * 73, y = -102 + r * 86, w = 62, h = 70, lit = (r + k) % 2;
        box(x, y, w, h, lit ? ramp(0, y, 0, y + h, '#c7ff7a', '#3f7a3a') : '#1a1430', 5, ink, 4);
        c.save(); c.beginPath(); c.rect(x + 3, y + 3, w - 6, h - 6); c.clip();
        if (lit) walker(x + 26, y + 38, 1.12, t + k, k % 2 ? 1 : -1, k * 2 + r * 3 + 1); else for (const s of [0, 1]) oval(x + 20 + s * 18, y + 32, 5, 6, '#ff4b4b');
        c.restore(); for (let i = 0; i < 3; i++) line([x + 15 + i * 16, y, x + 15 + i * 16, y + h], '#1d1b2d88', 2.6);
      }
      for (let i = 0; i < 9; i++) oval(-60 + i * 27, -111, 3, 3, ink); line([-66, -20, 162, -20], ink, 6);
      rod([130, -120, 130, -168], '#8a93ab', 6); poly([130, -168, 176, -156, 130, -142], '#8a3fb8'); oval(146, -156, 5, 5, bone, ink, 2); rod([40, -120, 40, -142, 64, -142], '#5d6272', 12);
      // Head pushing out of the blast door.
      at(-112, 2 + 4 * sin(t * 2), 0, 1, () => {
        curve('M62 -54C40 -92 -42 -94 -66 -46C-84 -8 -76 48 -40 66C-2 82 52 70 64 40Z', ramp(0, -88, 0, 72, '#cdea7c', '#7fae58', '#3d6a45'), ink, 6.5);
        curve('M-74 18C-40 32 14 30 44 14C42 52 14 72 -20 70C-52 68 -72 46 -74 18Z', blood, ink, 5); oval(-16, 56, 26, 9, '#e8566e');
        teeth(-70, 21, 7, 16, 20); for (let i = 0; i < 4; i++) poly([-50 + i * 22, 64 + (i % 3 ? 4 : 0), -40 + i * 22, 46, -30 + i * 22, 66], i === 1 ? gold : bone, ink, 2.4);
        eye(-12, -22, 25, '#fffbe0', t, { brow: -0.3 }); eye(-54, -20, 15, '#ffe86b', t); for (const x of [-66, -56]) oval(x, 8, 2.6, 4, ink);
        line([24, -62, 44, -40], '#7a2440', 3); for (const k of [0, 1, 2]) line([24 + k * 8, -52 + k * 7, 34 + k * 8, -60 + k * 7], '#7a2440', 2.4);
        // Crown of pickaxes.
        box(-58, -90, 108, 17, gold, 4, ink, 4); for (let i = 0; i < 4; i++) at(-42 + i * 26, -92, -0.18 + i * 0.12, 1, () => { rod([0, 0, 0, -32], '#8a5533', 4.6); curve('M-19 -25C-9 -40 9 -40 19 -25C9 -31 -9 -31 -19 -25Z', '#dfe6f2', ink, 3); }); for (const [x, q] of [[-38, '#e2405a'], [-4, '#58c7e8'], [30, '#e2405a']]) oval(x, -81, 5, 5, q, ink, 2);
      });
      // Claws made of blast doors.
      for (const [x, y, s] of [[-176, 70, 1], [-30, 96, 0.82]]) at(x, y + 6 * sin(t * 3 + x), 0.1 * sin(t * 3 + x), s, () => { rod([58, -20, 24, -6], '#7fae58', 20); for (const k of [-1, 1]) at(6, 0, k * (0.3 + 0.14 * sin(t * 5)), 1, () => { box(-56, k > 0 ? 2 : -26, 62, 24, steel(k > 0 ? 2 : -26, 24), 6, ink, 4); for (const q of [-46, -28, -10]) oval(q, k > 0 ? 14 : -14, 2.6, 2.6, ink); }); oval(12, 0, 12, 12, gold, ink, 4); });
      if (hurt) for (const [x, y] of [[100, -70], [30, 40], [-86, -50]]) { poly([x - 20, y, x - 6, y - 18, x + 16, y - 8, x + 18, y + 10, x - 4, y + 14], '#2a1426', '#ff8a3c', 4); glow(x, y, 34, '#ff7a2ebb'); }
    },
  };

  // ---------- The world: 1280 x 720, surface at y = 232 ----------
  const S = 232, ROW = [262, 350, 438, 526], H = 80;
  const spanX = (col) => (col < 0 ? [618 + col * 158, 152] : [664 + (col - 1) * 158 + 2, 152]);
  function sky(t, night = false) {
    c.fillStyle = night ? ramp(0, 0, 0, S, '#0d1030', '#3a2f6e', '#8a4f7d') : ramp(0, 0, 0, S, '#3b2f7d', '#d95a7c', '#ffb45c'); c.fillRect(0, 0, 1280, S + 6);
    oval(980, 118, 52, 52, night ? '#f3f0dc' : '#ffe9a8'); glow(980, 118, 150, night ? '#cfd8ff66' : '#ffd98aaa');
    for (let i = 0; i < 7; i++) { const x = ((i * 230 + t * 5) % 1520) - 120, y = 40 + 46 * rnd(i); for (const [a, b, r] of [[0, 0, 34], [36, 6, 26], [-34, 8, 24], [8, 10, 44]]) oval(x + a, y + b, r * 1.5, r * 0.5, night ? '#5a4a8a99' : '#ffd0b0aa'); }
    for (let i = 0; i < 26; i++) { const x = i * 52 - 20, h = 34 + 76 * rnd(i + 3); box(x, S - h, 40, h + 4, night ? '#2b2557' : '#8a4770', 0, null); poly([x, S - h, x + 12, S - h - 12 * rnd(i), x + 22, S - h + 6, x + 40, S - h - 8, x + 40, S - h + 10, x, S - h + 10], night ? '#2b2557' : '#8a4770', null); for (let k = 0; k < 4; k++) if (rnd(i * 5 + k) > 0.6) box(x + 8 + (k % 2) * 16, S - h + 16 + (k >> 1) * 18, 7, 9, '#ffcf6b99', 0, null); }
    for (let i = 0; i < 9; i++) { const x = 40 + i * 152 + 40 * rnd(i); line([x, S, x + 2, S - 44], '#4a2a50', 7); line([x + 1, S - 24, x - 16, S - 42, x - 22, S - 58], '#4a2a50', 3.4); line([x + 2, S - 32, x + 18, S - 54], '#4a2a50', 3.4); }
  }
  function soil(t) {
    c.fillStyle = ramp(0, S, 0, 720, '#9a5b3c', '#74422f', '#4a2f3a', '#2a2140', '#1a1533'); c.fillRect(0, S, 1280, 720 - S);
    c.beginPath(); c.moveTo(0, S); for (let x = 0; x <= 1280; x += 16) c.lineTo(x, S + (x % 32 ? -3 : 2)); c.lineTo(1280, S + 13); c.lineTo(0, S + 13); paint('#7fae4a', ink, 2.6);
    for (let i = 0; i < 150; i++) { const x = rnd(i) * 1280, y = S + 26 + rnd(i + 200) ** 0.8 * 460, d = (y - S) / 490, r = 3 + 11 * rnd(i + 400) * (0.4 + d); oval(x, y, r, r * 0.7, d < 0.45 ? '#5d3626' : '#3b3557', '#1d1b2d55', 1.6); oval(x - r * 0.25, y - r * 0.25, r * 0.35, r * 0.2, '#ffffff22'); }
    for (let i = 0; i < 14; i++) at(60 + rnd(i + 30) * 1160, S + 40 + rnd(i + 60) * 300, rnd(i) * 3, 1, () => { line([-8, 0, 8, 0], bone, 3.4); for (const s of [-1, 1]) for (const k of [-1, 1]) oval(s * 9, k * 2, 2.6, 2.6, bone); });
    for (let i = 0; i < 12; i++) { const x = 30 + rnd(i + 90) * 1220, y = 628 + rnd(i + 120) * 76; glow(x, y, 30, '#8a5bffaa'); for (const a of [-0.4, 0, 0.4]) at(x, y, a, 1, () => poly([-4, 6, 0, -15 + 4 * abs(a), 4, 6], '#b79aff', ink, 1.8)); }
  }
  const wall = (lv) => (lv < 2 ? ['#8a5533', '#5e3722', '#3a2218'] : ['#9aa5bd', '#39415a', '#262c46']);
  function room(x, y, w, h, kind, t) {
    const [frame, a, b] = wall(kind === 'wood' ? 1 : 5);
    box(x, y, w, h, frame, 7, ink, 4); box(x + 6, y + 6, w - 12, h - 12, ramp(0, y, 0, y + h, a, b), 4, ink, 2.6);
    const tint = { wood: '#ffb45c', power: '#58d8ff', hot: '#ff8a3c', cold: '#8fe8ff', lab: '#7dffcf', gold: '#ffdf6b', violet: '#c79aff' }[kind] ?? '#ffdf9a';
    c.save(); c.beginPath(); c.rect(x + 7, y + 7, w - 14, h - 14); c.clip();
    for (let i = 0; i < 2; i++) { const u = x + w * (0.28 + 0.46 * i); poly([u - 8, y + 10, u + 8, y + 10, u + 34, y + h, u - 34, y + h], tint + '30', null); box(u - 9, y + 7, 18, 4, tint, 2, null); }
    for (let i = 0; i < w / 22; i++) line([x + 8 + i * 22, y + 8, x + 8 + i * 22, y + h - 18], '#ffffff12', 2);
    box(x + 4, y + h - 15, w - 8, 10, kind === 'wood' ? '#6d4a3a' : '#565f7c', 0, ink, 2);
    c.restore();
    for (const [u, v] of [[4, 4], [w - 4, 4], [4, h - 4], [w - 4, h - 4]]) oval(x + u, y + v, 1.6, 1.6, ink);
  }
  const tone = { vault: 'gold', seismic: 'lab', magnet: 'violet', tesla: 'power', pedal: 'lab', gong: 'gold', flame: 'hot', forge: 'hot', spikes: 'gold', freeze: 'cold', cart: 'gold', mirror: 'gold', drones: 'lab', drill: 'gold', sonic: 'violet', dome: 'power' };
  const props = (x, y, seed) => { const k = floor(rnd(seed) * 4); if (k === 0) { box(x, y - 24, 22, 24, '#8a5533', 2); line([x, y - 24, x + 22, y], ink, 2); } else if (k === 1) for (let i = 0; i < 3; i++) box(x + i * 8, y - 18 - 4 * (i % 2), 6.5, 18 + 4 * (i % 2), ['#e2405a', '#36a866', '#3f8fe0'][i], 3, ink, 1.8); else if (k === 2) { box(x, y - 32, 24, 32, '#5d6a8c', 2); for (const v of [-24, -14]) line([x, y + v, x + 24, y + v], ink, 2); for (let i = 0; i < 3; i++) box(x + 3 + i * 7, y - 22, 5, 8, gold, 1, ink, 1.2); } else { oval(x + 11, y - 11, 10, 11, '#4fa74f', ink, 2.2); box(x + 4, y - 9, 14, 9, '#c9703f', 2); } };
  function bunker(level, t, { beneath = level >= 9 } = {}) {
    const list = crew.filter((m) => m[2] <= level);
    if (beneath) {
      // Their bunker, waiting in the dark.
      box(250, 628, 800, 110, '#2a2146', 10, '#120e22', 7); for (let i = 0; i < 6; i++) { const x = 266 + i * 130; box(x, 644, 116, 90, i % 2 ? ramp(0, 644, 0, 734, '#4d8a3f', '#1c3424') : '#140f26', 6, '#120e22', 4); if (i % 2) for (const k of [0, 1]) walker(x + 34 + k * 44, 694, 0.92, t + i + k, k ? -1 : 1, i * 3 + k); else for (const s of [0, 1]) { oval(x + 42 + s * 30, 682, 9, 11, '#ff4b4b'); glow(x + 42 + s * 30, 682, 34, '#ff3b3bbb'); } }
    }
    const depth = level < 4 ? 0 : level < 7 ? 1 : level < 9 ? 2 : 3;
    box(616, S - 8, 48, ROW[depth] + H - S + 8, '#565f7c', 4, ink, 4); box(623, S, 34, ROW[depth] + H - S - 6, '#1e2440', 2, ink, 2.4); for (let y = S + 8; y < ROW[depth] + H - 8; y += 13) line([628, y, 652, y], '#e79a2d', 3.4);
    const [hx, hw] = spanX(-1); room(hx, ROW[0], hw, H, level < 3 ? 'wood' : 'lab', t);
    if (level < 3) { box(hx + 14, ROW[0] + 46, 50, 14, '#e9eef6', 4); box(hx + 14, ROW[0] + 40, 16, 10, '#58c7e8', 3); props(hx + 108, ROW[0] + H - 15, 7); }
    for (const [code, id, , r, col] of list) if (typeof r === 'number') {
      const [x, w] = spanX(col); room(x, ROW[r], w, H, tone[id], t + col);
      props(x + w - 36, ROW[r] + H - 15, r * 7 + col * 3 + 40);
      station(code, id, x + 40, ROW[r] + H - 33, 0.86, t + r + col);
    }
    // Gate house on the surface.
    if (level < 2) { box(592, S - 44, 96, 40, '#8a5533', 3, ink, 4); for (let i = 1; i < 5; i++) line([592 + i * 19, S - 44, 592 + i * 19, S - 4], ink, 2); poly([580, S - 42, 640, S - 74, 700, S - 42], '#b5703f', ink, 4); station('VN', 'rifle', 634, S - 84, 1, t, { mood: 'scared' }); }
    else {
      curve('M566 232L580 176C600 158 680 158 700 176L714 232Z', ramp(0, 160, 0, S, '#b9c3d6', '#5b6682'), ink, 4.6); box(610, 188, 60, 44, '#39415a', 4, ink, 4); for (let i = 0; i < 4; i++) poly([612 + i * 15, 232, 620 + i * 15, 190, 627 + i * 15, 190, 619 + i * 15, 232], gold, null);
      station('VN', 'rifle', 634, 140, 1, t);
    }
    for (const [code, id, , r, x] of list) {
      if (r === 'top') { const back = x < 600; if (!back) { for (let i = 0; i < 3; i++) box(x - 34 + i * 26, S - 13, 24, 13, i % 2 ? '#b89a6a' : '#a98957', 6, ink, 2.4); } else for (let i = 0; i < 3; i++) box(x - 38 + i * 26, S - 13, 24, 13, i % 2 ? '#b89a6a' : '#a98957', 6, ink, 2.4); station(code, id, x, S - 33, back ? -1 : 1, t + x); }
      if (r === 'silo') { box(72, S - 30, 78, 384, '#9aa5bd', 8, ink, 5); box(82, S - 18, 58, 362, ramp(0, S, 0, 590, '#2a3358', '#12162b'), 4, ink, 3); for (let i = 0; i < 8; i++) for (const u of [86, 130]) box(u, S + 4 + i * 42, 6, 14, (floor(t * 4) + i) % 3 ? '#59e0b5' : gold, 2, null); at(111, 400, 0, 3.1, () => { curve('M-8 18L-8 -12C-8 -24 0 -32 0 -32C0 -32 8 -24 8 -12L8 18Z', '#f4f6fb', ink, 1.6); curve('M-8 -12C-8 -24 0 -32 0 -32C0 -32 8 -24 8 -12Z', '#e2405a', ink, 1.6); for (const s of [-1, 1]) poly([s * 8, 4, s * 13, 22, s * 8, 18], '#3f8fe0', ink, 1.4); oval(0, -4, 3.6, 3.6, '#58c7e8', ink, 1.2); }); ball(code, 111, S - 50, 22, t); }
    }
    if (level >= 12) { c.beginPath(); c.ellipse(640, S, 470, 208, 0, PI, TAU); c.fillStyle = ramp(0, 20, 0, S, '#8ff3ff44', '#8ff3ff0a'); c.fill(); paint(null, '#bff8ff', 4); for (let i = 1; i < 6; i++) { c.beginPath(); c.ellipse(640, S, 470 * cos(i * 0.27), 208, 0, PI, TAU); paint(null, '#bff8ff33', 2); } }
  }
  const tunnel = (r, side, len) => { const y = ROW[r] + 18, x = side < 0 ? 0 : 1280 - len; box(x, y, len, 56, '#170f1c', 10, '#3a2430', 4); };
  return { ball, station, machines, kinds, bosses, sky, soil, bunker, tunnel, walker, at, glow, line, poly, box, oval, S, ROW };
}
