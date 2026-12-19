// Working stations for the close-quarters battle: every country runs its own module.
// A station is picked by joining order, so custom rosters work without extra JSON.
const { sin, cos, PI, max, min, floor, abs, atan2, exp } = Math;
const ink = '#1d1b2d';
const clamp = (n) => min(1, max(0, n));
const ease = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = (n) => (((sin(n * 12.9898 + 4.137) * 43758.5453) % 1) + 1) % 1;

// weapon: how it clears flyers. ground: it also handles targets below.
export const modules = [
  { id: 'revolver', zone: 'roof', weapon: 'gun', role: 'ATTACK' },
  { id: 'sacks', zone: 'cabin', ground: true, role: 'ATTACK' },
  { id: 'nets', zone: 'belly', weapon: 'net', role: 'DEFENSE' },
  { id: 'nose', zone: 'nose', weapon: 'gun', side: 1, role: 'ATTACK' },
  { id: 'patch', zone: 'cabin', role: 'REPAIR' },
  { id: 'tail', zone: 'tail', weapon: 'gun', side: -1, role: 'DEFENSE' },
  { id: 'rockets', zone: 'belly', weapon: 'rocket', role: 'ATTACK' },
  { id: 'radar', zone: 'roof', role: 'SUPPORT' },
  { id: 'cannon', zone: 'belly', weapon: 'shell', role: 'ATTACK' },
  { id: 'guided', zone: 'belly', ground: true, role: 'ATTACK' },
  { id: 'flares', zone: 'roof', weapon: 'flare', role: 'DEFENSE' },
  { id: 'vulcan', zone: 'roof', weapon: 'vulcan', role: 'ATTACK' },
  { id: 'loader', zone: 'cabin', role: 'SUPPORT' },
  { id: 'fire', zone: 'cabin', weapon: 'flame', role: 'ATTACK' },
  { id: 'sweeper', zone: 'cabin', weapon: 'sweep', role: 'DEFENSE' },
  { id: 'scope', zone: 'cabin', role: 'SUPPORT' },
  { id: 'swarm', zone: 'roof', weapon: 'swarm', role: 'ATTACK' },
  { id: 'armor', zone: 'cabin', role: 'DEFENSE' },
  { id: 'ciws', zone: 'roof', weapon: 'ciws', role: 'DEFENSE' },
  { id: 'drones', zone: 'belly', weapon: 'drone', role: 'SUPPORT' },
  { id: 'emp', zone: 'roof', weapon: 'emp', role: 'ATTACK' },
  { id: 'targeting', zone: 'belly', role: 'SUPPORT' },
  { id: 'escort', zone: 'cabin', weapon: 'escort', role: 'ATTACK' },
  { id: 'plasma', zone: 'roof', weapon: 'plasma', role: 'ATTACK' },
  { id: 'laser', zone: 'roof', weapon: 'laser', role: 'DEFENSE' },
];
export const roleColors = { ATTACK: '#e2405a', DEFENSE: '#3f8fe0', REPAIR: '#e79a2d', SUPPORT: '#36a866' };

export function planeCrew(T, graphic, flags, sizes, hullHeight) {
  const { c, shape, line, oval, at, puff, fireArt, dustArt, blueArt, redArt } = T;
  function box(x, y, w, h, fill, r = 3, edge = ink, weight = 2.4) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (edge) {
      c.strokeStyle = edge;
      c.lineWidth = weight;
      c.stroke();
    }
  }
  function decal(code, x, y, w = 17, h = 12) {
    const flag = flags.get(code);
    if (flag) c.drawImage(flag, x, y, w, h);
    box(x, y, w, h, null, 1, ink, 1.6);
  }

  // ---------- Layout ----------
  const layouts = new WeakMap();
  function layout(level) {
    if (layouts.has(level)) return layouts.get(level);
    const half = sizes[level.form] / 2,
      h = hullHeight(level.form),
      crop = level.form === 'crop',
      big = level.form === 'fortress';
    const all = level.crew.map((code, i) => ({ code, i, ...modules[i % modules.length], fresh: i >= level.crew.length - level.add.length }));
    const size = crop ? 20 : 18;
    const place = (list, from, to, y) => list.forEach((s, k) => Object.assign(s, { x: lerp(from, to, (k + 0.5) / list.length), y, room: (to - from) / list.length }));
    const pick = (zone) => all.filter((s) => s.zone === zone);
    if (crop) {
      place([...pick('roof'), ...pick('cabin'), ...pick('nose'), ...pick('tail')], -58, 76, -h + 2);
      place(pick('belly'), -60, 54, h - 2);
    } else {
      const roof = pick('roof');
      if (big) {
        const deck = roof.filter((s) => ['emp', 'laser'].includes(s.id)),
          front = roof.filter((s) => s.id === 'plasma'),
          end = level.number >= 14 ? -26 : 66;
        place(deck, 84, 256, -h - 55);
        place(front, 280, 400, -h);
        place(roof.filter((s) => !deck.includes(s) && !front.includes(s)), -half + 104, end, -h);
      } else place(roof, -half * 0.5, half - 186, -h + 1);
      const cabinCrew = pick('cabin');
      // A short crew works toward the tail; supplies fill the rest of the hold.
      place(cabinCrew, -half * 0.5, half * (big ? 0.6 : cabinCrew.length < 4 ? 0.36 : 0.72), h - 9);
      place(pick('belly'), -half * (big ? 0.56 : 0.62), half * 0.5, h - 1);
      for (const s of pick('nose')) Object.assign(s, big ? { x: half - 118, y: h - 9, room: 70 } : { x: half - 112, y: -h + 8, room: 70 });
      for (const s of pick('tail')) Object.assign(s, { x: -half + (big ? 40 : level.form === 'fighter' ? 30 : 56), y: -h * 0.35, room: 70 });
    }
    const value = { half, h, crop, big, size, all };
    layouts.set(level, value);
    return value;
  }

  // ---------- Shots: aim and recoil ----------
  const shotLists = new WeakMap();
  function setShots(level, fighters) {
    const map = new Map();
    for (const f of fighters) {
      if (f.module == null) continue;
      if (!map.has(f.module)) map.set(f.module, []);
      map.get(f.module).push(f);
    }
    for (const list of map.values()) list.sort((a, b) => a.hit - b.hit);
    shotLists.set(level, map);
  }
  let covering = () => false;
  let targetOf = null; // (fighter) => local target point at hit time, supplied by the battle.
  const angles = new WeakMap();
  function drive(level, s, t) {
    const list = shotLists.get(level)?.get(s.i) ?? [],
      rest = s.side === -1 ? PI + 0.1 : s.zone === 'belly' ? 0.85 : s.zone === 'nose' ? -0.06 : -0.5;
    let sweep = 0.22 * sin(t * 1.3 + s.i * 1.9),
      last = -9,
      next = null;
    for (const f of list) {
      if (f.hit <= t) last = f.hit;
      else {
        next = f;
        break;
      }
    }
    const aimAt = (f) => {
      if (!angles.has(f)) {
        const p = targetOf?.(level, f) ?? [300, -80];
        angles.set(f, atan2(p[1] - (s.y + (s.zone === 'belly' ? 30 : -34)), p[0] - s.x));
      }
      return angles.get(f);
    };
    let a = rest + sweep;
    const turn = (to, k) => {
      const d = atan2(sin(to - a), cos(to - a));
      a += d * k;
    };
    const past = list.findLast?.((f) => f.hit <= t);
    if (past && t - past.hit < 0.8) turn(aimAt(past), 1 - ease((t - past.hit - 0.25) / 0.55));
    if (next && next.hit - t < 1.1) turn(aimAt(next), ease(1 - (next.hit - t - 0.28) / 0.82));
    const lead = next ? next.hit - t : 9;
    const cover = covering(level, s.i, t) && (t * ({ vulcan: 24, ciws: 30 }[s.id] ?? 13)) % 1 < 0.6 ? 0.72 : 0;
    const recoil = max(cover, exp(-max(0, t - last) * 7) * (t - last < 1 ? 1 : 0), lead < 0.3 ? 0.75 : 0);
    const busy = cover > 0 || lead < 1.1 || t - last < 0.5;
    return { a, recoil, busy, lead, since: t - last };
  }
  const reach = { revolver: 60, nose: 50, tail: 46, vulcan: 56, ciws: 50, plasma: 66, cannon: 52, nets: 34, rockets: 34, laser: 0, emp: 0, flares: 22, swarm: 18, fire: 0, sweeper: 0, drones: 20, escort: 0, sacks: 0, guided: 0 };
  function muzzle(level, i, t, along = 1) {
    const { all, h } = layout(level),
      s = all[i];
    if (!s) return [0, 0];
    if (s.id === 'laser') return [s.x + 14, s.y - 66];
    if (s.id === 'emp') return [s.x + 14, s.y - 62];
    if (s.id === 'fire') return droneAt(s, t, h);
    if (s.zone === 'cabin') return [s.x, h + 14];
    const { a } = drive(level, s, t),
      up = s.zone === 'belly' ? 30 : s.zone === 'tail' ? 0 : -34,
      gx = s.x + (s.zone === 'roof' ? 14 : s.zone === 'nose' ? 62 : s.zone === 'tail' ? -14 : 12);
    const r = (reach[s.id] ?? 30) * along;
    return [gx + cos(a) * r, s.y + (s.zone === 'nose' ? -22 : up) + sin(a) * r];
  }

  // ---------- Countryball with hands ----------
  function worker(s, x, y, r, t, { hands = [], look = [0.4, 0], alarm = 0.35, lean = 0, hop = 0, step = null, joy = 0, tool = null } = {}) {
    const bounce = hop + (step == null ? 0 : abs(sin(step)) * 4),
      cy = y - r - 3 - bounce;
    for (const side of [-1, 1]) {
      const move = step == null ? 0 : sin(step + (side > 0 ? PI : 0));
      oval(x + side * r * 0.42 + move * 6, y - 2.4 - max(0, move) * 4, r * 0.3, r * 0.19, '#3a2f3c', ink, 1.6);
    }
    const draw = ([hx, hy], front) => {
      const sx = x + (front ? r * 0.5 : -r * 0.5),
        sy = cy + r * 0.35,
        mx = (sx + hx) / 2,
        my = (sy + hy) / 2 + 4;
      line([sx, sy, mx, my, hx, hy], ink, r * 0.42);
      line([sx, sy, mx, my, hx, hy], '#f0dcc0', r * 0.22);
      oval(hx, hy, r * 0.27, r * 0.27, '#fff4dd', ink, 1.8);
    };
    if (hands[1]) draw(hands[1], false);
    graphic.crew(s.code, x, cy, r, t, s.i, { contact: false, alarm, relief: joy, look, lean });
    tool?.(x, cy);
    if (hands[0]) draw(hands[0], true);
  }
  const mood = (ctx) => ({ alarm: clamp(0.25 + ctx.danger), joy: ctx.won ? 1 : 0 });
  function cheer(s, x, y, r, t) {
    const hop = abs(sin(t * 6 + s.i * 1.3)) * 11,
      wave = sin(t * 11 + s.i) * 5;
    worker(s, x, y, r, t, { hands: [[x + r * 0.95 + wave * 0.5, y - hop - r * 2.7], [x - r * 0.95 + wave * 0.5, y - hop - r * 2.7]], hop, alarm: 0.1, joy: 1, look: [0, -0.7] });
  }

  // ---------- Guns ----------
  function flash(x, power) {
    if (power < 0.45) return;
    puff(fireArt(), x + 8, 0, 17 + 12 * power, power);
    shape([x - 2, -4, x + 15, -10, x + 11, -3, x + 34 * power, 0, x + 11, 4, x + 15, 10, x - 2, 4], '#fff6c8', null);
  }
  // Draws a weapon pointing right and keeps it upright when it turns around.
  const aimed = (x, y, a, kick, draw) => at(x, y, a, 1, cos(a) < 0 ? -1 : 1, () => { c.translate(-kick * 8, 0); draw(); });
  function stand(x, y, top, color = '#6b6d72') {
    shape([x - 13, y, x - 5, top, x + 5, top, x + 13, y], color, ink, 2.4);
    line([x - 8, y - 5, x + 8, y - 5], '#ffffff55', 2);
  }
  function gunner(ctx, s, t, art, { top = -30, grip = -8, stand: base = true, tint } = {}) {
    const d = drive(ctx.level, s, t),
      gx = s.x + 14,
      gy = s.y + top - 4,
      r = ctx.size;
    const bx = s.x - 13 - cos(d.a) * 3,
      kick = d.recoil;
    if (base) stand(gx, s.y, gy + 4, tint);
    const hold = (k) => [gx + cos(d.a) * (grip + k) - kick * 5 * cos(d.a), gy + sin(d.a) * (grip + k) + 3];
    const body = () => worker(s, bx - kick * 3, s.y, r, t, { hands: [hold(2), hold(-7)], look: [cos(d.a), sin(d.a)], hop: kick * 3 * abs(sin(t * 40)), lean: kick * -0.14 + 0.05 * sin(t * 4 + s.i), ...mood(ctx) });
    body();
    aimed(gx, gy, d.a, kick, () => art(d));
    return d;
  }
  const art = {
    revolver: (s) => (d) => {
      shape([-18, 2, -8, 2, -13, 20, -24, 18], '#8a4e31', ink, 2.6);
      box(-12, -8, 26, 15, '#a7adb8', 4);
      at(1, 0, 0, 1, 1, () => { oval(0, 0, 10, 10, '#7d8390', ink, 2.4); for (let i = 0; i < 6; i++) oval(cos(i * 1.05 + d.since * 2) * 6, sin(i * 1.05 + d.since * 2) * 6, 1.9, 1.9, '#33323f', null); });
      box(10, -7, 46, 9, '#c9ced6', 2);
      line([14, -4.5, 52, -4.5], '#ffffff99', 2);
      shape([50, -7, 55, -13, 56, -7], '#70757f', ink, 1.6);
      decal(s.code, 20, -6, 12, 7);
      flash(56, d.recoil);
    },
    twin: (s) => (d) => {
      for (const y of [-6, 4]) {
        box(-10, y - 3, 56, 6, '#50535e', 2, ink, 2);
        for (let i = 0; i < 4; i++) line([12 + i * 7, y - 3, 12 + i * 7, y + 3], '#aeb2ba', 1.8);
      }
      box(-18, -11, 26, 21, '#6b7357', 4);
      decal(s.code, -13, -5, 15, 10);
      flash(46, d.recoil);
    },
    vulcan: (s) => (d) => {
      const spin = d.busy ? d.since * 30 : d.since * 2;
      box(-20, -13, 30, 26, '#5f6b7c', 6);
      for (let i = 0; i < 4; i++) box(8, -10 + ((i * 5.6 + (spin % 1) * 5.6) % 20), 46, 4.4, i % 2 ? '#9ba2ad' : '#6e747f', 2, ink, 1.5);
      box(34, -11, 7, 22, '#3c404c', 2);
      decal(s.code, -15, -6);
      flash(54, d.recoil);
    },
    ciws: (s) => (d) => {
      box(6, -5, 44, 10, '#747b86', 3);
      for (let i = 0; i < 4; i++) line([16 + i * 8, -5, 16 + i * 8, 5], ink, 2);
      oval(-2, -2, 17, 18, '#f3f1e6', ink, 2.8);
      oval(-7, -9, 5, 4, '#ffffff', null);
      decal(s.code, -11, -4, 18, 12);
      flash(50, d.recoil);
    },
    plasma: (s) => (d) => {
      const charge = d.lead < 1.1 ? ease(1 - d.lead / 1.1) : 0;
      box(-24, -15, 40, 30, '#e3dfcf', 7);
      for (let i = 0; i < 3; i++) box(12 + i * 13, -12 + i * 2, 8, 24 - i * 4, '#4fc9e8', 3);
      box(16, -5, 46, 10, '#59606e', 3);
      puff(blueArt(), 64, 0, 14 + 24 * charge + 20 * d.recoil, 0.35 + charge * 0.65);
      decal(s.code, -18, -7, 20, 13);
    },
    cannon: (s) => (d) => {
      box(-18, -13, 30, 26, '#596349', 8);
      box(8, -8, 44, 16, '#7b8466', 3);
      box(44, -11, 10, 22, '#454c3c', 3);
      decal(s.code, -12, -6);
      flash(54, d.recoil * 1.2);
    },
    net: (s) => (d) => {
      shape([-16, -8, 10, -8, 32, -18, 32, 18, 10, 8, -16, 8], '#4d9a6b', ink, 2.6);
      if (d.since > 0.6) {
        for (let i = -1; i <= 1; i++) line([26, i * 10, 35, i * 5], '#f3ead0', 2);
        oval(34, 0, 5, 14, null, '#f3ead0', 2.4);
      }
      decal(s.code, -10, -5, 15, 10);
    },
    rockets: (s) => (d) => {
      for (const y of [-11, 0, 11]) {
        box(-20, y - 5, 42, 10, '#6a7186', 4, ink, 2);
        if (d.since > 0.5 || y !== 0) shape([20, y - 4, 27, y - 4, 35, y, 27, y + 4, 20, y + 4], '#d9493f', ink, 1.8);
      }
      box(-8, -16, 14, 32, '#8d94a6', 3);
      decal(s.code, -8, -5, 14, 10);
    },
  };

  // ---------- Stations ----------
  const droneAt = (s, t, h) => [s.x + 70 * sin(t * 0.9) + 30, -h - 118 + 14 * sin(t * 2.2)];
  function gondola(s, r, color = '#5b6475') {
    line([s.x - 30, s.y - 2, s.x - 27, s.y + 17], ink, 5);
    line([s.x + 22, s.y - 2, s.x + 19, s.y + 17], ink, 5);
    shape([s.x - 33, s.y + 30, s.x + 12, s.y + 30, s.x + 6, s.y + 47, s.x - 27, s.y + 47], color, ink, 2.6);
    decal(s.code, s.x - 19, s.y + 33, 17, 11);
  }
  function bellyGunner(ctx, s, t, draw) {
    const d = drive(ctx.level, s, t),
      gx = s.x + 16,
      gy = s.y + 30,
      r = ctx.size * 0.92;
    const hold = (k) => [gx + cos(d.a) * k, gy + sin(d.a) * k];
    worker(s, s.x - 12 - d.recoil * 3, s.y + 40, r, t, { hands: [hold(-10), hold(-18)], look: [cos(d.a), sin(d.a)], hop: d.recoil * 2, lean: 0.06 * sin(t * 3.6 + s.i), ...mood(ctx) });
    gondola(s, r);
    aimed(gx, gy, d.a, d.recoil, () => draw(d));
  }
  const stations = {
    revolver: (ctx, s, t) => gunner(ctx, s, t, art.revolver(s), { tint: '#7c5a42' }),
    vulcan: (ctx, s, t) => gunner(ctx, s, t, art.vulcan(s)),
    ciws: (ctx, s, t) => gunner(ctx, s, t, art.ciws(s), { tint: '#c9c8bd' }),
    plasma: (ctx, s, t) => gunner(ctx, s, t, art.plasma(s), { tint: '#8b94a0' }),
    nets: (ctx, s, t) => bellyGunner(ctx, s, t, art.net(s)),
    rockets: (ctx, s, t) => bellyGunner(ctx, s, t, art.rockets(s)),
    cannon: (ctx, s, t) => bellyGunner(ctx, s, t, art.cannon(s)),
    nose(ctx, s, t) {
      const d = drive(ctx.level, s, t),
        gx = s.x + 62,
        gy = s.y - 22,
        r = ctx.size;
      worker(s, s.x - d.recoil * 2, s.y, r, t, { hands: [[s.x + 25, s.y - 19], [s.x + 20, s.y - 14]], look: [cos(d.a), sin(d.a)], hop: d.recoil * 2, lean: 0.07 * sin(t * 2.6), ...mood(ctx) });
      line([s.x + 24, s.y - 4, s.x + 24, s.y - 19], ink, 5);
      oval(s.x + 24, s.y - 20, 8, 3.4, null, '#d0b16c', 3);
      stand(gx, gy + 18, gy + 4);
      aimed(gx, gy, d.a, d.recoil, () => art.twin(s)(d));
    },
    tail(ctx, s, t) {
      const d = drive(ctx.level, s, t);
      oval(s.x, s.y, 29, 28, '#394358', ink, 3);
      worker(s, s.x + 5, s.y + 21, ctx.size, t, { hands: [[s.x - 16, s.y + 3], [s.x - 13, s.y + 8]], look: [cos(d.a), sin(d.a)], hop: d.recoil * 2, ...mood(ctx) });
      aimed(s.x - 14, s.y + 2, d.a, d.recoil, () => art.twin(s)(d));
      oval(s.x, s.y, 29, 28, '#bdefff22', '#c9e8ee', 2.4);
      line([s.x - 4, s.y - 27, s.x - 4, s.y + 27], '#c9e8ee99', 2);
    },
    sacks(ctx, s, t) {
      // Grab, run to the hatch, drop, run back.
      const u = (t * 0.48 + s.i * 0.2) % 1,
        span = min(58, s.room * 0.66),
        run = u < 0.2 ? 0 : u < 0.45 ? ease((u - 0.2) / 0.25) : u < 0.62 ? 1 : 1 - ease((u - 0.62) / 0.3);
      const x = s.x - span / 2 + span * run,
        r = ctx.size,
        moving = (u > 0.2 && u < 0.45) || (u > 0.62 && u < 0.92);
      for (const [dx, dy] of [[-12, 0], [4, 0], [-4, -15]]) sack(s.x - span / 2 - 12 + dx, s.y - 9 + dy, 0, s.code);
      box(s.x + span / 2 + 8, s.y - 2, 26, 5, '#2a2331', 1);
      const carry = u > 0.1 && u < 0.53,
        toss = u > 0.5 && u < 0.62 ? (u - 0.5) / 0.12 : 0;
      const hy = s.y - r * (u < 0.1 ? 0.6 : 2.5) + toss * 18;
      worker(s, x, s.y, r, t, { hands: [[x + 10 + toss * 12, hy], [x - 8 + toss * 12, hy]], step: moving ? t * 17 : null, look: [run > 0.5 ? 0.8 : -0.6, toss ? 0.8 : 0], lean: moving ? (u < 0.5 ? 0.16 : -0.16) : 0, ...mood(ctx) });
      if (carry) sack(x + 1, hy - 9, 0.1 * sin(t * 13), s.code);
      if (u > 0.53 && u < 0.66) sack(s.x + span / 2 + 20, lerp(s.y - 34, s.y + 46, (u - 0.53) / 0.13), u * 12, s.code);
    },
    patch(ctx, s, t) {
      // Runs the whole deck and hammers on the worst panel.
      const few = ctx.all.filter((m) => m.zone === 'cabin').length < 4,
        spot = (k) => lerp(few ? 0 : -0.4, few ? 0.62 : 0.46, rnd(k * 7 + s.i)) * ctx.half,
        k = floor(t / 2.6),
        u = (t / 2.6) % 1,
        a = spot(k),
        b = spot(k + 1),
        go = ease(u / 0.34),
        x = lerp(a, b, go),
        r = ctx.size;
      const running = u < 0.34,
        swing = running ? 0 : abs(sin(t * 12));
      const px = b + 26,
        py = ctx.y0 + 20;
      if (!running) {
        box(px - 13, py - 10, 26, 20, '#8f9a94', 2);
        for (const [dx, dy] of [[-9, -6], [9, -6], [-9, 6], [9, 6]]) oval(px + dx, py + dy, 1.8, 1.8, '#f3daa4', null);
        if (swing < 0.25) for (let i = 0; i < 6; i++) line([px + cos(i * 1.1) * 6, py + sin(i * 1.1) * 6, px + cos(i * 1.1) * 18, py + sin(i * 1.1) * 18], '#ffd75e', 2.4);
      }
      const hx = running ? x + 15 : px - 12 - swing * 5,
        hy = running ? s.y - 20 : py + 5 - swing * 13;
      worker(s, x, s.y, r, t, {
        hands: [[hx, hy], [x - 14, s.y - 15]], step: running ? t * 20 : null, look: [running ? Math.sign(b - a) : 0.8, running ? 0 : -0.6], lean: running ? 0.2 * Math.sign(b - a) : 0.05, ...mood(ctx),
        tool: () => at(hx, hy, running ? -0.6 : -1.1 + swing * 0.9, 1, 1, () => {
          line([0, 3, 0, -17], ink, 8);
          line([0, 3, 0, -17], '#b9c0c8', 4.4);
          shape([-7, -18, -7, -27, -3, -22, 3, -22, 7, -27, 7, -18, 3, -14, -3, -14], '#d7dde3', ink, 2);
        }),
      });
      box(x - 25, s.y - 10, 11, 9, '#c2443d', 2, ink, 1.8);
    },
    radar(ctx, s, t) {
      const r = ctx.size,
        gx = s.x + 15,
        spin = cos(t * 3.2);
      line([gx, s.y, gx, s.y - 58], ink, 7);
      line([gx, s.y, gx, s.y - 58], '#8c98a6', 3.4);
      at(gx, s.y - 62, 0, max(0.14, abs(spin)) * Math.sign(spin || 1), 1, () => {
        shape([-24, -16, -14, -9, 14, -9, 24, -16, 18, 8, -18, 8], '#dfe5e8', ink, 2.6);
        line([0, -5, 0, -20], ink, 3);
        oval(0, -21, 3.4, 3.4, '#ff5a4b', ink, 1.5);
      });
      const pulse = (t * 0.55 + s.i * 0.1) % 1;
      c.globalAlpha = (1 - pulse) * 0.5;
      oval(gx, s.y - 62, 180 * pulse, 180 * pulse, null, '#bff7ea', 2.6);
      c.globalAlpha = 1;
      box(gx - 12, s.y - 25, 24, 18, '#2d3b4c', 3);
      oval(gx, s.y - 16, 6.4, 6.4, '#173f36', '#62e6b3', 1.5);
      line([gx, s.y - 16, gx + cos(t * 4) * 6, s.y - 16 + sin(t * 4) * 6], '#9bffd5', 1.8);
      decal(s.code, gx - 8, s.y - 42, 16, 11);
      const crank = t * 6.4;
      worker(s, s.x - 14, s.y, r, t, { hands: [[gx - 7 + cos(crank) * 7, s.y - 22 + sin(crank) * 7], [s.x - 24, s.y - 30 + 2 * sin(t * 5)]], look: [0.5 * cos(t * 1.7), -0.6], lean: 0.08 * sin(crank), ...mood(ctx) });
    },
    guided(ctx, s, t) {
      const r = ctx.size * 0.92,
        u = (t * 0.6 + 0.3) % 1;
      worker(s, s.x - 12, s.y + 40, r, t, { hands: [[s.x + 8 + 4 * sin(t * 4), s.y + 22 + 3 * cos(t * 3)], [s.x + 3, s.y + 26]], look: [0.6, 0.8], lean: 0.1 * sin(t * 2), ...mood(ctx) });
      gondola(s, r, '#59624a');
      box(s.x + 1, s.y + 23, 13, 8, '#2c3340', 2);
      for (const i of [0, 1]) {
        const dropped = i === 1 && u > 0.72;
        if (dropped) continue;
        at(s.x + 25, s.y + 15 + i * 17, 0.06 * sin(t * 5 + i), 1, 1, () => {
          shape([-16, -5, 12, -5, 21, 0, 12, 5, -16, 5], '#8b9477', ink, 2.2);
          shape([-16, -5, -23, -10, -21, 0, -23, 10, -16, 5], '#59634e', ink, 1.8);
          line([7, -5, 7, 5], '#e6c34d', 3);
        });
      }
      const k = 0.5 + 0.3 * sin(t * 1.4);
      line([s.x + 12, s.y + 48, s.x + 12 + 190 * k, s.y + 250], '#ff4b6655', 2);
    },
    flares(ctx, s, t) {
      const d = drive(ctx.level, s, t),
        r = ctx.size,
        u = (t * 0.8 + s.i * 0.17) % 1,
        gx = s.x + 15;
      box(gx - 15, s.y - 25, 30, 25, '#a8433c', 3);
      for (let i = 0; i < 3; i++) box(gx - 13 + i * 9, s.y - 33, 7, 10, '#e9c45a', 2, ink, 1.8);
      decal(s.code, gx - 9, s.y - 18);
      const throwing = u > 0.5 && u < 0.75 ? (u - 0.5) / 0.25 : 0;
      const hx = s.x - 2 + throwing * 18,
        hy = s.y - 30 - 26 * sin(PI * throwing);
      worker(s, s.x - 14, s.y, r, t, { hands: [[hx, hy], [gx - 14, s.y - 27]], hop: throwing * 5, look: [0.4, -0.8], lean: throwing * 0.2, ...mood(ctx) });
      if (u < 0.62) {
        line([hx, hy - 2, hx + 5, hy - 13], '#c93d38', 5);
        puff(fireArt(), hx + 6, hy - 16, 12 + 2 * sin(t * 40), 1);
      }
      if (d.busy || u > 0.6) {
        const age = u > 0.6 ? u - 0.6 : u + 0.4;
        for (let i = 0; i < 3; i++) {
          const x = s.x + 8 - age * (130 + i * 46),
            y = s.y - 58 - age * 60 + 210 * age * age + i * 13;
          puff(fireArt(), x, y, 15 * (1 - age), 1);
          puff(dustArt(), x + 13, y - 5, 14, 0.5 * (1 - age));
        }
      }
    },
    loader(ctx, s, t) {
      // Crank and belt: shells climb toward the roof guns.
      const r = ctx.size,
        wide = min(70, s.room - 8),
        crank = t * 8,
        x0 = s.x - wide / 2 + 20,
        x1 = s.x + wide / 2 + 6,
        top = ctx.y0 + 12;
      line([x0, s.y - 8, x1, top], ink, 15);
      line([x0, s.y - 8, x1, top], '#474d5b', 10);
      for (let i = 0; i < 5; i++) {
        const k = (i / 5 + t * 0.42) % 1;
        at(lerp(x0, x1, k), lerp(s.y - 8, top, k) - 6, atan2(top - s.y + 8, x1 - x0), 1, 1, () => {
          box(-9, -4, 13, 8, '#e0b04a', 2, ink, 1.6);
          shape([4, -4, 11, 0, 4, 4], '#c9583f', ink, 1.6);
        });
      }
      oval(x0, s.y - 15, 11, 11, '#8d929d', ink, 2.6);
      line([x0, s.y - 15, x0 + cos(crank) * 12, s.y - 15 + sin(crank) * 12], ink, 4);
      const hand = [x0 + cos(crank) * 12, s.y - 15 + sin(crank) * 12];
      worker(s, x0 - 19, s.y, r, t, { hands: [hand, [hand[0] - 4, hand[1] + 4]], look: [0.8, sin(crank) * 0.5], lean: 0.17 * cos(crank), hop: 1.6 * abs(sin(crank)), ...mood(ctx) });
      decal(s.code, x1 - 16, s.y - 15);
    },
    console(ctx, s, t, screen, pose) {
      const r = ctx.size,
        gx = s.x + 14;
      box(gx - 13, s.y - 35, 32, 25, '#27303f', 4);
      c.save();
      c.beginPath();
      c.rect(gx - 10, s.y - 32, 26, 19);
      c.clip();
      screen(gx + 3, s.y - 23);
      c.restore();
      shape([gx - 17, s.y, gx - 12, s.y - 11, gx + 20, s.y - 11, gx + 22, s.y], '#707a88', ink, 2.4);
      for (let i = 0; i < 3; i++) oval(gx - 5 + i * 7, s.y - 6, 2, 2, (floor(t * 5) + i) % 3 ? '#ffcf5c' : '#ff6a59', null);
      decal(s.code, gx + 5, s.y - 47, 15, 10);
      worker(s, s.x - 15, s.y, r, t, { ...mood(ctx), ...pose(gx) });
    },
    fire(ctx, s, t) {
      stations.console(ctx, s, t, (x, y) => {
        box(x - 14, y - 11, 28, 22, '#3a1b24', 0, null);
        for (let i = 0; i < 4; i++) puff(fireArt(), x - 9 + i * 6, y + 5 + 2 * sin(t * 9 + i), 8, 0.9);
      }, (gx) => ({ hands: [[gx - 6 + 5 * sin(t * 3.1), s.y - 15], [gx - 11, s.y - 12]], look: [0.7, -0.5], lean: 0.16 * sin(t * 3.1) }));
      const [x, y] = droneAt(s, t, ctx.h),
        d = drive(ctx.level, s, t);
      at(x, y, 0.1 * sin(t * 2), 1, 1, () => {
        for (const k of [-1, 1]) {
          line([0, 0, k * 22, -9], ink, 5);
          oval(k * 22, -13, 15 * max(0.2, abs(sin(t * 40))), 3, '#dce7ea', ink, 1.6);
        }
        box(-13, -8, 26, 17, '#c5503e', 6);
        oval(7, 0, 4.5, 4.5, '#ffe28a', ink, 1.8);
        decal(s.code, -10, -4, 12, 8);
        if (!d.busy) puff(fireArt(), 18, 4, 8, 0.8);
      });
    },
    sweeper(ctx, s, t) {
      const pull = 0.5 + 0.5 * sin(t * 2.6),
        r = ctx.size,
        gx = s.x + 13;
      box(gx - 10, s.y - 12, 24, 12, '#5c6675', 3);
      const lx = gx + 2 + lerp(-13, 13, pull);
      line([gx + 2, s.y - 11, lx, s.y - 35], ink, 7);
      line([gx + 2, s.y - 11, lx, s.y - 35], '#c8ccd2', 3.4);
      oval(lx, s.y - 36, 5, 5, '#e2483f', ink, 2);
      worker(s, s.x - 14 + pull * 5, s.y, r, t, { hands: [[lx - 2, s.y - 32], [lx - 4, s.y - 26]], look: [0.5, -0.7], lean: lerp(-0.22, 0.22, pull), step: t * 5.2, ...mood(ctx) });
      decal(s.code, gx - 5, s.y - 10, 14, 9);
      // The broom rides a rail above the roof and slaps climbers off.
      const bx = lerp(-0.62, 0.3, pull) * ctx.half,
        by = -ctx.h - 8;
      line([bx, by + 6, bx + 8, by - 40], ink, 8);
      line([bx, by + 6, bx + 8, by - 40], '#b5bcc6', 4);
      box(bx - 3, by - 60, 22, 24, '#d8a94a', 3);
      for (let i = 0; i < 5; i++) line([bx + i * 4.4, by - 38, bx - 4 + i * 4.6 + 4 * cos(t * 2.6), by - 18], '#f1d58b', 2.6);
      oval(bx, by + 6, 6, 6, '#444b59', ink, 2);
    },
    scope(ctx, s, t) {
      const r = ctx.size,
        turn = sin(t * 0.9),
        gx = s.x + 9 + turn * 5;
      box(gx - 5, ctx.y0 - 22, 10, s.y - ctx.y0 + 2, '#8a96a4', 3);
      box(gx - 10, ctx.y0 - 33, 24, 14, '#54606f', 4);
      oval(gx + 12, ctx.y0 - 26, 5, 6, '#ff8a5c', ink, 2);
      box(gx - 11, s.y - 29, 22, 11, '#39424f', 4);
      line([gx - 17, s.y - 21, gx + 17, s.y - 21], ink, 5);
      worker(s, gx - 15, s.y, r, t, { hands: [[gx + 13, s.y - 21], [gx - 13, s.y - 20]], look: [0.9, -0.1], lean: 0.09 * turn, step: abs(cos(t * 0.9)) > 0.4 ? t * 9 : null, ...mood(ctx) });
      decal(s.code, gx + 9, s.y - 15);
    },
    swarm(ctx, s, t) {
      const d = drive(ctx.level, s, t),
        r = ctx.size,
        gx = s.x + 15,
        open = d.busy ? 1 : 0.3 + 0.1 * sin(t * 2);
      at(gx, s.y - 4, -0.5 * open, 1, 1, () => {
        box(-17, -34, 34, 32, '#66705a', 4);
        for (let i = 0; i < 9; i++) {
          const x = -10 + (i % 3) * 10,
            y = -28 + floor(i / 3) * 9;
          oval(x, y, 3.6, 3.6, '#1f2230', ink, 1.3);
          if (d.since > 0.35 || i % 2) oval(x, y, 2.3, 2.3, '#e34d41', null);
        }
      });
      decal(s.code, gx - 8, s.y - 12);
      if (d.recoil > 0.3) puff(dustArt(), gx - 14, s.y - 20, 32 * d.recoil, 0.8);
      const push = d.busy ? 4 * abs(sin(t * 13)) : 0;
      worker(s, s.x - 15, s.y, r, t, { hands: [[s.x + 3, s.y - 17 + push], [s.x - 23, s.y - 31 - 4 * sin(t * 4)]], look: [cos(d.a), sin(d.a)], hop: push * 0.6, lean: 0.08 * sin(t * 4), ...mood(ctx) });
    },
    armor(ctx, s, t) {
      const r = ctx.size,
        u = (t * 0.55 + 0.4) % 1,
        lift = ease(u / 0.35) * (1 - ease((u - 0.86) / 0.14)),
        hit = u > 0.4 && u < 0.84 ? abs(sin(t * 13)) : 0;
      const gx = s.x + 17,
        py = lerp(s.y - 12, s.y - 26, lift);
      box(gx - 13, py - 13, 28, 26, '#7b8798', 3);
      line([gx - 9, py - 9, gx + 11, py - 9], '#cdd6df', 2);
      decal(s.code, gx - 7, py - 4);
      if (hit && hit < 0.22) for (let i = 0; i < 5; i++) line([gx - 12, py, gx - 12 - cos(i * 0.7 - 1.4) * 17, py + sin(i * 0.7 - 1.4) * 17], '#ffe07a', 2.2);
      worker(s, s.x - 15, s.y, r, t, {
        hands: [[gx - 18 - hit * 9, py - hit * 10], [gx - 14, py + 10]], look: [0.8, -0.2], lean: 0.1 - hit * 0.15, hop: lift * 2, ...mood(ctx),
        tool: () => at(gx - 18 - hit * 9, py - hit * 10, -0.5 * hit, 1, 1, () => {
          line([-2, 2, 4, -13], ink, 6);
          line([-2, 2, 4, -13], '#b27b48', 3);
          box(-4, -21, 17, 10, '#59616f', 2, ink, 2);
        }),
      });
      // Armour plates hang along the outside of the cabin.
      for (let i = 0; i < 7; i++) {
        const x = lerp(-0.46, 0.66, i / 6) * ctx.half;
        box(x - 13, ctx.h - 5, 25, 12, i % 2 ? '#8290a1' : '#6d798a', 2, ink, 2);
        oval(x, ctx.h + 1, 2, 2, '#e6c765', null);
      }
    },
    drones(ctx, s, t) {
      const r = ctx.size * 0.92,
        u = (t * 0.7) % 1,
        toss = u > 0.45 && u < 0.7 ? (u - 0.45) / 0.25 : 0;
      const hx = s.x + 2 + toss * 18,
        hy = s.y + 22 - sin(PI * toss) * 14;
      worker(s, s.x - 12, s.y + 40, r, t, { hands: [[hx, hy], [s.x - 24, s.y + 24]], look: [0.8, toss ? -0.6 : 0.3], hop: toss * 4, lean: toss * 0.2, ...mood(ctx) });
      gondola(s, r, '#4b6b73');
      const drone = (x, y) => at(x, y, 0.08 * sin(t * 8), 0.8, 0.8, () => {
        for (const k of [-1, 1]) oval(k * 13, -6, 10 * max(0.25, abs(sin(t * 45))), 2.6, '#e5f4f5', ink, 1.4);
        box(-11, -4, 22, 10, '#3f6f7a', 4, ink, 2);
        oval(0, 1, 2.6, 2.6, '#8ffcff', null);
      });
      if (u < 0.6) drone(hx + 8, hy - 6);
      for (let i = 0; i < 4; i++) drone(cos(t * 1.5 + i * 1.57) * ctx.half * 0.8, sin(t * 1.5 + i * 1.57) * 120 + 30);
    },
    emp(ctx, s, t) {
      const d = drive(ctx.level, s, t),
        gx = s.x + 14,
        glow = 0.4 + 0.2 * sin(t * 7) + d.recoil * 0.6;
      stand(gx, s.y, s.y - 34, '#b69256');
      for (let i = 0; i < 4; i++) oval(gx, s.y - 34 - i * 7, 14 - i * 2.2, 4.5, '#d8a14c', ink, 2);
      puff(blueArt(), gx, s.y - 64, 22 + 18 * glow, clamp(glow));
      oval(gx, s.y - 63, 8, 8, '#d8fbff', ink, 2.4);
      for (let k = 0; k < 2; k++) {
        const p = [];
        for (let i = 0; i <= 4; i++) p.push(gx + (rnd(floor(t * 14) + i + k * 9) - 0.5) * 26, s.y - 60 + i * 8);
        line(p, '#8ceaff', 2.2);
      }
      decal(s.code, gx - 8, s.y - 15);
      const jab = d.busy ? abs(sin(t * 10)) : 0.2 * (1 + sin(t * 3));
      worker(s, s.x - 15, s.y, ctx.size, t, { hands: [[gx - 13, s.y - 20 + jab * 7], [s.x - 25, s.y - 18]], look: [0.6, -0.8], hop: jab * 3, lean: 0.09 * sin(t * 5), ...mood(ctx) });
    },
    targeting(ctx, s, t) {
      const r = ctx.size * 0.92;
      worker(s, s.x - 12, s.y + 40, r, t, { hands: [[s.x + 7, s.y + 24 + 4 * abs(sin(t * 9))], [s.x - 1, s.y + 24 + 4 * abs(cos(t * 9))]], look: [0.7, 0.4], hop: 1.5 * abs(sin(t * 9)), lean: 0.05 * sin(t * 2), ...mood(ctx) });
      gondola(s, r, '#58506e');
      box(s.x - 4, s.y + 26, 18, 6, '#252c3a', 2);
      at(s.x + 27, s.y + 22, 0.5 * sin(t * 1.5), 1, 1, () => {
        oval(0, 0, 14, 14, '#4a5268', ink, 2.6);
        oval(4, 2, 7, 7, '#162a34', ink, 2);
        oval(5, 2, 4, 4, '#5dffd0', null);
      });
      if (!ctx.won) {
        const lock = ctx.lock?.();
        if (lock) at(lock[0], lock[1], t * 1.5, 1, 1, () => {
          for (let i = 0; i < 4; i++) at(0, 0, (i * PI) / 2, 1, 1, () => line([16, -25, 25, -25, 25, -16], '#63ffc9', 3));
        });
      }
    },
    escort(ctx, s, t) {
      stations.console(ctx, s, t, (x, y) => {
        box(x - 14, y - 11, 28, 22, '#12324a', 0, null);
        for (let i = 0; i < 3; i++) {
          const a = t * 1.2 + i * 2.1;
          shape([x + cos(a) * 8 + 4, y + sin(a) * 5, x + cos(a) * 8 - 3, y + sin(a) * 5 - 3, x + cos(a) * 8 - 3, y + sin(a) * 5 + 3], '#8ff3ff', null);
        }
      }, () => {
        const wave = sin(t * 5);
        const paddle = (hx, hy, a) => at(hx, hy, a, 1, 1, () => { line([0, 0, 0, -12], ink, 4); oval(0, -16, 7, 7, '#ff7b39', ink, 2); });
        const a = [s.x + 2, s.y - 33 - 9 * wave],
          b = [s.x - 32, s.y - 33 + 9 * wave];
        return { hands: [a, b], look: [0.2, -0.9], hop: 2 * abs(wave), lean: 0.12 * wave, tool: () => { paddle(...a, 0.5 + 0.4 * wave); paddle(...b, -0.5 + 0.4 * wave); } };
      });
    },
    laser(ctx, s, t) {
      const d = drive(ctx.level, s, t),
        gx = s.x + 14,
        y = s.y - 66;
      stand(gx, s.y, y + 22, '#8d939e');
      puff(redArt(), gx, y, 46 + 22 * d.recoil, 0.9);
      oval(gx, y, 22, 22, null, ink, 11);
      oval(gx, y, 22, 22, null, '#ff4d70', 6);
      for (let i = 0; i < 5; i++) oval(gx + cos(t * 3 + i * 1.257) * 22, y + sin(t * 3 + i * 1.257) * 22, 4, 4, '#ffe9ee', ink, 1.6);
      decal(s.code, gx - 8, s.y - 16);
      const turn = t * 5;
      oval(gx - 9, s.y - 27, 8, 8, null, '#d6b25d', 3.4);
      worker(s, s.x - 17, s.y, ctx.size, t, { hands: [[gx - 9 + cos(turn) * 8, s.y - 27 + sin(turn) * 8], [gx - 9 - cos(turn) * 8, s.y - 27 - sin(turn) * 8]], look: [cos(d.a), sin(d.a)], lean: 0.1 * sin(turn), hop: d.recoil * 4, ...mood(ctx) });
    },
  };
  function sack(x, y, a, code) {
    at(x, y, a, 1, 1, () => {
      oval(0, 1, 10, 10, '#b98e5b', ink, 2.2);
      shape([-4, -8, -7, -15, 7, -15, 4, -8], '#8d6940', ink, 1.8);
      decal(code, -5.5, -2.5, 11, 7);
    });
  }

  // ---------- Cabin ----------
  function cabin(ctx, level, t) {
    const { half, h, big } = ctx,
      x0 = -half * 0.52,
      w = half * 1.32,
      y0 = -h + 9,
      hh = 2 * h - 16;
    c.save();
    c.beginPath();
    c.roundRect(x0, y0, w, hh, 5);
    c.clip();
    const g = c.createLinearGradient(0, y0, 0, y0 + hh);
    g.addColorStop(0, big ? '#59627a' : '#4b4a5a');
    g.addColorStop(0.7, big ? '#8d99a8' : '#77727c');
    g.addColorStop(1, '#3f3d4c');
    c.fillStyle = g;
    c.fillRect(x0, y0, w, hh);
    const bays = Math.round(w / 86);
    for (let i = 0; i < bays; i++) {
      const x = x0 + (i * w) / bays;
      line([x, y0, x, y0 + hh], '#2c2a3a', 5);
      line([x + 4, y0, x + 4, y0 + hh], '#b9bcc644', 2);
      box(x + 14, y0 + 7, 26, hh > 70 ? 20 : 11, '#1f3346', 4, ink, 2);
      line([x + 18, y0 + 10, x + 30, y0 + 10], '#93dcea', 2);
      const lamp = 0.5 + 0.3 * sin(t * 3 + i * 2) + ctx.danger * 0.4 * (sin(t * 12) > 0 ? 1 : 0);
      puff(ctx.danger > 0.45 ? redArt() : fireArt(), x + 60, y0 + 5, 25, 0.28 * lamp);
      oval(x + 60, y0 + 3, 5, 4, ctx.danger > 0.45 ? '#ff7a70' : '#ffe9a6', ink, 1.6);
    }
    line([x0, y0 + 4, x0 + w, y0 + 4], '#b1783f', 4);
    line([x0, y0 + 11, x0 + w, y0 + 11], '#5d8a86', 2.6);
    if (big) {
      // Upper shelf with supplies and the reactor.
      const sy = y0 + 49;
      line([x0, sy, x0 + w, sy], ink, 7);
      line([x0, sy, x0 + w, sy], '#a9b2bd', 3);
      for (let i = 0; i < 9; i++) {
        const x = x0 + 24 + i * (w / 9);
        if (abs(x - 135) < 44) continue;
        if (i % 3 === 0) for (const d of [0, 15]) box(x + d, sy - 17, 13, 14, '#b4874c', 2, ink, 1.8);
        else if (i % 3 === 1) oval(x + 8, sy - 12, 9, 9, '#b3483e', ink, 2);
        else for (const d of [0, 8, 16]) box(x + d, sy - 20, 6, 17, '#d6ad4a', 3, ink, 1.6);
      }
      oval(135, -4, 30, 54, '#495169', ink, 4);
      puff(blueArt(), 135, -4, 66 + 6 * sin(t * 4), 0.6);
      oval(135, -4, 19, 41, '#57e4f7', ink, 3);
      for (let i = -1; i <= 1; i++) line([117, i * 22 - 4, 153, i * 22 - 4], '#e2b85c', 4);
    }
    if (!big && ctx.all.filter((m) => m.zone === 'cabin').length < 4) {
      const fx = half * 0.66,
        fy = h - 10;
      for (const [dx, dy, col] of [[0, 0, '#a77b48'], [-21, 0, '#8d6940'], [-10, -17, '#b98e5b']]) {
        box(fx + dx - 9, fy + dy - 17, 19, 16, col, 2, ink, 2);
        line([fx + dx - 7, fy + dy - 15, fx + dx + 8, fy + dy - 3], '#6a4b30', 2);
      }
    }
    c.fillStyle = '#34313f';
    c.fillRect(x0, h - 10, w, 6);
    for (let x = x0; x < x0 + w; x += 15) line([x, h - 9, x + 7, h - 9], '#8b8794', 2);
    c.restore();
    box(x0, y0, w, hh, null, 5, '#b4b7ba', 5);
    box(x0, y0, w, hh, null, 5, ink, 2);
  }

  // Everyone shares the orbital railgun: an uplink mast that charges before each strike.
  const extra = (level) => (level.number >= 14 && level.form === 'fortress' ? [{ x: 20, y: -hullHeight(level.form), zone: 'roof', id: 'railgun' }] : []);
  function railgun(s, t, charge, grow) {
    at(s.x, s.y, 0, grow || 0.01, grow || 0.01, () => {
      shape([-38, 0, -27, -62, -14, -62, -18, 0], '#d7b04b', ink, 3);
      shape([18, 0, 14, -62, 27, -62, 38, 0], '#d7b04b', ink, 3);
      box(-30, -78, 60, 20, '#465067', 4);
      const codes = [...flags.keys()];
      for (let i = 0; i < 4; i++) decal(codes[(i * 5 + floor(t * 1.2)) % codes.length], -27 + i * 14, -74, 12, 9);
      for (const x of [-17, 11]) box(x, -152, 7, 76, '#cfd6df', 2);
      for (let i = 0; i < 6; i++) {
        const lit = charge * 6 > i;
        box(-21, -88 - i * 11, 42, 5, lit ? '#5fe6ff' : '#5b6577', 2, ink, 1.8);
      }
      puff(blueArt(), 0, -154, 22 + 50 * charge, 0.35 + 0.65 * charge);
      oval(0, -154, 6 + 5 * charge, 6 + 5 * charge, '#f2ffff', '#39bdf2', 2.6);
      if (charge > 0.5) line([0, -154, 0, -154 - 560 * charge], '#8beaffaa', 3 + 5 * charge);
    });
  }

  // ---------- Assembly ----------
  const landAt = 3.15;
  function draw(level, t, { danger = 0, battle = true, won = false, lock = null, jolt = 0, charge = 0.25 } = {}) {
    const L = layout(level),
      ctx = { ...L, level, danger, won: won || !battle, lock, y0: -L.h + 9 };
    if (!L.crop) cabin(ctx, level, t);
    for (const s of extra(level)) if (t > landAt) railgun(s, t, charge, clamp((t - landAt) / 0.4));
    const order = ['cabin', 'belly', 'tail', 'nose', 'roof'];
    for (const zone of order)
      for (const s of L.all) {
        if (s.zone !== zone) continue;
        // New crew parachute in, then their module snaps together.
        if (s.fresh && t < landAt) {
          if (t < 1.4) continue;
          const u = clamp((t - 1.5) / (landAt - 1.5)),
            y = s.y - (1 - u) * 330;
          at(s.x, y - 44, 0.12 * sin(t * 4), 1, 1, () => {
            const o = 1 - ease((u - 0.82) / 0.18);
            shape([-30 * o, -12, -20 * o, -34, 0, -43, 20 * o, -34, 30 * o, -12, 0, -18], s.i % 2 ? '#e2ab45' : '#d5574b', ink, 2.4);
            for (const k of [-26, 0, 26]) line([k * o, -14, 0, 14], '#f6eedb', 1.5);
          });
          worker(s, s.x, y, L.size, t, { hands: [[s.x + 13, y - 50], [s.x - 13, y - 50]], alarm: 0.5, look: [0, 0.8] });
          continue;
        }
        const jump = jolt * 9 * abs(sin(t * 15 + s.i));
        c.save();
        c.translate(0, -jump * 0.5);
        if (s.fresh && t < landAt + 0.55) {
          const u = (t - landAt) / 0.55,
            pop = 1 + 0.35 * sin(PI * u) * (1 - u);
          c.translate(s.x, s.y);
          c.scale(ease(u * 2) * pop || 0.01, ease(u * 2) * pop || 0.01);
          c.translate(-s.x, -s.y);
        }
        const gunLike = ctx.won && s.zone === 'cabin' && s.id !== 'patch';
        if (gunLike) cheer(s, s.x, s.y, L.size, t);
        else stations[s.id](ctx, s, t);
        c.restore();
      }
    if (!L.crop && level.form !== 'fortress') {
      // Canopy glass goes over the nose gunner.
      const { half, h } = L;
      shape([half - 180, -h, half - 133, -h - 50, half - 86, -h - 50, half - 49, -h], '#9fe0ec33', ink, 4);
      line([half - 123, -h - 50, half - 110, -h], ink, 4);
      line([half - 150, -h - 10, half - 128, -h - 42], '#ffffffaa', 3);
    }
  }
  const fresh = (level) => layout(level).all.filter((s) => s.fresh);
  return { draw, layout, muzzle, setShots, fresh, extra, setCover: (f) => (covering = f), setTarget: (f) => (targetOf = f) };
}
