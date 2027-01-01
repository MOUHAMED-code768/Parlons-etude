// Série « Les héros de l'Afrique », épisode 6 : Samory Touré (voix Fish Audio, style « série » + carte de légende).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const txt = (h, cls, x, y, e = {}) => ({ h, cls, x, y, anim: "pop", ...e });
const SAMORY = { tenue: "boubou", c1: "#f2efe6", c2: "#7a1f2b", coiffe: "#f2efe6", barbe: true };
const SOLDATFR = { c1: "#2b3a6c", c2: "#2b3a6c", peau: "clair", casquette: "#c8202a", sansCravate: true };
const SOFA = (c) => ({ tenue: "boubou", c1: c, c2: "#3a2a1a", sansCravate: true });
const TOUT = Object.keys(I.CARTES.afrique);
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const pA = (lon, lat) => [(lon + 19) / 72 * 1000, (38.5 - lat) / 74.5 * 1035];
const PAYS = [[-17.45, 14.69], [-8, 12.65], [-4.03, 5.32], [-0.2, 5.6], [3.38, 6.52], [11.5, 3.87], [15.3, -4.32], [36.8, -1.29], [38.75, 9.03], [31.24, 30.04], [28.04, -26.2], [13.23, -8.84], [2.35, 13.51], [-13.7, 9.54], [10.2, 36.8], [-7.6, 33.6], [47.5, -18.9], [32.58, 0.35]];
// carte d'Afrique de l'Ouest zoomée : Bissandougou (Guinée) au centre
const CS = 1.8, B0 = pA(-9.0, 10.5), CX = 540 - (B0[0] - 500) * CS + 60, CY = 1000 - (B0[1] - 517) * CS;
const af = ([x, y]) => [CX + (x - 500) * CS, CY + (y - 517) * CS];
const BISS = af(pA(-9.0, 10.5)), KONG = af(pA(-4.5, 8.9)), GAB = af(pA(10.5, -0.2));
const fleche = (a, b) => I.plein(`<path d="M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${Math.min(a[1], b[1]) - 160} ${b[0]} ${b[1]}" stroke="#ff4b3e" stroke-width="14" stroke-dasharray="28 18" fill="none"/>`);
const CARTE_X = 540, CARTE_Y = 1000, STATS = [["RÉSISTANCE", 10], ["STRATÉGIE", 10], ["COURAGE", 9], ["TÉNACITÉ", 10]];
const carte = `<div class="carte-leg"><div class="in"><div class="haut"><span>LÉGENDE #6</span><span class="badge">LÉGENDAIRE</span></div><div class="img">${I.perso({ ...SAMORY, bras: "croises" })}</div><div class="nom" style="font-size:74px">SAMORY TOURÉ</div><div class="sur">L'Empereur résistant</div><div class="stats">${STATS.map(([n, v]) => `<div class="ligne"><span>${n}</span><em></em><b>${v}</b></div>`).join("")}</div></div></div>`;
const Y0 = CARTE_Y - 565 + 22 + 98 + 480 + 118 + 50 + 26;
const jauges = (d0) => STATS.map(([, v], k) => ({ h: `<div class="jauge" style="width:${Math.round(278 * v / 10)}px"></div>`, x: CARTE_X - 390 + 22 + 44 + 270 + 22, y: Y0 + 36 + k * 72 - 6, anim: "remplit", d: d0 + k * 0.35, ancre: "coin", cls: "sansContour" }));
const savane = [fond(I.ciel("couchant"), I.soleil(540, 1150, 110)), ray(540, 1150, 2800, 2), fond(I.sol(1300, "#8a7a3a", "#3a3216")), bok(3), vig];
const nuit = [fond(I.ciel("nuit"), I.etoiles(40, 9)), vig];

module.exports = [
  {
    slug: "samory-toure",
    style: "serie",
    post: { title: "Samory Touré : plus de quinze ans face à l'armée française", body: "Les héros de l'Afrique, épisode 6. Fondateur de l'empire du Wassoulou, Samory Touré a résisté à la conquête coloniale jusqu'en 1898. Écris en commentaire le héros que tu veux voir 👇", matiere: "Histoire-Géo" },
    ambiance: "sombre",
    voix: "voix-externes/samory-toure.ogg",
    plans: [
      { zoom: [1.06, 1.14],
        dit: ["Pendant plus de quinze ans, il a tenu *tête* à l'armée *française* !"],
        fond: savane,
        el: [obj(I.cheval("#f2efe8", I.perso(SAMORY)), 540, 1300, 900, { halo: true, anim: "pop" }), ...[0, 1].map((k) => P(SOFA(["#7a3a1a", "#2a4a6a"][k]), k ? 960 : 120, 1820, 220, { d: 0.5 + k * 0.1 })),
          txt("+ DE 15 ANS", "citation", 540, 660, { d: 2.0 })] },
      { zoom: [1.04, 1], origine: "50% 50%",
        dit: ["Les héros de l'*Afrique*.", "Épisode 6."],
        fond: [fond(I.ciel("sombre")), ray(540, 1100, 3000, 6, "#ff6b5e", 0.18), bok(5, "#ffd0c0"), vig],
        el: [obj(I.carteAfrique(TOUT), 540, 1080, 900, { anim: "fondu", op: 0.9, cls: "sansContour" }), P({ ...SAMORY, ombre: true }, 540, 1520, 300, { halo: true, d: 0.2 }),
          txt("LES HÉROS<br>DE L'<b>AFRIQUE</b>", "serie-nom", 540, 560, { d: 0.1 }), txt("ÉPISODE 6", "episode", 540, 1640, { p: 1 })] },
      { zoom: [1.02, 1], origine: "50% 50%",
        dit: ["Il s'appelle Samory *Touré*."],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 4, "#ffd27a", 0.16), bok(7, "#ffe2a0"), vig],
        el: [{ h: carte, x: CARTE_X, y: CARTE_Y, anim: "pop", d: 0.1, cls: "sansContour" }, ...jauges(0.9), txt("HÉROS ÉTERNELS", "legende", 540, 1640, { d: 2.2, anim: "fondu" })] },
      { zoom: [1, 1.08],
        dit: ["Né en *Guinée* vers 1830, il était d'abord *marchand*."],
        fond: nuit,
        el: [obj(I.carteAfrique(["GIN"]), CX, CY, 1000 * CS, { anim: "fondu", op: 0.7, cls: "sansContour" }), txt("GUINÉE", "citation", 540, 640, { d: 0.3 }),
          P({ ...SAMORY, coiffe: undefined, barbe: false, bras: "papier" }, 360, 2100, 560, { d: 1.6 }), obj(I.caisse(), 800, 1800, 300, { d: 2.0, ancre: "bas" })] },
      { zoom: [1, 1.08],
        dit: ["Il bâtit un immense *empire* : le *Wassoulou*."],
        fond: nuit,
        el: [obj(I.carteAfrique(["GIN", "MLI", "CIV"]), CX, CY, 1000 * CS, { anim: "fondu", cls: "sansContour" }), obj(point, BISS[0], BISS[1], 110, { d: 0.4 }), txt("WASSOULOU", "citation", 540, 1640, { d: 1.2 })] },
      { zoom: [1, 1.08],
        dit: ["Dans les années *1880*, l'armée française arrive pour *conquérir* la région."],
        fond: savane,
        el: [txt("1880", "date-or", 540, 560, { anim: "monte" }), ...[0, 1, 2, 3, 4].map((k) => P({ ...SOLDATFR }, 120 + k * 210, 1700, 230, { anim: "marche", dx: 300, d: 0.4 + k * 0.12 }))] },
      { zoom: [1.02, 1.1],
        dit: ["Samory *refuse* de se soumettre."],
        fond: [...savane],
        el: [P({ ...SAMORY, bras: "croises" }, 540, 3050, 1000, { anim: "pop" }), txt("NON.", "citation", 540, 1500, { d: 0.8 })] },
      { zoom: [1, 1.08],
        dit: ["Il fait venir des *fusils* modernes, et ses *forgerons* apprennent même à les copier."],
        fond: [fond(I.ciel("interieur")), fond(I.parquet(1300)), ray(540, 1100, 2800, 2, "#ff9a4a", 0.16), bok(11, "#ffb070"), vig],
        el: [obj(I.fusil(), 540, 700, 760, { fin: { p: 0, d: 2.4 } }), obj(I.forge(), 540, 1300, 620, { d: 2.4, halo: true }), P(SOFA("#5a3a1a"), 220, 1700, 240, { d: 2.8 }),
          obj(I.fusil(), 540, 680, 620, { d: 4.0 }), txt("FAIT <b>MAISON</b>", "citation", 540, 860, { d: 4.4 })] },
      { zoom: [1, 1.04],
        dit: ["Tu veux voir un héros de ton *pays* dans la série ?", "Écris son nom en *commentaire*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 17)), vig],
        el: [obj(I.carteAfrique(), 540, 1050, 980, { anim: "fondu", cls: "sansContour" }),
          ...PAYS.map(([lo, la], k) => { const [x, y] = pA(lo, la); return obj(point, 540 + (x - 500) * 0.98, 1050 + (y - 517) * 0.98, 70, { d: 0.2 + k * 0.1, sansSon: k % 4 !== 0 }); }),
          txt(`<div class="bulle"><i></i>Mon héros : …</div>`, "", 540, 1640, { p: 1, anim: "monte" })] },
      { zoom: [1, 1.08],
        dit: ["Quand les Français avancent, il déplace tout son *empire* vers l'*est*, avec son armée et son *peuple*."],
        fond: nuit,
        el: [obj(I.carteAfrique(["GIN", "MLI", "CIV"]), CX, CY, 1000 * CS, { anim: "fondu", cls: "sansContour" }), obj(point, BISS[0], BISS[1], 100), { h: fleche(BISS, KONG), plein: true, anim: "fondu", d: 1.4 },
          obj(point, KONG[0], KONG[1], 100, { d: 2.4 }), txt("VERS L'EST", "citation", 540, 1640, { d: 2.6 })] },
      { zoom: [1, 1.08],
        dit: ["Il résiste encore pendant des *années*."],
        fond: savane,
        el: [obj(I.cheval("#f2efe8", I.perso(SAMORY)), 540, 1300, 820, { halo: true, anim: "marche", dx: -200 }), ...[0, 1, 2].map((k) => P(SOFA(["#7a3a1a", "#3a5a2a", "#2a4a6a"][k]), 220 + k * 320, 1800, 220, { anim: "marche", dx: -200, d: 0.2 + k * 0.1 }))] },
      { zoom: [1.04, 1.12],
        dit: ["Mais en *1898*, il est capturé par *surprise*."],
        fond: [fond(I.ciel("sombre")), bok(13, "#9fb4d0"), vig],
        el: [txt("1898", "date-or", 540, 560, { anim: "fondu" }), P({ ...SAMORY, ombre: true }, 540, 1560, 320), P({ ...SOLDATFR }, 220, 1620, 260, { d: 1.2, anim: "marche", dx: 120 }), P({ ...SOLDATFR }, 860, 1620, 260, { d: 1.3, anim: "marche", dx: -120 })] },
      { zoom: [1, 1.08],
        dit: ["Les Français l'exilent au *Gabon*, où il meurt deux ans plus *tard*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 23)), vig],
        el: [obj(I.carteAfrique(["GAB"]), 540, 1050, 980, { anim: "fondu", cls: "sansContour" }), obj(point, 540 + (pA(-8, 8.5)[0] - 500) * 0.98, 1050 + (pA(-8, 8.5)[1] - 517) * 0.98, 90, { d: 0.3 }),
          { h: fleche([540 + (pA(-8, 8.5)[0] - 500) * 0.98, 1050 + (pA(-8, 8.5)[1] - 517) * 0.98], [540 + (pA(10.5, -0.6)[0] - 500) * 0.98, 1050 + (pA(10.5, -0.6)[1] - 517) * 0.98]), plein: true, anim: "fondu", d: 0.8 },
          txt("GABON", "legende", 540 + (pA(10.5, -0.6)[0] - 500) * 0.98 + 40, 1050 + (pA(10.5, -0.6)[1] - 517) * 0.98 + 80, { d: 1.6 }), txt("EXIL", "citation", 540, 1640, { d: 2.0 })] },
      { zoom: [1.02, 1], origine: "50% 50%",
        dit: ["Aujourd'hui, en Afrique de l'Ouest, Samory Touré reste un *symbole* de la *résistance*."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(29, "#fff2c0")],
        el: [{ h: carte, x: CARTE_X, y: CARTE_Y, anim: "pop", cls: "sansContour" }, ...jauges(0.6)] },
      { zoom: [1.04, 1],
        dit: ["Abonne-toi pour la *suite* !"],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 6, "#ff6b5e", 0.18), bok(31)],
        el: [obj(I.carteAfrique(TOUT), 540, 1150, 760, { cls: "sansContour" }), txt("ABONNE-TOI<br>POUR LA <b>SUITE</b> !", "serie-nom", 540, 600, { d: 0.1 })] },
    ],
  },
];
