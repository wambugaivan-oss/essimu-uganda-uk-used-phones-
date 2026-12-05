/* Esimu Uganda conversion tracking.
 * Shared by public pages through assets/js/shell.js.
 * Admin pages are intentionally excluded.
 *
 * GA4 is configured with the existing property. Add the verified Meta
 * Pixel ID and Google Ads conversion ID/labels below before those tags
 * are activated. Never use sample or guessed IDs.
 */
(function () {
  'use strict';
  if (window.__essimuTrackingLoaded) return;
  window.__essimuTrackingLoaded = true;

  var CONFIG = {
    ga4MeasurementId: 'G-4LVJRL1YMP',
    metaPixelId: '',
    googleAdsId: '',
    googleAdsConversions: {
      whatsapp: '',
      phone_call: ''
    }
  };

  var hasGa4 = /^G-[A-Z0-9]+$/.test(CONFIG.ga4MeasurementId);
  var hasMeta = /^\d{5,}$/.test(CONFIG.metaPixelId);
  var hasAds = /^AW-\d+$/.test(CONFIG.googleAdsId);

  function loadScript(src, id) {
    if (document.getElementById(id)) return;
    var script = document.createElement('script');
    script.async = true;
    script.src = src;
    script.id = id;
    (document.head || document.documentElement).appendChild(script);
  }

  if (hasGa4 || hasAds) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    if (hasGa4) window.gtag('config', CONFIG.ga4MeasurementId);
    if (hasAds) window.gtag('config', CONFIG.googleAdsId);
    loadScript(
      'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(hasGa4 ? CONFIG.ga4MeasurementId : CONFIG.googleAdsId),
      'essimu-google-tag'
    );
  }

  if (hasMeta) {
    !function (f,b,e,v,n,t,s) {
      if (f.fbq) return;
      n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};
      if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];
      t=b.createElement(e);t.async=!0;t.src=v;
      s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s);
    }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
  }

  function trackContact(kind, anchor) {
    var label = (anchor.innerText || anchor.getAttribute('aria-label') || anchor.title || '').trim().slice(0, 120);
    var params = {
      contact_method: kind,
      link_url: anchor.href,
      link_text: label,
      page_location: window.location.href,
      page_title: document.title
    };

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', params);
      window.gtag('event', kind === 'whatsapp' ? 'whatsapp_click' : 'phone_call_click', params);
      var conversionLabel = CONFIG.googleAdsConversions[kind];
      if (hasAds && conversionLabel) {
        window.gtag('event', 'conversion', {
          send_to: CONFIG.googleAdsId + '/' + conversionLabel,
          value: 1,
          currency: 'UGX'
        });
      }
    }

    if (hasMeta && typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', { content_name: kind, content_category: 'contact' });
    }
  }

  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target : event.target.parentElement;
    if (!target || !target.closest) return;
    var anchor = target.closest('a[href]');
    if (!anchor) return;
    var href = (anchor.getAttribute('href') || '').trim();
    if (/^https?:\/\/(?:api\.)?wa\.me\//i.test(href) || /^https?:\/\/web\.whatsapp\.com\//i.test(href)) {
      trackContact('whatsapp', anchor);
    } else if (/^tel:/i.test(href)) {
      trackContact('phone_call', anchor);
    }
  }, true);
})();
