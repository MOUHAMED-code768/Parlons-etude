# maths-premiere-signe-trinome-inequation | Maths | S et L | Signe du trinôme et inéquations
> Factoriser un trinôme, dresser son tableau de signes et résoudre une inéquation.
## Forme canonique et factorisation
$$ax^2+bx+c=a\left[\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a^2}\right]$$
- Si $\Delta>0$ : $ax^2+bx+c=a(x-x_1)(x-x_2)$.
- Si $\Delta=0$ : $a(x-x_0)^2$.
- Si $\Delta<0$ : pas de factorisation dans $\mathbb R$.
## La règle du signe
- Le trinôme a le **signe de $a$ à l'extérieur des racines** et le signe contraire entre les racines.
- Si $\Delta<0$, il a toujours le signe de $a$.
! Lis bien le symbole : avec $>$ ou $<$, on exclut les racines ; avec $\ge$ ou $\le$, on les prend.
? Résous $-x^2+4x-3>0$.
= $\Delta=16-12=4$. Les racines sont $1$ et $3$. Ici $a=-1<0$ : le trinôme est négatif à l'extérieur et positif entre les racines. $S=\,]1;3[$.

# maths-premiere-derivation | Maths | S et L | La dérivation
> Calculer une dérivée, trouver une tangente et étudier les variations.
## Définition
Le nombre dérivé de $f$ en $a$ est la limite finie, si elle existe :
$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$$
C'est le coefficient directeur de la tangente : $y=f'(a)(x-a)+f(a)$.
## Formules
| $f(x)$ | $k$ | $x^n$ | $\frac1x$ | $\sqrt x$ | $\sin x$ | $\cos x$ |
| $f'(x)$ | $0$ | $nx^{n-1}$ | $-\frac1{x^2}$ | $\frac1{2\sqrt x}$ | $\cos x$ | $-\sin x$ |
$$(uv)'=u'v+uv'\qquad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$$
## Variations
- $f'>0$ sur un intervalle : $f$ est strictement croissante. $f'<0$ : strictement décroissante.
- Si $f'$ s'annule **en changeant de signe**, $f$ a un extremum.
~ tangente
! $(uv)'$ n'est pas égal à $u'v'$.
? Étudie les variations de $f(x)=x^3-3x+1$ et donne la tangente en $0$.
= $f'(x)=3x^2-3=3(x-1)(x+1)$. $f$ est croissante sur $]-\infty;-1]$, décroissante sur $[-1;1]$ et croissante sur $[1;+\infty[$. Maximum local $f(-1)=3$, minimum local $f(1)=-1$. En $0$ : $f(0)=1$ et $f'(0)=-3$, donc $y=-3x+1$.

# maths-premiere-suites | Maths | S et L | Suites arithmétiques et géométriques
> Reconnaître la suite, calculer un terme et une somme.
## Le tableau à connaître
| | Arithmétique | Géométrique |
| Relation | $u_{n+1}=u_n+r$ | $u_{n+1}=q\,u_n$ |
| Terme général | $u_n=u_0+nr$ | $u_n=u_0q^n$ |
| À partir de $p$ | $u_n=u_p+(n-p)r$ | $u_n=u_pq^{n-p}$ |
## Les sommes
$$S=\text{nombre de termes}\times\frac{\text{premier}+\text{dernier}}{2}\quad\text{(arithmétique)}$$
$$S=\text{premier}\times\frac{1-q^{\text{nombre de termes}}}{1-q}\quad(\text{géométrique},\ q\neq1)$$
! De $u_0$ à $u_n$, il y a $n+1$ termes, pas $n$.
? $(u_n)$ est arithmétique, $u_0=3$ et $r=4$. Calcule $u_{10}$ puis $u_0+u_1+\dots+u_{10}$.
= $u_{10}=3+10\times4=43$. Il y a $11$ termes : $S=11\times\dfrac{3+43}{2}=253$.
? On place $10\,000$ F à $5\,\%$ par an (intérêts composés). Combien a-t-on après 3 ans ?
= C'est une suite géométrique de raison $1{,}05$ : $10\,000\times1{,}05^3\approx11\,576$ F.

# maths-premiere-denombrement | Maths | S et L | Le dénombrement
> Choisir entre $p$-listes, arrangements et combinaisons.
## Les deux questions à se poser
- L'**ordre** compte-t-il ?
- Peut-on prendre **plusieurs fois** le même élément ?
## Les outils ($p$ éléments parmi $n$)
| Situation | Nombre |
| Ordre et répétition | $n^p$ |
| Ordre, sans répétition | $A_n^p=n(n-1)\cdots(n-p+1)$ |
| Ni ordre ni répétition | $C_n^p=\frac{n!}{p!\,(n-p)!}$ |
| Ranger $n$ éléments | $n!$ |
- $C_n^p=C_n^{n-p}$, $C_n^0=1$ et $C_n^1=n$.
! « Simultanément » veut dire combinaison. « Successivement sans remise » veut dire arrangement. « Avec remise » veut dire $n^p$.
? Dans une classe de 30 élèves, combien y a-t-il de façons de choisir a) un président, un secrétaire et un trésorier ? b) un comité de 3 élèves ?
= a) L'ordre compte car les postes sont différents : $A_{30}^3=30\times29\times28=24\,360$. b) L'ordre ne compte pas : $C_{30}^3=\dfrac{24\,360}{6}=4\,060$.

# physique-premiere-travail-energie-cinetique | Physique-Chimie | S | Travail et énergie cinétique
> Le travail d'une force, la puissance et le théorème de l'énergie cinétique.
## Le travail d'une force constante
$$W_{AB}(\vec F)=\vec F\cdot\overrightarrow{AB}=F\times AB\times\cos\alpha$$
- $W>0$ : travail moteur. $W<0$ : travail résistant. $W=0$ si la force est perpendiculaire au déplacement.
- Travail du poids : $W=mg(z_A-z_B)$, avec l'axe des $z$ vers le haut. Il ne dépend pas du chemin suivi.
- Puissance moyenne : $P=\dfrac{W}{\Delta t}$, en watts.
## L'énergie cinétique
$$E_c=\frac12mv^2\quad\text{(translation)}\qquad E_c=\frac12J\omega^2\quad\text{(rotation)}$$
**Théorème** : dans un référentiel galiléen, la variation d'énergie cinétique est égale à la somme des travaux de toutes les forces, intérieures et extérieures. Pour un solide, seules les forces extérieures interviennent.
$$\Delta E_c=\sum W$$
! La vitesse doit être en m/s : divise les km/h par $3{,}6$.
? Une voiture de $1000$ kg passe de $0$ à $20$ m/s en $100$ m sur une route horizontale. Quelle est la valeur de la résultante des forces, supposée constante ?
= $\Delta E_c=\dfrac12\times1000\times20^2=200\,000$ J. Or $\Delta E_c=F\times100$, donc $F=2000$ N.

# physique-premiere-energie-mecanique | Physique-Chimie | S | Énergie potentielle et énergie mécanique
> Quand l'énergie se conserve, et que faire en présence de frottements.
## Les formules
$$E_{pp}=mgz\qquad E_{pe}=\frac12kx^2\qquad E_m=E_c+E_p$$
- $E_{pp}$ : énergie potentielle de pesanteur, avec une référence à $z=0$.
- $E_{pe}$ : énergie potentielle élastique d'un ressort.
## Conservation
- Sans frottements, l'énergie mécanique **se conserve** : $E_m(A)=E_m(B)$.
- Avec frottements, elle diminue : $\Delta E_m=W(\vec f)<0$. L'énergie perdue devient surtout de la chaleur.
## Méthode
- Je choisis le système et l'origine des altitudes.
- J'écris $E_m$ au départ, puis à l'arrivée.
- J'écris l'égalité et j'isole l'inconnue.
! Précise toujours où tu places l'origine $z=0$.
? Une bille est lâchée sans vitesse de $5$ m de haut ($g=10$ N/kg, frottements négligés). Quelle est sa vitesse au sol ?
= $mgh=\dfrac12mv^2$, donc $v=\sqrt{2gh}=\sqrt{2\times10\times5}=10$ m/s. La masse n'intervient pas.

# chimie-premiere-hydrocarbures | Physique-Chimie | S | Alcanes, alcènes et alcynes
> Les formules générales, la nomenclature et les réactions à connaître.
## Les familles
| Famille | Formule générale | Liaison |
| Alcanes (non cycliques) | $\mathrm{C}_n\mathrm{H}_{2n+2}$ | simples |
| Alcènes | $\mathrm{C}_n\mathrm{H}_{2n}$ | une double C=C |
| Alcynes | $\mathrm{C}_n\mathrm{H}_{2n-2}$ | une triple C≡C |
## Les réactions
- **Combustion complète** : on obtient $\mathrm{CO_2}$ et $\mathrm{H_2O}$.
- **Substitution** (alcanes) : un atome de chlore remplace un atome d'hydrogène, à la lumière.
- **Addition** (alcènes, alcynes) : la liaison multiple s'ouvre. Pour $\mathrm{HCl}$ ou $\mathrm{H_2O}$, l'hydrogène se fixe surtout sur le carbone déjà le plus hydrogéné (règle de Markovnikov).
- **Polymérisation** : l'éthylène donne le polyéthylène.
## Nommer un alcane
- Je cherche la chaîne carbonée la plus longue.
- Je numérote pour que les ramifications aient les plus petits numéros.
- J'écris les ramifications dans l'ordre alphabétique, puis le nom de la chaîne.
! Un alcène et un cyclane peuvent avoir la même formule brute $\mathrm{C}_n\mathrm{H}_{2n}$.
? Un alcane a pour masse molaire $58$ g/mol. Trouve sa formule brute et ses isomères.
= $M=12n+2n+2=14n+2=58$, donc $n=4$ : $\mathrm{C_4H_{10}}$. Il y a deux isomères : le butane et le 2-méthylpropane.

# chimie-premiere-oxydoreduction | Physique-Chimie | S | L'oxydoréduction
> Oxydant, réducteur, demi-équations et bilan.
## L'essentiel
- **Oxydation** : perte d'électrons. **Réduction** : gain d'électrons.
- L'**oxydant** gagne des électrons, le **réducteur** en perd.
- Un couple s'écrit oxydant/réducteur : $\mathrm{Cu^{2+}/Cu}$, $\mathrm{Zn^{2+}/Zn}$.
$$\text{oxydant}+n\,e^-\rightleftharpoons\text{réducteur}$$
## Équilibrer en milieu acide
- J'équilibre l'élément principal.
- J'équilibre l'oxygène avec $\mathrm{H_2O}$.
- J'équilibre l'hydrogène avec $\mathrm{H^+}$.
- J'équilibre les charges avec des électrons.
$$\mathrm{MnO_4^-+8\,H^++5\,e^-\rightarrow Mn^{2+}+4\,H_2O}$$
! Les électrons ne doivent plus apparaître dans l'équation-bilan.
? On plonge $1{,}3$ g de zinc ($M=65$ g/mol) dans un excès de sulfate de cuivre. Écris le bilan et calcule la masse de cuivre formée ($M=63{,}5$ g/mol).
= $\mathrm{Zn+Cu^{2+}\rightarrow Zn^{2+}+Cu}$. $n(\mathrm{Zn})=\dfrac{1{,}3}{65}=0{,}02$ mol, donc $n(\mathrm{Cu})=0{,}02$ mol et $m=0{,}02\times63{,}5=1{,}27$ g.

# svt-premiere-mitose | SVT | S et L | La mitose
> Comment une cellule donne deux cellules génétiquement identiques.
## Avant la mitose : l'interphase
L'ADN est répliqué pendant la phase **S**. Chaque chromosome passe alors d'une à **deux chromatides**.
## Les quatre phases
- **Prophase** : les chromosomes se condensent, l'enveloppe nucléaire disparaît, le fuseau se forme.
- **Métaphase** : les chromosomes s'alignent sur la plaque équatoriale.
- **Anaphase** : les chromatides de chaque chromosome se séparent et migrent vers les pôles opposés.
- **Télophase** : deux noyaux se reforment. Le cytoplasme se partage ensuite.
@ mitose-oignon
## À quoi sert la mitose
Croissance, renouvellement des cellules, cicatrisation et reproduction asexuée. L'information génétique est conservée.
| | Cellule animale | Cellule végétale |
| Fuseau | centrosomes visibles | calottes polaires, pas de centrioles en général |
| Partage | étranglement | nouvelle paroi (phragmoplaste) |
! À l'anaphase de la mitose, ce sont les **chromatides** qui se séparent, pas les chromosomes homologues.
? Une cellule humaine a 46 chromosomes. Combien de chromosomes possède chaque cellule fille après une mitose ?
= $46$ chromosomes, chacun à une chromatide. La mitose conserve le nombre de chromosomes.

# svt-premiere-synthese-proteines | SVT | S et L | De l'ADN à la protéine
> Transcription, traduction et code génétique.
## Les deux étapes
- **Transcription** : dans le noyau, un brin d'ADN sert de modèle pour fabriquer l'**ARN messager**. L'uracile (U) remplace la thymine (T).
- **Traduction** : dans le cytoplasme, les **ribosomes** lisent l'ARNm par groupes de trois nucléotides, les **codons**. Les ARN de transfert apportent les acides aminés.
## Le code génétique
- Un codon correspond à un acide aminé.
- Codon d'initiation : AUG (méthionine).
- Codons stop : UAA, UAG, UGA.
- Il est **redondant** : plusieurs codons peuvent désigner le même acide aminé.
## Les mutations
Une substitution, une addition ou une délétion peut changer la protéine. Exemple : la drépanocytose vient d'une substitution dans le gène de la bêta-globine.
! Vérifie quel brin est donné. Si c'est le brin **transcrit**, l'ARNm est son complémentaire.
? Le brin transcrit est TAC GGA CTT ATT. Donne l'ARNm et la chaîne d'acides aminés (CCU = Pro, GAA = Glu).
= ARNm : AUG CCU GAA UAA. Chaîne : Met – Pro – Glu, puis UAA arrête la traduction.

# francais-premiere-courants-litteraires | Français | L et S | Les courants littéraires du XIXe siècle
> Romantisme, réalisme, naturalisme, Parnasse, symbolisme : ce qui les distingue.
## Le tableau à retenir
| Courant | Idées clés | Auteurs |
| Romantisme | sentiments, nature, solitude, « mal du siècle », liberté dans l'art | Lamartine, Hugo, Musset, Vigny |
| Réalisme | peindre la société telle qu'elle est | Balzac, Stendhal, Flaubert |
| Naturalisme | méthode inspirée de la science, poids du milieu et de l'hérédité | Zola, les Goncourt |
| Parnasse | l'art pour l'art, forme parfaite, refus de l'épanchement | Gautier, Leconte de Lisle, Heredia |
| Symbolisme | suggérer, musique des vers, correspondances | Verlaine, Mallarmé, Rimbaud |
Baudelaire (*Les Fleurs du mal*, 1857) est à la charnière : il annonce le symbolisme.
## Dates utiles
- 1820 : *Méditations poétiques* de Lamartine.
- 1830 : bataille d'*Hernani*, drame de Victor Hugo.
- 1885 : *Germinal* de Zola.
! Un auteur ne se réduit pas à une étiquette. Montre toujours, avec une citation, ce qui rattache **ce texte** au courant.
? Quelle est la différence entre un poème romantique et un poème parnassien ?
= Le poème romantique exprime le « moi » et ses émotions, et il peut défendre une cause. Le poème parnassien refuse les confidences et l'utilité : il cherche la beauté pure par le travail de la forme.

# francais-premiere-negritude | Français | L et S | La négritude
> Origine, thèmes, auteurs et critiques du mouvement.
@ senghor-1978
## Origine
- Le mouvement naît à Paris dans les années 1930, autour d'étudiants noirs : **Aimé Césaire**, **Léopold Sédar Senghor** et **Léon-Gontran Damas**.
- Le journal *L'Étudiant noir* paraît en 1935.
- Il est influencé par la Renaissance de Harlem et la révolte contre le colonialisme et le racisme.
## Définition
Pour Senghor, la négritude est l'ensemble des valeurs culturelles du monde noir. Pour Césaire, c'est d'abord la reconnaissance du fait d'être noir et l'acceptation de ce destin et de cette histoire.
## Thèmes
Fierté de la culture africaine, mémoire de l'esclavage, dénonciation de la colonisation, retour aux sources, fraternité et dialogue des cultures.
## Œuvres
- Damas, *Pigments* (1937).
- Césaire, *Cahier d'un retour au pays natal* (1939).
- Senghor, *Chants d'ombre* (1945), *Hosties noires* (1948), *Éthiopiques* (1956).
- David Diop, *Coups de pilon* (1956).
! Les trois fondateurs n'ont pas le même ton : Damas et Césaire sont plus révoltés, Senghor cherche davantage la réconciliation.
? Quelle critique a-t-on faite à la négritude ?
= Des auteurs lui ont reproché de figer l'homme noir dans une essence et de rester dans le discours. Wole Soyinka l'a résumé ainsi : un tigre ne proclame pas sa tigritude, il bondit sur sa proie. On peut répondre qu'elle fut une étape nécessaire pour retrouver une dignité niée.

# histoire-premiere-imperialisme-berlin | Histoire-Géo | L et S | L'impérialisme en Afrique et la conférence de Berlin
> Les causes, le partage du continent et les résistances.
## Les causes
- **Économiques** : matières premières, débouchés, placement des capitaux.
- **Politiques** : prestige, rivalités entre puissances, positions stratégiques.
- **Idéologiques** : prétendue « mission civilisatrice », racisme, action missionnaire.
## La conférence de Berlin (novembre 1884 – février 1885)
- Convoquée par Bismarck, avec 14 puissances. **Aucun Africain n'y est représenté.**
- Liberté de commerce dans le bassin du Congo, liberté de navigation sur le Congo et le Niger.
- Pour revendiquer une côte, il faut l'occuper réellement et prévenir les autres puissances.
- Elle accélère la conquête. En 1914, seuls l'Éthiopie et le Liberia restent indépendants.
## Les résistances
- **Armées** : Lat Dior au Cayor (mort en 1886), Samory Touré (capturé en 1898), Béhanzin au Dahomey, Ménélik II qui bat l'Italie à Adoua en 1896.
- **Passives et culturelles** : refus de l'impôt, fuite, attachement à la religion. Cheikh Ahmadou Bamba incarne une résistance pacifique.
! La conférence n'a pas tracé toutes les frontières : elle a fixé des règles, puis les traités entre puissances ont fait le partage.
? Pourquoi les résistances armées ont-elles souvent échoué ?
= Armement européen supérieur, divisions entre royaumes africains exploitées par les colonisateurs, et recrutement de soldats africains dans les armées coloniales. Adoua montre pourtant qu'une armée unie et bien équipée pouvait gagner.

# geographie-premiere-population-mondiale | Histoire-Géo | L et S | La population mondiale
> Accroissement, transition démographique, répartition et migrations.
## Les formules
$$TN=\frac{\text{naissances}}{\text{population}}\times1000\qquad TM=\frac{\text{décès}}{\text{population}}\times1000$$
$$\text{Accroissement naturel (en \%)}=\frac{TN-TM}{10}\qquad \text{Densité}=\frac{\text{population}}{\text{superficie}}$$
## L'essentiel
- La population mondiale a dépassé **8 milliards** d'habitants fin 2022.
- L'Inde et la Chine sont les deux pays les plus peuplés.
- L'Afrique a la croissance la plus rapide et la population la plus jeune.
## La transition démographique
- Départ : natalité et mortalité fortes.
- Phase 1 : la mortalité baisse, la population augmente vite.
- Phase 2 : la natalité baisse à son tour.
- Fin : natalité et mortalité faibles.
## Une répartition inégale
- Grands foyers : Asie de l'Est, Asie du Sud, Europe.
- Vides relatifs : déserts, régions polaires, hautes montagnes, grandes forêts.
! Le TN et le TM sont en pour mille (‰), alors que l'accroissement naturel se donne souvent en pour cent (%).
? Un pays a un TN de $35$ ‰ et un TM de $7$ ‰. Calcule son taux d'accroissement naturel.
= $35-7=28$ ‰, soit $2{,}8\,\%$ par an. C'est une croissance rapide.

# anglais-premiere-passive-reported-speech | Anglais | L et S | Passive voice et reported speech
> Deux transformations de phrases très fréquentes en devoir.
## Passive voice : be + participe passé
| Temps | Active | Passive |
| Present | They grow rice here. | Rice **is grown** here. |
| Past | They built the school. | The school **was built**. |
| Perfect | They have sold it. | It **has been sold**. |
| Future | They will open it. | It **will be opened**. |
On ajoute **by** seulement si l'auteur de l'action est utile.
## Reported speech
Quand le verbe introducteur est au passé, on recule en général d'un temps :
- am / is → was ; do → did ; will → would ; can → could.
- did ou have done → had done.
- today → that day ; tomorrow → the next day ; here → there.
- Question fermée : *He asked **if** I was ready.*
- Ordre : *She told me **to** sit down.*
! Dans une question rapportée, l'ordre est sujet + verbe : He asked where I **lived**, pas « where did I live ».
? Transform: a) "They closed the market." (passive) b) Fatou said: "I will call you tomorrow."
= a) The market **was closed**. b) Fatou said (that) she **would** call me **the next day**.
