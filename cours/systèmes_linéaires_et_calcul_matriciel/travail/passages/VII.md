# Dossier de la partie VII

## Plan

I. Matrices et combinaisons linéaires
II. Produit matriciel et transposition
III. Opérations élémentaires et systèmes linéaires
IV. Résolution des systèmes linéaires
V. Matrices carrées
VI. Matrices inversibles
VII. Opérations élémentaires et calcul de l'inverse
  A. Opérations élémentaires et inversibilité
    1. Conservation de l'inversibilité
    2. Forme échelonnée réduite et inversibilité
    3. Transformation en la matrice identité
  B. Calcul de l'inverse
    1. Choix de la méthode
    2. Par résolution d'un système
    3. Par opérations élémentaires
    4. Par une relation polynomiale
  C. Matrices diagonales et triangulaires inversibles
    1. Matrices diagonales
    2. Matrices triangulaires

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
| VII | forme échelonnée réduite de A | $U$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | toutes | K est R ou C (L2 dit « un corps ») ; n, p, q, r sont des entiers non nuls |
| D2 | toutes | toutes | un exemple réel de L7 s'énonce dans R ; les résultats généraux s'énoncent dans K |
| D3 | III, IV, VII | R87, R84, R125 | une dilatation a toujours un coefficient non nul ; une transvection et un échange ont toujours i différent de j |
| D4 | III, VII | R91 | multiplier à droite par la matrice de transvection d'indice (i,j) fait C_j reçoit C_j plus lambda C_i : l'ordre des indices s'inverse par rapport aux lignes |
| D12 | V, VII | R220, R327 | les énoncés sur les triangulaires se prouvent pour les supérieures, puis se transposent |
| D14 | VI, VII | R304, R282 | l'inversibilité d'un seul côté est démontrée ou énoncée en VII ; en VI, on vérifie toujours les deux produits |
| D15 | VII | R305, R306 | ordre imposé : sous-matrice inversible, puis transformation en l'identité, puis calcul de l'inverse, puis triangulaires |
| D16 | VII | R315, R316 | pour calculer un inverse, on opère seulement sur les lignes ou seulement sur les colonnes, et on reporte les opérations dans le même ordre |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| calcul-matriciel-et-systeme-lineaire-p31-1.jpg | matrice pendant l'annulation des coefficients au-dessus de la diagonale | R306 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-527 | K désigne R ou C ; n et p sont des entiers non nuls |
| L2:l1-1208 | K désigne un corps, par exemple R ou C |
| L2:l860-909 | A est carrée de taille n, U est sa forme échelonnée réduite et E le produit de matrices d'opérations tel que EA = U |
| L3:l1-838 | K désigne R ou C ; n, p, q, r, s sont des entiers non nuls |
| L4:l27-1423 | K désigne R ou C ; n et p sont des entiers non nuls |
| L5:l27-1472 | K désigne R ou C ; n et p sont des entiers non nuls |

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

## Erreurs des sources déjà repérées

ERREUR | R308 | - | L1 p.7 | chaque méthode permet de savoir si A est inversible ou non | la relation polynomiale ne conclut que si le terme constant est non nul | I_n vérifie A² - A = 0 et est inversible
ERREUR | R319 | - | L1 p.9 | première opération notée L2 échangée avec L2 | L1 échangée avec L2 | les deux premières lignes sont échangées
ERREUR | R319 | - | L1 p.9 | coefficient (1,3) égal à 1 après L1 moins L3 | coefficient (1,3) égal à 0 | la matrice suivante a bien 0
ERREUR | R323 | - | L4 p.24, L5 p.24 | dernière opération L3 reçoit L3 + L1 + L2 écrite deux fois | L1 reçoit -L1 et L2 reçoit -L2 | les deux premières lignes changent de signe

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R296 | Inverser une opération élémentaire | remarque | L4:l966-972,L5:l1014-1020 | VII.A.1 | mixte |
| R297 | Les matrices d'opérations élémentaires sont inversibles | proposition + preuve | L2:l677,L4:l954-956,L5:l1002-1004,L4:l958-964,L5:l1006-1012 | VII.A.1 | mixte |
| R298 | Les opérations élémentaires conservent l'inversibilité | corollaire + preuve | L4:l976-978,L5:l1024-1026,L4:l980,L5:l1028 | VII.A.1 | mixte |
| R299 | Montrer la non-inversibilité par opérations élémentaires | méthode | L3:l703-705 | VII.A.1 | garder L3 |
| R300 | Matrice non inversible par opérations sur les lignes, première matrice | exemple | L1:l477-484 | VII.A.1 | garder L1 |
| R301 | Matrice non inversible par opérations sur les lignes, seconde matrice | exemple | L3:l714-716 | VII.A.1 | garder L3 |
| R302 | Inversible si et seulement si la forme échelonnée réduite est l'identité | théorème + preuve | L2:l862-864,L2:l866-876 | VII.A.2 | garder L2 |
| R303 | Équivalence : inversible, homogène à solution unique, tout second membre | corollaire + preuve | L2:l885-893,L2:l895-909 | VII.A.2 | garder L2 |
| R304 | Inversibilité à gauche ou à droite | théorème | L1:l192-194,L2:l381 | VII.A.2 | mixte |
| R305 | Première colonne nulle sous le premier coefficient : sous-matrice inversible | lemme + preuve | L4:l1036-1050,L5:l1082-1096,L4:l1340-1370,L5:l1386-1417 | VII.A.3 | mixte |
| R306 | Une matrice inversible se transforme en l'identité | proposition + preuve | L4:l1052-1058,L5:l1098-1104,L4:l1372-1403,L4:l1405,L5:l1419-1452 | VII.A.3 | mixte |
| R307 | Inverse comme produit de matrices d'opérations | propriété | L1:l360-374,L2:l879-883,L3:l707-709,L4:l1061-1070,L5:l1107-1116 | VII.A.3 | mixte |
| R308 | Choisir une méthode de calcul de l'inverse | méthode | L1:l309-319 | VII.B.1 | garder L1 |
| R309 | Prouver seulement qu'une matrice est inversible | méthode | L1:l466-475 | VII.B.1 | garder L1 |
| R310 | Inverser en résolvant AX = Y | méthode | L1:l321-335,L3:l583,L4:l1007-1013,L5:l1053-1059 | VII.B.2 | mixte |
| R311 | Inverse par système, matrice de première ligne (3 2 -1) | exemple | L1:l338-355 | VII.B.2 | garder L1 |
| R312 | Inverse par système, matrice de première ligne (2 3 1) | exemple | L3:l585-593 | VII.B.2 | garder L3 |
| R313 | Inverse par système, matrice de première ligne (1 1 1) | exemple | L4:l1016-1032,L5:l1062-1076 | VII.B.2 | mixte |
| R314 | Matrice non inversible vue par le système | exemple | L3:l595-603 | VII.B.2 | garder L3 |
| R315 | Inverser par opérations élémentaires sur les lignes | méthode | L1:l377-389,L2:l511-526,L3:l707-709,L4:l1073,L5:l1121 | VII.B.3 | mixte |
| R316 | Les opérations élémentaires ne commutent pas en général | mise en garde | L4:l1085,L5:l1133 | VII.B.3 | mixte |
| R317 | Comparaison entre système et opérations élémentaires | remarque | L4:l1088-1090,L5:l1138-1140 | VII.B.3 | mixte |
| R318 | S'écarter du pivot quand c'est plus rapide | remarque | L4:l1092,L5:l1142 | VII.B.3 | mixte |
| R319 | Inverse par Gauss-Jordan, matrice de première ligne (3 2 -1) | exemple | L1:l391-429 | VII.B.3 | garder L1 ; à compléter : première opération L1 avec L2, et -1, 1, 0 en position (1,3) après L1 moins L3 |
| R320 | Inverse par la méthode de Gauss, matrice de première ligne (1 2 1) | exemple | L2:l528-587 | VII.B.3 | garder L2 |
| R321 | Inverse par opérations comparé au système | exemple | L3:l718-796 | VII.B.3 | garder L3 |
| R322 | Inverse par opérations, matrice de première ligne (1 1 1) | exemple | L4:l1075-1081,L5:l1123-1129 | VII.B.3 | mixte |
| R323 | Inverse avec une ligne remplie de 1 | exemple | L4:l1094-1102,L5:l1144-1154 | VII.B.3 | mixte ; à compléter : dernière étape, changer le signe des lignes 1 et 2 |
| R324 | Inverse par une relation polynomiale | méthode | L1:l432-448 | VII.B.4 | garder L1 |
| R325 | Inverse par une relation polynomiale de degré 3 | exemple | L1:l450-462 | VII.B.4 | garder L1 |
| R326 | Inversibilité et inverse d'une matrice diagonale | propriété + preuve | L1:l186-190,L3:l568-570,L4:l897-905,L5:l921-929,L3:l572 | VII.C.1 | mixte |
| R327 | Inversibilité d'une matrice triangulaire | théorème + preuve | L1:l180-184,L2:l987-989,L3:l801-803,L4:l1109-1113,L5:l1161-1165,L4:l1407-1415,L5:l1456-1464 | VII.C.2 | mixte |
| R328 | Inversibilité d'une triangulaire par la forme échelonnée réduite | preuve | L2:l991-1003 | VII.C.2 | autre preuve de R327 |
| R329 | Inversibilité et inverse d'une triangulaire par opérations sur les colonnes | preuve | L3:l805-834 | VII.C.2 | autre preuve de R327 |
| R330 | Inverse d'une matrice triangulaire et ses coefficients diagonaux | proposition + preuve | L1:l180-184,L3:l801-803,L4:l1115-1121,L5:l1167-1173,L4:l1417-1423,L5:l1466-1472 | VII.C.2 | mixte |
| R331 | Sous-groupes de matrices triangulaires inversibles | remarque | L4:l1123 | VII.C.2 | HP PT/PTSI |
| R332 | Étudier l'inversibilité en se ramenant à une triangulaire | méthode | L4:l1125,L5:l1175 | VII.C.2 | mixte |
| R333 | Inversibilité d'une matrice selon deux paramètres | exemple | L4:l1127,L5:l1177 | VII.C.2 | mixte |

# Extraits des sources

## L1 p. 4, lignes 172-202
- Si $A$ et $B$ sont inversibles, alors $A \times B$ est inversible et $(A \times B)^{-1} = B^{-1} \times A^{-1}$

Théorème 12.11.— Lien fondamental avec les systèmes de Cramer —. Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ et $B \in \mathcal{M}_{n,1}(\mathbb{K})$. On note $(S)$ le système $(S) A \times X = B$.

(S) est un système de Cramer si et seulement si A est inversible.

Dans ce cas, l'unique solution de $(S)$ est $A^{-1} \times B$.

Corollaire 12.12.— Cas des matrices triangulaires —. Soit $T \in \mathcal{M}_n(\mathbb{K})$, une matrice triangulaire supérieure (resp. inférieure).

$T$ est inversible si et seulement si ses coefficients diagonaux sont tous non nuls.

En ce cas, $T^{-1}$ est triangulaire supérieure (resp. inférieure).

Corollaire 12.13.— Cas des matrices diagonales —. Soit $D = \text{Diag}(\lambda_1, \ldots, \lambda_n)$ une matricce diagonale.

$D$ est inversible si et seulement si ses coefficients diagonaux sont tous non nuls.

En ce cas, $D^{-1} = \text{Diag}(\lambda_1^{-1}, \ldots, \lambda_n^{-1})$.

### Théorème 12.14.— Inversibilité à gauche ou à droite —. Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Alors

$A$ est inversible si et seulement si il existe $B \in \mathcal{M}_n(\mathbb{K})$ telle que $A \times B = I_n$ ou $B \times A = I_n$.

<!-- p. 5 -->
## Méthodes

### Produit de deux matrices

### Disposition pratique pour le produit

## L1 p. 7, lignes 301-492
$$
A^{p} = \frac {1}{3} (4^{p} - 1) A + \frac {4}{3} (1 - 4^{p - 1}) I_{3} = \frac {1}{3} \left( \begin{array}{l l l} 4^{p} + 2 & 4^{p} - 1 & 4^{p} - 1 \\ 4^{p} - 1 & 4^{p} + 2 & 4^{p} - 1 \\ 4^{p} - 1 & 4^{p} - 1 & 4^{p} + 2 \end{array} \right).
$$

Mise en œuvre : exercice 12.5, exercice 12.6 et les exercices de 12.12 à 12.14.

### Matrices carrées inversibles

### Méthodes de calcul pratique de l'inverse

Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice carrée. Pour vérifier l'inversibilité et calculer l'inverse de $A$, il existe plusieurs méthodes :

▶ le point de vue système d'équations linéaires ;

▶ la méthode de Gauss-Jordan ;

▶ l'utilisation d'une relation polynomiale.

Chacune de ces méthodes permet de savoir si A est inversible ou pas et donne, le cas échéant, une formule pour l'inverse. En pratique, on utilise couramment l'une ou l'autre des deux premières.

### Point de vue systèmes d'équations linéaires

D'après le théorème 12.11, $A$ est inversible si et seulement si le système $A \times X = B$ est de Cramer. De plus, si tel est le cas, l'unique solution de ce système est $A^{-1} \times B$.

### Méthode 12.3.— Le point de vue SEL

Pour un n-uplet de paramètres $Y = (y_{1}, \ldots, y_{n})$, on résout le système (S) $A \times X = Y$.

1 On échelonne (S) par l'algorithme de Gauss-Jordan. Deux cas se présentent :

▶ si (S) n'est pas de Cramer, A n'est pas inversible.

▶ si (S) est de Cramer A est inversible. De plus,

② L'unique solution de $(S)$ s'exprime en fonction des paramètres $y_{1},\ldots,y_{n}:X=A^{-1}\times Y$ ③ On détermine $A^{-1}$ par identification.

<!-- p. 8 -->
Exemple : appliquons cette méthode pour calculer l'inverse de la matrice $A = \left( \begin{array}{rrr} 3 & 2 & -1 \\ 1 & -1 & 1 \\ 2 & -2 & 1 \end{array} \right)$

① Échelonnons le système (S) $A \times X = Y$ à l'aide de la méthode du pivot de Gauss.

$$
\begin{array}{l l} (S) & \Longleftrightarrow \quad \left\{ \begin{array}{ccc} 3 x_{1} & + 2 x_{2} & -x_{3} = y_{1} \\ x_{1} & -x_{2} & + x_{3} = y_{2} \\ 2 x_{1} & -2 x_{2} & + x_{3} = y_{3} \end{array} \right. \\ & \Longleftrightarrow \quad \left\{ \begin{array}{ccc} 1 x_{1} & -x_{2} & + x_{3} = y_{2} \\ 3 x_{1} & + 2 x_{2} & -x_{3} = y_{1} \\ 2 x_{1} & -2 x_{2} & + x_{3} = y_{3} \end{array} \right. \\ & \Longleftrightarrow \quad \left\{ \begin{array}{ccc} 1 x_{1} & -x_{2} & + x_{3} = y_{2} \\ & 5 x_{2} & -4 x_{3} = y_{1} - 3 y_{2} \\ & & -1 x_{3} = y_{3} - 2 y_{2} \end{array} \right. \end{array}
$$

② Pour tout second membre $Y = (y_{1}, y_{2}, y_{3})$, le système (S) admet une unique solution : il est de Cramer et par conséquent A est inversible. La solution s'exprime en fonction des paramètres $(y_{1}, y_{2}, y_{3})$ :

$$
\begin{array}{l l} (S) & \Longleftrightarrow \quad \left\{ \begin{array}{ccc} x_{1} = 1 / 5 y_{1} & + 1 / 5 y_{3} \\ x_{2} = 1 / 5 y_{1} & + y_{2} & -4 / 5 y_{3} \\ x_{3} = & 2 y_{2} & -y_{3} \end{array} \right. \\ & \Longleftrightarrow \quad \binom{x_{1}}{x_{2}} = A^{-1} \times \binom{y_{1}}{y_{2}} \\ & \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad
$$

3 Il ne reste plus qu'à lire les coefficients de la matrice $A^{-1}$. Par identification, on trouve

$$
A^{-1} = \frac {1}{5} \left( \begin{array}{ccc} 1 & 0 & 1 \\ 1 & 5 & -4 \\ 0 & 10 & -5 \end{array} \right)
$$

Mise en œuvre : exercice 12.7 et exercice 12.8.

### Algorithm de Gauss-Jordan

D'après le théorème 12.14, pour qu'une matrice carrée $A$ soit inversible il est nécessaire et suffisant de trouver une matrice $L$ telle que

$$
L \times A = I_{n}
$$

La méthode de Gauss-Jordan consiste à transformer par une suite d'opérations élémentaires sur ses lignes, la matrice A en l'identité. Comme chaque opération élémentaire sur les lignes de A revient à multiplier A à gauche par une matrice inversible (proposition 12.5), on obtient :

$$
\underbrace {L_{p} \times L_{p - 1} \times \cdots \times L_{1}}_{L} \times A = I_{n}
$$

En ce cas, A est inversible et $A^{-1} = L_{p} \times L_{p-1} \times \cdots \times L_{1}$, ce qui revient à dire que cette même suite d'opérations élémentaires sur les lignes transforme $I_{n}$ en $A^{-1}$.

<!-- p. 9 -->
### Méthode 12.4.— Algorithme de Gauss-Jordan

Pour vérifier l'inversibilité et calculer le cas échéant l'inverse de $A \in \mathcal{M}_{n}(\mathbb{K})$ par l'algorithme de Gauss-Jordan, on effectue des opérations élémentaires sur les lignes d'une matrice à n lignes et 2n colonnes.

① Au départ, on forme la matrice schématisée par ( $A \mid I_{n}$ ), le symbole | étant juste une barrière virtuelle qui permet de distinguer les deux parties importantes de la matrice;

② Par une suite d'opérations élémentaires sur les lignes de la matrice augmentée (sans se soucier de la barrière virtuelle), on transforme la partie gauche de la matrice augmentée en une matrice échelonnée par lignes T. Deux cas se présentent :

▶ s'il y a des zéros sur la diagonale de T, cette matrice n'est pas inversible et A non plus ;

▶ si T a tous ses coefficients diagonaux non nuls, elle est inversible et A aussi. En ce cas, on poursuit le calcul.

3 Par opérations sur les lignes, on transforme les matrices de la partie gauche de la matrice augmentée jusqu'à arriver à $I_n$. La matrice correspondante dans la partie droite est $A^{-1}$.

Exemple : reprenons l'exemple précédent, $A = \begin{pmatrix} 3 & 2 & -1 \\ 1 & -1 & 1 \\ 2 & -2 & 1 \end{pmatrix}$.

$$
\left( \begin{array}{r r r r r r} 3 & 2 & -1 & 1 & 0 & 0 \\ 1 & -1 & 1 & 0 & 1 & 0 \\ 2 & -2 & 1 & 0 & 0 & 1 \end{array} \right)
$$

$$
L_{2} \leftrightarrow L_{2} \quad \left( \begin{array}{cccccc} 1 & -1 & 1 & 0 & 1 & 0 \\ 3 & 2 & -1 & 1 & 0 & 0 \\ 2 & -2 & 1 & 0 & 0 & 1 \end{array} \right)
$$

$$
\begin{array}{l} L_{2} \leftarrow L_{2} - 3 L_{1} \\ L_{3} \leftarrow L_{3} - 2 L_{1} \end{array} \quad \left( \begin{array}{cccccc} 1 & -1 & 1 & 0 & 1 & 0 \\ 0 & 5 & -4 & 1 & -3 & 0 \\ 0 & 0 & -1 & 0 & -2 & 1 \end{array} \right)
$$

$$
L_{3} \leftarrow - L_{3}
$$

$$
\left( \begin{array}{cccccc} 1 & -1 & 1 & 0 & 1 & 0 \\ 0 & 5 & -4 & 1 & -3 & 0 \\ 0 & 0 & 1 & 0 & 2 & -1 \end{array} \right)
$$

$$
\begin{array}{l} L_{1} \leftarrow L_{1} - L_{3} \\ L_{2} \leftarrow L_{2} + 4 L_{3} \end{array} \quad \left( \begin{array}{cccccc} 1 & -1 & 1 & 0 & -1 & 1 \\ 0 & 5 & 0 & 1 & 5 & -4 \\ 0 & 0 & 1 & 0 & 2 & -1 \end{array} \right)
$$

$$
L_{2} \leftarrow \frac {1}{5} L_{2}
$$

$$
\left( \begin{array}{cccccc} 1 & -1 & 0 & 0 & -1 & 1 \\ 0 & 1 & 0 & \frac {1}{5} & 1 & -\frac {4}{5} \\ 0 & 0 & 1 & 0 & 2 & -1 \end{array} \right)
$$

$$
L_{1} \leftarrow L_{1} + L_{2} \quad \left( \begin{array}{cccccc} 1 & 0 & 0 & \frac {1}{5} & 0 & \frac {1}{5} \\ 0 & 1 & 0 & \frac {1}{5} & 1 & -\frac {4}{5} \\ 0 & 0 & 1 & 0 & 2 & -1 \end{array} \right)
$$

Ainsi, A est inversible et nous retrouvons l'expression de $A^{-1}$ précédemment obtenue.

<!-- p. 10 -->
### Utilisation d'une relation polynomiale

On suppose que $A$ vérifie une relation (polynomiale) de la forme

$$
a_{p} A^{p} + \dots + a_{1} A + a_{0} I_{n} = O_{n}\tag{12.1}
$$

(12.1)

Cette relation polynomiale permet lorsque $a_{0} \neq 0$ de calculer l'inverse de $A$.

Méthode 12.5.— Utilisation d'une relation polynomiale

☐ De la relation (12.1), on tire $I_{n}=\frac{-1}{a_{0}}\sum_{k=1}^{p}a_{k}A^{k}=A\times\left(\frac{-1}{a_{0}}\sum_{k=0}^{p-1}a_{k+1}A^{k}\right)$.

2 On conclut avec le théorème 12.14 que $A$ est inversible et $A^{-1} = \frac{-1}{a_0}\sum_{k=0}^{p-1}a_{k+1}A^k$

Exemple : considérons la matrice A définie plus haut. Nous allons déterminer l'inverse de A en exploitant la relation polynomiale $A^{3} - 3A^{2} + A - 5I_{3} = O_{3}$.

Calculons tout d'abord $A$, $A^{2}$, $A^{3}$ :

$$
\left( \begin{array}{r r r} 3 & 2 & -1 \\ 1 & -1 & 1 \\ 2 & -2 & 1 \end{array} \right) \left( \begin{array}{r r r} 3 & 2 & -1 \\ 1 & -1 & 1 \\ 2 & -2 & 1 \end{array} \right)
$$

$$
A = \left( \begin{array}{r r r} 3 & 2 & -1 \\ 1 & -1 & 1 \\ 2 & -2 & 1 \end{array} \right) \left( \begin{array}{r r r} 9 & 6 & -2 \\ 4 & 1 & -1 \\ 6 & 4 & -3 \end{array} \right) \left( \begin{array}{r r r} 2 9 & 1 6 & -5 \\ 1 1 & 9 & -4 \\ 1 6 & 1 4 & -5 \end{array} \right)
$$

On vérifie ensuite que A satisfait effectivement la relation polynomiale $A^{3}-3A^{2}+A-5I_{3}=O_{3}$, d'où l'on tire $A^{-1}=\frac{1}{5}(A^{2}-3A+I_{3})=\frac{1}{5}\begin{pmatrix}1&0&1\\1&5&-4\\0&10&-5\end{pmatrix}$.

Mise en œuvre : exercice 12.8.

### Méthodes pour établir l'inversibilité d'une matrice

Les méthodes précédentes permettent d'établir l'inversibilité et de calculer 'inverse de A. Lorsqu'on souhaite seulement savoir si une matrice est inversible, d'autres méthodes plus simples existent :

Méthode 12.6.— Comment prouver qu'une matrice est inversible
Outre les méthodes précédentes, pour montrer que $A \in \mathcal{M}_{n}(\mathbb{K})$ est inversible, on peut

▶ montrer que le système linéaire homogène $A \times X = O_{n,1}$ est de Cramer ;

- montrer (par opérations élémentaires) que $A$ équivaut (en lignes) à une matrice inversible.

Exemple : soit $A = \begin{pmatrix} 1 & 1 & 1 \\ 4 & 1 & -2 \\ 5 & 1 & -3 \end{pmatrix}$. Pour étudier l'inversibilité de A, on effectue des opérations élémentaires sur les lignes de la matrice A. Chacune de ces opérations se traduit par la multiplication à gauche par une matrice inversible. En vertu du théorème 12.14, ces opérations préservent l'inversibilité de la matrice.

<!-- p. 11 -->
$$
\left( \begin{array}{ccc} 1 & 1 & 1 \\ 4 & 1 & -2 \\ 5 & 1 & -3 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 1 & 1 \\ 0 & -3 & -6 \\ 0 & -4 & -8 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & -4 & -8 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{array} \right)
$$

Cette dernière matrice est triangulaire et possède un coefficient nul sur la diagonale : elle n'est pas inversible. Donc A n'est pas inversible.

Notation : ici $A \sim B$ signifie que $B$ s'obtient à partir de $A$ en lui appliquant un nombre fini d'opérations élémentaires sur les lignes ou sur les colonnes.

Mise en œuvre : exercice 12.7, exercice 12.9 et exercice 12.11.

### Matrices et suites numériques

### Suites géométriques de matrices colonnes

## L2 p. 8, lignes 373-389
Soit A une matrice carrée de taille $n \times n$. S'il existe une matrice carrée B de taille $n \times n$ telle que

$$
A B = I \quad \text { et } \quad B A = I,
$$

on dit que A est $\text{inversible}$. On appelle B l'inverse de A et on la note $A^{-1}$.

On verra plus tard qu'il suffit en fait de vérifier une seule des conditions AB = I ou bien BA = I.

- Plus généralement, quand $A$ est inversible, pour tout $p \in \mathbb{N}$, on note :

$$
A^{-p} = (A^{-1})^{p} = \underbrace {A^{-1} A^{-1} \cdots A^{-1}}_{p \text { facteurs }}.
$$

- L'ensemble des matrices inversibles de $M_{n}(\mathbb{K})$ est noté $GL_{n}(\mathbb{K})$.

## L2 p. 10, lignes 503-595
Si $ad - bc \neq 0$, alors A est inversible et

$$
\boxed {A^{-1} = \frac {1}{a d - b c} \left( \begin{array}{cc} d & -b \\ -c & a \end{array} \right)}
$$

Démonstration. On vérifie que si $B = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ alors $AB = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$. Idem pour BA.

### 4.2. Méthode de Gauss pour inverser les matrices

La méthode pour inverser une matrice A consiste à faire des opérations élémentaires sur les lignes de la matrice A jusqu'à la transformer en la matrice identité I. On fait simultanément les mêmes opérations élémentaires en partant de la matrice I. On aboutit alors à une matrice qui est $A^{-1}$. La preuve sera vue dans la section suivante.

En pratique, on fait les deux opérations en même temps en adoptant la disposition suivante : à côté de la matrice A que l'on veut inverser, on rajoute la matrice identité pour former un tableau $(A \mid I)$. Sur les lignes de cette matrice augmentée, on effectue des opérations élémentaires jusqu'à obtenir le tableau $(I \mid B)$. Et alors $B = A^{-1}$.

<!-- p. 11 -->
Ces opérations élémentaires sur les lignes sont :

1. $L_{i} \leftarrow \lambda L_{i}$ avec $\lambda \neq 0$ : on peut multiplier une ligne par un réel non nul (ou un élément de K $\setminus \{0\}$ ).

2. $L_{i} \leftarrow L_{i} + \lambda L_{j}$ avec $\lambda \in K$ (et $j \neq i$ ): on peut ajouter à la ligne $L_{i}$ un multiple d'une autre ligne $L_{j}$.

3. $L_{i} \leftrightarrow L_{j}$ : on peut échanger deux lignes.

N'oubliez pas : tout ce que vous faites sur la partie gauche de la matrice augmentée, vous devez aussi le faire sur la partie droite.

### 4.3. Un exemple

Calculons l'inverse de $A = \left( \begin{array}{ccc}1 & 2 & 1\\ 4 & 0 & -1\\ -1 & 2 & 2 \end{array} \right)$.

Voici la matrice augmentée, avec les lignes numérotées :

$$
(A \mid I) = \left( \begin{array}{cccccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 4 & 0 & -1 & 0 & 1 & 0 \\ -1 & 2 & 2 & 0 & 0 & 1 \end{array} \right) \begin{array}{c} L_{1} \\ L_{2} \\ L_{3} \end{array}
$$

On applique la méthode de Gauss pour faire apparaître des 0 sur la première colonne, d'abord sur la deuxième ligne par l'opération élémentaire $L_{2} \leftarrow L_{2} - 4L_{1}$ qui conduit à la matrice augmentée :

$$
\left( \begin{array}{cccccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & -8 & -5 & -4 & 1 & 0 \\ -1 & 2 & 2 & 0 & 0 & 1 \end{array} \right) L_{2} \gets L_{2} - 4 L_{1}
$$

Puis un 0 sur la première colonne, à la troisième ligne, avec $L_{3} \leftarrow L_{3} + L_{1}$ :

$$
\left( \begin{array}{cccccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & -8 & -5 & -4 & 1 & 0 \\ 0 & 4 & 3 & 1 & 0 & 1 \end{array} \right)_{L_{3} \leftarrow L_{3} + L_{1}}
$$

On multiplie la ligne $L_{2}$ afin qu'elle commence par 1 :

$$
\left( \begin{array}{cccccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & \frac {5}{8} & \frac {1}{2} & -\frac {1}{8} & 0 \\ 0 & 4 & 3 & 1 & 0 & 1 \end{array} \right) L_{2} \longleftarrow - \frac {1}{8} L_{2}
$$

On continue afin de faire apparaître des 0 partout sous la diagonale, et on multiplie la ligne $L_{3}$. Ce qui termine la première partie de la méthode de Gauss :

$$
\left( \begin{array}{cccccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & \frac {5}{8} & \frac {1}{2} & -\frac {1}{8} & 0 \\ 0 & 0 & \frac {1}{2} & -1 & \frac {1}{2} & 1 \end{array} \right)_{L_{3} \leftarrow L_{3} - 4 L_{2}}
$$

puis

$$
\left( \begin{array}{cccccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & \frac {5}{8} & \frac {1}{2} & -\frac {1}{8} & 0 \\ 0 & 0 & 1 & -2 & 1 & 2 \end{array} \right)_{L_{3} \leftarrow 2 L_{3}}
$$

Il ne reste plus qu'à « remonter » pour faire apparaître des zéros au-dessus de la diagonale :

$$
\left( \begin{array}{cccccc} 1 & 2 & 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & \frac {7}{4} & -\frac {3}{4} & -\frac {5}{4} \\ 0 & 0 & 1 & -2 & 1 & 2 \end{array} \right) L_{2} \leftarrow L_{2} - \frac {5}{8} L_{3}
$$

<!-- p. 12 -->
puis

$$
\left( \begin{array}{cccccc} 1 & 0 & 0 & -\frac {1}{2} & \frac {1}{2} & \frac {1}{2} \\ 0 & 1 & 0 & \frac {7}{4} & -\frac {3}{4} & -\frac {5}{4} \\ 0 & 0 & 1 & -2 & 1 & 2 \end{array} \right) L_{1} \leftarrow L_{1} - 2 L_{2} - L_{3}
$$

Ainsi l'inverse de A est la matrice obtenue à droite et après avoir factorisé tous les coefficients par $\frac{1}{4}$, on a obtenu :

$$
A^{-1} = \frac {1}{4} \left( \begin{array}{ccc} - 2 & 2 & 2 \\ 7 & -3 & -5 \\ -8 & 4 & 8 \end{array} \right)
$$

Pour se rassurer sur ses calculs, on n'oublie pas de vérifier rapidement que $A \times A^{-1} = I$.

Mini-exercices.

1. Si possible calculer l'inverse des matrices: $\left( \begin{array}{cc}3 & 1\\ 7 & 2 \end{array} \right),\left( \begin{array}{cc}2 & -3\\ -5 & 4 \end{array} \right),\left( \begin{array}{cc}0 & 2\\ 3 & 0 \end{array} \right),\left( \begin{array}{cc}\alpha +1 & 1\\ 2 & \alpha \end{array} \right)$.

2. Soit $A(\theta) = \left( \begin{array}{cc}\cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right)$. Calculer $A(\theta)^{-1}$.

3. Calculer l'inverse des matrices: $\left( \begin{array}{ccc}1 & 3 & 0\\ 2 & 1 & -1\\ -2 & 1 & 1 \end{array} \right),\left( \begin{array}{ccc}2 & -2 & 1\\ 3 & 0 & 5\\ 1 & 1 & 2 \end{array} \right),\left( \begin{array}{cccc}1 & 0 & 1 & 0\\ 0 & 2 & -2 & 0\\ -1 & 2 & 0 & 1\\ 0 & 2 & 1 & 3 \end{array} \right),\left( \begin{array}{cccc}2 & 1 & 1 & 1\\ 1 & 0 & 0 & 1\\ 0 & 1 & -1 & 2\\ 0 & 1 & 1 & 0 \end{array} \right),\left( \begin{array}{cccc}1 & 1 & 1 & 0 \\ 0 & 1 & 2 & 0 \\ -1 & 1 & 2 & 0 \\ 0 & 0 & 0 & 2 \\ 0 & 0 & 0 & 5 \\ 3 \end{array} \right).$

## L2 p. 13, lignes 669-685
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

## L2 p. 17, lignes 854-917
$$
A \sim \left( \begin{array}{cccc} 1 & 0 & -1 & 0 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right)
$$

qui est bien échelonnée et réduite.

### 5.5. Matrices élémentaires et inverse d'une matrice

### Théorème 3.

Soit $A \in M_n(\mathbb{K})$. La matrice $A$ est inversible si et seulement si sa forme échelonnée réduite est la matrice identité $I_n$.

Démonstration. Notons U la forme échelonnée réduite de A. Et notons E le produit de matrices élémentaires tel que EA = U.

$\Longleftarrow \text{Si } U = I_n \text{ alors } EA = I_n. \text{ Ainsi par définition, A est inversible et } A^{-1} = E.$

$\implies$ Nous allons montrer que si $U \neq I_n$, alors A n'est pas inversible.

— Supposons $U \neq I_{n}$. Alors la dernière ligne de $U$ est nulle (sinon il y aurait un pivot sur chaque ligne donc ce serait $I_{n}$ ).

— Cela entraîne que U n'est pas inversible : en effet, pour tout matrice carrée V, la dernière ligne de UV est nulle ; on n'aura donc jamais $UV = I_{n}$.

— Alors, A n'est pas inversible non plus : en effet, si A était inversible, on aurait U = EA et U serait inversible comme produit de matrices inversibles (E est inversible car c'est un produit de matrices élémentaires qui sont inversibles).

<!-- p. 18 -->
### Remarque.

Justifions maintenant notre méthode pour calculer $A^{-1}$.

Nous partons de $(A|I)$ pour arriver par des opérations élémentaires sur les lignes à $(I|B)$. Montrons que $B = A^{-1}$. Faire une opération élémentaire signifie multiplier à gauche par une des matrices élémentaires. Notons E le produit de ces matrices élémentaires. Dire que l'on arrive à la fin du processus à I signifie EA = I. Donc $A^{-1} = E$. Comme on fait les mêmes opérations sur la partie droite du tableau, alors on obtient EI = B. Donc B = E. Conséquence : $B = A^{-1}$.

### Corollaire 1.

Les assertions suivantes sont équivalentes :

(i) La matrice A est inversible.

(ii) Le système linéaire $AX = \begin{pmatrix} 0 \\ \vdots \\ 0 \end{pmatrix}$ a une unique solution $X = \begin{pmatrix} 0 \\ \vdots \\ 0 \end{pmatrix}$.

(iii) Pour tout second membre B, le système linéaire AX = B a une unique solution X.

Démonstration. Nous avons déjà vu (i) $\Longrightarrow$ (ii) et (i) $\Longrightarrow$ (iii).

Nous allons seulement montrer (ii) $\Longrightarrow$ (i). Nous raisonnons par contraposée : nous allons montrer la proposition équivalente non(i) $\Longrightarrow$ non(ii). Si A n'est pas inversible, alors sa forme échelonnée réduite $U$ contient un premier zéro sur sa diagonale, disons à la place $\ell$. Alors $U$ à la forme suivante

$$
\left( \begin{array}{ccccccc} 1 & 0 & \dots & c_{1} & * & \dots & * \\ 0 & \ddots & 0 & \vdots & & \dots & * \\ 0 & 0 & 1 & c_{\ell - 1} & & \dots & * \\ 0 & \dots & 0 & 0 & * & \dots & * \\ 0 & \dots & 0 & 0 & * & \dots & * \\ \vdots & \vdots & \vdots & \dots & 0 & \ddots & \vdots \\ 0 & \dots & & & \dots & 0 & * \end{array} \right).
$$

On note

$$
X = \left( \begin{array}{c} - c_{1} \\ \vdots \\ -c_{\ell - 1} \\ 1 \\ 0 \\ \vdots \\ 0 \end{array} \right).
$$

Alors X n'est pas le vecteur nul, mais UX est le vecteur nul. Comme $A = E^{-1}U$, alors AX est le vecteur nul. Nous avons donc trouvé un vecteur non nul X tel que AX = 0.

### Mini-exercices.

1. Exprimer les systèmes linéaires suivants sous forme matricielle et les résoudre en inversant la matrice :

$$
\left\{ \begin{array}{l} 2 x + 4 y = 7 \\ -2 x + 3 y = -14 \end{array} \right., \quad \left\{ \begin{array}{l} x + z = 1 \\ -2 y + 3 z = 1 \\ x + z = 1 \end{array} \right., \quad \left\{ \begin{array}{l} x + t = \alpha \\ x - 2 y = \beta \\ x + y + t = 2 \\ y + t = 4 \end{array} \right..
$$

## L2 p. 19, lignes 979-1011
Si D est une matrice diagonale, il est très facile de calculer ses puissances $D^{p}$ (par récurrence sur p):

$$
D = \left( \begin{array}{ccccc} \alpha_{1} & 0 & \ldots & \ldots & 0 \\ 0 & \alpha_{2} & 0 & \ldots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ 0 & \ldots & 0 & \alpha_{n - 1} & 0 \\ 0 & \ldots & \ldots & 0 & \alpha_{n} \end{array} \right) \qquad \Longrightarrow \qquad D^{p} = \left( \begin{array}{ccccc} \alpha_{1}^{p} & 0 & \ldots & \ldots & 0 \\ 0 & \alpha_{2}^{p} & 0 & \ldots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ 0 & \ldots & 0 & \alpha_{n - 1}^{p} & 0 \\ 0 & \ldots & \ldots & 0 & \alpha_{n}^{p} \end{array} \right)
$$

<!-- p. 20 -->
### Théorème 4.

Une matrice A de taille $n \times n$, triangulaire, est inversible si et seulement si ses éléments diagonaux sont tous non nuls.

Démonstration. Supposons que A soit triangulaire supérieure.

- Si les éléments de la diagonale sont tous non nuls, alors la matrice A est déjà sous la forme échelonnée. En multipliant chaque ligne i par l'inverse de l'élément diagonal $a_{ii}$, on obtient des 1 sur la diagonale. De ce fait, la forme échelonnée réduite de A sera la matrice identité. Le théorème 3 permet de conclure que A est inversible.

- Inversement, supposons qu'au moins l'un des éléments diagonaux soit nul et notons $a_{\ell \ell}$ le premier élément nul de la diagonale. En multipliant les lignes 1 à $\ell - 1$ par l'inverse de leur élément diagonal, on obtient une matrice de la forme

$$
\left( \begin{array}{ccccccc} 1 & * & \dots & & & \dots & * \\ 0 & \ddots & * & \dots & & \dots & * \\ 0 & 0 & 1 & * & & \dots & * \\ 0 & \dots & 0 & 0 & * & \dots & * \\ 0 & \dots & 0 & 0 & * & \dots & * \\ \vdots & \vdots & \vdots & \dots & 0 & \ddots & \vdots \\ 0 & \dots & & & \dots & 0 & * \end{array} \right).
$$

Il est alors clair que la colonne numéro $\ell$ de la forme échelonnée réduite ne contiendra pas de 1 comme pivot. La forme échelonnée réduite de A ne peut donc pas être $I_{n}$ et par le théorème 3, A n'est pas inversible.

Dans le cas d'une matrice triangulaire inférieure, on utilise la transposition (qui fait l'objet de la section suivante) et on obtient une matrice triangulaire supérieure. On applique alors la démonstration ci-dessus.

### 6.2. La transposition

Soit A la matrice de taille $n \times p$

$$
A = \left( \begin{array}{cccc} a_{11} & a_{12} & \ldots & a_{1 p} \\ a_{21} & a_{22} & \ldots & a_{2 p} \\ \vdots & \vdots & & \vdots \\ a_{n 1} & a_{n 2} & \ldots & a_{n p} \end{array} \right).
$$

## L3 p. 10, lignes 560-611
En réalité, la condition proposée est nécessaire et suffisante, mais son caractère nécessaire demande plus de travail et nous l'établirons bien plus tard.

Démonstration Pour plus de clarté, supposons $L_1(A)$ combinaison linéaire des lignes $L_2(A), \ldots, L_n(A)$. Ainsi, $L_1(A) = \sum_{2 \leqslant k \leqslant n} \lambda_k L_k(A)$ pour certains $\lambda_2, \ldots, \lambda_n \in \mathbb{K}$, donc $(1 - \lambda_2 \cdots - \lambda_n) \times A = L_1(A) - \sum_{2 \leqslant k \leqslant n} \lambda_k L_k(A) = (0 \cdots 0)$. Or si $A$ est inversible, on peut multiplier cette égalité par $A^{-1}$ à droite: $(1 - \lambda_1 \cdots - \lambda_n) = (0 \cdots 0)$, mais il en découle que $1 = 0$. Conclusion: $A$ n'est pas inversible.

Exemple La matrice $\begin{pmatrix} 1 & 1 & 0 \\ 2 & 1 & 0 \\ 3 & 2 & 0 \end{pmatrix}$ possède une colonne nulle, donc n'est pas inversible. La matrice $\begin{pmatrix} 0 & 1 & 1 \\ 1 & 4 & 3 \\ 1 & 3 & 2 \end{pmatrix}$ n'est pas inversible car sa deuxième ligne est égale à la somme des deux autres.

Attention! Dans $\mathbb{R}$ et $\mathbb{C}$, 0 est le seul objet qu'on ne peut pas inverser. Dans $\mathcal{M}_n(\mathbb{K})$, l'exemple qui précède montre qu'une matrice non nulle peut ne pas être inversible.

Exemple Que dire de l'inversibilité d'une matrice diagonale? Soient $\alpha_1, \ldots, \alpha_n \in \mathbb{K}$.

diag($\alpha_1, \ldots, \alpha_n$) est inversible si et seulement si $\alpha_k \neq 0$ pour tout $k \in [1, n]$, et dans ce cas: diag($\alpha_1, \ldots, \alpha_n$)$^{-1} =$ diag($\alpha_1^{-1}, \ldots, \alpha_n^{-1}$).

Démonstration Si $\alpha_1, \ldots, \alpha_n$ sont tous non nuls: diag($\alpha_1, \ldots, \alpha_n$) × diag($\alpha_1^{-1}, \ldots, \alpha_n^{-1}$) = diag(1, ..., 1) = $I_n$ et diag($\alpha_1, \ldots, \alpha_n$) × diag($\alpha_1^{-1}, \ldots, \alpha_n^{-1}$) = $I_n$, donc diag($\alpha_1, \ldots, \alpha_n$) est inversible d'inverse diag($\alpha_1^{-1}, \ldots, \alpha_n^{-1}$). Réciproquement, si l'un des nombres $\alpha_1, \ldots, \alpha_n$ est nul, la matrice diag($\alpha_1, \ldots, \alpha_n$) n'est pas inversible car l'une de ses colonnes est nulle.

Théorème (Caractérisation de l'inversibilité en termes de systèmes linéaires) Soit $A \in \mathcal{M}_n(\mathbb{K})$. La matrice $A$ est inversible si et seulement si pour tout second membre $Y \in \mathbb{K}^n$, le système linéaire $Y = AX$ d'inconnue $X \in \mathbb{K}^n$ possède une et une seule solution.

Démonstration Si $A$ est inversible, le système $Y = AX$ est de Cramer pour tout $Y \in \mathbb{K}^n$, donc possède une et une seule solution. Réciproquement, faisons l'hypothèse que le système linéaire $Y = AX$ possède une et une seule solution pour tout $Y \in \mathbb{K}^n$.

— Par hypothèse, le système $C_{j}(I_{n}) = AX$ possède une solution $B_{j}$ pour tout $j \in [1, n]$. En notant B la matrice de colonnes $B_{1}, \ldots, B_{n}: AB = (AB_{1} \cdots AB_{n}) = (C_{1}(I_{n}) \cdots C_{n}(I_{n})) = I_{n}$.

<!-- p. 11 -->
— L'égalité $BA = I_n$ est-elle cependant vraie elle aussi? En tout cas : $A(BA - I_n) = (AB)A - A = I_nA - A = 0$, donc si on lit cette égalité colonne par colonne, $C_j(BA - I_n)$ est solution du système homogène $AX = 0$ pour tout $j \in [[1, n]]$, or ce système ne possède qu'une solution par hypothèse et la colonne nulle en est solution, donc les colonnes de $BA - I_n$ sont toutes nulles. Ainsi $BA - I_n = 0$, i.e. $BA = I_n$, donc cette fois, $A$ est inversible.

Le théorème précédent ramène à la résolution d'un système linéaire la question de savoir si une matrice est inversible et permet en passant, le cas échéant, de calculer son inverse.

Exemple La matrice $\begin{pmatrix}2&3&1\\1&1&2\\1&1&1\end{pmatrix}$ est inversible d'inverse $\begin{pmatrix}-1&-2&5\\1&1&-3\\0&1&-1\end{pmatrix}$.

Démonstration Pour tous $(x,y,z),(a,b,c)\in\mathbb{R}^{3}$ :

$$
\begin{array}{l} \left\{ \begin{array}{ccccccc} 2 x & + & 3 y & + & z & = & a \\ x & + & y & + & 2 z & = & b \\ x & + & y & + & z & = & c \end{array} \right. \qquad \Longleftrightarrow \qquad \left\{ \begin{array}{ccccccccc} x & + & y & + & 2 z & = & b & & L_{2} \leftrightarrow L_{1} \\ 2 x & + & 3 y & + & z & = & a & & (\text {choix d'un pivot} \\ x & + & y & + & z & = & & c & \text {simple de valeur 1}) \end{array} \right. \\ \Longleftrightarrow \qquad \left\{ \begin{array}{cccccccccc} x & + & y & + & 2 z & = & b \\ & y & - & 3 z & = & a & - & 2 b & & L_{2} \leftarrow L_{2} - 2 L_{1} \\ & & z & = & & b & - & c & L_{3} \leftarrow L_{1} - L_{3} \end{array} \right. \\ \Longleftrightarrow \qquad \left\{ \begin{array}{ccccccccc} x & + & y & = & - & b & + & 2 c & L_{1} \leftarrow L_{1} - 2 L_{3} \\ & y & = & a & + & b & - & 3 c & L_{2} \leftarrow L_{2} + 3 L_{3} \\ & z & = & b & - & c \end{array} \right. \\ \Longleftrightarrow \qquad \left\{ \begin{array}{cccccccccc} x & & = & - & a & - & 2 b & + & 5 c & L_{1} \leftarrow L_{1} - L_{2} \\ & y & = & a & + & b & - & 3 c \\ & z & = & b & - & c. \end{array} \right. \end{array}
$$

Nous avons ainsi réussi à résoudre le système linéaire initial POUR TOUT SECOND MEMBRE $(a, b, c)$. Il en découle que $\begin{pmatrix}2 & 3 & 1 \\ 1 & 1 & 2 \\ 1 & 1 & 1\end{pmatrix}$ est inversible et son inverse $\begin{pmatrix}-1 & -2 & 5 \\ 1 & 1 & -3 \\ 0 & 1 & -1\end{pmatrix}$ apparaît naturellement en fin de résolution.

Exemple La matrice $\begin{pmatrix}1&0&-1\\1&2&1\\-1&4&5\end{pmatrix}$ n'est pas inversible.

Démonstration Pour tous $(x,y,z),(a,b,c)\in\mathbb{R}^{3}$ :

$$
\left\{ \begin{array}{ccccccc} x & & & - & z & = & a \\ x & + & 2 y & + & z & = & b \\ -x & + & 4 y & + & 5 z & = & c \end{array} \right. \qquad \Longleftrightarrow \qquad \left\{ \begin{array}{ccccccccccc} x & & - & z & = & a \\ & 2 y & + & 2 z & = & - & a & + & b & & L_{2} \leftarrow L_{2} - L_{1} \\ & 4 y & + & 4 z & = & a & & & + & c & L_{3} \leftarrow L_{1} + L_{3} \end{array} \right. \\ \Longleftrightarrow \qquad \left\{ \begin{array}{ccccccccccc} x & & - & z & = & a \\ & 2 y & + & 2 z & = & - & a & + & b \\ & & 0 & = & & 3 a & - & 2 b & + & c & L_{3} \leftarrow L_{3} - 2 L_{2}. \end{array} \right.
$$

Pour $a = 1$ et $b = c = 0$, le système obtenu n'a pas de solution à cause de sa troisième ligne, donc la matrice étudiée n'est pas inversible.

### 3.2 MATRICES INVERSIBLES DE TAILLE 2

Pour les matrices carrées de taille 2, il est facile de trouver une condition nécessaire et suffisante simple d'inversibilité ainsi qu'une formule d'inversion. Nous généraliserons ces résultats plus tard dans l'année, mais au prix d'un travail important.

Définition-théorème (Déterminant d'une matrice carrée de taille 2) Pour tous $a, b, c, d \in \mathbb{K}$, on appelle déterminant de $\begin{pmatrix} a & c \\ b & d \end{pmatrix}$, noté det $\begin{pmatrix} a & c \\ b & d \end{pmatrix}$ ou $\begin{vmatrix} a & c \\ b & d \end{vmatrix}$, le scalaire $ad - bc$.

(i) Caractérisation de l'inversibilité : La matrice $\begin{pmatrix} a & c \\ b & d \end{pmatrix}$ est inversible si et seulement si $\begin{vmatrix} a & c \\ b & d \end{vmatrix} \neq 0$.

## L3 p. 13, lignes 695-838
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

Démonstration Dans cet exemple, on va tâcher de comprendre en quoi notre nouvelle méthode d'inversibilité n'est qu'une reformulation de la précédente en termes de systèmes linéaires. Sur une copie, concrètement, choisissez la méthode que vous préférez. Pour tous $(x,y,z),(a,b,c)\in\mathbb{R}^{3}$ :

$$
\overbrace {\left( \begin{array}{ccc} 1 & 3 & 1 \\ 1 & 2 & 2 \\ 1 & 2 & 1 \end{array} \right)}^{A}
$$

$$
\left\{ \begin{array}{ccccccc} x & + & 3 y & + & z & = & a \\ x & + & 2 y & + & 2 z & = & b \\ x & + & 2 y & + & z & = \end{array} \right.
$$

$$
\overbrace {\left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right)}^{I_{3}}
$$

$$
\left( \begin{array}{ccc} 1 & 3 & 1 \\ 0 & 1 & -1 \\ 0 & 1 & 0 \end{array} \right) \qquad \qquad \Longleftrightarrow \quad \left\{ \begin{array}{r c c c c c c c c c c} x & + & 3 y & + & z & = & a & & & & \\ & & y & - & z & = & a & - & b & & L_{2} \gets L_{1} - L_{2} \\ & & y & & & = & a & & - & c & L_{3} \gets L_{1} - L_{3} \end{array} \right.
$$

$$
\left( \begin{array}{ccc} 1 & 0 & 0 \\ 1 & -1 & 0 \\ 1 & 0 & -1 \end{array} \right)
$$

$$
\left( \begin{array}{ccc} 1 & 3 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{array} \right)
$$

$$
\Longleftrightarrow \quad \left\{ \begin{array}{r c c c c c c c c} x & + & 3 y & + & z & = & a \\ & & y & - & z & = & a & - & b \\ & & & & z & = & & & b \end{array} \right.
$$

(fin de la dernière ligne : $-\,c$ ; opération $L_3\leftarrow L_3-L_2$)

$$
\left( \begin{array}{ccc} 1 & 0 & 0 \\ 1 & -1 & 0 \\ 0 & 1 & -1 \end{array} \right)
$$

$$
\left( \begin{array}{ccc} 1 & 3 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right)
$$

$\begin{pmatrix}1&3&0\\0&1&0\\0&0&1\end{pmatrix} \iff \left\{\begin{array}{l}x+3y=a-b+c\\y=a-c\\z=b-c\end{array}\right.$ ($L_1\leftarrow L_1-L_3$, $L_2\leftarrow L_2+L_3$) puis $\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}=I_3 \iff \left\{\begin{array}{l}x=-2a-b+4c\\y=a-c\\z=b-c\end{array}\right.$ ($L_1\leftarrow L_1-3L_2$)

$$
\left( \begin{array}{ccc} 1 & -1 & 1 \\ 1 & 0 & -1 \\ 0 & 1 & -1 \end{array} \right)
$$

$$
\left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right)
$$

$$
L_{1} \leftarrow L_{1} - 3 L_{2}
$$

$$
\underbrace {\left( \begin{array}{ccc} - 2 & -1 & 4 \\ 1 & 0 & -1 \\ 0 & 1 & -1 \end{array} \right)}_{A^{-1}}
$$

Transformation de A en $I_{3}$ par des opérations élémentaires SUR LES LIGNES.

Transformation de $I_{3}$ en $A^{-1}$ par report des mêmes opérations élémentaires
qui ont changé A en $I_{3}$.

Sur une copie, on rédige ainsi la première partie du calcul de $A$ vers $I_3$ :

$$
A = \left( \begin{array}{ccc} 1 & 3 & 1 \\ 1 & 2 & 2 \\ 1 & 2 & 1 \end{array} \right) \sim_{\mathrm{L}} \left( \begin{array}{ccc} 1 & 3 & 1 \\ 0 & 1 & -1 \\ 0 & 1 & 0 \end{array} \right) \quad \begin{array}{l} L_{2} \gets L_{1} - L_{2} \\ L_{3} \gets L_{1} - L_{3} \end{array} \quad \sim_{\mathrm{L}} \left( \begin{array}{ccc} 1 & 3 & 1 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{array} \right) \quad L_{3} \gets L_{3} - L_{2} \quad \sim_{\mathrm{L}} \left( \begin{array}{ccc} 1 & 3 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right) \quad \begin{array}{l} L_{1} \gets L_{1} - L_{3} \\ L_{2} \gets L_{2} + L_{3} \end{array}
$$

$$
\sim_{\text {L}} \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right) = I_{3} \quad L_{1} \gets L_{1} - 3 L_{2},
$$

puis on reporte les opérations effectuées sur $I_{3}$, dans le même ordre, pour obtenir $A^{-1}$ :

$$
I_{3} = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right) \sim_{\mathrm{L}} \left( \begin{array}{ccc} 1 & 0 & 0 \\ 1 & -1 & 0 \\ 1 & 0 & -1 \end{array} \right) \sim_{\mathrm{L}} \left( \begin{array}{ccc} 1 & 0 & 0 \\ 1 & -1 & 0 \\ 0 & 1 & -1 \end{array} \right) \sim_{\mathrm{L}} \left( \begin{array}{ccc} 1 & -1 & 1 \\ 1 & 0 & -1 \\ 0 & 1 & -1 \end{array} \right) \sim_{\mathrm{L}} \left( \begin{array}{ccc} - 2 & -1 & 4 \\ 1 & 0 & -1 \\ 0 & 1 & -1 \end{array} \right) = A^{-1}.
$$

### 3.4 MATRICES TRIANGULAIRES INVERSIBLES

Nous avons caractérisé facilement l'inversibilité des matrices diagonales. Qu'en est-il des matrices triangulaires en général?

Théorème (Inversibilité et inverse d'une matrice triangulaire) Une matrice triangulaire A est inversible si et seulement si ses coefficients diagonaux sont tous non nuls. Dans ce cas, $A^{-1}$ est elle aussi triangulaire de même type et ses coefficients diagonaux sont exactement les inverses des coefficients diagonaux de A.

Démonstration Soit $A = \begin{pmatrix} a_{11} & \cdots & a_{1n}\\ & \ddots & \vdots \\ & & a_{nn} \end{pmatrix}\in \mathcal{M}_n(\mathbb{K})$ triangulaire supérieure.

Tâchons de transformer A en $I_{n}$ grâce à des opérations élémentaires sur les colonnes. Nous reporterons ces opérations sur $I_{n}$ au fur et à mesure pour la voir devenir peu à peu $A^{-1}$ lorsque A est inversible.

<!-- p. 15 -->
- Si $a_{11}$ est nul, la première colonne de $A$ est nulle, donc $A$ n'est pas inversible. Dans le cas contraire, l'opération $C_1 \leftarrow \frac{1}{a_{11}} C_1$ transforme le coefficient $a_{11}$ en 1 et on peut annuler ensuite tous les coefficients de $A$ situés à droite de ce 1 grâce à des opérations élémentaires sur les colonnes en l'utilisateur comme pivot. Les matrices $A$ et $I_n$ deviennent :

$$
A^{\prime} = \left( \begin{array}{cccc} 1 & 0 & \dots & 0 \\ & a_{22} & \dots & a_{2 n} \\ & & \ddots & \vdots \\ & & & a_{n n} \end{array} \right) \qquad \text {et} \qquad I_{n}^{\prime} = \left( \begin{array}{cccc} \frac {1}{a_{11}} & \times & \dots & \times \\ & 1 & & \\ & & \ddots & \\ & & & 1 \end{array} \right).
$$

- On continue. Si $a_{22}$ est nul, la deuxième colonne de $A'$ est nulle, donc $A'$ n'est pas inversible, donc $A$ ne l'est pas non plus. Dans le cas contraire, l'opération $C_2 \leftarrow \frac{1}{a_{22}} C_2$ transforme le coefficient $a_{22}$ en 1 et on peut annuler ensuite tous les coefficients de $A'$ situés à droite de ce 1 grâce à des opérations élémentaires sur les colonnes en l'utilisateur comme pivot. Les matrices $A'$ et $I_n'$ deviennent :

$$
\left( \begin{array}{ccccc} 1 & 0 & 0 & \dots & 0 \\ & 1 & 0 & \dots & 0 \\ & & a_{33} & \dots & a_{3 n} \\ & & & \ddots & \vdots \\ & & & & a_{n n} \end{array} \right)
$$

et

$$
\left( \begin{array}{ccccc} \frac {1}{a_{11}} & \times & \times & \dots & \times \\ & \frac {1}{a_{22}} & \times & \dots & \times \\ & & 1 & & \\ & & & \ddots & \\ & & & & 1 \end{array} \right).
$$

- Et ainsi de suite. Si l'un des coefficients diagonaux de $A$ est nul, cette démarche algorithmique montre que $A$ n'est pas inversible, et si au contraire tous sont non nuls, $A$ est inversible et son inverse $A^{-1}$ est une matrice triangulaire supérieure de coefficients diagonaux les inverses de ceux de $A$.

À présent, soit $B \in \mathcal{M}_{n}(\mathbb{K})$ triangulaire inférieure. Ainsi, $B^{\top}$ est triangulaire supérieure, donc :

B est inversible $\Longleftrightarrow$ $B^{\top}$ est inversible $\Longleftrightarrow$ Les coefficients diagonaux de $B^{\top}$ sont tous non nuls $\Longleftrightarrow$ Les coefficients diagonaux de B sont tous non nuls.

Finalement, si B est inversible, $B^{\top}$ est triangulaire supérieure inversible, donc $(B^{\top})^{-1}$ est triangulaire supérieure d'après le travail précédent, or $(B^{\top})^{-1} = (B^{-1})^{\top}$, donc $B^{-1}$ est triangulaire inférieure.

Un système linéaire est dit triangulaire si sa matrice l'est. Le théorème qui suit découle directement du précédent.

Théorème (Système triangulaire à coefficients diagonaux non nuls) Tout système triangulaire à coefficients diagonaux non nuls possède une et une seule solution.

## L4 p. 19, lignes 889-913
- On désigne par $\mathcal{GL}_{n}(\mathbb{IK})$ l'ensemble des éléments inversibles de $\mathcal{M}_{n}(\mathbb{IK})$. C'est le groupe des éléments inversibles de l'anneau $(\mathcal{M}_{n}(\mathbb{IK}), +, \times)$.

Ex. 20. Les deux matrices $A = \left( \begin{array}{ll}2 & 0\\ 0 & 1 \end{array} \right)$ et $B = \left( \begin{array}{ll}1 & 1\\ 0 & 1 \end{array} \right)$ sont inversibles, et :

$$
A^{-1} = \left( \begin{array}{cc} \frac {1}{2} & 0 \\ 0 & 1 \end{array} \right) \qquad \text { et } \qquad B^{-1} = \left( \begin{array}{cc} 1 & -1 \\ 0 & 1 \end{array} \right).
$$

Ex. 21. Une matrice diagonale $D = \text{Diag}(\alpha_1, \ldots, \alpha_n)$ est inversible si, et seulement si, ses coefficients diagonaux $\alpha_k$ sont tous non nuls. En effet :

- si les $\alpha_{k}$ sont tous non nuls, alors la matrice $\Delta = \text{Diag}\left(\frac{1}{\alpha_{1}}, \ldots, \frac{1}{\alpha_{n}}\right)$ vérifie :

$$
D \Delta = \Delta D = I_{n};
$$

- s'il existe $i \in [1, n]$ tel que $\alpha_i = 0$, alors pour tout matrice $M \in \mathcal{M}_n(\mathbb{K})$, la $i$ -ème ligne de la matrice $DM$ est nulle, donc $DM \neq I_n$.

Remarque Dans certains calculs, on peut « simplifier » par une matrice inversible en multipliant, à gauche ou à droite, par sa matrice inverse. Ainsi, si $A$ est une matrice invertible, alors :

- en multipliant à gauche par $A^{-1}$, une relation de la forme $AB = AC$ donne $B = C$ ;

## L4 p. 20, lignes 946-988
$$
\left(A^{-1}\right)^{T} A^{T} = \left(A A^{-1}\right)^{T} = I_{n}^{T} = I_{n} \quad \text {et} \quad A^{T} \left(A^{-1}\right)^{T} = \left(A^{-1} A\right)^{T} = I_{n}^{T} = I_{n}.
$$

### Opérations élémentaires et inversibilité

Proposition 20

Toute matrice d'opération élémentaire est inversible.

Démonstration. Pour chacun des trois types de matrices d'opérations élémentaires, on sait expliciter la matrice inverse (la vérification est immédiate en calculant le produit matriciel) :

- transvection : la matrice de transvection $T_{i,j,\lambda}$ a pour matrice inverse $T_{i,j,-\lambda}$ ;

- dilatation : la matrice de dilatation $D_{i,\mu}$ a pour matrice inverse $D_{i,\frac{1}{\mu}}$ ;

- permutation : la matrice de permutation $P_{i,j}$ est sa propre matrice inverse.

Remarque Une manière intuitive d'obtenir ces résultats est de comprendre comment inverser une opération élémentaire. Si l'on raisonne par exemple sur les colonnes :

- une transvection $C_j \leftarrow C_j + \lambda C_i$ a pour opération inverse la transvection $C_j \leftarrow C_j - \lambda C_i$

- une dilatation $C_i \leftarrow \mu C_i$ a pour opération inverse la dilatation $C_i \leftarrow \frac{1}{\mu} C_i$ ;

- un échange $C_i \leftrightarrow C_j$ est une opération involutive, i.e. est son propre inverse.

Corollaire 21

Les opérations élémentaires préservent l'inversibilité.

Démonstration. Effectuer une opération élémentaire revient à multiplier, par la gauche ou par la droite, par une matrice d'opération élémentaire (cf. proposition 9 de la page 710 et la proposition 10). On en déduit le résultat, car toute matrice d'opération élémentaire est inversible, et qu'un produit de matrices inversibles est inversible.

<!-- p. 21 -->
### Calcul de l'inverse d'une matrice par résolution du système AX = Y.

Proposition 22

Étant donné $A \in \mathcal{M}_n(\mathbb{K})$, les deux assertions suivantes sont équivalentes :

## L4 p. 21, lignes 999-1135
Remarque En conséquence de la proposition précédente, si une ma-trice $A \in \mathcal{M}_{n}(\mathbb{K})$ est inversible, alors le système homogène AX = 0 possède comme unique solution la solution nulle.

Point méthode Pour prouver qu'une matrice carrée A n'est pas inversible, on peut chercher à montrer que le système homogène associé AX = 0 possède une solution non nulle, ce qui revient à obtenir 0 comme combinaison linéaire non nulle des colonnes de A.

Ex. 22. Montrons que la matrice $A = \left( \begin{array}{ccc} 1 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{array} \right)$ n'est pas inversible. Pour cela, constatons que les première et troisième colonnes de $A$ sont égales. Donc, en notant $C = \left( \begin{array}{c} 1 \\ 0 \\ -1 \end{array} \right)$, on a $AC = 0$. Comme $C \neq 0$, cela prouve la non-inversibilité de $A$.

<table><tr><td colspan="2">Lemme 23</td></tr><tr><td>Soit  $(A_1, A_2) \in \mathcal{M}_n(\mathbb{K})^2$ . Si pour tout  $X \in \mathcal{M}_{n,1}(\mathbb{K})$ , on a  $A_1X = A_2X$ ,alors  $A_1 = A_2$ .</td><td>Démonstration page 729</td></tr></table>

De ce qui précède on déduit une méthode pour prouver l'inversibilité d'une ma-trice $A \in \mathcal{M}_{n}(\mathbb{I}\mathsf{K})$ et calculer $A^{-1}$ :

Point méthode Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Supposons que, pour tout $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système AX = Y possède une unique solution. Alors :

- on en déduit que $A$ est inversible, d'après la proposition 22;

- si l'on réussit à exprimer la solution sous la forme $X = MY$ avec $M \in \mathcal{M}_n(\mathbb{K})$, alors, ayant également $X = A^{-1}Y$, et en vertu du lemme 23, on a $A^{-1} = M$.

<!-- p. 22 -->
Ex. 23. Montrons que la matrice $A = \left( \begin{array}{ccc}1 & 1 & 1\\ 1 & 2 & 3\\ 1 & 3 & 6 \end{array} \right)$ est inversible et calculons son inverse.

Pour cela, fixons $Y \in \mathcal{M}_{3,1}(\mathbb{IK})$ et résolvons le système $(\mathcal{S}) : AX = Y$.

En notant $X = \left( \begin{array}{c} x_{1} \\ x_{2} \\ x_{3} \end{array} \right)$ et $Y = \left( \begin{array}{c} y_{1} \\ y_{2} \\ y_{3} \end{array} \right)$, on a :

$$
\begin{array}{r l} (\mathcal {S}) \Longleftrightarrow & \left\{ \begin{array}{l l l l} x_{1} + x_{2} + x_{3} & = & y_{1} \\ x_{1} + 2 x_{2} + 3 x_{3} & = & y_{2} \\ x_{1} + 3 x_{2} + 6 x_{3} & = & y_{3} \end{array} \right. \\ \Longleftrightarrow & \left\{ \begin{array}{r l l l} x_{1} + x_{2} + x_{3} & = & y_{1} \\ x_{2} + 2 x_{3} & = & -y_{1} + y_{2} & L_{2} \gets L_{2} - L_{1} \\ 2 x_{2} + 5 x_{3} & = & -y_{1} + y_{3} & L_{3} \gets L_{3} - L_{1} \end{array} \right. \\ \Longleftrightarrow & \left\{ \begin{array}{r l l l} x_{1} + x_{2} + x_{3} & = & y_{1} \\ x_{2} + 2 x_{3} & = & -y_{1} + y_{2} \\ x_{3} & = & y_{1} - 2 y_{2} + y_{3}. & L_{3} \gets L_{3} - 2 L_{2} \end{array} \right. \end{array}
$$

Le système obtenu est triangulaire et possède une unique solution. Cela prouve déjà que A est inversible. De plus, l'unique solution de $(\mathcal{S})$, obtenue par résolution du bas vers le haut,

est $X = \left( \begin{array}{r}3y_{1} - 3y_{2} + y_{3}\\ -3y_{1} + 5y_{2} - 2y_{3}\\ y_{1} - 2y_{2} + y_{3} \end{array} \right).$ L'unique solution du système (S) s'écrivant $X = MY$

Exo 19.9

avec $M = \left( \begin{array}{ccc} 3 & -3 & 1 \\ -3 & 5 & -2 \\ 1 & -2 & 1 \end{array} \right)$, on en déduit que $A^{-1} = M$.

### Calcul de l'inverse d'une matrice par opérations élémentaires

Lemme 24

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$ vérifiant:

$$
\forall i \in [ 2, n ] \quad a_{i, 1} = 0.
$$

Si A est inversible, alors on a nécessairement $a_{1,1} \neq 0$, et la sous-matrice $\tilde{A} = (a_{i,j})_{2 \leqslant i,j \leqslant n}$ est inversible.

$$
A = \left( \begin{array}{cc} a_{1, 1} & (\star) \\ \hline 0 & \\ \vdots & \widetilde {A} \\ 0 & \end{array} \right)
$$

Démonstration page 730.

### Proposition 25

Soit $A \in \mathcal{GL}_n(\mathbb{IK})$. On peut transformer $A$ en $I_n$ par une suite d'opérations élémentaires sur les lignes.

.Démonstration page 730.

Principe de démonstration. On procède en trois étapes : on transforme d'abord A en une matrice triangulaire supérieure, puis on rend tous les coefficients diagonaux égaux à 1, et enfin on obtient $I_{n}$.

<!-- p. 23 -->
Remarque Soit $A \in \mathcal{GL}_{n}(\mathbb{IK})$. Notons en respectant l'ordre $E_{1}, \ldots, E_{p}$ les matrices d'opérations élémentaires sur les lignes permettant de transformer $A$ en $I_{n}$. Alors :

$$
E_{p} \cdot \cdot \cdot E_{1} A = I_{n}.
$$

En multipliant à droite par $A^{-1}$, on en déduit :

$$
A^{-1} = E_{p} \dots E_{1} \quad \text { ou encore } \quad A^{-1} = E_{p} \dots E_{1} I_{n}.
$$

Point méthode (Calcul de l'inverse d'une matrice par opérations élémentaires) Étant donné $A \in \mathcal{GL}_n(\mathbb{K})$, on obtient donc $A^{-1}$ en effectuant, sur la matrice $I_n$, les mêmes opérations élémentaires sur les lignes que celles qui ont permis de transformer $A$ en $I_n$.

Ex. 24. Considérons la matrice $A = \left( \begin{array}{ccc}1 & 1 & 1\\ 1 & 2 & 3\\ 1 & 3 & 7 \end{array} \right)$. Montrons que $A$ est inversible et calculons son inverse. Pour cela, transformons $A$ en $I_3$ à l'aide d'opérations élémentaires sur les lignes, et appliquons en parallèle ces opérations élémentaires sur la matrice $I_3$.

$$
\begin{array}{c} \left( \begin{array}{cc} A & I_{3} \end{array} \right) = \left( \begin{array}{cccccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 1 & 2 & 3 & 0 & 1 & 0 \\ 1 & 3 & 7 & 0 & 0 & 1 \end{array} \right) \\ \left( \begin{array}{cccccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 2 & -1 & 1 & 0 \\ 0 & 2 & 6 & -1 & 0 & 1 \end{array} \right) L_{2} \leftarrow L_{2} - L_{1} \\ \left( \begin{array}{cccccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 2 & -1 & 1 & 0 \\ 0 & 0 & 2 & 1 & -2 & 1 \end{array} \right) L_{3} \leftarrow L_{3} - L_{1} \\ \left( \begin{array}{cccccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 2 & -1 & 1 & 0 \\ 0 & 0 & 1 & \frac {1}{2} & -1 & \frac {1}{2} \end{array} \right) L_{3} \leftarrow L_{3} - 2 L_{2} \\ \left( \begin{array}{cccccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 2 & -1 & 1 & 0 \\ 0 & 0 & 1 & \frac {1}{2} & -1 & \frac {1}{2} \end{array} \right) L_{3} \leftarrow \frac {1}{2} L_{3} \\ \left( \begin{array}{cccccc} 1 & 1 & 0 & \frac {1}{2} & 1 & -\frac {1}{2} \\ 0 & 1 & 0 & -2 & 3 & -1 \\ 0 & 0 & 1 & \frac {1}{2} & -1 & \frac {1}{2} \end{array} \right) L_{1} \leftarrow L_{1} - L_{3} \\ \left( \begin{array}{cccccc} 1 & 0 & 0 & \frac {5}{2} & -2 & \frac {1}{2} \\ 0 & 1 & 0 & -2 & 3 & -1 \\ 0 & 0 & 1 & \frac {1}{2} & -1 & \frac {1}{2} \end{array} \right) L_{1} \leftarrow L_{1} - L_{2} \end{array}
$$

Conclusion : la matrice A est inversible et $A^{-1} = \frac{1}{2} \left( \begin{array}{ccc} 5 & -4 & 1 \\ -4 & 6 & -2 \\ 1 & -2 & 1 \end{array} \right)$.

Attention En général, deux opérations élémentaires ne commutent pas : l'ordre dans lequel on les applique importe. Par conséquent, on ne s'autorisera à effectuer plusieurs opérations élémentaires lors d'une seule étape uniquement après avoir vérifié que celles-ci commutent (comme c'est le cas pour les transvections $L_{2} \leftarrow L_{2} - L_{1}$ et $L_{3} \leftarrow L_{3} - L_{1}$ lors de la deuxième étape de l'exemple précédent).

<!-- p. 24 -->
### Remarques

- Cette méthode de calcul de l'inverse d'une matrice par opérations élémentaires présente l'avantage d'être un peu plus concise que la méthode précédemment exposée utilisant la résolution d'un système linéaire; concrètement, elle évite d'avoir à écrire les inconnues. En revanche, dans certaines situations, et en particulier lorsque les matrices considérées ont beaucoup de coefficients nuls, la méthode « résolution du système linéaire $AX = Y$ » peut se révéler plus efficace.

- Comme illustré par l'exemple qui suit, dans certaines situations, pour transformer $A$ en $I_{n}$ à l'aide d'opérations élémentaires sur les lignes, on peut trouver plus efficace que d'appliquer scrupuleusement la méthode du pivot.

Ex. 25. Considérons la matrice $A = \left( \begin{array}{ccc}0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{array} \right)$. Montrons que $A$ est inversible et calculons son inverse. Pour cela, transformons $A$ en $I_3$ à l'aide d'opérations élémentaires sur les lignes, et appliquons en parallèle ces opérations élémentaires sur la matrice $I_3$. Au début du processus, on constate qu'en ajoutant à la dernière ligne les deux autres, puis en divisant par 2, on obtient une ligne remplie de 1, ce qui facile la suite du processus.

$$
\begin{array}{c} \left( \begin{array}{cc} A & I_{3} \end{array} \right) = \left( \begin{array}{cccccc} 0 & 1 & 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array} \right) \\ \left( \begin{array}{cccccc} 0 & 1 & 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 & 1 & 0 \\ 1 & 1 & 1 & \frac {1}{2} & \frac {1}{2} & \frac {1}{2} \end{array} \right) L_{3} \gets \frac {1}{2} (L_{1} + L_{2} + L_{3}) \\ \left( \begin{array}{cccccc} - 1 & 0 & 0 & \frac {1}{2} & -\frac {1}{2} & -\frac {1}{2} \\ 0 & -1 & 0 & -\frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \\ 1 & 1 & 1 & \frac {1}{2} & \frac {1}{2} & \frac {1}{2} \end{array} \right) L_{1} \gets L_{1} - L_{3} \\ \left( \begin{array}{cccccc} - 1 & 0 & 0 & \frac {1}{2} & -\frac {1}{2} & -\frac {1}{2} \\ 0 & -1 & 0 & -\frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \\ 0 & 0 & 1 & \frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \end{array} \right) L_{2} \gets L_{2} - L_{3} \\ \left( \begin{array}{cccccc} - 1 & 0 & 0 & \frac {1}{2} & -\frac {1}{2} & -\frac {1}{2} \\ 0 & -1 & 0 & -\frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \\ 0 & 1 & 0 & -\frac {1}{2} & -\frac {1}{2} \end{array} \right) L_{3} \gets L_{3} + L_{1} + L_{2} \\ \left( \begin{array}{cccccc} 1 & 0 & 0 & -\frac {1}{2} & \frac {1}{2} & \frac {1}{2} \\ 0 & 1 & 0 & \frac {1}{2} & -\frac {1}{2} & \frac {1}{2} \\ 0 & 0 & 1 & \frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \end{array} \right) L_{3} \gets L_{3} + L_{1} + L_{2} \\ \left( \begin{array}{c} L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{4}, L_{4}, L_{5}, L_{6}, L_{7}, L_{8}, L_{9}, L_{10}, L_{11}, L_{12}, L_{13}, L_{14}, L_{15}, L_{16}, L_{17}, L_{18}, L_{19}, L_{2}, L_{21}, L_{22}, L_{23}, L_{24}, L_{25}, L_{26}, L_{27}, L_{28}, L_{2. 9}, L_{3}. \end{array}
$$

Conclusion : la matrice A est inversible et $A^{-1} = \frac{1}{2} \left( \begin{array}{ccc} -1 & 1 & 1 \\ 1 & -1 & 1 \\ 1 & 1 & -1 \end{array} \right)$.

Remarque Pour inverser cette matrice, une méthode plus efficace sera proposée dans l'exercice 19.12 de la page 733.

<!-- p. 25 -->
### 4 Inversibilité et matrices triangulaires

### Proposition 26

Une matrice triangulaire est inversible si, et seulement si, ses coefficients diagonaux sont tous non nuls.

.Démonstration page 731

### Proposition 27

Soit A une matrice triangulaire supérieure (respectivement inférieure) et inversible. Alors $A^{-1}$ est aussi triangulaire supérieure (respectivement inférieure).

Démonstration page 731

Principe de démonstration. Lorsqu'on applique la méthode du pivot de Gauss sur une matrice triangulaire, la forme triangulaire est conservée.

Remarque Les ensembles $\mathcal{T}_{n}^{+}(\mathbb{K})\cap\mathcal{GL}_{n}(\mathbb{K})$ et $\mathcal{T}_{n}^{-}(\mathbb{K})\cap\mathcal{GL}_{n}(\mathbb{K})$ sont stables par produit et passage à l'inverse, et contiennent $I_{n}$. Ce sont donc des sous-groupes de $(\mathcal{GL}_{n}(\mathbb{K}),\times)$.

Point méthode Le caractère inversible ou non d'une matrice triangulaire est immédiat à voir (il suffit de regarder les coefficients diagonaux), et les opérations élémentaires préservent l'inversibilité. Par conséquent, lorsque l'on s'intéresse au caractère inversible ou non d'une matrice, on peut chercher à la transformer, par opérations élémentaires sur les lignes et/ou colonnes, en une matrice triangulaire.

Ex. 26. Cherchons pour quelles valeurs de $(a, b) \in \mathbb{R}^2$ la matrice $A = \left( \begin{array}{ccc}1 & 2 & 3\\ 1 & 3 & a\\ 1 & 4 & b \end{array} \right)$ est inversible. Les deux transvections (qui commutent) $L_{2} \leftarrow L_{2} - L_{1}$ et $L_{3} \leftarrow L_{3} - L_{1}$ transforment $A$ en la matrice $A_{1} = \left( \begin{array}{ccc}1 & 2 & 3\\ 0 & 1 & a - 3\\ 0 & 2 & b - 3 \end{array} \right)$. Puis, la transvection $L_{3} \leftarrow L_{3} - 2L_{2}$ transforme $A_{1}$ en la matrice $A_{2} = \left( \begin{array}{ccc}1 & 2 & 3\\ 0 & 1 & a - 3\\ 0 & 0 & 3 - 2a + b \end{array} \right)$. La matrice $A_{2}$, triangulaire supérieure, est inversible si, et seulement si, $2a - b \neq 3$. Cela répond à la question, puisque $A$ est inversible si, et seulement si, $A_{2}$ l'est (car on passe de $A$ à $A_{2}$ par opérations élémentaires).

<!-- p. 26 -->
### Démonstrations

Proposition 2 Les deux formules se démontrent de manière analogue. Montrons la première. Prenons $(A, B) \in \mathcal{M}_{n,p}(\mathbb{IK})^2$ et $C \in \mathcal{M}_{p,q}(\mathbb{IK})$. Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ de $A$, $B$ et $C$ respectivement. Pour $(i,j) \in [[1,n]] \times [[1,q]]$, on a :

## L4 p. 29, lignes 1332-1423
\forall i \in [ [ 1, n ] ] \quad A_{1} E_{i} = A_{2} E_{i}.\tag{★}
$$

$(\star)$

Or, pour tout $i \in [1, n]$, les matrices colonnes $A_{1}E_{i}$ et $A_{2}E_{i}$ sont respectivement la $i$ -ème colonne de $A_{1}$ et la $i$ -ème colonne de $A_{2}$ (cf. proposition 6 de la page 708). La propriété ( $\star$ ) offre alors que les matrices $A_{1}$ et $A_{2}$ ont les mêmes colonnes, donc sont égales.

<!-- p. 30 -->
### Lemme 24

- Supposons $a_{1,1}$ nul. Alors pour tout $B \in \mathcal{M}_n(\mathbb{IK})$, la première colonne de la matrice $BA$ est nulle. Cela contredit en particulier la relation $A^{-1}A = I_n$. Donc $a_{1,1}$ est non nul.

- Montrons maintenant l'inversibilité de $\tilde{A}$, en utilisant la proposition 22 de la page 721.

Soit $\tilde{Y} = \left( \begin{array}{c}y_{2}\\ \vdots \\ y_{n} \end{array} \right)\in \mathcal{M}_{n - 1,1}(\mathbb{IK})$. Montrons que le système linéaire $(\tilde{\mathcal{S}}) : \tilde{A} X = \tilde{Y}$

possède une unique solution $X \in \mathcal{M}_{n-1,1}(\mathbb{IK})$. Pour cela, considérons le système linéaire :

$$
(\mathcal {S}): A X = Z \qquad \text { avec } \qquad Z = \left( \begin{array}{c} 0 \\ y_{2} \\ \vdots \\ y_{n} \end{array} \right) \in \mathcal {M}_{n, 1} (\mathbb {K}).
$$

Ce système linéaire (S) s'écrit :

$$
(\mathcal {S}): \left\{ \begin{array}{r c c c c c c c c} a_{1, 1} x_{1} & + & a_{1, 2} x_{2} & + & \dots & + & a_{1, n} x_{n} & = & 0 \\ & & a_{2, 2} x_{2} & + & \dots & + & a_{2, n} x_{n} & = & y_{2} \\ & & \vdots & & & & \vdots & & \vdots \\ & & a_{n, 2} x_{2} & + & \dots & + & a_{n, n} x_{n} & = & y_{n}. \end{array} \right.
$$

\* Le coefficient $a_{1,1}$ étant non nul, la première équation du système ( $\mathcal{S}$ ) est équivalente à $x_1 = -\frac{1}{a_{1,1}} \sum_{j=2}^{n} a_{1,j} x_j$.

\* Ensuite, les n-1 dernières lignes du système (S) constituent un système linéaire, carré de taille n-1, dont la matrice associée est $\tilde{A}$ et de second membre $\tilde{Y}$.

Finalement, les solutions de (S) sont de la forme :

$$
X = \left( \begin{array}{c} x_{1} \\ \vdots \\ x_{n} \end{array} \right) \qquad \text { avec } \qquad \left( \begin{array}{c} x_{2} \\ \vdots \\ x_{n} \end{array} \right) \text { solution de } (\tilde {\mathcal {S}}) \quad \text { et } \quad x_{1} = -\frac {1}{a_{1 , 1}} \sum_{j = 2}^{n} a_{1, j} x_{j}.
$$

Or, la matrice A étant inversible, la proposition 22 de la page 721 assure que le système linéaire (S) admet une unique solution. Par conséquent, le système linéaire ( $\tilde{S}$ ) admet également une unique solution. Cela permet de conclure à l'inversibilité de la matrice $\tilde{A}$.

Proposition 25 Détaillons l'algorithme du pivot de Gauss permettant, via des opérations élémentaires sur les lignes, de transformer A en $I_{n}$. Par abus de notation, à chaque instant de l'algorithme, la matrice considérée sera toujours notée A, et ses coefficients $a_{i,j}$.

- Étape 1 : on transforme A en une matrice triangulaire. Ce procédé se fait par récurrence sur la taille de la matrice.

\* Si la matrice est de taille 1, il n'y a rien à faire.

\* Sinon, on remarque que, pour que la relation $A^{-1}A = I_n$ puisse avoir lieu, il est nécessaire que la première colonne de $A$ soit non nulle.

★ Choisissons un coefficient non nul $a_{i,1}$, avec $i \in [[1,n]]$, que l'on appelle pivot, et plaçons-le en position $(1,1)$, via l'échange de lignes $L_1 \leftrightarrow L_i$.

★ Annulons ensuite tous les coefficients situés sous le pivot, via les transvections :

$$
L_{j} \leftarrow L_{j} - \frac {a_{j , 1}}{a_{1 , 1}} L_{1} \quad \text { pour } \quad j \in [ [ 2, n ] ].
$$

<!-- p. 31 -->
La matrice ainsi obtenue vérifie les hypothèses du lemme 24 de la page 722 ; la sous-matrice $(a_{i,j})_{2\leqslant i,j\leqslant n}$ est donc inversible. On poursuit alors l'algorithme sur cette sous-matrice (on peut remarquer que chaque opération élémentaire sur les lignes de cette sous-matrice correspond à une opération élémentaire sur les lignes $L_2,\ldots ,L_n$ de $A$, ne modifiant pas sa première colonne puisque tous les coefficients $a_{i,1}$ sont nuls pour $i\in [[2,n]]$ ).

- Étape 2 : on fait apparaître une diagonale de 1. Pour cela, on effectue les dilatations :

$$
L_{i} \leftarrow \frac {1}{a_{i , i}} L_{i} \quad \text { pour } \quad i \in [ [ 1, n ] ].
$$

- Étape 3 : on obtient finalement $I_n$ en annulant tous les coefficients non diagonaux. Pour $j$ allant de $n$ à 2, on effectue les transvections :

$$
L_{i} \leftarrow L_{i} - a_{i, j} L_{j} \quad \text { pour } \quad i \in [ 1, j - 1 ].
$$

Lors de ce processus, chacune des transvections $L_{i} \leftarrow L_{i} - a_{i,j} L_{j}$ annule le coefficient d'indice $(i,j)$ de la matrice, sans en modifier aucun autre.

![Figure](figures/calcul-matriciel-et-systeme-lineaire-p31-1.jpg)

Proposition 26 La transposition conservant l'inversibilité, on peut, quitte à transposer, montrer le résultat pour une matrice triangulaire supérieure.

- Soit $A \in \mathcal{T}_n^+(\mathbb{K})$. Si les coefficients diagonaux de $A$ sont tous non nuls, alors il est immédiat que pour tout $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système $AX = Y$ possède une unique solution, donc la matrice $A$ est inversible.

- Montrons l'autre sens par récurrence sur $n$.

\* Le cas n = 1 est évident.

\* Soit $n \geqslant 2$. Supposons le résultat vrai au rang $n - 1$ et montrons-le au rang $n$. Soit $A = (a_{i,j})_{1 \leqslant i,j \leqslant n} \in \mathcal{T}_{n}^{+}(\mathbb{K}) \cap \mathcal{GL}_{n}(\mathbb{K})$. La matrice $A$ vérifiant les hypothèses du lemme 24 de la page 722, on obtient, d'une part, $a_{1,1} \neq 0$, et d'autre part, l'inversibilité de la sous-matrice $\tilde{A} = (a_{i,j})_{2 \leqslant i,j \leqslant n}$. Puisque $\tilde{A}$ est aussi triangulaire supérieure, l'hypothèse de récurrence s'applique : les coefficients diagonaux de $\tilde{A}$ sont tous non nuls. Cela termine la preuve, car les coefficients diagonaux de $\tilde{A}$ sont les $a_{i,i}$, pour $i \in [2,n]$.

Proposition 27 La relation $(A^T)^{-1} = (A^{-1})^T$ nous permet, quitte à transposer, de montrer le résultat uniquement pour des matrices triangulaires supérieures. Soit donc $A \in \mathcal{T}_n^+(\mathbb{K}) \cap \mathcal{GL}_n(\mathbb{K})$. Appliquons la méthode d'inversion d'une matrice par opérations élémentaires présentée à la page 722; on obtient $A^{-1}$ en effectuant, sur la matrice $I_n$, les mêmes opérations élémentaires que celles permettant transformer $A$ en $I_n$. Puisque $A$ est triangulaire supérieure, seules les deux dernières étapes de l'algorithme sont à réaliser :

- rendre les coefficients diagonaux égaux à 1 ; pour cela, on réalise des dilatations ;

- annuler tous les coefficients situés strictement au dessus de la diagonale; pour cela, on réalise des transvections de la forme $L_i \leftarrow L_i + \lambda L_j$ avec $i < j$.

Or, toute opération élémentaire de la forme ci-dessus préserve le caractère triangulaire supérieur d'une matrice. La matrice $I_{n}$ étant triangulaire supérieure, la matrice $A^{-1}$ l'est aussi.

## L5 p. 19, lignes 913-937
Ex. 22. Les deux matrices $A = \left( \begin{array}{ll}2 & 0\\ 0 & 1 \end{array} \right)$ et $B = \left( \begin{array}{ll}1 & 1\\ 0 & 1 \end{array} \right)$ sont inversibles, et :

$$
A^{-1} = \left( \begin{array}{cc} \frac {1}{2} & 0 \\ 0 & 1 \end{array} \right) \qquad \text { et } \qquad B^{-1} = \left( \begin{array}{cc} 1 & -1 \\ 0 & 1 \end{array} \right).
$$

Ex. 23. Une matrice diagonale $D = \text{Diag}(\alpha_1, \ldots, \alpha_n)$ est inversible si, et seulement si, ses coefficients diagonaux $\alpha_k$ sont tous non nuls. En effet :

- si les $\alpha_{k}$ sont tous non nuls, alors la matrice $\Delta = \text{Diag}\left(\frac{1}{\alpha_{1}}, \ldots, \frac{1}{\alpha_{n}}\right)$ vérifie :

$$
D \Delta = \Delta D = I_{n};
$$

- s'il existe $i \in [1, n]$ tel que $\alpha_i = 0$, alors, pour toute matrice $M \in \mathcal{M}_n(\mathbb{K})$, la $i$ -ème ligne de la matrice $DM$ est nulle, donc $DM \neq I_n$.

Ex. 24. En particulier, la matrice $I_{n}$ est inversible et $I_{n}^{-1} = I_{n}$.

Notations On appelle groupe linéaire, et l'on note $\mathcal{GL}_{n}(\mathbb{IK})$, l'ensemble des éléments inversibles de $\mathcal{M}_{n}(\mathbb{IK})$.

## L5 p. 20, lignes 994-1036
$$
\left(A^{-1}\right)^{T} A^{T} = \left(A A^{-1}\right)^{T} = I_{n}^{T} = I_{n} \quad \text {et} \quad A^{T} \left(A^{-1}\right)^{T} = \left(A^{-1} A\right)^{T} = I_{n}^{T} = I_{n}.
$$

### Opérations élémentaires et inversibilité

Proposition 21

Toute matrice d'opération élémentaire est inversible.

Démonstration. Pour chacun des trois types de matrices d'opérations élémentaires, on sait expliciter la matrice inverse (la vérification est immédiate en calculant le produit matriciel) :

- transvection : la matrice de transvection $T_{i,j,\lambda}$ a pour matrice inverse $T_{i,j,-\lambda}$ ;

- dilatation : la matrice de dilatation $D_{i,\mu}$ a pour matrice inverse $D_{i,\frac{1}{\mu}}$ ;

- permutation : la matrice de permutation $P_{i,j}$ est sa propre matrice inverse.

Remarque Une manière intuitive d'obtenir ces résultats est de comprendre comment inverser une opération élémentaire. Si l'on raisonne par exemple sur les colonnes :

- une transvection $C_j \leftarrow C_j + \lambda C_i$ a pour opération inverse la transvection $C_j \leftarrow C_j - \lambda C_i$ ;

- une dilatation $C_i \leftarrow \mu C_i$ a pour opération inverse la dilatation $C_i \leftarrow \frac{1}{\mu} C_i$ ;

- un échange $C_i \leftrightarrow C_j$ est une opération involutive, i.e. est son propre inverse.

Corollaire 22

Les opérations élémentaires préservent l'inversibilité.

Démonstration. Effectuer une opération élémentaire revient à multiplier, par la gauche ou par la droite, par une matrice d'opération élémentaire (cf. proposition 9 de la page 672 et proposition 10). On en déduit le résultat, car toute matrice d'opération élémentaire est inversible, et qu'un produit de matrices inversibles est inversible.

<!-- p. 21 -->
### Calcul de l'inverse d'une matrice par résolution du système AX = Y

Étant donné  $A \in \mathcal{M}_{n}(\mathbb{K})$, les deux assertions suivantes sont équivalentes :

(i)  $A \in \mathcal{GL}_{n}(\mathbb{K})$ ;

## L5 p. 21, lignes 1045-1185
Remarque En conséquence de la proposition précédente, si une matrice $A \in \mathcal{M}_{n}(\mathbb{IK})$ est inversible, alors le système homogène AX = 0 possède comme unique solution la solution nulle.

Point méthode Pour prouver qu'une matrice carrée A n'est pas inversible, on peut chercher à montrer que le système homogène associé AX = 0 possède une solution non nulle, ce qui revient à obtenir 0 comme combinaison linéaire non nulle des colonnes de A.

Ex. 25. Montrons que la matrice $A = \left( \begin{array}{ccc}1 & 1 & 1\\ 1 & 0 & 1\\ 1 & 1 & 1 \end{array} \right)$ n'est pas inversible. Pour cela, constatons que les première et troisième colonnes de $A$ sont égales. Donc, en notant $C = \left( \begin{array}{c}1\\ 0\\ -1 \end{array} \right)$, on a $AC = 0$. Comme $C \neq 0$, cela prouve la non-inversibilité de $A$.

De ce qui précède, on déduit une méthode pour prouver l'inversibilité d'une ma-trice $A \in \mathcal{M}_{n}(\mathbb{I}\mathsf{K})$ et calculer $A^{-1}$ :

Point méthode Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Supposons que, pour tout $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système $AX = Y$ possède une unique solution. Alors :

- on en déduit que $A$ est inversible, d'après la proposition 23;

- si l'on réussit à exprimer la solution sous la forme $X = MY$ avec $M \in \mathcal{M}_n(\mathbb{K})$, alors, ayant également $X = A^{-1}Y$, et en vertu de l'exemple 13 de la page 670, on a $A^{-1} = M$.

<!-- p. 22 -->
Ex. 26. Montrons que la matrice $A = \left( \begin{array}{ccc}1 & 1 & 1\\ 1 & 2 & 3\\ 1 & 3 & 6 \end{array} \right)$ est inversible et calculons son inverse.

Pour cela, fixons $Y \in \mathcal{M}_{3,1}(\mathbb{IK})$ et résolvons le système $(\mathcal{S}) : AX = Y$.

En notant $X = \left( \begin{array}{c} x_{1} \\ x_{2} \\ x_{3} \end{array} \right)$ et $Y = \left( \begin{array}{c} y_{1} \\ y_{2} \\ y_{3} \end{array} \right)$, on a :

$$
\begin{array}{r l} (\mathcal {S}) \Longleftrightarrow \left\{ \begin{array}{l l l l} x_{1} + x_{2} + x_{3} & = & y_{1} \\ x_{1} + 2 x_{2} + 3 x_{3} & = & y_{2} \\ x_{1} + 3 x_{2} + 6 x_{3} & = & y_{3} \end{array} \right. \\ \Longleftrightarrow \left\{ \begin{array}{r l r l} x_{1} + x_{2} + x_{3} & = & y_{1} \\ x_{2} + 2 x_{3} & = & -y_{1} + y_{2} & L_{2} \gets L_{2} - L_{1} \\ 2 x_{2} + 5 x_{3} & = & -y_{1} + y_{3} & L_{3} \gets L_{3} - L_{1} \end{array} \right. \\ \Longleftrightarrow \left\{ \begin{array}{r l r l} x_{1} + x_{2} + x_{3} & = & y_{1} \\ x_{2} + 2 x_{3} & = & -y_{1} + y_{2} \\ x_{3} & = & y_{1} - 2 y_{2} + y_{3}. & L_{3} \gets L_{3} - 2 L_{2} \end{array} \right. \end{array}
$$

Le système obtenu est triangulaire et possède une unique solution. Cela prouve déjà que A est inversible. De plus, l'unique solution de $(\mathcal{S})$, obtenue par résolution du bas vers le haut,

est $X = \left( \begin{array}{r}3y_{1} - 3y_{2} + y_{3}\\ -3y_{1} + 5y_{2} - 2y_{3}\\ y_{1} - 2y_{2} + y_{3} \end{array} \right)$. L'unique solution du système ( $\mathcal{S}$ ) s'écrivant $X = MY$

avec $M = \left( \begin{array}{ccc} 3 & -3 & 1 \\ -3 & 5 & -2 \\ 1 & -2 & 1 \end{array} \right)$, on en déduit que $A^{-1} = M$.

### Calcul de l'inverse d'une matrice par opérations élémentaires

Lemme 24

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$ vérifiant:

$$
\forall i \in [ 2, n ] \quad a_{i, 1} = 0.
$$

Si $A$ est inversible, alors on a nécessairement $a_{1,1} \neq 0$, et la sous-matrice $\tilde{A} = (a_{i,j})_{2 \leqslant i,j \leqslant n}$ est inversible.

$$
A = \left( \begin{array}{cc} a_{1, 1} & (\star) \\ \hline 0 & \\ \vdots & \widetilde {A} \\ 0 & \end{array} \right)
$$

.Démonstration page 691

Proposition 25

Soit $A \in \mathcal{GL}_n(\mathbb{IK})$. On peut transformer $A$ en $I_n$ par une suite d'opérations élémentaires sur les lignes.

-Démonstration page 692.

Principe de démonstration. On procède en trois étapes : on transforme d'abord A en une matrice triangulaire supérieure, puis on rend tous les coefficients diagonaux égaux à 1, et enfin on obtient $I_{n}$.

<!-- p. 23 -->
Remarque Soit $A \in \mathcal{GL}_{n}(\mathbb{IK})$. Notons en respectant l'ordre $E_{1}, \ldots, E_{p}$ les matrices d'opérations élémentaires sur les lignes permettant de transformer $A$ en $I_{n}$. Alors :

$$
E_{p} \cdot \cdot \cdot E_{1} A = I_{n}.
$$

En multipliant à droite par $A^{-1}$, on en déduit :

$$
A^{-1} = E_{p} \dots E_{1} \quad \text { ou encore } \quad A^{-1} = E_{p} \dots E_{1} I_{n}.
$$

Exo 19.9

Point méthode (Calcul de l'inverse d'une matrice par opérations élémentaires) Étant donné $A \in \mathcal{GL}_n(\mathbb{K})$, on obtient donc $A^{-1}$ en effectuant, sur la matrice $I_n$, les mêmes opérations élémentaires sur les lignes que celles qui ont permis de transformer $A$ en $I_n$.

Ex. 27. Considérons la matrice $A = \left( \begin{array}{ccc}1 & 1 & 1\\ 1 & 2 & 3\\ 1 & 3 & 7 \end{array} \right)$. Montrons que $A$ est inversible et calculons son inverse. Pour cela, transformons $A$ en $I_3$ à l'aide d'opérations élémentaires sur les lignes, et appliquons en parallèle ces opérations élémentaires sur la matrice $I_3$.

$$
\begin{array}{c} \left( \begin{array}{cc} A & I_{3} \end{array} \right) = \left( \begin{array}{cccccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 1 & 2 & 3 & 0 & 1 & 0 \\ 1 & 3 & 7 & 0 & 0 & 1 \end{array} \right) \\ \left( \begin{array}{cccccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 2 & -1 & 1 & 0 \\ 0 & 2 & 6 & -1 & 0 & 1 \end{array} \right) L_{2} \leftarrow L_{2} - L_{1} \\ \left( \begin{array}{cccccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 2 & -1 & 1 & 0 \\ 0 & 0 & 2 & 1 & -2 & 1 \end{array} \right) L_{3} \leftarrow L_{3} - 2 L_{2} \\ \left( \begin{array}{cccccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 2 & -1 & 1 & 0 \\ 0 & 0 & 1 & \frac {1}{2} & -1 & \frac {1}{2} \end{array} \right) L_{3} \leftarrow \frac {1}{2} L_{3} \\ \left( \begin{array}{cccccc} 1 & 1 & 0 & \frac {1}{2} & 1 & -\frac {1}{2} \\ 0 & 1 & 0 & -2 & 3 & -1 \\ 0 & 0 & 1 & \frac {1}{2} & -1 & \frac {1}{2} \end{array} \right) L_{1} \leftarrow L_{1} - L_{3} \\ \left( \begin{array}{cccccc} 1 & 0 & 0 & \frac {5}{2} & -2 & \frac {1}{2} \\ 0 & 1 & 0 & -2 & 3 & -1 \\ 0 & 0 & 1 & \frac {1}{2} & -1 & \frac {1}{2} \end{array} \right) L_{1} \leftarrow L_{1} - L_{2} \end{array}
$$

Conclusion : la matrice A est inversible et $A^{-1}=\frac{1}{2}\left(\begin{array}{ccc}5 & -4 & 1 \\ -4 & 6 & -2 \\ 1 & -2 & 1\end{array}\right)$.

Attention En général, deux opérations élémentaires ne commutent pas : l'ordre dans lequel on les applique importe. Par conséquent, on ne s'autorisera à effectuer plusieurs opérations élémentaires lors d'une seule étape uniquement après avoir vérifié que celles-ci commutent (comme c'est le cas pour les transvections $L_{2} \leftarrow L_{2} - L_{1}$ et $L_{3} \leftarrow L_{3} - L_{1}$ lors de la deuxième étape de l'exemple précédent).

<!-- p. 24 -->
### Chapitre 19. Calcul matriciel et systèmes linéaires

### Remarques

- Cette méthode de calcul de l'inverse d'une matrice par opérations élémentaires présente l'avantage d'être un peu plus concise que la méthode précédemment exposée utilisant la résolution d'un système linéaire; concrètement, elle évite d'avoir à écrire les inconnues. En revanche, dans certaines situations, et en particulier lorsque les matrices considérées ont beaucoup de coefficients nuls, la méthode « résolution du système linéaire $AX = Y$ » peut se révéler plus efficace.

- Comme illustré par l'exemple qui suit, dans certaines situations, pour transformer $A$ en $I_{n}$ à l'aide d'opérations élémentaires sur les lignes, on peut trouver plus efficace que d'appliquer scrupuleusement la méthode du pivot.

Ex. 28. Considérons la matrice $A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$. Montrons que $A$ est inversible et calculons son inverse. Pour cela, transformons $A$ en $I_3$ à l'aide d'opérations élémentaires sur les lignes, et appliquons en parallèle ces opérations élémentaires sur la matrice $I_3$. Au début du processus, on constate qu'en ajoutant à la dernière ligne les deux autres, puis en divisant par 2, on obtient une ligne remplie de 1, ce qui facile la suite du processus.

$$
\begin{array}{c} \left( \begin{array}{cc} A & I_{3} \end{array} \right) = \left( \begin{array}{cccccc} 0 & 1 & 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array} \right) \\ \left( \begin{array}{cccccc} 0 & 1 & 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 & 1 & 0 \\ 1 & 1 & 1 & \frac {1}{2} & \frac {1}{2} & \frac {1}{2} \end{array} \right) L_{3} \leftarrow \frac {1}{2} (L_{1} + L_{2} + L_{3}) \\ \left( \begin{array}{cccccc} - 1 & 0 & 0 & \frac {1}{2} & -\frac {1}{2} & -\frac {1}{2} \\ 0 & -1 & 0 & -\frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \\ 1 & 1 & 1 & \frac {1}{2} & \frac {1}{2} & \frac {1}{2} \end{array} \right) L_{1} \leftarrow L_{1} - L_{3} \\ \left( \begin{array}{cccccc} - 1 & 0 & 0 & \frac {1}{2} & -\frac {1}{2} & -\frac {1}{2} \\ 0 & -1 & 0 & -\frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \\ 0 & 0 & 1 & \frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \end{array} \right) L_{2} \leftarrow L_{2} - L_{3} \\ \left( \begin{array}{cccccc} - 1 & 0 & 0 & \frac {1}{2} & -\frac {1}{2} & -\frac {1}{2} \\ 0 & -1 & 0 & -\frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \\ 0 & 1 & 0 & \frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \end{array} \right) L_{3} \leftarrow L_{3} + L_{1} + L_{2} \\ \left( \begin{array}{cccccc} 1 & 0 & 0 & -\frac {1}{2} & \frac {1}{2} & \frac {1}{2} \\ 0 & 1 & 0 & \frac {1}{2} & -\frac {1}{2} & \frac {1}{2} \\ 0 & 0 & 1 & \frac {1}{2} & \frac {1}{2} & -\frac {1}{2} \end{array} \right) L_{3} \leftarrow L_{3} + L_{1} + L_{2} \\ \left( \begin{array}{c} L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{3} + L_{4}, L_{4}, L_{5}, L_{6}, L_{7}, L_{8}, L_{9}, L_{10}, L_{11}, L_{12}, L_{13}, L_{14}, L_{15}, L_{16}, L_{17}, L_{18}, L_{19}, L_{2}, L_{21}, L_{22}, L_{23}, L_{24}, L_{25}, L_{26}, L_{27}, L_{28}, L_{2. 9}, L_{3}. \end{array}
$$

Conclusion : la matrice A est inversible et $A^{-1} = \frac{1}{2} \left( \begin{array}{ccc} -1 & 1 & 1 \\ 1 & -1 & 1 \\ 1 & 1 & -1 \end{array} \right)$.

### Remarque

Pour inverser cette matrice, une méthode plus efficace sera proposée dans l'exercice 19.12.

<!-- p. 25 -->
### 4 Inversibilité et matrices triangulaires

Proposition 26

Une matrice triangulaire est inversible si, et seulement si, ses coefficients diagonaux sont tous non nuls.

.Démonstration page 693.

### Proposition 27

Soit A une matrice triangulaire supérieure (respectivement inférieure) et inversible. Alors $A^{-1}$ est aussi triangulaire supérieure (respectivement inférieure).

.Démonstration page 693.

Principe de démonstration. Lorsqu'on applique la méthode du pivot de Gauss sur une matrice triangulaire, la forme triangulaire est conservée.

Point méthode Le caractère inversible ou non d'une matrice triangulaire est immédiat à voir (il suffit de regarder les coefficients diagonaux), et les opérations élémentaires préservent l'inversibilité. Par conséquent, lorsque l'on s'intéresse au caractère inversible ou non d'une matrice, on peut chercher à la transformer, par opérations élémentaires sur les lignes et/ou colonnes, en une matrice triangulaire.

Ex. 29. Cherchons pour quelles valeurs de $(a, b) \in \mathbb{R}^2$ la matrice $A = \left( \begin{array}{ccc}1 & 2 & 3\\ 1 & 3 & a\\ 1 & 4 & b \end{array} \right)$ est inversible. Les deux transvections (qui commutent) $L_{2} \leftarrow L_{2} - L_{1}$ et $L_{3} \leftarrow L_{3} - L_{1}$ transforment $A$ en la matrice $A_{1} = \left( \begin{array}{ccc}1 & 2 & 3\\ 0 & 1 & a - 3\\ 0 & 2 & b - 3 \end{array} \right)$. Puis, la transvection $L_{3} \leftarrow L_{3} - 2L_{2}$ transforme $A_{1}$ en la matrice $A_{2} = \left( \begin{array}{ccc}1 & 2 & 3\\ 0 & 1 & a - 3\\ 0 & 0 & 3 - 2a + b \end{array} \right)$. La matrice $A_{2}$, triangulaire supérieure, est inversible si, et seulement si, $2a - b \neq 3$. Cela répond à la question, puisque $A$ est inversible si, et seulement si, $A_{2}$ l'est (car on passe de $A$ à $A_{2}$ par opérations élémentaires).

<!-- p. 26 -->
### Démonstrations

Proposition 2 Les deux formules se démontrent de manière analogue. Montrons la première. Prenons $(A, B) \in \mathcal{M}_{n,p}(\mathbb{IK})^2$ et $C \in \mathcal{M}_{p,q}(\mathbb{IK})$. Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ de $A$, $B$ et $C$ respectivement. Pour $(i,j) \in [[1,n]] \times [[1,q]]$, on a :

## L5 p. 29, lignes 1378-1472
Chaque colonne de la matrice $BA - I_{n}$ est alors solution du système linéaire :

$$
A X = 0_{\mathcal {M}_{n, 1} (\mathbb {K})}.
$$

La colonne nulle étant également solution de ce système linéaire homogène, on en déduit, par unicité de la solution (ce qui est vrai par hypothèse), que les colonnes de $BA - I_{n}$ sont toutes nulles. On a donc $BA = I_{n}$.

### Lemme 24

- Supposons $a_{1,1}$ nul. Alors, pour tout $B \in \mathcal{M}_n(\mathbb{K})$, la première colonne de la matrice $BA$ est nulle. Cela contredit en particulier la relation $A^{-1}A = I_n$. Donc $a_{1,1}$ est non nul.

- Montrons maintenant l'inversibilité de $\tilde{A}$, en utilisant la proposition 23 de la page 683.

Soit $\tilde{Y} = \left( \begin{array}{c}y_{2}\\ \vdots \\ y_{n} \end{array} \right)\in \mathcal{M}_{n - 1,1}(\mathbb{IK})$. Montrons que le système linéaire $(\tilde{\mathcal{S}}) : \tilde{A} X = \tilde{Y}$

possède une unique solution $X \in \mathcal{M}_{n-1,1}(\mathbb{K})$. Pour cela, considérons le système linéaire :

$$
(\mathcal {S}): A X = Z \qquad \text { avec } \qquad Z = \left( \begin{array}{c} 0 \\ y_{2} \\ \vdots \\ y_{n} \end{array} \right) \in \mathcal {M}_{n, 1} (\mathbb {K}).
$$

Ce système linéaire (S) s'écrit :

$$
(\mathcal {S}): \left\{ \begin{array}{r c l r c l r c l} a_{1, 1} x_{1} & + & a_{1, 2} x_{2} & + & \dots & + & a_{1, n} x_{n} & = & 0 \\ & & a_{2, 2} x_{2} & + & \dots & + & a_{2, n} x_{n} & = & y_{2} \\ & & \vdots & & & & \vdots & & \vdots \\ & & a_{n, 2} x_{2} & + & \dots & + & a_{n, n} x_{n} & = & y_{n}. \end{array} \right.
$$

<!-- p. 30 -->
\* Le coefficient $a_{1,1}$ étant non nul, la première équation du système ( $\mathcal{S}$ ) est équivalente à $x_1 = -\frac{1}{a_{1,1}} \sum_{j=2}^{n} a_{1,j} x_j$.

\* Ensuite, les $n-1$ dernières lignes du système ( $S$ ) constituent un système linéaire, carré de taille $n-1$, dont la matrice associée est $\tilde{A}$ et de second membre $\tilde{Y}$.

Finalement, les solutions de (S) sont de la forme :

$$
X = \left( \begin{array}{c} x_{1} \\ \vdots \\ x_{n} \end{array} \right) \qquad \text { avec } \qquad \left( \begin{array}{c} x_{2} \\ \vdots \\ x_{n} \end{array} \right) \text { solution de } (\tilde {\mathcal {S}}) \quad \text { et } \quad x_{1} = -\frac {1}{a_{1 , 1}} \sum_{j = 2}^{n} a_{1, j} x_{j}.
$$

Or, la matrice A étant inversible, la proposition 23 de la page 683 assure que le système linéaire (S) admet une unique solution. Par conséquent, le système linéaire ( $\tilde{S}$ ) admet également une unique solution. Cela permet de conclure à l'inversibilité de la matrice $\tilde{A}$.

Proposition 25 Détaillons l'algorithme du pivot de Gauss permettant, via des opérations élémentaires sur les lignes, de transformer A en $I_{n}$. Par abus de notation, à chaque instant de l'algorithme, la matrice considérée sera toujours notée A, et ses coefficients $a_{i,j}$.

- Étape 1 : on transforme A en une matrice triangulaire. Ce procédé se fait par récurrence sur la taille de la matrice.

\* Si la matrice est de taille 1, il n'y a rien à faire.

\* Sinon, on remarque que, pour que la relation $A^{-1}A = I_n$ puisse avoir lieu, il est nécessaire que la première colonne de $A$ soit non nulle.

★ Choisissons un coefficient non nul $a_{i,1}$, avec $i \in [[1,n]]$, que l'on appelle pivot, et plaçons-le en position $(1,1)$, via l'échange de lignes $L_1 \leftrightarrow L_i$.

★ Annulons ensuite tous les coefficients situés sous le pivot, via les transvections :

$$
L_{j} \leftarrow L_{j} - \frac {a_{j , 1}}{a_{1 , 1}} L_{1} \quad \text { pour } \quad j \in [ [ 2, n ] ].
$$

★ La matrice ainsi obtenue vérifie les hypothèses du lemme 24 de la page 684 ; la sous-matrice $(a_{i,j})_{2\leqslant i,j\leqslant n}$ est donc inversible. On poursuit alors l'algorithme sur cette sous-matrice (on peut remarquer que chaque opération élémentaire sur les lignes de cette sous-matrice correspond à une opération élémentaire sur les lignes $L_2,\ldots,L_n$ de $A$, ne modifiant pas sa première colonne puisque tous les coefficients $a_{i,1}$ sont nuls pour $i\in[[2,n]]$ ).

- Étape 2 : on fait apparaître une diagonale de 1. Pour cela, on effectue les dilatations :

$$
L_{i} \leftarrow \frac {1}{a_{i , i}} L_{i} \quad \text { pour } \quad i \in [ [ 1, n ] ].
$$

- Étape 3 : on obtient finalement $I_n$ en annulant tous les coefficients non diagonaux. Pour $j$ allant de $n$ à 2, on effectue les transvections :

$$
L_{i} \leftarrow L_{i} - a_{i, j} L_{j} \quad \text { pour } \quad i \in [ [ 1, j - 1 ] ].
$$

Lors de ce processus, chacune des transvections $L_{i} \leftarrow L_{i} - a_{i,j} L_{j}$ annule le coefficient d'indice $(i,j)$ de la matrice, sans en modifier aucun autre.

$$
\left( \begin{array}{ccccccc} 1 & & & & \star & 0 & 0 \\ & \ddots & (\star) & & \vdots & \vdots & \vdots \\ & & & \star & a_{i, j} & \vdots & \vdots \\ & & \ddots & 0 & \vdots & \vdots \\ & & \ddots & \vdots & \vdots & \vdots \\ (0) & & & \ddots & 0 & \vdots \\ & & & 1 & 0 & \vdots \\ & & & & 1 & 0 \\ & & & & & 1 \end{array} \right)
$$

<!-- p. 31 -->
Proposition 26 La transposition conservant l'inversibilité, on peut, quitte à transposer, montrer le résultat pour une matrice triangulaire supérieure.

- Soit $A \in \mathcal{T}_n^+(\mathbb{K})$. Si les coefficients diagonaux de $A$ sont tous non nuls, alors il est immédiat que, pour tout $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système $AX = Y$ possède une unique solution, donc la matrice $A$ est inversible.

- Montrons l'autre sens par récurrence sur $n$.

\* Le cas n = 1 est évident.

\* Soit $n \geqslant 2$. Supposons le résultat vrai au rang $n-1$ et montrons-le au rang $n$. Soit $A = (a_{i,j})_{1 \leqslant i,j \leqslant n} \in \mathcal{T}_{n}^{+}(\mathbb{K}) \cap \mathcal{GL}_{n}(\mathbb{K})$. La matrice $A$ vérifiant les hypothèses du lemme 24 de la page 684, on obtient, d'une part, $a_{1,1} \neq 0$, et d'autre part, l'inversibilité de la sous-matrice $\tilde{A} = (a_{i,j})_{2 \leqslant i,j \leqslant n}$. Puisque $\tilde{A}$ est aussi triangulaire supérieure, l'hypothèse de récurrence s'applique : les coefficients diagonaux de $\tilde{A}$ sont tous non nuls. Cela termine la preuve, car les coefficients diagonaux de $\tilde{A}$ sont les $a_{i,i}$, pour $i \in [2,n]$.

Proposition 27 La relation $(A^T)^{-1} = (A^{-1})^T$ nous permet, quitte à transposer, de montrer le résultat uniquement pour des matrices triangulaires supérieures. Soit donc $A \in \mathcal{T}_n^+(\mathbb{K}) \cap \mathcal{GL}_n(\mathbb{K})$. Appliquons la méthode d'inversion d'une matrice par opérations élémentaires présentée à la page 684; on obtient $A^{-1}$ en effectuant, sur la matrice $I_n$, les mêmes opérations élémentaires que celles permettant transformer $A$ en $I_n$. Puisque $A$ est triangulaire supérieure, seules les deux dernières étapes de l'algorithme sont à réaliser :

- rendre les coefficients diagonaux égaux à 1 ; pour cela, on réalise des dilatations ;

- annuler tous les coefficients situés strictement au dessus de la diagonale; pour cela, on réalise des transvections de la forme $L_i \leftarrow L_i + \lambda L_j$ avec $i < j$.

Or, toute opération élémentaire de la forme ci-dessus préserve le caractère triangulaire supérieur d'une matrice. La matrice $I_{n}$ étant triangulaire supérieure, la matrice $A^{-1}$ l'est aussi.
