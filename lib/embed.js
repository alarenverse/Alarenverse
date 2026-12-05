/* Alarenverse · page affichée dans LearnyBox
   La page prend toute sa hauteur dans la plateforme : un seul défilement, plus de « page dans la page ».
   Ne change rien tant que la plateforme n'a pas répondu (page ouverte seule, ou plateforme sans le script). */
(function () {
  if (window.self === window.top) return;
  var actif = false, dernier = 0;

  function hauteur() {
    var b = document.body, cs = getComputedStyle(b);
    return Math.ceil(b.getBoundingClientRect().height + parseFloat(cs.marginTop || 0) + parseFloat(cs.marginBottom || 0));
  }
  function envoyer() {
    if (!document.body) return;
    var h = hauteur();
    if (Math.abs(h - dernier) > 2) { dernier = h; window.parent.postMessage({ alv: 'hauteur', h: h }, '*'); }
  }
  function activer() {
    if (actif) return;
    actif = true;
    var st = document.createElement('style');
    st.textContent = 'html,body{min-height:0!important;height:auto!important;overflow:hidden!important}';
    document.head.appendChild(st);
    window.scrollTo = function () { window.parent.postMessage({ alv: 'haut' }, '*'); };
    dernier = 0;
    envoyer();
  }

  window.addEventListener('message', function (e) {
    if (e.source === window.parent && e.data && e.data.alv === 'ok') activer();
  });
  window.addEventListener('load', envoyer);
  window.addEventListener('resize', envoyer);
  document.addEventListener('DOMContentLoaded', function () {
    envoyer();
    if (window.ResizeObserver) new ResizeObserver(envoyer).observe(document.body);
  });
  setInterval(envoyer, 800);
})();
