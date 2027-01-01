// Service worker minimal : le réseau d'abord (le site est toujours à jour),
// la dernière version en cache seulement si l'élève est hors connexion.
// Exception : /assets/, dont le nom change à chaque version, est lu dans le cache d'abord.
const CACHE = "parlons-etudes-v3";
const sansEmpreinte = (chemin) => chemin.replace(/-[\w-]{8}(\.\w+)$/, "$1");

async function fichierVersionne(req) {
  const cache = await caches.open(CACHE);
  const connu = await cache.match(req);
  if (connu) return connu;
  const rep = await fetch(req);
  if (rep.ok) {
    await cache.put(req, rep.clone());
    // L'ancienne version du même fichier ne sert plus.
    const nom = new URL(req.url).pathname;
    for (const k of await cache.keys()) {
      const p = new URL(k.url).pathname;
      if (p !== nom && p.startsWith("/assets/") && sansEmpreinte(p) === sansEmpreinte(nom)) await cache.delete(k);
    }
  }
  return rep;
}

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const c of await caches.keys()) if (c.startsWith("parlons-etudes-") && c !== CACHE) await caches.delete(c);
  await self.clients.claim();
})()));

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  // On ne touche qu'aux fichiers du site lui-même (pas Supabase, pas /api).
  if (req.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/") || url.pathname.startsWith("/videos/")) return; // vidéos : lecture directe (requêtes partielles)
  if (url.pathname.startsWith("/assets/")) return e.respondWith(fichierVersionne(req));
  e.respondWith(
    fetch(req)
      .then((rep) => {
        if (rep.ok) { const copie = rep.clone(); caches.open(CACHE).then((c) => c.put(req, copie)); }
        return rep;
      })
      .catch(() => caches.match(req).then((r) => r || (req.mode === "navigate" ? caches.match("/") : undefined)))
  );
});

// Notifications push : appels, messages, commentaires, abonnés.
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json(); } catch { /* contenu illisible */ }
  e.waitUntil((async () => {
    const pages = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    // Appli déjà à l'écran : elle prévient elle-même. (Apple exige de toujours afficher.)
    const apple = /iPhone|iPad|Macintosh/.test(self.navigator.userAgent);
    if (!apple && pages.some((p) => p.visibilityState === "visible")) return;
    await self.registration.showNotification(d.titre || "Parlons Études", {
      body: d.texte || "Tu as une nouvelle notification.",
      icon: "/icon-192.png", badge: "/favicon-96.png", lang: "fr",
      tag: d.tag, renotify: !!d.tag, requireInteraction: !!d.appel,
      vibrate: d.appel ? [500, 250, 500, 250, 500, 250, 500] : [200],
      data: { ouvrir: d.ouvrir || "notifs" },
    });
  })());
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const ouvrir = e.notification.data?.ouvrir || "notifs";
  e.waitUntil((async () => {
    const [page] = await self.clients.matchAll({ type: "window" });
    if (page) {
      page.postMessage({ ouvrir });
      return page.focus();
    }
    return self.clients.openWindow("/?ouvrir=" + encodeURIComponent(ouvrir));
  })());
});
