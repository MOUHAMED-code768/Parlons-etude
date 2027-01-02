// Classe et série de chaque vidéo : slug → [classes, séries]. Sert aux pages /cours/<classe>/ et au fil.
// La première classe est la principale. Toute nouvelle vidéo doit être ajoutée ici (tests/classes.test.mjs le vérifie).
const S = "S", L = "L et S", s = "seconde", p = "premiere", t = "terminale";
module.exports = {
  // Seconde
  "maths-identites-remarquables": [[s], L], "maths-relation-de-chasles": [[s], S], "maths-probabilites-laplace": [[s], L],
  "maths-fonctions-affines": [[s], L], "maths-pourcentages": [[s], L],
  "physique-loi-d-ohm": [[s], S], "physique-poids-et-masse": [[s], S], "physique-vitesse-moyenne": [[s], S], "physique-refraction": [[s], S],
  "chimie-quantite-de-matiere": [[s], S], "chimie-les-ions": [[s], S], "3d-ions": [[s], S], "chimie-ph": [[s, t], S],
  "svt-photosynthese": [[s], L], "3d-photosynthese": [[s], L], "3d-cellule": [[s], L],
  "geo-latitude-longitude": [[s], L], "geo-transition-demographique": [[s, p], L],
  "francais-figures-de-style": [[s], L], "francais-registres-litteraires": [[s], L], "francais-point-de-vue": [[s], L],
  "francais-discours-indirect": [[s], L], "francais-types-de-phrases": [[s], L],
  // Première
  "maths-derivees": [[p, t], L], "maths-suites-arithmetiques": [[p], L], "maths-discriminant": [[p], L],
  "physique-energie-cinetique": [[p], S],
  "svt-mitose": [[p], L], "3d-mitose": [[p], L], "svt-adn-et-gene": [[p], L], "3d-adn": [[p], L], "svt-respiration-cellulaire": [[p], L],
  "svt-tectonique-des-plaques": [[p], L], "3d-tectonique-des-plaques": [[p], L],
  "histoire-conference-de-berlin": [[p], L], "francais-connecteurs-logiques": [[p], L],
  // Terminale
  "svt-groupes-sanguins": [[t], L], "svt-vaccination": [[t], L], "3d-defense-virus": [[t], L], "svt-systeme-nerveux": [[t], S], "3d-synapse": [[t], S],
  "3d-satellite": [[t], S],
  "histoire-independance-senegal": [[t], L], "histoire-tirailleurs-senegalais": [[t], L],
  "philo-introduction": [[t], L], "philo-conclusion": [[t], L], "philo-plan-dialectique": [[t], L], "philo-descartes-cogito": [[t], L], "philo-la-conscience": [[t], L],
  // Toutes les classes
  "methode-reviser-chaque-jour": [[s, p, t], L], "methode-se-tester": [[s, p, t], L],
};
