// Lu avant l'affichage : l'accueil est déjà écrit dans la page (pour Google et pour s'afficher vite).
// Un élève déjà connecté, ou qui arrive par un lien vers un autre écran, ne doit pas le voir passer.
try {
  if (location.hash.length > 1 || /[?&](code|ouvrir|error)=/.test(location.search)
      || Object.keys(localStorage).some((k) => /^sb-.+-auth-token$/.test(k)))
    document.documentElement.classList.add("app-directe");
} catch { /* stockage bloqué : l'accueil s'affiche */ }
