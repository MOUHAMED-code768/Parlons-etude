// Chaque fiche a son quiz, et les réponses chiffrées hors maths sont recalculées ici, sans se fier au texte.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const lireQuiz = createRequire(import.meta.url)("../outils/quiz.cjs");
const lire = (f) => fs.readFileSync(new URL("../fiches/" + f, import.meta.url), "utf8");
const quiz = lireQuiz(lire("quiz.md"));

test("toutes les fiches ont un quiz de 5 questions", () => {
  const slugs = ["seconde.md", "premiere.md", "terminale.md"].flatMap((f) => [...lire(f).matchAll(/^# (\S+) \|/gm)].map((m) => m[1]));
  assert.ok(slugs.length >= 52);
  for (const s of slugs) assert.equal(quiz[s]?.length, 5, s);
});

// Premier nombre écrit dans une réponse : 0{,}5 ; 10\,000 ; \dfrac14 ; 5\times10^{-3} ; 10^{-2}
const nombre = (t) => {
  const s = t.replace(/\\,(?=\d)/g, "").replace(/\{,\}/g, ".").replace(/\\d?frac(\d)(\d)/g, (_, a, b) => String(a / b));
  const m = s.match(/(-?[\d.]+)(?:\\times10\^\{(-?\d+)\}|\^\{(-?\d+)\})?/);
  return m ? (m[3] ? m[1] ** m[3] : m[1] * 10 ** (m[2] || 0)) : NaN;
};
const enfants = (a, b) => [...a].flatMap((x) => [...b].map((y) => [x, y].sort().join("")));
const malade = (a, b) => enfants(a, b).filter((g) => g === "SS").length / 4;
// fiche : { numéro de question : valeur attendue }
const CALCULS = {
  "physique-seconde-poids-masse": { 1: 60 * 9.8, 4: 50 * 0.1 },
  "physique-seconde-courant-tension-ohm": { 1: 6 / 200, 3: 1 / (1 / 100 + 1 / 100) },
  "chimie-seconde-mole-concentration": { 1: 36 / 18, 2: 0.1 / 0.25, 3: (1 * 10) / 100, 4: 12 + 2 * 16 },
  "geographie-seconde-mouvements-terre-climats": { 3: 12 - 2 },
  "physique-premiere-travail-energie-cinetique": { 1: 50 * 4, 2: 72000 / 3600, 3: 0.5 * 2 * 3 ** 2, 5: 6000 / (2 * 60) },
  "physique-premiere-energie-mecanique": { 1: 2 * 10 * 3, 3: Math.sqrt(2 * 10 * 20), 5: 0.5 * 200 * 0.1 ** 2 },
  "chimie-premiere-hydrocarbures": { 5: 3 * 12 + 8 * 1 },
  "chimie-premiere-oxydoreduction": { 4: -1 + 8 - 2 },
  "svt-premiere-mitose": { 4: (24 * 2) / 2 },
  "svt-premiere-synthese-proteines": { 3: "AUG".length },
  "geographie-premiere-population-mondiale": { 1: (300000 / 10e6) * 1000, 2: (40 - 10) / 10, 3: 500000 / 2000 },
  "physique-terminale-newton-projectile": { 1: 20 / 5, 3: (20 ** 2 * Math.sin(Math.PI / 2)) / 10, 5: 10 ** 2 / 50 },
  "physique-terminale-dipole-rc": { 1: 2000 * 1e-3, 2: 10 * (1 - Math.exp(-1)), 4: 0.5 * 1e-4 * 10 ** 2 },
  "physique-terminale-radioactivite": { 2: 0.5 ** (10 / 5) },
  "chimie-terminale-acides-bases-ph": { 1: -Math.log10(1e-3), 2: 14 + Math.log10(1e-2), 5: (0.1 * 20) / 10 },
  "chimie-terminale-alcools-esters": { 4: 2 * 0.67 },
  "svt-terminale-heredite-humaine": { 1: malade("AS", "AS"), 4: malade("AS", "SS"), 5: malade("AS", "AS") },
};
for (const [slug, cas] of Object.entries(CALCULS)) test("réponses recalculées : " + slug, () => {
  for (const [n, attendu] of Object.entries(cas)) {
    const q = quiz[slug][n - 1], egal = (t) => Math.abs(nombre(t) - attendu) <= Math.abs(attendu) * 0.01;
    assert.ok(egal(q.bonne), `${slug}, question ${n} : ${q.bonne} au lieu de ${attendu}`);
    for (const f of q.fausses) assert.ok(!Number.isNaN(nombre(f)) && !egal(f), `${slug}, question ${n}, mauvaise réponse : ${f}`);
  }
});

test("formules, noyaux et ARN messager", () => {
  const alcane = (t) => { const m = t.match(/C_(\d)H_(\d)/); return +m[2] === 2 * m[1] + 2; };
  const noyau = (t) => { const m = t.match(/A=(\d+)\$ et \$Z=(\d+)/); return +m[1] === 238 - 4 && +m[2] === 92 - 2; };
  const arn = (t) => t === "TAC AAA".replace(/[ATCG]/g, (c) => ({ A: "U", T: "A", C: "G", G: "C" })[c]);
  for (const [slug, n, ok] of [["chimie-premiere-hydrocarbures", 1, alcane], ["physique-terminale-radioactivite", 1, noyau], ["svt-premiere-synthese-proteines", 2, arn]]) {
    const q = quiz[slug][n - 1];
    assert.deepEqual([q.bonne, ...q.fausses].map(ok), [true, false, false, false], slug);
  }
});
