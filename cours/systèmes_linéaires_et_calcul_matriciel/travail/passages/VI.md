# Dossier de la partie VI

## Plan

I. Matrices et combinaisons linéaires
II. Produit matriciel et transposition
III. Opérations élémentaires et systèmes linéaires
IV. Résolution des systèmes linéaires
V. Matrices carrées
VI. Matrices inversibles
  A. Inverse d'une matrice
    1. Définition et unicité
    2. Simplification par une matrice inversible
    3. Opérations sur les matrices inversibles
  B. Inversibilité et systèmes linéaires
    1. Systèmes de Cramer
    2. Caractérisation par les systèmes
    3. Prouver qu'une matrice n'est pas inversible
  C. Matrices de taille 2
    1. Déterminant et inverse
    2. Formules de Cramer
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
| VI | déterminant d'une matrice de taille 2 | $\det(A) = ad - bc$ pour $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ | b et c échangés dans L3 |
| VI | système 2x2 | $ax + by = e$, $cx + dy = f$ | $a'x + b'y = c'$ (L3) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | toutes | K est R ou C (L2 dit « un corps ») ; n, p, q, r sont des entiers non nuls |
| D2 | toutes | toutes | un exemple réel de L7 s'énonce dans R ; les résultats généraux s'énoncent dans K |
| D7 | IV, VI | R160, R279, R280 | en IV, un système de Cramer a autant d'équations que d'inconnues et une unique solution ; en VI, on montre que cela équivaut à A inversible |
| D13 | VI | R288, R289, R294 | matrice de taille 2 écrite avec a, b sur la première ligne et c, d sur la seconde ; adapter les calculs de L3 |
| D14 | VI, VII | R304, R282 | l'inversibilité d'un seul côté est démontrée ou énoncée en VII ; en VI, on vérifie toujours les deux produits |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-527 | K désigne R ou C ; n et p sont des entiers non nuls |
| L2:l1-1208 | K désigne un corps, par exemple R ou C |
| L2:l628-644 | A est carrée de taille n |
| L3:l1-838 | K désigne R ou C ; n, p, q, r, s sont des entiers non nuls |
| L4:l27-1423 | K désigne R ou C ; n et p sont des entiers non nuls |
| L5:l27-1472 | K désigne R ou C ; n et p sont des entiers non nuls |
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

ERREUR | R284 | - | L3 p.10 | ligne (1, -lambda_1, …, -lambda_n) | ligne (1, -lambda_2, …, -lambda_n) | première égalité de la preuve

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R257 | Motivation : peut-on diviser par une matrice | remarque | L3:l531-535 | VI.A.1 | garder L3 |
| R258 | Matrice inversible | définition | L1:l161,L2:l371-379,L3:l537-541,L4:l881,L5:l893-898 | VI.A.1 | mixte |
| R259 | Unicité de l'inverse, notation de l'inverse | proposition + preuve | L1:l161,L2:l430-432,L3:l537-541,L4:l885-887,L5:l901-905,L2:l434,L3:l543,L5:l907-910 | VI.A.1 | mixte |
| R260 | Groupe linéaire | définition | L1:l163,L2:l389,L3:l537-541,L4:l889,L5:l935 | VI.A.1 | mixte |
| R261 | Une matrice inversible est nécessairement carrée | remarque | L3:l546 | VI.A.1 | garder L3 |
| R262 | L'identité est inversible | exemple | L2:l422,L5:l931 | VI.A.1 | mixte |
| R263 | La matrice nulle n'est pas inversible | exemple | L2:l424 | VI.A.1 | garder L2 |
| R264 | Une matrice non nulle peut être non inversible | mise en garde | L3:l566 | VI.A.1 | garder L3 |
| R265 | Inverse d'une matrice 2x2 par la définition | exemple | L2:l393-407 | VI.A.1 | garder L2 |
| R266 | Matrice 2x2 non inversible par la définition | exemple | L2:l410-418 | VI.A.1 | garder L2 |
| R267 | Inverses de deux matrices 2x2 | exemple | L4:l891-894,L5:l915-918 | VI.A.1 | mixte |
| R268 | Inverse d'une matrice 3x3 à vérifier | exemple | L3:l556 | VI.A.1 | garder L3 |
| R269 | AC = BC n'entraîne pas A = B en général | remarque | L2:l477 | VI.A.2 | garder L2 |
| R270 | Simplification par une matrice inversible, à gauche ou à droite | proposition + preuve | L2:l479-481,L4:l911-915,L5:l939-943,L2:l483 | VI.A.2 | mixte |
| R271 | Inverse de l'inverse | théorème + preuve | L1:l166-172,L2:l438-443,L3:l651-659,L5:l948-961,L3:l663-669,L5:l964-967 | VI.A.3 | mixte |
| R272 | Inverse d'un produit | proposition + preuve | L1:l166-172,L2:l448-456,L3:l651-659,L4:l917-922,L5:l972-980,L4:l925,L2:l458-465,L3:l663-669,L5:l1345-1357 | VI.A.3 | mixte |
| R273 | Ordre des facteurs dans l'inverse d'un produit | mise en garde | L3:l661 | VI.A.3 | garder L3 |
| R274 | Inverse d'un produit de m matrices | propriété | L2:l469-472 | VI.A.3 | garder L2 |
| R275 | Inverse d'une puissance | corollaire + preuve | L3:l651-659,L4:l929,L5:l982-985,L3:l663-669 | VI.A.3 | mixte |
| R276 | Puissances négatives et règles de calcul dans Z | définition | L2:l383-386,L5:l982-985 | VI.A.3 | mixte |
| R277 | Inverse d'une transposée | théorème + preuve | L1:l166-172,L2:l1036-1050,L3:l651-659,L4:l940-942,L5:l988-990,L3:l663-669,L4:l944-947,L5:l992-995 | VI.A.3 | mixte |
| R278 | Le produit de matrices inversibles n'est pas commutatif | mise en garde | L4:l934-937 | VI.A.3 | garder L4 |
| R279 | Système de matrice inversible : solution unique | proposition + preuve | L2:l626-641,L3:l548-550,L4:l997,L5:l1043,L2:l644,L3:l552 | VI.B.1 | mixte |
| R280 | Système de Cramer si et seulement si A est inversible | théorème | L1:l174-178 | VI.B.1 | garder L1 |
| R281 | Analogie entre ax = b et AX = B | remarque | L3:l554 | VI.B.1 | garder L3 |
| R282 | Inversibilité : AX = Y a une solution unique pour tout Y | proposition + preuve | L3:l574,L4:l983-995,L5:l1031-1041,L3:l576-581,L4:l1301-1327,L5:l1359-1384 | VI.B.2 | mixte |
| R283 | Si A est inversible, le système homogène n'a que la solution nulle | remarque | L4:l999,L5:l1045 | VI.B.2 | mixte |
| R284 | Colonne ou ligne combinaison linéaire des autres | théorème + preuve | L3:l558-560,L3:l562 | VI.B.3 | garder L3 ; à compléter : dans la preuve, le premier coefficient de la ligne est l'indice 2, pas 1 |
| R285 | Colonne nulle, ligne somme des deux autres | exemple | L3:l564 | VI.B.3 | garder L3 |
| R286 | Prouver la non-inversibilité avec une solution non nulle | méthode | L4:l1001,L5:l1047 | VI.B.3 | mixte |
| R287 | Matrice non inversible à deux colonnes égales | exemple | L4:l1003,L5:l1049 | VI.B.3 | mixte |
| R288 | Déterminant d'une matrice de taille 2 | définition | L3:l607-609,L7:l137-151 | VI.C.1 | mixte |
| R289 | Inversibilité et inverse d'une matrice de taille 2 | proposition + preuve | L2:l499-506,L3:l611-612,L7:l165-189,L3:l617-629 | VI.C.1 | mixte |
| R290 | Vérification directe de la formule de l'inverse | preuve | L2:l509 | VI.C.1 | autre preuve de R289 |
| R291 | Déterminant d'un produit de matrices de taille 2 | propriété + preuve | L3:l614,L3:l631-638 | VI.C.1 | démonstration HP PT/PTSI ; garder L3 |
| R292 | Résoudre un système 2x2 par inversion de matrice | méthode | L7:l165-189 | VI.C.1 | garder L7 |
| R293 | Système 2x2 à paramètre t par inversion | exemple | L7:l192-208 | VI.C.1 | garder L7 |
| R294 | Formules de Cramer pour un système 2x2 | théorème + preuve | L3:l641-645,L7:l137-151,L3:l647 | VI.C.2 | HP PT/PTSI |
| R295 | Système 2x2 à paramètre résolu par les formules de Cramer | exemple | L7:l153-163 | VI.C.2 | HP PT/PTSI |

# Extraits des sources

## L1 p. 3, lignes 153-186
Théorème 12.9.— Formule de Newton et identité géométrique —. Soit $A, B \in \mathcal{M}_{n}(\mathbb{K})$ telles que $A \times B = B \times A$. Alors

$$
\boxed {\bullet (A + B)^{p} = \sum_{k = 0}^{p} \binom {p} {k} A^{k} \times B^{p - k} \quad \bullet A^{p + 1} - B^{p + 1} = (A - B) \times \sum_{k = 0}^{p} A^{k} \times B^{p - k}}
$$

### Matrices carrées inversibles

Définition : Une matrice carrée $A \in \mathcal{M}_{n}(\mathbb{K})$ est dite inversible s'il existe $B \in \mathcal{M}_{n}(\mathbb{K})$ telle que $A \times B = I_{n}$ et $B \times A = I_{n}$. En ce cas, $B$ est unique : c'est l'inverse de $A$. On note $B = A^{-1}$.

Définition : L'ensemble des matrices carrées d'ordre n inversibles est appelé le groupe linéaire d'ordre n et on le note $\mathrm{GL}_{\mathrm{n}}(\mathbb{K})$.

<!-- p. 4 -->
Théorème 12.10.— Propriétés des matrices inversibles —. Soit $A, B \in \mathcal{M}_{n}(\mathbb{K})$, alors :

- Si $A$ est invertible, alors $A^{-1}$ est invertible et $(A^{-1})^{-1} = A$.

- Si $A$ est inversible alors $A^T$ est inversible et $(A^T)^{-1} = (A^{-1})^T$.

- Si $A$ et $B$ sont inversibles, alors $A \times B$ est inversible et $(A \times B)^{-1} = B^{-1} \times A^{-1}$

Théorème 12.11.— Lien fondamental avec les systèmes de Cramer —. Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ et $B \in \mathcal{M}_{n,1}(\mathbb{K})$. On note $(S)$ le système $(S) A \times X = B$.

(S) est un système de Cramer si et seulement si A est inversible.

Dans ce cas, l'unique solution de $(S)$ est $A^{-1} \times B$.

Corollaire 12.12.— Cas des matrices triangulaires —. Soit $T \in \mathcal{M}_n(\mathbb{K})$, une matrice triangulaire supérieure (resp. inférieure).

$T$ est inversible si et seulement si ses coefficients diagonaux sont tous non nuls.

En ce cas, $T^{-1}$ est triangulaire supérieure (resp. inférieure).

Corollaire 12.13.— Cas des matrices diagonales —. Soit $D = \text{Diag}(\lambda_1, \ldots, \lambda_n)$ une matricce diagonale.

## L2 p. 8, lignes 363-517
2. Soient $A = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 1 & 2 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 2 \\ 1 & -1 & 0 \end{pmatrix}$. Calculer $A^2$, $B^2$, $AB$ et $BA$.

3. Soient $A=\begin{pmatrix}2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 2\end{pmatrix}$ et $B=\begin{pmatrix}0 & 0 & 0 \\ 2 & 0 & 0 \\ 3 & 1 & 0\end{pmatrix}$. Calculer $A^{p}$ et $B^{p}$ pour tout $p \geqslant 0$. Montrer que AB = BA. Calculer $(A + B)^{p}$.

### 3. Inverse d'une matrice : définition

### 3.1. Définition

Définition 7 (Matrice inverse).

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

### 3.2. Exemples

Exemple 11.

Soit $A = \begin{pmatrix} 1 & 2 \\ 0 & 3 \end{pmatrix}$. Étudier si $A$ est inversible, c'est étudier l'existence d'une matrice $B = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ à coefficients dans $\mathbb{K}$, telle que $AB = I$ et $BA = I$. Or $AB = I$ équivaut à :

$$
A B = I \iff \left( \begin{array}{cc} 1 & 2 \\ 0 & 3 \end{array} \right) \left( \begin{array}{cc} a & b \\ c & d \end{array} \right) = \left( \begin{array}{cc} 1 & 0 \\ 0 & 1 \end{array} \right) \iff \left( \begin{array}{cc} a + 2 c & b + 2 d \\ 3 c & 3 d \end{array} \right) = \left( \begin{array}{cc} 1 & 0 \\ 0 & 1 \end{array} \right)
$$

Cette égalité équivaut au système :

$$
\left\{ \begin{array}{l l} a + 2 c = 1 \\ b + 2 d = 0 \\ 3 c = 0 \\ 3 d = 1 \end{array} \right.
$$

Sa résolution est immédiate : $a = 1$, $b = -\frac{2}{3}$, $c = 0$, $d = \frac{1}{3}$. Il n'y a donc qu'une seule matrice possible, à savoir $B = \begin{pmatrix} 1 & -\frac{2}{3} \\ 0 & \frac{1}{3} \end{pmatrix}$. Pour prouver qu'elle convient, il faut aussi montrer l'égalité $BA = I$, dont la vérification est laissée au lecteur. La matrice $A$ est donc inversible et $A^{-1} = \begin{pmatrix} 1 & -\frac{2}{3} \\ 0 & \frac{1}{3} \end{pmatrix}$.

<!-- p. 9 -->
### Exemple 12.

La matrice $A = \begin{pmatrix} 3 & 0 \\ 5 & 0 \end{pmatrix}$ n'est pas inversible. En effet, soit $B = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ une matrice quelconque. Alors le produit

$$
B A = \left( \begin{array}{cc} a & b \\ c & d \end{array} \right) \left( \begin{array}{cc} 3 & 0 \\ 5 & 0 \end{array} \right) = \left( \begin{array}{cc} 3 a + 5 b & 0 \\ 3 c + 5 d & 0 \end{array} \right)
$$

ne peut jamais être égal à la matrice identité.

Exemple 13.

- Soit $I_n$ la matrice carrée identité de taille $n \times n$. C'est une matrice inversible, et son inverse est elle-même par l'égalité $I_n I_n = I_n$.

- La matrice nulle $0_{n}$ de taille $n \times n$ n'est pas inversible. En effet on sait que, pour toute matrice $B$ de $M_{n}(\mathbb{K})$, on a $B0_{n} = 0_{n}$, qui ne peut jamais être la matrice identité.

### 3.3. Propriétés

### Unicité

Proposition 5.

Si A est inversible, alors son inverse est unique.

Démonstration. La méthode classique pour mener à bien une telle démonstration est de supposer l'existence de deux matrices $B_{1}$ et $B_{2}$ satisfaisant aux conditions imposées et de démontrer que $B_{1}=B_{2}$. Soient donc $B_{1}$ telle que $AB_{1}=B_{1}A=I_{n}$ et $B_{2}$ telle que $AB_{2}=B_{2}A=I_{n}$. Calculons $B_{2}(AB_{1})$. D'une part, comme $AB_{1}=I_{n}$, on a $B_{2}(AB_{1})=B_{2}$. D'autre part, comme le produit des matrices est associatif, on a $B_{2}(AB_{1})=(B_{2}A)B_{1}=I_{n}B_{1}=B_{1}$. Donc $B_{1}=B_{2}$.

### Inverse de l'inverse

Proposition 6.

Soit A une matrice inversible. Alors $A^{-1}$ est aussi inversible et on a :

$$
(A^{-1})^{-1} = A
$$

### Inverse d'un produit

Proposition 7.

Soient A et B deux matrices inversibles de même taille. Alors AB est inversible et

$$
(A B)^{-1} = B^{-1} A^{-1}
$$

Il faut bien faire attention à l'inversion de l'ordre!

Démonstration. Il suffit de montrer $(B^{-1}A^{-1})(AB)=I$ et $(AB)(B^{-1}A^{-1})=I$. Cela suit de

$$
(B^{-1} A^{-1}) (A B) = B^{-1} (A^{-1} A) B = B^{-1} I B = B^{-1} B = I,
$$

$$
\text { et } \quad (A B) (B^{-1} A^{-1}) = A (B B^{-1}) A^{-1} = A I A^{-1} = A A^{-1} = I.
$$

$$
(A_{1} A_{2} \dots A_{m})^{-1} = A_{m}^{-1} A_{m - 1}^{-1} \dots A_{1}^{-1}.
$$

De façon analogue, on montre que si $A_{1},\ldots,A_{m}$ sont inversibles, alors

<!-- p. 10 -->
### Simplification par une matrice inversible

Si C est une matrice quelconque de $M_{n}(\mathbb{K})$, nous avons vu que la relation AC = BC où A et B sont des éléments de $M_{n}(\mathbb{K})$ n'entraîne pas forcément l'égalité A = B. En revanche, si C est une matrice inversible, on a la proposition suivante :

### Proposition 8.

Soient A et B deux matrices de $M_{n}(\mathbb{K})$ et C une matrice inversible de $M_{n}(\mathbb{K})$. Alors l'égalité AC = BC implique l'égalité A = B.

Démonstration. Ce résultat est immédiat : si on multiplie à droite l'égalité $AC = BC$ par $C^{-1}$, on obtient l'égalité : $(AC)C^{-1} = (BC)C^{-1}$. En utilisant l'associativité du produit des matrices on a $A(CC^{-1}) = B(CC^{-1})$, ce qui donne d'après la définition de l'inverse $AI = BI$, d'où $A = B$.

Mini-exercices.

1. Soient $A = \begin{pmatrix} -1 & -2 \\ 3 & 4 \end{pmatrix}$ et $B = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$. Calculer $A^{-1}, B^{-1}, (AB)^{-1}, (BA)^{-1}, A^{-2}$.

2. Calculer l'inverse de $\begin{pmatrix}1 & 0 & 0 \\ 0 & 2 & 0 \\ 1 & 0 & 3\end{pmatrix}$.

3. Soit $A = \left( \begin{array}{ccc} - 1 & -2 & 0 \\ 2 & 3 & 0 \\ 0 & 0 & 1 \end{array} \right)$. Calculer $2A - A^2$. Sans calculs, en déduire $A^{-1}$.

### 4. Inverse d'une matrice : calcul

Nous allons voir une méthode pour calculer l'inverse d'une matrice quelconque de manière efficace. Cette méthode est une reformulation de la méthode du pivot de Gauss pour les systèmes linéaires. Auparavant, nous commençons par une formule directe dans le cas simple des matrices $2 \times 2$.

### 4.1. Matrices $2 \times 2$

Considérons la matrice $2 \times 2 : A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$.

Proposition 9.

Si $ad - bc \neq 0$, alors A est inversible et

$$
\boxed {A^{-1} = \frac {1}{a d - b c} \left( \begin{array}{cc} d & -b \\ -c & a \end{array} \right)}
$$

Démonstration. On vérifie que si $B = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$ alors $AB = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$. Idem pour BA.

### 4.2. Méthode de Gauss pour inverser les matrices

La méthode pour inverser une matrice A consiste à faire des opérations élémentaires sur les lignes de la matrice A jusqu'à la transformer en la matrice identité I. On fait simultanément les mêmes opérations élémentaires en partant de la matrice I. On aboutit alors à une matrice qui est $A^{-1}$. La preuve sera vue dans la section suivante.

En pratique, on fait les deux opérations en même temps en adoptant la disposition suivante : à côté de la matrice A que l'on veut inverser, on rajoute la matrice identité pour former un tableau $(A \mid I)$. Sur les lignes de cette matrice augmentée, on effectue des opérations élémentaires jusqu'à obtenir le tableau $(I \mid B)$. Et alors $B = A^{-1}$.

<!-- p. 11 -->

## L2 p. 12, lignes 618-652
Nous savons que :

Théorème 1.

Un système d'équations linéaires n'a soit aucune solution, soit une seule solution, soit une infinité de solutions.

<!-- p. 13 -->
### 5.2. Matrices inversibles et systèmes linéaires

Considérons le cas où le nombre d'équations égale le nombre d'inconnues :

$$
\underbrace {\left( \begin{array}{ccc} a_{11} & \ldots & a_{1 n} \\ a_{21} & \ldots & a_{2 n} \\ \vdots & & \vdots \\ a_{n 1} & \ldots & a_{n n} \end{array} \right)}_{A} \underbrace {\left( \begin{array}{c} x_{1} \\ x_{2} \\ \vdots \\ x_{n} \end{array} \right)}_{X} = \underbrace {\left( \begin{array}{c} b_{1} \\ b_{2} \\ \vdots \\ b_{n} \end{array} \right)}_{B}.
$$

Alors $A \in M_n(\mathbb{K})$ est une matrice carrée et $B$ un vecteur de $M_{n,1}(\mathbb{K})$. Pour tout second membre, nous pouvons utiliser les matrices pour trouver la solution du système linéaire.

### Proposition 10.

Si la matrice A est inversible, alors la solution du système AX = B est unique et est :

$$
\boxed {X = A^{-1} B.}
$$

La preuve est juste de vérifier que si $X = A^{-1}B$, alors $AX = A(A^{-1}B) = (AA^{-1})B = I \cdot B = B$. Réciproquement si AX = B, alors nécessairement $X = A^{-1}B$. Nous verrons bientôt que si la matrice n'est pas inversible, alors soit il n'y a pas de solution, soit une infinité.

### 5.3. Les matrices élémentaires

Pour calculer l'inverse d'une matrice A, et aussi pour résoudre des systèmes linéaires, nous avons utilisé trois opérations élémentaires sur les lignes qui sont :

1. $L_{i} \leftarrow \lambda L_{i}$ avec $\lambda \neq 0$ : on peut multiplier une ligne par un réel non nul (ou un élément de K $\setminus \{0\}$ ).

2. $L_{i} \leftarrow L_{i} + \lambda L_{j}$ avec $\lambda \in K$ (et $j \neq i$ ): on peut ajouter à la ligne $L_{i}$ un multiple d'une autre ligne $L_{j}$.

## L2 p. 21, lignes 1028-1058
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

## L3 p. 9, lignes 523-589
Démonstration Pour tout $(x,y,z,t)\in\mathbb{R}^{4}$ :

$$
\begin{array}{r l r} & {\left\{ \begin{array}{ccccccccc} x & + & 2 y & + & z & + & 3 t & = & 1 \\ x & & & + & z & + & t & = & 3 \\ & & y & & & + & t & = & -1 \\ x & + & y & + & z & + & 2 t & = & 2 \end{array} \right.} & {\iff} & {\left\{ \begin{array}{ccccccccc} x & + & 2 y & + & z & + & 3 t & = & 1 \\ & & y & & & + & t & = & -1 \\ & & y & & & + & t & = & -1 \\ & & y & & & + & t & = & -1 \\ & & \end{array} \right. L_{4} \gets L_{1} - L_{4}} \\ & {\iff} & {\left\{ \begin{array}{ccccccccc} x & + & 2 y & + & z & + & 3 t & = & 1 \\ & & y & & & + & t & = & -1 \\ \end{array} \right.} \\ {\iff} & {\left\{ \begin{array}{ccccccc} x & + & z & + & t & = & 3 \\ & y & & + & t & = & -1 \end{array} \right. L_{1} \gets L_{1} - 2 L_{2}} \\ {\iff} & {\left\{ \begin{array}{ccccccc} x & = & 3 & - & z & - & t \\ y & = & -1 \end{array} \right.} \end{array}
$$

### 3 MATRICES INVERSIBLES

### 3.1 MOTIVATION PAR LES SYSTÈMES LINÉAIRES

Pour tous $a, b \in \mathbb{R}$, vous savez depuis le collège que: $\left\{x \in \mathbb{R} \mid ax = b\right\} = \left\{ \begin{array}{ll} \left\{\frac{b}{a}\right\} & \text{si } a \neq 0 \\ \mathbb{R} & \text{si } a = b = 0 \\ \varnothing & \text{si } a = 0 \text{ mais } b \neq 0. \end{array} \right.$

Et au fond, la question principale est simple — peut-on diviser par $a$ ou pas ? La même question se pose dans ce chapitre car nous pouvons écrire tout système linéaire sous forme matricielle $AX = B$. Peut-on diviser par $A$ ou pas ? Dans $\mathbb{R}$, tout réel $x$ NON NUL possède un inverse $\frac{1}{x}$ défini par les relations $x \times \frac{1}{x} = \frac{1}{x} \times x = 1$. Le monde des matrices offre plus de diversité.

Définition-théorème (Matrice invertible, inverse, groupe linéaire) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On dit que $A$ est inversible s'il existe une matrice $B \in \mathcal{M}_{n}(\mathbb{K})$ pour laquelle $AB = BA = I_{n}$.

SI ELLE EXISTE, une telle matrice B est unique, notée $A^{-1}$ et appelée l'inverse de A.

L'ensemble des matrices inversibles de $\mathcal{M}_{n}(\mathbb{K})$ est noté $\mathrm{GL}_{n}(\mathbb{K})$ et appelé le groupe linéaire de dimension $n$ sur $\mathbb{K}$.

Démonstration Si B et $B'$ sont deux inverses de A, alors $B = BI_{n} = B(AB') = (BA)B' = I_{n}B' = B'$.

<!-- p. 10 -->
Une remarque en passant. Pourquoi oblige-t-on par définition les matrices inversibles à être carrées? Qu'est-ce qui empêche une matrice $A \in \mathcal{M}_{n,p}(\mathbb{K})$ avec $n \neq p$ de posséder un inverse, i.e. une matrice $B \in \mathcal{M}_{p,n}(\mathbb{K})$ pour laquelle $AB = I_n$ et $BA = I_p$? Nous y reviendrons dans les prochains mois, mais une première réponse simple peut être donnée tout de suite: $n = \text{tr}(I_n) = \text{tr}(AB) = \text{tr}(BA) = \text{tr}(I_p) = p$. Convaincant, mais mystérieux.

Définition-théorème (Système de Cramer) Un système linéaire est dit de Cramer si sa matrice est inversible.

Pour tous $A \in \text{GL}_n(\mathbb{K})$ et $B \in \mathbb{K}^n$, le système de Cramer $AX = B$ d'inconnue $X \in \mathbb{K}^n$ possède une et une seule solution, à savoir $A^{-1}B$.

Démonstration Pour tout $X \in \mathbb{K}^n$: $AX = B \iff X = A^{-1}B$ — on a simplement multiplié par $A^{-1}$ à gauche pour passer de gauche à droite, et par $A$ à gauche pour passer de droite à gauche.

L'analogie des équations $ax = b$ et $AX = B$ s'en trouve confortée, mais deux questions se posent. Premièrement, qui sont concrètement les matrices inversibles? Deuxièmement, comment calcule-t-on l'inverse d'une matrice inversible?

Exemple La matrice $\begin{pmatrix} 1 & 1 & 3 \\ 1 & -1 & 0 \\ 1 & 0 & 1 \end{pmatrix}$ est inversible d'inverse $\begin{pmatrix} -1 & -1 & 3 \\ -1 & -2 & 3 \\ 1 & 1 & -2 \end{pmatrix}$ comme on le vérifie aisément. S'il existe une formule générale de calcul de l'inverse, on ne peut pas dire qu'elle saute aux yeux...

Théorème (Une condition suffisante de non-inversibilité) Soit $A \in \mathcal{M}_n(\mathbb{K})$. Si l'une des colonnes (resp. lignes) de $A$ est combinaison linéaire de ses autres colonnes (resp. lignes), alors $A$ n'est pas inversible.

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

## L3 p. 11, lignes 599-677
$$
\left\{ \begin{array}{ccccccc} x & & & - & z & = & a \\ x & + & 2 y & + & z & = & b \\ -x & + & 4 y & + & 5 z & = & c \end{array} \right. \qquad \Longleftrightarrow \qquad \left\{ \begin{array}{ccccccccccc} x & & - & z & = & a \\ & 2 y & + & 2 z & = & - & a & + & b & & L_{2} \leftarrow L_{2} - L_{1} \\ & 4 y & + & 4 z & = & a & & & + & c & L_{3} \leftarrow L_{1} + L_{3} \end{array} \right. \\ \Longleftrightarrow \qquad \left\{ \begin{array}{ccccccccccc} x & & - & z & = & a \\ & 2 y & + & 2 z & = & - & a & + & b \\ & & 0 & = & & 3 a & - & 2 b & + & c & L_{3} \leftarrow L_{3} - 2 L_{2}. \end{array} \right.
$$

Pour $a = 1$ et $b = c = 0$, le système obtenu n'a pas de solution à cause de sa troisième ligne, donc la matrice étudiée n'est pas inversible.

### 3.2 MATRICES INVERSIBLES DE TAILLE 2

Pour les matrices carrées de taille 2, il est facile de trouver une condition nécessaire et suffisante simple d'inversibilité ainsi qu'une formule d'inversion. Nous généraliserons ces résultats plus tard dans l'année, mais au prix d'un travail important.

Définition-théorème (Déterminant d'une matrice carrée de taille 2) Pour tous $a, b, c, d \in \mathbb{K}$, on appelle déterminant de $\begin{pmatrix} a & c \\ b & d \end{pmatrix}$, noté det $\begin{pmatrix} a & c \\ b & d \end{pmatrix}$ ou $\begin{vmatrix} a & c \\ b & d \end{vmatrix}$, le scalaire $ad - bc$.

(i) Caractérisation de l'inversibilité : La matrice $\begin{pmatrix} a & c \\ b & d \end{pmatrix}$ est inversible si et seulement si $\begin{vmatrix} a & c \\ b & d \end{vmatrix} \neq 0$.
Le cas échéant : $\begin{pmatrix} a & c \\ b & d \end{pmatrix}^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -c \\ -b & a \end{pmatrix}$.

(ii) Effet sur un produit : Pour tous $M, N \in \mathcal{M}_{2}(\mathbb{K})$ : $\det(MN) = \det(M)\det(N)$.

<!-- p. 12 -->
Démonstration

(i) Pour commencer: $\left( \begin{array}{cc}a & c\\ b & d \end{array} \right)\left( \begin{array}{cc}d & -c\\ -b & a \end{array} \right) = \left( \begin{array}{cc}d & -c\\ -b & a \end{array} \right)\left( \begin{array}{cc}a & c\\ b & d \end{array} \right) = (ad - bc)I_2.$

- Si $ad - bc \neq 0$, $\left( \begin{array}{cc}a & c\\ b & d \end{array} \right)$ est inversible d'inverse $\frac{1}{ad - bc}\left( \begin{array}{cc}d & -c\\ -b & a \end{array} \right)$.

- Réciproquement, supposons par l'absurde que $ad - bc = 0$ et que $\begin{pmatrix} a & c \\ b & d \end{pmatrix}$ est inversible. Alors :

$$
\left( \begin{array}{cc} d & -c \\ -b & a \end{array} \right) = I_{2} \times \left( \begin{array}{cc} d & -c \\ -b & a \end{array} \right) = \left( \begin{array}{cc} a & c \\ b & d \end{array} \right)^{-1} \left( \begin{array}{cc} a & c \\ b & d \end{array} \right) \left( \begin{array}{cc} d & -c \\ -b & a \end{array} \right) = \left( \begin{array}{cc} a & c \\ b & d \end{array} \right)^{-1} \times \underbrace {(a d - b c)} I_{2} = \left( \begin{array}{cc} 0 & 0 \\ 0 & 0 \end{array} \right),
$$

donc $a = b = c = d = 0$, $\text{donc}\begin{pmatrix} a & c \\ b & d \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ n'est pas inversible — contradiction.

(ii) Pour tous

$$
M = \left( \begin{array}{cc} a & c \\ b & d \end{array} \right), N = \left( \begin{array}{cc} a^{\prime} & c^{\prime} \\ b^{\prime} & d^{\prime} \end{array} \right) \in \mathcal {M}_{2} (\mathbb {K}) : \quad M N = \left( \begin{array}{cc} a & c \\ b & d \end{array} \right) \left( \begin{array}{cc} a^{\prime} & c^{\prime} \\ b^{\prime} & d^{\prime} \end{array} \right) = \left( \begin{array}{cc} a a^{\prime} + c b^{\prime} & a c^{\prime} + c d^{\prime} \\ b a^{\prime} + d b^{\prime} & b c^{\prime} + d d^{\prime} \end{array} \right).
$$

$$
\begin{array}{l} \text {donc} \det (M N) = \det \left( \begin{array}{cc} a a^{\prime} + c b^{\prime} & a c^{\prime} + c d^{\prime} \\ b a^{\prime} + d b^{\prime} & b c^{\prime} + d d^{\prime} \end{array} \right) = (a a^{\prime} + c b^{\prime}) (b c^{\prime} + d d^{\prime}) - (b a^{\prime} + d b^{\prime}) (a c^{\prime} + c d^{\prime}) \\ \qquad = \big (a b a^{\prime} c^{\prime} + a d a^{\prime} d^{\prime} + b c b^{\prime} c^{\prime} + c d b^{\prime} d^{\prime} \big) - \big (a b a^{\prime} c^{\prime} + b c a^{\prime} d^{\prime} + a d b^{\prime} c^{\prime} + c d b^{\prime} d^{\prime} \big) \\ \qquad = a d a^{\prime} d^{\prime} + b c b^{\prime} c^{\prime} - b c a^{\prime} d^{\prime} - a d b^{\prime} c^{\prime} = (a d - b c) (a^{\prime} d^{\prime} - b^{\prime} c^{\prime}) = \det (M) \det (N). \end{array}
$$

Pour les systèmes linéaires de deux équations à deux inconnues, les formules de Cramer suivantes sont bien pratiques.

Théorème (Formules de Cramer pour les systèmes $2 \times 2$ ) Soient $a, b, c, a', b', c' \in C$. Si $\begin{vmatrix} a & b \\ a' & b' \end{vmatrix} \neq 0$, la solution $(x, y)$ du système de Cramer $\left\{\begin{array}{ccccc} ax & + & by & = & c \\ a'x & + & b'y & = & c'\end{array}\right.$ est donnée par: $x = \frac{\left|\begin{matrix} c & b \\ c' & b'\end{matrix}\right|}{\left|\begin{matrix} a & b \\ a' & b'\end{matrix}\right|}$ et $y = \frac{\left|\begin{matrix} a & c \\ a' & c'\end{matrix}\right|}{\left|\begin{matrix} a & b \\ a' & b'\end{matrix}\right|}$.

Au dénominateur, qu'il s'agisse de $x$ ou de $y$, c'est toujours le déterminant $\left| \begin{array}{cc}a & b \\ a' & b' \end{array} \right|$ qu'on trouve. Au numérateur de la PREMIÈRE inconnue $x$, on trouve aussi ce déterminant, mais dans lequel on a remplacé la PREMIÈRE colonne par le second membre $\binom{c}{c'}$. Pour la DEUXIÈME inconnue $y$, même principe sauf qu'on remplace la DEUXIÈME colonne.

Démonstration Si $\begin{vmatrix} a & b \\ a' & b' \end{vmatrix} \neq 0$, la matrice $\begin{pmatrix} a & b \\ a' & b' \end{pmatrix}$ est inversible, donc le système étudié est de Cramer et son unique solution vaut : $\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} a & b \\ a' & b' \end{pmatrix}^{-1} \begin{pmatrix} c \\ c' \end{pmatrix} = \frac{1}{ab' - ba'} \begin{pmatrix} b' & -b \\ -a' & a \end{pmatrix} \begin{pmatrix} c \\ c' \end{pmatrix} = \frac{1}{ab' - ba'} \begin{pmatrix} cb' - bc' \\ ac' - ca' \end{pmatrix}$.

### 3.3 OPÉRATIONS SUR LES MATRICES INVERSIBLES

Théorème (Opérations sur les matrices inversibles) Soient $A, B \in \mathrm{GL}_{n}(\mathbb{K})$ — deux matrices inversibles, donc.

(i) Inverse: $A^{-1}$ est inversible et $(A^{-1})^{-1}=A$.

(ii) Produit et puissances : AB est inversible et $(AB)^{-1}=B^{-1}A^{-1}$.

Pour tout $k \in \mathbb{Z}$, $A^k$ est invertible et $(A^k)^{-1} = (A^{-1})^k$.

(iii) Transposée : $A^{\top}$ est inversible et $\left(A^{\top}\right)^{-1} = \left(A^{-1}\right)^{\top}$.

✗ Attention ! Dans l'assertion (ii), si A et B ne commutent pas, il est faux que $(AB)^{-1}=A^{-1}B^{-1}$. Rappelez-vous l'histoire du trésor du chapitre « Relations binaires et applications ».

Démonstration

(i) $A \times A^{-1} = A^{-1} \times A = I_{n}$, donc par définition de l'inversibilité, $A^{-1}$ est inversible d'inverse A.

(ii) $AB \times B^{-1}A^{-1} = A \times BB^{-1} \times A^{-1} = A \times I_n \times A^{-1} = AA^{-1} = I_n$ et $B^{-1}A^{-1} \times AB = I_n$, donc AB est inversible d'inverse $B^{-1}A^{-1}$. Le cas des puissances positives s'en déduit par récurrence et on en tire via (i) celui des puissances négatives.

(iii) $A^{\top}(A^{-1})^{\top}=(A^{-1}A)^{\top}=I_{n}^{\top}=I_{n}\quad\text{et}\quad(A^{-1})^{\top}A^{\top}=I_{n},\quad\text{donc }A^{\top}\text{ est invertible d'inverse }(A^{-1})^{\top}.$

<!-- p. 13 -->
Les opérations élémentaires sur les lignes que nous avons définies pour les systèmes linéaires sont définies de la même manière pour les matrices et notées aussi $L_{i} \leftrightarrow L_{j}$, $L_{i} \leftarrow \lambda L_{i}$ et $L_{i} \leftarrow L_{i} + \lambda L_{j}$, mais des opérations sur les colonnes sont utilisées également, notées $C_{i} \leftrightarrow C_{j}$, $C_{j} \leftarrow \lambda C_{j}$ et $C_{j} \leftarrow C_{j} + \lambda C_{i}$.

Exemple Soient $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $i, j \in [1, n]$. Notons $P$ la grosse matrice ci-contre obtenue par application de l'opération élémentaire $L_i \longleftrightarrow L_j$ à la matrice $I_n$. Cette matrice est inversible car d'inverse elle-même comme on le vérifie aisément.

Un simple calcul montre ensuite que le produit $PA$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $L_i \leftrightarrow L_j$.

## L4 p. 18, lignes 873-955
<!-- p. 19 -->
Exo19.6

Exo19.7

Une matrice $A \in \mathcal{M}_n(\mathbb{K})$ est dite inversible si elle est inversible dans l'anneau $(\mathcal{M}_n(\mathbb{K}), +, \times)$, c'est-à-dire s'il existe $B \in \mathcal{M}_n(\mathbb{K})$ vérifiant: $AB = BA = I_n$.

### 3 Éléments inversibles de $\mathcal{M}_{n}(\mathbb{IK})$ : le groupe $\mathcal{GL}_{n}(\mathbb{IK})$

### Notations

- Une matrice $B$ vérifiant la double égalité ci-dessus est unique (comme c'est le cas dans tout anneau). On l'appelle l'inverse de $A$, et on la note $A^{-1}$.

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

- en multipliant à droite par $A^{-1}$, une relation de la forme $BA = CA$ donne $B = C$.

Proposition 18

Si $A$ et $B$ sont deux matrices inversibles de $(\mathcal{M}_n(\mathbb{IK}), +, \times)$, alors $AB$ est inversible et :

$$
(A B)^{-1} = B^{-1} A^{-1}.
$$

Démonstration. C'est un cas particulier de ce que l'on a vu sur les anneaux.

Conséquence Pour $A \in \mathcal{GL}_n(\mathbb{IK})$ et $k \in \mathbb{N}$, $A^k$ est inversible et $(A^k)^{-1} = (A^{-1})^k$.

<!-- p. 20 -->
### Chapitre 19. Calcul matriciel

Attention Pour $n \geqslant 2$, le groupe $(\mathcal{GL}_n(\mathbb{IK}), \times)$ n'est pas commutatif. Par exemple, dans $\mathcal{M}_2(\mathbb{IK})$, les matrices $A$ et $B$ de l'exemple précédent sont inversibles mais ne commutent pas, car :

$$
A B = \left( \begin{array}{cc} 2 & 2 \\ 0 & 1 \end{array} \right) \qquad \text { et } \qquad B A = \left( \begin{array}{cc} 2 & 1 \\ 0 & 1 \end{array} \right).
$$

Proposition 19

Si $A \in \mathcal{GL}_n(\mathbb{K})$, alors $A^T \in \mathcal{GL}_n(\mathbb{K})$ et l'on a $\left(A^T\right)^{-1} = \left(A^{-1}\right)^T$.

Démonstration. Les relations suivantes prouvent que $A^T$ est inversible, d'inverse $(A^{-1})^T$

$$
\left(A^{-1}\right)^{T} A^{T} = \left(A A^{-1}\right)^{T} = I_{n}^{T} = I_{n} \quad \text {et} \quad A^{T} \left(A^{-1}\right)^{T} = \left(A^{-1} A\right)^{T} = I_{n}^{T} = I_{n}.
$$

### Opérations élémentaires et inversibilité

Proposition 20

## L4 p. 20, lignes 975-1011
Corollaire 21

Les opérations élémentaires préservent l'inversibilité.

Démonstration. Effectuer une opération élémentaire revient à multiplier, par la gauche ou par la droite, par une matrice d'opération élémentaire (cf. proposition 9 de la page 710 et la proposition 10). On en déduit le résultat, car toute matrice d'opération élémentaire est inversible, et qu'un produit de matrices inversibles est inversible.

<!-- p. 21 -->
### Calcul de l'inverse d'une matrice par résolution du système AX = Y.

Proposition 22

Étant donné $A \in \mathcal{M}_n(\mathbb{K})$, les deux assertions suivantes sont équivalentes :

(i) $A \in \mathcal{GL}_n(\mathbb{K})$;

(ii) pour tout $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système linéaire $AX = Y$ possède une unique solution.

L'unique solution du système linéaire $AX = Y$ est alors $A^{-1}Y$.

Démonstration page 729

Terminologie Un système linéaire carré de la forme AX = Y est dit de Cramer si la matrice A est inversible.

Remarque En conséquence de la proposition précédente, si une ma-trice $A \in \mathcal{M}_{n}(\mathbb{K})$ est inversible, alors le système homogène AX = 0 possède comme unique solution la solution nulle.

Point méthode Pour prouver qu'une matrice carrée A n'est pas inversible, on peut chercher à montrer que le système homogène associé AX = 0 possède une solution non nulle, ce qui revient à obtenir 0 comme combinaison linéaire non nulle des colonnes de A.

Ex. 22. Montrons que la matrice $A = \left( \begin{array}{ccc} 1 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{array} \right)$ n'est pas inversible. Pour cela, constatons que les première et troisième colonnes de $A$ sont égales. Donc, en notant $C = \left( \begin{array}{c} 1 \\ 0 \\ -1 \end{array} \right)$, on a $AC = 0$. Comme $C \neq 0$, cela prouve la non-inversibilité de $A$.

<table><tr><td colspan="2">Lemme 23</td></tr><tr><td>Soit  $(A_1, A_2) \in \mathcal{M}_n(\mathbb{K})^2$ . Si pour tout  $X \in \mathcal{M}_{n,1}(\mathbb{K})$ , on a  $A_1X = A_2X$ ,alors  $A_1 = A_2$ .</td><td>Démonstration page 729</td></tr></table>

De ce qui précède on déduit une méthode pour prouver l'inversibilité d'une ma-trice $A \in \mathcal{M}_{n}(\mathbb{I}\mathsf{K})$ et calculer $A^{-1}$ :

Point méthode Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Supposons que, pour tout $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système AX = Y possède une unique solution. Alors :

- on en déduit que $A$ est inversible, d'après la proposition 22;

## L4 p. 29, lignes 1293-1335
\* si j > k, alors $b_{j,k} = 0$ car B est triangulaire supérieure;

\* si $j \leqslant k$, alors $j < i$ (puisque $k < i$ ) et donc $a_{i,j} = 0$ car $A$ est triangulaire supérieure. Donc tous les termes intervenant dans la somme de la relation (\*) sont nuls, et l'on en déduit que $[AB]_{i,k}$ est nul. Par suite, $AB$ est une matrice triangulaire supérieure.

On peut de plus remarquer que, pour tout $i \in [1, n] : [AB]_{i,i} = a_{i,i} b_{i,i}$.

- Si $(A, B) \in \mathcal{T}_n^-(\mathbb{K})^2$, alors la relation $AB = ((AB)^T)^T = (B^TA^T)^T$ donne, d'après le point précédent, que $AB$ est la transposée d'une matrice triangulaire supérieure, donc est triangulaire inférieure.

### Proposition 22

- $(i) \Rightarrow (ii)$. Supposons $A \in \mathcal{GL}_{n}(\mathbb{K})$. Soit $(X,Y) \in \mathcal{M}_{n,1}(\mathbb{K})^{2}$.

\* Supposons $AX = Y$. En multipliant à gauche par $A^{-1}$, on a déjà $A^{-1}(AX) = A^{-1}Y$. D'autre part, par associativité, $A^{-1}(AX) = (A^{-1}A)X = (I_n)X = X$. On en déduit que $X = A^{-1}Y$. D'où l'unicité.

\* Réciproquement, si $X = A^{-1}Y$, alors, en multipliant à gauche par $A$, on a $AX = Y$. D'où l'existence.

- $(ii) \Rightarrow (i)$. Supposons que, pour tout $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système linéaire $AX = Y$ possède une unique solution.

\* Pour $i \in [1, n]$, notons $E_i$ la $i$ -ème colonne de la matrice $I_n$. Par hypothèse, pour tout $i \in [1, n]$, il existe $X_i \in \mathcal{M}_{n,1}(\mathbb{K})$ telle que $AX_i = E_i$. Alors, en notant $B$ la matrice carrée de taille $n$ dont les colonnes sont $X_1, \ldots, X_n$, on constate (cf. proposition 6 de la page 708) que $AB = I_n$.

\* Prouvons alors que $BA = I_n$, ce qui offrira l'inversibilité de $A$ (et donnera $A^{-1} = B$ ).

\* En multipliant à droite par $A$ dans la relation $AB = I_n$, il vient $(AB)A = I_nA$, ce qui s'écrit aussi (à gauche, par associativité, et à droite, car $I_nA = A = AI_n$ ):

$$
A (B A) = A I_{n} \quad \text { ou encore } \quad A (B A - I_{n}) = 0_{\mathcal {M}_{n} (\mathbb {K})}.
$$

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

## L5 p. 18, lignes 885-1003
- Réciproquement, il est immédiat de vérifier que le couple de matrices $(S, A)$ défini précédemment convient : $S$ est symétrique, $A$ est antisymétrique, et leur somme vaut $M$.

<!-- p. 19 -->
### 3 Éléments inversibles de $\mathcal{M}_{n}(\mathsf{IK})$

Définition 16

Une matrice $A \in \mathcal{M}_n(\mathbb{K})$ est dite invertible s'il existe $B \in \mathcal{M}_n(\mathbb{K})$ vérifiant :

$$
A B = B A = I_{n}.
$$

Proposition 17

Exo 19.7

Une matrice B vérifiant la double égalité de la définition précédente est unique. On l'appelle inverse de A, et on la note $A^{-1}$.

Démonstration. Supposons que B et C vérifient $AB = BA = I_{n}$ et $AC = CA = I_{n}$. Alors, par associativité du produit matriciel, on a :

$$
B = B I_{n} = B (A C) = (B A) C = I_{n} C = C.
$$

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

Remarque Dans certains calculs, on peut « simplifier » par une matrice inversible en multipliant, à gauche ou à droite, par sa matrice inverse. Ainsi, si $A$ est une matrice inversible, alors :

- en multipliant à gauche par $A^{-1}$, une relation de la forme $AB = AC$ donne $B = C$ ;

- en multipliant à droite par $A^{-1}$, une relation de la forme $BA = CA$ donne $B = C$.

<!-- p. 20 -->
### Chapitre 19. Calcul matriciel et systèmes linéaires

Proposition 18

$$
A \in \mathcal {M}_{n} (\mathbb {K})
$$

$$
A^{-1}
$$

Si $A\in\mathcal{M}_n(\mathbb{K})$ est inversible, alors $A^{-1}$ est inversible et

$$
(A^{-1})^{-1} = A
$$

Démonstration. Immédiat car par définition, si A est inversible, on a :

$$
A A^{-1} = A^{-1} A = I_{n}.
$$

Proposition 19

Si $A$ et $B$ sont deux matrices inversibles de $\mathcal{M}_n(\mathbb{K})$, alors $AB$ est inversible et :

$$
(A B)^{-1} = B^{-1} A^{-1}.
$$

.Démonstration page 691\_

Conséquence Pour $A \in \mathcal{GL}_n(\mathbb{IK})$ et $k \in \mathbb{N}$, $A^k$ est inversible et $(A^k)^{-1} = (A^{-1})^k$. La matrice $(A^{-1})^k$ est notée $A^{-k}$. Les propriétés calculatoires vues à la page 677 s'étendent alors pour tout couple d'entiers relatifs :

$$
\forall (p, q) \in \mathbb {Z}^{2} A^{p} A^{q} = A^{p + q} \text {et} (A^{p})^{q} = A^{p q}.
$$

Proposition 20

Si $A \in \mathcal{GL}_n(\mathbb{K})$, alors $A^T \in \mathcal{GL}_n(\mathbb{K})$ et l'on a $\left(A^T\right)^{-1} = \left(A^{-1}\right)^T$.

Démonstration. Les relations suivantes prouvent que $A^{T}$ est inversible, d'inverse $\left(A^{-1}\right)^{T}$ :

$$
\left(A^{-1}\right)^{T} A^{T} = \left(A A^{-1}\right)^{T} = I_{n}^{T} = I_{n} \quad \text {et} \quad A^{T} \left(A^{-1}\right)^{T} = \left(A^{-1} A\right)^{T} = I_{n}^{T} = I_{n}.
$$

### Opérations élémentaires et inversibilité

Proposition 21

## L5 p. 20, lignes 1023-1057
Corollaire 22

Les opérations élémentaires préservent l'inversibilité.

Démonstration. Effectuer une opération élémentaire revient à multiplier, par la gauche ou par la droite, par une matrice d'opération élémentaire (cf. proposition 9 de la page 672 et proposition 10). On en déduit le résultat, car toute matrice d'opération élémentaire est inversible, et qu'un produit de matrices inversibles est inversible.

<!-- p. 21 -->
### Calcul de l'inverse d'une matrice par résolution du système AX = Y

Étant donné  $A \in \mathcal{M}_{n}(\mathbb{K})$, les deux assertions suivantes sont équivalentes :

(i)  $A \in \mathcal{GL}_{n}(\mathbb{K})$ ;

(ii) pour tout  $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système linéaire AX = Y possède une unique solution.

L'unique solution du système linéaire AX = Y est alors  $A^{-1}Y$.

Démonstration page 691

Terminologie Un système linéaire carré de la forme AX = Y est dit de Cramer si la matrice A est inversible.

Remarque En conséquence de la proposition précédente, si une matrice $A \in \mathcal{M}_{n}(\mathbb{IK})$ est inversible, alors le système homogène AX = 0 possède comme unique solution la solution nulle.

Point méthode Pour prouver qu'une matrice carrée A n'est pas inversible, on peut chercher à montrer que le système homogène associé AX = 0 possède une solution non nulle, ce qui revient à obtenir 0 comme combinaison linéaire non nulle des colonnes de A.

Ex. 25. Montrons que la matrice $A = \left( \begin{array}{ccc}1 & 1 & 1\\ 1 & 0 & 1\\ 1 & 1 & 1 \end{array} \right)$ n'est pas inversible. Pour cela, constatons que les première et troisième colonnes de $A$ sont égales. Donc, en notant $C = \left( \begin{array}{c}1\\ 0\\ -1 \end{array} \right)$, on a $AC = 0$. Comme $C \neq 0$, cela prouve la non-inversibilité de $A$.

De ce qui précède, on déduit une méthode pour prouver l'inversibilité d'une ma-trice $A \in \mathcal{M}_{n}(\mathbb{I}\mathsf{K})$ et calculer $A^{-1}$ :

Point méthode Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Supposons que, pour tout $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système $AX = Y$ possède une unique solution. Alors :

- on en déduit que $A$ est inversible, d'après la proposition 23;

## L5 p. 28, lignes 1337-1392
\* si $j \leqslant k$, alors $j < i$ (puisque $k < i$ ) et donc $a_{i,j} = 0$ car $A$ est triangulaire supérieure. Donc tous les termes intervenant dans la somme de la relation (\*) sont nuls, et l'on en déduit que $[AB]_{i,k}$ est nul. Par suite, $AB$ est une matrice triangulaire supérieure.

On peut de plus remarquer que, pour tout $i \in [1, n]: [AB]_{i,i} = a_{i,i} b_{i,i}$.

- Si $(A, B) \in \mathcal{T}_n^-(\mathbb{IK})^2$, alors la relation $AB = ((AB)^T)^T = (B^TA^T)^T$ donne, d'après le point précédent, que $AB$ est la transposée d'une matrice triangulaire supérieure, donc est triangulaire inférieure.

<!-- p. 29 -->
Proposition 19 Soit A et B deux matrices inversibles de $\mathcal{M}_{n}(\mathbb{K})$. On a :

$$
(A B) (B^{-1} A^{-1}) = A (B B^{-1}) A^{-1} = A I_{n} A^{-1} = A A^{-1} = I_{n}
$$

et

$$
(B^{-1} A^{-1}) (A B) = B^{-1} (A^{-1} A) B = B^{-1} I_{n} B = B^{-1} B = I_{n},
$$

donc la matrice AB est inversible et $(AB)^{-1}=B^{-1}A^{-1}$.

### Proposition 23

- $(i) \Rightarrow (ii)$. Supposons $A \in \mathcal{GL}_{n}(\mathbb{K})$. Soit $(X,Y) \in \mathcal{M}_{n,1}(\mathbb{K})^{2}$.

\* Supposons $AX = Y$. En multipliant à gauche par $A^{-1}$, on a déjà $A^{-1}(AX) = A^{-1}Y$. D'autre part, par associativité, $A^{-1}(AX) = (A^{-1}A)X = (I_n)X = X$. On en déduit que $X = A^{-1}Y$. D'où l'unicité.

\* Réciproquement, si $X = A^{-1}Y$, alors, en multipliant à gauche par $A$, on a $AX = Y$. D'où l'existence.

- $(ii) \Rightarrow (i)$. Supposons que, pour tout $Y \in \mathcal{M}_{n,1}(\mathbb{K})$, le système linéaire $AX = Y$ possède une unique solution.

\* Pour $i \in [1, n]$, notons $E_i$ la $i$ -ème colonne de la matrice $I_n$. Par hypothèse, pour tout $i \in [1, n]$, il existe $X_i \in \mathcal{M}_{n,1}(\mathbb{K})$ telle que $AX_i = E_i$. Alors, en notant $B$ la matrice carrée de taille $n$ dont les colonnes sont $X_1, \ldots, X_n$, on constate (cf. proposition 6 de la page 670) que $AB = I_n$.

\* Prouvons alors que $BA = I_{n}$, ce qui offrira l'inversibilité de A (et donnera $A^{-1} = B$ ).
\* En multipliant à droite par A dans la relation $AB = I_{n}$, il vient $(AB)A = I_{n}A$, ce qui s'écrit aussi (à gauche, par associativité, et à droite, car $I_{n}A = A = AI_{n}$ ):

$$
A (B A) = A I_{n} \quad \text { ou encore } \quad A (B A - I_{n}) = 0_{\mathcal {M}_{n} (\mathbb {K})}.
$$

Chaque colonne de la matrice $BA - I_{n}$ est alors solution du système linéaire :

$$
A X = 0_{\mathcal {M}_{n, 1} (\mathbb {K})}.
$$

La colonne nulle étant également solution de ce système linéaire homogène, on en déduit, par unicité de la solution (ce qui est vrai par hypothèse), que les colonnes de $BA - I_{n}$ sont toutes nulles. On a donc $BA = I_{n}$.

### Lemme 24

- Supposons $a_{1,1}$ nul. Alors, pour tout $B \in \mathcal{M}_n(\mathbb{K})$, la première colonne de la matrice $BA$ est nulle. Cela contredit en particulier la relation $A^{-1}A = I_n$. Donc $a_{1,1}$ est non nul.

- Montrons maintenant l'inversibilité de $\tilde{A}$, en utilisant la proposition 23 de la page 683.

Soit $\tilde{Y} = \left( \begin{array}{c}y_{2}\\ \vdots \\ y_{n} \end{array} \right)\in \mathcal{M}_{n - 1,1}(\mathbb{IK})$. Montrons que le système linéaire $(\tilde{\mathcal{S}}) : \tilde{A} X = \tilde{Y}$

## L7 p. 3, lignes 129-216
$$

Géométriquement : nous avons trouvé une équation paramétrique de la droite définie par l'intersection de deux plans.

Du point de vue du nombre de solutions, nous constatons qu'il n'y a que deux possibilités, à savoir aucune solution ou une infinité de solutions. Mais les deux derniers cas ci-dessus sont néanmoins très différents géométriquement et il semblerait que dans le second cas (plans confondus), l'infinité de solutions soit plus grande que dans le troisième cas. Les chapitres suivants nous permettront de rendre rigoureuse cette impression.

Si on considère trois plans dans l'espace, une autre possibilité apparaît : il se peut que les trois plans s'intersectent en un seul point.

### 1.4. Résolution par la méthode de Cramer

On note $\left|\begin{matrix}a & b \\ c & d\end{matrix}\right|=ad-bc$ le déterminant. On considère le cas d'un système de 2 équations à 2 inconnues :

$$
\left\{ \begin{array}{r c l} a x + b y & = & e \\ c x + d y & = & f \end{array} \right.
$$

Si $ad - bc \neq 0$, on trouve une unique solution dont les coordonnées $(x, y)$ sont :

$$
x = \frac {\left| \begin{array}{cc} e & b \\ f & d \end{array} \right|}{\left| \begin{array}{cc} a & b \\ c & d \end{array} \right|} \qquad y = \frac {\left| \begin{array}{cc} a & e \\ c & f \end{array} \right|}{\left| \begin{array}{cc} a & b \\ c & d \end{array} \right|}
$$

Notez que le dénominateur égale le déterminant pour les deux coordonnées et est donc non nul. Pour le numérateur de la première coordonnée x, on remplace la première colonne par le second membre ; pour la seconde coordonnée y, on remplace la seconde colonne par le second membre.

### Exemple 2.

Résolvons le système $\left\{\begin{array}{ll}tx-2y&=1\\3x+ty&=1\end{array}\right.$ suivant la valeur du paramètre $t\in R$.

Le déterminant associé au système est $\left|\begin{matrix}t & -2 \\ 3 & t\end{matrix}\right| = t^{2} + 6$ et ne s'annule jamais. Il existe donc une unique solution $(x, y)$ et elle vérifie :

$$
x = \frac {\left| \begin{array}{cc} 1 & -2 \\ 1 & t \end{array} \right|}{t^{2} + 6} = \frac {t + 2}{t^{2} + 6}, \qquad y = \frac {\left| \begin{array}{cc} t & 1 \\ 3 & 1 \end{array} \right|}{t^{2} + 6} = \frac {t - 3}{t^{2} + 6}.
$$

Pour chaque $t$, l'ensemble des solutions est $\mathcal{S} = \left\{\left(\frac{t + 2}{t^2 + 6}, \frac{t - 3}{t^2 + 6}\right)\right\}$.

### 1.5. Résolution par inversion de matrice

En termes matriciels, le système linéaire

$$
\left\{ \begin{array}{r c l} a x + b y & = & e \\ c x + d y & = & f \end{array} \right.
$$

<!-- p. 4 -->
est équivalent à

$$
A X = Y \quad \text { où } \quad A = \left( \begin{array}{cc} a & b \\ c & d \end{array} \right), \quad X = \binom{x}{y}, \quad Y = \binom{e}{f}.
$$

Si le déterminant de la matrice A est non nul, c'est-à-dire si $ad - bc \neq 0$, alors la matrice A est inversible et

$$
A^{-1} = \frac {1}{a d - b c} \left( \begin{array}{cc} d & -b \\ -c & a \end{array} \right)
$$

et l'unique solution $X = \begin{pmatrix} x \\ y \end{pmatrix}$ du système est donnée par

$$
X = A^{-1} Y.
$$

### Exemple 3.

Résolvons le système $\left\{\begin{array}{rccc}x+y & = & 1 \\ x+t^{2}y & = & t\end{array}\right.$ suivant la valeur du paramètre $t\in R$.

Le déterminant du système est $\left|\begin{matrix}1 & 1 \\ 1 & t^{2}\end{matrix}\right| = t^{2} - 1$.

Premier cas. $t \neq +1$ et $t \neq -1$. Alors $t^2 - 1 \neq 0$. La matrice $A = \begin{pmatrix} 1 & 1 \\ 1 & t^2 \end{pmatrix}$ est inversible d'inverse $A^{-1} = \frac{1}{t^2 - 1} \begin{pmatrix} t^2 & -1 \\ -1 & 1 \end{pmatrix}$. Et la solution $X = \begin{pmatrix} x \\ y \end{pmatrix}$ est

$$
X = A^{-1} Y = \frac {1}{t^{2} - 1} \left( \begin{array}{cc} t^{2} & -1 \\ -1 & 1 \end{array} \right) \binom{1}{t} = \frac {1}{t^{2} - 1} \binom{t^{2} - t}{t - 1} = \binom{\frac {t}{t + 1}}{\frac {1}{t + 1}}.
$$

Pour chaque $t \neq \pm 1$, l'ensemble des solutions est $\mathcal{S} = \left\{\left(\frac{t}{t + 1}, \frac{1}{t + 1}\right)\right\}$.

Deuxième cas. $t = +1$. Le système s'écrit alors: $\left\{ \begin{array}{ccc} x + y & = & 1 \\ x + y & = & 1 \end{array} \right.$ et les deux équations sont identiques. Il y a une infinité de solutions: $\mathcal{S} = \{(x, 1 - x) \mid x \in \mathbb{R}\}$.

Troisième cas. t = -1. Le système s'écrit alors : $\left\{\begin{array}{ccc}x+y & = & 1 \\ x+y & = & -1\end{array}\right.$, les deux équations sont clairement incompatibles et donc S = ∅.

### Mini-exercices.

1. Tracer les droites d'équations $\left\{\begin{array}{rccc}x-2y & = & -1 \\ -x+3y & = & 3\end{array}\right.$ et résoudre le système linéaire de trois façons différentes :

substitution, méthode de Cramer, inverse d'une matrice. Idem avec $\left\{\begin{array}{rccc}2x-y & = & 4 \\ 3x+3y & = & -5\end{array}\right.$.

2. Résoudre suivant la valeur du paramètre $t \in R : \left\{\begin{array}{rcl}4x-3y & = & t \\ 2x-y & = & t^{2}\end{array}\right.$.
