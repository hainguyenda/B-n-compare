// Close-quarters battle for cinematic levels with "assault": true.
// Everything is a pure function of level time, so seeking and MP4 export match the preview.
// Kill times come from level.hits, so counters and the soundtrack stay in sync.
import { bossPlan, bossDrag, planeBosses } from './plane-bosses.js';
import { modules, planeCrew } from './plane-crew.js';
const { sin, cos, PI, abs, max, min, floor } = Math;
const ink = '#1d1b2d';
const clamp = (n) => min(1, max(0, n));
const ease = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = (n) => (((sin(n * 12.9898 + 4.137) * 43758.5453) % 1) + 1) % 1;
const GROUND = 636;
const SCROLL = 108; // Same speed as the trees, so wrecks and bodies stay on the ground.

const sharkBlows = [7, 17, 18.1, 19.2];
const SHARK_FALL = 4.1; // Seconds into the next level when the shark hits the ground.

export function assaultSounds(level, previous) {
  const list = [],
    plan = bossPlan(level);
  if (plan) for (const b of [...plan.bites, ...plan.blows]) if (level.bossAt + b < level.sec) list.push(level.bossAt + b);
  if (plan?.rail && level.bossAt + plan.fall < level.sec) list.push(level.bossAt + plan.fall);
  const before = previous?.assault && bossPlan(previous);
  if (before?.fall && previous.boss !== 'ptero') list.push(before.fall);
  return list;
}

const hullSizes = { crop: 282, fighter: 390, jet: 578, stealth: 814, fortress: 940 };
const hullHeights = { crop: 24, fighter: 32, jet: 38, stealth: 46, fortress: 70 };
// Each attacker is cleared by one country's module; the newest ones get half the shots.
function moduleFor(level, seed, { ground, clings, side, rush }) {
  const usable = level.crew.map((_, i) => i).filter((i) => {
    const m = modules[i % modules.length];
    if (ground) return m.ground;
    if (!m.weapon || (m.side && m.side !== side)) return false;
    if (!clings && m.weapon === 'sweep') return false; // The broom only reaches climbers.
    return !(clings && ['net', 'rocket', 'swarm', 'escort', 'shell'].includes(m.weapon));
  });
  if (!usable.length) return 0;
  // All-out attacks favour guns and missiles: they read fastest on a small screen.
  const heavy = rush ? usable.filter((i) => ['gun', 'vulcan', 'ciws', 'rocket', 'swarm', 'shell'].includes(modules[i % modules.length].weapon)) : [];
  if (heavy.length && rnd(seed + 35) < 0.72) return heavy[floor(rnd(seed + 33) * heavy.length)];
  const fresh = rush ? [] : usable.filter((i) => i >= level.crew.length - level.add.length);
  const pool = fresh.length && rnd(seed + 31) < 0.5 ? fresh : usable;
  return pool[floor(rnd(seed + 33) * pool.length)];
}

const rosters = new WeakMap();
// True while a level's all-out attack is running.
export const rushing = (level, t) => Boolean(level.rush) && t >= level.rush.at && t < level.rush.at + level.rush.sec;
// Who attacks, from where, and which module clears them. Picture and sound both read this list.
export function attackersOf(level) {
  if (rosters.has(level)) return rosters.get(level);
  const half = hullSizes[level.form] / 2,
    h = hullHeights[level.form],
    crop = level.form === 'crop';
  const spots = [];
  const rows = Math.round(half / 24) + 3;
  for (let i = 0; i < rows; i++) spots.push([lerp(-0.86, 0.5, i / (rows - 1)) * half, -h - 12, 0]);
  const mid = Math.round(rows * 0.55);
  // Keep the cabin readable: climbers hold on to the tail, nose and edges, not the crew.
  for (let i = 0; i < mid; i++) spots.push(i % 2 ? [lerp(-0.95, -0.62, i / mid) * half, -h * 0.2, 0.1] : [lerp(0.72, 0.88, i / mid) * half, -h * 0.1, 0.1]);
  for (let i = 0; i < 4; i++) spots.push([[-0.78, -0.68, 0.56, 0.66][i] * half, h * (crop ? 0.5 : 0.95) + 10, PI]);
  if (crop) for (let i = 0; i < 3; i++) spots.push([4 + i * 36, -98, 0]);
  else spots.push([-half * 0.93, -h - 52, -0.2]);
  const list = level.hits.map((hit, i) => {
    const seed = i + level.number * 97,
      part = hit / level.sec,
        rush = rushing(level, hit);
    const ground = level.wave === 'ground' || rnd(seed) < (rush ? 0.3 : part < 0.45 ? 0.5 : 0.16);
    if (ground) {
      const x = 330 + rnd(seed + 1) * 620,
        pace = 68 + 34 * rnd(seed + 2);
      return { ground: true, rush, module: moduleFor(level, seed, { ground: true, rush }), hit, seed, x, pace, from: hit - (1350 - x) / pace, scale: 1.06 + 0.2 * rnd(seed + 3) };
    }
    const kind = level.wave === 'swarm' ? ['birds', 'bats', 'flak'][i % 3] : level.wave;
    const clings = rnd(seed + 5) < (rush ? 0.3 : 0.45 + 0.45 * part);
    const hold = clings ? min(1.6 + 6.5 * part * (0.5 + rnd(seed + 6)), max(0, hit - (rush ? level.rush.at - 1.5 : 9))) : 0;
    const [lx, ly, la] = spots[floor(rnd(seed + 7) * spots.length)];
    const tail = kind === 'flak' ? rnd(seed + 8) < 0.74 : rnd(seed + 8) < 0.42;
    const side = tail ? -1 : 1,
      module = moduleFor(level, seed, { rush, clings, side: clings ? (lx < 0 ? -1 : 1) : side });
    return {
      module, rush, hit, seed, kind, hold, clings: hold > 0.5, lx: lx + 12 * (rnd(seed + 9) - 0.5), ly, la,
      land: hit - hold, fly: 2.4 + 1.3 * rnd(seed + 10), side: tail ? -1 : 1,
      sy: 60 + 430 * rnd(seed + 11), wait: 120 + 150 * rnd(seed + 12), weapon: modules[module % modules.length].weapon ?? 'gun',
      scale: (clings ? 0.86 : 1) * (kind === 'birds' ? 0.95 + 0.25 * rnd(seed + 13) : 0.9 + 0.18 * rnd(seed + 13)),
    };
  });
  rosters.set(level, list);
  return list;
}
// Machine guns also lay down covering fire between kills.
export function suppressing(level, i, t) {
  if (!['nose', 'tail', 'vulcan', 'ciws'].includes(modules[i % modules.length].id)) return false;
  if (rushing(level, t)) return true;
  return t > 7 && t < level.sec - level.victory - 0.6 && sin(t * 0.83 + i * 2.1) > 0.3;
}

export function planeAssault(c, graphic, flags, sizes, hullHeight) {
  const sprites = new Map();
  function soft(name, stops, size = 128) {
    if (!sprites.has(name)) {
      const s = document.createElement('canvas');
      s.width = s.height = size;
      const g = s.getContext('2d');
      const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      stops.forEach(([a, col]) => grad.addColorStop(a, col));
      g.fillStyle = grad;
      g.fillRect(0, 0, size, size);
      sprites.set(name, s);
    }
    return sprites.get(name);
  }
  const smokeArt = () => soft('smoke', [[0, '#25232eff'], [0.45, '#2b2934cc'], [1, '#35323e00']]);
  const dustArt = () => soft('dust', [[0, '#d9c9a6dd'], [0.5, '#bfae8d88'], [1, '#bfae8d00']]);
  const fireArt = () => soft('fire', [[0, '#fffbd8ff'], [0.28, '#ffd95aff'], [0.58, '#ff7a25cc'], [1, '#e2381700']]);
  const softArt = () => soft('eye', [[0, '#d8ff6dff'], [0.4, '#a6ef3fcc'], [1, '#7be02a00']]);
  const blueArt = () => soft('blue', [[0, '#ffffffff'], [0.3, '#a4f7ffee'], [0.6, '#36b5ff99'], [1, '#1d7bff00']]);
  const redArt = () => soft('red', [[0, '#ffb3c4cc'], [0.45, '#ff315d88'], [1, '#ff003c00']]);
  function puff(art, x, y, r, alpha) {
    if (alpha <= 0.01 || r <= 0) return;
    c.globalAlpha = min(1, alpha);
    c.drawImage(art, x - r, y - r, 2 * r, 2 * r);
    c.globalAlpha = 1;
  }
  function paint(fill, edge = ink, w = 2.4) {
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = w;
      c.stroke();
    }
  }
  function shape(p, fill, edge = ink, w = 2.4) {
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
  function oval(x, y, rx, ry, fill, edge = ink, w = 2) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, 2 * PI);
    paint(fill, edge, w);
  }
  function at(x, y, a, sx, sy, draw) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(sx, sy);
    draw();
    c.restore();
  }

  // ---------- Attackers ----------
  function bird(t, seed, gripping) {
    const flap = sin(t * (gripping ? 21 : 12) + seed) * (gripping ? 0.55 : 0.85);
    const wing = (dark, dir) => {
      c.save();
      c.translate(-2, -3);
      c.rotate(dir * 0.2 - flap);
      shape([0, 4, -9, -14, -16, -36, -11, -31, -8, -42, -3, -32, 3, -43, 5, -30, 12, -36, 10, -18, 12, 2], dark ? '#2c2734' : '#463c45', ink, 2);
      line([-8, -15, -10, -30], '#6c5c61', 1.4);
      line([1, -14, 2, -32], '#6c5c61', 1.4);
      c.restore();
    };
    wing(true, 1);
    shape([-14, 0, -33, -5, -29, 1, -35, 5, -27, 6, -14, 8], '#352e39', ink, 2);
    shape([-17, -1, -6, -10, 9, -9, 16, -2, 11, 8, -3, 11, -14, 8], '#4b4049', ink, 2.4);
    line([-6, 2, -1, 6, 4, 2, 8, 6], '#75646a', 1.3);
    oval(13, -8, 7, 5, '#d8cfc0', ink, 1.6);
    line([14, -9, 20, -17], ink, 8);
    line([14, -9, 20, -17], '#a98d80', 5);
    oval(22, -19, 6.5, 5.8, '#b0968a', ink, 2);
    shape([27, -21, 37, -17, 34, -11, 31, -15, 27, -15], '#e2b04c', ink, 1.8);
    oval(23.5, -20.5, 2.3, 2.3, '#ff4a3d', ink, 1);
    wing(false, 0);
    if (gripping) {
      line([-2, 10, 2, 17, 7, 17], '#c08d3e', 3);
      line([6, 8, 10, 15, 15, 15], '#c08d3e', 3);
    }
  }
  function pack(t, seed, idle) {
    const flare = 15 + 7 * sin(t * 47 + seed);
    if (!idle) for (const x of [-21, -13]) {
      puff(fireArt(), x, 12, 15, 0.8);
      shape([x - 4, 4, x, 5 + flare, x + 4, 4], '#ffb63b', null);
      shape([x - 2, 4, x, 5 + flare * 0.6, x + 2, 4], '#fff6cc', null);
    }
    for (const x of [-21, -13]) {
      c.beginPath();
      c.roundRect(x - 5, -16, 10, 21, 4);
      paint('#8b5a46', ink, 2);
      line([x - 4, -7, x + 4, -7], '#d7b25a', 2);
    }
  }
  function attacker(kind, t, seed, gripping = false) {
    if (kind === 'birds') return bird(t, seed, gripping);
    if (kind === 'flak') pack(t, seed, gripping);
    graphic.figure(0, 0, kind === 'ground' ? 'ground' : kind === 'flak' ? 'ground-air' : kind, t * (gripping ? 1.35 : 1) + seed, 1, 1);
  }

  // ---------- Per-level plan, computed once ----------
  const plans = new WeakMap();
  function plan(level) {
    if (plans.has(level)) return plans.get(level);
    const half = sizes[level.form] / 2,
      h = hullHeight(level.form),
      fighters = attackersOf(level);
    // Smoothed pressure on the airframe, sampled ten times a second.
    const step = 0.1,
      boss = bossPlan(level),
      limit = 5 + half / 36,
      n = Math.ceil((level.sec + 1) / step),
      load = new Float32Array(n);
    let level0 = 0;
    for (let k = 0; k < n; k++) {
      const t = k * step;
      let grip = 0;
      for (const f of fighters) if (f.clings && t > f.land && t < f.hit) grip++;
      let hurt = clamp(grip / limit);
      if (boss?.strain.some(([a, z]) => t - level.bossAt > a && t - level.bossAt < z)) hurt = 1;
      level0 += (hurt - level0) * (hurt > level0 ? 0.075 : 0.03);
      load[k] = level0;
    }
    const trucks = [];
    if (level.wave === 'flak' || level.number > 5)
      for (let s = 5.5, i = 0; s < level.sec - 3 - level.victory; s += 4.6 + 2.2 * rnd(i + level.number), i++)
        trucks.push({ from: s, dead: s + 3.3 + 1.5 * rnd(i + 60), i });
    const value = { half, h, fighters, load, step, trucks };
    plans.set(level, value);
    crew.setShots(level, fighters);
    return value;
  }
  const strain = (level, t) => {
    const p = plan(level),
      u = max(0, t / p.step),
      k = min(p.load.length - 2, floor(u));
    return t < 0 ? 0 : lerp(p.load[k], p.load[k + 1], min(1, u - k));
  };

  const crew = planeCrew({ c, shape, line, oval, at, puff, fireArt, dustArt, blueArt, redArt }, graphic, flags, sizes, hullHeight);
  crew.setCover(suppressing);
  crew.setTarget((level, f) => {
    const p = plan(level);
    if (f.ground) return [f.x - 640, GROUND - 335];
    if (f.clings) return [f.lx, f.ly];
    return [f.side * (p.half + f.wait), clamp((f.sy - 40) / 470) * 360 - 245];
  });
  const gunPoint = (level, f, t, w) => toWorld(w, ...crew.muzzle(level, f.module ?? 0, t));

  // ---------- Shark ----------
  function pose(level, t) {
    const l = strain(level, t),
      [dx, dy, da] = bossDrag(level, t);
    return {
      x: dx - 10 * l + l * 3 * sin(t * 23),
      y: dy + 27 * l + l * 3.4 * sin(t * 31),
      a: da + l * (0.05 * sin(t * 2.3) + 0.022 * sin(t * 19)),
    };
  }
  function sharkArt(t, jaw, hurt, dead = false) {
    // Scrapyard shark: bolted steel jaw, strapped rockets and a patched tail.
    const tail = 15 * sin(t * 5.2);
    if (!dead) for (const y of [-58, 46]) {
      const flame = 46 + 16 * sin(t * 43 + y);
      puff(fireArt(), 122, y + 4, 40, 0.75);
      shape([108, y - 8, 108 + flame, y + 3, 108, y + 14], '#ff9b35', null);
      shape([108, y - 4, 108 + flame * 0.6, y + 3, 108, y + 10], '#fff3bd', null);
    }
    shape([128, -20, 176, -11 + tail * 0.4, 214, -74 + tail, 207, -5 + tail, 226, 62 + tail, 172, 14 + tail * 0.4, 126, 22], '#63748c', ink, 5);
    line([188, -28 + tail, 204, 16 + tail], '#c9a35c', 4);
    shape([18, -62, 66, -137, 78, -117, 70, -103, 84, -86, 80, -52], '#5b6c84', ink, 5);
    shape([-22, 40, 20, 104, 33, 98, 34, 38], '#56677e', ink, 5);
    c.beginPath();
    c.moveTo(-178, -8);
    c.bezierCurveTo(-142, -66, -44, -82, 44, -66);
    c.bezierCurveTo(112, -52, 156, -26, 180, -8);
    c.bezierCurveTo(150, 26, 92, 54, 14, 58);
    c.bezierCurveTo(-34, 60, -74, 52, -98, 34);
    c.lineTo(-88, 12);
    c.closePath();
    const skin = c.createLinearGradient(0, -78, 0, 60);
    skin.addColorStop(0, '#50617b');
    skin.addColorStop(0.52, '#8394a6');
    skin.addColorStop(0.72, '#cfd6d8');
    skin.addColorStop(1, '#a9b2b8');
    paint(skin, ink, 5);
    // Mouth lining, upper teeth, then the hinged steel jaw.
    const open = 0.1 + 0.55 * jaw;
    shape([-172, -4, -88, 12, -92, 34 + 30 * jaw, -150, 26 + 46 * jaw], '#651c2e', ink, 3);
    for (let i = 0; i < 6; i++) shape([-168 + i * 14, -3 + i * 2.6, -160 + i * 14, 15 + i * 2.6, -155 + i * 14, -0.5 + i * 2.6], '#fbf4dc', ink, 1.4);
    at(-88, 20, -open, 1, 1, () => {
      shape([8, -10, -78, -6, -88, 2, -74, 19, -22, 28, 14, 20], '#8a6a4b', ink, 4.5);
      line([-72, 10, -20, 17, 8, 12], '#c8a070', 2.5);
      for (let i = 0; i < 6; i++) shape([-82 + i * 14, -5, -75 + i * 14, -21, -69 + i * 14, -6], '#d7dde0', ink, 1.4);
      oval(-2, 4, 7, 7, '#c9ced1', ink, 2.5);
      for (let i = 0; i < 3; i++) oval(-58 + i * 20, 10, 2.3, 2.3, '#2b2630', null);
    });
    for (let i = 0; i < 4; i++) line([-46 + i * 12, -26, -54 + i * 12, -6, -47 + i * 12, 14], '#36445a', 4);
    shape([6, -42, 48, -44, 52, -12, 10, -8], '#a98a5c', ink, 3);
    for (const [x, y] of [[12, -36], [43, -38], [46, -18], [15, -14]]) oval(x, y, 2.4, 2.4, '#3a3238', null);
    for (const y of [-58, 46]) {
      c.beginPath();
      c.roundRect(34, y - 11, 78, 28, 12);
      paint('#b1493d', ink, 4);
      line([44, y - 4, 100, y - 4], '#e98a70', 3);
      line([58, y - 11, 58, y + 17], '#3a3338', 5);
    }
    oval(-108, -32, 15, 12, '#2a2533', ink, 3);
    if (!dead) puff(soft('eye', [[0, '#d8ff6dff'], [0.4, '#a6ef3fcc'], [1, '#7be02a00']]), -110, -32, 30, 0.8);
    oval(-110, -32, 6, 6, dead ? '#59615a' : '#e9ff9a', null);
    line([-128, -49, -94, -42], ink, 6);
    if (hurt > 0.15) {
      c.globalAlpha = clamp(hurt * 1.4);
      shape([82, -34, 100, -24, 116, -30, 108, -8, 92, -2, 78, -14], '#471a27', '#271520', 3);
      for (let i = 0; i < 3; i++) line([86 + i * 10, -26, 89 + i * 9, -8], '#eadfc7', 3.4);
      if (hurt > 0.5) shape([-30, 22, -10, 16, 6, 30, -8, 44, -28, 40], '#471a27', '#271520', 3);
      c.globalAlpha = 1;
    }
  }
  function sharkState(level, b, t, P) {
    const p = plan(level),
      world = P(t);
    const size = 1.02;
    const grip = (lx, ly, a, face) => {
      const wx = world.x + lx * cos(world.a) - ly * sin(world.a),
        wy = world.y + lx * sin(world.a) + ly * cos(world.a);
      const mx = -128 * face * size,
        my = 8 * size;
      return [wx - (mx * cos(a) - my * sin(a)), wy - (mx * sin(a) + my * cos(a))];
    };
    const nose = grip(p.half - 22, 8, 0.36 + world.a * 0.5, 1),
      tail = grip(-p.half * 0.62, p.h * 0.5, -0.5 + world.a * 0.5, -1);
    // [time, x, y, angle, facing, jaw]
    const keys = [
      [0, 1560, 330, 0.02, 1, 0.1],
      [2.1, 1150, 350, 0.05, 1, 0.9],
      [2.7, nose[0] + 70, nose[1] + 12, 0.3, 1, 1],
      [3.1, ...nose, 0.36 + world.a * 0.5, 1, 0.25],
      [7, ...nose, 0.36 + world.a * 0.5, 1, 0.25],
      [7.9, 1135, 500, 0.9, 1, 0.8],
      [9.2, 900, 570, 0.15, 1, 0.3],
      [10.7, 120, 560, 0.05, 1, 0.2],
      [11.2, -240, 545, 0, 1, 0.3],
      [11.25, -240, 545, 0, -1, 0.3],
      [12.3, 110, 500, -0.3, -1, 0.9],
      [12.8, tail[0] - 60, tail[1] + 30, -0.5, -1, 1],
      [13.2, ...tail, -0.5 + world.a * 0.5, -1, 0.25],
      [17, ...tail, -0.5 + world.a * 0.5, -1, 0.25],
      [18, 250, 500, -1, -1, 0.8],
      [19.2, 430, 520, 0.2, -1, 0.5],
      [20.6, 760, 520, 0.1, -1, 0.4],
      [23.5, 1040, 505, 0.12, -1, 0.5],
    ];
    let i = 0;
    while (i < keys.length - 2 && b >= keys[i + 1][0]) i++;
    const a = keys[i],
      z = keys[i + 1],
      k = ease((b - a[0]) / (z[0] - a[0]));
    const v = a.map((n, j) => lerp(n, z[j], k));
    const gripping = (b > 3.1 && b < 7) || (b > 13.2 && b < 17);
    return { x: v[1], y: v[2] + (gripping ? 0 : 9 * sin(b * 2.3)), a: v[3] + (gripping ? 0.035 * sin(b * 11) : 0.03 * sin(b * 3)), face: v[4], jaw: gripping ? 0.16 + 0.14 * abs(sin(b * 6)) : v[5], size, hurt: sharkBlows.filter((s) => b >= s).length / sharkBlows.length };
  }
  function railCharge(level, t) {
    const boss = bossPlan(level);
    if (!boss?.rail) return 0.25;
    let v = 0.25;
    for (const s of boss.blows) {
      const d = t - level.bossAt - s;
      if (d > -2.4 && d < 0.9) v = max(v, d < 0 ? ease(1 + d / 2.4) : 1 - d / 0.9);
    }
    return v;
  }
  // World position of a named module, or a spot under the hull when nobody runs it yet.
  function stationAt(level, id, w, t) {
    const s = crew.layout(level).all.find((m) => m.id === id);
    return s ? toWorld(w, ...crew.muzzle(level, s.i, t)) : toWorld(w, 60, plan(level).h + 24);
  }
  function trail(t, posAt, power, rate = 16, life = 1.9, r = 26) {
    for (let k = floor((t - life) * rate) + 1; k <= t * rate; k++) {
      const e = k / rate,
        age = t - e,
        s = power(e);
      if (s <= 0.03 || age < 0) continue;
      const q = age / life,
        [x, y] = posAt(e);
      const jit = rnd(k) - 0.5;
      puff(smokeArt(), x - age * 150, y - age * 34 + jit * 18, r * (0.5 + 1.5 * q) * (0.65 + 0.5 * s), s * 0.7 * (1 - q));
      if (s > 0.5 && q < 0.22) puff(fireArt(), x - age * 120, y + jit * 12, r * 0.75 * s, (1 - q / 0.22) * 0.95);
    }
  }
  function blast(x, y, age, r, seed) {
    if (age < 0 || age > 1.7) return;
    const out = 1 - (1 - clamp(age / 0.5)) ** 3;
    for (let i = 0; i < 11; i++) {
      const a = i * 2.4 + seed,
        d = r * (0.25 + 0.75 * rnd(seed + i)) * out;
      puff(smokeArt(), x + cos(a) * d - age * 60, y + sin(a) * d * 0.8 - age * 46, r * (0.35 + 0.42 * out), 0.72 * (1 - age / 1.7));
    }
    if (age < 0.5) {
      const f = 1 - age / 0.5;
      for (let i = 0; i < 7; i++) {
        const a = i * 2.1 + seed;
        puff(fireArt(), x + cos(a) * r * 0.42 * out, y + sin(a) * r * 0.36 * out, r * (0.75 - 0.2 * f), f);
      }
      puff(fireArt(), x, y, r * 1.25 * (0.5 + out * 0.5), f);
    }
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4 + seed,
        v = r * (2.1 + 2.2 * rnd(seed + i * 3)),
        q = age / 1.1;
      if (q > 1) break;
      const sx = x + cos(a) * v * age,
        sy = y + sin(a) * v * age + 210 * age * age;
      if (i % 3) line([sx, sy, sx - cos(a) * 9 * (1 - q), sy - sin(a) * 9 * (1 - q)], '#ffd46b', 2.4 * (1 - q) + 0.4);
      else at(sx, sy, age * 9 + i, 1, 1, () => shape([-5, -3, 4, -5, 6, 3, -3, 5], '#3d3b45', ink, 1.2));
    }
  }
  function drawShark(s, t) {
    at(s.x, s.y, s.a, s.face * s.size || 0.02, s.size, () => sharkArt(t, s.jaw, s.hurt));
  }
  function shark(level, t, P) {
    const b = t - level.bossAt;
    if (b < 0) return;
    const state = (e) => sharkState(level, e - level.bossAt, e, P);
    trail(t, (e) => { const s = state(e); return [s.x + 30 * s.face, s.y - 30]; }, (e) => (e < level.bossAt + 7 ? 0 : state(e).hurt * 0.9), 12, 1.8, 30);
    const s = state(t);
    drawShark(s, t);
    if (b > 3.1 && b < 7 || b > 13.2 && b < 17) {
      const mx = s.x - 128 * s.face * cos(s.a),
        my = s.y - 128 * s.face * sin(s.a) + 8;
      for (let i = 0; i < 9; i++) {
        const age = (t * 2.2 + i / 9) % 1,
          a = i * 2.4;
        line([mx + cos(a) * 60 * age, my + sin(a) * 44 * age + 50 * age * age, mx + cos(a) * 70 * age, my + sin(a) * 52 * age + 50 * age * age], '#ffe08a', 2.6 * (1 - age));
      }
    }
    // Belly cannon: shell, flash and hit.
    sharkBlows.forEach((blow, i) => {
      const age = b - blow,
        goal = state(level.bossAt + blow),
        from = P(t);
      const hx = goal.x + 34 * goal.face,
        hy = goal.y - 8;
      if (age > -0.45 && age < 0) {
        const q = 1 + age / 0.45,
          [gx, gy] = stationAt(level, 'cannon', from, t);
        const x = lerp(gx, hx, q),
          y = lerp(gy, hy, q);
        puff(fireArt(), gx, gy, 30 * (1 - q), 1);
        line([lerp(gx, hx, max(0, q - 0.35)), lerp(gy, hy, max(0, q - 0.35)), x, y], '#ffcf70', 6);
        oval(x, y, 8, 8, '#fff6d1', '#d4762f', 3);
      }
      blast(hx - max(0, age) * 40, hy, age, 92, 11 + i * 5);
    });
  }
  function sharkFalls(level, t) {
    // Shown at the start of the next level: the defeated boss drops in flames.
    if (t < 1.5 || t > 9) return;
    const at0 = (e) => {
      const u = clamp((e - 1.5) / (SHARK_FALL - 1.5));
      return [1130 - 170 * u, 400 + 220 * u * u, -0.1 + 0.85 * u];
    };
    const end = at0(SHARK_FALL),
      late = max(0, t - SHARK_FALL),
      [x, y, a] = at0(t);
    if (t < SHARK_FALL + 0.25) {
      trail(t, (e) => at0(e), () => 1, 20, 1.4, 40);
      at(x, y, a, -1.02, 1.02, () => sharkArt(t, 0.8, 1));
    } else {
      const gx = end[0] - late * SCROLL;
      at(gx, GROUND - 14, 0.32, -1.02, 0.9, () => sharkArt(0, 0.55, 1, true));
      trail(t, (e) => [end[0] - (e - SHARK_FALL) * SCROLL, GROUND - 46], (e) => (e > SHARK_FALL ? 0.85 : 0), 12, 1.7, 34);
    }
    blast(end[0] - late * SCROLL, GROUND - 30, t - SHARK_FALL, 165, 4);
  }
  function bossBar(level, t) {
    const plan = bossPlan(level);
    if (!plan) return;
    const b = t - level.bossAt;
    if (b < 0.8 || t < 6.7 || t > level.sec - 4.4 || (plan.rail && b > plan.blows.at(-1) + 2)) return;
    c.save();
    c.globalAlpha = ease((b - 0.8) / 0.4);
    const left = 1 - plan.blows.reduce((n, s) => n + ease((b - s) / 0.3), 0) / (plan.blows.length + (plan.rail ? 0 : 0.6));
    c.beginPath();
    c.roundRect(430, 22, 420, 46, 10);
    paint('#1b1f38ee', '#ff8a70', 3);
    c.beginPath();
    c.roundRect(444, 47, 392, 12, 5);
    paint('#3d2433', null);
    c.beginPath();
    c.roundRect(444, 47, 392 * left, 12, 5);
    paint(left < 0.4 ? '#ff5b4b' : '#ffb04a', null);
    c.fillStyle = '#fff4d8';
    c.font = '1000 17px "Arial Black","DejaVu Sans",sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(plan.name, 640, 35);
    c.restore();
  }

  // ---------- Ground ----------
  function truckArt(t, dead) {
    const body = dead ? '#2c2a30' : '#5f6a45',
      cab = dead ? '#322f35' : '#6d7950';
    c.beginPath();
    c.roundRect(-66, -18, 92, 30, 5);
    paint(body, ink, 3);
    shape([24, 12, 24, -30, 47, -30, 62, -8, 62, 12], cab, ink, 3);
    shape([31, -24, 44, -24, 52, -9, 31, -9], dead ? '#17161b' : '#a7cfd6', ink, 2);
    if (!dead) for (let i = 0; i < 3; i++) at(-50 + i * 24, -32, 0.06 * sin(t * 8 + i), 0.78, 0.78, () => graphic.figure(0, 0, 'ground', t + i, -1, 1));
    if (!dead) shape([-66, -18, -66, -8, 26, -8, 26, -18], '#75825a', ink, 2);
    for (const x of [-44, 40]) {
      oval(x, 14, 14, 14, '#23222b', ink, 3);
      at(x, 14, dead ? 0.4 : -t * 9, 1, 1, () => {
        oval(0, 0, 6, 6, dead ? '#2f2d33' : '#a6a798', null);
        line([-6, 0, 6, 0], ink, 2);
      });
    }
  }
  function trucks(level, t, P) {
    const p = plan(level);
    for (const k of p.trucks) {
      const x0 = 1390 - (k.dead - k.from) * 172;
      const age = t - k.dead,
        x = age < 0 ? 1390 - (t - k.from) * 172 : x0 - age * SCROLL;
      if (t < k.from || x < -190) continue;
      at(x, GROUND - 29, 0, -0.98, 0.98, () => truckArt(t + k.i, age >= 0));
      if (age >= 0) trail(t, (e) => [x0 - (e - k.dead) * SCROLL, GROUND - 52], (e) => (e > k.dead ? 0.95 * (1 - ease((e - k.dead - 4) / 4)) : 0), 10, 1.6, 25);
      if (age > -0.75 && age < 0) {
        const q = ease(1 + age / 0.75),
          w = P(t),
          [gx, gy] = stationAt(level, 'rockets', w, t);
        const x1 = lerp(gx, x0, q),
          y1 = lerp(gy, GROUND - 40, q) - 46 * sin(PI * q);
        for (let i = 1; i < 9; i++) {
          const r = max(0, q - i * 0.055);
          puff(dustArt(), lerp(gx, x0, r), lerp(gy, GROUND - 40, r) - 46 * sin(PI * r), 8 + i, 0.6 * (1 - i / 9));
        }
        at(x1, y1, 0.5, 1, 1, () => {
          puff(fireArt(), -17, 0, 15, 1);
          shape([-13, -5, 11, -5, 20, 0, 11, 5, -13, 5], '#d4d0bf', ink, 2);
          shape([11, -5, 20, 0, 11, 5], '#cf493c', ink, 2);
        });
      }
      blast(x0 - max(0, age) * 70, GROUND - 42, age, 82, k.i * 3);
    }
  }
  function groundFighters(level, t, P) {
    const p = plan(level);
    for (const f of p.fighters) {
      if (!f.ground) continue;
      const age = t - f.hit;
      if (t < f.from || age > 10 || t < 2) continue;
      // Two friends march with every counted zombie, so waves read as a crowd.
      for (let j = level.number > 1 ? 2 : 0; j >= 0; j--) {
        const gap = j ? (j === 1 ? -1 : 1) * (34 + 20 * rnd(f.seed + j * 7)) : 0,
          seed = f.seed + j * 13;
        const x0 = f.x + gap,
          size = f.scale * (j ? 0.93 : 1);
        if (age < 0) {
          const x = x0 - age * f.pace;
          if (x < 1370) at(x, GROUND - 29 * size, 0, -size, size, () => attacker('ground', t * (f.pace / 92), seed));
          continue;
        }
        const x = x0 - age * SCROLL;
        if (x < -80) continue;
        const u = clamp(age / 0.8),
          up = 4 * u * (1 - u) * (52 + 46 * rnd(seed + 4)),
          fly = gap * 1.1 * u + (j ? 0 : 14 * u);
        const turn = (rnd(seed + 6) < 0.5 ? -1 : 1) * (PI / 2) * (1 + 0.1 * rnd(seed));
        at(x + fly, GROUND - lerp(29, 9, u) - up, turn * ease(u), -size, size, () => graphic.figure(0, 0, 'ground', seed, 1, 1));
      }
      if (age > -0.85 && age < 0) {
        const q = 1 + age / 0.85,
          w = P(f.hit - 0.85),
          [gx, gy] = gunPoint(level, f, f.hit - 0.85, w),
          x = lerp(gx, f.x, q),
          y = lerp(gy, GROUND - 16, q * q);
        const bomb = modules[f.module % modules.length].id;
        if (!['sacks', 'guided'].includes(bomb)) {
          const [mx, my] = gunPoint(level, f, t, P(t));
          const k = clamp(1 + age / 0.24);
          if (k > 0) {
            line([lerp(mx, f.x, max(0, k - 0.3)), lerp(my, GROUND - 34, max(0, k - 0.3)), lerp(mx, f.x, k), lerp(my, GROUND - 34, k)], '#fff0b5', 5);
            if (k < 0.5) puff(fireArt(), mx, my, 24, 1 - k);
          }
        } else if (bomb === 'guided') {
          line([gx, gy, f.x, GROUND - 20], '#ff4b6677', 1.6);
          at(x, y, 0.5 + q * 0.9, 1, 1, () => {
            shape([-17, -5, 10, -5, 19, 0, 10, 5, -17, 5], '#8b9477', ink, 2.2);
            shape([-17, -5, -25, -11, -22, 0, -25, 11, -17, 5], '#59634e', ink, 2);
          });
        } else at(x, y, q * 5 + f.seed, 1, 1, () => {
          oval(0, 2, 11, 12, '#b28a5a', ink, 2.4);
          shape([-5, -9, -8, -17, 8, -17, 5, -9], '#8d6940', ink, 2);
          line([0, -17, 5, -24], '#3b2f33', 2.4);
          puff(fireArt(), 6, -25, 9, 1);
        });
      }
      if (age >= 0 && age < 1.7) {
        const x = f.x - age * SCROLL * 0.8;
        if (level.number > 1) blast(x, GROUND - 22, age, 58, f.seed);
        else if (age < 0.4) puff(fireArt(), x, GROUND - 34, 26, 1 - age / 0.4);
        if (level.number > 1) for (let i = 0; i < 5; i++) puff(dustArt(), x + (i - 2) * 34 * ease(age / 0.6), GROUND - 8 - 12 * rnd(f.seed + i), 18 + 34 * age, 0.6 * (1 - age / 1.5));
      }
    }
  }

  // ---------- Air ----------
  const toWorld = (w, x, y) => [w.x + x * cos(w.a) - y * sin(w.a), w.y + x * sin(w.a) + y * cos(w.a)];
  function goalOf(f, t, P, p) {
    if (f.clings) return toWorld(P(t), f.lx, f.ly);
    const w = P(f.hit);
    return [w.x + f.side * (p.half + f.wait), clamp((f.sy - 40) / 470) * 360 + 90];
  }
  function gripAngle(f) {
    return f.kind === 'birds' ? f.la : f.la * 0.9 + (rnd(f.seed + 20) - 0.5) * 0.7;
  }
  const facing = (f) => (f.clings ? (rnd(f.seed + 21) < 0.5 ? -1 : 1) : -f.side);
  function airborne(level, t, P) {
    const p = plan(level);
    for (const f of p.fighters) {
      if (f.ground) continue;
      const start = f.land - f.fly;
      if (t < max(2, start) || t >= f.land + (f.clings ? 0 : f.hold)) continue;
      const q = clamp((t - start) / f.fly),
        [gx, gy] = goalOf(f, t, P, p);
      const k = f.clings ? q * q * (2 - q) : 1 - (1 - q) ** 1.6;
      const sway = (1 - q) * 26 * sin(t * 3.4 + f.seed);
      const x = lerp(f.side > 0 ? 1370 : -90, gx, k),
        y = lerp(f.sy, gy, k) + sway;
      at(x, y, 0.1 * sin(t * 4 + f.seed) - 0.12 * f.side * (1 - q), -f.side * f.scale, f.scale, () => attacker(f.kind, t, f.seed));
    }
  }
  function clinging(level, t) {
    // Called inside the aircraft transform, so attackers ride with every tilt.
    for (const f of plan(level).fighters) {
      if (!f.clings || t < f.land || t >= f.hit) continue;
      const e = t - f.land,
        bump = e < 0.25 ? 1 + 0.22 * sin((e / 0.25) * PI) : 1;
      at(f.lx + 1.6 * sin(t * 17 + f.seed), f.ly + 1.4 * sin(t * 21 + f.seed), gripAngle(f) + 0.11 * sin(t * 13 + f.seed), facing(f) * f.scale * bump, f.scale / bump, () => attacker(f.kind, t, f.seed, true));
      if (f.kind === 'birds' && (t * 1.7 + rnd(f.seed)) % 1 < 0.5) {
        const a = ((t * 1.7 + rnd(f.seed)) % 1) * 2;
        at(f.lx - 46 * a, f.ly - 14 + 34 * a, a * 5 + f.seed, 1, 1, () => oval(0, 0, 6, 1.8, '#5d5058', ink, 0.8));
      }
    }
  }
  function falls(level, t, P) {
    const p = plan(level);
    for (const f of p.fighters) {
      if (f.ground) continue;
      const age = t - f.hit;
      if (age < -0.3 || age > 1.9) continue;
      const [x0, y0] = goalOf(f, f.hit, P, p);
      if (age < 0) {
        const w = P(t),
          q = 1 + age / 0.3;
        const [gx, gy] = gunPoint(level, f, t, w);
        const [tx, ty] = goalOf(f, t, P, p);
        fire(f.weapon, gx, gy, tx, ty, q, t, f.seed, w, p);
        continue;
      }
      const dir = f.clings ? (f.lx > 0 ? 0.5 : -1) : f.side * 0.8;
      const x = x0 + dir * 120 * age - 70 * age * age,
        y = y0 - 120 * age + 400 * age * age;
      if (y < GROUND + 30)
        at(x, y, (f.weapon === 'net' ? 1.4 : 6) * age * (dir < 0 ? -1 : 1), facing(f) * f.scale, f.scale, () => attacker(f.kind === 'flak' ? 'ground' : f.kind, f.weapon === 'net' ? t : f.seed, f.seed));
      if (f.weapon === 'net') net(x, y, 34, age * 2);
      else if (f.weapon === 'emp' && age < 0.9) {
        zap(x, y, 30, t, f.seed, 1 - age / 0.9);
      } else if (f.weapon === 'plasma' && age < 0.5) {
        puff(blueArt(), x0, y0, 52 * (1 + age), 1 - age / 0.5);
      } else if (age < 0.5) {
        const k = age / 0.5;
        puff(fireArt(), x0, y0, 34 * (1 - k * 0.4), 1 - k);
        for (let i = 0; i < 7; i++) {
          const a = i * 0.9 + f.seed;
          line([x0 + cos(a) * 46 * k, y0 + sin(a) * 46 * k, x0 + cos(a) * 58 * k, y0 + sin(a) * 58 * k], '#fff0b0', 3 * (1 - k));
        }
      }
      if (f.kind === 'birds')
        for (let i = 0; i < 6; i++) {
          const a = i * 1.1 + f.seed,
            r = 58 * (1 - Math.exp(-age * 3)) * (0.5 + rnd(f.seed + i));
          c.globalAlpha = 1 - age / 1.9;
          at(x0 + cos(a) * r - age * 60, y0 + sin(a) * r + age * 46, a + age * 5, 1, 1, () => oval(0, 0, 6.5, 1.9, '#5d5058', ink, 0.8));
          c.globalAlpha = 1;
        }
    }
  }
  function zap(x, y, r, t, seed, alpha) {
    c.globalAlpha = clamp(alpha);
    for (let k = 0; k < 3; k++) {
      const p = [];
      for (let i = 0; i <= 6; i++) {
        const a = k * 2.1 + i * 0.5,
          d = r * (0.7 + 0.6 * rnd(floor(t * 20) + i * 5 + k * 11 + seed));
        p.push(x + cos(a) * d, y + sin(a) * d);
      }
      line(p, '#56c8ff', 5);
      line(p, '#f2ffff', 2);
    }
    c.globalAlpha = 1;
  }
  // Every upgrade adds its own way to clear attackers.
  function fire(weapon, gx, gy, tx, ty, q, t, seed, w, p) {
    const px = lerp(gx, tx, q),
      py = lerp(gy, ty, q);
    if (weapon === 'net') return net(px, py - 24 * sin(PI * q), 8 + 24 * q, t * 6);
    if (weapon === 'laser') {
      line([gx, gy, tx, ty], '#ff2d58cc', 9);
      return line([gx, gy, tx, ty], '#fff0f3', 3);
    }
    if (weapon === 'emp') {
      const pts = [];
      for (let i = 0; i <= 7; i++) pts.push(lerp(gx, tx, i / 7) + (i % 7 ? (rnd(floor(t * 22) + i + seed) - 0.5) * 34 : 0), lerp(gy, ty, i / 7) + (i % 7 ? (rnd(floor(t * 22) + i * 3 + seed) - 0.5) * 34 : 0));
      line(pts, '#56c8ff', 6);
      line(pts, '#f2ffff', 2.4);
      return zap(tx, ty, 12 + 22 * q, t, seed, q);
    }
    if (weapon === 'flame') {
      for (let i = 0; i < 10; i++) {
        const k = (i / 10 + t * 3) % 1;
        if (k <= q + 0.15) puff(fireArt(), lerp(gx, tx, k) + 8 * sin(t * 30 + i), lerp(gy, ty, k) + 8 * cos(t * 27 + i), 9 + 20 * k, 1 - k * 0.5);
      }
      return;
    }
    if (weapon === 'sweep') {
      at(lerp(tx - 90, tx - 12, ease(q)), ty, -1 + 1.5 * q, 1, 1, () => {
        line([0, 46, 0, -18], ink, 8);
        line([0, 46, 0, -18], '#b5bcc6', 4);
        shape([-9, -42, 13, -42, 15, -16, -11, -16], '#d8a94a', ink, 2.6);
      });
      return;
    }
    if (weapon === 'drone') {
      const x = lerp(gx, tx, q),
        y = lerp(gy, ty, q) - 50 * sin(PI * q);
      line([x, y, tx, ty], '#8ffcff', 3);
      at(x, y, 0.2, 1, 1, () => {
        oval(0, -7, 15, 3, '#e5f4f5', ink, 1.4);
        shape([-12, -4, 12, -4, 8, 6, -8, 6], '#3f6f7a', ink, 2);
      });
      return;
    }
    if (weapon === 'flare') {
      for (let i = 0; i < 5; i++) puff(fireArt(), lerp(gx, tx, max(0, q - i * 0.07)), lerp(gy, ty, max(0, q - i * 0.07)) - 70 * sin(PI * max(0, q - i * 0.07)), 18 - i * 2.4, 1 - i * 0.17);
      return;
    }
    if (weapon === 'shell') {
      line([lerp(gx, tx, max(0, q - 0.3)), lerp(gy, ty, max(0, q - 0.3)), px, py], '#ffcf70', 7);
      oval(px, py, 7, 7, '#fff6d1', '#d4762f', 2.6);
      return;
    }
    if (weapon === 'plasma') {
      const sx = gx,
        sy = gy;
      puff(blueArt(), sx, sy, 40 * (1 - q), 1);
      for (let i = 0; i < 4; i++) puff(blueArt(), lerp(sx, tx, max(0, q - i * 0.08)), lerp(sy, ty, max(0, q - i * 0.08)), 26 - i * 5, 1 - i * 0.2);
      return;
    }
    if (weapon === 'swarm' || weapon === 'rocket') {
      const n = weapon === 'swarm' ? 3 : 1;
      for (let j = 0; j < n; j++) {
        const side = n === 1 ? 0.5 : j - 1,
          pos = (k) => [lerp(gx, tx, k) + side * 60 * sin(PI * k), lerp(gy, ty, k) - side * 76 * sin(PI * k)];
        for (let i = 1; i < 7; i++) puff(dustArt(), ...pos(max(0, q - i * 0.07)), 4 + i, 0.7 * (1 - i / 7));
        const [x, y] = pos(q),
          [ox, oy] = pos(max(0, q - 0.04));
        at(x, y, Math.atan2(y - oy, x - ox), 1, 1, () => {
          puff(fireArt(), -10, 0, 10, 1);
          shape([-8, -3, 6, -3, 12, 0, 6, 3, -8, 3], '#dcd7c4', ink, 1.6);
        });
      }
      return;
    }
    if (weapon === 'escort') {
      const [x, y] = jetAt(floor(seed) % 2, t);
      line([x, y, lerp(x, tx, q), lerp(y, ty, q)], '#c9f6ffaa', 3);
      return;
    }
    const burst = weapon === 'ciws' ? 6 : weapon === 'vulcan' ? 4 : 1;
    for (let j = 0; j < burst; j++) {
      const k = q - j * 0.13,
        r = max(0, k - (burst > 1 ? 0.1 : 0.4)),
        o = burst > 1 ? (rnd(seed + j) - 0.5) * 15 : 0;
      if (k > 0) line([lerp(gx, tx, r), lerp(gy, ty + o, r), lerp(gx, tx, k), lerp(gy, ty + o, k)], weapon === 'ciws' ? '#ffffff' : '#ffe59b', burst > 1 ? 3 : 4);
    }
    if (q < 0.6) puff(fireArt(), gx, gy, burst > 1 ? 27 : 20, 1 - q);
  }
  function covering(level, t, P) {
    for (const s of crew.layout(level).all) {
      if (!suppressing(level, s.i, t)) continue;
      const w = P(t),
        [x, y] = gunPoint(level, { module: s.i }, t, w),
        [x0, y0] = toWorld(w, ...crew.muzzle(level, s.i, t, -0.5));
      const a = Math.atan2(y - y0, x - x0),
        pace = { vulcan: 24, ciws: 30 }[s.id] ?? 13;
      for (let k = floor((t - 0.42) * pace) + 1; k <= t * pace; k++) {
        const age = t - k / pace,
          b = a + (rnd(k + s.i * 31) - 0.5) * 0.11,
          d = age * 1750;
        line([x + cos(b) * d, y + sin(b) * d, x + cos(b) * (d + 34), y + sin(b) * (d + 34)], s.id === 'ciws' ? '#ffffff' : '#ffe08a', rushing(level, t) ? 5 : 3.4);
      }
    }
  }
  const jetAt = (i, t) => [640 + (i ? -1 : 1) * 330 * cos(t * 0.34 + i) + 60 * sin(t * 0.9), (i ? 78 : 112) + 26 * sin(t * 0.8 + i * 2)];
  function escorts(level, t) {
    if (level.number < 12 || t < 3.4) return;
    for (const i of [0, 1]) {
      const [x, y] = jetAt(i, t),
        arrive = ease((t - 3.4) / 2);
      const px = lerp(-160, x, arrive);
      for (let k = 1; k < 8; k++) puff(dustArt(), px - 34 - k * 17, y + 2, 6 + k, 0.42 * (1 - k / 8));
      at(px, y, 0.06 * cos(t * 0.8 + i * 2), 0.8, 0.8, () => {
        puff(fireArt(), -44, 1, 17, 1);
        shape([-38, -15, -27, -15, -6, -4, -34, -2], '#2c3346', ink, 2.5);
        shape([-42, 1, -24, -8, 24, -7, 50, 2, 24, 7, -30, 8], '#4b556d', ink, 3);
        shape([4, 3, -34, 19, -14, 4], '#363f55', ink, 2.5);
        shape([14, -7, 23, -12, 34, -5], '#7fe9ee', ink, 2);
      });
    }
  }
  function fireworks(level, t) {
    const from = level.sec - level.victory;
    if (!level.victory || t < from) return;
    for (let i = 0; i < level.victory / 0.75; i++) {
      const age = t - from - i * 0.75;
      if (age < 0 || age > 1.5) continue;
      const x = 110 + 1060 * rnd(i + 3),
        y = 60 + 150 * rnd(i + 40),
        col = ['#ffd84f', '#ff7290', '#79f0c4', '#86cfff', '#d8a0ff'][i % 5];
      if (age < 0.2) puff(softArt(), x, y, 60, 1 - age / 0.2);
      c.globalAlpha = 1 - age / 1.5;
      for (let k = 0; k < 22; k++) {
        const a = k * 0.2856,
          d = (k % 2 ? 108 : 70) * (1 - Math.exp(-age * 4));
        line([x + cos(a) * d * 0.86, y + sin(a) * d * 0.86 + 40 * age * age, x + cos(a) * d, y + sin(a) * d + 44 * age * age], col, 4);
      }
      c.globalAlpha = 1;
    }
  }
  function net(x, y, r, a) {
    at(x, y, a, 1, 1, () => {
      for (let i = -2; i <= 2; i++) {
        const w = Math.sqrt(max(0, 1 - (i / 2.6) ** 2)) * r;
        line([-w, i * r * 0.38, w, i * r * 0.38], '#f3ead0', 1.5);
        line([i * r * 0.38, -w, i * r * 0.38, w], '#f3ead0', 1.5);
      }
      oval(0, 0, r, r, null, '#f3ead0', 2.4);
      for (let i = 0; i < 6; i++) oval(cos(i * 1.047) * r, sin(i * 1.047) * r, 3, 3, '#7b6b5f', ink, 1);
    });
  }
  function wounds(level, t, P) {
    const p = plan(level);
    const power = (shift) => (e) => ease((strain(level, e) - shift) / 0.55);
    trail(t, (e) => toWorld(P(e), p.half * 0.46, -p.h + 2), power(0.22), 15, 1.8, 24);
    trail(t, (e) => toWorld(P(e), -p.half * 0.3, -4), power(0.5), 13, 1.7, 22);
  }
  function scars(level, t) {
    const p = plan(level),
      l = strain(level, t);
    if (l < 0.12) return;
    c.save();
    c.globalAlpha = ease((l - 0.12) / 0.4);
    for (const [u, v, s] of [[0.46, -0.45, 1], [-0.3, 0.1, 0.85], [0.1, 0.35, 0.7]]) {
      at(u * p.half, v * p.h, u * 3, s, s, () => {
        shape([-17, -7, -6, -11, 3, -6, 15, -9, 11, 2, 17, 9, 2, 7, -7, 12, -10, 2], '#2b2630', '#7b6a55', 2);
        line([-7, -2, 1, 2, 8, -1], '#ff8f4d', 2.2);
      });
    }
    c.restore();
  }
  function kills(level, t) {
    let n = level.kills;
    for (const h of level.hits) if (h <= t) n++;
    return n;
  }

  const bosses = planeBosses({ c, shape, line, oval, at, puff, blast, trail, smokeArt, fireArt, dustArt, softArt, blueArt, graphic, GROUND, SCROLL, stationAt });
  return {
    pose,
    strain,
    back(level, previous, t, P) {
      trucks(level, t, P);
      groundFighters(level, t, P);
      if (previous?.assault && previous.boss === 'shark') sharkFalls(level, t);
      bosses.back(level, previous, t);
      escorts(level, t);
      fireworks(level, t);
      wounds(level, t, P);
      airborne(level, t, P);
      return kills(level, t);
    },
    riding(level, t) {
      scars(level, t);
      clinging(level, t);
    },
    front(level, t, P) {
      covering(level, t, P);
      if (level.boss === 'shark') shark(level, t, P);
      else bosses.front(level, t, P);
      falls(level, t, P);
    },
    bossBar,
    crew,
    // Crew, cabin and weapons, drawn inside the aircraft transform.
    stations(level, t, battle) {
      const p = plan(level),
        boss = bossPlan(level),
        b = t - level.bossAt;
      let jolt = 0;
      if (boss) for (const s of boss.bites) if (b > s && b < s + 1.2) jolt = 1 - (b - s) / 1.2;
      const lock = () => {
        const f = p.fighters.find((m) => !m.ground && !m.clings && m.hit > t && m.hit - t < 1.3);
        if (!f) return null;
        const w = { x: 0, y: 0, a: 0 },
          q = clamp(1 - (f.hit - t) / 1.3);
        const [x, y] = [f.side * (p.half + f.wait), clamp((f.sy - 40) / 470) * 360 - 245];
        return [x + w.x + f.side * 60 * (1 - q), y];
      };
      crew.draw(level, t, { danger: strain(level, t), battle, won: level.victory > 0 && t > level.sec - level.victory, lock, jolt, charge: railCharge(level, t) });
    },
  };
}
