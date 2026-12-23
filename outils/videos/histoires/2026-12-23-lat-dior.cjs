// Portrait illustré : Lat Dior Ngoné Latyr Diop (voix externe Fish Audio, accroche criée, style « récit illustré », voir ../illustre.cjs).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const LAT = { tenue: "boubou", c1: "#f4efe2", c2: "#7a1f2b", coiffe: "#7a1f2b", cheveux: "court" };
const PRINCE = { ...LAT, c1: "#e8dcc2", coiffe: "#5a1a22" };
const GUERRIER = { tenue: "boubou", c1: "#8a6a3a", c2: "#5a3a1a", coiffe: "#3a2a1a" };
const COLON = { ombre: true, tenue: "costume", c1: "#1a1d26" };
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const anneau = `<svg viewBox="0 0 600 140"><ellipse cx="300" cy="70" rx="290" ry="60" fill="none" stroke="#fff1b8" stroke-width="5" opacity=".7"/><ellipse cx="300" cy="70" rx="200" ry="40" fill="none" stroke="#fff1b8" stroke-width="4" opacity=".5"/><ellipse cx="300" cy="70" rx="250" ry="52" fill="#ffd36b" opacity=".18"/></svg>`;
const banniere = (t, c = "#1f6b3a") => `<svg viewBox="0 0 900 200"><path d="M40 30 H860 L820 100 L860 170 H40 L80 100 Z" fill="${c}"/><path d="M40 30 H860 L820 100 L860 170 H40 L80 100 Z" fill="none" stroke="#f6d27a" stroke-width="6"/><text x="450" y="122" text-anchor="middle" font-family="Cinzel" font-weight="900" font-size="62" fill="#f6d27a">${t}</text></svg>`;
const cavalier = (o = LAT, c = "#f2efe8") => I.cheval(c, I.perso(o));
const cO = (lon, lat) => [(lon + 18.5) / 9 * 1000, (18.5 - lat) / 9 * 1000];
const MX = 1150, MY = 1100, MS = 1.9, sur = ([x, y]) => [MX + (x - 500) * MS, MY + (y - 500) * MS];
const DAKAR = sur(cO(-17.45, 14.69)), SL = sur(cO(-16.49, 16.03)), CAYOR = sur(cO(-16.55, 15.25));
const ligne = I.plein(`<path d="M${DAKAR[0]} ${DAKAR[1]} Q${CAYOR[0] - 40} ${CAYOR[1]} ${SL[0]} ${SL[1]}" stroke="#ffe08a" stroke-width="16" stroke-dasharray="34 18" fill="none"/>`);
const carte = { h: I.carteOuest(), x: MX, y: MY, l: 1000 * MS, anim: "aucune" };
const sahel = (seed) => [fond(I.ciel("couchant"), I.soleil(760, 1120, 100)), ray(760, 1120, 2600, 2), { h: I.baobab(), x: 170, y: 1290, l: 440, ancre: "bas", anim: "aucune" }, fond(I.sol(1262, "#b07a44", "#4a2a14")), bok(seed), vig];

module.exports = [
  {
    slug: "lat-dior",
    post: { title: "Lat Dior : le roi qui a dit non au train", body: "Damel du Cayor, il a résisté jusqu'au bout au chemin de fer Dakar–Saint-Louis. L'histoire d'un symbole de la résistance sénégalaise 🐎🇸🇳", matiere: "Histoire-Géo" },
    ambiance: "sombre",
    voix: "voix-externes/lat-dior.ogg",
    plans: [
      { titre: "Il a dit non<br>au train<br>des colons", zoom: [1.06, 1.14],
        dit: ["Il a préféré *mourir* plutôt que de laisser le *train* traverser son royaume !"],
        fond: [fond(I.ciel("sombre")), ray(540, 1180, 2800, 2, "#ffb36b", 0.12), { h: I.rails(), plein: true }, fond(I.sol(1180, "#5a3a22", "#1a0f08")), vig],
        el: [obj(I.fumee(), 760, 820, 300, { flotte: 20, d: 0.2 }), obj(I.train(), 640, 1080, 520, { anim: "marche", dx: 600 }),
          obj(cavalier(), 300, 1440, 520, { halo: true, d: 1.2 })] },
      { zoom: [1, 1.12], origine: "35% 55%",
        dit: ["*Cayor*, au dix-neuvième siècle.", "Un royaume entre *Dakar* et *Saint-Louis*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(50, 4)), carte, vig],
        el: [{ h: "XIXᵉ SIÈCLE", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.2 }, obj(point, CAYOR[0], CAYOR[1], 150, { d: 0.2 }), { h: "CAYOR", cls: "legende", x: CAYOR[0] + 170, y: CAYOR[1], anim: "fondu", d: 0.3 },
          obj(point, DAKAR[0], DAKAR[1], 100, { p: 1, d: 0.3 }), { h: "DAKAR", cls: "legende", x: DAKAR[0] + 160, y: DAKAR[1] - 50, anim: "fondu", p: 1, d: 0.4 },
          obj(point, SL[0], SL[1], 100, { p: 1, d: 0.9 }), { h: "SAINT-LOUIS", cls: "legende", x: SL[0] + 200, y: SL[1] - 40, anim: "fondu", p: 1, d: 1.0 }] },
      { zoom: [1, 1.08],
        dit: ["Un jeune *prince* y grandit : il apprend à monter à *cheval*, à commander, à se *battre*."],
        fond: sahel(5),
        el: [obj(cavalier(PRINCE, "#8a5a32"), 600, 1360, 560, { anim: "marche", dx: -400, halo: true }), { h: I.kase("#b8875a"), x: 960, y: 1280, l: 220, ancre: "bas", anim: "aucune" },
          obj(I.lance(), 860, 1060, 60, { d: 2.4, halo: true })] },
      { zoom: [1.06, 1], origine: "50% 45%",
        dit: ["Vers *1862*, il devient *damel*, c'est-à-dire roi du Cayor."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 4, "#fff4d0", 0.22), bok(7, "#fff2c0")],
        el: [obj(anneau, 540, 1325, 560, { d: 0.2 }), P({ ...LAT, bras: "leve" }, 540, 1340, 280, { anim: "pop", halo: true }), { h: "DAMEL · 1862", cls: "date-or", x: 540, y: 380, anim: "monte", d: 0.4 },
          { h: I.foule(14, 9), x: 540, y: 1760, l: 1200, ancre: "bas", anim: "monte", d: 0.8 }] },
      { zoom: [1, 1.08],
        dit: ["Mais les *Français* avancent."],
        fond: [fond(I.ciel("sombre")), fond(I.sol(1290, "#2a2420", "#0c0a08")), bok(11, "#c8c8d8"), vig],
        el: [...[0, 1, 2, 3, 4].map((k) => P(COLON, 160 + k * 190, 1330 - (k % 2) * 20, 180, { anim: "marche", dx: 300, d: k * 0.15 }))] },
      { zoom: [1, 1.1], origine: "35% 55%",
        dit: ["Ils veulent construire un *chemin de fer* entre Dakar et Saint-Louis, en plein milieu du *Cayor*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(50, 13)), carte, vig],
        el: [obj(point, DAKAR[0], DAKAR[1], 100), obj(point, SL[0], SL[1], 100, { sansSon: true }), { h: ligne, plein: true, anim: "fondu", d: 1.2 },
          obj(I.train(), 540, 420, 420, { d: 2.0, anim: "marche", dx: 300 })] },
      { zoom: [1, 1.08],
        dit: ["Pour lui, ce train, c'est la fin de la *liberté* de son peuple."],
        fond: sahel(15),
        el: [{ h: I.kase(), x: 760, y: 1300, l: 300, ancre: "bas", anim: "fondu" }, { h: I.foule(7, 17), x: 540, y: 1640, l: 1100, ancre: "bas", anim: "monte" },
          obj(I.fumee(), 900, 760, 260, { d: 1.0, flotte: 20 })] },
      { zoom: [1, 1.12], origine: "50% 40%",
        dit: ["Il dit *non*."],
        fond: [fond(I.ciel("sombre")), ray(540, 900, 2800, 2, "#ffd27a", 0.14), bok(19), vig],
        el: [P({ ...LAT, bras: "croises" }, 540, 1400, 320, { anim: "pop", halo: true }), { h: "NON", cls: "nom-or", x: 540, y: 420, anim: "pop", d: 0.2 }] },
      { zoom: [1, 1.08],
        dit: ["Pendant des années, il *résiste*, il *négocie*, il se *bat*."],
        fond: sahel(21),
        el: [obj(cavalier(), 540, 1380, 560, { halo: true, anim: "marche", dx: -300 }), obj(cavalier(GUERRIER, "#5a3a22"), 200, 1300, 400, { d: 0.6, anim: "marche", dx: -300 }),
          obj(cavalier(GUERRIER, "#3a2414"), 880, 1300, 400, { d: 1.0, anim: "marche", dx: -300 }), { h: "RÉSISTER", cls: "legende", x: 540, y: 400, anim: "fondu", d: 0.4 }] },
      { zoom: [1.06, 1], origine: "50% 40%",
        dit: ["Il s'appelle *Lat Dior* Ngoné Latyr Diop."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(23, "#fff2c0")],
        el: [obj(anneau, 540, 1325, 560, { d: 0.2 }), P(LAT, 540, 1340, 300, { anim: "pop", halo: true }),
          { h: "LAT DIOR", cls: "nom-or", x: 540, y: 400, anim: "pop", d: 0.4 }, { h: "NGONÉ LATYR DIOP", cls: "legende", x: 540, y: 560, anim: "fondu", d: 1.0 }] },
      { zoom: [1, 1.08],
        dit: ["Son cheval, *Malaw*, le suit dans toutes ses batailles."],
        fond: [fond(I.ciel("aube"), I.soleil(540, 1150, 110)), ray(540, 1150, 2800, 3), fond(I.sol(1262, "#b07a44", "#4a2a14")), bok(25), vig],
        el: [obj(I.cheval("#f2efe8"), 540, 1180, 640, { halo: true, anim: "fondu" }), { h: "MALAW", cls: "nom-or", x: 540, y: 420, anim: "pop", d: 0.6 }] },
      { zoom: [1, 1.08],
        dit: ["En *1885*, le train arrive quand même."],
        fond: [fond(I.ciel("couchant")), { h: I.rails(), plein: true }, fond(I.sol(1180, "#7a5a3a", "#2a1a0c")), vig],
        el: [obj(I.fumee(), 700, 760, 320, { flotte: 20 }), obj(I.train(), 600, 1060, 600, { anim: "marche", dx: 700 }), { h: "1885", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.3 }] },
      { zoom: [1, 1.1],
        dit: ["Le *26 octobre 1886*, à Dékhelé, Lat Dior tombe au combat, avec ses derniers *fidèles*."],
        fond: [fond(I.ciel("sombre")), ray(540, 1100, 2600, 1, "#ff9f6b", 0.1), fond(I.sol(1290, "#3a2416", "#0c0805")), bok(27, "#ffcf9a"), vig],
        el: [{ h: "26 OCTOBRE<br>1886", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.2 }, { h: "DÉKHELÉ", cls: "legende", x: 540, y: 560, anim: "fondu", d: 0.6 },
          obj(cavalier({ ...LAT, ombre: true }, "#000"), 540, 1380, 560, { anim: "fondu", op: 0.9 }), P({ ...GUERRIER, ombre: true }, 200, 1330, 200, { d: 0.6 }), P({ ...GUERRIER, ombre: true }, 880, 1330, 200, { d: 0.8 })] },
      { zoom: [1, 1.08],
        dit: ["Aujourd'hui, des *écoles*, des rues et un *stade* portent son nom."],
        fond: [fond(I.ciel("aube"), I.soleil(540, 1050, 110)), ray(540, 1050, 2800, 2), fond(I.sol(1290, "#3a2c20", "#120c07")), bok(29), vig],
        el: [{ h: I.ecolette(), x: 300, y: 1300, l: 420, ancre: "bas", anim: "pop", d: 0.3 }, obj(banniere("STADE LAT DIOR"), 600, 640, 820, { d: 1.6, anim: "tombe", halo: true }),
          { h: I.foule(7, 31), x: 540, y: 1680, l: 1100, ancre: "bas", anim: "monte", d: 0.8 }] },
      { zoom: [1, 1.06],
        dit: ["Le roi qui a dit non au train est devenu un symbole de *résistance*."],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1150, 120)), ray(540, 1150, 3000, 3), fond(I.sol(1262, "#3a2416", "#120a05")), bok(33), vig],
        el: [obj(cavalier(), 540, 1380, 600, { halo: true, anim: "fondu" }), obj(I.drapeauSN(), 540, 520, 320, { d: 1.0, flotte: 10 })] },
    ],
  },
];
