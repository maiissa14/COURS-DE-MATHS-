# Programme du chapitre (niveau 2 : PT)

Source : sources/maths/programme_2.md, p. PDF 9-10. Conversion d'origine : « ∏ » = λ, « ¬ » = χ, « 2 » = ∈, « ° » = −, « 7! » = ↦.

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


© Ministère de l’Enseignement supérieur, de la Recherche et de l’Innovation, 2021                       Mathématiques PT
http://www.enseignementsup-recherche.gouv.fr                                                                        8/25

<!-- p. 10 -->
C ONTENUS                                               C APACITÉS & C OMMENTAIRES
Toute matrice de Mn (C) est trigonalisable.                        Aucune technique de trigonalisation effective n’est au
                                                                   programme.
                                                                   Expressions du déterminant et de la trace d’un endomor-
                                                                   phisme trigonalisable, d’une matrice trigonalisable en
                                                                   fonction de ses valeurs propres.



```

## Autres mentions

### Compléments d'algèbre linéaire (PT) : sommes directes, sous-espaces stables, trace
```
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

```

### Matrices symétriques réelles (PT)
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

### Équations différentielles scalaires d'ordre 2 (PT)
```
                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Ensemble des solutions

Équation différentielle scalaire d’ordre 2 à coefficients          Équation différentielle homogène associée.
continus y 00 + a(t )y 0 + b(t )y = c(t ).
Théorème de Cauchy linéaire : existence et unicité de la           La démonstration est hors programme.
solution d’un problème de Cauchy.
Espace vectoriel des solutions de l’équation homogène.
Principe de superposition des solutions.
Description de l’ensemble des solutions de l’équation
à partir d’une solution particulière et des solutions de
l’équation homogène associée.

b) Exemples de résolutions

Exemples de recherches de solutions développables en               La résolution explicite de l’équation différentielle doit
série entière.                                                     comporter des indications.
Résolution dans le cas où on connaît une solution de
l’équation homogène ne s’annulant pas.

```
