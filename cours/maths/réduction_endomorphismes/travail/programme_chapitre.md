# Programme du chapitre : Réduction des endomorphismes (niveau 2, PT)

## Section C - Réduction des endomorphismes et des matrices carrées (programme PT, p. PDF 9-10)

```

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
Un endomorphisme d’un espace vectoriel de dimen-                   Cas où ¬ f est scindé à racines simples.
sion n ayant n valeurs propres distinctes est diagona-             Traduction matricielle des résultats précédents relatifs
lisable.                                                           aux endomorphismes.

d) Endomorphismes et matrices trigonalisables

Un endomorphisme d’un espace vectoriel de dimension
finie est dit trigonalisable s’il existe une base dans laquelle
sa matrice est triangulaire.
Une matrice carrée est dite trigonalisable si elle est sem-
blable à une matrice triangulaire.
Un endomorphisme est trigonalisable si et seulement si             La démonstration est hors programme.
son polynôme caractéristique est scindé.                           Traduction matricielle.



C ONTENUS                                               C APACITÉS & C OMMENTAIRES
Toute matrice de Mn (C) est trigonalisable.                        Aucune technique de trigonalisation effective n’est au
                                                                   programme.
                                                                   Expressions du déterminant et de la trace d’un endomor-
                                                                   phisme trigonalisable, d’une matrice trigonalisable en
                                                                   fonction de ses valeurs propres.
```

(Signes mal extraits du PDF : ∏ = λ ; ¬ = χ ; « 2 » = ∈ ; « 7! » = ↦ ; ° = −.)

## Autres mentions

### Présentation du programme (algèbre)

```
Le programme d’algèbre comprend deux sections. La première prolonge l’étude de l’algèbre linéaire abordée en
première année, introduit la notion de déterminant en dimension quelconque et aboutit à une solide étude de la
réduction : diagonalisation, trigonalisation. La deuxième, après quelques généralités sur les espaces préhilbertiens et le
théorème de projection orthogonale sur un sous-espace de dimension finie, étudie les isométries vectorielles d’un
espace euclidien avec un accent sur les dimensions 2 et 3. Le théorème spectral est étudié du point de vue matriciel.
```

### A - Compléments d'algèbre linéaire : sommes, sous-espaces stables, trace

```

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
```

### Isométries : e) Matrices symétriques réelles

```

e) Matrices symétriques réelles

Matrice symétrique réelle.                                         Notation S n (R). La notion d’endomorphisme symétrique
                                                                   est hors programme.
Les sous-espaces propres d’une matrice symétrique réelle
sont deux à deux orthogonaux.
Théorème spectral : pour toute matrice symétrique réelle           A est dite orthogonalement diagonalisable.
A, il existe une matrice orthogonale P et une matrice              La démonstration est hors programme.
diagonale réelle D telles que A = P DP °1 ).
```

### Surfaces et courbes (usage du théorème spectral)

```
Les coniques sont définies à partir de foyer, excentricité et directrice, puis ramenées à leurs équations cartésiennes réduites
(le théorème spectral pour les matrices symétriques est exploité pour obtenir une équation réduite à partir d’une équation
générale). D’autres définitions géométriques (bifocale, par foyer et cercle directeur, comme sections planes de cônes de
révolution...) peuvent être présentées, mais aucune connaissance n’est attendue des étudiants.
```

## Section B - Isométries d'un espace euclidien (programme PT, p. PDF 11-12)

(Pour la partie IX, sources L9 et L10. Le point e) figure déjà plus haut dans « Autres mentions » ; il est recopié ici avec toute sa section.)

```
B - Isométries d’un espace euclidien

Cette section vise les objectifs suivants :
   – étudier les isométries vectorielles et les matrices orthogonales, et les décrire en dimensions 2 et 3 en insistant sur les
      représentations géométriques ;
   – traiter la réduction des matrices symétriques réelles.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Isométries vectorielles

Un endomorphisme d’un espace euclidien E est une iso-
métrie vectorielle s’il conserve la norme.
Exemples : symétries orthogonales, cas particulier des
réflexions.
Caractérisations par la conservation du produit scalaire,
par l’image d’une base orthonormée.
Groupe orthogonal d’un espace euclidien E .                        Notation O(E ).
                                                                   On vérifie les propriétés lui conférant une structure de
                                                                   groupe, mais la définition axiomatique des groupes est
                                                                   hors programme.
Stabilité de l’orthogonal d’un sous-espace stable par une
isométrie vectorielle.

b) Matrices orthogonales

Une matrice A de Mn (R) est orthogonale si A>A = I n .             Interprétation en termes de colonnes et de lignes.
                                                                   Caractérisation comme matrice de changement de base
                                                                   orthonormée.
Caractérisation d’une isométrie vectorielle à l’aide de sa         On mentionne la terminologie « automorphisme ortho-
matrice dans une base orthonormée.                                 gonal », tout en lui préférant « isométrie vectorielle ».
Groupe orthogonal.                                                 Notations On (R), O(n).
Déterminant d’une matrice orthogonale, d’une isométrie
vectorielle.
Isométrie vectorielle directe, isométrie vectorielle indi-
recte.
Groupe spécial orthogonal.                                         Notations SOn (R), SO(n) et SO(E ).

c) Isométries vectorielles en dimension 2

Orientation d’un plan euclidien de dimension 2. Base
directe, base indirecte.
Description des matrices de O 2 (R), de SO2 (R).
Rotation vectorielle d’un plan euclidien orienté.                  On introduit à cette occasion, sans soulever de difficulté,
                                                                   la notion de mesure d’un angle orienté de vecteurs.
Classification des isométries vectorielles d’un plan eucli-
dien.

d) Isométries vectorielles en dimension 3

Orientation d’un espace euclidien de dimension 3. Base
directe, base indirecte.
Orientation d’une droite, d’un plan d’un espace orienté.
Rotation vectorielle d’axe orienté et d’angle donnés. Ré-
flexion vectorielle. Matrices dans une base adaptée.



<!-- p. 12 -->
C ONTENUS                                                   C APACITÉS & C OMMENTAIRES
Réduction en base orthonormée d’une isométrie vecto-               Les étudiants doivent savoir déterminer l’axe et l’angle
rielle directe d’un espace euclidien de dimension 3.               de la rotation.

e) Matrices symétriques réelles

Matrice symétrique réelle.                                         Notation S n (R). La notion d’endomorphisme symétrique
                                                                   est hors programme.
Les sous-espaces propres d’une matrice symétrique réelle
sont deux à deux orthogonaux.
Théorème spectral : pour toute matrice symétrique réelle           A est dite orthogonalement diagonalisable.
A, il existe une matrice orthogonale P et une matrice              La démonstration est hors programme.
diagonale réelle D telles que A = P DP °1 ).
```

### A - Structure préhilbertienne (rappels utilisés dans la partie IX)

```
Vecteurs orthogonaux, sous-espaces orthogonaux.
Orthogonal d’un sous espace vectoriel.                             Notation F ? .
Famille orthogonale, orthonormée (ou orthonormale).
Toute famille orthogonale (finie) de vecteurs non nuls est
libre.
Théorème de Pythagore.
Algorithme d’orthonormalisation de Gram-Schmidt.

d) Bases orthonormées

Existence de bases orthonormées dans un espace eucli-
dien.
Coordonnées d’un vecteur dans une base orthonormée.
Expressions du produit scalaire et de la norme dans une
base orthonormée.

e) Projection orthogonale sur un sous-espace de dimension finie

Si F est un sous-espace vectoriel de dimension finie d’un          En dimension finie : dimension de F ? , vecteur normal à
espace préhilbertien, alors F et F ? sont supplémentaires.         un hyperplan.
Projection orthogonale sur F . Expression du projeté or-           Les étudiants doivent savoir déterminer le projeté ortho-
thogonal d’un vecteur x dans une base orthonormée                  gonal p F (x) en calculant son expression dans une base
de F .                                                             orthonormée de F ou en résolvant un système linéaire
                                                                   traduisant l’orthogonalité de x °p F (x) aux vecteurs d’une
                                                                   famille génératrice de F .
```

### PTSI et PT : structure de groupe
Les deux programmes disent que la définition axiomatique des groupes est hors programme. Aucun des deux ne contient les mots « adjoint » (d'un endomorphisme) ni « Riesz ».
