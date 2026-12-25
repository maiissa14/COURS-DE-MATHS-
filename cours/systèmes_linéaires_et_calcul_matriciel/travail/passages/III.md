# Dossier de la partie III

## Plan

I. Matrices et combinaisons linéaires
II. Produit matriciel et transposition
III. Opérations élémentaires et systèmes linéaires
  A. Opérations élémentaires
    1. Opérations sur les lignes et sur les colonnes
    2. Matrices d'opérations élémentaires
    3. Traduction par un produit matriciel
  B. Systèmes linéaires
    1. Équations, systèmes, solutions
    2. Systèmes compatibles, systèmes homogènes
    3. Écriture matricielle
  C. Ensemble des solutions
    1. Structure de l'ensemble des solutions
    2. Écriture des solutions avec Vect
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
| D3 | III, IV, VII | R87, R84, R125 | une dilatation a toujours un coefficient non nul ; une transvection et un échange ont toujours i différent de j |
| D4 | III, VII | R91 | multiplier à droite par la matrice de transvection d'indice (i,j) fait C_j reçoit C_j plus lambda C_i : l'ordre des indices s'inverse par rapport aux lignes |
| D5 | III | R107 | compatible : au moins une solution ; incompatible : aucune solution |
| D10 | III, IV | R117, R116 | un n-uplet et la matrice colonne de mêmes coefficients sont identifiés |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| calcul-matriciel-4-p6-5.jpg | droite Vect(u) passant par l'origine du plan, vecteur u | R121 |
| calcul-matriciel-4-p6-6.jpg | plans Vect(u,v) et Vect(v,w) sécants, vecteurs u, v, w | R121 |
| calcul-matriciel-4-p13-1.jpg | matrice de permutation, lignes i et j échangées | R92 |
| calcul-matriciel-4-p13-2.jpg | matrice de dilatation, lambda en position (i,i) | R93 |
| calcul-matriciel-4-p13-3.jpg | matrice de transvection, lambda en position (i,j) | R94 |
| calcul-matriciel-et-systeme-lineaire-p10-2.jpg | forme d'une matrice de dilatation | R88 |
| calcul-matriciel-et-systeme-lineaire-p10-3.jpg | forme d'une matrice de permutation | R88 |
| calcul-matriciel-et-systeme-lineaires-p10-2.jpg | forme d'une matrice de transvection | R88 |
| calcul-matriciel-et-systeme-lineaires-p10-3.jpg | forme d'une matrice de dilatation | R88 |
| calcul-matriciel-et-systeme-lineaires-p10-4.jpg | forme d'une matrice de permutation | R88 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-527 | K désigne R ou C ; n et p sont des entiers non nuls |
| L2:l1-1208 | K désigne un corps, par exemple R ou C |
| L3:l1-838 | K désigne R ou C ; n, p, q, r, s sont des entiers non nuls |
| L3:l356-383 | le plan est muni d'un repère orthonormal |
| L4:l27-1423 | K désigne R ou C ; n et p sont des entiers non nuls |
| L4:l383-478 | A est une matrice de taille (n,p), de lignes L1 à Ln et de colonnes C1 à Cp |
| L5:l27-1472 | K désigne R ou C ; n et p sont des entiers non nuls |
| L5:l391-484 | A est une matrice de taille (n,p), de lignes L1 à Ln et de colonnes C1 à Cp |
| L6:l1-521 | K désigne R ou C ; (S) est un système de n équations linéaires à p inconnues |
| L7:l1-598 | les coefficients et les inconnues sont réels |

## Énoncés des autres parties (pour les renvois)

R27 Règles de calcul de l'addition et du produit par un scalaire
R31 Stabilité par combinaison linéaire
R39 Décomposition d'une matrice sur les matrices élémentaires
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

## Erreurs des sources déjà repérées

ERREUR | R118 | - | L4 p.12 | sous-espace affine dirigé par H | dirigé par l'ensemble des solutions du système homogène associé | proposition 11

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R84 | Opérations élémentaires sur les lignes d'une matrice | définition | L2:l648-654,L3:l672,L4:l381-393,L5:l389-401 | III.A.1 | mixte |
| R85 | Opérations élémentaires sur les colonnes d'une matrice | définition | L3:l672,L4:l395-405,L5:l403-413 | III.A.1 | mixte |
| R86 | Matrices équivalentes par lignes, par colonnes, notations | définition | L1:l486,L2:l709-711,L3:l711 | III.A.1 | mixte |
| R87 | Matrices de transvection, de dilatation, de permutation | définition | L1:l100-106,L2:l656-674,L4:l410-433,L5:l418-441 | III.A.2 | mixte |
| R88 | Forme des trois matrices d'opérations élémentaires | figure | L3:l678,L3:l684,L3:l694,L4:l436-452,L5:l444-458 | III.A.2 | mixte |
| R89 | Opérations sur les lignes : produit à gauche | proposition + preuve | L1:l108-116,L2:l679-685,L4:l454-466,L5:l460-472,L4:l1225-1256,L5:l1275-1306 | III.A.3 | mixte |
| R90 | Trois produits par des matrices d'opérations | exemple | L2:l687-704 | III.A.3 | garder L2 |
| R91 | Opérations sur les colonnes : produit à droite | proposition + preuve | L1:l118,L4:l468-476,L5:l474-482,L4:l478,L5:l484 | III.A.3 | mixte |
| R92 | Matrice d'un échange de lignes ou de colonnes | exemple | L3:l674-676,l680 | III.A.3 | garder L3 |
| R93 | Matrice d'une dilatation de ligne ou de colonne | exemple | L3:l682,l686-688 | III.A.3 | garder L3 |
| R94 | Matrice d'une transvection de lignes ou de colonnes | exemple | L3:l690-692,l696 | III.A.3 | garder L3 |
| R95 | Lignes à gauche, colonnes à droite | remarque | L3:l698-701 | III.A.3 | garder L3 |
| R96 | Équation linéaire | définition | L7:l228-238 | III.B.1 | garder L7 |
| R97 | Équation linéaire d'une droite et équations non linéaires | exemple | L7:l15-28 | III.B.1 | garder L7 |
| R98 | Équations implicites et explicites | remarque | L7:l240-244 | III.B.1 | garder L7 |
| R99 | Équations linéaires rationnelles ou complexes | remarque | L7:l247 | III.B.1 | garder L7 |
| R100 | Système linéaire, coefficients, inconnues, second membre | définition | L3:l282-288,L4:l485-497,L5:l491-503,L6:l8-22,L7:l249-255,L7:l265-273 | III.B.1 | mixte |
| R101 | Rôle des deux indices d'un coefficient | remarque | L6:l24,L7:l265-273 | III.B.1 | mixte |
| R102 | Écriture d'un système avec une somme | remarque | L4:l507-510,L5:l513-516 | III.B.1 | mixte |
| R103 | Système de 2 équations à 3 inconnues | exemple | L7:l257-262 | III.B.1 | garder L7 |
| R104 | Lecture des coefficients d'un système | exemple | L7:l275 | III.B.1 | garder L7 |
| R105 | Solution d'un système, résoudre un système | définition | L4:l499,L5:l505,L6:l28,L7:l277-279,L7:l297 | III.B.1 | mixte |
| R106 | Liste solution et liste non solution | exemple | L7:l281-295 | III.B.1 | garder L7 |
| R107 | Système compatible, système incompatible | définition | L3:l293-299,L4:l501,L5:l507,L6:l30,L6:l32,L7:l308-314 | III.B.2 | mixte |
| R108 | Système incompatible de deux équations | exemple | L3:l305 | III.B.2 | garder L3 |
| R109 | Système homogène | définition | L3:l282-288,L4:l503,L5:l509,L6:l26,L7:l318 | III.B.2 | mixte |
| R110 | Système homogène associé | définition | L4:l505,L5:l511,L6:l26 | III.B.2 | mixte |
| R111 | Un système homogène est toujours compatible | propriété | L4:l503,L5:l509,L6:l34,L7:l318 | III.B.2 | mixte |
| R112 | Écriture matricielle d'un système | définition | L1:l84-95,L2:l601-616,L3:l282-288,L4:l515-527,L5:l521-533 | III.B.3 | mixte |
| R113 | Écriture matricielle d'un système 3x3 | exemple | L3:l276-279 | III.B.3 | garder L3 |
| R114 | Compatible si et seulement si B est combinaison linéaire des colonnes | propriété | L1:l98,L4:l530-534,L5:l536-540 | III.B.3 | mixte |
| R115 | Linéarité de l'application qui à X associe AX | propriété | L3:l290 | III.C.1 | garder L3 |
| R116 | Structure de l'ensemble des solutions du système homogène | proposition | L6:l142-148 | III.C.1 | garder L6 |
| R117 | Structure de l'ensemble des solutions d'un système compatible | proposition + preuve | L3:l293-299,L4:l538-549,L5:l544-555,L6:l150-156,L3:l301-303,L4:l552-555,L5:l558-567 | III.C.1 | mixte ; à compléter : dans L4 et L5, X et la solution particulière ont p lignes, pas n |
| R118 | Sous-espace affine des solutions | remarque | L4:l562 | III.C.1 | garder L4 ; à compléter : la direction est l'ensemble des solutions du système homogène associé, pas H |
| R119 | Ensemble des combinaisons linéaires, notation Vect | définition | L3:l307 | III.C.2 | garder L3 |
| R120 | Ensembles de R2 et R3 écrits avec Vect | exemple | L3:l309-336 | III.C.2 | garder L3 |
| R121 | Interprétation géométrique des Vect : droites et plans | remarque | L3:l354,L3:l360,L3:l358,l362 | III.C.2 | garder L3 |
| R122 | Écrire l'ensemble des solutions avec Vect | méthode | L3:l339 | III.C.2 | garder L3 |
| R123 | Système de 2 équations à 3 inconnues résolu avec Vect | exemple | L3:l341-351 | III.C.2 | garder L3 |

# Extraits des sources

## L1 p. 2, lignes 76-126
Attention! même lorsque ces produits sont définis, on n'a pas en général que $A \times B = B \times A$.

Définition : Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on définit, la :

- transposée de $A$, notée $A^T \in \mathcal{M}_{p,n}(\mathbb{K})$ par $\forall (i,j) \in [1,p] \times [1,n]$, $(A^T)_{i,j} = a_{j,i}$.

### Matrices et systèmes d'équations linéaires

Proposition 12.4.— Écriture matricielle des systèmes d’équations linéaires —. Considérons le système de n équations linéaires à p inconnues (S) ci-dessous. On note $A = (a_{i,j}) \in \mathcal{M}_{n,p}(\mathbb{K})$ la matrice des coefficients et $B = (b_i) \in \mathcal{M}_{n,1}(\mathbb{K})$ la matrice colonne second membre. On a alors l’écriture matricielle :

$$
a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, p} x_{p} = b_{1}
$$

(S)

$\left\{\begin{array}{l} a_{1,1}x_1+a_{1,2}x_2+\cdots+a_{1,p}x_p=b_1\\ a_{2,1}x_1+a_{2,2}x_2+\cdots+a_{2,p}x_p=b_2\\ \vdots \end{array}\right. \iff A\times X=B$

$$
a_{n, 1} x_{1} + a_{n, 2} x_{2} + \dots + a_{n, p} x_{p} = b_{n}
$$

Remarque : le système (S) AX = B est compatible si et seulement si la matrice colonne B est combinaison linéaire des colonnes de A.

Définition : Soit $(i,j) \in [1,n]^{2}$, $\lambda \in \mathbb{K}$. On définit les matrices d'opérations élémentaires.

- La matrice de dilatation $D_{i}^{n}(\lambda)$ s'obtient en multipliant la i-ième ligne de $I_{n}$ par $\lambda$.

- La matrice de permutation $P_{i,j}^{n}$ s'obtient en échangeant les i-ième et j-ième lignes de $I_n$.

- La matrice de transvection $T_{i,j}^{n}(\lambda)$ s'obtient en appliquant l'opération $L_i \leftarrow L_i + \lambda L_j$ à $I_n$.

Les opérations élémentaires sur les systèmes d'équations linéaires se traduisent matriciellement.

Proposition 12.5.— Étant donné une matrice A, on peut agir sur ses lignes en multipliant A à gauche par ces matrices d'opérations élémentaires. Plus précisément,

- L'opération $L_{i} \leftarrow \lambda L_{i}$ s'obtient en multipliant A à gauche par $D_{i}^{n}(\lambda)$;

- L'opération $L_{i} \leftrightarrow L_{j}$ s'obtient en multipliant A à gauche par $P_{i,j}^{n}$;

- L'opération $L_{i} \leftarrow L_{i} + \lambda L_{j}$ s'obtient en multipliant A à gauche par $T_{i,j}^{n}(\lambda)$;

Remarque : de façon analogue, on peut agir sur les colonnes de A en multipliant A à droite par les matrices d'opérations élémentaires.

<!-- p. 3 -->
### Matrices carrées

Définition : Soit $A \in \mathcal{M}_n(\mathbb{K})$. On dit que

- $A$ est scalaire, s'il existe $\lambda \in \mathbb{K}$ tel que $A = \lambda \cdot I_n$.

## L1 p. 10, lignes 478-494
<!-- p. 11 -->
$$
\left( \begin{array}{ccc} 1 & 1 & 1 \\ 4 & 1 & -2 \\ 5 & 1 & -3 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 1 & 1 \\ 0 & -3 & -6 \\ 0 & -4 & -8 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & -4 & -8 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{array} \right)
$$

Cette dernière matrice est triangulaire et possède un coefficient nul sur la diagonale : elle n'est pas inversible. Donc A n'est pas inversible.

Notation : ici $A \sim B$ signifie que $B$ s'obtient à partir de $A$ en lui appliquant un nombre fini d'opérations élémentaires sur les lignes ou sur les colonnes.

Mise en œuvre : exercice 12.7, exercice 12.9 et exercice 12.11.

### Matrices et suites numériques

### Suites géométriques de matrices colonnes

Méthode 12.7.— Comment déterminer le terme général d'une suite de matrices

## L2 p. 12, lignes 593-624
2. Soit $A(\theta) = \left( \begin{array}{cc}\cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right)$. Calculer $A(\theta)^{-1}$.

3. Calculer l'inverse des matrices: $\left( \begin{array}{ccc}1 & 3 & 0\\ 2 & 1 & -1\\ -2 & 1 & 1 \end{array} \right),\left( \begin{array}{ccc}2 & -2 & 1\\ 3 & 0 & 5\\ 1 & 1 & 2 \end{array} \right),\left( \begin{array}{cccc}1 & 0 & 1 & 0\\ 0 & 2 & -2 & 0\\ -1 & 2 & 0 & 1\\ 0 & 2 & 1 & 3 \end{array} \right),\left( \begin{array}{cccc}2 & 1 & 1 & 1\\ 1 & 0 & 0 & 1\\ 0 & 1 & -1 & 2\\ 0 & 1 & 1 & 0 \end{array} \right),\left( \begin{array}{cccc}1 & 1 & 1 & 0 \\ 0 & 1 & 2 & 0 \\ -1 & 1 & 2 & 0 \\ 0 & 0 & 0 & 2 \\ 0 & 0 & 0 & 5 \\ 3 \end{array} \right).$

### 5. Inverse d'une matrice : systèmes linéaires et matrices élémentaires

### 5.1. Matrices et systèmes linéaires

Le système linéaire

$$
\left\{ \begin{array}{r c l r c l r c l} a_{11} x_{1} & + & a_{12} x_{2} & + & \dots & + & a_{1 p} x_{p} & = & b_{1} \\ a_{21} x_{1} & + & a_{22} x_{2} & + & \dots & + & a_{2 p} x_{p} & = & b_{2} \\ & & \dots \\ a_{n 1} x_{1} & + & a_{n 2} x_{2} & + & \dots & + & a_{n p} x_{p} & = & b_{n} \end{array} \right.
$$

peut s'écrire sous forme matricielle :

$$
\underbrace {\left( \begin{array}{ccc} a_{11} & \ldots & a_{1 p} \\ a_{21} & \ldots & a_{2 p} \\ \vdots & & \vdots \\ a_{n 1} & \ldots & a_{n p} \end{array} \right)}_{A} \underbrace {\left( \begin{array}{c} x_{1} \\ x_{2} \\ \vdots \\ x_{p} \end{array} \right)}_{X} = \underbrace {\left( \begin{array}{c} b_{1} \\ b_{2} \\ \vdots \\ b_{n} \end{array} \right)}_{B}.
$$

On appelle $A \in M_{n,p}(\mathbb{K})$ la matrice des coefficients du système. $B \in M_{n,1}(\mathbb{K})$ est le vecteur du second membre. Le vecteur $X \in M_{p,1}(\mathbb{K})$ est une solution du système si et seulement si

$$
A X = B.
$$

Nous savons que :

Théorème 1.

Un système d'équations linéaires n'a soit aucune solution, soit une seule solution, soit une infinité de solutions.

## L2 p. 13, lignes 640-719
$$
\boxed {X = A^{-1} B.}
$$

La preuve est juste de vérifier que si $X = A^{-1}B$, alors $AX = A(A^{-1}B) = (AA^{-1})B = I \cdot B = B$. Réciproquement si AX = B, alors nécessairement $X = A^{-1}B$. Nous verrons bientôt que si la matrice n'est pas inversible, alors soit il n'y a pas de solution, soit une infinité.

### 5.3. Les matrices élémentaires

Pour calculer l'inverse d'une matrice A, et aussi pour résoudre des systèmes linéaires, nous avons utilisé trois opérations élémentaires sur les lignes qui sont :

1. $L_{i} \leftarrow \lambda L_{i}$ avec $\lambda \neq 0$ : on peut multiplier une ligne par un réel non nul (ou un élément de K $\setminus \{0\}$ ).

2. $L_{i} \leftarrow L_{i} + \lambda L_{j}$ avec $\lambda \in K$ (et $j \neq i$ ): on peut ajouter à la ligne $L_{i}$ un multiple d'une autre ligne $L_{j}$.

3. $L_{i} \leftrightarrow L_{j}$ : on peut échanger deux lignes.

Nous allons définir trois matrices élémentaires $E_{L_i \leftarrow \lambda L_i}$, $E_{L_i \leftarrow L_i + \lambda L_j}$, $E_{L_i \leftrightarrow L_j}$ correspondant à ces opérations. Plus précisément, le produit $E \times A$ correspondra à l'opération élémentaire sur $A$. Voici les définitions accompagnées d'exemples.

1. La matrice $E_{L_{i} \leftarrow \lambda L_{i}}$ est la matrice obtenue en multipliant par $\lambda$ la i-ème ligne de la matrice identité $I_{n}$, où $\lambda$ est un nombre réel non nul.

$$
E_{L_{2} \leftarrow 5 L_{2}} = \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 0 & 5 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right)
$$

2. La matrice $E_{L_{i} \leftarrow L_{i} + \lambda L_{j}}$ est la matrice obtenue en ajoutant $\lambda$ fois la j-ème ligne de $I_{n}$ à la i-ème ligne de $I_{n}$.

$$
E_{L_{2} \leftarrow L_{2} - 3 L_{1}} = \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ -3 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right)
$$

3. La matrice $E_{L_i \leftrightarrow L_j}$ est la matrice obtenue en permutant les $i$ -ème et $j$ -ème lignes de $I_n$.

<!-- p. 14 -->
$$
E_{L_{2} \leftrightarrow L_{4}} = E_{L_{4} \leftrightarrow L_{2}} = \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \end{array} \right)
$$

Les opérations élémentaires sur les lignes sont réversibles, ce qui entraîne l'inversibilité des matrices élémentaires.

Le résultat de la multiplication d'un matrice élémentaire E par A est la matrice obtenue en effectuant l'opération élémentaire correspondante sur A. Ainsi :

1. La matrice $E_{L_{i}\leftarrow\lambda L_{i}} \times A$ est la matrice obtenue en multipliant par $\lambda$ la i-ème ligne de A.

2. La matrice $E_{L_{i} \leftarrow L_{i} + \lambda L_{j}} \times A$ est la matrice obtenue en ajoutant $\lambda$ fois la j-ème ligne de A à la i-ème ligne de A.

3. La matrice $E_{L_{i}\leftrightarrow L_{j}} \times A$ est la matrice obtenue en permutant les i-ème et j-ème lignes de A.

### Exemple 14.

1.

$$
E_{L_{2} \leftarrow \frac {1}{3} L_{2}} \times A = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & \frac {1}{3} & 0 \\ 0 & 0 & 1 \end{array} \right) \times \left( \begin{array}{ccc} x_{1} & x_{2} & x_{3} \\ y_{1} & y_{2} & y_{3} \\ z_{1} & z_{2} & z_{3} \end{array} \right) = \left( \begin{array}{ccc} x_{1} & x_{2} & x_{3} \\ \frac {1}{3} y_{1} & \frac {1}{3} y_{2} & \frac {1}{3} y_{3} \\ z_{1} & z_{2} & z_{3} \end{array} \right)
$$

2.

$$
E_{L_{1} \leftarrow L_{1} - 7 L_{3}} \times A = \left( \begin{array}{ccc} 1 & 0 & -7 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right) \times \left( \begin{array}{ccc} x_{1} & x_{2} & x_{3} \\ y_{1} & y_{2} & y_{3} \\ z_{1} & z_{2} & z_{3} \end{array} \right) = \left( \begin{array}{ccc} x_{1} - 7 z_{1} & x_{2} - 7 z_{2} & x_{3} - 7 z_{3} \\ y_{1} & y_{2} & y_{3} \\ z_{1} & z_{2} & z_{3} \end{array} \right)
$$

3.

$$
E_{L_{2} \leftrightarrow L_{3}} \times A = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & 0 \end{array} \right) \times \left( \begin{array}{ccc} x_{1} & x_{2} & x_{3} \\ y_{1} & y_{2} & y_{3} \\ z_{1} & z_{2} & z_{3} \end{array} \right) = \left( \begin{array}{ccc} x_{1} & x_{2} & x_{3} \\ z_{1} & z_{2} & z_{3} \\ y_{1} & y_{2} & y_{3} \end{array} \right)
$$

### 5.4. Équivalence à une matrice échelonnée

### Définition 8.

Deux matrices A et B sont dites équivalentes par lignes si l'une peut être obtenue à partir de l'autre par une suite d'opérations élémentaires sur les lignes. On note $A \sim B$.

### Définition 9.

Une matrice est échelonnée si :

- le nombre de zéros commençant une ligne croît strictement ligne par ligne jusqu'à ce qu'il ne reste plus que des zéros.

Elle est échelonnée réduite si en plus :

## L3 p. 5, lignes 268-370
$$

Exemple Une matrice de la forme AB - BA avec $A, B \in \mathcal{M}_{n}(K)$ ne peut pas valoir $I_{n}$ car $\operatorname{tr}(AB - BA) = \operatorname{tr}(AB) - \operatorname{tr}(BA) = 0$ alors que $\operatorname{tr}(I_{n}) = n$.

### 2 SYSTÈMES LINÉAIRES

### 2.1 ÉCRITURE MATRICIELLE ET INTERPRÉTATION GÉOMÉTRIQUE

Tout système linéaire peut être écrit sous forme matricielle. Par exemple, pour tout $(x,y,z)\in\mathbb{R}^{3}$ :

$$
\left\{ \begin{array}{ccccccc} 2 x & + & y & - & 3 z & = & 3 \\ & & 5 y & + & z & = & 2 \\ 9 x & + & 10 y & + & 2 z & = & 1 \end{array} \right. \qquad \Longleftrightarrow \qquad \left( \begin{array}{ccc} 2 & 1 & -3 \\ 0 & 5 & 1 \\ 9 & 10 & 2 \end{array} \right) \left( \begin{array}{c} x \\ y \\ z \end{array} \right) = \left( \begin{array}{c} 3 \\ 2 \\ 1 \end{array} \right).
$$

Nous aurons désormais tendance à identifier toute famille de n éléments de K à une colonne, i.e. à considérer que $\mathbb{K}^{n} = \mathcal{M}_{n,1}(\mathbb{K})$. Plus généralement, pour tous $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathbb{K}^{n} = \mathcal{M}_{n,1}(\mathbb{K})$, le système linéaire :

$$
\left\{ \begin{array}{ccccccccc} a_{11} x_{1} & + & a_{12} x_{2} & + & \dots & + & a_{1 p} x_{p} & = & b_{1} \\ a_{21} x_{1} & + & a_{22} x_{2} & + & \dots & + & a_{2 p} x_{p} & = & b_{2} \\ \vdots & & \vdots & & & & \vdots & & \vdots \\ a_{n 1} x_{1} & + & a_{n 2} x_{2} & + & \dots & + & a_{n p} x_{p} & = & b_{n}, \end{array} \right.
$$

d'inconnue $X \in \mathbb{K}^{p} = \mathcal{M}_{p,1}(\mathbb{K})$ peut être écrit matriciellement AX = B. On appelle A la matrice du système et B son second membre, et on dit que le système est homogène si B = 0, i.e. si $b_{1} = \ldots = b_{n} = 0$.

Pour toute matrice $A \in \mathcal{M}_{n,p}(\mathbb{K})$, l'application $X \longmapsto AX$ de $\mathbb{K}^p = \mathcal{M}_{p,1}(\mathbb{K})$ dans $\mathbb{K}^n = \mathcal{M}_{n,1}(\mathbb{K})$ est linéaire, ce qui signifie que pour tous $X, Y \in \mathbb{K}^p$ et $\lambda, \mu \in \mathbb{K}: A(\lambda X + \mu Y) = \lambda (AX) + \mu (AY)$. De la linéarité découle le résultat suivant, à la fois trivial et fondamental.

<!-- p. 6 -->
Théorème (Structure de l'ensemble des solutions d'un système linéaire) Soient $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathbb{K}^n$. On s'intéresse au système linéaire $AX = B$ d'inconnue $X \in \mathbb{K}^p$. Deux situations peuvent se présenter :

— soit ce système n'a pas de solution, on dit qu'il est incompatible,

— soit il en a, on dit qu'il est compatible. Les solutions obéissent dans ce cas au principe suivant :

Solution quelconque du système complet = Solution particulière du système complet + Solution quelconque du système HOMOGène

Démonstration Dans le cas où le système étudié possède une solution $X_{\mathrm{part}}$, alors pour tout $X \in \mathbb{K}^p$ :

$AX = B$ $\iff AX = AX_{\mathrm{part}}\iff A(X - X_{\mathrm{part}}) = 0$ par linéarité $\iff X - X_{\mathrm{part}}$ est une solution du système HOMOGÈNE associé $\iff X$ est la somme de la solution particulière $X_{\mathrm{part}}$ et d'une solution du système HOMOGÈNE associé.

Exemple Le système linéaire $\left\{\begin{array}{ccccc}x & + & y & = & 1 \\ x & + & y & = & 0\end{array}\right.$ d'inconnue $(x,y)\in\mathbb{R}^{2}$ est incompatible.

Définition (Notation Vect) Soient $X_{1},\ldots,X_{r}\in\mathbb{K}^{n}$. L'ensemble des combinaisons linéaires de $X_{1},\ldots,X_{n}$ est noté $\operatorname{Vect}(X_{1},\ldots,X_{r})$. Concrètement: $\operatorname{Vect}(X_{1},\ldots,X_{r})=\left\{\lambda_{1}X_{1}+\ldots+\lambda_{r}X_{r}\mid\lambda_{1},\ldots,\lambda_{r}\in\mathbb{K}\right\}$.

Exemple Dans

$$
\begin{array}{c} \mathbb {R}^{2}: \quad \operatorname{Vect} \bigl ((2, 3) \bigr) = \bigl \{(2 x, 3 x) \mid \quad x \in \mathbb {R} \bigr \} \quad \text {et} \qquad \operatorname{Vect} \bigl ((1, 0), (0, 1) \bigr) = \bigl \{x (1, 0) + y (0, 1) \mid \quad x, y \in \mathbb {R} \bigr \} \\ = \bigl \{(x, y) \mid \quad x, y \in \mathbb {R} \bigr \} = \mathbb {R}^{2}. \end{array}
$$

Dans

$$
\mathbb {R}^{3}: \quad \operatorname{Vect} \bigl ((1, 2, 0), (1, 0, 1) \bigr) = \Bigl \{x (1, 2, 0) + y (1, 0, 1) \mid x, y \in \mathbb {R} \Bigr \} = \Bigl \{(x + y, 2 x, y) \mid x, y \in \mathbb {R} \Bigr \}.
$$

Raisonnons maintenant dans l'autre sens. Dans $\mathbb{R}^3$ :

$$
\left\{(x + y - z, 2 x - y, x + 3 y + z) \mid \quad x, y, z \in \mathbb {R} \right\} = \left\{x (1, 2, 1) + y (1,-1, 3) + z (-1, 0, 1) \mid \quad x, y, z \in \mathbb {R} \right\} = \operatorname{Vect} \bigl ((1, 2, 1), (1,-1, 3), (-1, 0, 1) \bigr).
$$

Dans $\mathbb{R}^2$ :

$$
\left\{(2 x + y + 2, y - x + 1) \mid x, y \in \mathbb {R} \right\} = \left\{(2, 1) + x (2,-1) + y (1, 1) \mid x, y \in \mathbb {R} \right\} = (2, 1) + \operatorname{Vect} ((2,-1), (1, 1)),
$$

et enfin dans

$$
\mathbb {R}^{3}: \quad \left\{(x + 3, 3 x + 7, 2 x + 1) \mid \quad x \in \mathbb {R} \right\} = \left\{(3, 7, 1) + x (1, 3, 2) \mid \quad x \in \mathbb {R} \right\} = (3, 7, 1) + \operatorname{Vect} ((1, 3, 2)).
$$

L'ensemble des solutions d'un système linéaire doit toujours être écrit en termes de Vect.

Exemple Les solutions du système linéaire $\left\{\begin{array}{ccccccc}x & + & 2y & - & z & = & 1 \\ 2x & + & 5y & + & z & = & 2\end{array}\right.$ d'inconnue $(x,y,z)\in\mathbb{R}^{3}$ sont tous les triplets $(7\lambda+1,-3\lambda,\lambda)$, $\lambda$ décrivant R, dont l'ensemble est noté $(1,0,0)+\operatorname{Vect}\big((7,-3,1)\big)$.

```txt
Solution particulière
Ensemble des solutions de l'équation homogène
```

Démonstration Pour tout $(x,y,z)\in \mathbb{R}^3$ :

$$
\begin{array}{r l r} & {\left\{ \begin{array}{l l l l l l l} x & + & 2 y & - & z & = & 1 \\ 2 x & + & 5 y & + & z & = & 2 \end{array} \right.} & {\iff \quad \left\{ \begin{array}{l l l l l l l} x & + & 2 y & - & z & = & 1 \\ & & y & + & 3 z & = & 0 \end{array} \right. L_{2} \gets L_{2} - 2 L_{1}} \\ & {\iff \quad \left\{ \begin{array}{l l l l l l l} x & = & 1 & + & 7 z \\ y & = & & & -3 z. \end{array} \right.} \end{array}
$$

Les Vect ont une interprétation géométrique très naturelle et deux exemples vaudront ici mieux qu'un long discours.

Intéressons-nous maintenant aux droites d'un plan quelconque muni d'un repère orthonormal $(O, \vec{i}, \vec{j})$. Quelques rappels s'imposent sans doute.

$\operatorname {Vect}(\vec{v},\vec{w})$

![Figure](figures/calcul-matriciel-4-p6-5.jpg)

![Figure](figures/calcul-matriciel-4-p6-6.jpg)

Dans le plan, toute droite possède une équation de la forme $ax + by + c = 0$ avec $a, b, c \in \mathbb{R}$ et $(a, b) \neq (0, 0)$.

<!-- p. 7 -->
Le vecteur $\vec{n}$ de coordonnées $(a, b)$ est vecteur NORMAL d'une telle droite $\mathcal{D}$. En effet, si nous notons $A$ un point de $\mathcal{D}$ de coordonnées $(x_A, y_A)$, alors pour tout point $M$ de coordonnées $(x, y)$ :

$$
\begin{array}{r l} {M \in \mathcal {D} \qquad \Longleftrightarrow \qquad a x + b y + c = 0 \qquad \stackrel {a x_{A} + b y_{A} + c = 0} {\Longleftrightarrow} \qquad a (x - x_{A}) + b (y - y_{A}) = 0 \qquad \Longleftrightarrow \qquad \binom {a} {b} \cdot \binom {x - x_{A}} {y - y_{A}} = 0} \\ {\Longleftrightarrow \qquad \vec {n} \cdot \overrightarrow {A M} = 0 \qquad \Longleftrightarrow \qquad M \text {appartient à la droite passant par A orthogonale à} \vec {n}.} \end{array}

## L3 p. 12, lignes 664-719
(i) $A \times A^{-1} = A^{-1} \times A = I_{n}$, donc par définition de l'inversibilité, $A^{-1}$ est inversible d'inverse A.

(ii) $AB \times B^{-1}A^{-1} = A \times BB^{-1} \times A^{-1} = A \times I_n \times A^{-1} = AA^{-1} = I_n$ et $B^{-1}A^{-1} \times AB = I_n$, donc AB est inversible d'inverse $B^{-1}A^{-1}$. Le cas des puissances positives s'en déduit par récurrence et on en tire via (i) celui des puissances négatives.

(iii) $A^{\top}(A^{-1})^{\top}=(A^{-1}A)^{\top}=I_{n}^{\top}=I_{n}\quad\text{et}\quad(A^{-1})^{\top}A^{\top}=I_{n},\quad\text{donc }A^{\top}\text{ est invertible d'inverse }(A^{-1})^{\top}.$

<!-- p. 13 -->
Les opérations élémentaires sur les lignes que nous avons définies pour les systèmes linéaires sont définies de la même manière pour les matrices et notées aussi $L_{i} \leftrightarrow L_{j}$, $L_{i} \leftarrow \lambda L_{i}$ et $L_{i} \leftarrow L_{i} + \lambda L_{j}$, mais des opérations sur les colonnes sont utilisées également, notées $C_{i} \leftrightarrow C_{j}$, $C_{j} \leftarrow \lambda C_{j}$ et $C_{j} \leftarrow C_{j} + \lambda C_{i}$.

Exemple Soient $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $i, j \in [1, n]$. Notons $P$ la grosse matrice ci-contre obtenue par application de l'opération élémentaire $L_i \longleftrightarrow L_j$ à la matrice $I_n$. Cette matrice est inversible car d'inverse elle-même comme on le vérifie aisément.

Un simple calcul montre ensuite que le produit $PA$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $L_i \leftrightarrow L_j$.

![Figure](figures/calcul-matriciel-4-p13-1.jpg)

À présent, si on choisit $i$ et $j$ dans $[1,p]$ et non dans $[1,n]$ et si on note $P$ la grosse matrice ci-contre obtenue par application de l'opération élémentaire $C_i \leftrightarrow C_j$ à la matrice $I_p$, un simple calcul montre cette fois que le produit $AP$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $C_i \leftrightarrow C_j$.

Exemple Soient $A \in \mathcal{M}_{n,p}(\mathbb{K})$, $i \in [[1,n]]$ et $\lambda \in \mathbb{K}^*$. Notons $P$ la matrice ci-contre obtenue par application de l'opération élémentaire $L_i \leftarrow \lambda L_i$ à la matrice $I_n$. Cette matrice est inversible car diagonale à coefficients diagonaux non nuls.

![Figure](figures/calcul-matriciel-4-p13-2.jpg)

Un simple calcul montre ensuite que le produit PA n'est autre que la matrice A à laquelle on a fait subir l'opération élémentaire $L_{i} \leftarrow \lambda L_{i}$.

À présent, si on choisit $i$ dans $[1,p]$ et non dans $[1,n]$ et si on note $P$ la matrice ci-contre obtenue par application de l'opération élémentaire $C_i \leftarrow \lambda C_i$ à la matrice $I_p$, un simple calcul montre cette fois que le produit $AP$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $C_i \leftarrow \lambda C_i$.

Exemple Soient $A \in \mathcal{M}_{n,p}(\mathbb{K})$, $i, j \in [[1,n]]$ avec $i \neq j$ et $\lambda \in \mathbb{K}$. Notons $P$ la matrice ci-contre obtenue par application de l'opération élémentaire $L_i \leftarrow L_i + \lambda L_j$ à la matrice $I_n$. Cette matrice est inversible d'inverse la « même » matrice dans laquelle on a remplacé $\lambda$ par $-\lambda$.

Un simple calcul montre ensuite que le produit PA n'est autre que la matrice A à laquelle on a fait subir l'opération élémentaire $L_{i} \leftarrow L_{i} + \lambda L_{j}$.

![Figure](figures/calcul-matriciel-4-p13-3.jpg)

À présent, si on choisit $i$ et $j$ dans $[1,p]$ et non dans $[1,n]$ et si on note $P$ la matrice ci-contre obtenue par application de l'opération élémentaire $C_j \leftarrow C_j + \lambda C_i$ à la matrice $I_p$, un simple calcul montre cette fois que le produit $AP$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $C_j \leftarrow C_j + \lambda C_i$.

Que retenir finalement de ces trois exemples? Essentiellement ceci :

Opération élémentaire sur les LIGNES = Multiplication à GAUCHE par une matrice inversible
Opération élémentaire sur les COLONNES = Multiplication à DROITE par une matrice inversible

Ces observations vont nous permettre de présenter les questions d'inversibilité et d'inversion autrement que comme des résolutions de systèmes. Sur le fond, nous allons faire la même chose exactement, mais les calculs auront une autre tête.

— Effectuer des opérations élémentaires sur A revient à multiplier A par une série de matrices inversibles. Si A est elle-même invertible, le résultat de ces multiplications sera invertible à chaque étape. Par contraposition, il est certain que A n'est pas invertible si l'une des multiplications produit une matrice non invertible.

— Faisons à présent l'hypothèse que nous avons réussi à transformer A en $I_{n}$ par des opérations élémentaires $P_{1},\ldots,P_{r}$ sur les LIGNES dans cet ordre. Matriciellement, cela revient à dire que $P_{r}\ldots P_{1}A=I_{n}$ — multiplications à GAUCHE — mais $P_{1},\ldots,P_{r}$ sont inversibles, donc $A=P_{1}^{-1}\ldots P_{r}^{-1}$ est inversible par produit. Que vaut son inverse? Tout simplement: $A^{-1}=P_{r}\ldots P_{1}=P_{r}\ldots P_{1}I_{n}$. Conclusion inattendue : les mêmes opérations qui ont transformé A en $I_{n}$ permettent de transformer $I_{n}$ en $A^{-1}$. Les mêmes opérations dans le même ordre.

On vient de travailler SEULEMENT SUR LES LIGNES, mais on aurait pu travailler SEULEMENT SUR SES COLONNES. Choisissez ce que vous préférez, mais gardez le cap. Les mélanges ne permettent pas d'inverser A.

Pour toutes matrices $A, B \in \mathcal{M}_{n,p}(\mathbb{K})$, on notera finalement $A \underset{\mathrm{L}}{\sim} B$ la proposition « On peut passer de $A$ à $B$ par des opérations sur les lignes seulement », $A \underset{\mathrm{C}}{\sim} B$ la proposition analogue sur les colonnes seulement, et $A \sim B$ la proposition « On peut passer de $A$ à $B$ par des opérations faites indifféremment sur les lignes et les colonnes ».

<!-- p. 14 -->
Example La matrice $B = \begin{pmatrix} 1 & 0 & 2 \\ -1 & -3 & 1 \\ 0 & 1 & -1 \end{pmatrix}$ n'est pas inversible car : $B \underset{\mathrm{L}}{\sim} \begin{pmatrix} 1 & 0 & 2 \\ 0 & -3 & 3 \\ 0 & 1 & -1 \end{pmatrix} \quad L_2 \leftarrow L_1 + L_2 \quad \underset{\mathrm{L}}{\sim} \begin{pmatrix} 1 & 0 & 2 \\ 0 & -3 & 3 \\ 0 & 0 & 0 \end{pmatrix} \quad L_3 \leftarrow L_2 + 3L_3.$

Tout produit de matrices inversibles est une matrice invertible, donc si on obtient une matrice non invertible après avoir multiplié B par des matrices inversibles, c'est que B n'est pas invertible.

Exemple La matrice $A = \begin{pmatrix} 1 & 3 & 1 \\ 1 & 2 & 2 \\ 1 & 2 & 1 \end{pmatrix}$ est inversible d'inverse $\begin{pmatrix} -2 & -1 & 4 \\ 1 & 0 & -1 \\ 0 & 1 & -1 \end{pmatrix}$.

## L4 p. 9, lignes 373-570
$$
\begin{array}{r l} \left[ (A B)^{T} \right]_{i, j} = \left[ A B \right]_{j, i} = \sum_{k = 1}^{p} [ A ]_{j, k} [ B ]_{k, i} & = \sum_{k = 1}^{p} [ A^{T} ]_{k, j} [ B^{T} ]_{i, k} \\ & = \sum_{k = 1}^{p} [ B^{T} ]_{i, k} [ A^{T} ]_{k, j} = \left[ B^{T} A^{T} \right]_{i, j}. \end{array}
$$

### 5 Opérations élémentaires

Nous avons déjà rencontré la notion d'opération élémentaire, dans le chapitre 4, pour des systèmes linéaires. Nous allons ici la définir sur les matrices, en conservant les mêmes notations.

Dans cette section, A désigne un élément de $\mathcal{M}_{n,p}(\mathbb{K})$, dont nous noterons respectivement $L_{i}$ et $C_{j}$ sa i-ème ligne et sa j-ème colonne.

Définition 8 (Opérations élémentaires sur les lignes d'une matrice)

On appelle opération élémentaire sur les lignes de A l'une des trois opérations suivantes :

- $L_{i} \leftarrow L_{i} + \lambda L_{j}$, avec $i \neq j$ et $\lambda \in \mathbb{K}$, appelée transvection;

- $L_{i} \leftarrow \mu L_{i}$, avec $\mu \in \mathbb{K}^{*}$, appelée dilatation;

- $L_{i} \leftrightarrow L_{j}$, appelée échange (ou permutation).

Sur le même principe, on définit trois types d'opérations élémentaires sur les colonnes d'une matrice :

Définition 9 (Opérations élémentaires sur les colonnes d'une matrice)

On appelle opération élémentaire sur les colonnes de A l'une des trois opérations suivantes :

- transvection: $C_i \leftarrow C_i + \lambda C_j$, avec $i \neq j$ et $\lambda \in \mathbb{K}$ ;

- dilatation : $C_{i} \leftarrow \mu C_{i}$, avec $\mu \in K^{*}$ ;

- échange (ou permutation): $C_i \leftrightarrow C_j$.

<!-- p. 10 -->
### Traduction en termes de produit matriciel

Définition 10 (Matrices d'opérations élémentaires) \_\_\_\_

- On appelle matrice de transvection toute matrice de la forme :

$$
T_{i, j, \lambda} = I_{n} + \lambda E_{i, j} \quad \text { avec } \quad i \neq j \quad \text { et } \quad \lambda \in \mathbb {K}.
$$

- On appelle matrice de dilatation toute matrice de la forme :

$$
D_{i, \mu} = I_{n} + (\mu - 1) E_{i, i} \qquad \text { avec } \qquad \mu \in \mathbb {K}^{*}.
$$

- On appelle matrice de permutation toute matrice de la forme :

$$
P_{i, j} = I_{n} - E_{i, i} - E_{j, j} + E_{i, j} + E_{j, i}
$$

avec

$$
i \neq j.
$$

Voici visuellement la forme des trois types de matrices d'opérations élémentaires :

$$
\left( \begin{array}{ccccc} 1 & & & & (0) \\ & \ddots & & & \\ & & 1 - \lambda & & \\ & & \ddots & | & \\ & & & 1 & \\ (0) & & & \ddots & \\ & & & & 1 \end{array} \right)
$$

(matrice de transvection)

![Figure](figures/calcul-matriciel-et-systeme-lineaire-p10-2.jpg)

(matrice de dilatation)

![Figure](figures/calcul-matriciel-et-systeme-lineaire-p10-3.jpg)

(matrice de permutation)

Proposition 9

Effectuer une opération élémentaire sur les lignes de A revient à multiplier A à gauche par la matrice d'opération élémentaire correspondante :

- $T_{i,j,\lambda}A$ est obtenue à partir de $A$ par la transvection $L_i \leftarrow L_i + \lambda L_j$ ;

- $D_{i,\mu}A$ est obtenue à partir de $A$ par la dilatation $L_i \leftarrow \mu L_i$ ;

- $P_{i,j}A$ est obtenue à partir de $A$ par l'échange $L_i \leftrightarrow L_j$.

.Démonstration page 727.

Principe de démonstration. Dans chaque cas, utiliser la définition des matrices d'opérations élémentaires, et comparer aux lignes de A les lignes de la matrice obtenue après produit matriciel.

Proposition 10

Effectuer une opération élémentaire sur les colonnes de A revient à multiplier A à droite par la matrice d'opération élémentaire correspondante :

- $AT_{i,j,\lambda}$ est obtenue à partir de $A$ par la transvection $C_j \leftarrow C_j + \lambda C_i$ ;

- $AD_{i,\mu}$ est obtenue à partir de $A$ par la dilatation $C_i \leftarrow \mu C_i$ ;

- $AP_{i,j}$ est obtenue à partir de $A$ par l'échange $C_i \leftrightarrow C_j$.

Démonstration. Analogue à la précédente, en raisonnant cette fois sur les colonnes. On peut aussi déduire ce résultat par transposition à l'aide de la proposition 9.

<!-- p. 11 -->
### II Systèmes linéaires

### 1 Définitions

On appelle système linéaire de n équations à p inconnues $x_{1},\ldots,x_{p}$ tout système du type :

$(\mathcal{S})$

$$
: \left\{ \begin{array}{c} a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, j} x_{j} + \dots + a_{1, p} x_{p} = b_{1} \\ \vdots \\ a_{i, 1} x_{1} + a_{i, 2} x_{2} + \dots + a_{i, j} x_{j} + \dots + a_{i, p} x_{p} = b_{i} \\ \vdots \\ a_{n, 1} x_{1} + a_{n, 2} x_{2} + \dots + a_{n, j} x_{j} + \dots + a_{n, p} x_{p} = b_{n} \end{array} \right.
$$

avec $(a_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ une famille d'éléments de $\mathbb{K}$ et $(b_{1},\ldots ,b_{n})\in \mathbb{K}^{n}$.

- Les $a_{i,j}$ sont appelés coefficients du système.

- La $n$ -liste $(b_1, \ldots, b_n)$ est appelée second membre du système.

- On appelle solution du système toute $p$ -liste $(x_{1},\ldots,x_{p})\in\mathbb{K}^{p}$ vérifiant les $n$ équations de $(\mathcal{S})$.

- Le système ( $S$ ) est dit compatible s'il admet au moins une solution.

- Lorsque $b_{1} = \cdots = b_{n} = 0$ on dit que le système est homogène, ou que le système est sans second membre. Tout système homogène est compatible puisqu'il admet au moins la solution nulle, i.e. la $p$ -liste $(0, 0, \ldots, 0)$.

- Le système $(\mathcal{S}_0)$ obtenu en remplaçant tous les $b_i$ par 0 est appelé système homogène associé à $(\mathcal{S})$.

Le système (S) s'écrit aussi :

$$
\forall i \in [ 1, n ] \quad \sum_{j = 1}^{p} a_{i, j} x_{j} = b_{i}.
$$

### 2 Écriture matricielle d'un système linéaire

- Reprenons le système ( $S$ ) précédemment introduit. Alors, en notant :

$$
A = (a_{i,j})_{\substack{1\leqslant i\leqslant n,\\ 1\leqslant j\leqslant p}}\quad X = \left( \begin{array}{c}x_{1}\\ \vdots \\ x_{p} \end{array} \right)\quad \text{et}\quad B = \left( \begin{array}{c}b_{1}\\ \vdots \\ b_{n} \end{array} \right),
$$

la $p$ -liste $(x_{1},\ldots ,x_{p})$ est solution de $(\mathcal{S})$ si, et seulement si, $AX = B$.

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
(\mathcal {S}): A X = B.
$$

En notant S et $S_{0}$ les ensembles des solutions des systèmes (S) et $(\mathcal{S}_{0})$ respectivement, alors, si $X_{1}$ est une solution de (S), on a :

$$
S = \left\{X_{1} + H \mid H \in S_{0} \right\} \quad \text { que l'on note aussi } \quad S = X_{1} + S_{0}.
$$

Démonstration. Il s'agit de prouver que si $X_{1} \in \mathcal{M}_{n,1}(\mathbb{IK})$ est une solution particulière de $(\mathcal{S})$, alors, pour tout $X \in \mathcal{M}_{n,1}(\mathbb{IK})$, $X$ est solution de $(\mathcal{S})$ si, et seulement si, $X - X_{1}$ est solution du système homogène $(\mathcal{S}_{0})$ associé à $(\mathcal{S})$. Pour $X \in \mathcal{M}_{n,1}(\mathbb{IK})$, on a :

$$
\begin{array}{r l} X \text { solution de } (\mathcal {S}) & \Longleftrightarrow A X = B \\ & \Longleftrightarrow A X = A X_{1} \\ & \Longleftrightarrow A (X - X_{1}) = 0 \Longleftrightarrow X - X_{1} \text { solution de } (\mathcal {S}_{0}). \end{array}
$$

Remarque Avec les notations précédentes, lorsque l'ensemble solution S est non vide, c'est le sous-espace affine passant par $X_{1}$ et dirigé par H.

### 4 Algorithme du pivot de Gauss

La méthode du pivot de Gauss a déjà été introduite et mise en œuvre sur des exemples de petits systèmes linéaires dans le chapitre 4 (page 119 et suivantes). Sans donner d'exemples concrets supplémentaires, nous présentons ici la méthode en toute généralité, pour des systèmes de taille $(n,p)$. Le principe est, par opérations élémentaires sur les lignes, de transformer le système $(\mathcal{S})$ en un système plus simple à résoudre.

Commençons par énoncer le résultat qui valide la démarche d'effectuer des opérations élémentaires sur les lignes pour résoudre un système linéaire :

### Proposition 12

## L4 p. 27, lignes 1217-1264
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

Or, $E_{i,j}A$ est la matrice dont les lignes sont nulles, exceptée la $i$ -ème qui vaut $L_j$. Par conséquent, les lignes de la matrice $T_{i,j,\lambda}A$ sont celles de $A$, exceptée la $i$ -ème qui vaut $L_i + \lambda L_j$. Ainsi, la matrice $T_{i,j,\lambda}A$ est bien obtenue à partir de $A$ par la transvection $L_i \leftarrow L_i + \lambda L_j$.

- Soit $(i, \mu) \in [[1, n]] \times \mathbb{K}^*$. On a :

$$
D_{i, \mu} A = (I_{n} + (\mu - 1) E_{i, i}) A = A + (\mu - 1) E_{i, i} A.
$$

Or, les lignes de $E_{i,i}A$ sont nulles, exceptée la $i$ -ème qui vaut $L_i$. Par conséquent, les lignes de $D_{i,\mu}A$ sont celles de $A$, exceptée la $i$ -ème qui vaut $(1 + (\mu - 1))L_i$, i.e. $\mu L_i$. Ainsi, la matrice $D_{i,\mu}A$ est bien obtenue à partir de $A$ par la dilatation $L_i \leftarrow \mu L_i$.

<!-- p. 28 -->
- Soit $(i,j)\in [[1,n]]^2$ tel que $i\neq j$. On a :

$$
\begin{array}{r l} & P_{i, j} A = (I_{n} - E_{i, i} - E_{j, j} + E_{i, j} + E_{j, i}) A \\ & \qquad = A - E_{i, i} A - E_{j, j} A + E_{i, j} A + E_{j, i} A. \end{array}
$$

\* Pour $k \in [1, n] \setminus \{i, j\}$, les $k$ -ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles; par conséquent, la $k$ -ième ligne de $P_{i,j}A$ vaut $L_k$ ;

\* les $i$ -èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$ -èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$ -ème ligne de $P_{i,j}A$ vaut $L_i - L_i + L_j$, i.e. $L_j$ ;

\* par un raisonnement analogue, la $j$ -ème ligne de $P_{i,j} A$ vaut $L_j - L_j + L_i$, i.e. $L_i$.

Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i \leftrightarrow L_j$.

Proposition 12 Soit (S) un système linéaire et ( $\widetilde{S}$ ) un système obtenu à partir de (S) par une opération élémentaire sur les lignes. Montrons que (S) et ( $\widetilde{S}$ ) ont les mêmes solutions.

- C'est évident si l'opération réalisée est un échange de deux lignes.

- Supposons que l'opération réalisée soit une transvection : $L_i \leftarrow L_i + \lambda L_j$ ( $\lambda \in \mathbb{K}$ et $i \neq j$ ).

\* Montrons que toute solution $(x_{1},\ldots,x_{p})$ de $(\mathcal{S})$ est aussi solution de $(\widetilde{\mathcal{S}})$. Toutes les équations de $(\widetilde{\mathcal{S}})$ sauf éventuellement la i-ème sont vérifiées (car ce sont les mêmes que celles de $(\mathcal{S})$ ). Quant à la i-ème équation de $(\widetilde{\mathcal{S}})$, elle est également vérifiée car :

## L5 p. 9, lignes 381-575
$$
\begin{array}{r l} \left[ (A B)^{T} \right]_{i, j} = \left[ A B \right]_{j, i} = \sum_{k = 1}^{p} [ A ]_{j, k} [ B ]_{k, i} & = \sum_{k = 1}^{p} [ A^{T} ]_{k, j} [ B^{T} ]_{i, k} \\ & = \sum_{k = 1}^{p} [ B^{T} ]_{i, k} [ A^{T} ]_{k, j} = \left[ B^{T} A^{T} \right]_{i, j}. \end{array}
$$

### 5 Opérations élémentaires

Nous avons déjà rencontré la notion d'opération élémentaire, dans le chapitre 4, pour des systèmes linéaires. Nous allons ici la définir sur les matrices, en conservant les mêmes notations.

Dans cette section, A désigne un élément de $\mathcal{M}_{n,p}(\mathbb{K})$, dont nous noterons respectivement $L_{i}$ et $C_{j}$ sa i-ème ligne et sa j-ème colonne.

Définition 8 (Opérations élémentaires sur les lignes d'une matrice)

On appelle opération élémentaire sur les lignes de A l'une des trois opérations suivantes :

- $L_{i} \leftarrow L_{i} + \lambda L_{j}$, avec $i \neq j$ et $\lambda \in \mathbb{K}$, appelée transvection;

- $L_{i} \leftarrow \mu L_{i}$, avec $\mu \in \mathbb{K}^{*}$, appelée dilatation;

- $L_i \leftrightarrow L_j$, avec $i \neq j$, appelée échange (ou permutation).

Sur le même principe, on définit trois types d'opérations élémentaires sur les colonnes d'une matrice :

Définition 9 (Opérations élémentaires sur les colonnes d'une matrice)

On appelle opération élémentaire sur les colonnes de A l'une des trois opérations suivantes :

- transvection: $C_i \leftarrow C_i + \lambda C_j$, avec $i \neq j$ et $\lambda \in \mathbb{K}$ ;

- dilatation : $C_{i} \leftarrow \mu C_{i}$, avec $\mu \in K^{*}$ ;

- échange (ou permutation): $C_i \leftrightarrow C_j$, avec $i \neq j$.

<!-- p. 10 -->
### Traduction en termes de produit matriciel

Définition 10 (Matrices d'opérations élémentaires) \_\_\_\_

- On appelle matrice de transvection toute matrice de la forme :

$$
T_{i, j, \lambda} = I_{n} + \lambda E_{i, j} \quad \text { avec } \quad i \neq j \quad \text { et } \quad \lambda \in \mathbb {K}.
$$

- On appelle matrice de dilatation toute matrice de la forme :

$$
D_{i, \mu} = I_{n} + (\mu - 1) E_{i, i} \qquad \text { avec } \qquad \mu \in \mathbb {K}^{*}.
$$

- On appelle matrice de permutation toute matrice de la forme :

$$
P_{i, j} = I_{n} - E_{i, i} - E_{j, j} + E_{i, j} + E_{j, i}
$$

avec

$$
i \neq j.
$$

Voici visuellement la forme des trois types de matrices d'opérations élémentaires :

![Figure](figures/calcul-matriciel-et-systeme-lineaires-p10-2.jpg)

(matrice de transvection)

![Figure](figures/calcul-matriciel-et-systeme-lineaires-p10-3.jpg)

(matrice de dilatation)

![Figure](figures/calcul-matriciel-et-systeme-lineaires-p10-4.jpg)

(matrice de permutation)

Proposition 9

Effectuer une opération élémentaire sur les lignes de A revient à multiplier A à gauche par la matrice d'opération élémentaire correspondante :

- $T_{i,j,\lambda}A$ est obtenue à partir de $A$ par la transvection $L_i \leftarrow L_i + \lambda L_j$ ;

- $D_{i,\mu}A$ est obtenue à partir de $A$ par la dilatation $L_i \leftarrow \mu L_i$ ;

- $P_{i,j}A$ est obtenue à partir de $A$ par l'échange $L_i \leftrightarrow L_j$.

.Démonstration page 689.

Principe de démonstration. Dans chaque cas, utiliser la définition des matrices d'opérations élémentaires, et comparer aux lignes de A les lignes de la matrice obtenue après produit matriciel.

Proposition 10

Effectuer une opération élémentaire sur les colonnes de A revient à multiplier A à droite par la matrice d'opération élémentaire correspondante :

- $AT_{i,j,\lambda}$ est obtenue à partir de $A$ par la transvection $C_j \leftarrow C_j + \lambda C_i$ ;

- $AD_{i,\mu}$ est obtenue à partir de $A$ par la dilatation $C_i \leftarrow \mu C_i$ ;

- $AP_{i,j}$ est obtenue à partir de $A$ par l'échange $C_i \leftrightarrow C_j$.

Démonstration. Analogue à la précédente, en raisonnant cette fois sur les colonnes. On peut aussi déduire ce résultat par transposition à l'aide de la proposition 9.

<!-- p. 11 -->
### II Systèmes linéaires

### 1 Définitions

On appelle système linéaire de n équations à p inconnues $x_{1},\ldots,x_{p}$ tout système du type :

$(\mathcal{S})$

$$
\text {) }: \left\{ \begin{array}{c} a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, j} x_{j} + \dots + a_{1, p} x_{p} = b_{1} \\ \vdots \\ a_{i, 1} x_{1} + a_{i, 2} x_{2} + \dots + a_{i, j} x_{j} + \dots + a_{i, p} x_{p} = b_{i} \\ \vdots \\ a_{n, 1} x_{1} + a_{n, 2} x_{2} + \dots + a_{n, j} x_{j} + \dots + a_{n, p} x_{p} = b_{n} \end{array} \right.
$$

avec $(a_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ une famille d'éléments de $\mathbb{K}$ et $(b_{1},\ldots ,b_{n})\in \mathbb{K}^{n}$.

- Les $a_{i,j}$ sont appelés coefficients du système.

- La $n$ -liste $(b_1, \ldots, b_n)$ est appelée second membre du système.

- On appelle solution du système toute $p$ -liste $(x_1, \ldots, x_p) \in \mathbb{K}^p$ vérifiant les $n$ équations de $(\mathcal{S})$.

- Le système ( $S$ ) est dit compatible s'il admet au moins une solution.

- Lorsque $b_{1} = \cdots = b_{n} = 0$ on dit que le système est homogène, ou que le système est sans second membre. Tout système homogène est compatible puisqu'il admet au moins la solution nulle, i.e. la $p$ -liste $(0, 0, \ldots, 0)$.

- Le système $(\mathcal{S}_0)$ obtenu en remplaçant tous les $b_i$ par 0 est appelé système homogène associé à $(\mathcal{S})$.

Le système (S) s'écrit aussi :

$$
\forall i \in [ 1, n ] \quad \sum_{j = 1}^{p} a_{i, j} x_{j} = b_{i}.
$$

### 2 Écriture matricielle d'un système linéaire

- Reprenons le système ( $S$ ) précédemment introduit. Alors, en notant :

$$
A = (a_{i,j})_{\substack{1\leqslant i\leqslant n,\\ 1\leqslant j\leqslant p}}\quad X = \left( \begin{array}{c}x_{1}\\ \vdots \\ x_{p} \end{array} \right)\quad \text{et}\quad B = \left( \begin{array}{c}b_{1}\\ \vdots \\ b_{n} \end{array} \right),
$$

la $p$ -liste $(x_{1},\ldots ,x_{p})$ est solution de $(\mathcal{S})$ si, et seulement si, $AX = B$.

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
(\mathcal {S}): A X = B.
$$

En notant $S$ et $S_{0}$ les ensembles des solutions des systèmes $(\mathcal{S})$ et $(\mathcal{S}_{0})$ respectivement, alors, si $X_{1}$ est une solution de $(\mathcal{S})$, on a :

$$
S = \left\{X_{1} + H \mid H \in S_{0} \right\} \quad \text { que l'on note aussi } \quad S = X_{1} + S_{0}.
$$

Démonstration. Il s'agit de prouver que si $X_{1} \in \mathcal{M}_{n,1}(\mathbb{K})$ est une solution particulière de $(\mathcal{S})$, alors, pour tout $X \in \mathcal{M}_{n,1}(\mathbb{K})$, $X$ est solution de $(\mathcal{S})$ si, et seulement si, $X - X_{1}$ est solution du système homogène $(\mathcal{S}_{0})$ associé à $(\mathcal{S})$. Pour $X \in \mathcal{M}_{n,1}(\mathbb{K})$, on a :

X solution de (S) $\Longleftrightarrow$ AX = B

$$
\Longleftrightarrow A X = A X_{1}
$$

$$
\Longleftrightarrow A (X - X_{1}) = 0 \Longleftrightarrow X - X_{1} \text { solution de } (\mathcal {S}_{0}).
$$

### 4 Algorithme du pivot de Gauss

La méthode du pivot de Gauss a déjà été introduite et mise en œuvre sur des exemples de petits systèmes linéaires dans le chapitre 4 (page 113 et suivantes). Sans donner d'exemples concrets supplémentaires, nous présentons ici la méthode en toute généralité, pour des systèmes de taille $(n,p)$. Le principe est, par opérations élémentaires sur les lignes, de transformer le système $(\mathcal{S})$ en un système plus simple à résoudre.

## L5 p. 27, lignes 1267-1314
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

Or, $E_{i,j}A$ est la matrice dont les lignes sont nulles, exceptée la $i$ -ème qui vaut $L_j$. Par conséquent, les lignes de la matrice $T_{i,j,\lambda}A$ sont celles de $A$, exceptée la $i$ -ème qui vaut $L_i + \lambda L_j$. Ainsi, la matrice $T_{i,j,\lambda}A$ est bien obtenue à partir de $A$ par la transvection $L_i \leftarrow L_i + \lambda L_j$.

- Soit $(i, \mu) \in [[1, n]] \times \mathbb{K}^*$. On a :

$$
D_{i, \mu} A = (I_{n} + (\mu - 1) E_{i, i}) A = A + (\mu - 1) E_{i, i} A.
$$

Or, les lignes de $E_{i,i}A$ sont nulles, exceptée la $i$ -ème qui vaut $L_i$. Par conséquent, les lignes de $D_{i,\mu}A$ sont celles de $A$, exceptée la $i$ -ème qui vaut $(1 + (\mu - 1))L_i$, i.e. $\mu L_i$. Ainsi, la matrice $D_{i,\mu}A$ est bien obtenue à partir de $A$ par la dilatation $L_i \leftarrow \mu L_i$.

<!-- p. 28 -->
- Soit $(i,j)\in [[1,n]]^{2}$ tel que $i\neq j$. On a :

$$
\begin{array}{c} P_{i, j} A = (I_{n} - E_{i, i} - E_{j, j} + E_{i, j} + E_{j, i}) A \\ = A - E_{i, i} A - E_{j, j} A + E_{i, j} A + E_{j, i} A. \end{array}
$$

\* Pour $k \in [1, n] \setminus \{i, j\}$, les $k$ -ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles; par conséquent, la $k$ -ième ligne de $P_{i,j}A$ vaut $L_k$ ;

\* les $i$ -èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$ -èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$ -ème ligne de $P_{i,j}A$ vaut $L_i - L_i + L_j$, i.e. $L_j$ ;

\* par un raisonnement analogue, la $j$ -ème ligne de $P_{i,j} A$ vaut $L_j - L_j + L_i$, i.e. $L_i$.

Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i \leftrightarrow L_j$.

Proposition 12 Soit (S) un système linéaire et ( $\widetilde{S}$ ) un système obtenu à partir de (S) par une opération élémentaire sur les lignes. Montrons que (S) et ( $\widetilde{S}$ ) ont les mêmes solutions.

- C'est évident si l'opération réalisée est un échange de deux lignes.

- Supposons que l'opération réalisée soit une transvection : $L_i \leftarrow L_i + \lambda L_j$ ( $\lambda \in \mathbb{K}$ et $i \neq j$ ).

\* Montrons que toute solution $(x_{1},\ldots,x_{p})$ de $(\mathcal{S})$ est aussi solution de $(\widetilde{\mathcal{S}})$. Toutes les équations de $(\widetilde{\mathcal{S}})$ sauf éventuellement la i-ème sont vérifiées (car ce sont les mêmes que celles de $(\mathcal{S})$ ). Quant à la i-ème équation de $(\widetilde{\mathcal{S}})$, elle est également vérifiée car :

## L6 p. 1, lignes 1-42
<!-- p. 1 -->
## Résumé de cours

Dans tout le chapitre, K désigne R ou C.

### Généralités sur les systèmes d'équations linéaires

Définition : On appelle système d'équations linéaires un système du type :

$(S)$

$$
\left\{ \begin{array}{cccc} a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, p} x_{p} = b_{1} & (L_{1}) \\ a_{2, 1} x_{1} + a_{2, 2} x_{2} + \dots + a_{2, p} x_{p} = b_{2} & (L_{2}) \\ \vdots & \vdots & \vdots & \vdots \\ a_{n, 1} x_{1} + a_{n, 2} x_{2} + \dots + a_{n, p} x_{p} = b_{n} & (L_{n}) \end{array} \right.\tag{S}
$$

- Pour $i \in [1, n]$ et $j \in [1, p]$, les nombres $a_{i,j} \in \mathbb{K}$ sont appelés les coefficients du système.

- Pour $i \in [1, n]$ les nombres $b_i \in \mathbb{K}$ forment ce que l'on appelle le second membre.

- Pour $j \in [1, p]$ les $x_j$ sont les inconnues du système.

- On dit que $(S)$ est un système de $n$ équations linéaires à $p$ inconnues.

Remarque : les coefficients $(a_{i,j})$ sont indexés par les couples $(i,j)\in[[1,n]]\times[[1,p]]$. Le premier indice i est le numéro de la ligne $(L_{i})$. Le deuxième indice j repère la colonne, c'est-à-dire l'inconnue devant laquelle le coefficient apparaît.

Vocabulaire : lorsque les $b_i$ sont tous nuls, on dit que le système ( $S$ ) est homogène. Dans le cas général, on appelle système homogène associé à ( $S$ ), et on note ( $S_o$ ), le système de mêmes coefficients que ( $S$ ) et avec second membre nul.

Définition : Soit (S) un système de n équations linéaires à p inconnues. On appelle solution du système (S) tout p-uplet $(x_{1}, x_{2}, \ldots, x_{p}) \in \mathbb{K}^{p}$ tel que les n équations de (S) soient vérifiées. Résoudre le système (S) consiste à déterminer l'ensemble S des solutions.

- Un système dont l'ensemble des solutions est vide est dit incompatible.

- Un système possédant au moins une solution est dit compatible.

Remarque : un système homogène est toujours compatible car le p-uplet $(0,\ldots,0)$ est solution évidente.

### Résolution des systèmes d'équations linéaires

### Opérations élémentaires sur les lignes d'un système

Définition : Deux systèmes $(S_{1})$ et $(S_{2})$ sont dits équivalents s'ils ont le même ensemble de solutions. On note cette relation

$$

## L6 p. 3, lignes 134-164
Proposition 5.5.— Tout système de n équations linéaires à p inconnues possède
▶ ou bien une infinité de solutions;
▶ ou bien aucune solution;
▶ ou bien une unique solution.
```

Structure de l'ensemble des solutions d'un système linéaire

Proposition 5.6.— Structure de $S_{o}$ —. Soit (S) un système de n équations linéaires à p inconnues. On note $S_{o}$ l'ensemble des solutions du système homogène associé.

- $(0,\ldots,0)$ appartient à $S_{o}$.

- $\forall x = (x_{1},\ldots,x_{p}) \in S_{o}, \forall y = (y_{1},\ldots,y_{p}) \in S_{o}, x + y = (x_{1} + y_{1},\ldots,x_{p} + y_{p}) \in S_{o}$.

- $\forall x = (x_{1},\ldots,x_{p}) \in S_{o}, \forall \lambda \in \mathbb{K}, \lambda \cdot x = (\lambda x_{1},\ldots,\lambda x_{p}) \in S_{o}$

Proposition 5.7.— Structure de S —. Soit (S) un système compatible de n équations linéaires à p inconnues. Soit  $x^{\circ} = (x_{1}^{\circ}, \ldots, x_{p}^{\circ}) \in \mathbb{K}^{p}$  une solution particulière de (S).

Notons S et  $S_{o}$  les ensembles des solutions de (S) et du système homogène associé ( $S_{o}$ ). Alors

$\forall x\in \mathbb{K}^p,x\in \mathcal{S}\iff x - x^o\in \mathcal{S}_o$

soit en d'autres termes $\mathcal{S} = x^{\circ} + \mathcal{S}_{o}$.

### Systèmes de Cramer

Définition : Un système de n équations linéaires à n inconnues possédant une unique solution est appelé un système de Cramer.

```txt
Proposition 5.8.— Soit (S) un système de n équations à n inconnues.
(S) est de Cramer

## L7 p. 1, lignes 7-36
```

### 1. Introduction aux systèmes d'équations linéaires

L'algèbre linéaire est un outil essentiel pour toutes les branches des mathématiques, en particulier lorsqu'il s'agit de modéliser puis résoudre numériquement des problèmes issus de divers domaines : des sciences physiques ou mécaniques, des sciences du vivant, de la chimie, de l'économie, des sciences de l'ingénieur ...

Les systèmes linéaires interviennent à travers leurs applications dans de nombreux contextes, car ils forment la base calculatoire de l'algèbre linéaire. Ils permettent également de traiter une bonne partie de la théorie de l'algèbre linéaire en dimension finie. C'est pourquoi ce cours commence avec une étude des équations linéaires et de leur résolution. Le but de ce chapitre est essentiellement pratique : il s'agit de résoudre des systèmes linéaires. La partie théorique sera revue et prouvée dans le chapitre « Matrices ».

### 1.1. Exemple : deux droites dans le plan

L'équation d'une droite dans le plan (Oxy) s'écrit

$$
a x + b y = e
$$

où $a, b$ et $e$ sont des paramètres réels, $a$ et $b$ n'étant pas simultanément nuls. Cette équation s'appelle équation linéaire dans les variables (ou inconnues) $x$ et $y$.

Par exemple, $2x + 3y = 6$ est une équation linéaire, alors que les équations suivantes ne sont pas des équations linéaires :

$$
2 x + y^{2} = 1 \quad \mathrm{ou} \quad y = \sin (x) \quad \mathrm{ou} \quad x = \sqrt {y}.
$$

Considérons maintenant deux droites $D_{1}$ et $D_{2}$ et cherchons les points qui sont simultanément sur ces deux droites. Un point $(x, y)$ est dans l'intersection $D_{1} \cap D_{2}$ s'il est solution du système :

$$
\left\{ \begin{array}{r c l} a x + b y & = & e \\ c x + d y & = & f \end{array} \right.\tag{S}
$$

## L7 p. 4, lignes 220-326
$$
\left\{ \begin{array}{r c l} (t - 1) x + y & = & 1 \\ 2 x + t y & = & -1 \end{array} \right.
$$

### 2. Théorie des systèmes linéaires

### 2.1. Définitions

Définition 1.

On appelle équation linéaire dans les variables (ou inconnues) $x_{1},\ldots,x_{p}$ toute relation de la forme

$$
a_{1} x_{1} + \dots + a_{p} x_{p} = b,\tag{1}
$$

$(1)$

où $a_{1},\ldots,a_{p}$ et $b$ sont des nombres réels donnés.

### Remarque.

- Il importe d'insister ici sur le fait que ces équations linéaires sont $implicites$, c'est-à-dire qu'elles décrivent des relations entre les variables, mais ne donnent pas directement les valeurs que peuvent prendre les variables.

- Résoudre une équation signifie donc la rendre explicite, c'est-à-dire rendre plus apparentes les valeurs que les variables peuvent prendre.

<!-- p. 5 -->
- On peut aussi considérer des équations linéaires de nombres rationnels ou de nombres complexes.

Soit $n\geqslant 1$ un entier.

### Définition 2.

Un système de n équations linéaires à p inconnues est une liste de n équations linéaires.

On écrit usuellement de tels systèmes en n lignes placées les unes sous les autres.

### Exemple 4.

Le système suivant a 2 équations et 3 inconnues :

$$
\left\{ \begin{array}{r c l r c l} x_{1} & - & 3 x_{2} & + & x_{3} & = & 1 \\ -2 x_{1} & + & 4 x_{2} & - & 3 x_{3} & = & 9 \end{array} \right.
$$

La forme générale d'un système linéaire de n équations à p inconnues est la suivante :

$$
\left\{ \begin{array}{cccccccc} a_{11} x_{1} & + a_{12} x_{2} & + a_{13} x_{3} & + & \dots & + a_{1 p} x_{p} & = & b_{1} \qquad (\leftarrow \text {équation} 1) \\ a_{21} x_{1} & + a_{22} x_{2} & + a_{23} x_{3} & + & \dots & + a_{2 p} x_{p} & = & b_{2} \qquad (\leftarrow \text {équation} 2) \\ \vdots & \vdots & \vdots & & & \vdots & = & \vdots \\ a_{i 1} x_{1} & + a_{i 2} x_{2} & + a_{i 3} x_{3} & + & \dots & + a_{i p} x_{p} & = & b_{i} \qquad (\leftarrow \text {équation} i) \\ \vdots & \vdots & \vdots & & & \vdots & = & \vdots \\ a_{n 1} x_{1} & + a_{n 2} x_{2} & + a_{n 3} x_{3} & + & \dots & + a_{n p} x_{p} & = & b_{n} \qquad (\leftarrow \text {équation} n) \end{array} \right.
$$

Les nombres $a_{ij}, i = 1, \ldots, n, j = 1, \ldots, p$, sont les coefficients du système. Ce sont des données. Les nombres $b_i, i = 1, \ldots, n$, constituent le second membre du système et sont également des données.

Il convient de bien observer comment on a rangé le système en lignes (une ligne par équation) numérotées de 1 à n par l'indice i, et en colonnes : les termes correspondant à une même inconnue $x_{j}$ sont alignés verticalement les uns sous les autres. L'indice j varie de 1 à p. Il y a donc p colonnes à gauche des signes d'égalité, plus une colonne supplémentaire à droite pour le second membre. La notation avec double indice $a_{ij}$ correspond à ce rangement : le premier indice (ici i) est le numéro de ligne et le second indice (ici j) est le numéro de colonne. Il est extrêmement important de toujours respecter cette convention.

Dans l'exemple 4, on a n=2 (nombre d'équations = nombre de lignes), p=3 (nombre d'inconnues = nombre de colonnes à gauche du signe =) et $a_{11}=1$, $a_{12}=-3$, $a_{13}=1$, $a_{21}=-2$, $a_{22}=4$, $a_{23}=-3$, $b_{1}=1$ et $b_{2}=9$.

### Définition 3.

Une solution du système linéaire est une liste de p nombres réels $(s_{1}, s_{2}, \ldots, s_{p})$ (un p-uplet) tels que si l'on substitue $s_{1}$ pour $x_{1}$, $s_{2}$ pour $x_{2}$, etc., dans le système linéaire, on obtient une égalité. L'ensemble des solutions du système est l'ensemble de tous ces p-uplets.

### Exemple 5.

Le système

$$
\left\{ \begin{array}{r c l r c l} x_{1} & - & 3 x_{2} & + & x_{3} & = & 1 \\ -2 x_{1} & + & 4 x_{2} & - & 3 x_{3} & = & 9 \end{array} \right.
$$

admet comme solution $(-18,-6,1)$, c'est-à-dire

$$
x_{1} = -18, \qquad x_{2} = -6, \qquad x_{3} = 1.
$$

Par contre, (7, 2, 0) ne satisfait que la première équation. Ce n'est donc pas une solution du système.

En règle générale, on s'attache à déterminer l'ensemble des solutions d'un système linéaire. C'est ce que l'on appelle résoudre le système linéaire. Ceci amène à poser la définition suivante.

### Définition 4.

On dit que deux systèmes linéaires sont équivalents s'ils ont le même ensemble de solutions.

À partir de là, le jeu pour résoudre un système linéaire donné consistera à le transformer en un système équivalent dont la résolution sera plus simple que celle du système de départ. Nous verrons plus loin comment procéder de façon systématique pour arriver à ce but.

<!-- p. 6 -->
### 2.2. Différents types de systèmes

Voici un résultat théorique important pour les systèmes linéaires.

### Théorème 1.

Un système d'équations linéaires n'a soit aucune solution, soit une seule solution, soit une infinité de solutions.

En particulier, si vous trouvez 2 solutions différentes à un système linéaire, alors c'est que vous pouvez en trouver une infinité ! Un système linéaire qui n'a aucune solution est dit incompatible. La preuve de ce théorème sera vue dans un chapitre ultérieur (« Matrices »).

### 2.3. Systèmes homogènes

Un cas particulier important est celui des systèmes homogènes, pour lesquels $b_{1}=b_{2}=\cdots=b_{n}=0$, c'est-à-dire dont le second membre est nul. De tels systèmes sont toujours compatibles car ils admettent toujours la solution $s_{1}=s_{2}=\cdots=s_{p}=0$. Cette solution est appelée solution triviale. Géométriquement, dans le cas $2\times2$, un système homogène correspond à deux droites qui passent par l'origine, $(0,0)$ étant donc toujours solution.

Mini-exercices.

1. Écrire un système linéaire de 4 équations et 3 inconnues qui n'a aucune solution. Idem avec une infinité de solution. Idem avec une solution unique.

2. Résoudre le système à n équations et n inconnues dont les équations sont $(L_{i}): x_{i}-x_{i+1}=1$ pour $i=1,\ldots,n-1$ et $(L_{n}): x_{n}=1$.

3. Résoudre les systèmes suivants :
