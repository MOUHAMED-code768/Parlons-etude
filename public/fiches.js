// Pages /fiches/ : filtre par série et bouton d'impression.
var filtres = document.querySelector(".filtres");
if (filtres) filtres.onclick = function (ev) {
  var b = ev.target.closest("button");
  if (!b) return;
  filtres.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
  document.querySelectorAll(".matiere").forEach(function (s) {
    var n = 0;
    s.querySelectorAll("li").forEach(function (li) {
      li.hidden = !!b.dataset.f && li.dataset.s.split(" et ").indexOf(b.dataset.f) < 0;
      if (!li.hidden) n++;
    });
    s.hidden = !n;
  });
};
var imprimer = document.querySelector(".imprimer");
if (imprimer) imprimer.onclick = function () {
  document.querySelectorAll("details").forEach(function (d) { d.open = true; });
  print();
};

// Fiche payante : si l'élève a un accès actif, on affiche le contenu à la place du plan.
var verrou = document.querySelector(".verrou");
if (verrou) {
  var etat = verrou.querySelector(".etat"), session = null;
  try { session = JSON.parse(localStorage.getItem("sb-shtrygqhuyopbzhamgqv-auth-token")); } catch (err) { /* pas connecté */ }
  if (session && session.access_token) {
    etat.textContent = "Vérification de ton accès…";
    fetch("/api/fiche?slug=" + encodeURIComponent(verrou.dataset.slug), { headers: { authorization: "Bearer " + session.access_token } }).then(function (r) {
      var cle = "fiche-" + verrou.dataset.slug;
      if (r.status === 200) return r.json().then(function (d) { sessionStorage.removeItem(cle); verrou.outerHTML = d.html; });
      // Connexion expirée : on passe une fois par l'appli, qui la renouvelle et revient ici.
      if (r.status === 401 && !sessionStorage.getItem(cle)) { sessionStorage.setItem(cle, "1"); location.replace("/?ouvrir=fiche." + verrou.dataset.slug); return; }
      sessionStorage.removeItem(cle);
      etat.textContent = r.status === 402 ? "" : r.status === 401 ? "Reconnecte-toi pour lire cette fiche." : "Impossible de vérifier ton accès. Réessaie dans un moment.";
    }).catch(function () { etat.textContent = "Pas de connexion. Vérifie ton réseau et recharge la page."; });
  }
}
