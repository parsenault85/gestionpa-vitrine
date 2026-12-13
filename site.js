// En-tête et pied de page communs à toutes les pages de la vitrine.
{
  const RESERVER = 'https://www.gestionpa.ca/';
  const CONF = 'https://confidentialite.gestionpa.ca/';
  const menu = [
    ['index.html', 'Accueil'],
    ['chalets.html', 'Nos chalets'],
    ['activites.html', 'Les activités'],
    ['faq.html', 'FAQ'],
    ['blogue.html', 'Blogue'],
    ['nous-joindre.html', 'Nous joindre'],
    ['citq.html', 'CITQ'],
    [CONF, 'Confidentialité']
  ];
  const ici = location.pathname.split('/').pop() || 'index.html';
  const liens = menu.map(([h, t]) => `<a href="${h}"${h === ici ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="wrap">
    <a class="logo" href="index.html"><img src="img/gestion-pa-horizontal.png" alt="Les Chalets Gestion PA"></a>
    <button id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav">${liens}<a class="btn" href="${RESERVER}">Réserver</a></nav></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap">
    <div><h4>Les Chalets Gestion PA</h4><p>Deux chalets de Lanaudière tenus par un hôte d'ici, Superhôte sur Airbnb.</p><a class="btn" href="${RESERVER}">Réserver en direct</a></div>
    <div><h4>Nos chalets</h4><ul><li><a href="chalets.html#kozy">Le21 - Kozy, Saint-Côme</a></li><li><a href="chalets.html#chevreuil">Le4191 - Chevreuil, Chertsey</a></li><li><a href="activites.html">À faire dans la région</a></li></ul></div>
    <div><h4>Information</h4><ul><li><a href="faq.html">Questions fréquentes</a></li><li><a href="blogue.html">Blogue</a></li><li><a href="citq.html">Enregistrement CITQ</a></li><li><a href="${CONF}">Politique de confidentialité</a></li></ul></div>
    <div><h4>Nous joindre</h4><ul><li><a href="tel:+15143168985">514 316-8985</a></li><li><a href="mailto:reservation@gestionpa.ca">reservation@gestionpa.ca</a></li><li><a href="nous-joindre.html">Toutes les façons de nous joindre</a></li></ul></div>
    <p class="bas">© 2026 Les Chalets Gestion PA · Enr. CITQ 312100 (Le21 - Kozy) et 300514 (Le4191 - Chevreuil) · Vos renseignements servent seulement à gérer votre séjour : <a href="${CONF}">politique de confidentialité</a>.</p>
  </div></footer>`);
  const b = document.getElementById('menu'), n = document.getElementById('nav');
  b.addEventListener('click', () => { const o = n.classList.toggle('ouvert'); b.setAttribute('aria-expanded', o); });
}
