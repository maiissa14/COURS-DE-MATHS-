## Programme PTSI (lignes 424-432)

```
C ONTENUS                                               C APACITÉS & C OMMENTAIRES
b) Résolution de petits systèmes linéaires par la méthode du pivot

Système linéaire à coefficients réels de deux ou trois équa-       Interprétation géométrique : intersection de droites
tions à deux ou trois inconnues.                                   dans R2 , de plans dans R3 .
Algorithme du pivot et mise en évidence des opérations             Notations L i $ L j , L i √ ∏L i (∏ 6= 0), L i √ L i + ∏L j .
élémentaires.
```

## Programme PTSI (lignes 953-1012)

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

# Autres mentions

## Programme PTSI (lignes 1003)

```
                                                                   une structure de groupe, mais la définition axiomatique
```

## Programme PTSI (lignes 1601-1602)

```
Toute matrice carrée inversible à gauche ou à droite est
inversible.
```

## Programme PTSI (lignes 1628-1636)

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

## Programme PTSI (lignes 1645-1646)

```
élémentaires. Tout excès de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le
vocabulaire des formes multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.
```

## Programme PTSI (lignes 1671-1674)

```
Une matrice carrée est inversible si et seulement si son
déterminant est non nul.
Déterminant d’un produit de matrices carrées.                      La démonstration est hors programme.
Déterminant de l’inverse.
```

## Programme PT (lignes 298-301)

```
Trace d’une matrice carrée.                                        Notation tr(A).
Linéarité de la trace, relation tr(AB ) = tr(B A).
Deux matrices semblables ont même trace.
Trace d’un endomorphisme en dimension finie.
```

## Programme PT (lignes 326-327)

```
de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le vocabulaire des formes
multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.
```

## Programme PT (lignes 353)

```
Déterminant d’un produit de matrices carrées.                      La démonstration est hors programme.
```
