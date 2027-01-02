// Pages /fiches/ : filtre par série et bouton d'impression.
// Le choix S ou L reste sur l'appareil ; l'appli le transmet aussi avec ?serie=S ou ?serie=L.
var filtres = document.querySelector(".filtres");
function choisirSerie(s) {
  if (s !== "S" && s !== "L") return;
  try { localStorage.setItem("serie", s); } catch (e) {}
  document.documentElement.setAttribute("data-choix", s);
  if (!filtres) return;
  filtres.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.f === s); });
  document.querySelectorAll(".serie").forEach(function (x) { x.hidden = x.dataset.serie !== s; });
}
(function () {
  var s = (location.search.match(/[?&]serie=([SL])(&|$)/) || [])[1];
  try { s = s || localStorage.getItem("serie"); } catch (e) {}
  choisirSerie(s);
})();
if (filtres) filtres.onclick = function (ev) {
  var b = ev.target.closest("button");
  if (b) choisirSerie(b.dataset.f);
};
var imprimer = document.querySelector(".imprimer");
if (imprimer) imprimer.onclick = function () {
  document.querySelectorAll("main details").forEach(function (d) { d.open = true; });
  print();
};
// Quiz d'une fiche : on répond, la correction s'ouvre, le meilleur score reste sur l'appareil.
var quiz = document.querySelector(".quiz");
if (quiz) (function () {
  var questions = [].slice.call(quiz.querySelectorAll(".question")), score = quiz.querySelector(".score"), cle = "fiche-" + quiz.dataset.fiche, justes, faites;
  function meilleur(n) {
    try {
      var m = Math.min(questions.length, parseInt(localStorage.getItem(cle), 10) || 0);
      if (n > m) localStorage.setItem(cle, m = n);
      return m;
    } catch (e) { return n; }
  }
  function commencer() {
    justes = faites = 0;
    var m = meilleur(0);
    score.textContent = m ? "Ton meilleur score : " + m + "/" + questions.length : "";
    questions.forEach(function (q) {
      var choix = q.querySelector(".choix"), d = q.querySelector("details");
      d.open = false; d.hidden = true;
      [].slice.call(choix.children).map(function (b) { return [Math.random(), b]; }).sort(function (a, b) { return a[0] - b[0]; })
        .forEach(function (x) { x[1].className = ""; x[1].removeAttribute("aria-disabled"); choix.appendChild(x[1]); });
    });
  }
  quiz.onclick = function (ev) {
    var b = ev.target.closest("button");
    if (!b || b.classList.contains("signaler")) return;
    if (b.parentNode === score) { commencer(); quiz.scrollIntoView(); questions[0].querySelector("button").focus({ preventScroll: true }); return; }
    if (b.getAttribute("aria-disabled")) return;
    var q = b.closest(".question"), d = q.querySelector("details"), ok = b.hasAttribute("data-ok");
    q.querySelectorAll(".choix button").forEach(function (x) { x.setAttribute("aria-disabled", "true"); x.className = x.hasAttribute("data-ok") ? "juste" : x === b ? "faux" : "passe"; });
    d.hidden = false; d.open = true;
    d.querySelector("summary").textContent = ok ? "Bravo !" : "Pas tout à fait";
    faites++; if (ok) justes++;
    if (faites < questions.length) { score.textContent = faites + "/" + questions.length + " répondues"; return; }
    var m = meilleur(justes);
    score.textContent = "Ton score : " + justes + "/" + questions.length + (m > justes ? " (ton meilleur : " + m + ")" : "");
    var r = document.createElement("button"); r.type = "button"; r.textContent = "Recommencer"; score.appendChild(r);
  };
  commencer();
})();
