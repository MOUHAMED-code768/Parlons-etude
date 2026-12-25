// Série du 25/12/2026.
const { K, regle, texte, carte, tex, ligne } = require("../aides.cjs");

module.exports = [
  {
    slug: "maths-fonctions-affines",
    post: { title: "Les fonctions affines en 1 minute", body: "f(x) = ax + b : le coefficient directeur, l'ordonnée à l'origine et comment trouver a. Exercice à la fin ! 📐", matiere: "Maths" },
    puce: "MATHS · SECONDE",
    titre: "Les fonctions affines", sous: "f(x) = ax + b", apercu: K("f(x) = ax + b"),
    intro: "Les fonctions affines en une minute : ce que veulent dire a et b, et comment les trouver.",
    scenes: [
      { titre: "<span>1</span> La forme", temps: [
        { dit: "Une fonction affine s'écrit f de x égale a x plus b.", montre: [regle("f(x) = ax + b")] },
        { dit: "a est le coefficient directeur : il donne la pente. b est l'ordonnée à l'origine : c'est f de zéro.", montre: [texte("<b>a</b> : la pente · <b>b</b> = f(0)", "condition grande")] },
        { dit: "Si a est positif, la fonction est croissante. Si a est négatif, elle est décroissante.", montre: [texte("a > 0 : <b>croissante</b> · a < 0 : <b>décroissante</b>", "condition")] },
      ]},
      { titre: "<span>2</span> Trouver a", temps: [
        { dit: "Avec deux points, a égale la différence des images, divisée par la différence des x.", montre: [regle("a = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}")] },
      ]},
      { titre: "<span>3</span> Un exemple", temps: [
        { dit: "La droite passe par les points un, cinq, et trois, neuf.", montre: [carte("c", "ex", "Exemple"), ligne("c", "Points (1 ; 5) et (3 ; 9)")] },
        { dit: "a égale neuf moins cinq, sur trois moins un, soit deux. Puis b égale cinq moins deux, soit trois.", montre: [tex("c", "a = \\dfrac{9 - 5}{3 - 1} = 2"), tex("c", "b = 5 - 2 = 3"), tex("c", "f(x) = 2x + 3", "resultat")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! f de x égale moins trois x plus un. La fonction est-elle croissante ou décroissante ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("f(x) = -3x + 1", "quiz-moyen"), texte("Croissante ou décroissante ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : décroissante, car a égale moins trois, qui est négatif !", montre: [carte("r", "ex", "Réponse"), ligne("r", "<b>Décroissante</b>", "resultat-texte"), ligne("r", "car a = −3 < 0")] },
      ]},
    ],
  },
  {
    slug: "chimie-les-ions",
    post: { title: "Les ions : cation ou anion ?", body: "Perdre ou gagner des électrons : comment se forment les ions, avec Na⁺ et Cl⁻. Question à la fin ⚗️", matiere: "Physique-Chimie" },
    puce: "PHYSIQUE-CHIMIE · SECONDE",
    titre: "Les ions", sous: "cation ou anion ?", apercu: K("\\text{Na}^+ \\ \\text{Cl}^-"),
    intro: "Les ions en une minute : comment un atome devient un ion positif ou négatif.",
    scenes: [
      { titre: "<span>1</span> C'est quoi, un ion ?", temps: [
        { dit: "Un ion est un atome, ou un groupe d'atomes, qui a perdu ou gagné un ou plusieurs électrons.", montre: [texte("Un atome qui a <b>perdu</b> ou <b>gagné</b> des électrons", "condition grande")] },
      ]},
      { titre: "<span>2</span> Cation et anion", temps: [
        { dit: "S'il perd des électrons, il devient positif : c'est un cation. Exemple : le sodium devient N a plus.", montre: [carte("a", "ex", "Cation : perd des électrons"), tex("a", "\\text{Na} \\rightarrow \\text{Na}^+ + e^-")] },
        { dit: "S'il gagne des électrons, il devient négatif : c'est un anion. Exemple : le chlore devient C l moins.", montre: [carte("b", "ex", "Anion : gagne des électrons"), tex("b", "\\text{Cl} + e^- \\rightarrow \\text{Cl}^-")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "Le sel de cuisine, le chlorure de sodium, est formé d'ions sodium et d'ions chlorure.", montre: [carte("c", "sujet", "Le sel de cuisine"), ligne("c", "Chlorure de sodium : <b>Na⁺</b> et <b>Cl⁻</b>")] },
        { dit: "Piège : un électron est négatif. En perdre rend l'ion positif.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "<b>Perdre</b> des électrons → ion <b>positif</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Un atome de magnésium perd deux électrons. Quel ion obtient-on ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Mg perd <b>2 électrons</b><br>Quel ion ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : l'ion M g deux plus, un cation !", montre: [carte("r", "ex", "Réponse"), tex("r", "\\text{Mg}^{2+}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "svt-tectonique-des-plaques",
    post: { title: "La tectonique des plaques expliquée simplement", body: "Plaques, dorsales, subduction : pourquoi la Terre bouge, et où se produisent séismes et volcans. Une question t'attend à la fin 🌋", matiere: "SVT" },
    puce: "SVT · PREMIÈRE",
    titre: "La tectonique des plaques", sous: "expliquée simplement", apercu: "🌋",
    intro: "La tectonique des plaques en une minute : pourquoi la surface de la Terre bouge.",
    scenes: [
      { titre: "<span>1</span> Les plaques", temps: [
        { dit: "La couche externe et rigide de la Terre, la lithosphère, est découpée en grandes plaques.", montre: [texte("La <b>lithosphère</b> est découpée en <b>plaques</b>", "condition grande")] },
        { dit: "Ces plaques se déplacent lentement, de quelques centimètres par an.", montre: [texte("Elles bougent de <b>quelques cm par an</b>", "condition")] },
      ]},
      { titre: "<span>2</span> Aux frontières", temps: [
        { dit: "Au niveau des dorsales océaniques, deux plaques s'écartent et du nouveau plancher océanique se forme.", montre: [carte("a", "ex", "Dorsale"), ligne("a", "Les plaques <b>s'écartent</b>")] },
        { dit: "Dans les zones de subduction, une plaque océanique plonge sous une autre plaque.", montre: [carte("b", "ex", "Subduction"), ligne("b", "Une plaque <b>plonge</b> sous l'autre")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "À retenir : la plupart des séismes et des volcans se trouvent aux frontières des plaques.", montre: [texte("Séismes et volcans : surtout aux <b>frontières</b> des plaques", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Comment s'appelle la zone où une plaque plonge sous une autre ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Une plaque plonge sous une autre :<br>comment s'appelle cette zone ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : une zone de subduction !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Une zone de <b>subduction</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "histoire-tirailleurs-senegalais",
    post: { title: "Les tirailleurs sénégalais en 1 minute", body: "Leur création, les deux guerres mondiales et Thiaroye en 1944 : ce qu'il faut savoir. Quiz à la fin 🇸🇳", matiere: "Histoire-Géo" },
    puce: "HISTOIRE · TERMINALE",
    titre: "Les tirailleurs sénégalais", sous: "l'essentiel", apercu: "🇸🇳",
    intro: "Les tirailleurs sénégalais en une minute : qui ils étaient, et pourquoi on s'en souvient.",
    scenes: [
      { titre: "<span>1</span> La création", temps: [
        { dit: "Le corps des tirailleurs sénégalais est créé en mille huit cent cinquante-sept, sous le gouverneur Faidherbe.", montre: [texte("<b>1857</b>", "grand-titre petit"), texte("Création sous le gouverneur <b>Faidherbe</b>", "condition")] },
        { dit: "Malgré leur nom, ils venaient de toute l'Afrique de l'Ouest française, pas seulement du Sénégal.", montre: [texte("Recrutés dans toute l'<b>Afrique de l'Ouest</b> française", "condition grande")] },
      ]},
      { titre: "<span>2</span> Les deux guerres mondiales", temps: [
        { dit: "Ils combattent pour la France pendant la Première et la Seconde Guerre mondiale. Beaucoup y perdent la vie.", montre: [carte("a", "ex", "1914-1918 · 1939-1945"), ligne("a", "Ils combattent dans les <b>deux guerres mondiales</b>")] },
      ]},
      { titre: "<span>3</span> Thiaroye, 1944", temps: [
        { dit: "Le premier décembre mille neuf cent quarante-quatre, au camp de Thiaroye, près de Dakar, des tirailleurs qui réclamaient leur solde sont tués par l'armée française.", montre: [carte("b", "sujet", "1ᵉʳ décembre 1944 · Thiaroye"), ligne("b", "Des tirailleurs qui réclamaient leur <b>solde</b> sont tués")] },
        { dit: "Le nombre exact de victimes est encore discuté par les historiens.", montre: [texte("Le nombre de victimes reste <b>discuté</b> par les historiens", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! En quelle année le corps des tirailleurs sénégalais a-t-il été créé ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("En quelle année les tirailleurs<br>sénégalais ont-ils été créés ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : en mille huit cent cinquante-sept !", montre: [carte("r", "ex", "Réponse"), ligne("r", "En <b>1857</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "francais-point-de-vue",
    post: { title: "Le point de vue du narrateur : 3 à connaître", body: "Interne, externe ou omniscient : comment les reconnaître dans un récit. Question à la fin ✍️", matiere: "Français" },
    puce: "FRANÇAIS",
    titre: "Le point de vue", sous: "du narrateur", apercu: "👁️",
    intro: "Le point de vue du narrateur en une minute : trois façons de raconter une histoire.",
    scenes: [
      { titre: "<span>1</span> Interne", temps: [
        { dit: "Point de vue interne : on voit l'histoire à travers les yeux d'un seul personnage, avec ses pensées.", montre: [carte("a", "ex", "Interne"), ligne("a", "À travers les yeux d'<b>un personnage</b>")] },
      ]},
      { titre: "<span>2</span> Externe", temps: [
        { dit: "Point de vue externe : le narrateur décrit de l'extérieur, comme une caméra. On ne connaît pas les pensées.", montre: [carte("b", "ex", "Externe"), ligne("b", "De l'extérieur, comme une <b>caméra</b>")] },
      ]},
      { titre: "<span>3</span> Omniscient", temps: [
        { dit: "Point de vue omniscient : le narrateur sait tout. Il connaît les pensées de tous les personnages, le passé et l'avenir.", montre: [carte("c", "ex", "Omniscient"), ligne("c", "Le narrateur <b>sait tout</b>")] },
        { dit: "À retenir : cherche qui voit, et ce que le narrateur sait.", montre: [texte("Qui <b>voit</b> ? Que <b>sait</b> le narrateur ?", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Le narrateur connaît les pensées de tous les personnages. Quel est le point de vue ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Le narrateur connaît les pensées<br>de tous les personnages : quel point de vue ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : le point de vue omniscient !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Point de vue <b>omniscient</b>", "resultat-texte")] },
      ]},
    ],
  },
];
