/* Kitchen Reference print pages (/prints/<slug>/): the listing-photo gallery.
   Each thumbnail is a link to its full-size photo, so without this script it still works;
   with it, a click shows that photo in the main frame instead. Built by site-tools/gen_prints.py. */
(function () {
  'use strict';
  var gallery = document.querySelector('[data-print-gallery]');
  if (!gallery) return;
  var main = gallery.querySelector('[data-print-main]');
  if (!main) return;
  gallery.addEventListener('click', function (e) {
    var thumb = e.target.closest('[data-print-thumb]');
    // modified clicks (new tab, new window) keep the link's own behaviour
    if (!thumb || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    main.src = thumb.getAttribute('href');
    main.alt = thumb.getAttribute('data-alt') || '';
    gallery.querySelectorAll('[data-print-thumb][aria-current]').forEach(function (t) {
      t.removeAttribute('aria-current');
    });
    thumb.setAttribute('aria-current', 'true');
  });
})();
