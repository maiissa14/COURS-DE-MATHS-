# Dossier de la partie II

## Plan

I. Déterminant d'une matrice carrée
II. Propriétés du déterminant
  A. Règles sur les colonnes
    1. Déterminants nuls
    2. Opérations élémentaires sur les colonnes
    3. Multiplication par un scalaire
    4. Matrices triangulaires
    5. Matrices élémentaires
  B. Produit, inverse et similitude
    1. Déterminant d'un produit
    2. Matrices inversibles
    3. Matrices semblables
  C. Transposée et règles sur les lignes
    1. Déterminant de la transposée
    2. Règles sur les lignes
III. Calcul et applications des déterminants
IV. Familles de vecteurs et endomorphismes
V. Groupe symétrique
VI. Formes multilinéaires alternées et déterminant

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base | $\mathbb{K}$ ($\mathbb{R}$ ou $\mathbb{C}$) | K |
| global | déterminant d'une matrice | $\det(A)$ ou tableau entre barres | Det A, detA |
| global | coefficients d'une matrice | $A=(a_{i,j})_{1\leqslant i,j\leqslant n}$ | a_{ij} |
| global | colonnes d'une matrice | $C_1,\ldots,C_n$ et $A=(C_1 \mid \cdots \mid C_n)$ | [C_1, …, C_n], A_1, …, A_n |
| global | lignes d'une matrice | $L_1,\ldots,L_n$ | aucune |
| global | opération élémentaire | $C_j\leftarrow C_j+\lambda C_k$, $C_i\leftrightarrow C_j$ | aucune |
| global | transposée | $A^{\top}$ | ᵗA, A^T |
| global | ensemble des matrices | $\mathcal{M}_n(\mathbb{K})$ | M_n(K) |
| global | matrices inversibles | $\mathrm{GL}_n(\mathbb{K})$ | 𝒢ℒ_n(K) |
| global | intervalle d'entiers | $[\![1,n]\!]$ | [1, n], {1, …, n} |
| global | base | $\mathcal{B}$, $\mathcal{B}'$ | B, B' |
| global | déterminant dans une base | $\det_{\mathcal{B}}(u_1,\ldots,u_n)$ | Det_B, det₃ |
| global | matrice d'une famille ou d'un endomorphisme | $\mathrm{Mat}_{\mathcal{B}}$ | M_B, H_at |
| II | matrices d'opérations élémentaires | $E_1,\ldots,E_r$ | E_N |
| II | application linéaire et antisymétrique du lemme | $\varphi$ | aucune |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | toutes | Écrire le déterminant $\det(A)$ ; garder les barres pour les tableaux. |
| D2 | toutes | R8 | Définition retenue : linéaire par rapport à chaque colonne, antisymétrique, valeur 1 en $I_n$ (programme). La version alternée est équivalente par R10. |
| D7 | II | R61 | Dans L4, on ajoute à $C_j$ la colonne $C_1$ multipliée par $-a_{1,j}$. La preuve n'utilise pas que les coefficients diagonaux sont non nuls. |
| D8 | II | R66,R65 | Première preuve : le lemme de L2. La preuve par les matrices élémentaires suit, puis celles de la partie VI. |
| D9 | II | R75 | Énoncé en partie II avec vérification directe ; la formule par la comatrice est signalée en III.C.1. |
| D10 | II | R82,R84 | Les règles sur les lignes ne sont utilisées qu'après la transposée. |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l38-100 | K est un corps (R ou C), matrices de M_n(K) |
| L1:l101-142 | E est un K-espace vectoriel de dimension finie n, B une base de E |
| L2:l1-331 | K = R ou C, n entier naturel non nul ; n au moins 2 dans le théorème 1 |
| L2:l333-449,l718-776 | n est supérieur ou égal à 2 |
| L3:l47-399 | matrices carrées de M_n(K), n entier non nul |
| L4:l13-1066 | K est un corps commutatif, en pratique R ou C |
| L5:l403-442 | B_n est la base canonique de K^n |
| L5:l489-544 | A dans M_n(K), colonnes C_1 à C_n, B_n base canonique de K^n |
| L6:l96-351 | E est un K-espace vectoriel de dimension finie n non nulle |
| L7:l20-226 | K = R ou C, n supérieur ou égal à 2 |
| L8:l4-96 | K = R ou C, n supérieur ou égal à 2 |
| L9:l756-928 | n non nul, E de dimension n, K = R ou C |
| L9:l982-1095,l1613-1678 | n est supérieur ou égal à 2 |

## Énoncés des autres parties (pour les renvois)

R8 Existence et unicité du déterminant
R10 Nul si deux colonnes égales équivaut à antisymétrique (linéa
R12 Linéarité par rapport à une colonne, écrite avec les colonne
R16 Déterminants de la matrice nulle et de l'identité
R17 Déterminant d'une matrice diagonale, cas de lambda I_n
R19 Existence du déterminant par une formule de récurrence
R21 Existence et unicité écrites en taille 2
R22 Formule du déterminant de taille 2
R25 Existence et unicité écrites en taille 3
R26 Formule du déterminant de taille 3
R32 Bilinéarité, antisymétrie et bases du plan
R33 Expression dans une base orthonormée directe du plan
R34 Aire algébrique du parallélogramme, lien avec les bases
R35 L'aire du parallélogramme est la valeur absolue du détermina
R39 Trilinéarité, antisymétrie et bases de l'espace
R40 Expression dans une base orthonormée directe de l'espace
R41 Volume algébrique du parallélépipède, lien avec les bases
R46 Caractérisation géométrique des bases
R47 Caractère alterné, antisymétrie et multilinéarité géométriqu
R48 Signe du déterminant et bases directes
R90 Dernière ligne nulle sauf le coefficient diagonal
R91 Dernière colonne nulle sauf le coefficient diagonal
R93 Développement suivant une ligne ou une colonne
R104 Déterminant triangulaire par blocs
R132 Valeur du déterminant de Vandermonde
R133 Inversibilité de la matrice de Vandermonde
R138 Produit d'une matrice et de la transposée de sa comatrice
R139 Inverse par la comatrice
R142 Règle de Cramer
R148 Famille libre de p vecteurs et mineur d'ordre p
R149 Rang et ordre maximal d'un mineur non nul
R151 Rang de la transposée
R157 Linéarité, antisymétrie, ajout d'une combinaison des autres
R158 Caractérisation des bases
R159 Famille liée et déterminant nul
R160 Bases de K^n
R166 Formule de changement de base
R167 Déterminants mutuels de deux bases inverses l'un de l'autre
R171 Le déterminant de la matrice de f ne dépend pas de la base
R174 Déterminant de f et images des vecteurs de base
R175 Endomorphisme canoniquement associé à une matrice
R180 Effet d'un endomorphisme sur le déterminant d'une famille
R182 Déterminant d'une composée et de lambda f
R186 Caractérisation des automorphismes, déterminant de la récipr
R189 Synthèse des équivalences
R194 Polynôme caractéristique d'une matrice carrée
R197 Polynôme caractéristique d'un endomorphisme
R204 Deux cycles à supports disjoints commutent
R206 Relation d'équivalence associée à une permutation
R207 Orbites d'une permutation
R209 Décomposition en cycles à supports disjoints
R212 Un cycle est un produit de transpositions
R213 Toute permutation est un produit de transpositions
R217 Signature
R220 Signature d'un produit de p transpositions
R221 Signature d'un cycle
R222 Signature d'un produit de cycles
R232 Expression d'une forme bilinéaire dans une base
R234 Expression d'une forme p-linéaire dans une base
R237 Une forme alternée est antisymétrique
R239 Une forme alternée est nulle sur une famille liée
R240 Ajout à un vecteur d'une combinaison des autres
R242 Effet d'une permutation sur une forme alternée
R243 Expression d'une forme n-linéaire alternée en dimension n
R244 Unique forme n-linéaire alternée valant 1 sur une base
R245 Toute forme n-linéaire alternée est multiple du déterminant
R247 Tailles 2 et 3 par la somme sur les permutations
R248 Effet d'une permutation des vecteurs sur le déterminant
R250 Lien entre déterminant de matrice et de famille
R254 Le déterminant est alterné par rapport aux lignes

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R49 | Deux colonnes égales : déterminant nul | propriété + preuve | L2:l92,L3:l128-144,L7:l126,L8:l26 | II.A.1 | mixte |
| R50 | Colonne nulle : déterminant nul | propriété + preuve | L2:l90,L7:l126 | II.A.1 | garder L2 |
| R51 | Colonne combinaison linéaire des autres : déterminant nul | corollaire + preuve | L2:l100,L3:l150-158,L4:l262-264 | II.A.1 | mixte |
| R52 | Trois déterminants nuls sans calcul | exemple | L2:l102-114,L9:l957-967 | II.A.1 | mixte |
| R53 | Ajouter à une colonne une combinaison linéaire des autres | théorème + preuve | L1:l208-222,L2:l94-98,L3:l184-196,L3:l211-225,L4:l221-235,L4:l238-258,L5:l489-499,L6:l226-232,L7:l133-141,L8:l34-36 | II.A.2 | mixte |
| R54 | Multiplier une colonne par lambda | théorème + preuve | L1:l234-240,L3:l199-209,L3:l211-225,L4:l221-235,L4:l238-258,L5:l489-499,L6:l226-232,L7:l133-141 | II.A.2 | mixte |
| R55 | Échanger deux colonnes | théorème + preuve | L1:l228-232,L3:l199-209,L3:l211-225,L4:l221-235,L4:l238-258,L5:l489-499,L6:l226-232,L7:l133-141 | II.A.2 | mixte |
| R56 | Opérations qui changent le déterminant, exemples de facteurs cachés | mise en garde | L1:l261-263,L6:l226-232 | II.A.2 | mixte |
| R57 | On ne multiplie presque jamais une colonne par lambda | remarque | L3:l229 | II.A.2 | garder L3 |
| R58 | Matrices équivalentes par colonnes : nullité simultanée | propriété + preuve | L3:l260-268 | II.A.2 | garder L3 |
| R59 | Déterminant de lambda A | proposition + preuve | L1:l62,L1:l242-248,L2:l200-204,L3:l160-178,L5:l379-383,L5:l403-405,L6:l155-159,L7:l120-124,L8:l28-32,L9:l849-853,L9:l949 | II.A.3 | mixte |
| R60 | Le déterminant n'est pas linéaire, pas de formule pour A + B | mise en garde | L1:l66,L5:l401 | II.A.3 | mixte ; à compléter : contre-exemple |
| R61 | Déterminant d'une matrice triangulaire | théorème + preuve | L1:l91-99,L2:l361-367,L3:l237-249,L4:l268-278,L4:l287-317,L5:l452,L6:l174-178,L7:l143-145,L8:l38-40,L9:l998-1004 | II.A.4 | garder L4 |
| R62 | Matrices élémentaires des opérations sur les colonnes | définition | L4:l421-435 | II.A.5 | garder L4 |
| R63 | Déterminants des matrices élémentaires, produit par une matrice élémentaire | proposition + preuve | L4:l437-458 | II.A.5 | garder L4 |
| R64 | Déterminant d'une matrice de transvection | exemple | L2:l116-118 | II.A.5 | garder L2 |
| R65 | Une application linéaire et antisymétrique est proportionnelle au déterminant | lemme + preuve | L2:l641-659 | II.B.1 | garder L2 ; HP PT/PTSI |
| R66 | Déterminant d'un produit | théorème + preuve | L1:l60,L2:l206-209,L2:l661-689,L3:l298-304,L4:l488-492,L5:l385,L6:l161,L7:l131,L8:l51-61,L9:l855 | II.B.1 | garder L2 ; démonstration HP PT/PTSI |
| R67 | Déterminant d'un produit par les matrices élémentaires | preuve | L4:l494-539 | II.B.1 | autre preuve de R66 ; démonstration HP PT/PTSI |
| R68 | det(AB) = det(BA) | remarque | L2:l211-217,L3:l298-304 | II.B.1 | garder L2 |
| R69 | Déterminant d'une puissance entière naturelle | propriété | L2:l219-225,L7:l131 | II.B.1 | mixte |
| R70 | Inversibilité et déterminant de l'inverse | théorème + preuve | L1:l142,L2:l229-243,L3:l272-278,L3:l306-322,L4:l545-559,L5:l387-389,L5:l434,L6:l163,L7:l167-169,L8:l43-49,L8:l63-67,L9:l863-875 | II.B.2 | mixte |
| R71 | Inversibilité par une matrice échelonnée | preuve | L3:l280-288 | II.B.2 | autre preuve de R70 |
| R72 | Déterminant nul équivaut à colonnes liées | corollaire | L7:l171 | II.B.2 | garder L7 ; à compléter : preuve |
| R73 | La caractérisation ne donne pas l'inverse | mise en garde | L3:l290 | II.B.2 | garder L3 |
| R74 | Puissances relatives d'une matrice inversible | propriété | L2:l247-251 | II.B.2 | garder L2 |
| R75 | Inversibilité et inverse d'une matrice de taille 2 | théorème + preuve | L3:l294,L3:l610-618,L5:l626,L6:l313,L7:l73-75,L9:l1175-1183 | II.B.2 | mixte ; à compléter : vérification directe du produit |
| R76 | Morphisme de groupes de GL_n(K) dans K* | remarque | L5:l397,L9:l878-880 | II.B.2 | mixte ; HP PT/PTSI |
| R77 | Identité dont on change la dernière colonne | exemple | L2:l253-257 | II.B.2 | garder L2 |
| R78 | Matrice de taille 3 inversible | exemple | L3:l292,L3:l608 | II.B.2 | garder L3 |
| R79 | Deux matrices semblables ont même déterminant | proposition + preuve | L2:l262-276,L3:l325-340,L4:l563-573,L5:l391,L5:l436,L6:l167,L7:l178-180,L8:l69,L9:l857-861,L9:l1582-1600 | II.B.3 | mixte |
| R80 | Invariance par similitude avec det(MN) = det(NM) | preuve | L2:l280-286,L3:l325-340 | II.B.3 | autre preuve de R79 |
| R81 | Même déterminant n'implique pas semblables | mise en garde | L7:l178-180 | II.B.3 | garder L7 ; à compléter : contre-exemple |
| R82 | Déterminant de la transposée | théorème + preuve | L1:l64,L2:l288-296,L2:l691-716,L3:l342-348,L4:l575-581,L4:l584-598,L5:l393,L6:l165,L7:l182,L8:l71-77,L9:l896-898 | II.C.1 | mixte ; démonstration HP PT/PTSI |
| R83 | Matrice antisymétrique de taille impaire | exemple | L2:l298-306,L9:l969-975 | II.C.1 | mixte |
| R84 | Mêmes règles pour les lignes que pour les colonnes | corollaire | L1:l250,L2:l310-322,L3:l350-358,L4:l602-612,L5:l395,L5:l503-511,L6:l169,L7:l184-194,L8:l79,L8:l170-180,L9:l935-947 | II.C.2 | mixte |
| R85 | Utiliser les règles pour prouver la nullité ou créer des zéros | méthode | L2:l327-331,L9:l951-955 | II.C.2 | mixte |

# Extraits des sources

## L1 p. 3, lignes 52-74
### Définition

Notation: $Si A = \left( \begin{array}{cccc}a_{11} & a_{12} & \dots & a_{1n}\\ a_{21} & a_{22} & \dots & a_{2n}\\ \vdots & \vdots & & \vdots \\ a_{n1} & a_{n2} & \dots & a_{nn} \end{array} \right),$ on note Det $A = \left| \begin{array}{cccc}a_{11} & a_{12} & \dots & a_{1n}\\ a_{21} & a_{22} & \dots & a_{2n}\\ \vdots & \vdots & & \vdots \\ a_{n1} & a_{n2} & \dots & a_{nn} \end{array} \right|$.

Propriétés du déterminant des matrices carrées

Théorème 20.2.— Le déterminant vérifie les propriétés suivantes sur l'espace $\mathcal{M}_{n}(\mathbb{K})$ :

- pour toutes matrices A et B, on a $\operatorname{Det}(A \times B) = \operatorname{Det}(A) \times \operatorname{Det}(B)$

- pour toute matrice $A \in \mathcal{M}_n(\mathbb{K})$ et tout scalaire $\lambda \in \mathbb{K}$, $\operatorname{Det}(\lambda \cdot A) = \lambda^n \cdot \operatorname{Det}(A)$

- pour toute matrice $A \in \mathcal{M}_{n}(\mathbb{K})$, $\operatorname{Det}(^{t}A) = \operatorname{Det}(A)$

Remarque : on n'a aucune formule, en général, pour Det $(A + B)$.

### Développement suivant une ligne ou une colonne

Définition : $A = (a_{ij})_{1 \leqslant i, j \leqslant n} \in \mathcal{M}_n(\mathbb{K})$ une matrice carrée d'ordre $n$. On appelle mineur d'indices $(i_0, j_0)$, le nombre :

$$
\Delta_{i_{0} j_{0}} = (-1)^{i_{0} + j_{0}} \cdot \operatorname{Det} \left(A_{i_{0} j_{0}}\right),
$$

## L1 p. 3, lignes 83-107
$$
\operatorname{Det} (A) = \sum_{i = 1}^{n} a_{i, j_{0}} \Delta_{i, j_{0}}
$$

<!-- p. 4 -->
Proposition 20.4.— Déterminant d'une matrice triangulaire —. Soit $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$ $\mathcal{M}_n(\mathbb{K})$ une matrice triangulaire (supérieure ou inférieure) d'ordre $n$. Alors

$$
\boxed {\operatorname{Det} (A) = a_{1, 1} \times a_{2, 2} \times \dots \times a_{n, n} = \prod_{i = 1}^{n} a_{i, i}}
$$

Ainsi, le déterminant d'une matrice triangulaire est égal au produit des coefficients diagonaux.

### Déterminant d'une famille de n vecteurs, d'un endomorphisme de E

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n$.

Déterminant d'une famille de vecteurs selon une base B

Définition : Soit $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$, $\mathcal{F} = (a_1, \ldots, a_n)$ une famille de $n$ vecteurs. On appelle déterminant de la famille $\mathcal{F}$ selon la base $\mathcal{B}$, le déterminant de la matrice représentative de $\mathcal{F}$ dans la base $\mathcal{B}$. Ce déterminant est noté $\operatorname{Det}_{\mathcal{B}}(\mathcal{F})$. Ainsi, si $\mathsf{M}_{\mathcal{B}}(a_1, \ldots, a_n) = A \in \mathcal{M}_n(\mathbb{K})$, on note $\operatorname{Det}_{\mathcal{B}}(\mathcal{F}) = \operatorname{Det}(A)$.

## L1 p. 5, lignes 134-150
### Applications des déterminants

Théorème 20.6.— Caractérisations à l'aide du déterminant — Soit E un K espace vectoriel, rapporté à une base B, $\mathcal{F} = (a_{1}, \ldots, a_{n})$ une famille de n vecteurs et $f : E \to E$ un endomorphisme de E. Alors

- $\mathcal{F}$ est une base de $E$ ssi $\operatorname{Det}_{\mathcal{B}}(\mathcal{F}) \neq 0$.

- $f$ est un automorphisme ssi $\operatorname{Det}(f) \neq 0$, et dans ce cas, $\operatorname{Det}(f^{-1}) = \operatorname{Det}(f)^{-1}$.

- $A$ est inversible $\operatorname{ssi}\operatorname{Det}(A)\neq 0$, et dans ce cas, $\operatorname{Det}(A^{-1}) = \operatorname{Det}(A)^{-1}$.

<!-- p. 6 -->
## Méthodes

### Calcul pratique de déterminants

Pour calculer le déterminant d'une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$, plusieurs méthodes sont possibles que nous allons détailler ci-après.

## L1 p. 7, lignes 200-271
② Développer par rapport à une ligne ou une colonne comportant un maximum de zéros.

→ On se ramène ainsi à des déterminants avec une ligne et une colonne de moins.

③ Reprendre à l'étape ① jusqu'à se ramener à des déterminants de taille $2 \times 2$.

Mise en œuvre : exercice 20.3, exercice 20.4, exercice 20.5.

### Opérations élémentaires sur les lignes ou les colonnes d'un déterminant

La définition de l'application $A \mapsto \operatorname{Det}(A)$ comme forme $n$ -linéaire alternée sur les colonnes de $A$ conduisent aux règles de calcul suivantes :

### Méthode 20.2.— Comment manipuler les lignes ou colonnes d'un déterminant

Soit $A \in \mathcal{M}_n(\mathbb{K})$, notons $C_1, \ldots, C_n$ ses colonnes et $\operatorname{Det}(A) = \operatorname{Det}(C_1, \ldots, C_n)$.

▶ Lorsqu'on ajoute à $C_{j}$ une combinaison d'autres colonnes, le déterminant est inchangé :

Det

$$
\left(C_{1}, \dots , C_{j} + \sum_{i \neq j} \lambda_{i} \cdot C_{i}, \dots , C_{n}\right) = \operatorname{Det} \left(C_{1}, \dots , C_{j}, \dots , C_{n}\right)
$$

▶ Si $C_{j} = C_{j}^{\prime} + C_{j}^{\prime\prime}$, le déterminant de A est la somme des deux déterminants obtenus :

$\operatorname{Det}\left(C_1, \ldots, C_j' + C_j'', \ldots, C_n\right) = \operatorname{Det}\left(C_1, \ldots, C_j', \ldots, C_n\right) + \operatorname{Det}\left(C_1, \ldots, C_j'', \ldots, C_n\right)$

▶ Lorsqu'on échange deux colonnes $C_{i} \leftrightarrow C_{j}$, le déterminant change de signe :

$$
\operatorname{Det} \left(C_{1}, \dots , C_{i}, \dots , C_{j}, \dots , C_{n}\right) = -\operatorname{Det} \left(C_{1}, \dots , C_{j}, \dots , C_{i}, \dots , C_{n}\right)
$$

▶ Lorsqu'on multiplie une colonne par $\lambda \in K$, Det A est multiplié par $\lambda$.

Det

$$
\left(C_{1}, \dots , \lambda \cdot C_{j}, \dots , C_{n}\right) = \lambda \operatorname{Det} \left(C_{1}, \dots , C_{j}, \dots , C_{n}\right)
$$

▶ Lorsqu'on multiplie toutes les colonnes par $\lambda \in K$, Det A est multiplié par $\lambda^{n}$.

Det

$$
(\lambda \cdot C_{1}, \dots , \lambda \cdot C_{j}, \dots , \lambda \cdot C_{n}) = \lambda^{n} \operatorname{Det} (C_{1}, \dots , C_{j}, \dots , C_{n})
$$

Comme le déterminant d'une matrice carrée est égal à celui de sa transposée, les mêmes règles de calcul ont lieu pour les lignes de A.

Remarque : au moyen d'opérations élémentaires, on peut donc faire apparaître un maximum de zéros sur une colonne $C_{j}$ ou une ligne $L_{i}$ de la matrice $A$. Ces manipulations changent les coefficients de la matrice $A$ mais le déterminant reste identique!

<!-- p. 8 -->
### Calcul d'un déterminant par triangulation

Le déterminant d'une matrice triangulaire (supérieure ou inférieure) est toujours égal au produit de ses coefficients diagonaux.

À l'aide d'opérations élémentaires sur les lignes et les colonnes d'un déterminant, nous pouvons ramener le calcul d'un déterminant à celui d'une matrice triangulaire, à la manière d'un processus Gaussien, en prenant garde toutefois que le déterminant est n-linéaire alterné, par exemple,

- l'opération élémentaire $L_{1} \leftarrow L_{2} - L_{1}$ multilplie le déterminant par $-1$

- l'opération élémentaire $C_3 \leftarrow 2C_3 - C_1 - C_2$ multiplie le déterminant par 2!

Cette méthode est particulièrement utile pour obtenir une expression factorisée du résultat.

$$
\begin{array}{r l r l} \text {Example:} & \Delta = \left| \begin{array}{ccc} 2 & 3 & 5 \\ 1 & 0 & 1 \\ -1 & 2 & 4 \end{array} \right| & = & \left| \begin{array}{ccc} 0 & 3 & 3 \\ 1 & 0 & 1 \\ 0 & 2 & 5 \end{array} \right| \quad L_{1} \leftarrow L_{1} - 2 \cdot L_{2} \\ & = & 3 \left| \begin{array}{ccc} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 2 & 5 \end{array} \right| & \text {Linéarité par rapport à la première ligne} \\ & = & 3 \left| \begin{array}{ccc} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 0 & 0 & 3 \end{array} \right| & L_{3} \leftarrow L_{3} - 2 L_{1} \\ & = & -3 \left| \begin{array}{ccc} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 3 \end{array} \right| & L_{1} \leftrightarrow L_{2} \end{array}
$$

D'où $\Delta = -3 \times 1 \times 1 \times 3 = -9.$

## L2 p. 2, lignes 82-126
<!-- p. 3 -->
### Chapitre 25. Déterminant (option PSI)

Propriétés immédiates Soit $A \in \mathcal{M}_n(\mathbb{K})$.

- Si l'une des colonnes de $A$ est nulle, alors det $A = 0$. C'est une conséquence directe de la linéarité par rapport aux colonnes (l'image du vecteur nul vaut 0).

- Si deux colonnes de $A$ sont égales, alors det $A = 0$. En effet, échanger ces deux colonnes ne modifie pas la matrice; par cette opération élémentaire, le déterminant est à la fois inchangé et transformé en son opposé par la propriété d'antisymétrie; donc det $A = 0$.

- Si $B$ est la matrice obtenue à partir de $A$ en ajoutant à une colonne un multiple d'une autre colonne, alors $\det B = \det A$.

En effet, si B est obtenue par l'opération élémentaire $C_{j} \leftarrow C_{j} + \lambda C_{k}$, avec $k \neq j$, par linéarité de det par rapport à la j-ème colonne, det $B = \det A + \lambda \det M$ où M est la matrice obtenue à partir de A en remplaçant la j-ème colonne par la k-ième; comme deux colonnes de M sont égales, det M = 0.

Plus généralement, si l'on ajoute à une colonne de $A$ une combinaison linéaire des autres colonnes, le déterminant est inchangé.

- Si une colonne de $A$ est combinaison linéaire des autres colonnes, alors det $A = 0$. En effet, en retranchant à cette colonne une « bonne » combinaison des autres colonnes, on fait apparaître une colonne nulle et l'on ne change pas le déterminant.

Ex. 5. Sans les calculer explicitement, justifions que les déterminants suivants sont nuls :

$$
\left| \begin{array}{ccc} 2 & 1 & 2 \\ 1 & 3 & 1 \\ 0 & 0 & 0 \end{array} \right|, \quad \left| \begin{array}{ccc} 1 & 2 & 3 \\ 1 & 2 & 4 \\ 1 & 2 & 5 \end{array} \right| \qquad \text {et} \qquad \left| \begin{array}{ccc} 1 & 2 & 3 \\ 2 & 3 & 4 \\ 3 & 4 & 5 \end{array} \right|.
$$

Le premier déterminant est nul, puisque les colonnes 1 et 3 sont identiques.

Le second aussi, puisque la matrice a deux colonnes proportionnelles.

Enfin, le troisième est nul car la deuxième colonne est la demi-somme des deux autres.

Ex. 6. Supposons que $M$ soit une matrice de transvection : fixons $(i,j) \in [[1,n]]^2$ distincts et $\lambda \in \mathbb{K}$ tel que $M = T_{i,j,\lambda}$.

Alors, par linéarité par rapport à la $j$ -ème colonne, $\det M = \det I_n + \det M'$ où $M'$ est une matrice dont la $i$ -ème colonne et la $j$ -ème colonne sont proportionnelles. Ainsi, $\det M = 1$.

### 2 Cas des matrices de taille 2 et 3

**Proposition 2**

$$

## L2 p. 4, lignes 192-339
[ \vec {u}, \vec {v}, \vec {w} ] = \left| \begin{array}{ccc} x & x^{\prime} & x^{\prime \prime} \\ y & y^{\prime} & y^{\prime \prime} \\ z & z^{\prime} & z^{\prime \prime} \end{array} \right|.
$$

On rappelle que $\left|\left[\vec{u},\vec{v},\vec{w}\right]\right|$ s'interprète géométriquement comme le volume du parallélépipède construit sur les vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$.

<!-- p. 5 -->
### 3 Propriétés du déterminant Déterminant et produit

**Proposition 4**

Soit $A$ une matrice de $\mathcal{M}_n(\mathbb{K})$ et $\lambda$ un scalaire. Alors $\det(\lambda A) = \lambda^n \det(A)$.

Démonstration. En utilisant la linéarité du déterminant par rapport à chacune des colonnes, on peut factoriser $\lambda$ dans chaque colonne de la matrice $\lambda A$.

**Proposition 5**

Soit A et B des matrices de $\mathcal{M}_{n}(\mathbb{K})$. On a alors $\det(AB)=\det A\det B$.
Démonstration (non exigible) page 887

### Remarque

Soit A et B deux matrices carrées de taille n. Alors on a :

$$
\det (A B) = \det A \det B = \det B \det A = \det (B A).
$$

Ex. 9. Soit $A \in \mathcal{M}_{n}(\mathbb{IK})$. Alors, par récurrence immédiate, on a :

$$
\forall p \in \mathbb {N} \quad \det A^{p} = (\det A)^{p}.
$$

**Proposition 6**

Une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ est inversible si, et seulement si, det $A \neq 0$ et alors :

$$
\det \left(A^{-1}\right) = (\det A)^{-1}.
$$

### Démonstration.

- Supposons $A$ inversible. Alors, $AA^{-1} = I_n$ puis, par passage au déterminant, det $A \det A^{-1} = \det I_n = 1$. Ainsi, det $A \neq 0$ et det $A^{-1} = \frac{1}{\det A}$.

- Supposons $A$ non inversible. Alors il existe une colonne de la matrice $A$ qui est combinaison linéaire des autres colonnes. Par propriété du déterminant, on obtient det $A = 0$.

Ex. 10. Soit $A \in \mathcal{GL}_{n}(\mathbb{IK})$. Alors, en utilisant l'exemple précédent avec la matrice $A^{-1}$, on a :

$$
\forall p \in \mathbb {Z} \quad \det A^{p} = (\det A)^{p}.
$$

Ex. 11. Soit $(\lambda_{1},\ldots,\lambda_{n})\in\mathbb{K}^{n}$. Par linéarité du déterminant selon la dernière colonne et non inversibilité d'une matrice dont la dernière ligne est nulle, on a :

$$
\begin{array}{c} \left| \begin{array}{cccc} 1 & & (0) & \lambda_{1} \\ 0 & \ddots & & \vdots \\ \vdots & \ddots & 1 & \lambda_{n - 1} \\ 0 & \dots & 0 & \lambda_{n} \end{array} \right| = \left| \begin{array}{cccc} 1 & & (0) & \lambda_{1} \\ 0 & \ddots & & \vdots \\ \vdots & \ddots & 1 & \lambda_{n - 1} \\ 0 & \dots & 0 & 0 \end{array} \right| + \left| \begin{array}{cccc} 1 & 0 & \dots & 0 \\ 0 & \ddots & \ddots & \vdots \\ \vdots & \ddots & 1 & 0 \\ 0 & \dots & 0 & \lambda_{n} \end{array} \right| \\ = 0 + \lambda_{n} \det I_{n} = \lambda_{n}. \end{array}
$$

<!-- p. 6 -->
La proposition qui suit montre que deux matrices semblables ont même déterminant.

**Proposition 7**

Soit $A\in \mathcal{M}_n(\mathbb{IK})$ et $P\in \mathcal{GL}_n(\mathbb{IK})$. Alors on a :

$$
\det (P^{-1} A P) = \det A.
$$

Démonstration. On calcule :

$$
\det (P^{-1} A P) = \det P^{-1} \det A \det P = \det A.
$$

### Remarque

On peut aussi obtenir ce résultat en utilisant la remarque de la page 880 :

$$
\det \left(P^{-1} (A P)\right) = \det \left((A P) P^{-1}\right) = \det A.
$$

### Déterminant et transposition

Le résultat suivant induit que $A \mapsto \det(A)$ est aussi une application linéaire et antisymétrique par rapport aux lignes de sa variable.

**Proposition 8**

Étant donné une matrice $A \in \mathcal{M}_n(\mathbb{K})$, on a det $A = \det(A^T)$

.Démonstration (non exigible) page 888.

Ex. 12. Soit $A \in \mathcal{A}_{n}(\mathbb{K})$ une matrice antisymétrique de taille impaire. Alors :

$$
\det (A) = \det (A^{T}) = \det (-A) = (-1)^{n} \det (A) = -\det (A), \quad (n \text {est impair})
$$

donc det(A) = 0.

Grâce à la proposition 8, tout ce qui a été dit jusqu'à présent à propos des colonnes de la matrice peut se dire aussi pour les lignes. On peut donc énoncer les règles suivantes.

- Si une matrice a deux colonnes (ou deux lignes) identiques, son déterminant est nul.

- Si l'on échange deux colonnes (ou deux lignes) d'une matrice, on change son déterminant en son opposé.

- Si l'une des colonnes (respectivement lignes) d'une matrice est combinaison linéaire des autres colonnes (respectivement des autres lignes), alors son déterminant est nul.

- Si une matrice a une colonne (ou une ligne) nulle, son déterminant est nul.

- Le déterminant d'une matrice est inchangé si l'on ajoute à une colonne (respectivement à une ligne) une combinaison linéaire des autres colonnes (respectivement des autres lignes).

- Si l'on multiplie une colonne (ou une ligne) d'une matrice par un scalaire $\lambda$, son déterminant est multiplié par $\lambda$.

<!-- p. 7 -->
### Chapitre 25. Déterminant (option PSI)

Point méthode Ces règles de transformation d'un déterminant permettent :

- soit de prouver qu'il est nul ;

- soit d'introduire dans une colonne (respectivement une ligne) un maximum de 0 afin d'utiliser avec profit les résultats qui vont suivre, à savoir développer par rapport à une colonne ou une ligne.

### 4 Développement suivant une colonne ou une ligne

On suppose dans cette partie $n \geqslant 2$.

### Proposition 9

Soit A une matrice carrée de la forme :

## L2 p. 7, lignes 353-375
$$
A = \left( \begin{array}{cccc} & & 0 \\ & A^{\prime} & & \vdots \\ & & & 0 \\ \hline * & \dots & * & a_{n, n} \end{array} \right).
$$

Alors det $A = a_{n,n}$ det $A'$.

Démonstration. C'est une conséquence directe du résultat précédent et de la conservation du déterminant par transposition.

### Çorollaire 11

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}$ une matrice triangulaire de $\mathcal{M}_n(\mathbb{K})$. Alors on a :

$$
\det A = \prod_{i = 1}^{n} a_{i, i}.
$$

### Démonstration.

- Comme le déterminant d'une matrice est égal au déterminant de sa transposée, il suffit de démontrer le résultat pour les matrices triangulaires supérieures.

- Si $A$ est triangulaire supérieure, la proposition 9 nous donne :

$$

## L2 p. 12, lignes 633-724
ce qui montre que l'application f est antisymétrique par rapport aux deux premières colonnes de sa variable. On démontre de même que f est antisymétrique par rapport aux colonnes de sa variable.

- Enfin, on a directement $f(I_3) = 1$.

D'après le théorème 1 de la page 877, pour tout $A \in \mathcal{M}_{3}(\mathbb{K})$, on a $f(A) = \det A$.

<!-- p. 13 -->
Proposition 5 On commence par établir le lemme qui suit.

**Lemme**

Soit $\varphi : \mathcal{M}_n(\mathbb{K}) \to \mathbb{K}$ linéaire et antisymétrique par rapport aux colonnes. Alors :

$$
\forall M \in \mathcal {M}_{n} (\mathbb {K}) \quad \varphi (M) = \varphi (I_{n}) \det M.
$$

### Démonstration.

- Si $\varphi(I_n) \neq 0$, on applique le théorème 1 de la page 877 à la fonction $M \mapsto \frac{1}{\varphi(I_n)} \varphi(M)$

- Supposons $\varphi(I_n) = 0$ et fixons $M \in \mathcal{M}_n(\mathbb{K})$ pour montrer que $\varphi(M) = 0$.

\* Si la matrice $M$ n'est pas inversible, il existe une colonne qui est combinaison linéaire des autres colonnes et par propriété, $\varphi(M) = 0$.

\* Si la matrice $M$ est inversible, il existe une suite d'opérations élémentaires sur les colonnes permettant d'obtenir la matrice $I_n$ à partir de la matrice $M$. Les transvections ne changent pas l'image par $\varphi$, les échanges remplacent l'image par $\varphi$ par son opposé et les dilatations multiplient l'image par $\varphi$ par un scalaire non nul. Ainsi, il existe un scalaire non nul $\lambda$ tel que $\lambda \varphi(M) = \varphi(I_n) = 0$, ce qui conclut.

Revenons à la démonstration de la propriété.

- Vérifions que l'application $\varphi : M \mapsto \det(AM)$ est linéaire et antisymétrique par rapport aux colonnes de sa variable.

On notera $[C_1, \ldots, C_n]$ la matrice de $\mathcal{M}_n(\mathbb{IK})$ dont les colonnes sont $C_1, \ldots, C_n$ et l'on a $A[C_1, \ldots, C_n] = [AC_1, \ldots, AC_n]$ (cf. proposition 6 de la page 670)

\* Soit $M = [C_1, C_2 \ldots, C_n]$ et $N = [C_1', C_2 \ldots, C_n]$ dans $\mathcal{M}_n(\mathbb{K})$ ainsi que $(\lambda, \mu) \in \mathbb{K}^2$.

Par linéarité du déterminant par rapport à la première colonne de sa variable, on a :

$$
\begin{array}{l} \lambda \det (A M) + \mu \det (A N) = \lambda \det \left[ A C_{1}, A C_{2}, \ldots , A C_{n} \right] + \mu \det \left[ A C_{1}^{\prime}, A C_{2}, \ldots , A C_{n} \right] \\ \qquad = \det \left[ \lambda A C_{1} + \mu A C_{1}^{\prime}, A C_{2}, \ldots , A C_{n} \right] \\ \qquad = \det A (\lambda M + \mu N). \end{array}
$$

On démontre de même que l'application $\varphi$ est linéaire par rapport aux autres colonnes.

\* Soit maintenant $M = [C_{1}, C_{2}, \ldots, C_{n}]$ et $N = [C_{2}, C_{1}, \ldots, C_{n}]$ dans $\mathcal{M}_{n}(\mathbb{K})$. Par antisymétrie du déterminant, on a :

$$
\begin{array}{c} \det (A N) = \det \left[ A C_{2}, A C_{1}, \ldots , A C_{n} \right] \\ = -\det \left[ A C_{1}, A C_{2}, \ldots , A C_{n} \right] = -\det (A M). \end{array}
$$

On démontre de même que l'application $\varphi$ est antisymétrique par rapport aux colonnes.

- D'après le lemme, pour tout $M \in \mathcal{M}_n(\mathbb{K})$, $\varphi(M) = \varphi(I_n) \det M$ et en particulier :

$$
\det A B = \det A \det B.
$$

### Proposition 8

- Si $A$ n'est pas inversible, alors $A^T$ n'est pas inversible et $\det A^T = 0 = \det A$.

- Supposons $A$ inversible. D'après la proposition 25 de la page 684, il existe $E_1, \ldots, E_N$ des matrices d'opérations élémentaires telles que :

$$
A = E_{1} \cdot \cdot \cdot E_{N}.
$$

On a alors $A^{T} = E_{N}^{T} \cdots E_{1}^{T}$ puis, par propriété multiplicative :

$$
\det A = \det E_{1} \dots \det E_{N} \quad \text {et} \quad \det A^{T} = \det E_{N}^{T} \dots \det E_{1}^{T}.
$$

Pour conclure, il ne reste plus qu'à montrer le résultat sur les matrices d'opérations élémen-

<!-- p. 14 -->
taires. Fixons donc E une telle matrice :

\* si $E$ est une matrice de dilatation ou d'échange, alors $E^{T}=E$ donc det $E^{T}=\det E$ ;

\* si E est une matrice de transvection, alors $E^{T}$ est aussi une matrice de transvection et

d'après l'exemple 6 de la page 878, det $E = 1 = \det E^T$.

### Proposition 9

- Considérons l'application $\varphi : B \mapsto \det\left(\frac{B}{0} \mid \frac{*}{1}\right)$ définie sur $\mathcal{M}_{n-1}(\mathbb{K})$.

L'application $\varphi$ est évidemment linéaire et antisymétrique par rapport aux colonnes.

Par ailleurs, $\varphi(I_{n-1}) = 1$ d'après l'exemple 11 de la page 880.

## L3 p. 5, lignes 120-366
Principe : On utilise la linéarité successivement sur chacune des colonnes jusqu'à obtenir $\lambda_{1} \times \ldots \times \lambda_{n} \det(I_{n})$. Raisonnement par pointillés.

$$
\begin{array}{l} \dots \\ \det (A) = \left| \begin{array}{ccc} \lambda_{1} & 0 & 0 \\ 0 & \lambda_{2} & 0 \\ 0 & 0 & \lambda_{n} \end{array} \right| = \lambda_{1} \left| \begin{array}{ccc} 1 & 0 & 0 \\ 0 & \lambda_{2} & 0 \\ 0 & 0 & \lambda_{n} \end{array} \right| = \lambda_{1} \lambda_{2} \left| \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & \lambda_{n} \end{array} \right| = \dots = \lambda_{1} \lambda_{n} | I_{n} | = \lambda_{1} \dots \lambda_{n} \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \end{array}
$$

Propriété

Le déterminant d'une matrice ayant deux colonnes égales est nul.

Démonstration

$$
A \in M_{n} (\mathbb {K}) = A (C_{1} \dots C_{i - 1} C_{i} C_{i + 1} \dots C_{j - 1} C_{i} C_{j + 1} \dots C_{n})
$$

Soit $A\in M_n(\mathbb{K})=A(C_1\ldots C_{i-1}C_iC_{i+1}\ldots C_{j-1}C_iC_{j+1}\ldots C_n)$

On intervertit les deux colonnes i et j, on obtient une matrice B=A.

$$
\text { Or } \det (B) = -\det (A) \text { donc } \det (A) = -\det (A) \text { donc } \det (A) = 0
$$

Remarque : On dit que le déterminant est alterné.

Conséquence

Le déterminant d'une matrice est nul si une colonne est une combinaison linéaire d'autres.

Démonstration

$$
\begin{array}{l} \text {sstration} \\ \text {Soit} \quad j \in [ | 1, n | ] \dots \text {Soit} \quad A = (C \dots C_{j - 1} \dots C_{j} \dots C_{j + 1} \dots \dots C_{n}) \dots \text {avec} \quad C_{j} = \sum_{k = 1 k \neq j}^{n} \lambda_{k} \times C_{k} \\ \text {Par multilinéarité} \quad d e t (A) = \sum_{k = 1 k \neq j}^{n} \lambda_{k} \cdot d e t (C_{1} \dots C_{j - 1} C_{k} C_{j + 1} \dots C_{n}) \\ \dots\dots\text {contient 2 colonnes identiques la k -ème et la j -ème} \\ \dots\dots\\ = \sum_{k = 1 k \neq j}^{n} \lambda_{k} \times 0 = 0. \end{array}
$$

Propriété

Pour toute matrice $A \in \mathcal{M}_n(\boldsymbol{K})$, pour tout $\lambda \in \boldsymbol{K}$, $\det(\lambda A) = \lambda^n \det(A)$.

Démonstration

$$
\text { Soit } A = (C_{1} \dots C_{n}) \in \mathcal {M}_{n} (\boldsymbol {K}) \text { et } \lambda \in \boldsymbol {K}. \text { Donc } \lambda A = (\lambda C_{1} \dots \lambda C_{n}).
$$

Principe : On utilise la linéarité successivement sur chacune des colonnes comme pour les matrices diagonales jusqu'à obtenir $\lambda \times \ldots \times \lambda$ det(A).

**Raisonnement par pointillés.**

$$
\det (\lambda A) = \det (\lambda C_{1} \lambda C_{2} \dots \lambda C_{n}) = \lambda \det (C_{1} \lambda C_{2} \dots \lambda C_{n})
$$

$=\lambda\lambda$

### 1. 3. Opérations élémentaires sur un déterminant

Théorème

(i) Le déterminant d'une matrice ne change pas si on ajoute à une colonne une combinaison linéaire d'une autre colonne.

$$
\boldsymbol {C}_{j} \leftarrow \boldsymbol {C}_{j} + \lambda \boldsymbol {C}_{k} \text { avec } k \neq j \text { et } \lambda \in \boldsymbol {K}.
$$

(i\*) Le déterminant d'une matrice ne change pas si on ajoute à une colonne une combinaison linéaire d'autres colonnes.

$$
\boldsymbol{C}_{j}\leftarrow \boldsymbol{C}_{j} + \sum_{\substack{\boldsymbol {k} = 1\\ \boldsymbol {k}\neq \boldsymbol{j}}}^{\boldsymbol{n}}\boldsymbol{\lambda}_{\boldsymbol{k}}\boldsymbol{C}_{\boldsymbol{k}} \text{et} (\boldsymbol {\lambda}_{\boldsymbol{k}})_{\substack{\boldsymbol {k}\in [ [1;n] ]\\ \boldsymbol {k}\neq \boldsymbol{j}}}\in \boldsymbol{K}^{n - 1}.
$$

<!-- p. 6 -->
(ii) Le déterminant d'une matrice est multiplié par λ si on multiplie une colonne par λ.

(iii) Le déterminant d'une matrice est multiplié par -1 si on permute deux colonnes.

$$
C_{j} \leftarrow \lambda C_{j} \text { avec } \lambda \neq 0.
$$

$$
C_{j} \leftrightarrow C_{i} \text { avec } i \neq j.
$$

Démonstration

Soit $A = (C_{1} \ldots C_{j-1} \ldots C_{j} \ldots C_{j+1} \ldots \ldots C_{n})$.

$$
\begin{array}{l} \text {(i)} \dots \det (C_{1}, \dots C_{j - 1} C_{j +} \lambda C_{k} C_{j + 1}, \dots C_{k}, \dots C_{n}) \\ \quad \dots = \det (C_{1}, \dots , C_{j - 1} C_{j} C_{j + 1}, \dots , C_{n}) + \lambda \det (C_{1}, \dots , C_{j - 1} C_{k} C_{j + 1}, \dots C_{k}, \dots C_{n}). \\ \quad \dots = \det (A) + \lambda \times 0 = \det (A). \end{array}
$$

$$
\begin{array}{l} \text {(i*)}_{\text {(i*)}} \det (C_{1} \dots C_{j - 1} C_{j} + \sum_{k = 1}^{n} \lambda_{k} C_{k} C_{j + 1} \dots C_{n}) \\ \dots \\ = \det (C_{1} \dots C_{j - 1} C_{j} C_{j + 1} \dots C_{n}) + \sum_{k = 1 k \neq j}^{n} \lambda_{k} \det (C_{1} \dots C_{j - 1} C_{k} C_{j + 1} \dots C_{n}) \\ \dots \\ = \det (A) = \sum_{k = 1}^{n} \lambda_{k} \times 0 = \det (A) \end{array}
$$

(ii) c'est le point (i) de la définition (linéarité).

(iii) c'est le point (ii) de la définition (intervention de colonnes).

Remarque : Dans la réalité, on n'utilisera pas l'item (ii). C'est-à-dire qu'on ne multipliera, pour ainsi dire jamais, une colonne par un réel $\lambda \neq 1$.

Exemple 1.3.1.: Compléter par le déterminant obtenu après la ou les opération(s) proposée(s) :

$$
\mathrm{a.} \left| \begin{array}{ccc} 1 & -1 & 2 \\ 1 & 0 & 4 \\ 3 & 2 & 5 \end{array} \right|_{C_{3} \leftarrow C_{3} - 2 C_{1}} = \ldots \qquad \mathrm{b.} \left| \begin{array}{ccc} 1 & 1 & 0 \\ 2 & -1 & 1 \\ 1 & 1 & 2 \end{array} \right|_{C_{1} \leftarrow C_{1} + C_{2} - C_{3}} = \ldots \underset {C_{2} \leftarrow C_{2} - \frac {1}{2} C_{3}} {=} \ldots
$$

### Théorème

Le déterminant d'une matrice triangulaire est égal au produit des coefficients de la diagonale.

### Démonstration

Notons $T_n = (a_{i,j})_{1 \leq i, j \leq n}$ la matrice triangulaire (ici supérieure) de $\mathcal{M}_n(\mathbf{K})$ ( $ie \forall (i; j) \in [[1; n]]^2$, $i > j \Rightarrow a_{i,j} = 0$ ). Raisonnement par pointillés. Par linéarité selon la lère colonne, on factorise par a1,1 et elle devient: $\begin{pmatrix} 1 \\ 0 \\ \cdots \\ 0 \end{pmatrix} = a_{1,1}$. Puis, pour $j \neq 1$, $C_j \leftarrow C_j - a_{i,j} \times C_1$ pour obtenir: $\begin{pmatrix} I_1 & 0_{1,n-1} \\ 0_{n-1,1} & T_{n-1} \end{pmatrix}$.

Où Tn-1 est triangulaire supérieure, on réitère le procédé sur Tn-1... jusqu'à avoir

$$
a_{1, 1} \times a_{2, 2} \times \ldots \times a_{n - 1}, a_{n - 1} \left[ \begin{array}{cc} I_{n - 1} & 0_{n - 1} \\ 0_{1, n - 1} & a_{n; n} \end{array} \right] = a_{1, 1} \times \ldots \times a_{n, n} = I_{n} = \prod_{i = 1}^{n} a_{i, i}
$$

Remarque : Le procédé est similaire à celui de la réduction dans l'algorithme de Gauss-Jordan.

<!-- p. 7 -->
De là à passer d'un déterminant d'une matrice quelconque à celui d'une matrice triangulaire (après échelonnement) puis réduite... il n'y a qu'un pas !

Exemple 1.3.2.: Calculer le déterminant $D = \begin{vmatrix} 1 & 4 & 2 \\ 1 & 5 & 1 \\ 3 & 6 & 3 \end{vmatrix}$ en utilisant l'algorithme de Gauss-Jordan (sur les colonnes). Exemple 1.3.3.: Soit $(a; b; c; d) \in \mathbb{R}^4$. Calculer le déterminant $D = \begin{vmatrix} a & b \\ c & d \end{vmatrix}$ en utilisant l'algorithme de Gauss-Jordan (sur les colonnes).

Propriété

Soit A et B deux matrices équivalentes par colonnes.

$\det(A) = 0 \Leftrightarrow \det(B) = 0.$

Explications

On passe d'une matrice à l'autre par une opération élémentaire, qui ne change rien, multiplie par -1 ou par $\lambda$.

### 1. 4. Caractérisation d'une matrice inversible

Théorème : Caractérisation d'une matrice inversible

Soit  $n \in N^{*}$  et  $M \in \mathcal{M}_{n}(\mathbf{K})$.

$M \in \mathrm{GL}_{n}(\mathbf{K}) \Leftrightarrow \det(M) \neq 0.$

Autrement dit, une matrice est inversible si et seulement si son déterminant est non nul.

Démonstration

Soit  $M \in \mathcal{M}_{n}(\mathbf{K})$.

M est équivalente par colonne à une matrice échelonnée E (triangulaire)

E est inversible ssi elle a n pivots non nuls ssi le produit des coefficients est non nul ssi det(E)≠0

ssi det(M)≠0

Remarque : Attention, cette caractérisation ne permet pas de calculer l'inverse d'une matrice.

Exemple 1.4.1.: La matrice $A = \begin{pmatrix} 1 & 4 & 2 \\ 1 & 5 & 1 \\ 3 & 6 & 3 \end{pmatrix}$ est-elle inversible?

Exemple 1.4.2.: Soit $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathcal{M}_2(\boldsymbol{K})$. À quelle condition nécessaire et suffisante $A$ est-elle inversible ?

### 1. 5. Déterminants et opérations matricielles

Théorème (admis) : Déterminant et produit de matrices

Soit  $n \in N^{*}$  et  $(A; B) \in (\mathcal{M}_{n}(\boldsymbol{K}))^{2}$.

det(AB) = det(A)det(B) = det(BA).

Autrement dit, le déterminant d'un produit de matrices est le produit des déterminants.

Conséquence 1 : Déterminant et inverse d'une matrice

Soit  $n \in N^{*}$  et  $A \in \mathrm{GL}_{n}(\boldsymbol{K})$.

det( $A^{-1}$ ) =  $\frac{1}{\det(A)}$.

Autrement dit, le déterminant de l'inverse d'une matrice inversible est l'inverse du déterminant.

Démonstration à connaître

Soit  $A \in \mathrm{GL}_{n}(\boldsymbol{K})$.

Donc il existe une matrice  $A^{-1}$  telle que:  $A \times A^{-1} = I_{n}$

Donc det( $A \times A^{-1}$ ) = det( $I_{n}$ ). Donc det( $A$ ) × det( $A^{-1}$ ) = 1

Comme A invertible, alors det(A)≠0. Donc det( $A^{-1}$ ) =  $\frac{1}{\det(\cdot A)}$.

<!-- p. 8 -->
Conséquence 2 : Déterminant et matrices semblables

Soit A et B deux matrices de  $\mathcal{M}_{n}(\mathbf{K})$.

Si A et B sont semblables, alors  $\det(A) = \det(B)$.

Autrement dit, les déterminants de deux matrices semblables sont égaux.

Démonstration à connaître
Soit A et B deux matrices de $\mathcal{M}_{n}(\mathbf{K})$. Supposons que A et B sont semblables.

Alors il existe une matrice P inversible telle que $A = P^{-1}BP$.

Alors : $\det(A)=\det(P^{-1}\times BP)=\det(BP\times P^{-1})$

$=\det(B\times I_n)=\det(B)$

Théorème (admis) : Déterminant et transposée d'une matrice

Soit  $n \in N^{*}$  et  $A \in \mathcal{M}_{n}(\mathbf{K})$.

$\det(A^{T}) = \det(A)$.

Autrement dit, une matrice et sa transposée ont le même déterminant.

Remarque : Le déterminant vérifie donc les mêmes propriétés vis-à-vis des lignes et des colonnes.

Par exemple, le déterminant d'une matrice ne change pas si à une ligne, on ajoute une combinaison linéaire d'autres lignes.

Le déterminant est multiplié par -1 si on échange deux lignes.

Le déterminant est nul si deux lignes sont identiques.

Le déterminant est nul si une ligne est combinaison linéaire d'autres lignes.

### 1. 6. Calcul d'un déterminant

Théorème (admis) : Développement d'un déterminant par rapport à une ligne/une colonne

Soit  $n \in N^{*}$  et  $A = (a_{i,j}) \in \mathcal{M}_{n}(\mathbf{K})$.

Pour tout  $(i; j) \in [[1; n]]^{2}$, on note  $\Delta_{i,j}$  le déterminant de la matrice obtenue en enlevant la i-ème ligne et la j-ème colonne de A.

## L3 p. 13, lignes 600-626
$$
\text { si } d = 0 \quad \left| \begin{array}{l l} a & b \\ c & 0 \end{array} \right| = -\left| \begin{array}{l l} b & a \\ 0 & c \end{array} \right| = -b c
$$

$$
\text { donc } \forall (a; b; c; d) \in \mathbb {C}^{4}, \left| \begin{array}{cc} a & b \\ c & d \end{array} \right| = a d - b c
$$

Voir exemple 1.3.2, comme $\det(A)\neq0$, alors $A$ est inversible

$$
A = \left( \begin{array}{l l} a & b \\ c & d \end{array} \right) \text { avec } (a; b; c; d) \in \mathbb {R}^{4}
$$

$A$ inversible $\iff\det(A)\neq0$

$$
a d - b c \neq 0 \quad \text { voir example } (1. 3. 3)
$$

$$
D_{1} = \left| \begin{array}{l l l} 0 & 2 & 1 \\ 2 & 3 & 0 \\ 1 & 1 & 1 \end{array} \right| = + 1 x \left| \begin{array}{l l} 2 & 3 \\ 1 & 1 \end{array} \right| - 0 x \dots + 1 x \left| \begin{array}{l l} 0 & 2 \\ 2 & 3 \end{array} \right| = -1 + (-4) = -5
$$

$$
D_{2} = \left| \begin{array}{l l l l} 5 & 0 & 2 & 4 \\ 0 & 1 & 1 & 0 \\ 0 & -3 & 5 & 0 \\ 3 & 0 & -1 & 3 \end{array} \right| = d u p c_{2} \quad 1 \left| \begin{array}{l l l} 5 & 2 & 4 \\ 0 & 1 & 0 \\ 3 & -1 & 3 \end{array} \right| + 3 \left| \begin{array}{l l l} 0 & 1 & 0 \\ 0 & 5 & 0 \\ 3 & -1 & 3 \end{array} \right|
$$

## L4 p. 5, lignes 213-325
### 2.2. Premières propriétés

Nous connaissons déjà le déterminant de deux matrices :

- le déterminant de la matrice nulle $0_{n}$ vaut 0 (par la propriété (ii)),

- le déterminant de la matrice identité $I_{n}$ vaut 1 (par la propriété (iii)).

Donnons maintenant quelques propriétés importantes du déterminant : comment se comporte le déterminant face aux opérations élémentaires sur les colonnes ?

Proposition 3.

Soit $A \in M_n(\mathbb{K})$ une matrice ayant les colonnes $C_1, C_2, \ldots, C_n$. On note $A'$ la matrice obtenue par une des opérations élémentaires sur les colonnes, qui sont :

1. $C_{i} \leftarrow \lambda C_{i}$ avec $\lambda \neq 0 : A'$ est obtenue en multipliant une colonne de A par un scalaire non nul. Alors det $A' = \lambda \det A$.

2. $C_i \leftarrow C_i + \lambda C_j$ avec $\lambda \in \mathbb{K}$ (et $j \neq i$ ): $A'$ est obtenue en ajoutant à une colonne de $A$ un multiple d'une autre colonne de $A$. Alors $\det A' = \det A$.

3. $C_{i} \leftrightarrow C_{j}: A'$ est obtenue en échangeant deux colonnes distinctes de A. Alors $\det A' = -\det A$.

Plus généralement pour (2) : l'opération $C_i \leftarrow C_i + \sum_{j=1}^{n} \lambda_j C_j$ d'ajouter une combinaison linéaire des autres colonnes conserve le déterminant.

Attention ! Échanger deux colonnes change le signe du déterminant.

<!-- p. 6 -->
### Démonstration.

1. La première propriété découle de la partie (i) de la définition du déterminant.

2. Soit $A = \left( C_{1} \quad \cdots \quad C_{i} \quad \cdots \quad C_{j} \quad \cdots \quad C_{n} \right)$ une matrice représentée par ses vecteurs colonnes $C_{k}$. L'opération $C_{i} \leftarrow C_{i} + \lambda C_{j}$ transforme la matrice A en la matrice $A' = \left( C_{1} \quad \cdots \quad C_{i} + \lambda C_{j} \quad \cdots \quad C_{j} \quad \cdots \quad C_{n} \right)$. Par linéarité par rapport à la colonne i, on sait que

$$
\det A^{\prime} = \det A + \lambda \det \Big (C_{1} \quad \dots \quad C_{j} \quad \dots \quad C_{j} \quad \dots \quad C_{n} \Big).
$$

Or les colonnes i et j de la matrice $\left(C_{1} \quad \cdots \quad C_{j} \quad \cdots \quad C_{j} \quad \cdots \quad C_{n}\right)$ sont identiques, donc son déterminant est nul.

3. Si on échange les colonnes i et j de $A = \left( C_{1} \quad \cdots \quad C_{i} \quad \cdots \quad C_{j} \quad \cdots \quad C_{n} \right)$ on obtient la matrice $A' = \left( C_{1} \quad \cdots \quad C_{i} \quad \cdots \quad C_{j} \quad \cdots \quad C_{n} \right)$, où le vecteur $C_{j}$ se retrouve en colonne i et le vecteur $C_{i}$ en colonne j. Introduisons alors une troisième matrice $B = \left( C_{1} \quad \cdots \quad C_{i} + C_{j} \quad \cdots \quad C_{j} + C_{i} \quad \cdots \quad C_{n} \right)$. Cette matrice a deux colonnes distinctes égales, donc d'après (ii), det B = 0.

D'un autre côté, nous pouvons développer ce déterminant en utilisant la propriété (i) de multilinéarité, c'est-à-dire linéarité par rapport à chaque colonne. Ceci donne

$$
\begin{array}{r c l} 0 = \det B & = & \det \left(C_{1} \quad \dots \quad C_{i} + C_{j} \quad \dots \quad C_{j} + C_{i} \quad \dots \quad C_{n}\right) \\ & = & \det \left(C_{1} \quad \dots \quad C_{i} \quad \dots \quad C_{j} + C_{i} \quad \dots \quad C_{n}\right) \\ & & + \det \left(C_{1} \quad \dots \quad C_{j} \quad \dots \quad C_{j} + C_{i} \quad \dots \quad C_{n}\right) \\ & = & \det \left(C_{1} \quad \dots \quad C_{i} \quad \dots \quad C_{j} \quad \dots \quad C_{n}\right) \\ & & + \det \left(C_{1} \quad \dots \quad C_{i} \quad \dots \quad C_{i} \quad \dots \quad C_{n}\right) \\ & & + \det \left(C_{1} \quad \dots \quad C_{j} \quad \dots \quad C_{j} \quad \dots \quad C_{n}\right) \\ & & + \det \left(C_{1} \quad \dots \quad C_{j} \quad \dots \quad C_{i} \quad \dots \quad C_{n}\right) \\ & = & \det A + 0 + 0 + \det A^{\prime}, \end{array}
$$

encore grâce à (i) pour les deux déterminants nuls du milieu.

### Corollaire 1.

Si une colonne $C_{i}$ de la matrice A est combinaison linéaire des autres colonnes, alors detA=0.

### 2.3. Déterminants de matrices particulières

Calculer des déterminants n'est pas toujours facile. Cependant il est facile de calculer le déterminant de matrices triangulaires.

### Proposition 4.

Le déterminant d'une matrice triangulaire supérieure (ou inférieure) est égal au produit des termes diagonaux.

Autrement dit, pour une matrice triangulaire $A = (a_{ij})$ on a

$$
\det A = \left| \begin{array}{cccccc} a_{11} & a_{12} & \ldots & \ldots & \ldots & a_{1 n} \\ 0 & a_{22} & \ldots & \ldots & \ldots & a_{2 n} \\ \vdots & \ddots & \ddots & & & \vdots \\ \vdots & & \ddots & \ddots & & \vdots \\ \vdots & & & \ddots & \ddots & \vdots \\ 0 & \ldots & \ldots & \ldots & 0 & a_{n n} \end{array} \right| = a_{11} \cdot a_{22} \dots a_{n n}.
$$

Comme cas particulièrement important on obtient :

### Corollaire 2.

Le déterminant d'une matrice diagonale est égal au produit des termes diagonaux.

<!-- p. 7 -->
Démonstration. On traite le cas des matrices triangulaires supérieures (le cas des matrices triangulaires inférieures est identique). Soit donc

$$
A = \left( \begin{array}{ccccc} a_{11} & a_{12} & a_{13} & \dots & a_{1 n} \\ 0 & a_{22} & a_{23} & \dots & a_{2 n} \\ 0 & 0 & a_{33} & \dots & a_{3 n} \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \dots & a_{n n} \end{array} \right).
$$

La façon de procéder utilise l'algorithme du pivot de Gauss (sur les colonnes, alors qu'il est en général défini sur les lignes). Par linéarité par rapport à la première colonne, on a

$$
\det A = a_{11} \left| \begin{array}{ccccc} 1 & a_{12} & a_{13} & \dots & a_{1 n} \\ 0 & a_{22} & a_{23} & \dots & a_{2 n} \\ 0 & 0 & a_{33} & \dots & a_{3 n} \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \dots & a_{n n} \end{array} \right|.
$$

On soustrait maintenant de chaque colonne $C_j$, pour $j \geqslant 2$, la colonne $C_1$ multipliée par $-a_{1j}$. C'est l'opération élémentaire $C_j \leftarrow C_j - a_{1j}C_1$. Ceci ne modifie pas le déterminant d'après la section précédente. Il vient donc

$$
\det A = a_{11} \left| \begin{array}{ccccc} 1 & 0 & 0 & \dots & 0 \\ 0 & a_{22} & a_{23} & \dots & a_{2 n} \\ 0 & 0 & a_{33} & \dots & a_{3 n} \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \dots & a_{n n} \end{array} \right|.
$$

Par linéarité par rapport à la deuxième colonne, on en déduit

$$
\det A = a_{11} \cdot a_{22} \left| \begin{array}{ccccc} 1 & 0 & 0 & \dots & 0 \\ 0 & 1 & a_{23} & \dots & a_{2 n} \\ 0 & 0 & a_{33} & \dots & a_{3 n} \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \dots & a_{n n} \end{array} \right|,
$$

et l'on continue ainsi jusqu'à avoir parcouru toutes les colonnes de la matrice. Au bout de n étapes, on a obtenu

$$
\det A = a_{11} \cdot a_{22} \cdot a_{33} \dots a_{n n} \left| \begin{array}{ccccc} 1 & 0 & 0 & \dots & 0 \\ 0 & 1 & 0 & \dots & 0 \\ 0 & 0 & 1 & \dots & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \dots & 1 \end{array} \right| = a_{11} \cdot a_{22} \cdot a_{33} \dots a_{n n} \cdot \det I_{n},
$$

d'où le résultat, car det $I_{n}=1$, par (iii).

### 2.4. Démonstration de l'existence du déterminant

La démonstration du théorème d'existence du déterminant, exposée ci-dessous, est ardue et pourra être gardée pour une seconde lecture. Par ailleurs, l'unicité du déterminant, plus difficile, est admise.

Pour démontrer l'existence d'une application satisfaisant aux conditions (i), (ii), (iii) du théorème-définition 1, on donne une formule qui, de plus, nous offre une autre méthode de calcul pratique du déterminant d'une matrice, et on vérifie que les propriétés caractéristiques des déterminants sont satisfaites. On retrouvera cette formule, dite de développement par rapport à une ligne, en section 4.2.

## L4 p. 9, lignes 413-466
1. En utilisant la linéarité du déterminant, calculer det $(-I_{n})$.

2. Pour $A \in M_n(\mathbb{K})$, calculer $\det(\lambda A)$ en fonction de $\det A$.

3. Montrer que le déterminant reste invariant par l'opération $C_i \leftarrow C_i + \sum_{\substack{j=1..n \\ j \neq i}} \lambda_j C_j$ (on ajoute à une colonne de $A$ une combinaison linéaire des autres colonnes de $A$ ).

### 3. Propriétés du déterminant

Nous allons voir trois propriétés importantes du déterminant : le déterminant d'un produit de matrices, le déterminant de l'inverse d'une matrice, le déterminant de la transposée d'une matrice. Pour prouver ces propriétés, nous aurons besoin des matrices élémentaires.

### 3.1. Déterminant et matrices élémentaires

Pour chacune des opérations élémentaires sur les colonnes d'une matrice A, on associe une matrice élémentaire E, telle que la matrice obtenue par l'opération élémentaire sur A soit $A' = A \times E$.

1. $C_{i} \leftarrow \lambda C_{i}$ avec $\lambda \neq 0 : E_{C_{i} \leftarrow \lambda C_{i}} = \text{diag}(1, \ldots, 1, \lambda, 1, \ldots, 1)$ est la matrice diagonale ne comportant que des 1, sauf en position $(i, i)$ ;

2. $C_i \leftarrow C_i + \lambda C_j$ avec $\lambda \in \mathbb{K}$ (et $j \neq i$ ): $E_{C_i \leftarrow C_i + \lambda C_j}$ est comme la matrice identité, sauf en position $(j, i)$ où son coefficient vaut $\lambda$ ;

3. $C_i \leftrightarrow C_j : E_{C_i \leftrightarrow C_j}$ est comme la matrice identité, sauf que ses coefficients $(i, i)$ et $(j, j)$ s'annulent, tandis que les coefficients $(i, j)$ et $(j, i)$ valent 1.

$$
E_{C_{i} \leftarrow C_{i} + \lambda C_{j}} = \left( \begin{array}{ccccccc} 1 & & & & & \\ & \ddots & & & & \\ & & 1 & & & \lambda & \\ & & & \ddots & & \\ & & & & \ddots & \\ & & & & & 1 \\ & & & & & \ddots \\ & & & & & & 1 \end{array} \right) E_{C_{i} \leftrightarrow C_{j}} = \left( \begin{array}{cccccc} 1 & & & & & \\ & \ddots & & & \\ & & 1 & & 1 \\ & & 0 & 1 \\ & & & \ddots \\ & & 1 & & 1 \\ & & & 0 \\ & & & \ddots \\ & & & 1 \end{array} \right)
$$

Nous allons détailler le cas de chaque opération et son effet sur le déterminant :

Proposition 5.

1. $\det E_{C_{i}\leftarrow\lambda C_{i}}=\lambda$

2. $\det E_{C_{i}\leftarrow C_{i}+\lambda C_{j}}=+1$

3. $\det E_{C_{i}\leftrightarrow C_{j}} = -1$

4. Si E est une des matrices élémentaires ci-dessus, $\det(A \times E) = \det A \times \det E$

Démonstration. Nous utilisons les propositions 3 et 4.

1. La matrice $E_{C_{i} \leftarrow \lambda C_{i}}$ est une matrice diagonale, tous les éléments diagonaux valent 1, sauf un qui vaut $\lambda$. Donc son déterminant vaut $\lambda$.

<!-- p. 10 -->
2. La matrice $E_{C_{i} \leftarrow C_{i} + \lambda C_{j}}$ est triangulaire inférieure ou supérieure avec des 1 sur la diagonale. Donc son déterminant vaut 1.

3. La matrice $E_{G_i \leftrightarrow G_j}$ est aussi obtenue en échangeant les colonnes $i$ et $j$ de la matrice $I_n$. Donc son déterminant vaut -1.

4. La formule $\det A \times E = \det A \times \det E$ est une conséquence immédiate de la proposition 3.

Cette proposition nous permet de calculer le déterminant d'une matrice A de façon relativement simple, en utilisant l'algorithme de Gauss. En effet, si en multipliant successivement A par des matrices élémentaires $E_{1}, \ldots, E_{r}$ on obtient une matrice T échelonnée, donc triangulaire

$$
T = A \cdot E_{1} \dots E_{r}
$$

## L4 p. 10, lignes 480-620
Calculer detA, où $A = \begin{pmatrix} 0 & 3 & 2 \\ 1 & -6 & 6 \\ 5 & 9 & 1 \end{pmatrix}$

$$
\begin{array}{r c l} \det A & = & \det \left( \begin{array}{ccc} 0 & 3 & 2 \\ 1 & -6 & 6 \\ 5 & 9 & 1 \end{array} \right) \\ & & (\text {opération} C_{1} \longleftrightarrow C_{2} \text {pour avoir un pivot en haut à gauche}) \\ & = & (-1) \times \det \left( \begin{array}{ccc} 3 & 0 & 2 \\ -6 & 1 & 6 \\ 9 & 5 & 1 \end{array} \right) \\ & & (C_{1} \gets \frac {1}{3} C_{1}, \text {linéarité par rapport à la première colonne}) \\ & = & (-1) \times 3 \times \det \left( \begin{array}{ccc} 1 & 0 & 2 \\ -2 & 1 & 6 \\ 3 & 5 & 1 \end{array} \right) \\ & = & (-1) \times 3 \times \det \left( \begin{array}{ccc} 1 & 0 & 0 \\ -2 & 1 & 10 \\ 3 & 5 & -5 \end{array} \right) \qquad C_{3} \gets C_{3} - 2 C_{1} \\ & = & (-1) \times 3 \times \det \left( \begin{array}{ccc} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 3 & 5 & -55 \end{array} \right) \qquad C_{3} \gets C_{3} - 10 C_{2} \\ & = & (-1) \times 3 \times (-5 5) \qquad \text {car la matrice est triangulaire} \\ & = & 1 6 5 \end{array}
$$

### 3.2. Déterminant d'un produit

Théorème 3.

$$
\det (A B) = \det A \cdot \det B
$$

Démonstration. La preuve utilise les matrices élémentaires ; en effet, par la proposition 5, pour A une matrice quelconque et E une matrice d'une opération élémentaire alors :

$$
\det (A \times E) = \det A \times \det E.
$$

<!-- p. 11 -->
Passons maintenant à la démonstration du théorème. On a vu dans le chapitre « Matrices » qu'une matrice B est inversible si et seulement si sa forme échelonnée réduite par le pivot de Gauss est égale à $I_{n}$, c'est-à-dire qu'il existe des matrices élémentaires $E_{i}$ telles que

$$
B E_{1} \dots E_{r} = I_{n}.
$$

D'après la remarque préliminaire appliquée r fois, on a

$$
\det (B \cdot E_{1} E_{2} \dots E_{r}) = \det B \cdot \det E_{1} \cdot \det E_{2} \dots \det E_{r} = \det I_{n} = 1
$$

On en déduit

$$
\det B = \frac {1}{\det E_{1} \cdots \det E_{r}}.
$$

Pour la matrice AB, il vient

$$
(A B) \cdot (E_{1} \dots E_{r}) = A \cdot I_{n} = A.
$$

Ainsi

$$
\det (A B E_{1} \dots E_{r}) = \det (A B) \cdot \det E_{1} \dots \det E_{r} = \det A.
$$

Donc :

$$
\det (A B) = \det A \times \frac {1}{\det E_{1} \cdots \det E_{r}} = \det A \times \det B.
$$

D'où le résultat dans ce cas.

Si B n'est pas inversible, rg B < n, il existe donc une relation de dépendance linéaire entre les colonnes de B, ce qui revient à dire qu'il existe un vecteur colonne X tel que BX = 0. Donc det B = 0, d'après le corollaire 1. Or BX = 0 implique (AB)X = 0. Ainsi AB n'est pas inversible non plus, d'où det(AB) = 0 = detA det B dans ce cas également.

### 3.3. Déterminant des matrices inversibles

Comment savoir si une matrice est inversible ? Il suffit de calculer son déterminant !

Corollaire 3.

Une matrice carrée A est inversible si et seulement si son déterminant est non nul. De plus si A est inversible, alors :

$$
\boxed {\det \left(A^{-1}\right) = \frac {1}{\det A}}
$$

Démonstration.

- Si $A$ est inversible, il existe une matrice $A^{-1}$ telle que $AA^{-1} = I_n$, donc $\det(A)\det(A^{-1}) = \det I_n = 1$. On en déduit que $\det A$ est non nul et $\det(A^{-1}) = \frac{1}{\det A}$.

- Si $A$ n'est pas inversible, alors elle est de rang strictement inférieur à $n$. Il existe donc une relation de dépendance linéaire entre ses colonnes, c'est-à-dire qu'au moins l'une de ses colonnes est combinaison linéaire des autres. On en déduit $\det A = 0$.

### Exemple 4.

Deux matrices semblables ont même déterminant.

En effet : soit $B = P^{-1}AP$ avec $P \in GL_{n}(\mathbb{K})$ une matrice inversible. Par multiplicativité du déterminant, on en déduit que :

$$
\det B = \det (P^{-1} A P) = \det P^{-1} \det A \det P = \det A,
$$

puisque det $P^{-1} = \frac{1}{\det P}$.

### 3.4. Déterminant de la transposée

Corollaire 4.

$$
\det \left(A^{T}\right) = \det A
$$

<!-- p. 12 -->
Démonstration. Commençons par remarquer que la matrice E d'une opération élémentaire est soit triangulaire (substitution), soit symétrique c'est-à-dire égale à sa transposée (échange de lignes et homothétie). On vérifie facilement que det $E^{T} = \det E$.

Supposons d'abord que $A$ soit inversible. On peut alors l'écrire comme produit de matrices élémentaires, $A = E_{1} \cdots E_{r}$. On a alors

$$
A^{T} = E_{r}^{T} \dots E_{1}^{T}
$$

et

$$
\det (A^{T}) = \det (E_{r}^{T}) \dots \det (E_{1}^{T}) = \det (E_{r}) \dots \det (E_{1}) = \det (A).
$$

D'autre part, si A n'est pas inversible, alors $A^{T}$ n'est pas inversible non plus, et $\det A = 0 = \det A^{T}$.

### Remarque.

Une conséquence du dernier résultat, est que par transposition, tout ce que l'on a dit des déterminants à propos des colonnes est vrai pour les lignes. Ainsi, le déterminant est multilinéaire par rapport aux lignes, si une matrice a deux lignes égales, son déterminant est nul, on ne modifie pas un déterminant en ajoutant à une ligne une combinaison linéaire des autres lignes, etc.

Voici le détail pour les opérations élémentaires sur les lignes :

1. $L_{i} \leftarrow \lambda L_{i}$ avec $\lambda \neq 0$ : le déterminant est multiplié par $\lambda$.

2. $L_{i} \leftarrow L_{i} + \lambda L_{j}$ avec $\lambda \in K$ (et $j \neq i$ ): le déterminant ne change pas.

3. $L_{i} \leftrightarrow L_{j}$ : le déterminant change de signe.

Mini-exercices.

1. Soient $A = \begin{pmatrix} a & 1 & 3 \\ 0 & b & 2 \\ 0 & 0 & c \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 & 2 \\ 0 & d & 0 \\ -2 & 0 & 1 \end{pmatrix}$. Calculer, lorsque c'est possible, les déterminants des matrices $A$, $B$, $A^{-1}$, $B^{-1}$, $A^T$, $B^T$, $AB$, $BA$.

2. Calculer le déterminant de chacune des matrices suivantes en se ramenant par des opérations élémentaires à une matrice triangulaire.

$$

## L5 p. 7, lignes 371-413
✗ Attention ! Seul le déterminant d'une matrice carrée est ainsi défini.

Exemple En notant $B_{n}$ la base canonique de $K^{n}$ : $\det(I_{n}) = \det_{\mathcal{B}_{n}}(\mathcal{B}_{n}) = 1$.

Théorème (Lien entre le déterminant d'une matrice carrée et celui d'une famille de vecteurs dans une base) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$, $\mathcal{B}$ une base de $E$ et $\mathcal{X}$ une famille de $n$ vecteurs de $E$. Alors $\det_{\mathcal{B}}(\mathcal{X}) = \det(\mathrm{Mat}_{\mathcal{B}}(\mathcal{X}))$.

Démonstration Les colonnes de $\mathrm{Mat}_{\mathcal{B}}(\mathcal{X})$ sont exactement les coordonnées des vecteurs de $\mathcal{X}$ dans $\mathcal{B}$ et les deux déterminants sont définis par la même formule.

Théorème (Premières propriétés du déterminant d'une matrice carrée) Soient $A, B \in \mathcal{M}_n(\mathbb{K})$.

(i) Multilinéarité par rapport aux colonnes : L'application $A \longmapsto \det(A)$ sur $\mathcal{M}_n(\mathbb{K})$ est $n$-linéaire par rapport aux colonnes de $A$.

En particulier, pour tout $\lambda \in \mathbb{K}$: $\det(\lambda A) = \lambda^n \det(A)$.

(ii) Déterminant d'un produit : $\det(AB) = \det(A) \det(B)$.

(iii) Caractérisation de l'inversibilité : $A$ est inversible si et seulement si $\det(A) \neq 0$.

Le cas échéant : $\det(A^{-1}) = \frac{1}{\det(A)}$.

(iv) Invariance par similitude : Deux matrices semblables de $\mathcal{M}_n(\mathbb{K})$ ont même déterminant.

(v) Invariance par transposition : $\det(A^\top) = \det(A)$.

A fortiori, l'application $A \longmapsto \det(A)$ sur $\mathcal{M}_n(\mathbb{K})$ est $n$-linéaire par rapport aux lignes de $A$.

D'après (ii) et (iii), det $_{|_{\mathrm{GL}_{n}(\mathbb{K})}}$ est un morphisme de groupes de $\mathrm{GL}_{n}(\mathbb{K})$ dans $K^{*}$.

L'invariance du déterminant par transposition signifie que dans l'expression $\sum_{\sigma\in S_{n}}\varepsilon(\sigma)\prod_{i=1}^{n}a_{\sigma(i)i}$, on peut si on le souhaite remplacer $a_{\sigma(i)i}$ par $a_{i\sigma(i)}$.

✗ Attention ! Le déterminant n'est pas linéaire. En général, pour $\lambda, \mu \in \mathbb{K}$ : $\det(\lambda A + \mu B) \neq \lambda \det(A) + \mu \det(B)$.

Démonstration Notons $\mathcal{B}_n$ la base canonique de $\mathbb{K}^n$.

(i) L'application det $\mathcal{B}_n$ est $n$ -linéaire, c'est tout!

(ii) Notons $A_{1},\ldots ,A_{n}$ les colonnes de $A$ et $B_{1},\ldots ,B_{n}$ celles de $B$. Montrons que $(C_1,\dots ,C_n)\stackrel {\varphi}{\longmapsto}\operatorname *{det}_{\mathcal{B}_n}(AC_1,\dots ,AC_n)$ est une forme $n$ -linéaire alternée de $(\mathbb{K}^n)^n$, le résultat en découlera.

- Multilinéarité : Pour tous $k \in [1, n]$, $C_k, C_k' \in \mathbb{K}^n$ et $\lambda \in \mathbb{K}$ — les autres variables étant fixées :

$$
\varphi (\dots , \lambda C_{k} + C_{k}^{\prime}, \dots) = \det_{\mathscr {B}_{n}} \big (\dots , A (\lambda C_{k} + C_{k}^{\prime}), \dots \big) = \det_{\mathscr {B}_{n}} (\dots , \lambda A C_{k} + A C_{k}^{\prime}, \dots)
$$

## L5 p. 7, lignes 426-460
donc de

$$
\mathrm{t} (A B) = \det_{\mathscr {B}_{n}} \left(A B_{1}, \dots , A B_{n}\right) = \varphi \left(B_{1}, \dots , B_{n}\right) = \det (A) \det_{\mathscr {B}_{n}} \left(B_{1}, \dots , B_{n}\right) = \det (A) \det (B).
$$

<!-- p. 8 -->
(iii) Pour les familles de vecteurs, le résultat a été démontré dans les paragraphes précédents et $A$ est inversible si et seulement si la famille de ses colonnes est une base de $\mathbb{K}^n$.

(iv) Pour tous $A \in \mathcal{M}_n(\mathbb{K})$ et $P \in \mathrm{GL}_n(\mathbb{K})$, $\det(P^{-1}AP) = \det(P)^{-1} \det(A) \det(P) = \det(A)$ d'après (ii) et (iii).

(v) On veut montrer que $\sum_{\sigma\in S_{n}}\varepsilon(\sigma)\prod_{i=1}^{n}a_{\sigma(i)i}=\sum_{\sigma\in S_{n}}\varepsilon(\sigma)\prod_{i=1}^{n}a_{i\sigma(i)}$. On effectue ci-dessous le changement d'indice $j=\sigma(i)$ associé à la bijection $\sigma$, puis le changement d'indice $\varphi=\sigma^{-1}$ associé à la bijection $\sigma\longmapsto\sigma^{-1}$ de $S_{n}$ sur $S_{n}$ (de réciproque elle-même). Remarquons par ailleurs que pour tout $\varphi\in S_{n},\;\varepsilon(\varphi)=\pm1$ donc $\varepsilon(\varphi^{-1})=\varepsilon(\varphi)^{-1}=\varepsilon(\varphi)$.

$$
\sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i) i} \stackrel {{j = \sigma (i)}} {{=}} \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{j = 1}^{n} a_{j \sigma^{-1} (j)} \stackrel {{\varphi = \sigma^{-1}}} {{=}} \sum_{\varphi \in S_{n}} \varepsilon \bigl (\varphi^{-1} \bigr) \prod_{j = 1}^{n} a_{j \varphi (j)} = \sum_{\varphi \in S_{n}} \varepsilon (\varphi) \prod_{j = 1}^{n} a_{j \varphi (j)} = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{i \sigma (i)}.
$$

### 5.2 DÉTERMINANT D'UNE MATRICE TRIANGULAIRE PAR BLOCS

Théorème (Déterminant d'une matrice triangulaire par blocs) Pour tous $A_{1} \in \mathcal{M}_{p_{1}}(\mathbb{K}), \ldots, A_{r} \in \mathcal{M}_{p_{r}}(\mathbb{K})$ :

$$
\left| \begin{array}{cccc} A_{1} & \times & \dots & \times \\ & \ddots & \ddots & \vdots \\ & & \ddots & \times \\ & & & A_{r} \end{array} \right| = \left| \begin{array}{cccc} A_{1} & & & \\ \times & \ddots & & \\ \vdots & \ddots & \ddots & \\ \times & \dots & \times & A_{r} \end{array} \right| = \det (A_{1}) \ldots \det (A_{r}).
$$

En particulier, le déterminant d'une matrice triangulaire est le produit de ses coefficients diagonaux.

Démonstration L'invariance par transposition permet de ne travailler qu'avec des matrices triangulaires supérieures par blocs.

- Cas d'une matrice triangulaire tout court : Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ triangulaire supérieure. Dans la relation $\det(A) = \sum_{\sigma \in S_{n}} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i)i}$, si le terme associé à une permutation $\sigma$ est non nul, alors $a_{\sigma(i)i} \neq 0$ pour tout $i \in [[1, n]]$, donc $\sigma(i) \leqslant i$, mais nous montrons ci-dessous par récurrence forte qu'en réalité $\sigma(i) = i$.

Initialisation: $\sigma(1) = 1$ car $\sigma(1) \leqslant 1$ et $\sigma(1) \in [1, n]$.

Hérédité : Soit $i \in [1, n-1]$. On suppose que $\sigma(j) = j$ pour tous $j \in [1, i]$. Que vaut $\sigma(i+1)$ ? Nous savons d'une part que $\sigma(i+1) \leqslant i+1$, mais aussi d'autre part que $\sigma(i+1) \notin [1, i]$ par hypothèse de récurrence et injectivité de $\sigma$, donc $\sigma(i+1) = i+1$.

## L5 p. 8, lignes 481-519
$$
\left| \begin{array}{ccc} 2 & 4 & 7 \\ 0 & 1 & 3 \\ 0 & 0 & -1 \end{array} \right| = 2 \times 1 \times (-1) = -2 \qquad \text {et} \qquad \left| \begin{array}{cccc} 2 & 4 & -2 & 3 \\ 3 & -1 & 2 & 5 \\ 0 & 0 & 4 & 1 \\ 0 & 0 & 1 & 0 \end{array} \right| = \left| \begin{array}{cc} 2 & 4 \\ 3 & -1 \end{array} \right| \times \left| \begin{array}{cc} 4 & 1 \\ 1 & 0 \end{array} \right| = (-1 4) \times (-1) = 14.
$$

<!-- p. 9 -->
### 5.3 CALCUL DE DÉTERMINANTS PAR LA MÉTHODE DU PIVOT

Fixons $A \in \mathcal{M}_n(\mathbb{K})$ de colonnes $C_1, \ldots, C_n$ et notons $\mathcal{B}_n$ la base canonique de $\mathbb{K}^n$.

— Par linéarité par rapport à la $j^{\text{ème}}$ variable et caractère alterné de l'application det $\mathcal{B}_n$ :

$$
\det_{\mathscr {B}_{n}} (\dots , C_{j} + \lambda C_{i}, \dots) = \det_{\mathscr {B}_{n}} (C_{1}, \dots , C_{n}) + \lambda \det_{\mathscr {B}_{n}} (\dots , C_{i}, \dots) = \det (A) + 0 = \det (A).
$$

— Par linéarité par rapport à la $j^{\text{ème}}$ variable : $\det_{\mathcal{B}_{n}}(\ldots, \lambda C_{j}, \ldots) = \lambda \det_{\mathcal{B}_{n}}(C_{1}, \ldots, C_{n}) = \lambda \det(A)$.

— Par caractère alterné : $\det_{\mathcal{B}_{n}}(\ldots,C_{j},\ldots,C_{i},\ldots)=-\det_{\mathcal{B}_{n}}(\ldots,C_{i},\ldots,C_{j},\ldots)=-\det(A).$

Ces petits calculs de rien du tout sont notre prochain théorème.

Théorème (Déterminant d'une matrice et opérations élémentaires) Soient $i, j \in [1, n]$ avec $i \neq j$ et $\lambda \in \mathbb{K}$.

- Les opérations élémentaires $L_{i} \leftarrow L_{i} + \lambda L_{j}$ et $C_{j} \leftarrow C_{j} + \lambda C_{i}$ ne modifient pas les déterminants.

- Les opérations élémentaires $L_{i} \leftarrow \lambda L_{i}$ et $C_{j} \leftarrow \lambda C_{j}$ multiplient les déterminants par $\lambda$.

- Les opérations élémentaires $L_{i} \leftrightarrow L_{j}$ et $C_{j} \leftrightarrow C_{i}$ multiplient les déterminants par $-1$.

Il nous a suffi de montrer le résultat sur les colonnes car le déterminant est invariant par transposition.

Exemple

$$
\begin{array}{r l} \left| \begin{array}{cccc} 1 & 5 & 0 & -1 \\ 4 & 4 & 2 & 1 \\ 3 & 9 & 4 & 0 \\ 2 & 0 & 1 & 1 \end{array} \right| = \left| \begin{array}{cccc} 3 & 5 & 1 & 0 \\ 2 & 4 & 1 & 0 \\ 3 & 9 & 4 & 0 \\ 2 & 0 & 1 & 1 \end{array} \right| & L_{1} \gets L_{1} + L_{4} \\ & L_{2} \gets L_{2} - L_{4} \end{array} = \left| \begin{array}{ccc} 3 & 5 & 1 \\ 2 & 4 & 1 \\ 3 & 9 & 4 \end{array} \right| \times 1 = -\left| \begin{array}{ccc} 1 & 5 & 3 \\ 1 & 4 & 2 \\ 4 & 9 & 3 \end{array} \right| C_{1} \leftrightarrow C_{3} = -\left| \begin{array}{ccc} 1 & 5 & 3 \\ 0 & -1 & -1 \\ 0 & -11 & -9 \end{array} \right| L_{2} \gets L_{2} - L_{1} \\ & = -1 \times \left| \begin{array}{cc} - 1 & -1 \\ -11 & -9 \end{array} \right| = 2. \end{array}
$$

Les déterminants qu'on vous donnera à calculer seront la plupart du temps très réguliers, harmonieux, plus ou moins symétriques... Le cas échéant, il est souvent intéressant de commencer le calcul par l'une des opérations $L_{1} \leftarrow L_{1} + \ldots + L_{n}$ ou $C_{1} \leftarrow C_{1} + \ldots + C_{n}$. Si la ligne/colonne obtenue est constante de valeur x, on peut sortir x en facteur du déterminant. La ligne/colonne obtenue est alors constante de valeur 1 et facile à annuler via l'algorithme du pivot.

## L5 p. 11, lignes 618-634
- Pour $i = j$, le résultat n'est qu'un développement par rapport à la $i^{\text{ème}}$ ligne.

- Et pour $i \neq j$ ? Remplaçons dans $A$ la $j^{\text{ème}}$ ligne par la $i^{\text{ème}}$ et notons $B$ la matrice obtenue. Les $i^{\text{ème}}$ et $j^{\text{ème}}$ lignes de $B$ sont égales, donc $\det(B) = 0$. Développons par ailleurs $\det(B)$ par rapport à sa $j^{\text{ème}}$ ligne. Les mineurs $\Delta_{jk}(A)$ de $A$ et $\Delta_{jk}(B)$ de $B$ associés à cette ligne étant égaux :

$$
\sum_{k = 1}^{n} (-1)^{j + k} a_{i k} \Delta_{j k} (A) = \sum_{k = 1}^{n} (-1)^{j + k} b_{j k} \Delta_{j k} (B) = \det (B) = 0.
$$

Exemple Pour tout $A=\begin{pmatrix}a & c \\ b & d\end{pmatrix}\in\mathrm{GL}_{2}(\mathbb{K}):$ $A^{-1}=\frac{1}{\det(A)}\operatorname{com}(A)^{\top}=\frac{1}{ad-bc}\begin{pmatrix}d & -c \\ -b & a\end{pmatrix}.$ Résultat bien connu!

✗ Attention ! La formule d'inversion est plus satisfaisante pour l'esprit qu'en pratique et il ne faut surtout pas s'en servir pour inverser une matrice concrète ! Elle ramène en effet le calcul de $A^{-1}$ au calcul de $\det(A)$ et $\operatorname{com}(A)$, c'est-à-dire au calcul d'un déterminant de taille n et de $n^{2}$ déterminants de taille n - 1. Trop coûteux !

### 5.5 DÉTERMINANTS MATRICIELS À COEFFICIENTS DANS K(X)

Nos matrices ont généralement des nombres complexes pour coefficients, mais la théorie des déterminants que nous venons de développer est valable sur n'importe quel corps. Et si on travaillait avec des matrices à coefficients dans $\mathbb{K}(X)$, le corps des fractions rationnelles à coefficients dans $\mathbb{K}$ ?

Pour tout $A \in \mathcal{M}_n(\mathbb{K}(X))$, les coefficients de $A$ sont des fractions rationnelles, donc $\det(A) = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i)i}$ est luimême une fraction rationnelle. Cela dit, si les coefficients de $A$ sont dans $\mathbb{K}[X]$, i.e. si ce sont des polynômes, $\det(A)$ est lui-même un polynôme et c'est ce qui arrivera le plus souvent.

## L6 p. 3, lignes 147-186
Soit $A \in \mathcal{M}_n(\mathbb{K})$. On appelle déterminant de $A$ le scalaire :

$$
\det (A) = \sum_{\sigma \in \mathfrak {S}_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i), i}
$$

Le déterminant de A est le déterminant dans la base canonique de $K^{n}$ de la famille de ses vecteurs colonnes. On remarquera que $\det(A)$ est un « polynôme en les coefficients de la matrice », cette observation sera par la suite riche de conséquences.

Théorème 5.9

Soient $A, B \in \mathcal{M}_n(\mathbb{K})$ et $\lambda \in \mathbb{K}$.

(i) le déterminant est n-linéaire par rapport aux colonnes. En particulier, $\det(\lambda A) = \lambda^{n} \det(A)$.

(ii) $\det(AB)=\det(A)\times\det(B).$

(iii) $A \in \mathrm{GL}_{n}(\mathbb{K})$ si, et seulement si, $\det(A) \neq 0$. Dans ce cas, $\det(A^{-1}) = \frac{1}{\det(A)}$.

(iv) $\det(A^{\top})=\det(A).$

(v) deux matrices semblables ont même déterminant.

La propriété (iv) indique que les propriétés du déterminant relatives aux colonnes sont valables pour les lignes.

<!-- p. 4 -->
### 2 – Calcul pratique d'un déterminant

Commençons par le plus simple, le cas des matrices triangulaires (et donc, parmi elles, les matrices diagonales).

— Proposition 5.10 : Déterminant triangulaire

Si $A \in \mathcal{M}_{n}(\mathbb{K})$ est triangulaire alors $\det(A) = a_{1,1} \times a_{2,2} \times \cdots \times a_{n,n}$.

### Démonstration

Supposons $A$ triangulaire, mettons triangulaire supérieure. Par définition, $\det(A) = \sum_{\sigma \in \mathfrak{S}_n} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i),i}$. Le produit est nul dès lors qu'il existe $i_0$ tel que $\sigma(i_0) > i_0$. On montre par récurrence que :

$$
\forall i \in [ [ 1, n ] ], \quad \sigma (i) \leqslant i \quad \Longrightarrow \quad \forall i \in [ [ 1, n ] ], \quad \sigma (i) = i \quad c^{\prime} \text { est - à - dire } \quad \sigma = \text { id }
$$

## L6 p. 4, lignes 218-240
D'après le théorème précédent,

$$
\left| \begin{array}{ccccc} 1 & 2 & 5 & 6 & 9 \\ 3 & 4 & 7 & 8 & 10 \\ 0 & 0 & 2 & 6 & 5 \\ 0 & 0 & 3 & -1 & 7 \\ 0 & 0 & 0 & 0 & 8 \end{array} \right| = \left| \begin{array}{cc} 1 & 2 \\ 3 & 4 \end{array} \right| \times \left| \begin{array}{cc} 2 & 6 \\ 3 & -1 \end{array} \right| \times 8.
$$

Pour calculer certains déterminants, on pourra opérer sur les lignes et les colonnes pour faire apparaître des déterminants de matrices diagonales ou triangulaires (éventuellement par blocs).

Attention, les opérations du pivot de Gauss modifient le déterminant! (valable pour les lignes et les colonnes)

- $C_i \longleftrightarrow C_j$ : on multiplie le déterminant par -1.

- $C_i \leftarrow \lambda C_i$ : on multiplie le déterminant par $\lambda$.

- $C_i \leftarrow C_i + \sum_{j \neq i} \lambda_j C_j :$ le déterminant reste identique.

<!-- p. 5 -->
### Exercice 1

Calculer le déterminant de $\begin{bmatrix}2&-8&6&8\\ 3&-9&5&10\\ -3&0&1&-2\\ 1&-4&0&6\end{bmatrix}$.

Par opérations successives, on trouve—36. La famille des vecteurs colonnes de cette matrice est une base de $\mathbb{R}^{4}$.

## L6 p. 6, lignes 305-321
Théorème 5.14 : Formule d'inversion

Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Alors, $A \times \text{Com}(A)^{\top} = \text{Com}(A)^{\top} \times A = \det(A)I_{n}$.

En particulier, si A est inversible, $A^{-1} = \frac{1}{\det(A)} \text{Com}(A)^{\top}$.

Ce résultat joue davantage un rôle théorique que pratique dans le calcul de l'inverse d'une matrice.

Mais, très utile : si $ad - bc \neq 0$, alors $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ est inversible et $\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

### C – Déterminant d'un endomorphisme

- Théorème / Définition 5.15 : Déterminant d'un endomorphisme

Soit $f \in \mathcal{L}(E)$ avec $E$ un $\mathbb{K}$ -e.v. de dimension $n \in \mathbb{N}^*$. $\det(\mathrm{Mat}_{\mathcal{B}}(f))$ ne dépend pas de la base $\mathcal{B}$ choisie. On l'appelle déterminant de l'endomorphisme $f$ et on le note $\det(f)$.

Théorème 5.16

## L7 p. 2, lignes 65-83
Ainsi, $\det(A)$ est l'aire (algébrique) du parallélogramme engendré par ces deux vecteurs : cette aire est positive si la famille $(\vec{u},\vec{v})$ est directe, négative sinon. En particulier, $\det(I_{2})=1$ est l'aire du carré unité engendré par les vecteurs $\vec{i}$ et $\vec{j}$.

![Figure](figures/determinants-8-p2-1.jpg)

Exercise 1. Soit $\vec{u} = -\vec{i} + 2\vec{j}$ et $\vec{v} = 3\vec{i} + \vec{j}$.

Calculer l'aire du parallélogramme engendré par $\vec{u}$ et $\vec{v}$ et la mesure de l'angle orienté ( $\vec{u},\vec{v}$ ).

Théorème 2. (inverse d'une matrice carrée d'ordre 2) Soit $A = \left( \begin{array}{cc}a & b\\ c & d \end{array} \right)\in \mathcal{M}_2(\mathbb{K})$.

A est invertible ssi $\det(A)=ad-bc\neq0$. Dans ce cas, $A^{-1}=\frac{1}{ad-bc}\left(\begin{array}{cc}d & -b \\ -c & a\end{array}\right)$.

### 1.2 Cas des matrices carrées d'ordre 3 (n = 3)

Théorème 3. (et définition) Il existe une unique application det: $\mathcal{M}_{3}(\mathbb{K})\longrightarrow\mathbb{K}$ qui vérifie :

1. det est linéaire par rapport à chacune des colonnes de sa variable (trilinéaire);

2. en échangeant deux colonnes, on change le signe de la valeur de det (antisymétrique);

## L7 p. 3, lignes 112-153
Théorème 4. (et définition) Il existe une unique application det: $\mathcal{M}_{n}(\mathbb{K})\longrightarrow\mathbb{K}$ qui vérifie :

1. det est linéaire par rapport à chacune des colonnes de sa variable (n-linéaire);

2. en échangeant deux colonnes, on change le signe de la valeur de det (antisymétrique);

3. $\det(I_{n})=1.$

Propriété 1. Soit $A \in \mathcal{M}_n(\mathbb{K})$.

$$
1. S i \lambda \in \mathbb {K} a l o r s \det (\lambda A) = \lambda^{n} \det (A).
$$

2. Si A possède deux colonnes identiques ou une colonne nulle alors $\det(A)=0$.

<!-- p. 4 -->
• Si $A\in\mathcal{M}_n(\mathbb{K})$, $B\in\mathcal{M}_{n,p}(\mathbb{K})$, $C\in\mathcal{M}_p(\mathbb{K})$ et $M=\begin{pmatrix}A&B\\0&C\end{pmatrix}$ alors

Propriété 3. Soient $A, B \in \mathcal{M}_n(\mathbb{K})$. Alors on $a$: $\operatorname{det}(AB) = \operatorname{det}(A) \times \operatorname{det}(B) \quad et \quad \operatorname{det}(A^n) = [\operatorname{det}(A)]^n$, $\forall n \in \mathbb{N}$.

Propriété 2. Soit $\lambda \in \mathbb{K}^*$ et $\lambda_1, \ldots, \lambda_n \in \mathbb{K}$. Si $B$ se déduit de $A$

1. par la permutation $C_i \longleftrightarrow C_j (i \neq j)$ alors $\det(A) = -\det(B)$;

2. par la dilatation $C_i \longleftarrow \lambda C_i$ alors $\det(A) = \frac{1}{\lambda} \det(B)$;

3. par la transvection $C_i \longleftarrow C_i + \lambda C_j (i \neq j)$ alors $\det(A) = \det(B)$;

4. par l'opération $C_i \longleftarrow C_i + \sum_{\substack{j=1 \\ j \neq i}}^{n} \lambda_j C_j$ alors $\det(A) = \det(B)$.

Application : (déterminant d'une matrice triangulaire ou triangulaire par blocs, à savoir)

- Le déterminant d'une matrice triangulaire est le produit de ses coefficients diagonaux.

$$
A \in \mathcal {M}_{n} (\mathbb {K}), B \in \mathcal {M}_{n, p} (\mathbb {K}), C \in \mathcal {M}_{p} (\mathbb {K})
$$

$$
M = \left( \begin{array}{cc} A & B \\ 0 & C \end{array} \right)
$$

## L7 p. 4, lignes 159-202
$$
\Delta = \left| \begin{array}{cccc} 1 & 0 & 1 & 1 \\ 2 & -1 & 3 & 0 \\ -1 & 3 & 5 & 1 \\ 0 & 2 & 1 & -2 \end{array} \right|.
$$

Exercise 3. Calculer

### 2.2 Déterminant d'un produit de l'inverse ou d'une transposée

Théorème 5. (caractérisation de l'inversibilité) $A \in \mathcal{M}_n(\mathbb{K})$ est inversible $\text{ssi} \det(A) \neq 0$.

Si A est irreversible alors on a : $\det\left(A^{-1}\right)=\frac{1}{\det(A)}$.

Remarque : $\det(A)=0$ ssi la famille des colonnes de A est liée.

Exercise 4. Soit $u_{1} = (1,1,m)$, $u_{2} = (1,m,1)$, $u_{3} = (m,1,1)$, $\mathcal{H} = (u_{1},u_{2},u_{3})$ et $H = \operatorname{Vect}(\mathcal{H})$.

Pour quelles valeurs de m a-t-on $H = \mathbb{R}^{3}$ ? Préciser $H$ si ce n'est pas le cas.

<!-- p. 5 -->
Application : (déterminant de deux matrices semblables, à savoir)

Si deux matrices carrées sont semblables alors elles ont le même déterminant. (réciproque fausse)

Propriété 4. Pour toute matrice $A \in \mathcal{M}_{n}(\mathbb{K})$, on $a: \quad \det(A^{T}) = \det(A)$.

Conséquences : Le déterminant à les mêmes propriétés vis-à-vis des lignes que des colonnes :

1. multilinéarité : linéarité par rapport à chaque ligne de la matrice ;

2. antisymétrie : en échangeant deux lignes on change le signe du déterminant ;

3. si une ligne est nulle ou si deux lignes sont identiques, le déterminant est nul;

4. si on ajoute à une ligne une combinaison linéaire des autres, le déterminant est inchangé.

Ainsi, on peut calculer un déterminant par l'algorithme du pivot de Gauss sur les lignes.

Exercice 5. Calculer

$$
\Delta = \left| \begin{array}{ccccc} a & b & b & b & b \\ b & a & b & b & b \\ b & b & a & b & b \\ b & b & b & a & b \\ b & b & b & b & a \end{array} \right|.
$$

### 2.3 Développement par rapport à une colonne ou une ligne

## L8 p. 1, lignes 18-87
Notation : Cette application est notée det. Si $A = (a_{ij})$ est une matrice de $\mathcal{M}_{n}(\mathbb{K})$, son déterminant est noté de la manière suivante :

$$
\det (A) = \left| \begin{array}{ccc} a_{11} & \dots & a_{1 n} \\ & \cdot & \cdot \\ a_{n 1} & \dots & a_{n n} \end{array} \right|.
$$

### Propriétés du déterminant

Théorème 2.2 — Le déterminant d'une matrice ayant deux colonnes égales est nul.

Théorème 2.3 — Pour toute matrice $A$ de $\mathcal{M}_{n}(\mathbb{K})$ et tout scalaire $\lambda$ de $\mathbb{K}$, on a :

$$
\det (\lambda A) = \lambda^{n} \det (A)
$$

### ◆ Effet des opérations élémentaires

Théorème 2.4 — Le déterminant d'une matrice A de $\mathcal{M}_{n}(\mathbb{K})$ ne change pas, si à une colonne de A on ajoute une combinaison linéaire des autres colonnes de A.

### ♦ Déterminant d'une matrice triangulaire

Théorème 2.5 — Le déterminant d'une matrice triangulaire de $\mathcal{M}_{n}(\mathbb{K})$ est égal au produit des éléments diagonaux de cette matrice.

<!-- p. 2 -->
◆ Caractérisation des matrices inversibles

Théorème 2.6 — Soit $A \in \mathcal{M}_n(\mathbb{K})$. Les propositions suivantes sont équivalentes:

(i) $A$ est inversible;

(ii) le déterminant de $A$ est non nul, $\det(A) \neq 0$.

♦ Déterminant et produit de matrices

$$
\mathcal {M}_{n} (\mathbb {K})
$$

**Théorème 2.7** — Pour toutes matrices $A$ et $B$ de $\mathcal{M}_n(\mathbb{K})$, on a :

$$
\det (A B) = \det (A) \det (B)
$$

Corollaire 2.8 — Soit A une matrice inversible de $\mathcal{M}_{n}(\mathbb{K})$. On a :

$$
\boxed {\det (A^{-1}) = \frac {1}{\det (A)}}
$$

Corollaire 2.9 — Deux matrices semblables ont même déterminant.

♦ Déterminant et transposition

Théorème 2.10 — Une matrice et sa transposée ont même déterminant :

$$
\forall A \in \mathcal {M}_{n} (\mathbb {K}), \quad \det (A) = \det (A^{\top})
$$

Corollaire 2.11 — Le déterminant d'une matrice A de $\mathcal{M}_{n}(\mathbb{K})$ ne change pas, si à une ligne de $A$ on ajoute une combinaison linéaire des autres lignes de $A$.

### Calcul de déterminant

♦ Développement par rapport à la $j^{ième}$ colonne

Théorème 2.12 — Soit $A = (a_{ij})$ une matrice de $\mathcal{M}_n(\mathbb{K})$ et $j\in [1,n]$, on a :

$$

## L8 p. 4, lignes 162-188
$$
\det \left(u^{-1}\right) = (\det u)^{-1}.
$$

<!-- p. 5 -->
## Méthodes

### Comment agissent les opérations élémentaires sur le déterminant

Méthode 2.1 — On désigne par $L_{i}$ la $i^{ième}$ ligne d'une matrice $A$.

▶ L'opération élémentaire $L_{i} \leftrightarrow L_{j}, i \neq j$, multiplie le déterminant par -1.

▶ L'opération élémentaire $L_{i} \leftarrow \lambda L_{i}$, multiplie le déterminant par $\lambda$.

▶ L'opération élémentaire $L_{i} \leftarrow L_{i} + \lambda L_{j}, i \neq j$, laisse le déterminant invariant.

Les résultats sont analogues si on travaille sur les colonnes de la matrice.

Mise en œuvre : tous les exercices de ce chapitre.

Example 2.1 - Calculer $D = \begin{vmatrix} 1 & 2 & 3 \\ 4 & 9 & 6 \\ 7 & 8 & 9 \end{vmatrix}$.

▷ Les opérations $L_{2} \leftarrow L_{2} - 4L_{1}$ et $L_{3} \leftarrow L_{3} - 7L_{1}$ donnent: $D = \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & -6 \\ 0 & -6 & -12 \end{vmatrix}$.

$\triangleright$ L'opération $L_{3} \leftarrow L_{3} + 6L_{2}$ donne: $D = \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & -6 \\ 0 & 0 & -48 \end{vmatrix}$.

## L9 p. 16, lignes 841-906
$$
\det A = \det_{\mathcal {B}} \left(\operatorname{Mat}_{\mathcal {B}} (f)\right) = \det_{\mathcal {B}} \left(f \left(e_{1}\right), \dots , f \left(e_{n}\right)\right) = \det f.
$$

### 2 Propriétés

Proposition 29

Soit $(A,B)\in \mathcal{M}_n(\mathbb{IK})^2$ $P\in \mathcal{GL}_n(\mathbb{IK})$ et $\lambda \in \mathbb{IK}$. Alors:

- $\det(\lambda A) = \lambda^{n} \det A;$

- $\operatorname{det}(AB) = \operatorname{det} A \operatorname{det} B$ ;

- $\operatorname{det}(P^{-1}AP) = \operatorname{det}(A)$.

.Démonstration page 1008.

Principe de démonstration. Il suffit de considérer les endomorphismes de $\mathbb{K}^n$ canoniquement associés aux matrices $A$ et $B$.

**Proposition 30**

Une matrice $A \in \mathcal{M}_n(\mathbb{K})$ est inversible si, et seulement si, det $A \neq 0$ et alors :

$$
\det \left(A^{-1}\right) = (\det A)^{-1}.
$$

.Démonstration page 1009.

Principe de démonstration.

Utiliser une propriété similaire démontrée pour les endomorphismes.

<!-- p. 17 -->
### Remarque

L'application det induit donc un morphisme de groupes de $(\mathcal{GL}_n(\mathbb{K}),\times)$ vers $(\mathbb{K}^*,\times)$

### Proposition 31

L'application qui à une matrice carrée de taille n associe son déterminant est une forme n-linéaire alternée sur l'espace vectoriel des matrices lignes.

Démonstration. La formule :

$$
\det A = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) a_{\sigma (1), 1} a_{\sigma (2), 2} \dots a_{\sigma (n), n}
$$

montre que $A \mapsto \det A$ permet de définir une forme $n$ -linéaire sur l'espace vectoriel des matrices lignes, puisque dans tous les produits ci-dessus intervient un et un seul élément de chaque ligne de $A$. D'autre part, si deux lignes sont égales, alors la matrice n'est pas inversible et donc son déterminant est nul, ce qui prouve que cette forme $n$ -linéaire est alternée.

Remarque Par définition, $A \mapsto \det(A)$ est aussi une forme n-linéaire alternée sur l'espace vectoriel des matrices colonnes.

### Çorollaire 32

Étant donné une matrice $A \in \mathcal{M}_n(\mathbb{K})$, on a $\det A = \det\left(A^T\right)$.

Démonstration. Les applications :

$$
(C_{1}, \ldots , C_{n}) \mapsto \det (C_{1} \ldots C_{n}) \quad \text { et } \quad (C_{1}, \ldots , C_{n}) \mapsto \det \left( \begin{array}{c} C_{1}^{T} \\ \vdots \\ C_{n}^{T} \end{array} \right)
$$

sont des formes n-linéaires alternées non nulles sur l'espace vectoriel des matrices colonnes. Elles sont donc proportionnelles et il existe un scalaire $\lambda$ tel que :

## L9 p. 17, lignes 927-983
par permutation des termes dans le produit et, comme $s \mapsto s^{-1}$ est une bijection de $S_{n}$ sur lui-même, on peut effectuer le changement d'indice $[\sigma' = \sigma^{-1}]$ dans la somme.

<!-- p. 18 -->
### VI Calcul des déterminants

### 1 Opérations sur les lignes ou les colonnes

L'application qui à une matrice carrée associe son déterminant pouvant être vue comme une forme n-linéaire alternée sur l'espace vectoriel des matrices colonnes ou des matrices lignes, les propriétés des formes n-linéaires alternées permettent d'énon-cer les règles suivantes.

- Si une matrice a deux colonnes (ou deux lignes) identiques, son déterminant est nul.

- Si l'on échange deux colonnes (ou deux lignes) d'une matrice, on change son déterminant en son opposé.

- Si l'une des colonnes (respectivement lignes) d'une matrice est combinaison linéaire des autres colonnes (respectivement des autres lignes), alors son déterminant est nul.

- Si une matrice a une colonne (ou une ligne) nulle, son déterminant est nul.

- Le déterminant d'une matrice est inchangé si l'on ajoute à une colonne (respectivement à une ligne) une combinaison linéaire des autres colonnes (respectivement des autres lignes).

- Si l'on multiplie une colonne (ou une ligne) d'une matrice par un scalaire $\lambda$, son déterminant est multiplié par $\lambda$.

Par conséquent, si l'on multiplie par $\lambda$ tous les coefficients d'une matrice $n \times n$, son déterminant est multiplié par $\lambda^n$.

Point méthode Ces règles de transformation d'un déterminant permettent :

- soit de prouver qu'il est nul ;

- soit d'introduire dans une colonne (respectivement une ligne) un maximum de 0 afin d'utiliser avec profit les résultats qui vont suivre, à savoir développer par rapport à une ligne ou une colonne.

Ex. 17. Sans les calculer explicitement, justifions que les déterminants suivants sont nuls :

$$
\left| \begin{array}{ccc} 1 & 2 & 3 \\ 1 & 2 & 4 \\ 1 & 2 & 5 \end{array} \right|, \quad \left| \begin{array}{ccc} 2 & 1 & 2 \\ 1 & 3 & 1 \\ 0 & 0 & 0 \end{array} \right| \qquad \text {et} \qquad \left| \begin{array}{ccc} 1 & 2 & 3 \\ 2 & 3 & 4 \\ 3 & 4 & 5 \end{array} \right|.
$$

Le premier déterminant est nul, puisque la matrice a deux colonnes proportionnelles. Le second aussi, puisque la troisième ligne est nulle.

Enfin, le troisième est nul car la deuxième ligne est la demi-somme des deux autres.

Ex. 18. Soit $A \in \mathcal{A}_{2n+1}(\mathbb{K})$ une matrice antisymétrique. Alors :

$$
\det (A) = \det (A^{T}) = \det (-A) = (-1)^{2 n + 1} \det (A) = -\det (A),
$$

donc det(A) = 0.

<!-- p. 19 -->
### 2 Développement suivant une colonne ou une ligne

On suppose dans cette partie $n \geqslant 2$.

## L9 p. 19, lignes 990-1012
$$

Alors det $A = a_{n,n}$ det $A'$.

.Démonstration page 1009.

Principe de démonstration. On utilise la formule de la proposition 26 de la page 995 en distinguant les permutations $\sigma$ telles que $\sigma(n) = n$ des autres.

Çorollaire 34

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}$ une matrice triangulaire de $\mathcal{M}_n(\mathbb{K})$. Alors on a :

$$
\det A = \prod_{i = 1}^{n} a_{i, i}.
$$

Démonstration.

- Comme le déterminant d'une matrice est égal au déterminant de sa transposée, il suffit de démontrer le résultat pour les matrices triangulaires inférieures.

- Si $A$ est triangulaire inférieure, la proposition précédente nous donne :

$$

## L9 p. 22, lignes 1167-1191
Corollaire 40

Pour toute matrice $A \in \mathcal{GL}_n(\mathbb{K})$, on a :

$$
A^{-1} = \frac {1}{\det A} \operatorname{Com} (A)^{T}.
$$

Ex. 20.

Si $A = \left( \begin{array}{cc} a & c \\ b & d \end{array} \right)$ est une matrice inversible, alors il est utile de retenir que :

$$
A^{-1} = \frac {1}{a d - b c} \left( \begin{array}{cc} d & -c \\ -b & a \end{array} \right).
$$

Remarque En pratique, à l'exception de ce cas des matrices $2 \times 2$, on utilise rarement la formule précédente pour inverser une matrice. La plupart du temps, il est préférable de résoudre un système linéaire. Néanmoins cette formule peut être utile pour résoudre des questions d'ordre théorique.

<!-- p. 23 -->

## L9 p. 28, lignes 1574-1608
ce qui prouve le résultat.

Proposition 24 Soit $\mathcal{B}=(e_{i})_{1\leqslant i\leqslant n}$ une base de $E$. On a :

$$
\begin{array}{c} \det (\lambda f) = \det_{\mathcal {B}} \bigl (\lambda f (e_{1}), \ldots , \lambda f (e_{n}) \bigr) = \lambda^{n} \det_{\mathcal {B}} \bigl (f (e_{1}), \ldots , f (e_{n}) \bigr) = \lambda^{n} \det f. \\ \det (f \circ g) = \det_{\mathcal {B}} \biggl ((f \circ g) (e_{1}), \ldots , (f \circ g) (e_{n}) \biggr) \\ = \det_{\mathcal {B}} \biggl (f \bigl (g (e_{1}) \bigr), \ldots , f \bigl (g (e_{n}) \bigr) \biggr) = \det (f) \det_{\mathcal {B}} \bigl (g (e_{1}), \ldots , g (e_{n}) \bigr) = \det f \det g. \end{array}
$$

Proposition 29 Soit $f$ et $g$ les endomorphismes de $\mathbb{K}^{n}$ canoniquement associés à $A$ et $B$.

- La matrice de $\lambda f$ dans la base canonique de $\mathbb{K}^n$ est $\lambda A$ et l'on a :

$$
\det (\lambda A) = \det (\lambda f) = \lambda^{n} \det f = \lambda^{n} \det A.
$$

- La matrice de $f \circ g$ dans la base canonique de $\mathbb{K}^{n}$ est $AB$ et l'on a :

$$
\det (A B) = \det (f \circ g) = \det f \det g = \det A \det B.
$$

- On applique le résultat précédent :

$$
\det (P^{-1} A P) = \det (P^{-1} A) \det (P) = \det (P) \det (P^{-1} A) = \det (P P^{-1} A) = \det (A).
$$

<!-- p. 29 -->
Proposition 30 Soit f l'endomorphisme de $\mathbb{K}^{n}$ canoniquement associé à $A$.

On sait déjà que det $A = \det f$ et que $A$ est inversible si, et seulement si, $f$ est bijectif. Grâce au résultat précédent, on en déduit que $A$ est inversible si, et seulement si, $\det A \neq 0$. La proposition 29 de la page 996 permet alors d'écrire :

$$
\det A \det \left(A^{-1}\right) = \det I_{n} = 1,
