/* =========================================================
   TARUN'S Dental Clinic — Fandichaka, Baleswar
   Interactions: language (ଓଡ଼ିଆ + English mix by default), live hours,
   hero tooth, Smile Map, brush timer, treatments, Shade Studio,
   visit steps, booking pass.
   Every word the visitor reads lives in js/i18n.js, which loads first.
   ========================================================= */

/* ---------------------------------------------------------
   1. CLINIC DETAILS — edit these before going live
   --------------------------------------------------------- */
const CONFIG = {
  phoneDisplay: '+91 00000 00000', // TODO: real number, as shown on the page
  phoneTel: '+910000000000',       // TODO: same number for tel: links
  whatsapp: '',                    // TODO: e.g. '919876543210' (country code, no +). Empty = demo mode, nothing is sent.
  // Opening hours in IST, as [open, close] in minutes after midnight. 0 = Sunday.
  // Placeholder: Mon–Sat 10 AM – 2 PM and 5 PM – 9 PM, Sunday closed.
  hours: {
    0: [],
    1: [[600, 840], [1020, 1260]],
    2: [[600, 840], [1020, 1260]],
    3: [[600, 840], [1020, 1260]],
    4: [[600, 840], [1020, 1260]],
    5: [[600, 840], [1020, 1260]],
    6: [[600, 840], [1020, 1260]],
  },
};

(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs = {}, text) => {
    const e = document.createElementNS(SVGNS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------------------------------------------------------
     2. Language — 'mix' (default), 'or' (ଓଡ଼ିଆ), 'en' (English)
     --------------------------------------------------------- */
  const I18N = window.TDC_I18N;
  if (!I18N) {
    document.documentElement.classList.remove('i18n-wait');
    console.error('[TDC] js/i18n.js did not load — it must come before js/main.js.');
    return;
  }
  const MODES = ['mix', 'or', 'en'];
  let MODE = MODES.includes(document.documentElement.dataset.ui) ? document.documentElement.dataset.ui : 'mix';
  /** the text pack for whatever main.js builds */
  const P = () => I18N.ui[MODE] || I18N.ui.en;
  /** fill {placeholders} */
  const t = (s, v = {}) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
  const langHooks = [];
  const onLang = (fn) => langHooks.push(fn);

  // static text: the English in index.html is kept, then swapped per mode
  const originals = new Map();
  const ATTRS = [['i18nPh', 'placeholder'], ['i18nAria', 'aria-label'], ['i18nTitle', 'title']];
  function pageText(key, english) {
    if (MODE === 'en') return english;
    const mix = I18N.page.mix || {};
    if (MODE === 'mix' && key in mix) return mix[key] == null ? english : mix[key];
    const or = (I18N.page.or || {})[key];
    return or == null ? english : or;
  }
  function applyStatic() {
    $$('[data-i18n], [data-i18n-ph], [data-i18n-aria], [data-i18n-title]').forEach((el) => {
      let o = originals.get(el);
      if (!o) {
        o = { html: el.dataset.i18n ? el.innerHTML : null };
        ATTRS.forEach(([, a]) => { o[a] = el.getAttribute(a); });
        originals.set(el, o);
      }
      if (el.dataset.i18n) el.innerHTML = pageText(el.dataset.i18n, o.html);
      ATTRS.forEach(([d, a]) => { if (el.dataset[d]) el.setAttribute(a, pageText(el.dataset[d], o[a])); });
    });
    document.title = P().title;
  }
  function syncLang() {
    const d = document.documentElement;
    d.lang = MODE === 'en' ? 'en' : 'or';
    d.dataset.ui = MODE;
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === MODE)));
  }
  function setLang(mode) {
    if (!MODES.includes(mode) || mode === MODE) return;
    MODE = mode;
    try { localStorage.setItem('tdc-lang', mode); } catch (_) { /* private mode */ }
    try {
      const u = new URL(location.href);
      if (u.searchParams.has('lang')) { u.searchParams.set('lang', mode); history.replaceState(null, '', u.href); }
    } catch (_) { /* file:// in some browsers */ }
    syncLang();
    applyStatic();
    langHooks.forEach((fn) => fn());
  }
  function initLang() {
    syncLang();
    applyStatic();
    $$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  }

  /* ---------------------------------------------------------
     3. Time helpers (always IST, wherever the visitor is)
     --------------------------------------------------------- */
  function istNow() {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata', year: 'numeric', month: 'numeric', day: 'numeric',
        weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
      }).formatToParts(new Date());
      const p = {};
      parts.forEach((x) => { p[x.type] = x.value; });
      return {
        y: +p.year, m: +p.month, d: +p.day,
        dow: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday),
        mins: (+p.hour % 24) * 60 + +p.minute,
      };
    } catch (_) {
      const n = new Date();
      return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate(), dow: n.getDay(), mins: n.getHours() * 60 + n.getMinutes() };
    }
  }

  const pad2 = (n) => String(n).padStart(2, '0');
  /** 600 → "10 AM" in English, "ସକାଳ 10ଟା" in ଓଡ଼ିଆ / mix */
  function fmtTime(m) {
    const h = Math.floor(m / 60) % 24, mm = m % 60, h12 = h % 12 || 12;
    const U = P();
    if (U.dayparts) {
      const dp = U.dayparts;
      const part = h >= 19 || h < 4 ? dp.night : h < 12 ? dp.morning : h < 16 ? dp.day : dp.evening;
      return `${part} ${h12}${mm ? `:${pad2(mm)}` : U.oclock}`;
    }
    return `${h12}${mm ? `:${pad2(mm)}` : ''} ${h >= 12 ? 'PM' : 'AM'}`;
  }
  const fmtRange = ([o, c]) => `${fmtTime(o)} – ${fmtTime(c)}`;

  function clinicStatus() {
    const U = P();
    const { dow, mins } = istNow();
    for (const [o, c] of CONFIG.hours[dow] || []) {
      if (mins >= o && mins < c) return { open: true, text: t(U.statusOpen, { t: fmtTime(c) }) };
    }
    for (let i = 0; i < 8; i++) {
      const d = (dow + i) % 7;
      for (const [o] of CONFIG.hours[d] || []) {
        if (i === 0 && o <= mins) continue;
        const tm = fmtTime(o);
        const when = i === 0 ? t(U.whenToday, { t: tm }) : i === 1 ? t(U.whenTomorrow, { t: tm }) : t(U.whenDay, { d: U.daysShort[d], t: tm });
        return { open: false, text: t(U.statusClosed, { when }) };
      }
    }
    return { open: false, text: U.closed };
  }

  function renderStatus() {
    const s = clinicStatus();
    $$('[data-status]').forEach((el) => {
      el.classList.toggle('is-open', s.open);
      el.classList.toggle('is-closed', !s.open);
      const span = el.querySelector('span');
      if (span) span.textContent = s.text;
    });
  }

  function renderHours() {
    const body = $('#hours');
    if (!body) return;
    const U = P();
    const { dow } = istNow();
    body.innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
      const r = CONFIG.hours[d] || [];
      const today = d === dow;
      const times = r.map((x) => `<span class="nowrap">${esc(fmtRange(x))}</span>`).join('<span class="hours-sep"> · </span>');
      return `<tr class="${today ? 'is-today' : ''}"><td>${esc(U.days[d])}${today ? `<span class="today-tag mono">${esc(U.today)}</span>` : ''}</td>` +
        `<td class="${r.length ? '' : 'closed'}">${r.length ? times : esc(U.closed)}</td></tr>`;
    }).join('');
  }

  /* ---------------------------------------------------------
     4. Contact links + toast
     --------------------------------------------------------- */
  function bindContacts() {
    $$('[data-phone]').forEach((el) => { el.textContent = CONFIG.phoneDisplay; });
    $$('[data-tel]').forEach((el) => { el.href = `tel:${CONFIG.phoneTel}`; });
    $$('[data-wa]').forEach((el) => {
      if (CONFIG.whatsapp) {
        el.href = `https://wa.me/${CONFIG.whatsapp}`;
        el.target = '_blank';
        el.rel = 'noopener';
      } else {
        el.href = '#book';
      }
    });
    const y = $('#year');
    if (y) y.textContent = istNow().y;
  }

  let toastTimer;
  function toast(html) {
    const el = $('#toast');
    if (!el) return;
    el.innerHTML = html;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 5200);
  }

  /* ---------------------------------------------------------
     5. Nav + mobile menu
     --------------------------------------------------------- */
  function initNav() {
    const nav = $('#nav');
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const btn = $('#menuBtn');
    const menu = $('#menu');
    const isOpen = () => document.body.classList.contains('menu-open');
    const label = () => btn.setAttribute('aria-label', isOpen() ? P().menuClose : P().menuOpen);
    const setMenu = (open) => {
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      label();
    };
    btn.addEventListener('click', () => setMenu(!isOpen()));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    label();
    onLang(label);
  }

  /* ---------------------------------------------------------
     6. Hero tooth — tilt, moving enamel shine, anatomy layers
     --------------------------------------------------------- */
  function initHeroTooth() {
    const stage = $('[data-tooth-stage]');
    if (!stage) return;
    const tooth = $('.tooth', stage);
    const spec = $('#spec', stage);
    let tx = 150, ty = 130, cx = 150, cy = 130, hovering = false, visible = true, raf = 0;
    const t0 = performance.now();

    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = tooth.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      tx = Math.max(40, Math.min(360, px * 400));
      ty = Math.max(40, Math.min(440, py * 480));
      hovering = true;
      tooth.style.setProperty('--ry', `${((px - 0.5) * 18).toFixed(2)}deg`);
      tooth.style.setProperty('--rx', `${((0.5 - py) * 12).toFixed(2)}deg`);
    });
    stage.addEventListener('pointerleave', () => {
      hovering = false;
      tooth.style.setProperty('--rx', '0deg');
      tooth.style.setProperty('--ry', '0deg');
    });

    const loop = (now) => {
      if (!hovering) {
        const s = (now - t0) / 1000;
        tx = 190 + Math.sin(s * 0.55) * 95;
        ty = 160 + Math.sin(s * 0.85) * 70;
      }
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      spec.setAttribute('transform', `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(-24)`);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    if (!reduceMotion) {
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(loop);
      }).observe(stage);
    }

    // anatomy layers: auto-cycle, pause on hover/focus
    const annos = $$('.anno', stage);
    const layers = annos.map((a) => a.dataset.layer);
    let i = 0, timer = 0;
    const setLayer = (l) => {
      tooth.dataset.active = l;
      annos.forEach((a) => a.classList.toggle('is-active', a.dataset.layer === l));
    };
    const start = () => {
      clearInterval(timer);
      if (!reduceMotion) timer = setInterval(() => setLayer(layers[++i % layers.length]), 2600);
    };
    annos.forEach((a) => {
      const hold = () => { clearInterval(timer); i = layers.indexOf(a.dataset.layer); setLayer(a.dataset.layer); };
      a.addEventListener('mouseenter', hold);
      a.addEventListener('focus', hold);
      a.addEventListener('click', hold);
      a.addEventListener('mouseleave', start);
      a.addEventListener('blur', start);
    });
    setLayer(layers[0]);
    start();
  }

  /* ---------------------------------------------------------
     7. Smile Map — 32-tooth interactive chart
     --------------------------------------------------------- */
  const typeOf = (p) => (p <= 2 ? 'incisor' : p === 3 ? 'canine' : p <= 5 ? 'premolar' : p <= 7 ? 'molar' : 'wisdom');
  const toothName = (id) => `${P().quad[Math.floor(id / 10)]} ${P().pos[id % 10]}`;
  const toothAria = (id) => t(P().toothAria, { id, name: toothName(id).toLowerCase() });

  const SYMPTOMS = ['bite', 'cold', 'ache', 'gums', 'swell', 'chip', 'missing', 'colour'];
  const URGENCY_OF = { bite: 'soon', cold: 'routine', ache: 'soon', gums: 'routine', swell: 'today', chip: 'soon', missing: 'routine', colour: 'routine' };

  /** advice text can vary for wisdom teeth and for front teeth (incisors + canines) */
  function advise(sym, type) {
    const A = P().advice[sym];
    if (!A) return null;
    const wisdom = type === 'wisdom';
    const front = type === 'incisor' || type === 'canine';
    const pick = (k) => (wisdom && A[`${k}Wisdom`]) || (front && A[`${k}Front`]) || A[k];
    return { u: URGENCY_OF[sym], cause: pick('cause'), next: pick('next') };
  }

  const map = { selected: 36, symptom: null, mode: 'explore', teeth: [] };

  function arcPoints(cx, cy, rx, ry, upper) {
    const N = 1400, pts = [];
    let len = 0, prev = null;
    for (let i = 0; i <= N; i++) {
      const phi = Math.PI - (i / N) * Math.PI;
      const x = cx + rx * Math.cos(phi);
      const y = upper ? cy - ry * Math.sin(phi) : cy + ry * Math.sin(phi);
      if (prev) len += Math.hypot(x - prev.x, y - prev.y);
      prev = { x, y, len };
      pts.push(prev);
    }
    return pts;
  }
  function pointAt(pts, s) {
    let lo = 0, hi = pts.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (pts[mid].len < s) lo = mid; else hi = mid;
    }
    const a = pts[lo], b = pts[hi];
    const f = (s - a.len) / ((b.len - a.len) || 1);
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, ang: Math.atan2(b.y - a.y, b.x - a.x) };
  }
  function roundRect(w, d, r) {
    const x = -w / 2, y = -d / 2;
    r = Math.min(r, w / 2, d / 2);
    return `M${x + r},${y}H${x + w - r}A${r},${r} 0 0 1 ${x + w},${y + r}V${y + d - r}A${r},${r} 0 0 1 ${x + w - r},${y + d}` +
      `H${x + r}A${r},${r} 0 0 1 ${x},${y + d - r}V${y + r}A${r},${r} 0 0 1 ${x + r},${y}Z`;
  }
  function toothShape(type, w, d) {
    const m = Math.min(w, d);
    const f = (n) => n.toFixed(1);
    switch (type) {
      case 'molar':
      case 'wisdom':
        return {
          body: roundRect(w, d, m * 0.36),
          groove: `M${f(-w * 0.3)},0 C${f(-w * 0.1)},${f(d * 0.12)} ${f(w * 0.1)},${f(-d * 0.12)} ${f(w * 0.3)},0 M${f(-w * 0.06)},${f(-d * 0.3)} L0,0 L${f(w * 0.06)},${f(d * 0.3)}`,
        };
      case 'premolar':
        return { body: roundRect(w, d, m * 0.47), groove: `M${f(-w * 0.24)},0 Q0,${f(d * 0.1)} ${f(w * 0.24)},0` };
      case 'canine':
        return { body: roundRect(w, d, m * 0.5), groove: `M${f(-w * 0.12)},${f(-d * 0.05)} L0,${f(-d * 0.16)} L${f(w * 0.12)},${f(-d * 0.05)}` };
      default:
        return { body: roundRect(w, d, d * 0.46), groove: `M${f(-w * 0.28)},0 L${f(w * 0.28)},0` };
    }
  }

  function buildArch() {
    const svg = $('#arch');
    const layer = $('#teeth');
    if (!svg || !layer) return;

    // relative mesiodistal width (W) and buccolingual depth (D), in mm, from the midline back
    const UP = { W: [8.5, 6.5, 7.5, 7, 6.5, 10, 9, 8.5], D: [7, 6.4, 8, 9, 9, 11, 11, 10] };
    const LO = { W: [5.3, 5.9, 7, 7, 7.2, 11, 10.5, 10], D: [6, 6.2, 7.6, 7.8, 8.2, 10.6, 10.2, 9.6] };
    const GAP = 0.55;
    const U = arcPoints(300, 352, 222, 268, true);
    const L = arcPoints(300, 388, 222, 268, false);
    const sum = (a) => a.reduce((x, y) => x + y, 0) + 8 * GAP;
    const halfU = U[U.length - 1].len / 2;
    const halfL = L[L.length - 1].len / 2;
    const scale = Math.min((halfU * 0.94) / sum(UP.W), (halfL * 0.94) / sum(LO.W));

    const place = (pts, half, spec, quadLeft, quadRight, upper) => {
      const offs = [];
      let acc = GAP / 2;
      for (let p = 1; p <= 8; p++) {
        offs[p] = (acc + spec.W[p - 1] / 2) * scale;
        acc += spec.W[p - 1] + GAP;
      }
      const order = [];
      for (let p = 8; p >= 1; p--) order.push({ q: quadLeft, p, s: half - offs[p] });
      for (let p = 1; p <= 8; p++) order.push({ q: quadRight, p, s: half + offs[p] });

      order.forEach((o, idx) => {
        const id = o.q * 10 + o.p;
        const type = typeOf(o.p);
        const { x, y, ang } = pointAt(pts, o.s);
        const w = spec.W[o.p - 1] * scale;
        const d = spec.D[o.p - 1] * scale * 0.86;
        const shape = toothShape(type, w, d);
        // outward normal for the number label
        const nx = upper ? Math.sin(ang) : -Math.sin(ang);
        const ny = upper ? -Math.cos(ang) : Math.cos(ang);
        const off = d / 2 + 14;

        const g = svgEl('g', {
          class: `tooth-g${type === 'wisdom' ? ' is-wisdom' : ''}`,
          tabindex: '0', role: 'button',
          'data-id': id, 'data-q': o.q,
          'aria-label': toothAria(id),
          style: `--k:${upper ? idx : 15 - idx}`,
        });
        const pos = svgEl('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang * 180 / Math.PI).toFixed(1)})` });
        const sc = svgEl('g', { class: 't-scale' });
        sc.append(svgEl('path', { class: 't-body', d: shape.body }), svgEl('path', { class: 't-groove', d: shape.groove }));
        pos.append(sc);
        g.append(pos, svgEl('text', { class: 't-num', x: (x + nx * off).toFixed(1), y: (y + ny * off).toFixed(1) }, id));
        layer.append(g);
        map.teeth.push(g);
      });
    };
    place(U, halfU, UP, 1, 2, true);
    place(L, halfL, LO, 4, 3, false);

    layer.addEventListener('click', (e) => {
      const g = e.target.closest('.tooth-g');
      if (g && map.mode === 'explore') selectTooth(+g.dataset.id);
    });
    layer.addEventListener('keydown', (e) => {
      const g = e.target.closest('.tooth-g');
      if (!g) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (map.mode === 'explore') selectTooth(+g.dataset.id);
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const i = map.teeth.indexOf(g);
        const n = map.teeth[(i + (e.key === 'ArrowRight' ? 1 : -1) + map.teeth.length) % map.teeth.length];
        n.focus();
      }
    });
  }

  function selectTooth(id, silent) {
    map.selected = id;
    const U = P();
    const q = Math.floor(id / 10), T = U.types[typeOf(id % 10)];
    map.teeth.forEach((g) => g.classList.toggle('is-selected', +g.dataset.id === id));

    $('#tNum').textContent = id;
    $('#tName').textContent = toothName(id);
    $('#tType').textContent = t(U.typeLine, { type: T.label, q, id });
    $('#tDoes').textContent = T.does;
    $('#tFact').textContent = T.fact;
    $('#tCommon').innerHTML = T.common.map((c) => `<span>${esc(c)}</span>`).join('');
    $('#archCenter').textContent = id;
    $('#archCenterSub').textContent = U.selected;
    $('#bookToothText').textContent = t(U.bookTooth, { id });

    if (!silent) {
      const anim = $('#panelAnim');
      anim.classList.remove('is-swapping');
      void anim.offsetWidth;
      anim.classList.add('is-swapping');
    }
    renderVerdict();
  }

  function renderVerdict() {
    const v = $('#verdict');
    if (!map.symptom) { v.hidden = true; return; }
    const a = advise(map.symptom, typeOf(map.selected % 10));
    v.hidden = false;
    v.dataset.urgency = a.u;
    $('#vUrg').textContent = P().urgency[a.u];
    $('#vCause').textContent = a.cause;
    $('#vNext').textContent = a.next;
    v.style.animation = 'none';
    void v.offsetWidth;
    v.style.animation = '';
  }

  function initSmileMap() {
    buildArch();
    const chips = $('#symChips');
    if (!chips) return;
    SYMPTOMS.forEach((id) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = P().symptoms[id];
      b.dataset.sym = id;
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        map.symptom = map.symptom === id ? null : id;
        $$('.chip', chips).forEach((c) => {
          const on = c.dataset.sym === map.symptom;
          c.classList.toggle('is-on', on);
          c.setAttribute('aria-pressed', String(on));
        });
        renderVerdict();
      });
      chips.append(b);
    });
    selectTooth(36, true);

    $('#bookTooth').addEventListener('click', () => {
      const s = map.symptom;
      const type = typeOf(map.selected % 10);
      const front = type === 'incisor' || type === 'canine';
      const concern = !s ? 'checkup'
        : ['bite', 'cold', 'ache', 'swell'].includes(s) ? 'pain'
          : s === 'gums' ? 'cleaning'
            : s === 'missing' ? (type === 'wisdom' ? 'checkup' : 'implant')
              : s === 'colour' && front ? 'whitening'
                : 'checkup';
      booking.setFromMap(map.selected, concern, s);
    });

    // mode switch
    $$('.seg-btn').forEach((btn) => btn.addEventListener('click', () => setMode(btn.dataset.mode)));
    initBrush();

    onLang(() => {
      map.teeth.forEach((g) => g.setAttribute('aria-label', toothAria(+g.dataset.id)));
      $$('.chip', chips).forEach((c) => { c.textContent = P().symptoms[c.dataset.sym]; });
      selectTooth(map.selected, true);
      if (map.mode === 'brush') brush.render(true);
    });
  }

  function setMode(mode) {
    map.mode = mode;
    $$('.seg-btn').forEach((b) => {
      const on = b.dataset.mode === mode;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', String(on));
    });
    $$('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== mode; });
    $('#arch').classList.toggle('brush-mode', mode === 'brush');
    if (mode === 'explore') {
      brush.pause();
      selectTooth(map.selected, true);
    } else {
      brush.render(true);
    }
  }

  /* ---- 2-minute brush timer ---- */
  const brush = {};
  function initBrush() {
    const TOTAL = 120;
    const CIRC = 2 * Math.PI * 52;
    const ORDER = [1, 2, 3, 4];
    const st = { left: TOTAL, running: false, started: false, last: 0, key: null };
    const startBtn = $('#bStart');
    const clock = (sec) => {
      const s = Math.max(0, Math.ceil(sec));
      return `${Math.floor(s / 60)}:${pad2(s % 60)}`;
    };

    brush.render = (force) => {
      const U = P(), B = U.brush;
      const elapsed = TOTAL - st.left;
      const done = st.left <= 0;
      const qi = Math.min(3, Math.floor(elapsed / 30));
      const q = ORDER[qi];
      $('#bTime').textContent = clock(st.left);
      $('#bProg').style.strokeDashoffset = (CIRC * (1 - elapsed / TOTAL)).toFixed(2);
      if (map.mode === 'brush') {
        $('#archCenter').textContent = clock(st.left);
        $('#archCenterSub').textContent = done ? B.done : st.started ? U.quad[q] : B.twoMin;
      }
      const key = `${st.started}-${st.running}-${done}-${q}`;
      if (key !== st.key || force) {
        st.key = key;
        map.teeth.forEach((g) => {
          const gq = +g.dataset.q;
          g.classList.toggle('is-brushing', st.started && !done && gq === q);
          g.classList.toggle('is-clean', st.started && (done || ORDER.indexOf(gq) < qi));
        });
        $$('#bSteps li').forEach((li, i) => {
          li.classList.toggle('is-on', st.started && !done && i === qi);
          li.classList.toggle('is-done', st.started && (done || i < qi));
        });
        $('#bQuad').textContent = done ? B.done : st.started ? U.quad[q] : B.ready;
        $('#bTip').textContent = done ? B.doneTip : st.started ? B.tips[q] : B.idle;
        startBtn.textContent = st.running ? B.pause : done ? B.again : st.started ? B.resume : B.start;
      }
    };
    const tick = (now) => {
      if (!st.running) return;
      st.left = Math.max(0, st.left - (now - st.last) / 1000);
      st.last = now;
      if (st.left <= 0) st.running = false;
      brush.render();
      if (st.running) requestAnimationFrame(tick);
    };
    brush.pause = () => {
      if (!st.running) return;
      st.running = false;
      brush.render(true);
    };
    brush.reset = () => {
      st.running = false; st.started = false; st.left = TOTAL;
      brush.render(true);
    };
    startBtn.addEventListener('click', () => {
      if (st.running) { brush.pause(); return; }
      if (st.left <= 0) brush.reset();
      st.running = true; st.started = true; st.last = performance.now();
      brush.render(true);
      requestAnimationFrame(tick);
    });
    $('#bReset').addEventListener('click', brush.reset);
    brush.render(true);
  }

  /* ---------------------------------------------------------
     8. Treatments — accordion + filters
     --------------------------------------------------------- */
  function initTreatments() {
    const items = $$('.treat');
    const open = (li) => {
      items.forEach((x) => {
        const on = x === li && !x.classList.contains('is-open');
        if (x !== li || !on) {
          x.classList.remove('is-open');
          $('.treat-row', x).setAttribute('aria-expanded', 'false');
        }
        if (on) {
          x.classList.add('is-open');
          $('.treat-row', x).setAttribute('aria-expanded', 'true');
        }
      });
    };
    items.forEach((li) => $('.treat-row', li).addEventListener('click', () => open(li)));
    if (items[0]) open(items[0]);

    $$('.filter').forEach((f) => f.addEventListener('click', () => {
      const cat = f.dataset.filter;
      $$('.filter').forEach((x) => x.classList.toggle('is-on', x === f));
      let firstVisible = null;
      items.forEach((li, i) => {
        const show = cat === 'all' || li.dataset.cat === cat;
        li.classList.toggle('is-hidden', !show);
        li.classList.remove('is-entering');
        if (show) {
          void li.offsetWidth;
          li.style.animationDelay = `${(i % 4) * 0.05}s`;
          li.classList.add('is-entering');
          if (!firstVisible) firstVisible = li;
        }
      });
      if (firstVisible && !firstVisible.classList.contains('is-open')) open(firstVisible);
    }));
  }

  /* ---------------------------------------------------------
     9. Shade Studio — 16-tab guide + before/after smile
     --------------------------------------------------------- */
  const SHADES = [
    ['B1', '#F4EEDF'], ['A1', '#F0E4CC'], ['B2', '#EEDDBB'], ['D2', '#E6D9C2'],
    ['A2', '#E9D5B0'], ['C1', '#E1D3BA'], ['C2', '#DAC8A8'], ['D4', '#DBC49D'],
    ['A3', '#DFC394'], ['D3', '#D5C1A0'], ['B3', '#DBBE89'], ['A3.5', '#D5B482'],
    ['B4', '#D2AF77'], ['C3', '#C9B693'], ['A4', '#C9A26E'], ['C4', '#BEA07C'],
  ];

  function smileSVG(uid) {
    const W = 520, H = 300, CX = 260, GAP = 3;
    // [width, gum line y, biting edge y, kind] from the midline outwards
    const UP = [[56, 80, 160, 'i'], [44, 85, 151, 'i'], [38, 90, 156, 'c'], [30, 97, 148, 'p'], [25, 104, 143, 'p'], [20, 111, 138, 'm']];
    const LO = [[34, 196, 166, 'i'], [36, 195, 165, 'i'], [36, 192, 161, 'c'], [30, 188, 157, 'p'], [25, 184, 153, 'p'], [20, 180, 149, 'm']];
    // the mouth opening (lips part around it)
    const LENS = 'M10,116 C130,66 390,66 510,116 C420,252 100,252 10,116 Z';

    const layout = (row) => {
      const out = [];
      let x = CX + GAP / 2;
      row.forEach(([w, g, e, kind], k) => {
        out.push({ x0: x, x1: x + w, g, e, kind, k });
        out.push({ x0: 2 * CX - x - w, x1: 2 * CX - x, g, e, kind, k });
        x += w + GAP;
      });
      return out;
    };
    const f = (n) => n.toFixed(1);
    const upperPath = ({ x0, x1, g, e, kind }) => {
      const w = x1 - x0, xc = (x0 + x1) / 2, top = g - 16;
      if (kind === 'c') return `M${f(x0)},${top}H${f(x1)}V${e - 16}Q${f(x1 - 1)},${e - 5} ${f(xc)},${e}Q${f(x0 + 1)},${e - 5} ${f(x0)},${e - 16}Z`;
      if (kind === 'p') return `M${f(x0)},${top}H${f(x1)}V${e - 10}Q${f(x1 - 2)},${e} ${f(xc)},${e}Q${f(x0 + 2)},${e} ${f(x0)},${e - 10}Z`;
      const r = kind === 'm' ? w * 0.3 : w * 0.2;
      return `M${f(x0)},${top}H${f(x1)}V${f(e - r)}Q${f(x1)},${e} ${f(x1 - r)},${e}H${f(x0 + r)}Q${f(x0)},${e} ${f(x0)},${f(e - r)}Z`;
    };
    const lowerPath = ({ x0, x1, g, e, kind }) => {
      const w = x1 - x0, xc = (x0 + x1) / 2, bot = g + 16;
      if (kind === 'c') return `M${f(x0)},${bot}H${f(x1)}V${e + 14}Q${f(x1 - 1)},${e + 4} ${f(xc)},${e}Q${f(x0 + 1)},${e + 4} ${f(x0)},${e + 14}Z`;
      const r = w * (kind === 'i' ? 0.14 : 0.26);
      return `M${f(x0)},${bot}H${f(x1)}V${f(e + r)}Q${f(x1)},${e} ${f(x1 - r)},${e}H${f(x0 + r)}Q${f(x0)},${e} ${f(x0)},${f(e + r)}Z`;
    };
    const gumPath = (teeth, upper) => {
      const sorted = [...teeth].sort((a, b) => b.x0 - a.x0); // right to left
      const dir = upper ? 1 : -1;
      const edgeY = upper ? 0 : H;
      const last = sorted[0], first = sorted[sorted.length - 1];
      let d = `M${W},${edgeY}V${last.g + dir * 26}L${f(last.x1 + 6)},${last.g + dir * 12}`;
      sorted.forEach((tt, i) => {
        const xc = (tt.x0 + tt.x1) / 2;
        d += `L${f(tt.x1)},${tt.g + dir * 8}Q${f(xc)},${tt.g - dir * 13} ${f(tt.x0)},${tt.g + dir * 8}`;
        const nxt = sorted[i + 1];
        if (nxt) {
          const py = upper ? Math.max(tt.g, nxt.g) + 15 : Math.min(tt.g, nxt.g) - 15;
          d += `L${f((tt.x0 + nxt.x1) / 2)},${py}`;
        }
      });
      d += `L${f(first.x0 - 6)},${first.g + dir * 12}L0,${first.g + dir * 26}V${edgeY}Z`;
      return d;
    };

    const up = layout(UP), lo = layout(LO);
    const toothGroup = (tt, d) => {
      const depth = (tt.k * 0.075).toFixed(3);
      let s = `<path class="tt" d="${d}" stroke="rgba(90,55,30,.18)" stroke-width="1"/>`;
      s += `<path d="${d}" fill="url(#gl${uid})"/>`;
      if (tt.k > 0) s += `<path d="${d}" fill="#1A0C0E" opacity="${depth}"/>`;
      return s;
    };
    const streak = (tt, upper) => {
      if (tt.k > 1) return '';
      const w = tt.x1 - tt.x0;
      const cx = tt.x0 + w * (tt.x0 < CX ? 0.36 : 0.64);
      const y1 = upper ? tt.g + 6 : tt.e + 10, y2 = upper ? tt.e - 14 : tt.g - 6;
      return `<ellipse cx="${f(cx)}" cy="${f((y1 + y2) / 2)}" rx="${f(w * 0.1)}" ry="${f((y2 - y1) / 2)}" fill="#fff" opacity=".22"/>`;
    };

    return `<svg class="smile" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="mo${uid}" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#5A2329"/><stop offset="1" stop-color="#1A0C0E"/></radialGradient>
        <linearGradient id="gl${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#7a4a20" stop-opacity=".08"/></linearGradient>
        <linearGradient id="gu${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9525B"/><stop offset="1" stop-color="#E99A93"/></linearGradient>
        <linearGradient id="gd${uid}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#B9525B"/><stop offset="1" stop-color="#E99A93"/></linearGradient>
        <radialGradient id="vg${uid}" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient>
        <radialGradient id="lp${uid}" cx=".5" cy=".5" r=".62"><stop offset=".35" stop-color="#C96B68"/><stop offset=".75" stop-color="#9E4950"/><stop offset="1" stop-color="#5E2530"/></radialGradient>
        <radialGradient id="hl${uid}"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#mo${uid})"/>
      ${lo.map((tt) => toothGroup(tt, lowerPath(tt)) + streak(tt, false)).join('')}
      <path d="${gumPath(lo, false)}" fill="url(#gd${uid})"/>
      ${up.map((tt) => toothGroup(tt, upperPath(tt)) + streak(tt, true)).join('')}
      <path d="${gumPath(up, true)}" fill="url(#gu${uid})"/>
      <path d="M0,0H${W}V${H}H0Z ${LENS}" fill="url(#lp${uid})" fill-rule="evenodd"/>
      <path d="${LENS}" fill="none" stroke="#3E1219" stroke-opacity=".55" stroke-width="3"/>
      <ellipse cx="260" cy="262" rx="130" ry="16" fill="url(#hl${uid})"/>
      <ellipse cx="200" cy="52" rx="70" ry="9" fill="url(#hl${uid})"/>
      <rect width="${W}" height="${H}" fill="url(#vg${uid})"/>
    </svg>`;
  }

  function initShade() {
    const fan = $('#shadeFan');
    const cmp = $('#compare');
    if (!fan || !cmp) return;
    $('#cmpBefore').insertAdjacentHTML('afterbegin', smileSVG('b'));
    $('#cmpAfter').insertAdjacentHTML('afterbegin', smileSVG('a'));

    let cur = 8;
    const tabs = SHADES.map(([name, c], i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'shade-tab';
      b.style.setProperty('--c', c);
      b.style.setProperty('--rot', `${((i - 7.5) * 1.5).toFixed(2)}deg`);
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-label', t(P().shadeAria, { n: name }));
      b.innerHTML = `<i></i><span>${name}</span>`;
      b.addEventListener('click', () => setShade(i));
      fan.append(b);
      return b;
    });

    function setShade(i) {
      cur = i;
      const after = Math.max(0, i - 7);
      cmp.style.setProperty('--before', SHADES[i][1]);
      cmp.style.setProperty('--after', SHADES[after][1]);
      tabs.forEach((tb, j) => {
        tb.classList.toggle('is-before', j === i);
        tb.classList.toggle('is-after', j === after && after !== i);
        tb.setAttribute('aria-checked', String(j === i));
      });
      $('#shadeBefore').textContent = SHADES[i][0];
      $('#shadeAfter').textContent = SHADES[after][0];
      $('#shadeShift').textContent = i === after ? P().shadeBest : t(P().shadeShift, { n: i - after });
      $('[data-shade-label="before"]').textContent = SHADES[i][0];
      $('[data-shade-label="after"]').textContent = SHADES[after][0];
    }
    setShade(cur); // A3 — a very common starting shade
    onLang(() => {
      tabs.forEach((b, i) => b.setAttribute('aria-label', t(P().shadeAria, { n: SHADES[i][0] })));
      setShade(cur);
    });

    const range = $('#cmpRange');
    let touched = false;
    const setPos = (v) => cmp.style.setProperty('--pos', `${v}%`);
    range.addEventListener('input', () => { touched = true; setPos(range.value); });

    // a little sweep the first time it's seen, to show it can be dragged
    if (!reduceMotion) {
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now(), dur = 2600;
        const step = (now) => {
          if (touched) return;
          const k = Math.min(1, (now - t0) / dur);
          const v = 50 + Math.sin(k * Math.PI * 2) * 28 * (1 - k * 0.3) * (k < 1 ? 1 : 0);
          setPos(v.toFixed(1));
          range.value = v;
          if (k < 1) requestAnimationFrame(step);
        };
        setTimeout(() => requestAnimationFrame(step), 500);
      }, { threshold: 0.5 });
      io.observe(cmp);
    }
  }

  /* ---------------------------------------------------------
     10. Visit steps — scroll-drawn progress line
     --------------------------------------------------------- */
  function initSteps() {
    const wrap = $('#stepsWrap');
    if (!wrap) return;
    const fill = $('#stepsFill');
    const line = $('.steps-line', wrap);
    const steps = $$('.step', wrap);
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const r = wrap.getBoundingClientRect();
      const horizontal = getComputedStyle(line).display !== 'none';
      if (horizontal) {
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55)));
        fill.style.setProperty('--p', p.toFixed(3));
        steps.forEach((s, i) => s.classList.toggle('is-lit', p >= i / steps.length + 0.04));
      } else {
        steps.forEach((s) => s.classList.toggle('is-lit', s.getBoundingClientRect().top < vh * 0.72));
      }
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------------------------------------------------------
     11. Booking — chips, day strip, live visit pass, WhatsApp
     --------------------------------------------------------- */
  const CONCERNS = ['checkup', 'pain', 'cleaning', 'braces', 'implant', 'whitening', 'kids', 'other'];
  const booking = {};

  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    return () => {
      seed = (seed + 0x6D2B79F5) | 0;
      let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }

  function initBooking() {
    const form = $('#bookForm');
    if (!form) return;
    // concern and slot are ids ('pain', 'am'); their words come from the language pack
    const S = { name: '', phone: '', concern: 'checkup', tooth: null, day: null, slot: 'am', note: '' };
    const fName = $('#fName'), fPhone = $('#fPhone'), fNote = $('#fNote');
    const pill = $('#toothPill');
    const bc = $('#barcode');
    const slotIdx = () => (S.slot === 'pm' ? 1 : 0);

    const paintSlots = () => {
      const weekday = CONFIG.hours[1] || [];
      if (weekday[0]) $('#slotMorning').textContent = fmtRange(weekday[0]);
      if (weekday[1]) $('#slotEvening').textContent = fmtRange(weekday[1]);
    };
    paintSlots();

    // concern chips
    const chipWrap = $('#concernChips');
    CONCERNS.forEach((id) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = P().concerns[id];
      b.dataset.c = id;
      b.addEventListener('click', () => { S.concern = id; syncChips(); renderPass(); });
      chipWrap.append(b);
    });
    const syncChips = () => $$('.chip', chipWrap).forEach((b) => {
      const on = b.dataset.c === S.concern;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });

    // day strip — the next 14 days, in IST
    const daysWrap = $('#days');
    const now = istNow();
    const base = Date.UTC(now.y, now.m - 1, now.d);
    const dayBtns = [];
    const paintDay = (b, info) => {
      const U = P();
      const top = info.i === 0 ? U.today : info.i === 1 ? U.tomorrowShort : U.daysShort[info.dow];
      b.innerHTML = `<small>${esc(top)}</small><b>${info.date}</b><small>${esc(info.closed ? U.closed : U.monthsShort[info.month])}</small>`;
      b.setAttribute('aria-label', `${U.days[info.dow]} ${info.date} ${U.months[info.month]}${info.closed ? `, ${U.closed}` : ''}`);
    };
    for (let i = 0; i < 14; i++) {
      const dt = new Date(base + i * 864e5);
      const dow = dt.getUTCDay();
      const ranges = CONFIG.hours[dow] || [];
      const lastClose = ranges.length ? ranges[ranges.length - 1][1] : 0;
      const closed = !ranges.length || (i === 0 && now.mins >= lastClose - 30);
      const info = { i, dow, date: dt.getUTCDate(), month: dt.getUTCMonth(), year: dt.getUTCFullYear(), ranges, closed };
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'day';
      b.disabled = closed;
      paintDay(b, info);
      b.addEventListener('click', () => selectDay(b, info));
      daysWrap.append(b);
      dayBtns.push([b, info]);
    }

    const slotInputs = $$('input[name="slot"]', form);
    function selectDay(btn, info) {
      S.day = info;
      dayBtns.forEach(([b]) => {
        b.classList.toggle('is-on', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      // disable slots that are over (today) or don't exist that day
      slotInputs.forEach((inp, idx) => {
        const r = info.ranges[idx];
        inp.disabled = !r || (info.i === 0 && now.mins >= r[1] - 30);
      });
      const checked = slotInputs.find((x) => x.checked);
      if (!checked || checked.disabled) {
        const firstOk = slotInputs.find((x) => !x.disabled);
        if (firstOk) { firstOk.checked = true; S.slot = firstOk.value; }
      }
      renderPass();
    }
    const firstOpen = dayBtns.find(([b]) => !b.disabled);
    if (firstOpen) selectDay(firstOpen[0], firstOpen[1]);

    slotInputs.forEach((inp) => inp.addEventListener('change', () => { S.slot = inp.value; renderPass(); }));
    fName.addEventListener('input', () => { S.name = fName.value; $('#fieldName').classList.remove('has-error'); renderPass(); });
    fPhone.addEventListener('input', () => { S.phone = fPhone.value; $('#fieldPhone').classList.remove('has-error'); renderPass(); });
    fNote.addEventListener('input', () => { S.note = fNote.value; });

    // tooth pill (from Smile Map)
    $('#toothPillClear').addEventListener('click', () => { S.tooth = null; renderPass(); });

    // the live pass
    function renderPass(keepStamp) {
      const U = P();
      const name = S.name.trim();
      const pName = $('#pName');
      pName.textContent = name || U.passName;
      pName.classList.toggle('is-empty', !name);
      $('#pConcern').textContent = U.concerns[S.concern];
      $('#pTooth').textContent = S.tooth ? `#${S.tooth}` : '—';
      if (S.day) {
        $('#pDate').textContent = `${U.daysShort[S.day.dow]} ${S.day.date}`;
        $('#pMonth').textContent = `${U.months[S.day.month]} ${S.day.year}`;
      }
      const slotRange = S.day && S.day.ranges[slotIdx()];
      $('#pSlot').textContent = U.slotShort[S.slot];
      $('#pSlotTime').textContent = slotRange ? fmtRange(slotRange) : U.slots[S.slot];

      pill.hidden = !S.tooth;
      if (S.tooth) $('#toothPillText').textContent = t(U.pillText, { id: S.tooth, name: toothName(S.tooth) });

      // the code and barcode come from the request itself, so they don't change with the language
      const seed = `${name}|${S.concern}|${S.tooth}|${S.day ? S.day.date : ''}|${S.slot}`;
      const h = hash(seed);
      $('#pCode').textContent = `TDC-${h.toString(36).toUpperCase().slice(0, 5).padStart(5, '0')}`;
      const r = rng(h);
      let bars = '';
      for (let i = 0; i < 52; i++) {
        const w = 1 + Math.floor(r() * 3.4);
        bars += `<i style="width:${w}px${r() > 0.84 ? ';opacity:0' : ''}"></i>`;
      }
      bc.innerHTML = bars;
      if (!keepStamp) $('#pass').classList.remove('is-stamped');
    }

    booking.setFromMap = (tooth, concern, symptom) => {
      S.tooth = tooth;
      S.concern = CONCERNS.includes(concern) ? concern : 'checkup';
      if (symptom && !fNote.value.trim()) {
        fNote.value = t(P().mapNote, { s: P().symptoms[symptom].toLowerCase(), id: tooth });
        S.note = fNote.value;
      }
      syncChips();
      renderPass();
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const U = P();
      const name = S.name.trim();
      const digits = S.phone.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
      const nameOk = name.length >= 2;
      const phoneOk = /^[6-9]\d{9}$/.test(digits);
      $('#fieldName').classList.toggle('has-error', !nameOk);
      $('#fieldPhone').classList.toggle('has-error', !phoneOk);
      if (!nameOk || !phoneOk) {
        toast(!nameOk ? U.toast.name : U.toast.phone);
        (nameOk ? fPhone : fName).focus();
        return;
      }
      if (!S.day) { toast(U.toast.day); return; }

      // the WhatsApp message is written in the language the visitor is reading
      const M = U.msg;
      const slotRange = S.day.ranges[slotIdx()];
      const msg = [
        M.hello,
        '',
        `${M.name}: ${name}`,
        `${M.mobile}: ${digits}`,
        `${M.concern}: ${U.concerns[S.concern]}${S.tooth ? ` (${M.tooth} ${S.tooth})` : ''}`,
        `${M.preferred}: ${U.days[S.day.dow]}, ${S.day.date} ${U.months[S.day.month]} · ${U.slots[S.slot]}${slotRange ? ` (${fmtRange(slotRange)})` : ''}`,
        S.note.trim() ? `${M.note}: ${S.note.trim()}` : '',
      ].filter((l, i, a) => l || (i > 0 && a[i - 1])).join('\n');

      const pass = $('#pass');
      pass.classList.remove('is-stamped');
      void pass.offsetWidth;
      pass.classList.add('is-stamped');

      if (CONFIG.whatsapp) {
        window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        toast(U.toast.opening);
      } else {
        toast(U.toast.demo);
        console.info('[booking] message that would be sent:\n' + msg);
      }
    });

    syncChips();
    renderPass();

    onLang(() => {
      $$('.chip', chipWrap).forEach((b) => { b.textContent = P().concerns[b.dataset.c]; });
      dayBtns.forEach(([b, info]) => paintDay(b, info));
      paintSlots();
      renderPass(true);
    });
  }

  /* ---------------------------------------------------------
     12. Scroll reveal
     --------------------------------------------------------- */
  function initReveal() {
    const els = [...$$('[data-reveal]'), $('.foot-word')].filter(Boolean);
    if (!('IntersectionObserver' in window) || reduceMotion) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------
     Boot
     --------------------------------------------------------- */
  initLang();
  bindContacts();
  renderStatus();
  renderHours();
  setInterval(renderStatus, 60000);
  onLang(() => { renderStatus(); renderHours(); });
  initNav();
  initHeroTooth();
  initSmileMap();
  initTreatments();
  initShade();
  initSteps();
  initBooking();
  initReveal();
  document.documentElement.classList.remove('i18n-wait');
})();
