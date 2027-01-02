import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "@fontsource-variable/inter";
import "@fontsource-variable/bricolage-grotesque";
import "./index.css";
import "./effets.css";

// Accueil déjà écrit dans la page mais caché (voir public/demarrage.js) : on l'enlève avant de
// retirer la classe, sinon il apparaîtrait un instant.
const racine = document.getElementById("root");
if (document.documentElement.classList.contains("app-directe")) racine.replaceChildren();
document.documentElement.classList.remove("app-directe");
createRoot(racine).render(<App />);

// Service worker : rend le site installable (appli Android / écran d'accueil).
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}
