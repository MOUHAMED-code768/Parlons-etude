// SQL qui donne à chaque publication vidéo sa vraie classe : node classes-sql.cjs (toutes les vidéos)
const C = require("./classes.cjs"), NOM = { seconde: "Seconde", premiere: "Première", terminale: "Terminale" }, SERIE = { S: "Scientifique", L: "Littéraire" };
const q = (s) => (s ? "'" + s + "'" : "null::text");
module.exports = (slugs) => `update public.posts p set niveau = t.niveau, serie = t.serie
from (values
${slugs.map((s) => { if (!C[s]) throw new Error("vidéo sans classe : " + s); const [c, serie] = C[s]; return `('/videos/${s}.mp4', ${q(c.length === 3 ? "" : NOM[c[0]])}, ${q(SERIE[serie])})`; }).join(",\n")}
) as t(media_path, niveau, serie)
where p.media_path = t.media_path and p.kind = 'video' and p.user_id = (select id from public.profiles where username = 'Met')
returning p.media_path, p.niveau, p.serie;`;
if (require.main === module) console.log(module.exports(Object.keys(C)));
