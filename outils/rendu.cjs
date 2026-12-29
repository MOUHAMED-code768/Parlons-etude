// Transforme les fiches (fiches/*.md) en HTML. Utilisé par outils/pages.cjs à la construction du site
// et par api/fiche.mjs pour les fiches payantes.
const e = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Format : « # slug | matière | séries | titre », « > résumé », « ## partie », « - point », « $$formule$$ »,
// « | a | b | » (tableau), « ! piège », « ? exercice » suivi de « = corrigé ». Formules en ligne entre $…$.
const katexLib = require("katex");
const formule = (t, displayMode) => katexLib.renderToString(t, { displayMode, throwOnError: true, strict: "ignore" });
const ligne = (t) => t.split(/(\$[^$]+\$)/).map((x) => /^\$.+\$$/.test(x) ? formule(x.slice(1, -1), false)
  : e(x)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^\w*])\*([^*<>]+)\*/g, "$1<i>$2</i>");
function corpsFiche(lignes) {
  const html = []; let bloc = null;
  const fermer = () => { if (bloc) html.push(bloc.type === "ul" ? `<ul>${bloc.l.join("")}</ul>` : `<div class="tableau"><table>${bloc.l.join("")}</table></div>`); bloc = null; };
  const ajouter = (type, x) => { if (bloc?.type !== type) { fermer(); bloc = { type, l: [] }; } bloc.l.push(x(bloc.l.length)); };
  for (const l of lignes) {
    if (!l.trim()) continue;
    if (l.startsWith("- ")) { ajouter("ul", () => `<li>${ligne(l.slice(2))}</li>`); continue; }
    if (l.startsWith("|")) { ajouter("table", (n) => `<tr>${l.replace(/^\||\|\s*$/g, "").split("|").map((c, i) => { const b = n === 0 || i === 0 ? "th" : "td"; return `<${b}>${ligne(c.trim())}</${b}>`; }).join("")}</tr>`); continue; }
    fermer();
    if (l.startsWith("## ")) html.push(`<h2>${ligne(l.slice(3))}</h2>`);
    else if (/^\$\$.+\$\$$/.test(l)) html.push(`<div class="formule groupe">${l.slice(2, -2).split(/\\qquad/).map((f) => `<div>${formule(f.trim(), true)}</div>`).join("")}</div>`);
    else if (l.startsWith("! ")) html.push(`<p class="piege"><b>Piège.</b> ${ligne(l.slice(2))}</p>`);
    else if (l.startsWith("? ")) html.push(`<h2>Exercice</h2><p>${ligne(l.slice(2))}</p>`);
    else if (l.startsWith("= ")) html.push(`<details><summary>Voir le corrigé</summary><p>${ligne(l.slice(2))}</p></details>`);
    else html.push(`<p>${ligne(l)}</p>`);
  }
  fermer();
  return html.join("\n");
}
// Une fiche illisible est ignorée et signalée, sans bloquer les autres.
function lireFiches(texte, accepte = () => true) {
  const l = [];
  for (const morceau of texte.split(/^# /m).slice(1)) {
    const [tete, ...lignes] = morceau.split("\n");
    try {
      const [slug, matiere, series, titre] = tete.split(" | ").map((x) => x.trim());
      if (!/^[\w-]+$/.test(slug) || !titre || !accepte({ slug, matiere }) || l.some((x) => x.slug === slug)) throw new Error("en-tête incorrect");
      const resume = lignes.find((x) => x.startsWith("> "))?.slice(2) || titre;
      l.push({ slug, matiere, series, titre, resume, parties: lignes.filter((x) => x.startsWith("## ")).map((x) => ligne(x.slice(3))), html: corpsFiche(lignes.filter((x) => !x.startsWith("> "))) });
    } catch (err) { console.warn("Fiche ignorée (" + tete.slice(0, 50) + ") : " + err.message); }
  }
  return l;
}
module.exports = { e, ligne, lireFiches };
