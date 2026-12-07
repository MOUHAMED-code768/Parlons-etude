import { useState, useEffect, useRef } from "react";
import { supabase } from "./supabase.js";

const ONGLETS = [
  ["pour-toi", "🏠", "Pour toi"],
  ["groupes", "📚", "Groupes"],
  ["discussions", "💬", "Discussions"],
  ["amis", "👥", "Amis"],
  ["moi", "👤", "Moi"],
];

export default function App() {
  const [session, setSession] = useState(undefined);
  const [onglet, setOnglet] = useState("pour-toi");
  const [groupe, setGroupe] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (session === undefined) return <p className="vide">Chargement…</p>;
  if (!session) return <Auth />;
  const user = session.user;
  const aller = (o) => { setOnglet(o); setGroupe(null); };
  const chat = groupe ? <Chat groupe={groupe} user={user} retour={() => setGroupe(null)} /> : null;

  return (
    <div className="app">
      <header>
        <h1>Parlons <span>Études</span></h1>
      </header>
      <main>
        {onglet === "pour-toi" && <Fil user={user} />}
        {onglet === "groupes" && (chat || <Groupes user={user} ouvrir={setGroupe} />)}
        {onglet === "discussions" && (chat || <Discussions user={user} ouvrir={setGroupe} />)}
        {onglet === "amis" && <Amis user={user} />}
        {onglet === "moi" && <Moi user={user} />}
      </main>
      <nav>
        {ONGLETS.map(([id, icone, nom]) => (
          <button key={id} className={onglet === id ? "on" : ""} onClick={() => aller(id)}>
            <i>{icone}</i>{nom}
          </button>
        ))}
      </nav>
    </div>
  );
}

function Auth() {
  const [mode, setMode] = useState("connexion");
  const [f, setF] = useState({ email: "", password: "", username: "", full_name: "", niveau: "Seconde", serie: "Scientifique" });
  const [msg, setMsg] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const inscription = mode === "inscription";

  async function envoyer(e) {
    e.preventDefault();
    setMsg("");
    const { email, password, ...profil } = f;
    const { error } = inscription
      ? await supabase.auth.signUp({ email, password, options: { data: profil } })
      : await supabase.auth.signInWithPassword({ email, password });
    if (error) setMsg(error.message);
    else if (inscription) setMsg("Compte créé ! Si on te demande de confirmer ton e-mail, fais-le, puis connecte-toi.");
  }

  return (
    <div className="app">
      <header><h1>Parlons <span>Études</span></h1></header>
      <form className="carte" onSubmit={envoyer}>
        <h2>{inscription ? "Créer mon compte" : "Connexion"}</h2>
        {inscription && (
          <>
            <input placeholder="Nom et prénom" value={f.full_name} onChange={set("full_name")} required />
            <input placeholder="Nom d’utilisateur" value={f.username} onChange={set("username")} required />
            <select value={f.niveau} onChange={set("niveau")}>
              <option>Seconde</option><option>Première</option><option>Terminale</option>
            </select>
            <select value={f.serie} onChange={set("serie")}>
              <option>Scientifique</option><option>Littéraire</option>
            </select>
          </>
        )}
        <input type="email" placeholder="Adresse e-mail" value={f.email} onChange={set("email")} required />
        <input type="password" placeholder="Mot de passe (6 caractères minimum)" minLength={6} value={f.password} onChange={set("password")} required />
        <button>{inscription ? "Créer mon compte" : "Me connecter"}</button>
        {msg && <p className="info">{msg}</p>}
        <button type="button" className="lien" onClick={() => setMode(inscription ? "connexion" : "inscription")}>
          {inscription ? "J’ai déjà un compte" : "Pas de compte ? S’inscrire"}
        </button>
      </form>
    </div>
  );
}

const DEGRADES = [
  "linear-gradient(160deg,#3b5bfd,#7a3bfd 70%,#ff6b8a)",
  "linear-gradient(160deg,#ff9f1c,#ff6b8a)",
  "linear-gradient(160deg,#22c58b,#3b5bfd)",
  "linear-gradient(160deg,#7a3bfd,#ff6b8a)",
];
const MATIERES = ["Maths", "Physique-Chimie", "SVT", "Français", "Philo", "Histoire-Géo", "Anglais", "Autre"];

function depuis(d) {
  const s = Math.max(1, Math.round((Date.now() - new Date(d)) / 1000));
  if (s < 3600) return Math.max(1, Math.round(s / 60)) + " min";
  if (s < 86400) return Math.round(s / 3600) + " h";
  return Math.round(s / 86400) + " j";
}

function Fil({ user }) {
  const meta = user.user_metadata || {};
  const [posts, setPosts] = useState([]);
  const [suivis, setSuivis] = useState([]);
  const [vue, setVue] = useState("pour-toi");
  const [ouvert, setOuvert] = useState(false);
  const [f, setF] = useState({ title: "", body: "", matiere: "Maths" });
  const [msg, setMsg] = useState("");
  const [chargement, setChargement] = useState(true);
  const [fichier, setFichier] = useState(null);
  const [urls, setUrls] = useState({});
  const [envoi, setEnvoi] = useState(false);
  const audios = useRef({});

  async function charger() {
    const { data, error } = await supabase.rpc("fil_pour_toi", { p_niveau: meta.niveau || "", p_serie: meta.serie || "" });
    const { data: s } = await supabase.from("follows").select("followed_id").eq("follower_id", user.id);
    if (error) setMsg(error.message);
    setPosts(data || []);
    setSuivis((s || []).map((x) => x.followed_id));
    const chemins = (data || []).map((x) => x.media_path).filter(Boolean);
    if (chemins.length) {
      const { data: sg } = await supabase.storage.from("medias").createSignedUrls(chemins, 3600);
      const o = {};
      (sg || []).forEach((x) => { if (x.signedUrl) o[x.path] = x.signedUrl; });
      setUrls(o);
    }
    setChargement(false);
  }
  useEffect(() => { charger(); }, []);

  function dureeVideo(f) {
    return new Promise((ok) => {
      const v = document.createElement("video");
      v.preload = "metadata";
      v.onloadedmetadata = () => { URL.revokeObjectURL(v.src); ok(v.duration); };
      v.onerror = () => ok(0);
      v.src = URL.createObjectURL(f);
    });
  }

  async function choisir(e) {
    const x = e.target.files[0];
    e.target.value = "";
    if (!x) return;
    const t = x.type.split("/")[0];
    if (!["image", "video", "audio"].includes(t)) return alert("Choisis une photo, une vidéo ou un son.");
    const max = t === "video" ? 25 : 10;
    if (x.size > max * 1024 * 1024) return alert("Fichier trop lourd (" + max + " Mo maximum).");
    if (t === "video" && (await dureeVideo(x)) > 61) return alert("Vidéo trop longue (1 minute maximum).");
    setFichier(x);
  }

  async function publier(e) {
    e.preventDefault();
    setEnvoi(true);
    let kind = "texte", media_path = null;
    if (fichier) {
      const t = fichier.type.split("/")[0];
      kind = t === "image" ? "photo" : t;
      const propre = fichier.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-60);
      media_path = user.id + "/" + Date.now() + "-" + propre;
      const up = await supabase.storage.from("medias").upload(media_path, fichier, { contentType: fichier.type });
      if (up.error) { setEnvoi(false); return setMsg("Envoi impossible : " + up.error.message); }
    }
    const { error } = await supabase.from("posts").insert({
      title: f.title.trim(), body: f.body.trim() || null, matiere: f.matiere,
      niveau: meta.niveau, serie: meta.serie, auteur: meta.username, kind, media_path,
    });
    setEnvoi(false);
    if (error) return setMsg(error.message);
    setF({ title: "", body: "", matiere: "Maths" });
    setFichier(null); setMsg(""); setOuvert(false);
    charger();
  }

  async function aimer(p) {
    setPosts(posts.map((x) => x.id === p.id ? { ...x, aime: !x.aime, nb_likes: Number(x.nb_likes) + (x.aime ? -1 : 1) } : x));
    if (p.aime) await supabase.from("post_likes").delete().eq("post_id", p.id).eq("user_id", user.id);
    else await supabase.from("post_likes").insert({ post_id: p.id });
  }

  async function supprimer(p) {
    await supabase.from("posts").delete().eq("id", p.id);
    if (p.media_path) await supabase.storage.from("medias").remove([p.media_path]);
    charger();
  }

  async function signaler(p) {
    const raison = prompt("Pourquoi signales-tu cette publication ?");
    if (raison === null) return;
    const { error } = await supabase.from("post_reports").insert({ post_id: p.id, reason: raison });
    alert(error ? "Signalement impossible." : "Merci, ton signalement a été envoyé.");
  }

  async function partager(p) {
    const texte = p.title + (p.body ? "\n" + p.body : "") + "\n— Parlons Études";
    if (navigator.share) { try { await navigator.share({ text: texte }); } catch { /* annulé */ } }
    else { await navigator.clipboard?.writeText(texte); alert("Texte copié !"); }
  }

  const liste = vue === "suivis" ? posts.filter((p) => suivis.includes(p.user_id)) : vue === "sons" ? posts.filter((p) => p.kind === "audio") : posts;

  return (
    <div className="page">
      <div className="top">
        <button className={vue === "suivis" ? "on" : ""} onClick={() => setVue("suivis")}>Suivis</button>
        <button className={vue === "pour-toi" ? "on" : ""} onClick={() => setVue("pour-toi")}>Pour toi</button>
        <button className={vue === "sons" ? "on" : ""} onClick={() => setVue("sons")}>🎵 Sons</button>
      </div>
      <button className="publier" onClick={() => setOuvert(!ouvert)}>{ouvert ? "Fermer" : "✏️ Publier une astuce"}</button>
      {ouvert && (
        <form className="carte" onSubmit={publier}>
          <h2>Nouvelle astuce</h2>
          <input placeholder="Titre (ex. Factoriser vite)" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} minLength={3} maxLength={120} required />
          <textarea placeholder="Explique en quelques lignes (facultatif)" value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} maxLength={1000} />
          <label className="choix">
            {fichier ? "✅ " + fichier.name : "📷 Photo, 🎬 vidéo ou 🎵 son (facultatif)"}
            <input type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime,video/webm,audio/*" onChange={choisir} hidden />
          </label>
          <select value={f.matiere} onChange={(e) => setF({ ...f, matiere: e.target.value })}>
            {MATIERES.map((m) => <option key={m}>{m}</option>)}
          </select>
          <button disabled={envoi}>{envoi ? "Envoi en cours…" : "Publier"}</button>
        </form>
      )}
      {msg && <p className="info">{msg}</p>}
      {chargement && <p className="vide">Chargement…</p>}
      {!chargement && liste.length === 0 && (
        <div className="vide-carte">
          <div className="vide-ill" />
          <h3>{vue === "suivis" ? "Rien ici pour l’instant" : "Bienvenue sur Parlons Études !"}</h3>
          <p>{vue === "suivis" ? "Suis des élèves dans l’onglet Amis pour voir leurs astuces ici." : "Partage ta première astuce de cours et aide les autres élèves."}</p>
          {vue !== "suivis" && <button onClick={() => setOuvert(true)}>Publier ma première astuce</button>}
        </div>
      )}
      <div className="tiktok">
        {liste.map((p, i) => (
          <article className="post" key={p.id} style={{ "--accent": DEGRADES[i % DEGRADES.length] }}>
            <div className="post-tete">
              <span className="av">{(p.auteur || "?")[0].toUpperCase()}</span>
              <div className="qui">
                <strong>@{p.auteur || "élève"}</strong>
                <small>{depuis(p.created_at)}{p.niveau ? " · " + p.niveau : ""}</small>
              </div>
              <span className="tag">{p.matiere || "Cours"}</span>
            </div>
            <h3 className="astuce">{p.title}</h3>
            {p.media_path && urls[p.media_path] && (p.kind === "photo"
              ? <img className="media" src={urls[p.media_path]} alt={p.title} loading="lazy" />
              : p.kind === "video"
                ? <video className="media" src={urls[p.media_path]} controls playsInline preload="metadata" />
                : <audio className="media" controls src={urls[p.media_path]} ref={(el) => { audios.current[p.id] = el; }}
                    onEnded={() => {
                      if (vue !== "sons") return;
                      const n = liste.slice(liste.findIndex((x) => x.id === p.id) + 1).find((x) => x.kind === "audio");
                      if (n) audios.current[n.id]?.play();
                    }} />)}
            {p.body && <p className="corps">{p.body}</p>}
            <div className="act">
              <button className={p.aime ? "aime" : ""} onClick={() => aimer(p)} aria-label="J’aime">{p.aime ? "❤️" : "🤍"} {p.nb_likes}</button>
              <button onClick={() => partager(p)}>↗️ Partager</button>
              {p.user_id !== user.id && <button onClick={() => signaler(p)} aria-label="Signaler">🚩</button>}
              {p.user_id === user.id && <button onClick={() => supprimer(p)} aria-label="Supprimer">🗑️</button>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function Groupes({ user, ouvrir }) {
  const [liste, setListe] = useState([]);
  const [miens, setMiens] = useState([]);
  const [nom, setNom] = useState("");
  const [desc, setDesc] = useState("");
  const [type, setType] = useState("public");
  const [msg, setMsg] = useState("");

  async function charger() {
    const { data: g } = await supabase.from("groups").select("*").order("created_at", { ascending: false });
    const { data: m } = await supabase.from("group_members").select("group_id").eq("user_id", user.id);
    setListe(g || []);
    setMiens((m || []).map((x) => x.group_id));
  }
  useEffect(() => { charger(); }, []);

  async function creer(e) {
    e.preventDefault();
    const { error } = await supabase.from("groups").insert({ name: nom.trim(), description: desc.trim() || null, type });
    if (error) return setMsg(error.message);
    setNom(""); setDesc(""); setMsg("");
    charger();
  }
  async function rejoindre(g) {
    const { error } = await supabase.from("group_members").insert({ group_id: g.id, user_id: user.id, role: "member" });
    if (error) return setMsg(error.message);
    ouvrir(g);
  }

  return (
    <div className="page">
      <form className="carte" onSubmit={creer}>
        <h2>Créer un groupe</h2>
        <input placeholder="Nom du groupe (ex. Maths Seconde S)" value={nom} onChange={(e) => setNom(e.target.value)} minLength={2} maxLength={60} required />
        <input placeholder="Description (facultatif)" value={desc} onChange={(e) => setDesc(e.target.value)} maxLength={500} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="public">Public : tout le monde peut rejoindre</option>
          <option value="prive">Privé : sur invitation</option>
        </select>
        <button>Créer</button>
        {msg && <p className="info">{msg}</p>}
      </form>
      <h2>Les groupes</h2>
      {liste.length === 0 && <p className="vide">Aucun groupe pour l’instant. Crée le premier !</p>}
      {liste.map((g) => (
        <div className="carte rang" key={g.id}>
          <div>
            <strong>{g.name}</strong><br />
            <small>{g.type === "public" ? "Public" : "Privé"}{g.description ? " · " + g.description : ""}</small>
          </div>
          {miens.includes(g.id)
            ? <button onClick={() => ouvrir(g)}>Ouvrir</button>
            : <button onClick={() => rejoindre(g)}>Rejoindre</button>}
        </div>
      ))}
    </div>
  );
}

function Discussions({ user, ouvrir }) {
  const [liste, setListe] = useState(null);
  useEffect(() => {
    supabase.from("group_members").select("groups(*)").eq("user_id", user.id)
      .then(({ data }) => setListe((data || []).map((x) => x.groups).filter(Boolean)));
  }, []);

  if (!liste) return <p className="vide">Chargement…</p>;
  return (
    <div className="page">
      <h2>Mes discussions</h2>
      {liste.length === 0 && <p className="vide">Tu n’as rejoint aucun groupe. Va dans l’onglet Groupes pour en rejoindre un.</p>}
      {liste.map((g) => (
        <div className="carte rang" key={g.id}>
          <div>
            <strong>{g.name}</strong><br />
            <small>{g.type === "public" ? "Public" : "Privé"}</small>
          </div>
          <button onClick={() => ouvrir(g)}>Ouvrir</button>
        </div>
      ))}
    </div>
  );
}

function Amis({ user }) {
  const [eleves, setEleves] = useState(null);
  const [suivis, setSuivis] = useState([]);
  const [q, setQ] = useState("");

  async function charger() {
    const { data: p } = await supabase.from("profiles").select("id, username, full_name, niveau, serie").neq("id", user.id).order("username");
    const { data: s } = await supabase.from("follows").select("followed_id").eq("follower_id", user.id);
    setEleves(p || []);
    setSuivis((s || []).map((x) => x.followed_id));
  }
  useEffect(() => { charger(); }, []);

  async function basculer(e) {
    if (suivis.includes(e.id)) {
      setSuivis(suivis.filter((x) => x !== e.id));
      await supabase.from("follows").delete().eq("follower_id", user.id).eq("followed_id", e.id);
    } else {
      setSuivis([...suivis, e.id]);
      await supabase.from("follows").insert({ followed_id: e.id });
    }
  }

  if (!eleves) return <p className="vide">Chargement…</p>;
  const mot = q.trim().toLowerCase();
  const filtres = eleves.filter((e) => !mot || (e.username || "").toLowerCase().includes(mot) || (e.full_name || "").toLowerCase().includes(mot));

  return (
    <div className="page">
      <h2>Mes amis</h2>
      <input placeholder="Chercher un élève" value={q} onChange={(e) => setQ(e.target.value)} />
      {filtres.length === 0 && <p className="vide">Aucun élève trouvé.</p>}
      {filtres.map((e) => (
        <div className="carte rang ami" key={e.id} data-i={(e.username || "?")[0].toUpperCase()}>
          <div>
            <strong>@{e.username}</strong><br />
            <small>{e.full_name}{e.niveau ? " · " + e.niveau : ""}{e.serie ? " " + e.serie : ""}</small>
          </div>
          <button className={suivis.includes(e.id) ? "suivi" : ""} onClick={() => basculer(e)}>
            {suivis.includes(e.id) ? "Suivi" : "Suivre"}
          </button>
        </div>
      ))}
    </div>
  );
}

function Moi({ user }) {
  const m = user.user_metadata || {};
  return (
    <div className="page">
      <div className="carte moi">
        <span className="av grand">{(m.username || "?")[0].toUpperCase()}</span>
        <h2>{m.full_name}</h2>
        <p>@{m.username}</p>
        <p>{m.niveau} · {m.serie}</p>
        <p>{user.email}</p>
      </div>
      <button className="lien" onClick={() => supabase.auth.signOut()}>Se déconnecter</button>
    </div>
  );
}

const TYPES_FICHIERS = [
  "image/jpeg", "image/png", "image/webp", "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

function Chat({ groupe, user, retour }) {
  const [msgs, setMsgs] = useState([]);
  const [urls, setUrls] = useState({});
  const [texte, setTexte] = useState("");
  const [rec, setRec] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  const fichierRef = useRef(null);
  const bas = useRef(null);

  async function charger() {
    const { data } = await supabase.from("messages").select("*, profiles(username)").eq("group_id", groupe.id).order("created_at").limit(200);
    const liste = data || [];
    setMsgs(liste);
    const o = {};
    for (const [bucket, champ] of [["audios", "audio_path"], ["fichiers", "file_path"]]) {
      const chemins = liste.filter((m) => m[champ]).map((m) => m[champ]);
      if (!chemins.length) continue;
      const { data: s } = await supabase.storage.from(bucket).createSignedUrls(chemins, 3600);
      (s || []).forEach((x) => { if (x.signedUrl) o[x.path] = x.signedUrl; });
    }
    setUrls(o);
  }

  useEffect(() => {
    charger();
    const canal = supabase.channel("groupe-" + groupe.id)
      .on("postgres_changes", { event: "*", schema: "public", table: "messages", filter: "group_id=eq." + groupe.id }, charger)
      .subscribe();
    return () => { supabase.removeChannel(canal); };
  }, [groupe.id]);

  useEffect(() => { bas.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  async function envoyer(e) {
    e.preventDefault();
    const b = texte.trim();
    if (!b) return;
    setTexte("");
    await supabase.from("messages").insert({ group_id: groupe.id, kind: "texte", body: b });
    charger();
  }

  async function enregistrer() {
    if (rec) { rec.stop(); return; }
    try {
      const flux = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(flux);
      const morceaux = [];
      const debut = Date.now();
      r.ondataavailable = (e) => morceaux.push(e.data);
      r.onstop = async () => {
        flux.getTracks().forEach((t) => t.stop());
        setRec(null);
        const type = r.mimeType || "audio/mp4";
        const ext = type.includes("webm") ? "webm" : type.includes("ogg") ? "ogg" : "m4a";
        const duree = Math.min(120, Math.max(1, Math.round((Date.now() - debut) / 1000)));
        const chemin = groupe.id + "/" + user.id + "-" + Date.now() + "." + ext;
        const up = await supabase.storage.from("audios").upload(chemin, new Blob(morceaux, { type }), { contentType: type });
        if (up.error) return alert("Envoi impossible : " + up.error.message);
        await supabase.from("messages").insert({ group_id: groupe.id, kind: "audio", audio_path: chemin, duration_seconds: duree });
        charger();
      };
      r.start();
      setRec(r);
      setTimeout(() => { if (r.state === "recording") r.stop(); }, 120000);
    } catch {
      alert("Autorise le micro pour envoyer un message vocal.");
    }
  }

  async function joindre(e) {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    if (!TYPES_FICHIERS.includes(f.type)) return alert("Format non accepté. Choisis une image (JPG, PNG, WebP), un PDF ou un document Word (.docx).");
    if (f.size > 5 * 1024 * 1024) return alert("Fichier trop lourd (5 Mo maximum).");
    setEnvoi(true);
    const propre = f.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
    const chemin = groupe.id + "/" + user.id + "-" + Date.now() + "-" + propre;
    const up = await supabase.storage.from("fichiers").upload(chemin, f, { contentType: f.type });
    if (up.error) { setEnvoi(false); return alert("Envoi impossible : " + up.error.message); }
    await supabase.from("messages").insert({ group_id: groupe.id, kind: "fichier", file_path: chemin, file_name: f.name.slice(0, 120), file_type: f.type, file_size: f.size });
    setEnvoi(false);
    charger();
  }

  async function signaler(m) {
    const raison = prompt("Pourquoi signales-tu ce message ?");
    if (raison === null) return;
    const { error } = await supabase.from("reports").insert({ message_id: m.id, reason: raison });
    alert(error ? "Signalement impossible." : "Merci, ton signalement a été envoyé.");
  }

  async function supprimer(m) {
    await supabase.from("messages").delete().eq("id", m.id);
    if (m.audio_path) await supabase.storage.from("audios").remove([m.audio_path]);
    if (m.file_path) await supabase.storage.from("fichiers").remove([m.file_path]);
    charger();
  }

  function contenu(m) {
    if (m.kind === "audio") return urls[m.audio_path] ? <audio controls src={urls[m.audio_path]} /> : "Audio…";
    if (m.kind === "fichier") {
      const u = urls[m.file_path];
      if (!u) return "Fichier…";
      if (m.file_type && m.file_type.startsWith("image/"))
        return <a href={u} target="_blank" rel="noopener noreferrer"><img src={u} alt={m.file_name} style={{ maxWidth: "100%", borderRadius: 12, display: "block" }} /></a>;
      return <a href={u} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", fontWeight: 600 }}>📄 {m.file_name} ({Math.max(1, Math.round((m.file_size || 0) / 1024))} Ko)</a>;
    }
    return m.body;
  }

  return (
    <div className="chat">
      <div className="entete">
        <button className="lien" onClick={retour}>← Groupes</button>
        <strong>{groupe.name}</strong>
      </div>
      <div className="fil">
        {msgs.length === 0 && <p className="vide">Aucun message. Écris ou envoie un vocal !</p>}
        {msgs.map((m) => (
          <div key={m.id} className={"bulle " + (m.user_id === user.id ? "moi" : "autre")}>
            <div className="auteur">{m.profiles?.username || "élève"}</div>
            {contenu(m)}
            <div>
              <button className="petit" onClick={() => signaler(m)}>Signaler</button>
              {m.user_id === user.id && <button className="petit" onClick={() => supprimer(m)}>Supprimer</button>}
            </div>
          </div>
        ))}
        <div ref={bas} />
      </div>
      <form className="barre" onSubmit={envoyer}>
        <input value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Écris un message" />
        <input type="file" ref={fichierRef} onChange={joindre} accept="image/jpeg,image/png,image/webp,application/pdf,.docx" hidden />
        <button type="button" disabled={envoi} onClick={() => fichierRef.current.click()} aria-label="Joindre un fichier">{envoi ? "…" : "📎"}</button>
        <button type="button" onClick={enregistrer}>{rec ? "Arrêter" : "🎤"}</button>
        <button>Envoyer</button>
      </form>
    </div>
  );
}

function IA({ session }) {
  const meta = session.user.user_metadata || {};
  const [messages, setMessages] = useState([]);
  const [texte, setTexte] = useState("");
  const [attente, setAttente] = useState(false);
  const bas = useRef(null);

  useEffect(() => { bas.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, attente]);

  async function envoyer(e) {
    e.preventDefault();
    const question = texte.trim();
    if (!question || attente) return;
    const suite = [...messages, { role: "user", content: question }];
    setMessages(suite);
    setTexte("");
    setAttente(true);
    try {
      const rep = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + session.access_token },
        body: JSON.stringify({ messages: suite, niveau: meta.niveau, serie: meta.serie }),
      });
      const data = await rep.json();
      if (!rep.ok) throw new Error(data.error || "Erreur");
      setMessages([...suite, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([...suite, { role: "assistant", content: "Je n’ai pas pu répondre. Vérifie ta connexion et réessaie." }]);
    }
    setAttente(false);
  }

  return (
    <div className="chat">
      <div className="entete"><strong>Parlons IA</strong><small>{meta.niveau} · {meta.serie}</small></div>
      <div className="fil">
        {messages.length === 0 && <p className="vide">Pose ta question de cours ou d’exercice.</p>}
        {messages.map((m, i) => (
          <div key={i} className={"bulle " + (m.role === "user" ? "moi" : "autre")}>{m.content}</div>
        ))}
        {attente && <div className="bulle autre">Je réfléchis…</div>}
        <div ref={bas} />
      </div>
      <form className="barre" onSubmit={envoyer}>
        <input value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Écris ta question" />
        <button disabled={attente}>Envoyer</button>
      </form>
    </div>
  );
}
