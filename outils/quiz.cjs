// Lit fiches/quiz.md. Une erreur de format arrête la compilation : pas de quiz faux en ligne.
module.exports = function lireQuiz(texte) {
  const quiz = {};
  for (const morceau of texte.split(/^# /m).slice(1)) {
    const [tete, ...lignes] = morceau.split("\n");
    const slug = tete.trim(), questions = [];
    const erreur = (m) => { throw new Error(`quiz ${slug}, question ${questions.length} : ${m}`); };
    if (quiz[slug]) erreur("fiche en double");
    for (const l of lignes) {
      if (!l.trim()) continue;
      const signe = l.slice(0, 2), t = l.slice(2).trim(), q = questions[questions.length - 1];
      if (signe === "? ") questions.push({ question: t, bonne: null, fausses: [], explication: null });
      else if (!q) erreur("ligne avant la première question");
      else if (signe === "+ " && q.bonne === null) q.bonne = t;
      else if (signe === "- ") q.fausses.push(t);
      else if (signe === "= " && q.explication === null) q.explication = t;
      else erreur("ligne non comprise : " + l);
    }
    if (!questions.length) erreur("aucune question");
    for (const q of questions) {
      if (!q.bonne || !q.explication || q.fausses.length !== 3 || new Set([q.bonne, ...q.fausses]).size !== 4)
        throw new Error(`quiz ${slug} : il faut 4 choix différents et une explication pour « ${q.question} »`);
    }
    quiz[slug] = questions;
  }
  return quiz;
};
