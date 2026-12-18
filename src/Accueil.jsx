// Page d'accueil publique : ce que voient les visiteurs non connectés (et Google).
// Les boutons mènent au formulaire de connexion / d'inscription existant.

const FONCTIONS = [
  { icone: "📚", titre: "Astuces de cours", texte: "Formules, méthodes, résumés et schémas partagés par les élèves et les professeurs, classés par matière." },
  { icone: "👥", titre: "Groupes de révision", texte: "Crée un groupe avec ta classe ou tes amis pour préparer un devoir, une composition ou le Bac ensemble." },
  { icone: "🎤", titre: "Vocaux et fichiers", texte: "Explique un exercice en message vocal, envoie une photo de ton cahier ou un PDF de correction." },
  { icone: "✓", titre: "Professeurs vérifiés", texte: "Les comptes professeurs sont vérifiés par l'équipe avant d'obtenir leur badge." },
  { icone: "✨", titre: "Un fil fait pour toi", texte: "Tu vois d'abord les publications de ton niveau, de ta série et des matières que tu travailles." },
  { icone: "🛡️", titre: "Un espace sûr", texte: "Règles claires, signalement en un geste et modération pour que chacun se sente respecté." },
];

const ETAPES = [
  { n: "1", titre: "Crée ton compte", texte: "Gratuit, en une minute, avec ton niveau et ta série." },
  { n: "2", titre: "Rejoins ta classe", texte: "Suis tes camarades et entre dans les groupes de révision." },
  { n: "3", titre: "Partage et progresse", texte: "Pose tes questions, aide les autres, garde les meilleures astuces." },
];

const MATIERES = ["Mathématiques", "Physique-Chimie", "SVT", "Français", "Philosophie", "Histoire-Géographie", "Anglais"];

const QUESTIONS = [
  { q: "Parlons Études est-il gratuit ?", r: "Oui. L'inscription et toutes les fonctions sont gratuites pour les élèves comme pour les professeurs." },
  { q: "Pour quelles classes ?", r: "Pour les lycéens du Sénégal : Seconde, Première et Terminale, en série scientifique (S) comme en série littéraire (L)." },
  { q: "Je suis professeur, puis-je m'inscrire ?", r: "Oui. Choisis « Professeur » à l'inscription et indique ton établissement et tes matières : l'équipe vérifie ton statut, puis ton badge apparaît." },
  { q: "Y a-t-il une application ?", r: "Oui, une application Android est disponible ci-dessous. Sur iPhone, ouvre le site dans Safari et ajoute-le à l'écran d'accueil." },
  { q: "Mes informations sont-elles protégées ?", r: "Ton e-mail n'est jamais montré aux autres élèves. Les règles et la politique de confidentialité expliquent ce qui est gardé et comment supprimer tes contenus." },
];

export default function Accueil({ ouvrir }) {
  return (
    <div className="accueil">
      <div className="acc-barre">
        <span className="acc-marque"><b>Parlons <span>Études</span></b></span>
        <button className="lien" onClick={() => ouvrir("connexion")}>Se connecter</button>
      </div>

      <section className="acc-heros">
        <p className="acc-sur">Le réseau social des lycéens du Sénégal</p>
        <h1>Révise avec <span>toute ta classe</span></h1>
        <p className="acc-intro">
          Parlons Études réunit élèves et professeurs de Seconde, Première et Terminale pour partager des astuces de cours,
          réviser en groupe et s'entraider avant les compositions et le Bac.
        </p>
        <div className="acc-actions">
          <button onClick={() => ouvrir("inscription")}>Rejoins-nous, c'est gratuit</button>
          <button className="lien" onClick={() => ouvrir("connexion")}>J'ai déjà un compte</button>
        </div>
        <ul className="acc-puces" aria-label="Classes concernées">
          <li>Seconde</li><li>Première</li><li>Terminale</li><li>Séries S &amp; L</li>
        </ul>
      </section>

      <section className="acc-section" aria-labelledby="titre-fonctions">
        <h2 id="titre-fonctions">Tout pour réviser ensemble</h2>
        <div className="acc-grille">
          {FONCTIONS.map((f) => (
            <article key={f.titre} className="carte acc-fonction">
              <span className="acc-icone" aria-hidden="true">{f.icone}</span>
              <h3>{f.titre}</h3>
              <p>{f.texte}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="acc-section" aria-labelledby="titre-etapes">
        <h2 id="titre-etapes">Comment ça marche</h2>
        <ol className="acc-etapes">
          {ETAPES.map((e) => (
            <li key={e.n} className="carte">
              <span className="acc-num" aria-hidden="true">{e.n}</span>
              <div><h3>{e.titre}</h3><p>{e.texte}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="acc-section" aria-labelledby="titre-matieres">
        <h2 id="titre-matieres">Toutes tes matières du lycée</h2>
        <p className="acc-texte">
          Des maths à la philo, retrouve des explications adaptées au programme sénégalais, que tu sois en série scientifique ou littéraire.
        </p>
        <ul className="acc-matieres">
          {MATIERES.map((m) => <li key={m}>{m}</li>)}
        </ul>
      </section>

      <section className="acc-section carte acc-appli" aria-labelledby="titre-appli">
        <h2 id="titre-appli">📱 L'application Android</h2>
        <p>Installe Parlons Études sur ton téléphone : plein écran, icône sur l'écran d'accueil, et toujours à jour.</p>
        <a className="acc-bouton" href="/parlons-etudes.apk" download>Télécharger l'appli (APK)</a>
        <p className="indice">Android demandera d'autoriser l'installation depuis ton navigateur : c'est normal pour une appli hors Play Store.</p>
      </section>

      <section className="acc-section" aria-labelledby="titre-faq">
        <h2 id="titre-faq">Questions fréquentes</h2>
        <div className="acc-faq">
          {QUESTIONS.map((x) => (
            <details key={x.q} className="carte">
              <summary>{x.q}</summary>
              <p>{x.r}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="acc-final">
        <h2>Prêt à réviser autrement ?</h2>
        <button onClick={() => ouvrir("inscription")}>Créer mon compte gratuit</button>
      </section>

      <footer className="acc-pied">
        <button className="lien" onClick={() => ouvrir("regles")}>Règles et confidentialité</button>
        <p>© {new Date().getFullYear()} Parlons Études · parlonsetude.com</p>
      </footer>
    </div>
  );
}
