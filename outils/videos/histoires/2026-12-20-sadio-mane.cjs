// Portrait illustré : Sadio Mané (voix externe Fish Audio, style « récit illustré », voir ../illustre.cjs).
// Maillots de couleur unie, sans écusson ni logo de club.
const I = require("../illus.cjs");
const fond = (...p) => ({ h: I.plein(p.join("")) });
const bok = (seed = 7, c) => ({ h: I.plein(I.bokeh(20, seed, c)), flotte: 14 });
const vig = { h: I.plein(I.vignette()) };
const ray = (x, y, l = 2800, v = 3, c, op) => ({ h: I.rayons(20, c, op), x, y, l, anim: "aucune", tourne: v });
const P = (o, x, y, l, e = {}) => ({ h: I.perso(o), x, y, l, ancre: "bas", anim: "fondu", ...e });
const obj = (h, x, y, l, e = {}) => ({ h, x, y, l, anim: "pop", ...e });
const GOSSE = { tenue: "foot", pieds: "nus", c1: "#e8d9b8", c2: "#6b4a2a", cheveux: "enfant" };
const ADO = { tenue: "foot", c1: "#f4f4f2", c2: "#2e7d4f", c3: "#f4f4f2", cheveux: "court" };
const SADIO = { tenue: "foot", c1: "#f4f4f2", c2: "#1f8a4c", c3: "#f4f4f2", cheveux: "court", numero: 10 };
const ROUGE = { ...SADIO, c1: "#c8102e", c2: "#c8102e", c3: "#c8102e", numero: 10 };
const ONCLE = { tenue: "boubou", c1: "#5b4a8a", c2: "#3b2f5c", cheveux: "gris", bras: "croises" };
const TANTE = { tenue: "robe", cheveux: "femme", c1: "#1f7a6b", c2: "#f1c40f", bras: "croises" };
const point = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#ffd36b" opacity=".25"/><circle cx="50" cy="50" r="26" fill="#ffd36b" opacity=".5"/><circle cx="50" cy="50" r="12" fill="#fff"/></svg>`;
const etoile = (c = "#ffe08a") => `<svg viewBox="0 0 100 100"><path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="${c}"/></svg>`;
const anneau = `<svg viewBox="0 0 600 140"><ellipse cx="300" cy="70" rx="290" ry="60" fill="none" stroke="#fff1b8" stroke-width="5" opacity=".7"/><ellipse cx="300" cy="70" rx="200" ry="40" fill="none" stroke="#fff1b8" stroke-width="4" opacity=".5"/><ellipse cx="300" cy="70" rx="250" ry="52" fill="#ffd36b" opacity=".18"/></svg>`;
const banniere = (t, c = "#1f6b3a") => `<svg viewBox="0 0 900 200"><path d="M40 30 H860 L820 100 L860 170 H40 L80 100 Z" fill="${c}"/><path d="M40 30 H860 L820 100 L860 170 H40 L80 100 Z" fill="none" stroke="#f6d27a" stroke-width="6"/><text x="450" y="122" text-anchor="middle" font-family="Cinzel" font-weight="900" font-size="62" fill="#f6d27a">${t}</text></svg>`;
const sac = `<svg viewBox="0 0 120 140"><rect x="10" y="30" width="100" height="104" rx="18" fill="#7a5a3a"/><path d="M36 30 Q60 0 84 30" stroke="#4e3a22" stroke-width="10" fill="none"/><rect x="26" y="70" width="68" height="34" rx="8" fill="#5e432a"/></svg>`;
// Carte de l'Ouest : lon −18.5..−9.5, lat 9.5..18.5 → 1000×1000
const cO = (lon, lat) => [(lon + 18.5) / 9 * 1000, (18.5 - lat) / 9 * 1000];
const MX = 700, MY = 760, MS = 1.7, sur = ([x, y]) => [MX + (x - 500) * MS, MY + (y - 500) * MS];
const BAMBALI = sur(cO(-15.55, 12.75)), DAKAR = sur(cO(-17.45, 14.69));
const village = (seed) => [fond(I.ciel("couchant"), I.soleil(760, 1120, 90)), ray(760, 1120, 2600, 2), { h: I.baobab(), x: 170, y: 1290, l: 460, ancre: "bas", anim: "aucune" },
  { h: I.kase("#b8875a"), x: 960, y: 1280, l: 230, ancre: "bas", anim: "aucune" }, fond(I.sol(1262, "#a8683a", "#4a2a14")), bok(seed), vig];

module.exports = [
  {
    slug: "sadio-mane",
    post: { title: "Sadio Mané : de Bambali au sommet de l'Afrique", body: "Pieds nus en Casamance, champion d'Afrique en 2022 : l'histoire du garçon qui n'a jamais oublié son village ⚽🇸🇳", matiere: "Autre" },
    ambiance: "sombre",
    voix: "voix-externes/sadio-mane.ogg",
    plans: [
      { titre: "Orphelin à 7 ans,<br>il devient le cœur<br>du Sénégal", zoom: [1.04, 1.12],
        dit: ["À sept ans, il perd son *père*, parce qu'il n'y a pas d'hôpital dans son village.", "Des années plus tard, il fera construire un *hôpital* dans ce même village."],
        fond: village(3),
        el: [{ h: I.kase(), x: 760, y: 1300, l: 300, ancre: "bas", anim: "fondu", fin: { p: 1, d: 0.3 } },
          P({ ombre: true, tenue: "boubou", bras: "bas" }, 360, 1330, 220, { op: 0.8, fin: { p: 0, d: 3.2 } }),
          P(GOSSE, 560, 1340, 150, { halo: true, d: 0.2 }),
          { h: I.hopital(), x: 780, y: 1310, l: 460, ancre: "bas", anim: "pop", p: 1, d: 0.6, halo: true }] },
      { zoom: [1, 1.18], origine: "40% 62%",
        dit: ["*Sénégal*, 1992.", "Un garçon naît à *Bambali*, en Casamance."],
        fond: [fond(I.ciel("nuit"), I.etoiles(50, 4)), { h: I.carteOuest(), x: MX, y: MY, l: 1700, anim: "aucune" }, vig],
        el: [{ h: "1992", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.3 }, { h: "SÉNÉGAL", cls: "legende", x: 640, y: 560, anim: "fondu", d: 0.2 },
          obj(point, BAMBALI[0], BAMBALI[1], 120, { p: 1 }), { h: "BAMBALI", cls: "legende", x: BAMBALI[0], y: BAMBALI[1] + 120, anim: "fondu", p: 1, d: 0.2 }] },
      { zoom: [1, 1.08],
        dit: ["Il joue au foot *pieds nus*, avec des ballons de fortune."],
        fond: village(5),
        el: [P(GOSSE, 380, 1340, 150, { anim: "marche", dx: -300, halo: true }), P({ ...GOSSE, c1: "#c96b4a" }, 760, 1330, 140, { d: 0.3 }),
          obj(I.ballon(true), 560, 1300, 70, { d: 0.4, tourne: 90 }), { h: "PIEDS NUS", cls: "legende", x: 540, y: 400, anim: "fondu", d: 1.2 }] },
      { zoom: [1, 1.06],
        dit: ["Sa famille, elle, veut qu'il fasse *autre chose*."],
        fond: [fond(I.ciel("interieur")), fond(I.parquet(1250)), bok(7), vig],
        el: [P(ONCLE, 260, 1340, 240), P(TANTE, 480, 1340, 220, { d: 0.2 }),
          P(GOSSE, 780, 1340, 160, { d: 0.4, halo: true }), obj(I.ballon(true), 860, 1320, 60, { d: 0.8, anim: "tombe" })] },
      { zoom: [1, 1.1],
        dit: ["À quinze ans, il part en *cachette* pour Dakar, avec un seul rêve : devenir *footballeur*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(70, 9), I.lune(820, 380, 56)), { h: I.baobab(), x: 900, y: 1290, l: 400, ancre: "bas", anim: "aucune", op: 0.7 }, fond(I.sol(1270, "#101425", "#05060c")), bok(9, "#cfd8ff"), vig],
        el: [P({ ...ADO, c1: "#d9c9a8", c2: "#4a3a2a" }, 520, 1340, 200, { anim: "marche", dx: 420, halo: true }), obj(sac, 470, 1180, 80, { anim: "marche", dx: 420 }),
          { h: "DIRECTION DAKAR", cls: "legende", x: 540, y: 400, anim: "fondu", d: 0.6 }, obj(I.ballon(), 540, 760, 160, { d: 2.4, halo: true, flotte: 12 })] },
      { zoom: [1, 1.08],
        dit: ["À Dakar, il entre au centre *Génération Foot*."],
        fond: [fond(I.ciel("aube")), { h: I.terrain(false), plein: true }, bok(11), vig],
        el: [obj(banniere("GÉNÉRATION FOOT"), 540, 440, 900, { anim: "tombe", halo: true }),
          P(ADO, 540, 1360, 220, { halo: true, d: 0.3 }), P({ ...ADO, c1: "#f1c40f" }, 220, 1300, 180, { d: 0.5 }), P({ ...ADO, c1: "#f1c40f" }, 860, 1300, 180, { d: 0.7 })] },
      { zoom: [1, 1.08],
        dit: ["Ses *crampons* sont usés, son short est déchiré… mais sur le terrain, personne ne l'*arrête*."],
        fond: [fond(I.ciel("couchant")), { h: I.terrain(false), plein: true }, bok(13), vig],
        el: [obj(I.crampons(), 540, 760, 520, { halo: true, fin: { p: 0, d: 3.4 } }),
          { h: "USÉS", cls: "legende", x: 540, y: 560, anim: "fondu", d: 0.6, fin: { p: 0, d: 3.4 } },
          P(ADO, 640, 1420, 230, { anim: "marche", dx: -500, halo: true, d: 3.4 }), obj(I.ballon(), 790, 1390, 70, { anim: "marche", dx: -500, d: 3.4, tourne: 200 }),
          P({ ombre: true }, 260, 1330, 200, { d: 3.6, fin: { p: 0, d: 5.6 } }), P({ ombre: true }, 400, 1300, 190, { d: 3.8, fin: { p: 0, d: 5.8 } })] },
      { zoom: [1, 1.1],
        dit: ["En *2011*, il part en France, à Metz.", "Puis en *Autriche*, puis en *Angleterre*."],
        fond: [fond(I.ciel("nuit"), I.etoiles(60, 15)), bok(15, "#cfd8ff"), vig],
        el: [{ h: I.avion(), x: 600, y: 760, l: 460, anim: "marche", dx: -900 }, { h: "2011", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.2 },
          { h: "FRANCE · METZ", cls: "legende", x: 540, y: 1260, anim: "fondu", d: 0.6, fin: { p: 1 } },
          { h: "AUTRICHE", cls: "legende", x: 540, y: 1260, anim: "pop", p: 1, d: 0.2 },
          { h: "ANGLETERRE", cls: "legende", x: 540, y: 1370, anim: "pop", p: 1, d: 1.1 }] },
      { zoom: [1, 1.08],
        dit: ["En 2015, il marque *trois buts* en moins de trois minutes : un *record* en Premier League."],
        fond: [{ h: I.stade(), plein: true }, { h: I.terrain(), plein: true }, bok(17, "#fffbe6"), vig],
        el: [{ h: I.but(), x: 540, y: 1180, l: 760, ancre: "bas", anim: "fondu" }, { h: "2015", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.2 },
          ...[0, 1, 2].map((k) => obj(I.ballon(), 340 + k * 200, 900, 110, { d: 1.0 + k * 0.6, tourne: 120 })),
          { h: "3 BUTS · 2 MIN 56", cls: "legende", x: 540, y: 520, anim: "pop", d: 3.0 },
          P(SADIO, 540, 1560, 230, { d: 0.6, halo: true, anim: "monte" })] },
      { zoom: [1.06, 1], origine: "50% 40%",
        dit: ["Il s'appelle *Sadio* Mané."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 900, 3000, 5, "#fff4d0", 0.22), bok(19, "#fff2c0")],
        el: [obj(anneau, 540, 1325, 560, { d: 0.2 }), P({ ...SADIO, bras: "leve" }, 540, 1340, 300, { anim: "pop", halo: true }),
          { h: "SADIO<br>MANÉ", cls: "nom-or", x: 540, y: 400, anim: "pop", d: 0.4 }] },
      { zoom: [1, 1.08],
        dit: ["En 2016, il rejoint *Liverpool*."],
        fond: [{ h: I.stade(), plein: true }, { h: I.terrain(), plein: true }, bok(21, "#ffd0d0"), vig],
        el: [{ h: "2016", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.1 }, { h: "LIVERPOOL", cls: "legende", x: 540, y: 470, anim: "fondu", d: 0.4 },
          P(ROUGE, 540, 1420, 260, { anim: "marche", dx: -380, halo: true })] },
      { zoom: [1, 1.1], origine: "50% 45%",
        dit: ["En *2019*, il gagne la Ligue des champions."],
        fond: [{ h: I.eclat(), plein: true }, ray(540, 820, 3000, 4, "#fff4d0", 0.2), bok(23, "#fff2c0"), vig],
        el: [obj(I.coupe(), 540, 820, 340, { halo: true, d: 0.2 }), { h: "2019", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.1 },
          { h: "LIGUE DES CHAMPIONS", cls: "legende", x: 540, y: 1180, anim: "fondu", d: 0.8 }] },
      { zoom: [1, 1.08],
        dit: ["Il est élu *deux fois* meilleur joueur africain."],
        fond: [fond(I.ciel("sombre")), ray(540, 860, 2600, 3, "#ffd27a", 0.12), bok(25), vig],
        el: [obj(I.carteAfrique(), 540, 860, 760, { anim: "fondu" }), obj(etoile(), 420, 520, 140, { d: 0.6, tourne: 30 }), obj(etoile(), 660, 520, 140, { d: 1.0, tourne: 30 }),
          { h: "MEILLEUR JOUEUR<br>AFRICAIN × 2", cls: "legende", x: 540, y: 1360, anim: "fondu", d: 0.8 }] },
      { zoom: [1, 1.12], origine: "50% 55%",
        dit: ["Et en *2022*, c'est lui qui tire le dernier *penalty* de la finale de la CAN."],
        fond: [{ h: I.stade(), plein: true }, { h: I.terrain(), plein: true }, bok(27, "#fffbe6"), vig],
        el: [{ h: I.but(), x: 540, y: 1180, l: 760, ancre: "bas", anim: "fondu" }, { h: "2022", cls: "date-or", x: 540, y: 330, anim: "monte", d: 0.2 },
          { h: "FINALE DE LA CAN", cls: "legende", x: 540, y: 470, anim: "fondu", d: 0.6 },
          P({ ombre: true, bras: "leve" }, 540, 1180, 190, { d: 0.3 }),
          obj(I.ballon(), 540, 1560, 90, { d: 0.5 }), P(SADIO, 760, 1720, 260, { d: 0.8, halo: true })] },
      { zoom: [1.06, 1], origine: "50% 60%",
        dit: ["*But*. Le Sénégal est champion d'Afrique pour la première fois."],
        fond: [fond(I.ciel("aube"), I.soleil(540, 1000, 130)), ray(540, 1000, 3000, 4), fond(I.sol(1290, "#1f6b3a", "#0c2a17")), bok(29), vig],
        el: [{ h: "BUT !", cls: "nom-or", x: 540, y: 700, anim: "pop", fin: { p: 0, d: 1.3 } },
          obj(I.drapeauSN(), 540, 560, 420, { anim: "tombe", flotte: 10, d: 1.3 }), P({ ...SADIO, bras: "celebre" }, 540, 1340, 260, { anim: "pop", halo: true, d: 0.2 }),
          { h: I.foule(14, 31), x: 540, y: 1720, l: 1200, ancre: "bas", anim: "monte", d: 0.6 }] },
      { zoom: [1, 1.08],
        dit: ["Mais il n'oublie pas *Bambali* : il y fait construire une *école* et un *hôpital*."],
        fond: village(33),
        el: [{ h: I.ecolette(), x: 330, y: 1300, l: 400, ancre: "bas", anim: "pop", d: 1.6, halo: true },
          { h: I.hopital(), x: 780, y: 1310, l: 430, ancre: "bas", anim: "pop", d: 2.4, halo: true },
          { h: "BAMBALI", cls: "legende", x: 540, y: 400, anim: "fondu", d: 0.2 },
          P(GOSSE, 560, 1400, 130, { d: 2.8 }), P({ ...GOSSE, c1: "#c96b4a", tenue: "enfant" }, 420, 1410, 125, { d: 3.0 })] },
      { zoom: [1, 1.06],
        dit: ["Le garçon qui jouait *pieds nus* est devenu le cœur du *Sénégal*."],
        fond: village(35),
        el: [P(GOSSE, 340, 1340, 150, { halo: true }), obj(I.ballon(true), 440, 1305, 60, { d: 0.3 }),
          P({ ...SADIO, bras: "celebre" }, 720, 1340, 250, { halo: true, d: 0.6 }), obj(I.drapeauSN(), 540, 520, 300, { d: 1.2, flotte: 10 })] },
    ],
  },
];
