// Série du 24/12/2026.
const { K, regle, texte, carte, tex, ligne } = require("../aides.cjs");

module.exports = [
  {
    slug: "maths-probabilites-laplace",
    post: { title: "Calculer une probabilité en 1 minute", body: "Cas favorables sur cas possibles, l'événement contraire et un exemple avec un dé. Exercice à la fin ! 🎲", matiere: "Maths" },
    puce: "MATHS · SECONDE",
    titre: "Les probabilités", sous: "la formule de base", apercu: K("P(A)=\\dfrac{\\text{favorables}}{\\text{possibles}}"),
    intro: "Les probabilités en une minute : la formule de base, et l'événement contraire.",
    scenes: [
      { titre: "<span>1</span> La formule", temps: [
        { dit: "Quand toutes les issues ont la même chance de sortir, la probabilité d'un événement A égale le nombre de cas favorables, divisé par le nombre de cas possibles.", montre: [regle("P(A) = \\dfrac{\\text{cas favorables}}{\\text{cas possibles}}")] },
        { dit: "Une probabilité est toujours comprise entre zéro et un.", montre: [regle("0 \\leq P(A) \\leq 1")] },
      ]},
      { titre: "<span>2</span> Un exemple", temps: [
        { dit: "On lance un dé à six faces. Quelle est la probabilité d'obtenir un nombre pair ?", montre: [carte("c", "ex", "Exemple"), ligne("c", "Dé à 6 faces : obtenir un nombre <b>pair</b>")] },
        { dit: "Il y a trois cas favorables, deux, quatre et six, sur six cas possibles. La probabilité vaut trois sixièmes, soit un demi.", montre: [tex("c", "P = \\dfrac{3}{6} = \\dfrac{1}{2}", "resultat")] },
      ]},
      { titre: "<span>3</span> L'événement contraire", temps: [
        { dit: "La probabilité de l'événement contraire, A barre, égale un moins la probabilité de A.", montre: [regle("P(\\overline{A}) = 1 - P(A)")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Une urne contient trois boules rouges et sept boules bleues. Quelle est la probabilité de tirer une boule rouge ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("3 boules rouges, 7 boules bleues<br>P(rouge) = ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : trois cas favorables sur dix cas possibles, soit trois dixièmes !", montre: [carte("r", "ex", "Réponse"), tex("r", "P(\\text{rouge}) = \\dfrac{3}{10}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "physique-vitesse-moyenne",
    post: { title: "La vitesse moyenne : v = d / t", body: "La formule, les unités et la conversion m/s ↔ km/h. Petit calcul à la fin 🚗", matiere: "Physique-Chimie" },
    puce: "PHYSIQUE-CHIMIE · SECONDE",
    titre: "La vitesse moyenne", sous: "v = d / t", apercu: K("v = \\dfrac{d}{t}"),
    intro: "La vitesse moyenne en une minute : la formule, les unités, et la conversion.",
    scenes: [
      { titre: "<span>1</span> La formule", temps: [
        { dit: "La vitesse moyenne égale la distance parcourue divisée par la durée du trajet.", montre: [regle("v = \\dfrac{d}{t}")] },
        { dit: "Avec d en mètres et t en secondes, v est en mètres par seconde.", montre: [texte("d en <b>m</b> · t en <b>s</b> → v en <b>m/s</b>", "condition")] },
      ]},
      { titre: "<span>2</span> Un exemple", temps: [
        { dit: "Un coureur parcourt cent mètres en vingt secondes.", montre: [carte("c", "ex", "Exemple"), tex("c", "d = 100\\ \\text{m} \\quad t = 20\\ \\text{s}")] },
        { dit: "v égale cent sur vingt, soit cinq mètres par seconde.", montre: [tex("c", "v = \\dfrac{100}{20} = 5\\ \\text{m/s}", "resultat")] },
      ]},
      { titre: "<span>3</span> La conversion", temps: [
        { dit: "Pour passer des mètres par seconde aux kilomètres par heure, on multiplie par trois virgule six. Cinq mètres par seconde, c'est dix-huit kilomètres par heure.", montre: [carte("p", "piege", "⚠️ À retenir"), ligne("p", "m/s → km/h : on multiplie par <b>3,6</b>"), ligne("p", "5 m/s = <b>18 km/h</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Un car parcourt cent cinquante kilomètres en deux heures. Quelle est sa vitesse moyenne ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("d = 150\\ \\text{km} \\quad t = 2\\ \\text{h}", "quiz-moyen"), texte("v = ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : cent cinquante divisé par deux, égale soixante-quinze kilomètres par heure !", montre: [carte("r", "ex", "Réponse"), tex("r", "v = \\dfrac{150}{2} = 75\\ \\text{km/h}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "svt-adn-et-gene",
    post: { title: "L'ADN et les gènes expliqués simplement", body: "La double hélice, les 4 bases, la règle d'appariement et ce qu'est un gène. Une question t'attend à la fin 🧬", matiere: "SVT" },
    puce: "SVT",
    titre: "L'ADN et les gènes", sous: "expliqués simplement", apercu: "🧬",
    intro: "L'ADN en une minute : sa structure, la règle des bases, et ce qu'est un gène.",
    scenes: [
      { titre: "<span>1</span> La structure", temps: [
        { dit: "L'ADN se trouve dans le noyau de nos cellules. C'est une longue molécule en forme de double hélice.", montre: [texte("Dans le <b>noyau</b> · une <b>double hélice</b>", "condition grande")] },
        { dit: "Elle est faite de quatre bases, notées A, T, C et G.", montre: [texte("4 bases : <b>A</b> · <b>T</b> · <b>C</b> · <b>G</b>", "condition grande")] },
      ]},
      { titre: "<span>2</span> La règle des bases", temps: [
        { dit: "Les deux brins sont complémentaires : A est toujours en face de T, et C toujours en face de G.", montre: [carte("c", "ex", "Complémentarité"), ligne("c", "<b>A</b> ↔ <b>T</b>"), ligne("c", "<b>C</b> ↔ <b>G</b>")] },
      ]},
      { titre: "<span>3</span> Le gène", temps: [
        { dit: "Un gène est une portion d'ADN qui contient l'information pour fabriquer une protéine.", montre: [carte("d", "ex", "Un gène"), ligne("d", "Une <b>portion d'ADN</b> qui permet de fabriquer une <b>protéine</b>")] },
        { dit: "À retenir : l'ordre des bases forme l'information génétique.", montre: [texte("L'<b>ordre</b> des bases = l'information génétique", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Un brin d'ADN porte la séquence A, T, G, C. Quelle est la séquence du brin d'en face ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Brin : <b>A T G C</b><br>Brin complémentaire ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : T, A, C, G !", montre: [carte("r", "ex", "Réponse"), ligne("r", "<b>T A C G</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "geo-transition-demographique",
    post: { title: "La transition démographique en 1 minute", body: "Natalité, mortalité et croissance de la population : les étapes à connaître. Quiz à la fin 🌍", matiere: "Histoire-Géo" },
    puce: "GÉOGRAPHIE · SECONDE",
    titre: "La transition démographique", sous: "les étapes", apercu: "🌍",
    intro: "La transition démographique en une minute : comment évolue la population d'un pays.",
    scenes: [
      { titre: "<span>1</span> Le principe", temps: [
        { dit: "La transition démographique, c'est le passage d'une natalité et d'une mortalité élevées, à une natalité et une mortalité faibles.", montre: [texte("Natalité et mortalité <b>élevées</b> → <b>faibles</b>", "condition grande")] },
      ]},
      { titre: "<span>2</span> Les étapes", temps: [
        { dit: "D'abord, la mortalité baisse grâce aux progrès de la médecine et de l'hygiène, mais la natalité reste élevée : la population augmente très vite.", montre: [carte("a", "ex", "Étape 1"), ligne("a", "La <b>mortalité baisse</b>, la natalité reste élevée → <b>forte croissance</b>")] },
        { dit: "Ensuite, la natalité baisse à son tour : la croissance ralentit.", montre: [carte("b", "ex", "Étape 2"), ligne("b", "La <b>natalité baisse</b> → la croissance <b>ralentit</b>")] },
      ]},
      { titre: "<span>3</span> Et le Sénégal ?", temps: [
        { dit: "Comme beaucoup de pays d'Afrique, le Sénégal est encore en transition : la natalité baisse, mais elle reste nettement plus élevée que la mortalité.", montre: [texte("Le Sénégal : <b>encore en transition</b>", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! À quel moment la population augmente-t-elle le plus vite ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Quand la population<br>augmente-t-elle le plus vite ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : quand la mortalité a baissé, mais que la natalité reste élevée !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Mortalité <b>basse</b> + natalité <b>élevée</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "philo-descartes-cogito",
    post: { title: "« Je pense, donc je suis » : Descartes expliqué", body: "Le doute méthodique et la première certitude de Descartes, en une minute. Question à la fin ✍️", matiere: "Philo" },
    puce: "PHILOSOPHIE · TERMINALE",
    titre: "« Je pense, donc je suis »", sous: "Descartes", apercu: "💭",
    intro: "Je pense, donc je suis : la célèbre phrase de Descartes, expliquée en une minute.",
    scenes: [
      { titre: "<span>1</span> Le doute", temps: [
        { dit: "René Descartes, philosophe français, veut trouver une vérité absolument certaine. Pour cela, il doute de tout : de ses sens, et même de ce qu'il croit savoir.", montre: [carte("a", "ex", "Le doute méthodique"), ligne("a", "Douter de <b>tout</b> pour trouver une certitude")] },
      ]},
      { titre: "<span>2</span> La certitude", temps: [
        { dit: "Mais une chose résiste au doute : pendant qu'il doute, il pense. Et pour penser, il faut exister.", montre: [texte("Douter, c'est <b>penser</b> · penser, c'est <b>exister</b>", "condition grande")] },
        { dit: "D'où la formule : je pense, donc je suis.", montre: [texte("« Je pense, <b>donc</b> je suis »", "grand-titre petit")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "La formule apparaît dans le Discours de la méthode, publié en mille six cent trente-sept. C'est la première certitude de Descartes, celle qui fonde toutes les autres.", montre: [carte("c", "sujet", "Discours de la méthode · 1637"), ligne("c", "La <b>première certitude</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! De quoi Descartes ne peut-il pas douter ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("De quoi Descartes<br>ne peut-il pas douter ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : du fait qu'il pense, et donc qu'il existe !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Qu'il <b>pense</b>, donc qu'il <b>existe</b>", "resultat-texte")] },
      ]},
    ],
  },
];
