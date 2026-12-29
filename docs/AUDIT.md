# Audit de Parlons Études (29 décembre 2026)

Remplace l'audit du 17 décembre. Méthode : lecture du code, des règles et des fonctions de la base, `npm audit`, conseils de Supabase, puis 18 attaques d'un élève connecté rejouées sur une copie locale de la base (structure seule), avant et après correction. L'interface est testée dans un navigateur simulé avec une base simulée.

## Corrigé dans la base (`supabase/migrations/20261229_audit_securite.sql`, déjà en service)

| Point faible | Correction |
|---|---|
| Une date truquée contournait les limites anti-spam | La base pose elle-même les dates, identifiants et statuts |
| Un élève bloqué pouvait encore commenter, aimer et suivre | Refusé dans les deux sens |
| Le pseudo pouvait être changé sans contrôle, même en « admin » | Format vérifié, noms de l'équipe réservés, majuscules ignorées |
| Le chef d'un groupe pouvait lire qui l'avait signalé | Seule la modération lit les signalements |
| Un seul élève pouvait enterrer une publication en la signalant deux fois | Un signalement par élève et par contenu |
| Une publication pouvait désigner le fichier d'un autre, effacé ensuite par la modération | Le fichier doit appartenir à l'auteur |
| On pouvait ajouter n'importe qui à un groupe | Seulement un élève qu'on suit et qui nous suit |
| Suivre / ne plus suivre en boucle envoyait des notifications sans fin | Une par jour et par élève |
| Droits trop larges (visiteurs compris) | Droits réduits à ce que le site utilise |

## Corrigé dans le code (branche `fiches-de-revision`)

- En-têtes de sécurité dans `vercel.json` (il n'y avait que HSTS).
- Bibliothèques à jour : `npm audit` passe de 5 failles à 0.
- Le bouton « retour » du téléphone recule d'un écran au lieu de quitter le site.
- Fenêtres du site à la place de celles du navigateur ; motifs de signalement à choisir.
- Groupes : liste des membres, invitation d'amis, quitter le groupe. « Privé : sur invitation » n'offrait aucun moyen d'inviter.
- Supprimés : assistant IA inaccessible, configuration Netlify, prototypes `accueil.html` et `inscription.html`.
- Confidentialité : le suivi des publications regardées est maintenant expliqué ; « Rien n'est conservé » retiré, faute de pouvoir le garantir pour les sauvegardes de l'hébergeur.
- Textes relus avec [blader/humanizer](https://github.com/blader/humanizer) : accueil, règles, accroches. Résumés et intitulés des 52 fiches parcourus, contenu inchangé.

## Reste à faire

1. Activer la protection contre les mots de passe divulgués dans Supabase (Authentication).
2. Faire relire les fiches par des professeurs, surtout Seconde et Première.
3. Tests automatiques : les essais de cet audit ne sont pas encore dans le dépôt.
4. `App.jsx` dépasse 1 600 lignes : à découper par écran.
5. Chaque écran n'a pas encore sa propre adresse.
6. Une grande partie du schéma de la base n'est pas dans `supabase/migrations`.
7. Le format des vocaux n'est pas limité côté stockage.
8. Quatre fiches ont une formule à faire défiler sur petit téléphone.
