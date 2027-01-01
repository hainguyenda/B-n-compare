// The one Country Survival screen. The address after # says what is open: #ship, #moon?t=120, #episode?world=city; nothing = all worlds.
(() => {
  const list = window.SURVIVAL_WORLDS, view = document.getElementById('view'), all = document.getElementById('all'), menu = document.querySelector('[data-world-nav]');
  const pages = { ...Object.fromEntries(list.map((w) => [w.id, w.link])), episode: 'survival-episode.html', 'city-full': 'city-blackout.html', 'city-story': 'survival-city-story.html' };
  const home = { 'city-full': 'city', 'city-story': 'city' }, name = document.title;
  const back = document.createElement('a'); back.className = 'back'; back.href = './'; back.textContent = '← Bản Đồ Studio'; menu.prepend(back);
  let frame = null, open = null, byMouse = false;

  // "ship", "moon?t=3" or an old file name such as "survival-moon.html?t=3" -> { id, src, hash }
  function find(text) {
    const cut = text.indexOf('?'), path = cut < 0 ? text : text.slice(0, cut), query = cut < 0 ? '' : text.slice(cut);
    const id = pages[path] ? path : Object.keys(pages).find((k) => pages[k].split('?')[0] === path);
    if (!id) return null;
    const [file, own] = pages[id].split('?');
    if (own && !query && id !== path) return { id, src: file, hash: id + '?' }; // survival.html alone is the old script, not episode 71
    return query && query !== '?' + own ? { id, src: file + query, hash: id + query } : { id, src: pages[id], hash: id };
  }
  const doc = () => { try { return frame?.contentDocument } catch { return null } };
  // Every page shows its progress bar only while it writes an MP4.
  const exporting = () => [...doc()?.querySelectorAll('progress') ?? []].some((p) => !p.hidden);
  const now = () => { try { return decodeURIComponent(location.hash.slice(1)) } catch { return '' } };

  function mark(id) {
    const on = home[id] ?? id;
    for (const a of menu.querySelectorAll('a')) {
      if (a.dataset.id === on) { a.setAttribute('aria-current', 'page'); const r = a.closest('.survival-season') ?? menu; if (r.scrollWidth > r.clientWidth) r.scrollLeft = a.offsetLeft - r.offsetLeft - r.clientWidth / 2 + a.offsetWidth / 2; }
      else a.removeAttribute('aria-current');
    }
    menu.querySelector('[data-id=episode]').href = '#episode' + (['city', 'desert', 'snow'].includes(on) ? '?world=' + on : '');
  }
  function show() {
    const to = find(now());
    if ((to?.hash ?? '') === (open ?? '') && open !== null) { if (!to) scroll(); return; }
    if (exporting() && !confirm('Đang xuất phim. Chuyển sang tập khác là mất phần đã xuất. Vẫn chuyển?')) { history.replaceState(null, '', '#' + open); return; }
    frame?.remove(); frame = null;
    open = to?.hash ?? '';
    all.hidden = !!to; view.hidden = !to; mark(to ? to.id : 'all');
    if (!to) { document.title = name; scroll(); return; }
    if (now() !== to.hash) history.replaceState(null, '', '#' + to.hash);
    // A new frame each time: the film before it stops and frees its memory, and Back goes one film back, not one frame.
    const f = document.createElement('iframe'), mouse = byMouse; byMouse = false;
    f.name = 'country-survival'; f.allow = 'fullscreen; autoplay'; f.allowFullscreen = true; f.src = to.src; f.title = list.find((w) => w.id === to.id)?.short ?? 'Country Survival';
    f.addEventListener('load', () => { if (f !== frame) return; document.title = doc()?.title || name; f.title = document.title; if (mouse) f.contentWindow.focus(); });
    frame = f; view.append(f);
  }
  function scroll() { const part = now() === 'mua-2' && document.getElementById('mua-2'); if (part) part.scrollIntoView(); }

  window.CountrySurvival = { go(page) { const to = find(page); location.hash = to ? to.hash : ''; } };
  menu.addEventListener('click', (e) => { byMouse = e.detail > 0; });
  addEventListener('hashchange', show);
  addEventListener('beforeunload', (e) => { if (exporting()) { e.preventDefault(); e.returnValue = ''; } });
  show();
})();
