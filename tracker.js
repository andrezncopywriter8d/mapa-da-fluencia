/* ==========================================================================
   MAPA DA FLUÊNCIA — TRACKER PRIVADO DE UTMs & EVENTOS (UTMIFY PRIVADA)
   Respeita window.mdfMeasure (opt-out de privacidade) e preserva UTMs 30d.
   ========================================================================== */
(function () {
  'use strict';

  var ENDPOINT = 'https://athcbmpgridcnpseqeia.supabase.co/functions/v1/tracker-event';
  var STORAGE_KEY = 'mdf_utms_v1';
  var TTL_MS = 30 * 24 * 60 * 60 * 1000;
  var PARAM_KEYS = [
    'utm_source',
    'utm_campaign',
    'utm_medium',
    'utm_content',
    'utm_term',
    'utm_id',
    'src',
    'sck',
    'fbclid',
    'gclid',
  ];

  function canMeasure() {
    if (window.mdfMeasure === false) return false;
    if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return false;
    try {
      if (localStorage.getItem('mdf_no_ads') === '1') return false;
    } catch (_) {}
    return true;
  }

  if (!canMeasure()) return;

  function readCookie(name) {
    try {
      var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
      return m ? decodeURIComponent(m[1]) : '';
    } catch (_) {
      return '';
    }
  }

  function loadStoredUtms() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return {};
      if (parsed._exp && Date.now() > parsed._exp) {
        localStorage.removeItem(STORAGE_KEY);
        return {};
      }
      return parsed.data || {};
    } catch (_) {
      return {};
    }
  }

  function saveUtms(data) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ _exp: Date.now() + TTL_MS, data: data })
      );
    } catch (_) {}
  }

  function captureUtms() {
    var stored = loadStoredUtms();
    var params = new URLSearchParams(location.search);
    var updated = false;
    for (var i = 0; i < PARAM_KEYS.length; i++) {
      var k = PARAM_KEYS[i];
      var val = params.get(k);
      if (val && val.trim()) {
        stored[k] = val.trim().slice(0, 200);
        updated = true;
      }
    }
    if (updated) saveUtms(stored);
    return stored;
  }

  var utms = captureUtms();

  function decorateCheckoutLinks() {
    var keys = Object.keys(utms);
    if (!keys.length) return;
    var links = document.querySelectorAll('a[data-checkout="true"], a[href*="/checkout"], a[href*="checkout.html"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#') continue;
      try {
        var u = new URL(href, location.origin);
        for (var j = 0; j < keys.length; j++) {
          var k = keys[j];
          if (utms[k] && !u.searchParams.get(k)) {
            u.searchParams.set(k, utms[k]);
          }
        }
        a.href = u.href;
      } catch (_) {}
    }
  }

  function sendEvent(eventName, extra) {
    if (!canMeasure()) return;
    extra = extra || {};
    var fbp = readCookie('_fbp');
    var fbc = readCookie('_fbc') || (utms.fbclid ? 'fb.1.' + Date.now() + '.' + utms.fbclid : '');
    var payload = {
      event_name: eventName,
      event_id: extra.event_id || ('trk_' + eventName.toLowerCase() + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8)),
      page_url: location.href.slice(0, 250),
      referrer: (document.referrer || '').slice(0, 250),
      utm_source: utms.utm_source || '',
      utm_campaign: utms.utm_campaign || '',
      utm_medium: utms.utm_medium || '',
      utm_content: utms.utm_content || '',
      utm_term: utms.utm_term || '',
      fbclid: utms.fbclid || '',
      fbp: fbp,
      fbc: fbc,
      value_cents: extra.value_cents !== undefined ? extra.value_cents : 0,
      product_code: extra.product_code || 'mapa_da_fluencia',
    };
    try {
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
        mode: 'cors',
      }).catch(function () {});
    } catch (_) {}
  }

  window.mdfTracker = {
    getUtms: function () {
      return Object.assign({}, utms);
    },
    sendEvent: sendEvent,
  };

  function boot() {
    decorateCheckoutLinks();
    var path = (location.pathname || '/').toLowerCase();
    sendEvent('PageView');
    if (path.indexOf('checkout') !== -1) {
      sendEvent('InitiateCheckout', { value_cents: 3790, product_code: 'mapa_da_fluencia' });
    } else if (path === '/' || path.indexOf('index') !== -1) {
      sendEvent('ViewContent', { value_cents: 3790, product_code: 'mapa_da_fluencia' });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
