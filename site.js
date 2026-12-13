// En-tête et pied de page communs à toutes les pages de la vitrine, en français et en anglais.
{
  const RESERVER = 'https://reservation.gestionpa.ca/';
  const CONF = 'https://confidentialite.gestionpa.ca/';
  const en = document.documentElement.lang.startsWith('en');
  // Pages correspondantes : français (racine) et anglais (/en/)
  const paires = [
    ['index.html', 'index.html'],
    ['chalets.html', 'cottages.html'],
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
    bas: `© 2026 Les Chalets Gestion PA · CITQ reg. 312100 (Le21 - Kozy) and 300514 (Le4191 - Chevreuil) · Your information is used only to manage your stay: <a href="${CONF}">privacy policy</a> (in French).`
  } : {
    menu: [['index.html', 'Accueil'], ['chalets.html', 'Nos chalets'], ['activites.html', 'Les activités'], ['faq.html', 'FAQ'], ['blogue.html', 'Blogue'], ['nous-joindre.html', 'Nous joindre'], ['citq.html', 'CITQ']],
    conf: 'Confidentialité', reserver: 'Réserver', langue: 'English', code: 'en',
    intro: "Deux chalets de Lanaudière tenus par un hôte d'ici, Superhôte sur Airbnb.", direct: 'Réserver en direct',
    chalets: 'Nos chalets', region: 'À faire dans la région',
    info: 'Information', faq: 'Questions fréquentes', blogue: 'Blogue', citq: 'Enregistrement CITQ', politique: 'Politique de confidentialité',
    joindre: 'Nous joindre', toutes: 'Toutes les façons de nous joindre',
    bas: `© 2026 Les Chalets Gestion PA · Enr. CITQ 312100 (Le21 - Kozy) et 300514 (Le4191 - Chevreuil) · Vos renseignements servent seulement à gérer votre séjour : <a href="${CONF}">politique de confidentialité</a>.`
  };
  const lien = h => b + sans(h);
  const p = T.menu.map(m => lien(m[0]));
  const liens = T.menu.map(([h, t]) => `<a href="${lien(h)}"${h === ici ? ' aria-current="page"' : ''}>${t}</a>`).join('')
    + `<a href="${CONF}">${T.conf}</a><a class="langue" href="${autre}" lang="${T.code}" hreflang="${T.code}">${T.langue}</a>`;
  document.body.insertAdjacentHTML('afterbegin', `<header><div class="wrap">
    <a class="logo" href="${b}"><img src="/img/gestion-pa-horizontal.png" alt="Les Chalets Gestion PA"></a>
    <button id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav">${liens}<a class="btn" href="${RESERVER}">${T.reserver}</a></nav></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer><div class="wrap">
    <div><h4>Les Chalets Gestion PA</h4><p>${T.intro}</p><a class="btn" href="${RESERVER}">${T.direct}</a></div>
    <div><h4>${T.chalets}</h4><ul><li><a href="${p[1]}#kozy">Le21 - Kozy, Saint-Côme</a></li><li><a href="${p[1]}#chevreuil">Le4191 - Chevreuil, Chertsey</a></li><li><a href="${p[2]}">${T.region}</a></li></ul></div>
    <div><h4>${T.info}</h4><ul><li><a href="${p[3]}">${T.faq}</a></li><li><a href="${p[4]}">${T.blogue}</a></li><li><a href="${p[6]}">${T.citq}</a></li><li><a href="${CONF}">${T.politique}</a></li><li><a href="${autre}" lang="${T.code}">${T.langue}</a></li></ul></div>
    <div><h4>${T.joindre}</h4><ul><li><a href="tel:+15143168985">514 316-8985</a></li><li><a href="mailto:reservation@gestionpa.ca">reservation@gestionpa.ca</a></li><li><a href="${p[5]}">${T.toutes}</a></li></ul></div>
    <p class="bas">${T.bas}</p>
  </div></footer>`);
  const btn = document.getElementById('menu'), n = document.getElementById('nav');
  btn.addEventListener('click', () => { const o = n.classList.toggle('ouvert'); btn.setAttribute('aria-expanded', o); });
}
