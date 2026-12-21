// Série du 21/12/2026.
const { K, regle, texte, carte, tex, ligne } = require("../aides.cjs");

module.exports = [
  {
    slug: "maths-suites-arithmetiques",
    post: { title: "Les suites arithmétiques en 1 minute", body: "La définition, la formule du terme général et le piège du premier terme. Exercice à la fin ! 📐", matiere: "Maths" },
    puce: "MATHS · PREMIÈRE",
    titre: "Suites arithmétiques", sous: "l'essentiel", apercu: K("u_{n+1} = u_n + r"),
    intro: "Les suites arithmétiques en une minute : la définition, la formule, et le piège à éviter.",
    scenes: [
      { titre: "<span>1</span> La définition", temps: [
        { dit: "Une suite est arithmétique quand on passe d'un terme au suivant en ajoutant toujours le même nombre r.", montre: [texte("On ajoute toujours <b>le même nombre r</b>", "condition grande")] },
        { dit: "u n plus un égale u n plus r. Le nombre r s'appelle la raison.", montre: [regle("u_{n+1} = u_n + r")] },
      ]},
      { titre: "<span>2</span> Le terme général", temps: [
        { dit: "Si la suite commence à u zéro, alors u n égale u zéro plus n fois r.", montre: [regle("u_n = u_0 + n\\,r")] },
        { dit: "Exemple : u zéro égale trois et la raison égale quatre.", montre: [carte("c", "ex", "Exemple"), tex("c", "u_0 = 3 \\quad r = 4")] },
        { dit: "Alors u dix égale trois plus dix fois quatre, soit quarante-trois.", montre: [tex("c", "u_{10} = 3 + 10 \\times 4 = 43", "resultat")] },
      ]},
      { titre: "<span>3</span> Le piège", temps: [
        { dit: "Attention : si la suite commence à u un, la formule devient u n égale u un plus n moins un, fois r.", montre: [carte("p", "piege", "⚠️ Piège classique"), tex("p", "u_n = u_1 + (n-1)\\,r")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! u zéro égale cinq et la raison égale moins deux. Combien vaut u sept ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("u_0 = 5 \\quad r = -2", "quiz-moyen"), texte("u<sub>7</sub> = ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : cinq plus sept fois moins deux, égale moins neuf !", montre: [carte("r", "ex", "Réponse"), tex("r", "u_7 = 5 + 7 \\times (-2) = -9", "resultat")] },
      ]},
    ],
  },
  {
    slug: "physique-loi-d-ohm",
    post: { title: "La loi d'Ohm : U = R × I", body: "La formule, les unités, un exemple et le piège des milliampères. Petit calcul à la fin ⚡", matiere: "Physique-Chimie" },
    puce: "PHYSIQUE-CHIMIE · SECONDE",
    titre: "La loi d'Ohm", sous: "la formule et les unités", apercu: K("U = R\\,I"),
    intro: "La loi d'Ohm en une minute : la formule, les unités, et un exemple.",
    scenes: [
      { titre: "<span>1</span> La formule", temps: [
        { dit: "Pour un conducteur ohmique, la tension à ses bornes est proportionnelle à l'intensité du courant qui le traverse.", montre: [texte("Pour un <b>conducteur ohmique</b>", "condition grande")] },
        { dit: "U égale R fois I.", montre: [regle("U = R \\times I")] },
        { dit: "U en volts, R en ohms, I en ampères.", montre: [texte("U en <b>V</b> · R en <b>Ω</b> · I en <b>A</b>", "condition")] },
      ]},
      { titre: "<span>2</span> Un exemple", temps: [
        { dit: "Une résistance de cent ohms est traversée par un courant de zéro virgule zéro cinq ampère.", montre: [carte("c", "ex", "Exemple"), tex("c", "R = 100\\ \\Omega \\quad I = 0{,}05\\ \\text{A}")] },
        { dit: "U égale cent fois zéro virgule zéro cinq, soit cinq volts.", montre: [tex("c", "U = 100 \\times 0{,}05 = 5\\ \\text{V}", "resultat")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "Pour trouver l'intensité, on divise : I égale U sur R.", montre: [regle("I = \\dfrac{U}{R}")] },
        { dit: "Piège : l'intensité doit être en ampères. Cinquante milliampères, c'est zéro virgule zéro cinq ampère.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "50 mA = <b>0,05 A</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Une résistance de soixante ohms est soumise à une tension de douze volts. Quelle est l'intensité ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("R = 60\\ \\Omega \\quad U = 12\\ \\text{V}", "quiz-moyen"), texte("I = ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : douze divisé par soixante, égale zéro virgule deux ampère !", montre: [carte("r", "ex", "Réponse"), tex("r", "I = \\dfrac{12}{60} = 0{,}2\\ \\text{A}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "svt-respiration-cellulaire",
    post: { title: "La respiration cellulaire expliquée simplement", body: "Où elle se fait, ce qu'elle consomme, ce qu'elle produit, et l'équation bilan. Une question t'attend à la fin 🫁", matiere: "SVT" },
    puce: "SVT",
    titre: "La respiration cellulaire", sous: "expliquée simplement", apercu: "🫁",
    intro: "La respiration cellulaire en une minute : comment nos cellules tirent l'énergie du glucose.",
    scenes: [
      { titre: "<span>1</span> Où ?", temps: [
        { dit: "La respiration cellulaire se fait dans les cellules, surtout dans de petits organites : les mitochondries.", montre: [texte("Dans les cellules, surtout dans les <b>mitochondries</b>", "condition grande")] },
      ]},
      { titre: "<span>2</span> Ce qu'elle consomme, ce qu'elle produit", temps: [
        { dit: "La cellule consomme du glucose et du dioxygène.", montre: [carte("c", "ex", "Ce qu'elle consomme"), ligne("c", "<b>glucose</b> + <b>dioxygène</b> (O₂)")] },
        { dit: "Elle produit de l'énergie utilisable, et rejette du dioxyde de carbone et de l'eau.", montre: [carte("d", "ex", "Ce qu'elle produit"), ligne("d", "<b>énergie</b> + CO₂ + eau")] },
      ]},
      { titre: "<span>3</span> L'équation bilan", temps: [
        { dit: "Un glucose, plus six O deux, donnent six C O deux, plus six H deux O, et de l'énergie.", montre: [regle("\\begin{gathered} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2 \\\\ \\downarrow \\\\ 6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} + \\text{énergie} \\end{gathered}")] },
        { dit: "À retenir : c'est le bilan inverse de la photosynthèse.", montre: [texte("Le bilan <b>inverse</b> de la photosynthèse", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Les plantes respirent-elles aussi la nuit ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Les plantes respirent-elles<br>aussi la nuit ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : oui ! Les plantes respirent le jour et la nuit. La nuit, elles ne font simplement plus la photosynthèse.", montre: [carte("r", "ex", "Réponse"), ligne("r", "<b>Oui</b>, le jour et la nuit", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "geo-latitude-longitude",
    post: { title: "Latitude et longitude : se repérer sur la Terre", body: "L'équateur, le méridien de Greenwich, et les coordonnées de Dakar. Quiz à la fin 🌍", matiere: "Histoire-Géo" },
    puce: "GÉOGRAPHIE · SECONDE",
    titre: "Latitude et longitude", sous: "se repérer sur la Terre", apercu: "🌍",
    intro: "Latitude et longitude en une minute : comment donner la position exacte d'un lieu sur la Terre.",
    scenes: [
      { titre: "<span>1</span> La latitude", temps: [
        { dit: "La latitude indique si un lieu est au nord ou au sud de l'équateur.", montre: [carte("a", "ex", "Latitude"), ligne("a", "Nord ou Sud de l'<b>équateur</b>")] },
        { dit: "Elle va de zéro degré, sur l'équateur, à quatre-vingt-dix degrés, aux pôles.", montre: [ligne("a", "de <b>0°</b> (équateur) à <b>90°</b> (pôles)")] },
      ]},
      { titre: "<span>2</span> La longitude", temps: [
        { dit: "La longitude indique si un lieu est à l'est ou à l'ouest du méridien de Greenwich.", montre: [carte("o", "ex", "Longitude"), ligne("o", "Est ou Ouest du <b>méridien de Greenwich</b>")] },
        { dit: "Elle va de zéro à cent quatre-vingts degrés.", montre: [ligne("o", "de <b>0°</b> à <b>180°</b>")] },
      ]},
      { titre: "<span>3</span> Un exemple : Dakar", temps: [
        { dit: "Dakar se trouve à environ quatorze degrés de latitude nord, et dix-sept degrés de longitude ouest.", montre: [texte("<b>Dakar</b>", "grand-titre petit"), texte("≈ 14° N · 17° O", "condition grande")] },
        { dit: "À retenir : on donne toujours la latitude d'abord, puis la longitude.", montre: [texte("D'abord la <b>latitude</b>, puis la <b>longitude</b>", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Un lieu a une latitude de zéro degré. Où se trouve-t-il ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Latitude 0°<br>Où se trouve ce lieu ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : sur l'équateur !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Sur l'<b>équateur</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "philo-conclusion",
    post: { title: "Réussir la conclusion de la dissertation", body: "Les 3 étapes d'une bonne conclusion de philo, et l'erreur à ne pas faire. Question à la fin ✍️", matiere: "Philo" },
    puce: "PHILOSOPHIE · TERMINALE",
    titre: "La conclusion", sous: "de la dissertation", apercu: "✍️",
    intro: "La conclusion de la dissertation de philosophie en une minute : trois étapes, et une erreur à éviter.",
    scenes: [
      { titre: "<span>1</span> Le bilan", temps: [
        { dit: "D'abord, fais le bilan : rappelle en quelques phrases le chemin suivi dans ton développement.", montre: [carte("a", "ex", "Étape 1 · Le bilan"), ligne("a", "Rappeler le <b>chemin parcouru</b>, partie par partie")] },
      ]},
      { titre: "<span>2</span> La réponse", temps: [
        { dit: "Ensuite, réponds clairement au problème posé en introduction. C'est l'étape indispensable.", montre: [carte("b", "ex", "Étape 2 · La réponse"), ligne("b", "Répondre <b>clairement</b> au problème posé")] },
      ]},
      { titre: "<span>3</span> L'ouverture", temps: [
        { dit: "Enfin, tu peux ouvrir sur une question voisine. Cette étape est facultative : mieux vaut pas d'ouverture qu'une ouverture hors sujet.", montre: [carte("c", "ex", "Étape 3 · L'ouverture"), ligne("c", "Une question <b>voisine</b>, facultative")] },
        { dit: "Piège : n'apporte jamais un nouvel argument dans la conclusion.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "Pas de <b>nouvel argument</b> dans la conclusion")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Quelle est l'étape indispensable de la conclusion ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Quelle étape de la conclusion<br>est indispensable ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : répondre clairement au problème posé en introduction !", montre: [carte("r", "ex", "Réponse"), ligne("r", "<b>Répondre</b> au problème posé", "resultat-texte")] },
      ]},
    ],
  },
];
