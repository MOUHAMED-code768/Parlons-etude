// Fenêtres du site, à la place des alert / confirm / prompt du navigateur.
// Chaque fonction renvoie une promesse : await confirmer("Supprimer ?", "Supprimer").
import { useEffect, useRef, useState } from "react";

let montrer = null;
const ouvrir = (d) => new Promise((fin) => (montrer ? montrer({ ...d, fin }) : fin(null)));

export const avertir = (texte) => ouvrir({ texte });
export const confirmer = (texte, oui = "Confirmer") => ouvrir({ texte, oui }).then((r) => r === true);

const MOTIFS = ["Insultes ou harcèlement", "Contenu sexuel ou violent", "Informations ou photo privées", "Contenu copié", "Publicité ou arnaque", "Autre raison"];
// Renvoie le motif choisi, ou null si l'élève annule.
export const demanderMotif = (texte) => ouvrir({ texte, motifs: MOTIFS });

// Renvoie l'option choisie, ou null si l'élève annule.
export const choisir = (texte, options) => ouvrir({ texte, motifs: options });

export default function Dialogues() {
  const [file, setFile] = useState([]);
  const boite = useRef(null);
  const d = file[0];
  useEffect(() => { montrer = (x) => setFile((f) => [...f, x]); return () => { montrer = null; }; }, []);
  const fermer = (reponse) => { d.fin(reponse); setFile((f) => f.slice(1)); };
  useEffect(() => {
    if (!d) return;
    const avant = document.activeElement;
    boite.current?.querySelector("button")?.focus();
    const touche = (e) => {
      if (e.key === "Escape") { e.stopPropagation(); fermer(null); }
      if (e.key !== "Tab") return;
      const b = [...boite.current.querySelectorAll("button")], i = b.indexOf(document.activeElement);
      e.preventDefault();
      b[(i + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus();
    };
    window.addEventListener("keydown", touche, true);
    return () => { window.removeEventListener("keydown", touche, true); avant?.focus?.(); };
  }, [d]);
  if (!d) return null;
  return (
    <div className="dlg-voile" onClick={() => fermer(null)}>
      <div className="dlg" role="alertdialog" aria-modal="true" aria-labelledby="dlg-texte" ref={boite} onClick={(e) => e.stopPropagation()}>
        <p id="dlg-texte">{d.texte}</p>
        {d.motifs ? (
          <div className="dlg-motifs">
            {d.motifs.map((m) => <button type="button" key={m} onClick={() => fermer(m)}>{m}</button>)}
            <button type="button" className="lien" onClick={() => fermer(null)}>Annuler</button>
          </div>
        ) : (
          <div className="dlg-act">
            {d.oui && <button type="button" className="lien" onClick={() => fermer(null)}>Annuler</button>}
            <button type="button" onClick={() => fermer(true)}>{d.oui || "OK"}</button>
          </div>
        )}
      </div>
    </div>
  );
}
