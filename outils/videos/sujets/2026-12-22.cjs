// Série du 22/12/2026.
const { K, regle, texte, carte, tex, ligne } = require("../aides.cjs");

module.exports = [
  {
    slug: "maths-discriminant",
    post: { title: "Le discriminant : résoudre une équation du second degré", body: "Delta = b² − 4ac, les 3 cas à connaître et un exemple complet. Exercice à la fin ! 📐", matiere: "Maths" },
    puce: "MATHS · PREMIÈRE",
    titre: "Le discriminant", sous: "les 3 cas à connaître", apercu: K("\\Delta = b^2 - 4ac"),
    intro: "Le discriminant en une minute : comment résoudre a x carré plus b x plus c égale zéro.",
    scenes: [
      { titre: "<span>1</span> La formule", temps: [
        { dit: "Pour l'équation a x carré plus b x plus c égale zéro, avec a différent de zéro, on calcule delta.", montre: [regle("ax^2 + bx + c = 0 \\quad (a \\neq 0)")] },
        { dit: "Delta égale b au carré moins quatre a c.", montre: [regle("\\Delta = b^2 - 4ac")] },
      ]},
      { titre: "<span>2</span> Les trois cas", temps: [
        { dit: "Si delta est positif, il y a deux solutions : moins b plus ou moins racine de delta, le tout sur deux a.", montre: [carte("a", "ex", "Δ > 0 : deux solutions"), tex("a", "x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}")] },
        { dit: "Si delta est nul, une seule solution : moins b sur deux a.", montre: [carte("b", "ex", "Δ = 0 : une solution"), tex("b", "x = \\dfrac{-b}{2a}")] },
        { dit: "Si delta est négatif, pas de solution réelle.", montre: [carte("c", "piege", "Δ < 0"), ligne("c", "<b>Aucune</b> solution réelle")] },
      ]},
      { titre: "<span>3</span> Un exemple", temps: [
        { dit: "Résolvons x carré moins cinq x plus six égale zéro. Delta égale vingt-cinq moins vingt-quatre, soit un.", montre: [carte("e", "ex", "Exemple"), tex("e", "x^2 - 5x + 6 = 0"), tex("e", "\\Delta = 25 - 24 = 1")] },
        { dit: "Les solutions sont cinq plus un sur deux, et cinq moins un sur deux : trois et deux.", montre: [tex("e", "x_1 = 3 \\quad x_2 = 2", "resultat")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Combien de solutions a l'équation x carré plus deux x plus un égale zéro ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("x^2 + 2x + 1 = 0", "quiz-moyen"), texte("Combien de solutions ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : delta égale quatre moins quatre, soit zéro. Une seule solution : moins un !", montre: [carte("r", "ex", "Réponse"), tex("r", "\\Delta = 0 \\ \\Rightarrow\\ x = -1", "resultat")] },
      ]},
    ],
  },
  {
    slug: "chimie-quantite-de-matiere",
    post: { title: "La quantité de matière : n = m / M", body: "La mole, la formule, les unités et un exemple avec l'eau. Petit calcul à la fin ⚗️", matiere: "Physique-Chimie" },
    puce: "PHYSIQUE-CHIMIE · SECONDE",
    titre: "La quantité de matière", sous: "n = m / M", apercu: K("n = \\dfrac{m}{M}"),
    intro: "La quantité de matière en une minute : la formule, les unités, et un exemple.",
    scenes: [
      { titre: "<span>1</span> La formule", temps: [
        { dit: "La quantité de matière se mesure en moles. On la calcule à partir de la masse.", montre: [texte("Elle se mesure en <b>moles</b> (mol)", "condition grande")] },
        { dit: "n égale m sur grand M.", montre: [regle("n = \\dfrac{m}{M}")] },
        { dit: "n en moles, m en grammes, et grand M, la masse molaire, en grammes par mole.", montre: [texte("n en <b>mol</b> · m en <b>g</b> · M en <b>g/mol</b>", "condition")] },
      ]},
      { titre: "<span>2</span> Un exemple", temps: [
        { dit: "On a trente-six grammes d'eau. La masse molaire de l'eau vaut dix-huit grammes par mole.", montre: [carte("c", "ex", "Exemple"), tex("c", "m = 36\\ \\text{g}"), tex("c", "M(\\text{H}_2\\text{O}) = 18\\ \\text{g/mol}")] },
        { dit: "n égale trente-six sur dix-huit, soit deux moles.", montre: [tex("c", "n = \\dfrac{36}{18} = 2\\ \\text{mol}", "resultat")] },
      ]},
      { titre: "<span>3</span> Le piège", temps: [
        { dit: "Attention : la masse doit être en grammes. Un kilogramme, c'est mille grammes.", montre: [carte("p", "piege", "⚠️ Piège classique"), ligne("p", "1 kg = <b>1000 g</b> : convertis avant de diviser")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! On a vingt-deux grammes de dioxyde de carbone, de masse molaire quarante-quatre grammes par mole. Quelle est la quantité de matière ?", montre: [texte("À toi de jouer !", "grand-titre petit"), regle("m = 22\\ \\text{g} \\quad M = 44\\ \\text{g/mol}", "quiz-moyen"), texte("n = ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : vingt-deux sur quarante-quatre, égale zéro virgule cinq mole !", montre: [carte("r", "ex", "Réponse"), tex("r", "n = \\dfrac{22}{44} = 0{,}5\\ \\text{mol}", "resultat")] },
      ]},
    ],
  },
  {
    slug: "svt-groupes-sanguins",
    post: { title: "Les groupes sanguins A, B, AB et O", body: "Ce qui différencie les groupes, le donneur universel et le receveur universel. Une question t'attend à la fin 🩸", matiere: "SVT" },
    puce: "SVT",
    titre: "Les groupes sanguins", sous: "le système ABO", apercu: "🩸",
    intro: "Les groupes sanguins en une minute : ce qui les différencie, et qui peut donner à qui.",
    scenes: [
      { titre: "<span>1</span> Ce qui les différencie", temps: [
        { dit: "Le groupe sanguin dépend des marqueurs présents à la surface des globules rouges : les antigènes A et B.", montre: [texte("Des marqueurs sur les <b>globules rouges</b> : les antigènes <b>A</b> et <b>B</b>", "condition grande")] },
        { dit: "Groupe A : antigène A. Groupe B : antigène B. Groupe AB : les deux. Groupe O : aucun.", montre: [carte("c", "ex", "Les 4 groupes"), ligne("c", "Groupe <b>A</b> : antigène A"), ligne("c", "Groupe <b>B</b> : antigène B"), ligne("c", "Groupe <b>AB</b> : A et B"), ligne("c", "Groupe <b>O</b> : aucun")] },
      ]},
      { titre: "<span>2</span> Qui donne à qui ?", temps: [
        { dit: "Pour les globules rouges, le groupe O peut donner à tous les groupes : c'est le donneur universel.", montre: [carte("d", "ex", "Donneur universel"), ligne("d", "Groupe <b>O</b>")] },
        { dit: "Le groupe AB peut recevoir de tous les groupes : c'est le receveur universel.", montre: [carte("e", "ex", "Receveur universel"), ligne("e", "Groupe <b>AB</b>")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "À retenir : à l'hôpital, on vérifie aussi le rhésus, positif ou négatif, avant chaque transfusion.", montre: [texte("On vérifie aussi le <b>rhésus</b> : + ou −", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Dans le système A B O, une personne du groupe A peut-elle recevoir des globules rouges du groupe B ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Un groupe A peut-il recevoir<br>des globules rouges du groupe B ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : non ! Le groupe A ne peut recevoir que du groupe A ou du groupe O.", montre: [carte("r", "ex", "Réponse"), ligne("r", "<b>Non</b> : seulement A ou O", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "histoire-conference-de-berlin",
    post: { title: "La conférence de Berlin (1884-1885) en 1 minute", body: "Qui l'a organisée, ce qu'elle a décidé, et l'idée reçue à éviter. Quiz à la fin 🌍", matiere: "Histoire-Géo" },
    puce: "HISTOIRE · PREMIÈRE",
    titre: "La conférence de Berlin", sous: "1884-1885", apercu: "🌍",
    intro: "La conférence de Berlin en une minute : quand, qui, et ce qu'elle a vraiment décidé.",
    scenes: [
      { titre: "<span>1</span> Quand et qui ?", temps: [
        { dit: "La conférence de Berlin se tient de novembre mille huit cent quatre-vingt-quatre à février mille huit cent quatre-vingt-cinq.", montre: [texte("<b>Nov. 1884 → fév. 1885</b>", "grand-titre petit")] },
        { dit: "Elle est organisée par le chancelier allemand Bismarck et réunit quatorze pays, presque tous européens. Aucun Africain n'y participe.", montre: [carte("c", "sujet", "Organisée par Bismarck"), ligne("c", "<b>14</b> pays · <b>aucun</b> représentant africain")] },
      ]},
      { titre: "<span>2</span> Ce qu'elle décide", temps: [
        { dit: "Elle fixe des règles : pour revendiquer une côte d'Afrique, un pays doit l'occuper réellement et prévenir les autres.", montre: [carte("d", "ex", "Les règles"), ligne("d", "<b>Occupation effective</b> + notification aux autres pays")] },
        { dit: "Elle proclame aussi la liberté de navigation sur le Congo et le Niger.", montre: [ligne("d", "Libre navigation sur le <b>Congo</b> et le <b>Niger</b>")] },
      ]},
      { titre: "<span>3</span> L'idée reçue", temps: [
        { dit: "Attention : la conférence n'a pas tracé toutes les frontières de l'Afrique. Elle a lancé la course au partage, qui a suivi dans les années suivantes.", montre: [carte("p", "piege", "⚠️ Idée reçue"), ligne("p", "Elle n'a <b>pas</b> tracé toutes les frontières : elle a lancé le <b>partage</b>")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Qui a organisé la conférence de Berlin ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("Qui a organisé<br>la conférence de Berlin ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : le chancelier allemand Otto von Bismarck !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Le chancelier <b>Bismarck</b>", "resultat-texte")] },
      ]},
    ],
  },
  {
    slug: "francais-registres-litteraires",
    post: { title: "Les registres littéraires : 4 à connaître", body: "Lyrique, tragique, comique, épique : comment les reconnaître dans un texte. Question à la fin ✍️", matiere: "Français" },
    puce: "FRANÇAIS",
    titre: "Les registres littéraires", sous: "4 à connaître", apercu: "🎭",
    intro: "Les registres littéraires en une minute : quatre registres, et comment les reconnaître.",
    scenes: [
      { titre: "<span>1</span> Lyrique et tragique", temps: [
        { dit: "Le registre lyrique exprime des sentiments personnels, souvent à la première personne : amour, tristesse, nostalgie.", montre: [carte("a", "ex", "Lyrique"), ligne("a", "Les <b>sentiments</b> personnels, souvent avec « je »")] },
        { dit: "Le registre tragique montre un personnage qui ne peut pas échapper à son destin : c'est la fatalité.", montre: [carte("b", "ex", "Tragique"), ligne("b", "Un destin <b>inévitable</b> : la fatalité")] },
      ]},
      { titre: "<span>2</span> Comique et épique", temps: [
        { dit: "Le registre comique cherche à faire rire : quiproquos, exagérations, jeux de mots.", montre: [carte("c", "ex", "Comique"), ligne("c", "Faire <b>rire</b> : quiproquos, exagérations")] },
        { dit: "Le registre épique raconte des exploits héroïques, avec des exagérations qui grandissent le héros.", montre: [carte("d", "ex", "Épique"), ligne("d", "Des <b>exploits</b> héroïques, amplifiés")] },
      ]},
      { titre: "<span>3</span> À retenir", temps: [
        { dit: "À retenir : le registre, c'est l'effet que le texte veut produire sur le lecteur. Justifie toujours avec des procédés précis.", montre: [texte("Le registre = l'<b>effet</b> produit sur le lecteur", "memo")] },
      ]},
      { quiz: true, temps: [
        { dit: "À toi de jouer ! Un poète dit : je suis triste depuis que tu es partie. Quel est le registre ?", montre: [texte("À toi de jouer !", "grand-titre petit"), texte("« Je suis triste depuis que tu es partie. »<br>Quel registre ?", "sous-titre")] },
        { compte: 3 },
        { dit: "Réponse : le registre lyrique, car le poète exprime ses sentiments personnels !", montre: [carte("r", "ex", "Réponse"), ligne("r", "Registre <b>lyrique</b>", "resultat-texte")] },
      ]},
    ],
  },
];
