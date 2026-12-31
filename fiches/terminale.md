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
= L'enfant reçoit forcément un A du parent AA. Il sera AA ($\dfrac12$) ou AS ($\dfrac12$), jamais SS : le risque de maladie est nul. Une électrophorèse, faite avant de fonder une famille, permet de savoir si l'on est porteur.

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
! N'oppose pas brutalement la philosophie et la religion : montre d'abord la différence, puis le dialogue possible.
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
