// Courbe à manipuler de la fiche « La dérivation » (ligne « ~ tangente » dans fiches/premiere.md).
// La figure est dessinée ici : sans JavaScript elle reste lisible. public/courbe.js la fait bouger.
// f(x) = x³ − 3x² + 2, différente de l'exercice de la fiche pour ne pas donner la réponse.
const f = (x) => x ** 3 - 3 * x ** 2 + 2;
const X = (x) => +(105 + 75 * x).toFixed(2), Y = (y) => +(144 - 45 * y).toFixed(2);
const trace = (a, b) => { const n = Math.round((b - a) * 25); return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n).map((x) => X(x) + "," + Y(f(x))).join(" "); };

module.exports = () => {
  const grille = [-1, 0, 1, 2, 3].map((x) => `<path d="M${X(x)} 0V288"/>`).join("") + [-3, -2, -1, 0, 1, 2, 3].map((y) => `<path d="M0 ${Y(y)}H360"/>`).join("");
  const nombres = [-1, 1, 2, 3].map((x) => `<text x="${X(x) - 5}" y="${Y(0) + 15}" text-anchor="end">${String(x).replace("-", "−")}</text>`).join("") + [-2, -1, 1, 2].map((y) => `<text x="${X(0) - 6}" y="${Y(y) - 4}" text-anchor="end">${String(y).replace("-", "−")}</text>`).join("");
  return `<section class="courbe" data-sens="monte" aria-labelledby="t-courbe"><style>
.courbe{--trait:#1f7a49;margin:26px 0;padding:16px;border-radius:20px;background:#f8f3e4;color:#1d1b33}
.courbe h2{margin:0 0 4px;color:#1d1b33}.courbe p{margin:0 0 10px;color:#1d1b33}
.courbe[data-sens=descend]{--trait:#c02a22}.courbe[data-sens=plat]{--trait:#2f52e0}
.courbe svg{display:block;width:100%;height:auto;border:2px solid #1d1b33;border-radius:12px;background:#fffdf6;user-select:none;-webkit-user-select:none;scroll-margin-top:80px}
.courbe.prete svg{touch-action:pan-y;cursor:ew-resize}
.courbe svg path{stroke:#cfd3ea;stroke-width:1}.courbe svg .axe{stroke:#1d1b33;stroke-width:1.6}
.courbe svg text{font:600 12px system-ui,sans-serif;fill:#4a4763}
.courbe polyline{fill:none;stroke:#1d1b33;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.courbe.revele .plus{stroke:#1f7a49}.courbe.revele .moins{stroke:#c02a22}
.courbe .tangente{stroke:var(--trait);stroke-width:3.5}.courbe .halo{fill:var(--trait);opacity:.18}.courbe .point{fill:var(--trait);stroke:#fff;stroke-width:2.5}
.courbe label{display:block;margin:12px 0 0;font-weight:700}.courbe input{display:block;width:100%;height:44px;margin:0;accent-color:var(--trait);cursor:pointer}
.courbe dl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 10px}.courbe dl div{padding:8px 4px;border-radius:12px;background:#fffdf6;border:1px solid #d9d2bd;text-align:center}
.courbe dt{font-size:.82rem;color:#4a4763}.courbe dd{margin:0;font-weight:800;font-size:1.15rem;font-variant-numeric:tabular-nums}.courbe .pente dd,.courbe .sens{color:var(--trait)}
.courbe .sens{font-weight:800;min-height:3em}.courbe .defi{padding:12px 14px;border-radius:14px;background:#ffe9ad}.courbe .defi p{margin:0}
.courbe button{min-height:44px;margin-top:10px;padding:8px 18px;border:0;border-radius:999px;background:#1d1b33;color:#fff;font:inherit;font-weight:700;cursor:pointer}
.courbe [hidden]{display:none}@media print{.courbe .commandes{display:none}}
</style><h2 id="t-courbe">Fais bouger la tangente</h2><p>Voici ${"<i>f</i>(<i>x</i>) = <i>x</i>³ − 3<i>x</i>² + 2"} et sa tangente au point d'abscisse <i>a</i>.<span class="commandes" hidden> Glisse le point avec ton doigt.</span></p>
<svg viewBox="0 0 360 288" role="img" aria-label="Courbe de f et sa tangente au point d'abscisse a"><defs><clipPath id="cadre"><rect width="360" height="288"/></clipPath></defs>${grille}<path class="axe" d="M0 ${Y(0)}H360M${X(0)} 0V288"/>${nombres}<g clip-path="url(#cadre)"><polyline class="plus" points="${trace(-1.4, 0)}"/><polyline class="moins" points="${trace(0, 2)}"/><polyline class="plus" points="${trace(2, 3.4)}"/><line class="tangente" x1="0" y1="${Y(1.125 + 3.75 * (-1.4 + 0.5))}" x2="360" y2="${Y(1.125 + 3.75 * (3.4 + 0.5))}"/></g><circle class="halo" cx="${X(-0.5)}" cy="${Y(1.125)}" r="20"/><circle class="point" cx="${X(-0.5)}" cy="${Y(1.125)}" r="8"/></svg>
<div class="commandes" hidden><label for="a-courbe">Déplace <i>a</i></label><input id="a-courbe" type="range" min="-1" max="3" step="0.1" value="-0.5" autocomplete="off"></div>
<dl><div><dt><i>a</i></dt><dd class="v-a">−0,5</dd></div><div><dt><i>f</i>(<i>a</i>)</dt><dd class="v-f">1,125</dd></div><div class="pente"><dt><i>f</i> ′(<i>a</i>), la pente</dt><dd class="v-d">3,75</dd></div></dl>
<p class="sens">f ′(a) est positif : la courbe monte.</p>
<div class="defi commandes" hidden><p role="status"></p><button type="button" hidden></button></div></section><script src="/courbe.js" defer></script>`;
};
