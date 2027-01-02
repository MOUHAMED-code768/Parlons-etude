import { useState, useEffect, useRef, Fragment } from "react";
import { createPortal } from "react-dom";
import { supabase } from "./supabase.js";
import { Avatar, useAvatars, urlsAvatars } from "./avatar.jsx";
import { ProfilEleve, EditerProfil, EnteteProfil } from "./Profil.jsx";
import Accueil from "./Accueil.jsx";
import { BoutonEcrire, SupprimerCompte, repondreDemande, bloquer } from "./Prives.jsx";
import { Vocal } from "./Vocal.jsx";
import { ReglagePush, rafraichirPush, couperPush } from "./Push.jsx";
import Appels, { BoutonsAppel } from "./Appels.jsx";
import Dialogues, { avertir, confirmer, demanderMotif } from "./Dialogues.jsx";
import Membres from "./Membres.jsx";
import { ApercuSignale, ErreursFiches, Preuves, Suspensions, detailMessage, genreFichier, suspendre } from "./Moderation.jsx";

const ONGLETS = [
  ["pour-toi", "Pour toi"],
  ["groupes", "Groupes"],
  ["fiches", "Fiches"], // pages créées par outils/pages.cjs
  ["discussions", "Discussions"],
  ["amis", "Amis"],
  ["moi", "Moi"],
];

const CLASSE_FICHES = { Seconde: "#seconde", "Première": "#premiere", Terminale: "#terminale" };

// Icônes au trait de la barre du bas (remplacent les emojis)
const TRACES = {
  "pour-toi": <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9v11h5v-6h4v6h5V9" /></>,
  groupes: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /><path d="M9 7h7" /></>,
  discussions: <><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01" /></>,
  amis: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c2 .7 3.2 2.5 3.5 5.2" /></>,
  fiches: <><path d="M6 3h9l4 4v14H6z" /><path d="M14.5 3v4.5H19M9 12h7M9 16h5" /></>,
  moi: <><circle cx="12" cy="8" r="4" /><path d="M4 21c.8-4.2 4-6.5 8-6.5s7.2 2.3 8 6.5" /></>,
};
function IconeOnglet({ id }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {TRACES[id]}
    </svg>
  );
}

const CONTACT = "mouhamedsowmboro@gmail.com"; // e-mail de contact (affiché dans les règles)
const DON_WAVE = ""; // ← lien de paiement Wave, qui commence par https:// (laisse vide pour le masquer)
const DON_ORANGE = ""; // ← numéro Orange Money à afficher (laisse vide pour le masquer)

// Session probable au chargement (voir public/demarrage.js) : on attend la réponse avant d'afficher l'accueil.
const SESSION_ATTENDUE = document.documentElement.classList.contains("app-directe");

export default function App() {
  const [session, setSession] = useState(undefined);
  const [onglet, setOnglet] = useState("pour-toi");
  const [groupe, setGroupe] = useState(null);
  const [recup, setRecup] = useState(false);
  const [profilId, setProfilId] = useState(null);
  const [precedent, setPrecedent] = useState("pour-toi");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((evt, s) => {
      setSession(s);
      if (evt === "PASSWORD_RECOVERY") setRecup(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const u = session?.user;
    if (!u) return;
    const m = u.user_metadata || {};
    if (m.type === "professeur") {
      supabase.from("teacher_profiles").insert({ user_id: u.id, ecole: (m.ecole || "").slice(0, 120), matieres: (m.matieres || "").slice(0, 120) }).then(() => {});
    }
    const battre = () => supabase.from("presence").upsert({ user_id: u.id, vu_le: new Date().toISOString() }, { onConflict: "user_id" }).then(() => {});
    battre();
    const t = setInterval(battre, 60000);
    return () => clearInterval(t);
  }, [session?.user?.id]);

  // Messages non lus : { id du groupe: { nb, dernier } }
  const [nonLus, setNonLus] = useState({});
  const [publication, setPublication] = useState(null);
  const uid = session?.user?.id;
  async function compterNonLus() {
    if (document.visibilityState === "hidden") return;
    const { data, error } = await supabase.rpc("non_lus");
    if (!error) setNonLus(Object.fromEntries((data || []).map((x) => [x.group_id, x])));
  }
  useEffect(() => {
    if (!uid) return;
    setNonLus({});
    compterNonLus();
    rafraichirPush();
    const t = setInterval(compterNonLus, 20000);
    document.addEventListener("visibilitychange", compterNonLus);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", compterNonLus); };
  }, [uid]);

  // Notification touchée : « discussion.<id> », « profil.<id> », « publication.<id> », « appel » ou « notifs ».
  const suivreLien = useRef(null);
  useEffect(() => {
    if (!uid) return;
    const lien = new URLSearchParams(window.location.search).get("ouvrir");
    if (lien) { window.history.replaceState(window.history.state, "", window.location.pathname); suivreLien.current?.(lien); }
    const recu = (e) => { if (typeof e.data?.ouvrir === "string") suivreLien.current?.(e.data.ouvrir); };
    navigator.serviceWorker?.addEventListener("message", recu);
    return () => navigator.serviceWorker?.removeEventListener("message", recu);
  }, [uid]);

  // Bouton « retour » du téléphone : chaque écran ouvert laisse une étape dans l'historique.
  const etape = useRef(null);
  useEffect(() => {
    if (!uid) { etape.current = null; return; }
    const ecran = { onglet, groupe, profilId, precedent };
    const cle = [onglet, groupe?.id, profilId].join();
    if (etape.current?.cle === cle) return;
    const n = etape.current ? etape.current.n + 1 : 0;
    window.history[n ? "pushState" : "replaceState"]({ ecran, cle, n }, "");
    etape.current = { cle, n };
  }, [uid, onglet, groupe, profilId]);
  useEffect(() => {
    const reculer = (e) => {
      const s = e.state;
      if (!s?.ecran || !etape.current) return;
      etape.current = { cle: s.cle, n: s.n };
      setPublication(null);
      setOnglet(s.ecran.onglet); setGroupe(s.ecran.groupe); setProfilId(s.ecran.profilId); setPrecedent(s.ecran.precedent);
    };
    window.addEventListener("popstate", reculer);
    return () => window.removeEventListener("popstate", reculer);
  }, []);
  const retourOu = (secours) => () => (etape.current?.n > 0 ? window.history.back() : secours());

  if (session === undefined && SESSION_ATTENDUE) return <p className="vide">Chargement…</p>;
  if (!session) return <Auth />;
  if (recup) return <NouveauMdp fin={() => setRecup(false)} />;
  const user = session.user;
  const aller = (o) => { setOnglet(o); setGroupe(null); setProfilId(null); };
  const voir = (id) => {
    if (!id) return;
    if (id === user.id) return aller("moi");
    if (onglet !== "profil") setPrecedent(onglet);
    setProfilId(id);
    setOnglet("profil");
    window.scrollTo(0, 0);
  };
  // Ouvre une conversation privée depuis un profil : on bascule sur l'onglet Discussions.
  const ecrire = (g) => { setProfilId(null); setOnglet("discussions"); setGroupe(g); window.scrollTo(0, 0); };
  suivreLien.current = async (lien) => {
    const [type, id] = lien.split(".");
    if (type === "notifs") return aller("notifs");
    if (!/^[0-9a-f-]{36}$/.test(id || "")) return;
    if (type === "profil") voir(id);
    else if (type === "publication") setPublication(id);
    else if (type === "discussion") {
      const g = await discussionAvec(user.id, id);
      if (g) ecrire(g); else voir(id);
    }
  };
  const totalNonLus = Object.values(nonLus).reduce((n, x) => n + x.nb, 0);
  const chat = groupe ? <Chat key={groupe.id} groupe={groupe} user={user} retour={retourOu(() => setGroupe(null))} voir={voir} lu={compterNonLus} /> : null;

  return (
    <div className="app">
      <header>
        <h1>Parlons <span>Études</span></h1>
        <Cloche user={user} onglet={onglet} ouvrir={() => aller("notifs")} />
      </header>
      <main>
        {onglet === "pour-toi" && <Fil user={user} voir={voir} cloche={<Cloche user={user} onglet={onglet} ouvrir={() => aller("notifs")} />} />}
        {onglet === "groupes" && (chat || <Groupes user={user} ouvrir={setGroupe} />)}
        {onglet === "discussions" && (chat || <Discussions user={user} ouvrir={setGroupe} voir={voir} nonLus={nonLus} />)}
        {onglet === "amis" && <Amis user={user} voir={voir} />}
        {onglet === "moi" && <Moi user={user} aller={aller} />}
        {onglet === "notifs" && <Notifs user={user} suivre={(l) => suivreLien.current(l)} />}
        {onglet === "profil" && profilId && <ProfilEleve key={profilId} id={profilId} user={user} ecrire={ecrire} retour={retourOu(() => { setProfilId(null); setOnglet(precedent); })} />}
        {onglet === "regles" && <Regles retour={retourOu(() => aller("moi"))} />}
        {onglet === "mod" && <Moderation retour={retourOu(() => aller("moi"))} />}
      </main>
      <nav>
        {ONGLETS.map(([id, nom]) => id === "fiches" ? (
          <a key={id} href={"/fiches/" + ({ Scientifique: "?serie=S", "Littéraire": "?serie=L" }[user.user_metadata?.serie] || "") + (CLASSE_FICHES[user.user_metadata?.niveau] || "")}><IconeOnglet id={id} />{nom}</a>
        ) : (
          <button key={id} className={onglet === id || (onglet === "profil" && precedent === id) ? "on" : ""} onClick={() => aller(id)}>
            <IconeOnglet id={id} />{nom}
            {id === "discussions" && totalNonLus > 0 && <b className="pastille" aria-label={totalNonLus + " non lus"}>{totalNonLus > 99 ? "99+" : totalNonLus}</b>}
          </button>
        ))}
      </nav>
      {publication && <Publication id={publication} user={user} voir={(id) => { setPublication(null); voir(id); }} fermer={() => setPublication(null)} />}
      <Appels user={user} />
      <Dialogues />
    </div>
  );
}

function erreurAuth(m) {
  if (/already registered|already been registered/i.test(m)) return "Cette adresse e-mail est déjà utilisée. Connecte-toi.";
  if (/Database error saving new user/i.test(m)) return "Impossible de créer le compte. Ce nom d’utilisateur est peut-être déjà pris ou réservé.";
  if (/Invalid login credentials/i.test(m)) return "E-mail ou mot de passe incorrect.";
  if (/rate limit/i.test(m)) return "Trop de tentatives. Réessaie dans quelques minutes.";
  if (/Failed to fetch|Load failed|NetworkError/i.test(m)) return "Pas de connexion. Vérifie ton réseau et réessaie.";
  return m;
}

// Écran des visiteurs non connectés : la page d'accueil publique, puis le formulaire.
// L'écran suit l'adresse (#connexion, #inscription, #regles) pour que le bouton retour marche.
const ECRANS = ["connexion", "inscription", "regles"];
const ecranDepuisUrl = () => { const h = window.location.hash.slice(1); return ECRANS.includes(h) ? h : "accueil"; };

function Auth() {
  const [ecran, setEcran] = useState(ecranDepuisUrl);
  useEffect(() => {
    const suivre = () => setEcran(ecranDepuisUrl());
    window.addEventListener("popstate", suivre);
    window.addEventListener("hashchange", suivre);
    return () => { window.removeEventListener("popstate", suivre); window.removeEventListener("hashchange", suivre); };
  }, []);
  // Chaque écran ouvert depuis l'accueil est marqué dans l'historique : « retour » y revient proprement.
  const ouvrir = (e) => { window.history.pushState({ parlons: true }, "", "#" + e); setEcran(e); window.scrollTo(0, 0); };
  const accueil = () => {
    if (window.history.state?.parlons) return window.history.back();
    window.history.replaceState(null, "", window.location.pathname);
    setEcran("accueil");
    window.scrollTo(0, 0);
  };

  if (ecran === "accueil") return <Accueil ouvrir={ouvrir} />;
  if (ecran === "regles") {
    return (
      <div className="app">
        <header><h1>Parlons <span>Études</span></h1></header>
        <main><Regles retour={accueil} /></main>
      </div>
    );
  }
  return <Formulaire key={ecran} modeInitial={ecran} accueil={accueil} />;
}

function Formulaire({ modeInitial, accueil }) {
  const [mode, setMode] = useState(modeInitial);
  const [f, setF] = useState({ email: "", password: "", username: "", full_name: "", niveau: "Seconde", serie: "Scientifique", type: "eleve", ecole: "", matieres: "" });
  const [msg, setMsg] = useState("");
  const [accepte, setAccepte] = useState(false);
  const [accord, setAccord] = useState(false);
  const [regles, setRegles] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const inscription = mode === "inscription";
  const prof = f.type === "professeur";

  async function envoyer(e) {
    e.preventDefault();
    setMsg("");
    if (inscription && !accepte) return setMsg("Accepte les règles pour t’inscrire.");
    if (inscription && !accord) return setMsg("Confirme que tu as 18 ans ou l’accord d’un parent ou d’un tuteur.");
    setEnvoi(true);
    const { email, password, ...profil } = f;
    profil.username = f.username.trim();
    profil.full_name = f.full_name.trim();
    let error;
    if (inscription) {
      const { data: libre } = await supabase.rpc("username_libre", { p_nom: profil.username });
      if (libre === false) { setEnvoi(false); return setMsg("Ce nom d’utilisateur est déjà pris. Choisis-en un autre."); }
      ({ error } = await supabase.auth.signUp({ email: email.trim(), password, options: { data: { ...profil, accord_parental: true }, emailRedirectTo: window.location.origin } }));
    } else {
      ({ error } = await supabase.auth.signInWithPassword({ email: email.trim(), password }));
    }
    setEnvoi(false);
    if (error) setMsg(erreurAuth(error.message));
    else if (inscription) setMsg(prof ? "Compte créé ! Ton statut de professeur sera vérifié par l’équipe. Si on te demande de confirmer ton e-mail, fais-le, puis connecte-toi." : "Compte créé ! Si on te demande de confirmer ton e-mail, fais-le, puis connecte-toi.");
  }

  async function oubli() {
    if (!f.email) return setMsg("Écris d’abord ton adresse e-mail dans le champ ci-dessus.");
    const { error } = await supabase.auth.resetPasswordForEmail(f.email.trim(), { redirectTo: window.location.origin });
    setMsg(error ? erreurAuth(error.message) : "Si ce compte existe, un e-mail pour changer ton mot de passe vient d’être envoyé.");
  }

  if (regles) {
    return (
      <div className="app">
        <header><h1>Parlons <span>Études</span></h1></header>
        <main><Regles retour={() => setRegles(false)} /></main>
      </div>
    );
  }

  return (
    <div className="app">
      <header><h1>Parlons <span>Études</span></h1></header>
      <form className="carte" onSubmit={envoyer}>
        <h2>{inscription ? "Créer mon compte" : "Connexion"}</h2>
        {inscription && (
          <>
            <div className="top" role="group" aria-label="Type de compte">
              <button type="button" className={!prof ? "on" : ""} onClick={() => setF({ ...f, type: "eleve" })}>Élève</button>
              <button type="button" className={prof ? "on" : ""} onClick={() => setF({ ...f, type: "professeur" })}>Professeur</button>
            </div>
            <input placeholder="Nom et prénom" value={f.full_name} onChange={set("full_name")} autoComplete="name" required />
            <input placeholder="Nom d’utilisateur (3 à 20 caractères)" value={f.username} onChange={set("username")} pattern="[A-Za-z0-9._\-]{3,20}" title="3 à 20 caractères : lettres, chiffres, point, tiret ou underscore" autoCapitalize="none" required />
            {prof && (
              <>
                <input placeholder="Établissement (ex. Lycée Blaise Diagne)" value={f.ecole} onChange={set("ecole")} maxLength={120} required />
                <input placeholder="Matières enseignées" value={f.matieres} onChange={set("matieres")} maxLength={120} required />
                <p className="indice">Choisis le niveau et la série que tu enseignes le plus.</p>
              </>
            )}
            <select value={f.niveau} onChange={set("niveau")} aria-label="Niveau">
              <option>Seconde</option><option>Première</option><option>Terminale</option>
            </select>
            <select value={f.serie} onChange={set("serie")} aria-label="Série">
              <option>Scientifique</option><option>Littéraire</option>
            </select>
          </>
        )}
        <input type="email" placeholder="Adresse e-mail" value={f.email} onChange={set("email")} autoComplete="email" required />
        <input type="password" placeholder="Mot de passe (6 caractères minimum)" minLength={6} value={f.password} onChange={set("password")} autoComplete={inscription ? "new-password" : "current-password"} required={!msg.startsWith("Si ce compte")} />
        {inscription && (
          <label className="accord">
            <input type="checkbox" checked={accepte} onChange={(e) => setAccepte(e.target.checked)} />
            <span>J’accepte les <a href="#regles" onClick={(e) => { e.preventDefault(); setRegles(true); }}>règles et la confidentialité</a></span>
          </label>
        )}
        {inscription && (
          <label className="accord">
            <input type="checkbox" checked={accord} onChange={(e) => setAccord(e.target.checked)} />
            <span>J’ai 18 ans ou plus, ou j’ai l’accord d’un parent ou d’un tuteur</span>
          </label>
        )}
        <button disabled={envoi}>{envoi ? "Un instant…" : inscription ? "Créer mon compte" : "Me connecter"}</button>
        {msg && <p className="info" role="status">{msg}</p>}
        {!inscription && <button type="button" className="lien" onClick={oubli}>Mot de passe oublié ?</button>}
        <button type="button" className="lien" onClick={() => setMode(inscription ? "connexion" : "inscription")}>
          {inscription ? "J’ai déjà un compte" : "Pas de compte ? S’inscrire"}
        </button>
        <button type="button" className="lien" onClick={() => setRegles(true)}>Règles et confidentialité</button>
        <button type="button" className="lien" onClick={accueil}>← Découvrir Parlons Études</button>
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
const PAGE_FIL = 15;
const MATIERES = ["Maths", "Physique-Chimie", "SVT", "Français", "Philo", "Histoire-Géo", "Anglais", "Autre"];

function depuis(d) {
  const s = Math.max(1, Math.round((Date.now() - new Date(d)) / 1000));
  if (s < 3600) return Math.max(1, Math.round(s / 60)) + " min";
  if (s < 86400) return Math.round(s / 3600) + " h";
  return Math.round(s / 86400) + " j";
}

const dejaVus = new Set();
// Publications écoutées / regardées jusqu'au bout (signal fort pour l'algorithme)
const finis = new Set();
function marquerFini(id) { finis.add(id); }

// Mesure le temps passé sur chaque publication (comme TikTok) :
// le chrono tourne tant qu'au moins 60 % de la publication est à l'écran,
// et le temps est envoyé quand elle sort de l'écran (ou quand on quitte l'appli).
function Sentinelle({ post, user }) {
  const ref = useRef(null);
  useEffect(() => {
    const article = ref.current?.parentElement;
    if (post.user_id === user.id || !article) return;
    let debut = 0;
    const arreter = () => {
      if (!debut) return;
      const ms = Date.now() - debut;
      debut = 0;
      if (ms >= 250) supabase.rpc("signal_vue", { p_post: post.id, p_duree_ms: Math.round(ms), p_fini: finis.has(post.id) }).then(() => {});
    };
    const demarrer = () => {
      if (debut || document.visibilityState === "hidden") return;
      debut = Date.now();
      if (!dejaVus.has(post.id)) {
        dejaVus.add(post.id);
        supabase.from("post_views").insert({ post_id: post.id }).then(() => {});
      }
    };
    let visible = false;
    const o = new IntersectionObserver(([e]) => {
      visible = e.intersectionRatio >= 0.6 || (e.isIntersecting && e.intersectionRect.height >= window.innerHeight * 0.6);
      if (visible) demarrer(); else arreter();
    }, { threshold: [0, 0.6, 1] });
    o.observe(article);
    const page = () => { if (document.visibilityState === "hidden") arreter(); else if (visible) demarrer(); };
    document.addEventListener("visibilitychange", page);
    window.addEventListener("pagehide", arreter);
    return () => {
      arreter();
      o.disconnect();
      document.removeEventListener("visibilitychange", page);
      window.removeEventListener("pagehide", arreter);
    };
  }, [post.id]);
  return <span ref={ref} className="sentinelle" aria-hidden="true" />;
}

function Fil({ user, voir, cloche }) {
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
  const [com, setCom] = useState(null);
  const photos = useAvatars(posts.map((p) => p.user_id));

  const [fin, setFin] = useState(false);
  const [plus, setPlus] = useState(false);
  const v2 = useRef(true);
  const v3 = useRef(true);
  const [toast, setToast] = useState("");
  const requete = useRef(0);

  // suite = true : charge la page suivante (défilement infini)
  async function charger(suite = false) {
    const n = ++requete.current;
    const decalage = suite ? posts.length : 0;
    if (suite) setPlus(true);
    let data = null, error = null;
    if (v3.current) {
      // Algorithme v3 : chaque page est recalculée en excluant ce qui est déjà affiché
      ({ data, error } = await supabase.rpc("fil_v3", { p_vue: vue, p_limite: PAGE_FIL, p_exclure: suite ? posts.map((p) => p.id) : [] }));
      if (error && (error.code === "PGRST202" || /fil_v3/.test(error.message || ""))) { v3.current = false; error = null; }
    }
    if (!v3.current && v2.current) {
      ({ data, error } = await supabase.rpc("fil_v2", { p_vue: vue, p_limite: PAGE_FIL, p_decalage: decalage }));
      // Base pas encore mise à jour : on revient à l'ancien algorithme
      if (error && (error.code === "PGRST202" || /fil_v2/.test(error.message || ""))) { v2.current = false; error = null; }
    }
    if (!v2.current) {
      if (suite) { setPlus(false); setFin(true); return; }
      ({ data, error } = await supabase.rpc("fil_pour_toi", { p_niveau: meta.niveau || "", p_serie: meta.serie || "", p_gardes: vue === "gardes", p_limite: 50, p_decalage: 0 }));
      const { data: s } = await supabase.from("follows").select("followed_id").eq("follower_id", user.id);
      setSuivis((s || []).map((x) => x.followed_id));
    }
    if (n !== requete.current) return; // une requête plus récente a pris le relais
    if (error) setMsg("Impossible de charger le fil. Vérifie ta connexion.");
    const lot = data || [];
    setPosts((avant) => suite ? [...avant, ...lot.filter((x) => !avant.some((p) => p.id === x.id))] : lot);
    setFin(!v2.current || lot.length < PAGE_FIL);
    // Vidéos éducatives hébergées avec le site (dossier public/videos) : lien direct
    const o = {};
    lot.forEach((x) => { if (/^\/videos\/[\w.-]+$/.test(x.media_path || "")) o[x.media_path] = x.media_path; });
    const chemins = lot.map((x) => x.media_path).filter((c) => c && !c.startsWith("/"));
    if (chemins.length) {
      const { data: sg } = await supabase.storage.from("medias").createSignedUrls(chemins, 3600);
      (sg || []).forEach((x) => { if (x.signedUrl) o[x.path] = x.signedUrl; });
    }
    setUrls((avant) => suite ? { ...avant, ...o } : o);
    setChargement(false);
    setPlus(false);
  }
  useEffect(() => { setChargement(true); setPosts([]); setFin(false); charger(); }, [vue]);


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
    if (!["image", "video", "audio"].includes(t)) return avertir("Choisis une photo, une vidéo ou un son.");
    const max = t === "video" ? 25 : 10;
    if (x.size > max * 1024 * 1024) return avertir("Fichier trop lourd (" + max + " Mo maximum).");
    if (t === "video" && (await dureeVideo(x)) > 61) return avertir("Vidéo trop longue (1 minute maximum).");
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
    const rep = p.aime
      ? await supabase.from("post_likes").delete().eq("post_id", p.id).eq("user_id", user.id)
      : await supabase.from("post_likes").insert({ post_id: p.id });
    if (rep.error) { setMsg("Action impossible, réessaie."); charger(); }
  }

  async function supprimer(p) {
    await supabase.from("posts").delete().eq("id", p.id);
    if (p.media_path && !p.media_path.startsWith("/")) await supabase.storage.from("medias").remove([p.media_path]);
    setPosts((avant) => avant.filter((x) => x.id !== p.id));
  }

  // « Pas intéressé » : la publication disparaît et l'algorithme en tient compte
  async function pasInteresse(p) {
    setPosts((avant) => avant.filter((x) => x.id !== p.id));
    const { error } = await supabase.rpc("pas_interesse", { p_post: p.id, p_valeur: true });
    setToast(error ? "Action impossible, réessaie." : "C’est noté : tu verras moins de publications comme celle-ci.");
    setTimeout(() => setToast(""), 3000);
  }

  // Nouveau commentaire : on met juste le compteur à jour (sans recharger tout le fil)
  function compterCommentaire(p, delta) {
    setPosts((avant) => avant.map((x) => x.id === p.id ? { ...x, nb_comments: Math.max(0, Number(x.nb_comments) + delta) } : x));
  }

  async function signaler(p) {
    const raison = await demanderMotif("Pourquoi signales-tu cette publication ?");
    if (raison === null) return;
    const { error } = await supabase.from("post_reports").insert({ post_id: p.id, reason: raison });
    avertir(error?.code === "23505" ? "Tu as déjà signalé ce contenu. L’équipe va le regarder." : error ? "Signalement impossible." : "Merci, ton signalement a été envoyé.");
  }

  async function sauver(p) {
    setPosts(posts.map((x) => x.id === p.id ? { ...x, sauve: !x.sauve } : x));
    const rep = p.sauve
      ? await supabase.from("post_saves").delete().eq("post_id", p.id).eq("user_id", user.id)
      : await supabase.from("post_saves").insert({ post_id: p.id });
    if (rep.error) { setMsg("Action impossible, réessaie."); charger(); }
  }

  async function partager(p) {
    const texte = p.title + (p.body ? "\n" + p.body : "") + "\n— Parlons Études";
    if (navigator.share) { try { await navigator.share({ text: texte }); } catch { /* annulé */ } }
    else { await navigator.clipboard?.writeText(texte); avertir("Texte copié !"); }
  }

  // Avec fil_v2 / v3, le tri et le filtrage sont faits côté serveur
  const liste = v2.current ? posts : vue === "suivis" ? posts.filter((p) => suivis.includes(p.user_id)) : vue === "sons" ? posts.filter((p) => p.kind === "audio") : posts;

  // Diapositive à l'écran (une seule publication à la fois, comme TikTok)
  const [actif, setActif] = useState(null);
  const [muet, setMuet] = useState(false);
  const [menu, setMenu] = useState(null);
  const defil = useRef(null);
  const ids = liste.map((p) => p.id).join(",");

  useEffect(() => {
    supabase.from("follows").select("followed_id").eq("follower_id", user.id)
      .then(({ data }) => setSuivis((data || []).map((x) => x.followed_id)));
  }, []);
  useEffect(() => { if (defil.current) defil.current.scrollTop = 0; setActif(null); }, [vue]);

  useEffect(() => {
    const racine = defil.current;
    if (!racine) return;
    const o = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActif(e.target.dataset.id); });
    }, { root: racine, threshold: 0.6 });
    racine.querySelectorAll(".diapo[data-id]").forEach((el) => o.observe(el));
    return () => o.disconnect();
  }, [ids, chargement]);

  // Précharge la suite quand il reste 3 publications
  useEffect(() => {
    const i = liste.findIndex((p) => p.id === actif);
    if (i >= 0 && i >= liste.length - 3 && !fin && !plus && !chargement) charger(true);
  }, [actif, fin, plus, chargement, ids]);

  // Flèches du clavier (ordinateur)
  useEffect(() => {
    const touche = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "") || !defil.current) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        defil.current.scrollBy({ top: (e.key === "ArrowDown" ? 1 : -1) * defil.current.clientHeight, behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", touche);
    return () => window.removeEventListener("keydown", touche);
  }, []);

  function suivant(p) {
    const i = liste.findIndex((x) => x.id === p.id);
    const n = liste[i + 1];
    if (n) defil.current?.querySelector('[data-id="' + n.id + '"]')?.scrollIntoView({ behavior: "smooth" });
  }

  async function suivre(p) {
    setSuivis((s) => [...s, p.user_id]);
    const { error } = await supabase.from("follows").insert({ followed_id: p.user_id });
    if (error && error.code !== "23505") { setSuivis((s) => s.filter((x) => x !== p.user_id)); setMsg("Action impossible, réessaie."); }
  }

  const actions = { aimer, sauver, partager, suivre, suivant, commenter: (p) => setCom(p.id), plus: (p) => setMenu(p) };
  const postCom = com && posts.find((p) => p.id === com);
  const titreVide = vue === "suivis" || vue === "gardes" ? "Rien ici pour l’instant" : vue === "sons" ? "Pas encore de sons" : "Bienvenue sur Parlons Études !";

  return (
    <div className="tt">
      <div className="tt-haut">
        {cloche}
        <div className="tt-onglets" role="tablist">
          <button className={vue === "suivis" ? "on" : ""} onClick={() => setVue("suivis")}>Suivis</button>
          <button className={vue === "pour-toi" ? "on" : ""} onClick={() => setVue("pour-toi")}>Pour toi</button>
          <button className={vue === "sons" ? "on" : ""} onClick={() => setVue("sons")}>Sons</button>
          <button className={vue === "gardes" ? "on" : ""} onClick={() => setVue("gardes")} aria-label="Enregistrés">🔖</button>
        </div>
        <button className="tt-publier" onClick={() => setOuvert(true)} aria-label="Publier une astuce">＋</button>
      </div>

      <div className="tt-defil" ref={defil}>
        {chargement && <section className="diapo tt-centre"><div className="tt-roue" aria-label="Chargement" /></section>}
        {!chargement && liste.length === 0 && (
          <section className="diapo tt-centre">
            <div className="vide-carte">
              <div className="vide-ill" />
              <h3>{titreVide}</h3>
              <p>{vue === "suivis" ? "Suis des élèves dans l’onglet Amis pour voir leurs astuces ici." : vue === "gardes" ? "Appuie sur 🔖 sous une astuce pour la retrouver ici." : vue === "sons" ? "Publie un son de cours (mémo vocal, leçon audio) pour lancer la playlist." : "Partage ta première astuce de cours et aide les autres élèves."}</p>
              {(vue === "pour-toi" || vue === "sons") && <button onClick={() => setOuvert(true)}>Publier ma première astuce</button>}
            </div>
          </section>
        )}
        {!chargement && liste.map((p, i) => (
          <Diapo key={p.id} p={p} i={i} url={p.media_path ? urls[p.media_path] : null} actif={actif === p.id}
            muet={muet} setMuet={setMuet} photo={photos[p.user_id]} moi={p.user_id === user.id}
            suivi={suivis.includes(p.user_id)} vue={vue} user={user} voir={voir} actions={actions} />
        ))}
        {!chargement && liste.length > 0 && plus && <section className="diapo tt-centre"><div className="tt-roue" aria-label="Chargement" /></section>}
        {!chargement && liste.length > 0 && fin && (
          <section className="diapo tt-centre">
            <div className="tt-fin">
              <b>🎉</b>
              <h3>Tu as tout vu</h3>
              <p>Reviens plus tard, ou partage toi aussi une astuce.</p>
              <button onClick={() => setOuvert(true)}>✏️ Publier une astuce</button>
              <button className="lien" onClick={() => { setChargement(true); setPosts([]); setFin(false); charger(); if (defil.current) defil.current.scrollTop = 0; }}>↻ Revoir le fil</button>
            </div>
          </section>
        )}
      </div>

      {(toast || msg) && <div className="toast" role="status" onClick={() => setMsg("")}>{toast || msg}</div>}

      {ouvert && (
        <Feuille fermer={() => setOuvert(false)}>
          <form onSubmit={publier}>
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
        </Feuille>
      )}

      {postCom && (
        <Feuille fermer={() => setCom(null)} titre={postCom.nb_comments + " commentaire" + (Number(postCom.nb_comments) > 1 ? "s" : "")}>
          <Commentaires post={postCom} user={user} change={(delta) => compterCommentaire(postCom, delta)} voir={voir} />
        </Feuille>
      )}

      {menu && (
        <Feuille fermer={() => setMenu(null)}>
          <div className="tt-menu">
            {menu.user_id !== user.id && vue !== "gardes" && <button onClick={() => { pasInteresse(menu); setMenu(null); }}>🙅 Pas intéressé</button>}
            {menu.user_id !== user.id && <button onClick={() => { signaler(menu); setMenu(null); }}>🚩 Signaler</button>}
            {menu.user_id === user.id && <button className="danger" onClick={async () => { const p = menu; setMenu(null); if (await confirmer("Supprimer cette publication ?", "Supprimer")) supprimer(p); }}>🗑️ Supprimer</button>}
            <button onClick={() => { partager(menu); setMenu(null); }}>↗️ Partager</button>
            <button className="lien" onClick={() => setMenu(null)}>Annuler</button>
          </div>
        </Feuille>
      )}
    </div>
  );
}

// Panneau qui monte du bas de l'écran (commentaires, publier, options)
function Feuille({ fermer, titre, children }) {
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape") fermer(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  return createPortal(
    <div className="tt-voile" onClick={fermer}>
      <div className="tt-feuille" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <div className="tt-feuille-tete">
          <span className="tt-poignee" />
          {titre && <b>{titre}</b>}
          <button className="tt-fermer" onClick={fermer} aria-label="Fermer">✕</button>
        </div>
        <div className="tt-feuille-corps">{children}</div>
      </div>
    </div>,
    document.body
  );
}

const ICONES_MATIERE = { Maths: "📐", "Physique-Chimie": "⚗️", SVT: "🧬", Français: "📖", Philo: "💭", "Histoire-Géo": "🌍", Anglais: "🇬🇧" };

// Une publication en plein écran
function Diapo({ p, i, url, actif, muet, setMuet, photo, moi, suivi, vue, user, voir, actions }) {
  const media = useRef(null);
  const clic = useRef(null);
  const [pause, setPause] = useState(false);
  const [prog, setProg] = useState(0);
  const [coeur, setCoeur] = useState(0);
  const [long, setLong] = useState(false);
  const joue = (p.kind === "video" || p.kind === "audio") && url;

  // Lecture automatique de la publication à l'écran, pause des autres
  useEffect(() => {
    const m = media.current;
    if (!m) return;
    if (actif) {
      setPause(false);
      m.play()?.catch(() => {
        // Le navigateur refuse le son sans geste de l'élève : on lance en muet
        if (!m.muted) { m.muted = true; setMuet(true); m.play().catch(() => setPause(true)); } else setPause(true);
      });
    } else {
      m.pause();
      try { m.currentTime = 0; } catch { /* pas encore chargé */ }
      setProg(0);
    }
  }, [actif, url]);

  function temps() {
    const m = media.current;
    if (!m || !m.duration) return;
    setProg(m.currentTime / m.duration);
    if (m.currentTime >= m.duration - 0.6) marquerFini(p.id);
  }

  // Un appui : pause / lecture (ou active le son). Deux appuis : j'aime.
  function toucher() {
    if (clic.current) {
      clearTimeout(clic.current); clic.current = null;
      setCoeur((c) => c + 1);
      if (!p.aime) actions.aimer(p);
      return;
    }
    clic.current = setTimeout(() => {
      clic.current = null;
      const m = media.current;
      if (!m) return;
      if (muet) { m.muted = false; setMuet(false); if (m.paused) m.play().catch(() => {}); setPause(false); return; }
      if (m.paused) { m.play().catch(() => {}); setPause(false); } else { m.pause(); setPause(true); }
    }, 260);
  }

  const texte = !(p.media_path && url) || p.kind === "texte";
  const desc = (texte ? "" : p.title) + (p.body && !texte ? " — " + p.body : "");

  return (
    <article className={"diapo tt-" + (texte ? "texte" : p.kind)} data-id={p.id} style={{ "--accent": DEGRADES[i % DEGRADES.length] }}>
      <Sentinelle post={p} user={user} />
      <div className="tt-scene" onClick={toucher}>
        {texte && (
          <div className="tt-carte-texte">
            <span className="tt-matiere-ico" aria-hidden="true">{ICONES_MATIERE[p.matiere] || "💡"}</span>
            <h2 className="tt-grand">{p.title}</h2>
            {p.body && <p className="tt-corps">{p.body}</p>}
          </div>
        )}
        {!texte && p.kind === "photo" && <>
          <img className="tt-flou" src={url} alt="" aria-hidden="true" />
          <img className="tt-photo" src={url} alt={p.title} />
        </>}
        {!texte && p.kind === "video" && (
          <video ref={media} className="tt-video" src={url} playsInline loop muted={muet} preload={actif ? "auto" : "metadata"} onTimeUpdate={temps} />
        )}
        {!texte && p.kind === "audio" && <>
          <div className="tt-son">
            <div className={"tt-disque" + (actif && !pause ? " tourne" : "")}><span>{ICONES_MATIERE[p.matiere] || "🎵"}</span></div>
            <h2 className="tt-grand">{p.title}</h2>
          </div>
          <audio ref={media} src={url} loop={vue !== "sons"} muted={muet} preload={actif ? "auto" : "none"} onTimeUpdate={temps}
            onEnded={() => { marquerFini(p.id); actions.suivant(p); }} />
        </>}
        {joue && pause && <span className="tt-play" aria-hidden="true">▶</span>}
        {coeur > 0 && <span key={coeur} className="tt-coeur" aria-hidden="true">❤️</span>}
      </div>

      {joue && muet && actif && (
        <button className="tt-muet" onClick={() => { const m = media.current; if (m) { m.muted = false; m.play().catch(() => {}); } setMuet(false); setPause(false); }}>🔇 Touche pour le son</button>
      )}

      <div className="tt-actions">
        <div className="tt-av">
          <Avatar nom={p.auteur} url={photo} onClick={() => voir(p.user_id)} />
          {!moi && !suivi && <button className="tt-suivre" onClick={() => actions.suivre(p)} aria-label={"Suivre @" + (p.auteur || "élève")}>+</button>}
        </div>
        <button className={"tt-btn" + (p.aime ? " aime" : "")} onClick={() => actions.aimer(p)} aria-label="J’aime"><i>{p.aime ? "❤️" : "🤍"}</i><span>{p.nb_likes}</span></button>
        <button className="tt-btn" onClick={() => actions.commenter(p)} aria-label="Commentaires"><i>💬</i><span>{p.nb_comments}</span></button>
        <button className={"tt-btn" + (p.sauve ? " garde" : "")} onClick={() => actions.sauver(p)} aria-label="Enregistrer"><i>🔖</i><span>{p.sauve ? "Gardé" : "Garder"}</span></button>
        <button className="tt-btn" onClick={() => actions.partager(p)} aria-label="Partager"><i>↗️</i><span>Partager</span></button>
        <button className="tt-btn" onClick={() => actions.plus(p)} aria-label="Plus d’options"><i>⋯</i></button>
      </div>

      <div className="tt-infos">
        <div className="tt-qui">
          <button type="button" className="tt-nom" onClick={() => voir(p.user_id)}>@{p.auteur || "élève"}</button>
          {p.auteur_prof && <span className="prof" title="Professeur vérifié">✓ Prof</span>}
        </div>
        <div className="tt-meta"><span className="tt-tag">{p.matiere || "Cours"}</span>{depuis(p.created_at)}{p.niveau ? " · " + p.niveau : ""} · 👁 {p.nb_vues}</div>
        {desc && (
          <p className={"tt-desc" + (long ? " ouvert" : "")} onClick={() => setLong(!long)}>
            {desc}{!long && desc.length > 90 && <b> plus</b>}
          </p>
        )}
        {p.raison && <div className="tt-raison">✨ {p.raison}</div>}
      </div>
      {joue && <div className="tt-prog"><span style={{ width: prog * 100 + "%" }} /></div>}
    </article>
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
    const { data: g } = await supabase.from("groups").select("*").neq("type", "direct").order("created_at", { ascending: false });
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

function Discussions({ user, ouvrir, voir, nonLus }) {
  const [liste, setListe] = useState(null);
  const [autres, setAutres] = useState({});
  const photos = useAvatars(Object.values(autres).map((a) => a.id));

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("group_members").select("groups(*)").eq("user_id", user.id);
      const groupes = (data || []).map((x) => x.groups).filter(Boolean);
      const prives = groupes.filter((g) => g.type === "direct").map((g) => g.id);
      if (prives.length) {
        const { data: m } = await supabase.from("group_members").select("group_id, profiles(id, username, full_name)").in("group_id", prives).neq("user_id", user.id);
        setAutres(Object.fromEntries((m || []).filter((x) => x.profiles).map((x) => [x.group_id, x.profiles])));
      }
      setListe(groupes);
    })();
  }, []);

  if (!liste) return <p className="vide">Chargement…</p>;
  // La discussion la plus récente d'abord.
  const date = (g) => nonLus[g.id]?.dernier || g.created_at || "";
  const triee = [...liste].sort((a, b) => date(b).localeCompare(date(a)));
  const pastille = (g) => nonLus[g.id]?.nb > 0 && <b className="pastille" aria-label={nonLus[g.id].nb + " non lus"}>{nonLus[g.id].nb > 99 ? "99+" : nonLus[g.id].nb}</b>;
  const directs = triee.filter((g) => g.type === "direct");
  const recues = directs.filter((g) => g.demande_de && g.demande_de !== user.id);
  const prives = directs.filter((g) => !recues.includes(g));
  const groupes = triee.filter((g) => g.type !== "direct");
  const ouvrirPrive = (g) => {
    const a = autres[g.id];
    ouvrir({ ...g, titre: a ? "@" + a.username : "Compte supprimé", autreId: a?.id });
  };
  const ligne = (g, sousTitre, bouton) => {
    const a = autres[g.id];
    return (
      <div className="carte rang ami" key={g.id}>
        <Avatar nom={a?.username || "?"} url={a ? photos[a.id] : null} taille="moyen" onClick={a ? () => voir(a.id) : undefined} />
        <div>
          <strong>{a ? "@" + a.username : "Compte supprimé"}</strong>{pastille(g)}<br />
          <small>{sousTitre || a?.full_name || "Discussion privée"}</small>
        </div>
        <button onClick={() => ouvrirPrive(g)}>{bouton}</button>
      </div>
    );
  };
  return (
    <div className="page">
      <ReglagePush discret />
      {recues.length > 0 && <>
        <h2>Demandes de message <span className="compteur">{recues.length}</span></h2>
        <p className="indice">Ces élèves veulent t’écrire. Lis leur message, puis accepte, refuse ou bloque.</p>
        {recues.map((g) => ligne(g, "veut t’envoyer un message", "Voir"))}
      </>}
      <h2>Messages privés</h2>
      {prives.length === 0 && <p className="vide">Pour écrire à un élève, ouvre son profil et appuie sur « 💬 Écrire ». Si vous ne vous suivez pas tous les deux, ton premier message sera une demande.</p>}
      {prives.map((g) => ligne(g, g.demande_de ? "⏳ demande envoyée, en attente" : null, "Ouvrir"))}
      <h2>Mes groupes</h2>
      {groupes.length === 0 && <p className="vide">Tu n’as rejoint aucun groupe. Va dans l’onglet Groupes pour en rejoindre un.</p>}
      {groupes.map((g) => (
        <div className="carte rang" key={g.id}>
          <div>
            <strong>{g.name}</strong>{pastille(g)}<br />
            <small>{g.type === "public" ? "Public" : "Privé"}</small>
          </div>
          <button onClick={() => ouvrir(g)}>Ouvrir</button>
        </div>
      ))}
    </div>
  );
}

function enLigne(p) {
  return !!p && p.visible && Date.now() - new Date(p.vu_le).getTime() < 150000;
}

function Amis({ user, voir }) {
  const [eleves, setEleves] = useState(null);
  const [suivis, setSuivis] = useState([]);
  const [stats, setStats] = useState({});
  const [pres, setPres] = useState({});
  const [profs, setProfs] = useState([]);
  const [q, setQ] = useState("");
  const [erreur, setErreur] = useState("");
  const [photos, setPhotos] = useState({});

  async function charger() {
    const mot = q.trim().replace(/[%,()*]/g, "");
    const requete = (champs) => {
      let req = supabase.from("profiles").select(champs).neq("id", user.id).order("username").limit(100);
      if (mot) req = req.or("username.ilike.%" + mot + "%,full_name.ilike.%" + mot + "%");
      return req;
    };
    let { data: p, error } = await requete("id, username, full_name, niveau, serie, avatar_path");
    // Base pas encore mise à jour (colonne avatar_path absente) : on charge sans les photos.
    if (error && /avatar_path/.test(error.message || "")) ({ data: p, error } = await requete("id, username, full_name, niveau, serie"));
    setErreur(error ? "Impossible de charger les élèves. Réessaie." : "");
    const ids = (p || []).map((x) => x.id);
    const { data: s } = await supabase.from("follows").select("followed_id").eq("follower_id", user.id);
    const { data: st } = ids.length ? await supabase.rpc("stats_profils", { p_ids: ids }) : { data: [] };
    const { data: pr } = ids.length ? await supabase.from("presence").select("user_id, vu_le, visible").in("user_id", ids) : { data: [] };
    const { data: tp } = ids.length ? await supabase.from("teacher_profiles").select("user_id").eq("statut", "valide").in("user_id", ids) : { data: [] };
    setEleves(p || []);
    setSuivis((s || []).map((x) => x.followed_id));
    setStats(Object.fromEntries((st || []).map((x) => [x.user_id, x])));
    setPres(Object.fromEntries((pr || []).map((x) => [x.user_id, x])));
    setProfs((tp || []).map((x) => x.user_id));
    const chemins = (p || []).map((x) => x.avatar_path).filter(Boolean);
    if (chemins.length) setPhotos(await urlsAvatars(chemins));
  }
  useEffect(() => {
    const t = setTimeout(charger, 300);
    return () => clearTimeout(t);
  }, [q]);

  async function basculer(e) {
    const suit = suivis.includes(e.id);
    setSuivis(suit ? suivis.filter((x) => x !== e.id) : [...suivis, e.id]);
    const rep = suit
      ? await supabase.from("follows").delete().eq("follower_id", user.id).eq("followed_id", e.id)
      : await supabase.from("follows").insert({ followed_id: e.id });
    if (rep.error) { setErreur("Action impossible, réessaie."); charger(); }
  }

  return (
    <div className="page">
      <h2>Mes amis</h2>
      <input type="search" placeholder="Chercher un élève ou un professeur" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Rechercher" />
      {erreur && <p className="info" role="status">{erreur}</p>}
      {!eleves && <><div className="skel" /><div className="skel" /></>}
      {eleves && eleves.length === 0 && <p className="vide">{q ? "Aucun résultat pour cette recherche." : "Aucun autre élève pour l’instant. Invite tes camarades !"}</p>}
      {(eleves || []).map((e) => (
        <div className="carte rang ami" key={e.id}>
          <Avatar nom={e.username} url={photos[e.avatar_path]} taille="moyen" onClick={() => voir(e.id)} />
          <div>
            <strong><button type="button" className="nom-lien" onClick={() => voir(e.id)}>@{e.username}</button>{profs.includes(e.id) && <span className="prof" title="Professeur vérifié">✓ Prof</span>}{enLigne(pres[e.id]) && <span className="en-ligne" title="En ligne" role="img" aria-label="En ligne" />}</strong><br />
            <small>{e.full_name}{e.niveau ? " · " + e.niveau : ""}{e.serie ? " " + e.serie : ""}</small><br />
            <small>{stats[e.id]?.abonnes ?? 0} abonné(s) · {stats[e.id]?.publications ?? 0} publication(s)</small>
          </div>
          <button className={suivis.includes(e.id) ? "suivi" : ""} onClick={() => basculer(e)}>
            {suivis.includes(e.id) ? "Suivi" : "Suivre"}
          </button>
        </div>
      ))}
    </div>
  );
}

function Commentaires({ post, user, change, voir }) {
  const meta = user.user_metadata || {};
  const [liste, setListe] = useState(null);
  const [texte, setTexte] = useState("");
  const photos = useAvatars((liste || []).map((c) => c.user_id));

  async function charger() {
    const { data } = await supabase.from("post_comments").select("*").eq("post_id", post.id).order("created_at").limit(100);
    setListe(data || []);
  }
  useEffect(() => { charger(); }, [post.id]);

  async function envoyer(e) {
    e.preventDefault();
    const b = texte.trim();
    if (!b) return;
    setTexte("");
    const { error } = await supabase.from("post_comments").insert({ post_id: post.id, body: b, auteur: meta.username });
    charger(); if (!error) change(1);
  }
  async function supprimer(c) {
    const { error } = await supabase.from("post_comments").delete().eq("id", c.id);
    charger(); if (!error) change(-1);
  }

  return (
    <div className="coms">
      {liste === null && <small>Chargement…</small>}
      {liste && liste.length === 0 && <small>Aucun commentaire. Sois le premier !</small>}
      {(liste || []).map((c) => (
        <div className="com" key={c.id}>
          <Avatar nom={c.auteur} url={photos[c.user_id]} taille="mini" onClick={() => voir(c.user_id)} />
          <button type="button" className="nom-lien" onClick={() => voir(c.user_id)}>@{c.auteur || "élève"}</button> {c.body}
          {c.user_id === user.id && <button className="petit" onClick={() => supprimer(c)}>Supprimer</button>}
        </div>
      ))}
      <form className="com-form" onSubmit={envoyer}>
        <input value={texte} onChange={(e) => setTexte(e.target.value)} placeholder="Écris un commentaire" maxLength={500} />
        <button>OK</button>
      </form>
    </div>
  );
}

function NouveauMdp({ fin }) {
  const [mdp, setMdp] = useState("");
  const [msg, setMsg] = useState("");
  async function valider(e) {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password: mdp });
    if (error) return setMsg(error.message);
    fin();
  }
  return (
    <div className="app">
      <header><h1>Parlons <span>Études</span></h1></header>
      <form className="carte" onSubmit={valider}>
        <h2>Nouveau mot de passe</h2>
        <input type="password" placeholder="Nouveau mot de passe (6 caractères minimum)" minLength={6} value={mdp} onChange={(e) => setMdp(e.target.value)} required />
        <button>Enregistrer</button>
        {msg && <p className="info">{msg}</p>}
      </form>
    </div>
  );
}

function Cloche({ user, onglet, ouvrir }) {
  const [n, setN] = useState(0);
  async function compter() {
    const { count } = await supabase.from("notifications").select("id", { count: "exact", head: true }).eq("user_id", user.id).eq("lu", false);
    setN(count || 0);
  }
  useEffect(() => {
    compter();
    const t = setInterval(compter, 30000);
    return () => clearInterval(t);
  }, [onglet]);
  return <button className="cloche" onClick={ouvrir} aria-label="Notifications">🔔{n > 0 && <b>{n > 9 ? "9+" : n}</b>}</button>;
}

// Retrouve la conversation privée existante avec un élève (sans en créer).
async function discussionAvec(moi, autre) {
  const paire = [moi, autre].sort().join(":");
  const [{ data: g }, { data: p }] = await Promise.all([
    supabase.from("groups").select("id, type, name, demande_de").eq("paire", paire).maybeSingle(),
    supabase.from("profiles").select("username").eq("id", autre).maybeSingle(),
  ]);
  return g && p ? { ...g, titre: "@" + p.username, autreId: autre } : null;
}

// Une seule publication avec ses commentaires (ouverte depuis une notification).
function Publication({ id, user, voir, fermer }) {
  const [p, setP] = useState(undefined);
  const [url, setUrl] = useState(null);
  useEffect(() => {
    let actif = true;
    setP(undefined); setUrl(null);
    (async () => {
      const { data } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
      if (!actif) return;
      setP(data || null);
      const c = data?.media_path;
      if (!c) return;
      if (c.startsWith("/")) return setUrl(c);
      const { data: s } = await supabase.storage.from("medias").createSignedUrl(c, 3600);
      if (actif) setUrl(s?.signedUrl || null);
    })();
    return () => { actif = false; };
  }, [id]);
  return (
    <Feuille fermer={fermer} titre={p?.title || "Publication"}>
      {p === undefined && <p>Chargement…</p>}
      {p === null && <p>Cette publication n’existe plus.</p>}
      {p && <>
        {p.body && <p className="pub-texte">{p.body}</p>}
        {url && p.kind === "photo" && <img className="pub-media" src={url} alt={p.title} />}
        {url && p.kind === "video" && <video className="pub-media" src={url} controls playsInline />}
        {url && p.kind === "audio" && <audio className="pub-media" src={url} controls />}
        <Commentaires post={p} user={user} change={() => {}} voir={voir} />
      </>}
    </Feuille>
  );
}

// Où mène une notification quand on appuie dessus.
function lienNotif(x) {
  if (x.post_id) return "publication." + x.post_id;
  if (!x.actor_id) return null;
  return (x.kind === "follow" ? "profil." : "discussion.") + x.actor_id;
}

function Notifs({ user, suivre }) {
  const [liste, setListe] = useState(null);
  useEffect(() => {
    supabase.from("notifications").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).limit(50)
      .then(async ({ data }) => {
        setListe(data || []);
        if ((data || []).some((x) => !x.lu)) await supabase.from("notifications").update({ lu: true }).eq("user_id", user.id).eq("lu", false);
      });
  }, []);
  if (!liste) return <p className="vide">Chargement…</p>;
  return (
    <div className="page">
      <h2>Notifications</h2>
      <ReglagePush />
      {liste.length === 0 && <p className="vide">Rien pour l’instant. Publie une astuce : tu seras prévenu quand on l’aime ou la commente.</p>}
      {liste.map((x) => (
        <button type="button" className={"carte notif" + (x.lu ? "" : " neuf")} key={x.id} disabled={!lienNotif(x)} onClick={() => suivre(lienNotif(x))}>
          <span>{x.texte}</span><small>{depuis(x.created_at)}</small>
        </button>
      ))}
    </div>
  );
}

function Regles({ retour }) {
  return (
    <div className="page">
      <button className="lien" onClick={retour}>← Retour</button>
      <div className="carte regles">
        <h2>Règles de la communauté</h2>
        <ul>
          <li>Sois respectueux : pas d’insultes, de harcèlement, de moqueries ni de discrimination.</li>
          <li>Pas de contenu sexuel, violent, haineux ou dangereux.</li>
          <li>Ne publie pas d’informations privées (numéro de téléphone, adresse, mot de passe), ni de photo ou de vidéo d’une personne sans son accord.</li>
          <li>Ne publie que ce que tu as le droit de partager : pas de musique, de vidéo ou de texte copiés.</li>
          <li>Un seul compte par personne, avec ton vrai niveau.</li>
          <li>Un contenu te gêne ? Touche « Signaler ». L’équipe peut retirer des publications et suspendre des comptes.</li>
        </ul>
        <h3>Confidentialité</h3>
        <ul>
          <li>Nous gardons : ton e-mail, ton mot de passe (stocké de façon sécurisée), ton nom, ton nom d’utilisateur, ton niveau, ta série, ta photo et ta présentation si tu en ajoutes, et ce que tu publies.</li>
          <li>Pour choisir les publications de ton fil, nous notons celles que tu regardes, combien de temps, et celles que tu aimes ou gardes. Les autres élèves ne voient pas ce que tu as regardé.</li>
          <li>Les autres élèves voient ton nom, ton nom d’utilisateur, ta photo, ta présentation, ton niveau et ta série. Ton e-mail n’est jamais montré.</li>
          <li>Tes publications sont visibles par tous les élèves connectés. Les messages d’un groupe sont visibles par ses membres.</li>
          <li>Tu peux supprimer tes publications, commentaires et messages à tout moment. Si une publication ou un message a été signalé, l’équipe de modération en garde une copie jusqu’à ce que le signalement soit traité, même si tu supprimes ton compte.</li>
          <li>Si tu signales une erreur dans une fiche, nous gardons la fiche, le problème choisi et ton texte jusqu’à la correction. Nous n’enregistrons ni ton nom ni ton compte.</li>
          <li>Les données sont hébergées chez Supabase et Vercel.</li>
          <li>Si tu actives les notifications, elles passent par le service de ton navigateur (Google, Apple, Mozilla ou Microsoft). Le contenu de tes messages privés n’y figure pas. Tu peux les couper à tout moment.</li>
          <li>Si tu as moins de 18 ans, demande l’accord d’un parent ou d’un tuteur avant de t’inscrire.</li>
          <li>Tu peux écrire en privé à n’importe quel élève. Si vous ne vous suivez pas tous les deux, ton premier message est une demande : un seul message, en texte, que l’autre peut accepter, refuser ou bloquer. S’il refuse, tu ne peux pas lui renvoyer de demande pendant 30 jours. Les messages privés ne sont visibles que par vous deux, et par l’équipe de modération si un message est signalé.</li>
          <li>Tu peux bloquer un élève : il ne pourra plus t’écrire, t’appeler, te suivre, ni aimer ou commenter tes publications.</li>
          <li>Les appels audio et vidéo sont possibles seulement entre élèves qui se suivent l’un l’autre. Ils ne sont pas enregistrés. Nous gardons 30 jours qui a appelé qui et quand. Pendant un appel, vos deux appareils se connectent directement : l’adresse IP de chacun peut être visible par l’autre.</li>
          <li>Pendant un appel vidéo, ne filme personne sans son accord et n’enregistre pas l’écran. Si un appel te met mal à l’aise, raccroche, bloque l’élève et parles-en à un adulte de confiance.</li>
        </ul>
        <h3 id="suppression">Supprimer ton compte</h3>
        <ul>
          <li>Dans l’appli ou sur le site : onglet « Moi », puis « Supprimer mon compte », écris SUPPRIMER et confirme.</li>
          <li>Sont supprimés définitivement et tout de suite : ton compte, ton profil et ta photo, tes publications, commentaires, j’aime, messages, vocaux et fichiers (sauf la copie d’un contenu signalé, gardée jusqu’au traitement du signalement).</li>
          <li>Les groupes que tu as créés restent pour leurs autres membres.</li>
          <li>Pour une question, une demande de suppression, ou si tu n’arrives plus à te connecter : <a href={"mailto:" + CONTACT}>{CONTACT}</a>.</li>
        </ul>
      </div>
    </div>
  );
}

function Moderation({ retour }) {
  const [liste, setListe] = useState(null);
  const [demandes, setDemandes] = useState([]);
  const [messages, setMessages] = useState([]);
  const [version, setVersion] = useState(0); // recharge la liste des comptes suspendus

  async function suspendreAuteur(id, nom, motif) {
    if (id && (await suspendre(id, nom, motif))) setVersion((v) => v + 1);
  }

  async function charger() {
    const { data } = await supabase.from("post_reports").select("id, reason, created_at, posts(id, user_id, title, body, auteur, kind, media_path)").order("created_at", { ascending: false }).limit(100);
    setListe(data || []);
    const { data: d } = await supabase.rpc("demandes_profs");
    setDemandes(d || []);
    const { data: m } = await supabase.rpc("signalements_messages");
    setMessages(m || []);
  }
  async function traiterMessage(r, supprimer) {
    if (supprimer && !(await confirmer("Supprimer ce message pour tout le monde ?", "Supprimer"))) return;
    // Le fichier d'abord : une fois le message effacé, il ne serait plus accessible.
    if (supprimer && (r.kind === "audio" || r.kind === "fichier")) {
      const d = await detailMessage(r.id);
      if (!d) return;
      if (d.chemin) {
        const { error } = await supabase.storage.from(d.seau).remove([d.chemin]);
        if (error) return avertir("Action impossible : " + error.message);
      }
    }
    const { error } = await supabase.rpc("traiter_signalement_message", { p_report: r.id, p_supprimer: supprimer });
    if (error) avertir("Action impossible : " + error.message);
    charger();
  }
  useEffect(() => { charger(); }, []);

  async function retirer(r) {
    if (!r.posts || !(await confirmer("Supprimer cette publication ?", "Supprimer"))) return;
    await supabase.from("posts").delete().eq("id", r.posts.id);
    if (r.posts.media_path && !r.posts.media_path.startsWith("/")) await supabase.storage.from("medias").remove([r.posts.media_path]);
    charger();
  }
  async function ignorer(r) {
    await supabase.from("post_reports").delete().eq("id", r.id);
    charger();
  }
  async function decider(t, statut) {
    await supabase.from("teacher_profiles").update({ statut, valide_le: statut === "valide" ? new Date().toISOString() : null }).eq("user_id", t.user_id);
    charger();
  }

  if (!liste) return <p className="vide">Chargement…</p>;
  return (
    <div className="page">
      <button className="lien" onClick={retour}>← Retour</button>
      <ErreursFiches />
      <h2>Demandes professeur</h2>
      {demandes.length === 0 && <p className="vide">Aucune demande pour l’instant.</p>}
      {demandes.map((t) => (
        <div className="carte mod" key={t.user_id}>
          <strong>@{t.username} · {t.full_name}</strong>
          <p>{t.ecole || "Établissement non précisé"} · {t.matieres || "matières non précisées"}</p>
          <small>{t.email} · {t.statut === "en_attente" ? "en attente" : t.statut}</small>
          <div className="act-mod">
            {t.statut !== "valide" && <button onClick={() => decider(t, "valide")}>✓ Valider</button>}
            {t.statut !== "refuse" && <button className="lien" onClick={() => decider(t, "refuse")}>Refuser</button>}
          </div>
        </div>
      ))}
      <h2>Messages signalés</h2>
      {messages.length === 0 && <p className="vide">Aucun message signalé.</p>}
      {messages.map((r) => (
        <div className="carte mod" key={r.id}>
          <small>{depuis(r.created_at)} · motif : {r.reason || "non précisé"}</small>
          <strong>@{r.auteur || "compte supprimé"} · {r.groupe === "Discussion privée" ? "🔒 message privé" : "groupe « " + (r.groupe || "?") + " »"}</strong>
          <p>{r.kind === "audio" ? "🎤 Message vocal" : r.kind === "fichier" ? "📎 Fichier : " + (r.file_name || "sans nom") : r.body}</p>
          {(r.kind === "audio" || r.kind === "fichier") && <ApercuSignale trouver={async () => { const d = await detailMessage(r.id); return d && { ...d, genre: genreFichier(d) }; }} />}
          <div className="act-mod">
            <button onClick={() => traiterMessage(r, true)}>Supprimer le message</button>
            <button className="lien danger" onClick={async () => { const d = await detailMessage(r.id); if (d) suspendreAuteur(d.auteur_id, r.auteur, r.reason); }}>Suspendre l’auteur</button>
            <button className="lien" onClick={() => traiterMessage(r, false)}>Ignorer</button>
          </div>
        </div>
      ))}
      <h2>Publications signalées</h2>
      {liste.length === 0 && <p className="vide">Aucune publication signalée.</p>}
      {liste.map((r) => (
        <div className="carte mod" key={r.id}>
          <small>{depuis(r.created_at)} · motif : {r.reason || "non précisé"}</small>
          {r.posts
            ? <><strong>@{r.posts.auteur} · {r.posts.kind}</strong><p>{r.posts.title}{r.posts.body ? " — " + r.posts.body : ""}</p></>
            : <p>Publication déjà supprimée.</p>}
          {r.posts?.media_path && <ApercuSignale trouver={async () => ({ seau: "medias", chemin: r.posts.media_path, genre: r.posts.kind })} />}
          <div className="act-mod">
            {r.posts && <button onClick={() => retirer(r)}>Supprimer la publication</button>}
            {r.posts && <button className="lien danger" onClick={() => suspendreAuteur(r.posts.user_id, r.posts.auteur, r.reason)}>Suspendre l’auteur</button>}
            <button className="lien" onClick={() => ignorer(r)}>Ignorer</button>
          </div>
        </div>
      ))}
      <Preuves version={version} suspendreAuteur={suspendreAuteur} />
      <Suspensions version={version} />
    </div>
  );
}

function Dons() {
  const [copie, setCopie] = useState(false);
  const wave = DON_WAVE.startsWith("https://") ? DON_WAVE : "";
  if (!wave && !DON_ORANGE) return null;
  async function copier() {
    try {
      await navigator.clipboard.writeText(DON_ORANGE);
      setCopie(true);
      setTimeout(() => setCopie(false), 2000);
    } catch { /* copie impossible */ }
  }
  return (
    <div className="carte don">
      <h2>Soutenir Parlons Études</h2>
      <p>Les dons sont libres et servent à faire vivre et grandir la plateforme. Ils ne donnent aucun avantage.</p>
      <div className="act-mod">
        {wave && <a className="bouton-don" href={wave} target="_blank" rel="noopener noreferrer">Donner avec Wave</a>}
        {DON_ORANGE && <button onClick={copier}>{copie ? "Numéro copié ✓" : "Copier le numéro Orange Money"}</button>}
      </div>
      {DON_ORANGE && <small>Orange Money : {DON_ORANGE}</small>}
    </div>
  );
}

function Moi({ user, aller }) {
  const m = user.user_metadata || {};
  const [admin, setAdmin] = useState(false);
  const [stats, setStats] = useState(null);
  const [visible, setVisible] = useState(false);
  const [prof, setProf] = useState(null);
  const [profil, setProfil] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [edition, setEdition] = useState(false);
  const [msg, setMsg] = useState("");

  async function chargerProfil() {
    const { data } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
    const p = { username: m.username, full_name: m.full_name, niveau: m.niveau, serie: m.serie, ...(data || {}) };
    setProfil(p);
    setPhoto(p.avatar_path ? (await urlsAvatars([p.avatar_path]))[p.avatar_path] || null : null);
  }

  useEffect(() => {
    chargerProfil();
    supabase.rpc("is_admin").then(({ data }) => setAdmin(data === true));
    supabase.rpc("stats_profils", { p_ids: [user.id] }).then(({ data }) => setStats((data || [])[0] || null));
    supabase.from("presence").select("visible").eq("user_id", user.id).maybeSingle().then(({ data }) => setVisible(data?.visible === true));
    supabase.from("teacher_profiles").select("statut").eq("user_id", user.id).maybeSingle().then(({ data }) => setProf(data?.statut || null));
  }, []);

  async function basculerPresence() {
    const v = !visible;
    setVisible(v);
    const { error } = await supabase.from("presence").upsert({ user_id: user.id, visible: v, vu_le: new Date().toISOString() }, { onConflict: "user_id" });
    if (error) setVisible(!v);
  }

  if (!profil) return <div className="page"><div className="skel" /></div>;

  if (edition) {
    return (
      <div className="page">
        <EditerProfil user={user} profil={profil} photoActuelle={photo} fin={async (ok) => {
          setEdition(false);
          if (ok) { setMsg("Profil mis à jour ✓"); await chargerProfil(); }
        }} />
      </div>
    );
  }

  return (
    <div className="page">
      <EnteteProfil profil={profil} photo={photo} prof={prof === "valide"} stats={stats} role={m.type === "professeur" ? "Professeur" : "Élève"}>
        {prof === "en_attente" && <p className="info">Ton statut de professeur est en attente de validation.</p>}
        {prof === "refuse" && <p className="info">Ta demande de statut de professeur n’a pas été acceptée.</p>}
        <button className="suivre-profil" onClick={() => { setMsg(""); setEdition(true); }}>✏️ Modifier mon profil</button>
        {!photo && <p className="indice centre">Ajoute une photo pour que tes camarades te reconnaissent.</p>}
        {msg && <p className="info" role="status">{msg}</p>}
      </EnteteProfil>
      <label className="carte reglage">
        <input type="checkbox" checked={visible} onChange={basculerPresence} />
        <span>Afficher quand je suis en ligne<small>Si c’est désactivé, personne ne voit si tu es connecté.</small></span>
      </label>
      <ReglagePush />
      <Dons />
      {admin && <button onClick={() => aller("mod")}>🛡️ Modération</button>}
      <button className="lien" onClick={() => aller("regles")}>Règles et confidentialité</button>
      <button className="lien" onClick={async () => { await couperPush(); supabase.auth.signOut(); }}>Se déconnecter</button>
      <SupprimerCompte user={user} />
    </div>
  );
}

const TYPES_FICHIERS = [
  "image/jpeg", "image/png", "image/webp", "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

// « Aujourd'hui », « Hier » ou la date, pour séparer les jours dans une discussion.
function jour(d) {
  const x = new Date(d), hier = new Date();
  if (x.toDateString() === hier.toDateString()) return "Aujourd’hui";
  hier.setDate(hier.getDate() - 1);
  if (x.toDateString() === hier.toDateString()) return "Hier";
  return x.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: x.getFullYear() === new Date().getFullYear() ? undefined : "numeric" });
}

function Chat({ groupe, user, retour, voir, lu }) {
  const [msgs, setMsgs] = useState([]);
  const [urls, setUrls] = useState({});
  const liens = useRef(new Map()); // liens déjà signés : un nouveau message ne coupe pas un vocal en cours
  const [chrono, setChrono] = useState(0);
  const [texte, setTexte] = useState("");
  const [rec, setRec] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  const fichierRef = useRef(null);
  const bas = useRef(null);
  const prive = groupe.type === "direct";
  const [demande, setDemande] = useState(groupe.demande_de || null);
  const [fermee, setFermee] = useState(false);
  const [action, setAction] = useState(false);
  const [menu, setMenu] = useState(null);
  const [membres, setMembres] = useState(false);
  const heure = (d) => new Date(d).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

  async function chargerDemande() {
    if (!prive) return;
    const { data, error } = await supabase.from("groups").select("demande_de").eq("id", groupe.id).maybeSingle();
    if (error) return;
    if (!data) { setFermee(true); return; }
    setDemande(data.demande_de || null);
  }

  async function charger() {
    chargerDemande();
    const { data } = await supabase.from("messages").select("*, profiles(username)").eq("group_id", groupe.id).order("created_at", { ascending: false }).limit(200);
    const liste = (data || []).reverse();
    setMsgs(liste);
    const o = {};
    for (const [bucket, champ] of [["audios", "audio_path"], ["fichiers", "file_path"]]) {
      const chemins = liste.filter((m) => m[champ]).map((m) => m[champ]);
      const manquants = chemins.filter((c) => !(liens.current.get(c)?.expire > Date.now()));
      if (manquants.length) {
        const { data: s } = await supabase.storage.from(bucket).createSignedUrls(manquants, 3600);
        (s || []).forEach((x) => { if (x.signedUrl) liens.current.set(x.path, { url: x.signedUrl, expire: Date.now() + 3000000 }); });
      }
      chemins.forEach((c) => { const l = liens.current.get(c); if (l) o[c] = l.url; });
    }
    setUrls(o);
  }

  // Discussion lue : à l'ouverture, à chaque nouveau message et au retour sur l'appli.
  const dernierRecu = msgs.filter((m) => m.user_id !== user.id).at(-1)?.id;
  useEffect(() => {
    const marquer = () => { if (document.visibilityState === "visible") supabase.rpc("marquer_lu", { p_groupe: groupe.id }).then(() => lu?.()); };
    marquer();
    document.addEventListener("visibilitychange", marquer);
    return () => document.removeEventListener("visibilitychange", marquer);
  }, [groupe.id, dernierRecu]);

  useEffect(() => {
    charger();
    const canal = supabase.channel("groupe-" + groupe.id)
      .on("postgres_changes", { event: "*", schema: "public", table: "messages", filter: "group_id=eq." + groupe.id }, charger)
      .subscribe();
    return () => { supabase.removeChannel(canal); };
  }, [groupe.id]);

  // Tant qu'une demande est en attente, on vérifie régulièrement si elle a été acceptée.
  useEffect(() => {
    if (!demande) return;
    const t = setInterval(chargerDemande, 15000);
    return () => clearInterval(t);
  }, [demande]);

  // Durée affichée pendant l'enregistrement d'un vocal.
  useEffect(() => {
    if (!rec) return;
    const debut = Date.now();
    setChrono(0);
    const t = setInterval(() => setChrono(Math.floor((Date.now() - debut) / 1000)), 500);
    return () => clearInterval(t);
  }, [rec]);

  async function repondre(accepter) {
    if (!accepter && !(await confirmer("Refuser cette demande ? La conversation sera effacée.", "Refuser"))) return;
    setAction(true);
    try {
      await repondreDemande(groupe.id, accepter);
      if (accepter) { setDemande(null); charger(); } else retour();
    } catch (e) { avertir(e.message); }
    setAction(false);
  }
  async function bloquerAuteur() {
    if (!groupe.autreId || !(await confirmer("Bloquer " + groupe.titre + " ? Cet élève ne pourra plus t’écrire.", "Bloquer"))) return;
    setAction(true);
    try {
      await bloquer(user.id, groupe.autreId);
      await repondreDemande(groupe.id, false);
      retour();
    } catch (e) { avertir(e.message); setAction(false); }
  }

  useEffect(() => { bas.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs]);

  async function envoyer(e) {
    e.preventDefault();
    const b = texte.trim();
    if (!b) return;
    setTexte("");
    const { error } = await supabase.from("messages").insert({ group_id: groupe.id, kind: "texte", body: b });
    if (error) { setTexte(b); avertir(error.message || "Envoi impossible."); }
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
        const type = (r.mimeType || "audio/mp4").split(";")[0]; // sans « ;codecs=… »
        const ext = type.includes("webm") ? "webm" : type.includes("ogg") ? "ogg" : "m4a";
        const duree = Math.min(120, Math.max(1, Math.round((Date.now() - debut) / 1000)));
        const chemin = groupe.id + "/" + user.id + "-" + Date.now() + "." + ext;
        const up = await supabase.storage.from("audios").upload(chemin, new Blob(morceaux, { type }), { contentType: type });
        if (up.error) return avertir("Envoi impossible : " + up.error.message);
        await supabase.from("messages").insert({ group_id: groupe.id, kind: "audio", audio_path: chemin, duration_seconds: duree });
        charger();
      };
      r.start();
      setRec(r);
      setTimeout(() => { if (r.state === "recording") r.stop(); }, 120000);
    } catch {
      avertir("Autorise le micro pour envoyer un message vocal.");
    }
  }

  async function joindre(e) {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    if (!TYPES_FICHIERS.includes(f.type)) return avertir("Format non accepté. Choisis une image (JPG, PNG, WebP), un PDF ou un document Word (.docx).");
    if (f.size > 5 * 1024 * 1024) return avertir("Fichier trop lourd (5 Mo maximum).");
    setEnvoi(true);
    const propre = f.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-80);
    const chemin = groupe.id + "/" + user.id + "-" + Date.now() + "-" + propre;
    const up = await supabase.storage.from("fichiers").upload(chemin, f, { contentType: f.type });
    if (up.error) { setEnvoi(false); return avertir("Envoi impossible : " + up.error.message); }
    await supabase.from("messages").insert({ group_id: groupe.id, kind: "fichier", file_path: chemin, file_name: f.name.slice(0, 120), file_type: f.type, file_size: f.size });
    setEnvoi(false);
    charger();
  }

  async function signaler(m) {
    const raison = await demanderMotif("Pourquoi signales-tu ce message ?");
    if (raison === null) return;
    const { error } = await supabase.from("reports").insert({ message_id: m.id, reason: raison });
    avertir(error?.code === "23505" ? "Tu as déjà signalé ce contenu. L’équipe va le regarder." : error ? "Signalement impossible." : "Merci, ton signalement a été envoyé.");
  }

  async function supprimer(m) {
    if (!(await confirmer("Supprimer ce message pour tout le monde ?", "Supprimer"))) return;
    await supabase.from("messages").delete().eq("id", m.id);
    if (m.audio_path) await supabase.storage.from("audios").remove([m.audio_path]);
    if (m.file_path) await supabase.storage.from("fichiers").remove([m.file_path]);
    charger();
  }

  function contenu(m) {
    if (m.kind === "audio") return urls[m.audio_path] ? <Vocal src={urls[m.audio_path]} duree={m.duration_seconds} /> : "Vocal…";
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
        <button className="lien" onClick={retour}>← Retour</button>
        {groupe.autreId
          ? <button type="button" className="nom-lien" onClick={() => voir(groupe.autreId)}><strong>{groupe.titre}</strong></button>
          : <strong>{groupe.titre || groupe.name}</strong>}
        {prive ? <small className="prive-indice">🔒 Privé</small> : <button className="lien" onClick={() => setMembres(true)}>👥 Membres</button>}
        {membres && <Feuille fermer={() => setMembres(false)} titre="Membres"><Membres groupe={groupe} user={user} voir={(id) => { setMembres(false); voir(id); }} quitte={retour} /></Feuille>}
        {prive && groupe.autreId && !demande && !fermee && <BoutonsAppel ami={{ id: groupe.autreId, username: groupe.titre.replace(/^@/, "") }} />}
      </div>
      <div className="fil">
        {msgs.length > 0 && !demande && <p className="aide-bulle">Appuie sur un message pour le signaler ou le supprimer.</p>}
        {msgs.length === 0 && !fermee && <p className="vide">{demande ? "Aucun message pour l’instant." : "Aucun message. Écris ou envoie un vocal !"}</p>}
        {msgs.map((m, i) => {
          const moi = m.user_id === user.id;
          const j = jour(m.created_at);
          return (
            <Fragment key={m.id}>
            {(i === 0 || jour(msgs[i - 1].created_at) !== j) && <p className="jour"><span>{j}</span></p>}
            <div className={"bulle " + (moi ? "moi" : "autre")} onClick={(e) => { if (!e.target.closest("a,button,input")) setMenu(menu === m.id ? null : m.id); }}>
              {!moi && !prive && <div className="auteur"><button type="button" className="nom-lien" onClick={() => voir(m.user_id)}>{m.profiles?.username || "élève"}</button></div>}
              <div className="contenu-bulle">{contenu(m)}<span className="heure">{heure(m.created_at)}</span></div>
              {menu === m.id && (
                <div className="actions-bulle">
                  {!moi && <button className="petit" onClick={() => signaler(m)}>Signaler</button>}
                  {moi && <button className="petit" onClick={() => supprimer(m)}>Supprimer</button>}
                </div>
              )}
            </div>
            </Fragment>
          );
        })}
        <div ref={bas} />
      </div>
      {fermee ? (
        <div className="carte demande"><p>Cette conversation n’existe plus : la demande a été refusée.</p></div>
      ) : demande && demande !== user.id ? (
        <div className="carte demande">
          <p><strong>{groupe.titre}</strong> veut t’écrire. Il ne pourra pas t’envoyer d’autre message tant que tu n’as pas accepté.</p>
          <div className="act-mod">
            <button disabled={action} onClick={() => repondre(true)}>Accepter</button>
            <button className="lien" disabled={action} onClick={() => repondre(false)}>Refuser</button>
            <button className="lien danger" disabled={action} onClick={bloquerAuteur}>🚫 Bloquer</button>
          </div>
        </div>
      ) : demande && msgs.some((m) => m.user_id === user.id) ? (
        <div className="carte demande"><p>⏳ Demande envoyée. Tu pourras continuer la discussion quand {groupe.titre} l’aura acceptée.</p></div>
      ) : (
        <>
          {demande && <p className="indice demande-indice">Vous ne vous suivez pas tous les deux : ton premier message sera une demande. Un seul message, en texte.</p>}
          <form className="barre" onSubmit={envoyer}>
            <input value={texte} disabled={!!rec} onChange={(e) => setTexte(e.target.value)} placeholder={rec ? "🔴 Enregistrement… " + Math.floor(chrono / 60) + ":" + String(chrono % 60).padStart(2, "0") : demande ? "Présente-toi en un message" : "Écris un message"} maxLength={demande ? 500 : undefined} />
            {!demande && <>
              <input type="file" ref={fichierRef} onChange={joindre} accept="image/jpeg,image/png,image/webp,application/pdf,.docx" hidden />
              <button type="button" disabled={envoi || !!rec} onClick={() => fichierRef.current.click()} aria-label="Joindre un fichier">{envoi ? "…" : "📎"}</button>
              {(rec || !texte.trim()) && <button type="button" onClick={enregistrer} aria-label={rec ? "Arrêter et envoyer le vocal" : "Enregistrer un message vocal"}>{rec ? "Envoyer" : "🎤"}</button>}
            </>}
            {(demande || (!rec && texte.trim())) && <button className="envoi">Envoyer</button>}
          </form>
        </>
      )}
    </div>
  );
}
