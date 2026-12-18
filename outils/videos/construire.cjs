// node construire.cjs textes   → textes.json (phrases à faire lire)
// node construire.cjs <slug>   → <slug>.html + <slug>.json (minutage voix + sons)
const fs = require("fs"), path = require("path");
const VIDEOS = require("./index.cjs"), { FIN } = VIDEOS;
// Tout s'écrit dans le dossier courant (outils/videos/travail, voir generer.sh)
const INTER = require.resolve("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", { paths: [path.join(__dirname, "../..")] });
const KATEX_CSS = fs.readFileSync(require.resolve("katex/dist/katex.min.css"), "utf8")
  .replace(/url\(fonts\//g, "url(" + path.dirname(require.resolve("katex/dist/katex.min.css")) + "/fonts/");

const arg = process.argv[2];
if (arg === "textes") {
  const o = {};
  const voulus = process.argv.slice(3);
  for (const v of VIDEOS.filter((x) => !voulus.length || voulus.includes(x.slug))) o[v.slug] = [v.intro, ...v.scenes.flatMap((s) => s.temps.filter((t) => t.dit).map((t) => t.dit)), FIN.dit];
  fs.writeFileSync("textes.json", JSON.stringify(o, null, 1)); console.log("textes.json écrit"); process.exit(0);
}
const v = VIDEOS.find((x) => x.slug === arg); if (!v) throw new Error("vidéo inconnue " + arg);
const D = JSON.parse(fs.readFileSync("durees.json", "utf8"));
const duree = (t) => { if (!D[t]) throw new Error("pas de voix pour : " + t); return D[t].d; };

const voix = [], pops = [], scenes = [];
const rnd = (x) => Math.round(x * 100) / 100;
const div = (t, h, c, out) => `<div class="a ${c}" data-in="${rnd(t)}"${out ? ` data-out="${rnd(out)}"` : ""}>${h}</div>`;

// Intro
{
  const t0 = 0.5; voix.push({ t: t0, f: D[v.intro].f });
  const fin = Math.max(t0 + duree(v.intro) + 0.6, 4);
  scenes.push({ i: 0, o: fin, h: div(0.15, v.puce, "puce") + div(0.45, v.titre, "grand-titre") + div(1.1, v.sous, "sous-titre") + div(1.7, v.apercu, "apercu") });
  pops.push(0.15, 0.45, 1.1, 1.7);
}
let T = scenes[0].o;
for (const s of v.scenes) {
  const S = T; let h = ""; const conteneurs = {}; const ordre = [];
  if (s.titre) { ordre.push({ id: "_t", h: div(S + 0.1, s.titre, "titre-scene") }); pops.push(S + 0.1); }
  let t = S + (s.titre ? 0.6 : 0.3);
  for (const b of s.temps) {
    if (b.compte) {
      for (let k = 0; k < b.compte; k++) ordre.push({ h: div(t + k, String(b.compte - k), "compte", t + k + 1), tic: t + k });
      for (let k = 0; k < b.compte; k++) pops.push(t + k);
      t += b.compte + 0.15; continue;
    }
    voix.push({ t, f: D[b.dit].f });
    for (const m of b.montre || []) {
      pops.push(t);
      if (m.dans) { conteneurs[m.dans].enfants.push(div(t, m.h, m.c)); continue; }
      if (m.id) { const c = { id: m.id, t, h: m.h, c: m.c, enfants: [] }; conteneurs[m.id] = c; ordre.push(c); continue; }
      ordre.push({ h: div(t, m.h, m.c) });
    }
    t += duree(b.dit) + 0.4;
  }
  const o = t + 0.9;
  h = ordre.map((x) => x.enfants ? `<div class="a ${x.c}" data-in="${rnd(x.t)}">${x.h}${x.enfants.join("")}</div>` : x.h).join("");
  scenes.push({ i: S, o, h, quiz: s.quiz });
  T = o;
}
// Fin
{
  const S = T; voix.push({ t: S + 0.6, f: D[FIN.dit].f });
  const o = S + 0.6 + duree(FIN.dit) + 1.2;
  scenes.push({ i: S, o, h: div(S + 0.1, "", "logo") + div(S + 0.4, "Parlons <b>Études</b>", "grand-titre marque") + div(S + 0.9, "parlonsetude.com", "site") + div(S + 1.6, "Enregistre 🔖 et partage<br>à ta classe !", "sous-titre") });
  pops.push(S + 0.1, S + 0.4, S + 0.9, S + 1.6);
  T = o;
}
const DUREE = rnd(T);
fs.writeFileSync(v.slug + ".json", JSON.stringify({ duree: DUREE, voix, pops: [...new Set(pops.map(rnd))].sort((a, b) => a - b), coupes: scenes.map((s) => rnd(s.i)) }));

const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><style>
${KATEX_CSS}
@font-face{font-family:Inter;font-weight:100 900;src:url("file://${INTER}") format("woff2")}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:Inter,sans-serif;color:#f2f5ff;background:radial-gradient(circle at 15% 0%,#22308f 0%,#0b1130 60%);position:relative}
.etoile{position:absolute;color:#ffc83d;opacity:.09}
.entete{position:absolute;top:70px;left:70px;right:70px;display:flex;align-items:center;gap:22px;font-weight:800;font-size:44px}
.entete i{width:72px;height:72px;background:url("${logoSvg()}") center/contain no-repeat}
.entete b,.marque b{background:linear-gradient(90deg,#ffc83d,#ff9f1c);-webkit-background-clip:text;color:transparent}
.entete em{margin-left:auto;font-style:normal;font-size:28px;font-weight:700;color:#a9b4d6;border:2px solid rgba(255,255,255,.18);padding:8px 20px;border-radius:999px}
.scene{position:absolute;inset:210px 70px 170px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:32px;text-align:center}
.a{will-change:opacity,transform}
.titre-scene{align-self:flex-start;font-size:62px;font-weight:800;display:flex;align-items:center;gap:22px;margin-bottom:6px;text-align:left}
.titre-scene span{display:grid;place-items:center;width:86px;height:86px;border-radius:24px;background:linear-gradient(135deg,#ffc83d,#ff9f1c);color:#1b1400;font-size:52px;flex:none}
.puce{font-size:32px;font-weight:800;letter-spacing:4px;color:#1b1400;background:#ffc83d;padding:14px 34px;border-radius:999px}
.grand-titre{font-size:118px;font-weight:900;line-height:1.05;letter-spacing:-3px}
.grand-titre.petit{font-size:100px}
.sous-titre{font-size:52px;font-weight:600;color:#a9b4d6;line-height:1.35}
.apercu{font-size:84px;color:#6a8bff;margin-top:24px;font-weight:800}
.regle{width:100%;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.14);border-radius:36px;padding:8px 20px;font-size:58px}
.regle .katex-display{margin:16px 0}
.resultat .katex{color:#ffc83d}
.regle.quiz{font-size:110px;color:#ffc83d;background:none;border:none}
.regle.quiz-moyen{font-size:64px;color:#ffc83d}
.texte{font-size:48px;line-height:1.35}
.texte b,.ligne b,.legende b{color:#ffc83d}
.condition{font-size:44px;color:#a9b4d6;align-self:flex-start;text-align:left}
.condition.grande{font-size:52px;align-self:center;text-align:center;line-height:1.4;color:#f2f5ff}
.legende{font-size:52px;align-self:flex-start;text-align:left;display:flex;align-items:center;gap:22px}
.legende.centre{align-self:center;text-align:center;display:block;line-height:1.45}
.pastille{width:44px;height:44px;border-radius:50%;flex:none;display:inline-block}
.pastille.acide{background:#ff5b5b}.pastille.neutre{background:#3fbf5f}.pastille.base{background:#5b6bff}
.carte{width:100%;background:#fff;color:#14204f;border-radius:40px;padding:34px 34px 30px;box-shadow:0 30px 80px rgba(0,0,0,.35);position:relative;overflow:hidden;text-align:center}
.carte::before{content:"";position:absolute;inset:0 0 auto 0;height:14px;background:linear-gradient(90deg,#3b5bfd,#7a3bfd,#ff6b8a)}
.carte.piege{background:#fff3f5}.carte.piege::before{background:#e5484d}
.carte.sujet::before{background:linear-gradient(90deg,#ffc83d,#ff9f1c)}
.etiquette{display:inline-block;font-size:34px;font-weight:800;color:#1b1400;background:#ffc83d;padding:8px 24px;border-radius:999px;margin-bottom:10px}
.carte.piege .etiquette{background:#e5484d;color:#fff}
.etape{font-size:56px}
.etape .katex-display{margin:12px 0}
.carte .resultat .katex{color:#3b5bfd}
.carte .ligne{font-size:46px;line-height:1.4;margin-top:16px;font-weight:600}
.carte .ligne b{color:#3b5bfd}
.carte .citation{font-style:italic;font-family:Georgia,serif;font-size:50px}
.carte .citation u{text-decoration-color:#ff9f1c;text-decoration-thickness:6px;text-underline-offset:8px}
.carte .resultat-texte{font-size:72px;font-weight:900}
.memo{font-size:48px;font-weight:700;background:rgba(255,200,61,.12);border:2px dashed #ffc83d;border-radius:30px;padding:26px 30px;line-height:1.4}
.memo b{color:#ffc83d;font-size:1.25em}
.quiz-texte{font-size:84px;font-style:italic;font-family:Georgia,serif;color:#ffc83d}
.compte{position:absolute;bottom:10px;font-size:200px;font-weight:900;color:#6a8bff}
.graphe,.schema{width:100%}
.echelle,.cellule{width:100%}
.membrane{fill:rgba(106,139,255,.12);stroke:#6a8bff;stroke-width:8}
.logo{width:260px;height:260px;background:url("${logoSvg()}") center/contain no-repeat}
.site{font-size:64px;font-weight:800;color:#1b1400;background:linear-gradient(90deg,#ffc83d,#ff9f1c);padding:18px 44px;border-radius:999px}
.progression{position:absolute;left:70px;right:70px;bottom:90px;height:10px;border-radius:999px;background:rgba(255,255,255,.12);overflow:hidden}
.progression div{height:100%;width:0;background:linear-gradient(90deg,#ffc83d,#ff9f1c)}
</style></head><body>
${etoiles()}
<div class="entete"><i></i><span>Parlons <b>Études</b></span><em>${v.puce.split(" · ")[0]}</em></div>
${scenes.map((s) => `<section class="scene" data-in="${rnd(s.i)}" data-out="${rnd(s.o)}">${s.h}</section>`).join("\n")}
<div class="progression"><div id="barre"></div></div>
<script>
const DUREE = ${DUREE};
const doux = (x) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
window.rendre = (t) => {
  for (const s of document.querySelectorAll(".scene")) {
    const i = +s.dataset.in, o = +s.dataset.out, v = t >= i && t < o;
    s.style.display = v ? "flex" : "none"; if (!v) continue;
    s.style.opacity = Math.min(doux((o - t) / 0.4), doux((t - i) / 0.3));
    for (const e of s.querySelectorAll(".a")) {
      const ei = +e.dataset.in, eo = e.dataset.out ? +e.dataset.out : Infinity;
      if (t < ei || t >= eo) { e.style.visibility = "hidden"; e.style.position = e.classList.contains("compte") ? "absolute" : ""; if (!e.classList.contains("compte") && t < ei) { e.style.display = "none"; } continue; }
      e.style.display = ""; e.style.visibility = "visible";
      const k = doux((t - ei) / 0.45), fin = eo === Infinity ? 1 : doux((eo - t) / 0.25);
      e.style.opacity = k * fin;
      const ech = e.classList.contains("compte") ? 0.6 + 0.4 * k : 0.96 + 0.04 * k;
      e.style.transform = "translateY(" + (1 - k) * 40 + "px) scale(" + ech + ")";
    }
  }
  document.getElementById("barre").style.width = (Math.min(t / DUREE, 1) * 100) + "%";
};
window.DUREE = DUREE;
</script></body></html>`;
fs.writeFileSync(v.slug + ".html", html);
console.log(v.slug, DUREE + " s,", voix.length, "phrases");

function logoSvg() {
  return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Crect x='8' y='66' width='70' height='40' rx='6' fill='%233b5bfd'/%3E%3Crect x='14' y='72' width='58' height='28' rx='3' fill='%23eaf0ff'/%3E%3Crect x='40' y='72' width='3' height='28' fill='%236a8bff'/%3E%3Cg transform='rotate(35 88 40)'%3E%3Crect x='80' y='6' width='16' height='62' rx='3' fill='%23ffc83d'/%3E%3Crect x='80' y='6' width='16' height='10' rx='3' fill='%23ff6b8a'/%3E%3Cpolygon points='80,68 96,68 88,88' fill='%23f5d6a8'/%3E%3Cpolygon points='85,80 91,80 88,88' fill='%23222'/%3E%3C/g%3E%3Cpolygon points='30,8 34,18 45,19 37,26 39,37 30,31 21,37 23,26 15,19 26,18' fill='%23ffc83d'/%3E%3C/svg%3E";
}
function etoiles() {
  const pos = [[60, 300], [980, 420], [120, 1150], [940, 1300], [500, 1750], [880, 1820], [30, 1700], [700, 200]];
  return pos.map(([x, y], i) => `<span class="etoile" style="left:${x}px;top:${y}px;font-size:${28 + (i % 3) * 14}px">★</span>`).join("");
}
