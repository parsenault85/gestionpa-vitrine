// En-tête et pied de page communs à toutes les pages de la vitrine, en français et en anglais.
{
  const RESERVER = 'https://reservation.gestionpa.ca/';
  const CONF = 'https://gestionpa.ca/confidentialite';
  // Pages Facebook et comptes Instagram, un par chalet
  const RESEAUX = [
    ['Le21 - Kozy', 'Kozy', 'https://www.facebook.com/profile.php?id=61551202591356', 'https://www.instagram.com/le21.kozy/'],
    ['Le4191 - Chevreuil', 'Chevreuil', 'https://www.facebook.com/profile.php?id=100047843510935', 'https://www.instagram.com/le4191.chevreuil/']
  ];
  const ICONE_FB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z"/></svg>';
  const ICONE_IG = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>';
  const en = document.documentElement.lang.startsWith('en');
  // Pages correspondantes : français (racine) et anglais (/en/)
  const paires = [
    ['index.html', 'index.html'],
    ['chalets.html', 'cottages.html'],
    ['chalet-kozy.html', 'cottage-kozy.html'],
    ['chalet-chevreuil.html', 'cottage-chevreuil.html'],
    ['activites.html', 'activities.html'],
    ['faq.html', 'faq.html'],
    ['blogue.html', 'blog.html'],
    ['nous-joindre.html', 'contact.html'],
    ['citq.html', 'citq.html']
  ];
  let ici = location.pathname.split('/').pop() || 'index.html';
  if (!ici.includes('.')) ici += '.html';
  const paire = paires.find(p => p[en ? 1 : 0] === ici) || paires[0];
  const sans = h => (h === 'index.html' ? '' : h);
  const autre = en ? '/' + sans(paire[0]) : '/en/' + sans(paire[1]);
  const b = en ? '/en/' : '/';
  const T = en ? {
    menu: [['index.html', 'Home'], ['cottages.html', 'Our cottages'], ['activities.html', 'Things to do'], ['faq.html', 'FAQ'], ['blog.html', 'Blog'], ['contact.html', 'Contact us'], ['citq.html', 'CITQ']],
    conf: 'Privacy', reserver: 'Book', langue: 'Français', code: 'fr',
    intro: 'Two cottages in Lanaudière run by a local host, Superhost on Airbnb.', direct: 'Book direct',
    chalets: 'Our cottages', region: 'Things to do in the area',
    info: 'Information', faq: 'Frequently asked questions', blogue: 'Blog', citq: 'CITQ registration', politique: 'Privacy policy (in French)',
    joindre: 'Contact us', toutes: 'All the ways to reach us',
    suivre: 'Follow us', fb: c => `${c} on Facebook`, ig: c => `${c} on Instagram`,
    bas: `© 2026 Les Chalets Gestion PA · CITQ reg. 312100 (Le21 - Kozy) and 300514 (Le4191 - Chevreuil) · Your information is used only to manage your stay: <a href="${CONF}">privacy policy</a> (in French).`
  } : {
    menu: [['index.html', 'Accueil'], ['chalets.html', 'Nos chalets'], ['activites.html', 'Les activités'], ['faq.html', 'FAQ'], ['blogue.html', 'Blogue'], ['nous-joindre.html', 'Nous joindre'], ['citq.html', 'CITQ']],
    conf: 'Confidentialité', reserver: 'Réserver', langue: 'English', code: 'en',
    intro: "Deux chalets de Lanaudière tenus par un hôte d'ici, Superhôte sur Airbnb.", direct: 'Réserver en direct',
    chalets: 'Nos chalets', region: 'À faire dans la région',
    info: 'Information', faq: 'Questions fréquentes', blogue: 'Blogue', citq: 'Enregistrement CITQ', politique: 'Politique de confidentialité',
    joindre: 'Nous joindre', toutes: 'Toutes les façons de nous joindre',
    suivre: 'Suivez-nous', fb: c => `Facebook du ${c}`, ig: c => `Instagram du ${c}`,
    bas: `© 2026 Les Chalets Gestion PA · Enr. CITQ 312100 (Le21 - Kozy) et 300514 (Le4191 - Chevreuil) · Vos renseignements servent seulement à gérer votre séjour : <a href="${CONF}">politique de confidentialité</a>.`
  };
  const lien = h => b + sans(h);
  const p = T.menu.map(m => lien(m[0]));
  const liens = T.menu.map(([h, t]) => `<a href="${lien(h)}"${h === ici ? ' aria-current="page"' : ''}>${t}</a>`).join('')
    + `<a class="langue" href="${autre}" lang="${T.code}" hreflang="${T.code}">${T.langue}</a>`;
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="wrap">
    <a class="logo" href="${b}"><img src="/img/gestion-pa-horizontal.png" alt="Les Chalets Gestion PA"></a>
    <a class="btn reserver-mobile" href="${RESERVER}">${T.reserver}</a>
    <button id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav">${liens}<a class="btn" href="${RESERVER}">${T.reserver}</a></nav></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap">
    <div><h4>Les Chalets Gestion PA</h4><p>${T.intro}</p><a class="btn" href="${RESERVER}">${T.direct}</a>
      <div class="social"><h4>${T.suivre}</h4>${RESEAUX.map(([nom, court, fb, ig]) => `<p><span>${nom}</span><a href="${fb}" aria-label="${T.fb(court)}" title="${T.fb(court)}">${ICONE_FB}</a><a href="${ig}" aria-label="${T.ig(court)}" title="${T.ig(court)}">${ICONE_IG}</a></p>`).join('')}</div></div>
    <div><h4>${T.chalets}</h4><ul><li><a href="https://reservation.gestionpa.ca/listing/123659">Le21 - Kozy, Saint-Côme</a></li><li><a href="https://reservation.gestionpa.ca/listing/123660">Le4191 - Chevreuil, Chertsey</a></li><li><a href="${p[2]}">${T.region}</a></li></ul></div>
    <div><h4>${T.info}</h4><ul><li><a href="${p[3]}">${T.faq}</a></li><li><a href="${p[4]}">${T.blogue}</a></li><li><a href="${p[6]}">${T.citq}</a></li><li><a href="${CONF}">${T.politique}</a></li><li><a href="${autre}" lang="${T.code}">${T.langue}</a></li></ul></div>
    <div><h4>${T.joindre}</h4><ul><li><a href="tel:+15143168985">514 316-8985</a></li><li><a href="mailto:reservation@gestionpa.ca">reservation@gestionpa.ca</a></li><li><a href="${p[5]}">${T.toutes}</a></li></ul></div>
    <p class="bas">${T.bas}</p>
  </div></footer>`);
  const btn = document.getElementById('menu'), n = document.getElementById('nav');
  btn.addEventListener('click', () => { const o = n.classList.toggle('ouvert'); btn.setAttribute('aria-expanded', o); });
}

/* Carrousel de la bannière d'accueil : fondu toutes les 5 s, une photo chargée à la fois, arrêt au survol et si l'animation est réduite. */
(function () {
  var boite = document.querySelector('[data-diapos]');
  if (!boite) return;
  var diapos = [].slice.call(boite.querySelectorAll('.diapo'));
  if (diapos.length < 2) return;
  var banniere = boite.parentNode;
  banniere.style.backgroundImage = 'none';
  var i = 0, minuterie = null;
  var calme = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function charger(n, puis) {
    var d = diapos[n];
    if (d.dataset.pret) { if (puis) puis(); return; }
    var im = new Image();
    im.onload = im.onerror = function () { d.style.backgroundImage = 'url(' + d.dataset.img + ')'; d.dataset.pret = '1'; if (puis) puis(); };
    im.src = d.dataset.img;
  }
  diapos[0].dataset.pret = '1';
  var nav = document.createElement('div');
  nav.className = 'diapos-nav';
  var prec = document.createElement('button'); prec.type = 'button'; prec.innerHTML = '&#8249;'; prec.setAttribute('aria-label', boite.dataset.prec);
  var suiv = document.createElement('button'); suiv.type = 'button'; suiv.innerHTML = '&#8250;'; suiv.setAttribute('aria-label', boite.dataset.suiv);
  var points = document.createElement('div'); points.className = 'points';
  diapos.forEach(function (d, n) {
    var b = document.createElement('button'); b.type = 'button';
    b.setAttribute('aria-label', boite.dataset.point + ' ' + (n + 1) + ' / ' + diapos.length);
    b.addEventListener('click', function () { aller(n); relancer(); });
    points.appendChild(b);
  });
  nav.appendChild(prec); nav.appendChild(points); nav.appendChild(suiv);
  banniere.appendChild(nav);
  function marquer() {
    [].forEach.call(points.children, function (b, n) { b.setAttribute('aria-current', n === i ? 'true' : 'false'); });
  }
  function aller(n) {
    n = (n + diapos.length) % diapos.length;
    charger(n, function () {
      diapos[i].classList.remove('active');
      i = n;
      diapos[i].classList.add('active');
      marquer();
      charger((i + 1) % diapos.length);
    });
  }
  function relancer() {
    clearInterval(minuterie);
    if (!calme) minuterie = setInterval(function () { aller(i + 1); }, 5000);
  }
  prec.addEventListener('click', function () { aller(i - 1); relancer(); });
  suiv.addEventListener('click', function () { aller(i + 1); relancer(); });
  banniere.addEventListener('mouseenter', function () { clearInterval(minuterie); });
  banniere.addEventListener('mouseleave', relancer);
  banniere.addEventListener('focusin', function () { clearInterval(minuterie); });
  banniere.addEventListener('focusout', relancer);
  document.addEventListener('visibilitychange', function () { if (document.hidden) clearInterval(minuterie); else relancer(); });
  marquer();
  window.addEventListener('load', function () { charger(1); });
  relancer();
})();
