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
