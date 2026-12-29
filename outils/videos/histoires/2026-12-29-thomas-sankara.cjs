// Série « Les héros de l'Afrique », épisode 4 : Thomas Sankara (voix Fish Audio, style « série » + carte de légende).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const txt = (h, cls, x, y, e = {}) => ({ h, cls, x, y, anim: "pop", ...e });
const SANKARA = { c1: "#6b7a3a", c2: "#6b7a3a", casquette: "#b8202a", sansCravate: true };
const MINISTRE = { c1: "#f2efe6", c2: "#2b3a5c" };
const TOUT = Object.keys(I.CARTES.afrique);
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const croix = `<svg viewBox="0 0 100 100"><path d="M15 15 L85 85 M85 15 L15 85" stroke="#ff3b30" stroke-width="16" stroke-linecap="round"/></svg>`;
const pA = (lon, lat) => [(lon + 19) / 72 * 1000, (38.5 - lat) / 74.5 * 1035];
const PAYS = [[-17.45, 14.69], [-8, 12.65], [-4.03, 5.32], [-0.2, 5.6], [3.38, 6.52], [11.5, 3.87], [15.3, -4.32], [36.8, -1.29], [38.75, 9.03], [31.24, 30.04], [28.04, -26.2], [13.23, -8.84], [2.35, 13.51], [-13.7, 9.54], [10.2, 36.8], [-7.6, 33.6], [47.5, -18.9], [32.58, 0.35]];
const CARTE_X = 540, CARTE_Y = 1000, STATS = [["INTÉGRITÉ", 10], ["COURAGE", 10], ["AUDACE", 9], ["MODESTIE", 10]];
const carte = `<div class="carte-leg"><div class="in"><div class="haut"><span>LÉGENDE #4</span><span class="badge">LÉGENDAIRE</span></div><div class="img">${I.perso({ ...SANKARA, bras: "croises" })}</div><div class="nom" style="font-size:66px">THOMAS SANKARA</div><div class="sur">Le Président intègre</div><div class="stats">${STATS.map(([n, v]) => `<div class="ligne"><span>${n}</span><em></em><b>${v}</b></div>`).join("")}</div></div></div>`;
const Y0 = CARTE_Y - 565 + 22 + 98 + 480 + 118 + 50 + 26;
const jauges = (d0) => STATS.map(([, v], k) => ({ h: `<div class="jauge" style="width:${Math.round(278 * v / 10)}px"></div>`, x: CARTE_X - 390 + 22 + 44 + 270 + 22, y: Y0 + 36 + k * 72 - 6, anim: "remplit", d: d0 + k * 0.35, ancre: "coin", cls: "sansContour" }));
const route = [fond(I.ciel("couchant"), I.soleil(540, 1150, 110)), ray(540, 1150, 2800, 2), fond(I.sol(1300, "#b5733a", "#5a3218")), bok(3), vig];

module.exports = [
  {
    slug: "thomas-sankara",
    style: "serie",
    post: { title: "Thomas Sankara : le président qui a vendu les voitures de luxe", body: "Les héros de l'Afrique, épisode 4. Burkina Faso, années 1980 : un président qui vit simplement et change son pays. Écris en commentaire le héros que tu veux voir 👇", matiere: "Histoire-Géo" },
    ambiance: "sombre",
    voix: "voix-externes/thomas-sankara.ogg",
    plans: [
      { zoom: [1.06, 1.14],
        dit: ["Ce président a *vendu* toutes les voitures de *luxe* de son gouvernement !"],
        fond: route,
        el: [...[0, 1, 2].map((k) => obj(I.voiture(), 230 + k * 310, 1420 + k * 60, 380, { d: 0.1 + k * 0.2 })), P({ ...SANKARA, bras: "leve" }, 540, 1820, 300, { anim: "pop", halo: true, d: 0.8 }),
          txt("VENDU !", "citation", 540, 680, { d: 2.0 })] },
      { zoom: [1.04, 1], origine: "50% 50%",
        dit: ["Les héros de l'*Afrique*.", "Épisode 4."],
        fond: [fond(I.ciel("sombre")), ray(540, 1100, 3000, 6, "#ff6b5e", 0.18), bok(5, "#ffd0c0"), vig],
        el: [obj(I.carteAfrique(TOUT), 540, 1080, 900, { anim: "fondu", op: 0.9, cls: "sansContour" }), P({ ...SANKARA, ombre: true }, 540, 1520, 300, { halo: true, d: 0.2 }),
          txt("LES HÉROS<br>DE L'<b>AFRIQUE</b>", "serie-nom", 540, 560, { d: 0.1 }), txt("ÉPISODE 4", "episode", 540, 1640, { p: 1 })] },
      { zoom: [1.02, 1], origine: "50% 50%",
        dit: ["Il s'appelle Thomas *Sankara*."],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 4, "#ffd27a", 0.16), bok(7, "#ffe2a0"), vig],
        el: [{ h: carte, x: CARTE_X, y: CARTE_Y, anim: "pop", d: 0.1, cls: "sansContour" }, ...jauges(0.9), txt("HÉROS ÉTERNELS", "legende", 540, 1640, { d: 2.2, anim: "fondu" })] },
      { zoom: [1, 1.08],
        dit: ["En *1983*, à trente-trois ans, il prend la tête de la Haute-*Volta*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 9)), vig],
        el: [obj(I.carteAfrique(["BFA"]), 540, 1080, 1000, { anim: "fondu", cls: "sansContour" }), txt("1983", "date-or", 540, 560, { anim: "monte", d: 0.2 }), txt("33 ANS", "citation", 540, 1640, { d: 1.6 })] },
      { zoom: [1, 1.08],
        dit: ["Un an plus tard, il donne au pays un nouveau *nom* : le *Burkina* Faso, le pays des hommes *intègres*."],
        fond: [fond(I.ciel("aube")), ray(540, 1000, 2800, 3, "#fff0c0", 0.16), bok(11), vig],
        el: [txt("HAUTE-VOLTA", "citation", 540, 640, { fin: { p: 0, d: 2.2 } }), obj(croix, 540, 640, 300, { d: 1.6, fin: { p: 0, d: 2.2 } }),
          obj(I.drapeauBF(), 540, 1050, 640, { d: 2.4 }), txt("BURKINA <b>FASO</b>", "citation", 540, 640, { d: 2.4 }), txt("LE PAYS DES HOMMES INTÈGRES", "legende", 540, 1420, { d: 4.0, anim: "fondu" })] },
      { zoom: [1, 1.08],
        dit: ["Il vend les grosses *Mercedes* de l'État.", "Ses ministres roulent désormais en petite *Renault 5*."],
        fond: route,
        el: [obj(I.voiture(), 540, 1100, 620, { fin: { p: 1, d: 0 } }), obj(croix, 540, 1100, 260, { d: 1.2, fin: { p: 1, d: 0 } }),
          obj(I.voiture(false), 540, 1180, 520, { p: 1 }), P(MINISTRE, 260, 1620, 230, { p: 1, d: 0.5 }), P({ ...MINISTRE, c1: "#9aa3b5" }, 820, 1620, 230, { p: 1, d: 0.7 })] },
      { zoom: [1, 1.08],
        dit: ["Lui-même garde un salaire *modeste*."],
        fond: [fond(I.ciel("interieur")), fond(I.parquet(1300)), bok(13), vig],
        el: [P({ ...SANKARA }, 540, 1560, 320, { halo: true }), obj(I.table(), 540, 1760, 720, { ancre: "bas", d: 0.2 }), txt("MODESTE", "citation", 540, 680, { d: 1.0 })] },
      { zoom: [1, 1.04],
        dit: ["Tu veux voir un héros de ton *pays* dans la série ?", "Écris son nom en *commentaire*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 17)), vig],
        el: [obj(I.carteAfrique(), 540, 1050, 980, { anim: "fondu", cls: "sansContour" }),
          ...PAYS.map(([lo, la], k) => { const [x, y] = pA(lo, la); return obj(point, 540 + (x - 500) * 0.98, 1050 + (y - 517) * 0.98, 70, { d: 0.2 + k * 0.1, sansSon: k % 4 !== 0 }); }),
          txt(`<div class="bulle"><i></i>Mon héros : …</div>`, "", 540, 1640, { p: 1, anim: "monte" })] },
      { zoom: [1, 1.08],
        dit: ["Il lance de grandes campagnes de *vaccination* pour les enfants, et fait planter des millions d'*arbres* contre le désert."],
        fond: [fond(I.ciel("aube"), I.soleil(800, 1050, 100)), ray(800, 1050, 2800, 2), fond(I.sol(1300, "#c48a44", "#5a3218")), bok(17), vig],
        el: [obj(I.seringue(), 540, 700, 520, { fin: { p: 0, d: 3.2 } }), ...[0, 1, 2].map((k) => P({ tenue: "enfant", c1: ["#2e6fe0", "#e0b13a", "#1f9d55"][k] }, 300 + k * 240, 1560, 170, { d: 0.4 + k * 0.2, fin: { p: 0, d: 3.2 } })),
          ...[0, 1, 2, 3, 4, 5].map((k) => obj(I.arbre(), 120 + k * 168, 1330 + (k % 2) * 60, 220, { anim: "monte", d: 3.4 + k * 0.2, ancre: "bas", sansSon: k > 0 })), txt("DES <b>MILLIONS</b>", "citation", 540, 680, { d: 3.6 })] },
      { zoom: [1, 1.08],
        dit: ["Il défend aussi les droits des *femmes*, et pousse le pays à consommer ce qu'il *produit*."],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1150, 100)), ray(540, 1150, 2800, 2), fond(I.sol(1300, "#b5733a", "#5a3218")), bok(19), vig],
        el: [...[["#e0b13a", "#1f9d55"], ["#b8202a", "#e0b13a"], ["#2e6fe0", "#f2efe6"]].map(([a, b], k) => P({ tenue: "robe", c1: a, c2: b, cheveux: "long" }, 250 + k * 290, 1620, 250, { d: 0.2 + k * 0.2 })),
          txt("MADE IN <b>BURKINA</b>", "citation", 540, 680, { d: 3.0 })] },
      { zoom: [1.02, 1.12],
        dit: ["Mais en *1987*, il est assassiné.", "Il n'avait que trente-sept *ans*."],
        fond: [fond(I.ciel("sombre")), bok(21, "#9fb4d0"), vig],
        el: [txt("1987", "date-or", 540, 560, { anim: "fondu" }), P({ ...SANKARA, ombre: true }, 540, 1560, 320, { d: 0.3 }), txt("37 ANS", "citation", 540, 780, { p: 1, anim: "fondu" })] },
      { zoom: [1.02, 1], origine: "50% 50%",
        dit: ["Aujourd'hui, partout en Afrique, les *jeunes* répètent encore son *nom*."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(29, "#fff2c0")],
        el: [{ h: carte, x: CARTE_X, y: CARTE_Y, anim: "pop", cls: "sansContour" }, ...jauges(0.6)] },
      { zoom: [1.04, 1],
        dit: ["Abonne-toi pour la *suite* !"],
        fond: [fond(I.ciel("sombre")), ray(540, 1000, 3000, 6, "#ff6b5e", 0.18), bok(31)],
        el: [obj(I.carteAfrique(TOUT), 540, 1150, 760, { cls: "sansContour" }), txt("ABONNE-TOI<br>POUR LA <b>SUITE</b> !", "serie-nom", 540, 600, { d: 0.1 })] },
    ],
  },
];
