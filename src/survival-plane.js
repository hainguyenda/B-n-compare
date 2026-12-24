import { prepare, loadFlags, renderer } from './plane-scene.js';
import { assaultSounds } from './plane-assault.js';
import { battleWaves, battleSounds } from './plane-sound.js';

const $ = (id) => document.getElementById(id);
const canvas = $('film'),
  code = $('code'),
  seek = $('seek');
const storageKey = 'country-survival.plane.v1';
const storageV2 = 'country-survival.plane.v2';
const activeStorage = 'country-survival.plane.active';
let loadedText = null, beforeDemo = null, demoLoading = false;
const returnButton = $('return-project');
const exitDemo = () => { beforeDemo = null; returnButton.hidden = true; };
const editorControls = document.querySelectorAll(
  'main button:not(#cancel), main select, main input, textarea',
);
const status = (message) => {
  $('status').textContent = message;
};
const notice = (message) => {
  $('notice').textContent = message;
};
const clock = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
let sample,
  film,
  draw,
  flags,
  score,
  position = 0,
  playing = false,
  started = 0;
let audio,
  scheduled = [],
  nextAudio = 0,
  raf,
  busy = false,
  cancel = false;

function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

// Share the same sample timeline between Web Audio and the streaming MP4 encoder.
function soundtrack(film) {
  const rate = 48000;
  function sound(seconds, sample) {
    return Float32Array.from({ length: Math.floor(seconds * rate) }, (_, i) => sample(i / rate, i));
  }
  const tone = (hz, t) => Math.sin(2 * Math.PI * hz * t);
  const noise = (i) => Math.sin(i * i * 3.79) * Math.sin(i * 8.45);
  const motor = sound(1, (t, i) => 0.018 * tone(61, t) + 0.011 * tone(123, t) + 0.012 * noise(i));
  const hit = sound(0.57, (t, i) => Math.exp(-8 * t) * (0.32 * noise(i) + 0.26 * tone(77 - 61 * t, t)));
  const boom = sound(1.1, (t, i) => Math.exp(-3.6 * t) * (0.34 * noise(i) * Math.exp(-5 * t) + 0.5 * tone(64 - 26 * t, t)));
  const shot = sound(0.14, (t, i) => Math.exp(-32 * t) * (0.22 * noise(i) + 0.08 * tone(470 - 1540 * t, t)));
  const chime = sound(0.72, (t) => 0.13 * Math.exp(-4 * t) * (tone(659, t) + tone(t < 0.18 ? 784 : 988, t)));
  const bass = [55, 55, 82.41, 65.41, 73.42, 73.42, 98, 82.41].map((hz) =>
    sound(
      0.45,
      (t) => 0.093 * Math.exp(-7 * t) * (tone(hz, t) + 0.43 * tone(hz * 3, t) + tone(115 - 230 * t, t)),
    ),
  );
  const events = [];
  function add(t, wave, gain = 1, pan = 0) {
    events.push({ at: Math.round(t * rate), wave, l: gain * Math.min(1, 1 - pan), r: gain * Math.min(1, 1 + pan) });
  }
  const loud = film.levels.some((l) => l.assault) ? battleWaves() : null;
  for (let i = 0; i < film.duration * 2; i++) add(i / 2, bass[i % 8]);
  for (const l of film.levels) {
    add(l.at, chime);
    add(l.at + 2, chime);
    if (l.assault) {
      battleSounds(l, loud, add);
    } else for (const h of l.hits) {
      add(l.at + h - 0.34, shot);
      add(l.at + h, hit);
    }
    if (l.boss) add(l.at + l.bossAt, hit);
    if (l.assault) for (const at of assaultSounds(l, film.levels[l.number - 2])) add(l.at + at, boom, 0.6);
  }
  if (film.outro) for (let i = 0; i < 4; i++) add(film.duration - film.outro + i * 0.26, chime);
  film.teaser.forEach((clip, i) => {
    const end = film.teaser[i + 1]?.from ?? film.intro * 0.66;
    battleSounds(clip.level, loud, add, { from: clip.t, to: clip.t + end - clip.from, shift: clip.from - clip.t });
    add(clip.from, loud.huge, 0.4);
  });
  if (film.teaser.length) for (const k of [0.66, 0.87]) add(film.intro * k, loud.huge, 0.6);
  events.sort((a, b) => a.at - b.at);
  const longest = Math.max(...events.map((e) => e.wave.length));
  function track(start, duration) {
    const offset = Math.round(start * rate);
    let cursor = 0;
    return {
      sampleRate: rate,
      length: Math.round(duration * rate),
      read(off, len, data, volume) {
        const first = offset + off;
        for (let i = 0; i < len; i++) data[i] = data[len + i] = motor[(first + i) % rate];
        while (cursor < events.length && events[cursor].at + longest <= first) cursor++;
        for (let j = cursor; j < events.length && events[j].at < first + len; j++) {
          const { at, wave, l, r } = events[j],
            delta = at - first;
          for (let i = Math.max(0, -delta); i < Math.min(wave.length, len - delta); i++) {
            data[delta + i] += wave[i] * l;
            data[len + delta + i] += wave[i] * r;
          }
        }
        // Soft limiting keeps crowded moments loud without harsh clipping.
        for (let i = 0; i < 2 * len; i++) data[i] = volume * Math.tanh(data[i] * 1.25);
      },
    };
  }
  return track;
}

function mute() {
  for (const node of scheduled) node.stop();
  scheduled = [];
}
function syncAudio() {
  if (!$('sound').checked || !audio) return;
  scheduled = scheduled.filter((node) => node.ends > audio.currentTime);
  if (nextAudio < position) nextAudio = position;
  while (nextAudio < Math.min(film.duration, position + 0.5)) {
    const seconds = Math.min(0.25, film.duration - nextAudio);
    const track = score(nextAudio, seconds);
    nextAudio += seconds;
    if (!track.length) break;
    const buffer = audio.createBuffer(2, track.length, track.sampleRate);
    const data = new Float32Array(track.length * 2);
    track.read(0, track.length, data, 0.85);
    buffer.copyToChannel(data.subarray(0, track.length), 0);
    buffer.copyToChannel(data.subarray(track.length), 1);
    const node = audio.createBufferSource();
    node.buffer = buffer;
    node.connect(audio.destination);
    node.ends = audio.currentTime + nextAudio - position;
    node.start(Math.max(audio.currentTime, node.ends - seconds));
    scheduled.push(node);
  }
}
function pause() {
  playing = false;
  cancelAnimationFrame(raf);
  mute();
  $('play').textContent = '▶ Phát';
}
function show(t) {
  position = Math.max(0, Math.min(t, film.duration));
  draw(position);
  const level = film.active(position);
  seek.value = position;
  $('clock').value = clock(position) + ' / ' + clock(film.duration);
  const index =
    position < film.intro
      ? 0
      : position >= film.duration - film.outro && film.outro
        ? film.levels.length + 1
        : level.number;
  $('chapter').textContent =
    index === 0 ? 'Mở đầu' : index > film.levels.length ? 'Tổng kết' : 'Cấp ' + index + ' · ' + level.upgrade;
  for (const step of $('steps').children)
    step.setAttribute('aria-current', String(+step.dataset.index === index));
}
function tick() {
  if (!playing) return;
  show((performance.now() - started) / 1000);
  if (position >= film.duration) return pause();
  syncAudio();
  raf = requestAnimationFrame(tick);
}
function play() {
  if (playing) return pause();
  if (position >= film.duration) position = 0;
  if ($('sound').checked) {
    audio ??= new AudioContext();
    audio.resume();
  }
  nextAudio = position;
  started = performance.now() - position * 1000;
  $('play').textContent = '❚❚ Dừng';
  playing = true;
  tick();
}
$('play').onclick = play;
$('sound').onchange = () => {
  if (playing) {
    pause();
    play();
  }
};
$('full').onclick = () =>
  canvas.requestFullscreen().catch(() => status('Trình duyệt chưa hỗ trợ toàn màn hình.'));
let carryOn = false;
seek.oninput = () => {
  if (playing) carryOn = true;
  pause();
  show(+seek.value);
};
seek.onchange = () => {
  if (carryOn) { carryOn = false; play(); }
};
function steps() {
  const nav = $('steps');
  nav.replaceChildren();
  function add(index, text, at, description, boss) {
    const b = document.createElement('button');
    b.textContent = text;
    b.dataset.index = index;
    b.title = clock(at) + ' · ' + description;
    const when = document.createElement('small');
    when.textContent = clock(at);
    b.append(when);
    if (boss) b.className = 'boss';
    b.onclick = () => {
      pause();
      show(at);
    };
    nav.append(b);
  }
  if (film.intro) add(0, 'Mở đầu', 0, 'Mở đầu');
  film.levels.forEach((l) => add(l.number, l.number + ' · ' + l.upgrade, l.at, l.upgrade, l.boss));
  if (film.outro) add(film.levels.length + 1, 'Màn kết', film.duration - film.outro, 'Tổng kết');
}
function lock(value) {
  busy = value;
  editorControls.forEach((el) => (el.disabled = value));
}
const sourceFrame = document.querySelector('#source iframe');
function openSource(id) {
  if (typeof id !== 'string' || !/^[-_a-zA-Z0-9]{10,128}$/.test(id)) throw Error('Kiểm tra mã tệp Drive.');
  $('animation').hidden = true;
  $('source').hidden = false;
  const base = 'https://drive.google.com/file/d/' + id;
  sourceFrame.src = base + '/preview';
  $('original').href = 'https://drive.usercontent.google.com/download?export=download&confirm=t&id=' + id;
  $('drive').href = base + '/view';
  $('chapter').textContent = 'Video nguồn · Google Drive';
  $('summary').textContent = '';
  notice('Bản gốc từ Drive. Quyền xem và tải do chủ tệp quản lý.');
}
async function load(text, { persist = true } = {}) {
  if (busy) return;
  lock(true);
  pause();
  status('');
  try {
    const data = JSON.parse(text);
    if (data?.version === 1 && data.world === 'plane' && data.source) {
      if (data.levels) throw Error('Chọn source để phát bản gốc hoặc levels để dựng cảnh.');
      openSource(data.source.driveId);
      code.value = loadedText = JSON.stringify(data, null, 2);
      if (persist) exitDemo();
      return true;
    }
    const script =
      data?.version === 1 && data.world === 'plane' && data.preset === 'sky-fortress' && !data.levels
        ? sample
        : data;
    const next = prepare(script);
    notice('Đang nạp quốc kỳ…');
    const images = await loadFlags(next.crew);
    film = next;
    flags = images;
    draw = renderer(canvas, film, flags);
    score = soundtrack(film);
    code.value = loadedText = JSON.stringify(script, null, 2);
    sourceFrame.removeAttribute('src');
    $('source').hidden = true;
    $('animation').hidden = false;
    $('summary').textContent =
      clock(film.duration) + ' · ' + film.levels.length + ' level · ' + film.crew.length + ' quốc gia · ' + film.levels.filter((l) => l.boss).length + ' boss';
    seek.max = film.duration;
    mountShort();
    steps();
    show(0);
    if (persist) {
      try {
        localStorage.setItem(script.version === 2 ? storageV2 : storageKey, code.value);
        localStorage.setItem(activeStorage, String(script.version));
        notice('');
      } catch {
        notice('Đã nạp. Hãy tải JSON để lưu lại.');
      }
      exitDemo();
    } else notice('Đã nạp. Mẫu thử không thay kịch bản đã lưu.');
    return true;
  } catch (error) {
    notice('Chưa nạp được. ' + error.message);
    return false;
  } finally {
    lock(false);
    if (!film) {
      for (const el of $('animation').querySelectorAll('button,select,input')) el.disabled = true;
    }
  }
}
$('sample').onclick = $('generate').onclick = () => load(JSON.stringify(sample));
async function openDemo(file) {
  if (busy || demoLoading) return;
  demoLoading = true;
  try {
    const response = await fetch(file);
    if (!response.ok) throw Error('Không tải được mẫu thử.');
    const snapshot = beforeDemo || { loaded: loadedText, draft: code.value, position };
    if (await load(await response.text(), { persist: false })) {
      beforeDemo = snapshot;
      returnButton.hidden = false;
    }
  } catch (error) {
    notice(error.message);
  } finally {
    demoLoading = false;
  }
}
$('visual-demo').onclick = () => openDemo('plane-visual-demo.json');
returnButton.onclick = async () => {
  const previous = beforeDemo;
  if (!previous || busy) return;
  if (await load(previous.loaded || JSON.stringify(sample), { persist: false })) {
    if (previous.draft) code.value = previous.draft;
    if (!$('animation').hidden) show(previous.position);
    exitDemo();
    notice('Đã quay lại kịch bản trước khi mở mẫu.');
  }
};
$('apply').onclick = () => load(code.value);
$('open').onclick = () => $('file').click();
$('file').onchange = async (event) => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  if (file.size > 1000000) return notice('Hãy chọn kịch bản JSON dưới 1 MB.');
  try {
    await load(await file.text());
  } catch (e) {
    notice(e.message);
  }
};
$('save').onclick = () => {
  try {
    const data = JSON.parse(code.value);
    download(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), 'may-bay.json');
  } catch (e) {
    notice(e.message);
  }
};
$('cancel').onclick = () => {
  cancel = true;
};
$('export').onclick = async () => {
  if (busy || !film) return;
  pause();
  lock(true);
  cancel = false;
  const scope = $('scope').value,
    level = film.active(position);
  const start = scope === 'level' ? level.at : scope === 'clip' ? Math.min(position, film.duration - 0.1) : 0;
  const seconds =
    scope === 'level' ? level.sec : scope === 'clip' ? Math.min(5, film.duration - start) : film.duration;
  const fps = parseInt($('fps').value),
    width = +$('res').value,
    progress = $('progress');
  const name = 'Zombie-Plane-' + (scope === 'level' ? 'LV' + level.number : scope) + '.mp4';
  let sink,
    closed = false;
  const chk = () => {
    if (cancel) throw Error('Đã hủy xuất.');
  };
  $('cancel').hidden = false;
  progress.hidden = false;
  progress.value = 0;
  status('Đang chuẩn bị…');
  try {
    if (!window.VideoEncoder) throw Error('Cần Chrome hoặc Edge có hỗ trợ H.264.');
    if (seconds > 120 && window.showSaveFilePicker) {
      const handle = await showSaveFilePicker({
        suggestedName: name,
        types: [{ description: 'MP4', accept: { 'video/mp4': ['.mp4'] } }],
      });
      chk();
      sink = await handle.createWritable();
    }
    const cv = document.createElement('canvas');
    cv.width = width;
    cv.height = (width * 9) / 16;
    const render = renderer(cv, film, flags);
    const result = await window.renderSurvival({
      cv,
      FPS: fps,
      N: Math.round(seconds * fps),
      sink,
      chk,
      vol: 85,
      track: $('sound').checked ? score(start, seconds) : null,
      draw: (time) => render(start + time),
      prog: (value, message) => {
        progress.value = value;
        status(message + ' · ' + Math.round(value * 100) + '%');
      },
    });
    chk();
    if (sink) {
      await sink.close();
      closed = true;
    } else download(result.blob, name);
    status(
      'Đã xuất ' +
        name +
        ' · ' +
        ((result.size ?? result.blob.size) / 1048576).toFixed(1) +
        ' MB' +
        (result.warn || ''),
    );
  } catch (e) {
    status(e.name === 'AbortError' ? 'Đã hủy xuất.' : e.message);
  } finally {
    if (sink && !closed)
      try {
        await sink.abort();
      } catch {}
    $('cancel').hidden = true;
    progress.hidden = true;
    lock(false);
  }
};

lock(true);
try {
  const [response, first] = await Promise.all([fetch('plane-battle.json'), fetch('plane-episode.json')]);
  if (!response.ok) throw Error('Không tải được mẫu Máy bay.');
  sample = await response.json();
  const legacy = first.ok ? JSON.stringify(await first.json()) : null;
  let saved;
  try {
    const last = localStorage.getItem(activeStorage) === '2' ? storageV2 : storageKey;
    saved = localStorage.getItem(last) || localStorage.getItem(storageKey);
    // An untouched copy of the first sample moves to the new battle. Edited scripts stay as they are.
    const earlier = structuredClone(sample);
    for (const l of earlier.levels) delete l.rush;
    [earlier.levels[10].sky, earlier.levels[12].sky] = [earlier.levels[12].sky, earlier.levels[10].sky];
    if (saved && [legacy, JSON.stringify(earlier)].includes(JSON.stringify(JSON.parse(saved)))) saved = null;
  } catch {}
  lock(false);
  await load(saved || JSON.stringify(sample));
} catch (error) {
  notice(error.message);
  lock(false);
  for (const el of $('animation').querySelectorAll('button,select,input')) el.disabled = true;
}

// Vertical Shorts: the plane preset is the level 14 finale, from the railgun to "WE SURVIVED!".
function mountShort() {
  if (mountShort.done || !window.SurvivalShort || film.duration < 805) return;
  mountShort.done = true;
  window.SurvivalShort.mount({
    host: $('export').closest('.pad'),
    presets: [
      {
        label: 'Máy bay · cấp 14 · trận cuối với khủng long bay',
        sub: 'COUNTRY SURVIVAL · THE PLANE',
        title: '25 COUNTRIES VS THE SKY DINOSAUR',
        from: 748.5,
        to: 804.5,
        file: 'Short-May-bay-cap14',
        cam: [[0, 650, 360, 1], [18, 650, 360, 1], [24, 660, 350, 1.08], [40, 660, 350, 1.08], [47, 650, 360, 1]],
      },
    ],
    frame16(w) {
      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = (w * 9) / 16;
      return { cv, draw: renderer(cv, film, flags) };
    },
    track: (from, seconds) => score(from, seconds),
  });
}
