// Recalcule chaque réponse des quiz de maths, sans se fier au texte : une seule proposition doit être juste.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const lireQuiz = createRequire(import.meta.url)("../outils/quiz.cjs");
const quiz = lireQuiz(fs.readFileSync(new URL("../fiches/quiz.md", import.meta.url), "utf8"));

const { E, PI, log: ln, exp, sqrt, abs } = Math, I = Infinity, pres = (a, b, t = 1e-4) => a === b || abs(a - b) < t;
const integ = (f, a, b, n = 20000) => { let s = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h) * h; return s; };
const der = (f) => (x) => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5;
const memes = (f, g, xs = [0.3, 0.7, 1.4]) => xs.every((x) => pres(f(x), g(x), 1e-3));
const mul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const ens = (f, ok) => (s) => { const r = []; for (let x = -10; x <= 10; x += 0.001) { const a = f(x), b = f(x + 0.001); if (ok(x) && ok(x + 0.001) && a * b <= 0) r.push(x); } return s.length === r.length && s.every((v, i) => pres(v, r[i], 0.002)); };
// Pour chaque question : [valeurs des choix dans l'ordre du fichier, bonne réponse d'abord], [critère de justesse]
const valeur = (v) => (x) => pres(x, v), lim = (f, x) => (v) => Number.isFinite(v) && pres(f(x), v, 1e-3);
const GRILLE = Array.from({ length: 201 }, (_, i) => (i - 100) / 10), solutions = (vrai) => (dit) => GRILLE.every((x) => dit(x) === vrai(x));
const listes = (p, n) => p ? listes(p - 1, n).flatMap((l) => Array.from({ length: n }, (_, i) => [...l, i])) : [[]], croissante = (l) => l.every((x, i) => !i || x > l[i - 1]);
const CAS = {
  "maths-terminale-limites-continuite-tvi": [
    [[1.5, 0, I, 1 / 7], lim((x) => (3 * x * x - 5 * x + 1) / (2 * x * x + 7), 1e6)],
    [[[I, -I, "+"], [I, I, "+"], [-I, I, "*"], [1, I, "/"]], ([a, b, o]) => Number.isNaN(o === "+" ? a + b : o === "*" ? a * b : a / b)],
    [[[2, -1], [2, 0], [2, 3], [3, -1]], ([a, b]) => abs(2e6 - 1 + 3e-6 - (a * 1e6 + b)) < 1e-3],
    [[0, 1, I, 0.5], lim((x) => sqrt(x + 1) - sqrt(x), 1e8)],
    [[1, 0, 2, null], (n) => { const f = (x) => 4 - 3 * (x - 1); let c = 0; for (let x = 1; x < 3; x += 0.0007) if (f(x) > 0 && f(x + 0.0007) <= 0) c++; return n === c; }]],
  "maths-terminale-logarithme-neperien": [
    [[2 * ln(2) + ln(3), ln(10) + ln(2), 2 * ln(6), ln(3) * ln(4)], valeur(ln(12))],
    [[(x) => x > 3, (x) => x >= 3, (x) => x > 0, (x) => x < 3], (d) => [-1, 0, 1, 2.9, 3, 3.1, 50].every((x) => d(x) === Number.isFinite(ln(2 * x - 6)))],
    [[(x) => 2 * x / (x * x + 1), (x) => 1 / (x * x + 1), (x) => 2 * x, (x) => 2 / x], (g) => memes(der((x) => ln(x * x + 1)), g)],
    [[0, -I, 1, I], lim((x) => x * ln(x), 1e-9)],
    [[[4], [-1, 4], [3.5], [-1]], ens((x) => ln(x) + ln(x - 3) - ln(4), (x) => x > 3)]],
  "maths-terminale-exponentielle": [
    [[-2, -15, 8, 2].map(exp), (v) => pres(v, exp(3) * exp(-5), 1e-9)],
    [[(x) => 3 * exp(3 * x + 1), (x) => exp(3 * x + 1), (x) => 3 * exp(3 * x), (x) => (3 * x + 1) * exp(3 * x)], (g) => memes((x) => der((t) => exp(3 * t + 1))(x) / exp(3 * x), (x) => g(x) / exp(3 * x))],
    [[[], [-ln(5)], [ln(5)], [-5]], ens((x) => exp(x) + 5, () => true)],
    [[2, -I, 0, I], lim((x) => x * exp(x) + 2, -50)],
    [[[ln(3)], [3], [-2, 3], [-ln(2), ln(3)]], ens((x) => exp(2 * x) - exp(x) - 6, () => true)]],
  "maths-terminale-primitives-integrales": [
    [[(x) => 2 * x ** 3 - 4 * x, (x) => 12 * x, (x) => 6 * x ** 3 - 4 * x, (x) => 3 * x ** 3 - 4 * x], (F) => memes(der(F), (x) => 6 * x * x - 4)],
    [[10, 13, 12, 8], valeur(integ((x) => 3 * x * x + 1, 0, 2))],
    [[(x) => exp(x * x), (x) => x * x * exp(x * x), (x) => 2 * exp(x * x), (x) => exp(2 * x)], (F) => memes(der(F), (x) => 2 * x * exp(x * x))],
    [[16 / 3, -16 / 3, 8 / 3, 0], valeur(integ((x) => abs(x * x - 4), 0, 2))],
    [[1, E, E - 1, 0], valeur(integ(ln, 1, E))]],
  "maths-terminale-nombres-complexes": [
    [[[8, -1], [4, -1], [6, -2], [8, 7]], (z) => mul([2, 1], [3, -2]).every((v, i) => v === z[i])],
    [[5, 7, sqrt(7), 1], valeur(Math.hypot(3, -4))],
    [[3 * PI / 4, PI / 4, -PI / 4, 5 * PI / 4], (t) => pres(sqrt(2) * Math.cos(t), -1) && pres(sqrt(2) * Math.sin(t), 1)],
    [[[-1, 3], [1, 3], [-1, 6], [-2, 6]], (z) => { const c = mul(z, z); return c[0] + 2 * z[0] + 10 === 0 && c[1] + 2 * z[1] === 0; }],
    [[[-16, 0], [16, 0], [-8, 0], [0, 16]], (z) => { const a = [sqrt(2), sqrt(2)], c = mul(a, a), d = mul(c, c); return pres(d[0], z[0]) && pres(d[1], z[1]); }]],
  "maths-terminale-probabilites": [
    [[0.7, 0.9, 1.1, 0.2], valeur(0.3 + 0.2 + 0.2)], // A seul + B seul + les deux
    [[0.25, 0.09, 0.45, 0.75], (v) => pres(v * 0.6, 0.15)],
    [[11 / 36, 1 / 3, 1 / 36, 25 / 36], (v) => { let n = 0; for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) n += a === 6 || b === 6; return pres(v, n / 36, 1e-9); }],
    [[0.15, 0.8, 0.2, 0.65], valeur(0.3 * 0.5)],
    [[0.4, 1.4, 0.9, 2 / 3], valeur([[-1, 0.5], [0, 0.2], [3, 0.3]].reduce((s, [x, p]) => s + x * p, 0))]],
  "maths-premiere-derivation": [
    [[7, 12, 0, 3], valeur(der((x) => x ** 3 - 5 * x + 2)(2))],
    [[(x) => Math.sin(x) + x * Math.cos(x), Math.cos, (x) => x * Math.cos(x), (x) => Math.sin(x) - x * Math.cos(x)], (g) => memes(der((x) => x * Math.sin(x)), g)],
    [[[6, -9], [6, 9], [3, 0], [6, 0]], ([m, p]) => pres(m, der((x) => x * x)(3)) && m * 3 + p === 9],
    [[(x) => -3 / (x - 1) ** 2, (x) => 3 / (x - 1) ** 2, () => 2, (x) => -1 / (x - 1) ** 2], (g) => memes(der((x) => (2 * x + 1) / (x - 1)), g, [-2, 0.3, 3])],
    [[[-I, 2], [2, I], [-I, 4], [0, 4]], ([u, v]) => { const g = (x) => x * x - 4 * x + 1, d = Math.max(u, -20), e = Math.min(v, 20); for (let x = d; x + 0.01 <= e + 1e-9; x += 0.01) if (g(x + 0.01) >= g(x)) return false; return true; }]],
  "maths-premiere-suites": [
    [[-19, -16, 29, -24], (v) => { let u = 5; for (let i = 0; i < 8; i++) u -= 3; return v === u; }],
    [[96, 192, 48, 14], (v) => { let u = 6; for (let i = 1; i < 5; i++) u *= 2; return v === u; }],
    [[(n) => 3 * 2 ** n, (n) => 3 * n + 2, (n) => n * n, (n) => 2 ** n + 1], (u) => [1, 2, 3, 4].every((n) => pres(u(n + 1) * u(n + 1), u(n) * u(n + 2)))],
    [[1275, 1250, 2550, 1225], (v) => { let s = 0; for (let i = 1; i <= 50; i++) s += i; return v === s; }],
    [[16200, 16000, 18000, 24200], valeur(20000 - 2000 - 1800)]],
  "maths-premiere-signe-trinome-inequation": [
    [[(x) => (x - 3) * (2 * x + 1), (x) => (x + 3) * (2 * x - 1), (x) => (x - 3) * (2 * x - 1), (x) => (x - 3) * (x + 0.5)], (g) => memes((x) => 2 * x * x - 5 * x - 3, g)],
    [[(x) => x >= 2 && x <= 3, (x) => x > 2 && x < 3, (x) => x <= 2 || x >= 3, (x) => x === 2 || x === 3], solutions((x) => x * x - 5 * x + 6 <= 0)],
    [[(s) => s.every((v) => v > 0), (s) => s.every((v) => v < 0), (s) => s.slice(91, 110).every((v) => v < 0), (s) => s.filter((v) => v === 0).length === 1 && s.every((v) => v >= 0)], (dit) => dit(GRILLE.map((x) => x * x + x + 1))],
    [[(x) => x < -3 || x > 3, (x) => x > -3 && x < 3, (x) => x > 3, (x) => x <= -3 || x >= 3], solutions((x) => -x * x + 9 < 0)],
    [[(x) => (x - 3) ** 2 - 4, (x) => (x - 3) ** 2 + 5, (x) => (x - 6) ** 2 + 5, (x) => (x + 3) ** 2 - 4], (g) => memes((x) => x * x - 6 * x + 5, g)]],
  "maths-premiere-denombrement": [ // tout est compté un par un, sans formule
    [[10000, 5040, 210, 40], (v) => v === listes(4, 10).length],
    [[10, 20, 25, 7], (v) => v === listes(2, 5).filter(croissante).length],
    [[24, 16, 4, 256], (v) => v === listes(4, 4).filter((l) => new Set(l).size === 4).length],
    [[190, 380, 36, 20], (v) => { let n = 0; for (let m = 0; m < 2 ** 20; m++) { let c = 0; for (let k = m; k; k &= k - 1) c++; n += c === 18; } return v === n; }],
    [[40, 14, 80, 84], (v) => v === listes(3, 9).filter((l) => croissante(l) && l.filter((b) => b < 5).length === 2).length]],
  "maths-seconde-intervalles-valeur-absolue": [
    [[[-3, 7], [3, 7], [7], [-7, 7]].map((s) => (x) => s.includes(x)), solutions((x) => abs(x - 2) === 5)],
    [[(x) => x >= -4 && x <= 2, (x) => x >= -2 && x <= 4, (x) => x >= -3 && x <= 3, (x) => x <= -4 || x >= 2], solutions((x) => abs(x + 1) <= 3)],
    [[[-8, -2], [2, 8], [-4, -1], [-2, 4]], ([u, v]) => GRILLE.filter((x) => x >= 1 && x <= 4).every((x) => u <= -2 * x && -2 * x <= v)],
    [[7, -7, 49, null], (v) => v === sqrt((-7) ** 2)],
    [[(x) => x > 1 && x <= 5, (x) => x >= 1 && x <= 5, (x) => x >= -2 && x <= 8, (x) => x > 1 && x < 5], solutions((x) => x >= -2 && x <= 5 && x > 1 && x <= 8)]],
  "maths-seconde-equation-second-degre": [
    [[49, -31, 31, 37], (d) => pres(sqrt(d) / 2, 3.5) && [-1, 2.5].every((x) => 2 * x * x - 3 * x - 5 === 0)], // écart des racines = √Δ / a
    [[[-1, 2.5], [1, -2.5], [-2, 5], []].map((s) => (x) => s.includes(x)), solutions((x) => 2 * x * x - 3 * x - 5 === 0)],
    [[0, 1, 2, 3], (n) => n === GRILLE.filter((x) => x * x + 2 * x + 5 <= 0).length],
    [[7, -7, 10, 3], (v) => v === GRILLE.filter((x) => x * x - 7 * x + 10 === 0).reduce((a, b) => a + b, 0)],
    [[9, 36, 6, -9], (m) => { const s = GRILLE.map((x) => x * x - 6 * x + m); return Math.min(...s) === 0 && s.filter((y) => y === 0).length === 1; }]],
  "maths-seconde-vecteurs-barycentre": [
    [[[3, -5], [-3, 5], [5, -1], [3, 5]], ([x, y]) => 1 + x === 4 && 2 + y === -3],
    [[[-4, -6], [3, 2], [4, 5], [-2, 3]], ([x, y]) => pres(x / 2, y / 3)],
    [[["A", "D"], ["A", "C"], ["B", "D"], ["D", "A"]], ([d, f]) => { const p = { A: [1, 2], B: [4, -3], C: [-2, 7], D: [5, 11] }, v = (a, b) => [0, 1].map((i) => p[b][i] - p[a][i]), t = v("A", "B").map((x, i) => x + v("B", "C")[i] + v("C", "D")[i]); return v(d, f).every((x, i) => x === t[i]); }],
    [[3 / 4, 1 / 4, 3, 1 / 3], (k) => { const A = 2, B = 10, G = A + k * (B - A); return pres(1 * (A - G) + 3 * (B - G), 0); }],
    [[[2, -2], [2, 3], [1, -2], [-1, -1]], ([a, b]) => !Number.isFinite((a * 2 + b * 10) / (a + b))]],
  "maths-seconde-trigonometrie": [
    [[-0.5, 0.5, sqrt(3) / 2, -sqrt(3) / 2], valeur(Math.cos(2 * PI / 3))],
    [[5 * PI / 6, 2 * PI / 3, 3 * PI / 4, 6 * PI / 5], valeur(150 * PI / 180)],
    [[-sqrt(2) / 2, sqrt(2) / 2, -0.5, 0.5], valeur(Math.sin(-PI / 4))],
    [[12 / 13, -12 / 13, 8 / 13, 144 / 169], valeur(Math.sin(Math.acos(5 / 13)))],
    [[sqrt(3), sqrt(3) / 3, 1, sqrt(3) / 2], valeur(Math.tan(PI / 3))]],
};
for (const [slug, cas] of Object.entries(CAS)) test("réponses recalculées : " + slug, () => {
  assert.equal(quiz[slug].length, cas.length);
  cas.forEach(([choix, juste], i) => assert.deepEqual(choix.map((c) => !!juste(c)), [true, false, false, false], `${slug}, question ${i + 1}`));
});

// Les valeurs ci-dessus doivent rester celles du fichier : on relit les réponses numériques écrites en LaTeX.
test("les nombres écrits dans le fichier sont ceux qui ont été vérifiés", () => {
  const lire = (t) => {
    const s = t.replace(/ F$/, "").replace(/^\$|\$$/g, "").replace(/\\,/g, "").replace(/\{,\}/g, ".").replace(/\\d?frac(\d)(\d)$/, "($1/$2)").replace(/\\d?frac(\d)\{(\d+)\}/, "($1/$2)").replace(/\\d?frac\{(\d+)\}\{?(\d+)\}?/, "($1/$2)");
    return /^-?[\d.()/]+$/.test(s) ? Function("return " + s)() : null;
  };
  let n = 0;
  for (const [slug, cas] of Object.entries(CAS)) quiz[slug].forEach((q, i) => [q.bonne, ...q.fausses].forEach((t, j) => {
    const v = lire(t), c = cas[i][0][j];
    if (v !== null && typeof c === "number") { n++; assert.ok(pres(v, c, 1e-9), `${slug}, question ${i + 1} : ${t}`); }
  }));
  assert.ok(n >= 107, "nombres relus : " + n);
});

test("un quiz mal écrit arrête la compilation", () => {
  for (const t of ["# a\n? q\n+ 1\n- 2\n- 3\n= x", "# a\n? q\n+ 1\n- 1\n- 2\n- 3\n= x", "# a\n? q\n+ 1\n- 2\n- 3\n- 4", "# a\n+ 1", "# a\n? q\n+ 1\n+ 2\n- 3\n- 4\n- 5\n= x"]) assert.throws(() => lireQuiz(t));
});
