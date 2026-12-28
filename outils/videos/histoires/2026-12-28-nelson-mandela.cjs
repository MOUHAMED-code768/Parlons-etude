// Série « Les héros de l'Afrique », épisode 3 : Nelson Mandela (voix Fish Audio, style « série » + carte de légende).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const txt = (h, cls, x, y, e = {}) => ({ h, cls, x, y, anim: "pop", ...e });
const MANDELA = { cheveux: "gris", c1: "#f2efe6", c2: "#2b3a5c" };
const PRISON = { cheveux: "gris", c1: "#c9b58a", c2: "#c9b58a", sansCravate: true };
const ZINDZI = { tenue: "robe", c1: "#e0b13a", c2: "#1f9d55", cheveux: "long", bras: "papier" };
const TOUT = Object.keys(I.CARTES.afrique);
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const pA = (lon, lat) => [(lon + 19) / 72 * 1000, (38.5 - lat) / 74.5 * 1035];
const CX = 300, CY = 420, CS = 1.9, af = ([x, y]) => [CX + (x - 500) * CS, CY + (y - 517) * CS];
const CAP = af(pA(18.42, -33.92));
const PAYS = [[-17.45, 14.69], [-8, 12.65], [-4.03, 5.32], [-0.2, 5.6], [3.38, 6.52], [11.5, 3.87], [15.3, -4.32], [36.8, -1.29], [38.75, 9.03], [31.24, 30.04], [28.04, -26.2], [13.23, -8.84], [2.35, 13.51], [-13.7, 9.54], [10.2, 36.8], [-7.6, 33.6], [47.5, -18.9], [32.58, 0.35]];
const CARTE_X = 540, CARTE_Y = 1000, STATS = [["COURAGE", 10], ["PATIENCE", 10], ["PARDON", 10], ["INFLUENCE", 9]];
const carte = `<div class="carte-leg"><div class="in"><div class="haut"><span>LÉGENDE #3</span><span class="badge">LÉGENDAIRE</span></div><div class="img">${I.perso({ ...MANDELA, bras: "croises" })}</div><div class="nom" style="font-size:62px">NELSON MANDELA</div><div class="sur">Le Prisonnier libre</div><div class="stats">${STATS.map(([n, v]) => `<div class="ligne"><span>${n}</span><em></em><b>${v}</b></div>`).join("")}</div></div></div>`;
const Y0 = CARTE_Y - 565 + 22 + 98 + 480 + 118 + 50 + 26;
const jauges = (d0) => STATS.map(([, v], k) => ({ h: `<div class="jauge" style="width:${Math.round(278 * v / 10)}px"></div>`, x: CARTE_X - 390 + 22 + 44 + 270 + 22, y: Y0 + 36 + k * 72 - 6, anim: "remplit", d: d0 + k * 0.35, ancre: "coin", cls: "sansContour" }));
const cellule = [fond(I.ciel("interieur")), fond(I.parquet(1300)), bok(5, "#9fb4d0"), vig];

module.exports = [
  {
    slug: "nelson-mandela",
    style: "serie",
    post: { title: "Nelson Mandela : on lui offre la liberté… et il refuse", body: "Les héros de l'Afrique, épisode 3. 1985 : après plus de vingt ans de prison, Mandela refuse une liberté sous condition. Écris en commentaire le héros que tu veux voir 👇", matiere: "Histoire-Géo" },
    ambiance: "sombre",
    voix: "voix-externes/nelson-mandela.ogg",
    plans: [
      { zoom: [1.06, 1.14],
        dit: ["On lui offre la *liberté* après plus de vingt ans de prison… et il *refuse* !"],
        fond: [...cellule],
        el: [P({ ...PRISON, bras: "croises" }, 540, 1560, 340, { anim: "pop", halo: true }), { h: I.barreaux(), plein: true, anim: "aucune" }, txt("NON.", "citation", 540, 640, { d: 2.6 })] },
      { zoom: [1.04, 1], origine: "50% 50%",
        dit: ["Les héros de l'*Afrique*.", "Épisode 3."],
        fond: [fond(I.ciel("sombre")), ray(540, 1100, 3000, 6, "#ff6b5e", 0.18), bok(5, "#ffd0c0"), vig],
        el: [obj(I.carteAfrique(TOUT), 540, 1080, 900, { anim: "fondu", op: 0.9, cls: "sansContour" }), P({ ...MANDELA, ombre: true }, 540, 1520, 300, { halo: true, d: 0.2 }),
          txt("LES HÉROS<br>DE L'<b>AFRIQUE</b>", "serie-nom", 540, 560, { d: 0.1 }), txt("ÉPISODE 3", "episode", 540, 1640, { p: 1 })] },
      { zoom: [1.02, 1], origine: "50% 50%",
        dit: ["Il s'appelle Nelson *Mandela*."],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 4, "#ffd27a", 0.16), bok(7, "#ffe2a0"), vig],
        el: [{ h: carte, x: CARTE_X, y: CARTE_Y, anim: "pop", d: 0.1, cls: "sansContour" }, ...jauges(0.9), txt("HÉROS ÉTERNELS", "legende", 540, 1640, { d: 2.2, anim: "fondu" })] },
      { zoom: [1, 1.08],
        dit: ["En Afrique du Sud, l'*apartheid* sépare les Noirs et les Blancs."],
        fond: [fond(I.ciel("aube"), I.sol(1300, "#6b6f5a", "#2a2c22")), bok(9), vig],
        el: [obj(I.drapeauZA(), 540, 1000, 560, { anim: "fondu", op: 0.9, fin: { p: 0, d: 1.2 } }),
          ...[[120, "#1f9d55"], [260, "#e0b13a"], [400, "#2e6fe0"]].map(([x, c], k) => P({ c1: c, c2: "#333", sansCravate: true }, x, 1700, 200, { d: 1.2 + k * 0.15 })),
          ...[[680, "#f2efe6", "#c98d6a"], [820, "#9aa3b5", "#e8c3a0"], [960, "#c94a3a", "#f1c9a5"]].map(([x, c, pe], k) => P({ c1: c, c2: "#333", peau: "clair", cheveux: "court", sansCravate: true }, x, 1700, 200, { d: 1.4 + k * 0.15 })),
          { h: I.barbeles(), x: 540, y: 1720, l: 420, ancre: "bas", anim: "tombe", d: 2.0 }, txt("APARTHEID", "citation", 540, 640, { d: 1.6 })] },
      { zoom: [1, 1.08],
        dit: ["Mandela se *bat* contre ce système.", "En *1964*, il est condamné à la prison à *vie*."],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1150, 100)), ray(540, 1150, 2800, 2), fond(I.sol(1300, "#5a5a4a", "#2a2a22")), bok(11), vig],
        el: [P({ ...MANDELA, bras: "leve" }, 540, 1560, 320, { anim: "pop", halo: true, fin: { p: 1, d: 0.2 } }), { h: I.foule(12, 11), x: 540, y: 1880, l: 1200, ancre: "bas", anim: "monte", d: 0.3, fin: { p: 1, d: 0.2 } },
          P({ ...PRISON }, 540, 1560, 320, { p: 1, d: 0.3 }), { h: I.barreaux(), plein: true, anim: "tombe", p: 1, d: 0.3 }, txt("PRISON<br>À <b>VIE</b>", "citation", 540, 640, { p: 1, d: 1.2 })] },
      { zoom: [1, 1.1],
        dit: ["Sur l'île de *Robben* Island, il passe des années à casser des *pierres*."],
        fond: [fond(I.ciel("aube"), I.soleil(800, 1000, 90, "#ffe1a1")), bok(13), vig],
        el: [obj(I.ile(), 540, 900, 1000, { anim: "fondu" }), txt("ROBBEN ISLAND", "legende", 540, 560, { d: 0.3, anim: "fondu" }), { h: I.plein(I.sol(1350, "#9a9484", "#4a463c")), plein: true, anim: "fondu", d: 1.2 },
          P({ ...PRISON }, 330, 1650, 270, { d: 1.4 }), obj(I.pierres(), 720, 1640, 440, { d: 1.8, ancre: "bas" })] },
      { zoom: [1, 1.08],
        dit: ["En *1985*, le président lui propose de sortir, à une *condition* : renoncer à la lutte."],
        fond: [...cellule],
        el: [txt("1985", "date-or", 540, 560, { anim: "monte" }), P({ ...PRISON, bras: "croises" }, 540, 1560, 300, { halo: true }), { h: I.barreaux(), plein: true, anim: "aucune", op: 0.6 },
          obj(I.lettre(), 540, 1050, 380, { d: 1.4 }), txt("LIBRE SI…<br>TU <b>RENONCES</b>", "citation", 540, 760, { d: 2.4 })] },
      { zoom: [1, 1.04],
        dit: ["Tu veux voir un héros de ton *pays* dans la série ?", "Écris son nom en *commentaire*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 17)), vig],
        el: [obj(I.carteAfrique(), 540, 1050, 980, { anim: "fondu", cls: "sansContour" }),
          ...PAYS.map(([lo, la], k) => { const [x, y] = pA(lo, la); return obj(point, 540 + (x - 500) * 0.98, 1050 + (y - 517) * 0.98, 70, { d: 0.2 + k * 0.1, sansSon: k % 4 !== 0 }); }),
          txt(`<div class="bulle"><i></i>Mon héros : …</div>`, "", 540, 1640, { p: 1, anim: "monte" })] },
      { zoom: [1, 1.1],
        dit: ["Mandela répond par une *lettre*.", "Sa fille *Zindzi* la lit devant une foule *immense*."],
        fond: [fond(I.ciel("couchant")), ray(540, 1000, 2800, 2), bok(19), vig],
        el: [obj(I.lettre(), 540, 1000, 460, { fin: { p: 1, d: 0.1 } }), { h: I.stade(), x: 540, y: 1300, l: 1100, ancre: "bas", anim: "fondu", p: 1 },
          P(ZINDZI, 540, 1500, 280, { p: 1, d: 0.3, halo: true }), { h: I.foule(14, 21), x: 540, y: 1880, l: 1200, ancre: "bas", anim: "monte", p: 1, d: 0.6 }] },
      { zoom: [1.02, 1.1],
        dit: ["Il écrit : seuls les hommes *libres* peuvent négocier, un prisonnier ne le peut pas. Il *reste* en prison."],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 2800, 3, "#ffd27a", 0.12), bok(23), vig],
        el: [txt("« SEULS LES HOMMES<br><b>LIBRES</b><br>PEUVENT NÉGOCIER »", "citation", 540, 900, { d: 0.6, fin: { p: 0, d: 5.6 } }), txt("IL <b>RESTE</b>.", "citation", 540, 760, { d: 5.9 }), P({ ...PRISON }, 540, 1700, 260, { d: 0.2 }), { h: I.barreaux(), plein: true, anim: "tombe", d: 5.8 }] },
      { zoom: [1, 1.08],
        dit: ["Cinq ans plus tard, en *1990*, il sort enfin, après *27* ans."],
        fond: [fond(I.ciel("aube"), I.soleil(540, 1100, 120, "#ffe1a1")), ray(540, 1100, 2800, 2, "#fff0c0", 0.2), fond(I.sol(1300, "#6b7a4a", "#2a3a1e")), bok(27), vig],
        el: [txt("1990", "date-or", 540, 560, { anim: "monte" }), P({ ...MANDELA, bras: "celebre" }, 540, 1560, 320, { anim: "marche", dx: 0, halo: true, d: 0.3 }), { h: I.foule(14, 27), x: 540, y: 1880, l: 1200, ancre: "bas", anim: "monte", d: 0.6 }, txt("27 ANS", "citation", 540, 780, { d: 2.4 })] },
      { zoom: [1.02, 1], origine: "50% 50%",
        dit: ["En *1994*, il devient le premier président *noir* d'Afrique du Sud."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(29, "#fff2c0")],
        el: [obj(I.urne(), 540, 700, 300, { fin: { p: 0, d: 1.6 } }), { h: carte, x: CARTE_X, y: CARTE_Y, anim: "pop", d: 1.6, cls: "sansContour" }, ...jauges(2.2)] },
      { zoom: [1.04, 1],
        dit: ["Abonne-toi pour la *suite* !"],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 6, "#ff6b5e", 0.18), bok(31)],
        el: [obj(I.carteAfrique(TOUT), 540, 1150, 760, { cls: "sansContour" }), txt("ABONNE-TOI<br>POUR LA <b>SUITE</b> !", "serie-nom", 540, 600, { d: 0.1 })] },
    ],
  },
];
