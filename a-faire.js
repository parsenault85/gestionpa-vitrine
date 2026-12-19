// Bloc « À faire ce mois-ci » des fiches de chalet.
// Données : /a-faire.json (seul fichier à modifier chaque mois). Un élément disparaît seul après sa date « expire ».
// Bandeau : une activité à la fois, fondu doux toutes les 7 s, avec bouton Pause; arrêt au survol et au focus.
// Réduction des animations ou une seule activité : liste statique. Sans JavaScript : lien vers la page des activités.
(function () {
  var bloc = document.querySelector('[data-a-faire]');
  if (!bloc) return;
  var chalet = bloc.getAttribute('data-a-faire');
  var en = bloc.getAttribute('data-lang') === 'en';
  var T = en
    ? { pause: 'Pause', lecture: 'Play', prec: 'Previous', suiv: 'Next', tout: 'See all', source: 'Official site', compteur: function (i, n) { return i + ' of ' + n; } }
    : { pause: 'Pause', lecture: 'Lecture', prec: 'Précédente', suiv: 'Suivante', tout: 'Tout voir', source: 'Site officiel', compteur: function (i, n) { return i + ' sur ' + n; } };
  function aujourdhui() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function carte(a) {
    var L = en ? a.en : a.fr;
    return '<li class="ce-mois-item"><b>' + esc(L.titre) + '</b>' +
      '<span class="ce-mois-quand">' + esc(L.periode) + '</span>' +
      '<span class="ce-mois-lieu">' + esc(L.lieu) + '</span>' +
      (L.detail ? '<span>' + esc(L.detail) + '</span>' : '') +
      '<a href="' + esc(a.lien) + '" rel="noopener">' + T.source + '</a></li>';
  }
  fetch('/a-faire.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
    if (!data || !Array.isArray(data.activites)) return;
    var jour = aujourdhui();
    var liste = data.activites.filter(function (a) {
      var c = [].concat(a.chalet);
      return c.indexOf(chalet) > -1 && a.fr && a.en && a.expire >= jour && (!a.debut_affichage || a.debut_affichage <= jour) && /^https:\/\//.test(a.lien);
    }).slice(0, 4);
    if (!liste.length) return;                       // rien de valide : on garde le lien de repli
    var wrap = bloc.querySelector('.wrap');
    var repli = bloc.querySelector('.ce-mois-repli');
    var ul = document.createElement('ul');
    ul.className = 'ce-mois-liste';
    ul.innerHTML = liste.map(carte).join('');
    wrap.insertBefore(ul, repli);
    bloc.classList.add('pret');
    var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calme || liste.length < 2) return;           // liste statique
    // Mode bandeau
    var items = ul.children, i = 0, minuterie = null, enPause = false, survol = false;
    bloc.classList.add('bandeau');
    ul.setAttribute('aria-live', 'off');
    var nav = document.createElement('div');
    nav.className = 'ce-mois-nav';
    nav.innerHTML = '<button type="button" data-a="prec" aria-label="' + T.prec + '">‹</button>' +
      '<span class="ce-mois-compteur" aria-live="polite"></span>' +
      '<button type="button" data-a="suiv" aria-label="' + T.suiv + '">›</button>' +
      '<button type="button" data-a="pause" aria-pressed="false">' + T.pause + '</button>' +
      '<button type="button" data-a="tout">' + T.tout + '</button>';
    wrap.insertBefore(nav, repli);
    var compteur = nav.querySelector('.ce-mois-compteur'), bPause = nav.querySelector('[data-a="pause"]');
    function montrer(n) {
      i = (n + items.length) % items.length;
      for (var k = 0; k < items.length; k++) { items[k].classList.toggle('actif', k === i); items[k].setAttribute('aria-hidden', k === i ? 'false' : 'true'); }
      compteur.textContent = T.compteur(i + 1, items.length);
    }
    function arreter() { clearInterval(minuterie); minuterie = null; }
    function relancer() { arreter(); if (!enPause && !survol && !document.hidden) minuterie = setInterval(function () { montrer(i + 1); }, 7000); }
    nav.addEventListener('click', function (ev) {
      var a = ev.target.getAttribute && ev.target.getAttribute('data-a');
      if (a === 'prec') { montrer(i - 1); relancer(); }
      else if (a === 'suiv') { montrer(i + 1); relancer(); }
      else if (a === 'pause') { enPause = !enPause; bPause.textContent = enPause ? T.lecture : T.pause; bPause.setAttribute('aria-pressed', String(enPause)); relancer(); }
      else if (a === 'tout') { arreter(); bloc.classList.remove('bandeau'); for (var k = 0; k < items.length; k++) items[k].removeAttribute('aria-hidden'); nav.remove(); }
    });
    bloc.addEventListener('mouseenter', function () { survol = true; arreter(); });
    bloc.addEventListener('mouseleave', function () { survol = false; relancer(); });
    bloc.addEventListener('focusin', function () { survol = true; arreter(); });
    bloc.addEventListener('focusout', function () { survol = false; relancer(); });
    document.addEventListener('visibilitychange', relancer);
    montrer(0); relancer();
  }).catch(function () {});
})();
