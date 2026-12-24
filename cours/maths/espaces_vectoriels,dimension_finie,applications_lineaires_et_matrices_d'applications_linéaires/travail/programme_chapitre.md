# Programme du chapitre

## Programme PTSI (section du chapitre, programme_1.md)

```text
Espaces vectoriels et applications linéaires
Les objectifs de cette section sont les suivants :
   – acquérir les notions de base relatives aux espaces vectoriels et à l’indépendance linéaire ;
   – reconnaître les problèmes linéaires et les traduire à l’aide des notions d’espace vectoriel et d’application linéaire ;
   – définir la notion de dimension, qui décrit le nombre de degrés de liberté d’un problème linéaire ; on insistera sur les
      méthodes de calcul de dimension et on fera apparaître que ces méthodes reposent sur deux types de représentation :
      paramétrisation linéaire d’un sous-espace, description d’un sous-espace par équations linéaires.
En petite dimension, l’intuition géométrique permet d’interpréter les notions de l’algèbre linéaire, ce qui facilite leur
extension au cas général : on en tirera parti par de nombreuses figures.
K désigne R ou C. Tout développement théorique sur les espaces de dimension infinie est hors programme.

A - Espaces vectoriels

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Espaces vectoriels

Structure de K-espace vectoriel.                                   Espaces Kn , K[X ], Mn,p (K).
Espace vectoriel des fonctions d’un ensemble dans un               Espace K≠ , cas particulier KN .
espace vectoriel.
Combinaison linéaire d’une famille finie de vecteurs.

b) Sous-espaces vectoriels

Sous-espace vectoriel : définition, caractérisation.               Sous-espace nul. Droite vectorielle.
                                                                   Plan vectoriel de R3 .
                                                                   Sous-espace Kn [X ] de K[X ].
Intersection d’une famille de sous-espaces vectoriels.
Sous-espace vectoriel engendré par une famille finie de            Notation Vect(x i )i 2I .
vecteurs.                                                          Tout sous-espace vectoriel contenant les x i contient
                                                                   Vect(x i )i 2I .


© Ministère de l’Enseignement supérieur, de la Recherche et de l’Innovation, 2021                      Mathématiques PTSI
http://www.enseignementsup-recherche.gouv.fr                                                                        21/31

<!-- p. 23 -->
C ONTENUS                                                   C APACITÉS & C OMMENTAIRES
c) Familles finies de vecteurs

Famille génératrice.
Famille libre, liée.                                                    Ajout d’un vecteur à une famille libre.
                                                                        Liberté d’une famille de polynômes à degrés distincts.
Base, coordonnées.                                                      Bases canoniques de Kn , Mn,p (K), Kn [X ]. Bases de poly-
                                                                        nômes à degrés échelonnés dans Kn [X ].

d) Somme de deux sous-espaces

Somme de deux sous-espaces.
Somme directe de deux sous-espaces. Caractérisation par                 La somme F + G est directe si la décomposition de tout
l’intersection.                                                         vecteur de F + G comme somme d’un élément de F et
                                                                        d’un élément de G est unique.
Sous-espaces supplémentaires.                                           On incite les étudiants à se représenter des espaces sup-
                                                                        plémentaires par une figure en dimension 2 et 3.




B - Espaces de dimension finie

                              C ONTENUS                                                    C APACITÉS & COMMENTAIRES

a) Existence de bases

Un espace vectoriel est dit de dimension finie s’il possède
une famille génératrice finie.
Si (x i )1…i …n engendre© E et si     ™ (x i )i 2I est libre pour une   Existence de bases en dimension finie.
certaine
    ©       partie
               ™   I de  1, . . . , n  , alors il existe une partie J   Théorèmes de la base extraite (de toute famille généra-
de 1, . . . , n contenant I pour laquelle (x j ) j 2J est une           trice on peut extraire une base), de la base incomplète
base de E .                                                             (toute famille libre peut être complétée en une base).

b) Dimension d’un espace de dimension finie

Dans un espace engendré par n vecteurs, toute famille
de n + 1 vecteurs est liée.
Dimension d’un espace de dimension finie.                               Dimension de Kn , de Kn [X ], de Mn,p (K).
                                                                        Dimension de l’espace des solutions d’une équation dif-
                                                                        férentielle linéaire homogène d’ordre 1, de l’espace des
                                                                        solutions d’une équation différentielle linéaire homogène
                                                                        d’ordre 2 à coefficients constants, de l’espace des suites
                                                                        vérifiant une relation de récurrence linéaire homogène
                                                                        d’ordre 2 à coefficients constants.
Dans un espace de dimension n, caractérisation des
bases comme familles libres ou génératrices de n vec-
teurs.
Rang d’une famille finie de vecteurs.                                   Notation rg(x 1 , . . . , x n ).

c) Sous-espaces et dimension

Dimension d’un sous-espace d’un espace de dimension
finie, cas d’égalité.
Dimension d’une somme de deux sous-espaces : formule
de Grassmann.
Tout sous-espace d’un espace de dimension finie possède
un supplémentaire. Caractérisation dimensionnelle des
couples de sous-espaces supplémentaires.
Base adaptée à un sous-espace, à une décomposition en
somme directe de deux sous-espaces.




© Ministère de l’Enseignement supérieur, de la Recherche et de l’Innovation, 2021                            Mathématiques PTSI
http://www.enseignementsup-recherche.gouv.fr                                                                              22/31

<!-- p. 24 -->
C - Applications linéaires

                              C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Généralités

Application linéaire.
Opérations sur les applications linéaires : combinaison                  Espace vectoriel L (E , F ) des applications linéaires de E
linéaire, composition. Isomorphisme, réciproque.                         dans F .
                                                                         Bilinéarité de la composition.
Image directe et image réciproque d’un sous-espace par
une application linéaire.
Image d’une application linéaire.                                        Notation Im u.
Noyau d’une application linéaire.                                        Notation Ker u. Caractérisation de l’injectivité.
Si (x i )i 2I est une famille finie génératrice de E et
si u 2 L (E , F ), alors Im u = Vect (u(x i ))i 2I .
Application linéaire de rang fini.                                       Notation rg(u).
Le rang de v ± u est majoré par min(rg(u), rg(v)). Inva-
riance du rang par composition par un isomorphisme.

b) Endomorphismes

Identité, homothéties.                                                   Notations idE , id.
Opérations sur les endomorphismes : combinaison li-                      Notation u k pour u 2 L (E ) et k 2 N.
néaire, composition.
Projection ou projecteur, symétrie : définition géomé-                   On incite les étudiants à se représenter géométriquement
trique, caractérisation par p 2 = p, par s 2 = id.                       ces notions par des figures en dimension 2 et 3.
Automorphismes. Groupe linéaire.                                         Notation GL(E ). On vérifie les propriétés lui conférant
                                                                         une structure de groupe, mais la définition axiomatique
                                                                         des groupes est hors programme.
                                                                         Notation u k pour u 2 GL(E ) et k 2 Z.

c) Détermination d’une application linéaire lorsque E est de dimension finie

Si (e i )i 2I est une base de E et ( f i )i 2I une famille de            Caractérisation de l’injectivité, de la surjectivité, de la
vecteurs de F , alors il existe une unique application                   bijectivité de u.
u 2 L (E , F ) telle que, pour tout i 2 I , u(e i ) = f i .
Espaces vectoriels isomorphes, caractérisation par la di-
mension.
Pour une application linéaire entre deux espaces de
même dimension finie, équivalence entre injectivité, sur-
jectivité et bijectivité.
Un endomorphisme d’un espace de dimension finie in-
versible à gauche ou à droite est inversible.
Dimension de L (E , F ) si E et F sont de dimension finie.               La démonstration peut être traitée plus tard, à l’aide de la
                                                                         dimension de Mn,p (K).
Si E 1 et E 2 sont des sous-espaces de E tels que E = E 1 © E 2 ,
si u 1 2 L (E 1 , F ), u 2 2 L (E 2 , F ), il existe une unique appli-
cation u 2 L (E , F ) coïncidant avec u 1 sur E 1 et avec u 2
sur E 2 .

d) Théorème du rang

Forme géométrique du théorème du rang : si u 2 L (E , F )
et si S est un supplémentaire de Ker u dans E , alors u
induit un isomorphisme de S sur Im u.
Théorème du rang : si E est de dimension finie n et
u 2 L (E , F ), alors n = dim Ker u + rg(u).




© Ministère de l’Enseignement supérieur, de la Recherche et de l’Innovation, 2021                             Mathématiques PTSI
http://www.enseignementsup-recherche.gouv.fr                                                                               23/31

<!-- p. 25 -->
C ONTENUS                                                C APACITÉS & C OMMENTAIRES
e) Équations linéaires

Notion d’équation linéaire, i.e. de la forme u(x) = a où           Retour sur les systèmes linéaires, les équations différen-
u 2 L (E , F ), a 2 F . L’ensemble des solutions est soit l’en-    tielles linéaires d’ordres 1 et 2, les suites arithmético-
semble vide, soit de la forme x 0 + Ker u.                         géométriques.




Matrices et déterminants
Les objectifs de cette section sont les suivants :
  – présenter les liens entre applications linéaires et matrices, de manière à exploiter les changements de registres
     (géométrique, numérique, formel) ;
  – étudier l’effet d’un changement de bases sur la représentation matricielle d’une application linéaire et d’un vecteur ;
F – introduire la notion de déterminant d’une matrice carrée et en établir les principales propriétés.F

A - Matrices et applications linéaires

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Matrice d’une application linéaire dans des bases

Matrice d’un vecteur, d’une famille de vecteurs dans une           Exemple : matrice d’une rotation vectorielle du plan,
base, d’une application linéaire dans un couple de bases,          d’une homothétie.
d’un endomorphisme dans une base.
Isomorphisme de L (E , F ) sur Mn,p (K) induit par le choix        Application au calcul de la dimension de L (E , F ).
d’un couple de bases.
Matrice d’une combinaison linéaire d’applications li-
néaires.
Coordonnées de l’image d’un vecteur par une application
linéaire.
Matrice d’une composée d’applications linéaires. Lien              Cas particulier des endomorphismes.
entre matrices inversibles et isomorphismes.                       Matrice de la réciproque d’un isomorphisme.

b) Application linéaire canoniquement associée à une matrice, rang d’une matrice

Application linéaire canoniquement associée à une ma-              On identifie ici Mn,1 (K) et Kn .
trice.
Noyau, image et rang d’une matrice.                                Les colonnes engendrent l’image, les lignes donnent un
                                                                   système d’équations du noyau.
Une matrice de Mn (K) est inversible si et seulement si            Retour sur la condition d’inversibilité d’une matrice tri-
son noyau est réduit au sous-espace nul, ou si et seule-           angulaire.
ment si ses colonnes engendrent l’espace Kn ou si et               Lien entre les diverses notions de rang.
seulement si son rang est n.
Toute matrice carrée inversible à gauche ou à droite est
inversible.
Les opérations élémentaires sur les colonnes (resp. lignes)        Application : calcul du rang.
conservent l’image (resp. le noyau). Les opérations élé-
mentaires conservent le rang.
Invariance du rang par transposition.                              Ce résultat est admis.

c) Changements de bases

Matrice de passage d’une base à une autre.
Inversibilité et inverse d’une matrice de passage.
Effet d’un changement de base sur la matrice d’un vec-
teur.
Effet d’un changement du couple de bases sur la matrice
d’une application linéaire.
Effet d’un changement de base sur la matrice d’un endo-            Exemples de recherche d’une base dans laquelle la ma-
morphisme.                                                         trice d’un endomorphisme donné est simple.


© Ministère de l’Enseignement supérieur, de la Recherche et de l’Innovation, 2021                      Mathématiques PTSI
http://www.enseignementsup-recherche.gouv.fr                                                                        24/31

<!-- p. 26 -->
C ONTENUS                                                C APACITÉS & C OMMENTAIRES
Matrices semblables.                                               Exemples de recherche d’une matrice simple semblable
                                                                   à une matrice donnée.

d) Systèmes linéaires

Interprétation de l’ensemble des solutions d’un système
homogène comme noyau d’une matrice. Rang d’un tel
système, dimension de l’espace des solutions.
Le système AX = B est compatible si et seulement si B
appartient à l’image de A.
Si A est carrée et inversible, le système AX = B possède           Dans ce cas, le système est dit de Cramer.
une unique solution.




```

## Autres mentions

### PTSI : calcul matriciel et systèmes linéaires (premier semestre)

```text
Calcul matriciel et systèmes linéaires
Le but de cette section est de présenter une initiation au calcul matriciel. Ainsi, on prépare l’étude géométrique de l’algèbre
linéaire menée au second semestre, on revient sur l’étude des systèmes linéaires.
Dans cette section, K désigne R ou C.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Opérations sur les matrices

Ensemble Mn,p (K) des matrices à n lignes et p colonnes
à coefficients dans le corps K. Addition, multiplication
par un scalaire, combinaisons linéaires.
Matrices élémentaires.                                             Toute matrice de Mn,p (K) est combinaison linéaire de
                                                                   matrices élémentaires.
Produit matriciel ; bilinéarité, associativité.                    Si X est une matrice colonne, AX est une combinaison
                                                                   linéaire des colonnes de A.
Produit d’une matrice élémentaire de Mn,p (K) par une              Symbole de Kronecker ±i , j .
matrice élémentaire de Mp,q (K).
Transposée d’une matrice.                                          Notation A > .
Opérations sur les transposées : combinaison linéaire,
produit.

b) Opérations élémentaires

Interprétation des opérations élémentaires sur les lignes
et sur les colonnes en termes de produit matriciel.

c) Systèmes linéaires

Écriture matricielle AX = B d’un système linéaire. Sys-
tème homogène associé.
Système compatible.                                                Le système AX = B est compatible si B est combinaison
                                                                   linéaire des colonnes de A.
Les solutions du système compatible AX = B sont les                On reprend brièvement l’algorithme du pivot, en termes
X 0 + Y , où X 0 est une solution particulière et où Y par-        d’opérations élémentaires sur les lignes, dans ce contexte
court l’ensemble des solutions du système homogène                 général. Toute technicité est exclue.
associé.

d) Ensemble des matrices carrées

Ensemble Mn (K).                                                   Non commutativité si n 2. Exemples de diviseurs de
                                                                   zéro, d’éléments nilpotents.
Matrice identité, matrice scalaire.                                Notation I n .
Matrices symétriques, antisymétriques.                             Notations S n (K), An (K).
Formule du binôme.                                                 Application au calcul de puissances.
Produit de matrices diagonales, de matrices triangulaires
supérieures, inférieures.
Matrice inversible, inverse. Groupe linéaire.                      Notation GLn (K). On vérifie les propriétés lui conférant
                                                                   une structure de groupe, mais la définition axiomatique
                                                                   des groupes est hors programme.
Inverse d’une transposée.
Inverse d’un produit de matrices inversibles.
Les opérations élémentaires préservent l’inversibilité.
Calcul de l’inverse d’une matrice, par opérations élémen-          Toute technicité est exclue.
taires ou par résolution du système AX = Y .
Condition nécessaire et suffisante d’inversibilité d’une           Cas particulier des matrices diagonales.
matrice triangulaire ; l’inverse d’une matrice triangulaire
inversible est triangulaire.




```

### PTSI : objectifs du deuxième semestre

```text
Le deuxième semestre s’organise autour de plusieurs objectifs majeurs.
   • Présenter les objets classiques de la géométrie du plan et de l’espace.
   • Introduire les notions fondamentales relatives à l’algèbre linéaire.
   • Prolonger les sections d’analyse du premier semestre par l’étude de l’analyse asymptotique et de l’intégration des
     fonctions continues sur un segment.
   • Consolider et enrichir les notions relatives aux variables aléatoires sur un univers fini introduites au lycée.
   • Amorcer l’étude des séries numériques dans un cadre restreint.
Le professeur a la liberté d’organiser l’enseignement du semestre de la manière qui lui semble la mieux adaptée. Il
est cependant fortement préconisé de traiter la section « Analyse asymptotique » en début de semestre pour disposer
rapidement d’outils efficaces.
Le programme d’algèbre linéaire est divisé en deux sections. La première étudie les objets géométriques : espaces,
sous-espaces, applications linéaires ; la seconde fait le lien avec le calcul matriciel. Cette séparation n’est qu’une
commodité de rédaction et le professeur peut organiser l’ensemble comme il le souhaite.
```

### PTSI : bandeau du chapitre Déterminants (exclusions)

```text
F B - Déterminants
Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en terme d’aire et de volume
algébrique est faite via le produit mixte défini dans la section « Géométrie du plan et de l’espace ». Les capacités attendues
sont la connaissance et l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations
élémentaires. Tout excès de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le
vocabulaire des formes multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.
```

### PT : A - Compléments d’algèbre linéaire

```text

<!-- p. 7 -->
Programme
Algèbre linéaire
Dans toute cette partie, K désigne R ou C.

A - Compléments d’algèbre linéaire

Cette section est organisée autour de trois objectifs :
   – consolider les acquis de la classe de première année ;
   – introduire de nouveaux concepts : produit et somme de plusieurs sous-espaces vectoriels, sous-espaces stables, trace,
      hyperplans ;
   – passer du point de vue géométrique au point de vue matriciel et inversement.
Le programme valorise les interprétations géométriques en dimensions 2 et 3 et préconise l’illustration des notions et
résultats par de nombreuses figures.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Produit d’espaces vectoriels, somme de sous-espaces vectoriels

Produit d’un nombre fini d’espaces vectoriels. Dimension
dans le cas où ces espaces sont de dimension finie.
Somme d’un nombre fini de sous-espaces vectoriels.
Somme directe.                                                     Caractérisation par l’unicité de la décomposition du vec-
En dimension finie, base adaptée à une décomposition               teur nul. Pour la somme de plus de trois sous-espaces,
en somme directe. Dimension d’une somme directe.                   toute autre caractérisation est hors programme.

b) Sous-espaces stables

Sous-espace stable par un endomorphisme. Endomor-                  Les étudiants doivent savoir interpréter une forme matri-
phisme induit. Matrice dans une base adaptée.                      cielle par blocs en termes de stabilité d’un sous-espace
                                                                   et, inversement, traduire cette stabilité sous forme matri-
                                                                   cielle.

c) Trace

Trace d’une matrice carrée.                                        Notation tr(A).
Linéarité de la trace, relation tr(AB ) = tr(B A).
Deux matrices semblables ont même trace.
Trace d’un endomorphisme en dimension finie.

d) Hyperplans en dimension finie

Hyperplan d’un espace vectoriel de dimension finie, dé-
fini comme sous-espace admettant une droite comme
supplémentaire.
Équations d’un hyperplan.
Si E est de dimension n, l’intersection de p hyperplans            Système d’équations d’un sous-espace vectoriel.
est de dimension au moins n ° p. Réciproquement, tout              Interprétation géométrique de l’ensemble des solutions
sous-espace de E de dimension n ° p est l’intersection             d’un système d’équations linéaires.
de p hyperplans.
```

### PT : bandeau du chapitre Déterminants (exclusions)

```text

<!-- p. 8 -->
B - Déterminants

Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en termes d’aire et de volume
algébrique est faite via le produit mixte défini en première année. Les capacités attendues sont la connaissance et
l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations élémentaires. Tout excès
de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le vocabulaire des formes
multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.
```

### PT : C - Réduction (éléments propres, diagonalisabilité)

```text
<!-- p. 9 -->
C - Réduction des endomorphismes et des matrices carrées

Après avoir introduit le vocabulaire des éléments propres en dimension quelconque, cette partie s’intéresse de manière
plus approfondie au cas de la dimension finie, et à la question de la diagonalisabilité d’un endomorphisme ou d’une
matrice carrée.
Tout développement sur les polynômes d’endomorphisme est hors programme.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Éléments propres d’un endomorphisme, d’une matrice carrée

Droite stable par un endomorphisme.
Valeur propre, vecteur propre (non nul), sous-espace               Équation aux éléments propres f (x) = ∏x.
propre d’un endomorphisme en dimension quelconque.
Spectre d’un endomorphisme en dimension finie.                     Notation Sp( f ).
La somme d’une famille finie de sous-espaces propres               Toute famille de vecteurs propres associés à des valeurs
d’un endomorphisme est directe.                                    propres distinctes est libre.
Valeur propre, vecteur propre, sous-espace propre et               Équation aux éléments propres AX = ∏X .
spectre d’une matrice carrée.                                      Notation Sp(A).

b) Polynôme caractéristique

Pour A 2 Mn (K), la fonction x 7! det(x I n ° A) est polyno-       La démonstration n’est pas exigible pour n    4.
miale, unitaire, de degré n.
Polynôme caractéristique d’une matrice carrée, d’un en-            Notations ¬ A , ¬ f .
domorphisme d’un espace vectoriel de dimension finie.
Les valeurs propres d’un endomorphisme de dimension
finie sont les racines de son polynôme caractéristique.
Multiplicité d’une valeur propre. Majoration de la dimen-          Deux matrices semblables ont le même polynôme carac-
sion d’un sous-espace propre par la multiplicité.                  téristique, donc les mêmes valeurs propres avec mêmes
                                                                   multiplicités.

c) Endomorphismes et matrices diagonalisables

Un endomorphisme d’un espace vectoriel de dimension                Interprétation : existence d’une base de vecteurs propres.
finie est dit diagonalisable s’il existe une base dans la-         Cas des projecteurs, des symétries.
quelle sa matrice est diagonale.
Une matrice carrée est dite diagonalisable si elle est sem-        Interprétation en termes d’endomorphisme.
blable à une matrice diagonale.                                    Calcul des puissances d’une matrice diagonalisable.
                                                                   Dans la pratique des cas numériques, on se limite à n = 2
                                                                   ou n = 3.
Un endomorphisme d’un espace vectoriel E de dimen-
sion finie est diagonalisable si et seulement si la somme
de ses sous-espaces propres est égale à E , si et seulement
si la somme des dimensions de ses sous-espaces propres
est égale à la dimension de E .
Un endomorphisme est diagonalisable si et seulement si
son polynôme caractéristique est scindé sur K et si, pour
toute valeur propre, la dimension du sous-espace propre
associé est égale à sa multiplicité.
```
