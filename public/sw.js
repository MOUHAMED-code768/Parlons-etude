// Service worker minimal : le réseau d'abord (le site est toujours à jour),
// la dernière version en cache seulement si l'élève est hors connexion.
const CACHE = "parlons-etudes-v2";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  // On ne touche qu'aux fichiers du site lui-même (pas Supabase, pas /api).
  if (req.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/") || url.pathname.startsWith("/videos/")) return; // vidéos : lecture directe (requêtes partielles)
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
