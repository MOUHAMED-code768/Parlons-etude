// Portrait illustré : Youssou N'Dour (voix externe Fish Audio, style « récit illustré », voir ../illustre.cjs).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const GARCON = { tenue: "enfant", c1: "#f2e3c0", c2: "#2e6fa8", c3: "#3a2a1a", cheveux: "enfant" };
const ADO = { tenue: "boubou", c1: "#f4f1e8", c2: "#d9b25c", cheveux: "court" };
const YOUSSOU = { tenue: "boubou", c1: "#f6f2e6", c2: "#e0b13a", cheveux: "court" };
const PERE = { tenue: "boubou", c1: "#3c5a7a", c2: "#2a3f57", cheveux: "gris", bras: "croises" };
const MERE = { tenue: "robe", peau: "fonce", cheveux: "femme", c1: "#d35400", c2: "#f1c40f" };
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const anneau = `<svg viewBox="0 0 600 140"><ellipse cx="300" cy="70" rx="290" ry="60" fill="none" stroke="#fff1b8" stroke-width="5" opacity=".7"/><ellipse cx="300" cy="70" rx="200" ry="40" fill="none" stroke="#fff1b8" stroke-width="4" opacity=".5"/><ellipse cx="300" cy="70" rx="250" ry="52" fill="#ffd36b" opacity=".18"/></svg>`;
const banniere = (t, c = "#7a1f2b") => `<svg viewBox="0 0 900 200"><path d="M40 30 H860 L820 100 L860 170 H40 L80 100 Z" fill="${c}"/><path d="M40 30 H860 L820 100 L860 170 H40 L80 100 Z" fill="none" stroke="#f6d27a" stroke-width="6"/><text x="450" y="122" text-anchor="middle" font-family="Cinzel" font-weight="900" font-size="66" fill="#f6d27a">${t}</text></svg>`;
const N = (x, y, l, e = {}) => obj(I.notes(), x, y, l, { flotte: 20, tourne: 0, ...e });
const notesVol = (p, base = 0) => [[300, 760, 90], [760, 700, 110], [520, 560, 80], [850, 900, 70]].map(([x, y, l], k) => N(x, y, l, { p, d: base + k * 0.25, sansSon: k > 0 }));
const projecteurs = I.plein([[200, -0.3], [540, 0], [880, 0.3]].map(([x, r]) => `<path d="M${x - 20} 0 H${x + 20} L${x + 220 + r * 500} 1400 H${x - 220 + r * 500} Z" fill="#fff2c0" opacity=".12"/>`).join(""));
// Dakar sur la carte de l'Ouest
const DK = [116.7, 423.3], MX = 1000, MY = 877, MS = 1.7;

module.exports = [
  {
    slug: "youssou-ndour",
    post: { title: "Youssou N'Dour : son père ne voulait pas qu'il chante", body: "De la Médina aux Grammy Awards, l'histoire du garçon devenu la voix de l'Afrique 🎤🌍", matiere: "Histoire-Géo" },
    ambiance: "sombre",
    voix: "voix-externes/youssou-ndour.ogg",
    plans: [
      { titre: "Interdit de chanter,<br>il devient la voix<br>de l'Afrique", zoom: [1.04, 1.12],
        dit: ["Son père ne voulait pas qu'il *chante*.", "Il est devenu la voix de l'*Afrique*."],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1180, 110)), ray(540, 1180, 2800, 2), { h: I.maisons(), x: 540, y: 1270, l: 1080, ancre: "bas", anim: "aucune", op: 0.85 }, fond(I.sol(1260, "#3a2416", "#120a05")), bok(3), vig],
        el: [P(PERE, 260, 1340, 230, { fin: { p: 1, d: 0.3 } }),
          P({ ...GARCON, bras: "micro" }, 720, 1340, 170, { halo: true, d: 0.3 }),
          ...notesVol(1)] },
      { zoom: [1, 1.22], origine: "32% 39%",
        dit: ["*Dakar*, 1959."],
        fond: [fond(I.ciel("nuit"), I.etoiles(50, 4)), { h: I.carteOuest(), x: MX, y: MY, l: 1700, anim: "aucune" }, vig],
        el: [obj(point, MX + (DK[0] - 500) * MS, MY + (DK[1] - 500) * MS, 120, { d: 0.1 }), { h: "1959", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.4 }, { h: "DAKAR", cls: "legende", x: 420, y: 620, anim: "fondu", d: 0.2 }] },
      { zoom: [1, 1.08],
        dit: ["Un garçon grandit dans le quartier de la *Médina*.", "Sa mère vient d'une famille de *griots*.", "Lui, il chante partout : aux *baptêmes*, aux mariages, dans la rue."],
        fond: [fond(I.ciel("couchant"), I.soleil(800, 1000, 90)), ray(800, 1000, 2600, 2), { h: I.maisons(), x: 540, y: 1290, l: 1300, ancre: "bas", anim: "aucune" }, fond(I.sol(1280, "#c9a273", "#6e5232")), bok(5), vig],
        el: [P(GARCON, 540, 1340, 160, { anim: "marche", dx: -380, halo: true, fin: { p: 1 } }),
          P(MERE, 300, 1340, 220, { p: 1 }), P(GARCON, 640, 1340, 160, { p: 1, halo: true, fin: { p: 2 } }),
          { h: I.foule(9, 11), x: 540, y: 1700, l: 1160, ancre: "bas", anim: "monte", p: 2 },
          P({ ...GARCON, bras: "leve" }, 540, 1340, 175, { p: 2, anim: "pop", halo: true }), ...notesVol(2, 0.3)] },
      { zoom: [1, 1.06],
        dit: ["Son père, lui, rêve d'un autre *métier* pour son fils.", "Mais le garçon ne lâche *rien*."],
        fond: [fond(I.ciel("interieur")), fond(I.parquet(1250)), bok(7), vig],
        el: [P(PERE, 300, 1340, 240), { h: I.lampe(), x: 880, y: 1260, l: 130, ancre: "bas", anim: "fondu" },
          P(GARCON, 700, 1340, 170, { d: 0.2, fin: { p: 1 } }),
          P({ ...GARCON, bras: "micro" }, 700, 1340, 170, { p: 1, halo: true }), N(760, 820, 110, { p: 1, d: 0.6 })] },
      { zoom: [1, 1.1], origine: "50% 55%",
        dit: ["Adolescent, il chante déjà avec le *Star Band*, l'orchestre le plus célèbre de Dakar."],
        fond: [{ h: I.scene("STAR BAND"), plein: true }, bok(9, "#ffd9a0"), vig],
        el: [P({ ...ADO, bras: "micro" }, 540, 1300, 240, { anim: "pop", halo: true, d: 0.2 }),
          P({ ombre: true }, 180, 1300, 200, { d: 0.5 }), P({ ombre: true }, 900, 1300, 200, { d: 0.7 }),
          { h: I.foule(10, 13, true), x: 540, y: 1920, l: 1200, ancre: "bas", anim: "monte", d: 0.8 }] },
      { zoom: [1, 1.08],
        dit: ["Puis il fonde son propre groupe : l'*Étoile* de Dakar."],
        fond: [fond(I.ciel("nuit"), I.etoiles(60, 7)), { h: projecteurs, plein: true }, fond(I.sol(1290, "#1c1424", "#07050a")), bok(11, "#ffe9b0"), vig],
        el: [obj(banniere("ÉTOILE DE DAKAR"), 540, 420, 900, { anim: "tombe", halo: true }),
          P({ ...ADO, bras: "leve" }, 540, 1320, 230, { halo: true, d: 0.3 }), P({ ombre: true }, 250, 1310, 200, { d: 0.6 }), P({ ombre: true }, 830, 1310, 200, { d: 0.8 })] },
      { zoom: [1, 1.08],
        dit: ["Il mélange les tambours *sabar*, les guitares et les claviers.", "Ce son a un nom : le *mbalax*."],
        fond: [fond(I.ciel("sombre")), ray(540, 900, 2600, 3, "#ffd27a", 0.1), bok(13), vig],
        el: [obj(I.sabar(), 250, 900, 230, { fin: { p: 1 } }), obj(I.guitare(), 560, 860, 190, { d: 1.0, tourne: 0, fin: { p: 1 } }), obj(I.clavier(), 800, 1040, 380, { d: 2.0, fin: { p: 1 } }),
          { h: "MBALAX", cls: "nom-or", x: 540, y: 700, anim: "pop", p: 1, d: 0.1 },
          obj(I.sabar(), 220, 1250, 190, { p: 1, d: 0.3 }), obj(I.sabar("#8e4a22"), 860, 1250, 190, { p: 1, d: 0.4, sansSon: true }), ...notesVol(1, 0.5)] },
      { zoom: [1.06, 1], origine: "50% 70%",
        dit: ["Toute la ville *danse*."],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1050, 120)), ray(540, 1050, 2800, 3), { h: I.maisons(), x: 540, y: 1200, l: 1300, ancre: "bas", anim: "aucune", op: 0.7 }, fond(I.sol(1190, "#3a2416", "#120a05")), bok(15), vig],
        el: [{ h: I.foule(16, 17), x: 540, y: 1720, l: 1200, ancre: "bas", anim: "monte", flotte: 18 }, ...notesVol(0, 0.3)] },
      { zoom: [1.06, 1], origine: "50% 40%",
        dit: ["Il s'appelle *Youssou* N'Dour."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(19, "#fff2c0")],
        el: [obj(anneau, 540, 1325, 560, { d: 0.2 }), P({ ...YOUSSOU, bras: "micro" }, 540, 1340, 300, { anim: "pop", halo: true }),
          { h: "YOUSSOU<br>N'DOUR", cls: "nom-or", x: 540, y: 400, anim: "pop", d: 0.5 }] },
      { zoom: [1, 1.1],
        dit: ["Bientôt, le *monde* l'écoute.", "En *1986*, il chante avec Peter Gabriel."],
        fond: [fond(I.ciel("nuit"), I.etoiles(70, 21)), bok(21, "#cfd8ff"), vig],
        el: [obj(I.globe(), 540, 900, 640, { tourne: 6, halo: true, fin: { p: 1 } }), { h: I.avion(), x: 620, y: 500, l: 360, anim: "marche", dx: -900, fin: { p: 1 } },
          { h: I.scene(""), plein: true, anim: "fondu", p: 1 }, { h: "1986", cls: "date-or", x: 540, y: 330, anim: "monte", p: 1, d: 0.2 },
          P({ ...YOUSSOU, bras: "micro" }, 400, 1300, 230, { p: 1, halo: true, d: 0.2 }), P({ ombre: true, bras: "leve" }, 700, 1300, 220, { p: 1, d: 0.5 }),
          { h: I.foule(12, 23, true), x: 540, y: 1920, l: 1200, ancre: "bas", anim: "monte", p: 1, d: 0.6 }] },
      { zoom: [1, 1.08],
        dit: ["En *1994*, « 7 Seconds », avec Neneh Cherry, fait le tour de la planète."],
        fond: [fond(I.ciel("sombre")), ray(540, 820, 2600, 3, "#ffd27a", 0.12), bok(25), vig],
        el: [obj(I.disque("1994"), 540, 820, 560, { tourne: 40, halo: true }), { h: "1994", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.2 },
          obj(I.globe(), 220, 1300, 240, { d: 1.2, tourne: 8 }), N(820, 1260, 120, { d: 1.4 })] },
      { zoom: [1, 1.1], origine: "50% 45%",
        dit: ["En 2005, son album « Egypt » remporte un *Grammy* Award."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 820, 3000, 4, "#fff4d0", 0.2), bok(27, "#fff2c0"), vig],
        el: [obj(I.trophee(), 540, 820, 380, { halo: true, d: 0.2 }), { h: "2005", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.1 },
          { h: "GRAMMY AWARD", cls: "legende", x: 540, y: 1180, anim: "fondu", d: 1.0 }] },
      { zoom: [1, 1.08], origine: "50% 60%",
        dit: ["Il chante en *wolof*, et le monde entier l'écoute."],
        fond: [{ h: I.scene(""), plein: true }, bok(29, "#ffd9a0"), vig],
        el: [P({ ...YOUSSOU, bras: "leve" }, 540, 1300, 250, { anim: "pop", halo: true }), { h: "WOLOF", cls: "legende", x: 540, y: 420, anim: "fondu", d: 0.3 },
          { h: I.foule(18, 31, true), x: 540, y: 1920, l: 1240, ancre: "bas", anim: "monte", d: 0.3 }, ...notesVol(0, 0.6)] },
      { zoom: [1, 1.06],
        dit: ["Le garçon de la *Médina* est devenu la voix de l'Afrique."],
        fond: [fond(I.ciel("couchant"), I.soleil(540, 1150, 100)), ray(540, 1150, 2800, 3), { h: I.maisons(), x: 540, y: 1290, l: 1300, ancre: "bas", anim: "aucune" }, fond(I.sol(1280, "#c9a273", "#6e5232")), bok(35), vig],
        el: [P({ ...GARCON, bras: "micro" }, 360, 1340, 170, { halo: true }), P({ ...YOUSSOU, bras: "micro" }, 720, 1340, 250, { halo: true, d: 0.4 }), ...notesVol(0, 0.6)] },
    ],
  },
];
