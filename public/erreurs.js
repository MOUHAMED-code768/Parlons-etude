// « Signale les erreurs », en bas de chaque fiche. Envoi anonyme, lu dans l'écran Modération.
var bloc = document.getElementById("erreurs");
if (bloc) (function () {
  var f = bloc.querySelector("form"), etat = bloc.querySelector("[role=status]"), bouton = f.querySelector("button");
  bloc.hidden = false;
  document.querySelectorAll(".signaler").forEach(function (b) { b.hidden = false; });
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest(".signaler");
    if (!b) return;
    if (b.dataset.q) { f.ou.value = b.dataset.q; f.motif.value = "reponse"; }
    etat.textContent = "";
    bloc.scrollIntoView();
    f.ou.focus({ preventScroll: true });
  });
  f.onsubmit = function (ev) {
    ev.preventDefault();
    if (bouton.disabled) return;
    var message = f.message.value.trim();
    if (f.motif.value === "autre" && !message) { etat.textContent = "Explique l'erreur en quelques mots."; f.message.focus(); return; }
    bouton.disabled = true; etat.textContent = "Envoi…";
    fetch(bloc.dataset.api + "/rest/v1/rpc/signaler_erreur", {
      method: "POST",
      headers: { apikey: bloc.dataset.cle, "Content-Type": "application/json" },
      body: JSON.stringify({ p_page: bloc.dataset.page, p_question: f.ou.value === "" ? null : +f.ou.value, p_motif: f.motif.value, p_message: message }),
    }).then(function (r) {
      if (r.ok) { f.reset(); etat.textContent = "Merci ! On va vérifier et corriger."; return; }
      return r.text().then(function (t) { etat.textContent = /TROP_DE_SIGNALEMENTS/.test(t) ? "Beaucoup de signalements en ce moment. Réessaie plus tard." : "L'envoi n'a pas marché. Réessaie plus tard."; });
    }).catch(function () { etat.textContent = "Pas de connexion. Ton texte est gardé : réessaie."; })
      .then(function () { bouton.disabled = false; });
  };
})();
