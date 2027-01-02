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
  if (/\\infty/.test(t)) return t.includes("-") ? -Infinity : Infinity;
  const s = t.replace(/\\,(?=\d)/g, "").replace(/\{,\}/g, ".").replace(/\\d?frac(\d)(\d)/g, (_, a, b) => String(a / b));
  const m = s.match(/(-?[\d.]+)(?:\\times10\^\{?(-?\d+)\}?|\^\{(-?\d+)\})?/);
  return m ? (m[3] ? m[1] ** m[3] : m[1] * 10 ** (m[2] || 0)) : NaN;
};
const enfants = (a, b) => [...a].flatMap((x) => [...b].map((y) => [x, y].sort().join("")));
const malade = (a, b) => enfants(a, b).filter((g) => g === "SS").length / 4;
// fiche : { numéro de question : valeur attendue }
const CALCULS = {
  "maths-seconde-fonctions": { 1: 5 ** 2 - 3 * 5, 3: -2 },
  "maths-seconde-droites-systemes": { 1: (8 - 2) / (3 - 1), 2: 4 * 0 - 7, 3: -1 / 2, 4: (10 + 4) / 2 },
  "maths-seconde-produit-scalaire": { 1: 2 * 4 + 3 * -1, 2: Math.hypot(3, 4), 3: (2 * 6) / 3, 4: 4 * 5 * Math.cos(Math.PI / 3) },
  "maths-seconde-statistiques": { 1: (6 + 9 + 12 + 13) / 4, 2: [7, 3, 12, 5, 9].sort((x, y) => x - y)[2], 3: (6 + 10) / 2, 4: 10 / 40 },
  "physique-seconde-mouvement-vitesse": { 1: 100 / 12.5, 2: 90000 / 3600, 5: (60 + 60) / (1 + 2) },
  "physique-seconde-lumiere-refraction": { 1: 3e8 / 2e8, 2: 35 },
  "chimie-seconde-atome-classification": { 1: 27 - 13 },
  "chimie-seconde-reaction-bilan": { 1: (2 * 2) / 2, 3: 3 * 2, 4: 36 / 18, 5: 12 + 32 },
  "chimie-seconde-acides-bases-ph": { 4: (0.2 * 10) / 20 },
  "geographie-seconde-regions-naturelles": { 2: 28 - 6 },
  "physique-seconde-poids-masse": { 1: 60 * 9.8, 4: 50 * 0.1 },
  "physique-seconde-courant-tension-ohm": { 1: 6 / 200, 3: 1 / (1 / 100 + 1 / 100) },
  "chimie-seconde-mole-concentration": { 1: 36 / 18, 2: 0.1 / 0.25, 3: (1 * 10) / 100, 4: 12 + 2 * 16 },
  "geographie-seconde-mouvements-terre-climats": { 3: 12 - 2 },
  "maths-premiere-limites-asymptotes": { 1: (6e9 + 1) / (2e9 - 5), 5: 0 },
  "maths-premiere-trigonometrie-equations": { 2: Math.cos(2 * Math.acos(0.6)) },
  "maths-premiere-cercle-distance": { 2: Math.sqrt(9), 3: Math.abs(3 * 1 + 4 * 2 - 1) / Math.hypot(3, 4), 5: Math.sqrt(7 + 9) },
  "physique-premiere-calorimetrie": { 1: 2 * 4180 * 10, 2: (0.1 * 10 + 0.1 * 50) / 0.2, 4: 0.5 * 3.3e5 },
  "physique-premiere-champ-electrique-condensateur": { 1: 100 / 0.02, 3: 5e-6 * 100, 4: 2 + 3, 5: 2 ** 2 },
  "physique-premiere-lentilles": { 1: 1 / 0.2, 3: 1 / (1 / 10 - 1 / 20) },
  "chimie-premiere-piles-electrolyse": { 3: 0.8 + 0.76, 4: 0.5 * 10 * 60 },
  "geographie-premiere-inegalites-developpement": { 2: 20e9 / 10e6 },
  "geographie-premiere-ville-urbanisation": { 1: (9 / 18) * 100 },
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
  "maths-terminale-suites-numeriques": { 1: (2 / 3) ** 400, 2: [0, 0].reduce((u) => u / 2 + 3, 2), 3: Array(60).fill(0).reduce((u) => u / 2 + 3, 2), 4: Array.from({ length: 10 }, (_, i) => 2 ** i).reduce((a, b) => a + b) },
  "maths-terminale-statistiques-deux-variables": { 2: 6 / 4, 3: 6 / Math.sqrt(4 * 16), 4: -0.98, 5: 2 * 10 + 3 },
  "physique-terminale-gravitation-satellites": { 2: 6400 + 600, 4: Math.sqrt(4 ** 3) },
  "physique-terminale-oscillations-mecaniques": { 1: Math.sqrt(100 / 0.25), 4: 0.5 * 200 * 0.1 ** 2 },
  "physique-terminale-photon-niveaux-energie": { 1: (6.63e-34 * 3e8) / 620e-9 / 1.6e-19, 2: 3.1 - 2, 4: -13.6 / 2 ** 2 },
  "chimie-terminale-cinetique": { 1: (7 - 2) / (15 - 5), 3: 12 / 2 },
  "chimie-terminale-acides-amines": { 4: 2 * 89 - 18 },
  "svt-terminale-influx-nerveux": { 4: 0.1 / 0.002 },
  "svt-terminale-reproduction-hormones": { 1: 46 / 2 },
  "svt-terminale-heredite-humaine": { 1: malade("AS", "AS"), 4: malade("AS", "SS"), 5: malade("AS", "AS") },
};
for (const [slug, cas] of Object.entries(CALCULS)) test("réponses recalculées : " + slug, () => {
  for (const [n, attendu] of Object.entries(cas)) {
    const q = quiz[slug][n - 1], ecart = (t) => Math.abs(nombre(t) - attendu), bon = ecart(q.bonne);
    assert.ok(bon <= Math.abs(attendu) * 0.01 + 1e-9, `${slug}, question ${n} : ${q.bonne} au lieu de ${attendu}`);
    for (const f of q.fausses) assert.ok(ecart(f) > bon + 1e-6, `${slug}, question ${n}, mauvaise réponse : ${f}`);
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

test("équations différentielles : chaque bonne réponse vérifie l'équation, pas les autres", () => {
  const { exp, cos, sin } = Math, h = 1e-4, d = (f) => (x) => (f(x + h) - f(x - h)) / (2 * h), d2 = (f) => (x) => (f(x + h) - 2 * f(x) + f(x - h)) / h ** 2;
  const verifie = (reste, f) => [0.2, 0.5, 0.9].every((x) => Math.abs(reste(f, x)) < 1e-3);
  const A = 1.3, B = -0.7;
  const cas = [
    [(f, x) => d(f)(x) - 3 * f(x), [(x) => A * exp(3 * x), (x) => A * exp(-3 * x), (x) => 3 * exp(x) + A, (x) => 1.5 * x * x + A]],
    [(f, x) => d(f)(x) + 2 * f(x) + (f(0) - 4), [(x) => 4 * exp(-2 * x), (x) => 4 * exp(2 * x), (x) => 2 * exp(-4 * x), (x) => exp(-2 * x) + 3]],
    [(f, x) => d(f)(x) + 5 * f(x) - 20, [() => 4, () => -4, () => 20, () => 0]],
    [(f, x) => d2(f)(x) + 9 * f(x), [(x) => A * cos(3 * x) + B * sin(3 * x), (x) => A * cos(9 * x) + B * sin(9 * x), (x) => A * exp(3 * x) + B * exp(-3 * x), (x) => (A * x + B) * exp(3 * x)]],
    [(f, x) => d2(f)(x) - 5 * d(f)(x) + 6 * f(x), [(x) => A * exp(2 * x) + B * exp(3 * x), (x) => A * exp(-2 * x) + B * exp(-3 * x), (x) => A * exp(5 * x) + B * exp(6 * x), (x) => A * cos(2 * x) + B * sin(3 * x)]],
  ];
  assert.equal(quiz["maths-terminale-equations-differentielles"].length, cas.length);
  cas.forEach(([reste, l], i) => assert.deepEqual(l.map((f) => verifie(reste, f)), [true, false, false, false], "question " + (i + 1)));
});
