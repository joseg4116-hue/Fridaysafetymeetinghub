/* DTEC "Field" logo intro. Put this right after <body>:
     <script src="dtec-intro.js" data-every="day"></script>
   with dtec-intro.mp4 in the same folder.
   data-every: "session" = once per browser session (default), "day" = once a day per device.
   Tap or press any key to skip. Add ?intro to the address to play it again.
   Never blocks the app: it steps aside if the video is slow, offline, or not allowed to play. */
(function () {
  var script = document.currentScript;
  if (!script) return;
  var KEY = 'dtec-intro', today = new Date().toDateString();
  var replay = /[?&]intro(&|=|$)/.test(location.search);
  try {
    var store = script.getAttribute('data-every') === 'day' ? localStorage : sessionStorage;
    if (!replay && store.getItem(KEY) === today) return;
    store.setItem(KEY, today);
  } catch (e) { if (!replay) return; }
  if (navigator.onLine === false) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var box = document.createElement('div');
  box.id = 'dtec-intro';
  box.setAttribute('aria-hidden', 'true');
  box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#2d2926;display:flex;align-items:center;' +
    'justify-content:center;overflow:hidden;cursor:pointer;opacity:1;transition:opacity .4s ease';
  var video = document.createElement('video');
  video.muted = true; video.defaultMuted = true; video.playsInline = true; video.autoplay = true;
  video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
  video.disablePictureInPicture = true;
  video.preload = 'auto';
  video.style.cssText = 'display:block;width:min(100vw,100vh,760px);height:auto;aspect-ratio:1;pointer-events:none';
  var hint = document.createElement('div');
  hint.textContent = 'Tap to skip · Toca para saltar';
  hint.style.cssText = 'position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 24px);text-align:center;' +
    'font:500 13px/1.4 system-ui,-apple-system,sans-serif;color:#fff;opacity:.6;pointer-events:none';
  box.appendChild(video); box.appendChild(hint);

  var closed = false, slow, cap;
  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(slow); clearTimeout(cap);
    document.removeEventListener('keydown', close, true);
    box.style.opacity = '0';
    // Stays in place while fading so a skip tap can't press a button underneath.
    setTimeout(function () { video.pause(); box.remove(); }, 420);
  }
  box.addEventListener('click', close);
  document.addEventListener('keydown', close, true);
  video.addEventListener('ended', close);
  video.addEventListener('error', close);
  video.addEventListener('playing', function () { clearTimeout(slow); });
  slow = setTimeout(close, 2500);
  cap = setTimeout(close, 10000);

  video.src = new URL('dtec-intro.mp4', script.src).href;
  document.documentElement.appendChild(box);
  var started = video.play();
  if (started && started.catch) started.catch(close);
})();
