// Synthesised battle sounds. Waves are built once, then placed on the film timeline in stereo.
import { attackersOf, rushing, suppressing } from './plane-assault.js';
import { modules } from './plane-crew.js';
import { bossPlan } from './plane-bosses.js';
export const rate = 48000;
const { sin, exp, PI, max, min, floor } = Math;

export function battleWaves() {
  let seed = 7;
  const noise = () => ((seed = (seed * 16807) % 2147483647) / 1073741823) - 1;
  const build = (sec, fn) => Float32Array.from({ length: floor(sec * rate) }, (_, i) => fn(i / rate));
  // One-pole filters keep the noise from sounding like plain hiss.
  const low = (hz) => { let y = 0; const a = 1 - exp((-2 * PI * hz) / rate); return (x) => (y += a * (x - y)); };
  const high = (hz) => { const f = low(hz); return (x) => x - f(x); };
  const sweep = (from, to, k) => { let p = 0; return (t) => sin((p += (2 * PI * (to + (from - to) * exp(-k * t))) / rate)); };
  function add(out, wave, at, gain = 1) {
    const o = floor(at * rate);
    for (let i = 0; i < wave.length && o + i < out.length; i++) out[o + i] += wave[i] * gain;
    return out;
  }
  const round = (crack, body, hz) => {
    const h = high(900), k = low(5200), l = low(1700), d = high(220), p = sweep(hz * 3.4, hz * 1.5, 60);
    return build(0.16, (t) => { const n = noise(); return 1.5 * crack * k(h(n)) * exp(-105 * t) + body * (3 * d(l(n)) * exp(-52 * t) + 0.75 * p(t) * exp(-40 * t)); });
  };
  const rattle = (n, gap, crack, body, hz) => {
    const out = new Float32Array(floor((n * gap + 0.2) * rate));
    for (let k = 0; k < n; k++) add(out, round(crack * (0.85 + 0.15 * noise()), body, hz * (1 + 0.05 * noise())), k * gap, 0.86 + 0.14 * noise());
    return out;
  };
  const explosion = (sec, hz, dirt) => {
    const l = low(700), m = low(3200), p = sweep(hz * 3, hz, 11);
    return build(sec, (t) => { const n = noise(); return 1.6 * dirt * l(n) * exp((-5 * t) / sec) + 0.95 * dirt * m(n) * exp(-13 * t) + 0.5 * p(t) * exp((-6.5 * t) / sec); });
  };
  const growl = (hz) => {
    const l = low(780); let p = 0;
    return build(0.85, (t) => { p += (hz * (1 + 0.16 * sin(8 * t) + 0.05 * noise())) / rate; return l(2 * (p % 1) - 1) * (0.65 + 0.35 * sin(2 * PI * 23 * t)) * min(1, t * 14) * max(0, 1 - t / 0.85) ** 1.3; });
  };
  return {
    gun: rattle(5, 0.092, 0.75, 0.62, 92), vulcan: rattle(9, 0.05, 0.6, 0.5, 112), ciws: rattle(12, 0.036, 0.62, 0.36, 150),
    revolver: add(add(new Float32Array(floor(0.55 * rate)), round(1.1, 1, 74), 0), explosion(0.5, 60, 0.42), 0.004, 0.55),
    shell: explosion(0.75, 52, 0.75),
    rocket: (() => { const l = low(2100), h = high(260); return build(0.55, (t) => 1.5 * h(l(noise())) * min(1, t * 18) * exp(-4.2 * t)); })(),
    laser: (() => { const a = sweep(2300, 420, 11), b = sweep(2330, 460, 11); return build(0.32, (t) => 0.36 * (Math.sign(a(t)) * 0.4 + b(t)) * exp(-8 * t)); })(),
    emp: (() => { const h = high(900); let hold = 0; return build(0.4, (t) => { if (floor(t * rate) % 220 === 0) hold = noise() > 0.1 ? 1 : 0.15; return 0.62 * h(noise()) * hold * exp(-5 * t) + 0.2 * sin(2 * PI * 120 * t) * exp(-6 * t); }); })(),
    plasma: (() => { const a = sweep(760, 86, 10); return build(0.5, (t) => 0.62 * a(t) * (0.7 + 0.3 * sin(2 * PI * 38 * t)) * exp(-6 * t)); })(),
    flame: (() => { const l = low(820); return build(0.6, (t) => 1.7 * l(noise()) * min(1, t * 12) * exp(-3.6 * t)); })(),
    net: (() => { const l = low(3000); return build(0.2, (t) => 0.8 * l(noise()) * sin(PI * min(1, t / 0.2)) ** 2); })(),
    splat: (() => { const l = low(1150), p = sweep(260, 70, 26); return build(0.18, (t) => 1.1 * l(noise()) * exp(-30 * t) + 0.4 * p(t) * exp(-24 * t)); })(),
    bombs: [explosion(1, 44, 0.85), explosion(0.85, 52, 0.95), explosion(1.15, 38, 0.8)],
    huge: explosion(2.4, 31, 1.15),
    growls: [growl(78), growl(96), growl(64)],
    charge: (() => { let p = 0; return build(1.15, (t) => { p += (2 * PI * (120 + 900 * (t / 1.15) ** 3)) / rate; return 0.3 * sin(p) * (t / 1.15) ** 1.5; }); })(),
    beam: (() => { const l = low(1500); let p = 0; return build(1.3, (t) => { p += (2 * PI * 58) / rate; return (0.5 * Math.sign(sin(p)) * 0.5 + 0.9 * l(noise())) * exp(-3 * t); }); })(),
    kick: (() => { const p = sweep(190, 44, 30); return build(0.3, (t) => 0.95 * p(t) * exp(-11 * t)); })(),
    snare: (() => { const h = high(900); return build(0.2, (t) => 0.5 * h(noise()) * exp(-22 * t) + 0.25 * sin(2 * PI * 190 * t) * exp(-26 * t)); })(),
  };
}
const guns = { gun: 'gun', vulcan: 'vulcan', ciws: 'ciws', rocket: 'rocket', swarm: 'rocket', shell: 'shell', laser: 'laser', emp: 'emp', plasma: 'plasma', flame: 'flame', flare: 'flame', net: 'net', sweep: 'net', drone: 'laser', escort: 'vulcan' };

// Calls put(seconds, wave, gain, pan) for one level; from/to crop it, shift moves it on the film timeline.
export function battleSounds(level, waves, put, { from = 0, to = level.sec, shift = level.at } = {}) {
  const place = (t, wave, gain, pan = 0) => { if (t >= from && t < to) put(t + shift, wave, gain, pan); };
  const busy = min(1, (9 * level.sec) / max(1, level.hits.length * 3)); // Crowded levels keep some headroom.
  attackersOf(level).forEach((f, i) => {
    const pan = max(-0.8, min(0.8, f.ground ? (f.x - 640) / 640 : f.clings ? f.lx / 520 : f.side * 0.6)),
      g = f.rush ? 1 : 0.62 + 0.38 * busy;
    const id = modules[f.module % modules.length].id;
    if (f.ground) {
      if (id === 'revolver') place(f.hit - 0.24, waves.revolver, 0.62, pan);
      else place(f.hit, waves.bombs[i % 3], (f.rush ? 0.24 : 0.46) * g, pan);
    } else {
      // In an all-out attack a few clear shots read better than a wall of noise.
      if (!f.rush || i % 4 === 0 || !['gun', 'vulcan', 'ciws'].includes(f.weapon)) place(f.hit - 0.3, id === 'revolver' ? waves.revolver : waves[guns[f.weapon]] ?? waves.gun, (id === 'revolver' ? 0.5 : f.rush ? 0.5 : 0.6) * g, pan);
      if (!f.rush || i % 3 === 0) place(f.hit, waves.splat, 0.4 * g, pan);
    }
    if (i % 5 === 2) place(f.hit - 1.4, waves.growls[i % 3], 0.2, pan);
  });
  // Covering fire between kills, matched to the muzzle flashes.
  level.crew.forEach((_, i) => {
    const m = modules[i % modules.length],
      wave = { nose: 'gun', tail: 'gun', vulcan: 'vulcan', ciws: 'ciws' }[m.id];
    if (!wave) return;
    const step = 0.5,
      turn = ['nose', 'tail', 'vulcan', 'ciws'].indexOf(m.id);
    for (let n = 0, t = 0; t < level.sec; n++, t = n * step) if (suppressing(level, i, t) && (!rushing(level, t) || n % 4 === turn || (turn === 0 && n % 4 === 2))) place(t, waves[wave], rushing(level, t) ? 1.05 : 0.34, m.side ? m.side * 0.5 : 0.1);
  });
  if (level.rush) {
    place(level.rush.at, waves.huge, 0.5);
    place(level.rush.at - 0.2, waves.growls[2], 0.7);
    for (let b = 0; b < level.rush.sec * 4; b++) place(level.rush.at + b / 4, b % 4 === 2 ? waves.snare : waves.kick, b % 2 ? 0.16 : 0.3);
  }
  const plan = bossPlan(level);
  if (plan) {
    for (const b of plan.bites) { place(level.bossAt + b, waves.bombs[2], 0.6); place(level.bossAt + b - 0.7, waves.growls[2], 0.6); }
    for (const b of plan.blows) {
      place(level.bossAt + b, waves.huge, plan.rail ? 0.85 : 0.62);
      if (plan.rail) { place(level.bossAt + b - 1.15, waves.charge, 0.8); place(level.bossAt + b, waves.beam, 0.6); }
      else if (level.boss === 'twister') place(level.bossAt + b, waves.emp, 0.9);
      else if (level.boss === 'zeppelin') place(level.bossAt + b - 0.7, waves.rocket, 0.7);
      else place(level.bossAt + b - 0.35, waves.shell, 0.6);
    }
    if (plan.rail) place(level.bossAt + plan.fall, waves.huge, 0.8);
  }
}
