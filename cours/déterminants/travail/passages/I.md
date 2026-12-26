# Dossier de la partie I

## Plan

I. Déterminant d'une matrice carrée
  A. Définition du déterminant
    1. Applications linéaires et antisymétriques par rapport aux colonnes
    2. Existence, unicité et notations
    3. Premiers déterminants
    4. Existence par récurrence
  B. Matrices de taille 2 et 3
    1. Taille 2
    2. Taille 3 et règle de Sarrus
  C. Interprétation géométrique
    1. Aire orientée dans le plan
    2. Volume orienté dans l'espace
    3. Aires et volumes par rapport à une base
II. Propriétés du déterminant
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
| I | application de M_n(K) dans K étudiée | $f$ | φ |
| I | vecteurs du plan et de l'espace | $\vec u,\vec v,\vec w$ | x_1, x_2, x_3, v_1, v_2, v_3 |
| I, III | matrice extraite sans la ligne i et la colonne j | $A_{i,j}$ | A_{ij}, A' |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | toutes | Écrire le déterminant $\det(A)$ ; garder les barres pour les tableaux. |
| D2 | toutes | R8 | Définition retenue : linéaire par rapport à chaque colonne, antisymétrique, valeur 1 en $I_n$ (programme). La version alternée est équivalente par R10. |
| D3 | I | R19 | Ne pas utiliser les propriétés de la partie II dans cette preuve : elle établit seulement l'existence, par récurrence. L'unicité est admise. |
| D4 | I | R35 | Dans L4, la matrice de $(v_1,v_2')$ est $\begin{pmatrix}a&0\\c&d-\frac{b}{a}c\end{pmatrix}$ (coefficient $c$, pas $b$). Traiter aussi le cas $a=0$. |
| D5 | I | R12 | Il s'agit de la première colonne (L3 écrit « première ligne » par erreur). |
| D6 | I | R31,R34 | La formule avec le sinus suppose les deux vecteurs non nuls ; sinon le déterminant vaut 0. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| determinant-2-p4-2.jpg | parallélogrammes d'aire +A et -A selon l'angle de x1 à x2 | R34 |
| determinant-2-p4-3.jpg | parallélépipède engendré par x1, x2, x3, volume +V | R41 |
| determinants-5-p1-1.jpg | produit en croix de la taille 2, diagonale + et diagonale - | R22 |
| determinants-5-p2-1.jpg | Sarrus : trois diagonales descendantes, colonnes recopiées à droite | R27 |
| determinants-5-p2-2.jpg | Sarrus : trois diagonales montantes, colonnes recopiées à droite | R27 |
| determinants-5-p2-3.jpg | Sarrus sur la matrice de l'exemple numérique | R29 |
| determinants-5-p2-4.jpg | parallélogramme engendré par v1 et v2 dans un repère | R35 |
| determinants-5-p3-1.jpg | parallélépipède engendré par v1, v2, v3 | R41 |
| determinants-5-p3-2.jpg | rectangle de côtés a et d sur les axes | R35 |
| determinants-5-p3-3.jpg | découpage : v2 remplacé par v2' vertical, triangles bleu et vert | R35 |
| determinants-5-p4-1.jpg | v1 remplacé par v1' horizontal, on obtient un rectangle | R35 |
| determinants-6-p1-2.jpg | unité d'aire (e1, e2) et unité de volume (e1, e2, e3) | R44 |
| determinants-6-p1-3.jpg | parallélogramme de côtés 3/2 e1 et 2 e2 | R45 |
| determinants-6-p1-4.jpg | parallélépipède (u, v, w) et son double (2u, 2v, 2w) | R45 |
| determinants-6-p1-5.jpg | additivité : parallélogrammes (u, v) et (u', v) accolés | R45 |
| determinants-6-p6-1.jpg | rectangle indirect u = (0, 3/2), v = (2, 0), aire orientée -3 | R37 |
| determinants-6-p6-2.jpg | parallélogramme u = (2, 1/2), v = (0, 1), aire 2 | R37 |
| determinants-6-p6-3.jpg | carré de côté 2 tourné de l'angle theta, aire 4 | R37 |
| determinants-6-p6-4.jpg | parallélogramme u = (2, 1/2), v = (1/2, 2), aire 15/4 | R37 |
| determinants-7-p1-1.jpg | parallélogramme engendré par u et v | R34 |
| determinants-7-p2-1.jpg | parallélépipède engendré par u, v, w | R41 |
| determinants-8-p2-1.jpg | aire géométrique égale à la valeur absolue de det(A), u = (-1, 2), v = (3, 1) | R34 |
| determinants-8-p3-1.jpg | volume géométrique égal à la valeur absolue de det(A) | R41 |
| determinants-10-p13-1.jpg | parallélogramme ABCD, angles theta et theta', hauteur r' sin(theta' - theta) | R36 |
| determinants-10-p15-5.jpg | Sarrus : deux premières lignes recopiées dessous, signes + et - | R27 |

## Programme officiel (pour latex/attendus.tex)

## Programme PTSI (lignes 1641-1686)

```
F B - Déterminants
Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en terme d’aire et de volume
algébrique est faite via le produit mixte défini dans la section « Géométrie du plan et de l’espace ». Les capacités attendues
sont la connaissance et l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations
élémentaires. Tout excès de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le
vocabulaire des formes multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Déterminant d’une matrice carrée

Il existe une unique application f : Mn (K) ! K vérifiant          La démonstration de ce théorème pour n 4 et la notion
les trois propriétés suivantes :                                   générale de forme multilinéaire sont hors programme.
  i. f est linéaire par rapport à chacune des colonnes de          Pour n 2 {2, 3}, on fait le lien avec le produit mixte de deux
     sa variable ;                                                 ou trois vecteurs.
                                                                   On notera det(A) le nombre f (A) pour toute matrice A
 ii. f est antisymétrique par rapport aux colonnes de sa
                                                                   de Mn (K).
     variable ;
iii. f (I n ) = 1.


b) Propriétés du déterminant

Le déterminant d’une matrice ayant deux colonnes égales
est nul.
Expression de det(∏A) pour ∏ 2 K et A 2 Mn (K).
Effet sur un déterminant des opérations élémentaires en            Les étudiants doivent savoir calculer un déterminant par
colonnes.                                                          opérations élémentaires sur les colonnes.
Déterminant d’une matrice triangulaire.
Une matrice carrée est inversible si et seulement si son
déterminant est non nul.
Déterminant d’un produit de matrices carrées.                      La démonstration est hors programme.
Déterminant de l’inverse.
Déterminant de la transposée.                                      La démonstration est hors programme.
                                                                   Le déterminant vérifie les mêmes propriétés vis-à-vis des
                                                                   lignes que des colonnes.
Développement par rapport à une colonne ou une ligne               La démonstration n’est pas exigible.
du déterminant d’une matrice.                                      La notion de comatrice est hors programme.

c) Déterminant d’une famille de vecteurs, d’un endomorphisme

Déterminant d’une famille de vecteurs dans une base.               La formule de changement de base pour un déterminant
Caractérisation des bases.                                         est hors programme.
Déterminant d’un endomorphisme. Caractérisation des                Traduction sur le déterminant d’un endomorphisme des
automorphismes.                                                    propriétés relatives au déterminant d’une matrice. F
```

## Programme PT (lignes 321-366)

```
B - Déterminants

Le déterminant est présenté dans sa version matricielle. L’interprétation géométrique en termes d’aire et de volume
algébrique est faite via le produit mixte défini en première année. Les capacités attendues sont la connaissance et
l’utilisation des propriétés du déterminant permettant un calcul simple via des opérations élémentaires. Tout excès
de technicité est exclu et l’outil informatique est utilisé dès que le calcul s’avère trop lourd. Le vocabulaire des formes
multilinéaires alternées, le groupe symétrique et les formules de Cramer sont hors programme.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Déterminant d’une matrice carrée

Il existe une unique application det : Mn (K) ! K véri-            La démonstration de ce théorème pour n 4 et la notion
fiant les trois propriétés suivantes :                             générale de forme multilinéaire sont hors programme.
  i. det est linéaire par rapport à chacune des colonnes           Pour n 2 {2, 3}, on fait le lien avec le produit mixte de deux
     de sa variable ;                                              ou trois vecteurs.

 ii. det est antisymétrique par rapport aux colonnes de
     sa variable ;
iii. det(I n ) = 1.


b) Propriétés du déterminant

Le déterminant d’une matrice ayant deux colonnes égales
est nul.
Expression de det(∏A) pour ∏ 2 K et A 2 Mn (K).
Effet sur un déterminant des opérations élémentaires en            Les étudiants doivent savoir calculer un déterminant par
colonnes.                                                          opérations élémentaires sur les colonnes.
Déterminant d’une matrice triangulaire.
Une matrice carrée est inversible si et seulement si son           Le déterminant d’une matrice carrée est nul si et seule-
déterminant est non nul.                                           ment si la famille de ses colonnes est liée.
Déterminant d’un produit de matrices carrées.                      La démonstration est hors programme.
Déterminant de l’inverse.
Déterminant de la transposée.                                      La démonstration est hors programme.
                                                                   Le déterminant vérifie les mêmes propriétés vis-à-vis des
                                                                   lignes que des colonnes.
Développement par rapport à une colonne ou une ligne               La démonstration n’est pas exigible.
du déterminant d’une matrice.                                      La notion de comatrice est hors programme.

c) Déterminant d’une famille de vecteurs, d’un endomorphisme

Déterminant d’une famille de vecteurs dans une base.               La formule de changement de base pour un déterminant
Caractérisation des bases.                                         est hors programme.
Déterminant d’un endomorphisme. Caractérisation des                Traduction sur le déterminant d’un endomorphisme des
automorphismes.                                                    propriétés relatives au déterminant d’une matrice.
```

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l38-100 | K est un corps (R ou C), matrices de M_n(K) |
| L1:l101-142 | E est un K-espace vectoriel de dimension finie n, B une base de E |
| L2:l1-331 | K = R ou C, n entier naturel non nul ; n au moins 2 dans le théorème 1 |
| L3:l47-399 | matrices carrées de M_n(K), n entier non nul |
| L4:l13-1066 | K est un corps commutatif, en pratique R ou C |
| L4:l342-403 | preuve faite avec la formule écrite pour la dernière ligne (i = n), hypothèse de récurrence en taille n-1 |
| L5:l8-78 | plan ou espace orienté, B base directe |
| L5:l142-170,l223-340 | E est de dimension n, B une base de E, A la matrice de la famille dans B |
| L6:l21-57 | plan euclidien muni d'une base orthonormée directe |
| L6:l61-90 | espace euclidien muni d'une base orthonormée directe |
| L7:l20-226 | K = R ou C, n supérieur ou égal à 2 |
| L8:l4-96 | K = R ou C, n supérieur ou égal à 2 |
| L9:l521-660,l1467-1534 | E est de dimension finie n |
| L9:l756-928 | n non nul, E de dimension n, K = R ou C |

## Énoncés des autres parties (pour les renvois)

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

ERREUR | R35 | - | L4 p.3 | matrice de (v1, v2') avec b en position (2,1) | c en position (2,1) | v1 = (a, c)

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | À quoi sert le déterminant | remarque | L1:l17-35,L4:l11-13,L6:l15 | I.A.1 | mixte |
| R2 | Histoire de la notion de déterminant | remarque | L1:l8-14 | I.A.1 | garder L1 |
| R3 | Matrice notée par ses colonnes | définition | L2:l10-12,L3:l77-83,L4:l172-182,L7:l20 | I.A.1 | mixte |
| R4 | Application linéaire par rapport à chacune des colonnes | définition | L1:l38-46,L2:l14-30 | I.A.1 | garder L2 |
| R5 | Colonne doublée : f(B) = 2f(A) | exemple | L2:l34-38 | I.A.1 | garder L2 |
| R6 | Troisième colonne écrite comme somme | exemple | L2:l41 | I.A.1 | garder L2 |
| R7 | Application antisymétrique par rapport aux colonnes | définition | L1:l38-46,L2:l43-45 | I.A.1 | mixte |
| R8 | Existence et unicité du déterminant | théorème | L1:l38-46,L2:l47-57,L3:l51,L3:l53-61,L4:l150-168,L7:l112-118,L8:l8-16 | I.A.2 | mixte ; démonstration HP PT/PTSI |
| R9 | Notation du déterminant avec des barres | définition | L1:l54,L2:l61-65,L3:l67-73,L4:l172-182,L8:l18-22,L9:l764-768 | I.A.2 | mixte |
| R10 | Nul si deux colonnes égales équivaut à antisymétrique (linéarité admise) | proposition + preuve | L4:l150-168,L4:l238-258 | I.A.2 | garder L4 ; à compléter : sens antisymétrique donc alternée, voir preuve de R49 |
| R11 | Vocabulaire : forme multilinéaire, antisymétrique, alternée | remarque | L3:l63-65,L3:l148,L4:l205-211 | I.A.2 | mixte ; HP PT/PTSI |
| R12 | Linéarité par rapport à une colonne, écrite avec les colonnes et les coefficients | propriété | L1:l224-226,L3:l75,L3:l77-83,L4:l185-189 | I.A.2 | mixte |
| R13 | Linéarité sur des déterminants numériques (somme, facteur 2) | exemple | L3:l85-87 | I.A.2 | garder L3 |
| R14 | Linéarité sur des déterminants numériques (facteur 5, différence) | exemple | L4:l191-203 | I.A.2 | garder L4 |
| R15 | Déterminant d'une matrice de taille 1 | exemple | L2:l73-81 | I.A.3 | garder L2 |
| R16 | Déterminants de la matrice nulle et de l'identité | propriété | L4:l213-219,L5:l373 | I.A.3 | mixte |
| R17 | Déterminant d'une matrice diagonale, cas de lambda I_n | propriété + preuve | L2:l67-71,L2:l73-81,L3:l91,L3:l107-124,L3:l557-561,L4:l280-284,L9:l817-831 | I.A.3 | mixte |
| R18 | Matrices obtenues par échange des colonnes de l'identité | exemple | L3:l89,L3:l547-555 | I.A.3 | garder L3 |
| R19 | Existence du déterminant par une formule de récurrence | théorème + preuve | L4:l323-340,L4:l342-403 | I.A.4 | garder L4 ; démonstration HP PT/PTSI |
| R20 | La ligne choisie dans la formule n'importe pas | remarque | L4:l407-409 | I.A.4 | garder L4 |
| R21 | Existence et unicité écrites en taille 2 | théorème | L7:l26-50 | I.B.1 | garder L7 |
| R22 | Formule du déterminant de taille 2 | proposition + preuve | L2:l124-132,L2:l586-606,L4:l17-27,L5:l267-297,L7:l52-56,L9:l786-790 | I.B.1 | garder L2, figure L4 |
| R23 | Déterminant de la matrice 1, 2, 3, 4 | exemple | L2:l134 | I.B.1 | garder L2 |
| R24 | Déterminant de la matrice 2, 3, 4, 5 | exemple | L3:l103,L3:l563-567 | I.B.1 | garder L3 ; à compléter : valeur finale -2 |
| R25 | Existence et unicité écrites en taille 3 | théorème | L7:l79-85 | I.B.2 | garder L7 |
| R26 | Formule du déterminant de taille 3 | proposition + preuve | L2:l139-155,L2:l608-638,L4:l29-41,L5:l267-297,L7:l87-91,L9:l792-796 | I.B.2 | garder L2 |
| R27 | Règle de Sarrus | méthode | L2:l157-167,L4:l44-48,L9:l798-804 | I.B.2 | mixte |
| R28 | La règle de Sarrus ne vaut qu'en taille 3 | mise en garde | L2:l157-167,L4:l62,L9:l798-804 | I.B.2 | mixte |
| R29 | Calcul par la règle de Sarrus | exemple | L4:l50-60 | I.B.2 | garder L4 |
| R30 | Matrices triangulaires de taille 3 par la formule | exemple | L2:l169-175 | I.B.2 | garder L2 |
| R31 | Déterminant de deux vecteurs du plan, produit mixte | définition | L6:l21-23,L7:l59-67 | I.C.1 | garder L6 |
| R32 | Bilinéarité, antisymétrie et bases du plan | théorème | L6:l31-41 | I.C.1 | garder L6 |
| R33 | Expression dans une base orthonormée directe du plan | théorème + preuve | L2:l179-185,L6:l43-57 | I.C.1 | garder L6 |
| R34 | Aire algébrique du parallélogramme, lien avec les bases | propriété | L1:l109-117,L2:l187,L3:l93-97,L6:l25-29,L7:l59-67 | I.C.1 | mixte |
| R35 | L'aire du parallélogramme est la valeur absolue du déterminant | proposition + preuve | L4:l64-76,L4:l103-132 | I.C.1 | garder L4 |
| R36 | Aire du parallélogramme par les affixes | preuve | L9:l640-658 | I.C.1 | autre preuve de R35 |
| R37 | Quatre aires orientées | exemple | L5:l299-322 | I.C.1 | garder L5 |
| R38 | Déterminant de trois vecteurs de l'espace, produit mixte | définition | L6:l61-67,L7:l94-102 | I.C.2 | garder L6 |
| R39 | Trilinéarité, antisymétrie et bases de l'espace | théorème | L6:l75-83 | I.C.2 | garder L6 |
| R40 | Expression dans une base orthonormée directe de l'espace | théorème | L2:l189-193,L6:l85-90 | I.C.2 | mixte ; à compléter : preuve par le produit vectoriel en coordonnées |
| R41 | Volume algébrique du parallélépipède, lien avec les bases | propriété | L1:l119-123,L2:l195,L3:l99-101,L4:l78-101,L4:l134,L6:l69-73,L7:l94-102,L9:l660 | I.C.2 | mixte ; à compléter : preuve non donnée par les sources |
| R42 | Produit mixte et développement suivant la première colonne | remarque | L3:l392 | I.C.2 | garder L3 ; à compléter : écrire les trois termes |
| R43 | Déterminant de taille 3 par le produit mixte | exemple | L3:l103,L3:l569-575 | I.C.2 | garder L3 |
| R44 | Aire et volume orientés par rapport à une base | définition | L5:l8-22 | I.C.3 | garder L5 |
| R45 | Dilatation et additivité des aires et volumes orientés | exemple | L5:l24-40 | I.C.3 | garder L5 |
| R46 | Caractérisation géométrique des bases | propriété | L5:l42-58 | I.C.3 | garder L5 |
| R47 | Caractère alterné, antisymétrie et multilinéarité géométriques | propriété | L5:l60,L5:l62-68 | I.C.3 | garder L5 |
| R48 | Signe du déterminant et bases directes | propriété | L5:l70-78 | I.C.3 | garder L5 |

# Extraits des sources

## L1 p. 1, lignes 1-62
<!-- p. 1 -->
## Déterminants\*

UN MATHÉMATICIEN

Après des études musicales, Alexandre Vandermonde devient un brillant violoniste. Ce n'est que vers trente-cinq ans qu'il s'intéresse aux mathématiques, avec succès puisqu'il entre peu après à l'Académie des Sciences. Ses travaux concernent les résolutions de systèmes linéaires ; il est l'un des principaux artisans de la théorie des déterminants dont il donne différentes méthodes de calcul. Fidèles à ses premières amours, il publie un ouvrage sur la musique.

### Un peu d'histoire

Les systèmes linéaires sont à l'origine de la notion de déterminant. C'est dans l'objectif de définir l'intersection de courbes algébriques qu'en 1748, le mathématicien écossais Colin Maclaurin résout explicitement des systèmes de deux ou trois équations. Il tente de donner une formule de résolution générale dans laquelle apparaît ce qu'on appelle, depuis Cauchy, un déterminant. Deux ans plus tard Gabriel Cramer retrouve ces formules dans le cas plus général de n équations.

Les premières études détaillées sur les déterminant sont l'œuvre d'Alexandre Vandermonde et Pierre-Simon Laplace qui, dans les années 1770, ont l'idée d'introduire des développements par rapport à une ligne ou une colonne. Cauchy, au début du siècle suivant, démontre les théorèmes généraux de cette théorie. Les déterminants prendront alors tout à fait leur place dans la formalisation de l'algèbre linéaire.

<!-- p. 2 -->
### Objectifs

### les incontournables

- Montrer plus facilement qu'un endomorphisme ou une matrice carrée est inversible.

- Calculer des déterminants :

▶ grâce à la notion de multilinéarité;

▶ grâce à des manipulations sur des lignes ou des colonnes;

▶ grâce à des développements par rapport à des lignes ou des colonnes.

### et plus si affinités

- Utiliser les fonctions polynomiales pour résoudre des problèmes de déterminants.

- Calculer les volumes en dimension n.

<!-- p. 3 -->
Théorème-Définition 20.1.— Il existe une seule fonction $f: \mathcal{M}_n(\mathbb{K}) \to \mathbb{K}$ vérifiant les propriétés suivantes :

- La fonction $f$ est multi-linéaire, c'est-à-dire linéaire par rapport à chaque colonne des matrices carrées de $\mathcal{M}_n(\mathbb{K})$: si $C_1, \cdots, C_n$ sont des matrices colonnes de $\mathcal{M}_{n,1}(\mathbb{K})$, pour tout $j \in \{1, \cdots, n\}$, l'application $X \mapsto f(C_1, C_2, \cdots, C_{j-1}, X, C_{j+1}, \cdots, C_n)$ est linéaire de $\mathcal{M}_{n,1}(\mathbb{K})$ vers $\mathbb{K}$ (en identifiant chaque matrice carrée avec le $n$-uplet de ses colonnes).

- La fonction $f$ est anti-symétrique, c'est-à-dire que pour toute matrice carrée $A$, si $B$ est la matrice obtenue à partir de $A$ en échangeant deux de ses colonnes, alors $f(B) = -f(A)$.

- On a : $f(I_n) = 1$.

Cette unique application $f$ est appelée déterminant et si $A \in \mathcal{M}_n(\mathbb{K})$ est une matrice carrée, le nombre Det $(A) \in \mathbb{K}$ est appelé déterminant de la matrice $A$.

## Résumé de cours

### Déterminant d'une matrice carrée

### Définition

Notation: $Si A = \left( \begin{array}{cccc}a_{11} & a_{12} & \dots & a_{1n}\\ a_{21} & a_{22} & \dots & a_{2n}\\ \vdots & \vdots & & \vdots \\ a_{n1} & a_{n2} & \dots & a_{nn} \end{array} \right),$ on note Det $A = \left| \begin{array}{cccc}a_{11} & a_{12} & \dots & a_{1n}\\ a_{21} & a_{22} & \dots & a_{2n}\\ \vdots & \vdots & & \vdots \\ a_{n1} & a_{n2} & \dots & a_{nn} \end{array} \right|$.

Propriétés du déterminant des matrices carrées

Théorème 20.2.— Le déterminant vérifie les propriétés suivantes sur l'espace $\mathcal{M}_{n}(\mathbb{K})$ :

- pour toutes matrices A et B, on a $\operatorname{Det}(A \times B) = \operatorname{Det}(A) \times \operatorname{Det}(B)$

- pour toute matrice $A \in \mathcal{M}_n(\mathbb{K})$ et tout scalaire $\lambda \in \mathbb{K}$, $\operatorname{Det}(\lambda \cdot A) = \lambda^n \cdot \operatorname{Det}(A)$

## L1 p. 4, lignes 101-131
### Déterminant d'une famille de n vecteurs, d'un endomorphisme de E

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n$.

Déterminant d'une famille de vecteurs selon une base B

Définition : Soit $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$, $\mathcal{F} = (a_1, \ldots, a_n)$ une famille de $n$ vecteurs. On appelle déterminant de la famille $\mathcal{F}$ selon la base $\mathcal{B}$, le déterminant de la matrice représentative de $\mathcal{F}$ dans la base $\mathcal{B}$. Ce déterminant est noté $\operatorname{Det}_{\mathcal{B}}(\mathcal{F})$. Ainsi, si $\mathsf{M}_{\mathcal{B}}(a_1, \ldots, a_n) = A \in \mathcal{M}_n(\mathbb{K})$, on note $\operatorname{Det}_{\mathcal{B}}(\mathcal{F}) = \operatorname{Det}(A)$.

Interprétation géométrique :

- Si $E = \mathbb{R}^2$, notons $\mathcal{B} = (e_1, e_2)$ la base canonique de $E$. Pour tout couple $(x_1, x_2) \in E^2$, le déterminant $\operatorname{Det}_{\mathcal{B}}(x_1, x_2)$ est l'aire algébrique du parallélogramme engendré sur les vecteurs $x_1$ et $x_2$. Cette aire est comptée positivement si $(x_1, x_2)$ est directe, négativement sinon.

Plus précisément, l'échelle de calcul d'aire est donnée par : l'aire du carré engendré par la base canonique B vaut 1 et l'aire algébrique a un signe. En notant A l'aire géométrique du parallélogramme reposant sur $x_{1}$ et $x_{2}$, puis $\theta \in] - \pi, \pi]$, l'angle permettant de passer de $x_{1}$ à $x_{2}$, alors l'aire algébrique vaut +A si $\theta \in [0, \pi]$ et vaut -A si $\theta \in] - \pi, 0[$.

![Figure](figures/determinant-2-p4-2.jpg)

On retrouve le fait que la famille $(x_{1}, x_{2})$ est une base si et seulement si les vecteurs $x_{1}$ et $x_{2}$ ne sont pas colinéaires, si et seulement si le parallélogramme est non aplati, si et seulement si son aire géométrique est non nulle, si et seulement si $\operatorname{Det}_{\mathcal{B}}(x_{1}, x_{2}) \neq 0$.

- Lorsque $E = \mathbb{R}^3$ (correspondant à $n = 3$ ) est l'espace muni de la base canonique $\mathcal{B}$, pour tout triplet $(x_1, x_2, x_3) \in E^3$ le déterminant $\operatorname{Det}_{\mathcal{B}}(x_1, x_2, x_3)$ est le volume algébrique du parallélépipède engendré par les trois vecteurs $x_1, x_2$ et $x_3$.

![Figure](figures/determinant-2-p4-3.jpg)

On retrouve le fait que la famille $(x_{1}, x_{2}, x_{3})$ est une base si et seulement si les vecteurs $x_{1}$, $x_{2}$ et $x_{3}$ ne sont pas coplanaires, si et seulement si le parallélépipède est non aplati, si et seulement si son volume géométrique est non nul, si et seulement si $\operatorname{Det}_{\mathcal{B}}(x_{1}, x_{2}, x_{3}) \neq 0$.

<!-- p. 5 -->
### Déterminant d'un endomorphisme

Théorème 20.5.— Soit f ∈ L(E) un endomorphisme de E. Étant donnée une base B de E, on note MB(f) la matrice représentative de f dans la base B. Alors

Pour toute base B de E, le déterminant Det (MB(f)) est indépendant de la base B.

## L1 p. 7, lignes 216-234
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

## L2 p. 1, lignes 2-89
★ Ce chapitre concerne uniquement les étudiants ayant choisi de suivre l'option PSI en deuxième année. ★

Dans ce chapitre, $\mathbb{K} = \mathbb{R}$ ou $\mathbb{K} = \mathbb{C}$ et $n$ est un entier naturel non nul.

I Déterminant d'une matrice carrée de taille n

### 1 Cas général

### Notation

Soit $A \in \mathcal{M}_n(\mathbb{K})$. Si $(C_1, \ldots, C_n)$ est la famille des colonnes de $A$, alors la matrice $A$ pourra être notée $[C_1, \ldots, C_n]$.

**Définition 1**

Une application $f: \mathcal{M}_{n}(\mathbb{K}) \to \mathbb{K}$ est dite linéaire par rapport à chacune des colonnes de sa variable si, pour toute matrice $A = [C_{1}, \ldots, C_{n}] \in \mathcal{M}_{n}(\mathbb{K})$ et pour tout $j \in [[1, n]]$, l'application suivante est linéaire :

$$
\begin{array}{r c l} \mathbb {K}^{n} & \longrightarrow & \mathbb {K} \\ C & \longmapsto & f \big ([ C_{1}, \ldots , \underset {\uparrow} {C}, \ldots , C_{n} ] \big). \\ & & j \text {-ème place} \end{array}
$$

### Terminologie

Avec les notations ci-dessus, la linéarité de l'application :

$$
C\mapsto f\big([C_{1},\ldots ,C,\ldots ,C_{n}]\big)_{\substack{\uparrow \\ j\text{-ème place}}}
$$

est appelée linéarité par rapport à la j-ème colonne.

Soit $f$ une application de $\mathcal{M}_{3}(\mathbb{I}\mathsf{K})$ dans $\mathbb{I}\mathsf{K}$ linéaire par rapport aux colonnes.

Ex. 1. Si $A = \begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 4 & 3 \\ 4 & 10 & 6 \\ 7 & 16 & 9 \end{pmatrix}$, alors $f(B) = 2f(A)$ par linéarité de f par

rapport à la deuxième colonne.

<!-- p. 2 -->
Ex. 2. Si $B = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 3 & 4 \\ 3 & 4 & 5 \end{pmatrix}$ et $C = \begin{pmatrix} 1 & 2 & 5 \\ 2 & 3 & 4 \\ 3 & 4 & 3 \end{pmatrix}$, alors, en posant $A = \begin{pmatrix} 1 & 2 & 8 \\ 2 & 3 & 8 \\ 3 & 4 & 8 \end{pmatrix}$, on a $f(A) = f(B) + f(C)$ par linéarité de $f$ par rapport à la troisième colonne.

### Définition 2

Une application $f: \mathcal{M}_{n}(\mathbb{K}) \to \mathbb{K}$ est dite antisymétrique par rapport aux colonnes de sa variable si, pour toute matrice $A \in \mathcal{M}_{n}(\mathbb{K})$, on a $f(B) = -f(A)$ où $B$ est une matrice obtenue à partir de $A$ en échangeant deux colonnes.

On admet le théorème suivant.

Théorème 1

Soit n un entier naturel supérieur ou égal à 2. Il existe une unique application, notée det et appelée déterminant, définie sur  $\mathcal{M}_{n}(\mathbb{K})$  à valeurs dans K, vérifiant les propriétés suivantes :

- det est linéaire par rapport à chacune des colonnes de sa variable;

- det est antisymétrique par rapport aux colonnes de sa variable;

- $\det(I_{n}) = 1$.

Exo 25.1

Notation Si $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$, le déterminant de A se note :

$$
\det A = \left| \begin{array}{ccccc} a_{1, 1} & \dots & a_{1, j} & \dots & a_{1, n} \\ \vdots & & \vdots & & \vdots \\ a_{i, 1} & \dots & a_{i, j} & \dots & a_{i, n} \\ \vdots & & \vdots & & \vdots \\ a_{n, 1} & \dots & a_{n, j} & \dots & a_{n, n} \end{array} \right|.
$$

Ex. 3. Soit $(\lambda_{1},\lambda_{2},\lambda_{3})\in\mathbb{IK}^{3}$. En utilisant la linéarité successivement par rapport à chacune des colonnes, on a :

$$
\left| \begin{array}{ccc} \lambda_{1} & 0 & 0 \\ 0 & \lambda_{2} & 0 \\ 0 & 0 & \lambda_{3} \end{array} \right| = \lambda_{1} \left| \begin{array}{ccc} 1 & 0 & 0 \\ 0 & \lambda_{2} & 0 \\ 0 & 0 & \lambda_{3} \end{array} \right| = \lambda_{1} \lambda_{2} \left| \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & \lambda_{3} \end{array} \right| = \lambda_{1} \lambda_{2} \lambda_{3} \det I_{3} = \lambda_{1} \lambda_{2} \lambda_{3}.
$$

Ex. 4. Plus généralement, pour toute matrice diagonale $A = \begin{pmatrix} \lambda_1 & 0 & \ldots & 0 \\ 0 & \lambda_2 & \ddots & \vdots \\ \vdots & \ddots & \ddots & 0 \\ 0 & \ldots & 0 & \lambda_n \end{pmatrix}$

on

a det $A = \prod_{k=1}^{n} \lambda_k$. En particulier, pour tout $\lambda \in \mathbb{K}$, on a $\det(\lambda I_n) = \lambda^n$ et :

$$
\forall (\lambda) \in \mathcal {M}_{1} (\mathbb {K}) \quad \det (\lambda) = \lambda .
$$

<!-- p. 3 -->
### Chapitre 25. Déterminant (option PSI)

Propriétés immédiates Soit $A \in \mathcal{M}_n(\mathbb{K})$.

## L2 p. 3, lignes 116-203
Ex. 6. Supposons que $M$ soit une matrice de transvection : fixons $(i,j) \in [[1,n]]^2$ distincts et $\lambda \in \mathbb{K}$ tel que $M = T_{i,j,\lambda}$.

Alors, par linéarité par rapport à la $j$ -ème colonne, $\det M = \det I_n + \det M'$ où $M'$ est une matrice dont la $i$ -ème colonne et la $j$ -ème colonne sont proportionnelles. Ainsi, $\det M = 1$.

### 2 Cas des matrices de taille 2 et 3

**Proposition 2**

$$
\text { Soit } A = \left( \begin{array}{cc} a & c \\ b & d \end{array} \right) \in \mathcal {M}_{2} (\mathbb {K}). \text { Alors } \det A = a d - b c.
$$

-Démonstration page 887.

Principe de démonstration. Vérifier que la fonction $\left(\begin{array}{cc}a & c \\ b & d\end{array}\right) \mapsto ad - bc$ satisfait les hypothèses du théorème 1 de la page précédente.

$\sqrt{\mathbf{Ex.}}$ 7. Pour $A = \left( \begin{array}{ll}1 & 2\\ 3 & 4 \end{array} \right)$, $\det (A) = 1\times 4 - 2\times 3 = -2$.

<!-- p. 4 -->
Proposition 3

Soit $A\in \mathcal{M}_3(\mathbb{IK})$. Alors :

$$
\begin{array}{r l} \det A = & a_{1, 1} a_{2, 2} a_{3, 3} + a_{2, 1} a_{3, 2} a_{1, 3} + a_{3, 1} a_{1, 2} a_{2, 3} \\ & -a_{3, 1} a_{2, 2} a_{1, 3} - a_{1, 1} a_{3, 2} a_{2, 3} - a_{2, 1} a_{1, 2} a_{3, 3}. \end{array}
$$

-Démonstration page 887-

Principe de démonstration. Vérifier que la fonction :

$$
\begin{array}{r l} {A \mapsto} & {a_{1, 1} a_{2, 2} a_{3, 3} + a_{2, 1} a_{3, 2} a_{1, 3} + a_{3, 1} a_{1, 2} a_{2, 3}} \\ & {-a_{3, 1} a_{2, 2} a_{1, 3} - a_{1, 1} a_{3, 2} a_{2, 3} - a_{2, 1} a_{1, 2} a_{3, 3}} \end{array}
$$

satisfait les hypothèses du théorème 1 de la page 877.

Exo 25.2

Cette formule peut se retrouver à l'aide de la règle dite de Sarrus; on recopie les deux premières lignes de la matrice sous la troisième et l'on effectue les produits en diagonale, chacun étant affecté du signe + ou - selon le schéma ci-contre.

### Attention

Cette méthode n'est pas généralisable à des matrices de taille différente de 3.

$$
\begin{array}{cccc} \hline a_{1, 1} & a_{1, 2} & a_{1, 3} & -\\ \hline & \searrow & \searrow & \searrow \\ a_{2, 1} & a_{2, 2} & a_{2, 3} & -\\ \hline & \times & \times & \searrow \\ a_{3, 1} & a_{3, 2} & a_{3, 3} \\ \hline & \times & \times & \searrow \\ a_{1, 1} & a_{1, 2} & a_{1, 3} & + \\ \hline & \searrow & \searrow & \searrow \\ a_{2, 1} & a_{2, 2} & a_{2, 3} & + \\ & & & \searrow \\ & & & + \end{array}
$$

Ex. 8. En utilisant la formule de la proposition 3, on obtient :

$$
\left| \begin{array}{ccc} a_{1, 1} & a_{1, 2} & a_{1, 3} \\ 0 & a_{2, 2} & a_{2, 3} \\ 0 & 0 & a_{3, 3} \end{array} \right| = a_{1, 1} a_{2, 2} a_{3, 3} \qquad \texttt {e t} \qquad \left| \begin{array}{ccc} a_{1, 1} & 0 & 0 \\ a_{2, 1} & a_{2, 2} & 0 \\ a_{3, 1} & a_{3, 2} & a_{3, 3} \end{array} \right| = a_{1, 1} a_{2, 2} a_{3, 3}.
$$

### Interprétation géométrique dans le cas réel

Munissons le plan d'une base orthonormée directe $(\vec{i},\vec{j})$ et considérons deux vecteurs $\vec{u}(x,y)$ et $\vec{v}(x',y')$. Alors, d'après la propriété de calcul du produit mixte dans une base orthonormée directe (cf. page 594), on a :

$$
[ \vec {u}, \vec {v} ] = \left| \begin{array}{l l} x & x^{\prime} \\ y & y^{\prime} \end{array} \right|.
$$

On rappelle que $[\vec{u}, \vec{v}]$ s'interprète géométriquement comme l'aire orientée du parallélogramme construit sur les vecteurs $\vec{u}$ et $\vec{v}$.

Munissons l'espace d'une base orthonormée directe $(\vec{i},\vec{j},\vec{k})$ et considérons trois vecteurs $\vec{u}(x,y,z)$, $\vec{v}(x',y',z')$ et $\vec{w}(x'',y'',z'')$. Alors, d'après la propriété de calcul du produit mixte dans une base orthonormée directe (cf. page 625), on a :

$$
[ \vec {u}, \vec {v}, \vec {w} ] = \left| \begin{array}{ccc} x & x^{\prime} & x^{\prime \prime} \\ y & y^{\prime} & y^{\prime \prime} \\ z & z^{\prime} & z^{\prime \prime} \end{array} \right|.
$$

On rappelle que $\left|\left[\vec{u},\vec{v},\vec{w}\right]\right|$ s'interprète géométriquement comme le volume du parallélépipède construit sur les vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$.

<!-- p. 5 -->
### 3 Propriétés du déterminant Déterminant et produit

**Proposition 4**

Soit $A$ une matrice de $\mathcal{M}_n(\mathbb{K})$ et $\lambda$ un scalaire. Alors $\det(\lambda A) = \lambda^n \det(A)$.

## L2 p. 11, lignes 578-646
-Démonstration page 890.

Principe de démonstration. Un endomorphisme $f$ de $E$ est bijectif si, et seulement si, sa matrice dans n'importe quelle base de $E$ est inversible.

<!-- p. 12 -->
## Démonstrations

Proposition 2 Posons $f: \left( \begin{array}{cc}a & c\\ b & d \end{array} \right) \mapsto ad - bc$.

- Soit $A = \left( \begin{array}{cc} a & c \\ b & d \end{array} \right)$ et $A' = \left( \begin{array}{cc} a' & c \\ b' & d \end{array} \right)$. Soit $(\lambda, \mu) \in \mathbb{K}^2$. Alors on $a$ :

$$
\begin{array}{c} f (\lambda A + \mu A^{\prime}) = (\lambda a + \mu a^{\prime}) d - (\lambda b + \mu b^{\prime}) c \\ = \lambda (a d - b c) + \mu (a^{\prime} d - b^{\prime} c) = \lambda f (A) + \mu f (A^{\prime}). \end{array}
$$

Cela montre que l'application f est linéaire par rapport à la première colonne de sa variable. On montre de même la linéarité par rapport à la seconde colonne.

- Soit $A = \left( \begin{array}{ll} a & c \\ b & d \end{array} \right)$ et $A' = \left( \begin{array}{ll} c & a \\ d & b \end{array} \right)$. Alors on $a$ :

$$
f (A^{\prime}) = c b - d a = - (a d - b c) = -f (A),
$$

ce qui montre que l'application f est antisymétrique par rapport aux colonnes de sa variable.

- Enfin, on a $f(I_2) = 1 \times 1 - 0 \times 0 = 1$.

D'après le théorème 1 de la page 877, pour tout $A \in \mathcal{M}_{2}(\mathbb{K})$, on a $f(A) = \det A$.

Proposition 3 Posons $f: A \mapsto \begin{array}{r}a_{1,1} a_{2,2} a_{3,3} + a_{2,1} a_{3,2} a_{1,3} + a_{3,1} a_{1,2} a_{2,3}\\ -a_{3,1} a_{2,2} a_{1,3} - a_{1,1} a_{3,2} a_{2,3} - a_{2,1} a_{1,2} a_{3,3}. \end{array}$

$$
A \in \mathcal {M}_{3} (\mathbb {K})
$$

$$
A^{\prime} \in \mathcal {M}_{3} (\mathbb {K})
$$

• Soit $A\in\mathcal{M}_3(\mathbb{K})$ et $A'\in\mathcal{M}_3(\mathbb{K})$ obtenue en remplaçant la première colonne de $A$ par la

colonne $\left(\begin{array}{l}a_{1,1}^{\prime}\\ a_{2,1}^{\prime}\\ a_{3,1}^{\prime}\end{array}\right)$. Soit $(\lambda,\mu)\in\mathbb{K}^{2}$. Alors on a :

$$
\begin{array}{l} f (\lambda A + \mu A^{\prime}) \\ = \quad (\lambda a_{1, 1} + \mu a_{1, 1}^{\prime}) a_{2, 2} a_{3, 3} + (\lambda a_{2, 1} + \mu a_{2, 1}^{\prime}) a_{3, 2} a_{1, 3} + (\lambda a_{3, 1} + \mu a_{3, 1}^{\prime}) a_{1, 2} a_{2, 3} \\ \quad - (\lambda a_{3, 1} + \mu a_{3, 1}^{\prime}) a_{2, 2} a_{1, 3} - (\lambda a_{1, 1} + \mu a_{1, 1}^{\prime}) a_{3, 2} a_{2, 3} - (\lambda a_{2, 1} + \mu a_{2, 1}^{\prime}) a_{1, 2} a_{3, 3}. \\ = \lambda f (A) + \mu f (A^{\prime}). \end{array}
$$

Cela montre que l'application f est linéaire par rapport à la première colonne de sa variable. On montre de même la linéarité par rapport aux deux autres colonnes.

- Soit $A \in \mathcal{M}_{3}(\mathbb{I}\mathsf{K})$ et $A' \in \mathcal{M}_{3}(\mathbb{I}\mathsf{K})$ obtenue en échangeant les deux premières colonnes de la matrice $A$. Alors on a :

$$
\begin{array}{r l} f (A^{\prime}) = & a_{1, 2} a_{2, 1} a_{3, 3} + a_{2, 2} a_{3, 1} a_{1, 3} + a_{3, 2} a_{1, 1} a_{2, 3} \\ & -a_{3, 2} a_{2, 1} a_{1, 3} - a_{1, 2} a_{3, 1} a_{2, 3} - a_{2, 2} a_{1, 1} a_{3, 3} \\ = & -f (A), \end{array}
$$

ce qui montre que l'application f est antisymétrique par rapport aux deux premières colonnes de sa variable. On démontre de même que f est antisymétrique par rapport aux colonnes de sa variable.

- Enfin, on a directement $f(I_3) = 1$.

D'après le théorème 1 de la page 877, pour tout $A \in \mathcal{M}_{3}(\mathbb{K})$, on a $f(A) = \det A$.

<!-- p. 13 -->
Proposition 5 On commence par établir le lemme qui suit.

**Lemme**

Soit $\varphi : \mathcal{M}_n(\mathbb{K}) \to \mathbb{K}$ linéaire et antisymétrique par rapport aux colonnes. Alors :

## L3 p. 3, lignes 43-132
<table><tr><td>CONTENUS</td><td>CAPACITES &amp; COMMENTAIRES</td></tr><tr><td colspan="2">a) Déterminant d&#x27;une matrice carrée</td></tr><tr><td>Il existe une unique application det :  $\mathcal{M}_{n}(K) \to K$  vérifiant les trois propriétés suivantes:i. det est linéaire par rapport à chacune des colonnes de sa variable ;ii. det est antisymétrique par rapport aux colonnes de sa variable ;iii.  $\det(I_{n}) = 1$ .</td><td>La démonstration de ce théorème pour  $n \geq 4$  et la notion générale de forme multilinéaire sont hors programme.Pour  $n \in \{2, 3\}$ , on fait le lien avec le produit mixte de deux ou trois vecteurs.</td></tr><tr><td colspan="2">b) Propriétés du déterminant</td></tr><tr><td>Le déterminant d&#x27;une matrice ayant deux colonnes égales est nul.Expression de  $\det(\lambda A)$  pour  $\lambda \in K$  et  $A \in \mathcal{M}_{n}(K)$ .Effet sur un déterminant des opérations élémentaires en colonnes.Déterminant d&#x27;une matrice triangulaire.Une matrice carrée est inversible si et seulement si son déterminant est non nul.Déterminant d&#x27;un produit de matrices carrées.Déterminant de l&#x27;inverse.Déterminant de la transposée.Développement par rapport à une colonne ou une ligne du déterminant d&#x27;une matrice.</td><td>Les étudiants doivent savoir calculer un déterminant par opérations élémentaires sur les colonnes.Le déterminant d&#x27;une matrice carrée est nul si et seulement si la famille de ses colonnes est liée.La démonstration est hors programme.La démonstration est hors programme.Le déterminant vérifie les mêmes propriétés vis-à-vis des lignes que des colonnes.La démonstration n&#x27;est pas exigible.La notion de comatrice est hors programme.</td></tr><tr><td colspan="2">c) Déterminant d&#x27;une famille de vecteurs, d&#x27;un endomorphisme</td></tr><tr><td>Déterminant d&#x27;une famille de vecteurs dans une base.Caractérisation des bases.Déterminant d&#x27;un endomorphisme. Caractérisation des automorphismes.</td><td>La formule de changement de base pour un déterminant est hors programme.Traduction sur le déterminant d&#x27;un endomorphisme des propriétés relatives au déterminant d&#x27;une matrice.</td></tr></table>

<!-- p. 4 -->
### 1. Déterminant d'une matrice carrée

### 1. 1. Définition

En fait, il s'agit plutôt d'un théorème. La définition est trop compliquée à donner. Il faudrait définir avant cela des objets mathématiques qui ne sont pas au programme.

### Théorème

Il existe une unique application de $\mathcal{M}_{n}(\boldsymbol{K})$ dans $\boldsymbol{K}$, appelée déterminant, telle que :

(i) le déterminant est linéaire par rapport à chacune des colonnes.

(ii) l'échange de deux colonnes a pour effet de multiplier le déterminant par -1.

(iii) le déterminant de la matrice unité $I_{n}$ vaut 1.

Remarque : (i) On dit aussi que le déterminant est une forme n-linéaire (multilinéaire).

(ii) On dit aussi que le déterminant est antisymétrique.

Notations

Cette application est notée det. Si $A = (a_{i,j})_{1 \leq i, j \leq n}$ est une matrice de $\mathcal{M}_n(\boldsymbol{K})$, alors son déterminant est noté de la façon suivante :

$$
\det (A) = \left| \begin{array}{ccc} a_{1, 1} & \dots & a_{1, n} \\ \vdots & \ddots & \vdots \\ a_{n, 1} & \dots & a_{n, n} \end{array} \right|.
$$

Autrement dit, (i) s'écrit aussi : pour tout couple $(\lambda ; \mu) \in K^{2}$, pour toute matrice $A = (a_{ij}) \in \mathcal{M}_{n}(\mathbf{K})$, et $B = (b_{i,l}) \in \mathcal{M}_{n,1}(\mathbf{K})$, on a la linéarité par rapport à la première ligne : $\begin{vmatrix}\lambda a_{1,1} + \mu b_{1,1} & a_{1,2} & \cdots & a_{1,n}\\ \vdots & \vdots & & \vdots \\ \lambda a_{n,1} + \mu b_{n,1} & a_{n,2} & \cdots & a_{n,n}\end{vmatrix} = \lambda\begin{vmatrix}a_{1,1} & a_{1,2} & \cdots & a_{1,n}\\ \vdots & \vdots & & \vdots \\ a_{n,1} & a_{n,2} & \cdots & a_{n,n}\end{vmatrix} + \mu\begin{vmatrix}b_{1,1} & a_{1,2} & \cdots & a_{1,n}\\ \vdots & \vdots & & \vdots \\ b_{n,1} & a_{n,2} & \cdots & a_{n,n}\end{vmatrix}.$

Je trouve qu'on comprend mieux en notant les colonnes des matrices. Par exemple $A = (C_{1} \quad C_{2} \quad \ldots \quad C_{n})$. On peut alors écrire: $\det(\lambda C_{1} + \mu C_{1}' \quad C_{2} \ldots C_{n}) = \lambda .\det(C_{1} \quad C_{2} \ldots C_{n}) + \mu .\det(C_{1}' \quad C_{2} \ldots C_{n})$.

En généralisant la linéarité à la colonne i, cela donne :

$$
\det \left(C_{1} \dots C_{i - 1} \lambda C_{i} + \mu C_{i}, C_{i + 1} \dots C_{n}\right) = \lambda . \det \left(C_{1} \dots C_{i - 1} C_{i} C_{i + 1} \dots C_{n}\right) + \mu . \det \left(C_{1} \dots C_{i - 1} C_{i}, C_{i + 1} \dots C_{n}\right).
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

Si $A \in \mathrm{de} \mathcal{M}_{3}(\boldsymbol{K})$, alors $|\det(A)|$ correspond au volume du parallélépipède construit sur les vecteurs représentés par les colonnes de $A$.

Exemple 1.1.4.: Calculer le déterminant des matrices suivantes: $A = \begin{pmatrix} 2 & 3 \\ 4 & 5 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 1 & -1 \\ 0 & 1 & 1 \\ 1 & 0 & 0 \end{pmatrix}$.

### 1. 2. Propriétés du déterminant

### Propriété

Le déterminant d'une matrice diagonale est égal au produit des coefficients de la diagonale.

Autrement dit, si $A = \mathrm{diag}(\lambda_1; \ldots; \lambda_n) \in \mathcal{M}_n(\mathbf{K})$, alors $\det(A) = \prod_{i=1}^{n} \lambda_i$.

<!-- p. 5 -->
Démonstration

$$
\text { Soit } A = \operatorname{diag} (\lambda_{1}; \dots ; \lambda_{n}) \in \mathcal {M}_{n} (\boldsymbol {K}).
$$

Principe : On utilise la linéarité successivement sur chacune des colonnes jusqu'à obtenir $\lambda_{1} \times \ldots \times \lambda_{n} \det(I_{n})$. Raisonnement par pointillés.

$$
\begin{array}{l} \dots \\ \det (A) = \left| \begin{array}{ccc} \lambda_{1} & 0 & 0 \\ 0 & \lambda_{2} & 0 \\ 0 & 0 & \lambda_{n} \end{array} \right| = \lambda_{1} \left| \begin{array}{ccc} 1 & 0 & 0 \\ 0 & \lambda_{2} & 0 \\ 0 & 0 & \lambda_{n} \end{array} \right| = \lambda_{1} \lambda_{2} \left| \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & \lambda_{n} \end{array} \right| = \dots = \lambda_{1} \lambda_{n} | I_{n} | = \lambda_{1} \dots \lambda_{n} \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \\ \dots \end{array}
$$

Propriété

Le déterminant d'une matrice ayant deux colonnes égales est nul.

Démonstration

## L3 p. 5, lignes 140-156
On intervertit les deux colonnes i et j, on obtient une matrice B=A.

$$
\text { Or } \det (B) = -\det (A) \text { donc } \det (A) = -\det (A) \text { donc } \det (A) = 0
$$

Remarque : On dit que le déterminant est alterné.

Conséquence

Le déterminant d'une matrice est nul si une colonne est une combinaison linéaire d'autres.

Démonstration

$$

## L3 p. 8, lignes 384-400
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

## L3 p. 11, lignes 539-583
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

## L4 p. 1, lignes 3-227
Vidéo ■ partie 1. Déterminant en dimension 2 et 3
Vidéo ■ partie 2. Définition du déterminant
Vidéo ■ partie 3. Propriétés du déterminant
Vidéo ■ partie 4. Calculs de déterminants
Vidéo ■ partie 5. Applications des déterminants
Fiche d'exercices ◆ Calculs de déterminants
```

Le déterminant est un nombre que l'on associe à n vecteurs $(\nu_{1},\ldots,\nu_{n})$ de $R^{n}$. Il correspond au volume du parallélépipède engendré par ces n vecteurs. On peut aussi définir le déterminant d'une matrice A. Le déterminant permet de savoir si une matrice est inversible ou pas, et de façon plus générale, joue un rôle important dans le calcul matriciel et la résolution de systèmes linéaires.

Dans tout ce qui suit, nous considérons des matrices à coefficients dans un corps commutatif K, les principaux exemples étant K = R ou K = C. Nous commençons par donner l'expression du déterminant d'une matrice en petites dimensions.

### 1. Déterminant en dimension 2 et 3

### 1.1. Matrice 2 × 2

En dimension 2, le déterminant est très simple à calculer :

$$
\det \left( \begin{array}{cc} a & b \\ c & d \end{array} \right) = a d - b c.
$$

C'est donc le produit des éléments sur la diagonale principale (en bleu) moins le produit des éléments sur l'autre diagonale (en orange).

![Figure](figures/determinants-5-p1-1.jpg)

### 1.2. Matrice 3 × 3

Soit $A \in M_3(\mathbb{K})$ une matrice $3 \times 3$ :

$$
A = \left( \begin{array}{ccc} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{array} \right).
$$

Voici la formule pour le déterminant :

$$
\det A = a_{11} a_{22} a_{33} + a_{12} a_{23} a_{31} + a_{13} a_{21} a_{32} - a_{31} a_{22} a_{13} - a_{32} a_{23} a_{11} - a_{33} a_{21} a_{12}.
$$

<!-- p. 2 -->
Il existe un moyen facile de retenir cette formule, c'est la règle de Sarrus : on recopie les deux premières colonnes à droite de la matrice (colonnes grisées), puis on additionne les produits de trois termes en les regroupant selon la direction de la diagonale descendante (à gauche), et on soustrait ensuite les produits de trois termes regroupés selon la direction de la diagonale montante (à droite).

![Figure](figures/determinants-5-p2-1.jpg)

![Figure](figures/determinants-5-p2-2.jpg)

Exemple 1.

Calculons le déterminant de la matrice $A = \begin{pmatrix} 2 & 1 & 0 \\ 1 & -1 & 3 \\ 3 & 2 & 1 \end{pmatrix}$.

Par la règle de Sarrus :

$$
\begin{array}{c} \det A = 2 \times (-1) \times 1 + 1 \times 3 \times 3 + 0 \times 1 \times 2 \\ -3 \times (-1) \times 0 - 2 \times 3 \times 2 - 1 \times 1 \times 1 = -6. \end{array}
$$

![Figure](figures/determinants-5-p2-3.jpg)

Attention : cette méthode ne s'applique pas pour les matrices de taille supérieure à 3. Nous verrons d'autres méthodes qui s'appliquent aux matrices carrées de toute taille et donc aussi aux matrices $3 \times 3$.

### 1.3. Interprétation géométrique du déterminant

On va voir qu'en dimension 2, les déterminants correspondent à des aires et en dimension 3 à des volumes. Donnons nous deux vecteurs $\nu_{1} = \binom{a}{c}$ et $\nu_{2} = \binom{b}{d}$ du plan $\mathbb{R}^2$. Ces deux vecteurs $\nu_{1}, \nu_{2}$ déterminent un parallélogramme.

![Figure](figures/determinants-5-p2-4.jpg)

### Proposition 1.

L'aire du parallélogramme est donnée par la valeur absolue du déterminant :

$$
\mathscr {A} = \Big | \det (v_{1}, v_{2}) \Big | = \Big | \det \left( \begin{array}{cc} a & b \\ c & d \end{array} \right) \Big |.
$$

De manière similaire, trois vecteurs de l'espace $R^{3}$ :

$$
v_{1} = \left( \begin{array}{c} a_{11} \\ a_{21} \\ a_{31} \end{array} \right) \qquad v_{2} = \left( \begin{array}{c} a_{12} \\ a_{22} \\ a_{32} \end{array} \right) \qquad v_{3} = \left( \begin{array}{c} a_{13} \\ a_{23} \\ a_{33} \end{array} \right)
$$

définissent un parallélépipède.

<!-- p. 3 -->
![Figure](figures/determinants-5-p3-1.jpg)

À partir de ces trois vecteurs on définit, en juxtaposant les colonnes, une matrice et un déterminant :

$$
\det (\nu_{1}, \nu_{2}, \nu_{3}) = \det \left( \begin{array}{ccc} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{array} \right).
$$

Proposition 2.

Le volume du parallélépipède est donné par la valeur absolue du déterminant :

$$
\mathcal {V} = \Big | \det (v_{1}, v_{2}, v_{3}) \Big |.
$$

On prendra comme unité d'aire dans $\mathbb{R}^2$ l'aire du carré unité dont les côtés sont les vecteurs de la base canonique $\left(\binom{1}{0},\binom{0}{1}\right)$, et comme unité de volume dans $\mathbb{R}^3$, le volume du cube unité.

Démonstration. Traitons le cas de la dimension 2. Le résultat est vrai si $v_1 = \begin{pmatrix} a \\ 0 \end{pmatrix}$ et $v_2 = \begin{pmatrix} 0 \\ d \end{pmatrix}$. En effet, dans ce cas on a affaire à un rectangle de côtés $|a|$ et $|d|$, donc d'aire $|ad|$, alors que le déterminant de la matrice $\begin{pmatrix} a & 0 \\ 0 & d \end{pmatrix}$ vaut $ad$.

![Figure](figures/determinants-5-p3-2.jpg)

Si les vecteurs $v_{1}$ et $v_{2}$ sont colinéaires alors le parallélogramme est aplati, donc d'aire nulle ; on calcule facilement que lorsque deux vecteurs sont colinéaires, leur déterminant est nul.

Dans la suite on suppose que les vecteurs ne sont pas colinéaires. Notons $v_{1} = \binom{a}{c}$ et $v_{2} = \binom{b}{d}$. Si $a \neq 0$, alors $v_{2}' = v_{2} - \frac{b}{a} v_{1}$ est un vecteur vertical: $v_{2}' = \binom{0}{d - \frac{b}{a} c}$.

L'opération de remplacer $v_{2}$ par $v_{2}^{\prime}$ ne change pas l'aire du parallélogramme (c'est comme si on avait coupé le triangle vert et on l'avait collé à la place le triangle bleu).

![Figure](figures/determinants-5-p3-3.jpg)

Cette opération ne change pas non plus le déterminant car on a toujours :

$$
\det (\nu_{1}, \nu_{2}^{\prime}) = \det \left( \begin{array}{cc} a & 0 \\ b & d - \frac {b}{a} c \end{array} \right) = a d - b c = \det (\nu_{1}, \nu_{2}).
$$

On pose alors $v_{1}^{\prime} = \binom{a}{0}$ : c'est un vecteur horizontal. Encore une fois l'opération de remplacer $v_{1}$ par $v_{1}^{\prime}$ ne change ni l'aire des parallélogrammes ni le déterminant car

$$
\det (v_{1}^{\prime}, v_{2}^{\prime}) = \det \left( \begin{array}{cc} a & 0 \\ 0 & d - \frac {b}{a} c \end{array} \right) = a d - b c = \det (v_{1}, v_{2}).
$$

<!-- p. 4 -->
![Figure](figures/determinants-5-p4-1.jpg)

On s'est donc ramené au premier cas d'un rectangle aux côtés parallèles aux axes, pour lequel le résultat est déjà acquis.

Le cas tridimensionnel se traite de façon analogue.

Mini-exercices.

1. Pour $A = \begin{pmatrix} 1 & 2 \\ 5 & 3 \end{pmatrix}$ et $B = \begin{pmatrix} -7 & 8 \\ -9 & 5 \end{pmatrix}$ calculer les déterminants de $A, B, A \times B, A + B, A^{-1}, \lambda A, A^T$.

2. Mêmes questions pour $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ et $B = \begin{pmatrix} a' & 0 \\ c' & d' \end{pmatrix}$.

3. Mêmes questions pour $A = \begin{pmatrix} 2 & 0 & 1 \\ 2 & -1 & 2 \\ 3 & 1 & 0 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 2 & 2 \\ 0 & 0 & 3 \end{pmatrix}$.

4. Calculer l'aire du parallélogramme défini par les vecteurs $\binom{7}{3}$ et $\binom{1}{4}$.

5. Calculer le volume du parallélépipède défini par les vecteurs $\begin{pmatrix}2\\1\end{pmatrix},\begin{pmatrix}1\\1\\4\end{pmatrix},\begin{pmatrix}1\\3\\1\end{pmatrix}$.

### 2. Définition du déterminant

Cette partie est consacrée à la définition du déterminant. La définition du déterminant est assez abstraite et il faudra attendre encore un peu pour pouvoir vraiment calculer des déterminants.

### 2.1. Définition et premières propriétés

Nous allons caractériser le déterminant comme une application, qui à une matrice carrée associe un scalaire :

$$
\det: M_{n} (\mathbb {K}) \longrightarrow \mathbb {K}
$$

Théorème 1 (Existence et d'unicité du déterminant).

Il existe une unique application de $M_{n}(\mathbb{K})$ dans K, appelée déterminant, telle que

(i) le déterminant est linéaire par rapport à chaque vecteur colonne, les autres étant fixés ;

(ii) si une matrice A a deux colonnes identiques, alors son déterminant est nul ;

(iii) le déterminant de la matrice identité $I_{n}$ vaut 1.

Une preuve de l'existence du déterminant sera donnée plus bas en section 2.4.

On note le déterminant d'une matrice $A = (a_{ij})$ par :

$$
\det A \qquad \text {ou} \qquad \left| \begin{array}{cccc} a_{11} & a_{12} & \dots & a_{1 n} \\ a_{21} & a_{22} & \dots & a_{2 n} \\ \vdots & \vdots & & \vdots \\ a_{n 1} & a_{n 2} & \dots & a_{n n} \end{array} \right|.
$$

Si on note $C_i$ la $i$ -ème colonne de $A$, alors

$$
\det A = \left| \begin{array}{cccc} C_{1} & C_{2} & \dots & C_{n} \end{array} \right| = \det (C_{1}, C_{2}, \ldots , C_{n}).
$$

<!-- p. 5 -->
Avec cette notation, la propriété (i) de linéarité par rapport à la colonne j s'écrit : pour tout $\lambda, \mu \in \mathbb{K}$, $\det(C_1, \ldots, \lambda C_j + \mu C_j', \ldots, C_n) = \lambda \det(C_1, \ldots, C_j, \ldots, C_n) + \mu \det(C_1, \ldots, C_j', \ldots, C_n)$, soit

$$
\begin{array}{c} \left| \begin{array}{ccccc} a_{11} & \dots & \lambda a_{1 j} + \mu a_{1 j}^{\prime} & \dots & a_{1 n} \\ \vdots & & \vdots & & \vdots \\ a_{i 1} & \dots & \lambda a_{i j} + \mu a_{i j}^{\prime} & \dots & a_{i n} \\ \vdots & & \vdots & & \vdots \\ a_{n 1} & \dots & \lambda a_{n j} + \mu a_{n j}^{\prime} & \dots & a_{n n} \end{array} \right| \\ = \lambda \left| \begin{array}{ccccc} a_{11} & \dots & a_{1 j} & \dots & a_{1 n} \\ \vdots & & \vdots & & \vdots \\ a_{i 1} & \dots & a_{i j} & \dots & a_{i n} \\ \vdots & & \vdots & & \vdots \\ a_{n 1} & \dots & a_{n j} & \dots & a_{n n} \end{array} \right| + \mu \left| \begin{array}{ccccc} a_{11} & \dots & a_{1 j}^{\prime} & \dots & a_{1 n} \\ \vdots & & \vdots & & \vdots \\ a_{i 1} & \dots & a_{i j}^{\prime} & \dots & a_{i n} \\ \vdots & & \vdots & & \vdots \\ a_{n 1} & \dots & a_{n j}^{\prime} & \dots & a_{n n} \end{array} \right|. \end{array}
$$

Exemple 2.

$$
\left| \begin{array}{ccc} 6 & 5 & 4 \\ 7 & -10 & -3 \\ 12 & 25 & -1 \end{array} \right| = 5 \times \left| \begin{array}{ccc} 6 & 1 & 4 \\ 7 & -2 & -3 \\ 12 & 5 & -1 \end{array} \right|
$$

Car la seconde colonne est un multiple de 5.

$$
\left| \begin{array}{ccc} 3 & 2 & 4 - 3 \\ 7 & -5 & 3 - 2 \\ 9 & 2 & 1 0 - 4 \end{array} \right| = \left| \begin{array}{ccc} 3 & 2 & 4 \\ 7 & -5 & 3 \\ 9 & 2 & 10 \end{array} \right| - \left| \begin{array}{ccc} 3 & 2 & 3 \\ 7 & -5 & 2 \\ 9 & 2 & 4 \end{array} \right|
$$

Par linéarité sur la troisième colonne.

Remarque.

- Une application de $M_{n}(\mathbb{K})$ dans $\mathbb{K}$ qui satisfait la propriété (i) est appelée forme multilinéaire.

- Si elle satisfait (ii), on dit qu'elle est alternée.

Le déterminant est donc la seule forme multilinéaire alternée qui prend comme valeur 1 sur la matrice $I_{n}$. Les autres formes multilinéaires alternées sont les multiples scalaires du déterminant. On verra plus loin comment on peut calculer en pratique les déterminants.

### 2.2. Premières propriétés

Nous connaissons déjà le déterminant de deux matrices :

- le déterminant de la matrice nulle $0_{n}$ vaut 0 (par la propriété (ii)),

- le déterminant de la matrice identité $I_{n}$ vaut 1 (par la propriété (iii)).

Donnons maintenant quelques propriétés importantes du déterminant : comment se comporte le déterminant face aux opérations élémentaires sur les colonnes ?

Proposition 3.

Soit $A \in M_n(\mathbb{K})$ une matrice ayant les colonnes $C_1, C_2, \ldots, C_n$. On note $A'$ la matrice obtenue par une des opérations élémentaires sur les colonnes, qui sont :

1. $C_{i} \leftarrow \lambda C_{i}$ avec $\lambda \neq 0 : A'$ est obtenue en multipliant une colonne de A par un scalaire non nul. Alors det $A' = \lambda \det A$.

## L4 p. 5, lignes 230-266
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

## L4 p. 6, lignes 272-292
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

## L4 p. 7, lignes 315-417
$$

d'où le résultat, car det $I_{n}=1$, par (iii).

### 2.4. Démonstration de l'existence du déterminant

La démonstration du théorème d'existence du déterminant, exposée ci-dessous, est ardue et pourra être gardée pour une seconde lecture. Par ailleurs, l'unicité du déterminant, plus difficile, est admise.

Pour démontrer l'existence d'une application satisfaisant aux conditions (i), (ii), (iii) du théorème-définition 1, on donne une formule qui, de plus, nous offre une autre méthode de calcul pratique du déterminant d'une matrice, et on vérifie que les propriétés caractéristiques des déterminants sont satisfaites. On retrouvera cette formule, dite de développement par rapport à une ligne, en section 4.2.

Notation. Soit $A \in M_n(\mathbb{K})$ une matrice carrée de taille $n \times n$. Il est évident que si l'on supprime une ligne et une colonne dans $A$, la matrice obtenue a $n - 1$ lignes et $n - 1$ colonnes. On note $A_{i,j}$ ou $A_{ij}$ la matrice obtenue en supprimant la $i$ -ème ligne et la $j$ -ème colonne de $A$. Le théorème d'existence peut s'énoncer de la façon suivante :

Théorème 2 (Existence du déterminant).

Les formules suivantes définissent par récurrence, pour $n \geqslant 1$, une application de $M_{n}(\mathbb{K})$ dans $\mathbb{K}$ qui satisfait aux propriétés (i), (ii), (iii) caractérisant le déterminant :

- Déterminant d'une matrice $1 \times 1$. Si $a \in \mathbb{K}$ et $A = (a)$, $\det A = a$.

<!-- p. 8 -->
- Formule de récurrence. Si $A = (a_{i,j})$ est une matrice carrée de taille $n \times n$, alors pour tout i fixé

$$
\det A = (-1)^{i + 1} a_{i, 1} \det A_{i, 1} + (-1)^{i + 2} a_{i, 2} \det A_{i, 2} + \dots + (-1)^{i + n} a_{i, n} \det A_{i, n}.
$$

Démonstration. La preuve se fait par récurrence sur l'ordre des matrices.

Initialisation. Dans le cas n = 1, il est évident que toutes les propriétés souhaitées sont satisfaites.

Hérédité. Supposons maintenant que l'application det : $M_{n-1}(\mathbb{K}) \to \mathbb{K}$ soit définie et satisfasse les propriétés (i), (ii) et (iii). Pour faciliter l'exposition, la preuve va être faite pour i = n. Soit $A = (a_{i,j})$ notée aussi $A = (C_1 \cdots C_n)$ où $C_j = \begin{pmatrix} a_{1,j} \\ \vdots \\ a_{n,j} \end{pmatrix}$ est la j-ème colonne de A. On notera aussi $\bar{C}_j = \begin{pmatrix} a_{1,j} \\ \vdots \\ a_{n-1,j} \end{pmatrix}$ la colonne à $(n-1)$ éléments, égale à $C_j$ privée de son dernier coefficient.

- Propriété (i).

Il s'agit de vérifier que l'application

$$
A \mapsto \det A = (-1)^{n + 1} a_{n, 1} \det A_{n, 1} + (-1)^{n + 2} a_{n, 2} \det A_{n, 2} + \dots + (-1)^{n + n} a_{n, n} \det A_{n, n}
$$

est linéaire par rapport à chaque colonne. Nous allons le prouver pour la dernière colonne, c'est-à-dire que :

$$
\det \left(C_{1}, \dots , C_{n - 1}, \lambda C_{n}^{\prime} + \mu C_{n}^{\prime \prime}\right) = \lambda \det \left(C_{1}, \dots , C_{n - 1}, C_{n}^{\prime}\right) + \mu \det \left(C_{1}, \dots , C_{n - 1}, C_{n}^{\prime \prime}\right).
$$

Notons $A, A', A''$ les matrices $(C_1 \cdots C_{n-1} \cdots \lambda C_n' + \mu C_n'')$, $(C_1 \cdots C_{n-1} \cdots C_n')$ et $(C_1 \cdots C_{n-1} \cdots C_n'')$, et $A_{n,j}$, $A'_{n,j}$, $A''_{n,j}$ les sous-matrices extraites en enlevant $n$ -ème ligne et la $j$ -ème colonne. En comparant les différentes matrices, on constate que $a'_{n,j} = a''_{n,j} = a_{n,j}$ si $j < n$ tandis que $a_{n,n} = \lambda a'_{n,n} + \mu a''_{n,n}$. Similairement, $A'_{n,n} = A''_{n,n} = A_{n,n} = (\bar{C}_1 \cdots \bar{C}_{n-1})$ puisque la $n$ -ème colonne est enlevée. Par contre, pour $j < n$, $A_{n,j}$, $A'_{n,j}$, $A''_{n,j}$ ont leurs $(n-2)$ premières colonnes identiques, et diffèrent par la dernière. Comme ce sont des déterminants de taille $n-1$, on peut utiliser l'hypothèse de récurrence :

$$
\begin{array}{r c l} \det A_{n, j} & = & \det (\bar {C}_{1}, \ldots , \bar {C}_{j - 1}, \bar {C}_{j + 1}, \ldots , \bar {C}_{n - 1}, \lambda \bar {C}_{n}^{\prime} + \mu \bar {C}_{n}^{\prime \prime}) \\ & = & \lambda \det (\bar {C}_{1}, \ldots , \bar {C}_{j - 1}, \bar {C}_{j + 1}, \ldots , \bar {C}_{n - 1}, \bar {C}_{n}^{\prime}) \\ & & + \mu \det (\bar {C}_{1}, \ldots , \bar {C}_{j - 1}, \bar {C}_{j + 1}, \ldots , \bar {C}_{n - 1}, \bar {C}_{n}^{\prime \prime}) \\ & = & \lambda \det A_{n, j}^{\prime} + \mu \det A_{n, j}^{\prime \prime} \end{array}
$$

Finalement, en mettant de côté dans la somme le n-ème terme :

$$
\begin{array}{r c l} \det A & = & (-1)^{n + 1} a_{n, 1} \det A_{n, 1} + (-1)^{n + 2} a_{n, 2} \det A_{1, 2} + \dots + (-1)^{n + n} a_{n, n} \det A_{n, n} \\ & = & \left(\sum_{j = 1}^{n - 1} (-1)^{n + j} a_{n, j} \det A_{n, j}\right) + (-1)^{2 n} a_{n, n} \det A_{n, n} \\ & = & \left(\sum_{j = 1}^{n - 1} (-1)^{n + j} a_{n, j} (\lambda \det A_{n, j}^{\prime} + \mu \det A_{n, j}^{\prime \prime})\right) + (-1)^{2 n} (\lambda a_{n, n}^{\prime} + \mu a_{n, n}^{\prime \prime}) \det A_{n, n} \\ & = & \lambda \sum_{j = 1}^{n} (-1)^{n + j} a_{n, j}^{\prime} \det A_{n, j}^{\prime} + \mu \sum_{j = 1}^{n} (-1)^{n + j} a_{n, j}^{\prime \prime} \det A_{n, j}^{\prime \prime} \\ & = & \lambda \det A^{\prime} + \mu \det A^{\prime \prime} \end{array}
$$

La démonstration est similaire pour les autres colonnes (on peut aussi utiliser la propriété (ii) ci-dessous).

• **Propriété (ii).**

Supposons que $C_r = C_s$ pour $r < s$. Si $k$ est différent de $r$ et de $s$, la matrice $A_{n,k}$ possède encore deux colonnes identiques $\bar{C}_r$ et $\bar{C}_s$. Par hypothèse de récurrence, $\det A_{n,k} = 0$. Par conséquent,

$$
\det A = (-1)^{n + r} \det A_{n, r} + (-1)^{n + s} \det A_{n, s}
$$

Or $A_{n,r}$ et $A_{n,s}$ possèdent toutes les deux les mêmes colonnes : $A_{n,r} = (\bar{C}_{1} \cdots \bar{C}_{r-1} \bar{C}_{r+1} \cdots \bar{C}_{s} \cdots \bar{C}_{n})$ et $A_{n,s} = (\bar{C}_{1} \cdots \bar{C}_{r} \cdots \bar{C}_{s-1} \bar{C}_{s+1} \cdots \bar{C}_{n})$, car $\bar{C}_{r} = \bar{C}_{s}$. Pour passer de $A_{n,s}$ à $A_{n,r}$, il faut faire s - r - 1 échanges de colonnes $\bar{C}_{j} \longleftrightarrow \bar{C}_{j+1}$ successifs, qui par hypothèse de récurrence changent le signe par $(-1)^{s-r-1} : \det A_{n,s} = (-1)^{s-r-1} \det A_{n,r}$. On conclut immédiatement que

$$
\det A = \left((-1)^{n + r} + (-1)^{n + 2 s - r - 1}\right) \det A_{n, r} = 0.
$$

- Propriété (iii). Si l'on considère pour $A$ la matrice identité $I_{n}$, ses coefficients $a_{i,j}$ sont tels que :

$$
i = j \Longrightarrow a_{i, j} = 1
$$

$$
i \neq j \Longrightarrow a_{i, j} = 0.
$$

<!-- p. 9 -->
Donc det $I_{n}=(-1)^{n+n}$ $\det A_{n,n}$. Or, la matrice $A_{n,n}$ obtenue à partir de la matrice identité en supprimant la dernière ligne et la dernière colonne est la matrice identité de taille $(n-1)\times(n-1)$. Par hypothèse de récurrence, on a $\det I_{n-1}=1$. On en déduit $\det I_{n}=1$.

Conclusion. Le principe de récurrence termine la preuve du théorème d'existence du déterminant.

### Remarque.

La définition donnée ci-dessus suppose le choix d'un indice i de ligne (i = n dans la démonstration) et peut paraître arbitraire. Alors se pose naturellement la question : que se passe-t-il si l'on prend une autre valeur de i ? L'unicité du déterminant d'une matrice permet de répondre : quelle que soit la ligne choisie, le résultat est le même.

Mini-exercices.

1. En utilisant la linéarité du déterminant, calculer det $(-I_{n})$.

2. Pour $A \in M_n(\mathbb{K})$, calculer $\det(\lambda A)$ en fonction de $\det A$.

3. Montrer que le déterminant reste invariant par l'opération $C_i \leftarrow C_i + \sum_{\substack{j=1..n \\ j \neq i}} \lambda_j C_j$ (on ajoute à une colonne de $A$ une combinaison linéaire des autres colonnes de $A$ ).

## L5 p. 1, lignes 1-86
<!-- p. 1 -->
## DÉTERMINANTS

Dans ce chapitre, K est un corps quelconque, mais en pratique, nous travaillerons essentiellement avec les corps R et C. La lettre n désigne un entier naturel non nul.

### 1 AIRES ET VOLUMES ORIENTÉS PAR RAPPORT À UNE BASE

Il est difficile de définir proprement les notions d'aire dans le plan et de volume dans l'espace et nous n'y arriverons pas pour des surfaces ou des volumes quelconques, mais nous pouvons le faire dans quelques cas simples. Prenons pour point de départ de nos investigations la donnée d'une « unité d'aire orientée » dans le plan et d'une « unité de volume orienté » dans l'espace.

— Dans le plan, une unité d'aire orientée n'est jamais qu'un parallélogramme orienté, i.e. une base $\mathcal{B} = (e_1, e_2)$ directe.

— Dans l'espace, une unité de volume orienté n'est jamais qu'un parallélépipède orienté, i.e. une base $\mathcal{B} = (e_1, e_2, e_3)$ directe.

![Figure](figures/determinants-6-p1-2.jpg)

À partir de cette brique élémentaire, nous pouvons donner une aire à n'importe quel parallélogramme du plan et un volume à n'importe quel parallélépipède de l'espace. Notons $\det_{\mathcal{B}}(x_{1},x_{2})$ l'aire orientée du parallélogramme engendré par une famille $(x_{1},x_{2})$ de vecteurs du plan et $\det_{\mathcal{B}}(x_{1},x_{2},x_{3})$ le volume orienté du parallélépipède engendré par une famille $(x_{1},x_{2},x_{3})$ de vecteurs de l'espace. L'indice B indique que ces aires/volumes orientés sont calculés par rapport à l'unité

d'aire/volume orienté que $\mathcal{B}$ constitue. En particulier : $\det_{\mathcal{B}}(\mathcal{B}) = 1$.

Quant à l'orientation d'une aire dans le plan, elle signifie simplement qu'on comptera positivement l'aire d'un parallélogramme engendré par une base directe et négativement l'aire d'un parallélogramme engendré par une base indirecte. Même principe pour les volumes orientés. Par exemple, dans le plan : $\det_{\mathcal{B}}(e_{2}, e_{1}) = -\det_{\mathcal{B}}(\mathcal{B}) = -1$ car la base $(e_{2}, e_{1})$ est indirecte.

![Figure](figures/determinants-6-p1-3.jpg)

![Figure](figures/determinants-6-p1-4.jpg)

![Figure](figures/determinants-6-p1-5.jpg)

$$
\begin{array}{r} \det_{\mathcal {B}} \left(2 e_{2}, \frac {3 e_{1}}{2}\right) = 2 \times \frac {3}{2} \det_{\mathcal {B}} (e_{2}, e_{1}) \\ = -3 \det_{\mathcal {B}} (\mathcal {B}) = -3 \end{array}
$$

$$
\det_{\mathcal {B}} (2 u, 2 v, 2 w) = 2^{3} \det_{\mathcal {B}} (u, v, w)
$$

$$
\begin{array}{c} \det_{\mathcal {B}} (u + u^{\prime}, v) \\ = \det_{\mathcal {B}} (u, v) + \det_{\mathcal {B}} (u^{\prime}, v) \end{array}
$$

Ces figures nous permettent de comprendre quelques propriétés des aires et des volumes orientés. Plus précisément :

— Caractérisation des bases :

(u, v) est une base du plan

$$
\Longleftrightarrow \det_{\mathscr {B}} (u, v) \neq 0.
$$

$(u,v,w)$ est une base de l'espace

$$
\Longleftrightarrow \det_{\mathscr {B}} (u, v, w) \neq 0.
$$

En d'autres termes, la colinéarité de deux vecteurs est caractérisée dans le plan par le caractère aplati du parallélogramme qu'ils engendrent. Même principe dans l'espace.

En particulier, $\det_{\mathcal{B}}(u,u)=0$ dans le plan et $\det_{\mathcal{B}}(u,v,w)=0$ dans l'espace dès que deux des trois vecteurs u, v et w sont égaux. On dit que l'application $\det_{\mathcal{B}}$ est alternée.

— Antisymétrie :

Le signe de $\det_{\mathcal{B}}(u,v)$ et $\det_{\mathcal{B}}(u,v,w)$ est changé chaque fois qu'on permute deux vecteurs.

— Multilinéarité :

L'application det $_{B}$ est linéaire par rapport à chacune de ses variables.

$(u,v)$ est une base directe du plan

— Caractérisation de l'orientation :

$$
\Longleftrightarrow \det_{\mathscr {B}} (u, v) > 0.
$$

$(u,v,w)$ est une base directe de l'espace $\iff \det_{\mathcal{B}}(u,v,w) > 0$.

<!-- p. 2 -->
### 2 FORMES MULTILINÉAIRES ALTERNÉES

Prenons maintenant de la hauteur en abandonnant le strict point de vue d'une géométrie du plan et de l'espace. Par quoi les notions d'aire et volume orientés pourraient-elles bien être remplacées en dimension finie quelconque?

Définition (Application multilinéaire) Soient $E_1, \ldots, E_n$ et $F$ des $\mathbb{K}$-espaces vectoriels et $f: E_1 \times \ldots \times E_n \longrightarrow F$ une application. On dit que $f$ est $n$-linéaire si : pour tout $k \in [1, n]$ et pour tout $(x_1, \ldots, x_{k-1}, x_{k+1}, \ldots, x_n) \in E_1 \times \ldots \times E_{k-1} \times E_{k+1} \times \ldots \times E_n$ fixé, l'application $x \longmapsto f(x_1, \ldots, x_{k-1}, x, x_{k+1}, \ldots, x_n)$ est linéaire de $E_k$ dans $F$. On dit que $f$ est bilinéaire si $n = 2$, trilinéaire si $n = 3$, et si $F = \mathbb{K}$, que $f$ est une forme $n$-linéaire.

## L5 p. 5, lignes 259-330
On peut exprimer le résultat de façon plus abstraite en disant que l'ensemble des formes $n$ -linéaires alternées d'un $\mathbb{K}$ -espace vectoriel $E$ de dimension $n$ est une droite vectorielle engendrée par det $_{\mathcal{B}}$ pour toute base $\mathcal{B}$ de $E$.

Démonstration Résultat déjà prouvé :

$$
f (x_{1}, \ldots , x_{n}) = \left(\sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i) i}\right) f (e_{1}, \ldots , e_{n}).
$$

Théorème (Déterminants en dimensions 2 et 3)

(i) Dimension 2: Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension 2 de base $\mathcal{B}$ et $x, y \in E$ de coordonnées respectives $(x_1, x_2)$ et $(y_1, y_2)$ dans $\mathcal{B}$. Alors :

$$
\det_{\mathscr {B}} (x, y) = x_{1} y_{2} - x_{2} y_{1}, \quad \text { quantité que l'on note aussi } \left| \begin{array}{cc} x_{1} & y_{1} \\ x_{2} & y_{2} \end{array} \right|.
$$

(ii) Dimension 3 : Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension 3 de base $\mathcal{B}$ et $x, y, z \in E$ de coordonnées respectives $(x_1, x_2, x_3)$, $(y_1, y_2, y_3)$ et $(z_1, z_2, z_3)$ dans $\mathcal{B}$. Alors :

$$
\det_{\mathcal {B}} (x, y, z) = \underbrace {(x_{1} y_{2} z_{3} + x_{2} y_{3} z_{1} + x_{3} y_{1} z_{2})}_{\llcorner \text {Diagonales descendantes} \gg} - \underbrace {(x_{3} y_{2} z_{1} + x_{2} y_{1} z_{3} + x_{1} y_{3} z_{2})}_{\llcorner \text {Diagonales montantes} \gg}
$$

(règle de Sarrus),

quantité que l'on note aussi $\begin{vmatrix} x_{1} & y_{1} & z_{1} \\ x_{2} & y_{2} & z_{2} \\ x_{3} & y_{3} & z_{3} \end{vmatrix}$.

Démonstration

(i)

$$
\det_{\mathscr {B}} (x, y) = \sum_{\sigma \in S_{2}} \varepsilon (\sigma) x_{\sigma (1)} y_{\sigma (2)}, \quad \text {or} S_{2} = \bigl \{\operatorname{Id}, (1 2) \bigr \}, \text {donc} \det_{\mathscr {B}} (x, y) = \underbrace {x_{1} y_{2}}_{\operatorname{Id}} - \underbrace {x_{2} y_{1}}_{(12)}.\tag{ii}
$$

(ii)

$$
\begin{array}{c} \det_{\mathcal {B}} (x, y, z) = \sum_{\sigma \in S_{3}} \varepsilon (\sigma) x_{\sigma (1)} y_{\sigma (2)} z_{\sigma (3)}, \quad \text {or} S_{3} = \bigl \{\mathrm{Id}, (1 2 3), (1 3 2), (1 3), (1 2), (2 3) \bigr \}, \text {donc}: \\ \det_{\mathcal {B}} (x, y, z) = \underbrace {x_{1} y_{2} z_{3}}_{\text {Id}} + \underbrace {x_{2} y_{3} z_{1}}_{(123)} + \underbrace {x_{3} y_{1} z_{2}}_{(132)} - \underbrace {x_{3} y_{2} z_{1}}_{(13)} - \underbrace {x_{2} y_{1} z_{3}}_{(12)} - \underbrace {x_{1} y_{3} z_{2}}_{(23)}. \end{array}
$$

Nous avons motivé l'introduction des déterminants par les notions d'aire orientée en dimension 2 et de volume orienté en dimension 3. La notion abstraite de déterminant que nous venons d'introduire est-elle a posteriori satisfaisante ? Notons $\mathcal{B}_{2}$ la base canonique de $\mathbb{R}^{2}$. Le petit carré élémentaire que $\mathcal{B}_{2}$ engendre est à nos yeux, dans le monde physique, d'aire orientée 1. Nous nous attendons donc à ce que l'application det $_{\mathcal{B}_{2}}$ soit une mesure de l'aire orientée des parallélogrammes au sens le plus intuitif du terme. Les figures ci-dessous sont particulièrement convaincantes. Rappelons au passage que l'aire d'un parallélogramme peut être calculée comme un produit « base × hauteur ».

<!-- p. 6 -->
![Figure](figures/determinants-6-p6-1.jpg)

$\left| \begin{array}{cc}0 & 2\\ \frac{3}{2} & 0 \end{array} \right| = -3$

![Figure](figures/determinants-6-p6-2.jpg)

$$
\left| \begin{array}{cc} 2 & 0 \\ \frac {1}{2} & 1 \end{array} \right| = 2
$$

![Figure](figures/determinants-6-p6-3.jpg)

$$
\left| \begin{array}{cc} 2 \cos \theta & -2 \sin \theta \\ 2 \sin \theta & 2 \cos \theta \end{array} \right| = 4
$$

![Figure](figures/determinants-6-p6-4.jpg)

$$
\left| \begin{array}{cc} 2 & \frac {1}{2} \\ \frac {1}{2} & 2 \end{array} \right| = \frac {15}{4}
$$

Théorème (Propriétés du déterminant d'une famille de vecteurs dans une base) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$, $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$ et $\mathcal{X}$ une famille de $n$ vecteurs de $E$.

(i) Formule de changement de base : $\det_{\mathcal{B}}(\mathcal{X})=\det_{\mathcal{B}}(\mathcal{B}^{\prime})\det_{\mathcal{B}^{\prime}}(\mathcal{X})$.

(ii) Caractérisation des bases : $\mathcal{X}$ est une base de $E$ si et seulement si $\det_{\mathcal{B}}(\mathcal{X}) \neq 0$.

Le cas échéant :

## L5 p. 7, lignes 365-381
### 5.1 DÉFINITION ET PREMIÈRES PROPRIÉTÉS

Définition (Déterminant d'une matrice carrée) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On appelle déterminant de A le déterminant de la famille de ses colonnes dans la base canonique de $K^{n}$, noté det(A) ou $\begin{vmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nn} \end{vmatrix}$ ou $\begin{vmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nn} \end{vmatrix}_{[n]}$.

Par définition, donc : $\det(A) = \sum_{\sigma \in S_{n}} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i)i}$.

✗ Attention ! Seul le déterminant d'une matrice carrée est ainsi défini.

Exemple En notant $B_{n}$ la base canonique de $K^{n}$ : $\det(I_{n}) = \det_{\mathcal{B}_{n}}(\mathcal{B}_{n}) = 1$.

Théorème (Lien entre le déterminant d'une matrice carrée et celui d'une famille de vecteurs dans une base) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$, $\mathcal{B}$ une base de $E$ et $\mathcal{X}$ une famille de $n$ vecteurs de $E$. Alors $\det_{\mathcal{B}}(\mathcal{X}) = \det(\mathrm{Mat}_{\mathcal{B}}(\mathcal{X}))$.

Démonstration Les colonnes de $\mathrm{Mat}_{\mathcal{B}}(\mathcal{X})$ sont exactement les coordonnées des vecteurs de $\mathcal{X}$ dans $\mathcal{B}$ et les deux déterminants sont définis par la même formule.

Théorème (Premières propriétés du déterminant d'une matrice carrée) Soient $A, B \in \mathcal{M}_n(\mathbb{K})$.

(i) Multilinéarité par rapport aux colonnes : L'application $A \longmapsto \det(A)$ sur $\mathcal{M}_n(\mathbb{K})$ est $n$-linéaire par rapport aux colonnes de $A$.

## L6 p. 1, lignes 7-98
Charles Gustave Jacobi (1830)

Plan de cours

I Définition géométrique du déterminant en dimensions 2 et 3 ..... 1

II Généralisation de la notion de déterminant 2

Les déterminants ayant été étudiés en première année, nous nous contenterons ici de rappeler les définitions et propriétés essentielles sans nous étendre sur la démonstration de certains résultats. Ce chapitre a une visée pratique, un de ses objectifs étant d'apprendre à calculer des déterminants – sans excès de technicité – à l'aide d'opérations élémentaires ou au moyen de développements par rapport à une ligne ou une colonne.

### I | Définition géométrique du déterminant en dimensions 2 et 3

### A – Déterminant dans le plan

Le plan euclidien est supposé muni d'une base orthonormée directe notée $(\vec{i},\vec{j})$. On rappelle que le déterminant de deux vecteurs $\vec{u}$ et $\vec{v}$ est défini par :

$\operatorname{det}(\vec{u}, \vec{v}) = ||\vec{u}|| \times ||\vec{v}|| \times \sin((\vec{u}, \vec{v})) \text{ si } \vec{u} \text{ et } \vec{v} \text{ sont non nuls, } \operatorname{det}(\vec{u}, \vec{v}) = 0 \text{ sinon.}$

![Figure](figures/determinants-7-p1-1.jpg)

det( $\vec{u}$, $\vec{v}$ ) n'est rien d'autre que l'aire algébrique du parallélogramme engendré par $\vec{u}$ et $\vec{v}$. Ainsi, det( $\vec{u}$, $\vec{v}$ ) = 0 si et seulement si $\vec{u}$ et $\vec{v}$ sont colinéaires. Le parallélogramme engendré est alors « aplati », son aire est nulle.

Parallélogramme engendré par deux vecteurs

Théorème 5.1

Le déterminant vérifie les propriétés suivantes :

(i) Pour tous $\vec{u},\vec{v},\vec{w}\in\mathbb{R}^{2}$ et $\lambda\in\mathbb{R}$,

- $\operatorname{det}(\lambda \vec{u} + \vec{v}, \vec{w}) = \lambda \operatorname{det}(\vec{u}, \vec{w}) + \operatorname{det}(\vec{v}, \vec{w})$ et $\operatorname{det}(\vec{u}, \lambda \vec{v} + \vec{w}) = \lambda \operatorname{det}(\vec{u}, \vec{v}) + \operatorname{det}(\vec{u}, \vec{w})$ (bilinéarité)

- $\operatorname{det}(\vec{u},\vec{v}) = -\operatorname{det}(\vec{v},\vec{u})$ (antisymétrie)

(ii) $(\vec{u}, \vec{v})$ est une base de $R^{2}$ si, et seulement si, $\det(\vec{u}, \vec{v}) \neq 0$.

- Théorème 5.2 : Expression du déterminant dans une base orthonormale directe
Si on note $(x, y)$ et $(x', y')$ les coordonnées des vecteurs $\vec{u}$ et $\vec{v}$ dans la base orthonormale directe $(\vec{i}, \vec{j})$,

$$
\det (\vec {u}, \vec {v}) = \left| \begin{array}{cc} x & x^{\prime} \\ y & y^{\prime} \end{array} \right| = x y^{\prime} - y x^{\prime}
$$

<!-- p. 2 -->
Démonstration

Si $\vec{u} = x\vec{i} + y\vec{j}$ et $\vec{v} = x'\vec{i} + y'\vec{j}$, alors:

$$
\begin{array}{r l} & {\det (\vec {u}, \vec {v}) = \det (x \vec {i} + y \vec {j}, x^{\prime} \vec {i} + y^{\prime} \vec {j}) = x \det (\vec {i}, x^{\prime} \vec {i} + y^{\prime} \vec {j}) + y \det (\vec {j}, x^{\prime} \vec {i} + y^{\prime} \vec {j})} \\ & {\qquad = x x^{\prime} \det (\vec {i}, \vec {i}) + x y^{\prime} \det (\vec {i}, \vec {j}) + y x^{\prime} \det (\vec {j}, \vec {i}) + y y^{\prime} \det (\vec {j}, \vec {j}) = (x y^{\prime} - y x^{\prime}) \det (\vec {i}, \vec {j}) = x y^{\prime} - y x^{\prime}} \end{array}
$$

### B – Déterminant dans l'espace

L'espace euclidien est supposé muni d'une base orthonormée directe notée $(\vec{i},\vec{j},\vec{k})$.

On rappelle que le déterminant de trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$, également appelé produit mixte, est défini par :

$$
\det (\vec {u}, \vec {v}, \vec {w}) = (\vec {u} \land \vec {v}) \cdot \vec {w}
$$

![Figure](figures/determinants-7-p2-1.jpg)

det( $\vec{u},\vec{v},\vec{w}$ ) n'est rien d'autre que le volume algébrique du parallélépipède engendré par $\vec{u},\vec{v}$ et $\vec{w}$. De plus, det( $\vec{u},\vec{v},\vec{w}$ ) = 0 si et seulement si $\vec{u},\vec{v}$ et $\vec{w}$ sont coplanaires. Le parallélépipède engendré est alors « aplati », son volume est nul.

Parallélépipède engendré par trois vecteurs

Théorème 5.3

Le déterminant vérifie les propriétés suivantes :

(i) det est trilinéaire : l'application est linéaire par rapport à chacune de ses variables;

(ii) det est antisymétrique : permuter deux vecteurs revient à multiplier le déterminant par -1.

(iii) $(\vec{u},\vec{v},\vec{w})$ est une base de $R^{3}$ si, et seulement si, $\det(\vec{u},\vec{v},\vec{w})\neq0$.

- Théorème 5.4 : Expression du déterminant dans une base orthonormale directe
Si on note $(x, y, z), (x', y', z')$ et $(x'', y'', z'')$ les coordonnées des vecteurs $\vec{u}, \vec{v}$ et $\vec{w}$ dans la base orthonormale directe $(\vec{i}, \vec{j}, \vec{k})$,

$$
\det (\vec {u}, \vec {v}, \vec {w}) = \left| \begin{array}{ccc} x & x^{\prime} & x^{\prime \prime} \\ y & y^{\prime} & y^{\prime \prime} \\ z & z^{\prime} & z^{\prime \prime} \end{array} \right| = x y^{\prime} z^{\prime \prime} + x^{\prime} y^{\prime \prime} z + x^{\prime \prime} y z^{\prime} - x^{\prime \prime} y^{\prime} z - y^{\prime \prime} z^{\prime} x - z^{\prime \prime} x^{\prime} y
$$

### II | Généralisation de la notion de déterminant

### A – Déterminant d'une famille de vecteurs dans une base

E désignera dorénavant un K-espace vectoriel de dimension finie n, avec $n \in N^{*}$.

On rappelle que toute permutation $\sigma$ de $[1, n]$ peut s'écrire comme composée de transpositions. Cette décomposition n'est pas unique, mais la parité du nombre de transpositions est, quant à elle, invariante.

## L7 p. 1, lignes 12-126
2.1 Définition et propriétés élémentaires .....
2.2 Déterminant d'un produit de l'inverse ou d'une transposée .....
2.3 Développement par rapport à une colonne ou une ligne .....
3 Déterminant d'une famille de vecteurs ou d'un endomorphisme
3.1 Déterminant d'une famille de vecteurs dans une base .....
3.2 Déterminant d'un endomorphisme .....
6

Dans ce chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n$ un entier supérieur ou égal à 2 et $A = (C_1|\cdots|C_n)\in\mathcal{M}_n(\mathbb{K})$.

### 1 Déterminant d'une matrice carrée d'ordre 2 ou 3

### 1.1 Cas des matrices carrées d'ordre 2 (n = 2)

**Théorème 1.** (et définition) Il existe une unique application $\det$

$$
\mathscr {M}_{2} (\mathbb {K}) \longrightarrow \mathbb {K} v e r i f i a n t,
$$

$$
C_{1}, C_{2}, C_{3} \in \mathcal {M}_{2, 1} (\mathbb {K})
$$

$$
\lambda \in \mathbb {K}
$$

pour toutes colonnes $C_1,C_2,C_3\in\mathcal{M}_{2,1}(\mathbb{K})$ et tout scalaire $\lambda\in\mathbb{K}$ :

1. $\det(C_{1}+\lambda C_{3}|C_{2})=\det(C_{1}|C_{2})+\lambda\det(C_{3}|C_{2}),$

$$
\det \left(C_{1} \mid C_{2} + \lambda C_{3}\right) = \det \left(C_{1} \mid C_{2}\right) + \lambda \det \left(C_{1} \mid C_{3}\right) \quad (b i l i n e a i r e),
$$

2. $\det(C_{2}|C_{1}) = -\det(C_{1}|C_{2})$ (antisymétrique);

3. $\operatorname{det}(I_2) = 1$.

Pour $A = \left( \begin{array}{ll}a & b\\ c & d \end{array} \right)\in \mathcal{M}_2(\mathbb{K})$, det(A) est appelé déterminant de $A$, et on $a$ :

$$
\det (A) = \left| \begin{array}{l l} a & b \\ c & d \end{array} \right| = a d - b c.
$$

<!-- p. 2 -->
Interprétation géométrique : Dans $R^{2}$ muni d'une base orthonormée directe $\mathcal{B} = (\vec{i}, \vec{j})$, si les colonnes d'une matrice A non nulle sont les coordonnées respectives de deux vecteurs $\vec{u}$ et $\vec{v}$ dans la base B, alors on a :

$$
\det (A) = \underbrace {[ \vec {u} , \vec {v} ]}_{\text {produittixte}} = \| \vec {u} \| \times \| \vec {v} \| \times \sin (\vec {u}, \vec {v}).
$$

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

3. $\det(I_{3})=1.$

Pour $A \in \mathcal{M}_3(\mathbb{K})$, $\det(A)$ est appelé déterminant de $A$, et on $a$ :

$$
\forall A = \left( \begin{array}{ccc} a & b & c \\ d & e & f \\ g & h & i \end{array} \right), \quad \det (A) = \left| \begin{array}{ccc} a & b & c \\ d & e & f \\ g & h & i \end{array} \right| = a e i + b f g + c d h - c e g - b d i - a f h.
$$

<!-- p. 3 -->
Interprétation géométrique : Dans $R^{3}$ muni d'une base orthonormée directe $\mathcal{B} = (\vec{i}, \vec{j}, \vec{k})$, si les colonnes d'une matrice A non nulle sont les coordonnées respectives de trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ dans la base B, alors on a :

$$
\det (A) = \underbrace {[ \vec {u} , \vec {v} , \vec {w} ]}_{\text {produit mixte}} = (\vec {u} \wedge \vec {v}) \cdot \vec {w}, \quad \text {où} \quad \| \vec {u} \wedge \vec {v} \| = \| \vec {u} \| \times \| \vec {v} \| | \sin (\vec {u}, \vec {v}) |.
$$

Ainsi, $\det(A)$ est le volume (algébrique) du parallélépipède engendré par ces trois vecteurs : ce volume est positif si la famille $(\vec{u},\vec{v},\vec{w})$ est directe, négatif sinon. En particulier, $\det(I_{3})=1$ est le volume du cube unité engendré par les vecteurs $\vec{i},\vec{j}$ et $\vec{k}$.

![Figure](figures/determinants-8-p3-1.jpg)

Exercice 2. Soient les points $A(-1,0,2)$, $B(1,1,1)$, $C(2,-1,2)$ et $D(2,1,0)$.

Calculer le volume du parallélogramme engendré par $(\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD})$ et la distance de D à (ABC).

### 2 Déterminant d'une matrice carrée d'ordre $n \geq 2$

### 2.1 Définition et propriétés élémentaires

Théorème 4. (et définition) Il existe une unique application det: $\mathcal{M}_{n}(\mathbb{K})\longrightarrow\mathbb{K}$ qui vérifie :

1. det est linéaire par rapport à chacune des colonnes de sa variable (n-linéaire);

2. en échangeant deux colonnes, on change le signe de la valeur de det (antisymétrique);

3. $\det(I_{n})=1.$

Propriété 1. Soit $A \in \mathcal{M}_n(\mathbb{K})$.

$$
1. S i \lambda \in \mathbb {K} a l o r s \det (\lambda A) = \lambda^{n} \det (A).
$$

2. Si A possède deux colonnes identiques ou une colonne nulle alors $\det(A)=0$.

## L8 p. 1, lignes 1-30
<!-- p. 1 -->
## Résumé de cours

Dans ce chapitre, K désigne l'ensemble R ou C.

### Déterminant d'une matrice carrée

Soit $n \geqslant 2$ un entier naturel.

Théorème-Définition 2.1 — Il existe une unique application de $\mathcal{M}_{n}(\mathbb{K})$ dans $\mathbb{K}$, appelée déterminant, telle que :

(i) le déterminant est linéaire par rapport à chaque colonne;

(ii) l'échange de deux colonnes a pour effet de multiplier le déterminant par -1 ;

(iii) le déterminant de la matrice unité $I_{n}$ vaut 1.

Notation : Cette application est notée det. Si $A = (a_{ij})$ est une matrice de $\mathcal{M}_{n}(\mathbb{K})$, son déterminant est noté de la manière suivante :

$$
\det (A) = \left| \begin{array}{ccc} a_{11} & \dots & a_{1 n} \\ & \cdot & \cdot \\ a_{n 1} & \dots & a_{n n} \end{array} \right|.
$$

### Propriétés du déterminant

Théorème 2.2 — Le déterminant d'une matrice ayant deux colonnes égales est nul.

Théorème 2.3 — Pour toute matrice $A$ de $\mathcal{M}_{n}(\mathbb{K})$ et tout scalaire $\lambda$ de $\mathbb{K}$, on a :

$$

## L9 p. 12, lignes 632-668
\det_{\mathcal {B}} (u_{1}, \dots , u_{n}) = 0.
$$

<!-- p. 13 -->
### 3 Interprétation géométrique

On considère un parallélogramme ABCD du plan $IR^{2}$ que l'on munit de sa base canonique notée B.

On écrit sous forme trigonométrique les affixes des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AD}$ :

$$
z_{\overrightarrow {A B}} = r e^{i \theta} \qquad \mathrm{et} \qquad z_{\overrightarrow {A D}} = r^{\prime} e^{i \theta^{\prime}},
$$

de sorte que $\overrightarrow{AB}=r\cos(\theta)e_{1}+r\sin(\theta)e_{2}$ et $\overrightarrow{AD}=r'\cos(\theta')e_{1}+r'\sin(\theta')e_{2}$.

L'aire géométrique du parallélogramme ABCD est alors donnée par $rr^{\prime}|\sin(\theta^{\prime}-\theta)|$. De plus,

$$
\begin{array}{r l} & {\det_{\mathcal {B}} (\overrightarrow {A B}, \overrightarrow {A D}) = \left| \begin{array}{l l} r \cos \theta & r^{\prime} \cos \theta^{\prime} \\ r \sin \theta & r^{\prime} \sin \theta^{\prime} \end{array} \right|} \\ & {\qquad = r r^{\prime} (\cos \theta \sin \theta^{\prime} - \sin \theta \cos \theta^{\prime})} \\ & {\qquad = r r^{\prime} \sin (\theta^{\prime} - \theta).} \end{array}
$$

![Figure](figures/determinants-10-p13-1.jpg)

Ce réel est appelé aire orientée du parallélogramme ABCD.

Remarque De même, si $A$, $B$, $C$, $D$ sont quatre points de l'espace $\mathbb{R}^3$ qu'on munit de sa base canonique notée $\mathcal{B}$, alors $\det_{\mathcal{B}}(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})$ est appelé volume orienté du parallélépipède construit sur les trois vecteurs $\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}$.

### IV Déterminant d'un endomorphisme

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n \geqslant 1$.

### 1 Définition

**Proposition 23**

## L9 p. 15, lignes 756-776
Soit $n \in N^{*}$ et E un K-espace vectoriel de dimension n.

### 1 Définition

**Définition 7**

Pour $A \in \mathcal{M}_{n}(\mathbb{IK})$, on appelle déterminant de $A$, et l'on note $\det(A)$, le déterminant de la famille de ses vecteurs colonnes dans la base canonique de $\mathbb{IK}^{n}$.

Notation Si $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$, le déterminant de A se note :

$$
\det A = \left| \begin{array}{ccccc} a_{1, 1} & \dots & a_{1, j} & \dots & a_{1, n} \\ \vdots & & \vdots & & \vdots \\ a_{i, 1} & \dots & a_{i, j} & \dots & a_{i, n} \\ \vdots & & \vdots & & \vdots \\ a_{n, 1} & \dots & a_{n, j} & \dots & a_{n, n} \end{array} \right|.
$$

**Proposition 26**

Si $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$ est une matrice carrée de taille $n$, on a :

Exo 26.6

$$

## L9 p. 15, lignes 778-839
$$

Démonstration. C'est la formule démontrée à la page 1007.

Ex. 14.

$$
\left| \begin{array}{cc} a & c \\ b & d \end{array} \right| = a d - b c.
$$

Ex. 15.

$$
\left| \begin{array}{ccc} a_{1, 1} & a_{1, 2} & a_{1, 3} \\ a_{2, 1} & a_{2, 2} & a_{2, 3} \\ a_{3, 1} & a_{3, 2} & a_{3, 3} \end{array} \right| = \begin{array}{r l} a_{1, 1} a_{2, 2} a_{3, 3} + a_{1, 2} a_{2, 3} a_{3, 1} + a_{1, 3} a_{2, 1} a_{3, 2} \\ -a_{1, 1} a_{2, 3} a_{3, 2} - a_{1, 2} a_{2, 1} a_{3, 3} - a_{1, 3} a_{2, 2} a_{3, 1}. \end{array}
$$

Cette formule peut se retrouver à l'aide de la méthode dite de Sarrus; on recopie les deux premières lignes de la matrice sous la troisième et l'on effectue les produits en diagonale, chacun étant affecté du signe + ou — selon le schéma ci-contre.

### Attention

Cette méthode n'est pas généralisable à des matrices de taille différente de 3.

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

En effet, si l'on note $\mathcal{B} = (e_1, \ldots, e_n)$ la base canonique de $\mathbb{K}^n$, $D$ est la matrice de la famille $(\lambda_1 e_1, \ldots, \lambda_n e_n)$ par rapport à la base $\mathcal{B}$ et l'on a donc :

$$
\begin{array}{l} \det D = \det_{\mathcal {B}} (\lambda_{1} e_{1}, \ldots , \lambda_{n} e_{n}) \\ \qquad = \left(\prod_{i = 1}^{n} \lambda_{i}\right) \det_{\mathcal {B}} (e_{1}, \ldots , e_{n}) = \prod_{i = 1}^{n} \lambda_{i}. \end{array}
$$

En particulier, det $I_{n}=1$.

**Proposition 28**

Soit $f \in \mathcal{L}(E)$ et $\mathcal{B} = (e_i)_{1 \leqslant i \leqslant n}$ une base de $E$. Si $A$ est la matrice de $f$ dans la base $\mathcal{B}$, alors $\det f = \det A$.

Démonstration. Par définition de la matrice d'un endomorphisme dans une base, on a :
