/* Yeonhwi: autoplay first, animated-image fallback, no play button. */
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const source = 'assets/queen-motion.mp4';
  const poster = 'assets/queen-motion-poster.webp';
  const fallback = 'assets/queen-motion-loop.webp';
  const media = new Map();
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
    if (state.fallback || reduced.matches || !gateOpen() || !visible(v)) return;
    state.fallback = true;
    const img = document.createElement('img');
    img.alt = '';
    img.setAttribute('aria-hidden','true');
    img.className = 'queen-motion-video queen-motion-fallback';
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;visibility:hidden;';
    fit(v,img);
    state.img = img;
    img.onload = () => {
      if (!state.fallback || reduced.matches || !v.isConnected) return;
      img.style.visibility = 'visible';
      v.style.visibility = 'hidden';
      v.pause();
    };
    img.onerror = () => { img.remove(); state.img=null; state.fallback=false; state.started=0; v.style.visibility=''; };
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
    let result;
    try { result=v.play(); } catch (_) { state.pending=false; showFallback(v,state); return; }
    Promise.resolve(result).catch(err => {
      if (visible(v) && gateOpen() && !document.hidden && !reduced.matches && err?.name!=='AbortError') {
        showFallback(v,state);
      }
    }).finally(() => { state.pending=false; });
  }
  function register(v) {
    if (media.has(v)) return;
    const state={pending:false,fallback:false,started:0,lastTime:-1,lastProgress:0,img:null};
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
      if (reduced.matches) {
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
  }
  let scheduled=false;
  function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;update();});}
  const observer='IntersectionObserver' in window?new IntersectionObserver(schedule):null;
  document.addEventListener('pointerdown',()=> {
    if(reduced.matches||!gateOpen()||document.hidden)return;
    for (const [v,s] of media) if(visible(v))play(v,s,true);
  },true);
  for(const event of ['hashchange','pageshow','resize','scroll'])window.addEventListener(event,schedule,{passive:true});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener?.('change',schedule);
  new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  setInterval(schedule,1000);
  update();
})();
