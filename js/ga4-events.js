// GA4 event listeners for cooking.builtbyjoshstudio.com (copied from builtbyjoshstudio.com/js/ga4-events.js)
// Loaded as a separate shared block; does not modify the existing gtag init snippet.

(function () {
  'use strict';

  // -- 1. Etsy outbound clicks ------------------------------------------------
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link || !link.href) return;
    if (link.href.indexOf('etsy.com') === -1) return;
    if (typeof gtag === 'function') {
      gtag('event', 'etsy_click', {
        link_url: link.href,
        link_domain: 'etsy.com',
        link_text: (link.innerText || '').trim().substring(0, 100),
        outbound: true,
        transport_type: 'beacon'
      });
    }
  });

  // -- 1a. Kitchen Reference print clicks to Etsy (/prints/ pages). The links carry
  //        data-print-slug: the print's slug, or 'shop' for the shop / bundle link.
  //        etsy_click above fires for the same click; this one names the print.
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[data-print-slug]');
    if (!link || !link.href) return;
    if (link.href.indexOf('etsy.com') === -1) return;
    if (typeof gtag === 'function') {
      gtag('event', 'print_etsy_click', {
        print_slug: link.getAttribute('data-print-slug'),
        link_url: link.href,
        link_text: (link.innerText || '').trim().substring(0, 100),
        outbound: true,
        transport_type: 'beacon'
      });
    }
  });

  // -- 1b. Redbubble outbound clicks (same pattern; RB's own GA hookup is dead
  //        Universal Analytics, so our side of the funnel is the measurable side)
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link || !link.href) return;
    if (link.href.indexOf('redbubble.com') === -1) return;
    if (typeof gtag === 'function') {
      gtag('event', 'redbubble_click', {
        link_url: link.href,
        link_domain: 'redbubble.com',
        link_text: (link.innerText || '').trim().substring(0, 100),
        outbound: true,
        transport_type: 'beacon'
      });
    }
  });

  // -- 1c. YouTube outbound clicks (same pattern). The kitchen-videos page sends
  //        people to YouTube from several places per video -- the chapter deep-links,
  //        the real-time/uncut button, and "Watch on YouTube" -- so record which one
  //        was used and which video it pointed at.
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link || !link.href) return;
    if (link.href.indexOf('youtube.com') === -1 && link.href.indexOf('youtu.be') === -1) return;
    if (typeof gtag !== 'function') return;
    const m = link.href.match(/(?:v=|youtu\.be\/)([\w-]{11})/);
    const t = link.href.match(/[?&]t=(\d+)s/);
    gtag('event', 'youtube_click', {
      link_url: link.href,
      video_id: m ? m[1] : '',
      start_seconds: t ? parseInt(t[1], 10) : 0,
      link_kind: link.closest('.vid-chapters') ? 'chapter' : 'button',
      link_text: (link.innerText || '').trim().substring(0, 100),
      outbound: true,
      transport_type: 'beacon'
    });
  });

  // -- 1d. Gumroad outbound clicks + add_to_cart -----------------------------
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link || !link.href) return;
    if (link.href.indexOf('gumroad.com') === -1) return;
    if (typeof gtag !== 'function') return;
    const m = link.href.match(/gumroad\.com\/l\/([\w-]+)/);
    const itemName = link.getAttribute('data-item-name') || '';
    const value = parseFloat(link.getAttribute('data-item-price') || '0') || 0;
    gtag('event', 'gumroad_click', {
      link_url: link.href,
      link_domain: 'gumroad.com',
      product_slug: m ? m[1] : '',
      item_name: itemName,
      value: value,
      currency: 'USD',
      source_page: window.location.pathname,
      link_text: (link.innerText || '').trim().substring(0, 100),
      outbound: true,
      transport_type: 'beacon'
    });
    if (link.hasAttribute('data-item-id')) {
      gtag('event', 'add_to_cart', {
        currency: 'USD',
        value: value,
        items: [{
          item_id: link.getAttribute('data-item-id'),
          item_name: itemName || 'unknown',
          item_category: link.getAttribute('data-item-category') || 'Ebook',
          price: value,
          quantity: 1
        }],
        transport_type: 'beacon'
      });
    }
  });

  // -- 1e. Fourthwall outbound clicks (product pages, no add_to_cart) --------
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (!link || !link.href) return;
    if (link.href.indexOf('fourthwall.com') === -1) return;
    if (typeof gtag !== 'function') return;
    const m = link.href.match(/fourthwall\.com\/(?:products|collections)\/([\w-]+)/);
    const itemName = link.getAttribute('data-item-name') || '';
    const value = parseFloat(link.getAttribute('data-item-price') || '0') || 0;
    gtag('event', 'fourthwall_click', {
      link_url: link.href,
      link_domain: 'fourthwall.com',
      product_slug: m ? m[1] : '',
      item_name: itemName,
      value: value,
      currency: 'USD',
      source_page: window.location.pathname,
      link_text: (link.innerText || '').trim().substring(0, 100),
      outbound: true,
      transport_type: 'beacon'
    });
  });
})();
