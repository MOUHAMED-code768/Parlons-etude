import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const C = createRequire(import.meta.url)("../outils/videos/classes.cjs");
test("chaque vidéo en ligne a une classe et une série", () => {
  const v = fs.readdirSync(new URL("../public/videos", import.meta.url)).filter((f) => f.endsWith(".mp4")).map((f) => f.slice(0, -4));
  assert.deepEqual(v.filter((x) => !C[x]), []);
  for (const [classes, series] of Object.values(C)) {
    assert.ok(classes.length && classes.every((c) => ["seconde", "premiere", "terminale"].includes(c)));
    assert.ok(["S", "L", "L et S"].includes(series));
  }
});
