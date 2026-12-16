/* Delta Studio — interactive story carousels + Brevo forms.
   Progressive enhancement: without JS the rails still scroll natively
   (scroll-snap) and all step text is already in the DOM. */
(function () {
  'use strict';

  var pad2 = function (n) { return n < 10 ? '0' + n : String(n); };
  var pitchFor = function () { return window.innerWidth < 700 ? 116 : 168; };

  function setupJourney(section) {
    var rail = section.querySelector('[data-rail]');
    var track = section.querySelector('[data-track]');
    var counter = section.querySelector('[data-counter]');
    var dots = Array.prototype.slice.call(section.querySelectorAll('.dot'));
    var slides = Array.prototype.slice.call(section.querySelectorAll('.slide'));
    if (!rail || !track || !slides.length) return;

    var total = slides.length;
    var active = 0;
    var ticking = false;

    function render() {
      if (counter) counter.textContent = pad2(active + 1) + ' / ' + pad2(total);
      track.style.setProperty('--active', String(active));
      track.style.setProperty('--pitch', pitchFor() + 'px');
      for (var i = 0; i < dots.length; i++) {
        dots[i].classList.toggle('is-active', i === active);
        dots[i].setAttribute('aria-current', i === active ? 'true' : 'false');
      }
    }

    function measure() {
      var w = rail.clientWidth;
      if (!w) return;
      var next = Math.max(0, Math.min(total - 1, Math.round(rail.scrollLeft / w)));
      if (next !== active) { active = next; render(); }
      else { track.style.setProperty('--pitch', pitchFor() + 'px'); }
    }

    rail.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { ticking = false; measure(); });
    }, { passive: true });

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        var w = rail.clientWidth;
        if (rail.scrollTo) rail.scrollTo({ left: i * w, behavior: 'smooth' });
        else rail.scrollLeft = i * w;
        active = i; render();
      });
    });

    render();
    return { measure: measure, render: render };
  }

  /* ---- Forms → Brevo hosted forms ---------------------------------------
     Each <form data-brevo-form> posts to the Brevo form URL in data-action
     (set in src/content.mjs → site.brevo). Field names follow Brevo's
     conventions: EMAIL, FIRSTNAME, OPT_IN, plus the custom text attributes
     INTERESTS and MESSAGE. "email_address_check" is Brevo's honeypot. */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setupForm(form) {
    var status = form.querySelector('[data-form-status]');
    var submit = form.querySelector('[type="submit"]');
    var done = form.parentNode.querySelector('[data-form-done]');
    var msg = function (key) { return form.getAttribute('data-msg-' + key) || ''; };
    var submitLabel = submit ? submit.textContent : '';

    function say(text) { if (status) status.textContent = text; }

    function clearInvalid() {
      Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid]'), function (el) { el.removeAttribute('aria-invalid'); });
      Array.prototype.forEach.call(form.querySelectorAll('.consent.is-invalid'), function (el) { el.classList.remove('is-invalid'); });
    }

    function validate() {
      clearInvalid();
      var firstBad = null, problem = '';
      Array.prototype.forEach.call(form.querySelectorAll('input[required]:not([type="checkbox"]), textarea[required]'), function (el) {
        var v = el.value.trim();
        var bad = !v || (el.type === 'email' && !EMAIL_RE.test(v));
        if (bad) {
          el.setAttribute('aria-invalid', 'true');
          if (!firstBad) { firstBad = el; problem = v && el.type === 'email' ? msg('email') : msg('required'); }
        }
      });
      Array.prototype.forEach.call(form.querySelectorAll('input[type="checkbox"][required]'), function (el) {
        if (!el.checked) {
          el.setAttribute('aria-invalid', 'true');
          var wrap = el.closest('.consent'); if (wrap) wrap.classList.add('is-invalid');
          if (!firstBad) { firstBad = el; problem = msg('consent'); }
        }
      });
      if (firstBad) { say(problem); firstBad.focus(); return false; }
      return true;
    }

    function finish() {
      form.hidden = true;
      if (done) { done.hidden = false; done.focus(); }
    }

    function busy(on) {
      if (!submit) return;
      submit.disabled = on;
      submit.textContent = on ? msg('sending') : submitLabel;
    }

    form.addEventListener('input', function (e) {
      if (e.target.hasAttribute('aria-invalid')) e.target.removeAttribute('aria-invalid');
      var wrap = e.target.closest && e.target.closest('.consent');
      if (wrap) wrap.classList.remove('is-invalid');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      say('');
      if (!validate()) return;

      // Bots fill the hidden honeypot — pretend it worked, send nothing.
      var hp = form.querySelector('[name="email_address_check"]');
      if (hp && hp.value) { finish(); return; }

      var action = (form.getAttribute('data-action') || '').trim();
      if (!action) { say(msg('setup')); return; }

      var data = new FormData(form);
      var interests = data.getAll('interest');
      data.delete('interest');
      data.delete('CONSENT'); // contact-form consent is checked here, not stored in Brevo
      if (interests.length) data.set('INTERESTS', interests.join(', '));
      data.set('locale', form.getAttribute('data-locale') || 'sl');
      data.set('html_type', 'simple');

      busy(true);
      var url = action + (action.indexOf('?') === -1 ? '?' : '&') + 'isAjax=1';
      fetch(url, { method: 'POST', body: data })
        .then(function (res) {
          return res.json().catch(function () { return { success: res.ok }; });
        })
        .then(function (json) {
          busy(false);
          if (json && json.success === false) { say(msg('send')); return; }
          finish();
        })
        .catch(function () {
          // Brevo may not expose its response to other origins (CORS). The
          // request itself still went through, so treat it as sent — unless
          // the browser is offline.
          busy(false);
          if (navigator.onLine === false) { say(msg('send')); return; }
          finish();
        });
    });
  }

  function init() {
    var journeys = Array.prototype.slice.call(document.querySelectorAll('.journey'))
      .map(setupJourney).filter(Boolean);

    Array.prototype.forEach.call(document.querySelectorAll('form[data-brevo-form]'), setupForm);

    // Keep pitch/active in sync on resize.
    var rt;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(function () { journeys.forEach(function (j) { j.measure(); }); }, 120);
    });

    // Nudge muted autoplay videos that some browsers pause until interaction.
    Array.prototype.slice.call(document.querySelectorAll('video')).forEach(function (v) {
      v.muted = true;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
