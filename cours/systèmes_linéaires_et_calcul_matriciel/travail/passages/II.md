# Dossier de la partie II

## Plan

I. Matrices et combinaisons linéaires
II. Produit matriciel et transposition
  A. Produit matriciel
    1. Définition et disposition des calculs
    2. Pièges du produit
    3. Propriétés du produit
    4. Lignes, colonnes et matrices élémentaires dans un produit
    5. Produit par blocs
  B. Transposition
    1. Transposée d'une matrice
    2. Propriétés de la transposition
III. Opérations élémentaires et systèmes linéaires
IV. Résolution des systèmes linéaires
V. Matrices carrées
VI. Matrices inversibles
VII. Opérations élémentaires et calcul de l'inverse

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des coefficients, R ou C | $\mathbb{K}$ | IK, K |
| global | intervalle d'entiers | $\llbracket 1, n \rrbracket$ | [1, n], [[1, n]] |
| global | ensemble des matrices à n lignes et p colonnes | $\mathcal{M}_{n,p}(\mathbb{K})$ | $M_{n,p}(\mathbb{K})$ |
| global | ensemble des matrices carrées de taille n | $\mathcal{M}_n(\mathbb{K})$ | $M_n(\mathbb{K})$ |
| global | matrice et ses coefficients | $A = (a_{i,j})$ | $a_{ij}$, $A_{ij}$ |
| global | coefficient d'indice (i,j) d'une expression matricielle | $[AB]_{i,j}$ | $(AB)_{ij}$, $(A \times B)_{i,j}$ |
| global | i-ème ligne d'une matrice | $L_i$ | $L_i(A)$ |
| global | j-ème colonne d'une matrice | $C_j$ | $C_j(A)$ |
| global | matrice nulle | $0_{n,p}$ ou $0$ | $O_{n,p}$, $0_{\mathcal{M}_{n,p}(\mathbb{K})}$ |
| global | matrice identité | $I_n$ | $I$ |
| global | symbole de Kronecker | $\delta_{i,j}$ | |
| global | matrice élémentaire | $E_{i,j}$ | $E_{ij}$, $E_{i,j}^{(n,p)}$ seulement si la taille est ambiguë |
| global | scalaires d'une combinaison linéaire | $\lambda, \mu$ | $\alpha, \beta$ (L2) |
| global | transposée de A | $A^{\top}$ | $A^T$, ${}^tA$ |
| global | matrice de transvection | $T_{i,j}(\lambda)$ | $T_{i,j,\lambda}$, $T_{i,j}^n(\lambda)$, $E_{L_i \leftarrow L_i + \lambda L_j}$ |
| global | matrice de dilatation | $D_i(\mu)$ | $D_{i,\mu}$, $D_i^n(\lambda)$, $E_{L_i \leftarrow \lambda L_i}$ |
| global | matrice de permutation de deux lignes | $P_{i,j}$ | $P_{i,j}^n$, $E_{L_i \leftrightarrow L_j}$, P (L3) |
| global | équivalence par lignes | $A \underset{L}{\sim} B$ | $A \sim B$ (L1, L2) |
| global | équivalence par colonnes | $A \underset{C}{\sim} B$ | |
| global | système linéaire | $(S)$ | $(\mathcal{S})$ |
| global | système homogène associé | $(S_0)$ | $(S_o)$, $(\mathcal{S}_0)$ |
| global | ensemble des solutions de (S) | $\mathcal{S}$ | S |
| global | ensemble des solutions du système homogène associé | $\mathcal{S}_0$ | $S_0$, $\mathcal{S}_o$ |
| global | matrice colonne des inconnues | $X$ | |
| global | matrice colonne du second membre | $B$ | $Y$ quand il est quelconque dans le calcul de l'inverse |
| global | solution particulière d'un système | $X_0$ | $X_1$, $X_{\mathrm{part}}$, $x^\circ$ |
| global | rang d'un système échelonné | $r$ | |
| global | ensemble des combinaisons linéaires | $\operatorname{Vect}(X_1, \ldots, X_r)$ | |
| global | matrice diagonale | $\operatorname{Diag}(\lambda_1, \ldots, \lambda_n)$ | diag |
| global | matrice pleine de 1 | $J$ | |
| global | ensemble des matrices diagonales | $\mathcal{D}_n(\mathbb{K})$ | |
| global | ensemble des matrices triangulaires supérieures | $\mathcal{T}_n^+(\mathbb{K})$ | |
| global | ensemble des matrices triangulaires inférieures | $\mathcal{T}_n^-(\mathbb{K})$ | |
| global | ensemble des matrices symétriques | $\mathcal{S}_n(\mathbb{K})$ | $S_n(\mathbb{K})$ |
| global | ensemble des matrices antisymétriques | $\mathcal{A}_n(\mathbb{K})$ | |
| global | inverse de A | $A^{-1}$ | |
| global | groupe linéaire | $\mathrm{GL}_n(\mathbb{K})$ | $\mathcal{GL}_n(\mathbb{K})$ |
| global | trace de A | $\operatorname{tr}(A)$ | Tr(A) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | toutes | K est R ou C (L2 dit « un corps ») ; n, p, q, r sont des entiers non nuls |
| D2 | toutes | toutes | un exemple réel de L7 s'énonce dans R ; les résultats généraux s'énoncent dans K |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| calcul-matriciel-1-p5-1.jpg | matrice B, colonne j encadrée, flèche vers le bas | R43 |
| calcul-matriciel-1-p5-2.jpg | matrice A, ligne i encadrée, flèche vers le coefficient (i,j) du produit | R43 |
| calcul-matriciel-et-systeme-lineaire-p5-3.jpg | ligne i de A encadrée et coefficient (i,j) du produit AB | R43 |
| calcul-matriciel-et-systeme-lineaires-p5-3.jpg | ligne i de A encadrée et coefficient (i,j) du produit AB | R43 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-527 | K désigne R ou C ; n et p sont des entiers non nuls |
| L2:l1-1208 | K désigne un corps, par exemple R ou C |
| L3:l1-838 | K désigne R ou C ; n, p, q, r, s sont des entiers non nuls |
| L4:l27-1423 | K désigne R ou C ; n et p sont des entiers non nuls |
| L5:l27-1472 | K désigne R ou C ; n et p sont des entiers non nuls |

## Énoncés des autres parties (pour les renvois)

R27 Règles de calcul de l'addition et du produit par un scalaire
R31 Stabilité par combinaison linéaire
R39 Décomposition d'une matrice sur les matrices élémentaires
R89 Opérations sur les lignes : produit à gauche
R91 Opérations sur les colonnes : produit à droite
R111 Un système homogène est toujours compatible
R114 Compatible si et seulement si B est combinaison linéaire des
R115 Linéarité de l'application qui à X associe AX
R116 Structure de l'ensemble des solutions du système homogène
R117 Structure de l'ensemble des solutions d'un système compatibl
R126 Les opérations élémentaires donnent un système équivalent
R132 Solution unique d'un système triangulaire
R138 Solutions d'un système échelonné
R145 Tout système linéaire équivaut à un système échelonné
R155 Existence et unicité de la forme échelonnée réduite
R157 Aucune solution, une seule ou une infinité
R158 Système homogène avec plus d'inconnues que d'équations
R161 Système de Cramer et système triangulaire équivalent
R162 Système de Cramer et système homogène associé
R168 Vecteur normal à une droite du plan
R170 Intersection de deux droites du plan : trois cas
R173 Intersection de deux plans : trois cas
R183 Équations paramétriques d'une droite, d'un plan
R189 Stabilité des matrices carrées par combinaison linéaire et p
R193 L'ensemble des matrices carrées est un anneau
R195 Règles de calcul des puissances
R199 Formule du binôme pour deux matrices qui commutent
R200 Factorisation d'une différence de puissances
R215 Combinaisons linéaires et produits de matrices diagonales
R217 Puissances d'une matrice diagonale
R225 Triangulaire supérieure et inférieure : diagonale
R226 Combinaisons linéaires de matrices triangulaires
R227 Produit de matrices triangulaires et diagonale du produit
R237 Décomposition unique en symétrique plus antisymétrique
R242 Linéarité de la trace
R243 Trace de la transposée
R244 Trace du produit AB et du produit BA
R259 Unicité de l'inverse, notation de l'inverse
R270 Simplification par une matrice inversible, à gauche ou à dro
R271 Inverse de l'inverse
R272 Inverse d'un produit
R274 Inverse d'un produit de m matrices
R275 Inverse d'une puissance
R277 Inverse d'une transposée
R279 Système de matrice inversible : solution unique
R280 Système de Cramer si et seulement si A est inversible
R282 Inversibilité : AX = Y a une solution unique pour tout Y
R284 Colonne ou ligne combinaison linéaire des autres
R289 Inversibilité et inverse d'une matrice de taille 2
R291 Déterminant d'un produit de matrices de taille 2
R294 Formules de Cramer pour un système 2x2
R297 Les matrices d'opérations élémentaires sont inversibles
R298 Les opérations élémentaires conservent l'inversibilité
R302 Inversible si et seulement si la forme échelonnée réduite es
R303 Équivalence : inversible, homogène à solution unique, tout s
R304 Inversibilité à gauche ou à droite
R305 Première colonne nulle sous le premier coefficient : sous-ma
R306 Une matrice inversible se transforme en l'identité
R307 Inverse comme produit de matrices d'opérations
R326 Inversibilité et inverse d'une matrice diagonale
R327 Inversibilité d'une matrice triangulaire
R330 Inverse d'une matrice triangulaire et ses coefficients diago

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R40 | Condition d'existence du produit | remarque | L1:l203,L2:l150,L3:l69-73,L4:l194,L5:l198 | II.A.1 | mixte |
| R41 | Produit de deux matrices | définition | L1:l51-53,L2:l152-164,L3:l55-64,L4:l157-162,L5:l159-164 | II.A.1 | mixte |
| R42 | Disposition pratique et calcul ligne par colonne | méthode | L1:l205-218,L2:l167-173,L4:l165-168,L5:l167-170 | II.A.1 | mixte |
| R43 | Schéma du produit ligne par colonne | figure | L1:l221,L1:l225,L4:l171,L5:l173 | II.A.1 | mixte |
| R44 | Disposition pour un produit de trois facteurs | remarque | L1:l223 | II.A.1 | garder L1 |
| R45 | Produit d'une matrice 2x3 par une matrice 3x2 | exemple | L2:l177-186 | II.A.1 | garder L2 |
| R46 | Produit d'une matrice 3x2 par une matrice 2x3 | exemple | L3:l67 | II.A.1 | garder L3 |
| R47 | Produit possible dans un ordre, impossible dans l'autre | exemple | L4:l196-210,L5:l200-214 | II.A.1 | mixte |
| R48 | Ligne par colonne et produit scalaire de deux vecteurs | exemple | L2:l189-195 | II.A.1 | garder L2 |
| R49 | Coefficient du produit vu comme produit scalaire | remarque | L2:l198 | II.A.1 | garder L2 |
| R50 | Ligne (1 2 3) par colonne et colonne par ligne | exemple | L4:l175-181,L5:l179-185 | II.A.1 | mixte |
| R51 | Le produit d'une matrice par une colonne est une colonne | remarque | L3:l79 | II.A.1 | garder L3 |
| R52 | Le produit matriciel n'est pas commutatif | mise en garde | L1:l76,L2:l202-204,L3:l81-84 | II.A.2 | mixte |
| R53 | Deux produits AB et BA différents | exemple | L2:l207 | II.A.2 | garder L2 |
| R54 | Un produit peut être nul sans facteur nul | mise en garde | L2:l210-212,L3:l87-90,L4:l214-216,L5:l218-220 | II.A.2 | mixte |
| R55 | Produit nul de deux matrices 2x2 non nulles | exemple | L2:l214-217 | II.A.2 | garder L2 |
| R56 | AB = AC n'entraîne pas B = C | mise en garde | L2:l220,L4:l218,L5:l222 | II.A.2 | mixte |
| R57 | Matrices telles que AB = AC avec B différent de C | exemple | L2:l222-225 | II.A.2 | garder L2 |
| R58 | Bilinéarité du produit matriciel | proposition + preuve | L1:l62-74,L2:l232-238,L3:l111-121,L4:l221-231,L5:l225-235,L4:l1134-1137,L5:l1184-1187 | II.A.3 | mixte ; à compléter : dans L3, écrire B dans la seconde égalité comme une matrice de même taille que A |
| R59 | Le produit est une application bilinéaire | remarque | L4:l233-241,L5:l237-243 | II.A.3 | mixte |
| R60 | Associativité du produit matriciel | proposition + preuve | L1:l62-74,L2:l232-238,L3:l111-121,L4:l244-255,L5:l245-257,L2:l240-255,L3:l124-127,L4:l1140-1154,L5:l1190-1204 | II.A.3 | mixte ; à compléter : dans L4 et L5, la dernière somme sur l va de 1 à p |
| R61 | Le produit est associatif dans les matrices carrées | remarque | L4:l257 | II.A.3 | garder L4 |
| R62 | Produit par une matrice nulle | proposition | L1:l62-74,L2:l232-238 | II.A.3 | mixte |
| R63 | Les matrices identités sont neutres pour le produit | théorème + preuve | L1:l62-74,L2:l267-272,L3:l111-121,L4:l190,L5:l194,L4:l677,L5:l677,L2:l275-281 | II.A.3 | mixte |
| R64 | Produit JAJ avec J pleine de 1 | exemple | L3:l130 | II.A.3 | garder L3 |
| R65 | Produit de deux matrices élémentaires | proposition + preuve | L4:l261-271,L5:l261-279,L4:l1156-1172,L5:l1206-1222 | II.A.4 | mixte |
| R66 | Produit d'une matrice par une matrice élémentaire | proposition + preuve | L4:l273-281,L5:l281-289,L4:l1175-1203,L5:l1225-1253 | II.A.4 | mixte |
| R67 | Extraire une colonne ou une ligne par un produit | théorème | L3:l93-105 | II.A.4 | garder L3 ; à compléter : B est de taille (p,r), pas (q,r) |
| R68 | Produit par une colonne ou une ligne : combinaison des colonnes ou des lignes | propriété | L1:l231-243,L3:l93-105,L4:l530-534,L5:l536-540 | II.A.4 | mixte |
| R69 | Colonnes et lignes d'un produit | proposition + preuve | L3:l93-105,L4:l308-316,L5:l314-322,L4:l1205-1223,L5:l1255-1273 | II.A.4 | mixte |
| R70 | Produits calculés colonne par colonne | exemple | L3:l107 | II.A.4 | garder L3 |
| R71 | Égalité de deux matrices par AX = BX pour tout X | propriété + preuve | L4:l286-294,L5:l292-300,L4:l1005,L4:l1329-1337 | II.A.4 | mixte |
| R72 | Si AX = 0 pour tout X alors A = 0 | remarque | L4:l296-302,L5:l304-310 | II.A.4 | mixte |
| R73 | Produit par blocs | théorème | L3:l160-166 | II.A.5 | garder L3 |
| R74 | Produits par blocs avec l'identité | exemple | L3:l168 | II.A.5 | garder L3 |
| R75 | Transposée d'une matrice | définition | L1:l78-80,L2:l1007-1023,L3:l173,L4:l320-322,L5:l326-328 | II.B.1 | mixte |
| R76 | Transposées de trois matrices | exemple | L2:l1026-1033 | II.B.1 | garder L2 |
| R77 | Transposées d'une matrice 2x3 et d'une colonne | exemple | L3:l175 | II.B.1 | garder L3 |
| R78 | Transposée d'une matrice 3x2 | exemple | L4:l324,L5:l330 | II.B.1 | mixte |
| R79 | Transposée d'une matrice élémentaire | exemple | L4:l326,L5:l334 | II.B.1 | mixte |
| R80 | Transposée de la transposée | proposition | L2:l1036-1050,L3:l177-183,L4:l330,L5:l338 | II.B.2 | mixte |
| R81 | Linéarité de la transposition | proposition + preuve | L1:l56-60,L2:l1036-1050,L3:l177-183,L4:l332-341,L5:l340-349,L4:l344-347,L5:l352-355 | II.B.2 | mixte |
| R82 | La transposition est une application linéaire | remarque | L4:l355-361,L5:l363-369 | II.B.2 | mixte |
| R83 | Transposée d'un produit | proposition + preuve | L1:l56-60,L2:l1036-1050,L3:l177-183,L4:l363-368,L5:l371-376,L3:l185-188,L4:l371-374,L5:l379-382 | II.B.2 | mixte |

# Extraits des sources

## L1 p. 1, lignes 43-88
Théorème 12.1.— $\mathcal{M}_{n,p}(\mathbb{K})$ est stable par combinaison linéaire, c'est-à-dire que

$$
\boxed {\forall (A, B) \in \mathcal {M}_{n, p} (\mathbb {K})^{2}, (\lambda , \mu) \in \mathbb {K}^{2}, \lambda A + \mu B \in \mathcal {M}_{n, p} (\mathbb {K})}
$$

Remarque : dans $\mathcal{M}_{n,p}(\mathbb{K})$, toute matrice est combinaison linéaire de matrices élémentaires.

Définition : Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathcal{M}_{p,q}(\mathbb{K})$. On définit la

- matrice produit $A \times B \in \mathcal{M}_{n,q}(\mathbb{K})$ par: $\forall (i,j) \in [[1,n]] \times [[1,q]], (A \times B)_{i,j} = \sum_{k=1}^{p} a_{i,k} \times b_{k,j}$.

<!-- p. 2 -->
Proposition 12.3.— Propriétés de la transposition —. Soit A, B des matrices à coefficients dans K,  $\lambda, \mu$  des scalaires. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :

- $(\lambda A + \mu B)^{T} = \lambda A^{T} + \mu B^{T}$

- $(A \times B)^{T} = B^{T} \times A^{T}$

Théorème 12.2.— Propriétés du produit de matrices —. Soit A, B, C des matrices à coefficients dans K. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :

- $A \times (B \times C) = (A \times B) \times C$

- $A \times (B + C) = A \times B + A \times C$

- $(A + B) \times C = A \times C + B \times C$

- $\lambda(A \times B) = (\lambda A) \times B = A \times (\lambda B)$

- Si  $A \in M_{n,p}$  alors  $I_n \times A = A \times I_p = A$

- $A \times O = O$  et  $O \times A = O$

Attention! même lorsque ces produits sont définis, on n'a pas en général que $A \times B = B \times A$.

Définition : Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on définit, la :

- transposée de $A$, notée $A^T \in \mathcal{M}_{p,n}(\mathbb{K})$ par $\forall (i,j) \in [1,p] \times [1,n]$, $(A^T)_{i,j} = a_{j,i}$.

### Matrices et systèmes d'équations linéaires

Proposition 12.4.— Écriture matricielle des systèmes d’équations linéaires —. Considérons le système de n équations linéaires à p inconnues (S) ci-dessous. On note $A = (a_{i,j}) \in \mathcal{M}_{n,p}(\mathbb{K})$ la matrice des coefficients et $B = (b_i) \in \mathcal{M}_{n,1}(\mathbb{K})$ la matrice colonne second membre. On a alors l’écriture matricielle :

$$
a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, p} x_{p} = b_{1}
$$

## L1 p. 4, lignes 195-251
<!-- p. 5 -->
## Méthodes

### Produit de deux matrices

### Disposition pratique pour le produit

Avant tout, pour que le produit de deux matrices A et B soit défini, il est nécessaire que les dimensions de A et B soient compatibles : A doit avoir autant de colonnes que B a de lignes.

### Méthode 12.1.— Comment effectuer un produit de deux matrices

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathcal{M}_{p,q}(\mathbb{K})$. Le produit $A \times B$ est bien défini, il s'agit d'une matrice $C \in \mathcal{M}_{n,q}(\mathbb{K})$. Pour la déterminer

1 On peut présenter le calcul comme ci-dessous.

② On calcule «l'un après l'autre» les $n \times q$ coefficients de C : le coefficient $c_{i,j}$ est le résultat du produit de la i-ième ligne de A par la j-ième colonne de B.

### Le produit ligne-colonne

Pour effectuer ce calcul, il est utile de disposer ce calcul comme indiqué ci-contre. Notons $C = A \times B$. Le coefficient $c_{i,j}$ de $C$ qui se trouve à la $i$ -ième ligne et à la $j$ -ième colonne est la somme des produits des coefficients de la $i$ -ième ligne de $A$ par ceux de la $j$ -ième colonne de $B$ :

$$
c_{i, j} = \sum_{k = 1}^{p} a_{i, k} b_{k, j} = a_{i, 1} b_{1, j} + \dots + a_{i, k} b_{k, j} + \dots + a_{i, p} b_{p, j}
$$

![Figure](figures/calcul-matriciel-1-p5-1.jpg)

Cette disposition vaut aussi pour les produits de trois matrices ou plus encore. Il suffit d'écrire tous les facteurs à droite de B et d'effectuer les produits de proche en proche.

![Figure](figures/calcul-matriciel-1-p5-2.jpg)

Remarque : le produit de deux matrices triangulaires supérieures (resp. inférieures) est une ma-trice triangulaire supérieure (resp. inférieure), le produit de matrices diagonales est une matrice diagonale.

Mise en œuvre : exercices 12.1 à 12.4.

### Produit contre une matrice ligne ou colonne

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ une matrice de $n$ lignes $p$ colonnes. On note

- $C_1, C_2, \ldots, C_p \in \mathcal{M}_{n,1}(K)$ les $p$ colonnes de $A$ ;

- $L_{1}, L_{2}, \ldots, L_{n} \in \mathcal{M}_{1,p}(K)$ les $n$ lignes de $A$.

Pour $\Lambda = \left( \begin{array}{cccc}\lambda_1 & \lambda_2 & \dots & \lambda_n \end{array} \right)\in \mathcal{M}_{1,n}(\mathbb{K})$ et $\Gamma = \left( \begin{array}{cccc}\gamma_1 & \gamma_2 & \dots & \gamma_p \end{array} \right)^T\in \mathcal{M}_{p,1}(\mathbb{K})$, on a :

- $A \times \Gamma = \gamma_1 \cdot C_1 + \gamma_2 \cdot C_2 + \cdots + \gamma_p \cdot C_p$ est une combinaison linéaire des colonnes de $A$ ;

- $\Lambda \times A = \lambda_1 \cdot L_1 + \lambda_2 \cdot L_2 + \cdots + \lambda_n \cdot L_n$ est une combinaison linéaire des lignes de $A$.

<!-- p. 6 -->
### Puissances d'une matrice carrée

Tout d'abord, introduisons la notion de matrice nilpotente. On dit que N, matrice carrée d'ordre n, est nilpotente d'ordre p si et seulement si $N^{p} = 0$ et $N^{p-1} \neq 0$. Il est clair que p est un entier au moins égal à 2 (car $N^{0} = I_{n}$ par convention). Enfin, bien que certaines matrices nilpotentes « se devinent » (elles sont triangulaires avec la diagonale principale composée seulement de zéros), pour d'autres, il faut faire le produit.

Méthode 12.2.— Comment calculer les puissances d'une matrice carrée
Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice carrée. Pour calculer les puissances successives de $A$, plusieurs pistes sont possibles.

## L2 p. 3, lignes 142-289
2. Montrer que si $A + B = A$, alors B est la matrice nulle.

3. Que vaut $0 \cdot A$ ? et $1 \cdot A$ ? Justifier l'affirmation : $\alpha(\beta A) = (\alpha \beta) A$. Idem avec $nA = A + A + \cdots + A$ (n occurrences de A).

### 2. Multiplication de matrices

### 2.1. Définition du produit

Le produit AB de deux matrices A et B est défini si et seulement si le nombre de colonnes de A est égal au nombre de lignes de B.

Définition 5 (Produit de deux matrices).

Soient $A = (a_{ij})$ une matrice $n \times p$ et $B = (b_{ij})$ une matrice $p \times q$. Alors le produit C = AB est une matrice $n \times q$ dont les coefficients $c_{ij}$ sont définis par :

<!-- p. 4 -->
$$
\boxed {c_{i j} = \sum_{k = 1}^{p} a_{i k} b_{k j}}
$$

On peut écrire le coefficient de façon plus développée, à savoir :

$$
c_{i j} = a_{i 1} b_{1 j} + a_{i 2} b_{2 j} + \dots + a_{i k} b_{k j} + \dots + a_{i p} b_{p j}.
$$

Il est commode de disposer les calculs de la façon suivante.

$$
\begin{array}{l}\left(\begin{array}{ccc}&&\times\\&&\times\\&&\times\\&&\times\\\end{array}\right) \leftarrow B\\A \rightarrow \left(\begin{array}{cccc}&&&\\\times&\times&\times&\times\\&&&\end{array}\right)\left(\begin{array}{cccc}&&|&\\&&|\\-&-&-&c_{i j}\end{array}\right) \leftarrow A B\end{array}
$$

Avec cette disposition, on considère d'abord la ligne de la matrice A située à gauche du coefficient que l'on veut calculer (ligne représentée par des × dans A) et aussi la colonne de la matrice B située au-dessus du coefficient que l'on veut calculer (colonne représentée par des × dans B). On calcule le produit du premier coefficient de la ligne par le premier coefficient de la colonne $(a_{i1} \times b_{1j})$, que l'on ajoute au produit du deuxième coefficient de la ligne par le deuxième coefficient de la colonne $(a_{i2} \times b_{2j})$, que l'on ajoute au produit du troisième...

### 2.2. Exemples

Exemple 5.

$$
A = \left( \begin{array}{ccc} 1 & 2 & 3 \\ 2 & 3 & 4 \end{array} \right) \qquad B = \left( \begin{array}{cc} 1 & 2 \\ -1 & 1 \\ 1 & 1 \end{array} \right)
$$

On dispose d'abord le produit correctement (à gauche) : la matrice obtenue est de taille $2 \times 2$. Puis on calcule chacun des coefficients, en commençant par le premier coefficient $c_{11} = 1 \times 1 + 2 \times (-1) + 3 \times 1 = 2$ (au milieu), puis les autres (à droite).

$$
\begin{array}{c c c c} \left( \begin{array}{cc} 1 & 2 \\ -1 & 1 \\ 1 & 1 \end{array} \right) & \left( \begin{array}{cc} 1 & 2 \\ -1 & 1 \\ 1 & 1 \end{array} \right) & \left( \begin{array}{cc} 1 & 2 \\ -1 & 1 \\ 1 & 1 \end{array} \right) \\ \left( \begin{array}{ccc} 1 & 2 & 3 \\ 2 & 3 & 4 \end{array} \right) \left( \begin{array}{cc} c_{11} & c_{12} \\ c_{21} & c_{22} \end{array} \right) & \left( \begin{array}{ccc} 1 & 2 & 3 \\ 2 & 3 & 4 \end{array} \right) \left( \begin{array}{cc} 2 & c_{12} \\ c_{21} & c_{22} \end{array} \right) & \left( \begin{array}{ccc} 1 & 2 & 3 \\ 2 & 3 & 4 \end{array} \right) \left( \begin{array}{cc} 2 & 7 \\ 3 & 11 \end{array} \right) \end{array}
$$

Un exemple intéressant est le produit d'un vecteur ligne par un vecteur colonne :

$$
u = \left( \begin{array}{cccc} a_{1} & a_{2} & \dots & a_{n} \end{array} \right) \quad v = \left( \begin{array}{c} b_{1} \\ b_{2} \\ \vdots \\ b_{n} \end{array} \right)
$$

Alors $u \times v$ est une matrice de taille $1 \times 1$ dont l'unique coefficient est $a_{1}b_{1} + a_{2}b_{2} + \cdots + a_{n}b_{n}$. Ce nombre s'appelle le produit scalaire des vecteurs u et v.

<!-- p. 5 -->
Calculer le coefficient $c_{ij}$ dans le produit $A \times B$ revient donc à calculer le produit scalaire des vecteurs formés par la i-ème ligne de A et la j-ème colonne de B.

### 2.3. Pièges à éviter

Premier piège. Le produit de matrices n'est pas commutatif en général.

En effet, il se peut que AB soit défini mais pas BA, ou que AB et BA soient tous deux définis mais pas de la même taille. Mais même dans le cas où AB et BA sont définis et de la même taille, on a en général $AB \neq BA$. Exemple 6.

$$
\left( \begin{array}{cc} 5 & 1 \\ 3 & -2 \end{array} \right) \left( \begin{array}{cc} 2 & 0 \\ 4 & 3 \end{array} \right) = \left( \begin{array}{cc} 14 & 3 \\ -2 & -6 \end{array} \right) \qquad \text { mais } \qquad \left( \begin{array}{cc} 2 & 0 \\ 4 & 3 \end{array} \right) \left( \begin{array}{cc} 5 & 1 \\ 3 & -2 \end{array} \right) = \left( \begin{array}{cc} 10 & 2 \\ 29 & -2 \end{array} \right).
$$

Deuxième piège. AB = 0 n'implique pas A = 0 ou B = 0.

Il peut arriver que le produit de deux matrices non nulles soit nul. En d'autres termes, on peut avoir $A \neq 0$ et $B \neq 0$ mais AB = 0.

Exemple 7.

$$
A = \left( \begin{array}{cc} 0 & -1 \\ 0 & 5 \end{array} \right) \qquad B = \left( \begin{array}{cc} 2 & -3 \\ 0 & 0 \end{array} \right) \qquad \text {et} \qquad A B = \left( \begin{array}{cc} 0 & 0 \\ 0 & 0 \end{array} \right).
$$

Troisième piège. AB = AC n'implique pas B = C. On peut avoir AB = AC et $B \neq C$.

Exemple 8.

$$
A = \left( \begin{array}{cc} 0 & -1 \\ 0 & 3 \end{array} \right) \qquad B = \left( \begin{array}{cc} 4 & -1 \\ 5 & 4 \end{array} \right) \qquad C = \left( \begin{array}{cc} 2 & 5 \\ 5 & 4 \end{array} \right) \quad \text {et} \quad A B = A C = \left( \begin{array}{cc} - 5 & -4 \\ 15 & 12 \end{array} \right).
$$

### 2.4. Propriétés du produit de matrices

Malgré les difficultés soulevées au-dessus, le produit vérifie les propriétés suivantes :

Proposition 2.

1. $A(BC) = (AB)C : associativité du produit,$

2. $A(B + C) = AB + AC$ et $(B + C)A = BA + CA : distributivité du produit par rapport à la somme,$

3. $A \cdot 0 = 0$ et $0 \cdot A = 0$.

Démonstration. Posons $A = (a_{ij}) \in M_{n,p}(\mathbb{K})$, $B = (b_{ij}) \in M_{p,q}(\mathbb{K})$ et $C = (c_{ij}) \in M_{q,r}(\mathbb{K})$. Prouvons que $A(BC) = (AB)C$ en montrant que les matrices $A(BC)$ et $(AB)C$ ont les mêmes coefficients.

Le terme d'indice $(i,k)$ de la matrice AB est $x_{ik}=\sum_{\ell=1}^{p}a_{i\ell}b_{\ell k}$. Le terme d'indice $(i,j)$ de la matrice $(AB)C$ est donc

$$
\sum_{k = 1}^{q} x_{i k} c_{k j} = \sum_{k = 1}^{q} \left(\sum_{\ell = 1}^{p} a_{i \ell} b_{\ell k}\right) c_{k j}.
$$

Le terme d'indice $(\ell,j)$ de la matrice BC est $y_{\ell j}=\sum_{k=1}^{q}b_{\ell k}c_{kj}$. Le terme d'indice $(i,j)$ de la matrice A(BC) est donc

$$
\sum_{\ell = 1}^{p} a_{i \ell} \left(\sum_{k = 1}^{q} b_{\ell k} c_{k j}\right).
$$

<!-- p. 6 -->
Comme dans K la multiplication est distributive et associative, les coefficients de $(AB)C$ et $A(BC)$ coïncident. Les autres démonstrations se font comme celle de l'associativité.

### 2.5. La matrice identité

La matrice carrée suivante s'appelle la matrice identité :

$$
I_{n} = \left( \begin{array}{cccc} 1 & 0 & \ldots & 0 \\ 0 & 1 & \ldots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \ldots & 1 \end{array} \right)
$$

Ses éléments diagonaux sont égaux à 1 et tous ses autres éléments sont égaux à 0. Elle se note $I_n$ ou simplement $I$. Dans le calcul matriciel, la matrice identité joue un rôle analogue à celui du nombre 1 pour les réels. C'est l'élément neutre pour la multiplication. En d'autres termes :

Proposition 3.

Si A est une matrice $n \times p$, alors

$$
I_{n} \cdot A = A \quad e t \quad A \cdot I_{p} = A.
$$

Démonstration. Nous allons détailler la preuve. Soit $A \in M_{n,p}(\mathbb{K})$ de terme général $a_{ij}$. La matrice unité d'ordre $p$ est telle que tous les éléments de la diagonale principale sont égaux à 1, les autres étant tous nuls. On peut formaliser cela en introduisant le symbole de Kronecker. Si $i$ et $j$ sont deux entiers, on appelle symbole de Kronecker, et on note $\delta_{i,j}$, le réel qui vaut 0 si $i$ est différent de $j$, et 1 si $i$ est égal à $j$. Donc

$$
\delta_{i, j} = \left\{ \begin{array}{l l} 0 & \text { si } i \neq j \\ 1 & \text { si } i = j. \end{array} \right.
$$

Alors le terme général de la matrice identité $I_{p}$ est $\delta_{i,j}$ avec i et j entiers, compris entre 1 et p. La matrice produit $AI_{p}$ est une matrice appartenant à $M_{n,p}(\mathbb{K})$ dont le terme général $c_{ij}$ est donné par la formule $c_{ij} = \sum_{k=1}^{p} a_{ik} \delta_{kj}$. Dans cette somme, i et j sont fixés et k prend toutes les valeurs comprises entre 1 et p. Si $k \neq j$ alors $\delta_{kj} = 0$, et si k = j alors $\delta_{kj} = 1$. Donc dans la somme qui définit $c_{ij}$, tous les termes correspondant à des valeurs de k différentes de j sont nuls et il reste donc $c_{ij} = a_{ij} \delta_{jj} = a_{ij} 1 = a_{ij}$. Donc les matrices $AI_{p}$ et A ont le même terme général et sont donc égales. L'égalité $I_{n}A = A$ se démontre de la même façon.

### 2.6. Puissance d'une matrice

Dans l'ensemble $M_{n}(\mathbb{K})$ des matrices carrées de taille $n \times n$ à coefficients dans K, la multiplication des matrices est une opération interne : si $A, B \in M_{n}(\mathbb{K})$ alors $AB \in M_{n}(\mathbb{K})$.

En particulier, on peut multiplier une matrice carrée par elle-même : on note $A^{2}=A\times A$, $A^{3}=A\times A\times A$. On peut ainsi définir les puissances successives d'une matrice :

Définition 6.

## L2 p. 20, lignes 999-1058
$$

Il est alors clair que la colonne numéro $\ell$ de la forme échelonnée réduite ne contiendra pas de 1 comme pivot. La forme échelonnée réduite de A ne peut donc pas être $I_{n}$ et par le théorème 3, A n'est pas inversible.

Dans le cas d'une matrice triangulaire inférieure, on utilise la transposition (qui fait l'objet de la section suivante) et on obtient une matrice triangulaire supérieure. On applique alors la démonstration ci-dessus.

### 6.2. La transposition

Soit A la matrice de taille $n \times p$

$$
A = \left( \begin{array}{cccc} a_{11} & a_{12} & \ldots & a_{1 p} \\ a_{21} & a_{22} & \ldots & a_{2 p} \\ \vdots & \vdots & & \vdots \\ a_{n 1} & a_{n 2} & \ldots & a_{n p} \end{array} \right).
$$

Définition 10.

On appelle matrice transposée de A la matrice $A^{T}$ de taille $p \times n$ définie par :

$$
A^{T} = \left( \begin{array}{cccc} a_{11} & a_{21} & \ldots & a_{n 1} \\ a_{12} & a_{22} & \ldots & a_{n 2} \\ \vdots & \vdots & & \vdots \\ a_{1 p} & a_{2 p} & \ldots & a_{n p} \end{array} \right).
$$

Autrement dit : le coefficient à la place $(i,j)$ de $A^{T}$ est $a_{ji}$. Ou encore la i-ème ligne de A devient la i-ème colonne de $A^{T}$ (et réciproquement la j-ème colonne de $A^{T}$ est la j-ème ligne de A).

Notation : La transposée de la matrice A se note aussi souvent $^{t}A$.

<!-- p. 21 -->
Exemple 19.

$$
\left( \begin{array}{ccc} 1 & 2 & 3 \\ 4 & 5 & -6 \\ -7 & 8 & 9 \end{array} \right)^{T} = \left( \begin{array}{ccc} 1 & 4 & -7 \\ 2 & 5 & 8 \\ 3 & -6 & 9 \end{array} \right)
$$

$$
\left( \begin{array}{cc} 0 & 3 \\ 1 & -5 \\ -1 & 2 \end{array} \right)^{T} = \left( \begin{array}{ccc} 0 & 1 & -1 \\ 3 & -5 & 2 \end{array} \right) \qquad (1 \quad - 2 \quad 5)^{T} = \left( \begin{array}{c} 1 \\ -2 \\ 5 \end{array} \right)
$$

L'opération de transposition obéit aux règles suivantes :

Théorème 5.

1. $(A + B)^T = A^T +B^T$

2. $(\alpha A)^{T} = \alpha A^{T}$

3. $(A^T)^T = A$

4. $(AB)^{T}=B^{T}A^{T}$

5. Si A est inversible, alors $A^{T}$ l'est aussi et on a $(A^{T})^{-1} = (A^{-1})^{T}$.

Notez bien l'inversion : $(AB)^{T} = B^{T}A^{T}$, comme pour $(AB)^{-1} = B^{-1}A^{-1}$.

### 6.3. La trace

Dans le cas d'une matrice carrée de taille $n \times n$, les éléments $a_{11}, a_{22}, \ldots, a_{nn}$ sont appelés les éléments diagonaux.

Sa diagonale principale est la diagonale $(a_{11}, a_{22}, \ldots, a_{nn})$.

$$

## L3 p. 1, lignes 47-138
(indices : $1\leqslant i\leqslant 2$, $1\leqslant j\leqslant 3$)

<!-- p. 2 -->

### 1.2 PRODUIT MATRICIEL

### Définition (Produit matriciel)

Pour tous $A \in \mathcal{M}_{p,q}(\mathbb{K})$ et $B \in \mathcal{M}_{q,r}(\mathbb{K})$, on note $A \times B$ ou $AB$ la matrice de $\mathcal{M}_{p,r}(\mathbb{K})$ définie pour tous $i \in [[1, p]]$ et $j \in [[1, r]]$ par la relation :

$$
(A B)_{i j} = \sum_{k = 1}^{q} a_{i k} b_{k j}.
$$

$$
\begin{array}{c} \text {Produit et somme} \\ \left( \begin{array}{ccc} a_{11} & \dots & a_{1 q} \\ \vdots & & \vdots \\ a_{p 1} & \dots & a_{p q} \end{array} \right) \end{array} \xrightarrow {} \left( \begin{array}{ccc} b_{11} & \dots & b_{1 r} \\ \vdots & & \vdots \\ b_{q 1} & \dots & b_{q r} \end{array} \right)
$$

Example $\begin{pmatrix}2&1\\1&3\\2&0\end{pmatrix}\times\begin{pmatrix}1&0&1\\2&-1&3\end{pmatrix}=\begin{pmatrix}4&-1&5\\7&-3&10\\2&0&2\end{pmatrix}.$

### × Attention!

- Le produit de deux matrices n'est défini qu'en cas de compatibilité des formats :

Matrice de taille  $p \times q$  ✗ Matrice de taille  $q \times r$  = Matrice de taille  $p \times r$

Deux cas particuliers importants :

— Le produit de deux matrices carrées de taille n est encore une matrice carrée de taille n. On dit que $\mathcal{M}_{n}(\mathbb{K})$ est stable par produit.

— Le produit d'une matrice de taille $n \times p$ par une colonne de taille p est une colonne de taille n.

- Le produit matriciel n'est pas commutatif — même en cas de compatibilité des formats! Par exemple :

$$
\left( \begin{array}{cc} 0 & 1 \\ 0 & 1 \end{array} \right) \left( \begin{array}{cc} 0 & 0 \\ 1 & 0 \end{array} \right) = \left( \begin{array}{cc} 1 & 0 \\ 1 & 0 \end{array} \right) \neq \left( \begin{array}{cc} 0 & 0 \\ 0 & 1 \end{array} \right) = \left( \begin{array}{cc} 0 & 0 \\ 1 & 0 \end{array} \right) \left( \begin{array}{cc} 0 & 1 \\ 0 & 1 \end{array} \right).
$$

- Un produit de matrices peut être nul sans qu'aucune d'entre elles le soit. Par exemple :

$$
\left( \begin{array}{cc} 0 & 1 \\ 0 & 0 \end{array} \right) \left( \begin{array}{cc} 1 & 1 \\ 0 & 0 \end{array} \right) = \left( \begin{array}{cc} 0 & 0 \\ 0 & 0 \end{array} \right).
$$

Si le résultat suivant paraît minuscule, il est fondamental en pratique.

Théorème (Profitons des lignes et des colonnes) Soient $A \in \mathcal{M}_{n,p}(\mathbb{K})$, $B \in \mathcal{M}_{q,r}(\mathbb{K})$, $i \in [[1, n]]$ et $j \in [[1, p]]$.

Position $j$ $A \times \begin{pmatrix} 0 \\ \vdots \\ 1 \\ \vdots \\ 0 \end{pmatrix} = C_j(A)$ ($j^{\text{ème}}$ colonne de $A$).

$(0 \cdots 1 \cdots 0) \times A = L_i(A)$ ($i^{\text{ème}}$ ligne de $A$).

Plus généralement, pour tout $X \in \mathcal{M}_{p,1}(\mathbb{K})$: $AX = \sum_{j=1}^{p} x_j C_j(A)$.

Un produit matriciel quelconque gagne enfin souvent à être effectué colonne par colonne:

$AB = (AC_1(B) \cdots AC_r(B))$.

Example $\begin{pmatrix}1 & 3 \\ 2 & 4\end{pmatrix}\begin{pmatrix}5 \\ 6\end{pmatrix}=5\begin{pmatrix}1 \\ 2\end{pmatrix}+6\begin{pmatrix}3 \\ 4\end{pmatrix}\quad et\quad\begin{pmatrix}1 & 3 \\ 2 & 4\end{pmatrix}\begin{pmatrix}5 & 1 \\ 0 & 1\end{pmatrix}=\begin{pmatrix}5.1 & 1+3 \\ 5.2 & 2+4\end{pmatrix}=\begin{pmatrix}5 & 4 \\ 10 & 6\end{pmatrix}.$

Par convention, quand une matrice contient beaucoup de zéros, on omet souvent de les noter par souci de lisibilité.

Théorème (Propriétés du produit matriciel, matrice identité)

- Associativité : Pour tous $A \in \mathcal{M}_{p,q}(\mathbb{K})$, $B \in \mathcal{M}_{q,r}(\mathbb{K})$, $C \in \mathcal{M}_{r,s}(\mathbb{K})$ : (AB) $C = A(BC)$.

- Bilinéarité : Pour tous $A, B \in \mathcal{M}_{p,q}(\mathbb{K})$, $C, D \in \mathcal{M}_{q,r}(\mathbb{K})$ et $\lambda, \mu \in \mathbb{K}$ :

$$
(\lambda A + \mu B) C = \lambda A C + \mu B C \quad \text { et } \quad B (\lambda C + \mu D) = \lambda B C + \mu B D.
$$

- Élément neutre : On appelle matrice identité (de taille n) la matrice carrée $I_n = \begin{pmatrix} 1 & \cdots & 1 \end{pmatrix}$. Pour tout $A \in \mathcal{M}_{n,p}(\mathbb{K})$ : $I_n A = AI_p = A$.

<!-- p. 3 -->
Démonstration Pour l'associativité, soit $(i,j)\in[[1,p]\times[[1,s]]$.

$$
\begin{array}{c} \big ((A B) C \big)_{i j} = \sum_{l = 1}^{r} (A B)_{i l} c_{l j} = \sum_{l = 1}^{r} \left(\sum_{k = 1}^{q} a_{i k} b_{k l}\right) c_{l j} = \sum_{l = 1}^{r} \sum_{k = 1}^{q} a_{i k} b_{k l} c_{l j} = \sum_{k = 1}^{q} \sum_{l = 1}^{r} a_{i k} b_{k l} c_{l j} \\ = \sum_{k = 1}^{q} a_{i k} \left(\sum_{l = 1}^{r} b_{k l} c_{l j}\right) = \sum_{k = 1}^{q} a_{i k} (B C)_{k j} = \big (A (B C) \big)_{i j}. \end{array}
$$

Exemple Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Si on note s la somme de tous les éléments de A et J la matrice carrée de taille n dont tous les coefficients sont égaux à 1, un simple calcul montre que JAJ = sJ.

On l'a dit plus haut, $\mathcal{M}_{n}(\mathbb{K})$ est stable par produit, donc toute matrice carrée peut être multipliée par elle-même autant de fois qu'on veut. Pour tout $A\in\mathcal{M}_{n}(\mathbb{K})$, on peut ainsi parler des puissances de $A$ :

$$
A^{0} = I_{n} \qquad \text { et } \qquad A^{k} = \underbrace {A \times \ldots \times A}_{k \text { termes }} \quad \text { pour tout } k \in \mathbb {N}^{*}.
$$

Exemple Si on note J la matrice $\begin{pmatrix}1 & \cdots & 1 \\ \vdots & \ddots & \vdots \\ 1 & \cdots & 1\end{pmatrix}$ carrée de taille n, alors pour tout $k \in N^{*}: \quad J^{k} = n^{k-1}J$.

## L3 p. 3, lignes 152-196
$$
(A + B)^{2} = (A + B) (A + B) = A^{2} + A B + B A + B^{2} \stackrel {A B = B A} {=} A^{2} + 2 A B + B^{2} \qquad \text {et} \qquad (A + B) (A - B) = A^{2} - A B + B A - B^{2} \stackrel {A B = B A} {=} A^{2} - B^{2}.
$$

Exemple On pose $A = \begin{pmatrix} 1 & 1 & 2 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$. Pour tout $k \in \mathbb{N}$ : $A^k = \begin{pmatrix} 1 & k & 2k \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$. La technique de cet exemple n'a rien d'universel, elle marche seulement pour les matrices avec le même $a$ partout sur la diagonale.

Démonstration Écrivons $A = I_3 + N$ avec $N = \begin{pmatrix} 0 & 1 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$. Les matrices $I_3$ et $N$ commutent car $I_3$ commute avec toute matrice carrée de taille 3. En outre, $N$ est nilpotente car $N^2 = 0$, donc $N^i = 0$ pour tout $i \geqslant 2$. Finalement, pour tout $k \in \mathbb{N}$ : $A^k = \sum_{i=0}^{k} \binom{k}{i} I_3^i N^{k-i} = I_3 + kN = \begin{pmatrix} 1 & k & 2k \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$.

Théorème (Produit par blocs) Soient $A, B, C, D, A', B', C', D'$ des MATRICES à coefficients dans $\mathbb{K}$ de tailles indiquées ci-dessous.

$$
\begin{array}{c c c} p \Updownarrow & \left( \begin{array}{cc} A & C \\ B & D \end{array} \right) & \times \quad \begin{array}{c c c} q \Updownarrow & \left( \begin{array}{cc} A^{\prime} & C^{\prime} \\ B^{\prime} & D^{\prime} \end{array} \right) \end{array} \\ p^{\prime} \Updownarrow & q^{\prime} \Updownarrow \end{array} = \begin{array}{c c c} \left( \begin{array}{cc} A A^{\prime} + C B^{\prime} & A C^{\prime} + C D^{\prime} \\ B A^{\prime} + D B^{\prime} & B C^{\prime} + D D^{\prime} \end{array} \right) \end{array}
$$

En résumé, tout se passe avec les blocs comme si chacun d'entre eux était un scalaire.

Example Pour tous $A, B, C, D \in \mathcal{M}_n(\mathbb{K})$ : $\left( \begin{array}{cc}A & C\\ B & D \end{array} \right)\left( \begin{array}{cc}I_n & 0\\ -I_n & 0 \end{array} \right) = \left( \begin{array}{cc}A - C & 0\\ B - D & 0 \end{array} \right)$ et $\left( \begin{array}{cc}0 & -I_n\\ I_n & 0 \end{array} \right)\left( \begin{array}{cc}A & C\\ B & D \end{array} \right) = \left( \begin{array}{cc} - B & -D\\ A & C \end{array} \right)$.

<!-- p. 4 -->
### 1.3 TRANSPOSITION

Définition (Transposée) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. On appelle transposée de $A$ la matrice $(a_{ji})_{\substack{1 \leqslant i \leqslant p \\ 1 \leqslant j \leqslant n}}$ de $\mathcal{M}_{p,n}(\mathbb{K})$, notée $A^{\top}$ ou $^{\mathrm{t}}A$.

Example $\begin{pmatrix}3&0&1\\5&2&7\end{pmatrix}^{\top}=\begin{pmatrix}3&5\\0&2\\1&7\end{pmatrix}$ et pour tous $\lambda_{1},\ldots,\lambda_{n}\in C:$ $\begin{pmatrix}\lambda_{1}\\ \vdots\\ \lambda_{n}\end{pmatrix}^{\top}=(\lambda_{1}\cdots\lambda_{n}).$

Théorème (Propriétés de la transposition)

- Linéarité : Pour tous $A, B \in \mathcal{M}_{n,p}(\mathbb{K})$ et $\lambda, \mu \in \mathbb{K}$ : $(\lambda A + \mu B)^{\top} = \lambda A^{\top} + \mu B^{\top}$.

- Involutivité : Pour tous $A \in \mathcal{M}_{n,p}(\mathbb{K})$ : $\left(A^{\top}\right)^{\top} = A$.

- Effet sur un produit : Pour tous $A \in \mathcal{M}_{p,q}(\mathbb{K})$ et $B \in \mathcal{M}_{q,r}(\mathbb{K})$ : $(AB)^{\top} = B^{\top}A^{\top}$.

Démonstration Seule l'assertion sur le produit mérite une preuve. Pour tout $(i,j)\in [[1,r]]\times [[1,p]]$ :

$$
\big ((A B)^{\top} \big)_{i j} = (A B)_{j i} = \sum_{k = 1}^{q} a_{j k} b_{k i} = \sum_{k = 1}^{q} b_{k i} a_{j k} = \sum_{k = 1}^{q} \big (B^{\top} \big)_{i k} \big (A^{\top} \big)_{k j} = \big (B^{\top} A^{\top} \big)_{i j}.
$$

Définition (Matrice symétrique/antisymétrique) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On dit que $A$ est symétrique si $A^{\top} = A$ et antisymétrique si $A^{\top} = -A$.

L'ensemble des matrices symétriques (resp. antisymétriques) de $\mathcal{M}_n(\mathbb{K})$ est noté $\mathcal{S}_n(\mathbb{K})$ (resp. $\mathcal{A}_n(\mathbb{K})$ ).

Exemple $\begin{pmatrix}1&2&3\\2&5&0\\3&0&6\end{pmatrix}$ est symétrique et $\begin{pmatrix}0&1&-5\\-1&0&2\\5&-2&0\end{pmatrix}$ est antisymétrique.
Diagonale nulle

## L4 p. 5, lignes 149-382
Toute matrice $A = (a_{i,j})_{(i,j) \in [[1,n]] \times [[1,p]]}$ s'écrit comme combinaison linéaire des matrices élémentaires. Plus explicitement :

$$
A = \sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}a_{i,j}E_{i,j}.
$$

### 3 Produit matriciel

Définition 6 (Produit matriciel)

Étant donné $A = (a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B = (b_{i,j})_{\substack{1 \leqslant i \leqslant p \\ 1 \leqslant j \leqslant q}} \in \mathcal{M}_{p,q}(\mathbb{K})$, on appelle produit AB l'élément de $\mathcal{M}_{n,q}(\mathbb{K})$ dont le coefficient d'indice $(i,j)$ vaut :

$$
[ A B ]_{i, j} = \sum_{k = 1}^{p} a_{i, k} b_{k, j}.
$$

Dans le calcul du coefficient d'indice $(i,j)$ de la matrice AB interviennent les coefficients de la i-ème ligne de A et ceux de la j-ème colonne de B, ce que l'on peut visualiser de la façon suivante :

$$
\left( \begin{array}{cccccc} b_{1, 1} & \dots & \boxed {b_{1, j}} & \dots & \dots & b_{1, q} \\ \vdots & & \vdots & & & \vdots \\ \vdots & & \vdots & & & \vdots \\ b_{k, 1} & & b_{k, j} & & & b_{k, q} \\ \vdots & & \vdots & & & \vdots \\ \vdots & & \vdots & & & \vdots \\ b_{p, 1} & \dots & \boxed {b_{p, j}} & \dots & \dots & b_{p, q} \end{array} \right)
$$

![Figure](figures/calcul-matriciel-et-systeme-lineaire-p5-3.jpg)

<!-- p. 6 -->
$$
\text { Ex. 7. } \quad \text { Si } A = \left( \begin{array}{l l l} 1 & 2 & 3 \end{array} \right) \in \mathcal {M}_{1, 3} (\mathbb {R}) \text { et } B = \left( \begin{array}{l} 1 \\ 2 \\ 3 \end{array} \right) \in \mathcal {M}_{3, 1} (\mathbb {R}), \text { alors: }
$$

$$
A B = \left( \begin{array}{c} 1 4 \end{array} \right) \in \mathcal {M}_{1} (\mathbb {R}) \qquad \text { et } \qquad B A = \left( \begin{array}{ccc} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{array} \right) \in \mathcal {M}_{3} (\mathbb {R}).
$$

Ex. 8. Si $A = \left( \begin{array}{ccc}\alpha_{1} & 0 & 0\\ 0 & \alpha_{2} & 0\\ 0 & 0 & \alpha_{3} \end{array} \right)$ et $B = \left( \begin{array}{ccc}\beta_{1} & 0 & 0\\ 0 & \beta_{2} & 0\\ 0 & 0 & \beta_{3} \end{array} \right)$, alors :

$$
A B = \left( \begin{array}{ccc} \alpha_{1} \beta_{1} & 0 & 0 \\ 0 & \alpha_{2} \beta_{2} & 0 \\ 0 & 0 & \alpha_{3} \beta_{3} \end{array} \right).
$$

Ex. 9. Pour $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on a $AI_p = A$ et $I_nA = A$.

Attention Pour pouvoir faire le produit AB il faut que le nombre de colonnes de la matrice A soit égal au nombre de lignes de la matrice B.

Ex. 10. On a :

$$
\left( \begin{array}{ccc} 2 & -1 & 3 \\ -2 & 2 & -1 \end{array} \right) \left( \begin{array}{ccc} - 1 & 2 & 1 \\ 4 & -2 & 3 \\ -2 & 1 & -1 \end{array} \right) = \left( \begin{array}{ccc} -12 & 9 & -4 \\ 12 & -9 & 5 \end{array} \right)
$$

alors que le produit :

$$
\left( \begin{array}{ccc} - 1 & 2 & 1 \\ 4 & -2 & 3 \\ -2 & 1 & -1 \end{array} \right) \left( \begin{array}{ccc} 2 & -1 & 3 \\ -2 & 2 & -1 \end{array} \right)
$$

n'a pas de sens puisque le nombre de colonnes de la matrice de gauche est différent du nombre de lignes de la matrice de droite.

### Attention

- Un produit de deux matrices peut être nul sans qu'aucune des deux ne le soit. Ainsi, si l'on a $AB = 0$ avec $A \neq 0$, on ne peut pas en déduire que $B = 0$. Par exemple, les matrices $A = \left( \begin{array}{cc}1 & -1 \\ -2 & 2 \end{array} \right) \in \mathcal{M}_2(\mathbb{R})$ et $B = \left( \begin{array}{c}1 \\ 1 \end{array} \right) \in \mathcal{M}_{2,1}(\mathbb{R})$ sont toutes les deux non nulles, mais vérifient $AB = 0$.

- En conservant les matrices $A$ et $B$ ci-dessus, et si $C = \left( \begin{array}{c}0\\ 0 \end{array} \right) \in \mathcal{M}_{2,1}(\mathbb{R})$, on a évidemment $AC = 0$, donc $AB = AC$, et pourtant $B \neq C$. Une relation de la forme $AB = AC$ ne peut donc a priori pas être « simplifiée » par $A$.

<!-- p. 7 -->
Proposition 2 (Bilinéarité du produit matriciel)

Soit $A$, $B$ et $C$ trois matrices, et $(\lambda, \mu) \in \mathbb{K}^2$. Sous réserve d'existence des produits matriciels considérés, on a :

$$
\left(\lambda A + \mu B\right) C = \lambda A C + \mu B C \qquad \mathrm{et} \qquad A \left(\lambda B + \mu C\right) = \lambda A B + \mu A C.
$$

.Démonstration page 726.

Principe de démonstration. Écrire le coefficient d'indice $(i,j)$.

Remarque On traduit la propriété précédente en disant que le produit matriciel :

$$
\begin{array}{r c l} \mathcal {M}_{n, p} (\mathbb {K}) \times \mathcal {M}_{p, q} (\mathbb {K}) & \longrightarrow & \mathcal {M}_{n, q} (\mathbb {K}) \\ (A, B) & \longmapsto & A B \end{array}
$$

est une application bilinéaire, d'où le nom de la proposition.

$$
(A, B, C) \in \mathcal {M}_{n, p} (\mathbb {K}) \times \mathcal {M}_{p, q} (\mathbb {K}) \times \mathcal {M}_{q, r} (\mathbb {K}), \text {on a:}
$$

Proposition 3 Pour $(A,B,C)$

$$
(A B) C = A (B C).
$$

-Démonstration page 726.

Principe de démonstration. Écrire les coefficients d'indice $(i,j)$.

Remarque En particulier, dans $\mathcal{M}_{n}(\mathbb{I}\mathsf{K})$, le produit matriciel est une loi associative.

Produit matriciel et matrices élémentaires

Proposition 4 (Produit matriciel de deux matrices élémentaires)

Lorsque les tailles des matrices rendent licite le produit matriciel, on a :

$$
E_{i, j} E_{k, \ell} = \delta_{j, k} E_{i, \ell} \qquad \text { c'est - à - dire } \qquad E_{i, j} E_{k, \ell} = \left\{ \begin{array}{c l} E_{i, \ell} & \text { si } j = k \\ 0 & \text { sinon. } \end{array} \right.
$$

.Démonstration page 726.

Principe de démonstration. Écrire le coefficient d'indice $(a, b)$.

Proposition 5 (Produit d'une matrice par une matrice élémentaire)

Soit A une matrice et $E_{i,j}$ une matrice élémentaire. Dans chaque cas, si les tailles des matrices rendent licite le produit matriciel effectué, alors :

- la matrice $E_{i,j}A$ est celle dont toutes les lignes sont nulles, à l'exception de la $i$ -ème, qui est égale à la $j$ -ème ligne de $A$ ;

- la matrice $AE_{i,j}$ est celle dont toutes les colonnes sont nulles, à l'exception de la $j$ -ème, qui est égale à la $i$ -ème colonne de $A$.

.Démonstration page 727.

<!-- p. 8 -->
### Chapitre 19. Calcul matriciel

Ex. 11. Montrons que si $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathcal{M}_{n,p}(\mathbb{K})$ vérifient :

$$
\forall X \in \mathcal {M}_{p, 1} (\mathbb {K}) A X = B X,\tag{★}
$$

$(\star)$

alors on a $A = B$. Pour $j \in [1, p]$, notons $E_j$ la matrice élémentaire $E_{j,1}^{(p,1)}$, c'est-à-dire la matrice colonne de taille $p$ dont tous les coefficients sont nuls, sauf le $j$ -ème coefficient, qui vaut 1. Alors, les matrices $AE_j$ et $BE_j$ ne sont rien d'autre que les $j$ -ème colonnes de $A$ et $B$. En appliquant l'hypothèse ( $\star$ ) avec $X = E_j$, on obtient que la $j$ -ème colonne de $A$ est égale à la $j$ -ème colonne de $B$. Cela étant vrai pour tout $j \in [1, p]$, on a $A = B$.

Remarque En particulier, si $A \in \mathcal{M}_{n,p}(\mathbb{K})$ vérifie :

$$
\forall X \in \mathcal {M}_{p, 1} (\mathbb {K}) A X = 0,
$$

alors on a A = 0.

### Expression des colonnes/lignes d'un produit matriciel

Proposition 6

Soit $(A,B)\in \mathcal{M}_{n,p}(\mathbb{K})\times \mathcal{M}_{p,q}(\mathbb{K})$

- Si l'on note $C_1, \ldots, C_q$ les colonnes de la matrice $B$, alors $AB$ est la matrice dont les colonnes sont $AC_1, \ldots, AC_q$.

- Si l'on note $L_1, \ldots, L_n$ les lignes de la matrice $A$, alors $AB$ est la matrice dont les lignes sont $L_1B, \ldots, L_nB$.

Démonstration page 727

### 4 Transposition

Définition 7

Soit $A = (a_{i,j})_{(i,j) \in [\![1,n]\!] \times [\![1,p]\!]} \in \mathcal{M}_{n,p}(\mathbb{K})$. On appelle transposée de $A$, et l'on note $A^T$, la matrice de $\mathcal{M}_{p,n}(\mathbb{K})$ dont le coefficient d'indice $(i,j)$ vaut $a_{j,i}$.

Ex. 12. La transposée de la matrice $A = \left( \begin{array}{ll}1 & 2\\ 3 & 4\\ 5 & 6 \end{array} \right)$ est $A^T = \left( \begin{array}{lll}1 & 3 & 5\\ 2 & 4 & 6 \end{array} \right)$.

Ex. 13. La transposée de la matrice élémentaire $E_{i,j}$ de taille $(n,p)$ est la matrice élémentaire $E_{j,i}$ de taille $(p,n)$.

Remarque Pour tout $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on a $(A^T)^T = A$.

Proposition 7 (Linéarité de la transposition) \_\_\_\_

$$
(A, B) \in \mathcal {M}_{n, p} (\mathbb {K})^{2} \text {et} (\lambda , \mu) \in \mathbb {K}^{2}
$$

Pour $(A,B)\in\mathcal{M}_{n,p}(\mathbb{K})^2$ et $(\lambda,\mu)\in\mathbb{K}^2$, on a :

$$
\left(\lambda A + \mu B\right)^{T} = \lambda A^{T} + \mu B^{T}.
$$

Démonstration. Pour $(i,j)\in [[1,p]\times [[1,n]]$, le coefficient $(i,j)$ de $(\lambda A + \mu B)^T$ vaut :

$$
\left[ (\lambda A + \mu B)^{T} \right]_{i, j} = \left[ \lambda A + \mu B \right]_{j, i} = \lambda [ A ]_{j, i} + \mu [ B ]_{j, i} = \lambda [ A^{T} ]_{i, j} + \mu [ B^{T} ]_{i, j}.
$$

<!-- p. 9 -->

Remarque On appelle transposition des matrices de taille $(n,p)$ l'application :

$$
\begin{array}{r c l} \mathcal {M}_{n, p} (\mathbb {K}) & \longrightarrow & \mathcal {M}_{p, n} (\mathbb {K}) \\ A & \longmapsto & A^{T}. \end{array}
$$

Le résultat précédent indique que cette application est linéaire.

Proposition 8 (Transposition et produit matriciel)

Pour $(A,B)\in \mathcal{M}_{n,p}(\mathbb{K})\times \mathcal{M}_{p,q}(\mathbb{K})$, on a :

$$
(A B)^{T} = B^{T} A^{T}.
$$

Démonstration. On a $AB \in \mathcal{M}_{n,q}(\mathbb{K})$, donc $(AB)^T \in \mathcal{M}_{q,n}(\mathbb{K})$. On constate qu'on a aussi $B^T A^T \in \mathcal{M}_{q,n}(\mathbb{K})$. De plus, pour $(i,j) \in [[1,q]] \times [[1,n]]$, le coefficient d'indice $(i,j)$ de la matrice $(AB)^T$ vaut :

$$
\begin{array}{r l} \left[ (A B)^{T} \right]_{i, j} = \left[ A B \right]_{j, i} = \sum_{k = 1}^{p} [ A ]_{j, k} [ B ]_{k, i} & = \sum_{k = 1}^{p} [ A^{T} ]_{k, j} [ B^{T} ]_{i, k} \\ & = \sum_{k = 1}^{p} [ B^{T} ]_{i, k} [ A^{T} ]_{k, j} = \left[ B^{T} A^{T} \right]_{i, j}. \end{array}
$$

### 5 Opérations élémentaires

Nous avons déjà rencontré la notion d'opération élémentaire, dans le chapitre 4, pour des systèmes linéaires. Nous allons ici la définir sur les matrices, en conservant les mêmes notations.

## L4 p. 11, lignes 522-542
- L'équation matricielle $AX = B$ s'appelle écriture matricielle du système $(\mathcal{S})$.

- La matrice $A$ s'appelle la matrice du système.

- Avec ces notations, le système homogène associé a pour écriture matricielle $AX = 0$.

<!-- p. 12 -->
- En notant $C_1, \ldots, C_p$ les colonnes de $A$, on a $AX = \sum_{j=1}^{p} x_j C_j$. Ainsi :

\* la $p$ -liste $(x_1, \ldots, x_p)$ est solution de $(\mathcal{S})$ si, et seulement si, $\sum_{j=1}^{p} x_j C_j = B$ ;

\* le système (S) est compatible si, et seulement si, B s'écrit comme combinaison linéaire des colonnes de A.

### 3 Structure de l'ensemble des solutions

Proposition 11

Considérons un système linéaire :

$$

## L4 p. 15, lignes 669-685
$(\mathcal{M}_{n}(\mathbb{I}\mathsf{K}), +, \times)$ est un anneau.

Démonstration page 728

### Remarques

- On a donc $I_{n} = (\delta_{i,j})_{1 \leqslant i,j \leqslant n}$, ou encore $I_{n} = \sum_{k=1}^{n} E_{k,k}^{(n,n)}$.

- On a : $\forall M \in \mathcal{M}_n(\mathbb{IK})$ $M I_n = I_n M = M$. Ainsi, la matrice $I_n$ est l'élément neutre de $\mathcal{M}_n(\mathbb{IK})$ pour le produit matriciel.

### Remarques

- L'application $\mathcal{M}_1(\mathbb{K}) \longrightarrow \mathbb{K}$ est un isomorphisme d'anneaux. Dans la pratique, on identifie $\mathcal{M}_1(\mathbb{K})$ à $\mathbb{K}$.

- Pour $n \geqslant 2$, $(\mathcal{M}_n(\mathbb{K}), +, \times)$ est un anneau non commutatif, comme le prouve l'exemple suivant: $E_{1,2}E_{2,2} = E_{1,2}$ alors que $E_{2,2}E_{1,2} = 0$.

Les propriétés de calcul vraies dans un anneau quelconque sont a fortiori vraies dans l'anneau $(\mathcal{M}_{n}(\mathbb{K}), +, \times)$ :

## L4 p. 21, lignes 997-1013
Terminologie Un système linéaire carré de la forme AX = Y est dit de Cramer si la matrice A est inversible.

Remarque En conséquence de la proposition précédente, si une ma-trice $A \in \mathcal{M}_{n}(\mathbb{K})$ est inversible, alors le système homogène AX = 0 possède comme unique solution la solution nulle.

Point méthode Pour prouver qu'une matrice carrée A n'est pas inversible, on peut chercher à montrer que le système homogène associé AX = 0 possède une solution non nulle, ce qui revient à obtenir 0 comme combinaison linéaire non nulle des colonnes de A.

Ex. 22. Montrons que la matrice $A = \left( \begin{array}{ccc} 1 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{array} \right)$ n'est pas inversible. Pour cela, constatons que les première et troisième colonnes de $A$ sont égales. Donc, en notant $C = \left( \begin{array}{c} 1 \\ 0 \\ -1 \end{array} \right)$, on a $AC = 0$. Comme $C \neq 0$, cela prouve la non-inversibilité de $A$.

<table><tr><td colspan="2">Lemme 23</td></tr><tr><td>Soit  $(A_1, A_2) \in \mathcal{M}_n(\mathbb{K})^2$ . Si pour tout  $X \in \mathcal{M}_{n,1}(\mathbb{K})$ , on a  $A_1X = A_2X$ ,alors  $A_1 = A_2$ .</td><td>Démonstration page 729</td></tr></table>

De ce qui précède on déduit une méthode pour prouver l'inversibilité d'une ma-trice $A \in \mathcal{M}_{n}(\mathbb{I}\mathsf{K})$ et calculer $A^{-1}$ :

Point méthode Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Supposons que, pour tout $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système AX = Y possède une unique solution. Alors :

- on en déduit que $A$ est inversible, d'après la proposition 22;

- si l'on réussit à exprimer la solution sous la forme $X = MY$ avec $M \in \mathcal{M}_n(\mathbb{K})$, alors, ayant également $X = A^{-1}Y$, et en vertu du lemme 23, on a $A^{-1} = M$.

## L4 p. 25, lignes 1126-1231
Ex. 26. Cherchons pour quelles valeurs de $(a, b) \in \mathbb{R}^2$ la matrice $A = \left( \begin{array}{ccc}1 & 2 & 3\\ 1 & 3 & a\\ 1 & 4 & b \end{array} \right)$ est inversible. Les deux transvections (qui commutent) $L_{2} \leftarrow L_{2} - L_{1}$ et $L_{3} \leftarrow L_{3} - L_{1}$ transforment $A$ en la matrice $A_{1} = \left( \begin{array}{ccc}1 & 2 & 3\\ 0 & 1 & a - 3\\ 0 & 2 & b - 3 \end{array} \right)$. Puis, la transvection $L_{3} \leftarrow L_{3} - 2L_{2}$ transforme $A_{1}$ en la matrice $A_{2} = \left( \begin{array}{ccc}1 & 2 & 3\\ 0 & 1 & a - 3\\ 0 & 0 & 3 - 2a + b \end{array} \right)$. La matrice $A_{2}$, triangulaire supérieure, est inversible si, et seulement si, $2a - b \neq 3$. Cela répond à la question, puisque $A$ est inversible si, et seulement si, $A_{2}$ l'est (car on passe de $A$ à $A_{2}$ par opérations élémentaires).

<!-- p. 26 -->
### Démonstrations

Proposition 2 Les deux formules se démontrent de manière analogue. Montrons la première. Prenons $(A, B) \in \mathcal{M}_{n,p}(\mathbb{IK})^2$ et $C \in \mathcal{M}_{p,q}(\mathbb{IK})$. Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ de $A$, $B$ et $C$ respectivement. Pour $(i,j) \in [[1,n]] \times [[1,q]]$, on a :

$$
\begin{array}{l} \left[ (\lambda A + \mu B) C \right]_{i, j} = \sum_{k = 1}^{p} [ \lambda A + \mu B ]_{i, k} c_{k, j} \\ \qquad = \sum_{k = 1}^{p} \left(\lambda a_{i, k} + \mu b_{i, k}\right) c_{k, j} \\ \qquad = \lambda \sum_{k = 1}^{p} a_{i, k} c_{k, j} + \mu \sum_{k = 1}^{p} b_{i, k} c_{k, j} = \left[ \lambda A C + \mu B C \right]_{i, j}. \end{array}
$$

Proposition 3 Puisque A est de taille $(n,p)$ et B de taille $(p,q)$, la matrice AB est de taille $(n,q)$. Le produit matriciel $(AB)C$ est donc licite, et la matrice obtenue est de taille $(n,r)$. Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ de A, B et C respectivement.

Pour $(i,j) \in [[1,n]] \times [[1,r]]$, le coefficient d'indice $(i,j)$ de $(AB)C$ vaut :

$$
\left[ (A B) C \right]_{i, j} = \sum_{k = 1}^{q} [ A B ]_{i, k} c_{k, j} = \sum_{k = 1}^{q} \sum_{\ell = 1}^{p} a_{i, \ell} b_{\ell , k} c_{k, j}.
$$

De même, on vérifie qu'on peut bien effectuer le produit matriciel $A(BC)$, qu'il s'agit également d'une matrice de taille $(n,r)$, dont le coefficient d'indice $(i,j)$ vaut :

$$
\left[ A (B C) \right]_{i, j} = \sum_{\ell = 1}^{p} a_{i, \ell} [ B C ]_{\ell , j} = \sum_{\ell = 1}^{q} \sum_{k = 1}^{q} a_{i, \ell} b_{\ell , k} c_{k, j}.
$$

D'où la conclusion, car les symboles $\sum$ d'une somme rectangulaire finie peuvent être intervertis.

Proposition 4 Prenons $E_{i,j} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $E_{k,\ell} \in \mathcal{M}_{p,q}(\mathbb{K})$. Ainsi on a $E_{i,j}E_{k,\ell} \in \mathcal{M}_{n,q}(\mathbb{K})$. Pour $(a,b) \in [[1,n]] \times [[1,q]]$, calculons le coefficient d'indice $(a,b)$ de $E_{i,j}E_{k,\ell}$ :

$$
\left[ E_{i, j} E_{k, \ell} \right]_{a, b} = \sum_{c = 1}^{p} [ E_{i, j} ]_{a, c} [ E_{k, \ell} ]_{c, b}.
$$

Par définition des matrices élémentaires, les termes de la somme précédente valent 0 ou 1, les termes valant 1 étant ceux pour lesquels $(a,c)=(i,j)$ et $(c,b)=(k,\ell)$. Par conséquent :

- si $j \neq k$, alors tous les termes de la somme sont nuls, et donc $\left[E_{i,j}E_{k,\ell}\right]_{a,b} = 0$ ; dans ce cas, $E_{i,j}E_{k,\ell}$ est donc la matrice nulle;

- si j = k, alors :

$$
\left[ E_{i, j} E_{k, \ell} \right]_{a, b} = \left\{ \begin{array}{l l} 1 & \text {si} (a, b) = (i, \ell) \\ 0 & \text {sinon}; \end{array} \right.
$$

dans ce cas, on a donc $E_{i,j}E_{k,\ell}=E_{i,\ell}$.

<!-- p. 27 -->
Proposition 5

- Soit $A = (a_{k,\ell})_{(k,\ell) \in [[1,n]] \times [[1,p]]} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $E_{i,j} \in \mathcal{M}_{q,n}(\mathbb{K})$. On a :

$$
A = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell}E_{k,\ell}\quad \mathsf{donc}\quad E_{i,j}A = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell}E_{i,j}E_{k,\ell}.
$$

En utilisant le résultat de la proposition 4 de la page 707, on a :

$$
E_{i,j}A = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell} \delta_{k,j}E_{i,\ell} = \sum_{1\leqslant \ell \leqslant p}a_{j,\ell}E_{i,\ell},
$$

ce qui justifie la forme annoncée pour la matrice $E_{i,j}A$.

- Soit $A = (a_{k,\ell})_{(k,\ell) \in [[1,n]] \times [[1,p]]} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $E_{i,j} \in \mathcal{M}_{p,q}(\mathbb{K})$. On a :

$$
A = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell}E_{k,\ell}\quad \mathsf{donc}\quad AE_{i,j} = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell}E_{k,\ell}E_{i,j}.
$$

En utilisant la proposition 4 de la page 707, on a :

$$
AE_{i,j} = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell}\delta_{\ell ,i}E_{k,j} = \sum_{1\leqslant k\leqslant n}a_{k,i}E_{k,j},
$$

ce qui justifie le résultat annoncé.

Proposition 6 Notons $a_{i,j}$ et $b_{i,j}$ les coefficients d'indice $(i,j)$ de $A$ et $B$ respectivement.

- Soit $j \in [1, q]$. Montrons que la $j$ -ème colonne de $AB$ vaut $AC_j$, en montrant l'égalité de leurs coefficients. Pour $i \in [1, n]$ :

\* le $i$ -ème coefficient de la $j$ -ème colonne de $AB$ est le coefficient d'indice $(i,j)$ de $AB$ :

$$
[ A B ]_{i, j} = \sum_{k = 1}^{p} a_{i, k} b_{k, j};
$$

\* le i-ème coefficient de la matrice colonne $AC_{j}$ vaut :

$$
[ A C_{j} ]_{i, 1} = \sum_{k = 1}^{p} a_{i, k} [ C_{j} ]_{k, 1} = \sum_{k = 1}^{p} a_{i, k} b_{k, j}.
$$

D'où le résultat.

- Le second point de la proposition s'obtient de la même manière : on montre, en regardant les coefficients, que la i-ème ligne de la matrice AB est $L_{i}B$.

Proposition 9 Notons $L_{1},\ldots,L_{n}$ les lignes de la matrice $A\in\mathcal{M}_{n,p}(\mathbb{K})$.

- Soit $(i,j)\in [[1,n]]^2$ tel que $i\neq j$, et $\lambda\in\mathbb{K}$. On a :

$$
T_{i, j, \lambda} A = (I_{n} + \lambda E_{i, j}) A = A + \lambda E_{i, j} A.
$$

## L4 p. 29, lignes 1321-1345
Chaque colonne de la matrice $BA - I_{n}$ est alors solution du système linéaire :

$$
A X = 0_{\mathcal {M}_{n, 1} (\mathbb {K})}.
$$

La colonne nulle étant également solution de ce système linéaire homogène, on en déduit, par unicité de la solution (ce qui est vrai par hypothèse), que les colonnes de $BA - I_{n}$ sont toutes nulles. On a donc $BA = I_{n}$.

Lemme 23 Supposons : $\forall X \in \mathcal{M}_{n,1}(\mathbb{K})$ $A_{1}X = A_{2}X$. Notons $E_{1}, \ldots, E_{n}$ les colonnes de la matrice $I_{n}$. L'hypothèse faite donne en particulier :

$$
\forall i \in [ [ 1, n ] ] \quad A_{1} E_{i} = A_{2} E_{i}.\tag{★}
$$

$(\star)$

Or, pour tout $i \in [1, n]$, les matrices colonnes $A_{1}E_{i}$ et $A_{2}E_{i}$ sont respectivement la $i$ -ème colonne de $A_{1}$ et la $i$ -ème colonne de $A_{2}$ (cf. proposition 6 de la page 708). La propriété ( $\star$ ) offre alors que les matrices $A_{1}$ et $A_{2}$ ont les mêmes colonnes, donc sont égales.

<!-- p. 30 -->
### Lemme 24

- Supposons $a_{1,1}$ nul. Alors pour tout $B \in \mathcal{M}_n(\mathbb{IK})$, la première colonne de la matrice $BA$ est nulle. Cela contredit en particulier la relation $A^{-1}A = I_n$. Donc $a_{1,1}$ est non nul.

- Montrons maintenant l'inversibilité de $\tilde{A}$, en utilisant la proposition 22 de la page 721.

## L5 p. 5, lignes 151-390
Toute matrice $A = (a_{i,j})_{(i,j) \in [[1,n]] \times [[1,p]]}$ s'écrit comme combinaison linéaire des matrices élémentaires. Plus explicitement :

$$
A = \sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}a_{i,j}E_{i,j}.
$$

### 3 Produit matriciel

Définition 6 (Produit matriciel)

Étant donné $A = (a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B = (b_{i,j})_{\substack{1 \leqslant i \leqslant p \\ 1 \leqslant j \leqslant q}} \in \mathcal{M}_{p,q}(\mathbb{K})$, on appelle produit AB l'élément de $\mathcal{M}_{n,q}(\mathbb{K})$ dont le coefficient d'indice $(i,j)$ vaut :

$$
[ A B ]_{i, j} = \sum_{k = 1}^{p} a_{i, k} b_{k, j}.
$$

Dans le calcul du coefficient d'indice $(i,j)$ de la matrice AB interviennent les coefficients de la i-ème ligne de A et ceux de la j-ème colonne de B, ce que l'on peut visualiser de la façon suivante :

$$
\left( \begin{array}{cccccc} b_{1, 1} & \dots & \boxed {b_{1, j}} & \dots & \dots & b_{1, q} \\ \vdots & & \vdots & & & \vdots \\ \vdots & & \vdots & & & \vdots \\ b_{k, 1} & & b_{k, j} & & & b_{k, q} \\ \vdots & & \vdots & & & \vdots \\ \vdots & & \vdots & & & \vdots \\ b_{p, 1} & \dots & \boxed {b_{p, j}} & \dots & \dots & b_{p, q} \end{array} \right)
$$

![Figure](figures/calcul-matriciel-et-systeme-lineaires-p5-3.jpg)

<!-- p. 6 -->
Chapitre 19. Calcul matriciel et systèmes linéaires

$$
\text { Ex. 9. } \quad \text { Si } A = \left( \begin{array}{l l l} 1 & 2 & 3 \end{array} \right) \in \mathcal {M}_{1, 3} (\mathbb {R}) \text { et } B = \left( \begin{array}{l} 1 \\ 2 \\ 3 \end{array} \right) \in \mathcal {M}_{3, 1} (\mathbb {R}), \text { alors: }
$$

$$
A B = \left( \begin{array}{c} 1 4 \end{array} \right) \in \mathcal {M}_{1} (\mathbb {R}) \qquad \text { et } \qquad B A = \left( \begin{array}{ccc} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 3 & 6 & 9 \end{array} \right) \in \mathcal {M}_{3} (\mathbb {R}).
$$

Ex. 10. Si $A = \left( \begin{array}{ccc} \alpha_1 & 0 & 0 \\ 0 & \alpha_2 & 0 \\ 0 & 0 & \alpha_3 \end{array} \right)$ et $B = \left( \begin{array}{ccc} \beta_1 & 0 & 0 \\ 0 & \beta_2 & 0 \\ 0 & 0 & \beta_3 \end{array} \right)$, alors :

$$
A B = \left( \begin{array}{ccc} \alpha_{1} \beta_{1} & 0 & 0 \\ 0 & \alpha_{2} \beta_{2} & 0 \\ 0 & 0 & \alpha_{3} \beta_{3} \end{array} \right).
$$

Ex. 11. Pour $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on a $AI_p = A$ et $I_nA = A$.

Attention Pour pouvoir faire le produit AB il faut que le nombre de colonnes de la matrice A soit égal au nombre de lignes de la matrice B.

Ex. 12. On a :

$$
\left( \begin{array}{ccc} 2 & -1 & 3 \\ -2 & 2 & -1 \end{array} \right) \left( \begin{array}{ccc} - 1 & 2 & 1 \\ 4 & -2 & 3 \\ -2 & 1 & -1 \end{array} \right) = \left( \begin{array}{ccc} -12 & 9 & -4 \\ 12 & -9 & 5 \end{array} \right)
$$

alors que le produit :

$$
\left( \begin{array}{ccc} - 1 & 2 & 1 \\ 4 & -2 & 3 \\ -2 & 1 & -1 \end{array} \right) \left( \begin{array}{ccc} 2 & -1 & 3 \\ -2 & 2 & -1 \end{array} \right)
$$

n'a pas de sens puisque le nombre de colonnes de la matrice de gauche est différent du nombre de lignes de la matrice de droite.

### Attention

- Un produit de deux matrices peut être nul sans qu'aucune des deux ne le soit. Ainsi, si l'on a $AB = 0$ avec $A \neq 0$, on ne peut pas en déduire que $B = 0$. Par exemple, les matrices $A = \left( \begin{array}{cc}1 & -1 \\ -2 & 2 \end{array} \right) \in \mathcal{M}_2(\mathbb{R})$ et $B = \left( \begin{array}{c}1 \\ 1 \end{array} \right) \in \mathcal{M}_{2,1}(\mathbb{R})$ sont toutes les deux non nulles, mais vérifient $AB = 0$.

- En conservant les matrices $A$ et $B$ ci-dessus, et si $C = \left( \begin{array}{c}0\\ 0 \end{array} \right) \in \mathcal{M}_{2,1}(\mathbb{R})$, on a évidemment $AC = 0$, donc $AB = AC$, et pourtant $B \neq C$. Une relation de la forme $AB = AC$ ne peut donc a priori pas être « simplifiée » par $A$.

<!-- p. 7 -->
Proposition 2 (Bilinéarité du produit matriciel)

Soit $A$, $B$ et $C$ trois matrices, et $(\lambda, \mu) \in \mathbb{K}^2$. Sous réserve d'existence des produits matriciels considérés, on a :

$$
(\lambda A + \mu B) C = \lambda A C + \mu B C \quad \text { et } \quad A (\lambda B + \mu C) = \lambda A B + \mu A C.
$$

.Démonstration page 688.

Principe de démonstration. Écrire le coefficient d'indice $(i,j)$.

Remarque On traduit la propriété précédente en disant que le produit matriciel :

$$
\begin{array}{ccc} \mathcal {M}_{n, p} (\mathbb {K}) \times \mathcal {M}_{p, q} (\mathbb {K}) & \longrightarrow & \mathcal {M}_{n, q} (\mathbb {K}) \\ (A, B) & \longmapsto & A B \end{array}
$$

est une application bilinéaire, d'où le nom de la proposition.

Proposition 3 (Associativité du produit matriciel) \_\_\_\_

$$
\text {Pour} (A, B, C) \in \mathcal {M}_{n, p} (\mathbb {K}) \times \mathcal {M}_{p, q} (\mathbb {K}) \times \mathcal {M}_{q, r} (\mathbb {K}), \text {on a:}
$$

$$
(A B) C = A (B C).
$$

.Démonstration page 688.

Principe de démonstration. Écrire les coefficients d'indice $(i,j)$.

Produit matriciel et matrices élémentaires

Proposition 4 (Produit matriciel de deux matrices élémentaires)

Lorsque les tailles des matrices rendent licite le produit matriciel, on a :

$$
E_{i, j} E_{k, \ell} = \delta_{j, k} E_{i, \ell}
$$

$$
\mathrm {c^{\prime} est- \grave {a} -dire}
$$

$$
E_{i, j} E_{k, \ell} = \left\{ \begin{array}{c l} E_{i, \ell} & \text {si} j = k \\ 0 & \text {sinon.} \end{array} \right.
$$

-Démonstration page 688.

Principe de démonstration. Écrire le coefficient d'indice $(a,b)$.

Proposition 5 (Produit d'une matrice par une matrice élémentaire)

Soit A une matrice et $E_{i,j}$ une matrice élémentaire. Dans chaque cas, si les tailles des matrices rendent licite le produit matriciel effectué, alors :

- la matrice $E_{i,j}A$ est celle dont toutes les lignes sont nulles, à l'exception de la $i$ -ème, qui est égale à la $j$ -ème ligne de $A$ ;

- la matrice $AE_{i,j}$ est celle dont toutes les colonnes sont nulles, à l'exception de la $j$ -ème, qui est égale à la $i$ -ème colonne de $A$.

.Démonstration page 689.

<!-- p. 8 -->
Ex. 13. Montrons que si $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathcal{M}_{n,p}(\mathbb{K})$ vérifient :

$$
\forall X \in \mathcal {M}_{p, 1} (\mathbb {K}) A X = B X,\tag{★}
$$

$(\star)$

alors on a $A = B$. Pour $j \in [1, p]$, notons $E_j$ la matrice élémentaire $E_{j,1}^{(p,1)}$, c'est-à-dire la matrice colonne de taille $p$ dont tous les coefficients sont nuls, sauf le $j$ -ème coefficient, qui vaut 1. Alors, les matrices $AE_j$ et $BE_j$ ne sont rien d'autre que les $j$ -ème colonnes de $A$ et $B$. En appliquant l'hypothèse ( $\star$ ) avec $X = E_j$, on obtient que la $j$ -ème colonne de $A$ est égale à la $j$ -ème colonne de $B$. Cela étant vrai pour tout $j \in [1, p]$, on a $A = B$.

Remarque En particulier, si $A \in \mathcal{M}_{n,p}(\mathbb{K})$ vérifie :

$$
\forall X \in \mathcal {M}_{p, 1} (\mathbb {K}) \quad A X = 0,
$$

alors on a A = 0.

### Expression des colonnes/lignes d'un produit matriciel

Proposition 6

Soit $(A,B)\in \mathcal{M}_{n,p}(\mathbb{K})\times \mathcal{M}_{p,q}(\mathbb{K})$

- Si l'on note $C_1, \ldots, C_q$ les colonnes de la matrice $B$, alors $AB$ est la matrice dont les colonnes sont $AC_1, \ldots, AC_q$.

- Si l'on note $L_1, \ldots, L_n$ les lignes de la matrice $A$, alors $AB$ est la matrice dont les lignes sont $L_1B, \ldots, L_nB$.

Démonstration page 689

### 4 Transposition

Définition 7

Soit $A = (a_{i,j})_{(i,j) \in [\![1,n]\!] \times [\![1,p]\!]} \in \mathcal{M}_{n,p}(\mathbb{K})$. On appelle transposée de $A$, et l'on note $A^T$, la matrice de $\mathcal{M}_{p,n}(\mathbb{K})$ dont le coefficient d'indice $(i,j)$ vaut $a_{j,i}$.

Ex. 14. La transposée de la matrice $A = \left( \begin{array}{ll}1 & 2\\ 3 & 4\\ 5 & 6 \end{array} \right)$ est $A^T = \left( \begin{array}{lll}1 & 3 & 5\\ 2 & 4 & 6 \end{array} \right)$.

Ex. 15. La transposée de la matrice élémentaire $E_{i,j}$ de taille $(n,p)$ est la matrice élémentaire $E_{j,i}$ de taille $(p,n)$.

Remarque Pour tout $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on a $(A^T)^T = A$.

Proposition 7 (Linéarité de la transposition) \_\_\_\_

$$
(A, B) \in \mathcal {M}_{n, p} (\mathbb {K})^{2} \text { et } (\lambda , \mu) \in \mathbb {K}^{2}
$$

Pour $(A,B)\in\mathcal{M}_{n,p}(\mathbb{K})^2$ et $(\lambda,\mu)\in\mathbb{K}^2$, on a :

$$
\left(\lambda A + \mu B\right)^{T} = \lambda A^{T} + \mu B^{T}.
$$

Démonstration. Pour $(i,j)\in [[1,p]\times [[1,n]]$, le coefficient $(i,j)$ de $(\lambda A + \mu B)^T$ vaut :

$$
\left[ (\lambda A + \mu B)^{T} \right]_{i, j} = \left[ \lambda A + \mu B \right]_{j, i} = \lambda [ A ]_{j, i} + \mu [ B ]_{j, i} = \lambda [ A^{T} ]_{i, j} + \mu [ B^{T} ]_{i, j}.
$$

<!-- p. 9 -->

Remarque On appelle transposition des matrices de taille $(n,p)$ l'application :

$$
\begin{array}{r c l} \mathcal {M}_{n, p} (\mathbb {K}) & \longrightarrow & \mathcal {M}_{p, n} (\mathbb {K}) \\ A & \longmapsto & A^{T}. \end{array}
$$

Le résultat précédent indique que cette application est linéaire.

Proposition 8 (Transposition et produit matriciel)

Pour $(A,B)\in \mathcal{M}_{n,p}(\mathbb{K})\times \mathcal{M}_{p,q}(\mathbb{K})$, on a :

$$
(A B)^{T} = B^{T} A^{T}.
$$

Démonstration. On a $AB \in \mathcal{M}_{n,q}(\mathbb{K})$, donc $(AB)^T \in \mathcal{M}_{q,n}(\mathbb{K})$. On constate qu'on a aussi $B^T A^T \in \mathcal{M}_{q,n}(\mathbb{K})$. De plus, pour $(i,j) \in [[1,q]] \times [[1,n]]$, le coefficient d'indice $(i,j)$ de la matrice $(AB)^T$ vaut :

$$
\begin{array}{r l} \left[ (A B)^{T} \right]_{i, j} = \left[ A B \right]_{j, i} = \sum_{k = 1}^{p} [ A ]_{j, k} [ B ]_{k, i} & = \sum_{k = 1}^{p} [ A^{T} ]_{k, j} [ B^{T} ]_{i, k} \\ & = \sum_{k = 1}^{p} [ B^{T} ]_{i, k} [ A^{T} ]_{k, j} = \left[ B^{T} A^{T} \right]_{i, j}. \end{array}
$$

### 5 Opérations élémentaires

Nous avons déjà rencontré la notion d'opération élémentaire, dans le chapitre 4, pour des systèmes linéaires. Nous allons ici la définir sur les matrices, en conservant les mêmes notations.

## L5 p. 11, lignes 528-548
- L'équation matricielle $AX = B$ s'appelle écriture matricielle du système $(\mathcal{S})$.

- La matrice $A$ s'appelle la matrice du système.

- Avec ces notations, le système homogène associé a pour écriture matricielle $AX = 0$.

<!-- p. 12 -->
- En notant $C_1, \ldots, C_p$ les colonnes de $A$, on a $AX = \sum_{j=1}^{p} x_j C_j$. Ainsi :

\* la $p$ -liste $(x_1, \ldots, x_p)$ est solution de $(\mathcal{S})$ si, et seulement si, $\sum_{j=1}^{p} x_j C_j = B$ ;

\* le système (S) est compatible si, et seulement si, B s'écrit comme combinaison linéaire des colonnes de A.

### 3 Structure de l'ensemble des solutions

Proposition 11

Considérons un système linéaire :

$$

## L5 p. 14, lignes 669-685
I_{n} = \left( \begin{array}{ccc} 1 & & (0) \\ & \ddots & \\ (0) & & 1 \end{array} \right).
$$

<!-- p. 15 -->
### Remarques

- On a donc $I_{n} = (\delta_{i,j})_{1 \leqslant i,j \leqslant n}$, ou encore $I_{n} = \sum_{k=1}^{n} E_{k,k}^{(n,n)}$.

- On a : $\forall M \in \mathcal{M}_n(\mathbb{IK}) \quad M I_n = I_n M = M$. On dit que la matrice $I_n$ est élément neutre de $\mathcal{M}_n(\mathbb{IK})$ pour le produit matriciel.

- L'application $\mathcal{M}_1(\mathbb{IK}) \longrightarrow \mathbb{IK}$ est une bijection. Dans la pratique, on identi- $(a) \longmapsto a$ fie $\mathcal{M}_1(\mathbb{IK})$ à $\mathbb{IK}$.

- Pour $n \geqslant 2$, le produit matriciel est non commutatif sur $\mathcal{M}_n(\mathbb{K})$. Par exemple, on a $E_{1,2}E_{2,2} = E_{1,2}$ alors que $E_{2,2}E_{1,2} = 0$.

Puissances d'une matrice Pour $A \in \mathcal{M}_{n}(\mathbb{K})$ et $k \in \mathbb{N}$, la puissance $k$ -ième de $A$, notée $A^{k}$, est la matrice :

Exo 19.2

## L5 p. 25, lignes 1176-1281
Ex. 29. Cherchons pour quelles valeurs de $(a, b) \in \mathbb{R}^2$ la matrice $A = \left( \begin{array}{ccc}1 & 2 & 3\\ 1 & 3 & a\\ 1 & 4 & b \end{array} \right)$ est inversible. Les deux transvections (qui commutent) $L_{2} \leftarrow L_{2} - L_{1}$ et $L_{3} \leftarrow L_{3} - L_{1}$ transforment $A$ en la matrice $A_{1} = \left( \begin{array}{ccc}1 & 2 & 3\\ 0 & 1 & a - 3\\ 0 & 2 & b - 3 \end{array} \right)$. Puis, la transvection $L_{3} \leftarrow L_{3} - 2L_{2}$ transforme $A_{1}$ en la matrice $A_{2} = \left( \begin{array}{ccc}1 & 2 & 3\\ 0 & 1 & a - 3\\ 0 & 0 & 3 - 2a + b \end{array} \right)$. La matrice $A_{2}$, triangulaire supérieure, est inversible si, et seulement si, $2a - b \neq 3$. Cela répond à la question, puisque $A$ est inversible si, et seulement si, $A_{2}$ l'est (car on passe de $A$ à $A_{2}$ par opérations élémentaires).

<!-- p. 26 -->
### Démonstrations

Proposition 2 Les deux formules se démontrent de manière analogue. Montrons la première. Prenons $(A, B) \in \mathcal{M}_{n,p}(\mathbb{IK})^2$ et $C \in \mathcal{M}_{p,q}(\mathbb{IK})$. Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ de $A$, $B$ et $C$ respectivement. Pour $(i,j) \in [[1,n]] \times [[1,q]]$, on a :

$$
\begin{array}{l} \left[ (\lambda A + \mu B) C \right]_{i, j} = \sum_{k = 1}^{p} [ \lambda A + \mu B ]_{i, k} c_{k, j} \\ \qquad = \sum_{k = 1}^{p} \left(\lambda a_{i, k} + \mu b_{i, k}\right) c_{k, j} \\ \qquad = \lambda \sum_{k = 1}^{p} a_{i, k} c_{k, j} + \mu \sum_{k = 1}^{p} b_{i, k} c_{k, j} = \left[ \lambda A C + \mu B C \right]_{i, j}. \end{array}
$$

Proposition 3 Puisque A est de taille $(n,p)$ et B de taille $(p,q)$, la matrice AB est de taille $(n,q)$. Le produit matriciel $(AB)C$ est donc licite, et la matrice obtenue est de taille $(n,r)$. Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ de A, B et C respectivement.

Pour $(i,j) \in [[1,n]] \times [[1,r]]$, le coefficient d'indice $(i,j)$ de $(AB)C$ vaut :

$$
\left[ (A B) C \right]_{i, j} = \sum_{k = 1}^{q} [ A B ]_{i, k} c_{k, j} = \sum_{k = 1}^{q} \sum_{\ell = 1}^{p} a_{i, \ell} b_{\ell , k} c_{k, j}.
$$

De même, on vérifie qu'on peut bien effectuer le produit matriciel $A(BC)$, qu'il s'agit également d'une matrice de taille $(n,r)$, dont le coefficient d'indice $(i,j)$ vaut :

$$
\left[ A (B C) \right]_{i, j} = \sum_{\ell = 1}^{p} a_{i, \ell} [ B C ]_{\ell , j} = \sum_{\ell = 1}^{q} \sum_{k = 1}^{q} a_{i, \ell} b_{\ell , k} c_{k, j}.
$$

D'où la conclusion, car les symboles $\sum$ d'une somme rectangulaire finie peuvent être intervertis.

Proposition 4 Prenons $E_{i,j} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $E_{k,\ell} \in \mathcal{M}_{p,q}(\mathbb{K})$. Ainsi on a $E_{i,j}E_{k,\ell} \in \mathcal{M}_{n,q}(\mathbb{K})$. Pour $(a,b) \in [[1,n]] \times [[1,q]]$, calculons le coefficient d'indice $(a,b)$ de $E_{i,j}E_{k,\ell}$ :

$$
\left[ E_{i, j} E_{k, \ell} \right]_{a, b} = \sum_{c = 1}^{p} [ E_{i, j} ]_{a, c} [ E_{k, \ell} ]_{c, b}.
$$

Par définition des matrices élémentaires, les termes de la somme précédente valent 0 ou 1, les termes valant 1 étant ceux pour lesquels $(a,c)=(i,j)$ et $(c,b)=(k,\ell)$. Par conséquent :

- si $j \neq k$, alors tous les termes de la somme sont nuls, donc $\left[E_{i,j}E_{k,\ell}\right]_{a,b} = 0$ ; dans ce cas, $E_{i,j}E_{k,\ell}$ est donc la matrice nulle;

- si j = k, alors :

$$
\left[ E_{i, j} E_{k, \ell} \right]_{a, b} = \left\{ \begin{array}{l l} 1 & \text { si } (a, b) = (i, \ell) \\ 0 & \text { sinon }; \end{array} \right.
$$

dans ce cas, on a donc $E_{i,j}E_{k,\ell}=E_{i,\ell}$.

<!-- p. 27 -->
Proposition 5

- Soit $A = (a_{k,\ell})_{(k,\ell) \in [[1,n]] \times [[1,p]]} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $E_{i,j} \in \mathcal{M}_{q,n}(\mathbb{K})$. On a :

$$
A = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell}E_{k,\ell}\quad \mathsf{donc}\quad E_{i,j}A = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell}E_{i,j}E_{k,\ell}.
$$

En utilisant le résultat de la proposition 4 de la page 669, on a :

$$
E_{i,j}A = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell} \delta_{k,j}E_{i,\ell} = \sum_{1\leqslant \ell \leqslant p}a_{j,\ell}E_{i,\ell},
$$

ce qui justifie la forme annoncée pour la matrice $E_{i,j}A$.

- Soit $A = (a_{k,\ell})_{(k,\ell) \in [[1,n]] \times [[1,p]]} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $E_{i,j} \in \mathcal{M}_{p,q}(\mathbb{K})$. On a :

$$
A = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell}E_{k,\ell}\quad \mathsf{donc}\quad AE_{i,j} = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell}E_{k,\ell}E_{i,j}.
$$

En utilisant la proposition 4 de la page 669, on a :

$$
AE_{i,j} = \sum_{\substack{1\leqslant k\leqslant n\\ 1\leqslant \ell \leqslant p}}a_{k,\ell}\delta_{\ell ,i}E_{k,j} = \sum_{1\leqslant k\leqslant n}a_{k,i}E_{k,j},
$$

ce qui justifie le résultat annoncé.

Proposition 6 Notons $a_{i,j}$ et $b_{i,j}$ les coefficients d'indice $(i,j)$ de $A$ et $B$ respectivement.

- Soit $j \in [1, q]$. Montrons que la $j$ -ème colonne de $AB$ vaut $AC_j$, en montrant l'égalité de leurs coefficients. Pour $i \in [1, n]$ :

\* le $i$ -ème coefficient de la $j$ -ème colonne de $AB$ est le coefficient d'indice $(i,j)$ de $AB$ :

$$
[ A B ]_{i, j} = \sum_{k = 1}^{p} a_{i, k} b_{k, j};
$$

\* le i-ème coefficient de la matrice colonne $AC_{j}$ vaut :

$$
[ A C_{j} ]_{i, 1} = \sum_{k = 1}^{p} a_{i, k} [ C_{j} ]_{k, 1} = \sum_{k = 1}^{p} a_{i, k} b_{k, j}.
$$

D'où le résultat.

- Le second point de la proposition s'obtient de la même manière : on montre, en regardant les coefficients, que la i-ème ligne de la matrice AB est $L_{i}B$.

Proposition 9 Notons $L_{1},\ldots,L_{n}$ les lignes de la matrice $A\in\mathcal{M}_{n,p}(\mathbb{K})$.

- Soit $(i,j)\in [[1,n]]^2$ tel que $i\neq j$, et $\lambda\in\mathbb{K}$. On a :

$$
T_{i, j, \lambda} A = (I_{n} + \lambda E_{i, j}) A = A + \lambda E_{i, j} A.
$$
