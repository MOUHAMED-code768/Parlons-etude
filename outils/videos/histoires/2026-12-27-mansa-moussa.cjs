// Série « Les héros de l'Afrique », épisode 2 : Mansa Moussa (voix Fish Audio, style « série » + carte de légende).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const txt = (h, cls, x, y, e = {}) => ({ h, cls, x, y, anim: "pop", ...e });
const MANSA = { tenue: "boubou", c1: "#f2e6c8", c2: "#e0b13a", coiffe: "#e0b13a", cheveux: "court" };
const SAVANT = { tenue: "boubou", c1: "#ffffff", c2: "#2e6fe0", cheveux: "gris", bras: "livre" };
const TOUT = Object.keys(I.CARTES.afrique);
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const piece = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#f2c449"/><circle cx="50" cy="50" r="34" fill="none" stroke="#c8962e" stroke-width="6"/><circle cx="38" cy="36" r="10" fill="#fff3c4" opacity=".8"/></svg>`;
const dunes = I.plein(`<path d="M0 1250 Q270 1150 540 1240 Q810 1320 1080 1220 V1920 H0 Z" fill="#d9a35a"/><path d="M0 1420 Q300 1330 620 1430 Q860 1500 1080 1400 V1920 H0 Z" fill="#c48a44"/>`);
const baisse = `<svg viewBox="0 0 600 420"><path d="M40 60 L200 140 L320 120 L560 360" stroke="#ff4b3e" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M560 360 L470 350 M560 360 L550 270" stroke="#ff4b3e" stroke-width="26" stroke-linecap="round"/></svg>`;
// Carte d'Afrique (lon −19..53, lat −36..38.5 → 1000×1035)
const pA = (lon, lat) => [(lon + 19) / 72 * 1000, (38.5 - lat) / 74.5 * 1035];
const CX = 560, CY = 1120, CS = 1.15, af = ([x, y]) => [CX + (x - 500) * CS, CY + (y - 517) * CS];
const NIANI = af(pA(-8.4, 11.4)), CAIRE = af(pA(31.24, 30.04)), MECQUE = af(pA(39.8, 21.4));
const route = I.plein(`<path d="M${NIANI[0]} ${NIANI[1]} Q${(NIANI[0] + CAIRE[0]) / 2} ${NIANI[1] - 260} ${CAIRE[0]} ${CAIRE[1]} Q${CAIRE[0] + 60} ${CAIRE[1] + 10} ${MECQUE[0]} ${MECQUE[1]}" stroke="#ffd23f" stroke-width="14" stroke-dasharray="30 18" fill="none"/>`);
const PAYS = [[-17.45, 14.69], [-8, 12.65], [-4.03, 5.32], [-0.2, 5.6], [3.38, 6.52], [11.5, 3.87], [15.3, -4.32], [36.8, -1.29], [38.75, 9.03], [31.24, 30.04], [28.04, -26.2], [13.23, -8.84], [2.35, 13.51], [-13.7, 9.54], [10.2, 36.8], [-7.6, 33.6], [47.5, -18.9], [32.58, 0.35]];
// Carte de légende : cadre en un seul élément, jauges animées par-dessus
const CARTE_X = 540, CARTE_Y = 1000, STATS = [["RICHESSE", 10], ["POUVOIR", 9], ["GÉNÉROSITÉ", 10], ["SAVOIR", 8]];
const carte = `<div class="carte-leg"><div class="in"><div class="haut"><span>LÉGENDE #2</span><span class="badge">LÉGENDAIRE</span></div><div class="img">${I.perso({ ...MANSA, bras: "croises" })}</div><div class="nom">MANSA MOUSSA</div><div class="sur">L'Empereur de l'or</div><div class="stats">${STATS.map(([n, v]) => `<div class="ligne"><span>${n}</span><em></em><b>${v}</b></div>`).join("")}</div></div></div>`;
// position des jauges : carte 780×1130 centrée ; stats à partir de y = haut + 22 + 102 + 480 + 132 + 54 + 26
const Y0 = CARTE_Y - 565 + 22 + 98 + 480 + 118 + 50 + 26;
const jauges = (d0) => STATS.map(([, v], k) => ({ h: `<div class="jauge" style="width:${Math.round(278 * v / 10)}px"></div>`, x: CARTE_X - 390 + 22 + 44 + 270 + 22, y: Y0 + 36 + k * 72 - 6, anim: "remplit", d: d0 + k * 0.35, ancre: "coin", cls: "sansContour" }));

module.exports = [
  {
    slug: "mansa-moussa",
    style: "serie",
    post: { title: "Mansa Moussa : tellement d'or que son prix s'est effondré", body: "Les héros de l'Afrique, épisode 2. 1324 : l'empereur du Mali part pour La Mecque avec une caravane chargée d'or. Écris en commentaire le héros que tu veux voir 👇", matiere: "Histoire-Géo" },
    ambiance: "sombre",
    voix: "voix-externes/mansa-moussa.ogg",
    plans: [
      { zoom: [1.06, 1.14],
        dit: ["Il a distribué tellement d'*or* que son prix s'est *effondré* dans tout le Caire !"],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1150, 110)), ray(540, 1150, 2800, 2), { h: I.minarets(), x: 540, y: 1280, l: 1000, ancre: "bas", anim: "aucune", op: 0.85 }, fond(I.sol(1270, "#c48a44", "#4a2a14")), bok(3), vig],
        el: [P({ ...MANSA, bras: "leve" }, 540, 1480, 280, { anim: "pop", halo: true }), { h: I.foule(14, 3), x: 540, y: 1840, l: 1200, ancre: "bas", anim: "monte", d: 0.3 },
          ...Array.from({ length: 10 }, (_, k) => obj(piece, 160 + (k * 97) % 780, 640 + (k * 131) % 420, 60 + (k % 3) * 16, { anim: "tombe", d: 0.4 + k * 0.18, tourne: 120, sansSon: k % 3 !== 0, cls: "sansContour" }))] },
      { zoom: [1.04, 1], origine: "50% 50%",
        dit: ["Les héros de l'*Afrique*.", "Épisode 2."],
        fond: [fond(I.ciel("sombre")), ray(540, 1100, 3000, 6, "#ff6b5e", 0.18), bok(5, "#ffd0c0"), vig],
        el: [obj(I.carteAfrique(TOUT), 540, 1080, 900, { anim: "fondu", op: 0.9, cls: "sansContour" }), P({ ...MANSA, ombre: true }, 540, 1520, 300, { halo: true, d: 0.2 }),
          txt("LES HÉROS<br>DE L'<b>AFRIQUE</b>", "serie-nom", 540, 560, { d: 0.1 }), txt("ÉPISODE 2", "episode", 540, 1640, { p: 1 })] },
      { zoom: [1.02, 1], origine: "50% 50%",
        dit: ["Il s'appelle *Mansa* Moussa.", "Il règne sur l'empire du *Mali*, l'un des plus riches du monde."],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 4, "#ffd27a", 0.16), bok(7, "#ffe2a0"), vig],
        el: [{ h: carte, x: CARTE_X, y: CARTE_Y, anim: "pop", d: 0.1, cls: "sansContour" }, ...jauges(1.2), txt("HÉROS ÉTERNELS", "legende", 540, 1640, { d: 2.4, anim: "fondu" })] },
      { zoom: [1, 1.08],
        dit: ["Nous sommes en *1324*.", "Il décide de partir en pèlerinage à La *Mecque*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 9)), vig],
        el: [obj(I.carteAfrique(["MLI"]), CX, CY, 1000 * CS, { anim: "fondu", cls: "sansContour" }), txt("1324", "date-or", 540, 1560, { anim: "monte", d: 0.2 }),
          obj(point, NIANI[0], NIANI[1], 100, { d: 0.4 }), txt("MALI", "legende", NIANI[0], NIANI[1] + 80, { d: 0.5 }),
          { h: route, plein: true, anim: "fondu", p: 1, d: 0.3 }, obj(point, CAIRE[0], CAIRE[1], 90, { p: 1, d: 0.9 }), txt("LE CAIRE", "legende", CAIRE[0] - 60, CAIRE[1] - 70, { p: 1, d: 1.0 }),
          obj(point, MECQUE[0], MECQUE[1], 90, { p: 1, d: 1.5 }), txt("LA MECQUE", "legende", MECQUE[0] - 90, MECQUE[1] + 80, { p: 1, d: 1.6 })] },
      { zoom: [1, 1.08],
        dit: ["Il traverse le désert avec une caravane *immense* : des milliers de personnes, des chameaux chargés d'*or*."],
        fond: [fond(I.ciel("desert"), I.soleil(800, 1000, 120, "#ffe1a1")), ray(800, 1000, 2800, 2, "#ffe7b5", 0.14), { h: dunes, plein: true }, bok(9), vig],
        el: [...[0, 1, 2].map((k) => obj(I.chameau(), 200 + k * 330, 1520 + (k % 2) * 40, 380, { anim: "marche", dx: -500, d: k * 0.3 })),
          P({ ...MANSA }, 930, 1740, 200, { anim: "marche", dx: -500, d: 0.2, halo: true }), txt("DES MILLIERS", "citation", 540, 640, { d: 2.4 })] },
      { zoom: [1, 1.04],
        dit: ["Tu veux voir un héros de ton *pays* dans la série ?", "Écris son nom en *commentaire*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 17)), vig],
        el: [obj(I.carteAfrique(), 540, 1050, 980, { anim: "fondu", cls: "sansContour" }),
          ...PAYS.map(([lo, la], k) => { const [x, y] = pA(lo, la); return obj(point, 540 + (x - 500) * 0.98, 1050 + (y - 517) * 0.98, 70, { d: 0.2 + k * 0.1, sansSon: k % 4 !== 0 }); }),
          txt(`<div class="bulle"><i></i>Mon héros : …</div>`, "", 540, 1640, { p: 1, anim: "monte" })] },
      { zoom: [1, 1.08],
        dit: ["Au *Caire*, il offre de l'or à tout le *monde*."],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1100, 100)), ray(540, 1100, 2800, 2), { h: I.minarets(), x: 540, y: 1280, l: 1000, ancre: "bas", anim: "aucune" }, fond(I.sol(1270, "#c48a44", "#4a2a14")), bok(13), vig],
        el: [P({ ...MANSA, bras: "papier" }, 540, 1480, 270, { halo: true }), obj(I.or(), 540, 1160, 300, { d: 0.6 }), { h: I.foule(14, 15), x: 540, y: 1840, l: 1200, ancre: "bas", anim: "monte", d: 0.4 },
          ...Array.from({ length: 8 }, (_, k) => obj(piece, 140 + (k * 113) % 800, 700 + (k * 89) % 300, 60, { anim: "tombe", d: 0.8 + k * 0.2, tourne: 120, sansSon: true, cls: "sansContour" }))] },
      { zoom: [1, 1.1],
        dit: ["Selon les chroniqueurs, l'or perd de sa *valeur* pendant des années."],
        fond: [fond(I.ciel("sombre")), ray(540, 900, 2600, 3, "#ffd27a", 0.1), bok(15), vig],
        el: [obj(I.or(), 540, 1260, 560), obj(baisse, 540, 820, 560, { d: 1.2 }), txt("VALEUR DE L'OR", "legende", 540, 560, { d: 1.4, anim: "fondu" })] },
      { zoom: [1, 1.08],
        dit: ["Mais il ne rapporte pas que des *souvenirs*.", "Il ramène des *savants*, des architectes, des *livres*."],
        fond: [fond(I.ciel("aube"), I.soleil(300, 1060, 100)), ray(300, 1060, 2800, 2), { h: dunes, plein: true }, bok(17), vig],
        el: [P(MANSA, 540, 1520, 260, { halo: true, anim: "marche", dx: 400 }),
          P(SAVANT, 220, 1500, 210, { p: 1, anim: "pop" }), P({ ...SAVANT, c1: "#e8dcc2", c2: "#7a1f2b", bras: "papier" }, 860, 1500, 210, { p: 1, d: 0.6, anim: "pop" }), obj(I.livres(), 540, 760, 300, { p: 1, d: 1.4 })] },
      { zoom: [1, 1.08],
        dit: ["À *Tombouctou*, il fait construire la mosquée *Djingareyber*."],
        fond: [fond(I.ciel("couchant"), I.soleil(780, 1050, 110)), ray(780, 1050, 2800, 2), fond(I.sol(1300, "#d9a35a", "#7a4a1e")), bok(19), vig],
        el: [{ h: I.djingareyber(), x: 540, y: 1320, l: 900, ancre: "bas", anim: "monte", halo: true }, txt("TOMBOUCTOU", "legende", 540, 560, { d: 0.3, anim: "fondu" }), P({ ...MANSA }, 160, 1500, 200, { d: 1.0 })] },
      { zoom: [1, 1.08],
        dit: ["La ville devient un grand centre du *savoir*."],
        fond: [fond(I.ciel("interieur")), fond(I.parquet(1250)), bok(21), vig],
        el: [obj(I.livres(), 300, 1150, 260), obj(I.livres(), 780, 1170, 240, { d: 0.3, sansSon: true }), { h: I.foule(7, 21), x: 540, y: 1700, l: 1100, ancre: "bas", anim: "monte", d: 0.4 },
          P(SAVANT, 540, 1300, 220, { halo: true, d: 0.2 }), txt("CENTRE DU <b>SAVOIR</b>", "citation", 540, 640, { d: 1.0 })] },
      { zoom: [1.02, 1], origine: "50% 50%",
        dit: ["Aujourd'hui encore, Mansa Moussa est souvent présenté comme l'homme le plus *riche* de l'histoire."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(23, "#fff2c0")],
        el: [{ h: carte, x: CARTE_X, y: CARTE_Y, anim: "pop", cls: "sansContour" }, ...jauges(0.6)] },
      { zoom: [1.04, 1],
        dit: ["Abonne-toi pour la *suite* !"],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 6, "#ff6b5e", 0.18), bok(29)],
        el: [obj(I.carteAfrique(TOUT), 540, 1150, 760, { cls: "sansContour" }), txt("ABONNE-TOI<br>POUR LA <b>SUITE</b> !", "serie-nom", 540, 600, { d: 0.1 })] },
    ],
  },
];
