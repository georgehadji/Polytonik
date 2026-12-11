// POLYTONIK — the page works without this file; it adds the live demo, the work filter and entrances.
(() => {
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // Theme: dark by default; the choice is kept in localStorage (the head script applies it before paint).
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const syncTheme = () => {
    const light = root.dataset.theme === 'light';
    toggle?.setAttribute('aria-pressed', String(light));
    themeColor?.setAttribute('content', light ? '#ece7dc' : '#111111');
  };
  syncTheme();
  const flip = () => {
    if (root.dataset.theme === 'light') delete root.dataset.theme; else root.dataset.theme = 'light';
    try { localStorage.setItem('theme', root.dataset.theme || 'dark'); } catch {}
    syncTheme();
  };
  toggle?.addEventListener('click', () => {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return flip();
    // The new theme spreads out in a circle from the button.
    const r = toggle.getBoundingClientRect();
    root.style.setProperty('--vx', `${r.left + r.width / 2}px`);
    root.style.setProperty('--vy', `${r.top + r.height / 2}px`);
    root.classList.add('theming');
    document.startViewTransition(flip).finished.finally(() => root.classList.remove('theming'));
  });
  // Another tab changed the theme: follow it.
  addEventListener('storage', (e) => {
    if (e.key !== 'theme') return;
    if (e.newValue === 'light') root.dataset.theme = 'light'; else delete root.dataset.theme;
    syncTheme();
  });

  // Entrances: each part of a section rises once as it enters.
  const reveal = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    reveal.forEach((el) => io.observe(el));
  } else reveal.forEach((el) => el.classList.add('is-in'));

  const clamp = (v) => Math.min(1, Math.max(0, v));
  // First reads wait until the page has painted, so they do not force an early layout.
  const after = (f) => requestAnimationFrame(() => setTimeout(f));

  // The story: the part crossing the middle of the screen picks the panel and lights its mark.
  // Pinned (wide screens): the empty track blocks carry the scroll. Flow (phones, keyboard, reduced motion):
  // the panels themselves. --a (arrival, 0 to 1) draws the lit mark in; --k (0 to 1 through the block) moves the picture.
  const pin = document.querySelector('.pin');
  const blocks = $$('[data-track]');
  const steps = $$('.step[data-step]');
  if (pin && steps.length) {
    let queued = false;
    const pick = () => {
      queued = false;
      const mid = innerHeight / 2;
      const pinned = blocks.length > 0 && blocks[0].offsetHeight > 0;
      let on = 'all', a = 1, k = 0;
      for (const b of pinned ? blocks : steps) {
        const r = b.getBoundingClientRect();
        if (r.top >= mid) continue;
        on = b.dataset.track || b.dataset.step;
        k = clamp((mid - r.top) / r.height);
        a = clamp((mid - r.top) / Math.min(r.height * 0.4, innerHeight * 0.3));
      }
      pin.dataset.on = on;
      pin.style.setProperty('--a', a.toFixed(3));
      pin.style.setProperty('--k', k.toFixed(3));
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(pick); } }, { passive: true });
    addEventListener('resize', pick);
    // Keyboard visitors get the panels in normal flow, so every link and control is reachable.
    addEventListener('keydown', (e) => { if (e.key === 'Tab') document.documentElement.classList.add('kbd'); });
    // Screen readers can move focus into a panel without Tab; give them the flow layout too.
    // A mouse click also focuses a link, and unpinning then would move the button from under the pointer, so only keyboard-style focus counts.
    pin.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) document.documentElement.classList.add('kbd'); });
    after(pick);
  }

  // Progress rail: a map of the page, not a second scrollbar. The four marks sit at even steps; the line
  // fills between them in proportion to the scroll between their panels, and each mark lights up once passed.
  const rail = document.querySelector('.rail');
  if (rail) {
    const fill = rail.querySelector('.fill');
    const rms = $$('.rm', rail);
    let at = [];
    const measure = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const pinned = blocks.length > 0 && blocks[0].offsetHeight > 0;
      at = rms.map((m) => {
        const el = document.querySelector(pinned ? `[data-track="${m.dataset.a}"]` : `.step[data-step="${m.dataset.a}"]`);
        const y = el ? el.getBoundingClientRect().top + scrollY - innerHeight / 2 : 0;
        return Math.min(y, max);
      });
      draw();
    };
    const draw = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      // Waypoints: page top, the four panels, page end, spread evenly along the rail.
      const pts = [0, ...at, max];
      let i = 0;
      while (i < pts.length - 2 && scrollY >= pts[i + 1]) i++;
      const p = (i + clamp((scrollY - pts[i]) / Math.max(1, pts[i + 1] - pts[i]))) / (pts.length - 1);
      fill.style.setProperty('--p', p.toFixed(4));
      rms.forEach((m, i) => m.classList.toggle('on', scrollY >= at[i]));
    };
    let q = false;
    addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; draw(); }); } }, { passive: true });
    addEventListener('resize', measure);
    addEventListener('load', measure);
    // The keyboard layout changes the page length; measure again when it switches.
    new MutationObserver(measure).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    after(measure);
  }

  // The reel. Pinned (wide screens): vertical scroll slides the row sideways, and the card nearest the
  // focus line is full size. Flow: a row the visitor swipes. Cards leave at the window's edge, never under the heading.
  const reel = document.querySelector('[data-reel]');
  if (reel) {
    const track = reel.querySelector('.reel-track');
    const cards = $$('.reel-card', reel);
    let queued = false;
    const run = () => {
      queued = false;
      const pinned = reel.offsetHeight > innerHeight * 1.5;
      const vw = innerWidth;
      const win = track.parentElement.getBoundingClientRect();
      let k = 0.5;
      if (pinned) {
        const r = reel.getBoundingClientRect();
        const p = clamp(-r.top / (r.height - innerHeight));
        k = clamp((p - 0.04) / 0.92);
        const travel = Math.max(0, track.scrollWidth - win.width);
        track.style.transform = `translate3d(${(-k * travel).toFixed(1)}px, 0, 0)`;
      } else track.style.transform = '';
      // The focus line travels with the row, so the first and the last card each come to full size.
      const focus = win.left + win.width * (0.2 + 0.6 * k);
      const rects = cards.map((c) => c.getBoundingClientRect()); // read everything, then write
      rects.forEach((r, i) => {
        const off = (r.left + r.width / 2 - focus) / vw;
        const d = pinned ? clamp(Math.abs(off) * 1.6) : 0;
        cards[i].style.opacity = pinned ? String(1 - d * 0.55) : '';
        cards[i].style.transform = pinned ? `scale(${(1 - d * 0.07).toFixed(3)})` : '';
      });
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
    addEventListener('scroll', ask, { passive: true });
    track.addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    after(run);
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

  // Tabbed panels (AI apps, research): tabs swap the picture, description and links.
  for (const box of $$('[data-tabs]')) for (const tab of $$('[data-ptab]', box)) tab.addEventListener('click', () => {
    const step = box.closest('.step');
    for (const t of $$('[data-ptab]', box)) t.setAttribute('aria-pressed', String(t === tab));
    for (const el of $$('[data-pane]', step)) el.hidden = el.dataset.pane !== tab.dataset.ptab;
  });

  // Work index: filter by area mark, preview the hovered project.
  const work = document.getElementById('work');
  if (work) {
    const img = document.getElementById('work-img');
    const cap = document.getElementById('work-cap');
    const status = work.querySelector('[data-shown]');
    const filter = (area) => {
      for (const b of $$('.filters button', work)) b.setAttribute('aria-pressed', String(b.dataset.area === area));
      let prev = null, k = 0;
      for (const li of $$('.rows li', work)) {
        li.hidden = area !== 'all' && li.dataset.area !== area;
        li.classList.remove('in');
        if (!li.hidden) {
          li.classList.toggle('grp', prev !== null && prev !== li.dataset.area); prev = li.dataset.area;
          li.style.setProperty('--k', k++); void li.offsetWidth; li.classList.add('in');
        }
      }
      // Tell screen readers how many projects the filter left.
      if (status) status.textContent = status.dataset.shown.replace('{n}', $$('.rows li:not([hidden])', work).length);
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

  // Page transitions: the clicked project's picture becomes the next page's hero (where the browser supports it).
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href*="/work/"]');
    if (!a) return;
    const shown = document.getElementById('work-img');
    const pic = a.querySelector('img') || (shown && a.dataset.img === shown.getAttribute('src') ? shown : null);
    if (!pic) return;
    for (const h of $$('.p-hero img')) h.style.viewTransitionName = 'none';
    pic.style.viewTransitionName = 'shot';
  });
  // Coming back with the back button, clear the names so the next click starts clean.
  addEventListener('pageshow', () => { for (const el of $$('img[style*="view-transition-name"]')) el.style.viewTransitionName = ''; });
})();
