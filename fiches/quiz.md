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

# physique-seconde-poids-masse
? Un sac a une masse de $60$ kg. Quel est son poids sur la Terre ($g=9{,}8$ N/kg) ?
+ $588$ N
- $60$ N
- $6{,}1$ N
- $5880$ N
= $P=m\,g=60\times9{,}8=588$ N.
? Un astronaute va de la Terre à la Lune. Que se passe-t-il ?
+ Sa masse reste la même et son poids diminue
- Sa masse diminue et son poids reste le même
- Sa masse et son poids diminuent
- Rien ne change
= La masse ne dépend pas du lieu. Le poids $P=m\,g$ diminue, car $g$ est plus petit sur la Lune.
? Dans quelle unité s'exprime le poids ?
+ Le newton
- Le kilogramme
- Le newton par mètre
- Le newton par kilogramme
= Le poids est une force, donc il s'exprime en newtons. Le kilogramme est l'unité de la masse.
? Un ressort de raideur $k=50$ N/m s'allonge de $10$ cm. Quelle est sa tension ?
+ $5$ N
- $500$ N
- $0{,}5$ N
- $50$ N
= On convertit d'abord : $10$ cm $=0{,}1$ m. Puis $T=k\,x=50\times0{,}1=5$ N.
? Un solide soumis à deux forces est en équilibre. Que peut-on dire de ces forces ?
+ Même droite d'action, même intensité, sens opposés
- Même droite d'action, même intensité, même sens
- Droites d'action perpendiculaires, même intensité
- Même droite d'action, intensités différentes, sens opposés
= Les deux forces se compensent : $\vec F_1+\vec F_2=\vec0$.

# physique-seconde-courant-tension-ohm
? Une résistance de $200\ \Omega$ est soumise à une tension de $6$ V. Quelle intensité la traverse ?
+ $0{,}03$ A
- $1200$ A
- $33$ A
- $0{,}3$ A
= $I=\dfrac UR=\dfrac{6}{200}=0{,}03$ A.
? Comment branche-t-on un voltmètre ?
+ En dérivation
- En série
- À la place du générateur
- Seul dans une branche, sans autre appareil
= Le voltmètre mesure la tension entre deux points : il se branche en dérivation. C'est l'ampèremètre qui se branche en série.
? Deux résistances de $100\ \Omega$ sont branchées en dérivation. Quelle est la résistance équivalente ?
+ $50\ \Omega$
- $200\ \Omega$
- $100\ \Omega$
- $10\,000\ \Omega$
= $\dfrac1R=\dfrac1{100}+\dfrac1{100}=\dfrac2{100}$, donc $R=50\ \Omega$. En dérivation, la résistance équivalente est plus petite que chacune des deux.
? Dans un circuit en série, que peut-on dire de l'intensité ?
+ Elle est la même partout
- Elle diminue après chaque résistance
- Les intensités s'ajoutent
- Elle est nulle après la dernière résistance
= En série, le courant n'est pas « consommé » : il garde la même intensité partout. Ce sont les tensions qui s'ajoutent.
? À quel composant la loi $U=R\,I$ s'applique-t-elle ?
+ Un conducteur ohmique
- Une pile
- Un moteur
- Tous les composants
= La loi d'Ohm $U=R\,I$ est valable pour un conducteur ohmique, pas pour une pile ni pour un moteur.

# chimie-seconde-mole-concentration
? Quelle quantité de matière y a-t-il dans $36$ g d'eau ($M=18$ g/mol) ?
+ $2$ mol
- $0{,}5$ mol
- $648$ mol
- $18$ mol
= $n=\dfrac mM=\dfrac{36}{18}=2$ mol.
? On dissout $0{,}1$ mol de sucre pour obtenir $250$ mL de solution. Quelle est la concentration ?
+ $0{,}4$ mol/L
- $0{,}0004$ mol/L
- $0{,}025$ mol/L
- $2{,}5$ mol/L
= $250$ mL $=0{,}25$ L, donc $C=\dfrac nV=\dfrac{0{,}1}{0{,}25}=0{,}4$ mol/L.
? On prend $10$ mL d'une solution à $1$ mol/L et on ajoute de l'eau jusqu'à $100$ mL. Quelle est la nouvelle concentration ?
+ $0{,}1$ mol/L
- $10$ mol/L
- $0{,}01$ mol/L
- $1$ mol/L
= $C_iV_i=C_fV_f$, donc $C_f=\dfrac{1\times10}{100}=0{,}1$ mol/L.
? Quelle est la masse molaire du dioxyde de carbone $\mathrm{CO_2}$ ($\mathrm C$ : $12$ g/mol, $\mathrm O$ : $16$ g/mol) ?
+ $44$ g/mol
- $28$ g/mol
- $40$ g/mol
- $192$ g/mol
= Il y a un atome de carbone et deux d'oxygène : $12+2\times16=44$ g/mol.
? Quand on dilue une solution, qu'est-ce qui ne change pas ?
+ La quantité de soluté
- La concentration
- Le volume de la solution
- La quantité d'eau
= On ajoute seulement du solvant. Le volume augmente et la concentration baisse, mais la quantité de soluté reste la même.

# svt-seconde-photosynthese
? Où se déroule la photosynthèse dans la cellule végétale ?
+ Dans les chloroplastes
- Dans le noyau
- Dans la vacuole
- Dans la paroi
= Les chloroplastes contiennent la chlorophylle, qui capte la lumière.
? Quel gaz la plante rejette-t-elle grâce à la photosynthèse ?
+ Le dioxygène
- Le dioxyde de carbone
- Le diazote
- La vapeur d'eau seulement
= La plante prend du $\mathrm{CO_2}$ et rejette du $\mathrm{O_2}$.
? Une partie de feuille devient bleu-violet avec l'eau iodée. Qu'est-ce que cela montre ?
+ Elle contient de l'amidon
- Elle contient de la chlorophylle
- Elle contient du dioxygène
- Elle contient des sels minéraux
= L'eau iodée colore l'amidon en bleu-violet. L'amidon est la forme de réserve du glucose.
? Par où le dioxyde de carbone entre-t-il surtout dans la plante ?
+ Par les stomates
- Par les racines
- Par les fleurs
- Par les graines
= Les stomates sont de petites ouvertures des feuilles. Les racines absorbent l'eau et les sels minéraux.
? Quand une plante verte respire-t-elle ?
+ Le jour et la nuit
- La nuit seulement
- Le jour seulement
- Jamais, elle fait la photosynthèse
= La respiration ne s'arrête jamais. À la lumière, la photosynthèse est en général plus forte et la masque.

# svt-seconde-ecosysteme
? Qu'est-ce que la biocénose ?
+ L'ensemble des êtres vivants d'un milieu
- Le milieu de vie : sol, eau, climat
- L'ensemble des végétaux seulement
- Le milieu et ses êtres vivants réunis
= La biocénose regroupe tous les êtres vivants du milieu. Le biotope est le milieu de vie, et les deux forment l'écosystème.
? Dans la chaîne herbe → criquet → oiseau, quel est le rôle du criquet ?
+ Consommateur du 1er ordre
- Producteur
- Consommateur du 2e ordre
- Décomposeur
= Le criquet mange un producteur, l'herbe : c'est un herbivore, donc un consommateur du 1er ordre.
? Que signifie la flèche dans une chaîne alimentaire ?
+ « est mangé par »
- « mange »
- « est plus petit que »
- « vit avec »
= Herbe → criquet se lit « l'herbe est mangée par le criquet ». La flèche suit le trajet de la matière.
? Quel est le rôle des décomposeurs ?
+ Transformer la matière organique en matière minérale
- Fabriquer de la matière organique avec la lumière
- Manger les herbivores
- Produire de l'énergie pour les plantes
= Les bactéries et les champignons rendent au sol des éléments minéraux, que les plantes réutilisent.
? Que devient l'énergie d'un niveau trophique au suivant ?
+ Elle se perd en grande partie, surtout en chaleur
- Elle est entièrement recyclée
- Elle augmente à chaque niveau
- Elle se transmet sans aucune perte
= La matière est recyclée, mais l'énergie se perd en grande partie à chaque niveau.

# francais-seconde-figures-de-style
? Quelle figure reconnais-tu dans « Ses yeux brillent comme des étoiles » ?
+ Une comparaison
- Une métaphore
- Une litote
- Une antithèse
= Deux éléments sont rapprochés avec l'outil « comme ». Sans cet outil, ce serait une métaphore.
? Quelle figure reconnais-tu dans « une obscure clarté » ?
+ Un oxymore
- Une hyperbole
- Une anaphore
- Un euphémisme
= Deux mots de sens contraire sont placés côte à côte : « obscure » et « clarté ».
? Quelle figure reconnais-tu dans « Je t'ai attendu mille ans » ?
+ Une hyperbole
- Une litote
- Une métonymie
- Une personnification
= C'est une exagération : elle insiste sur la longueur de l'attente.
? « Le vent murmurait à mon oreille. » Quelle figure domine ?
+ Une personnification
- Une comparaison
- Une métonymie
- Un euphémisme
= Murmurer est un comportement humain, ici prêté au vent.
? Dans une analyse, que faut-il faire après avoir cité le passage et nommé la figure ?
+ Expliquer son effet
- Citer une autre figure
- Donner la définition du dictionnaire
- Passer au passage suivant
= Nommer la figure sans expliquer ce qu'elle fait voir ou ressentir ne rapporte presque rien.

# histoire-seconde-ghana-mali-songhai
? Quelle bataille, vers 1235, est liée à Soundiata Keïta ?
+ Kirina
- Tondibi
- Adoua
- Gao
= La bataille de Kirina marque la naissance de l'empire du Mali. Tondibi est la défaite des Songhaï, en 1591.
? Quel souverain du Mali fait un célèbre pèlerinage à La Mecque en 1324 ?
+ Mansa Moussa
- Askia Mohamed
- Sonni Ali Ber
- Soundiata Keïta
= Mansa Moussa est un empereur du Mali. Askia Mohamed et Sonni Ali Ber ont dirigé l'empire songhaï.
? Quelle était la capitale de l'empire songhaï ?
+ Gao
- Koumbi Saleh
- Tombouctou
- Niani
= Gao était la capitale. Tombouctou était un grand centre du savoir, et Koumbi Saleh la capitale du Ghana.
? Où se trouvait l'empire médiéval du Ghana ?
+ Entre la Mauritanie et le Mali actuels
- Dans le Ghana d'aujourd'hui
- Dans le Sénégal actuel uniquement
- Autour du lac Tchad
= L'État actuel du Ghana a repris ce nom, mais l'empire se trouvait plus au nord-ouest.
? Pourquoi les Marocains battent-ils les Songhaï à Tondibi en 1591 ?
+ Ils ont des armes à feu
- Les Songhaï refusent de combattre
- Ils sont aidés par l'empire du Ghana
- Les Songhaï n'ont pas d'armée
= Les armes à feu donnent l'avantage aux Marocains. À cette date, l'empire du Ghana n'existe plus.

# histoire-seconde-traite-atlantique
? Dans le commerce triangulaire, que transportent les navires d'Amérique vers l'Europe ?
+ Du sucre, du coton, du tabac et du café
- Des captifs africains
- Des armes, des tissus et de l'alcool
- De l'or et du sel
= Les produits des plantations partent vers l'Europe. Les armes et les tissus vont d'Europe en Afrique.
? Qu'appelle-t-on le « passage du milieu » ?
+ La traversée de l'Atlantique par les captifs
- La route des caravanes dans le Sahara
- Le retour des navires en Europe
- Le trajet des captifs jusqu'à la côte
= C'est le trajet de l'Afrique vers l'Amérique, dans des conditions inhumaines.
? Quelle est la principale cause de la traite atlantique ?
+ Le besoin de main-d'œuvre dans les plantations et les mines
- Le manque de population en Europe
- La recherche de nouveaux ports africains
- Le désir de peupler l'Afrique
= Les colonies d'Amérique demandaient beaucoup de travailleurs pour les plantations et les mines.
? En quelle année la France abolit-elle définitivement l'esclavage dans ses colonies ?
+ 1848
- 1804
- 1807
- 1885
= 1804 est l'indépendance d'Haïti et 1807 l'interdiction de la traite par le Royaume-Uni.
? Quelle est la différence entre l'abolition de la traite et celle de l'esclavage ?
+ La première interdit le commerce, la seconde la condition d'esclave
- La première libère tous les esclaves, la seconde interdit le commerce
- Ce sont deux mots pour la même chose
- La première concerne l'Afrique, la seconde l'Europe
= La traite est le commerce des captifs. L'esclavage est la condition des personnes : il a continué après l'interdiction de la traite.

# geographie-seconde-mouvements-terre-climats
? Qu'est-ce qui explique le jour et la nuit ?
+ La rotation de la Terre sur elle-même
- La révolution de la Terre autour du Soleil
- Le mouvement du Soleil autour de la Terre
- L'inclinaison de l'axe de la Terre
= La Terre tourne sur elle-même en environ 24 heures : chaque lieu passe de la lumière à l'ombre.
? Pourquoi y a-t-il des saisons ?
+ À cause de l'inclinaison de l'axe, pendant la révolution
- Parce que la Terre s'éloigne du Soleil en hiver
- À cause de la rotation de la Terre en 24 heures
- Parce que le Soleil chauffe moins en hiver
= La distance au Soleil n'est pas la cause. C'est l'inclinaison de l'axe qui change l'éclairement au cours de l'année.
? Il est $12$ h à Dakar. Quelle heure est-il dans un pays situé deux fuseaux à l'ouest ?
+ $10$ h
- $14$ h
- $12$ h
- $9$ h
= Vers l'ouest, on retire une heure par fuseau : $12-2=10$ h.
? Dans l'hémisphère nord, que se passe-t-il vers le 21 juin ?
+ C'est le jour le plus long de l'année
- C'est le jour le plus court de l'année
- Le jour et la nuit ont la même durée
- C'est l'équinoxe de printemps
= C'est le solstice de juin. Le jour le plus court est vers le 21 décembre.
? Quel vent apporte les pluies de l'hivernage au Sénégal ?
+ La mousson
- L'alizé
- Le vent polaire
- La brise de terre
= La mousson apporte l'humidité et les pluies. L'alizé domine en saison sèche.

# anglais-seconde-tenses
? Complete: "She … to school every day."
+ walks
- walk
- walking
- is walking
= « Every day » indique une habitude : present simple, avec un -s à la 3e personne du singulier.
? Complete: "They … Gorée last week."
+ visited
- have visited
- visit
- are visiting
= « Last week » est un moment passé et terminé : past simple.
? Complete: "I have lived in Dakar … 2018."
+ since
- for
- ago
- during
= « Since » s'emploie avec un point de départ. « For » s'emploie avec une durée.
? Which sentence is correct?
+ She didn't go.
- She didn't went.
- She didn't goes.
- She doesn't went.
= Après « didn't », le verbe reste à la base verbale : « go ».
? Complete: "Be quiet! The baby …"
+ is sleeping
- sleeps
- slept
- has slept
= L'action se passe en ce moment : present continuous, be + verbe en -ing.

# physique-premiere-travail-energie-cinetique
? On tire une caisse avec une force de $50$ N, dans le sens du déplacement, sur $4$ m. Quel est le travail de cette force ?
+ $200$ J
- $12{,}5$ J
- $54$ J
- $0$ J
= La force et le déplacement ont le même sens, donc $\cos\alpha=1$ et $W=F\times AB=50\times4=200$ J.
? Une voiture roule à $72$ km/h. Quelle est sa vitesse en m/s ?
+ $20$ m/s
- $259{,}2$ m/s
- $7{,}2$ m/s
- $36$ m/s
= On divise par $3{,}6$ : $\dfrac{72}{3{,}6}=20$ m/s.
? Quelle est l'énergie cinétique d'un objet de $2$ kg qui avance à $3$ m/s ?
+ $9$ J
- $18$ J
- $6$ J
- $3$ J
= $E_c=\dfrac12mv^2=\dfrac12\times2\times3^2=9$ J. N'oublie ni le $\dfrac12$, ni le carré.
? Quel est le travail d'une force perpendiculaire au déplacement ?
+ Il est nul
- Il est moteur
- Il est résistant
- Il est maximal
= $\cos90°=0$, donc $W=0$. C'est le cas du poids sur une route horizontale.
? Un moteur fournit un travail de $6000$ J en $2$ minutes. Quelle est sa puissance moyenne ?
+ $50$ W
- $3000$ W
- $12\,000$ W
- $100$ W
= $2$ min $=120$ s, donc $P=\dfrac W{\Delta t}=\dfrac{6000}{120}=50$ W.

# physique-premiere-energie-mecanique
? Un livre de $2$ kg est posé à $3$ m du sol, pris comme origine ($g=10$ N/kg). Quelle est son énergie potentielle de pesanteur ?
+ $60$ J
- $6$ J
- $90$ J
- $30$ J
= $E_{pp}=mgz=2\times10\times3=60$ J.
? Une balle tombe sans frottements. Que se passe-t-il pendant la chute ?
+ L'énergie potentielle se transforme en énergie cinétique
- L'énergie mécanique augmente
- L'énergie cinétique reste constante
- L'énergie mécanique devient nulle au sol
= Sans frottements, $E_m$ se conserve : $E_{pp}$ diminue et $E_c$ augmente d'autant.
? Une pierre est lâchée sans vitesse de $20$ m de haut ($g=10$ N/kg, sans frottements). Quelle est sa vitesse au sol ?
+ $20$ m/s
- $400$ m/s
- $200$ m/s
- $14$ m/s
= $v=\sqrt{2gh}=\sqrt{2\times10\times20}=\sqrt{400}=20$ m/s.
? Quand il y a des frottements, que devient l'énergie mécanique perdue ?
+ Elle devient surtout de la chaleur
- Elle disparaît complètement
- Elle devient de l'énergie potentielle
- Elle augmente la masse de l'objet
= $\Delta E_m=W(\vec f)<0$ : l'énergie n'est pas détruite, elle est surtout transformée en chaleur.
? Un ressort de raideur $200$ N/m est comprimé de $0{,}1$ m. Quelle est son énergie potentielle élastique ?
+ $1$ J
- $2$ J
- $10$ J
- $20$ J
= $E_{pe}=\dfrac12kx^2=\dfrac12\times200\times0{,}1^2=100\times0{,}01=1$ J.

# chimie-premiere-hydrocarbures
? Quelle est la formule brute de l'alcane non cyclique qui a 3 atomes de carbone ?
+ $\mathrm{C_3H_8}$
- $\mathrm{C_3H_6}$
- $\mathrm{C_3H_4}$
- $\mathrm{C_3H_9}$
= La formule générale est $\mathrm{C}_n\mathrm{H}_{2n+2}$. Pour $n=3$ : $2\times3+2=8$.
? Quelle liaison caractérise un alcène ?
+ Une double liaison C=C
- Une triple liaison C≡C
- Seulement des liaisons simples
- Une liaison entre C et O
= Les alcènes ont une double liaison. Les alcynes ont une triple liaison, et les alcanes n'ont que des liaisons simples.
? Que produit la combustion complète d'un hydrocarbure ?
+ Du dioxyde de carbone et de l'eau
- Du carbone et du dihydrogène
- Du monoxyde de carbone et de l'eau
- Du dioxygène et de l'eau
= La combustion complète donne $\mathrm{CO_2}$ et $\mathrm{H_2O}$.
? Que se passe-t-il entre un alcane et le dichlore, à la lumière ?
+ Une substitution
- Une addition
- Une polymérisation
- Une hydrolyse
= Un atome de chlore remplace un atome d'hydrogène. Un alcane n'a pas de liaison multiple, donc il n'y a pas d'addition.
? Quelle est la masse molaire du propane $\mathrm{C_3H_8}$ ($\mathrm C$ : $12$ g/mol, $\mathrm H$ : $1$ g/mol) ?
+ $44$ g/mol
- $36$ g/mol
- $20$ g/mol
- $11$ g/mol
= $M=3\times12+8\times1=44$ g/mol.

# chimie-premiere-oxydoreduction
? Qu'est-ce qu'une oxydation ?
+ Une perte d'électrons
- Un gain d'électrons
- Une perte de protons
- Un gain de neutrons
= L'oxydation est une perte d'électrons. La réduction est un gain d'électrons.
? Que fait l'oxydant au cours de la réaction ?
+ Il gagne des électrons
- Il perd des électrons
- Il ne change pas
- Il cède un proton
= L'oxydant gagne des électrons : il est réduit. C'est le réducteur qui en perd.
? Dans la réaction $\mathrm{Zn+Cu^{2+}\rightarrow Zn^{2+}+Cu}$, quel est le réducteur ?
+ $\mathrm{Zn}$
- $\mathrm{Cu^{2+}}$
- $\mathrm{Zn^{2+}}$
- $\mathrm{Cu}$
= Le zinc perd deux électrons et devient $\mathrm{Zn^{2+}}$ : c'est le réducteur. $\mathrm{Cu^{2+}}$ est l'oxydant.
? Dans $\mathrm{MnO_4^-+8\,H^++}\,n\,\mathrm{e^-\rightarrow Mn^{2+}+4\,H_2O}$, combien vaut $n$ ?
+ $5$
- $7$
- $2$
- $8$
= À droite, la charge est $+2$. À gauche, $-1+8-n$ doit aussi valoir $2$, donc $n=5$.
? En milieu acide, avec quoi équilibre-t-on l'élément oxygène ?
+ Des molécules $\mathrm{H_2O}$
- Des ions $\mathrm{H^+}$
- Des électrons
- Des ions $\mathrm{OH^-}$
= On ajoute $\mathrm{H_2O}$ pour l'oxygène, puis $\mathrm{H^+}$ pour l'hydrogène, et enfin des électrons pour les charges.

# svt-premiere-mitose
? À quel moment l'ADN est-il répliqué ?
+ Pendant la phase S de l'interphase
- Pendant la prophase
- Pendant la métaphase
- Pendant la télophase
= La réplication a lieu avant la mitose. Chaque chromosome a alors deux chromatides.
? Que se passe-t-il à la métaphase ?
+ Les chromosomes s'alignent sur la plaque équatoriale
- Les chromatides migrent vers les pôles
- L'enveloppe nucléaire disparaît
- Deux noyaux se reforment
= L'alignement au centre de la cellule caractérise la métaphase. La migration des chromatides, c'est l'anaphase.
? Qu'est-ce qui se sépare à l'anaphase de la mitose ?
+ Les chromatides de chaque chromosome
- Les chromosomes homologues
- Les deux brins de l'ADN
- Les centrosomes et le noyau
= En mitose, ce sont les chromatides qui se séparent, pas les chromosomes homologues.
? Une cellule a $24$ chromosomes. Après une mitose, combien en a chaque cellule fille ?
+ $24$
- $12$
- $48$
- $6$
= La mitose conserve le nombre de chromosomes. Seul le nombre de chromatides par chromosome change.
? Comment le cytoplasme d'une cellule végétale se partage-t-il ?
+ Une nouvelle paroi se forme
- La cellule s'étrangle au milieu
- Le noyau coupe la cellule en deux
- Le cytoplasme ne se partage pas
= La paroi rigide empêche l'étranglement : une nouvelle paroi se construit au centre. L'étranglement concerne la cellule animale.

# svt-premiere-synthese-proteines
? Où a lieu la transcription dans une cellule humaine ?
+ Dans le noyau
- Dans les ribosomes
- À l'extérieur de la cellule
- Dans la membrane
= L'ARN messager est fabriqué dans le noyau. La traduction se fait ensuite dans le cytoplasme.
? Le brin transcrit est TAC AAA. Quel est l'ARN messager ?
+ AUG UUU
- ATG TTT
- UAC AAA
- AUG AAA
= L'ARNm est complémentaire du brin transcrit, avec U à la place de T : T→A, A→U, C→G.
? Combien de nucléotides forment un codon ?
+ $3$
- $2$
- $4$
- $20$
= Les ribosomes lisent l'ARNm par groupes de trois nucléotides.
? Quel codon arrête la traduction ?
+ UAA
- AUG
- CCU
- GAA
= UAA, UAG et UGA sont les codons stop. AUG est le codon d'initiation.
? Que veut dire « le code génétique est redondant » ?
+ Plusieurs codons peuvent donner le même acide aminé
- Un codon peut donner plusieurs acides aminés
- Chaque gène est présent deux fois
- L'ARN messager est lu deux fois
= Par exemple, plusieurs codons différents codent la proline. Mais un codon ne désigne qu'un seul acide aminé.

# francais-premiere-courants-litteraires
? Quel courant défend « l'art pour l'art » et la forme parfaite ?
+ Le Parnasse
- Le romantisme
- Le naturalisme
- Le réalisme
= Gautier, Leconte de Lisle et Heredia cherchent la beauté pure et refusent les confidences.
? À quel courant rattache-t-on Zola ?
+ Le naturalisme
- Le symbolisme
- Le romantisme
- Le Parnasse
= Zola s'inspire de la méthode scientifique et montre le poids du milieu et de l'hérédité.
? Quel est le but du réalisme ?
+ Peindre la société telle qu'elle est
- Suggérer par la musique des vers
- Exprimer le « mal du siècle »
- Refuser toute description
= Balzac, Stendhal et Flaubert observent la société de leur temps.
? Quel auteur annonce le symbolisme avec *Les Fleurs du mal* ?
+ Baudelaire
- Lamartine
- Flaubert
- Vigny
= Le recueil paraît en 1857. Baudelaire est à la charnière de plusieurs courants.
? Un poème parle de solitude, de nature et de sentiments personnels. De quel courant est-il le plus proche ?
+ Le romantisme
- Le Parnasse
- Le naturalisme
- Le réalisme
= L'expression du « moi » et le rôle de la nature sont des marques du romantisme. Il faut ensuite le prouver avec une citation.

# francais-premiere-negritude
? Qui sont les trois fondateurs de la négritude ?
+ Césaire, Senghor et Damas
- Césaire, Senghor et Soyinka
- Senghor, Damas et David Diop
- Césaire, Damas et Zola
= Ces trois étudiants se rencontrent à Paris dans les années 1930.
? Qui a écrit *Cahier d'un retour au pays natal* ?
+ Aimé Césaire
- Léopold Sédar Senghor
- Léon-Gontran Damas
- David Diop
= L'œuvre paraît en 1939. Senghor a écrit *Chants d'ombre*, Damas *Pigments* et David Diop *Coups de pilon*.
? Comment Senghor définit-il la négritude ?
+ L'ensemble des valeurs culturelles du monde noir
- Le refus de toute culture étrangère
- Un parti politique africain
- Un style de musique né à Harlem
= Senghor insiste sur les valeurs culturelles et sur le dialogue des cultures.
? Quel mouvement américain a influencé la négritude ?
+ La Renaissance de Harlem
- Le surréalisme
- Le Parnasse
- Le naturalisme
= La Renaissance de Harlem met en valeur la culture noire aux États-Unis.
? Que reproche Wole Soyinka avec l'image du tigre qui « ne proclame pas sa tigritude » ?
+ De parler au lieu d'agir
- D'oublier l'Afrique
- D'être trop violent
- D'écrire en vers
= Pour lui, le tigre bondit sur sa proie : il faut agir plutôt que proclamer son identité.

# histoire-premiere-imperialisme-berlin
? Qui convoque la conférence de Berlin en 1884 ?
+ Bismarck
- Napoléon III
- Ménélik II
- Jules Ferry
= Le chancelier allemand Bismarck réunit 14 puissances, sans aucun représentant africain.
? D'après la conférence, que doit faire une puissance pour revendiquer une côte ?
+ L'occuper réellement et prévenir les autres puissances
- L'acheter aux autres puissances
- Obtenir le vote des habitants
- Être la première à la dessiner sur une carte
= Cette règle pousse chaque puissance à occuper vite le terrain : elle accélère la conquête.
? Quelle bataille est une victoire africaine contre l'Italie en 1896 ?
+ Adoua
- Kirina
- Tondibi
- Thiaroye
= Ménélik II, empereur d'Éthiopie, bat l'armée italienne à Adoua.
? Quels pays africains restent indépendants en 1914 ?
+ L'Éthiopie et le Liberia
- Le Sénégal et le Mali
- L'Égypte et le Maroc
- Le Dahomey et le Cayor
= Tous les autres territoires sont alors dominés par des puissances européennes.
? Quel type de résistance Cheikh Ahmadou Bamba incarne-t-il ?
+ Une résistance pacifique
- Une guerre de longue durée
- Une alliance avec l'Italie
- Une résistance menée depuis l'Europe
= Sa résistance est religieuse et culturelle. Lat Dior et Samory Touré ont mené des résistances armées.

# geographie-premiere-population-mondiale
? Un pays de $10$ millions d'habitants compte $300\,000$ naissances dans l'année. Quel est son taux de natalité ?
+ $30$ ‰
- $3$ ‰
- $300$ ‰
- $33$ ‰
= $TN=\dfrac{300\,000}{10\,000\,000}\times1000=30$ ‰.
? Un pays a un TN de $40$ ‰ et un TM de $10$ ‰. Quel est son accroissement naturel ?
+ $3\,\%$
- $30\,\%$
- $5\,\%$
- $0{,}3\,\%$
= $40-10=30$ ‰. On divise par $10$ pour passer en pour cent : $3\,\%$.
? Une région de $2000$ km² a $500\,000$ habitants. Quelle est sa densité ?
+ $250$ hab./km²
- $4$ hab./km²
- $2500$ hab./km²
- $25$ hab./km²
= Densité $=\dfrac{500\,000}{2000}=250$ habitants par km².
? Que se passe-t-il au début de la transition démographique ?
+ La mortalité baisse et la population augmente vite
- La natalité baisse et la population diminue
- La natalité et la mortalité sont déjà faibles
- La mortalité augmente fortement
= La mortalité baisse la première. La natalité reste forte, donc l'écart se creuse. La natalité baisse ensuite.
? Lequel de ces espaces est un grand foyer de population ?
+ L'Asie du Sud
- Le Sahara
- L'Antarctique
- La haute montagne de l'Himalaya
= Les grands foyers sont l'Asie de l'Est, l'Asie du Sud et l'Europe. Les déserts, les pôles et les hautes montagnes sont peu peuplés.

# anglais-premiere-passive-reported-speech
? Put into the passive: "They built this bridge in 1990."
+ This bridge was built in 1990.
- This bridge is built in 1990.
- This bridge has been built in 1990.
- This bridge was build in 1990.
= Past simple à la voix passive : was / were + participe passé. Le participe de « build » est « built ».
? Put into the passive: "They grow rice here."
+ Rice is grown here.
- Rice was grown here.
- Rice is growing here.
- Rice grows here.
= Present simple à la voix passive : is / are + participe passé (« grown »).
? Awa said: "I am tired." → Awa said that she … tired.
+ was
- am
- were
- will be
= Le verbe « said » est au passé, donc « am » recule d'un temps : « was ».
? Moussa said: "I will come tomorrow." → Moussa said that he …
+ would come the next day
- comes the next day
- would come yesterday
- came that day
= « Will » devient « would », et « tomorrow » devient « the next day ».
? "Where do you live?" → He asked me …
+ where I lived
- where did I live
- where do I live
- where I live did
= Dans une question rapportée, l'ordre est sujet + verbe, sans « do » ni « did ».

# physique-terminale-newton-projectile
? Un solide de $5$ kg subit des forces extérieures dont la somme vaut $20$ N. Quelle est son accélération ?
+ $4$ m/s²
- $100$ m/s²
- $0{,}25$ m/s²
- $15$ m/s²
= $\sum\vec F_{ext}=m\,\vec a_G$, donc $a=\dfrac{20}{5}=4$ m/s².
? Dans un mouvement circulaire uniforme, comment est dirigée l'accélération ?
+ Vers le centre du cercle
- Dans le sens du mouvement
- Vers l'extérieur du cercle
- Elle est nulle
= La valeur de la vitesse est constante, mais sa direction change. L'accélération vaut $\dfrac{v^2}{R}$ et pointe vers le centre.
? On tire du sol avec $v_0=20$ m/s et $\alpha=45°$ ($g=10$ m/s², sans frottements). Quelle est la portée ?
+ $40$ m
- $20$ m
- $4$ m
- $28$ m
= $\dfrac{v_0^2\sin2\alpha}{g}=\dfrac{400\times\sin90°}{10}=40$ m.
? Sans frottements, quelle est l'accélération horizontale d'un projectile après le lancer ?
+ Elle est nulle
- Elle vaut $g$
- Elle vaut $v_0\cos\alpha$
- Elle augmente avec le temps
= La seule force est le poids, qui est vertical. La vitesse horizontale reste donc égale à $v_0\cos\alpha$.
? Une voiture prend un virage de rayon $50$ m à $10$ m/s constants. Quelle est son accélération ?
+ $2$ m/s²
- $0$ m/s²
- $0{,}2$ m/s²
- $5$ m/s²
= $a=\dfrac{v^2}R=\dfrac{10^2}{50}=2$ m/s². Elle n'est pas nulle, même si la vitesse garde la même valeur.

# physique-terminale-dipole-rc
? On associe $R=2000\ \Omega$ et $C=10^{-3}$ F. Quelle est la constante de temps ?
+ $2$ s
- $0{,}5$ s
- $2000$ s
- $20$ s
= $\tau=RC=2000\times10^{-3}=2$ s.
? Un condensateur se charge sous $10$ V. Quelle est environ sa tension à $t=\tau$ ?
+ $6{,}3$ V
- $3{,}7$ V
- $5$ V
- $10$ V
= À $t=\tau$, la charge atteint $63\,\%$ de $E_0$. C'est pendant la décharge qu'il reste $37\,\%$.
? Quelle grandeur ne peut pas faire de saut dans un circuit $(R,C)$ ?
+ La tension aux bornes du condensateur
- L'intensité du courant
- La tension aux bornes de la résistance
- Aucune : toutes peuvent faire un saut
= La tension $u_C$ est continue. L'intensité, et donc la tension de la résistance, peuvent faire un saut.
? Un condensateur de $10^{-4}$ F est chargé sous $10$ V. Quelle énergie stocke-t-il ?
+ $5\times10^{-3}$ J
- $10^{-2}$ J
- $10^{-3}$ J
- $5\times10^{-4}$ J
= $E=\dfrac12Cu_C^2=\dfrac12\times10^{-4}\times10^2=5\times10^{-3}$ J.
? Après combien de temps considère-t-on le condensateur comme chargé ?
+ $5\tau$
- $\tau$
- $2\tau$
- $\dfrac\tau2$
= À $5\tau$, la tension dépasse $99\,\%$ de $E_0$. À $\tau$, elle n'atteint que $63\,\%$.

# physique-terminale-radioactivite
? L'uranium 238 ($Z=92$) émet une particule $\alpha$. Quel noyau obtient-on ?
+ $A=234$ et $Z=90$
- $A=238$ et $Z=93$
- $A=234$ et $Z=92$
- $A=236$ et $Z=88$
= La particule $\alpha$ est un noyau $^4_2\mathrm{He}$. Il reste $238-4=234$ et $92-2=90$.
? Un échantillon a une période de $5$ jours. Quelle fraction des noyaux reste-t-il après $10$ jours ?
+ $\dfrac14$
- $\dfrac12$
- $0$
- $\dfrac18$
= $10=2\times5$ : deux périodes se sont écoulées, donc il reste $\dfrac1{2^2}=\dfrac14$.
? Quelle particule est émise dans une désintégration $\beta^-$ ?
+ Un électron
- Un positon
- Un noyau d'hélium
- Un proton
= $\beta^-$ correspond à un électron, et $\beta^+$ à un positon.
? Que se passe-t-il dans une fusion nucléaire ?
+ Deux noyaux légers s'unissent
- Un noyau lourd se casse
- Un noyau perd un électron de son nuage
- Un noyau émet seulement un rayonnement $\gamma$
= La fusion unit deux noyaux légers. La fission casse un noyau lourd. Les deux libèrent de l'énergie.
? Quelle est la relation entre la période $T$ et la constante $\lambda$ ?
+ $T=\dfrac{\ln2}{\lambda}$
- $T=\lambda\ln2$
- $T=\dfrac{\lambda}{\ln2}$
- $T=\dfrac1{2\lambda}$
= Il reste la moitié des noyaux quand $e^{-\lambda T}=\dfrac12$, donc $\lambda T=\ln2$.

# chimie-terminale-acides-bases-ph
? Quel est le pH d'une solution d'acide fort (monoacide) à $10^{-3}$ mol/L ?
+ $3$
- $-3$
- $11$
- $0{,}001$
= $pH=-\log C=-\log10^{-3}=3$.
? Quel est le pH d'une solution de soude à $10^{-2}$ mol/L, à $25\,°C$ ?
+ $12$
- $2$
- $16$
- $7$
= La soude est une base forte : $pH=14+\log C=14-2=12$.
? Selon la définition, que fait un acide ?
+ Il cède un proton $\mathrm{H^+}$
- Il capte un proton $\mathrm{H^+}$
- Il cède un électron
- Il capte un ion $\mathrm{Na^+}$
= L'acide cède un proton, la base en capte un. L'échange d'électrons concerne l'oxydoréduction.
? On dose un acide faible par une base forte. Comment est le pH à l'équivalence ?
+ Supérieur à $7$
- Égal à $7$
- Inférieur à $7$
- Égal au $pK_a$
= La solution contient alors la base conjuguée : elle est basique. Le pH vaut $pK_a$ à la **demi**-équivalence.
? On dose $10$ mL d'un monoacide avec une base à $0{,}1$ mol/L (monobase). L'équivalence est à $20$ mL. Quelle est la concentration de l'acide ?
+ $0{,}2$ mol/L
- $0{,}05$ mol/L
- $2$ mol/L
- $0{,}1$ mol/L
= $C_aV_a=C_bV_b$, donc $C_a=\dfrac{0{,}1\times20}{10}=0{,}2$ mol/L.

# chimie-terminale-alcools-esters
? Que donne l'oxydation ménagée d'un alcool secondaire ?
+ Une cétone
- Un aldéhyde
- Un acide carboxylique
- Rien, il ne réagit pas
= Un alcool primaire donne un aldéhyde, puis un acide. Un alcool tertiaire ne subit pas d'oxydation ménagée.
? Un produit réagit avec la DNPH, mais pas avec la liqueur de Fehling. De quelle famille est-il ?
+ Une cétone
- Un aldéhyde
- Un alcool tertiaire
- Un ester
= La DNPH réagit avec les aldéhydes et les cétones. La liqueur de Fehling ne réagit qu'avec les aldéhydes.
? Quel est l'effet d'un catalyseur sur l'estérification ?
+ Il l'accélère sans changer la limite
- Il augmente la quantité finale d'ester
- Il rend la réaction totale
- Il ralentit la réaction inverse
= Le catalyseur permet d'atteindre plus vite le même équilibre.
? On mélange $2$ mol d'acide éthanoïque et $2$ mol d'éthanol. Combien obtient-on environ d'ester à l'équilibre ?
+ $1{,}34$ mol
- $2$ mol
- $0{,}67$ mol
- $1$ mol
= L'éthanol est un alcool primaire : le rendement est d'environ $67\,\%$. Donc $2\times0{,}67=1{,}34$ mol.
? Comment est la réaction de saponification ?
+ Lente et totale
- Lente et limitée
- Rapide et limitée
- Impossible avec la soude
= Un ester et la soude donnent un savon et un alcool. Contrairement à l'hydrolyse, la réaction est totale.

# svt-terminale-regulation-glycemie
? Quelles cellules sécrètent l'insuline ?
+ Les cellules bêta des îlots de Langerhans
- Les cellules alpha des îlots de Langerhans
- Les cellules du foie
- Les cellules musculaires
= Les cellules bêta sécrètent l'insuline, les cellules alpha le glucagon.
? Que se passe-t-il après un repas riche en glucides ?
+ L'insuline augmente et la glycémie redescend
- Le glucagon augmente et la glycémie redescend
- L'insuline diminue et la glycémie monte encore
- Le foie libère plus de glucose
= L'insuline favorise le stockage du glucose en glycogène et son entrée dans les cellules.
? Quel organe libère du glucose dans le sang à partir du glycogène ?
+ Le foie
- Le muscle
- Le pancréas
- L'estomac
= Le muscle a aussi du glycogène, mais il le garde pour son propre usage.
? Quelle est l'origine du diabète de type 1 ?
+ La destruction des cellules bêta
- Une mauvaise réponse des organes à l'insuline
- Un excès d'insuline
- La destruction des cellules alpha
= L'insuline manque, d'où un traitement par injections. Dans le type 2, les organes répondent mal à l'insuline.
? Pourquoi parle-t-on de rétrocontrôle négatif ?
+ La réponse s'oppose à la variation de départ
- La réponse amplifie la variation de départ
- La glycémie devient négative
- Le système nerveux bloque le pancréas
= Si la glycémie monte, la réponse la fait baisser, et inversement.

# svt-terminale-immunologie
? Quelles cellules produisent les anticorps ?
+ Les plasmocytes
- Les lymphocytes T8
- Les phagocytes
- Les globules rouges
= Les lymphocytes B activés deviennent des plasmocytes, qui produisent les anticorps.
? Quelle cellule le VIH infecte-t-il surtout ?
+ Le lymphocyte T4
- Le lymphocyte B
- Le globule rouge
- Le plasmocyte
= Les T4 coordonnent la réponse immunitaire. Quand ils s'effondrent, toute la défense est affaiblie.
? Que contient un vaccin ?
+ Un antigène rendu inoffensif
- Des anticorps déjà prêts
- Des antibiotiques
- Des lymphocytes T8
= Le vaccin déclenche une réponse avec mémoire. Le sérum contient des anticorps déjà prêts.
? Lequel de ces éléments fait partie de l'immunité innée ?
+ La phagocytose
- La production d'anticorps
- La mémoire immunitaire
- L'action des T8 cytotoxiques
= L'immunité innée est rapide et non spécifique : peau, muqueuses, inflammation, phagocytose.
? Que signifie « être séropositif » au VIH ?
+ Avoir des anticorps contre le VIH
- Être au stade SIDA
- Être protégé contre le VIH
- Ne plus avoir de lymphocytes
= On peut être séropositif sans être au stade SIDA, qui correspond à l'effondrement des T4.

# svt-terminale-heredite-humaine
? Deux parents AS attendent un enfant. Quel est le risque qu'il soit SS ?
+ $\dfrac14$
- $\dfrac12$
- $\dfrac34$
- $0$
= Le tableau donne AA, AS, AS et SS : un cas sur quatre est SS.
? Comment appelle-t-on une personne qui a deux allèles différents d'un gène ?
+ Hétérozygote
- Homozygote
- Récessive
- Autosomique
= Homozygote veut dire que les deux allèles sont identiques.
? Deux parents sains ont un enfant atteint d'une maladie génétique héréditaire. Que peut-on dire de l'allèle de la maladie ?
+ Il est récessif
- Il est dominant
- Il est forcément sur le chromosome X
- Il est forcément sur le chromosome Y
= Les parents portent l'allèle sans être malades : il est donc masqué par l'allèle normal.
? Un parent AS et un parent SS attendent un enfant. Quel est le risque qu'il soit malade (SS) ?
+ $\dfrac12$
- $\dfrac14$
- $1$
- $0$
= Le parent SS donne toujours S. L'autre donne A ou S, avec une chance sur deux.
? Un couple AS × AS a déjà un enfant malade. Quel est le risque pour le prochain ?
+ Toujours $\dfrac14$
- $0$, car un enfant est déjà malade
- $\dfrac12$, car le risque double
- $1$
= Le risque est le même à chaque grossesse : le premier enfant ne change rien pour le suivant.

# philo-terminale-reflexion-philosophique
? Que signifie le mot « philosophie » en grec ?
+ L'amour de la sagesse
- La science de la nature
- L'art de parler
- L'étude des dieux
= Le mot vient de *philo-sophia*. Le philosophe cherche la sagesse, il ne prétend pas la posséder.
? Comment appelle-t-on la méthode de Socrate, qui fait naître les idées par le dialogue ?
+ La maïeutique
- Le doute méthodique
- L'ethnophilosophie
- La révélation
= Socrate interroge son interlocuteur pour qu'il trouve lui-même. Le doute méthodique est de Descartes.
? Sur quoi la religion se fonde-t-elle d'abord ?
+ La foi et la révélation
- La preuve et l'expérience
- Le doute et la critique
- Le calcul
= La preuve et l'expérience caractérisent la science. La philosophie procède par l'argumentation.
? Qui a écrit *La Philosophie bantoue* en 1945 ?
+ Tempels
- Hountondji
- Towa
- Kant
= Pour Tempels, il existe une vision du monde africaine cohérente. Hountondji et Towa ont critiqué cette démarche.
? Que reprochent Hountondji et Towa à l'« ethnophilosophie » ?
+ De confondre croyance collective et réflexion critique personnelle
- De trop s'inspirer de la science
- De refuser les traditions africaines
- De ne parler que de la Grèce
= Pour eux, une philosophie suppose une réflexion critique et personnelle, pas seulement une croyance partagée.

# philo-terminale-conscience-inconscient-liberte
? Qui a écrit « Je pense, donc je suis » ?
+ Descartes
- Freud
- Spinoza
- Sartre
= Même si je doute de tout, je ne peux pas douter que je pense : la conscience est la première certitude.
? Chez Freud, que représente le surmoi ?
+ Les interdits
- Les pulsions
- Les souvenirs d'enfance seulement
- La raison scientifique
= Le ça représente les pulsions. Le moi cherche l'équilibre entre le ça, le surmoi et la réalité.
? Selon Spinoza, pourquoi les hommes se croient-ils libres ?
+ Ils ignorent les causes qui les déterminent
- Ils obéissent toujours à la loi
- Ils sont maîtres de leur inconscient
- Ils ont été créés sans besoins
= Nous connaissons nos actes, mais pas toujours ce qui nous pousse à agir.
? Que veut dire Sartre par « l'homme est condamné à être libre » ?
+ Il ne peut pas échapper au choix ni à sa responsabilité
- Il finit toujours en prison
- Tout est écrit d'avance
- Il ne peut agir que selon ses pulsions
= Même refuser de choisir est un choix. L'homme est donc responsable de ce qu'il fait.
? Quelle idée le fatalisme défend-il ?
+ Tout est écrit d'avance
- Tout a des causes que l'on peut étudier
- Chacun choisit librement sa vie
- La liberté, c'est obéir à sa propre loi
= Ne le confonds pas avec le déterminisme, pour qui tout a des causes que l'on peut chercher à connaître.

# philo-terminale-etat
? Quelle est la différence entre l'État et le gouvernement ?
+ L'État dure, le gouvernement change
- Le gouvernement dure, l'État change
- Il n'y a aucune différence
- L'État est une équipe de ministres
= L'État est une organisation durable. Le gouvernement le dirige pour un temps.
? Selon Hobbes, que serait la vie sans État ?
+ Une guerre de tous contre tous
- Une société parfaitement juste
- Un retour à une vie paisible
- Une démocratie directe
= C'est pourquoi les hommes échangent leur liberté contre la sécurité.
? Qui défend la séparation des pouvoirs pour que « le pouvoir arrête le pouvoir » ?
+ Montesquieu
- Marx
- Bakounine
- Hobbes
= Séparer les pouvoirs évite qu'une seule personne les possède tous et en abuse.
? Quelle critique Marx fait-il à l'État ?
+ Il sert la classe dominante
- Il est trop faible face aux citoyens
- Il exprime la volonté générale
- Il protège trop les ouvriers
= La volonté générale est une idée de Rousseau. Pour Marx, l'État est un instrument de domination.
? Que montre l'exemple de l'apartheid ?
+ Une loi peut être légale et injuste
- Une loi est toujours légitime
- Un État n'a pas besoin de lois
- La justice change chaque année
= L'apartheid était légal en Afrique du Sud, mais il n'était pas légitime : légal et légitime ne sont pas synonymes.

# francais-terminale-methode-bac
? Dans quel ordre écrit-on l'introduction d'une dissertation ?
+ Amener le sujet, le citer, poser la problématique, annoncer le plan
- Annoncer le plan, citer le sujet, poser la problématique, conclure
- Poser la problématique, donner son avis, citer le sujet
- Citer le sujet, répondre à la question, ouvrir
= On va du général au précis : le lecteur découvre le sujet, puis la question, puis le chemin.
? Que doit contenir un bon paragraphe de dissertation ?
+ Une idée, une explication, un exemple précis et un bilan
- Plusieurs idées sans exemple
- Une longue citation seule
- Un résumé de toute une œuvre
= Un paragraphe défend une seule idée, appuyée par un exemple avec l'auteur et l'œuvre.
? Dans un résumé de texte, que ne faut-il jamais faire ?
+ Donner son avis
- Reformuler avec ses mots
- Suivre l'ordre du texte
- Compter les mots
= Le résumé reste fidèle au texte. On n'écrit pas non plus « l'auteur dit que ».
? Dans un commentaire, que fait-on après avoir cité et nommé le procédé ?
+ On l'interprète
- On change de texte
- On recopie la strophe
- On donne la biographie de l'auteur
= Le procédé ne vaut que par son effet et par son sens dans le texte.
? Pour une épreuve de 4 heures, combien de temps garder pour la relecture ?
+ Environ 30 minutes
- Aucune, il faut écrire jusqu'au bout
- Environ 2 heures
- Une minute
= Par exemple : 1 h d'analyse et de plan, 2 h 30 de rédaction et 30 min de relecture.

# francais-terminale-surrealisme
? Qui publie le premier *Manifeste du surréalisme* en 1924 ?
+ André Breton
- Paul Éluard
- Guillaume Apollinaire
- Louis Aragon
= Le mot vient d'Apollinaire, en 1917, mais c'est Breton qui définit le mouvement.
? En quoi consiste l'écriture automatique ?
+ Écrire vite, sans se censurer
- Recopier un texte ancien
- Écrire avec des règles très strictes
- Écrire à la machine
= Le but est de laisser parler la pensée sans le contrôle de la raison.
? Quel penseur a influencé les surréalistes ?
+ Freud
- Hobbes
- Montesquieu
- Zola
= Les surréalistes s'intéressent au rêve et à l'inconscient, étudiés par Freud.
? « La terre est bleue comme une orange » : quel procédé surréaliste reconnais-tu ?
+ Une image qui rapproche deux réalités éloignées
- Un cadavre exquis
- Un récit de rêve
- Une description réaliste
= Ce vers d'Éluard surprend la raison : le bleu et l'orange semblent incompatibles.
? Comment Césaire utilise-t-il l'image surréaliste ?
+ Comme une arme contre le colonialisme
- Pour décrire fidèlement la nature
- Pour imiter le Parnasse
- Pour éviter tout sujet politique
= Chez Césaire, la liberté des images sert la révolte.

# histoire-terminale-guerre-froide
? Quelle alliance militaire les États-Unis et leurs alliés créent-ils en 1949 ?
+ L'OTAN
- Le pacte de Varsovie
- Le CAEM
- L'ONU
= Le pacte de Varsovie, créé en 1955, est l'alliance du bloc de l'Est. Le CAEM est une organisation économique.
? Quelle crise met le monde au bord de la guerre nucléaire en 1962 ?
+ La crise des missiles de Cuba
- Le blocus de Berlin
- La guerre de Corée
- L'invasion de l'Afghanistan
= Kennedy et Khrouchtchev trouvent un accord. Le « téléphone rouge » est créé en 1963.
? Que signifie « équilibre de la terreur » ?
+ L'arme nucléaire dissuade chacun d'attaquer
- Les deux camps ont le même nombre de soldats
- Les deux camps attaquent en même temps
- Un seul camp possède l'arme nucléaire
= Une attaque entraînerait la destruction des deux camps.
? Quand le mur de Berlin tombe-t-il ?
+ Le 9 novembre 1989
- En août 1961
- En décembre 1991
- En mars 1985
= Le mur est construit en 1961. Décembre 1991 est la fin de l'URSS.
? Quelle doctrine américaine date de 1947 ?
+ La doctrine Truman
- La doctrine Jdanov
- La perestroïka
- La glasnost
= Jdanov est la réponse soviétique, la même année. La perestroïka et la glasnost sont lancées par Gorbatchev.

# histoire-terminale-decolonisation-senegal
? Que se passe-t-il à Thiaroye le 1er décembre 1944 ?
+ Un massacre de tirailleurs
- La signature de l'indépendance
- La naissance de la Fédération du Mali
- La grève des cheminots
= Des tirailleurs africains, de retour de la guerre, sont tués par l'armée coloniale.
? Au référendum du 28 septembre 1958, quel territoire vote « non » ?
+ La Guinée
- Le Sénégal
- Le Soudan français
- La Côte d'Ivoire
= La Guinée devient aussitôt indépendante. Le Sénégal vote « oui » à la Communauté.
? Avec quel territoire le Sénégal forme-t-il la Fédération du Mali ?
+ Le Soudan français
- La Guinée
- La Mauritanie
- La Gambie
= Le Soudan français correspond au Mali actuel.
? Que commémore-t-on le 4 avril au Sénégal ?
+ La signature des accords de transfert, en 1960
- L'éclatement de la Fédération du Mali
- La loi-cadre Defferre
- L'élection de Senghor
= L'indépendance de la Fédération est proclamée le 20 juin 1960, et la Fédération éclate le 20 août.
? Quelle crise politique éclate en décembre 1962 ?
+ La crise entre Senghor et Mamadou Dia
- La crise entre Senghor et Lamine Guèye
- La guerre avec le Mali
- La grève du Dakar-Niger
= Elle est suivie par la mise en place d'un régime présidentiel, en 1963.

# geographie-terminale-senegal
? Comment les pluies varient-elles au Sénégal ?
+ Elles augmentent du nord vers le sud
- Elles augmentent du sud vers le nord
- Elles sont les mêmes partout
- Elles tombent surtout en saison sèche
= Le nord est sahélien et sec. La basse Casamance, au sud, est la plus arrosée.
? Quels barrages sont gérés dans le cadre de l'OMVS ?
+ Diama et Manantali
- Diamniadio et Guiers
- Saloum et Casamance
- Dakar et Thiès
= Diamniadio est un pôle urbain près de Dakar, et Guiers est un lac.
? Où la population est-elle la plus concentrée ?
+ À l'ouest, surtout dans la région de Dakar
- À l'est, près du Mali
- Au nord, dans la zone sahélienne
- Elle est répartie également partout
= L'est est peu peuplé. Dakar rassemble plus d'un cinquième de la population.
? À quel secteur appartient la pêche ?
+ Le secteur primaire
- Le secteur secondaire
- Le secteur tertiaire
- Aucun des trois
= Le primaire regroupe l'agriculture, l'élevage et la pêche. Le secondaire, c'est l'industrie, et le tertiaire les services.
? Que désigne la « macrocéphalie dakaroise » ?
+ Le poids trop important de Dakar par rapport au reste du pays
- Une maladie fréquente à Dakar
- Le relief élevé de la presqu'île
- Le départ des habitants de Dakar vers l'est
= Dakar occupe moins de $0{,}3\,\%$ du territoire, mais concentre une grande part des habitants et des entreprises.

# anglais-terminale-conditionals-linkers
? Complete: "If it …, we will stay at home."
+ rains
- will rain
- would rain
- rained
= Type 1 : if + present simple, puis will + verbe. Pas de « will » juste après « if ».
? Complete: "If I had money, I …"
+ would travel
- will travel
- would have travelled
- travelled
= Type 2 : if + past simple, puis would + verbe. La situation est imaginaire.
? Complete: "If he had studied, he … the exam."
+ would have passed
- would pass
- will pass
- had passed
= Type 3 : if + past perfect, puis would have + participe passé. C'est un regret sur le passé.
? Which linker expresses a contrast?
+ however
- moreover
- therefore
- for instance
= « However » veut dire « cependant ». « Moreover » ajoute, « therefore » donne une conséquence et « for instance » un exemple.
? Complete: "… the rain, they played football."
+ Despite
- Although
- Because
- However
= « Despite » est suivi d'un nom. « Although » est suivi d'une phrase : although it was raining.
