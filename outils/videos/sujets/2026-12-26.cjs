// Série du 26/12/2026.
const { K, regle, texte, carte, tex, ligne } = require("../aides.cjs");

module.exports = [
  {
    slug: "maths-pourcentages",
    post: { title: "Les pourcentages : hausse et baisse en 1 minute", body: "Le coefficient multiplicateur, une hausse, une baisse et le piège des pourcentages successifs. Exercice à la fin ! 📐", matiere: "Maths" },
    puce: "MATHS · SECONDE",
    titre: "Les pourcentages", sous: "hausse et baisse", apercu: K("\\times\\left(1 + \\dfrac{t}{100}\\right)"),
    intro: "Les pourcentages en une minute : comment calculer une hausse ou une baisse.",
    scenes: [
      { titre: "<span>1</span> Le coefficient", temps: [
        { dit: "Augmenter de t pour cent, c'est multiplier par un plus t sur cent.", montre: [regle("+t\\% \\;\\rightarrow\\; \\times\\left(1 + \\dfrac{t}{100}\\right)")] },
        { dit: "Baisser de t pour cent, c'est multiplier par un moins t sur cent.", montre: [regle("-t\\% \\;\\rightarrow\\; \\times\\left(1 - \\dfrac{t}{100}\\right)")] },
      ]},
      { titre: "<span>2</span> Un exemple", temps: [
        { dit: "Un article coûte dix mille francs. Son prix augmente de vingt pour cent.", montre: [carte("c", "ex", "Exemple"), ligne("c", "10 000 F, puis <b>+20 %</b>")] },
        { dit: "On multiplie par un virgule deux : le nouveau prix est douze mille francs.", montre: [tex("c", "10\\,000 \\times 1{,}2 = 12\\,000\\ \\text{F}", "resultat")] },
      ]},
      { titre: "<span>3</span> Le piège", temps: [
        { dit: "Attention : une hausse de dix pour cent suivie d'une baisse de dix pour cent ne ramène pas au prix de départ.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "+10 % puis −10 % ≠ 0 %")] },
        { dit: "Un virgule un fois zéro virgule neuf égale zéro virgule quatre-vingt-dix-neuf : c'est une baisse de un pour cent.", montre: [tex("p", "1{,}1 \\times 0{,}9 = 0{,}99"), ligne("p", "soit une <b>baisse de 1 %</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Un téléphone coûte cinquante mille francs. Il est soldé à moins trente pour cent. Quel est son nouveau prix ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("50 000 F, soldé à <b>−30 %</b><br>Nouveau prix ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : cinquante mille fois zéro virgule sept, égale trente-cinq mille francs !", montre: [carte("r", "ex", "Réponse"), tex("r", "50\\,000 \\times 0{,}7 = 35\\,000\\ \\text{F}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "physique-refraction",
    post: { title: "La réfraction de la lumière en 1 minute", body: "Pourquoi la paille paraît cassée dans le verre d'eau, et la loi de Snell-Descartes. Question à la fin 💡", matiere: "Physique-Chimie" },
    puce: "PHYSIQUE-CHIMIE · SECONDE",
    titre: "La réfraction", sous: "de la lumière", apercu: K("n_1 \\sin i_1 = n_2 \\sin i_2"),
    intro: "La réfraction en une minute : pourquoi la lumière change de direction.",
    scenes: [
      { titre: "<span>1</span> Le phénomène", temps: [
        { dit: "La réfraction, c'est le changement de direction de la lumière quand elle passe d'un milieu transparent à un autre, par exemple de l'air à l'eau.", montre: [texte("La lumière <b>change de direction</b> en changeant de milieu", "condition grande")] },
        { dit: "C'est pour ça qu'une paille paraît cassée dans un verre d'eau.", montre: [texte("La paille paraît <b>cassée</b> dans l'eau", "condition")] },
      ]},
      { titre: "<span>2</span> La loi", temps: [
        { dit: "La loi de Snell-Descartes : n un sinus i un égale n deux sinus i deux.", montre: [regle("n_1 \\sin i_1 = n_2 \\sin i_2")] },
        { dit: "n est l'indice de réfraction du milieu. Pour l'air, n vaut environ un. Pour l'eau, environ un virgule trente-trois.", montre: [carte("c", "ex", "Indices"), ligne("c", "Air : n ≈ <b>1</b>"), ligne("c", "Eau : n ≈ <b>1,33</b>")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "Quand la lumière entre dans un milieu plus réfringent, comme l'eau, elle se rapproche de la normale.", montre: [texte("n plus grand → le rayon se <b>rapproche de la normale</b>", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Un rayon passe de l'air à l'eau. Se rapproche-t-il ou s'éloigne-t-il de la normale ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("De l'air à l'eau : le rayon<br>se rapproche ou s'éloigne de la normale ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : il se rapproche de la normale, car l'eau a un indice plus grand que l'air !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Il se <b>rapproche</b>", "resultat-texte"), ligne("r", "car n(eau) > n(air)")] },
      ]},
    ],
  },
  {
    slug: "svt-systeme-nerveux",
    post: { title: "Le réflexe : comment ton corps réagit sans réfléchir", body: "Récepteur, nerf, moelle épinière, muscle : l'arc réflexe expliqué simplement. Une question t'attend à la fin 🧠", matiere: "SVT" },
    puce: "SVT",
    titre: "Le réflexe", sous: "l'arc réflexe", apercu: "🧠",
    intro: "Le réflexe en une minute : comment ton corps réagit avant même que tu réfléchisses.",
    scenes: [
      { titre: "<span>1</span> C'est quoi ?", temps: [
        { dit: "Un réflexe est une réaction automatique, rapide et involontaire. Par exemple, retirer sa main d'une plaque brûlante.", montre: [texte("Une réaction <b>automatique</b>, <b>rapide</b>, <b>involontaire</b>", "condition grande")] },
      ]},
      { titre: "<span>2</span> L'arc réflexe", temps: [
        { dit: "Le message suit un trajet appelé arc réflexe. D'abord, un récepteur dans la peau détecte la chaleur.", montre: [carte("c", "ex", "Le trajet"), ligne("c", "1. Le <b>récepteur</b> détecte")] },
        { dit: "Un nerf sensitif conduit le message jusqu'à la moelle épinière.", montre: [ligne("c", "2. Le <b>nerf sensitif</b> conduit le message")] },
        { dit: "La moelle épinière renvoie un ordre par un nerf moteur jusqu'au muscle, qui se contracte.", montre: [ligne("c", "3. La <b>moelle épinière</b> répond"), ligne("c", "4. Le <b>nerf moteur</b> → le <b>muscle</b>")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "À retenir : dans un réflexe, c'est la moelle épinière qui commande, pas le cerveau. C'est pour ça que c'est si rapide.", montre: [texte("Le centre du réflexe : la <b>moelle épinière</b>", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Quel organe commande un réflexe ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Quel organe commande<br>un réflexe ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : la moelle épinière !", montre: [carte("r", "ex", "Réponse"), ligne("r", "La <b>moelle épinière</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "philo-la-conscience",
    post: { title: "La conscience en philo : l'essentiel", body: "Définition, conscience de soi et Descartes face à Freud et l'inconscient. Question à la fin ✍️", matiere: "Philo" },
    puce: "PHILOSOPHIE · TERMINALE",
    titre: "La conscience", sous: "l'essentiel", apercu: "💭",
    intro: "La conscience en une minute : une notion clé du programme de philo.",
    scenes: [
      { titre: "<span>1</span> Définition", temps: [
        { dit: "La conscience, c'est la capacité de savoir ce que l'on vit, ce que l'on pense et ce que l'on fait.", montre: [carte("a", "ex", "Définition"), ligne("a", "<b>Savoir</b> ce que l'on vit, pense et fait")] },
        { dit: "La conscience de soi, c'est se savoir soi-même comme un sujet.", montre: [texte("Conscience de soi : se savoir <b>sujet</b>", "condition grande")] },
      ]},
      { titre: "<span>2</span> Deux auteurs", temps: [
        { dit: "Pour Descartes, la conscience est la première certitude : je pense, donc je suis.", montre: [carte("b", "sujet", "Descartes"), ligne("b", "La conscience est la <b>première certitude</b>")] },
        { dit: "Pour Freud, une grande partie de notre vie psychique échappe à la conscience : c'est l'inconscient.", montre: [carte("c", "sujet", "Freud"), ligne("c", "Une part de nous échappe à la conscience : l'<b>inconscient</b>")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "À retenir : suis-je vraiment maître de moi-même ? C'est la grande question du chapitre.", montre: [texte("Suis-je vraiment <b>maître de moi</b> ?", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Quel auteur a développé la notion d'inconscient ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Quel auteur a développé<br>la notion d'inconscient ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : Sigmund Freud !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Sigmund <b>Freud</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "francais-types-de-phrases",
    post: { title: "Les 4 types de phrases en 1 minute", body: "Déclarative, interrogative, exclamative, injonctive : les reconnaître facilement. Exercice à la fin ✍️", matiere: "Français" },
    puce: "FRANÇAIS",
    titre: "Les types de phrases", sous: "les 4 à connaître", apercu: "❓❗",
    intro: "Les types de phrases en une minute : il y en a quatre à connaître.",
    scenes: [
      { titre: "<span>1</span> Déclarative et interrogative", temps: [
        { dit: "La phrase déclarative donne une information. Elle finit par un point. Exemple : il pleut.", montre: [carte("a", "ex", "Déclarative"), ligne("a", "Donne une information : « Il pleut. »")] },
        { dit: "La phrase interrogative pose une question. Elle finit par un point d'interrogation. Exemple : viens-tu ?", montre: [carte("b", "ex", "Interrogative"), ligne("b", "Pose une question : « Viens-tu ? »")] },
      ]},
      { titre: "<span>2</span> Exclamative et injonctive", temps: [
        { dit: "La phrase exclamative exprime une émotion. Elle finit par un point d'exclamation. Exemple : quelle belle journée !", montre: [carte("c", "ex", "Exclamative"), ligne("c", "Exprime une émotion : « Quelle belle journée ! »")] },
        { dit: "La phrase injonctive donne un ordre ou un conseil, souvent à l'impératif. Exemple : ferme la porte.", montre: [carte("d", "ex", "Injonctive"), ligne("d", "Donne un ordre : « Ferme la porte. »")] },
      ]},
      { titre: "<span>3</span> Le piège", temps: [
        { dit: "Attention : le type ne dépend pas seulement de la ponctuation. « Ferme la porte ! » reste une phrase injonctive : c'est un ordre.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "« Ferme la porte ! » = <b>injonctive</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! « Range ta chambre. » Quel est le type de cette phrase ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("« Range ta chambre. »<br>Quel type de phrase ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : une phrase injonctive, car elle donne un ordre !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Phrase <b>injonctive</b>", "resultat-texte")] },
      ]},
    ],
  },
];
