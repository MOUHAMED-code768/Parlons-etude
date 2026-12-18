// Liste les vidéos déjà faites (pour ne jamais refaire le même sujet) : node catalogue.cjs
const V = require("./index.cjs");
for (const v of V) console.log([v.fichier, v.slug, v.post?.matiere, v.post?.title, v.puce].join(" | "));
console.log(V.length + " vidéos");
