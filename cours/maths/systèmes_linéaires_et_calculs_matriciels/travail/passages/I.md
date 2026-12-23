# Partie I : lignes du tableau

| R1 | Corps de base : $\mathbb K$ désigne $\mathbb R$ ou $\mathbb C$ (L1, L3, L4, L5, L6) ; $\mathbb K$ corps quelconque, penser à $\mathbb Q$, $\mathbb R$, $\mathbb C$ (L2) ; tailles entières non nulles | notation | L1:p1,L2:p1,L3:p1,L4:p2,L5:p2,L6:p1 | I.A.1 | contradiction C1 : garder les deux versions, programme = $\mathbb R$ ou $\mathbb C$ |
| R2 | Matrice à n lignes et p colonnes : famille $(a_{i,j})$ indexée par $[\![1,n]\!]\times[\![1,p]\!]$, taille (n,p), tableau | définition | L1:p1,L2:p1,L3:p1,L4:p2,L5:p2 | I.A.1 | mixte (définition par famille L4 + tableau rectangulaire L2 + taille n×p) |
| R3 | Coefficient d'indice (i,j), notations $a_{i,j}$, $a_{ij}$, $A_{ij}$, $[A]_{i,j}$ ; conventions : i pour les lignes, j pour les colonnes, majuscules pour les matrices | remarque | L2:p1,L2:p2,L3:p1,L4:p2,L5:p2 | I.A.1 | mixte ; coquille L2:p2 « où » pour « ou » |
| R4 | Ensemble $\mathcal M_{n,p}(\mathbb K)$ ; matrices réelles : éléments de $\mathcal M_{n,p}(\mathbb R)$ | notation | L1:p1,L2:p2,L3:p1,L4:p2,L5:p2 | I.A.1 | mixte |
| R5 | Si n = 0 ou p = 0 la matrice est vide ; dans la suite n et p non nuls | remarque | L4:p3,L5:p3 | I.A.1 | garder L4 |
| R6 | Exemple de matrice 2×3 : $a_{1,1}=1$, $a_{2,3}=7$ | exemple | L2:p1 | I.A.1 | garder L2 |
| R7 | i-ème ligne et j-ème colonne de A, notations $L_i(A)$, $C_j(A)$ | définition | L3:p1,L4:p3,L5:p3 | I.A.1 | mixte |
| R8 | Matrice de $\mathcal M_{3,4}(\mathbb R)$, sa première ligne, sa troisième colonne | exemple | L4:p3,L5:p3 | I.A.1 | garder L4 |
| R9 | Matrice ligne (vecteur ligne), matrice colonne (vecteur colonne) | définition | L1:p1,L2:p2,L3:p1,L4:p2,L5:p2 | I.A.2 | mixte |
| R10 | Matrice carrée d'ordre n, ensemble $\mathcal M_n(\mathbb K)$ | définition | L1:p1,L2:p2,L3:p1,L4:p2,L5:p2 | I.A.2 | mixte |
| R11 | Diagonale (principale) et éléments diagonaux d'une matrice carrée | définition | L2:p2,L2:p21,L3:p1 | I.A.2 | mixte |
| R12 | Matrice nulle $0_{n,p}$, notée aussi 0 ; joue le rôle du nombre 0 | définition | L1:p1,L2:p2,L3:p1,L4:p4,L5:p4 | I.A.2 | mixte |
| R13 | Égalité de deux matrices : même taille et mêmes coefficients | définition | L1:p1,L2:p2 | I.A.3 | garder L1 |
| R14 | Matrice extraite (sous-matrice) de A | définition | L4:p3,L5:p3 | I.A.3 | garder L4 |
| R15 | Matrice extraite obtenue en supprimant la ligne 3 et la colonne 2 d'une matrice 4×3 | exemple | L4:p3,L5:p3 | I.A.3 | garder L4 |
| R16 | Sous-matrice vue comme sous-famille $(a_{i,j})_{(i,j)\in I\times J}$ (abus de notation), avec le cas de l'exemple précédent | remarque | L4:p3,L5:p3 | I.A.3 | garder L4 |
| R17 | Somme A+B de deux matrices de même taille | définition | L1:p1,L2:p2,L4:p3,L5:p3 | I.B.1 | mixte ; préciser « de même taille » |
| R18 | Multiplication par un scalaire λA ; mot « scalaire » | définition | L1:p1,L2:p3,L3:p1,L4:p3,L5:p3 | I.B.1 | mixte |
| R19 | Opposée −A = (−1)A et différence A−B | définition | L2:p3,L4:p4,L5:p4 | I.B.1 | mixte |
| R20 | Combinaison linéaire de deux matrices (tableau des coefficients $\lambda a_{ij}+\mu b_{ij}$) et de ℓ matrices | définition | L3:p1,L4:p4,L5:p4 | I.B.1 | mixte (cas de deux matrices L3, cas général L4) |
| R21 | Somme de deux matrices 2×2 ; A+B' non définie (tailles différentes) | exemple | L2:p2 | I.B.1 | garder L2 |
| R22 | Produit d'une matrice 2×3 par le scalaire 2 | exemple | L2:p3 | I.B.1 | garder L2 |
| R23 | Différence de deux matrices 2×3 | exemple | L2:p3 | I.B.1 | garder L2 |
| R24 | Combinaison linéaire 3A−2B de matrices 2×2 | exemple | L3:p1 | I.B.1 | garder L3 |
| R25 | $\mathcal M_{n,p}(\mathbb K)$ est stable par combinaison linéaire | théorème | L1:p1 | I.B.2 | garder L1 |
| R26 | Règles de calcul : commutativité, associativité, élément neutre, $(\alpha+\beta)A=\alpha A+\beta A$, $\alpha(A+B)=\alpha A+\alpha B$ | proposition + preuve | L2:p3,L4:p3-4,L5:p3-4 | I.B.2 | garder L2 (énoncé et preuve du quatrième point) ; L4 et L5 : associativité, commutativité et neutre, venant de l'addition sur $\mathbb K$ |
| R27 | L'addition est une loi de composition interne munissant $\mathcal M_{n,p}(\mathbb K)$ d'une structure de groupe commutatif (neutre : matrice nulle, opposé : −A) | remarque | L4:p3-4 | I.B.2 | garder L4 ; HP PT/PTSI (découle de la définition axiomatique des groupes) |
| R28 | $\alpha(\beta A)=(\alpha\beta)A$ ; $nA=A+\dots+A$ (n occurrences de A) | propriété | L2:p3 | I.B.2 | garder L2 ; résultat de cours laissé à démontrer, aucune preuve dans les sources ; énoncé à préciser (A dans $\mathcal M_{n,p}(\mathbb K)$, scalaires, n entier naturel non nul) |
| R29 | Si A+B = A, alors B est la matrice nulle | propriété | L2:p3 | I.B.2 | garder L2 ; résultat laissé à démontrer, aucune preuve dans les sources ; préciser A et B de même taille |
| R30 | Symbole de Kronecker $\delta_{i,j}$ | définition | L2:p6,L4:p4,L5:p4 | I.B.3 | mixte |
| R31 | Matrices élémentaires $E_{i,j}$ de $\mathcal M_{n,p}(\mathbb K)$ | définition | L1:p1,L3:p1,L4:p4,L5:p4 | I.B.3 | mixte ; ERREUR source L3:p1 : « Pour tous $i,j\in[\![1,n]\!]\times[\![1,p]\!]$ » au lieu de $(i,j)$ |
| R32 | Schéma de $E_{i,j}$ : 1 à la croisée de la ligne i et de la colonne j | figure | L4:p4,L5:p4 | I.B.3 | figure à extraire, L4:p4 |
| R33 | Notation $E_{i,j}^{(n,p)}$ en cas de risque de confusion sur la taille | remarque | L4:p5,L5:p5 | I.B.3 | garder L4 |
| R34 | Les six matrices élémentaires de $\mathcal M_{2,3}(\mathbb R)$ et décomposition d'une matrice M de cette taille | exemple | L3:p1 | I.B.3 | garder L3 |
| R35 | Les quatre matrices élémentaires de $\mathcal M_2(\mathbb K)$ | exemple | L4:p4,L5:p4 | I.B.3 | garder L4 |
| R36 | Les trois matrices élémentaires de $\mathcal M_{3,1}(\mathbb K)$ | exemple | L4:p4,L5:p4 | I.B.3 | garder L4 |
| R37 | Les trois matrices élémentaires de $\mathcal M_{1,3}(\mathbb K)$ | exemple | L4:p4,L5:p4 | I.B.3 | garder L4 |
| R38 | Toute matrice est combinaison linéaire des matrices élémentaires : $A=\sum a_{i,j}E_{i,j}$ | proposition | L1:p1,L3:p1,L4:p5,L5:p5 | I.B.3 | garder L4 (résultat immédiat, sans preuve) |
| R39 | Produit matriciel : $[AB]_{i,j}=\sum_{k=1}^p a_{i,k}b_{k,j}$, A de taille (n,p), B de taille (p,q) ; forme développée | définition | L1:p1,L1:p5,L2:p3-4,L3:p2,L4:p5,L5:p5 | I.C.1 | mixte |
| R40 | Compatibilité des formats : nombre de colonnes de A = nombre de lignes de B ; taille du produit ; cas de deux matrices carrées et d'une matrice par une colonne | mise en garde | L1:p5,L2:p3,L3:p2,L4:p6,L5:p6 | I.C.1 | mixte |
| R41 | Produit d'une ligne par une colonne : matrice 1×1 de coefficient $a_1b_1+\dots+a_nb_n$ (produit scalaire) ; $c_{i,j}$ = produit scalaire de la ligne i de A et de la colonne j de B | remarque | L2:p4-5 | I.C.1 | garder L2 |
| R42 | Disposition pratique du produit : B en haut à droite, A à gauche, coefficient à la croisée | figure | L1:p5,L2:p4,L3:p2,L4:p5,L5:p5 | I.C.1 | figure à extraire, L4:p5 (même schéma dans les cinq sources ; la plus complète) |
| R43 | Effectuer un produit de deux matrices : disposition des calculs, coefficient par coefficient, ligne par colonne ; extension aux produits de trois matrices ou plus | méthode | L1:p5,L2:p4 | I.C.1 | mixte (méthode 12.1 de L1 + description de L2) |
| R44 | Produit 2×3 par 3×2 calculé pas à pas | exemple | L2:p4 | I.C.1 | garder L2 |
| R45 | Produit 3×2 par 2×3 | exemple | L3:p2 | I.C.1 | garder L3 |
| R46 | Produits AB (1×1) et BA (3×3) d'une ligne et d'une colonne | exemple | L4:p6,L5:p6 | I.C.1 | garder L4 |
| R47 | Produit 2×3 par 3×3, et produit dans l'autre ordre qui n'a pas de sens | exemple | L4:p6,L5:p6 | I.C.1 | garder L4 |
| R48 | Matrice identité $I_n=(\delta_{i,j})=\sum_k E_{k,k}^{(n,n)}$ | définition | L1:p1,L2:p6,L3:p2,L4:p4,L4:p14-15,L5:p4,L5:p14-15 | I.C.2 | mixte ; en L4 et L5 la somme des $E_{k,k}$ est donnée comme exemple |
| R49 | $I_nA=A=AI_p$ pour A de taille (n,p) ; dans $\mathcal M_n(\mathbb K)$, $I_n$ est l'élément neutre du produit | proposition + preuve | L1:p2,L2:p6,L3:p2,L4:p6,L4:p15,L5:p6,L5:p15 | I.C.2 | mixte ; preuve de L2 |
| R50 | Associativité : A(BC) = (AB)C | proposition + preuve | L1:p2,L2:p5-6,L3:p2-3,L4:p7,L4:p26,L5:p7,L5:p26 | I.C.2 | mixte ; même preuve par les coefficients dans L2, L3, L4, L5 (garder la plus complète, L4) ; ERREUR source L4:p26 et L5:p26 : dans $[A(BC)]_{i,j}$ la somme sur ℓ va jusqu'à p, pas q |
| R51 | Bilinéarité : $(\lambda A+\mu B)C=\lambda AC+\mu BC$ et $A(\lambda B+\mu C)=\lambda AB+\mu AC$ ; application bilinéaire $(A,B)\mapsto AB$ | proposition + preuve | L3:p2,L4:p7,L4:p26,L5:p7,L5:p26 | I.C.2 | garder L4 ; préciser les tailles des matrices (L3) |
| R52 | Distributivité par rapport à la somme et $\lambda(AB)=(\lambda A)B=A(\lambda B)$ | proposition | L1:p2,L2:p5 | I.C.2 | mixte ; cas particuliers de la bilinéarité, ligne gardée à part ; préciser les tailles |
| R53 | $A\times0=0$ et $0\times A=0$ | proposition | L1:p2,L2:p5 | I.C.2 | mixte ; préciser les tailles des matrices nulles |
| R54 | $JAJ=sJ$, J matrice carrée de coefficients tous égaux à 1, s somme des coefficients de A | exemple | L3:p3 | I.C.2 | garder L3 |
| R55 | Le produit n'est pas commutatif en général (produits non définis, de tailles différentes, ou différents) | mise en garde | L1:p2,L2:p5,L3:p2 | I.C.3 | mixte |
| R56 | Deux matrices 2×2 avec AB ≠ BA (L2) | exemple | L2:p5 | I.C.3 | garder L2 |
| R57 | Deux matrices 2×2 avec AB ≠ BA (L3) | exemple | L3:p2 | I.C.3 | garder L3 |
| R58 | Un produit peut être nul sans qu'aucun facteur le soit | mise en garde | L2:p5,L3:p2,L4:p6,L5:p6 | I.C.3 | mixte |
| R59 | Diviseurs de zéro 2×2 (L2) | exemple | L2:p5 | I.C.3 | garder L2 |
| R60 | Diviseurs de zéro 2×2 (L3) | exemple | L3:p2 | I.C.3 | garder L3 |
| R61 | A dans $\mathcal M_2(\mathbb R)$ et colonne B non nulles avec AB = 0 | exemple | L4:p6,L5:p6 | I.C.3 | garder L4 |
| R62 | AB = AC n'implique pas B = C | mise en garde | L2:p5,L4:p6,L5:p6 | I.C.3 | mixte |
| R63 | Matrices 2×2 avec AB = AC et B ≠ C | exemple | L2:p5 | I.C.3 | garder L2 |
| R64 | AB = AC = 0 avec C colonne nulle et B ≠ C | exemple | L4:p6,L5:p6 | I.C.3 | garder L4 |
| R65 | Produit de deux matrices élémentaires : $E_{i,j}E_{k,\ell}=\delta_{j,k}E_{i,\ell}$ | proposition + preuve | L4:p7,L4:p26,L5:p7,L5:p26 | I.C.4 | garder L4 ; préciser les tailles : $E_{i,j}\in\mathcal M_{n,p}(\mathbb K)$, $E_{k,\ell}\in\mathcal M_{p,q}(\mathbb K)$ (preuve) |
| R66 | Produits $E_{i,j}A$ (ligne j de A en ligne i) et $AE_{i,j}$ (colonne i de A en colonne j) | proposition + preuve | L4:p7,L4:p27,L5:p7,L5:p27 | I.C.4 | garder L4 ; préciser les tailles d'après la preuve |
| R67 | $AX=\sum_j x_jC_j(A)$ : combinaison linéaire des colonnes de A ; de même ΛA est combinaison linéaire des lignes de A | théorème | L1:p5,L3:p2,L4:p12,L5:p12 | I.C.5 | mixte |
| R68 | Produit de A par la colonne ayant un 1 en position j : $C_j(A)$ ; produit de la ligne ayant un 1 en position i par A : $L_i(A)$ | théorème | L3:p2 | I.C.5 | garder L3 ; énoncé donné avec R67 et R69 dans le même théorème |
| R69 | Colonnes de AB : $AC_1,\dots,AC_q$ ; lignes de AB : $L_1B,\dots,L_nB$ | proposition + preuve | L3:p2,L4:p8,L4:p27,L5:p8,L5:p27 | I.C.5 | garder L4 ; ERREUR source L3:p2 : « $B\in\mathcal M_{q,r}$ » avec A de taille n×p, le produit AB demande p = q |
| R70 | Produits 2×2 par une colonne et par une matrice 2×2, calculés colonne par colonne | exemple | L3:p2 | I.C.5 | garder L3 |
| R71 | Si AX = BX pour toute colonne X, alors A = B (démontré avec les colonnes $E_j$) | propriété + preuve | L4:p8,L5:p8,L4:p21,L4:p29 | I.C.5 | garder L4 ; exemple 11 de L4 (matrices n×p) et lemme 23 de L4 (cas carré) : même énoncé et même preuve ; à énoncer comme propriété, réutilisée pour le calcul de l'inverse |
| R72 | Si AX = 0 pour toute colonne X, alors A = 0 | remarque | L4:p8,L5:p8 | I.C.5 | garder L4 |
| R73 | Produit par blocs de matrices 2×2 blocs de tailles compatibles | théorème | L3:p3 | I.C.6 | garder L3 (sans preuve) ; préciser les tailles des blocs d'après le schéma : lignes p et p', colonnes q et q', puis r et r' |
| R74 | Tailles des blocs indiquées par doubles flèches | figure | L3:p3 | I.C.6 | figure à extraire, L3:p3 |
| R75 | Deux produits par blocs avec $I_n$, $-I_n$ et 0 | exemple | L3:p3 | I.C.6 | garder L3 |
| R76 | Convention : on omet souvent d'écrire les zéros d'une matrice | remarque | L3:p2 | I.C.2 | garder L3 |
| R77 | Transposée $A^\top$ : $[A^\top]_{i,j}=a_{j,i}$, taille (p,n) ; les lignes de A deviennent les colonnes ; autre notation ${}^tA$ | définition | L1:p2,L2:p20,L3:p4,L4:p8,L5:p8 | I.D.1 | mixte ; notation $A^\top$ du programme |
| R78 | Trois transposées : matrice 3×3, matrice 3×2, ligne | exemple | L2:p21 | I.D.1 | garder L2 |
| R79 | Transposées d'une matrice 2×3 et d'une colonne | exemple | L3:p4 | I.D.1 | garder L3 |
| R80 | Transposée d'une matrice 3×2 | exemple | L4:p8,L5:p8 | I.D.1 | garder L4 |
| R81 | Transposée d'une matrice élémentaire : $E_{i,j}^\top=E_{j,i}$, de taille (p,n) | exemple | L4:p8,L5:p8 | I.D.1 | garder L4 |
| R82 | Linéarité : $(\lambda A+\mu B)^\top=\lambda A^\top+\mu B^\top$ ; application linéaire $A\mapsto A^\top$ | proposition + preuve | L1:p2,L2:p21,L3:p4,L4:p8-9,L5:p8-9 | I.D.2 | garder L4 ; L2 donne séparément somme et produit par α |
| R83 | Involutivité : $(A^\top)^\top=A$ | proposition | L2:p21,L3:p4,L4:p8,L5:p8 | I.D.2 | mixte |
| R84 | Transposée d'un produit : $(AB)^\top=B^\top A^\top$ (inversion de l'ordre) | proposition + preuve | L1:p2,L2:p21,L3:p4,L4:p9,L5:p9 | I.D.2 | mixte ; même preuve par les coefficients dans L3, L4 et L5 (garder L4) |

# Passages sources

## L1 p. 1
# Résumé de cours

## Matrices de $n$ lignes $p$ colonnes à coefficients dans $\mathbb{K}$

Dans tout le chapitre, $\mathbb{K}$ dénote $\mathbb{R}$ ou $\mathbb{C}$.

**Définition :** Soit $(n,p)\in\mathbb{N}^\star\times\mathbb{N}^\star$ deux entiers naturels non nuls. On appelle **matrice de $n$ lignes et $p$ colonnes** toute famille $(a_{i,j})_{1\leqslant i\leqslant n,\,1\leqslant j\leqslant p}$ d'éléments de $\mathbb{K}$. On la représente sous la forme d'un tableau rectangulaire d'éléments de $\mathbb{K}$, comme indiqué ci-contre.
$$\begin{pmatrix} a_{1,1} & a_{1,2} & \cdots & a_{1,p}\\ a_{2,1} & a_{2,2} & \cdots & a_{2,p}\\ \cdots & \cdots & \cdots & \cdots\\ a_{n,1} & a_{n,2} & \cdots & a_{n,p}\end{pmatrix}$$

Dans la pratique, on identifie la famille $A=(a_{i,j})_{1\leqslant i\leqslant n,\,1\leqslant j\leqslant p}$ et sa représentation sous forme de tableau.

**Notation :** $\mathcal{M}_{n,p}(\mathbb{K})$ désigne l'ensemble des matrices à $n$ lignes $p$ colonnes à coefficients dans $\mathbb{K}$.

**Vocabulaire :**
- Si $p=1$ une matrice de $\mathcal{M}_{n,1}(\mathbb{K})$ est appelée une **matrice colonne**.
- Si $n=1$, une matrice de $\mathcal{M}_{1,p}(\mathbb{K})$ est appelée une **matrice ligne**.
- Si $n=p$, une matrice de $\mathcal{M}_{n,n}(\mathbb{K})$ est appelée une **matrice carrée d'ordre** $n$.

**Notation :** $\mathcal{M}_n(\mathbb{K})$ désigne l'ensemble des matrices carrées d'ordre $n$.

**Définition :** Soit $(n,p)\in\mathbb{N}^\star\times\mathbb{N}^\star$. On définit les matrices particulières suivantes.
- Pour tout $(i,j)\in[\![1,n]\!]\times[\![1,p]\!]$, on définit la **matrice élémentaire** $E_{i,j}\in\mathcal{M}_{n,p}(\mathbb{K})$ dont les coefficients sont tous nuls, sauf celui de la $i$-ième ligne et de la $j$-ième colonne qui vaut $1$.
- La **matrice nulle** $O_{n,p}\in\mathcal{M}_{n,p}(\mathbb{K})$ a tous ses coefficients nuls.
- La **matrice identité** $I_n\in\mathcal{M}_n(\mathbb{K})$ par $I_n=(\delta_{i,j})_{1\leqslant i\leqslant n,\,1\leqslant j\leqslant n}$.

## Opérations sur les matrices

**Définition :** Soit $A=(a_{i,j})$ et $B=(b_{i,j})$ deux matrices. On dit que $A$ et $B$ sont **égales**, et on note $A=B$, si elles ont même format $n\times p$ et pour tout $(i,j)\in[\![1,n]\!]\times[\![1,p]\!]$, $a_{i,j}=b_{i,j}$.

**Définition :** Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$, $B\in\mathcal{M}_{n,p}(\mathbb{K})$, $\lambda\in\mathbb{K}$. On définit dans $\mathcal{M}_{n,p}(\mathbb{K})$, la :
- **somme** $A+B\in\mathcal{M}_{n,p}(\mathbb{K})$ par $\forall(i,j)\in[\![1,n]\!]\times[\![1,p]\!]$, $(A+B)_{i,j}=a_{i,j}+b_{i,j}$ ;
- **multiplication par un scalaire** $\lambda A\in\mathcal{M}_{n,p}(\mathbb{K})$ par $\forall(i,j)\in[\![1,n]\!]\times[\![1,p]\!]$, $(\lambda A)_{i,j}=\lambda a_{i,j}$ ;

**Théorème 12.1.** $\mathcal{M}_{n,p}(\mathbb{K})$ est stable par combinaison linéaire, c'est-à-dire que
$$\forall(A,B)\in\mathcal{M}_{n,p}(\mathbb{K})^2,\ (\lambda,\mu)\in\mathbb{K}^2,\ \lambda A+\mu B\in\mathcal{M}_{n,p}(\mathbb{K})$$

**Remarque :** dans $\mathcal{M}_{n,p}(\mathbb{K})$, toute matrice est combinaison linéaire de matrices élémentaires.

**Définition :** Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,q}(\mathbb{K})$. On définit la
- **matrice produit** $A\times B\in\mathcal{M}_{n,q}(\mathbb{K})$ par : $\forall(i,j)\in[\![1,n]\!]\times[\![1,q]\!]$, $(A\times B)_{i,j}=\sum\limits_{k=1}^{p}a_{i,k}\times b_{k,j}$.

## L1 p. 2
**Théorème 12.2. — Propriétés du produit de matrices.** Soit $A,B,C$ des matrices à coefficients dans $\mathbb{K}$. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :
- $A\times(B\times C)=(A\times B)\times C$
- $A\times(B+C)=A\times B+A\times C$
- $(A+B)\times C=A\times C+B\times C$
- $\lambda(A\times B)=(\lambda A)\times B=A\times(\lambda B)$
- Si $A\in\mathcal{M}_{n,p}$ alors $I_n\times A=A\times I_p=A$
- $A\times O=O$ et $O\times A=O$

**Attention !** même lorsque ces produits sont définis, on n'a pas en général que $A\times B=B\times A$.

**Définition :** Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$, on définit, la :
- **transposée** de $A$, notée $A^T\in\mathcal{M}_{p,n}(\mathbb{K})$ par $\forall(i,j)\in[\![1,p]\!]\times[\![1,n]\!]$, $(A^T)_{i,j}=a_{j,i}$.

**Proposition 12.3. — Propriétés de la transposition.** Soit $A,B$ des matrices à coefficients dans $\mathbb{K}$, $\lambda,\mu$ des scalaires. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :
- $(\lambda A+\mu B)^T=\lambda A^T+\mu B^T$
- $(A\times B)^T=B^T\times A^T$

## Matrices et systèmes d'équations linéaires

**Proposition 12.4. — Écriture matricielle des systèmes d'équations linéaires.** Considérons le système de $n$ équations linéaires à $p$ inconnues $(S)$ ci-dessous. On note $A=(a_{i,j})\in\mathcal{M}_{n,p}(\mathbb{K})$ la matrice des coefficients et $B=(b_i)\in\mathcal{M}_{n,1}(\mathbb{K})$ la matrice colonne second membre. On a alors l'écriture matricielle :
$$(S)\ \begin{cases}\begin{aligned}a_{1,1}x_1+a_{1,2}x_2+\cdots+a_{1,p}x_p&=b_1\\a_{2,1}x_1+a_{2,2}x_2+\cdots+a_{2,p}x_p&=b_2\\&\ \,\vdots\\a_{n,1}x_1+a_{n,2}x_2+\cdots+a_{n,p}x_p&=b_n\end{aligned}\end{cases}\iff A\times X=B$$

**Remarque :** le système $(S)$ $AX=B$ est compatible si et seulement si la matrice colonne $B$ est combinaison linéaire des colonnes de $A$.

**Définition :** Soit $(i,j)\in[\![1,n]\!]^2$, $\lambda\in\mathbb{K}$. On définit les **matrices d'opérations élémentaires**.
- La **matrice de dilatation** $D_i^n(\lambda)$ s'obtient en multipliant la $i$-ième ligne de $I_n$ par $\lambda$.
- La **matrice de permutation** $P_{i,j}^n$ s'obtient en échangeant les $i$-ième et $j$-ième lignes de $I_n$.
- La **matrice de transvection** $T_{i,j}^n(\lambda)$ s'obtient en appliquant l'opération $L_i\leftarrow L_i+\lambda L_j$ à $I_n$.

Les opérations élémentaires sur les systèmes d'équations linéaires se traduisent matriciellement.

**Proposition 12.5.** Étant donné une matrice $A$, on peut agir sur ses lignes en multipliant $A$ à gauche par ces matrices d'opérations élémentaires. Plus précisément,
- L'opération $L_i\leftarrow\lambda L_i$ s'obtient en multipliant $A$ à gauche par $D_i^n(\lambda)$ ;
- L'opération $L_i\leftrightarrow L_j$ s'obtient en multipliant $A$ à gauche par $P_{i,j}^n$ ;
- L'opération $L_i\leftarrow L_i+\lambda L_j$ s'obtient en multipliant $A$ à gauche par $T_{i,j}^n(\lambda)$ ;

**Remarque :** de façon analogue, on peut agir sur les colonnes de $A$ en multipliant $A$ à droite par les matrices d'opérations élémentaires.

## L1 p. 5
# Méthodes

## Produit de deux matrices

### Disposition pratique pour le produit
Avant tout, pour que le produit de deux matrices $A$ et $B$ soit défini, il est nécessaire que les **dimensions** de $A$ et $B$ soient **compatibles** : $A$ doit avoir autant de colonnes que $B$ a de lignes.

**Méthode 12.1. — Comment effectuer un produit de deux matrices**
Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$ et $B\in\mathcal{M}_{p,q}(\mathbb{K})$. Le produit $A\times B$ est bien défini, il s'agit d'une matrice $C\in\mathcal{M}_{n,q}(\mathbb{K})$. Pour la déterminer
1. On peut présenter le calcul comme ci-dessous.
2. On calcule « l'un après l'autre » les $n\times q$ coefficients de $C$ : le coefficient $c_{i,j}$ est le résultat du produit de la $i$-ième ligne de $A$ par la $j$-ième colonne de $B$.

### Le produit ligne-colonne
Pour effectuer ce calcul, il est utile de disposer ce calcul comme indiqué ci-contre. Notons $C=A\times B$. Le coefficient $c_{i,j}$ de $C$ qui se trouve à la $i$-ième ligne et à la $j$-ième colonne est la somme des produits des coefficients de la $i$-ième ligne de $A$ par ceux de la $j$-ième colonne de $B$ :
$$c_{i,j}=\sum_{k=1}^{p}a_{i,k}b_{k,j}=a_{i,1}b_{1,j}+\cdots+a_{i,k}b_{k,j}+\cdots+a_{i,p}b_{p,j}$$

[FIGURE p.5 : disposition pratique du produit $C=A\times B$ : $B$ placée en haut à droite, $A$ en bas à gauche, $C$ en bas à droite ; la colonne $j$ de $B$ (encadrée en pointillés, $b_{1,j},\ldots,b_{k,j},\ldots,b_{p,j}$) et la ligne $i$ de $A$ (encadrée, $a_{i,1}\cdots a_{i,k}\cdots a_{i,p}$) pointent par des flèches vers le coefficient $c_{i,j}$ encadré]

Cette disposition vaut aussi pour les produits de trois matrices ou plus encore. Il suffit d'écrire tous les facteurs à droite de $B$ et d'effectuer les produits de proche en proche.

**Remarque :** le produit de deux matrices triangulaires supérieures (resp. inférieures) est une matrice triangulaire supérieure (resp. inférieure), le produit de matrices diagonales est une matrice diagonale.

**Mise en œuvre : exercices 12.1 à 12.4.**

### Produit contre une matrice ligne ou colonne
Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$ une matrice de $n$ lignes $p$ colonnes. On note
- $C_1,C_2,\ldots,C_p\in\mathcal{M}_{n,1}(K)$ les $p$ colonnes de $A$ ;
- $L_1,L_2,\ldots,L_n\in\mathcal{M}_{1,p}(K)$ les $n$ lignes de $A$.

Pour $\Lambda=(\lambda_1\ \ \lambda_2\ \cdots\ \lambda_n)\in\mathcal{M}_{1,n}(\mathbb{K})$ et $\Gamma=(\gamma_1\ \ \gamma_2\ \cdots\ \gamma_p)^T\in\mathcal{M}_{p,1}(\mathbb{K})$, on a :
- $A\times\Gamma=\gamma_1\cdot C_1+\gamma_2\cdot C_2+\cdots+\gamma_p\cdot C_p$ est une combinaison linéaire des colonnes de $A$ ;
- $\Lambda\times A=\lambda_1\cdot L_1+\lambda_2\cdot L_2+\cdots+\lambda_n\cdot L_n$ est une combinaison linéaire des lignes de $A$.

## L2 p. 1
Chapitre 8

# Matrices

Vidéo ■ partie 1. Définition
Vidéo ■ partie 2. Multiplication de matrices
Vidéo ■ partie 3. Inverse d'une matrice : définition
Vidéo ■ partie 4. Inverse d'une matrice : calcul
Vidéo ■ partie 5. Inverse d'une matrice : systèmes linéaires et matrices élémentaires
Vidéo ■ partie 6. Matrices triangulaires, transposition, trace, matrices symétriques
Fiche d'exercices ♦ Calculs sur les matrices

Les matrices sont des tableaux de nombres. La résolution d'un certain nombre de problèmes d'algèbre linéaire se ramène à des manipulations sur les matrices. Ceci est vrai en particulier pour la résolution des systèmes linéaires.

**Dans ce chapitre, $\mathbb{K}$ désigne un corps. On peut penser à $\mathbb{Q}$, $\mathbb{R}$ ou $\mathbb{C}$.**

## 1. Définition

### 1.1. Définition

**Définition 1.**
- Une *matrice* $A$ est un tableau rectangulaire d'éléments de $\mathbb{K}$.
- Elle est dite de *taille* $n \times p$ si le tableau possède $n$ lignes et $p$ colonnes.
- Les nombres du tableau sont appelés les *coefficients* de $A$.
- Le coefficient situé à la $i$-ème ligne et à la $j$-ème colonne est noté $a_{i,j}$.

Un tel tableau est représenté de la manière suivante :
$$A=\begin{pmatrix} a_{1,1} & a_{1,2} & \dots & a_{1,j} & \dots & a_{1,p}\\ a_{2,1} & a_{2,2} & \dots & a_{2,j} & \dots & a_{2,p}\\ \dots & \dots & \dots & \dots & \dots & \dots\\ a_{i,1} & a_{i,2} & \dots & a_{i,j} & \dots & a_{i,p}\\ \dots & \dots & \dots & \dots & \dots & \dots\\ a_{n,1} & a_{n,2} & \dots & a_{n,j} & \dots & a_{n,p}\end{pmatrix} \quad\text{ou}\quad A=\big(a_{i,j}\big)_{\substack{1\le i\le n\\ 1\le j\le p}} \quad\text{ou}\quad \big(a_{i,j}\big).$$

**Exemple 1.**
$$A=\begin{pmatrix}1&-2&5\\0&3&7\end{pmatrix}$$
est une matrice $2\times 3$ avec, par exemple, $a_{1,1}=1$ et $a_{2,3}=7$.

## L2 p. 2
Encore quelques définitions :

**Définition 2.**
- Deux matrices sont *égales* lorsqu'elles ont la même taille et que les coefficients correspondants sont égaux.
- L'ensemble des matrices à $n$ lignes et $p$ colonnes à coefficients dans $\mathbb{K}$ est noté $M_{n,p}(\mathbb{K})$. Les éléments de $M_{n,p}(\mathbb{R})$ sont appelés *matrices réelles*.

### 1.2. Matrices particulières

Voici quelques types de matrices intéressantes :
- Si $n=p$ (même nombre de lignes que de colonnes), la matrice est dite *matrice carrée*. On note $M_n(\mathbb{K})$ au lieu de $M_{n,n}(\mathbb{K})$.
$$\begin{pmatrix} a_{1,1} & a_{1,2} & \dots & a_{1,n}\\ a_{2,1} & a_{2,2} & \dots & a_{2,n}\\ \vdots & \vdots & \ddots & \vdots\\ a_{n,1} & a_{n,2} & \dots & a_{n,n}\end{pmatrix}$$
Les éléments $a_{1,1}, a_{2,2},\dots,a_{n,n}$ forment la *diagonale principale* de la matrice.
- Une matrice qui n'a qu'une seule ligne ($n=1$) est appelée *matrice ligne* ou *vecteur ligne*. On la note
$$A=\begin{pmatrix}a_{1,1}&a_{1,2}&\dots&a_{1,p}\end{pmatrix}.$$
- De même, une matrice qui n'a qu'une seule colonne ($p=1$) est appelée *matrice colonne* ou *vecteur colonne*. On la note
$$A=\begin{pmatrix}a_{1,1}\\a_{2,1}\\\vdots\\a_{n,1}\end{pmatrix}.$$
- La matrice (de taille $n\times p$) dont tous les coefficients sont des zéros est appelée la *matrice nulle* et est notée $0_{n,p}$ ou plus simplement $0$. Dans le calcul matriciel, la matrice nulle joue le rôle du nombre $0$ pour les réels.

### 1.3. Addition de matrices

**Définition 3** (Somme de deux matrices).
Soient $A$ et $B$ deux matrices ayant la même taille $n\times p$. Leur *somme* $C=A+B$ est la matrice de taille $n\times p$ définie par
$$c_{ij}=a_{ij}+b_{ij}.$$

En d'autres termes, on somme coefficients par coefficients. Remarque : on note indifféremment $a_{ij}$ où $a_{i,j}$ pour les coefficients de la matrice $A$.

**Exemple 2.**
Si $A=\begin{pmatrix}3&-2\\1&7\end{pmatrix}$ et $B=\begin{pmatrix}0&5\\2&-1\end{pmatrix}$ alors $A+B=\begin{pmatrix}3&3\\3&6\end{pmatrix}$.

Par contre si $B'=\begin{pmatrix}-2\\8\end{pmatrix}$ alors $A+B'$ n'est pas définie.

## L2 p. 3
**Définition 4** (Produit d'une matrice par un scalaire).
Le produit d'une matrice $A=\big(a_{ij}\big)$ de $M_{n,p}(\mathbb{K})$ par un scalaire $\alpha\in\mathbb{K}$ est la matrice $\big(\alpha a_{ij}\big)$ formée en multipliant chaque coefficient de $A$ par $\alpha$. Elle est notée $\alpha\cdot A$ (ou simplement $\alpha A$).

**Exemple 3.**
Si $A=\begin{pmatrix}1&2&3\\0&1&0\end{pmatrix}$ et $\alpha=2$ alors $\alpha A=\begin{pmatrix}2&4&6\\0&2&0\end{pmatrix}$.

La matrice $(-1)A$ est l'*opposée* de $A$ et est notée $-A$. La *différence* $A-B$ est définie par $A+(-B)$.

**Exemple 4.**
Si $A=\begin{pmatrix}2&-1&0\\4&-5&2\end{pmatrix}$ et $B=\begin{pmatrix}-1&4&2\\7&-5&3\end{pmatrix}$ alors $A-B=\begin{pmatrix}3&-5&-2\\-3&0&-1\end{pmatrix}$.

L'addition et la multiplication par un scalaire se comportent sans surprises :

**Proposition 1.**
Soient $A$, $B$ et $C$ trois matrices appartenant à $M_{n,p}(\mathbb{K})$. Soient $\alpha\in\mathbb{K}$ et $\beta\in\mathbb{K}$ deux scalaires.
1. $A+B=B+A$ : la somme est commutative,
2. $A+(B+C)=(A+B)+C$ : la somme est associative,
3. $A+0=A$ : la matrice nulle est l'élément neutre de l'addition,
4. $(\alpha+\beta)A=\alpha A+\beta A$,
5. $\alpha(A+B)=\alpha A+\alpha B$.

*Démonstration.* Prouvons par exemple le quatrième point. Le terme général de $(\alpha+\beta)A$ est égal à $(\alpha+\beta)a_{ij}$. D'après les règles de calcul dans $\mathbb{K}$, $(\alpha+\beta)a_{ij}$ est égal à $\alpha a_{ij}+\beta a_{ij}$ qui est le terme général de la matrice $\alpha A+\beta A$. □

**Mini-exercices.**
1. Soient $A=\begin{pmatrix}-7&2\\0&-1\\1&-4\end{pmatrix}$, $B=\begin{pmatrix}1&2&3\\2&3&1\\3&2&1\end{pmatrix}$, $C=\begin{pmatrix}21&-6\\0&3\\-3&12\end{pmatrix}$, $D=\frac12\begin{pmatrix}1&0&1\\0&1&0\\1&1&1\end{pmatrix}$, $E=\begin{pmatrix}1&2\\-3&0\\-8&6\end{pmatrix}$. Calculer toutes les sommes possibles de deux de ces matrices. Calculer $3A+2C$ et $5B-4D$. Trouver $\alpha$ tel que $A-\alpha C$ soit la matrice nulle.
2. Montrer que si $A+B=A$, alors $B$ est la matrice nulle.
3. Que vaut $0\cdot A$ ? et $1\cdot A$ ? Justifier l'affirmation : $\alpha(\beta A)=(\alpha\beta)A$. Idem avec $nA=A+A+\dots+A$ ($n$ occurrences de $A$).

## 2. Multiplication de matrices

### 2.1. Définition du produit

Le produit $AB$ de deux matrices $A$ et $B$ est défini si et seulement si le nombre de colonnes de $A$ est égal au nombre de lignes de $B$.

**Définition 5** (Produit de deux matrices).
Soient $A=(a_{ij})$ une matrice $n\times p$ et $B=(b_{ij})$ une matrice $p\times q$. Alors le produit $C=AB$ est une matrice $n\times q$ dont les coefficients $c_{ij}$ sont définis par :

## L2 p. 4
$$\boxed{c_{ij}=\sum_{k=1}^{p}a_{ik}b_{kj}}$$

On peut écrire le coefficient de façon plus développée, à savoir :
$$c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\dots+a_{ik}b_{kj}+\dots+a_{ip}b_{pj}.$$

Il est commode de disposer les calculs de la façon suivante.

[FIGURE p.4 : schéma de disposition du produit matriciel : B en haut à droite (colonne de × au-dessus de c_ij), A à gauche (ligne de × à gauche de c_ij), AB à l'intersection]

Avec cette disposition, on considère d'abord la ligne de la matrice $A$ située à gauche du coefficient que l'on veut calculer (ligne représentée par des $\times$ dans $A$) et aussi la colonne de la matrice $B$ située au-dessus du coefficient que l'on veut calculer (colonne représentée par des $\times$ dans $B$). On calcule le produit du premier coefficient de la ligne par le premier coefficient de la colonne ($a_{i1}\times b_{1j}$), que l'on ajoute au produit du deuxième coefficient de la ligne par le deuxième coefficient de la colonne ($a_{i2}\times b_{2j}$), que l'on ajoute au produit du troisième…

### 2.2. Exemples

**Exemple 5.**
$$A=\begin{pmatrix}1&2&3\\2&3&4\end{pmatrix}\qquad B=\begin{pmatrix}1&2\\-1&1\\1&1\end{pmatrix}$$
On dispose d'abord le produit correctement (à gauche) : la matrice obtenue est de taille $2\times 2$. Puis on calcule chacun des coefficients, en commençant par le premier coefficient $c_{11}=1\times 1+2\times(-1)+3\times 1=2$ (au milieu), puis les autres (à droite).

Trois dispositions successives, avec à chaque fois $\begin{pmatrix}1&2\\-1&1\\1&1\end{pmatrix}$ au-dessus et $\begin{pmatrix}1&2&3\\2&3&4\end{pmatrix}$ à gauche ; le produit vaut successivement
$$\begin{pmatrix}c_{11}&c_{12}\\c_{21}&c_{22}\end{pmatrix},\qquad \begin{pmatrix}2&c_{12}\\c_{21}&c_{22}\end{pmatrix},\qquad \begin{pmatrix}2&7\\3&11\end{pmatrix}.$$

Un exemple intéressant est le produit d'un vecteur ligne par un vecteur colonne :
$$u=\begin{pmatrix}a_1&a_2&\cdots&a_n\end{pmatrix}\qquad v=\begin{pmatrix}b_1\\b_2\\\vdots\\b_n\end{pmatrix}$$
Alors $u\times v$ est une matrice de taille $1\times 1$ dont l'unique coefficient est $a_1b_1+a_2b_2+\dots+a_nb_n$. Ce nombre s'appelle le *produit scalaire* des vecteurs $u$ et $v$.

## L2 p. 5
Calculer le coefficient $c_{ij}$ dans le produit $A\times B$ revient donc à calculer le produit scalaire des vecteurs formés par la $i$-ème ligne de $A$ et la $j$-ème colonne de $B$.

### 2.3. Pièges à éviter

**Premier piège. Le produit de matrices n'est pas commutatif en général.**
En effet, il se peut que $AB$ soit défini mais pas $BA$, ou que $AB$ et $BA$ soient tous deux définis mais pas de la même taille. Mais même dans le cas où $AB$ et $BA$ sont définis et de la même taille, on a en général $AB\neq BA$.

**Exemple 6.**
$$\begin{pmatrix}5&1\\3&-2\end{pmatrix}\begin{pmatrix}2&0\\4&3\end{pmatrix}=\begin{pmatrix}14&3\\-2&-6\end{pmatrix}\quad\text{mais}\quad\begin{pmatrix}2&0\\4&3\end{pmatrix}\begin{pmatrix}5&1\\3&-2\end{pmatrix}=\begin{pmatrix}10&2\\29&-2\end{pmatrix}.$$

**Deuxième piège. $AB=0$ n'implique pas $A=0$ ou $B=0$.**
Il peut arriver que le produit de deux matrices non nulles soit nul. En d'autres termes, on peut avoir $A\neq0$ et $B\neq0$ mais $AB=0$.

**Exemple 7.**
$$A=\begin{pmatrix}0&-1\\0&5\end{pmatrix}\qquad B=\begin{pmatrix}2&-3\\0&0\end{pmatrix}\quad\text{et}\quad AB=\begin{pmatrix}0&0\\0&0\end{pmatrix}.$$

**Troisième piège. $AB=AC$ n'implique pas $B=C$.** On peut avoir $AB=AC$ et $B\neq C$.

**Exemple 8.**
$$A=\begin{pmatrix}0&-1\\0&3\end{pmatrix}\quad B=\begin{pmatrix}4&-1\\5&4\end{pmatrix}\quad C=\begin{pmatrix}2&5\\5&4\end{pmatrix}\quad\text{et}\quad AB=AC=\begin{pmatrix}-5&-4\\15&12\end{pmatrix}.$$

### 2.4. Propriétés du produit de matrices

Malgré les difficultés soulevées au-dessus, le produit vérifie les propriétés suivantes :

**Proposition 2.**
1. $A(BC)=(AB)C$ : associativité du produit,
2. $A(B+C)=AB+AC$ et $(B+C)A=BA+CA$ : distributivité du produit par rapport à la somme,
3. $A\cdot0=0$ et $0\cdot A=0$.

*Démonstration.* Posons $A=(a_{ij})\in M_{n,p}(\mathbb{K})$, $B=(b_{ij})\in M_{p,q}(\mathbb{K})$ et $C=(c_{ij})\in M_{q,r}(\mathbb{K})$. Prouvons que $A(BC)=(AB)C$ en montrant que les matrices $A(BC)$ et $(AB)C$ ont les mêmes coefficients.

Le terme d'indice $(i,k)$ de la matrice $AB$ est $x_{ik}=\sum_{\ell=1}^{p}a_{i\ell}b_{\ell k}$. Le terme d'indice $(i,j)$ de la matrice $(AB)C$ est donc
$$\sum_{k=1}^{q}x_{ik}c_{kj}=\sum_{k=1}^{q}\left(\sum_{\ell=1}^{p}a_{i\ell}b_{\ell k}\right)c_{kj}.$$
Le terme d'indice $(\ell,j)$ de la matrice $BC$ est $y_{\ell j}=\sum_{k=1}^{q}b_{\ell k}c_{kj}$. Le terme d'indice $(i,j)$ de la matrice $A(BC)$ est donc
$$\sum_{\ell=1}^{p}a_{i\ell}\left(\sum_{k=1}^{q}b_{\ell k}c_{kj}\right).$$

## L2 p. 6
Comme dans $\mathbb{K}$ la multiplication est distributive et associative, les coefficients de $(AB)C$ et $A(BC)$ coïncident. Les autres démonstrations se font comme celle de l'associativité. □

### 2.5. La matrice identité

La matrice carrée suivante s'appelle la *matrice identité* :
$$I_n=\begin{pmatrix}1&0&\dots&0\\0&1&\dots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\dots&1\end{pmatrix}$$
Ses éléments diagonaux sont égaux à $1$ et tous ses autres éléments sont égaux à $0$. Elle se note $I_n$ ou simplement $I$. Dans le calcul matriciel, la matrice identité joue un rôle analogue à celui du nombre $1$ pour les réels. C'est l'élément neutre pour la multiplication. En d'autres termes :

**Proposition 3.**
Si $A$ est une matrice $n\times p$, alors
$$I_n\cdot A=A\quad\text{et}\quad A\cdot I_p=A.$$

*Démonstration.* Nous allons détailler la preuve. Soit $A\in M_{n,p}(\mathbb{K})$ de terme général $a_{ij}$. La matrice unité d'ordre $p$ est telle que tous les éléments de la diagonale principale sont égaux à $1$, les autres étant tous nuls. On peut formaliser cela en introduisant le symbole de Kronecker. Si $i$ et $j$ sont deux entiers, on appelle *symbole de Kronecker*, et on note $\delta_{i,j}$, le réel qui vaut $0$ si $i$ est différent de $j$, et $1$ si $i$ est égal à $j$. Donc
$$\delta_{i,j}=\begin{cases}0&\text{si } i\neq j\\1&\text{si } i=j.\end{cases}$$
Alors le terme général de la matrice identité $I_p$ est $\delta_{i,j}$ avec $i$ et $j$ entiers, compris entre $1$ et $p$.
La matrice produit $AI_p$ est une matrice appartenant à $M_{n,p}(\mathbb{K})$ dont le terme général $c_{ij}$ est donné par la formule $c_{ij}=\sum_{k=1}^{p}a_{ik}\delta_{kj}$. Dans cette somme, $i$ et $j$ sont fixés et $k$ prend toutes les valeurs comprises entre $1$ et $p$. Si $k\neq j$ alors $\delta_{kj}=0$, et si $k=j$ alors $\delta_{kj}=1$. Donc dans la somme qui définit $c_{ij}$, tous les termes correspondant à des valeurs de $k$ différentes de $j$ sont nuls et il reste donc $c_{ij}=a_{ij}\delta_{jj}=a_{ij}1=a_{ij}$. Donc les matrices $AI_p$ et $A$ ont le même terme général et sont donc égales. L'égalité $I_nA=A$ se démontre de la même façon. □

### 2.6. Puissance d'une matrice

Dans l'ensemble $M_n(\mathbb{K})$ des matrices carrées de taille $n\times n$ à coefficients dans $\mathbb{K}$, la multiplication des matrices est une opération interne : si $A,B\in M_n(\mathbb{K})$ alors $AB\in M_n(\mathbb{K})$.
En particulier, on peut multiplier une matrice carrée par elle-même : on note $A^2=A\times A$, $A^3=A\times A\times A$.
On peut ainsi définir les puissances successives d'une matrice :

**Définition 6.**
Pour tout $A\in M_n(\mathbb{K})$, on définit les puissances successives de $A$ par $A^0=I_n$ et $A^{p+1}=A^p\times A$ pour tout $p\in\mathbb{N}$. Autrement dit, $A^p=\underbrace{A\times A\times\dots\times A}_{p\text{ facteurs}}$.

## L2 p. 20
**Théorème 4.**
Une matrice $A$ de taille $n\times n$, triangulaire, est inversible si et seulement si ses éléments diagonaux sont tous non nuls.

*Démonstration.* Supposons que $A$ soit triangulaire supérieure.
- Si les éléments de la diagonale sont tous non nuls, alors la matrice $A$ est déjà sous la forme échelonnée. En multipliant chaque ligne $i$ par l'inverse de l'élément diagonal $a_{ii}$, on obtient des $1$ sur la diagonale. De ce fait, la forme échelonnée réduite de $A$ sera la matrice identité. Le théorème 3 permet de conclure que $A$ est inversible.
- Inversement, supposons qu'au moins l'un des éléments diagonaux soit nul et notons $a_{\ell\ell}$ le premier élément nul de la diagonale. En multipliant les lignes $1$ à $\ell-1$ par l'inverse de leur élément diagonal, on obtient une matrice de la forme
$$\begin{pmatrix}1&*&\cdots&&&\cdots&*\\0&\ddots&*&\cdots&&\cdots&*\\0&0&1&*&&\cdots&*\\0&\cdots&0&0&*&\cdots&*\\0&\cdots&0&0&*&\cdots&*\\\vdots&\vdots&\vdots&\cdots&0&\ddots&\vdots\\0&\cdots&&&\cdots&0&*\end{pmatrix}.$$
Il est alors clair que la colonne numéro $\ell$ de la forme échelonnée réduite ne contiendra pas de $1$ comme pivot. La forme échelonnée réduite de $A$ ne peut donc pas être $I_n$ et par le théorème 3, $A$ n'est pas inversible.

Dans le cas d'une matrice triangulaire inférieure, on utilise la transposition (qui fait l'objet de la section suivante) et on obtient une matrice triangulaire supérieure. On applique alors la démonstration ci-dessus. □

### 6.2. La transposition

Soit $A$ la matrice de taille $n\times p$
$$A=\begin{pmatrix}a_{11}&a_{12}&\dots&a_{1p}\\a_{21}&a_{22}&\dots&a_{2p}\\\vdots&\vdots&&\vdots\\a_{n1}&a_{n2}&\dots&a_{np}\end{pmatrix}.$$

**Définition 10.**
On appelle *matrice transposée* de $A$ la matrice $A^T$ de taille $p\times n$ définie par :
$$A^T=\begin{pmatrix}a_{11}&a_{21}&\dots&a_{n1}\\a_{12}&a_{22}&\dots&a_{n2}\\\vdots&\vdots&&\vdots\\a_{1p}&a_{2p}&\dots&a_{np}\end{pmatrix}.$$

Autrement dit : le coefficient à la place $(i,j)$ de $A^T$ est $a_{ji}$. Ou encore la $i$-ème ligne de $A$ devient la $i$-ème colonne de $A^T$ (et réciproquement la $j$-ème colonne de $A^T$ est la $j$-ème ligne de $A$).

**Notation :** La transposée de la matrice $A$ se note aussi souvent ${}^tA$.

## L2 p. 21
**Exemple 19.**
$$\begin{pmatrix}1&2&3\\4&5&-6\\-7&8&9\end{pmatrix}^T=\begin{pmatrix}1&4&-7\\2&5&8\\3&-6&9\end{pmatrix}$$
$$\begin{pmatrix}0&3\\1&-5\\-1&2\end{pmatrix}^T=\begin{pmatrix}0&1&-1\\3&-5&2\end{pmatrix}\qquad(1\quad-2\quad5)^T=\begin{pmatrix}1\\-2\\5\end{pmatrix}$$

L'opération de transposition obéit aux règles suivantes :

**Théorème 5.**
1. $(A+B)^T=A^T+B^T$
2. $(\alpha A)^T=\alpha A^T$
3. $(A^T)^T=A$
4. $\boxed{(AB)^T=B^TA^T}$
5. Si $A$ est inversible, alors $A^T$ l'est aussi et on a $(A^T)^{-1}=(A^{-1})^T$.

Notez bien l'inversion : $(AB)^T=B^TA^T$, comme pour $(AB)^{-1}=B^{-1}A^{-1}$.

### 6.3. La trace

Dans le cas d'une matrice carrée de taille $n\times n$, les éléments $a_{11},a_{22},\dots,a_{nn}$ sont appelés les *éléments diagonaux*.
Sa *diagonale principale* est la diagonale $(a_{11},a_{22},\dots,a_{nn})$.
$$\begin{pmatrix}a_{11}&a_{12}&\dots&a_{1n}\\a_{21}&a_{22}&\dots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{n1}&a_{n2}&\dots&a_{nn}\end{pmatrix}$$

**Définition 11.**
La *trace* de la matrice $A$ est le nombre obtenu en additionnant les éléments diagonaux de $A$. Autrement dit,
$$\boxed{\operatorname{tr}A=a_{11}+a_{22}+\dots+a_{nn}.}$$

**Exemple 20.**
- Si $A=\begin{pmatrix}2&1\\0&5\end{pmatrix}$, alors $\operatorname{tr}A=2+5=7$.
- Pour $B=\begin{pmatrix}1&1&2\\5&2&8\\11&0&-10\end{pmatrix}$, $\operatorname{tr}B=1+2-10=-7$.

**Théorème 6.**
Soient $A$ et $B$ deux matrices $n\times n$. Alors :
1. $\operatorname{tr}(A+B)=\operatorname{tr}A+\operatorname{tr}B$,
2. $\operatorname{tr}(\alpha A)=\alpha\operatorname{tr}A$ pour tout $\alpha\in\mathbb{K}$,
3. $\operatorname{tr}(A^T)=\operatorname{tr}A$,
4. $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.

## L3 p. 1
Christophe Bertault — Mathématiques en MPSI

# MATRICES ET SYSTÈMES LINÉAIRES

Dans ce chapitre, $\mathbb K$ est l'un des ensembles $\mathbb R$ ou $\mathbb C$ et $n,p,q,r,s$ sont des entiers naturels non nuls.

## 1 Matrices et opérations sur les matrices

### 1.1 Matrices, addition matricielle et multiplication par un scalaire

**Définition (Matrice, coefficients, lignes, colonnes)**
- **Matrice :** On appelle *matrice de taille $n\times p$ à coefficients dans $\mathbb K$* toute famille $A=(a_{ij})_{1\le i\le n,\,1\le j\le p}$ de $np$ éléments de $\mathbb K$ indexée par $[\![1,n]\!]\times[\![1,p]\!]$, souvent notée $\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1p}\\a_{21}&a_{22}&\cdots&a_{2p}\\\vdots&\vdots&&\vdots\\a_{n1}&a_{n2}&\cdots&a_{np}\end{pmatrix}$.
  Pour tout $(i,j)\in[\![1,n]\!]\times[\![1,p]\!]$, $a_{ij}$ est appelé le *coefficient de $A$ de position $(i,j)$*, la matrice $C_j(A)=\begin{pmatrix}a_{1j}\\\vdots\\a_{nj}\end{pmatrix}$ est appelée la *$j$ème colonne de $A$* et la matrice $L_i(A)=(a_{i1}\ \cdots\ a_{ip})$ sa *$i$ème ligne*.
- **Formes particulières :** L'ensemble $\mathbb K^{[\![1,n]\!]\times[\![1,p]\!]}$ des matrices de taille $n\times p$ à coefficients dans $\mathbb K$ est noté $\mathcal M_{n,p}(\mathbb K)$.
  - Pour $n=p$, on parle de *matrices carrées de taille $n$* et la notation simplifiée $\mathcal M_n(\mathbb K)$ est préférée. La famille $(a_{11},a_{22},\dots,a_{nn})$ est appelée *diagonale de $A$*.
  - Pour $p=1$, on parle de *matrices colonnes de taille $n$*, et pour $n=1$, de *matrices lignes de taille $p$*.
- **Matrice nulle :** La matrice de taille $n\times p$ dont tous les coefficients sont nuls est appelée la *matrice nulle de $\mathcal M_{n,p}(\mathbb K)$* et notée $0$ — ou $0_{n,p}$ si on a besoin de précision.

On utilise le plus possible la lettre $i$ pour désigner les lignes et la lettre $j$ pour les colonnes. Souvent, les matrices sont notées en majuscules ($A$) et les coefficients associés en minuscules ($a_{ij}$), mais on note aussi parfois $A_{ij}$ les coefficients.

**Définition (Addition matricielle et multiplication par un scalaire)** Pour tous $A,B\in\mathcal M_{n,p}(\mathbb K)$ et $\lambda,\mu\in\mathbb K$, on pose :
$$\lambda A+\mu B=\begin{pmatrix}\lambda a_{11}+\mu b_{11}&\cdots&\lambda a_{1p}+\mu b_{1p}\\\vdots&&\vdots\\\lambda a_{n1}+\mu b_{n1}&\cdots&\lambda a_{np}+\mu b_{np}\end{pmatrix}.$$
Une telle matrice est appelée une *combinaison linéaire de $A$ et $B$*.

Le mot *scalaire* signifie « nombre réel ou complexe ». On qualifie ainsi un nombre quand il intervient en tant que facteur multiplicateur devant une autre quantité, ici une matrice.

**Exemple** $3\begin{pmatrix}2&1\\0&4\end{pmatrix}-2\begin{pmatrix}1&1\\-2&3\end{pmatrix}=\begin{pmatrix}4&1\\4&6\end{pmatrix}$.

**Définition (Matrices élémentaires)** Pour tous $i,j\in[\![1,n]\!]\times[\![1,p]\!]$, on note souvent $E_{ij}$ la matrice de $\mathcal M_{n,p}(\mathbb K)$ dont tous les coefficients sont nuls à l'exception du coefficient de position $(i,j)$, égal à $1$. Ces matrices sont appelées les *matrices élémentaires de $\mathcal M_{n,p}(\mathbb K)$*.

Les matrices élémentaires de $\mathcal M_{2,3}(\mathbb R)$ sont :
$$E_{11}=\begin{pmatrix}1&0&0\\0&0&0\end{pmatrix},\ E_{21}=\begin{pmatrix}0&0&0\\1&0&0\end{pmatrix},\ E_{12}=\begin{pmatrix}0&1&0\\0&0&0\end{pmatrix},\ E_{22}=\begin{pmatrix}0&0&0\\0&1&0\end{pmatrix},\ E_{13}=\begin{pmatrix}0&0&1\\0&0&0\end{pmatrix}\ \text{et}\ E_{23}=\begin{pmatrix}0&0&0\\0&0&1\end{pmatrix}.$$
et toute matrice $M\in\mathcal M_{2,3}(\mathbb R)$ est combinaison linéaire de matrices élémentaires :
$$M=\begin{pmatrix}m_{11}&m_{12}&m_{13}\\m_{21}&m_{22}&m_{23}\end{pmatrix}=m_{11}\begin{pmatrix}1&0&0\\0&0&0\end{pmatrix}+m_{21}\begin{pmatrix}0&0&0\\1&0&0\end{pmatrix}+m_{12}\begin{pmatrix}0&1&0\\0&0&0\end{pmatrix}+\ldots=\sum_{1\le i\le2,\,1\le j\le3}m_{ij}E_{ij}.$$
Plus généralement, pour toute matrice $M\in\mathcal M_{n,p}(\mathbb K)$ : $M=\sum_{1\le i\le n,\,1\le j\le p}m_{ij}E_{ij}$.

## L3 p. 2
### 1.2 Produit matriciel

**Définition (Produit matriciel)** Pour tous $A\in\mathcal M_{p,q}(\mathbb K)$ et $B\in\mathcal M_{q,r}(\mathbb K)$, on note $A\times B$ ou $AB$ la matrice de $\mathcal M_{p,r}(\mathbb K)$ définie pour tous $i\in[\![1,p]\!]$ et $j\in[\![1,r]\!]$ par la relation :
$$(AB)_{ij}=\sum_{k=1}^q a_{ik}b_{kj}.$$
[FIGURE p.2 : schéma « Produit et somme » : la ligne 1 de A = (a11 … a1q) et la colonne 1 de B = (b11 … bq1), encadrées et fléchées, donnent le coefficient Σ_{k=1}^q a1k bk1 en position (1,1) de la matrice produit (coins : Σ a1k bkr, Σ apk bk1, Σ apk bkr)]

**Exemple** $\begin{pmatrix}2&1\\1&3\\2&0\end{pmatrix}\times\begin{pmatrix}1&0&1\\2&-1&3\end{pmatrix}=\begin{pmatrix}4&-1&5\\7&-3&10\\2&0&2\end{pmatrix}$.

**Attention !**
- Le produit de deux matrices n'est défini qu'en cas de *compatibilité des formats* :
  Matrice de taille $p\times q$ $\times$ Matrice de taille $q\times r$ $=$ Matrice de taille $p\times r$
  **Deux cas particuliers importants :**
  - Le produit de deux matrices carrées de taille $n$ est encore une matrice carrée de taille $n$. On dit que $\mathcal M_n(\mathbb K)$ est *stable par produit*.
  - Le produit d'une matrice de taille $n\times p$ par une colonne de taille $p$ est une colonne de taille $n$.
- Le produit matriciel n'est pas commutatif — même en cas de compatibilité des formats ! Par exemple :
  $$\begin{pmatrix}0&1\\0&1\end{pmatrix}\begin{pmatrix}0&0\\1&0\end{pmatrix}=\begin{pmatrix}1&0\\1&0\end{pmatrix}\ne\begin{pmatrix}0&0\\0&1\end{pmatrix}=\begin{pmatrix}0&0\\1&0\end{pmatrix}\begin{pmatrix}0&1\\0&1\end{pmatrix}.$$
- Un produit de matrices peut être nul sans qu'aucune d'entre elles le soit. Par exemple : $\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}1&1\\0&0\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}$.

Si le résultat suivant paraît minuscule, il est fondamental en pratique.

**Théorème (Profitons des lignes et des colonnes)** Soient $A\in\mathcal M_{n,p}(\mathbb K)$, $B\in\mathcal M_{q,r}(\mathbb K)$, $i\in[\![1,n]\!]$ et $j\in[\![1,p]\!]$.
$$A\times\begin{pmatrix}0\\\vdots\\1\\\vdots\\0\end{pmatrix}=C_j(A)\quad(j\text{ème colonne de }A)\qquad(0\ \cdots\ 1\ \cdots\ 0)\times A=L_i(A)\quad(i\text{ème ligne de }A).$$
(le $1$ de la colonne est en « Position $j$ », celui de la ligne en « Position $i$ »)
Plus généralement, pour tout $X\in\mathcal M_{p,1}(\mathbb K)$ : $AX=\sum_{j=1}^p x_jC_j(A)$.
Un produit matriciel quelconque gagne enfin souvent à être effectué colonne par colonne :
$$AB=\big(A\,C_1(B)\ \cdots\ A\,C_r(B)\big).$$

**Exemple** $\begin{pmatrix}1&3\\2&4\end{pmatrix}\begin{pmatrix}5\\6\end{pmatrix}=5\begin{pmatrix}1\\2\end{pmatrix}+6\begin{pmatrix}3\\4\end{pmatrix}$ et $\begin{pmatrix}1&3\\2&4\end{pmatrix}\begin{pmatrix}5&1\\0&1\end{pmatrix}=\begin{pmatrix}5.1&1+3\\5.2&2+4\end{pmatrix}=\begin{pmatrix}5&4\\10&6\end{pmatrix}$.

Par convention, quand une matrice contient beaucoup de zéros, on omet souvent de les noter par souci de lisibilité.

**Théorème (Propriétés du produit matriciel, matrice identité)**
- **Associativité :** Pour tous $A\in\mathcal M_{p,q}(\mathbb K)$, $B\in\mathcal M_{q,r}(\mathbb K)$, $C\in\mathcal M_{r,s}(\mathbb K)$ : $(AB)C=A(BC)$.
- **Bilinéarité :** Pour tous $A,B\in\mathcal M_{p,q}(\mathbb K)$, $C,D\in\mathcal M_{q,r}(\mathbb K)$ et $\lambda,\mu\in\mathbb K$ :
  $(\lambda A+\mu B)C=\lambda AC+\mu BC$ et $B(\lambda C+\mu D)=\lambda BC+\mu BD$.
- **Élément neutre :** On appelle *matrice identité (de taille $n$)* la matrice carrée $I_n=\begin{pmatrix}1&&\\&\ddots&\\&&1\end{pmatrix}$.
  Pour tout $A\in\mathcal M_{n,p}(\mathbb K)$ : $I_nA=AI_p=A$.

## L3 p. 3
**Démonstration** Pour l'associativité, soit $(i,j)\in[\![1,p]\!]\times[\![1,s]\!]$.
$$\begin{aligned}\big((AB)C\big)_{ij}&=\sum_{l=1}^r(AB)_{il}c_{lj}=\sum_{l=1}^r\Big(\sum_{k=1}^qa_{ik}b_{kl}\Big)c_{lj}=\sum_{l=1}^r\sum_{k=1}^qa_{ik}b_{kl}c_{lj}=\sum_{k=1}^q\sum_{l=1}^ra_{ik}b_{kl}c_{lj}\\&=\sum_{k=1}^qa_{ik}\Big(\sum_{l=1}^rb_{kl}c_{lj}\Big)=\sum_{k=1}^qa_{ik}(BC)_{kj}=\big(A(BC)\big)_{ij}.\end{aligned}$$ ∎

**Exemple** Soit $A\in\mathcal M_n(\mathbb K)$. Si on note $s$ la somme de tous les éléments de $A$ et $J$ la matrice carrée de taille $n$ dont tous les coefficients sont égaux à $1$, un simple calcul montre que $JAJ=sJ$.

On l'a dit plus haut, $\mathcal M_n(\mathbb K)$ est stable par produit, donc toute matrice carrée peut être multipliée par elle-même autant de fois qu'on veut. Pour tout $A\in\mathcal M_n(\mathbb K)$, on peut ainsi parler des *puissances de $A$* :
$$A^0=I_n\quad\text{et}\quad A^k=\underbrace{A\times\ldots\times A}_{k\text{ termes}}\quad\text{pour tout }k\in\mathbb N^*.$$

**Exemple** Si on note $J$ la matrice $\begin{pmatrix}1&\cdots&1\\\vdots&\ddots&\vdots\\1&\cdots&1\end{pmatrix}$ carrée de taille $n$, alors pour tout $k\in\mathbb N^*$ : $J^k=n^{k-1}J$.

**Démonstration** Remarquer que $J^2=nJ$, puis raisonner par récurrence.

**Définition (Matrice nilpotente)** Soit $A\in\mathcal M_n(\mathbb K)$. On dit que $A$ est *nilpotente* si $A^p=0$ pour un certain $p\in\mathbb N^*$. Le plus petit entier $p$ pour laquelle cette relation est vraie est appelé l'*indice de nilpotence de $A$*.

**Exemple** La matrice $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ est nilpotente car $\begin{pmatrix}0&1\\0&0\end{pmatrix}^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}$. A fortiori, pour tout $k\ge2$ : $\begin{pmatrix}0&1\\0&0\end{pmatrix}^k=\begin{pmatrix}0&0\\0&0\end{pmatrix}$.

**Théorème (Formule du binôme et formule $A^k-B^k$)** Soient $A,B\in\mathcal M_n(\mathbb K)$. On suppose que $A$ et $B$ commutent, i.e. que $AB=BA$.
$$(A+B)^k=\sum_{i=0}^k\binom kiA^iB^{k-i}\quad(\textit{formule du binôme})\quad\text{et}\quad A^k-B^k=(A-B)\sum_{i=0}^{k-1}A^iB^{k-i-1}.$$

**Démonstration** Même preuve qu'en début d'année avec des réels. ∎

**Attention !** L'hypothèse selon laquelle $A$ et $B$ commutent est essentielle, c'est déjà très clair pour $k=2$ :
$$(A+B)^2=(A+B)(A+B)=A^2+AB+BA+B^2\overset{AB=BA}{=}A^2+2AB+B^2$$
et
$$(A+B)(A-B)=A^2-AB+BA-B^2\overset{AB=BA}{=}A^2-B^2.$$

**Exemple** On pose $A=\begin{pmatrix}1&1&2\\0&1&0\\0&0&1\end{pmatrix}$. Pour tout $k\in\mathbb N$ : $A^k=\begin{pmatrix}1&k&2k\\0&1&0\\0&0&1\end{pmatrix}$.
La technique de cet exemple n'a rien d'universel, elle marche seulement pour les matrices $\begin{pmatrix}a&\times&\cdots&\times\\&a&\ddots&\vdots\\&&\ddots&\times\\&&&a\end{pmatrix}$ ou $\begin{pmatrix}a&&&\\\times&a&&\\\vdots&\ddots&\ddots&\\\times&\cdots&\times&a\end{pmatrix}$ avec le même $a$ partout sur la diagonale.

**Démonstration** Écrivons $A=I_3+N$ avec $N=\begin{pmatrix}0&1&2\\0&0&0\\0&0&0\end{pmatrix}$. Les matrices $I_3$ et $N$ commutent car $I_3$ commute avec toute matrice carrée de taille 3. En outre, $N$ est nilpotente car $N^2=0$, donc $N^i=0$ pour tout $i\ge2$. Finalement, pour tout $k\in\mathbb N$ : $A^k=\sum_{i=0}^k\binom kiI_3^iN^{k-i}=I_3+kN=\begin{pmatrix}1&k&2k\\0&1&0\\0&0&1\end{pmatrix}$.

**Théorème (Produit par blocs)** Soient $A,B,C,D,A',B',C',D'$ des MATRICES à coefficients dans $\mathbb K$ de tailles indiquées ci-dessous.
$$\begin{pmatrix}A&C\\B&D\end{pmatrix}\times\begin{pmatrix}A'&C'\\B'&D'\end{pmatrix}=\begin{pmatrix}AA'+CB'&AC'+CD'\\BA'+DB'&BC'+DD'\end{pmatrix}$$
[FIGURE p.3 : doubles flèches donnant les tailles des blocs : première matrice, lignes p et p', colonnes q et q' ; seconde matrice, lignes q et q', colonnes r et r']

En résumé, tout se passe avec les blocs comme si chacun d'entre eux était un scalaire.

**Exemple** Pour tous $A,B,C,D\in\mathcal M_n(\mathbb K)$ : $\begin{pmatrix}A&C\\B&D\end{pmatrix}\begin{pmatrix}I_n&0\\-I_n&0\end{pmatrix}=\begin{pmatrix}A-C&0\\B-D&0\end{pmatrix}$ et $\begin{pmatrix}0&-I_n\\I_n&0\end{pmatrix}\begin{pmatrix}A&C\\B&D\end{pmatrix}=\begin{pmatrix}-B&-D\\A&C\end{pmatrix}$.

## L3 p. 4
### 1.3 Transposition

**Définition (Transposée)** Soit $A\in\mathcal M_{n,p}(\mathbb K)$. On appelle *transposée de $A$* la matrice $(a_{ji})_{1\le i\le p,\,1\le j\le n}$ de $\mathcal M_{p,n}(\mathbb K)$, notée $A^\top$ ou ${}^tA$.

**Exemple** $\begin{pmatrix}3&0&1\\5&2&7\end{pmatrix}^\top=\begin{pmatrix}3&5\\0&2\\1&7\end{pmatrix}$ et pour tous $\lambda_1,\dots,\lambda_n\in\mathbb C$ : $\begin{pmatrix}\lambda_1\\\vdots\\\lambda_n\end{pmatrix}^\top=(\lambda_1\ \cdots\ \lambda_n)$.

**Théorème (Propriétés de la transposition)**
- **Linéarité :** Pour tous $A,B\in\mathcal M_{n,p}(\mathbb K)$ et $\lambda,\mu\in\mathbb K$ : $(\lambda A+\mu B)^\top=\lambda A^\top+\mu B^\top$.
- **Involutivité :** Pour tous $A\in\mathcal M_{n,p}(\mathbb K)$ : $(A^\top)^\top=A$.
- **Effet sur un produit :** Pour tous $A\in\mathcal M_{p,q}(\mathbb K)$ et $B\in\mathcal M_{q,r}(\mathbb K)$ : $(AB)^\top=B^\top A^\top$.

**Démonstration** Seule l'assertion sur le produit mérite une preuve. Pour tout $(i,j)\in[\![1,r]\!]\times[\![1,p]\!]$ :
$$\big((AB)^\top\big)_{ij}=(AB)_{ji}=\sum_{k=1}^qa_{jk}b_{ki}=\sum_{k=1}^qb_{ki}a_{jk}=\sum_{k=1}^q(B^\top)_{ik}(A^\top)_{kj}=(B^\top A^\top)_{ij}.$$ ∎

**Définition (Matrice symétrique/antisymétrique)** Soit $A\in\mathcal M_n(\mathbb K)$. On dit que $A$ est *symétrique* si $A^\top=A$ et *antisymétrique* si $A^\top=-A$.
L'ensemble des matrices symétriques (resp. antisymétriques) de $\mathcal M_n(\mathbb K)$ est noté $\mathcal S_n(\mathbb K)$ (resp. $\mathcal A_n(\mathbb K)$).

**Exemple** $\begin{pmatrix}1&2&3\\2&5&0\\3&0&6\end{pmatrix}$ est symétrique et $\begin{pmatrix}0&1&-5\\-1&0&2\\5&-2&0\end{pmatrix}$ est antisymétrique.
(annotation fléchée : « Diagonale nulle car tout coefficient diagonal est égal à son opposé. »)

### 1.4 Matrices diagonales et triangulaires

**Définition (Matrice diagonale, matrice scalaire, matrice triangulaire)**
- **Matrice diagonale :** Une matrice carrée est dite *diagonale* si ses coefficients non diagonaux sont tous nuls.
  En particulier, les matrices $\lambda I_n$, $\lambda$ décrivant $\mathbb K$, sont appelées *matrices scalaires*.
- **Matrice triangulaire :** Une matrice carrée $A\in\mathcal M_n(\mathbb K)$ est dite *triangulaire supérieure* si ses coefficients situés strictement en-dessous de la diagonale sont nuls, i.e. si pour tous $i,j\in[\![1,n]\!]$ : $j<i\implies a_{ij}=0$.
  On définit de façon analogue la notion de *matrice triangulaire inférieure*.
  Matrice triangulaire supérieure : $\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\&a_{22}&\cdots&a_{2n}\\&&\ddots&\vdots\\&&&a_{nn}\end{pmatrix}$ ; matrice triangulaire inférieure : $\begin{pmatrix}a_{11}&&&\\a_{21}&a_{22}&&\\\vdots&\vdots&\ddots&\\a_{n1}&a_{n2}&\cdots&a_{nn}\end{pmatrix}$.

Les matrices diagonales sont les matrices qui sont à la fois triangulaires supérieures et triangulaires inférieures.

Pour tous $\alpha_1,\dots,\alpha_n\in\mathbb K$, on note souvent $\mathrm{diag}(\alpha_1,\dots,\alpha_n)$ la matrice $\begin{pmatrix}\alpha_1&&\\&\ddots&\\&&\alpha_n\end{pmatrix}$. Par exemple : $I_n=\mathrm{diag}(1,\dots,1)$.
Pour tous $\alpha_1,\dots,\alpha_n,\beta_1,\dots,\beta_n,\lambda\in\mathbb K$ :
$$\lambda\,\mathrm{diag}(\alpha_1,\dots,\alpha_n)+\mathrm{diag}(\beta_1,\dots,\beta_n)=\mathrm{diag}(\lambda\alpha_1+\beta_1,\dots,\lambda\alpha_n+\beta_n)$$
$$\text{et}\quad\mathrm{diag}(\alpha_1,\dots,\alpha_n)\times\mathrm{diag}(\beta_1,\dots,\beta_n)=\mathrm{diag}(\alpha_1\beta_1,\dots,\alpha_n\beta_n).$$
Ces identités se généralisent en partie aux matrices triangulaires de la façon suivante.

**Théorème (Combinaisons linéaires et produit de matrices triangulaires)** Soient $A,B\in\mathcal M_n(\mathbb K)$ triangulaires supérieures (resp. inférieures) et $\lambda,\mu\in\mathbb K$. Les matrices $\lambda A+\mu B$ et $AB$ sont alors triangulaires supérieures (resp. inférieures). En outre, pour tout $i\in[\![1,n]\!]$ : $(AB)_{ii}=a_{ii}b_{ii}$.

## L4 p. 2
# Calcul matriciel et systèmes linéaires (19)

Dans tout le chapitre, $n$ et $p$ désignent des éléments de $\mathbb N$, et $\mathbb K$ désigne $\mathbb R$ ou $\mathbb C$.

## I Matrices
### 1 Définitions

**Définition 1.** On appelle **matrice** à $n$ lignes et $p$ colonnes à coefficients dans $\mathbb K$, toute famille $A=(a_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}$ d'éléments de $\mathbb K$ indexée par $[\![1,n]\!]\times[\![1,p]\!]$. Une telle matrice $A$ est dite de **taille** $(n,p)$.

**Remarque** Une matrice $A=(a_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}$, ou encore $A=(a_{i,j})_{\substack{1\leqslant i\leqslant n\\1\leqslant j\leqslant p}}$, peut être visualisée sous la forme d'un tableau à $n$ lignes et $p$ colonnes, le coefficient $a_{i,j}$ étant celui situé à la ligne $i$ et à la colonne $j$, et appelé **coefficient d'indice** $(i,j)$ :
$$A=\begin{pmatrix}a_{1,1}&a_{1,2}&\dots&a_{1,j}&\dots&a_{1,p}\\a_{2,1}&a_{2,2}&\dots&a_{2,j}&\dots&a_{2,p}\\\vdots&\vdots&&\vdots&&\vdots\\a_{i,1}&a_{i,2}&\dots&a_{i,j}&\dots&a_{i,p}\\\vdots&\vdots&&\vdots&&\vdots\\a_{n,1}&a_{n,2}&\dots&a_{n,j}&\dots&a_{n,p}\end{pmatrix}.$$
Le coefficient d'indice $(i,j)$ d'une matrice $A$ pourra être noté $[A]_{i,j}$.

**Notations, terminologie**
- On note $\mathcal M_{n,p}(\mathbb K)$ l'ensemble des matrices de taille $(n,p)$ à coefficients dans $\mathbb K$.
- On appelle **matrice ligne** toute matrice à une seule ligne, i.e. tout élément de $\mathcal M_{1,p}(\mathbb K)$, et **matrice colonne** toute matrice à une seule colonne, i.e. tout élément de $\mathcal M_{n,1}(\mathbb K)$.
- On appelle **matrice carrée** toute matrice ayant autant de lignes que de colonnes ; on note $\mathcal M_n(\mathbb K)$ l'ensemble des matrices carrées de taille $n$ à coefficients dans $\mathbb K$.

## L4 p. 3
**Remarque** Si $n=0$ ou $p=0$, alors une matrice de taille $(n,p)$ ne contient aucun coefficient, elle est vide. Dans la suite du chapitre, on prendra $n$ et $p$ non nuls.

**Définition 2.** Soit $A\in\mathcal M_{n,p}(\mathbb K)$. Pour $(i,j)\in[\![1,n]\!]\times[\![1,p]\!]$ :
- on appelle **$i$-ème ligne** de $A$ l'élément $\begin{pmatrix}a_{i,1}&\cdots&a_{i,p}\end{pmatrix}$ de $\mathcal M_{1,p}(\mathbb K)$ ;
- on appelle **$j$-ème colonne** de $A$ l'élément $\begin{pmatrix}a_{1,j}\\\vdots\\a_{n,j}\end{pmatrix}$ de $\mathcal M_{n,1}(\mathbb K)$.

**Ex. 1.** La matrice $A=\begin{pmatrix}0&1&-1&4\\2&2&6&8\\3&6&11&12\end{pmatrix}$ appartient à $\mathcal M_{3,4}(\mathbb R)$. Sa première ligne et sa troisième colonne sont respectivement $\begin{pmatrix}0&1&-1&4\end{pmatrix}\in\mathcal M_{1,4}(\mathbb R)$ et $\begin{pmatrix}-1\\6\\11\end{pmatrix}\in\mathcal M_{3,1}(\mathbb R)$.

**Définition 3.** Pour $A\in\mathcal M_{n,p}(\mathbb K)$, on appelle **matrice extraite** de $A$, ou **sous-matrice** de $A$, toute matrice obtenue en supprimant certaines lignes et certaines colonnes de $A$.

**Ex. 2.** La matrice $\begin{pmatrix}1&3\\4&6\\10&12\end{pmatrix}$ est la matrice extraite de $\begin{pmatrix}\boxed1&2&\boxed3\\\boxed4&5&\boxed6\\7&8&9\\\boxed{10}&11&\boxed{12}\end{pmatrix}$ obtenue en supprimant la ligne 3 et la colonne 2.

**Remarque** Par abus de notation, une sous-matrice de $A$ est parfois vue comme une sous-famille de $A$, de la forme $(a_{i,j})_{(i,j)\in I\times J}$, avec $I\subset[\![1,n]\!]$ et $J\subset[\![1,p]\!]$ non vides. Ainsi, l'exemple précédent a considéré la sous-matrice $(a_{i,j})_{(i,j)\in\{1,2,4\}\times\{1,3\}}$.

### 2 Addition, multiplication par un scalaire

**Définition 4.** Soit $A=(a_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}$ et $B=(b_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}$ deux matrices de $\mathcal M_{n,p}(\mathbb K)$, et $\lambda\in\mathbb K$. On note $A+B$ et $\lambda A$ les matrices de taille $(n,p)$ dont les coefficients d'indice $(i,j)$ valent respectivement $a_{i,j}+b_{i,j}$ et $\lambda\,a_{i,j}$.

**Remarques**
- L'addition des matrices est une loi de composition interne qui munit $\mathcal M_{n,p}(\mathbb K)$ d'une structure de groupe commutatif :
  - l'associativité et la commutativité viennent des même propriétés de l'addition sur $\mathbb K$ ;

## L4 p. 4
- l'élément neutre pour l'addition est la **matrice nulle**, i.e. la matrice dont tous les coefficients sont nuls ; cette matrice sera simplement notée $0$ dans la suite, voire $0_{\mathcal M_{n,p}(\mathbb K)}$ si l'on souhaite préciser sa taille ;
  - l'opposé d'une matrice $A$, noté $-A$, est la matrice dont le coefficient d'indice $(i,j)$ vaut $-a_{i,j}$ ; avec la définition ci-dessus de la multiplication d'une matrice par un scalaire, on constate qu'il s'agit également de la matrice $(-1)A$.
- Étant donné $A_1,\dots,A_\ell$ dans $\mathcal M_{n,p}(\mathbb K)$ et $\lambda_1,\dots,\lambda_\ell$ des scalaires, on pourra considérer la matrice $A=\sum_{k=1}^{\ell}\lambda_kA_k$ ; on dit que $A$ est **combinaison linéaire** des matrices $A_1,\dots,A_\ell$.

**Matrices élémentaires**
Pour alléger les écritures, on utilise dans la suite le **symbole de Kronecker** $\delta_{i,j}=\begin{cases}1&\text{si }i=j\\0&\text{sinon.}\end{cases}$

**Définition 5.** On se place dans $\mathcal M_{n,p}(\mathbb K)$. Pour $(i,j)\in[\![1,n]\!]\times[\![1,p]\!]$, on note $E_{i,j}$ la matrice dont le coefficient d'indice $(k,\ell)$ vaut $\delta_{i,k}\delta_{j,\ell}$, autrement dit la matrice dont tous les coefficients sont nuls sauf celui d'indice $(i,j)$ qui vaut 1. Une telle matrice est appelée **matrice élémentaire**.
$$E_{i,j}=\begin{pmatrix}&&&0&&&\\&(0)&&\vdots&&(0)&\\&&&0&&&\\0&\cdots\ \cdots&0&1&0&\cdots&0\\&&&0&&&\\&(0)&&\vdots&&(0)&\\&&&0&&&\end{pmatrix}\begin{matrix}\leftarrow\text{ligne }i\end{matrix}\quad(\uparrow\text{colonne }j)$$
[FIGURE p.4 : matrice élémentaire $E_{i,j}$ annotée par des flèches « ligne i » (à droite) et « colonne j » (en dessous)]

**Ex. 3.** Dans $\mathcal M_2(\mathbb K)$, il y a quatre matrices élémentaires :
$$E_{1,1}=\begin{pmatrix}1&0\\0&0\end{pmatrix};\ E_{2,1}=\begin{pmatrix}0&0\\1&0\end{pmatrix};\ E_{1,2}=\begin{pmatrix}0&1\\0&0\end{pmatrix}\ \text{et}\ E_{2,2}=\begin{pmatrix}0&0\\0&1\end{pmatrix}.$$

**Ex. 4.** Dans $\mathcal M_{3,1}(\mathbb K)$, il y a trois matrices élémentaires :
$$E_{1,1}=\begin{pmatrix}1\\0\\0\end{pmatrix};\quad E_{2,1}=\begin{pmatrix}0\\1\\0\end{pmatrix}\quad\text{et}\quad E_{3,1}=\begin{pmatrix}0\\0\\1\end{pmatrix}.$$

**Ex. 5.** Dans $\mathcal M_{1,3}(\mathbb K)$, il y a trois matrices élémentaires :
$$E_{1,1}=\begin{pmatrix}1&0&0\end{pmatrix};\quad E_{1,2}=\begin{pmatrix}0&1&0\end{pmatrix}\quad\text{et}\quad E_{1,3}=\begin{pmatrix}0&0&1\end{pmatrix}.$$

**Ex. 6.** Pour $n\in\mathbb N^*$, on a $\sum_{k=1}^{n}E_{k,k}^{(n,n)}=\begin{pmatrix}1&&(0)\\&\ddots&\\(0)&&1\end{pmatrix}$ ; c'est la matrice carrée de taille $n$ dont les coefficients diagonaux valent 1, et les autres 0. On l'appelle **matrice identité de taille $n$** et on la note $I_n$.

## L4 p. 5
**Remarque** La notation $E_{i,j}$ nécessite qu'il n'y ait pas d'ambiguïté quant à la taille des matrices considérées. En cas de risque de confusion, on notera $E_{i,j}^{(n,p)}$ la matrice élémentaire d'indice $(i,j)$ dans $\mathcal M_{n,p}(\mathbb K)$.

Le résultat suivant est immédiat.

**Proposition 1.** Toute matrice $A=(a_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}$ s'écrit comme combinaison linéaire des matrices élémentaires. Plus explicitement :
$$A=\sum_{\substack{1\leqslant i\leqslant n\\1\leqslant j\leqslant p}}a_{i,j}E_{i,j}.$$

### 3 Produit matriciel

**Définition 6 (Produit matriciel).** Étant donné $A=(a_{i,j})_{\substack{1\leqslant i\leqslant n\\1\leqslant j\leqslant p}}\in\mathcal M_{n,p}(\mathbb K)$ et $B=(b_{i,j})_{\substack{1\leqslant i\leqslant p\\1\leqslant j\leqslant q}}\in\mathcal M_{p,q}(\mathbb K)$, on appelle **produit** $AB$ l'élément de $\mathcal M_{n,q}(\mathbb K)$ dont le coefficient d'indice $(i,j)$ vaut :
$$[AB]_{i,j}=\sum_{k=1}^{p}a_{i,k}\,b_{k,j}.$$

Dans le calcul du coefficient d'indice $(i,j)$ de la matrice $AB$ interviennent les coefficients de la $i$-ème ligne de $A$ et ceux de la $j$-ème colonne de $B$, ce que l'on peut visualiser de la façon suivante :

[FIGURE p.5 : schéma du produit matriciel : $B$ (p×q) en haut, colonne $j$ ($b_{1,j},\dots,b_{k,j},\dots,b_{p,j}$) encadrée ; $A$ (n×p) à gauche, ligne $i$ ($a_{i,1},\dots,a_{i,k},\dots,a_{i,p}$) encadrée ; deux flèches convergent vers le coefficient encadré $\sum_{k=1}^{p}a_{i,k}b_{k,j}$ de la matrice produit]

## L4 p. 6
**Ex. 7.** Si $A=\begin{pmatrix}1&2&3\end{pmatrix}\in\mathcal M_{1,3}(\mathbb R)$ et $B=\begin{pmatrix}1\\2\\3\end{pmatrix}\in\mathcal M_{3,1}(\mathbb R)$, alors :
$$AB=\begin{pmatrix}14\end{pmatrix}\in\mathcal M_1(\mathbb R)\quad\text{et}\quad BA=\begin{pmatrix}1&2&3\\2&4&6\\3&6&9\end{pmatrix}\in\mathcal M_3(\mathbb R).$$

**Ex. 8.** Si $A=\begin{pmatrix}\alpha_1&0&0\\0&\alpha_2&0\\0&0&\alpha_3\end{pmatrix}$ et $B=\begin{pmatrix}\beta_1&0&0\\0&\beta_2&0\\0&0&\beta_3\end{pmatrix}$, alors :
$$AB=\begin{pmatrix}\alpha_1\beta_1&0&0\\0&\alpha_2\beta_2&0\\0&0&\alpha_3\beta_3\end{pmatrix}.$$

**Ex. 9.** Pour $A\in\mathcal M_{n,p}(\mathbb K)$, on a $AI_p=A$ et $I_nA=A$.

**Attention** Pour pouvoir faire le produit $AB$ il faut que le nombre de colonnes de la matrice $A$ soit égal au nombre de lignes de la matrice $B$.

**Ex. 10.** On a :
$$\begin{pmatrix}2&-1&3\\-2&2&-1\end{pmatrix}\begin{pmatrix}-1&2&1\\4&-2&3\\-2&1&-1\end{pmatrix}=\begin{pmatrix}-12&9&-4\\12&-9&5\end{pmatrix}$$
alors que le produit :
$$\begin{pmatrix}-1&2&1\\4&-2&3\\-2&1&-1\end{pmatrix}\begin{pmatrix}2&-1&3\\-2&2&-1\end{pmatrix}$$
n'a pas de sens puisque le nombre de colonnes de la matrice de gauche est différent du nombre de lignes de la matrice de droite.

**Attention**
- Un produit de deux matrices peut être nul sans qu'aucune des deux ne le soit. Ainsi, si l'on a $AB=0$ avec $A\neq0$, on ne peut pas en déduire que $B=0$. Par exemple, les matrices $A=\begin{pmatrix}1&-1\\-2&2\end{pmatrix}\in\mathcal M_2(\mathbb R)$ et $B=\begin{pmatrix}1\\1\end{pmatrix}\in\mathcal M_{2,1}(\mathbb R)$ sont toutes les deux non nulles, mais vérifient $AB=0$.
- En conservant les matrices $A$ et $B$ ci-dessus, et si $C=\begin{pmatrix}0\\0\end{pmatrix}\in\mathcal M_{2,1}(\mathbb R)$, on a évidemment $AC=0$, donc $AB=AC$, et pourtant $B\neq C$. Une relation de la forme $AB=AC$ ne peut donc *a priori* pas être « simplifiée » par $A$.

## L4 p. 7
**Proposition 2 (Bilinéarité du produit matriciel).** Soit $A$, $B$ et $C$ trois matrices, et $(\lambda,\mu)\in\mathbb K^2$. Sous réserve d'existence des produits matriciels considérés, on a :
$$(\lambda A+\mu B)\,C=\lambda AC+\mu BC\quad\text{et}\quad A\,(\lambda B+\mu C)=\lambda AB+\mu AC.$$
(Démonstration page 726)

**Principe de démonstration.** Écrire le coefficient d'indice $(i,j)$.

**Remarque** On traduit la propriété précédente en disant que le produit matriciel :
$$\begin{array}{rcl}\mathcal M_{n,p}(\mathbb K)\times\mathcal M_{p,q}(\mathbb K)&\longrightarrow&\mathcal M_{n,q}(\mathbb K)\\(A,B)&\longmapsto&AB\end{array}$$
est une application bilinéaire, d'où le nom de la proposition.

**Proposition 3.** Pour $(A,B,C)\in\mathcal M_{n,p}(\mathbb K)\times\mathcal M_{p,q}(\mathbb K)\times\mathcal M_{q,r}(\mathbb K)$, on a :
$$(AB)\,C=A\,(BC).$$
(Démonstration page 726)

**Principe de démonstration.** Écrire les coefficients d'indice $(i,j)$.

**Remarque** En particulier, dans $\mathcal M_n(\mathbb K)$, le produit matriciel est une loi associative.

**Produit matriciel et matrices élémentaires**

**Proposition 4 (Produit matriciel de deux matrices élémentaires).** Lorsque les tailles des matrices rendent licite le produit matriciel, on a :
$$E_{i,j}\,E_{k,\ell}=\delta_{j,k}\,E_{i,\ell}\quad\text{c'est-à-dire}\quad E_{i,j}\,E_{k,\ell}=\begin{cases}E_{i,\ell}&\text{si }j=k\\0&\text{sinon.}\end{cases}$$
(Démonstration page 726)

**Principe de démonstration.** Écrire le coefficient d'indice $(a,b)$.

**Proposition 5 (Produit d'une matrice par une matrice élémentaire).** Soit $A$ une matrice et $E_{i,j}$ une matrice élémentaire. Dans chaque cas, si les tailles des matrices rendent licite le produit matriciel effectué, alors :
- la matrice $E_{i,j}A$ est celle dont toutes les lignes sont nulles, à l'exception de la $i$-ème, qui est égale à la $j$-ème ligne de $A$ ;
- la matrice $AE_{i,j}$ est celle dont toutes les colonnes sont nulles, à l'exception de la $j$-ème, qui est égale à la $i$-ème colonne de $A$.

(Démonstration page 727)

## L4 p. 8
**Ex. 11.** Montrons que si $A\in\mathcal M_{n,p}(\mathbb K)$ et $B\in\mathcal M_{n,p}(\mathbb K)$ vérifient :
$$\forall X\in\mathcal M_{p,1}(\mathbb K)\quad AX=BX,\qquad(\star)$$
alors on a $A=B$. Pour $j\in[\![1,p]\!]$, notons $E_j$ la matrice élémentaire $E_{j,1}^{(p,1)}$, c'est-à-dire la matrice colonne de taille $p$ dont tous les coefficients sont nuls, sauf le $j$-ème coefficient, qui vaut 1. Alors, les matrices $AE_j$ et $BE_j$ ne sont rien d'autre que les $j$-ème colonnes de $A$ et $B$. En appliquant l'hypothèse $(\star)$ avec $X=E_j$, on obtient que la $j$-ème colonne de $A$ est égale à la $j$-ème colonne de $B$. Cela étant vrai pour tout $j\in[\![1,p]\!]$, on a $A=B$.

**Remarque** En particulier, si $A\in\mathcal M_{n,p}(\mathbb K)$ vérifie :
$$\forall X\in\mathcal M_{p,1}(\mathbb K)\quad AX=0,$$
alors on a $A=0$.

**Expression des colonnes/lignes d'un produit matriciel**

**Proposition 6.** Soit $(A,B)\in\mathcal M_{n,p}(\mathbb K)\times\mathcal M_{p,q}(\mathbb K)$.
- Si l'on note $C_1,\dots,C_q$ les colonnes de la matrice $B$, alors $AB$ est la matrice dont les colonnes sont $AC_1,\dots,AC_q$.
- Si l'on note $L_1,\dots,L_n$ les lignes de la matrice $A$, alors $AB$ est la matrice dont les lignes sont $L_1B,\dots,L_nB$.

(Démonstration page 727)

### 4 Transposition

**Définition 7.** Soit $A=(a_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}\in\mathcal M_{n,p}(\mathbb K)$. On appelle **transposée de $A$**, et l'on note $A^T$, la matrice de $\mathcal M_{p,n}(\mathbb K)$ dont le coefficient d'indice $(i,j)$ vaut $a_{j,i}$.

**Ex. 12.** La transposée de la matrice $A=\begin{pmatrix}1&2\\3&4\\5&6\end{pmatrix}$ est $A^T=\begin{pmatrix}1&3&5\\2&4&6\end{pmatrix}$.

**Ex. 13.** La transposée de la matrice élémentaire $E_{i,j}$ de taille $(n,p)$ est la matrice élémentaire $E_{j,i}$ de taille $(p,n)$.

**Remarque** Pour tout $A\in\mathcal M_{n,p}(\mathbb K)$, on a $(A^T)^T=A$.

**Proposition 7 (Linéarité de la transposition).** Pour $(A,B)\in\mathcal M_{n,p}(\mathbb K)^2$ et $(\lambda,\mu)\in\mathbb K^2$, on a :
$$(\lambda A+\mu B)^T=\lambda A^T+\mu B^T.$$

**Démonstration.** Pour $(i,j)\in[\![1,p]\!]\times[\![1,n]\!]$, le coefficient $(i,j)$ de $(\lambda A+\mu B)^T$ vaut :
$$\left[(\lambda A+\mu B)^T\right]_{i,j}=\left[\lambda A+\mu B\right]_{j,i}=\lambda[A]_{j,i}+\mu[B]_{j,i}=\lambda[A^T]_{i,j}+\mu[B^T]_{i,j}.\quad\square$$

## L4 p. 9
**Remarque** On appelle **transposition** des matrices de taille $(n,p)$ l'application :
$$\begin{array}{rcl}\mathcal M_{n,p}(\mathbb K)&\longrightarrow&\mathcal M_{p,n}(\mathbb K)\\A&\longmapsto&A^T.\end{array}$$
Le résultat précédent indique que cette application est linéaire.

**Proposition 8 (Transposition et produit matriciel).** Pour $(A,B)\in\mathcal M_{n,p}(\mathbb K)\times\mathcal M_{p,q}(\mathbb K)$, on a :
$$(AB)^T=B^TA^T.$$

**Démonstration.** On a $AB\in\mathcal M_{n,q}(\mathbb K)$, donc $(AB)^T\in\mathcal M_{q,n}(\mathbb K)$. On constate qu'on a aussi $B^TA^T\in\mathcal M_{q,n}(\mathbb K)$. De plus, pour $(i,j)\in[\![1,q]\!]\times[\![1,n]\!]$, le coefficient d'indice $(i,j)$ de la matrice $(AB)^T$ vaut :
$$\begin{aligned}\left[(AB)^T\right]_{i,j}&=\left[AB\right]_{j,i}=\sum_{k=1}^{p}[A]_{j,k}\,[B]_{k,i}=\sum_{k=1}^{p}[A^T]_{k,j}\,[B^T]_{i,k}\\&=\sum_{k=1}^{p}[B^T]_{i,k}\,[A^T]_{k,j}=\left[B^TA^T\right]_{i,j}.\quad\square\end{aligned}$$

### 5 Opérations élémentaires

Nous avons déjà rencontré la notion d'opération élémentaire, dans le chapitre 4, pour des systèmes linéaires. Nous allons ici la définir sur les matrices, en conservant les mêmes notations.
Dans cette section, $A$ désigne un élément de $\mathcal M_{n,p}(\mathbb K)$, dont nous noterons respectivement $L_i$ et $C_j$ sa $i$-ème ligne et sa $j$-ème colonne.

**Définition 8 (Opérations élémentaires sur les lignes d'une matrice).** On appelle **opération élémentaire** sur les lignes de $A$ l'une des trois opérations suivantes :
- $L_i\leftarrow L_i+\lambda L_j$, avec $i\neq j$ et $\lambda\in\mathbb K$, appelée **transvection** ;
- $L_i\leftarrow\mu L_i$, avec $\mu\in\mathbb K^*$, appelée **dilatation** ;
- $L_i\leftrightarrow L_j$, appelée **échange** (ou **permutation**).

Sur le même principe, on définit trois types d'opérations élémentaires sur les colonnes d'une matrice :

**Définition 9 (Opérations élémentaires sur les colonnes d'une matrice).** On appelle **opération élémentaire** sur les colonnes de $A$ l'une des trois opérations suivantes :
- **transvection** : $C_i\leftarrow C_i+\lambda C_j$, avec $i\neq j$ et $\lambda\in\mathbb K$ ;
- **dilatation** : $C_i\leftarrow\mu C_i$, avec $\mu\in\mathbb K^*$ ;
- **échange** (ou **permutation**) : $C_i\leftrightarrow C_j$.

## L4 p. 12
- En notant $C_1,\dots,C_p$ les colonnes de $A$, on a $AX=\sum_{j=1}^{p}x_jC_j$. Ainsi :
  - la $p$-liste $(x_1,\dots,x_p)$ est solution de $(\mathcal S)$ si, et seulement si, $\sum_{j=1}^{p}x_jC_j=B$ ;
  - le système $(\mathcal S)$ est compatible si, et seulement si, $B$ s'écrit comme combinaison linéaire des colonnes de $A$.

### 3 Structure de l'ensemble des solutions

**Proposition 11.** Considérons un système linéaire : $(\mathcal S):AX=B$.
En notant $S$ et $S_0$ les ensembles des solutions des systèmes $(\mathcal S)$ et $(\mathcal S_0)$ respectivement, alors, si $X_1$ est une solution de $(\mathcal S)$, on a :
$$S=\left\{X_1+H\mid H\in S_0\right\}\quad\text{que l'on note aussi}\quad S=X_1+S_0.$$

**Démonstration.** Il s'agit de prouver que si $X_1\in\mathcal M_{n,1}(\mathbb K)$ est une solution *particulière* de $(\mathcal S)$, alors, pour tout $X\in\mathcal M_{n,1}(\mathbb K)$, $X$ est solution de $(\mathcal S)$ si, et seulement si, $X-X_1$ est solution du système homogène $(\mathcal S_0)$ associé à $(\mathcal S)$. Pour $X\in\mathcal M_{n,1}(\mathbb K)$, on a :
$$\begin{aligned}X\text{ solution de }(\mathcal S)&\Longleftrightarrow AX=B\\&\Longleftrightarrow AX=AX_1\\&\Longleftrightarrow A(X-X_1)=0\Longleftrightarrow X-X_1\text{ solution de }(\mathcal S_0).\quad\square\end{aligned}$$

**Remarque** Avec les notations précédentes, lorsque l'ensemble solution $S$ est non vide, c'est le sous-espace affine passant par $X_1$ et dirigé par $H$.

### 4 Algorithme du pivot de Gauss

La méthode du **pivot de Gauss** a déjà été introduite et mise en œuvre sur des exemples de petits systèmes linéaires dans le chapitre 4 (page 119 et suivantes). Sans donner d'exemples concrets supplémentaires, nous présentons ici la méthode en toute généralité, pour des systèmes de taille $(n,p)$. Le principe est, par opérations élémentaires sur les lignes, de transformer le système $(\mathcal S)$ en un système plus simple à résoudre.
Commençons par énoncer le résultat qui valide la démarche d'effectuer des opérations élémentaires sur les lignes pour résoudre un système linéaire :

**Proposition 12.** Toute opération élémentaire sur les lignes d'un système linéaire le transforme en un système linéaire qui lui est équivalent.
(Démonstration page 728)

## L4 p. 14
- un système à $p-1$ inconnues formé par les $n-1$ dernières lignes :
  $$(\hat{\mathcal S}):\left\{\begin{aligned}\hat a_{2,2}x_2+\dots+\hat a_{2,p}x_p&=\hat b_2\\\vdots\qquad&\\\hat a_{n,2}x_2+\dots+\hat a_{n,p}x_p&=\hat b_n.\end{aligned}\right.$$
    La résolution du système $(\hat{\mathcal S})$ mène alors à la résolution du système $(\mathcal S)$. En effet, une $p$-liste $(x_1,\dots,x_p)$ est solution de $(\mathcal S)$ si, et seulement si, on a à la fois les deux propriétés suivantes :
    - $(x_2,\dots,x_p)$ est solution de $(\hat{\mathcal S})$ ;
    - $(x_1,\dots,x_p)$ est solution de $(\mathcal E)$.

    Plus précisément, comme $\hat a_{1,1}$ est non nul, à chaque solution $(x_2,\dots,x_p)$ de $(\hat{\mathcal S})$ correspond une unique solution de $(\mathcal S)$ qui est la $p$-liste suivante :
  $$\left(\frac{1}{\hat a_{1,1}}\left(\hat b_1-\hat a_{1,2}x_2-\dots-\hat a_{1,p}x_p\right),\ x_2,\dots,\ x_p\right).\qquad(*)$$
    L'ensemble des solutions de $(\mathcal S)$ est donc l'ensemble des $p$-listes de la forme $(*)$, avec $(x_2,\dots,x_p)$ solution de $(\mathcal S)$.
  - Il s'agit désormais de résoudre le système $(\hat{\mathcal S})$ : pour ce faire, on peut itérer le processus précédent.

**Remarque** Dans certains cas, il peut s'avérer plus efficace de ne pas suivre scrupuleusement la méthode du pivot de Gauss lors de la résolution d'un système linéaire, en raisonnant éventuellement par analyse-synthèse. C'est le cas dans l'exercice 19.1 de la page 732. [marge : Exo 19.1]

## III Anneau des matrices carrées
### 1 Structure d'anneau non commutatif

L'addition des matrices est une loi de composition interne sur $\mathcal M_{n,p}(\mathbb K)$, donc *a fortiori* sur $\mathcal M_n(\mathbb K)$. D'autre part, si $A$ et $B$ appartiennent à $\mathcal M_n(\mathbb K)$, alors leur produit $AB$ également. Ainsi, le produit matriciel, noté $\times$ dans ce qui suit, est une seconde loi de composition interne sur $\mathcal M_n(\mathbb K)$.

**Définition 11.** Dans $\mathcal M_n(\mathbb K)$, on appelle **matrice identité**, et l'on note $I_n$, la matrice :
$$I_n=\begin{pmatrix}1&&(0)\\&\ddots&\\(0)&&1\end{pmatrix}.$$

## L4 p. 15
**Remarques**
- On a donc $I_n=(\delta_{i,j})_{1\leqslant i,j\leqslant n}$, ou encore $I_n=\sum_{k=1}^{n}E_{k,k}^{(n,n)}$.
- On a : $\forall M\in\mathcal M_n(\mathbb K)\quad M\,I_n=I_n\,M=M$. Ainsi, la matrice $I_n$ est l'élément neutre de $\mathcal M_n(\mathbb K)$ pour le produit matriciel.

**Proposition 13.** $(\mathcal M_n(\mathbb K),+,\times)$ est un anneau.
(Démonstration page 728)

**Remarques**
- L'application $\begin{array}{rcl}\mathcal M_1(\mathbb K)&\longrightarrow&\mathbb K\\\begin{pmatrix}a\end{pmatrix}&\longmapsto&a\end{array}$ est un isomorphisme d'anneaux. Dans la pratique, on identifie $\mathcal M_1(\mathbb K)$ à $\mathbb K$.
- Pour $n\geqslant2$, $(\mathcal M_n(\mathbb K),+,\times)$ est un anneau non commutatif, comme le prouve l'exemple suivant : $E_{1,2}E_{2,2}=E_{1,2}$ alors que $E_{2,2}E_{1,2}=0$.

Les propriétés de calcul vraies dans un anneau quelconque sont *a fortiori* vraies dans l'anneau $(\mathcal M_n(\mathbb K),+,\times)$ :

**Corollaire 14 (Formule du binôme).** Pour $(A,B)\in\mathcal M_n(\mathbb K)^2$ tel que $AB=BA$, on a, pour tout $p\in\mathbb N$ :
$$(A+B)^p=\sum_{k=0}^{p}\binom pk A^kB^{p-k}.$$
[marge : Exo 19.2]

**Corollaire 15 (Factorisation de $A^p-B^p$).** Pour $(A,B)\in\mathcal M_n(\mathbb K)^2$ tel que $AB=BA$, on a, pour tout $p\in\mathbb N$ :
$$A^p-B^p=(A-B)\sum_{k=0}^{p-1}A^kB^{p-1-k}.$$

**Attention** Pour $n\geqslant2$, l'anneau $(\mathcal M_n(\mathbb K),+,\times)$ étant non commutatif, il est indispensable, avant d'appliquer les formules des corollaires 14 et 15, de vérifier que $A$ et $B$ commutent. [marge : Exo 19.3]

**Puissances d'une matrice** Comme dans tout anneau, pour $k\in\mathbb N$, l'itéré $k$-ième d'une matrice $A$ pour la multiplication est appelé **puissance** $k$-ième de $A$, et se note $A^k$. Par convention, $A^0$ est l'élément neutre, i.e. $A^0=I_n$. [marge : Exo 19.4]

**Définition 12.** Une matrice $A$ est dite **nilpotente** s'il existe $k\in\mathbb N^*$ tel que $A^k=0$.

## L4 p. 21
**Calcul de l'inverse d'une matrice par résolution du système $AX=Y$.**

**Proposition 22.** Étant donné $A\in\mathcal M_n(\mathbb K)$, les deux assertions suivantes sont équivalentes :
- (i) $A\in\mathcal{GL}_n(\mathbb K)$ ;
- (ii) pour tout $Y\in\mathcal M_{n,1}(\mathbb K)$, le système linéaire $AX=Y$ possède une unique solution.

L'unique solution du système linéaire $AX=Y$ est alors $A^{-1}Y$.
(Démonstration page 729)

**Terminologie** Un système linéaire carré de la forme $AX=Y$ est dit **de Cramer** si la matrice $A$ est inversible.

**Remarque** En conséquence de la proposition précédente, si une matrice $A\in\mathcal M_n(\mathbb K)$ est inversible, alors le système homogène $AX=0$ possède comme unique solution la solution nulle.

**Point méthode** Pour prouver qu'une matrice carrée $A$ n'est pas inversible, on peut chercher à montrer que le système homogène associé $AX=0$ possède une solution non nulle, ce qui revient à obtenir $0$ comme combinaison linéaire non nulle des colonnes de $A$.

**Ex. 22.** Montrons que la matrice $A=\begin{pmatrix}1&1&1\\1&0&1\\1&1&1\end{pmatrix}$ n'est pas inversible. Pour cela, constatons que les première et troisième colonnes de $A$ sont égales. Donc, en notant $C=\begin{pmatrix}1\\0\\-1\end{pmatrix}$, on a $AC=0$. Comme $C\neq0$, cela prouve la non-inversibilité de $A$.

**Lemme 23.** Soit $(A_1,A_2)\in\mathcal M_n(\mathbb K)^2$. Si pour tout $X\in\mathcal M_{n,1}(\mathbb K)$, on a $A_1X=A_2X$, alors $A_1=A_2$.
(Démonstration page 729)

De ce qui précède on déduit une méthode pour prouver l'inversibilité d'une matrice $A\in\mathcal M_n(\mathbb K)$ et calculer $A^{-1}$ :

**Point méthode** Soit $A\in\mathcal M_n(\mathbb K)$. Supposons que, pour tout $Y\in\mathcal M_{n,1}(\mathbb K)$, le système $AX=Y$ possède une unique solution. Alors :
- on en déduit que $A$ est inversible, d'après la proposition 22 ;
- si l'on réussit à exprimer la solution sous la forme $X=MY$ avec $M\in\mathcal M_n(\mathbb K)$, alors, ayant également $X=A^{-1}Y$, et en vertu du lemme 23, on a $A^{-1}=M$.

## L4 p. 26
## Démonstrations

**Proposition 2** Les deux formules se démontrent de manière analogue. Montrons la première. Prenons $(A,B)\in\mathcal M_{n,p}(\mathbb K)^2$ et $C\in\mathcal M_{p,q}(\mathbb K)$. Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ de $A$, $B$ et $C$ respectivement. Pour $(i,j)\in[\![1,n]\!]\times[\![1,q]\!]$, on a :
$$\begin{aligned}\left[(\lambda A+\mu B)\,C\right]_{i,j}&=\sum_{k=1}^{p}[\lambda A+\mu B]_{i,k}\,c_{k,j}\\&=\sum_{k=1}^{p}\left(\lambda a_{i,k}+\mu b_{i,k}\right)c_{k,j}\\&=\lambda\sum_{k=1}^{p}a_{i,k}c_{k,j}+\mu\sum_{k=1}^{p}b_{i,k}c_{k,j}=\left[\lambda AC+\mu BC\right]_{i,j}.\end{aligned}$$

**Proposition 3** Puisque $A$ est de taille $(n,p)$ et $B$ de taille $(p,q)$, la matrice $AB$ est de taille $(n,q)$. Le produit matriciel $(AB)\,C$ est donc licite, et la matrice obtenue est de taille $(n,r)$. Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ de $A$, $B$ et $C$ respectivement.
Pour $(i,j)\in[\![1,n]\!]\times[\![1,r]\!]$, le coefficient d'indice $(i,j)$ de $(AB)\,C$ vaut :
$$\left[(AB)\,C\right]_{i,j}=\sum_{k=1}^{q}[AB]_{i,k}\,c_{k,j}=\sum_{k=1}^{q}\sum_{\ell=1}^{p}a_{i,\ell}\,b_{\ell,k}\,c_{k,j}.$$
De même, on vérifie qu'on peut bien effectuer le produit matriciel $A\,(BC)$, qu'il s'agit également d'une matrice de taille $(n,r)$, dont le coefficient d'indice $(i,j)$ vaut :
$$\left[A\,(BC)\right]_{i,j}=\sum_{\ell=1}^{p}a_{i,\ell}\,[BC]_{\ell,j}=\sum_{\ell=1}^{q}\sum_{k=1}^{q}a_{i,\ell}\,b_{\ell,k}\,c_{k,j}.$$
D'où la conclusion, car les symboles $\sum$ d'une somme rectangulaire finie peuvent être intervertis.

**Proposition 4** Prenons $E_{i,j}\in\mathcal M_{n,p}(\mathbb K)$ et $E_{k,\ell}\in\mathcal M_{p,q}(\mathbb K)$. Ainsi on a $E_{i,j}E_{k,\ell}\in\mathcal M_{n,q}(\mathbb K)$. Pour $(a,b)\in[\![1,n]\!]\times[\![1,q]\!]$, calculons le coefficient d'indice $(a,b)$ de $E_{i,j}E_{k,\ell}$ :
$$\left[E_{i,j}E_{k,\ell}\right]_{a,b}=\sum_{c=1}^{p}[E_{i,j}]_{a,c}[E_{k,\ell}]_{c,b}.$$
Par définition des matrices élémentaires, les termes de la somme précédente valent 0 ou 1, les termes valant 1 étant ceux pour lesquels $(a,c)=(i,j)$ et $(c,b)=(k,\ell)$. Par conséquent :
- si $j\neq k$, alors tous les termes de la somme sont nuls, et donc $\left[E_{i,j}E_{k,\ell}\right]_{a,b}=0$ ; dans ce cas, $E_{i,j}E_{k,\ell}$ est donc la matrice nulle ;
- si $j=k$, alors :
$$\left[E_{i,j}E_{k,\ell}\right]_{a,b}=\begin{cases}1&\text{si }(a,b)=(i,\ell)\\0&\text{sinon ;}\end{cases}$$
dans ce cas, on a donc $E_{i,j}E_{k,\ell}=E_{i,\ell}$.

## L4 p. 27
**Proposition 5**
- Soit $A=(a_{k,\ell})_{(k,\ell)\in[\![1,n]\!]\times[\![1,p]\!]}\in\mathcal M_{n,p}(\mathbb K)$ et $E_{i,j}\in\mathcal M_{q,n}(\mathbb K)$. On a :
$$A=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}E_{k,\ell}\quad\text{donc}\quad E_{i,j}A=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}E_{i,j}E_{k,\ell}.$$
En utilisant le résultat de la proposition 4 de la page 707, on a :
$$E_{i,j}A=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}\,\delta_{k,j}E_{i,\ell}=\sum_{1\leqslant\ell\leqslant p}a_{j,\ell}E_{i,\ell},$$
ce qui justifie la forme annoncée pour la matrice $E_{i,j}A$.
- Soit $A=(a_{k,\ell})_{(k,\ell)\in[\![1,n]\!]\times[\![1,p]\!]}\in\mathcal M_{n,p}(\mathbb K)$ et $E_{i,j}\in\mathcal M_{p,q}(\mathbb K)$. On a :
$$A=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}E_{k,\ell}\quad\text{donc}\quad AE_{i,j}=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}E_{k,\ell}E_{i,j}.$$
En utilisant la proposition 4 de la page 707, on a :
$$AE_{i,j}=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}\,\delta_{\ell,i}E_{k,j}=\sum_{1\leqslant k\leqslant n}a_{k,i}E_{k,j},$$
ce qui justifie le résultat annoncé.

**Proposition 6** Notons $a_{i,j}$ et $b_{i,j}$ les coefficients d'indice $(i,j)$ de $A$ et $B$ respectivement.
- Soit $j\in[\![1,q]\!]$. Montrons que la $j$-ème colonne de $AB$ vaut $AC_j$, en montrant l'égalité de leurs coefficients. Pour $i\in[\![1,n]\!]$ :
  - le $i$-ème coefficient de la $j$-ème colonne de $AB$ est le coefficient d'indice $(i,j)$ de $AB$ :
  $$[AB]_{i,j}=\sum_{k=1}^{p}a_{i,k}b_{k,j}\ ;$$
  - le $i$-ème coefficient de la matrice colonne $AC_j$ vaut :
  $$[AC_j]_{i,1}=\sum_{k=1}^{p}a_{i,k}[C_j]_{k,1}=\sum_{k=1}^{p}a_{i,k}b_{k,j}.$$
  D'où le résultat.
- Le second point de la proposition s'obtient de la même manière : on montre, en regardant les coefficients, que la $i$-ème ligne de la matrice $AB$ est $L_iB$.

**Proposition 9** Notons $L_1,\dots,L_n$ les lignes de la matrice $A\in\mathcal M_{n,p}(\mathbb K)$.
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\neq j$, et $\lambda\in\mathbb K$. On a :
$$T_{i,j,\lambda}A=(I_n+\lambda E_{i,j})A=A+\lambda E_{i,j}A.$$
Or, $E_{i,j}A$ est la matrice dont les lignes sont nulles, exceptée la $i$-ème qui vaut $L_j$. Par conséquent, les lignes de la matrice $T_{i,j,\lambda}A$ sont celles de $A$, exceptée la $i$-ème qui vaut $L_i+\lambda L_j$. Ainsi, la matrice $T_{i,j,\lambda}A$ est bien obtenue à partir de $A$ par la transvection $L_i\leftarrow L_i+\lambda L_j$.
- Soit $(i,\mu)\in[\![1,n]\!]\times\mathbb K^*$. On a :
$$D_{i,\mu}A=(I_n+(\mu-1)E_{i,i})A=A+(\mu-1)E_{i,i}A.$$
Or, les lignes de $E_{i,i}A$ sont nulles, exceptée la $i$-ème qui vaut $L_i$. Par conséquent, les lignes de $D_{i,\mu}A$ sont celles de $A$, exceptée la $i$-ème qui vaut $\left(1+(\mu-1)\right)L_i$, i.e. $\mu L_i$. Ainsi, la matrice $D_{i,\mu}A$ est bien obtenue à partir de $A$ par la dilatation $L_i\leftarrow\mu L_i$.

## L4 p. 29
**Proposition 17**
- Soit $(A,B)\in\mathcal T_n^+(\mathbb K)^2$. En notant $a_{i,j}$ et $b_{i,j}$ les coefficients des matrices $A$ et $B$, on a, pour $1\leqslant k<i\leqslant n$ :
$$[AB]_{i,k}=\sum_{j=1}^{n}a_{i,j}\,b_{j,k}.\qquad(*)$$
Soit $j\in[\![1,n]\!]$ :
  - si $j>k$, alors $b_{j,k}=0$ car $B$ est triangulaire supérieure ;
  - si $j\leqslant k$, alors $j<i$ (puisque $k<i$) et donc $a_{i,j}=0$ car $A$ est triangulaire supérieure.

  Donc tous les termes intervenant dans la somme de la relation $(*)$ sont nuls, et l'on en déduit que $[AB]_{i,k}$ est nul. Par suite, $AB$ est une matrice triangulaire supérieure.
  On peut de plus remarquer que, pour tout $i\in[\![1,n]\!]$ : $[AB]_{i,i}=a_{i,i}\,b_{i,i}$.
- Si $(A,B)\in\mathcal T_n^-(\mathbb K)^2$, alors la relation $AB=\left((AB)^T\right)^T=(B^TA^T)^T$ donne, d'après le point précédent, que $AB$ est la transposée d'une matrice triangulaire supérieure, donc est triangulaire inférieure.

**Proposition 22**
- $(i)\Rightarrow(ii)$. Supposons $A\in\mathcal{GL}_n(\mathbb K)$. Soit $(X,Y)\in\mathcal M_{n,1}(\mathbb K)^2$.
  - Supposons $AX=Y$. En multipliant à gauche par $A^{-1}$, on a déjà $A^{-1}(AX)=A^{-1}Y$. D'autre part, par associativité, $A^{-1}(AX)=(A^{-1}A)X=(I_n)X=X$. On en déduit que $X=A^{-1}Y$. D'où l'unicité.
  - Réciproquement, si $X=A^{-1}Y$, alors, en multipliant à gauche par $A$, on a $AX=Y$. D'où l'existence.
- $(ii)\Rightarrow(i)$. Supposons que, pour tout $Y\in\mathcal M_{n,1}(\mathbb K)$, le système linéaire $AX=Y$ possède une unique solution.
  - Pour $i\in[\![1,n]\!]$, notons $E_i$ la $i$-ème colonne de la matrice $I_n$. Par hypothèse, pour tout $i\in[\![1,n]\!]$, il existe $X_i\in\mathcal M_{n,1}(\mathbb K)$ telle que $AX_i=E_i$. Alors, en notant $B$ la matrice carrée de taille $n$ dont les colonnes sont $X_1,\dots,X_n$, on constate (cf. proposition 6 de la page 708) que $AB=I_n$.
  - Prouvons alors que $BA=I_n$, ce qui offrira l'inversibilité de $A$ (et donnera $A^{-1}=B$).
    - En multipliant à droite par $A$ dans la relation $AB=I_n$, il vient $(AB)A=I_nA$, ce qui s'écrit aussi (à gauche, par associativité, et à droite, car $I_nA=A=AI_n$) :
    $$A(BA)=AI_n\quad\text{ou encore}\quad A(BA-I_n)=0_{\mathcal M_n(\mathbb K)}.$$
    Chaque colonne de la matrice $BA-I_n$ est alors solution du système linéaire :
    $$AX=0_{\mathcal M_{n,1}(\mathbb K)}.$$
    La colonne nulle étant également solution de ce système linéaire homogène, on en déduit, par unicité de la solution (ce qui est vrai par hypothèse), que les colonnes de $BA-I_n$ sont toutes nulles. On a donc $BA=I_n$.

**Lemme 23** Supposons : $\forall X\in\mathcal M_{n,1}(\mathbb K)\quad A_1X=A_2X$. Notons $E_1,\dots,E_n$ les colonnes de la matrice $I_n$. L'hypothèse faite donne en particulier :
$$\forall i\in[\![1,n]\!]\quad A_1E_i=A_2E_i.\qquad(\star)$$
Or, pour tout $i\in[\![1,n]\!]$, les matrices colonnes $A_1E_i$ et $A_2E_i$ sont respectivement la $i$-ème colonne de $A_1$ et la $i$-ème colonne de $A_2$ (cf. proposition 6 de la page 708). La propriété $(\star)$ offre alors que les matrices $A_1$ et $A_2$ ont les mêmes colonnes, donc sont égales.

## L5 p. 2
[FIGURE p.2 : pastille décorative portant le numéro de chapitre « 19 »]

Calcul matriciel et systèmes linéaires — 19

Dans tout le chapitre, $n$ et $p$ désignent des éléments de $\mathbb N$, et $\mathbb K$ désigne $\mathbb R$ ou $\mathbb C$.

## I Matrices
### 1 Définitions

**Définition 1.** On appelle **matrice** à $n$ lignes et $p$ colonnes à coefficients dans $\mathbb K$, toute famille $A=(a_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}$ d'éléments de $\mathbb K$ indexée par $[\![1,n]\!]\times[\![1,p]\!]$. Une telle matrice $A$ est dite de **taille** $(n,p)$.

**Remarque.** Une matrice $A=(a_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}$, ou encore $A=(a_{i,j})_{1\le i\le n,\,1\le j\le p}$, peut être visualisée sous la forme d'un tableau à $n$ lignes et $p$ colonnes, le coefficient $a_{i,j}$ étant celui situé à la ligne $i$ et à la colonne $j$, et appelé **coefficient d'indice** $(i,j)$ :
$$A=\begin{pmatrix}a_{1,1}&a_{1,2}&\dots&a_{1,j}&\dots&a_{1,p}\\ a_{2,1}&a_{2,2}&\dots&a_{2,j}&\dots&a_{2,p}\\ \vdots&\vdots&&\vdots&&\vdots\\ a_{i,1}&a_{i,2}&\dots&a_{i,j}&\dots&a_{i,p}\\ \vdots&\vdots&&\vdots&&\vdots\\ a_{n,1}&a_{n,2}&\dots&a_{n,j}&\dots&a_{n,p}\end{pmatrix}.$$
Le coefficient d'indice $(i,j)$ d'une matrice $A$ pourra être noté $[A]_{i,j}$.

**Notations, terminologie**
- On note $M_{n,p}(\mathbb K)$ l'ensemble des matrices de taille $(n,p)$ à coefficients dans $\mathbb K$.
- On appelle **matrice ligne** toute matrice à une seule ligne, i.e. tout élément de $M_{1,p}(\mathbb K)$, et **matrice colonne** toute matrice à une seule colonne, i.e. tout élément de $M_{n,1}(\mathbb K)$.
- On appelle **matrice carrée** toute matrice ayant autant de lignes que de colonnes ; on note $M_n(\mathbb K)$ l'ensemble des matrices carrées de taille $n$ à coefficients dans $\mathbb K$.

## L5 p. 3
**Remarque.** Si $n=0$ ou $p=0$, alors une matrice de taille $(n,p)$ ne contient aucun coefficient, elle est vide. Dans la suite du chapitre, on prendra $n$ et $p$ non nuls.

**Définition 2.** Soit $A\in M_{n,p}(\mathbb K)$. Pour $(i,j)\in[\![1,n]\!]\times[\![1,p]\!]$ :
- on appelle **$i$-ème ligne** de $A$ l'élément $\begin{pmatrix}a_{i,1}&\cdots&a_{i,p}\end{pmatrix}$ de $M_{1,p}(\mathbb K)$ ;
- on appelle **$j$-ème colonne** de $A$ l'élément $\begin{pmatrix}a_{1,j}\\ \vdots\\ a_{n,j}\end{pmatrix}$ de $M_{n,1}(\mathbb K)$.

**Ex. 1.** La matrice $A=\begin{pmatrix}0&1&-1&4\\2&2&6&8\\3&6&11&12\end{pmatrix}$ appartient à $M_{3,4}(\mathbb R)$. Sa première ligne et sa troisième colonne sont respectivement $\begin{pmatrix}0&1&-1&4\end{pmatrix}\in M_{1,4}(\mathbb R)$ et $\begin{pmatrix}-1\\6\\11\end{pmatrix}\in M_{3,1}(\mathbb R)$.

**Définition 3.** Pour $A\in M_{n,p}(\mathbb K)$, on appelle **matrice extraite** de $A$, ou **sous-matrice** de $A$, toute matrice obtenue en supprimant certaines lignes et certaines colonnes de $A$.

**Ex. 2.** La matrice $\begin{pmatrix}1&3\\4&6\\10&12\end{pmatrix}$ est la matrice extraite de $\begin{pmatrix}\boxed1&2&\boxed3\\\boxed4&5&\boxed6\\7&8&9\\\boxed{10}&11&\boxed{12}\end{pmatrix}$ obtenue en supprimant la ligne 3 et la colonne 2.

**Remarque.** Par abus de notation, une sous-matrice de $A$ est parfois vue comme une sous-famille de $A$, de la forme $(a_{i,j})_{(i,j)\in I\times J}$, avec $I\subset[\![1,n]\!]$ et $J\subset[\![1,p]\!]$ non vides. Ainsi, l'exemple précédent a considéré la sous-matrice $(a_{i,j})_{(i,j)\in\{1,2,4\}\times\{1,3\}}$.

### 2 Addition, multiplication par un scalaire

**Définition 4.** Soit $A=(a_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}$ et $B=(b_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}$ deux matrices de $M_{n,p}(\mathbb K)$, et $\lambda\in\mathbb K$. On note $A+B$ et $\lambda A$ les matrices de taille $(n,p)$ dont les coefficients d'indice $(i,j)$ valent respectivement $a_{i,j}+b_{i,j}$ et $\lambda\,a_{i,j}$.

**Remarque.** On vérifie facilement que l'addition des matrices est :
- *associative*, ce qui signifie que l'on a $(A+B)+C=A+(B+C)$, pour tout $(A,B,C)\in M_{n,p}(\mathbb K)^3$ ; on note alors simplement $A+B+C$.
- *commutative*, ce qui signifie que, pour $(A,B)\in M_{n,p}(\mathbb K)^2$, on a $A+B=B+A$.

## L5 p. 4
**Ex. 3.** Dans $M_{n,p}(\mathbb K)$, la matrice dont tous les coefficients sont nuls, appelée **matrice nulle** et notée $0$ dans la suite (ou $0_{M_{n,p}(\mathbb K)}$ si l'on souhaite préciser sa taille), vérifie :
$$\forall A\in M_{n,p}(\mathbb K)\quad A+0=0+A=A.$$

**Ex. 4.** La matrice $(-1)A$, notée $-A$, est celle dont le coefficient d'indice $(i,j)$ vaut $-a_{i,j}$.

[FIGURE p.4 : pictogramme de marge (livre) avec le renvoi « 751 »]

**Remarque.** Étant donné $A_1,\dots,A_\ell$ dans $M_{n,p}(\mathbb K)$ et $\lambda_1,\dots,\lambda_\ell$ des scalaires, on pourra considérer la matrice $A=\sum_{k=1}^{\ell}\lambda_kA_k$ ; on dit que $A$ est **combinaison linéaire** des matrices $A_1,\dots,A_\ell$.

**Matrices élémentaires**

Pour alléger les écritures, on utilise dans la suite le **symbole de Kronecker** $\delta_{i,j}=\begin{cases}1&\text{si }i=j\\0&\text{sinon.}\end{cases}$

**Définition 5.** On se place dans $M_{n,p}(\mathbb K)$. Pour $(i,j)\in[\![1,n]\!]\times[\![1,p]\!]$, on note $E_{i,j}$ la matrice dont le coefficient d'indice $(k,\ell)$ vaut $\delta_{i,k}\delta_{j,\ell}$, autrement dit la matrice dont tous les coefficients sont nuls sauf celui d'indice $(i,j)$, qui vaut 1. Une telle matrice est appelée **matrice élémentaire**.

[FIGURE p.4 : schéma de la matrice $E_{i,j}$ : des zéros partout (blocs $(0)$), un $1$ à l'intersection de la ligne $i$ (flèche « ligne $i$ ») et de la colonne $j$ (flèche « colonne $j$ »)]

**Ex. 5.** Dans $M_2(\mathbb K)$, il y a quatre matrices élémentaires :
$$E_{1,1}=\begin{pmatrix}1&0\\0&0\end{pmatrix};\ E_{2,1}=\begin{pmatrix}0&0\\1&0\end{pmatrix};\ E_{1,2}=\begin{pmatrix}0&1\\0&0\end{pmatrix}\ \text{et}\ E_{2,2}=\begin{pmatrix}0&0\\0&1\end{pmatrix}.$$

**Ex. 6.** Dans $M_{3,1}(\mathbb K)$, il y a trois matrices élémentaires :
$$E_{1,1}=\begin{pmatrix}1\\0\\0\end{pmatrix};\quad E_{2,1}=\begin{pmatrix}0\\1\\0\end{pmatrix}\quad\text{et}\quad E_{3,1}=\begin{pmatrix}0\\0\\1\end{pmatrix}.$$

**Ex. 7.** Dans $M_{1,3}(\mathbb K)$, il y a trois matrices élémentaires :
$$E_{1,1}=\begin{pmatrix}1&0&0\end{pmatrix};\quad E_{1,2}=\begin{pmatrix}0&1&0\end{pmatrix}\quad\text{et}\quad E_{1,3}=\begin{pmatrix}0&0&1\end{pmatrix}.$$

**Ex. 8.** Dans $M_n(\mathbb K)$, on a $\sum_{k=1}^{n}E_{k,k}=\begin{pmatrix}1&&(0)\\&\ddots&\\(0)&&1\end{pmatrix}$ ; c'est la matrice carrée de taille $n$ dont les coefficients diagonaux valent 1, et les autres 0. On l'appelle **matrice identité de taille $n$** et on la note $I_n$.

## L5 p. 5
**Remarque.** La notation $E_{i,j}$ nécessite qu'il n'y ait pas d'ambiguïté quant à la taille des matrices considérées. En cas de risque de confusion, on notera $E_{i,j}^{(n,p)}$ la matrice élémentaire d'indice $(i,j)$ dans $M_{n,p}(\mathbb K)$.

Le résultat suivant est immédiat.

**Proposition 1.** Toute matrice $A=(a_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}$ s'écrit comme combinaison linéaire des matrices élémentaires. Plus explicitement :
$$A=\sum_{\substack{1\le i\le n\\1\le j\le p}}a_{i,j}E_{i,j}.$$

### 3 Produit matriciel

**Définition 6 (Produit matriciel).** Étant donné $A=(a_{i,j})_{1\le i\le n,\,1\le j\le p}\in M_{n,p}(\mathbb K)$ et $B=(b_{i,j})_{1\le i\le p,\,1\le j\le q}\in M_{p,q}(\mathbb K)$, on appelle **produit** $AB$ l'élément de $M_{n,q}(\mathbb K)$ dont le coefficient d'indice $(i,j)$ vaut :
$$[AB]_{i,j}=\sum_{k=1}^{p}a_{i,k}\,b_{k,j}.$$

Dans le calcul du coefficient d'indice $(i,j)$ de la matrice $AB$ interviennent les coefficients de la $i$-ème ligne de $A$ et ceux de la $j$-ème colonne de $B$, ce que l'on peut visualiser de la façon suivante :

[FIGURE p.5 : schéma du produit matriciel : $B$ (colonne $j$ : $b_{1,j},\dots,b_{k,j},\dots,b_{p,j}$ encadrée) placée au-dessus à droite, $A$ (ligne $i$ : $a_{i,1},\dots,a_{i,k},\dots,a_{i,p}$ encadrée) à gauche ; deux flèches convergent vers le coefficient $\sum_{k=1}^{p}a_{i,k}b_{k,j}$ de la matrice produit]

## L5 p. 6
**Ex. 9.** Si $A=\begin{pmatrix}1&2&3\end{pmatrix}\in M_{1,3}(\mathbb R)$ et $B=\begin{pmatrix}1\\2\\3\end{pmatrix}\in M_{3,1}(\mathbb R)$, alors :
$$AB=\begin{pmatrix}14\end{pmatrix}\in M_1(\mathbb R)\quad\text{et}\quad BA=\begin{pmatrix}1&2&3\\2&4&6\\3&6&9\end{pmatrix}\in M_3(\mathbb R).$$

**Ex. 10.** Si $A=\begin{pmatrix}\alpha_1&0&0\\0&\alpha_2&0\\0&0&\alpha_3\end{pmatrix}$ et $B=\begin{pmatrix}\beta_1&0&0\\0&\beta_2&0\\0&0&\beta_3\end{pmatrix}$, alors :
$$AB=\begin{pmatrix}\alpha_1\beta_1&0&0\\0&\alpha_2\beta_2&0\\0&0&\alpha_3\beta_3\end{pmatrix}.$$

**Ex. 11.** Pour $A\in M_{n,p}(\mathbb K)$, on a $AI_p=A$ et $I_nA=A$.

**Attention.** Pour pouvoir faire le produit $AB$ il faut que le nombre de colonnes de la matrice $A$ soit égal au nombre de lignes de la matrice $B$.

**Ex. 12.** On a :
$$\begin{pmatrix}2&-1&3\\-2&2&-1\end{pmatrix}\begin{pmatrix}-1&2&1\\4&-2&3\\-2&1&-1\end{pmatrix}=\begin{pmatrix}-12&9&-4\\12&-9&5\end{pmatrix}$$
alors que le produit :
$$\begin{pmatrix}-1&2&1\\4&-2&3\\-2&1&-1\end{pmatrix}\begin{pmatrix}2&-1&3\\-2&2&-1\end{pmatrix}$$
n'a pas de sens puisque le nombre de colonnes de la matrice de gauche est différent du nombre de lignes de la matrice de droite.

**Attention**
- Un produit de deux matrices peut être nul sans qu'aucune des deux ne le soit. Ainsi, si l'on a $AB=0$ avec $A\ne0$, on ne peut pas en déduire que $B=0$. Par exemple, les matrices $A=\begin{pmatrix}1&-1\\-2&2\end{pmatrix}\in M_2(\mathbb R)$ et $B=\begin{pmatrix}1\\1\end{pmatrix}\in M_{2,1}(\mathbb R)$ sont toutes les deux non nulles, mais vérifient $AB=0$.
- En conservant les matrices $A$ et $B$ ci-dessus, et si $C=\begin{pmatrix}0\\0\end{pmatrix}\in M_{2,1}(\mathbb R)$, on a évidemment $AC=0$, donc $AB=AC$, et pourtant $B\ne C$. Une relation de la forme $AB=AC$ ne peut donc *a priori* pas être « simplifiée » par $A$.

## L5 p. 7
**Proposition 2 (Bilinéarité du produit matriciel).** Soit $A$, $B$ et $C$ trois matrices, et $(\lambda,\mu)\in\mathbb K^2$. Sous réserve d'existence des produits matriciels considérés, on a :
$$(\lambda A+\mu B)\,C=\lambda AC+\mu BC\quad\text{et}\quad A\,(\lambda B+\mu C)=\lambda AB+\mu AC.$$
(Démonstration page 688)

**Principe de démonstration.** Écrire le coefficient d'indice $(i,j)$.

**Remarque.** On traduit la propriété précédente en disant que le produit matriciel :
$$M_{n,p}(\mathbb K)\times M_{p,q}(\mathbb K)\longrightarrow M_{n,q}(\mathbb K),\quad(A,B)\longmapsto AB$$
est une application bilinéaire, d'où le nom de la proposition.

**Proposition 3 (Associativité du produit matriciel).** Pour $(A,B,C)\in M_{n,p}(\mathbb K)\times M_{p,q}(\mathbb K)\times M_{q,r}(\mathbb K)$, on a :
$$(AB)\,C=A\,(BC).$$
(Démonstration page 688)

**Principe de démonstration.** Écrire les coefficients d'indice $(i,j)$.

**Produit matriciel et matrices élémentaires**

**Proposition 4 (Produit matriciel de deux matrices élémentaires).** Lorsque les tailles des matrices rendent licite le produit matriciel, on a :
$$E_{i,j}\,E_{k,\ell}=\delta_{j,k}\,E_{i,\ell}\quad\text{c'est-à-dire}\quad E_{i,j}\,E_{k,\ell}=\begin{cases}E_{i,\ell}&\text{si }j=k\\0&\text{sinon.}\end{cases}$$
(Démonstration page 688)

**Principe de démonstration.** Écrire le coefficient d'indice $(a,b)$.

**Proposition 5 (Produit d'une matrice par une matrice élémentaire).** Soit $A$ une matrice et $E_{i,j}$ une matrice élémentaire. Dans chaque cas, si les tailles des matrices rendent licite le produit matriciel effectué, alors :
- la matrice $E_{i,j}A$ est celle dont toutes les lignes sont nulles, à l'exception de la $i$-ème, qui est égale à la $j$-ème ligne de $A$ ;
- la matrice $AE_{i,j}$ est celle dont toutes les colonnes sont nulles, à l'exception de la $j$-ème, qui est égale à la $i$-ème colonne de $A$.

(Démonstration page 689)

## L5 p. 8
**Ex. 13.** Montrons que si $A\in M_{n,p}(\mathbb K)$ et $B\in M_{n,p}(\mathbb K)$ vérifient :
$$\forall X\in M_{p,1}(\mathbb K)\quad AX=BX,\qquad(\star)$$
alors on a $A=B$. Pour $j\in[\![1,p]\!]$, notons $E_j$ la matrice élémentaire $E_{j,1}^{(p,1)}$, c'est-à-dire la matrice colonne de taille $p$ dont tous les coefficients sont nuls, sauf le $j$-ème coefficient, qui vaut 1. Alors, les matrices $AE_j$ et $BE_j$ ne sont rien d'autre que les $j$-ème colonnes de $A$ et $B$. En appliquant l'hypothèse $(\star)$ avec $X=E_j$, on obtient que la $j$-ème colonne de $A$ est égale à la $j$-ème colonne de $B$. Cela étant vrai pour tout $j\in[\![1,p]\!]$, on a $A=B$.

**Remarque.** En particulier, si $A\in M_{n,p}(\mathbb K)$ vérifie :
$$\forall X\in M_{p,1}(\mathbb K)\quad AX=0,$$
alors on a $A=0$.

**Expression des colonnes/lignes d'un produit matriciel**

**Proposition 6.** Soit $(A,B)\in M_{n,p}(\mathbb K)\times M_{p,q}(\mathbb K)$.
- Si l'on note $C_1,\dots,C_q$ les colonnes de la matrice $B$, alors $AB$ est la matrice dont les colonnes sont $AC_1,\dots,AC_q$.
- Si l'on note $L_1,\dots,L_n$ les lignes de la matrice $A$, alors $AB$ est la matrice dont les lignes sont $L_1B,\dots,L_nB$.

(Démonstration page 689)

### 4 Transposition

**Définition 7.** Soit $A=(a_{i,j})_{(i,j)\in[\![1,n]\!]\times[\![1,p]\!]}\in M_{n,p}(\mathbb K)$. On appelle **transposée de $A$**, et l'on note $A^T$, la matrice de $M_{p,n}(\mathbb K)$ dont le coefficient d'indice $(i,j)$ vaut $a_{j,i}$.

**Ex. 14.** La transposée de la matrice $A=\begin{pmatrix}1&2\\3&4\\5&6\end{pmatrix}$ est $A^T=\begin{pmatrix}1&3&5\\2&4&6\end{pmatrix}$.

**Ex. 15.** La transposée de la matrice élémentaire $E_{i,j}$ de taille $(n,p)$ est la matrice élémentaire $E_{j,i}$ de taille $(p,n)$.

**Remarque.** Pour tout $A\in M_{n,p}(\mathbb K)$, on a $(A^T)^T=A$.

**Proposition 7 (Linéarité de la transposition).** Pour $(A,B)\in M_{n,p}(\mathbb K)^2$ et $(\lambda,\mu)\in\mathbb K^2$, on a :
$$(\lambda A+\mu B)^T=\lambda A^T+\mu B^T.$$

**Démonstration.** Pour $(i,j)\in[\![1,p]\!]\times[\![1,n]\!]$, le coefficient $(i,j)$ de $(\lambda A+\mu B)^T$ vaut :
$$\big[(\lambda A+\mu B)^T\big]_{i,j}=\big[\lambda A+\mu B\big]_{j,i}=\lambda[A]_{j,i}+\mu[B]_{j,i}=\lambda[A^T]_{i,j}+\mu[B^T]_{i,j}.\quad\square$$

## L5 p. 9
**Remarque.** On appelle **transposition** des matrices de taille $(n,p)$ l'application :
$$M_{n,p}(\mathbb K)\longrightarrow M_{p,n}(\mathbb K),\quad A\longmapsto A^T.$$
[FIGURE p.9 : pictogramme de marge (livre) avec le renvoi « 782 »]
Le résultat précédent indique que cette application est linéaire.

**Proposition 8 (Transposition et produit matriciel).** Pour $(A,B)\in M_{n,p}(\mathbb K)\times M_{p,q}(\mathbb K)$, on a :
$$(AB)^T=B^TA^T.$$

**Démonstration.** On a $AB\in M_{n,q}(\mathbb K)$, donc $(AB)^T\in M_{q,n}(\mathbb K)$. On constate qu'on a aussi $B^TA^T\in M_{q,n}(\mathbb K)$. De plus, pour $(i,j)\in[\![1,q]\!]\times[\![1,n]\!]$, le coefficient d'indice $(i,j)$ de la matrice $(AB)^T$ vaut :
$$\begin{aligned}\big[(AB)^T\big]_{i,j}=\big[AB\big]_{j,i}&=\sum_{k=1}^{p}[A]_{j,k}\,[B]_{k,i}=\sum_{k=1}^{p}[A^T]_{k,j}\,[B^T]_{i,k}\\&=\sum_{k=1}^{p}[B^T]_{i,k}\,[A^T]_{k,j}=\big[B^TA^T\big]_{i,j}.\quad\square\end{aligned}$$

### 5 Opérations élémentaires

Nous avons déjà rencontré la notion d'opération élémentaire, dans le chapitre 4, pour des systèmes linéaires. Nous allons ici la définir sur les matrices, en conservant les mêmes notations.
Dans cette section, $A$ désigne un élément de $M_{n,p}(\mathbb K)$, dont nous noterons respectivement $L_i$ et $C_j$ sa $i$-ème ligne et sa $j$-ème colonne.

**Définition 8 (Opérations élémentaires sur les lignes d'une matrice).** On appelle **opération élémentaire sur les lignes** de $A$ l'une des trois opérations suivantes :
- $L_i\leftarrow L_i+\lambda L_j$, avec $i\ne j$ et $\lambda\in\mathbb K$, appelée **transvection** ;
- $L_i\leftarrow\mu L_i$, avec $\mu\in\mathbb K^*$, appelée **dilatation** ;
- $L_i\leftrightarrow L_j$, avec $i\ne j$, appelée **échange** (ou **permutation**).

Sur le même principe, on définit trois types d'opérations élémentaires sur les colonnes d'une matrice :

**Définition 9 (Opérations élémentaires sur les colonnes d'une matrice).** On appelle **opération élémentaire sur les colonnes** de $A$ l'une des trois opérations suivantes :
- **transvection** : $C_i\leftarrow C_i+\lambda C_j$, avec $i\ne j$ et $\lambda\in\mathbb K$ ;
- **dilatation** : $C_i\leftarrow\mu C_i$, avec $\mu\in\mathbb K^*$ ;
- **échange** (ou **permutation**) : $C_i\leftrightarrow C_j$, avec $i\ne j$.

## L5 p. 12
- En notant $C_1,\dots,C_p$ les colonnes de $A$, on a $AX=\sum_{j=1}^{p}x_jC_j$. Ainsi :
  - la $p$-liste $(x_1,\dots,x_p)$ est solution de $(S)$ si, et seulement si, $\sum_{j=1}^{p}x_jC_j=B$ ;
  - le système $(S)$ est compatible si, et seulement si, $B$ s'écrit comme combinaison linéaire des colonnes de $A$.

### 3 Structure de l'ensemble des solutions

**Proposition 11.** Considérons un système linéaire :
$$(S):\ AX=B.$$
En notant $S$ et $S_0$ les ensembles des solutions des systèmes $(S)$ et $(S_0)$ respectivement, alors, si $X_1$ est une solution de $(S)$, on a :
$$S=\big\{X_1+H\mid H\in S_0\big\}\quad\text{que l'on note aussi}\quad S=X_1+S_0.$$

**Démonstration.** Il s'agit de prouver que si $X_1\in M_{n,1}(\mathbb K)$ est une solution *particulière* de $(S)$, alors, pour tout $X\in M_{n,1}(\mathbb K)$, $X$ est solution de $(S)$ si, et seulement si, $X-X_1$ est solution du système homogène $(S_0)$ associé à $(S)$. Pour $X\in M_{n,1}(\mathbb K)$, on a :
$$\begin{aligned}X\text{ solution de }(S)&\iff AX=B\\&\iff AX=AX_1\\&\iff A(X-X_1)=0\iff X-X_1\text{ solution de }(S_0).\quad\square\end{aligned}$$

### 4 Algorithme du pivot de Gauss

La méthode du **pivot de Gauss** a déjà été introduite et mise en œuvre sur des exemples de petits systèmes linéaires dans le chapitre 4 (page 113 et suivantes). Sans donner d'exemples concrets supplémentaires, nous présentons ici la méthode en toute généralité, pour des systèmes de taille $(n,p)$. Le principe est, par opérations élémentaires sur les lignes, de transformer le système $(S)$ en un système plus simple à résoudre.
Commençons par énoncer le résultat qui valide la démarche d'effectuer des opérations élémentaires sur les lignes pour résoudre un système linéaire :

**Proposition 12.** Toute opération élémentaire sur les lignes d'un système linéaire le transforme en un système linéaire qui lui est équivalent. (Démonstration page 690)

## L5 p. 14
- un système à $p-1$ inconnues formé par les $n-1$ dernières lignes :
$$(\hat S):\begin{cases}\hat a_{2,2}x_2+\cdots+\hat a_{2,p}x_p=\hat b_2\\\qquad\vdots\\\hat a_{n,2}x_2+\cdots+\hat a_{n,p}x_p=\hat b_n.\end{cases}$$

    La résolution du système $(\hat S)$ mène alors à la résolution du système $(S)$. En effet, une $p$-liste $(x_1,\dots,x_p)$ est solution de $(S)$ si, et seulement si, on a à la fois les deux propriétés suivantes :
    - $(x_2,\dots,x_p)$ est solution de $(\hat S)$ ;
    - $(x_1,\dots,x_p)$ est solution de $(E)$.

    Plus précisément, comme $\hat a_{1,1}$ est non nul, à chaque solution $(x_2,\dots,x_p)$ de $(\hat S)$ correspond une unique solution de $(S)$ qui est la $p$-liste suivante :
$$\Big(\frac1{\hat a_{1,1}}\big(\hat b_1-\hat a_{1,2}x_2-\dots-\hat a_{1,p}x_p\big),\ x_2,\dots,\ x_p\Big).\qquad(*)$$
    L'ensemble des solutions de $(S)$ est donc l'ensemble des $p$-listes de la forme $(*)$, avec $(x_2,\dots,x_p)$ solution de $(S)$.
  - Il s'agit désormais de résoudre le système $(\hat S)$ : pour ce faire, on peut itérer le processus précédent.

**Remarque.** Dans certains cas, il peut se révéler plus efficace de ne pas suivre scrupuleusement la méthode du pivot de Gauss lors de la résolution d'un système linéaire, en raisonnant éventuellement par analyse-synthèse. C'est le cas dans l'exercice 19.1 de la page 694. (marge : Exo 19.1)

## III Ensemble des matrices carrées
### 1 Généralités

**Définition 11.** Dans $M_n(\mathbb K)$, on appelle **matrice identité**, et l'on note $I_n$, la matrice :
$$I_n=\begin{pmatrix}1&&(0)\\&\ddots&\\(0)&&1\end{pmatrix}.$$

## L5 p. 15
**Remarques**
- On a donc $I_n=(\delta_{i,j})_{1\le i,j\le n}$, ou encore $I_n=\sum_{k=1}^{n}E_{k,k}^{(n,n)}$.
- On a : $\forall M\in M_n(\mathbb K)\quad M\,I_n=I_n\,M=M$. On dit que la matrice $I_n$ est élément neutre de $M_n(\mathbb K)$ pour le produit matriciel.
- L'application $M_1(\mathbb K)\longrightarrow\mathbb K,\ \begin{pmatrix}a\end{pmatrix}\longmapsto a$ est une bijection. Dans la pratique, on identifie $M_1(\mathbb K)$ à $\mathbb K$.
- Pour $n\ge2$, le produit matriciel est non commutatif sur $M_n(\mathbb K)$. Par exemple, on a $E_{1,2}E_{2,2}=E_{1,2}$ alors que $E_{2,2}E_{1,2}=0$.

**Puissances d'une matrice.** Pour $A\in M_n(\mathbb K)$ et $k\in\mathbb N$, la **puissance $k$-ième** de $A$, notée $A^k$, est la matrice : (marge : Exo 19.2)
$$A^k=\underbrace{A\times\dots\times A}_{k\text{ fois}}\quad\text{avec par convention }A^0=I_n.$$
On a naturellement les propriétés calculatoires suivantes :
$$\forall(p,q)\in\mathbb N^2\quad A^pA^q=A^{p+q}\quad\text{et}\quad(A^p)^q=A^{pq}.$$

**Proposition 13 (Formule du binôme).** Pour $(A,B)\in M_n(\mathbb K)^2$ tel que $AB=BA$, on a, pour tout $p\in\mathbb N$ : (marge : Exo 19.3)
$$(A+B)^p=\sum_{k=0}^{p}\binom pkA^kB^{p-k}.$$

**Démonstration.** Analogue à celle faite dans le cas réel (cf. proposition 9 de la page 112). $\square$

**Terminologie.** Lorsque $AB=BA$, on dit que $A$ et $B$ commutent.

**Proposition 14 (Factorisation de $A^p-B^p$).** Pour $(A,B)\in M_n(\mathbb K)^2$ tel que $AB=BA$, on a, pour tout $p\in\mathbb N$ :
$$A^p-B^p=(A-B)\sum_{k=0}^{p-1}A^kB^{p-1-k}.$$

**Démonstration.** Analogue à celle faite dans le cas réel (cf. proposition 5 de la page 105). $\square$

**Attention.** Pour $n\ge2$, le produit matriciel étant non commutatif sur $M_n(\mathbb K)$, il est indispensable, avant d'appliquer les formules des propositions 13 et 14, de vérifier que $A$ et $B$ commutent. (marge : Exo 19.4)

**Définition 12.** Une matrice $A$ est dite **nilpotente** s'il existe $k\in\mathbb N^*$ tel que $A^k=0$.

## L5 p. 26
## Démonstrations

**Proposition 2.** Les deux formules se démontrent de manière analogue. Montrons la première. Prenons $(A,B)\in M_{n,p}(\mathbb K)^2$ et $C\in M_{p,q}(\mathbb K)$. Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ de $A$, $B$ et $C$ respectivement. Pour $(i,j)\in[\![1,n]\!]\times[\![1,q]\!]$, on a :
$$\begin{aligned}\big[(\lambda A+\mu B)\,C\big]_{i,j}&=\sum_{k=1}^{p}[\lambda A+\mu B]_{i,k}\,c_{k,j}\\&=\sum_{k=1}^{p}\big(\lambda a_{i,k}+\mu b_{i,k}\big)c_{k,j}\\&=\lambda\sum_{k=1}^{p}a_{i,k}c_{k,j}+\mu\sum_{k=1}^{p}b_{i,k}c_{k,j}=\big[\lambda AC+\mu BC\big]_{i,j}.\end{aligned}$$

**Proposition 3.** Puisque $A$ est de taille $(n,p)$ et $B$ de taille $(p,q)$, la matrice $AB$ est de taille $(n,q)$. Le produit matriciel $(AB)\,C$ est donc licite, et la matrice obtenue est de taille $(n,r)$. Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ de $A$, $B$ et $C$ respectivement.
Pour $(i,j)\in[\![1,n]\!]\times[\![1,r]\!]$, le coefficient d'indice $(i,j)$ de $(AB)\,C$ vaut :
$$\big[(AB)\,C\big]_{i,j}=\sum_{k=1}^{q}[AB]_{i,k}\,c_{k,j}=\sum_{k=1}^{q}\sum_{\ell=1}^{p}a_{i,\ell}\,b_{\ell,k}\,c_{k,j}.$$
De même, on vérifie qu'on peut bien effectuer le produit matriciel $A\,(BC)$, qu'il s'agit également d'une matrice de taille $(n,r)$, dont le coefficient d'indice $(i,j)$ vaut :
$$\big[A\,(BC)\big]_{i,j}=\sum_{\ell=1}^{p}a_{i,\ell}\,[BC]_{\ell,j}=\sum_{\ell=1}^{q}\sum_{k=1}^{q}a_{i,\ell}\,b_{\ell,k}\,c_{k,j}.$$
D'où la conclusion, car les symboles $\sum$ d'une somme rectangulaire finie peuvent être intervertis.

**Proposition 4.** Prenons $E_{i,j}\in M_{n,p}(\mathbb K)$ et $E_{k,\ell}\in M_{p,q}(\mathbb K)$. Ainsi on a $E_{i,j}E_{k,\ell}\in M_{n,q}(\mathbb K)$. Pour $(a,b)\in[\![1,n]\!]\times[\![1,q]\!]$, calculons le coefficient d'indice $(a,b)$ de $E_{i,j}E_{k,\ell}$ :
$$\big[E_{i,j}E_{k,\ell}\big]_{a,b}=\sum_{c=1}^{p}[E_{i,j}]_{a,c}[E_{k,\ell}]_{c,b}.$$
Par définition des matrices élémentaires, les termes de la somme précédente valent 0 ou 1, les termes valant 1 étant ceux pour lesquels $(a,c)=(i,j)$ et $(c,b)=(k,\ell)$. Par conséquent :
- si $j\ne k$, alors tous les termes de la somme sont nuls, donc $\big[E_{i,j}E_{k,\ell}\big]_{a,b}=0$ ; dans ce cas, $E_{i,j}E_{k,\ell}$ est donc la matrice nulle ;
- si $j=k$, alors :
$$\big[E_{i,j}E_{k,\ell}\big]_{a,b}=\begin{cases}1&\text{si }(a,b)=(i,\ell)\\0&\text{sinon ;}\end{cases}$$
dans ce cas, on a donc $E_{i,j}E_{k,\ell}=E_{i,\ell}$.

## L5 p. 27
**Proposition 5**
- Soit $A=(a_{k,\ell})_{(k,\ell)\in[\![1,n]\!]\times[\![1,p]\!]}\in M_{n,p}(\mathbb K)$ et $E_{i,j}\in M_{q,n}(\mathbb K)$. On a :
$$A=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}E_{k,\ell}\quad\text{donc}\quad E_{i,j}A=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}E_{i,j}E_{k,\ell}.$$
En utilisant le résultat de la proposition 4 de la page 669, on a :
$$E_{i,j}A=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}\,\delta_{k,j}E_{i,\ell}=\sum_{1\le\ell\le p}a_{j,\ell}E_{i,\ell},$$
ce qui justifie la forme annoncée pour la matrice $E_{i,j}A$.
- Soit $A=(a_{k,\ell})_{(k,\ell)\in[\![1,n]\!]\times[\![1,p]\!]}\in M_{n,p}(\mathbb K)$ et $E_{i,j}\in M_{p,q}(\mathbb K)$. On a :
$$A=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}E_{k,\ell}\quad\text{donc}\quad AE_{i,j}=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}E_{k,\ell}E_{i,j}.$$
En utilisant la proposition 4 de la page 669, on a :
$$AE_{i,j}=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}\,\delta_{\ell,i}E_{k,j}=\sum_{1\le k\le n}a_{k,i}E_{k,j},$$
ce qui justifie le résultat annoncé.

**Proposition 6.** Notons $a_{i,j}$ et $b_{i,j}$ les coefficients d'indice $(i,j)$ de $A$ et $B$ respectivement.
- Soit $j\in[\![1,q]\!]$. Montrons que la $j$-ème colonne de $AB$ vaut $AC_j$, en montrant l'égalité de leurs coefficients. Pour $i\in[\![1,n]\!]$ :
  - le $i$-ème coefficient de la $j$-ème colonne de $AB$ est le coefficient d'indice $(i,j)$ de $AB$ :
$$[AB]_{i,j}=\sum_{k=1}^{p}a_{i,k}b_{k,j}\ ;$$
  - le $i$-ème coefficient de la matrice colonne $AC_j$ vaut :
$$[AC_j]_{i,1}=\sum_{k=1}^{p}a_{i,k}[C_j]_{k,1}=\sum_{k=1}^{p}a_{i,k}b_{k,j}.$$
  D'où le résultat.
- Le second point de la proposition s'obtient de la même manière : on montre, en regardant les coefficients, que la $i$-ème ligne de la matrice $AB$ est $L_iB$.

**Proposition 9.** Notons $L_1,\dots,L_n$ les lignes de la matrice $A\in M_{n,p}(\mathbb K)$.
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\ne j$, et $\lambda\in\mathbb K$. On a :
$$T_{i,j,\lambda}A=(I_n+\lambda E_{i,j})A=A+\lambda E_{i,j}A.$$
Or, $E_{i,j}A$ est la matrice dont les lignes sont nulles, exceptée la $i$-ème qui vaut $L_j$. Par conséquent, les lignes de la matrice $T_{i,j,\lambda}A$ sont celles de $A$, exceptée la $i$-ème qui vaut $L_i+\lambda L_j$. Ainsi, la matrice $T_{i,j,\lambda}A$ est bien obtenue à partir de $A$ par la transvection $L_i\leftarrow L_i+\lambda L_j$.
- Soit $(i,\mu)\in[\![1,n]\!]\times\mathbb K^*$. On a :
$$D_{i,\mu}A=(I_n+(\mu-1)E_{i,i})A=A+(\mu-1)E_{i,i}A.$$
Or, les lignes de $E_{i,i}A$ sont nulles, exceptée la $i$-ème qui vaut $L_i$. Par conséquent, les lignes de $D_{i,\mu}A$ sont celles de $A$, exceptée la $i$-ème qui vaut $\big(1+(\mu-1)\big)L_i$, *i.e.* $\mu L_i$. Ainsi, la matrice $D_{i,\mu}A$ est bien obtenue à partir de $A$ par la dilatation $L_i\leftarrow\mu L_i$.

## L6 p. 1
# Résumé de cours

Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

## Généralités sur les systèmes d'équations linéaires

**Définition :** On appelle **système d'équations linéaires** un système du type :
$$(S)\ \left\{\begin{array}{ll}
a_{1,1}x_1 + a_{1,2}x_2 + \cdots + a_{1,p}x_p = b_1 & (L_1)\\
a_{2,1}x_1 + a_{2,2}x_2 + \cdots + a_{2,p}x_p = b_2 & (L_2)\\
\quad\vdots\qquad\vdots\qquad\qquad\vdots\qquad\vdots\\
a_{n,1}x_1 + a_{n,2}x_2 + \cdots + a_{n,p}x_p = b_n & (L_n)
\end{array}\right.$$
- Pour $i \in [\![1,n]\!]$ et $j \in [\![1,p]\!]$, les nombres $a_{i,j} \in \mathbb{K}$ sont appelés les **coefficients** du système.
- Pour $i \in [\![1,n]\!]$ les nombres $b_i \in \mathbb{K}$ forment ce que l'on appelle le **second membre**.
- Pour $j \in [\![1,p]\!]$ les $x_j$ sont les **inconnues** du système.
- On dit que $(S)$ est un **système de $n$ équations linéaires à $p$ inconnues**.

**Remarque :** les coefficients $(a_{i,j})$ sont indexés par les couples $(i,j) \in [\![1,n]\!] \times [\![1,p]\!]$. Le premier indice $i$ est le numéro de la ligne $(L_i)$. Le deuxième indice $j$ repère la colonne, c'est-à-dire l'inconnue devant laquelle le coefficient apparaît.

**Vocabulaire :** lorsque les $b_i$ sont **tous nuls**, on dit que le système $(S)$ est **homogène**. Dans le cas général, on appelle **système homogène associé à** $(S)$, et on note $(S_o)$, le système de mêmes coefficients que $(S)$ et avec second membre nul.

**Définition :** Soit $(S)$ un système de $n$ équations linéaires à $p$ inconnues. On appelle **solution** du système $(S)$ tout $p$-uplet $(x_1,x_2,\ldots,x_p) \in \mathbb{K}^p$ tel que les $n$ équations de $(S)$ soient vérifiées. Résoudre le système $(S)$ consiste à déterminer l'ensemble $\mathcal{S}$ des solutions.
- Un système dont l'ensemble des solutions est vide est dit **incompatible**.
- Un système possédant au moins une solution est dit **compatible**.

**Remarque :** un système homogène est toujours compatible car le $p$-uplet $(0,\ldots,0)$ est solution évidente.

## Résolution des systèmes d'équations linéaires

### Opérations élémentaires sur les lignes d'un système

**Définition :** Deux systèmes $(S_1)$ et $(S_2)$ sonts dits **équivalents** s'ils ont le même ensemble de solutions. On note cette relation
$$(S_1) \iff (S_2).$$

**Théorème-Définition 5.1 — Opérations élémentaires sur les lignes d'un système.** On obtient un système équivalent à $(S)$ lorsqu'on effectue les **opérations élémentaires** suivantes :
- **échanger l'ordre des lignes** $L_i$ et $L_j$ : $(L_i \leftrightarrow L_j)$ ;
- **multiplier la ligne $L_i$ par une constante non nulle** $\lambda_i \in \mathbb{K}^\star$ : $(L_i \leftarrow \lambda_i\, L_i)$ ;
- **ajouter à la ligne $L_i$ un multiple d'une autre ligne** $L_j$ $(i \neq j)$ : $(L_i \leftarrow L_i + \lambda_j L_j)$.
