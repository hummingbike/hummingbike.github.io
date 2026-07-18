/* ============================================================
   hummingbike — language toggle (KO / EN)
   Text for both languages lives in the HTML as paired
   .lang-ko / .lang-en elements; CSS hides the inactive one.
   ============================================================ */
(function () {
  var KEY = 'hb-lang';
  var root = document.documentElement;

  function current() {
    var v = localStorage.getItem(KEY);
    return (v === 'en' || v === 'ko') ? v : 'ko';
  }

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    var btns = document.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-lang-btn') === lang;
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  // Set as early as possible (script is loaded in <head>) to avoid a flash.
  apply(current());

  document.addEventListener('DOMContentLoaded', function () {
    apply(current());
    var btns = document.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        apply(this.getAttribute('data-lang-btn'));
      });
    }
  });
})();
