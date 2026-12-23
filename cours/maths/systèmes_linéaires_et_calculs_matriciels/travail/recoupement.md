# Recoupement : Systèmes linéaires et Calculs Matriciels

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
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
| R85 | Opérations élémentaires sur les lignes d'une matrice : transvection, dilatation, échange (permutation) | définition | L2:p11,L2:p13,L3:p13,L4:p9,L5:p9 | II.A.1 | garder L5 (i ≠ j pour l'échange), λ quelconque pour la transvection, facteur non nul pour la dilatation |
| R86 | Opérations élémentaires sur les colonnes d'une matrice | définition | L3:p13,L4:p9,L5:p9 | II.A.1 | garder L5 ; L3 écrit $C_j\leftarrow C_j+\lambda C_i$ |
| R87 | Deux opérations élémentaires ne commutent pas en général : n'en regrouper plusieurs dans une étape qu'après avoir vérifié qu'elles commutent | mise en garde | L4:p23,L5:p23 | II.A.1 | garder L4 |
| R88 | Matrices équivalentes par lignes ; notations $\underset{L}{\sim}$ (lignes), $\underset{C}{\sim}$ (colonnes), $\sim$ (lignes et colonnes) | définition | L1:p11,L2:p14,L3:p13 | II.A.2 | contradiction C2 (sens du symbole ~) : notations de L3, sens différent de L2 signalé |
| R89 | Matrices de transvection, de dilatation, de permutation : par la formule ($I_n+\lambda E_{i,j}$, etc.) et comme résultat de l'opération appliquée à $I_n$ | définition | L1:p2,L2:p13,L3:p13,L4:p10,L5:p10 | II.B.1 | contradiction C3 (dilatation : λ quelconque en L1, non nul ailleurs) ; mixte : formules de L4 et description par $I_n$ de L1, L2, L3 ; notations de L4 |
| R90 | Forme des trois types de matrices d'opérations élémentaires | figure | L3:p13,L4:p10,L5:p10 | II.B.1 | figures à extraire (trois) : L4:p10 ; mêmes schémas en L3 avec les indices i et j repérés |
| R91 | Matrices 4×4 des opérations $L_2\leftarrow5L_2$, $L_2\leftarrow L_2-3L_1$, $L_2\leftrightarrow L_4$ | exemple | L2:p13-14 | II.B.1 | garder L2 ; renommer les notations $E_{L_i\dots}$ |
| R92 | Opération sur les lignes = multiplication à gauche par la matrice d'opération élémentaire | proposition + preuve | L1:p2,L2:p14,L3:p13,L4:p10,L4:p27-28,L5:p10,L5:p27-28 | II.B.2 | garder L4 (énoncé et preuve) |
| R93 | Opération sur les colonnes = multiplication à droite par la matrice d'opération élémentaire | proposition + preuve | L1:p2,L3:p13,L4:p10,L5:p10 | II.B.2 | garder L4 ; attention : $AT_{i,j,\lambda}$ correspond à $C_j\leftarrow C_j+\lambda C_i$ |
| R94 | Produits de trois matrices d'opérations élémentaires 3×3 par une matrice générale 3×3 | exemple | L2:p14 | II.B.2 | garder L2 |
| R95 | Matrice échelonnée, matrice échelonnée réduite | définition | L2:p14 | II.C.1 | garder L2 |
| R96 | Forme générale d'une matrice échelonnée et d'une matrice échelonnée réduite (coefficients * et +) | exemple | L2:p14-15 | II.C.1 | garder L2 |
| R97 | Pour toute matrice A de taille (n,p), il existe une unique matrice échelonnée réduite obtenue à partir de A par opérations élémentaires sur les lignes | théorème + preuve | L2:p15-16 | II.C.2 | garder L2 ; l'unicité est admise dans la source, l'existence est l'algorithme de Gauss (parties A et B) |
| R98 | Mettre une matrice sous forme échelonnée puis échelonnée réduite : choix du pivot, élimination, boucle, homothéties, élimination en remontant | méthode | L2:p15-16 | II.C.2 | garder L2 ; algorithme tiré de la preuve de R97, la preuve reste entière à l'Annexe A |
| R99 | Forme échelonnée puis réduite d'une matrice 3×4 | exemple | L2:p16-17 | II.C.2 | garder L2 |
| R100 | Équation linéaire dans les variables $x_1,\dots,x_p$ : $a_1x_1+\dots+a_px_p=b$ | définition | L7:p1,L7:p4 | III.A.1 | garder L7, coefficients réels ; aussi rationnels ou complexes (remarque L7:p5) |
| R101 | Une équation linéaire est implicite ; la résoudre, c'est la rendre explicite ; coefficients rationnels ou complexes possibles | remarque | L7:p4-5 | III.A.1 | garder L7 |
| R102 | $2x+3y=6$ est linéaire ; $2x+y^2=1$, $y=\sin(x)$, $x=\sqrt y$ ne le sont pas | exemple | L7:p1 | III.A.1 | garder L7 |
| R103 | Système linéaire de n équations à p inconnues, coefficients, second membre, inconnues ; écriture $\sum_j a_{i,j}x_j=b_i$ pour tout i | définition | L4:p11,L5:p11,L6:p1,L7:p5 | III.A.1 | mixte |
| R104 | Rangement par lignes et colonnes : premier indice = équation, second indice = inconnue | remarque | L6:p1,L7:p5 | III.A.1 | mixte |
| R105 | Système de 2 équations à 3 inconnues, lecture de n, p, des $a_{ij}$ et des $b_i$ | exemple | L7:p5 | III.A.1 | garder L7 |
| R106 | Solution d'un système : p-uplet vérifiant les n équations ; ensemble des solutions ; résoudre un système | définition | L4:p11,L5:p11,L6:p1,L7:p5 | III.A.2 | mixte |
| R107 | (−18, −6, 1) est solution du système, (7, 2, 0) ne l'est pas | exemple | L7:p5 | III.A.2 | garder L7 |
| R108 | Système compatible (au moins une solution), incompatible (aucune solution) | définition | L3:p6,L4:p11,L5:p11,L6:p1,L7:p6 | III.A.2 | mixte |
| R109 | Le système x+y = 1, x+y = 0 est incompatible | exemple | L3:p6 | III.A.2 | garder L3 |
| R110 | Système homogène (sans second membre), système homogène associé $(S_0)$ | définition | L3:p5,L4:p11,L5:p11,L6:p1,L7:p6 | III.A.2 | mixte |
| R111 | Un système homogène est toujours compatible (solution nulle ou triviale) ; cas 2×2 : deux droites passant par l'origine | remarque | L4:p11,L5:p11,L6:p1,L7:p6 | III.A.2 | mixte |
| R112 | Écriture matricielle AX = B ; matrice du système ; système homogène associé AX = 0 | proposition | L1:p2,L2:p12,L3:p5,L4:p11,L5:p11,L7:p3-4 | III.A.3 | mixte |
| R113 | Écriture matricielle d'un système 3×3 | exemple | L3:p5 | III.A.3 | garder L3 |
| R114 | Identification $\mathbb K^n=\mathcal M_{n,1}(\mathbb K)$ ; linéarité de $X\mapsto AX$ : $A(\lambda X+\mu Y)=\lambda AX+\mu AY$ | remarque | L3:p5 | III.A.3 | garder L3 |
| R115 | AX = B s'écrit $\sum_j x_jC_j=B$ ; le système est compatible si et seulement si B est combinaison linéaire des colonnes de A | propriété | L1:p2,L4:p12,L5:p12 | III.A.3 | mixte |
| R116 | L'ensemble $\mathcal S_0$ des solutions du système homogène contient 0 et est stable par somme et par multiplication par un scalaire | proposition | L6:p3 | III.B.1 | garder L6 |
| R117 | Un système homogène ayant plus d'inconnues que d'équations a une infinité de solutions | théorème | L7:p9 | III.B.1 | garder L7 |
| R118 | Système homogène de 4 équations à 5 inconnues, forme échelonnée réduite, variables libres $x_2$ et $x_5$ | exemple | L7:p9 | III.B.1 | garder L7 |
| R119 | Si un système homogène a une solution non nulle, alors il admet une infinité de solutions | propriété | L7:p6 | III.B.1 | garder L7 ; résultat laissé à démontrer, aucune preuve dans les sources |
| R120 | Structure de l'ensemble des solutions : si $X_0$ est solution de (S), $\mathcal S=X_0+\mathcal S_0$ | proposition + preuve | L3:p6,L4:p12,L5:p12,L6:p3 | III.B.2 | mixte ; preuve de L4 et L3 (identiques) ; ERREUR source L4:p12 et L5:p12 : X et $X_1$ sont dans $\mathcal M_{p,1}(\mathbb K)$, pas $\mathcal M_{n,1}(\mathbb K)$ |
| R121 | Si $\mathcal S$ est non vide, c'est le sous-espace affine passant par $X_0$ et dirigé par $\mathcal S_0$ | remarque | L4:p12 | III.B.2 | garder L4 ; ERREUR source L4:p12 : « dirigé par H » au lieu de $S_0$ |
| R122 | Notation $\mathrm{Vect}(X_1,\dots,X_r)$ : ensemble des combinaisons linéaires | définition | L3:p6 | III.B.3 | garder L3 ; ERREUR source L3:p6 : « combinaisons linéaires de $X_1,\dots,X_n$ » au lieu de $X_1,\dots,X_r$ |
| R123 | L'ensemble des solutions d'un système doit toujours être écrit avec Vect : solution particulière + Vect des solutions homogènes | remarque | L3:p6 | III.B.3 | garder L3 |
| R124 | Ensembles de $\mathbb R^2$ et $\mathbb R^3$ écrits avec Vect, dans les deux sens (sept cas) | exemple | L3:p6 | III.B.3 | garder L3 |
| R125 | Système de 2 équations à 3 inconnues résolu, solution (1,0,0) + Vect((7,−3,1)) | exemple | L3:p6 | III.B.3 | garder L3 |
| R126 | Vect(u) : droite du plan ; Vect(u,v) et Vect(v,w) : plans de l'espace | figure | L3:p6 | III.B.3 | deux figures à extraire, L3:p6 |
| R127 | Un système linéaire a soit aucune solution, soit une unique solution, soit une infinité de solutions | théorème | L2:p12,L6:p3,L7:p2,L7:p6 | III.B.4 | mixte (sans preuve dans les sources ; L7 : deux solutions distinctes en donnent une infinité) |
| R128 | Systèmes équivalents : même ensemble de solutions | définition | L6:p1,L7:p5 | III.C.1 | mixte |
| R129 | Opérations élémentaires sur les lignes d'un système ; elles donnent un système équivalent | théorème + preuve | L3:p8,L4:p12,L4:p28,L5:p12,L5:p28,L6:p1,L7:p7 | III.C.1 | mixte ; preuve de L4 ; deuxième argument en L3 : chaque opération se défait |
| R130 | Remplacer $L_i$ par une combinaison linéaire de lignes, pourvu que $L_i$ figure dans la combinaison | remarque | L6:p4 | III.C.1 | garder L6 |
| R131 | Résolution d'un système 3×3 par opérations élémentaires, solution (2, 4, −1) | exemple | L7:p7-8 | III.C.1 | garder L7 |
| R132 | Système triangulaire supérieur (inférieur) ; un système est triangulaire si sa matrice l'est | définition | L3:p15,L6:p2 | III.C.2 | mixte |
| R133 | Un système triangulaire de n équations à n inconnues a une unique solution si et seulement si ses coefficients diagonaux sont tous non nuls | théorème | L6:p2 | III.C.2 | garder L6 ; ERREUR source L6:p2 : « $(T)$ » au lieu de $(S)$ |
| R134 | Résoudre un système triangulaire par remontée | méthode | L6:p4 | III.C.2 | garder L6 (coefficients diagonaux non nuls) |
| R135 | Système échelonné : pivots $a_{1,1},\dots,a_{r,r}$ (L6) ou nombre de zéros strictement croissant (L7) | définition | L6:p2,L7:p6 | III.C.3 | contradiction C4 : garder les deux définitions, la définition de L6 est plus restrictive |
| R136 | Système échelonné réduit | définition | L7:p6 | III.C.3 | garder L7 |
| R137 | Pivots, inconnues principales, variables auxiliaires (paramètres), équations principales et auxiliaires, rang r du système | définition | L6:p2 | III.C.3 | garder L6 ; ERREUR source L6:p2 : « rang du système (E) » au lieu de (S) |
| R138 | Système échelonné de rang r : compatible si et seulement si les n−r équations auxiliaires sont vérifiées ; dans ce cas unique solution ssi r = p, infinité ssi r < p | théorème | L6:p2 | III.C.3 | garder L6 |
| R139 | Résoudre un système échelonné : équations auxiliaires, puis cas r = p et r < p, remontée | méthode | L6:p5 | III.C.3 | garder L6 |
| R140 | Trois systèmes échelonnés dans $\mathbb R^4$ : incompatible, unique solution, une variable libre | exemple | L6:p5 | III.C.3 | garder L6 |
| R141 | Système échelonné non réduit, système non échelonné | exemple | L7:p6 | III.C.3 | garder L7 |
| R142 | Système échelonné réduit de 3 équations à 4 inconnues et ses solutions | exemple | L7:p7 | III.C.3 | garder L7 |
| R143 | Tout système linéaire est équivalent à un système échelonné (algorithme du pivot de Gauss) | théorème | L6:p3 | III.C.4 | garder L6 ; au sens de L6, des échanges d'inconnues peuvent être nécessaires (voir C4) |
| R144 | Algorithme du pivot de Gauss : choix du pivot, échange, élimination, itération sur le sous-système, forme échelonnée | méthode | L3:p8,L4:p12-14,L5:p12-14,L6:p6,L7:p8 | III.C.4 | mixte (cadre général de L4, cas « tous les coefficients de $x_1$ nuls » compris ; étapes de L3 et L6) ; ERREUR source L4:p14 et L5:p14 : $(x_2,\dots,x_p)$ solution de $(\hat S)$, pas de (S) ; ERREUR source L6:p6 : indice $a_{i_1}^{(1)}$ au lieu de $a_{i,1}^{(1)}$ |
| R145 | Remontée et passage à la forme échelonnée réduite : annuler les coefficients au-dessus des pivots, du bas vers le haut | méthode | L3:p8,L7:p8-9 | III.C.4 | mixte |
| R146 | En pratique : privilégier un pivot égal à 1, ne permuter les inconnues que si c'est indispensable, encadrer les pivots, supprimer les lignes nulles, s'arrêter dès une équation auxiliaire incompatible | remarque | L3:p8,L6:p6 | III.C.4 | mixte |
| R147 | Il peut être plus efficace de ne pas suivre scrupuleusement le pivot, en raisonnant éventuellement par analyse-synthèse | remarque | L4:p14,L5:p14 | III.C.4 | garder L4 sans le renvoi à l'exercice 19.1 (énoncé absent des sources) |
| R148 | Système figuré par des points au cours de l'algorithme : départ, pivot, élimination, sous-système, forme échelonnée, remontée | figure | L3:p8 | III.C.4 | six figures à extraire, L3:p8 |
| R149 | Résoudre un système linéaire quelconque : échelonner puis résoudre le système échelonné | méthode | L6:p7 | III.C.4 | garder L6 |
| R150 | Système de 3 équations à 4 inconnues, solutions (3,0,−1,0) + Vect((−2,0,1,1)) | exemple | L3:p9 | III.C.4 | garder L3 |
| R151 | Système de 4 équations à 4 inconnues, solutions à deux paramètres | exemple | L3:p9 | III.C.4 | garder L3 |
| R152 | Système de 4 équations à 3 inconnues, unique solution (1,3,1) | exemple | L6:p7 | III.C.4 | garder L6 |
| R153 | Système de 3 équations à 4 inconnues : forme échelonnée, réduite, solutions avec $x_4$ libre | exemple | L7:p8-9 | III.C.4 | garder L7 ; ERREUR source L7:p8 : signe manquant dans « $x_1-2x_2\ 2x_4=-8$ », lire $x_1-2x_2+2x_4=-8$ |
| R154 | Résolution par substitution : exprimer une inconnue, remplacer dans les autres équations | méthode | L6:p4,L7:p2 | III.C.5 | mixte ; contradiction C5 : réservée aux systèmes très simples (L6), déconseillée (L3) |
| R155 | Ne pas résoudre les systèmes linéaires par substitution mais par l'algorithme du pivot | mise en garde | L3:p8 | III.C.5 | contradiction C5 avec R154 |
| R156 | Système 2×2 résolu par substitution, solution (3/25, 8/25) | exemple | L7:p2 | III.C.5 | garder L7 |
| R157 | Résoudre un système à second membre paramétré : échelonner puis discuter les équations de compatibilité | méthode | L6:p7 | III.C.6 | garder L6 |
| R158 | Système 3×3 de second membre (a,b,c), discussion sur −2a−5b+c | exemple | L6:p8 | III.C.6 | garder L6 |
| R159 | Résoudre un système à coefficients paramétrés : triangulariser, puis discuter l'annulation des coefficients diagonaux, le plus tard possible | méthode | L6:p8 | III.C.6 | garder L6 |
| R160 | Système homogène 3×3 de paramètre m, cas m = −1, m ∈ {−3, 0}, autres valeurs | exemple | L6:p8-9 | III.C.6 | garder L6 ; ERREUR source L6:p9 : « $L_1\leftrightarrow L_1$ » au lieu de $L_1\leftrightarrow L_3$ |
| R161 | Droite du plan : équation $ax+by+c=0$, (a,b) ≠ (0,0), vecteur normal (a,b) | propriété + preuve | L3:p6-7,L7:p1 | III.D.1 | mixte ; preuve de L3 par le produit scalaire |
| R162 | La droite de vecteur normal (a,b) est dirigée par (−b,a) | propriété | L3:p7 | III.D.1 | garder L3 |
| R163 | Vecteurs orthogonaux (a,b) et (−b,a) dans un repère | figure | L3:p7 | III.D.1 | figure à extraire, L3:p7 |
| R164 | Intersection de deux droites et système 2×2 : une droite, l'ensemble vide ou un point | propriété | L3:p7,L7:p1-2 | III.D.1 | mixte ; préciser (a,b) ≠ (0,0) et (a',b') ≠ (0,0), parallèles non confondues pour le cas vide |
| R165 | Deux droites sécantes, parallèles distinctes, confondues | figure | L7:p2 | III.D.1 | trois figures à extraire, L7:p2 |
| R166 | Plan de l'espace : équation $ax+by+cz+d=0$, (a,b,c) ≠ (0,0,0), vecteur normal (a,b,c) | propriété | L3:p7,L7:p2 | III.D.2 | mixte |
| R167 | Intersection de deux plans et système de 2 équations à 3 inconnues : un plan, l'ensemble vide ou une droite ; jamais une unique solution | propriété | L3:p7,L7:p2-3 | III.D.2 | mixte |
| R168 | Avec un troisième plan, l'intersection peut être un point | remarque | L3:p7,L7:p3 | III.D.2 | mixte |
| R169 | Intersection de deux plans : droite passant par (−1,3,0) dirigée par (1,−1,1) | exemple | L3:p7 | III.D.2 | garder L3 |
| R170 | Droite passant par A dirigée par u, graduée par λ | figure | L3:p7 | III.D.2 | figure à extraire, L3:p7 (accompagne l'exemple R169) |
| R171 | Trois systèmes de 2 équations à 3 inconnues : plans parallèles, confondus, sécants | exemple | L7:p2-3 | III.D.2 | garder L7 |
| R172 | Droite du plan, droite de l'espace, plan de l'espace : définition par un point et des vecteurs directeurs, systèmes d'équations paramétriques | définition | L6:p10 | III.D.3 | garder L6 |
| R173 | Passer des équations paramétriques aux équations cartésiennes : échelonner en les paramètres, lire les équations de compatibilité | méthode | L6:p10 | III.D.3 | garder L6 |
| R174 | Plan passant par trois points A, B, C : équation x+y−3z+2 = 0 | exemple | L6:p10-11 | III.D.3 | garder L6 |
| R175 | Déterminer l'intersection de deux plans : rang 2, droite ; sinon vide ou plan commun | méthode | L6:p11 | III.D.4 | garder L6 |
| R176 | Intersection des plans x+y−3z+2 = 0 et x−3y+z−4 = 0 : droite, point et vecteur directeur | exemple | L6:p11 | III.D.4 | garder L6 ; la source réutilise la lettre A pour un autre point que celui de R174 |
| R177 | Déterminer l'intersection d'une droite et d'un plan : rang 3, point ; sinon vide ou la droite | méthode | L6:p11 | III.D.4 | garder L6 |
| R178 | $\mathcal M_n(\mathbb K)$ est stable par combinaison linéaire et par produit ; le produit n'y est pas commutatif si n ≥ 2 (exemple $E_{1,2}E_{2,2}=E_{1,2}$ et $E_{2,2}E_{1,2}=0$) | théorème | L1:p3,L2:p6,L3:p2,L4:p14-15,L5:p15 | IV.A.1 | mixte (l'exemple va en Annexe B avec le même identifiant) |
| R179 | Identification de $\mathcal M_1(\mathbb K)$ à $\mathbb K$ par la bijection $(a)\mapsto a$ | remarque | L4:p15,L5:p15 | IV.A.1 | garder L5 (bijection) |
| R180 | $(a)\mapsto a$ est un isomorphisme d'anneaux de $\mathcal M_1(\mathbb K)$ sur $\mathbb K$ | remarque | L4:p15 | IV.A.1 | garder L4 ; HP PT/PTSI (découle de la définition axiomatique des groupes, sur laquelle repose celle des anneaux) |
| R181 | $(\mathcal M_n(\mathbb K),+,\times)$ est un anneau, non commutatif si n ≥ 2 | proposition + preuve | L4:p15,L4:p28 | IV.A.1 | garder L4 ; HP PT/PTSI (découle de la définition axiomatique des groupes) |
| R182 | Puissances $A^k$ : $A^0=I_n$, $A^{k+1}=A^k\times A$ | définition | L1:p3,L2:p6,L3:p3,L4:p15,L5:p15 | IV.A.2 | mixte |
| R183 | $A^kA^\ell=A^{k+\ell}$ et $(A^k)^\ell=A^{k\ell}$ pour $k,\ell$ entiers naturels | propriété | L5:p15 | IV.A.2 | garder L5 |
| R184 | Calculer les puissances par récurrence : premières puissances, conjecture, preuve | méthode | L1:p6 | IV.A.2 | garder L1 (méthode 12.2, première piste) ; à regrouper dans une même méthode avec R185 et R186 |
| R185 | Calculer les puissances par la formule du binôme : A = D+N, D diagonale et N nilpotente qui commutent | méthode | L1:p6 | IV.A.2 | garder L1 (deuxième piste) ; ERREUR source L1:p6 : signe = manquant dans « $(D+N)^p\sum$ » |
| R186 | Calculer les puissances par une relation polynomiale vérifiée par A | méthode | L1:p6 | IV.A.2 | garder L1 (troisième piste) |
| R187 | Puissances de la matrice 3×3 de coefficients tous égaux à 1 : $A^k=3^{k-1}A$ | exemple | L1:p6 | IV.A.2 | garder L1 |
| R188 | Puissances de la matrice J d'ordre n de coefficients tous égaux à 1 : $J^k=n^{k-1}J$ | exemple | L3:p3 | IV.A.2 | garder L3 ; cas général de R187, gardé à part |
| R189 | Puissances d'une matrice triangulaire 3×3 par conjecture et récurrence | exemple | L2:p7 | IV.A.2 | garder L2 |
| R190 | Puissances par relation polynomiale $A^2=5A-4I_3$ | exemple | L1:p7 | IV.A.2 | garder L1 |
| R191 | A = CL avec C colonne et L ligne : il existe un scalaire λ tel que $A^2=\lambda A$ | exemple | L4:p17,L5:p17 | IV.A.2 | garder L4 ; ERREUR source L4:p17 et L5:p17 : « la matrice CL appartient à $\mathcal M_1(\mathbb K)$ », c'est LC |
| R192 | Matrice nilpotente : il existe k entier non nul tel que $A^k=0$ | définition | L1:p6,L2:p7,L3:p3,L4:p15,L5:p15 | IV.A.3 | garder L4 ; L1 : nilpotente d'ordre p, voir R193 |
| R193 | Indice de nilpotence : plus petit k non nul tel que $A^k=0$ ; propriétés de $A^k$ avant et après l'indice | définition | L1:p6,L3:p3,L4:p16,L5:p16 | IV.A.3 | contradiction C6 (L1 affirme que l'ordre est au moins 2) ; garder L4 et signaler L1 |
| R194 | Des matrices triangulaires à diagonale nulle sont nilpotentes « à vue » ; pour d'autres, il faut calculer les puissances | remarque | L1:p6 | IV.A.3 | garder L1 |
| R195 | Matrice $E_{1,2}$ d'ordre 2 nilpotente | exemple | L3:p3 | IV.A.3 | garder L3 |
| R196 | Matrice 2×2 nilpotente sans zéro, $A^2=0$ | exemple | L4:p16,L5:p16 | IV.A.3 | garder L4 |
| R197 | Matrice 3×3 nilpotente avec $A^3=0$ | exemple | L4:p16,L5:p16 | IV.A.3 | garder L4 |
| R198 | Matrices élémentaires de $\mathcal M_n(\mathbb K)$ : nilpotentes si i ≠ j, non nilpotentes si i = j | exemple | L4:p16,L5:p16 | IV.A.3 | garder L4 |
| R199 | Deux matrices carrées A et B commutent lorsque AB = BA | définition | L2:p7,L3:p3,L5:p15 | IV.A.4 | garder L5 |
| R200 | Formule du binôme pour deux matrices qui commutent | théorème | L1:p3,L2:p7,L3:p3,L4:p15,L5:p15 | IV.A.4 | mixte ; preuve : les sources renvoient seulement au cas réel, rien à l'Annexe A |
| R201 | Factorisation de $A^k-B^k$ pour deux matrices qui commutent | théorème | L1:p3,L3:p3,L4:p15,L5:p15 | IV.A.4 | garder L4 (L1 : même formule au rang k+1) ; preuve : renvoi au cas réel seulement |
| R202 | Vérifier que A et B commutent avant d'appliquer ces formules ; en général $(A+B)^2=A^2+AB+BA+B^2$ et $(A+B)(A-B)=A^2-AB+BA-B^2$ | mise en garde | L2:p7,L3:p3,L4:p15,L5:p15 | IV.A.4 | mixte |
| R203 | Puissances d'une matrice triangulaire 3×3 : $I_3$ + nilpotente d'ordre 3 | exemple | L1:p6 | IV.A.4 | garder L1 ; ERREUR source L1:p6 : somme jusqu'à n et « $n\geqslant2$ » au lieu de p ; la nilpotente notée D dans la source devient N |
| R204 | Puissances d'une matrice triangulaire 4×4 : I + N avec $N^4=0$ | exemple | L2:p7-8 | IV.A.4 | garder L2 |
| R205 | Puissances de $I_3+N$ avec $N^2=0$ ; technique valable pour une matrice triangulaire à diagonale constante | exemple | L3:p3 | IV.A.4 | garder L3 |
| R206 | Terme général d'une suite de matrices colonnes $U_{n+1}=AU_n$ : $U_n=A^nU_0$ | méthode | L1:p11 | IV.A.5 | garder L1 |
| R207 | Suite récurrente linéaire double $u_{n+2}=au_{n+1}+bu_n$ écrite avec une matrice 2×2 | méthode | L1:p11 | IV.A.5 | garder L1 |
| R208 | Deux suites récurrentes linéaires imbriquées écrites avec une matrice 2×2 | méthode | L1:p11 | IV.A.5 | garder L1 |
| R209 | Suite $U_{n+1}=AU_n$ avec A d'ordre 2 donnée, calcul de $U_n$ | exemple | L1:p11 | IV.A.5 | garder L1 (résultat de $A^n$ donné, récurrence non détaillée dans la source) |
| R210 | Matrice diagonale, notation $\mathrm{Diag}(\lambda_1,\dots,\lambda_n)$, ensemble $\mathcal D_n(\mathbb K)$ | définition | L1:p3,L2:p19,L3:p4,L4:p16,L5:p16 | IV.B.1 | mixte |
| R211 | Exemples de matrices diagonales 3×3 et 2×2 | exemple | L2:p19 | IV.B.1 | garder L2 |
| R212 | Matrice scalaire $\lambda I_n$ | définition | L1:p3,L3:p4,L4:p16,L5:p16 | IV.B.1 | mixte |
| R213 | Une matrice scalaire est diagonale et commute avec toute matrice carrée ; $(\lambda I_n)A=\lambda A=A(\lambda I_p)$ | remarque | L4:p16,L5:p16 | IV.B.1 | garder L4 ; coquille des sources : A déclarée puis M utilisée |
| R214 | Combinaison linéaire de matrices diagonales : $\lambda\,\mathrm{Diag}(\alpha_i)+\mathrm{Diag}(\beta_i)=\mathrm{Diag}(\lambda\alpha_i+\beta_i)$ | propriété | L3:p4 | IV.B.1 | garder L3 |
| R215 | Produit de matrices diagonales : $\mathrm{Diag}(\lambda_i)\mathrm{Diag}(\mu_i)=\mathrm{Diag}(\lambda_i\mu_i)$, elles commutent | proposition + preuve | L1:p3,L1:p5,L3:p4,L4:p17,L5:p17 | IV.B.1 | garder L4 (preuve : immédiat en écrivant le produit) |
| R216 | Produit de deux matrices diagonales 3×3 | exemple | L4:p6,L5:p6 | IV.B.1 | garder L4 |
| R217 | Puissances d'une matrice diagonale : $\mathrm{Diag}(\lambda_1,\dots,\lambda_n)^k=\mathrm{Diag}(\lambda_1^k,\dots,\lambda_n^k)$ | corollaire | L1:p3,L2:p19 | IV.B.1 | garder L1 (L2 : exemple 18, par récurrence) |
| R218 | Produit par une matrice diagonale : à droite, colonnes multipliées par $\lambda_j$ ; à gauche, lignes multipliées par $\lambda_i$ | méthode | L4:p17,L5:p17 | IV.B.1 | garder L4 |
| R219 | On retrouve l'effet du produit par une matrice de dilatation | exemple | L4:p17,L5:p17 | IV.B.1 | garder L4 |
| R220 | Matrice triangulaire supérieure, inférieure, triangulaire ; ensembles $\mathcal T_n^+(\mathbb K)$ et $\mathcal T_n^-(\mathbb K)$ | définition | L1:p3,L2:p19,L3:p4,L4:p17,L5:p17 | IV.B.2 | mixte |
| R221 | Deux matrices triangulaires inférieures et une triangulaire supérieure | exemple | L2:p19 | IV.B.2 | garder L2 |
| R222 | Une matrice est diagonale si et seulement si elle est triangulaire supérieure et inférieure | remarque | L2:p19,L3:p4,L4:p17,L5:p17 | IV.B.2 | garder L4 ($\mathcal T_n^+\cap\mathcal T_n^-=\mathcal D_n$) |
| R223 | Une matrice est triangulaire inférieure si et seulement si sa transposée est triangulaire supérieure, et réciproquement | remarque | L2:p23,L4:p17,L5:p17 | IV.B.2 | garder L4 |
| R224 | Toute combinaison linéaire de matrices triangulaires supérieures (resp. inférieures) l'est aussi ; les deux ensembles contiennent la matrice nulle | théorème + preuve | L2:p23,L3:p4-5,L4:p17,L5:p17 | IV.B.2 | garder L3 |
| R225 | Le produit de deux matrices triangulaires supérieures (resp. inférieures) l'est aussi, et $[AB]_{i,i}=a_{i,i}b_{i,i}$ | théorème + preuve | L1:p3,L1:p5,L2:p23,L3:p4-5,L4:p18,L4:p29,L5:p18,L5:p28 | IV.B.2 | mixte ; deux rédactions de la preuve : L3 et L4 (indices différents, même idée), garder L4 et la découpe de la somme de L3 en deuxième preuve |
| R226 | $\mathcal T_n^+(\mathbb K)$ et $\mathcal T_n^-(\mathbb K)$ sont des sous-anneaux de $\mathcal M_n(\mathbb K)$ | remarque | L4:p18 | IV.B.2 | garder L4 ; HP PT/PTSI (découle de la définition axiomatique des groupes) |
| R227 | Matrice symétrique, antisymétrique ; ensembles $\mathcal S_n(\mathbb K)$ et $\mathcal A_n(\mathbb K)$ | définition | L1:p3,L2:p22-23,L3:p4,L4:p18,L5:p18 | IV.C.1 | mixte |
| R228 | Les coefficients diagonaux d'une matrice antisymétrique sont nuls (chacun est égal à son opposé) | propriété | L2:p23,L3:p4,L4:p18,L5:p18 | IV.C.1 | mixte |
| R229 | $\mathcal S_n(\mathbb K)\cap\mathcal A_n(\mathbb K)=\{0\}$ | remarque | L4:p18,L5:p18 | IV.C.1 | garder L4 |
| R230 | Matrices symétriques 2×2 et 3×3 (L2) | exemple | L2:p22 | IV.C.1 | garder L2 |
| R231 | Matrices antisymétriques 2×2 et 3×3 (L2) | exemple | L2:p23 | IV.C.1 | garder L2 |
| R232 | Une matrice symétrique et une matrice antisymétrique 3×3 (L3) | exemple | L3:p4 | IV.C.1 | garder L3 |
| R233 | Pour toute matrice B, $BB^\top$ et $B^\top B$ sont symétriques | propriété + preuve | L2:p22 | IV.C.1 | garder L2 (présenté comme exemple 22 dans la source) |
| R234 | Si A d'ordre 2 est symétrique et inversible, alors $A^{-1}$ est symétrique | propriété | L2:p23 | V.A.2 | garder L2 ; résultat laissé à démontrer, aucune preuve dans les sources |
| R235 | Toute matrice carrée s'écrit de manière unique comme somme d'une symétrique $\frac{M+M^\top}2$ et d'une antisymétrique $\frac{M-M^\top}2$ | propriété + preuve | L2:p23,L4:p18,L5:p18 | IV.C.2 | garder L4 (existence et unicité) ; première preuve L4 (analyse-synthèse), deuxième preuve L2 (existence seule) |
| R236 | Décomposition d'une matrice 2×2 en symétrique + antisymétrique | exemple | L2:p23 | IV.C.2 | garder L2 |
| R237 | Trace d'une matrice carrée : somme des coefficients diagonaux | définition | L2:p21,L3:p5 | IV.D.1 | mixte |
| R238 | Traces d'une matrice 2×2 et d'une matrice 3×3 | exemple | L2:p21 | IV.D.1 | garder L2 |
| R239 | Linéarité de la trace | théorème + preuve | L2:p21-22,L3:p5 | IV.D.2 | garder L3 (combinaison linéaire) ; deuxième preuve : L2 (somme puis produit par α) |
| R240 | $\mathrm{tr}(A^\top)=\mathrm{tr}(A)$ | théorème + preuve | L2:p21-22 | IV.D.2 | garder L2 |
| R241 | tr(AB) = tr(BA) | théorème + preuve | L2:p21-22,L3:p5 | IV.D.2 | garder L3 (A de taille (n,p), B de taille (p,n)) ; deux preuves : L3 (sommes doubles), L2 (cas carré, réarrangement des termes) |
| R242 | AB−BA ne peut pas être égale à $I_n$ | exemple | L3:p5 | IV.D.2 | garder L3 |
| R243 | Équation ax = b dans $\mathbb R$ : trois cas ; analogie avec AX = B | remarque | L3:p9 | V.A.1 | garder L3 |
| R244 | Matrice inversible : il existe B avec $AB=BA=I_n$ | définition | L1:p3,L2:p8,L3:p9,L4:p19,L5:p19 | V.A.1 | garder L4 sans la formulation « inversible dans l'anneau » |
| R245 | L'inverse est unique, noté $A^{-1}$ | proposition + preuve | L1:p3,L2:p9,L3:p9,L4:p19,L5:p19 | V.A.1 | garder L5 ; même preuve par associativité dans L2, L3 et L5 |
| R246 | Groupe linéaire $\mathrm{GL}_n(\mathbb K)$ : ensemble des matrices inversibles de $\mathcal M_n(\mathbb K)$ | définition | L1:p3,L2:p8,L3:p9,L4:p19,L5:p19 | V.A.1 | mixte |
| R247 | $\mathrm{GL}_n(\mathbb K)$ est le groupe des éléments inversibles de l'anneau $(\mathcal M_n(\mathbb K),+,\times)$ | remarque | L4:p19 | V.A.1 | garder L4 ; HP PT/PTSI (découle de la définition axiomatique des groupes) |
| R248 | Pour n ≥ 2, deux matrices inversibles ne commutent pas en général | mise en garde | L4:p20 | V.A.1 | garder L4 ; formuler « le produit n'est pas commutatif dans $\mathrm{GL}_n(\mathbb K)$ » |
| R249 | Deux matrices inversibles 2×2 qui ne commutent pas | exemple | L4:p20 | V.A.1 | garder L4 (matrices de l'exemple R255) |
| R250 | Pourquoi une matrice inversible est carrée : si $AB=I_n$ et $BA=I_p$ alors n = tr(AB) = tr(BA) = p | remarque | L3:p10 | V.A.1 | garder L3 |
| R251 | Une matrice non nulle peut ne pas être inversible | mise en garde | L3:p10 | V.A.1 | garder L3 |
| R252 | Matrice 2×2 inversible : inverse trouvé en résolvant $AB=I$ | exemple | L2:p8 | V.A.1 | garder L2 (l'égalité BA = I est laissée au lecteur dans la source) |
| R253 | Matrice 2×2 à colonne nulle, non inversible | exemple | L2:p9 | V.A.1 | garder L2 |
| R254 | $I_n$ est inversible d'inverse $I_n$ ; la matrice nulle n'est pas inversible | exemple | L2:p9,L5:p19 | V.A.1 | garder L2 |
| R255 | Deux matrices 2×2 inversibles et leurs inverses | exemple | L4:p19,L5:p19 | V.A.1 | garder L4 |
| R256 | Matrice 3×3 inversible dont l'inverse se vérifie par le produit | exemple | L3:p10 | V.A.1 | garder L3 |
| R257 | $A^{-1}$ est inversible et $(A^{-1})^{-1}=A$ | proposition + preuve | L1:p4,L2:p9,L3:p12,L5:p20 | V.A.2 | garder L3 et L5 (même preuve) |
| R258 | Produit de deux matrices inversibles : $(AB)^{-1}=B^{-1}A^{-1}$ | proposition + preuve | L1:p4,L2:p9,L3:p12,L4:p19,L5:p20,L5:p29 | V.A.2 | mixte ; même preuve dans L2, L3 et L5 ; L4 renvoie aux anneaux |
| R259 | Attention à l'inversion de l'ordre : $(AB)^{-1}=A^{-1}B^{-1}$ est faux si A et B ne commutent pas | mise en garde | L2:p9,L3:p12 | V.A.2 | mixte |
| R260 | Produit de m matrices inversibles : $(A_1\cdots A_m)^{-1}=A_m^{-1}\cdots A_1^{-1}$ | propriété | L2:p9 | V.A.2 | garder L2 |
| R261 | $A^{-k}=(A^{-1})^k$ ; $A^k$ est inversible d'inverse $(A^{-1})^k$ ; règles sur les exposants étendues aux entiers relatifs | propriété + preuve | L2:p8,L3:p12,L4:p19,L5:p20 | V.A.2 | mixte ; preuve de L3 (récurrence puis inverse de l'inverse) |
| R262 | $A^\top$ est inversible et $(A^\top)^{-1}=(A^{-1})^\top$ | proposition + preuve | L1:p4,L2:p21,L3:p12,L4:p20,L5:p20 | V.A.2 | mixte ; même preuve dans L3, L4 et L5 |
| R263 | Simplification par une matrice inversible : AB = AC donne B = C, BA = CA donne B = C | proposition + preuve | L2:p10,L4:p19,L5:p19 | V.A.3 | garder L2 (énoncé et preuve à droite) et L4 (à gauche et à droite) |
| R264 | Si une colonne (resp. une ligne) de A est combinaison linéaire des autres, A n'est pas inversible ; condition en réalité nécessaire et suffisante | théorème + preuve | L3:p10 | V.A.4 | garder L3 ; ERREUR source L3:p10 : « $(1\ -\lambda_1\ \cdots\ -\lambda_n)$ » au lieu de $(1\ -\lambda_2\ \cdots\ -\lambda_n)$ à la fin de la preuve |
| R265 | Matrice 3×3 à colonne nulle ; matrice 3×3 dont une ligne est somme des autres | exemple | L3:p10 | V.A.4 | garder L3 |
| R266 | Toute matrice d'opération élémentaire est inversible, inverses explicites | proposition + preuve | L2:p14,L3:p13,L4:p20,L5:p20 | V.B.1 | garder L4 |
| R267 | Opération inverse de chaque opération élémentaire (vue sur les colonnes) | remarque | L4:p20,L5:p20 | V.B.1 | garder L4 ; L3:p8 a le même argument sur les systèmes, voir R129 |
| R268 | Les opérations élémentaires préservent l'inversibilité | corollaire + preuve | L3:p13,L4:p20,L5:p20 | V.B.1 | garder L4 ; L3 : par contraposition, non inversible à une étape donc A non inversible |
| R269 | Matrice inversible dont la première colonne est nulle sous $a_{1,1}$ : $a_{1,1}\neq0$ et la sous-matrice $\widetilde A$ est inversible | lemme + preuve | L4:p22,L4:p30,L5:p22,L5:p29-30 | V.B.2 | garder L4 ; préciser n ≥ 2 |
| R270 | Toute matrice inversible se transforme en $I_n$ par opérations élémentaires sur les lignes | proposition + preuve | L4:p22,L4:p30-31,L5:p22,L5:p30 | V.B.2 | garder L4 (trois étapes) |
| R271 | Matrice à l'étape 3 de la réduction : diagonale de 1, colonne j en cours d'annulation | figure | L4:p31,L5:p30 | V.B.2 | figure à extraire, L4:p31 (accompagne la preuve de R270) |
| R272 | A est inversible si et seulement si sa forme échelonnée réduite est $I_n$ | théorème + preuve | L2:p17-18 | V.B.2 | garder L2 |
| R273 | Si $E_r\cdots E_1A=I_n$ alors $A^{-1}=E_r\cdots E_1$ : les mêmes opérations transforment $I_n$ en $A^{-1}$ | propriété + preuve | L1:p8,L2:p18,L3:p13,L4:p23,L5:p23 | V.B.2 | mixte ; justification de la méthode R288 ; première preuve L4 (multiplier à droite par $A^{-1}$), deuxième preuve L2 (tableau avec $I_n$), troisième preuve L3 (produit d'inverses) |
| R274 | A est inversible si et seulement s'il existe B carrée d'ordre n avec $AB=I_n$ ou $BA=I_n$ | théorème | L1:p4,L2:p8 | V.B.3 | garder L1 (sans preuve dans les sources) |
| R275 | Système de Cramer : système AX = B dont la matrice (carrée) est inversible | définition | L3:p10,L4:p21,L5:p21 | V.C.1 | garder L4 ; version du programme ; équivalente à R276 par R277, pas de contradiction |
| R276 | Système de Cramer : système de n équations à n inconnues ayant une unique solution | définition | L6:p3 | V.C.1 | garder L6 ; à présenter comme formulation équivalente |
| R277 | (S) : AX = B est de Cramer si et seulement si A est inversible ; l'unique solution est alors $A^{-1}B$ | théorème + preuve | L1:p4,L2:p13,L3:p10,L7:p4 | V.C.1 | mixte ; preuves de L2 et L3 : sens « A inversible donc unique solution » (même preuve) ; énoncé avec « de Cramer » au sens de l'unique solution |
| R278 | (S) est de Cramer si et seulement s'il équivaut à un système triangulaire à coefficients diagonaux tous non nuls | proposition | L6:p3 | V.C.1 | garder L6 |
| R279 | (S) a une unique solution si et seulement si le système homogène associé a une unique solution | théorème | L6:p3 | V.C.1 | garder L6 ; préciser système de n équations à n inconnues |
| R280 | A est inversible si et seulement si, pour tout second membre Y, le système AX = Y a une unique solution (alors $A^{-1}Y$) | proposition + preuve | L3:p10-11,L4:p21,L4:p29,L5:p21,L5:p29 | V.C.2 | garder L4 ; même preuve dans L3, L4 et L5 |
| R281 | Équivalence : A inversible ; AX = 0 n'a que la solution nulle ; AX = B a une unique solution pour tout B | corollaire + preuve | L2:p18,L4:p21,L5:p21 | V.C.2 | garder L2 ; L4 : remarque « A inversible donc AX = 0 n'a que la solution nulle » |
| R282 | Si A n'est pas inversible, un système AX = B a soit aucune solution, soit une infinité | remarque | L2:p13 | V.C.2 | garder L2 |
| R283 | Prouver l'inversibilité et calculer l'inverse en résolvant AX = Y pour tout Y, puis identifier la matrice | méthode | L1:p7,L3:p11,L4:p21,L5:p21 | V.D.1 | mixte ; justification par R71 |
| R284 | Inverse d'une matrice 3×3 par le système (L1), $A^{-1}=\frac15(\dots)$ | exemple | L1:p8 | V.D.1 | garder L1 |
| R285 | Inverse d'une matrice 3×3 par le système (L3) | exemple | L3:p11 | V.D.1 | garder L3 |
| R286 | Matrice 3×3 non inversible par le système (L3) | exemple | L3:p11 | V.D.1 | garder L3 |
| R287 | Inverse d'une matrice 3×3 par le système (L4) | exemple | L4:p22,L5:p22 | V.D.1 | garder L4 |
| R288 | Calculer l'inverse par opérations élémentaires sur les lignes : tableau $(A\mid I_n)$ transformé en $(I_n\mid A^{-1})$ (Gauss-Jordan) | méthode | L1:p8-9,L2:p10-11,L3:p13-14,L4:p23,L5:p23 | V.D.2 | mixte ; L1 : arrêt si un zéro apparaît sur la diagonale de la forme échelonnée |
| R289 | Travailler seulement sur les lignes ou seulement sur les colonnes, sans mélanger | mise en garde | L3:p13 | V.D.2 | garder L3 |
| R290 | Comparaison des deux méthodes : opérations élémentaires plus concises, système plus efficace si A a beaucoup de zéros ; ne pas toujours suivre scrupuleusement le pivot | remarque | L4:p24,L5:p24 | V.D.2 | garder L4 sans le renvoi à l'exercice 19.12 (énoncé absent des sources) |
| R291 | Inverse par Gauss-Jordan de la matrice de R284 | exemple | L1:p9 | V.D.2 | garder L1 ; ERREUR source L1:p9 : « $L_2\leftrightarrow L_2$ » au lieu de $L_1\leftrightarrow L_2$ ; ERREUR source L1:p9 : après $L_1\leftarrow L_1-L_3$, le coefficient (1,3) devrait être 0 et non 1 |
| R292 | Inverse par opérations d'une matrice 3×3 (L2), $A^{-1}=\frac14(\dots)$ | exemple | L2:p11-12 | V.D.2 | garder L2 |
| R293 | Inverse par opérations d'une matrice 3×3 (L3), mis en parallèle avec le système | exemple | L3:p14 | V.D.2 | garder L3 |
| R294 | Inverse par opérations d'une matrice 3×3 (L4) | exemple | L4:p23,L5:p23 | V.D.2 | garder L4 |
| R295 | Inverse de la matrice 3×3 à diagonale nulle et autres coefficients égaux à 1, avec une astuce | exemple | L4:p24,L5:p24 | V.D.2 | garder L4 ; coquille « facile » pour « facilite » |
| R296 | Calculer l'inverse à partir d'une relation $a_pA^p+\dots+a_1A+a_0I_n=0$ avec $a_0\neq0$ | méthode | L1:p10 | V.D.3 | garder L1 |
| R297 | Inverse d'une matrice 3×3 avec $A^3-3A^2+A-5I_3=0$ | exemple | L1:p10 | V.D.3 | garder L1 ; mise en page de la source brouillée : lire A, $A^2$, $A^3$ dans cet ordre |
| R298 | Prouver qu'une matrice est inversible : AX = 0 de Cramer, ou A équivalente en lignes à une matrice inversible | méthode | L1:p10 | V.D.4 | garder L1 |
| R299 | Prouver que A n'est pas inversible : trouver une solution non nulle de AX = 0, c'est-à-dire une combinaison linéaire nulle non triviale des colonnes | méthode | L4:p21,L5:p21 | V.D.4 | garder L4 |
| R300 | Étudier l'inversibilité en transformant la matrice en une matrice triangulaire par opérations élémentaires (lignes et/ou colonnes) | méthode | L4:p25,L5:p25 | V.D.4 | garder L4 |
| R301 | Matrice 3×3 non inversible par réduction en lignes (L1) | exemple | L1:p10-11 | V.D.4 | garder L1 |
| R302 | Matrice 3×3 non inversible par réduction en lignes (L3) | exemple | L3:p14 | V.D.4 | garder L3 |
| R303 | Matrice 3×3 à deux colonnes égales, non inversible | exemple | L4:p21,L5:p21 | V.D.4 | garder L4 |
| R304 | Valeurs de (a,b) pour lesquelles une matrice 3×3 est inversible | exemple | L4:p25,L5:p25 | V.D.4 | garder L4 |
| R305 | Déterminant d'une matrice d'ordre 2 : ad−bc | définition | L3:p11,L7:p3 | V.E.1 | mixte ; disposition de L2 et L7 (lignes a b puis c d), L3 écrit a c puis b d |
| R306 | Une matrice d'ordre 2 est inversible si et seulement si son déterminant est non nul ; formule de l'inverse | proposition + preuve | L2:p10,L3:p11-12,L7:p4 | V.E.1 | garder L3 (équivalence) avec la disposition de L2 ; première preuve L3, deuxième preuve L2 (sens direct par vérification) |
| R307 | det(MN) = det(M)det(N) pour deux matrices d'ordre 2 | proposition | L3:p11 | V.E.1 | garder L3 ; preuve à la ligne R308 |
| R308 | Preuve de det(MN) = det(M)det(N) en taille 2 par calcul direct | preuve | L3:p12 | V.E.1 | garder L3 ; démonstration HP PT/PTSI |
| R309 | Résoudre un système 2×2 par inversion de la matrice : $X=A^{-1}Y$ | méthode | L7:p3-4 | V.E.1 | garder L7 |
| R310 | Système 2×2 de paramètre t résolu par inversion, cas t = 1 et t = −1 | exemple | L7:p4 | V.E.1 | garder L7 |
| R311 | Formules de Cramer pour un système 2×2 de déterminant non nul | théorème + preuve | L3:p12,L7:p3 | V.E.2 | mixte ; HP PT/PTSI |
| R312 | Règle pour écrire les formules de Cramer : au numérateur, remplacer la première (resp. deuxième) colonne par le second membre | méthode | L3:p12,L7:p3 | V.E.2 | mixte ; HP PT/PTSI |
| R313 | Système 2×2 de paramètre t résolu par les formules de Cramer | exemple | L7:p3 | V.E.2 | garder L7 ; HP PT/PTSI |
| R314 | Une matrice diagonale est inversible si et seulement si ses coefficients diagonaux sont tous non nuls ; inverse $\mathrm{Diag}(\lambda_1^{-1},\dots,\lambda_n^{-1})$ | corollaire + preuve | L1:p4,L3:p10,L4:p19,L5:p19 | V.E.3 | mixte ; première preuve L4 (ligne nulle), deuxième preuve L3 (colonne nulle) ; ERREUR source L3:p10 : le second produit de la vérification est écrit dans le même ordre que le premier |
| R315 | Une matrice triangulaire est inversible si et seulement si ses coefficients diagonaux sont tous non nuls | théorème + preuve | L1:p4,L2:p20,L3:p14-15,L4:p25,L4:p31,L5:p25,L5:p31 | V.E.4 | mixte ; trois preuves : L4 (récurrence avec R269), L2 (forme échelonnée réduite), L3 (opérations sur les colonnes) |
| R316 | L'inverse d'une matrice triangulaire inversible est triangulaire de même type | proposition + preuve | L1:p4,L3:p14-15,L4:p25,L4:p31,L5:p25,L5:p31 | V.E.4 | garder L4 ; deuxième preuve L3 (opérations sur les colonnes, puis transposition) |
| R317 | Les coefficients diagonaux de l'inverse d'une matrice triangulaire sont les inverses de ceux de A | propriété + preuve | L3:p14-15 | V.E.4 | garder L3 (preuve commune avec R316) |
| R318 | $\mathcal T_n^+(\mathbb K)\cap\mathrm{GL}_n(\mathbb K)$ et $\mathcal T_n^-(\mathbb K)\cap\mathrm{GL}_n(\mathbb K)$ sont stables par produit et passage à l'inverse et contiennent $I_n$ | remarque | L4:p25 | V.E.4 | garder L4 |
| R319 | Ce sont des sous-groupes de $(\mathrm{GL}_n(\mathbb K),\times)$ | remarque | L4:p25 | V.E.4 | garder L4 ; HP PT/PTSI (découle de la définition axiomatique des groupes) |
| R320 | Tout système triangulaire à coefficients diagonaux non nuls possède une et une seule solution | théorème | L3:p15 | V.E.4 | garder L3 ; conséquence directe de R315 (sens direct de R133) |
