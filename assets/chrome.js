/* ASVA top bar: the phone menu. Escape closes it and gives focus back to the button. */
(function () {
  var bar = document.querySelector('.sitebar'), btn = bar && bar.querySelector('.sitebar-menu');
  if (!btn) return;
  function set(open) {
    bar.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Close' : 'Menu';
  }
  btn.addEventListener('click', function () {
    var open = !bar.classList.contains('open');
    set(open);
    if (open) { var a = bar.querySelector('.sitebar-nav a'); if (a) a.focus(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && bar.classList.contains('open')) { set(false); btn.focus(); }
  });
  bar.querySelectorAll('.sitebar-nav a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
})();
