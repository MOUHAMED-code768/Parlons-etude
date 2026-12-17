# Audit PARLONS ÉTUDE — 17 décembre 2026

Audit fait sur le dépôt `MOUHAMED-code768/Parlons-etude` (commit `515510c`), en compilant le projet, en lançant l'application en local et en interrogeant la base Supabase de production comme visiteur anonyme (lecture seule, aucun compte créé, aucune donnée modifiée).

## 1. Architecture réelle

| Élément | Constat |
|---|---|
| Type | Application web monopage (SPA), mobile d'abord (largeur max 560 px) |
| Front-end | React 18.3 + Vite 5.4, JavaScript (pas TypeScript), aucun routeur |
| Code | Tout dans `src/App.jsx` (1 017 lignes, ~17 composants) + `src/index.css` (1 fichier, minifié à la main) |
| Back-end | Supabase : Auth (e-mail + mot de passe), Postgres + RLS, Storage (buckets `medias`, `audios`, `fichiers`), Realtime (chat) |
| Logique serveur | Dans Supabase (fonctions RPC `fil_pour_toi`, `stats_profils`, `username_libre`, `is_admin`, `demandes_profs`, triggers de notifications), **absente du dépôt** |
| IA | `netlify/functions/chat.mjs` : fonction Netlify qui appelle l'API Claude, avec vérification du jeton Supabase |
| Hébergement | `vercel.json` (réécriture SPA + tâche cron quotidienne `/api/ping` qui empêche la mise en veille de Supabase) **et** `netlify.toml` : deux hébergeurs configurés en parallèle |
| Build | `npm run build` passe : 283 Ko de JS (84 Ko gzip), 12 Ko de CSS |
| Dépendances | 3 en prod. `npm audit` : 2 vulnérabilités faibles |
| Divers | Pas de `.gitignore`, pas de `package-lock.json` commité, pas de tests, pas de lint, historique Git limité |

Fichiers morts : `accueil.html` et `inscription.html` sont d'anciens prototypes (thème clair, « TODO Firebase », inscription simulée). Vite ne les publie pas, mais ils sèment la confusion.

## 2. Inventaire des fonctionnalités

| Rubrique | État | Détail |
|---|---|---|
| Inscription / connexion | ✅ Terminé | Élève ou professeur, niveau (Seconde → Terminale), série (S/L), contrôle du pseudo, acceptation des règles, mot de passe oublié, messages d'erreur en français |
| Fil « Pour toi » | ✅ Terminé | Publications texte/photo/vidéo (≤ 1 min, 25 Mo)/audio, par matière ; onglets Suivis, Pour toi, Sons (lecture enchaînée), Enregistrés ; j'aime, commentaires, enregistrer, partager, signaler, supprimer ; compteur de vues |
| Groupes | 🟡 Partiel | Créer, lister, rejoindre, ouvrir. **Manque** : quitter un groupe, gérer les membres, inviter (« Privé : sur invitation » n'a aucun mécanisme d'invitation), rechercher/filtrer |
| Discussions | 🟡 Partiel | Chat de groupe en temps réel : texte, vocal (≤ 2 min), fichiers (image/PDF/Word ≤ 5 Mo), signaler, supprimer. **Manque** : messages privés entre deux élèves, non-lus, pagination. L'onglet n'est qu'une seconde liste des groupes |
| Amis | 🟡 Partiel | Recherche d'élèves, suivre/ne plus suivre, statut en ligne, badge prof vérifié. **Manque** : page profil d'un élève, message privé, suggestions |
| Moi | 🟡 Partiel | Profil, statistiques, visibilité en ligne, dons (désactivés), règles, déconnexion. **Manque** : modifier son profil, photo, supprimer son compte, voir ses propres publications |
| Notifications | ✅ Terminé | Cloche avec compteur, liste, marquage comme lu |
| Modération | ✅ Terminé | Admin : signalements de publications, validation des professeurs. **Manque** : traitement des signalements de **messages** (table `reports` jamais lue), suspension de comptes |
| Assistant IA « Parlons IA » | 🔴 Codé mais inaccessible | Le composant `IA` existe mais n'est **affiché nulle part**, et l'API `/api/chat` n'existe que sur Netlify : **elle ne fonctionne pas sur Vercel** |
| Outils pédagogiques (fiches, cartes mentales, résumés, quiz, exercices corrigés) | ⚪ Absent | Rien dans le code |
| SEO / page publique | ⚪ Quasi absent | Bonnes balises title/description, mais pas de page d'accueil publique, sitemap, robots.txt ni image Open Graph |
| Application installable (PWA) | ⚪ Absent | Pas de manifeste ni de service worker, prérequis pour le Play Store |

## 3. Problèmes détectés

### P0 — Bloquant ou risque élevé
1. **L'assistant IA est mort.** Il n'est branché à aucun onglet et sa fonction serveur ne tourne que sur Netlify alors que le site est sur Vercel. De plus, il n'a **aucune limite d'usage** : un seul compte peut faire exploser la facture de l'API.
2. **La sécurité de la base n'est pas versionnée.** Toutes les règles RLS, fonctions et triggers vivent uniquement dans le tableau de bord Supabase. Impossible de les relire, de les tester ou de les restaurer. Ce qui a été vérifié : un visiteur anonyme ne lit **aucune** ligne des 15 tables et les fonctions admin lui sont refusées ✅. Ce qui reste à vérifier, avec un compte de test : un élève connecté peut-il lire les messages d'un groupe dont il n'est pas membre, rejoindre un groupe **privé** (le code l'autorise côté client), modifier le `statut` de son propre `teacher_profiles` pour s'auto-valider professeur, lire les e-mails via `demandes_profs` ?
3. **Mineurs et données personnelles.** Public : lycéens (souvent < 18 ans). Pas de suppression de compte en libre-service, adresse de contact vide (`CONTACT = ""`), la politique de confidentialité ne mentionne pas Anthropic (IA). À aligner avec la loi sénégalaise 2008-12 (CDP).
4. **Deux hébergeurs configurés.** Il faut n'en garder qu'un (Vercel, d'après vos informations) et y porter la fonction IA.

### P1 — Important
5. **SEO : Google ne voit qu'un formulaire de connexion.** Tout le contenu est derrière la connexion et rendu en JavaScript. Il faut une page d'accueil publique, et à terme des pages publiques (astuces, fiches) indexables.
6. **Pas d'URL par écran** : le bouton Retour du téléphone quitte l'application, impossible de partager le lien d'une publication ou d'un groupe.
7. **Performances réseau** : le fil charge tout d'un coup (pas de pagination) ; le chat recharge les 200 derniers messages **et** régénère toutes les URL signées à chaque nouveau message ; `teacher_profiles` est réinséré à chaque ouverture de l'application.
8. **Bug d'affichage** : le lien « règles et la confidentialité » de l'inscription est bleu foncé sur fond bleu nuit, illisible.
9. **UX** : `alert()` / `prompt()` / `confirm()` natifs (signalement, erreurs) ; suppression sans confirmation dans le fil et le chat ; les avatars ne sont que des initiales.
10. **Qualité du code** : un fichier de 1 000 lignes, CSS minifié à la main, clé Supabase dupliquée dans 3 fichiers, pas de `.gitignore`, pas de lockfile.

### P2 — Amélioration
11. Icônes en émojis (rendu variable selon les téléphones), pas de mode clair, pas de vrai logo/icône d'application.
12. Pas de tests automatisés ni de lint.
13. Dons (Wave / Orange Money) prêts mais désactivés.

## 4. Feuille de route proposée

**Phase 0 — Fondations (1 semaine)**
- Exporter le schéma Supabase (tables, RLS, fonctions, triggers, buckets) dans `supabase/migrations/`
- Tester les RLS avec deux comptes de test et corriger les failles
- `.gitignore`, lockfile, config centralisée (variables `VITE_SUPABASE_*`), suppression des fichiers morts et de Netlify
- Découper `App.jsx` en fichiers par rubrique, **sans changer le comportement**

**Phase 1 — Stabilisation et confiance (1–2 semaines)**
- Routeur (URL par écran, bouton retour)
- Remplacer `alert/prompt/confirm` par des fenêtres intégrées ; confirmation avant suppression
- Moi : modifier le profil, photo, supprimer son compte, contact
- Groupes : quitter, invitations réelles pour les groupes privés, rôles
- Modération des messages signalés, suspension de comptes
- Pagination du fil et du chat ; temps réel incrémental

**Phase 2 — Assistant IA (1–2 semaines)**
- Fonction serveur Vercel `/api/chat`, onglet IA visible
- Quotas par élève (table d'usage dans Supabase), historique des conversations
- Modes : « explique-moi », « aide à l'exercice sans donner la réponse », « vérifie ma réponse »

**Phase 3 — Outils pédagogiques (3–4 semaines)**
- Fiches de révision et résumés (créés par élèves/profs, générés avec l'IA)
- Quiz interactifs et tests par matière/niveau, avec suivi de progression
- Exercices corrigés expliqués (contenu validé par les professeurs)
- Cartes mentales

**Phase 4 — Visibilité et mobile (2 semaines)**
- Page d'accueil publique, sitemap XML, robots.txt, Open Graph, Search Console
- Pages publiques indexables pour les fiches et astuces (pré-rendu)
- PWA (manifeste, icônes, hors ligne de base), puis application Android (TWA) pour le Play Store

**Phase 5 — Lancement**
- Identité visuelle (logo, icône, charte), vidéo promotionnelle, kit de présentation

## 5. Ce que je n'ai pas pu vérifier
- Le domaine, le HTTPS et les paramètres réels du projet Vercel (URL non communiquée)
- Le contenu de la base et le comportement des RLS pour un utilisateur connecté (nécessite un compte de test)
- Google Search Console
