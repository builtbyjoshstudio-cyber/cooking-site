/* Hide upcoming "(drops ...)" labels once their release date arrives in America/Chicago time. */
(function () {
  'use strict';
  var els = document.querySelectorAll('[data-drop]');
  if (!els.length) return;
  try {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(new Date());
    var map = {};
    for (var i = 0; i < parts.length; i++) map[parts[i].type] = parts[i].value;
    var today = map.year + '-' + map.month + '-' + map.day;
    for (var j = 0; j < els.length; j++) {
      var drop = els[j].getAttribute('data-drop');
      if (drop && today >= drop) els[j].hidden = true;
    }
  } catch (e) {}
})();
