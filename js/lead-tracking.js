/**
 * Single delegated GA4 qualify_lead listener for WhatsApp (wa.me) clicks.
 * Ensures G-2BF1WGE5QN records lead qualification events once per click without GTM duplication.
 */
(function () {
  if (window.__sreeWaLeadBound) return;
  window.__sreeWaLeadBound = true;

  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link) return;
    var href = link.getAttribute('href') || '';
    if (!/(?:^https?:\/\/)?(?:wa\.me\/|api\.whatsapp\.com\/)/i.test(href)) return;

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'qualify_lead', {
        event_category: 'engagement',
        event_label: window.location.pathname,
        link_url: href.split('?')[0],
        value: 1,
        currency: 'INR'
      });
    }
  }, { capture: true });
})();
