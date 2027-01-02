// Outils de modération : voir un contenu signalé et suspendre un compte.
// Côté base : supabase/migrations/20261231_protection_eleves.sql
import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import { avertir, choisir, confirmer } from "./Dialogues.jsx";

const DUREES = { "1 jour": 1, "7 jours": 7, "30 jours": 30, "1 an": 365 };

function erreurMod(error) {
  if (error.code === "PGRST202") return "Cette fonction n’est pas encore installée dans la base.";
  return "Action impossible : " + error.message;
}

export async function suspendre(eleveId, nom, motif) {
  const choix = await choisir("Suspendre @" + (nom || "élève") + " pendant combien de temps ?", Object.keys(DUREES));
  if (!choix) return false;
  const { error } = await supabase.rpc("suspendre_eleve", { p_eleve: eleveId, p_jours: DUREES[choix], p_motif: motif || null });
  await avertir(error ? erreurMod(error) : "Compte suspendu : " + choix + ".");
  return !error;
}

// Auteur et pièce jointe d'un message signalé ; null (avec un avertissement) en cas d'échec.
export async function detailMessage(reportId) {
  const { data, error } = await supabase.rpc("detail_signalement_message", { p_report: reportId });
  if (error || !data?.[0]) { avertir(error ? erreurMod(error) : "Ce message n’existe plus."); return null; }
  return data[0];
}

// Rien n'est chargé avant l'appui : la modération choisit de voir ou non un contenu signalé.
export function ApercuSignale({ trouver }) {
  const [media, setMedia] = useState(null);
  const [etat, setEtat] = useState("");
  async function voir() {
    setEtat("Chargement…");
    const f = await trouver();
    if (!f?.chemin) return setEtat("");
    if (f.chemin.startsWith("/")) { setEtat(""); return setMedia({ ...f, url: f.chemin }); }
    const { data, error } = await supabase.storage.from(f.seau).createSignedUrl(f.chemin, 600);
    if (error || !data?.signedUrl) return setEtat("Fichier introuvable ou accès refusé.");
    setEtat("");
    setMedia({ ...f, url: data.signedUrl });
  }
  if (!media) return <><button type="button" className="lien" onClick={voir}>👁 Voir le contenu</button>{etat && <small role="status">{etat}</small>}</>;
  if (media.genre === "photo") return <img className="pub-media" src={media.url} alt="Contenu signalé" />;
  if (media.genre === "video") return <video className="pub-media" src={media.url} controls playsInline />;
  if (media.genre === "audio") return <audio className="pub-media" src={media.url} controls />;
  return <a href={media.url} target="_blank" rel="noopener noreferrer">📄 Ouvrir le fichier</a>;
}

export const genreFichier = (d) => d.seau === "audios" ? "audio" : d.type_fichier?.startsWith("image/") ? "photo" : "fichier";

// Contenus signalés, puis effacés par leur auteur avant d'avoir été traités.
export function Preuves({ version, suspendreAuteur }) {
  const [liste, setListe] = useState([]);
  const charger = () => supabase.rpc("preuves_a_traiter").then(({ data }) => setListe(data || []));
  useEffect(() => { charger(); }, [version]);
  async function classer(v) {
    if (!(await confirmer("Classer ce signalement ? La copie sera effacée définitivement.", "Classer"))) return;
    if (v.chemin) {
      const { error } = await supabase.storage.from(v.seau).remove([v.chemin]);
      if (error) return avertir(erreurMod(error));
    }
    const { error } = await supabase.rpc("classer_preuve", { p_preuve: v.id });
    if (error) avertir(erreurMod(error));
    charger();
  }
  if (!liste.length) return null;
  return (
    <>
      <h2>Signalés puis effacés</h2>
      <p className="indice">Ces contenus ont été effacés après un signalement. Les élèves ne les voient plus.</p>
      {liste.map((v) => (
        <div className="carte mod" key={v.id}>
          <small>{v.genre === "post" ? "Publication" : "Message"} · motif : {v.motif || "non précisé"}</small>
          <strong>@{v.auteur || "compte supprimé"}{v.auteur_id ? "" : " (compte supprimé)"}</strong>
          {v.texte && <p>{v.texte}</p>}
          {v.chemin && <ApercuSignale trouver={async () => ({ ...v, genre: v.genre === "post" ? v.kind : genreFichier(v) })} />}
          <div className="act-mod">
            {v.auteur_id && <button className="lien danger" onClick={() => suspendreAuteur(v.auteur_id, v.auteur, v.motif)}>Suspendre l’auteur</button>}
            <button className="lien" onClick={() => classer(v)}>Classer</button>
          </div>
        </div>
      ))}
    </>
  );
}

const MOTIFS_FICHE = { reponse: "réponse fausse", faute: "faute d’orthographe", pas_clair: "pas clair", affichage: "mauvais affichage", autre: "autre" };

// Erreurs signalées par les visiteurs dans les fiches et les quiz (anonymes).
export function ErreursFiches() {
  const [liste, setListe] = useState(null);
  const charger = () => supabase.rpc("erreurs_a_traiter").then(({ data }) => setListe(data || []));
  useEffect(() => { charger(); }, []);
  async function classer(x) {
    if (!(await confirmer("Effacer ce signalement ?", "C’est réglé"))) return;
    const { error } = await supabase.rpc("classer_erreur", { p_erreur: x.id });
    if (error) avertir(erreurMod(error));
    charger();
  }
  if (!liste) return null;
  return (
    <>
      <h2>Erreurs dans les fiches{liste.length ? " (" + liste.length + ")" : ""}</h2>
      {liste.length === 0 && <p className="vide">Aucune erreur signalée.</p>}
      {liste.map((x) => {
        const classe = x.page.match(/-(seconde|premiere|terminale)-/)?.[1];
        return (
          <div className="carte mod" key={x.id}>
            <small>{new Date(x.cree_le).toLocaleDateString("fr-FR")} · {MOTIFS_FICHE[x.motif] || x.motif}</small>
            <strong>{x.page.replace(/-/g, " ")} · {x.question === null ? "leçon" : x.question === 0 ? "exercice" : "question " + x.question}</strong>
            {x.message && <p>{x.message}</p>}
            <div className="act-mod">
              {classe && <a style={{ color: "#ffc83d", fontWeight: 700 }} href={"/fiches/" + classe + "/" + x.page + "/" + (x.question ? "#quiz" : "")} target="_blank" rel="noopener">Ouvrir la fiche</a>}
              <button className="lien" onClick={() => classer(x)}>C’est réglé</button>
            </div>
          </div>
        );
      })}
    </>
  );
}

export function Suspensions({ version }) {
  const [liste, setListe] = useState([]);
  const charger = () => supabase.rpc("suspensions_en_cours").then(({ data }) => setListe(data || []));
  useEffect(() => { charger(); }, [version]);
  async function lever(s) {
    if (!(await confirmer("Lever la suspension de @" + s.username + " ?", "Lever"))) return;
    const { error } = await supabase.rpc("suspendre_eleve", { p_eleve: s.user_id, p_jours: 0 });
    if (error) avertir(erreurMod(error));
    charger();
  }
  if (!liste.length) return null;
  return (
    <>
      <h2>Comptes suspendus</h2>
      {liste.map((s) => (
        <div className="carte mod" key={s.user_id}>
          <strong>@{s.username}</strong>
          <small>jusqu’au {new Date(s.jusqu_au).toLocaleDateString("fr-FR")} · motif : {s.motif || "non précisé"}</small>
          <div className="act-mod"><button className="lien" onClick={() => lever(s)}>Lever la suspension</button></div>
        </div>
      ))}
    </>
  );
}
