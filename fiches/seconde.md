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

# histoire-seconde-egypte-pharaonique | Histoire-Géo | L et S | La civilisation de l'Égypte pharaonique
> Le Nil, le pharaon, la société, les croyances et la place de l'Égypte en Afrique.
## Le cadre
- L'Égypte est « un don du Nil », selon **Hérodote** : la crue dépose un limon fertile au milieu du désert.
- Vers 3100 avant J.-C., la Haute-Égypte et la Basse-Égypte sont unies. La tradition attribue cette union à **Ménès**, souvent identifié à Narmer.
## Les grandes périodes
| Période | Repère |
| Ancien Empire | les grandes pyramides, dont celle de Khéops |
| Moyen Empire | le royaume est réunifié autour de Thèbes |
| Nouvel Empire | Hatchepsout, Akhenaton, Ramsès II |
L'Égypte est conquise par Alexandre le Grand en 332 avant J.-C., puis par Rome en 30 avant J.-C.
## Organisation
- **Politique** : le **pharaon** est roi et lien avec les dieux. Le **vizir** dirige l'administration, avec l'aide des **scribes**.
- **Société** : prêtres, hauts fonctionnaires, scribes, soldats, artisans, paysans (la majorité), esclaves.
- **Économie** : agriculture irriguée, artisanat, échanges avec la Nubie et la Méditerranée.
## Croyances et savoirs
- Religion **polythéiste** : Rê, Osiris, Isis. La croyance en une vie après la mort explique la **momification** et les tombeaux.
- Écriture **hiéroglyphique**, déchiffrée par Champollion en 1822. Calendrier de 365 jours, géométrie, médecine.
## L'Égypte et l'Afrique
Le savant sénégalais **Cheikh Anta Diop**, dans *Nations nègres et culture* (1954), défend l'origine africaine et noire de cette civilisation, avec des arguments de langue et de culture. Ses thèses ont été discutées au colloque du Caire, en 1974.
! Le pharaon ne construit pas seul : les pyramides montrent un État capable d'organiser, de nourrir et de diriger des milliers de travailleurs.
? Pourquoi le Nil a-t-il été si important pour l'Égypte ?
= Sa crue fertilise les terres et permet l'agriculture dans un désert. Il sert aussi de voie de transport, ce qui facilite les échanges et le contrôle du pays. Enfin, l'irrigation demande une organisation commune, qui renforce l'État.

# maths-seconde-fonctions | Maths | S et L | Les fonctions : domaine, variations, parité
> Trouver le domaine, lire une courbe et reconnaître une fonction paire ou impaire.
## Le vocabulaire
- Si $f(x)=y$ : $y$ est l'**image** de $x$, et $x$ est un **antécédent** de $y$.
- Un nombre a une seule image, mais il peut avoir plusieurs antécédents.
- Le **domaine de définition** $D_f$ contient tous les $x$ pour lesquels on peut calculer $f(x)$.
## Trouver le domaine
- Avec un dénominateur : il doit être différent de $0$.
- Avec une racine carrée : ce qui est dessous doit être positif ou nul.
## Les variations
- $f$ est **croissante** sur un intervalle si $a<b$ donne $f(a)\le f(b)$.
- $f$ est **décroissante** si $a<b$ donne $f(a)\ge f(b)$.
## La parité
Le domaine doit d'abord être symétrique par rapport à $0$.
- **Paire** : $f(-x)=f(x)$. La courbe est symétrique par rapport à l'axe des ordonnées.
- **Impaire** : $f(-x)=-f(x)$. La courbe est symétrique par rapport à l'origine.
! Une fonction peut n'être ni paire, ni impaire. C'est le cas de $f(x)=x+1$.
? Trouve le domaine de $f(x)=\sqrt{x-3}$ et celui de $g(x)=\dfrac{2}{x-5}$.
= Pour $f$, il faut $x-3\ge0$, donc $x\ge3$ : $D_f=[3\,;+\infty[$. Pour $g$, il faut $x-5\neq0$, donc $x\neq5$ : tous les réels sauf $5$.

# maths-seconde-droites-systemes | Maths | S et L | Équations de droites et systèmes
> Trouver l'équation d'une droite et résoudre un système de deux équations.
## La droite
$$y=mx+p$$
- $m$ est le **coefficient directeur**, $p$ l'**ordonnée à l'origine**.
- Avec deux points $A$ et $B$ d'abscisses différentes :
$$m=\frac{y_B-y_A}{x_B-x_A}$$
- Une droite verticale a une équation du type $x=c$.
## Parallèles et perpendiculaires
Dans un repère orthonormé :
- **Parallèles** : $m=m'$.
- **Perpendiculaires** : $m\times m'=-1$.
## Résoudre un système
- **Substitution** : j'exprime une inconnue avec l'autre, puis je remplace.
- **Combinaison** : je multiplie les équations pour éliminer une inconnue.
La solution est le point commun des deux droites. Si elles sont parallèles et distinctes, il n'y a pas de solution.
! Vérifie toujours ta solution dans les **deux** équations.
? Résous le système $2x+y=7$ et $x-y=2$.
= J'additionne les deux équations : $3x=9$, donc $x=3$. Puis $y=7-2\times3=1$. Vérification : $3-1=2$. La solution est le couple $(3\,;1)$.

# maths-seconde-produit-scalaire | Maths | S | Le produit scalaire
> Calculer un produit scalaire, une distance, et prouver que deux droites sont perpendiculaires.
## Deux façons de le calculer
$$\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$$
Dans un repère orthonormé, avec $\vec u(x;y)$ et $\vec v(x';y')$ :
$$\vec u\cdot\vec v=xx'+yy'$$
## Norme et distance
$$\|\vec u\|=\sqrt{x^2+y^2}$$
$$AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$$
## Orthogonalité
Deux vecteurs sont **orthogonaux** si leur produit scalaire vaut $0$.
## Propriétés
- $\vec u\cdot\vec v=\vec v\cdot\vec u$
- $\vec u\cdot\vec u=\|\vec u\|^2$
! Le résultat est un **nombre**, pas un vecteur. Il peut être négatif.
? On donne $A(1;1)$, $B(4;2)$ et $C(0;4)$. Le triangle $ABC$ est-il rectangle en $A$ ?
= $\vec{AB}(3;1)$ et $\vec{AC}(-1;3)$. Le produit scalaire vaut $3\times(-1)+1\times3=0$. Les vecteurs sont orthogonaux : le triangle est rectangle en $A$.

# maths-seconde-statistiques | Maths | S et L | Statistiques : moyenne, médiane, écart type
> Résumer une série de nombres avec les bons indicateurs.
## Le vocabulaire
- **Effectif** : le nombre de fois où une valeur apparaît. L'effectif total se note $N$.
- **Fréquence** : effectif divisé par $N$.
- **Mode** : la valeur qui a le plus grand effectif.
- **Étendue** : la plus grande valeur moins la plus petite.
## Moyenne
$$\bar x=\frac{n_1x_1+\dots+n_px_p}{N}$$
## Médiane
Je range les valeurs dans l'ordre croissant.
- $N$ impair : c'est la valeur du milieu.
- $N$ pair : c'est la moyenne des deux valeurs du milieu.
## Variance et écart type
$$V=\frac{1}{N}\sum n_i(x_i-\bar x)^2\qquad\sigma=\sqrt V$$
Plus l'écart type $\sigma$ est petit, plus les valeurs sont proches de la moyenne.
! N'oublie pas de **ranger** les valeurs avant de chercher la médiane.
? Cinq notes : $8$, $14$, $10$, $12$ et $6$. Calcule la moyenne, la médiane et l'écart type.
= Somme : $50$, donc la moyenne est $10$. Dans l'ordre : $6$, $8$, $10$, $12$, $14$, la médiane est $10$. $V=\dfrac{16+4+0+4+16}{5}=8$, donc $\sigma=\sqrt8\approx2{,}8$.

# physique-seconde-mouvement-vitesse | Physique-Chimie | S | Mouvement et vitesse
> Choisir un référentiel, reconnaître un mouvement et calculer une vitesse.
## Le référentiel
On décrit toujours un mouvement par rapport à un objet de référence. Le passager assis dans un car est immobile par rapport au car, mais en mouvement par rapport à la route.
## La trajectoire
C'est l'ensemble des positions du point qui bouge.
- **Rectiligne** : une droite. **Circulaire** : un cercle. **Curviligne** : une courbe.
## La vitesse moyenne
$$v=\frac dt$$
- $v$ est en m/s quand $d$ est en mètres et $t$ en secondes.
- $1$ m/s $=3{,}6$ km/h. De km/h vers m/s, je divise par $3{,}6$.
## Reconnaître le mouvement
- **Uniforme** : la valeur de la vitesse reste la même.
- **Accéléré** : elle augmente. **Ralenti** (ou retardé) : elle diminue.
Sur un enregistrement à intervalles de temps égaux, des points de plus en plus écartés montrent un mouvement accéléré.
## Le principe d'inertie
Dans un référentiel galiléen, si les forces se compensent, le centre d'inertie du solide reste au repos ou avance en ligne droite à vitesse constante.
! Ne fais pas la moyenne de deux vitesses : calcule la distance totale divisée par la durée totale.
? Un car parcourt $72$ km en $1$ h $30$ min. Calcule sa vitesse moyenne en km/h, puis en m/s.
= $1$ h $30$ min $=1{,}5$ h. $v=\dfrac{72}{1{,}5}=48$ km/h. En m/s : $\dfrac{48}{3{,}6}\approx13{,}3$ m/s.

# physique-seconde-lumiere-refraction | Physique-Chimie | S | La lumière : réflexion et réfraction
> Comment la lumière se propage, rebondit et change de direction.
## La propagation
- Dans un milieu transparent et homogène, la lumière va en **ligne droite**.
- Dans le vide, sa vitesse est $c=3\times10^8$ m/s. Elle est plus faible dans l'eau ou le verre.
## L'indice de réfraction
$$n=\frac cv$$
$n$ n'a pas d'unité. Air : $n\approx1$. Eau : $n\approx1{,}33$.
## La réflexion
Les angles se mesurent à partir de la **normale**, la perpendiculaire à la surface. L'angle réfléchi est égal à l'angle incident.
## La réfraction
Quand la lumière change de milieu, elle change en général de direction :
$$n_1\sin i_1=n_2\sin i_2$$
- De l'air vers l'eau, le rayon se rapproche de la normale.
- De l'eau vers l'air, il s'en écarte. Au-delà d'un **angle limite**, il ne sort plus : c'est la **réflexion totale**.
! Ne mesure pas l'angle avec la surface, mais avec la normale.
? Un rayon passe de l'air dans l'eau ($n=1{,}33$) avec un angle d'incidence de $30°$. Trouve l'angle de réfraction.
= $\sin i_2=\dfrac{1\times\sin30°}{1{,}33}=\dfrac{0{,}5}{1{,}33}\approx0{,}376$. Donc $i_2\approx22°$ : le rayon se rapproche bien de la normale.

# chimie-seconde-atome-classification | Physique-Chimie | S | L'atome et la classification périodique
> Décrire un atome, répartir ses électrons et prévoir l'ion qu'il forme.
## L'atome
- Le **noyau** contient les protons (charge positive) et les neutrons (sans charge).
- Les **électrons** (charge négative) sont autour du noyau.
- L'atome est **neutre** : il a autant d'électrons que de protons.
## La notation
$$^A_Z\mathrm X$$
- $Z$ : numéro atomique, le nombre de protons.
- $A$ : nombre de masse, protons et neutrons. Le nombre de neutrons est $A-Z$.
- **Isotopes** : même $Z$, mais $A$ différent.
## Les couches d'électrons
Pour les premiers éléments : la couche K reçoit au plus $2$ électrons, la couche L au plus $8$, puis on remplit la couche M.
Exemple : le sodium ($Z=11$) s'écrit $\mathrm{K^2L^8M^1}$.
## La classification
- Une **ligne** (période) : même nombre de couches occupées.
- Une **colonne** : même nombre d'électrons externes, donc des propriétés voisines.
## La règle de l'octet
Les atomes tendent à avoir $8$ électrons externes ($2$ pour les plus petits), comme les gaz nobles.
! En formant un ion, l'atome gagne ou perd des **électrons**, jamais des protons.
? Le chlore a pour numéro atomique $17$. Donne sa répartition électronique et l'ion qu'il forme.
= $17=2+8+7$, donc $\mathrm{K^2L^8M^7}$. Il lui manque un électron pour en avoir $8$ sur la couche externe. Il en gagne un et forme l'ion chlorure $\mathrm{Cl^-}$.

# chimie-seconde-reaction-bilan | Physique-Chimie | S | La réaction chimique et l'équation-bilan
> Équilibrer une équation, puis calculer des quantités de matière.
## La réaction chimique
Des **réactifs** disparaissent, des **produits** se forment.
- **Lavoisier** : la masse totale se conserve.
- Les atomes se conservent : ils sont seulement réarrangés.
## Équilibrer
On ajuste les **coefficients** devant les formules, pour avoir le même nombre d'atomes de chaque élément des deux côtés :
$$\mathrm{CH_4+2\,O_2\to CO_2+2\,H_2O}$$
## Calculer avec le bilan
- Les coefficients donnent les proportions en moles.
- Ici, $1$ mol de méthane réagit avec $2$ mol de dioxygène.
$$n=\frac mM\qquad n=\frac{V}{V_m}$$
$V_m$ est le volume molaire des gaz : environ $24$ L/mol à $20$ °C et à la pression normale.
- Le **réactif limitant** est celui qui s'épuise en premier.
! Ne change jamais les petits chiffres d'une formule : $\mathrm{H_2O}$ et $\mathrm{H_2O_2}$ sont deux corps différents.
? On brûle $8$ g de méthane ($M=16$ g/mol) dans un excès de dioxygène. Quelle masse d'eau ($M=18$ g/mol) obtient-on ?
= $n=\dfrac{8}{16}=0{,}5$ mol de méthane. D'après le bilan, il se forme deux fois plus d'eau : $1$ mol. La masse d'eau est $1\times18=18$ g.

# chimie-seconde-acides-bases-ph | Physique-Chimie | S | Acides, bases et pH
> Reconnaître une solution acide ou basique et comprendre leur mélange.
## Le pH
Il indique si une solution est acide ou basique. À $25$ °C :
- pH inférieur à $7$ : solution **acide**, riche en ions $\mathrm{H_3O^+}$.
- pH égal à $7$ : solution **neutre**.
- pH supérieur à $7$ : solution **basique**, riche en ions $\mathrm{OH^-}$.
On le mesure avec du papier pH ou un pH-mètre.
## Le BBT
| Milieu | Couleur |
| Acide | jaune |
| Neutre | vert |
| Basique | bleu |
## Deux solutions à connaître
- **Acide chlorhydrique** : ions $\mathrm{H_3O^+}$ et $\mathrm{Cl^-}$.
- **Soude** (hydroxyde de sodium) : ions $\mathrm{Na^+}$ et $\mathrm{OH^-}$.
## Le mélange
$$\mathrm{H_3O^++OH^-\to2\,H_2O}$$
La réaction dégage de la chaleur. À l'**équivalence**, pour un monoacide et une monobase :
$$C_aV_a=C_bV_b$$
! Verse toujours l'acide dans l'eau, jamais l'eau dans l'acide concentré : les projections brûlent.
? On neutralise $10$ mL d'acide chlorhydrique avec $20$ mL de soude à $0{,}1$ mol/L. Calcule la concentration de l'acide.
= $C_a=\dfrac{C_bV_b}{V_a}=\dfrac{0{,}1\times20}{10}=0{,}2$ mol/L. On peut garder les mL, car la même unité est en haut et en bas.

# svt-seconde-cellule | SVT | S et L | La cellule, unité du vivant
> Les parties de la cellule et leur rôle, chez l'animal, la plante et la bactérie.
## L'idée à retenir
Tous les êtres vivants sont faits de cellules : une seule (**unicellulaires**) ou plusieurs (**pluricellulaires**). Toute cellule vient d'une autre cellule.
## Les parties et leur rôle
- **Membrane plasmique** : limite la cellule et contrôle les échanges.
- **Cytoplasme** : le milieu où se trouvent les organites.
- **Noyau** : contient l'ADN, l'information génétique.
- **Mitochondrie** : produit l'énergie utilisable, par la respiration.
- **Ribosome** : fabrique les protéines.
## Animal ou plante ?
La cellule végétale chlorophyllienne a en plus :
- une **paroi** de cellulose, rigide ;
- des **chloroplastes**, lieu de la photosynthèse ;
- une grande **vacuole**, réserve d'eau.
## Avec ou sans noyau
- **Eucaryotes** : avec un noyau. Animaux, plantes, champignons.
- **Procaryotes** : sans noyau. Les bactéries : leur ADN est libre dans le cytoplasme.
! Les plantes ont aussi des mitochondries : elles respirent, le jour comme la nuit.
? Au microscope, on voit des cellules avec une paroi, un noyau et des grains verts. Que peut-on en déduire ?
= La paroi et les grains verts, qui sont des chloroplastes, montrent une cellule végétale. Le noyau montre qu'elle est eucaryote. Elle peut faire la photosynthèse.

# svt-seconde-sol | SVT | S et L | Le sol : formation, dégradation et protection
> Comment un sol se forme, pourquoi il s'abîme et comment le protéger au Sénégal.
## De quoi est fait le sol ?
- De matière **minérale** : sable, limon, argile.
- De matière **organique** : débris de plantes et d'animaux, et **humus**.
- D'eau, d'air et d'êtres vivants : vers de terre, bactéries, champignons.
## Comment se forme-t-il ?
- La **roche mère** s'altère sous l'effet de l'eau, de la température et des êtres vivants.
- Les débris végétaux se décomposent et donnent l'humus.
- Le sol s'organise en couches, les **horizons**. C'est très lent.
## Les propriétés
- **Sol sableux** : laisse vite passer l'eau, la retient mal.
- **Sol argileux** : retient bien l'eau, mais elle y circule mal.
- L'argile et l'humus s'associent : ils retiennent les sels minéraux.
## La dégradation
- **Érosion** par le vent et par l'eau, surtout quand le sol est nu.
- **Salinisation** : accumulation de sel, par exemple dans le Sine-Saloum et en Casamance.
- **Épuisement** : culture sans repos ni apport, déboisement, surpâturage, feux de brousse.
## La protection
Reboisement (la Grande Muraille verte), haies brise-vent, cordons pierreux, compost et fumier, jachère, rotation des cultures.
! Les engrais chimiques nourrissent la plante, mais ils ne remplacent pas l'humus.
? Un paysan cultive l'arachide chaque année sur le même champ et ses récoltes baissent. Explique et propose deux solutions.
= La même culture puise chaque année dans le sol, et l'humus n'est pas renouvelé. Le sol, nu après la récolte, est aussi exposé au vent. Solutions : alterner avec le mil, et apporter du fumier ou du compost. On peut aussi planter des haies.

# francais-seconde-enonciation-registres | Français | L et S | L'énonciation et les registres
> Qui parle, à qui, et pour produire quel effet ?
## La situation d'énonciation
Devant un texte, pose quatre questions : **qui** parle ? **à qui** ? **où** et **quand** ? **pourquoi** ?
- **Indices de personne** : je, tu, nous, vous, mon, ton.
- **Indices de lieu et de temps** : ici, maintenant, hier, demain.
- **Modalisateurs** : peut-être, sans doute, hélas. Ils montrent l'avis de celui qui parle.
## Énoncé ancré ou coupé
- **Ancré** : lié au moment où l'on parle. « Je pars demain. »
- **Coupé** : sans lien avec ce moment. « Il partit le lendemain. »
## Les paroles rapportées
- **Direct** : Il dit : « Je viendrai. »
- **Indirect** : Il dit qu'il viendrait.
- **Indirect libre** : Il réfléchit. Oui, il viendrait.
## Les registres
- **Lyrique** : exprime des sentiments personnels.
- **Tragique** : montre un destin auquel on ne peut échapper.
- **Comique** : fait rire.
- **Pathétique** : inspire la pitié.
- **Épique** : agrandit les exploits d'un héros.
- **Polémique** : attaque une idée ou une personne.
- **Satirique** : critique en se moquant.
! Ne te contente pas de nommer le registre : cite des mots du texte qui le prouvent.
? Transforme au discours indirect : Awa a dit : « Je passerai te voir demain. »
= Awa a dit qu'elle passerait me voir le lendemain. Le futur devient conditionnel, « je » devient « elle », « te » devient « me », et « demain » devient « le lendemain ».

# histoire-seconde-empire-jolof | Histoire-Géo | L et S | L'empire du Jolof
> La naissance, l'organisation et l'éclatement d'un grand État du Sénégal.
## Les origines
- La tradition orale attribue sa fondation à **Ndiadiane Ndiaye**. Les historiens la situent vers le XIIIe ou le XIVe siècle.
- D'après le récit, il sort des eaux du fleuve et règle avec justice une dispute entre pêcheurs. C'est une légende : elle sert à justifier le pouvoir.
## Le territoire
Autour du Jolof : le **Waalo**, le **Kajoor** et le **Bawol**. Le **Sine** et le **Saloum** ont aussi reconnu son autorité.
## L'organisation
- Le souverain porte le titre de **Buurba Jolof**. Il est choisi par de grands dignitaires parmi les familles royales.
- Les provinces gardent leurs chefs et versent un tribut : c'est une sorte de confédération.
- Les **lamanes** sont les maîtres de la terre.
- La société distingue les hommes libres, les gens de métier (forgerons, tisserands, griots) et les esclaves.
- Économie : agriculture, élevage, artisanat, échanges.
## L'éclatement
- **1549** : bataille de **Danki**. Le Kajoor, mené par **Amari Ngoné Sobel**, bat le Buurba et devient indépendant.
- Les autres provinces se détachent à leur tour.
- Le commerce avec les Européens enrichit les provinces de la côte, et le Jolof, à l'intérieur, en profite moins.
! Ne confonds pas l'empire du Jolof et le royaume du Jolof, plus petit, qui survit après 1549.
? Pourquoi l'empire du Jolof s'est-il disloqué ?
= L'autorité du Buurba reposait sur des provinces qui gardaient leurs chefs. Le commerce atlantique a renforcé celles de la côte. Le Kajoor s'est révolté, a gagné à Danki en 1549, et les autres ont suivi.

# histoire-seconde-torodo-omar-tall | Histoire-Géo | L et S | La révolution torodo et El Hadj Omar Tall
> Deux mouvements musulmans qui ont transformé la vallée du Sénégal et le Soudan.
## La révolution torodo (1776)
- **Où ?** Au Fouta Toro, dans la vallée du Sénégal.
- **Contre qui ?** La dynastie des **Denianké**, accusée d'injustice et incapable de protéger la population des razzias.
- **Avec qui ?** Les **Torodbé**, des lettrés musulmans, conduits par **Thierno Souleymane Baal**.
- **Résultat** : un État dirigé par un **almamy**, choisi pour son savoir. Le premier est **Abdoul Kader Kane**.
- Le nouveau régime construit des mosquées, développe l'enseignement et s'oppose à la vente de musulmans comme esclaves.
## El Hadj Omar Tall
- Né à **Halwar**, près de Podor, vers 1797. Il fait le pèlerinage à La Mecque et devient un grand chef de la confrérie **tidiane**.
- Il lance son **jihad** au début des années 1850.
- **1857** : il assiège le fort de Médine, mais Faidherbe le fait reculer.
- **1861** : il prend **Ségou**. **1862** : il prend Hamdallahi, capitale du Macina.
- **1864** : il disparaît près de Bandiagara, pendant une révolte. Son fils **Ahmadou** lui succède à Ségou, prise par les Français en 1890.
## Bilan
L'islam et la Tidjaniyya progressent. Mais les guerres font de nombreuses victimes, et cet empire très étendu reste fragile.
! Il n'a pas seulement combattu les Français : une grande partie de ses guerres l'a opposé à des États africains, dont le Macina, déjà musulman.
? En quoi la révolution de 1776 change-t-elle le pouvoir au Fouta Toro ?
= Avant, le pouvoir appartenait à une dynastie, les Denianké. Après, il revient à un almamy choisi parmi les lettrés, qui doit gouverner selon l'islam. Avec le temps, quelques grandes familles ont pourtant repris l'essentiel du pouvoir.

# histoire-seconde-revolutions-atlantiques | Histoire-Géo | L et S | Trois révolutions : États-Unis, France, Haïti
> De 1776 à 1804, trois peuples renversent l'ordre ancien.
## La révolution américaine
- Treize colonies anglaises refusent des impôts votés sans elles.
- **4 juillet 1776** : Déclaration d'indépendance. **1783** : le traité de Paris la reconnaît.
- **1787** : Constitution. **George Washington** devient le premier président en 1789.
## La révolution française
- Causes : dettes de l'État, privilèges, mauvaises récoltes, idées des Lumières.
- **14 juillet 1789** : prise de la Bastille. **4 août** : abolition des privilèges.
- **26 août 1789** : Déclaration des droits de l'homme et du citoyen.
- **Septembre 1792** : la république est proclamée.
## L'indépendance d'Haïti
- Saint-Domingue est la plus riche colonie française, grâce au travail forcé d'environ $500\,000$ esclaves.
- **Août 1791** : grande révolte. **Toussaint Louverture** en devient le chef.
- **1794** : la France abolit l'esclavage. En **1802**, Bonaparte envoie une armée et rétablit l'esclavage dans d'autres colonies.
- **Novembre 1803** : victoire de Vertières. **1er janvier 1804** : **Dessalines** proclame l'indépendance.
- En 1825, la France impose à Haïti une lourde indemnité pour la reconnaître.
## Comparer
Les trois parlent de liberté. Mais les États-Unis gardent l'esclavage, et la France l'a d'abord maintenu. Haïti naît de la victoire d'anciens esclaves.
! Toussaint Louverture n'a pas proclamé l'indépendance : il est mort prisonnier en France, en avril 1803.
? Pourquoi la révolution haïtienne est-elle unique ?
= C'est une révolte d'esclaves qui aboutit à un État indépendant. Elle applique à tous l'idée de liberté proclamée en 1789, et elle inspire ensuite les luttes contre l'esclavage.

# geographie-seconde-tectonique-relief | Histoire-Géo | L et S | La tectonique des plaques et le relief
> Pourquoi il y a des montagnes, des volcans et des séismes, et comment le relief s'use.
## L'intérieur de la Terre
Du dehors vers le centre : la **croûte**, le **manteau**, le **noyau**. La croûte et le haut du manteau forment la **lithosphère**, rigide et découpée en **plaques**.
## Le mouvement des plaques
Elles se déplacent de quelques centimètres par an.
- **Elles s'écartent** : un océan s'agrandit, comme l'Atlantique. Sur un continent, un fossé s'ouvre, comme le rift est-africain.
- **Elles se rapprochent** : l'une plonge sous l'autre (**subduction**, comme dans les Andes) ou deux continents se heurtent (**collision**, comme dans l'Himalaya).
- **Elles coulissent** : séismes, comme sur la faille de San Andreas.
**Alfred Wegener** propose l'idée de la dérive des continents en 1912.
## Trois familles de roches
- **Magmatiques** : magma refroidi. Basalte, granite.
- **Sédimentaires** : dépôts accumulés. Grès, calcaire.
- **Métamorphiques** : roches transformées par la chaleur ou la pression. Marbre, gneiss.
## L'érosion
L'eau, le vent, la glace et les variations de température usent le relief. Trois étapes : **ablation**, **transport**, **dépôt**.
## Les grandes formes
**Montagne** : élevée, avec de fortes pentes. **Plateau** : assez plat, mais entaillé par les cours d'eau. **Plaine** : basse et plate, comme la plus grande partie du Sénégal.
! Le Sénégal est loin des limites de plaques : il connaît peu de séismes. Les Mamelles de Dakar sont pourtant d'origine volcanique.
? Pourquoi y a-t-il beaucoup de volcans et de séismes autour de l'océan Pacifique ?
= Le Pacifique est bordé de nombreuses limites de plaques. Souvent, une plaque océanique plonge sous une autre : c'est la subduction. Elle provoque des séismes et fait remonter du magma. On parle de « ceinture de feu ».

# geographie-seconde-regions-naturelles | Histoire-Géo | L et S | Les régions naturelles du globe
> Zones chaudes, tempérées et froides : climat, végétation et ressources.
## La zone intertropicale
Entre les tropiques, il fait chaud toute l'année. C'est la pluie qui fait la différence :
- **Équatorial** : pluie presque toute l'année, forêt dense. Exemple : bassin du Congo.
- **Tropical** : une saison sèche et une saison des pluies, savane. Exemple : le sud et le centre du Sénégal.
- **Sahélien** : pluies courtes et irrégulières, steppe. Exemple : le nord du Sénégal.
- **Désertique** : très peu de pluie. Exemple : le Sahara.
## Les zones tempérées
Quatre saisons.
- **Océanique** : doux et humide. **Continental** : hivers froids, étés chauds. **Méditerranéen** : étés chauds et secs.
## Les zones polaires
Froid très long, nuit polaire, glace ou toundra.
## Montagnes et littoraux
- **Montagne** : la température baisse d'environ $6$ °C tous les $1000$ m. La végétation change par étages.
- **Littoral** : la mer adoucit les températures. À Dakar, les alizés marins rafraîchissent la presqu'île.
## Potentialités et limites
| Milieu | Atout | Limite |
| Équatorial | bois, eau | sols fragiles |
| Tropical | agriculture | pluies inégales |
| Désert | soleil, pétrole | manque d'eau |
| Polaire | minerais, pêche | froid |
! Le milieu n'explique pas tout : les techniques et les choix des sociétés comptent aussi.
? Pourquoi fait-il souvent moins chaud à Dakar qu'à Matam ?
= Dakar est sur une presqu'île : l'océan et les alizés marins y adoucissent les températures. Matam est loin de la mer. L'harmattan, vent chaud et sec venu de l'est, y souffle en saison sèche.

# anglais-seconde-modals-comparatives | Anglais | L et S | Modals and comparatives
> Dire ce qu'on peut ou doit faire, et comparer deux choses.
## Modals
Après un modal, le verbe reste à la base verbale, sans « to » ni « s ».
- **can** : capacité. She **can swim**.
- **must** : obligation forte. You **must wear** a helmet.
- **mustn't** : interdiction. You **mustn't cheat**.
- **should** : conseil. You **should sleep** more.
- **may / might** : possibilité. It **may rain**.
- **have to** : obligation qui vient d'une règle. We **have to wear** a uniform.
- **don't have to** : pas d'obligation. You **don't have to come**.
## Comparatives
- Adjectif court : **-er than**. Thiès is **smaller than** Dakar.
- Adjectif long : **more … than**. Gold is **more expensive than** silver.
- Égalité : **as … as**. Moussa is **as tall as** Fatou.
## Superlatives
- Court : **the -est**. The **tallest** boy in the class.
- Long : **the most …**. The **most beautiful** beach.
## Irregular forms
- good: **better**, the **best**.
- bad: **worse**, the **worst**.
! « You mustn't go » interdit. « You don't have to go » veut dire que tu n'es pas obligé d'y aller.
? Complete: "Football is (popular) than tennis in Senegal. It is the (good) sport for me. You (conseil) try it!"
= Football is **more popular** than tennis in Senegal. It is the **best** sport for me. You **should** try it!
