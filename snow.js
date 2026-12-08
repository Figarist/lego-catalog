// Decorative falling snow for the Christmas season. Purely cosmetic:
// CSS-only animation (transform/opacity), no loop, no layout reads.
(function () {
  'use strict';
  const SNOW_UNTIL = '2027-01-10';
  const root = document.documentElement;
  if (root.dataset.snow === 'off') return;
  if (new Date().toISOString().slice(0, 10) > SNOW_UNTIL) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const GLYPHS = ['❄', '❅', '•'];
  const rnd = (min, max) => min + Math.random() * (max - min);

  function start() {
    if (document.querySelector('.snow')) return;
    const count = window.innerWidth < 600 ? 14 : 26;
    const layer = document.createElement('div');
    layer.className = 'snow';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < count; i++) {
      const f = document.createElement('span');
      const dur = rnd(9, 18);
      f.className = 'snow-flake';
      f.textContent = GLYPHS[i % GLYPHS.length];
      f.style.left = rnd(0, 100).toFixed(1) + '%';
      f.style.fontSize = Math.round(rnd(10, 22)) + 'px';
      f.style.opacity = rnd(0.35, 0.8).toFixed(2);
      f.style.animationDuration = dur.toFixed(1) + 's';
      f.style.animationDelay = '-' + rnd(0, dur).toFixed(1) + 's';
      f.style.setProperty('--sway', Math.round(rnd(12, 40)) * (i % 2 ? 1 : -1) + 'px');
      layer.appendChild(f);
    }
    document.body.appendChild(layer);
    // Save battery: pause the CSS animations while the tab is hidden.
    document.addEventListener('visibilitychange', () => {
      layer.classList.toggle('is-paused', document.hidden);
    });
  }

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
})();
