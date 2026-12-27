/* Kova Media · link.kovamedia.agency
   Interactions. No dependencies. The page still reads, links and saves the
   contact if this file is missing. */
(() => {
  'use strict';

  const doc = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const SHARE = {
    title: 'Sayed Sultani · Kova Media',
    text: 'Sayed Sultani, founder of Kova Media',
    url: 'https://link.kovamedia.agency/',
  };

  $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  const save = $('[data-save]');
  if (save) {
    let t = 0;
    save.addEventListener('click', () => {
      save.classList.add('is-done');
      if (navigator.vibrate) navigator.vibrate(8);
      clearTimeout(t);
      t = setTimeout(() => save.classList.remove('is-done'), 2400);
    });
  }

  const ua = navigator.userAgent || '';
  if (/Instagram|FBAN|FBAV|FB_IAB|FBIOS|musical_ly|TikTok|BytedanceWebview|LinkedInApp|Snapchat/i.test(ua)) {
    const tip = $('[data-inapp]');
    if (tip) {
      const b = $('[data-browser]', tip);
      if (b) b.textContent = /iPhone|iPad|iPod/i.test(ua) ? 'Safari' : 'Chrome';
      tip.hidden = false;
    }
  }

  const dlg = $('#share');
  const sheet = $('[data-sheet-panel]');
  const native = $('[data-native-share]');
  const copyBtn = $('[data-copy]');
  const live = $('[data-live]');
  const popover = matchMedia('(min-width: 700px)');
  let lastFocus = null;
  let closing = false;

  if (native && navigator.share && (!navigator.canShare || navigator.canShare(SHARE))) native.hidden = false;

  function open(from) {
    if (!dlg || dlg.open || typeof dlg.showModal !== 'function') return;
    lastFocus = from || document.activeElement;
    closing = false;
    sheet.style.transform = '';
    dlg.showModal();
    doc.classList.add('sheet-open');
    requestAnimationFrame(() => requestAnimationFrame(() => dlg.classList.add('is-open')));
  }

  function close() {
    if (!dlg.open || closing) return;
    closing = true;
    sheet.style.transition = '';
    sheet.style.transform = '';
    dlg.classList.remove('is-open');
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      sheet.removeEventListener('transitionend', onEnd);
      dlg.close();
      closing = false;
      doc.classList.remove('sheet-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };
    const onEnd = (e) => { if (e.target === sheet && e.propertyName === 'transform') done(); };
    sheet.addEventListener('transitionend', onEnd);
    setTimeout(done, reduce.matches ? 30 : 650);
  }

  $$('[data-share-open]').forEach((b) => b.addEventListener('click', () => open(b)));
  $$('[data-share-close]').forEach((b) => b.addEventListener('click', close));
  if (dlg) {
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  }

  if (native) {
    native.addEventListener('click', async () => {
      try { await navigator.share(SHARE); } catch (_) { /* the person closed the system sheet */ }
    });
  }

  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    dlg.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    ta.remove();
    return ok;
  }

  let copyTimer = 0;
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      let ok = false;
      try {
        await navigator.clipboard.writeText(SHARE.url);
        ok = true;
      } catch (_) {
        ok = legacyCopy(SHARE.url);
      }
      if (!ok) {
        live.textContent = 'Could not copy. The address is link.kovamedia.agency';
        return;
      }
      copyBtn.classList.add('is-copied');
      live.textContent = 'Link copied';
      if (navigator.vibrate) navigator.vibrate(8);
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => copyBtn.classList.remove('is-copied'), 1800);
    });
  }

  const project = (v, d = 0.998) => ((v / 1000) * d) / (1 - d);
  const rubber = (x, dim, c = 0.55) => (x * dim * c) / (dim + c * x);
  let drag = null;

  if (sheet) {
    sheet.addEventListener('pointerdown', (e) => {
      if (popover.matches || !dlg.classList.contains('is-open') || e.button > 0) return;
      if (e.target.closest('button, a')) return;
      drag = { id: e.pointerId, y0: e.clientY, dy: 0, on: false, s: [[e.timeStamp, e.clientY]] };
    });
    sheet.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dy = e.clientY - drag.y0;
      if (!drag.on) {
        if (Math.abs(dy) < 8) return;
        drag.on = true;
        sheet.setPointerCapture(e.pointerId);
        sheet.style.transition = 'none';
      }
      drag.dy = dy;
      const y = dy >= 0 ? dy : -rubber(-dy, sheet.offsetHeight);
      sheet.style.transform = `translate3d(0,${y}px,0)`;
      drag.s.push([e.timeStamp, e.clientY]);
      if (drag.s.length > 6) drag.s.shift();
    });
    const release = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag;
      drag = null;
      if (!d.on) return;
      const [ta, ya] = d.s[0];
      const [tb, yb] = d.s[d.s.length - 1];
      const v = tb > ta ? ((yb - ya) / (tb - ta)) * 1000 : 0;
      if (d.dy + project(v) > sheet.offsetHeight * 0.5 || v > 1100) {
        close();
      } else {
        sheet.style.transition = '';
        sheet.style.transform = '';
      }
    };
    sheet.addEventListener('pointerup', release);
    sheet.addEventListener('pointercancel', release);
  }
})();
