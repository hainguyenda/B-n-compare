// Warship episode page: preview, level list, MP4 export and vertical Shorts of the finished film.
(async () => {
  const $ = (id) => document.getElementById(id);
  const view = $('film'), ctx = view.getContext('2d'), status = (m) => ($('status').textContent = m);
  const fmt = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  let film, position = 0, busy = false, cancel = false;
  const audio = new Audio('ship/am-thanh.m4a?v=4');
  audio.preload = 'auto';
  try {
    film = await makeShipFilm({ base: 'ship/', scale: 2 / 3 });
  } catch (e) {
    $('summary').textContent = 'Không tải được hình: ' + e.message;
    return;
  }
  const seek = $('seek');
  seek.max = film.DUR;
  $('summary').textContent = fmt(film.DUR) + ' · 14 level · 25 quốc gia · 4 boss';
  const intro = { n: 0, at: 0, sec: film.HT, t: 'Mở đầu' };
  const parts = [intro, ...film.LV];
  const levelAt = (t) => [...parts].reverse().find((L) => t >= L.at) ?? intro;
  const steps = $('steps');
  parts.forEach((L) => {
    const b = document.createElement('button');
    b.textContent = L === intro ? L.t : L.outro ? 'Màn kết' : L.n + ' · ' + L.t;
    const when = document.createElement('small'); when.textContent = fmt(L.at); b.append(when);
    if (L.boss) b.className = 'boss';
    b.onclick = () => go(L === intro || L.outro ? L.at : L.at + 3.2);
    steps.append(b);
  });
  const paint = () => {
    film.draw(position);
    ctx.drawImage(film.cv, 0, 0, view.width, view.height);
    seek.value = position;
    $('clock').textContent = fmt(position) + ' / ' + fmt(film.DUR);
    const L = levelAt(position);
    [...steps.children].forEach((b, i) => b.setAttribute('aria-current', parts[i] === L));
  };
  const go = (t) => {
    position = Math.max(0, Math.min(film.DUR - 0.01, t));
    if (player.playing) { player.seek(position); if ($('sound').checked) audio.currentTime = position; }
    paint();
  };
  const FULL = 2 / 3;
  const player = smoothPlayer({
    sound: () => ($('sound').checked && !audio.paused && !audio.seeking ? audio.currentTime : null),
    paint: (t) => { position = t; paint(); }, end: film.DUR - 0.02,
    steps: [{ fps: 60, k: FULL }, { fps: 60, k: .5 }, { fps: 60, k: .4 }, { fps: 30, k: FULL }, { fps: 30, k: .5 }, { fps: 30, k: .4 }],
    apply: (q) => film.resize(q.k),
  });
  const play = () => {
    $('play').textContent = '❚❚ Dừng';
    if ($('sound').checked) { audio.currentTime = position; audio.play().catch(() => {}); }
    player.start(position);
  };
  const pause = () => { player.stop(); audio.pause(); film.resize(FULL); paint(); $('play').textContent = '▶ Phát'; };
  player.onend = pause;
  $('play').onclick = () => (busy ? 0 : player.playing ? pause() : play());
  seek.oninput = () => go(+seek.value);
  $('sound').onchange = () => { if (!$('sound').checked) audio.pause(); else if (player.playing) { audio.currentTime = position; audio.play().catch(() => {}); } };
  $('full').onclick = () => view.requestFullscreen?.();
  $('play').disabled = $('export').disabled = false;
  paint();

  // Sound for export: decode once, then hand the exporter the slice it asks for.
  let pcm;
  const soundFrom = async (start, seconds) => {
    if (!pcm) {
      status('Đang chuẩn bị âm thanh…');
      const ac = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, 48000, 48000);
      pcm = await ac.decodeAudioData(await (await fetch('ship/am-thanh.m4a?v=4')).arrayBuffer());
    }
    const sr = pcm.sampleRate, off = Math.round(start * sr);
    let L = pcm.getChannelData(0), R = pcm.getChannelData(1);
    return {
      sampleRate: sr,
      length: Math.min(Math.round(seconds * sr), pcm.length - off),
      read(o, n, data, vol) { for (let i = 0; i < n; i++) { data[i] = (L[off + o + i] ?? 0) * vol; data[n + i] = (R[off + o + i] ?? 0) * vol; } },
      release() { L = R = pcm = null; }, // the whole film's sound is about 290 MB once decoded
    };
  };
  $('cancel').onclick = () => (cancel = true);
  $('export').onclick = async () => {
    if (busy) return;
    pause(); busy = true; cancel = false;
    const scope = $('scope').value, L = levelAt(position);
    const start = scope === 'level' ? L.at : scope === 'clip' ? Math.min(position, film.DUR - 1) : 0;
    const seconds = scope === 'level' ? L.sec : scope === 'clip' ? Math.min(15, film.DUR - start) : film.DUR;
    const fps = parseInt($('fps').value), scale = +$('res').value, progress = $('progress');
    const name = 'Warship-' + (scope === 'level' ? (L === intro ? 'Intro' : L.outro ? 'Ending' : 'LV' + L.n) : scope === 'clip' ? 'clip-' + Math.floor(start) + 's' : 'full') + (scale < 1 ? '-720p' : '') + '.mp4';
    const chk = () => { if (cancel) throw Error('Đã hủy xuất.'); };
    let sink, closed = false;
    $('export').disabled = true; $('cancel').hidden = false; progress.hidden = false; progress.value = 0;
    try {
      if (!window.VideoEncoder) throw Error('Cần Chrome hoặc Edge có hỗ trợ H.264.');
      if (seconds > 120 && window.showSaveFilePicker) {
        const handle = await showSaveFilePicker({ suggestedName: name, types: [{ description: 'MP4', accept: { 'video/mp4': ['.mp4'] } }] });
        chk(); sink = await handle.createWritable();
      }
      // One set of pictures does both jobs: the preview film is only redrawn at the export size.
      const out = film; film.resize(Math.abs(scale - FULL) < 1e-3 ? FULL : scale);
      const track = $('sound').checked ? await soundFrom(start, seconds) : null;
      const result = await window.renderSurvival({
        cv: out.cv, FPS: fps, N: Math.round(seconds * fps), sink, chk, vol: 100, track,
        draw: (t) => out.draw(start + t),
        rescue: async () => { const f = await makeShipFilm({ base: 'ship/', scale: out.scale, cpu: 1 }); return { cv: f.cv, draw: (t) => f.draw(start + t) }; },
        prog: (v, m) => { progress.value = v; status(m + ' · ' + Math.round(v * 100) + '%'); },
      });
      chk();
      if (sink) { await sink.close(); closed = true; }
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(result.blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
      status('Đã xuất ' + name + ' · ' + ((result.size ?? result.blob.size) / 1048576).toFixed(1) + ' MB' + (result.warn || ''));
    } catch (e) {
      status(e.name === 'AbortError' ? 'Đã hủy xuất.' : e.message);
    } finally {
      if (sink && !closed) try { await sink.abort(); } catch {}
      $('cancel').hidden = true; progress.hidden = true; $('export').disabled = false; busy = false; film.resize(FULL); paint();
    }
  };

  // Vertical teaser cut from the opening.
  if (window.SurvivalTeaser) {
    const plain = (f) => (t) => f.draw(t, { short: 1 });
    window.SurvivalTeaser.mount({
      host: $('export').closest('section'),
      label: 'Teaser 11 giây · cắt từ đoạn mở đầu, không lộ trùm', sub: 'COUNTRY SURVIVAL · THE WARSHIP', title: 'SOMETHING HAS OUR SHIP!', file: 'Short-Ship-Teaser',
      cuts: [
        { from: 0, joined: 1, to: 2.1, box: [720, 300, 560] },
        { from: 2.1, to: 4.267, box: [735, 415, 540] },
        { from: 4.267, to: 5.467, box: [640, 360, 720] },
        { from: 6.3, to: 7.5, box: [640, 360, 720] },
        { from: 8.3, to: 9.5, box: [640, 360, 720] },
        { from: 10.634, to: 12.1, box: [640, 490, 680] },
      ],
      frame16(w) {
        pause();
        film.resize(w <= 1280 ? FULL : Math.min(1, w / 1920));
        return { cv: film.cv, draw: plain(film) };
      },
      track: (from, seconds) => soundFrom(from, seconds),
    });
  }
})();
