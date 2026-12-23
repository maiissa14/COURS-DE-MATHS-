# Recoupement : réduction des endomorphismes et matrices

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | Introduction : but de la réduction (matrice la plus simple possible, objectifs, forme diagonale, limites) | remarque | L2:p1,L4:p1,L5:p1 | I.A.1 | garder L2, résumé fidèle ; portrait de C. Jordan non repris (décoratif) |
| R2 | Valeur propre d'un endomorphisme | définition | L1:p5,L2:p2,L3:p1,L5:p1,L6:p1 | I.A.1 | mixte ; E de dimension quelconque ; préciser λ ∈ K, x non nul |
| R3 | Vecteur propre d'un endomorphisme, associé à une valeur propre ; éléments propres | définition | L1:p5,L2:p2,L3:p1,L5:p1,L6:p2 | I.A.1 | mixte L2 et L6 (unicité de λ pour un vecteur propre donné) |
| R4 | Spectre d'un endomorphisme | définition | L1:p5,L2:p2,L3:p3,L5:p1,L6:p1 | I.A.1 | contradiction C4 (dimension finie seulement ou quelconque) ; garder la notation avec K en indice de L5 |
| R5 | Équation aux éléments propres u(x) = λx | définition | L1:p5 | I.A.1 | garder L1 (vocabulaire) |
| R6 | Un vecteur propre n'est jamais nul ; ensemble des vecteurs propres associés à λ | mise en garde | L1:p5,L2:p2 | I.A.1 | mixte |
| R7 | Tout multiple non nul d'un vecteur propre est un vecteur propre | propriété | L1:p5,L5:p1 | I.A.1 | garder L5 (α non nul) ; ERREUR L1 p5 : « tout vecteur de Vect(x) est un vecteur propre » est faux pour le vecteur nul (indice : remarque L1 p5, un vecteur propre ne peut pas être nul) |
| R8 | x non nul est vecteur propre si et seulement si Vect(x) est stable par u | théorème et preuve | L1:p5,L2:p2,L3:p1,L6:p2 | I.A.2 | énoncé mixte ; preuve L1 (à connaître) |
| R9 | Droites invariantes de deux transformations du plan : homothétie de rapport 2 et matrice diag(2, 3) | exemple | L4:p1 | I.A.2 | garder L4 |
| R10 | Méthode : justifier qu'un vecteur x est vecteur propre de u | méthode | L6:p10 | I.A.2 | garder L6, méthode 3.4 |
| R11 | x = (-1, -2, 1) est vecteur propre d'une matrice 3x3 | exemple | L6:p10-11 | I.A.2 | garder L6, exemple 3.4 ; renvoi à la méthode R10 |
| R12 | E_λ(u) = ensemble des x tels que u(x) = λx = Ker(u - λ id) = Ker(λ id - u) | propriété et preuve | L1:p6,L2:p2,L5:p3 | I.B.1 | énoncé L1 ; preuve L1 |
| R13 | E_λ(u) est un sous-espace vectoriel de E | théorème et preuve | L1:p6,L2:p2,L6:p3 | I.B.1 | deux preuves L1 (noyau ; combinaisons linéaires) ; ERREUR L1 p6 : « or u = id_E ∈ L(E) » à lire u - λ id_E ; ERREUR L1 p6 : « x·(αx+βx') » à lire λ·(αx+βx') |
| R14 | Sous-espace propre associé à une valeur propre | définition | L1:p6,L2:p2,L3:p2,L5:p3,L6:p3 | I.B.1 | contradiction C3 (λ valeur propre ou λ quelconque dans K) ; rappeler que E_λ(u) contient en plus le vecteur nul |
| R15 | λ valeur propre si et seulement si Ker(λ id - u) est non réduit au vecteur nul | propriété et preuve | L1:p7,L2:p2,L3:p2,L5:p3 | I.B.1 | énoncé mixte ; preuve L1 ; ERREUR L1 p7 : dernière ligne « E_λ(u) = (0_E) » à lire E_λ(u) ≠ {0_E} |
| R16 | λ valeur propre si et seulement si λ id - u n'est pas injectif | propriété et preuve | L1:p7,L2:p2,L3:p2,L6:p1 | I.B.1 | énoncé mixte (dimension quelconque) ; preuve L1 |
| R17 | Un sous-espace propre est de dimension au moins 1 ; si λ n'est pas valeur propre, E_λ(u) = {0} | remarque | L1:p7,L2:p2,L5:p3,L6:p3 | I.B.1 | mixte |
| R18 | Méthode : justifier que λ est valeur propre de u | méthode | L6:p10 | I.B.1 | garder L6, méthode 3.3 (troisième point : dimension finie, renvoi à II.B.3) |
| R19 | 0 valeur propre si et seulement si Ker(u) non réduit à 0, si et seulement si u non injectif ; Ker(u) = E_0(u) | propriété et preuve | L1:p7-8,L2:p2,L3:p2 | I.B.2 | mixte ; preuve L1 ; cas particuliers E_0, E_1, E_{-1} de L3 |
| R20 | u injectif si et seulement si 0 n'est pas valeur propre | corollaire et preuve | L1:p8 | I.B.2 | garder L1 |
| R21 | En dimension finie, u bijectif si et seulement si 0 n'est pas valeur propre | corollaire et preuve | L1:p8 | I.B.2 | garder L1 |
| R22 | E_λ(u) est stable par u, et u y induit l'homothétie de rapport λ | propriété et preuve | L1:p8,L5:p3 | I.B.3 | énoncé L1 ; preuve L1 ; preuve de L5 pour la stabilité = deuxième preuve de (i) |
| R23 | Matrice par blocs de u dans une base adaptée à E_λ(u) et à un supplémentaire | remarque | L1:p8 | I.B.3 | garder L1 (dimension finie) ; ERREUR L1 p8 : bloc supérieur droit dans M_{n-k,k}(K), à lire M_{k,n-k}(K), et bloc nul de taille (n-k, k) ; blocs renommés R et S |
| R24 | Si u et v commutent, tout sous-espace propre de u est stable par v | propriété et preuve | L2:p2 | I.B.3 | HP PT/PTSI PT/PTSI ; garder L2, avec la remarque « v(x) peut être nul » |
| R25 | Si u et v commutent et si dim E_λ(u) = 1, un vecteur propre de u associé à λ est vecteur propre de v | exemple | L6:p11 | I.B.3 | HP PT/PTSI PT/PTSI ; garder L6, exemple 3.5 (f, g renommés u, v) |
| R26 | Éléments propres d'une homothétie : spectre {κ}, E_κ(h) = E | propriété et preuve | L1:p7,19,L2:p2,L3:p5 | I.B.4 | énoncé L1, compléter E non réduit à 0 ; preuve L1 p19 (exemple 1.3.1 a) ; ERREUR L1 p19 : « hx = λx » à lire kx = λx (k : rapport), et Sp(u), u(x) à lire Sp(h), h(x) ; répond à l'exercice 1 de L2 |
| R27 | Éléments propres d'un projecteur : spectre {0, 1}, E_0(p) = G, E_1(p) = F | propriété et preuve | L1:p5,7,19,L2:p2,L3:p5,L5:p11,L6:p4 | I.B.4 | énoncé mixte, compléter F et G non réduits à 0, soit p différent de 0 et de id (L6 p4, L1 p23) ; preuve L1 p19 (exemples 1.1.1 et 1.3.1 b) ; ERREUR L1 p19 : « λx = λx × λx » à lire λx = λ²x ; « p(x) = λx » sur F à lire p(x) = 1x ; Sp(u) à lire Sp(p) |
| R28 | Éléments propres d'une symétrie : spectre {-1, 1}, E_{-1}(s) = G, E_1(s) = F | propriété et preuve | L1:p7,20,L2:p2,L3:p5,L5:p11,L6:p5 | I.B.4 | énoncé mixte, compléter F et G non réduits à 0, soit s différente de id et de -id (L6 p5) ; preuve L1 p20 (conclusion λ² = 1 non écrite dans la source) ; « réflexion » de L5 renommée symétrie |
| R29 | Figure : projection sur F parallèlement à G | figure | L1:p19 | I.B.4 | figure faite en TikZ (L1 p19) |
| R30 | Vecteurs invariants : F = Im p = Ker(p - id) ; idem pour une symétrie | remarque | L1:p7,19 | I.B.4 | garder L1 |
| R31 | Projection de K^n qui annule la dernière coordonnée : spectre {0, 1}, E_0 et E_1, somme directe | exemple | L5:p2,4 | I.B.4 | garder L5, exemples 2 et 5 réunis |
| R32 | Endomorphisme f d'un C-espace vectoriel tel que f² = -f : valeurs propres 0 et -1, forme du polynôme caractéristique | exemple | L5:p8 | I.B.4 | garder L5, exemple 8 ; ERREUR L5 p8 : « symétrie, c'est-à-dire f² = -f » ; une symétrie vérifie s² = id (L6 p5) ; proposer de supprimer « une symétrie, c'est-à-dire » ; utilise II.B (renvoi) |
| R33 | Méthode : valeurs propres en dimension infinie, par analyse-synthèse sur u(x) = λx | méthode | L6:p8 | I.B.5 | garder L6, méthode 3.1 |
| R34 | Éléments propres de u(P) = (X²-X)P(1) + (X²+X)P(-1) sur R[X] | exemple | L6:p8-9 | I.B.5 | garder L6, exemple 3.1 |
| R35 | Dérivation sur les fonctions de classe C infini : tout réel est valeur propre, E_λ = Vect(x -> exp(λx)) ; liberté de la famille des exponentielles | exemple | L1:p7,20,L2:p3,L5:p3 | I.B.5 | mixte L1 (résolution) et L2 (liberté, répond à l'exercice 3 de L3) ; ERREUR L1 p20 : « E_λ(d) = 1 » à lire dim E_λ(d) = 1 ; ERREUR L2 p3 : Ker(φ - λ id) à lire Ker(ψ - λ id) |
| R36 | Dérivation sur R[X] : 0 est la seule valeur propre, E_0 = R_0[X] | exemple | L1:p7,20-21,L2:p3 | I.B.5 | garder les trois méthodes de L1 |
| R37 | Dérivation sur R_n[X] : spectre {0} | exemple | L5:p3 | I.B.5 | garder L5 (dimension finie : distinct de R36) |
| R38 | Somme et somme directe de deux sous-espaces | définition | L5:p5 | I.C.1 | garder L5 (« en somme directe » et « en somme directe dans E ») |
| R39 | Somme et somme directe de plusieurs sous-espaces | définition | L2:p7,L5:p5 | I.C.1 | garder L5 (unicité de la décomposition du vecteur nul, version du programme) ; la forme de L2 (unicité pour tout vecteur) est R40 |
| R40 | Somme directe si et seulement si chaque vecteur de la somme se décompose de façon unique | propriété | L2:p7,L5:p5-6 | I.C.1 | garder L5, sans preuve |
| R41 | Réunion (concaténation) de bases de sous-espaces en somme directe : base de E | propriété | L2:p7,L5:p6 | I.C.1 | mixte (équivalence de L2), sans preuve |
| R42 | Somme directe si et seulement si dimension de la somme = somme des dimensions | propriété | L2:p7,L5:p6 | I.C.1 | garder L5, compléter dimension finie ; sans preuve |
| R43 | Droites engendrées par une famille libre, par une base | exemple | L5:p5 | I.C.1 | garder L5, exemple 6 |
| R44 | Deux sous-espaces propres associés à des valeurs propres distinctes sont en somme directe | propriété et preuve | L2:p2 | I.C.2 | garder L2 |
| R45 | Une somme finie de sous-espaces propres associés à des valeurs propres distinctes est directe | théorème et preuve | L1:p8-9,L2:p3,L3:p2,L5:p3-5,L6:p3 | I.C.2 | énoncé mixte ; même preuve par récurrence dans L1, L2, L5 : garder la plus complète ; ERREUR L5 p5 : « famille de n-1 vecteurs » à lire r-1 |
| R46 | La somme des E_λ(u), λ dans Sp(u), est directe | corollaire | L1:p9 | I.C.2 | garder L1 ; compléter spectre fini (programme : famille finie) |
| R47 | Une famille de vecteurs propres associés à des valeurs propres deux à deux distinctes est libre | corollaire et preuve | L1:p9,L2:p3,L3:p2,L4:p4,L5:p4,L6:p3 | I.C.3 | énoncé mixte ; première preuve L2 (somme directe), deuxième preuve L4 (récurrence, écrite pour une matrice) |
| R48 | En dimension finie n, au plus n valeurs propres distinctes (par la liberté) ; infinité possible en dimension infinie | corollaire et preuve | L1:p9,L2:p3,L5:p4 | I.C.3 | mixte ; préciser « distinctes » ; preuve L2 ; autre justification en R75 |
| R49 | Endomorphisme de R^3 de valeurs propres -4, 2, 0 : vecteurs propres et base de vecteurs propres | exemple | L5:p2,4 | I.C.3 | garder L5, exemples 1 et 4 réunis |
| R50 | Valeur propre et vecteur propre d'une matrice ; équation AV = λV | définition | L1:p12,L3:p3,L4:p1,L6:p2-3 | II.A.1 | mixte ; colonne propre notée V (voir notations), rappeler l'écriture usuelle AX = λX du programme |
| R51 | Spectre d'une matrice | définition | L1:p12,L3:p3 | II.A.1 | mixte ; préciser « dans K » |
| R52 | Sous-espace propre d'une matrice, E_λ(A) = Ker(A - λ I_n) | définition | L1:p12,L3:p3,L6:p3 | II.A.1 | garder L6 et L3 ; ERREUR L1 p12 : « l'ensemble des vecteurs propres » oublie la colonne nulle (indice : L1 p6 et l'égalité avec le noyau) |
| R53 | dim E_λ(A) = n - rg(λ I_n - A) | propriété | L3:p3,L1:p22,L2:p8 | II.A.1 | garder L3 (théorème du rang) |
| R54 | Vecteurs propres et valeurs propres d'une matrice donnée 3x3 : -2, 13, 7 | exemple | L4:p2 | II.A.1 | garder L4, exemple 1 |
| R55 | Valeur propre (1+√5)/2 de la matrice (0, 1 ; 1, 1) | exemple | L4:p2 | II.A.1 | garder L4, exemple 2 |
| R56 | Rotation de l'espace d'axe (Oz) : valeur propre 1 | exemple | L4:p3 | II.A.1 | garder L4, exemple 3 |
| R57 | Valeur propre complexe j de la matrice (0, 1 ; -1, -1) | exemple | L4:p3 | II.A.1 | garder L4, exemple 4 |
| R58 | Les éléments propres de A sont ceux de l'endomorphisme de K^n canoniquement associé | propriété et preuve | L1:p12,L3:p3,L5:p1 | II.A.2 | mixte ; justification L1 p12 ; les propriétés des endomorphismes se transposent aux matrices |
| R59 | Équivalences : λ valeur propre de A, racine de χ_A, valeur propre de l'endomorphisme associé, de tout endomorphisme représenté par A | propriété | L1:p12,L6:p2 | II.A.2 | énoncé L1 = L6 ; pas de preuve dans les sources |
| R60 | x vecteur propre de u si et seulement si sa colonne de coordonnées est vecteur propre de A = Mat(u) | propriété | L1:p13,L2:p2,L6:p3 | II.A.2 | mixte |
| R61 | Matrice diagonale : les coefficients diagonaux sont des valeurs propres, vecteurs de la base canonique | propriété et preuve | L4:p3,L5:p8 | II.A.3 | garder L4 (exemple 5, preuve incluse) et L5 (exemple 7 : toutes les valeurs propres, par χ_D) |
| R62 | Si la somme des coefficients de chaque ligne vaut λ, λ est valeur propre et la colonne de 1 est propre | propriété et preuve | L1:p16,L3:p4 | II.A.3 | énoncé L3 ; preuve L1 p16 (somme des colonnes) |
| R63 | Méthode : repérer une valeur propre en calculant la somme des colonnes | méthode | L1:p16 | II.A.3 | garder L1 (« astuce classique ») |
| R64 | Valeurs et vecteurs propres sans calcul de la matrice (1, 0, 3 ; -1, 4, 1 ; 2, 0, 2) | exemple | L1:p16,24 | II.A.3 | garder L1, exemple 2.2.1 ; ERREUR L1 p24 : « donc -1 n'est pas valeur propre » contredit par la suite (dim E_{-1} = 1) ; « (1I_3 - A)X = 0 » à lire (-1I_3 - A) ; l'argument excluant 4 triple suppose A diagonalisable, la trace suffit (7 = 8 + λ) |
| R65 | λ valeur propre de u si et seulement si det(λ id - u) = 0 (dimension finie) | théorème et preuve | L1:p9,L2:p4,L3:p3,L4:p5,L6:p1 | II.B.1 | énoncé mixte, compléter E de dimension finie dans L1 (titre du paragraphe 1.4) ; preuve L1 |
| R66 | λ valeur propre de A si et seulement si A - λ I_n non inversible, si et seulement si det(A - λ I_n) = 0 | théorème et preuve | L4:p5,L5:p7,L6:p2 | II.B.1 | énoncé mixte ; preuve L4 ; remarque L5 p7 sur le rôle de la dimension finie |
| R67 | 0 valeur propre de A si et seulement si det A = 0, si et seulement si A non inversible, rg A au plus n-1 | propriété | L2:p4,L3:p4 | II.B.1 | mixte |
| R68 | Résumé : équivalences caractérisant une valeur propre | propriété | L1:p12,L2:p4 | II.B.1 | garder L1 ; parenthèse manquante dans L1 p12, « (λ id - u)(x) = 0 » ; à placer après R71 si besoin (racine de χ) |
| R69 | x -> det(x I_n - A) est polynomiale, unitaire, de degré n ; polynôme caractéristique d'une matrice | théorème et définition, preuve | L1:p10,L2:p4-5,L3:p2-3,L4:p5,L5:p7-9,L6:p1-2 | II.B.2 | contradiction C1 (signe) ; énoncé au programme, preuve non exigible pour n au moins 4 ; première preuve L2 (permutations), deuxième preuve L1 p10 (développement, récurrence) ; preuve de L5 p9 (det(A - X I_n), permutations) même principe que L2 ; ERREUR L2 p4 : dernière ligne du déterminant, m_{n,n-1} à lire -m_{n,n-1} ; ERREUR L1 p10 : signe de la somme des Δ (coefficient -a_{i,n}) |
| R70 | Polynôme caractéristique d'un endomorphisme ; indépendance de la base | définition et preuve | L1:p9-10,L2:p4,L3:p2,L5:p7,L6:p1 | II.B.2 | mixte ; contradiction C1 ; preuve de l'indépendance L5 p7 |
| R71 | Les valeurs propres sont les racines du polynôme caractéristique | théorème et preuve | L1:p10,L2:p4,L3:p3,L4:p5,L5:p7,L6:p1 | II.B.3 | énoncé mixte ; première preuve L1, deuxième preuve L5 (par la matrice) |
| R72 | Méthode : calculer un polynôme caractéristique sous forme factorisée | méthode | L1:p10 | II.B.2 | garder L1 |
| R73 | Méthode : déterminer les éléments propres en dimension finie | méthode | L6:p9 | II.B.3 | garder L6, méthode 3.2 |
| R74 | Sur C, au moins une valeur propre ; sur R avec n impair, au moins une valeur propre réelle | propriété et preuve | L1:p10,L4:p5-6,L5:p9 | II.C.2 | mixte ; justification L4 p6 et L5 p9 pour C ; pas de preuve pour n impair |
| R75 | Au plus n valeurs propres distinctes (par le degré de χ) | corollaire et preuve | L1:p11,L4:p5-6,L5:p9,L6:p1-2 | II.C.2 | même conclusion que R48, autre preuve : renvoyer à R48 |
| R76 | Polynôme caractéristique et valeurs propres de f(x, y, z) = (2x, x+3y+z, 2x+8y+z) | exemple | L1:p9,11,21-22 | II.B.3 | garder L1, exemples 1.4.1 et 1.4.3 ; ERREUR L1 p21 : χ_u à lire χ_f |
| R77 | Polynôme caractéristique et valeurs propres de g(x, y, z) = (-y+z, x-z, z), sur R et sur C | exemple | L1:p9,11,21-22 | II.B.3 | garder L1, exemples 1.4.2 et 1.4.3 ; ERREUR L1 p21 : χ_u à lire χ_g |
| R78 | Valeur propre triple 1 : matrice (3, 2, -2 ; -1, 0, 1 ; 1, 1, 0), sous-espace propre de dimension 2 | exemple | L1:p11,22 | II.C.3 | garder L1, exemple 1.4.4 |
| R79 | Éléments propres de u(x, y, z) = (2y-z, 3x-2y, -2x+2y+z) et base de vecteurs propres | exemple | L2:p4,6,L3:p4 | II.B.3 | garder L2 (résultats donnés) ; droites propres : L2 p6 ; répond aux questions 1 et 2 de l'exercice 4 de L3 |
| R80 | Matrice (0, 1 ; -1, 0) : spectre vide sur R, {i, -i} sur C ; le spectre dépend du corps | exemple | L2:p5 | II.B.3 | garder L2 ; inclusion des spectres : R81 |
| R81 | Si K est inclus dans K', le spectre sur K est inclus dans le spectre sur K' | remarque | L2:p5 | II.B.3 | garder L2 |
| R82 | Polynôme caractéristique par le calcul : matrice 3x3 de valeurs propres -2, 7, 13 | exemple | L4:p6 | II.B.3 | garder L4, exemple 6, écrit avec det(A - X I_n) (C1) |
| R83 | Polynôme caractéristique de (0, 1 ; 1, 1) | exemple | L4:p6 | II.B.3 | garder L4, exemple 7 |
| R84 | Polynôme caractéristique de (0, 1 ; -1, -1) : aucune valeur propre réelle, j et son conjugué sur C | exemple | L4:p7 | II.B.3 | garder L4, exemple 8 |
| R85 | Polynôme caractéristique d'une matrice de rotation du plan | exemple | L4:p7 | II.B.3 | garder L4, exemple 9 |
| R86 | Déterminer a pour que 2 soit valeur propre d'une matrice 3x3 | exemple | L6:p10 | II.B.3 | garder L6, exemple 3.3 ; renvoi à la méthode R18 |
| R87 | Éléments propres de M -> TM sur M_2(R) | exemple | L6:p9-10 | II.B.3 | garder L6, exemple 3.2 |
| R88 | Une matrice réelle admet un sous-espace stable de dimension 1 ou 2 | propriété et preuve | L5:p9-10 | II.C.2 | HP PT/PTSI PT/PTSI ; énoncé et preuve L5 (exemple 9) ; vecteur complexe et parties réelle et imaginaire à renommer (voir notations) |
| R89 | Coefficients : χ_A = X^n - tr(A) X^(n-1) + ... + (-1)^n det A | théorème et preuve | L1:p10,L2:p5,10,L4:p8,L5:p8-9,L6:p1 | II.B.4 | HP PT/PTSI PT/PTSI (formule générale ; degré et caractère unitaire au programme, R69) ; contradiction C1 ; première preuve L2, deuxième preuve L5 (det(A - X I_n)) ; grandes lignes de L4 p8 et terme constant de L1 p10 : mêmes arguments ; ERREUR L2 p5 : « aucun terme... degré n-1 » à limiter à σ ≠ id |
| R90 | Cas n = 2 : χ_A = X² - tr(A) X + det A | propriété et preuve | L3:p2,L4:p8 | II.B.4 | énoncé mixte (matrice et endomorphisme) ; preuve L4 exemple 11 |
| R91 | Si A (ou u) admet n valeurs propres comptées avec multiplicité : somme = trace, produit = déterminant | théorème et preuve | L4:p7-8,L5:p8,L2:p10 | II.B.4 | énoncé L4 à compléter (« comptées avec multiplicité », χ scindé) ; preuve L4 exemple 12 (identification) ; version trigonalisable : R146 |
| R92 | Deux matrices semblables ont le même polynôme caractéristique | théorème et preuve | L1:p12,L2:p4,L3:p4,L4:p6,L6:p2 | II.B.5 | énoncé mixte ; même preuve partout : garder L1 |
| R93 | Deux matrices semblables ont les mêmes valeurs propres avec les mêmes multiplicités ; rappel même trace, même déterminant | corollaire | L1:p13,L2:p7,L3:p4,L6:p2 | II.B.5 | mixte |
| R94 | Même polynôme caractéristique n'implique pas semblables | mise en garde | L3:p4 | II.B.5 | garder L3 |
| R95 | χ_A = χ de la transposée ; même spectre | propriété | L1:p13,L2:p4 | II.B.5 | énoncé L1 (admis) ; L2 : spectres égaux par invariance du déterminant par transposition |
| R96 | Matrice triangulaire : χ_A = produit des (X - a_ii), spectre = coefficients diagonaux | propriété et preuve | L3:p4,L4:p7,L1:p17 | II.B.6 | énoncé L3 ; preuve L4 exemple 10 (C1) |
| R97 | Matrice compagnon et son polynôme caractéristique | théorème et preuve | L4:p8-9,L2:p14 | II.B.6 | HP PT/PTSI PT/PTSI ; définition, énoncé et preuve L4 (C1) ; forme de L2 (première ligne) : R167 |
| R98 | Matrice compagnon de X^n - 1 : valeurs propres = racines n-ièmes de l'unité | exemple | L4:p9 | II.B.6 | HP PT/PTSI PT/PTSI ; garder L4, exemple 13 ; diagonalisabilité : R130 |
| R99 | Rappels : racine, multiplicité d'une racine, racine simple, double, caractérisation par les dérivées | définition | L2:p5,L5:p12 | II.C.1 | mixte |
| R100 | Rappels : polynôme scindé sur K, somme des multiplicités = degré, tout polynôme scindé sur C | définition | L1:p11,L5:p12-13 | II.C.1 | mixte ; compléter « non constant » d'après le contexte et coefficient dominant non nul (L5) |
| R101 | Racines et multiplicités de (X-2)^3(X²+X+1) sur R et sur C, multiplicité lue sur une factorisation | exemple | L5:p12 | II.C.1 | garder L5, exemples 13 et 14 |
| R102 | Polynômes scindés ou non : (X-2)^3(X²+X+1) et X²+4X-3 | exemple | L5:p13 | II.C.1 | garder L5, exemple 15 |
| R103 | Multiplicité d'une valeur propre d'un endomorphisme, d'une matrice | définition | L1:p10-11,L2:p5,L3:p3,L6:p3-4 | II.C.1 | mixte ; écriture avec le maximum (L1, L6) et avec le quotient (L3) |
| R104 | χ_u = (X-1)(X-2)² : valeur propre simple et valeur propre double | exemple | L2:p5 | II.C.1 | garder L2 |
| R105 | Si χ_u est scindé : χ_u = produit des (X - λ_i)^(multiplicité) | propriété | L1:p11,L6:p4 | II.C.1 | énoncé mixte |
| R106 | Sur C, exactement n valeurs propres comptées avec multiplicité ; sur R, au plus n | théorème | L1:p11,L2:p5,L3:p3 | II.C.2 | mixte |
| R107 | Valeurs propres complexes conjuguées d'une matrice réelle : même multiplicité | propriété | L2:p6 | II.C.2 | garder L2, sans preuve |
| R108 | Si F est stable par u, le polynôme caractéristique de l'endomorphisme induit divise χ_u | théorème et preuve | L2:p6 | II.C.3 | HP PT/PTSI PT/PTSI ; garder L2 ; compléter F non réduit à 0 et E de dimension finie |
| R109 | 1 ≤ dim E_λ(u) ≤ m_λ(u) | théorème et preuve | L1:p11,L2:p6,L3:p3,L5:p13,17,L6:p4 | II.C.3 | énoncé mixte ; première preuve L1 = L5 (matrice par blocs), deuxième preuve L2 (par R108) |
| R110 | Valeur propre simple : sous-espace propre de dimension 1 | corollaire | L1:p11,L2:p6,L3:p3,L6:p4 | II.C.3 | mixte |
| R111 | Valeurs propres et multiplicités de h(x, y, z) = (2x-y-z, 2x+y-2z, 3x-y-2z) | exemple | L1:p11,23 | II.C.3 | garder L1, exemple 1.4.5 ; seule la question des valeurs propres est corrigée ; ERREUR L1 p23 : multiplicités inversées, χ_h = (X-1)²(X+1) donne m_1(h) = 2 et m_{-1}(h) = 1 |
| R112 | Endomorphisme diagonalisable | définition | L1:p13,L2:p6,L3:p4,L5:p10,L6:p4 | III.A.1 | forme L1 (base où la matrice est diagonale, version du programme) ; L5 définit par une base de vecteurs propres : équivalent par R114 |
| R113 | Base de diagonalisation, diagonaliser un endomorphisme ; non-unicité ; coefficients diagonaux = valeurs propres avec multiplicité | remarque | L1:p13,L2:p6,L3:p4,L6:p4 | III.A.1 | mixte |
| R114 | u diagonalisable si et seulement s'il existe une base de vecteurs propres | théorème et preuve | L1:p13,L3:p4,L6:p4 | III.A.1 | énoncé mixte ; preuve L1 (à connaître) |
| R115 | Diagonaliser revient à écrire u comme combinaison linéaire de projecteurs | remarque | L2:p8 | III.B.1 | HP PT/PTSI PT/PTSI ; garder L2 |
| R116 | Matrice diagonalisable | définition | L1:p15,L2:p7,L3:p6,L4:p10,L5:p10,L6:p5 | III.A.2 | mixte ; préciser « sur K » (R ou C : L6 p5) |
| R117 | A diagonalisable si et seulement si l'endomorphisme associé l'est, si et seulement si tout endomorphisme représenté par A l'est | théorème et preuve | L1:p15-16,L3:p6,L5:p10-11,L6:p5 | III.A.2 | énoncé L6 (théorème 3.13) ; preuve L5 (proposition 5) |
| R118 | Une matrice n'est pas toujours diagonalisable ; pas de stabilité par addition ni par composition | mise en garde | L2:p7 | III.A.2 | garder L2 |
| R119 | La matrice (0, 1 ; 0, 0) n'est pas diagonalisable | exemple | L2:p7 | III.A.2 | garder L2 ; répond au cas N de l'exercice 8 de L3 |
| R120 | Les colonnes de P sont des vecteurs propres de A ; coefficients de D = valeurs propres avec multiplicité | propriété et preuve | L1:p15,L3:p6,L6:p5 | III.A.3 | énoncé mixte ; preuve L1 = L6 (AP = PD colonne par colonne) |
| R121 | Homothéties, projecteurs, symétries sont diagonalisables ; matrices, polynômes caractéristiques, multiplicités | théorème et preuve | L1:p13,23,L2:p7,L3:p5,L5:p11,L6:p4-5 | III.A.4 | énoncé L3 ; première preuve L1 p23 (exemple 2.1.1), deuxième preuve L5 p11 (exemples 11 et 12) ; hypothèse L6 (différent de 0, id, -id) seulement pour le spectre ; ERREUR L1 p23 : « F et G deux sev de G » à lire de E ; B_G = (g_{m+1}, ..., g_m) à lire g_n |
| R122 | u diagonalisable si et seulement si E est somme directe des sous-espaces propres | théorème et preuve | L1:p13-14,L2:p7,L3:p5,L5:p12,L6:p4 | III.B.1 | énoncé mixte ; première preuve L1, deuxième preuve L2, preuve L5 : même principe que L1, garder la plus complète |
| R123 | u diagonalisable si et seulement si dim E = somme des dimensions des sous-espaces propres | théorème et preuve | L1:p14,L2:p7,L3:p5 | III.B.1 | énoncé mixte ; preuve L1 |
| R124 | u diagonalisable si et seulement si χ_u scindé et multiplicités = dimensions | théorème et preuve | L1:p14-15,L2:p7-8,L3:p5,L5:p13-14,17-18,L6:p4 | III.B.2 | énoncé mixte ; première preuve L1, deuxième preuve L2, troisième preuve L5 (dimensions minorées par n_i) ; fusionner celles qui sont identiques ; L5 p18 : F ⊂ E et égalité des dimensions |
| R125 | Traduction matricielle : liste d'équivalences pour A diagonalisable | théorème | L1:p16,L5:p14,L6:p5 | III.B.2 | énoncé L1 (sept assertions) ; sans preuve |
| R126 | χ_u non scindé implique u non diagonalisable | corollaire | L2:p8,L3:p5 | III.B.2 | mixte |
| R127 | n valeurs propres distinctes en dimension n implique diagonalisable (endomorphisme) | théorème et preuve | L1:p15,L3:p6,L5:p10 | III.B.3 | énoncé mixte ; preuve L1 = L5 (exemple 10) |
| R128 | χ scindé à racines simples implique diagonalisable (endomorphisme et matrice) | théorème et preuve | L1:p15-16,L2:p8,L3:p6,L5:p14,L6:p4-5 | III.B.3 | énoncé mixte ; première preuve L1 (n valeurs propres), deuxième preuve L2 = L5 (dimensions) |
| R129 | Matrice à n valeurs propres distinctes : P formée des colonnes propres, P^(-1)AP diagonale | théorème et preuve | L4:p10-11 | III.B.3 | garder L4, proposition 6 |
| R130 | Matrice de permutation circulaire diagonalisable sur C | exemple | L5:p14-15 | III.B.3 | garder L5, exemple 17 ; suite de R98 |
| R131 | En dimension n sur R, n-1 valeurs propres réelles impliquent n valeurs propres réelles | remarque | L1:p15 | III.B.3 | garder L1, compléter « comptées avec multiplicité » |
| R132 | Toute matrice symétrique réelle est diagonalisable (théorème spectral) ; faux pour les symétriques complexes ; matrice de passage orthogonale | théorème | L6:p5,L2:p8 | III.B.4 | mixte ; sans preuve ; au programme PT (chapitre des espaces euclidiens) |
| R133 | Toute matrice symétrique réelle 2x2 est diagonalisable sur R | exemple | L5:p14 | III.B.4 | garder L5, exemple 16 |
| R134 | Matrice de rang 1 et de trace non nulle : diagonalisable, valeurs propres 0 et λ | propriété | L3:p6 | III.B.4 | garder L3, compléter n au moins 2 ; sans preuve |
| R135 | Unique valeur propre λ : A diagonalisable si et seulement si A = λ I_n | propriété et preuve | L3:p6,L2:p10,L6:p14 | III.B.4 | énoncé L3 ; preuve : argument A = P(λI)P^(-1) = λI de L2 p10 et L6 p14, écrit dans des cas particuliers |
| R136 | Si A est diagonalisable, A^k, la transposée et l'inverse le sont | propriété | L3:p6-7 | III.B.4 | garder L3 ; justification donnée seulement pour A^k (p7) |
| R137 | Matrice à 1 au-dessus de la diagonale : jamais diagonalisable | exemple | L5:p15 | III.B.2 | garder L5, exemple 18 (n au moins 2) |
| R138 | Méthode : étudier la diagonalisabilité | méthode | L2:p8,L3:p7,L6:p11 | III.C.1 | mixte L2 (étape 1), L3 (cas 1 à 4), L6 (méthode 3.5) |
| R139 | Méthode : diagonaliser une matrice | méthode | L2:p8,L3:p7,L4:p11,L5:p15,L6:p12 | III.C.2 | mixte ; garder la version générale (L5, L6) et le cas de n valeurs propres distinctes (L4) |
| R140 | Diagonalisabilité de trois matrices A, B, C (sur R, sur C) | exemple | L2:p8 | III.C.1 | garder L2 (conclusions données) ; la diagonalisation effective n'est pas corrigée : écartée ; C répond au cas M de l'exercice 8 de L3 |
| R141 | La matrice (0, 3, -1 ; 2, 1, -1 ; 2, -3, 3) est diagonalisable | exemple | L1:p16,25 | III.C.1 | garder L1, exemple 2.2.2 ; matrice de passage non donnée : question « diagonaliser » écartée |
| R142 | La matrice (0, 1, 1 ; 1, 2, -1 ; -1, 1, 2) n'est pas diagonalisable | exemple | L6:p11-12 | III.C.1 | garder L6, exemple 3.6 |
| R143 | Diagonalisation de (4, -2 ; 1, 1) | exemple | L4:p12 | III.C.2 | garder L4, exemple 15 |
| R144 | Diagonalisation de (1, 0, 0 ; 5, -4, 0 ; 6, -6, 2) | exemple | L4:p12-13 | III.C.2 | garder L4, exemple 16 |
| R145 | Diagonalisation de (1, 0, 0 ; 0, 1, 0 ; 1, -1, 2), valeur propre double | exemple | L5:p16 | III.C.2 | garder L5, exemple 19 |
| R146 | χ scindé : trace = somme des valeurs propres, déterminant = produit, avec multiplicités (u et A) | théorème et preuve | L1:p17,L2:p10,L3:p7-8,L6:p6-7 | IV.B.2 | énoncé L1 ; première preuve L1 (base de trigonalisation), deuxième preuve L2 (identification des coefficients) |
| R147 | Diagonalisation de (5, 2, 4 ; 12, 3, 8 ; -12, -4, -9) | exemple | L6:p12-13 | III.C.2 | garder L6, exemple 3.7 |
| R148 | Endomorphisme trigonalisable | définition | L1:p16,L2:p9,L3:p7,L6:p6 | IV.A.1 | contradiction C2 (supérieure seulement, ou supérieure ou inférieure) |
| R149 | Base de trigonalisation, trigonaliser : condition sur Vect(e_1, ..., e_k) | remarque | L1:p16,L6:p6,L3:p8 | IV.A.1 | garder L6 (cas supérieur et inférieur) ; coefficients diagonaux = valeurs propres avec multiplicité (L3 p8) |
| R150 | Tout endomorphisme diagonalisable est trigonalisable, réciproque fausse | remarque | L1:p16,L6:p6 | IV.A.1 | garder L6 |
| R151 | Matrice trigonalisable | définition | L1:p17,L2:p9,L3:p8,L6:p6 | IV.A.2 | mixte ; contradiction C2 ; préciser « sur R, sur C » (L6) |
| R152 | A trigonalisable si et seulement si l'endomorphisme associé l'est, et tout endomorphisme représenté par A | propriété | L1:p17,L3:p8,L6:p7 | IV.A.2 | garder L6 (théorème 3.20, iii et iv) |
| R153 | Matrice triangulaire T semblable à A : coefficients diagonaux = valeurs propres avec multiplicité | remarque | L1:p17,L2:p9,L3:p8 | IV.A.2 | mixte ; calcul de χ_T de L1 |
| R154 | u (ou A) trigonalisable si et seulement si son polynôme caractéristique est scindé | théorème et preuve | L1:p16-17,L2:p9,L3:p7,L6:p6-7 | IV.B.1 | énoncé mixte, au programme ; preuve L2 (la démonstration n'est pas demandée par le programme) ; ERREUR L2 p9 : bloc P'^(-1) M P' à lire P'^(-1) M' P' |
| R155 | Sur C, tout endomorphisme en dimension finie et toute matrice sont trigonalisables | corollaire et preuve | L1:p17,L2:p9,L3:p7-8,L6:p6-7 | IV.B.1 | énoncé L6, compléter dimension finie dans L1 ; preuve L1 (d'Alembert-Gauss) |
| R156 | tr(A^k) = somme des λ_i^k | propriété | L2:p10 | IV.B.2 | HP PT/PTSI PT/PTSI ; garder L2 ; justification : trigonalisabilité sur C |
| R157 | Méthode : prouver qu'une matrice est trigonalisable | méthode | L6:p13 | IV.B.1 | garder L6, méthode 3.7 |
| R158 | Trigonalisabilité et diagonalisabilité de (3, a ; 2, 1) selon a | exemple | L6:p13-14 | IV.B.1 | garder L6, exemple 3.8 ; « théorème 3.15 » à lire proposition 3.15 |
| R159 | Trigonalisation en dimension 2 : formes réduites selon les valeurs propres | propriété et preuve | L2:p10 | IV.C.1 | HP PT/PTSI PT/PTSI (technique de trigonalisation effective) ; garder L2 |
| R160 | Trigonaliser (0, -1 ; 1, 2) | exemple | L1:p17,25 | IV.C.1 | HP PT/PTSI PT/PTSI pour la partie « trigonaliser » ; garder L1, exemple 3.2.1 ; ERREUR L1 p25 : base de R^3 à lire R^2 ; T = (1, -1 ; 0, 1) |
| R161 | Trigonalisation en dimension 3 : formes réduites selon les multiplicités | propriété et preuve | L2:p10-11 | IV.C.2 | HP PT/PTSI PT/PTSI ; garder L2 ; ERREUR L2 p11, racine triple et dim E_λ = 2 : la matrice affiche λ_1, λ_2, λ_2, à lire λ, λ, λ ; le cas dim E_λ = 1 est annoncé mais non traité |
| R162 | Méthode : trigonaliser une matrice 3x3 de polynôme (X-λ)²(X-β) | méthode | L6:p14 | IV.C.2 | HP PT/PTSI PT/PTSI ; garder L6, méthode 3.8 |
| R163 | Trigonaliser (0, 1, 1 ; 1, 2, -1 ; -1, 1, 2) | exemple | L6:p14-15 | IV.C.2 | HP PT/PTSI PT/PTSI ; garder L6, exemple 3.9 ; suite de R142 |
| R164 | Endomorphisme nilpotent, matrice nilpotente | définition | L2:p11 | IV.D.1 | garder L2 ; notion citée au programme PTSI (éléments nilpotents) |
| R165 | Indice de nilpotence | définition | L2:p11 | IV.D.1 | HP PT/PTSI PT/PTSI ; garder L2 |
| R166 | Une matrice 3x3 nilpotente | exemple | L2:p11 | IV.D.1 | garder L2 (affirmation) ; la question sur l'indice, non corrigée, est écartée |
| R167 | Suites récurrentes d'ordre ℓ : écriture matricielle (matrice compagnon), base de l'espace si ℓ valeurs propres simples | propriété et preuve | L2:p14 | V.B.2 | HP PT/PTSI PT/PTSI ; garder L2 ; ERREUR L2 p14 : λ_1, ..., λ_n à lire λ_1, ..., λ_p |
| R168 | Indice de nilpotence au plus dim E ; u^n = 0 | théorème et preuve | L2:p11-12 | IV.D.1 | HP PT/PTSI PT/PTSI ; garder L2 |
| R169 | Indice maximal n : base (u^(n-1)(x), ..., u(x), x) et matrice associée, non diagonalisable | propriété | L2:p12 | IV.D.1 | HP PT/PTSI PT/PTSI ; garder L2 |
| R170 | u nilpotent si et seulement si u trigonalisable de seule valeur propre 0 | théorème et preuve | L2:p12 | IV.D.2 | HP PT/PTSI PT/PTSI ; garder L2 |
| R171 | A = PDP^(-1) : A^k = P D^k P^(-1), avec D^k diagonale | théorème et preuve | L1:p17-18,L2:p12,L3:p7,L4:p10 | V.A.1 | énoncé mixte ; première preuve L1 (récurrence), deuxième preuve L4 (produit télescopique) ; A^k diagonalisable dans la même base (L3) |
| R172 | Puissances de (1, 2 ; 3, -4) | exemple | L4:p10 | V.A.1 | garder L4, exemple 14 |
| R173 | Puissances de (4, 1, -1 ; 2, 5, -2 ; 1, 1, 2) | exemple | L1:p18,26 | V.A.1 | garder L1, exemple 4.1.1 ; ERREUR L1 p26 : vecteur de E_5 (1, -2, 1) à lire (1, 2, 1) (indice : P réécrite avec 2 plus bas) ; première ligne de 2P^(-1) à lire (1, -1, 1) ; dans PD^n, dernière ligne à lire 3^n, 3^n, 5^n ; dans A^n, « 2×3 + 5^n » à lire 3^n + 5^n et « -3 + 5^n » à lire -3^n + 5^n (indice : n = 0 doit donner I_3, n = 1 doit donner A) |
| R174 | Méthode : puissances d'une matrice trigonalisable, T = D + N et formule du binôme si D et N commutent | méthode | L2:p12-13 | V.A.2 | HP PT/PTSI PT/PTSI (trigonalisation effective) ; garder L2 |
| R175 | Puissances de T = (2, 1, 1 ; 0, 2, 1 ; 0, 0, 2) par le binôme | exemple | L1:p18,26-27 | V.A.2 | garder L1, exemple 4.1.2 (binôme et matrices nilpotentes au programme PTSI) ; conjecture par récurrence non achevée ; ERREUR L1 p27 : dernière matrice, coefficient (3, 3) nul à lire 2^n et coefficient (1, 3) manquant (indice : matrice précédente) |
| R176 | Suite récurrente linéaire d'ordre 2 : expression du terme général | théorème et preuve | L2:p13 | V.B.1 | énoncé L2 (théorème 6.32), compléter a, b réels et « équation caractéristique » (non définie dans l'énoncé) ; la preuve utilise a u_{n+2} + b u_{n+1} + c u_n = 0, avec a non nul : harmoniser ; ERREUR L2 p13 : « A admet deux racines simples » à lire valeurs propres ; constantes A, B à renommer |
| R177 | Espace vectoriel de dimension 2 des suites vérifiant la relation d'ordre 2 | propriété | L2:p13 | V.B.1 | garder L2 ; preuve : cas ℓ = 2 de R178 |
| R178 | Suites récurrentes linéaires d'ordre ℓ : espace vectoriel de dimension ℓ | théorème et preuve | L2:p14 | V.B.2 | HP PT/PTSI PT/PTSI ; garder L2, théorème 6.33 |
| R179 | Système différentiel linéaire d'ordre 1 à coefficients constants, écriture matricielle | définition | L2:p15 | V.C.1 | HP PT/PTSI PT/PTSI ; garder L2 |
| R180 | Solutions de U' = AU quand A est diagonalisable | théorème et preuve | L2:p15 | V.C.1 | HP PT/PTSI PT/PTSI ; garder L2, théorème 6.34 ; constantes dans K (la preuve écrit R) |
| R181 | Méthode : résoudre U' = AU, A diagonalisable, sans calculer P^(-1) ; solutions réelles par parties réelle et imaginaire | méthode | L2:p15 | V.C.1 | HP PT/PTSI PT/PTSI ; garder L2 |
| R182 | Méthode : résoudre U' = AU, A trigonalisable, en remontant | méthode | L2:p15-16 | V.C.2 | HP PT/PTSI PT/PTSI ; garder L2 |
| R183 | Une équation différentielle linéaire scalaire d'ordre n se ramène à un système d'ordre 1 | propriété | L2:p16 | V.C.3 | HP PT/PTSI PT/PTSI ; garder L2 ; ERREUR L2 p16 : colonne écrite avec y, y', à lire x, x' |
| R184 | Solutions réelles de ax'' + bx' + cx = 0 selon les racines de l'équation caractéristique | théorème et preuve | L2:p16-17 | V.C.3 | garder L2 (résultat au programme PTSI ; la preuve par les systèmes ne l'est pas) ; ERREUR L2 p17 : « y(t) = (c_1 t + c_2) e^(λt) » à lire y_1(t) |
