// Crée les pages publiques des cours en vidéo (/cours/ et /cours/<slug>/) et le plan du site,
// à partir des textes des vidéos (outils/videos/sujets et histoires). Lancé après « vite build » :
// une nouvelle vidéo obtient donc sa page toute seule. Une fiche illisible est ignorée, sans bloquer le site.
const fs = require("fs"), path = require("path");
const RACINE = path.join(__dirname, ".."), DIST = path.join(RACINE, "dist"), SITE = "https://www.parlonsetude.com";
const e = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const nu = (s) => String(s ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const NOMS = { Maths: "Mathématiques", "Physique-Chimie": "Physique-Chimie", SVT: "SVT", Français: "Français", Philo: "Philosophie", "Histoire-Géo": "Histoire-Géographie", Anglais: "Anglais", Autre: "Méthode" };
const CLASSES = [["seconde", "Seconde"], ["premiere", "Première"], ["terminale", "Terminale"]];
// Les séries restent séparées : chacune a sa partie, avec ses matières principales en premier.
const SERIES = [["S", "Série S", "Scientifiques", ["Maths", "Physique-Chimie", "SVT", "Français", "Philo", "Histoire-Géo", "Anglais"]], ["L", "Série L", "Littéraires", ["Philo", "Français", "Histoire-Géo", "Anglais", "Maths", "Physique-Chimie", "SVT"]]];
const pour = (x, s) => x.series.split(" et ").includes(s);

// L'accueil (src/Accueil.jsx) est écrit dans index.html : Google et les aperçus de liens lisent
// le vrai contenu, et il s'affiche avant que le JavaScript soit chargé.
{
  const { outputFiles } = require("esbuild").buildSync({ entryPoints: [path.join(RACINE, "src/Accueil.jsx")], bundle: true, write: false, format: "cjs", platform: "node", jsx: "automatic", packages: "external" });
  const m = { exports: {} };
  new Function("require", "module", "exports", outputFiles[0].text)(require, m, m.exports);
  const html = require("react-dom/server").renderToStaticMarkup(require("react").createElement(m.exports.default, { ouvrir() {} }));
  const f = path.join(DIST, "index.html"), page = fs.readFileSync(f, "utf8");
  if (!page.includes("<!--accueil-->") || !html.includes("<h1")) throw new Error("Accueil : impossible de l'écrire dans index.html");
  fs.writeFileSync(f, page.replace("<!--accueil-->", () => html));
}

const fiches = [], NIVEAUX = require("./videos/classes.cjs");
for (const dossier of ["sujets", "histoires"]) {
  const d = path.join(__dirname, "videos", dossier);
  for (const f of fs.existsSync(d) ? fs.readdirSync(d).filter((x) => /^\d{4}-\d\d-\d\d.*\.cjs$/.test(x)).sort().reverse() : []) {
    try {
      for (const v of require(path.join(d, f))) {
        if (!/^[\w-]+$/.test(v.slug) || !v.post?.title || fiches.some((x) => x.slug === v.slug)) continue;
        if (!fs.existsSync(path.join(DIST, "videos", v.slug + ".mp4"))) continue;
        const [classes, series] = NIVEAUX[v.slug] || [[], "L et S"];
        if (!classes.length) console.warn("Vidéo sans classe (outils/videos/classes.cjs) : " + v.slug);
        fiches.push({ ...v, date: f.slice(0, 10), classes, series });
      }
    } catch (err) { console.warn("Page ignorée (" + f + ") : " + err.message); }
  }
}

function page({ url, titre, desc, corps, donnees, type = "website", absente = false }) {
  return `<!DOCTYPE html>
<html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(titre)}</title><meta name="description" content="${e(desc)}">${absente ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${url}">`}
<meta name="theme-color" content="#070b1f"><meta property="og:type" content="${type}"><meta property="og:locale" content="fr_FR"><meta property="og:site_name" content="Parlons Études">
<meta property="og:title" content="${e(titre)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${SITE}/og-image.jpg">
<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="stylesheet" href="/cours/katex/katex.min.css"><link rel="stylesheet" href="/cours/cours.css">
<script src="/effets.js" defer></script><script type="application/ld+json">${json(donnees)}</script></head><body>
<header><a class="marque" href="/">Parlons <span>Études</span></a><nav><details class="menu"><summary>Fiches</summary><div><a href="/fiches/">Toutes les fiches</a><a href="/fiches/seconde/" style="--c:#23935a">Fiches de Seconde</a><a href="/fiches/premiere/" style="--c:#fbbf2c">Fiches de Première</a><a href="/fiches/terminale/" style="--c:#d9382f">Fiches de Terminale</a></div></details><details class="menu"><summary>Vidéos</summary><div><a href="/cours/">Toutes les vidéos</a><a href="/cours/seconde/" style="--c:#23935a">Vidéos de Seconde</a><a href="/cours/premiere/" style="--c:#fbbf2c">Vidéos de Première</a><a href="/cours/terminale/" style="--c:#d9382f">Vidéos de Terminale</a></div></details></nav></header>
<main>${corps}
<section class="appel"><h2>Révise avec ta classe</h2><p>Parlons Études est le réseau social gratuit des lycéens du Sénégal : groupes de révision, astuces et entraide.</p><a class="bouton" href="/#inscription">Créer mon compte gratuit</a></section></main>
<footer>© Parlons Études · <a href="/">Accueil</a> · <a href="/#regles">Règles et confidentialité</a></footer></body></html>`;
}

// Le cours écrit : les phrases dites dans la vidéo et les formules affichées.
function cours(v) {
  if (v.plans) return v.plans.map((p) => nu(p.dit)).filter(Boolean).map((t) => `<p>${e(t)}</p>`).join("\n");
  const blocs = v.intro ? [`<p>${e(v.intro)}</p>`] : [];
  for (const s of v.scenes || []) {
    const titre = nu(String(s.titre || "").replace(/<span>[^<]*<\/span>/, ""));
    blocs.push(s.quiz ? "<h2>À toi de jouer</h2>" : titre ? `<h2>${e(titre)}</h2>` : "");
    for (const t of s.temps || []) {
      if (!t.dit) continue;
      const reponse = s.quiz && /^Réponse/.test(t.dit);
      const formules = (t.montre || []).filter((m) => /katex-display/.test(m.h || "")).map((m) => `<div class="formule">${m.h}</div>`).join("");
      const html = `<p>${e(t.dit.replace(/^À toi de jouer !\s*/, ""))}</p>${formules}`;
      blocs.push(reponse ? `<details><summary>Voir la réponse</summary>${html}</details>` : html);
    }
  }
  return blocs.filter(Boolean).join("\n");
}

const ecrire = (url, html) => { const d = path.join(DIST, url); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, "index.html"), html); };
const nomClasses = (v) => CLASSES.filter(([c]) => v.classes.includes(c)).map(([, n]) => n).join(", "), en3D = (v) => v.slug.startsWith("3d-");
const carte = (v) => `<li><a href="/cours/${v.slug}/"><small>${e(NOMS[v.post.matiere] || v.post.matiere)} · ${v.classes.length === 3 ? "Toutes les classes" : nomClasses(v)}</small><b>${e(v.post.title)}</b></a></li>`;

for (const v of fiches) {
  const url = `/cours/${v.slug}/`, matiere = NOMS[v.post.matiere] || v.post.matiere;
  const desc = nu(v.post.body || v.post.title).slice(0, 155);
  // À voir ensuite : d'abord la même classe et les mêmes séries, puis la même matière.
  const note = (x) => (x.classes.some((c) => v.classes.includes(c)) ? 4 : 0) + (v.series.split(" et ").every((s) => pour(x, s)) ? 2 : 0) + (x.post.matiere === v.post.matiere ? 1 : 0);
  const autres = fiches.filter((x) => x !== v).sort((a, b) => note(b) - note(a)).slice(0, 4), principale = CLASSES.find(([c]) => c === v.classes[0]);
  ecrire(url, page({
    url, titre: v.post.title + " – Parlons Études", desc, type: "video.other",
    donnees: { "@context": "https://schema.org", "@type": "VideoObject", name: v.post.title, description: desc, uploadDate: v.date + "T08:00:00+00:00", contentUrl: `${SITE}/videos/${v.slug}.mp4`, thumbnailUrl: SITE + "/og-image.jpg", inLanguage: "fr", educationalUse: "Révision", educationalLevel: nomClasses(v), about: matiere, publisher: { "@type": "Organization", name: "Parlons Études", url: SITE + "/" } },
    corps: `<article><p class="fil"><a href="/cours/">Cours</a> › ${principale ? `<a href="/cours/${principale[0]}/">${principale[1]}</a> › ` : ""}${e(matiere)}</p><h1>${e(v.post.title)}</h1><p class="intro">${e(v.post.body)}</p>
<p class="outils">${CLASSES.filter(([c]) => v.classes.includes(c)).map(([, n]) => `<span class="puce">${n}</span>`).join("")}<span class="puce">${v.series === "S" ? "Série S" : v.series === "L" ? "Série L" : "Séries S et L"}</span></p>
<video src="/videos/${v.slug}.mp4#t=0.5" controls playsinline preload="metadata"></video>
<div class="cours">${cours(v)}</div></article><section><h2>À voir ensuite</h2><ul class="cartes">${autres.map(carte).join("")}</ul></section>`,
  }));
}
// Une page par classe, avec les séries S et L séparées, comme pour les fiches.
const liste = (l) => ({ "@context": "https://schema.org", "@type": "ItemList", itemListElement: l.map((v, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/cours/${v.slug}/`, name: v.post.title })) });
const parClasse = CLASSES.map(([cle, nom]) => [cle, nom, fiches.filter((v) => v.classes.includes(cle))]).filter(([, , l]) => l.length);
const cartesClasses = (l) => `<ul class="cartes classes">${l.map(([cle, nom, v]) => `<li><a href="/cours/${cle}/"><b>${nom}</b><small>${v.length} vidéos${v.some(en3D) ? `, dont ${v.filter(en3D).length} en 3D` : ""}</small><span>${Object.keys(NOMS).filter((m) => v.some((x) => x.post.matiere === m)).map((m) => e(NOMS[m])).join(", ")}</span></a></li>`).join("")}</ul>`;
for (const [cle, nom, l] of parClasse) {
  const url = `/cours/${cle}/`;
  ecrire(url, page({
    url, titre: `Cours en vidéo de ${nom} – Parlons Études`, desc: `${l.length} cours en vidéo gratuits pour la classe de ${nom} au Sénégal, séries S et L, avec le cours écrit sous chaque vidéo.`, donnees: liste(l),
    corps: `<script src="/serie.js"></script><p class="fil"><a href="/cours/">Cours</a> › ${nom}</p><h1>Cours en vidéo : ${nom}</h1><p class="intro">Choisis ta série pour voir seulement tes cours.</p>
<div class="filtres" role="group" aria-label="Choisir la série">${SERIES.map(([s, n, qui]) => `<button type="button" aria-pressed="false" data-f="${s}">${n} · ${qui}</button>`).join("")}</div>
${SERIES.map(([s, n, qui, ordre]) => { const ls = l.filter((v) => pour(v, s)), trois = ls.filter(en3D); const bloc = (t, x) => x.length ? `<h3>${e(t)}</h3><ul class="cartes">${x.map(carte).join("")}</ul>` : ""; return `<section class="serie" data-serie="${s}"><h2>${n} · ${qui}</h2><p class="intro">${ls.length} vidéos pour la série ${s}.</p>${bloc("Cours en 3D", trois)}${[...ordre, "Autre"].map((m) => bloc(NOMS[m], ls.filter((v) => v.post.matiere === m && !en3D(v)))).join("")}</section>`; }).join("")}
<section class="curieux"><h2>Les autres classes</h2>${cartesClasses(parClasse.filter(([c]) => c !== cle))}</section><p><a href="/fiches/${cle}/">Voir aussi les fiches de révision de ${nom}</a></p><script src="/fiches.js" defer></script>`,
  }));
}
ecrire("/cours/", page({
  url: "/cours/", titre: "Cours en vidéo pour le lycée : Seconde, Première, Terminale",
  desc: "Des cours courts en vidéo pour les lycéens du Sénégal, rangés par classe et par matière : Seconde, Première et Terminale. Gratuit et sans compte.", donnees: liste(fiches),
  corps: `<h1>Cours en vidéo pour le lycée</h1><p class="intro">Une notion, une vidéo courte et le cours écrit. Gratuit, sans compte. Choisis ta classe :</p>${cartesClasses(parClasse)}${fiches.some(en3D) ? `<section><h2>Cours en 3D</h2>${parClasse.filter(([, , l]) => l.some(en3D)).map(([, nom, l]) => `<h3>${nom}</h3><ul class="cartes">${l.filter(en3D).map(carte).join("")}</ul>`).join("")}</section>` : ""}`,
}));

// Fiches de révision : fiches/<classe>.md → /fiches/, /fiches/<classe>/ et /fiches/<classe>/<slug>/
// Format : « # slug | matière | séries | titre », « > résumé », « ## partie », « - point », « $$formule$$ »,
// « | a | b | » (tableau), « ! piège », « ? exercice » suivi de « = corrigé ». Formules en ligne entre $…$.
const katexLib = require("katex");
const formule = (t, displayMode) => katexLib.renderToString(t, { displayMode, throwOnError: true, strict: "ignore" });
// Une formule courte reste collée à la ponctuation qui la suit (sinon un « ? » se retrouve seul à la ligne).
const ligne = (t) => t.split(/(\$[^$]+\$)/).map((x, i, l) => /^\$.{1,16}\$$/.test(x) && /^ ?[?!:;.,]/.test(l[i + 1] || "")
  ? `<span style="white-space:nowrap">${formule(x.slice(1, -1), false)}${(l[i + 1] = l[i + 1].replace(/^( ?)([?!:;.,])/, (_, a, b) => { l.signe = (a ? "\u00a0" : "") + b; return ""; }), l.signe)}</span>` : /^\$.+\$$/.test(x) ? formule(x.slice(1, -1), false)
  : e(x.replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0"))).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^\w*])\*([^*<>]+)\*/g, "$1<i>$2</i>");
// Images des fiches : « @ nom » dans la fiche, détails et crédits dans fiches/images.json.
const IMAGES = JSON.parse(fs.readFileSync(path.join(RACINE, "fiches/images.json"), "utf8"));
function figure(nom) {
  const x = IMAGES[nom];
  if (!x || !fs.existsSync(path.join(RACINE, "public/fiches/images", x.fichier))) throw new Error("image inconnue : " + nom);
  const licence = x.lien ? `<a href="${e(x.lien)}" rel="license noopener">${e(x.licence)}</a>` : e(x.licence || "");
  const credit = x.auteur ? `<small>${e(x.auteur)}, ${licence}, <a href="${e(x.source)}" rel="noopener">Wikimedia Commons</a>${x.modif ? " (" + e(x.modif) + ")" : ""}</small>` : "";
  return `<figure><img src="/fiches/images/${x.fichier}" alt="${e(x.alt)}" width="${x.l}" height="${x.h}" loading="lazy" decoding="async"><figcaption>${e(x.legende)}${credit}</figcaption></figure>`;
}

// Quiz des fiches (fiches/quiz.md). Sans JavaScript, chaque réponse reste lisible sous la question.
const QUIZ = require("./quiz.cjs")(fs.readFileSync(path.join(RACINE, "fiches/quiz.md"), "utf8"));
// Badge « relu » : seulement si le quiz est resté exactement celui que le professeur a approuvé (fiches/relus.json).
const RELUS = JSON.parse(fs.readFileSync(path.join(RACINE, "fiches/relus.json"), "utf8"));
const relu = (slug) => !!QUIZ[slug] && RELUS[slug] === require("./empreinte.cjs")(QUIZ[slug]);
function blocQuiz(slug) {
  if (!QUIZ[slug]) return "";
  const questions = QUIZ[slug].map((q, i) => {
    const choix = q.fausses.map((t) => [t, false]);
    choix.splice((i * 3 + 1) % 4, 0, [q.bonne, true]);
    return `<div class="question"><p><b>${i + 1}.</b> ${ligne(q.question)}</p><div class="choix">${choix.map(([t, ok]) => `<button type="button"${ok ? " data-ok" : ""}>${ligne(t)}</button>`).join("")}</div><details><summary>Voir la réponse</summary><p><b>Réponse : ${ligne(q.bonne)}</b></p><p>${ligne(q.explication)}</p><button type="button" class="signaler" data-q="${i + 1}" hidden>Signaler une erreur</button></details></div>`;
  });
  return `<section class="quiz" id="quiz" data-fiche="${slug}"><h2>Teste-toi : ${questions.length} questions</h2>${questions.join("\n")}<p class="score" role="status"></p></section>`;
}

// Signalement d'une erreur (public/erreurs.js). Adresse et clé publique : les mêmes que celles de l'appli.
const [API, CLE] = [...fs.readFileSync(path.join(RACINE, "src/supabase.js"), "utf8").matchAll(/"(https:\/\/[^"]+\.supabase\.co|sb_publishable_[^"]+)"/g)].map((m) => m[1]);
if (!API?.startsWith("https://") || !CLE?.startsWith("sb_publishable_")) throw new Error("clé publique Supabase introuvable");
const MOTIFS = { reponse: "Une réponse est fausse", faute: "Une faute d'orthographe", pas_clair: "Ce n'est pas clair", affichage: "Ça s'affiche mal", autre: "Autre chose" };
function blocErreurs(slug) {
  const options = (l) => l.map(([v, t]) => `<option value="${v}">${e(t)}</option>`).join("");
  return `<section class="erreurs" id="erreurs" data-page="${slug}" data-api="${API}" data-cle="${CLE}" hidden><h2>Signale les erreurs</h2><p>Tu as vu une erreur dans la leçon ou dans le quiz ? Dis-le-nous, on corrige pour tout le monde.</p>
<form><label>Où ?<select name="ou">${options([["", "Dans la leçon"], [0, "Dans l'exercice"], ...(QUIZ[slug] || []).map((_, i) => [i + 1, "Question " + (i + 1) + " du quiz"])])}</select></label><label>Quel problème ?<select name="motif">${options(Object.entries(MOTIFS))}</select></label>
<label>Explique en quelques mots (facultatif)<textarea name="message" rows="3" maxlength="300"></textarea></label><p class="anonyme">C'est anonyme. N'écris ni ton nom ni ton numéro.</p><button>Envoyer</button><p role="status"></p></form></section><script src="/erreurs.js" defer></script>`;
}

function corpsFiche(lignes) {
  const html = []; let bloc = null;
  const fermer = () => { if (bloc) html.push(bloc.type === "ul" ? `<ul>${bloc.l.join("")}</ul>` : `<div class="tableau"><table>${bloc.l.join("")}</table></div>`); bloc = null; };
  const ajouter = (type, x) => { if (bloc?.type !== type) { fermer(); bloc = { type, l: [] }; } bloc.l.push(x(bloc.l.length)); };
  for (const l of lignes) {
    if (!l.trim()) continue;
    if (l.startsWith("- ")) { ajouter("ul", () => `<li>${ligne(l.slice(2))}</li>`); continue; }
    if (l.startsWith("|")) { ajouter("table", (n) => `<tr>${l.replace(/^\||\|\s*$/g, "").split("|").map((c, i) => { const b = n === 0 || i === 0 ? "th" : "td"; return `<${b}>${ligne(c.trim())}</${b}>`; }).join("")}</tr>`); continue; }
    fermer();
    if (l.startsWith("@ ")) html.push(figure(l.slice(2).trim()));
    else if (l.trim() === "~ tangente") html.push(require("./courbe.cjs")());
    else if (l.startsWith("## ")) html.push(`<h2>${ligne(l.slice(3))}</h2>`);
    else if (/^\$\$.+\$\$$/.test(l)) html.push(`<div class="formule groupe">${l.slice(2, -2).split(/\\qquad/).map((f) => `<div>${formule(f.trim(), true)}</div>`).join("")}</div>`);
    else if (l.startsWith("! ")) html.push(`<p class="piege"><b>Piège.</b> ${ligne(l.slice(2))}</p>`);
    else if (l.startsWith("? ")) html.push(`<h2>Exercice</h2><p>${ligne(l.slice(2))}</p>`);
    else if (l.startsWith("= ")) html.push(`<details><summary>Voir le corrigé</summary><p>${ligne(l.slice(2))}</p></details>`);
    else html.push(`<p>${ligne(l)}</p>`);
  }
  fermer();
  return html.join("\n");
}
const ACCROCHES = { seconde: "Les bases qui servent jusqu'au Bac.", premiere: "Dérivation, énergie mécanique, négritude.", terminale: "Logarithme, radioactivité, philosophie : le programme du Bac." };
const revisions = [];
for (const [cle, nom] of CLASSES) {
  const f = path.join(RACINE, "fiches", cle + ".md");
  if (!fs.existsSync(f)) continue;
  for (const morceau of fs.readFileSync(f, "utf8").split(/^# /m).slice(1)) {
    const [tete, ...lignes] = morceau.split("\n");
    try {
      const [slug, matiere, series, titre] = tete.split(" | ").map((x) => x.trim());
      if (!/^[\w-]+$/.test(slug) || !NOMS[matiere] || !titre || revisions.some((x) => x.slug === slug)) throw new Error("en-tête incorrect");
      const resume = lignes.find((l) => l.startsWith("> "))?.slice(2) || titre;
      revisions.push({ slug, matiere, series, titre, resume, cle, nom, url: `/fiches/${cle}/${slug}/`, html: corpsFiche(lignes.filter((l) => !l.startsWith("> "))) });
    } catch (err) { console.warn("Fiche ignorée (" + cle + ", " + tete.slice(0, 50) + ") : " + err.message); }
  }
}
const carteFiche = (x) => `<li data-s="${e(x.series)}"><a href="${x.url}"><small>${e(NOMS[x.matiere])} · Série ${e(x.series)}</small><b>${e(x.titre)}</b><span>${e(x.resume.replace(/\$/g, "").replace(/ ([?!:;])/g, "\u00a0$1"))}</span></a></li>`;
const editeur = { "@type": "Organization", name: "Parlons Études", url: SITE + "/" };
for (const slug of Object.keys(QUIZ)) if (!revisions.some((x) => x.slug === slug)) throw new Error("quiz sans fiche : " + slug);
for (const x of revisions) {
  // On ne propose que des fiches faites pour toutes les séries de celle-ci.
  const soeurs = revisions.filter((y) => y !== x && y.cle === x.cle && x.series.split(" et ").every((s) => pour(y, s)));
  const autres = [...soeurs.filter((y) => y.matiere === x.matiere), ...soeurs.filter((y) => y.matiere !== x.matiere)].slice(0, 4);
  ecrire(x.url, page({
    url: x.url, titre: `${x.titre} – Fiche de révision ${x.nom}`, desc: `Fiche de révision ${x.nom} : ${x.resume.replace(/\$/g, "")}`, type: "article",
    donnees: { "@context": "https://schema.org", "@type": "LearningResource", name: x.titre, description: x.resume.replace(/\$/g, ""), learningResourceType: "Fiche de révision", educationalLevel: x.nom, about: NOMS[x.matiere], inLanguage: "fr", isAccessibleForFree: true, url: SITE + x.url, publisher: editeur },
    corps: `<article class="fiche"><p class="fil"><a href="/fiches/">Fiches</a> › <a href="/fiches/${x.cle}/">${x.nom}</a> › ${e(NOMS[x.matiere])}</p><h1>${e(x.titre)}</h1><p class="intro">${ligne(x.resume)}</p>
<p class="outils"><span class="puce">${x.nom}</span><span class="puce">Série ${e(x.series)}</span>${relu(x.slug) ? '<span class="puce relu">✓ Quiz relu par un professeur</span>' : ""}<button type="button" class="imprimer">Imprimer ou PDF</button>${QUIZ[x.slug] ? '<a class="vers-quiz" href="#quiz">Faire le quiz</a>' : ""}<button type="button" class="signaler" hidden>Signaler une erreur</button></p><script src="/fiches.js" defer></script>
${x.html}
${blocQuiz(x.slug)}
<p class="note">Fiche de rappel : elle complète le cours de ton professeur, elle ne le remplace pas.</p>${blocErreurs(x.slug)}</article><section class="suite"><h2>Autres fiches de ${x.nom}</h2><ul class="cartes">${autres.map(carteFiche).join("")}</ul></section>`,
  }));
}
for (const [cle, nom] of CLASSES) {
  const l = revisions.filter((x) => x.cle === cle), url = `/fiches/${cle}/`;
  if (!l.length) continue;
  ecrire(url, page({
    url, titre: `Fiches de révision ${nom} – Parlons Études`, desc: `${l.length} fiches de révision gratuites pour la classe de ${nom} au Sénégal, séries L et S : l'essentiel, les pièges et un exercice corrigé.`,
    donnees: { "@context": "https://schema.org", "@type": "ItemList", itemListElement: l.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + x.url, name: x.titre })) },
    corps: `<script src="/serie.js"></script><p class="fil"><a href="/fiches/">Fiches</a> › ${nom}</p><h1>Fiches de révision : ${nom}</h1><p class="intro">L'essentiel, les pièges et un exercice corrigé.</p>
<div class="filtres" role="group" aria-label="Choisir la série">${SERIES.map(([s, n, qui]) => `<button type="button" aria-pressed="false" data-f="${s}">${n} · ${qui}</button>`).join("")}</div>
${SERIES.map(([s, n, qui, ordre]) => { const ls = l.filter((x) => pour(x, s)); return `<section class="serie" data-serie="${s}"><h2>${n} · ${qui}</h2><p class="intro">${ls.length} fiches pour la série ${s}.</p>${ordre.filter((m) => ls.some((x) => x.matiere === m)).map((m) => `<h3>${e(NOMS[m])}</h3><ul class="cartes">${ls.filter((x) => x.matiere === m).map((x) => carteFiche(x).replace(/<small>.*?<\/small>/, "")).join("")}</ul>`).join("")}</section>`; }).join("")}
<section class="curieux"><h2>Curieux ? Va voir les autres classes</h2><ul class="cartes classes">${CLASSES.filter(([c]) => c !== cle && revisions.some((x) => x.cle === c)).map(([c, n]) => `<li><a href="/fiches/${c}/"><b>${n}</b><span>${ACCROCHES[c]}</span></a></li>`).join("")}</ul></section>
<script src="/fiches.js" defer></script>`,
  }));
}
if (revisions.length) ecrire("/fiches/", page({
  url: "/fiches/", titre: "Fiches de révision lycée Sénégal : Seconde, Première, Terminale", desc: "Fiches de révision gratuites pour les lycéens du Sénégal, triées par classe et par matière, avec un exercice corrigé dans chaque fiche.",
  donnees: { "@context": "https://schema.org", "@type": "CollectionPage", name: "Fiches de révision", url: SITE + "/fiches/", inLanguage: "fr", publisher: editeur },
  corps: `<h1>On ne se limite pas à notre classe</h1><p class="intro">Toutes les fiches de révision sont ouvertes à tous : découvre ce qui t'attend en Terminale ou reprends tes bases de Seconde. Chaque fiche contient l'essentiel, les pièges et un exercice corrigé.</p><ul class="cartes classes">${CLASSES.map(([cle, nom]) => { const l = revisions.filter((x) => x.cle === cle); return l.length ? `<li id="${cle}"><a href="/fiches/${cle}/"><b>${nom}</b><small>${l.length} fiches</small><span>${[...new Set(l.map((x) => NOMS[x.matiere]))].map(e).join(", ")}</span></a></li>` : ""; }).join("")}</ul><script src="/fiches.js" defer></script>`,
}));

// Adresse inconnue : Vercel renvoie ce fichier avec le code 404.
fs.writeFileSync(path.join(DIST, "404.html"), page({
  url: "/404", titre: "Page introuvable – Parlons Études", desc: "Cette page n'existe pas ou a changé d'adresse.", absente: true,
  donnees: { "@context": "https://schema.org", "@type": "WebPage", name: "Page introuvable" },
  corps: `<h1>Cette page n'existe pas</h1><p class="intro">L'adresse est peut-être mal écrite, ou la page a changé de place.</p>
<ul class="cartes"><li><a href="/"><b>Accueil</b><span>Découvrir Parlons Études ou se connecter.</span></a></li><li><a href="/fiches/"><b>Fiches de révision</b><span>Seconde, Première et Terminale.</span></a></li><li><a href="/cours/"><b>Cours en vidéo</b><span>Une notion, une vidéo courte.</span></a></li></ul>`,
}));

// Style et polices des formules
fs.writeFileSync(path.join(DIST, "cours/cours.css"), `*{box-sizing:border-box;margin:0}body{font:17px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif;background:#070b1f;color:#f2f5ff}
header,main,footer{max-width:760px;margin:0 auto;padding:16px 20px}header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:calc(16px + env(safe-area-inset-top,0px))}
a{color:#a9bbff}.marque{font-size:1.3rem;font-weight:800;color:#fff;text-decoration:none}.marque span{color:#ffc83d}
h1{font-size:clamp(1.6rem,6vw,2.3rem);line-height:1.2;margin:8px 0 10px;text-wrap:balance}h2{font-size:1.25rem;margin:32px 0 10px}h3{margin:24px 0 10px;font-size:1.1rem}p{margin:0 0 12px}.intro,.fil,footer{color:#b9c3e2}.fil{font-size:.9rem}
figure{margin:18px 0}figure img{display:block;width:auto;max-width:100%;height:auto;max-height:70vh;margin:0 auto;border-radius:6px;background:#fbf9f3}figcaption{margin-top:8px;color:#d5dcf3;font-size:.92rem;line-height:1.5}figcaption small{display:block;color:#98a4cb;font-size:.78rem}
.vers-quiz{display:inline-block;padding:8px 16px;border-radius:999px;background:#ffc83d;color:#1b1400;font-weight:700;font-size:.9rem;text-decoration:none}
.question{margin:0 0 26px}.choix{display:grid;gap:10px;margin:0 0 10px}.choix button{font:inherit;text-align:left;min-height:48px;padding:10px 16px;border-radius:14px;border:2px solid #2c3874;background:#141c46;color:#f2f5ff;cursor:pointer;overflow-x:auto}.choix .juste{border-color:#35d08a;background:#163d3f}.choix .faux{border-color:#ff8a9b;background:#40203c}.choix .passe{opacity:.55}.choix .juste::after{content:" ✓";font-weight:800}.choix .faux::after{content:" ✗";font-weight:800}
.erreurs{margin:36px 0 0;padding:4px 20px 18px;border:2px dashed #ffc83d;border-radius:18px;background:#111838}.erreurs h2{margin-top:16px}.erreurs form{display:grid;gap:14px}.erreurs label{display:grid;gap:6px;font-weight:700}.erreurs select,.erreurs textarea{font:inherit;font-weight:400;width:100%;min-height:48px;padding:10px 12px;border:1px solid #6b7bbd;border-radius:12px;background:#070b1f;color:#f2f5ff}.erreurs select:focus-visible,.erreurs textarea:focus-visible{outline:2px solid #ffc83d;outline-offset:2px}.erreurs form button{justify-self:start;background:#ffc83d;border-color:#ffc83d;color:#120d00}.erreurs form button:disabled{opacity:.6}.erreurs form p{margin:0}.anonyme{font-size:.92rem;color:#b9c3e2}details .signaler{font-size:.88rem;font-weight:400;padding:6px 14px;margin-top:4px}
.question details p{line-height:2.1}.score button{display:block;margin-top:10px}
.score{font-size:1.1rem;font-weight:700}.score button{font:inherit;font-size:.95rem;padding:9px 18px;border:0;border-radius:999px;background:#ffc83d;color:#1b1400;cursor:pointer}@media(min-width:600px){.choix{grid-template-columns:1fr 1fr}}
video{display:block;width:100%;max-height:75vh;margin:18px 0;border-radius:18px;background:#000}
.formule{overflow-x:auto;margin:4px 0 16px;padding:6px 14px;border-radius:14px;background:#141c46}
details{margin:12px 0;padding:12px 16px;border-radius:14px;background:#141c46}summary{cursor:pointer;font-weight:700;color:#ffc83d}details p{margin-top:10px}
.cartes{list-style:none;padding:0;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}.cartes a{display:block;height:100%;padding:14px 16px;border-radius:16px;background:#111838;color:#fff;text-decoration:none}.cartes a:hover{background:#1a2452}.cartes small{display:block;color:#ffc83d}.cartes span{display:block;margin-top:4px;color:#b9c3e2;font-size:.92rem;line-height:1.45}[hidden]{display:none!important}
header nav{display:flex;align-items:center;gap:10px}html,body{overflow-x:clip}header{position:sticky;top:0;z-index:20;padding-bottom:12px}header::before{content:"";position:absolute;z-index:-1;top:0;bottom:0;left:50%;width:100vw;margin-left:-50vw;background:rgba(7,11,31,.94);border-bottom:1px solid rgba(255,255,255,.08)}html{scroll-padding-top:84px}.classes b{font-size:1.5rem}.classes li{scroll-margin-top:60vh}.classes li:target a{outline:2px solid #ffc83d}.classes li:target b::after{content:"Ta classe";margin-left:10px;padding:3px 10px;border-radius:999px;background:#ffc83d;color:#120d00;font-size:.8rem;vertical-align:middle}
.fiche ul:not(.cartes){padding-left:22px;margin:0 0 14px}.fiche li{margin-bottom:6px}
.piege{margin:16px 0;padding:12px 16px;border-radius:14px;background:#3a2a12;color:#ffe9b8}.piege b{color:#ffc83d}.note{margin-top:28px;font-size:.9rem;color:#b9c3e2}
.fiche{overflow-x:clip}.fiche p:has(.mfrac),.fiche li:has(.mfrac){line-height:2.5}.formule,.tableau,details{position:relative;contain:paint}.groupe{display:flex;flex-wrap:wrap;justify-content:space-evenly;column-gap:28px}.groupe>div{max-width:100%;overflow-x:auto;overflow-y:hidden}.groupe .katex-display{margin:.55em 0}@media (max-width:480px){.groupe{font-size:.86rem}}.tableau{overflow-x:auto;margin:8px 0 18px;border-radius:14px;background:#111838}table{border-collapse:collapse;width:100%}th,td{padding:10px 12px;text-align:left;vertical-align:top;border-bottom:1px solid #26315f}tr:last-child>*{border-bottom:0}tr:first-child th,th{color:#ffd978}
.outils{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.puce{padding:5px 12px;border-radius:999px;background:#1a2452;font-size:.88rem}button{font:inherit;font-weight:700;min-height:44px;padding:8px 18px;border:1px solid #42508c;border-radius:999px;background:none;color:#fff;cursor:pointer}.relu{background:#163d3f;color:#8ff0c4;font-weight:700}html[data-choix=S] .serie[data-serie=L],html[data-choix=L] .serie[data-serie=S]{display:none}.serie{margin-top:36px;padding-top:4px;border-top:2px solid #2c3874}.serie h2{margin:22px 0 4px;font-size:1.5rem;color:#ffc83d}.serie h3{margin:24px 0 10px;font-size:1.15rem}.filtres{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}button[aria-pressed=true]{background:#ffc83d;border-color:#ffc83d;color:#120d00}
@media print{body,.formule,.tableau,details,.piege{background:#fff!important;color:#000!important}body{font-size:11.5pt}header,footer,.appel,.suite,.outils button,.vers-quiz,.erreurs,.signaler,.score,summary,.fil{display:none}.choix button{background:#fff!important;color:#000;border:1px solid #999;opacity:1}.question{break-inside:avoid}a,.piege b,th,tr:first-child th,.intro,.note{color:#000}.formule,.piege,details,.tableau{border:1px solid #999;break-inside:avoid}h2{break-after:avoid}.puce{background:none;border:1px solid #999}}
.appel{margin:44px 0 10px;padding:4px 22px 24px;border-radius:22px;background:#1a2768}.bouton{display:inline-block;margin-top:6px;padding:13px 24px;border-radius:999px;background:#ffc83d;color:#120d00;font-weight:800;text-decoration:none}
a:focus-visible,summary:focus-visible,button:focus-visible{outline:2px solid #ffc83d;outline-offset:3px}footer{font-size:.9rem;padding-bottom:40px}` + fs.readFileSync(path.join(RACINE, "src/effets.css"), "utf8"));
// Les mêmes effets que l'accueil, pour les pages sans React.
require("esbuild").buildSync({ stdin: { contents: 'import { effets } from "./effets.js"; effets();', resolveDir: path.join(RACINE, "src") }, bundle: true, minify: true, format: "iife", outfile: path.join(DIST, "effets.js") });
const katex = path.dirname(require.resolve("katex/package.json"));
fs.mkdirSync(path.join(DIST, "cours/katex"), { recursive: true });
fs.copyFileSync(path.join(katex, "dist/katex.min.css"), path.join(DIST, "cours/katex/katex.min.css"));
fs.cpSync(path.join(katex, "dist/fonts"), path.join(DIST, "cours/katex/fonts"), { recursive: true, filter: (f) => !/\.(ttf|woff)$/.test(f) });

const recente = fiches.map((v) => v.date).sort().at(-1);
const adresse = (u, d) => `  <url><loc>${SITE}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`;
fs.writeFileSync(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[adresse("/"), adresse("/cours/", recente), ...parClasse.map(([c]) => adresse(`/cours/${c}/`, recente)), ...fiches.map((v) => adresse(`/cours/${v.slug}/`, v.date)),
  ...(revisions.length ? [adresse("/fiches/"), ...CLASSES.filter(([c]) => revisions.some((x) => x.cle === c)).map(([c]) => adresse(`/fiches/${c}/`)), ...revisions.map((x) => adresse(x.url))] : [])].join("\n")}\n</urlset>\n`);
console.log(fiches.length + " pages de cours et " + revisions.length + " fiches de révision créées");
