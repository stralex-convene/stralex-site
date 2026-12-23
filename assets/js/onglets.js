/* Menu mobile : il se referme après un choix, un toucher ailleurs ou la touche Échap. */
(function () {
  var menu = document.querySelector('details.menu');
  if (!menu) return;
  menu.addEventListener('click', function (e) {
    if (e.target.closest('.menu__panneau a')) menu.open = false;
  });
  document.addEventListener('click', function (e) {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
})();

/* Onglets des mandats : sans JavaScript, tous les mandats s'affichent l'un sous l'autre. */
(function () {
  var liste = document.querySelector('.onglets');
  if (!liste) return;
  var onglets = Array.prototype.slice.call(liste.querySelectorAll('.onglet'));
  var panneaux = onglets.map(function (o) { return document.getElementById(o.getAttribute('aria-controls')); });
  var section = liste.closest('section');

  section.classList.add('avec-onglets');
  liste.hidden = false;
  var invite = section.querySelector('.onglets__invite');
  if (invite) invite.hidden = false;

  function activer(i, focus) {
    onglets.forEach(function (o, j) {
      var actif = i === j;
      o.setAttribute('aria-selected', actif ? 'true' : 'false');
      o.tabIndex = actif ? 0 : -1;
      panneaux[j].hidden = !actif;
    });
    if (focus) onglets[i].focus();
  }

  function indexDe(id) {
    for (var i = 0; i < panneaux.length; i++) if (panneaux[i].id === id || (id && onglets[i].dataset.alias === id)) return i;
    return -1;
  }

  onglets.forEach(function (o, i) {
    o.addEventListener('click', function (e) {
      e.preventDefault();
      activer(i, false);
      history.replaceState(null, '', '#' + panneaux[i].id);
    });
    o.addEventListener('keydown', function (e) {
      var n = onglets.length, k = null;
      if (e.key === 'ArrowRight') k = (i + 1) % n;
      else if (e.key === 'ArrowLeft') k = (i - 1 + n) % n;
      else if (e.key === 'Home') k = 0;
      else if (e.key === 'End') k = n - 1;
      if (k !== null) {
        e.preventDefault();
        activer(k, true);
        history.replaceState(null, '', '#' + panneaux[k].id);
      }
    });
  });

  function suivreAncre() {
    var i = indexDe(location.hash.slice(1));
    if (i < 0) return false;
    activer(i, false);
    section.scrollIntoView();
    return true;
  }

  window.addEventListener('hashchange', suivreAncre);
  if (!suivreAncre()) activer(0, false);
})();
