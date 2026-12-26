// Série « Les héros du Sénégal », épisode 1 : Aline Sitoé Diatta (voix Fish Audio, style « série » : un moment fort, appel aux commentaires).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const txt = (h, cls, x, y, e = {}) => ({ h, cls, x, y, anim: "pop", ...e });
const ALINE = { tenue: "robe", peau: "fonce", cheveux: "femme", c1: "#1f6fb5", c2: "#f1c40f" };
const COLON = { ombre: true, tenue: "costume", c1: "#1a1d26" };
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const anneau = `<svg viewBox="0 0 600 140"><ellipse cx="300" cy="70" rx="290" ry="60" fill="none" stroke="#fff1b8" stroke-width="5" opacity=".7"/><ellipse cx="300" cy="70" rx="250" ry="52" fill="#ffd36b" opacity=".18"/></svg>`;
const sac = (c = "#e9dcc0") => `<svg viewBox="0 0 200 220"><path d="M40 50 Q100 20 160 50 L180 200 Q100 224 20 200 Z" fill="${c}"/><path d="M70 40 Q100 10 130 40" stroke="#8a6a3a" stroke-width="10" fill="none"/><text x="100" y="150" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="40" fill="#8a6a3a">RIZ</text></svg>`;
const rizieres = I.plein(`<rect y="1180" width="1080" height="740" fill="#3f7a3a"/>${Array.from({ length: 9 }, (_, k) => `<path d="M0 ${1210 + k * 80} Q540 ${1190 + k * 80} 1080 ${1210 + k * 80}" stroke="#8fc46a" stroke-width="6" fill="none" opacity=".6"/>`).join("")}${Array.from({ length: 60 }, (_, k) => `<path d="M${(k * 97) % 1080} ${1230 + ((k * 53) % 600)} l-8 -30 M${(k * 97) % 1080} ${1230 + ((k * 53) % 600)} l8 -30 M${(k * 97) % 1080} ${1230 + ((k * 53) % 600)} v-36" stroke="#b5e08a" stroke-width="4"/>`).join("")}`);
const alarme = I.plein(`<rect width="1080" height="1920" fill="#c0392b" opacity=".18"/>`);
const ferry = `<svg viewBox="0 0 900 360"><path d="M20 200 H880 L820 320 H90 Z" fill="#f4f4f2"/><path d="M20 200 H880 L860 240 H44 Z" fill="#1f6fb5"/><rect x="160" y="110" width="560" height="90" rx="10" fill="#f4f4f2"/><rect x="250" y="40" width="380" height="80" rx="10" fill="#f4f4f2"/>${Array.from({ length: 10 }, (_, k) => `<rect x="${185 + k * 52}" y="135" width="34" height="30" rx="6" fill="#2d3e50"/>`).join("")}<rect x="420" y="0" width="60" height="50" fill="#e31b23"/><text x="450" y="292" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="44" fill="#1d3b55">ALINE SITOÉ DIATTA</text></svg>`;
const fleche = (x1, y1, x2, y2) => I.plein(`<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 220} ${x2} ${y2}" stroke="#ff4b3e" stroke-width="14" stroke-dasharray="30 18" fill="none"/><circle cx="${x2}" cy="${y2}" r="22" fill="#ff4b3e"/>`);
const cO = (lon, lat) => [(lon + 18.5) / 9 * 1000, (18.5 - lat) / 9 * 1000];
const MX = 1050, MY = 820, MS = 1.9, sur = ([x, y]) => [MX + (x - 500) * MS, MY + (y - 500) * MS];
const KAB = sur(cO(-16.68, 12.48));
const pA = (lon, lat) => [(lon + 19) / 72 * 1000, (38.5 - lat) / 74.5 * 1035];
const AF = ([x, y]) => [990 + (x - 500) * 1.6, 1151 + (y - 517) * 1.6];
const CASA = AF(pA(-16.3, 12.6)), TOMB = AF(pA(-3.0, 16.77));
const REGIONS = [[-17.45, 14.69], [-16.49, 16.03], [-16.93, 14.79], [-16.07, 14.15], [-15.55, 12.75], [-12.17, 12.55], [-13.67, 13.77], [-15.0, 15.6], [-16.27, 12.58], [-13.4, 16.3]];

module.exports = [
  {
    slug: "aline-sitoe-diatta",
    style: "serie",
    post: { title: "Aline Sitoé Diatta : elle s'est livrée pour sauver son village", body: "Les héros du Sénégal, épisode 1. Casamance, 1942 : une jeune femme dit non. Écris en commentaire le héros que tu veux voir dans la série 🇸🇳", matiere: "Histoire-Géo" },
    ambiance: "sombre",
    voix: "voix-externes/aline-sitoe-diatta.ogg",
    plans: [
      { zoom: [1.06, 1.14],
        dit: ["Cette jeune femme s'est *livrée* aux soldats pour sauver tout son *village* !"],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1150, 110)), ray(540, 1150, 2800, 2), { h: rizieres, plein: true }, { h: I.kase(), x: 160, y: 1240, l: 260, ancre: "bas", anim: "aucune" }, bok(3), vig],
        el: [P(ALINE, 360, 1520, 230, { anim: "marche", dx: -260, halo: true }), ...[0, 1, 2].map((k) => P(COLON, 720 + k * 120, 1460 - k * 20, 190, { d: 0.6 + k * 0.15 }))] },
      { zoom: [1.04, 1], origine: "50% 50%",
        dit: ["Les héros de l'*Afrique*.", "Épisode 1."],
        fond: [fond(I.ciel("sombre")), ray(540, 1100, 3000, 6, "#ff6b5e", 0.18), bok(5, "#ffd0c0"), vig],
        el: [obj(I.carteAfrique(Object.keys(I.CARTES.afrique)), 540, 1080, 900, { anim: "fondu", op: 0.9, cls: "sansContour" }), P({ ...ALINE, ombre: true }, 540, 1520, 300, { halo: true, d: 0.2 }),
          txt("LES HÉROS<br>DE L'<b>AFRIQUE</b>", "serie-nom", 540, 560, { d: 0.1 }), txt("ÉPISODE 1", "episode", 540, 1640, { p: 1 })] },
      { zoom: [1.06, 1], origine: "50% 45%",
        dit: ["Elle s'appelle *Aline* Sitoé Diatta.", "Elle a environ *vingt-trois* ans."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(7, "#fff2c0")],
        el: [obj(anneau, 540, 1385, 560, { d: 0.2, cls: "sansContour" }), P(ALINE, 540, 1400, 300, { anim: "pop", halo: true }),
          txt("ALINE<br>SITOÉ <b>DIATTA</b>", "serie-nom", 540, 620, { d: 0.3 }), txt("≈ 23 ANS", "episode", 540, 1530, { p: 1 })] },
      { zoom: [1, 1.16], origine: "40% 62%",
        dit: ["*Casamance*, 1942."],
        fond: [fond(I.ciel("nuit"), I.etoiles(50, 4)), { h: I.carteOuest(), x: MX, y: MY, l: 1000 * MS, anim: "aucune" }, vig],
        el: [obj(point, KAB[0], KAB[1], 130, { d: 0.1 }), txt("KABROUSSE", "legende", KAB[0] + 170, KAB[1] + 90, { d: 0.3 }), txt("1942", "date-or", 540, 560, { anim: "monte", d: 0.3 })] },
      { zoom: [1, 1.08],
        dit: ["C'est la *guerre*.", "L'administration coloniale exige du *riz*, du *bétail*, et des *hommes* pour l'armée."],
        fond: [fond(I.ciel("sombre")), ray(540, 1100, 2600, 2, "#ff9f6b", 0.1), fond(I.sol(1300, "#2a2420", "#0c0a08")), bok(9, "#c8c8d8"), vig],
        el: [...[0, 1, 2, 3].map((k) => P(COLON, 200 + k * 230, 1330, 190, { anim: "marche", dx: 300, d: k * 0.12 })),
          obj(sac(), 260, 780, 200, { p: 1, d: 1.3 }), obj(I.caisse("#7a5a3a"), 540, 800, 200, { p: 1, d: 2.0 }), txt("BÉTAIL", "legende", 540, 680, { p: 1, d: 2.0 }),
          P({ ombre: true, tenue: "enfant", c1: "#3a3f2a" }, 820, 960, 120, { p: 1, d: 2.6, anim: "pop" }), txt("HOMMES", "legende", 820, 680, { p: 1, d: 2.6 })] },
      { zoom: [1, 1.08],
        dit: ["À Kabrousse, cette jeune femme appelle les siens à ne plus donner leur *riz*."],
        fond: [fond(I.ciel("couchant"), I.soleil(780, 1100, 90)), ray(780, 1100, 2600, 2), { h: rizieres, plein: true }, { h: I.kase(), x: 900, y: 1230, l: 260, ancre: "bas", anim: "aucune" }, bok(11), vig],
        el: [P({ ...ALINE, bras: "leve" }, 540, 1420, 260, { anim: "pop", halo: true }), { h: I.foule(9, 13), x: 540, y: 1780, l: 1160, ancre: "bas", anim: "monte", d: 0.6 }] },
      { zoom: [1, 1.08],
        dit: ["Les gens l'*écoutent*.", "Le riz reste dans les *greniers*."],
        fond: [fond(I.ciel("aube")), ray(540, 1100, 2600, 2), fond(I.sol(1290, "#b07a44", "#4a2a14")), bok(13), vig],
        el: [{ h: I.foule(14, 15), x: 540, y: 1700, l: 1180, ancre: "bas", anim: "monte", fin: { p: 1 } },
          { h: I.kase("#b8875a"), x: 320, y: 1300, l: 300, ancre: "bas", anim: "pop", p: 1 }, { h: I.kase(), x: 760, y: 1300, l: 300, ancre: "bas", anim: "pop", p: 1, d: 0.2 },
          obj(sac(), 470, 1250, 150, { p: 1, d: 0.6 }), obj(sac(), 610, 1260, 150, { p: 1, d: 0.8, sansSon: true })] },
      { zoom: [1, 1.04],
        dit: ["Tu veux voir un héros de ta *région* dans la série ?", "Écris son nom en *commentaire*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 17)), { h: I.carteOuest(), x: 640, y: 980, l: 1500, anim: "aucune" }, vig],
        el: [...REGIONS.map(([lo, la], k) => { const [x, y] = cO(lo, la); return obj(point, 640 + (x - 500) * 1.5, 980 + (y - 500) * 1.5, 80, { d: 0.2 + k * 0.12, sansSon: k % 3 !== 0 }); }),
          txt(`<div class="bulle"><i></i>Mon héros : …</div>`, "", 540, 1480, { p: 1, anim: "monte" })] },
      { zoom: [1, 1.1],
        dit: ["Les *soldats* arrivent à Kabrousse.", "Ils *menacent* le village."],
        fond: [fond(I.ciel("sombre")), { h: alarme, plein: true }, { h: I.kase(), x: 300, y: 1260, l: 300, ancre: "bas", anim: "aucune" }, { h: I.kase("#b8875a"), x: 820, y: 1260, l: 280, ancre: "bas", anim: "aucune" }, fond(I.sol(1250, "#2a1a14", "#0c0806")), bok(19, "#ffb0a0"), vig],
        el: [...[0, 1, 2, 3, 4].map((k) => P(COLON, 120 + k * 210, 1560, 220, { anim: "marche", dx: 400, d: k * 0.15 })),
          ...[0, 1].map((k) => obj(I.fumee(), 300 + k * 520, 900, 260, { p: 1, d: k * 0.3, flotte: 20, sansSon: k > 0 }))] },
      { zoom: [1, 1.12], origine: "50% 60%",
        dit: ["Alors Aline Sitoé *sort*. *Seule*.", "Elle se *rend*."],
        fond: [fond(I.ciel("sombre")), ray(540, 1200, 2800, 1, "#ffd27a", 0.12), fond(I.sol(1300, "#2a1a14", "#0c0806")), bok(21), vig],
        el: [P(ALINE, 540, 1500, 260, { anim: "marche", dx: -300, halo: true }), ...[0, 1, 2].map((k) => P(COLON, 820 + k * 110, 1400 - k * 10, 170, { d: 0.3 })),
          txt("SEULE.", "citation", 540, 620, { d: 1.5, fin: { p: 1 } }), txt("ELLE SE <b>REND</b>.", "citation", 540, 620, { p: 1, d: 0.1 })] },
      { zoom: [1, 1.06],
        dit: ["En mai *1943*, elle est arrêtée, puis exilée loin de chez elle, à *Tombouctou*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 23)), vig],
        el: [obj(I.carteAfrique(), 990, 1151, 1600, { anim: "fondu", cls: "sansContour" }), txt("MAI 1943", "date-or", 540, 560, { anim: "monte", d: 0.2 }),
          obj(point, CASA[0], CASA[1], 100, { d: 0.4 }), { h: fleche(CASA[0], CASA[1], TOMB[0], TOMB[1]), plein: true, anim: "fondu", d: 1.6 },
          obj(point, TOMB[0], TOMB[1], 100, { d: 2.4 }), txt("TOMBOUCTOU", "legende", TOMB[0] + 60, TOMB[1] - 90, { d: 2.6 })] },
      { zoom: [1, 1.1],
        dit: ["Elle n'est jamais *revenue*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(30, 25)), { h: I.kase(), x: 540, y: 1300, l: 420, ancre: "bas", anim: "aucune" }, fond(I.sol(1290, "#1a1a22", "#06060a")), bok(25, "#cfd8ff"), vig],
        el: [P({ ...ALINE, ombre: true }, 760, 1340, 220, { op: 0.6, fin: { p: 0, d: 1.2 } })] },
      { zoom: [1, 1.08],
        dit: ["Aujourd'hui, le *bateau* qui relie Dakar à Ziguinchor porte son nom : l'Aline Sitoé *Diatta*."],
        fond: [fond(I.ciel("aube"), I.soleil(760, 1080, 110)), ray(760, 1080, 2800, 2), fond(`<rect y="1180" width="1080" height="740" fill="#26557a"/><rect y="1180" width="1080" height="740" fill="#ffb36b" opacity=".12"/>`), bok(27), vig],
        el: [obj(ferry, 540, 1150, 1000, { anim: "marche", dx: 700, flotte: 6 }), txt("DAKAR ⇄ ZIGUINCHOR", "legende", 540, 560, { d: 1.0, anim: "fondu" })] },
      { zoom: [1.04, 1],
        dit: ["Abonne-toi pour la *suite* !"],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 6, "#ff6b5e", 0.18), bok(29)],
        el: [obj(I.carteAfrique(Object.keys(I.CARTES.afrique)), 540, 1150, 760, { cls: "sansContour" }), txt("ABONNE-TOI<br>POUR LA <b>SUITE</b> !", "serie-nom", 540, 600, { d: 0.1 })] },
    ],
  },
];
