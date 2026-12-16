// Closes the language menu on a click outside it or on Escape. The menu is a
// <details> element, so it opens and works without this script.
(function () {
  function closeAll(except) {
    document.querySelectorAll('details.lang-menu[open]').forEach(function (d) {
      if (d !== except) d.removeAttribute('open');
    });
  }
  document.addEventListener('click', function (e) {
    closeAll(e.target.closest ? e.target.closest('details.lang-menu') : null);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll(null);
  });
})();
