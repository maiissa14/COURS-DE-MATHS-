# Dossier de la partie IV

## Plan

I. Déterminant d'une matrice carrée
II. Propriétés du déterminant
III. Calcul et applications des déterminants
IV. Familles de vecteurs et endomorphismes
  A. Déterminant d'une famille dans une base
    1. Définition
    2. Propriétés
    3. Caractérisation des bases
    4. Changement de base et orientation
  B. Déterminant d'un endomorphisme
    1. Définition et premiers exemples
    2. Composition et effet sur une famille
    3. Caractérisation des automorphismes
  C. Polynôme caractéristique
    1. Cas d'une matrice carrée
    2. Cas d'un endomorphisme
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
| IV | endomorphismes | $f$, $g$ | u, v, φ, ψ |
| IV, VI | famille de vecteurs | $(u_1,\ldots,u_n)$ | (x_1, …, x_n), (a_1, …, a_n), 𝓧, 𝓕 |
| IV | polynôme caractéristique | $\chi_A$, $\chi_f$ | χ_u |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | toutes | Écrire le déterminant $\det(A)$ ; garder les barres pour les tableaux. |
| D2 | toutes | R8 | Définition retenue : linéaire par rapport à chaque colonne, antisymétrique, valeur 1 en $I_n$ (programme). La version alternée est équivalente par R10. |
| D21 | IV | R184 | C3 : lire $\det(\lambda f+\mu g)\neq\lambda\det(f)+\mu\det(g)$ en général. |
| D22 | IV | R194 | La preuve du degré utilise la somme sur les permutations de la partie VI : mettre un renvoi à R249. Lire $P\in\mathrm{GL}_n(\mathbb{K})$. |
| D23 | IV | R165 | Base et déterminant dans la base $\mathcal{B}$, même quand L8 omet l'indice. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| determinants-6-p12-1.jpg | parallélogramme x = (2, 1), y = (-1, 1), aire 3 | R181 |
| determinants-6-p12-2.jpg | image u(x) = (3, -1), u(y) = (0, 2), aire 6 | R181 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l101-142 | E est un K-espace vectoriel de dimension finie n, B une base de E |
| L2:l453-479,l781 | E est de dimension n, muni d'une base B |
| L2:l482-581,l783-823 | E est de dimension n |
| L4:l13-1066 | K est un corps commutatif, en pratique R ou C |
| L5:l142-170,l223-340 | E est de dimension n, B une base de E, A la matrice de la famille dans B |
| L5:l342-360 | K = R seulement |
| L5:l742-748 | B est une base fixée de E, de dimension finie non nulle |
| L6:l96-351 | E est un K-espace vectoriel de dimension finie n non nulle |
| L7:l230-277 | E est de dimension finie n, au moins 2, de base B |
| L8:l100-130 | E est de dimension n non nulle, B une base de E |
| L8:l133-165 | E est de dimension n non nulle, B une base de E |
| L9:l521-660,l1467-1534 | E est de dimension finie n |
| L9:l664-751,l1536-1580 | E est de dimension n non nulle |
| L9:l756-928 | n non nul, E de dimension n, K = R ou C |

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

ERREUR | R194 | - | L5 p.11 | P dans GL_n(C) | P dans GL_n(K) | A et B dans M_n(K)

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R152 | Déterminant d'une famille de n vecteurs dans une base | définition | L1:l103-107,L2:l453-459,L3:l403-413,L5:l375-377,L7:l230-242,L8:l98-108,L9:l811-815 | IV.A.1 | mixte |
| R153 | Dépend de la base, et seulement pour n vecteurs en dimension n | mise en garde | L3:l415-417,L5:l236-244,L7:l230-242 | IV.A.1 | mixte |
| R154 | Déterminant de la base dans elle-même | exemple | L2:l461 | IV.A.1 | garder L2 |
| R155 | Déterminant d'une matrice et colonnes dans la base canonique | exemple | L2:l465,L9:l756-762 | IV.A.1 | mixte |
| R156 | Déterminant d'une famille dans deux bases | exemple | L3:l419-421,L3:l645-659 | IV.A.1 | garder L3 |
| R157 | Linéarité, antisymétrie, ajout d'une combinaison des autres vecteurs | propriété | L2:l469-473,L3:l423-433,L8:l110-118,L9:l588-590 | IV.A.2 | mixte ; à compléter : preuve par les colonnes |
| R158 | Caractérisation des bases | théorème + preuve | L1:l136-138,L2:l475-479,L2:l781,L3:l435-447,L4:l889-895,L4:l924-928,L5:l328-334,L6:l129-133,L7:l255-257,L8:l120-130,L9:l619-633 | IV.A.3 | mixte |
| R159 | Famille liée et déterminant nul | corollaire | L7:l259 | IV.A.3 | garder L7 |
| R160 | Bases de K^n | corollaire | L4:l897-905 | IV.A.3 | garder L4 |
| R161 | Justifier qu'une famille est une base | méthode | L8:l223-229 | IV.A.3 | garder L8 |
| R162 | Base de R^3 donnée dans une base | exemple | L3:l449-451,L3:l661-681 | IV.A.3 | garder L3 |
| R163 | Famille liée de R^3 | exemple | L3:l453,L3:l683-697 | IV.A.3 | garder L3 |
| R164 | Base de R^3 selon deux paramètres | exemple | L4:l907-922 | IV.A.3 | garder L4 ; à compléter : a^3 + b^3 = 0 équivaut à a = -b |
| R165 | Famille des e_i + x | exemple | L8:l233-262 | IV.A.3 | garder L8 |
| R166 | Formule de changement de base | théorème + preuve | L5:l324-326,L5:l336-340,L6:l123-127,L6:l137,L9:l592-608 | IV.A.4 | mixte ; HP PT/PTSI |
| R167 | Déterminants mutuels de deux bases inverses l'un de l'autre | corollaire + preuve | L5:l328-334,L5:l336-340,L6:l135,L9:l612-617 | IV.A.4 | mixte ; HP PT/PTSI |
| R168 | Caractérisation des bases par le changement de base | preuve | L5:l336-340,L9:l619-633 | IV.A.4 | autre preuve de R158 ; démonstration HP PT/PTSI |
| R169 | Orientation d'un espace vectoriel réel | définition + preuve | L5:l342-348,L5:l352-360,L6:l139 | IV.A.4 | garder L5 |
| R170 | Le choix d'une orientation est arbitraire | remarque | L5:l350 | IV.A.4 | garder L5 |
| R171 | Le déterminant de la matrice de f ne dépend pas de la base | théorème + preuve | L1:l126-130,L2:l484-492,L2:l783-789,L3:l457-465,L3:l491-497,L5:l716,L5:l720,L6:l317-319,L7:l249-251,L8:l133-137 | IV.B.1 | mixte |
| R172 | Déterminant d'un endomorphisme | définition | L1:l132,L2:l494-504,L3:l499-503,L5:l716,L6:l317-319,L7:l253,L8:l133-137,L9:l835-843 | IV.B.1 | mixte |
| R173 | Seulement pour un endomorphisme, sans mention de base | mise en garde | L5:l718 | IV.B.1 | garder L5 |
| R174 | Déterminant de f et images des vecteurs de base | proposition + preuve | L2:l506-510,L8:l139-147,L9:l668-684 | IV.B.1 | mixte |
| R175 | Endomorphisme canoniquement associé à une matrice | théorème + preuve | L5:l722-726 | IV.B.1 | garder L5 |
| R176 | Déterminant de l'identité | exemple | L2:l514,L3:l468-476,L3:l505-507,L6:l321-325,L9:l686 | IV.B.1 | mixte |
| R177 | Déterminant d'une homothétie | exemple | L2:l516-520,L9:l719 | IV.B.1 | garder L2 |
| R178 | Endomorphisme de permutation circulaire d'une base | exemple | L2:l522-547 | IV.B.1 | garder L2 |
| R179 | Transposition sur les matrices de taille 2 | exemple | L3:l509,L3:l699-723 | IV.B.1 | garder L3 |
| R180 | Effet d'un endomorphisme sur le déterminant d'une famille | théorème + preuve | L5:l728,L5:l742-744,L9:l668-684 | IV.B.2 | garder L5 |
| R181 | Action d'un endomorphisme sur une aire orientée | exemple | L5:l687-713 | IV.B.2 | garder L5 |
| R182 | Déterminant d'une composée et de lambda f | théorème + preuve | L2:l551-559,L2:l791-805,L3:l487-489,L3:l517-525,L5:l730-732,L5:l746,L6:l321-325,L6:l327,L7:l265-269,L8:l153-159,L9:l701-709 | IV.B.2 | mixte |
| R183 | det(f o g) = det(g o f) | remarque | L2:l561,L3:l487-489,L9:l711-717 | IV.B.2 | mixte |
| R184 | Le déterminant d'un endomorphisme n'est pas linéaire | mise en garde | L5:l740 | IV.B.2 | garder L5 ; à compléter : lire « différent de » |
| R185 | Endomorphisme de carré -Id : dimension paire | exemple | L2:l565-567,L9:l721-723 | IV.B.2 | mixte |
| R186 | Caractérisation des automorphismes, déterminant de la réciproque | théorème + preuve | L1:l140,L2:l571-581,L2:l807-823,L3:l478-484,L3:l527-544,L5:l734-736,L6:l329,L7:l271-273,L8:l149-151,L8:l161-165,L9:l727-733 | IV.B.3 | garder L2 |
| R187 | Automorphismes par l'image d'une base | preuve | L3:l478-484,L3:l511-515,L5:l748,L9:l735-745 | IV.B.3 | autre preuve de R186 |
| R188 | Morphisme de groupes de GL(E) dans K* | remarque | L5:l738,L9:l749-751 | IV.B.3 | mixte ; HP PT/PTSI |
| R189 | Synthèse des équivalences | théorème | L6:l333-351 | IV.B.3 | garder L6 ; à compléter : renvois aux preuves |
| R190 | Montrer qu'une matrice est inversible ou un endomorphisme bijectif | méthode | L1:l309-325,L6:l331,L8:l264-270 | IV.B.3 | mixte |
| R191 | Automorphisme P donne X^n P(1/X) | exemple | L1:l329-334,L1:l335-352 | IV.B.3 | garder L1 |
| R192 | Combinaison de translations de polynômes | exemple | L8:l274-300 | IV.B.3 | garder L8 |
| R193 | Déterminants à coefficients dans K(X) | remarque | L5:l630-634 | IV.C.1 | garder L5 |
| R194 | Polynôme caractéristique d'une matrice carrée | théorème + preuve | L5:l636-644,L5:l648-656 | IV.C.1 | garder L5 |
| R195 | Chercher valeurs propres puis vecteurs propres | méthode | L5:l646 | IV.C.1 | garder L5 |
| R196 | Polynôme caractéristique de la matrice de uns | exemple | L5:l659-665 | IV.C.1 | garder L5 |
| R197 | Polynôme caractéristique d'un endomorphisme | théorème + preuve | L5:l750-764 | IV.C.2 | garder L5 |

# Extraits des sources

## L1 p. 4, lignes 95-115
$$
\boxed {\operatorname{Det} (A) = a_{1, 1} \times a_{2, 2} \times \dots \times a_{n, n} = \prod_{i = 1}^{n} a_{i, i}}
$$

Ainsi, le déterminant d'une matrice triangulaire est égal au produit des coefficients diagonaux.

### Déterminant d'une famille de n vecteurs, d'un endomorphisme de E

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n$.

Déterminant d'une famille de vecteurs selon une base B

Définition : Soit $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$, $\mathcal{F} = (a_1, \ldots, a_n)$ une famille de $n$ vecteurs. On appelle déterminant de la famille $\mathcal{F}$ selon la base $\mathcal{B}$, le déterminant de la matrice représentative de $\mathcal{F}$ dans la base $\mathcal{B}$. Ce déterminant est noté $\operatorname{Det}_{\mathcal{B}}(\mathcal{F})$. Ainsi, si $\mathsf{M}_{\mathcal{B}}(a_1, \ldots, a_n) = A \in \mathcal{M}_n(\mathbb{K})$, on note $\operatorname{Det}_{\mathcal{B}}(\mathcal{F}) = \operatorname{Det}(A)$.

Interprétation géométrique :

- Si $E = \mathbb{R}^2$, notons $\mathcal{B} = (e_1, e_2)$ la base canonique de $E$. Pour tout couple $(x_1, x_2) \in E^2$, le déterminant $\operatorname{Det}_{\mathcal{B}}(x_1, x_2)$ est l'aire algébrique du parallélogramme engendré sur les vecteurs $x_1$ et $x_2$. Cette aire est comptée positivement si $(x_1, x_2)$ est directe, négativement sinon.

Plus précisément, l'échelle de calcul d'aire est donnée par : l'aire du carré engendré par la base canonique B vaut 1 et l'aire algébrique a un signe. En notant A l'aire géométrique du parallélogramme reposant sur $x_{1}$ et $x_{2}$, puis $\theta \in] - \pi, \pi]$, l'angle permettant de passer de $x_{1}$ à $x_{2}$, alors l'aire algébrique vaut +A si $\theta \in [0, \pi]$ et vaut -A si $\theta \in] - \pi, 0[$.

![Figure](figures/determinant-2-p4-2.jpg)

## L1 p. 4, lignes 118-148
- Lorsque $E = \mathbb{R}^3$ (correspondant à $n = 3$ ) est l'espace muni de la base canonique $\mathcal{B}$, pour tout triplet $(x_1, x_2, x_3) \in E^3$ le déterminant $\operatorname{Det}_{\mathcal{B}}(x_1, x_2, x_3)$ est le volume algébrique du parallélépipède engendré par les trois vecteurs $x_1, x_2$ et $x_3$.

![Figure](figures/determinant-2-p4-3.jpg)

On retrouve le fait que la famille $(x_{1}, x_{2}, x_{3})$ est une base si et seulement si les vecteurs $x_{1}$, $x_{2}$ et $x_{3}$ ne sont pas coplanaires, si et seulement si le parallélépipède est non aplati, si et seulement si son volume géométrique est non nul, si et seulement si $\operatorname{Det}_{\mathcal{B}}(x_{1}, x_{2}, x_{3}) \neq 0$.

<!-- p. 5 -->
### Déterminant d'un endomorphisme

Théorème 20.5.— Soit f ∈ L(E) un endomorphisme de E. Étant donnée une base B de E, on note MB(f) la matrice représentative de f dans la base B. Alors

Pour toute base B de E, le déterminant Det (MB(f)) est indépendant de la base B.

Définition : Le scalaire Det $\mathbf{M}_{\mathcal{B}}(f)$ ne dépend donc que de $f$. On appelle déterminant de l'endomorphisme $f$ ce scalaire. Ce déterminant est noté Det $(f)$. Ainsi, Det $(f) = \operatorname{Det}\left(\mathbf{M}_{\mathcal{B}}(f)\right)$ pour n'importe quelle base $\mathcal{B}$ de $E$.

### Applications des déterminants

Théorème 20.6.— Caractérisations à l'aide du déterminant — Soit E un K espace vectoriel, rapporté à une base B, $\mathcal{F} = (a_{1}, \ldots, a_{n})$ une famille de n vecteurs et $f : E \to E$ un endomorphisme de E. Alors

- $\mathcal{F}$ est une base de $E$ ssi $\operatorname{Det}_{\mathcal{B}}(\mathcal{F}) \neq 0$.

- $f$ est un automorphisme ssi $\operatorname{Det}(f) \neq 0$, et dans ce cas, $\operatorname{Det}(f^{-1}) = \operatorname{Det}(f)^{-1}$.

- $A$ est inversible $\operatorname{ssi}\operatorname{Det}(A)\neq 0$, et dans ce cas, $\operatorname{Det}(A^{-1}) = \operatorname{Det}(A)^{-1}$.

<!-- p. 6 -->
## Méthodes

### Calcul pratique de déterminants

## L1 p. 9, lignes 301-352
$$
u_{1} = 1, \quad u_{2} = 0 \quad \text { et } \quad \forall n \geqslant 3, \quad u_{n} = u_{n - 1} - u_{n - 2}.
$$

On adopte directement la méthode de l'équation caractéristique associée au polynôme : $P(X) = X^{2} - X + 1$. Tous calculs faits, on aboutit à : $u_{n} = \cos\left(\frac{n\pi}{3}\right) + \frac{1}{\sqrt{3}} \cdot \sin\left(\frac{n\pi}{3}\right)$.

Il s'agit toujours d'un entier, puisque les matrices $A_{n}$ sont à coefficients entiers, et la suite $(u_{n})_{n\in\mathbb{N}^{*}}$ est 6-périodique, ce qui n'était a priori difficilement imaginable!

### Exploitation des déterminants

Le déterminant d'une matrice carrée est une valeur numérique qui permet d'apporter des réponses à des questions qualitatives. Plus précisément, on sera la plupart du temps intéressé par la nullité ou pas d'un déterminant, ce qui renforce l'intérêt du calcul du déterminant par triangulation, méthode qui permet d'obtenir l'expression du déterminant sous forme factorisée.

### Méthode 20.4.— Comment utiliser les déterminants en algèbre linéaire

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$ rapporté à une base $\mathcal{B} = (e_1, \ldots, e_n)$, $(a_1, \ldots, a_n)$ une famille de vecteurs de $E$ et $f: E \to E$ un endomorphisme de $E$.

- Pour montrer qu'une matrice A est inversible, on calcule son déterminant.

$$
A \text { est invertible si et seulement si } \operatorname{Det} (A) \neq 0,
$$

- Pour montrer que f est un automorphisme de E, on calcule son déterminant.

f est un automorphisme si et seulement si $\operatorname{Det}(f) \neq 0$.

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

## L2 p. 9, lignes 445-589
- En développant suivant la troisième colonne puis en utilisant l'expression d'un déterminant d'ordre 2, on obtient :

$$
\begin{array}{r l} \left| \begin{array}{l l l} a_{1, 1} & a_{1, 2} & a_{1, 3} \\ a_{2, 1} & a_{2, 2} & a_{2, 3} \\ a_{3, 1} & a_{3, 2} & a_{3, 3} \end{array} \right| & = a_{3, 3} \left| \begin{array}{l l} a_{1, 1} & a_{1, 2} \\ a_{2, 1} & a_{2, 2} \end{array} \right| - a_{2, 3} \left| \begin{array}{l l} a_{1, 1} & a_{1, 2} \\ a_{3, 1} & a_{3, 2} \end{array} \right| + a_{1, 3} \left| \begin{array}{l l} a_{2, 1} & a_{2, 2} \\ a_{3, 1} & a_{3, 2} \end{array} \right| \\ & = a_{3, 3} (a_{1, 1} a_{2, 2} - a_{2, 1} a_{1, 2}) - a_{2, 3} (a_{1, 1} a_{3, 2} - a_{3, 1} a_{1, 2}) \\ & + a_{1, 3} (a_{2, 1} a_{3, 2} - a_{3, 1} a_{2, 2}) \\ & = a_{1, 1} a_{2, 2} a_{3, 3} + a_{3, 1} a_{1, 2} a_{2, 3} + a_{2, 1} a_{3, 2} a_{1, 3} \\ & -a_{2, 1} a_{1, 2} a_{3, 3} - a_{1, 1} a_{3, 2} a_{2, 3} - a_{3, 1} a_{2, 2} a_{1, 3}. \end{array}
$$

### II Déterminant et algèbre linéaire

### 1 Déterminant d'une famille de vecteurs

Soit $E$ un espace vectoriel de dimension $n$ muni d'une base $\mathcal{B}$.

**Définition 3**

Soit $(u_{1},\ldots,u_{n})\in E^{n}$. On appelle déterminant de la famille $(u_{1},\ldots,u_{n})$ dans la base B, noté $\det_{\mathcal{B}}(u_{1},\ldots,u_{n})$, le déterminant de la matrice $\operatorname{Mat}_{\mathcal{B}}(u_{1},\ldots,u_{n})$.

Ex. 15. Comme $\operatorname{Mat}_{\mathcal{B}}(\mathcal{B}) = I_n$, on a $\det_{\mathcal{B}}(\mathcal{B}) = 1$.

Ex. 16. Si l'on note B la base canonique de $\mathbb{K}^{n}$ et $C_{1},\ldots,C_{n}$ les colonnes d'une matrice A, on a évidemment $\det A=\det_{\mathcal{B}}(C_{1},\ldots,C_{n})$.

En reprenant les propriétés du déterminant d'une matrice, on obtient la proposition suivante.

**Proposition 14**

Soit $(u_{1},\ldots,u_{n})\in E^{n}$. Le scalaire $\det_{\mathcal{B}}(u_{1},\ldots,u_{n})$ est inchangé si l'on ajoute à l'un des vecteurs une combinaison linéaire des autres.

Proposition 15

Une famille de n vecteurs de E est une base de E si, et seulement si, son déterminant dans la base B est non nul.

-Démonstration page 890.

<!-- p. 10 -->
### 2 Déterminant d'un endomorphisme

Soit $E$ un espace vectoriel de dimension $n$.

**Proposition 16**

Soit f un endomorphisme de E. Le déterminant de la matrice de f dans une base de E ne dépend pas de la base choisie.

.Démonstration page 890.

Principe de démonstration. C'est une conséquence directe de la proposition 7 de la page 881 et de la formule de changement de base pour les endomorphismes (cf. corollaire 24 de la page 857).

Cela justifie la définition suivante.

### Définition 4

Soit $f$ un endomorphisme de $E$. On appelle déterminant de l'endomorphisme $f$ le déterminant de la matrice de $f$ dans n'importe quelle base de $E$. Le déterminant de $f$ se note det $f$ et, pour toute base $\mathcal{B}$ de $E$, on a :

Exo 25.6

$$
\det f = \det \operatorname{Mat}_{\mathcal {B}} (f).
$$

Remarque Compte-tenu de la définition de la matrice d'un endomorphisme $f$ dans une base $\mathcal{B} = (e_1, \ldots, e_n)$, on a aussi :

$$
\det f = \det_{\mathcal {B}} \left(f (e_{1}), \dots , f (e_{n})\right).
$$

Ex. 17. Comme l'endomorphisme $\mathrm{Id}_E$ a pour matrice $I_n$ dans n'importe quelle base de $E$, on obtient que $\det \mathrm{Id}_E = 1$.

Ex. 18. Si $h \in \mathcal{L}(E)$ est une homothétie de rapport $\lambda$, en notant $\mathcal{B}$ une base de $E$, on a $\operatorname{Mat}_{\mathcal{B}}(h) = \lambda I_n$ donc :

$$
\det h = \det (\lambda I_{n}) = \lambda^{n}.
$$

Ex. 19. Soit $\mathcal{B}=(e_{1},\ldots,e_{n})$ une base de $E$. L'endomorphisme de $E$ défini par :

$$
\forall i \in [ [ 1, n - 1 ] ] \quad f (e_{i}) = e_{i + 1} \quad \text { et } \quad f (e_{n}) = e_{1}
$$

a pour matrice dans la base B :

$$
A = \left( \begin{array}{cccccc} 0 & 0 & 0 & \dots & 0 & 1 \\ 1 & 0 & 0 & \dots & 0 & 0 \\ 0 & 1 & 0 & \ddots & \vdots & \vdots \\ \vdots & \ddots & \ddots & \ddots & 0 & \vdots \\ \vdots & & \ddots & \ddots & 0 & 0 \\ 0 & \dots & \dots & 0 & 1 & 0 \end{array} \right).
$$

<!-- p. 11 -->
En échangeant la colonne $\begin{pmatrix}1\\0\\\vdots\\0\end{pmatrix}$ avec la colonne précédente, on obtient :

$$
\det (A) = -\det \left( \begin{array}{ccccccc} 0 & 0 & 0 & \dots & 0 & 1 & 0 \\ 1 & 0 & 0 & \dots & 0 & 0 & 0 \\ 0 & 1 & 0 & \ddots & \vdots & \vdots & \vdots \\ \vdots & \ddots & \ddots & \ddots & 0 & 0 & \vdots \\ \vdots & \ddots & \ddots & \ddots & 0 & 0 & \vdots \\ \vdots & & \ddots & \ddots & 1 & 0 & 0 \\ 0 & \dots & \dots & 0 & 0 & 0 & 1 \end{array} \right).
$$

On réitère ce procédé de proche en proche en échangeant successivement cette même colonne avec sa précédente jusqu'à obtenir :

$$
\det A = (-1)^{n - 1} \det I_{n} = (-1)^{n - 1}.
$$

On en déduit que det $f = (-1)^{n-1}$.

Proposition 17

Soit $(f, g) \in \mathcal{L}(E)^2$ et $\lambda \in \mathbb{K}$. Alors:

$\det(f \circ g) = \det f \det g$ et $\det(\lambda f) = \lambda^n \det f.$

Démonstration page 890

Principe de démonstration. Il suffit de considérer les matrices associées à ces endomorphismes dans une base B de E.

Ex. 20. Si $(f,g)\in\mathcal{L}(E)^{2}$, alors $\det(f\circ g)=\det(g\circ f)$, même si en général, $f\circ g\neq g\circ f$.

Ex. 21. On suppose que $E$ est un IR-espace vectoriel de dimension finie $n$ et qu'il existe $f \in \mathcal{L}(E)$ tel que $f^2 = -\mathrm{Id}_E$.

Alors, par passage au déterminant, $\det(f)^{2} = \det(f^{2}) = \det(-\operatorname{Id}_{E}) = (-1)^{n}$ donc $n = \dim E$ est un entier pair puisque $\det(f)^{2}$ est un réel positif.

Proposition 18

Un endomorphisme $f$ de $E$ est un automorphisme si, et seulement si, son déterminant est non nul et l'on a alors :

$$
\det (f^{-1}) = (\det f)^{-1}.
$$

-Démonstration page 890.

Principe de démonstration. Un endomorphisme $f$ de $E$ est bijectif si, et seulement si, sa matrice dans n'importe quelle base de $E$ est inversible.

<!-- p. 12 -->
## Démonstrations

Proposition 2 Posons $f: \left( \begin{array}{cc}a & c\\ b & d \end{array} \right) \mapsto ad - bc$.

- Soit $A = \left( \begin{array}{cc} a & c \\ b & d \end{array} \right)$ et $A' = \left( \begin{array}{cc} a' & c \\ b' & d \end{array} \right)$. Soit $(\lambda, \mu) \in \mathbb{K}^2$. Alors on $a$ :

## L2 p. 14, lignes 773-823
\det B = \det A^{\prime} = \Delta_{i, j} \quad \text { puis } \quad D_{i, j} = (-1)^{i + j} \Delta_{i, j}.
$$

D'où le résultat.

<!-- p. 15 -->
### Chapitre 25. Déterminant (option PSI)

Proposition 15 Soit $\mathcal{F}$ une famille de $n$ vecteurs de $E$. La famille $\mathcal{F}$ est une base de $E$ si, et seulement si, la matrice $\operatorname{Mat}_{\mathcal{B}}(\mathcal{F})$ est inversible, c'est-à-dire si, et seulement si, det $\operatorname{Mat}_{\mathcal{B}}(\mathcal{F}) \neq 0$, ce qui conclut.

Proposition 16 Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. On note $P$ la matrice de passage de la base $\mathcal{B}$ à la base $\mathcal{B}'$. Soit $f$ un endomorphisme de $E$. On note respectivement $A$ et $B$ les matrices de $f$ dans les bases $\mathcal{B}$ et $\mathcal{B}'$. Ces matrices sont liées par la relation :

$$
B = P^{-1} A P.
$$

D'après la proposition 7 de la page 881, elles ont alors le même déterminant. Le déterminant de la matrice de $f$ dans une base de $E$ ne dépend donc pas du choix de cette base.

Proposition 17 Soit B une base de E. On note $A = \text{Mat}_{\mathcal{B}}(f)$ et $B = \text{Mat}_{\mathcal{B}}(g)$.

- La matrice de $f \circ g$ dans la base $\mathcal{B}$ est $AB$. On en déduit que :

$$
\begin{array}{r l} \det (f \circ g) & = \det (A B) \\ & = \det A \det B \\ & = \det f \det g. \end{array} \quad (\text { proposition 5 de la page 880 })
$$

- La matrice de $\lambda f$ dans la base $\mathcal{B}$ est $\lambda A$. On en déduit que :

$$
\begin{array}{r l} \det (\lambda f) & = \det (\lambda A) \\ & = \lambda^{n} \det A \\ & = \lambda^{n} \det f. \end{array}
$$

(linéarité par rapport aux colonnes)

Proposition 18 Soit B une base de E et $A = \text{Mat}_{\mathcal{B}}(f)$. On a alors :

$$
\det f = \det A,
$$

donc, d'après la proposition 6 de la page 880, on a les équivalences suivantes :

$$
\det f \neq 0 \Leftrightarrow \det A \neq 0 \Leftrightarrow A \in \mathcal {G L}_{n} (\mathbb {K}) \Leftrightarrow f \in \mathcal {G L} (E).
$$

D'après la proposition 17 de la page 886, si $f$ est un automorphisme, on a :

$$
\det f \det f^{-1} = \det \operatorname{Id}_{E} = 1 \quad \text { donc } \quad \det f^{-1} = (\det f)^{-1}.
$$

## L3 p. 9, lignes 395-552
$\underline{\text{Exemple 1.6.1}}$ : Calculer $D_1 = \begin{vmatrix} 0 & 2 & 1 \\ 2 & 3 & 0 \\ 1 & 1 & 1 \end{vmatrix}$ et $D_2 = \begin{vmatrix} 5 & 0 & 2 & 4 \\ 0 & 1 & 1 & 0 \\ 0 & -3 & 5 & 0 \\ 3 & 0 & -1 & 3 \end{vmatrix}$ avec cette méthode. $\underline{\text{Exemple 1.6.2}}$ : Soit $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in \mathcal{M}_2(\boldsymbol{K})$. Calculer $\det(A)$.

Pratiquement, on va chercher à faire apparaître une ligne ou une colonne de zéros sauf une valeur.

Exemple 1.6.3.: Reprendre l'exemple 1.6.1.

### 2. Déterminant d'une famille de vecteurs

Definition

Soit E un K-espace vectoriel de dimension finie n et B une base de E.

Soit (x₁ ; .. ; xₙ) une famille de n vecteurs de E.

On appelle déterminant de la famille (x₁ ; ... ; xₙ) dans la base B, le déterminant de la matrice Mat₃(x₁ ; ... ; xₙ).

On note parfois det₃(x₁ ; ... ; xₙ).

Si, pour tout j ∈ [[1; n]], on note  $\begin{pmatrix} a_{1,j} \\ \vdots \\ a_{n,j} \end{pmatrix}$  les coordonnées de xⱼ dans la base B, alors det₃(x₁ ; ... ; xₙ) =  $\begin{vmatrix} a_{1,1} & \cdots & a_{1,n} \\ \vdots & \ddots & \vdots \\ a_{n,1} & \cdots & a_{n,n} \end{vmatrix}$.

Attention ! D'une part, le déterminant dépend de la base choisie !

D'autre part, on ne peut faire cela qu'avec une famille de n vecteurs (n étant la dimension de E).

Exemple 2.1. : Soit u =  $\left(\frac{1}{2}\right)$  et v =  $\left(-\frac{1}{2}\right)$  deux vecteurs de R², dont la base canonique est notée B₀ = (e₁ ; e₂).

Notons B = (u ; v). Calculer le déterminant de la famille (u ; v) dans la base B₀, puis dans la base B.

On retrouve les mêmes propriétés que le déterminant d'une matrice carrée :

Propriétés

(i) det₃(x₁ ; ... ; xₙ) est linéaire par rapport à chaque vecteur xᵢ.

(ii) det₃(x₁ ; ... ; xₙ) est nul si deux vecteurs parmi les xᵢ sont égaux.

(iii) Le déterminant est multiplié par -1 si on échange deux vecteurs dans la famille (x₁ ; ... ; xₙ).

(iv) det₃(x₁ ; ... ; xₙ) ne change pas si, à un des vecteurs xᵢ, on ajoute une combinaison linéaire d'autres vecteurs de la famille (x₁ ; ... ; xₙ).

Théorème : Caractérisation des bases

Soit E un K-espace vectoriel de dimension finie n et B une base de E.

Soit (x₁ ; .. ; xₙ) une famille de n vecteurs de E.

La famille (x₁ ; .. ; xₙ) est une base de E si et seulement si det₃(x₁ ; ... ; xₙ) ≠ 0.

Démonstration

F = (x₁ , . . . xₙ). base de E <=> Mat_B(F). admet n pivots non nuls (rang=n) ....

...... <=> det(Mat_B(F)) ≠ 0 ie det(F) ≠ 0 .... □

Exemple 2.3. très très important ! : Soit E = R³. Soit une base B = (e₁ ; e₂ ; e₃).

Justifier que la famille F = (e₁ + e₃ ; e₂ + e₃ ; -e₁ + e₂ + e₃) est une base de E.

Exemple 2.4. : Soit E = R³. Soit u =  $\binom{1}{2}$, v =  $\binom{-1}{0}$  et w =  $\binom{3}{4}$. Justifier que la famille F = (u ; v ; w) est liée.

3. Déterminant d'un endomorphisme

Propriétés

Soit E un K-espace vectoriel de dimension finie n.

Soit B et B' deux bases de E.

Soit φ ∈ ℒ(E) et A = Mat₃(φ) et A' = Mat₃·(φ).

Alors det(A) = det(A').

<!-- p. 10 -->
**Conséquence immédiate** Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie $n$. Alors $\det(id_E)=1$.

Démonstration. Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie $n$.

L'endomorphisme $id_E$ a pour matrice $I_n$ dans n'importe quelle base de $E$

choisissons-en une : $\mathcal{B}$

$\det(id_E)=\det(\mathrm{Mat}_{\mathcal{B}}(id_E))=\det(I_n)=1$

**Théorème : Caractérisation des automorphismes** Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie $n$ et $\varphi\in\mathcal{L}(E)$. $\varphi$ est un automorphisme de $E$ si et seulement si $\det(\varphi)\neq 0$.

Démonstration

$\iff\varphi(\mathcal{B})$ est une base

$\iff\det_{\mathcal{B}}(\varphi(\mathcal{B}))\neq 0$

```txt
Théorème : Déterminant et composée d'endomorphismes
Soit E un K-espace vectoriel de dimension finie n et (φ ; ψ) ∈ (L(E))². det(φ o ψ) = det(φ)det(ψ) = det(ψ o φ).
```

Démonstration à connaître
Soit $E$ un $K$ -espace vectoriel de dimension finie $n$. Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$.
Soit $\varphi \in \mathfrak{L}(E)$ et $A = \text{Mat}_{\mathcal{B}}(\varphi)$ et $A' = \text{Mat}_{\mathcal{B}}'(\varphi)$.
Comme A et A' représentent le même endomorphisme dans deux bases différentes.
Donc elles sont semblables
Donc det(A)=det(A')
□

On voit alors que, peu importe la base, le déterminant de la matrice de $\varphi$ ne change pas. Autrement dit, le déterminant ne dépend pas de la base choisie. On va donc définir le déterminant de $\varphi$.

Soit $E$ un $\mathbf{K}$-espace vectoriel de dimension finie $n$ et $\mathcal{B}$ une base quelconque de $E$. Soit $\varphi \in \mathfrak{L}(E)$ et $A = \mathrm{Mat}_{\mathfrak{B}}(\varphi)$. On appelle déterminant de $\varphi$, le déterminant de $A$. On le note det $(\varphi)$.

Autrement dit, le déterminant d'un endomorphisme est celui de sa matrice dans n'importe quelle base B : $\det(\varphi) = \det(\text{Mat}_{\mathfrak{B}}(\varphi))$.

$$
\det (i d_{E}) = \det (M a t_{B} (i d_{E})) = \det (I_{n}) = 1
$$

$\underline{\text{Exemple 3.1.}}$ : Soit l'application $\varphi: \mathcal{M}_2(\mathbb{R}) \to \mathcal{M}_2(\mathbb{R}): M \mapsto M^T$. Calculer $\det(\varphi)$.

$\varphi$ est un automorphisme $\Longleftrightarrow$ l'image d'une base est une base

$$
\det_{B} (\phi (B)) \neq 0
$$

Autrement dit, le déterminant d'une composée d'endomorphismes est le produit des déterminants.

Démonstration à connaître
Soit E un K-espace vectoriel de dimension finie n et $(\varphi ; \psi) \in (\mathfrak{L}(E))^{2}$. Soit B une base quelconque de E. $\det(\phi \circ \psi) = \det(Mat_{B}(\phi \circ \psi)) = \det(Mat_{B}(\phi) \times Mat_{B}(\psi))$

<!-- p. 11 -->
$$
\begin{array}{l} \text {donc} \dots \det (\phi \circ \psi) = \det (M a t_{B} (\phi) \times \det (M a t_{B} (\psi)) \\ \dots \dots \\ = \det (\phi) \times \det (\psi) = \det (\psi \circ \phi). \end{array}
$$

Conséquence : Déterminant et réciproque d'un endomorphisme
Soit E un K-espace vectoriel de dimension finie n et $\varphi \in \mathrm{GL}(E)$. $\det(\varphi^{-1}) = \frac{1}{\det(\varphi)}$.

Autrement dit, le déterminant de la réciproque d'un automorphisme est l'inverse du déterminant.

Démonstration à connaître

Soit $E$ un $\pmb{K}$ -espace vectoriel de dimension finie $n$ et $\varphi \in \mathfrak{L}(E)$.

Soit $\phi\in G_{L}(E)$ alors $\phi$ est un automorphisme de E

Alors det(φ) ≠ 0

De plus $\phi \circ \phi^{-1} = id_E$ Alors $\det (\phi \circ \phi^{-1}) = \det (id_E)$

Alors $\det(\phi) \times \det(\phi^{-1}) = 1$ $\neq 0$

Donc $\det(\phi^{-1})=\frac{1}{\det(\phi)}$

<!-- p. 12 -->
$d_1=\begin{vmatrix}0&1\\1&0\end{vmatrix}\underset{C_1\leftrightarrow C_2}{=}-\begin{vmatrix}1&0\\0&1\end{vmatrix}=-1$

$$
d_{2} = \left| \begin{array}{l l l} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{array} \right|_{c_{1} \leftrightarrow c_{3}} = \left| \begin{array}{l l l} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right| = -\det (1 3) = -1
$$

## L3 p. 13, lignes 637-725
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
\text { On a: } \quad H_{\mathrm{at} B_{0}} (B) = \left( \begin{array}{l l} 1 & -1 \\ 2 & 2 \end{array} \right) \quad \text { donc } \quad D = \det_{B_{0}} (B) = \left| \begin{array}{l l} 1 & -1 \\ 2 & 2 \end{array} \right| = 4
$$

Remarque : $\Delta\neq0$ alors $M$ inversible alors $\mathcal{B}$ base

$$
\operatorname{Mat}_{B} (B) = \left( \begin{array}{l l} 1 & 0 \\ 0 & 1 \end{array} \right) \quad u = 1 u + o v \quad d o n c \quad \det_{B} (B) = \left| \begin{array}{l l} 1 & 0 \\ 0 & 1 \end{array} \right| = 1
$$

$E=\mathbb{R}^3$

$$
\text { Soit } B = (e_{1}; e_{2}; e_{3}) \text { et } F = (\mu , \nu , \omega)
$$

$$
\text { avec } \left\{ \begin{array}{l} u = e_{1} + e_{3} \\ v = e_{2} + e_{3} \\ w = -e_{1} + e_{2} + e_{3} \end{array} \right.
$$

$$
M_{q} \quad M a t_{B} (F) \quad a \text { in } d e t \neq 0
$$

$\mathcal{B}$

$$
\det_{B} (F) = \left| \begin{array}{ccc} 1 & 0 & -1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{array} \right| \begin{array}{l} e_{1}^{v} \\ e_{2} \\ e_{3} d u p \end{array} = 1 \left| \begin{array}{cc} 1 & 1 \\ 1 & 1 \end{array} \right| + 1 \left| \begin{array}{cc} 0 & -1 \\ 1 & 1 \end{array} \right| = 1
$$

$\mathcal{F}\to u\ v\ w\quad C_i$

$E=\mathbb{R}^3$

$$
B_{0} = (e_{1}; e_{2}; e_{3}) \text { base canonique }
$$

$$
F = (\mu , v; \omega) \text { avec } \quad \mu = \left( \begin{array}{l} 1 \\ 2 \\ 1 \end{array} \right), \quad v = \left( \begin{array}{l} - 1 \\ 0 \\ 1 \end{array} \right) \text { et } \quad \omega = \left( \begin{array}{l} 3 \\ 4 \\ 1 \end{array} \right)
$$

$$
\text { On calculate } \det (\operatorname{Mat}_{B} (F)) = \det_{B} (F) = \left| \begin{array}{l l l} 1 & -1 & 3 \\ 2 & 0 & 4 \\ 1 & 1 & 1 \end{array} \right| = d v p \quad 1 \left| \begin{array}{l l} 2 & 4 \\ 1 & 1 \end{array} \right| - 1 \left| \begin{array}{l l} 1 & 3 \\ 2 & 4 \end{array} \right|
$$

donc $\mathcal{F}$ est liée. $=-2+2=0$ ; $w=2u-v$

$$
\varphi : \begin{array}{c} E \to E \\ M \mapsto M^{T} \end{array}
$$

$$
\text { avec } E = M_{2} (1 8)
$$

$$
\text { Soit } B_{0} = (E_{1, 1}, E_{1, 2}; E_{2, 1}; E_{2, 2}) \text { la base cano de } H_{2} (\mathbb {R})
$$

$$
\text { Remarque: } M a t_{B}, (E_{1, 1}) = \left( \begin{array}{l} 1 \\ 0 \\ 0 \\ 0 \end{array} \right) \dots
$$

$$
(E_{1, 1} = \left( \begin{array}{l l} 1 & 0 \\ 0 & 0 \end{array} \right), E_{1, 2} = \left( \begin{array}{l l} 0 & 1 \\ 0 & 0 \end{array} \right), E_{2, 1} = \left( \begin{array}{l l} 0 & 0 \\ 1 & 0 \end{array} \right), E_{2, 2} = \left( \begin{array}{l l} 0 & 0 \\ 0 & 1 \end{array} \right)
$$

$$
\left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{array} \right) = d \varphi_{C_{1}} \left| \begin{array}{ccc} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & -1 \end{array} \right| = d \varphi_{C_{2}} \left| \begin{array}{cc} 1 0 \\ 0 & 1 \end{array} \right| = -1
$$

$\mathrm{Mat}_{\mathcal{B}_0}(\varphi)=\begin{pmatrix}1&0&0&0\\0&0&1&0\\0&1&0&0\\0&0&0&1\end{pmatrix}$, base $(E_{1,1},E_{1,2},E_{2,1},E_{2,2})$, $\varphi(E_{1,1})=E_{1,1}^T=E_{1,1}$, $\varphi(E_{1,2})=E_{1,2}^T=E_{2,1}$ ; ainsi $\det(\varphi)=\det(A)=\begin{vmatrix}1&0&0&0\\0&0&1&0\\0&1&0&0\\0&0&0&1\end{vmatrix}\underset{\text{dvp }C_1}{=}1\cdot\begin{vmatrix}0&1&0\\1&0&0\\0&0&1\end{vmatrix}\underset{\text{dvp }C_1}{=}-\ldots$

<!-- p. 15 -->

## L4 p. 17, lignes 881-936
La solution est alors

$$
x_{1} = \frac {\det A_{1}}{\det A} = -\frac {40}{44} = -\frac {10}{11} x_{2} = \frac {\det A_{2}}{\det A} = \frac {72}{44} = \frac {18}{11} x_{3} = \frac {\det A_{3}}{\det A} = \frac {152}{44} = \frac {38}{11}.
$$

La méthode de Cramer n'est pas la méthode la plus efficace pour résoudre un système, mais est utile si le système contient des paramètres.

### 5.2. Déterminant et base

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$. Fixons une base $\mathcal{B}$ de $E$. On veut décider si $n$ vecteurs $\nu_{1}, \nu_{2}, \ldots, \nu_{n}$ forment aussi une base de $E$. Pour cela, on écrit la matrice $A \in M_{n}(\mathbb{K})$ dont la $j$ -ème colonne est formée des coordonnées du vecteur $\nu_{j}$ par rapport à la base $\mathcal{B}$ (comme pour la matrice de passage). Le calcul de déterminant apporte la réponse à notre problème.

Théorème 7.

Soit E un K espace vectoriel de dimension n, et $v_{1}, v_{2}, \ldots, v_{n}$, n vecteurs de E. Soit A la matrice obtenue en juxtaposant les coordonnées des vecteurs par rapport à une base B de E. Les vecteurs $(v_{1}, v_{2}, \ldots, v_{n})$ forment une base de E si et seulement si det $A \neq 0$.

Corollaire 5.

Une famille de n vecteurs de $\mathbb{R}^{n}$

$$
\left( \begin{array}{c} a_{11} \\ a_{21} \\ \vdots \\ a_{n 1} \end{array} \right) \quad \left( \begin{array}{c} a_{12} \\ a_{22} \\ \vdots \\ a_{n 2} \end{array} \right) \quad \dots \quad \left( \begin{array}{c} a_{1 n} \\ a_{2 n} \\ \vdots \\ a_{n n} \end{array} \right)
$$

forme une base si et seulement si det $(a_{ij})\neq 0$.

### Exemple 10.

Pour quelles valeurs de $a, b \in \mathbb{R}$ les vecteurs

$$
\left( \begin{array}{c} 0 \\ a \\ b \end{array} \right) \quad \left( \begin{array}{c} a \\ b \\ 0 \end{array} \right) \quad \left( \begin{array}{c} b \\ 0 \\ a \end{array} \right)
$$

<!-- p. 18 -->
forment une base de $\mathbb{R}^{3}$ ? Pour répondre, il suffit de calculer le déterminant

$$
\left| \begin{array}{ccc} 0 & a & b \\ a & b & 0 \\ b & 0 & a \end{array} \right| = -a^{3} - b^{3}.
$$

Conclusion : si $a^{3} \neq -b^{3}$ alors les trois vecteurs forment une base de $R^{3}$. Si $a^{3} = -b^{3}$ alors les trois vecteurs sont liés. (Exercice : montrer que $a^{3} + b^{3} = 0$ si et seulement si a = -b.)

Démonstration. La preuve fait appel à des résultats du chapitre « Matrices et applications linéaires » (section « Rang d'une famille de vecteurs ») :

$$
\begin{array}{l l l} (v_{1}, v_{2}, \ldots , v_{n}) \text {forment une base} & \Longleftrightarrow & \operatorname{rg} (v_{1}, v_{2}, \ldots , v_{n}) = n \\ & \Longleftrightarrow & \operatorname{rg} A = n \\ & \Longleftrightarrow & A \text {est inversible} \\ & \Longleftrightarrow & \det A \neq 0 \end{array}
$$

### 5.3. Mineurs d'une matrice

### Définition 2.

Soit $A = (a_{ij}) \in M_{n,p}(\mathbb{K})$ une matrice à $n$ lignes et $p$ colonnes à coefficients dans $\mathbb{K}$. Soit $k$ un entier inférieur à $n$ et à $p$. On appelle mineur d'ordre $k$ le déterminant d'une matrice carrée de taille $k$ obtenue à partir de $A$ en supprimant $n - k$ lignes et $p - k$ colonnes.

## L5 p. 4, lignes 228-252
$$
\begin{array}{r} f \big (x_{\sigma (1)}, \ldots , x_{\sigma (n)} \big) = \varepsilon (\tau_{p}) f \big (x_{\tau_{1} \ldots \tau_{p - 1} (1)}, \ldots , x_{\tau_{1} \ldots \tau_{p - 1} (n)} \big) = \varepsilon (\tau_{p - 1}) \varepsilon (\tau_{p}) f \big (x_{\tau_{1} \ldots \tau_{p - 2} (1)}, \ldots , x_{\tau_{1} \ldots \tau_{p - 2} (n)} \big) \\ = \varepsilon (\tau_{1}) \ldots \varepsilon (\tau_{p}) f (x_{1}, \ldots , x_{n}) = \varepsilon (\tau_{1} \ldots \tau_{p}) f (x_{1}, \ldots , x_{n}) = \varepsilon (\sigma) f (x_{1}, \ldots , x_{n}). \end{array}
$$

Ce résultat nous permet de conclure le calcul savant amorcé plus haut. Si $E$ est un $\mathbb{K}$ -espace vectoriel de dimension $n$, $f$ une forme $n$ -linéaire alternée de $E^n$, $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$ et $(x_1, \ldots, x_n)$ une famille de $n$ vecteurs de $E$ de matrice $A$ dans $\mathcal{B}$, alors: $f(x_1, \ldots, x_n) = \sum_{\sigma \in S_n} \left( \prod_{i=1}^{n} a_{\sigma(i)i} \right) f(e_{\sigma(1)}, \ldots, e_{\sigma(n)}) = \left( \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i)i} \right) f(e_1, \ldots, e_n)$.

<!-- p. 5 -->
Définition-théorème (Déterminant d'une famille de vecteurs dans une base) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$ et $\mathcal{B}$ une base de $E$. Pour toute famille $\mathcal{X}$ de $n$ vecteurs de $E$ de matrice $A$ dans $\mathcal{B}$, on appelle déterminant de $\mathcal{X}$ dans $\mathcal{B}$ le scalaire :

$$
\det_{\mathcal {B}} (\mathcal {X}) = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i) i}.
$$

L'application det $_{B}$ ainsi définie sur $E^{n}$ est une forme n-linéaire alternée de $E^{n}$ et det $_{B}(\mathcal{B})=1$.

✗ Attention ! Seul le déterminant d'une famille de n vecteurs dans un espace vectoriel de dimension n est ainsi défini.

Démonstration Vous montrerez la multilinéarité seuls si vous voulez vous en convaincre.

- Caractère alterné : Nous supposerons pour simplifier que le corps $\mathbb{K}$ n'est pas de caractéristique 2, i.e. que $2 \neq 0$ dans $\mathbb{K}$. Soient $x_1, \ldots, x_n \in E$. Faisons l'hypothèse que $x_u = x_v$ pour certains $u, v \in [[1, n]]$ distincts et posons $\tau = (u \nu)$. Dans le calcul suivant, on effectue le changement d'indice $j = \tau(i)$ associé à la bijection $\tau$, puis le changement d'indice $\theta = \sigma \tau^{-1}$ associé à la bijection $\sigma \longmapsto \sigma \tau^{-1}$ de $S_n$ sur lui-même.

$$
\begin{array}{l} \det_{\mathcal {B}} (x_{1}, \ldots , x_{n}) = \det_{\mathcal {B}} \big (x_{\tau (1)}, \ldots , x_{\tau (n)} \big) = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i) \tau (i)} \stackrel {{j = \tau (i)}} {{=}} \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{j = 1}^{n} a_{\sigma \tau^{-1} (j) j} \stackrel {{\theta = \sigma \tau^{-1}}} {{=}} \sum_{\theta \in S_{n}} \varepsilon (\theta \tau) \prod_{j = 1}^{n} a_{\theta (j) j} \\ = \sum_{\theta \in S_{n}} \varepsilon (\theta) \varepsilon (\tau) \prod_{j = 1}^{n} a_{\theta (j) j} = -\sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i) i} = -\det_{\mathcal {B}} (x_{1}, \ldots , x_{n}), \qquad \text {donc} \det_{\mathcal {B}} (x_{1}, \ldots , x_{n}) = 0 \\ \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \text {car} 2 \neq 0. \end{array}
$$

## L5 p. 6, lignes 316-385
$$

![Figure](figures/determinants-6-p6-4.jpg)

$$
\left| \begin{array}{cc} 2 & \frac {1}{2} \\ \frac {1}{2} & 2 \end{array} \right| = \frac {15}{4}
$$

Théorème (Propriétés du déterminant d'une famille de vecteurs dans une base) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$, $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$ et $\mathcal{X}$ une famille de $n$ vecteurs de $E$.

(i) Formule de changement de base : $\det_{\mathcal{B}}(\mathcal{X})=\det_{\mathcal{B}}(\mathcal{B}^{\prime})\det_{\mathcal{B}^{\prime}}(\mathcal{X})$.

(ii) Caractérisation des bases : $\mathcal{X}$ est une base de $E$ si et seulement si $\det_{\mathcal{B}}(\mathcal{X}) \neq 0$.

Le cas échéant :

$$
\det_{\mathcal {X}} (\mathcal {B}) = \frac {1}{\det_{\mathcal {B}} (\mathcal {X})}.
$$

Démonstration

(i) det $_{B}$ est une forme n-linéaire alternée de E et det $_{B'}$ engendre la droite vectorielle des formes n-linéaires alternées de E, donc det $_{B} = \det_{\mathcal{B}}(\mathcal{B}') \det_{\mathcal{B}'}$. Pour conclure, évaluer en X.

(ii) Si $\mathcal{X}$ est une base de $E$, alors $\det_{\mathcal{B}}(\mathcal{X})\det_{\mathcal{X}}(\mathcal{B}) \stackrel{\text{(i)}}{=} \det_{\mathcal{B}}(\mathcal{B}) = 1$, donc $\det_{\mathcal{B}}(\mathcal{X})$ est non nul d'inverse $\det_{\mathcal{X}}(\mathcal{B})$. Pour la réciproque, raisonnons par contraposition. Si $\mathcal{X}$ n'est pas une base de $E$, alors $\mathcal{X}$ est liée — car de cardinal $n$ en dimension $n$ — or $\det_{\mathcal{B}}$ est $n$ -linéaire alternée, donc $\det_{\mathcal{B}}(\mathcal{X}) = 0$.

✗ Attention ! Dans la définition qui suit, on travaille seulement avec le corps K = R.

Définition-théorème (Orientation d'un $\mathbb{R}$ -espace vectoriel de dimension finie) Soit $E$ un $\mathbb{R}$ -espace vectoriel de dimension finie non nulle. Pour toutes bases $\mathcal{B}$ et $\mathcal{B}'$ de $E$, on dit que $\mathcal{B}'$ a la même orientation que $\mathcal{B}$ si et seulement si $\det_{\mathcal{B}}(\mathcal{B}') > 0$.

La relation ainsi définie sur l'ensemble des bases de E est une relation d'équivalence et possède exactement deux classes d'équivalence. Orienter E, c'est choisir arbitrairement d'appeler directes les bases de l'une des classes et indirectes les bases de l'autre.

En particulier, on dit que $R^{n}$ est muni de son orientation canonique quand sa base canonique est décrétée directe.

Jusqu'ici, personne n'a pu vous définir proprement le concept d'orientation — et pour cause, c'est compliqué. Désormais, l'orientation d'un R-espace vectoriel repose sur l'idée que ses bases sont de deux sortes et que le choix d'une orientation est totalement arbitraire. Cet arbitraire n'est pas vraiment surprenant car vous n'appréciez pas l'orientation d'un plan de la même façon selon que vous vous placez au-dessus ou en-dessous de lui — les bases qui paraissent directes d'un côté paraissent indirectes de l'autre. La notion d'orientation ne s'en trouve pas ruinée car l'essentiel c'est ceci — deux bases qui ont la même orientation quand on regarde le plan d'en haut ont aussi la même orientation quand on le regarde d'en bas.

Démonstration Soient $\mathcal{B}$, $\mathcal{B}'$ et $\mathcal{B}''$ trois bases de $E$.

- Réflexivité : $\det_{\mathcal{B}}(\mathcal{B}) = 1 > 0$.

- Symétrie : Si $\mathcal{B}'$ a la même orientation que $\mathcal{B}$, alors $\det_{\mathcal{B}}(\mathcal{B}') > 0$, donc $\det_{\mathcal{B}'}(\mathcal{B}) = \frac{1}{\det_{\mathcal{B}}(\mathcal{B}')} > 0$, autrement dit $\mathcal{B}$ a la même orientation que $\mathcal{B}'$.

- Transitivité : Si $\mathcal{B}'$ a la même orientation que $\mathcal{B}$ et si $\mathcal{B}''$ a la même que $\mathcal{B}'$, alors $\det_{\mathcal{B}}(\mathcal{B}') > 0$ et $\det_{\mathcal{B}'}(\mathcal{B}'') > 0$, donc $\det_{\mathcal{B}}(\mathcal{B}'') = \det_{\mathcal{B}}(\mathcal{B}') \det_{\mathcal{B}'}(\mathcal{B}'') > 0$, donc $\mathcal{B}''$ a la même orientation que $\mathcal{B}$.

- Deux classes d'équivalence : Il s'agit de montrer que si $\mathcal{B}$ n'a pas la même orientation que $\mathcal{B}'$ et $\mathcal{B}''$, alors $\mathcal{B}'$ et $\mathcal{B}''$ ont la même orientation. Or en effet, si $\det_{\mathcal{B}}(\mathcal{B}') < 0$ et $\det_{\mathcal{B}}(\mathcal{B}''') < 0$, alors $\mathcal{B}'$ et $\mathcal{B}''$ ont la même orientation car $\det_{\mathcal{B}'}(\mathcal{B}''') = \det_{\mathcal{B}'}(\mathcal{B})\det_{\mathcal{B}}(\mathcal{B}''') = \frac{\det_{\mathcal{B}}(\mathcal{B}'')}{\det_{\mathcal{B}}(\mathcal{B}')} > 0$.

<!-- p. 7 -->
### 5 DÉTERMINANT D'UNE MATRICE CARRÉE

### 5.1 DÉFINITION ET PREMIÈRES PROPRIÉTÉS

Définition (Déterminant d'une matrice carrée) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On appelle déterminant de A le déterminant de la famille de ses colonnes dans la base canonique de $K^{n}$, noté det(A) ou $\begin{vmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nn} \end{vmatrix}$ ou $\begin{vmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nn} \end{vmatrix}_{[n]}$.

Par définition, donc : $\det(A) = \sum_{\sigma \in S_{n}} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i)i}$.

✗ Attention ! Seul le déterminant d'une matrice carrée est ainsi défini.

Exemple En notant $B_{n}$ la base canonique de $K^{n}$ : $\det(I_{n}) = \det_{\mathcal{B}_{n}}(\mathcal{B}_{n}) = 1$.

Théorème (Lien entre le déterminant d'une matrice carrée et celui d'une famille de vecteurs dans une base) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$, $\mathcal{B}$ une base de $E$ et $\mathcal{X}$ une famille de $n$ vecteurs de $E$. Alors $\det_{\mathcal{B}}(\mathcal{X}) = \det(\mathrm{Mat}_{\mathcal{B}}(\mathcal{X}))$.

Démonstration Les colonnes de $\mathrm{Mat}_{\mathcal{B}}(\mathcal{X})$ sont exactement les coordonnées des vecteurs de $\mathcal{X}$ dans $\mathcal{B}$ et les deux déterminants sont définis par la même formule.

Théorème (Premières propriétés du déterminant d'une matrice carrée) Soient $A, B \in \mathcal{M}_n(\mathbb{K})$.

(i) Multilinéarité par rapport aux colonnes : L'application $A \longmapsto \det(A)$ sur $\mathcal{M}_n(\mathbb{K})$ est $n$-linéaire par rapport aux colonnes de $A$.

En particulier, pour tout $\lambda \in \mathbb{K}$: $\det(\lambda A) = \lambda^n \det(A)$.

(ii) Déterminant d'un produit : $\det(AB) = \det(A) \det(B)$.

## L5 p. 11, lignes 622-673
$$
\sum_{k = 1}^{n} (-1)^{j + k} a_{i k} \Delta_{j k} (A) = \sum_{k = 1}^{n} (-1)^{j + k} b_{j k} \Delta_{j k} (B) = \det (B) = 0.
$$

Exemple Pour tout $A=\begin{pmatrix}a & c \\ b & d\end{pmatrix}\in\mathrm{GL}_{2}(\mathbb{K}):$ $A^{-1}=\frac{1}{\det(A)}\operatorname{com}(A)^{\top}=\frac{1}{ad-bc}\begin{pmatrix}d & -c \\ -b & a\end{pmatrix}.$ Résultat bien connu!

✗ Attention ! La formule d'inversion est plus satisfaisante pour l'esprit qu'en pratique et il ne faut surtout pas s'en servir pour inverser une matrice concrète ! Elle ramène en effet le calcul de $A^{-1}$ au calcul de $\det(A)$ et $\operatorname{com}(A)$, c'est-à-dire au calcul d'un déterminant de taille n et de $n^{2}$ déterminants de taille n - 1. Trop coûteux !

### 5.5 DÉTERMINANTS MATRICIELS À COEFFICIENTS DANS K(X)

Nos matrices ont généralement des nombres complexes pour coefficients, mais la théorie des déterminants que nous venons de développer est valable sur n'importe quel corps. Et si on travaillait avec des matrices à coefficients dans $\mathbb{K}(X)$, le corps des fractions rationnelles à coefficients dans $\mathbb{K}$ ?

Pour tout $A \in \mathcal{M}_n(\mathbb{K}(X))$, les coefficients de $A$ sont des fractions rationnelles, donc $\det(A) = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i)i}$ est luimême une fraction rationnelle. Cela dit, si les coefficients de $A$ sont dans $\mathbb{K}[X]$, i.e. si ce sont des polynômes, $\det(A)$ est lui-même un polynôme et c'est ce qui arrivera le plus souvent.

En particulier, la notion de polynôme caractéristique n'est pas au programme de MPSI, mais je tiens à ce que vous la connaissiez dès maintenant et vous la retrouverez en deuxième année de toute façon.

Théorème (Polynôme caractéristique d'une matrice carrée) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Le polynôme $\chi_{A}(X) = \det(XI_{n} - A)$ est appelé le polynôme caractéristique de $A$.

(i) Degré et coefficient dominant : $\chi_{A}$ est unitaire de degré $n$.

(ii) Racines : Les racines de $\chi_{A}$ (dans K) sont exactement les valeurs propres de A (dans K).

(iii) Invariance par similitude : Deux matrices semblables de $\mathcal{M}_{n}(\mathbb{K})$ ont même polynôme caractéristique.

Jusqu'ici, pour chercher les éléments propres d'une matrice carrée $A$, nous résolvions d'un coup d'un seul l'équation $AX = \lambda X$ d'inconnue $X \in \mathbb{K}^n$ pour tout $\lambda \in \mathbb{K}$. Grâce au polynôme caractéristique, nous pourrons désormais couper le travail en deux. Généralement, on calcule d'abord $\chi_A$, le spectre de $A$ en découle et on sait ainsi tout de suite pour quelles valeurs de $\lambda$ il est intéressant de résoudre l'équation $AX = \lambda X$.

Démonstration

(i) $\chi_A = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} \left( \delta_{\sigma(i)i} X - a_{\sigma(i)i} \right)$, donc $\chi_A$ est un polynôme de degré au plus $n$. Dans cette somme, cela dit, le terme associé à une permutation $\sigma$ est de degré $n$ si et seulement si $\sigma(i) = i$ pour tout $i \in [1, n]$, i.e. $\sigma = \text{Id}$, et le terme en question vaut $\varepsilon(\sigma) \prod_{i=1}^{n} \left( \delta_{\sigma(i)i} X - a_{\sigma(i)i} \right) = \prod_{i=1}^{n} (X - a_{ii})$. Le résultat en découle.

(ii) Pour tout $\lambda\in\mathbb{K}$ : $\lambda$ est racine de $\chi_{A}\quad\Longleftrightarrow\quad\chi_{A}(\lambda)=0\quad\Longleftrightarrow\quad\det(\lambda I_{n}-A)=0$

$\Longleftrightarrow A - \lambda I_{n}$ n'est pas inversible $\Longleftrightarrow \operatorname{Ker}(A - \lambda I_{n}) \neq \{0\} \quad \Longleftrightarrow \lambda$ est valeur propre de $A$.

(iii) Soient $A, B \in \mathcal{M}_n(\mathbb{K})$. Si $A$ et $B$ sont semblables, alors $B = P^{-1}AP$ pour une certaine matrice $P \in \mathrm{GL}_n(\mathbb{C})$, donc $\chi_B(X) = \det(XI_n - P^{-1}AP) = \det(P^{-1}(XI_n - A)P) = \det(P)^{-1}\det(XI_n - A)\det(P) = \chi_A(X)$.

<!-- p. 12 -->
Exemple Si on note $J$ la matrice $\begin{pmatrix} 1 & \cdots & 1 \\ \vdots & & \vdots \\ 1 & \cdots & 1 \end{pmatrix}$ de taille $n$, alors $\chi_J = X^{n-1}(X - n)$. A fortiori, $\operatorname{sp}(J) = \{0, n\}$.

Démonstration

$$
\begin{array}{c} \chi_{J} = \left| \begin{array}{cccc} X - 1 & -1 & \dots & -1 \\ -1 & X - 1 & \ddots & \vdots \\ \vdots & \ddots & \ddots & -1 \\ -1 & \dots & -1 & X - 1 \end{array} \right|_{[ n ]} = (X - n) \left| \begin{array}{cccc} 1 & -1 & \dots & -1 \\ 1 & X - 1 & \ddots & \vdots \\ \vdots & \ddots & \ddots & -1 \\ 1 & \dots & -1 & X - 1 \end{array} \right|_{[ n ]} C_{1} \gets C_{1} + \ldots + C_{n} \\ = (X - n) \left| \begin{array}{ccccc} 1 & -1 & -1 & \dots & -1 \\ 0 & X & 0 & \dots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ \vdots & & \ddots & X & 0 \\ 0 & \dots & \dots & 0 & X \end{array} \right|_{[ n ]} L_{2} \gets L_{2} - L_{1} = X^{n - 1} (X - n). \end{array}
$$

Exemple Soient $x_{1},\ldots,x_{n}\in C$. Nous savons déjà que la matrice de Vandermonde inversible si et seulement si $x_{1},\ldots,x_{n}$ sont distincts. $\begin{pmatrix}1&x_{1}&x_{1}^{2}&\cdots&x_{1}^{n-1}\\ \vdots&\vdots&\vdots&&\vdots\\ 1&x_{n}&x_{n}^{2}&\cdots&x_{n}^{n-1}\end{pmatrix}$ de $x_{1},\ldots,x_{n}$ est

Nous allons retrouver ce résultat en montrant que son déterminant vaut $\prod_{1\leqslant i<j\leqslant n}(x_{j}-x_{i})$, mais honnêtement, si on veut seulement la condition nécessaire et suffisante d'inversibilité des matrices de Vandermonde, le calcul qui suit est bien trop compliqué.

Démonstration Pour tous $x_{1},\ldots,x_{n}\in\mathbb{C}$, notons $V_{n}(x_{1},\ldots,x_{n})$ le déterminant de Vandermonde de $x_{1},\ldots,x_{n}$ et $V_{n+1}(x_{1},\ldots,x_{n},X)$ le déterminant de Vandermonde de $x_{1},\ldots,x_{n}$ et $X$. Attention, $V_{n+1}(x_{1},\ldots,x_{n},X)$ est un polynôme!

- Fixons $x_{1},\ldots,x_{n}\in\mathbb{C}$ distincts. Un simple développement par rapport à la $(n+1)^{\text{ème}}$ ligne montre que $V_{n+1}(x_{1},\ldots,x_{n},X)=a_{n}X^{n}+\ldots+a_{1}X+a_{0}$ pour certains $a_{0},\ldots,a_{n}\in\mathbb{C}$, donc $V_{n+1}(x_{1},\ldots,x_{n},X)$ est de degré au plus $n$. En outre, $a_{n}=V_{n}(x_{1},\ldots,x_{n})$.

## L5 p. 12, lignes 679-764
- Finalement, pour tous $x_{1},\ldots,x_{n}\in\mathbb{C}$ :

$$
\begin{array}{c} V_{n} (x_{1}, \ldots , x_{n}) = V_{n - 1} (x_{1}, \ldots , x_{n - 1}) \prod_{i = 1}^{n - 1} (x_{n} - x_{i}) = V_{n - 2} (x_{1}, \ldots , x_{n - 2}) \prod_{i = 1}^{n - 2} (x_{n - 1} - x_{i}) \prod_{i = 1}^{n - 1} (x_{n} - x_{i}) \\ = V_{1} (x_{1}) \prod_{i = 1}^{1} (x_{2} - x_{i}) \ldots \prod_{i = 1}^{n - 1} (x_{n} - x_{i}) = \prod_{j = 2}^{n} \prod_{i = 1}^{j - 1} (x_{j} - x_{i}) = \prod_{1 \leqslant i < j \leqslant n} (x_{j} - x_{i}). \end{array}
$$

### 6 DÉTERMINANT D'UN ENDOMORPHISME

Nous sommes maintenant au point sur la notion de volume orienté généralisé, mais une question subsiste — comment les endomorphismes se comportent-ils vis-à-vis d'un volume orienté? On a noté ci-dessous $B_{2}$ la base canonique de $R^{2}$.

![Figure](figures/determinants-6-p12-1.jpg)

$$
\operatorname{Mat}_{\mathcal {B}_{2}} (x, y) = \left( \begin{array}{cc} 2 & -1 \\ 1 & 1 \end{array} \right)
$$

$$
u (x, y) = (x + y, y - x)
$$

$$
\operatorname{Mat}_{\mathcal {B}_{2}} (u) = \left( \begin{array}{cc} 1 & 1 \\ -1 & 1 \end{array} \right)
$$

![Figure](figures/determinants-6-p12-2.jpg)

$$
\operatorname{Mat}_{\mathcal {B}_{2}} \bigl (u (x), u (y) \bigr) = \left( \begin{array}{cc} 3 & 0 \\ -1 & 2 \end{array} \right)
$$

$$
\overbrace {\det_{\mathcal {B}_{2}} (u (x) , u (y))}^{= 6} = \det \left(\operatorname{Mat}_{\mathcal {B}_{2}} (u)\right) \times \overbrace {\det_{\mathcal {B}_{2}} (x , y)}^{= 3}
$$

L'égalité $\mathrm{Mat}_{\mathcal{B}_2}(u(x), u(y)) = \mathrm{Mat}_{\mathcal{B}_2}(u) \times \mathrm{Mat}_{\mathcal{B}_2}(x, y)$ s'écrit : $\overbrace{\det_{\mathcal{B}_2}(u(x), u(y))} = \det(\mathrm{Mat}_{\mathcal{B}_2}(u)) \times \overbrace{\det_{\mathcal{B}_2}(x, y)}$ en termes de déterminants, ce qui montre que $u$ agit sur les aires orientées en les multipliant tous par $\det(\mathrm{Mat}_{\mathcal{B}_2}(u)) = 2$. C'est ce facteur 2 que nous appelons ci-après le déterminant de $u$.

<!-- p. 13 -->
Définition-théorème (Déterminant d'un endomorphisme) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle et $u \in \mathcal{L}(E)$. Le scalaire $\det_{\mathcal{B}}(u(\mathcal{B})) = \det(\mathrm{Mat}_{\mathcal{B}}(u))$ ne dépend pas de la base $\mathcal{B}$ choisie pour le calculer. On l'appelle déterminant de $u$, noté $\det(u)$.

✗ Attention ! Pour commencer, seul le déterminant d'un endomorphisme est ainsi défini. Ensuite, le déterminant d'une famille de vecteurs était relatif à une base, mais ce n'est plus le cas pour celui d'un endomorphisme.

Démonstration Pour toutes bases $\mathcal{B}$ et $\mathcal{B}'$ de $E$, les matrices $\operatorname{Mat}_{\mathcal{B}}(u)$ et $\operatorname{Mat}_{\mathcal{B}'}(u)$ ont le même déterminant car elles sont semblables.

Théorème (Déterminant de l'endomorphisme canoniquement associé à une matrice carrée) Soit $A \in \mathcal{M}_n(\mathbb{K})$. Si on note $\widehat{A}$ l'endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$, alors $\det(\widehat{A}) = \det(A)$.

Démonstration Par définition, $\det(A)$ est le déterminant de la famille $(C_{1},\ldots,C_{n})$ des colonnes de A dans la base canonique $B_{n}$ de $K^{n}$, donc $\det(\widehat{A})=\det\left(\operatorname{Mat}_{\mathcal{B}_{n}}(\widehat{A})\right)=\det_{\mathcal{B}_{n}}(C_{1},\ldots,C_{n})=\det(A)$.

Théorème (Propriétés du déterminant d'un endomorphisme) Soient $E$ un $\mathbb{K}$-espace vectoriel de dimension $n$ et $u, v \in \mathcal{L}(E)$.

(i) Effet d'un endomorphisme sur un déterminant de famille de vecteurs : Pour toute base $\mathcal{B}$ de $E$ et pour toute famille $\mathcal{X}$ de $n$ vecteurs de $E$: $\det_{\mathcal{B}}(u(\mathcal{X})) = \det(u) \det_{\mathcal{B}}(\mathcal{X})$.

(ii) Déterminant d'une composée : $\det(uv) = \det(u) \det(v)$.

En particulier, pour tout $\lambda \in \mathbb{K}$: $\det(\lambda u) = \lambda^n \det(u)$.

(iii) Caractérisation des automorphismes : $u$ est un automorphisme de $E$ si et seulement si $\det(u) \neq 0$.

Le cas échéant : $\det(u^{-1}) = \frac{1}{\det(u)}$.

D'après (ii) et (iii), $\operatorname{det}_{\mathrm{GL}(E)}$ est un morphisme de groupes de $\mathrm{GL}(E)$ dans $\mathbb{K}^*$.

× Attention! Le déterminant n'est pas linéaire. En général, si $\lambda, \mu \in \mathbb{K}$: $\det(\lambda u + \mu v) = \lambda \det(u) + \mu \det(v)$.

Démonstration Donnons-nous une base $\mathcal{B}$ de $E$.

(i) $\det_{\mathcal{B}}(u(\mathcal{X})) = \det\bigl(\mathrm{Mat}_{\mathcal{B}}(u(\mathcal{X}))\bigr) = \det\bigl(\mathrm{Mat}_{\mathcal{B}}(u)\mathrm{Mat}_{\mathcal{B}}(\mathcal{X})\bigr) = \det\bigl(\mathrm{Mat}_{\mathcal{B}}(u)\bigr)\det\bigl(\mathrm{Mat}_{\mathcal{B}}(\mathcal{X})\bigr) = \det(u)\det_{\mathcal{B}}(\mathcal{X})$.

(ii) $\det(uv) = \det\bigl(\mathrm{Mat}_{\mathcal{B}}(uv)\bigr) = \det\bigl(\mathrm{Mat}_{\mathcal{B}}(u)\mathrm{Mat}_{\mathcal{B}}(v)\bigr) = \det\bigl(\mathrm{Mat}_{\mathcal{B}}(u)\bigr)\det\bigl(\mathrm{Mat}_{\mathcal{B}}(v)\bigr) = \det(u)\det(v)$.

(iii) $u$ est un automorphisme de $E$ si et seulement si $u(\mathcal{B})$ est une base de $E$, autrement dit si et seulement si $\det_{\mathcal{B}}(u(\mathcal{B})) \neq 0$, ou encore $\det(u) \neq 0$.

Théorème (Polynôme caractéristique d'un endomorphisme) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$ et $u \in \mathcal{L}(E)$.

(i) Définition : Le polynôme caractéristique $\chi_{\mathrm{Mat}_{\mathcal{B}}(u)}$ de $\mathrm{Mat}_{\mathcal{B}}(u)$ ne dépend pas de la base $\mathcal{B}$ de $E$ choisie pour le calculer. On l'appelle le polynôme caractéristique de $u$, noté $\chi_u$.

Pour tout $x \in K$ : $\chi_{u}(x) = \det(x \operatorname{Id}_{E} - u)$.

(ii) Degré et coefficient dominant : $\chi_{u}$ est unitaire de degré n.

(iii) Racines : Les racines de $\chi_{u}$ dans K sont exactement les valeurs propres de u.

Démonstration Pour toutes bases $\mathcal{B}$ et $\mathcal{B}'$ de $E$, $\operatorname{Mat}_{\mathcal{B}}(u)$ et $\operatorname{Mat}_{\mathcal{B}'}(u)$ sont semblables dans $\mathcal{M}_n(\mathbb{K})$, donc $XI_n - \operatorname{Mat}_{\mathcal{B}}(u)$ et $XI_n - \operatorname{Mat}_{\mathcal{B}'}(u)$ le sont dans $\mathcal{M}_n(\mathbb{K}(X))$ avec la même matrice de passage, donc :

$$
\det \bigl (X I_{n} - \operatorname{Mat}_{\mathscr {B}} (u) \bigr) = \det \bigl (X I_{n} - \operatorname{Mat}_{\mathscr {B}^{\prime}} (u) \bigr).
$$

## L6 p. 3, lignes 115-147
$$

### Théorème 5.6

Pour une base $\mathcal{B}$ de $E$, $\operatorname{det}_{\mathcal{B}}$ est l'unique forme $n$ -linéaire alternée sur $E$ vérifiant de plus $\operatorname{det}_{\mathcal{B}}(\mathcal{B}) = 1$.

On montre en fait que les formes n-linéaires alternées sont toutes proportionnelles et qu'une seule d'entre elles prend la valeur 1 en B : c'est l'application « déterminant dans la base B ».

Théorème 5.7 : Bases et déterminant

Soient $\mathcal{F}=(u_{1},\ldots,u_{n})$ une famille de $n$ vecteurs de $E$ et $\mathcal{B}$, $\mathcal{B}'$ deux bases de $E$.

- Formule de changement de base: $\operatorname{det}_{\mathcal{B}}(\bullet) = \operatorname{det}_{\mathcal{B}}(\mathcal{B}') \times \operatorname{det}_{\mathcal{B}'}(\bullet)$

- Caractérisation d'une base :

$$
(u_{1}, \dots , u_{n}) \text { libre } \iff (u_{1}, \dots , u_{n}) \text { base de } E \iff \det_{\mathscr {B}} (u_{1}, \dots , u_{n}) \neq 0
$$

Dans ce cas, $\operatorname{det}_{\mathcal{F}}(\mathcal{B}) = \frac{1}{\operatorname{det}_{\mathcal{B}}(\mathcal{F})}$.

On notera la proportionnalité des deux applications det $_{B}$ et det $_{B'}$ : elles sont identiques, à une constante multiplicative près.

On dit que les bases $\mathcal{B}$ et $\mathcal{B}'$ définissent la même orientation si, et seulement si, $\det_{\mathcal{B}}(\mathcal{B}') > 0$. On définit de la sorte une relation d'équivalence (elle est en particulier bien symétrique).

B – Déterminant d'une matrice carrée

1 – Définition et premières propriétés

Définition 5.8

Soit $A \in \mathcal{M}_n(\mathbb{K})$. On appelle déterminant de $A$ le scalaire :

## L6 p. 6, lignes 309-351
En particulier, si A est inversible, $A^{-1} = \frac{1}{\det(A)} \text{Com}(A)^{\top}$.

Ce résultat joue davantage un rôle théorique que pratique dans le calcul de l'inverse d'une matrice.

Mais, très utile : si $ad - bc \neq 0$, alors $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ est inversible et $\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \frac{1}{ad - bc} \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

### C – Déterminant d'un endomorphisme

- Théorème / Définition 5.15 : Déterminant d'un endomorphisme

Soit $f \in \mathcal{L}(E)$ avec $E$ un $\mathbb{K}$ -e.v. de dimension $n \in \mathbb{N}^*$. $\det(\mathrm{Mat}_{\mathcal{B}}(f))$ ne dépend pas de la base $\mathcal{B}$ choisie. On l'appelle déterminant de l'endomorphisme $f$ et on le note $\det(f)$.

Théorème 5.16

Soient $f, g \in \mathcal{L}(E)$ et $\lambda \in \mathbb{K}$.

(i) $\det(id_{E})=1\ \text{et}\ \det(\lambda f)=\lambda^{n}\det(f).$

(ii) $\det(f \circ g) = \det(f) \times \det(g).$

(iii) $f \in \mathrm{GL}(E)$ si, et seulement si, $\det(f) \neq 0$. Dans ce cas, $\det(f^{-1}) = \frac{1}{\det(f)}$.

Pour calculer le déterminant d'un endomorphisme, on se ramènera de façon quasi-systématique à un calcul de déterminant matriciel.

### D - Synthèse

Théorème 5.17

Soient $\mathcal{B}(e_1,\ldots ,e_n)$, une base de $E$, $f\in \mathcal{L}(E)$ et $A$ sa matrice représentative dans la base $\mathcal{B}$.

$$
f \text { bijective } \iff A \text { invertible } \iff \operatorname{rg} (A) = n
$$

$$
\Longleftrightarrow \det (A) = \det (f) \neq 0
$$

$\Longleftrightarrow (f(e_1), \ldots, f(e_n))$ est une base de $E$

$$
\Longleftrightarrow \det_{\mathcal {B}} (f (e_{1}), \dots , f (e_{n})) \neq 0
$$

## L7 p. 6, lignes 222-277
ensuite on développe par rapport à cette ligne ou cette colonne;

3. si la somme des coefficients de chaque ligne donne le même résultat, remplacer la première colonne par la somme des colonnes, annuler tous ses coefficients sauf un puis développer par rapport à cette première colonne ;

4. par un développement par rapport à une ligne ou une colonne, obtenir une relation de récurrence entre le déterminant d'ordre n et celui d'ordre n - 1, puis trouver le résultat à l'ordre n par un raisonnement en cascade ou par récurrence.

### 3 Déterminant d'une famille de vecteurs ou d'un endomorphisme

Dans cette section, $E$ est un $\mathbb{K}$ -e.v. de dimension finie $n \geq 2$ et de base $\mathcal{B} = (e_1, \ldots, e_n)$.

### 3.1 Déterminant d'une famille de vecteurs dans une base

Définition 1. Soient $(u_{1},\ldots ,u_{n})$, une famille de $n$ vecteurs de $E$, où $n = \dim (E)$.

On appelle déterminant dans la base B de la famille de vecteurs $(u_{1},\ldots,u_{n})$ le scalaire

$$
\det_{\mathcal {B}} (u_{1}, \ldots , u_{n}) = \left| \begin{array}{cccc} a_{1, 1} & a_{1, 2} & \dots & a_{1, n} \\ a_{2, 1} & a_{2, 2} & \dots & a_{2, n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n, 1} & a_{n, 2} & \dots & a_{n, n} \end{array} \right|, o \dot {u} \forall j \in [ [ 1, n ] ], M a t_{\mathcal {B}} (u_{j}) = \left( \begin{array}{c} a_{1, j} \\ a_{2, j} \\ \vdots \\ a_{n, j} \end{array} \right).
$$

Remarque : $\det_{\mathcal{B}}(u_{1},\ldots,u_{n})=\det\left(\operatorname{Mat}_{\mathcal{B}}(u_{1},\ldots,u_{n})\right)$ et sa valeur dépend de la base B choisie.

Exercice 7. Dans $\mathbb{R}^2$, on considère $u_1 = (-1,2)$, $u_2 = (1,1)$, $v_1 = (3,1)$ et $v_2 = (2,-3)$.

Montrer que $\mathcal{B} = (u_1, u_2)$ est une base de $\mathbb{R}^2$ et calculer $\det_{\mathcal{B}}(v_1, v_2)$.

<!-- p. 7 -->
Théorème 8. (et définition) Soit $f \in \mathcal{L}(E)$.

Le déterminant det $(\text{Mat}_{\mathcal{B}}(f))$ ne dépend pas du choix de la base $\mathcal{B}$ de $E$.

Il est appelé déterminant de $f$, et noté simplement $\det(f)$.

Théorème 7. (caractérisation des bases) Soit $\mathcal{B} = (e_1, \ldots, e_n)$ une base quelconque de $E$.

La famille de vecteurs $(u_1, \ldots, u_n)$ est une base de $E$ $\quad$ ssi $\quad$ det $_{\mathcal{B}}(u_1, \ldots, u_n) \neq 0$.

Remarque: $(u_{1},\ldots ,u_{n})$ est liée ssi det $\mathcal{B}(u_1,\dots ,u_n) = 0$

Exercice 8. Trouver l'ensemble des polynômes $P$ tels que $(X^{2} + 1, X^{2} + X, P)$ est une base de $\mathbb{R}_{2}[X]$.

### 3.2 Déterminant d'un endomorphisme

Propriété 5. Soient $f, g \in \mathcal{L}(E)$, et $\lambda \in \mathbb{K}$.

1. $\det(\lambda f)=\lambda^{n}\det(f).$

2. $\det(g \circ f) = \det(g) \times \det(f).$

Théorème 9. (caractérisation des automorphismes) Soit $f \in \mathcal{L}(E)$.

$f$ est un automorphisme de $E$ ssi $\det(f) \neq 0$. Dans ce cas, $\det(f^{-1}) = \frac{1}{\det(f)}$.

Exercice 9. Soit f définie sur R[X] par f(P) = P(X + 1) - P'.

Montrer que $f$ induit un automorphisme de $\mathbb{R}_3[X]$.

## L8 p. 2, lignes 90-173
où, pour tout $k \in [1, n]$, $\Delta_{kj}^{A}$ est le déterminant de la matrice obtenue à partir de $A$ en ôtant la $k$. $ième$ ligne et la $j$ $ième$ colonne.

<!-- p. 3 -->
### ♦ Développement par rapport à la i $^{ième}$ ligne

Théorème 2.13 — Soit $A = (a_{ij})$ une matrice de $\mathcal{M}_n(\mathbb{K})$ et $i \in [1, n]$, on a : $\det(A) = \sum_{k=1}^{n} (-1)^{i+k} a_{ik} \Delta_{ik}^A$ où pour tout $k \in [1, n]$, $\Delta_{ik}^A$ est le déterminant de la matrice obtenue à partir de $A$ en ôtant la $i^{\text{ième}}$ ligne et la $k^{\text{ième}}$ colonne.

### Déterminant d'une famille de vecteurs dans une base

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n \geqslant 1$, $\mathcal{B}$ une base de $E$ et $(x_{1}, \ldots, x_{n})$ une famille de $n$ vecteurs de $E$.

Définition : On appelle déterminant de la famille $(x_{1},\ldots,x_{n})$ dans la base B le déterminant de la matrice de $\mathcal{M}_{n}(\mathbb{K})$ dont la $j^{ième}$ colonne est constituée des coordonnées du vecteur $x_{j}$ dans B. On le note det $(x_{1},\ldots,x_{n})$.

Commentaire ▷ Si on désigne par $(a_{1j},\ldots,a_{nj})$ les coordonnées de $x_{j}$ dans la base B, on a :

$$
\det_{\mathcal {B}} \left(x_{1}, \dots , x_{n}\right) = \left| \begin{array}{ccc} a_{11} & \dots & a_{1 n} \\ & \dots & \\ a_{n 1} & \dots & a_{n n} \end{array} \right|
$$

Théorème 2.14 — (i)  $\det_{\mathcal{B}}(x_{1},\ldots,x_{n})$  est linéaire par rapport à chaque vecteur  $x_{i}$.

(ii)  $\det_{\mathcal{B}}(x_{1},\ldots,x_{n})$  est nul dès que deux vecteurs parmi les  $x_{i}$  sont égaux.

(iii) L'échange de deux vecteurs dans la famille  $(x_{1},\ldots,x_{n})$  a pour effet de multiplier le déterminant par -1 :

$\forall(i,j)\in[1,n]^{2},\quad\det_{\mathcal{B}}(x_{1},\ldots,x_{i},\ldots,x_{j},\ldots,x_{n})=-\det_{\mathcal{B}}(x_{1},\ldots,x_{j},\ldots,x_{i},\ldots,x_{n}).$

(iv)  $\det(x_{1},\ldots,x_{n})$  ne change pas si à l'un des  $x_{i}$, on ajoute une combinaison linéaire des autres.

### ◆ Caractérisation des bases

Théorème 2.15 — Soit $(x_1, \ldots, x_n)$ une famille de $n$ vecteurs de $E$. Il y a équivalence de :

(i) $(x_1, \ldots, x_n)$ est une base de $E$;

(ii) $(x_1, \ldots, x_n)$ est une famille libre de $E$;

(iii) pour toute base $\mathcal{B}$ de $E$, $\det_{\mathcal{B}}(x_1, \ldots, x_n)$ n'est pas nul;

(iv) il existe une base $\mathcal{B}$ de $E$ telle que $\det_{\mathcal{B}}(x_1, \ldots, x_n)$ ne soit pas nul.

<!-- p. 4 -->
### Déterminant d'un endomorphisme

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n \geqslant 1$, $u$ un endomorphisme de $E$ et $\mathcal{B}$ une base de $E$. Définition : Le déterminant de $u$ est le déterminant de la matrice de $u$ dans la base $\mathcal{B}$ de $E$. On le note det $(u)$.

Commentaire ▷ Puisque deux matrices semblables ont même déterminant, det(u) est bien indépendant du choix de B (il ne dépend que de u).

$$
\mathcal {B} = \left(e_{1}, \dots , e_{n}\right)
$$

**Théorème 2.16** — Si $u$ est un endomorphisme de $E$ et $\mathcal{B}=(e_1,\ldots,e_n)$ une base de $E$, on a :

$$
\boxed {\det (u) = \det_{\mathcal {B}} \big (u (e_{1}), \dots , u (e_{n}) \big).}
$$

### ◆ Caractérisation des automorphismes

Théorème 2.17 — Un endomorphisme de $E$ est bijectif si et seulement si son déterminant n'est pas nul.

### ♦ Déterminant et composition

Théorème 2.18 — Soit u et v deux endomorphismes de E. Alors

$$
\det (u \circ v) = \det (u) \det (v).
$$

Corollaire 2.19 — Si u est inversible, on a :

$$
\det \left(u^{-1}\right) = (\det u)^{-1}.
$$

<!-- p. 5 -->
## Méthodes

### Comment agissent les opérations élémentaires sur le déterminant

Méthode 2.1 — On désigne par $L_{i}$ la $i^{ième}$ ligne d'une matrice $A$.

## L8 p. 6, lignes 215-300
On retranche la première ligne aux trois autres, puis on développe par rapport à la première colonne :

$$
D = (a + b + c) \left| \begin{array}{cccc} 1 & a & b & c \\ 0 & -a & 0 & 0 \\ 0 & b - a & -b & 0 \\ 0 & b - a & c - b & -c \end{array} \right| = (a + b + c) \left| \begin{array}{ccc} - a & 0 & 0 \\ b - a & -b & 0 \\ b - a & c - b & -c \end{array} \right|.
$$

▷ Le déterminant obtenu est triangulaire et par conséquent : $D = -abc(a + b + c)$.

- Comment justifier qu'une famille $(\varepsilon_{1},\ldots,\varepsilon_{n})$ d'un K-espace vectoriel E de dimension n est une base

Méthode 2.3 — ▶ On choisit une base B dans laquelle on connaît les coordonnées de chaque vecteur  $\varepsilon_{i}$ ;

▶ on calcule  $\det_{\mathcal{B}}(\varepsilon_{1},\ldots,\varepsilon_{n})$ ;

▶ on vérifie que ce déterminant est non nul.

Mise en œuvre : exercice 2.6 et exercice 2.15.

Exemple 2.3 - Soit E un R-espace vectoriel de dimension n, $\mathcal{B} = (e_1, \ldots, e_n)$ une base de E et $x_1, \ldots, x_n$ des réels. On pose $x = \sum_{i=1}^{n} x_i e_i$.

$\dot{A}$ quelle(s) condition(s), la famille $(e_1 + x, e_2 + x, \ldots, e_n + x)$ est-elle une base de $E$ ?

▷ Cette famille est une base de E si et seulement si on a : $\det(e_{1}+x, e_{2}+x, \ldots, e_{n}+x) \neq 0$.

▷ Notons δ ce déterminant, on a :

$$
\delta = \left| \begin{array}{cccc} 1 + x_{1} & x_{1} & \dots & x_{1} \\ x_{2} & 1 + x_{2} & \dots & x_{2} \\ \vdots & & \ddots & \vdots \\ x_{n} & \dots & x_{n} & 1 + x_{n} \end{array} \right|.
$$

On somme toutes les lignes dans la première et on factorise par $1 + x_{1} + \cdots + x_{n}$, il vient :

$$
\delta = \left(1 + x_{1} + x_{2} + \dots + x_{n}\right) \left| \begin{array}{cccc} 1 & 1 & \dots & 1 \\ x_{2} & 1 + x_{2} & \dots & x_{2} \\ \vdots & & \ddots & \vdots \\ x_{n} & \dots & x_{n} & 1 + x_{n} \end{array} \right|
$$

64

<!-- p. 7 -->
▷ On retranche la première colonne aux n - 1 autres :

$$
\delta = (1 + x_{1} + \dots + x_{n}) \left| \begin{array}{ccccc} 1 & 0 & \dots & & 0 \\ x_{2} & 1 & \ddots & & \vdots \\ x_{3} & 0 & \ddots & \ddots & \vdots \\ \vdots & \vdots & \ddots & \ddots & 0 \\ x_{n} & 0 & \dots & 0 & 1 \end{array} \right|.
$$

Le déterminant obtenu est triangulaire donc $\delta=(1+x_{1}+\cdots+x_{n})$.

▷ La famille $(e_{1}+x, e_{2}+x, \ldots, e_{n}+x)$ est une base de E si et seulement si $(1+x_{1}+x_{2}+\cdots+x_{n}) \neq 0$.

- Comment justifier qu'un endomorphisme u d'un K-espace vectoriel E de dimension n est bijectif

Méthode 2.4 — On calcule det(u) et on vérifie qu'il est non nul. Pour cela :

▶ on détermine la matrice A de u dans une base B de E;

▶ on calcule $\det(A)$ (on rappelle que $\det(u)=\det(A)$ ).

Mise en œuvre : exercice 2.19.

Exemple 2.4 - Soit $a, b, c$ et $u$ l'endomorphisme de $\mathbb{R}_n[X], n \geqslant 3$, défini par :

$$
\forall P \in \mathbb {R}_{n} [ X ], \quad u (P) = a P (X + 2) + b P (X + 1) + c P (X).
$$

Montrer que u est inversible si et seulement si $a + b + c \neq 0$.

Soit $\mathcal{B}$ la base canonique de $\mathbb{R}_n[X]$. Déterminons la matrice de $u$ dans $\mathcal{B}$. On a $u(1) = a + b + c$.

$\triangleright$ Soit $k \in [1, n]$, $u(X^k) = a(X + 2)^k + b(X + 1)^k + cX^k$. On utilise la formule du binôme de Newton, ce qui permet d'écrire

$$
u (X^{k}) = (a + b + c) X^{k} + Q_{k}
$$

oú $Q_{k}$ est un polynôme appartenant à $\mathbb{R}_{k-1}[X]$. On en déduit que la matrice de $u$ dans $\mathcal{B}$ est de la forme

$$
\left( \begin{array}{cccc} a + b + c & * & \dots & * \\ 0 & \ddots & \ddots & \vdots \\ \vdots & \ddots & \ddots & * \\ 0 & \dots & 0 & a + b + c \end{array} \right).
$$

Il s'agit d'une matrice triangulaire donc $\det(u) = (a + b + c)^{n+1}$. On a :

$$
u \text { bijectif } \quad \Longleftrightarrow \quad \det (u) \neq 0 \quad \Longleftrightarrow \quad a + b + c \neq 0.
$$

## L9 p. 12, lignes 580-641
En reprenant les propriétés des formes n-linéaires alternées de la page 989, on obtient les deux propositions suivantes.

Proposition 18

Soit B une base de E. Pour tout  $\sigma\in S_{n}$  et pour tout  $(u_{1},\ldots,u_{n})\in E^{n}$, on a :

$\det_{\mathcal{B}}(u_{\sigma(1)},\ldots,u_{\sigma(n)})=\varepsilon(\sigma)\det_{\mathcal{B}}(u_{1},\ldots,u_{n}).$

**Proposition 19**

Soit B une base de E et $(u_{1},\ldots,u_{n})\in E^{n}$. Le scalaire $\det_{\mathcal{B}}(u_{1},\ldots,u_{n})$ est in-changé si l'on ajoute à l'un des vecteurs une combinaison linéaire des autres.

Proposition 20

Soit B et B' deux bases de E.

Alors les formes n-linéaires detB et detB' sont proportionnelles. Plus précisément :

$\forall(u_{1},\ldots,u_{n})\in E^{n}\quad\det_{\mathcal{B}^{\prime}}(u_{1},\ldots,u_{n})=\det_{\mathcal{B}^{\prime}}(\mathcal{B})\det_{\mathcal{B}}(u_{1},\ldots,u_{n}).$

Démonstration. Comme B est une base de E, d'après le théorème 16 de la page précédente et la définition 6 de la page précédente, toute forme n-linéaire alternée est proportionnelle à det $_{B}$ et en particulier la forme n-linéaire alternée det $_{B'}$.

Il existe donc un scalaire $\lambda$ tel que $\det_{\mathcal{B}'} = \lambda \det_{\mathcal{B}}$, c'est-à-dire :

$$
\forall (u_{1}, \dots , u_{n}) \in E^{n} \quad \det_{\mathcal {B}^{\prime}} (u_{1}, \dots , u_{n}) = \lambda \det_{\mathcal {B}} (u_{1}, \dots , u_{n}).
$$

En prenant $(u_{1},\ldots ,u_{n}) = \mathcal{B}$ et puisque $\operatorname {\det}_{\mathcal{B}}(\mathcal{B}) = 1$, on obtient $\lambda = \operatorname {\det}_{\mathcal{B}^{\prime}}(\mathcal{B})$

```txt
Corollaire 21
Soit B et B' deux bases de E. Alors detB'(B) detB(B') = 1.
```

Démonstration. On prend $(u_{1},\ldots,u_{n})=\mathcal{B}^{\prime}$ dans la relation de la proposition 20. ☐

Si $\mathcal{B}$ est une base de $E$ et $(u_1, \ldots, u_n)$ une famille de vecteurs de $E$, les propriétés suivantes sont équivalentes :

(i) $(u_1, \ldots, u_n)$ est une base de $E$;

(ii) $\det_{\mathcal{B}}(u_1, \ldots, u_n) \neq 0$.

### Démonstration.

(i) $\Rightarrow$ (ii) C'est une conséquence immédiate du corollaire 21.

$(ii) \Rightarrow (i)$ Puisque $E$ est de dimension $n$, si $(u_i)_{1 \leqslant i \leqslant n}$ est une famille libre de $E$, alors $(u_i)_{1 \leqslant i \leqslant n}$ est une base de $E$. Par la contraposée, si $(u_i)_{1 \leqslant i \leqslant n}$ n'est pas une base de $E$, elle est liée et en utilisant la proposition 14 de la page 990, on obtient :

$$
\det_{\mathcal {B}} (u_{1}, \dots , u_{n}) = 0.
$$

<!-- p. 13 -->
### 3 Interprétation géométrique

On considère un parallélogramme ABCD du plan $IR^{2}$ que l'on munit de sa base canonique notée B.

## L9 p. 13, lignes 660-770
Remarque De même, si $A$, $B$, $C$, $D$ sont quatre points de l'espace $\mathbb{R}^3$ qu'on munit de sa base canonique notée $\mathcal{B}$, alors $\det_{\mathcal{B}}(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})$ est appelé volume orienté du parallélépipède construit sur les trois vecteurs $\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}$.

### IV Déterminant d'un endomorphisme

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n \geqslant 1$.

### 1 Définition

**Proposition 23**

Soit $f \in \mathcal{L}(E)$. Il existe alors un unique scalaire $\lambda$, appelé déterminant de $f$, tel que pour toute base $\mathcal{B}$ de $E$ et pour tout $(u_1, \ldots, u_n) \in E^n$, on ait :

$$
\det_{\mathcal {B}} \bigl (f (u_{1}), \dots , f (u_{n}) \bigr) = \lambda \det_{\mathcal {B}} (u_{1}, \dots , u_{n}).
$$

Le déterminant de $f$ se note $\det(f)$ et, pour toute base $\mathcal{B}$ de $E$, on a :

Exo 26.5

$$
\det (f) = \det_{\mathcal {B}} \bigl (f (\mathcal {B}) \bigr).
$$

-Démonstration page 1008.

Ex. 11. Comme $\operatorname{det}_{\mathcal{B}}(\mathcal{B}) = 1$, on obtient que $\operatorname{det} \operatorname{Id}_E = 1$.

Ex. 12. Soit $\sigma \in S_n$ et $\mathcal{B}$ une base de $E$. L'endomorphisme de $E$ défini par :

$$
\forall i \in [ [ 1, n ] ] \quad f (e_{i}) = e_{\sigma (i)}
$$

a pour déterminant $\det f = \det_{\mathcal{B}}(e_{\sigma(1)}, e_{\sigma(2)}, \ldots, e_{\sigma(n)}) = \varepsilon(\sigma)$.

<!-- p. 14 -->
### 2 Propriétés

Proposition 24

Soit  $(f,g)\in\mathcal{L}(E)^{2}$  et  $\lambda\in IK$. Alors:

$\det(\lambda f)=\lambda^{n}\det f$  et  $\det(f\circ g)=\det f\det g.$

Démonstration page 1008

### Remarques

1. Même si $(\mathcal{L}(E),\circ)$ n'est pas commutatif (en général), on a tout de même :

$$
\forall (f, g) \in \mathcal {L} (E)^{2} \quad \det (f \circ g) = \det (g \circ f).
$$

2. Par ailleurs, si $f \in \mathcal{L}(E)$ est une homothétie de rapport $\lambda$, alors $\det(f) = \lambda^n$.

Ex. 13. On suppose que $E$ est un IR-espace vectoriel de dimension finie $n$ et qu'il existe $f \in \mathcal{L}(E)$ tel que $f^2 = -\mathrm{Id}_E$.

Alors, par passage au déterminant, $\det(f)^{2} = \det(f^{2}) = \det(-\operatorname{Id}_{E}) = (-1)^{n}$ puis $n = \dim E$ est un entier pair puisque $\det(f)^{2}$ est un réel positif.

### Proposition 25

Un endomorphisme $f$ de $E$ est un automorphisme si, et seulement si, son déterminant est non nul et l'on a alors :

$$
\det \left(f^{-1}\right) = (\det f)^{-1}.
$$

Démonstration. Soit $\mathcal{B}=(e_{i})_{1\leqslant i\leqslant n}$ une base de $E$. On a :

$$
\det f = \det_{\mathcal {B}} \left(f (e_{1}), \dots , f (e_{n})\right).
$$

Donc, d'après le théorème 22 de la page 992, le scalaire det $f$ est non nul si, et seulement si, $\left(f(e_{1}),\ldots,f(e_{n})\right)$ est une base de $E$, c'est-à-dire si, et seulement si, $f$ est un automorphisme de $E$. La proposition 24 permet alors d'écrire :

$$
\det (f) \det \left(f^{-1}\right) = \det (\operatorname{Id}_{E}) = 1 \quad \text { et } \operatorname{donc} \det \left(f^{-1}\right) = (\det f)^{-1}.
$$

### Remarque

L'application det induit donc un morphisme de groupes de $(\mathcal{GL}(E),\times)$ vers $(\mathbb{K}^{*},\times)$

<!-- p. 15 -->
## V Déterminant d'une matrice carrée

Soit $n \in N^{*}$ et E un K-espace vectoriel de dimension n.

### 1 Définition

**Définition 7**

Pour $A \in \mathcal{M}_{n}(\mathbb{IK})$, on appelle déterminant de $A$, et l'on note $\det(A)$, le déterminant de la famille de ses vecteurs colonnes dans la base canonique de $\mathbb{IK}^{n}$.

Notation Si $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$, le déterminant de A se note :

$$
\det A = \left| \begin{array}{ccccc} a_{1, 1} & \dots & a_{1, j} & \dots & a_{1, n} \\ \vdots & & \vdots & & \vdots \\ a_{i, 1} & \dots & a_{i, j} & \dots & a_{i, n} \\ \vdots & & \vdots & & \vdots \\ a_{n, 1} & \dots & a_{n, j} & \dots & a_{n, n} \end{array} \right|.
$$

**Proposition 26**

## L9 p. 15, lignes 803-823
![Figure](figures/determinants-10-p15-5.jpg)

<!-- p. 16 -->
### Chapitre 26. Déterminants

**Corollaire 27**

Si $(u_{1},\ldots ,u_{n})$ est une famille de $n$ vecteurs de $E$ dont $A$ est la matrice dans une base $\mathcal{B}$, alors $\det A = \det_{\mathcal{B}}(u_1,\dots,u_n)$.

Démonstration. Ce résultat est une conséquence de la formule trouvée dans la démonstration du théorème 16 de la page 991.

Ex. 16. Si D est la matrice diagonale d'éléments diagonaux $\lambda_{1},\ldots,\lambda_{n}$, on a :

$$
\det D = \prod_{i = 1}^{n} \lambda_{i}.
$$

## L9 p. 16, lignes 827-851
$$
\begin{array}{l} \det D = \det_{\mathcal {B}} (\lambda_{1} e_{1}, \ldots , \lambda_{n} e_{n}) \\ \qquad = \left(\prod_{i = 1}^{n} \lambda_{i}\right) \det_{\mathcal {B}} (e_{1}, \ldots , e_{n}) = \prod_{i = 1}^{n} \lambda_{i}. \end{array}
$$

En particulier, det $I_{n}=1$.

**Proposition 28**

Soit $f \in \mathcal{L}(E)$ et $\mathcal{B} = (e_i)_{1 \leqslant i \leqslant n}$ une base de $E$. Si $A$ est la matrice de $f$ dans la base $\mathcal{B}$, alors $\det f = \det A$.

Démonstration. Par définition de la matrice d'un endomorphisme dans une base, on a :

$$
\det A = \det_{\mathcal {B}} \left(\operatorname{Mat}_{\mathcal {B}} (f)\right) = \det_{\mathcal {B}} \left(f \left(e_{1}\right), \dots , f \left(e_{n}\right)\right) = \det f.
$$

### 2 Propriétés

Proposition 29

Soit $(A,B)\in \mathcal{M}_n(\mathbb{IK})^2$ $P\in \mathcal{GL}_n(\mathbb{IK})$ et $\lambda \in \mathbb{IK}$. Alors:
