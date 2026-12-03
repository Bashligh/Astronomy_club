/* ==========================================================================
   STARFIELD · slow, low-density, pauses off-screen and for reduced motion
   ========================================================================== */
(() => {
  'use strict';

  const canvas = document.getElementById('starfield');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = { width: 0, height: 0, stars: [], visible: true, frame: null, last: 0 };

  function makeStar(width, height) {
    const depth = 0.35 + Math.random() * 0.65;
    const warm = Math.random() > 0.72;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: (0.3 + Math.random() * 0.9) * depth,
      alpha: 0.18 + Math.random() * 0.62,
      phase: Math.random() * Math.PI * 2,
      speed: 0.3 + Math.random() * 1.1,
      drift: (0.6 + Math.random() * 1.8) * depth,
      warm
    };
  }

  function buildStars() {
    const target = Math.min(170, Math.max(48, Math.round((state.width * state.height) / 14500)));
    state.stars = Array.from({ length: target }, () => makeStar(state.width, state.height));
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    state.width = Math.max(1, rect.width);
    state.height = Math.max(1, rect.height);

    canvas.width = Math.round(state.width * dpr);
    canvas.height = Math.round(state.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    buildStars();
    draw(performance.now(), true);
  }

  function draw(time, still) {
    ctx.clearRect(0, 0, state.width, state.height);

    for (const star of state.stars) {
      const twinkle = still ? 1 : 0.62 + 0.38 * Math.sin(time * 0.0007 * star.speed + star.phase);
      const alpha = Math.min(0.9, star.alpha * twinkle);
      const color = star.warm ? '216, 201, 166' : '241, 241, 245';

      ctx.beginPath();
      ctx.fillStyle = 'rgba(' + color + ',' + alpha.toFixed(3) + ')';
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function step(time) {
    state.frame = null;
    if (!state.visible || document.hidden || reduceMotion) return;

    const delta = state.last ? Math.min(48, time - state.last) : 16;
    state.last = time;

    for (const star of state.stars) {
      star.y -= star.drift * delta * 0.0014;
      star.x += star.drift * delta * 0.0004;
      if (star.y < -2) { star.y = state.height + 2; star.x = Math.random() * state.width; }
      if (star.x > state.width + 2) star.x = -2;
    }

    draw(time, false);
    state.frame = window.requestAnimationFrame(step);
  }

  function play() {
    if (reduceMotion) {
      draw(performance.now(), true);
      return;
    }
    if (state.frame === null) {
      state.last = 0;
      state.frame = window.requestAnimationFrame(step);
    }
  }

  function pause() {
    if (state.frame !== null) {
      window.cancelAnimationFrame(state.frame);
      state.frame = null;
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        state.visible = Boolean(entries[0] && entries[0].isIntersecting);
        if (state.visible) play();
        else pause();
      },
      { threshold: 0 }
    );
    observer.observe(canvas);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else if (state.visible) play();
  });

  let resizeQueued = false;
  window.addEventListener('resize', () => {
    if (resizeQueued) return;
    resizeQueued = true;
    window.requestAnimationFrame(() => {
      resizeQueued = false;
      resize();
    });
  });

  resize();
  if (!('IntersectionObserver' in window)) play();
})();
