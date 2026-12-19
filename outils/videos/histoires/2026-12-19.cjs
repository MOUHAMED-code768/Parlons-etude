// Histoires du 19/12/2026 : méthode de travail (format « histoire », voir ../histoire.cjs).
const P = require("../pictos.cjs");
const G = 1300; // ligne du sol
const sol = { h: "", cls: "sol", x: 540, y: G, l: 940, anim: "fondu", sansSon: true };
const eleve = (x, o = {}) => ({ h: P.eleve(), x, y: G, l: 110, ancre: "bas", anim: "pop", ...o });
const nom = (x, t, o = {}) => ({ h: t, cls: "nom", x, y: G + 52, anim: "fondu", ...o });
const faisceau = (x, o = {}) => ({ h: P.faisceau(1150, 120, 380), x, y: G + 10, l: 380, ancre: "bas", anim: "fondu", sansSon: true, ...o });
const etiq = (t, o = {}) => ({ h: t, cls: "etiq", x: 540, y: 330, anim: "pop", ...o });
const petit = (t, x, y, o = {}) => ({ h: t, cls: "petit", x, y, anim: "fondu", ...o });
const compteur = (x, y, de, a, o = {}) => ({ x, y, compteur: { de, a, duree: o.duree || 1.6, apres: o.apres || "", avant: o.avant || "" }, anim: "fondu", cls: o.cls || "", p: o.p, d: o.d });
const txt = (cls, h, y, o = {}) => ({ h, cls, x: 540, y, l: 940, anim: "monte", ...o });

// Grille de jours qui s'allument un par un
const grille = (x0, y0, n, col, p, d) => Array.from({ length: n }, (_, i) => ({
  h: `<div class="case on"></div>`, x: x0 + (i % col) * 64, y: y0 + Math.floor(i / col) * 64, l: 50,
  anim: "pop", p, d: d + i * 0.07, sansSon: i % 7 !== 0,
}));

module.exports = [
  {
    slug: "methode-reviser-chaque-jour",
    post: { title: "Réviser la veille ne suffit pas", body: "Deux élèves, le même examen, deux méthodes. Pourquoi 20 minutes par jour battent une nuit blanche 🌙", matiere: "Autre" },
    ambiance: "sombre",
    plans: [
      { dit: ["Ce n'est pas la nuit avant l'examen qui fait ta note.", "C'est tout ce que tu fais les autres jours."], el: [
        sol, faisceau(470), eleve(400), { h: P.bureau(), x: 640, y: G, l: 320, ancre: "bas", anim: "fondu", sansSon: true },
        { h: P.cahierOuvert(), x: 650, y: G - 107, l: 190, ancre: "bas", anim: "pop", d: 0.3 },
        { h: P.lune(), x: 190, y: 520, l: 90, anim: "fondu" },
        etiq("La veille de l'examen", { d: 0.1, fin: { p: 1 } }),
        petit("Heures de sommeil", 850, 540, { d: 0.8 }), compteur(850, 630, 8, 3, { d: 0.8, apres: " h", duree: 2.2 }),
        etiq("Les autres jours", { p: 1, d: 0.3, cls: "etiq jaune" }),
      ]},
      { dit: ["Prends deux élèves.", "Même classe, même programme, et le même examen dans six mois."], el: [
        sol, eleve(320), eleve(760, { d: 0.25 }), nom(320, "Moussa", { d: 0.2 }), nom(760, "Awa", { d: 0.45 }),
        etiq("Même examen", { p: 1 }), petit("Examen dans", 540, 560, { p: 1, d: 0.5 }),
        compteur(540, 660, 0, 180, { p: 1, d: 0.5, apres: " jours", duree: 2 }),
      ]},
      { dit: ["Moussa attend la dernière semaine.", "Il révise toute la nuit, avec du café, et il a l'impression d'avoir tout vu."], el: [
        sol, faisceau(400), eleve(330, { anim: "fondu" }), nom(330, "Moussa"),
        { h: P.bureau(), x: 580, y: G, l: 320, ancre: "bas", anim: "fondu", sansSon: true },
        { h: P.cahierOuvert(), x: 560, y: G - 107, l: 180, ancre: "bas", anim: "pop", d: 0.2 },
        etiq("La dernière semaine"),
        { h: P.lune(), x: 180, y: 520, l: 90, anim: "fondu", p: 1 },
        ...[0, 1, 2].map((k) => ({ h: P.tasse(), x: 700, y: G - 107 - k * 64, l: 64, ancre: "bas", anim: "tombe", p: 1, d: 1.6 + k * 0.5 })),
        petit("Heures cette nuit", 850, 560, { p: 1 }), compteur(850, 650, 0, 9, { p: 1, apres: " h", duree: 3 }),
      ]},
      { dit: [{ dit: "Awa, elle, fait vingt minutes par jour.", st: "Awa, elle, fait <b>20 minutes</b> par jour." }, "Rien de spectaculaire. Mais tous les jours."], el: [
        sol, faisceau(800), eleve(800, { anim: "fondu" }), nom(800, "Awa"),
        etiq("Chaque jour", { cls: "etiq jaune" }),
        petit("Par jour", 800, 560, { d: 0.4 }), compteur(800, 650, 0, 20, { d: 0.4, apres: " min", cls: "jaune" }),
        ...grille(150, 600, 35, 7, 1, 0),
      ]},
      { dit: ["Le problème, c'est que le cerveau oublie vite ce qu'il ne voit qu'une fois.", "En quelques jours, une grande partie s'est déjà effacée."], el: [
        etiq("La courbe de l'oubli"),
        { h: P.courbe("M40 40 C 120 300, 260 420, 880 460"), x: 540, y: 820, l: 900, anim: "fondu", trace: 2.6, d: 0.3, sansSon: true },
        petit("Souvenir", 230, 515), petit("Temps →", 880, 1130),
        txt("moyen", "Vu <b>une seule fois</b><br>= vite oublié", 1240, { p: 1 }),
      ]},
      { dit: ["Mais chaque fois que tu revois une notion, ton souvenir remonte.", "Et à chaque révision, il descend moins vite."], el: [
        etiq("Revoir souvent", { cls: "etiq jaune" }),
        { h: P.courbe("M40 40 C 120 300, 260 420, 880 460"), x: 540, y: 820, l: 900, anim: "fondu", op: 0.25, sansSon: true },
        { h: P.courbe("M40 40 C 90 220, 150 290, 200 320 L200 50 C 270 190, 330 240, 380 260 L380 50 C 470 150, 540 190, 600 200 L600 50 C 700 110, 800 140, 880 150", P.J, false, 10), x: 540, y: 820, l: 900, anim: "fondu", trace: 4.5, d: 0.3 },
        petit("Souvenir", 230, 515), petit("Temps →", 880, 1130),
        txt("moyen", "Chaque révision<br><b>renforce</b> le souvenir", 1240, { p: 1 }),
      ]},
      { dit: [{ dit: "Vingt minutes par jour pendant six mois, ça fait soixante heures de travail.", st: "20 minutes par jour pendant 6 mois = <b>60 heures</b> de travail." }, "Et chaque notion, revue plusieurs fois."], el: [
        sol, faisceau(800), eleve(800, { anim: "fondu" }), nom(800, "Awa"),
        petit("Au total", 360, 560, { d: 0.3 }), compteur(360, 670, 0, 60, { d: 0.3, apres: " h", duree: 3.2, cls: "jaune" }),
        ...[0, 1, 2].map((k) => ({ h: P.coche(), x: 240 + k * 120, y: 880, l: 90, anim: "pop", p: 1, d: 0.3 + k * 0.35 })),
      ]},
      { dit: ["Le jour de l'examen, Moussa reconnaît les exercices… mais il ne sait plus les refaire.", "Awa, elle, s'en souvient."], el: [
        sol, etiq("Le jour de l'examen"),
        eleve(320, { anim: "fondu", fin: { p: 1 } }), eleve(320, { anim: "fondu", p: 1, op: 0.35, sansSon: true }), nom(320, "Moussa"),
        eleve(760, { anim: "fondu" }), nom(760, "Awa"),
        { h: P.feuille(4), x: 320, y: 800, l: 130, anim: "tombe", d: 0.3 }, { h: P.feuille(4), x: 760, y: 800, l: 130, anim: "tombe", d: 0.5 },
        { h: P.question(), x: 320, y: 1010, l: 90, anim: "pop", d: 2.6 },
        faisceau(760, { p: 1 }), { h: P.coche(), x: 760, y: 1010, l: 90, anim: "pop", p: 1, d: 0.3 },
      ]},
      { dit: ["La leçon est simple :", "ce n'est pas l'intensité qui gagne.", "C'est la régularité.", { dit: "Commence ce soir. Vingt minutes, pas plus.", st: "Commence ce soir. <b>20 minutes</b>, pas plus." }], el: [
        txt("gros", "Pas l'intensité.", 620, { p: 1, op: 0.45 }),
        txt("gros", "<b>La régularité.</b>", 820, { p: 2, anim: "pop" }),
        { h: P.horloge(), x: 540, y: 1130, l: 120, anim: "pop", p: 3 },
      ]},
    ],
  },
  {
    slug: "methode-se-tester",
    post: { title: "Relire son cours ne suffit pas : fais ça à la place", body: "Le piège de l'impression de savoir, et la méthode qui marche vraiment pour retenir 🧠", matiere: "Autre" },
    ambiance: "sombre",
    plans: [
      { dit: [{ dit: "Tu as relu ton cours trois fois.", st: "Tu as relu ton cours <b>3 fois</b>." }, "Tu as l'impression de le connaître par cœur.", "Et le jour du devoir : page blanche."], el: [
        sol, faisceau(470, { fin: { p: 2 } }), eleve(400), { h: P.bureau(), x: 640, y: G, l: 320, ancre: "bas", anim: "fondu", sansSon: true },
        { h: P.cahierOuvert(), x: 650, y: G - 107, l: 190, ancre: "bas", anim: "pop", d: 0.2 },
        petit("Relectures", 850, 540, { d: 0.3 }), compteur(850, 630, 0, 3, { d: 0.3, duree: 1.8 }),
        etiq("Je connais !", { p: 1, fin: { p: 2 } }),
        etiq("Page blanche", { p: 2, d: 0.2, cls: "etiq jaune" }),
        { h: P.feuille(0), x: 220, y: 820, l: 170, anim: "tombe", p: 2, d: 0.4 },
      ]},
      { dit: ["Ce n'est pas un problème d'intelligence.", "C'est un piège : l'impression de savoir."], el: [
        txt("moyen", "Pas un problème<br>d'<b>intelligence</b>", 620, { fin: { p: 1 } }),
        etiq("Le piège", { p: 1, cls: "etiq jaune" }),
        petit("Impression de savoir", 540, 700, { p: 1, d: 0.3 }),
        { h: P.jauge(P.B), x: 540, y: 790, l: 720, anim: "fondu", p: 1, d: 0.3, remplir: { a: 0.92, duree: 1.8 } },
      ]},
      { dit: ["Quand tu relis, tout te semble familier.", "Tu reconnais les mots. Mais reconnaître, ce n'est pas savoir les retrouver tout seul."], el: [
        { h: P.cahierOuvert(), x: 540, y: 1130, l: 260, anim: "pop" },
        petit("Reconnaître", 540, 560, { d: 0.3 }),
        { h: P.jauge(P.B), x: 540, y: 640, l: 720, anim: "fondu", d: 0.3, remplir: { a: 0.9, duree: 1.6 } },
        petit("Retrouver tout seul", 540, 810, { p: 1, d: 1.8 }),
        { h: P.jauge(P.J), x: 540, y: 890, l: 720, anim: "fondu", p: 1, d: 1.8, remplir: { a: 0.22, duree: 1.4 } },
      ]},
      { dit: ["Imagine deux élèves, avec le même cours, et une heure de travail chacun."], el: [
        sol, eleve(320), eleve(760, { d: 0.25 }), nom(320, "Ibou", { d: 0.2 }), nom(760, "Fatou", { d: 0.45 }),
        etiq("1 heure chacun", { d: 1.6 }), { h: P.horloge(), x: 540, y: 700, l: 150, anim: "pop", d: 1.9 },
      ]},
      { dit: ["Ibou relit et surligne.", "Tout devient jaune. Il se sent prêt."], el: [
        sol, faisceau(320), eleve(320, { anim: "fondu" }), nom(320, "Ibou"),
        { h: P.cahierOuvert(0), x: 700, y: 880, l: 380, anim: "pop", d: 0.2 },
        { h: P.cahierOuvert(2), x: 700, y: 880, l: 380, anim: "fondu", p: 1, sansSon: true },
        { h: P.cahierOuvert(4), x: 700, y: 880, l: 380, anim: "fondu", p: 1, d: 0.9, sansSon: true },
        etiq("Je suis prêt", { p: 1, d: 1.4 }),
      ]},
      { dit: ["Fatou, elle, ferme son cahier, et écrit de mémoire tout ce qu'elle sait.", "C'est dur. Elle bloque, elle vérifie, elle recommence."], el: [
        sol, faisceau(760), eleve(760, { anim: "fondu" }), nom(760, "Fatou"),
        { h: P.cahierFerme(), x: 500, y: G, l: 110, ancre: "bas", anim: "tombe", d: 0.8 },
        etiq("De mémoire", { d: 1.5, cls: "etiq jaune" }),
        { h: P.feuille(2), x: 330, y: 780, l: 200, anim: "fondu", d: 2.2 },
        { h: P.croix(), x: 470, y: 690, l: 80, anim: "pop", p: 1, d: 0.6, fin: { p: 1, d: 2.6 } },
        { h: P.feuille(6), x: 330, y: 780, l: 200, anim: "fondu", p: 1, d: 2.0, sansSon: true },
        { h: P.coche(), x: 470, y: 690, l: 80, anim: "pop", p: 1, d: 3.0 },
      ]},
      { dit: ["Cet effort, c'est exactement ce qui fait retenir.", "Chaque fois que tu vas chercher une information dans ta mémoire, tu la rends plus solide."], el: [
        etiq("L'effort de mémoire", { cls: "etiq jaune" }),
        { h: P.reseau(), x: 540, y: 800, l: 860, anim: "fondu", trace: 4.5, d: 0.4 },
        txt("moyen", "Plus tu cherches,<br><b>plus ça tient.</b>", 1230, { p: 1, d: 1 }),
      ]},
      { dit: ["Le jour du devoir, la question tombe.", "Ibou se dit : je l'ai vu… mais je ne sais plus.", "Fatou, elle, s'est déjà entraînée à la retrouver."], el: [
        sol, etiq("Le jour du devoir"),
        { h: P.feuille(4), x: 540, y: 640, l: 150, anim: "tombe", d: 0.3 },
        eleve(320, { anim: "fondu", fin: { p: 2 } }), eleve(320, { anim: "fondu", p: 2, op: 0.35, sansSon: true }), nom(320, "Ibou"),
        eleve(760, { anim: "fondu" }), nom(760, "Fatou"),
        { h: P.question(), x: 320, y: 1000, l: 90, anim: "pop", p: 1, d: 0.8 },
        faisceau(760, { p: 2 }), { h: P.coche(), x: 760, y: 1000, l: 90, anim: "pop", p: 2, d: 0.6 },
      ]},
      { dit: ["Alors, la prochaine fois : ferme ton cahier, et teste-toi.", "Si c'est difficile, c'est que ça marche."], el: [
        { h: P.cahierFerme(), x: 540, y: 520, l: 130, anim: "pop" },
        txt("gros", "Ferme ton cahier.<br><b>Teste-toi.</b>", 820, { d: 0.9 }),
        txt("moyen", "Si c'est dur,<br>c'est que <b>ça marche</b>.", 1180, { p: 1 }),
      ]},
    ],
  },
];
