import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import { confirmer } from "./Dialogues.jsx";
import { BoutonEcrire } from "./Prives.jsx";
import { Avatar, urlsAvatars, preparerPhoto } from "./avatar.jsx";

const NIVEAUX = ["Seconde", "Première", "Terminale"];
const SERIES = ["Scientifique", "Littéraire"];

function depuis(d) {
  const s = Math.max(1, Math.round((Date.now() - new Date(d)) / 1000));
  if (s < 3600) return Math.max(1, Math.round(s / 60)) + " min";
  if (s < 86400) return Math.round(s / 3600) + " h";
  return Math.round(s / 86400) + " j";
}

function enLigne(p) {
  return !!p && p.visible && Date.now() - new Date(p.vu_le).getTime() < 150000;
}

function messageErreur(error) {
  const m = error?.message || "";
  if (error?.code === "PGRST202" || /maj_profil/.test(m) || /avatar_path|bio/.test(m))
    return "La mise à jour de la base de données n’est pas encore installée. Contacte l’équipe.";
  if (/Failed to fetch|Load failed|NetworkError/i.test(m)) return "Pas de connexion. Vérifie ton réseau et réessaie.";
  if (/Nom invalide/.test(m)) return "Ton nom doit faire entre 2 et 80 caractères.";
  return "Enregistrement impossible. Réessaie.";
}

// Bloc d'en-tête commun à « Moi » et au profil d'un élève.
export function EnteteProfil({ profil, photo, prof, stats, enLigneMaintenant, role, children }) {
  return (
    <div className="carte moi">
      <Avatar nom={profil.username} url={photo} taille="grand" />
      <h2>
        {profil.full_name || "@" + profil.username}
        {prof && <span className="prof" title="Professeur vérifié">✓ Prof</span>}
        {enLigneMaintenant && <span className="en-ligne" title="En ligne" role="img" aria-label="En ligne" />}
      </h2>
      <p>@{profil.username}</p>
      <p>{[role, profil.niveau, profil.serie].filter(Boolean).join(" · ")}</p>
      {profil.bio && <p className="bio">{profil.bio}</p>}
      <div className="stats">
        <div><b>{stats?.abonnes ?? 0}</b><span>abonnés</span></div>
        <div><b>{stats?.abonnements ?? 0}</b><span>abonnements</span></div>
        <div><b>{stats?.publications ?? 0}</b><span>publications</span></div>
        <div><b>{stats?.j_aime_recus ?? 0}</b><span>J’aime reçus</span></div>
      </div>
      {children}
    </div>
  );
}

export function ProfilEleve({ id, user, retour, ecrire }) {
  const [profil, setProfil] = useState(undefined);
  const [photo, setPhoto] = useState(null);
  const [stats, setStats] = useState(null);
  const [prof, setProf] = useState(false);
  const [pres, setPres] = useState(null);
  const [suit, setSuit] = useState(false);
  const [posts, setPosts] = useState(null);
  const [msg, setMsg] = useState("");
  const [meSuit, setMeSuit] = useState(false);
  const [bloque, setBloque] = useState(false);

  useEffect(() => {
    let actif = true;
    (async () => {
      const { data: p, error } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
      if (!actif) return;
      if (error || !p) { setProfil(null); return; }
      setProfil(p);
      if (p.avatar_path) urlsAvatars([p.avatar_path]).then((o) => actif && setPhoto(o[p.avatar_path] || null));
      const [st, tp, pr, f, ps, r, bl] = await Promise.all([
        supabase.rpc("stats_profils", { p_ids: [id] }),
        supabase.from("teacher_profiles").select("statut").eq("user_id", id).eq("statut", "valide").maybeSingle(),
        supabase.from("presence").select("vu_le, visible").eq("user_id", id).maybeSingle(),
        supabase.from("follows").select("followed_id").eq("follower_id", user.id).eq("followed_id", id).maybeSingle(),
        supabase.from("posts").select("id, title, matiere, kind, created_at").eq("user_id", id).order("created_at", { ascending: false }).limit(30),
        supabase.from("follows").select("follower_id").eq("follower_id", id).eq("followed_id", user.id).maybeSingle(),
        supabase.from("blocks").select("blocked_id").eq("blocker_id", user.id).eq("blocked_id", id).maybeSingle(),
      ]);
      if (!actif) return;
      setStats((st.data || [])[0] || null);
      setProf(!!tp.data);
      setPres(pr.data || null);
      setSuit(!!f.data);
      setPosts(ps.data || []);
      setMeSuit(!!r.data);
      setBloque(!!bl.data);
    })();
    return () => { actif = false; };
  }, [id]);

  async function basculer() {
    const avant = suit;
    setSuit(!avant);
    setStats((s) => s && { ...s, abonnes: Number(s.abonnes || 0) + (avant ? -1 : 1) });
    const rep = avant
      ? await supabase.from("follows").delete().eq("follower_id", user.id).eq("followed_id", id)
      : await supabase.from("follows").insert({ followed_id: id });
    if (rep.error) {
      setSuit(avant);
      setStats((s) => s && { ...s, abonnes: Number(s.abonnes || 0) + (avant ? 1 : -1) });
      setMsg("Action impossible, réessaie.");
    }
  }

  async function basculerBlocage() {
    if (!bloque && !(await confirmer("Bloquer @" + profil.username + " ? Vous ne verrez plus vos publications dans vos fils et cet élève ne pourra plus t’écrire, t’appeler, te suivre ni commenter tes publications.", "Bloquer"))) return;
    const avant = bloque;
    setBloque(!avant);
    const rep = avant
      ? await supabase.from("blocks").delete().eq("blocker_id", user.id).eq("blocked_id", id)
      : await supabase.from("blocks").insert({ blocked_id: id });
    if (rep.error) { setBloque(avant); setMsg("Action impossible, réessaie."); }
    else setMsg(avant ? "@" + profil.username + " est débloqué." : "@" + profil.username + " est bloqué.");
  }

  const icone = { photo: "📷", video: "🎬", audio: "🎵" };

  return (
    <div className="page">
      <button className="lien retour" onClick={retour}>← Retour</button>
      {profil === undefined && <div className="skel" />}
      {profil === null && <p className="vide">Ce profil est introuvable.</p>}
      {profil && (
        <>
          <EnteteProfil profil={profil} photo={photo} prof={prof} stats={stats} enLigneMaintenant={enLigne(pres)}>
            {!bloque && <button className={"suivre-profil" + (suit ? " suivi" : "")} onClick={basculer}>{suit ? "Suivi ✓" : "Suivre"}</button>}
            {!bloque && <BoutonEcrire ami={profil} suit={suit} meSuit={meSuit} ecrire={ecrire} />}
            {msg && <p className="info" role="status">{msg}</p>}
            <button className="lien bloquer" onClick={basculerBlocage}>{bloque ? "Débloquer" : "🚫 Bloquer"}</button>
          </EnteteProfil>
          <h2>Publications</h2>
          {posts === null && <div className="skel" />}
          {posts && posts.length === 0 && <p className="vide">Aucune publication pour l’instant.</p>}
          {(posts || []).map((p) => (
            <div className="carte rang publication" key={p.id}>
              <div>
                <strong>{icone[p.kind] ? icone[p.kind] + " " : ""}{p.title}</strong><br />
                <small>{p.matiere || "Cours"} · il y a {depuis(p.created_at)}</small>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export function EditerProfil({ user, profil, photoActuelle, fin }) {
  const [f, setF] = useState({
    full_name: profil.full_name || "",
    niveau: NIVEAUX.includes(profil.niveau) ? profil.niveau : "Seconde",
    serie: SERIES.includes(profil.serie) ? profil.serie : "Scientifique",
    bio: profil.bio || "",
  });
  const [nouvelle, setNouvelle] = useState(null); // { blob, apercu }
  const [retirer, setRetirer] = useState(false);
  const [msg, setMsg] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  useEffect(() => () => { if (nouvelle) URL.revokeObjectURL(nouvelle.apercu); }, [nouvelle]);

  async function choisir(e) {
    const x = e.target.files[0];
    e.target.value = "";
    if (!x) return;
    if (!x.type.startsWith("image/")) return setMsg("Choisis une image.");
    if (x.size > 15 * 1024 * 1024) return setMsg("Image trop lourde (15 Mo maximum).");
    try {
      const blob = await preparerPhoto(x);
      setNouvelle({ blob, apercu: URL.createObjectURL(blob) });
      setRetirer(false);
      setMsg("");
    } catch {
      setMsg("Impossible de lire cette image. Essaie une photo JPG ou PNG.");
    }
  }

  async function enregistrer(e) {
    e.preventDefault();
    setEnvoi(true);
    setMsg("");
    let chemin = retirer ? null : profil.avatar_path || null;
    let ajoute = null;
    if (nouvelle) {
      const ext = nouvelle.blob.type === "image/webp" ? "webp" : "jpg";
      ajoute = user.id + "/" + Date.now() + "." + ext;
      const up = await supabase.storage.from("avatars").upload(ajoute, nouvelle.blob, { contentType: nouvelle.blob.type, cacheControl: "31536000" });
      if (up.error) {
        setEnvoi(false);
        return setMsg(/bucket not found/i.test(up.error.message) ? messageErreur({ code: "PGRST202" }) : "Envoi de la photo impossible. Réessaie.");
      }
      chemin = ajoute;
    }
    const { error } = await supabase.rpc("maj_profil", {
      p_full_name: f.full_name.trim(), p_niveau: f.niveau, p_serie: f.serie, p_bio: f.bio.trim(), p_avatar_path: chemin,
    });
    if (error) {
      if (ajoute) await supabase.storage.from("avatars").remove([ajoute]);
      setEnvoi(false);
      return setMsg(messageErreur(error));
    }
    if (profil.avatar_path && profil.avatar_path !== chemin) await supabase.storage.from("avatars").remove([profil.avatar_path]);
    // Garde les infos de session alignées (utilisées pour le fil et les publications).
    await supabase.auth.updateUser({ data: { full_name: f.full_name.trim(), niveau: f.niveau, serie: f.serie } });
    setEnvoi(false);
    fin(true);
  }

  const apercu = nouvelle ? nouvelle.apercu : retirer ? null : photoActuelle;

  return (
    <form className="carte editer" onSubmit={enregistrer}>
      <h2>Modifier mon profil</h2>
      <div className="photo-choix">
        <Avatar nom={profil.username} url={apercu} taille="grand" />
        <div className="act-mod">
          <label className="bouton-fichier">
            📷 {apercu ? "Changer la photo" : "Ajouter une photo"}
            <input type="file" accept="image/*" onChange={choisir} hidden />
          </label>
          {apercu && <button type="button" className="lien" onClick={() => { setNouvelle(null); setRetirer(true); }}>Retirer</button>}
        </div>
        <small>Montre ton visage ou une image qui te représente. Pas de photo d’une autre personne.</small>
      </div>
      <label className="etiquette" htmlFor="p-nom">Nom et prénom</label>
      <input id="p-nom" value={f.full_name} onChange={set("full_name")} minLength={2} maxLength={80} required autoComplete="name" />
      <label className="etiquette" htmlFor="p-niveau">Niveau</label>
      <select id="p-niveau" value={f.niveau} onChange={set("niveau")}>
        {NIVEAUX.map((n) => <option key={n}>{n}</option>)}
      </select>
      <label className="etiquette" htmlFor="p-serie">Série</label>
      <select id="p-serie" value={f.serie} onChange={set("serie")}>
        {SERIES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <label className="etiquette" htmlFor="p-bio">Bio <small>({f.bio.length}/160)</small></label>
      <textarea id="p-bio" value={f.bio} onChange={set("bio")} maxLength={160} placeholder="Ex. Fan de maths, je prépare le bac S1 💪" />
      <button disabled={envoi}>{envoi ? "Enregistrement…" : "Enregistrer"}</button>
      <button type="button" className="lien" onClick={() => fin(false)} disabled={envoi}>Annuler</button>
      {msg && <p className="info" role="status">{msg}</p>}
    </form>
  );
}
