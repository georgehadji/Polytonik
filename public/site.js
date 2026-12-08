// POLYTONIK — the page works without this file; it adds the live demo, the work filter and entrances.
(() => {
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // Entrances: each part of a section rises once as it enters.
  const reveal = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    reveal.forEach((el) => io.observe(el));
  } else reveal.forEach((el) => el.classList.add('is-in'));

  // Pinned story: the track block crossing the middle of the screen picks the panel and lights its mark.
  // Keyboard focus inside a panel shows that panel too.
  const pin = document.querySelector('.pin');
  const blocks = $$('[data-track]');
  if (pin && blocks.length) {
    let queued = false;
    const pick = () => {
      queued = false;
      const mid = innerHeight / 2;
      let on = 'all';
      for (const b of blocks) if (b.getBoundingClientRect().top < mid) on = b.dataset.track;
      pin.dataset.on = on;
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(pick); } }, { passive: true });
    // Keyboard visitors get the panels in normal flow, so every link and control is reachable.
    addEventListener('keydown', (e) => { if (e.key === 'Tab') document.documentElement.classList.add('kbd'); });
    // Screen readers can move focus into a panel without Tab; give them the flow layout too.
    pin.addEventListener('focusin', () => document.documentElement.classList.add('kbd'));
    pick();
  }

  // Polytone demo: switch passage, switch monotonic / polytonic.
  const demo = document.getElementById('polytone');
  if (demo) {
    let mode = 'poly';
    const show = () => {
      const p = demo.querySelector('.passage:not([hidden]) .greek');
      if (!p) return;
      for (const w of $$('.w', p)) w.textContent = w.dataset[mode];
      p.classList.remove('morph'); void p.offsetWidth; p.classList.add('morph');
    };
    for (const tab of $$('[data-tab]', demo)) tab.addEventListener('click', () => {
      for (const t of $$('[data-tab]', demo)) t.setAttribute('aria-pressed', String(t === tab));
      for (const p of $$('.passage', demo)) p.hidden = p.dataset.passage !== tab.dataset.tab;
      show();
    });
    for (const b of $$('[data-show]', demo)) b.addEventListener('click', () => {
      mode = b.dataset.show;
      for (const x of $$('[data-show]', demo)) x.setAttribute('aria-pressed', String(x === b));
      show();
    });
  }

  // Work index: filter by area mark, preview the hovered project.
  const work = document.getElementById('work');
  if (work) {
    const img = document.getElementById('work-img');
    const cap = document.getElementById('work-cap');
    const filter = (area) => {
      for (const b of $$('.filters button', work)) b.setAttribute('aria-pressed', String(b.dataset.area === area));
      let prev = null;
      for (const li of $$('.rows li', work)) {
        li.hidden = area !== 'all' && li.dataset.area !== area;
        if (!li.hidden) { li.classList.toggle('grp', prev !== null && prev !== li.dataset.area); prev = li.dataset.area; }
      }
    };
    for (const b of $$('.filters button', work)) b.addEventListener('click', () => filter(b.dataset.area));
    const q = new URLSearchParams(location.search).get('area');
    if (q && work.querySelector(`.filters [data-area="${q}"]`)) filter(q);
    const preview = (a) => {
      if (img.getAttribute('src') === a.dataset.img) return;
      img.style.opacity = '0';
      const next = new Image();
      next.src = a.dataset.img;
      next.decode().catch(() => {}).finally(() => {
        img.src = a.dataset.img; img.alt = a.dataset.alt; cap.textContent = a.dataset.title; img.style.opacity = '1';
      });
    };
    for (const a of $$('.rows a', work)) { a.addEventListener('mouseenter', () => preview(a)); a.addEventListener('focus', () => preview(a)); }
  }
})();
