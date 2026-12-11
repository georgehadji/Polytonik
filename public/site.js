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

  // Hero: pointing at (or tabbing to) a kind of work shows a real project of that kind.
  // On its own it turns to the next kind every few seconds; pointing or focus holds it.
  const kinds = $$('[data-kind]');
  if (kinds.length) {
    const list = kinds[0].closest('ul');
    const mark = $$('.mark', list)[0];
    let at = 0, wait;
    // The marker travels to the lit name; its fill keeps the time (3.5s) and restarts on every change.
    const place = (instant) => {
      const a = kinds[at];
      mark.classList.toggle('still', instant);
      mark.style.setProperty('--y', `${a.offsetTop}px`);
      mark.style.setProperty('--h', `${a.offsetHeight}px`);
      mark.classList.remove('tick'); void mark.offsetWidth; mark.classList.add('tick');
    };
    const picture = () => {
      for (const img of $$('[data-kind-img]')) img.classList.toggle('on', img.dataset.kindImg === kinds[at].dataset.kind);
    };
    const light = (n, instant = false) => {
      at = n;
      kinds.forEach((x, i) => x.classList.toggle('on', i === n));
      place(instant);
    };
    // The name lights at once; the picture follows only once the pointer rests (~90ms),
    // so sweeping down the list does not flash every picture on the way.
    kinds.forEach((a, i) => {
      a.addEventListener('mouseenter', () => { list.classList.add('hold'); light(i); clearTimeout(wait); wait = setTimeout(picture, 90); });
      a.addEventListener('focus', () => { list.classList.add('hold'); light(i); picture(); });
    });
    const release = () => { list.classList.remove('hold'); clearTimeout(wait); picture(); place(false); };
    list.addEventListener('mouseleave', release);
    list.addEventListener('focusout', release);
    light(0, true);
    addEventListener('resize', () => place(true));
    document.fonts?.ready.then(() => place(true));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      list.classList.add('run');
      list.addEventListener('animationend', () => {
        if (list.classList.contains('hold') || document.hidden) return place(false);
        light((at + 1) % kinds.length); picture();
      });
    }
  }

  // Tabbed panels (apps, AI apps, websites, research): tabs swap the picture, description and links.
  // On their own they turn to the next tab every few seconds; pointing at or focusing the panel holds them, a click stops them.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const box of $$('[data-tabs]')) {
    const step = box.closest('.step');
    const tabs = $$('[data-ptab]', box);
    const list = tabs[0].parentElement;
    const mark = $$('.mark', list)[0];
    const panes = $$('[data-pane]', step);
    // All panes stay in the page and crossfade by class (CSS); the marker travels to the lit name.
    step.classList.add('fade');
    for (const el of panes) el.hidden = false;
    let lit = tabs[0];
    const place = (instant) => {
      mark.classList.toggle('still', instant);
      mark.style.setProperty('--y', `${lit.offsetTop}px`);
      mark.style.setProperty('--h', `${lit.offsetHeight}px`);
      // Restart the fill under the new name.
      mark.classList.remove('tick'); void mark.offsetWidth; mark.classList.add('tick');
    };
    const pick = (tab, instant = false) => {
      lit = tab;
      for (const t of tabs) t.setAttribute('aria-pressed', String(t === tab));
      for (const el of panes) el.classList.toggle('on', el.dataset.pane === tab.dataset.ptab);
      place(instant);
    };
    pick(lit, true);
    addEventListener('resize', () => place(true));
    document.fonts?.ready.then(() => place(true));
    // The fill's animation keeps the time: when it ends, the next tab is lit.
    list.classList.toggle('run', !still);
    for (const tab of tabs) tab.addEventListener('click', () => { list.classList.remove('run'); pick(tab); });
    const hold = (on) => () => list.classList.toggle('hold', on);
    step.addEventListener('mouseenter', hold(true));
    step.addEventListener('mouseleave', hold(false));
    step.addEventListener('focusin', hold(true));
    step.addEventListener('focusout', hold(false));
    list.addEventListener('animationend', () => {
      if (!list.classList.contains('run')) return;
      const at = tabs.findIndex((t) => t.getAttribute('aria-pressed') === 'true');
      pick(tabs[(at + 1) % tabs.length]);
    });
  }

  // Contact form: a signed form token from the server, Cloudflare's bot check, then the message.
  const form = document.querySelector('[data-contact]');
  if (form) {
    const msg = JSON.parse(form.dataset.msg);
    const f = form.elements;
    const send = form.querySelector('[type=submit]');
    const label = send.textContent;
    const status = form.querySelector('[data-status]');
    const done = document.querySelector('[data-done]');
    let widget;
    const say = (text = '') => { status.textContent = text; };
    const mark = (name, text = '') => {
      const err = document.getElementById(`cp-${name}-err`);
      err.textContent = text;
      err.hidden = !text;
      for (const el of $$(`[name=${name}]`, form)) text ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid');
    };
    // Marks the named fields (all by default) and returns the names that fail.
    const check = (only) => {
      const email = f.email.value.trim();
      const text = f.message.value.trim();
      const errors = {
        name: f.name.value.trim() ? '' : msg.required,
        email: !email ? msg.required : f.email.validity.typeMismatch ? msg.email : '',
        kind: form.querySelector('[name=kind]:checked') ? '' : msg.kind,
        message: !text ? msg.required : text.length < 10 ? msg.short : '',
      };
      for (const n of only || Object.keys(errors)) mark(n, errors[n]);
      return Object.keys(errors).filter((n) => errors[n]);
    };
    const token = async () => {
      f.token.value = '';
      try {
        const j = await (await fetch(form.action)).json();
        if (j.ok) f.token.value = j.token; else say(msg[j.error] || msg.down);
      } catch { say(msg.down); }
    };
    const render = () => {
      widget = window.turnstile.render(form.querySelector('[data-turnstile]'), {
        sitekey: form.dataset.sitekey, action: 'contact', language: root.lang, theme: root.dataset.theme === 'light' ? 'light' : 'dark', appearance: 'interaction-only', size: 'flexible',
      });
    };
    const api = document.getElementById('cf-api');
    if (window.turnstile) render();
    else { api?.addEventListener('load', render); api?.addEventListener('error', () => say(msg.down)); }
    token();

    // A field marked wrong is checked again as soon as it changes.
    form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid')) check([e.target.name]); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      say();
      const bad = check();
      if (bad.length) { form.querySelector(`[name=${bad[0]}]`).focus(); return; }
      const human = widget === undefined ? '' : window.turnstile.getResponse(widget);
      if (!human) { say(msg.wait); return; }
      if (!f.token.value) await token();
      send.disabled = true;
      send.textContent = msg.sending;
      let j = { error: 'down' };
      try { j = await (await fetch(form.action, { method: 'POST', body: new FormData(form) })).json(); } catch {}
      send.disabled = false;
      send.textContent = label;
      if (j.ok) {
        form.hidden = true;
        done.hidden = false;
        done.focus();
        return;
      }
      for (const n of j.fields || []) mark(n, { email: msg.email, kind: msg.kind, message: msg.short }[n] || msg.required);
      say(msg[j.error] || msg.down);
      window.turnstile.reset(widget);
      token();
    });
  }

  // Page transitions: the clicked project's picture becomes the next page's hero (where the browser supports it).
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href*="/work/"]');
    if (!a) return;
    const pic = a.querySelector('img');
    if (!pic) return;
    for (const h of $$('.p-hero img')) h.style.viewTransitionName = 'none';
    pic.style.viewTransitionName = 'shot';
  });
  // Coming back with the back button, clear the names so the next click starts clean.
  addEventListener('pageshow', () => { for (const el of $$('img[style*="view-transition-name"]')) el.style.viewTransitionName = ''; });
})();
