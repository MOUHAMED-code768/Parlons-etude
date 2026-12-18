// Messages privés (entre amis, ou par demande de message) et suppression de compte.
// Côté base : fonctions ouvrir_discussion et supprimer_mon_compte
// (supabase/migrations/20261218_messages_prives_suppression_compte.sql).
import { useState } from "react";
import { supabase } from "./supabase.js";

const PAS_ENCORE = "Cette fonction arrive très bientôt. Réessaie plus tard.";

function erreurLisible(error) {
  if (!error) return "";
  if (error.code === "PGRST202") return PAS_ENCORE; // fonction pas encore installée dans la base
  return error.message || "Action impossible, réessaie.";
}

// Ouvre (ou retrouve) la conversation privée avec un ami.
// Renvoie un objet groupe prêt pour le Chat, ou lève une Error avec un message lisible.
export async function ouvrirDiscussion(ami) {
  const { data, error } = await supabase.rpc("ouvrir_discussion", { p_ami: ami.id });
  if (error || !data) throw new Error(erreurLisible(error));
  const { data: g } = await supabase.from("groups").select("demande_de").eq("id", data).maybeSingle();
  return { id: data, type: "direct", name: "Discussion privée", titre: "@" + ami.username, autreId: ami.id, demande_de: g?.demande_de || null };
}

// Accepter / refuser une demande de message (fonctions accepter_demande, refuser_demande).
export async function repondreDemande(groupeId, accepter) {
  const { error } = await supabase.rpc(accepter ? "accepter_demande" : "refuser_demande", { p_groupe: groupeId });
  if (error) throw new Error(erreurLisible(error));
}

// Bloque un élève (il ne pourra plus t'écrire).
export async function bloquer(moiId, autreId) {
  const { error } = await supabase.from("blocks").insert({ blocker_id: moiId, blocked_id: autreId });
  if (error && error.code !== "23505") throw new Error(erreurLisible(error));
}

// Bouton « Écrire » d'un profil. Entre amis (abonnement réciproque) la discussion est ouverte ;
// sinon le premier message part comme une demande que l'autre accepte ou refuse.
export function BoutonEcrire({ ami, suit, meSuit, ecrire }) {
  const [msg, setMsg] = useState("");
  const [envoi, setEnvoi] = useState(false);
  if (!ecrire) return null;
  async function ouvrir() {
    setMsg(""); setEnvoi(true);
    try { ecrire(await ouvrirDiscussion(ami)); }
    catch (e) { setMsg(e.message); }
    setEnvoi(false);
  }
  return (
    <>
      <button className="suivre-profil ecrire" onClick={ouvrir} disabled={envoi}>{envoi ? "Un instant…" : "💬 Écrire"}</button>
      {!(suit && meSuit) && <p className="indice centre">Vous ne vous suivez pas tous les deux : si vous n’avez jamais discuté, ton premier message sera une demande que @{ami.username} pourra accepter.</p>}
      {msg && <p className="info" role="status">{msg}</p>}
    </>
  );
}

// Fichiers de l'élève à effacer avant le compte : Supabase interdit de les effacer depuis la base.
async function effacerMesFichiers(uid) {
  const retirer = async (bucket, chemins) => {
    const liste = [...new Set(chemins.filter(Boolean))];
    for (let i = 0; i < liste.length; i += 100) {
      const { error } = await supabase.storage.from(bucket).remove(liste.slice(i, i + 100));
      if (error) throw error;
    }
  };
  const dossier = async (bucket) => {
    const { data, error } = await supabase.storage.from(bucket).list(uid, { limit: 1000 });
    if (error) throw error;
    return (data || []).filter((f) => f.id).map((f) => uid + "/" + f.name);
  };
  const { data: msgs, error } = await supabase.from("messages").select("audio_path, file_path").eq("user_id", uid).limit(5000);
  if (error) throw error;
  await retirer("audios", (msgs || []).map((m) => m.audio_path));
  await retirer("fichiers", (msgs || []).map((m) => m.file_path));
  await retirer("medias", await dossier("medias"));
  await retirer("avatars", await dossier("avatars"));
}

export function SupprimerCompte({ user }) {
  const [ouvert, setOuvert] = useState(false);
  const [mot, setMot] = useState("");
  const [etat, setEtat] = useState("");
  const [envoi, setEnvoi] = useState(false);

  async function supprimer(e) {
    e.preventDefault();
    if (mot.trim().toUpperCase() !== "SUPPRIMER") return setEtat("Écris SUPPRIMER pour confirmer.");
    setEnvoi(true); setEtat("Suppression en cours…");
    try {
      await effacerMesFichiers(user.id);
      const { error } = await supabase.rpc("supprimer_mon_compte");
      if (error) throw new Error(erreurLisible(error));
      await supabase.auth.signOut({ scope: "local" });
      window.location.replace("/");
    } catch (err) {
      setEnvoi(false);
      setEtat(err?.message && err.message !== PAS_ENCORE ? "La suppression n’a pas pu se terminer : " + err.message : PAS_ENCORE);
    }
  }

  if (!ouvert) return <button className="lien danger" onClick={() => setOuvert(true)}>Supprimer mon compte</button>;
  return (
    <form className="carte suppression" onSubmit={supprimer}>
      <h3>Supprimer mon compte</h3>
      <p>Ton compte sera supprimé définitivement, avec tes publications, commentaires, messages, vocaux, fichiers et ta photo. Tu ne pourras pas revenir en arrière.</p>
      <p>Les groupes que tu as créés restent pour leurs autres membres.</p>
      <input value={mot} onChange={(e) => setMot(e.target.value)} placeholder="Écris SUPPRIMER pour confirmer" aria-label="Confirmation" autoCapitalize="characters" disabled={envoi} />
      <div className="actions-suppression">
        <button type="button" className="lien" onClick={() => { setOuvert(false); setMot(""); setEtat(""); }} disabled={envoi}>Annuler</button>
        <button className="danger" disabled={envoi}>{envoi ? "Un instant…" : "Supprimer définitivement"}</button>
      </div>
      {etat && <p className="info" role="status">{etat}</p>}
    </form>
  );
}
