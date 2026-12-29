/* Motion-cover video only loads and plays while visible. */
(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const poster = () => {
   const box = document.createElement('div');
   box.className = 'queen-motion-poster';
   box.innerHTML = '<video class="queen-motion-video" muted loop autoplay playsinline preload="none" poster="assets/queen-motion-poster.webp" aria-label="한옥련 모션 표지" data-motion-src="assets/queen-motion.mp4"></video>';
   return box;
 };
 document.querySelectorAll('.court-cover').forEach(el => {
   el.classList.add('has-queen-motion');
   el.insertBefore(poster(), el.firstChild);
 });
 const videos = [...document.querySelectorAll('.queen-motion-video')];
 const visible = new Set();
 const update = video => {
   if (reduced.matches || document.hidden || !visible.has(video)) {
     video.pause();
     return;
   }
   video.muted = true;
   video.defaultMuted = true;
   if (!video.getAttribute('src')) video.src = video.dataset.motionSrc;
   video.play().catch(() => { /* The poster remains visible if autoplay is unavailable. */ });
 };
 if ('IntersectionObserver' in window) {
   const observer = new IntersectionObserver(entries => {
     entries.forEach(entry => {
       if (entry.isIntersecting) visible.add(entry.target);
       else visible.delete(entry.target);
       update(entry.target);
     });
   }, {threshold: 0.08});
   videos.forEach(video => observer.observe(video));
 } else {
   videos.forEach(video => { visible.add(video); update(video); });
 }
 reduced.addEventListener?.('change', () => videos.forEach(update));
 document.addEventListener('visibilitychange', () => videos.forEach(update));
})();
