// Crée les pages publiques des cours en vidéo (/cours/ et /cours/<slug>/) et le plan du site,
// à partir des textes des vidéos (outils/videos/sujets et histoires). Lancé après « vite build » :
// une nouvelle vidéo obtient donc sa page toute seule. Une fiche illisible est ignorée, sans bloquer le site.
const fs = require("fs"), path = require("path");
const RACINE = path.join(__dirname, ".."), DIST = path.join(RACINE, "dist"), SITE = "https://www.parlonsetude.com";
const e = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const nu = (s) => String(s ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const NOMS = { Maths: "Mathématiques", "Physique-Chimie": "Physique-Chimie", SVT: "SVT", Français: "Français", Philo: "Philosophie", "Histoire-Géo": "Histoire-Géographie", Anglais: "Anglais", Autre: "Méthode" };

const fiches = [];
for (const dossier of ["sujets", "histoires"]) {
  const d = path.join(__dirname, "videos", dossier);
  for (const f of fs.existsSync(d) ? fs.readdirSync(d).filter((x) => /^\d{4}-\d\d-\d\d.*\.cjs$/.test(x)).sort().reverse() : []) {
    try {
      for (const v of require(path.join(d, f))) {
        if (!/^[\w-]+$/.test(v.slug) || !v.post?.title || fiches.some((x) => x.slug === v.slug)) continue;
        if (!fs.existsSync(path.join(DIST, "videos", v.slug + ".mp4"))) continue;
        fiches.push({ ...v, date: f.slice(0, 10) });
      }
    } catch (err) { console.warn("Page ignorée (" + f + ") : " + err.message); }
  }
}

function page({ url, titre, desc, corps, donnees, type = "website" }) {
  return `<!DOCTYPE html>
<html lang="fr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${e(titre)}</title><meta name="description" content="${e(desc)}"><link rel="canonical" href="${SITE}${url}">
<meta name="theme-color" content="#070b1f"><meta property="og:type" content="${type}"><meta property="og:locale" content="fr_FR"><meta property="og:site_name" content="Parlons Études">
<meta property="og:title" content="${e(titre)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${SITE}/og-image.jpg">
<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="stylesheet" href="/cours/katex/katex.min.css"><link rel="stylesheet" href="/cours/cours.css">
<script type="application/ld+json">${json(donnees)}</script></head><body>
<header><a class="marque" href="/">Parlons <span>Études</span></a><a class="lien" href="/cours/">Tous les cours</a></header>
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
const carte = (v) => `<li><a href="/cours/${v.slug}/"><small>${e(NOMS[v.post.matiere] || v.post.matiere)}</small><b>${e(v.post.title)}</b></a></li>`;

for (const v of fiches) {
  const url = `/cours/${v.slug}/`, matiere = NOMS[v.post.matiere] || v.post.matiere;
  const desc = nu(v.post.body || v.post.title).slice(0, 155);
  const autres = [...fiches.filter((x) => x !== v && x.post.matiere === v.post.matiere), ...fiches.filter((x) => x.post.matiere !== v.post.matiere)].slice(0, 4);
  ecrire(url, page({
    url, titre: v.post.title + " – Parlons Études", desc, type: "video.other",
    donnees: { "@context": "https://schema.org", "@type": "VideoObject", name: v.post.title, description: desc, uploadDate: v.date + "T08:00:00+00:00", contentUrl: `${SITE}/videos/${v.slug}.mp4`, thumbnailUrl: SITE + "/og-image.jpg", inLanguage: "fr", educationalUse: "Révision", about: matiere, publisher: { "@type": "Organization", name: "Parlons Études", url: SITE + "/" } },
    corps: `<article><p class="fil"><a href="/cours/">Cours</a> › ${e(matiere)}</p><h1>${e(v.post.title)}</h1><p class="intro">${e(v.post.body)}</p>
<video src="/videos/${v.slug}.mp4#t=0.5" controls playsinline preload="metadata"></video>
<div class="cours">${cours(v)}</div></article><section><h2>À voir ensuite</h2><ul class="cartes">${autres.map(carte).join("")}</ul></section>`,
  }));
}
const matieres = Object.keys(NOMS).filter((m) => fiches.some((v) => v.post.matiere === m));
ecrire("/cours/", page({
  url: "/cours/", titre: "Cours en vidéo pour le lycée – Parlons Études",
  desc: "Des cours courts en vidéo pour les lycéens du Sénégal : maths, physique-chimie, SVT, français, philosophie et histoire-géographie. Gratuit et sans compte.",
  donnees: { "@context": "https://schema.org", "@type": "ItemList", itemListElement: fiches.map((v, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/cours/${v.slug}/`, name: v.post.title })) },
  corps: `<h1>Cours en vidéo pour le lycée</h1><p class="intro">Une notion, une vidéo courte et le cours écrit. Gratuit, sans compte.</p>${matieres.map((m) => `<section><h2>${e(NOMS[m])}</h2><ul class="cartes">${fiches.filter((v) => v.post.matiere === m).map(carte).join("")}</ul></section>`).join("")}`,
}));

// Style et polices des formules
fs.writeFileSync(path.join(DIST, "cours/cours.css"), `*{box-sizing:border-box;margin:0}body{font:17px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif;background:#070b1f;color:#f2f5ff}
header,main,footer{max-width:760px;margin:0 auto;padding:16px 20px}header{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:calc(16px + env(safe-area-inset-top,0px))}
a{color:#a9bbff}.marque{font-size:1.3rem;font-weight:800;color:#fff;text-decoration:none}.marque span{color:#ffc83d}
h1{font-size:clamp(1.6rem,6vw,2.3rem);line-height:1.2;margin:8px 0 10px;text-wrap:balance}h2{font-size:1.25rem;margin:32px 0 10px}p{margin:0 0 12px}.intro,.fil,footer{color:#b9c3e2}.fil{font-size:.9rem}
video{display:block;width:100%;max-height:75vh;margin:18px 0;border-radius:18px;background:#000}
.formule{overflow-x:auto;margin:4px 0 16px;padding:6px 14px;border-radius:14px;background:#141c46}
details{margin:12px 0;padding:12px 16px;border-radius:14px;background:#141c46}summary{cursor:pointer;font-weight:700;color:#ffc83d}details p{margin-top:10px}
.cartes{list-style:none;padding:0;display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}.cartes a{display:block;height:100%;padding:14px 16px;border-radius:16px;background:#111838;color:#fff;text-decoration:none}.cartes a:hover{background:#1a2452}.cartes small{display:block;color:#ffc83d}
.appel{margin:44px 0 10px;padding:4px 22px 24px;border-radius:22px;background:#1a2768}.bouton{display:inline-block;margin-top:6px;padding:13px 24px;border-radius:999px;background:#ffc83d;color:#120d00;font-weight:800;text-decoration:none}
a:focus-visible,summary:focus-visible{outline:2px solid #ffc83d;outline-offset:3px}footer{font-size:.9rem;padding-bottom:40px}`);
const katex = path.dirname(require.resolve("katex/package.json"));
fs.mkdirSync(path.join(DIST, "cours/katex"), { recursive: true });
fs.copyFileSync(path.join(katex, "dist/katex.min.css"), path.join(DIST, "cours/katex/katex.min.css"));
fs.cpSync(path.join(katex, "dist/fonts"), path.join(DIST, "cours/katex/fonts"), { recursive: true, filter: (f) => !/\.(ttf|woff)$/.test(f) });

const recente = fiches.map((v) => v.date).sort().at(-1);
const adresse = (u, d) => `  <url><loc>${SITE}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`;
fs.writeFileSync(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[adresse("/"), adresse("/cours/", recente), ...fiches.map((v) => adresse(`/cours/${v.slug}/`, v.date))].join("\n")}\n</urlset>\n`);
console.log(fiches.length + " pages de cours créées");
