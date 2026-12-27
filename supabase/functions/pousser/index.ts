// Envoie une notification push aux appareils d'un élève. Appelée seulement par la base
// (déclencheur declencher_push), avec un secret partagé rangé dans push_config.
import webpush from "npm:web-push@3.6.7";

const URL_BASE = Deno.env.get("SUPABASE_URL")! + "/rest/v1/";
const CLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const UUID = /^[0-9a-f-]{36}$/;

async function base(chemin: string, options: RequestInit = {}) {
  const r = await fetch(URL_BASE + chemin, {
    ...options,
    headers: { apikey: CLE, authorization: "Bearer " + CLE, "content-type": "application/json", prefer: "return=representation" },
  });
  if (!r.ok) throw new Error("base " + r.status + " " + chemin.split("?")[0]);
  return await r.json();
}

function pareil(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

Deno.serve(async (req) => {
  try {
    if (req.method !== "POST") return new Response("", { status: 405 });
    let [config] = await base("push_config?select=*");
    if (!config || !pareil(req.headers.get("x-secret") || "", config.secret)) return new Response("", { status: 401 });

    if (!config.cle_publique) {
      const k = webpush.generateVAPIDKeys();
      await base("push_config?cle_publique=is.null", { method: "PATCH", body: JSON.stringify({ cle_publique: k.publicKey, cle_privee: k.privateKey }) });
      [config] = await base("push_config?select=*"); // en cas d'appels simultanés, la première clé gagne
    }

    const { type, id } = await req.json();
    if (type === "initialiser") return Response.json({ pret: true });
    if (!UUID.test(id || "")) return new Response("", { status: 400 });

    let dest: string, contenu: Record<string, unknown>, duree: number;
    if (type === "appels") {
      const [a] = await base(`appels?id=eq.${id}&statut=eq.sonne&select=id,de,vers,video`);
      if (!a) return Response.json({ envoyes: 0 });
      const [p] = await base(`profiles?id=eq.${a.de}&select=username`);
      dest = a.vers;
      duree = 40;
      contenu = { titre: "@" + (p?.username || "élève"), texte: a.video ? "📹 Appel vidéo entrant" : "📞 Appel entrant", ouvrir: "appel", tag: "appel-" + a.de, appel: true };
    } else if (type === "notifications") {
      const [n] = await base(`notifications?id=eq.${id}&select=user_id,actor_id,kind,texte,post_id`);
      if (!n) return Response.json({ envoyes: 0 });
      dest = n.user_id;
      duree = 86400;
      const ouvrir = n.kind === "comment" && n.post_id ? "publication." + n.post_id
        : n.actor_id ? (n.kind === "follow" ? "profil." : "discussion.") + n.actor_id : "notifs";
      contenu = { titre: "Parlons Études", texte: n.texte, ouvrir, tag: n.kind + "-" + (n.post_id || n.actor_id || id) };
    } else return new Response("", { status: 400 });

    const abonnements = await base(`push_abonnements?user_id=eq.${dest}&select=id,endpoint,p256dh,auth`);
    const resultats = await Promise.allSettled(abonnements.map(async (s: { id: string; endpoint: string; p256dh: string; auth: string }) => {
      const d = webpush.generateRequestDetails(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify(contenu),
        { TTL: duree, urgency: "high", vapidDetails: { subject: "https://www.parlonsetude.com", publicKey: config.cle_publique, privateKey: config.cle_privee } },
      );
      delete d.headers["Content-Length"];
      const r = await fetch(d.endpoint, { method: "POST", headers: d.headers as Record<string, string>, body: new Uint8Array(d.body), signal: AbortSignal.timeout(10000) });
      await r.body?.cancel();
      // Appareil qui n'existe plus : on l'oublie.
      if (r.status === 404 || r.status === 410) await base(`push_abonnements?id=eq.${s.id}`, { method: "DELETE" });
      if (!r.ok) throw new Error("push " + r.status + " " + new URL(s.endpoint).host);
    }));
    for (const r of resultats) if (r.status === "rejected") console.error(String(r.reason));
    return Response.json({ envoyes: resultats.filter((r) => r.status === "fulfilled").length, sur: resultats.length });
  } catch (e) {
    console.error(String(e));
    return Response.json({ erreur: true }, { status: 500 });
  }
});
