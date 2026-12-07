// Menu: alles staat uitgeklapt. Wat iemand inklapt, blijft dicht tijdens het bezoek
// (behalve als de huidige pagina erin zit).
jtd.onReady(function () {
  var sleutel = 'menu-ingeklapt';
  var dicht = [];
  try { dicht = JSON.parse(sessionStorage.getItem(sleutel)) || []; } catch (e) {}

  function naam(knop) {
    return knop.parentNode.querySelector('.nav-list-link').getAttribute('href');
  }

  document.querySelectorAll('.site-nav .nav-list-expander').forEach(function (knop) {
    var item = knop.parentNode;
    if (dicht.indexOf(naam(knop)) === -1) item.classList.add('active');
    knop.setAttribute('aria-expanded', item.classList.contains('active'));
    knop.addEventListener('click', function () {
      // Just the Docs klapt zelf in en uit, pas na deze handler
      var wasOpen = item.classList.contains('active');
      dicht = dicht.filter(function (n) { return n !== naam(knop); });
      if (wasOpen) dicht.push(naam(knop));
      try { sessionStorage.setItem(sleutel, JSON.stringify(dicht)); } catch (e) {}
    });
  });

  document.documentElement.classList.add('menu-klaar');
});
