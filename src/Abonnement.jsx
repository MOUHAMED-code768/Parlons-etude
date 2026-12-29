// Accès payant aux fiches de Terminale : payer avec Wave, envoyer le numéro de transaction.
// Réglages dans outils/premium.json, règles côté base dans supabase/migrations/20261230_abonnements.sql.
import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import premium from "../outils/premium.json";

export const PREMIUM = premium.actif && premium.lienWave.startsWith("https://pay.wave.com/") ? premium : null;
const date = (d) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export function Abonnement({ user, contact, retour }) {
  const [fin, setFin] = useState(null);
  const [dernier, setDernier] = useState(undefined);
  const [reference, setReference] = useState("");
  const [envoi, setEnvoi] = useState(false);
  const [msg, setMsg] = useState("");

  async function charger() {
    const [{ data: a, error: e1 }, { data: p, error: e2 }] = await Promise.all([
      supabase.from("abonnements").select("fin").eq("user_id", user.id).maybeSingle(),
      supabase.from("paiements").select("reference, statut, cree_le").eq("user_id", user.id).order("cree_le", { ascending: false }).limit(1).maybeSingle(),
    ]);
    if (e1 || e2) setMsg("Impossible de lire ton accès. Vérifie ta connexion.");
    setFin(a?.fin || null);
    setDernier(p || null);
  }
  useEffect(() => { if (PREMIUM) charger(); }, []);

  async function envoyer(e) {
    e.preventDefault();
    setEnvoi(true); setMsg("");
    const { error } = await supabase.rpc("demander_activation", { p_reference: reference });
    setEnvoi(false);
    if (error) return setMsg(error.message);
    setReference("");
    charger();
  }

  if (!PREMIUM) return <div className="page"><button className="lien" onClick={retour}>← Retour</button><p className="vide">Toutes les fiches sont gratuites pour le moment.</p></div>;
  const actif = fin && new Date(fin) > new Date();
  const attente = dernier?.statut === "en_attente";
  return (
    <div className="page">
      <button className="lien" onClick={retour}>← Retour</button>
      <div className="carte abo">
        <h2>Fiches de Terminale</h2>
        {actif
          ? <p className="info">Ton accès est actif jusqu’au {date(fin)}. <a href="/fiches/terminale/">Ouvrir les fiches</a></p>
          : <p><strong>{PREMIUM.prix} F CFA pour {PREMIUM.jours} jours.</strong> Rien n’est prélevé ensuite : tu repaies seulement si tu veux continuer. Les fiches de Seconde et de Première, le fil, les groupes, les messages et les appels restent gratuits.</p>}
        {dernier === undefined ? <p>Chargement…</p> : attente ? (
          <p role="status">⏳ Paiement {dernier.reference} en cours de vérification. Tu recevras une notification.</p>
        ) : (
          <>
            {dernier?.statut === "refuse" && <p className="info">Nous n’avons pas retrouvé le paiement {dernier.reference}. Vérifie le numéro et renvoie-le.</p>}
            <h3>{actif ? "Prolonger" : "Comment payer"}</h3>
            <p>1. Paie {PREMIUM.prix} F avec Wave. Si tu as moins de 18 ans, demande d’abord à un parent.</p>
            <a className="payer" href={PREMIUM.lienWave} target="_blank" rel="noopener noreferrer">Payer {PREMIUM.prix} F avec Wave</a>
            <form onSubmit={envoyer}>
              <label htmlFor="reference">2. Recopie le numéro de transaction de ton reçu Wave.</label>
              <input id="reference" value={reference} onChange={(e) => setReference(e.target.value)} placeholder="Numéro de transaction" minLength={6} maxLength={45} autoCapitalize="characters" autoComplete="off" required />
              <button disabled={envoi}>{envoi ? "Envoi…" : "J’ai payé"}</button>
            </form>
            <p className="indice">L’équipe vérifie chaque paiement à la main, puis active ton accès. N’envoie jamais ton code secret Wave.</p>
          </>
        )}
        {msg && <p className="info" role="alert">{msg}</p>}
        <p className="indice">Un problème avec un paiement ? Écris à <a href={"mailto:" + contact}>{contact}</a>.</p>
      </div>
    </div>
  );
}

// Partie « Modération » : vérifier un paiement dans Wave Business, puis activer ou refuser.
export function PaiementsAVerifier() {
  const [liste, setListe] = useState([]);
  const [msg, setMsg] = useState("");
  const [occupe, setOccupe] = useState(false);
  async function charger() {
    const { data, error } = await supabase.rpc("demandes_paiement");
    if (error) setMsg("Impossible de lire les paiements.");
    setListe(data || []);
  }
  useEffect(() => { if (PREMIUM) charger(); }, []);
  async function traiter(x, valider) {
    setOccupe(true);
    const { error } = await supabase.rpc("traiter_paiement", { p_paiement: x.id, p_valider: valider });
    setMsg(error ? error.message : "");
    await charger();
    setOccupe(false);
  }
  if (!PREMIUM) return null;
  return (
    <>
      <h2>Paiements à vérifier</h2>
      {msg && <p className="info" role="alert">{msg}</p>}
      {liste.length === 0 && <p className="vide">Aucun paiement à vérifier.</p>}
      {liste.map((x) => (
        <div className="carte mod" key={x.id}>
          <strong>@{x.username} · {x.full_name}</strong>
          <p>{x.montant} F · {x.reference}</p>
          <small>Envoyé le {date(x.cree_le)}. Retrouve ce numéro et ce montant dans Wave Business avant d’activer.</small>
          <div className="act-mod">
            <button disabled={occupe} onClick={() => traiter(x, true)}>✓ Activer {x.jours} jours</button>
            <button className="lien" disabled={occupe} onClick={() => traiter(x, false)}>Paiement introuvable</button>
          </div>
        </div>
      ))}
    </>
  );
}
