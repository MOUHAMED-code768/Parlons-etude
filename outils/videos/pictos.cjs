// Pictogrammes au trait lumineux pour les vidéos « histoire » (SVG blanc, la lueur vient du CSS).
// Chaque fonction renvoie une chaîne SVG ; la taille se règle avec la largeur de l'élément.
const B = "#f4f6ff", J = "#ffc83d";
const svg = (vb, corps) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${corps}</svg>`;

// Élève debout ou assis (forme pleine), c = couleur
const eleve = (c = B) => svg("0 0 100 170", `<circle cx="50" cy="30" r="26" fill="${c}"/><path d="M8 170 V105 Q8 66 50 66 Q92 66 92 105 V170 Z" fill="${c}"/>`);
// Bureau avec un objet posé dessus (svg interne optionnel)
const bureau = () => svg("0 0 360 120", `<rect x="0" y="0" width="360" height="9" rx="4" fill="${B}"/><rect x="22" y="9" width="7" height="111" fill="${B}"/><rect x="331" y="9" width="7" height="111" fill="${B}"/>`);
const cahierOuvert = (surligne = 0) => svg("0 0 220 130", `<path d="M110 18 Q60 0 8 10 V122 Q60 112 110 128 Q160 112 212 122 V10 Q160 0 110 18 Z" fill="none" stroke="${B}" stroke-width="6" stroke-linejoin="round"/><line x1="110" y1="18" x2="110" y2="128" stroke="${B}" stroke-width="5"/>
  ${[34, 52, 70, 88].map((y, i) => `<line x1="26" y1="${y}" x2="94" y2="${y - 4}" stroke="${i < surligne ? J : B}" stroke-width="${i < surligne ? 12 : 5}" stroke-linecap="round" opacity="${i < surligne ? 0.85 : 0.7}"/><line x1="126" y1="${y - 4}" x2="194" y2="${y}" stroke="${i < surligne ? J : B}" stroke-width="${i < surligne ? 12 : 5}" stroke-linecap="round" opacity="${i < surligne ? 0.85 : 0.7}"/>`).join("")}`);
const cahierFerme = () => svg("0 0 150 190", `<rect x="6" y="6" width="138" height="178" rx="12" fill="none" stroke="${B}" stroke-width="7"/><rect x="6" y="6" width="26" height="178" rx="8" fill="${B}"/><rect x="52" y="40" width="72" height="26" rx="6" fill="none" stroke="${B}" stroke-width="5"/>`);
const feuille = (lignes = 0, c = B) => svg("0 0 160 210", `<path d="M8 8 H118 L152 42 V202 H8 Z" fill="none" stroke="${B}" stroke-width="7" stroke-linejoin="round"/><path d="M118 8 V42 H152" fill="none" stroke="${B}" stroke-width="6"/>${Array.from({ length: lignes }, (_, i) => `<line x1="30" y1="${70 + i * 26}" x2="${i % 3 === 2 ? 90 : 130}" y2="${70 + i * 26}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`).join("")}`);
const tasse = () => svg("0 0 80 80", `<path d="M8 22 H56 V58 Q56 74 40 74 H24 Q8 74 8 58 Z" fill="${B}"/><path d="M56 30 Q74 30 74 44 Q74 56 56 56" fill="none" stroke="${B}" stroke-width="6"/><path d="M22 14 Q18 8 22 2 M38 14 Q34 8 38 2" stroke="${B}" stroke-width="4" fill="none" stroke-linecap="round"/>`);
const lune = () => svg("0 0 100 100", `<path d="M66 8 A44 44 0 1 0 92 70 A36 36 0 0 1 66 8 Z" fill="${B}"/>`);
const coche = (c = J) => svg("0 0 100 100", `<circle cx="50" cy="50" r="44" fill="none" stroke="${c}" stroke-width="7"/><path d="M28 52 L44 68 L74 34" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`);
const croix = () => svg("0 0 100 100", `<rect x="6" y="6" width="88" height="88" rx="16" fill="none" stroke="${B}" stroke-width="6"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="${B}" stroke-width="8" stroke-linecap="round"/>`);
const question = () => svg("0 0 100 100", `<circle cx="50" cy="50" r="44" fill="none" stroke="${B}" stroke-width="6"/><path d="M36 38 Q36 22 50 22 Q66 22 66 37 Q66 48 52 54 V62" fill="none" stroke="${B}" stroke-width="8" stroke-linecap="round"/><circle cx="52" cy="76" r="5.5" fill="${B}"/>`);
const horloge = () => svg("0 0 100 100", `<circle cx="50" cy="50" r="44" fill="none" stroke="${B}" stroke-width="6"/><path d="M50 22 V50 L68 62" stroke="${B}" stroke-width="7" stroke-linecap="round" fill="none"/>`);
// Projecteur : faisceau vertical dégradé (largeur haute l1, basse l2)
const faisceau = (h = 1100, l1 = 120, l2 = 360) => svg(`0 0 ${l2} ${h}`, `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient></defs><path d="M${(l2 - l1) / 2} 0 H${(l2 + l1) / 2} L${l2} ${h} H0 Z" fill="url(#g)"/>`);
// Courbe tracée progressivement (classe trace) : points [[x,y]...] dans un repère 0..900 × 0..520
const courbe = (d, c = B, axes = true, epais = 8) => svg("0 0 900 560", `${axes ? `<path d="M40 20 V520 H880" fill="none" stroke="${B}" stroke-width="4" opacity=".55"/>` : ""}<path class="trace" pathLength="1" d="${d}" fill="none" stroke="${c}" stroke-width="${epais}" stroke-linecap="round" stroke-linejoin="round"/>`);
// Jauge horizontale (remplie par l'animation « remplir »)
const jauge = (c = B) => `<div class="jauge"><div class="plein" style="background:${c}"></div></div>`;
// Petit réseau de points reliés (mémoire)
const reseau = () => {
  const p = [[90, 260], [210, 120], [330, 300], [460, 160], [560, 330], [690, 140], [810, 280], [400, 440], [200, 420], [650, 450]];
  const l = [[0, 1], [1, 3], [3, 5], [5, 6], [0, 8], [8, 7], [7, 9], [9, 6], [1, 2], [2, 4], [4, 6], [3, 2], [7, 4]];
  return svg("0 0 900 520", l.map(([a, b]) => `<line x1="${p[a][0]}" y1="${p[a][1]}" x2="${p[b][0]}" y2="${p[b][1]}" stroke="${J}" stroke-width="6" class="trace" pathLength="1"/>`).join("") + p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="18" fill="${B}"/>`).join(""));
};
module.exports = { B, J, eleve, bureau, cahierOuvert, cahierFerme, feuille, tasse, lune, coche, croix, question, horloge, faisceau, courbe, jauge, reseau };
