# Programme officiel : Déterminants

Texte recopié tel quel de la conversion (caractères parasites compris).

## PTSI (niveau 1), p. PDF 26

```
F B - Déterminants
Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en terme d’aire et de volume
algébrique est faite via le produit mixte défini dans la section « Géométrie du plan et de l’espace ». Les capacités attendues
sont la connaissance et l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations
élémentaires. Tout excès de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le
vocabulaire des formes multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Déterminant d’une matrice carrée

Il existe une unique application f : Mn (K) ! K vérifiant          La démonstration de ce théorème pour n 4 et la notion
les trois propriétés suivantes :                                   générale de forme multilinéaire sont hors programme.
  i. f est linéaire par rapport à chacune des colonnes de          Pour n 2 {2, 3}, on fait le lien avec le produit mixte de deux
     sa variable ;                                                 ou trois vecteurs.
                                                                   On notera det(A) le nombre f (A) pour toute matrice A
 ii. f est antisymétrique par rapport aux colonnes de sa
                                                                   de Mn (K).
     variable ;
iii. f (I n ) = 1.


b) Propriétés du déterminant

Le déterminant d’une matrice ayant deux colonnes égales
est nul.
Expression de det(∏A) pour ∏ 2 K et A 2 Mn (K).
Effet sur un déterminant des opérations élémentaires en            Les étudiants doivent savoir calculer un déterminant par
colonnes.                                                          opérations élémentaires sur les colonnes.
Déterminant d’une matrice triangulaire.
Une matrice carrée est inversible si et seulement si son
déterminant est non nul.
Déterminant d’un produit de matrices carrées.                      La démonstration est hors programme.
Déterminant de l’inverse.
Déterminant de la transposée.                                      La démonstration est hors programme.
                                                                   Le déterminant vérifie les mêmes propriétés vis-à-vis des
                                                                   lignes que des colonnes.
Développement par rapport à une colonne ou une ligne               La démonstration n’est pas exigible.
du déterminant d’une matrice.                                      La notion de comatrice est hors programme.

c) Déterminant d’une famille de vecteurs, d’un endomorphisme

Déterminant d’une famille de vecteurs dans une base.               La formule de changement de base pour un déterminant
Caractérisation des bases.                                         est hors programme.
Déterminant d’un endomorphisme. Caractérisation des                Traduction sur le déterminant d’un endomorphisme des
automorphismes.                                                    propriétés relatives au déterminant d’une matrice. F

```

## PT (niveau 2), p. PDF 8

```
B - Déterminants

Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en termes d’aire et de volume
algébrique est faite via le produit mixte défini en première année. Les capacités attendues sont la connaissance et
l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations élémentaires. Tout excès
de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le vocabulaire des formes
multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Déterminant d’une matrice carrée

Il existe une unique application det : Mn (K) ! K véri-            La démonstration de ce théorème pour n 4 et la notion
fiant les trois propriétés suivantes :                             générale de forme multilinéaire sont hors programme.
  i. det est linéaire par rapport à chacune des colonnes           Pour n 2 {2, 3}, on fait le lien avec le produit mixte de deux
     de sa variable ;                                              ou trois vecteurs.

 ii. det est antisymétrique par rapport aux colonnes de
     sa variable ;
iii. det(I n ) = 1.


b) Propriétés du déterminant

Le déterminant d’une matrice ayant deux colonnes égales
est nul.
Expression de det(∏A) pour ∏ 2 K et A 2 Mn (K).
Effet sur un déterminant des opérations élémentaires en            Les étudiants doivent savoir calculer un déterminant par
colonnes.                                                          opérations élémentaires sur les colonnes.
Déterminant d’une matrice triangulaire.
Une matrice carrée est inversible si et seulement si son           Le déterminant d’une matrice carrée est nul si et seule-
déterminant est non nul.                                           ment si la famille de ses colonnes est liée.
Déterminant d’un produit de matrices carrées.                      La démonstration est hors programme.
Déterminant de l’inverse.
Déterminant de la transposée.                                      La démonstration est hors programme.
                                                                   Le déterminant vérifie les mêmes propriétés vis-à-vis des
                                                                   lignes que des colonnes.
Développement par rapport à une colonne ou une ligne               La démonstration n’est pas exigible.
du déterminant d’une matrice.                                      La notion de comatrice est hors programme.

c) Déterminant d’une famille de vecteurs, d’un endomorphisme

Déterminant d’une famille de vecteurs dans une base.               La formule de changement de base pour un déterminant
Caractérisation des bases.                                         est hors programme.
Déterminant d’un endomorphisme. Caractérisation des                Traduction sur le déterminant d’un endomorphisme des
automorphismes.                                                    propriétés relatives au déterminant d’une matrice.

```

## Autres mentions

### PTSI : objectifs de la section « Matrices et déterminants »

```
Matrices et déterminants
Les objectifs de cette section sont les suivants :
  – présenter les liens entre applications linéaires et matrices, de manière à exploiter les changements de registres
     (géométrique, numérique, formel) ;
  – étudier l’effet d’un changement de bases sur la représentation matricielle d’une application linéaire et d’un vecteur ;
F – introduire la notion de déterminant d’une matrice carrée et en établir les principales propriétés.F
```

### PTSI : produit mixte dans le plan orienté

```
c) Produit mixte dans le plan orienté
Définition géométrique : si ~    u et ~v sont
                                          ° non ¢ nuls, alors            Interprétation en terme d’aire orientée d’un parallélo-
                   [~
                    u ,~
                       v ] = k~
                              u kk~
                                  v k sin ~u ,~
                                              v                          gramme.
et [~
    u ,~
       v ] = 0 sinon.                                                    La notion d’orientation du plan est admise.
Bilinéarité, antisymétrie.                                               La démonstration n’est pas exigible.
Expression dans une base orthonormée directe.
Caractérisation de la colinéarité de deux vecteurs.
```

### PTSI : produit vectoriel dans l'espace orienté

```
c) Produit vectoriel dans l’espace orienté
Définition géométrique du produit vectoriel de deux vec-                 Notation ~u ^~v.
teurs : si ~
           u et ~
                v sont non colinéaires, alors le produit vecto-          La notion d’orientation de l’espace, reposant sur les
riel de ~
        u et ~
             v est le vecteur ~n orthogonal au plan Vect(~     u ,~
                                                                  v ),   conventions physiques usuelles, est admise.
de norme k~   u kk~
                  v k| sin(~
                           u ,~
                              v )|, tel que (~
                                             u ,~
                                                v ,~
                                                   n ) soit une base     Interprétation de k~
                                                                                            u ^~
                                                                                               v k comme aire du parallélogramme
directe ; sinon le produit vectoriel est le vecteur nul.                 construit sur ~
                                                                                       u et ~
                                                                                            v.
Bilinéarité, antisymétrie, expression dans une base ortho-               Les démonstrations sont hors programme.
normée directe.
Condition de colinéarité de deux vecteurs.
```

### PTSI : produit mixte dans l'espace orienté

```
d) Produit mixte dans l’espace orienté
Définition du produit mixte de trois vecteurs :                          Interprétation de [~
                                                                                            u ,~
                                                                                               v, w
                                                                                                  ~ ] comme volume orienté du pa-
                 [~
                  u ,~
                     v, w
                        ~ ] = (~
                               u ^~
                                  v) · w
                                       ~.                                rallélépipède construit sur les vecteurs ~
                                                                                                                  u ,~
                                                                                                                     v et w
                                                                                                                          ~.
```

### PTSI : opérations élémentaires en termes de produit matriciel

```
b) Opérations élémentaires
Interprétation des opérations élémentaires sur les lignes
et sur les colonnes en termes de produit matriciel.
```

### PTSI : rang : lignes, colonnes, transposition

```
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
```

### PTSI : matrices semblables

```
Matrices semblables.                                               Exemples de recherche d’une matrice simple semblable
                                                                   à une matrice donnée.
```

### PTSI : systèmes de Cramer

```
Si A est carrée et inversible, le système AX = B possède           Dans ce cas, le système est dit de Cramer.
une unique solution.
```

### PT : présentation de l'algèbre

```
Le programme d’algèbre comprend deux sections. La première prolonge l’étude de l’algèbre linéaire abordée en
première année, introduit la notion de déterminant en dimension quelconque et aboutit à une solide étude de la
réduction : diagonalisation, trigonalisation. La deuxième, après quelques généralités sur les espaces préhilbertiens et le
théorème de projection orthogonale sur un sous-espace de dimension finie, étudie les isométries vectorielles d’un
espace euclidien avec un accent sur les dimensions 2 et 3. Le théorème spectral est étudié du point de vue matriciel.
```

### PT : forme par blocs et sous-espaces stables

```
b) Sous-espaces stables
Sous-espace stable par un endomorphisme. Endomor-                  Les étudiants doivent savoir interpréter une forme matri-
phisme induit. Matrice dans une base adaptée.                      cielle par blocs en termes de stabilité d’un sous-espace
                                                                   et, inversement, traduire cette stabilité sous forme matri-
                                                                   cielle.
```

### PT : polynôme caractéristique

```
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
```

### PT : déterminant d'un endomorphisme trigonalisable

```
                                                                   Expressions du déterminant et de la trace d’un endomor-
                                                                   phisme trigonalisable, d’une matrice trigonalisable en
                                                                   fonction de ses valeurs propres.
```

### PT : déterminant d'une matrice orthogonale, d'une isométrie

```
Déterminant d’une matrice orthogonale, d’une isométrie
vectorielle.
Isométrie vectorielle directe, isométrie vectorielle indi-
recte.
Groupe spécial orthogonal.                                         Notations SOn (R), SO(n) et SO(E ).
```

### PT : orientation en dimension 2

```
c) Isométries vectorielles en dimension 2
Orientation d’un plan euclidien de dimension 2. Base
directe, base indirecte.
```

### PT : orientation en dimension 3

```
d) Isométries vectorielles en dimension 3
Orientation d’un espace euclidien de dimension 3. Base
directe, base indirecte.
Orientation d’une droite, d’un plan d’un espace orienté.
```

### PT : courbure et déterminant

```
                                                                   La formule donnant la courbure à partir du déterminant
                                                                   de la vitesse et de l’accélération est hors programme.
```

### PT : matrice hessienne

```
Nature d’un point critique.                                        Classification à l’aide du déterminant et de la trace de la
                                                                   matrice hessienne.
```
