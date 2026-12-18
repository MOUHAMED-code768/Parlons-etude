// Briques pour écrire une vidéo (voir sujets/2026-12-18.cjs pour des exemples complets).
// Une vidéo = { slug, post:{title, body, matiere}, puce, titre, sous, apercu, intro, scenes:[...] }
// Une scène = { titre?: "<span>1</span> Titre", quiz?: true, temps: [ { dit: "phrase lue", montre: [éléments] } | { compte: 3 } ] }
// Les éléments d'un temps apparaissent quand la voix commence à le lire.
const katex = require("katex");
const K = (tex, d = false) => katex.renderToString(tex, { displayMode: d, throwOnError: true });
const regle = (tex, c = "") => ({ h: K(tex, true), c: "regle " + c });         // formule encadrée (c: "quiz", "quiz-moyen")
const texte = (h, c = "") => ({ h, c: "texte " + c });                          // texte libre (c: "grand-titre petit", "sous-titre", "memo", "condition", "legende", "quiz-texte")
const carte = (id, type, etiquette) => ({ id, h: `<div class="etiquette">${etiquette}</div>`, c: "carte " + type }); // carte blanche (type: "ex", "piege", "sujet")
const etape = (dans, h, c = "") => ({ dans, h, c: "etape " + c });              // contenu ajouté dans une carte
const tex = (dans, t, c = "") => etape(dans, K(t, true), c);                    // formule dans une carte (c: "resultat")
const ligne = (dans, h, c = "") => etape(dans, h, "ligne " + c);                // ligne de texte dans une carte (<b> = en couleur)
module.exports = { K, regle, texte, carte, etape, tex, ligne };
