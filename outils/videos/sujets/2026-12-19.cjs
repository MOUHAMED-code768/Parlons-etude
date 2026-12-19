// Série du 19/12/2026.
const { K, regle, texte, carte, tex, ligne } = require("../aides.cjs");

module.exports = [
  {
    slug: "maths-second-degre",
    post: { title: "Résoudre une équation du second degré", body: "Le discriminant, les trois cas et un exemple corrigé. Un petit défi t'attend à la fin 📐", matiere: "Maths" },
    puce: "MATHS · PREMIÈRE",
    titre: "Le second degré", sous: "le discriminant", apercu: K("\\Delta = b^2 - 4ac"),
    intro: "Résoudre une équation du second degré en une minute, grâce au discriminant.",
    scenes: [
      { titre: "<span>1</span> Le discriminant", temps: [
        { dit: "Une équation du second degré s'écrit a x carré, plus b x, plus c, égale zéro, avec a différent de zéro.", montre: [regle("ax^2 + bx + c = 0 \\quad (a \\neq 0)")] },
        { dit: "On calcule d'abord le discriminant : delta égale b carré moins quatre a c.", montre: [regle("\\Delta = b^2 - 4ac")] },
      ]},
      { titre: "<span>2</span> Les trois cas", temps: [
        { dit: "Si delta est positif, il y a deux solutions : moins b, plus ou moins racine de delta, le tout sur deux a.", montre: [regle("\\Delta > 0 : \\; x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}")] },
        { dit: "Si delta est nul, une seule solution : moins b sur deux a.", montre: [regle("\\Delta = 0 : \\; x_0 = -\\dfrac{b}{2a}")] },
        { dit: "Si delta est négatif, il n'y a aucune solution réelle.", montre: [regle("\\Delta < 0 : \\; \\text{aucune solution}")] },
      ]},
      { titre: "<span>3</span> Un exemple", temps: [
        { dit: "Résolvons x carré, moins cinq x, plus six, égale zéro.", montre: [regle("x^2 - 5x + 6 = 0")] },
        { dit: "Delta égale moins cinq au carré, moins quatre fois six, soit vingt-cinq moins vingt-quatre : un.", montre: [carte("c", "ex", "Exemple"), tex("c", "\\Delta = (-5)^2 - 4 \\times 1 \\times 6 = 1")] },
        { dit: "Delta est positif : x un égale deux, et x deux égale trois.", montre: [tex("c", "x_1 = \\dfrac{5 - 1}{2} = 2 \\qquad x_2 = \\dfrac{5 + 1}{2} = 3", "resultat")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Combien de solutions a l'équation x carré, plus x, plus un, égale zéro ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("x^2 + x + 1 = 0", "quiz-moyen"), texte("Combien de solutions ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : delta égale un moins quatre, soit moins trois. Il est négatif : aucune solution réelle !", montre: [carte("r", "ex", "Réponse"), tex("r", "\\Delta = 1 - 4 = -3 < 0", "resultat"), ligne("r", "<b>Aucune</b> solution réelle")] },
      ]},
    ],
  },
  {
    slug: "physique-loi-ohm",
    post: { title: "La loi d'Ohm : U = R × I", body: "La formule, les unités, le piège des milliampères et un exemple. À toi de jouer à la fin ⚡", matiere: "Physique-Chimie" },
    puce: "PHYSIQUE-CHIMIE · SECONDE",
    titre: "La loi d'Ohm", sous: "U = R × I", apercu: "⚡",
    intro: "La loi d'Ohm en une minute : la formule, les unités, et un exemple de calcul.",
    scenes: [
      { titre: "<span>1</span> La formule", temps: [
        { dit: "Aux bornes d'un conducteur ohmique, la tension est proportionnelle à l'intensité du courant.", montre: [texte("Aux bornes d'un <b>conducteur ohmique</b>, la tension est <b>proportionnelle</b> à l'intensité", "condition grande")] },
        { dit: "C'est la loi d'Ohm : U égale R fois I.", montre: [regle("U = R \\times I")] },
        { dit: "U en volts, R en ohms, et I en ampères.", montre: [texte("U en <b>volts</b> (V) · R en <b>ohms</b> (Ω) · I en <b>ampères</b> (A)", "legende centre")] },
      ]},
      { titre: "<span>2</span> Les formules utiles", temps: [
        { dit: "On en déduit : I égale U sur R, et R égale U sur I.", montre: [regle("I = \\dfrac{U}{R} \\qquad R = \\dfrac{U}{I}")] },
        { dit: "Attention, piège classique : l'intensité doit être en ampères. Deux cents milliampères, c'est zéro virgule deux ampère !", montre: [carte("p", "piege", "⚠️ Piège classique"), tex("p", "200\\ \\text{mA} = 0{,}2\\ \\text{A}")] },
      ]},
      { titre: "<span>3</span> Un exemple", temps: [
        { dit: "Une résistance de cent ohms est traversée par un courant de zéro virgule zéro cinq ampère.", montre: [carte("c", "ex", "Exemple"), tex("c", "R = 100\\ \\Omega \\qquad I = 0{,}05\\ \\text{A}")] },
        { dit: "La tension vaut cent fois zéro virgule zéro cinq, soit cinq volts.", montre: [tex("c", "U = 100 \\times 0{,}05 = 5\\ \\text{V}", "resultat")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! La tension vaut douze volts, et la résistance quatre ohms. Quelle est l'intensité ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("U = 12\\ \\text{V} \\qquad R = 4\\ \\Omega", "quiz-moyen"), texte("I = ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : I égale douze sur quatre, soit trois ampères !", montre: [carte("r", "ex", "Réponse"), tex("r", "I = \\dfrac{12}{4} = 3\\ \\text{A}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "svt-photosynthese",
    post: { title: "La photosynthèse en 1 minute", body: "Où elle a lieu, son bilan et pourquoi elle est vitale. Un quiz t'attend à la fin 🌿", matiere: "SVT" },
    puce: "SVT · SECONDE",
    titre: "La photosynthèse", sous: "en 1 minute", apercu: "🌿",
    intro: "La photosynthèse en une minute : comment les plantes fabriquent leur matière grâce à la lumière.",
    scenes: [
      { titre: "<span>1</span> Où ?", temps: [
        { dit: "La photosynthèse a lieu dans les parties vertes de la plante, surtout les feuilles, au niveau des chloroplastes.", montre: [texte("Dans les <b>chloroplastes</b> des cellules vertes, surtout dans les <b>feuilles</b>", "condition grande")] },
        { dit: "La chlorophylle, un pigment vert, capte l'énergie de la lumière.", montre: [texte("La <b>chlorophylle</b> capte l'énergie lumineuse ☀️", "legende centre")] },
      ]},
      { titre: "<span>2</span> Le bilan", temps: [
        { dit: "La plante absorbe du dioxyde de carbone et de l'eau.", montre: [regle("\\begin{gathered} 6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} \\end{gathered}")] },
        { dit: "Grâce à l'énergie lumineuse, elle fabrique du glucose, et rejette du dioxygène.", montre: [regle("\\begin{gathered} \\downarrow \\ \\text{lumière} \\\\ \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2 \\end{gathered}", "resultat")] },
        { dit: "Les plantes fabriquent leur matière organique à partir de matière minérale : elles sont autotrophes.", montre: [texte("Matière minérale → matière organique : la plante est <b>autotrophe</b>", "memo")] },
      ]},
      { titre: "<span>3</span> Pourquoi c'est vital", temps: [
        { dit: "Le glucose nourrit la plante, et c'est la base de toutes les chaînes alimentaires.", montre: [carte("c", "ex", "À retenir"), ligne("c", "Le <b>glucose</b> : base des chaînes alimentaires")] },
        { dit: "Et le dioxygène rejeté, c'est celui que nous respirons.", montre: [ligne("c", "Le <b>dioxygène</b> : celui que nous respirons")] },
        { dit: "Attention : la nuit, sans lumière, il n'y a pas de photosynthèse. Mais la plante respire toujours, jour et nuit.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "La nuit : pas de photosynthèse, mais la plante <b>respire toujours</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Quel gaz la plante rejette-t-elle pendant la photosynthèse ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Quel gaz est rejeté<br>pendant la photosynthèse ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : le dioxygène !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Le <b>dioxygène</b> (O₂)", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "histoire-independance-senegal",
    post: { title: "L'indépendance du Sénégal : les dates clés", body: "De la Fédération du Mali à Senghor, président : les dates de 1959-1960 à connaître 🇸🇳", matiere: "Histoire-Géo" },
    puce: "HISTOIRE · TERMINALE",
    titre: "L'indépendance", sous: "du Sénégal", apercu: "🇸🇳 1960",
    intro: "L'indépendance du Sénégal en une minute : les dates clés de mille neuf cent cinquante-neuf et mille neuf cent soixante.",
    scenes: [
      { titre: "<span>1</span> La Fédération du Mali", temps: [
        { dit: "En mille neuf cent cinquante-neuf, le Sénégal et le Soudan français s'unissent : c'est la Fédération du Mali.", montre: [carte("c", "sujet", "1959"), ligne("c", "Sénégal + Soudan français<br>= <b>Fédération du Mali</b>")] },
        { dit: "Le Soudan français, c'est l'actuel Mali.", montre: [texte("Soudan français = <b>actuel Mali</b>", "legende centre")] },
      ]},
      { titre: "<span>2</span> Avril et juin 1960", temps: [
        { dit: "Le quatre avril mille neuf cent soixante, les accords de transfert des compétences sont signés avec la France.", montre: [carte("c", "sujet", "4 avril 1960"), ligne("c", "Accords de <b>transfert des compétences</b> avec la France")] },
        { dit: "C'est pour cela que le Sénégal fête son indépendance chaque année, le quatre avril.", montre: [texte("🇸🇳 Fête de l'indépendance : le <b>4 avril</b>", "memo")] },
        { dit: "Puis le vingt juin mille neuf cent soixante, la Fédération du Mali devient indépendante.", montre: [texte("<b>20 juin 1960</b> : indépendance de la Fédération du Mali", "legende centre")] },
      ]},
      { titre: "<span>3</span> Août et septembre 1960", temps: [
        { dit: "Le vingt août mille neuf cent soixante, le Sénégal quitte la Fédération et proclame son indépendance.", montre: [carte("c", "sujet", "20 août 1960"), ligne("c", "Le Sénégal <b>quitte la Fédération</b> et proclame son indépendance")] },
        { dit: "Le cinq septembre, Léopold Sédar Senghor est élu premier président de la République du Sénégal.", montre: [carte("d", "sujet", "5 septembre 1960"), ligne("d", "<b>Léopold Sédar Senghor</b>, premier président")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! À quelle date le Sénégal fête-t-il son indépendance ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Le Sénégal fête son indépendance le…", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : le quatre avril !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Le <b>4 avril</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "anglais-present-perfect-preterit",
    post: { title: "Present perfect ou prétérit ?", body: "Quand utiliser l'un ou l'autre, les mots repères et le piège du « depuis ». Un quiz à la fin 🇬🇧", matiere: "Anglais" },
    puce: "ANGLAIS",
    titre: "Present perfect", sous: "ou prétérit ?", apercu: "🇬🇧",
    intro: "Present perfect ou prétérit ? En une minute, tu sauras lequel choisir.",
    scenes: [
      { titre: "<span>1</span> Le prétérit", temps: [
        { dit: "Le prétérit sert pour une action terminée, à un moment précis du passé.", montre: [texte("Action <b>terminée</b>, à un moment <b>précis</b> du passé", "condition grande")] },
        { dit: "On le repère avec des mots comme hier, l'an dernier, ou il y a.", montre: [texte("<b>yesterday</b> · <b>last</b> year · two days <b>ago</b> · <b>in</b> 2020", "memo")] },
        { dit: "Par exemple : j'ai visité Saint-Louis l'an dernier.", montre: [carte("c", "ex", "Exemple"), ligne("c", "I <u>visited</u> Saint-Louis last year.", "citation")] },
      ]},
      { titre: "<span>2</span> Le present perfect", temps: [
        { dit: "Le present perfect relie le passé au présent. Il se forme avec have ou has, plus le participe passé.", montre: [texte("<b>have / has</b> + participe passé", "condition grande")] },
        { dit: "On l'utilise pour une action qui dure encore, avec for pour une durée, et since pour un point de départ.", montre: [texte("<b>for</b> + durée · <b>since</b> + point de départ", "memo")] },
        { dit: "Par exemple : j'habite à Dakar depuis deux mille quinze.", montre: [carte("c", "ex", "Exemple"), ligne("c", "I <u>have lived</u> in Dakar since 2015.", "citation")] },
      ]},
      { titre: "<span>3</span> Le piège du « depuis »", temps: [
        { dit: "Attention : en français, on dit j'habite, au présent. Mais en anglais, on ne met pas le présent : on met le present perfect !", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "✗ I live in Dakar since 2015."), ligne("p", "✓ I <b>have lived</b> in Dakar since 2015.")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Hier, j'ai vu ce film. Prétérit ou present perfect ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("« I ___ (see) this film yesterday. »", "quiz-texte"), texte("Prétérit ou present perfect ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : le prétérit, à cause du mot hier, un moment précis et terminé.", montre: [carte("r", "ex", "Réponse"), ligne("r", "I <b>saw</b> this film yesterday.", "resultat-texte")] },
      ]},
    ],
  },
];
