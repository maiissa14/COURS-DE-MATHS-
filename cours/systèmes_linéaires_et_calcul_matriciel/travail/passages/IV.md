# Dossier de la partie IV

## Plan

I. Matrices et combinaisons linéaires
II. Produit matriciel et transposition
III. Opérations élémentaires et systèmes linéaires
IV. Résolution des systèmes linéaires
  A. Systèmes équivalents
    1. Opérations élémentaires sur les lignes d'un système
    2. Substitution
  B. Systèmes triangulaires et échelonnés
    1. Systèmes triangulaires
    2. Systèmes échelonnés
    3. Matrices échelonnées
  C. Méthode du pivot de Gauss
    1. Algorithme du pivot
    2. Forme échelonnée réduite d'une matrice
    3. Nombre de solutions et systèmes de Cramer
  D. Systèmes à paramètres
    1. Paramètres au second membre
    2. Paramètres dans les coefficients
  E. Interprétation géométrique
    1. Droites du plan
    2. Plans de l'espace
    3. Équations paramétriques et intersections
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
| D6 | IV | R134, R136 | système échelonné : le nombre de coefficients nuls en début de ligne croît strictement jusqu'à ce qu'il ne reste que des lignes à premier membre nul ; la forme de L6 (pivots sur la diagonale) s'obtient en renumérotant les inconnues |
| D7 | IV, VI | R160, R279, R280 | en IV, un système de Cramer a autant d'équations que d'inconnues et une unique solution ; en VI, on montre que cela équivaut à A inversible |
| D8 | IV | R146 | lignes d'abord ; on échange des inconnues seulement si c'est indispensable |
| D9 | IV | R170 | les droites parallèles sans solution commune sont distinctes ; les droites confondues sont un cas à part |
| D10 | III, IV | R117, R116 | un n-uplet et la matrice colonne de mêmes coefficients sont identifiés |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| calcul-matriciel-4-p7-1.jpg | vecteurs orthogonaux de coordonnées (a,b) et (-b,a) dans un repère | R169 |
| calcul-matriciel-4-p7-2.jpg | droite passant par A dirigée par u, points pour quelques valeurs de lambda | R177 |
| systeme-3-p2-1.jpg | droites D1 et D2 sécantes, parallèles distinctes, confondues | R171 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L2:l1-1208 | K désigne un corps, par exemple R ou C |
| L3:l1-838 | K désigne R ou C ; n, p, q, r, s sont des entiers non nuls |
| L3:l356-383 | le plan est muni d'un repère orthonormal |
| L3:l385-419 | l'espace est muni d'un repère orthonormal |
| L4:l27-1423 | K désigne R ou C ; n et p sont des entiers non nuls |
| L5:l27-1472 | K désigne R ou C ; n et p sont des entiers non nuls |
| L6:l1-521 | K désigne R ou C ; (S) est un système de n équations linéaires à p inconnues |
| L6:l385-436 | m est un paramètre réel |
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
R89 Opérations sur les lignes : produit à gauche
R91 Opérations sur les colonnes : produit à droite
R111 Un système homogène est toujours compatible
R114 Compatible si et seulement si B est combinaison linéaire des
R115 Linéarité de l'application qui à X associe AX
R116 Structure de l'ensemble des solutions du système homogène
R117 Structure de l'ensemble des solutions d'un système compatibl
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

ERREUR | R155 | - | L2 p.16 | au plus p - 1 itérations | au plus p itérations | la matrice colonne (1, 1) a p = 1 et demande une itération
ERREUR | R154 | - | L3 p.9 | dernière ligne y = -1 | y = -1 - t | solutions annoncées dans l'énoncé

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R124 | Systèmes équivalents | définition | L6:l40-43,L7:l299-303 | IV.A.1 | mixte |
| R125 | Opérations élémentaires sur les lignes d'un système | définition | L3:l428-434,L6:l46-63,L7:l385-395 | IV.A.1 | mixte |
| R126 | Les opérations élémentaires donnent un système équivalent | proposition + preuve | L3:l436-438,L4:l568-574,L5:l576-582,L6:l46-63,L7:l385-395,L4:l1258-1272,L5:l1308-1322 | IV.A.1 | mixte |
| R127 | Remplacer une ligne par une combinaison linéaire de lignes | remarque | L6:l194 | IV.A.1 | garder L6 |
| R128 | Résolution par substitution | méthode | L6:l190-192,L7:l56-85 | IV.A.2 | mixte |
| R129 | Préférer le pivot à la substitution | mise en garde | L3:l440-444 | IV.A.2 | garder L3 |
| R130 | Système triangulaire supérieur | définition | L3:l836,L6:l69-80 | IV.B.1 | mixte |
| R131 | Système triangulaire inférieur | remarque | L6:l83 | IV.B.1 | garder L6 |
| R132 | Solution unique d'un système triangulaire | théorème | L3:l838,L6:l85-88 | IV.B.1 | mixte |
| R133 | Résoudre un système triangulaire par remontée | méthode | L6:l196-216 | IV.B.1 | garder L6 |
| R134 | Système échelonné | définition | L6:l93-101,L7:l338-348 | IV.B.2 | mixte |
| R135 | Système échelonné réduit | définition | L7:l338-348 | IV.B.2 | garder L7 |
| R136 | Pivots, inconnues principales, inconnues auxiliaires, rang | définition | L6:l103-111 | IV.B.2 | garder L6 |
| R137 | Système échelonné et système non échelonné | exemple | L7:l350-360 | IV.B.2 | garder L7 |
| R138 | Solutions d'un système échelonné | théorème | L6:l113-121 | IV.B.2 | garder L6 |
| R139 | Résoudre un système échelonné | méthode | L6:l219-241 | IV.B.2 | garder L6 |
| R140 | Trois systèmes échelonnés à 4 inconnues | exemple | L6:l243-259 | IV.B.2 | garder L6 |
| R141 | Système échelonné réduit à 4 inconnues | exemple | L7:l362-382 | IV.B.2 | garder L7 |
| R142 | Matrice échelonnée, matrice échelonnée réduite | définition | L2:l713-723 | IV.B.3 | garder L2 |
| R143 | Formes échelonnée et échelonnée réduite d'une matrice 6x7 | exemple | L2:l725-735 | IV.B.3 | garder L2 |
| R144 | Principe du pivot de Gauss | remarque | L4:l566,L5:l574 | IV.C.1 | mixte |
| R145 | Tout système linéaire équivaut à un système échelonné | théorème | L6:l126-130 | IV.C.1 | garder L6 |
| R146 | Algorithme du pivot de Gauss | méthode | L3:l422,l446-508,L4:l577-648,L5:l585-656,L6:l262-306 | IV.C.1 | mixte ; à compléter : dans L4 et L5, la formule des solutions utilise les solutions du sous-système chapeau, pas du système de départ |
| R147 | Conseils pratiques pour le pivot | remarque | L6:l308-314 | IV.C.1 | garder L6 |
| R148 | Raisonner autrement que par le pivot quand c'est plus simple | remarque | L4:l650,L5:l658 | IV.C.1 | mixte |
| R149 | Résoudre un système quelconque en deux étapes | méthode | L6:l317-323 | IV.C.1 | garder L6 |
| R150 | Système 3x3 résolu par opérations élémentaires | exemple | L7:l397-440 | IV.C.1 | garder L7 |
| R151 | Système de 3 équations à 4 inconnues : échelonner, réduire, conclure | exemple | L7:l444-480,L7:l482-503,L7:l505-514 | IV.C.1 | garder L7 |
| R152 | Système de 4 équations à 3 inconnues | exemple | L6:l325-347 | IV.C.1 | garder L6 |
| R153 | Système de 3 équations à 4 inconnues, une inconnue libre | exemple | L3:l511-516 | IV.C.1 | garder L3 |
| R154 | Système de 4 équations à 4 inconnues, deux inconnues libres | exemple | L3:l519-526 | IV.C.1 | garder L3 ; à compléter : dernière ligne y = -1 - t |
| R155 | Existence et unicité de la forme échelonnée réduite | théorème + preuve | L2:l738-742,L2:l744-809 | IV.C.2 | garder L2 |
| R156 | Mise sous forme échelonnée réduite d'une matrice 3x4 | exemple | L2:l811-858 | IV.C.2 | garder L2 |
| R157 | Aucune solution, une seule ou une infinité | théorème | L2:l619-623,L6:l134-137,L7:l50-52,L7:l308-314 | IV.C.3 | mixte |
| R158 | Système homogène avec plus d'inconnues que d'équations | théorème | L7:l519-523 | IV.C.3 | garder L7 |
| R159 | Système homogène de 4 équations à 5 inconnues | exemple | L7:l525-551 | IV.C.3 | garder L7 |
| R160 | Système de Cramer : autant d'équations que d'inconnues, solution unique | définition | L6:l160 | IV.C.3 | garder L6 |
| R161 | Système de Cramer et système triangulaire équivalent | proposition | L6:l163-166 | IV.C.3 | garder L6 |
| R162 | Système de Cramer et système homogène associé | théorème | L6:l169-173 | IV.C.3 | garder L6 |
| R163 | Résoudre un système à second membre paramétré | méthode | L6:l351-362 | IV.D.1 | garder L6 |
| R164 | Système à trois paramètres au second membre | exemple | L6:l365-380 | IV.D.1 | garder L6 |
| R165 | Résoudre un système à coefficients paramétrés | méthode | L6:l385-393 | IV.D.2 | garder L6 |
| R166 | Système homogène 3x3 à paramètre m | exemple | L6:l395-436 | IV.D.2 | garder L6 |
| R167 | Équation d'une droite du plan | remarque | L3:l356,l364,L7:l15-28 | IV.E.1 | mixte |
| R168 | Vecteur normal à une droite du plan | propriété + preuve | L3:l367-370 | IV.E.1 | garder L3 |
| R169 | Vecteur directeur d'une droite donnée par son équation | remarque | L3:l373,L3:l377 | IV.E.1 | garder L3 |
| R170 | Intersection de deux droites du plan : trois cas | propriété | L3:l375,l379-383,L7:l31-45 | IV.E.1 | mixte |
| R171 | Droites sécantes, parallèles ou confondues | figure | L7:l48 | IV.E.1 | garder L7 |
| R172 | Équation d'un plan de l'espace et vecteur normal | remarque | L3:l385-389,L7:l88-110 | IV.E.2 | mixte |
| R173 | Intersection de deux plans : trois cas | propriété | L3:l391-397,L7:l88-110 | IV.E.2 | mixte |
| R174 | Deux plans parallèles distincts | exemple | L7:l112-114 | IV.E.2 | garder L7 |
| R175 | Deux plans confondus | exemple | L7:l117 | IV.E.2 | garder L7 |
| R176 | Deux plans sécants : droite paramétrée par x | exemple | L7:l119-131 | IV.E.2 | garder L7 |
| R177 | Droite intersection de deux plans, point et vecteur directeur | exemple | L3:l401-417,L3:l419 | IV.E.2 | garder L3 |
| R178 | Infinités de solutions différentes : plan ou droite | remarque | L7:l133 | IV.E.2 | garder L7 |
| R179 | Intersection de trois plans | remarque | L3:l399,L7:l135 | IV.E.2 | mixte |
| R180 | Droite du plan : point et vecteur directeur | définition | L6:l443-445 | IV.E.3 | garder L6 |
| R181 | Droite de l'espace : point et vecteur directeur | définition | L6:l447 | IV.E.3 | garder L6 |
| R182 | Plan de l'espace : point et deux vecteurs directeurs | définition | L6:l449 | IV.E.3 | garder L6 |
| R183 | Équations paramétriques d'une droite, d'un plan | propriété | L6:l451-470 | IV.E.3 | garder L6 |
| R184 | Passer des équations paramétriques aux équations cartésiennes | méthode | L6:l473-483 | IV.E.3 | garder L6 |
| R185 | Équation du plan passant par trois points | exemple | L6:l485-496 | IV.E.3 | garder L6 |
| R186 | Déterminer l'intersection de deux plans | méthode | L6:l498-502 | IV.E.3 | garder L6 |
| R187 | Intersection de deux plans donnés par leurs équations | exemple | L6:l504-513 | IV.E.3 | garder L6 |
| R188 | Déterminer l'intersection d'une droite et d'un plan | méthode | L6:l515-519 | IV.E.3 | garder L6 |

# Extraits des sources

## L2 p. 12, lignes 611-631
$$

On appelle $A \in M_{n,p}(\mathbb{K})$ la matrice des coefficients du système. $B \in M_{n,1}(\mathbb{K})$ est le vecteur du second membre. Le vecteur $X \in M_{p,1}(\mathbb{K})$ est une solution du système si et seulement si

$$
A X = B.
$$

Nous savons que :

Théorème 1.

Un système d'équations linéaires n'a soit aucune solution, soit une seule solution, soit une infinité de solutions.

<!-- p. 13 -->
### 5.2. Matrices inversibles et systèmes linéaires

Considérons le cas où le nombre d'équations égale le nombre d'inconnues :

$$
\underbrace {\left( \begin{array}{ccc} a_{11} & \ldots & a_{1 n} \\ a_{21} & \ldots & a_{2 n} \\ \vdots & & \vdots \\ a_{n 1} & \ldots & a_{n n} \end{array} \right)}_{A} \underbrace {\left( \begin{array}{c} x_{1} \\ x_{2} \\ \vdots \\ x_{n} \end{array} \right)}_{X} = \underbrace {\left( \begin{array}{c} b_{1} \\ b_{2} \\ \vdots \\ b_{n} \end{array} \right)}_{B}.

## L2 p. 14, lignes 705-866
$$

### 5.4. Équivalence à une matrice échelonnée

### Définition 8.

Deux matrices A et B sont dites équivalentes par lignes si l'une peut être obtenue à partir de l'autre par une suite d'opérations élémentaires sur les lignes. On note $A \sim B$.

### Définition 9.

Une matrice est échelonnée si :

- le nombre de zéros commençant une ligne croît strictement ligne par ligne jusqu'à ce qu'il ne reste plus que des zéros.

Elle est échelonnée réduite si en plus :

- le premier coefficient non nul d'une ligne (non nulle) vaut 1 ;

- et c'est le seul élément non nul de sa colonne.

Exemple d'une matrice échelonnée (à gauche) et échelonnée réduite (à droite); les \* désignent des

<!-- p. 15 -->
coefficients quelconques, les + des coefficients non nuls :

$$
\left( \begin{array}{ccccccc} + & * & * & * & * & * & * \\ 0 & 0 & + & * & * & * & * \\ 0 & 0 & 0 & + & * & * & * \\ 0 & 0 & 0 & 0 & 0 & 0 & + \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{array} \right)
$$

$$
\left( \begin{array}{ccccccc} 1 & * & 0 & 0 & * & * & 0 \\ 0 & 0 & 1 & 0 & * & * & 0 \\ 0 & 0 & 0 & 1 & * & * & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 0 \end{array} \right)
$$

### Théorème 2.

Étant donnée une matrice $A \in M_{n,p}(\mathbb{K})$, il existe une unique matrice échelonnée réduite U obtenue à partir de A par des opérations élémentaires sur les lignes.

Ce théorème permet donc de se ramener par des opérations élémentaires à des matrices dont la structure est beaucoup plus simple : les matrices échelonnées réduites.

Démonstration. Nous admettons l'unicité.

L'existence se démontre grâce à l'algorithme de Gauss. L'idée générale consiste à utiliser des substitutions de lignes pour placer des zéros là où il faut de façon à créer d'abord une forme échelonnée, puis une forme échelonnée réduite.

Soit A une matrice $n \times p$ quelconque.

### Partie A. Passage à une forme échelonnée.

Étape A.1. Choix du pivot.

On commence par inspecter la première colonne. Soit elle ne contient que des zéros, auquel cas on passe directement à l'étape A.3, soit elle contient au moins un terme non nul. On choisit alors un tel terme, que l'on appelle le pivot. Si c'est le terme $a_{11}$, on passe directement à l'étape A.2; si c'est un terme $a_{i1}$ avec $i \neq 1$, on échange les lignes 1 et $i (L_1 \leftrightarrow L_i)$ et on passe à l'étape A.2.

Au terme de l'étape A.1, soit la matrice $A$ a sa première colonne nulle (à gauche) ou bien on obtient une matrice équivalente dont le premier coefficient $a_{11}^{\prime}$ est non nul (à droite):

$$
\left( \begin{array}{cccccc} 0 & a_{12} & \dots & a_{1 j} & \dots & a_{1 p} \\ 0 & a_{22} & \dots & a_{2 j} & \dots & a_{2 p} \\ \vdots & \vdots & & \vdots & & \vdots \\ 0 & a_{i 2} & \dots & a_{i j} & \dots & a_{i p} \\ \vdots & \vdots & & \vdots & & \vdots \\ 0 & a_{n 2} & \dots & a_{n j} & \dots & a_{n p} \end{array} \right) = A \quad \text {ou} \quad \left( \begin{array}{cccccc} a_{11}^{\prime} & a_{12}^{\prime} & \dots & a_{1 j}^{\prime} & \dots & a_{1 p}^{\prime} \\ a_{21}^{\prime} & a_{22}^{\prime} & \dots & a_{2 j}^{\prime} & \dots & a_{2 p}^{\prime} \\ \vdots & \vdots & & \vdots & & \vdots \\ a_{i 1}^{\prime} & a_{i 2}^{\prime} & \dots & a_{i j}^{\prime} & \dots & a_{i p}^{\prime} \\ \vdots & \vdots & & \vdots & & \vdots \\ a_{n 1}^{\prime} & a_{n 2}^{\prime} & \dots & a_{n j}^{\prime} & \dots & a_{n p}^{\prime} \end{array} \right) \sim A.
$$

Étape A.2. Élimination.

On ne touche plus à la ligne 1, et on se sert du pivot $a_{11}'$ pour éliminer tous les termes $a_{i1}'$ (avec $i \geqslant 2$ ) situés sous le pivot. Pour cela, il suffit de remplacer la ligne $i$ par elle-même moins $\frac{a_{i1}'}{a_{11}'} \times$ la ligne 1, ceci pour $i = 2, \ldots, n : L_2 \leftarrow L_2 - \frac{a_{21}'}{a_{11}'} L_1$, $L_3 \leftarrow L_3 - \frac{a_{31}'}{a_{11}'} L_1, \ldots$.

Au terme de l'étape A.2, on a obtenu une matrice de la forme

$$
\left( \begin{array}{cccccc} a_{11}^{\prime} & a_{12}^{\prime} & \dots & a_{1 j}^{\prime} & \dots & a_{1 p}^{\prime} \\ 0 & a_{22}^{\prime \prime} & \dots & a_{2 j}^{\prime \prime} & \dots & a_{2 p}^{\prime \prime} \\ \vdots & \vdots & & \vdots & & \vdots \\ 0 & a_{i 2}^{\prime \prime} & \dots & a_{i j}^{\prime \prime} & \dots & a_{i p}^{\prime \prime} \\ \vdots & \vdots & & \vdots & & \vdots \\ 0 & a_{n 2}^{\prime \prime} & \dots & a_{n j}^{\prime \prime} & \dots & a_{n p}^{\prime \prime} \end{array} \right) \sim A.
$$

<!-- p. 16 -->
Étape A.3. Boucle.

Au début de l'étape A.3, on a obtenu dans tous les cas de figure une matrice de la forme

$$
\left( \begin{array}{cccccc} a_{11}^{1} & a_{12}^{1} & \dots & a_{1 j}^{1} & \dots & a_{1 p}^{1} \\ 0 & a_{22}^{1} & \dots & a_{2 j}^{1} & \dots & a_{2 p}^{1} \\ \vdots & \vdots & & \vdots & & \vdots \\ 0 & a_{i 2}^{1} & \dots & a_{i j}^{1} & \dots & a_{i p}^{1} \\ \vdots & \vdots & & \vdots & & \vdots \\ 0 & a_{n 2}^{1} & \dots & a_{n j}^{1} & \dots & a_{n p}^{1} \end{array} \right) \sim A
$$

dont la première colonne est bien celle d'une matrice échelonnée. On va donc conserver cette première colonne. Si $a_{11}^{1} \neq 0$, on conserve aussi la première ligne, et l'on repart avec l'étape A.1 en l'appliquant cette fois à la sous-matrice $(n - 1) \times (p - 1)$ (ci-dessous à gauche : on « oublie » la première ligne et la première colonne de A); si $a_{11}^{1} = 0$, on repart avec l'étape A.1 en l'appliquant à la sous-matrice $n \times (p - 1)$ (à droite, on « oublie » la première colonne) :

$$
\left( \begin{array}{ccccc} a_{22}^{1} & \dots & a_{2 j}^{1} & \dots & a_{2 p}^{1} \\ \vdots & & \vdots & & \vdots \\ a_{i 2}^{1} & \dots & a_{i j}^{1} & \dots & a_{i p}^{1} \\ \vdots & & \vdots & & \vdots \\ a_{n 2}^{1} & \dots & a_{n j}^{1} & \dots & a_{n p}^{1} \end{array} \right)
$$

$$
\left( \begin{array}{ccccc} a_{12}^{1} & \dots & a_{1 j}^{1} & \dots & a_{1 p}^{1} \\ a_{22}^{1} & \dots & a_{2 j}^{1} & \dots & a_{2 p}^{1} \\ \vdots & & \vdots & & \vdots \\ a_{i 2}^{1} & \dots & a_{i j}^{1} & \dots & a_{i p}^{1} \\ \vdots & & \vdots & & \vdots \\ a_{n 2}^{1} & \dots & a_{n j}^{1} & \dots & a_{n p}^{1} \end{array} \right)
$$

Au terme de cette deuxième itération de la boucle, on aura obtenu une matrice de la forme

$$
\left( \begin{array}{cccccc} a_{11}^{1} & a_{12}^{1} & \dots & a_{1 j}^{1} & \dots & a_{1 p}^{1} \\ 0 & a_{22}^{2} & \dots & a_{2 j}^{2} & \dots & a_{2 p}^{2} \\ \vdots & \vdots & & \vdots & & \vdots \\ 0 & 0 & \dots & a_{i j}^{2} & \dots & a_{i p}^{2} \\ \vdots & \vdots & & \vdots & & \vdots \\ 0 & 0 & \dots & a_{n j}^{2} & \dots & a_{n p}^{2} \end{array} \right) \sim A,
$$

et ainsi de suite.

Comme chaque itération de la boucle travaille sur une matrice qui a une colonne de moins que la précédente, alors au bout d'au plus p - 1 itérations de la boucle, on aura obtenu une matrice échelonnée.

Partie B. Passage à une forme échelonnée réduite.

Étape B.1. Homothéties.

On repère le premier élément non nul de chaque ligne non nulle, et on multiplie cette ligne par l'inverse de cet élément. Exemple : si le premier élément non nul de la ligne $i$ est $\alpha \neq 0$, alors on effectue $L_i \leftarrow \frac{1}{\alpha} L_i$. Ceci crée une matrice échelonnée avec des 1 en position de pivots.

Étape B.2. Élimination.

On élimine les termes situés au-dessus des positions de pivot comme précédemment, en procédant à partir du bas à droite de la matrice. Ceci ne modifie pas la structure échelonnée de la matrice en raison de la disposition des zéros dont on part.

Exemple 15.

Soit

$$
A = \left( \begin{array}{cccc} 1 & 2 & 3 & 4 \\ 0 & 2 & 4 & 6 \\ -1 & 0 & 1 & 0 \end{array} \right).
$$

<!-- p. 17 -->
### A. Passage à une forme échelonnée.

Première itération de la boucle, étape A.1. Le choix du pivot est tout fait, on garde $a_{11}^{1}=1$. Première itération de la boucle, étape A.2. On ne fait rien sur la ligne 2 qui contient déjà un zéro en bonne position et on remplace la ligne 3 par $L_{3}\leftarrow L_{3}+L_{1}$. On obtient

$$
A \sim \left( \begin{array}{cccc} 1 & 2 & 3 & 4 \\ 0 & 2 & 4 & 6 \\ 0 & 2 & 4 & 4 \end{array} \right).
$$

Deuxième itération de la boucle, étape A.1. Le choix du pivot est tout fait, on garde $a_{22}^{2}=2$.

Deuxième itération de la boucle, étape A.2. On remplace la ligne 3 avec l'opération $L_{3} \leftarrow L_{3}-L_{2}$. On obtient

$$
A \sim \left( \begin{array}{cccc} 1 & 2 & 3 & 4 \\ 0 & 2 & 4 & 6 \\ 0 & 0 & 0 & -2 \end{array} \right).
$$

Cette matrice est échelonnée.

B. Passage à une forme échelonnée réduite.

Étape B.1, homothéties. On multiplie la ligne 2 par $\frac{1}{2}$ et la ligne 3 par $-\frac{1}{2}$ et l'on obtient

$$
A \sim \left( \begin{array}{cccc} 1 & 2 & 3 & 4 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 0 & 1 \end{array} \right).
$$

Étape B.2, première itération. On ne touche plus à la ligne 3 et on remplace la ligne 2 par $L_{2} \leftarrow L_{2}-3L_{3}$ et $L_{1} \leftarrow L_{1}-4L_{3}$. On obtient

$$
A \sim \left( \begin{array}{cccc} 1 & 2 & 3 & 0 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right).
$$

Étape B.2, deuxième itération. On ne touche plus à la ligne 2 et on remplace la ligne 1 par $L_{1} \leftarrow L_{1}-2L_{2}$. On obtient

$$
A \sim \left( \begin{array}{cccc} 1 & 0 & -1 & 0 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right)
$$

qui est bien échelonnée et réduite.

### 5.5. Matrices élémentaires et inverse d'une matrice

### Théorème 3.

Soit $A \in M_n(\mathbb{K})$. La matrice $A$ est inversible si et seulement si sa forme échelonnée réduite est la matrice identité $I_n$.

Démonstration. Notons U la forme échelonnée réduite de A. Et notons E le produit de matrices élémentaires tel que EA = U.

## L3 p. 6, lignes 348-534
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
$$

La figure de droite illustre un petit principe important de géométrie analytique plane. Alors que la droite D est orthogonale au vecteur $\vec{n}$ de coordonnées $(a,b)$, elle est DIRIGÉE par le vecteur de coordonnées $(-b,a)$.

Enfin, l'ensemble des solutions d'un système linéaire $\left\{\begin{array}{ccccc}ax & + & by & = & c \\ a'x & + & b'y & = & c' \end{array}\right.$ avec $(a,b)\neq(0,0)$ et $(a',b')\neq(0,0)$ est géométriquement l'intersection de deux droites D et $D'$, i.e.:

![Figure](figures/calcul-matriciel-4-p7-1.jpg)

— soit une droite si $\mathcal{D}=\mathcal{D}^{\prime}$,

— soit l'ensemble vide si $\mathcal{D}$ et $\mathcal{D}'$ sont parallèles sans être confondues,

— soit un point sinon, i.e. si $\mathcal{D}$ et $\mathcal{D}'$ sont sécantes.

Le même travail peut être effectué avec les plans de l'espace si celui-ci est muni d'un repère orthonormal $(O, \vec{\imath}, \vec{j}, \vec{k})$.

Dans l'espace, tout plan possède une équation de la forme $ax + by + cz + d = 0$ avec a, b, c, $d \in R$ et $(a, b, c) \neq (0, 0, 0)$.

Le vecteur de coordonnées $(a, b, c)$ est vecteur NORMAL d'un tel plan pour une raison analogue à celle que nous avons vue pour les droites dans le plan.

Enfin, l'ensemble des solutions d'un système linéaire $\left\{\begin{array}{ccccccc}ax & + & by & + & cz & = & d \\ a'x & + & b'y & + & c'z & = & d'\end{array}\right.$ avec $(a,b,c)\neq(0,0,0)$ et $(a',b',c')\neq(0,0,0)$ est géométriquement l'intersection de deux plans P et $P'$, i.e.:

— soit un plan si $\mathcal{P} = \mathcal{P}'$,

— soit l'ensemble vide si $\mathcal{P}$ et $\mathcal{P}'$ sont parallèles sans être confondus,

— soit une droite sinon, i.e. si $\mathcal{P}$ et $\mathcal{P}'$ sont sécants.

Avec une troisième équation $a''x + b''y + c''z = d''$, une nouvelle possibilité apparaît, celle d'un point — intersection de trois plans en position générale.

Exemple L'ensemble des solutions du système linéaire $\left\{\begin{array}{ccccccc}x & + & 2y & + & z & = & 5 \\ 3x & + & y & - & 2z & = & 0\end{array}\right.$ d'inconnue $(x,y,z)\in\mathbb{R}^{3}$ est l'ensemble $(-1,3,0)+\operatorname{Vect}\big((1,-1,1)\big)$. Géométriquement, cet ensemble est la droite de l'espace passant par le point

Solution
particulière
Ensemble
des solutions de
l'équation homogène

de coordonnées $(-1,3,0)$ et dirigée par le vecteur de coordonnées $(1,-1,1)$.

Démonstration Pour tout $(x, y, z) \in \mathbb{R}^{3}$ :

$$
\begin{array}{r l r} {\left\{ \begin{array}{ccccccc} x & + & 2 y & + & z & = & 5 \\ 3 x & + & y & - & 2 z & = & 0 \end{array} \right.} & & {\iff \left\{ \begin{array}{ccccccc} x & + & 2 y & + & z & = & 5 \\ & & 5 y & + & 5 z & = & 15 \end{array} \right. L_{2} \gets 3 L_{1} - L_{2}} \\ & & {\iff \left\{ \begin{array}{ccccccc} x & + & 2 y & + & z & = & 5 \\ & & y & + & z & = & 3 \end{array} \right. L_{2} \gets \frac {1}{5} L_{2} \iff \left\{ \begin{array}{ccccc} x & = & -1 & + & z \\ y & = & 3 & - & z. \end{array} \right.} \end{array}
$$

Géométriquement, les solutions cherchées sont les points de l'espace de coordonnées $(\lambda - 1, -\lambda + 3, \lambda)$, $\lambda$ décrivant R, dont l'ensemble est $(-1, 3, 0) + \text{Vect}((1, -1, 1))$, i.e. la droite passant par A dirigée par $\vec{u}$ si nous notons A le point de coordonnées $(-1, 3, 0)$ et $\vec{u}$ le vecteur de coordonnées $(1, -1, 1)$.

![Figure](figures/calcul-matriciel-4-p7-2.jpg)

<!-- p. 8 -->
$\left\{ \begin{array}{ccccccc}\checkmark & \bullet & \bullet & \bullet & \bullet & = & \bullet \\ & \checkmark & \bullet & \bullet & \bullet & = & \bullet \\ & & \checkmark & \bullet & \bullet & = & \bullet \end{array} \right.$

### 2.2 OPÉRATIONS ÉLÉMENTAIRES ET ALGORITHME DU PIVOT

Définition-théorème (Opérations élémentaires sur les lignes) Soient $i, j \in \mathbb{N}^{*}$ et $\lambda \in \mathbb{K}$. On appelle opération élémentaire (sur les lignes d'un système linéaire) les opérations suivantes :

— permutation des $i^{\text{ème}}$ et $j^{\text{ème}}$ lignes, notée $L_{i} \leftrightarrow L_{j}$,

— multiplication de la $i^{\text{ème}}$ ligne par $\lambda \neq 0$, notée $L_i \leftarrow \lambda L_i$,

— addition de la $j^{ème}$ ligne multipliée par $\lambda$ à la $i^{ème}$ ligne (avec $i \neq j$ ), notée $L_{i} \leftarrow L_{i} + \lambda L_{j}$.

Remarque fondamentale : Transformer un système linéaire donné par des opérations élémentaires SUR LES LIGNES ne modifie pas l'ensemble de ses solutions.

Les opérations élémentaires préservent les équivalences, donc ne modifient pas l'ensemble des solutions d'un système linéaire, car on peut toujours les défaire. L'opération $L_1 \leftrightarrow L_2$ se défait elle-même par exemple, l'opération $L_1 \leftarrow 2L_1$ est défaite par l'opération $L_1 \leftarrow \frac{1}{2} L_1$ et l'opération $L_2 \leftarrow L_2 + L_1$ par l'opération $L_2 \leftarrow L_2 - L_1$.

### × Attention!

Pour résoudre un système linéaire, C'EN EST FINI DES SUBSTITUTIONS! Plus jamais!

Nous résoudrons désormais tous nos systèmes linéaires au moyen d'un algorithme appelé l'algorithme du pivot. Vous ne l'aimerez peut-être pas trop au début — conservateurs que vous êtes — mais vous comprendrez vite à l'usage que les substitutions sont une mauvaise méthode de résolution.

Je présenterai l'algorithme sous forme figurée en partant d'un système quelconque :

$\left\{ \begin{array}{ccccccc} \bullet & \bullet & \bullet & \bullet & \bullet & = & \bullet \\ \bullet & \bullet & \bullet & \bullet & \bullet & = & \bullet \\ \bullet & \bullet & \bullet & \bullet & \bullet & = & \bullet \end{array} \right.$

Le nombre d'équations et le nombre d'inconnues n'ont pas d'importance, c'est le principe de l'algorithme qu'il faut comprendre et retenir. Chaque point • représente un coefficient du système, éventuellement 0. Nous allons faire disparaître progressivement ces coefficients en les annulant et obtenir finalement une nouvelle forme dite échelonnée du système étudié.

- Étape 1 : On choisit dans le système un coefficient non nul √ appelé pivot — bien sûr, si tous les coefficients sont nuls, le système est résolu! S'il n'y est pas déjà, on peut toujours placer ce pivot en position (1, 1) en permutant deux équations et/ou deux inconnues. Le système initial :

$\left\{ \begin{array}{ccccccc} \bullet & \bullet & \bullet & \bullet & \bullet & = & \bullet \\ \bullet & \bullet & \bullet & \bullet & \bullet & = & \bullet \\ \bullet & \checkmark & \bullet & \bullet & \bullet & = & \bullet \end{array} \right.$

devient :

```txt
Le pivot
{
    ✓ • • • • = •
    • • • • • = •
    • • • • • = •
}
```

après une éventuelle opération $L_{i} \leftrightarrow L_{j}$ et un éventuel échange d'inconnues. Dans la mesure du possible, privilégiez un coefficient de pivot de valeur 1, vos calculs ultérieurs s'en trouveront simplifiés.

- Étape 2 : Grâce au pivot, on annule par des opérations $L_i \leftarrow L_i + \lambda_i L_1$ tous les coefficients de la première colonne sous le pivot. Si une ligne nulle apparaît à cette étape, on la supprime sans ménagement. Résultat :

- Reprise des étapes 1 et 2 : On reprend les étapes 1 et 2 avec le sous-système obtenu par oubli de la ligne 1. Le système :
Le nouveau pivet

$$
\left\{ \begin{array}{cccccc} \checkmark & \bullet & \bullet & \bullet & \bullet & = \\ & \boxed {\bullet} & \bullet & \bullet & \bullet & = \\ & \bullet & \bullet & \bullet & \checkmark & = \\ \end{array} \right.
$$

devient :

$$
\left\{ \begin{array}{cccccc} \checkmark & \bullet & \bullet & \bullet & \bullet & = \\ & \checkmark & \bullet & \bullet & \bullet & = \\ & & \bullet & \bullet & \bullet & = \end{array} \right.
$$

puis :

$$
\left\{ \begin{array}{ccccccc} \checkmark & \bullet & \bullet & \bullet & \bullet & = & \bullet \\ & \checkmark & \bullet & \bullet & \bullet & = & \bullet \\ & & \bullet & \bullet & \bullet & = & \bullet \end{array} \right.
$$

et on recommence. Le résultat final est appelé une forme échelonnée du système :

$$
\left\{ \begin{array}{ccccccc} \checkmark & \bullet & \bullet & \bullet & \bullet & = & \bullet \\ & \checkmark & \bullet & \bullet & \bullet & = & \bullet \\ & & \checkmark & \bullet & \bullet & = & \bullet \end{array} \right.
$$

- Remontée : On annule à présent tous les coefficients situés au-dessus des symboles √. La méthode est la même que précédemment, on utilise les pivots et des opérations $L_{i} \leftarrow L_{i} + \lambda_{i}L_{j}$. Le système échelonné :

devient :

$\left\{\begin{array}{ccccccc}\checkmark&\bullet&&\bullet&\bullet&=&\bullet\\&\checkmark&&\bullet&\bullet&=&\bullet\\&&\checkmark&\bullet&\bullet&=&\bullet\end{array}\right.$

puis :

$$
\left\{ \begin{array}{ccccccc} \checkmark & & & \bullet & \bullet & = & \bullet \\ & \checkmark & & \bullet & \bullet & = & \bullet \\ & & \checkmark & \bullet & \bullet & = & \bullet \end{array} \right.
$$

Et c'est fini! Sur l'exemple choisi, on peut exprimer les inconnues 1, 2 et 3 en fonction des inconnues 4 et 5, ce qui achève la résolution du système.

<!-- p. 9 -->
Exemple Les solutions du système linéaire $\left\{\begin{array}{ccccccccc}x & - & y & + & z & + & t & = & 2 \\ 2x & - & y & + & 3z & + & t & = & 3 \\ x & - & 2y & + & 3z & - & t & = & 0\end{array}\right.$ d'inconnue $(x,y,z,t)\in\mathbb{R}^{4}$ sont tous les quadruplets $(3-2\lambda,0,-1+\lambda,\lambda)$, $\lambda$ décrivant R, dont l'ensemble est $(3,0,-1,0)+\operatorname{Vect}\big((-2,0,1,1)\big)$.

Démonstration Pour tout $(x,y,z,t)\in\mathbb{R}^{4}$ :

$$
\begin{array}{r l r} & & {\left\{ \begin{array}{r r r r r r r r r r c l} x & - & y & + & z & + & t & = & 2 \\ 2 x & - & y & + & 3 z & + & t & = & 3 \\ x & - & 2 y & + & 3 z & - & t & = & 0 \end{array} \right. \iff \left\{ \begin{array}{r r r r r r r r r r} x & - & y & + & z & + & t & = & 2 \\ & & y & + & z & - & t & = & -1 & L_{2} \leftarrow L_{2} - 2 L_{1} \\ & - & y & + & 2 z & - & 2 t & = & -2 & L_{3} \leftarrow L_{3} - L_{1} \end{array} \right.} \\ {\Longleftrightarrow} & {\left\{ \begin{array}{r r r r r r r r r r} x & - & y & + & z & + & t & = & 2 \\ & y & + & z & - & t & = & -1 \\ & & z & - & t & = & -1 \end{array} \right.} & {\Longleftrightarrow \left\{ \begin{array}{r r r r r r r r r r} x & - & y & & + & 2 t & = & 3 & L_{1} \leftarrow L_{1} - L_{3} \\ & & y & & & & = & 0 & L_{2} \leftarrow L_{2} - L_{3} \\ & & z & - & t & = & -1 \end{array} \right.} \\ {\Longleftrightarrow} & {\left\{ \begin{array}{r r r r r r r r r r} x & = & 3 & - & 2 t \\ y & = & 0 \\ z & = & -1 & + & t. \end{array} \right.} \end{array}
$$

Exemple Les solutions du système $\left\{\begin{array}{ccccccccc}x & + & 2y & + & z & + & 3t & = & 1 \\ x & & & + & z & + & t & = & 3 \\ & & y & & & + & t & = & -1 \\ x & + & y & + & z & + & 2t & = & 2\end{array}\right.$ d'inconnue $(x,y,z,t)\in\mathbb{R}^{4}$ sont tous les qua-

druplets $(3-\lambda-\mu,-1-\mu,\lambda,\mu)$, $\lambda$ et $\mu$ décrivant R, dont l'ensemble est $(3,-1,0,0)+\operatorname{Vect}\big((-1,0,1,0),(-1,-1,0,1)\big)$.

Démonstration Pour tout $(x,y,z,t)\in\mathbb{R}^{4}$ :

$$
\begin{array}{r l r} & {\left\{ \begin{array}{ccccccccc} x & + & 2 y & + & z & + & 3 t & = & 1 \\ x & & & + & z & + & t & = & 3 \\ & & y & & & + & t & = & -1 \\ x & + & y & + & z & + & 2 t & = & 2 \end{array} \right.} & {\iff} & {\left\{ \begin{array}{ccccccccc} x & + & 2 y & + & z & + & 3 t & = & 1 \\ & & y & & & + & t & = & -1 \\ & & y & & & + & t & = & -1 \\ & & y & & & + & t & = & -1 \\ & & \end{array} \right. L_{4} \gets L_{1} - L_{4}} \\ & {\iff} & {\left\{ \begin{array}{ccccccccc} x & + & 2 y & + & z & + & 3 t & = & 1 \\ & & y & & & + & t & = & -1 \\ \end{array} \right.} \\ {\iff} & {\left\{ \begin{array}{ccccccc} x & + & z & + & t & = & 3 \\ & y & & + & t & = & -1 \end{array} \right. L_{1} \gets L_{1} - 2 L_{2}} \\ {\iff} & {\left\{ \begin{array}{ccccccc} x & = & 3 & - & z & - & t \\ y & = & -1 \end{array} \right.} \end{array}
$$

### 3 MATRICES INVERSIBLES

### 3.1 MOTIVATION PAR LES SYSTÈMES LINÉAIRES

Pour tous $a, b \in \mathbb{R}$, vous savez depuis le collège que: $\left\{x \in \mathbb{R} \mid ax = b\right\} = \left\{ \begin{array}{ll} \left\{\frac{b}{a}\right\} & \text{si } a \neq 0 \\ \mathbb{R} & \text{si } a = b = 0 \\ \varnothing & \text{si } a = 0 \text{ mais } b \neq 0. \end{array} \right.$

## L3 p. 15, lignes 828-838
- Et ainsi de suite. Si l'un des coefficients diagonaux de $A$ est nul, cette démarche algorithmique montre que $A$ n'est pas inversible, et si au contraire tous sont non nuls, $A$ est inversible et son inverse $A^{-1}$ est une matrice triangulaire supérieure de coefficients diagonaux les inverses de ceux de $A$.

À présent, soit $B \in \mathcal{M}_{n}(\mathbb{K})$ triangulaire inférieure. Ainsi, $B^{\top}$ est triangulaire supérieure, donc :

B est inversible $\Longleftrightarrow$ $B^{\top}$ est inversible $\Longleftrightarrow$ Les coefficients diagonaux de $B^{\top}$ sont tous non nuls $\Longleftrightarrow$ Les coefficients diagonaux de B sont tous non nuls.

Finalement, si B est inversible, $B^{\top}$ est triangulaire supérieure inversible, donc $(B^{\top})^{-1}$ est triangulaire supérieure d'après le travail précédent, or $(B^{\top})^{-1} = (B^{-1})^{\top}$, donc $B^{-1}$ est triangulaire inférieure.

Un système linéaire est dit triangulaire si sa matrice l'est. Le théorème qui suit découle directement du précédent.

Théorème (Système triangulaire à coefficients diagonaux non nuls) Tout système triangulaire à coefficients diagonaux non nuls possède une et une seule solution.

## L4 p. 12, lignes 558-658
Remarque Avec les notations précédentes, lorsque l'ensemble solution S est non vide, c'est le sous-espace affine passant par $X_{1}$ et dirigé par H.

### 4 Algorithme du pivot de Gauss

La méthode du pivot de Gauss a déjà été introduite et mise en œuvre sur des exemples de petits systèmes linéaires dans le chapitre 4 (page 119 et suivantes). Sans donner d'exemples concrets supplémentaires, nous présentons ici la méthode en toute généralité, pour des systèmes de taille $(n,p)$. Le principe est, par opérations élémentaires sur les lignes, de transformer le système $(\mathcal{S})$ en un système plus simple à résoudre.

Commençons par énoncer le résultat qui valide la démarche d'effectuer des opérations élémentaires sur les lignes pour résoudre un système linéaire :

### Proposition 12

Toute opération élémentaire sur les lignes d'un système linéaire le transforme en un système linéaire qui lui est équivalent.

.Démonstration page 728.

<!-- p. 13 -->
Présentation de la méthode du pivot de Gauss

Considérons un système linéaire à n équations et p inconnues :

$(\mathcal{S})$

$$
: \left\{ \begin{array}{c} a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, j} x_{j} + \dots + a_{1, p} x_{p} = b_{1} \\ \vdots \\ a_{i, 1} x_{1} + a_{i, 2} x_{2} + \dots + a_{i, j} x_{j} + \dots + a_{i, p} x_{p} = b_{i} \\ \vdots \\ a_{n, 1} x_{1} + a_{n, 2} x_{2} + \dots + a_{n, j} x_{j} + \dots + a_{n, p} x_{p} = b_{n}. \end{array} \right.\tag{S}
$$

- Si tous les coefficients devant $x_{1}$ sont nuls, alors l'inconnue $x_{1}$ n'intervient pas dans l'écriture du système.

On résout alors le système $(\widetilde{\mathcal{S}})$, qui a la même écriture que $(\mathcal{S})$, mais que l'on voit comme un système à seulement $p - 1$ inconnues qui sont $x_{2},\ldots ,x_{p}$.

Les solutions de $(\mathcal{S})$ sont alors les $p$ -listes :

$$
(x_{1}, x_{2}, \dots , x_{p}) \quad \text { avec } \quad x_{1} \in \mathbb {K} \quad \text { et } \quad (x_{2}, \dots , x_{p}) \text { solution de } (\widetilde {\mathcal {S}}).
$$

- Si au moins l'un des coefficients devant $x_{1}$ est non nul, alors choisissons-en un, que l'on appelle pivot.

\* En notant $i_0$ l'indice de la ligne où se trouve le pivot choisi et en réalisant l'échange de lignes $L_{i_0} \leftrightarrow L_1$, on obtient un système équivalent à $(\mathcal{S})$ où le pivot choisi est le coefficient devant $x_1$ à la première ligne :

$$
\left\{ \begin{array}{cccccccccccc} \boxed {\tilde {a}_{1, 1}} x_{1} & + & \tilde {a}_{1, 2} x_{2} & + & \dots & \dots & \dots & \dots & + & \tilde {a}_{1, p} x_{p} & = & \tilde {b}_{1} \\ \tilde {a}_{2, 1} x_{1} & + & \dots & \dots & \dots & \dots & \dots & \dots & + & \tilde {a}_{2, p} x_{p} & = & \tilde {b}_{2} \\ \vdots & & & & & & & & & \vdots & & \vdots \\ \tilde {a}_{n, 1} x_{1} & + & \dots & \dots & \dots & \dots & \dots & \dots & + & \tilde {a}_{n, p} x_{p} & = & \tilde {b}_{n}. \end{array} \right.
$$

\* On utilise alors la première ligne pour éliminer l’inconnue $x_{1}$ dans les autres. Plus précisément, en réalisant les transvections suivantes (peu importe l’ordre):

$$
\forall i \in [ [ 2, n ] ] \quad L_{i} \leftarrow L_{i} - \frac {\tilde {a}_{i , 1}}{\tilde {a}_{1 , 1}} L_{1},
$$

on obtient un système équivalent à $(\mathcal{S})$ de la forme ci-dessous :

$$
\left\{ \begin{array}{r c l r c l r c l r c l} \hat {a}_{1, 1} x_{1} & + & \hat {a}_{1, 2} x_{2} & + & \dots & \dots & \dots & \dots & + & \hat {a}_{1, p} x_{p} & = & \hat {b}_{1} \\ & & \hat {a}_{2, 2} x_{2} & + & \dots & \dots & \dots & \dots & + & \hat {a}_{2, p} x_{p} & = & \hat {b}_{2} \\ & & \vdots & & & & & & & \vdots & & \vdots \\ & & \hat {a}_{n, 2} x_{2} & + & \dots & \dots & \dots & \dots & + & \hat {a}_{n, p} x_{p} & = & \hat {b}_{n}. \end{array} \right.
$$

\* Dans le système obtenu, on voit apparaître :

★ une équation linéaire :

$$
(\mathcal {E}): \hat {a}_{1, 1} x_{1} + \dots \dots + \hat {a}_{1, p} x_{p} = \hat {b}_{1};
$$

<!-- p. 14 -->
★ un système à p - 1 inconnues formé par les n - 1 dernières lignes :

$$
(\hat {\mathcal {S}}): \left\{ \begin{array}{r c c c c c c c} \hat {a}_{2, 2} x_{2} & + & \dots & \dots & + & \hat {a}_{2, p} x_{p} & = & \hat {b}_{2} \\ \vdots & & & & & \vdots & & \vdots \\ \hat {a}_{n, 2} x_{2} & + & \dots & \dots & + & \hat {a}_{n, p} x_{p} & = & \hat {b}_{n}. \end{array} \right.
$$

La résolution du système $(\hat{\mathcal{S}})$ mène alors à la résolution du système $(\mathcal{S})$. En effet, une p-liste $(x_{1},\ldots,x_{p})$ est solution de $(\mathcal{S})$ si, et seulement si, on a à la fois les deux propriétés suivantes :

$\star (x_{2},\ldots ,x_{p})$ est solution de $(\hat{\mathcal{S}})$

$\star (x_{1},\ldots ,x_{p})$ est solution de $(\mathcal{E})$

Plus précisément, comme $\hat{a}_{1,1}$ est non nul, à chaque solution $(x_{2},\ldots,x_{p})$ de $(\hat{\mathcal{S}})$ correspond une unique solution de $(\mathcal{S})$ qui est la p-liste suivante :

$$
\Big (\frac {1}{\hat {a}_{1 , 1}} \big (\hat {b}_{1} - \hat {a}_{1, 2} x_{2} - \dots - \hat {a}_{1, p} x_{p} \big), x_{2}, \ldots , x_{p} \Big).\tag{$(*)\}
$$

$(*)$

L'ensemble des solutions de $(\mathcal{S})$ est donc l'ensemble des p-listes de la forme (\*), avec $(x_{2},\ldots,x_{p})$ solution de $(\mathcal{S})$.

\* Il s'agit désormais de résoudre le système ( $\hat{\mathcal{S}}$ ): pour ce faire, on peut itérer le processus précédent.

Remarque Dans certains cas, il peut s'avérer plus efficace de ne pas suivre scrupuleusement la méthode du pivot de Gauss lors de la résolution d'un système linéaire, en raisonnant éventuellement par analyse-synthèse. C'est le cas dans l'exercice 19.1 de la page 732.

### III Anneau des matrices carrées

### 1 Structure d'anneau non commutatif

L'addition des matrices est une loi de composition interne sur $\mathcal{M}_{n,p}(\mathbb{K})$, donc $a$ fortiori sur $\mathcal{M}_n(\mathbb{K})$. D'autre part, si $A$ et $B$ appartiennent à $\mathcal{M}_n(\mathbb{K})$, alors leur produit $AB$ également. Ainsi, le produit matriciel, noté $\times$ dans ce qui suit, est une seconde loi de composition interne sur $\mathcal{M}_n(\mathbb{K})$.

### Définition 11

## L4 p. 28, lignes 1250-1280
\* Pour $k \in [1, n] \setminus \{i, j\}$, les $k$ -ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles; par conséquent, la $k$ -ième ligne de $P_{i,j}A$ vaut $L_k$ ;

\* les $i$ -èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$ -èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$ -ème ligne de $P_{i,j}A$ vaut $L_i - L_i + L_j$, i.e. $L_j$ ;

\* par un raisonnement analogue, la $j$ -ème ligne de $P_{i,j} A$ vaut $L_j - L_j + L_i$, i.e. $L_i$.

Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i \leftrightarrow L_j$.

Proposition 12 Soit (S) un système linéaire et ( $\widetilde{S}$ ) un système obtenu à partir de (S) par une opération élémentaire sur les lignes. Montrons que (S) et ( $\widetilde{S}$ ) ont les mêmes solutions.

- C'est évident si l'opération réalisée est un échange de deux lignes.

- Supposons que l'opération réalisée soit une transvection : $L_i \leftarrow L_i + \lambda L_j$ ( $\lambda \in \mathbb{K}$ et $i \neq j$ ).

\* Montrons que toute solution $(x_{1},\ldots,x_{p})$ de $(\mathcal{S})$ est aussi solution de $(\widetilde{\mathcal{S}})$. Toutes les équations de $(\widetilde{\mathcal{S}})$ sauf éventuellement la i-ème sont vérifiées (car ce sont les mêmes que celles de $(\mathcal{S})$ ). Quant à la i-ème équation de $(\widetilde{\mathcal{S}})$, elle est également vérifiée car :

$$
\underbrace {a_{i , 1} x_{1} + \cdots + a_{i , p} x_{p}}_{= b_{i}} + \lambda \underbrace {(a_{j , 1} x_{1} + \cdots + a_{j , p} x_{p})}_{= b_{j}} = b_{i} + \lambda b_{j}.
$$

\* Réciproquement, le point précédent nous donne que toute solution de $(\widetilde{S})$ est également solution de $(S)$, car on passe de $(\widetilde{S})$ à $(S)$ en appliquant la transvection $L_i \leftarrow L_i - \lambda L_j$.

- Le cas où l'opération est une dilatation : $L_i \leftarrow \mu L_i$ (avec $\mu \neq 0$ ) se traite de la même manière que le cas précédent (l'opération permettant de passer de $(\widetilde{\mathcal{S}})$ à $(\mathcal{S})$ étant alors la dilatation $L_i \leftarrow \frac{1}{\mu} L_i$ ).

Proposition 13 Les axiomes de la définition d'un anneau (la définition 12 de la page 686) sont vérifiés :

- il a déjà été mentionné que $(\mathcal{M}_n(\mathbb{K}), + )$ est un groupe commutatif;

- le produit matriciel est une loi de composition interne sur $\mathcal{M}_{n}(\mathbb{IK})$, associative (cf. proposition 3), distributive par rapport à l'addition (cf. proposition 2), et possédant la matrice $I_{n}$ comme élément neutre.

<!-- p. 29 -->

## L5 p. 12, lignes 566-666
$$
\Longleftrightarrow A (X - X_{1}) = 0 \Longleftrightarrow X - X_{1} \text { solution de } (\mathcal {S}_{0}).
$$

### 4 Algorithme du pivot de Gauss

La méthode du pivot de Gauss a déjà été introduite et mise en œuvre sur des exemples de petits systèmes linéaires dans le chapitre 4 (page 113 et suivantes). Sans donner d'exemples concrets supplémentaires, nous présentons ici la méthode en toute généralité, pour des systèmes de taille $(n,p)$. Le principe est, par opérations élémentaires sur les lignes, de transformer le système $(\mathcal{S})$ en un système plus simple à résoudre.

Commençons par énoncer le résultat qui valide la démarche d'effectuer des opérations élémentaires sur les lignes pour résoudre un système linéaire :

### Proposition 12

Toute opération élémentaire sur les lignes d'un système linéaire le transforme en un système linéaire qui lui est équivalent.

-Démonstration page 690.

<!-- p. 13 -->
Présentation de la méthode du pivot de Gauss

Considérons un système linéaire à n équations et p inconnues :

$(\mathcal{S})$

$$
: \left\{ \begin{array}{c} a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, j} x_{j} + \dots + a_{1, p} x_{p} = b_{1} \\ \vdots \\ a_{i, 1} x_{1} + a_{i, 2} x_{2} + \dots + a_{i, j} x_{j} + \dots + a_{i, p} x_{p} = b_{i} \\ \vdots \\ a_{n, 1} x_{1} + a_{n, 2} x_{2} + \dots + a_{n, j} x_{j} + \dots + a_{n, p} x_{p} = b_{n}. \end{array} \right.\tag{S}
$$

- Si tous les coefficients devant $x_{1}$ sont nuls, alors l'inconnue $x_{1}$ n'intervient pas dans l'écriture du système.

On résout alors le système $(\widetilde{\mathcal{S}})$, qui a la même écriture que $(\mathcal{S})$, mais que l'on voit comme un système à seulement $p - 1$ inconnues qui sont $x_{2},\ldots ,x_{p}$.

Les solutions de $(\mathcal{S})$ sont alors les $p$ -listes :

$$
(x_{1}, x_{2}, \dots , x_{p}) \quad \text { avec } \quad x_{1} \in \mathbb {K} \quad \text { et } \quad (x_{2}, \dots , x_{p}) \text { solution de } (\widetilde {\mathcal {S}}).
$$

- Si au moins l'un des coefficients devant $x_{1}$ est non nul, alors choisissons-en un, que l'on appelle pivot.

\* En notant $i_0$ l'indice de la ligne où se trouve le pivot choisi et en réalisant l'échange de lignes $L_{i_0} \leftrightarrow L_1$, on obtient un système équivalent à $(\mathcal{S})$ où le pivot choisi est le coefficient devant $x_1$ à la première ligne :

$$
\left\{ \begin{array}{cccccccccccc} \boxed {\tilde {a}_{1, 1}} x_{1} & + & \tilde {a}_{1, 2} x_{2} & + & \dots & \dots & \dots & \dots & + & \tilde {a}_{1, p} x_{p} & = & \tilde {b}_{1} \\ \tilde {a}_{2, 1} x_{1} & + & \dots & \dots & \dots & \dots & \dots & \dots & + & \tilde {a}_{2, p} x_{p} & = & \tilde {b}_{2} \\ \vdots & & & & & & & & & \vdots & & \vdots \\ \tilde {a}_{n, 1} x_{1} & + & \dots & \dots & \dots & \dots & \dots & \dots & + & \tilde {a}_{n, p} x_{p} & = & \tilde {b}_{n}. \end{array} \right.
$$

\* On utilise alors la première ligne pour éliminer l’inconnue $x_{1}$ dans les autres. Plus précisément, en réalisant les transvections suivantes (peu importe l’ordre):

$$
\forall i \in [ [ 2, n ] ] \quad L_{i} \leftarrow L_{i} - \frac {\tilde {a}_{i , 1}}{\tilde {a}_{1 , 1}} L_{1},
$$

on obtient un système équivalent à $(\mathcal{S})$ de la forme ci-dessous :

$$
\left\{ \begin{array}{r c l r c l r c l r c l} \hat {a}_{1, 1} x_{1} & + & \hat {a}_{1, 2} x_{2} & + & \dots & \dots & \dots & \dots & + & \hat {a}_{1, p} x_{p} & = & \hat {b}_{1} \\ & & \hat {a}_{2, 2} x_{2} & + & \dots & \dots & \dots & \dots & + & \hat {a}_{2, p} x_{p} & = & \hat {b}_{2} \\ & & \vdots & & & & & & & \vdots & & \vdots \\ & & \hat {a}_{n, 2} x_{2} & + & \dots & \dots & \dots & \dots & + & \hat {a}_{n, p} x_{p} & = & \hat {b}_{n}. \end{array} \right.
$$

\* Dans le système obtenu, on voit apparaître :

★ une équation linéaire :

$$
(\mathcal {E}): \hat {a}_{1, 1} x_{1} + \dots \dots + \hat {a}_{1, p} x_{p} = \hat {b}_{1};
$$

<!-- p. 14 -->
★ un système à p - 1 inconnues formé par les n - 1 dernières lignes :

$$
(\hat {\mathcal {S}}): \left\{ \begin{array}{r c c c c c c c} \hat {a}_{2, 2} x_{2} & + & \dots & \dots & + & \hat {a}_{2, p} x_{p} & = & \hat {b}_{2} \\ \vdots & & & & & \vdots & & \vdots \\ \hat {a}_{n, 2} x_{2} & + & \dots & \dots & + & \hat {a}_{n, p} x_{p} & = & \hat {b}_{n}. \end{array} \right.
$$

La résolution du système $(\hat{\mathcal{S}})$ mène alors à la résolution du système $(\mathcal{S})$. En effet, une p-liste $(x_{1},\ldots,x_{p})$ est solution de $(\mathcal{S})$ si, et seulement si, on a à la fois les deux propriétés suivantes :

$\star (x_{2},\ldots ,x_{p})$ est solution de $(\hat{\mathcal{S}})$

$\star (x_{1},\ldots ,x_{p})$ est solution de $(\mathcal{E})$

Plus précisément, comme $\hat{a}_{1,1}$ est non nul, à chaque solution $(x_{2},\ldots,x_{p})$ de $(\hat{\mathcal{S}})$ correspond une unique solution de $(\mathcal{S})$ qui est la p-liste suivante :

$$
\Big (\frac {1}{\hat {a}_{1 , 1}} \big (\hat {b}_{1} - \hat {a}_{1, 2} x_{2} - \dots - \hat {a}_{1, p} x_{p} \big), x_{2}, \ldots , x_{p} \Big).\tag{*}
$$

$(*)$

L'ensemble des solutions de $(\mathcal{S})$ est donc l'ensemble des p-listes de la forme (\*), avec $(x_{2},\ldots,x_{p})$ solution de $(\mathcal{S})$.

\* Il s'agit désormais de résoudre le système ( $\hat{\mathcal{S}}$ ): pour ce faire, on peut itérer le processus précédent.

Remarque Dans certains cas, il peut se révéler plus efficace de ne pas suivre scrupuleusement la méthode du pivot de Gauss lors de la résolution d'un système linéaire, en raisonnant éventuellement par analyse-synthèse. C'est le cas dans l'exercice 19.1 de la page 694.

### III Ensemble des matrices carrées

### 1 Généralités

Définition 11

Dans $\mathcal{M}_{n}(\mathbb{K})$, on appelle matrice identité, et l'on note $I_{n}$, la matrice :

## L5 p. 28, lignes 1300-1330
\* Pour $k \in [1, n] \setminus \{i, j\}$, les $k$ -ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles; par conséquent, la $k$ -ième ligne de $P_{i,j}A$ vaut $L_k$ ;

\* les $i$ -èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$ -èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$ -ème ligne de $P_{i,j}A$ vaut $L_i - L_i + L_j$, i.e. $L_j$ ;

\* par un raisonnement analogue, la $j$ -ème ligne de $P_{i,j} A$ vaut $L_j - L_j + L_i$, i.e. $L_i$.

Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i \leftrightarrow L_j$.

Proposition 12 Soit (S) un système linéaire et ( $\widetilde{S}$ ) un système obtenu à partir de (S) par une opération élémentaire sur les lignes. Montrons que (S) et ( $\widetilde{S}$ ) ont les mêmes solutions.

- C'est évident si l'opération réalisée est un échange de deux lignes.

- Supposons que l'opération réalisée soit une transvection : $L_i \leftarrow L_i + \lambda L_j$ ( $\lambda \in \mathbb{K}$ et $i \neq j$ ).

\* Montrons que toute solution $(x_{1},\ldots,x_{p})$ de $(\mathcal{S})$ est aussi solution de $(\widetilde{\mathcal{S}})$. Toutes les équations de $(\widetilde{\mathcal{S}})$ sauf éventuellement la i-ème sont vérifiées (car ce sont les mêmes que celles de $(\mathcal{S})$ ). Quant à la i-ème équation de $(\widetilde{\mathcal{S}})$, elle est également vérifiée car :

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

## L6 p. 1, lignes 32-145
- Un système possédant au moins une solution est dit compatible.

Remarque : un système homogène est toujours compatible car le p-uplet $(0,\ldots,0)$ est solution évidente.

### Résolution des systèmes d'équations linéaires

### Opérations élémentaires sur les lignes d'un système

Définition : Deux systèmes $(S_{1})$ et $(S_{2})$ sont dits équivalents s'ils ont le même ensemble de solutions. On note cette relation

$$
(S_{1}) \iff (S_{2}).
$$

Théorème-Définition 5.1.— Opérations élémentaires sur les lignes d'un système —. On obtient un système équivalent à $(S)$ lorsqu'on effectue les opérations élémentaires suivantes :

- échanger l'ordre des lignes $L_{i}$ et $L_{j}$

$$
(L_{i} \leftrightarrow L_{j})
$$

- multiplier la ligne $L_{i}$ par une constante non nulle $\lambda_{i} \in \mathbb{K}^{\star}$

$$
\left(L_{i} \leftarrow \lambda_{i} L_{i}\right)
$$

- ajouter à la ligne $L_{i}$ un multiple d'une autre ligne $L_{j}$ ( $i \neq j$ )

$$
\left(L_{i} \leftarrow L_{i} + \lambda_{j} L_{j}\right)
$$

<!-- p. 2 -->
### Résolution de systèmes triangulaires

Définition : Un système (S) de n équations à n inconnues est dit triangulaire supérieur lorsque

$$
\big (\forall (i, j) \in [ [ 1, n ] ]^{2} \big), \quad \big (i > j \Rightarrow a_{i, j} = 0 \big).
$$

Ainsi, un système triangulaire supérieur de n équations à n inconnues s'écrit sous la forme :

$(S)$

$$
\left\{ \begin{array}{ccccccccc} a_{1, 1} x_{1} & + & a_{1, 2} x_{2} & + & \dots & + & a_{1, n} x_{n} & = & b_{1} \\ & & a_{2, 2} x_{2} & + & \dots & + & a_{2, n} x_{n} & = & b_{2} \\ & & & & \ddots & & \vdots & & \vdots \\ & & & & & & a_{n, n} x_{n} & = & b_{n} \end{array} \right.\tag{S}
$$

Remarque : on définit de façon analogue les systèmes triangulaires inférieurs.

Théorème 5.2.— Soit (S) un système triangulaire de n équations à n inconnues. Alors

```txt
(S) possède une unique solution si et seulement si tous les coefficients diagonaux de (T) sont non nuls.
```

### Résolution de systèmes échelonnés

Définition : Un système (S) de n équations à p inconnues est dit échelonné s'il existe $r \in N$, $0 \leqslant r \leqslant \min(n, p)$ tel que (S) s'écrive sous la forme :

$(S)$

$$
\left\{ \begin{array}{cc} a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, r} x_{r} + \dots + a_{1, p} x_{p} = b_{1} \\ a_{2, 2} x_{2} + \dots + a_{2, r} x_{r} + \dots + a_{2, p} x_{p} = b_{2} \\ \ddots & \vdots \quad \vdots \\ a_{\boldsymbol {r}, \boldsymbol {r}} x_{r} + \dots + a_{r, p} x_{p} = b_{r} \\ 0 = b_{r + 1} \\ \vdots \quad \vdots \\ 0 = b_{n} \end{array} \right\} \quad r \text { équations principales } n - r \text { équations auxiliaires }\tag{S}
$$

où les coefficients diagonaux $a_{1,1}, a_{2,2}, \ldots, a_{r,r}$ sont non nuls.

### Vocabulaire :

- Les coefficients $a_{1,1},\ldots,a_{r,r}$ sont appelés les pivots.

- Les inconnues $x_{1}, x_{2}, \ldots, x_{r}$ sont appelées les inconnues principales.

- Les inconnues $x_{r+1},\ldots,x_p$ sont appelées les variables auxiliaires ou paramètres.

- $r$ s'appelle le rang du système $(E)$.

Théorème 5.3.— Soit (S) un système échelonné de n équations, à p inconnues, de rang r. Alors

(S) est compatible si et seulement si les n - r équations auxiliaires sont vérifiées.

Dans ce cas,

▶ (S) possède une unique solution si et seulement si r = p;

▶ (S) possède une infinité de solutions si et seulement si r < p.

<!-- p. 3 -->
### Résolution d'un système linéaire : cas général

Le cas particulier des systèmes échelonnés est le plus important. En effet :

```txt
Théorème 5.4.— Algorithme du pivot de Gauss —.
Tout système de n équations linéaires à p inconnues est équivalent à un système échelonné.
```

```txt
Proposition 5.5.— Tout système de n équations linéaires à p inconnues possède
▶ ou bien une infinité de solutions;
▶ ou bien aucune solution;
▶ ou bien une unique solution.
```

Structure de l'ensemble des solutions d'un système linéaire

Proposition 5.6.— Structure de $S_{o}$ —. Soit (S) un système de n équations linéaires à p inconnues. On note $S_{o}$ l'ensemble des solutions du système homogène associé.

- $(0,\ldots,0)$ appartient à $S_{o}$.

## L6 p. 3, lignes 152-521
Notons S et  $S_{o}$  les ensembles des solutions de (S) et du système homogène associé ( $S_{o}$ ). Alors

$\forall x\in \mathbb{K}^p,x\in \mathcal{S}\iff x - x^o\in \mathcal{S}_o$

soit en d'autres termes $\mathcal{S} = x^{\circ} + \mathcal{S}_{o}$.

### Systèmes de Cramer

Définition : Un système de n équations linéaires à n inconnues possédant une unique solution est appelé un système de Cramer.

```txt
Proposition 5.8.— Soit (S) un système de n équations à n inconnues.
(S) est de Cramer
si et seulement si
(S) est équivalent à un système triangulaire à coefficients diagonaux tous non nuls.
```

Théorème 5.9.— Soit (S) un système de n équations linéaires à n inconnues. Les assertions suivantes sont équivalentes :

$(S)$ possède une unique solution, c'est-à-dire $(S)$ est de Cramer.

$(S_{o})$ possède une unique solution.

<!-- p. 4 -->
### Méthodes

### Résolution des systèmes linéaires

Soit (S) un système de n équations linéaires à p inconnues :

$(S)$

$$
\left\{ \begin{array}{cccc} a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, j} x_{j} + \dots + a_{1, p} x_{p} = b_{1} & (L_{1}) \\ \vdots & \vdots & \vdots & \vdots \\ a_{i, 1} x_{1} + a_{i, 2} x_{2} + \dots + a_{i, j} x_{j} + \dots + a_{i, p} x_{p} = b_{i} & (L_{i}) \\ \vdots & \vdots & \vdots & \vdots \\ a_{n, 1} x_{1} + a_{n, 2} x_{2} + \dots + a_{n, j} x_{j} + \dots + a_{n, p} x_{p} = b_{n} & (L_{n}) \end{array} \right.\tag{S}
$$

### Équivalence de systèmes d'équations linéaires

La résolution d'un système d'équations linéaires peut s'effectuer par la méthode de substitution. Il s'agit tout simplement de résoudre l'une des équations en l'une des inconnues : par exemple $(L_{n})$ permet d'exprimer $x_{p}$ en fonction de $x_{1},\ldots,x_{p-1}$. On remplace alors $x_{p}$ par cette expression dans les autres équations.

En pratique, cette méthode n'est utilisée que pour des systèmes très simples, lorsque n et p sont inférieurs ou égaux à 2.

Plus généralement, on utilise des opérations élémentaires sur les lignes du système (théorème 5.1). En combinant ces opérations élémentaires, on voit qu'il est possible de remplacer une ligne $L_{i}$ par une combinaison linéaire de lignes, pourvu que la ligne $L_{i}$ figure dans cette combinaison.

### Résolution d'un système triangulaire

Soit (S) est un système triangulaire à coefficients diagonaux non nuls :

$(S)$

$$
\left\{ \begin{array}{ccc} a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, k} x_{k} + \dots + a_{1, n} x_{n} & = b_{1} \\ a_{2, 2} x_{2} + \dots + a_{2, k} x_{k} + \dots + a_{2, n} x_{n} & = b_{2} \\ \ddots & \vdots & \vdots \\ a_{i, i} x_{i} + \dots + a_{i, n} x_{n} & = b_{i} \\ \ddots & \vdots & \vdots \\ a_{\boldsymbol {n}, \boldsymbol {n}} x_{n} & = b_{n} \end{array} \right.\tag{S}
$$

On sait, d'après le théorème 5.2 qu'il admet une solution unique.

### Méthode 5.1.— Comment résoudre un système triangulaire

Pour résoudre un système triangulaire, on procède par remontée :

1 Résoudre la dernière équation, $x_{n} = \frac{b_{n}}{a_{n,n}}$

② Remonter à l'avant-dernière en substituant à $x_{n}$ sa valeur. Ainsi, l'avant-dernière équation est une équation du premier degré en $x_{n-1}$ que l'on résout

③ Remonter à la $(n-2)^{\text{ième}}$ équation en substituant aux inconnues $x_{n}$ et $x_{n-1}$ les valeurs obtenues, etc...

<!-- p. 5 -->
Résolution d'un système échelonné

Soit (S) un système échelonné de n équations à p inconnues de rang r, avec $0 \leqslant r \leqslant \min(n, p)$ :

$(S)$

$$
\left\{ \begin{array}{ccc} a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, r} x_{r} + \dots + a_{1, p} x_{p} = b_{1} & (L_{1}) \\ a_{2, 2} x_{2} + \dots + a_{2, r} x_{r} + \dots + a_{2, p} x_{p} = b_{2} & (L_{2}) \\ \ddots & \vdots & \vdots \\ a_{r, r} x_{r} + \dots + a_{r, p} x_{p} = b_{r} & (L_{r}) \\ 0 = b_{r + 1} & (L_{r + 1}) \\ \vdots & \vdots \\ 0 = b_{n} & (L_{n}) \end{array} \right.\tag{S}
$$

### Méthode 5.2.— Comment résoudre un système échelonné

Dans le théorème 5.3, les rôles des équations principales $(L_{1}),\ldots,(L_{r})$ et des équations auxiliaires (ou de compatibilité) $(L_{r+1}),\ldots,(L_{n})$ sont bien distincts.

▶ S'il y a (au moins) une équation auxiliaire non compatible le système n'a pas de solutions : $S = \emptyset$.

▶ Si toutes les équations auxiliaires sont satisfaites, le système est compatible. Deux cas se donnent :

▷ Le système est de rang maximal p.

En ce cas, il n'y a pas de variables auxiliaires. Le système est équivalent à un système triangulaire $p \times p$ à coefficients diagonaux non nuls. Par conséquent, on résout par remontée et on obtient une unique solution.

- Le système est de rang strictement inférieur à $p$. En ce cas, il y a $p - r$ variables auxiliaires. L'ensemble des solutions est infini et paramétré par ces $p - r$ variables libres. On les passe au second membre et on résout en fonction de ces paramètres le système triangulaire $r \times r$ à coefficients diagonaux non nuls par remontée.

Exemple : résolvons dans $\mathbb{R}^{4}=\{(x,y,z,w)\}$ les systèmes échelonnés suivants :

$$
(S_{1}) \left\{ \begin{array}{c} 2 x + y - 2 z + 3 w = 1 \\ 7 y + 4 z - 5 w = 6 \\ 0 = -8. \end{array} \right. (S_{2}) \left\{ \begin{array}{c} 2 x + y - 2 z + 3 w = 1 \\ 7 y + 4 z - 5 w = 6 \\ 2 z + w = 3 \\ w = 1 \end{array} \right. (S_{3}) \left\{ \begin{array}{c} 2 x + y - 2 z + 3 w = 1 \\ 7 y + 4 z - 5 w = 6 \\ 2 z + w = 3 \end{array} \right.
$$

1. $(S_{1})$ admet une équation auxiliaire incompatible. Par conséquent, $S_{1} = \emptyset$.

2. $(S_{2})$ est triangulaire à coefficients diagonaux tous non nuls, il admet une unique solution obtenue par remontée $S_{2}=\left\{\left(-\frac{1}{2},1,1,1\right)\right\}$.

3. $(S_{3})$ est un système échelonné de rang 3. Il n'y a pas d'équation auxiliaire donc il est compatible. Il y a une variable libre, w. On la passe au second membre et on résout par remontée :

$$
\left\{ \begin{array}{c} \mathbf {2} x + y - 2 z + 3 w = 1 \\ \mathbf {7} y + 4 z - 5 w = 6 \\ \mathbf {2} z + w = 3 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{c} x = 2 - \frac {5}{2} w \\ y = w \\ z = \frac {3}{2} - \frac {w}{2} \end{array} \right.
$$

Ainsi $S_{3}=\left\{\left(2-\frac{5}{2}w,w,\frac{3}{2}-\frac{1}{2}w,w\right);w\in\mathbb{R}\right\}$.

<!-- p. 6 -->
### L'algorithme de Gauss (pivot total)

Soit (S) un système de n équations à p inconnues, à coefficients non tous nuls.

$(S)$

$$
\left\{ \begin{array}{cc} a_{1, 1} x_{1} + a_{1, 2} x_{2} + \dots + a_{1, p} x_{p} = b_{1} & (L_{1}) \\ a_{2, 1} x_{1} + a_{2, 2} x_{2} + \dots + a_{2, p} x_{p} = b_{2} & (L_{2}) \\ \vdots & \vdots \\ a_{n, 1} x_{1} + a_{n, 2} x_{2} + \dots + a_{n, p} x_{p} = b_{n} & (L_{n}) \end{array} \right.\tag{S}
$$

La méthode du pivot de Gauss permet dans tous les cas de ramener la résolution du système (S) à celle d'un système échelonné (E).

### Méthode 5.3.— Comment échelonner un système d'équations linéaires

Pour échelonner (S) à l'aide de la méthode du pivot (total) de Gauss :

On commence par repérer un coefficient non nul, appelé pivot. Un tel pivot $(a_{i,j})$ existe par hypothèse.

② Par échange de lignes et éventuellement permutation des inconnues, on ramène le pivot en première position. On a ainsi obtenu l'équivalence (avec $a_{1,1}^{(1)} \neq 0$ )

$$
(S) \iff \left\{ \begin{array}{c} a_{1, 1}^{(1)} x_{1} + a_{1, 2}^{(1)} x_{2} + \dots + a_{1, p}^{(1)} x_{p} = b_{1}^{(1)} \\ \boxed {a_{2, 1}^{(1)} x_{1} + a_{2, 2}^{(1)} x_{2} + \dots + a_{2, p}^{(1)} x_{p} = b_{2}^{(1)}} \\ \vdots \\ a_{n, 1}^{(1)} x_{1} + a_{n, 2}^{(1)} x_{2} + \dots + a_{n, p}^{(1)} x_{p} = b_{n}^{(1)} \end{array} \right.\tag{$(L_{1}) \}
$$

$(L_1)$

$(S^{(1)})$

3 On échelonne le système en éliminant l'inconnue $x_{1}$ du système $(S^{(1)})$ au moyen d'opérations élémentaires avec la ligne du pivot. Par exemple, on peut effectuer pour $i \in [2, n]$ l'opération élémentaire $L_i \leftarrow L_i - \frac{a_{i_1}^{(1)}}{a_{1,1}^{(1)}} L_1$.

On se ramène ainsi à un système du type :

$$
(S) \iff \left\{ \begin{array}{c} a_{1, 1}^{(1)} x_{1} + a_{1, 2}^{(1)} x_{2} + \dots + a_{1, p}^{(1)} x_{p} = b_{1}^{(1)} \\ \boxed { \begin{array}{cc} a_{2, 2}^{(2)} x_{2} + \dots + a_{2, p}^{(2)} x_{p} = b_{2}^{(2)} \\ \vdots & \vdots \\ a_{n, 2}^{(2)} x_{2} + \dots + a_{n, p}^{(2)} x_{p} = b_{n}^{(2)} \end{array} } \end{array} \right.\tag{$(L_{1})\}
$$

$(L_1)$

$(S^{(2)})$

4 Deux cas se présentent :

▶ si le système $S^{(2)}$ a tous ses coefficients nuls, le système est échelonné;

▶ sinon, on applique la procédure ci-dessus, à partir de $\boxed{1}$ au système $(S^{(2)})$ et ainsi de suite ...

### En pratique :

1. On n'effectue une permutation des inconnues que lorsque c'est indispensable.

2. Il peut être commode d'encadrer les pivots successifs (ils seront indiqués en gras ici).

3. On arrête l'algorithme de Gauss dès qu'apparaît une équation auxiliaire incompatible.

<!-- p. 7 -->
### Méthode 5.4.— Comment résoudre un système d'équations linéaires

Des opérations élémentaires évidentes sur les lignes permettent-elles de trouver un système équivalent beaucoup plus simple? Sinon, dans tous les cas, la résolution de (S) s'effectue en deux étapes :

La méthode du pivot de Gauss (méthode 5.3) permet de se ramener par opérations élémentaires sur les lignes à un système échelonné, (S).

② On résout alors (S) à l'aide de la méthode 5.2.

Exemple : on considère le système de 4 équations à 3 inconnues (S)

$$
\left\{ \begin{array}{l l} x + 2 y - 3 z = 4 & (L_{1}) \\ x + 3 y + z = 1 1 & (L_{2}) \\ 2 x + 5 y - 4 z = 1 3 & (L_{3}) \\ 4 x + 11 y = 3 7 & (L_{4}) \end{array} . \right.
$$

Résolvons (S) à l'aide de la méthode du pivot de Gauss.

1

$(S)$

$$
\begin{array}{l} \Longleftrightarrow \\ \Longleftrightarrow \end{array} \left\{ \begin{array}{cccc} x & + 2 y & -3 z = 4 & L_{1} \\ x & + 3 y & + z = 1 1 & L_{2} \\ 2 x & + 5 y & -4 z = 1 3 & L_{3} \\ 4 x & + 11 y & = 3 7 & L_{4} \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{cccc} 1 x & + 2 y & -3 z = 4 \\ & 1 y & + 4 z = 7 & L_{2} \leftarrow L_{2} - L_{1} \\ & y & + 2 z = 5 & L_{3} \leftarrow L_{3} - 2 L_{1} \\ & 3 y & + 12 z = 2 1 & L_{4} \leftarrow L_{4} - 4 L_{1} \end{array} \right.\tag{S}
$$

② Ainsi, (S) est équivalent à un système échelonné compatible de rang 3. Par remontée, il vient :

$$
(S) \iff \left\{ \begin{array}{ccc} x & + 2 y & -3 z = 4 \\ & y & + 4 z = 7 \\ & & z = 1 \end{array} \right. \iff \left\{ \begin{array}{l} x = 1 \\ y = 3 \\ z = 1 \end{array} \right.
$$

Par conséquent, (S) admet pour unique solution le triplet (1,3,1).

Mise en œuvre : exercice 5.1, exercice 5.3.

- Résoudre et discuter un système d’équations linéaires à paramètres
Lorsque les paramètres apparaissent au second membre

### Méthode 5.5.— Comment résoudre un système à second membre paramétré

1 On applique à la lettre la méthode 5.3 pour se ramener à un système échelonné.

② Ensuite la méthode 5.2 permet de guider la discussion.

▶ Si r = n, alors le système a une solution unique si n = p ou une infinité de solutions si n < p. Ces solutions dépendent des valeurs des paramètres.

▶ Si r < n, il y a n - r équations de compatibilités $b_{r+1} = 0, \ldots, b_n = 0$. Comme les seconds membres $b_i$ dépendent des paramètres, il convient de discuter sur la valeur des paramètres. (S) n'a de solutions que si les relations de compatibilité sont vérifiées, donc pour certaines valeurs des paramètres.

<!-- p. 8 -->
Example : soit $(S)$ $\left\{\begin{array}{ll}x-3y+7z&=a\\x+2y-3z&=b\\7x+4y-z&=c\end{array}\right.$, où a, b et c sont trois paramètres réels.

① On commence par échelonner le système (S)

$$
\begin{array}{l l} (S) & \Longleftrightarrow \left\{ \begin{array}{cccc} 1 x & -3 y & + 7 z = a & L_{1} \\ x & + 2 y & -3 z = b & L_{2} \\ 7 x & + 4 y & -z = c & L_{3} \end{array} \right. \\ & \Longleftrightarrow \left\{ \begin{array}{cccc} 1 x & -3 y & + 7 z = a & L_{1} \\ & 5 y & -10 z = -a + b & L_{2} \leftarrow L_{2} - L_{1} \\ & 25 y & -50 z = -7 a + c & L_{3} \leftarrow L_{3} - 7 L_{1} \end{array} \right. \\ & \Longleftrightarrow \left\{ \begin{array}{cccc} 1 x & -3 y & + 7 z = a & L_{1} \\ & 1 y & -2 z = -a / 5 + b / 5 & L_{2} \leftarrow \frac {1}{5} L_{2} \\ & & 0 z = -2 a - 5 b + c & L_{3} \leftarrow L_{3} - 5 L_{2} \end{array} \right. \\ & \Longleftrightarrow \left\{ \begin{array}{cccc} 1 x & + z = 2 a / 5 + 3 b / 5 & L_{1} \leftarrow L_{1} + 3 L_{2} \\ & 1 y & -2 z = -a / 5 + b / 5 & L_{2} \\ & & 0 z = -2 a - 5 b + c & L_{3} \end{array} \right. \end{array}
$$

② D'où la discussion suivante :

▶ Si $-2a - 5b + c \neq 0$, le système (de rang r = 2 < n = 3) n'a pas de solution.

▶ Si $-2a - 5b + c = 0$, le système (toujours de rang r = 2) a une infinité de solutions. La variable z devient une inconnue auxiliaire. L'ensemble des solutions est

$$
\mathcal {S} = \left\{\left(-z + \frac {2}{5} a + \frac {3}{5} b, 2 z - \frac {1}{5} a + \frac {1}{5} b, z\right), z \in \mathbb {R} \right\}.
$$

Mise en œuvre : exercice 5.4.

### Lorsque les paramètres apparaissent au premier membre

Dans ce cas, il y a parfois des situations où l'on ne peut être certain de la non nullité des coefficients. Nous serons donc contraints de discuter plusieurs cas. La bonne méthode c'est de retarder au maximum cette discussion.

### Méthode 5.6.— Comment résoudre un système à coefficients paramétrés

[1] Par opérations élémentaires sur les lignes du système, on triangularise le système. À la différence du pivot de Gauss, il se peut que les coefficients de la diagonale principale s'annulent pour certaines valeurs du (des) paramètre(s).

② On distingue plusieurs cas pour les valeurs des paramètres suivant qu'elles annulent, ou pas, les coefficients de la diagonale principale.

Exemple : résolvons le système homogène $(S_{m})$ $\left\{\begin{array}{r} (1-m)x+2y-z = 0 \\ -2x-(3+m)y+3z = 0 \\ x+y-(2+m)z = 0\end{array}\right.$.

<!-- p. 9 -->
1 On triangularise le système.

$$
\begin{array}{l l l} (S_{m}) & \Longleftrightarrow & \left\{ \begin{array}{cccc} (1 - m) x & + 2 y & -z = 0 & L_{1} \\ -2 x & - (3 + m) y & + 3 z = 0 & L_{2} \\ x & + y & - (2 + m) z = 0 & L_{3} \end{array} \right. \\ & \Longleftrightarrow & \left\{ \begin{array}{cccc} x & + y & - (2 + m) z = 0 & L_{1} \leftrightarrow L_{3} \\ -2 x & - (3 + m) y & + 3 z = 0 & L_{2} \\ (1 - m) x & + 2 y & -z = 0 & L_{1} \leftrightarrow L_{1} \end{array} \right. \\ & \Longleftrightarrow & \left\{ \begin{array}{cccc} x & + y & - (2 + m) z = 0 & L_{1} \\ & - (1 + m) y & - (1 + 2 m) z = 0 & L_{2} \leftarrow L_{2} + 2 L_{1} \\ & (1 + m) y & + (1 - m - m^{2}) z = 0 & L_{3} \leftarrow L_{3} + (m - 1) L_{1} \end{array} \right. \\ (S_{m}) & \Longleftrightarrow & \left\{ \begin{array}{cccc} x & + y & - (2 + m) z = 0 & L_{1} \\ & - (1 + m) y & - (1 + 2 m) z = 0 & L_{2} \\ & & - (m^{2} + 3 m) z = 0 & L_{3} \leftarrow L_{3} + L_{2} \end{array} \right. \end{array}
$$

② Ce dernier système est triangulaire, il est temps de rentrer dans la discussion.

▶ Si $m + 1 \neq 0$, c'est-à-dire si $m \neq -1$, on fait les opérations: $L_{2} \leftarrow \frac{1}{-1 - m} L_{2}$ et $L_{1} \leftarrow L_{1} - L_{2}$, ce qui donne :

$$
(S_{m}) \iff \left\{ \begin{array}{cc} x & - (3 + 5 m + m^{2}) / (1 + m) z = 0 \\ y & + (1 + 2 m) / (1 + m) z = 0 \\ & - (3 m + m^{2}) z = 0 \end{array} \right.
$$

▶ Si $m \in \{-3, 0\}$, la dernière équation disparaît et $(S_{m})$ est de rang 2. Notons $S_{m}$ l'ensemble des solutions de $(S_{m})$. On a alors :

$$
\mathcal {S}_{m} = \left\{\left(\frac {3 + 5 m + m^{2}}{1 + m} z, \frac {-1 - 2 m}{1 + m} z, z\right), z \in \mathbb {R} \right\}.
$$

▶ Si $m \notin \{-3, -1, 0\}$, $(S_{m})$ est de rang 3, il n'y a plus d'inconnue auxiliaire et la dernière équation donne z = 0. Puis, en remontant, on a y = 0 et x = 0.

$$
\mathcal {S}_{m} = \{(0, 0, 0) \}.
$$

▶ Finalement, si m = -1, on a :

$$
(S_{-1}) \iff \left\{ \begin{array}{ccc} x & + y & -z = 0 \\ & & z = 0 \\ & & 2 z = 0 \end{array} \right. \iff \left\{ \begin{array}{ccc} x & + y & -z = 0 \\ & & z = 0 \\ & & 0 = 0 \end{array} \right.
$$

Ce système est échelonné et de rang 2. On a z = 0 et x = -y ce qui donne :

$$
\mathcal {S}_{-1} = \left\{\left(-y, y, 0\right), y \in \mathbb {R} \right\}.
$$

On a encore une infinité de solutions.

Mise en œuvre : exercice 5.5, exercice 5.6.

<!-- p. 10 -->
### Intersections en géométrie du plan et de l'espace

Cette partie est essentiellement basée sur des souvenirs de Terminale, mis au service de la résolution de systèmes linéaires.

- Dans le plan, une droite $\mathcal{D}$ passant par $M_0(x_0, y_0)$ et de vecteur directeur (non nul) $\vec{u}(\alpha, \beta)$ est l'ensemble des points $M(x, y)$ tels que : $\exists t \in \mathbb{R}$, $\overrightarrow{M_0M} = t\vec{u}$, que l'on peut écrire aussi : $M = M_0 + t\vec{u}$.

- Dans l'espace, une droite $\mathcal{D}$ passant par $M_0(x_0, y_0, z_0)$ et de vecteur directeur $\vec{u}(\alpha, \beta, \gamma)$ est l'ensemble des points $M(x, y, z)$ tels que : $\exists t \in \mathbb{R}$, $\overrightarrow{M_0M} = t\vec{u}$, que l'on peut écrire aussi : $M = M_0 + t\vec{u}$.

- Dans l'espace, un plan $\mathcal{P}$ passant par $M_0(x_0,y_0,z_0)$ et de couple de vecteurs directeurs (non colinéaires) $\vec{u}_1(\alpha_1,\beta_1,\gamma_1),\vec{u}_2(\alpha_2,\beta_2,\gamma_2)$ est l'ensemble des points $M(x,y,z)$ tels que $\exists(t_1,t_2)\in\mathbb{R}^2$, $\overrightarrow{M_0M}=t_1\vec{u}_1+t_2\vec{u}_2$.

En traduisant ces égalités vectorielles en coordonnées, on obtient les

Systèmes d'équations paramétriques

d'une droite du plan

d'une droite de l'espace

$$
\left\{ \begin{array}{l l} x = x_{0} + \alpha t \\ y = y_{0} + \beta t \end{array} \right.
$$

d'un plan de l'espace

$$
\left\{ \begin{array}{l l} x = x_{0} + \alpha t \\ y = y_{0} + \beta t \\ z = z_{0} + \gamma t \end{array} \right.
$$

$$
\left\{ \begin{array}{l l} x = x_{0} + t_{1} \alpha_{1} + t_{2} \alpha_{2} \\ y = y_{0} + t_{1} \beta_{1} + t_{2} \beta_{2} \\ z = z_{0} + t_{1} \gamma_{1} + t_{2} \gamma_{2} \end{array} \right.
$$

Méthode 5.7.— Comment passer des équations paramétriques aux cartésiennes Qu'il s'agisse d'une droite du plan ou de l'espace, ou bien d'un plan de l'espace, la méthode générale est la même :

On considère le(s) paramètre(s) $t$ (ou $t_1, t_2$ ) comme inconnue(s) du système d'équations paramétriques.

2 On échelonne le système d'inconnue(s) $t$ (ou $t_1, t_2$ ) à l'aide de la méthode 5.3.

▶ Pour une droite du plan, comme le vecteur directeur est non nul, le système est de rang 1, il admet donc une équation de compatibilité : c'est l'équation cartésienne de D!

▶ Pour une droite de l'espace, comme le vecteur directeur est non nul, le système est de rang 1, il admet donc deux équations de compatibilité : c'est le système d'équations cartésiennes de D!

▶ Pour un plan de l'espace, comme les vecteurs directeurs sont non colinéaires, le système est de rang 2, il admet donc une équation de compatibilité : c'est l'équation cartésienne de P!

Exemple : on considère dans l'espace les trois points : $A(-1, 2, 1), B(1, -6, -1), C(2, 2, 2)$. Vérifions d'abord que les points $A, B$ et $C$ définissent un plan $\mathcal{P}$. Les vecteurs $\overrightarrow{AB}(2, -8, -2)$ et $\overrightarrow{AC}(3, 0, 1)$ ne sont pas colinéaires car leurs coordonnées ne sont pas proportionnelles. Les points $A, B, C$ n'étant pas alignés, définissent bien un plan $\mathcal{P}$. Un repère de $\mathcal{P}$ est $(A, \overrightarrow{AB}, \overrightarrow{AC})$, et par conséquent un point $M(x, y, z)$ appartient à $\mathcal{P}$ si et seulement s'il existe des réels $t_1$ et $t_2$ tels que $\overrightarrow{AM} = t_1 \overrightarrow{AB} + t_2 \overrightarrow{AC}$.

<!-- p. 11 -->
$\boxed{1} \mathcal{P}$ a donc pour système d'équations paramétriques (S) $\left\{\begin{array}{l l l}x & = & -1 + 2t_{1} + 3t_{2}\\ y & = & 2 - 8t_{1}\\ z & = & 1 - 2t_{1} + t_{2}\end{array}\right.$

② On échelonne ce système d'inconnues $t_{1}$ et $t_{2}$ par la méthode du pivot de Gauss. Il vient

$$
\begin{array}{r l} & {\left\{ \begin{array}{l l l l} 2 t_{1} + 3 t_{2} = x + 1 & (L_{1}) \\ 8 t_{1} & = 2 - y & (L_{2}) \\ 2 t_{1} - t_{2} = 1 - z & (L_{3}) \end{array} \right. \iff \left\{ \begin{array}{ccc} 8 t_{1} & = 2 - y & L_{1} \leftarrow L_{2} \\ & 12 t_{2} = 4 x + y + 2 & L_{2} \leftarrow 4 L_{1} - L_{2} \\ & 4 t_{2} = -2 - y + 4 z & L_{3} \leftarrow L_{2} - 4 L_{3} \end{array} \right.} \\ & {\iff \left\{ \begin{array}{ccc} 8 t_{1} & = 2 - y \\ & 12 t_{2} = 4 x + y + 2 \\ & 0 = 4 x + 4 y - 12 z + 8 & L_{3} \leftarrow L_{2} - 3 L_{3} \end{array} \right.} \end{array}
$$

Ce système n'est compatible que si $x + y - 3z + 2 = 0$, c'est une équation du plan P.

Méthode 5.8.— Comment déterminer l'intersection de plans dans l'espace Supposons connues des équations cartésiennes de deux plans. Un point $M(x,y,z)$ appartient à l'intersection de ces plans si et seulement si ses coordonnées vérifient le système linéaire formé des deux équations cartésiennes. On échelonne ce système.

▶ S'il est de rang 2, l'intersection est une droite (on dit que les deux plans sont sécants).

▶ Sinon, (les plans sont parallèles) l'intersection est vide ou le plan commun.

Exemple : on sait qu'une équation du plan P de l'exemple précédent est $x + y - 3z + 2 = 0$. Soit le plan $\Pi$ d'équation $x - 3y + z - 4 = 0$. Les plans $\Pi$ et P sont-ils sécants?

On échelonne le système $(S) \left\{\begin{array}{l} x + y - 3z + 2 = 0 \\ x - 3y + z - 4 = 0 \end{array}\right.$. On obtient $(S) \iff \left\{\begin{array}{c} x + y - 3z + 2 = 0 \\ 4y - 4z + 6 = 0 \end{array}\right.$.
Le système est de rang 2. $\Pi \cap P$ est une droite, notée D. Il y a une variable libre, z. On la passe au second membre et on résout par remontée.

$$
(S) \iff \left\{ \begin{array}{l c l} x & = & 2 z - \frac {1}{2} \\ y & = & z - \frac {3}{2} \end{array} \right.
$$

On remarque que le point $A(\frac{1}{2}, -1, \frac{1}{2}) \in \mathcal{D}$ et que le vecteur $\vec{u}(2, 1, 1)$ dirige $\mathcal{D}$.

Méthode 5.9.— Comment déterminer l'intersection d'une droite et d'un plan Supposons connues un système d'équations cartésiennes d'une droite D et une équation d'un plan P. $M(x,y,z)$ appartient à $P \cap D$ si et seulement si ses coordonnées vérifient le système linéaire formé des trois équations. On échelonne ce système à l'aide de la méthode 5.3 :

▶ S'il est de rang 3, l'intersection est un point.

▶ Sinon, l'intersection est l'ensemble vide ou la droite D.

Mise en œuvre : exercice 5.10.

## L7 p. 1, lignes 7-143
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

$(S)$

Trois cas se présentent alors :

1. Les droites $D_{1}$ et $D_{2}$ se coupent en un seul point. Dans ce cas, illustré par la figure de gauche, le système (S) a une seule solution.

2. Les droites $D_{1}$ et $D_{2}$ sont parallèles. Alors le système (S) n'a pas de solution. La figure du centre illustre cette situation.

3. Les droites $D_{1}$ et $D_{2}$ sont confondues et, dans ce cas, le système (S) a une infinité de solutions.

<!-- p. 2 -->
![Figure](figures/systeme-3-p2-1.jpg)

Nous verrons plus loin que ces trois cas de figure (une seule solution, aucune solution, une infinité de solutions) sont les seuls cas qui peuvent se présenter pour n'importe quel système d'équations linéaires.

Nous verrons plus loin que ces trois cas de figure (une seule solution, aucune solution, une infinité de solutions) sont les seuls cas qui peuvent se présenter pour n'importe quel système d'équations linéaires.

### 1.2. Résolution par substitution

Pour savoir s'il existe une ou plusieurs solutions à un système linéaire, et les calculer, une première méthode est la substitution. Par exemple pour le système :

$$
\left\{ \begin{array}{r c l} {3 x + 2 y} & = & 1 \\ {2 x - 7 y} & = & {-2} \end{array} \right.\tag{S}
$$

$(S)$

Nous réécrivons la première ligne $3x + 2y = 1$ sous la forme $y = \frac{1}{2} - \frac{3}{2}x$. Et nous remplaçons (nous substituons) le y de la seconde équation, par l'expression $\frac{1}{2} - \frac{3}{2}x$. Nous obtenons un système équivalent :

$$
\left\{ \begin{array}{r c l} y & = & \frac {1}{2} - \frac {3}{2} x \\ 2 x - 7 (\frac {1}{2} - \frac {3}{2} x) & = & -2 \end{array} \right.
$$

La seconde équation est maintenant une expression qui ne contient que des x, et on peut la résoudre :

$$
\left\{ \begin{array}{r c l} y & = & \frac {1}{2} - \frac {3}{2} x \\ (2 + 7 \times \frac {3}{2}) x & = & -2 + \frac {7}{2} \end{array} \right. \iff \left\{ \begin{array}{r c l} y & = & \frac {1}{2} - \frac {3}{2} x \\ x & = & \frac {3}{25} \end{array} \right.
$$

Il ne reste plus qu'à remplacer dans la première ligne la valeur de x obtenue :

$$
\left\{ \begin{array}{r c l} y & = & \frac {8}{25} \\ x & = & \frac {3}{25} \end{array} \right.
$$

Le système (S) admet donc une solution unique $\left(\frac{3}{25}, \frac{8}{25}\right)$. L'ensemble des solutions est donc

$$
\mathcal {S} = \left\{\left(\frac {3}{25}, \frac {8}{25}\right) \right\}.
$$

### 1.3. Exemple : deux plans dans l'espace

Dans l'espace (Oxyz), une équation linéaire est l'équation d'un plan :

$$
a x + b y + c z = d
$$

(on suppose ici que $a$, $b$ et $c$ ne sont pas simultanément nuls).

L'intersection de deux plans dans l'espace correspond au système suivant à 2 équations et à 3 inconnues :

$$
\left\{ \begin{array}{r c l} a x + b y + c z & = & d \\ a^{\prime} x + b^{\prime} y + c^{\prime} z & = & d^{\prime} \end{array} \right.
$$

Trois cas se présentent alors :

- les plans sont parallèles (et distincts) et il n'y a alors aucune solution au système,

- les plans sont confondus et il y a une infinité de solutions au système,

- les plans se coupent en une droite et il y a une infinité de solutions.

Exemple 1.

1. Le système $\left\{\begin{array}{l}2x+3y-4z=7\\4x+6y-8z=-1\end{array}\right.$ n'a pas de solution. En effet, en divisant par 2 la seconde équation, on obtient le système équivalent: $\left\{\begin{array}{l}2x+3y-4z=7\\2x+3y-4z=-\frac{1}{2}\end{array}\right.$. Les deux lignes sont clairement incompatibles : aucun $(x,y,z)$ ne peut vérifier à la fois $2x+3y-4z=7$ et $2x+3y-4z=-\frac{1}{2}$. L'ensemble des solutions est donc S = ∅.

<!-- p. 3 -->
2. Pour le système $\left\{\begin{array}{l}2x+3y-4z=7\\4x+6y-8z=14\end{array}\right.$, les deux équations définissent le même plan! Le système est donc équivalent à une seule équation: $2x+3y-4z=7$. Si on réécrit cette équation sous la forme $z=\frac{1}{2}x+\frac{3}{4}y-\frac{7}{4}$, alors on peut décrire l'ensemble des solutions sous la forme: $\mathcal{S}=\left\{(x,y,\frac{1}{2}x+\frac{3}{4}y-\frac{7}{4})\mid x,y\in\mathbb{R}\right\}$.

3. Soit le système $\left\{\begin{array}{l}7x+2y-2z=1\\2x+3y+2z=1\end{array}\right.$. Par substitution :

$$
\begin{array}{r l} & {\left\{ \begin{array}{l} 7 x + 2 y - 2 z = 1 \\ 2 x + 3 y + 2 z = 1 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{l} z = \frac {7}{2} x + y - \frac {1}{2} \\ 2 x + 3 y + 2 \left(\frac {7}{2} x + y - \frac {1}{2}\right) = 1 \end{array} \right.} \\ & {\Longleftrightarrow \left\{ \begin{array}{l} z = \frac {7}{2} x + y - \frac {1}{2} \\ 9 x + 5 y = 2 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{l} z = \frac {7}{2} x + y - \frac {1}{2} \\ y = -\frac {9}{5} x + \frac {2}{5} \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{l} z = \frac {17}{10} x - \frac {1}{10} \\ y = -\frac {9}{5} x + \frac {2}{5} \end{array} \right.} \end{array}
$$

Pour décrire l'ensemble des solutions, on peut choisir x comme paramètre :

$$
\mathscr {S} = \left\{\left(x,-\frac {9}{5} x + \frac {2}{5}, \frac {17}{10} x - \frac {1}{10}\right) | x \in \mathbb {R} \right\}.
$$

Géométriquement : nous avons trouvé une équation paramétrique de la droite définie par l'intersection de deux plans.

Du point de vue du nombre de solutions, nous constatons qu'il n'y a que deux possibilités, à savoir aucune solution ou une infinité de solutions. Mais les deux derniers cas ci-dessus sont néanmoins très différents géométriquement et il semblerait que dans le second cas (plans confondus), l'infinité de solutions soit plus grande que dans le troisième cas. Les chapitres suivants nous permettront de rendre rigoureuse cette impression.

Si on considère trois plans dans l'espace, une autre possibilité apparaît : il se peut que les trois plans s'intersectent en un seul point.

### 1.4. Résolution par la méthode de Cramer

On note $\left|\begin{matrix}a & b \\ c & d\end{matrix}\right|=ad-bc$ le déterminant. On considère le cas d'un système de 2 équations à 2 inconnues :

$$
\left\{ \begin{array}{r c l} a x + b y & = & e \\ c x + d y & = & f \end{array} \right.
$$

## L7 p. 5, lignes 291-322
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

## L7 p. 6, lignes 330-559
$$

4. Montrer que si un système linéaire homogène a une solution $(x_{1},\ldots,x_{p})\neq(0,\ldots,0)$, alors il admet une infinité de solutions.

### 3. Résolution par la méthode du pivot de Gauss

### 3.1. Systèmes échelonnés

Définition 5.

Un système est échelonné si :

- le nombre de coefficients nuls commençant une ligne croît strictement ligne après ligne.

Il est échelonné réduit si en plus :

- le premier coefficient non nul d'une ligne vaut 1 ;

- et c'est le seul élément non nul de sa colonne.

Exemple 6.

$$
\begin{array}{r l} & {\bullet \left\{ \begin{array}{l l l l l l} 2 x_{1} & + 3 x_{2} & + 2 x_{3} & -x_{4} & = & 5 \\ & -x_{2} & -2 x_{3} & & = & 4 \\ & & & 3 x_{4} & = & 1 \end{array} \right.} \\ {\bullet \left\{ \begin{array}{l l l l l l} 2 x_{1} & + 3 x_{2} & + 2 x_{3} & -x_{4} & = & 5 \\ & & -2 x_{3} & & = & 4 \\ & & x_{3} & + x_{4} & = & 1 \end{array} \right.} \end{array}
$$

est échelonné (mais pas réduit).

que la ligne au-dessus).

n'est pas échelonné (la dernière ligne commence avec la même variable

Il se trouve que les systèmes linéaires sous une forme échelonnée réduite sont particulièrement simples à résoudre.

<!-- p. 7 -->
### Exemple 7.

Le système linéaire suivant à 3 équations et 4 inconnues est échelonné et réduit.

$$
\left\{ \begin{array}{cccccc} x_{1} & & + 2 x_{3} & = & 2 5 \\ & x_{2} & -2 x_{3} & = & 1 6 \\ & & & x_{4} & = & 1 \end{array} \right.
$$

Ce système se résout trivialement en

$$
\left\{ \begin{array}{r c l} {x_{1}} & = & {2 5 - 2 x_{3}} \\ {x_{2}} & = & {1 6 + 2 x_{3}} \\ {x_{4}} & = & 1. \end{array} \right.
$$

En d'autres termes, pour toute valeur de $x_{3}$ réelle, les valeurs de $x_{1}$, $x_{2}$ et $x_{4}$ calculées ci-dessus fournissent une solution du système, et on les a ainsi toutes obtenues. On peut donc décrire entièrement l'ensemble des solutions :

$$
\mathcal {S} = \left\{\left(2 5 - 2 x_{3}, 1 6 + 2 x_{3}, x_{3}, 1\right) \mid x_{3} \in \mathbb {R} \right\}.
$$

### 3.2. Opérations sur les équations d'un système

Nous allons utiliser trois opérations élémentaires sur les équations (c'est-à-dire sur les lignes) qui sont :

1. $L_{i} \leftarrow \lambda L_{i}$ avec $\lambda \neq 0$ : on peut multiplier une équation par un réel non nul.

2. $L_{i} \leftarrow L_{i} + \lambda L_{j}$ avec $\lambda \in R$ (et $j \neq i$ ): on peut ajouter à l'équation $L_{i}$ un multiple d'une autre équation $L_{j}$.

3. $L_{i} \leftrightarrow L_{j}$ : on peut échanger deux équations.

Ces trois opérations élémentaires ne changent pas les solutions d'un système linéaire ; autrement dit ces opérations transforment un système linéaire en un système linéaire équivalent.

### Exemple 8.

Utilisons ces opérations élémentaires pour résoudre le système suivant.

$$
\left\{ \begin{array}{r r r r r} x & + y & + 7 z & = & -1 & (L_{1}) \\ 2 x & -y & + 5 z & = & -5 & (L_{2}) \\ -x & -3 y & -9 z & = & -5 & (L_{3}) \end{array} \right.
$$

Commençons par l'opération $L_2 \leftarrow L_2 - 2L_1$ : on soustrait à la deuxième équation deux fois la première équation. On obtient un système équivalent avec une nouvelle deuxième ligne (plus simple) :

$$
\left\{ \begin{array}{r r r r r} x & + y & + 7 z & = & -1 \\ & -3 y & -9 z & = & -3 \\ -x & -3 y & -9 z & = & -5 \end{array} \right. \quad L_{2} \leftarrow L_{2} - 2 L_{1}
$$

Puis $L_{3}\gets L_{3} + L_{1}$

$$
\left\{ \begin{array}{r r r r r} x & + y & + 7 z & = & -1 \\ & -3 y & -9 z & = & -3 \\ & -2 y & -2 z & = & -6 \end{array} \right. \quad L_{3} \leftarrow L_{3} + L_{1}
$$

On continue pour faire apparaître un coefficient 1 en tête de la deuxième ligne ; pour cela on divise la ligne $L_{2}$ par $-3$ :

$$
\left\{ \begin{array}{r r r r r} x & + y & + 7 z & = & -1 \\ & y & + 3 z & = & 1 \\ & -2 y & -2 z & = & -6 \end{array} \right. L_{2} \gets - \frac {1}{3} L_{2}
$$

On continue ainsi

$$
\left\{ \begin{array}{cccccc} x & + y & + 7 z & = & -1 \\ & y & + 3 z & = & 1 \\ & & 4 z & = & -4 &_{L_{3} \leftarrow L_{3} + 2 L_{2}} \end{array} \right. \qquad \left\{ \begin{array}{cccccc} x & + y & + 7 z & = & -1 \\ & y & + 3 z & = & 1 \\ & & z & = & -1 &_{L_{3} \leftarrow \frac {1}{4} L_{3}} \end{array} \right.
$$

$$
\left\{ \begin{array}{ccccc} x & + y & + 7 z & = & -1 \\ & y & & = & 4 \\ & & z & = & -1 \end{array} \right. \quad L_{2} \leftarrow L_{2} - 3 L_{3} \qquad \left\{ \begin{array}{ccccc} x & + y & & = & 6 \\ & y & & = & 4 \\ & & z & = & -1 \end{array} \right. \quad L_{1} \leftarrow L_{1} - 7 L_{3}
$$

On aboutit à un système réduit et échelonné :

$$
\left\{ \begin{array}{ccccc} x & & = & 2 & L_{1} \leftarrow L_{1} - L_{2} \\ & y & = & 4 \\ & & z & = & -1 \end{array} \right.
$$

<!-- p. 8 -->
On obtient ainsi x = 2, y = 4 et z = -1 et l'unique solution du système est $(2, 4, -1)$.

La méthode utilisée pour cet exemple est reprise et généralisée dans le paragraphe suivant.

### 3.3. Méthode du pivot de Gauss

La méthode du pivot de Gauss permet de trouver les solutions de n'importe quel système linéaire. Nous allons décrire cet algorithme sur un exemple. Il s'agit d'une description précise d'une suite d'opérations à effectuer, qui dépendent de la situation et d'un ordre précis. Ce processus aboutit toujours (et en plus assez rapidement) à un système échelonné puis réduit, qui conduit immédiatement aux solutions du système.

Partie A. Passage à une forme échelonnée.

Soit le système suivant à résoudre :

$$
\left\{ \begin{array}{r r r r r} & -x_{2} & + 2 x_{3} & + 13 x_{4} & = & 5 \\ x_{1} & -2 x_{2} & + 3 x_{3} & + 17 x_{4} & = & 4 \\ -x_{1} & + 3 x_{2} & -3 x_{3} & -20 x_{4} & = & -1 \end{array} \right.
$$

Pour appliquer la méthode du pivot de Gauss, il faut d'abord que le premier coefficient de la première ligne soit non nul. Comme ce n'est pas le cas ici, on échange les deux premières lignes par l'opération élémentaire $L_{1} \leftrightarrow L_{2}$ :

$$
\left\{ \begin{array}{r c l r c l} x_{1} & -2 x_{2} & + 3 x_{3} & + 17 x_{4} & = & 4 & L_{1} \leftrightarrow L_{2} \\ & -x_{2} & + 2 x_{3} & + 13 x_{4} & = & 5 \\ -x_{1} & + 3 x_{2} & -3 x_{3} & -20 x_{4} & = & -1 \end{array} \right.
$$

Nous avons déjà un coefficient 1 devant le $x_1$ de la première ligne. On dit que nous avons un pivot en position (1,1) (première ligne, première colonne). Ce pivot sert de base pour éliminer tous les autres termes sur la même colonne. Il n'y a pas de terme $x_1$ sur le deuxième ligne. Faisons disparaître le terme $x_1$ de la troisième ligne ; pour cela on fait l'opération élémentaire $L_3 \leftarrow L_3 + L_1$ :

$$
\left\{ \begin{array}{r r r r r r} x_{1} & -2 x_{2} & + 3 x_{3} & + 17 x_{4} & = & 4 \\ & -x_{2} & + 2 x_{3} & + 13 x_{4} & = & 5 \\ & x_{2} & & -3 x_{4} & = & 3 \end{array} \right. \quad L_{3} \gets L_{3} + L_{1}
$$

On change le signe de la seconde ligne $(L_{2} \leftarrow -L_{2})$ pour faire apparaître 1 au coefficient du pivot $(2,2)$ (deuxième ligne, deuxième colonne):

$$
\left\{ \begin{array}{r c l r c l} x_{1} & -2 x_{2} & + 3 x_{3} & + 17 x_{4} & = & 4 \\ & x_{2} & -2 x_{3} & -13 x_{4} & = & -5 \\ & x_{2} & & -3 x_{4} & = & 3 \end{array} \right. \quad L_{2} \gets - L_{2}
$$

On fait disparaître le terme $x_{2}$ de la troisième ligne, puis on fait apparaître un coefficient 1 pour le pivot de la position (3,3):

$$
\left\{ \begin{array}{cccccc} x_{1} & -2 x_{2} & + 3 x_{3} & + 17 x_{4} & = & 4 \\ & x_{2} & -2 x_{3} & -13 x_{4} & = & -5 \\ & & 2 x_{3} & + 10 x_{4} & = & 8 \\ L_{3} \leftarrow L_{3} - L_{2} \end{array} \right. \quad \left\{ \begin{array}{cccccc} x_{1} & -2 x_{2} & + 3 x_{3} & + 17 x_{4} & = & 4 \\ & x_{2} & -2 x_{3} & -13 x_{4} & = & -5 \\ & & x_{3} & + 5 x_{4} & = & 4 \\ L_{3} \leftarrow \frac {1}{2} L_{3} \end{array} \right.
$$

Le système est maintenant sous forme échelonnée.

### Partie B. Passage à une forme réduite.

Il reste à le mettre sous la forme échelonnée réduite. Pour cela, on ajoute à une ligne des multiples adéquats des lignes situées au-dessous d'elle, en allant du bas à droite vers le haut à gauche.

On fait apparaître des 0 sur la troisième colonne en utilisant le pivot de la troisième ligne :

$$
\left\{ \begin{array}{cccccc} x_{1} & -2 x_{2} & + 3 x_{3} & + 17 x_{4} & = & 4 \\ & x_{2} & & -3 x_{4} & = & 3 \\ & & x_{3} & + 5 x_{4} & = & 4 \end{array} \right. L_{2} \gets L_{2} + 2 L_{3}
$$

$$
\left\{ \begin{array}{cccccc} x_{1} & -2 x_{2} & 2 x_{4} & = & -8 & L_{1} \gets L_{1} - 3 L_{3} \\ & x_{2} & -3 x_{4} & = & 3 \\ & & x_{3} & + 5 x_{4} & = & 4 \end{array} \right.
$$

<!-- p. 9 -->
On fait apparaître des 0 sur la deuxième colonne (en utilisant le pivot de la deuxième ligne) :

$$
\left\{ \begin{array}{cccccc} x_{1} & & & -4 x_{4} & = & -2 \\ & x_{2} & & -3 x_{4} & = & 3 \\ & & x_{3} & + 5 x_{4} & = & 4 \end{array} \right. \qquad L_{1} \gets L_{1} + 2 L_{2}
$$

Le système est sous forme échelonnée réduite.

Partie C. Solutions. Le système est maintenant très simple à résoudre. En choisissant $x_{4}$ comme variable libre, on peut exprimer $x_{1}, x_{2}, x_{3}$ en fonction de $x_{4}$ :

$$
x_{1} = 4 x_{4} - 2, \quad x_{2} = 3 x_{4} + 3, \quad x_{3} = -5 x_{4} + 4.
$$

Ce qui permet d'obtenir toutes les solutions du système :

$$
\mathcal {S} = \big \{(4 x_{4} - 2, 3 x_{4} + 3,-5 x_{4} + 4, x_{4}) | x_{4} \in \mathbb {R} \big \}.
$$

### 3.4. Systèmes homogènes

Le fait que l'on puisse toujours se ramener à un système échelonné réduit implique le résultat suivant :

Théorème 2.

Tout système homogène d'équations linéaires dont le nombre d'inconnues est strictement plus grand que le nombre d'équations a une infinité de solutions.

Exemple 9.

Considérons le système homogène

$$
\left\{ \begin{array}{ccccccccccc} 3 x_{1} & + & 3 x_{2} & - & 2 x_{3} & & & - & x_{5} & = & 0 \\ -x_{1} & - & x_{2} & + & x_{3} & + & 3 x_{4} & + & x_{5} & = & 0 \\ 2 x_{1} & + & 2 x_{2} & - & x_{3} & + & 2 x_{4} & + & 2 x_{5} & = & 0 \\ & & & & x_{3} & + & 8 x_{4} & + & 4 x_{5} & = & 0. \end{array} \right.
$$

Sa forme échelonnée réduite est

$$
\left\{ \begin{array}{ccccccccc} x_{1} & + & x_{2} & & & + & 13 x_{5} & = & 0 \\ & & & x_{3} & & + & 20 x_{5} & = & 0 \\ & & & & x_{4} & - & 2 x_{5} & = & 0. \end{array} \right.
$$

On pose comme variables libres $x_{2}$ et $x_{5}$ pour avoir

$$
x_{1} = -x_{2} - 13 x_{5}, \qquad x_{3} = -20 x_{5}, \qquad x_{4} = 2 x_{5},
$$

et l'ensemble des solutions :

$$
\mathcal {S} = \left\{\left(-x_{2} - 13 x_{5}, x_{2},-20 x_{5}, 2 x_{5}, x_{5}\right) \mid x_{2}, x_{5} \in \mathbb {R} \right\}
$$

qui est bien infini.

Mini-exercices.

1. Écrire un système linéaire à 4 équations et 5 inconnues qui soit échelonné mais pas réduit. Idem avec échelonné, non réduit, dont tous les coefficients sont 0 ou +1. Idem avec échelonné et réduit.

2. Résoudre les systèmes échelonnés suivants

suivants
