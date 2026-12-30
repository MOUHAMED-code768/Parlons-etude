// Série « Les héros de l'Afrique », épisode 5 : Yaa Asantewaa (voix Fish Audio, style « série » + carte de légende).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const txt = (h, cls, x, y, e = {}) => ({ h, cls, x, y, anim: "pop", ...e });
const YAA = { tenue: "robe", c1: "#e0b13a", c2: "#1f7a3a", cheveux: "gris", coiffe: "#b8202a" };
const CHEF = { tenue: "boubou", c1: "#d9a83a", c2: "#1f5a3a", cheveux: "gris" };
const GOUV = { c1: "#f2efe6", c2: "#f2efe6", peau: "clair", casquette: "#e8e2cc" };
const GUERRIER = (c) => ({ tenue: "boubou", c1: c, c2: "#3a2a1a", sansCravate: true });
const TOUT = Object.keys(I.CARTES.afrique);
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const croix = `<svg viewBox="0 0 100 100"><path d="M15 15 L85 85 M85 15 L15 85" stroke="#ff3b30" stroke-width="16" stroke-linecap="round"/></svg>`;
const pA = (lon, lat) => [(lon + 19) / 72 * 1000, (38.5 - lat) / 74.5 * 1035];
const PAYS = [[-17.45, 14.69], [-8, 12.65], [-4.03, 5.32], [-0.2, 5.6], [3.38, 6.52], [11.5, 3.87], [15.3, -4.32], [36.8, -1.29], [38.75, 9.03], [31.24, 30.04], [28.04, -26.2], [13.23, -8.84], [2.35, 13.51], [-13.7, 9.54], [10.2, 36.8], [-7.6, 33.6], [47.5, -18.9], [32.58, 0.35]];
const CX = 1110, CY = 1165, CS = 2.2, af = ([x, y]) => [CX + (x - 500) * CS, CY + (y - 517) * CS];
const KUMASI = af(pA(-1.62, 6.69)), SEY = [980, 1520];
const CARTE_X = 540, CARTE_Y = 1000, STATS = [["COURAGE", 10], ["LEADERSHIP", 10], ["DÉTERMINATION", 10], ["STRATÉGIE", 8]];
const carte = `<div class="carte-leg"><div class="in"><div class="haut"><span>LÉGENDE #5</span><span class="badge">LÉGENDAIRE</span></div><div class="img">${I.perso({ ...YAA, bras: "croises" })}</div><div class="nom" style="font-size:72px">YAA ASANTEWAA</div><div class="sur">La Reine guerrière</div><div class="stats" style="font-size:0">${STATS.map(([n, v]) => `<div class="ligne" style="font-size:46px"><span>${n}</span><em></em><b>${v}</b></div>`).join("")}</div></div></div>`;
const Y0 = CARTE_Y - 565 + 22 + 98 + 480 + 118 + 50 + 26;
const jauges = (d0) => STATS.map(([, v], k) => ({ h: `<div class="jauge" style="width:${Math.round(278 * v / 10)}px"></div>`, x: CARTE_X - 390 + 22 + 44 + 270 + 22, y: Y0 + 36 + k * 72 - 6, anim: "remplit", d: d0 + k * 0.35, ancre: "coin", cls: "sansContour" }));
const palais = [fond(I.ciel("interieur")), fond(I.parquet(1300)), ray(540, 1000, 2800, 2, "#ffd27a", 0.12), bok(5, "#ffe2a0"), vig];
const brousse = [fond(I.ciel("couchant"), I.soleil(540, 1150, 110)), ray(540, 1150, 2800, 2), fond(I.sol(1300, "#5a7a2a", "#2a3a12")), bok(3), vig];

module.exports = [
  {
    slug: "yaa-asantewaa",
    style: "serie",
    post: { title: "Yaa Asantewaa : la reine qui a lancé la guerre quand les hommes hésitaient", body: "Les héros de l'Afrique, épisode 5. 1900, royaume ashanti : une reine mère de soixante ans se lève pour protéger le Tabouret d'or. Écris en commentaire le héros que tu veux voir 👇", matiere: "Histoire-Géo" },
    ambiance: "sombre",
    voix: "voix-externes/yaa-asantewaa.ogg",
    plans: [
      { zoom: [1.06, 1.14],
        dit: ["Les hommes avaient *peur*, alors c'est une femme de soixante ans qui a lancé la *guerre* !"],
        fond: brousse,
        el: [...[0, 1, 2, 3].map((k) => P({ ...GUERRIER(["#7a3a1a", "#3a5a2a", "#5a2a5a", "#2a4a6a"][k]) }, 150 + k * 260, 1700, 230, { d: 0.6 + k * 0.1 })), P({ ...YAA, bras: "leve" }, 540, 1580, 330, { anim: "pop", halo: true }),
          txt("60 ANS", "citation", 540, 680, { d: 2.2 })] },
      { zoom: [1.04, 1], origine: "50% 50%",
        dit: ["Les héros de l'*Afrique*.", "Épisode 5."],
        fond: [fond(I.ciel("sombre")), ray(540, 1100, 3000, 6, "#ff6b5e", 0.18), bok(5, "#ffd0c0"), vig],
        el: [obj(I.carteAfrique(TOUT), 540, 1080, 900, { anim: "fondu", op: 0.9, cls: "sansContour" }), P({ ...YAA, ombre: true }, 540, 1520, 300, { halo: true, d: 0.2 }),
          txt("LES HÉROS<br>DE L'<b>AFRIQUE</b>", "serie-nom", 540, 560, { d: 0.1 }), txt("ÉPISODE 5", "episode", 540, 1640, { p: 1 })] },
      { zoom: [1.02, 1], origine: "50% 50%",
        dit: ["Elle s'appelle Yaa *Asantewaa*."],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 4, "#ffd27a", 0.16), bok(7, "#ffe2a0"), vig],
        el: [{ h: carte, x: CARTE_X, y: CARTE_Y, anim: "pop", d: 0.1, cls: "sansContour" }, ...jauges(0.9), txt("HÉROS ÉTERNELS", "legende", 540, 1640, { d: 2.2, anim: "fondu" })] },
      { zoom: [1, 1.08],
        dit: ["Elle est reine mère d'*Ejisu*, au royaume *ashanti*, dans l'actuel *Ghana*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 9)), vig],
        el: [obj(I.carteAfrique(["GHA"]), CX, CY, 1000 * CS, { anim: "fondu", cls: "sansContour" }), obj(point, KUMASI[0], KUMASI[1], 110, { d: 0.6 }), txt("ROYAUME ASHANTI", "legende", KUMASI[0], KUMASI[1] - 90, { d: 0.8 }),
          txt("GHANA", "citation", 540, 1600, { d: 2.4 })] },
      { zoom: [1, 1.08],
        dit: ["Nous sommes en *1900*.", "Le gouverneur britannique exige qu'on lui donne le Tabouret d'*or*."],
        fond: palais,
        el: [txt("1900", "date-or", 540, 560, { anim: "monte" }), P({ ...GOUV, bras: "papier" }, 330, 1600, 320, { p: 1, halo: true }), obj(I.tabouret(), 790, 1350, 380, { p: 1, d: 1.6 }), txt("DONNEZ-LE-MOI", "citation", 540, 760, { p: 1, d: 2.6 })] },
      { zoom: [1.02, 1.1],
        dit: ["Le Tabouret d'or, c'est l'*âme* du peuple ashanti.", "Personne n'a le droit de s'*asseoir* dessus."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 1000, 3000, 4, "#fff4d0", 0.24), bok(9, "#fff2c0")],
        el: [obj(I.tabouret(), 540, 1100, 620, { halo: true }), txt("L'ÂME DU <b>PEUPLE</b>", "citation", 540, 680, { d: 1.2 }), obj(croix, 540, 1000, 300, { p: 1, d: 0.8 })] },
      { zoom: [1, 1.06],
        dit: ["Les chefs *hésitent*."],
        fond: palais,
        el: [...[0, 1, 2].map((k) => P({ ...CHEF, c1: ["#d9a83a", "#7a3a1a", "#3a5a2a"][k], bras: "croises" }, 250 + k * 290, 1600, 270, { d: k * 0.15 })), txt("…", "citation", 540, 760, { d: 0.6 })] },
      { zoom: [1, 1.04],
        dit: ["Tu veux voir un héros de ton *pays* dans la série ?", "Écris son nom en *commentaire*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 17)), vig],
        el: [obj(I.carteAfrique(), 540, 1050, 980, { anim: "fondu", cls: "sansContour" }),
          ...PAYS.map(([lo, la], k) => { const [x, y] = pA(lo, la); return obj(point, 540 + (x - 500) * 0.98, 1050 + (y - 517) * 0.98, 70, { d: 0.2 + k * 0.1, sansSon: k % 4 !== 0 }); }),
          txt(`<div class="bulle"><i></i>Mon héros : …</div>`, "", 540, 1640, { p: 1, anim: "monte" })] },
      { zoom: [1.04, 1.14],
        dit: ["Alors Yaa Asantewaa se *lève* : si vous, les hommes, ne vous battez pas, nous, les *femmes*, nous le ferons."],
        fond: [...palais],
        el: [P({ ...YAA, bras: "leve" }, 540, 1600, 360, { anim: "monte", halo: true }), txt("NOUS, LES <b>FEMMES</b>,<br>NOUS LE FERONS.", "citation", 540, 720, { d: 3.4 })] },
      { zoom: [1, 1.08],
        dit: ["Elle prend la tête des *guerriers*.", "Pendant des mois, ils assiègent le fort britannique de *Kumasi*."],
        fond: brousse,
        el: [P({ ...YAA, bras: "leve" }, 540, 1520, 300, { halo: true, fin: { p: 1, d: 0 } }), ...[0, 1, 2, 3, 4].map((k) => P(GUERRIER(["#7a3a1a", "#3a5a2a", "#5a2a5a", "#2a4a6a", "#6a5a1a"][k]), 120 + k * 210, 1760, 220, { d: 0.4 + k * 0.1, anim: "marche", dx: -200 })),
          { h: I.fort(), x: 540, y: 1300, l: 880, ancre: "bas", anim: "fondu", p: 1 }, txt("KUMASI", "legende", 540, 560, { p: 1, d: 0.3, anim: "fondu" })] },
      { zoom: [1, 1.08],
        dit: ["À la fin, elle est *capturée*, puis exilée aux *Seychelles*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 23)), vig],
        el: [obj(I.carteAfrique(), 540, 1050, 980, { anim: "fondu", cls: "sansContour" }), obj(point, 540 + (pA(-1.62, 6.69)[0] - 500) * 0.98, 1050 + (pA(-1.62, 6.69)[1] - 517) * 0.98, 90, { d: 0.3 }),
          obj(point, 1010, 1050 + (pA(55.45, -4.62)[1] - 517) * 0.98, 90, { d: 1.8 }), txt("SEYCHELLES", "legende", 830, 1050 + (pA(55.45, -4.62)[1] - 517) * 0.98 - 80, { d: 2.0 }), txt("EXIL", "citation", 540, 1640, { d: 2.4 })] },
      { zoom: [1.02, 1.1],
        dit: ["Mais le Tabouret d'or ne sera *jamais* pris."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 1000, 3000, 4, "#fff4d0", 0.24), bok(25, "#fff2c0")],
        el: [obj(I.tabouret(), 540, 1150, 620, { halo: true }), txt("JAMAIS.", "citation", 540, 680, { d: 1.0 })] },
      { zoom: [1.02, 1], origine: "50% 50%",
        dit: ["Aujourd'hui, il est toujours entre les mains du peuple *ashanti*."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(29, "#fff2c0")],
        el: [{ h: carte, x: CARTE_X, y: CARTE_Y, anim: "pop", cls: "sansContour" }, ...jauges(0.6)] },
      { zoom: [1.04, 1],
        dit: ["Abonne-toi pour la *suite* !"],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 6, "#ff6b5e", 0.18), bok(31)],
        el: [obj(I.carteAfrique(TOUT), 540, 1150, 760, { cls: "sansContour" }), txt("ABONNE-TOI<br>POUR LA <b>SUITE</b> !", "serie-nom", 540, 600, { d: 0.1 })] },
    ],
  },
];
