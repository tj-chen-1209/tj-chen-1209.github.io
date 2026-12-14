// Leave the native player in control when motion or data use is restricted.
(function () {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      (navigator.connection && navigator.connection.saveData)) return;

  document.querySelectorAll('.demo-gallery--previews video').forEach(function (video) {
    var resume = true;
    var observer = new IntersectionObserver(function (entries) {
      var entry = entries[entries.length - 1];
      if (entry.intersectionRatio >= 0.25) {
        if (resume && video.paused) {
          video.play().catch(function () {
            // The browser may require a user gesture to start playback.
          });
        }
      } else if (!video.paused) {
        video.pause();
      }
    }, { threshold: 0.25 });

    // A manual pause should persist when the visitor scrolls away and back.
    video.addEventListener('pause', function () {
      var rect = video.getBoundingClientRect();
      var visible = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
      if (visible >= rect.height * 0.25) resume = false;
    });
    video.addEventListener('play', function () { resume = true; });
    observer.observe(video);
  });
})();
