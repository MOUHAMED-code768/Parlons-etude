// La figure écrite dans la fiche « La dérivation » correspond bien à f(x) = x³ − 3x² + 2.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const html = createRequire(import.meta.url)("../outils/courbe.cjs")();
const f = (x) => x ** 3 - 3 * x ** 2 + 2, pres = (a, b, t) => assert.ok(Math.abs(a - b) < t, a + " ≠ " + b);
test("courbe : points, sens de chaque morceau et tangente exacts", () => {
  const morceaux = [...html.matchAll(/<polyline class="(\w+)" points="([^"]+)"/g)];
  assert.deepEqual(morceaux.map((m) => m[1]), ["plus", "moins", "plus"]);
  for (const [, sens, pts] of morceaux) {
    const l = pts.split(" ").map((p) => p.split(",").map(Number)).map(([x, y]) => [(x - 105) / 75, (144 - y) / 45]);
    for (const [x, y] of l) pres(y, f(x), 0.005);
    for (let i = 1; i < l.length; i++) assert.ok(sens === "plus" ? l[i][1] >= l[i - 1][1] : l[i][1] <= l[i - 1][1]);
  }
  const [, y1, y2] = html.match(/class="tangente" x1="0" y1="([-\d.]+)" x2="360" y2="([-\d.]+)"/).map(Number);
  const pente = (y1 - y2) / 45 / 4.8;
  pres(pente, (f(-0.5 + 1e-5) - f(-0.5 - 1e-5)) / 2e-5, 1e-3);
  pres((144 - y1) / 45 + pente * 0.9, f(-0.5), 1e-3);
});
