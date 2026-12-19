// Portrait illustré : Cheikh Anta Diop (voix externe Fish Audio, style « récit illustré », voir ../illustre.cjs).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const DIOP = { lunettes: true, c1: "#2a3142", c2: "#f2efe8", cravate: "#7a1c24" };
const PROF = { peau: "clair", cheveux: "gris", c1: "#3b3b45", c3: "#2b2b33", cravate: "#30405e", bras: "croises" };
const ENFANT = { tenue: "enfant", c1: "#efe6cf", c2: "#c9a36b", c3: "#6b4a2a", cheveux: "enfant" };
const etoile = (c = "#ffe08a") => `<svg viewBox="0 0 100 100"><path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="${c}"/></svg>`;
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const tableau = `<svg viewBox="0 0 420 280"><rect width="420" height="280" rx="10" fill="#5a3a20"/><rect x="14" y="14" width="392" height="252" fill="#1f3a2c"/><text x="210" y="120" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="58" fill="#eef3ea">E = mc²</text><g fill="none" stroke="#eef3ea" stroke-width="4" opacity=".85"><ellipse cx="210" cy="200" rx="70" ry="22"/><ellipse cx="210" cy="200" rx="70" ry="22" transform="rotate(60 210 200)"/><ellipse cx="210" cy="200" rx="70" ry="22" transform="rotate(120 210 200)"/></g><circle cx="210" cy="200" r="8" fill="#ffc83d"/></svg>`;
const arcades = I.plein(Array.from({ length: 4 }, (_, k) => `<path d="M${70 + k * 260} 1180 V560 Q${70 + k * 260 + 90} 420 ${70 + k * 260 + 180} 560 V1180 Z" fill="#f2c77a" opacity=".22"/><path d="M${70 + k * 260} 1180 V560 Q${70 + k * 260 + 90} 420 ${70 + k * 260 + 180} 560 V1180" fill="none" stroke="#3a2410" stroke-width="18"/>`).join(""));
const pluie = I.plein(Array.from({ length: 70 }, (_, k) => { const x = (k * 137) % 1100, y = (k * 293) % 1900; return `<line x1="${x}" y1="${y}" x2="${x - 30}" y2="${y + 90}" stroke="#9fb3d9" stroke-width="3" opacity=".35"/>`; }).join(""));
const mer = I.plein(`<rect y="1180" width="1080" height="200" fill="#26557a"/><rect y="1180" width="1080" height="200" fill="#ffb36b" opacity=".18"/><rect x="420" y="1190" width="240" height="8" rx="4" fill="#ffd69a" opacity=".7"/><rect x="460" y="1220" width="160" height="7" rx="4" fill="#ffd69a" opacity=".55"/><rect x="490" y="1250" width="100" height="6" rx="3" fill="#ffd69a" opacity=".4"/>`);
const anneau = `<svg viewBox="0 0 600 140"><ellipse cx="300" cy="70" rx="290" ry="60" fill="none" stroke="#fff1b8" stroke-width="5" opacity=".7"/><ellipse cx="300" cy="70" rx="200" ry="40" fill="none" stroke="#fff1b8" stroke-width="4" opacity=".5"/><ellipse cx="300" cy="70" rx="250" ry="52" fill="#ffd36b" opacity=".18"/></svg>`;
// Villes d'Afrique (lon, lat) pour les lumières qui se propagent
const pA = (lon, lat) => [(lon + 19) / 72 * 1000, (38.5 - lat) / 74.5 * 1035];
const VILLES = [[-17.45, 14.69], [-8, 12.65], [-4.03, 5.32], [-0.2, 5.6], [3.38, 6.52], [11.5, 3.87], [15.3, -4.32], [36.8, -1.29], [38.75, 9.03], [31.24, 30.04], [28.04, -26.2], [13.23, -8.84], [32.58, 0.35], [2.35, 13.51], [-13.7, 9.54], [10.2, 36.8], [-7.6, 33.6], [47.5, -18.9], [39.27, -6.8]];

module.exports = [
  {
    slug: "cheikh-anta-diop",
    post: { title: "Cheikh Anta Diop : on lui a refusé sa thèse", body: "De Thieytou à la Sorbonne, l'histoire de l'homme qui a changé le regard sur l'Afrique 🌍", matiere: "Histoire-Géo" },
    ambiance: "sombre",
    voix: "voix-externes/cheikh-anta-diop.ogg",
    plans: [
      { titre: "Sa thèse refusée,<br>il change le regard<br>sur l'Afrique", zoom: [1.04, 1.12],
        dit: ["On lui a dit que sa thèse ne serait jamais soutenue.", "Il en a fait un livre qui a changé le regard sur l'*Afrique*."],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1180, 110)), ray(540, 1180, 2800, 2), { h: I.dome(), x: 540, y: 1262, l: 1000, ancre: "bas", anim: "aucune" }, fond(I.sol(1260, "#2a1a14", "#0c0806")), bok(3), vig],
        el: [P(PROF, 220, 1330, 210, { d: 0.2 }), P({ ...PROF, peau: "moyen", cheveux: "court" }, 400, 1320, 195, { d: 0.5 }),
          P({ ...DIOP, bras: "papier" }, 820, 1340, 230, { anim: "marche", dx: 360, halo: true, fin: { p: 1, d: 0.3 } }),
          P({ ...DIOP, bras: "livre" }, 820, 1340, 230, { p: 1, d: 0.3, halo: true })] },
      { zoom: [1, 1.22], origine: "17% 39%",
        dit: ["*Sénégal*, 1923."],
        fond: [fond(I.ciel("nuit"), I.etoiles(50, 4)), { h: I.carteOuest(), x: 635, y: 877, l: 1700, anim: "aucune" }, vig],
        el: [obj(point, 187, 739, 120, { d: 0.1 }), { h: "1923", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.4 }, { h: "SÉNÉGAL", cls: "legende", x: 560, y: 760, anim: "fondu", d: 0.2 }] },
      { zoom: [1, 1.08],
        dit: ["Un garçon naît à *Thieytou*, près de Diourbel.", "Il apprend le *Coran*, puis il entre à l'école française.", "Il est *brillant*. Partout."],
        fond: [fond(I.ciel("couchant"), I.soleil(780, 1130, 90)), ray(780, 1130, 2600, 2), { h: I.baobab(), x: 230, y: 1290, l: 520, ancre: "bas", anim: "aucune" },
          { h: I.kase("#b8875a"), x: 1000, y: 1280, l: 220, ancre: "bas", anim: "aucune" }, fond(I.sol(1262, "#3a2416", "#120a05")), bok(5), vig],
        el: [{ h: I.kase(), x: 780, y: 1300, l: 320, ancre: "bas", anim: "fondu", fin: { p: 1, d: 1.6 } },
          { h: I.ecole(), x: 800, y: 1310, l: 420, ancre: "bas", anim: "pop", p: 1, d: 1.8 },
          P(ENFANT, 470, 1330, 150, { anim: "marche", dx: -380, halo: true, d: 0.2 }),
          obj(I.tablette(), 360, 1110, 100, { p: 1, fin: { p: 2 } }),
          ...[[400, 760], [560, 700], [330, 900], [610, 880]].map(([x, y], k) => obj(etoile(), x, y, 50 + (k % 2) * 30, { p: 2, d: k * 0.18, tourne: 40, sansSon: k > 0 }))] },
      { zoom: [1, 1.1],
        dit: ["En 1946, il part à *Paris*.", "Il étudie la philosophie, la chimie… et même la *physique* nucléaire."],
        fond: [fond(I.ciel("nuit"), I.etoiles(60, 9), I.lune(860, 360, 56)), { h: I.tourEiffel(), x: 260, y: 1290, l: 330, ancre: "bas", anim: "aucune" },
          fond(I.sol(1270, "#101425", "#05060c")), bok(9, "#cfd8ff"), vig],
        el: [{ h: I.avion(), x: 620, y: 560, l: 380, anim: "marche", dx: -900 }, { h: "PARIS · 1946", cls: "legende", x: 540, y: 330, anim: "fondu", d: 0.3 },
          P({ ...DIOP, bras: "livre" }, 760, 1340, 230, { p: 1, anim: "marche", dx: 300, halo: true }),
          obj(tableau, 470, 760, 380, { p: 1, d: 2.2, halo: true })] },
      { zoom: [1.06, 1], origine: "50% 40%",
        dit: ["Il s'appelle *Cheikh* Anta Diop."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(13, "#fff2c0")],
        el: [obj(anneau, 540, 1325, 560, { d: 0.2 }), P({ ...DIOP }, 540, 1340, 300, { anim: "pop", halo: true }),
          { h: "CHEIKH<br>ANTA DIOP", cls: "nom-or", x: 540, y: 400, anim: "pop", d: 0.5 }] },
      { zoom: [1, 1.12], origine: "60% 55%",
        dit: ["Une question l'obsède : et si l'*Égypte* des pharaons était une civilisation africaine… noire ?"],
        fond: [fond(I.ciel("desert"), I.soleil(700, 980, 120, "#ffe1a1")), ray(700, 980, 2800, 2, "#ffe7b5", 0.14), { h: I.pyramides(), x: 540, y: 1300, l: 1080, ancre: "bas", anim: "aucune" },
          fond(I.sol(1290, "#b97a3f", "#5e381a")), bok(15), vig],
        el: [P({ ombre: true, bras: "bas" }, 200, 1560, 280, { anim: "fondu", d: 0.3 })] },
      { zoom: [1, 1.08],
        dit: ["À l'époque, presque *personne* ne veut l'entendre.", "Pour sa thèse, il ne trouve pas de *jury*.", "Alors il *publie* ses idées."],
        fond: [fond(I.ciel("interieur")), { h: arcades, plein: true }, fond(I.parquet(1250)), bok(17), vig],
        el: [P(PROF, 200, 1330, 210, { fin: { p: 1 } }), P({ ...PROF, peau: "moyen", cheveux: "court" }, 880, 1330, 205, { d: 0.2, fin: { p: 1 } }),
          P({ ...DIOP, bras: "papier" }, 540, 1340, 230, { halo: true, fin: { p: 1 } }),
          { h: I.table(), x: 540, y: 1330, l: 760, ancre: "bas", anim: "pop", p: 1, d: 0.2, fin: { p: 2 } },
          P({ ...DIOP, bras: "papier" }, 330, 1350, 230, { p: 2, halo: true }),
          { h: I.bureau(), x: 650, y: 1350, l: 540, ancre: "bas", anim: "fondu", p: 2 },
          { h: I.lampe(), x: 820, y: 1157, l: 130, ancre: "bas", anim: "fondu", p: 2, d: 0.2 }] },
      { zoom: [1, 1.06],
        dit: ["*1954* : « Nations nègres et culture ».", "Le livre fait *scandale*.", "Et il fait le tour de l'*Afrique*."],
        fond: [fond(I.ciel("sombre")), ray(540, 700, 2600, 3, "#ffd27a", 0.1), bok(19), vig],
        el: [obj(I.couverture("NATIONS|NÈGRES|ET CULTURE", "1954"), 540, 640, 440, { halo: true, fin: { p: 2 } }),
          ...[[230, 1290, -14], [850, 1250, 10], [560, 1440, -4]].map(([x, y, r], k) => obj(`<div style="transform:rotate(${r}deg)">${I.journal()}</div>`, x, y, 360, { anim: "tombe", p: 1, d: k * 0.3, fin: { p: 2 } })),
          obj(I.carteAfrique(), 540, 880, 840, { p: 2, anim: "fondu" }),
          ...VILLES.map(([lo, la], k) => { const [x, y] = pA(lo, la); return obj(point, 540 + (x - 500) * 0.84, 880 + (y - 517) * 0.84, 60, { p: 2, d: 0.3 + k * 0.07, sansSon: k % 4 !== 0 }); })] },
      { zoom: [1, 1.05],
        dit: ["Il ne lâche *rien*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(20, 2)), { h: pluie, plein: true, flotte: 30 }, fond(I.sol(1270, "#101425", "#05060c")), vig],
        el: [P({ ...DIOP, bras: "papier" }, 540, 1340, 240, { anim: "marche", dx: -420, halo: true })] },
      { zoom: [1, 1.08],
        dit: ["En 1960, il obtient enfin son *doctorat* à la Sorbonne."],
        fond: [fond(I.ciel("aube"), I.soleil(540, 1150, 100)), ray(540, 1150, 2800, 2), { h: I.dome(), x: 540, y: 1262, l: 1000, ancre: "bas", anim: "aucune" }, fond(I.sol(1260, "#2a1a14", "#0c0806")), bok(21), vig],
        el: [P({ ...DIOP, bras: "leve" }, 380, 1340, 240, { halo: true }), obj(I.diplome(), 760, 660, 340, { d: 1.2, halo: true }),
          { h: "SORBONNE · 1960", cls: "legende", x: 540, y: 330, anim: "fondu", d: 0.4 }] },
      { zoom: [1, 1.08],
        dit: ["Il rentre à *Dakar*."],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1170, 100)), { h: mer, plein: true }, fond(I.sol(1380, "#c9a273", "#6e5232")), bok(23), vig],
        el: [P({ ...DIOP, bras: "livre" }, 540, 1520, 240, { anim: "marche", dx: 420, halo: true }), { h: "DAKAR", cls: "legende", x: 540, y: 330, anim: "fondu" }] },
      { zoom: [1, 1.08],
        dit: ["Et là, il construit ce qui manquait : un laboratoire de datation au *carbone* 14.", "L'un des *premiers* d'Afrique."],
        fond: [fond(I.ciel("interieur")), fond(I.sol(1250, "#3a4552", "#1c232c")), bok(25, "#bfe8ff"), vig],
        el: [{ h: I.labo(), x: 600, y: 1300, l: 980, ancre: "bas", anim: "fondu" }, P({ ...DIOP, tenue: "blouse" }, 200, 1360, 240, { d: 0.6, halo: true }),
          obj(I.carteAfrique(), 830, 520, 300, { p: 1 }), obj(point, 830 + (pA(-17.45, 14.69)[0] - 500) * 0.3, 520 + (pA(-17.45, 14.69)[1] - 517) * 0.3, 70, { p: 1, d: 0.4 })] },
      { zoom: [1, 1.06],
        dit: ["Ses thèses font encore *débat* chez les historiens."],
        fond: [fond(I.ciel("interieur")), { h: arcades, plein: true }, fond(I.parquet(1250)), bok(27), vig],
        el: [P({ ...PROF, bras: "leve" }, 260, 1330, 210, { anim: "marche", dx: -300 }), P({ ...PROF, peau: "fonce", cheveux: "court", bras: "papier" }, 820, 1330, 210, { anim: "marche", dx: 300, d: 0.3 })] },
      { zoom: [1.08, 1], origine: "50% 60%",
        dit: ["Mais il a appris à des millions d'Africains à regarder leur passé avec *fierté*."],
        fond: [fond(I.ciel("aube"), I.soleil(540, 1000, 130)), ray(540, 1000, 3000, 3), { h: I.pyramides(), x: 540, y: 1120, l: 900, ancre: "bas", anim: "aucune", op: 0.6 }, fond(I.sol(1110, "#3a2416", "#120a05")), bok(29), vig],
        el: [{ h: I.foule(14, 5), x: 540, y: 1700, l: 1180, ancre: "bas", anim: "monte" }] },
      { zoom: [1, 1.1],
        dit: ["Il meurt en *1986*."],
        fond: [fond(I.ciel("sombre")), bok(31, "#ffcf7a"), vig],
        el: [obj(I.cadre("1923 – 1986"), 540, 700, 420, { anim: "fondu", halo: true })] },
      { zoom: [1, 1.08],
        dit: ["L'année suivante, l'*université* de Dakar prend son nom."],
        fond: [fond(I.ciel("aube"), I.soleil(540, 1000, 110)), ray(540, 1000, 2800, 2), fond(I.sol(1290, "#3a2c20", "#120c07")), bok(33), vig],
        el: [{ h: I.universite("UNIVERSITÉ CHEIKH ANTA DIOP"), x: 540, y: 1300, l: 1000, ancre: "bas", anim: "monte", d: 0.2, halo: true },
          { h: "1987", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.4 }, { h: I.foule(7, 8), x: 540, y: 1660, l: 1100, ancre: "bas", anim: "monte", d: 1.2 }] },
      { zoom: [1, 1.06],
        dit: ["Le garçon de *Thieytou* est devenu une université."],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1150, 100)), ray(540, 1150, 2800, 3), { h: I.baobab(), x: 120, y: 1290, l: 380, ancre: "bas", anim: "aucune" },
          fond(I.sol(1262, "#3a2416", "#120a05")), bok(35), vig],
        el: [{ h: I.kase(), x: 240, y: 1300, l: 250, ancre: "bas", anim: "fondu" }, { h: I.universite("UCAD"), x: 820, y: 1300, l: 520, ancre: "bas", anim: "fondu", halo: true },
          P(ENFANT, 520, 1330, 150, { anim: "marche", dx: -260, halo: true, d: 0.2 })] },
    ],
  },
];
