/* Two Clocks — live time in both cities, and a page whose daylight
   follows the biography: Gulf light until 2023, London light after. */

(function () {
  'use strict';

  /* --- the clocks ---------------------------------------------- */

  var CLOCKS = [
    { zone: 'Europe/London', time: 'clock-lon', label: 'zone-lon' },
    { zone: 'Asia/Dubai',    time: 'clock-dxb', label: 'zone-dxb' }
  ];

  function offsetLabel(zone, now) {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone,
      timeZoneName: 'longOffset'
    }).formatToParts(now);
    var name = parts.find(function (p) { return p.type === 'timeZoneName'; });
    if (!name) return '';
    // "GMT+04:00" -> "GMT+4", "GMT" stays "GMT"
    return name.value.replace(/([+-])0?(\d+):00$/, '$1$2');
  }

  function renderClocks() {
    var now = new Date();

    CLOCKS.forEach(function (c) {
      var timeEl = document.getElementById(c.time);
      var zoneEl = document.getElementById(c.label);
      if (!timeEl) return;

      var hm = new Intl.DateTimeFormat('en-GB', {
        timeZone: c.zone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now).split(':');

      timeEl.innerHTML = hm[0] + '<span class="clock__sep">:</span>' + hm[1];
      timeEl.setAttribute('aria-label', hm[0] + ':' + hm[1] + ' local time');
      if (zoneEl) zoneEl.textContent = offsetLabel(c.zone, now);
    });
  }

  renderClocks();
  setInterval(renderClocks, 15000);

  /* --- the daylight -------------------------------------------- */

  var lit = document.querySelectorAll('[data-city]');
  if (!lit.length || !('IntersectionObserver' in window)) return;

  var root = document.documentElement;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        root.setAttribute('data-light', entry.target.dataset.city);
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

  lit.forEach(function (el) { observer.observe(el); });
})();
