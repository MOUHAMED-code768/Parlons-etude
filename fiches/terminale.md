# maths-terminale-limites-continuite-tvi | Maths | S | Limites, continuité et valeurs intermédiaires
> Lever une forme indéterminée et prouver qu'une équation a une solution unique.
## Limites
- Formes indéterminées : $+\infty-\infty$, $0\times\infty$, $\dfrac{\infty}{\infty}$, $\dfrac00$.
- À l'infini, un polynôme se comporte comme son terme de plus haut degré, et une fraction rationnelle comme le quotient des termes de plus haut degré.
- Avec des racines, pense à l'expression conjuguée.
## Asymptotes
- $\lim\limits_{x\to a}f(x)=\pm\infty$ : asymptote verticale $x=a$.
- $\lim\limits_{x\to\pm\infty}f(x)=b$ : asymptote horizontale $y=b$.
- $\lim\limits_{x\to\pm\infty}[f(x)-(ax+b)]=0$ : asymptote oblique $y=ax+b$.
## Le théorème
Si $f$ est **continue et strictement monotone** sur $[a;b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors $f(x)=k$ a une **unique** solution dans $[a;b]$.
! Au Bac, cite les deux hypothèses : continue **et** strictement monotone. Sans la monotonie, tu n'as pas l'unicité.
? Montre que $x^3+x-1=0$ a une unique solution $\alpha$ dans $[0;1]$ et encadre-la à $0{,}1$ près.
= $f(x)=x^3+x-1$ est continue et $f'(x)=3x^2+1>0$, donc $f$ est strictement croissante. $f(0)=-1<0$ et $f(1)=1>0$ : il y a une unique solution. $f(0{,}6)\approx-0{,}18$ et $f(0{,}7)\approx0{,}04$, donc $0{,}6<\alpha<0{,}7$.

# maths-terminale-logarithme-neperien | Maths | S et L | La fonction logarithme népérien
> Propriétés, limites, dérivée et équations avec ln.
## Propriétés ($a>0$ et $b>0$)
$$\ln(ab)=\ln a+\ln b\qquad\ln\frac ab=\ln a-\ln b\qquad\ln a^n=n\ln a$$
- $\ln$ est définie sur $]0;+\infty[$, $\ln1=0$ et $\ln e=1$.
- $\ln x>0$ si $x>1$, et $\ln x<0$ si $0<x<1$.
## Dérivées
$$(\ln x)'=\frac1x\qquad(\ln u)'=\frac{u'}{u}\quad(u>0)$$
## Limites
$$\lim_{x\to0^+}\ln x=-\infty\qquad\lim_{x\to+\infty}\ln x=+\infty$$
$$\lim_{x\to+\infty}\frac{\ln x}{x}=0\qquad\lim_{x\to0^+}x\ln x=0\qquad\lim_{x\to0}\frac{\ln(1+x)}{x}=1$$
! Commence toujours par le domaine : tout ce qui est dans un $\ln$ doit être strictement positif.
! $\ln(a+b)$ n'est pas égal à $\ln a+\ln b$.
? Résous $\ln(x-1)+\ln(x+1)=\ln3$.
= Domaine : $x>1$. L'équation devient $\ln(x^2-1)=\ln3$, donc $x^2=4$ et $x=2$ ou $x=-2$. Seul $2$ est dans le domaine : $S=\{2\}$.

# maths-terminale-exponentielle | Maths | S et L | La fonction exponentielle
> Règles de calcul, limites, dérivée et changement de variable.
## Propriétés
$$e^{a+b}=e^ae^b\qquad e^{a-b}=\frac{e^a}{e^b}\qquad(e^a)^n=e^{na}\qquad e^0=1$$
- $e^x>0$ pour tout réel $x$.
- $\ln(e^x)=x$ pour tout $x$, et $e^{\ln x}=x$ pour $x>0$.
## Dérivées
$$(e^x)'=e^x\qquad(e^u)'=u'e^u$$
## Limites
$$\lim_{x\to-\infty}e^x=0\qquad\lim_{x\to+\infty}e^x=+\infty\qquad\lim_{x\to+\infty}\frac{e^x}{x}=+\infty$$
$$\lim_{x\to-\infty}xe^x=0\qquad\lim_{x\to0}\frac{e^x-1}{x}=1$$
! $e^x=-2$ n'a pas de solution, car une exponentielle est toujours strictement positive.
? Résous $e^{2x}-3e^x+2=0$.
= On pose $X=e^x$ avec $X>0$ : $X^2-3X+2=0$ donne $X=1$ ou $X=2$. Donc $x=0$ ou $x=\ln2$. $S=\{0;\ln2\}$.

# maths-terminale-primitives-integrales | Maths | S | Primitives et intégrales
> Trouver une primitive, intégrer par parties et calculer une aire.
## Primitives usuelles (à une constante près)
| $f$ | $x^n\ (n\neq-1)$ | $\frac1x\ (x>0)$ | $e^x$ | $\cos x$ | $\sin x$ |
| $F$ | $\frac{x^{n+1}}{n+1}$ | $\ln x$ | $e^x$ | $\sin x$ | $-\cos x$ |
- $u'u^n\to\dfrac{u^{n+1}}{n+1}$ ; $\dfrac{u'}{u}\to\ln|u|$ ; $u'e^u\to e^u$.
## Intégrale
$$\int_a^bf(x)\,dx=F(b)-F(a)$$
- Chasles : $\int_a^b+\int_b^c=\int_a^c$.
- Intégration par parties :
$$\int_a^bu(x)v'(x)\,dx=[u(x)v(x)]_a^b-\int_a^bu'(x)v(x)\,dx$$
## Aire
Si $f\ge0$ sur $[a;b]$, l'intégrale est l'aire sous la courbe, en unités d'aire. Si $f\le0$, l'aire est l'opposé de l'intégrale.
! Pour une aire en cm², multiplie par l'unité d'aire : l'unité en $x$ fois l'unité en $y$.
? Calcule $I=\displaystyle\int_0^1xe^x\,dx$.
= On pose $u=x$ et $v'=e^x$, donc $u'=1$ et $v=e^x$. $I=[xe^x]_0^1-\displaystyle\int_0^1e^x\,dx=e-(e-1)=1$.

# maths-terminale-nombres-complexes | Maths | S | Les nombres complexes
> Module, argument, forme exponentielle et équations.
## Les trois formes
$$z=a+ib=r(\cos\theta+i\sin\theta)=re^{i\theta}$$
$$|z|=r=\sqrt{a^2+b^2}\qquad\cos\theta=\frac ar\qquad\sin\theta=\frac br$$
- $i^2=-1$ ; $\bar z=a-ib$ ; $z\bar z=|z|^2$.
- $|zz'|=|z||z'|$ ; $\arg(zz')=\arg z+\arg z'\ [2\pi]$.
- Formule de Moivre : $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$.
## Équation du second degré à coefficients réels
Si $\Delta<0$, les solutions sont $z=\dfrac{-b\pm i\sqrt{-\Delta}}{2a}$.
## Géométrie
- $AB=|z_B-z_A|$.
- $\left(\overrightarrow{AB},\overrightarrow{AC}\right)=\arg\dfrac{z_C-z_A}{z_B-z_A}$.
! Pour l'argument, vérifie le cosinus **et** le sinus. Avec un seul des deux, tu peux te tromper de quadrant.
? a) Écris $z=1+i\sqrt3$ sous forme exponentielle et calcule $z^6$. b) Résous $z^2-2z+5=0$.
= a) $|z|=2$, $\cos\theta=\dfrac12$, $\sin\theta=\dfrac{\sqrt3}2$, donc $z=2e^{i\pi/3}$ et $z^6=64e^{2i\pi}=64$. b) $\Delta=4-20=-16$, donc $z=1+2i$ ou $z=1-2i$.

# maths-terminale-probabilites | Maths | S et L | Probabilités et variable aléatoire
> Probabilité conditionnelle, loi de probabilité et loi binomiale.
## L'essentiel
$$P(A)=\frac{\text{cas favorables}}{\text{cas possibles}}\ \text{(équiprobabilité)}\qquad P(\overline A)=1-P(A)$$
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)$$
$$P_B(A)=\frac{P(A\cap B)}{P(B)}\quad(P(B)\neq0)$$
- $A$ et $B$ sont indépendants si $P(A\cap B)=P(A)\times P(B)$.
## Variable aléatoire
$$E(X)=\sum x_ip_i\qquad V(X)=E(X^2)-[E(X)]^2\qquad\sigma=\sqrt{V(X)}$$
## Loi binomiale (série S)
On répète $n$ fois la même épreuve, de façon indépendante, avec une probabilité de succès $p$ :
$$P(X=k)=C_n^kp^k(1-p)^{n-k}\qquad E(X)=np\qquad V(X)=np(1-p)$$
! « Au moins un » : passe par le contraire, $1-P(\text{aucun})$.
? Une urne contient 3 boules rouges et 2 vertes. On en tire 2 simultanément. $X$ est le nombre de rouges. Donne la loi de $X$ et $E(X)$.
= Cas possibles : $C_5^2=10$. $P(X=0)=\dfrac1{10}$, $P(X=1)=\dfrac{3\times2}{10}=\dfrac6{10}$, $P(X=2)=\dfrac3{10}$. La somme vaut $1$. $E(X)=\dfrac{6+2\times3}{10}=1{,}2$.

# physique-terminale-newton-projectile | Physique-Chimie | S | Lois de Newton et mouvement d'un projectile
> La méthode complète, de la deuxième loi à la portée du tir.
## Les outils
- Deuxième loi (relation fondamentale de la dynamique), dans un référentiel galiléen :
$$\sum\vec F_{ext}=m\,\vec a_G$$
- $\vec v=\dfrac{d\overrightarrow{OM}}{dt}$ et $\vec a=\dfrac{d\vec v}{dt}$.
- Mouvement circulaire uniforme : accélération dirigée vers le centre, $a=\dfrac{v^2}{R}$.
## Méthode
- Système, référentiel, bilan des forces (schéma).
- J'applique la deuxième loi et je projette sur les axes.
- J'intègre avec les conditions initiales.
## Projectile lancé de $O$ (sans frottements)
$$x=(v_0\cos\alpha)\,t\qquad z=-\frac12gt^2+(v_0\sin\alpha)\,t$$
$$z=-\frac{g}{2v_0^2\cos^2\alpha}x^2+x\tan\alpha$$
$$\text{Portée}=\frac{v_0^2\sin2\alpha}{g}\qquad\text{Flèche}=\frac{v_0^2\sin^2\alpha}{2g}$$
! La formule de la portée n'est valable que si le point d'arrivée est à la même hauteur que le départ.
? On tire un ballon du sol avec $v_0=20$ m/s et $\alpha=30°$ ($g=10$ m/s²). Calcule la portée et la flèche.
= Portée : $\dfrac{400\times\sin60°}{10}\approx34{,}6$ m. Flèche : $\dfrac{400\times0{,}25}{20}=5$ m.

# physique-terminale-dipole-rc | Physique-Chimie | S | Le dipôle (R, C)
> Charge et décharge d'un condensateur, constante de temps et énergie.
## Les relations
$$q=C\,u_C\qquad i=\frac{dq}{dt}\qquad\tau=RC\qquad E=\frac12C\,u_C^2$$
## Charge sous une tension $E_0$
$$RC\frac{du_C}{dt}+u_C=E_0\qquad u_C=E_0\left(1-e^{-t/\tau}\right)$$
## Décharge
$$RC\frac{du_C}{dt}+u_C=0\qquad u_C=E_0e^{-t/\tau}$$
## Lire $\tau$ sur le graphique
- À $t=\tau$, la charge atteint $63\,\%$ de $E_0$ ; pendant la décharge, il reste $37\,\%$.
- La tangente à l'origine coupe l'asymptote à $t=\tau$.
- Après $5\tau$, on considère que le condensateur est chargé.
! La tension aux bornes d'un condensateur est continue : elle ne fait pas de saut. L'intensité, elle, peut en faire.
? $R=10$ kΩ, $C=100$ µF et $E_0=12$ V. Calcule $\tau$ et l'énergie stockée à la fin de la charge.
= $\tau=10^4\times10^{-4}=1$ s. $E=\dfrac12\times10^{-4}\times12^2=7{,}2\times10^{-3}$ J.

# physique-terminale-radioactivite | Physique-Chimie | S | Radioactivité et réactions nucléaires
> Équations, décroissance, défaut de masse et énergie.
## Les lois de conservation
Dans une réaction nucléaire, le nombre de masse $A$ et le nombre de charge $Z$ se conservent.
| Type | Particule émise |
| $\alpha$ | noyau d'hélium $^4_2\mathrm{He}$ |
| $\beta^-$ | électron $^{\ 0}_{-1}e$ |
| $\beta^+$ | positon $^0_1e$ |
| $\gamma$ | rayonnement, le noyau se désexcite |
## Décroissance
$$N=N_0e^{-\lambda t}\qquad T=\frac{\ln2}{\lambda}\qquad A=\lambda N$$
Après $n$ périodes : $N=\dfrac{N_0}{2^n}$. L'activité $A$ est en becquerels.
## Énergie
$$\Delta m=Zm_p+(A-Z)m_n-m_{noyau}\qquad E_l=\Delta m\,c^2$$
- $1$ u correspond à environ $931{,}5$ MeV/$c^2$.
- **Fission** : un noyau lourd se casse. **Fusion** : deux noyaux légers s'unissent. Les deux libèrent de l'énergie.
! $\lambda$ et $t$ doivent être dans des unités compatibles : si $t$ est en jours, $\lambda$ est en jours$^{-1}$.
? L'iode 131 a une période de $8$ jours. Quelle fraction reste-t-il après $24$ jours ?
= $24=3\times8$, donc $3$ périodes : il reste $\dfrac1{2^3}=\dfrac18$ des noyaux, soit $12{,}5\,\%$.

# chimie-terminale-acides-bases-ph | Physique-Chimie | S | pH, acides et bases
> Calculer un pH, comparer les forces et réussir un dosage.
## Définitions
$$pH=-\log[\mathrm{H_3O^+}]\qquad[\mathrm{H_3O^+}][\mathrm{OH^-}]=10^{-14}\ (25\,°C)$$
- Un **acide** cède un proton $\mathrm{H^+}$, une **base** en capte un.
| Solution (pas trop diluée) | pH à 25 °C |
| Acide fort | $-\log C$ |
| Base forte | $14+\log C$ |
| Acide faible | supérieur à $-\log C$ |
| Base faible | inférieur à $14+\log C$ |
## Couple acide/base
$$K_a=\frac{[\mathrm{H_3O^+}][A^-]}{[AH]}\qquad pH=pK_a+\log\frac{[A^-]}{[AH]}$$
Plus le $pK_a$ est petit, plus l'acide est fort.
## Dosage
- À l'équivalence (monoacide et monobase) : $C_aV_a=C_bV_b$.
- Acide fort et base forte : pH $=7$ à l'équivalence. Acide faible et base forte : pH $>7$. Acide fort et base faible : pH $<7$.
- À la demi-équivalence d'un acide faible : $pH=pK_a$ (solution tampon).
! La formule $-\log C$ est réservée aux **monoacides forts**.
? a) Calcule le pH d'une solution d'acide chlorhydrique à $10^{-2}$ mol/L. b) L'acide éthanoïque à $10^{-2}$ mol/L a un pH de $3{,}4$ : est-il fort ?
= a) $pH=2$. b) Un acide fort donnerait $2$. Or $3{,}4>2$ : l'acide éthanoïque est faible. $[\mathrm{H_3O^+}]=10^{-3{,}4}\approx4\times10^{-4}$ mol/L : seulement $4\,\%$ environ des molécules sont ionisées.

# chimie-terminale-alcools-esters | Physique-Chimie | S | Alcools et esters
> Les classes d'alcools, leur oxydation et l'estérification.
## Les trois classes
| Classe | Oxydation ménagée |
| Primaire | aldéhyde, puis acide carboxylique (oxydant en excès) |
| Secondaire | cétone |
| Tertiaire | pas d'oxydation ménagée |
## Identifier le produit
- La **DNPH** donne un précipité jaune-orangé avec un aldéhyde ou une cétone.
- La **liqueur de Fehling** et le **réactif de Tollens** ne réagissent qu'avec l'aldéhyde.
## Estérification et hydrolyse
$$\text{acide carboxylique}+\text{alcool}\rightleftharpoons\text{ester}+\text{eau}$$
- Réaction **lente, limitée et athermique**. Un catalyseur (ions $\mathrm{H^+}$) ou la chaleur l'accélère sans changer la limite.
- Mélange équimolaire : environ $67\,\%$ d'ester avec un alcool primaire, $60\,\%$ avec un secondaire, $5\,\%$ avec un tertiaire.
- Avec un chlorure d'acyle ou un anhydride, la réaction est rapide et totale.
## Saponification
Ester + soude → sel de l'acide (savon) + alcool. Elle est lente mais **totale**.
! Le catalyseur ne change pas le rendement. Pour l'augmenter, on met un réactif en excès ou on élimine un produit.
? On mélange $1$ mol d'acide éthanoïque et $1$ mol d'éthanol. Nomme l'ester et donne sa quantité à l'équilibre.
= L'éthanol est primaire, donc on obtient environ $0{,}67$ mol d'éthanoate d'éthyle, $\mathrm{CH_3COOC_2H_5}$.

# svt-terminale-regulation-glycemie | SVT | S et L | La régulation de la glycémie
> Le rôle du foie, du pancréas, de l'insuline et du glucagon.
## L'essentiel
- La glycémie est le taux de glucose dans le sang. À jeun, elle est proche de **1 g/L**.
- Les cellules **bêta** des îlots de Langerhans sécrètent l'**insuline**, les cellules **alpha** le **glucagon**.
| Situation | Hormone | Effet |
| Après un repas (hyperglycémie) | insuline | stockage du glucose en glycogène (foie, muscles), entrée dans les cellules : la glycémie baisse |
| À jeun, effort (hypoglycémie) | glucagon | le foie dégrade le glycogène en glucose : la glycémie monte |
- L'insuline est la seule hormone **hypoglycémiante**. L'adrénaline et le cortisol sont hyperglycémiants.
- C'est un **rétrocontrôle négatif** : la réponse s'oppose à la variation de départ.
## Les diabètes
- **Type 1** : les cellules bêta sont détruites, l'insuline manque. Traitement : des injections d'insuline.
- **Type 2** : les organes répondent mal à l'insuline. Alimentation, activité physique et médicaments.
! Seul le **foie** libère du glucose dans le sang à partir du glycogène. Le muscle garde le sien pour lui.
? L'ablation du pancréas chez un chien provoque une hyperglycémie. Une injection d'extraits pancréatiques la corrige. Que conclure ?
= Le pancréas agit sur la glycémie par voie sanguine : il libère une substance hypoglycémiante, donc une hormone. C'est l'insuline.

# svt-terminale-immunologie | SVT | S et L | L'immunologie
> Le soi et le non-soi, l'immunité innée, les anticorps et le SIDA.
## Deux lignes de défense
- **Immunité non spécifique** (innée) : peau, muqueuses, réaction inflammatoire, phagocytose. Elle est rapide.
- **Immunité spécifique** (acquise) : lymphocytes B et T. Elle est plus lente, mais elle a une **mémoire**.
## La réponse spécifique
- **Reconnaissance** : une cellule présentatrice expose l'antigène aux lymphocytes T4 (CD4).
- **Amplification** : les T4 sécrètent des interleukines qui stimulent les B et les T8.
- **Action à médiation humorale** : les B deviennent des plasmocytes qui produisent des **anticorps**.
- **Action à médiation cellulaire** : les T8 deviennent des lymphocytes **cytotoxiques** qui détruisent les cellules infectées.
## VIH et SIDA
Le VIH infecte surtout les **T4**. Quand ils s'effondrent, toute la réponse est affaiblie et des maladies opportunistes apparaissent.
| | Vaccin | Sérum |
| Contenu | antigène rendu inoffensif | anticorps déjà prêts |
| Effet | lent, durable, avec mémoire | immédiat, court |
| Usage | prévenir | soigner en urgence |
! Être séropositif signifie avoir des anticorps contre le VIH. Ce n'est pas la même chose qu'être au stade SIDA.
? Pourquoi la deuxième réponse à un même antigène est-elle plus rapide et plus forte ?
= Des lymphocytes mémoire sont restés après le premier contact. Ils sont plus nombreux et réagissent vite. C'est le principe de la vaccination et des rappels.

# svt-terminale-heredite-humaine | SVT | S et L | L'hérédité humaine et les croisements
> Lire un arbre généalogique et calculer un risque.
## Vocabulaire
- **Gène** : portion d'ADN. **Allèles** : versions d'un gène.
- **Homozygote** : deux allèles identiques. **Hétérozygote** : deux allèles différents.
- **Génotype** : les allèles. **Phénotype** : ce qui s'observe.
## Lire un arbre
- Deux parents sains ont un enfant atteint : l'allèle de la maladie est **récessif**.
- Si une **fille** est atteinte et que son père est sain, une maladie récessive n'est pas liée à X : elle est autosomique.
- Maladie récessive liée à X : surtout des garçons atteints, et une mère conductrice saine.
## Exemple : la drépanocytose
Les allèles sont **A** (hémoglobine normale) et **S**. AS est porteur, en général sans maladie. SS est malade.
| Parents AS × AS | A | S |
| A | AA | AS |
| S | AS | SS |
Risque d'enfant malade : $\dfrac14$. Risque d'enfant porteur AS : $\dfrac12$.
! Le risque est le même à **chaque** grossesse. Un enfant malade ne « protège » pas les suivants.
? Un parent AS et un parent AA attendent un enfant. Quel est le risque qu'il soit malade ?
= L'enfant reçoit forcément un A du parent AA. Il sera AA ($\dfrac12$) ou AS ($\dfrac12$), jamais SS : le risque de maladie est nul. Connaître son électrophorèse avant de fonder une famille est utile.

# philo-terminale-reflexion-philosophique | Philo | L et S | La réflexion philosophique
> Qu'est-ce que philosopher ? Mythe, science, religion et philosophie africaine.
## Définition
Le mot vient du grec : *philo-sophia*, l'amour de la sagesse. Philosopher, c'est **interroger, critiquer et argumenter** avec la raison, au lieu d'accepter les évidences.
## Ce qui la distingue
| | Principe |
| Mythe | un récit sacré qui explique l'origine |
| Religion | la foi et la révélation |
| Science | le « comment », la preuve et l'expérience |
| Philosophie | le « pourquoi » et le sens, par l'argumentation |
## Références utiles
- **Platon et Aristote** : la philosophie commence par l'étonnement.
- **Socrate** : savoir qu'on ne sait pas, faire naître les idées par le dialogue (la maïeutique).
- **Descartes** : le doute méthodique.
- **Kant** : que puis-je savoir ? que dois-je faire ? que m'est-il permis d'espérer ? qu'est-ce que l'homme ?
## Le débat sur la philosophie africaine
- **Tempels**, *La Philosophie bantoue* (1945) : il existe une vision du monde africaine cohérente.
- **Hountondji** et **Towa** critiquent cette « ethnophilosophie » : une philosophie suppose une réflexion critique et personnelle, pas seulement une croyance collective.
! Opposer brutalement la philosophie et la religion est un piège : montre d'abord la différence, puis le dialogue possible.
? « La philosophie est-elle inutile ? » Propose un plan.
= I. Elle semble inutile : elle ne produit rien de concret et ses réponses divergent. II. Mais elle forme l'esprit critique et libère des préjugés. III. Son utilité est d'un autre ordre : elle éclaire le sens de nos actions, y compris l'usage de la technique.

# philo-terminale-conscience-inconscient-liberte | Philo | L et S | Conscience, inconscient et liberté
> Trois notions liées : qui suis-je, et suis-je vraiment libre ?
## La conscience
- **Psychologique** : savoir ce que je vis et ce que je fais. **Morale** : juger le bien et le mal.
- **Descartes** : « Je pense, donc je suis ». La conscience est la première certitude.
## L'inconscient
- **Freud** : une partie de notre vie psychique nous échappe. Le **ça** (pulsions), le **surmoi** (interdits) et le **moi**, qui cherche l'équilibre. Indices : rêves, lapsus, actes manqués.
- « Le moi n'est pas maître dans sa propre maison. »
- **Critiques** : pour Sartre, invoquer l'inconscient peut être de la mauvaise foi, une façon de fuir sa responsabilité.
## La liberté
- **Fatalisme** : tout est écrit d'avance. **Déterminisme** : tout a des causes. **Libre arbitre** : je peux choisir.
- **Spinoza** : les hommes se croient libres parce qu'ils ignorent les causes qui les déterminent.
- **Sartre** : l'homme est condamné à être libre, donc responsable.
- **Rousseau** : obéir à la loi qu'on s'est prescrite est liberté.
! Ne confonds pas liberté et « faire tout ce que je veux » : obéir à toutes ses envies peut être une forme d'esclavage.
? L'hypothèse de l'inconscient supprime-t-elle la responsabilité ?
= I. Oui en apparence : si des forces me poussent à mon insu, je ne choisis pas tout. II. Mais la société et la morale supposent un sujet qui répond de ses actes. III. Connaître ses déterminismes, comme le permet la cure, aide justement à devenir plus libre et plus responsable.

# philo-terminale-etat | Philo | L et S | L'État
> À quoi sert l'État ? Menace ou garantie pour nos libertés ?
## Définition
L'État est une organisation politique durable qui exerce le pouvoir sur une population et un territoire. Il se distingue du **gouvernement**, qui change, et de la **nation**, qui est une communauté unie par une histoire et une volonté.
## Pourquoi l'État ?
- **Hobbes**, *Léviathan* (1651) : sans État, c'est la guerre de tous contre tous. On échange sa liberté contre la sécurité.
- **Locke** : l'État protège des droits naturels, la vie, la liberté et la propriété.
- **Rousseau**, *Du contrat social* (1762) : la loi juste exprime la volonté générale.
- **Max Weber** : l'État revendique le monopole de la violence physique légitime.
## Les critiques
- **Marx** : l'État sert la classe dominante.
- **Bakounine** (anarchisme) : l'État est par nature une oppression.
## État de droit
- L'État est lui-même soumis à la loi.
- **Montesquieu** : il faut séparer les pouvoirs, pour que le pouvoir arrête le pouvoir.
! Légal ne veut pas dire légitime : une loi peut exister et être injuste. L'apartheid était légal.
? L'État est-il l'ennemi de la liberté ?
= I. Il contraint : lois, impôts, police. II. Mais sans lui règne la loi du plus fort, et la liberté de chacun est menacée. III. Tout dépend de sa forme : un État de droit, contrôlé par les citoyens, est la condition d'une liberté réelle.

# francais-terminale-methode-bac | Français | L et S | Dissertation, commentaire et résumé : la méthode
> Les étapes des exercices de français, et la gestion du temps.
## La dissertation
- **Analyse** : entoure les mots clés, reformule, trouve la problématique.
- **Plan** : souvent thèse, antithèse, synthèse, ou un plan thématique si le sujet le demande.
- **Introduction** : amener le sujet, le citer, poser la problématique, annoncer le plan.
- **Paragraphe** : une idée, une explication, un exemple précis (auteur et œuvre), un bilan.
- **Conclusion** : répondre à la question, puis ouvrir.
## Le commentaire
- Situer le texte (auteur, œuvre, thème, genre).
- Dégager deux ou trois centres d'intérêt.
- Pour chaque idée : citer, nommer le procédé, interpréter.
## Le résumé
- Lire deux fois, repérer la thèse et les étapes.
- Reformuler avec ses mots, dans l'ordre du texte, au même système d'énonciation.
- Respecter le nombre de mots demandé, avec la marge indiquée, et le noter à la fin.
## Gérer 4 heures
Environ 1 h d'analyse et de plan, 2 h 30 de rédaction et 30 min de relecture.
! Dans un résumé, on n'écrit jamais « l'auteur dit que » et on ne donne pas son avis.
? Trouve la problématique : « Le roman doit-il seulement divertir ? »
= Le mot « seulement » est la clé : on admet que le roman divertit, mais a-t-il d'autres fonctions ? Problématique : le roman est-il un simple plaisir d'évasion, ou peut-il aussi instruire, dénoncer et faire réfléchir ? Exemple : *Les Soleils des indépendances* de Kourouma fait vivre une histoire et critique le pouvoir.

# francais-terminale-surrealisme | Français | L et S | Le surréalisme
> Origine, procédés, auteurs et lien avec les poètes noirs.
## Repères
- Il naît après la Première Guerre mondiale, dans la suite de la révolte **dada**.
- Le mot vient d'**Apollinaire** (1917). **André Breton** publie le premier *Manifeste du surréalisme* en **1924**.
- Il est influencé par Freud : le rêve et l'inconscient.
## Définition
Exprimer le fonctionnement réel de la pensée, sans le contrôle de la raison ni souci esthétique ou moral.
## Procédés
- L'**écriture automatique** : écrire vite, sans se censurer.
- Le **récit de rêve**.
- L'**image surprenante**, qui rapproche deux réalités éloignées : « La terre est bleue comme une orange » (Éluard).
- Les jeux collectifs, comme le **cadavre exquis**.
## Thèmes et auteurs
- L'amour fou, la femme, la liberté, la révolte, le hasard.
- Breton, Éluard, Aragon, Desnos, Soupault. Éluard, Aragon et Desnos s'engagent dans la Résistance.
- **Césaire** utilise l'image surréaliste comme une arme contre le colonialisme.
! Le surréalisme n'est pas du « n'importe quoi » : il cherche une vérité cachée et veut changer la vie.
? Explique l'image « La terre est bleue comme une orange ».
= Le vers unit deux réalités incompatibles : le bleu et l'orange. Le lien logique « comme » annonce une ressemblance que la raison refuse, sauf la rondeur. L'effet est de surprendre et de montrer que la poésie crée son propre monde.

# histoire-terminale-guerre-froide | Histoire-Géo | L et S | Les relations Est-Ouest de 1945 à 1991
> Les deux blocs, les grandes crises et la fin de la guerre froide.
## Deux blocs
| | Ouest | Est |
| Chef | États-Unis | URSS |
| Modèle | capitalisme, démocratie libérale | communisme, parti unique |
| Doctrine (1947) | Truman | Jdanov |
| Économie | plan Marshall | CAEM (1949) |
| Alliance | OTAN (1949) | pacte de Varsovie (1955) |
## Les étapes
- **1948-1949** : blocus de Berlin, puis naissance de deux États allemands.
- **1950-1953** : guerre de Corée.
- **1961** : construction du mur de Berlin.
- **1962** : crise des missiles de Cuba, au bord de la guerre nucléaire.
- **Détente** : accords SALT I (1972), conférence d'Helsinki (1975).
- **1979** : l'URSS envahit l'Afghanistan, la tension remonte.
- **1985** : Gorbatchev lance la perestroïka et la glasnost.
- **9 novembre 1989** : chute du mur de Berlin. **Décembre 1991** : fin de l'URSS.
## Notions
- **Guerre froide** : affrontement idéologique, politique et militaire indirect, sans guerre directe entre les deux Grands.
- **Équilibre de la terreur** : l'arme nucléaire dissuade chacun d'attaquer.
! « Froide » ne veut pas dire sans morts : la Corée, le Vietnam et l'Angola ont connu des guerres très meurtrières.
? Pourquoi la crise de Cuba est-elle un tournant ?
= Le monde frôle la guerre nucléaire. Après l'accord entre Kennedy et Khrouchtchev, les deux Grands comprennent qu'il faut dialoguer : le « téléphone rouge » est créé en 1963 et la détente commence.

# histoire-terminale-decolonisation-senegal | Histoire-Géo | L et S | La décolonisation du Sénégal
> De 1944 à la crise de 1962 : les étapes, les acteurs et les dates.
## Les causes générales
- L'affaiblissement des métropoles après la guerre et la participation des Africains au conflit.
- La montée du nationalisme : partis, syndicats, étudiants, intellectuels.
- La pression internationale : ONU, États-Unis, URSS, conférence de **Bandung** (1955).
## Les étapes
- **1er décembre 1944** : massacre de tirailleurs à **Thiaroye**.
- **1946** : loi Lamine Guèye sur la citoyenneté, naissance de l'Union française.
- **1947-1948** : grande grève des cheminots du Dakar-Niger.
- **1948** : Senghor quitte la SFIO et fonde le BDS avec Mamadou Dia.
- **1956** : loi-cadre Defferre, plus d'autonomie aux territoires.
- **28 septembre 1958** : référendum. Le Sénégal vote « oui » à la Communauté, la Guinée vote « non ».
- **1959** : Fédération du Mali avec le Soudan français.
- **4 avril 1960** : signature des accords de transfert. **20 juin 1960** : indépendance de la Fédération.
- **20 août 1960** : éclatement, le Sénégal devient indépendant seul. Senghor est élu président en septembre.
- **Décembre 1962** : crise entre Senghor et Mamadou Dia, puis régime présidentiel (1963).
! On fête l'indépendance le **4 avril** (signature des accords), alors qu'elle est proclamée le 20 juin 1960 avec le Soudan.
? Pourquoi la Fédération du Mali a-t-elle éclaté ?
= Désaccords sur la nature de l'État (unitaire pour Modibo Keïta, plus souple pour les Sénégalais), sur le choix économique et les liens avec la France, et rivalités pour la présidence.

# geographie-terminale-senegal | Histoire-Géo | L et S | Le Sénégal : milieu, population et économie
> Les atouts, les contraintes et les politiques de développement.
## Le milieu
- Environ **196 700 km²**, un relief surtout plat, plus élevé au sud-est.
- Climat tropical à deux saisons. Les pluies augmentent **du nord vers le sud** : domaines sahélien, soudanien, puis subguinéen en basse Casamance.
- Fleuves : Sénégal, Gambie, Casamance ; bras de mer du Saloum.
## La population
- Environ **18 millions** d'habitants au recensement de 2023, très jeune.
- Répartition inégale : l'ouest concentre la population, surtout la région de Dakar. L'est est peu peuplé.
- Exode rural, urbanisation rapide et émigration.
## L'eau
- Barrages de **Diama** et de **Manantali** (OMVS), lac de Guiers, nappes souterraines.
- Problèmes : salinisation, accès inégal, inondations en ville.
## L'économie
| Secteur | Atouts | Problèmes |
| Primaire | arachide, mil, riz, pêche, élevage | dépendance aux pluies, sols appauvris, raréfaction du poisson |
| Secondaire | phosphates, ciment, or, pétrole et gaz depuis 2024 | industries concentrées à Dakar |
| Tertiaire | commerce, télécoms, port, tourisme | poids du secteur informel |
## Les politiques
Ajustement structurel (années 1980), GOANA (2008), Plan Sénégal émergent (2014), puis Vision Sénégal 2050 (2024).
! Une carte ou un croquis simple, avec une légende organisée, valorise beaucoup ta copie.
? Pourquoi parle-t-on de macrocéphalie dakaroise ?
= Dakar occupe moins de $0{,}3\,\%$ du territoire mais rassemble plus d'un cinquième de la population et la majorité des entreprises. Conséquences : embouteillages, logement cher, inondations. Des réponses : le pôle de Diamniadio, le TER et la décentralisation.

# anglais-terminale-conditionals-linkers | Anglais | L et S | Conditionals, linkers et essay
> Les phrases en « if », les mots de liaison et le plan d'un essay.
## Conditionals
| Type | If + | Principale | Sens |
| 1 | present simple | will + verb | possible |
| 2 | past simple | would + verb | imaginaire |
| 3 | past perfect | would have + participe passé | regret, passé |
- If I **study**, I **will pass**.
- If I **had** money, I **would travel**.
- If he **had studied**, he **would have passed**.
## Linkers
- Ajouter : moreover, in addition, besides.
- Opposer : however, although, whereas, on the other hand.
- Cause : because, since, due to + nom.
- Conséquence : therefore, so, as a result.
- Exemple : for instance, such as.
- Conclure : to conclude, in short.
## Plan d'un essay
- **Introduction** : présente le sujet et annonce ton idée.
- **Body** : deux ou trois paragraphes, une idée et un exemple chacun.
- **Conclusion** : résume et donne ton avis.
! Pas de « will » ni de « would » juste après « if » dans ces phrases : If it **rains**, pas « if it will rain ».
! **Although** + phrase, mais **despite** + nom ou verbe en -ing.
? Complete: a) If girls (stay) at school longer, they will get better jobs. b) If I (be) the minister, I would build more schools.
= a) If girls **stay** at school longer… (type 1). b) If I **were** the minister… (type 2, « were » à toutes les personnes dans un style soigné).

# maths-terminale-suites-numeriques | Maths | S et L | Suites numériques : limites et récurrence
> Étudier une suite, trouver sa limite et se servir d'une suite géométrique auxiliaire.
## L'essentiel
- $(u_n)$ est **croissante** si $u_{n+1}-u_n\ge0$ pour tout $n$, **décroissante** si $u_{n+1}-u_n\le0$.
- Une suite **converge** si elle a une limite finie. Sinon, elle diverge.
- Une suite croissante et majorée converge. Une suite décroissante et minorée converge.
## Limite d'une suite géométrique
- Si $-1<q<1$ : $\lim q^n=0$.
- Si $q>1$ : $\lim q^n=+\infty$.
- Si $q\le-1$ : $q^n$ n'a pas de limite.
$$1+q+\dots+q^n=\frac{1-q^{n+1}}{1-q}\qquad q\neq1$$
## Raisonnement par récurrence
- **Initialisation** : je vérifie la propriété au premier rang.
- **Hérédité** : je la suppose vraie au rang $n$ et je la démontre au rang $n+1$.
- **Conclusion** : elle est vraie pour tout $n$.
! « Majorée par $5$ » ne veut pas dire « de limite $5$ ». Le théorème dit que la limite existe, pas combien elle vaut.
? $u_0=2$ et $u_{n+1}=\dfrac12u_n+3$. On pose $v_n=u_n-6$. Exprime $u_n$ en fonction de $n$ et trouve sa limite.
= $v_{n+1}=\dfrac12u_n+3-6=\dfrac12(u_n-6)=\dfrac12v_n$ : $(v_n)$ est géométrique de raison $\dfrac12$, avec $v_0=-4$. Donc $u_n=6-4\left(\dfrac12\right)^n$. Comme $\left(\dfrac12\right)^n$ tend vers $0$, la limite est $6$.

# maths-terminale-equations-differentielles | Maths | S | Équations différentielles
> Reconnaître le type d'équation, écrire la solution générale, puis utiliser la condition initiale.
## Premier ordre
$$y'=ay\ :\quad y=Ce^{ax}$$
$$y'=ay+b\ (a\neq0)\ :\quad y=Ce^{ax}-\frac ba$$
$C$ est une constante réelle. On la trouve avec une condition comme $y(0)=3$.
## Second ordre
Pour $ay''+by'+cy=0$, on résout l'équation caractéristique $ar^2+br+c=0$ :
- $\Delta>0$ : $y=Ae^{r_1x}+Be^{r_2x}$.
- $\Delta=0$ : $y=(Ax+B)e^{r_0x}$.
- $\Delta<0$, racines $\alpha\pm i\beta$ : $y=e^{\alpha x}(A\cos\beta x+B\sin\beta x)$.
Cas fréquent en physique : $y''+\omega^2y=0$ a pour solutions $y=A\cos\omega x+B\sin\omega x$.
! Écris d'abord l'équation sous la forme $y'=ay$. Par exemple, $y'+2y=0$ donne $y'=-2y$, donc $a=-2$.
? Résous $y'=-2y+6$ avec $y(0)=5$.
= $a=-2$ et $b=6$, donc $y=Ce^{-2x}+3$. Avec $y(0)=5$ : $C+3=5$, donc $C=2$. La solution est $y=2e^{-2x}+3$.

# maths-terminale-statistiques-deux-variables | Maths | S et L | Statistiques à deux variables
> Point moyen, droite de régression et coefficient de corrélation.
## Les formules
$$\bar x=\frac1n\sum x_i\qquad V(x)=\frac1n\sum x_i^2-\bar x^2$$
$$\mathrm{cov}(x,y)=\frac1n\sum x_iy_i-\bar x\,\bar y$$
## Droite de régression de $y$ en $x$
$$y=ax+b\qquad a=\frac{\mathrm{cov}(x,y)}{V(x)}\qquad b=\bar y-a\bar x$$
Elle passe toujours par le **point moyen** $G(\bar x;\bar y)$.
## Coefficient de corrélation
$$r=\frac{\mathrm{cov}(x,y)}{\sqrt{V(x)}\sqrt{V(y)}}$$
- $r$ est toujours entre $-1$ et $1$, et il a le même signe que $a$.
- Plus $r$ est proche de $1$ ou de $-1$, plus l'ajustement par une droite est bon.
! Une forte corrélation ne prouve pas que $x$ est la cause de $y$.
? On a les points $(1;3)$, $(2;5)$, $(3;6)$ et $(4;10)$. Trouve la droite de régression de $y$ en $x$.
= $\bar x=2{,}5$ et $\bar y=6$. $\mathrm{cov}(x,y)=\dfrac{71}{4}-15=2{,}75$ et $V(x)=\dfrac{30}{4}-6{,}25=1{,}25$. Donc $a=\dfrac{2{,}75}{1{,}25}=2{,}2$ et $b=6-2{,}2\times2{,}5=0{,}5$. La droite est $y=2{,}2x+0{,}5$.

# physique-terminale-gravitation-satellites | Physique-Chimie | S | Gravitation et satellites
> La loi de Newton, la vitesse et la période d'un satellite, et la troisième loi de Kepler.
## La loi de gravitation
Deux corps s'attirent avec des forces de même intensité :
$$F=G\,\frac{m_1m_2}{r^2}\qquad G=6{,}67\times10^{-11}\ \text{SI}$$
À la distance $r$ du centre de la Terre, le champ vaut $g=\dfrac{GM}{r^2}$. Avec $g_0$ au sol et $R$ le rayon de la Terre : $GM=g_0R^2$.
## Satellite en orbite circulaire
Son mouvement est uniforme. À l'altitude $h$, on pose $r=R+h$ :
$$v=\sqrt{\frac{GM}{r}}\qquad T=2\pi\sqrt{\frac{r^3}{GM}}$$
$$\frac{T^2}{r^3}=\frac{4\pi^2}{GM}\quad\text{(3e loi de Kepler)}$$
- Énergie mécanique : $E_m=-\dfrac{GMm}{2r}$.
- La masse du satellite n'intervient ni dans $v$, ni dans $T$.
## Satellite géostationnaire
Il reste au-dessus du même point du sol. Son orbite est dans le plan de l'équateur, il tourne dans le sens de la Terre, avec la même période (environ $24$ h), à près de $36\,000$ km d'altitude.
! $r$ se mesure depuis le **centre** de la Terre. N'oublie pas d'ajouter le rayon $R$ à l'altitude.
? Un satellite tourne à $h=400$ km ($R=6400$ km, $g_0=9{,}8$ m/s²). Calcule sa vitesse et sa période.
= $r=6{,}8\times10^6$ m. $v=R\sqrt{\dfrac{g_0}{r}}=6{,}4\times10^6\times\sqrt{\dfrac{9{,}8}{6{,}8\times10^6}}\approx7{,}7\times10^3$ m/s. $T=\dfrac{2\pi r}{v}\approx5{,}6\times10^3$ s, soit environ $93$ minutes.

# physique-terminale-oscillations-mecaniques | Physique-Chimie | S | Oscillations mécaniques libres
> Le pendule élastique : équation, période propre et énergie.
## Pendule élastique horizontal sans frottements
La deuxième loi de Newton donne :
$$\ddot x+\frac km\,x=0$$
$$x=X_m\cos(\omega_0t+\varphi)\qquad\omega_0=\sqrt{\frac km}\qquad T_0=2\pi\sqrt{\frac mk}$$
- $X_m$ : amplitude. $\varphi$ : phase à l'origine, donnée par les conditions initiales.
- La vitesse maximale est $X_m\omega_0$, au passage par l'équilibre.
## Énergie
$$E_m=\frac12mv^2+\frac12kx^2=\frac12kX_m^2$$
Sans frottements, $E_m$ est constante : l'énergie passe de la forme cinétique à la forme élastique, et inversement.
## Avec frottements
L'amplitude diminue et $E_m$ baisse. Si l'amortissement est faible, le mouvement est **pseudo-périodique**. S'il est fort, il n'y a plus d'oscillations.
## Analogie avec un circuit $(L,C)$
| Mécanique | Électricité |
| $x$ | $q$ |
| $v$ | $i$ |
| $m$ | $L$ |
| $k$ | $\frac1C$ |
! La période ne dépend pas de l'amplitude : écarter davantage le solide ne change pas $T_0$.
? Un solide de $0{,}1$ kg est lié à un ressort de raideur $k=40$ N/m. On l'écarte de $5$ cm et on le lâche. Calcule $\omega_0$, $T_0$ et la vitesse maximale.
= $\omega_0=\sqrt{\dfrac{40}{0{,}1}}=20$ rad/s. $T_0=\dfrac{2\pi}{20}\approx0{,}31$ s. $v_{max}=X_m\omega_0=0{,}05\times20=1$ m/s.

# physique-terminale-photon-niveaux-energie | Physique-Chimie | S | Effet photoélectrique et niveaux d'énergie
> Le photon, le seuil photoélectrique et le spectre de l'atome d'hydrogène.
## Le photon
La lumière transporte l'énergie par grains, les **photons** :
$$E=h\nu=\frac{hc}{\lambda}\qquad h=6{,}63\times10^{-34}\ \text{J.s}$$
Astuce : avec $\lambda$ en nm, $E\approx\dfrac{1240}{\lambda}$ en eV. On a $1$ eV $=1{,}6\times10^{-19}$ J.
## L'effet photoélectrique
Une lumière peut arracher des électrons à un métal, à condition que $\nu\ge\nu_0$, la **fréquence seuil**.
$$W_0=h\nu_0=\frac{hc}{\lambda_0}\qquad E_{c\,max}=h\nu-W_0$$
$W_0$ est le travail d'extraction.
## Les niveaux de l'atome d'hydrogène
$$E_n=-\frac{13{,}6}{n^2}\ \text{(en eV)}$$
- $n=1$ : état **fondamental**. $n>1$ : états **excités**. $E=0$ : atome **ionisé**.
- L'atome qui descend d'un niveau **émet** un photon. Pour monter, il en **absorbe** un.
$$h\nu=E_p-E_n\quad(p>n)$$
- Séries : Lyman (retour à $n=1$), Balmer ($n=2$), Paschen ($n=3$).
! Sous la fréquence seuil, aucun électron ne sort, même avec une lumière très intense.
? Un atome d'hydrogène passe de $n=3$ à $n=2$. Calcule l'énergie du photon émis et sa longueur d'onde.
= $E_3=-1{,}51$ eV et $E_2=-3{,}4$ eV. Le photon emporte $-1{,}51-(-3{,}4)=1{,}89$ eV. $\lambda\approx\dfrac{1240}{1{,}89}\approx656$ nm : c'est une lumière rouge.

# chimie-terminale-cinetique | Physique-Chimie | S | La cinétique chimique
> Vitesse de réaction, temps de demi-réaction et facteurs cinétiques.
## Les vitesses
- Vitesse **moyenne** de formation d'un produit entre $t_1$ et $t_2$ :
$$v_m=\frac{n_2-n_1}{t_2-t_1}$$
- Vitesse **instantanée** : la dérivée $v=\dfrac{dn}{dt}$. Sur le graphique, c'est la pente de la **tangente** à la courbe.
- Vitesse de **disparition** d'un réactif : $v=-\dfrac{dn}{dt}$, pour qu'elle soit positive.
- On peut aussi raisonner avec les concentrations, en mol/L par unité de temps.
## Temps de demi-réaction
C'est la durée au bout de laquelle la moitié du réactif limitant a disparu.
## Les facteurs cinétiques
- **Concentration** des réactifs : plus elle est grande, plus la réaction est en général rapide.
- **Température** : la chaleur accélère la réaction, le froid la ralentit.
- **Catalyseur** : il accélère la réaction et se retrouve intact à la fin.
Applications : le réfrigérateur conserve les aliments, l'autocuiseur les cuit plus vite.
! La vitesse diminue en général au cours du temps, parce que les réactifs s'épuisent.
? On suit la formation de diiode : $n=0$ à $t=0$, puis $n=6$ mmol à $t=10$ min et $n=8$ mmol à $t=20$ min. Compare les vitesses moyennes sur les deux intervalles.
= De $0$ à $10$ min : $\dfrac{6}{10}=0{,}6$ mmol/min. De $10$ à $20$ min : $\dfrac{8-6}{10}=0{,}2$ mmol/min. La réaction ralentit, car la concentration des réactifs diminue.

# chimie-terminale-acides-amines | Physique-Chimie | S | Les acides α-aminés
> Structure, chiralité, amphion et liaison peptidique.
## La structure
Un acide α-aminé porte un groupe acide $-\mathrm{COOH}$ et un groupe amine $-\mathrm{NH_2}$ sur le **même carbone** :
$$\mathrm{R-CH(NH_2)-COOH}$$
| Nom | Symbole | Groupe R |
| Glycine | Gly | $\mathrm{H}$ |
| Alanine | Ala | $\mathrm{CH_3}$ |
| Valine | Val | $\mathrm{CH(CH_3)_2}$ |
## La chiralité
- Un carbone lié à quatre groupes différents est **asymétrique**. La molécule est alors chirale.
- Ses deux formes, images l'une de l'autre dans un miroir, sont des **énantiomères** : D et L.
- Dans les protéines, les acides aminés chiraux sont de configuration **L**.
- En représentation de Fischer, $-\mathrm{COOH}$ est en haut et R en bas. Si $-\mathrm{NH_2}$ est à gauche, c'est la forme L.
## Selon le pH
| Milieu | Espèce | Groupes |
| Très acide | cation | $\mathrm{NH_3^+}$, $\mathrm{COOH}$ |
| Moyen | amphion | $\mathrm{NH_3^+}$, $\mathrm{COO^-}$ |
| Très basique | anion | $\mathrm{NH_2}$, $\mathrm{COO^-}$ |
## La liaison peptidique
Le $-\mathrm{COOH}$ d'un acide aminé réagit avec le $-\mathrm{NH_2}$ d'un autre : il se forme une liaison $-\mathrm{CO-NH}-$ et une molécule d'eau. Une longue chaîne forme une protéine.
! La glycine n'est **pas** chirale : son carbone porte deux atomes d'hydrogène.
? Calcule la masse molaire du dipeptide formé par la glycine ($75$ g/mol) et l'alanine ($89$ g/mol). Combien de dipeptides différents peut contenir le mélange ?
= On retire une molécule d'eau : $75+89-18=146$ g/mol. Le mélange peut contenir quatre dipeptides : Gly-Ala, Ala-Gly, Gly-Gly et Ala-Ala. Pour n'en obtenir qu'un, on bloque certains groupes et on active les autres.

# svt-terminale-influx-nerveux | SVT | S | L'influx nerveux et la synapse
> Potentiel de repos, potentiel d'action, conduction et transmission du message.
## Le potentiel de repos
Au repos, l'intérieur de la fibre est négatif par rapport à l'extérieur : environ **−70 mV**. Les ions $\mathrm{Na^+}$ sont plus nombreux dehors, les ions $\mathrm{K^+}$ dedans. La pompe $\mathrm{Na^+/K^+}$ maintient cette différence en consommant de l'ATP.
## Le potentiel d'action
- **Dépolarisation** : les ions $\mathrm{Na^+}$ entrent, le potentiel devient positif.
- **Repolarisation** : les ions $\mathrm{K^+}$ sortent.
- **Hyperpolarisation** : le potentiel passe un court instant sous −70 mV.
- Une fibre isolée obéit à la **loi du tout ou rien** : sous le seuil, pas de réponse ; au-dessus, une réponse toujours de même amplitude.
- Un nerf contient beaucoup de fibres. Quand la stimulation augmente, davantage de fibres répondent : c'est le **recrutement**.
## La conduction
- Fibre sans myéline : de proche en proche, par courants locaux.
- Fibre à myéline : **saltatoire**, d'un nœud de Ranvier à l'autre. Elle est plus rapide.
- La vitesse augmente aussi avec le diamètre de la fibre et, dans certaines limites, avec la température.
## La synapse chimique
- L'influx arrive au bouton synaptique et des ions $\mathrm{Ca^{2+}}$ entrent.
- Les vésicules libèrent le **neurotransmetteur** dans la fente.
- Il se fixe sur les récepteurs de la membrane postsynaptique.
- Il est ensuite détruit ou recapturé.
! La synapse chimique fonctionne dans un seul sens et impose un petit retard, le **délai synaptique**.
? On stimule un nerf en un point. La réponse est captée après $1$ ms à $3$ cm, et après $2$ ms à $6$ cm. Calcule la vitesse de conduction.
= Entre les deux points, l'influx parcourt $3$ cm $=0{,}03$ m en $1$ ms $=0{,}001$ s. Donc $v=\dfrac{0{,}03}{0{,}001}=30$ m/s.

# svt-terminale-reproduction-hormones | SVT | S et L | Gamètes, cycle et hormones sexuelles
> La méiose, le cycle de l'ovaire et le contrôle par le cerveau.
## La méiose
- Une cellule à $2n=46$ chromosomes donne des cellules à $n=23$ chromosomes.
- Elle comprend **deux divisions** après une seule réplication de l'ADN. La première sépare les chromosomes homologues, la seconde les chromatides.
- Elle brasse les gènes : brassage **intrachromosomique** (échanges entre homologues) et **interchromosomique** (répartition au hasard).
- La fécondation rétablit $2n=46$.
## Chez l'homme
Les tubes séminifères produisent les spermatozoïdes en continu depuis la puberté. Les cellules de **Leydig** sécrètent la **testostérone**.
## Le cycle chez la femme
- **Phase folliculaire** : un follicule mûrit et sécrète de plus en plus d'œstrogènes.
- **Ovulation** : l'ovocyte est libéré, vers le 14e jour d'un cycle de 28 jours. Elle est déclenchée par un pic de LH, venu de l'hypophyse.
- **Phase lutéale** : le corps jaune se forme. Il sécrète de la progestérone et des œstrogènes.
Sans fécondation, le corps jaune régresse. Les hormones chutent et les règles arrivent.
## Le contrôle
- L'**hypothalamus** sécrète la GnRH, qui stimule l'**hypophyse**.
- L'hypophyse sécrète **FSH** et **LH**, qui agissent sur les gonades.
- Les hormones des gonades agissent en retour : c'est le **rétrocontrôle**, le plus souvent négatif. Juste avant l'ovulation, le taux élevé d'œstrogènes exerce un rétrocontrôle **positif**, qui déclenche le pic de LH.
! L'ovulation n'a pas toujours lieu le 14e jour : la durée du cycle varie d'une personne à l'autre, et d'un cycle à l'autre.
? On retire l'hypophyse d'un animal : ses ovaires ne fonctionnent plus. Des injections de FSH et de LH rétablissent leur activité. Que conclure ?
= L'hypophyse commande les ovaires par voie sanguine, grâce à deux hormones : la FSH et la LH.

# philo-terminale-nature-culture-langage | Philo | L et S | Nature et culture, langage et travail
> Ce qui fait de nous des humains : apprendre, parler et transformer le monde.
## Nature et culture
- **Nature** : ce qui est inné, présent dès la naissance. **Culture** : ce qui est acquis dans une société (langue, techniques, croyances, règles).
- **Lévi-Strauss** : ce qui est universel relève de la nature, ce qui dépend d'une règle relève de la culture.
- Les enfants dits « sauvages » montrent que, sans éducation, les capacités humaines se développent mal.
- **Relativité des cultures** : aucune ne peut servir de mesure à toutes les autres. Juger les autres à partir de la sienne, c'est l'**ethnocentrisme**.
## Le langage
- **Saussure** : le signe unit un signifiant (le son) et un signifié (le sens). Leur lien est arbitraire : le même objet change de nom selon les langues.
- **Hegel** : nous pensons dans les mots. Une pensée sans mots reste confuse.
- **Bergson** : les mots sont trop généraux pour dire ce qu'un sentiment a d'unique.
- L'animal échange des signaux. **Benveniste**, à propos des abeilles : ce code fixe ne permet pas le dialogue.
## Le travail
- L'homme transforme la nature et se transforme lui-même.
- **Marx** : l'architecte a la cellule dans la tête avant de la construire, pas l'abeille. Mais le travail peut devenir **aliénant** quand l'ouvrier ne maîtrise ni son activité, ni ce qu'il produit.
! Ne dis pas qu'un peuple est « sans culture » : toute société humaine en a une.
? « Le langage trahit-il la pensée ? » Propose un plan.
= I. Il semble la trahir : les mots manquent pour dire une émotion, et l'on peut mentir. II. Mais sans mots, la pensée reste floue : c'est en la formulant qu'on la précise. III. Le langage est moins un obstacle qu'un travail : la poésie, par exemple, invente des façons de dire ce qui semblait impossible à dire.

# philo-terminale-science-technique | Philo | L et S | La science et la technique
> Comment la science se construit, ce qu'est une vérité scientifique et ce que change la technique.
## De l'opinion à la science
- **Bachelard**, *La Formation de l'esprit scientifique* (1938) : la science se construit contre l'opinion. Il faut franchir des **obstacles épistémologiques**, comme les idées toutes faites ou l'impression première.
- **Claude Bernard** : la démarche expérimentale va de l'observation à l'hypothèse, puis à l'expérience qui la contrôle.
## Les types de sciences
- **Sciences formelles** (logique, mathématiques) : elles portent sur des êtres abstraits. Le vrai, c'est la cohérence de la démonstration.
- **Sciences de la nature** (physique, biologie) : elles étudient les phénomènes naturels. Le vrai, c'est l'accord avec l'expérience.
- **Sciences de l'homme** (histoire, sociologie) : elles interprètent les faits humains avec des arguments. L'objectivité y est plus difficile.
## La vérité scientifique
**Karl Popper** : une théorie est scientifique si on peut la **réfuter**, c'est-à-dire imaginer une expérience qui la contredirait. La vérité scientifique est donc provisoire, et c'est sa force.
## La technique
- C'est l'ensemble des procédés et des outils qui permettent d'agir sur le monde.
- **Descartes** : grâce à elle, devenir « comme maîtres et possesseurs de la nature ».
- **Rabelais** : « Science sans conscience n'est que ruine de l'âme. »
- **Hans Jonas**, *Le Principe responsabilité* (1979) : notre pouvoir nous oblige envers les générations futures.
! « Provisoire » ne veut pas dire « faux » ou « simple opinion » : une théorie scientifique a résisté à des tests sérieux.
? « Le progrès technique est-il toujours un progrès humain ? » Propose un plan.
= I. Oui à première vue : il soigne, nourrit et allège le travail. II. Mais il peut détruire, polluer ou rendre dépendant. III. La technique donne des moyens, pas des fins : elle devient un progrès humain si la réflexion morale et politique décide de son usage.

# philo-terminale-art | Philo | L et S | L'art et le beau
> Qu'est-ce que le beau ? L'art copie-t-il le réel ? À quoi sert-il ?
## Le beau
- L'**esthétique** est la réflexion sur le beau et sur l'art.
- **Kant** : l'**agréable** dépend de chacun, mais quand je dis « c'est beau », je demande l'accord de tous. Est beau « ce qui plaît universellement sans concept ».
- Le beau change pourtant selon les époques et les sociétés.
## Art et réalité
- **Platon** se méfie de l'artiste : il imite les apparences et nous éloigne du vrai.
- **Aristote** défend l'imitation : elle fait apprendre, et la tragédie libère des passions (la **catharsis**).
- **Paul Klee** : « L'art ne reproduit pas le visible, il rend visible. »
- **Hegel** : l'œuvre rend l'esprit sensible. Elle vaut mieux qu'une simple copie de la nature.
## L'artiste et l'artisan
L'artisan suit des règles pour fabriquer un objet utile. L'artiste crée une œuvre originale : pour Kant, le **génie** invente ses propres règles. La frontière n'est pas absolue.
## Les fonctions de l'art
- Exprimer, plaire, décorer, commémorer, critiquer, relier au sacré.
- **Senghor** : l'art négro-africain est fonctionnel, collectif et engagé. Le masque, par exemple, prend son sens dans la cérémonie.
! Ne réduis pas le beau à « chacun ses goûts » : montre d'abord pourquoi nous discutons du beau et cherchons à convaincre.
? « L'art est-il inutile ? » Propose un plan.
= I. L'œuvre ne sert pas comme un outil : on la contemple. II. Pourtant l'art agit : il exprime, rassemble, dénonce et change notre regard. III. Son inutilité pratique fait sa valeur : il nous libère du seul souci de l'utile.

# francais-terminale-genres-litteraires | Français | L et S | Roman, poésie, théâtre : analyser les genres
> Le vocabulaire précis de chaque genre, pour réussir le commentaire.
## Le roman
- **Auteur** : la personne qui écrit. **Narrateur** : la voix qui raconte. Ne les confonds pas.
- **Point de vue** : interne (ce que sait un personnage), externe (ce que verrait un témoin), omniscient (le narrateur sait tout).
- Repères : Camus, *L'Étranger* (1942), récit à la première personne. Kourouma, *Les Soleils des indépendances* (1968), critique des régimes nés des indépendances. Hampâté Bâ, *L'Étrange Destin de Wangrin* (1973).
## La poésie
- **Mètre** : l'alexandrin a 12 syllabes, le décasyllabe 10, l'octosyllabe 8.
- **Rimes** : plates (AABB), croisées (ABAB), embrassées (ABBA).
- **Strophe** : le quatrain a 4 vers, le tercet 3. Le **sonnet** a deux quatrains et deux tercets.
- **Enjambement** : la phrase déborde sur le vers suivant. **Vers libre** : sans mètre ni rime régulière, comme chez Senghor.
## Le théâtre
- **Didascalies** : les indications de mise en scène. **Réplique** : ce que dit un personnage. **Tirade** : une longue réplique.
- **Monologue** : un personnage parle seul. **Aparté** : il parle pour le public, sans que les autres l'entendent.
- **Double énonciation** : le personnage s'adresse aux autres personnages, et l'auteur au public en même temps.
- Repères : Anouilh, *Antigone* (1944). Cheik Aliou Ndao, *L'Exil d'Alboury* (1967). Dadié, *Monsieur Thôgô-Gnini* (1970).
! Le « je » d'un roman ou d'un poème n'est pas forcément l'auteur.
? Compte les syllabes : « Demain, dès l'aube, à l'heure où blanchit la campagne » (Hugo). Quel est ce vers ?
= De/main/ dès/ l'au/be à/ l'heu/re où/ blan/chit/ la/ cam/pagne : 12 syllabes, c'est un alexandrin. Le « e » de « aube » et de « heure » s'efface devant une voyelle, et celui de « campagne » ne compte pas en fin de vers.

# histoire-terminale-causes-decolonisation | Histoire-Géo | L et S | La décolonisation en Asie et en Afrique
> Causes, formes et exemples : Inde, Indochine, Algérie, Gold Coast, colonies portugaises.
## Les causes
- **Dans les colonies** : montée du nationalisme, partis, syndicats, élites instruites, soldats revenus de la guerre.
- **En Europe** : métropoles affaiblies par la Seconde Guerre mondiale.
- **Dans le monde** : ONU et droit des peuples, pression des États-Unis et de l'URSS, conférence de **Bandung** (avril 1955).
## Deux formes
- **Négociée** : discussions, élections, transferts progressifs. Exemple : la Gold Coast.
- **Violente** : guerre de libération. Exemples : Indochine, Algérie, Angola.
Dans la réalité, les deux se mêlent souvent : l'Inde négocie, mais la partition est sanglante.
## Les exemples
| Pays | Acteurs | Dates |
| Inde | Gandhi, Nehru | août 1947 : libre, mais séparée du Pakistan |
| Indochine | Hô Chi Minh | défaite française à Diên Biên Phu en mai 1954, accords de Genève en juillet |
| Algérie | FLN | guerre dès le 1er nov. 1954, accords d'Évian en mars 1962, libre le 5 juillet 1962 |
| Gold Coast | Kwame Nkrumah | devient le Ghana le 6 mars 1957 |
| Guinée-Bissau | Amilcar Cabral, PAIGC | proclamée en 1973, reconnue par le Portugal en 1974 |
| Angola | MPLA, FNLA, UNITA | libre en nov. 1975, puis guerre civile |
## Les conséquences
Naissance de nombreux États et du tiers-monde, poids nouveau à l'ONU. Mais aussi frontières héritées, dépendance économique et conflits.
! La colonisation portugaise finit tard : c'est la chute de la dictature à Lisbonne, en avril 1974, qui accélère les indépendances.
? Pourquoi la Gold Coast est-elle un exemple important pour l'Afrique noire ?
= Elle obtient son indépendance dès 1957, surtout par la mobilisation politique, les élections et la négociation. Nkrumah en fait un symbole et soutient le panafricanisme. Son exemple encourage les autres colonies, dont beaucoup deviennent indépendantes en 1960.
