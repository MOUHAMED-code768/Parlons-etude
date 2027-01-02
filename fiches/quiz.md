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

# maths-premiere-derivation
? Soit $f(x)=x^3-5x+2$. Que vaut $f'(2)$ ?
+ $7$
- $12$
- $0$
- $3$
= $f'(x)=3x^2-5$, donc $f'(2)=3\times4-5=7$. Attention : $0$, c'est $f(2)$, pas $f'(2)$.
? Quelle est la dérivée de $f(x)=x\sin x$ ?
+ $\sin x+x\cos x$
- $\cos x$
- $x\cos x$
- $\sin x-x\cos x$
= C'est un produit : $(uv)'=u'v+uv'$, avec $u=x$ et $v=\sin x$. On obtient $1\times\sin x+x\times\cos x$.
? Quelle est l'équation de la tangente à la courbe de $f(x)=x^2$ au point d'abscisse $3$ ?
+ $y=6x-9$
- $y=6x+9$
- $y=3x$
- $y=6x$
= $f(3)=9$ et $f'(3)=6$, donc $y=6(x-3)+9=6x-9$.
? Quelle est la dérivée de $f(x)=\dfrac{2x+1}{x-1}$ pour $x\neq1$ ?
+ $\dfrac{-3}{(x-1)^2}$
- $\dfrac{3}{(x-1)^2}$
- $2$
- $\dfrac{-1}{(x-1)^2}$
= $\dfrac{2(x-1)-(2x+1)\times1}{(x-1)^2}=\dfrac{2x-2-2x-1}{(x-1)^2}=\dfrac{-3}{(x-1)^2}$.
? Sur quel intervalle la fonction $f(x)=x^2-4x+1$ est-elle strictement décroissante ?
+ $]-\infty;2]$
- $[2;+\infty[$
- $]-\infty;4]$
- $[0;4]$
= $f'(x)=2x-4$ est négatif quand $x<2$ et positif quand $x>2$. La fonction descend donc jusqu'à $2$, puis remonte.

# maths-premiere-suites
? $(u_n)$ est arithmétique, avec $u_0=5$ et $r=-3$. Que vaut $u_8$ ?
+ $-19$
- $-16$
- $29$
- $-24$
= $u_8=u_0+8r=5+8\times(-3)=5-24=-19$.
? $(u_n)$ est géométrique, avec $u_1=6$ et $q=2$. Que vaut $u_5$ ?
+ $96$
- $192$
- $48$
- $14$
= On part de $u_1$, donc $u_5=u_1\times q^{5-1}=6\times2^4=6\times16=96$.
? Laquelle de ces suites est géométrique ?
+ $u_n=3\times2^n$
- $u_n=3n+2$
- $u_n=n^2$
- $u_n=2^n+1$
= $\dfrac{u_{n+1}}{u_n}=\dfrac{3\times2^{n+1}}{3\times2^n}=2$ pour tout $n$. La suite $3n+2$ est arithmétique, et les deux autres ne sont ni l'un ni l'autre.
? Que vaut la somme $1+2+3+\dots+50$ ?
+ $1275$
- $1250$
- $2550$
- $1225$
= Il y a $50$ termes : $S=50\times\dfrac{1+50}{2}=50\times25{,}5=1275$.
? Un téléphone coûte $20\,000$ F. Son prix baisse de $10\,\%$ chaque année. Combien coûte-t-il après 2 ans ?
+ $16\,200$ F
- $16\,000$ F
- $18\,000$ F
- $24\,200$ F
= Baisser de $10\,\%$, c'est multiplier par $0{,}9$. Donc $20\,000\times0{,}9^2=20\,000\times0{,}81=16\,200$ F. La deuxième baisse se calcule sur le nouveau prix.

# maths-premiere-signe-trinome-inequation
? Quelle est la factorisation de $2x^2-5x-3$ ?
+ $(x-3)(2x+1)$
- $(x+3)(2x-1)$
- $(x-3)(2x-1)$
- $(x-3)\left(x+\dfrac12\right)$
= $\Delta=25+24=49$. Les racines sont $3$ et $-\dfrac12$, donc $2(x-3)\left(x+\dfrac12\right)=(x-3)(2x+1)$. N'oublie pas le facteur $a=2$.
? Quel est l'ensemble des solutions de $x^2-5x+6\le0$ ?
+ $[2;3]$
- $]2;3[$
- $]-\infty;2]\cup[3;+\infty[$
- $\{2;3\}$
= Les racines sont $2$ et $3$, et $a=1>0$ : le trinôme est négatif entre les racines. Avec $\le$, on prend aussi les racines.
? Que peut-on dire du signe de $x^2+x+1$ sur $\mathbb R$ ?
+ Il est toujours strictement positif
- Il est toujours strictement négatif
- Il est négatif entre $-1$ et $1$
- Il est positif, mais s'annule une fois
= $\Delta=1-4=-3<0$ : il n'y a pas de racine, donc le trinôme garde le signe de $a=1$.
? Quel est l'ensemble des solutions de $-x^2+9<0$ ?
+ $]-\infty;-3[\,\cup\,]3;+\infty[$
- $]-3;3[$
- $]3;+\infty[$
- $]-\infty;-3]\cup[3;+\infty[$
= Les racines sont $-3$ et $3$. Ici $a=-1<0$ : le trinôme est négatif à l'extérieur des racines. Avec $<$, on exclut les racines.
? Quelle est la forme canonique de $x^2-6x+5$ ?
+ $(x-3)^2-4$
- $(x-3)^2+5$
- $(x-6)^2+5$
- $(x+3)^2-4$
= $(x-3)^2=x^2-6x+9$, donc $x^2-6x+5=(x-3)^2-9+5=(x-3)^2-4$.

# maths-premiere-denombrement
? Un code secret a 4 chiffres, de $0$ à $9$, et on peut répéter un chiffre. Combien de codes existe-t-il ?
+ $10\,000$
- $5\,040$
- $210$
- $40$
= L'ordre compte et la répétition est permise : $10^4=10\,000$. Sans répétition, on aurait $A_{10}^4=5\,040$.
? Cinq amis se serrent tous la main, une seule fois chacun avec chacun. Combien y a-t-il de poignées de main ?
+ $10$
- $20$
- $25$
- $7$
= Une poignée de main, c'est un groupe de 2 personnes, sans ordre : $C_5^2=\dfrac{5\times4}{2}=10$.
? De combien de façons peut-on ranger 4 livres différents sur une étagère ?
+ $24$
- $16$
- $4$
- $256$
= On range tous les livres, donc $4!=4\times3\times2\times1=24$.
? Que vaut $C_{20}^{18}$ ?
+ $190$
- $380$
- $36$
- $20$
= Choisir $18$ éléments, c'est en laisser $2$ : $C_{20}^{18}=C_{20}^{2}=\dfrac{20\times19}{2}=190$.
? Une urne contient 5 boules rouges et 4 boules vertes. On tire 3 boules simultanément. Combien de tirages donnent 2 rouges et 1 verte ?
+ $40$
- $14$
- $80$
- $84$
= $C_5^2\times C_4^1=10\times4=40$. On multiplie, car il faut choisir les rouges **et** la verte. $84$ est le nombre total de tirages.

# maths-seconde-intervalles-valeur-absolue
? Quelles sont les solutions de l'équation $|x-2|=5$ ?
+ $-3$ et $7$
- $3$ et $7$
- $7$ seulement
- $-7$ et $7$
= La distance entre $x$ et $2$ vaut $5$ : on trouve $x=2-5=-3$ ou $x=2+5=7$.
? Quel est l'ensemble des solutions de $|x+1|\le3$ ?
+ $[-4;2]$
- $[-2;4]$
- $[-3;3]$
- $]-\infty;-4]\cup[2;+\infty[$
= $|x+1|=|x-(-1)|$ est la distance entre $x$ et $-1$. Donc $-1-3\le x\le-1+3$, soit $-4\le x\le2$.
? On sait que $1\le x\le4$. Quel encadrement de $-2x$ est juste ?
+ $-8\le-2x\le-2$
- $2\le-2x\le8$
- $-4\le-2x\le-1$
- $-2\le-2x\le4$
= On multiplie par $-2$, qui est négatif : le sens change. $1\le x\le4$ donne $-2\ge-2x\ge-8$.
? Que vaut $\sqrt{(-7)^2}$ ?
+ $7$
- $-7$
- $49$
- Ce nombre n'existe pas
= $\sqrt{x^2}=|x|$, donc $\sqrt{(-7)^2}=|-7|=7$. En effet, $(-7)^2=49$ et $\sqrt{49}=7$.
? À quoi est égale l'intersection $[-2;5]\cap\,]1;8]$ ?
+ $]1;5]$
- $[1;5]$
- $[-2;8]$
- $]1;5[$
= On garde les nombres qui sont dans les deux intervalles. $1$ n'est pas dans $]1;8]$, mais $5$ est dans les deux. $[-2;8]$ est la réunion.

# maths-seconde-equation-second-degre
? Quel est le discriminant de $2x^2-3x-5=0$ ?
+ $49$
- $-31$
- $31$
- $37$
= $\Delta=(-3)^2-4\times2\times(-5)=9+40=49$. Le produit $-4\times2\times(-5)$ est positif.
? Quelles sont les solutions de $2x^2-3x-5=0$ ?
+ $-1$ et $\dfrac52$
- $1$ et $-\dfrac52$
- $-2$ et $5$
- Il n'y en a pas
= $\Delta=49$ et $\sqrt\Delta=7$. Donc $x_1=\dfrac{3-7}{4}=-1$ et $x_2=\dfrac{3+7}{4}=\dfrac52$. On divise par $2a=4$, pas par $2$.
? Combien de solutions l'équation $x^2+2x+5=0$ a-t-elle dans $\mathbb R$ ?
+ Aucune
- Une seule
- Deux
- Trois
= $\Delta=2^2-4\times1\times5=4-20=-16<0$ : il n'y a aucune solution dans $\mathbb R$.
? L'équation $x^2-7x+10=0$ a deux solutions. Sans les calculer, que vaut leur somme ?
+ $7$
- $-7$
- $10$
- $3$
= $x_1+x_2=-\dfrac ba=-\dfrac{-7}{1}=7$. Le nombre $10$ est leur produit. Les solutions sont $2$ et $5$.
? Pour quelle valeur de $m$ l'équation $x^2-6x+m=0$ a-t-elle une solution double ?
+ $9$
- $36$
- $6$
- $-9$
= Il faut $\Delta=0$, c'est-à-dire $36-4m=0$, donc $m=9$. On retrouve $(x-3)^2=0$.

# maths-seconde-vecteurs-barycentre
? Soit $A(1;2)$ et $B(4;-3)$. Quelles sont les coordonnées de $\overrightarrow{AB}$ ?
+ $(3;-5)$
- $(-3;5)$
- $(5;-1)$
- $(3;5)$
= $x_B-x_A=4-1=3$ et $y_B-y_A=-3-2=-5$. On calcule toujours « arrivée moins départ ».
? Quel vecteur est colinéaire à $\vec u(2;3)$ ?
+ $(-4;-6)$
- $(3;2)$
- $(4;5)$
- $(-2;3)$
= $2\times(-6)-3\times(-4)=-12+12=0$. En effet, $(-4;-6)=-2\,\vec u$.
? À quoi est égal $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}$ ?
+ $\overrightarrow{AD}$
- $\overrightarrow{AC}$
- $\overrightarrow{BD}$
- $\overrightarrow{DA}$
= On applique deux fois la relation de Chasles : $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$, puis $\overrightarrow{AC}+\overrightarrow{CD}=\overrightarrow{AD}$.
? $G$ est le barycentre de $(A,1)$ et $(B,3)$. À quoi est égal $\overrightarrow{AG}$ ?
+ $\dfrac34\overrightarrow{AB}$
- $\dfrac14\overrightarrow{AB}$
- $3\overrightarrow{AB}$
- $\dfrac13\overrightarrow{AB}$
= $\overrightarrow{AG}=\dfrac{\beta}{\alpha+\beta}\overrightarrow{AB}=\dfrac{3}{1+3}\overrightarrow{AB}$. $G$ est plus près de $B$, qui a le plus grand coefficient.
? Dans quel cas le barycentre n'existe-t-il pas ?
+ $(A,2)$ et $(B,-2)$
- $(A,2)$ et $(B,3)$
- $(A,1)$ et $(B,-2)$
- $(A,-1)$ et $(B,-1)$
= La somme des coefficients ne doit pas être nulle. Ici $2+(-2)=0$. Des coefficients négatifs sont permis.

# maths-seconde-trigonometrie
? Que vaut $\cos\dfrac{2\pi}{3}$ ?
+ $-\dfrac12$
- $\dfrac12$
- $\dfrac{\sqrt3}{2}$
- $-\dfrac{\sqrt3}{2}$
= $\dfrac{2\pi}{3}=\pi-\dfrac{\pi}{3}$ et $\cos(\pi-x)=-\cos x$. Donc $\cos\dfrac{2\pi}{3}=-\cos\dfrac{\pi}{3}=-\dfrac12$.
? À combien de radians correspond un angle de $150°$ ?
+ $\dfrac{5\pi}{6}$
- $\dfrac{2\pi}{3}$
- $\dfrac{3\pi}{4}$
- $\dfrac{6\pi}{5}$
= $180°=\pi$ radians, donc $150°=\dfrac{150}{180}\pi=\dfrac{5\pi}{6}$.
? Que vaut $\sin\left(-\dfrac{\pi}{4}\right)$ ?
+ $-\dfrac{\sqrt2}{2}$
- $\dfrac{\sqrt2}{2}$
- $-\dfrac12$
- $\dfrac12$
= $\sin(-x)=-\sin x$, donc $\sin\left(-\dfrac{\pi}{4}\right)=-\sin\dfrac{\pi}{4}=-\dfrac{\sqrt2}{2}$.
? On sait que $\cos x=\dfrac{5}{13}$ et $x\in\left[0;\dfrac{\pi}{2}\right]$. Que vaut $\sin x$ ?
+ $\dfrac{12}{13}$
- $-\dfrac{12}{13}$
- $\dfrac{8}{13}$
- $\dfrac{144}{169}$
= $\sin^2x=1-\dfrac{25}{169}=\dfrac{144}{169}$. Sur cet intervalle, le sinus est positif, donc $\sin x=\dfrac{12}{13}$. N'oublie pas la racine carrée.
? Que vaut $\tan\dfrac{\pi}{3}$ ?
+ $\sqrt3$
- $\dfrac{\sqrt3}{3}$
- $1$
- $\dfrac{\sqrt3}{2}$
= $\tan\dfrac{\pi}{3}=\dfrac{\sin\frac{\pi}{3}}{\cos\frac{\pi}{3}}=\dfrac{\sqrt3}{2}\div\dfrac12=\sqrt3$.
