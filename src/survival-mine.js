// Deep Mine Fortress page: player, level list, JSON script, MP4 export and vertical Shorts.
(async () => {
  const $ = (id) => document.getElementById(id), view = $('film'), ctx = view.getContext('2d', { alpha: false });
  const fmt = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'), status = (m) => ($('status').textContent = m), note = (m) => ($('note').textContent = m);
  const SOUND = 'mine/am-thanh.m4a?v=3', KEY = 'deep-mine-fortress-script', audio = new Audio(SOUND);
  audio.preload = 'auto';
  let film, position = Math.max(0, +new URLSearchParams(location.search).get('t') || 0), busy = false, cancel = false, pcm;
  try { film = await makeMineFilm({ base: 'mine/' }); } catch (e) { $('summary').textContent = 'Không tải được hình: ' + e.message; return; }
  const DUR = film.dur, seek = $('seek'), steps = $('steps'), title = (L) => (L.num === '?' ? 'Mở đầu' : L === film.levels.at(-1) ? 'Màn kết' : L.num + ' · ' + L.title);
  seek.max = DUR; position = Math.min(position, DUR - .1);
  $('summary').textContent = fmt(DUR) + ' · 15 level · 25 quốc gia · 4 boss';
  const levelAt = (t) => [...film.levels].reverse().find((L) => t >= L.t) ?? film.levels[0];
  const list = () => { steps.replaceChildren(...film.levels.map((L) => { const b = document.createElement('button'), s = document.createElement('small'); b.textContent = title(L); s.textContent = fmt(L.t); b.append(s); if (L.boss) b.className = 'boss'; b.onclick = () => go(L.t + .02); return b; })); };
  const marks = () => { seek.value = position; $('clock').textContent = fmt(position) + ' / ' + fmt(DUR); const L = levelAt(position); [...steps.children].forEach((b, i) => b.setAttribute('aria-current', film.levels[i] === L)); };
  const paint = () => { film.draw(ctx, position); marks(); };
  const go = (t) => { position = Math.max(0, Math.min(DUR - .02, t)); if (player.playing) { player.seek(position); if ($('sound').checked) audio.currentTime = position; } paint(); };
  const size = (w) => { if (view.width !== w) { view.width = w; view.height = w * 9 / 16; } };
  const player = smoothPlayer({
    sound: () => ($('sound').checked && !audio.paused && !audio.seeking ? audio.currentTime : null), paint: (t) => { position = t; paint(); }, end: DUR - .02,
    steps: [[60, 1920], [60, 1280], [60, 960], [30, 1280], [30, 960]].map(([fps, w]) => ({ fps, w })), apply: (q) => size(q.w),
  });
  const play = () => { $('play').textContent = '❚❚ Dừng'; if ($('sound').checked) { audio.currentTime = position; audio.play().catch(() => {}); } player.start(position); };
  const pause = () => { player.stop(); audio.pause(); size(1920); paint(); $('play').textContent = '▶ Phát'; };
  player.onend = pause;
  $('play').onclick = () => (busy ? 0 : player.playing ? pause() : play());
  seek.oninput = () => go(+seek.value);
  $('sound').onchange = () => { if (!$('sound').checked) audio.pause(); else if (player.playing) { audio.currentTime = position; audio.play().catch(() => {}); } };
  $('full').onclick = () => view.requestFullscreen?.();
  addEventListener('keydown', (e) => { if (/TEXTAREA|SELECT|INPUT|BUTTON/.test(e.target.tagName)) return; if (e.code === 'Space') { e.preventDefault(); $('play').click(); } if (e.code === 'ArrowRight') go(position + 1 / 60); if (e.code === 'ArrowLeft') go(position - 1 / 60); });

  // Script JSON
  const text = () => JSON.stringify(film.getScript(), null, 2);
  const put = (json, save = true) => { film.setScript(json); $('code').value = text(); film.levels.forEach((L, i) => (L.title = film.getScript().levels[i].title)); list(); paint(); if (save) try { localStorage.setItem(KEY, text()); } catch {} };
  const attempt = (raw, ok) => { if (busy) return note('Đang xuất phim, đợi xuất xong hãy nạp.'); try { put(JSON.parse(raw)); note(ok); } catch (e) { note(e instanceof SyntaxError ? 'JSON sai cú pháp: ' + e.message : e.message); } };
  $('jsonApply').onclick = () => attempt($('code').value, 'Đã nạp kịch bản. Bấm Tải JSON để lưu ra file.');
  $('jsonSave').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text()], { type: 'application/json' })); a.download = 'Deep-Mine-Fortress.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); };
  $('jsonOpen').onclick = () => $('jsonFile').click();
  $('jsonFile').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (f.size > 500000) return note('File JSON phải dưới 500 KB.'); attempt(await f.text(), 'Đã mở ' + f.name + '.'); };
  $('jsonReset').onclick = () => { if (busy) return; film.resetScript(); try { localStorage.removeItem(KEY); } catch {} put(film.getScript(), false); note('Đã trả về kịch bản gốc.'); };
  $('code').value = text(); list();
  try { const old = localStorage.getItem(KEY); if (old) { put(JSON.parse(old), false); note('Đang dùng kịch bản đã sửa trên máy này.'); } } catch { film.resetScript(); }

  // Export
  const soundFrom = async (start, seconds) => {
    if (!pcm) { status('Đang chuẩn bị âm thanh…'); pcm = await new OfflineAudioContext(2, 48000, 48000).decodeAudioData(await (await fetch(SOUND)).arrayBuffer()); }
    const sr = pcm.sampleRate, off = Math.round(start * sr); let L = pcm.getChannelData(0), R = pcm.getChannelData(1);
    return { sampleRate: sr, length: Math.min(Math.round(seconds * sr), pcm.length - off), read(o, n, data, vol) { for (let i = 0; i < n; i++) { data[i] = (L[off + o + i] ?? 0) * vol; data[n + i] = (R[off + o + i] ?? 0) * vol; } }, release() { L = R = pcm = null; } };
  };
  const screen = (w, o) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = w * 9 / 16; const x = cv.getContext('2d', { alpha: false }); return { cv, draw: (t) => film.draw(x, t, o) }; };
  $('cancel').onclick = () => (cancel = true);
  $('export').onclick = async () => {
    if (busy) return; pause(); busy = true; cancel = false;
    const scope = $('scope').value, L = levelAt(position), start = scope === 'level' ? L.t : scope === 'clip' ? Math.min(position, DUR - 1) : 0, seconds = scope === 'level' ? L.dur : scope === 'clip' ? Math.min(25, DUR - start) : DUR;
    const fps = +$('fps').value, w = +$('res').value, bar = $('progress'), chk = () => { if (cancel) throw Error('Đã hủy xuất.'); };
    const name = 'Deep-Mine-Fortress-' + (scope === 'level' ? title(L).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-') : scope === 'clip' ? 'clip-' + Math.floor(start) + 's' : 'full') + '-' + w * 9 / 16 + 'p' + fps + '.mp4';
    let sink, closed = false, storing = false; $('export').disabled = $('jsonApply').disabled = true; $('cancel').hidden = false; bar.hidden = false; bar.value = 0;
    try {
      if (!window.VideoEncoder) throw Error('Cần Chrome hoặc Edge có hỗ trợ H.264.');
      if (seconds > 120 && window.showSaveFilePicker) { const h = await showSaveFilePicker({ suggestedName: name, types: [{ description: 'MP4', accept: { 'video/mp4': ['.mp4'] } }] }); chk(); sink = await h.createWritable(); }
      const track = $('sound').checked ? await soundFrom(start, seconds) : null, out = screen(w);
      const r = await window.renderSurvival({ cv: out.cv, FPS: fps, N: Math.round(seconds * fps), sink, chk, vol: 100, track, draw: (t) => out.draw(start + t), rescue: async () => { const f = await makeMineFilm({ base: 'mine/', cpu: 1 }); f.setScript(film.getScript()); const cv = Object.assign(document.createElement('canvas'), { width: out.cv.width, height: out.cv.height }), x = cv.getContext('2d', { alpha: false, willReadFrequently: true }); return { cv, draw: (t) => f.draw(x, start + t) }; }, prog: (v, m) => { bar.value = v; status(m + ' · ' + Math.round(v * 100) + '%'); } });
      chk();
      if (sink) { storing = true; status('Đang lưu file vào máy…'); await sink.close(); closed = true; } else { const a = document.createElement('a'); a.href = URL.createObjectURL(r.blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
      status('Đã xuất ' + name + ' · ' + ((r.size ?? r.blob.size) / 1048576).toFixed(1) + ' MB' + (r.warn || ''));
    } catch (e) { status(storing ? 'Phim đã dựng xong nhưng máy không cho lưu vào thư mục đã chọn (' + e.message + '). Hãy chọn thư mục Downloads trên máy, không chọn Google Drive hay OneDrive, rồi xuất lại.' : e.name === 'AbortError' ? 'Đã hủy xuất.' : e.name === 'QuotaExceededError' ? 'Ổ đĩa hết chỗ. Một tập cần trống khoảng 3 GB. Dọn bớt rồi xuất lại.' : e.message); }
    finally { if (sink && !closed) try { await sink.abort(); } catch {} $('cancel').hidden = true; bar.hidden = true; $('export').disabled = $('jsonApply').disabled = false; busy = false; paint(); }
  };
  $('play').disabled = $('export').disabled = $('jsonApply').disabled = false; paint();

  window.SurvivalTeaser?.mount({
    host: $('stage'),
    label: 'Teaser 11 giây · cắt từ đoạn mở đầu, không lộ trùm', sub: 'COUNTRY SURVIVAL · DEEP MINE', title: 'HOW DEEP CAN 25 COUNTRIES DIG?', file: 'Short-Deep-Mine-Fortress-Teaser',
    cuts: [
      { from: 0, joined: 1, to: 1.5, box: [680, 340, 660], box2: [670, 335, 640] },
      { from: 1.5, to: 2.9, box: [620, 380, 620], box2: [600, 370, 580] },
      { from: 2.95, to: 4.15, box: [500, 440, 560], box2: [620, 440, 560] },
      { from: 6, to: 7.3, box: [640, 360, 720] },
      { from: 7.9, to: 9.2, box: [640, 360, 720] },
      { from: 9.9, to: 11.2, box: [640, 360, 720] },
      { from: .05, joined: 1, to: 1.45, box: [700, 440, 600], box2: [690, 430, 560] },
    ],
    frame16(w) { pause(); return screen(w, { clean: true }); },
    track: (from, seconds) => soundFrom(from, seconds),
  });
  setTimeout(() => { if (!player.playing && !busy) paint(); }, 900);
})();
