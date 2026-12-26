# Dossier de la partie III

## Plan

I. Déterminant d'une matrice carrée
II. Propriétés du déterminant
III. Calcul et applications des déterminants
  A. Développement suivant une ligne ou une colonne
    1. Mineurs et cofacteurs
    2. Rangée réduite au coefficient diagonal
    3. Formules de développement
    4. Matrices triangulaires par blocs
  B. Méthodes de calcul
    1. Stratégie générale
    2. Méthode du pivot
    3. Rangées de somme constante
    4. Récurrence sur la taille
    5. Déterminant de Vandermonde
  C. Comatrice, systèmes et rang
    1. Comatrice et formule d'inversion
    2. Règle de Cramer
    3. Mineurs et rang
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
| I, III | matrice extraite sans la ligne i et la colonne j | $A_{i,j}$ | A_{ij}, A' |
| III | mineur (sans signe) | $\Delta_{i,j}$ | det A_{ij}, Δ^A_{kj}, Δ_{ij}(A) |
| III | cofacteur | $(-1)^{i+j}\Delta_{i,j}$ | C_{ij}, Δ avec signe de L1 |
| III | comatrice | $\mathrm{Com}(A)$ | C, com(A), Ã |
| III | matrice de Cramer | $A^{(j)}$ | A_j |
| III | déterminants d'une suite de matrices | $D_n$ | Δ_n, u_n |
| III | déterminant de Vandermonde | $V(x_0,\ldots,x_n)$ | V_n(x_1, …, x_n) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | toutes | Écrire le déterminant $\det(A)$ ; garder les barres pour les tableaux. |
| D2 | toutes | R8 | Définition retenue : linéaire par rapport à chaque colonne, antisymétrique, valeur 1 en $I_n$ (programme). La version alternée est équivalente par R10. |
| D11 | III | R86 | Convention : mineur $\Delta_{i,j}$ sans signe, cofacteur avec signe. L1 inclut le signe dans le mineur : réécrire ses formules. |
| D12 | III | R87 | Le premier signe + est en haut à gauche (L3 écrit « à droite » par erreur). |
| D13 | III | R93 | Dans L9, le dernier vecteur de $D_{i,j}$ est $e_i$ et non $e_j$ (voir L2). |
| D14 | III | R104 | C2 : le déterminant triangulaire par blocs est le produit des déterminants des blocs diagonaux, pas des coefficients diagonaux. |
| D15 | III | R129 | C1 : pour la matrice antidiagonale de taille n, le déterminant vaut $(-1)^{n(n-1)/2}$. L1 écrit la même formule en taille n+1. |
| D16 | III | R117 | La dernière étape de L3 est $C_3\leftarrow C_3+\frac{2}{3}C_2$ ; avec $3C_3+2C_2$ il faudrait diviser par 3. |
| D17 | III | R132,R133,R130 | Convention de L9 : puissances en lignes, scalaires $x_0,\ldots,x_n$ ; la version de L5 et L2 en est la transposée. L'initialisation peut se faire en $n=0$. |
| D18 | III | R148,R149 | Énoncer R148 avant R149. Dans L4, les vecteurs $v_j$ sont indexés par $1\leqslant j\leqslant p$. |
| D19 | III, VI | R104,R264 | Première preuve en III par un produit de matrices ; la preuve par les formes alternées est en VI. |
| D20 | III | R142 | Rappel : « système de Cramer » (A inversible) est au programme, les formules de Cramer non. |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l38-100 | K est un corps (R ou C), matrices de M_n(K) |
| L2:l333-449,l718-776 | n est supérieur ou égal à 2 |
| L3:l47-399 | matrices carrées de M_n(K), n entier non nul |
| L4:l13-1066 | K est un corps commutatif, en pratique R ou C |
| L4:l721-777 | C est la comatrice de A (à ne pas confondre avec une colonne) |
| L4:l802-855 | A_j est la matrice A dont la colonne j est remplacée par B ; det A non nul |
| L5:l489-544 | A dans M_n(K), colonnes C_1 à C_n, B_n base canonique de K^n |
| L6:l96-351 | E est un K-espace vectoriel de dimension finie n non nulle |
| L7:l20-226 | K = R ou C, n supérieur ou égal à 2 |
| L8:l4-96 | K = R ou C, n supérieur ou égal à 2 |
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
R49 Deux colonnes égales : déterminant nul
R50 Colonne nulle : déterminant nul
R51 Colonne combinaison linéaire des autres : déterminant nul
R53 Ajouter à une colonne une combinaison linéaire des autres
R54 Multiplier une colonne par lambda
R55 Échanger deux colonnes
R58 Matrices équivalentes par colonnes : nullité simultanée
R59 Déterminant de lambda A
R61 Déterminant d'une matrice triangulaire
R63 Déterminants des matrices élémentaires, produit par une matr
R65 Une application linéaire et antisymétrique est proportionnel
R66 Déterminant d'un produit
R69 Déterminant d'une puissance entière naturelle
R70 Inversibilité et déterminant de l'inverse
R72 Déterminant nul équivaut à colonnes liées
R74 Puissances relatives d'une matrice inversible
R75 Inversibilité et inverse d'une matrice de taille 2
R79 Deux matrices semblables ont même déterminant
R82 Déterminant de la transposée
R84 Mêmes règles pour les lignes que pour les colonnes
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

## Erreurs des sources déjà repérées

ERREUR | R117 | - | L3 p.12 | C3 remplacée par 3C3 + 2C2 sans facteur | C3 + (2/3)C2 | valeur finale -9 vérifiée
ERREUR | R149 | - | L4 p.19 | vj défini pour j de 1 à n | j de 1 à p | famille de p vecteurs

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R86 | Matrice extraite, mineur et cofacteur | définition | L1:l70-76,L2:l396-398,L2:l420,L3:l362-378,L4:l630-647,L5:l551-555,L6:l243-249,L7:l204-210,L8:l83-91,L9:l1061-1069 | III.A.1 | mixte |
| R87 | Tableau des signes des cofacteurs | remarque | L1:l181-185,L3:l384-388,L4:l665-671,L5:l559,L5:l563-565 | III.A.1 | mixte |
| R88 | Calcul de deux cofacteurs | exemple | L4:l649-663 | III.A.1 | garder L4 |
| R89 | Mineur et cofacteur de position (2,3) | exemple | L6:l255-259 | III.A.1 | garder L6 |
| R90 | Dernière ligne nulle sauf le coefficient diagonal | proposition + preuve | L2:l333-347,L2:l718-732 | III.A.2 | garder L2 |
| R91 | Dernière colonne nulle sauf le coefficient diagonal | corollaire + preuve | L2:l349-359,L9:l982-996 | III.A.2 | garder L2 |
| R92 | Déterminant triangulaire par récurrence | preuve | L2:l369-379,L9:l1006-1016 | III.A.2 | autre preuve de R61 |
| R93 | Développement suivant une ligne ou une colonne | théorème + preuve | L1:l78-88,L1:l179,L2:l400-408,L2:l410-418,L2:l734-776,L3:l362-378,L3:l390,L4:l626,L4:l673-687,L5:l547,L5:l567-581,L6:l241,L6:l263-272,L7:l204-210,L8:l83-91,L8:l94-96,L9:l1071-1079,L9:l1081-1089,L9:l1637-1678 | III.A.3 | mixte |
| R94 | Développement en ramenant le coefficient en première position | preuve | L5:l527-544 | III.A.3 | autre preuve de R93 |
| R95 | Développement par la formule d'existence et la transposée | preuve | L4:l690 | III.A.3 | autre preuve de R93 |
| R96 | Tailles 2 et 3 retrouvées par développement | exemple | L1:l163-171,L1:l173-177,L1:l179,L2:l439-449,L3:l395,L3:l636-638,L4:l692-698 | III.A.3 | mixte |
| R97 | Développement suivant la troisième colonne avec un paramètre | exemple | L2:l431-435 | III.A.3 | garder L2 |
| R98 | Développements successifs en taille 4 | exemple | L4:l700-712 | III.A.3 | garder L4 |
| R99 | Développement suivant la première colonne, matrice 1 à 9 | exemple | L5:l583-591 | III.A.3 | garder L5 |
| R100 | Développement suivant une ligne presque nulle | exemple | L6:l280-288 | III.A.3 | garder L6 ; à compléter : calcul intermédiaire |
| R101 | Déterminant polynomial en x | exemple | L6:l290 | III.A.3 | garder L6 ; à compléter : justification du degré |
| R102 | Développement en taille 3 (D1) | exemple | L3:l395,L3:l620-622 | III.A.3 | garder L3 |
| R103 | Déterminant triangulaire par développements | preuve | L6:l274-278 | III.A.3 | autre preuve de R61 |
| R104 | Déterminant triangulaire par blocs | théorème + preuve | L1:l153,L5:l446-450,L6:l190-202,L6:l206-214,L7:l129,L7:l147-157 | III.A.4 | garder L6 ; à compléter : déterminants des deux facteurs par développement |
| R105 | Pas de formule produit en croix pour quatre blocs | mise en garde | L6:l204 | III.A.4 | garder L6 ; à compléter : contre-exemple |
| R106 | Une matrice triangulaire, une matrice par blocs | exemple | L5:l480-484 | III.A.4 | garder L5 |
| R107 | Matrice triangulaire par blocs de taille 5 | exemple | L6:l216-222 | III.A.4 | garder L6 ; à compléter : valeur 320 |
| R108 | Choisir et enchaîner les techniques de calcul | méthode | L1:l147-161,L1:l188-190,L1:l192-206,L1:l252,L2:l426,L3:l380-382,L3:l397-399,L7:l215-222,L8:l192-202,L9:l1095 | III.B.1 | mixte |
| R109 | Coût du développement, intérêt du pivot | remarque | L4:l714-716,L5:l593 | III.B.1 | mixte |
| R110 | Opérations puis développement en taille 4 | exemple | L5:l595-603 | III.B.1 | garder L5 |
| R111 | Un déterminant de taille 4 calculé de deux façons (D2) | exemple | L3:l395,L3:l397-399,L3:l624-632,L3:l641-643 | III.B.1 | garder L3 |
| R112 | Calcul par triangulation | méthode | L1:l255-259,L1:l265,L3:l253-256,L6:l224 | III.B.2 | mixte |
| R113 | Pivot de Gauss écrit avec les matrices élémentaires | méthode | L4:l462-476 | III.B.2 | garder L4 |
| R114 | Triangulation par les lignes, valeur -9 | exemple | L1:l267-271 | III.B.2 | garder L1 |
| R115 | Une opération sur les colonnes | exemple | L3:l231-235,L3:l577 | III.B.2 | garder L3 ; à compléter : valeur -11 |
| R116 | Suite d'opérations sur les colonnes, valeur -6 | exemple | L3:l231-235,L3:l579-583 | III.B.2 | garder L3 |
| R117 | Gauss-Jordan sur les colonnes, valeur -9 | exemple | L3:l258,L3:l585-591 | III.B.2 | garder L3 |
| R118 | Pivot sur les colonnes, valeur 165 | exemple | L4:l478-484 | III.B.2 | garder L4 |
| R119 | Pivot sur les lignes en taille 4, valeur 2 | exemple | L5:l513-517 | III.B.2 | garder L5 |
| R120 | Déterminant de taille 4, valeur -36 | exemple | L6:l235-239 | III.B.2 | garder L6 ; à compléter : calcul |
| R121 | Triangulation par les lignes, valeur -48 | exemple | L8:l184-190 | III.B.2 | garder L8 |
| R122 | ad - bc retrouvé par opérations sur les colonnes | exemple | L3:l258,L3:l594-606 | III.B.2 | garder L3 |
| R123 | Rangées de somme constante | méthode | L5:l519,L7:l224,L8:l192-202 | III.B.3 | mixte |
| R124 | Matrice de coefficients a et b en taille 3 | exemple | L5:l521-525 | III.B.3 | garder L5 |
| R125 | Déterminant 0, a, b, c en taille 4 | exemple | L3:l634,L8:l206-221 | III.B.3 | garder L8 |
| R126 | Établir une relation de récurrence sur la taille | méthode | L1:l273-283,L7:l226 | III.B.4 | mixte |
| R127 | Matrice tridiagonale de uns | exemple | L1:l285-307 | III.B.4 | garder L1 |
| R128 | Matrice tridiagonale 3, 2, 1 | exemple | L5:l605-609 | III.B.4 | garder L5 ; à compléter : développement donnant la récurrence |
| R129 | Matrice antidiagonale de uns | exemple | L1:l335-352,L3:l91,L3:l547-555,L3:l557-561 | III.B.4 | contradiction C1 ; garder L1 |
| R130 | Vandermonde de taille 3, forme factorisée | exemple | L2:l381-392,L9:l1018-1054,L9:l1122 | III.B.5 | mixte |
| R131 | Déterminant de Vandermonde | définition | L9:l1099-1107 | III.B.5 | garder L9 |
| R132 | Valeur du déterminant de Vandermonde | proposition + preuve | L5:l669-683,L9:l1110-1120,L9:l1680-1718 | III.B.5 | garder L9 |
| R133 | Inversibilité de la matrice de Vandermonde | corollaire + preuve | L5:l667,L9:l1124-1134 | III.B.5 | mixte |
| R134 | Vandermonde et polynômes de Lagrange | remarque | L9:l1136-1144 | III.B.5 | garder L9 |
| R135 | Comatrice | définition | L4:l721-727,L5:l557,L6:l251-253,L9:l1149-1151 | III.C.1 | mixte ; HP PT/PTSI |
| R136 | Comatrice d'une matrice de taille 3 | exemple | L5:l561 | III.C.1 | garder L5 ; HP PT/PTSI |
| R137 | Comatrice de la matrice 1 à 9 | exemple | L6:l261 | III.C.1 | garder L6 ; HP PT/PTSI |
| R138 | Produit d'une matrice et de la transposée de sa comatrice | théorème + preuve | L4:l747-777,L5:l614,L5:l616-624,L6:l303-309,L9:l1153-1165,L9:l1721-1747 | III.C.1 | mixte ; HP PT/PTSI |
| R139 | Inverse par la comatrice | corollaire | L4:l729-735,L4:l747-777,L5:l614,L6:l303-309,L9:l1167-1173 | III.C.1 | mixte ; HP PT/PTSI |
| R140 | Inverse d'une matrice de taille 3 par la comatrice | exemple | L4:l737-745 | III.C.1 | garder L4 ; HP PT/PTSI |
| R141 | Usage pratique et théorique de la formule d'inversion | remarque | L5:l628,L6:l311,L9:l1189 | III.C.1 | mixte ; HP PT/PTSI |
| R142 | Règle de Cramer | théorème + preuve | L4:l802-836,L4:l838-855 | III.C.2 | garder L4 ; HP PT/PTSI |
| R143 | Système de taille 3 résolu par Cramer | exemple | L4:l857-885 | III.C.2 | garder L4 ; HP PT/PTSI |
| R144 | Intérêt de la règle de Cramer | remarque | L4:l887 | III.C.2 | garder L4 ; HP PT/PTSI |
| R145 | Mineur d'ordre k d'une matrice rectangulaire | définition | L4:l934-938 | III.C.3 | garder L4 |
| R146 | Mineurs d'une matrice à trois lignes et quatre colonnes | exemple | L4:l940-958 | III.C.3 | garder L4 |
| R147 | Rang d'une matrice | définition | L4:l962-966 | III.C.3 | garder L4 |
| R148 | Famille libre de p vecteurs et mineur d'ordre p | théorème + preuve | L4:l1011-1015,L4:l1017-1066 | III.C.3 | garder L4 |
| R149 | Rang et ordre maximal d'un mineur non nul | théorème + preuve | L4:l968-972 | III.C.3 | garder L4 ; à compléter : preuve par R148 |
| R150 | Rang d'une matrice selon un paramètre | exemple | L4:l975-999 | III.C.3 | garder L4 |
| R151 | Rang de la transposée | proposition + preuve | L4:l1003-1007 | III.C.3 | garder L4 |

# Extraits des sources

## L1 p. 3, lignes 62-96
- pour toute matrice $A \in \mathcal{M}_n(\mathbb{K})$ et tout scalaire $\lambda \in \mathbb{K}$, $\operatorname{Det}(\lambda \cdot A) = \lambda^n \cdot \operatorname{Det}(A)$

- pour toute matrice $A \in \mathcal{M}_{n}(\mathbb{K})$, $\operatorname{Det}(^{t}A) = \operatorname{Det}(A)$

Remarque : on n'a aucune formule, en général, pour Det $(A + B)$.

### Développement suivant une ligne ou une colonne

Définition : $A = (a_{ij})_{1 \leqslant i, j \leqslant n} \in \mathcal{M}_n(\mathbb{K})$ une matrice carrée d'ordre $n$. On appelle mineur d'indices $(i_0, j_0)$, le nombre :

$$
\Delta_{i_{0} j_{0}} = (-1)^{i_{0} + j_{0}} \cdot \operatorname{Det} \left(A_{i_{0} j_{0}}\right),
$$

où $A_{i_0j_0}$ est la matrice carrée d'ordre n-1 obtenue à partir de la matrice A, en supprimant sa $i_0^{i\text{ème}}$ ligne et sa $j_0^{i\text{ème}}$ colonne.

Théorème 20.3.— Développement par une ligne ou une colonne —. Soit $A = (a_{i,j})_{1 \leqslant i,j \leqslant n} \in \mathcal{M}_n(\mathbb{K})$ et $(i_0, j_0) \in [[1, n]]^2$,

$$
\bullet \quad \operatorname{Det} (A) = \sum_{j = 1}^{n} a_{i_{0}, j} \Delta_{i_{0}, j}
$$

$$
\operatorname{Det} (A) = \sum_{i = 1}^{n} a_{i, j_{0}} \Delta_{i, j_{0}}
$$

<!-- p. 4 -->
Proposition 20.4.— Déterminant d'une matrice triangulaire —. Soit $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$ $\mathcal{M}_n(\mathbb{K})$ une matrice triangulaire (supérieure ou inférieure) d'ordre $n$. Alors

$$
\boxed {\operatorname{Det} (A) = a_{1, 1} \times a_{2, 2} \times \dots \times a_{n, n} = \prod_{i = 1}^{n} a_{i, i}}

## L1 p. 5, lignes 139-214
- $f$ est un automorphisme ssi $\operatorname{Det}(f) \neq 0$, et dans ce cas, $\operatorname{Det}(f^{-1}) = \operatorname{Det}(f)^{-1}$.

- $A$ est inversible $\operatorname{ssi}\operatorname{Det}(A)\neq 0$, et dans ce cas, $\operatorname{Det}(A^{-1}) = \operatorname{Det}(A)^{-1}$.

<!-- p. 6 -->
## Méthodes

### Calcul pratique de déterminants

Pour calculer le déterminant d'une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$, plusieurs méthodes sont possibles que nous allons détailler ci-après.

▶ Si $A \in \mathcal{M}_{2}(\mathbb{K})$ vous effectuez un produit en croix.

▶ Si A est triangulaire (ou triangulaire par blocs) son déterminant est le produit des coefficients diagonaux.

▶ Sinon, on dispose de deux méthodes explicites :

$\triangleright$ par opérations élémentaires sur les lignes ou les colonnes, on triangule la matrice $A$,

$\triangleright$ par développement, on développe Det $(A)$ suivant une rangée i.e. une ligne ou une colonne.

Pour calculer un déterminant $\Delta_{n}$ d'ordre $n\in\mathbb{N}^{\star}$, on peut aussi utiliser une méthode implicite. En développant par rapport à une ligne ou une colonne, on met en évidence une relation de récurrence entre $\Delta_{n}$ et $\Delta_{n-1}$ ou $\Delta_{n-2}$. ( $\Delta_{n}$ ) apparaît ainsi comme le terme général d'une suite récurrente.

### Développement suivant une ligne ou une colonne

Étant donné une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$, le théorème 20.3 permet de développer Det (A) suivant une rangée (une ligne ou une colonne) de $A$.

1. Si A est une matrice carrée d'ordre 2, on obtient Det A comme un produit en croix des coefficients. Ainsi, en développant suivant sa première colonne :

$$
\operatorname{Det} (A) = \left| \begin{array}{cc} a_{11} & a_{1, 2} \\ a_{2, 1} & a_{2, 2} \end{array} \right| = a_{1, 1} \times a_{2, 2} - a_{2, 1} \times a_{1, 2}
$$

2. Si A est une matrice carrée d'ordre 3, le théorème 20.3 permet de développer (ici par rapport à la dernière colonne) comme une combinaison linéaire de 3 déterminants d'ordre 2 :

$$
\begin{array}{r l} \left| \begin{array}{l l l} a_{1, 1} & a_{1, 2} & a_{1, 3} \\ a_{2, 1} & a_{2, 2} & a_{2, 3} \\ a_{3, 1} & a_{3, 2} & a_{3, 3} \end{array} \right| & = + a_{1, 3} \cdot \left| \begin{array}{l l l} a_{1, 1} & a_{1, 2} & a_{1, 3} \\ a_{2, 1} & a_{2, 2} & a_{2, 3} \\ a_{3, 1} & a_{3, 2} & a_{3, 3} \end{array} \right | - a_{2, 3} \cdot \left| \begin{array}{l l l} a_{1, 1} & a_{1, 2} & a_{1, 3} \\ a_{2, 1} & a_{2, 2} & a_{2, 3} \\ a_{3, 1} & a_{3, 2} & a_{3, 3} \\\end{array} \right| + a_{3, 3} \cdot \left| \begin{array}{l l l} a_{1, 1} & a_{1, 2} & a_{1, 3} \\ a_{2, 1} & a_{2, 2} & a_{2, 3} \\ a_{3, 1} & a_{3, 2} & a_{3, 3} \}\\ \end{array} \right| \\ & = + a_{1, 3} \cdot \left| \begin{array}{l l} a_{2, 1} & a_{2, 2} \\ a_{3, 1} & a_{3, 2} \\\end{array} \right| - a_{2, 3} \cdot \left| \begin{array}{l l} a_{1, 1} & a_{1, 2} \\ a_{3, 1} & a_{3, 2} \\\end{array} \right| + a_{3, 3} \cdot \left| \begin{array}{l l} a_{1, 1} & a_{1, 2} \\ a_{2, 1} & a_{2, 2} \\\end{array} \right| \end{array}
$$

Plus généralement, vous pouvez développer un déterminant $3 \times 3$ par rapport à la rangée (ligne ou colonne) de votre choix : chaque coefficient $a_{i,j}$ de la rangée, affecté du bon signe $(-1)^{i+j}$, est multiplié par le déterminant de la matrice $A_{i,j}$ obtenue en rayant la ligne et la colonne du coefficient $a_{i,j}$.

Remarque : pour s'y retrouver en ce qui concerne les signes, on utilise le tableau de signes

$$
\left| \begin{array}{ccc} + & - & + \\ - & + & -\\ + & - & + \end{array} \right|
$$

<!-- p. 7 -->
3. Dans le cas d'une matrice carrée d'ordre $n \geqslant 3$, le théorème 20.3 donne Det (A) comme une combinaison linéaire de n déterminants d'ordre n - 1 : on peut donc itérer ce processus pour ce ramener à des calculs de déterminants d'ordre 2.

À chaque étape, on prendra soin de choisir une rangée avec un maximum de coefficients nuls pour limiter les calculs ! Au besoin, on pourra même effectuer des opérations sur les lignes ou les colonnes des déterminants successifs de façon à faire apparaître des coefficients nuls.

La fiche méthode qui suit résume cet algorithme de calcul :

### Méthode 20.1.— Comment calculer le déterminant d'une matrice carrée

En pratique, pour calculer le déterminant d'une matrice A carrée d'ordre n :

1 Effectuer des manipulations sur lignes ou colonnes pour faire apparaître des zéros.

② Développer par rapport à une ligne ou une colonne comportant un maximum de zéros.

→ On se ramène ainsi à des déterminants avec une ligne et une colonne de moins.

③ Reprendre à l'étape ① jusqu'à se ramener à des déterminants de taille $2 \times 2$.

Mise en œuvre : exercice 20.3, exercice 20.4, exercice 20.5.

### Opérations élémentaires sur les lignes ou les colonnes d'un déterminant

La définition de l'application $A \mapsto \operatorname{Det}(A)$ comme forme $n$ -linéaire alternée sur les colonnes de $A$ conduisent aux règles de calcul suivantes :

### Méthode 20.2.— Comment manipuler les lignes ou colonnes d'un déterminant

Soit $A \in \mathcal{M}_n(\mathbb{K})$, notons $C_1, \ldots, C_n$ ses colonnes et $\operatorname{Det}(A) = \operatorname{Det}(C_1, \ldots, C_n)$.

## L1 p. 7, lignes 244-315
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

Calcul par récurrence

Méthode 20.3.— Comment calculer un déterminant d'ordre n

On considère une suite de déterminants $\Delta_{n}$ d'ordre $n\in\mathbb{N}^{\star}$. Pour obtenir l'expression de $\Delta_{n}$ en fonction de $n$, une méthode consiste à démontrer que $\Delta_{n}$ est le terme général d'une suite récurrente.

① Soit $n \in N^{\star}$, arbitraire. On développe $\Delta_{n}$ suivant une ligne ou une colonne afin de mettre en évidence une relation de récurrence entre $\Delta_{n}$ et $\Delta_{n-1}$.

Il est parfois nécessaire de développer suivant une deuxième ligne ou colonne pour avoir une relation de récurrence entre $\Delta_{n}$, $\Delta_{n-1}$ et $\Delta_{n-2}$.

② La relation de récurrence ainsi obtenue et les valeurs initiales $\Delta_{1}, \Delta_{2}$, permettent d'obtenir l'expression de $\Delta_{n}$ en fonction de $n$.

Exemple : pour tout entier $n \geqslant 1$, on note $A_{n}$ la matrice dans $\mathcal{M}_{n}(\mathbb{R})$ ne comportant que des 0, sauf ceux situés sur la diagonale, ceux situés juste au dessus de la diagonale et ceux situés juste en dessous de la diagonale, tous ces coefficients valant 1. Calculons le déterminant de la matrice $A_{n}$.

Notons pour tout $n \geqslant 1$, le nombre $u_{n} = \operatorname{Det} A_{n}$. Lorsque n vaut 1, on a: $A_{1} = (1)$ et $u_{1} = 1$.
Lorsque n vaut 2, on a: $A_{2}=\left(\begin{array}{cc}1 & 1\\ 1 & 1\end{array}\right)$ et $u_{2}=0$.

<!-- p. 9 -->
Pour $n \geqslant 3$, en développant le déterminant $\operatorname{Det}(A_n)$ par rapport à la première colonne, on obtient :

$$
u_{n} = u_{n - 1} - \left| \begin{array}{ccccc} 1 & 0 & 0 & \dots & 0 \\ 1 & 1 & 1 & \ddots & \vdots \\ 0 & 1 & \ddots & \ddots & 0 \\ \vdots & & \ddots & \ddots & 1 \\ 0 & \dots & 0 & 1 & 1 \end{array} \right|_{n - 1}.
$$

Notation : comme dans le calcul ci-dessus, il est commode d'indiquer en indice l'ordre d'un déterminant.

En développant maintenant le dernier déterminant par rapport à la première ligne, celui-ci vaut $u_{n-2}$. On dispose finalement de la formule de récurrence linéaire d'ordre 2 :

$$
u_{1} = 1, \quad u_{2} = 0 \quad \text { et } \quad \forall n \geqslant 3, \quad u_{n} = u_{n - 1} - u_{n - 2}.
$$

On adopte directement la méthode de l'équation caractéristique associée au polynôme : $P(X) = X^{2} - X + 1$. Tous calculs faits, on aboutit à : $u_{n} = \cos\left(\frac{n\pi}{3}\right) + \frac{1}{\sqrt{3}} \cdot \sin\left(\frac{n\pi}{3}\right)$.

Il s'agit toujours d'un entier, puisque les matrices $A_{n}$ sont à coefficients entiers, et la suite $(u_{n})_{n\in\mathbb{N}^{*}}$ est 6-périodique, ce qui n'était a priori difficilement imaginable!

### Exploitation des déterminants

Le déterminant d'une matrice carrée est une valeur numérique qui permet d'apporter des réponses à des questions qualitatives. Plus précisément, on sera la plupart du temps intéressé par la nullité ou pas d'un déterminant, ce qui renforce l'intérêt du calcul du déterminant par triangulation, méthode qui permet d'obtenir l'expression du déterminant sous forme factorisée.

### Méthode 20.4.— Comment utiliser les déterminants en algèbre linéaire

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$ rapporté à une base $\mathcal{B} = (e_1, \ldots, e_n)$, $(a_1, \ldots, a_n)$ une famille de vecteurs de $E$ et $f: E \to E$ un endomorphisme de $E$.

## L1 p. 9, lignes 327-352
### Mise en œuvre : exercice 20.2

Exemple : soit n un entier naturel. On définit l'application $f: P(X) \mapsto X^{n} \cdot P(\frac{1}{X})$ sur l'espace $E = \mathbb{R}_{n}[X]$. Montrons que f est un automorphisme de E.

On vérifierait tout d'abord que la formule proposée est encore un polynôme de degré inférieur ou égal à n et que f est linéaire.

La matrice A représentant l'endomorphisme f selon la base canonique $\mathcal{B} = (1, X, \cdots, X^{n})$ de $R_{n}[X]$ est la matrice $A \in \mathcal{M}_{n+1}(\mathbb{R})$ ne comportant pratiquement que des zéros avec une diagonale de 1 partant du coin bas-gauche vers le coin opposé. Il ne reste plus qu'à calculer DetA ...

<!-- p. 10 -->
On pose $\Delta_{n+1}$ le déterminant de la matrice $A\in\mathcal{M}_{n+1}(\mathbb{R})$ ci-contre. On en déduit par développement par rapport à la dernière colonne :

$$
\Delta_{n + 1} = (-1)^{n + 2} \cdot \Delta_{n} = (-1)^{n} \cdot \Delta_{n}.
$$

De fil en aiguille, on aboutit à :

$$
A = \left( \begin{array}{cccc} 0 & \dots & 0 & 1 \\ 0 & \dots & 1 & 0 \\ \vdots & & & \vdots \\ 0 & 1 & \dots & 0 \\ 1 & 0 & \dots & 0 \end{array} \right)
$$

$$
\Delta_{n + 1} = (-1)^{n} \cdot (-1)^{n - 1} \cdot \Delta_{n - 1} = \dots = (-1)^{\frac {n (n + 1)}{2}}.
$$

En particulier, Det (f) est non nul : d'après le théorème 20.6, f est un automorphisme de E.

## L2 p. 7, lignes 325-457
### Chapitre 25. Déterminant (option PSI)

Point méthode Ces règles de transformation d'un déterminant permettent :

- soit de prouver qu'il est nul ;

- soit d'introduire dans une colonne (respectivement une ligne) un maximum de 0 afin d'utiliser avec profit les résultats qui vont suivre, à savoir développer par rapport à une colonne ou une ligne.

### 4 Développement suivant une colonne ou une ligne

On suppose dans cette partie $n \geqslant 2$.

### Proposition 9

Soit A une matrice carrée de la forme :

$$
A = \left( \begin{array}{cccc} & & & * \\ & A^{\prime} & & \vdots \\ & & & * \\ \hline 0 & \dots & 0 & a_{n, n} \end{array} \right).
$$

Alors det $A = a_{n,n}$ det $A'$.

-Démonstration (non exigible) page 889.

### Çorollaire 10

Soit A une matrice carrée de la forme :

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
\det A = a_{n, n} \det A^{\prime},
$$

où $A'$ est la sous-matrice de $A$ obtenue en supprimant la dernière ligne et la dernière colonne. Le résultat est alors immédiat par récurrence.

<!-- p. 8 -->
Ex. 13. Soit $a$, $b$ et $c$ trois scalaires. Cherchons une expression factorisée du déterminant :

$$
\Delta = \left| \begin{array}{ccc} 1 & a & a^{2} \\ 1 & b & b^{2} \\ 1 & c & c^{2} \end{array} \right|.
$$

On a successivement :

$$
\begin{array}{l l} \Delta = \left| \begin{array}{ccc} 1 & a & a^{2} \\ 0 & b - a & b^{2} - a^{2} \\ 0 & c - a & c^{2} - a^{2} \end{array} \right| & L_{2} \gets L_{2} - L_{1} \\ = (b - a) (c - a) \left| \begin{array}{ccc} 1 & a & a^{2} \\ 0 & 1 & b + a \\ 0 & 1 & c + a \end{array} \right| & (\text {mise en facteur dans } L_{2} \text {et} L_{3}) \\ = (b - a) (c - a) \left| \begin{array}{ccc} 1 & a & a^{2} \\ 0 & 1 & b + a \\ 0 & 0 & c - b \end{array} \right| & L_{3} \gets L_{3} - L_{2} \\ = (b - a) (c - a) (c - b). & (\text {déterminant d'une matrice triangulaire}) \end{array}
$$

Pour simplifier l'énoncé des propositions qui suivent, on adopte la notation suivante.

Notation Soit $A \in \mathcal{M}_n(\mathbb{K})$ et $(i,j) \in [[1,n]]^2$. On note $\Delta_{i,j}$, le déterminant de la matrice extraite de $A$ obtenue en supprimant la $i$ -ème ligne et la $j$ -ème colonne de $A$.

Théorème 12 (Développement suivant une colonne)

Soit $A=(a_{i,j})_{1\leqslant i,j\leqslant n}\in\mathcal{M}_n(\mathbb{K})$. On a :

$$
\forall j \in [ 1, n ] \quad \det A = \sum_{i = 1}^{n} a_{i, j} (-1)^{i + j} \Delta_{i, j}.
$$

-Démonstration (non exigible) page 889.

En appliquant ce résultat à la transposée, on obtient le théorème suivant.

Théorème 13 (Développement suivant une ligne)

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$. On a :

$$
\forall i \in [ [ 1, n ] ] \quad \det A = \sum_{j = 1}^{n} a_{i, j} (-1)^{i + j} \Delta_{i, j}.
$$

Terminologie Pour $(i,j)\in\llbracket1,n\rrbracket^{2}$, le déterminant $\Delta_{i,j}$ et le scalaire $(-1)^{i+j}\Delta_{i,j}$ sont appelés respectivement mineur et cofacteur d'indice $(i,j)$.

Point méthode Dans la pratique, pour calculer un déterminant, on pourra combiner l'utilisation des opérations élémentaires pour faire apparaître des coefficients nuls et la formule de développement suivant une colonne ou une ligne (qui contient beaucoup de coefficients nuls par exemple).

<!-- p. 9 -->
### Chapitre 25. Déterminant (option PSI)

Ex. 14. Soit $a \in \mathbb{K}$. En développant suivant la troisième colonne, on a :

$$
\begin{array}{r l} & {\left| \begin{array}{l l l} 1 & a & 2 \\ a & 2 & 0 \\ a & 1 & 3 \end{array} \right| = 2 \left| \begin{array}{l l} a & 2 \\ a & 1 \end{array} \right| + 3 \left| \begin{array}{l l} 1 & a \\ a & 2 \end{array} \right|} \\ & {\qquad = 2 (a - 2 a) + 3 (2 - a^{2}) = 6 - 2 a - 3 a^{2}.} \end{array}
$$

### Calcul du déterminant d'ordre 2 et 3

Les formules de développement suivant une colonne permettent de retrouver l'expression du déterminant d'une matrice de taille 2 ou 3.

- En développant suivant la première colonne, on obtient $\left| \begin{array}{cc}a & c\\ b & d \end{array} \right| = ad - bc$.

- En développant suivant la troisième colonne puis en utilisant l'expression d'un déterminant d'ordre 2, on obtient :

$$
\begin{array}{r l} \left| \begin{array}{l l l} a_{1, 1} & a_{1, 2} & a_{1, 3} \\ a_{2, 1} & a_{2, 2} & a_{2, 3} \\ a_{3, 1} & a_{3, 2} & a_{3, 3} \end{array} \right| & = a_{3, 3} \left| \begin{array}{l l} a_{1, 1} & a_{1, 2} \\ a_{2, 1} & a_{2, 2} \end{array} \right| - a_{2, 3} \left| \begin{array}{l l} a_{1, 1} & a_{1, 2} \\ a_{3, 1} & a_{3, 2} \end{array} \right| + a_{1, 3} \left| \begin{array}{l l} a_{2, 1} & a_{2, 2} \\ a_{3, 1} & a_{3, 2} \end{array} \right| \\ & = a_{3, 3} (a_{1, 1} a_{2, 2} - a_{2, 1} a_{1, 2}) - a_{2, 3} (a_{1, 1} a_{3, 2} - a_{3, 1} a_{1, 2}) \\ & + a_{1, 3} (a_{2, 1} a_{3, 2} - a_{3, 1} a_{2, 2}) \\ & = a_{1, 1} a_{2, 2} a_{3, 3} + a_{3, 1} a_{1, 2} a_{2, 3} + a_{2, 1} a_{3, 2} a_{1, 3} \\ & -a_{2, 1} a_{1, 2} a_{3, 3} - a_{1, 1} a_{3, 2} a_{2, 3} - a_{3, 1} a_{2, 2} a_{1, 3}. \end{array}
$$

### II Déterminant et algèbre linéaire

### 1 Déterminant d'une famille de vecteurs

Soit $E$ un espace vectoriel de dimension $n$ muni d'une base $\mathcal{B}$.

**Définition 3**

## L2 p. 14, lignes 710-784
taires. Fixons donc E une telle matrice :

\* si $E$ est une matrice de dilatation ou d'échange, alors $E^{T}=E$ donc det $E^{T}=\det E$ ;

\* si E est une matrice de transvection, alors $E^{T}$ est aussi une matrice de transvection et

d'après l'exemple 6 de la page 878, det $E = 1 = \det E^T$.

### Proposition 9

- Considérons l'application $\varphi : B \mapsto \det\left(\frac{B}{0} \mid \frac{*}{1}\right)$ définie sur $\mathcal{M}_{n-1}(\mathbb{K})$.

L'application $\varphi$ est évidemment linéaire et antisymétrique par rapport aux colonnes.

Par ailleurs, $\varphi(I_{n-1}) = 1$ d'après l'exemple 11 de la page 880.

D'après le théorème 1 de la page 877, pour tout $B \in \mathcal{M}_{n-1}(\mathbb{K})$, on a $\varphi(B) = \det B$.

- Par linéarité du déterminant par rapport à la dernière ligne puis par application du point précédent, on a :

$$
\det \left( \begin{array}{cc} A^{\prime} & * \\ \hline 0 & a_{n, n} \end{array} \right) = a_{n, n} \det \left( \begin{array}{cc} A^{\prime} & * \\ \hline 0 & 1 \end{array} \right) = a_{n, n} \varphi (A^{\prime}) = a_{n, n} \det A^{\prime}.
$$

Théorème 12 Dans cette preuve, on notera $[C_1, \ldots, C_n]$ la matrice dont les colonnes sont $C_1, \ldots, C_n$.

Notons $\mathcal{B} = (e_i)_{1 \leqslant i \leqslant n}$ la base canonique de $\mathbb{K}^n$ et $C_1, \ldots, C_n$ les colonnes de $A$. Fixons $j \in [1, n]$.

Puisque $C_{j} = \sum_{i=1}^{n} a_{i,j} e_{i}$, la linéarité du déterminant par rapport à la j-ème colonne donne :

$$
\begin{array}{l} \det A = \det \left[ C_{1}, \ldots , C_{j - 1}, \sum_{i = 1}^{n} a_{i, j} e_{i}, C_{j + 1}, \ldots , C_{n} \right] \\ = \sum_{i = 1}^{n} a_{i, j} \underbrace {\det \left[ C_{1} , \ldots , C_{j - 1} , e_{i} , C_{j + 1} , \ldots , C_{n} \right]}_{= D_{i, j}}. \end{array}
$$

Pour conclure, prouvons que : $\forall i\in[[1,n]]$ $D_{i,j}=(-1)^{i+j}\Delta_{i,j}$. Fixons $i\in[[1,n]]$.

En effectuant les échanges suivants entre colonnes successives :

$$
C_{k} \leftrightarrow C_{k + 1} \quad \text { pour } k \text { allant de } j \text { à } n - 1,
$$

on obtient :

$$
D_{i, j} = (-1)^{n - j} \det \left[ C_{1}, \dots , C_{j - 1}, C_{j + 1}, \dots , C_{n}, e_{i} \right].
$$

En effectuant alors les échanges suivants entre lignes successives :

$$
L_{k} \leftrightarrow L_{k + 1} \quad \text { pour } k \text { allant de } i \text { à } n - 1,
$$

on obtient $D_{i,j} = (-1)^{n - j}(-1)^{n - i} \det B = (-1)^{i + j} \det B$, avec $B \in \mathcal{M}_n(\mathbb{K})$ de la forme :

$$
B = \left( \begin{array}{cccc} & & & 0 \\ & A^{\prime} & & \vdots \\ & & & 0 \\ \hline * & \dots & * & 1 \end{array} \right),
$$

où $A'$ est la sous-matrice de $A$ obtenue en supprimant sa $i$ -ème ligne et sa $j$ -ème colonne. On a alors, d'après le corollaire 10 de la page 882 :

$$
\det B = \det A^{\prime} = \Delta_{i, j} \quad \text { puis } \quad D_{i, j} = (-1)^{i + j} \Delta_{i, j}.
$$

D'où le résultat.

<!-- p. 15 -->
### Chapitre 25. Déterminant (option PSI)

Proposition 15 Soit $\mathcal{F}$ une famille de $n$ vecteurs de $E$. La famille $\mathcal{F}$ est une base de $E$ si, et seulement si, la matrice $\operatorname{Mat}_{\mathcal{B}}(\mathcal{F})$ est inversible, c'est-à-dire si, et seulement si, det $\operatorname{Mat}_{\mathcal{B}}(\mathcal{F}) \neq 0$, ce qui conclut.

Proposition 16 Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. On note $P$ la matrice de passage de la base $\mathcal{B}$ à la base $\mathcal{B}'$. Soit $f$ un endomorphisme de $E$. On note respectivement $A$ et $B$ les matrices de $f$ dans les bases $\mathcal{B}$ et $\mathcal{B}'$. Ces matrices sont liées par la relation :

## L3 p. 4, lignes 83-99
$$

$$
\underline {{\text {Example 1.1.1}}}: \left| \begin{array}{ccc} 1 & \mathbf {2} + \mathbf {3} & -1 \\ 2 & \mathbf {3} + \mathbf {2} & 5 \\ 0 & -\mathbf {1} + \mathbf {4} & 2 \end{array} \right| = \left| \begin{array}{ccc} 1 & \mathbf {2} & -1 \\ 2 & \mathbf {3} & 5 \\ 0 & -\mathbf {1} & 2 \end{array} \right| + \left| \begin{array}{ccc} 1 & \mathbf {3} & -1 \\ 2 & \mathbf {2} & 5 \\ 0 & \mathbf {4} & 2 \end{array} \right| \text {et} \left| \begin{array}{ccc} 1 & 3 & \mathbf {6} \\ 2 & -1 & -\mathbf {2} \\ 0 & 4 & \mathbf {12} \end{array} \right| = 2 \left| \begin{array}{ccc} 1 & 3 & \mathbf {3} \\ 2 & -1 & -\mathbf {1} \\ 0 & 4 & \mathbf {6} \end{array} \right|.
$$

Exemple 1.1.2.: Calculer les déterminants suivants $d_{1}=\left|\begin{matrix}0&1\\ 1&0\end{matrix}\right|,d_{2}=\left|\begin{matrix}0&0&1\\ 0&1&0\\ 1&0&0\end{matrix}\right|$.

Exemple 1.1.3.: Soit $n \in \mathbb{N}^*$. Calculer les déterminants des matrices: $A = I_n$, $B = \lambda I_n$ ( $\lambda \in K$ ) et $C_n = \begin{pmatrix} 0 & \cdots & 0 & 1 \\ \vdots & \ddots & \ddots & 0 \\ 0 & \ddots & \ddots & \vdots \\ 1 & 0 & \cdots & 0 \end{pmatrix} \in \mathcal{M}_n(\mathbb{R})$.

Remarque : On verra un peu plus loin dans la leçon que :

- Le déterminant d'une matrice de $\mathcal{M}_{2}(\boldsymbol{K})$ correspond au produit mixte de deux vecteurs dans le plan.

Si $A \in \mathrm{de} \mathcal{M}_{2}(K)$, alors $|\det(A)|$ correspond à l'aire du parallélogramme construit sur les vecteurs représentés par les colonnes de $A$.

- Le déterminant d'une matrice de $\mathcal{M}_{3}(\boldsymbol{K})$ correspond au produit mixte de trois vecteurs dans l'espace.

## L3 p. 6, lignes 223-243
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

## L3 p. 6, lignes 245-266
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

## L3 p. 8, lignes 354-407
Le déterminant est multiplié par -1 si on échange deux lignes.

Le déterminant est nul si deux lignes sont identiques.

Le déterminant est nul si une ligne est combinaison linéaire d'autres lignes.

### 1. 6. Calcul d'un déterminant

Théorème (admis) : Développement d'un déterminant par rapport à une ligne/une colonne

Soit  $n \in N^{*}$  et  $A = (a_{i,j}) \in \mathcal{M}_{n}(\mathbf{K})$.

Pour tout  $(i; j) \in [[1; n]]^{2}$, on note  $\Delta_{i,j}$  le déterminant de la matrice obtenue en enlevant la i-ème ligne et la j-ème colonne de A.

- Développement selon la  $i_{0}$ -ème ligne.

Soit  $i_{0} \in [[1; n]]$. det(A) =  $\sum_{k=1}^{n} (-1)^{i_{0}+k} a_{i_{0},k} \Delta_{i_{0},k}$.

- Développement selon la  $j_{0}$ -ème colonne.

Soit  $j_{0} \in [[1; n]]$. det(A) =  $\sum_{k=1}^{n} (-1)^{k+j_{0}} a_{k,j_{0}} \Delta_{k,j_{0}}$.

Soit  $A = \begin{pmatrix} a_{1,1} & a_{1,j} & a_{1,n} \\ a_{i,1} & a_{i,j} & a_{i,1} \\ a_{n,1} & a_{n,j} & a_{n,n} \end{pmatrix} \in \mathcal{M}_{n}(\mathbf{K})$, donc  $\Delta_{i,j} = \begin{vmatrix} a_{1,1} & a_{1,j-1} & a_{1,j+1} & a_{1,n} \\ a_{i-1,1} & a_{i-1,j-1} & a_{i-1,j+1} & a_{i-1,n} \\ a_{i+1,1} & a_{i+1,j-1} & a_{i+1,j+1} & a_{i+1,n} \\ a_{n,1} & a_{n,j-1} & a_{n,j+1} & a_{n,n} \end{vmatrix}$

Colonne j enlevée

Remarque : En réalité, ce n'est pas le théorème que l'on retient. C'est la méthode.

On repère la colonne ou la ligne avec le plus de zéros, et les coefficients les plus simples (des 1, des -1...). On développe selon cette ligne ou colonne.

On place des signes + et – au niveau des coefficients de cette ligne ou colonne en commençant par un + en haut à droite et en alternant de la façon suivante :

$$
\begin{array}{c} \text {Toujours un + pour le} \\ 1^{\text {er}} \text {coefficient:} (-1)^{1 + 1} \end{array} \quad \begin{array}{c} \left| \begin{array}{cccc} + & - & + & -\\ - & + & - & + \\ + & - & + & -\\ - & + & - & + \end{array} \right|. \end{array}
$$

Pour chacun de ces coefficients $a_{i,j}$, on extrait les matrices $\Delta_{i,j}$ associées.

Remarque : Calculer le produit mixte de trois vecteurs dans l'espace, revient à effectuer un développement selon la colonne $C_1$.

<!-- p. 9 -->
$\underline{\text{Exemple 1.6.1}}$ : Calculer $D_1 = \begin{vmatrix} 0 & 2 & 1 \\ 2 & 3 & 0 \\ 1 & 1 & 1 \end{vmatrix}$ et $D_2 = \begin{vmatrix} 5 & 0 & 2 & 4 \\ 0 & 1 & 1 & 0 \\ 0 & -3 & 5 & 0 \\ 3 & 0 & -1 & 3 \end{vmatrix}$ avec cette méthode. $\underline{\text{Exemple 1.6.2}}$ : Soit $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathcal{M}_2(\boldsymbol{K})$. Calculer $\det(A)$.

Pratiquement, on va chercher à faire apparaître une ligne ou une colonne de zéros sauf une valeur.

Exemple 1.6.3.: Reprendre l'exemple 1.6.1.

### 2. Déterminant d'une famille de vecteurs

Definition

Soit E un K-espace vectoriel de dimension finie n et B une base de E.

Soit (x₁ ; .. ; xₙ) une famille de n vecteurs de E.

## L3 p. 11, lignes 539-651
De plus $\phi \circ \phi^{-1} = id_E$ Alors $\det (\phi \circ \phi^{-1}) = \det (id_E)$

Alors $\det(\phi) \times \det(\phi^{-1}) = 1$ $\neq 0$

Donc $\det(\phi^{-1})=\frac{1}{\det(\phi)}$

<!-- p. 12 -->
$d_1=\begin{vmatrix}0&1\\1&0\end{vmatrix}\underset{C_1\leftrightarrow C_2}{=}-\begin{vmatrix}1&0\\0&1\end{vmatrix}=-1$

$$
d_{2} = \left| \begin{array}{l l l} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{array} \right|_{c_{1} \leftrightarrow c_{3}} = \left| \begin{array}{l l l} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right| = -\det (1 3) = -1
$$

$$
d_{4} = \left| \begin{array}{l l l l} 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{array} \right| = \left| \begin{array}{l l l l} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right| = 1
$$

$$
\det (C_{n}) = 1
$$

$\det(A)=1$ ; $\det(B)=\lambda^n$ ; $\det(C_n)=-1$ si $n=2k+1$, $\det(C_n)=1$ si $n=2k$

$A=\begin{pmatrix}2&3\\4&5\end{pmatrix}$

$$
\det (A) = \left| \begin{array}{l l} 2 & 3 \\ 4 & 5 \end{array} \right| = 2 \times 5 - 4 \times 3
$$

$$
B = \left( \begin{array}{l l l} 1 & 1 & -1 \\ 0 & 1 & 1 \\ 1 & 0 & 0 \end{array} \right)
$$

$\det(B)=\begin{vmatrix}1&1&-1\\0&1&1\\1&0&0\end{vmatrix}=\begin{pmatrix}1\\0\\1\end{pmatrix}\cdot\left[\begin{pmatrix}1\\1\\0\end{pmatrix}\wedge\begin{pmatrix}-1\\1\\0\end{pmatrix}\right]=1\times\begin{vmatrix}1&1\\0&0\end{vmatrix}+0\times(-1)+1\times\begin{vmatrix}1&-1\\1&1\end{vmatrix}$

$=1\times 0-0+1\times 2=2$

a) $\begin{vmatrix}1&-1&2\\1&0&4\\3&2&5\end{vmatrix}\underset{C_3\leftarrow C_3-2C_1}{=}\begin{vmatrix}1&-1&0\\1&0&2\\3&2&-1\end{vmatrix}$

b) $\begin{vmatrix}1&1&0\\2&-1&1\\1&1&2\end{vmatrix}\underset{C_1\leftarrow C_1+C_2-C_3}{=}\begin{vmatrix}2&1&0\\0&-1&1\\0&1&2\end{vmatrix}\underset{C_2\leftarrow C_2-\frac12C_3}{=}\begin{vmatrix}2&1&0\\0&-\frac32&1\\0&0&2\end{vmatrix}\underset{C_2\leftarrow C_2-\frac12C_1}{=}\begin{vmatrix}2&0&0\\0&-\frac32&1\\0&0&2\end{vmatrix}$

$$
= c_{3} < c_{3} + \frac {2}{3} c_{2} \left| \begin{array}{l l l} 2 & 0 & 0 \\ 0 & -\frac {3}{2} & 0 \\ 0 & 0 & 2 \end{array} \right| = 2 \times \left(-\frac {3}{2}\right) \times 2 = -6
$$

$$
D = \left| \begin{array}{l l l} 1 & 4 & 2 \\ 1 & 5 & 1 \\ 3 & 6 & 3 \end{array} \right| = c_{2} - c_{2} - 2 c_{1} \left| \begin{array}{l l l} 1 & 2 & 2 \\ 1 & 3 & 1 \\ 3 & 0 & 3 \end{array} \right| = c_{1} - c_{1} - c_{3} \left| \begin{array}{l l l} - 1 & 2 & 2 \\ 0 & 3 & 1 \\ 0 & 0 & 3 \end{array} \right| = c_{3} - c_{3} - c_{2} \left| \begin{array}{l l l} - 1 & 2 & 0 \\ 0 & 3 & -2 \\ 0 & 0 & 3 \end{array} \right|
$$

$$
\begin{array}{r l} {=} & {\left| \begin{array}{l l l} - 1 & 0 & 0 \\ 0 & 3 & -2 \\ 0 & 0 & 3 \end{array} \right| = c_{3} - 3 c_{3} + 2 c_{2} \left| \begin{array}{l l l} - 1 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 3 \end{array} \right| = -g} \end{array}
$$

<!-- p. 13 -->
$$
\text { si } d \neq 0 \left| \begin{array}{cc} a & b \\ c & d \end{array} \right| = \left| \begin{array}{cc} a + 2 b & b \\ c + 2 d & d \end{array} \right| = \left| \begin{array}{cc} a - \frac {b c}{d} & b \\ 0 & d \end{array} \right| = \left(a - \frac {b c}{d}\right) \times d = a d - b c
$$

$C_1\leftarrow -\frac{c}{d}C_2$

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

$$
= 1. \quad 5 \left| \begin{array}{l l} 1 & 0 \\ -1 & 3 \end{array} \right| + 3 \left| \begin{array}{l l} 1 & 0 \\ -1 & 3 \end{array} \right| + 3. \quad 3 \left| \begin{array}{l l} 1 & 0 \\ 5 & 0 \end{array} \right|
$$

$=15+9=24$

$\begin{vmatrix}0&a&b&c\\a&0&b&c\\a&b&0&c\\a&b&c&0\end{vmatrix}\underset{C_3\leftarrow C_3-C_4}{=}\begin{vmatrix}0&a\\a&0\\a&b\\a&b\end{vmatrix}$ (suite des colonnes non recopiée)

$$
\left| \begin{array}{l l} a & b \\ c & d \end{array} \right|_{d v t_{c}} = a x | d | - c x | b |
$$

<!-- p. 14 -->
$$
\left| \begin{array}{cccc|cc|ccc|c} 5 & 0 & 2 & 4 & & & & 5 & & 2 & 4 \\ 0 & 1 & 1 & 0 & = & & 0 & 0 & 1 & 0 & \\ 0 & -3 & 5 & 0 & c_{2} \gets c_{2} - c_{3} & & 3 & & -1 & 3 & d v p l_{2} \\ \end{array} \right| = -1 \left| \begin{array}{cccc|cc} 5 & -2 & 4 & & = & -1 \times (-8) & 5 & 4 \\ 0 & -8 & 0 & = & -1 \times (-8) & 5 & 4 \\ 3 & 1 & 3 & d v p l_{2} & & 3 & 3 \\ \end{array} \right| = 8 \times (1. 5 - 1. 2) = 24
$$

$$
E = 1 R^{2} \quad \text { dans } B_{0} = (e_{1}; e_{2}) \text { on a: } u = \left(\frac {1}{2}\right) \text { et } v = \left(\frac {-1}{2}\right)
$$

Soit $\mathcal{B}=(u,v)$

$$

## L4 p. 10, lignes 454-492
2. La matrice $E_{C_{i} \leftarrow C_{i} + \lambda C_{j}}$ est triangulaire inférieure ou supérieure avec des 1 sur la diagonale. Donc son déterminant vaut 1.

3. La matrice $E_{G_i \leftrightarrow G_j}$ est aussi obtenue en échangeant les colonnes $i$ et $j$ de la matrice $I_n$. Donc son déterminant vaut -1.

4. La formule $\det A \times E = \det A \times \det E$ est une conséquence immédiate de la proposition 3.

Cette proposition nous permet de calculer le déterminant d'une matrice A de façon relativement simple, en utilisant l'algorithme de Gauss. En effet, si en multipliant successivement A par des matrices élémentaires $E_{1}, \ldots, E_{r}$ on obtient une matrice T échelonnée, donc triangulaire

$$
T = A \cdot E_{1} \dots E_{r}
$$

alors, en appliquant r-fois la proposition précédente, on obtient :

$$
\begin{array}{r c l} \det T & = & \det (A \cdot E_{1} \dots E_{r}) \\ & = & \det (A \cdot E_{1} \dots E_{r - 1}) \cdot \det E_{r} \\ & = & \dots \\ & = & \det A \cdot \det E_{1} \cdot \det E_{2} \dots \det E_{r} \end{array}
$$

Comme on sait calculer le déterminant de la matrice triangulaire T et les déterminants des matrices élémentaires $E_{i}$, on en déduit le déterminant de A.

En pratique cela ce passe comme sur l'exemple suivant.

Exemple 3.

Calculer detA, où $A = \begin{pmatrix} 0 & 3 & 2 \\ 1 & -6 & 6 \\ 5 & 9 & 1 \end{pmatrix}$

$$
\begin{array}{r c l} \det A & = & \det \left( \begin{array}{ccc} 0 & 3 & 2 \\ 1 & -6 & 6 \\ 5 & 9 & 1 \end{array} \right) \\ & & (\text {opération} C_{1} \longleftrightarrow C_{2} \text {pour avoir un pivot en haut à gauche}) \\ & = & (-1) \times \det \left( \begin{array}{ccc} 3 & 0 & 2 \\ -6 & 1 & 6 \\ 9 & 5 & 1 \end{array} \right) \\ & & (C_{1} \gets \frac {1}{3} C_{1}, \text {linéarité par rapport à la première colonne}) \\ & = & (-1) \times 3 \times \det \left( \begin{array}{ccc} 1 & 0 & 2 \\ -2 & 1 & 6 \\ 3 & 5 & 1 \end{array} \right) \\ & = & (-1) \times 3 \times \det \left( \begin{array}{ccc} 1 & 0 & 0 \\ -2 & 1 & 10 \\ 3 & 5 & -5 \end{array} \right) \qquad C_{3} \gets C_{3} - 2 C_{1} \\ & = & (-1) \times 3 \times \det \left( \begin{array}{ccc} 1 & 0 & 0 \\ -2 & 1 & 0 \\ 3 & 5 & -55 \end{array} \right) \qquad C_{3} \gets C_{3} - 10 C_{2} \\ & = & (-1) \times 3 \times (-5 5) \qquad \text {car la matrice est triangulaire} \\ & = & 1 6 5 \end{array}
$$

### 3.2. Déterminant d'un produit

Théorème 3.

$$
\det (A B) = \det A \cdot \det B
$$

## L4 p. 12, lignes 618-785
2. Calculer le déterminant de chacune des matrices suivantes en se ramenant par des opérations élémentaires à une matrice triangulaire.

$$
\left( \begin{array}{cc} a & b \\ c & d \end{array} \right) \quad \left( \begin{array}{ccc} 1 & 0 & 6 \\ 3 & 4 & 15 \\ 5 & 6 & 21 \end{array} \right) \quad \left( \begin{array}{ccc} 1 & 1 & 1 \\ 1 & j & j^{2} \\ 1 & j^{2} & j \end{array} \right) \text {avec} j = e^{\frac {2 i \pi}{3}} \quad \left( \begin{array}{cccc} 1 & 2 & 4 & 8 \\ 1 & 3 & 9 & 27 \\ 1 & 4 & 16 & 64 \\ 1 & 5 & 25 & 125 \end{array} \right)
$$

### 4. Calculs de déterminants

Une des techniques les plus utiles pour calculer un déterminant est le « développement par rapport à une ligne (ou une colonne) ».

### 4.1. Cofacteur

Définition 1.

Soit $A = (a_{ij}) \in M_n(\mathbb{K})$ une matrice carrée.

- On note $A_{ij}$ la matrice extraite, obtenue en effaçant la ligne $i$ et la colonne $j$ de $A$.

- Le nombre $\det A_{ij}$ est un mineur d'ordre $n - 1$ de la matrice $A$.

- Le nombre $C_{ij} = (-1)^{i+j} \det A_{ij}$ est le cofacteur de $A$ relatif au coefficient $a_{ij}$.

<!-- p. 13 -->
$$
A = \left( \begin{array}{ccccccc} a_{11} & \ldots & a_{1, j - 1} & a_{1, j} & a_{1, j + 1} & \ldots & a_{1 n} \\ \vdots & \vdots & & \vdots & & \vdots \\ a_{i - 1, 1} & \ldots & a_{i - 1, j - 1} & a_{i - 1, j} & a_{i - 1, j + 1} & \ldots & a_{i - 1, n} \\ \hline a_{i, 1} & \ldots & a_{i, j - 1} & a_{i, j} & a_{i, j + 1} & \ldots & a_{i, n} \\ \hline a_{i + 1, 1} & \ldots & a_{i + 1, j - 1} & a_{i + 1, j} & a_{i + 1, j + 1} & \ldots & a_{i + 1, n} \\ \vdots & \vdots & & \vdots & & \vdots \\ a_{n 1} & \ldots & a_{n, j - 1} & a_{n, j} & a_{n, j + 1} & \ldots & a_{n n} \end{array} \right)
$$

$$
A_{i j} = \left( \begin{array}{cccccc} a_{1, 1} & \ldots & a_{1, j - 1} & a_{1, j + 1} & \ldots & a_{1, n} \\ \vdots & & \vdots & \vdots & & \vdots \\ a_{i - 1, 1} & \ldots & a_{i - 1, j - 1} & a_{i - 1, j + 1} & \ldots & a_{i - 1, n} \\ a_{i + 1, 1} & \ldots & a_{i + 1, j - 1} & a_{i + 1, j + 1} & \ldots & a_{i + 1, n} \\ \vdots & & \vdots & & & \vdots \\ a_{n, 1} & \ldots & a_{n, j - 1} & a_{n, j + 1} & \ldots & a_{n, n} \end{array} \right)
$$

Exemple 5.

Soit $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 2 & 1 \\ 0 & 1 & 1 \end{pmatrix}$. Calculons $A_{11}, C_{11}, A_{32}, C_{32}$.

$$
A_{11} = \left( \begin{array}{ccc} 1 & 2 & 3 \\ 4 & 2 & 1 \\ 0 & 1 & 1 \end{array} \right) = \left( \begin{array}{cc} 2 & 1 \\ 1 & 1 \end{array} \right) \qquad C_{11} = (-1)^{1 + 1} \det A_{11} = + 1.
$$

$$
A_{32} = \left( \begin{array}{ccc} 1 & 2 & 3 \\ 4 & 2 & 1 \\ 0 & 1 & 1 \end{array} \right) = \left( \begin{array}{cc} 1 & 3 \\ 4 & 1 \end{array} \right)
$$

$$
C_{32} = (-1)^{3 + 2} \det A_{32} = (-1) \times (-1 1) = 11.
$$

Pour déterminer si $C_{ij} = +\det A_{ij}$ ou $C_{ij} = -\det A_{ij}$, on peut se souvenir que l'on associe des signes en suivant le schéma d'un échiquier :

$$
A = \left( \begin{array}{ccccc} + & - & + & - & \dots \\ - & + & - & + & \dots \\ + & - & + & - & \dots \\ \vdots & \vdots & \vdots & \vdots \end{array} \right)
$$

Donc $C_{11} = +\operatorname{det}A_{11}$, $C_{12} = -\operatorname{det}A_{12}$, $C_{21} = -\operatorname{det}A_{21}$

### 4.2. Développement suivant une ligne ou une colonne

Théorème 4 (Développement suivant une ligne ou une colonne).

Formule de développement par rapport à la ligne i :

$$
\det A = \sum_{j = 1}^{n} (-1)^{i + j} a_{i j} \det A_{i j} = \sum_{j = 1}^{n} a_{i j} G_{i j}
$$

Formule de développement par rapport à la colonne j :

$$
\det A = \sum_{i = 1}^{n} (-1)^{i + j} a_{i j} \det A_{i j} = \sum_{i = 1}^{n} a_{i j} C_{i j}
$$

<!-- p. 14 -->
Démonstration. Nous avons déjà démontré la formule de développement suivant une ligne lors de la démonstration du théorème 1 d'existence et d'unicité du déterminant. Comme det $A = \det A^{T}$, on en déduit la formule de développement par rapport à une colonne.

### Exemple 6.

Retrouvons la formule des déterminants $3 \times 3$, déjà présentée par la règle de Sarrus, en développement par rapport à la première ligne.

$$
\begin{array}{r c l} \left| \begin{array}{ccc} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{array} \right| & = & a_{11} C_{11} + a_{12} C_{12} + a_{13} C_{13} \\ & = & a_{11} \left| \begin{array}{cc} a_{22} & a_{23} \\ a_{32} & a_{33} \end{array} \right| - a_{12} \left| \begin{array}{cc} a_{21} & a_{23} \\ a_{31} & a_{33} \end{array} \right| + a_{13} \left| \begin{array}{cc} a_{21} & a_{22} \\ a_{31} & a_{32} \end{array} \right| \\ & = & a_{11} (a_{22} a_{33} - a_{32} a_{23}) - a_{12} (a_{21} a_{33} - a_{31} a_{23}) \\ & & + a_{13} (a_{21} a_{32} - a_{31} a_{22}) \\ & = & a_{11} a_{22} a_{33} - a_{11} a_{32} a_{23} + a_{12} a_{31} a_{23} - a_{12} a_{21} a_{33} \\ & & + a_{13} a_{21} a_{32} - a_{13} a_{31} a_{22}. \end{array}
$$

### 4.3. Exemple

Exemple 7.

$$
A = \left( \begin{array}{cccc} 4 & 0 & 3 & 1 \\ 4 & 2 & 1 & 0 \\ 0 & 3 & 1 & -1 \\ 1 & 0 & 2 & 3 \end{array} \right)
$$

On choisit de développer par rapport à la seconde colonne (car c'est là qu'il y a le plus de zéros) :

$$
\begin{array}{r c l} \det A & = & 0 C_{12} + 2 C_{22} + 3 C_{32} + 0 C_{42} \\ & & \text {(développement par rapport à la deuxième colonne)} \\ & = & + 2 \left| \begin{array}{ccc} 4 & 3 & 1 \\ 0 & 1 & -1 \\ 1 & 2 & 3 \end{array} \right| - 3 \left| \begin{array}{ccc} 4 & 3 & 1 \\ 4 & 1 & 0 \\ 1 & 2 & 3 \end{array} \right| \\ & & \text {on n'oublie pas les signes des cofacteurs et on recommence} \\ & & \text {en développant chacun de ces deux déterminants $3 \times 3$} \\ & = & + 2 \left(+ 4 \left| \begin{array}{cc} 1 & -1 \\ 2 & 3 \end{array} \right| - 0 \left| \begin{array}{cc} 3 & 1 \\ 2 & 3 \end{array} \right| + 1 \left| \begin{array}{cc} 3 & 1 \\ 1 & -1 \end{array} \right|\right) \\ & & \text {(par rapport à la première colonne)} \\ & & -3 \left(-4 \left| \begin{array}{cc} 3 & 1 \\ 2 & 3 \end{array} \right| + 1 \left| \begin{array}{cc} 4 & 1 \\ 1 & 3 \end{array} \right| - 0 \left| \begin{array}{cc} 4 & 3 \\ 1 & 2 \end{array} \right|\right) \\ & & \text {(par rapport à la deuxième ligne)} \\ & = & + 2 (+ 4 \times 5 - 0 + 1 \times (-4)) - 3 (-4 \times 7 + 1 \times 1 1 - 0) \\ & = & 8 3 \end{array}
$$

### Remarque.

Le développement par rapport à une ligne permet de ramener le calcul d'un déterminant $n \times n$ à celui de n déterminants $(n - 1) \times (n - 1)$. Par récurrence descendante, on se ramène ainsi au calcul de n! sous-déterminants, ce qui devient vite fastidieux. C'est pourquoi le développement par rapport à une ligne ou une colonne n'est utile pour calculer explicitement un déterminant que si la matrice de départ a beaucoup de zéros. On commence donc souvent par faire apparaître un maximum de zéros par des opérations élémentaires sur les lignes et/ou les colonnes qui ne modifient pas le déterminant, avant de développer le déterminant suivant la ligne ou la colonne qui a le plus de zéros.

<!-- p. 15 -->
### 4.4. Inverse d'une matrice

Soit $A \in M_{n}(\mathbb{K})$ une matrice carrée.

Nous lui associons la matrice C des cofacteurs, appelée comatrice, et notée Com(A) :

$$
C = (C_{i j}) = \left( \begin{array}{cccc} C_{11} & C_{12} & \dots & C_{1 n} \\ C_{21} & C_{22} & \dots & C_{2 n} \\ \vdots & \vdots & & \vdots \\ C_{n 1} & C_{n 2} & \dots & C_{n n} \end{array} \right)
$$

Théorème 5.

Soient A une matrice inversible, et C sa comatrice. On a alors

$$
\boxed {A^{-1} = \frac {1}{\det A} C^{T}}
$$

Exemple 8.

Soit $A = \left( \begin{array}{ccc}1 & 1 & 0\\ 0 & 1 & 1\\ 1 & 0 & 1 \end{array} \right)$. Le calcul donne que det $A = 2$. La comatrice $C$ s'obtient en calculant 9 déterminants $2\times 2$

(sans oublier les signes +/-). On trouve :

$$
C = \left( \begin{array}{ccc} 1 & 1 & -1 \\ -1 & 1 & 1 \\ 1 & -1 & 1 \end{array} \right) \quad \text {et donc} \quad A^{-1} = \frac {1}{\det A} \cdot C^{T} = \frac {1}{2} \left( \begin{array}{ccc} 1 & -1 & 1 \\ 1 & 1 & -1 \\ -1 & 1 & 1 \end{array} \right)
$$

La démonstration se déduit directement du lemme suivant.

Lemme 1.

Soit A une matrice (inversible ou pas) et C sa comatrice. Alors $AC^{T} = (\det A)I_{n}$, autrement dit

$$
\sum_{k} a_{i k} C_{j k} = \left\{ \begin{array}{l l} \det A & s i i = j \\ 0 & s i n o n \end{array} \right.
$$

Démonstration. Le terme de position $(i,j)$ dans $AC^{T}$ est $\sum_{k} a_{ik} C_{jk}$, et donc si i=j, le résultat découle de la formule de développement par rapport à la ligne i.

Pour le cas $i \neq j$, imaginons que l'on remplace $A$ par une matrice $A' = (a'_{ij})$ identique, si ce n'est que la ligne $L_j$ est remplacée par la ligne $L_i$, autrement dit $a'_{jk} = a_{ik}$ pour tout $k$. De plus, comme $A'$ possède deux lignes identiques, son déterminant est nul. On appelle $C'$ la comatrice de $A'$, et la formule de développement pour la ligne $j$ de $A'$ donne

$$
0 = \det A^{\prime} = \sum_{k} a_{j k}^{\prime} C_{j k}^{\prime} = \sum_{k} a_{i k} C_{j k}^{\prime}
$$

Or, $C_{jk}^{\prime}$ se calcule à partir de la matrice extraite $A_{jk}^{\prime}$, qui ne contient que les éléments de $A^{\prime}$ sur les lignes différentes de j et colonnes différents de k. Mais sur les lignes différentes de j, $A^{\prime}$ est identique à A, donc $C_{jk}^{\prime} = C_{jk}$. On conclut que $\sum_{k} a_{ik} C_{jk} = 0$.

Finalement,

$$
A C^{T} = \left( \begin{array}{cccc} \det A & 0 & \dots & 0 \\ 0 & \det A & & \vdots \\ \vdots & & \ddots & 0 \\ 0 & \dots & 0 & \det A \end{array} \right) = \det A \cdot I
$$

et en particulier, si det $A \neq 0$, c'est-à-dire si $A$ est inversible, alors on a

$$
A^{-1} = \frac {1}{\det A} C^{T}.
$$

Mini-exercices.

1. Soient $A = \begin{pmatrix} 2 & 0 & -2 \\ 0 & 1 & -1 \\ 2 & 0 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} t & 0 & t \\ 0 & t & 0 \\ -t & 0 & t \end{pmatrix}$. Calculer les matrices extraites, les mineurs d'ordre 2 et les cofacteurs de chacune des matrices A et B. En déduire le déterminant de A et de B. En déduire l'inverse de A et de B lorsque c'est possible.

<!-- p. 16 -->

## L4 p. 16, lignes 794-895
$$

3. En utilisant la formule de développement par rapport à une ligne, recalculer le déterminant d'une matrice triangulaire.

### 5. Applications des déterminants

Nous allons voir plusieurs applications des déterminants.

### 5.1. Méthode de Cramer

Le théorème suivant, appelé règle de Cramer, donne une formule explicite pour la solution de certains systèmes d'équations linéaires ayant autant d'équations que d'inconnues. Considérons le système d'équations linéaires à n équations et n inconnues suivant :

$$
\left\{ \begin{array}{r c l} a_{11} x_{1} + a_{12} x_{2} + \dots + a_{1 n} x_{n} & = & b_{1} \\ a_{21} x_{1} + a_{22} x_{2} + \dots + a_{2 n} x_{n} & = & b_{2} \\ \cdots & & \\ a_{n 1} x_{1} + a_{n 2} x_{2} + \dots + a_{n n} x_{n} & = & b_{n} \end{array} \right.
$$

Ce système peut aussi s'écrire sous forme matricielle AX = B où

$$
A = \left( \begin{array}{cccc} a_{11} & a_{12} & \dots & a_{1 n} \\ a_{21} & a_{22} & \dots & a_{2 n} \\ \vdots & \vdots & & \vdots \\ a_{n 1} & a_{n 2} & \dots & a_{n n} \end{array} \right) \in M_{n} (\mathbb {K}), \qquad X = \left( \begin{array}{c} x_{1} \\ x_{2} \\ \vdots \\ x_{n} \end{array} \right) \quad \text {et} \quad B = \left( \begin{array}{c} b_{1} \\ b_{2} \\ \vdots \\ b_{n} \end{array} \right).
$$

Définissons la matrice $A_{j}\in M_{n}(\mathbb{K})$ par

$$
A_{j} = \left( \begin{array}{ccccccc} a_{11} & \ldots & a_{1, j - 1} & b_{1} & a_{1, j + 1} & \ldots & a_{1 n} \\ a_{21} & \ldots & a_{2, j - 1} & b_{2} & a_{2, j + 1} & \ldots & a_{2 n} \\ \vdots & & \vdots & \vdots & \vdots & & \vdots \\ a_{n 1} & \ldots & a_{n, j - 1} & b_{n} & a_{n, j + 1} & \ldots & a_{n n} \end{array} \right)
$$

Autrement dit, $A_{j}$ est la matrice obtenue en remplaçant la j-ème colonne de A par le second membre B. La règle de Cramer va nous permettre de calculer la solution du système dans le cas où det $A \neq 0$ en fonction des déterminants des matrices A et $A_{j}$.

Théorème 6 (Règle de Cramer).

Soit

$$
A X = B
$$

un système de n équations à n inconnues. Supposons que det $A \neq 0$. Alors l'unique solution $(x_{1}, x_{2}, \ldots, x_{n})$ du système est donnée par :

$$
x_{1} = \frac {\det A_{1}}{\det A} \quad x_{2} = \frac {\det A_{2}}{\det A} \quad \dots \quad x_{n} = \frac {\det A_{n}}{\det A}.
$$

Démonstration. Nous avons supposé que $\det A \neq 0$. Donc A est inversible. Alors $X = A^{-1}B$ est l'unique solution du système. D'autre part, nous avons vu que $A^{-1} = \frac{1}{\det A}C^{T}$ où C est la comatrice. Donc $X = \frac{1}{\det A}C^{T}B$. En développant,

$$
X = \left( \begin{array}{c} x_{1} \\ \vdots \\ x_{n} \end{array} \right) = \frac {1}{\det A} \left( \begin{array}{ccc} C_{11} & \ldots & C_{n 1} \\ \vdots & & \vdots \\ C_{1 n} & \ldots & C_{n n} \end{array} \right) \left( \begin{array}{c} b_{1} \\ \vdots \\ b_{n} \end{array} \right) = \frac {1}{\det A} \left( \begin{array}{c} C_{11} b_{1} + C_{21} b_{2} + \dots + C_{n 1} b_{n} \\ \vdots \\ C_{1 n} b_{1} + C_{2 n} b_{2} + \dots + C_{n n} b_{n} \end{array} \right)
$$

<!-- p. 17 -->
C'est-à-dire

$$
x_{1} = \frac {C_{11} b_{1} + \cdots + C_{n 1} b_{n}}{\det A}, x_{i} = \frac {C_{1 i} b_{1} + \cdots + C_{n i} b_{n}}{\det A}, x_{n} = \frac {C_{1 n} b_{1} + \cdots + C_{n n} b_{n}}{\det A}
$$

Mais $b_{1}C_{1i} + \cdots + b_{n}C_{ni}$ est le développement en cofacteurs de det $A_{i}$ par rapport à sa i-ème colonne. Donc

$$
x_{i} = \frac {\det A_{i}}{\det A} \cdot
$$

Exemple 9.

Résolvons le système suivant :

$$
\left\{ \begin{array}{r r r r r r} x_{1} & & & + & 2 x_{3} & = & 6 \\ -3 x_{1} & + & 4 x_{2} & + & 6 x_{3} & = & 3 0 \\ -x_{1} & - & 2 x_{2} & + & 3 x_{3} & = & 8. \end{array} \right.
$$

On a

$$
A = \left( \begin{array}{r r r} 1 & 0 & 2 \\ -3 & 4 & 6 \\ -1 & -2 & 3 \end{array} \right) \qquad B = \left( \begin{array}{c} 6 \\ 3 0 \\ 8 \end{array} \right)
$$

$$
A_{1} = \left( \begin{array}{ccc} 6 & 0 & 2 \\ 30 & 4 & 6 \\ 8 & -2 & 3 \end{array} \right) \qquad A_{2} = \left( \begin{array}{ccc} 1 & 6 & 2 \\ -3 & 30 & 6 \\ -1 & 8 & 3 \end{array} \right) \qquad A_{3} = \left( \begin{array}{ccc} 1 & 0 & 6 \\ -3 & 4 & 30 \\ -1 & -2 & 8 \end{array} \right)
$$

et

$$
\det A = 4 4 \quad \det A_{1} = -4 0 \quad \det A_{2} = 7 2 \quad \det A_{3} = 152.
$$

La solution est alors

$$
x_{1} = \frac {\det A_{1}}{\det A} = -\frac {40}{44} = -\frac {10}{11} x_{2} = \frac {\det A_{2}}{\det A} = \frac {72}{44} = \frac {18}{11} x_{3} = \frac {\det A_{3}}{\det A} = \frac {152}{44} = \frac {38}{11}.
$$

La méthode de Cramer n'est pas la méthode la plus efficace pour résoudre un système, mais est utile si le système contient des paramètres.

### 5.2. Déterminant et base

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$. Fixons une base $\mathcal{B}$ de $E$. On veut décider si $n$ vecteurs $\nu_{1}, \nu_{2}, \ldots, \nu_{n}$ forment aussi une base de $E$. Pour cela, on écrit la matrice $A \in M_{n}(\mathbb{K})$ dont la $j$ -ème colonne est formée des coordonnées du vecteur $\nu_{j}$ par rapport à la base $\mathcal{B}$ (comme pour la matrice de passage). Le calcul de déterminant apporte la réponse à notre problème.

Théorème 7.

Soit E un K espace vectoriel de dimension n, et $v_{1}, v_{2}, \ldots, v_{n}$, n vecteurs de E. Soit A la matrice obtenue en juxtaposant les coordonnées des vecteurs par rapport à une base B de E. Les vecteurs $(v_{1}, v_{2}, \ldots, v_{n})$ forment une base de E si et seulement si det $A \neq 0$.

## L4 p. 18, lignes 926-1074
$$
\begin{array}{l l l} (v_{1}, v_{2}, \ldots , v_{n}) \text {forment une base} & \Longleftrightarrow & \operatorname{rg} (v_{1}, v_{2}, \ldots , v_{n}) = n \\ & \Longleftrightarrow & \operatorname{rg} A = n \\ & \Longleftrightarrow & A \text {est inversible} \\ & \Longleftrightarrow & \det A \neq 0 \end{array}
$$

### 5.3. Mineurs d'une matrice

### Définition 2.

Soit $A = (a_{ij}) \in M_{n,p}(\mathbb{K})$ une matrice à $n$ lignes et $p$ colonnes à coefficients dans $\mathbb{K}$. Soit $k$ un entier inférieur à $n$ et à $p$. On appelle mineur d'ordre $k$ le déterminant d'une matrice carrée de taille $k$ obtenue à partir de $A$ en supprimant $n - k$ lignes et $p - k$ colonnes.

Noter que A n'a pas besoin d'être une matrice carrée.

Exemple 11.

Soit la matrice

$$
A = \left( \begin{array}{cccc} 1 & 2 & 3 & 4 \\ 1 & 0 & 1 & 7 \\ 0 & 1 & 6 & 5 \end{array} \right)
$$

- Un mineur d'ordre 1 est simplement un coefficient de la matrice $A$.

- Un mineur d'ordre 2 est le déterminant d'une matrice $2 \times 2$ extraite de $A$. Par exemple en ne retenant que la ligne 1 et 3 et la colonne 2 et 4, on obtient la matrice extraite $\begin{pmatrix} 2 & 4 \\ 1 & 5 \end{pmatrix}$. Donc un des mineurs d'ordre 2 de $A$ est $\begin{vmatrix} 2 & 4 \\ 1 & 5 \end{vmatrix} = 6$.

- Un mineur d'ordre 3 est le déterminant d'une matrice $3 \times 3$ extraite de $A$. Par exemple, en ne retenant que les colonnes 1, 3 et 4 on obtient le mineur

$$
\left| \begin{array}{ccc} 1 & 3 & 4 \\ 1 & 1 & 7 \\ 0 & 6 & 5 \end{array} \right| = -28
$$

- Il n'y a pas de mineur d'ordre 4 (car la matrice n'a que 3 lignes).

### 5.4. Calcul du rang d'une matrice

Rappelons la définition du rang d'une matrice.

### Définition 3.

Le rang d'une matrice est la dimension de l'espace vectoriel engendré par les vecteurs colonnes. C'est donc le nombre maximum de vecteurs colonnes linéairement indépendants.

### Théorème 8.

Le rang d'une matrice $A \in M_{n,p}(\mathbb{K})$ est le plus grand entier $r$ tel qu'il existe un mineur d'ordre $r$ extrait de $A$ non nul.

La preuve sera vue en section 5.6.

<!-- p. 19 -->
### Exemple 12.

Soit $\alpha$ un paramètre réel. Calculons le rang de la matrice $A \in M_{3,4}(\mathbb{R})$ :

$$
A = \left( \begin{array}{cccc} 1 & 1 & 2 & 1 \\ 1 & 2 & 3 & 1 \\ 1 & 1 & \alpha & 1 \end{array} \right)
$$

- Clairement, le rang ne peut pas être égal à 4, puisque 4 vecteurs de $\mathbb{R}^3$ ne sauraient être indépendants.

- On obtient les mineurs d'ordre 3 de A en supprimant une colonne. Calculons le mineur d'ordre 3 obtenu en supprimant la première colonne, en le développant par rapport à sa première colonne :

$$
\left| \begin{array}{ccc} 1 & 2 & 1 \\ 2 & 3 & 1 \\ 1 & \alpha & 1 \end{array} \right| = \left| \begin{array}{cc} 3 & 1 \\ \alpha & 1 \end{array} \right| - 2 \left| \begin{array}{cc} 2 & 1 \\ \alpha & 1 \end{array} \right| + \left| \begin{array}{cc} 2 & 1 \\ 3 & 1 \end{array} \right| = \alpha - 2.
$$

Par conséquent, si $\alpha \neq 2$, le mineur précédent est non nul et le rang de la matrice A est 3.

- Si $\alpha = 2$, on vérifie que les 4 mineurs d'ordre 3 de $A$ sont nuls :

$$
\left| \begin{array}{ccc} 1 & 2 & 1 \\ 2 & 3 & 1 \\ 1 & 2 & 1 \end{array} \right| = \left| \begin{array}{ccc} 1 & 2 & 1 \\ 1 & 3 & 1 \\ 1 & 2 & 1 \end{array} \right| = \left| \begin{array}{ccc} 1 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 1 \end{array} \right| = \left| \begin{array}{ccc} 1 & 1 & 2 \\ 1 & 2 & 3 \\ 1 & 1 & 2 \end{array} \right| = 0
$$

Donc dans ce cas, A est de rang inférieur ou égal à 2. Or $\begin{vmatrix}1 & 1 \\ 1 & 2\end{vmatrix}=1$ (lignes 1, 2, colonnes 1, 2 de A) est un mineur d'ordre 2 non nul. Donc si $\alpha=2$, le rang de A est 2.

### 5.5. Rang d'une matrice transposée

### Proposition 6.

Le rang de A est égal au rang de sa transposée $A^{T}$.

Démonstration. Les mineurs de $A^{T}$ sont obtenus à partir des mineurs de A par transposition. Comme les déterminants d'une matrice et de sa transposée sont égaux, la proposition découle de la caractérisation du rang d'une matrice à l'aide des mineurs (théorème 8).

### 5.6. Indépendance et déterminant

Revenons sur le théorème 8 et sa preuve avec une version améliorée.

Théorème 9 (Caractérisation de l'indépendance linéaire de p vecteurs).

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$ et $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$. Soient $v_1, \ldots, v_p$ des vecteurs de $E$ avec $p \leqslant n$. Posons $v_j = \sum_{i=1}^{n} a_{i,j} e_i$ pour $1 \leqslant j \leqslant n$. Alors les vecteurs $\{v_1, \ldots, v_p\}$ forment une famille libre si et seulement s'il existe un mineur d'ordre $p$ non nul extrait de la matrice $A = (a_{i,j}) \in M_{n,p}(\mathbb{K})$.

Démonstration. Supposons d'abord que la famille $\mathcal{F} = \{\nu_1, \ldots, \nu_p\}$ soit libre.

- Si $p = n$, le résultat est une conséquence du théorème 7.

- Si $p < n$, on peut appliquer le théorème de la base incomplète à la famille $\mathcal{F}$ et à la base $\mathcal{B} = \{e_1, \ldots, e_n\}$ ; et quitte à renuméroter les vecteurs de $\mathcal{B}$, on peut supposer que $\mathcal{B}' = (v_1, \ldots, v_p, e_{p+1}, \ldots, e_n)$ est une base de $E$. (Note : cette renumérotation change l'ordre de $e_i$, autrement dit échange les lignes de la matrice $A$, ce qui n'a pas d'impact sur ses mineurs; on appellera encore $\mathcal{B}$ la base renumérotée.) La matrice $P$ de passage de $\mathcal{B}$ vers $\mathcal{B}'$ contient les composantes des vecteurs $(v_{1},\ldots,v_{p},e_{p+1},\ldots,e_{n})$ par rapport à la base (renumérotée) $\mathcal{B}=(e_{1},\ldots,e_{n})$ c'est-à-dire

<!-- p. 20 -->
$$
P = \left( \begin{array}{cccccc} a_{1, 1} & \ldots & a_{1, p} & 0 & \ldots & 0 \\ \vdots & \ddots & \vdots & \vdots & \ddots & \vdots \\ \vdots & \ddots & \vdots & \vdots & \ddots & \vdots \\ a_{p, 1} & \ldots & a_{p, p} & 0 & \ldots & 0 \\ a_{p + 1, 1} & \ldots & a_{p + 1, p} & 1 & \ldots & 0 \\ \vdots & \ddots & \vdots & \vdots & \ddots & \vdots \\ a_{n, 1} & \ldots & a_{n, p} & 0 & \ldots & 1 \end{array} \right)
$$

Le déterminant det P est non nul puisque les vecteurs $(v_{1},\ldots,v_{p},e_{p+1},\ldots,e_{n})$ forment une base de E. Or ce déterminant se calcule en développant par rapport aux dernières colonnes autant de fois que nécessaire (soit n-p fois). Et l'on trouve que

$$
\det P = \left| \begin{array}{ccc} a_{1, 1} & \ldots & a_{1, p} \\ \vdots & \ddots & \vdots \\ a_{p, 1} & \ldots & a_{p, p} \end{array} \right|
$$

Le mineur $\begin{vmatrix}a_{1,1}&\ldots&a_{1,p}\\\vdots&\ddots&\vdots\\a_{p,1}&\ldots&a_{p,p}\end{vmatrix}$ est donc non nul.

Montrons maintenant la réciproque. Supposons que le mineur correspondant aux lignes $i_{1}, i_{2}, \ldots, i_{p}$ soit non nul. Autrement dit, la matrice

$$
B = \left( \begin{array}{ccc} a_{i_{1}, 1} & \ldots & a_{i_{1}, p} \\ \vdots & \ddots & \vdots \\ a_{i_{p}, 1} & \ldots & a_{i_{p}, p} \end{array} \right)
$$

satisfait det $B \neq 0$. Supposons aussi

$$
\lambda_{1} v_{1} + \dots + \lambda_{p} v_{p} = 0
$$

En exprimant chaque $v_{i}$ dans la base $(e_{1},\ldots,e_{n})$, on voit aisément que cette relation équivaut au système suivant à n lignes et p inconnues :

$$
\left\{ \begin{array}{ccccccc} a_{1, 1} \lambda_{1} & + & \ldots & + & a_{1, p} \lambda_{p} & = & 0 \\ a_{2, 1} \lambda_{1} & + & \ldots & + & a_{2, p} \lambda_{p} & = & 0 \\ \vdots & \vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\ a_{n, 1} \lambda_{1} & + & \ldots & + & a_{n, p} \lambda_{p} & = & 0 \end{array} \right.
$$

Ce qui implique, en ne retenant que les lignes $i_{1},\ldots,i_{p}$ :

$$
\left\{ \begin{array}{ccccccc} a_{i_{1}, 1} \lambda_{1} & + & \ldots & + & a_{i_{1}, p} \lambda_{p} & = & 0 \\ a_{i_{2}, 1} \lambda_{1} & + & \ldots & + & a_{i_{2}, p} \lambda_{p} & = & 0 \\ \vdots & \vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\ a_{i_{p}, 1} \lambda_{1} & + & \ldots & + & a_{i_{p}, p} \lambda_{p} & = & 0 \end{array} \right.
$$

ce qui s'écrit matriciellement

$$
B \left( \begin{array}{c} \lambda_{1} \\ \vdots \\ \lambda_{p} \end{array} \right) = 0.
$$

Comme B est inversible (car det $B \neq 0$ ), cela implique $\lambda_{1} = \cdots = \lambda_{p} = 0$. Ce qui montre l'indépendance des $v_{i}$. ☐

Mini-exercices.

1. Résoudre ce système linéaire, en fonction du paramètre $t \in R: \left\{\begin{array}{rcl} ty + z & = & 1 \\ 2x + ty & = & 2 \\ -y + tz & = & 3\end{array}\right.$

<!-- p. 21 -->
2. Pour quelles valeurs de $a, b \in \mathbb{R}$, les vecteurs suivants forment-ils une base de $\mathbb{R}^3$ ?

## L5 p. 8, lignes 438-458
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

## L5 p. 8, lignes 472-492
De même, en notant $N$ la matrice de lignes $N_{1},\ldots ,N_{q}$, l'application $(N_{1},\ldots ,N_{q})\stackrel {\psi}{\longmapsto}\left| \begin{array}{cc}I_{p} & X\\ 0 & N \end{array} \right|$ est une forme $q$ -linéaire alternée de $\mathbb{K}^q$, donc $\psi = \psi (\mathcal{B}_q)\det_{\mathcal{B}_q}$. En particulier, en notant $B_{1},\ldots ,B_{q}$ les lignes de $B$ :

$$
\left| \begin{array}{cc} A & X \\ 0 & B \end{array} \right| = \det (A) \left| \begin{array}{cc} I_{p} & X \\ 0 & B \end{array} \right| = \det (A) \psi (B_{1}, \ldots , B_{q}) = \det (A) \psi (\mathcal {B}_{q}) \det_{\mathcal {B}_{q}} (B_{1}, \ldots , B_{q}) = \det (A) \det (B) \left| \begin{array}{cc} I_{p} & X \\ 0 & I_{q} \end{array} \right|,
$$

or la matrice $\begin{pmatrix} I_{p} & X \\ 0 & I_{q} \end{pmatrix}$ est vraiment triangulaire de déterminant 1, donc $\begin{vmatrix} A & X \\ 0 & B \end{vmatrix} = \det(A) \det(B)$.

Exemple

$$
\left| \begin{array}{ccc} 2 & 4 & 7 \\ 0 & 1 & 3 \\ 0 & 0 & -1 \end{array} \right| = 2 \times 1 \times (-1) = -2 \qquad \text {et} \qquad \left| \begin{array}{cccc} 2 & 4 & -2 & 3 \\ 3 & -1 & 2 & 5 \\ 0 & 0 & 4 & 1 \\ 0 & 0 & 1 & 0 \end{array} \right| = \left| \begin{array}{cc} 2 & 4 \\ 3 & -1 \end{array} \right| \times \left| \begin{array}{cc} 4 & 1 \\ 1 & 0 \end{array} \right| = (-1 4) \times (-1) = 14.
$$

<!-- p. 9 -->
### 5.3 CALCUL DE DÉTERMINANTS PAR LA MÉTHODE DU PIVOT

Fixons $A \in \mathcal{M}_n(\mathbb{K})$ de colonnes $C_1, \ldots, C_n$ et notons $\mathcal{B}_n$ la base canonique de $\mathbb{K}^n$.

— Par linéarité par rapport à la $j^{\text{ème}}$ variable et caractère alterné de l'application det $\mathcal{B}_n$ :

## L5 p. 9, lignes 505-636
- Les opérations élémentaires $L_{i} \leftarrow L_{i} + \lambda L_{j}$ et $C_{j} \leftarrow C_{j} + \lambda C_{i}$ ne modifient pas les déterminants.

- Les opérations élémentaires $L_{i} \leftarrow \lambda L_{i}$ et $C_{j} \leftarrow \lambda C_{j}$ multiplient les déterminants par $\lambda$.

- Les opérations élémentaires $L_{i} \leftrightarrow L_{j}$ et $C_{j} \leftrightarrow C_{i}$ multiplient les déterminants par $-1$.

Il nous a suffi de montrer le résultat sur les colonnes car le déterminant est invariant par transposition.

Exemple

$$
\begin{array}{r l} \left| \begin{array}{cccc} 1 & 5 & 0 & -1 \\ 4 & 4 & 2 & 1 \\ 3 & 9 & 4 & 0 \\ 2 & 0 & 1 & 1 \end{array} \right| = \left| \begin{array}{cccc} 3 & 5 & 1 & 0 \\ 2 & 4 & 1 & 0 \\ 3 & 9 & 4 & 0 \\ 2 & 0 & 1 & 1 \end{array} \right| & L_{1} \gets L_{1} + L_{4} \\ & L_{2} \gets L_{2} - L_{4} \end{array} = \left| \begin{array}{ccc} 3 & 5 & 1 \\ 2 & 4 & 1 \\ 3 & 9 & 4 \end{array} \right| \times 1 = -\left| \begin{array}{ccc} 1 & 5 & 3 \\ 1 & 4 & 2 \\ 4 & 9 & 3 \end{array} \right| C_{1} \leftrightarrow C_{3} = -\left| \begin{array}{ccc} 1 & 5 & 3 \\ 0 & -1 & -1 \\ 0 & -11 & -9 \end{array} \right| L_{2} \gets L_{2} - L_{1} \\ & = -1 \times \left| \begin{array}{cc} - 1 & -1 \\ -11 & -9 \end{array} \right| = 2. \end{array}
$$

Les déterminants qu'on vous donnera à calculer seront la plupart du temps très réguliers, harmonieux, plus ou moins symétriques... Le cas échéant, il est souvent intéressant de commencer le calcul par l'une des opérations $L_{1} \leftarrow L_{1} + \ldots + L_{n}$ ou $C_{1} \leftarrow C_{1} + \ldots + C_{n}$. Si la ligne/colonne obtenue est constante de valeur x, on peut sortir x en facteur du déterminant. La ligne/colonne obtenue est alors constante de valeur 1 et facile à annuler via l'algorithme du pivot.

Exemple Pour tous $a$,

$$
\begin{array}{r l} b \in \mathbb {C}: & \left| \begin{array}{ccc} a & b & b \\ b & a & b \\ b & b & a \end{array} \right| = \left| \begin{array}{ccc} a + 2 b & b & b \\ a + 2 b & a & b \\ a + 2 b & b & a \end{array} \right| \quad C_{1} \gets C_{1} + C_{2} + C_{3} \quad = (a + 2 b) \left| \begin{array}{ccc} 1 & b & b \\ 1 & a & b \\ 1 & b & a \end{array} \right| \\ & = (a + 2 b) \left| \begin{array}{ccc} 1 & b & b \\ 0 & a - b & 0 \\ 0 & 0 & a - b \end{array} \right| \quad L_{2} \gets L_{2} - L_{1} \quad = (a + 2 b) (b - a)^{2}. \end{array}
$$

### 5.4 DÉVELOPPEMENT PAR RAPPORT À UNE LIGNE/COLONNE ET FORMULE D'INVERSION

On développe à présent une nouvelle stratégie de calcul des déterminants matriciels. Notons $\mathcal{B}_{n} = (E_{1},\ldots ,E_{n})$ la base canonique de $\mathbb{K}^n$. Pour tous $A\in \mathcal{M}_n(\mathbb{K})$ et $j\in [[1,n]]$ :

$$
\begin{array}{l} \det (A) = \det_{\mathcal {B}_{n}} (C_{1}, \ldots C_{n}) = \det_{\mathcal {B}_{n}} \bigg (\ldots , C_{j - 1}, \sum_{i = 1}^{n} a_{i j} E_{i}, C_{j + 1}, \ldots \bigg)^{n \text {-linéarité}} \stackrel {{=}} {{=}} \sum_{i = 1}^{n} a_{i j} \det_{\mathcal {B}_{n}} (\ldots , C_{j - 1}, E_{i}, C_{j + 1}, \ldots) \\ = \sum_{i = 1}^{n} a_{i j} \left| \begin{array}{ccccc} & \vdots & \vdots & \vdots \\ \dots & a_{i - 1, j - 1} & 0 & a_{i - 1, j + 1} & \dots \\ \dots & a_{i, j - 1} & 1 & a_{i, j + 1} & \dots \\ \dots & a_{i + 1, j - 1} & 0 & a_{i + 1, j + 1} & \dots \\ & \vdots & \vdots & \vdots \end{array} \right|_{[ n ]} = \sum_{i = 1}^{n} (-1)^{j - 1} a_{i j} \left| \begin{array}{ccccc} \vdots & & \vdots & \vdots \\ 0 & \dots & a_{i - 1, j - 1} & a_{i - 1, j + 1} & \dots \\ 1 & \dots & a_{i, j - 1} & a_{i, j + 1} & \dots \\ 0 & \dots & a_{i + 1, j - 1} & a_{i + 1, j + 1} & \dots \\ \vdots & & \vdots & \vdots \end{array} \right|_{[ n ]} \end{array}
$$

On échange la $j^{ème}$ colonne avec la $(j-1)^{ème}$, puis la $(j-1)^{ème}$ avec la $(j-2)^{ème}$, etc.

Au total, $j-1$ échanges de colonnes, d'où le $(-1)^{j-1}$.

$$
= \sum_{i = 1}^{n} (-1)^{i - 1} (-1)^{j - 1} a_{i j} \left| \begin{array}{ccccc} 1 & \dots & a_{i, j - 1} & a_{i, j + 1} & \dots \\ \vdots & & \vdots & \vdots \\ 0 & \dots & a_{i - 1, j - 1} & a_{i - 1, j + 1} & \dots \\ 0 & \dots & a_{i + 1, j - 1} & a_{i + 1, j + 1} & \dots \\ \vdots & & \vdots & \vdots \end{array} \right|_{[ n ]} = \sum_{i = 1}^{n} (-1)^{i + j} a_{i j} \left| \begin{array}{cccc} & \vdots & \vdots \\ \dots & a_{i - 1, j - 1} & a_{i - 1, j + 1} & \dots \\ \dots & a_{i + 1, j - 1} & a_{i + 1, j + 1} & \dots \\ & \vdots & \vdots \end{array} \right|_{[ n - 1 ]}.
$$

Même chose sur les lignes.
La matrice obtenue est triangulaire par blocs.

<!-- p. 10 -->
Morale de l'histoire, un déterminant de taille n peut être calculé comme une combinaison linéaire de déterminants de taille n - 1. Plus précisément, les déterminants de taille n - 1 auxquels nous avons permis d'apparaître ne sont jamais que des déterminants de la matrice A à laquelle on a supprimé une ligne et une colonne.

Définition (Mineurs, cofacteurs, comatrice) Soient $A \in \mathcal{M}_{n}(\mathbb{K})$ et $i, j \in [[1, n]]$.

- Mineurs : On appelle mineur de A de position $(i,j)$ le déterminant de la matrice extraite de A par suppression de sa $i^{ème}$ ligne et de sa $j^{ème}$ colonne. Nous le noterons $\Delta_{ij}(A)$ dans ce cours, mais la notation n'est pas universelle.

- Cofacteurs : On appelle cofacteur de $A$ de position $(i,j)$ le scalaire $(-1)^{i+j}\Delta_{ij}(A)$.

- Comatrice : On appelle comatrice de $A$ la matrice des cofacteurs de $A$ : $\text{com}(A) = ((-1)^{i+j} \Delta_{ij}(A))_{1 \leqslant i,j \leqslant n}$.

Le cofacteur de position $(i, j)$ est égal, au signe près, au mineur de même position — mais comment ces signes sont-ils distribués? La matrice ci-contre schématise leur distribution.

Exemple La comatrice de $\begin{pmatrix}1&0&0\\1&1&-1\\-2&0&-1\end{pmatrix}$ est la matrice $\begin{pmatrix}-1&3&2\\0&-1&0\\0&1&1\end{pmatrix}$. Vérifiez de tête!

$$
\left( \begin{array}{cccc} + & - & + & \dots \\ - & + & - & \dots \\ + & - & + & \dots \\ \vdots & \vdots & \vdots & \ddots \end{array} \right)
$$

Finalement, nous avons démontré en introduction de ce paragraphe le théorème suivant.

Théorème (Développement par rapport à une ligne ou une colonne) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$.

- Développement par rapport à une ligne : Pour tout $i \in [1, n]$ :

$$
\det (A) = \sum_{j = 1}^{n} (-1)^{i + j} a_{i j} \Delta_{i j} (A).
$$

- Développement par rapport à une colonne : Pour tout $j \in [1, n]$ :

$$
\det (A) = \sum_{i = 1}^{n} (-1)^{i + j} a_{i j} \Delta_{i j} (A).
$$

Ces formules se comprennent sur des exemples simples. En voici un, où l'on développe par rapport à la première colonne :

Ceci ne doit pas figurer sur vos copies, c'est juste pour expliquer.

$$
\left| \begin{array}{ccc} \framebox {1} & 4 & 7 \\ 2 & 5 & 8 \\ 3 & 6 & 9 \end{array} \right| = + 1 \left| \begin{array}{ccc} \framebox {1} & 4 & 7 \\ 2 & 5 & 8 \\ 3 & 6 & 9 \end{array} \right| - 2 \left| \begin{array}{ccc} \framebox {1} & 4 & 7 \\ 2 & 5 & 8 \\ 3 & 6 & 9 \end{array} \right| + 3 \left| \begin{array}{ccc} \framebox {1} & 4 & 7 \\ 2 & 5 & 8 \\ 3 & 6 & 9 \end{array} \right| = \left| \begin{array}{cc} 5 & 8 \\ 6 & 9 \end{array} \right| - 2 \left| \begin{array}{cc} 4 & 7 \\ 6 & 9 \end{array} \right| + 3 \left| \begin{array}{cc} 4 & 7 \\ 5 & 8 \end{array} \right| = 0.
$$

Ici, la nullité du déterminant montre que la matrice $3 \times 3$ considérée n'est pas inversible.

Le développement par rapport à une ligne/colonne est souvent utile, mais dans la mesure du possible, il faut choisir de développer par rapport à une ligne/colonne contenant beaucoup de zéros. En règle générale, il vaut mieux privilégier la méthode du pivot, qui fournit davantage des résultats sous forme factorisée — car après tout, ce que l'on veut savoir d'un déterminant, c'est souvent s'il est nul ou non.

Exemple

$$
\left| \begin{array}{cccc} 0 & 2 & -1 & 1 \\ -1 & 0 & 0 & 2 \\ 2 & 2 & 1 & -1 \\ 0 & 1 & 0 & 2 \end{array} \right| = \left| \begin{array}{cccc} 2 & 4 & 0 & 0 \\ -1 & 0 & 0 & 2 \\ 2 & 2 & 1 & -1 \\ 0 & 1 & 0 & 2 \end{array} \right| \quad L_{1} \gets L_{1} + L_{3} \qquad = \overbrace {1 \times \left| \begin{array}{ccc} 2 & 4 & 0 \\ -1 & 0 & 2 \\ 0 & 1 & 2 \end{array} \right|} = 4 \times \left| \begin{array}{ccc} 1 & 2 & 0 \\ -1 & 0 & 1 \\ 0 & 1 & 1 \end{array} \right| \quad L_{1} \gets \frac {1}{2} L_{1} C_{3} \gets \frac {1}{2} C_{3}
$$

$$
= 4 \times \left| \begin{array}{ccc} 1 & 2 & 0 \\ -1 & -1 & 0 \\ 0 & 1 & 1 \end{array} \right| \quad L_{2} \gets L_{2} - L_{3} \qquad = 4 \times \left| \begin{array}{cc} 1 & 2 \\ -1 & -1 \end{array} \right| \times 1 = 4.
$$

Les déterminants tridiagonaux sont un exemple typique de développement fructueux par rapport à une ligne/colonne. Il faut savoir faire!

Example Pour tout $n \in N^{*}$ : $\begin{vmatrix} 3 & 2 & 0 & \cdots & 0 \\ 1 & 3 & 2 & \cdots & \vdots \\ 0 & 1 & 3 & \ddots & 0 \\ \vdots & \ddots & \ddots & \ddots & 2 \\ 0 & \cdots & 0 & 1 & 3 \end{vmatrix} = 2^{n+1} - 1.$

Démonstration Pour tout $n \in \mathbb{N}^*$, notons $D_n$ le déterminant de taille $n$ étudié. Un développement par rapport à la première colonne fournit aisément la relation de récurrence suivante, vraie pour $n \geqslant 3: D_n = 3D_{n-1} - 2D_{n-2}$ — il faut l'écrire soi-même pour s'en convaincre. La suite $(D_n)_{n \in \mathbb{N}^*}$ est donc récurrente linéaire d'ordre 2 de polynôme caractéristique $X^2 - 3X + 2 = (X - 1)(X - 2)$. Il existe ainsi deux réels $\lambda$ et $\mu$ pour lesquels $D_n = \lambda 2^n + \mu 1^n$ pour tout $n \in \mathbb{N}^*$. Cela dit, $D_1 = 3$ et $D_2 = 7$, donc $\lambda = 2$ et $\mu = -1$.

<!-- p. 11 -->

Théorème (Formule d'inversion) Pour tout $A \in \mathcal{M}_n(\mathbb{K})$ : $A \operatorname{com}(A)^\top = \operatorname{com}(A)^\top A = \det(A)I_n$. En particulier, si $A$ est inversible: $A^{-1} = \frac{1}{\det(A)} \operatorname{com}(A)^\top$.

Démonstration Montrons seulement que $A\mathrm{com}(A)^{\top} = \det (A)I_n$, i.e. que $\sum_{k=1}^{n} a_{ik}(-1)^{j+k} \Delta_{jk}(A) = \det (A)\delta_{ij}$ pour tous $i, j \in [[1,n]]$. Soient $i, j \in [[1,n]]$.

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

En particulier, la notion de polynôme caractéristique n'est pas au programme de MPSI, mais je tiens à ce que vous la connaissiez dès maintenant et vous la retrouverez en deuxième année de toute façon.

## L5 p. 12, lignes 659-691
Exemple Si on note $J$ la matrice $\begin{pmatrix} 1 & \cdots & 1 \\ \vdots & & \vdots \\ 1 & \cdots & 1 \end{pmatrix}$ de taille $n$, alors $\chi_J = X^{n-1}(X - n)$. A fortiori, $\operatorname{sp}(J) = \{0, n\}$.

Démonstration

$$
\begin{array}{c} \chi_{J} = \left| \begin{array}{cccc} X - 1 & -1 & \dots & -1 \\ -1 & X - 1 & \ddots & \vdots \\ \vdots & \ddots & \ddots & -1 \\ -1 & \dots & -1 & X - 1 \end{array} \right|_{[ n ]} = (X - n) \left| \begin{array}{cccc} 1 & -1 & \dots & -1 \\ 1 & X - 1 & \ddots & \vdots \\ \vdots & \ddots & \ddots & -1 \\ 1 & \dots & -1 & X - 1 \end{array} \right|_{[ n ]} C_{1} \gets C_{1} + \ldots + C_{n} \\ = (X - n) \left| \begin{array}{ccccc} 1 & -1 & -1 & \dots & -1 \\ 0 & X & 0 & \dots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ \vdots & & \ddots & X & 0 \\ 0 & \dots & \dots & 0 & X \end{array} \right|_{[ n ]} L_{2} \gets L_{2} - L_{1} = X^{n - 1} (X - n). \end{array}
$$

Exemple Soient $x_{1},\ldots,x_{n}\in C$. Nous savons déjà que la matrice de Vandermonde inversible si et seulement si $x_{1},\ldots,x_{n}$ sont distincts. $\begin{pmatrix}1&x_{1}&x_{1}^{2}&\cdots&x_{1}^{n-1}\\ \vdots&\vdots&\vdots&&\vdots\\ 1&x_{n}&x_{n}^{2}&\cdots&x_{n}^{n-1}\end{pmatrix}$ de $x_{1},\ldots,x_{n}$ est

Nous allons retrouver ce résultat en montrant que son déterminant vaut $\prod_{1\leqslant i<j\leqslant n}(x_{j}-x_{i})$, mais honnêtement, si on veut seulement la condition nécessaire et suffisante d'inversibilité des matrices de Vandermonde, le calcul qui suit est bien trop compliqué.

Démonstration Pour tous $x_{1},\ldots,x_{n}\in\mathbb{C}$, notons $V_{n}(x_{1},\ldots,x_{n})$ le déterminant de Vandermonde de $x_{1},\ldots,x_{n}$ et $V_{n+1}(x_{1},\ldots,x_{n},X)$ le déterminant de Vandermonde de $x_{1},\ldots,x_{n}$ et $X$. Attention, $V_{n+1}(x_{1},\ldots,x_{n},X)$ est un polynôme!

- Fixons $x_{1},\ldots,x_{n}\in\mathbb{C}$ distincts. Un simple développement par rapport à la $(n+1)^{\text{ème}}$ ligne montre que $V_{n+1}(x_{1},\ldots,x_{n},X)=a_{n}X^{n}+\ldots+a_{1}X+a_{0}$ pour certains $a_{0},\ldots,a_{n}\in\mathbb{C}$, donc $V_{n+1}(x_{1},\ldots,x_{n},X)$ est de degré au plus $n$. En outre, $a_{n}=V_{n}(x_{1},\ldots,x_{n})$.

Observons ensuite que $V_{n+1}(x_1, \ldots, x_n, x_i) = 0$ pour tout $i \in [[1, n]]$ car les $i^{\text{ème}}$ et $(n+1)^{\text{ème}}$ lignes de la ma-trice de Vandermonte sous-jacente sont identiques. Le polynôme $V_{n+1}(x_1, \ldots, x_n, X)$ admet ainsi $x_1, \ldots, x_n$ pour racines distinctes, donc pour une raison de degré: $V_{n+1}(x_1, \ldots, x_n, X) = V_n(x_1, \ldots, x_n) \prod_{i=1}^{n} (X - x_i)$.

- En réalité, l'égalité obtenue reste vraie si $x_{1},\ldots,x_{n}$ ne sont pas distincts car elle s'écrit alors $0=0$.

- Finalement, pour tous $x_{1},\ldots,x_{n}\in\mathbb{C}$ :

$$
\begin{array}{c} V_{n} (x_{1}, \ldots , x_{n}) = V_{n - 1} (x_{1}, \ldots , x_{n - 1}) \prod_{i = 1}^{n - 1} (x_{n} - x_{i}) = V_{n - 2} (x_{1}, \ldots , x_{n - 2}) \prod_{i = 1}^{n - 2} (x_{n - 1} - x_{i}) \prod_{i = 1}^{n - 1} (x_{n} - x_{i}) \\ = V_{1} (x_{1}) \prod_{i = 1}^{1} (x_{2} - x_{i}) \ldots \prod_{i = 1}^{n - 1} (x_{n} - x_{i}) = \prod_{j = 2}^{n} \prod_{i = 1}^{j - 1} (x_{j} - x_{i}) = \prod_{1 \leqslant i < j \leqslant n} (x_{j} - x_{i}). \end{array}
$$

### 6 DÉTERMINANT D'UN ENDOMORPHISME

Nous sommes maintenant au point sur la notion de volume orienté généralisé, mais une question subsiste — comment les endomorphismes se comportent-ils vis-à-vis d'un volume orienté? On a noté ci-dessous $B_{2}$ la base canonique de $R^{2}$.

![Figure](figures/determinants-6-p12-1.jpg)

$$

## L6 p. 4, lignes 182-319
Supposons $A$ triangulaire, mettons triangulaire supérieure. Par définition, $\det(A) = \sum_{\sigma \in \mathfrak{S}_n} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i),i}$. Le produit est nul dès lors qu'il existe $i_0$ tel que $\sigma(i_0) > i_0$. On montre par récurrence que :

$$
\forall i \in [ [ 1, n ] ], \quad \sigma (i) \leqslant i \quad \Longrightarrow \quad \forall i \in [ [ 1, n ] ], \quad \sigma (i) = i \quad c^{\prime} \text { est - à - dire } \quad \sigma = \text { id }
$$

Ainsi, $\det(A)=\varepsilon(\mathrm{id})\prod_{i=1}^{n}a_{\mathrm{id}(i),i}=a_{1,1}\times a_{2,2}\times\cdots\times a_{n,n}.$

On généralise ce résultat aux déterminants triangulaires par blocs. Ce résultat est utilisé à tour de bras dès lors qu'il est question de sous-espaces stables.

**Théorème 5.11 : Déterminant triangulaire par blocs**

Soit A une matrice triangulaire par blocs, c'est-à-dire de la forme :

$$
A = \left[ \begin{array}{ccc} A_{1} & \star & \star \\ & \ddots & \star \\ & & A_{r} \end{array} \right] \quad \text {avec} A_{1} \in \mathcal {M}_{p_{1}} (\mathbb {K}), \ldots , A_{r} \in \mathcal {M}_{p_{r}} (\mathbb {K})
$$

$$
\text { Alors, } \det (A) = \det (A_{1}) \times \dots \times \det (A_{r}).
$$

Attention, en général, $\det\begin{bmatrix}A & B \\ C & D\end{bmatrix}\neq\det(A)\det(D)-\det(B)\det(C)$ (même pour des blocs carrés).

### Démonstration

On se contente de montrer le résultat pour deux blocs, la propriété se généralise par récurrence. On pose :

$$
M = \left[ \begin{array}{cc} A & B \\ 0 & C \end{array} \right] \in \mathcal {M}_{p + q} (\mathbb {K}) \quad \text {avec} A \in \mathcal {M}_{p} (\mathbb {K}), B \in \mathcal {M}_{p, q} (\mathbb {K}), C \in \mathcal {M}_{q} (\mathbb {K})
$$

On exploite l'égalité $M=\begin{bmatrix}A & B \\ 0_{qp} & C\end{bmatrix}=\begin{bmatrix}I_{p} & 0_{pq}\\ 0_{qp} & C\end{bmatrix}\begin{bmatrix}A & B\\ 0_{qp} & I_{q}\end{bmatrix}$ et la multiplicativité du déterminant.

### Exemple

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

Une autre possibilité pour calculer un déterminant consiste à le développer par rapport à une de ses lignes ou une de ses colonnes.

### Définition 5.12 : Mineurs et cofacteurs

Soit $A = (a_{i,j}) \in \mathcal{M}_n(\mathbb{K})$. On note $A_{i,j}$ la matrice obtenue en ôtant la $i^{\text{ème}}$ ligne et la $j^{\text{ème}}$ colonne de $A$. On appelle alors :

- mineur relatif à $a_{i,j}$ le scalaire $\det(A_{i,j})$.

- cofacteur de $a_{i,j}$ le scalaire $(-1)^{i+j} \det(A_{i,j})$.

- comatrice de $A$ la matrice des cofacteurs de $A$.

La comatrice est, en général, notée Com(A) ou $\widetilde{A}$.

### Exemple

On considère la matrice $A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$.

- $A_{2,3} = \begin{bmatrix} 1 & 2 \\ 7 & 8 \end{bmatrix}$, le mineur relatif à $a_{2,3}$ vaut $\begin{vmatrix} 1 & 2 \\ 7 & 8 \end{vmatrix} = -6$ et le cofacteur associé $(-1)^{2+3} \begin{vmatrix} 1 & 2 \\ 7 & 8 \end{vmatrix} = 6$.

- La comatrice $^{1}$ de A est Com(A) = -3 $\begin{bmatrix} 1 & -2 & 1 \\ -2 & 4 & -2 \\ 1 & -2 & 1 \end{bmatrix}$.

- Théorème 5.13 : Développement par rapport à une ligne / à une colonne
En conservant les mêmes notations,

$$
\bullet \quad \forall i \in [ [ 1, n ] ], \quad \det (A) = \sum_{j = 1}^{n} (-1)^{i + j} \det (A_{i, j}) a_{i, j} (\text { développement } / \text { ligne } i)
$$

$$
\bullet \quad \forall j \in [ [ 1, n ] ], \quad \det (A) = \sum_{i = 1}^{n} (\underbrace {-1)^{i + j} \det (A_{i , j})}_{\text { cofacteur }} a_{i, j} (\text { développement } / \text { colonne } j)
$$

On retrouve immédiatement le déterminant d'une matrice triangulaire :

$$
\left| \begin{array}{cccc} a_{1, 1} & a_{1, 2} & \ldots & a_{1, n} \\ 0 & a_{2, 2} & \ddots & \vdots \\ \vdots & \ddots & \ddots & a_{n - 1, n} \\ 0 & \ldots & 0 & a_{n, n} \end{array} \right| = a_{1, 1} \times \left| \begin{array}{ccc} a_{2, 2} & \ldots & a_{2, n} \\ 0 & \ddots & \vdots \\ 0 & 0 & a_{n, n} \end{array} \right| = \dots = a_{1, 1} \times a_{2, 2} \times \dots \times a_{n, n}
$$

### Exemples

On pose

$$
A = \left[ \begin{array}{cccc} 1 & 2 & 5 & -3 \\ 0 & 8 & 0 & 0 \\ 5 & 1 & 3 & 4 \\ 0 & 0 & -2 & 2 \end{array} \right] \text {et} B = \left[ \begin{array}{ccc} x & 4 & 2 x + 1 \\ 2 & x & 3 \\ -3 x & 0 & 5 \end{array} \right].
$$

- En développant par rapport à $L_{2}$, on trouve $\det(A) = -48$.

- Sans calcul, $\det(B)$ est un polynôme en $x$ de degré au plus 3.

1. essayez de la calculer de tête.

<!-- p. 6 -->
Exercice 2 – Polynôme caractéristique de la matrice compagnon (♡)

Calculer $\det(xI_{p}-M)$ où $p\geqslant2,(a_{0},\ldots,a_{p-1})\in\mathbb{K}^{p}$, et:

$$
M = \left[ \begin{array}{ccccc} 0 & 0 & \dots & 0 & -a_{0} \\ 1 & \ddots & \ddots & \vdots & -a_{1} \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & 0 & \vdots \\ 0 & \dots & 0 & 1 & -a_{p - 1} \end{array} \right]
$$

La formule de développement par les lignes/colonnes nous permet de démontrer le résultat suivant.

Théorème 5.14 : Formule d'inversion

Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Alors, $A \times \text{Com}(A)^{\top} = \text{Com}(A)^{\top} \times A = \det(A)I_{n}$.

En particulier, si A est inversible, $A^{-1} = \frac{1}{\det(A)} \text{Com}(A)^{\top}$.

Ce résultat joue davantage un rôle théorique que pratique dans le calcul de l'inverse d'une matrice.

Mais, très utile : si $ad - bc \neq 0$, alors $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ est inversible et $\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

### C – Déterminant d'un endomorphisme

- Théorème / Définition 5.15 : Déterminant d'un endomorphisme

Soit $f \in \mathcal{L}(E)$ avec $E$ un $\mathbb{K}$ -e.v. de dimension $n \in \mathbb{N}^*$. $\det(\mathrm{Mat}_{\mathcal{B}}(f))$ ne dépend pas de la base $\mathcal{B}$ choisie. On l'appelle déterminant de l'endomorphisme $f$ et on le note $\det(f)$.

## L7 p. 3, lignes 121-137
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

## L7 p. 4, lignes 139-165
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

$$
\det (M) = \det (A) \times \det (C)
$$

$$
\Delta = \left| \begin{array}{cccc} 1 & 0 & 1 & 1 \\ 2 & -1 & 3 & 0 \\ -1 & 3 & 5 & 1 \\ 0 & 2 & 1 & -2 \end{array} \right|.
$$

Exercise 3. Calculer

### 2.2 Déterminant d'un produit de l'inverse ou d'une transposée

## L7 p. 5, lignes 196-234
Exercice 5. Calculer

$$
\Delta = \left| \begin{array}{ccccc} a & b & b & b & b \\ b & a & b & b & b \\ b & b & a & b & b \\ b & b & b & a & b \\ b & b & b & b & a \end{array} \right|.
$$

### 2.3 Développement par rapport à une colonne ou une ligne

Théorème 6. Soit $A = (a_{i,j})_{\substack{1 \leq i \leq n \\ 1 \leq j \leq n}} \in \mathcal{M}_n(\mathbb{K})$.

On note $A_{i,j}$ la matrice obtenue en supprimant la ligne $i$ et la colonne $j$ de $A$.

1. Si $j \in [1, n]$, alors $\det(A) = \sum_{i=1}^{n} (-1)^{i+j} a_{i,j} \det(A_{i,j})$ (développement $p/r$ à la colonne $j$).

2. Si $i \in [1, n]$, alors $\det(A) = \sum_{j=1}^{n} (-1)^{i+j} a_{i,j} \det(A_{i,j})$ (développement $p/r$ à la ligne $i$).

$\mathbf{Exercice 6.}$ Calculer $\Delta = \left| \begin{array}{cccc}1 & 0 & -1 & 5\\ 0 & -1 & 3 & 0\\ 0 & 1 & 5 & 1\\ 2 & 0 & 0 & -2 \end{array} \right|$ et $\Delta_n = \left| \begin{array}{cccc}0 & \dots & 0 & a_n\\ \vdots & \ddots & \ddots & 0\\ 0 & a_2 & \ddots & \vdots \\ a_1 & 0 & \dots & 0 \end{array} \right|$ (matrice antidiagonale).

<!-- p. 6 -->
Point méthode : Pour calculer un déterminant, on peut :

1. appliquer l'algorithme du pivot de Gauss sur les lignes ou les colonnes pour se ramener au calcul du déterminant d'une matrice triangulaire;

le déterminant d'une matrice triangulaire est le produit de ses coefficients diagonaux ;

2. effectuer des opérations élémentaires sur les lignes et les colonnes pour faire apparaître un maximum de 0 sur une ligne ou une colonne;
ensuite on développe par rapport à cette ligne ou cette colonne;

3. si la somme des coefficients de chaque ligne donne le même résultat, remplacer la première colonne par la somme des colonnes, annuler tous ses coefficients sauf un puis développer par rapport à cette première colonne ;

4. par un développement par rapport à une ligne ou une colonne, obtenir une relation de récurrence entre le déterminant d'ordre n et celui d'ordre n - 1, puis trouver le résultat à l'ordre n par un raisonnement en cascade ou par récurrence.

### 3 Déterminant d'une famille de vecteurs ou d'un endomorphisme

Dans cette section, $E$ est un $\mathbb{K}$ -e.v. de dimension finie $n \geq 2$ et de base $\mathcal{B} = (e_1, \ldots, e_n)$.

### 3.1 Déterminant d'une famille de vecteurs dans une base

Définition 1. Soient $(u_{1},\ldots ,u_{n})$, une famille de $n$ vecteurs de $E$, où $n = \dim (E)$.

## L8 p. 2, lignes 75-104
$$
\forall A \in \mathcal {M}_{n} (\mathbb {K}), \quad \det (A) = \det (A^{\top})
$$

Corollaire 2.11 — Le déterminant d'une matrice A de $\mathcal{M}_{n}(\mathbb{K})$ ne change pas, si à une ligne de $A$ on ajoute une combinaison linéaire des autres lignes de $A$.

### Calcul de déterminant

♦ Développement par rapport à la $j^{ième}$ colonne

Théorème 2.12 — Soit $A = (a_{ij})$ une matrice de $\mathcal{M}_n(\mathbb{K})$ et $j\in [1,n]$, on a :

$$
\det (A) = \sum_{k = 1}^{n} (-1)^{k + j} a_{k j} \Delta_{k j}^{A}
$$

où, pour tout $k \in [1, n]$, $\Delta_{kj}^{A}$ est le déterminant de la matrice obtenue à partir de $A$ en ôtant la $k$. $ième$ ligne et la $j$ $ième$ colonne.

<!-- p. 3 -->
### ♦ Développement par rapport à la i $^{ième}$ ligne

Théorème 2.13 — Soit $A = (a_{ij})$ une matrice de $\mathcal{M}_n(\mathbb{K})$ et $i \in [1, n]$, on a : $\det(A) = \sum_{k=1}^{n} (-1)^{i+k} a_{ik} \Delta_{ik}^A$ où pour tout $k \in [1, n]$, $\Delta_{ik}^A$ est le déterminant de la matrice obtenue à partir de $A$ en ôtant la $i^{\text{ième}}$ ligne et la $k^{\text{ième}}$ colonne.

### Déterminant d'une famille de vecteurs dans une base

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n \geqslant 1$, $\mathcal{B}$ une base de $E$ et $(x_{1}, \ldots, x_{n})$ une famille de $n$ vecteurs de $E$.

Définition : On appelle déterminant de la famille $(x_{1},\ldots,x_{n})$ dans la base B le déterminant de la matrice de $\mathcal{M}_{n}(\mathbb{K})$ dont la $j^{ième}$ colonne est constituée des coordonnées du vecteur $x_{j}$ dans B. On le note det $(x_{1},\ldots,x_{n})$.

Commentaire ▷ Si on désigne par $(a_{1j},\ldots,a_{nj})$ les coordonnées de $x_{j}$ dans la base B, on a :

## L8 p. 5, lignes 176-229
▶ L'opération élémentaire $L_{i} \leftarrow \lambda L_{i}$, multiplie le déterminant par $\lambda$.

▶ L'opération élémentaire $L_{i} \leftarrow L_{i} + \lambda L_{j}, i \neq j$, laisse le déterminant invariant.

Les résultats sont analogues si on travaille sur les colonnes de la matrice.

Mise en œuvre : tous les exercices de ce chapitre.

Example 2.1 - Calculer $D = \begin{vmatrix} 1 & 2 & 3 \\ 4 & 9 & 6 \\ 7 & 8 & 9 \end{vmatrix}$.

▷ Les opérations $L_{2} \leftarrow L_{2} - 4L_{1}$ et $L_{3} \leftarrow L_{3} - 7L_{1}$ donnent: $D = \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & -6 \\ 0 & -6 & -12 \end{vmatrix}$.

$\triangleright$ L'opération $L_{3} \leftarrow L_{3} + 6L_{2}$ donne: $D = \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & -6 \\ 0 & 0 & -48 \end{vmatrix}$.

▷ On en déduit (théorème 2.5) que : D = -48.

- Comment utiliser les opérations élémentaires pour calculer un déterminant

Méthode 2.2 — On utilise des opérations élémentaires pour faire apparaître dans une colonne (ou une ligne) le plus de zéros possibles puis on développe suivant cette colonne. Par exemple :

▶ on peut ajouter à une colonne une ou plusieurs des autres colonnes afin d'obtenir une colonne formée d'éléments identiques ou de 0 ;

▶ on factorise ensuite le déterminant par ce facteur commun, ce qui fait apparaître une colonne de 1 et de 0 ;

▶ des opérations élémentaires sur les lignes permettent alors de faire apparaître un seul 1 et des 0 dans cette colonne ;

▶ on développe par rapport à cette colonne.

Mise en œuvre : tous les exercices de ce chapitre.

Example 2.2 - Soit $a$, $b$ et $c$ trois nombres complexes, calculer $D = \begin{vmatrix} 0 & a & b & c \\ a & 0 & b & c \\ a & b & 0 & c \\ a & b & c & 0 \end{vmatrix}$.

<!-- p. 6 -->
> Les sommes des éléments de chaque ligne sont égales ; on ajoute donc à la première colonne les trois autres et il vient :

$$
D = \left| \begin{array}{cccc} a + b + c & a & b & c \\ a + b + c & 0 & b & c \\ a + b + c & b & 0 & c \\ a + b + c & b & c & 0 \end{array} \right| = (a + b + c) \left| \begin{array}{cccc} 1 & a & b & c \\ 1 & 0 & b & c \\ 1 & b & 0 & c \\ 1 & b & c & 0 \end{array} \right|.
$$

On retranche la première ligne aux trois autres, puis on développe par rapport à la première colonne :

$$
D = (a + b + c) \left| \begin{array}{cccc} 1 & a & b & c \\ 0 & -a & 0 & 0 \\ 0 & b - a & -b & 0 \\ 0 & b - a & c - b & -c \end{array} \right| = (a + b + c) \left| \begin{array}{ccc} - a & 0 & 0 \\ b - a & -b & 0 \\ b - a & c - b & -c \end{array} \right|.
$$

▷ Le déterminant obtenu est triangulaire et par conséquent : $D = -abc(a + b + c)$.

- Comment justifier qu'une famille $(\varepsilon_{1},\ldots,\varepsilon_{n})$ d'un K-espace vectoriel E de dimension n est une base

Méthode 2.3 — ▶ On choisit une base B dans laquelle on connaît les coordonnées de chaque vecteur  $\varepsilon_{i}$ ;

▶ on calcule  $\det_{\mathcal{B}}(\varepsilon_{1},\ldots,\varepsilon_{n})$ ;

▶ on vérifie que ce déterminant est non nul.

## L9 p. 18, lignes 974-1197
donc det(A) = 0.

<!-- p. 19 -->
### 2 Développement suivant une colonne ou une ligne

On suppose dans cette partie $n \geqslant 2$.

Proposition 33

Soit A une matrice carrée de la forme :

$$
A = \left( \begin{array}{cccc} & & & 0 \\ & A^{\prime} & & \vdots \\ & & & 0 \\ \hline * & \dots & * & a_{n, n} \end{array} \right).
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
\det A = a_{n, n} \det A^{\prime},
$$

où $A'$ est la sous-matrice de $A$ obtenue en supprimant la dernière ligne et la dernière colonne. Le résultat est alors immédiat par récurrence.

Ex. 19. Soit a, b et c trois scalaires. Cherchons une expression factorisée du déterminant :

$$
\Delta = \left| \begin{array}{ccc} 1 & a & a^{2} \\ 1 & b & b^{2} \\ 1 & c & c^{2} \end{array} \right|.
$$

On a successivement :

$$
\Delta = \left| \begin{array}{ccc} 1 & a & a^{2} \\ 0 & b - a & b^{2} - a^{2} \\ 0 & c - a & c^{2} - a^{2} \end{array} \right|
$$

$$
= (b - a) (c - a) \left| \begin{array}{ccc} 1 & a & a^{2} \\ 0 & 1 & b + a \\ 0 & 1 & c + a \end{array} \right|
$$

$$
\begin{array}{l} {L_{2} \leftarrow L_{2} - L_{1}} \\ {L_{3} \leftarrow L_{3} - L_{1}} \end{array}
$$

$$
= (b - a) (c - a) \left| \begin{array}{ccc} 1 & a & a^{2} \\ 0 & 1 & b + a \\ 0 & 0 & c - b \end{array} \right|
$$

(mise en facteur dans $L_{2}$ et $L_{3}$ )

$$
= (b - a) (c - a) (c - b).
$$

$$
L_{3} \leftarrow L_{3} - L_{2}
$$

(déterminant d'une matrice triangulaire)

<!-- p. 20 -->
### Chapitre 26. Déterminants

**Définition 8**

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$ et $(i,j)\in [[1,n]]^2$. On appelle:

- mineur d'indice $(i,j)$ le déterminant $\Delta_{i,j}$ de la matrice extraite de $A$ obtenue en supprimant la $i$ -ème ligne et la $j$ -ème colonne de $A$,

- cofacteur d'indice $(i,j)$ le scalaire $(-1)^{i + j}\Delta_{i,j}$.

Remarque Les matrices obtenues à partir de la matrice A dans la définition précédente sont des matrices carrées de taille n - 1, ce qui justifie l'existence de $\Delta_{i,j}$.

Théorème 35 (Développement suivant une colonne)

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$. On a :

$$
\forall j \in [ 1, n ] \quad \det A = \sum_{i = 1}^{n} a_{i, j} (-1)^{i + j} \Delta_{i, j}.
$$

-Démonstration page 1009.

En appliquant ce résultat à la transposée, on obtient le théorème suivant.

Théorème 36 (Développement suivant une ligne)

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}\in \mathcal{M}_n(\mathbb{K})$. On a :

$$
\forall i \in [ [ 1, n ] ] \quad \det A = \sum_{j = 1}^{n} a_{i, j} (-1)^{i + j} \Delta_{i, j}.
$$

Exo 26.7

Exo 26.8

Point méthode Dans la pratique, pour calculer un déterminant, on pourra combiner l'utilisation des opérations élémentaires pour faire apparaître des coefficients nuls et la formule de développement suivant une ligne ou une colonne (qui contient beaucoup de coefficients nuls par exemple).

### 3 Déterminant de Vandermonde

**Définition 9**

Étant donné des scalaires $x_0, \ldots, x_n$, on appelle déterminant de Vandermonde associé à la liste $(x_0, \ldots, x_n)$ le déterminant de la matrice de taille $n+1$ suivante :

$$
\left( \begin{array}{cccc} 1 & 1 & \dots & 1 \\ x_{0} & x_{1} & \dots & x_{n} \\ x_{0}^{2} & x_{1}^{2} & \dots & x_{n}^{2} \\ \vdots & \vdots & & \vdots \\ x_{0}^{n} & x_{1}^{n} & \dots & x_{n}^{n} \end{array} \right).
$$

Il sera noté $V(x_{0},\ldots,x_{n})$.

<!-- p. 21 -->
Proposition 37

Étant donné des scalaires $x_0, \ldots, x_n$, on a :

$$
V (x_{0}, x_{1}, \dots , x_{n}) = \prod_{0 \leqslant j < i \leqslant n} (x_{i} - x_{j}).
$$

.Démonstration page 1010-

Principe de démonstration. Démonstration par récurrence sur n, en remarquant que l'application $x \mapsto V(x_{0}, x_{1}, \ldots, x_{n-1}, x)$ est une fonction polynomiale, de degré inférieur ou égal à n et dont le coefficient de degré n est $V(x_{0}, x_{1}, \ldots, x_{n-1})$.

Remarque L'exemple 19 de la page 999 est un cas particulier de calcul de déterminant de Vandermonde.

Çorollaire 38

Si $x_0, x_1, \ldots, x_n$ sont des scalaires deux à deux distincts, la matrice :

$$
A = \left( \begin{array}{cccc} 1 & 1 & \dots & 1 \\ x_{0} & x_{1} & \dots & x_{n} \\ x_{0}^{2} & x_{1}^{2} & \dots & x_{n}^{2} \\ \vdots & \vdots & & \vdots \\ x_{0}^{n} & x_{1}^{n} & \dots & x_{n}^{n} \end{array} \right)
$$

dite matrice de Vandermonde est inversible.

La réciproque est vraie mais évidente par contraposée, puisque si deux des $x_{i}$ sont égaux, la matrice a deux colonnes identiques.

Remarque En notant $(L_{0},\ldots,L_{n})$ la famille des polynômes de Lagrange associée à la liste $(x_{0},\ldots,x_{n})$, la matrice A du corollaire 38 est précisément la transposée de la matrice de la base canonique de $\mathbb{IK}_{n}[X]$ dans la base $(L_{0},\ldots,L_{n})$.

En effet, pour $k \in [0, n]$, selon la formule d'interpolation de Lagrange :

$$
X^{k} = \sum_{i = 0}^{n} x_{i}^{k} L_{i},
$$

ce qui montre que la $k+1$ -ième ligne de A est la famille des coordonnées de $X^{k}$ dans la base $(L_{0},\ldots,L_{n})$.

<!-- p. 22 -->
### VII Comatrice

Définition 10

Soit $A = (a_{i,j})_{1 \leqslant i,j \leqslant n} \in \mathcal{M}_{n}(\mathbb{K})$. On appelle comatrice de A, notée $\text{Com}(A)$, la matrice des cofacteurs de A, c'est-à-dire la matrice $B = (b_{i,j})_{1 \leqslant i,j \leqslant n}$ où $b_{i,j}$ est le cofacteur de $a_{i,j}$ dans A.

Proposition 39

Soit $A\in \mathcal{M}_n(\mathbb{K})$. On a :

$$
A \operatorname{Com} (A)^{T} = \operatorname{Com} (A)^{T} A = (\det A) I_{n}.
$$

.Démonstration page 1011.

Principe de démonstration. Posons $A \operatorname{Com}(A)^{T} = (c_{i,k})_{1 \leqslant i, k \leqslant n}$.

On interprète le coefficient $c_{i,k}$ comme étant le résultat du développement selon une ligne du déterminant d'une matrice judicieusement construite.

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
## Démonstrations

Proposition 2 Soit $c_1$ et $c_2$ des cycles à supports respectifs $A_1$ et $A_2$. On suppose que $A_1 \cap A_2 = \varnothing$. Soit $x \in [1, n]$.

Premier cas : $x \notin A_{1} \cup A_{2}$. Alors x est invariant par $c_{1}$ et $c_{2}$, donc aussi par la composée de ces deux permutations. Dans ce cas :

## L9 p. 29, lignes 1629-1747
$$

Or, la restriction à $[1, n-1]$ de toute permutation $\sigma$ vérifiant $\sigma(n) = n$ est une permutation $s$ de $[1, n-1]$. Réciproquement, en prolongeant une permutation $s \in S_{n-1}$ par $s(n) = n$, on obtient une permutation $\sigma \in S_n$. De plus, on a alors $\varepsilon(s) = \varepsilon(\sigma)$ puisqu'une décomposition de $s$ en produit de $k$ transpositions donne également une décomposition de $\sigma$ en produit de $k$ transpositions. Ainsi, $\sigma \mapsto \sigma_{|_{[1,n-1]}}$ permet de définir une bijection de $\{\sigma \in S_n : \sigma(n) = n\}$ vers $S_{n-1}$ et l'on peut effectuer le changement d'indice $[s = \sigma_{|_{[1,n-1]}}]$ :

$$
\det A = \sum_{s \in S_{n - 1}} \varepsilon (s) a_{s (1), 1} a_{s (2), 2} \dots a_{s (n - 1), n - 1} a_{n, n} = a_{n, n} \det A^{\prime}.
$$

Théorème 35 Notons $\mathcal{B} = (e_i)_{1\leqslant i\leqslant n}$ la base canonique de $\mathbb{IK}^n$ et $C_1,\ldots ,C_n$ les colonnes de $A$. Fixons $j\in [[1,n]]$. Puisque $C_j = \sum_{i = 1}^{n}a_{i,j}e_i$, la linéarité du déterminant par rapport à la $j$ -ème place donne :

$$
\begin{array}{l} \det A = \det_{\mathcal {B}} \left(C_{1}, \ldots , C_{j - 1}, \sum_{i = 1}^{n} a_{i, j} e_{i}, C_{j + 1}, \ldots , C_{n}\right) \\ = \sum_{i = 1}^{n} a_{i, j} \underbrace {\det_{\mathcal {B}} (C_{1} , \ldots , C_{j - 1} , e_{i} , C_{j + 1} , \ldots , C_{n})}_{:= D_{i, j}}. \end{array}
$$

Pour conclure, prouvons que : $\forall i\in[1,n]\quad D_{i,j}=(-1)^{i+j}\Delta_{i,j}$. Fixons $i\in[1,n]$.

En effectuant les échanges suivants entre colonnes successives :

$$
C_{k} \leftrightarrow C_{k + 1} \quad \text { pour } k \text { allant de } j \text { à } n - 1,
$$

on obtient :

$$
D_{i, j} = (-1)^{n - j} \det_{\mathcal {B}} (C_{1}, \ldots , C_{j - 1}, C_{j + 1}, \ldots , C_{n}, e_{j}).
$$

<!-- p. 30 -->
### Chapitre 26. Déterminants

En effectuant alors les échanges suivants entre lignes successives :

$$
L_{k} \leftrightarrow L_{k + 1} \quad \text { pour } k \text { allant de } i \text { à } n - 1,
$$

on obtient $D_{i,j}=(-1)^{n-j}(-1)^{n-i}\det(B)=(-1)^{i+j}\det(B)$, avec $B\in\mathcal{M}_{n}(\mathbb{K})$ de la forme :

$$
B = \left( \begin{array}{cccc} & & & 0 \\ & A^{\prime} & & \vdots \\ & & & 0 \\ \hline * & \dots & * & 1 \end{array} \right),
$$

où $A'$ est la sous-matrice de $A$ obtenue en supprimant sa $i$ -ème ligne et sa $j$ -ème colonne. On a alors, d'après la proposition 33 de la page 999 :

$$
\det (B) = \det (A^{\prime}) = \Delta_{i, j} \qquad \text {puis} \qquad D_{i, j} = (-1)^{i + j} \Delta_{i, j}.
$$

D'où le résultat.

Proposition 37 Démontrons par récurrence sur n la propriété $H_{n}$ :

$$
\ll \forall (x_{0}, x_{1}, \dots , x_{n}) \in \mathbb {K}^{n + 1} \quad V (x_{0}, x_{1}, \dots , x_{n}) = \prod_{0 \leqslant j < i \leqslant n} (x_{i} - x_{j}). \gg
$$

- La propriété $H_{1}$ est vraie car, si $x_{0}$ et $x_{1}$ sont des scalaires, on a :

$$
V (x_{0}, x_{1}) = \left| \begin{array}{cc} 1 & 1 \\ x_{0} & x_{1} \end{array} \right| = x_{1} - x_{0}.
$$

- Soit $n \geqslant 2$ tel que $H_{n-1}$ soit vraie; prenons des scalaires $x_0, x_1, \ldots, x_n$.

\* Si les scalaires $x_0, x_1, \ldots, x_n$ ne sont pas distincts, le déterminant $V(x_0, x_1, \ldots, x_n)$ a deux colonnes identiques et donc il est nul.

Dans ce cas la formule $V(x_{0}, x_{1}, \ldots, x_{n}) = \prod_{0 \leqslant j < i \leqslant n} (x_{i} - x_{j})$ est vérifiée.

\* Si les scalaires $x_0, x_1, \ldots, x_n$ sont distincts deux à deux, le développement par rapport à la dernière colonne du déterminant $V(x_0, x_1, \ldots, x_{n-1}, x)$ montre que ce dernier est une fonction $f$ polynomiale en $x$, de degré inférieur ou égal à $n$ et dont le coefficient de degré $n$ est $V(x_0, x_1, \ldots, x_{n-1})$. D'après $H_{n-1}$, on a :

$$
V (x_{0}, x_{1}, \ldots , x_{n - 1}) = \prod_{0 \leqslant j < i \leqslant n - 1} (x_{i} - x_{j});
$$

ce coefficient est donc non nul, puisque les scalaires $x_{0}, x_{1}, \ldots, x_{n-1}$ sont deux à deux distincts, et par suite, f est une fonction polynomiale de degré n.

De plus, $f$ admet comme racines $x_0, x_1, \ldots, x_{n-1}$ car, pour tout $i \in [0, n-1]$, la quantité $f(x_i)$ est un déterminant ayant deux colonnes identiques. Puisque $f$ est une fonction polynomiale de degré $n$, dont le coefficient dominant est $V(x_0, x_1, \ldots, x_{n-1})$, et qui admet pour racines les scalaires distincts $x_0, x_1, \ldots, x_{n-1}$, on a l'égalité :

$$
\forall x \in \mathbb {K} V (x_{0}, x_{1}, \ldots , x_{n - 1}, x) = V (x_{0}, x_{1}, \ldots , x_{n - 1}) \prod_{j = 0}^{n - 1} (x - x_{j}),
$$

ce qui implique :

$$
V (x_{0}, x_{1}, \dots , x_{n}) = \prod_{0 \leqslant j < i \leqslant n - 1} (x_{i} - x_{j}) \prod_{j = 0}^{n - 1} (x_{n} - x_{j}) = \prod_{0 \leqslant j < i \leqslant n} (x_{i} - x_{j}).
$$

On a ainsi établi la propriété $H_{n}$, ce qui termine la démonstration par récurrence.

<!-- p. 31 -->
### Proposition 39

- Posons $A \operatorname{Com}(A)^T = (c_{i,k})_{1 \leqslant i, k \leqslant n}$.

Étant donné deux entiers $i$ et $k$ de $[1, n]$, on a, par définition :

$$
c_{i, k} = \sum_{j = 1}^{n} a_{i, j} b_{k, j} = \sum_{j = 1}^{n} (-1)^{j + k} \Delta_{k, j} a_{i, j}.
$$

\* Si $k = i$, alors la dernière somme ci-dessus représente le développement du déterminant de $A$ suivant la $i$ -ème ligne, ce qui implique $c_{i,i} = \det A$.

\* Si $k \neq i$, alors on considère la matrice $A' = (a_{i,j}')_{1 \leqslant i, j \leqslant n}$ obtenue à partir de $A$ en recopiant la $i$ -ème ligne dans la $k$ -ième ligne. Comme $A'$ admet deux lignes identiques, son déterminant est nul et en développant ce déterminant suivant sa $k$ -ième ligne, on a :

$$
0 = \det A^{\prime} = \sum_{j = 1}^{n} (-1)^{j + k} \Delta_{k, j}^{\prime} a_{k, j}^{\prime}.
$$

Par construction, on a $a_{k,j}^{\prime}=a_{i,j}$ pour tout $j\in[[1,n]]$, et, puisque les lignes de $A$ et de $A^{\prime}$ autres que les $k$ -ièmes sont identiques, on a $\Delta_{k,j}^{\prime}=\Delta_{k,j}$. Par suite, la relation précédente devient:

$$
0 = \det A^{\prime} = \sum_{j = 1}^{n} a_{i, j} (-1)^{j + k} \Delta_{k, j} = c_{i, k}.
$$

On a donc l'égalité $A\operatorname{Com}(A)^{T} = (\det A)I_{n}$.

- On démontre de manière analogue, en utilisant des développements par rapport aux colonnes, la relation $\mathrm{Com}(A)^{T} A = (\det A) I_{n}$.
