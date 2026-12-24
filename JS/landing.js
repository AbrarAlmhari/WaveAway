// Landing page: the pinned "you can" line and the scroll cue.
// The word whose middle is closest to the middle of "you can" is the current one;
// each word gets data-dist (its distance from the current word) and CSS fades it.
(function () {
  var label = document.getElementById('youcan-label');
  var list = document.getElementById('youcan-words');
  var cue = document.getElementById('scroll-cue');
  if (!label || !list) return;

  var words = Array.prototype.slice.call(list.children);
  var current = -1;
  var queued = false;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function sync() {
    queued = false;
    var box = label.getBoundingClientRect();
    var mid = box.top + box.height / 2;
    var best = 0, gap = Infinity;
    words.forEach(function (w, i) {
      var r = w.getBoundingClientRect();
      var g = Math.abs(r.top + r.height / 2 - mid);
      if (g < gap) { gap = g; best = i; }
    });
    if (best === current) return;
    current = best;
    words.forEach(function (w, i) { w.setAttribute('data-dist', String(Math.min(Math.abs(i - best), 3))); });
  }

  function queue() {
    if (!queued) { queued = true; requestAnimationFrame(sync); }
  }

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  sync();

  if (cue) {
    cue.addEventListener('click', function () {
      words[0].scrollIntoView({ block: 'center', behavior: reduced.matches ? 'auto' : 'smooth' });
    });
  }
})();
