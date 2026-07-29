/* Two Clocks — live local time in both of his cities. */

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
})();
