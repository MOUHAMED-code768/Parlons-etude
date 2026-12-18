// Série du 18/12/2026 (déjà publiée).
// Les vidéos de la série. Chaque scène = suite de « temps » : { dit: texte lu, montre: [éléments] }.
// Les éléments d'un temps apparaissent quand la voix commence à le lire.
const katex = require("katex");
const K = (tex, d = false) => katex.renderToString(tex, { displayMode: d, throwOnError: true });

// Éléments : { h: html, c: classes, dans?: id du conteneur, id?: id si conteneur }
const regle = (tex, c = "") => ({ h: K(tex, true), c: "regle " + c });
const texte = (h, c = "") => ({ h, c: "texte " + c });
const carte = (id, type, etiquette) => ({ id, h: `<div class="etiquette">${etiquette}</div>`, c: "carte " + type });
const etape = (dans, h, c = "") => ({ dans, h, c: "etape " + c });
const tex = (dans, t, c = "") => etape(dans, K(t, true), c);
const ligne = (dans, h, c = "") => etape(dans, h, "ligne " + c);

const FIN = { dit: "Retrouve d'autres fiches sur parlons étude point com. Enregistre cette vidéo, et partage-la à ta classe !" };

module.exports = [
  {
    slug: "maths-derivees",
    post: { title: "Les dérivées en 1 minute", body: "Les formules de base, un exemple corrigé, le produit et le quotient. Et à la fin : à toi de jouer ! 📐", matiere: "Maths" },
    puce: "MATHS · PREMIÈRE · TERMINALE",
    titre: "Les dérivées", sous: "en 1 minute", apercu: K("f'(x)"),
    intro: "Les dérivées en une minute : les formules à connaître, et le piège à éviter.",
    scenes: [
      { titre: "<span>1</span> Les formules de base", temps: [
        { dit: "La dérivée d'une constante est nulle.", montre: [regle("(k)' = 0")] },
        { dit: "La dérivée de x puissance n, c'est n fois x puissance n moins un.", montre: [regle("(x^n)' = n\\,x^{n-1}")] },
        { dit: "La dérivée de un sur x, c'est moins un sur x carré.", montre: [regle("\\left(\\dfrac{1}{x}\\right)' = -\\dfrac{1}{x^2}")] },
        { dit: "Et la dérivée de racine de x, c'est un sur deux racine de x.", montre: [regle("(\\sqrt{x})' = \\dfrac{1}{2\\sqrt{x}}")] },
      ]},
      { titre: "<span>2</span> Un exemple", temps: [
        { dit: "Prenons f de x égale trois x carré, moins cinq x, plus deux.", montre: [regle("f(x) = 3x^2 - 5x + 2")] },
        { dit: "On dérive chaque terme.", montre: [carte("c", "ex", "Exemple"), tex("c", "f'(x) = 3 \\times 2x - 5 + 0")] },
        { dit: "Donc f prime de x égale six x moins cinq.", montre: [tex("c", "f'(x) = 6x - 5", "resultat")] },
      ]},
      { titre: "<span>3</span> Produit et quotient", temps: [
        { dit: "Pour un produit : u v prime égale u prime v, plus u v prime.", montre: [regle("(uv)' = u'v + uv'")] },
        { dit: "Pour un quotient : u prime v, moins u v prime, le tout sur v carré.", montre: [regle("\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}")] },
        { dit: "Attention, piège classique : la dérivée d'un produit n'est pas le produit des dérivées !", montre: [carte("p", "piege", "⚠️ Piège classique"), tex("p", "(uv)' \\neq u' \\times v'")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Dérive x au cube.", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Dérive", "sous-titre"), regle("f(x) = x^3", "quiz")] },
        { compte: 3 },
        { dit: "Réponse : trois x carré !", montre: [carte("r", "ex", "Réponse"), tex("r", "f'(x) = 3x^2", "resultat")] },
      ]},
    ],
  },
  {
    slug: "chimie-ph",
    post: { title: "Le pH : acide, neutre ou basique ?", body: "pH = − log [H₃O⁺] : la formule, l'échelle de 0 à 14 et un exemple. Un petit exercice t'attend à la fin ⚗️", matiere: "Physique-Chimie" },
    puce: "PHYSIQUE-CHIMIE",
    titre: "Le pH", sous: "acide, neutre ou basique ?", apercu: "pH = − log [H₃O⁺]",
    intro: "Le pH en une minute : la formule, l'échelle, et un exemple de calcul.",
    scenes: [
      { titre: "<span>1</span> La formule", temps: [
        { dit: "Le pH mesure l'acidité d'une solution aqueuse.", montre: [texte("Le pH mesure l'<b>acidité</b> d'une solution aqueuse", "condition grande")] },
        { dit: "pH égale moins logarithme de la concentration en ions oxonium.", montre: [regle("\\text{pH} = -\\log\\,[\\text{H}_3\\text{O}^+]")] },
        { dit: "Et inversement : la concentration égale dix puissance moins pH.", montre: [regle("[\\text{H}_3\\text{O}^+] = 10^{-\\text{pH}}")] },
        { dit: "La concentration s'exprime en moles par litre.", montre: [texte("[H₃O⁺] en mol·L⁻¹", "condition")] },
      ]},
      { titre: "<span>2</span> L'échelle de pH", temps: [
        { dit: "À vingt-cinq degrés, l'échelle va de zéro à quatorze.", montre: [{ h: echelle(), c: "graphe" }] },
        { dit: "En dessous de sept, la solution est acide.", montre: [texte("<i class='pastille acide'></i> pH &lt; 7 : <b>acide</b>", "legende")] },
        { dit: "À sept, elle est neutre, comme l'eau pure.", montre: [texte("<i class='pastille neutre'></i> pH = 7 : <b>neutre</b>", "legende")] },
        { dit: "Au-dessus de sept, elle est basique.", montre: [texte("<i class='pastille base'></i> pH &gt; 7 : <b>basique</b>", "legende")] },
      ]},
      { titre: "<span>3</span> Un exemple", temps: [
        { dit: "Une solution contient un virgule zéro fois dix puissance moins trois mole par litre d'ions oxonium.", montre: [carte("c", "ex", "Exemple"), tex("c", "[\\text{H}_3\\text{O}^+] = 1{,}0 \\times 10^{-3}\\ \\text{mol·L}^{-1}")] },
        { dit: "Son pH vaut moins log de dix puissance moins trois, soit trois.", montre: [tex("c", "\\text{pH} = -\\log(10^{-3}) = 3", "resultat")] },
        { dit: "Le pH est inférieur à sept : la solution est acide.", montre: [ligne("c", "3 &lt; 7 → solution <b>acide</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! La concentration vaut dix puissance moins cinq mole par litre. Quel est le pH ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("[\\text{H}_3\\text{O}^+] = 10^{-5}\\ \\text{mol·L}^{-1}", "quiz-moyen"), texte("pH = ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : le pH vaut cinq. C'est une solution acide.", montre: [carte("r", "ex", "Réponse"), tex("r", "\\text{pH} = 5 \\ \\text{(acide)}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "svt-mitose",
    post: { title: "La mitose : les 4 phases", body: "Prophase, métaphase, anaphase, télophase : ce qu'il faut retenir pour le bac 🧬", matiere: "SVT" },
    puce: "SVT",
    titre: "La mitose", sous: "les 4 phases", apercu: "🧬",
    intro: "La mitose en une minute : comment une cellule se divise en deux cellules identiques.",
    scenes: [
      { titre: "<span>1</span> Prophase", temps: [
        { dit: "Première phase : la prophase.", montre: [{ h: cellule("prophase"), c: "schema" }] },
        { dit: "Les chromosomes se condensent et deviennent visibles. L'enveloppe du noyau disparaît.", montre: [texte("Les chromosomes <b>se condensent</b><br>L'enveloppe du noyau <b>disparaît</b>", "legende centre")] },
      ]},
      { titre: "<span>2</span> Métaphase", temps: [
        { dit: "Deuxième phase : la métaphase.", montre: [{ h: cellule("metaphase"), c: "schema" }] },
        { dit: "Les chromosomes s'alignent au centre de la cellule, sur la plaque équatoriale.", montre: [texte("Les chromosomes s'alignent sur la <b>plaque équatoriale</b>", "legende centre")] },
      ]},
      { titre: "<span>3</span> Anaphase", temps: [
        { dit: "Troisième phase : l'anaphase.", montre: [{ h: cellule("anaphase"), c: "schema" }] },
        { dit: "Les chromatides de chaque chromosome se séparent, et migrent vers les deux pôles.", montre: [texte("Les chromatides <b>se séparent</b><br>et migrent vers les <b>pôles</b>", "legende centre")] },
      ]},
      { titre: "<span>4</span> Télophase", temps: [
        { dit: "Quatrième phase : la télophase.", montre: [{ h: cellule("telophase"), c: "schema" }] },
        { dit: "Deux noyaux se forment, puis le cytoplasme se divise.", montre: [texte("<b>Deux noyaux</b> se forment<br>puis le cytoplasme <b>se divise</b>", "legende centre")] },
      ]},
      { titre: "À retenir", temps: [
        { dit: "Résultat : deux cellules filles, avec les mêmes chromosomes que la cellule mère.", montre: [carte("c", "ex", "Bilan"), ligne("c", "1 cellule mère → <b>2 cellules filles identiques</b>"), ligne("c", "même nombre de chromosomes")] },
        { dit: "Pour retenir l'ordre : P, M, A, T. Prophase, métaphase, anaphase, télophase.", montre: [texte("<b>P</b>rophase · <b>M</b>étaphase · <b>A</b>naphase · <b>T</b>élophase", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Pendant quelle phase les chromosomes sont-ils alignés au centre ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Chromosomes alignés au centre :<br>quelle phase ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : la métaphase !", montre: [carte("r", "ex", "Réponse"), ligne("r", "La <b>métaphase</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "philo-introduction",
    post: { title: "Réussir l'introduction de la dissertation", body: "Amorce, sujet, problématique, annonce du plan : la méthode pas à pas ✍️", matiere: "Philo" },
    puce: "PHILOSOPHIE · TERMINALE",
    titre: "L'introduction", sous: "de la dissertation", apercu: "✍️",
    intro: "Réussir l'introduction de ta dissertation de philo : quatre étapes, dans l'ordre.",
    scenes: [
      { titre: "Le sujet", temps: [
        { dit: "Prenons un sujet : la liberté consiste-t-elle à faire ce que l'on veut ?", montre: [carte("s", "sujet", "Sujet"), ligne("s", "« La liberté consiste-t-elle à faire ce que l'on veut ? »", "citation")] },
      ]},
      { titre: "<span>1</span> L'amorce", temps: [
        { dit: "Un, l'amorce : pars d'une situation concrète, ou d'une idée courante, pour introduire le thème.", montre: [texte("Partir d'une <b>situation concrète</b> ou d'une <b>idée courante</b>", "condition grande")] },
        { dit: "Par exemple : on pense souvent qu'être libre, c'est n'obéir à personne.", montre: [carte("c", "ex", "Exemple"), ligne("c", "On pense souvent qu'être libre, c'est n'obéir à personne.", "citation")] },
      ]},
      { titre: "<span>2</span> L'analyse des termes", temps: [
        { dit: "Deux, analyse les mots clés du sujet.", montre: [texte("Définir les <b>mots clés</b>", "condition grande")] },
        { dit: "Que veut dire liberté ? Et faire ce que l'on veut : est-ce suivre ses désirs, ou sa raison ?", montre: [carte("c", "ex", "Exemple"), ligne("c", "<b>Liberté</b> : absence de contrainte ? autonomie ?"), ligne("c", "<b>Ce que l'on veut</b> : désir ou raison ?")] },
      ]},
      { titre: "<span>3</span> La problématique", temps: [
        { dit: "Trois, la problématique : montre la tension, le paradoxe caché dans le sujet.", montre: [texte("Montrer la <b>tension</b> du sujet", "condition grande")] },
        { dit: "Si je fais tout ce que je veux, ne suis-je pas esclave de mes désirs ?", montre: [carte("c", "ex", "Exemple"), ligne("c", "Si je fais tout ce que je veux, ne suis-je pas <b>esclave de mes désirs</b> ?", "citation")] },
      ]},
      { titre: "<span>4</span> L'annonce du plan", temps: [
        { dit: "Quatre, annonce ton plan, en une ou deux phrases, sans donner la réponse.", montre: [texte("Annoncer le plan <b>sans donner la réponse</b>", "condition grande")] },
        { dit: "Par exemple : nous verrons d'abord en quoi la liberté semble être l'absence de contrainte, puis si elle ne suppose pas plutôt la maîtrise de soi.", montre: [carte("c", "ex", "Exemple"), ligne("c", "I. La liberté comme absence de contrainte"), ligne("c", "II. La liberté comme maîtrise de soi")] },
      ]},
      { titre: "À retenir", temps: [
        { dit: "Amorce, analyse, problématique, plan. Et surtout : ne réponds jamais à la question dès l'introduction !", montre: [texte("Amorce → Analyse → Problématique → Plan", "memo"), carte("p", "piege", "⚠️ Erreur fréquente"), ligne("p", "Répondre à la question dès l'introduction")] },
      ]},
    ],
  },
  {
    slug: "francais-figures-de-style",
    post: { title: "Les figures de style : 5 à connaître", body: "Comparaison, métaphore, personnification, hyperbole, anaphore : avec un exemple pour chacune ✨", matiere: "Français" },
    puce: "FRANÇAIS",
    titre: "Les figures de style", sous: "5 à connaître", apercu: "✨",
    intro: "Cinq figures de style à reconnaître au premier coup d'œil.",
    scenes: [
      { titre: "<span>1</span> La comparaison", temps: [
        { dit: "La comparaison rapproche deux éléments, avec un outil de comparaison, comme le mot comme.", montre: [texte("Rapproche deux éléments <b>avec un outil</b> : comme, tel, pareil à…", "condition grande")] },
        { dit: "Ses yeux brillent comme des étoiles.", montre: [carte("c", "ex", "Exemple"), ligne("c", "Ses yeux brillent <u>comme</u> des étoiles.", "citation")] },
      ]},
      { titre: "<span>2</span> La métaphore", temps: [
        { dit: "La métaphore, c'est une comparaison sans outil.", montre: [texte("Une comparaison <b>sans outil</b>", "condition grande")] },
        { dit: "Cet élève est un lion.", montre: [carte("c", "ex", "Exemple"), ligne("c", "Cet élève est un lion.", "citation")] },
      ]},
      { titre: "<span>3</span> La personnification", temps: [
        { dit: "La personnification donne des traits humains à une chose ou à un animal.", montre: [texte("Donne des <b>traits humains</b> à une chose", "condition grande")] },
        { dit: "Le vent chante dans les arbres.", montre: [carte("c", "ex", "Exemple"), ligne("c", "Le vent <u>chante</u> dans les arbres.", "citation")] },
      ]},
      { titre: "<span>4</span> L'hyperbole", temps: [
        { dit: "L'hyperbole exagère pour frapper les esprits.", montre: [texte("<b>Exagère</b> pour frapper les esprits", "condition grande")] },
        { dit: "Je meurs de faim !", montre: [carte("c", "ex", "Exemple"), ligne("c", "Je <u>meurs</u> de faim !", "citation")] },
      ]},
      { titre: "<span>5</span> L'anaphore", temps: [
        { dit: "L'anaphore répète le même mot au début de plusieurs phrases ou vers.", montre: [texte("<b>Répète</b> un mot en début de phrase ou de vers", "condition grande")] },
        { dit: "Demain, je travaillerai. Demain, je réussirai. Demain, je serai fier.", montre: [carte("c", "ex", "Exemple"), ligne("c", "<u>Demain</u>, je travaillerai.", "citation"), ligne("c", "<u>Demain</u>, je réussirai.", "citation"), ligne("c", "<u>Demain</u>, je serai fier.", "citation")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! La ville dort. Quelle est cette figure de style ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("« La ville dort. »", "quiz-texte"), texte("Quelle figure de style ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : une personnification ! La ville ne dort pas vraiment.", montre: [carte("r", "ex", "Réponse"), ligne("r", "Une <b>personnification</b>", "resultat-texte")] },
      ]},
    ],
  },
];
module.exports.FIN = FIN;

function echelle() {
  const cases = Array.from({ length: 15 }, (_, i) => {
    const t = i / 14; // rouge → vert → violet
    const c = i < 7 ? `hsl(${0 + i * 15},85%,55%)` : i === 7 ? "hsl(120,60%,45%)" : `hsl(${200 + (i - 8) * 12},70%,${55 - (i - 8) * 2}%)`;
    return `<rect x="${30 + i * 62}" y="40" width="58" height="110" rx="10" fill="${c}"/><text x="${59 + i * 62}" y="200" fill="#f2f5ff" font-size="34" text-anchor="middle" font-family="Inter" font-weight="700">${i}</text>`;
  }).join("");
  return `<svg viewBox="0 0 990 300" class="echelle">${cases}
    <text x="200" y="270" fill="#ff6b6b" font-size="36" text-anchor="middle" font-family="Inter" font-weight="800">ACIDE</text>
    <text x="493" y="270" fill="#4ade80" font-size="36" text-anchor="middle" font-family="Inter" font-weight="800">NEUTRE</text>
    <text x="790" y="270" fill="#8b9bff" font-size="36" text-anchor="middle" font-family="Inter" font-weight="800">BASIQUE</text></svg>`;
}

// Schémas simplifiés d'une cellule animale (2 paires de chromosomes)
function cellule(phase) {
  const coul = ["#ff6b8a", "#ffc83d", "#6a8bff", "#4ade80"];
  const chrom = (x, y, c, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><rect x="-26" y="-55" width="22" height="110" rx="11" fill="${c}"/><rect x="4" y="-55" width="22" height="110" rx="11" fill="${c}"/><circle r="12" fill="#fff"/></g>`;
  const chromatide = (x, y, c, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-11" y="-55" width="22" height="110" rx="11" fill="${c}"/></g>`;
  const fibres = (pts) => pts.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a9b4d6" stroke-width="3" stroke-dasharray="8 8" opacity=".7"/>`).join("");
  let corps = "";
  if (phase === "prophase") {
    corps = `<ellipse cx="450" cy="330" rx="400" ry="290" class="membrane"/>
      <circle cx="450" cy="330" r="190" fill="none" stroke="#a9b4d6" stroke-width="5" stroke-dasharray="18 16"/>
      ${chrom(380, 280, coul[0], -25)}${chrom(520, 300, coul[1], 30)}${chrom(400, 400, coul[2], 60, 0.8)}${chrom(510, 410, coul[3], -50, 0.8)}`;
  } else if (phase === "metaphase") {
    corps = `<ellipse cx="450" cy="330" rx="400" ry="290" class="membrane"/>
      <line x1="450" y1="60" x2="450" y2="600" stroke="#ffc83d" stroke-width="4" stroke-dasharray="6 10" opacity=".8"/>
      ${fibres([[110, 330, 450, 150], [110, 330, 450, 270], [110, 330, 450, 390], [110, 330, 450, 510], [790, 330, 450, 150], [790, 330, 450, 270], [790, 330, 450, 390], [790, 330, 450, 510]])}
      ${chrom(450, 150, coul[0], 0, 0.7)}${chrom(450, 270, coul[1], 0, 0.7)}${chrom(450, 390, coul[2], 0, 0.55)}${chrom(450, 500, coul[3], 0, 0.55)}`;
  } else if (phase === "anaphase") {
    corps = `<ellipse cx="450" cy="330" rx="420" ry="280" class="membrane"/>
      ${fibres([[90, 330, 230, 170], [90, 330, 230, 290], [90, 330, 230, 400], [90, 330, 230, 500], [810, 330, 670, 170], [810, 330, 670, 290], [810, 330, 670, 400], [810, 330, 670, 500]])}
      ${[170, 290, 400, 500].map((y, i) => chromatide(230, y, coul[i], 90) + chromatide(670, y, coul[i], 90)).join("")}
      <text x="450" y="345" fill="#a9b4d6" font-size="60" text-anchor="middle">⟵ ⟶</text>`;
  } else {
    corps = `<path d="M60 330 C60 90 420 60 450 250 C480 60 840 90 840 330 C840 570 480 600 450 410 C420 600 60 570 60 330 Z" class="membrane"/>
      <circle cx="250" cy="330" r="150" fill="none" stroke="#a9b4d6" stroke-width="5" stroke-dasharray="18 16"/>
      <circle cx="650" cy="330" r="150" fill="none" stroke="#a9b4d6" stroke-width="5" stroke-dasharray="18 16"/>
      ${[[200, 280], [290, 290], [215, 390], [295, 385]].map(([x, y], i) => chromatide(x, y, coul[i], [20, -30, 60, -10][i]) + chromatide(x + 400, y, coul[i], [20, -30, 60, -10][i])).join("")}`;
  }
  return `<svg viewBox="0 0 900 660" class="cellule">${corps}</svg>`;
}
