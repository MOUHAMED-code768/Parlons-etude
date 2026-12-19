// Liste les vidéos déjà faites (pour ne jamais refaire le même sujet) : node catalogue.cjs
const fs = require("fs"), path = require("path");
const V = require("./index.cjs");
for (const v of V) console.log([v.fichier, v.slug, v.post?.matiere, v.post?.title, v.puce].join(" | "));
// Vidéos « histoire » (histoires/AAAA-MM-JJ.cjs)
const H = path.join(__dirname, "histoires"); let n = 0;
for (const f of fs.existsSync(H) ? fs.readdirSync(H).filter((x) => x.endsWith(".cjs")).sort() : []) {
  for (const v of require(path.join(H, f))) { console.log(["histoires/" + f, v.slug, v.post?.matiere, v.post?.title, "histoire"].join(" | ")); n++; }
}
console.log(V.length + " fiches, " + n + " histoires");
