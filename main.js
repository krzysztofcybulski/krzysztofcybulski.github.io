/* ---------------------------------------------------------------
   Two small jobs: the Warsaw clock, and an address that is never
   written into the HTML.
   --------------------------------------------------------------- */

(function () {
  'use strict';

  /* Clock ----------------------------------------------------- */

  var clock = document.getElementById('clock');

  if (clock) {
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Warsaw',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (e) {
      fmt = null;
    }

    if (fmt) {
      var tick = function () {
        clock.textContent = fmt.format(new Date());
      };
      tick();
      // Re-sync on the minute boundary, then every minute after.
      setTimeout(function () {
        tick();
        setInterval(tick, 60000);
      }, 60000 - (Date.now() % 60000));
    } else {
      var place = document.getElementById('place');
      if (place) place.textContent = 'Warsaw';
    }
  }

  /* Year ------------------------------------------------------ */

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Address --------------------------------------------------- */
  /* Assembled from encoded halves on first sign of a human, so the
     served markup contains nothing a harvester can regex out.      */

  var mail = document.getElementById('mail');

  if (mail) {
    var built = false;

    var build = function () {
      if (built) return;
      built = true;
      var user = atob('a3J6eXN6dG9m');
      var host = atob('Y3lidWxza2kuY28=');
      mail.setAttribute('href', 'mailto:' + user + String.fromCharCode(64) + host);
      mail.removeAttribute('role');
    };

    ['pointerenter', 'pointerdown', 'focus', 'touchstart'].forEach(function (type) {
      mail.addEventListener(type, build, { passive: true });
    });

    // Any interaction with the page at all is enough of a signal.
    ['keydown', 'scroll', 'pointermove'].forEach(function (type) {
      addEventListener(type, build, { once: true, passive: true });
    });

    // Safety net: a click that somehow beat every listener above.
    mail.addEventListener('click', function (event) {
      if (!mail.hasAttribute('href')) {
        event.preventDefault();
        build();
        location.href = mail.getAttribute('href');
      }
    });

    // role="link" needs Enter wired up by hand.
    mail.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && !mail.hasAttribute('href')) {
        event.preventDefault();
        build();
        location.href = mail.getAttribute('href');
      }
    });
  }
})();
