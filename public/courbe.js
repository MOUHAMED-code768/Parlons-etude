// Fiche « La dérivation » : on glisse le point, la tangente suit (figure écrite par outils/courbe.cjs).
(function () {
  var s = document.querySelector(".courbe");
  if (!s) return;
  var q = function (c) { return s.querySelector(c); }, svg = q("svg"), barre = q("input"), texte = q(".defi p"), bouton = q(".defi button"), tire = false, defi = 0, trouves = [], gagne = false;
  var rond = function (v) { return Math.round(v * 1000) / 1000 || 0; };
  var fr = function (v) { return String(v).replace("-", "−").replace(".", ","); };
  var X = function (x) { return 105 + 75 * x; }, Y = function (y) { return 144 - 45 * y; };
  var f = function (a) { return rond(a * a * a - 3 * a * a + 2); }, d = function (a) { return rond(3 * a * a - 6 * a); };
  var DEFIS = [
    { q: "Défi 1 : trouve les deux points où la tangente est horizontale.", but: [0, 2] },
    { q: "Défi 2 : trouve le point où la pente vaut −3.", but: [1], bravo: "Bravo ! f ′(1) = 3 − 6 = −3. C'est là que la courbe descend le plus vite." },
    { q: "Défi 3 : trouve un point où la pente vaut 9.", ou: [-1, 3], bravo: "Bravo ! La pente vaut 9 en −1 et en 3 : deux points différents peuvent avoir des tangentes parallèles." }
  ];
  function dessiner() {
    var a = rond(+barre.value), y = f(a), m = d(a), p = rond(y - m * a), t = q(".tangente"), sens = m > 0 ? "monte" : m < 0 ? "descend" : "plat";
    t.setAttribute("y1", Y(y + m * (-1.4 - a))); t.setAttribute("y2", Y(y + m * (3.4 - a)));
    [q(".halo"), q(".point")].forEach(function (c) { c.setAttribute("cx", X(a)); c.setAttribute("cy", Y(y)); });
    q(".v-a").textContent = fr(a); q(".v-f").textContent = fr(y); q(".v-d").textContent = fr(m);
    s.setAttribute("data-sens", sens);
    q(".sens").textContent = (m > 0 ? "f ′(a) est positif : la courbe monte." : m < 0 ? "f ′(a) est négatif : la courbe descend." : "f ′(a) = 0 : la tangente est horizontale.")
      + " Tangente : y = " + (m ? (m === 1 ? "" : m === -1 ? "−" : fr(m)) + "x" + (p ? (p > 0 ? " + " : " − ") + fr(Math.abs(p)) : "") : fr(p)) + ".";
    barre.setAttribute("aria-valuetext", "a = " + fr(a) + ", pente " + fr(m));
  }
  function poser() { // on juge quand le doigt se lève, pas au passage
    if (gagne) return;
    var a = rond(+barre.value), D = DEFIS[defi];
    if ((D.but || D.ou).indexOf(a) < 0 || trouves.indexOf(a) >= 0) return;
    trouves.push(a);
    if (D.but && trouves.length < D.but.length) { texte.textContent = (a === 0 ? "Et d'un ! En 0, la courbe monte puis descend : c'est un maximum local." : "Et d'un ! En 2, la courbe descend puis monte : c'est un minimum local.") + " Il en reste un."; return; }
    gagne = true;
    if (!defi) s.classList.add("revele");
    texte.textContent = D.bravo || "Bravo ! Maximum local en 0, minimum local en 2. Regarde les couleurs : vert quand f ′ est positif, rouge quand f ′ est négatif.";
    bouton.textContent = defi < 2 ? "Défi suivant" : "Recommencer"; bouton.hidden = false;
  }
  function commencer(n) { defi = n; trouves = []; gagne = false; if (!n) s.classList.remove("revele"); texte.textContent = DEFIS[n].q; bouton.hidden = true; }
  function suivre(ev) {
    var r = svg.getBoundingClientRect(), x = ((ev.clientX - r.left) / r.width * 360 - 105) / 75;
    barre.value = Math.round(Math.min(3, Math.max(-1, x)) * 10) / 10; dessiner();
  }
  svg.onpointerdown = function (ev) { if (ev.button) return; tire = true; svg.setPointerCapture(ev.pointerId); suivre(ev); };
  svg.onpointermove = function (ev) { if (tire) suivre(ev); };
  svg.onpointerup = function () { if (tire) { tire = false; poser(); } };
  svg.onpointercancel = function () { tire = false; };
  barre.oninput = dessiner; barre.onchange = poser;
  bouton.onclick = function () { commencer((defi + 1) % 3); barre.focus({ preventScroll: true }); svg.scrollIntoView({ block: "nearest" }); };
  s.querySelectorAll(".commandes").forEach(function (c) { c.hidden = false; });
  s.classList.add("prete"); commencer(0); dessiner();
})();
