// Donne aux élèves connectés un accès temporaire au relais d'appels (TURN de Cloudflare).
// Sans relais, une partie des appels échoue sur les réseaux mobiles (4G).
// Variables à définir dans Vercel : TURN_KEY_ID et TURN_KEY_API_TOKEN.
const URL_SUPABASE = "https://shtrygqhuyopbzhamgqv.supabase.co";
const CLE_PUBLIQUE = "sb_publishable_srQqAhoV0k4Spc5-LZNOdg_QK9pkI1G";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Méthode non autorisée" });
  const auth = req.headers.authorization || "";
  if (!auth.startsWith("Bearer ")) return res.status(401).json({ error: "Connexion requise" });
  try {
    const verif = await fetch(URL_SUPABASE + "/auth/v1/user", { headers: { apikey: CLE_PUBLIQUE, authorization: auth } });
    if (!verif.ok) return res.status(401).json({ error: "Connexion requise" });
    const { TURN_KEY_ID, TURN_KEY_API_TOKEN } = process.env;
    if (!TURN_KEY_ID || !TURN_KEY_API_TOKEN) return res.status(200).json({ iceServers: [] });
    const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${TURN_KEY_ID}/credentials/generate-ice-servers`, {
      method: "POST",
      headers: { authorization: "Bearer " + TURN_KEY_API_TOKEN, "content-type": "application/json" },
      body: JSON.stringify({ ttl: 14400 }),
    });
    if (!r.ok) return res.status(502).json({ error: "Relais indisponible" });
    const { iceServers } = await r.json();
    res.status(200).json({ iceServers: [].concat(iceServers || []) });
  } catch {
    res.status(502).json({ error: "Relais indisponible" });
  }
}
