# Programme officiel du chapitre : Systèmes linéaires

Copie telle quelle des programmes (PTSI : `programme_1.md`, PT : `programme_2.md`).

## Section du chapitre

### PTSI, p. PDF 17 : Calcul matriciel et systèmes linéaires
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

Le programme PT n'a pas de section propre aux systèmes linéaires (voir les mentions ci-dessous).

## Autres mentions

### PTSI, présentation du programme
```
     – La section « Calcul matriciel et systèmes linéaires » fournit le vocabulaire et les techniques de résolution des
        systèmes linéaires, et prépare l’algèbre linéaire du second semestre.
```

### PTSI, p. PDF 9 : petits systèmes linéaires
```
b) Résolution de petits systèmes linéaires par la méthode du pivot

Système linéaire à coefficients réels de deux ou trois équa-       Interprétation géométrique : intersection de droites
tions à deux ou trois inconnues.                                   dans R2 , de plans dans R3 .
Algorithme du pivot et mise en évidence des opérations             Notations L i $ L j , L i √ ∏L i (∏ 6= 0), L i √ L i + ∏L j .
élémentaires.
```

### PTSI, géométrie du plan : droites
```
Caractérisation de la colinéarité de deux vecteurs.

d) Droites

Paramétrage et équation cartésienne d’une droite défi-                   Notation A + Vect(~u ).
```

### PTSI, géométrie de l'espace : plans et droites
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
```

### PTSI, p. PDF 25 : équations linéaires
```
e) Équations linéaires

Notion d’équation linéaire, i.e. de la forme u(x) = a où           Retour sur les systèmes linéaires, les équations différen-
u 2 L (E , F ), a 2 F . L’ensemble des solutions est soit l’en-    tielles linéaires d’ordres 1 et 2, les suites arithmético-
semble vide, soit de la forme x 0 + Ker u.                         géométriques.
```

### PTSI, matrices : noyau et rang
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

### PTSI, p. PDF 26 : systèmes linéaires (second semestre)
```
d) Systèmes linéaires

Interprétation de l’ensemble des solutions d’un système
homogène comme noyau d’une matrice. Rang d’un tel
système, dimension de l’espace des solutions.
Le système AX = B est compatible si et seulement si B
appartient à l’image de A.
Si A est carrée et inversible, le système AX = B possède           Dans ce cas, le système est dit de Cramer.
```

### PTSI, déterminants (formules de Cramer hors programme)
```
F B - Déterminants
Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en terme d’aire et de volume
algébrique est faite via le produit mixte défini dans la section « Géométrie du plan et de l’espace ». Les capacités attendues
sont la connaissance et l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations
élémentaires. Tout excès de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le
vocabulaire des formes multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.
```

### PTSI, déterminant et inversibilité
```
Une matrice carrée est inversible si et seulement si son
déterminant est non nul.
```

### PT, p. PDF 7 : algèbre linéaire, objectifs
```
A - Compléments d’algèbre linéaire

Cette section est organisée autour de trois objectifs :
   – consolider les acquis de la classe de première année ;
   – introduire de nouveaux concepts : produit et somme de plusieurs sous-espaces vectoriels, sous-espaces stables, trace,
      hyperplans ;
   – passer du point de vue géométrique au point de vue matriciel et inversement.
Le programme valorise les interprétations géométriques en dimensions 2 et 3 et préconise l’illustration des notions et
résultats par de nombreuses figures.
```

### PT, hyperplans et systèmes d'équations
```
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

### PT, déterminants (formules de Cramer hors programme)
```
B - Déterminants

Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en termes d’aire et de volume
algébrique est faite via le produit mixte défini en première année. Les capacités attendues sont la connaissance et
l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations élémentaires. Tout excès
de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le vocabulaire des formes
multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.
```

### PT, projection orthogonale
```
espace préhilbertien, alors F et F ? sont supplémentaires.         un hyperplan.
Projection orthogonale sur F . Expression du projeté or-           Les étudiants doivent savoir déterminer le projeté ortho-
thogonal d’un vecteur x dans une base orthonormée                  gonal p F (x) en calculant son expression dans une base
de F .                                                             orthonormée de F ou en résolvant un système linéaire
                                                                   traduisant l’orthogonalité de x °p F (x) aux vecteurs d’une
                                                                   famille génératrice de F .
```
