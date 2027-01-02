// Affiche le SQL qui publie les vidéos d'un fichier de sujets dans le fil (compte @Met) :
//   node publier.cjs sujets/AAAA-MM-JJ.cjs
// À exécuter sur la base Supabase (projet shtrygqhuyopbzhamgqv) une fois le site déployé
// (les fichiers public/videos/<slug>.mp4 doivent répondre sur https://www.parlonsetude.com/videos/...).
// Une vidéo déjà publiée (même media_path) n'est pas republiée.
const path = require("path");
const V = require(path.resolve(process.argv[2]));
const q = (s) => "'" + String(s).replace(/'/g, "''") + "'";
const MATIERES = ["Maths", "Physique-Chimie", "SVT", "Français", "Philo", "Histoire-Géo", "Anglais", "Autre"];
const lignes = V.map((v, i) => {
  if (!v.post?.title || !MATIERES.includes(v.post.matiere)) throw new Error("post incomplet pour " + v.slug);
  if (v.post.title.length < 3 || v.post.title.length > 120 || (v.post.body || "").length > 1000) throw new Error("titre/texte trop long : " + v.slug);
  return `(${q(v.post.title)}, ${q(v.post.body || "")}, ${q(v.post.matiere)}, ${q("/videos/" + v.slug + ".mp4")}, now() - interval '${(V.length - 1 - i) * 7} minutes')`;
});
console.log(`insert into public.posts (user_id, title, body, matiere, kind, media_path, created_at)
select (select id from public.profiles where username = 'Met'), t.title, t.body, t.matiere, 'video', t.media_path, t.created_at
from (values
${lignes.join(",\n")}
) as t(title, body, matiere, media_path, created_at)
where not exists (select 1 from public.posts p where p.media_path = t.media_path)
returning id, title, media_path;`);
// À l'ajout, la base copie la classe du compte @Met : on remet ensuite celle de la vidéo (classes.cjs).
// Plusieurs classes → la principale ; toutes les classes ou les deux séries → vide.
console.log("\n" + require("./classes-sql.cjs")(V.map((v) => v.slug)));
