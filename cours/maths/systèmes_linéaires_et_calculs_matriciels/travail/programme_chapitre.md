# Programme du chapitre

## Programme PTSI : section « Calcul matriciel et systèmes linéaires » (p. PDF 17)

```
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

## Autres mentions

### PTSI, p. PDF 9 : petits systèmes linéaires

```
b) Résolution de petits systèmes linéaires par la méthode du pivot

Système linéaire à coefficients réels de deux ou trois équa-       Interprétation géométrique : intersection de droites
tions à deux ou trois inconnues.                                   dans R2 , de plans dans R3 .
Algorithme du pivot et mise en évidence des opérations             Notations L i $ L j , L i √ ∏L i (∏ 6= 0), L i √ L i + ∏L j .
élémentaires.
```

### PTSI : droites du plan

```
d) Droites

Paramétrage et équation cartésienne d’une droite défi-                   Notation A + Vect(~u ).
                                                                                                      °°!                 °°!
nie par un point et un vecteur directeur, par deux points                Lignes de niveau de M 7! ~u . AM et de M 7! [~
                                                                                                                      u , AM ].
distincts, par un point et un vecteur normal.                            Application à des problèmes de régionnement du plan.
```

### PTSI : plans et droites de l'espace

```
Différents modes de définition d’un plan : par un point            Notation A + Vect(~
                                                                                     u ,~
                                                                                        v ).
et deux vecteurs non colinéaires, un point et un vecteur
normal, trois points non alignés.
Représentation paramétrique et équation cartésienne.               Application à des problèmes de régionnement de l’espace.
                                                                   Exemples de problèmes d’intersections de plusieurs
                                                                   plans.
Différents modes de définition d’une droite : par un point
et un vecteur directeur, par deux points distincts, comme
intersection de deux plans.
Représentation paramétrique et système d’équations car-
tésiennes.
Projeté orthogonal d’un point sur une droite ou un plan.           Application à des calculs de distances.
                                                                   Exemples de problèmes d’intersection.
```

### PTSI : groupe linéaire

```
Automorphismes. Groupe linéaire.                                         Notation GL(E ). On vérifie les propriétés lui conférant
                                                                         une structure de groupe, mais la définition axiomatique
                                                                         des groupes est hors programme.
                                                                         Notation u k pour u 2 GL(E ) et k 2 Z.
```

### PTSI, p. PDF 25 : équations linéaires

```
e) Équations linéaires

Notion d’équation linéaire, i.e. de la forme u(x) = a où           Retour sur les systèmes linéaires, les équations différen-
u 2 L (E , F ), a 2 F . L’ensemble des solutions est soit l’en-    tielles linéaires d’ordres 1 et 2, les suites arithmético-
semble vide, soit de la forme x 0 + Ker u.                         géométriques.
```

### PTSI : noyau, image et rang d'une matrice

```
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
```

### PTSI : systèmes linéaires (second semestre)

```
d) Systèmes linéaires

Interprétation de l’ensemble des solutions d’un système
homogène comme noyau d’une matrice. Rang d’un tel
système, dimension de l’espace des solutions.
Le système AX = B est compatible si et seulement si B
appartient à l’image de A.
Si A est carrée et inversible, le système AX = B possède           Dans ce cas, le système est dit de Cramer.
une unique solution.
```

### PTSI : déterminants

```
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
```

### PT, p. PDF 7 : trace et forme par blocs

```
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

### PT, p. PDF 8 : déterminants

```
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
```
