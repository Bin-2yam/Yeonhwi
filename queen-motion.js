/* Yeonhwi motion cover — reliable muted playback, with an explicit play fallback. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let userEnabled = false;
  try { userEnabled = sessionStorage.getItem('yeonhwi:cover-motion') === 'on'; } catch (_) {}
  const videos = new Set(), pending = new WeakSet(), blocked = new WeakSet(), waiting = new WeakMap();
  const source = 'assets/queen-motion.mp4';
  const poster = 'assets/queen-motion-poster.webp';
  const gateOpen = () => !document.documentElement.classList.contains('royal-entry-active');
  function shown(v, margin = 0) {
    const r = v.getBoundingClientRect(), h = innerHeight, w = innerWidth;
    return r.width > 0 && r.height > 0 &&
      r.bottom > -margin && r.top < h + margin && r.right > 0 && r.left < w;
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '▶ 모션 커버 재생';
  button.setAttribute('aria-label', '한옥련 모션 커버 재생');
  button.hidden = true;
  button.style.cssText = 'position:fixed;left:16px;bottom:24px;z-index:1000;padding:12px 17px;border:1px solid #a99168;border-radius:8px;color:#fff3db;background:#16252a;box-shadow:0 4px 20px #0006;font:600 14px/1.4 system-ui,sans-serif;cursor:pointer;';
  document.body.append(button);
  function available() {
    return gateOpen() && !document.hidden ? [...videos].filter(v => shown(v)) : [];
  }
  function refreshButton() {
    const visible = available();
    button.hidden = !visible.some(v => (reduced.matches && !userEnabled) ||
      blocked.has(v) || (v.paused && !pending.has(v)) ||
      (waiting.has(v) && performance.now() - waiting.get(v) > 3500 && v.readyState < 3));
  }
  function prepare(v) {
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.loop = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.preload = 'auto';
    if (!v.getAttribute('src')) v.src = v.dataset.motionSrc || source;
  }
  function play(v, fromGesture = false) {
    if (!gateOpen() || document.hidden || !shown(v) || (reduced.matches && !userEnabled)) return;
    if (pending.has(v) && !fromGesture) return;
    if (blocked.has(v) && !fromGesture) return;
    if (!v.paused && v.readyState >= 3) return;
    prepare(v);
    if (fromGesture) {
      blocked.delete(v);
      if (v.error) v.load();
    }
    pending.add(v);
    waiting.set(v, performance.now());
    let result;
    try { result = v.play(); } catch (_) {
      pending.delete(v); blocked.add(v); refreshButton(); return;
    }
    Promise.resolve(result).then(() => {
      blocked.delete(v);
    }).catch(() => {
      if (shown(v) && gateOpen() && !document.hidden) blocked.add(v);
    }).finally(() => {
      pending.delete(v);
      refreshButton();
    });
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(() => update()) : null;
  function register(v) {
    if (videos.has(v)) return;
    videos.add(v);
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.loop = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.addEventListener('playing', () => { blocked.delete(v); waiting.delete(v); refreshButton(); });
    v.addEventListener('error', () => { blocked.add(v); refreshButton(); });
    v.addEventListener('canplay', () => { if (!blocked.has(v)) play(v); refreshButton(); });
    v.addEventListener('pause', refreshButton);
    observer?.observe(v);
  }
  function scan() {
    document.querySelectorAll('.court-cover:not(.has-queen-motion)').forEach(el => {
      el.classList.add('has-queen-motion');
      const wrap = document.createElement('div');
      wrap.className = 'queen-motion-poster';
      const v = document.createElement('video');
      v.className = 'queen-motion-video';
      Object.assign(v,{muted:true,defaultMuted:true,playsInline:true,loop:true,autoplay:true,preload:'none',poster});
      v.setAttribute('aria-label','한옥련 모션 표지');
      v.dataset.motionSrc = source;
      wrap.append(v);
      el.prepend(wrap);
    });
    document.querySelectorAll('.queen-motion-video').forEach(register);
  }
  function update() {
    scan();
    for (const v of videos) {
      if (!v.isConnected) { observer?.unobserve(v); videos.delete(v); continue; }
      if (!gateOpen() || document.hidden || (reduced.matches && !userEnabled) || !shown(v)) {
        if (!v.paused) v.pause();
        if (gateOpen() && !document.hidden && !(reduced.matches && !userEnabled) && shown(v,450)) prepare(v);
      } else {
        play(v);
      }
    }
    refreshButton();
  }
  button.addEventListener('click', () => {
    userEnabled = true;
    try { sessionStorage.setItem('yeonhwi:cover-motion', 'on'); } catch (_) {}
    for (const v of available()) play(v, true);
    refreshButton();
  });
  // A real visitor gesture gives browsers an opportunity to allow inline playback.
  document.addEventListener('pointerdown', e => {
    if (e.target === button || (reduced.matches && !userEnabled)) return;
    for (const v of available()) play(v, true);
  }, true);
  for (const event of ['hashchange','pageshow','resize','scroll']) window.addEventListener(event, update, {passive:true});
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener?.('change', update);
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  // Route changes and delayed media loads may occur after the first observer callback.
  setInterval(update, 1200);
  update();
})();
