// Le badge « relu » disparaît si le quiz approuvé est modifié.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const req = createRequire(import.meta.url), empreinte = req("../outils/empreinte.cjs");
const quiz = req("../outils/quiz.cjs")(fs.readFileSync(new URL("../fiches/quiz.md", import.meta.url), "utf8"));
const relus = JSON.parse(fs.readFileSync(new URL("../fiches/relus.json", import.meta.url), "utf8"));

test("chaque quiz marqué relu existe", () => assert.deepEqual(Object.keys(relus).filter((s) => !quiz[s]), []));
test("un seul mot changé retire le badge", () => {
  const s = Object.keys(relus)[0], copie = structuredClone(quiz[s]);
  assert.equal(empreinte(copie), empreinte(quiz[s]));
  copie[0].bonne += " ";
  assert.notEqual(empreinte(copie), empreinte(quiz[s]));
});
