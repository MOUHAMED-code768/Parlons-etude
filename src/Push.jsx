// Notifications push : le téléphone prévient d'un appel ou d'un message même quand l'appli est fermée.
// Côté base : supabase/migrations/20261228_non_lus_et_push.sql ; envoi : supabase/functions/pousser.
import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";

const possible = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
const iphone = () => /iPhone|iPad/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

function octets(b64) {
  const s = atob(b64.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(b64.length / 4) * 4, "="));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

const abonnement = async () => (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription() ?? null;

async function inscrire() {
  const { data: cle, error } = await supabase.rpc("cle_push");
  if (error || !cle) throw new Error("Les notifications arrivent très bientôt. Réessaie plus tard.");
  const reg = await navigator.serviceWorker.ready;
  const s = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: octets(cle) }));
  const { endpoint, keys } = s.toJSON();
  const { error: e } = await supabase.rpc("abonner_push", { p_endpoint: endpoint, p_p256dh: keys.p256dh, p_auth: keys.auth });
  if (e) throw new Error(e.message);
}

// À l'ouverture : l'appareil déjà autorisé reste relié au bon compte.
export function rafraichirPush() {
  if (possible() && Notification.permission === "granted") abonnement().then((s) => s && inscrire()).catch(() => {});
}

// À la déconnexion : cet appareil ne reçoit plus les notifications du compte.
export async function couperPush() {
  try {
    const s = possible() && (await abonnement());
    if (!s) return;
    await supabase.rpc("desabonner_push", { p_endpoint: s.endpoint });
    await s.unsubscribe();
  } catch { /* la déconnexion continue */ }
}

// discret : seulement s'il reste quelque chose à activer.
export function ReglagePush({ discret }) {
  const [etat, setEtat] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    if (!possible()) return setEtat(iphone() ? "installer" : "impossible");
    if (Notification.permission === "denied") return setEtat("refuse");
    abonnement().then((s) => setEtat(s && Notification.permission === "granted" ? "actif" : "inactif")).catch(() => setEtat("inactif"));
  }, []);

  async function activer() {
    setMsg("");
    try {
      const p = await Notification.requestPermission();
      if (p !== "granted") return setEtat(p === "denied" ? "refuse" : "inactif");
      setEtat("attente");
      await inscrire();
      setEtat("actif");
    } catch (e) { setEtat("inactif"); setMsg(e.message || "Activation impossible, réessaie."); }
  }

  if (!etat || etat === "impossible" || (discret && (etat === "actif" || etat === "refuse"))) return null;
  if (etat === "actif") return (
    <div className="carte push"><p>🔔 Notifications activées sur cet appareil.</p>
      <button className="lien" onClick={async () => { await couperPush(); setEtat("inactif"); }}>Désactiver</button></div>
  );
  return (
    <div className="carte push">
      <div><strong>Ne rate aucun appel ni message</strong>
        {etat === "installer" && <p>Sur iPhone : appuie sur Partager, puis « Sur l’écran d’accueil ». Ouvre ensuite Parlons Études depuis cette icône pour activer les notifications.</p>}
        {etat === "refuse" && <p>Les notifications sont bloquées. Autorise-les pour Parlons Études dans les réglages de ton téléphone ou de ton navigateur.</p>}
        {(etat === "inactif" || etat === "attente") && <p>Ton téléphone te prévient même quand l’appli est fermée.</p>}
        {msg && <p className="info" role="status">{msg}</p>}
      </div>
      {(etat === "inactif" || etat === "attente") && <button disabled={etat === "attente"} onClick={activer}>{etat === "attente" ? "Un instant…" : "Activer"}</button>}
    </div>
  );
}
