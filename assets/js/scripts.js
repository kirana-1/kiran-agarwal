/* =========================================================
   KIRAN AGARWAL — PORTFOLIO
   Motion level: subtle — center-detection for photo carousels.
   Degrades gracefully: without JS, all carousel photos remain
   fully visible and scrollable via native browser scroll-snap.
   ========================================================= */

(function () {
  if (!('IntersectionObserver' in window)) return;

  var reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  var carousels = document.querySelectorAll('[data-carousel]');

  carousels.forEach(function (carousel) {
    var items = carousel.querySelectorAll('.work-carousel__item');
    if (!items.length) return;

    if (reduceMotion) {
      items.forEach(function (item) {
        item.classList.add('is-active');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          entry.target.classList.toggle('is-active', entry.isIntersecting);
        });
      },
      {
        root: carousel,
        rootMargin: '0px -34% 0px -34%',
        threshold: 0.55,
      }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  });
})();