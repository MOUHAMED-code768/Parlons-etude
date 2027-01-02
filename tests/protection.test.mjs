// Rejoue les règles de protection sur une base PostgreSQL locale en mémoire (jamais la vraie base).
// Toutes les migrations du dépôt sont appliquées, puis les élèves agissent avec leurs vrais droits.
// Lancer : npm i --no-save @electric-sql/pglite && node --test "tests/*.test.mjs"
import { test, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const dossier = new URL("../supabase/migrations/", import.meta.url);
const lire = (f) => fs.readFileSync(new URL(f, dossier), "utf8").replace(/create extension if not exists pg_net;/, "");
const NOUVELLES = ["20261231_protection_eleves.sql", "20261231_vocaux_formats.sql", "20270102_erreurs_fiches.sql"];
const ORDRE = ["20261217_photos_profils.sql", "20261218_algorithme_fil_v2.sql", "20261218_messages_prives_suppression_compte.sql",
  "20261219_demandes_de_message.sql", "20261219_fil_v3_tiktok.sql", "20261227_appels.sql", "20261228_non_lus_et_push.sql", "20261229_audit_securite.sql"];
const id = (n) => "00000000-0000-0000-0000-" + String(n).padStart(12, "0");
let db, ADMIN, ancien, suite = 1;

const q = (sql, p) => db.query(sql, p).then((r) => r.rows);
async function comme(uid, sql, p) {
  await db.query("select set_config('test.uid', $1, false)", [uid]);
  await db.exec("set role authenticated");
  try { return await q(sql, p); } finally { await db.exec("reset role"); await db.query("select set_config('test.uid', '', false)"); }
}
async function eleve() {
  const u = id(suite++);
  await q("insert into auth.users (id, raw_user_meta_data) values ($1, $2)", [u, { username: "eleve" + suite, full_name: "Test", niveau: "Seconde", serie: "Scientifique" }]);
  return u;
}
const ouvrir = (de, vers) => comme(de, "select public.ouvrir_discussion($1) as g", [vers]).then((r) => r[0].g);
const ecrire = (de, g) => comme(de, "insert into public.messages (group_id, kind, body) values ($1, 'texte', 'Salut') returning id", [g]).then((r) => r[0].id);
const effacerMsg = (u, m) => comme(u, "delete from public.messages where id = $1 returning id", [m]).then((r) => assert.equal(r.length, 1));
const signaler = (u, m) => comme(u, "insert into public.reports (message_id, reason) values ($1, 'insultes')", [m]);
const refuser = (u, g) => comme(u, "select public.refuser_demande($1)", [g]);
const preuves = () => comme(ADMIN, "select * from public.preuves_a_traiter()");
const effacerFichier = (u, nom) => comme(u, "delete from storage.objects where name = $1 returning name", [nom]).then((r) => r.length);
async function amis() {
  const [a, b] = [await eleve(), await eleve()];
  await comme(a, "insert into public.follows (followed_id) values ($1)", [b]);
  await comme(b, "insert into public.follows (followed_id) values ($1)", [a]);
  return [a, b, await ouvrir(a, b)];
}
async function vocal(a, g, nom = `${g}/${a}-1.webm`) {
  if (nom.includes(a)) await comme(a, "insert into storage.objects (bucket_id, name) values ('audios', $1)", [nom]);
  const [m] = await comme(a, "insert into public.messages (group_id, kind, audio_path, duration_seconds) values ($1, 'audio', $2, 5) returning id", [g, nom]);
  return [m.id, nom];
}

before(async () => {
  db = new PGlite();
  await db.exec(fs.readFileSync(new URL("base.sql", import.meta.url), "utf8"));
  assert.deepEqual(fs.readdirSync(dossier).sort(), [...ORDRE, ...NOUVELLES].sort(), "nouvelle migration : l'ajouter à la liste");
  for (const f of ORDRE) await db.exec(lire(f));
  ADMIN = await eleve();
  await q("insert into public.admins values ($1)", [ADMIN]);
  const [a, b] = [await eleve(), await eleve()];
  const g = await ouvrir(a, b);
  ancien = { a, b, g, m: await ecrire(a, g) };
  await signaler(b, ancien.m);
  for (const f of [...NOUVELLES, ...NOUVELLES]) await db.exec(lire(f)); // relançables
});

test("une demande refusée ne peut pas être renvoyée", async () => {
  const [a, b] = [await eleve(), await eleve()];
  const g = await ouvrir(a, b);
  await ecrire(a, g); await refuser(b, g);
  await assert.rejects(ouvrir(a, b), /déjà envoyé une demande/);
  assert.ok(await ouvrir(b, a), "l'autre peut écrire s'il change d'avis");
});

test("après 30 jours, ou une fois amis, on peut réécrire", async () => {
  const [a, b, c] = [await eleve(), await eleve(), await eleve()];
  for (const x of [b, c]) await refuser(x, await ouvrir(a, x));
  await q("update public.demandes_journal set cree_le = now() - interval '31 days' where de = $1 and vers = $2", [a, b]);
  await ecrire(a, await ouvrir(a, b));
  await comme(a, "insert into public.follows (followed_id) values ($1)", [c]);
  await comme(c, "insert into public.follows (followed_id) values ($1)", [a]);
  const g = await ouvrir(a, c);
  await ecrire(a, g); await ecrire(a, g);
});

test("supprimer son message n'en donne pas un second", async () => {
  const [a, b] = [await eleve(), await eleve()];
  const g = await ouvrir(a, b);
  await effacerMsg(a, await ecrire(a, g));
  await assert.rejects(ecrire(a, g), /Attends que ta demande/);
  await comme(b, "select public.accepter_demande($1)", [g]);
  await ecrire(a, g); await ecrire(b, g);
});

test("demande et signalement antérieurs à la mise à jour", async () => {
  await effacerMsg(ancien.a, ancien.m);
  await assert.rejects(ecrire(ancien.a, ancien.g), /Attends que ta demande/);
  assert.ok((await preuves()).some((v) => v.auteur_id === ancien.a && v.texte === "Salut"));
});

test("les demandes refusées comptent dans la limite de 15 par jour", async () => {
  const a = await eleve();
  for (let i = 0; i < 15; i++) { const b = await eleve(); await refuser(b, await ouvrir(a, b)); }
  await assert.rejects(ouvrir(a, await eleve()), /beaucoup de demandes/);
});

test("un message signalé reste visible par la modération s'il est effacé", async () => {
  const [a, b, g] = await amis();
  const [m, nom] = await vocal(a, g);
  await signaler(b, m);
  await effacerMsg(a, m);
  assert.equal(await effacerFichier(a, nom), 0, "l'auteur ne peut pas effacer le fichier");
  const v = (await preuves()).find((x) => x.auteur_id === a);
  assert.equal(v.chemin, nom); assert.equal(v.motif, "insultes");
  assert.equal((await comme(ADMIN, "select name from storage.objects where bucket_id = 'audios'")).length, 1, "seulement le vocal signalé");
  assert.equal(await effacerFichier(ADMIN, nom), 1);
  await comme(ADMIN, "select public.classer_preuve($1)", [v.id]);
  assert.ok(!(await preuves()).some((x) => x.auteur_id === a));
});

test("signaler puis refuser la demande garde la preuve", async () => {
  const [a, b] = [await eleve(), await eleve()];
  const g = await ouvrir(a, b);
  await signaler(b, await ecrire(a, g)); await refuser(b, g);
  assert.ok((await preuves()).some((v) => v.auteur_id === a));
});

test("publication signalée puis effacée", async () => {
  const [a, b] = [await eleve(), await eleve()];
  const nom = a + "/1.jpg";
  await comme(a, "insert into storage.objects (bucket_id, name) values ('medias', $1)", [nom]);
  const [p] = await comme(a, "insert into public.posts (title, kind, media_path) values ('Titre', 'photo', $1) returning id", [nom]);
  await comme(b, "insert into public.post_reports (post_id, reason) values ($1, 'violent')", [p.id]);
  await comme(a, "delete from public.posts where id = $1", [p.id]);
  assert.equal(await effacerFichier(a, nom), 0);
  assert.equal((await preuves()).find((v) => v.auteur_id === a).chemin, nom);
});

test("modération : supprimer ou ignorer ne laisse pas de copie", async () => {
  const [a, b, g] = await amis();
  for (const supprimer of [true, false]) {
    const m = await ecrire(a, g);
    await signaler(b, m);
    const [r] = await comme(ADMIN, "select id from public.reports where message_id = $1", [m]);
    await comme(ADMIN, "select public.traiter_signalement_message($1, $2)", [r.id, supprimer]);
    assert.equal((await q("select 1 from public.preuves where source_id = $1", [m])).length, 0);
    assert.equal((await q("select 1 from public.messages where id = $1", [m])).length, supprimer ? 0 : 1);
  }
});

test("sans signalement, l'élève efface librement message et fichier", async () => {
  const [a, , g] = await amis();
  const [m, nom] = await vocal(a, g);
  await effacerMsg(a, m);
  assert.equal(await effacerFichier(a, nom), 1);
});

test("un message ne peut pas faire retenir ni effacer le fichier d'un autre", async () => {
  const [a, b, g] = await amis();
  const [, nom] = await vocal(b, g);
  const [m] = await vocal(a, g, nom); // a désigne le fichier de b
  await signaler(b, m);
  assert.equal((await q("select chemin from public.preuves where source_id = $1", [m]))[0].chemin, null);
  assert.equal(await effacerFichier(b, nom), 1);
});

test("suspension : écritures refusées, puis rétablies", async () => {
  const [a, b, g] = await amis();
  const c = await eleve();
  const [p] = await comme(b, "insert into public.posts (title) values ('Astuce') returning id");
  await assert.rejects(comme(b, "select public.suspendre_eleve($1, 7)", [a]), /Réservé/);
  await assert.rejects(comme(ADMIN, "select public.suspendre_eleve($1, 7)", [ADMIN]), /ne peut pas/);
  await comme(ADMIN, "select public.suspendre_eleve($1, 7, 'insultes')", [a]);
  for (const [sql, v] of [["insert into public.posts (title) values ('Test')"], ["insert into public.post_comments (post_id, body) values ($1, 'x')", [p.id]],
    ["insert into public.groups (name, type) values ('Groupe', 'public')"], ["insert into public.follows (followed_id) values ($1)", [c]],
    ["insert into public.messages (group_id, kind, body) values ($1, 'texte', 'x')", [g]], ["select public.lancer_appel($1, false)", [b]],
    ["select public.maj_profil('Nouveau', 'Seconde', 'Scientifique', 'x', null)"], ["select public.ouvrir_discussion($1)", [c]]])
    await assert.rejects(comme(a, sql, v), /suspendu jusqu'au/, sql);
  assert.ok((await comme(a, "select id from public.posts")).length, "il peut encore lire");
  await comme(ADMIN, "select public.suspendre_eleve($1, 0)", [a]);
  await ecrire(a, g);
  await comme(a, "select public.lancer_appel($1, false)", [b]);
});

test("un élève suspendu et signalé peut supprimer son compte", async () => {
  const [a, b, g] = await amis();
  await signaler(b, await ecrire(a, g));
  await comme(a, "insert into public.posts (title) values ('Titre')");
  await comme(ADMIN, "select public.suspendre_eleve($1, 30)", [a]);
  const [{ username }] = await q("select username from public.profiles where id = $1", [a]);
  await comme(a, "select public.supprimer_mon_compte()");
  assert.equal((await q("select 1 from auth.users where id = $1", [a])).length, 0);
  const v = (await preuves()).find((x) => x.auteur === username);
  assert.equal(v.auteur_id, null);
});

test("un élève n'accède à aucun outil de modération", async () => {
  const a = await eleve();
  for (const t of ["demandes_journal", "suspensions", "preuves"]) {
    await assert.rejects(comme(a, "select * from public." + t), /permission denied/);
    await assert.rejects(comme(a, "delete from public." + t), /permission denied/);
  }
  for (const f of ["preuves_a_traiter()", "suspensions_en_cours()", `classer_preuve('${a}')`, `detail_signalement_message('${a}')`])
    await assert.rejects(comme(a, "select * from public." + f), /Réservé/);
  await assert.rejects(comme(a, `select public.copier_preuve('post', '${a}', 'x')`), /permission denied/);
});

test("les vocaux n'acceptent que de l'audio", async () => {
  const [b] = await q("select allowed_mime_types as t from storage.buckets where id = 'audios'");
  assert.ok(b.t.length && b.t.every((x) => x.startsWith("audio/")));
});

test("erreurs des fiches : un visiteur signale, seule la modération lit et classe", async () => {
  const a = await eleve();
  const visiteur = async (sql, p) => { await db.exec("set role anon"); try { return await q(sql, p); } finally { await db.exec("reset role"); } };
  const SIGNALER = "select public.signaler_erreur($1, $2, $3, $4)";
  await visiteur(SIGNALER, ["philo-terminale-etat", 2, "reponse", "  La date est fausse  "]);
  await comme(a, SIGNALER, ["philo-terminale-etat", null, "faute", " "]);
  for (const role of [(s) => visiteur(s), (s) => comme(a, s)]) {
    for (const s of ["select * from public.erreurs_fiches", "insert into public.erreurs_fiches (page, motif) values ('abc', 'autre')", "delete from public.erreurs_fiches"]) await assert.rejects(role(s), /permission denied/);
    await assert.rejects(role("select * from public.erreurs_a_traiter()"), /permission denied|Réservé/);
    await assert.rejects(role("select public.classer_erreur(gen_random_uuid())"), /permission denied|Réservé/);
  }
  for (const faux of [["<script>", 1, "reponse", ""], ["abc", 99, "reponse", ""], ["abc", 1, "nimporte", ""], ["abc", 1, "autre", "x".repeat(301)], [null, 1, "autre", ""]]) await assert.rejects(visiteur(SIGNALER, faux));
  const l = await comme(ADMIN, "select * from public.erreurs_a_traiter()");
  assert.deepEqual(l.map((x) => [x.question, x.motif, x.message]).sort(), [[2, "reponse", "La date est fausse"], [null, "faute", null]].sort());
  for (const x of l) await comme(ADMIN, "select public.classer_erreur($1)", [x.id]);
  assert.equal((await comme(ADMIN, "select * from public.erreurs_a_traiter()")).length, 0);
});

test("erreurs des fiches : plafonds par fiche, par jour et au total", async () => {
  const envoyer = (page) => q("select public.signaler_erreur($1, 1, 'reponse', '')", [page]);
  const remplir = (n, page, age) => q("insert into public.erreurs_fiches (page, motif, cree_le) select $2, 'autre', now() - $3::interval from generate_series(1, $1::int)", [n, page, age]);
  await remplir(20, "fiche-a", "1 minute");
  await assert.rejects(envoyer("fiche-a"), /TROP_DE_SIGNALEMENTS/);
  await envoyer("fiche-b");
  await remplir(179, "fiche-c", "2 hours");
  await assert.rejects(envoyer("fiche-d"), /TROP_DE_SIGNALEMENTS/);
  await q("delete from public.erreurs_fiches");
  await remplir(1000, "fiche-c", "3 days");
  await assert.rejects(envoyer("fiche-d"), /TROP_DE_SIGNALEMENTS/);
  await q("delete from public.erreurs_fiches");
});
