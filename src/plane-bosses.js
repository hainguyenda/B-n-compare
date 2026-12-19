// Boss stories for the close-quarters battle. Each state is a pure function of seconds after bossAt.
const { sin, cos, PI, max, min, floor, abs } = Math;
const ink = '#1d1b2d';
const clamp = (n) => min(1, max(0, n));
const ease = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n));
const lerp = (a, b, k) => a + (b - a) * k;
const rnd = (n) => (((sin(n * 12.9898 + 4.137) * 43758.5453) % 1) + 1) % 1;

// blows: the crew hits the boss. bites: the boss hits the aircraft.
const plans = {
  shark: { name: 'SCRAPYARD SKY SHARK', blows: [7, 17, 18.1, 19.2], bites: [3.1, 13.2], strain: [[3, 7], [13.1, 17]], fall: 4.1 },
  zeppelin: { name: 'GHOST GALLEON ZEPPELIN', blows: [7, 11.5, 16, 20.5], bites: [5, 9.4, 14, 18.4], strain: [[5, 6.4], [9.4, 10.8], [14, 15.6], [18.4, 19.8]], fall: 5 },
  twister: { name: 'THE HUNGRY TWISTER', blows: [9, 17, 24, 29.5], bites: [6.5, 14, 21.5], strain: [[6.5, 9], [14, 17], [21.5, 24]], fall: 5.5 },
  ptero: { name: 'THE PTERO KING', blows: [8, 17, 19.5], bites: [4, 13], strain: [[4, 8], [13, 17]] },
  finale: { name: 'THE PTERO KING', blows: [8, 22, 34, 42.5], bites: [4.5, 18, 31], strain: [[4.5, 8], [18, 22], [31, 34]], rail: true, fall: 46 },
};
export const bossPlan = (level) => plans[level.boss === 'ptero' && level.victory > 0 ? 'finale' : level.boss] ?? null;

// How the boss moves the aircraft: [dx, dy, tilt].
export function bossDrag(level, t) {
  const plan = bossPlan(level);
  if (!plan) return [0, 0, 0];
  const b = t - level.bossAt;
  if (b < 0) return [0, 0, 0];
  let shake = 0;
  for (const s of [...plan.bites, ...plan.blows]) if (b > s && b < s + 0.9) shake += Math.exp(-(b - s) * 5) * sin((b - s) * 42);
  const hold = (from, to) => ease((b - from + 0.4) / 0.5) * (1 - ease((b - to) / 0.35));
  const tug = sin(t * 9) * 0.028;
  if (level.boss === 'shark') {
    const nose = hold(3.1, 7),
      tail = hold(13.2, 17);
    return [nose * -26 + tail * 34 + shake * 9, nose * 34 + tail * 22 + shake * 7, nose * (0.17 + tug) - tail * (0.19 + tug) + shake * 0.035];
  }
  if (level.boss === 'zeppelin') {
    const room = ease(b / 2.4);
    return [-70 * room + shake * 8, 48 * room + shake * 8, shake * 0.04];
  }
  if (level.boss === 'twister') {
    const pull = ease(b / 4) * (0.45 + 0.55 * max(hold(6.5, 9), hold(14, 17), hold(21.5, 24)));
    return [lerp(0, 46, ease(b / 4)) - pull * 58 + shake * 7, 16 * pull + shake * 6, -0.15 * pull + pull * 0.03 * sin(t * 7) + shake * 0.03];
  }
  const grips = plan.rail ? [hold(4.5, 8), hold(18, 22), hold(31, 34)] : [hold(4, 8), hold(13, 17)];
  const [a, z, m = 0] = grips;
  const over = plan.rail ? 1 - ease((b - 44) / 2) : 1;
  return [(z * 12 - a * 8) + shake * 7, 44 * ease(b / 3) * over + (a + z + m) * 18 + shake * 8, a * (0.05 + tug * 0.5) - z * (0.06 + tug * 0.5) + shake * 0.022];
}

export function planeBosses(T, art) {
  const { c, shape, line, oval, at, puff, blast, trail, smokeArt, fireArt, dustArt, softArt, graphic, GROUND, SCROLL, stationAt } = T;

  // ---------- Galleon zeppelin ----------
  const zeppelinArt = art.zeppelin;
  const zepAt = (b) => [lerp(1640, 1000, ease(b / 3.4)) + 26 * sin(b * 0.7), 168 + 14 * sin(b * 1.1) + 10 * ease((b - 18) / 4), 0.03 * sin(b * 0.9)];
  function zeppelin(level, t, P) {
    const b = t - level.bossAt,
      plan = plans.zeppelin;
    if (b < 0) return;
    const [x, y, a] = zepAt(b),
      hurt = plan.blows.filter((s) => b >= s).length / 4;
    trail(t, (e) => { const [u, v] = zepAt(e - level.bossAt); return [u + 70, v - 50]; }, (e) => plan.blows.filter((s) => e - level.bossAt >= s).length * 0.27, 12, 2, 34);
    at(x, y, a, 1, 1, () => zeppelinArt(t, hurt));
    // Paratroopers step off the deck between volleys.
    for (let i = 0; i < 9; i++) {
      const from = 3.6 + i * 2.2,
        age = b - from;
      if (age < 0 || age > 5.2) continue;
      const [u, v] = zepAt(from),
        px = u - 40 + i * 12 - age * 46,
        py = v + 150 + age * 66;
      const open = ease(age / 0.6);
      at(px, py, 0.12 * sin(age * 3 + i), 1, 1, () => {
        shape([-34 * open, -48, -25 * open, -66, 0, -75, 25 * open, -66, 34 * open, -48, 17 * open, -53, 0, -49, -17 * open, -53], i % 2 ? '#a94c46' : '#c9b27c', ink, 2.5);
        for (const s of [-30, 0, 30]) line([s * open, -50, 0, -12], '#e8dfc6', 1.4);
        graphic.figure(0, 0, 'ground-air', t * 0.6 + i, -1, 0.9, i);
      });
    }
    // Cannon volleys on the aircraft.
    plan.bites.forEach((hit, n) => {
      for (let j = 0; j < 3; j++) {
        const land = hit + j * 0.16,
          q = 1 + (b - land) / 0.8;
        const w = P(level.bossAt + land),
          gx = w.x + [70, -40, 130][j],
          gy = w.y - 26 + j * 14;
        const [u, v] = zepAt(land - 0.8),
          sx = u - 116 + j * 96,
          sy = v + 160;
        if (q > 0 && q < 1) {
          const px = lerp(sx, gx, q),
            py = lerp(sy, gy, q) - 50 * sin(PI * q);
          if (q < 0.3) puff(fireArt(), sx - 10, sy + 12, 34 * (1 - q), 1);
          for (let i = 1; i < 6; i++) puff(smokeArt(), lerp(sx, gx, max(0, q - i * 0.05)), lerp(sy, gy, max(0, q - i * 0.05)) - 50 * sin(PI * max(0, q - i * 0.05)), 9, 0.5 - i * 0.08);
          oval(px, py, 9, 9, '#2c2a35', '#8d8796', 2.5);
        }
        blast(gx - max(0, b - land) * 40, gy, b - land, 48, n * 4 + j);
      }
    });
    rockets(level, t, P, plan, (e) => { const [u, v] = zepAt(e); return [u + [70, -60, 150, 20][plan.blows.indexOf(e)], v - 12]; }, 112);
  }
  function zeppelinFalls(t) {
    if (t < 1.5 || t > 10) return;
    const end = plans.zeppelin.fall,
      spot = (e) => { const u = clamp((e - 1.5) / (end - 1.5)); return [1030 - 60 * u, 200 + 340 * u * u, 0.05 + 0.2 * u]; };
    const late = max(0, t - end),
      [x, y, a] = spot(min(t, end)),
      gx = x - late * SCROLL;
    for (const dx of [-120, 30, 150]) trail(t, (e) => { const [u, v] = spot(min(e, end)); return [u + dx - max(0, e - end) * SCROLL, v - 40]; }, () => 1, 11, 1.7, 46);
    at(gx, y, a, 1, 1 - 0.16 * ease(late / 1.2), () => zeppelinArt(late ? 0 : t, 1, true));
    for (const [dx, d] of [[-170, 0], [40, 0.18], [190, 0.36]]) blast(gx + dx, GROUND - 46, t - end - d, 150, 7 + dx);
  }

  // Guided rockets used for the big hits on slow bosses.
  function rockets(level, t, P, plan, goal, r) {
    const b = t - level.bossAt;
    plan.blows.forEach((blow, n) => {
      const age = b - blow,
        [gx, gy] = goal(blow);
      if (age > -0.8 && age < 0) {
        const q = 1 + age / 0.8,
          w = P(t);
        for (let j = 0; j < 3; j++) {
          const [sx, sy] = stationAt(level, 'rockets', w, t);
          const pos = (k) => [lerp(sx, gx + (j - 1) * 28, ease(k)), lerp(sy, gy, k) + 70 * sin(PI * k) * (1 - j * 0.5)];
          for (let i = 1; i < 9; i++) puff(dustArt(), ...pos(max(0, q - i * 0.05)), 7 + i, 0.6 * (1 - i / 9));
          const [x, y] = pos(q),
            [ox, oy] = pos(max(0, q - 0.03));
          at(x, y, Math.atan2(y - oy, x - ox), 1, 1, () => {
            puff(fireArt(), -16, 0, 15, 1);
            shape([-12, -4.5, 10, -4.5, 19, 0, 10, 4.5, -12, 4.5], '#d8d3c0', ink, 2);
          });
        }
      }
      blast(gx - max(0, age) * 30, gy, age, r, 3 + n * 7);
    });
  }

  // ---------- Twister ----------
  const funnel = art.twister;
  function debris(kind, t) {
    if (kind === 0) graphic.figure(0, 0, 'ground-air', t, 1, 0.95, 4);
    else if (kind === 1) {
      shape([-26, -5, 25, -8, 27, 2, -24, 6], '#9a6c43', ink, 2.4);
      line([-18, -1, 18, -3], '#c79b63', 1.6);
    } else if (kind === 2) {
      oval(0, 0, 15, 18, '#a94c3c', ink, 3);
      line([-14, -5, 14, -5], '#e0a36a', 3);
      line([-14, 6, 14, 6], '#e0a36a', 3);
    } else if (kind === 3) {
      shape([-34, 8, 0, -22, 34, 8], '#943e32', ink, 3);
      shape([-24, 8, 24, 8, 20, 26, -20, 24], '#efce98', ink, 3);
    } else {
      shape([-4, 26, -5, 0, 5, 0, 5, 26], '#7c5236', ink, 2);
      oval(0, -12, 20, 19, '#4d7a3c', ink, 2.6);
    }
  }
  function swirl(t, x, power, front, loose = 0) {
    for (let i = 0; i < 17; i++) {
      const speed = 2.3 + 1.2 * rnd(i),
        a = t * speed + i * 2.4,
        near = sin(a) > 0;
      if (near !== front) continue;
      const u = 0.08 + 0.84 * rnd(i + 30),
        w = (66 + 190 * u) * power;
      const y = GROUND - 30 - 560 * u + 420 * loose * loose;
      if (y > GROUND) continue;
      at(x + cos(a) * w + loose * 120 * (rnd(i) - 0.5), y + sin(a) * 24, a * 1.3, 0.75 + 0.3 * sin(a), 0.75 + 0.3 * sin(a), () => debris(i % 5, t + i));
    }
  }
  const twistX = (b) => lerp(-330, 118, ease(b / 4)) + 14 * sin(b * 1.3);
  const twistPower = (b) => 1 - 0.13 * plans.twister.blows.reduce((n, s) => n + ease((b - s) / 0.5), 0) + plans.twister.blows.reduce((n, s) => n - 0.16 * (b > s && b < s + 1 ? sin(PI * (b - s)) : 0), 0);
  function twisterBack(level, t) {
    const b = t - level.bossAt;
    if (b < 0) return;
    funnel(t, twistX(b), twistPower(b), 0, false);
    swirl(t, twistX(b), twistPower(b), false);
    const anger = max(...plans.twister.strain.map(([a, z]) => ease((b - a + 0.5) / 0.5) * (1 - ease((b - z) / 0.5))));
    funnel(t, twistX(b), twistPower(b), anger, true);
  }
  function twister(level, t, P) {
    const b = t - level.bossAt,
      plan = plans.twister;
    if (b < 0) return;
    const x = twistX(b),
      w = P(t);
    swirl(t, x, twistPower(b), true);
    // Wind lines drag loose pieces from the aircraft into the mouth.
    for (let i = 0; i < 16; i++) {
      const u = (t * 1.1 + i / 16) % 1,
        sx = w.x + 420 - i * 34,
        sy = w.y + (rnd(i) - 0.5) * 330;
      const px = lerp(sx, x + 60, u),
        py = lerp(sy, 330, u * u);
      line([px, py, px + 44 * (1 - u), py + (sy - 330) * 0.09], '#e4e9f266', 2);
    }
    plan.bites.forEach((hit, n) => {
      const q = 1 + (b - hit) / 0.9,
        g = P(level.bossAt + hit),
        gx = g.x - 210,
        gy = g.y - 10;
      if (q > 0 && q < 1) at(lerp(x + 90, gx, q), lerp(250, gy, q) - 80 * sin(PI * q), q * 9, 1.5, 1.5, () => debris([3, 2, 4][n], t));
      blast(gx - max(0, b - hit) * 50, gy, b - hit, 74, n * 9);
    });
    // EMP strikes.
    plan.blows.forEach((blow, n) => {
      const age = b - blow;
      if (age > -0.7 && age < 0) puff(T.blueArt(), ...stationAt(level, 'emp', w, t), 70 * (1 + age / 0.7), 0.95);
      if (age < 0 || age > 1.1) return;
      const r = 900 * ease(age / 1.1);
      c.globalAlpha = 1 - age / 1.1;
      oval(...stationAt(level, 'emp', w, t), r, r, null, '#8ff3ff', 12);
      oval(...stationAt(level, 'emp', w, t), r * 0.82, r * 0.82, null, '#4cc4ff', 5);
      c.globalAlpha = 1;
      if (age < 0.75)
        for (let k = 0; k < 4; k++) {
          const p = stationAt(level, 'emp', w, t);
          for (let i = 1; i <= 8; i++) p.push(lerp(p[0], x, i / 8), lerp(p[1], 170 + k * 110, i / 8) + (rnd(floor(t * 18) + i * 3 + k * 17 + n) - 0.5) * 58);
          line(p, '#4cb8ff', 8);
          line(p, '#efffff', 3);
        }
    });
  }
  function twisterFades(t) {
    if (t < 1.5 || t > 8) return;
    const k = clamp((t - 1.5) / 4);
    const x = 118 - 30 * k;
    funnel(t, x, 0.5 * (1 - ease(k)) + 0.001, 0, false);
    funnel(t, x, 0.5 * (1 - ease(k)) + 0.001, 0, true, true);
    swirl(1.5 + (t - 1.5) * (1 - 0.6 * k), x, 0.55, true, k * 1.5);
    swirl(1.5 + (t - 1.5) * (1 - 0.6 * k), x, 0.55, false, k * 1.5);
  }

  // ---------- Ptero King ----------
  const pteroArt = art.ptero;
  function pteroState(level, b, t, P) {
    const plan = bossPlan(level),
      w = P(t);
    const perch = (lx) => [w.x + lx * cos(w.a) + 108 * sin(w.a), w.y + lx * sin(w.a) - 108 - 62 * cos(w.a) + 14];
    const one = perch(-70),
      two = perch(-300),
      three = perch(90);
    // [time, x, y, angle, facing, jaw]
    let keys = [
      [0, 1640, 60, 0.1, 1, 0.4], [2, 1180, 70, -0.15, 1, 1], [3.6, one[0] + 40, one[1] - 46, -0.2, 1, 1],
      [4, ...one, 0, 1, 0.4], [8, ...one, 0, 1, 0.4], [9, 420, 60, 0.35, 1, 1], [10.4, -320, 40, 0, 1, 0.4],
      [10.45, -320, 70, 0, -1, 0.4], [12.5, two[0] - 60, two[1] - 60, -0.1, -1, 1], [13, ...two, 0, -1, 0.4], [17, ...two, 0, -1, 0.4],
      [18, 200, 90, -0.4, -1, 1], [19.5, 330, 120, 0.15, -1, 0.8], [21, 520, 74, 0, -1, 0.6], [26, 760, 60, 0, -1, 0.5],
    ];
    if (plan.rail)
      keys = [
        [0, -340, 70, 0, -1, 0.4], [2.4, 80, 80, 0.1, -1, 1], [4.1, two[0] - 30, two[1] - 50, 0, -1, 1], [4.5, ...two, 0, -1, 0.4], [8, ...two, 0, -1, 0.4],
        [9.2, 560, 40, -0.3, -1, 1], [12, 1600, 30, 0, -1, 0.4], [12.05, 1600, 60, 0, 1, 0.4], [15.5, 1120, 84, 0, 1, 0.9], [17.6, three[0] + 40, three[1] - 50, -0.15, 1, 1],
        [18, ...three, 0, 1, 0.4], [22, ...three, 0, 1, 0.4], [23.2, 900, 50, 0.4, 1, 1], [26, 1080, 110, 0, 1, 0.5], [28, 1130, 100, 0, 1, 1],
        [30.6, one[0] + 40, one[1] - 46, -0.2, 1, 1], [31, ...one, 0, 1, 0.4], [34, ...one, 0, 1, 0.4], [35.2, 1010, 60, 0.35, 1, 1],
        [38, 1090, 130, 0, 1, 0.6], [42.5, 1010, 150, 0, 1, 1], [60, 1010, 150, 0, 1, 1],
      ];
    let i = 0;
    while (i < keys.length - 2 && b >= keys[i + 1][0]) i++;
    const a = keys[i],
      z = keys[i + 1],
      k = ease((b - a[0]) / (z[0] - a[0])),
      v = a.map((n, j) => lerp(n, z[j], k));
    const held = plan.strain.some(([s, e]) => b > s && b < e);
    return { x: v[1], y: v[2] + (held ? 0 : 10 * sin(b * 4.4)), a: v[3] + (held ? 0.02 * sin(b * 9) : 0), face: v[4], jaw: held ? 0.3 + 0.5 * abs(sin(b * 5)) : v[5], held, hurt: plan.blows.filter((s) => b >= s).length / plan.blows.length };
  }
  function ptero(level, t, P) {
    const b = t - level.bossAt,
      plan = bossPlan(level);
    if (b < 0) return;
    const state = (e) => pteroState(level, e - level.bossAt, e, P),
      last = plan.blows.at(-1);
    const fallen = plan.rail && b > last + 0.15;
    if (!fallen) {
      const s = state(t);
      trail(t, (e) => { const q = state(e); return [q.x + 20, q.y - 16]; }, (e) => (e < level.bossAt + plan.blows[0] ? 0 : state(e).hurt * 0.8), 10, 1.6, 28);
      at(s.x, s.y, s.a, s.face || 0.02, 1, () => pteroArt(t, t * (s.held ? 8 : 5.5), s.jaw, s.hurt));
      if (s.held)
        for (let i = 0; i < 8; i++) {
          const age = (t * 2.4 + i / 8) % 1,
            q = i * 0.8 + 3.4;
          line([s.x + cos(q) * 70 * age, s.y + 92 - sin(q) * 10 - 44 * age + 70 * age * age, s.x + cos(q) * 82 * age, s.y + 92 - sin(q) * 10 - 50 * age + 80 * age * age], '#ffe08a', 2.8 * (1 - age));
        }
    } else {
      const s = state(level.bossAt + last),
        age = b - last - 0.15,
        hit = plan.fall - last - 0.15,
        u = clamp(age / hit),
        late = max(0, age - hit);
      const spot = (q) => [s.x + 70 * q, s.y + (GROUND - 40 - s.y) * q * q, 0.9 * q];
      const [x, y, a] = spot(u);
      if (late < 14) {
        trail(t, (e) => { const q = e - level.bossAt - last - 0.15, [m, n] = spot(clamp(q / hit)); return [m - max(0, q - hit) * SCROLL, n - 14]; }, (e) => (e - level.bossAt - last > 0.15 ? (b - last > hit ? 0.6 * (1 - ease((late - 3) / 3)) : 1) : 0), 14, 1.6, 38);
        at(x - late * SCROLL, y, late ? 0.5 : a, 1, late ? 0.82 : 1, () => pteroArt(late ? 0 : t, t * 13, 0.9, 1, late > 0, true));
      }
      blast(x - late * SCROLL, GROUND - 34, age - hit, 170, 8);
    }
    if (!plan.rail) {
      shells(level, t, P, plan, state);
      return;
    }
    // Orbital railgun: target lock, then a strike from above the clouds.
    plan.blows.forEach((blow, n) => {
      const age = b - blow,
        big = n === plan.blows.length - 1;
      const goal = state(level.bossAt + min(b, blow)),
        x = goal.x + 10,
        y = goal.y;
      if (age > -1.3 && age < 0) {
        const q = 1 + age / 1.3;
        line([x, 0, x, y], '#7be8ff88', 2 + 2 * q);
        at(x, y, t * 2, 1, 1, () => {
          const r = 120 - 62 * ease(q);
          oval(0, 0, r, r, null, '#9ff4ff', 3.5);
          for (let i = 0; i < 4; i++) line([cos(i * PI / 2) * (r - 14), sin(i * PI / 2) * (r - 14), cos(i * PI / 2) * (r + 16), sin(i * PI / 2) * (r + 16)], '#eaffff', 4);
        });
      }
      const long = big ? 1.5 : 0.8;
      if (age >= 0 && age < long) {
        const fade = 1 - ease(age / long),
          w = (big ? 120 : 66) * fade * (1 + 0.08 * sin(t * 60));
        const g = c.createLinearGradient(x - w, 0, x + w, 0);
        for (const [s, col] of [[0, '#36b9ff00'], [0.3, '#47cbffcc'], [0.5, '#ffffffff'], [0.7, '#47cbffcc'], [1, '#36b9ff00']]) g.addColorStop(s, col);
        c.fillStyle = g;
        c.fillRect(x - w, 0, 2 * w, GROUND);
        puff(T.blueArt(), x, GROUND - 6, 190 * fade, 0.9);
        c.globalAlpha = 0.3 * fade;
        c.fillStyle = '#d9fbff';
        c.fillRect(0, 0, 1280, 720);
        c.globalAlpha = 1;
      }
      if (age >= 0 && age < 1.2)
        for (const k of [1, 0.7]) {
          c.globalAlpha = 1 - age / 1.2;
          oval(x, y, 620 * ease(age / 1.2) * k, 520 * ease(age / 1.2) * k, null, '#8beaff', 8 * k);
          c.globalAlpha = 1;
        }
      blast(x - max(0, age) * 30, y, age, big ? 170 : 104, 5 + n * 6);
      blast(x - max(0, age) * SCROLL, GROUND - 20, age - 0.06, 90, 15 + n * 6);
    });
  }
  function shells(level, t, P, plan, state) {
    const b = t - level.bossAt;
    plan.blows.forEach((blow, n) => {
      const age = b - blow,
        g = state(level.bossAt + blow),
        w = P(t),
        [sx, sy] = stationAt(level, 'laser', w, t);
      if (age > -0.3 && age < 0.22) {
        const s = state(min(t, level.bossAt + blow));
        line([sx, sy, s.x, s.y], '#ff335c', 15);
        line([sx, sy, s.x, s.y], '#ffe3ea', 5);
      }
      blast(g.x - max(0, age) * 30, g.y - 6, age, 100, 4 + n * 5);
    });
  }

  return {
    back(level, previous, t) {
      if (level.boss === 'twister') twisterBack(level, t);
      if (previous?.assault && previous.boss === 'zeppelin') zeppelinFalls(t);
      if (previous?.assault && previous.boss === 'twister') twisterFades(t);
    },
    front(level, t, P) {
      ({ zeppelin, twister, ptero })[level.boss]?.(level, t, P);
    },
  };
}
