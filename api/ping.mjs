const URL_SUPABASE = "https://shtrygqhuyopbzhamgqv.supabase.co";
const CLE_PUBLIQUE = "sb_publishable_srQqAhoV0k4Spc5-LZNOdg_QK9pkI1G";

export default async function handler(req, res) {
  try {
    const r = await fetch(URL_SUPABASE + "/rest/v1/groups?select=id&limit=1", {
      headers: { apikey: CLE_PUBLIQUE },
    });
    res.status(200).json({ ok: r.ok, status: r.status });
  } catch {
    res.status(500).json({ ok: false });
  }
}
