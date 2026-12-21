// Portrait illustré : Ousmane Sembène (voix externe Fish Audio, accroche criée, style « récit illustré », voir ../illustre.cjs).
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const SEMBENE = { tenue: "enfant", c1: "#8a7a5a", c2: "#5e5238", c3: "#3a3226", casquette: "#3b3b3b", pipe: true, cheveux: "gris" };
const DOCKER = { tenue: "enfant", c1: "#3d5a80", c2: "#2a3f5c", c3: "#2a2a30", casquette: "#2b2b2b", cheveux: "court" };
const JEUNE = { tenue: "enfant", c1: "#d9c9a8", c2: "#a08a5a", c3: "#4a3a2a", cheveux: "court" };
const GOSSE = { tenue: "enfant", c1: "#efe6cf", c2: "#c9a36b", c3: "#6b4a2a", cheveux: "enfant" };
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const anneau = `<svg viewBox="0 0 600 140"><ellipse cx="300" cy="70" rx="290" ry="60" fill="none" stroke="#fff1b8" stroke-width="5" opacity=".7"/><ellipse cx="300" cy="70" rx="200" ry="40" fill="none" stroke="#fff1b8" stroke-width="4" opacity=".5"/><ellipse cx="300" cy="70" rx="250" ry="52" fill="#ffd36b" opacity=".18"/></svg>`;
const fleuve = I.plein(`<rect y="1180" width="1080" height="200" fill="#2a6a7a"/><rect y="1180" width="1080" height="200" fill="#ffb36b" opacity=".2"/><rect x="420" y="1196" width="240" height="8" rx="4" fill="#ffd69a" opacity=".7"/><rect x="460" y="1230" width="160" height="7" rx="4" fill="#ffd69a" opacity=".5"/>`);
const neige = I.plein(Array.from({ length: 70 }, (_, k) => `<circle cx="${(k * 137) % 1080}" cy="${(k * 293) % 1900}" r="${4 + (k % 3) * 2}" fill="#fff" opacity=".6"/>`).join(""));
const cO = (lon, lat) => [(lon + 18.5) / 9 * 1000, (18.5 - lat) / 9 * 1000];
const MX = 700, MY = 760, MS = 1.7, sur = ([x, y]) => [MX + (x - 500) * MS, MY + (y - 500) * MS];
const ZIG = sur(cO(-16.27, 12.58));
const SOIR = (seed) => [fond(I.ciel("couchant"), I.soleil(540, 1170, 100)), ray(540, 1170, 2800, 2)];

module.exports = [
  {
    slug: "ousmane-sembene",
    post: { title: "Ousmane Sembène : de docker au père du cinéma africain", body: "Pêcheur, maçon, soldat, docker… puis écrivain et cinéaste : l'histoire de l'homme qui a appris à l'Afrique à se raconter 🎬", matiere: "Français" },
    ambiance: "sombre",
    voix: "voix-externes/ousmane-sembene.ogg",
    plans: [
      { titre: "Docker à Marseille,<br>il devient le père<br>du cinéma africain", zoom: [1.06, 1.14],
        dit: ["*Docker* à Marseille, il est devenu le père du *cinéma* africain !"],
        fond: [fond(I.ciel("couchant")), { h: I.port(), plein: true }, bok(3), vig],
        el: [P(DOCKER, 360, 1400, 230, { anim: "marche", dx: -300, halo: true }), obj(I.caisse(), 360, 790, 200, { anim: "marche", dx: -300 }),
          obj(I.camera(), 790, 980, 300, { d: 2.4, halo: true })] },
      { zoom: [1, 1.18], origine: "40% 62%",
        dit: ["*Ziguinchor*, 1923."],
        fond: [fond(I.ciel("nuit"), I.etoiles(50, 4)), { h: I.carteOuest(), x: MX, y: MY, l: 1700, anim: "aucune" }, vig],
        el: [{ h: "1923", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.3 }, obj(point, ZIG[0], ZIG[1], 120, { d: 0.1 }),
          { h: "ZIGUINCHOR", cls: "legende", x: ZIG[0] + 60, y: ZIG[1] + 120, anim: "fondu", d: 0.2 }] },
      { zoom: [1, 1.08],
        dit: ["Un garçon naît en *Casamance*, au bord du fleuve."],
        fond: [...SOIR(5), { h: fleuve, plein: true }, { h: I.baobab(), x: 900, y: 1190, l: 380, ancre: "bas", anim: "aucune", op: 0.8 }, fond(I.sol(1380, "#6b5a3a", "#2e2414")), bok(5), vig],
        el: [obj(I.pirogue(), 420, 1290, 520, { anim: "marche", dx: -300, flotte: 6 }), P(GOSSE, 640, 1560, 160, { halo: true, d: 0.5 })] },
      { zoom: [1, 1.08],
        dit: ["Il quitte l'école très *jeune*.", "Il devient *pêcheur*, puis *maçon*, puis *soldat* pendant la Seconde Guerre mondiale."],
        fond: [fond(I.ciel("sombre")), ray(540, 900, 2600, 3, "#ffd27a", 0.1), bok(7), vig],
        el: [{ h: I.ecolette(), x: 540, y: 1300, l: 520, ancre: "bas", anim: "fondu", fin: { p: 1 } }, P(GOSSE, 740, 1340, 150, { anim: "marche", dx: -300, d: 0.4, fin: { p: 1 } }),
          obj(I.pirogue(), 540, 700, 360, { p: 1, d: 0.2 }), { h: "PÊCHEUR", cls: "legende", x: 540, y: 560, anim: "pop", p: 1, d: 0.3 },
          obj(I.caisse("#b5652f"), 540, 980, 160, { p: 1, d: 1.2 }), { h: "MAÇON", cls: "legende", x: 540, y: 860, anim: "pop", p: 1, d: 1.2 },
          P({ ...JEUNE, c1: "#6b6b3a", c2: "#4a4a28", c3: "#3a3a20", casquette: "#5a5a30" }, 540, 1560, 220, { p: 1, d: 2.2, halo: true }), { h: "SOLDAT", cls: "legende", x: 540, y: 1650, anim: "pop", p: 1, d: 2.2 }] },
      { zoom: [1, 1.1],
        dit: ["En *1946*, il part pour *Marseille*, sans argent."],
        fond: [fond(I.ciel("nuit"), I.etoiles(60, 9), I.lune(820, 380, 56)), { h: I.port(), plein: true, op: 0.7 }, bok(9, "#cfd8ff"), vig],
        el: [{ h: "MARSEILLE · 1946", cls: "legende", x: 540, y: 330, anim: "fondu", d: 0.2 }, P({ ...JEUNE, casquette: "#3b3b3b" }, 540, 1500, 230, { anim: "marche", dx: 420, halo: true })] },
      { zoom: [1, 1.08],
        dit: ["Là-bas, il *décharge* les bateaux sur le port.", "Un jour, il se *blesse* au dos."],
        fond: [fond(I.ciel("aube")), { h: I.port(), plein: true }, bok(11), vig],
        el: [P(DOCKER, 380, 1420, 230, { halo: true, fin: { p: 1 } }), obj(I.caisse(), 380, 810, 200, { fin: { p: 1 } }),
          obj(I.caisse("#8a5a2a"), 760, 1380, 200, { d: 0.6 }), obj(I.caisse(), 720, 1240, 180, { d: 0.9, sansSon: true }),
          P({ ...DOCKER, bras: "bas" }, 380, 1420, 230, { p: 1, op: 0.85 }), obj(I.caisse(), 470, 1400, 180, { p: 1, anim: "tombe" })] },
      { zoom: [1, 1.08],
        dit: ["Alors il *lit*.", "Il apprend *seul*, grâce aux livres du syndicat."],
        fond: [fond(I.ciel("interieur")), fond(I.parquet(1250)), bok(13), vig],
        el: [P({ ...DOCKER, bras: "livre" }, 360, 1340, 240, { halo: true }), { h: I.bureau(), x: 650, y: 1350, l: 540, ancre: "bas", anim: "fondu", d: 0.3 },
          { h: I.lampe(), x: 820, y: 1157, l: 130, ancre: "bas", anim: "fondu", d: 0.5 }, obj(I.livres(), 600, 1100, 240, { p: 1, d: 0.3 })] },
      { zoom: [1, 1.06],
        dit: ["En *1956*, il publie son premier roman : « Le Docker noir »."],
        fond: [fond(I.ciel("sombre")), ray(540, 760, 2600, 3, "#ffd27a", 0.12), bok(15), vig],
        el: [obj(I.couverture("LE DOCKER|NOIR", "1956"), 540, 800, 460, { halo: true })] },
      { zoom: [1, 1.06],
        dit: ["Puis, en *1960*, « Les Bouts de bois de Dieu »."],
        fond: [fond(I.ciel("sombre")), ray(540, 760, 2600, 3, "#ffd27a", 0.12), bok(17), vig],
        el: [obj(I.couverture("LES BOUTS|DE BOIS|DE DIEU", "1960"), 540, 800, 460, { halo: true })] },
      { zoom: [1, 1.08],
        dit: ["Mais il veut toucher ceux qui ne *lisent* pas."],
        fond: [...SOIR(19), { h: I.kase("#b8875a"), x: 920, y: 1280, l: 220, ancre: "bas", anim: "aucune" }, fond(I.sol(1262, "#3a2416", "#120a05")), bok(19), vig],
        el: [{ h: I.foule(14, 21), x: 540, y: 1700, l: 1180, ancre: "bas", anim: "monte" }, P({ ...SEMBENE, pipe: false, bras: "livre" }, 540, 1300, 230, { halo: true, d: 0.4 })] },
      { zoom: [1, 1.08],
        dit: ["À près de *quarante* ans, il part apprendre le *cinéma* à Moscou."],
        fond: [fond(I.ciel("nuit"), I.etoiles(40, 23)), { h: I.moscou(), x: 540, y: 1280, l: 1080, ancre: "bas", anim: "aucune" }, fond(I.sol(1270, "#d8dee8", "#8c96a8")), { h: neige, plein: true, flotte: 40 }, vig],
        el: [{ h: "MOSCOU", cls: "legende", x: 540, y: 330, anim: "fondu", d: 0.2 }, P({ ...SEMBENE, pipe: false }, 380, 1400, 230, { anim: "marche", dx: -300, halo: true }), obj(I.camera(), 760, 1250, 300, { d: 1.6, halo: true })] },
      { zoom: [1.06, 1], origine: "50% 40%",
        dit: ["Il s'appelle *Ousmane* Sembène."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(25, "#fff2c0")],
        el: [obj(anneau, 540, 1325, 560, { d: 0.2 }), P(SEMBENE, 540, 1340, 300, { anim: "pop", halo: true }),
          { h: "OUSMANE<br>SEMBÈNE", cls: "nom-or", x: 540, y: 400, anim: "pop", d: 0.4 }] },
      { zoom: [1, 1.08],
        dit: ["En *1963*, il tourne « Borom Sarret », l'histoire d'un *charretier* de Dakar."],
        fond: [...SOIR(27), fond(I.sol(1262, "#a8683a", "#4a2a14")), bok(27), vig],
        el: [{ h: "1963", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.1 }, obj(I.clap("BOROM SARRET"), 540, 640, 380, { d: 0.4, halo: true }),
          { h: I.charrette(), x: 600, y: 1320, l: 760, ancre: "bas", anim: "marche", dx: 500, d: 1.4 }, P({ ...JEUNE, c1: "#c9b48a" }, 330, 1340, 200, { anim: "marche", dx: 500, d: 1.4 })] },
      { zoom: [1, 1.1], origine: "50% 35%",
        dit: ["En *1966*, « La Noire de… » est souvent présenté comme le premier *long métrage* d'Afrique noire."],
        fond: [{ h: I.ecran("LA NOIRE DE…"), plein: true }, bok(29, "#fff2c0"), vig],
        el: [{ h: "1966", cls: "date-or", x: 540, y: 240, anim: "monte", d: 0.2 }, { h: I.foule(14, 31, true), x: 540, y: 1920, l: 1200, ancre: "bas", anim: "monte", d: 0.4 }] },
      { zoom: [1, 1.08],
        dit: ["Ses films parlent *wolof*, montrent les gens *simples* et dénoncent les *injustices*."],
        fond: [...SOIR(33), fond(I.sol(1262, "#3a2416", "#120a05")), bok(33), vig],
        el: [{ h: "WOLOF", cls: "legende", x: 540, y: 400, anim: "pop", d: 0.3 }, obj(I.camera(), 240, 1180, 300, { halo: true }),
          P(SEMBENE, 240, 1600, 200, { d: 0.3 }), { h: I.foule(7, 35), x: 700, y: 1500, l: 760, ancre: "bas", anim: "monte", d: 1.2 }] },
      { zoom: [1.06, 1], origine: "50% 45%",
        dit: ["On l'appelle « le père du cinéma *africain* »."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 4, "#fff4d0", 0.2), bok(37, "#fff2c0"), vig],
        el: [obj(I.carteAfrique(), 540, 760, 640, { anim: "fondu", op: 0.5 }), P(SEMBENE, 400, 1340, 260, { halo: true }), obj(I.camera(), 740, 1180, 280, { d: 0.4 }),
          { h: "LE PÈRE DU<br>CINÉMA AFRICAIN", cls: "legende", x: 540, y: 330, anim: "fondu", d: 0.3 }] },
      { zoom: [1, 1.1],
        dit: ["Il meurt à *Dakar* en 2007."],
        fond: [fond(I.ciel("sombre")), bok(39, "#ffcf7a"), vig],
        el: [P({ ...SEMBENE, ombre: true }, 540, 1340, 260, { anim: "fondu", op: 0.9 }), { h: "1923 – 2007", cls: "date-or", x: 540, y: 500, anim: "fondu", d: 0.3 }] },
      { zoom: [1, 1.06],
        dit: ["Le *docker* de Marseille a appris à l'Afrique à se *raconter* elle-même."],
        fond: [{ h: I.ecran(""), plein: true }, bok(41, "#fff2c0"), vig],
        el: [{ h: I.foule(14, 43), x: 540, y: 1920, l: 1200, ancre: "bas", anim: "monte" }, P(SEMBENE, 540, 900, 300, { halo: true, d: 0.4 })] },
    ],
  },
];
