# maths-seconde-intervalles-valeur-absolue | Maths | S et L | Intervalles et valeur absolue
> Lire un intervalle, encadrer un nombre et résoudre une équation avec une valeur absolue.
## L'essentiel
- $[a;b]$ contient ses bornes, $]a;b[$ ne les contient pas.
- L'infini n'est jamais inclus : on écrit $[a;+\infty[$.
- $|x|$ est la distance entre $x$ et $0$. Elle n'est jamais négative.
- $|x-a|$ est la distance entre $x$ et $a$.
## À savoir par cœur (avec $r>0$)
$$|x-a|=r \iff x=a-r \text{ ou } x=a+r$$
$$|x-a|\le r \iff a-r\le x\le a+r$$
$$|x-a|\ge r \iff x\le a-r \text{ ou } x\ge a+r$$
$$\sqrt{x^2}=|x|$$
! Quand tu multiplies une inégalité par un nombre négatif, le sens change.
! $|x|=-3$ n'a aucune solution : une distance n'est pas négative.
? Résous $|x-3|\le 2$.
= La distance entre $x$ et $3$ est au plus $2$, donc $3-2\le x\le 3+2$. L'ensemble des solutions est $S=[1;5]$.

# maths-seconde-equation-second-degre | Maths | S | L'équation du second degré
> Calculer le discriminant et trouver les racines sans se tromper.
## L'essentiel
On résout $ax^2+bx+c=0$ avec $a\neq 0$. On calcule d'abord le discriminant :
$$\Delta=b^2-4ac$$
- Si $\Delta>0$ : deux solutions distinctes.
- Si $\Delta=0$ : une solution double $x_0=-\dfrac{b}{2a}$.
- Si $\Delta<0$ : aucune solution dans $\mathbb{R}$.
$$x_1=\frac{-b-\sqrt{\Delta}}{2a}\qquad x_2=\frac{-b+\sqrt{\Delta}}{2a}$$
## Somme et produit des racines
$$x_1+x_2=-\frac{b}{a}\qquad x_1x_2=\frac{c}{a}$$
Sers-t'en pour vérifier ton résultat.
! Si $b$ est négatif, mets des parenthèses : pour $b=-5$, on a $b^2=(-5)^2=25$.
? Résous $x^2-5x+6=0$.
= $\Delta=(-5)^2-4\times1\times6=1$. Donc $x_1=\dfrac{5-1}{2}=2$ et $x_2=\dfrac{5+1}{2}=3$. Vérification : la somme vaut $5$ et le produit vaut $6$. $S=\{2;3\}$.

# maths-seconde-vecteurs-barycentre | Maths | S | Vecteurs et barycentre
> La relation de Chasles, la colinéarité et le barycentre de deux points.
## Vecteurs
- Relation de Chasles : $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$.
- $\overrightarrow{AB}\,(x_B-x_A\,;\,y_B-y_A)$.
- $\vec u(x;y)$ et $\vec v(x';y')$ sont colinéaires si et seulement si $xy'-yx'=0$.
- $I$ est le milieu de $[AB]$ si et seulement si $\overrightarrow{IA}+\overrightarrow{IB}=\vec 0$.
## Barycentre
Si $\alpha+\beta\neq0$, le barycentre $G$ de $(A,\alpha)$ et $(B,\beta)$ est l'unique point tel que :
$$\alpha\overrightarrow{GA}+\beta\overrightarrow{GB}=\vec0$$
$$\overrightarrow{AG}=\frac{\beta}{\alpha+\beta}\overrightarrow{AB}$$
Pour tout point $M$ : $\alpha\overrightarrow{MA}+\beta\overrightarrow{MB}=(\alpha+\beta)\overrightarrow{MG}$.
! Vérifie toujours que la somme des coefficients n'est pas nulle. Sinon, le barycentre n'existe pas.
? Place le barycentre $G$ de $(A,2)$ et $(B,1)$.
= La somme vaut $3\neq0$, donc $G$ existe. $\overrightarrow{AG}=\dfrac{1}{3}\overrightarrow{AB}$ : $G$ est sur $[AB]$, au tiers en partant de $A$. Il est plus près du point qui a le plus grand coefficient.

# maths-seconde-trigonometrie | Maths | S | Trigonométrie : cosinus, sinus, tangente
> Les valeurs à connaître et la relation qui permet de passer du sinus au cosinus.
## À savoir par cœur
| Angle | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ |
| cos | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ |
| sin | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ |
$$\cos^2x+\sin^2x=1\qquad \tan x=\frac{\sin x}{\cos x}$$
## Angles associés
- $\cos(-x)=\cos x$ et $\sin(-x)=-\sin x$.
- $\cos(\pi-x)=-\cos x$ et $\sin(\pi-x)=\sin x$.
- Conversion : $180°=\pi$ radians.
! Après avoir trouvé $\cos^2x$, regarde le quadrant pour choisir le signe du cosinus.
? On sait que $\sin x=\dfrac35$ et $x\in\left[\dfrac{\pi}{2};\pi\right]$. Calcule $\cos x$ et $\tan x$.
= $\cos^2x=1-\dfrac{9}{25}=\dfrac{16}{25}$. Sur cet intervalle, le cosinus est négatif, donc $\cos x=-\dfrac45$ et $\tan x=-\dfrac34$.

# physique-seconde-poids-masse | Physique-Chimie | S | Poids, masse et forces
> Ne plus confondre le poids et la masse, et savoir écrire un équilibre.
## L'essentiel
- La **masse** $m$ est la quantité de matière. Elle s'exprime en kilogrammes et ne change pas selon le lieu.
- Le **poids** $P$ est une force exercée par la Terre. Il s'exprime en newtons et dépend du lieu.
$$P=m\,g$$
- Le poids est vertical, dirigé vers le bas, appliqué au centre de gravité.
- On décrit une force par son point d'application, sa direction, son sens et son intensité.
## Équilibre sous deux forces
Un solide soumis à deux forces ne peut être en équilibre que si elles ont la même droite d'action, la même intensité et des sens opposés : $\vec F_1+\vec F_2=\vec0$.
## Ressort
$$T=k\,x\quad(T\text{ en N},\ k\text{ en N/m},\ x\text{ allongement en m})$$
! Convertis toujours la masse en kg et l'allongement en m avant de calculer.
? Un élève a une masse de $50$ kg. Calcule son poids sur la Terre ($g=9{,}8$ N/kg) puis sur la Lune ($g=1{,}6$ N/kg).
= Terre : $P=50\times9{,}8=490$ N. Lune : $P=50\times1{,}6=80$ N. Sa masse reste $50$ kg dans les deux cas.

# physique-seconde-courant-tension-ohm | Physique-Chimie | S | Courant, tension et loi d'Ohm
> Les lois des circuits et l'association des conducteurs ohmiques.
## L'essentiel
- L'intensité $I$ se mesure avec un ampèremètre branché **en série**, en ampères.
- La tension $U$ se mesure avec un voltmètre branché **en dérivation**, en volts.
@ circuit-ohm
$$U=R\,I$$
| | En série | En dérivation |
| Intensité | la même partout | les intensités s'ajoutent |
| Tension | les tensions s'ajoutent | la même aux bornes |
| Résistance | $R=R_1+R_2$ | $\frac1R=\frac1{R_1}+\frac1{R_2}$ |
! La loi d'Ohm s'applique à un conducteur ohmique, pas à une pile ni à un moteur.
? Deux résistances $R_1=100\ \Omega$ et $R_2=140\ \Omega$ sont en série sous $12$ V. Calcule $I$, $U_1$ et $U_2$.
= $R=240\ \Omega$, donc $I=\dfrac{12}{240}=0{,}05$ A. $U_1=100\times0{,}05=5$ V et $U_2=140\times0{,}05=7$ V. On vérifie : $5+7=12$ V.

# chimie-seconde-mole-concentration | Physique-Chimie | S | La mole et la concentration
> Passer d'une masse à une quantité de matière, puis préparer une solution.
## L'essentiel
Une mole contient $6{,}02\times10^{23}$ entités (nombre d'Avogadro).
$$n=\frac{m}{M}\qquad n=\frac{V_{gaz}}{V_m}\qquad C=\frac{n}{V}$$
- $m$ en g, $M$ en g/mol, $n$ en mol, $V$ en L, $C$ en mol/L.
- La masse molaire d'une molécule est la somme des masses molaires de ses atomes.
## Dilution
La quantité de soluté ne change pas :
$$C_iV_i=C_fV_f$$
! Le volume de la solution doit être en litres : $500$ mL $=0{,}5$ L.
? On dissout $5{,}85$ g de chlorure de sodium ($M=58{,}5$ g/mol) pour obtenir $500$ mL de solution. Quelle est la concentration ?
= $n=\dfrac{5{,}85}{58{,}5}=0{,}1$ mol. $C=\dfrac{0{,}1}{0{,}5}=0{,}2$ mol/L.

# svt-seconde-photosynthese | SVT | S et L | La photosynthèse
> Comment une plante verte fabrique sa matière organique avec la lumière.
## L'essentiel
- La photosynthèse a lieu dans les **chloroplastes**, qui contiennent la **chlorophylle**.
- La plante prend du dioxyde de carbone par les **stomates**, et de l'eau et des sels minéraux par les racines.
- Elle produit des glucides et rejette du dioxygène.
$$6\,\mathrm{CO_2}+6\,\mathrm{H_2O}\xrightarrow{\text{lumière}}\mathrm{C_6H_{12}O_6}+6\,\mathrm{O_2}$$
## Conditions
- De la lumière, de la chlorophylle, du $\mathrm{CO_2}$ et de l'eau.
- Le glucose est souvent mis en réserve sous forme d'**amidon**, que l'eau iodée colore en bleu-violet.
@ elodee-amidon
## À quoi ça sert
Les végétaux verts sont des **producteurs primaires** : ils sont à la base de la plupart des chaînes alimentaires.
! La plante respire jour et nuit. À la lumière, la photosynthèse est en général plus forte et masque la respiration.
? On cache une partie d'une feuille au soleil. Après décoloration, l'eau iodée ne colore que la partie éclairée. Que conclure ?
= L'amidon n'est présent que dans la partie éclairée : la lumière est nécessaire à la synthèse de l'amidon, donc à la photosynthèse.

# svt-seconde-ecosysteme | SVT | S et L | L'écosystème et les chaînes alimentaires
> Biotope, biocénose et circulation de la matière et de l'énergie.
## Définitions
- **Biotope** : le milieu de vie (sol, eau, climat, lumière).
- **Biocénose** : l'ensemble des êtres vivants de ce milieu.
- **Écosystème** : le biotope, la biocénose et leurs relations. Exemples : une mare, la mangrove du Saloum, une savane.
## Les niveaux trophiques
- **Producteurs** : les végétaux chlorophylliens.
- **Consommateurs** : herbivores (1er ordre), carnivores (2e ordre et plus).
- **Décomposeurs** : bactéries et champignons, qui transforment la matière organique en matière minérale.
## À retenir
- La matière est recyclée, alors que l'énergie se perd en grande partie à chaque niveau, surtout sous forme de chaleur.
- Déforestation, feux de brousse, surpâturage et pollution déséquilibrent l'écosystème.
! Dans une chaîne, la flèche signifie « est mangé par » : herbe → criquet → oiseau.
? Dans la chaîne mil → criquet → oiseau, que se passe-t-il d'abord si tous les oiseaux disparaissent ?
= Les criquets, qui ont moins de prédateurs, se multiplient. Ils mangent davantage de mil et la récolte baisse. Une chaîne est un équilibre : toucher un maillon touche les autres.

# francais-seconde-figures-de-style | Français | L et S | Les figures de style
> Reconnaître la figure, puis surtout expliquer son effet.
## Les plus utiles
- **Comparaison** : deux éléments rapprochés avec un outil (comme, tel, pareil à).
- **Métaphore** : la même idée sans outil de comparaison.
- **Personnification** : on prête un comportement humain à une chose ou à un animal.
- **Hyperbole** : une exagération.
- **Litote** : dire moins pour faire entendre plus (« Ce n'est pas mauvais »).
- **Euphémisme** : adoucir une réalité dure (« Il nous a quittés »).
- **Antithèse** : deux idées opposées dans une même phrase.
- **Oxymore** : deux mots contraires côte à côte (« un silence assourdissant »).
- **Anaphore** : répéter le même mot en début de vers ou de phrase.
- **Métonymie** : nommer une chose par une autre qui lui est liée (« boire un verre »).
## Méthode en 3 temps
- Je cite le passage.
- Je nomme la figure.
- J'explique l'effet : ce qu'elle fait voir ou ressentir.
! Nommer la figure sans expliquer son effet ne rapporte presque rien.
? Analyse : « La nuit avalait les cases du village. »
= C'est une personnification, avec une métaphore : la nuit « avale » comme un être vivant. L'effet est inquiétant : le village semble disparaître, englouti par l'obscurité.

# histoire-seconde-ghana-mali-songhai | Histoire-Géo | L et S | Ghana, Mali, Songhaï : les empires du Soudan médiéval
> Trois grands empires, leurs chefs, leurs richesses et leur chute.
## Les repères
| Empire | Figures | Repères |
| Ghana | le Ghana (titre du souverain) | apogée vers le Xe et le XIe siècle, capitale : Koumbi Saleh |
| Mali | Soundiata Keïta, Mansa Moussa | bataille de Kirina vers 1235, pèlerinage à La Mecque en 1324 |
| Songhaï | Sonni Ali Ber, Askia Mohamed | capitale : Gao, défaite de Tondibi en 1591 |
## Organisation
- **Politique** : un souverain puissant, un conseil, des provinces confiées à des gouverneurs ou à des rois vassaux.
- **Économie** : agriculture, élevage, artisanat et surtout le **commerce transsaharien** (or, sel, esclaves, tissus).
- **Société** : nobles, hommes libres, gens de métier et captifs.
- **Religion et culture** : l'islam progresse dans les cours et les villes, les religions traditionnelles demeurent. Tombouctou devient un grand centre du savoir.
@ mansa-moussa
## Pourquoi ils tombent
Querelles de succession, révoltes de provinces et attaques extérieures. Les Marocains battent les Songhaï à Tondibi grâce aux armes à feu.
! Le Ghana médiéval se trouvait entre la Mauritanie et le Mali actuels, pas dans le Ghana d'aujourd'hui.
? Pourquoi le commerce transsaharien a-t-il renforcé ces empires ?
= Les souverains contrôlaient les routes et taxaient les marchandises. L'or échangé contre le sel et les chevaux finançait l'armée et l'administration. Les échanges ont aussi apporté l'islam, l'écriture arabe et des contacts avec le monde musulman.

# histoire-seconde-traite-atlantique | Histoire-Géo | L et S | La traite atlantique
> Origines, fonctionnement, conséquences et abolition.
## Origines
- Du XVe au XIXe siècle, des Européens déportent des Africains vers les Amériques.
- Cause principale : le besoin de main-d'œuvre dans les plantations et les mines.
## Le commerce triangulaire
- **Europe → Afrique** : armes, tissus, alcool, objets en métal.
- **Afrique → Amérique** : les captifs, dans des conditions inhumaines (le « passage du milieu »).
- **Amérique → Europe** : sucre, coton, tabac, café.
## Conséquences
- Environ 12,5 millions d'Africains embarqués, selon les estimations des historiens, et près de 2 millions morts pendant la traversée.
- En Afrique : pertes humaines, guerres, insécurité, économies désorganisées.
- En Europe : enrichissement de ports comme Nantes, Bordeaux et Liverpool.
- En Amérique : naissance de sociétés et de cultures afro-américaines.
## L'abolition
- 1804 : indépendance d'Haïti, née d'une révolte d'esclaves.
- 1807 : le Royaume-Uni interdit la traite.
- 1848 : la France abolit définitivement l'esclavage dans ses colonies.
! Ne confonds pas l'abolition de la **traite** (le commerce) et celle de l'**esclavage** (la condition).
? Cite deux conséquences de la traite en Afrique et explique-les brièvement.
= Démographique : le continent perd surtout des jeunes adultes, donc des bras et des familles. Politique : la recherche de captifs alimente les guerres entre royaumes et l'insécurité.

# geographie-seconde-mouvements-terre-climats | Histoire-Géo | L et S | Les mouvements de la Terre et les climats
> Pourquoi il y a le jour et la nuit, les saisons et des climats différents.
## Deux mouvements
- **Rotation** : la Terre tourne sur elle-même d'ouest en est, en environ 24 heures. Conséquence : le jour et la nuit, et les fuseaux horaires (15° par heure).
- **Révolution** : elle tourne autour du Soleil en environ 365 jours et 6 heures. Avec l'**inclinaison de l'axe**, elle explique les saisons.
## Dates clés (hémisphère nord)
- Équinoxes : vers le 20 mars et le 22 septembre (jour = nuit).
- Solstices : vers le 21 juin (jour le plus long) et le 21 décembre (jour le plus court).
@ saisons
## Facteurs du climat
- La latitude, l'altitude, la proximité de la mer et la circulation des vents.
- Au Sénégal, l'**alizé** domine en saison sèche. La **mousson** apporte les pluies de l'hivernage.
- Les éléments du climat : température, précipitations, vents, pression, humidité.
! Les saisons ne viennent pas de la distance entre la Terre et le Soleil, mais de l'inclinaison de l'axe.
? Il est 12 h à Dakar (méridien 0 pour l'heure). Quelle heure est-il dans un pays situé trois fuseaux à l'est ?
= Vers l'est, on ajoute une heure par fuseau : $12+3=15$ h.

# anglais-seconde-tenses | Anglais | L et S | Les temps essentiels en anglais
> Choisir le bon temps grâce aux petits mots de la phrase.
## Le tableau à retenir
| Temps | Forme | Indices |
| Present simple | she works | every day, often, always |
| Present continuous | she is working | now, at the moment |
| Past simple | she worked, she went | yesterday, last week, in 2020, ago |
| Present perfect | she has worked | since, for, already, yet, ever |
| Future | she will work | tomorrow, next year |
## Questions et négations
- Present simple : **Do / Does** you work? She **doesn't** work.
- Past simple : **Did** she go? She **didn't go**.
## For ou since ?
- **for** + une durée : for three years.
- **since** + un point de départ : since 2022.
! Après « did », « does » et « didn't », le verbe reste à la base verbale : she didn't **go**, jamais « didn't went ».
? Complete: "Awa (live) in Thiès since 2019. Last year she (visit) Gorée."
= Awa **has lived** in Thiès since 2019 (l'action continue). Last year she **visited** Gorée (action terminée, datée).
