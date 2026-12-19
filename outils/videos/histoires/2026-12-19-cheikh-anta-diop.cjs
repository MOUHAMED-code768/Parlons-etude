// Portrait : Cheikh Anta Diop (voix externe enregistrée sur Fish Audio, voir voix-externes/).
// Les phrases sont exactement celles lues par la voix : aligner.py les cale sur l'enregistrement.
const P = require("../pictos.cjs");
const G = 1300;
const sol = { h: "", cls: "sol", x: 540, y: G, l: 940, anim: "fondu", sansSon: true };
const eleve = (x, o = {}) => ({ h: P.eleve(), x, y: G, l: 110, ancre: "bas", anim: "pop", ...o });
const faisceau = (x, o = {}) => ({ h: P.faisceau(1150, 120, 380), x, y: G + 10, l: 380, ancre: "bas", anim: "fondu", sansSon: true, ...o });
const etiq = (t, o = {}) => ({ h: t, cls: "etiq", x: 540, y: 330, anim: "pop", ...o });
const petit = (t, x, y, o = {}) => ({ h: t, cls: "petit", x, y, anim: "fondu", ...o });
const txt = (cls, h, y, o = {}) => ({ h, cls, x: 540, y, l: 940, anim: "monte", ...o });
const pic = (h, x, y, l, o = {}) => ({ h, x, y, l, anim: "pop", ...o });

module.exports = [
  {
    slug: "portrait-cheikh-anta-diop",
    post: { title: "Cheikh Anta Diop : de Thieytou à l'université", body: "On lui a refusé un jury pour sa thèse. Il a changé le regard sur l'histoire de l'Afrique 🌍", matiere: "Histoire-Géo" },
    ambiance: "sombre",
    voix: "voix-externes/cheikh-anta-diop.ogg",
    plans: [
      { dit: ["On lui a dit que sa thèse ne serait jamais soutenue.", "Il en a fait un livre qui a changé le regard sur l'Afrique."], el: [
        pic(P.feuille(6), 540, 760, 230, { anim: "tombe", d: 0.2, fin: { p: 1 } }),
        pic(P.croix(), 650, 640, 110, { d: 1.4, fin: { p: 1 } }),
        etiq("Thèse refusée", { d: 1.6, fin: { p: 1 } }),
        faisceau(540, { p: 1 }), pic(P.livre(), 540, 820, 250, { p: 1, d: 0.2 }),
        etiq("Un livre", { p: 1, d: 0.6, cls: "etiq jaune" }),
      ]},
      { dit: ["Sénégal, 1923.", "Un garçon naît à Thieytou, près de Diourbel.", "Il apprend le Coran, puis il entre à l'école française.", "Il est brillant. Partout."], el: [
        sol, etiq("Sénégal · 1923"),
        pic(P.kase(), 330, G, 260, { ancre: "bas", p: 1 }),
        eleve(620, { p: 1, d: 0.6, l: 80 }), petit("Thieytou", 330, G + 52, { p: 1, d: 0.3 }),
        pic(P.cahierOuvert(), 800, 960, 200, { p: 2 }),
        ...[0, 1, 2].map((k) => pic(P.coche(), 680 + k * 120, 760, 80, { p: 3, d: k * 0.25 })),
      ]},
      { dit: ["En 1946, il part à Paris.", "Il étudie la philosophie, la chimie… et même la physique nucléaire."], el: [
        etiq("1946 · Paris"),
        { h: P.avion(), x: 540, y: 560, l: 240, anim: "monte", d: 0.3 },
        petit("Philosophie", 540, 760, { p: 1, anim: "monte" }),
        petit("Chimie", 540, 840, { p: 1, d: 1.2, anim: "monte" }),
        pic(P.atome(), 540, 1040, 200, { p: 1, d: 2.2 }),
        petit("Physique nucléaire", 540, 1190, { p: 1, d: 2.4, anim: "monte" }),
      ]},
      { dit: ["Il s'appelle Cheikh Anta Diop."], attente: 0.9, el: [
        sol, faisceau(540), eleve(540, { anim: "fondu" }),
        txt("gros", "Cheikh<br><b>Anta Diop</b>", 700, { d: 0.5, anim: "pop" }),
      ]},
      { dit: ["Une question l'obsède : et si l'Égypte des pharaons était une civilisation africaine… noire ?"], el: [
        etiq("Une question", { cls: "etiq jaune" }),
        faisceau(540, { y: 1180 }), pic(P.pyramide(), 540, 900, 560, { anim: "monte", d: 0.4 }),
        pic(P.question(), 540, 560, 110, { d: 2.8 }),
      ]},
      { dit: ["À l'époque, presque personne ne veut l'entendre.", "Pour sa thèse, il ne trouve pas de jury.", "Alors il publie ses idées."], el: [
        sol, eleve(540, { anim: "fondu" }),
        ...[150, 260, 820, 930].map((x, k) => eleve(x, { anim: "fondu", op: 0.3, l: 90, d: 0.2 + k * 0.15, sansSon: true })),
        etiq("Pas de jury", { p: 1, fin: { p: 2 } }),
        pic(P.croix(), 540, 900, 100, { p: 1, d: 0.3, fin: { p: 2 } }),
        etiq("Il publie", { p: 2, cls: "etiq jaune" }),
        pic(P.livre(), 540, 900, 150, { p: 2, d: 0.2 }),
      ]},
      { dit: ["1954 : « Nations nègres et culture ».", "Le livre fait scandale.", "Et il fait le tour de l'Afrique."], el: [
        etiq("1954"),
        faisceau(540, { y: 1000 }), pic(P.livre(), 540, 680, 230),
        txt("moyen", "« Nations nègres<br>et culture »", 960, { d: 0.4 }),
        etiq("Scandale", { p: 1, y: 1120, cls: "etiq jaune" }),
        ...[[160, 520], [920, 520], [130, 860], [950, 860], [220, 1180], [860, 1180]].map(([x, y], k) => pic(P.livre(), x, y, 90, { p: 2, d: k * 0.2, sansSon: k % 2 === 1 })),
      ]},
      { dit: ["Il ne lâche rien.", "En 1960, il obtient enfin son doctorat à la Sorbonne."], el: [
        sol, faisceau(540), eleve(540, { anim: "fondu" }),
        etiq("1960 · Sorbonne", { p: 1 }),
        pic(P.diplome(), 540, 760, 300, { p: 1, d: 0.8 }),
      ]},
      { dit: ["Il rentre à Dakar.", "Et là, il construit ce qui manquait : un laboratoire de datation au carbone 14.", "L'un des premiers d'Afrique."], el: [
        etiq("Retour à Dakar"),
        { h: P.avion(), x: 540, y: 560, l: 200, anim: "monte", d: 0.2, fin: { p: 1 } },
        pic(P.fiole(), 400, 820, 210, { p: 1, d: 0.8 }),
        { h: "C<b>14</b>", cls: "gros", x: 700, y: 820, anim: "pop", p: 1, d: 2.6 },
        etiq("L'un des premiers d'Afrique", { p: 2, y: 1150, cls: "etiq jaune" }),
      ]},
      { dit: ["Ses thèses font encore débat chez les historiens.", "Mais il a appris à des millions d'Africains à regarder leur passé avec fierté."], el: [
        etiq("Encore débattu"),
        eleve(380, { y: 820, l: 100, ancre: "bas", anim: "fondu" }), eleve(700, { y: 820, l: 100, ancre: "bas", anim: "fondu", d: 0.3 }),
        pic(P.question(), 540, 600, 90, { d: 0.8 }),
        ...Array.from({ length: 24 }, (_, i) => eleve(150 + (i % 8) * 112, { y: 1040 + Math.floor(i / 8) * 120, l: 54, p: 1, d: 0.8 + i * 0.08, sansSon: i % 6 !== 0 })),
      ]},
      { dit: ["Il meurt en 1986.", "L'année suivante, l'université de Dakar prend son nom."], el: [
        etiq("1986", { fin: { p: 1 } }),
        faisceau(540, { p: 1 }), pic(P.universite(), 540, 820, 600, { p: 1, anim: "monte" }),
        txt("moyen", "Université<br><b>Cheikh Anta Diop</b>", 1130, { p: 1, d: 1.5 }),
      ]},
      { dit: ["Le garçon de Thieytou est devenu une université."], attente: 1.2, el: [
        sol, pic(P.kase(), 230, G, 200, { ancre: "bas", anim: "fondu" }), eleve(380, { l: 70, anim: "fondu" }),
        petit("→", 540, 1150, { d: 0.6 }),
        faisceau(800, { d: 1 }), pic(P.universite(), 800, G, 380, { ancre: "bas", d: 1.2 }),
      ]},
    ],
  },
];
