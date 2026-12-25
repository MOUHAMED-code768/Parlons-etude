// Portrait illustré : Léopold Sédar Senghor (voix externe Fish Audio, accroche criée, style « récit illustré », voir ../illustre.cjs).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const SENGHOR = { lunettes: true, c1: "#3a3f4c", c2: "#f2efe8", cravate: "#7a1c24", cheveux: "court" };
const ACADEMIE = { ...SENGHOR, c1: "#1f4d3a", c2: "#e0b13a", cravate: "#e0b13a", cheveux: "gris" };
const JEUNE = { c1: "#2f3442", c2: "#f2efe8", cravate: "#30405e", cheveux: "court" };
const ENFANT = { tenue: "enfant", c1: "#efe6cf", c2: "#c9a36b", c3: "#6b4a2a", cheveux: "enfant" };
const PROF = { peau: "clair", cheveux: "gris", tenue: "boubou", c1: "#2a2a30", c2: "#f2efe8" };
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const anneau = `<svg viewBox="0 0 600 140"><ellipse cx="300" cy="70" rx="290" ry="60" fill="none" stroke="#fff1b8" stroke-width="5" opacity=".7"/><ellipse cx="300" cy="70" rx="200" ry="40" fill="none" stroke="#fff1b8" stroke-width="4" opacity=".5"/><ellipse cx="300" cy="70" rx="250" ry="52" fill="#ffd36b" opacity=".18"/></svg>`;
const mer = I.plein(`<rect y="1180" width="1080" height="200" fill="#26557a"/><rect y="1180" width="1080" height="200" fill="#ffb36b" opacity=".18"/><rect x="420" y="1190" width="240" height="8" rx="4" fill="#ffd69a" opacity=".7"/><rect x="460" y="1220" width="160" height="7" rx="4" fill="#ffd69a" opacity=".55"/>`);
const cO = (lon, lat) => [(lon + 18.5) / 9 * 1000, (18.5 - lat) / 9 * 1000];
const MX = 1150, MY = 1000, MS = 1.9, sur = ([x, y]) => [MX + (x - 500) * MS, MY + (y - 500) * MS];
const JOAL = sur(cO(-16.83, 14.17));
const plage = (seed) => [fond(I.ciel("couchant"), I.soleil(540, 1170, 100)), ray(540, 1170, 2800, 2), { h: mer, plein: true }, fond(I.sol(1380, "#d8b98a", "#7a5a3a")), bok(seed), vig];

module.exports = [
  {
    slug: "senghor",
    post: { title: "Léopold Sédar Senghor : de Joal à l'Académie française", body: "Poète de la Négritude, premier président du Sénégal, premier Africain à l'Académie française : l'histoire du garçon de Joal ✍️🇸🇳", matiere: "Français" },
    ambiance: "sombre",
    voix: "voix-externes/senghor.ogg",
    plans: [
      { titre: "Fils de Joal,<br>il entre à<br>l'Académie française", zoom: [1.06, 1.14],
        dit: ["Fils de *Joal*, il est devenu le premier Africain à entrer à l'*Académie* française !"],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1180, 110)), ray(540, 1180, 2800, 2), { h: I.dome(), x: 540, y: 1262, l: 1000, ancre: "bas", anim: "aucune" }, fond(I.sol(1260, "#2a1a14", "#0c0806")), bok(3), vig],
        el: [P(ACADEMIE, 540, 1360, 260, { anim: "pop", halo: true, d: 0.3 })] },
      { zoom: [1, 1.18], origine: "40% 55%",
        dit: ["*Joal*, 1906."],
        fond: [fond(I.ciel("nuit"), I.etoiles(50, 4)), { h: I.carteOuest(), x: MX, y: MY, l: 1000 * MS, anim: "aucune" }, vig],
        el: [{ h: "1906", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.3 }, obj(point, JOAL[0], JOAL[1], 130, { d: 0.1 }), { h: "JOAL", cls: "legende", x: JOAL[0] + 140, y: JOAL[1] - 40, anim: "fondu", d: 0.2 }] },
      { zoom: [1, 1.08],
        dit: ["Un garçon naît au bord de la *mer*, en pays *sérère*."],
        fond: plage(5),
        el: [obj(I.pirogue(), 360, 1290, 480, { anim: "marche", dx: -300, flotte: 6 }), { h: I.baobab(), x: 960, y: 1390, l: 380, ancre: "bas", anim: "aucune" }, P(ENFANT, 600, 1560, 160, { halo: true, d: 0.5 })] },
      { zoom: [1, 1.08],
        dit: ["Il apprend à lire chez les *missionnaires*.", "Il *dévore* les livres.", "Ses professeurs n'en *reviennent* pas."],
        fond: [fond(I.ciel("aube")), ray(540, 1100, 2600, 2), { h: I.mission(), x: 540, y: 1290, l: 560, ancre: "bas", anim: "aucune" }, fond(I.sol(1280, "#b8875a", "#5a3a22")), bok(7), vig],
        el: [P({ ...ENFANT, bras: "livre" }, 540, 1400, 170, { halo: true }), obj(I.livres(), 800, 1300, 220, { p: 1 }), obj(I.livres(), 300, 1320, 180, { p: 1, d: 0.3, sansSon: true }),
          P({ ...PROF, bras: "leve" }, 180, 1420, 210, { p: 2 }), P({ ...PROF, peau: "moyen" }, 900, 1420, 210, { p: 2, d: 0.2 })] },
      { zoom: [1, 1.1],
        dit: ["En *1928*, il part étudier à *Paris*, au lycée Louis-le-Grand."],
        fond: [fond(I.ciel("nuit"), I.etoiles(60, 9), I.lune(860, 360, 56)), { h: I.tourEiffel(), x: 260, y: 1290, l: 330, ancre: "bas", anim: "aucune" }, fond(I.sol(1270, "#101425", "#05060c")), bok(9, "#cfd8ff"), vig],
        el: [{ h: "PARIS · 1928", cls: "legende", x: 540, y: 330, anim: "fondu", d: 0.3 }, P({ ...JEUNE, bras: "livre" }, 720, 1340, 230, { anim: "marche", dx: 300, halo: true })] },
      { zoom: [1, 1.08],
        dit: ["En *1935*, il devient le premier Africain *agrégé* de grammaire."],
        fond: [fond(I.ciel("aube"), I.soleil(540, 1150, 100)), ray(540, 1150, 2800, 2), { h: I.dome(), x: 540, y: 1262, l: 1000, ancre: "bas", anim: "aucune" }, fond(I.sol(1260, "#2a1a14", "#0c0806")), bok(11), vig],
        el: [P({ ...JEUNE, bras: "leve" }, 380, 1340, 240, { halo: true }), obj(I.poeme(["AGRÉGATION", "DE GRAMMAIRE"]), 760, 660, 380, { d: 1.0, halo: true }), { h: "1935", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.3 }] },
      { zoom: [1, 1.08],
        dit: ["Avec Aimé Césaire et Léon-Gontran Damas, il lance la *Négritude* : être *fier* d'être noir, de sa culture, de ses langues."],
        fond: [fond(I.ciel("interieur")), fond(I.parquet(1250)), bok(13), vig],
        el: [P({ c1: "#4a3a2a", c2: "#f2efe8", cravate: "#2b3550" }, 220, 1340, 220, { d: 0.2 }), P({ ...JEUNE, lunettes: true, bras: "livre" }, 540, 1340, 240, { halo: true }), P({ c1: "#2a3a4a", c2: "#f2efe8", cravate: "#6b1c24", peau: "moyen" }, 860, 1340, 220, { d: 0.4 }),
          { h: "NÉGRITUDE", cls: "nom-or", x: 540, y: 460, anim: "pop", d: 3.0 }, { h: "FIERTÉ · CULTURE · LANGUES", cls: "legende", x: 540, y: 620, anim: "fondu", d: 4.2 }] },
      { zoom: [1, 1.08],
        dit: ["Pendant la guerre, il est fait *prisonnier*.", "Dans le camp, il écrit des *poèmes*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(30, 15)), fond(I.sol(1290, "#1a1a22", "#06060a")), bok(15, "#cfd8ff"), vig],
        el: [P({ ...JEUNE, c1: "#5a5a3a", c2: "#3a3a28", cravate: "#3a3a28", lunettes: true }, 540, 1340, 240, { halo: true }), { h: I.barbeles(), x: 540, y: 1340, l: 1080, ancre: "bas", anim: "fondu", d: 0.3 },
          obj(I.poeme(["CHANTS", "D'OMBRE"]), 540, 640, 380, { p: 1, halo: true }), obj(I.plume(), 800, 620, 160, { p: 1, d: 0.4, flotte: 14 })] },
      { zoom: [1.06, 1], origine: "50% 40%",
        dit: ["Il s'appelle Léopold Sédar *Senghor*."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(17, "#fff2c0")],
        el: [obj(anneau, 540, 1325, 560, { d: 0.2 }), P(SENGHOR, 540, 1340, 300, { anim: "pop", halo: true }),
          { h: "SENGHOR", cls: "nom-or", x: 540, y: 420, anim: "pop", d: 0.4 }, { h: "LÉOPOLD SÉDAR", cls: "legende", x: 540, y: 300, anim: "fondu", d: 0.2 }] },
      { zoom: [1.06, 1], origine: "50% 60%",
        dit: ["En *1960*, il devient le premier *président* du Sénégal."],
        fond: [fond(I.ciel("aube"), I.soleil(540, 1000, 130)), ray(540, 1000, 3000, 4), fond(I.sol(1290, "#3a2c20", "#120c07")), bok(19), vig],
        el: [obj(I.drapeauSN(), 540, 560, 420, { anim: "tombe", flotte: 10 }), { h: "1960", cls: "date-or", x: 540, y: 300, anim: "monte", d: 0.2 },
          P({ ...SENGHOR, bras: "leve" }, 540, 1340, 260, { anim: "pop", halo: true, d: 0.4 }), { h: I.foule(14, 21), x: 540, y: 1720, l: 1200, ancre: "bas", anim: "monte", d: 0.8 }] },
      { zoom: [1, 1.08],
        dit: ["Il écrit les paroles de l'*hymne* national : « Le Lion rouge »."],
        fond: [fond(I.ciel("sombre")), ray(540, 820, 2600, 3, "#ffd27a", 0.12), bok(23), vig],
        el: [obj(I.lion(), 540, 860, 560, { halo: true }), { h: "LE LION<br>ROUGE", cls: "nom-or", x: 540, y: 330, anim: "pop", d: 1.6 }, obj(I.plume(), 860, 1260, 150, { d: 0.8, flotte: 14 })] },
      { zoom: [1, 1.08],
        dit: ["En *1980*, il quitte le pouvoir de *lui-même*, ce qui est rare à l'époque."],
        fond: [fond(I.ciel("couchant"), I.soleil(760, 1140, 100)), ray(760, 1140, 2600, 2), fond(I.sol(1262, "#3a2416", "#120a05")), bok(25), vig],
        el: [{ h: "1980", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.2 }, P({ ...SENGHOR, cheveux: "gris", bras: "livre" }, 600, 1340, 250, { anim: "marche", dx: -400, halo: true })] },
      { zoom: [1, 1.08],
        dit: ["En *1983*, il entre à l'Académie *française*."],
        fond: [fond(I.ciel("aube"), I.soleil(540, 1150, 100)), ray(540, 1150, 2800, 3), { h: I.dome(), x: 540, y: 1262, l: 1000, ancre: "bas", anim: "aucune" }, fond(I.sol(1260, "#2a1a14", "#0c0806")), bok(27), vig],
        el: [{ h: "1983", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.2 }, P(ACADEMIE, 540, 1360, 270, { anim: "pop", halo: true, d: 0.4 }), { h: "ACADÉMIE FRANÇAISE", cls: "legende", x: 540, y: 470, anim: "fondu", d: 0.8 }] },
      { zoom: [1, 1.1],
        dit: ["Il meurt en *2001*."],
        fond: [fond(I.ciel("sombre")), bok(29, "#ffcf7a"), vig],
        el: [P({ ...SENGHOR, ombre: true }, 540, 1340, 260, { anim: "fondu", op: 0.9 }), { h: "1906 – 2001", cls: "date-or", x: 540, y: 500, anim: "fondu", d: 0.3 }] },
      { zoom: [1, 1.06],
        dit: ["Le garçon de *Joal* a fait de la poésie une *force* pour tout un peuple."],
        fond: plage(31),
        el: [obj(I.pirogue(), 380, 1290, 420, { flotte: 6 }), P(ENFANT, 360, 1560, 160, { halo: true }), P(SENGHOR, 720, 1560, 250, { halo: true, d: 0.4 }),
          obj(I.plume(), 540, 640, 200, { d: 1.0, flotte: 16, halo: true })] },
    ],
  },
];
