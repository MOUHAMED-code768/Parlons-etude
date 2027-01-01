Quiz des fiches. « # » : la fiche, « ? » : la question, « + » : la bonne réponse, « - » : les mauvaises (3), « = » : l'explication.

# maths-terminale-limites-continuite-tvi
? Que vaut $\lim\limits_{x\to+\infty}\dfrac{3x^2-5x+1}{2x^2+7}$ ?
+ $\dfrac32$
- $0$
- $+\infty$
- $\dfrac17$
= À l'infini, on garde les termes de plus haut degré : $\dfrac{3x^2}{2x^2}=\dfrac32$.
? Laquelle de ces formes est indéterminée ?
+ $+\infty-\infty$
- $+\infty+\infty$
- $(-\infty)\times(+\infty)$
- $\dfrac{1}{+\infty}$
= Les autres se calculent directement : on obtient $+\infty$, $-\infty$ et $0$. Pour $+\infty-\infty$, il faut transformer l'expression.
? Soit $f(x)=2x-1+\dfrac3x$. Quelle droite est asymptote oblique à la courbe en $+\infty$ ?
+ $y=2x-1$
- $y=2x$
- $y=2x+3$
- $y=3x-1$
= $f(x)-(2x-1)=\dfrac3x$, qui tend vers $0$ en $+\infty$.
? Que vaut $\lim\limits_{x\to+\infty}\left(\sqrt{x+1}-\sqrt x\right)$ ?
+ $0$
- $1$
- $+\infty$
- $\dfrac12$
= Avec l'expression conjuguée, on obtient $\dfrac{1}{\sqrt{x+1}+\sqrt x}$. Le dénominateur tend vers $+\infty$, donc la limite est $0$.
? $f$ est continue et strictement décroissante sur $[1;3]$, avec $f(1)=4$ et $f(3)=-2$. Combien de solutions l'équation $f(x)=0$ a-t-elle dans $[1;3]$ ?
+ Exactement une
- Aucune
- Exactement deux
- On ne peut pas savoir
= $0$ est compris entre $-2$ et $4$. La continuité donne l'existence et la stricte monotonie donne l'unicité.

# maths-terminale-logarithme-neperien
? À quoi est égal $\ln12$ ?
+ $2\ln2+\ln3$
- $\ln10+\ln2$
- $2\ln6$
- $\ln3\times\ln4$
= $12=2^2\times3$, donc $\ln12=\ln2^2+\ln3=2\ln2+\ln3$.
? Quel est le domaine de définition de $f(x)=\ln(2x-6)$ ?
+ $]3;+\infty[$
- $[3;+\infty[$
- $]0;+\infty[$
- $]-\infty;3[$
= Il faut $2x-6>0$, donc $x>3$. La valeur $3$ est exclue, car $\ln0$ n'existe pas.
? Quelle est la dérivée de $f(x)=\ln(x^2+1)$ ?
+ $\dfrac{2x}{x^2+1}$
- $\dfrac{1}{x^2+1}$
- $2x$
- $\dfrac2x$
= On utilise $(\ln u)'=\dfrac{u'}{u}$ avec $u=x^2+1$ et $u'=2x$.
? Que vaut $\lim\limits_{x\to0^+}x\ln x$ ?
+ $0$
- $-\infty$
- $1$
- $+\infty$
= C'est une limite du cours : près de $0$, $x$ l'emporte sur $\ln x$.
? Quel est l'ensemble des solutions de $\ln x+\ln(x-3)=\ln4$ ?
+ $\{4\}$
- $\{-1;4\}$
- $\left\{\dfrac72\right\}$
- $\{-1\}$
= Domaine : $x>3$. On obtient $x(x-3)=4$, soit $x^2-3x-4=0$, donc $x=4$ ou $x=-1$. Seul $4$ est dans le domaine.

# maths-terminale-exponentielle
? À quoi est égal $e^3\times e^{-5}$ ?
+ $e^{-2}$
- $e^{-15}$
- $e^8$
- $e^2$
= On ajoute les exposants : $3+(-5)=-2$.
? Quelle est la dérivée de $f(x)=e^{3x+1}$ ?
+ $3e^{3x+1}$
- $e^{3x+1}$
- $3e^{3x}$
- $(3x+1)e^{3x}$
= On utilise $(e^u)'=u'e^u$ avec $u=3x+1$ et $u'=3$.
? Quelles sont les solutions réelles de $e^x=-5$ ?
+ Il n'y en a aucune
- $x=-\ln5$
- $x=\ln5$
- $x=-5$
= Une exponentielle est toujours strictement positive : elle ne peut pas valoir $-5$.
? Que vaut $\lim\limits_{x\to-\infty}\left(xe^x+2\right)$ ?
+ $2$
- $-\infty$
- $0$
- $+\infty$
= On sait que $xe^x$ tend vers $0$ en $-\infty$. Il reste $0+2=2$.
? Quel est l'ensemble des solutions de $e^{2x}-e^x-6=0$ ?
+ $\{\ln3\}$
- $\{3\}$
- $\{-2;3\}$
- $\{-\ln2;\ln3\}$
= On pose $X=e^x$ avec $X>0$. $X^2-X-6=0$ donne $X=3$ ou $X=-2$. On rejette $-2$, donc $x=\ln3$.

# maths-terminale-primitives-integrales
? Quelle fonction est une primitive de $f(x)=6x^2-4$ ?
+ $2x^3-4x$
- $12x$
- $6x^3-4x$
- $3x^3-4x$
= Une primitive de $6x^2$ est $\dfrac{6x^3}{3}=2x^3$. Pour vérifier, dérive : tu dois retrouver $6x^2-4$.
? Calcule $\displaystyle\int_0^2(3x^2+1)\,dx$.
+ $10$
- $13$
- $12$
- $8$
= Une primitive est $F(x)=x^3+x$. $F(2)-F(0)=8+2-0=10$.
? Quelle fonction est une primitive de $f(x)=2x\,e^{x^2}$ ?
+ $e^{x^2}$
- $x^2e^{x^2}$
- $2e^{x^2}$
- $e^{2x}$
= C'est la forme $u'e^u$ avec $u=x^2$ et $u'=2x$. Une primitive est donc $e^u$.
? Quelle est l'aire, en unités d'aire, entre la courbe de $f(x)=x^2-4$ et l'axe des abscisses sur $[0;2]$ ?
+ $\dfrac{16}3$
- $-\dfrac{16}3$
- $\dfrac83$
- $0$
= L'intégrale vaut $\dfrac83-8=-\dfrac{16}3$. Comme $f\le0$ sur $[0;2]$, l'aire est l'opposé. Une aire n'est jamais négative.
? Avec une intégration par parties, combien vaut $\displaystyle\int_1^e\ln x\,dx$ ?
+ $1$
- $e$
- $e-1$
- $0$
= On pose $u=\ln x$ et $v'=1$, donc $u'=\dfrac1x$ et $v=x$. On obtient $[x\ln x]_1^e-\displaystyle\int_1^e1\,dx=e-(e-1)=1$.

# maths-terminale-nombres-complexes
? Calcule $(2+i)(3-2i)$.
+ $8-i$
- $4-i$
- $6-2i$
- $8+7i$
= $6-4i+3i-2i^2=6-i+2=8-i$, car $i^2=-1$.
? Quel est le module de $z=3-4i$ ?
+ $5$
- $7$
- $\sqrt7$
- $1$
= $|z|=\sqrt{3^2+(-4)^2}=\sqrt{25}=5$.
? Quel est un argument de $z=-1+i$ ?
+ $\dfrac{3\pi}4$
- $\dfrac{\pi}4$
- $-\dfrac{\pi}4$
- $\dfrac{5\pi}4$
= $|z|=\sqrt2$, $\cos\theta=-\dfrac{\sqrt2}2$ et $\sin\theta=\dfrac{\sqrt2}2$. Le cosinus est négatif et le sinus positif : $\theta=\dfrac{3\pi}4$.
? Quelles sont les solutions de $z^2+2z+10=0$ ?
+ $-1+3i$ et $-1-3i$
- $1+3i$ et $1-3i$
- $-1+6i$ et $-1-6i$
- $-2+6i$ et $-2-6i$
= $\Delta=4-40=-36$, donc $z=\dfrac{-2\pm6i}{2}=-1\pm3i$.
? Soit $z=2e^{i\pi/4}$. Que vaut $z^4$ ?
+ $-16$
- $16$
- $-8$
- $16i$
= $z^4=2^4e^{i\pi}=16\times(-1)=-16$. On met le module à la puissance $4$ et on multiplie l'argument par $4$.

# maths-terminale-probabilites
? $P(A)=0{,}5$, $P(B)=0{,}4$ et $P(A\cap B)=0{,}2$. Combien vaut $P(A\cup B)$ ?
+ $0{,}7$
- $0{,}9$
- $1{,}1$
- $0{,}2$
= $P(A\cup B)=0{,}5+0{,}4-0{,}2=0{,}7$. On retire l'intersection, sinon elle est comptée deux fois.
? $P(B)=0{,}6$ et $P(A\cap B)=0{,}15$. Combien vaut $P_B(A)$ ?
+ $0{,}25$
- $0{,}09$
- $0{,}45$
- $0{,}75$
= $P_B(A)=\dfrac{P(A\cap B)}{P(B)}=\dfrac{0{,}15}{0{,}6}=0{,}25$.
? On lance deux fois un dé équilibré à 6 faces. Quelle est la probabilité d'obtenir au moins un 6 ?
+ $\dfrac{11}{36}$
- $\dfrac13$
- $\dfrac1{36}$
- $\dfrac{25}{36}$
= On passe par le contraire : $P(\text{aucun }6)=\dfrac56\times\dfrac56=\dfrac{25}{36}$, donc $1-\dfrac{25}{36}=\dfrac{11}{36}$.
? $A$ et $B$ sont indépendants, avec $P(A)=0{,}3$ et $P(B)=0{,}5$. Combien vaut $P(A\cap B)$ ?
+ $0{,}15$
- $0{,}8$
- $0{,}2$
- $0{,}65$
= Pour deux événements indépendants, on multiplie : $0{,}3\times0{,}5=0{,}15$.
? $X$ prend les valeurs $-1$, $0$ et $3$ avec les probabilités $0{,}5$, $0{,}2$ et $0{,}3$. Combien vaut $E(X)$ ?
+ $0{,}4$
- $1{,}4$
- $0{,}9$
- $\dfrac23$
= $E(X)=-1\times0{,}5+0\times0{,}2+3\times0{,}3=-0{,}5+0{,}9=0{,}4$.
