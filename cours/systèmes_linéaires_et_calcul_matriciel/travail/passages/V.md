# Dossier de la partie V

## Plan

I. Matrices et combinaisons linéaires
II. Produit matriciel et transposition
III. Opérations élémentaires et systèmes linéaires
IV. Résolution des systèmes linéaires
V. Matrices carrées
  A. Calcul dans l'ensemble des matrices carrées
    1. Produit de matrices carrées
    2. Puissances d'une matrice
    3. Formule du binôme et factorisation
    4. Matrices nilpotentes
  B. Matrices carrées particulières
    1. Matrices diagonales et matrices scalaires
    2. Matrices triangulaires
    3. Matrices symétriques et antisymétriques
  C. Trace d'une matrice carrée
    1. Définition
    2. Propriétés de la trace
  D. Calcul de puissances et applications
    1. Trois méthodes de calcul des puissances
    2. Suites définies par une matrice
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
| V | exposant d'une puissance de matrice | $k$ | $p$ |
| V | matrice nilpotente | $N$ | $D$ (L1, exemple 1,2,6) |
| V | indice de nilpotence | $k_0$ | $p$ |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | V | R202, R203 | nilpotente : il existe k dans N* tel que la puissance k-ième soit nulle ; l'indice est le plus petit de ces entiers ; il vaut au moins 2 sauf pour la matrice nulle, d'indice 1 (L1 l'oublie) |
| D1 | toutes | toutes | K est R ou C (L2 dit « un corps ») ; n, p, q, r sont des entiers non nuls |
| D2 | toutes | toutes | un exemple réel de L7 s'énonce dans R ; les résultats généraux s'énoncent dans K |
| D11 | V | R199, R200 | pour la formule du binôme et la factorisation, l'exposant est k et l'indice de sommation i ; la factorisation est écrite pour k au moins 1 |
| D12 | V, VII | R220, R327 | les énoncés sur les triangulaires se prouvent pour les supérieures, puis se transposent |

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

ERREUR | R249 | - | L1 p.6 | somme jusqu'à n, en supposant n au moins 2 | somme jusqu'à p ; la formule vaut pour tout p | le cas p = 0 et p = 1 se vérifie directement
ERREUR | R214 | - | L4 p.17, L5 p.17 | la matrice CL est de taille 1 | la matrice LC est de taille 1 | C a n lignes et 1 colonne

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R189 | Stabilité des matrices carrées par combinaison linéaire et produit | théorème | L1:l137-138,L2:l285-293,L3:l77,L4:l656 | V.A.1 | mixte |
| R190 | Produit non commutatif dès que n vaut 2 | remarque | L1:l137-138,L4:l683,L5:l681 | V.A.1 | mixte |
| R191 | Matrices qui commutent | définition | L5:l711 | V.A.1 | garder L5 |
| R192 | Matrices de taille 1 identifiées aux scalaires | remarque | L4:l681,L5:l679 | V.A.1 | mixte |
| R193 | L'ensemble des matrices carrées est un anneau | proposition + preuve | L4:l667-671,L4:l685,L4:l1274-1278 | V.A.1 | HP PT/PTSI |
| R194 | Puissances d'une matrice carrée | définition | L1:l149,L2:l285-293,L3:l132-135,L4:l715,L5:l683-691 | V.A.2 | mixte |
| R195 | Règles de calcul des puissances | propriété | L5:l693-696 | V.A.2 | garder L5 |
| R196 | Puissances de la matrice pleine de 1 | exemple | L1:l268,L3:l138-140 | V.A.2 | mixte |
| R197 | Puissances conjecturées puis prouvées par récurrence | exemple | L2:l296-314 | V.A.2 | garder L2 |
| R198 | Développement du carré d'une somme sans commutation | mise en garde | L2:l318-321,L3:l150-153 | V.A.3 | mixte |
| R199 | Formule du binôme pour deux matrices qui commutent | théorème + preuve | L1:l153-156,L2:l324-334,L3:l146,L4:l687-694,L5:l699-706,L3:l148,L5:l709 | V.A.3 | mixte |
| R200 | Factorisation d'une différence de puissances | théorème + preuve | L1:l153-156,L3:l146,L4:l697-706,L5:l713-722,L3:l148,L5:l725 | V.A.3 | mixte |
| R201 | Vérifier que les matrices commutent avant d'appliquer les formules | mise en garde | L3:l150-153,L4:l711,L5:l729 | V.A.3 | mixte |
| R202 | Matrice nilpotente | définition | L1:l248,L3:l142,L4:l717-719,L5:l731-733 | V.A.4 | contradiction C1 |
| R203 | Indice de nilpotence | définition | L1:l248,L3:l142,L4:l738-741,L5:l752-755 | V.A.4 | contradiction C1 |
| R204 | Matrice nilpotente élémentaire de taille 2 | exemple | L3:l144 | V.A.4 | garder L3 |
| R205 | Matrice nilpotente de taille 2 sans coefficient nul | exemple | L4:l722,L5:l736 | V.A.4 | mixte |
| R206 | Matrice nilpotente de taille 3 | exemple | L4:l724,L5:l738 | V.A.4 | mixte |
| R207 | Matrices élémentaires nilpotentes | exemple | L4:l726-733,L5:l740-747 | V.A.4 | mixte |
| R208 | Matrice diagonale et notation Diag | définition | L1:l127,L2:l968,L3:l201-203,L3:l221-230,L4:l746-756,L5:l760-770 | V.B.1 | mixte |
| R209 | Matrice scalaire | définition | L1:l123-125,L3:l201-203,L4:l746-756,L5:l760-770 | V.B.1 | mixte |
| R210 | Matrices diagonales de tailles 2 et 3 | exemple | L2:l970-975 | V.B.1 | garder L2 |
| R211 | Une matrice scalaire est diagonale | remarque | L4:l760,L5:l772-774 | V.B.1 | mixte |
| R212 | Une matrice scalaire commute avec toute matrice carrée | remarque | L4:l762,L5:l776 | V.B.1 | mixte |
| R213 | Produit par une matrice scalaire, matrice rectangulaire | remarque | L4:l764-767,L5:l778-781 | V.B.1 | mixte |
| R214 | Carré du produit d'une colonne par une ligne | exemple | L4:l771-782,L5:l785-800 | V.B.1 | mixte ; à compléter : c'est LC, pas CL, qui est de taille 1 |
| R215 | Combinaisons linéaires et produits de matrices diagonales | proposition + preuve | L1:l140-144,L1:l227,L3:l221-230,L4:l799-801,L5:l817-819,L4:l803,L5:l821 | V.B.1 | mixte |
| R216 | Produit de deux matrices diagonales 3x3 | exemple | L4:l184-187,L5:l188-191 | V.B.1 | mixte |
| R217 | Puissances d'une matrice diagonale | corollaire | L1:l151,L2:l978-983 | V.B.1 | mixte |
| R218 | Produit d'une matrice par une matrice diagonale | méthode | L4:l787-793,L5:l805-811 | V.B.1 | mixte |
| R219 | Lien avec les matrices de dilatation | exemple | L4:l795-797,L5:l813-815 | V.B.1 | mixte |
| R220 | Matrice triangulaire supérieure | définition | L1:l131,L2:l940-949,L3:l205-217,L4:l807-815,L5:l825-833 | V.B.2 | mixte |
| R221 | Matrice triangulaire inférieure | définition | L1:l129,L2:l928-937,L3:l205-217,L4:l807-815,L5:l825-833 | V.B.2 | mixte |
| R222 | Matrice triangulaire | remarque | L4:l819,L5:l835-837 | V.B.2 | mixte |
| R223 | Matrices triangulaires de tailles 2 et 3 | exemple | L2:l952-965 | V.B.2 | garder L2 |
| R224 | Transposée d'une matrice triangulaire | remarque | L4:l821,L5:l839 | V.B.2 | mixte |
| R225 | Triangulaire supérieure et inférieure : diagonale | propriété | L2:l968,L3:l219,L4:l823,L5:l841 | V.B.2 | mixte |
| R226 | Combinaisons linéaires de matrices triangulaires | théorème + preuve | L3:l233-235,L4:l825,L5:l843,L3:l238-244 | V.B.2 | mixte |
| R227 | Produit de matrices triangulaires et diagonale du produit | proposition + preuve | L1:l147,L1:l227,L3:l233-235,L4:l830-834,L5:l848-852,L4:l838-841,L5:l854-857,L3:l238-244,L4:l1281-1299,L5:l1324-1342 | V.B.2 | mixte |
| R228 | Sous-anneaux de matrices triangulaires | remarque | L4:l844 | V.B.2 | HP PT/PTSI |
| R229 | Matrice symétrique | définition | L1:l133-135,L2:l1129-1137,L3:l191-193,L4:l846-854,L5:l860-868 | V.B.3 | mixte |
| R230 | Matrice antisymétrique | définition | L1:l133-135,L2:l1156-1164,L3:l191-193,L4:l846-854,L5:l860-868 | V.B.3 | mixte |
| R231 | Deux matrices symétriques | exemple | L2:l1139-1144 | V.B.3 | garder L2 |
| R232 | Deux matrices antisymétriques | exemple | L2:l1166-1169 | V.B.3 | garder L2 |
| R233 | Matrices 3x3 symétrique et antisymétrique | exemple | L3:l195-197 | V.B.3 | garder L3 |
| R234 | Diagonale nulle d'une matrice antisymétrique | remarque | L2:l1172,L3:l195-197,L4:l858,L5:l870-872 | V.B.3 | mixte |
| R235 | Seule la matrice nulle est symétrique et antisymétrique | remarque | L4:l860,L5:l874 | V.B.3 | mixte |
| R236 | Produit d'une matrice par sa transposée | exemple | L2:l1147-1151 | V.B.3 | garder L2 |
| R237 | Décomposition unique en symétrique plus antisymétrique | propriété + preuve | L2:l1174-1176,L4:l862-872,L5:l876-886 | V.B.3 | mixte |
| R238 | Vérification directe de la décomposition | preuve | L2:l1178 | V.B.3 | autre preuve de R237 |
| R239 | Décomposition d'une matrice 2x2 | exemple | L2:l1180-1183 | V.B.3 | garder L2 |
| R240 | Trace d'une matrice carrée | définition | L2:l1062-1067,L3:l248-254 | V.C.1 | mixte |
| R241 | Traces de deux matrices | exemple | L2:l1070-1074 | V.C.1 | garder L2 |
| R242 | Linéarité de la trace | théorème + preuve | L2:l1076-1086,L3:l248-254,L2:l1089-1124,L3:l256-267 | V.C.2 | mixte |
| R243 | Trace de la transposée | théorème + preuve | L2:l1076-1086,L2:l1089-1124 | V.C.2 | garder L2 |
| R244 | Trace du produit AB et du produit BA | théorème + preuve | L2:l1076-1086,L3:l248-254,L3:l256-267,L2:l1089-1124 | V.C.2 | mixte |
| R245 | AB - BA ne vaut jamais l'identité | exemple | L3:l270 | V.C.2 | garder L3 |
| R246 | Puissances par conjecture et récurrence | méthode | L1:l250-254 | V.D.1 | garder L1 |
| R247 | Puissances par la formule du binôme | méthode | L1:l256-261 | V.D.1 | garder L1 |
| R248 | Puissances par une relation polynomiale | méthode | L1:l264-266 | V.D.1 | garder L1 |
| R249 | Puissances d'une triangulaire 3x3 avec le binôme | exemple | L1:l270-282 | V.D.1 | garder L1 |
| R250 | Puissances d'une triangulaire 4x4 avec le binôme | exemple | L2:l336-356 | V.D.1 | garder L2 |
| R251 | Puissances avec une partie nilpotente de carré nul | exemple | L3:l156-158 | V.D.1 | garder L3 |
| R252 | Puissances avec une relation polynomiale de degré 2 | exemple | L1:l285-302 | V.D.1 | garder L1 |
| R253 | Terme général d'une suite de matrices colonnes | méthode | L1:l492-499 | V.D.2 | garder L1 |
| R254 | Suite de matrices colonnes de taille 2 | exemple | L1:l501-507 | V.D.2 | garder L1 |
| R255 | Suite récurrente linéaire double écrite avec une matrice | méthode | L1:l509-517 | V.D.2 | garder L1 |
| R256 | Deux suites récurrentes imbriquées écrites avec une matrice | méthode | L1:l519-525 | V.D.2 | garder L1 |

# Extraits des sources

## L1 p. 2, lignes 115-164
- L'opération $L_{i} \leftarrow L_{i} + \lambda L_{j}$ s'obtient en multipliant A à gauche par $T_{i,j}^{n}(\lambda)$;

Remarque : de façon analogue, on peut agir sur les colonnes de A en multipliant A à droite par les matrices d'opérations élémentaires.

<!-- p. 3 -->
### Matrices carrées

Définition : Soit $A \in \mathcal{M}_n(\mathbb{K})$. On dit que

- $A$ est scalaire, s'il existe $\lambda \in \mathbb{K}$ tel que $A = \lambda \cdot I_n$.

- A est diagonale, $si: \forall (i,j) \in [1,n]^2$, $(i \neq j) \Rightarrow a_{i,j} = 0$

- A est triangulaire inférieure, $si: \forall (i,j) \in [[1,n]]^2$, $(i < j) \Rightarrow a_{i,j} = 0$

- A est triangulaire supérieure, $si: \forall (i,j) \in [1,n]^2$, $(i > j) \Rightarrow a_{i,j} = 0$

- $A$ est symétrique (resp. antisymétrique) si $A^T = A$ (resp. $A^T = -A$ ).

Notation : $S_{n}(\mathbb{K})$ (respectivement $\mathcal{A}_{n}(\mathbb{K})$ ) désigne l'ensemble des matrices symétriques (respectivement antisymétriques) de $\mathcal{M}_{n}(\mathbb{K})$.

Théorème 12.6.— Stabilité de $\mathcal{M}_n(\mathbb{K})$ par combinaison linéaire et produit —.
Toute combinaison linéaire ou tout produit de matrices carrées d'ordre $n$ est une matrice carrée d'ordre $n$. Le produit est non commutatif dans $\mathcal{M}_n(\mathbb{K})$ lorsque $n \geqslant 2$.

Proposition 12.7.— Produit de matrices diagonales —. Le produit de deux matrices diagonales est une matrice diagonale. Plus précisément,
Soit $D = \text{Diag}(\lambda_1, \ldots, \lambda_n) \in \mathcal{M}_n(\mathbb{K})$ et $D' = \text{Diag}(\mu_1, \ldots, \mu_n) \in \mathcal{M}_n(\mathbb{K})$ les matrices diagonales définies par la liste de leurs coefficients diagonaux. Alors

$$
D \times D^{\prime} = D^{\prime} \times D = \operatorname{Diag} (\lambda_{1} \mu_{1}, \dots , \lambda_{n} \mu_{n})
$$

Remarque : plus généralement, le produit de matrices triangulaires supérieures (respectivement inférieures) est également une matrice triangulaire supérieure (respectivement inférieure).

Définition : Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice carrée d'ordre $n$. On définit les puissances successives de $A$ par $A^{0} = I_{n}$ et la relation de récurrence $\forall k \in \mathbb{N}$, $A^{k+1} = A \times A^{k}$.

Corollaire 12.8.— Cas des matrices diagonales —. Soit $D = \text{Diag}(\lambda_1, \ldots, \lambda_n)$ une matricce diagonale et $p \in N$. Alors $D^{p} = \text{Diag}(\lambda_{1}^{p}, \ldots, \lambda_{n}^{p})$.

Théorème 12.9.— Formule de Newton et identité géométrique —. Soit $A, B \in \mathcal{M}_{n}(\mathbb{K})$ telles que $A \times B = B \times A$. Alors

$$
\boxed {\bullet (A + B)^{p} = \sum_{k = 0}^{p} \binom {p} {k} A^{k} \times B^{p - k} \quad \bullet A^{p + 1} - B^{p + 1} = (A - B) \times \sum_{k = 0}^{p} A^{k} \times B^{p - k}}
$$

### Matrices carrées inversibles

Définition : Une matrice carrée $A \in \mathcal{M}_{n}(\mathbb{K})$ est dite inversible s'il existe $B \in \mathcal{M}_{n}(\mathbb{K})$ telle que $A \times B = I_{n}$ et $B \times A = I_{n}$. En ce cas, $B$ est unique : c'est l'inverse de $A$. On note $B = A^{-1}$.

Définition : L'ensemble des matrices carrées d'ordre n inversibles est appelé le groupe linéaire d'ordre n et on le note $\mathrm{GL}_{\mathrm{n}}(\mathbb{K})$.

## L1 p. 5, lignes 219-235
$$

![Figure](figures/calcul-matriciel-1-p5-1.jpg)

Cette disposition vaut aussi pour les produits de trois matrices ou plus encore. Il suffit d'écrire tous les facteurs à droite de B et d'effectuer les produits de proche en proche.

![Figure](figures/calcul-matriciel-1-p5-2.jpg)

Remarque : le produit de deux matrices triangulaires supérieures (resp. inférieures) est une ma-trice triangulaire supérieure (resp. inférieure), le produit de matrices diagonales est une matrice diagonale.

Mise en œuvre : exercices 12.1 à 12.4.

### Produit contre une matrice ligne ou colonne

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ une matrice de $n$ lignes $p$ colonnes. On note

- $C_1, C_2, \ldots, C_p \in \mathcal{M}_{n,1}(K)$ les $p$ colonnes de $A$ ;

## L1 p. 5, lignes 240-310
- $A \times \Gamma = \gamma_1 \cdot C_1 + \gamma_2 \cdot C_2 + \cdots + \gamma_p \cdot C_p$ est une combinaison linéaire des colonnes de $A$ ;

- $\Lambda \times A = \lambda_1 \cdot L_1 + \lambda_2 \cdot L_2 + \cdots + \lambda_n \cdot L_n$ est une combinaison linéaire des lignes de $A$.

<!-- p. 6 -->
### Puissances d'une matrice carrée

Tout d'abord, introduisons la notion de matrice nilpotente. On dit que N, matrice carrée d'ordre n, est nilpotente d'ordre p si et seulement si $N^{p} = 0$ et $N^{p-1} \neq 0$. Il est clair que p est un entier au moins égal à 2 (car $N^{0} = I_{n}$ par convention). Enfin, bien que certaines matrices nilpotentes « se devinent » (elles sont triangulaires avec la diagonale principale composée seulement de zéros), pour d'autres, il faut faire le produit.

Méthode 12.2.— Comment calculer les puissances d'une matrice carrée
Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice carrée. Pour calculer les puissances successives de $A$, plusieurs pistes sont possibles.

Par récurrence
Calculer les premières puissances de A puis conjecturer l'expression de $A^{p}$ en fonction de p et enfin démontrer cette formule par récurrence.

À l'aide de la formule du binôme de Newton :

Décomposer A sous la forme $A = D + N$ comme somme de deux matrices qui commutent, une matrice D diagonale et une matrice N nilpotente. On a alors

$$
A^{p} = (D + N)^{p} \sum_{k = 0}^{p} \binom {p} {k} N^{k} D^{p - k}.
$$

▶ En utilisant une relation polynomiale

Partir d'une relation polynômiale simple de variable $A$, c'est-à-dire d'une égalité écrivant $A^{m}$ comme combinaison linéaire de $A^{m-1}, \ldots, A, I_{n}$. On établit une relation de récurrence en partant de $A^{m+1} = AA^{m}$.

Exemple : illustrons la première piste de la méthode 12.2 pour calculer les puissances successives de la matrice $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix}$. On a $A^{2} = \begin{pmatrix} 3 & 3 & 3 \\ 3 & 3 & 3 \\ 3 & 3 & 3 \end{pmatrix} = 3 \cdot \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix} = 3 \cdot A$. On en déduit que $A^{3} = A \times A^{2} = 3 \cdot A^{2} = 9 \cdot A$. Une récurrence - immédiate ici - montre que pour tout $p \in \mathbb{N}^{\star}$, $A^{p} = 3^{p-1}A$.

Exemple : illustrons la deuxième piste. Posons $A = \begin{pmatrix} 1 & 2 & 6 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$. On écrit :

$$
A = \left( \begin{array}{ccc} {1} & {0} & {0} \\ {0} & {1} & {0} \\ {0} & {0} & {1} \end{array} \right) + \left( \begin{array}{ccc} {0} & {2} & {6} \\ {0} & {0} & {2} \\ {0} & {0} & {0} \end{array} \right) = I_{3} + D, \mathrm{où} D = \left( \begin{array}{ccc} {0} & {2} & {6} \\ {0} & {0} & {2} \\ {0} & {0} & {0} \end{array} \right).
$$

Un calcul rapide de $D^2$ et $D^3$ montre que la matrice $D$ est nilpotente d'ordre 3. On peut remarquer (et ceci est valable pour toute matrice nilpotente d'ordre 3) que $D^k = 0$ pour $k \geqslant 3$. Comme $I_3$ et $D$ commutent (car $I_3D = DI_3 = D$ ), on peut appliquer la formule du binôme de Newton (en supposant $n \geqslant 2$ ):

$$
A^{p} = \sum_{k = 0}^{n} \binom {p} {k} I_{3}^{p - k} D^{k} = \sum_{k = 0}^{p} \binom {p} {k} D^{k} = \binom {p} {0} I_{3} + \binom {p} {1} D + \binom {p} {2} D^{2}.
$$

On en déduit $A^{p}=I_{3}+pD+\frac{p(p-1)}{2}D^{2}=\left(\begin{array}{ccc}1 & 2p & 2p(p+2) \\ 0 & 1 & 2p \\ 0 & 0 & 1\end{array}\right)$.

<!-- p. 7 -->
Exemple : soit $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$. On calcule $A^{2} = \begin{pmatrix} 6 & 5 & 5 \\ 5 & 6 & 5 \\ 5 & 5 & 6 \end{pmatrix}$. On remarque que $A^{2} = 5A - 4I_{3}$.
Nous allons déduire de cette relation polynomiale l'expression des puissances successives de A.
On part de $A^{2} = \alpha_{2}A + \beta_{2}I_{3}$, puis on remarque par récurrence que :

$$
\forall p \in \mathbb {N}, A^{p} = \alpha_{p} A + \beta_{p} I_{3}.
$$

Cette relation est évidemment vraie pour $p = 0$ en posant $\alpha_0 = 0$ et $\beta_0 = 1$ et pour $p = 1$ en posant $\alpha_1 = 1$ et $\beta_1 = 0$. On en déduit alors $A^p$ en exprimant $\alpha_p$ et $\beta_p$ en utilisant des relations de récurrence d'ordre 2. Ainsi, on peut écrire $A^{p+1} = A^p A = (\alpha_p A + \beta_p I_3)A = \alpha_p A^2 + \beta_p A$. Comme $A^2 = 5A - 4I_3$, il s'ensuit que

$$
A^{p + 1} = \alpha_{p} (5 A - 4 I_{3}) + \beta_{p} A = (5 \alpha_{p} + \beta_{p}) A - 4 \alpha_{p} I_{3} = \alpha_{p + 1} A + \beta_{p + 1} I_{3}
$$

Par identification, $\left\{ \begin{array}{l} 5\alpha_p + \beta_p = \alpha_{p+1} \\ -4\alpha_p = \beta_{p+1} \end{array} \right.$. Cela donne $\alpha_{p+2} - 5\alpha_{p+1} + 4\alpha_p = 0$ et en utilisant le cours sur les récurrences linéaires d'ordre 2 des suites on remarque que $\alpha_p$ est une combinaison linéaire de 1 et de $4^p$. En utilisant le fait que $\alpha_0 = 0$ et $\alpha_1 = 1$, on a: $\alpha_p = (4^p - 1)/3$ et on trouve ensuite $\beta_p$. On conclut

$$
A^{p} = \frac {1}{3} (4^{p} - 1) A + \frac {4}{3} (1 - 4^{p - 1}) I_{3} = \frac {1}{3} \left( \begin{array}{l l l} 4^{p} + 2 & 4^{p} - 1 & 4^{p} - 1 \\ 4^{p} - 1 & 4^{p} + 2 & 4^{p} - 1 \\ 4^{p} - 1 & 4^{p} - 1 & 4^{p} + 2 \end{array} \right).
$$

Mise en œuvre : exercice 12.5, exercice 12.6 et les exercices de 12.12 à 12.14.

### Matrices carrées inversibles

### Méthodes de calcul pratique de l'inverse

## L1 p. 11, lignes 484-527
Cette dernière matrice est triangulaire et possède un coefficient nul sur la diagonale : elle n'est pas inversible. Donc A n'est pas inversible.

Notation : ici $A \sim B$ signifie que $B$ s'obtient à partir de $A$ en lui appliquant un nombre fini d'opérations élémentaires sur les lignes ou sur les colonnes.

Mise en œuvre : exercice 12.7, exercice 12.9 et exercice 12.11.

### Matrices et suites numériques

### Suites géométriques de matrices colonnes

Méthode 12.7.— Comment déterminer le terme général d'une suite de matrices
Soit $(U_n)_{n \in \mathbb{N}}$ la suite de matrices colonnes de taille $p \times 1$ définie par la donnée de son premier terme $U_0$ et la relation de récurrence $U_{n+1} = A U_n$ où $A$ est une matrice carrée d'ordre $p$. Pour expliciter la matrice $U_n$,

1 On observe que pour tout entier $n \in \mathbb{N}$, $U_n = A^n U_0$.

② Il ne reste plus dès lors qu'à calculer la puissance n-ième de la matrice A.

Exemple : soit $U_{0}=\left(\begin{array}{c}1\\ 1\end{array}\right)$ et $A=\left(\begin{array}{cc}7 & -12\\ 4 & -7\end{array}\right)$. On souhaite expliciter le terme de rang n de la suite de matrices colonnes vérifiant la relation de récurrence $\forall n\in N$, $U_{n+1}=A\times U_{n}$.

1 On observe que $U_{n}=A^{n}\times U_{0}$.

☐2 On démontre par récurrence par exemple, que $A^{n}=\left(\begin{array}{ll}4-3\cdot(-1)^{n}&6\cdot(-1)^{n}-6\\2-2\cdot(-1)^{n}&4\cdot(-1)^{n}-3\end{array}\right)$.

On peut conclure que $U_{n}=\left(\begin{array}{l}3\cdot(-1)^{n}-2\\2\cdot(-1)^{n}-1\end{array}\right)$

La méthode précédente s'applique notamment pour l'étude de suites récurrente (double, triple, etc.) ou pour des suites récurrentes linéaires imbriquées.

- Soit $(u_n)$ la suite définie par la donnée de ses deux premiers termes et la relation de récurrence :

$$
\forall n \in \mathbb {N}, u_{n + 2} = a u_{n + 1} + b u_{n}
$$

Pour expliciter matriciellement le terme général de la suite $(u_{n})$, on introduit une suite de matrice colonnes, $U_{n}=\left(\begin{array}{c}u_{n}\\ u_{n+1}\end{array}\right)$, telle que $U_{0}=\left(\begin{array}{c}u_{0}\\ u_{1}\end{array}\right)$ et $\forall n\in N$, $U_{n+1}=\left(\begin{array}{cc}0 & 1\\ b & a\end{array}\right)\times U_{n}$.

- Soit $(u_n)$ et $(v_n)$ définies par la donnée de leurs premiers termes $u_0, v_0$ et la relation de récurrence

$$
\forall n \in \mathbb {N}, \left\{ \begin{array}{l c l l} u_{n + 1} & = & a u_{n} & + b v_{n} \\ v_{n + 1} & = & c u_{n} & + d v_{n} \end{array} \right.
$$

Pour expliciter le terme général de deux suites, on introduit une suite de matrice colonnes, $U_{n} = \begin{pmatrix} u_{n} \\ v_{n} \end{pmatrix}$, telle que $U_{0} = \begin{pmatrix} u_{0} \\ v_{0} \end{pmatrix}$ et $\forall n \in N$, $U_{n+1} = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \times U_{n}$

Mise en œuvre : exercice 12.12, exercice 12.13 et exercice 12.14.

## L2 p. 6, lignes 277-364
$$
\delta_{i, j} = \left\{ \begin{array}{l l} 0 & \text { si } i \neq j \\ 1 & \text { si } i = j. \end{array} \right.
$$

Alors le terme général de la matrice identité $I_{p}$ est $\delta_{i,j}$ avec i et j entiers, compris entre 1 et p. La matrice produit $AI_{p}$ est une matrice appartenant à $M_{n,p}(\mathbb{K})$ dont le terme général $c_{ij}$ est donné par la formule $c_{ij} = \sum_{k=1}^{p} a_{ik} \delta_{kj}$. Dans cette somme, i et j sont fixés et k prend toutes les valeurs comprises entre 1 et p. Si $k \neq j$ alors $\delta_{kj} = 0$, et si k = j alors $\delta_{kj} = 1$. Donc dans la somme qui définit $c_{ij}$, tous les termes correspondant à des valeurs de k différentes de j sont nuls et il reste donc $c_{ij} = a_{ij} \delta_{jj} = a_{ij} 1 = a_{ij}$. Donc les matrices $AI_{p}$ et A ont le même terme général et sont donc égales. L'égalité $I_{n}A = A$ se démontre de la même façon.

### 2.6. Puissance d'une matrice

Dans l'ensemble $M_{n}(\mathbb{K})$ des matrices carrées de taille $n \times n$ à coefficients dans K, la multiplication des matrices est une opération interne : si $A, B \in M_{n}(\mathbb{K})$ alors $AB \in M_{n}(\mathbb{K})$.

En particulier, on peut multiplier une matrice carrée par elle-même : on note $A^{2}=A\times A$, $A^{3}=A\times A\times A$. On peut ainsi définir les puissances successives d'une matrice :

Définition 6.

Pour tout $A \in M_{n}(\mathbb{K})$, on définit les puissances successives de A par $A^{0} = I_{n}$ et $A^{p+1} = A^{p} \times A$ pour tout $p \in N$. Autrement dit, $A^{p} = A \times A \times \cdots \times A$.

($p$ facteurs)

<!-- p. 7 -->
Exemple 9.

On cherche à calculer $A^p$ avec $A = \begin{pmatrix} 1 & 0 & 1 \\ 0 & -1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$. On calcule $A^2, A^3$ et $A^4$ et on obtient :

$$
A^{2} = \left( \begin{array}{ccc} 1 & 0 & 3 \\ 0 & 1 & 0 \\ 0 & 0 & 4 \end{array} \right) \qquad A^{3} = A^{2} \times A = \left( \begin{array}{ccc} 1 & 0 & 7 \\ 0 & -1 & 0 \\ 0 & 0 & 8 \end{array} \right) \qquad A^{4} = A^{3} \times A = \left( \begin{array}{ccc} 1 & 0 & 15 \\ 0 & 1 & 0 \\ 0 & 0 & 16 \end{array} \right).
$$

L'observation de ces premières puissances permet de penser que la formule est: $A^p = \begin{pmatrix} 1 & 0 & 2^p - 1 \\ 0 & (-1)^p & 0 \\ 0 & 0 & 2^p \end{pmatrix}$.

Démontrons ce résultat par récurrence.

Il est vrai pour p = 0 (on trouve l'identité). On le suppose vrai pour un entier p et on va le démontrer pour $p + 1$. On a, d'après la définition,

$$
A^{p + 1} = A^{p} \times A = \left( \begin{array}{ccc} 1 & 0 & 2^{p} - 1 \\ 0 & (-1)^{p} & 0 \\ 0 & 0 & 2^{p} \end{array} \right) \times \left( \begin{array}{ccc} 1 & 0 & 1 \\ 0 & -1 & 0 \\ 0 & 0 & 2 \end{array} \right) = \left( \begin{array}{ccc} 1 & 0 & 2^{p + 1} - 1 \\ 0 & (-1)^{p + 1} & 0 \\ 0 & 0 & 2^{p + 1} \end{array} \right).
$$

Donc la propriété est démontrée.

### 2.7. Formule du binôme

Comme la multiplication n'est pas commutative, les identités binomiales usuelles sont fausses. En particulier, $(A + B)^{2}$ ne vaut en général pas $A^{2} + 2AB + B^{2}$, mais on sait seulement que

$$
(A + B)^{2} = A^{2} + A B + B A + B^{2}.
$$

Proposition 4 (Calcul de $(A+B)^{p}$ lorsque AB = BA).

Soient A et B deux éléments de $M_{n}(\mathbb{K})$ qui commutent, c'est-à-dire tels que AB = BA. Alors, pour tout entier $p \geqslant 0$, on a la formule

$$
(A + B)^{p} = \sum_{k = 0}^{p} {\binom {p} {k}} A^{p - k} B^{k}
$$

où $\binom{p}{k}$ désigne le coefficient du binôme.

La démonstration est similaire à celle de la formule du binôme pour $(a + b)^{p}$, avec $a, b \in R$.

Exemple 10.

Soit $A = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 1 \end{pmatrix}$. On pose $N = A - I = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & 3 \\ 0 & 0 & 0 & 0 \end{pmatrix}$. La matrice $N$ est nilpotente (c'est-à-dire il

existe $k \in \mathbb{N}$ tel que $N^k = 0$ ) comme le montrent les calculs suivants :

$$
N^{2} = \left( \begin{array}{cccc} 0 & 0 & 2 & 4 \\ 0 & 0 & 0 & 6 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \qquad N^{3} = \left( \begin{array}{cccc} 0 & 0 & 0 & 6 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \qquad \text {et} \qquad N^{4} = 0.
$$

Comme on a $A = I + N$ et les matrices N et I commutent (la matrice identité commute avec toutes les matrices), on peut appliquer la formule du binôme de Newton. On utilise que $I^{k} = I$ pour tout k et surtout que $N^{k} = 0$ si $k \geqslant 4$. On obtient

$$
A^{p} = \sum_{k = 0}^{p} {\binom {p} {k}} N^{k} I^{p - k} = \sum_{k = 0}^{3} {\binom {p} {k}} N^{k} = I + p N + \frac {p (p - 1)}{2 !} N^{2} + \frac {p (p - 1) (p - 2)}{3 !} N^{3}.
$$

<!-- p. 8 -->
D'où

$$
A^{p} = \left( \begin{array}{cccc} 1 & p & p^{2} & p (p^{2} - p + 1) \\ 0 & 1 & 2 p & p (3 p - 2) \\ 0 & 0 & 1 & 3 p \\ 0 & 0 & 0 & 1 \end{array} \right).
$$

Mini-exercices.

1. Soient $A = \begin{pmatrix} 0 & 2 & -2 \\ 6 & -4 & 0 \end{pmatrix}$, $B = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 1 & 0 \\ 2 & -2 & -3 \end{pmatrix}$, $C = \begin{pmatrix} 8 & 2 \\ -3 & 2 \\ -5 & 5 \end{pmatrix}$, $D = \begin{pmatrix} 5 \\ 2 \\ -1 \end{pmatrix}$, $E = \begin{pmatrix} x & y & z \end{pmatrix}$. Quels produits sont possibles? Les calculer!

2. Soient $A = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 1 & 2 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 2 \\ 1 & -1 & 0 \end{pmatrix}$. Calculer $A^2$, $B^2$, $AB$ et $BA$.

## L2 p. 18, lignes 920-991
3. Écrire les matrices suivantes sous forme échelonnée, puis échelonnée réduite : $\begin{pmatrix}1 & 2 & 3 \\ 1 & 4 & 0 \\ -2 & -2 & -3\end{pmatrix}$, $\begin{pmatrix}1 & 0 & 2 \\ 1 & -1 & 1 \\ 2 & -2 & 3\end{pmatrix}$, $\begin{pmatrix}2&0&-2&0\\ 0&-1&1&0\\ 1&-2&1&4\\ -1&2&-1&-2\end{pmatrix}.$

<!-- p. 19 -->
### 6. Matrices triangulaires, transposition, trace, matrices symétriques

### 6.1. Matrices triangulaires, matrices diagonales

Soit A une matrice de taille $n \times n$. On dit que A est triangulaire inférieure si ses éléments au-dessus de la diagonale sont nuls, autrement dit :

$$
i < j \implies a_{i j} = 0.
$$

Une matrice triangulaire inférieure a la forme suivante :

$$
\left( \begin{array}{ccccc} a_{11} & 0 & \dots & \dots & 0 \\ a_{21} & a_{22} & \ddots & & \vdots \\ \vdots & \vdots & \ddots & \ddots & \vdots \\ \vdots & \vdots & & \ddots & 0 \\ a_{n 1} & a_{n 2} & \dots & \dots & a_{n n} \end{array} \right)
$$

On dit que A est triangulaire supérieure si ses éléments en-dessous de la diagonale sont nuls, autrement dit :

$$
i > j \implies a_{i j} = 0.
$$

Une matrice triangulaire supérieure a la forme suivante :

$$
\left( \begin{array}{cccccc} a_{11} & a_{12} & \ldots & \ldots & \ldots & a_{1 n} \\ 0 & a_{22} & \ldots & \ldots & \ldots & a_{2 n} \\ \vdots & \ddots & \ddots & & & \vdots \\ \vdots & & \ddots & \ddots & & \vdots \\ \vdots & & & \ddots & \ddots & \vdots \\ 0 & \ldots & \ldots & \ldots & 0 & a_{n n} \end{array} \right)
$$

Exemple 16.

Deux matrices triangulaires inférieures (à gauche), une matrice triangulaire supérieure (à droite) :

$$
\left( \begin{array}{ccc} 4 & 0 & 0 \\ 0 & -1 & 0 \\ 3 & -2 & 3 \end{array} \right)
$$

$$
\left( \begin{array}{cc} 5 & 0 \\ 1 & -2 \end{array} \right)
$$

$$
\left( \begin{array}{ccc} 1 & 1 & -1 \\ 0 & -1 & -1 \\ 0 & 0 & -1 \end{array} \right)
$$

Une matrice qui est triangulaire inférieure et triangulaire supérieure est dite diagonale. Autrement dit : $i \neq j \implies a_{ij} = 0$.

Exemple 17.

Exemples de matrices diagonales :

$$
\left( \begin{array}{ccc} - 1 & 0 & 0 \\ 0 & 6 & 0 \\ 0 & 0 & 0 \end{array} \right) \qquad \text {et} \qquad \left( \begin{array}{cc} 2 & 0 \\ 0 & 3 \end{array} \right)
$$

Exemple 18 (Puissances d'une matrice diagonale).

Si D est une matrice diagonale, il est très facile de calculer ses puissances $D^{p}$ (par récurrence sur p):

$$
D = \left( \begin{array}{ccccc} \alpha_{1} & 0 & \ldots & \ldots & 0 \\ 0 & \alpha_{2} & 0 & \ldots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ 0 & \ldots & 0 & \alpha_{n - 1} & 0 \\ 0 & \ldots & \ldots & 0 & \alpha_{n} \end{array} \right) \qquad \Longrightarrow \qquad D^{p} = \left( \begin{array}{ccccc} \alpha_{1}^{p} & 0 & \ldots & \ldots & 0 \\ 0 & \alpha_{2}^{p} & 0 & \ldots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ 0 & \ldots & 0 & \alpha_{n - 1}^{p} & 0 \\ 0 & \ldots & \ldots & 0 & \alpha_{n}^{p} \end{array} \right)
$$

<!-- p. 20 -->
### Théorème 4.

Une matrice A de taille $n \times n$, triangulaire, est inversible si et seulement si ses éléments diagonaux sont tous non nuls.

Démonstration. Supposons que A soit triangulaire supérieure.

## L2 p. 21, lignes 1054-1191
Dans le cas d'une matrice carrée de taille $n \times n$, les éléments $a_{11}, a_{22}, \ldots, a_{nn}$ sont appelés les éléments diagonaux.

Sa diagonale principale est la diagonale $(a_{11}, a_{22}, \ldots, a_{nn})$.

$$
\left( \begin{array}{cccc} a_{11} & a_{12} & \ldots & a_{1 n} \\ a_{21} & a_{22} & \ldots & a_{2 n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n 1} & a_{n 2} & \ldots & a_{n n} \end{array} \right)
$$

Définition 11.

La trace de la matrice A est le nombre obtenu en additionnant les éléments diagonaux de A. Autrement dit,

$$
\operatorname{tr} A = a_{11} + a_{22} + \dots + a_{n n}.
$$

Exemple 20.

- Si $A = \begin{pmatrix} 2 & 1 \\ 0 & 5 \end{pmatrix}$, alors tr $A = 2 + 5 = 7$.

- Pour $B = \left( \begin{array}{ccc}1 & 1 & 2 \\ 5 & 2 & 8 \\ 11 & 0 & -10 \end{array} \right)$, tr $B = 1 + 2 - 10 = -7$.

Théorème 6.

Soient A et B deux matrices $n \times n$. Alors :

1. $\operatorname{tr}(A + B) = \operatorname{tr} A + \operatorname{tr} B,$

2. $\operatorname{tr}(\alpha A) = \alpha$ $\operatorname{tr}A$ pour tout $\alpha \in \mathbb{K}$,

3. $\operatorname{tr}(A^T) = \operatorname{tr}A,$

4. $\operatorname{tr}(AB) = \operatorname{tr}(BA)$.

<!-- p. 22 -->
Démonstration.

1. Pour tout $1 \leqslant i \leqslant n$, le coefficient $(i, i)$ de $A + B$ est $a_{ii} + b_{ii}$. Ainsi, on a bien $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B)$.

2. On a $\operatorname{tr}(\alpha A)=\alpha a_{11}+\cdots+\alpha a_{nn}=\alpha(a_{11}+\cdots+a_{nn})=\alpha\operatorname{tr}A.$

3. Étant donné que la transposition ne change pas les éléments diagonaux, la trace de A est égale à la trace de $A^{T}$.

4. Notons $c_{ij}$ les coefficients de $AB$. Alors par définition

$$
c_{i i} = a_{i 1} b_{1 i} + a_{i 2} b_{2 i} + \dots + a_{i n} b_{n i}.
$$

Ainsi,

$$
\begin{array}{r c l r c l} \operatorname{tr} (A B) & = & a_{11} b_{11} & + a_{12} b_{21} & + \dots & + a_{1 n} b_{n 1} \\ & & + a_{21} b_{12} & + a_{22} b_{22} & + \dots & + a_{2 n} b_{n 2} \\ & & \vdots \\ & & + a_{n 1} b_{1 n} & + a_{n 2} b_{2 n} & + \dots & + a_{n n} b_{n n}. \end{array}
$$

On peut réarranger les termes pour obtenir

$$
\begin{array}{r c l r c l} \operatorname{tr} (A B) & = & a_{11} b_{11} & + a_{21} b_{12} & + \dots & + a_{n 1} b_{1 n} \\ & & + a_{12} b_{21} & + a_{22} b_{22} & + \dots & + a_{n 2} b_{2 n} \\ & & \vdots \\ & & + a_{1 n} b_{n 1} & + a_{2 n} b_{n 2} & + \dots & + a_{n n} b_{n n}. \end{array}
$$

En utilisant la commutativité de la multiplication dans K, la première ligne devient

$$
b_{11} a_{11} + b_{12} a_{21} + \dots + b_{1 n} a_{n 1}
$$

qui vaut le coefficient $(1,1)$ de BA. On note $d_{ij}$ les coefficients de BA. En faisant de même avec les autres lignes, on voit finalement que

$$
\operatorname{tr} (A B) = d_{11} + \dots + d_{n n} = \operatorname{tr} (B A).
$$

### 6.4. Matrices symétriques

### Définition 12.

Une matrice A de taille $n \times n$ est symétrique si elle est égale à sa transposée, c'est-à-dire si

$$
A = A^{T},
$$

ou encore si $a_{ij} = a_{ji}$ pour tout $i, j = 1, \ldots, n$. Les coefficients sont donc symétriques par rapport à la diagonale.

### Exemple 21.

Les matrices suivantes sont symétriques :

$$
\left( \begin{array}{cc} 0 & 2 \\ 2 & 4 \end{array} \right) \qquad \left( \begin{array}{ccc} - 1 & 0 & 5 \\ 0 & 2 & -1 \\ 5 & -1 & 0 \end{array} \right)
$$

Exemple 22.

Pour une matrice B quelconque, les matrices $B \cdot B^{T}$ et $B^{T} \cdot B$ sont symétriques.

Preuve: $(BB^{T})^{T} = (B^{T})^{T}B^{T} = BB^{T}$. Idem pour $B^{T}B$.

<!-- p. 23 -->
### 6.5. Matrices antisymétriques

Définition 13.

Une matrice A de taille $n \times n$ est antisymétrique si

$$
A^{T} = -A,
$$

c'est-à-dire si $a_{ij} = -a_{ji}$ pour tout $i, j = 1, \ldots, n$.

Exemple 23.

$$
\left( \begin{array}{cc} 0 & -1 \\ 1 & 0 \end{array} \right) \qquad \left( \begin{array}{ccc} 0 & 4 & 2 \\ -4 & 0 & -5 \\ -2 & 5 & 0 \end{array} \right)
$$

Remarquons que les éléments diagonaux d'une matrice antisymétrique sont toujours tous nuls.

Exemple 24.

Toute matrice est la somme d'une matrice symétrique et d'une matrice antisymétrique.

Preuve : Soit A une matrice. Définissons $B = \frac{1}{2}(A + A^{T})$ et $C = \frac{1}{2}(A - A^{T})$. Alors d'une part $A = B + C$ ; d'autre part B est symétrique, car $B^{T} = \frac{1}{2}(A^{T} + (A^{T})^{T}) = \frac{1}{2}(A^{T} + A) = B$ ; et enfin C est antisymétrique, car $C^{T} = \frac{1}{2}(A^{T} - (A^{T})^{T}) = -C$.

Exemple :

$$
\text {Pour} \quad A = \left( \begin{array}{cc} 2 & 10 \\ 8 & -3 \end{array} \right) \qquad \text {alors} \qquad A = \underbrace {\left( \begin{array}{cc} 2 & 9 \\ 9 & -3 \end{array} \right)}_{\text {symétrique}} + \underbrace {\left( \begin{array}{cc} 0 & 1 \\ -1 & 0 \end{array} \right)}_{\text {antisymétrique}}.
$$

Mini-exercices.

1. Montrer que la somme de deux matrices triangulaires supérieures reste triangulaire supérieure. Montrer que c'est aussi valable pour le produit.

2. Montrer que si A est triangulaire supérieure, alors $A^{T}$ est triangulaire inférieure. Et si A est diagonale?

## L3 p. 2, lignes 69-85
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

## L3 p. 3, lignes 124-166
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

Démonstration Remarquer que $J^{2}=nJ$, puis raisonner par récurrence.

Définition (Matrice nilpotente) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On dit que $A$ est nilpotente si $A^{p} = 0$ pour un certain $p \in \mathbb{N}^{*}$. Le plus petit entier $p$ pour laquelle cette relation est vraie est appelé l'indice de nilpotence de $A$.

Exemple La matrice $\begin{pmatrix}0 & 1 \\ 0 & 0\end{pmatrix}$ est nilpotente car $\begin{pmatrix}0 & 1 \\ 0 & 0\end{pmatrix}^{2}=\begin{pmatrix}0 & 0 \\ 0 & 0\end{pmatrix}$. A fortiori, pour tout $k\geqslant2:$ $\begin{pmatrix}0 & 1 \\ 0 & 0\end{pmatrix}^{k}=\begin{pmatrix}0 & 0 \\ 0 & 0\end{pmatrix}$.

Théorème (Formule du binôme et formule $A^k - B^k$ ) Soient $A, B \in \mathcal{M}_n(\mathbb{K})$. On suppose que $A$ et $B$ commutent, i.e. que $AB = BA$. $(A + B)^k = \sum_{i=0}^{k} \binom{k}{i} A^i B^{k-i}$ (formule du binôme) et $A^k - B^k = (A - B) \sum_{i=0}^{k-1} A^i B^{k-i-1}$.

Démonstration    Même preuve qu'en début d'année avec des réels.

✗ Attention ! L'hypothèse selon laquelle A et B commutent est essentielle, c'est déjà très clair pour k = 2 :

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

## L3 p. 4, lignes 183-278
- Effet sur un produit : Pour tous $A \in \mathcal{M}_{p,q}(\mathbb{K})$ et $B \in \mathcal{M}_{q,r}(\mathbb{K})$ : $(AB)^{\top} = B^{\top}A^{\top}$.

Démonstration Seule l'assertion sur le produit mérite une preuve. Pour tout $(i,j)\in [[1,r]]\times [[1,p]]$ :

$$
\big ((A B)^{\top} \big)_{i j} = (A B)_{j i} = \sum_{k = 1}^{q} a_{j k} b_{k i} = \sum_{k = 1}^{q} b_{k i} a_{j k} = \sum_{k = 1}^{q} \big (B^{\top} \big)_{i k} \big (A^{\top} \big)_{k j} = \big (B^{\top} A^{\top} \big)_{i j}.
$$

Définition (Matrice symétrique/antisymétrique) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On dit que $A$ est symétrique si $A^{\top} = A$ et antisymétrique si $A^{\top} = -A$.

L'ensemble des matrices symétriques (resp. antisymétriques) de $\mathcal{M}_n(\mathbb{K})$ est noté $\mathcal{S}_n(\mathbb{K})$ (resp. $\mathcal{A}_n(\mathbb{K})$ ).

Exemple $\begin{pmatrix}1&2&3\\2&5&0\\3&0&6\end{pmatrix}$ est symétrique et $\begin{pmatrix}0&1&-5\\-1&0&2\\5&-2&0\end{pmatrix}$ est antisymétrique.
Diagonale nulle
car tout coefficient diagonal est égal à son opposé.

### 1.4 MATRICES DIAGONALES ET TRIANGULAIRES

Définition (Matrice diagonale, matrice scalaire, matrice triangulaire)

- Matrice diagonale : Une matrice carrée est dite diagonale si ses coefficients non diagonaux sont tous nuls. En particulier, les matrices $\lambda I_{n}$, $\lambda$ décrivant $\mathbb{K}$, sont appelées matrices scalaires.

- Matrice triangulaire : Une matrice carrée $A \in \mathcal{M}_{n}(\mathbb{K})$ est dite triangulaire supérieure si ses coefficients situés strictement en-dessous de la diagonale sont nuls, i.e. si pour tous $i, j \in [[1, n]]: \quad j < i \implies a_{ij} = 0$. On définit de façon analogue la notion de matrice triangulaire inférieure.

Matrice triangulaire supérieure

$$
\left( \begin{array}{cccc} a_{11} & a_{12} & \dots & a_{1 n} \\ & a_{22} & \dots & a_{2 n} \\ & & \ddots & \vdots \\ & & & a_{n n} \end{array} \right)
$$

$$
\left( \begin{array}{cccc} a_{11} & & & \\ a_{21} & a_{22} & & \\ \vdots & \vdots & \ddots & \\ a_{n 1} & a_{n 2} & \dots & a_{n n} \end{array} \right)
$$

Matrice triangulaire inférieure

Les matrices diagonales sont les matrices qui sont à la fois triangulaires supérieures et triangulaires inférieures.

Pour tous $\alpha_{1},\ldots,\alpha_{n}\in\mathbb{K}$, on note souvent $\mathrm{diag}(\alpha_{1},\ldots,\alpha_{n})$ la matrice $\left(\begin{array}{ccc}\alpha_{1}&\ddots&\\ & & \alpha_{n}\end{array}\right)$. Par exemple: $I_{n}=\mathrm{diag}(1,\ldots,1)$. Pour tous $\alpha_{1},\ldots,\alpha_{n},\beta_{1},\ldots,\beta_{n},\lambda\in\mathbb{K}$ :

$$
\lambda \operatorname{diag} \left(\alpha_{1}, \dots , \alpha_{n}\right) + \operatorname{diag} \left(\beta_{1}, \dots , \beta_{n}\right) = \operatorname{diag} \left(\lambda \alpha_{1} + \beta_{1}, \dots , \lambda \alpha_{n} + \beta_{n}\right)
$$

et

$$
\operatorname{diag} \left(\alpha_{1}, \dots , \alpha_{n}\right) \times \operatorname{diag} \left(\beta_{1}, \dots , \beta_{n}\right) = \operatorname{diag} \left(\alpha_{1} \beta_{1}, \dots , \alpha_{n} \beta_{n}\right).
$$

Ces identités se généralisent en partie aux matrices triangulaires de la façon suivante.

Théorème (Combinaisons linéaires et produit de matrices triangulaires) Soient $A, B \in \mathcal{M}_n(\mathbb{K})$ triangulaires supérieures (resp. inférieures) et $\lambda, \mu \in \mathbb{K}$. Les matrices $\lambda A + \mu B$ et $AB$ sont alors triangulaires supérieures (resp. inférieures). En outre, pour tout $i \in [1, n]$ : $(AB)_{ii} = a_{ii} b_{ii}$.

<!-- p. 5 -->
Démonstration Supposons $A$ et $B$ triangulaires supérieures — le cas inférieur s'en déduit par transposition. Les matrices $\lambda A + \mu B$ et $AB$ sont triangulaires supérieures car pour tous $i, j \in [[1, n]]$ pour lesquels $j < i$ :

$$
(\lambda A + \mu B)_{i j} = \lambda \underbrace {a_{i j}}_{= 0} + \mu \underbrace {b_{i j}}_{= 0} = 0 \qquad \text {et} \qquad (A B)_{i j} = \sum_{k = 1}^{n} a_{i k} b_{k j} = \sum_{k = 1}^{i - 1} \underbrace {a_{i k}}_{= 0} b_{k j} + \sum_{k = i}^{n} a_{i k} \underbrace {b_{k j}}_{= 0} = 0.
$$

Enfin, pour tout $i \in [1, n]$, d'après le même calcul: $(AB)_{ii} = \sum_{k=1}^{i-1} \underbrace{a_{ik}}_{= 0} b_{ki} + a_{ii} b_{ii} + \sum_{k=i+1}^{n} a_{ik} \underbrace{b_{ki}}_{= 0} = a_{ii} b_{ii}$.

### 1.5 TRACE D'UNE MATRICE CARRÉE

La notion de trace paraît louche et anecdotique au premier abord, mais c'est en fait un outil intéressant, alors autant l'introduire tout de suite.

Définition-théorème (Trace d'une matrice carrée) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On appelle trace de $A$ et on note $\operatorname{tr}(A)$ ou $\operatorname{Tr}(A)$ la somme des éléments diagonaux de $A$.

(i) Linéarité : Pour tous $A, B \in \mathcal{M}_{n}(\mathbb{K})$ et $\lambda, \mu \in \mathbb{K}$ : $\operatorname{tr}(\lambda A + \mu B) = \lambda \operatorname{tr}(A) + \mu \operatorname{tr}(B)$.

(ii) Effet sur un produit : Pour tous $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathcal{M}_{p,n}(\mathbb{K})$ : $\operatorname{tr}(AB) = \operatorname{tr}(BA)$.

Démonstration

(i)

$$
\operatorname{tr} (\lambda A + \mu B) = \sum_{k = 1}^{n} \left(\lambda a_{k k} + \mu b_{k k}\right) = \lambda \sum_{k = 1}^{n} a_{k k} + \mu \sum_{k = 1}^{n} b_{k k} = \lambda \operatorname{tr} (A) + \mu \operatorname{tr} (B).\tag{i}
$$

(ii) La matrice AB est carrée de taille n alors que BA est carrée de taille p, mais ces matrices ont même trace

$$
\operatorname{car} \operatorname{tr} (A B) = \sum_{k = 1}^{n} (A B)_{k k} = \sum_{k = 1}^{n} \sum_{l = 1}^{p} a_{k l} b_{l k} = \sum_{l = 1}^{p} \sum_{k = 1}^{n} b_{l k} a_{k l} = \sum_{l = 1}^{p} (B A)_{l l} = \operatorname{tr} (B A).
$$

Exemple Une matrice de la forme AB - BA avec $A, B \in \mathcal{M}_{n}(K)$ ne peut pas valoir $I_{n}$ car $\operatorname{tr}(AB - BA) = \operatorname{tr}(AB) - \operatorname{tr}(BA) = 0$ alors que $\operatorname{tr}(I_{n}) = n$.

### 2 SYSTÈMES LINÉAIRES

### 2.1 ÉCRITURE MATRICIELLE ET INTERPRÉTATION GÉOMÉTRIQUE

Tout système linéaire peut être écrit sous forme matricielle. Par exemple, pour tout $(x,y,z)\in\mathbb{R}^{3}$ :

$$

## L4 p. 6, lignes 176-195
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

## L4 p. 14, lignes 648-880
\* Il s'agit désormais de résoudre le système ( $\hat{\mathcal{S}}$ ): pour ce faire, on peut itérer le processus précédent.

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

Les propriétés de calcul vraies dans un anneau quelconque sont a fortiori vraies dans l'anneau $(\mathcal{M}_{n}(\mathbb{K}), +, \times)$ :

Corollaire 14 (Formule du binôme)

Pour $(A,B)\in \mathcal{M}_n(\mathbb{K})^2$ tel que $AB = BA$, on a, pour tout $p\in \mathbb{N}$ :

Exo 19.2

$$
(A + B)^{p} = \sum_{k = 0}^{p} {\binom {p} {k}} A^{k} B^{p - k}.
$$

Corollaire 15 (Factorisation de $A^p-B^p$)

$$
\left. A^{p} - B^{p}\right)
$$

Pour $(A,B)\in \mathcal{M}_n(\mathbb{K})^2$ tel que $AB = BA$, on a, pour tout $p\in \mathbb{N}$ :

$$
A^{p} - B^{p} = (A - B) \sum_{k = 0}^{p - 1} A^{k} B^{p - 1 - k}.
$$

Exo 19.3

Attention Pour $n \geqslant 2$, l'anneau $(\mathcal{M}_{n}(\mathbb{I}\mathsf{K}), +, \times)$ étant non commutatif, il est indispensable, avant d'appliquer les formules des corollaires 14 et 15, de vérifier que A et B commutent.

Puissances d'une matrice Comme dans tout anneau, pour $k \in \mathbb{N}$, l'itéré $k$ -ième d'une matrice $A$ pour la multiplication est appelé puissance $k$ -ième de $A$, et se note $A^k$. Par convention, $A^0$ est l'élément neutre, i.e. $A^0 = I_n$.

### Définition 12

Une matrice A est dite nilpotente s'il existe $k \in N^{*}$ tel que $A^{k} = 0$.

<!-- p. 16 -->
Ex. 14. La matrice $A = \left( \begin{array}{rr}1 & 1\\ -1 & -1 \end{array} \right)$ est nilpotente, car $A^2 = 0$.

Ex. 15. La matrice $A = \left( \begin{array}{ccc}0 & 1 & 0\\ 0 & 0 & 1\\ 0 & 0 & 0 \end{array} \right)$ est nilpotente, car $A^2 = \left( \begin{array}{ccc}0 & 0 & 1\\ 0 & 0 & 0\\ 0 & 0 & 0 \end{array} \right)$ puis $A^3 = 0$.

Ex. 16. Parmi les matrices élémentaires de $\mathcal{M}_{n}(\mathbb{IK})$, celles qui ne sont pas nilpotentes sont celles de la forme $E_{i,i}$ avec $i\in[[1,n]]$. En effet :

- si $i \neq j$, alors $E_{i,j}^{2} = 0$, donc $E_{i,j}$ est nilpotente;

- pour tout $i \in [1, n]$, on a $E_{i,i}^{2} = E_{i,i}$, et une récurrence élémentaire donne :

$$
\forall k \in \mathbb {N}^{*} E_{i, i}^{k} = E_{i, i} \neq 0.
$$

Remarque Si $A \in \mathcal{M}_{n}(\mathbb{IK})$ est nilpotente, alors l'ensemble $\{k \in \mathbb{IN}^{*} : A^{k} = 0\}$ est une partie non vide de $\mathbb{IN}$, donc possède un plus petit élément $k_{0}$. Cet entier $k_{0}$ est appelée l'indice de nilpotence de $A$. Il vérifie :

$$
\forall k \in [ [ 0, k_{0} - 1 ] ] \quad A^{k} \neq 0 \qquad \text { et } \qquad \forall k \geqslant k_{0} \quad A^{k} = \underbrace {A^{k_{0}}}_{= 0} A^{k - k_{0}} = 0.
$$

### 2 Formes particulières de matrices carrées

Définition 13

Une matrice $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{IK})$ est dite:

- diagonale si: $\forall (i,j)\in [[1,n]]^2\quad i\neq j\Longrightarrow a_{i,j} = 0$

- scalaire s'il existe $\lambda \in \mathbb{K}$ tel que $A = \lambda I_n$.

On note $\mathcal{D}_n(\mathbb{IK})$ l'ensemble des matrice diagonales.

Notation La matrice diagonale  $\left(\begin{array}{ccc}\lambda\_{1}& & (0)\\ &\ddots & \\(0)& & \lambda\_{n}\end{array}\right)$  est notée  $\text{Diag}(\lambda\_{1},\ldots,\lambda\_{n})$.

### Remarques

- En particulier, une matrice scalaire est diagonale.

- Les matrices scalaires commutent avec toutes les autres : en effet, pour $\lambda \in \mathbb{K}$ et $A \in \mathcal{M}_n(\mathbb{K})$, on a $(\lambda I_n)M = \lambda M = M(\lambda I_n)$.

- Plus généralement, pour $\lambda \in \mathbb{K}$ et $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on vérifie facilement qu'on a :

$$
(\lambda I_{n}) A = \lambda A \quad \text { et } \quad A (\lambda I_{p}) = \lambda A.
$$

<!-- p. 17 -->
Ex. 17. Soit $(C, L) \in \mathcal{M}_{n,1}(\mathbb{K}) \times \mathcal{M}_{1,n}(\mathbb{K})$ ; posons $A = CL$. Montrons qu'il existe un scalaire $\lambda$ tel que $A^2 = \lambda A$.

Par propriété du produit matriciel, on peut écrire :

$$
A^{2} = (C L)^{2} = (C L) (C L) = C (L C) L.
$$

Or, la matrice CL appartient à $\mathcal{M}_{1}(\mathbb{IK})$ ; c'est en particulier une matrice scalaire, de la forme $\lambda I_{1}$. On a alors, en utilisant la dernière pastille de la remarque précédente :

$$
A^{2} = \lambda (C L) = \lambda A.
$$

Point méthode Pour $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on sait exprimer rapidement le produit de $A$ par une matrice diagonale. En effet, si $C_1, \ldots, C_p$ désignent les colonnes de $A$, et $L_1, \ldots, L_n$ ses lignes, alors :

- les colonnes de la matrice $A\mathrm{Diag}(\lambda_1,\ldots ,\lambda_p)$ sont $\lambda_1C_1,\dots ,\lambda_pC_p$ ;

Exo 19.5

- les lignes de la matrice $\operatorname{Diag}(\lambda_1, \ldots, \lambda_n) A$ sont $\lambda_1 L_1, \ldots, \lambda_n L_n$.

Ex. 18. On retrouve ainsi l'effet de la multiplication d'une matrice par une matrice de dilatation.

Ex. 18. On retrouve ainsi l'effet de la multiplication d'une matrice par une matrice de dilatation.

### Proposition 16

Deux matrices diagonales commutent. Plus précisément, si $A = \text{Diag}(\lambda_1, \ldots, \lambda_n)$ et $B = \text{Diag}(\mu_1, \ldots, \mu_n)$, alors on a AB = BA = $\text{Diag}(\lambda_1\mu_1, \ldots, \lambda_n\mu_n)$.

Démonstration. C'est évident, en écrivant le produit matriciel.

Définition 14

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$. La matrice $A$ est dite:

- triangulaire supérieure si : $\forall (i,j)\in [1,n]^{2}$ $i > j\Longrightarrow a_{i,j} = 0$ ;

- triangulaire inférieure si: $\forall (i,j)\in [[1,n]]^2$ $i < j\Longrightarrow a_{i,j} = 0$

Notation Dans $\mathcal{M}_{n}(\mathbb{I}\mathsf{K})$, on note $\mathcal{T}_{n}^{+}(\mathbb{I}\mathsf{K})$ l'ensemble des matrices triangulaires supérieures, et $\mathcal{T}_{n}^{-}(\mathbb{I}\mathsf{K})$ l'ensemble des matrices triangulaires inférieures.

### Remarques

- Une matrice carrée est dite triangulaire si elle est triangulaire supérieure ou triangulaire inférieure.

- Une matrice est triangulaire inférieure si, et seulement si, sa transposée est triangulaire supérieure, et réciproquement.

- On a $\mathcal{T}_n^+(\mathbb{K}) \cap \mathcal{T}_n^-(\mathbb{K}) = \mathcal{D}_n(\mathbb{K})$.

- On voit facilement que les ensembles $\mathcal{T}_{n}^{+}(\mathbb{K})$ et $\mathcal{T}_{n}^{-}(\mathbb{K})$ contiennent la matrice nulle et sont stables par combinaison linéaire : il sera dit au chapitre 22 que ce sont des sous-espaces vectoriels de $\mathcal{M}_{n}(\mathbb{K})$.

<!-- p. 18 -->
### Chapitre 19. Calcul matriciel

### Proposition 17

Les ensembles $\mathcal{T}_{n}^{+}(\mathbb{K})$ et $\mathcal{T}_{n}^{-}(\mathbb{K})$ sont stables par produit.

.Démonstration page 729.

### Remarques

- Si $A$ et $B$ sont deux matrices triangulaires supérieures (ou deux matrices triangulaires inférieures), alors la diagonale du produit $AB$ est le produit terme à terme des deux diagonales :

$$
\forall i \in [ [ 1, n ] ] \quad [ A B ]_{i, i} = [ A ]_{i, i} [ B ]_{i, i}.
$$

- Les ensembles $\mathcal{T}_{n}^{+}(\mathbb{K})$ et $\mathcal{T}_{n}^{-}(\mathbb{K})$ sont des sous-anneaux de $(\mathcal{M}_{n}(\mathbb{K}), +, \times)$.

### Définition 15

Une matrice $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$ est dite:

- symétrique si $A^T = A$, c'est-à-dire: $\forall (i,j) \in [[1,n]]^2$ $a_{i,j} = a_{j,i}$ ;

- antisymétrique si $A^{T} = -A$, c'est-à-dire: $\forall (i,j) \in [1,n]^{2}$ $a_{i,j} = -a_{j,i}$.

On note $\mathcal{S}_{n}(\mathbb{K})$ l'ensemble des matrices symétriques, et $\mathcal{A}_{n}(\mathbb{K})$ l'ensemble des matrices antisymétriques.

### Remarques

- Les coefficients diagonaux d'une matrice antisymétrique sont nuls.

- On a $\mathcal{S}_n(\mathbb{K}) \cap \mathcal{A}_n(\mathbb{K}) = \{0\}$.

Ex. 19. Montrons que tout matrice $M \in \mathcal{M}_n(\mathbb{K})$ s'écrit de manière unique comme somme d'une matrice symétrique et d'une matrice antisymétrique. Soit $M \in \mathcal{M}_n(\mathbb{K})$. Procédons par analyse-synthèse.

- Supposons que $M$ s'écrive $M = S + A$ avec $(S, A) \in \mathcal{S}_n(\mathbb{K}) \times \mathcal{A}_n(\mathbb{K})$. En transposant, on a $M^T = S^T + A^T = S - A$, ce qui donne :

$$
S = \frac {M + M^{T}}{2} \qquad \mathrm{et} \qquad A = \frac {M - M^{T}}{2}.
$$

Cela assure l'unicité.

- Réciproquement, il est immédiat de vérifier que le couple de matrices $(S, A)$ défini précédemment convient : $S$ est symétrique, $A$ est antisymétrique, et leur somme vaut $M$.

<!-- p. 19 -->
Exo19.6

Exo19.7

## L4 p. 28, lignes 1266-1307
$$
\underbrace {a_{i , 1} x_{1} + \cdots + a_{i , p} x_{p}}_{= b_{i}} + \lambda \underbrace {(a_{j , 1} x_{1} + \cdots + a_{j , p} x_{p})}_{= b_{j}} = b_{i} + \lambda b_{j}.
$$

\* Réciproquement, le point précédent nous donne que toute solution de $(\widetilde{S})$ est également solution de $(S)$, car on passe de $(\widetilde{S})$ à $(S)$ en appliquant la transvection $L_i \leftarrow L_i - \lambda L_j$.

- Le cas où l'opération est une dilatation : $L_i \leftarrow \mu L_i$ (avec $\mu \neq 0$ ) se traite de la même manière que le cas précédent (l'opération permettant de passer de $(\widetilde{\mathcal{S}})$ à $(\mathcal{S})$ étant alors la dilatation $L_i \leftarrow \frac{1}{\mu} L_i$ ).

Proposition 13 Les axiomes de la définition d'un anneau (la définition 12 de la page 686) sont vérifiés :

- il a déjà été mentionné que $(\mathcal{M}_n(\mathbb{K}), + )$ est un groupe commutatif;

- le produit matriciel est une loi de composition interne sur $\mathcal{M}_{n}(\mathbb{IK})$, associative (cf. proposition 3), distributive par rapport à l'addition (cf. proposition 2), et possédant la matrice $I_{n}$ comme élément neutre.

<!-- p. 29 -->
### Proposition 17

- Soit $(A, B) \in \mathcal{T}_n^+(\mathbb{K})^2$. En notant $a_{i,j}$ et $b_{i,j}$ les coefficients des matrices $A$ et $B$, on a, pour $1 \leqslant k < i \leqslant n$ :

$$
[ A B ]_{i, k} = \sum_{j = 1}^{n} a_{i, j} b_{j, k}.\tag{$(*) \}
$$

$(*)$

Soit $j \in [1, n]$ :

\* si j > k, alors $b_{j,k} = 0$ car B est triangulaire supérieure;

\* si $j \leqslant k$, alors $j < i$ (puisque $k < i$ ) et donc $a_{i,j} = 0$ car $A$ est triangulaire supérieure. Donc tous les termes intervenant dans la somme de la relation (\*) sont nuls, et l'on en déduit que $[AB]_{i,k}$ est nul. Par suite, $AB$ est une matrice triangulaire supérieure.

On peut de plus remarquer que, pour tout $i \in [1, n] : [AB]_{i,i} = a_{i,i} b_{i,i}$.

- Si $(A, B) \in \mathcal{T}_n^-(\mathbb{K})^2$, alors la relation $AB = ((AB)^T)^T = (B^TA^T)^T$ donne, d'après le point précédent, que $AB$ est la transposée d'une matrice triangulaire supérieure, donc est triangulaire inférieure.

### Proposition 22

- $(i) \Rightarrow (ii)$. Supposons $A \in \mathcal{GL}_{n}(\mathbb{K})$. Soit $(X,Y) \in \mathcal{M}_{n,1}(\mathbb{K})^{2}$.

\* Supposons $AX = Y$. En multipliant à gauche par $A^{-1}$, on a déjà $A^{-1}(AX) = A^{-1}Y$. D'autre part, par associativité, $A^{-1}(AX) = (A^{-1}A)X = (I_n)X = X$. On en déduit que $X = A^{-1}Y$. D'où l'unicité.

\* Réciproquement, si $X = A^{-1}Y$, alors, en multipliant à gauche par $A$, on a $AX = Y$. D'où l'existence.

## L5 p. 6, lignes 180-199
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

## L5 p. 14, lignes 671-894
<!-- p. 15 -->
### Remarques

- On a donc $I_{n} = (\delta_{i,j})_{1 \leqslant i,j \leqslant n}$, ou encore $I_{n} = \sum_{k=1}^{n} E_{k,k}^{(n,n)}$.

- On a : $\forall M \in \mathcal{M}_n(\mathbb{IK}) \quad M I_n = I_n M = M$. On dit que la matrice $I_n$ est élément neutre de $\mathcal{M}_n(\mathbb{IK})$ pour le produit matriciel.

- L'application $\mathcal{M}_1(\mathbb{IK}) \longrightarrow \mathbb{IK}$ est une bijection. Dans la pratique, on identi- $(a) \longmapsto a$ fie $\mathcal{M}_1(\mathbb{IK})$ à $\mathbb{IK}$.

- Pour $n \geqslant 2$, le produit matriciel est non commutatif sur $\mathcal{M}_n(\mathbb{K})$. Par exemple, on a $E_{1,2}E_{2,2} = E_{1,2}$ alors que $E_{2,2}E_{1,2} = 0$.

Puissances d'une matrice Pour $A \in \mathcal{M}_{n}(\mathbb{K})$ et $k \in \mathbb{N}$, la puissance $k$ -ième de $A$, notée $A^{k}$, est la matrice :

Exo 19.2

$$
A^{k} = \underbrace {A \times \cdots \times A}_{k \text {fois}}
$$

avec par convention $A^{0} = I_{n}$.

On a naturellement les propriétés calculatoires suivantes :

$$
\forall (p, q) \in \mathbb {N}^{2} \quad A^{p} A^{q} = A^{p + q} \quad \text { et } \quad (A^{p})^{q} = A^{p q}.
$$

Proposition 13 (Formule du binôme)

Pour $(A,B)\in \mathcal{M}_n(\mathbb{K})^2$ tel que $AB = BA$, on a, pour tout $p\in \mathbb{N}$ :

Exo 19.3

$$
(A + B)^{p} = \sum_{k = 0}^{p} {\binom {p} {k}} A^{k} B^{p - k}.
$$

Démonstration. Analogue à celle faite dans le cas réel (cf. proposition 9 de la page 112).

Terminologie Lorsque AB = BA, on dit que A et B commutent.

Proposition 14 (Factorisation de $A^p-B^p$)

$$
\left. A^{p} - B^{p}\right)
$$

Pour $(A,B)\in \mathcal{M}_n(\mathbb{K})^2$ tel que $AB = BA$, on a, pour tout $p\in \mathbb{N}$ :

$$
A^{p} - B^{p} = (A - B) \sum_{k = 0}^{p - 1} A^{k} B^{p - 1 - k}.
$$

Démonstration. Analogue à celle faite dans le cas réel (cf. proposition 5 de la page 105).

Exo 19.4

Attention Pour $n \geqslant 2$, le produit matriciel étant non commutatif sur $\mathcal{M}_{n}(\mathbb{K})$, il est indispensable, avant d'appliquer les formules des propositions 13 et 14, de vérifier que A et B commutent.

Définition 12

Une matrice A est dite nilpotente s'il existe $k \in N^{*}$ tel que $A^{k} = 0$.

<!-- p. 16 -->
Ex. 16. La matrice $A = \left( \begin{array}{rr}1 & 1\\ -1 & -1 \end{array} \right)$ est nilpotente, car $A^2 = 0$.

Ex. 17. La matrice $A = \left( \begin{array}{ccc}0 & 1 & 0\\ 0 & 0 & 1\\ 0 & 0 & 0 \end{array} \right)$ est nilpotente, car $A^2 = \left( \begin{array}{ccc}0 & 0 & 1\\ 0 & 0 & 0\\ 0 & 0 & 0 \end{array} \right)$ puis $A^3 = 0$.

Ex. 18. Parmi les matrices élémentaires de $\mathcal{M}_{n}(\mathbb{IK})$, celles qui ne sont pas nilpotentes sont celles de la forme $E_{i,i}$ avec $i\in[[1,n]]$. En effet :

- si $i \neq j$, alors $E_{i,j}^{2} = 0$, donc $E_{i,j}$ est nilpotente;

- pour tout $i \in [1, n]$, on a $E_{i,i}^{2} = E_{i,i}$, et une récurrence élémentaire donne :

$$
\forall k \in \mathbb {N}^{*} E_{i, i}^{k} = E_{i, i} \neq 0.
$$

Remarque Si $A \in \mathcal{M}_{n}(\mathbb{IK})$ est nilpotente, alors l'ensemble $\{k \in \mathbb{IN}^{*} : A^{k} = 0\}$ est une partie non vide de $\mathbb{IN}$, donc possède un plus petit élément $k_{0}$. Cet entier $k_{0}$ est appelé l'indice de nilpotence de $A$. Il vérifie :

$$
\forall k \in [ [ 0, k_{0} - 1 ] ] \quad A^{k} \neq 0 \qquad \text { et } \qquad \forall k \geqslant k_{0} \quad A^{k} = \underbrace {A^{k_{0}}}_{= 0} A^{k - k_{0}} = 0.
$$

### 2 Formes particulières de matrices carrées

Définition 13

Une matrice $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$ est dite:

- diagonale si: $\forall (i,j)\in [[1,n]]^2$ $i\neq j\Longrightarrow a_{i,j} = 0$

- scalaire s'il existe $\lambda \in \mathbb{K}$ tel que $A = \lambda I_n$.

On note $\mathcal{D}_n(\mathbb{K})$ l'ensemble des matrice diagonales.

Notation La matrice diagonale $\left(\begin{array}{ccc} \lambda_{1} & & (0) \\ & \ddots & \\ (0) & & \lambda_{n} \end{array}\right)$ est notée $\text{Diag}(\lambda_{1},\ldots,\lambda_{n})$.

### Remarques

- En particulier, une matrice scalaire est diagonale.

- Les matrices scalaires commutent avec toutes les autres : en effet, pour $\lambda \in \mathbb{K}$ et $A \in \mathcal{M}_n(\mathbb{K})$, on a $(\lambda I_n)M = \lambda M = M(\lambda I_n)$.

- Plus généralement, pour $\lambda \in \mathbb{K}$ et $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on vérifie facilement qu'on a :

$$
(\lambda I_{n}) A = \lambda A \quad \text { et } \quad A (\lambda I_{p}) = \lambda A.
$$

<!-- p. 17 -->
Ex. 19. Soit $(C,L)\in \mathcal{M}_{n,1}(\mathbb{K})\times \mathcal{M}_{1,n}(\mathbb{K})$ ; posons $A = CL$

Montrons qu'il existe un scalaire $\lambda$ tel que $A^{2}=\lambda A$.

Par propriété du produit matriciel, on peut écrire :

$$
A^{2} = (C L)^{2} = (C L) (C L) = C (L C) L.
$$

Or, la matrice CL appartient à $\mathcal{M}_{1}(\mathbb{IK})$ ; c'est en particulier une matrice scalaire, de la forme $\lambda I_{1}$. On a alors, en utilisant la dernière pastille de la remarque précédente :

$$
A^{2} = \lambda (C L) = \lambda A.
$$

Point méthode Pour $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on sait exprimer rapidement le produit de $A$ par une matrice diagonale. En effet, si $C_1, \ldots, C_p$ désignent les colonnes de $A$, et $L_1, \ldots, L_n$ ses lignes, alors :

- les colonnes de la matrice $A\operatorname{Diag}(\lambda_1,\ldots ,\lambda_p)$ sont $\lambda_1C_1,\ldots ,\lambda_pC_p$ ;

Exo 19.5

- les lignes de la matrice $\operatorname{Diag}(\lambda_1, \ldots, \lambda_n) A$ sont $\lambda_1 L_1, \ldots, \lambda_n L_n$.

Ex. 20. On retrouve ainsi l'effet de la multiplication d'une matrice par une matrice de dilatation.

Ex. 20. On retrouve ainsi l'effet de la multiplication d'une matrice par une matrice de dilatation.

### Proposition 15

Deux matrices diagonales commutent. Plus précisément, si $A = \text{Diag}(\lambda_1, \ldots, \lambda_n)$ et $B = \text{Diag}(\mu_1, \ldots, \mu_n)$, alors on a AB = BA = $\text{Diag}(\lambda_1\mu_1, \ldots, \lambda_n\mu_n)$.

Démonstration. C'est immédiat, en écrivant le produit matriciel.

Définition 14

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$. La matrice $A$ est dite:

- triangulaire supérieure si : $\forall (i,j)\in [[1,n]]^2$ $i > j\Longrightarrow a_{i,j} = 0$ ;

- triangulaire inférieure si: $\forall (i,j)\in [[1,n]]^2$ $i < j\Longrightarrow a_{i,j} = 0$

Notation Dans $\mathcal{M}_{n}(\mathbb{IK})$, on note $\mathcal{T}_{n}^{+}(\mathbb{IK})$ l'ensemble des matrices triangulaires supérieures, et $\mathcal{T}_{n}^{-}(\mathbb{IK})$ l'ensemble des matrices triangulaires inférieures.

### Remarques

- Une matrice carrée est dite triangulaire si elle est triangulaire supérieure ou triangulaire inférieure.

- Une matrice est triangulaire inférieure si, et seulement si, sa transposée est triangulaire supérieure, et réciproquement.

- On a $\mathcal{T}_n^+(\mathbb{K}) \cap \mathcal{T}_n^-(\mathbb{K}) = \mathcal{D}_n(\mathbb{K})$.

- On voit facilement que les ensembles $\mathcal{T}_{n}^{+}(\mathbb{K})$ et $\mathcal{T}_{n}^{-}(\mathbb{K})$ contiennent la matrice nulle et sont stables par combinaison linéaire : il sera dit au chapitre 21 que ce sont des sous-espaces vectoriels de $\mathcal{M}_{n}(\mathbb{K})$.

<!-- p. 18 -->
### Chapitre 19. Calcul matriciel et systèmes linéaires

Proposition 16

Les ensembles $\mathcal{T}_{n}^{+}(\mathbb{K})$ et $\mathcal{T}_{n}^{-}(\mathbb{K})$ sont stables par produit.

-Démonstration page 690.

Remarque Si A et B sont deux matrices triangulaires supérieures (ou deux matrices triangulaires inférieures), alors, en calculant le produit matriciel, on voit que la diagonale du produit AB est le produit terme à terme des deux diagonales :

$$
\forall i \in [ [ 1, n ] ] \quad [ A B ]_{i, i} = [ A ]_{i, i} [ B ]_{i, i}.
$$

Définition 15

Une matrice $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$ est dite:

- symétrique si $A^T = A$, c'est-à-dire: $\forall (i,j) \in [[1,n]]^2$ $a_{i,j} = a_{j,i}$ ;

- antisymétrique si $A^T = -A$, c'est-à-dire: $\forall (i,j) \in [1,n]^2$ $a_{i,j} = -a_{j,i}$.

On note $\mathcal{S}_{n}(\mathbb{IK})$ l'ensemble des matrices symétriques, et $\mathcal{A}_{n}(\mathbb{IK})$ l'ensemble des matrices antisymétriques.

### Remarques

- Les coefficients diagonaux d'une matrice antisymétrique sont nuls.

- On a $\mathcal{S}_n(\mathbb{K}) \cap \mathcal{A}_n(\mathbb{K}) = \{0\}$.

Ex. 21. Montrons que toute matrice $M \in \mathcal{M}_n(\mathbb{IK})$ s'écrit de manière unique comme somme d'une matrice symétrique et d'une matrice antisymétrique. Soit $M \in \mathcal{M}_n(\mathbb{IK})$. Procédons par analyse-synthèse.

- Supposons que $M$ s'écrive $M = S + A$ avec $(S, A) \in \mathcal{S}_n(\mathbb{K}) \times \mathcal{A}_n(\mathbb{K})$. En transposant, on a $M^T = S^T + A^T = S - A$, ce qui donne :

$$
S = \frac {M + M^{T}}{2} \qquad \mathsf {e t} \qquad A = \frac {M - M^{T}}{2}.
$$

Cela assure l'unicité.

- Réciproquement, il est immédiat de vérifier que le couple de matrices $(S, A)$ défini précédemment convient : $S$ est symétrique, $A$ est antisymétrique, et leur somme vaut $M$.

<!-- p. 19 -->
### 3 Éléments inversibles de $\mathcal{M}_{n}(\mathsf{IK})$

Définition 16

## L5 p. 28, lignes 1316-1350
$$
\underbrace {a_{i , 1} x_{1} + \cdots + a_{i , p} x_{p}}_{= b_{i}} + \lambda \underbrace {(a_{j , 1} x_{1} + \cdots + a_{j , p} x_{p})}_{= b_{j}} = b_{i} + \lambda b_{j}.
$$

\* Réciproquement, le point précédent nous donne que toute solution de $(\widetilde{\mathcal{S}})$ est également solution de $(\mathcal{S})$, car on passe de $(\widetilde{\mathcal{S}})$ à $(\mathcal{S})$ en appliquant la transvection $L_i \leftarrow L_i - \lambda L_j$.

- Le cas où l'opération est une dilatation : $L_i \leftarrow \mu L_i$ (avec $\mu \neq 0$ ) se traite de la même manière que le cas précédent (l'opération permettant de passer de $(\widetilde{\mathcal{S}})$ à $(\mathcal{S})$ étant alors la dilatation $L_i \leftarrow \frac{1}{\mu} L_i$ ).

### Proposition 16

- Soit $(A, B) \in \mathcal{T}_n^+(\mathbb{K})^2$. En notant $a_{i,j}$ et $b_{i,j}$ les coefficients des matrices $A$ et $B$, on a, pour $1 \leqslant k < i \leqslant n$ :

$$
[ A B ]_{i, k} = \sum_{j = 1}^{n} a_{i, j} b_{j, k}.\tag{$(*) \}
$$

$(*)$

Soit $j \in [1, n]$ :

\* si j > k, alors $b_{j,k} = 0$ car B est triangulaire supérieure;

\* si $j \leqslant k$, alors $j < i$ (puisque $k < i$ ) et donc $a_{i,j} = 0$ car $A$ est triangulaire supérieure. Donc tous les termes intervenant dans la somme de la relation (\*) sont nuls, et l'on en déduit que $[AB]_{i,k}$ est nul. Par suite, $AB$ est une matrice triangulaire supérieure.

On peut de plus remarquer que, pour tout $i \in [1, n]: [AB]_{i,i} = a_{i,i} b_{i,i}$.

- Si $(A, B) \in \mathcal{T}_n^-(\mathbb{IK})^2$, alors la relation $AB = ((AB)^T)^T = (B^TA^T)^T$ donne, d'après le point précédent, que $AB$ est la transposée d'une matrice triangulaire supérieure, donc est triangulaire inférieure.

<!-- p. 29 -->
Proposition 19 Soit A et B deux matrices inversibles de $\mathcal{M}_{n}(\mathbb{K})$. On a :

$$
(A B) (B^{-1} A^{-1}) = A (B B^{-1}) A^{-1} = A I_{n} A^{-1} = A A^{-1} = I_{n}
$$
