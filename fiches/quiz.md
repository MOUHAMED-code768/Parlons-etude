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

# maths-terminale-suites-numeriques
? Quelle est la limite de $\left(\dfrac23\right)^n$ quand $n$ tend vers $+\infty$ ?
+ $0$
- $\dfrac23$
- $1$
- $+\infty$
= La raison $\dfrac23$ est entre $-1$ et $1$, donc la limite est $0$.
? $u_0=2$ et $u_{n+1}=\dfrac12u_n+3$. Que vaut $u_2$ ?
+ $5$
- $4$
- $5{,}5$
- $8$
= $u_1=\dfrac12\times2+3=4$, puis $u_2=\dfrac12\times4+3=5$.
? La suite $u_{n+1}=\dfrac12u_n+3$ converge. Quelle est sa limite ?
+ $6$
- $3$
- $0$
- $1{,}5$
= La limite vérifie $\ell=\dfrac12\ell+3$, donc $\dfrac12\ell=3$ et $\ell=6$.
? Combien vaut $1+2+4+8+\dots+2^{9}$ ?
+ $1023$
- $1024$
- $512$
- $511$
= $\dfrac{1-2^{10}}{1-2}=2^{10}-1=1023$. Il y a $10$ termes, de $2^0$ à $2^9$.
? Une suite est croissante et majorée par $10$. Que peut-on affirmer ?
+ Elle converge
- Sa limite est $10$
- Elle tend vers $+\infty$
- Elle est géométrique
= Le théorème garantit une limite finie, inférieure ou égale à $10$. Il ne donne pas sa valeur.

# maths-terminale-equations-differentielles
? Quelles sont les solutions de $y'=3y$ ?
+ $y=Ce^{3x}$
- $y=Ce^{-3x}$
- $y=3e^{x}+C$
- $y=\dfrac32x^2+C$
= Pour $y'=ay$, les solutions sont $y=Ce^{ax}$, ici avec $a=3$.
? $y$ est la solution de $y'+2y=0$ avec $y(0)=4$. Quelle est son expression ?
+ $y=4e^{-2x}$
- $y=4e^{2x}$
- $y=2e^{-4x}$
- $y=e^{-2x}+3$
= $y'=-2y$, donc $y=Ce^{-2x}$. Et $y(0)=C=4$.
? Quelle fonction constante est solution de $y'=-5y+20$ ?
+ $y=4$
- $y=-4$
- $y=20$
- $y=0$
= Si $y$ est constante, $y'=0$, donc $5y=20$ et $y=4$. C'est aussi $-\dfrac ba$.
? Quelles sont les solutions de $y''+9y=0$ ?
+ $y=A\cos3x+B\sin3x$
- $y=A\cos9x+B\sin9x$
- $y=Ae^{3x}+Be^{-3x}$
- $y=(Ax+B)e^{3x}$
= Ici $\omega^2=9$, donc $\omega=3$.
? L'équation $y''-5y'+6y=0$ a pour équation caractéristique $r^2-5r+6=0$. Quelles sont ses solutions ?
+ $y=Ae^{2x}+Be^{3x}$
- $y=Ae^{-2x}+Be^{-3x}$
- $y=Ae^{5x}+Be^{6x}$
- $y=A\cos2x+B\sin3x$
= Les racines sont $2$ et $3$ : leur somme vaut $5$ et leur produit $6$.

# maths-terminale-statistiques-deux-variables
? Par quel point la droite de régression passe-t-elle toujours ?
+ Le point moyen $G(\bar x;\bar y)$
- L'origine du repère
- Le premier point du nuage
- Le point le plus haut du nuage
= Comme $b=\bar y-a\bar x$, on a bien $\bar y=a\bar x+b$.
? On a $\mathrm{cov}(x,y)=6$ et $V(x)=4$. Quel est le coefficient $a$ de la droite de $y$ en $x$ ?
+ $1{,}5$
- $24$
- $0{,}67$
- $3$
= $a=\dfrac{\mathrm{cov}(x,y)}{V(x)}=\dfrac64=1{,}5$.
? On a $\mathrm{cov}(x,y)=6$, $V(x)=4$ et $V(y)=16$. Que vaut $r$ ?
+ $0{,}75$
- $0{,}09$
- $1{,}5$
- $0{,}3$
= $r=\dfrac{6}{\sqrt4\times\sqrt{16}}=\dfrac{6}{2\times4}=0{,}75$.
? Quel coefficient de corrélation indique le meilleur ajustement par une droite ?
+ $-0{,}98$
- $0{,}85$
- $0{,}1$
- $-0{,}5$
= C'est la valeur absolue qui compte. $-0{,}98$ est la plus proche de $-1$ : la droite descend, mais l'ajustement est très bon.
? La droite de régression est $y=2x+3$. Quelle valeur de $y$ prévoit-on pour $x=10$ ?
+ $23$
- $15$
- $50$
- $26$
= $y=2\times10+3=23$. C'est une estimation, pas une certitude.

# physique-terminale-gravitation-satellites
? La distance entre deux corps est multipliée par $2$. Que devient la force de gravitation ?
+ Elle est divisée par $4$
- Elle est divisée par $2$
- Elle est multipliée par $4$
- Elle ne change pas
= La force varie comme $\dfrac1{r^2}$ : $2^2=4$.
? Un satellite tourne à $600$ km d'altitude. Le rayon de la Terre est $6400$ km. Quel est le rayon de son orbite ?
+ $7000$ km
- $600$ km
- $5800$ km
- $6400$ km
= $r=R+h=6400+600=7000$ km. On mesure depuis le centre de la Terre.
? Deux satellites de masses différentes sont sur la même orbite circulaire. Que dire de leurs vitesses ?
+ Elles sont égales
- Le plus lourd va plus vite
- Le plus léger va plus vite
- On ne peut pas savoir
= $v=\sqrt{\dfrac{GM}{r}}$ : la masse du satellite n'intervient pas.
? Le rayon de l'orbite est multiplié par $4$. Par combien la période est-elle multipliée ?
+ $8$
- $4$
- $16$
- $2$
= $\dfrac{T^2}{r^3}$ est constant, donc $T^2$ est multiplié par $4^3=64$ et $T$ par $\sqrt{64}=8$.
? Où se trouve l'orbite d'un satellite géostationnaire ?
+ Dans le plan de l'équateur
- Au-dessus des pôles
- Dans n'importe quel plan
- Au-dessus du méridien de Greenwich
= Il doit tourner autour de l'axe de la Terre, avec la même période qu'elle. C'est possible seulement dans le plan de l'équateur.

# physique-terminale-oscillations-mecaniques
? Une masse de $0{,}25$ kg est liée à un ressort de raideur $100$ N/m. Quelle est la pulsation propre ?
+ $20$ rad/s
- $400$ rad/s
- $5$ rad/s
- $0{,}05$ rad/s
= $\omega_0=\sqrt{\dfrac km}=\sqrt{\dfrac{100}{0{,}25}}=\sqrt{400}=20$ rad/s.
? On multiplie la masse par $4$. Que devient la période propre ?
+ Elle est multipliée par $2$
- Elle est multipliée par $4$
- Elle est divisée par $2$
- Elle ne change pas
= $T_0=2\pi\sqrt{\dfrac mk}$ : la période varie comme la racine carrée de la masse.
? On double l'amplitude, sans frottements. Que devient la période propre ?
+ Elle ne change pas
- Elle double
- Elle est divisée par $2$
- Elle est multipliée par $4$
= $T_0$ dépend seulement de $m$ et de $k$.
? Un ressort de raideur $200$ N/m oscille avec une amplitude de $0{,}1$ m. Quelle est l'énergie mécanique ?
+ $1$ J
- $2$ J
- $10$ J
- $20$ J
= $E_m=\dfrac12kX_m^2=\dfrac12\times200\times0{,}01=1$ J.
? À quel moment la vitesse du solide est-elle maximale ?
+ Au passage par la position d'équilibre
- Quand l'élongation est maximale
- Au moment où on le lâche
- Elle est toujours la même
= À l'équilibre, l'énergie élastique est nulle : toute l'énergie est cinétique.

# physique-terminale-photon-niveaux-energie
? Quelle est environ l'énergie d'un photon de longueur d'onde $620$ nm ? On prend $E=\dfrac{1240}{\lambda}$.
+ $2$ eV
- $0{,}5$ eV
- $620$ eV
- $4$ eV
= $E=\dfrac{1240}{620}=2$ eV.
? Un métal a un travail d'extraction de $2$ eV. Il reçoit des photons de $3{,}1$ eV. Quelle est l'énergie cinétique maximale des électrons ?
+ $1{,}1$ eV
- $5{,}1$ eV
- $3{,}1$ eV
- $0$ eV
= $E_{c\,max}=h\nu-W_0=3{,}1-2=1{,}1$ eV.
? Une lumière a une fréquence inférieure au seuil du métal. On augmente son intensité. Que se passe-t-il ?
+ Aucun électron n'est arraché
- Quelques électrons sortent
- Les électrons sortent plus vite
- Le seuil diminue
= Chaque photon a trop peu d'énergie. En envoyer davantage n'y change rien.
? Quelle est l'énergie du niveau $n=2$ de l'atome d'hydrogène ?
+ $-3{,}4$ eV
- $-6{,}8$ eV
- $-13{,}6$ eV
- $-27{,}2$ eV
= $E_2=-\dfrac{13{,}6}{2^2}=-3{,}4$ eV.
? Un atome passe d'un niveau excité au niveau fondamental. Que fait-il ?
+ Il émet un photon
- Il absorbe un photon
- Il perd un proton
- Il devient un ion
= L'énergie de l'atome diminue : la différence part sous forme de lumière.

# chimie-terminale-cinetique
? Entre $t=5$ min et $t=15$ min, un produit passe de $2$ à $7$ mmol. Quelle est la vitesse moyenne de formation ?
+ $0{,}5$ mmol/min
- $5$ mmol/min
- $0{,}47$ mmol/min
- $2$ mmol/min
= $v_m=\dfrac{7-2}{15-5}=\dfrac5{10}=0{,}5$ mmol/min.
? Comment lit-on la vitesse instantanée sur la courbe $n=f(t)$ ?
+ Avec la pente de la tangente
- Avec l'aire sous la courbe
- Avec l'ordonnée du point
- Avec la longueur de la courbe
= La vitesse est la dérivée de $n$ : c'est la pente de la tangente au point choisi.
? Il y a $12$ mmol de réactif limitant au départ. Combien en reste-t-il au temps de demi-réaction ?
+ $6$ mmol
- $0$ mmol
- $3$ mmol
- $12$ mmol
= Au temps de demi-réaction, la moitié a disparu : il en reste $\dfrac{12}{2}=6$ mmol.
? Pourquoi le réfrigérateur conserve-t-il mieux les aliments ?
+ Le froid ralentit les réactions
- Le froid arrête toutes les réactions
- Le froid est un catalyseur
- Le froid augmente les concentrations
= La température est un facteur cinétique. Les réactions continuent, mais plus lentement.
? Que devient un catalyseur à la fin de la réaction ?
+ On le retrouve intact
- Il est entièrement consommé
- Il devient un produit
- Il devient le réactif limitant
= Il participe à la réaction puis se régénère : il n'apparaît pas dans le bilan.

# chimie-terminale-acides-amines
? Quels sont les deux groupes caractéristiques d'un acide α-aminé ?
+ $-\mathrm{COOH}$ et $-\mathrm{NH_2}$
- $-\mathrm{OH}$ et $-\mathrm{NH_2}$
- $-\mathrm{COOH}$ et $-\mathrm{OH}$
- $-\mathrm{CHO}$ et $-\mathrm{NH_2}$
= Le nom le dit : un groupe acide carboxylique et un groupe amine, portés par le même carbone.
? Lequel de ces acides aminés n'est pas chiral ?
+ La glycine
- L'alanine
- La valine
- La leucine
= Son groupe R est un atome d'hydrogène : le carbone porte donc deux groupes identiques.
? Quelle petite molécule se forme en même temps que la liaison peptidique ?
+ L'eau
- Le dioxyde de carbone
- Le dihydrogène
- L'ammoniac
= Le $-\mathrm{OH}$ de l'acide et un $\mathrm H$ de l'amine forment $\mathrm{H_2O}$.
? Quelle est la masse molaire du dipeptide Ala-Ala ($\mathrm{Ala}$ : $89$ g/mol, eau : $18$ g/mol) ?
+ $160$ g/mol
- $178$ g/mol
- $196$ g/mol
- $142$ g/mol
= $2\times89-18=160$ g/mol.
? Quelle espèce domine en milieu très acide ?
+ Le cation, avec $-\mathrm{NH_3^+}$ et $-\mathrm{COOH}$
- L'anion, avec $-\mathrm{NH_2}$ et $-\mathrm{COO^-}$
- L'amphion, avec $-\mathrm{NH_3^+}$ et $-\mathrm{COO^-}$
- La molécule neutre, avec $-\mathrm{NH_2}$ et $-\mathrm{COOH}$
= En milieu très acide, les ions $\mathrm{H_3O^+}$ sont nombreux : les deux groupes sont protonés.

# svt-terminale-influx-nerveux
? Quelle est environ la valeur du potentiel de repos d'une fibre nerveuse ?
+ $-70$ mV
- $+70$ mV
- $0$ mV
- $-700$ mV
= L'intérieur de la fibre est négatif par rapport à l'extérieur.
? Quel mouvement d'ions provoque la dépolarisation ?
+ L'entrée de $\mathrm{Na^+}$
- La sortie de $\mathrm{Na^+}$
- La sortie de $\mathrm{K^+}$
- L'entrée de $\mathrm{K^+}$
= Les charges positives de $\mathrm{Na^+}$ entrent et le potentiel monte. La sortie de $\mathrm{K^+}$ correspond à la repolarisation.
? On augmente la stimulation d'une fibre isolée, au-dessus du seuil. Que devient l'amplitude du potentiel d'action ?
+ Elle reste la même
- Elle augmente
- Elle diminue
- Elle devient nulle
= C'est la loi du tout ou rien. L'amplitude augmente seulement dans un nerf, par recrutement de nouvelles fibres.
? L'influx parcourt $10$ cm en $2$ ms. Quelle est sa vitesse ?
+ $50$ m/s
- $5$ m/s
- $20$ m/s
- $0{,}2$ m/s
= $v=\dfrac{0{,}1}{0{,}002}=50$ m/s. Il faut convertir en mètres et en secondes.
? Comment le message passe-t-il d'un neurone à l'autre dans une synapse chimique ?
+ Grâce à un neurotransmetteur
- Par contact direct des noyaux
- Grâce au sang
- Par la gaine de myéline
= Le neurotransmetteur traverse la fente synaptique et se fixe sur les récepteurs du neurone suivant.

# svt-terminale-reproduction-hormones
? Combien de chromosomes contient un spermatozoïde humain ?
+ $23$
- $46$
- $92$
- $2$
= La méiose divise par deux le nombre de chromosomes : $46$ devient $23$.
? Qu'est-ce qui se sépare pendant la première division de la méiose ?
+ Les chromosomes homologues
- Les chromatides d'un même chromosome
- Les deux brins de l'ADN
- Les noyaux des deux gamètes
= La première division sépare les homologues. Les chromatides se séparent à la seconde.
? Quelle structure sécrète la progestérone après l'ovulation ?
+ Le corps jaune
- L'hypophyse
- L'hypothalamus
- L'utérus
= Après l'ovulation, le follicule devient le corps jaune, qui sécrète la progestérone et des œstrogènes.
? Quel événement hormonal déclenche l'ovulation ?
+ Le pic de LH
- La chute des œstrogènes
- La hausse de la testostérone
- L'arrêt de la GnRH
= Le taux élevé d'œstrogènes provoque, par rétrocontrôle positif, un pic de LH.
? Quelles cellules produisent la testostérone ?
+ Les cellules de Leydig
- Les spermatozoïdes
- Les cellules de l'hypophyse
- Les cellules du follicule
= Elles se trouvent entre les tubes séminifères du testicule.

# philo-terminale-nature-culture-langage
? Selon Lévi-Strauss, à quoi reconnaît-on ce qui relève de la culture ?
+ À l'existence d'une règle
- À son caractère universel
- À sa présence dès la naissance
- À son utilité pour la survie
= Ce qui est universel relève de la nature. Ce qui dépend d'une règle, variable selon les sociétés, relève de la culture.
? Comment appelle-t-on le fait de juger les autres cultures à partir de la sienne ?
+ L'ethnocentrisme
- Le relativisme
- L'aliénation
- Le déterminisme
= L'ethnocentrisme prend sa propre culture comme modèle unique.
? Pour Saussure, que veut dire « le signe est arbitraire » ?
+ Rien dans l'objet n'impose son nom
- Chacun invente sa propre langue
- Les mots n'ont aucun sens
- Le langage est réservé aux savants
= Le même objet porte des noms différents selon les langues. Mais un individu seul ne peut pas changer la langue.
? Que reproche Bergson aux mots ?
+ D'être trop généraux pour dire un sentiment unique
- D'être trop nombreux
- De rendre la pensée impossible
- D'être les mêmes chez l'animal
= Le même mot « tristesse » désigne des états très différents d'une personne à l'autre.
? Selon Marx, qu'est-ce qui distingue l'architecte de l'abeille ?
+ Il imagine l'ouvrage avant de le construire
- Il travaille plus vite
- Il construit des cellules plus régulières
- Il travaille par instinct
= Le travail humain est conscient : le but existe d'abord dans la pensée.

# philo-terminale-science-technique
? Qui parle d'« obstacles épistémologiques » ?
+ Bachelard
- Popper
- Rabelais
- Platon
= Dans *La Formation de l'esprit scientifique* (1938), Bachelard montre que la science se construit contre les idées toutes faites.
? Pour Popper, quand une théorie est-elle scientifique ?
+ Quand on peut la réfuter par une expérience
- Quand tout le monde y croit
- Quand elle explique absolument tout
- Quand elle est très ancienne
= Une théorie qu'aucun fait ne pourrait contredire n'est pas scientifique, même si elle semble tout expliquer.
? Dans la démarche expérimentale, que fait-on après avoir formulé une hypothèse ?
+ On la contrôle par une expérience
- On la publie comme une loi
- On la transforme en croyance
- On oublie l'observation
= L'hypothèse est une réponse possible : l'expérience permet de la garder ou de la rejeter.
? Sur quoi la vérité repose-t-elle en mathématiques ?
+ La cohérence de la démonstration
- Le résultat d'une expérience
- L'avis de la majorité
- L'observation de la nature
= Les mathématiques sont une science formelle : on démontre à partir de définitions et d'axiomes.
? Que veut dire « Science sans conscience n'est que ruine de l'âme » ?
+ Le savoir a besoin d'une réflexion morale
- Il faut renoncer à la science
- La science rend toujours heureux
- L'âme est un objet scientifique
= Rabelais rappelle que le savoir doit être guidé par le sens du bien.

# philo-terminale-art
? Qu'est-ce que l'esthétique en philosophie ?
+ La réflexion sur le beau et sur l'art
- L'étude des soins du visage
- L'étude des règles de la morale
- La fabrication d'objets utiles
= Elle s'interroge sur le jugement de goût, la création et le sens des œuvres.
? Selon Kant, quelle est la différence entre le beau et l'agréable ?
+ Le beau prétend à l'accord de tous
- L'agréable est universel
- Le beau dépend seulement de chacun
- Il n'y en a aucune
= « C'est agréable » vaut pour moi. En disant « c'est beau », je demande l'accord des autres.
? Pourquoi Platon se méfie-t-il de l'artiste ?
+ Il imite les apparences et éloigne du vrai
- Il travaille trop lentement
- Il coûte trop cher à la cité
- Il refuse d'imiter la nature
= Pour Platon, l'image est une copie de ce qui n'est déjà qu'une apparence.
? Comment appelle-t-on chez Aristote la libération des passions par la tragédie ?
+ La catharsis
- La maïeutique
- L'aliénation
- Le génie
= Le spectateur éprouve la crainte et la pitié, et s'en trouve apaisé.
? Comment Senghor caractérise-t-il l'art négro-africain ?
+ Fonctionnel, collectif et engagé
- Décoratif, individuel et gratuit
- Réservé aux musées
- Fondé sur la copie exacte du réel
= L'œuvre prend son sens dans la vie du groupe, par exemple dans une cérémonie.

# francais-terminale-genres-litteraires
? Combien de syllabes compte un alexandrin ?
+ $12$
- $10$
- $8$
- $14$
= Le décasyllabe en a 10 et l'octosyllabe 8.
? Comment appelle-t-on des rimes disposées ABBA ?
+ Embrassées
- Croisées
- Plates
- Libres
= ABAB donne des rimes croisées, et AABB des rimes plates.
? Au théâtre, qu'est-ce qu'une didascalie ?
+ Une indication de mise en scène
- Une longue réplique
- Une parole dite au public
- La fin d'un acte
= Elle précise un geste, un ton ou un décor. Elle n'est pas prononcée par l'acteur.
? Dans un roman, qui est le narrateur ?
+ La voix qui raconte l'histoire
- La personne qui a écrit le livre
- Le personnage principal, toujours
- Le lecteur
= Le narrateur est une création de l'auteur. Il peut être un personnage ou non.
? Le narrateur connaît les pensées de tous les personnages. Quel est ce point de vue ?
+ Omniscient
- Interne
- Externe
- Autobiographique
= Le point de vue interne se limite à un personnage, et l'externe à ce que verrait un témoin.

# histoire-terminale-causes-decolonisation
? Quelle conférence réunit en 1955 des pays d'Asie et d'Afrique ?
+ Bandung
- Berlin
- Brazzaville
- Yalta
= Elle condamne le colonialisme et marque l'entrée du tiers-monde sur la scène internationale.
? Quel dirigeant conduit la Gold Coast à l'indépendance ?
+ Kwame Nkrumah
- Amilcar Cabral
- Hô Chi Minh
- Nehru
= La Gold Coast devient le Ghana le 6 mars 1957.
? Quelle défaite française précède les accords de Genève de 1954 ?
+ Diên Biên Phu
- Dakar
- Adoua
- Suez
= Elle a lieu en mai 1954. Les accords de Genève, en juillet, mettent fin à la guerre.
? Quels accords mettent fin à la guerre d'Algérie ?
+ Les accords d'Évian
- Les accords de Munich
- Les accords de Genève
- Les accords d'Helsinki
= Ils sont signés en mars 1962. L'indépendance est proclamée le 5 juillet 1962.
? Que se passe-t-il en août 1947 dans l'empire des Indes ?
+ L'indépendance et la partition entre l'Inde et le Pakistan
- La naissance du Bangladesh
- Le début de la guerre d'Indochine
- La création de l'ONU
= La partition provoque de grands déplacements de population et de nombreux morts.

# histoire-seconde-egypte-pharaonique
? Pourquoi Hérodote dit-il que l'Égypte est « un don du Nil » ?
+ La crue fertilise les terres au milieu du désert
- Le Nil apporte de l'or chaque année
- Les pyramides sont construites dans le fleuve
- Le pharaon est né dans le Nil
= Sans le limon et l'eau du Nil, l'agriculture serait presque impossible dans cette région.
? Qui dirige l'administration sous l'autorité du pharaon ?
+ Le vizir
- Le scribe
- Le prêtre
- Le général
= Le vizir est le principal ministre. Les scribes tiennent les comptes et rédigent les actes.
? Pourquoi les Égyptiens momifient-ils leurs morts ?
+ Ils croient à une vie après la mort
- Ils veulent étudier le corps
- Ils manquent de place dans les cimetières
- Ils veulent faire peur aux ennemis
= Le corps doit être conservé pour que le défunt puisse vivre dans l'au-delà.
? Qui déchiffre les hiéroglyphes en 1822 ?
+ Champollion
- Hérodote
- Cheikh Anta Diop
- Alexandre le Grand
= Il s'appuie notamment sur la pierre de Rosette, qui porte le même texte en plusieurs écritures.
? Quelle thèse Cheikh Anta Diop défend-il dans *Nations nègres et culture* ?
+ L'origine africaine et noire de la civilisation égyptienne
- L'origine romaine de la civilisation égyptienne
- L'absence de liens entre l'Égypte et l'Afrique
- La naissance de l'écriture en Europe
= Le livre paraît en 1954. Il compare notamment l'égyptien ancien et des langues africaines comme le wolof.

# histoire-premiere-revolution-industrielle
? Dans quel pays la révolution industrielle commence-t-elle ?
+ L'Angleterre
- La France
- L'Allemagne
- Les États-Unis
= Elle y débute à la fin du XVIIIe siècle, grâce au charbon, aux capitaux et aux inventions.
? Quelles énergies caractérisent la deuxième révolution industrielle ?
+ L'électricité et le pétrole
- Le charbon et la vapeur
- Le vent et le bois
- L'énergie nucléaire et le soleil
= Le charbon et la vapeur caractérisent la première étape.
? Qui améliore fortement la machine à vapeur au XVIIIe siècle ?
+ James Watt
- Karl Marx
- Friedrich Engels
- Thomas Edison
= Son brevet date de 1769. Sa machine consomme beaucoup moins de charbon.
? Comment appelle-t-on la classe des ouvriers qui vivent de leur salaire ?
+ Le prolétariat
- La bourgeoisie
- La noblesse
- Le clergé
= La bourgeoisie, elle, possède les usines et les capitaux.
? Quel texte Marx et Engels publient-ils en 1848 ?
+ Le *Manifeste du parti communiste*
- La *Déclaration des droits de l'homme*
- Le *Contrat social*
- *Germinal*
= Ils y présentent l'histoire comme une lutte des classes. *Germinal* est un roman de Zola, paru en 1885.

# histoire-premiere-seconde-guerre-mondiale
? Quel événement déclenche la guerre en Europe en 1939 ?
+ L'invasion de la Pologne
- L'attaque de Pearl Harbor
- La défaite de la France
- L'attaque de l'URSS
= L'Allemagne envahit la Pologne le 1er septembre 1939. La France et le Royaume-Uni lui déclarent la guerre deux jours après.
? Quelle attaque fait entrer les États-Unis dans la guerre ?
+ Pearl Harbor
- Stalingrad
- El-Alamein
- Dakar
= Le Japon attaque cette base américaine le 7 décembre 1941.
? Que se passe-t-il devant Dakar en septembre 1940 ?
+ De Gaulle et les Britanniques échouent à rallier la ville
- Les Allemands débarquent
- Les Américains libèrent la ville
- L'AOF devient indépendante
= L'AOF est alors fidèle au régime de Vichy.
? D'où venaient les « tirailleurs sénégalais » ?
+ De toute l'Afrique occidentale française
- Du Sénégal uniquement
- De la métropole
- D'Afrique du Sud
= Le premier corps a été créé au Sénégal, d'où le nom, mais le recrutement s'est étendu à toute l'AOF.
? Que décide la conférence de Brazzaville en 1944 ?
+ Des réformes, mais pas l'indépendance
- L'indépendance de toutes les colonies
- Le partage de l'Afrique
- La création de l'ONU
= Elle promet des améliorations, tout en excluant une évolution hors de l'empire français.

# maths-seconde-fonctions
? On donne $f(x)=x^2-3x$. Quelle est l'image de $5$ ?
+ $10$
- $40$
- $-5$
- $22$
= $f(5)=5^2-3\times5=25-15=10$.
? Quel est le domaine de $f(x)=\sqrt{x-4}$ ?
+ $[4\,;+\infty[$
- $]4\,;+\infty[$
- $]-\infty\,;4]$
- Tous les réels sauf $4$
= Il faut $x-4\ge0$, donc $x\ge4$. La valeur $4$ convient, car $\sqrt0=0$.
? Pour quelle valeur de $x$ la fonction $g(x)=\dfrac{1}{x+2}$ n'existe-t-elle pas ?
+ $-2$
- $2$
- $0$
- $1$
= Le dénominateur s'annule quand $x+2=0$, donc pour $x=-2$.
? Laquelle de ces fonctions est paire ?
+ $f(x)=x^2+1$
- $f(x)=x^3$
- $f(x)=x+1$
- $f(x)=2x$
= $(-x)^2+1=x^2+1$. Les fonctions $x^3$ et $2x$ sont impaires, et $x+1$ n'est ni paire ni impaire.
? La courbe d'une fonction impaire est symétrique par rapport à quoi ?
+ L'origine du repère
- L'axe des ordonnées
- L'axe des abscisses
- La droite $y=x$
= Comme $f(-x)=-f(x)$, à chaque point de la courbe correspond le point opposé par rapport à l'origine.

# maths-seconde-droites-systemes
? Quel est le coefficient directeur de la droite qui passe par $A(1;2)$ et $B(3;8)$ ?
+ $3$
- $6$
- $2$
- $0{,}5$
= $m=\dfrac{8-2}{3-1}=\dfrac62=3$.
? Quelle est l'ordonnée à l'origine de la droite $y=4x-7$ ?
+ $-7$
- $7$
- $4$
- $0$
= Pour $x=0$, on trouve $y=-7$.
? Une droite a pour coefficient directeur $2$. Quel est celui d'une droite perpendiculaire, en repère orthonormé ?
+ $-0{,}5$
- $2$
- $-2$
- $0{,}5$
= Le produit des deux doit valoir $-1$ : $2\times(-0{,}5)=-1$.
? On donne $x+y=10$ et $x-y=4$. Que vaut $x$ ?
+ $7$
- $3$
- $14$
- $6$
= En additionnant : $2x=14$, donc $x=7$. Puis $y=3$.
? Combien de solutions a le système $y=2x+1$ et $y=2x+5$ ?
+ Aucune
- Une seule
- Deux
- Une infinité
= Les droites ont le même coefficient directeur mais pas la même ordonnée à l'origine : elles sont parallèles et ne se coupent pas.

# maths-seconde-produit-scalaire
? Calcule $\vec u\cdot\vec v$ avec $\vec u(2;3)$ et $\vec v(4;-1)$.
+ $5$
- $11$
- $8$
- $-24$
= $2\times4+3\times(-1)=8-3=5$.
? Quelle est la norme de $\vec u(3;4)$ ?
+ $5$
- $7$
- $25$
- $12$
= $\sqrt{3^2+4^2}=\sqrt{25}=5$.
? Pour quelle valeur de $k$ les vecteurs $\vec u(2;k)$ et $\vec v(6;-3)$ sont-ils orthogonaux ?
+ $4$
- $-4$
- $-1$
- $12$
= Il faut $2\times6+k\times(-3)=0$, donc $3k=12$ et $k=4$.
? On a $\|\vec u\|=4$, $\|\vec v\|=5$ et un angle de $60°$ entre les deux. Que vaut $\vec u\cdot\vec v$ ?
+ $10$
- $20$
- $17{,}3$
- $9$
= $4\times5\times\cos60°=20\times0{,}5=10$.
? Le produit scalaire de deux vecteurs non nuls vaut $0$. Que peut-on dire d'eux ?
+ Ils sont orthogonaux
- Ils sont colinéaires
- Ils sont égaux
- Ils sont opposés
= Le cosinus de leur angle est nul : l'angle est droit.

# maths-seconde-statistiques
? Quelle est la moyenne de $6$, $9$, $12$ et $13$ ?
+ $10$
- $40$
- $10{,}5$
- $9$
= La somme est $40$, et $\dfrac{40}{4}=10$.
? Quelle est la médiane de la série $7$, $3$, $12$, $5$ et $9$ ?
+ $7$
- $12$
- $7{,}2$
- $9$
= Dans l'ordre : $3$, $5$, $7$, $9$, $12$. La valeur du milieu est $7$.
? Quelle est la médiane de $4$, $6$, $10$ et $15$ ?
+ $8$
- $6$
- $10$
- $8{,}75$
= Il y a quatre valeurs : je fais la moyenne des deux du milieu, $\dfrac{6+10}{2}=8$.
? Dans une classe de $40$ élèves, $10$ viennent à pied. Quelle est cette fréquence ?
+ $0{,}25$
- $4$
- $0{,}4$
- $0{,}1$
= $\dfrac{10}{40}=0{,}25$, soit $25\,\%$.
? Deux classes ont la même moyenne. La première a un écart type plus petit. Que peut-on dire de ses notes ?
+ Elles sont plus proches de la moyenne
- Elles sont plus hautes
- Elles sont plus dispersées
- Elles sont toutes égales
= L'écart type mesure la dispersion autour de la moyenne.

# physique-seconde-mouvement-vitesse
? Un coureur parcourt $100$ m en $12{,}5$ s. Quelle est sa vitesse moyenne ?
+ $8$ m/s
- $12{,}5$ m/s
- $0{,}125$ m/s
- $1250$ m/s
= $v=\dfrac{100}{12{,}5}=8$ m/s.
? À combien de m/s correspondent $90$ km/h ?
+ $25$ m/s
- $324$ m/s
- $90$ m/s
- $9$ m/s
= $\dfrac{90}{3{,}6}=25$ m/s.
? Un passager est assis dans un car qui roule. Par rapport à quoi est-il immobile ?
+ Le car
- La route
- Un arbre au bord de la route
- Un piéton arrêté
= Le mouvement dépend du référentiel choisi.
? Sur un enregistrement à intervalles de temps égaux, les points s'écartent de plus en plus. Quel est ce mouvement ?
+ Accéléré
- Ralenti
- Uniforme
- Nul
= Pendant la même durée, le mobile parcourt une distance de plus en plus grande.
? Un car fait $60$ km en $1$ h, puis $60$ km en $2$ h. Quelle est sa vitesse moyenne sur tout le trajet ?
+ $40$ km/h
- $45$ km/h
- $60$ km/h
- $30$ km/h
= Distance totale $120$ km, durée totale $3$ h : $\dfrac{120}{3}=40$ km/h. Faire la moyenne de $60$ et $30$ donnerait $45$, ce qui est faux.

# physique-seconde-lumiere-refraction
? Dans un milieu, la lumière va à $2\times10^8$ m/s. Quel est son indice ? On prend $c=3\times10^8$ m/s.
+ $1{,}5$
- $0{,}67$
- $6$
- $1$
= $n=\dfrac cv=\dfrac{3\times10^8}{2\times10^8}=1{,}5$.
? Un rayon arrive sur un miroir avec un angle d'incidence de $35°$. Quel est l'angle de réflexion ?
+ $35°$
- $55°$
- $70°$
- $145°$
= L'angle réfléchi est égal à l'angle incident. Les deux sont mesurés avec la normale.
? Un rayon passe de l'air dans l'eau, sans arriver droit sur la surface. Que fait-il ?
+ Il se rapproche de la normale
- Il s'écarte de la normale
- Il continue tout droit
- Il revient entièrement dans l'air
= L'eau a un indice plus grand que l'air, donc l'angle de réfraction est plus petit.
? À partir de quoi mesure-t-on l'angle d'incidence ?
+ La normale à la surface
- La surface elle-même
- Le rayon réfléchi
- Le rayon réfracté
= La normale est la perpendiculaire à la surface, au point où arrive le rayon.
? Dans quel cas une réflexion totale est-elle possible ?
+ De l'eau vers l'air
- De l'air vers l'eau
- De l'air vers le verre
- Du vide vers l'eau
= Il faut aller d'un milieu d'indice plus grand vers un milieu d'indice plus petit, avec un angle assez grand.

# chimie-seconde-atome-classification
? L'atome d'aluminium a $Z=13$ et $A=27$. Combien a-t-il de neutrons ?
+ $14$
- $13$
- $27$
- $40$
= $A-Z=27-13=14$.
? Quelle est la répartition électronique du magnésium ($Z=12$) ?
+ $\mathrm{K^2L^8M^2}$
- $\mathrm{K^2L^{10}}$
- $\mathrm{K^8L^2M^2}$
- $\mathrm{K^2L^8M^8}$
= La couche K reçoit $2$ électrons, la couche L en reçoit $8$, et il en reste $2$ pour la couche M.
? Quel ion l'atome de sodium ($Z=11$) forme-t-il facilement ?
+ $\mathrm{Na^+}$
- $\mathrm{Na^-}$
- $\mathrm{Na^{2+}}$
- $\mathrm{Na^{7-}}$
= Il perd son unique électron externe et retrouve $8$ électrons sur sa dernière couche.
? Qu'ont en commun deux isotopes d'un même élément ?
+ Le nombre de protons
- Le nombre de neutrons
- Le nombre de masse
- La masse du noyau
= Ils ont le même $Z$, mais un nombre de neutrons différent.
? Dans la classification, qu'ont en commun les éléments d'une même colonne ?
+ Le nombre d'électrons externes
- Le nombre total d'électrons
- Le nombre de neutrons
- Le nombre de couches
= C'est pourquoi leurs propriétés chimiques se ressemblent. L'hélium est une exception : il a $2$ électrons externes, et non $8$ comme les autres gaz nobles.

# chimie-seconde-reaction-bilan
? Quel coefficient faut-il devant $\mathrm{H_2O}$ dans $\mathrm{2\,H_2+O_2\to\ ?\ H_2O}$ ?
+ $2$
- $1$
- $4$
- $3$
= À gauche, il y a $4$ atomes H et $2$ atomes O. Il faut donc $2$ molécules d'eau.
? Qu'est-ce qui se conserve toujours dans une réaction chimique ?
+ Le nombre d'atomes de chaque élément
- Le nombre de molécules
- Le volume des gaz
- La couleur du mélange
= Les atomes sont réarrangés, mais aucun n'est créé ni détruit.
? On brûle $3$ mol de méthane : $\mathrm{CH_4+2\,O_2\to CO_2+2\,H_2O}$. Combien de moles de dioxygène faut-il ?
+ $6$ mol
- $3$ mol
- $1{,}5$ mol
- $2$ mol
= Il faut $2$ mol de dioxygène pour $1$ mol de méthane : $3\times2=6$ mol.
? Quelle quantité de matière y a-t-il dans $36$ g d'eau ($M=18$ g/mol) ?
+ $2$ mol
- $0{,}5$ mol
- $648$ mol
- $18$ mol
= $n=\dfrac mM=\dfrac{36}{18}=2$ mol.
? $12$ g de carbone brûlent complètement avec $32$ g de dioxygène. Quelle masse de dioxyde de carbone obtient-on ?
+ $44$ g
- $20$ g
- $32$ g
- $384$ g
= La masse se conserve : $12+32=44$ g. Les deux réactifs disparaissent entièrement.

# chimie-seconde-acides-bases-ph
? Une solution a un pH de $3$. Comment est-elle ?
+ Acide
- Basique
- Neutre
- On ne peut pas savoir
= Un pH inférieur à $7$ correspond à une solution acide, à $25$ °C.
? Quelle couleur prend le BBT dans une solution basique ?
+ Bleu
- Jaune
- Vert
- Rouge
= Il est jaune en milieu acide et vert en milieu neutre.
? Quels ions sont responsables du caractère basique de la soude ?
+ Les ions $\mathrm{OH^-}$
- Les ions $\mathrm{Na^+}$
- Les ions $\mathrm{H_3O^+}$
- Les ions $\mathrm{Cl^-}$
= La soude contient des ions $\mathrm{Na^+}$ et $\mathrm{OH^-}$. Les ions sodium ne participent pas à la réaction.
? On neutralise $20$ mL d'acide chlorhydrique avec $10$ mL de soude à $0{,}2$ mol/L. Quelle est la concentration de l'acide ?
+ $0{,}1$ mol/L
- $0{,}4$ mol/L
- $0{,}2$ mol/L
- $0{,}01$ mol/L
= $C_a=\dfrac{C_bV_b}{V_a}=\dfrac{0{,}2\times10}{20}=0{,}1$ mol/L.
? Comment dilue-t-on sans danger un acide concentré ?
+ On verse l'acide dans l'eau
- On verse l'eau dans l'acide
- On chauffe l'acide avant
- On ajoute de la soude concentrée
= La dilution dégage de la chaleur. Un peu d'eau versée dans l'acide peut bouillir et projeter de l'acide.

# svt-seconde-cellule
? Quel organite produit l'énergie utilisable par la cellule, grâce à la respiration ?
+ La mitochondrie
- Le ribosome
- La vacuole
- La paroi
= La mitochondrie utilise le dioxygène et des nutriments pour produire de l'ATP.
? Quel élément trouve-t-on dans une cellule végétale, mais pas dans une cellule animale ?
+ La paroi de cellulose
- Le noyau
- La membrane plasmique
- La mitochondrie
= Les trois autres sont présents dans les deux types de cellules.
? Comment appelle-t-on une cellule sans noyau, comme celle d'une bactérie ?
+ Procaryote
- Eucaryote
- Pluricellulaire
- Chlorophyllienne
= Son ADN est libre dans le cytoplasme.
? Quel est le rôle de la membrane plasmique ?
+ Contrôler les échanges avec l'extérieur
- Fabriquer les protéines
- Contenir les chromosomes
- Réaliser la photosynthèse
= Elle limite la cellule et laisse passer certaines substances, pas toutes.
? Une plante respire-t-elle ?
+ Oui, le jour et la nuit
- Non, jamais
- Seulement la nuit
- Seulement le jour
= La respiration ne s'arrête pas. Le jour, la photosynthèse la masque, car elle est souvent plus importante.

# svt-seconde-sol
? Comment appelle-t-on la matière issue de la décomposition des débris végétaux et animaux ?
+ L'humus
- L'argile
- La roche mère
- Le limon
= L'humus nourrit le sol et l'aide à retenir l'eau et les sels minéraux.
? Quel sol laisse passer l'eau très vite et la retient mal ?
+ Le sol sableux
- Le sol argileux
- Le sol riche en humus
- Le sol limoneux
= Les grains de sable sont gros et laissent de grands espaces entre eux.
? Comment appelle-t-on l'accumulation de sel dans un sol ?
+ La salinisation
- La jachère
- L'altération
- La décomposition
= Elle touche par exemple des terres du Sine-Saloum et de la Casamance.
? Pourquoi les arbres protègent-ils le sol ?
+ Les racines le retiennent et les arbres freinent le vent
- Ils empêchent la pluie de tomber
- Ils détruisent l'humus
- Ils rendent le sol salé
= Leurs feuilles mortes apportent aussi de la matière organique.
? Qu'est-ce que la jachère ?
+ Laisser une terre se reposer
- Brûler les herbes d'un champ
- Semer la même plante chaque année
- Arroser avec de l'eau salée
= Pendant ce repos, la végétation repousse et le sol peut se reconstituer.

# francais-seconde-enonciation-registres
? Quel registre exprime surtout des sentiments personnels ?
+ Lyrique
- Épique
- Polémique
- Satirique
= On y trouve souvent le « je », le vocabulaire des émotions et des exclamations.
? Dans « Hélas, il viendra peut-être demain », quel mot exprime un doute ?
+ Peut-être
- Hélas
- Demain
- Il
= « Peut-être » est un modalisateur de doute. « Hélas » exprime un regret.
? Il a dit : « Je partirai demain. » Quel est le bon discours indirect ?
+ Il a dit qu'il partirait le lendemain
- Il a dit qu'il partira demain
- Il a dit que je partirai demain
- Il a dit qu'il était parti la veille
= Le futur devient conditionnel, « je » devient « il » et « demain » devient « le lendemain ».
? Quelle phrase est ancrée dans la situation d'énonciation ?
+ Je t'attends ici
- Il l'attendit ce jour-là
- Elle arriva le lendemain
- Le roi mourut en 1549
= « Je », « te » et « ici » ne se comprennent que si l'on sait qui parle, à qui et où.
? Quel registre cherche à inspirer la pitié ?
+ Pathétique
- Comique
- Épique
- Polémique
= Il montre la souffrance pour émouvoir. Le tragique, lui, montre un destin sans issue.

# histoire-seconde-empire-jolof
? À qui la tradition orale attribue-t-elle la fondation de l'empire du Jolof ?
+ Ndiadiane Ndiaye
- Soundiata Keïta
- Amari Ngoné Sobel
- Lat Dior
= Soundiata Keïta a fondé l'empire du Mali. Amari Ngoné Sobel et Lat Dior sont liés au Kajoor.
? Quel titre porte le souverain du Jolof ?
+ Buurba
- Damel
- Brak
- Almamy
= Le damel règne au Kajoor et le brak au Waalo. L'almamy dirige le Fouta Toro après 1776.
? Quelle bataille marque l'éclatement de l'empire en 1549 ?
+ Danki
- Dekheulé
- Médine
- Kirina
= Le Kajoor y bat le Buurba et devient indépendant.
? Qui sont les lamanes ?
+ Les maîtres de la terre
- Les chefs de l'armée
- Les marchands européens
- Les griots de la cour
= Ils descendent, selon la tradition, des premiers occupants, et répartissent les terres.
? Pourquoi le commerce atlantique affaiblit-il le Jolof ?
+ Il enrichit surtout les provinces de la côte
- Il apporte trop d'or au Buurba
- Il oblige le Jolof à quitter l'Afrique
- Il fait disparaître l'agriculture
= Le Jolof est à l'intérieur des terres : le Kajoor et le Waalo sont en contact direct avec les Européens.

# histoire-seconde-torodo-omar-tall
? En quelle année commence la révolution torodo au Fouta Toro ?
+ $1776$
- $1549$
- $1857$
- $1804$
= C'est aussi l'année de la Déclaration d'indépendance des États-Unis.
? Qui conduit le mouvement contre les Denianké ?
+ Thierno Souleymane Baal
- El Hadj Omar Tall
- Ndiadiane Ndiaye
- Faidherbe
= Après lui, Abdoul Kader Kane devient le premier almamy.
? Comment appelle-t-on le chef de l'État après la révolution torodo ?
+ L'almamy
- Le damel
- Le buurba
- Le satigi
= Il est choisi parmi les lettrés musulmans. « Satigi » était le titre des souverains denianké.
? À quelle confrérie El Hadj Omar Tall appartient-il ?
+ La Tidjaniyya
- Le mouridisme
- La Qadiriyya
- Les layènes
= Il contribue beaucoup à la répandre en Afrique de l'Ouest. Le mouridisme et les layènes naissent plus tard.
? Quelle ville El Hadj Omar Tall prend-il en 1861 ?
+ Ségou
- Saint-Louis
- Dakar
- Médine
= C'est la capitale d'un royaume bambara. À Médine, en 1857, il avait échoué.

# histoire-seconde-revolutions-atlantiques
? Quel événement a lieu le 4 juillet 1776 ?
+ La Déclaration d'indépendance des États-Unis
- La prise de la Bastille
- L'indépendance d'Haïti
- Le traité de Paris
= Le traité de Paris, qui reconnaît cette indépendance, date de 1783.
? Quel texte est adopté en France le 26 août 1789 ?
+ La Déclaration des droits de l'homme et du citoyen
- L'abolition de l'esclavage
- La Constitution des États-Unis
- Le Code noir
= Elle affirme que « les hommes naissent et demeurent libres et égaux en droits ».
? Qui proclame l'indépendance d'Haïti le 1er janvier 1804 ?
+ Dessalines
- Toussaint Louverture
- Bonaparte
- George Washington
= Toussaint Louverture est mort prisonnier en France en avril 1803.
? Quelle bataille de novembre 1803 décide de la victoire haïtienne ?
+ Vertières
- Waterloo
- Yorktown
- Valmy
= Les troupes françaises capitulent peu après.
? Qu'est-ce qui rend la révolution haïtienne unique ?
+ D'anciens esclaves créent un État indépendant
- Elle se déroule sans violence
- Elle est dirigée par le roi de France
- Elle maintient l'esclavage
= C'est la révolte d'esclaves qui aboutit à l'indépendance d'un pays.

# geographie-seconde-tectonique-relief
? Comment appelle-t-on le mouvement d'une plaque qui plonge sous une autre ?
+ La subduction
- La collision
- L'érosion
- L'ablation
= Elle provoque des séismes et du volcanisme, par exemple le long des Andes.
? Quelle chaîne de montagnes naît de la collision de deux continents ?
+ L'Himalaya
- Les Andes
- Les Mamelles de Dakar
- La dorsale de l'Atlantique
= L'Inde est entrée en collision avec l'Asie. Les Andes sont liées à une subduction.
? À quelle famille de roches le basalte appartient-il ?
+ Magmatique
- Sédimentaire
- Métamorphique
- Organique
= Il vient du refroidissement rapide de la lave.
? Quelles sont, dans l'ordre, les étapes de l'érosion ?
+ Ablation, transport, dépôt
- Dépôt, ablation, transport
- Transport, dépôt, ablation
- Ablation, dépôt, transport
= Les matériaux sont arrachés, déplacés, puis déposés.
? Qui propose la dérive des continents en 1912 ?
+ Alfred Wegener
- Hérodote
- Isaac Newton
- Lavoisier
= Son idée a longtemps été contestée. La théorie des plaques l'a complétée dans les années 1960.

# geographie-seconde-regions-naturelles
? Quel climat connaît des pluies presque toute l'année et une forêt dense ?
+ Équatorial
- Sahélien
- Méditerranéen
- Polaire
= On le trouve par exemple dans le bassin du Congo.
? Il fait $28$ °C au pied d'une montagne. Quelle température attend-on environ $1000$ m plus haut ?
+ $22$ °C
- $34$ °C
- $28$ °C
- $12$ °C
= La température baisse d'environ $6$ °C tous les $1000$ m : $28-6=22$ °C.
? Quel climat tempéré a des étés chauds et secs ?
+ Méditerranéen
- Océanique
- Équatorial
- Continental
= L'océanique est doux et humide. Le continental a des hivers froids et des étés chauds, souvent pluvieux.
? Quelle végétation trouve-t-on surtout dans la zone tropicale à deux saisons ?
+ La savane
- La toundra
- La forêt de sapins
- Aucune végétation
= La savane mêle de hautes herbes et des arbres, adaptés à la saison sèche.
? Pourquoi Dakar est-elle souvent moins chaude que Matam ?
+ L'océan et les alizés marins la rafraîchissent
- Elle est en haute montagne
- Elle est plus près du pôle Sud
- Il y pleut toute l'année
= Matam est loin de la mer et reçoit l'harmattan, chaud et sec.

# anglais-seconde-modals-comparatives
? Choose the correct sentence.
+ She can swim
- She can to swim
- She cans swim
- She can swims
= Après un modal, on met la base verbale, sans « to » ni « s ».
? "You ___ smoke in the classroom. It is forbidden."
+ mustn't
- don't have to
- should
- may
= « Forbidden » veut dire interdit, donc « mustn't ». « Don't have to » veut dire qu'on n'est pas obligé.
? "Gold is ___ silver."
+ more expensive than
- expensiver than
- more expensive as
- the most expensive
= « Expensive » est un adjectif long : more + adjectif + than.
? What is the comparative of "good"?
+ better
- gooder
- more good
- best
= C'est une forme irrégulière : good, better, the best.
? "Moussa is as tall ___ Fatou."
+ as
- than
- that
- like
= Pour l'égalité, on utilise « as » + adjectif + « as ».

# maths-premiere-limites-asymptotes
? Quelle est la limite de $\dfrac{6x+1}{2x-5}$ en $+\infty$ ?
+ $3$
- $6$
- $0$
- $+\infty$
= Je garde les termes de plus haut degré : $\dfrac{6x}{2x}=3$.
? Quelle est la limite de $-2x^3+x^2$ en $+\infty$ ?
+ $-\infty$
- $+\infty$
- $-2$
- $0$
= Le terme de plus haut degré est $-2x^3$, qui tend vers $-\infty$.
? Quelle est l'asymptote verticale de $f(x)=\dfrac{1}{x-4}$ ?
+ $x=4$
- $x=-4$
- $y=4$
- $y=0$
= Le dénominateur s'annule en $4$. La droite $y=0$ est l'asymptote horizontale.
? $f(x)=2x+1+\dfrac3x$. Quelle est son asymptote oblique ?
+ $y=2x+1$
- $y=2x$
- $y=2x+3$
- $y=3x+1$
= $f(x)-(2x+1)=\dfrac3x$, qui tend vers $0$ à l'infini.
? Quelle est la limite de $\dfrac{x+5}{x^2+1}$ en $+\infty$ ?
+ $0$
- $5$
- $1$
- $+\infty$
= $\dfrac{x}{x^2}=\dfrac1x$, qui tend vers $0$.

# maths-premiere-trigonometrie-equations
? À quoi est égal $\cos(a+b)$ ?
+ $\cos a\cos b-\sin a\sin b$
- $\cos a\cos b+\sin a\sin b$
- $\cos a+\cos b$
- $\sin a\cos b+\cos a\sin b$
= Le signe change : avec $a+b$, on a un moins. La dernière formule est celle de $\sin(a+b)$.
? On donne $\cos a=0{,}6$. Que vaut $\cos2a$ ?
+ $-0{,}28$
- $1{,}2$
- $0{,}28$
- $0{,}36$
= $\cos2a=2\cos^2a-1=2\times0{,}36-1=-0{,}28$.
? Quelles sont les solutions de $\cos x=\dfrac12$ dans $]-\pi\,;\pi]$ ?
+ $\dfrac\pi3$ et $-\dfrac\pi3$
- $\dfrac\pi3$ et $\dfrac{2\pi}3$
- $\dfrac\pi6$ et $-\dfrac\pi6$
- $\dfrac\pi3$ seulement
= $\cos x=\cos\dfrac\pi3$ donne $x=\pm\dfrac\pi3$, à un multiple de $2\pi$ près.
? Quelles sont les solutions de $\sin x=\dfrac12$ dans $[0\,;2\pi[$ ?
+ $\dfrac\pi6$ et $\dfrac{5\pi}6$
- $\dfrac\pi6$ et $\dfrac{11\pi}6$
- $\dfrac\pi3$ et $\dfrac{2\pi}3$
- $\dfrac\pi6$ seulement
= $\sin x=\sin\dfrac\pi6$ donne $x=\dfrac\pi6$ ou $x=\pi-\dfrac\pi6=\dfrac{5\pi}6$.
? À quoi est égal $\sin2a$ ?
+ $2\sin a\cos a$
- $2\sin a$
- $\sin^2a-\cos^2a$
- $2\cos^2a-1$
= On remplace $b$ par $a$ dans la formule de $\sin(a+b)$. $2\cos^2a-1$ est égal à $\cos2a$.

# maths-premiere-cercle-distance
? Quel est le centre du cercle $(x-1)^2+(y+4)^2=9$ ?
+ $(1;-4)$
- $(-1;4)$
- $(1;4)$
- $(-1;-4)$
= L'équation est $(x-a)^2+(y-b)^2=r^2$, et $y+4=y-(-4)$.
? Quel est le rayon du cercle $(x-1)^2+(y+4)^2=9$ ?
+ $3$
- $9$
- $81$
- $4{,}5$
= $r^2=9$, donc $r=3$.
? Quelle est la distance du point $M(1;2)$ à la droite $3x+4y-1=0$ ?
+ $2$
- $10$
- $0{,}4$
- $5$
= $d=\dfrac{|3+8-1|}{\sqrt{9+16}}=\dfrac{10}{5}=2$.
? Le centre d'un cercle de rayon $4$ est à la distance $4$ d'une droite. Que peut-on dire de la droite ?
+ Elle est tangente au cercle
- Elle coupe le cercle en deux points
- Elle ne touche pas le cercle
- Elle passe par le centre
= Comme $d=r$, il y a un seul point commun.
? Quel est le rayon du cercle $x^2+y^2-6x-7=0$ ?
+ $4$
- $16$
- $7$
- $3$
= $x^2-6x=(x-3)^2-9$. L'équation devient $(x-3)^2+y^2=16$, donc $r=4$.

# physique-premiere-calorimetrie
? Quelle chaleur faut-il pour chauffer $2$ kg d'eau de $20$ à $30$ °C ? On prend $c=4180$ J/(kg.°C).
+ $83\,600$ J
- $8360$ J
- $41\,800$ J
- $250\,800$ J
= $Q=mc\Delta\theta=2\times4180\times10=83\,600$ J.
? On mélange $100$ g d'eau à $10$ °C et $100$ g d'eau à $50$ °C, sans perte. Quelle est la température finale ?
+ $30$ °C
- $60$ °C
- $40$ °C
- $20$ °C
= Les masses sont égales, donc la température finale est la moyenne : $\dfrac{10+50}{2}=30$ °C.
? Pendant la fusion de la glace, sous pression constante, que fait la température ?
+ Elle reste la même
- Elle augmente
- Elle diminue
- Elle double
= La chaleur reçue sert au changement d'état, pas à l'échauffement.
? Quelle chaleur faut-il pour fondre $0{,}5$ kg de glace à $0$ °C ? On prend $L=3{,}3\times10^5$ J/kg.
+ $1{,}65\times10^5$ J
- $6{,}6\times10^5$ J
- $3{,}3\times10^5$ J
- $1{,}65\times10^4$ J
= $Q=mL=0{,}5\times3{,}3\times10^5=1{,}65\times10^5$ J.
? Dans quelle unité exprime-t-on une quantité de chaleur ?
+ Le joule
- Le degré Celsius
- Le watt
- Le newton
= La chaleur est une énergie. Le watt est une unité de puissance.

# physique-premiere-champ-electrique-condensateur
? La tension est de $100$ V entre deux plaques distantes de $2$ cm. Que vaut le champ électrique ?
+ $5000$ V/m
- $50$ V/m
- $200$ V/m
- $2$ V/m
= $E=\dfrac Ud=\dfrac{100}{0{,}02}=5000$ V/m. Il faut convertir les centimètres en mètres.
? Dans quel sens un électron est-il poussé dans un champ électrique ?
+ Dans le sens contraire au champ
- Dans le sens du champ
- Perpendiculairement au champ
- Il n'est pas poussé
= Sa charge est négative, donc $\vec F=q\vec E$ est de sens opposé à $\vec E$.
? Un condensateur de $5\ \mu$F est soumis à $100$ V. Quelle est sa charge ?
+ $5\times10^{-4}$ C
- $500$ C
- $5\times10^{-8}$ C
- $2\times10^{-2}$ C
= $Q=CU=5\times10^{-6}\times100=5\times10^{-4}$ C.
? Deux condensateurs de $2\ \mu$F et $3\ \mu$F sont en parallèle. Quelle est la capacité totale ?
+ $5\ \mu$F
- $1{,}2\ \mu$F
- $6\ \mu$F
- $2{,}5\ \mu$F
= En parallèle, les capacités s'additionnent : $2+3=5\ \mu$F. En série, on trouverait $1{,}2\ \mu$F.
? On double la tension aux bornes d'un condensateur. Par combien son énergie est-elle multipliée ?
+ $4$
- $2$
- $8$
- $1$
= $W=\dfrac12CU^2$ : l'énergie varie comme le carré de la tension.

# physique-premiere-lentilles
? Une lentille a une distance focale de $0{,}2$ m. Quelle est sa vergence ?
+ $5$ dioptries
- $0{,}2$ dioptrie
- $20$ dioptries
- $2$ dioptries
= $C=\dfrac1{f'}=\dfrac1{0{,}2}=5$ dioptries.
? Que fait un rayon qui passe par le centre optique d'une lentille mince ?
+ Il n'est pas dévié
- Il passe par le foyer image
- Il ressort parallèle à l'axe
- Il revient en arrière
= C'est le rayon le plus simple à tracer.
? Un objet est à $20$ cm devant une lentille de distance focale $10$ cm. À quelle distance de la lentille se forme l'image ?
+ $20$ cm
- $10$ cm
- $6{,}7$ cm
- $30$ cm
= $\dfrac1{\overline{OA'}}=\dfrac1{10}-\dfrac1{20}=\dfrac1{20}$, donc $\overline{OA'}=20$ cm.
? Le grandissement vaut $-2$. Comment est l'image ?
+ Renversée et deux fois plus grande
- Droite et deux fois plus grande
- Renversée et deux fois plus petite
- Droite et deux fois plus petite
= Le signe moins indique qu'elle est renversée, et la valeur $2$ donne le rapport des tailles.
? Avec quelle lentille corrige-t-on la myopie ?
+ Divergente
- Convergente
- Un verre plat
- Une loupe
= L'œil myope converge trop : l'image d'un objet lointain se forme avant la rétine.

# chimie-premiere-piles-electrolyse
? Dans la pile Daniell, que se passe-t-il à l'électrode de zinc ?
+ Le zinc est oxydé
- Le zinc est réduit
- Du cuivre se dépose
- Rien
= $\mathrm{Zn\to Zn^{2+}+2e^-}$ : le zinc perd des électrons.
? Quel est le pôle positif de la pile Daniell ?
+ Le cuivre
- Le zinc
- Le pont salin
- Le fil
= Les électrons partent du zinc, pôle négatif, et arrivent au cuivre.
? On donne $E^0=0{,}80$ V pour $\mathrm{Ag^+/Ag}$ et $-0{,}76$ V pour $\mathrm{Zn^{2+}/Zn}$. Quelle est la tension standard de cette pile ?
+ $1{,}56$ V
- $0{,}04$ V
- $0{,}80$ V
- $-0{,}76$ V
= $E=0{,}80-(-0{,}76)=1{,}56$ V.
? Un courant de $0{,}5$ A circule pendant $10$ minutes. Quelle quantité d'électricité a circulé ?
+ $300$ C
- $5$ C
- $20$ C
- $1200$ C
= $Q=It=0{,}5\times600=300$ C. Il faut convertir les minutes en secondes.
? Quelle réaction a toujours lieu à la cathode ?
+ Une réduction
- Une oxydation
- Une combustion
- Une neutralisation
= C'est vrai dans la pile et dans l'électrolyse. L'oxydation a lieu à l'anode.

# svt-premiere-respiration-fermentation
? Où se déroule la glycolyse ?
+ Dans le cytoplasme
- Dans la mitochondrie
- Dans le noyau
- Dans le chloroplaste
= Le cycle de Krebs et la chaîne respiratoire, eux, se déroulent dans la mitochondrie.
? Quel gaz la cellule utilise-t-elle pour respirer ?
+ Le dioxygène
- Le dioxyde de carbone
- Le diazote
- Le dihydrogène
= Le dioxyde de carbone est rejeté.
? Combien d'ATP une fermentation donne-t-elle par molécule de glucose ?
+ $2$
- $36$
- $0$
- $12$
= Seule la glycolyse en produit. La respiration en donne beaucoup plus.
? Que produit la fermentation alcoolique ?
+ De l'éthanol et du dioxyde de carbone
- De l'acide lactique seulement
- De l'eau et du dioxygène
- Du glucose et de l'amidon
= Ce dioxyde de carbone fait lever la pâte à pain.
? Quelle étape est commune à la respiration et à la fermentation ?
+ La glycolyse
- Le cycle de Krebs
- La chaîne respiratoire
- La photosynthèse
= Elle transforme le glucose en pyruvate, avec ou sans dioxygène.

# svt-premiere-enzymes
? Quel est le rôle d'une enzyme ?
+ Accélérer une réaction
- Fournir de l'énergie à la cellule
- Transporter le dioxygène
- Stocker l'information génétique
= C'est un biocatalyseur : elle se retrouve intacte à la fin.
? Que devient une enzyme que l'on fait bouillir ?
+ Elle est dénaturée et ne marche plus
- Elle devient plus rapide
- Elle se multiplie
- Elle s'arrête, puis repart une fois refroidie
= La chaleur détruit la forme du site actif. C'est le froid qui arrête l'enzyme de façon réversible.
? Quel pH convient le mieux à la pepsine de l'estomac ?
+ $2$
- $7$
- $9$
- $12$
= L'estomac est très acide. L'amylase de la salive préfère un pH proche de $7$.
? Que devient l'eau iodée en présence d'amidon ?
+ Bleu-noir
- Rouge brique
- Incolore
- Verte
= Le rouge brique apparaît avec la liqueur de Fehling chauffée et un sucre réducteur.
? En quoi les protéines sont-elles transformées à la fin de la digestion ?
+ En acides aminés
- En glucose
- En acides gras
- En amidon
= Le glucose vient de l'amidon et les acides gras viennent des lipides.

# francais-premiere-argumentation
? Comment appelle-t-on l'opinion défendue dans un texte argumentatif ?
+ La thèse
- Le thème
- L'exemple
- Le connecteur
= Le thème est le sujet dont on parle. La thèse est ce que l'auteur en pense.
? À quoi s'adresse-t-on quand on cherche à convaincre ?
+ À la raison
- Aux sentiments
- À l'imagination
- À la mémoire
= Persuader, c'est toucher les sentiments. Un bon texte fait souvent les deux.
? « Certes, le sport fatigue, mais il rend plus fort. » Quel procédé reconnaît-on ?
+ Une concession
- Un raisonnement par l'absurde
- Une fable
- Une induction
= On accorde un point à l'adversaire avant de lui répondre.
? Laquelle de ces formes est une argumentation indirecte ?
+ La fable
- L'essai
- Le discours politique
- L'article d'opinion
= La fable raconte une histoire, et la morale fait passer l'idée.
? Quel connecteur exprime une opposition ?
+ Cependant
- De plus
- Ainsi
- Car
= « De plus » ajoute, « ainsi » introduit un exemple ou une conséquence, « car » exprime la cause.

# francais-premiere-classicisme-lumieres
? Quelles sont les trois unités du théâtre classique ?
+ Action, temps, lieu
- Action, ton, décor
- Héros, temps, rime
- Lieu, musique, costume
= L'action principale est unique, elle dure environ un jour et se passe dans un seul lieu.
? Qui a écrit *Candide* ?
+ Voltaire
- Rousseau
- Montesquieu
- Racine
= Ce conte philosophique paraît en 1759.
? Quelle idée Montesquieu défend-il dans *De l'esprit des lois* ?
+ La séparation des pouvoirs
- Le pouvoir absolu du roi
- Le retour à la vie sauvage
- La règle des trois unités
= Pour lui, un pouvoir doit pouvoir arrêter un autre pouvoir, afin de protéger la liberté.
? Quel idéal caractérise le classicisme ?
+ L'ordre et la mesure
- Le rêve et l'inconscient
- La révolte et l'excès
- La description de la misère ouvrière
= Le rêve et l'inconscient renvoient au surréalisme. La misère ouvrière est un sujet du naturalisme.
? Qui dirige l'*Encyclopédie* avec d'Alembert ?
+ Diderot
- Molière
- Corneille
- La Fontaine
= Le premier volume paraît en 1751. Les trois autres sont des auteurs du XVIIe siècle.

# histoire-premiere-premiere-guerre-mondiale
? Quel événement déclenche la crise de l'été 1914 ?
+ L'assassinat de François-Ferdinand à Sarajevo
- L'invasion de la Pologne
- La révolution russe
- La bataille de Verdun
= Il a lieu le 28 juin 1914. L'invasion de la Pologne déclenche la Seconde Guerre mondiale.
? Qui est élu député du Sénégal en 1914 ?
+ Blaise Diagne
- Lamine Guèye
- Léopold Sédar Senghor
- Lat Dior
= Il est le premier Africain noir élu à la Chambre des députés française.
? Que se passe-t-il le 11 novembre 1918 ?
+ L'armistice est signé
- Le traité de Versailles est signé
- Les États-Unis entrent en guerre
- La SDN est dissoute
= Les combats s'arrêtent. Le traité de Versailles est signé le 28 juin 1919.
? Que deviennent le Togo et le Cameroun allemands après la guerre ?
+ Des mandats français et britanniques
- Des États indépendants
- Des colonies portugaises
- Des colonies russes
= L'Allemagne perd toutes ses colonies. La SDN confie ces territoires aux vainqueurs.
? Quelle organisation est créée après la guerre pour maintenir la paix ?
+ La Société des Nations
- L'ONU
- L'Union africaine
- L'OTAN
= L'ONU la remplace après la Seconde Guerre mondiale.

# histoire-premiere-entre-deux-guerres
? Qui dirige les bolcheviks lors de la révolution d'octobre 1917 ?
+ Lénine
- Nicolas II
- Mussolini
- Roosevelt
= Nicolas II est le tsar, qui a abdiqué quelques mois plus tôt.
? Où la crise de 1929 commence-t-elle ?
+ À la Bourse de New York
- À la Bourse de Londres
- À Berlin
- À Moscou
= Le 24 octobre 1929, le cours des actions s'effondre : c'est le « jeudi noir ».
? Comment s'appelle la politique de Roosevelt contre la crise ?
+ Le New Deal
- Le plan Marshall
- La NEP
- Le plan quinquennal
= Le plan Marshall aide l'Europe après 1947. La NEP et les plans quinquennaux concernent l'URSS.
? Comment Hitler arrive-t-il au pouvoir en janvier 1933 ?
+ Il est nommé chancelier
- Il fait un coup d'État militaire
- Il hérite du trône
- Il est placé par la SDN
= Il est nommé légalement, puis il supprime les libertés en quelques mois.
? Quel pays l'Italie fasciste attaque-t-elle en 1935 ?
+ L'Éthiopie
- La Mandchourie
- La Pologne
- Le Sénégal
= La SDN vote des sanctions trop faibles. La Mandchourie, elle, est envahie par le Japon en 1931.

# histoire-premiere-resistances-africaines
? Où Lat Dior meurt-il en 1886 ?
+ À Dekheulé
- À Adoua
- À Danki
- À Tombouctou
= Le damel du Kajoor s'opposait au chemin de fer Dakar-Saint-Louis.
? Quelle forme de résistance Cheikh Ahmadou Bamba choisit-il ?
+ Une résistance non violente
- Une guerre de guérilla
- Une alliance avec l'armée coloniale
- Une attaque de Saint-Louis
= Il résiste par la foi, le travail et l'enseignement. Il est pourtant exilé au Gabon en 1895.
? Quel souverain africain bat une armée européenne à Adoua en 1896 ?
+ Ménélik II
- Béhanzin
- Samory Touré
- Lat Dior
= L'empereur d'Éthiopie bat l'armée italienne et préserve l'indépendance de son pays.
? Quelle région Aline Sitoé Diatta appelle-t-elle à résister ?
+ La Casamance
- Le Fouta Toro
- Le Kajoor
- Le Dahomey
= Elle demande de refuser l'impôt et les cultures imposées. Elle meurt en exil en 1944.
? Laquelle de ces actions est une résistance passive ?
+ Refuser de payer l'impôt
- Attaquer un fort
- Livrer une bataille
- Poser une embuscade
= La résistance passive passe par le refus ou la fuite, sans combat.

# geographie-premiere-inegalites-developpement
? Quels éléments l'IDH prend-il en compte ?
+ La santé, l'éducation et le revenu
- Le climat, le relief et le sol
- L'armée, la police et la justice
- Le nombre d'habitants et la superficie
= Il est compris entre $0$ et $1$. Plus il est proche de $1$, plus le développement humain est élevé.
? Un pays produit $20$ milliards de dollars et compte $10$ millions d'habitants. Quel est son PIB par habitant ?
+ $2000$ dollars
- $200$ dollars
- $20\,000$ dollars
- $500$ dollars
= $\dfrac{20\times10^9}{10\times10^6}=2000$ dollars par habitant.
? Qu'est-ce que l'échange inégal ?
+ Vendre des matières premières et acheter des produits transformés plus chers
- Échanger des produits de même valeur
- Refuser tout commerce avec l'étranger
- Vendre seulement à ses voisins
= Le pays pauvre dépend alors de prix qu'il ne fixe pas.
? En quelle année la CEDEAO est-elle créée ?
+ $1975$
- $1960$
- $1994$
- $2002$
= Elle est créée par le traité de Lagos. L'UEMOA date de 1994.
? Quelle est la différence entre croissance et développement ?
+ La croissance mesure la richesse, le développement concerne aussi les conditions de vie
- Il n'y en a aucune
- La croissance concerne la population, le développement la superficie
- Le développement se mesure seulement avec le PIB
= Un pays peut s'enrichir sans que l'école ou la santé s'améliorent pour tous.

# geographie-premiere-agriculture-tropicale
? À quoi servent d'abord les cultures vivrières ?
+ À nourrir la famille et le pays
- À être exportées vers l'Europe
- À fabriquer des vêtements
- À nourrir les usines
= Le mil et le sorgho en sont des exemples au Sénégal.
? Laquelle de ces cultures est surtout commerciale ?
+ Le coton
- Le mil
- Le sorgho
- Le fonio
= Le coton est vendu pour l'industrie textile. Les trois autres sont d'abord des céréales vivrières.
? Comment appelle-t-on le déplacement saisonnier des troupeaux ?
+ La transhumance
- La jachère
- L'irrigation
- La riziculture
= Les éleveurs cherchent de l'eau et de l'herbe selon les saisons.
? Dans quelle zone du Sénégal le maraîchage est-il très développé ?
+ Les Niayes
- Le Ferlo
- Les collines de Kédougou
- Le désert
= Cette bande proche de la côte, entre Dakar et Saint-Louis, a de l'eau à faible profondeur et un climat plus doux.
? Quel est le principal danger de la surpêche ?
+ L'épuisement des poissons
- La baisse du niveau de la mer
- La hausse du nombre de poissons
- La disparition des vagues
= On pêche plus vite que les poissons ne se reproduisent. Les pêcheurs artisanaux en souffrent aussi.

# geographie-premiere-ville-urbanisation
? Un pays a $18$ millions d'habitants, dont $9$ millions en ville. Quel est son taux d'urbanisation ?
+ $50\,\%$
- $9\,\%$
- $2\,\%$
- $27\,\%$
= $\dfrac9{18}\times100=50\,\%$.
? Comment appelle-t-on le départ des campagnes vers la ville ?
+ L'exode rural
- La transhumance
- L'accroissement naturel
- Le secteur informel
= Il explique une partie de la croissance des villes, avec l'accroissement naturel.
? Quelle est la fonction principale de Touba ?
+ Religieuse
- Militaire
- Minière
- Portuaire
= C'est la ville sainte du mouridisme. Elle a aussi une forte activité commerciale.
? Comment l'urbanisation de l'Afrique se distingue-t-elle de celle de l'Europe ?
+ Elle est plus récente et plus rapide
- Elle est plus ancienne et plus lente
- Elle est terminée
- Elle ne concerne pas les capitales
= L'Europe s'est urbanisée surtout au XIXe siècle, avec l'industrie.
? Qu'est-ce que le secteur informel ?
+ Des activités peu ou pas déclarées
- L'ensemble des usines
- Le travail des fonctionnaires
- Les métiers de l'informatique
= Petits commerces, réparation, transport : il fait vivre beaucoup de familles, souvent sans protection sociale.

# anglais-premiere-relatives-gerund
? "The girl ___ brother is a doctor lives here."
+ whose
- who
- which
- where
= « Whose » exprime la possession : le frère de la fille.
? "I enjoy ___ novels."
+ reading
- to read
- read
- to reading
= Après « enjoy », on met toujours la forme en -ing.
? "She decided ___ medicine."
+ to study
- studying
- study
- to studying
= Après « decide », on met « to » + base verbale.
? What does "He stopped to talk" mean?
+ Il s'est arrêté pour parler
- Il a arrêté de parler
- Il n'a jamais parlé
- Il parle sans s'arrêter
= « He stopped talking » voudrait dire qu'il a arrêté de parler.
? "He is good at ___."
+ swimming
- swim
- to swim
- swam
= Après une préposition comme « at », le verbe prend -ing.
