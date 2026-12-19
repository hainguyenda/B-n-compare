import { planeCinematic } from './plane-cinematic.js';
import { planeAssault } from './plane-assault.js';
import { modules, roleColors } from './plane-crew.js';
import { bossPlan } from './plane-bosses.js';
// Each frame is a function of episode time, including particles and hit timing.
const palettes = {
  sunset: ['#393060', '#f38b86', '#ffd17b', '#ae696e', '#e7b442', '#946026'],
  meadow: ['#2371d4', '#69caff', '#f8ffe0', '#77b985', '#85d637', '#268126'],
  coast: ['#316eaf', '#b7d4de', '#fff2be', '#709675', '#ffe4a0', '#9e8957'],
  desert: ['#48143e', '#f95734', '#ffc657', '#b75535', '#e59e48', '#ac5c33'],
  night: ['#11132d', '#2e3862', '#778aba', '#586989', '#65866d', '#253648'],
  savanna: ['#3384d4', '#c4d9d3', '#ffdf84', '#ab9160', '#ddbf56', '#a16529'],
  fog: ['#9ba6b0', '#b9c7ce', '#edf3ef', '#a8b4b4', '#94b47f', '#577054'],
  city: ['#0c102a', '#28275e', '#9973aa', '#434164', '#838499', '#353440'],
  mesa: ['#1355ba', '#88c4fa', '#ffd4af', '#ca7850', '#df895b', '#933b23'],
  snow: ['#3b5681', '#a2b6d0', '#eef4ff', '#a9bcd4', '#f3ffff', '#b8d0e0'],
  storm: ['#0d1021', '#333a4a', '#818396', '#505863', '#729452', '#2a442e'],
  rainbow: ['#2053a3', '#72b7fd', '#ecfcff', '#91b680', '#a0eb62', '#3e9532'],
  crimson: ['#31042d', '#e42d42', '#ff8a33', '#9e3443', '#ce6642', '#773633'],
  aurora: ['#061228', '#14424d', '#41747b', '#20404a', '#dbf4ff', '#698695'],
};
const forms = {
  crop: 'Crop duster',
  fighter: 'WWII fighter',
  jet: 'Jet fighter',
  stealth: 'Stealth bomber',
  fortress: 'Sky fortress',
};
const flagCodes = 'US VN BR PH ID MX AR JP KR TW TH TR UZ PE EC MY PK DZ CA AU IN VE GB DE ES IT PL CO NG EG BD MA FR ZA'.split(' ');
const names = new Intl.DisplayNames(['en'], { type: 'region' });
const country = (code) =>
  (({ US: 'USA', KR: 'South Korea', TR: 'Turkey' })[code] || names.of(code)).toUpperCase();
const ink = '#1b192e',
  cream = '#fffdf3',
  gold = '#ffd736';
const { sin, cos, PI, min } = Math;
const random = (n) => (((sin(n * 21.73 + 3.15) * 42817.21) % 1) + 1) % 1;
const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n));
const lerpTo = (a, b, k) => a + (b - a) * k;

const roleNames=['PILOT','LOOKOUT','ENGINEER','MEDIC','RADIO'];
const storyKinds=['crew','cue','rescue','repair'];
function readPlaneStory(raw,crew,seconds) {
  if (raw == null) return null;
  const roles=raw.roles??{};
  if (typeof roles!=='object'||Array.isArray(roles)||
    Object.entries(roles).some(([code,role])=>!crew.includes(code)||!roleNames.includes(role)))
    throw Error('Kiểm tra vai trò và mã quốc gia trong story.roles.');
  if (!Array.isArray(raw.beats)||raw.beats.length>20) throw Error('story.beats cần 0–20 hoạt cảnh.');
  const point=p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isFinite(n)&&Math.abs(n)<=180);
  let end=0;
  const beats=raw.beats.map(b=>{
    if (!b||!storyKinds.includes(b.kind)||!Number.isFinite(b.at)||!Number.isFinite(b.until)||
      b.at<end||b.until-b.at<.6||b.until>seconds|| (b.label!=null&&(typeof b.label!=='string'||b.label.length>42)))
      throw Error('Hoạt cảnh story.beats phải theo thứ tự, không chồng nhau và dài ít nhất 0,6 giây.');
    if (b.kind==='rescue'&&(!crew.includes(b.lead)||!crew.includes(b.guest)||b.lead===b.guest||!point(b.rail)||!point(b.drop)))
      throw Error('Cảnh giải cứu cần hai quốc gia khác nhau và tọa độ rail/drop.');
    if (b.kind==='repair'&&(!crew.includes(b.lead)||!point(b.panel)))
      throw Error('Cảnh sửa chữa cần mã quốc gia và tọa độ panel.');
    end=b.until;
    return b;
  });
  return {roles,beats};
}

export function prepare(script) {
  const valid = (n, min, max) => Number.isFinite(n) && n >= min && n <= max;
  if (
    script?.world !== 'plane' ||
    ![1, 2].includes(script.version) ||
    !Array.isArray(script.levels) ||
    !valid(script.levels.length, 1, 30) ||
    !valid(script.intro, 0, 15) ||
    !valid(script.outro, 0, 90)
  ) {
    throw Error('Cần JSON Máy bay v1 hoặc v2 với 1–30 cấp, intro 0–15 và outro 0–90 giây.');
  }
  const cinematic = script.version === 2 && script.graphics?.quality === 'cinematic';
  if (script.version === 2 && script.graphics?.quality != null &&
      !['cinematic', 'classic'].includes(script.graphics.quality))
    throw Error('Chất lượng hình cần là cinematic hoặc classic.');
  const crew = [];
  let at = script.intro,
    kills = 0;
  const levels = script.levels.map((row, i) => {
    const fail = (msg) => {
      throw Error('Cấp ' + (i + 1) + ' · ' + msg);
    };
    if (!row || !valid(row.sec, 5, 120) || !Number.isInteger(row.count) || !valid(row.count, 0, 300))
      fail('Chọn 5–120 giây và 0–300 zombie.');
    if (
      !Array.isArray(row.add) ||
      row.add.some((code) => typeof code !== 'string' || !/^[A-Z]{2}$/.test(code))
    )
      fail('add cần chứa mã quốc gia gồm hai chữ in hoa.');
    crew.push(...row.add);
    if (!crew.length || crew.length > 25 || new Set(crew).size !== crew.length)
      fail('Đội cần 1–25 nước, mỗi nước chỉ tham gia một lần.');
    if (
      !Object.hasOwn(forms, row.form) ||
      !Object.hasOwn(palettes, row.sky) ||
      !['ground', 'birds', 'flak', 'bats', 'swarm'].includes(row.wave)
    )
      fail('Kiểm tra form, sky và wave theo mẫu.');
    if (
      row.boss &&
      (!['shark', 'zeppelin', 'twister', 'ptero'].includes(row.boss) || !valid(row.bossAt, 0, row.sec))
    )
      fail('Kiểm tra boss và thời điểm bossAt.');
    if (row.roll != null && !valid(row.roll, 0, row.sec)) fail('roll phải nằm trong thời lượng cấp.');
    if (row.rush != null && !(valid(row.rush?.at, 6, row.sec - 3) && valid(row.rush.sec, 3, 25) && row.rush.at + row.rush.sec < row.sec - (row.victory ?? 0) && Number.isInteger(row.rush.count) && valid(row.rush.count, 1, 350)))
      fail('rush cần at từ giây 6, sec 3–25, count 1–350 và kết thúc trước khi hết trận.');
    if (row.victory != null && !valid(row.victory, 0, row.sec - 5)) fail('victory cần từ 0 đến ít hơn thời lượng cấp 5 giây.');
    if (row.assault != null && typeof row.assault !== 'boolean') fail('assault cần là true hoặc false.');
    if ([row.upgrade, row.warning].some((s) => typeof s !== 'string' || s.length > 75))
      fail('upgrade và warning cần là chuỗi tối đa 75 ký tự.');
    const rush = cinematic && row.assault === true && row.rush ? row.rush : null;
    const level = {
      ...row,
      rush,
      number: i + 1,
      crew: crew.slice(),
      at,
      kills,
      changed: i > 0 && row.form !== script.levels[i - 1].form,
      assault: cinematic && row.assault === true,
      victory: cinematic && row.assault === true ? row.victory ?? 0 : 0,
      storyboard: cinematic ? readPlaneStory(row.story,crew,row.sec) : null,
    };
    level.hits = Array.from({ length: row.count }, (_, j) => {
      const fraction = (j + 0.3 + 0.6 * random(j)) / (row.count + 0.5);
      const active = row.sec - level.victory; // Quiet seconds at the end are for celebrating.
      return Math.min(active * 0.42, 6) + (active - Math.min(active * 0.42, 6) - 0.3) * fraction ** 0.83;
    });
    // An all-out attack adds its own dense wave on top of the regular one.
    if (rush) {
      const extra = Array.from({ length: rush.count }, (_, j) => rush.at + (rush.sec * (j + 0.8 * random(j + 5))) / rush.count);
      level.hits = [...level.hits, ...extra].sort((a, b) => a - b);
    }
    at += row.sec;
    kills += level.hits.length;
    return level;
  });
  if (at + script.outro > 1200) throw Error('Tổng thời lượng tối đa 20 phút.');
  // The opening is cut from the episode itself: the first all-out attack, then the biggest strike.
  const rushed = levels.find((l) => l.rush && l.rush.sec >= 7);
  const busiest = cinematic && levels.filter((l) => l.assault && l.sec > 24).sort((a, b) => b.hits.length / b.sec - a.hits.length / a.sec)[0];
  const opening = rushed ? { level: rushed, t: rushed.rush.at + min(4, rushed.rush.sec * 0.35) } : busiest ? { level: busiest, t: busiest.sec * 0.5 } : null;
  const strike = levels.findLast((l) => l.assault && bossPlan(l)?.rail && l.bossAt + bossPlan(l).blows.at(-1) + 1.4 < l.sec);
  const teaser = opening && script.intro > 5 ? [{ from: 0, ...opening }] : [];
  if (teaser.length && strike) teaser.push({ from: script.intro * 0.47, level: strike, t: strike.bossAt + bossPlan(strike).blows.at(-1) - 0.62 });
  return {
    teaser,
    levels,
    crew,
    cinematic,
    kills,
    intro: script.intro,
    outro: script.outro,
    duration: at + script.outro,
    active: (t) => levels.findLast((l) => l.at <= t) || levels[0],
  };
}

export async function loadFlags(crew) {
  const atlas = new Image();
  atlas.src = 'plane-flags.webp?v=2';
  await atlas.decode();
  const flags = new Map();
  await Promise.all(
    crew.map(async (code) => {
      const index = flagCodes.indexOf(code);
      if (index >= 0) {
        flags.set(
          code,
          await createImageBitmap(atlas, (index % 5) * 144, Math.floor(index / 5) * 112, 144, 112),
        );
      } else {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = 'https://flagcdn.com/w160/' + code.toLowerCase() + '.png';
        try {
          await img.decode();
          flags.set(code, img);
        } catch {
          throw Error('Không tải được quốc kỳ ' + code + '. Kiểm tra mã nước hoặc kết nối.');
        }
      }
    }),
  );
  return flags;
}

export function renderer(canvas, film, flags, shadowOf = null) {
  const c = canvas.getContext('2d', { alpha: Boolean(shadowOf) });
  const graphic = film.cinematic ? planeCinematic(c, flags) : null;
  const width = 1280,
    height = 720;
  function start(x, y, angle = 0, scale = 1) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
  }
  function finish() {
    c.restore();
  }
  function paint(color, edge, weight = 2) {
    if (color) {
      c.fillStyle = color;
      c.fill();
    }
    if (edge) {
      c.lineWidth = weight;
      c.strokeStyle = edge;
      c.stroke();
    }
  }
  function box(x, y, w, h, color, r = 0, edge = null, weight = 2) {
    if (!r && !edge) {
      c.fillStyle = color;
      c.fillRect(x, y, w, h);
      return;
    }
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    paint(color, edge, weight);
  }
  function oval(x, y, w, h, color, edge = null, weight = 2) {
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, 2 * PI);
    paint(color, edge, weight);
  }
  function path(points, color, edge = ink, weight = 2) {
    c.beginPath();
    c.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    if (color) c.closePath();
    paint(color, edge, weight);
  }
  function line(x, y, u, v, color, weight = 2) {
    path([x, y, u, v], null, color, weight);
  }
  function gradient(y, h, ...colors) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }
  function halo(x, y, r, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0, 7) + '00');
    box(x - r, y - r, 2 * r, 2 * r, g);
  }
  function label(text, x, y, size, color = cream, limit = 1240, stroke = ink) {
    c.font = '1000 ' + size + 'px "Arial Black","DejaVu Sans",sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (stroke) {
      c.lineWidth = Math.max(2, size * 0.13);
      c.strokeStyle = stroke;
      c.strokeText(text, x, y + size * 0.04, limit);
    }
    c.fillStyle = color;
    c.fillText(text, x, y, limit);
  }
  function ball(code, x, y, r, face = false) {
    start(x, y);
    oval(0, 1, r + 1, r + 1, ink, ink, 2);
    oval(0, 0, r, r, cream);
    c.clip();
    c.drawImage(flags.get(code), -r * 1.16, -r, r * 2.32, r * 2);
    oval(0, 0, r, r, gradient(-r, r * 2, '#ffffff44', '#ffffff00', '#0c102c55'));
    if (face) {
      for (const side of [-1, 1]) {
        start(side * r * 0.4, -r * 0.12, -side * 0.24);
        oval(0, 0, 0.32 * r, 0.24 * r, cream, ink, 1.6);
        finish();
      }
    }
    finish();
    if (face) {
      box(x - r - 1, y - r - 1, 2 * r + 2, r * 0.51, '#545e5d', 4, ink);
      box(x - r * 0.6, y - r + 1, 1.2 * r, r * 0.21, '#8be7f5', 2, ink, 1);
    }
  }
  function cloud(x, y, s, night) {
    start(x, y, 0, s);
    const base = night ? '#777990' : '#fff9f5',
      shade = night ? '#444860' : '#c7bcca';
    const fill = gradient(-62, 87, base, shade);
    c.beginPath();
    c.moveTo(-132, 6);
    c.bezierCurveTo(-129, -20, -99, -41, -65, -31);
    c.bezierCurveTo(-42, -90, 15, -78, 47, -40);
    c.bezierCurveTo(80, -51, 111, -25, 134, 1);
    c.quadraticCurveTo(45, 29, -132, 6);
    c.fillStyle = fill;
    c.fill();
    finish();
  }
  function scenery(sky, t) {
    const p = palettes[sky],
      night = ['night', 'aurora', 'city', 'storm', 'crimson'].includes(sky);
    const snow = sky === 'snow' || sky === 'aurora',
      desert = ['desert', 'mesa', 'crimson'].includes(sky);
    box(0, 0, width, height, gradient(0, 600, p[0], p[1], p[2]));
    if (night)
      for (let i = 0; i < 105; i++) oval(random(i) * width, random(i + 20) * 434, 1.4, 1.4, '#fcffffbb');
    if (sky === 'aurora') {
      for (let i = 0; i < 40; i++) {
        const y = 115 + sin(i * 0.24 + t * 0.3) * 40;
        box(i * 34, y - 100, 35, 210, gradient(y - 100, 210, '#1cffa500', '#49ffae66', '#1affaf00'));
      }
    }
    if (sky === 'rainbow') {
      ['#ff4f7170', '#ffac3d70', '#fff28170', '#42ef8070', '#3996fc70', '#9766ee70'].forEach((col, i) =>
        oval(780, 604, 408 - i * 10, 408 - i * 10, null, col, 11),
      );
    }
    const sunX = sky === 'fog' ? 440 : sky === 'sunset' ? 250 : 960,
      sunY = ['sunset', 'desert', 'crimson'].includes(sky) ? 454 : 167;
    if (sky !== 'fog') halo(sunX, sunY, 158, night ? '#ceebff70' : '#fff497ac');
    oval(sunX, sunY, night || sky === 'fog' ? 27 : 42, night ? 27 : 42, '#fffde3dd');
    c.save();
    c.globalAlpha = sky === 'sunset' || night ? 0.6 : 0.88;
    for (let i = 0; i < 12; i++) {
      const x = ((i * 160 - ((t * 12) % 1920) + 1920) % 1920) - 255;
      cloud(x, 133 + 12 * sin(i * 4), 1.4, night);
    }
    for (let i = 0; i < 6; i++)
      cloud(
        ((i * 320 - ((t * 37) % 1920) + 1920) % 1920) - 240,
        210 + 97 * sin(i * 2.4),
        0.38 + random(i) * 0.7,
        night,
      );
    finish();
    const mountain = sky === 'night' || snow;
    for (let i = 0; i < 17; i++) {
      const x = ((i * 104 - ((t * 32) % 1768) + 1768) % 1768) - 240,
        y = 562 - random(i) * 100;
      path([x - 144, 640, x - 28, y + 8, x, y, x + 18, y + 6, x + 159, 640], p[3], null);
      path([x - 144, 640, x - 28, y + 8, x, y, x + 26, 640], '#32254330', null);
      if (mountain)
        path(
          [x - 41, y + (640 - y) * 0.285, x, y, x + 46, y + (640 - y) * 0.29, x + 5, y + 26, x - 12, y + 34],
          cream,
          null,
        );
    }
    if (sky === 'coast') box(0, 565, width, 71, gradient(565, 71, '#b3edef', '#29aaa9'));
    const ground = 638;
    for (let i = 0; i < 23; i++) {
      const x = ((i * 75 - ((t * 108) % 1725) + 1725) % 1725) - 154;
      if (i % 3 === 1 && sky !== 'city') continue;
      const size = 0.6 + random(i + 3) * 0.72;
      start(x, ground, 0, size);
      if (sky === 'city') {
        const h = 64 + (i % 5) * 26;
        box(-58, -h, 118, h, '#2a2a45', 1, ink);
        for (let k = 0; k < 42; k++)
          if (random(i * 42 + k) > 0.52)
            box(-47 + (k % 7) * 15, -h + 9 + Math.floor(k / 7) * 18, 7, 9, '#ffcc80');
        line(0, -h, 0, -h - 28, ink, 3);
      } else if (desert) {
        if (i % 3 === 0) {
          path([-42, 0, -21, -76, 22, -76, 44, 0], '#9f553e', '#582c30');
          box(-28, -80, 57, 12, '#e3925b', 2, ink);
        } else
          path([-21, -43, -21, -26, 0, -26, 0, -59, 0, 0, 0, -16, 20, -16, 20, -36], null, '#345043', 10);
      } else if (sky === 'coast' || sky === 'savanna') {
        path([-6, 0, 5, -93, 13, -93, 7, 0], '#986543');
        for (let j = 0; j < 5; j++) {
          start(9, -94, (j - 2) * 0.82);
          path([0, 0, -10, -29, 6, -52, 4, -29, 12, -8], '#48673a', '#243829');
          finish();
        }
      } else if (i % 5 === 0) {
        box(-37, -46, 74, 46, '#efce98', 2, ink);
        box(-12, -31, 19, 31, '#633e39', 0, ink);
        box(16, -35, 13, 14, night ? gold : '#96dff1', 0, ink);
        path([-48, -45, 0, -82, 48, -45], snow ? cream : '#943e32');
      } else if (mountain) {
        box(-5, -26, 10, 26, '#523e30');
        for (let j = 0; j < 3; j++) {
          const y = -102 + j * 23,
            w = 24 + j * 7;
          path([-w, y + 44, 0, y, w, y + 44], '#1b4544');
          if (snow) path([-w * 0.7, y + 31, 0, y, w * 0.7, y + 31, 2, y + 24], cream, null);
        }
      } else if (i % 6 === 3) {
        path([-16, 0, -5, -88, 5, -88, 16, 0], '#bea693');
        start(0, -80, t * 1.6);
        for (let j = 0; j < 4; j++) {
          box(-7, 5, 14, 46, '#ece0c9', 2, ink);
          c.rotate(PI / 2);
        }
        oval(0, 0, 7, 7, ink);
        finish();
      } else {
        box(-5, -48, 10, 48, '#865238', 1, ink);
        for (let j = -1; j <= 1; j++)
          oval(j * 13, -49 + 13 * Math.abs(j), 21, 25, night ? '#234439' : '#588241', '#273324', 1.5);
        oval(-7, -62, 10, 8, '#ffffff30');
      }
      finish();
    }
    box(0, ground, width, 90, gradient(ground, 80, p[4], p[5]));
    line(0, ground, width, ground, ink, 3);
    for (let i = 0; i < 350; i++) {
      const x = ((i * 4 - ((t * 205) % 1400) + 1400) % 1400) - 40;
      line(x, 684, x + 5, 682 - random(i) * 17, p[5], 3);
    }
    for (let i = 0; i < 14; i++) {
      const x = (random(i) * 1500 - ((t * 389) % 1500) + 1500) % 1500;
      line(x, random(i + 43) * 520 + 78, x - 140, random(i + 43) * 520 + 78, '#ffffff29', 1);
    }
    if (sky === 'storm' || sky === 'snow') {
      for (let i = 0; i < 270; i++) {
        const x = (random(i) * 1600 - ((t * 285) % 1600) + 1600) % 1600;
        const y = (random(2 * i) * 760 + t * (snow ? 94 : 680)) % 760;
        line(x, y, x - 5, y + (snow ? 4 : 24), '#ffffff7a', snow ? 3 : 1);
      }
      if (t % 6 < 0.12) {
        box(0, 0, width, height, '#e0f5ff99');
        path([828, 0, 690, 202, 743, 190, 603, 450], null, cream, 6);
      }
    }
    if (sky === 'fog') {
      box(0, 0, width, height, gradient(0, 720, '#b4c2cc27', '#bbcad011', '#b5bdc580', '#bbc9be12'));
      box(0, 410, width, 210, gradient(410, 210, '#bec9cb00', '#bfcbcdad', '#c9d5d300'));
      for (let i = 0; i < 5; i++) {
        const x = ((i * 327 - ((t * 50) % 1635) + 1635) % 1635) - 200;
        halo(x, 565 + sin(t + i) * 23, 160, '#d9dccc81');
      }
    }
    const vignette = c.createRadialGradient(640, 360, 315, 640, 360, 765);
    vignette.addColorStop(0, '#11133400');
    vignette.addColorStop(1, '#0f11284a');
    box(0, 0, width, height, vignette);
  }
  const sizes = { crop: 282, fighter: 390, jet: 578, stealth: 814, fortress: 940 };
  function gun(x, y, angle, t, firing = true) {
    start(x, y, angle);
    box(-13, -11, 27, 22, '#555567', 4, ink);
    box(7, -6, 48, 12, gradient(-6, 12, '#999bad', '#353444'), 2, ink);
    for (let i = 0; i < 4; i++) box(15 + i * 8, -7, 4, 14, ink);
    box(51, -8, 13, 16, '#65637a', 2, ink);
    if (firing && t % 0.21 < 0.068) {
      halo(68, 0, 29, '#ffce48ed');
      path([63, -4, 82, -11, 76, -3, 102, 0, 77, 5, 80, 10, 63, 5], cream, null);
    }
    finish();
  }
  const storyAt=(level,t)=>level.storyboard?.beats.find(b=>t>=b.at&&t<b.until);
  const seatList=(level,t,h,half)=>{
    const crop=level.form==='crop', prop=crop||level.form==='fighter', big=level.form==='fortress';
    const seats=crop?2:prop?4:level.form==='jet'?7:9;
    return level.crew.map((code,i)=>{
      let x=((i%seats)-(seats-1)/2)*Math.min(64,(half*1.07)/seats)+half*.14;
      let y=h-(big?37:24), highStation=false;
      if(i>=seats)y=-h-19;
      if(i>=2*seats){const j=i-2*seats;y=h+22+Math.floor(j/5)*32;x=((j%5)-2)*34-20;}
      if(crop){x=-2-i*36;y=-h-15;}
      if(crop&&i===2){x=-13;y=22;}
      if(big&&i>=9&&i<18&&x>72&&x<259)y-=56;
      if(big&&i<9&&Math.abs(x-135)<45)x+=53;
      if(i>=seats&&i<2*seats&&Math.abs(x-28)<25&&level.number>=7){highStation=true;y-=32;}
      if(i>=level.crew.length-level.add.length&&t<3.15)y-=ease((3.15-t)/1.28)*415;
      return {code,i,x,y,highStation};
    });
  };
  const hullHeight=form=>({crop:24,fighter:32,jet:38,stealth:46,fortress:70})[form];
  const assault = graphic ? planeAssault(c, graphic, flags, sizes, hullHeight) : null;
  function plane(level, t, battle = true) {
    const { form, number, crew } = level,
      half = sizes[form] / 2;
    const crop = form === 'crop',
      fighter = form === 'fighter',
      jet = form === 'jet';
    const big = form === 'fortress',
      dark = form === 'stealth',
      prop = crop || fighter;
    const h = hullHeight(form);
    const top = big ? '#fffce5' : dark ? '#6a768c' : graphic ? '#c6be91' : '#a0a05e';
    const mid = big ? '#cdd2cc' : dark ? '#3d495e' : graphic ? '#73795c' : '#777948';
    const low = big ? '#78878d' : dark ? '#202437' : graphic ? '#373943' : '#424730';
    const metal = gradient(-h, h * 2, top, mid, mid, low);
    if (!prop) {
      for (const side of [-1, 1]) {
        start(-half + 8, side * h * 0.43);
        const plume = 92 + 24 * sin(t * 57);
        const fire = big ? '#6affff' : '#ffae44';
        halo(-42, 0, 72, fire + '99');
        path([0, -13, -plume, 0, 0, 13], fire + 'a8', null);
        path([0, -8, -plume * 0.64, 0, 0, 8], cream, null);
        box(-8, -15, 31, 30, '#485061', 3, ink, 3);
        finish();
      }
    }
    const fin = prop ? 56 : big ? 96 : 111;
    path(
      [-half, -6, -half - 12, -fin, -half + fin * 0.65, -fin, -half + fin * 0.98, -9],
      gradient(-fin, fin, top, low),
      ink,
      4,
    );
    line(-half - 8, -fin + 7, -half + fin * 0.63, -fin + 7, gold, 4);
    if (!crop) label('PZ-' + number, -half + fin * 0.34, -fin * 0.55, 15, cream, 66);
    const manned = Boolean(graphic && level.assault);
    if (!crop) {
      path([-half + 9, 12, -half - 43, 25, -half + 89, 25, -half + 138, -7], mid, ink, 3);
      if (!manned) path([-half * 0.38, -h, -half * 0.66, -h - 64, -half * 0.3, -h - 64, half * 0.26, -h], mid, ink, 3);
    }
    if (big) {
      path(
        [-half, -h, half - 76, -h, half, -18, half, 36, half - 60, h, -half + 71, h, -half, h - 28],
        metal,
        ink,
        5,
      );
      box(74, -h - 56, 190, 55, metal, 6, ink, 4);
      for (let j = 0; j < 8; j++) box(86 + j * 21, -h - 48, 17, 19, '#b1ebff', 1, ink);
      for (let j = 0; j < 5; j++) {
        box(-half + 47 + j * 19, -h + 11, 13, 2 * h - 38, '#333e55', 4, ink);
        for (let k = 0; k < 12; k++)
          line(-half + 49 + j * 19, -h + 16 + k * 8, -half + 56 + j * 19, -h + 16 + k * 8, '#75d3e0', 2);
      }
    } else {
      path(
        [
          -half,
          1,
          -half + half * 0.55,
          -h,
          half - 44,
          -h,
          half,
          prop ? -14 : 0,
          half - (prop ? 4 : 68),
          h - 5,
          0,
          h,
          -half + 18,
          9,
        ],
        metal,
        ink,
        4,
      );
      if (!crop && !manned)
        path([half - 180, -h, half - 133, -h - 50, half - 86, -h - 50, half - 49, -h], '#86c2cfad', ink, 4);
      if (!crop && !manned) line(half - 123, -h - 50, half - 110, -h, ink, 4);
    }
    for (let x = -half * 0.52; x < half - 60; x += 27) {
      line(x, -h + 4, x, h - 6, '#201e3340', 1.4);
      oval(x + 4, -h + 5, 1.5, 1.5, cream);
      oval(x + 4, h - 8, 1.5, 1.5, ink);
    }
    if (!big) {
      oval(-half * 0.61, -4, 15, 15, '#244580', ink);
      oval(-half * 0.61, -4, 10, 10, cream);
      oval(-half * 0.61, -4, 6, 6, '#d32b31');
    }
    if (!crop) {
      box(
        -half * 0.52,
        -h + 9,
        half * 1.32,
        2 * h - 16,
        gradient(-h, 2 * h, '#373348', '#868385'),
        4,
        '#b4b7ba',
        5,
      );
      box(-half * 0.52, -h + 9, half * 1.32, 2 * h - 16, null, 4, ink);
      for (let x = -half * 0.52 + 7; x < half * 0.77; x += 76) {
        box(x, -h + 15, 22, 16, '#253542', 3, ink);
        box(x + 3, -h + 18, 15, 8, '#81efd7', 2);
        line(x + 34, -h + 9, x + 34, h - 7, '#46445a', 4);
      }
      if (big) {
        oval(135, -7, 31, 54, '#495169', ink);
        oval(135, -7, 20, 41, '#38dbf5', ink);
        halo(135, -7, 58, '#c9feffde');
        for (let i = 0; i < 21; i++) {
          const x = -half + 123 + i * 35;
          box(x, h - 20, 31, 28, mid, 1, ink);
          box(x + 5, h - 17, 19, 9, '#ffe8a8', 1, ink, 1);
        }
      }
    }
    const wing = crop ? 43 : prop ? 55 : big ? 124 : 93;
    const wingY = crop ? 49 : prop ? 77 : big ? 144 : 126;
    path([-wing, h - 6, wing, h - 6, wing * 0.05, wingY, -wing * 0.59, wingY], metal, ink, 4);
    line(-wing * 0.55, wingY - 8, wing * 0.1, wingY - 8, gold, 3);
    if (crop) {
      for (const x of [2, 58]) {
        line(x - 16, h, x + 17, -89, ink, 8);
        line(x - 16, h, x + 17, -89, '#a77e51', 4);
      }
      path([-21, -86, 93, -86, 101, -77, -23, -77], mid, ink, 3);
      oval(-13, 37, 13, 7, '#244580', ink);
      oval(-13, 37, 7, 4, cream);
    }
    const nose = half - (prop ? 19 : 75);
    box(nose, -h + 6, 17, 2 * h - 13, ink);
    for (let y = -h + 9; y < h - 13; y += 16) line(nose + 2, y, nose + 15, y + 9, gold, 6);
    if (prop) {
      box(half - 5, -17, 14, 34, '#646573', 4, ink);
      oval(half + 12, 0, 7, 60, '#e0e4ec44');
      oval(half + 12, 0, 5, 2 + Math.abs(sin(t * 42)) * 58, '#9b6b43', ink);
      oval(half + 12, 0, 8, 8, '#df9b44', ink);
    }
    if (manned) {
      graphic.hull(half, h, t, number, null);
      assault.stations(level, t, battle);
      return;
    }
    if (!crop) {
      const station = big ? -half + 188 : -half * 0.42;
      for (let i = 0; i < 3; i++) {
        const x = station + i * 32;
        box(x, -h - 18, 28, 17, '#423b3b', 2, ink);
        box(x + 3, -h - 14, 22, 9, ['#84d5a0', '#d9aa59', '#b8c7d9'][i]);
        line(x + 14, -h - 13, x + 14, -h - 6, ink, 3);
      }
      for (let i = 0; i < 3; i++) {
        const x = -wing * 0.54 + 11 * i,
          y = wingY - 14;
        start(x, y, 0.48);
        box(-3, -4, 32, 9, '#909399', 2, ink);
        path([29, -4, 40, 0, 29, 5], '#c34146');
        finish();
      }
      for (let j = 0; j < 9; j++) {
        const x = -half * 0.51 + j * half * 0.145;
        box(x, h - 6, 10, 4, j % 2 ? '#f8c753' : '#c5d1d1', 1, ink, 1);
      }
    }
    const mount = (x, y, a, time, leg) => {
      path([x - 13, y + leg + 5, x - 7, y + 4, x + 7, y + 4, x + 13, y + leg + 5], mid, ink, 3);
      gun(x, y, a, time, battle);
    };
    if (number >= 3) mount(half - (big ? 96 : 57), -h - (big ? 13 : 11), -0.3 * sin(t * 1.4), t, big ? 12 : 4);
    if (number >= 4) gun(-half + 28, -19, PI + 0.4 * cos(t), t + 0.1, battle);
    if (number >= 5) {
      gun(half * 0.42, h + 12, 1.4 + 0.76 * sin(t * 1.9), t + 0.04, battle);
      line(-85, -h, -85, -h - 73, ink, 5);
      for (let i = -2; i <= 2; i++) {
        const dx = i * 9 * cos(t * 3);
        line(-85 + dx, -h - 87, -85 + dx, -h - 60, '#3f4148', 3);
      }
      line(-105, -h - 70, -65, -h - 70, ink, 4);
    }
    if (number >= 7) gun(28, -h - 32, -0.8 + 0.53 * sin(t * 1.6), t + 0.07, battle);
    if (number >= 9) gun(-33, wingY - 13, 0.95 + 0.58 * sin(t), t + 0.14, battle);
    if (number >= 10) {
      for (let j = 0; j < 3; j++) {
        const a = t * 2 + (j * PI * 2) / 3;
        start(cos(a) * half * 0.68, sin(a) * 179, 0, 0.72);
        path([-28, -12, 37, 0, -28, 12, -16, 0], '#454c67');
        oval(0, 0, 7, 3, '#6afaff');
        finish();
      }
    }
    if (number >= 6 && number < 11) {
      const radius = (t * 165) % 384;
      c.save();
      c.globalAlpha = 1 - radius / 384;
      oval(-85, -h - 73, radius, radius, null, '#e2fdff', 3);
      finish();
    }
    if (number >= 11) {
      line(211, -h - (big ? 48 : 2), 211, -h - 112, ink, 7);
      oval(211, -h - 112, 26, 9, '#d4a760', ink, 3);
      oval(211, -h - 117, 8, 8, '#86f6ff', ink);
      if (battle) {
        const radius = (t * 156) % 430;
        c.save();
        c.globalAlpha = 1 - radius / 430;
        oval(0, 0, radius, radius, null, '#a0ffff', 4);
        finish();
      }
    }
    if (number >= 14) mount(half - 150, -h - 40, -0.42 + 0.2 * sin(t), t, 38);
    if (graphic) {
      const sc=half/195, repairs=level.storyboard?.beats.filter(b=>b.kind==='repair')??[];
      const nextRepair=repairs.find(b=>t<b.until);
      const damage=nextRepair ? {
        x:nextRepair.panel[0]*sc, y:nextRepair.panel[1]*sc,
        strength:ease((t-nextRepair.at+6)/.9)*(1-ease((t-nextRepair.at-1.6)/1.7)),
      } : null;
      graphic.hull(half,h,t,number,damage);
      for(const repair of repairs){
        const u=(t-repair.at)/(repair.until-repair.at);
        if(u<=.21)continue;
        c.save();c.globalAlpha=ease((u-.21)/.15);
        drawPatch(repair.panel[0]*sc,repair.panel[1]*sc,ease((u-.23)/.53));
        c.restore();
      }
    }
    const story=graphic?storyAt(level,t):null;
    for(const {code,i,x,y,highStation} of seatList(level,t,h,half)){
      if(highStation){
        box(x-19,-h-44,38,41,mid,4,ink);
        box(x-15,-h-40,25,10,'#719baf',2,ink);
      }
      if (graphic) {
        if (story?.lead===code || story?.guest===code) continue;
        graphic.crew(code,x,y+1.2*sin(5*t+i),crop?20:17,t,i,{roleName:level.storyboard?.roles[code]});
      } else ball(code,x,y+1.6*sin(5*t+i),crop?16:14,true);
    }
  }

  function burst(x, y, age, seed, r = 44) {
    if (age < 0 || age > 0.94) return;
    c.save();
    c.globalAlpha = 1 - age;
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4 + seed;
      const d = r * (0.12 + age) * random(seed + i);
      oval(
        x + cos(a) * d - age * 89,
        y + sin(a) * d - age * 49,
        r * (0.14 + age * 0.46),
        r * (0.18 + age * 0.47),
        '#2b2634aa',
      );
    }
    if (age < 0.35) {
      halo(x, y, r * 1.76, '#ff9520ff');
      oval(x, y, r * (0.1 + age), r * (0.14 + age), '#fff7ae');
      for (let i = 0; i < 13; i++) {
        const a = i * 2.4;
        const d = (0.1 + age * 4) * r * random(seed + i);
        line(x + cos(a) * d, y + sin(a) * d, x + cos(a) * (d + 9), y + sin(a) * (d + 9), gold, 2);
      }
    }
    finish();
  }
  function zombie(x, y, kind, time, side, scale, seed = 0) {
    if (graphic) { graphic.figure(x, y, kind, time, side, scale, seed); return; }
    start(x, y, sin(time * 13) * 0.14, scale);
    c.scale(side, 1);
    const bat = kind === 'bats',
      bird = kind === 'birds';
    if (bat || bird) {
      for (const sign of [-1, 1]) {
        start(0, 0, sign * (0.72 * sin(time * 17)));
        c.scale(sign, 1);
        path(
          [0, -2, 17, -23, 44, -32, 34, -12, 30, 1, 21, -5, 17, 7, 7, 2, 0, 8],
          bat ? '#482541' : '#444856',
          ink,
          2.6,
        );
        line(4, -3, 32, -23, '#998090', 1.7);
        finish();
      }
    } else {
      for (const sign of [-1, 1]) {
        const step = sign * 13 * sin(time * 12);
        path([-1, 6, step, 16, step - 5, 27], null, ink, 8);
        path([2, -6, 14, -4 + step * 0.46, 25, -8 + step * 0.6], null, '#384239', 7);
      }
      box(-11, -11, 22, 24, '#67514a', 4, ink, 3);
      line(-6, 1, 5, 7, '#9a293b', 4);
    }
    oval(4, -14, 12, 12, bat ? '#623f5b' : '#829078', ink, 3);
    oval(10, -17, 4, 4, '#f94944', ink);
    oval(11, -18, 1.8, 1.8, cream);
    path([5, -9, 17, -11, 11, -6], cream);
    finish();
  }
  function boss(kind, t, x, y) {
    if (kind === 'twister') {
      for (let j = 0; j < 50; j++) {
        const w = 45 + 3.7 * j;
        const u = x + cos(t * 4 + j * 0.13) * 36,
          v = 643 - 13 * j;
        oval(u, v, w, 27, '#4b505c9c', '#3733489e');
        oval(u + sin(6 * t + j) * w, v, 9, 4, '#292837');
        line(u - w / 2, v - 8, u + w * 0.68, v - 13, '#dde0ef77', 2);
      }
      return;
    }
    start(x, y, 0.2 * sin(t * 2.5));
    if (kind === 'shark') {
      path(
        [
          -212, 0, -68, -71, -19, -70, 49, -140, 42, -56, 166, -8, 240, -82, 214, 0, 243, 74, 165, 14, 9, 61,
          -126, 48,
        ],
        gradient(-70, 150, '#43506a', '#8999ac', '#e0e4e7'),
        ink,
        5,
      );
      path([-156, 26, -79, -5, -20, 0, -55, 37], '#67132a', ink, 4);
      for (let j = 0; j < 7; j++)
        path([-132 + j * 15, 20 - j * 3, -124 + j * 15, 34 - j * 3, -117 + j * 15, 17 - j * 3], cream);
      for (let j = 0; j < 5; j++) line(22 + 12 * j, -31, 7 + 12 * j, 18, '#352837', 5);
      oval(-135, -17, 12, 8, gold, ink, 4);
    } else if (kind === 'zeppelin') {
      oval(0, 0, 254, 106, gradient(-110, 220, '#a09775', '#655d53', '#373041'), ink, 5);
      for (let i = -3; i <= 3; i++) oval(0, 0, 252, 19 + 23 * Math.abs(i), null, '#392e3880');
      for (let i = -2; i <= 2; i++) line(i * 81, -98 + 9 * i * i, i * 81, 97 - 9 * i * i, ink, 4);
      box(-144, 85, 261, 58, '#6d5c4e', 13, ink, 4);
      label('Z – 01', -90, 0, 46, '#201d28', 131, null);
      oval(79, -10, 40, 35, '#dedaba');
      oval(63, -14, 10, 13, ink);
      oval(94, -14, 10, 13, ink);
      for (const sign of [-1, 1]) line(79 + sign * 49, -55, 79 - sign * 49, 47, '#dedaba', 6);
      for (let i = 0; i < 5; i++) zombie(-100 + 46 * i, 121, 'ground', t + i, -1, 0.72, i);
    } else {
      for (const side of [-1, 1]) {
        start(0, 0, side * (0.51 + 0.64 * sin(t * 3)));
        c.scale(1, side);
        path(
          [-64, 0, 48, -194, 251, -257, 173, -161, 124, -71, 26, 4],
          gradient(-211, 202, '#966b64', '#4d323c'),
          ink,
          5,
        );
        line(-61, 0, 51, -190, ink, 7);
        line(52, -190, 195, -217, '#dec6a6', 4);
        finish();
      }
      path([-260, -24, -109, -65, -38, -10, 165, 7, 8, 36, -65, 19, -139, -12], '#988374', ink, 5);
      path([-248, -18, -130, -15, -72, 42], '#600d23', ink, 4);
      for (let i = 0; i < 8; i++) path([-206 + i * 14, -17, -200 + i * 14, -6, -195 + i * 14, -16], cream);
      halo(-126, -42, 49, '#c3ff64fc');
      oval(-126, -42, 8, 8, '#beff67', ink);
      for (let i = 0; i < 4; i++) line(-18 + i * 12, -3, -9 + i * 12, 29, cream, 4);
    }
    finish();
  }
  function battle(level, t, px, py, angle) {
    const { hits, number, form, wave } = level,
      half = sizes[form] / 2;
    const includeTruck = wave === 'flak' || number > 5;
    if (includeTruck) {
      for (let i = 0; i < 2; i++) {
        start(1536 - ((t * 153 + i * 770) % 1840), 607, 0, 0.94);
        box(-69, -14, 121, 32, '#565f40', 7, ink, 3);
        path([18, -14, 23, -38, 43, -38, 58, -17, 58, 1, 18, 1], '#596147', ink, 3);
        box(26, -34, 16, 16, '#a0c8dc', 2, ink);
        for (const x of [-43, 32]) {
          oval(x, 15, 16, 16, '#252636', ink);
          oval(x, 15, 8, 8, '#666373', ink);
        }
        gun(-23, -25, -2.56, t, true);
        finish();
      }
    }
    if (level.boss && t >= level.bossAt) {
      const age = t - level.bossAt;
      const tornado = level.boss === 'twister';
      const x = (tornado ? -190 : 1570) + (tornado ? 352 : -543) * ease(age / 3) + 94 * sin(age * 0.81);
      const y = level.boss === 'ptero' ? 153 + 70 * sin(age) : 302 + 118 * sin(age * 0.91);
      boss(level.boss, age, x, y);
      if (t % 0.3 < 0.105) line(px, py - 59, x, y, '#ff486b', 4);
      if (number === 14 && t > level.sec - 7) {
        const beamX = x + 18 * sin(t * 4);
        line(beamX, 0, beamX, y, '#3bebfcaa', 28);
        line(beamX, 0, beamX, y, cream, 10);
        burst(beamX, y, t % 0.85, 35, 140);
      }
    }
    let kills = 0;
    for (let i = 0; i < hits.length; i++) {
      const age = t - hits[i],
        seed = i + number * 71,
        flight = 2.3 + 2.3 * random(seed);
      if (age >= 0) kills++;
      if (age > 1) continue;
      if (age < -flight) continue;
      const side = wave === 'ground' || random(seed + 21) < 0.48 ? 1 : -1;
      const ground = wave === 'ground' || (wave !== 'birds' && i % 6 === 0);
      const type = ground ? 'ground' : wave === 'swarm' ? ['birds', 'bats', 'flak'][i % 3] : wave;
      const progress = clamp(1 + age / flight);
      const targetX = ground
        ? 126 + random(seed + 15) * 1060
        : 640 + side * (half * 0.47 + random(seed + 4) * 290);
      const targetY = ground ? 610 : 99 + random(seed + 88) * 367;
      const x = targetX + side * (1 - progress) * Math.abs(targetX - 640 - side * 790);
      const y =
        targetY +
        (ground
          ? 4 * sin(age * 13)
          : (sin(age * 5 + i) - sin(i)) * 22 + (1 - progress) * (random(seed + 11) - 0.5) * 410);
      if (age < 0) {
        if (type === 'flak') {
          path(
            [x - 30 * side, y + 13, x + 25 * side, y + 11, x + 28 * side, y + 18, x - 32 * side, y + 18],
            '#393d4e',
          );
          path([x + 26 * side, y + 12, x + 60 * side, y + 14, x + 30 * side, y + 16], gold, null);
        }
        zombie(x, y, type, t + i, -side, 0.65 + random(seed + 6) * 0.63, i);
      }
      if (graphic && age >= 0 && age < .8) {
        c.save(); c.globalAlpha = 1 - age / .8;
        start(targetX + side*age*60, targetY + age*age*220, side*age*3);
        graphic.figure(0, 0, type, t+i, -side, .74, i, true);
        finish(); c.restore();
      }
      const shotTime = ground ? 0.86 : 0.34;
      if (age < 0 && age >= -shotTime) {
        const q = 1 + age / shotTime;
        const dx = ground ? 0 : side * half * 0.78;
        const u = px + dx * cos(angle),
          v = py + dx * sin(angle) + (ground ? 42 : -30);
        const shotX = u + (targetX - u) * q,
          shotY = v + (targetY - v) * q - (ground ? 380 : 116) * q * (1 - q);
        if (number >= 13 && i % 3 === 0) {
          line(u, v, shotX, shotY, '#ff3158', 5);
          line(u, v, shotX, shotY, cream, 2);
        } else {
          line(shotX, shotY, shotX + (u - targetX) * 0.14, shotY + (v - targetY) * 0.14, '#ffdf92b0', 3);
          oval(shotX, shotY, ground ? 6 : 4, ground ? 9 : 3, ground ? ink : cream);
        }
      }
      burst(targetX, targetY, age, seed, ground ? 70 : 39);
    }
    return kills + level.kills;
  }
  function confetti(t, x, y, count, r) {
    for (let i = 0; i < count; i++) {
      const u = (random(i) + t * 0.39) % 1;
      start(x + (random(i + 76) - 0.5) * r * 2, y + (u - 0.5) * r, t * 7 + i);
      box(-4, -3, 8, 5, [gold, '#ff5258', '#6effa3', '#5cdbff', '#bb79ff'][i % 5]);
      finish();
    }
  }
  function title(level, t) {
    const codes = level.add;
    box(0, 0, width, height, '#1d2341');
    for (let x = -260; x < 1520; x += 18) line(x, 0, x - 252, 720, '#ffffff09', 7);
    codes.forEach((code, i) => ball(code, 640 + (i - (codes.length - 1) / 2) * 124, 267, 56));
    if (!codes.length) label('★ ★ ★', 640, 268, 80, gold);
    label('LEVEL ' + level.number, 640, 421, 100, gold);
    label(codes.map(country).join(' + ') || level.upgrade.toUpperCase(), 640, 509, 32, '#b1ddff', 1100);
    const wipe = t < 0.6 ? ease(t / 0.6) : ease((t - 1.55) / 0.45);
    if (t < 0.6 || t >= 1.55) {
      const pos = 1730 - 2180 * wipe;
      for (let j = 0; j < 3; j++) {
        const x = pos + j * 153;
        path([x, 0, x + 154, 0, x - 106, 720, x - 260, 720], ['#cf163c', cream, '#3072ce'][j]);
      }
    }
  }
  const hello = { US: 'HOWDY!', VN: 'XIN CHÀO!', BR: 'OLÁ!', PH: 'KUMUSTA!', ID: 'HALO!', MX: '¡HOLA!', AR: '¡BUENAS!', JP: 'KONNICHIWA!', KR: 'ANNYEONG!', TW: 'NI HAO!', TH: 'SAWASDEE!', TR: 'MERHABA!', UZ: 'SALOM!', PE: '¡HOLA!', EC: '¡HOLA!', MY: 'HAI!', PK: 'SALAAM!', DZ: 'SALAM!', CA: 'HEY, EH!', AU: "G'DAY!", IN: 'NAMASTE!', VE: '¡EPA!', GB: 'HELLO!', DE: 'HALLO!', ES: '¡HOLA!', FR: 'BONJOUR!', IT: 'CIAO!', PL: 'CZEŚĆ!', CO: '¡QUIUBO!', NG: 'HOW FAR!', EG: 'AHLAN!', BD: 'KEMON ACHO!', MA: 'SALAM!', ZA: 'HOWZIT!' };
  const talk = {
    sacks: ['BOMBS AWAY!', 'HEADS UP!'], guided: ['LOCKED ON!', 'BOMBS AWAY!'], patch: ['PATCHING!', 'HOLD STILL!', 'ALMOST FIXED!'], loader: ['MORE AMMO!', 'LOADING!'],
    radar: ['INCOMING!', 'BEHIND US!'], scope: ['I SEE THEM!', 'SO MANY!'], armor: ['HOLD THE LINE!', 'ARMOR UP!'], sweeper: ['GET OFF!', 'SHOO!'], nets: ['GOTCHA!', 'CAUGHT ONE!'],
    rockets: ['ROCKETS!', 'DIRECT HIT!'], cannon: ['BOOM!', 'RELOAD!'], flares: ['LIGHT THEM UP!', 'CATCH!'], fire: ['TOO HOT?', 'BURN!'], drones: ['FLY, MATES!', 'GO GO GO!'],
    emp: ['ZAP!', 'CHARGING!'], targeting: ['TARGET LOCKED!', 'GOT A FIX!'], escort: ['JETS, GO!', 'ON YOUR LEFT!'], plasma: ['CHARGED!', 'FIRE!'], laser: ['ZAP!', 'SPIN IT UP!'],
  };
  const guns = ['GOT ONE!', 'SPLAT!', 'TOO MANY!', 'KEEP FIRING!', 'COVER ME!'];
  function bubble(text, x, y, alpha) {
    c.font = '1000 13px "Arial Black","DejaVu Sans",sans-serif';
    const w = c.measureText(text).width + 18;
    c.save();
    c.globalAlpha = alpha;
    box(x - w / 2, y - 24, w, 24, cream, 10, ink, 2.6);
    path([x - 5, y - 2, x, y + 8, x + 6, y - 2], cream, null);
    path([x - 5, y, x, y + 8, x + 6, y], null, ink, 2.4);
    label(text, x, y - 12, 13, ink, w - 8, null);
    c.restore();
  }
  // Two voices at a time, spoken by the crew member whose station is at work.
  function chatter(level, t, x, y) {
    const all = assault.crew.layout(level).all,
      top = (s) => [x + s.x - 10, y + s.y - (s.zone === 'belly' ? 4 : s.zone === 'tail' ? 32 : 58)];
    const fresh = assault.crew.fresh(level);
    if (t > 4 && t < 6.4) {
      fresh.forEach((s, i) => {
        const q = t - 4 - i * 0.35;
        if (q > 0) bubble(hello[s.code] || 'HELLO!', ...top(s), ease(q / 0.15) * (1 - ease((t - 6.2) / 0.2)));
      });
      return;
    }
    if (t < 6.9) return;
    const won = level.victory && t > level.sec - level.victory;
    const used = [];
    for (const lane of [0, 1]) {
      const beat = (t + lane * 1.15) / 2.3,
        k = Math.floor(beat),
        u = (beat - k) * 2.3;
      const s = all[Math.floor(random(k * 3 + lane * 17 + level.number) * all.length)];
      if (u > 1.7 || used.some((m) => Math.abs(m.x - s.x) < 95 && Math.abs(m.y - s.y) < 40)) continue;
      used.push(s);
      const lines = won ? ['WE DID IT!', 'YEAH!', 'WOOHOO!'] : talk[s.id] || guns;
      bubble(lines[Math.floor(random(k + lane * 5) * lines.length)], ...top(s), ease(u / 0.12) * (1 - ease((u - 1.5) / 0.2)));
    }
  }
  // Brackets and cables mark every new station while it is being assembled.
  function reveal(level, t, x, y) {
    if (t < 2.6 || t > 6.6) return;
    const a = ease((t - 2.6) / 0.3) * (1 - ease((t - 6.1) / 0.5));
    for (const s of assault.crew.fresh(level).length ? assault.crew.fresh(level) : assault.crew.extra(level)) {
      const cx = x + s.x,
        cy = y + s.y + (s.zone === 'belly' ? 26 : s.zone === 'tail' ? 0 : -26),
        r = 44 + 16 * (1 - ease((t - 2.6) / 0.5));
      c.save();
      c.globalAlpha = a;
      line(cx, -200, cx, cy - r, ink, 7);
      line(cx, -200, cx, cy - r, gold, 3);
      for (const i of [-1, 1]) for (const j of [-1, 1]) {
        path([cx + i * r, cy + j * r * 0.5, cx + i * r, cy + j * r, cx + i * r * 0.5, cy + j * r], null, ink, 8);
        path([cx + i * r, cy + j * r * 0.5, cx + i * r, cy + j * r, cx + i * r * 0.5, cy + j * r], null, gold, 4);
      }
      c.restore();
      const age = t - 3.15;
      if (age > 0 && age < 1.1)
        for (let i = 0; i < 16; i++) {
          const q = i * 0.393,
            d = 82 * (1 - Math.exp(-age * 4)) * (0.6 + 0.6 * random(i));
          c.globalAlpha = 1 - age / 1.1;
          start(cx + cos(q) * d, cy + sin(q) * d + 46 * age * age, age * 5 + i);
          box(-4, -4, 8, 8, [gold, '#ff5258', '#6effa3', '#5cdbff'][i % 4], 1, ink, 1.4);
          finish();
          c.globalAlpha = 1;
        }
    }
  }
  function hud(level, t, kills) {
    const count = level.crew.length,
      codes = level.add;
    const caption = level.upgrade.toUpperCase();
    box(15, 650, 366, 57, '#171d39ef', 9, '#8fc7ff', 3);
    box(15, 650, 65, 57, gold, 8);
    label('LEVEL', 47, 663, 12, ink, 60, null);
    label(level.number, 47, 690, 33);
    codes.forEach((code, i) => ball(code, 108 + i * 30, 668, 14));
    const x = 96 + codes.length * 30;
    label(caption, (x + 372) / 2, 669, 16, cream, 372 - x);
    label(count + ' / ' + film.crew.length + ' COUNTRIES', 185, 694, 14, '#a9d5ff');
    box(1090, 664, 176, 43, '#161b36ed', 8, '#8ce551', 2);
    label('KILLS', 1128, 687, 16, '#9ef271');
    label(kills.toLocaleString('en-US'), 1207, 687, 25);
    if (t < 0 || t > level.sec) return;
    if (level.changed && t < 4.2) {
      label('NEW FORM!', 640, 141, 60, '#aff8ff');
      label(forms[level.form].toUpperCase(), 640, 200, 28);
    } else if (t < 6.6) {
      const left = 226 + codes.length * 55;
      const manned = Boolean(graphic && level.assault);
      if (!manned) {
        line(640, 80, 640, 261, ink, 9);
        line(640, 80, 640, 261, gold, 4);
        box(592, 259, 96, 78, null, 9, gold, 5);
      }
      box(151, 18, 978, 79, '#1c203a', 12, gold, 3);
      box(151, 18, 69, 79, gold, 9);
      label('NEW', 185, 41, 16, ink, 53, null);
      label('+', 185, 73, 37);
      codes.forEach((code, i) => ball(code, 251 + i * 55, 55, 23));
      label('+ ' + caption, (left + 1116) / 2, 51, 33, cream, 1100 - left);
      if (manned && codes.length) {
        const part = (800 - (codes.length > 2 ? 60 : 160)) / codes.length;
        codes.forEach((code, i) => {
          const role = modules[(level.crew.length - codes.length + i) % modules.length].role,
            mx = (left + 1116) / 2 + (i - (codes.length - 1) / 2) * part;
          label(country(code), mx - 44, 80, 15, '#a5d0ff', part - 104);
          box(mx + 14 + min(58, country(code).length * 5), 70, 84, 20, roleColors[role], 9, ink, 2);
          label(role, mx + 56 + min(58, country(code).length * 5), 80, 12, cream, 76, null);
        });
      } else label(codes.map(country).join(' + ') || 'MAX LEVEL', (left + 1116) / 2, 80, 16, '#a5d0ff');
      if (!manned) confetti(t, 642, 303, 32, 107);
    } else if (level.rush && t > level.rush.at - 0.6 && t < level.rush.at + 2) {
      start(640, 149, 0.04, 1 + 0.05 * sin(t * 14));
      const text = String(level.rush.label || 'All-out attack!').toUpperCase().slice(0, 40), w = text.length * 30 + 60;
      box(-w / 2, -47, w, 94, ink, 12, gold, 4);
      box(-w / 2 + 8, -39, w - 16, 78, '#e2571b', 8, '#ffb35c', 3);
      label(text, 0, 0, 48, cream, w - 34);
      finish();
    } else if (t > level.sec - 4.3 && level.warning) {
      start(640, 149, -0.07, 1 + 0.03 * sin(t * 11));
      const w = Math.min(1070, level.warning.length * 27 + 48);
      box(-w / 2, -47, w, 94, ink, 12, cream, 3);
      box(-w / 2 + 8, -39, w - 16, 78, level.victory ? '#1d9a56' : '#ce123f', 8, level.victory ? '#7fe6a6' : '#ff6180', 3);
      label(level.warning.toUpperCase(), 0, 0, 46, cream, w - 34);
      finish();
    }
  }
  function endCard(t) {
    const level = film.levels.at(-1);
    const u = t / film.outro;
    scenery(level.sky, t + level.sec);
    const tour = clamp((u - 0.17) / 0.33),
      zoom = sin(PI * tour);
    start(640 + zoom * 480 * sin(tour * PI * 2), 341 + sin(t * 1.5) * 9, 0, 1 + zoom * 0.85);
    plane(level, t + level.sec, false);
    finish();
    if (u < 0.17) {
      confetti(t, 640, 271, 218, 673);
      label('WE SURVIVED!', 640, 157, 68, gold);
      label(
        film.kills.toLocaleString('en-US') + ' ZOMBIES  ·  ' + film.crew.length + ' COUNTRIES  ·  ONE PLANE',
        640,
        228,
        30,
      );
    } else if (u < 0.5) {
      label('THE FINAL ' + forms[level.form].toUpperCase(), 640, 639, 43, gold);
      label('BUILT BY ' + film.crew.length + ' COUNTRIES', 640, 682, 19);
    } else if (u < 0.75) {
      box(0, 0, width, height, '#10152ace');
      label(film.crew.length + ' COUNTRIES IN THIS VIDEO', 640, 75, 46, gold);
      const sorted = film.crew.slice().sort((a, b) => country(a).localeCompare(country(b)));
      sorted.forEach((code, i) => {
        const x = 51 + (i % 5) * 238,
          y = 134 + Math.floor(i / 5) * 99;
        box(x, y, 225, 88, '#191f3d', 10, '#90cafa', 3);
        ball(code, x + 53, y + 45, 30);
        label(country(code), x + 151, y + 45, 19, cream, 131);
      });
    } else {
      confetti(t, 640, 320, 250, 714);
      label('IS YOUR COUNTRY IN THIS VIDEO?', 640, 173, 50, gold);
      label('WHAT SHOULD WE BUILD NEXT?', 640, 358, 52);
      label('COMMENT BELOW!', 640, 532, 56, '#8df492');
    }
  }
  function showcase(level,t,beat) {
    if(!beat)return;
    const alpha=ease((t-beat.at)/.23)*(1-ease((t-beat.until+.23)/.23));
    c.save();c.globalAlpha=alpha;
    if(beat.kind==='crew'){
      const crew=level.crew.slice(0,5),w=Math.min(1150,232*crew.length), cell=w/crew.length;
      box(640-w/2,447,w,192,'#1b263bea',14,'#d6b38e',3);
      label('FLIGHT CREW',640,470,23,'#ffdfad',450,null);
      crew.forEach((code,i)=>{
        const x=640-w/2+(i+.5)*cell, role=level.storyboard.roles[code]??roleNames[i%5];
        box(x-cell*.44,488,cell*.88,137,'#29364bed',10,'#667a8e',1.5);
        graphic.crew(code,x,541,42,t,i,{roleName:role});
        label(role,x,605,31,'#fff3d4',cell*.82,null);
      });
    }else if(beat.label){
      box(368,78,544,49,'#21283bec',10,'#c8a283',2);
      label(beat.label,640,104,31,'#fff0d2',523,null);
    }
    c.restore();
  }
  function drawPatch(x,y,progress){
    box(x-16,y-10,32,20,'#788b84',3,'#303849',2.5);
    line(x-13,y-7,x+13,y-7,'#e6d098',2);
    for(let i=0;i<4;i++)if(progress>i*.24)oval(x-10+i*6,y,1.7,1.7,'#f3daa4');
  }
  function storyOnAircraft(level,t,beat){
    if(beat?.kind!=='rescue'&&beat?.kind!=='repair')return;
    const u=(t-beat.at)/(beat.until-beat.at), half=sizes[level.form]/2;
    const found=Object.fromEntries(seatList(level,t,hullHeight(level.form),half).map(p=>[p.code,p]));
    const crewAt=(p,x,y,size=17,contact=true)=>graphic.crew(p.code,x,y,size,t,p.i,{contact,roleName:level.storyboard.roles[p.code]});
    const lerp=(a,b,k)=>a+(b-a)*k,lead=found[beat.lead],sc=half/195;
    if(beat.kind==='rescue'){
      const guest=found[beat.guest], slide=ease(u/.20)*(1-ease((u-.76)/.24)),
        drop=ease((u-.08)/.26)*(1-ease((u-.51)/.29)),
        help=ease((u-.19)/.22)*(1-ease((u-.77)/.23));
      const [rx,ry]=beat.rail.map(n=>n*sc),[gx,gy]=beat.drop.map(n=>n*sc);
      const dx=lerp(guest.x,rx-27,slide)+(gx-rx+27)*drop,dy=lerp(guest.y,ry+31,slide)+(gy-ry-31)*drop;
      const mx=lerp(lead.x,rx,help),my=lerp(lead.y,ry+34,help)+25*sin(PI*help);
      if(drop>.025){
        c.save();c.globalAlpha=ease(drop*3);
        line(mx-9,my+7,dx+5,dy-6,'#403046',8);line(mx-9,my+7,dx+5,dy-6,'#ffdf9b',3.5);
        c.restore();
      }
      crewAt(lead,mx,my,17+help*2);
      crewAt(guest,dx,dy,17+drop*3,drop<.085);
    }else {
      const a=ease(u/.21)*(1-ease((u-.86)/.14));
      const [px,py]=beat.panel.map(n=>n*sc);
      const cx=lerp(lead.x,px-31,a),cy=lerp(lead.y,py+26,a);
      crewAt(lead,cx,cy,17+a*2);
      c.save();c.globalAlpha=a;
      const q=ease((u-.23)/.53);
      const tipX=px-10+q*19,tipY=py+4*sin(t*16);
      line(cx+11,cy+3,tipX,tipY,'#332c38',9);line(cx+11,cy+3,tipX,tipY,'#e9b97b',4.5);
      line(tipX-4,tipY+4,tipX+4,tipY-4,'#efe3ba',4.5);
      c.restore();
    }
  }
  // A black cut-out of an aircraft, painted once and reused: filtering every stroke stalls the intro.
  const shadows = new Map();
  function shadow(model) {
    if (!shadows.has(model)) {
      const sheet = document.createElement('canvas');
      sheet.width = canvas.width;
      sheet.height = canvas.height;
      renderer(sheet, film, flags, model);
      shadows.set(model, sheet);
    }
    return shadows.get(model);
  }
  if (shadowOf) {
    c.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    c.lineCap = 'round';
    c.lineJoin = 'round';
    start(640, 355, 0, 1.07);
    plane(shadowOf, 9, false);
    finish();
    c.globalCompositeOperation = 'source-in';
    box(0, 0, width, height, '#000');
    return null;
  }
  // Prepare both during loading so the first pass through the intro is smooth too.
  if (film.intro) for (const model of [film.levels.at(-1), film.levels[0]]) shadow(model);
  return (time) => {
    c.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    c.lineCap = 'round';
    c.lineJoin = 'round';
    if (film.outro && time >= film.duration - film.outro) {
      endCard(time - film.duration + film.outro);
      return;
    }
    let intro = time < film.intro;
    let level = film.active(time);
    if (intro) level = film.levels[Math.min(6, film.levels.length - 1)];
    let t = intro ? level.sec * 0.52 + time : time - level.at;
    if (!intro && t < 2) {
      title(level, t);
      return;
    }
    if (intro && time > film.intro * 0.66) {
      const finale = time < film.intro * 0.87;
      const model = finale ? film.levels.at(-1) : film.levels[0];
      scenery(model.sky, time);
      const drift = time - film.intro * (finale ? 0.66 : 0.87);
      c.drawImage(shadow(model), -24 + 18 * drift, 7 * sin(time * 2.4), width, height);
      label(finale ? 'LVL ' + model.number + ' ?' : 'COUNTRYBALL PLANE', 640, finale ? 58 : 134, 64, gold);
      return;
    }
    const clip = intro ? film.teaser.findLast((m) => m.from <= time) : null;
    if (clip) {
      intro = false;
      level = clip.level;
      t = clip.t + time - clip.from;
    }
    // One pose function drives the aircraft, its smoke and everything that holds on to it.
    const close = !intro && level.assault;
    const pose = (e) => {
      const roll = level.roll == null ? 0 : 2 * PI * ease((e - level.roll) / 1.9);
      const hold = close ? assault.pose(level, e) : { x: 0, y: 0, a: 0 };
      return {
        x: 640 + 42 * sin(e * 0.82) + 13 * sin(e * 2) + hold.x,
        y: 335 + 26 * sin(e * 1.45) + 21 * sin(e * 0.63) + hold.y,
        a: roll + 0.08 * sin(e * 1.6) + 0.06 * sin(e * 0.64) + hold.a,
      };
    };
    // Lean in while a new station is built, and once more in mid-battle to watch the crew work.
    let zoom = 1;
    if (close) {
      const peek = (from, to) => ease((t - from) / 0.8) * (1 - ease((t - to) / 0.8));
      const calm = (level.sec - level.victory) * 0.44;
      const clear = (level.roll == null || Math.abs(level.roll - calm - 2) > 6) && (!level.boss || level.bossAt > calm + 6);
      const lean = { crop: 0.62, fighter: 0.5, jet: 0.3, stealth: 0.2, fortress: 0.12 }[level.form];
      zoom += lean * Math.max(level.add.length ? peek(2.5, 6.1) : 0, clear ? 1.25 * peek(calm, calm + 5) : 0);
      const storm = level.rush ? ease((t - level.rush.at) / 1.2) * (1 - ease((t - level.rush.at - level.rush.sec) / 1.5)) : 0;
      zoom = Math.max(zoom, 1 + storm * 0.16);
      const at = pose(t), keep = (v, size) => Math.min(size - size / 2 / zoom, Math.max(size / 2 / zoom, v));
      c.save();
      c.scale(zoom, zoom);
      const kick = 2.4 * storm; // Gunfire rattles the camera during an all-out attack.
      c.translate(640 / zoom - keep(at.x, width) + kick * sin(t * 71), 360 / zoom - keep(at.y + 30, height) + kick * sin(t * 83 + 1));
    }
    scenery(level.sky, t);
    if (graphic) graphic.weather(t,level.sky);
    if (!intro && t < 6 && level.add.length) {
      const supplyX = -100 + ease((t - 1.5) / 2.2) * 437 - ease((t - 4.1) / 1.8) * 475;
      start(supplyX, 218 + sin(t * 3) * 8, 0, 0.57);
      path(
        [-140, -14, -151, -60, -120, -60, -97, -28, 93, -28, 125, -15, 125, 21, -90, 21, -140, 5],
        gradient(-45, 73, '#91965b', '#535a31'),
        ink,
        5,
      );
      box(-20, -22, 55, 44, '#282738', 4, ink, 4);
      line(-16, 15, 24, 15, gold, 5);
      box(122, -18, 16, 35, '#6b6b80', 4, ink, 4);
      oval(143, 0, 6, 5 + 45 * Math.abs(sin(t * 44)), '#9896a6', ink);
      label('SUPPLY', 78, 0, 16, cream, 76);
      for (const offset of [-96, 79]) {
        line(offset, 18, offset - 8, 41, ink, 6);
        oval(offset - 8, 43, 10, 10, ink);
      }
      finish();
    }
    const { x, y, a: angle } = intro
      ? { x: 661 + 27 * sin(time * 1.7), y: 347 + 14 * sin(time * 1.6), a: 0.035 * sin(time * 1.82) }
      : pose(t);
    const previous = film.levels[level.number - 2];
    const beat=intro?null:storyAt(level,t);
    const action=beat?.kind==='rescue'||beat?.kind==='repair';
    const effect=level.storyboard?.beats.some(b=>(b.kind==='rescue'||b.kind==='repair')&&t>=b.at-1&&t<=b.until+1);
    const focus=effect?Math.max(...level.storyboard.beats.filter(b=>b.kind==='rescue'||b.kind==='repair').map(b=>
      ease((t-b.at+1)/1.4)*(1-ease((t-b.until+.45)/1.45)))):0;
    const rescueZoom=.97*focus;
    if(rescueZoom>0){start(640,350,0,1+rescueZoom);c.translate(-640,-350);}
    const kills = close
      ? assault.back(level, previous, t, pose)
      : battle(level, t, x, y, angle);
    if (level.sky === 'fog') {
      const age = t % 2.4;
      const from = age < 1.2 ? 133 : 1166;
      const drift = from > 640 ? -1 : 1;
      const sec = age % 1.2;
      for (let j = 0; j < 24; j++) {
        const u = sec - j * 0.025;
        if (u < 0) continue;
        const dx = from + drift * u * 334,
          dy = 616 - u * 439 + u * u * 105;
        const size = 9 + j * 1.24;
        oval(dx, dy, size, size * 0.81, '#37374629');
        if (j === 0) halo(dx, dy, 17, '#fffcbeee');
      }
      for (let i = 0; i < 14; i++) {
        const age = (t * 0.9 + random(i)) % 1;
        const x = 180 + (i % 2) * 907 - 101 * age;
        const y = 177 + 328 * random(i + 57) - age * 115;
        for (let j = 0; j < 10; j++) {
          const d = age * 52 * random(i * 9 + j);
          oval(x + cos(j) * d, y + sin(j) * d, 4 * (1 - age), 5 * (1 - age), '#342733bb');
        }
      }
    }
    start(x,y,angle,level.changed ? 0.8 + 0.2 * ease(t - 2) : 1);
    plane(level, t, !(level.victory && t > level.sec - level.victory));
    if (close) assault.riding(level, t);
    if(action)storyOnAircraft(level,t,beat);
    finish();
    if (close) assault.front(level, t, pose);
    if (close) {
      reveal(level, t, x, y);
      chatter(level, t, x, y);
      c.restore();
    }
    if(rescueZoom>0)finish();
    if (!close && !level.storyboard && t > 6.7 && t % 5 < 1.65 && t < level.sec - 4.3) {
      const phrase = ['FIRE!', 'KEEP FIRING!', 'HOLD ON!', 'COVER ME!', 'RELOAD!'][Math.floor(t / 5) % 5];
      const w = phrase.length * 11 + 22;
      box(x - w / 2, y - 160, w, 34, cream, 13, ink, 3);
      path([x - 6, y - 128, x - 2, y - 116, x + 11, y - 128], cream);
      label(phrase, x, y - 142, 16, ink, w - 12, null);
    }
    if (!intro && !clip) hud(level, t, kills);
    if (close && !clip) assault.bossBar(level, t);
    if (clip && time - clip.from < 0.12) {
      c.globalAlpha = 0.85 * (1 - (time - clip.from) / 0.12);
      box(0, 0, width, height, cream);
      c.globalAlpha = 1;
    }
    if(beat)showcase(level,t,beat);
  };
}
