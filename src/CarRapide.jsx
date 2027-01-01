// Le car rapide de l'accueil : il avance quand on fait défiler la page, s'arrête à chaque classe,
// puis tombe en panne. Une bonne réponse le fait repartir vers le Bac.
// Repère des dessins : celui du film (1 unité = --k pixel, voir .car-scene dans index.css).
import { useEffect, useRef, useState } from "react";

const ARRETS = [
  { nom: "Seconde", x: 0, page: "/fiches/seconde/", fiches: [["Trigonométrie", "maths-seconde-trigonometrie"], ["La photosynthèse", "svt-seconde-photosynthese"], ["Ghana, Mali, Songhaï", "histoire-seconde-ghana-mali-songhai"]] },
  { nom: "Première", x: 2400, page: "/fiches/premiere/", fiches: [["La dérivation", "maths-premiere-derivation"], ["La mitose", "svt-premiere-mitose"], ["La négritude", "francais-premiere-negritude"]] },
  { nom: "Terminale", x: 4800, page: "/fiches/terminale/", fiches: [["Exponentielle", "maths-terminale-exponentielle"], ["Probabilités", "maths-terminale-probabilites"], ["Nombres complexes", "maths-terminale-nombres-complexes"]] },
  { nom: "Panne", x: 7200 },
  { nom: "Bac", x: 9700 },
];
const PANNE = 3, BAC = 4;
const QUESTIONS = [
  { q: "Un car rapide roule à 60 km/h. Quelle distance fait-il en 1 h 30 ?", choix: ["75 km", "90 km", "78 km", "120 km"], ok: 1, aide: "1 h 30, c'est 1,5 heure. Distance = vitesse × temps.", bravo: "60 × 1,5 = 90 km." },
  { q: "Le car freine et son compteur passe de 80 à 60 km/h. De quel pourcentage sa vitesse baisse-t-elle ?", choix: ["20 %", "33 %", "25 %", "75 %"], ok: 2, aide: "Compare la baisse (20) à la vitesse de départ (80).", bravo: "20 ÷ 80 = 0,25, donc 25 %." },
  { q: "Dans un car de 24 places, les trois quarts sont occupées. Combien de places restent libres ?", choix: ["6", "8", "18", "4"], ok: 0, aide: "Trois quarts occupés : il reste un quart de 24.", bravo: "24 ÷ 4 = 6 places libres." },
];
const borne = (v, a, b) => Math.min(b, Math.max(a, v));
// Entre deux arrêts : le car attend un peu, roule, puis attend encore.
const trajet = (p, n) => {
  const u = borne(p, 0, 1) * n, i = Math.min(n - 1, Math.floor(u)), f = borne((u - i - 0.18) / 0.64, 0, 1);
  return ARRETS[i].x + (ARRETS[i + 1].x - ARRETS[i].x) * f * f * (3 - 2 * f);
};

function klaxon() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [[0, 0.12], [0.2, 0.3]].forEach(([t, d]) => [392, 494].forEach((f) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + t;
      o.type = "sawtooth"; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.05, t0 + 0.02);
      g.gain.setValueAtTime(0.05, t0 + d - 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + d);
    }));
    setTimeout(() => ctx.close().catch(() => {}), 900);
  } catch { /* sans son */ }
}

const Img = ({ n, w, h, ...p }) => <img src={`/car/${n}.webp`} width={w} height={h} alt="" loading="lazy" decoding="async" draggable="false" {...p} />;
// Place un dessin dans le décor : x = bord gauche, b = bas, w = largeur (unités du film).
const pos = (x, b, w) => ({ left: `calc(var(--k) * ${x}px)`, bottom: `calc(var(--k) * ${b}px)`, width: `calc(var(--k) * ${w}px)` });

export default function CarRapide({ ouvrir }) {
  const [arret, setArret] = useState(0);       // panneau affiché
  const [places, setPlaces] = useState(0);     // élèves montés : 0, 1, 3 ou 4
  const [proche, setProche] = useState(true);  // à l'arrêt (et non entre deux)
  const [repare, setRepare] = useState(false);
  const [num, setNum] = useState(0);
  const [essais, setEssais] = useState([]);
  const [saute, setSaute] = useState(0);
  const zone = useRef(null), colle = useRef(null), monde = useRef(null), fond = useRef(null), car = useRef(null);
  const moteur = useRef({ x: 0, but: 0, n: PANNE, raf: 0, calme: false });

  useEffect(() => {
    const m = moteur.current;
    m.calme = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const dessiner = () => {
      const x = m.x;
      if (monde.current) monde.current.style.transform = `translate3d(calc(var(--k) * ${-x}px),0,0)`;
      if (fond.current) fond.current.style.transform = `translate3d(calc(var(--k) * ${-x * 0.4}px),0,0)`;
      car.current?.style.setProperty("--tour", x / 70 + "rad");
      let i = 0;
      ARRETS.forEach((a, k) => { if (Math.abs(a.x - x) < Math.abs(ARRETS[i].x - x)) i = k; });
      setArret(i);
      setProche(Math.abs(ARRETS[i].x - x) < 90);
      setPlaces(x < 90 ? 0 : x < ARRETS[1].x + 90 ? 1 : x < ARRETS[2].x + 90 ? 3 : 4);
    };
    const tourner = () => {
      const d = m.but - m.x;
      m.x = Math.abs(d) < 1 || m.calme ? m.but : m.x + borne(d * 0.12, -70, 70);
      dessiner();
      m.raf = m.x === m.but ? 0 : requestAnimationFrame(tourner);
    };
    m.lancer = () => { if (!m.raf) m.raf = requestAnimationFrame(tourner); };
    const defiler = () => {
      if (m.calme || !zone.current) return;
      const r = zone.current.getBoundingClientRect(), course = r.height - colle.current.offsetHeight;
      if (course < 50) return;
      m.but = trajet((parseFloat(getComputedStyle(colle.current).top) - r.top) / course, m.n);
      if (m.but !== m.x) m.lancer();
    };
    m.defiler = defiler;
    defiler();
    window.addEventListener("scroll", defiler, { passive: true });
    window.addEventListener("resize", defiler);
    return () => { window.removeEventListener("scroll", defiler); window.removeEventListener("resize", defiler); cancelAnimationFrame(m.raf); m.raf = 0; };
  }, []);

  function aller(i) {
    const m = moteur.current;
    if (m.calme) { m.but = ARRETS[i].x; m.lancer(); return; }
    const r = zone.current.getBoundingClientRect(), course = r.height - colle.current.offsetHeight;
    const haut = parseFloat(getComputedStyle(colle.current).top);
    window.scrollTo({ top: window.scrollY + r.top - haut + (course * i) / m.n, behavior: "smooth" });
  }
  function repondre(i) {
    if (repare || essais.includes(i)) return;
    if (i !== QUESTIONS[num].ok) { setEssais([...essais, i]); return; }
    setRepare(true);
    moteur.current.n = BAC;
    klaxon();
    aller(BAC);
    moteur.current.defiler(); // déjà en bas de la zone : aucun défilement ne préviendrait le car
  }
  function rejouer() {
    setRepare(false); setEssais([]); setNum((num + 1) % QUESTIONS.length);
    moteur.current.n = PANNE;
    aller(0);
  }

  const q = QUESTIONS[num], enPanne = arret === PANNE && !repare, a = ARRETS[arret];
  const pousse = enPanne && proche;
  return (
    <section className="acc-section car" aria-labelledby="titre-car">
      <p className="acc-kicker">En route pour le Bac</p>
      <h2 id="titre-car">Le Bac se prépare dès la Seconde</h2>
      <div className="car-zone" ref={zone}>
        <div className="car-colle" ref={colle}>
          <div className="car-arrets" role="group" aria-label="Choisir un arrêt">
            {ARRETS.map((x, i) => (i !== BAC || repare) && (
              <button type="button" key={x.nom} className={i === arret ? "ici" : ""} aria-current={i === arret ? "step" : undefined} onClick={() => aller(i)}>{x.nom}</button>
            ))}
          </div>
          <div className={"car-scene" + (pousse ? " en-panne" : "") + (proche ? "" : " roule")}>
            <div className="car-fond" ref={fond} aria-hidden="true">
              <Img n="quartier" style={pos(-800, 130, 1920)} />
              <Img n="quartier" style={pos(1300, 130, 1920)} /><Img n="lycee" style={pos(4300, 128, 1100)} />
            </div>
            <div className="car-monde" ref={monde} aria-hidden="true">
              <i className="car-route" />
              {[0, 1, 2].map((i) => <Img key={i} n={"arret-" + i} style={pos(ARRETS[i].x - 860, 108, 230)} />)}
              <Img n="bac" style={pos(ARRETS[BAC].x - 650, 70, 1300)} />
            </div>
            <div className="car-lui" ref={car}>
              {[0, 1, 2, PANNE].map((i) => <Img key={i} n={"cri-" + i} className={"car-cri" + (proche && i === arret && (i < PANNE || enPanne) ? " la" : "")} />)}
              <div className={"car-caisse" + (saute % 2 ? " s1" : saute ? " s2" : "")}>
                <Img n={arret < PANNE && proche ? "apprenti-2" : "apprenti-1"} className="car-apprenti" hidden={pousse} />
                {[0, 1, 3, 4].map((n) => <Img key={n} n={"car-" + n} className="car-corps" hidden={n !== (pousse ? 0 : places)} />)}
              </div>
              <Img n="roue" className="car-roue r1" /><Img n="roue" className="car-roue r2" />
              <span className="car-fumee" hidden={!pousse}><i /><i /><i /></span>
              <Img n="pousse" className="car-pousse" hidden={!pousse} />
              <button type="button" className="car-klaxon" onClick={() => { klaxon(); setSaute(saute + 1); }} aria-label="Klaxonner" title="Klaxonner" />
            </div>
            <div className="car-monde devant" aria-hidden="true">
              {[[0, -760], [1, ARRETS[1].x - 740], [2, ARRETS[1].x - 850], [3, ARRETS[2].x - 760]].map(([i, x]) => <Img key={i} n={"eleve-" + i} style={pos(x, 22, 300)} className={"car-eleve" + (places > [0, 1, 1, 3][i] ? " monte" : "")} />)}
            </div>
          </div>
          <div className="car-panneau">
            {arret < PANNE && <>
              <p><b>Arrêt {a.nom}.</b> {arret ? "Choisis une fiche, ou continue la route." : "Choisis une fiche, continue la route, ou touche le car !"}</p>
              <ul>{a.fiches.map(([t, s]) => <li key={s}><a href={a.page + s + "/"}>{t}</a></li>)}<li><a className="toutes" href={a.page}>Toutes les fiches →</a></li></ul>
            </>}
            {enPanne && <>
              <p><b>Le car est en panne !</b> {q.q}</p>
              <div className="car-choix">{q.choix.map((c, i) => <button type="button" key={c} className={essais.includes(i) ? "faux" : ""} aria-disabled={essais.includes(i) || undefined} onClick={() => repondre(i)}>{c}</button>)}</div>
              <p className="car-aide" role="status">{essais.length ? "Pas encore. " + q.aide : "La bonne réponse le fait repartir."}</p>
            </>}
            {(arret === BAC || (arret === PANNE && repare)) && <>
              <p role="status"><b>Bravo, tu as fait repartir le car !</b> {q.bravo}</p>
              <div className="car-suite"><button type="button" onClick={() => ouvrir("inscription")}>Monter avec les autres →</button><button type="button" className="lien" onClick={rejouer}>Refaire la route</button></div>
            </>}
          </div>
        </div>
      </div>
    </section>
  );
}
