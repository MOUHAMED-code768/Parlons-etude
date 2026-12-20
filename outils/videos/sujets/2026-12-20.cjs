// Série du 20/12/2026.
const { K, regle, texte, carte, tex, ligne } = require("../aides.cjs");

module.exports = [
  {
    slug: "maths-identites-remarquables",
    post: { title: "Les identités remarquables en 1 minute", body: "Les 3 formules à connaître par cœur, un exemple et le piège à éviter. Exercice à la fin ! 📐", matiere: "Maths" },
    puce: "MATHS · SECONDE",
    titre: "Identités remarquables", sous: "les 3 formules", apercu: K("(a+b)^2"),
    intro: "Les identités remarquables en une minute : trois formules à connaître par cœur.",
    scenes: [
      { titre: "<span>1</span> Les trois formules", temps: [
        { dit: "a plus b, au carré, égale a carré, plus deux a b, plus b carré.", montre: [regle("(a+b)^2 = a^2 + 2ab + b^2")] },
        { dit: "a moins b, au carré, égale a carré, moins deux a b, plus b carré.", montre: [regle("(a-b)^2 = a^2 - 2ab + b^2")] },
        { dit: "Et a plus b, fois a moins b, égale a carré moins b carré.", montre: [regle("(a+b)(a-b) = a^2 - b^2")] },
      ]},
      { titre: "<span>2</span> Un exemple", temps: [
        { dit: "Développons x plus trois, au carré.", montre: [regle("(x+3)^2")] },
        { dit: "Ici, a égale x et b égale trois.", montre: [carte("c", "ex", "Exemple"), tex("c", "x^2 + 2 \\times x \\times 3 + 3^2")] },
        { dit: "On obtient x carré, plus six x, plus neuf.", montre: [tex("c", "(x+3)^2 = x^2 + 6x + 9", "resultat")] },
      ]},
      { titre: "<span>3</span> Le piège", temps: [
        { dit: "Attention : a plus b au carré n'est pas égal à a carré plus b carré. N'oublie jamais le double produit !", montre: [carte("p", "piege", "⚠️ Piège classique"), tex("p", "(a+b)^2 \\neq a^2 + b^2")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Développe x moins cinq, au carré.", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Développe", "sous-titre"), regle("(x-5)^2", "quiz")] },
        { compte: 3 },
        { dit: "Réponse : x carré, moins dix x, plus vingt-cinq !", montre: [carte("r", "ex", "Réponse"), tex("r", "x^2 - 10x + 25", "resultat")] },
      ]},
    ],
  },
  {
    slug: "physique-energie-cinetique",
    post: { title: "L'énergie cinétique : la formule et les unités", body: "Ec = ½ m v² : un exemple avec une voiture, et pourquoi la vitesse compte autant. Petit calcul à la fin ⚡", matiere: "Physique-Chimie" },
    puce: "PHYSIQUE-CHIMIE",
    titre: "L'énergie cinétique", sous: "la formule et les unités", apercu: K("E_c = \\tfrac{1}{2}mv^2"),
    intro: "L'énergie cinétique en une minute : la formule, les unités, et un exemple.",
    scenes: [
      { titre: "<span>1</span> La formule", temps: [
        { dit: "L'énergie cinétique, c'est l'énergie que possède un corps parce qu'il est en mouvement.", montre: [texte("L'énergie d'un corps <b>en mouvement</b>", "condition grande")] },
        { dit: "E c égale un demi, fois m, fois v au carré.", montre: [regle("E_c = \\dfrac{1}{2}\\, m\\, v^2")] },
        { dit: "E c en joules, la masse en kilogrammes, la vitesse en mètres par seconde.", montre: [texte("E<sub>c</sub> en <b>J</b> · m en <b>kg</b> · v en <b>m/s</b>", "condition")] },
      ]},
      { titre: "<span>2</span> Un exemple", temps: [
        { dit: "Une voiture de mille kilogrammes roule à vingt mètres par seconde, soit soixante-douze kilomètres par heure.", montre: [carte("c", "ex", "Exemple"), tex("c", "m = 1000\\ \\text{kg} \\quad v = 20\\ \\text{m/s}")] },
        { dit: "E c égale un demi, fois mille, fois vingt au carré.", montre: [tex("c", "E_c = \\tfrac{1}{2} \\times 1000 \\times 20^2")] },
        { dit: "Soit deux cent mille joules.", montre: [tex("c", "E_c = 200\\,000\\ \\text{J}", "resultat")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "La vitesse est au carré : si elle double, l'énergie cinétique est multipliée par quatre.", montre: [texte("v × 2 → E<sub>c</sub> × <b>4</b>", "memo")] },
        { dit: "Piège : pense à convertir les kilomètres par heure en mètres par seconde. On divise par trois virgule six.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "km/h → m/s : on divise par <b>3,6</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Une balle de deux kilogrammes roule à trois mètres par seconde. Quelle est son énergie cinétique ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("m = 2\\ \\text{kg} \\quad v = 3\\ \\text{m/s}", "quiz-moyen"), texte("E<sub>c</sub> = ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : un demi, fois deux, fois neuf, égale neuf joules !", montre: [carte("r", "ex", "Réponse"), tex("r", "E_c = \\tfrac{1}{2} \\times 2 \\times 3^2 = 9\\ \\text{J}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "svt-photosynthese",
    post: { title: "La photosynthèse expliquée simplement", body: "Où elle se fait, ce qu'il faut, ce qu'elle produit, et l'équation bilan. Une question t'attend à la fin 🌿", matiere: "SVT" },
    puce: "SVT",
    titre: "La photosynthèse", sous: "expliquée simplement", apercu: "🌿",
    intro: "La photosynthèse en une minute : comment une plante fabrique sa matière grâce à la lumière.",
    scenes: [
      { titre: "<span>1</span> Où ?", temps: [
        { dit: "La photosynthèse se fait dans les parties vertes de la plante, surtout les feuilles.", montre: [texte("Dans les parties <b>vertes</b>, surtout les <b>feuilles</b>", "condition grande")] },
        { dit: "Plus précisément, dans les chloroplastes, qui contiennent la chlorophylle.", montre: [texte("Dans les <b>chloroplastes</b>, qui contiennent la <b>chlorophylle</b>", "condition")] },
      ]},
      { titre: "<span>2</span> Ce qu'il faut, ce qu'elle produit", temps: [
        { dit: "La plante utilise l'énergie de la lumière, le dioxyde de carbone de l'air, et l'eau puisée par les racines.", montre: [carte("c", "ex", "Ce qu'il faut"), ligne("c", "☀️ <b>lumière</b> · CO₂ de l'air · eau du sol")] },
        { dit: "Elle fabrique du glucose, une matière organique, et elle rejette du dioxygène.", montre: [carte("d", "ex", "Ce qu'elle produit"), ligne("d", "<b>glucose</b> (matière organique) + <b>dioxygène</b> rejeté")] },
      ]},
      { titre: "<span>3</span> L'équation bilan", temps: [
        { dit: "Six C O deux, plus six H deux O, donnent, grâce à la lumière, un glucose et six O deux.", montre: [regle("\\begin{gathered} 6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} \\\\ \\downarrow \\ \\small\\text{lumière} \\\\ \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2 \\end{gathered}")] },
        { dit: "À retenir : sans lumière, pas de photosynthèse.", montre: [texte("Pas de lumière → <b>pas de photosynthèse</b>", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Quel gaz la plante rejette-t-elle pendant la photosynthèse ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Quel gaz est rejeté<br>pendant la photosynthèse ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : le dioxygène, O deux !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Le <b>dioxygène</b> (O₂)", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "histoire-independance-senegal",
    post: { title: "L'indépendance du Sénégal en 3 dates", body: "4 avril, 20 août, 5 septembre 1960 : ce qui s'est passé à chaque date. Quiz à la fin 🇸🇳", matiere: "Histoire-Géo" },
    puce: "HISTOIRE",
    titre: "L'indépendance du Sénégal", sous: "en 3 dates", apercu: "🇸🇳",
    intro: "L'indépendance du Sénégal en trois dates, toutes en mille neuf cent soixante.",
    scenes: [
      { titre: "Le contexte", temps: [
        { dit: "En mille neuf cent cinquante-neuf, le Sénégal et le Soudan français, l'actuel Mali, s'unissent dans la Fédération du Mali.", montre: [carte("c", "sujet", "1959"), ligne("c", "Sénégal + Soudan français → <b>Fédération du Mali</b>")] },
      ]},
      { titre: "<span>1</span> Le 4 avril 1960", temps: [
        { dit: "Le quatre avril mille neuf cent soixante, à Paris, sont signés les accords de transfert des compétences avec la France.", montre: [texte("<b>4 avril 1960</b>", "grand-titre petit"), texte("Accords de transfert des compétences, signés à Paris", "condition")] },
        { dit: "C'est cette date que le Sénégal fête chaque année, pour sa fête de l'indépendance.", montre: [texte("La <b>fête de l'indépendance</b>, chaque 4 avril", "memo")] },
      ]},
      { titre: "<span>2</span> Le 20 août 1960", temps: [
        { dit: "La Fédération du Mali devient indépendante le vingt juin mille neuf cent soixante. Mais elle éclate vite.", montre: [texte("20 juin 1960 : la Fédération du Mali est indépendante", "condition")] },
        { dit: "Le vingt août mille neuf cent soixante, le Sénégal se retire de la Fédération et proclame son indépendance.", montre: [texte("<b>20 août 1960</b>", "grand-titre petit"), texte("Le Sénégal quitte la Fédération et proclame son indépendance", "condition")] },
      ]},
      { titre: "<span>3</span> Le 5 septembre 1960", temps: [
        { dit: "Le cinq septembre mille neuf cent soixante, Léopold Sédar Senghor est élu premier président de la République du Sénégal.", montre: [texte("<b>5 septembre 1960</b>", "grand-titre petit"), texte("<b>Léopold Sédar Senghor</b>, premier président", "condition")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Pourquoi le Sénégal fête-t-il son indépendance le quatre avril ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Pourquoi la fête de l'indépendance<br>a-t-elle lieu le 4 avril ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : parce que le quatre avril mille neuf cent soixante, les accords de transfert des compétences ont été signés avec la France.", montre: [carte("r", "ex", "Réponse"), ligne("r", "Signature des <b>accords de transfert des compétences</b> le 4 avril 1960", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "francais-connecteurs-logiques",
    post: { title: "Les connecteurs logiques pour bien argumenter", body: "Addition, opposition, cause, conséquence : les mots qui structurent ta dissertation ou ton commentaire ✍️", matiere: "Français" },
    puce: "FRANÇAIS",
    titre: "Les connecteurs logiques", sous: "pour bien argumenter", apercu: "✍️",
    intro: "Les connecteurs logiques en une minute : les petits mots qui rendent ton argumentation claire.",
    scenes: [
      { titre: "<span>1</span> Ajouter, opposer", temps: [
        { dit: "Pour ajouter une idée : de plus, en outre, par ailleurs.", montre: [carte("a", "ex", "Addition"), ligne("a", "<b>de plus</b> · <b>en outre</b> · <b>par ailleurs</b>")] },
        { dit: "Pour opposer deux idées : mais, cependant, pourtant, en revanche.", montre: [carte("o", "ex", "Opposition"), ligne("o", "<b>mais</b> · <b>cependant</b> · <b>pourtant</b> · <b>en revanche</b>")] },
      ]},
      { titre: "<span>2</span> La cause et la conséquence", temps: [
        { dit: "Pour donner une cause : car, parce que, en effet.", montre: [carte("c", "ex", "Cause"), ligne("c", "<b>car</b> · <b>parce que</b> · <b>en effet</b>")] },
        { dit: "Pour annoncer une conséquence : donc, ainsi, c'est pourquoi.", montre: [carte("q", "ex", "Conséquence"), ligne("q", "<b>donc</b> · <b>ainsi</b> · <b>c'est pourquoi</b>")] },
      ]},
      { titre: "<span>3</span> Le piège", temps: [
        { dit: "Ne confonds pas car et donc. Car introduit la cause, donc introduit la conséquence.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "Il est fatigué <b>car</b> il a veillé. → cause"), ligne("p", "Il a veillé, <b>donc</b> il est fatigué. → conséquence")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Il pleut. Je prends mon parapluie. Quel connecteur mettre entre les deux : car, ou donc ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Il pleut, ___ je prends mon parapluie.<br><b>car</b> ou <b>donc</b> ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : donc, car prendre son parapluie est la conséquence de la pluie !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Il pleut, <b>donc</b> je prends mon parapluie.", "resultat-texte")] },
      ]},
    ],
  },
];
