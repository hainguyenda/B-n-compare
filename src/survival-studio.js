// Shared by every Country Survival page: while the pictures load, the screen shows the cover and says what is going on.
(() => {
  const screen = document.querySelector('.screen'), play = document.querySelector('.play');
  if (!screen || !play || !play.disabled) return;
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
