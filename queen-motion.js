/* Yeonhwi: autoplay, persistent manual replay, animated-image fallback. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const source = 'assets/queen-motion.mp4';
  const poster = 'assets/queen-motion-poster.webp';
  const fallback = 'assets/queen-motion-loop.webp';
  const media = new Map();
  let manualEnabled = false;
  const motionAllowed = () => !reduced.matches || manualEnabled;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'yeonhwi-motion-replay';
  button.textContent = '▶ 모션 커버 재생';
  button.setAttribute('aria-label', '한옥련 모션 커버 다시 재생');
  button.hidden = true;
  const style = document.createElement('style');
  style.textContent = `
    .yeonhwi-motion-replay{position:fixed;left:18px;bottom:19px;z-index:1000;padding:10px 16px;border:1px solid #c4a775;border-radius:8px;background:#14232cf2;color:#fff3db;font:600 13px/1.45 system-ui,sans-serif;box-shadow:0 4px 16px #0006;cursor:pointer;white-space:nowrap;}
    .yeonhwi-motion-replay:hover,.yeonhwi-motion-replay:focus-visible{background:#2d3e44;outline:2px solid #d6b57e;outline-offset:3px;}
    .yeonhwi-motion-replay[hidden]{display:none!important;}
    @media(max-width:600px){.yeonhwi-motion-replay{left:12px;bottom:calc(76px + env(safe-area-inset-bottom,0px));padding:9px 12px;}}
  `;
  document.head.append(style);
  document.body.append(button);
  const gateOpen = () => !document.documentElement.classList.contains('royal-entry-active');
  function visible(v, margin = 0) {
    const r = v.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > -margin &&
      r.top < innerHeight + margin && r.right > 0 && r.left < innerWidth;
  }
  function prepare(v) {
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.loop = true;
    v.setAttribute('muted',''); v.setAttribute('playsinline','');
    v.setAttribute('webkit-playsinline',''); v.preload = 'auto';
    if (!v.getAttribute('src')) v.src = v.dataset.motionSrc || source;
  }
  function fit(v, img) {
    const css = getComputedStyle(v);
    img.style.objectFit = css.objectFit;
    img.style.objectPosition = css.objectPosition;
  }
  function showFallback(v, state) {
    if (state.fallback || !motionAllowed() || !gateOpen() || !visible(v)) return;
    state.fallback = true;
    const img = document.createElement('img');
    img.alt = '';
    img.setAttribute('aria-hidden','true');
    img.className = 'queen-motion-video queen-motion-fallback';
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;visibility:hidden;';
    fit(v,img);
    state.img = img;
    img.onload = () => {
      if (!state.fallback || state.img !== img || !motionAllowed() || !v.isConnected) return;
      img.style.visibility = 'visible';
      v.style.visibility = 'hidden';
      v.pause();
    };
    img.onerror = () => { img.remove(); if(state.img!==img)return; state.img=null; state.fallback=false; state.started=0; v.style.visibility=''; };
    v.after(img);
    img.src = fallback;
  }
  function play(v,state,gesture=false) {
    if (state.fallback) return;
    if (state.pending && !gesture) return;
    if (!v.paused && v.readyState >= 3) return;
    prepare(v);
    if (!state.started) state.started = performance.now();
    state.pending = true;
    const attempt = ++state.attempt;
    let result;
    try { result=v.play(); } catch (_) { state.pending=false; showFallback(v,state); return; }
    Promise.resolve(result).catch(err => {
      if (attempt === state.attempt && visible(v) && gateOpen() && !document.hidden && motionAllowed() && err?.name!=='AbortError') {
        showFallback(v,state);
      }
    }).finally(() => { if (attempt === state.attempt) state.pending=false; });
  }
  function register(v) {
    if (media.has(v)) return;
    const state={pending:false,fallback:false,started:0,lastTime:-1,lastProgress:0,img:null,attempt:0};
    media.set(v,state);
    v.muted=true; v.defaultMuted=true; v.playsInline=true; v.loop=true;
    v.addEventListener('timeupdate',()=>{state.lastTime=v.currentTime;state.lastProgress=performance.now();});
    v.addEventListener('error',()=>showFallback(v,state));
    v.addEventListener('canplay',()=>schedule());
    observer?.observe(v);
  }
  function scan() {
    document.querySelectorAll('.court-cover:not(.has-queen-motion)').forEach(el=>{
      el.classList.add('has-queen-motion');
      const wrap=document.createElement('div');wrap.className='queen-motion-poster';
      const v=document.createElement('video');v.className='queen-motion-video';
      Object.assign(v,{muted:true,defaultMuted:true,playsInline:true,loop:true,autoplay:true,preload:'none',poster});
      v.setAttribute('aria-label','한옥련 모션 표지');v.dataset.motionSrc=source;
      wrap.append(v);el.prepend(wrap);
    });
    document.querySelectorAll('video.queen-motion-video').forEach(register);
  }
  function update() {
    scan();
    for (const [v,s] of media) {
      if (!v.isConnected) { observer?.unobserve(v);media.delete(v);continue; }
      if (!motionAllowed()) {
        v.pause();
        if (s.img) {s.img.remove();s.img=null;}
        s.fallback=false;v.style.visibility='';s.started=0;s.lastProgress=0;
        continue;
      }
      if (!gateOpen() || document.hidden || !visible(v)) {
        if (!v.paused) v.pause();
        s.started=0;s.lastProgress=0;
        if (gateOpen() && !document.hidden && visible(v,450) && !s.fallback) prepare(v);
        continue;
      }
      if (s.fallback) { if(s.img) fit(v,s.img);continue; }
      play(v,s);
      const now = performance.now();
      if (s.started && now-s.started > 6500 && (!s.lastProgress || now-s.lastProgress > 6500)) showFallback(v,s);
    }
    button.hidden = !gateOpen() || document.hidden || ![...media.keys()].some(v=>v.isConnected && visible(v));
  }
  let scheduled=false;
  function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;update();});}
  const observer='IntersectionObserver' in window?new IntersectionObserver(schedule):null;
  button.addEventListener('click', () => {
    if (!gateOpen() || document.hidden) return;
    manualEnabled = true;
    scan();
    for (const [v,s] of media) {
      if (!visible(v)) continue;
      // Return from the animated-image fallback to the actual video; retry in
      // the same user gesture, even if the prior autoplay promise is pending.
      s.attempt++;
      s.pending=false;
      if (s.img) { s.img.remove(); s.img=null; }
      s.fallback=false; s.started=0; s.lastProgress=0; s.lastTime=-1;
      v.style.visibility='';
      prepare(v);
      if (v.error) v.load();
      try { v.currentTime=0; } catch (_) {}
      // A click on a running cover is a real replay, not a no-op.
      v.pause();
      play(v,s,true);
    }
    schedule();
  });
  for(const event of ['hashchange','pageshow','resize','scroll'])window.addEventListener(event,schedule,{passive:true});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener?.('change',schedule);
  new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  setInterval(schedule,1000);
  update();
})();
