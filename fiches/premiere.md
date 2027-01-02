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

# histoire-premiere-revolution-industrielle | Histoire-Géo | L et S | La révolution industrielle
> Les causes, les deux grandes étapes, les conséquences et la naissance du mouvement ouvrier.
## Origines
- Elle commence en **Angleterre**, à la fin du XVIIIe siècle, puis gagne l'Europe et les États-Unis au XIXe siècle.
- Causes : charbon et fer, capitaux du commerce, main-d'œuvre venue des campagnes, inventions. Les profits de la traite et des colonies y ont aussi contribué, dans une proportion que les historiens discutent.
## Deux étapes
| | Première | Deuxième |
| Période | à partir de la fin du XVIIIe siècle | à partir des années 1870 |
| Énergie | charbon, vapeur | électricité, pétrole |
| Secteurs | textile, métallurgie, chemin de fer | acier, chimie, automobile |
**James Watt** améliore fortement la machine à vapeur (brevet de 1769).
## Conséquences
- **Économiques** : usines, production en série, grandes entreprises, banques, essor du capitalisme.
- **Sociales** : enrichissement de la **bourgeoisie**, conditions très dures pour le **prolétariat** (longues journées, travail des enfants), croissance des villes.
- **Politiques** : la recherche de matières premières et de débouchés nourrit l'impérialisme.
## Les réponses des ouvriers
- **Syndicalisme** : les ouvriers s'unissent pour défendre leurs droits, notamment par la grève. En France, les syndicats sont autorisés en 1884.
- **Socialisme** : **Marx** et **Engels** publient le *Manifeste du parti communiste* en 1848. Ils y voient l'histoire comme une lutte des classes.
! « Révolution » ne veut pas dire changement d'un jour : c'est une transformation de plusieurs dizaines d'années.
? Quel lien peut-on faire entre la révolution industrielle et la colonisation de l'Afrique ?
= Les usines ont besoin de matières premières (coton, arachide, caoutchouc), et les industriels cherchent des clients et des placements. L'industrie fournit aussi des armes, des bateaux à vapeur et des chemins de fer, qui facilitent la conquête.

# histoire-premiere-seconde-guerre-mondiale | Histoire-Géo | L et S | La Seconde Guerre mondiale et l'Afrique
> Les causes, les étapes, le rôle des Africains et le bilan.
## Les causes
- Régimes agressifs : Allemagne nazie, Italie fasciste, Japon militariste.
- Crise économique des années 1930 et rancœurs nées du traité de Versailles.
- Faiblesse de la SDN et concessions à Hitler, comme à Munich en 1938.
## Les étapes
- **1er septembre 1939** : l'Allemagne envahit la Pologne.
- **Mai-juin 1940** : défaite de la France. Appel du général de Gaulle le 18 juin.
- **Juin 1941** : Hitler attaque l'URSS. **7 décembre 1941** : le Japon attaque Pearl Harbor, les États-Unis entrent en guerre.
- **1942-1943** : le tournant, avec El-Alamein, Stalingrad et Midway.
- **6 juin 1944** : débarquement en Normandie. **15 août 1944** : débarquement en Provence, avec de nombreux soldats africains.
- **8 mai 1945** : capitulation allemande. Bombes atomiques sur Hiroshima et Nagasaki les 6 et 9 août. **2 septembre 1945** : capitulation du Japon.
## L'Afrique dans la guerre
- L'AOF reste d'abord fidèle à Vichy. En **septembre 1940**, de Gaulle et les Britanniques échouent devant **Dakar**.
- Les **tirailleurs sénégalais**, recrutés dans toute l'AOF, se battent en Europe et en Afrique.
- Les populations subissent l'effort de guerre : travail forcé, réquisitions, pénuries.
- **Janvier-février 1944** : la conférence de Brazzaville promet des réformes, mais exclut l'indépendance.
## Le bilan
- Au moins 50 millions de morts, dont une majorité de civils.
- Génocide des Juifs d'Europe, environ 6 millions de victimes, et génocide des Tsiganes.
- L'ONU est créée en 1945. L'Europe est affaiblie, ce qui favorise la décolonisation.
! « Tirailleurs sénégalais » ne veut pas dire que tous étaient sénégalais : ils venaient de toute l'Afrique occidentale française.
? Comment la guerre a-t-elle favorisé les revendications africaines ?
= Des Africains ont combattu pour la liberté de l'Europe et attendent la même chez eux. Ils ont vu la France vaincue. L'injustice demeure, comme le montre Thiaroye en décembre 1944. Enfin, l'ONU et les deux nouveaux Grands critiquent le colonialisme.

# maths-premiere-limites-asymptotes | Maths | S et L | Limites et asymptotes
> Trouver le comportement d'une fonction aux bornes de son domaine et tracer ses asymptotes.
## Les limites de base
- En $+\infty$ : $x^2$ et $x^3$ tendent vers $+\infty$, $\dfrac1x$ tend vers $0$.
- En $-\infty$ : $x^2$ tend vers $+\infty$, $x^3$ vers $-\infty$, $\dfrac1x$ vers $0$.
- En $0$ : $\dfrac1x$ tend vers $+\infty$ à droite et vers $-\infty$ à gauche.
## À l'infini
- Un **polynôme** a la même limite que son terme de plus haut degré.
- Une **fraction** de polynômes a la même limite que le quotient des termes de plus haut degré.
## Les asymptotes
- **Horizontale** $y=b$ : si $f(x)$ tend vers $b$ à l'infini.
- **Verticale** $x=a$ : si $f(x)$ tend vers l'infini en $a$.
- **Oblique** $y=ax+b$ : si $f(x)-(ax+b)$ tend vers $0$ à l'infini.
! La règle du plus haut degré marche seulement à l'**infini**, pas en un nombre $a$.
? Trouve les asymptotes de $f(x)=\dfrac{2x+1}{x-3}$.
= À l'infini, $f(x)$ a la même limite que $\dfrac{2x}{x}=2$ : la droite $y=2$ est asymptote horizontale. En $3$, le numérateur tend vers $7$ et le dénominateur vers $0$ : la droite $x=3$ est asymptote verticale.

# maths-premiere-trigonometrie-equations | Maths | S | Trigonométrie : formules et équations
> Utiliser les formules d'addition et résoudre cos x = cos a.
## Formules d'addition
$$\cos(a+b)=\cos a\cos b-\sin a\sin b$$
$$\sin(a+b)=\sin a\cos b+\cos a\sin b$$
## Formules de duplication
$$\cos2a=2\cos^2a-1$$
$$\sin2a=2\sin a\cos a$$
## Les équations
Avec $k$ entier relatif :
- $\cos x=\cos a$ : $x=a+2k\pi$ ou $x=-a+2k\pi$.
- $\sin x=\sin a$ : $x=a+2k\pi$ ou $x=\pi-a+2k\pi$.
- $\tan x=\tan a$ : $x=a+k\pi$.
## Méthode
J'écris d'abord le nombre comme un cosinus ou un sinus connu. Ensuite, je garde les solutions qui sont dans l'intervalle demandé.
! $\cos(a+b)$ n'est **pas** égal à $\cos a+\cos b$.
? Résous $\cos x=\dfrac12$ dans $]-\pi\,;\pi]$.
= $\dfrac12=\cos\dfrac\pi3$, donc $x=\dfrac\pi3+2k\pi$ ou $x=-\dfrac\pi3+2k\pi$. Dans $]-\pi\,;\pi]$, il reste deux solutions : $\dfrac\pi3$ et $-\dfrac\pi3$.

# maths-premiere-cercle-distance | Maths | S | Équation de cercle et distance à une droite
> Passer de l'équation au centre et au rayon, et savoir si une droite coupe un cercle.
## L'équation d'un cercle
Dans un repère orthonormé, centre $\Omega(a;b)$ et rayon $r$ :
$$(x-a)^2+(y-b)^2=r^2$$
## Trouver le centre et le rayon
Devant $x^2+y^2+\dots=0$, je regroupe les $x$, puis les $y$, et je fais apparaître deux carrés.
## Distance d'un point à une droite
Pour la droite $ux+vy+c=0$ et le point $M(x_0;y_0)$ :
$$d=\frac{|ux_0+vy_0+c|}{\sqrt{u^2+v^2}}$$
## Droite et cercle
Je compare la distance $d$ du centre à la droite avec le rayon :
- $d<r$ : deux points communs.
- $d=r$ : la droite est **tangente**.
- $d>r$ : aucun point commun.
! Dans $(x-2)^2+(y+3)^2=25$, le centre est $(2;-3)$ : attention aux signes. Le rayon est $5$, pas $25$.
? Donne le centre et le rayon du cercle $x^2+y^2-4x+6y-12=0$.
= $x^2-4x=(x-2)^2-4$ et $y^2+6y=(y+3)^2-9$. L'équation devient $(x-2)^2+(y+3)^2=12+4+9=25$. Le centre est $(2;-3)$ et le rayon $5$.

# physique-premiere-calorimetrie | Physique-Chimie | S | Chaleur et calorimétrie
> Calculer une chaleur échangée et la température finale d'un mélange.
## Chauffer sans changer d'état
$$Q=mc(\theta_f-\theta_i)$$
- $Q$ en joules, $m$ en kg, $c$ en J/(kg.°C).
- Pour l'eau liquide : $c\approx4180$ J/(kg.°C).
- $Q>0$ : le corps reçoit de la chaleur. $Q<0$ : il en cède.
## Changer d'état
$$Q=mL$$
$L$ est la **chaleur latente**. Pendant la fusion d'un corps pur, sous pression constante, la température reste la même. Pour la glace, $L\approx3{,}3\times10^5$ J/kg.
## Le mélange
Dans un calorimètre bien isolé, la somme des chaleurs échangées est nulle :
$$Q_1+Q_2+\dots=0$$
Si le calorimètre s'échauffe aussi, on ajoute sa part, avec sa **capacité thermique**.
! Chaleur et température sont différentes : la température se mesure en degrés, la chaleur est une énergie, en joules.
? On mélange $200$ g d'eau à $20$ °C et $100$ g d'eau à $80$ °C, sans perte. Trouve la température finale.
= $0{,}2\,c(\theta-20)+0{,}1\,c(\theta-80)=0$. On simplifie par $c$ : $0{,}3\,\theta=4+8=12$, donc $\theta=40$ °C.

# physique-premiere-champ-electrique-condensateur | Physique-Chimie | S | Champ électrique et condensateur
> La force sur une charge, le champ entre deux plaques et l'énergie stockée.
## La force électrique
Une charge $q$ placée dans un champ $\vec E$ subit :
$$\vec F=q\vec E$$
- $q>0$ : la force a le sens du champ. $q<0$ : elle a le sens contraire.
- Deux charges de même signe se repoussent, deux charges de signes contraires s'attirent.
## Entre deux plaques parallèles
Le champ est uniforme et va de la plaque positive vers la plaque négative.
$$E=\frac Ud$$
$U$ en volts, $d$ en mètres, $E$ en V/m.
## Le condensateur
Deux conducteurs séparés par un isolant.
$$Q=CU\qquad W=\frac12CU^2$$
- $C$ : capacité, en farads (F). $1\ \mu\mathrm F=10^{-6}$ F.
- **En parallèle** : $C=C_1+C_2$.
- **En série** : $\dfrac1C=\dfrac1{C_1}+\dfrac1{C_2}$.
! C'est l'inverse des résistances : les capacités s'additionnent en **parallèle**.
? Un condensateur de $10\ \mu$F est chargé sous $200$ V. Calcule sa charge et son énergie.
= $Q=10\times10^{-6}\times200=2\times10^{-3}$ C. $W=\dfrac12\times10\times10^{-6}\times200^2=0{,}2$ J.

# physique-premiere-lentilles | Physique-Chimie | S | Les lentilles minces
> Construire et calculer la position et la taille d'une image.
## Deux types
- **Convergente** : bords minces, $f'>0$. **Divergente** : bords épais, $f'<0$.
- **Vergence** : $C=\dfrac1{f'}$, en dioptries ($\delta$), avec $f'$ en mètres.
## Trois rayons utiles
- Celui qui passe par le centre $O$ n'est pas dévié.
- Celui qui arrive parallèle à l'axe ressort en passant par $F'$.
- Celui qui passe par $F$ ressort parallèle à l'axe.
## Les formules
Les distances sont algébriques, comptées depuis $O$ dans le sens de la lumière :
$$\frac1{\overline{OA'}}-\frac1{\overline{OA}}=\frac1{f'}$$
$$\gamma=\frac{\overline{A'B'}}{\overline{AB}}=\frac{\overline{OA'}}{\overline{OA}}$$
- $\gamma<0$ : image renversée. $\gamma>0$ : image droite.
- $\overline{OA'}>0$ : image **réelle**, visible sur un écran.
## L'œil
- **Myopie** : l'image d'un objet lointain se forme avant la rétine. On corrige avec une lentille divergente.
- **Hypermétropie** : l'œil ne converge pas assez. On corrige avec une lentille convergente.
! Un objet réel est placé avant la lentille : $\overline{OA}$ est **négatif**.
? Un objet est à $30$ cm devant une lentille de distance focale $10$ cm. Où est l'image, et comment est-elle ?
= $\dfrac1{\overline{OA'}}=\dfrac1{10}-\dfrac1{30}=\dfrac1{15}$, donc $\overline{OA'}=15$ cm : l'image est réelle. $\gamma=\dfrac{15}{-30}=-0{,}5$ : elle est renversée et deux fois plus petite.

# chimie-premiere-piles-electrolyse | Physique-Chimie | S | Piles et électrolyse
> Deux phénomènes inverses : produire du courant, ou s'en servir pour transformer la matière.
## La pile Daniell
Elle associe les couples $\mathrm{Zn^{2+}/Zn}$ et $\mathrm{Cu^{2+}/Cu}$, reliés par un pont salin.
- Au zinc (pôle $-$) : $\mathrm{Zn\to Zn^{2+}+2e^-}$, c'est une **oxydation**.
- Au cuivre (pôle $+$) : $\mathrm{Cu^{2+}+2e^-\to Cu}$, c'est une **réduction**.
- Les électrons vont du zinc vers le cuivre, dans le circuit extérieur.
$$E=E^0_{+}-E^0_{-}$$
Cette relation vaut dans les conditions standard. Ici, $E\approx0{,}34-(-0{,}76)=1{,}10$ V.
## L'électrolyse
Un générateur impose une réaction qui ne se ferait pas seule.
- **Anode** : oxydation. **Cathode** : réduction.
- Applications : dépôt de métal, préparation de l'aluminium.
## La quantité d'électricité
$$Q=It=n_e\,F$$
$F\approx96\,500$ C/mol, $I$ en ampères, $t$ en secondes, $n_e$ en moles d'électrons.
! Oxydation à l'anode, réduction à la cathode : c'est vrai pour la pile **et** pour l'électrolyse. Ce sont les signes des pôles qui changent.
? On dépose du cuivre ($M=63{,}5$ g/mol) avec un courant de $2$ A pendant $965$ s. Quelle masse obtient-on ?
= $Q=2\times965=1930$ C. $n_e=\dfrac{1930}{96\,500}=0{,}02$ mol. Il faut $2$ électrons par atome de cuivre : $n=0{,}01$ mol. La masse est $0{,}01\times63{,}5\approx0{,}64$ g.

# svt-premiere-respiration-fermentation | SVT | S et L | Respiration et fermentation
> Comment la cellule tire son énergie du glucose, avec ou sans dioxygène.
## À quoi sert l'ATP ?
La cellule utilise l'énergie sous forme d'**ATP**, pour bouger, fabriquer et transporter. Elle doit en produire sans arrêt.
## La respiration
Avec du dioxygène :
$$\mathrm{C_6H_{12}O_6+6\,O_2\to6\,CO_2+6\,H_2O}$$
- **Glycolyse**, dans le cytoplasme : le glucose donne deux molécules de pyruvate et un peu d'ATP.
- **Cycle de Krebs**, dans la matrice de la mitochondrie : le $\mathrm{CO_2}$ est libéré.
- **Chaîne respiratoire**, sur la membrane interne : le dioxygène est utilisé et la plus grande partie de l'ATP est produite.
## La fermentation
Sans dioxygène, dans le cytoplasme :
- **Alcoolique** (levures) : éthanol et $\mathrm{CO_2}$. Elle fait lever le pain.
- **Lactique** (certaines bactéries, muscle en effort intense) : acide lactique. Elle donne le lait caillé.
## Comparer
- **Respiration** : avec dioxygène. Le glucose est dégradé en entier et donne beaucoup d'ATP.
- **Fermentation** : sans dioxygène. Le glucose est dégradé en partie et donne seulement $2$ ATP.
! La glycolyse est commune aux deux : elle n'a pas besoin de dioxygène.
? Des levures sont placées dans de l'eau sucrée, sans air. Elles grandissent peu et l'odeur d'alcool apparaît. Explique.
= Sans dioxygène, elles font la fermentation alcoolique : elles produisent de l'éthanol, d'où l'odeur. Cette voie donne seulement $2$ ATP par glucose. Avec peu d'énergie, elles se multiplient peu.

# svt-premiere-enzymes | SVT | S et L | Les enzymes et la digestion
> Ce qu'est une enzyme, ce qui la fait marcher et son rôle dans la digestion.
## Définition
Une **enzyme** est un biocatalyseur, le plus souvent une protéine. Elle accélère une réaction et se retrouve intacte à la fin.
## La spécificité
- Une enzyme agit sur un **substrat** précis et pour un type de réaction précis.
- Le substrat se fixe sur le **site actif**, dont la forme lui correspond.
## Ce qui change son activité
- **Température** : optimale vers $37$ °C chez l'être humain. Trop de chaleur la **dénature** définitivement. Le froid la ralentit seulement.
- **pH** : chaque enzyme a le sien. Environ $2$ pour la pepsine de l'estomac, environ $7$ pour l'amylase de la salive.
## La digestion
Elle transforme les aliments en **nutriments**, assez petits pour passer dans le sang.
- Amidon : amylases, puis maltase. On obtient du **glucose**.
- Protéines : pepsine, puis d'autres enzymes. On obtient des **acides aminés**.
- Lipides : lipases. On obtient surtout des **acides gras**.
L'absorption se fait surtout dans l'intestin grêle, grâce aux **villosités**.
## Deux tests
- **Eau iodée** : bleu-noir avec l'amidon.
- **Liqueur de Fehling**, à chaud : rouge brique avec un sucre réducteur, comme le glucose.
! Une enzyme refroidie peut retravailler si on la réchauffe. Une enzyme bouillie ne le peut plus.
? On mélange de l'amidon et de la salive à $37$ °C. Après $20$ min, l'eau iodée ne devient plus bleue. Avec de la salive bouillie, elle bleuit encore. Conclus.
= Dans le premier tube, l'amidon a été transformé par l'amylase de la salive. Dans le second, l'ébullition a dénaturé l'enzyme : l'amidon est resté.

# francais-premiere-argumentation | Français | L et S | L'argumentation
> Repérer une thèse, des arguments et des exemples, et savoir construire les siens.
## Les mots clés
- **Thème** : ce dont on parle. **Thèse** : l'opinion défendue.
- **Argument** : une raison qui soutient la thèse. **Exemple** : un fait précis qui illustre l'argument.
## Convaincre ou persuader ?
- **Convaincre** : s'adresser à la raison, avec des preuves et de la logique.
- **Persuader** : s'adresser aux sentiments, avec des images, des exclamations, des questions oratoires.
## Les types de raisonnement
- **Déductif** : d'une règle générale à un cas particulier.
- **Inductif** : de cas particuliers à une règle générale.
- **Par l'absurde** : montrer que l'idée contraire mène à une impasse.
- **Concession** : admettre une partie de l'avis adverse, puis répondre. « Certes…, mais… »
## Directe ou indirecte
- **Directe** : l'auteur donne son avis. Essai, discours, article.
- **Indirecte** : il passe par une histoire. Fable, conte philosophique.
## Les connecteurs
Ajouter : de plus. Opposer : cependant. Cause : car. Conséquence : donc. Exemple : ainsi.
! Un exemple n'est pas un argument : il l'illustre, il ne le remplace pas.
? Écris un argument et un exemple pour la thèse : « L'école des filles fait avancer tout un pays. »
= Argument : une femme instruite peut exercer un métier qualifié et transmettre son savoir à ses enfants. Exemple : Mariama Bâ, institutrice et écrivaine, a ouvert un débat sur la condition des femmes avec *Une si longue lettre* (1979).

# francais-premiere-classicisme-lumieres | Français | L et S | Le classicisme et les Lumières
> Deux siècles, deux idéaux : l'ordre et la mesure, puis la raison et la critique.
## Le classicisme (XVIIe siècle)
- **Idéal** : ordre, clarté, mesure. L'« honnête homme » est cultivé et modéré.
- **But** : plaire et instruire.
- **Théâtre** : règle des trois **unités** (action, temps, lieu), vraisemblance, bienséance.
- **Auteurs** : Racine, *Phèdre* (1677). Molière, *Le Tartuffe*. La Fontaine, *Fables*.
- **Corneille**, *Le Cid* (1637), provoque une querelle sur le respect des règles.
## Les Lumières (XVIIIe siècle)
- **Idéal** : la raison, la liberté, la tolérance, le progrès.
- **Cibles** : l'absolutisme, le fanatisme, les privilèges.
- **Armes** : l'ironie, le conte philosophique, le dictionnaire, la lettre.
- **Montesquieu** : *De l'esprit des lois* (1748), séparation des pouvoirs.
- **Voltaire** : *Candide* (1759), contre l'optimisme naïf et l'intolérance.
- **Rousseau** : *Du contrat social* (1762), souveraineté du peuple.
- **Diderot et d'Alembert** : l'*Encyclopédie*, dès 1751.
## Les Lumières et l'esclavage
Dans *Candide*, le « nègre de Surinam », mutilé, dit : « C'est à ce prix que vous mangez du sucre en Europe. » Voltaire dénonce ainsi l'esclavage. Tous les auteurs du siècle n'ont pourtant pas été aussi clairs.
! L'ironie dit le contraire de ce qu'elle pense. Lue au premier degré, elle mène au contresens.
? En quoi la fable et le conte philosophique se ressemblent-ils ?
= Les deux racontent une histoire courte et plaisante pour faire réfléchir. C'est une argumentation indirecte : le lecteur tire la leçon du récit. La Fontaine veut plaire et instruire, Voltaire veut surtout critiquer.

# histoire-premiere-premiere-guerre-mondiale | Histoire-Géo | L et S | La Première Guerre mondiale et l'Afrique
> Les causes, les étapes, la participation africaine et les conséquences.
## Les causes
- Rivalités économiques et coloniales, nationalismes, course aux armements.
- Deux blocs : la **Triple-Entente** (France, Royaume-Uni, Russie) et la **Triple-Alliance** (Allemagne, Autriche-Hongrie, Italie). L'Italie change de camp en 1915.
- **Déclencheur** : l'assassinat de l'archiduc François-Ferdinand à **Sarajevo**, le 28 juin 1914.
## Les étapes
- **1914** : guerre de mouvement. **1915-1917** : guerre des tranchées (Verdun, 1916).
- **1917** : les États-Unis entrent en guerre. La Russie connaît la révolution, puis se retire en 1918.
- **11 novembre 1918** : armistice.
## L'Afrique dans la guerre
- Environ $200\,000$ soldats sont recrutés en AOF. Près de $30\,000$ meurent.
- Le recrutement provoque des fuites et des révoltes, comme dans l'ouest du Burkina Faso actuel, en 1915-1916.
- **Blaise Diagne** est élu député du Sénégal en **1914**. Une loi de 1916 confirme la citoyenneté des habitants des Quatre Communes. En 1918, il dirige une grande campagne de recrutement.
- Les populations fournissent aussi des vivres et du travail.
## Les conséquences
- Environ 10 millions de soldats morts.
- **Traité de Versailles** (28 juin 1919) : l'Allemagne est jugée responsable et perd ses colonies. Le Togo et le Cameroun passent sous mandat français et britannique.
- Création de la **Société des Nations**. Montée des revendications en Afrique.
! Ne confonds pas l'armistice (11 novembre 1918), qui arrête les combats, et le traité de Versailles (1919), qui règle la paix avec l'Allemagne.
? Pourquoi la guerre a-t-elle changé le regard des Africains sur l'Europe ?
= Les soldats ont vu des Européens vaincus, blessés et divisés : l'idée de leur supériorité a été atteinte. Ils ont aussi payé le « prix du sang » et attendaient des droits en retour. Peu de promesses ont été tenues.

# histoire-premiere-entre-deux-guerres | Histoire-Géo | L et S | Révolution russe, crise de 1929 et dictatures
> Comment le monde de l'entre-deux-guerres bascule de nouveau vers la guerre.
## La révolution russe
- Causes : misère, autorité absolue du tsar, échecs militaires.
- **Février 1917** : le tsar **Nicolas II** abdique. **Octobre 1917** : les bolcheviks de **Lénine** prennent le pouvoir.
- Dates de l'ancien calendrier russe : en mars et en novembre dans le nôtre.
- **1922** : création de l'URSS. **Staline** impose ensuite les plans quinquennaux, la collectivisation et la terreur.
## La crise de 1929
- **24 octobre 1929** : panique à la Bourse de New York, le « jeudi noir ».
- Causes : spéculation, surproduction, abus du crédit.
- Effets : faillites, chômage, baisse des prix. Au Sénégal, le prix de l'arachide s'effondre.
- Aux États-Unis, **Roosevelt** lance le **New Deal** en 1933.
## Les dictatures
- **Italie** : **Mussolini** arrive au pouvoir en 1922 et installe le fascisme.
- **Allemagne** : **Hitler** devient chancelier le 30 janvier 1933. Le nazisme est raciste et antisémite.
- Points communs : parti unique, culte du chef, propagande, police politique, fin des libertés.
## L'échec de la paix
La SDN ne sait pas arrêter le Japon en Mandchourie (1931), ni l'Italie en Éthiopie (1935).
! Hitler n'a pas pris le pouvoir par un coup d'État : il a été nommé chancelier, puis il a détruit la démocratie.
? Quel lien y a-t-il entre la crise de 1929 et l'arrivée de Hitler au pouvoir ?
= La crise provoque en Allemagne un chômage massif et la colère. Les nazis promettent du travail et la fin du traité de Versailles. Leur nombre de voix augmente fortement. La crise n'explique pourtant pas tout : des dirigeants conservateurs ont aussi choisi de s'allier à lui.

# histoire-premiere-resistances-africaines | Histoire-Géo | L et S | Les résistances africaines à la conquête
> Les formes de résistance, leurs grandes figures et les raisons de l'échec militaire.
## Trois formes
- **Armée** : batailles et guérilla.
- **Passive** : fuite, refus de l'impôt, du travail forcé ou du recrutement.
- **Culturelle et religieuse** : défendre sa foi, sa langue, ses coutumes.
## Au Sénégal
- **Lat Dior**, damel du Kajoor, s'oppose au chemin de fer Dakar-Saint-Louis. Il meurt à **Dekheulé** en octobre 1886.
- **Mamadou Lamine Dramé** se bat dans le haut Sénégal. Il est tué en 1887.
- **Cheikh Ahmadou Bamba**, fondateur du mouridisme, choisit une voie non violente. Il est exilé au Gabon de 1895 à 1902, puis en Mauritanie.
- **Aline Sitoé Diatta** appelle, en Casamance, à refuser l'impôt et les cultures imposées. Arrêtée en 1943, elle meurt en exil à Tombouctou en 1944.
## Ailleurs en Afrique
- **Samory Touré** lutte jusqu'à sa capture en 1898. Il meurt au Gabon en 1900.
- **Béhanzin**, roi du Dahomey, se rend en 1894.
- **Ménélik II**, empereur d'Éthiopie, bat les Italiens à **Adoua** en 1896.
## Pourquoi tant d'échecs militaires ?
Armes inférieures, rivalités entre États, alliances nouées par les Européens, soldats africains dans les troupes coloniales.
! « Échec militaire » ne veut pas dire inutile : ces figures ont nourri plus tard le combat pour l'indépendance.
? Compare la résistance de Lat Dior et celle de Cheikh Ahmadou Bamba.
= Lat Dior mène surtout une lutte politique et armée pour garder le pouvoir au Kajoor, et meurt au combat. Cheikh Ahmadou Bamba résiste sans armes, par la foi, le travail et l'enseignement. L'exil n'arrête pas son influence : la confrérie mouride continue de grandir.

# geographie-premiere-inegalites-developpement | Histoire-Géo | L et S | Inégalités de développement et commerce mondial
> Mesurer les écarts entre pays, comprendre l'échange inégal et l'intégration régionale.
## Mesurer le développement
- **PIB par habitant** : richesse produite, divisée par la population. Il ne montre pas le partage.
- **IDH** : indice entre $0$ et $1$, calculé par le PNUD. Il réunit la **santé**, l'**éducation** et le **revenu**.
## Un monde inégal
- Les pays développés dominent par la technologie, la finance et les grandes entreprises.
- Les **pays émergents** (Chine, Inde, Brésil) progressent vite.
- Les **pays les moins avancés** (PMA) cumulent pauvreté et dépendance. Beaucoup sont en Afrique.
- Les écarts existent aussi **à l'intérieur** d'un pays.
## L'échange inégal
Beaucoup de pays pauvres vendent des matières premières aux prix instables et achètent des produits transformés plus chers. Si le prix de l'arachide ou du coton baisse, leurs revenus chutent.
## S'unir pour peser
- **CEDEAO**, créée en 1975 : circulation des personnes et des biens en Afrique de l'Ouest. Le Mali, le Burkina Faso et le Niger l'ont quittée en 2025.
- **UEMOA**, créée en 1994 : pays qui partagent le franc CFA en Afrique de l'Ouest.
- **Union européenne** : l'exemple d'intégration le plus avancé.
! Croissance et développement sont différents : la richesse peut augmenter sans que la vie de tous s'améliore.
? Pourquoi transformer l'arachide au Sénégal plutôt que la vendre brute ?
= L'huile ou la pâte valent plus cher que la graine. La transformation crée des emplois et garde une plus grande part de la valeur dans le pays. Elle le rend aussi moins dépendant du prix de la matière première.

# geographie-premiere-agriculture-tropicale | Histoire-Géo | L et S | Agriculture et pêche dans les pays tropicaux
> Des cultures vivrières aux cultures d'exportation, et les défis d'aujourd'hui.
## Les formes traditionnelles
- **Culture itinérante sur brûlis** : on défriche par le feu, on cultive, puis on change de place.
- **Culture pluviale** : elle dépend de la saison des pluies. Mil, sorgho.
- **Riziculture** : riz inondé, comme en Casamance ou en Asie.
- **Élevage extensif** : troupeaux en déplacement, la **transhumance**.
Elles servent surtout à nourrir la famille : ce sont les cultures **vivrières**.
## Les cultures commerciales
- Vendues, souvent à l'étranger : arachide, coton, cacao, café, banane.
- Développées pendant la colonisation. Elles rapportent de l'argent, mais dépendent des prix mondiaux et peuvent réduire la place des cultures vivrières.
## Les mutations récentes
- **Révolution verte** : semences améliorées, engrais, irrigation. Elle a fait monter les rendements, surtout en Asie.
- **Irrigation** : dans la vallée du Sénégal, avec les barrages de **Diama** et de **Manantali**.
- **Maraîchage** : dans les **Niayes**, pour nourrir les villes.
## La pêche
- **Artisanale** : pirogues, nombreux emplois. **Industrielle** : grands navires, fortes quantités.
- Problème commun : la **surpêche**, qui épuise les ressources.
! « Traditionnel » ne veut pas dire « sans technique » : ces systèmes reposent sur une connaissance fine du milieu.
? Quels sont les avantages et les limites de la culture de l'arachide au Sénégal ?
= Avantages : des revenus pour les paysans, des exportations, une matière première pour les huileries. Limites : dépendance aux prix et à la pluie, sols épuisés, moins de place pour le mil. C'est pourquoi on cherche à diversifier.

# geographie-premiere-ville-urbanisation | Histoire-Géo | L et S | La ville et l'urbanisation
> Définir la ville, expliquer sa croissance et analyser ses problèmes.
## Définir
- Une **ville** se reconnaît à sa population, à la densité de ses constructions et à ses activités, surtout non agricoles.
- **Taux d'urbanisation** :
$$\frac{\text{population urbaine}}{\text{population totale}}\times100$$
- Plus de la moitié de l'humanité vit en ville depuis la fin des années 2000.
## Les fonctions
Politique, économique, culturelle, religieuse. Dakar en réunit plusieurs. **Touba** est d'abord une ville religieuse.
## Pourquoi les villes grandissent-elles ?
- **Accroissement naturel** : plus de naissances que de décès.
- **Exode rural** : départ des campagnes vers la ville.
- L'urbanisation est ancienne et lente en Europe, récente et rapide en Afrique et en Asie.
## Les activités
Industrie, commerce et services. Dans beaucoup de villes du Sud, le **secteur informel** occupe une grande partie des travailleurs.
## Les problèmes
Quartiers non planifiés, inondations, embouteillages, déchets, chômage, pollution.
## Des réponses
Logements sociaux, transports publics (BRT et TER à Dakar), nouvelles villes comme **Diamniadio**, soutien aux régions.
! Urbanisation et exode rural sont différents : l'exode rural n'est qu'une des causes de la croissance des villes.
? Une région compte $4$ millions d'habitants, dont $1$ million en ville. Calcule son taux d'urbanisation.
= $\dfrac{1}{4}\times100=25$. Le taux d'urbanisation est de $25\,\%$ : la population est surtout rurale.

# anglais-premiere-relatives-gerund | Anglais | L et S | Relative clauses, gerund and infinitive
> Relier deux phrases et choisir entre « to do » et « doing ».
## Relative pronouns
- **who** : une personne. The teacher **who** helped me.
- **which** : une chose. The book **which** I read.
- **that** : personne ou chose. The song **that** I like.
- **whose** : possession. The girl **whose** brother is a doctor.
- **where** : un lieu. The town **where** I was born.
On peut supprimer who, which ou that quand ils sont compléments : The book I read.
## Verb + -ing
- Après enjoy, avoid, finish, mind, suggest : I enjoy **reading**.
- Après une préposition : She is good at **swimming**.
## Verb + to
- Après want, decide, hope, learn, agree, refuse : I want **to travel**.
- Pour dire le but : I study **to succeed**.
## Attention au sens
- I **stopped talking** : j'ai arrêté de parler.
- I **stopped to talk** : je me suis arrêté pour parler.
! Ne dis pas « the man who he came » : le pronom relatif remplace déjà le sujet.
? Complete: "The woman (relatif) lives next door enjoys (cook). She wants (open) a restaurant."
= The woman **who** lives next door enjoys **cooking**. She wants **to open** a restaurant.
