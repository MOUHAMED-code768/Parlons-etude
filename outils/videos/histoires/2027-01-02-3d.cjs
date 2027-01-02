// Cours en 3D (films faits dans motion-design/, sans voix). Le texte ci-dessous est le cours écrit de chaque page.
const p = (dit) => ({ dit });
const quiz = (question, reponse) => ({ quiz: true, temps: [p(question), p("Réponse : " + reponse)] });
module.exports = [
  {
    slug: "3d-photosynthese",
    post: { title: "La photosynthèse en 3D", body: "Du Soleil jusqu'à l'intérieur d'une feuille : regarde la plante fabriquer son sucre 🌿", matiere: "SVT" },
    intro: "La photosynthèse permet à la plante de fabriquer sa matière organique grâce à l'énergie de la lumière.",
    scenes: [
      { titre: "La lumière arrive", temps: [p("La lumière du Soleil parcourt environ 150 millions de kilomètres en 8 minutes. Les feuilles la captent grâce à la chlorophylle, contenue dans les chloroplastes.")] },
      { titre: "Ce qui entre, ce qui sort", temps: [p("La plante utilise l'eau puisée par les racines et le dioxyde de carbone (CO₂) de l'air. Elle rejette du dioxygène (O₂), qui provient de l'eau."), p("Dans le chloroplaste, la lumière est captée sur les piles de thylakoïdes. Le CO₂ est utilisé juste à côté, dans le stroma.")] },
      { titre: "Le bilan", temps: [p("6 CO₂ + 6 H₂O + lumière → C₆H₁₂O₆ + 6 O₂. Le sucre formé, C₆H₁₂O₆, est le glucose.")] },
      { titre: "Attention au dessin", temps: [p("Les tailles et les couleurs de la vidéo sont simplifiées pour mieux comprendre.")] },
      quiz("À toi de jouer ! D'où vient le dioxygène rejeté par la plante ?", "il vient de l'eau."),
    ],
  },
  {
    slug: "3d-adn",
    post: { title: "L'ADN et le gène en 3D", body: "Entre dans le noyau d'une cellule et voyage le long de la double hélice 🧬", matiere: "SVT" },
    intro: "L'ADN porte l'information génétique. Dans une cellule humaine, il se trouve surtout dans le noyau et mesure environ 2 mètres une fois déroulé.",
    scenes: [
      { titre: "Une double hélice", temps: [p("L'ADN est formé de deux brins enroulés l'un autour de l'autre.")] },
      { titre: "Quatre lettres", temps: [p("Chaque brin est une suite de nucléotides. Il en existe quatre, selon leur base : A (adénine), T (thymine), C (cytosine) et G (guanine)."), p("Les bases s'associent toujours de la même façon : A avec T, et C avec G. On dit que les deux brins sont complémentaires.")] },
      { titre: "Le gène", temps: [p("Un gène est un morceau d'ADN qui porte une information génétique. C'est l'ordre des lettres qui forme le message. Un vrai gène est beaucoup plus long que celui de la vidéo : il compte souvent des milliers de paires de bases.")] },
      quiz("À toi de jouer ! Un brin porte la suite A T C G. Quelle est la suite du brin complémentaire, lue en face ?", "T A G C."),
    ],
  },
  {
    slug: "3d-mitose",
    post: { title: "La mitose en 3D", body: "Prophase, métaphase, anaphase, télophase : regarde une cellule se diviser sous tes yeux 🔬", matiere: "SVT" },
    intro: "La mitose permet à une cellule de donner deux cellules filles qui ont la même information génétique. Avant la mitose, la cellule copie son ADN.",
    scenes: [
      { titre: "1. Prophase", temps: [p("L'ADN se condense : les chromosomes deviennent visibles, chacun avec deux chromatides. L'enveloppe du noyau disparaît.")] },
      { titre: "2. Métaphase", temps: [p("Les chromosomes s'alignent au centre de la cellule, sur la plaque équatoriale.")] },
      { titre: "3. Anaphase", temps: [p("Les deux chromatides de chaque chromosome se séparent et migrent vers les pôles opposés.")] },
      { titre: "4. Télophase", temps: [p("Deux noyaux se forment et l'ADN se décondense. Puis le cytoplasme se divise : on obtient deux cellules.")] },
      { titre: "À savoir", temps: [p("La vidéo montre une cellule animale avec seulement 4 chromosomes, pour que ce soit lisible. Une cellule humaine en a 46.")] },
      quiz("À toi de jouer ! Une cellule à 46 chromosomes fait une mitose. Combien de chromosomes a chaque cellule fille ?", "46 chromosomes."),
    ],
  },
  {
    slug: "3d-ions",
    post: { title: "Les ions en 3D : comment se forme le sel", body: "Un électron passe du sodium au chlore, et voilà le sel de cuisine 🧂", matiere: "Physique-Chimie" },
    intro: "Un atome est neutre : il a autant de protons (+) que d'électrons (−). Un ion est un atome, ou un groupe d'atomes, qui a perdu ou gagné un ou plusieurs électrons.",
    scenes: [
      { titre: "Le sodium perd un électron", temps: [p("L'atome de sodium a 11 protons et 11 électrons. En perdant 1 électron, il lui en reste 10 : il devient l'ion Na⁺, un cation.")] },
      { titre: "Le chlore gagne un électron", temps: [p("L'atome de chlore a 17 protons et 17 électrons. En gagnant 1 électron, il en a 18 : il devient l'ion Cl⁻, un anion.")] },
      { titre: "Ils s'attirent", temps: [p("Des charges de signes contraires s'attirent. Les ions Na⁺ et Cl⁻ s'empilent régulièrement : c'est un cristal de chlorure de sodium, NaCl, le sel de cuisine.")] },
      { titre: "Attention au dessin", temps: [p("Les électrons ne tournent pas vraiment sur des cercles, et le noyau est en réalité beaucoup plus petit. C'est un modèle pour compter les électrons.")] },
      quiz("À toi de jouer ! L'atome de magnésium a 12 électrons. Combien en a l'ion Mg²⁺ ?", "10 électrons, car il en a perdu 2."),
    ],
  },
  {
    slug: "3d-tectonique-des-plaques",
    post: { title: "La tectonique des plaques en 3D", body: "Dorsale, subduction, volcan : coupe la Terre en deux et regarde ce qui bouge 🌋", matiere: "SVT" },
    intro: "La surface de la Terre est découpée en plaques rigides, les plaques lithosphériques. Elles se déplacent de quelques centimètres par an.",
    scenes: [
      { titre: "Elles s'écartent : la dorsale", temps: [p("Au fond des océans, deux plaques s'éloignent. Du magma monte, refroidit et forme un nouveau plancher océanique.")] },
      { titre: "Elles se rapprochent : la subduction", temps: [p("Une plaque océanique, plus dense, plonge sous une autre plaque. Cela provoque des séismes et peut former des volcans.")] },
      { titre: "Attention au dessin", temps: [p("Sous les plaques, le manteau est très chaud mais presque entièrement solide : la couleur orange montre la chaleur, pas une mer de lave. Le tracé des plaques est simplifié et les hauteurs sont exagérées.")] },
      quiz("À toi de jouer ! Comment s'appelle la zone où une plaque plonge sous une autre ?", "une zone de subduction."),
    ],
  },
];
