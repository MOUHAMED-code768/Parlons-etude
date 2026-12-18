// Toutes les vidéos : un fichier par jour dans sujets/ (AAAA-MM-JJ.cjs), chacun exporte un tableau de vidéos.
const fs = require("fs"), path = require("path");
const dossier = path.join(__dirname, "sujets");
const VIDEOS = [];
for (const f of fs.readdirSync(dossier).filter((x) => x.endsWith(".cjs")).sort()) {
  for (const v of require(path.join(dossier, f))) VIDEOS.push({ ...v, fichier: f });
}
const slugs = new Set();
for (const v of VIDEOS) { if (slugs.has(v.slug)) throw new Error("slug en double : " + v.slug); slugs.add(v.slug); }
module.exports = VIDEOS;
module.exports.FIN = { dit: "Retrouve d'autres fiches sur parlons étude point com. Enregistre cette vidéo, et partage-la à ta classe !" };
