import { useEffect, useState } from "react";
import { supabase } from "./supabase.js";

// Cache des URL signées des photos de profil (valables 1 h, réutilisées 50 min).
const cache = new Map();
const DUREE = 3600;
const MARGE = 600 * 1000;

export async function urlsAvatars(chemins) {
  const maintenant = Date.now();
  const manquants = [...new Set(chemins.filter(Boolean))].filter((c) => !(cache.get(c)?.expire > maintenant));
  if (manquants.length) {
    const { data } = await supabase.storage.from("avatars").createSignedUrls(manquants, DUREE);
    (data || []).forEach((x) => {
      if (x.signedUrl) cache.set(x.path, { url: x.signedUrl, expire: maintenant + DUREE * 1000 - MARGE });
    });
  }
  const o = {};
  chemins.forEach((c) => { if (c && cache.get(c)) o[c] = cache.get(c).url; });
  return o;
}

// Charge les photos d'une liste d'utilisateurs : renvoie { user_id: url }.
export async function avatarsDe(ids) {
  const uniques = [...new Set(ids.filter(Boolean))];
  if (!uniques.length) return {};
  const { data } = await supabase.from("profiles").select("id, avatar_path").in("id", uniques);
  const chemins = (data || []).map((p) => p.avatar_path).filter(Boolean);
  const urls = chemins.length ? await urlsAvatars(chemins) : {};
  const o = {};
  (data || []).forEach((p) => { if (urls[p.avatar_path]) o[p.id] = urls[p.avatar_path]; });
  return o;
}

export function useAvatars(ids) {
  const [urls, setUrls] = useState({});
  const cle = [...new Set(ids.filter(Boolean))].sort().join(",");
  useEffect(() => {
    let actif = true;
    if (cle) avatarsDe(cle.split(",")).then((o) => { if (actif) setUrls(o); });
    return () => { actif = false; };
  }, [cle]);
  return urls;
}

export function Avatar({ nom, url, taille = "", onClick }) {
  const initiale = (nom || "?")[0].toUpperCase();
  const [erreur, setErreur] = useState(false);
  useEffect(() => setErreur(false), [url]);
  const contenu = url && !erreur
    ? <img src={url} alt="" loading="lazy" onError={() => setErreur(true)} />
    : initiale;
  const classe = "av" + (taille ? " " + taille : "") + (url && !erreur ? " photo" : "");
  if (onClick) return <button type="button" className={classe + " av-bouton"} onClick={onClick} aria-label={"Voir le profil de " + (nom || "cet élève")}>{contenu}</button>;
  return <span className={classe} aria-hidden="true">{contenu}</span>;
}

// Recadre au centre en carré 256 × 256 et compresse (WebP, sinon JPEG).
export function preparerPhoto(fichier) {
  return new Promise((ok, ko) => {
    const url = URL.createObjectURL(fichier);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const cote = Math.min(img.naturalWidth, img.naturalHeight);
      if (!cote) return ko(new Error("Image illisible"));
      const c = document.createElement("canvas");
      c.width = c.height = 256;
      c.getContext("2d").drawImage(img, (img.naturalWidth - cote) / 2, (img.naturalHeight - cote) / 2, cote, cote, 0, 0, 256, 256);
      c.toBlob((b) => {
        if (b && b.type === "image/webp") return ok(b);
        c.toBlob((j) => (j ? ok(j) : ko(new Error("Compression impossible"))), "image/jpeg", 0.85);
      }, "image/webp", 0.85);
    };
    img.onerror = () => { URL.revokeObjectURL(url); ko(new Error("Image illisible")); };
    img.src = url;
  });
}
