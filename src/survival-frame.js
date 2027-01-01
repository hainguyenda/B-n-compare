// First script of every Country Survival page. The pages live inside one studio (survival-worlds.html): the menu stays, only the film under it changes.
//  - inside the studio: hide the page's own menu, and hand links to other pages over to the studio.
//  - opened by an old direct link: go to the studio with this page open.
// Left alone: pages used as a hidden drawing stage, ?solo=1, and test browsers (navigator.webdriver), so the tools in kho-do-hoa keep working.
(() => {
  const root = new URL('.', document.currentScript.src), page = (u) => u.pathname.slice(root.pathname.length).replace(/index\.html$/, '') + u.search;
  if (window.name === 'country-survival' && window !== parent) {
    document.documentElement.classList.add('in-studio');
    addEventListener('click', (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
      const u = new URL(a.href);
      if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search) || !u.pathname.startsWith(root.pathname)) return;
      e.preventDefault(); parent.CountrySurvival.go(page(u));
    });
    return;
  }
  const q = new URLSearchParams(location.search);
  if (window !== top || navigator.webdriver || ['solo', 'stage', 'feature'].some((k) => q.has(k))) return;
  location.replace(new URL('survival-worlds.html#' + page(location), root));
})();
