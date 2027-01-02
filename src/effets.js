// Effets de l'accueil et des pages publiques (fiches, vidéos). Le style est dans effets.css.
// Souris seulement : crayon et rond qui suit, boutons aimantés, cartes inclinées, lumière sur les cartes.
// Partout : apparition au défilement, retour en haut, menu qui se ferme tout seul.
// Animations réduites : il ne reste que le menu et le retour en haut.
const AIMANTS = ".acc-actions button, .acc-final button, .acc-bouton, .car-suite button, .bouton";
const CARTES = ".acc-tuile, .acc-etapes li, .cartes a";
const APPARAIT = ".acc-section:not(.car)>h2, .acc-section:not(.car)>.acc-kicker, .acc-tuile, .acc-etapes li, .acc-matieres li, .acc-appli, .acc-faq details, .acc-final, .cartes li, .appel";
const ACTIFS = "a, button, summary, label, input[type=range]";

export function effets() {
  const fin = [], html = document.documentElement;
  const sur = (cible, type, f, o) => { cible.addEventListener(type, f, o); fin.push(() => cible.removeEventListener(type, f, o)); };
  const calme = matchMedia("(prefers-reduced-motion:reduce)").matches;

  // Menu déroulant : un clic ailleurs, Échap ou la sortie au clavier le ferme.
  const fermer = (sauf) => document.querySelectorAll("details.menu[open]").forEach((m) => { if (!sauf || !m.contains(sauf)) m.open = false; });
  sur(document, "pointerdown", (ev) => fermer(ev.target));
  sur(document, "focusin", (ev) => fermer(ev.target));
  sur(document, "keydown", (ev) => {
    const m = ev.key === "Escape" && document.querySelector("details.menu[open]");
    if (m) { m.open = false; m.querySelector("summary").focus(); }
  });

  // Retour en haut : la roue du car tourne quand on défile.
  const haut = document.createElement("button");
  haut.type = "button"; haut.className = "fx-haut"; haut.hidden = true;
  haut.setAttribute("aria-label", "Revenir en haut"); haut.title = "Revenir en haut";
  haut.innerHTML = '<i></i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
  haut.onclick = () => {
    document.querySelector(".acc-barre summary, header .marque")?.focus({ preventScroll: true });
    scrollTo({ top: 0, behavior: calme ? "auto" : "smooth" });
  };
  document.body.append(haut); fin.push(() => haut.remove());
  const defiler = () => { haut.hidden = scrollY < 700; if (!calme) haut.firstChild.style.rotate = scrollY / 3 + "deg"; };
  sur(window, "scroll", defiler, { passive: true }); defiler();
  const ranger = () => fin.splice(0).forEach((f) => f());
  if (calme) return ranger;

  // Apparition : seulement ce qui est encore sous l'écran, pour ne jamais faire clignoter la page.
  const vus = [...document.querySelectorAll(APPARAIT)].filter((x) => x.getBoundingClientRect().top > innerHeight);
  const oeil = new IntersectionObserver((l) => {
    l.filter((x) => x.isIntersecting).forEach((x, i) => {
      oeil.unobserve(x.target); x.target.style.transitionDelay = Math.min(i, 5) * 70 + "ms"; x.target.classList.add("fx-la");
      setTimeout(() => { x.target.classList.remove("fx-cache", "fx-la"); x.target.style.transitionDelay = ""; }, 1100);
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  vus.forEach((x) => { x.classList.add("fx-cache"); oeil.observe(x); });
  // Au clavier, un élément caché qui reçoit le focus se montre aussitôt.
  sur(document, "focusin", (ev) => { const x = ev.target.closest(".fx-cache"); if (x) { oeil.unobserve(x); x.classList.remove("fx-cache", "fx-la"); } });
  fin.push(() => { oeil.disconnect(); vus.forEach((x) => x.classList.remove("fx-cache", "fx-la")); });
  if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return ranger;

  // Crayon à la place de la flèche (effets.css) et rond qui le suit en douceur.
  const rond = document.createElement("div");
  rond.className = "fx-rond"; rond.setAttribute("aria-hidden", "true");
  document.body.append(rond); html.classList.add("fx-souris");
  let x = 0, y = 0, rx = 0, ry = 0, raf = 0, carte = null, aimant = null;
  const suivre = () => {
    rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
    const arrive = Math.abs(x - rx) + Math.abs(y - ry) < 0.3;
    rond.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    raf = arrive ? 0 : requestAnimationFrame(suivre);
  };
  const lacher = () => {
    if (carte) ["--rx", "--ry"].forEach((v) => carte.style.removeProperty(v));
    if (aimant) aimant.style.translate = "";
    carte?.classList.remove("fx-vise"); carte = aimant = null;
  };
  sur(document, "pointermove", (ev) => {
    if (ev.pointerType !== "mouse") return;
    x = ev.clientX; y = ev.clientY;
    if (!rond.classList.contains("la")) { rx = x; ry = y; rond.classList.add("la"); }
    if (!raf) raf = requestAnimationFrame(suivre);
    const c = ev.target.closest?.(CARTES) || null, a = ev.target.closest?.(AIMANTS) || null;
    if (c !== carte || a !== aimant) { lacher(); carte = c; aimant = a; c?.classList.add("fx-vise"); }
    rond.classList.toggle("actif", !!ev.target.closest?.(ACTIFS));
    if (c) {
      const r = c.getBoundingClientRect(), u = (x - r.left) / r.width, v = (y - r.top) / r.height;
      c.style.setProperty("--mx", u * 100 + "%"); c.style.setProperty("--my", v * 100 + "%");
      c.style.setProperty("--rx", (0.5 - v) * 9 + "deg"); c.style.setProperty("--ry", (u - 0.5) * 9 + "deg");
    }
    if (a) { // le décalage déjà appliqué est retiré, sinon le bouton tremble
      const r = a.getBoundingClientRect(), [dx = 0, dy = 0] = (a.style.translate || "").split(" ").map(parseFloat).map((n) => n || 0);
      a.style.translate = `${((x - r.left + dx - r.width / 2) * 0.16).toFixed(1)}px ${((y - r.top + dy - r.height / 2) * 0.22).toFixed(1)}px`;
    }
  }, { passive: true });
  sur(document, "pointerdown", () => rond.classList.add("appuie"));
  sur(document, "pointerup", () => rond.classList.remove("appuie"));
  sur(html, "pointerleave", () => { lacher(); rond.classList.remove("la"); });
  fin.push(() => { lacher(); cancelAnimationFrame(raf); rond.remove(); html.classList.remove("fx-souris"); });
  return ranger;
}
