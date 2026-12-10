/* =========================================================================
 * Jejak Huruf Ceria — Navigasi Aman Anak (Child-Safe Navigation)
 * -------------------------------------------------------------------------
 * HoldButton : tombol navigasi/pengaturan yang baru aktif setelah ditekan
 *              & ditahan 1,5 detik. Selama ditahan, cincin progres
 *              (conic-gradient via CSS var --p) terisi perlahan.
 *              Dilepas lebih awal → progres di-reset.
 * TapButton  : tombol aksi utama anak (sekali sentuh).
 * Lock global: selama anak sedang menelusuri di kanvas, semua tombol
 *              (tahan maupun sentuh) diabaikan, sehingga telapak tangan
 *              yang menempel di tepi layar tidak memicu apa pun.
 * ========================================================================= */
(function () {
  'use strict';

  const HOLD_MS = 1500;
  let locked = false;            // true saat jari sedang menelusuri kanvas
  const activeHolds = new Set(); // untuk membatalkan saat kunci aktif
  let hintTimer = null;

  function showHint(text) {
    const el = document.getElementById('holdHint');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  /**
   * @param {HTMLElement} el
   * @param {() => void} onConfirm
   * @param {{ holdMs?: number, enabled?: () => boolean }} [opts]
   */
  function makeHoldButton(el, onConfirm, opts = {}) {
    const holdMs = opts.holdMs || HOLD_MS;
    let pointerId = null;
    let startTime = 0;
    let raf = 0;
    let fired = false;
    let keyHolding = false;

    el.classList.add('hold-btn');
    if (!el.querySelector('.hold-ring')) {
      const ring = document.createElement('span');
      ring.className = 'hold-ring';
      ring.setAttribute('aria-hidden', 'true');
      el.appendChild(ring);
    }
    el.setAttribute('aria-description', 'Tekan dan tahan 1,5 detik');

    function setProgress(p) {
      el.style.setProperty('--p', p.toFixed(4));
    }

    function frame(now) {
      const p = Math.min(1, (now - startTime) / holdMs);
      setProgress(p);
      if (p >= 1) {
        fired = true;
        el.classList.remove('holding');
        el.classList.add('hold-done');
        if (navigator.vibrate) navigator.vibrate(30);
        window.JHC_AUDIO && window.JHC_AUDIO.confirm();
        stopTracking(false);
        setTimeout(() => {
          el.classList.remove('hold-done');
          setProgress(0);
        }, 350);
        onConfirm();
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    function begin() {
      if (locked || el.disabled || (opts.enabled && !opts.enabled())) return false;
      fired = false;
      startTime = performance.now();
      el.classList.add('holding');
      activeHolds.add(cancel);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
      return true;
    }

    function stopTracking(reset) {
      cancelAnimationFrame(raf);
      raf = 0;
      if (pointerId !== null && el.hasPointerCapture && el.hasPointerCapture(pointerId)) {
        try { el.releasePointerCapture(pointerId); } catch (e) { /* abaikan */ }
      }
      pointerId = null;
      keyHolding = false;
      activeHolds.delete(cancel);
      el.classList.remove('holding');
      if (reset) setProgress(0);
    }

    function cancel(showTip) {
      const elapsed = performance.now() - startTime;
      const wasActive = raf !== 0;
      stopTracking(true);
      if (showTip && wasActive && !fired && elapsed < holdMs) {
        showHint('Tahan tombol sampai lingkarannya penuh ⏳');
      }
    }

    el.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button > 0) return; // hanya klik utama/jari
      if (pointerId !== null) return;                     // satu jari per tombol
      e.preventDefault();
      if (!begin()) return;
      pointerId = e.pointerId;
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* abaikan */ }
    });

    const end = (e) => {
      if (e.pointerId !== pointerId) return;
      cancel(true);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', (e) => { if (e.pointerId === pointerId) cancel(false); });
    el.addEventListener('lostpointercapture', (e) => { if (e.pointerId === pointerId) cancel(false); });

    // Jari bergeser jauh keluar tombol → batalkan
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pointerId) return;
      const r = el.getBoundingClientRect();
      const pad = 24;
      if (e.clientX < r.left - pad || e.clientX > r.right + pad ||
          e.clientY < r.top - pad || e.clientY > r.bottom + pad) {
        cancel(false);
      }
    });

    // Klik biasa (mis. dari pembaca layar) tidak memicu apa pun
    el.addEventListener('click', (e) => e.preventDefault());

    // Keyboard: tahan Enter / Spasi 1,5 detik
    el.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && !keyHolding) {
        e.preventDefault();
        if (begin()) keyHolding = true;
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
      }
    });
    el.addEventListener('keyup', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && keyHolding) cancel(true);
    });
    el.addEventListener('blur', () => { if (keyHolding) cancel(false); });

    return { cancel: () => cancel(false) };
  }

  /** Tombol sekali sentuh untuk anak (tetap mengabaikan sentuhan saat sedang menelusuri). */
  function makeTapButton(el, onTap) {
    el.classList.add('tap-btn');
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (locked || el.disabled) return;
      window.JHC_AUDIO && window.JHC_AUDIO.pop();
      onTap(e);
    });
  }

  /** Dipanggil oleh game.js saat jari mulai/selesai menelusuri. */
  function setTracingLock(v) {
    locked = !!v;
    document.body.classList.toggle('tracing-active', locked);
    if (locked) Array.from(activeHolds).forEach((c) => c(false));
  }

  /* ---------- Cegah menu konteks & seleksi saat tekan lama ---------- */
  document.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('selectstart', (e) => {
    if (!(e.target instanceof HTMLInputElement)) e.preventDefault();
  });
  // Cegah "drag ghost" gambar/emoji
  document.addEventListener('dragstart', (e) => e.preventDefault());
  // Cegah pinch-zoom/gesture Safari yang bisa terpicu telapak tangan
  ['gesturestart', 'gesturechange'].forEach((t) =>
    document.addEventListener(t, (e) => e.preventDefault(), { passive: false })
  );

  window.JHC_SAFE_NAV = {
    HOLD_MS,
    makeHoldButton,
    makeTapButton,
    setTracingLock,
    isLocked: () => locked,
    showHint
  };
})();
