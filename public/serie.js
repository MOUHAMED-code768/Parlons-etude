// Chargé avant la liste : la bonne série s'affiche tout de suite, sans montrer l'autre.
(function () {
  var s = (location.search.match(/[?&]serie=([SL])(&|$)/) || [])[1];
  try { s = s || localStorage.getItem("serie"); } catch (e) {}
  if (s === "S" || s === "L") document.documentElement.setAttribute("data-choix", s);
})();
