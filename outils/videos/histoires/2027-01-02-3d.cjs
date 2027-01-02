// Cours en 3D (films faits dans motion-design/cours-3d, avec une voix Piper fr_FR-siwis). Le texte ci-dessous est le cours écrit de chaque page.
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
  {
    slug: "3d-cellule",
    post: { title: "La cellule en 3D", body: "Ouvre une cellule en deux et découvre ce qu'il y a dedans : noyau, mitochondries, ribosomes… 🔬", matiere: "SVT" },
    intro: "La cellule est l'unité de base du vivant. Toutes les cellules ont une membrane et un cytoplasme. Les cellules animales et végétales ont aussi un noyau.",
    scenes: [
      { titre: "Ce qu'on trouve dans une cellule animale", temps: [p("La membrane contrôle ce qui entre et ce qui sort. Le cytoplasme remplit l'espace entre la membrane et le noyau. Le noyau contient l'ADN.")] },
      { titre: "Le rôle des organites", temps: [p("Les mitochondries fournissent de l'énergie grâce à la respiration. Les ribosomes fabriquent les protéines."), p("Le réticulum endoplasmique transporte ces protéines. L'appareil de Golgi les trie et les emballe.")] },
      { titre: "La cellule végétale", temps: [p("Elle possède en plus une paroi rigide, une grande vacuole et, dans les parties vertes, des chloroplastes où se fait la photosynthèse.")] },
      { titre: "Attention au dessin", temps: [p("Les couleurs sont inventées et les tailles sont changées : les vrais ribosomes sont beaucoup plus petits.")] },
      quiz("À toi de jouer ! Cite trois éléments que la cellule végétale possède en plus.", "une paroi, une grande vacuole et des chloroplastes."),
    ],
  },
  {
    slug: "3d-synapse",
    post: { title: "La synapse en 3D", body: "Comment deux neurones se parlent sans se toucher : regarde le message passer ⚡", matiere: "SVT" },
    intro: "La synapse est la zone de contact entre deux neurones. Le message y change de nature : il est électrique, puis chimique, puis de nouveau électrique.",
    scenes: [
      { titre: "1. Le message arrive", temps: [p("Le message électrique parcourt l'axone du premier neurone jusqu'au bouton synaptique. Des ions calcium (Ca²⁺) y entrent alors.")] },
      { titre: "2. Le message devient chimique", temps: [p("Des vésicules s'ouvrent et libèrent des neurotransmetteurs dans la fente synaptique. Ces molécules se fixent sur les récepteurs du second neurone.")] },
      { titre: "3. Le message repart", temps: [p("Des canaux s'ouvrent. Dans une synapse excitatrice, comme ici, des ions sodium (Na⁺) entrent et un nouveau message peut naître. Une synapse inhibitrice fait le contraire : elle freine le second neurone.")] },
      { titre: "4. La synapse se prépare à recommencer", temps: [p("Les neurotransmetteurs sont détruits ou recapturés par le premier neurone.")] },
      quiz("À toi de jouer ! Dans la fente synaptique, le message est-il électrique ou chimique ?", "chimique."),
    ],
  },
  {
    slug: "3d-defense-virus",
    post: { title: "La défense contre un virus en 3D", body: "Un virus entre dans le corps : suis les lymphocytes B et leurs anticorps 🛡️", matiere: "SVT" },
    intro: "Quand un virus entre dans le corps, les lymphocytes B participent à la défense en produisant des anticorps. C'est la réponse à médiation humorale.",
    scenes: [
      { titre: "Reconnaître", temps: [p("Le virus porte des antigènes à sa surface. Un lymphocyte B les reconnaît grâce à ses récepteurs.")] },
      { titre: "Se multiplier", temps: [p("Aidé par des lymphocytes T, le lymphocyte B se multiplie. Beaucoup de ses descendants deviennent des plasmocytes, qui libèrent des anticorps.")] },
      { titre: "Neutraliser et détruire", temps: [p("Chaque anticorps se fixe sur son antigène : le virus est neutralisé. Un phagocyte avale ensuite l'ensemble et le détruit.")] },
      { titre: "Se souvenir", temps: [p("Des cellules mémoire restent dans le corps. À la prochaine rencontre, la réponse sera plus rapide et plus forte. Le vaccin crée cette mémoire sans donner la maladie.")] },
      { titre: "À savoir", temps: [p("La vidéo montre une seule partie de la défense. Les cellules déjà infectées sont détruites par d'autres lymphocytes T. Les tailles sont changées : un vrai virus est beaucoup plus petit qu'une cellule.")] },
      quiz("À toi de jouer ! Quelles cellules libèrent les anticorps ?", "les plasmocytes."),
    ],
  },
  {
    slug: "3d-satellite",
    post: { title: "Pourquoi un satellite ne tombe pas (en 3D)", body: "Un canon, une montagne géante… et l'idée de Newton pour comprendre les satellites 🛰️", matiere: "Physique-Chimie" },
    intro: "Un satellite tombe sans arrêt vers la Terre, mais il va assez vite pour que le sol se dérobe sous lui. Cette idée, avec le canon sur la montagne, vient de Newton.",
    scenes: [
      { titre: "Le canon de Newton", temps: [p("Sans air, un boulet lancé doucement retombe tout près. Lancé plus vite, il retombe plus loin. Vers 8 km/s, près de la Terre, il ne retombe plus : il fait le tour.")] },
      { titre: "Une seule force", temps: [p("Le satellite est soumis à l'attraction de la Terre, dirigée vers son centre. Pour une orbite circulaire : v = √(G × M / r), où M est la masse de la Terre et r la distance au centre de la Terre.")] },
      { titre: "Plus haut, plus lent", temps: [p("Quand r augmente, la vitesse diminue et la durée d'un tour augmente.")] },
      { titre: "Le satellite géostationnaire", temps: [p("À environ 36 000 km d'altitude, au-dessus de l'équateur, un satellite fait un tour en un jour, dans le même sens que la Terre. Vu du sol, il paraît immobile.")] },
      { titre: "Attention au dessin", temps: [p("La montagne, le canon et les satellites sont dessinés beaucoup trop grands, pour qu'on les voie.")] },
      quiz("À toi de jouer ! Deux satellites tournent autour de la Terre. Lequel va le plus vite : le plus bas ou le plus haut ?", "le plus bas."),
    ],
  },
];
