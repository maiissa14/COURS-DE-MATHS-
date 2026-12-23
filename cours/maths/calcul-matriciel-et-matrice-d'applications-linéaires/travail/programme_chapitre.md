# Programme officiel PTSI : calcul matriciel et matrices d'applications linéaires

Source : `sources/maths/programme_1.md`, texte recopié tel quel (défauts de conversion compris).

## Section « Calcul matriciel et systèmes linéaires » (p. PDF 17)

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

## Section « Matrices et déterminants », partie A (p. PDF 25-26)

La partie B (déterminants) n'est pas dans le chapitre.

```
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

# Autres mentions

## Organisation du programme (p. PDF 5-6)

```
     – La section « Calcul matriciel et systèmes linéaires » fournit le vocabulaire et les techniques de résolution des
        systèmes linéaires, et prépare l’algèbre linéaire du second semestre.
Le professeur organise l’enseignement de la manière qui lui semble la plus profitable, en gardant à l’esprit le fait que la
```

## Compléments de calcul algébrique : systèmes linéaires et pivot (p. PDF 9)

```
b) Résolution de petits systèmes linéaires par la méthode du pivot

Système linéaire à coefficients réels de deux ou trois équa-       Interprétation géométrique : intersection de droites
tions à deux ou trois inconnues.                                   dans R2 , de plans dans R3 .
Algorithme du pivot et mise en évidence des opérations             Notations L i $ L j , L i √ ∏L i (∏ 6= 0), L i √ L i + ∏L j .
élémentaires.
```

## Espaces vectoriels, dimension et rang d'une famille (p. PDF 23)

```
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

```

## Espaces vectoriels et applications linéaires, C (p. PDF 24)

```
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
```
