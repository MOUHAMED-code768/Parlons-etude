// Contenu d'une fiche de Terminale payante : donné seulement aux élèves dont l'accès est actif.
import fs from "node:fs";
import path from "node:path";
import rendu from "../outils/rendu.cjs";

const URL_SUPABASE = "https://shtrygqhuyopbzhamgqv.supabase.co";
const CLE_PUBLIQUE = "sb_publishable_srQqAhoV0k4Spc5-LZNOdg_QK9pkI1G";
let fiches = null;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  const auth = req.headers.authorization || "";
  if (!auth.startsWith("Bearer ")) return res.status(401).json({ error: "Connexion requise" });
  try {
    const r = await fetch(URL_SUPABASE + "/rest/v1/rpc/acces_terminale", {
      method: "POST", headers: { apikey: CLE_PUBLIQUE, authorization: auth, "content-type": "application/json" }, body: "{}",
    });
    if (r.status === 401 || r.status === 403) return res.status(401).json({ error: "Connexion requise" });
    if (!r.ok) return res.status(502).json({ error: "Vérification impossible" });
    if ((await r.json()) !== true) return res.status(402).json({ error: "Accès payant" });
    fiches ||= rendu.lireFiches(fs.readFileSync(path.join(process.cwd(), "fiches/terminale.md"), "utf8"));
    const f = fiches.find((x) => x.slug === req.query.slug);
    if (!f) return res.status(404).json({ error: "Fiche introuvable" });
    res.status(200).json({ html: f.html });
  } catch {
    res.status(502).json({ error: "Vérification impossible" });
  }
}
