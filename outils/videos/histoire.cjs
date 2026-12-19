// Vidéos « histoire » : une idée racontée avec des pictogrammes lumineux sur fond nuit, des compteurs,
// des courbes qui se tracent et des sous-titres. Même chaîne que les fiches : textes → tts.py → mix.py → rendu.cjs.
//   node histoire.cjs textes <fichier>        → textes.json (phrases à faire lire)
//   node histoire.cjs <fichier> <slug>        → <slug>.html + <slug>.json (dossier courant = travail/)
//   node histoire.cjs phrases <fichier> <slug> → <slug>.phrases.json (pour aligner.py, voix externe)
//
// Voix externe (enregistrée ailleurs, ex. Fish Audio) : mettre voix: "voix-externes/<nom>.ogg" dans l'histoire,
// puis python3 ../aligner.py <voix> <slug>.phrases.json <slug>.temps.json avant de construire (voir generer-histoires.sh).
// Le texte des phrases doit être exactement le script lu par la voix.
//
// Une histoire = { slug, post, plans: [ { dit: [phrase | {dit, st}], el: [élément...] } ] }
//   phrase : texte lu (écrit comme il se prononce) ; st : sous-titre affiché si différent (chiffres, <b>mot</b>).
// Un élément = { h: html/svg, x, y, l: largeur px, ancre: "bas"|"centre" (défaut), p: n° de phrase où il apparaît,
//   d: délai (s), anim: "fondu"|"monte"|"pop"|"tombe", op: opacité finale, fin: {p, d} (disparition),
//   compteur: {de, a, duree, avant, apres}, remplir: {a: 0..1, duree}, trace: durée du tracé (classe .trace), cls }
const fs = require("fs"), path = require("path");
const { FIN } = require("./index.cjs");
const INTER = require.resolve("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", { paths: [path.join(__dirname, "../..")] });
const BRICO = (() => { try { return require.resolve("@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2", { paths: [path.join(__dirname, "../..")] }); } catch { return INTER; } })();

const [, , a1, a2, a3] = process.argv;
if (a1 === "textes") {
  const H = require(path.resolve(a2)), o = {};
  for (const h of H.filter((x) => !x.voix)) o[h.slug] = [...h.plans.flatMap((p) => p.dit.map(lu)), FIN.dit];
  fs.writeFileSync("textes.json", JSON.stringify(o, null, 1)); console.log("textes.json écrit"); process.exit(0);
}
if (a1 === "phrases") {
  const h = require(path.resolve(a2)).find((x) => x.slug === a3);
  fs.writeFileSync(a3 + ".phrases.json", JSON.stringify(h.plans.flatMap((p) => p.dit.map(lu)), null, 1)); console.log(a3 + ".phrases.json écrit"); process.exit(0);
}
const h = require(path.resolve(a1)).find((x) => x.slug === a2); if (!h) throw new Error("histoire inconnue " + a2);
const D = h.voix ? {} : JSON.parse(fs.readFileSync("durees.json", "utf8"));
const duree = (t) => { if (!D[t]) throw new Error("pas de voix pour : " + t); return D[t].d; };
function lu(x) { return typeof x === "string" ? x : x.dit; }
const rnd = (x) => Math.round(x * 100) / 100;

const voix = [], pops = [], plans = [], soustitres = [];
let T = 0.4;
const ext = !!h.voix, DEC = 0.4, temps = ext ? JSON.parse(fs.readFileSync(h.slug + ".temps.json", "utf8")) : null;
if (ext) voix.push({ t: DEC, f: path.resolve(__dirname, h.voix) });
let g = 0;
for (const p of [...h.plans, finPlan(ext)]) {
  const S = T, debut = [];
  let t = S + 0.25;
  for (const x of p.dit) {
    let d;
    if (ext) { t = Math.max(t, DEC + temps[g].i); d = temps[g].o - temps[g].i; g++; }
    else { voix.push({ t, f: D[lu(x)].f }); d = duree(lu(x)); }
    debut.push(t);
    soustitres.push({ i: t, o: t + d + 0.3, h: typeof x === "string" ? x : x.st || x.dit });
    t += d + (p.pause ?? 0.35);
  }
  let o = t + (p.attente ?? 0.5);
  if (ext && g < temps.length && p.dit.length) o = Math.max(Math.min(o, DEC + temps[g].i - 0.25), debut[debut.length - 1] + 0.5);
  const quand = (q = 0, d = 0) => (!debut.length ? S + 0.25 : q >= debut.length ? o : debut[q]) + d;
  const els = (p.el || []).map((e) => {
    const i = quand(e.p, e.d); if (e.anim !== "fondu" && !e.sansSon) pops.push(i);
    const st = [`left:${e.x}px`, `top:${e.y}px`, e.l ? `width:${e.l}px` : "", e.z ? `z-index:${e.z}` : ""].join(";");
    const data = [`data-in="${rnd(i)}"`, `data-anim="${e.anim || "monte"}"`, `data-op="${e.op ?? 1}"`, e.fin ? `data-out="${rnd(quand(e.fin.p, e.fin.d))}"` : "",
      e.compteur ? `data-compteur='${JSON.stringify(e.compteur)}'` : "", e.remplir ? `data-remplir='${JSON.stringify(e.remplir)}'` : "", e.trace ? `data-trace="${e.trace}"` : ""].join(" ");
    const html = e.compteur ? `${e.h || ""}<div class="nombre">${e.compteur.avant || ""}${e.compteur.de}${e.compteur.apres || ""}</div>` : e.h;
    return `<div class="el ${e.ancre || "centre"} ${e.cls || ""}" style="${st}" ${data}>${html}</div>`;
  });
  plans.push({ i: S, o, h: els.join("\n") });
  T = o;
}
for (let k = 0; k + 1 < soustitres.length; k++) soustitres[k].o = Math.min(soustitres[k].o, soustitres[k + 1].i);
const DUREE = rnd(T + 0.6);
fs.writeFileSync(h.slug + ".json", JSON.stringify({ duree: DUREE, voix, pops: [...new Set(pops.map(rnd))].sort((x, y) => x - y), ambiance: h.ambiance || "sombre" }));

function finPlan(ext) {
  const logo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect x='8' y='66' width='70' height='40' rx='6' fill='%233b5bfd'/%3E%3Crect x='14' y='72' width='58' height='28' rx='3' fill='%23eaf0ff'/%3E%3Crect x='40' y='72' width='3' height='28' fill='%236a8bff'/%3E%3Cg transform='rotate(35 88 40)'%3E%3Crect x='80' y='6' width='16' height='62' rx='3' fill='%23ffc83d'/%3E%3Crect x='80' y='6' width='16' height='10' rx='3' fill='%23ff6b8a'/%3E%3Cpolygon points='80,68 96,68 88,88' fill='%23f5d6a8'/%3E%3Cpolygon points='85,80 91,80 88,88' fill='%23222'/%3E%3C/g%3E%3Cpolygon points='30,8 34,18 45,19 37,26 39,37 30,31 21,37 23,26 15,19 26,18' fill='%23ffc83d'/%3E%3C/svg%3E";
  return { dit: ext ? [] : [{ dit: FIN.dit, st: "Enregistre 🔖 et partage à ta classe !" }], attente: ext ? 3.4 : 1.2, el: [
    { h: `<img src="${logo}" style="width:100%">`, x: 540, y: 640, l: 240, anim: "pop" },
    { h: `Parlons <b>Études</b>`, x: 540, y: 860, cls: "marque", anim: "monte", d: 0.3 },
    { h: `parlonsetude.com`, x: 540, y: 1000, cls: "site", anim: "pop", d: 0.7 },
  ]};
}

const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;font-weight:100 900;src:url("file://${INTER}") format("woff2")}
@font-face{font-family:Brico;font-weight:200 800;src:url("file://${BRICO}") format("woff2")}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:Inter,sans-serif;color:#f4f6ff;background:#05070f;position:relative}
.fond{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.075) 2px,transparent 2.5px);background-size:44px 44px}
.vignette{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,rgba(40,56,140,.28) 0%,rgba(5,7,15,0) 55%),radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(0,0,0,.75) 100%)}
.halo{position:absolute;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(120,140,255,.10),transparent 70%)}
.marque-haut{position:absolute;top:84px;left:0;right:0;text-align:center;font:800 34px Brico,Inter;letter-spacing:1px;opacity:.75}
.marque-haut b,.marque b{color:#ffc83d}
.plan{position:absolute;inset:0}
.el{position:absolute;will-change:opacity,transform}
.el svg{width:100%;height:auto;display:block;overflow:visible}
.el svg *{filter:drop-shadow(0 0 10px rgba(255,255,255,.45))}
.centre{--tx:-50%;--ty:-50%}.bas{--tx:-50%;--ty:-100%}
.sol{height:3px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.35) 0 10px,transparent 10px 22px)}
.etiq{font:800 30px Inter;letter-spacing:3px;text-transform:uppercase;color:#05070f;background:#f4f6ff;padding:12px 28px;border-radius:999px;white-space:nowrap;box-shadow:0 0 30px rgba(255,255,255,.35)}
.etiq.jaune{background:#ffc83d;box-shadow:0 0 30px rgba(255,200,61,.45)}
.petit{font:700 28px Inter;letter-spacing:4px;text-transform:uppercase;color:#a9b4d6;white-space:nowrap;text-align:center}
.nombre{font:800 96px Inter;letter-spacing:-2px;text-align:center;white-space:nowrap;text-shadow:0 0 24px rgba(255,255,255,.45);font-variant-numeric:tabular-nums}
.jaune .nombre,.nombre.jaune{color:#ffc83d;text-shadow:0 0 24px rgba(255,200,61,.5)}
.gros{font:800 112px Brico,Inter;line-height:1.02;letter-spacing:-2px;text-align:center;text-shadow:0 0 30px rgba(255,255,255,.35)}
.gros b{color:#ffc83d;text-shadow:0 0 30px rgba(255,200,61,.45)}
.moyen{font:800 64px Brico,Inter;line-height:1.1;text-align:center;text-shadow:0 0 24px rgba(255,255,255,.3)}
.moyen b{color:#ffc83d}
.nom{font:800 34px Inter;letter-spacing:4px;text-transform:uppercase;text-align:center;white-space:nowrap}
.jauge{height:34px;border-radius:999px;border:4px solid rgba(255,255,255,.8);padding:5px;box-shadow:0 0 18px rgba(255,255,255,.25)}
.jauge .plein{height:100%;width:0;border-radius:999px;box-shadow:0 0 18px currentColor}
.case{border:4px solid rgba(255,255,255,.5);border-radius:10px;width:100%;aspect-ratio:1}
.case.on{background:#f4f6ff;border-color:#f4f6ff;box-shadow:0 0 18px rgba(255,255,255,.6)}
.marque{font:800 92px Brico,Inter;white-space:nowrap}
.site{font:800 56px Inter;color:#05070f;background:#ffc83d;padding:16px 44px;border-radius:999px;white-space:nowrap}
.st{position:absolute;left:80px;right:80px;top:1480px;text-align:center;font:700 50px/1.32 Inter;color:#f4f6ff;text-shadow:0 2px 0 #000,0 0 20px rgba(0,0,0,.9)}
.st b{color:#ffc83d}
.progression{position:absolute;left:80px;right:80px;bottom:110px;height:6px;border-radius:999px;background:rgba(255,255,255,.12);overflow:hidden}
.progression div{height:100%;width:0;background:#ffc83d}
</style></head><body>
<div class="fond"></div><div class="vignette"></div>
<div class="halo" style="left:-160px;top:300px"></div><div class="halo" style="left:720px;top:1100px"></div>
<div class="marque-haut">Parlons <b>Études</b></div>
${plans.map((p) => `<section class="plan" data-in="${rnd(p.i)}" data-out="${rnd(p.o)}">\n${p.h}\n</section>`).join("\n")}
${soustitres.map((s) => `<div class="st" data-in="${rnd(s.i)}" data-out="${rnd(s.o)}">${s.h}</div>`).join("\n")}
<div class="progression"><div id="barre"></div></div>
<script>
const DUREE = ${DUREE};
const c01 = (x) => Math.min(Math.max(x, 0), 1);
const doux = (x) => 1 - Math.pow(1 - c01(x), 3);
const rebond = (x) => { x = c01(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const fmt = (n) => String(Math.round(n)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, " ");
window.rendre = (t) => {
  for (const s of document.querySelectorAll(".plan")) {
    const i = +s.dataset.in, o = +s.dataset.out, v = t >= i - 0.01 && t < o + 0.35;
    s.style.display = v ? "block" : "none"; if (!v) continue;
    s.style.opacity = Math.min(doux((t - i) / 0.35), doux((o + 0.35 - t) / 0.35));
    for (const e of s.querySelectorAll(".el")) {
      const ei = +e.dataset.in, eo = e.dataset.out ? +e.dataset.out : Infinity;
      if (t < ei || t > eo + 0.3) { e.style.opacity = 0; continue; }
      const k = (t - ei) / 0.5, sortie = eo === Infinity ? 1 : doux((eo + 0.3 - t) / 0.3);
      const a = e.dataset.anim; let tr = "";
      if (a === "pop") tr = "scale(" + (0.5 + 0.5 * rebond(k)) + ")";
      else if (a === "monte") tr = "translateY(" + (1 - doux(k)) * 50 + "px)";
      else if (a === "tombe") tr = "translateY(" + (-1 + rebond(k)) * 120 + "px)";
      e.style.transform = "translate(var(--tx),var(--ty)) " + tr;
      e.style.opacity = doux(k) * sortie * +e.dataset.op;
      if (e.dataset.compteur) { const c = JSON.parse(e.dataset.compteur), x = doux((t - ei) / (c.duree || 1.5));
        e.querySelector(".nombre").textContent = (c.avant || "") + fmt(c.de + (c.a - c.de) * x) + (c.apres || ""); }
      if (e.dataset.remplir) { const r = JSON.parse(e.dataset.remplir); e.querySelector(".plein").style.width = (doux((t - ei) / (r.duree || 1.5)) * r.a * 100) + "%"; }
      if (e.dataset.trace) { const x = c01((t - ei) / +e.dataset.trace);
        e.querySelectorAll(".trace").forEach((p) => { p.style.strokeDasharray = 1; p.style.strokeDashoffset = 1 - x; }); }
    }
  }
  for (const s of document.querySelectorAll(".st")) {
    const i = +s.dataset.in, o = +s.dataset.out, v = t >= i && t < o;
    s.style.display = v ? "block" : "none"; if (v) s.style.opacity = Math.min(doux((t - i) / 0.2), doux((o - t) / 0.2));
  }
  document.getElementById("barre").style.width = (c01(t / DUREE) * 100) + "%";
};
window.DUREE = DUREE;
</script></body></html>`;
fs.writeFileSync(h.slug + ".html", html);
console.log(h.slug, DUREE + " s,", voix.length, "phrases");
