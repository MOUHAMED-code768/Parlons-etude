// Page d'accueil publique : ce que voient les visiteurs non connectés (et Google).
// Les boutons mènent au formulaire de connexion / d'inscription existant.

import { useEffect } from "react";
import { effets } from "./effets.js";
import CarRapide from "./CarRapide.jsx";

const FONCTIONS = [
  { icone: "📚", titre: "Astuces de cours", texte: "Des formules, des méthodes et des résumés publiés par des élèves et des professeurs, avec la matière indiquée." },
  { icone: "👥", titre: "Groupes de révision", texte: "Crée un groupe avec ta classe ou tes amis pour préparer un devoir, une composition ou le Bac ensemble." },
  { icone: "🎤", titre: "Vocaux et fichiers", texte: "Explique un exercice en message vocal, envoie une photo de ton cahier ou un PDF de correction." },
  { icone: "✓", titre: "Professeurs vérifiés", texte: "L'équipe vérifie chaque professeur avant de lui donner son badge." },
  { icone: "✨", titre: "Ton niveau d'abord", texte: "Le fil met en avant les publications de ton niveau, de ta série et des matières que tu regardes le plus." },
  { icone: "🛡️", titre: "Signaler, bloquer", texte: "Un message te gêne ? Signale-le, l'équipe le lira. Tu peux aussi bloquer un élève : il ne pourra plus t'écrire ni t'appeler." },
];

const ETAPES = [
  { n: "1", titre: "Crée ton compte", texte: "Gratuit, en une minute, avec ton niveau et ta série." },
  { n: "2", titre: "Rejoins ta classe", texte: "Suis tes camarades et entre dans les groupes de révision." },
  { n: "3", titre: "Pose tes questions", texte: "Réponds aussi à celles des autres, et garde les astuces utiles pour tes révisions." },
];

const MATIERES = ["Mathématiques", "Physique-Chimie", "SVT", "Français", "Philosophie", "Histoire-Géographie", "Anglais"];

const QUESTIONS = [
  { q: "Parlons Études est-il gratuit ?", r: "L'inscription, le fil, les groupes, les messages et les appels sont gratuits, pour les élèves comme pour les professeurs." },
  { q: "Pour quelles classes ?", r: "Pour les lycéens du Sénégal : Seconde, Première et Terminale, en série scientifique (S) comme en série littéraire (L)." },
  { q: "Je suis professeur, puis-je m'inscrire ?", r: "Oui. Choisis « Professeur » à l'inscription et indique ton établissement et tes matières : l'équipe vérifie ton statut, puis ton badge apparaît." },
  { q: "Y a-t-il une application ?", r: "Oui, une application Android est disponible ci-dessous. Sur iPhone, ouvre le site dans Safari et ajoute-le à l'écran d'accueil." },
  { q: "Mes informations sont-elles protégées ?", r: "Ton e-mail n'est jamais montré aux autres élèves. Les règles et la politique de confidentialité expliquent ce qui est gardé et comment supprimer tes contenus." },
];

// Petit aperçu de l'appli dans un téléphone (décoratif).
function Telephone() {
  return (
    <div className="acc-scene" aria-hidden="true">
      <div className="acc-tel">
        <div className="acc-tel-ecran">
          <div className="acc-tel-tete"><i className="acc-logo" /> Parlons <b>Études</b></div>
          <div className="acc-tel-onglets"><span>Suivis</span><span className="on">Pour toi</span><span>Sons</span></div>
          <div className="acc-tel-post">
            <div className="acc-tel-qui"><i>A</i><span><b>@awa.sow</b><small>Terminale S</small></span><em>Maths</em></div>
            <strong>Dériver un produit</strong>
            <code>(uv)′ = u′v + uv′</code>
            <div className="acc-tel-act"><span>❤️ 24</span><span>💬 6</span><span>🔖</span></div>
          </div>
          <div className="acc-tel-bulles">
            <p className="autre">On révise la philo ce soir ?</p>
            <p className="moi">Oui ! J'envoie mon plan 📎</p>
          </div>
        </div>
      </div>
      <span className="acc-sticker s1">🎤 Vocal · 0:42</span>
      <span className="acc-sticker s2">✅ Prof vérifié</span>
      <span className="acc-sticker s3">🔥 Bac 2027</span>
    </div>
  );
}

const COULEURS_FONCTIONS = ["jaune", "bleu", "rose", "sombre", "vert", "sombre"];

export default function Accueil({ ouvrir }) {
  useEffect(() => effets(), []);
  const bande = [...MATIERES, ...MATIERES];
  return (
    <div className="accueil">
      <div className="acc-lueurs" aria-hidden="true"><i /><i /><i /></div>
      <div className="acc-barre">
        <span className="acc-marque"><b>Parlons <span>Études</span></b></span>
        <div className="acc-nav" role="navigation" aria-label="Menu principal">
          <details className="menu">
            <summary><span className="large">Réviser</span><span className="etroit">Menu</span></summary>
            <div>
              <a href="/fiches/seconde/" style={{ "--c": "#23935a" }}>Fiches de Seconde</a>
              <a href="/fiches/premiere/" style={{ "--c": "#fbbf2c" }}>Fiches de Première</a>
              <a href="/fiches/terminale/" style={{ "--c": "#d9382f" }}>Fiches de Terminale</a>
              <a href="/cours/">Cours en vidéo</a>
            </div>
          </details>
          <button className="lien" onClick={() => ouvrir("connexion")}>Se connecter</button>
        </div>
      </div>

      <section className="acc-heros">
        <div className="acc-heros-texte">
          <p className="acc-sur"><span>●</span> Le réseau social des lycéens du Sénégal</p>
          <h1>On ne se limite pas à <span className="acc-surligne">notre classe<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14 C 60 4, 140 4, 296 12" /></svg></span></h1>
          <p className="acc-intro">
            En Seconde, jette un œil au programme de Terminale. En Terminale, reprends tes bases de Seconde.
            Parlons Études réunit élèves et professeurs de Seconde, Première et Terminale pour partager des astuces de cours,
            réviser en groupe et s'entraider avant les compositions et le Bac.
          </p>
          <div className="acc-actions">
            <button onClick={() => ouvrir("inscription")}>Rejoins-nous, c'est gratuit →</button>
            <button className="lien" onClick={() => ouvrir("connexion")}>J'ai déjà un compte</button>
          </div>
          <ul className="acc-puces" aria-label="Classes concernées">
            <li><a href="/fiches/seconde/">Seconde</a></li><li><a href="/fiches/premiere/">Première</a></li><li><a href="/fiches/terminale/">Terminale</a></li><li>Séries S &amp; L</li>
          </ul>
        </div>
        <Telephone />
      </section>

      <div className="acc-bande" aria-hidden="true">
        <div>{bande.map((m, i) => <span key={i}>{m} <b>✦</b></span>)}</div>
      </div>

      <CarRapide ouvrir={ouvrir} />

      <section className="acc-section" aria-labelledby="titre-fonctions">
        <p className="acc-kicker">Fonctionnalités</p>
        <h2 id="titre-fonctions">Ce que tu peux faire</h2>
        <div className="acc-bento">
          {FONCTIONS.map((f, i) => (
            <article key={f.titre} className={"acc-tuile " + COULEURS_FONCTIONS[i]}>
              <span className="acc-icone" aria-hidden="true">{f.icone}</span>
              <h3>{f.titre}</h3>
              <p>{f.texte}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="acc-section" aria-labelledby="titre-etapes">
        <p className="acc-kicker">En 3 étapes</p>
        <h2 id="titre-etapes">Comment ça marche</h2>
        <ol className="acc-etapes">
          {ETAPES.map((e) => (
            <li key={e.n}>
              <span className="acc-num" aria-hidden="true">0{e.n}</span>
              <div><h3>{e.titre}</h3><p>{e.texte}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="acc-section" aria-labelledby="titre-matieres">
        <p className="acc-kicker">Programme sénégalais</p>
        <h2 id="titre-matieres">Les matières</h2>
        <p className="acc-texte">
          Les fiches et les cours sont classés par matière, pour les séries scientifique et littéraire.
        </p>
        <ul className="acc-matieres">
          {MATIERES.map((m, i) => <li key={m} className={"m" + (i % 5)}>{m}</li>)}
        </ul>
        <a className="acc-bouton" href="/fiches/">Fiches de révision par classe →</a>{" "}
        <a className="acc-bouton" href="/cours/">Voir les cours en vidéo, sans compte →</a>
      </section>

      <section className="acc-section acc-appli" aria-labelledby="titre-appli">
        <div>
          <p className="acc-kicker">Sur ton téléphone</p>
          <h2 id="titre-appli">L'appli Android</h2>
          <p>Parlons Études s'ouvre en plein écran depuis ton écran d'accueil. Tu n'as pas de mise à jour à faire quand le site change.</p>
          <a className="acc-bouton" href="/parlons-etudes.apk" download>Télécharger l'appli (APK)</a>
          <p className="indice">Android demandera d'autoriser l'installation depuis ton navigateur : c'est normal pour une appli hors Play Store.</p>
        </div>
        <span className="acc-appli-icone" aria-hidden="true" />
      </section>

      <section className="acc-section" aria-labelledby="titre-faq">
        <p className="acc-kicker">FAQ</p>
        <h2 id="titre-faq">Questions fréquentes</h2>
        <div className="acc-faq">
          {QUESTIONS.map((x) => (
            <details key={x.q}>
              <summary>{x.q}</summary>
              <p>{x.r}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="acc-final">
        <h2>On révise <span>ensemble</span> ?</h2>
        <p>L'inscription est gratuite et prend une minute.</p>
        <button onClick={() => ouvrir("inscription")}>Créer mon compte gratuit →</button>
      </section>

      <footer className="acc-pied">
        <span className="acc-marque"><b>Parlons <span>Études</span></b></span>
        <button className="lien" onClick={() => ouvrir("regles")}>Règles et confidentialité</button>
        <p>© {new Date().getFullYear()} Parlons Études · parlonsetude.com</p>
      </footer>
    </div>
  );
}
