# Programme officiel PTSI — section du chapitre (recopiée telle quelle)

Source : /mnt/project-files/programme_1.md, section « Calcul matriciel et systèmes linéaires » (p. PDF 17, p. imprimée 16).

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

Mots-clés cherchés : pivot, échelonn, Cramer, homogène, compatible, opérations élémentaires, Gauss, système triangulaire, rang d, équations paramétriques / représentation paramétrique, intersection, comatrice.

### Objectifs (section « Compléments de calcul algébrique et de trigonométrie »)
```

Compléments de calcul algébrique et de trigonométrie
Cette section « boîte à outils » complète l’enseignement du lycée sur un certain nombre de points importants pour la suite :
   – calculs de sommes et de produits, dont la formule du binôme ;
   – résolution de petits systèmes linéaires par l’algorithme du pivot ;
   – manipulation d’inégalités et résolution d’inéquations ;
```
### Compléments de calcul algébrique, b) Résolution de petits systèmes linéaires par la méthode du pivot
```
b) Résolution de petits systèmes linéaires par la méthode du pivot

Système linéaire à coefficients réels de deux ou trois équa-       Interprétation géométrique : intersection de droites
tions à deux ou trois inconnues.                                   dans R2 , de plans dans R3 .
Algorithme du pivot et mise en évidence des opérations             Notations L i $ L j , L i √ ∏L i (∏ 6= 0), L i √ L i + ∏L j .
élémentaires.
```
### Architecture du programme
```
Enfin, les fonctions de deux variables préparent au programme de deuxième année.
La section de géométrie prolonge l’étude du plan et de l’espace faite au lycée, en y ajoutant notamment produit vectoriel
et produit mixte. Elle permet d’illustrer géométriquement la théorie des systèmes linéaires et de renforcer l’intuition
géométrique en lien avec l’étude des espaces vectoriels abstraits.
        réelle sur des bases solides.
     – La section « Calcul matriciel et systèmes linéaires » fournit le vocabulaire et les techniques de résolution des
        systèmes linéaires, et prépare l’algèbre linéaire du second semestre.
Le professeur organise l’enseignement de la manière qui lui semble la plus profitable, en gardant à l’esprit le fait que la
```
### Géométrie de l'espace (représentations paramétriques, intersections)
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
### Applications linéaires, e) Équations linéaires
```
e) Équations linéaires

Notion d’équation linéaire, i.e. de la forme u(x) = a où           Retour sur les systèmes linéaires, les équations différen-
u 2 L (E , F ), a 2 F . L’ensemble des solutions est soit l’en-    tielles linéaires d’ordres 1 et 2, les suites arithmético-
semble vide, soit de la forme x 0 + Ker u.                         géométriques.
```
### Matrices et applications linéaires, d) Systèmes linéaires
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
### Déterminants (formules de Cramer et comatrice hors programme)
```
F B - Déterminants
Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en terme d’aire et de volume
algébrique est faite via le produit mixte défini dans la section « Géométrie du plan et de l’espace ». Les capacités attendues
sont la connaissance et l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations
élémentaires. Tout excès de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le
vocabulaire des formes multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.
Développement par rapport à une colonne ou une ligne               La démonstration n’est pas exigible.
du déterminant d’une matrice.                                      La notion de comatrice est hors programme.
```
