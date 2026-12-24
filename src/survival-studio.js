// Shared by every Country Survival page: full screen with controls, and the waiting screen.
(() => {
  const screen = document.querySelector('.screen'), play = document.querySelector('.play');
  if (!screen || !play) return;

  // Full screen: the whole player (picture + controls), not the bare picture, so the time bar keeps working.
  const player = document.querySelector('.player'), full = document.getElementById('full'), bar = player?.querySelector('.bar');
  if (player && full && bar) {
    const name = full.textContent; let idle = 0;
    const big = () => player.classList.contains('big');
    const wake = () => { player.classList.remove('idle'); clearTimeout(idle); if (big()) idle = setTimeout(() => player.classList.add('idle'), 2600); };
    const set = (on) => { player.classList.toggle('big', on); full.textContent = on ? 'Thu nhỏ' : name; wake(); };
    const toggle = () => {
      if (document.fullscreenElement) return document.exitFullscreen();
      if (big()) return set(false);
      if (!player.requestFullscreen) return set(true); // iPhone: fill the window instead
      player.requestFullscreen().catch(() => set(true));
    };
    document.addEventListener('fullscreenchange', () => set(document.fullscreenElement === player));
    full.addEventListener('click', (e) => { e.stopImmediatePropagation(); toggle(); }, true);
    const move = (s) => { bar.value = +bar.value + s; for (const k of ['input', 'change']) bar.dispatchEvent(new Event(k, { bubbles: true })); };
    for (const k of ['pointermove', 'pointerdown', 'touchstart']) player.addEventListener(k, wake, { passive: true });
    screen.addEventListener('click', (e) => { if (big() && !e.target.closest('button')) { e.stopPropagation(); play.click(); } }, true);
    screen.addEventListener('dblclick', () => toggle());
    addEventListener('keydown', (e) => {
      if (!big()) return;
      const act = { ArrowLeft: () => move(-5), ArrowRight: () => move(5), Space: () => play.click(), Escape: () => !document.fullscreenElement && set(false) }[e.code];
      if (!act) return;
      if (e.code !== 'Escape') e.preventDefault();
      e.stopImmediatePropagation(); wake(); act();
    }, true);
  }
  if (!play.disabled) return;

  // While the pictures load, the screen shows the cover and says what is going on.
  const box = document.createElement('div'), line = document.createElement('b'), more = document.createElement('small'), t0 = Date.now();
  box.className = 'wait'; box.setAttribute('role', 'status');
  box.append(document.createElement('i'), line, more);
  line.textContent = 'Đang tải hình…';
  screen.classList.add('loading'); screen.append(box);
  const bad = () => ['summary', 'status', 'notice'].map((id) => document.getElementById(id)?.textContent ?? '').find((s) => /^(Không tải|Không phát|Chưa nạp)/.test(s));
  const again = () => {
    if (box.querySelector('button')) return;
    const b = document.createElement('button'); b.textContent = 'Tải lại trang'; b.onclick = () => location.reload(); box.append(b);
  };
  const done = () => { clearInterval(timer); watch.disconnect(); box.remove(); screen.classList.remove('loading'); };
  const watch = new MutationObserver(() => { if (!play.disabled) done(); });
  watch.observe(play, { attributes: true, attributeFilter: ['disabled'] });
  const timer = setInterval(() => {
    if (!play.disabled) return done();
    const s = Math.round((Date.now() - t0) / 1000), e = bad();
    if (e) { box.classList.add('bad'); line.textContent = 'Tập này chưa mở được'; more.textContent = e; return again(); }
    line.textContent = 'Đang tải hình… ' + s + ' giây';
    if (s >= 15) { more.textContent = 'Lâu hơn bình thường: mạng chậm, hoặc máy đang xuất phim ở tab khác. Đợi thêm hoặc tải lại.'; again(); }
  }, 500);
})();
