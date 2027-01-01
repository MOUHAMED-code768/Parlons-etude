// Vidéos « récit illustré » : décors et personnages en aplats de couleur (illus.cjs), lumière chaude, halo doré,
// caméra qui avance doucement, titre doré, révélation du nom, sous-titres mot à mot (2–3 mots, un mot en jaune).
// Voix externe obligatoire (ex. Fish Audio), calée avec aligner.py :
//   node illustre.cjs phrases <fichier> <slug>   → <slug>.phrases.json
//   python3 ../aligner.py <voix> <slug>.phrases.json <slug>.temps.json   (écrit aussi <slug>.temps.mots.json)
//   node illustre.cjs <fichier> <slug>           → <slug>.html + <slug>.json, puis mix.py et rendu.cjs
// Histoire = { slug, post, voix, ambiance, plans: [ { dit: [phrases], fond: [éléments], el: [éléments], zoom: [1, 1.08], titre } ] }
// Phrases : texte exact lu par la voix ; *mot* = mot mis en couleur dans les sous-titres.
// Élément = { h, x, y, l, ancre: "bas"|"centre", plein: true (couvre l'écran), p, d, anim: "fondu"|"monte"|"pop"|"tombe"|"marche"|"aucune",
//   dx (départ de « marche », px), op, fin: {p, d}, halo: true, tourne: degrés/s, flotte: amplitude px, cls, z }
const fs = require("fs"), path = require("path");
const F = (p) => "file://" + require.resolve(p, { paths: [__dirname, path.join(__dirname, "../..")] });
const [, , a1, a2, a3] = process.argv;
const nu = (s) => s.replace(/\*/g, "");
if (a1 === "phrases") {
  const h = require(path.resolve(a2)).find((x) => x.slug === a3);
  fs.writeFileSync(a3 + ".phrases.json", JSON.stringify(h.plans.flatMap((p) => p.dit), null, 1)); console.log(a3 + ".phrases.json écrit"); process.exit(0);
}
const h = require(path.resolve(a1)).find((x) => x.slug === a2); if (!h) throw new Error("histoire inconnue " + a2);
const temps = JSON.parse(fs.readFileSync(h.slug + ".temps.json", "utf8"));
const MOTS = JSON.parse(fs.readFileSync(h.slug + ".temps.mots.json", "utf8"));
const rnd = (x) => Math.round(x * 100) / 100, DEC = 0.4;

const plans = [], sous = [], titres = [], pops = [];
let T = 0.2, g = 0;
const tous = [...h.plans, { dit: [], attente: 3.6, fin: true }];
for (const [ip, p] of tous.entries()) {
  const S = T, debut = [];
  for (const x of p.dit) {
    const t = DEC + temps[g].i; debut.push(t);
    // Sous-titres : paquets de 2–3 mots
    const mots = MOTS[g].map((m) => ({ ...m, i: DEC + m.i }));
    let paquet = [];
    const pousse = () => { if (paquet.length) sous.push({ mots: paquet, i: paquet[0].i }); paquet = []; };
    for (const m of mots) {
      paquet.push(m);
      const long = paquet.map((q) => nu(q.m)).join(" ").length;
      if (paquet.length >= 3 || long >= 16 || /[.,:;!?…»]$/.test(nu(m.m))) pousse();
    }
    pousse(); sous[sous.length - 1].fin = DEC + temps[g].o + 0.25;
    g++;
  }
  const finVoix = debut.length ? DEC + temps[g - 1].o : S;
  let o = p.fin ? S + p.attente : g < temps.length ? DEC + temps[g].i - 0.15 : finVoix + 0.8;
  o = Math.max(o, finVoix + 0.2);
  const quand = (q = 0, d = 0) => (debut.length ? (q >= debut.length ? o : debut[q]) : S + 0.2) + d;
  const el = (e) => {
    const i = e.fond ? S - 0.4 : quand(e.p, e.d);
    if (["pop", "tombe"].includes(e.anim) && !e.sansSon) pops.push(i);
    const st = e.plein ? "inset:0;--tx:0;--ty:0" : [`left:${e.x}px`, `top:${e.y}px`, e.l ? `width:${e.l}px` : ""].join(";");
    const data = [`data-in="${rnd(i)}"`, `data-anim="${e.anim || (e.plein ? "aucune" : "monte")}"`, `data-op="${e.op ?? 1}"`, e.fin ? `data-out="${rnd(quand(e.fin.p, e.fin.d))}"` : "",
      e.dx ? `data-dx="${e.dx}"` : "", e.tourne ? `data-tourne="${e.tourne}"` : "", e.flotte ? `data-flotte="${e.flotte}"` : "",
      // « vie » (style série) : les personnages respirent, les objets flottent, les gros textes claquent
      e.fond || e.plein || e.vie === false ? "" : `data-vie="${/^<svg viewBox="0 -?\d+ 200 /.test(e.h) ? "perso" : /citation|serie-nom|date-or/.test(e.cls || "") ? "texte" : /^<svg/.test(e.h) && e.anim !== "remplit" ? "objet" : ""}"`].join(" ");
    return `<div class="el ${e.plein ? "plein" : e.ancre || "centre"} ${e.halo ? "halo" : ""} ${e.cls || ""}" style="${st}${e.z ? ";z-index:" + e.z : ""}" ${data}>${e.h}</div>`;
  };
  const z = p.zoom || [1, 1.07];
  const corps = p.fin ? finCarte() : [...(p.fond || []).map((e) => el(e.x === undefined ? { plein: true, fond: true, ...e } : { anim: "aucune", fond: true, ...e })), ...(p.el || []).map(el)].join("\n");
  plans.push(`<section class="plan" data-in="${rnd(S)}" data-out="${rnd(o)}" data-z0="${z[0]}" data-z1="${z[1]}" style="transform-origin:${p.origine || "50% 55%"}"><div class="cam">${corps}</div></section>`);
  if (p.titre) titres.push(`<div class="titre" data-in="${rnd(S + 0.1)}" data-out="${rnd(o)}">${p.titre}</div>`);
  T = o;
}
const DUREE = rnd(T + 0.3);
// Un mot en couleur par paquet : *mot* du script, sinon le plus long (≥ 5 lettres)
const VIDES = new Set("dans avec pour mais puis alors encore jamais presque personne leur cette celui comme".split(" "));
const htmlSous = sous.map((s, k) => {
  const o = Math.min(s.fin || Infinity, k + 1 < sous.length ? sous[k + 1].i : Infinity, s.i + 3.2);
  let cle = s.mots.findIndex((m) => m.m.includes("*"));
  if (cle < 0) { let best = -1, L = 4; s.mots.forEach((m, j) => { const w = nu(m.m).replace(/[^\p{L}\d]/gu, ""); if (w.length > L && !VIDES.has(w.toLowerCase())) { L = w.length; best = j; } }); cle = best; }
  const coul = ["v", "j", "r"][k % 3];
  const txt = s.mots.map((m, j) => j === cle ? `<b class="${coul}">${nu(m.m)}</b>` : nu(m.m)).join(" ");
  return `<div class="st" data-in="${rnd(s.i)}" data-out="${rnd(o)}">${txt}</div>`;
}).join("\n");
fs.writeFileSync(h.slug + ".json", JSON.stringify({ duree: DUREE, voix: [{ t: DEC, f: path.resolve(__dirname, h.voix) }], pops: [...new Set(pops.map(rnd))].sort((a, b) => a - b), ambiance: h.ambiance || "sombre" }));

function finCarte() {
  const I = require("./illus.cjs");
  return [`<div class="el plein" style="inset:0;--tx:0;--ty:0" data-in="0" data-anim="aucune" data-op="1">${I.plein(I.ciel("nuit") + I.bokeh(22, 11) + I.vignette())}</div>`,
    `<div class="el centre" style="left:540px;top:820px" data-in="${rnd(T + 0.2)}" data-anim="pop" data-op="1"><div class="marque">Parlons <b>Études</b></div></div>`,
    `<div class="el centre" style="left:540px;top:960px" data-in="${rnd(T + 0.6)}" data-anim="pop" data-op="1"><div class="site">parlonsetude.com</div></div>`,
    `<div class="el centre" style="left:540px;top:1090px" data-in="${rnd(T + 1)}" data-anim="monte" data-op="1"><div class="appel">${h.style === "serie" ? "Abonne-toi pour la suite !" : "Abonne-toi pour d'autres histoires"}</div></div>`].join("");
}

const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><style>
@font-face{font-family:Cinzel;font-weight:700;src:url("${F("@fontsource/cinzel/files/cinzel-latin-700-normal.woff2")}") format("woff2")}
@font-face{font-family:Cinzel;font-weight:900;src:url("${F("@fontsource/cinzel/files/cinzel-latin-900-normal.woff2")}") format("woff2")}
@font-face{font-family:Montserrat;font-weight:900;src:url("${F("@fontsource/montserrat/files/montserrat-latin-900-normal.woff2")}") format("woff2")}
@font-face{font-family:Bebas;font-weight:400;src:url("${F("@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2")}") format("woff2")}
@font-face{font-family:Inter;font-weight:100 900;src:url("${F("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")}") format("woff2")}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;background:#000}
.plan{position:absolute;inset:0;overflow:hidden}
.cam{position:absolute;inset:0;transform-origin:inherit}
.el{position:absolute}
.el>svg{width:100%;height:auto;display:block;overflow:visible}
.plein>svg{width:100%;height:100%}
.centre{--tx:-50%;--ty:-50%}.bas{--tx:-50%;--ty:-100%}
.halo>svg{filter:drop-shadow(0 0 6px rgba(255,226,160,.95)) drop-shadow(0 0 26px rgba(255,190,90,.55))}
.titre{position:absolute;top:150px;left:60px;right:60px;text-align:center;font:900 64px/1.12 Cinzel;letter-spacing:1px;
  color:#f6d27a;text-shadow:0 2px 0 #8a5a14,0 4px 14px rgba(0,0,0,.85),0 0 30px rgba(255,190,90,.35)}
.nom-or{font:900 150px/1 Cinzel;text-align:center;background:linear-gradient(180deg,#fff7d6,#f5c85a 50%,#a8711f);-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 6px 16px rgba(90,40,0,.7));white-space:nowrap}
.date-or{font:900 120px Cinzel;color:#f5d27a;text-align:center;filter:drop-shadow(0 4px 14px rgba(0,0,0,.8));white-space:nowrap}
.legende{font:900 44px Montserrat;color:#fff;letter-spacing:2px;text-align:center;white-space:nowrap;text-shadow:0 3px 12px rgba(0,0,0,.9)}
.st{position:absolute;left:50px;right:50px;top:1010px;text-align:center;font:900 80px/1.05 Montserrat;text-transform:uppercase;color:#fff;
  -webkit-text-stroke:12px #000;paint-order:stroke fill;letter-spacing:1px}
.st b{color:#ffc83d}
/* Style « série » (épisodes, sous-titres en haut, contours dessin animé) */
body.serie .st{top:250px;font:400 118px/1 Bebas;letter-spacing:2px;-webkit-text-stroke:14px #0c0a12}
body.serie .st b{display:inline-block;padding:0 4px;background:linear-gradient(90deg,#00853f 0 33%,#fdef42 33% 66%,#e31b23 66%) bottom/100% 12px no-repeat;padding-bottom:14px}
body.serie .st b.v{color:#2fd37a}body.serie .st b.j{color:#ffd23f}body.serie .st b.r{color:#ff4b3e}
body.serie .el.centre:not(.sansContour)>svg :is(path,rect,circle,ellipse):not([stroke]):not([opacity]),body.serie .el.bas:not(.sansContour)>svg :is(path,rect,circle,ellipse):not([stroke]):not([opacity]){stroke:#120e18;stroke-width:4px;stroke-linejoin:round}
body.serie .titre{font:400 92px/1.02 Bebas;letter-spacing:2px;color:#fff;text-shadow:0 5px 0 #120e18,0 8px 18px rgba(0,0,0,.8)}
.serie-nom{font:400 104px/1 Bebas;color:#fff;text-align:center;letter-spacing:3px;white-space:nowrap;-webkit-text-stroke:10px #120e18;paint-order:stroke fill}
.serie-nom b{color:#ffd23f}
.episode{font:400 72px Bebas;color:#120e18;background:#ffd23f;padding:6px 36px;border-radius:14px;letter-spacing:3px;white-space:nowrap}
.citation{font:400 120px/1.02 Bebas;color:#fff;text-align:center;width:960px;-webkit-text-stroke:12px #120e18;paint-order:stroke fill}
.citation b{color:#ff4b3e}
.bulle{display:flex;align-items:center;gap:22px;background:#fff;border-radius:40px;padding:22px 40px;font:800 50px Inter;color:#1d1d2b;white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.45)}
.bulle i{width:70px;height:70px;border-radius:50%;background:#2e6fe0;display:inline-block}
.horloge{font:400 260px Bebas;color:#ff3b2e;background:#1a0d0d;border:14px solid #3a3a44;border-radius:30px;padding:0 50px;letter-spacing:12px;text-shadow:0 0 30px rgba(255,60,40,.8);white-space:nowrap}
.braises{position:absolute;inset:0;pointer-events:none;overflow:hidden}.braises i{position:absolute;left:0;top:0;width:9px;height:9px;border-radius:50%;background:#ffcf5a;box-shadow:0 0 14px 4px rgba(255,170,60,.7)}
.carte-leg{width:780px;height:1130px;border-radius:34px;background:linear-gradient(160deg,#f7dc8a,#c8962e 45%,#f2cd6a);padding:22px;box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 80px rgba(255,200,90,.35)}
.carte-leg .in{width:100%;height:100%;border-radius:22px;background:#13203d;overflow:hidden;display:flex;flex-direction:column;align-items:center}
.carte-leg .haut{width:100%;display:flex;justify-content:space-between;align-items:center;padding:26px 34px;font:900 46px Cinzel;color:#f2d27a;box-sizing:border-box}
.carte-leg .badge{font:400 44px Bebas;color:#2a1a00;background:#f2c449;border-radius:10px;padding:4px 18px;letter-spacing:2px}
.carte-leg .img{width:100%;height:470px;background:radial-gradient(circle at 50% 60%,#ffd77a 0 26%,#e8902e 27% 60%,#7a3a12);position:relative;overflow:hidden;border-top:5px solid #f2c449;border-bottom:5px solid #f2c449}
.carte-leg .img svg{position:absolute;left:50%;top:50px;transform:translateX(-50%);width:340px}
.carte-leg .nom{font:900 74px Cinzel;color:#f6e2a8;margin-top:22px;white-space:nowrap}
.carte-leg .sur{font:700 40px Cinzel;color:#f2c449;margin-top:4px;white-space:nowrap}
.carte-leg .stats{width:100%;padding:26px 44px 0;box-sizing:border-box}
.carte-leg .ligne{display:flex;align-items:center;height:72px;font:400 52px Bebas;color:#fff;letter-spacing:1px}
.carte-leg .ligne span{width:270px}.carte-leg .ligne em{flex:1;height:26px;border-radius:13px;background:#0a1226;margin:0 22px}.carte-leg .ligne b{width:56px;text-align:right;font-weight:400}
.jauge{width:330px;height:26px;border-radius:13px;background:linear-gradient(90deg,#e63b2e,#ffcf5a)}
.marque{font:900 96px Cinzel;color:#fff;white-space:nowrap}.marque b{color:#ffc83d}
.site{font:900 56px Montserrat;color:#1b1400;background:#ffc83d;padding:16px 44px;border-radius:999px;white-space:nowrap}
.appel{font:900 40px Montserrat;color:#e8e8f0;white-space:nowrap}
.filigrane{position:absolute;bottom:120px;left:0;right:0;text-align:center;font:900 30px Montserrat;color:rgba(255,255,255,.55);letter-spacing:2px}
.filigrane b{color:rgba(255,200,61,.8)}
</style></head><body class="${h.style || ""}">
${plans.join("\n")}
${titres.join("\n")}
${htmlSous}
<div class="filigrane">PARLONS <b>ÉTUDES</b></div>
<script>
const DUREE = ${DUREE};
const c01 = (x) => Math.min(Math.max(x, 0), 1), doux = (x) => 1 - Math.pow(1 - c01(x), 3);
const rebond = (x) => { x = c01(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
window.rendre = (t) => {
  for (const s of document.querySelectorAll(".plan")) {
    const i = +s.dataset.in, o = +s.dataset.out, v = t >= i - 0.01 && t < o + 0.3;
    s.style.display = v ? "block" : "none"; if (!v) continue;
    s.style.opacity = Math.min(doux((t - i + 0.3) / 0.3), doux((o + 0.3 - t) / 0.3));
    if (document.body.classList.contains("serie")) s.style.transform = "translateX(" + (1 - doux((t - i + 0.3) / 0.35)) * 90 + "px)";
    const z = +s.dataset.z0 + (+s.dataset.z1 - +s.dataset.z0) * c01((t - i) / Math.max(o - i, 0.1));
    const vie = document.body.classList.contains("serie");
    s.firstElementChild.style.transform = vie
      ? "translate(" + Math.sin(t * 0.6 + i) * 14 + "px," + Math.cos(t * 0.5 + i) * 10 + "px) scale(" + (z + 0.08 * (1 - doux((t - i) / 0.4))) + ") rotate(" + Math.sin(t * 0.4 + i) * 0.6 + "deg)"
      : "scale(" + z + ")";
    for (const e of s.querySelectorAll(".el")) {
      const ei = +e.dataset.in, eo = e.dataset.out ? +e.dataset.out : Infinity;
      if (t < ei || t > eo + 0.35) { e.style.opacity = 0; continue; }
      const a = e.dataset.anim, k = a === "marche" ? (t - ei) / 1.4 : (t - ei) / 0.55, fin = eo === Infinity ? 1 : doux((eo + 0.35 - t) / 0.35);
      let tr = "";
      if (a === "pop") tr = "scale(" + (0.4 + 0.6 * rebond(k)) + ")";
      else if (a === "monte") tr = "translateY(" + (1 - doux(k)) * 70 + "px)";
      else if (a === "remplit") { tr = "scaleX(" + doux((t - ei) / 0.9) + ")"; e.style.transformOrigin = "0 50%"; }
      else if (a === "tombe") tr = "translateY(" + (rebond(k) - 1) * 160 + "px)";
      else if (a === "marche") tr = "translateX(" + (1 - doux(k)) * (+e.dataset.dx || -300) + "px) translateY(" + (-Math.abs(Math.sin((t - ei) * 7)) * 10 * (1 - c01(k))) + "px)";
      const vv = vie && e.dataset.vie, u = t - ei;
      if (vv === "perso") { e.style.transformOrigin = "50% 100%"; tr += " rotate(" + Math.sin(t * 1.3 + ei * 3) * 1.6 + "deg) scale(1," + (1 + 0.018 * Math.sin(t * 2.6 + ei * 5)) + ") translateY(" + (-Math.abs(Math.sin(t * 2.2 + ei)) * 5) + "px)"; }
      else if (vv === "objet") tr += " translateY(" + Math.sin(t * 1.7 + ei * 2) * 9 + "px) rotate(" + Math.sin(t * 1.1 + ei) * 2.2 + "deg)";
      else if (vv === "texte") tr += " translateX(" + Math.sin(u * 55) * 12 * (1 - c01(u / 0.4)) + "px) scale(" + (1 + 0.035 * Math.sin(t * 3.2 + ei)) + ")";
      if (e.dataset.tourne) tr += " rotate(" + (t * +e.dataset.tourne) + "deg)";
      if (e.dataset.flotte) tr += " translate(" + Math.sin(t * 0.7 + ei) * +e.dataset.flotte + "px," + Math.cos(t * 0.5 + ei) * +e.dataset.flotte + "px)";
      e.style.transform = "translate(var(--tx,0),var(--ty,0)) " + tr;
      e.style.opacity = (a === "aucune" ? 1 : a === "marche" ? doux(k * 2) : doux(k)) * fin * +e.dataset.op;
    }
  }
  for (const x of document.querySelectorAll(".titre,.st")) {
    const i = +x.dataset.in, o = +x.dataset.out, v = t >= i && t < o; x.style.display = v ? "block" : "none"; if (!v) continue;
    const k = (t - i) / 0.18; x.style.opacity = Math.min(doux(k), doux((o - t) / 0.12));
    if (x.classList.contains("st")) x.style.transform = "scale(" + (0.85 + 0.15 * rebond(k)) + ")";
  }
};
if (document.body.classList.contains("serie")) {
  const b = document.createElement("div"); b.className = "braises"; document.body.insertBefore(b, document.querySelector(".titre,.st,.filigrane"));
  for (let k = 0; k < 28; k++) { const d = document.createElement("i"); d.dataset.k = k; b.appendChild(d); }
  const r0 = window.rendre;
  window.rendre = (t) => { r0(t);
    for (const d of b.children) { const k = +d.dataset.k, sp = 60 + (k * 37) % 90, y = 1980 - ((t * sp + k * 173) % 2100);
      d.style.transform = "translate(" + ((k * 211) % 1080 + Math.sin(t * 1.3 + k) * 30) + "px," + y + "px)"; d.style.opacity = 0.25 + 0.5 * Math.abs(Math.sin(t * 2 + k)); } };
}
window.DUREE = DUREE;
</script></body></html>`;
fs.writeFileSync(h.slug + ".html", html);
console.log(h.slug, DUREE + " s,", plans.length, "plans,", sous.length, "sous-titres");
