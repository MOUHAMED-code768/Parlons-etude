// Série du 23/12/2026.
const { K, regle, texte, carte, tex, ligne } = require("../aides.cjs");

module.exports = [
  {
    slug: "maths-relation-de-chasles",
    post: { title: "La relation de Chasles en 1 minute", body: "Additionner des vecteurs en enchaînant les lettres, un exemple et le piège à éviter. Exercice à la fin ! 📐", matiere: "Maths" },
    puce: "MATHS · SECONDE",
    titre: "La relation de Chasles", sous: "les vecteurs", apercu: K("\\vec{AB}+\\vec{BC}=\\vec{AC}"),
    intro: "La relation de Chasles en une minute : la règle pour additionner des vecteurs.",
    scenes: [
      { titre: "<span>1</span> La règle", temps: [
        { dit: "Pour trois points A, B et C, vecteur A B plus vecteur B C égale vecteur A C.", montre: [regle("\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}")] },
        { dit: "La lettre du milieu, B, doit être la même : la fin du premier vecteur est le début du second.", montre: [texte("La fin du 1<sup>er</sup> = le <b>début</b> du 2<sup>e</sup>", "condition grande")] },
      ]},
      { titre: "<span>2</span> Un exemple", temps: [
        { dit: "Simplifions vecteur A B, plus vecteur B C, plus vecteur C D.", montre: [carte("c", "ex", "Exemple"), tex("c", "\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD}")] },
        { dit: "Les lettres s'enchaînent : on obtient vecteur A D.", montre: [tex("c", "= \\overrightarrow{AD}", "resultat")] },
      ]},
      { titre: "<span>3</span> Le piège", temps: [
        { dit: "Attention : vecteur A B plus vecteur C D ne se simplifie pas, car les lettres ne s'enchaînent pas.", montre: [carte("p", "piege", "⚠️ Piège classique"), tex("p", "\\overrightarrow{AB} + \\overrightarrow{CD} \\neq \\overrightarrow{AD}")] },
        { dit: "À retenir : vecteur A B plus vecteur B A égale le vecteur nul.", montre: [regle("\\overrightarrow{AB} + \\overrightarrow{BA} = \\vec{0}")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Simplifie vecteur A C plus vecteur C B.", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Simplifie", "sous-titre"), regle("\\overrightarrow{AC} + \\overrightarrow{CB}", "quiz")] },
        { compte: 3 },
        { dit: "Réponse : vecteur A B !", montre: [carte("r", "ex", "Réponse"), tex("r", "\\overrightarrow{AC} + \\overrightarrow{CB} = \\overrightarrow{AB}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "physique-poids-et-masse",
    post: { title: "Poids et masse : ne plus les confondre", body: "P = m × g, les unités, un exemple et ce qui change sur la Lune. Petit calcul à la fin ⚡", matiere: "Physique-Chimie" },
    puce: "PHYSIQUE-CHIMIE · SECONDE",
    titre: "Poids et masse", sous: "P = m × g", apercu: K("P = m\\,g"),
    intro: "Poids et masse en une minute : la formule, les unités, et la différence entre les deux.",
    scenes: [
      { titre: "<span>1</span> La formule", temps: [
        { dit: "Le poids est la force d'attraction exercée par la Terre sur un objet.", montre: [texte("Le poids = une <b>force</b> d'attraction de la Terre", "condition grande")] },
        { dit: "P égale m fois g.", montre: [regle("P = m \\times g")] },
        { dit: "P en newtons, m en kilogrammes. Sur Terre, g vaut environ neuf virgule huit newtons par kilogramme.", montre: [texte("P en <b>N</b> · m en <b>kg</b> · g ≈ <b>9,8 N/kg</b>", "condition")] },
      ]},
      { titre: "<span>2</span> Un exemple", temps: [
        { dit: "Un élève a une masse de soixante kilogrammes.", montre: [carte("c", "ex", "Exemple"), tex("c", "m = 60\\ \\text{kg}")] },
        { dit: "Son poids vaut soixante fois neuf virgule huit, soit cinq cent quatre-vingt-huit newtons.", montre: [tex("c", "P = 60 \\times 9{,}8 = 588\\ \\text{N}", "resultat")] },
      ]},
      { titre: "<span>3</span> Le piège", temps: [
        { dit: "Attention : la masse ne change pas d'un lieu à l'autre, mais le poids, si. Sur la Lune, g vaut environ un virgule six newton par kilogramme.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "Masse : <b>la même</b> partout"), ligne("p", "Poids : <b>plus faible</b> sur la Lune (g ≈ 1,6 N/kg)")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Quel est le poids sur Terre d'un sac de deux kilogrammes ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("m = 2\\ \\text{kg} \\quad g = 9{,}8\\ \\text{N/kg}", "quiz-moyen"), texte("P = ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : deux fois neuf virgule huit, égale dix-neuf virgule six newtons !", montre: [carte("r", "ex", "Réponse"), tex("r", "P = 2 \\times 9{,}8 = 19{,}6\\ \\text{N}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "svt-vaccination",
    post: { title: "Comment un vaccin nous protège", body: "Antigène, anticorps et cellules mémoire : le principe de la vaccination expliqué simplement. Une question t'attend à la fin 💉", matiere: "SVT" },
    puce: "SVT",
    titre: "La vaccination", sous: "comment ça protège", apercu: "💉",
    intro: "La vaccination en une minute : comment un vaccin apprend à notre corps à se défendre.",
    scenes: [
      { titre: "<span>1</span> Le principe", temps: [
        { dit: "Un vaccin contient un microbe tué ou affaibli, ou seulement un morceau de ce microbe : un antigène.", montre: [texte("Un microbe <b>inoffensif</b>, ou un morceau : un <b>antigène</b>", "condition grande")] },
        { dit: "Il ne rend pas malade, mais le système immunitaire le reconnaît comme étranger.", montre: [texte("Pas de maladie, mais le corps <b>réagit</b>", "condition")] },
      ]},
      { titre: "<span>2</span> La réponse du corps", temps: [
        { dit: "Le corps fabrique des anticorps contre cet antigène.", montre: [carte("c", "ex", "1ʳᵉ rencontre"), ligne("c", "Production d'<b>anticorps</b>")] },
        { dit: "Surtout, il garde des cellules mémoire, qui se souviennent de ce microbe.", montre: [ligne("c", "Des <b>cellules mémoire</b> sont conservées")] },
      ]},
      { titre: "<span>3</span> Le jour où le vrai microbe arrive", temps: [
        { dit: "Si le vrai microbe arrive plus tard, les cellules mémoire réagissent plus vite et plus fort. Le microbe est éliminé avant de nous rendre malade.", montre: [carte("d", "ex", "2ᵉ rencontre"), ligne("d", "Réponse <b>plus rapide</b> et <b>plus forte</b>")] },
        { dit: "À retenir : un vaccin prépare la mémoire immunitaire.", montre: [texte("Un vaccin = une <b>mémoire</b> immunitaire", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Quelles cellules permettent au corps de réagir plus vite après un vaccin ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Quelles cellules permettent<br>de réagir plus vite ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : les cellules mémoire !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Les <b>cellules mémoire</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "philo-plan-dialectique",
    post: { title: "Le plan dialectique en philo", body: "Thèse, antithèse, synthèse : construire son développement, et l'erreur à éviter. Question à la fin ✍️", matiere: "Philo" },
    puce: "PHILOSOPHIE · TERMINALE",
    titre: "Le plan dialectique", sous: "thèse, antithèse, synthèse", apercu: "⚖️",
    intro: "Le plan dialectique en une minute : trois parties pour construire ta dissertation.",
    scenes: [
      { titre: "<span>1</span> La thèse", temps: [
        { dit: "Première partie, la thèse : tu défends une première réponse à la question, avec des arguments et des exemples.", montre: [carte("a", "ex", "I · La thèse"), ligne("a", "Une <b>première réponse</b>, argumentée")] },
      ]},
      { titre: "<span>2</span> L'antithèse", temps: [
        { dit: "Deuxième partie, l'antithèse : tu montres les limites de cette réponse et tu examines le point de vue opposé.", montre: [carte("b", "ex", "II · L'antithèse"), ligne("b", "Les <b>limites</b> de la thèse, l'autre point de vue")] },
      ]},
      { titre: "<span>3</span> La synthèse", temps: [
        { dit: "Troisième partie, la synthèse : tu dépasses l'opposition, souvent en précisant un sens nouveau de la question.", montre: [carte("c", "ex", "III · La synthèse"), ligne("c", "<b>Dépasser</b> l'opposition")] },
        { dit: "Piège : la synthèse n'est ni un résumé, ni un compromis du genre un peu oui, un peu non.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "Ni un <b>résumé</b>, ni un <b>« un peu des deux »</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Dans quelle partie examine-t-on les limites de la première réponse ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Dans quelle partie examine-t-on<br>les limites de la thèse ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : dans l'antithèse, la deuxième partie !", montre: [carte("r", "ex", "Réponse"), ligne("r", "L'<b>antithèse</b> (II)", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "francais-discours-indirect",
    post: { title: "Passer du discours direct au discours indirect", body: "Pronoms, temps et indicateurs de temps : ce qui change, avec un exemple. Exercice à la fin ✍️", matiere: "Français" },
    puce: "FRANÇAIS",
    titre: "Discours direct et indirect", sous: "ce qui change", apercu: "💬",
    intro: "Le discours indirect en une minute : comment rapporter les paroles de quelqu'un.",
    scenes: [
      { titre: "<span>1</span> Direct ou indirect ?", temps: [
        { dit: "Au discours direct, on cite les paroles exactes, entre guillemets.", montre: [carte("a", "ex", "Discours direct"), ligne("a", "Il a dit : « <b>Je viendrai demain.</b> »")] },
        { dit: "Au discours indirect, on les rapporte dans une proposition introduite par que.", montre: [carte("b", "ex", "Discours indirect"), ligne("b", "Il a dit <b>qu'il viendrait le lendemain</b>.")] },
      ]},
      { titre: "<span>2</span> Ce qui change", temps: [
        { dit: "Les pronoms changent : je devient il.", montre: [texte("Les <b>pronoms</b> : je → il", "condition grande")] },
        { dit: "Si le verbe introducteur est au passé, les temps changent : le futur devient le conditionnel.", montre: [texte("Les <b>temps</b> : futur → conditionnel", "condition grande")] },
        { dit: "Et les indicateurs de temps aussi : demain devient le lendemain.", montre: [texte("Les <b>repères</b> : demain → le lendemain", "condition grande")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "À retenir : au discours indirect, plus de guillemets ni de deux-points.", montre: [texte("Plus de <b>guillemets</b> ni de <b>deux-points</b>", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Mets au discours indirect : Elle a dit : je suis fatiguée.", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Elle a dit : « Je suis fatiguée. »<br>→ discours indirect ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : Elle a dit qu'elle était fatiguée !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Elle a dit <b>qu'elle était fatiguée</b>.", "resultat-texte")] },
      ]},
    ],
  },
];
