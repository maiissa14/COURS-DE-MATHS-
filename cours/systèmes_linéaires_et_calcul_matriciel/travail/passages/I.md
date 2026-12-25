# Dossier de la partie I

## Plan

I. Matrices et combinaisons linéaires
  A. Définitions
    1. Matrices, coefficients, lignes et colonnes
    2. Matrices particulières
  B. Addition et multiplication par un scalaire
    1. Opérations et règles de calcul
    2. Matrices élémentaires
II. Produit matriciel et transposition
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

## Programme officiel (pour latex/attendus.tex)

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

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-527 | K désigne R ou C ; n et p sont des entiers non nuls |
| L2:l1-1208 | K désigne un corps, par exemple R ou C |
| L3:l1-838 | K désigne R ou C ; n, p, q, r, s sont des entiers non nuls |
| L4:l27-1423 | K désigne R ou C ; n et p sont des entiers non nuls |
| L5:l27-1472 | K désigne R ou C ; n et p sont des entiers non nuls |

## Énoncés des autres parties (pour les renvois)

R58 Bilinéarité du produit matriciel
R60 Associativité du produit matriciel
R62 Produit par une matrice nulle
R63 Les matrices identités sont neutres pour le produit
R65 Produit de deux matrices élémentaires
R66 Produit d'une matrice par une matrice élémentaire
R67 Extraire une colonne ou une ligne par un produit
R68 Produit par une colonne ou une ligne : combinaison des colon
R69 Colonnes et lignes d'un produit
R71 Égalité de deux matrices par AX = BX pour tout X
R73 Produit par blocs
R80 Transposée de la transposée
R81 Linéarité de la transposition
R83 Transposée d'un produit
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
| R1 | Matrice à n lignes et p colonnes | définition | L1:l8-11,L2:l20-33,L3:l10-12,L4:l33-35,L5:l33-35 | I.A.1 | mixte |
| R2 | Représentation en tableau et notation du coefficient d'indice (i,j) | remarque | L4:l37-45,L5:l37-45 | I.A.1 | mixte |
| R3 | Coefficient, i-ème ligne et j-ème colonne d'une matrice | définition | L3:l14,L4:l58-64,L5:l58-64 | I.A.1 | mixte |
| R4 | Ensemble des matrices à n lignes et p colonnes | définition | L1:l13,L2:l51,L3:l16,L4:l49,L5:l49 | I.A.1 | mixte |
| R5 | Lettres i pour les lignes et j pour les colonnes | remarque | L3:l24 | I.A.1 | garder L3 |
| R6 | Matrice vide quand n ou p est nul | remarque | L4:l56,L5:l56 | I.A.1 | mixte |
| R7 | Matrice à 2 lignes et 3 colonnes et ses coefficients | exemple | L2:l36-42 | I.A.1 | garder L2 |
| R8 | Première ligne et troisième colonne d'une matrice 3x4 | exemple | L4:l66,L5:l66 | I.A.1 | mixte |
| R9 | Égalité de deux matrices | définition | L1:l35,L2:l47-49 | I.A.1 | mixte |
| R10 | Matrice extraite ou sous-matrice | définition | L4:l70-72,L5:l70-72 | I.A.1 | mixte |
| R11 | Matrice extraite d'une matrice 4x3 | exemple | L4:l74-76,L5:l74-76 | I.A.1 | mixte |
| R12 | Sous-matrice vue comme sous-famille | remarque | L4:l80,L5:l80 | I.A.1 | mixte |
| R13 | Matrice ligne | définition | L1:l19,L2:l65-68,L3:l20,L4:l51,L5:l51 | I.A.2 | mixte |
| R14 | Matrice colonne | définition | L1:l15-17,L2:l71-74,L3:l20,L4:l51,L5:l51 | I.A.2 | mixte |
| R15 | Matrice carrée et diagonale principale | définition | L1:l21-23,L2:l57-63,L2:l1054-1059,L3:l18,L4:l53,L5:l53 | I.A.2 | mixte |
| R16 | Matrice nulle | définition | L1:l29,L2:l77,L3:l22,L4:l97,L5:l95-98 | I.A.2 | mixte |
| R17 | Symbole de Kronecker | définition | L2:l278,L4:l107-108,L5:l109-110 | I.A.2 | mixte |
| R18 | Matrice identité | définition | L1:l31,L2:l257-265,L4:l658-663,L5:l664-669,L4:l675,L5:l673-675 | I.A.2 | mixte |
| R19 | Coefficients nuls laissés en blanc | remarque | L3:l109 | I.A.2 | garder L3 |
| R20 | Somme de deux matrices | définition | L1:l37-39,L2:l81-89,L4:l84-86,L5:l84 | I.B.1 | mixte |
| R21 | Somme possible et somme impossible | exemple | L2:l91-98 | I.B.1 | garder L2 |
| R22 | Produit d'une matrice par un scalaire | définition | L1:l41,L2:l102-104,L4:l84-86,L5:l84 | I.B.1 | mixte |
| R23 | Sens du mot scalaire | définition | L3:l28 | I.B.1 | garder L3 |
| R24 | Produit d'une matrice par le scalaire 2 | exemple | L2:l106-109 | I.B.1 | garder L2 |
| R25 | Matrice opposée et différence de deux matrices | définition | L2:l112,L4:l99,L5:l101 | I.B.1 | mixte |
| R26 | Différence de deux matrices 2x3 | exemple | L2:l114-117 | I.B.1 | garder L2 |
| R27 | Règles de calcul de l'addition et du produit par un scalaire | proposition + preuve | L2:l122-134,L2:l136,L5:l86-90 | I.B.1 | mixte |
| R28 | Structure de groupe commutatif pour l'addition | remarque | L4:l88-92 | I.B.1 | HP PT/PTSI |
| R29 | Combinaison linéaire de matrices | définition | L3:l26,L4:l103,L5:l105 | I.B.1 | mixte |
| R30 | Combinaison linéaire de deux matrices 2x2 | exemple | L3:l30 | I.B.1 | garder L3 |
| R31 | Stabilité par combinaison linéaire | théorème | L1:l43-46 | I.B.1 | garder L1 |
| R32 | Matrices élémentaires | définition | L1:l25-27,L3:l32,L4:l110-115,L5:l112-117 | I.B.2 | mixte |
| R33 | Notation des matrices élémentaires avec la taille | remarque | L4:l143,L5:l145 | I.B.2 | mixte |
| R34 | Matrices élémentaires de taille 2x3 et décomposition | exemple | L3:l34-43,l48 | I.B.2 | garder L3 |
| R35 | Matrices élémentaires de taille 2 | exemple | L4:l118-123,L5:l120-125 | I.B.2 | mixte |
| R36 | Matrices élémentaires colonnes | exemple | L4:l126-129,L5:l128-131 | I.B.2 | mixte |
| R37 | Matrices élémentaires lignes | exemple | L4:l132-135,L5:l134-137 | I.B.2 | mixte |
| R38 | Matrice identité comme somme de matrices élémentaires | exemple | L4:l138,L5:l140 | I.B.2 | mixte |
| R39 | Décomposition d'une matrice sur les matrices élémentaires | proposition | L1:l49,L3:l46,L4:l145-152,L5:l147-154 | I.B.2 | mixte |

# Extraits des sources

## L1 p. 1, lignes 1-57
<!-- p. 1 -->
## Résumé de cours

### Matrices de n lignes p colonnes à coefficients dans K

Dans tout le chapitre, K dénote R ou C.

Définition : Soit $(n,p)\in\mathbb{N}^{\star}\times\mathbb{N}^{\star}$ deux entiers naturels non nuls.
On appelle matrice de n lignes et p colonnes toute famille $(a_{i,j})_{1\leqslant i\leqslant n}$ d'éléments de K. On la représente sous la forme d'un $1\leqslant j\leqslant p$ tableau rectangulaire d'éléments de K, comme indiqué ci-contre. $\left(\begin{array}{cccc}a_{1,1}&a_{1,2}&\cdots&a_{1,p}\\a_{2,1}&a_{2,2}&\cdots&a_{2,p}\\...&...&...&...\\a_{n,1}&a_{n,2}&\cdots&a_{n,p}\end{array}\right)$

Dans la pratique, on identifie la famille $A = (a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}}$ et sa représentation sous forme de tableau.

Notation : $\mathcal{M}_{n,p}(\mathbb{K})$ désigne l'ensemble des matrices à $n$ lignes $p$ colonnes à coefficients dans $\mathbb{K}$.

### Vocabulaire :

- $Si$ $p = 1$ une matrice de $\mathcal{M}_{n,1}(\mathbb{K})$ est appelée une matrice colonne.

- $Si n = 1$, une matrice de $\mathcal{M}_{1,p}(\mathbb{K})$ est appelée une matrice ligne.

- Si $n = p$, une matrice de $\mathcal{M}_{n,n}(\mathbb{K})$ est appelée une matrice carrée d'ordre $n$.

Notation : $\mathcal{M}_{n}(\mathbb{K})$ désigne l'ensemble des matrices carrées d'ordre $n$.

Définition : Soit $(n,p)\in\mathbb{N}^{\star}\times\mathbb{N}^{\star}$. On définit les matrices particulières suivantes.

- Pour tout $(i,j)\in [[1,n]]\times [[1,p]]$, on définit la matrice élémentaire $E_{i,j}\in \mathcal{M}_{n,p}(\mathbb{K})$ dont les coefficients sont tous nuls, sauf celui de la $i$ -ième ligne et de la $j$ -ième colonne qui vaut 1.

- La matrice nulle $O_{n,p} \in \mathcal{M}_{n,p}(\mathbb{K})$ a tous ses coefficients nuls.

- La matrice identité $I_{n} \in \mathcal{M}_{n}(\mathbb{K})$ par $I_{n} = (\delta_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant n}}$.

### Opérations sur les matrices

Définition : Soit $A = (a_{i,j})$ et $B = (b_{i,j})$ deux matrices. On dit que $A$ et $B$ sont égales, et on note $A = B$, si elles ont même format $n \times p$ et pour tout $(i,j) \in [[1,n]] \times [[1,p]]$, $a_{i,j} = b_{i,j}$.

Définition : Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$, $B \in \mathcal{M}_{n,p}(\mathbb{K})$, $\lambda \in \mathbb{K}$. On définit dans $\mathcal{M}_{n,p}(\mathbb{K})$, la :

- somme $A + B \in \mathcal{M}_{n,p}(\mathbb{K})$ par $\forall (i,j) \in [1,n] \times [1,p]$, $(A + B)_{i,j} = a_{i,j} + b_{i,j}$ ;

- multiplication par un scalaire $\lambda A \in \mathcal{M}_{n,p}(\mathbb{K})$ par $\forall (i,j) \in [1,n] \times [1,p]$, $(\lambda A)_{i,j} = \lambda a_{i,j}$ ;

Théorème 12.1.— $\mathcal{M}_{n,p}(\mathbb{K})$ est stable par combinaison linéaire, c'est-à-dire que

$$
\boxed {\forall (A, B) \in \mathcal {M}_{n, p} (\mathbb {K})^{2}, (\lambda , \mu) \in \mathbb {K}^{2}, \lambda A + \mu B \in \mathcal {M}_{n, p} (\mathbb {K})}
$$

Remarque : dans $\mathcal{M}_{n,p}(\mathbb{K})$, toute matrice est combinaison linéaire de matrices élémentaires.

Définition : Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathcal{M}_{p,q}(\mathbb{K})$. On définit la

- matrice produit $A \times B \in \mathcal{M}_{n,q}(\mathbb{K})$ par: $\forall (i,j) \in [[1,n]] \times [[1,q]], (A \times B)_{i,j} = \sum_{k=1}^{p} a_{i,k} \times b_{k,j}$.

<!-- p. 2 -->
Proposition 12.3.— Propriétés de la transposition —. Soit A, B des matrices à coefficients dans K,  $\lambda, \mu$  des scalaires. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :

## L2 p. 1, lignes 12-144
Les matrices sont des tableaux de nombres. La résolution d'un certain nombre de problèmes d'algèbre linéaire se ramène à des manipulations sur les matrices. Ceci est vrai en particulier pour la résolution des systèmes linéaires.

Dans ce chapitre, K désigne un corps. On peut penser à Q, R ou C.

### 1. Définition

### 1.1. Définition

Définition 1.

- Une matrice A est un tableau rectangulaire d'éléments de $\mathbb{K}$.

- Elle est dite de taille $n \times p$ si le tableau possède $n$ lignes et $p$ colonnes.

- Les nombres du tableau sont appelés les coefficients de $A$.

- Le coefficient situé à la $i$ -ème ligne et à la $j$ -ème colonne est noté $a_{i,j}$.

Un tel tableau est représenté de la manière suivante :

$$
A = \left( \begin{array}{l l l l l l} a_{1, 1} & a_{1, 2} & \dots & a_{1, j} & \dots & a_{1, p} \\ a_{2, 1} & a_{2, 2} & \dots & a_{2, j} & \dots & a_{2, p} \\ \dots & \dots & \dots & \dots & \dots & \dots \\ a_{i, 1} & a_{i, 2} & \dots & a_{i, j} & \dots & a_{i, p} \\ \dots & \dots & \dots & \dots & \dots & \dots \\ a_{n, 1} & a_{n, 2} & \dots & a_{n, j} & \dots & a_{n, p} \end{array} \right) \quad \mathrm{ou} \quad A = \big (a_{i, j} \big)_{\substack {1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} \quad \mathrm{ou} \quad \big (a_{i, j} \big).
$$

Exemple 1.

$$
A = \left( \begin{array}{ccc} 1 & -2 & 5 \\ 0 & 3 & 7 \end{array} \right)
$$

est une matrice $2 \times 3$ avec, par exemple, $a_{1,1} = 1$ et $a_{2,3} = 7$.

<!-- p. 2 -->
Encore quelques définitions :

Définition 2.

- Deux matrices sont égales lorsqu'elles ont la même taille et que les coefficients correspondants sont égaux.

- L'ensemble des matrices à $n$ lignes et $p$ colonnes à coefficients dans $\mathbb{K}$ est noté $M_{n,p}(\mathbb{K})$. Les éléments de $M_{n,p}(\mathbb{R})$ sont appelés matrices réelles.

### 1.2. Matrices particulières

Voici quelques types de matrices intéressantes :

- Si $n = p$ (même nombre de lignes que de colonnes), la matrice est dite matrice carrée. On note $M_{n}(\mathbb{K})$ au lieu de $M_{n,n}(\mathbb{K})$.

$$
\left( \begin{array}{cccc} a_{1, 1} & a_{1, 2} & \ldots & a_{1, n} \\ a_{2, 1} & a_{2, 2} & \ldots & a_{2, n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n, 1} & a_{n, 2} & \ldots & a_{n, n} \end{array} \right)
$$

Les éléments $a_{1,1}, a_{2,2}, \ldots, a_{n,n}$ forment la diagonale principale de la matrice.

- Une matrice qui n'a qu'une seule ligne ( $n = 1$ ) est appelée matrice ligne ou vecteur ligne. On la note

$$
A = \left( \begin{array}{cccc} a_{1, 1} & a_{1, 2} & \ldots & a_{1, p} \end{array} \right).
$$

- De même, une matrice qui n'a qu'une seule colonne ( $p = 1$ ) est appelée matrice colonne ou vecteur colonne. On la note

$$
A = \left( \begin{array}{c} a_{1, 1} \\ a_{2, 1} \\ \vdots \\ a_{n, 1} \end{array} \right).
$$

- La matrice (de taille $n \times p$ ) dont tous les coefficients sont des zéros est appelée la matrice nulle et est notée $0_{n,p}$ ou plus simplement 0. Dans le calcul matriciel, la matrice nulle joue le rôle du nombre 0 pour les réels.

### 1.3. Addition de matrices

Définition 3 (Somme de deux matrices).

Soient A et B deux matrices ayant la même taille $n \times p$. Leur somme $C = A + B$ est la matrice de taille $n \times p$ définie par

$$
c_{i j} = a_{i j} + b_{i j}.
$$

En d'autres termes, on somme coefficients par coefficients. Remarque : on note indifféremment $a_{ij}$ où $a_{i,j}$ pour les coefficients de la matrice $A$.

Exemple 2.

$$
\text {Si} \qquad A = \left( \begin{array}{cc} 3 & -2 \\ 1 & 7 \end{array} \right) \qquad \text {et} \qquad B = \left( \begin{array}{cc} 0 & 5 \\ 2 & -1 \end{array} \right) \qquad \text {alors} \qquad A + B = \left( \begin{array}{cc} 3 & 3 \\ 3 & 6 \end{array} \right).
$$

$$
\text { Par contre si } \qquad B^{\prime} = \binom{-2}{8} \qquad \text { alors } \quad A + B^{\prime} \quad \text { n'est pas définie. }
$$

<!-- p. 3 -->
Définition 4 (Produit d'une matrice par un scalaire).

Le produit d'une matrice $A = \left(a_{ij}\right)$ de $M_{n,p}(\mathbb{K})$ par un scalaire $\alpha \in K$ est la matrice $\left(\alpha a_{ij}\right)$ formée en multipliant chaque coefficient de A par $\alpha$. Elle est notée $\alpha \cdot A$ (ou simplement $\alpha A$ ).

### Exemple 3.

$$
\text { Si } \qquad A = \left( \begin{array}{ccc} 1 & 2 & 3 \\ 0 & 1 & 0 \end{array} \right) \qquad \text { et } \qquad \alpha = 2 \qquad \text { alors } \qquad \alpha A = \left( \begin{array}{ccc} 2 & 4 & 6 \\ 0 & 2 & 0 \end{array} \right).
$$

La matrice $(-1)A$ est l'opposée de A et est notée -A. La différence A-B est définie par $A+(-B)$.

Exemple 4.

$$
\text {Si} \quad A = \left( \begin{array}{ccc} 2 & -1 & 0 \\ 4 & -5 & 2 \end{array} \right) \quad \text {et} \quad B = \left( \begin{array}{ccc} - 1 & 4 & 2 \\ 7 & -5 & 3 \end{array} \right) \quad \text {alors} \quad A - B = \left( \begin{array}{ccc} 3 & -5 & -2 \\ -3 & 0 & -1 \end{array} \right).
$$

L'addition et la multiplication par un scalaire se comportent sans surprises :

Proposition 1.

Soient $A, B$ et $C$ trois matrices appartenant à $M_{n,p}(\mathbb{K})$. Soient $\alpha \in \mathbb{K}$ et $\beta \in \mathbb{K}$ deux scalaires.

1. $A + B = B + A$ : la somme est commutative,

2. $A + (B + C) = (A + B) + C$ : la somme est associative,

3. $A + 0 = A$ : la matrice nulle est l'élément neutre de l'addition,

4. $(\alpha + \beta)A = \alpha A + \beta A,$

5. $\alpha (A + B) = \alpha A + \alpha B.$

Démonstration. Prouvons par exemple le quatrième point. Le terme général de $(\alpha+\beta)A$ est égal à $(\alpha+\beta)a_{ij}$. D'après les règles de calcul dans K, $(\alpha+\beta)a_{ij}$ est égal à $\alpha a_{ij}+\beta a_{ij}$ qui est le terme général de la matrice $\alpha A+\beta A$.

### Mini-exercices.

1. Soient $A=\begin{pmatrix}-7 & 2 \\ 0 & -1 \\ 1 & -4\end{pmatrix}$, $B=\begin{pmatrix}1 & 2 & 3 \\ 2 & 3 & 1 \\ 3 & 2 & 1\end{pmatrix}$, $C=\begin{pmatrix}21 & -6 \\ 0 & 3 \\ -3 & 12\end{pmatrix}$, $D=\frac{1}{2}\begin{pmatrix}1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 1 & 1\end{pmatrix}$, $E=\begin{pmatrix}1 & 2 \\ -3 & 0 \\ -8 & 6\end{pmatrix}$. Calculer toutes les sommes possibles de deux de ces matrices. Calculer $3A+2C$ et 5B-4D. Trouver $\alpha$ tel que $A-\alpha C$ soit la matrice nulle.

2. Montrer que si $A + B = A$, alors B est la matrice nulle.

3. Que vaut $0 \cdot A$ ? et $1 \cdot A$ ? Justifier l'affirmation : $\alpha(\beta A) = (\alpha \beta) A$. Idem avec $nA = A + A + \cdots + A$ (n occurrences de A).

## L2 p. 5, lignes 249-286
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

## L2 p. 21, lignes 1046-1067
4. $(AB)^{T}=B^{T}A^{T}$

5. Si A est inversible, alors $A^{T}$ l'est aussi et on a $(A^{T})^{-1} = (A^{-1})^{T}$.

Notez bien l'inversion : $(AB)^{T} = B^{T}A^{T}$, comme pour $(AB)^{-1} = B^{-1}A^{-1}$.

### 6.3. La trace

Dans le cas d'une matrice carrée de taille $n \times n$, les éléments $a_{11}, a_{22}, \ldots, a_{nn}$ sont appelés les éléments diagonaux.

Sa diagonale principale est la diagonale $(a_{11}, a_{22}, \ldots, a_{nn})$.

$$
\left( \begin{array}{cccc} a_{11} & a_{12} & \ldots & a_{1 n} \\ a_{21} & a_{22} & \ldots & a_{2 n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n 1} & a_{n 2} & \ldots & a_{n n} \end{array} \right)
$$

Définition 11.

La trace de la matrice A est le nombre obtenu en additionnant les éléments diagonaux de A. Autrement dit,

$$
\operatorname{tr} A = a_{11} + a_{22} + \dots + a_{n n}.

## L3 p. 1, lignes 2-56
## MATRICES ET SYSTÈMES LINÉAIRES

Dans ce chapitre, K est l'un des ensembles R ou C et n,p,q,r,s sont des entiers naturels non nuls.

### 1 MATRICES ET OPÉRATIONS SUR LES MATRICES

### 1.1 MATRICES, ADDITION MATRICIELLE ET MULTIPLICATION PAR UN SCALAIRE

Définition

- Matrice : On appelle matrice de taille $n \times p$ à coefficients dans $\mathbb{K}$ toute famille $A = (a_{ij})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}}$ de $np$ éléments de $\mathbb{K}$ indexée par $[[1, n]] \times [[1, p]]$, souvent notée $\begin{pmatrix} a_{11} & a_{12} & \cdots & a_{1p} \\ a_{21} & a_{22} & \cdots & a_{2p} \\ \vdots & \vdots & & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{np} \end{pmatrix}$.

Pour tout $(i, j) \in [[1, n]] \times [[1, p]]$, $a_{ij}$ est appelé le coefficient de $A$ de position $(i, j)$, la matrice $C_j(A) = \begin{pmatrix} a_{1j} \\ \vdots \\ a_{nj} \end{pmatrix}$ est appelée la $j^{\text{ème}}$ colonne de $A$ et la matrice $L_i(A) = (a_{i1} \cdots a_{ip})$ sa $i^{\text{ème}}$ ligne.

- Formes particulières : L'ensemble $\mathbb{K}^{[1,n] \times [1,p]}$ des matrices de taille $n \times p$ à coefficients dans $\mathbb{K}$ est noté $\mathcal{M}_{n,p}(\mathbb{K})$.

- Pour $n = p$, on parle de matrices carrées de taille $n$ et la notation simplifiée $\mathcal{M}_n(\mathbb{K})$ est préférée. La famille $(a_{11}, a_{22}, \ldots, a_{nn})$ est appelée diagonale de $A$.

- Pour $p = 1$, on parle de matrices colonnes de taille $n$, et pour $n = 1$, de matrices lignes de taille $p$.

- Matrice nulle : La matrice de taille $n \times p$ dont tous les coefficients sont nuls est appelée la matrice nulle de $\mathcal{M}_{n,p}(\mathbb{K})$ et notée 0 — ou $0_{n,p}$ si on a besoin de précision.

On utilise le plus possible la lettre i pour désigner les lignes et la lettre j pour les colonnes. Souvent, les matrices sont notées en majuscules (A) et les coefficients associés en minuscules $(a_{ij})$, mais on note aussi parfois $A_{ij}$ les coefficients.

Définition (Addition matricielle et multiplication par un scalaire) Pour tous $A, B \in \mathcal{M}_{n,p}(\mathbb{K})$ et $\lambda, \mu \in \mathbb{K}$, on pose: $\lambda A + \mu B = \begin{pmatrix} \lambda a_{11} + \mu b_{11} & \cdots & \lambda a_{1p} + \mu b_{1p} \\ \vdots & & \vdots \\ \lambda a_{n1} + \mu b_{n1} & \cdots & \lambda a_{np} + \mu b_{np} \end{pmatrix}$. Une telle matrice est appelée une combinaison linéaire de $A$ et $B$.

Le mot scalaire signifie « nombre réel ou complexe ». On qualifie ainsi un nombre quand il intervient en tant que facteur multiplicateur devant une autre quantité, ici une matrice.

Example $3\begin{pmatrix}2 & 1 \\ 0 & 4\end{pmatrix}-2\begin{pmatrix}1 & 1 \\ -2 & 3\end{pmatrix}=\begin{pmatrix}4 & 1 \\ 4 & 6\end{pmatrix}.$

Définition (Matrices élémentaires) Pour tous $i, j \in [1, n] \times [1, p]$, on note souvent $E_{ij}$ la matrice de $\mathcal{M}_{n,p}(\mathbb{K})$ dont tous les coefficients sont nuls à l'exception du coefficient de position $(i, j)$, égal à 1. Ces matrices sont appelées les matrices élémentaires de $\mathcal{M}_{n,p}(\mathbb{K})$.

Les matrices élémentaires de $\mathcal{M}_{2,3}(\mathbb{R})$ sont :

$$
E_{11} = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 0 & 0 \end{array} \right), \quad E_{21} = \left( \begin{array}{ccc} 0 & 0 & 0 \\ 1 & 0 & 0 \end{array} \right), \quad E_{12} = \left( \begin{array}{ccc} 0 & 1 & 0 \\ 0 & 0 & 0 \end{array} \right), \quad E_{22} = \left( \begin{array}{ccc} 0 & 0 & 0 \\ 0 & 1 & 0 \end{array} \right), \quad E_{13} = \left( \begin{array}{ccc} 0 & 0 & 1 \\ 0 & 0 & 0 \end{array} \right) \quad \text {et} \quad E_{23} = \left( \begin{array}{ccc} 0 & 0 & 0 \\ 0 & 0 & 1 \end{array} \right).
$$

et toute matrice $M \in \mathcal{M}_{2,3}(\mathbb{R})$ est combinaison linéaire de matrices élémentaires :

$$
M = \left( \begin{array}{ccc} m_{11} & m_{12} & m_{13} \\ m_{21} & m_{22} & m_{23} \end{array} \right) = m_{11} \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 0 & 0 \end{array} \right) + m_{21} \left( \begin{array}{ccc} 0 & 0 & 0 \\ 1 & 0 & 0 \end{array} \right) + m_{12} \left( \begin{array}{ccc} 0 & 1 & 0 \\ 0 & 0 & 0 \end{array} \right) + \ldots = \sum_{1 \leq i \leq 2} m_{i j} E_{i j}.
$$

Plus généralement, pour toute matrice $M \in \mathcal{M}_{n,p}(\mathbb{K})$ : $M = \sum_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} m_{ij} E_{ij}$.

(indices : $1\leqslant i\leqslant 2$, $1\leqslant j\leqslant 3$)

<!-- p. 2 -->

### 1.2 PRODUIT MATRICIEL

### Définition (Produit matriciel)

## L3 p. 2, lignes 101-117
Plus généralement, pour tout $X \in \mathcal{M}_{p,1}(\mathbb{K})$: $AX = \sum_{j=1}^{p} x_j C_j(A)$.

Un produit matriciel quelconque gagne enfin souvent à être effectué colonne par colonne:

$AB = (AC_1(B) \cdots AC_r(B))$.

Example $\begin{pmatrix}1 & 3 \\ 2 & 4\end{pmatrix}\begin{pmatrix}5 \\ 6\end{pmatrix}=5\begin{pmatrix}1 \\ 2\end{pmatrix}+6\begin{pmatrix}3 \\ 4\end{pmatrix}\quad et\quad\begin{pmatrix}1 & 3 \\ 2 & 4\end{pmatrix}\begin{pmatrix}5 & 1 \\ 0 & 1\end{pmatrix}=\begin{pmatrix}5.1 & 1+3 \\ 5.2 & 2+4\end{pmatrix}=\begin{pmatrix}5 & 4 \\ 10 & 6\end{pmatrix}.$

Par convention, quand une matrice contient beaucoup de zéros, on omet souvent de les noter par souci de lisibilité.

Théorème (Propriétés du produit matriciel, matrice identité)

- Associativité : Pour tous $A \in \mathcal{M}_{p,q}(\mathbb{K})$, $B \in \mathcal{M}_{q,r}(\mathbb{K})$, $C \in \mathcal{M}_{r,s}(\mathbb{K})$ : (AB) $C = A(BC)$.

- Bilinéarité : Pour tous $A, B \in \mathcal{M}_{p,q}(\mathbb{K})$, $C, D \in \mathcal{M}_{q,r}(\mathbb{K})$ et $\lambda, \mu \in \mathbb{K}$ :

$$

## L4 p. 2, lignes 25-160
Dans tout le chapitre, n et p désignent des éléments de IN, et IK désigne IR ou C.

### I Matrices

### 1 Définitions

Définition 1

On appelle matrice à $n$ lignes et $p$ colonnes à coefficients dans $\mathbb{K}$, toute famille $A = (a_{i,j})_{(i,j)\in[[1,n]]\times[[1,p]]}$ d'éléments de $\mathbb{K}$ indexée par $[1,n]\times[[1,p]]$. Une telle matrice $A$ est dite de taille $(n,p)$.

Remarque Une matrice $A = (a_{i,j})_{(i,j)\in [[1,n]]\times [[1,p]]}$, ou encore $A = (a_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$, peut

être visualisée sous la forme d'un tableau à n lignes et p colonnes, le coefficient $a_{i,j}$ étant celui situé à la ligne i et à la colonne j, et appelé coefficient d'indice $(i,j)$ :

$$
A = \left( \begin{array}{cccccc} a_{1, 1} & a_{1, 2} & \ldots & a_{1, j} & \ldots & a_{1, p} \\ a_{2, 1} & a_{2, 2} & \ldots & a_{2, j} & \ldots & a_{2, p} \\ \vdots & \vdots & & \vdots & & \vdots \\ a_{i, 1} & a_{i, 2} & \ldots & a_{i, j} & \ldots & a_{i, p} \\ \vdots & \vdots & & \vdots & & \vdots \\ a_{n, 1} & a_{n, 2} & \ldots & a_{n, j} & \ldots & a_{n, p} \end{array} \right).
$$

Le coefficient d'indice $(i,j)$ d'une matrice A pourra être noté $[A]_{i,j}$.

### Notations, terminologie

- On note $\mathcal{M}_{n,p}(\mathbb{K})$ l'ensemble des matrices de taille $(n,p)$ à coefficients dans $\mathbb{K}$.

- On appelle matrice ligne toute matrice à une seule ligne, i.e. tout élément de $\mathcal{M}_{1,p}(\mathbb{K})$, et matrice colonne toute matrice à une seule colonne, i.e. tout élément de $\mathcal{M}_{n,1}(\mathbb{K})$.

- On appelle matrice carrée toute matrice ayant autant de lignes que de colonnes; on note $\mathcal{M}_{n}(\mathbb{IK})$ l'ensemble des matrices carrées de taille $n$ à coefficients dans $\mathbb{IK}$.

<!-- p. 3 -->
Remarque Si n = 0 ou p = 0, alors une matrice de taille $(n, p)$ ne contient aucun coefficient, elle est vide. Dans la suite du chapitre, on prendra n et p non nuls.

Définition 2

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. Pour $(i,j) \in [[1,n]] \times [[1,p]]$ :

- on appelle $i$ -ème ligne de $A$ l'élément $\left( \begin{array}{ccc}a_{i,1} & \cdots & a_{i,p} \end{array} \right)$ de $\mathcal{M}_{1,p}(\mathbb{K})$ ;

- on appelle $j$ -ème colonne de $A$ l'élément $\left( \begin{array}{c}a_{1,j}\\ \vdots \\ a_{n,j} \end{array} \right)$ de $\mathcal{M}_{n,1}(\mathbb{K})$.

Ex. 1. La matrice $A = \left( \begin{array}{cccc}0 & 1 & -1 & 4\\ 2 & 2 & 6 & 8\\ 3 & 6 & 11 & 12 \end{array} \right)$ appartient à $\mathcal{M}_{3,4}(\mathbb{R})$. Sa première ligne et sa troisième colonne sont respectivement $\left( \begin{array}{cccc}0 & 1 & -1 & 4 \end{array} \right)\in \mathcal{M}_{1,4}(\mathbb{R})$ et $\left( \begin{array}{c} - 1\\ 6\\ 11 \end{array} \right)\in \mathcal{M}_{3,1}(\mathbb{R})$.

Définition 3

Pour $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on appelle matrice extraite de $A$, ou sous-matrice de $A$, toute matrice obtenue en supprimant certaines lignes et certaines colonnes de $A$.

$\sqrt{\textbf{Ex. 2. La matrice}} \left( \begin{array}{cc} 1 & 3 \\ 4 & 6 \\ 10 & 12 \end{array} \right)$ est la matrice extraite de $\left( \begin{array}{ccc} \boxed{1} & 2 & \boxed{3} \\ \boxed{4} & 5 & \boxed{6} \\ 7 & 8 & 9 \\ \boxed{10} & 11 & \boxed{12} \end{array} \right)$ obtenue en

supprimant la ligne 3 et la colonne 2.

Remarque Par abus de notation, une sous-matrice de $A$ est parfois vue comme une sous-famille de $A$, de la forme $(a_{i,j})_{(i,j)\in I\times J}$, avec $I\subset[[1,n]]$ et $J\subset[[1,p]]$ non vides. Ainsi, l'exemple précédent a considéré la sous-matrice $(a_{i,j})_{(i,j)\in\{1,2,4\}\times\{1,3\}}$.

### 2 Addition, multiplication par un scalaire

Définition 4

Soit $A = (a_{i,j})_{(i,j)\in [[1,n]]\times [[1,p]}$ et $B = (b_{i,j})_{(i,j)\in [[1,n]]\times [[1,p]}$ deux matrices de $\mathcal{M}_{n,p}(\mathbb{K})$, et $\lambda \in \mathbb{K}$. On note $A + B$ et $\lambda A$ les matrices de taille $(n,p)$ dont les coefficients d'indice $(i,j)$ valent respectivement $a_{i,j} + b_{i,j}$ et $\lambda a_{i,j}$.

### Remarques

- L'addition des matrices est une loi de composition interne qui munit $\mathcal{M}_{n,p}(\mathbb{IK})$ d'une structure de groupe commutatif :

\* l'associativité et la commutativité viennent des même propriétés de l'addition sur $\mathbb{K}$ ;

<!-- p. 4 -->
### Chapitre 19. Calcul matriciel

\* l'élément neutre pour l'addition est la matrice nulle, i.e. la matrice dont tous les coefficients sont nuls; cette matrice sera simplement notée 0 dans la suite, voire $0_{\mathcal{M}_{n,p}(\mathbb{K})}$ si l'on souhaite préciser sa taille;

\* l'opposé d'une matrice $A$, noté $-A$, est la matrice dont le coefficient d'indice $(i,j)$ vaut $-a_{i,j}$ ; avec la définition ci-dessus de la multiplication d'une matrice par un scalaire, on constate qu'il s'agit également de la matrice $(-1)A$.

Étant donné $A_{1},\ldots,A_{\ell}$ dans $\mathcal{M}_{n,p}(\mathbb{K})$ et $\lambda_{1},\ldots,\lambda_{\ell}$ des scalaires, on pourra considérer la matrice $A=\sum_{k=1}^{\ell}\lambda_{k}A_{k}$ ; on dit que $A$ est combinaison linéaire des matrices $A_{1},\ldots,A_{\ell}$.

### Matrices élémentaires

Pour alléger les écritures, on utilise dans la suite le symbole de Krone-
cker $\delta_{i,j}=\left\{\begin{array}{ll}1 & \text{si } i=j \\ 0 & \text{sinon.}\end{array}\right.$

### Définition 5

On se place dans $\mathcal{M}_{n,p}(\mathbb{K})$. Pour $(i,j) \in [1,n] \times [1,p]$, on note $E_{i,j}$ la matrice dont le coefficient d'indice $(k,\ell)$ vaut $\delta_{i,k}\delta_{j,\ell}$, autrement dit la matrice dont tous les coefficients sont nuls sauf celui d'indice $(i,j)$ qui vaut 1. Une telle matrice est appelée matrice élémentaire.

$$
E_{i, j} = \left( \begin{array}{cccccccc} & & & 0 & & \\ & (0) & & \vdots & (0) \\ & & & 0 & & \\ 0 & \dots & \dots & 0 & 1 & 0 & \dots & 0 \\ & & & 0 & & \\ & (0) & & \vdots & (0) \\ & & & 0 & & \\ & & \uparrow_{\text { colonne } j} \end{array} \right) \longleftarrow \text { ligne } i
$$

Ex. 3. Dans $\mathcal{M}_{2}(\mathbb{IK})$, il y a quatre matrices élémentaires :

$$
E_{1, 1} = \left( \begin{array}{cc} 1 & 0 \\ 0 & 0 \end{array} \right); E_{2, 1} = \left( \begin{array}{cc} 0 & 0 \\ 1 & 0 \end{array} \right); E_{1, 2} = \left( \begin{array}{cc} 0 & 1 \\ 0 & 0 \end{array} \right) \quad \text {et} \quad E_{2, 2} = \left( \begin{array}{cc} 0 & 0 \\ 0 & 1 \end{array} \right).
$$

Ex. 4. Dans $\mathcal{M}_{3,1}(\mathbb{I}\mathsf{K})$, il y a trois matrices élémentaires :

$$
E_{1, 1} = \left( \begin{array}{l} 1 \\ 0 \\ 0 \end{array} \right); \quad E_{2, 1} = \left( \begin{array}{l} 0 \\ 1 \\ 0 \end{array} \right) \qquad \text { et } \qquad E_{3, 1} = \left( \begin{array}{l} 0 \\ 0 \\ 1 \end{array} \right).
$$

Ex. 5. Dans $\mathcal{M}_{1,3}(\mathbb{K})$, il y a trois matrices élémentaires :

$$
E_{1, 1} = \left( \begin{array}{l l l} 1 & 0 & 0 \end{array} \right); \quad E_{1, 2} = \left( \begin{array}{l l l} 0 & 1 & 0 \end{array} \right) \quad \text {et} \quad E_{1, 3} = \left( \begin{array}{l l l} 0 & 0 & 1 \end{array} \right).
$$

Ex. 6. Pour $n \in \mathbb{N}^*$, on a $\sum_{k=1}^{n} E_{k,k}^{(n,n)} = \begin{pmatrix} 1 & & (0) \\ & \ddots & \\ (0) & & 1 \end{pmatrix}$ ; c'est la matrice carrée de taille $n$ dont les coefficients diagonaux valent 1, et les autres 0. On l'appelle matrice identité de taille $n$ et on la note $I_n$.

<!-- p. 5 -->
Remarque La notation $E_{i,j}$ nécessite qu'il n'y ait pas d'ambiguïté quant à la taille des matrices considérées. En cas de risque de confusion, on notera $E_{i,j}^{(n,p)}$ la matrice élémentaire d'indice $(i,j)$ dans $\mathcal{M}_{n,p}(\mathbb{K})$.

Le résultat suivant est immédiat.

Proposition 1

Toute matrice $A = (a_{i,j})_{(i,j) \in [[1,n]] \times [[1,p]]}$ s'écrit comme combinaison linéaire des matrices élémentaires. Plus explicitement :

$$
A = \sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}a_{i,j}E_{i,j}.
$$

### 3 Produit matriciel

Définition 6 (Produit matriciel)

Étant donné $A = (a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B = (b_{i,j})_{\substack{1 \leqslant i \leqslant p \\ 1 \leqslant j \leqslant q}} \in \mathcal{M}_{p,q}(\mathbb{K})$, on appelle produit AB l'élément de $\mathcal{M}_{n,q}(\mathbb{K})$ dont le coefficient d'indice $(i,j)$ vaut :

## L4 p. 14, lignes 650-683
Remarque Dans certains cas, il peut s'avérer plus efficace de ne pas suivre scrupuleusement la méthode du pivot de Gauss lors de la résolution d'un système linéaire, en raisonnant éventuellement par analyse-synthèse. C'est le cas dans l'exercice 19.1 de la page 732.

### III Anneau des matrices carrées

### 1 Structure d'anneau non commutatif

L'addition des matrices est une loi de composition interne sur $\mathcal{M}_{n,p}(\mathbb{K})$, donc $a$ fortiori sur $\mathcal{M}_n(\mathbb{K})$. D'autre part, si $A$ et $B$ appartiennent à $\mathcal{M}_n(\mathbb{K})$, alors leur produit $AB$ également. Ainsi, le produit matriciel, noté $\times$ dans ce qui suit, est une seconde loi de composition interne sur $\mathcal{M}_n(\mathbb{K})$.

### Définition 11

Dans $\mathcal{M}_{n}(\mathbb{K})$, on appelle matrice identité, et l'on note $I_{n}$, la matrice :

$$
I_{n} = \left( \begin{array}{ccc} 1 & & (0) \\ & \ddots & \\ (0) & & 1 \end{array} \right).
$$

<!-- p. 15 -->
Proposition 13

$(\mathcal{M}_{n}(\mathbb{I}\mathsf{K}), +, \times)$ est un anneau.

Démonstration page 728

### Remarques

- On a donc $I_{n} = (\delta_{i,j})_{1 \leqslant i,j \leqslant n}$, ou encore $I_{n} = \sum_{k=1}^{n} E_{k,k}^{(n,n)}$.

- On a : $\forall M \in \mathcal{M}_n(\mathbb{IK})$ $M I_n = I_n M = M$. Ainsi, la matrice $I_n$ est l'élément neutre de $\mathcal{M}_n(\mathbb{IK})$ pour le produit matriciel.

### Remarques

- L'application $\mathcal{M}_1(\mathbb{K}) \longrightarrow \mathbb{K}$ est un isomorphisme d'anneaux. Dans la pratique, on identifie $\mathcal{M}_1(\mathbb{K})$ à $\mathbb{K}$.

- Pour $n \geqslant 2$, $(\mathcal{M}_n(\mathbb{K}), +, \times)$ est un anneau non commutatif, comme le prouve l'exemple suivant: $E_{1,2}E_{2,2} = E_{1,2}$ alors que $E_{2,2}E_{1,2} = 0$.

## L5 p. 2, lignes 25-162
Dans tout le chapitre, n et p désignent des éléments de IN, et IK désigne IR ou C.

### I Matrices

### 1 Définitions

Définition 1

On appelle matrice à $n$ lignes et $p$ colonnes à coefficients dans $\mathbb{K}$, toute famille $A = (a_{i,j})_{(i,j)\in[[1,n]]\times[[1,p]]}$ d'éléments de $\mathbb{K}$ indexée par $[1,n]\times[[1,p]]$. Une telle matrice $A$ est dite de taille $(n,p)$.

Remarque Une matrice $A = (a_{i,j})_{(i,j) \in [1,n] \times [1,p]}$, ou encore $A = (a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}}$, peut

être visualisée sous la forme d'un tableau à n lignes et p colonnes, le coefficient $a_{i,j}$ étant celui situé à la ligne i et à la colonne j, et appelé coefficient d'indice $(i,j)$ :

$$
A = \left( \begin{array}{cccccc} a_{1, 1} & a_{1, 2} & \ldots & a_{1, j} & \ldots & a_{1, p} \\ a_{2, 1} & a_{2, 2} & \ldots & a_{2, j} & \ldots & a_{2, p} \\ \vdots & \vdots & & \vdots & & \vdots \\ a_{i, 1} & a_{i, 2} & \ldots & a_{i, j} & \ldots & a_{i, p} \\ \vdots & \vdots & & \vdots & & \vdots \\ a_{n, 1} & a_{n, 2} & \ldots & a_{n, j} & \ldots & a_{n, p} \end{array} \right).
$$

Le coefficient d'indice $(i,j)$ d'une matrice A pourra être noté $[A]_{i,j}$.

### Notations, terminologie

- On note $\mathcal{M}_{n,p}(\mathbb{K})$ l'ensemble des matrices de taille $(n,p)$ à coefficients dans $\mathbb{K}$.

- On appelle matrice ligne toute matrice à une seule ligne, i.e. tout élément de $\mathcal{M}_{1,p}(\mathbb{K})$, et matrice colonne toute matrice à une seule colonne, i.e. tout élément de $\mathcal{M}_{n,1}(\mathbb{K})$.

- On appelle matrice carrée toute matrice ayant autant de lignes que de colonnes; on note $\mathcal{M}_{n}(\mathbb{IK})$ l'ensemble des matrices carrées de taille $n$ à coefficients dans $\mathbb{IK}$.

<!-- p. 3 -->
Remarque Si n = 0 ou p = 0, alors une matrice de taille $(n, p)$ ne contient aucun coefficient, elle est vide. Dans la suite du chapitre, on prendra n et p non nuls.

Définition 2

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. Pour $(i,j) \in [[1,n]] \times [[1,p]]$ :

- on appelle $i$ -ème ligne de $A$ l'élément $\left( \begin{array}{ccc}a_{i,1} & \cdots & a_{i,p} \end{array} \right)$ de $\mathcal{M}_{1,p}(\mathbb{K})$ ;

- on appelle $j$ -ème colonne de $A$ l'élément $\left( \begin{array}{c}a_{1,j}\\ \vdots \\ a_{n,j} \end{array} \right)$ de $\mathcal{M}_{n,1}(\mathbb{K})$.

Ex. 1. La matrice $A = \left( \begin{array}{cccc}0 & 1 & -1 & 4\\ 2 & 2 & 6 & 8\\ 3 & 6 & 11 & 12 \end{array} \right)$ appartient à $\mathcal{M}_{3,4}(\mathbb{R})$. Sa première ligne et sa troisième colonne sont respectivement $\left( \begin{array}{cccc}0 & 1 & -1 & 4 \end{array} \right)\in \mathcal{M}_{1,4}(\mathbb{R})$ et $\left( \begin{array}{c} - 1\\ 6\\ 11 \end{array} \right)\in \mathcal{M}_{3,1}(\mathbb{R})$.

Définition 3

Pour $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on appelle matrice extraite de $A$, ou sous-matrice de $A$, toute matrice obtenue en supprimant certaines lignes et certaines colonnes de $A$.

Ex. 2. La matrice $\left(\begin{array}{cc}1 & 3 \\ 4 & 6 \\ 10 & 12\end{array}\right)$ est la matrice extraite de $\left(\begin{array}{ccc} \framebox{1} & 2 & \framebox{3} \\ \framebox{4} & 5 & \framebox{6} \\ 7 & 8 & 9 \\ \framebox{10} & 11 & \framebox{12}\end{array}\right)$ obtenue en

supprimant la ligne 3 et la colonne 2.

Remarque Par abus de notation, une sous-matrice de $A$ est parfois vue comme une sous-famille de $A$, de la forme $(a_{i,j})_{(i,j)\in I\times J}$, avec $I\subset[[1,n]]$ et $J\subset[[1,p]]$ non vides. Ainsi, l'exemple précédent a considéré la sous-matrice $(a_{i,j})_{(i,j)\in\{1,2,4\}\times\{1,3\}}$.

### 2 Addition, multiplication par un scalaire

Soit $A = (a_{i,j})_{(i,j) \in [1,n] \times [1,p]}$ et $B = (b_{i,j})_{(i,j) \in [1,n] \times [1,p]}$ deux matrices de $\mathcal{M}_{n,p}(\mathbb{K})$, et $\lambda \in \mathbb{K}$. On note $A + B$ et $\lambda A$ les matrices de taille $(n,p)$ dont les coefficients d'indice $(i,j)$ valent respectivement $a_{i,j} + b_{i,j}$ et $\lambda a_{i,j}$.

Remarque On vérifie facilement que l'addition des matrices est :

- associative, ce qui signifie que l'on a $(A + B) + C = A + (B + C)$, pour tout $(A, B, C) \in \mathcal{M}_{n,p}(\mathbb{K})^3$ ; on note alors simplement $A + B + C$.

- commutative, ce qui signifie que, pour $(A,B)\in\mathcal{M}_{n,p}(\mathbb{K})^{2}$, on a $A+B=B+A$.

<!-- p. 4 -->

Ex. 3. Dans $\mathcal{M}_{n,p}(\mathbb{K})$, la matrice dont tous les coefficients sont nuls, appelée matrice nulle et notée 0 dans la suite (ou $0_{\mathcal{M}_{n,p}(\mathbb{K})}$ si l'on souhaite préciser sa taille), vérifie :

$$
\forall A \in \mathcal {M}_{n, p} (\mathbb {K}) \quad A + 0 = 0 + A = A.
$$

Ex. 4. La matrice $(-1)A$, notée $-A$, est celle dont le coefficient d'indice $(i,j)$ vaut $-a_{i,j}$.

Remarque Étant donné $A_{1},\ldots,A_{\ell}$ dans $\mathcal{M}_{n,p}(\mathbb{K})$ et $\lambda_{1},\ldots,\lambda_{\ell}$ des scalaires, on pourra considérer la matrice $A=\sum_{k=1}^{\ell}\lambda_{k}A_{k}$ ; on dit que A est combinaison linéaire des matrices $A_{1},\ldots,A_{\ell}$.

### Matrices élémentaires

Pour alléger les écritures, on utilise dans la suite le symbole de Krone-
cker $\delta_{i,j}=\left\{\begin{array}{ll}1 & \text{si } i=j \\ 0 & \text{sinon.}\end{array}\right.$

Définition 5

On se place dans $\mathcal{M}_{n,p}(\mathbb{K})$. Pour $(i,j) \in [[1,n]] \times [[1,p]]$, on note $E_{i,j}$ la matrice dont le coefficient d'indice $(k,\ell)$ vaut $\delta_{i,k}\delta_{j,\ell}$, autrement dit la matrice dont tous les coefficients sont nuls sauf celui d'indice $(i,j)$, qui vaut 1. Une telle matrice est appelée matrice élémentaire.

$$
E_{i, j} = \left( \begin{array}{cccccccc} & & & 0 & & \\ & (0) & & \vdots & (0) \\ & & & 0 & & \\ 0 & \dots & \dots & 0 & 1 & 0 & \dots & 0 \\ & & & 0 & & \\ & (0) & & \vdots & (0) \\ & & & 0 & & \\ & & \uparrow_{\text {colonne} j} \end{array} \right) \longleftarrow \text {ligne} i
$$

Ex. 5. Dans $\mathcal{M}_{2}(\mathbb{IK})$, il y a quatre matrices élémentaires :

$$
E_{1, 1} = \left( \begin{array}{cc} 1 & 0 \\ 0 & 0 \end{array} \right); E_{2, 1} = \left( \begin{array}{cc} 0 & 0 \\ 1 & 0 \end{array} \right); E_{1, 2} = \left( \begin{array}{cc} 0 & 1 \\ 0 & 0 \end{array} \right) \quad \text {et} \quad E_{2, 2} = \left( \begin{array}{cc} 0 & 0 \\ 0 & 1 \end{array} \right).
$$

Ex. 6. Dans $\mathcal{M}_{3,1}(\mathbb{I}\mathsf{K})$, il y a trois matrices élémentaires :

$$
E_{1, 1} = \left( \begin{array}{c} 1 \\ 0 \\ 0 \end{array} \right) ; \quad E_{2, 1} = \left( \begin{array}{c} 0 \\ 1 \\ 0 \end{array} \right) \qquad \text { et } \qquad E_{3, 1} = \left( \begin{array}{c} 0 \\ 0 \\ 1 \end{array} \right).
$$

Ex. 7. Dans $\mathcal{M}_{1,3}(\mathbb{IK})$, il y a trois matrices élémentaires :

$$
E_{1, 1} = \left( \begin{array}{l l l} 1 & 0 & 0 \end{array} \right); \quad E_{1, 2} = \left( \begin{array}{l l l} 0 & 1 & 0 \end{array} \right) \quad \text {et} \quad E_{1, 3} = \left( \begin{array}{l l l} 0 & 0 & 1 \end{array} \right).
$$

Ex. 8. Dans $\mathcal{M}_n(\mathbb{K})$, on a $\sum_{k=1}^{n} E_{k,k} = \begin{pmatrix} 1 & & (0) \\ & \ddots & \\ (0) & & 1 \end{pmatrix}$ ; c'est la matrice carrée de taille $n$ dont les coefficients diagonaux valent 1, et les autres 0. On l'appelle matrice identité de taille $n$ et on la note $I_n$.

<!-- p. 5 -->
Remarque La notation $E_{i,j}$ nécessite qu'il n'y ait pas d'ambiguïté quant à la taille des matrices considérées. En cas de risque de confusion, on notera $E_{i,j}^{(n,p)}$ la matrice élémentaire d'indice $(i,j)$ dans $\mathcal{M}_{n,p}(\mathbb{K})$.

Le résultat suivant est immédiat.

Proposition 1

Toute matrice $A = (a_{i,j})_{(i,j) \in [[1,n]] \times [[1,p]]}$ s'écrit comme combinaison linéaire des matrices élémentaires. Plus explicitement :

$$
A = \sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}a_{i,j}E_{i,j}.
$$

### 3 Produit matriciel

Définition 6 (Produit matriciel)

Étant donné $A = (a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B = (b_{i,j})_{\substack{1 \leqslant i \leqslant p \\ 1 \leqslant j \leqslant q}} \in \mathcal{M}_{p,q}(\mathbb{K})$, on appelle produit AB l'élément de $\mathcal{M}_{n,q}(\mathbb{K})$ dont le coefficient d'indice $(i,j)$ vaut :

## L5 p. 14, lignes 656-683
\* Il s'agit désormais de résoudre le système ( $\hat{\mathcal{S}}$ ): pour ce faire, on peut itérer le processus précédent.

Remarque Dans certains cas, il peut se révéler plus efficace de ne pas suivre scrupuleusement la méthode du pivot de Gauss lors de la résolution d'un système linéaire, en raisonnant éventuellement par analyse-synthèse. C'est le cas dans l'exercice 19.1 de la page 694.

### III Ensemble des matrices carrées

### 1 Généralités

Définition 11

Dans $\mathcal{M}_{n}(\mathbb{K})$, on appelle matrice identité, et l'on note $I_{n}$, la matrice :

$$
I_{n} = \left( \begin{array}{ccc} 1 & & (0) \\ & \ddots & \\ (0) & & 1 \end{array} \right).
$$

<!-- p. 15 -->
### Remarques

- On a donc $I_{n} = (\delta_{i,j})_{1 \leqslant i,j \leqslant n}$, ou encore $I_{n} = \sum_{k=1}^{n} E_{k,k}^{(n,n)}$.

- On a : $\forall M \in \mathcal{M}_n(\mathbb{IK}) \quad M I_n = I_n M = M$. On dit que la matrice $I_n$ est élément neutre de $\mathcal{M}_n(\mathbb{IK})$ pour le produit matriciel.

- L'application $\mathcal{M}_1(\mathbb{IK}) \longrightarrow \mathbb{IK}$ est une bijection. Dans la pratique, on identi- $(a) \longmapsto a$ fie $\mathcal{M}_1(\mathbb{IK})$ à $\mathbb{IK}$.

- Pour $n \geqslant 2$, le produit matriciel est non commutatif sur $\mathcal{M}_n(\mathbb{K})$. Par exemple, on a $E_{1,2}E_{2,2} = E_{1,2}$ alors que $E_{2,2}E_{1,2} = 0$.

Puissances d'une matrice Pour $A \in \mathcal{M}_{n}(\mathbb{K})$ et $k \in \mathbb{N}$, la puissance $k$ -ième de $A$, notée $A^{k}$, est la matrice :
