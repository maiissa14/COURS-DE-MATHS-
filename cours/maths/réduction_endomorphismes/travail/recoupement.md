# Tableau de recoupement : Réduction des endomorphismes

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | Somme, somme directe et supplémentaires de 2 puis r sous-espaces ; caractérisation par l'unicité de la décomposition du vecteur nul | définition | L7:p5 | I.A.1 | garder L7 ; réunir le cas de 2 et le cas de r sous-espaces ; « somme directe dans E » = somme directe et somme égale à E, notation E = F_1 ⊕ … ⊕ F_r |
| R2 | Famille libre (resp. base) et droites en somme directe (resp. de somme directe égale à E) | exemple | L7:p5 | I.A.1 | garder L7 |
| R3 | Somme directe si et seulement si décomposition unique de tout vecteur de la somme ; cas E = F_1 ⊕ … ⊕ F_r | proposition | L7:p5-6,L4:p7 | I.A.2 | mixte ; HP PT/PTSI (« toute autre caractérisation est hors programme ») |
| R4 | E = F_1 ⊕ … ⊕ F_r si et seulement si la concaténation de bases des F_i est une base de E | proposition | L4:p7 | I.A.2 | garder L4 (sans preuve) ; HP PT/PTSI (autre caractérisation) |
| R5 | Somme directe si et seulement si dim de la somme = somme des dimensions ; cas de E | proposition | L7:p6,L4:p7 | I.A.2 | mixte ; HP PT/PTSI (autre caractérisation ; le sens direct est au programme : R7) |
| R6 | Si E = F_1 ⊕ … ⊕ F_r, la réunion de bases des F_i est une base de E (base adaptée) | propriété | L7:p6 | I.A.3 | garder L7 ; compléter : dimension finie |
| R7 | Dimension d'une somme directe : somme des dimensions | propriété | L7:p6 | I.A.3 | sens direct de R5, énoncé seul |
| R8 | Sous-espace stable par u : pour tout x de F, u(x) dans F (soit u(F) inclus dans F) | définition | L1:p3 | I.B.1 | garder L1 |
| R9 | Endomorphisme induit (restriction) de u sur un sous-espace stable F | définition | L1:p5 | I.B.1 | garder L1 ; notation u_F annoncée (sources : f_|F, u_|F) ; même objet que l'« endomorphisme induit » du programme |
| R10 | Rotation de R^3 d'axe e_3 et d'angle θ : F_1 = Vect(e_1,e_2) et F_2 = Vect(e_3) stables, matrice par blocs | exemple | L1:p3-4 | I.B.1 | garder L1 ; ERREUR (f au lieu de r_θ) |
| R11 | F stable : matrice triangulaire par blocs dans une base de E qui complète une base de F ; bloc A = matrice de l'induit | propriété | L1:p4 | I.B.2 | garder L1 (justification comprise dans le texte) |
| R12 | E = F_1 ⊕ F_2 avec F_1 et F_2 stables : matrice diagonale par blocs dans une base adaptée | remarque | L1:p4,L4:p1 | I.B.2 | garder L1 |
| R13 | Si u et v commutent, Ker v et Im v sont stables par u | proposition + preuve | L1:p5 | I.B.3 | garder L1 |
| R14 | Idée de la réduction : chercher une base où la matrice est la plus simple ; objectifs ; une base de diagonalisation impose det(u - λ id) = 0 | remarque | L4:p1,L6:p1,L9:p1 | II.A.1 | mixte ; ne pas garder la citation ni le portrait |
| R15 | Deux transformations de R^2 : homothétie de rapport 2 et diag(2,3) ; droites globalement invariantes | exemple | L6:p1 | II.A.1 | garder L6 |
| R16 | Valeur propre et vecteur propre (non nul) d'un endomorphisme ; éléments propres ; équation aux éléments propres u(x) = λx | définition | L3:p5,L4:p2,L5:p1,L7:p1,L8:p1-2,L9:p1-2 | II.A.2 | mixte ; E de dimension quelconque ; donner le vocabulaire « éléments propres » et « équation aux éléments propres » |
| R17 | Spectre Sp(u) | définition | L3:p5,L4:p2,L5:p3,L7:p1,L8:p1,L9:p4 | II.A.2 | contradiction C4 (dimension finie ou quelconque) ; Sp_K(u) si le corps doit être précisé |
| R18 | Un vecteur propre est associé à une unique valeur propre | propriété | L8:p2,L9:p1 | II.A.2 | garder L8 (« nécessairement unique ») ; sans preuve |
| R19 | Un vecteur propre n'est jamais nul (sinon tout scalaire serait valeur propre) | mise en garde | L3:p5,L4:p2 | II.A.2 | mixte |
| R20 | Si x est vecteur propre, αx aussi pour tout α non nul | remarque | L7:p1,L3:p5 | II.A.2 | garder L7 ; ERREUR L3 p.5 (« tout vecteur de Vect(x) » : le vecteur nul est à exclure) |
| R21 | Si K est inclus dans K', alors Sp_K(u) est inclus dans Sp_K'(u) | propriété | L4:p5,L9:p8 | II.A.2 | garder L4 ; énoncé à compléter : A matrice à coefficients dans K (l'inclusion s'entend pour une matrice de u) |
| R22 | Un vecteur non nul x est vecteur propre de u si et seulement si la droite Vect(x) est stable par u | théorème + preuve | L3:p5,L4:p2,L5:p1,L8:p2,L9:p1 | II.A.3 | mixte ; preuve L3 |
| R23 | Projection de R^n sur les n-1 premières coordonnées : Sp = {0,1}, sous-espaces propres, somme directe | exemple | L7:p2,4 | II.B.4 | garder L7 |
| R24 | Dérivation sur R[X] : seule valeur propre 0, E_0 = polynômes constants | exemple | L3:p7,20-21,L4:p3 | II.B.1 | mixte ; garder les 3 méthodes de L3 |
| R25 | Dérivation sur R_n[X] : Sp = {0} | exemple | L7:p2-3 | II.B.1 | garder L7 |
| R26 | Dérivation sur C^∞(R) : toute valeur réelle λ est valeur propre, E_λ = Vect(x ↦ e^(λx)) | exemple | L3:p7,20,L4:p3,L7:p3,L9:p3 | II.B.1 | mixte ; ERREURS L3 p.20 et L4 p.3 |
| R27 | Sous-espace propre E_λ(u) = Ker(u - λ id) = Ker(λ id - u) = {x, u(x) = λx} | définition | L3:p6,L4:p2,L5:p2,L7:p3,L8:p3,L9:p1 | II.B.1 | contradiction C3 (λ valeur propre ou scalaire quelconque) |
| R28 | E_λ(u) est un sous-espace vectoriel ; il est formé de 0_E et des vecteurs propres associés à λ (l'ensemble des vecteurs propres seul n'en est pas un) | théorème + preuves | L3:p6,L4:p2,L7:p3,L8:p3,L9:p1 | II.B.1 | mixte ; deux preuves L3 (noyau, puis combinaison linéaire) et preuve de E_λ(u) = Ker(u - λ id) ; ERREURS L3 p.6 |
| R29 | Si λ n'est pas valeur propre, Ker(u - λ id) = {0_E} | remarque | L4:p2,L9:p1 | II.B.1 | garder L4 |
| R30 | Si λ est valeur propre, dim E_λ(u) ≥ 1 | propriété + preuve | L3:p7,L7:p3,L8:p3 | II.B.1 | mixte ; compléter : E_λ(u) de dimension finie, sinon E_λ(u) ≠ {0_E} |
| R31 | Cas particuliers : E_0(u) = Ker u, E_1(u) = Ker(id - u), E_(-1)(u) = Ker(id + u) | remarque | L5:p2,L3:p7,L9:p2 | II.B.1 | mixte |
| R32 | λ valeur propre de u si et seulement si Ker(λ id - u) ≠ {0_E}, si et seulement si λ id - u n'est pas injectif | propriété + preuve | L3:p7,L4:p2,L5:p2,L7:p3,L8:p1,L9:p1-2 | II.B.2 | mixte ; preuve L3 ; ERREUR L3 p.7 |
| R33 | 0 est valeur propre de u si et seulement si u n'est pas injectif ; u injectif si et seulement si 0 n'est pas valeur propre ; en dimension finie, u bijectif si et seulement si 0 n'est pas valeur propre | corollaire + preuve | L3:p8,L4:p2,L7:p6,L9:p2 | II.B.2 | garder L3 (trois conséquences) ; répond au mini-exercice 1 de L7 p.6 |
| R34 | Méthode : valeurs propres en dimension infinie, par analyse-synthèse | méthode | L8:p8 | II.B.2 | garder L8 |
| R35 | u(P) = (X^2-X)P(1) + (X^2+X)P(-1) sur R[X] : Sp = {0, 2, -2} et sous-espaces propres | exemple | L8:p8-9 | II.B.2 | garder L8 ; variable polynomiale X et polynômes P, Q : changement local à annoncer |
| R36 | Méthode : justifier qu'un scalaire λ est valeur propre | méthode | L8:p10 | II.B.2 | garder L8 ; les trois points sont trois possibilités (au choix) ; la troisième renvoie à R82 |
| R37 | Valeur de a pour que 2 soit valeur propre d'une matrice 3×3 : a = -2 | exemple | L8:p10 | III.B.1 | garder L8 |
| R38 | Méthode : justifier qu'un vecteur est vecteur propre | méthode | L8:p10 | II.A.3 | garder L8 ; coquille « On établir » : « On établit » |
| R39 | x = (-1,-2,1) vecteur propre associé à 2 d'une matrice 3×3 | exemple | L8:p10-11 | II.A.3 | garder L8 |
| R40 | Si u et v commutent et dim E_λ(u) = 1, tout vecteur propre de u associé à λ est vecteur propre de v | exemple | L8:p11 | II.B.3 | garder L8 ; renommer f, g en u, v |
| R41 | E_λ(u) est stable par u et u y induit l'homothétie de rapport λ | propriété + preuves | L3:p8,L7:p3,L1:p3 | II.B.3 | garder L3 (deux points) ; preuves L3 puis L7 |
| R42 | Si u et v commutent, tout sous-espace propre de u est stable par v ; v(x) peut être nul, donc v(x) n'est pas forcément vecteur propre | proposition + preuve + mise en garde | L4:p2,L9:p3 | II.B.3 | garder L4 |
| R43 | En dimension finie, matrice de u dans une base qui complète une base de E_λ(u) : blocs λI_k, A, 0, B | remarque | L3:p8 | II.B.3 | garder L3 ; ERREUR (tailles des blocs) |
| R44 | Homothétie de rapport k : seule valeur propre k, E_k = E ; polynôme caractéristique (X-k)^n, diagonalisable dans toute base | propriété + preuve | L3:p7,19,23,L5:p5,L4:p2,L9:p2 | II.B.4 | mixte ; compléter : E ≠ {0_E} ; la partie polynôme caractéristique et diagonalisation (dimension finie) est à rappeler en IV.C.1 |
| R45 | Projecteur p sur F parallèlement à G : Sp = {0,1}, E_1 = F = Im p, E_0 = G = Ker p | propriété + preuve | L3:p5,7,19,L7:p6,11,L8:p4,L4:p2,L5:p5,L9:p2 | II.B.4 | contradiction C5 (hypothèse F et G non nuls) ; preuves L3 p.19 (exemples 1.1.1 et 1.3.1) ; ERREURS L3 p.19 |
| R46 | Figure : projection sur F parallèlement à G, composantes x_F et x_G | figure | L3:p19 | II.B.4 | « Figure à extraire », à placer après R45 |
| R47 | Symétrie s par rapport à F parallèlement à G : Sp = {-1,1}, E_1 = F, E_(-1) = G | propriété + preuve | L3:p7,20,L7:p11,L8:p5,L4:p2,L5:p5,L9:p2 | II.B.4 | contradiction C5 ; preuve L3 p.20 ; L7 dit « réflexion » : garder « symétrie » |
| R48 | Endomorphisme d'un C-espace vectoriel tel que u∘u = -u : valeurs propres possibles 0 et -1, polynôme caractéristique X^a (X+1)^b | exemple | L7:p8 | III.B.1 | garder L7 ; ERREUR (le mot « symétrie » est faux) ; C1 (signe du polynôme caractéristique) |
| R49 | Deux sous-espaces propres associés à des valeurs propres distinctes ont une intersection nulle | proposition + preuve | L4:p2,L7:p6 | II.C.1 | garder L4 ; répond au mini-exercice 4 de L7 p.6 |
| R50 | Une somme finie de sous-espaces propres associés à des valeurs propres deux à deux distinctes est directe ; conséquence : la somme de tous les sous-espaces propres est directe | théorème + preuves | L3:p8-9,L4:p3,L5:p2,L7:p3-5,L8:p3,L9:p4 | II.C.1 | mixte ; même récurrence dans L3, L4 et L7 : garder la plus complète (L3), signaler les variantes ; ERREUR L7 p.5 (n-1 au lieu de r-1) |
| R51 | Des vecteurs propres associés à des valeurs propres deux à deux distinctes forment une famille libre | corollaire + preuves | L3:p9,L4:p3,L5:p2,L6:p4,L7:p4,L8:p3,L9:p4 | II.C.2 | mixte ; première preuve L4 (conséquence de R50), deuxième preuve L6 (récurrence directe sur les colonnes) |
| R52 | La famille des fonctions x ↦ e^(λx) est libre, comme famille de vecteurs propres de la dérivation | exemple | L4:p3,L5:p2,L9:p4 | II.C.2 | garder L4 ; répond à l'exercice 3 de L5 |
| R53 | En dimension finie n, u a au plus n valeurs propres distinctes ; en dimension infinie il peut y en avoir une infinité | corollaire + preuve | L3:p9,11,L4:p3,L7:p4,9,L8:p1-2,L6:p4-5,L9:p5,13-14 | II.C.3 | mixte ; préciser « distinctes » (L4 l'omet) ; autre justification par le degré du polynôme caractéristique (L6 p.5-6, L7 p.9) |
| R54 | u(x,y,z) = (-2x-2y+2z, -3x-y+3z, -x+y+z) : valeurs propres -4, 2, 0, vecteurs propres, base et somme directe de R^3 | exemple | L7:p2,4 | II.C.3 | garder L7 |
| R55 | Valeur propre, vecteur propre (colonne non nulle), sous-espace propre et spectre d'une matrice carrée | définition | L3:p12,L4:p2,L5:p3,L6:p1,L8:p2-3,L9:p5 | II.D.1 | mixte ; ERREUR L3 p.12 (le vecteur nul manque dans la définition de E_λ(A)) |
| R56 | dim E_λ(A) = n - rg(λI_n - A) | propriété | L5:p3,L4:p8,L3:p22,L9:p5 | II.D.1 | garder L5 ; justification : théorème du rang |
| R57 | Lien avec l'endomorphisme canoniquement associé et avec toute matrice de u : x vecteur propre de u si et seulement si Mat_B(x) vecteur propre de A | propriété | L3:p12-13,L4:p2,L5:p3,L7:p1,L8:p3,L9:p7 | II.D.2 | mixte ; les résultats sur les endomorphismes se transposent aux matrices |
| R58 | Matrice 3×3 de L6 : vérifier deux vecteurs propres (-2 et 13), puis trouver ceux de 7 | exemple | L6:p2 | II.D.1 | garder L6 |
| R59 | Matrice (0 1 ; 1 1) : le nombre d'or est valeur propre | exemple | L6:p2 | II.D.1 | garder L6 |
| R60 | Rotation de l'espace d'axe (Oz) : le troisième vecteur de base est propre pour 1 | exemple | L6:p3 | II.D.1 | garder L6 |
| R61 | Matrice (0 1 ; -1 -1) : le complexe j est valeur propre | exemple | L6:p3 | II.D.1 | garder L6 |
| R62 | Matrice diagonale : les coefficients diagonaux sont des valeurs propres, vecteurs propres = colonnes de la base canonique | propriété + preuve | L6:p3,L7:p8 | II.D.3 | garder L6 ; L7 ajoute que ce sont toutes les valeurs propres (polynôme caractéristique) |
| R63 | Si la somme des coefficients de chaque ligne de A vaut λ (somme des colonnes de A = λ fois la colonne de 1), λ est valeur propre et la colonne de 1 est vecteur propre | propriété + preuve | L3:p16,L5:p4 | II.D.3 | mixte ; explication L3 en preuve ; « astuce classique » de L3 en méthode dans R64 |
| R64 | Méthode : regarder d'abord la somme des colonnes de A pour trouver une valeur propre sans calcul | méthode | L3:p16 | II.D.3 | garder L3 |
| R65 | Matrice 3×3 de L3 (exemple 2.2.1) : 4 valeur propre par deux vecteurs évidents, puis -1 par la trace et recherche de E_(-1) | exemple | L3:p16,24 | V.A.3 | garder L3 ; ERREURS L3 p.24 ; placé après la formule de la trace (R157) |
| R66 | Récapitulatif des équivalences « λ valeur propre de u » en dimension finie | remarque | L3:p12,L4:p4,L7:p7 | III.B.1 | garder L3 ; ERREUR (parenthèse) ; présenter en encadré |
| R67 | Toute matrice réelle A a un sous-espace invariant de dimension 1 ou 2 | exemple + preuve | L7:p9-10,L10:p8 | III.B.3 | garder L7 ; colonnes renommées (Z = Y_1 + iY_2) |
| R68 | La fonction x ↦ det(xI_n - A) est polynomiale : polynôme caractéristique de la matrice A, noté χ_A | théorème et définition | L4:p4,L5:p2-3,L3:p10,L6:p5,L8:p2,L9:p10 | III.A.1 | contradiction C1 (det(XI_n - A) ou det(A - XI_n)) |
| R69 | Preuve que det(XI_n - A) est un polynôme, par la formule des permutations | preuve | L4:p4 | III.A.1 | démonstration HP PT/PTSI (groupe symétrique) ; ERREUR L4 p.4 (signe de m_(n,n-1)) |
| R70 | Deux matrices semblables ont le même polynôme caractéristique, donc les mêmes valeurs propres avec les mêmes multiplicités | proposition + preuve | L3:p12-13,L4:p4,7,L5:p4,L6:p6,L8:p2,L9:p11 | III.A.2 | mixte ; même preuve partout ; L4 p.7 ajoute même trace et même déterminant |
| R71 | Même polynôme caractéristique n'entraîne pas matrices semblables | mise en garde | L5:p4 | III.A.2 | garder L5 |
| R72 | Polynôme caractéristique d'un endomorphisme : χ_u = det(X id - u) = χ_A pour toute matrice A de u ; indépendant de la base | définition + preuve | L3:p9-10,L4:p4,L5:p2,L7:p7,L8:p1,L9:p14 | III.A.2 | contradiction C1 ; preuve d'indépendance L7 |
| R73 | A et sa transposée ont le même polynôme caractéristique, donc le même spectre | propriété | L3:p13,L4:p4,L9:p10 | III.A.2 | mixte ; admise dans L3, L4 : par invariance du déterminant par transposition (justification courte) |
| R74 | En dimension 2 : χ_u = X^2 - tr(u) X + det(u) | propriété + preuve | L5:p2,L6:p8,L7:p14,L9:p11 | III.C.1 | mixte ; calcul L6 (exemple 11) en preuve ; C1 |
| R75 | Méthode : calculer un polynôme caractéristique sous forme factorisée | méthode | L3:p10 | III.A.3 | garder L3 ; écrire « cas d'une matrice 3×3 », d'après le texte |
| R76 | Méthode : déterminer les éléments propres en dimension finie | méthode | L8:p9 | III.A.3 | garder L8 |
| R77 | u(M) = TM sur M_2(R) avec T = (1 3 ; 0 2) : matrice 4×4, valeurs propres 1 et 2, sous-espaces propres | exemple | L8:p9-10 | III.A.3 | garder L8 |
| R78 | f(x,y,z) = (2x, x+3y+z, 2x+8y+z) : χ = (X-2)(X-5)(X+1), trois valeurs propres simples | exemple | L3:p9,11,21-22 | III.A.3 | garder L3 (exemples 1.4.1 et 1.4.3) ; ERREUR L3 p.21 (χ_u au lieu de χ_f) |
| R79 | g(x,y,z) = (-y+z, x-z, z) : χ = (X-1)(X^2+1), spectre sur R et sur C | exemple | L3:p9,11,21-22 | III.A.3 | garder L3 (exemples 1.4.2 et 1.4.3) ; ERREUR L3 p.21 (χ_u au lieu de χ_g) |
| R80 | Matrice 3×3 de L3 (exemple 1.4.4) : valeur propre triple 1, dim E_1 = 2 (par système, colonnes et rang) | exemple | L3:p11,22 | III.D.4 | garder L3 ; toutes les façons de trouver E_1 |
| R81 | u(x,y,z) = (2y-z, 3x-2y, -2x+2y+z) : Sp = {1,2,-4}, sous-espaces propres, base de vecteurs propres ; ce sont des droites | exemple | L4:p4,6,L5:p4 | III.B.1 | garder L4 ; répond à l'exercice 4 (questions 1 et 2) de L5, D non écrite dans les sources |
| R82 | En dimension finie : λ valeur propre de u si et seulement si det(λ id - u) = 0 ; version matricielle : λI_n - A non inversible | propriété + preuves | L3:p9,L4:p4,L6:p5,L7:p7,L8:p1-2,L9:p5,10 | III.B.1 | mixte ; preuves L3 (endomorphisme) et L6 (matrice) |
| R83 | Les valeurs propres de u (ou de A) sont les racines dans K du polynôme caractéristique | théorème + preuve | L3:p10,12,L4:p4,L5:p3,L6:p5,L7:p7,L8:p1-2,L9:p12,14 | III.B.1 | mixte ; pour A : équivalence des quatre assertions de L3 p.12 et L8 p.2 (racine de χ_A, endomorphisme canoniquement associé, tout endomorphisme de matrice A) |
| R84 | 0 est valeur propre de A si et seulement si det(A) = 0, dim Ker A ≥ 1, rg(A) ≤ n-1, A non inversible | propriété | L5:p4,L4:p4 | III.B.1 | mixte |
| R85 | Matrice 3×3 de L6 : χ et valeurs propres -2, 7, 13 | exemple | L6:p6 | III.B.1 | garder L6 ; C1 |
| R86 | Matrice (0 1 ; 1 1) : χ = X^2 - X - 1, valeurs propres | exemple | L6:p6 | III.B.1 | garder L6 |
| R87 | Matrice (0 1 ; -1 -1) : aucune valeur propre réelle, j et son conjugué sur C | exemple | L6:p7 | III.B.1 | garder L6 |
| R88 | Rotation plane d'angle θ : valeurs propres e^(iθ) et e^(-iθ) sur C | exemple | L6:p7,L9:p17 | III.B.1 | garder L6 |
| R89 | Matrice (0 1 ; -1 0) : χ = X^2 + 1, Sp sur C = {i, -i}, Sp sur R vide | exemple | L4:p5 | III.B.1 | garder L4 |
| R90 | Matrice triangulaire : χ_A = produit des (X - a_ii), valeurs propres = coefficients diagonaux (avec multiplicité) | propriété + preuve | L3:p17,L5:p4,L6:p7,L9:p6,12-13,17 | III.B.2 | mixte ; preuve L6 (développement et récurrence) ; C1 |
| R91 | Sur C : au moins une valeur propre et exactement n comptées avec multiplicité ; sur R : au plus n | proposition + preuve | L3:p10-11,L4:p5,L5:p3,L6:p5-6,L7:p9,L9:p13-14 | III.B.3 | mixte ; compléter : E ≠ {0_E} ; preuve : racines d'un polynôme de degré n (L6, L7) |
| R92 | Tout endomorphisme de R^n avec n impair a au moins une valeur propre réelle | propriété | L3:p10,L9:p13-14 | III.B.3 | garder L3 ; sans preuve |
| R93 | Matrice réelle : deux valeurs propres complexes conjuguées ont le même ordre de multiplicité | proposition | L4:p6 | III.D.2 | garder L4 ; sans preuve |
| R94 | χ_A est unitaire de degré n et χ_A = X^n - tr(A) X^(n-1) + … + (-1)^n det(A) | théorème | L3:p10,L4:p5,L5:p2,L6:p8,L7:p8,L8:p1,L9:p10 | III.C.1 | mixte ; C1 : L6 et L7 donnent la forme de det(A - XI_n) ; admis dans L3 et L8 |
| R95 | Preuve de la forme de χ_A par les permutations (degré n, terme en n-1, terme constant) | preuve | L4:p5,L7:p9,L9:p10,32 | III.C.1 | démonstration HP PT/PTSI (groupe symétrique) ; même idée dans L4 et L7 ; C1 ; ERREUR L4 p.5 (χ_u au lieu de χ_M) |
| R96 | Preuve de la forme de χ_A sans permutations : développement selon la dernière colonne (L3), grandes lignes (L6) | preuve | L3:p10,L6:p8 | III.C.1 | garder les deux (première et deuxième preuves) ; L3 : terme constant et degré par récurrence |
| R97 | Si u a n valeurs propres comptées avec multiplicité, leur somme vaut tr(u) et leur produit det(u) | proposition + preuve | L6:p7-8,L7:p8,L9:p17 | III.C.1 | mixte ; énoncé à compléter : « comptées avec multiplicité » ; preuve par identification (L6, exemple 12) ; version trigonalisable : R157 |
| R98 | Matrice compagnon de P unitaire : son polynôme caractéristique est P (au signe (-1)^n près avec det(A - XI_n)) | proposition + preuve | L6:p8-9,L9:p12 | III.C.2 | garder L6 ; C1 |
| R99 | Matrice de permutation circulaire : χ = X^n - 1, valeurs propres = racines n-ièmes de l'unité, diagonalisable sur C | exemple | L6:p9,L7:p14-15 | IV.B.3 | mixte ; C1 |
| R100 | Rappels : racine, multiplicité (plus grand entier m tel que (X-λ)^m divise P), racine simple ou double, convention m = 0 | définition | L7:p12,L4:p5 | III.D.1 | mixte ; ERREUR L4 p.5 (conditions Q(α) ≠ 0 et dérivée p-ième non nulle oubliées) ; P désigne ici un polynôme : à annoncer |
| R101 | (X-2)^3 (X^2+X+1) : multiplicités sur R et sur C ; lecture des multiplicités sur une forme factorisée | exemple | L7:p12 | III.D.1 | garder L7 (exemples 13 et 14) |
| R102 | Polynôme scindé sur K ; critère : somme des multiplicités = degré ; tout polynôme est scindé sur C (d'Alembert-Gauss) | définition + propriété | L3:p11,L7:p12-13,L1:p12,L9:p17,28 | III.D.1 | mixte ; compléter : polynôme non constant, coefficient dominant non nul ; ajouter « scindé à racines simples » (L1 p.12) |
| R103 | (X-2)^3 (X^2+X+1) scindé sur C, pas sur R ; X^2+4X-3 scindé sur R | exemple | L7:p13 | III.D.1 | garder L7 |
| R104 | Ordre de multiplicité m_λ(u) d'une valeur propre : multiplicité comme racine de χ_u ; caractérisations ; de même pour une matrice ; 1 ≤ m_λ(u) ≤ n | définition | L3:p10-11,L4:p5,L5:p3,L8:p3-4,L9:p15 | III.D.2 | mixte ; ERREUR L3 p.11 (virgule) |
| R105 | χ_u = (X-1)(X-2)^2 : 1 valeur propre simple, 2 double | exemple | L4:p5 | III.D.2 | garder L4 |
| R106 | Si χ_u est scindé, χ_u = produit des (X-λ_i)^(m_i) sur les valeurs propres distinctes et somme des m_i = n | propriété | L3:p11,L5:p3,L8:p4,L9:p17 | III.D.2 | mixte ; sur C, toujours vrai |
| R107 | F stable par u : le polynôme caractéristique de l'induit divise χ_u | proposition + preuve | L1:p5,L4:p6,L7:p18,L9:p15,32 | III.D.3 | mixte ; même preuve (blocs) dans L1 et L4 ; C1 ; compléter : F ≠ {0_E} ; répond au mini-exercice 4 de L7 p.18 |
| R108 | 1 ≤ dim E_λ(u) ≤ m_λ(u) | théorème + preuves | L3:p11,L4:p6,L5:p3,L7:p13,17,L8:p4,L9:p15 | III.D.4 | mixte ; première preuve par blocs (L3, L7), deuxième preuve par l'induit (L4) ; ERREUR L3 p.11 |
| R109 | Valeur propre simple : le sous-espace propre est une droite | corollaire | L3:p11,L4:p6,L5:p3,L8:p4,L7:p18,L9:p16 | III.D.4 | mixte |
| R110 | h(x,y,z) = (2x-y-z, 2x+y-2z, 3x-y-2z) : χ = (X-1)^2 (X+1), valeurs propres et multiplicités | exemple | L3:p11,23 | III.D.4 | garder L3 ; sous-espaces propres non corrigés : question écartée ; ERREUR L3 p.23 (multiplicités inversées) |
| R111 | Endomorphisme diagonalisable : il existe une base où sa matrice est diagonale ; base de diagonalisation, diagonaliser | définition | L3:p13,L4:p6,L5:p4,L7:p10,L8:p4,L9:p18 | IV.A.1 | garder la version du programme ; L7 définit par une base de vecteurs propres : équivalent, c'est R118 |
| R112 | Dans une base de diagonalisation, les coefficients diagonaux sont les valeurs propres, répétées selon leur multiplicité ; base non unique, obtenue par concaténation de bases des sous-espaces propres | remarque | L3:p13,L4:p6,L5:p4,L8:p4 | IV.A.1 | mixte |
| R113 | Matrice diagonalisable (sur K) : semblable à une matrice diagonale, A = PDP^(-1) ; diagonaliser A ; sur R ou sur C | définition | L3:p15,L4:p7,L5:p6,L6:p10,L7:p10,15,L8:p5,L9:p18 | IV.A.2 | mixte ; préciser le corps (L8) |
| R114 | A diagonalisable si et seulement si l'endomorphisme canoniquement associé l'est, si et seulement si tout endomorphisme de matrice A l'est | proposition + preuve | L3:p15-16,L5:p6,L7:p10-11,L8:p5,L9:p18 | IV.A.2 | mixte ; preuve L7 |
| R115 | Si A = PDP^(-1), les colonnes de P sont des vecteurs propres (AC_j = λ_j C_j) et forment une base ; les coefficients de D sont les valeurs propres avec multiplicité | propriété + preuve | L3:p15,L5:p6,L8:p5,L9:p19 | IV.A.2 | mixte |
| R116 | Une matrice n'est pas toujours diagonalisable ; l'ensemble des matrices diagonalisables n'est stable ni par somme ni par produit | mise en garde | L4:p7 | IV.A.2 | garder L4 |
| R117 | Matrice (0 1 ; 0 0) : non diagonalisable | exemple | L4:p7,L5:p6 | IV.A.2 | garder L4 ; répond à l'exercice 8 de L5 pour N |
| R118 | u diagonalisable si et seulement s'il existe une base de E formée de vecteurs propres de u | théorème + preuve | L3:p13,L5:p4,L7:p10,L8:p4,L9:p18 | IV.B.1 | garder L3 |
| R119 | u diagonalisable si et seulement si E est la somme (directe) des sous-espaces propres | théorème + preuves | L3:p13-14,L4:p7,L5:p5,L7:p12,L8:p4,L9:p19,33 | IV.B.1 | mixte ; preuves L3, L4, L7 voisines : garder L3 puis L7 |
| R120 | u diagonalisable si et seulement si dim E = somme des dimensions des sous-espaces propres | théorème + preuve | L3:p14,L4:p7,L5:p5,L9:p19,33 | IV.B.1 | garder L3 |
| R121 | u diagonalisable si et seulement si χ_u est scindé et dim E_λ(u) = m_λ(u) pour toute valeur propre | théorème + preuves | L3:p14-15,L4:p7-8,L5:p5,L7:p13-14,17-18,L8:p4,L9:p22 | IV.B.2 | mixte ; première preuve L3/L4 (caractérisation 3), deuxième preuve L7 ; C1 |
| R122 | Matrice : mêmes caractérisations (sept assertions équivalentes) | théorème | L3:p16,L7:p14,L8:p5,L9:p20,22 | IV.B.2 | garder L3, la plus complète |
| R123 | Si χ_u n'est pas scindé, u n'est pas diagonalisable | corollaire | L4:p8,L5:p5,L9:p22 | IV.B.2 | mixte |
| R124 | Si u a n valeurs propres distinctes (n = dim E), u est diagonalisable | théorème + preuves | L3:p15,L5:p6,L7:p10,L6:p11,L9:p19,33 | IV.B.3 | mixte ; preuve L3 (= L7, exemple 10) ; version matricielle avec P formée des vecteurs propres : R125 |
| R125 | A a n valeurs propres distinctes : A est diagonalisable et P^(-1)AP est diagonale, P ayant pour colonnes les vecteurs propres | proposition + preuve | L6:p11 | IV.B.3 | garder L6 ; vecteurs renommés Y_i, base canonique ε_i |
| R126 | Si χ_u est scindé à racines simples, u est diagonalisable ; de même pour A | théorème + preuves | L3:p15-16,L4:p8,L5:p6,L7:p14,L8:p4-5,L9:p21 | IV.B.3 | mixte ; première preuve L3, deuxième preuve L4/L7 (dim E_λ = 1) |
| R127 | Un endomorphisme d'un R-espace vectoriel de dimension n qui a n-1 valeurs propres réelles en a n | remarque | L3:p15 | IV.B.3 | garder L3 ; énoncé à compléter : « comptées avec multiplicité » |
| R128 | Matrice de taille n ≥ 2 avec des 1 au-dessus de la diagonale : jamais diagonalisable | exemple | L7:p15 | IV.B.2 | garder L7 ; C1 |
| R129 | Trois matrices 3×3 de L4 : A diagonalisable, B non (dim E_1 = 1), C sur C mais pas sur R | exemple | L4:p8,L5:p6 | IV.B.2 | garder L4 (résultats donnés) ; C = matrice M de l'exercice 8 de L5 |
| R130 | Toute matrice réelle symétrique 2×2 est diagonalisable sur R (discriminant) | exemple | L7:p14 | IV.C.3 | garder L7 |
| R131 | Projecteur : diagonalisable, matrice diag(1,…,1,0,…,0), χ = (X-1)^r X^(n-r) | théorème + preuves | L3:p13,23,L4:p7,L5:p5,L7:p11,L8:p4,L9:p20-21 | IV.C.1 | mixte ; r = dim F (rang) ; preuves L3 et L7 ; C5 ; ERREURS L3 p.23 ; autre preuve dans R229 |
| R132 | Symétrie : diagonalisable, matrice diag(1,…,1,-1,…,-1), χ = (X-1)^r (X+1)^(n-r) | théorème + preuves | L3:p13,23,L5:p5,L7:p11,L8:p5,L9:p21 | IV.C.1 | mixte ; C5 ; autre preuve dans R229 |
| R133 | L'homothétie et l'identité sont diagonalisables dans toute base | propriété + preuve | L3:p13,23,L4:p7,L5:p5 | IV.C.1 | mixte |
| R134 | rg(A) = 1 et tr(A) = λ ≠ 0 : A diagonalisable, 0 de multiplicité n-1 et λ simple | propriété | L5:p6 | IV.C.2 | garder L5 ; sans preuve ; compléter : A carrée de taille n |
| R135 | A a une unique valeur propre λ : A diagonalisable si et seulement si A = λI_n | propriété | L5:p6,L9:p20 | IV.C.2 | garder L5 ; sans preuve générale (raisonnement dans R156) |
| R136 | A diagonalisable : A^k, sa transposée et A^(-1) (si A inversible) aussi | propriété | L5:p6,L9:p18 | IV.C.2 | garder L5 ; sans preuve |
| R137 | Théorème spectral : toute matrice symétrique réelle est diagonalisable (avec matrice de passage orthogonale) ; faux pour les symétriques complexes | théorème + mise en garde | L8:p5,L4:p8,L10:p9 | IV.C.3 | mixte ; sans preuve |
| R138 | Diagonaliser u revient à l'écrire comme combinaison linéaire de projecteurs | remarque | L4:p8 | IV.C.1 | garder L4 |
| R139 | Méthode : prouver qu'une matrice ou un endomorphisme est diagonalisable | méthode | L8:p11 | IV.D.1 | garder L8 |
| R140 | Méthode : plan de diagonalisation (étude de la diagonalisabilité, puis calcul de P et D) | méthode | L4:p8,L5:p7,L7:p15,L8:p12,L6:p11,L9:p19,22 | IV.D.1 | mixte : réunir toutes les étapes ; L6 traite le cas de n valeurs propres distinctes |
| R141 | Matrice 3×3 de L8 (exemple 3.6) : χ = (X-2)(X-1)^2, non diagonalisable | exemple | L8:p11-12 | IV.D.1 | garder L8 |
| R142 | Matrice 3×3 de L8 (exemple 3.7) : diagonalisation complète, diag(-1,-1,1) | exemple | L8:p12-13 | IV.D.1 | garder L8 |
| R143 | Matrice 3×3 de L3 (exemple 2.2.2) : χ = (X-4)(X-2)(X+2), diagonalisable | exemple | L3:p16,25 | IV.D.1 | garder L3 ; la diagonalisation (P et D) n'est pas corrigée : question écartée ; ERREUR L3 p.25 (opération non indiquée) |
| R144 | Matrice (4 -2 ; 1 1) : diagonalisation, valeurs propres 2 et 3 | exemple | L6:p12 | IV.D.1 | garder L6 |
| R145 | Matrice 3×3 triangulaire de L6 (exemple 16) : diagonalisation, valeurs propres 1, -4, 2 | exemple | L6:p12-13 | IV.D.1 | garder L6 ; C1 |
| R146 | Matrice 3×3 de L7 (exemple 19) : valeur propre double 1 et simple 2, diagonalisation | exemple | L7:p16 | IV.D.1 | garder L7 ; C1 |
| R147 | Endomorphisme trigonalisable : il existe une base où sa matrice est triangulaire ; base de trigonalisation, u(e_k) dans Vect(e_1,…,e_k) (sup) ou Vect(e_k,…,e_n) (inf) | définition | L3:p16,L4:p9,L5:p7,L8:p6,L9:p24 | V.A.1 | contradiction C2 (triangulaire, ou triangulaire supérieure seulement) |
| R148 | Matrice trigonalisable (sur K) : semblable à une matrice triangulaire, A = PTP^(-1) | définition | L3:p17,L4:p9,L5:p8,L8:p6,L9:p24 | V.A.1 | mixte ; contradiction C2 ; préciser le corps (L8) |
| R149 | Diagonalisable entraîne trigonalisable, réciproque fausse | propriété | L3:p16,L8:p6 | V.A.1 | mixte ; contre-exemple : R163 |
| R150 | Les coefficients diagonaux d'une matrice triangulaire semblable à A (ou de T = Mat_B(u)) sont les valeurs propres avec multiplicité | remarque + preuve | L3:p17,L5:p8,L4:p9 | V.A.1 | mixte ; preuve courte de L3 |
| R151 | A trigonalisable si et seulement si l'endomorphisme canoniquement associé l'est, si et seulement si tout endomorphisme de matrice A l'est | proposition | L3:p17,L5:p8,L8:p7,L9:p25 | V.A.1 | garder L8 |
| R152 | u (ou A) est trigonalisable si et seulement si son polynôme caractéristique est scindé sur K | théorème | L3:p16-17,L4:p9,L5:p7,L8:p6-7,L9:p26 | V.A.2 | mixte ; endomorphisme et matrice ; énoncé au programme, preuve : R153 |
| R153 | Preuve de la caractérisation des endomorphismes trigonalisables (récurrence sur la dimension) | preuve | L4:p9,L9:p26 | V.A.2 | démonstration HP PT/PTSI (« La démonstration est hors programme ») ; garder L4 en entier ; ERREUR L4 p.9 (M au lieu de M') |
| R154 | Tout endomorphisme d'un C-espace vectoriel de dimension finie, toute matrice de M_n(C), est trigonalisable | corollaire + preuve | L3:p17,L4:p9,L5:p7-8,L8:p6-7,L9:p27 | V.A.2 | mixte ; preuve L3 (d'Alembert-Gauss) ; compléter « de dimension finie » (oublié dans L3) |
| R155 | Méthode : prouver qu'une matrice est trigonalisable | méthode | L8:p13 | V.A.2 | garder L8 |
| R156 | A = (3 a ; 2 1) : trigonalisable et non diagonalisable si et seulement si a = -1/2 | exemple | L8:p13-14 | V.A.2 | garder L8 |
| R157 | χ_u scindé : tr(u) = somme des m_i λ_i et det(u) = produit des λ_i^(m_i) ; de même pour A | propriété + preuves | L3:p17,L4:p10,L5:p7-8,L8:p6-7,L9:p17 | V.A.3 | mixte ; première preuve L3 (base de trigonalisation), deuxième preuve L4 (développement et identification) ; ERREUR L3 p.17 (χ_u au lieu de χ_A) |
| R158 | M dans M_n(C) : tr(M^k) = somme des m_λ(M) λ^k pour tout k | propriété | L4:p10 | V.A.3 | garder L4 (conséquence de la trigonalisabilité) |
| R159 | Trigonalisation en dimension 2 : cas λ_1 ≠ λ_2, cas λ double diagonalisable (u = λ id), cas λ double non diagonalisable (forme (λ 1 ; 0 λ)) | méthode + preuve | L4:p10 | V.B.1 | garder L4 ; HP PT/PTSI (« Aucune technique de trigonalisation effective n'est au programme ») |
| R160 | Trigonalisation en dimension 3 : discussion selon les valeurs propres et dim E_λ | méthode + preuve | L4:p10-11 | V.B.2 | garder L4 ; HP PT/PTSI (trigonalisation effective) ; ERREUR L4 p.11 (λ_1 et λ_2 au lieu de λ dans le cas de la racine triple) ; le cas dim E_λ = 1 (racine triple) est annoncé mais non traité |
| R161 | Méthode : trigonaliser A de M_3(K) quand χ_A = (X-λ)^2 (X-β) et dim E_λ(A) = 1 | méthode | L8:p14 | V.B.2 | garder L8 ; HP PT/PTSI (trigonalisation effective) |
| R162 | Matrice 3×3 de L8 (exemple 3.9) : trigonalisation complète | exemple | L8:p14-15 | V.B.2 | garder L8 ; suite de R141 ; HP PT/PTSI (trigonalisation effective) |
| R163 | A = (0 -1 ; 1 2) : trigonalisable, non diagonalisable | exemple | L3:p17,25 | V.A.2 | garder L3 (première question) ; ERREUR L3 p.25 (base de R^3 au lieu de R^2) |
| R164 | A = (0 -1 ; 1 2) : trigonalisation avec P = (1 1 ; -1 0), T = (1 -1 ; 0 1) | exemple | L3:p17,25 | V.B.1 | garder L3 (deuxième question) ; HP PT/PTSI (trigonalisation effective) |
| R165 | Endomorphisme (ou matrice) nilpotent, indice de nilpotence | définition | L4:p11 | V.C.1 | garder L4 ; compléter : indice = plus petit entier p ≥ 1 tel que u^p = 0 (E non nul) |
| R166 | Matrice 3×3 nilpotente de L4 | exemple | L4:p11 | V.C.1 | garder L4 ; seulement « elle est nilpotente » : la question sur l'indice n'est pas corrigée (écartée) |
| R167 | L'indice de nilpotence est au plus dim E, donc u^n = 0 | proposition + preuve | L4:p11-12,L2:p6 | V.C.1 | garder L4 ; L2 retrouve le résultat par Cayley-Hamilton |
| R168 | Indice maximal n : base (u^(n-1)(x), …, u(x), x) et matrice avec des 1 au-dessus de la diagonale, non diagonalisable | remarque | L4:p12 | V.C.1 | garder L4 |
| R169 | u nilpotent si et seulement si u est trigonalisable et 0 est sa seule valeur propre ; en particulier χ_u = X^n | proposition + preuve | L4:p12,L7:p10,L5:p8,L9:p29 | V.C.2 | garder L4 ; préciser « seule valeur propre » avec χ_u = X^n ; répond au mini-exercice 4 de L7 p.10 |
| R170 | Une matrice de M_n(C) est nilpotente si et seulement si χ_M = X^n | proposition | L2:p6,L9:p29 | V.C.2 | garder L2 ; preuve L2 : R171 |
| R171 | Preuve par les polynômes annulateurs et Cayley-Hamilton de la caractérisation des matrices nilpotentes | preuve | L2:p6 | VII.B.3 | démonstration HP PT/PTSI (polynômes d'endomorphisme) |
| R172 | A = PDP^(-1) : A^k = PD^kP^(-1) avec D^k = diag(λ_1^k, …, λ_n^k) | propriété + preuve | L3:p17-18,L4:p12,L5:p7,L6:p10 | VI.A.1 | mixte ; preuve par récurrence L3 ; ERREUR L3 p.17 (GL_n au lieu de GL_p) |
| R173 | A = (1 2 ; 3 -4) : diagonalisation donnée et calcul de A^k | exemple | L6:p10 | VI.A.1 | garder L6 |
| R174 | Matrice 3×3 de L3 (exemple 4.1.1) : diagonalisation (3 double, 5 simple) et calcul de A^n | exemple | L3:p18,26 | VI.A.1 | garder L3 ; plusieurs ERREURS L3 p.26 (vecteur propre de 5, P^(-1), produit PD^n, résultat) |
| R175 | A trigonalisable : A^k = PT^kP^(-1), T = D + N, formule du binôme si D et N commutent ; formes à chercher pour n = 2 et n = 3 | méthode | L4:p12-13 | VI.A.2 | garder L4 ; p renommé k |
| R176 | T = (2 1 1 ; 0 2 1 ; 0 0 2) : T^n par T = 2I_3 + N et la formule du binôme | exemple | L3:p18,26-27 | VI.A.2 | garder L3 ; la première piste (conjecture par récurrence) reste inachevée dans la source : la mentionner sans la compléter ; ERREUR L3 p.27 (dernière matrice) |
| R177 | Suites récurrentes linéaires d'ordre 2 : forme des solutions (deux racines réelles, racine double, racines complexes conjuguées), espace vectoriel de dimension 2 | théorème + preuve | L4:p13 | VI.B.1 | garder L4 ; énoncé à compléter : a, b réels, équation caractéristique r^2 = ar + b (l'énoncé dit « l'équation »), racine double non nulle ; preuve : réduction de la matrice 2×2 |
| R178 | Méthode : ramener une suite récurrente linéaire à une suite de vecteurs Y_(n+1) = AY_n | méthode | L4:p13-14 | VI.B.1 | garder L4 (ordre 2, puis ordre p) |
| R179 | Suites récurrentes linéaires d'ordre p : espace vectoriel de dimension p | théorème + preuve | L4:p14 | VI.B.2 | garder L4 ; lettre u des suites renommée |
| R180 | Ordre p, p valeurs propres simples : base formée des suites (λ_i^n) ; polynôme caractéristique de la matrice | propriété + preuve | L4:p14 | VI.B.2 | garder L4 ; ERREUR (λ_1, …, λ_n au lieu de λ_p) |
| R181 | Système différentiel linéaire d'ordre 1 à coefficients constants : écriture Y'(t) = AY(t) + B | définition | L4:p15 | VI.C.1 | garder L4 |
| R182 | A diagonalisable : solutions de Y' = AY combinaisons linéaires des t ↦ e^(λ_i t) Y_i | théorème + preuve | L4:p15 | VI.C.1 | garder L4 ; énoncé à compléter : solutions à valeurs dans C^n, constantes dans C (la source mélange R et K) ; ERREUR |
| R183 | Méthode : résoudre Y' = AY en réduisant A (cas diagonalisable, solutions réelles par parties réelle et imaginaire, inutile de calculer P^(-1)) | méthode | L4:p15-16 | VI.C.1 | garder L4 ; le cas trigonalisable est R184 |
| R184 | A trigonalisable : Z' = TZ se résout de la dernière équation à la première, puis Y = PZ | méthode | L4:p15-16 | VI.C.2 | garder L4 |
| R185 | Une équation différentielle linéaire scalaire d'ordre n à coefficients constants se ramène à un système d'ordre 1 | propriété | L4:p16 | VI.C.3 | garder L4 ; ERREUR (x et y mélangés) |
| R186 | Équation ax'' + bx' + cx = 0 : solutions dans les trois cas, par réduction de la matrice 2×2 | théorème + preuve | L4:p16-17 | VI.C.3 | garder L4 ; énoncé à composer : a, b, c réels, a ≠ 0, équation ar^2 + br + c = 0, solutions réelles ; ERREUR L4 p.17 (y au lieu de y_1) |
| R187 | Polynôme d'endomorphisme P(u) et polynôme de matrice P(A) | définition | L1:p1,L2:p1 | VII.A.1 | mixte ; HP PT/PTSI (« Tout développement sur les polynômes d'endomorphisme est hors programme ») |
| R188 | Ensembles K[u], K_n[u], K[M], K_n[M] | définition | L2:p1-2 | VII.A.1 | garder L2 ; HP PT/PTSI ; K_n[u] : l'indice n est ici un degré quelconque, le noter k |
| R189 | Relation u^2 = 5u - 6id : inverse, puissances, valeurs propres possibles 2 et 3 | exemple | L2:p1 | VII.B.1 | garder L2 ; HP PT/PTSI (polynôme annulateur) |
| R190 | P = X^4 - 5X^2 - 2X + 1 et A = (1 -1 ; -1 2) : calcul de P(A) | exemple | L1:p1 | VII.A.1 | garder L1 ; HP PT/PTSI |
| R191 | Rotation d'angle π/6 et P = X^11 : P(f) = f^(-1) | exemple | L1:p2 | VII.A.1 | garder L1 ; HP PT/PTSI |
| R192 | P(u)(x) a un sens, P(u(x)) n'en a pas | mise en garde | L2:p2 | VII.A.1 | garder L2 ; HP PT/PTSI |
| R193 | P ↦ P(u) est un morphisme d'algèbres d'image K[u] : (PQ)(u) = P(u)∘Q(u) et linéarité | théorème + preuves | L1:p2,L2:p1-2 | VII.A.2 | mixte ; première preuve L2, deuxième preuve L1 ; HP PT/PTSI |
| R194 | P(u) et Q(u) commutent (de même P(A) et Q(A)) | remarque | L1:p2,L2:p2 | VII.A.2 | mixte ; HP PT/PTSI |
| R195 | K[u] est une algèbre commutative, sous-algèbre de L(E) ; de même K[M] ; sous-espace vectoriel de dimension finie si E l'est | corollaire | L2:p2 | VII.A.2 | garder L2 (corollaires 7.3 et 7.4) ; HP PT/PTSI |
| R196 | Polynôme d'une matrice diagonale | propriété | L1:p2 | VII.A.2 | garder L1 (exemple 3) ; HP PT/PTSI |
| R197 | Polynôme d'une matrice triangulaire : triangulaire, coefficients diagonaux P(λ_i) | propriété | L1:p3 | VII.A.2 | garder L1 (exemple 4) ; HP PT/PTSI ; résultat donné, laissé à démontrer |
| R198 | A et B semblables : P(A) et P(B) semblables ; P(M) est la matrice de P(u) si M est celle de u | proposition + preuve | L2:p2,L1:p3 | VII.A.2 | garder L2 ; HP PT/PTSI ; matrice de passage notée S dans cette partie |
| R199 | F stable par u : F stable par P(u) | lemme + preuve | L1:p4-5 | VII.A.3 | garder L1 ; HP PT/PTSI |
| R200 | Ker P(u) et Im P(u) sont stables par u ; et par tout v qui commute avec u, en particulier par tout polynôme en u | théorème + preuve | L2:p2,11 | VII.A.3 | mixte (7.6 et 7.28) ; preuve de 7.28 ; HP PT/PTSI ; l'exercice 3 de L2 en est un cas particulier |
| R201 | Polynôme annulateur de u ou de A ; un multiple d'un polynôme annulateur est annulateur | définition | L1:p8,L2:p3 | VII.B.1 | mixte ; HP PT/PTSI |
| R202 | Polynômes annulateurs d'une homothétie (X-λ), d'un projecteur (X^2-X), d'une symétrie (X^2-1) | exemple | L1:p8,L2:p3,L9:p9 | VII.B.1 | mixte ; HP PT/PTSI ; L1 dit « réflexion » pour u^2 = id : garder « symétrie » |
| R203 | En dimension finie n, il existe un polynôme annulateur non nul de degré au plus n^2 | lemme + preuve | L2:p3 | VII.B.1 | garder L2 ; HP PT/PTSI |
| R204 | Le pgcd de deux polynômes annulateurs est annulateur | propriété + preuve | L2:p3 | VII.B.1 | garder L2 ; HP PT/PTSI ; ERREUR L2 p.3 (couple (A,B) dans K[X]^2) ; polynômes de Bézout à noter U et V |
| R205 | P annulateur de u : toute valeur propre est racine de P ; si u(x) = λx, P(u)(x) = P(λ)x | théorème + preuve | L1:p8,L2:p5,L9:p8-9 | VII.B.2 | mixte ; HP PT/PTSI ; ERREUR L1 p.8 (« Soit x est ») |
| R206 | Les racines d'un polynôme annulateur ne sont pas toutes valeurs propres | mise en garde | L2:p5,L9:p9 | VII.B.2 | garder L2 ; HP PT/PTSI |
| R207 | X(X-1)(X-2) annule I_n ; X^2-1 annule une symétrie dont le spectre peut être {1} ou {-1} | exemple | L2:p5 | VII.B.2 | garder L2 ; HP PT/PTSI |
| R208 | Théorème de Cayley-Hamilton : χ_u(u) = 0 et χ_A(A) = 0 | théorème + preuves | L1:p6-8,L2:p5-6,L9:p28,34 | VII.B.3 | mixte ; même idée (sous-espace engendré par les u^k(x)) : garder les deux rédactions ; HP PT/PTSI ; C1 (sans effet sur l'énoncé) |
| R209 | Cayley-Hamilton vérifié sur (1 -2 ; 1 -1), puis sur toute matrice 2×2 | exemple | L1:p6-7 | VII.B.3 | garder L1 (exemples 6 et 7) ; HP PT/PTSI |
| R210 | Cayley-Hamilton pour la matrice N (des 1 au-dessus de la diagonale) et la permutation circulaire J : N^n = 0, J^n = I_n | exemple | L1:p7 | VII.B.3 | garder L1 ; HP PT/PTSI ; C1 |
| R211 | Polynôme minimal π_u : unique polynôme annulateur unitaire de plus petit degré ; il divise tout polynôme annulateur ; de même pour une matrice | théorème et définition + preuves | L1:p9-10,L2:p3-4 | VII.C.1 | mixte ; HP PT/PTSI ; contradiction C6 (u non nul ou non) ; notation π_u ; énoncé L2 à compléter (« annulateur ») ; preuves L1 et L2 |
| R212 | P(u) = 0 si et seulement si π_u divise P | propriété | L2:p4,L1:p10 | VII.C.1 | garder L2 ; HP PT/PTSI ; L2 en note : l'ensemble des polynômes annulateurs est un idéal engendré par π_u |
| R213 | Rappel : division euclidienne des polynômes | théorème | L1:p10 | VII.C.1 | garder L1 ; admis (rappel) |
| R214 | En dimension infinie, u n'a pas toujours de polynôme minimal | remarque | L2:p3 | VII.C.1 | garder L2 ; HP PT/PTSI |
| R215 | Matrice 3×3 de L1 (exemple 10) de polynôme minimal X^2 - X ; matrices identité (X-1) et nulle (X) | exemple | L1:p9 | VII.C.1 | garder L1 ; HP PT/PTSI |
| R216 | Deux matrices semblables ont le même polynôme minimal | proposition + preuve | L2:p4,L1:p13 | VII.C.2 | garder L2 ; HP PT/PTSI ; preuve en une phrase (mêmes polynômes annulateurs) |
| R217 | Si d = deg π_u, (id, u, …, u^(d-1)) est une base de K[u] et dim K[u] = d | proposition + preuve | L2:p4 | VII.C.2 | garder L2 ; HP PT/PTSI |
| R218 | F stable par u, non nul : le polynôme minimal de l'induit divise π_u | proposition + preuve | L2:p4-5,L1:p13 | VII.C.2 | garder L2 ; HP PT/PTSI |
| R219 | π_u divise χ_u, donc deg π_u ≤ dim E | corollaire + preuve | L1:p10,L2:p6,L9:p28 | VII.C.3 | mixte ; HP PT/PTSI |
| R220 | Les racines de π_u sont exactement les valeurs propres de u | théorème + preuves | L1:p10-11,L2:p6,L9:p9 | VII.C.3 | mixte ; première preuve L1 (cas général), deuxième preuve L2 (χ_u scindé) ; HP PT/PTSI ; ERREUR L2 p.6 (hypothèse χ_u scindé implicite) |
| R221 | χ_A scindé : π_A = produit des (X-λ_i)^(d_i) avec 1 ≤ d_i ≤ m_i ; cas d'une seule valeur propre | lemme + preuve | L1:p11,L2:p6,L9:p30 | VII.C.3 | mixte ; HP PT/PTSI ; C1 (signe) ; preuve : fin de la preuve L2 de R220 |
| R222 | Méthode : trouver le polynôme minimal d'une matrice en testant les diviseurs de χ_A ; cas (X-2)^2 (X-5) | méthode | L1:p11,L2:p6 | VII.C.3 | mixte ; HP PT/PTSI ; le cas chiffré de L2 est à garder en illustration |
| R223 | Trois matrices nilpotentes 4×4 : même χ = X^4, polynômes minimaux X^2, X^3, X^4 | exemple | L1:p11 | VII.C.3 | garder L1 ; HP PT/PTSI ; résultats donnés sans détail |
| R224 | Polynôme minimal d'une matrice diagonale : produit des (X-λ) sur le spectre ; cas diag(2,2,-5) | exemple | L1:p11 | VII.C.3 | garder L1 ; HP PT/PTSI ; C1 ; utilisé dans la preuve de R228 |
| R225 | Lemme des noyaux pour deux polynômes premiers entre eux | théorème + preuve | L2:p7 | VIII.A.1 | garder L2 ; HP PT/PTSI ; sans hypothèse de dimension ; polynômes de Bézout à noter U et V |
| R226 | Lemme des noyaux pour r polynômes deux à deux premiers entre eux | théorème | L2:p7 | VIII.A.2 | garder L2 (« par récurrence », non détaillée) ; HP PT/PTSI |
| R227 | Si de plus le produit annule u, E est la somme directe des Ker P_i(u), stables par u | corollaire | L2:p7 | VIII.A.2 | garder L2 ; HP PT/PTSI |
| R228 | u (ou A) diagonalisable si et seulement si un polynôme scindé à racines simples l'annule, si et seulement si son polynôme minimal est scindé à racines simples | théorème + preuves | L1:p12-13,L2:p8,L9:p23,33-34 | VIII.B.1 | mixte ; première preuve L2 (lemme des noyaux), deuxième preuve L1 (éléments simples) ; HP PT/PTSI ; L2 : Ker(u - λ_i id) peut être nul |
| R229 | Projecteur et symétrie : diagonalisables car annulés par X(X-1) et (X-1)(X+1) | exemple | L2:p8,L9:p23 | VIII.B.1 | garder L2 ; HP PT/PTSI |
| R230 | Matrice 3×3 de L1 (exemple 13) : χ = (X-2)(X-1)^2, polynôme minimal (X-1)^2 (X-2), non diagonalisable | exemple | L1:p12 | VIII.B.1 | garder L1 ; HP PT/PTSI ; C1 |
| R231 | u diagonalisable et F stable par u, non nul : l'induit de u sur F est diagonalisable | corollaire | L1:p13,L2:p8,L9:p24 | VIII.B.2 | mixte ; hypothèse F ≠ {0_E} (L2) ; preuve : R232 |
| R232 | Preuve : le polynôme minimal de l'induit divise celui de u | preuve | L1:p13,L2:p8,L9:p24 | VIII.B.2 | démonstration HP PT/PTSI (polynômes d'endomorphisme) ; L1 et L2 : même argument |
| R233 | u trigonalisable si et seulement si π_u est scindé, si et seulement si u a un polynôme annulateur scindé | proposition | L2:p9,L9:p28-29 | VIII.C.1 | garder L2 ; HP PT/PTSI ; sans preuve détaillée |
| R234 | Sous-espace caractéristique F_λ(u) = Ker((u - λ id)^m), m = m_λ(u) | définition | L2:p9,L9:p30 | VIII.C.1 | garder L2 ; HP PT/PTSI (introduit par les polynômes annulateurs) |
| R235 | χ_u scindé : E est la somme directe des sous-espaces caractéristiques, stables par u | propriété + preuve | L2:p9,L9:p29 | VIII.C.1 | garder L2 ; HP PT/PTSI |
| R236 | dim F_λ(u) = m_λ(u) | proposition + preuve | L2:p9,L9:p30 | VIII.C.1 | garder L2 ; HP PT/PTSI |
| R237 | Matrice 4×4 de L2 : χ = (X-1)(X-2)^3, E_2 de dimension 2, F_2 de dimension 3 | exemple | L2:p9 | VIII.C.1 | garder L2 ; HP PT/PTSI |
| R238 | χ_u scindé : Ker((u - λ_i id)^(m_i)) = Ker((u - λ_i id)^(d_i)), d_i exposant dans π_u | proposition + preuve | L2:p9-10 | VIII.C.1 | garder L2 ; HP PT/PTSI |
| R239 | u annulé par un polynôme scindé : sur chaque sous-espace caractéristique, u est somme d'une homothétie et d'un nilpotent | théorème + preuve | L2:p10,L9:p30 | VIII.C.2 | garder L2 ; HP PT/PTSI ; la preuve de L2 (après 7.27) vaut pour 7.26 et 7.27 |
| R240 | Version matricielle : M semblable à une matrice diagonale par blocs triangulaires T_i à diagonale constante λ_i | théorème | L2:p10,12,L9:p30 | VIII.C.2 | garder L2 ; HP PT/PTSI ; preuve commune avec R239 |
| R241 | Figure : schéma du bloc triangulaire T_i | figure | L2:p10,12 | VIII.C.2 | « Figure à extraire » (même schéma p.10 et p.12, une seule fois) ; HP PT/PTSI |
| R242 | u et v diagonalisables qui commutent : base commune de diagonalisation ; version matricielle | proposition + preuve | L2:p11 | VIII.D.1 | garder L2 ; utilise R231 |
| R243 | Généralisation à p endomorphismes diagonalisables qui commutent deux à deux | propriété | L2:p11 | VIII.D.1 | garder L2 (« par récurrence », sans détail) |
| R244 | Racines carrées de u diagonalisable : v commute avec u, se ramener à v_i^2 = λ_i id sur chaque sous-espace propre ; cas des valeurs propres simples | méthode | L2:p11-12 | VIII.D.2 | garder L2 |
| R245 | V^2 = λI_n : une infinité de solutions dans C pour n ≥ 2, matrices (cos θ, sin θ ; sin θ, -cos θ) de carré I_2 | exemple | L2:p12 | VIII.D.2 | garder L2 ; le cas λ = 0 est une question sans réponse : écartée |
| R246 | Commutant C(u) : définition, sous-algèbre de L(E) | définition + proposition | L2:p12 | VIII.D.3 | garder L2 ; sans preuve |
| R247 | C(u) contient K[u] | proposition | L2:p12 | VIII.D.3 | garder L2 ; HP PT/PTSI (K[u] : polynômes d'endomorphisme) |
| R248 | u diagonalisable : dim C(u) = somme des m_i^2, isomorphisme avec le produit des L(E_(λ_i)(u)) | propriété + preuve | L2:p12 | VIII.D.3 | garder L2 ; notation φ de l'isomorphisme : voir notations |
| R249 | Décomposition de Dunford : u = δ + ν, δ diagonalisable, ν nilpotent, δ∘ν = ν∘δ, unicité | théorème + preuve | L2:p12-13,L9:p31 | VIII.E.1 | garder L2 (existence et unicité) ; HP PT/PTSI ; d et n renommés δ et ν ; ν'-ν nilpotent : justifié dans la source par la commutation |
| R250 | Application : calcul de puissances et d'exponentielles, exp(u) = exp(δ)∘exp(ν) | remarque | L2:p13 | VIII.E.1 | garder L2 ; HP PT/PTSI |
| R251 | Réduction de Jordan : forme matricielle avec des 0 ou 1 au-dessus de la diagonale | remarque | L2:p13 | VIII.E.2 | garder L2 (sans preuve) ; HP PT/PTSI ; ERREUR L2 p.13 (ε_(i,1) au lieu de ε_(1,1)) |
| R252 | Si E = {0_E}, u n'a aucun vecteur propre, donc aucune valeur propre | remarque | L9:p1 | II.A.2 | garder L9 ; justifie l'hypothèse E ≠ {0_E} de R44 et R91 |
| R253 | En dimension infinie, « spectre » peut désigner l'ensemble des scalaires λ tels que u - λ id ne soit pas bijectif (valeurs spectrales), plus grand que l'ensemble des valeurs propres (u - λ id non injectif) | mise en garde | L9:p5 | II.A.2 | contradiction C7 (sens du mot spectre en dimension infinie) ; à placer après R17 |
| R254 | Méthode : chercher les éléments propres d'un endomorphisme ou d'une matrice en résolvant l'équation aux éléments propres u(x) = λx ou AY = λY | méthode | L9:p2,5 | II.A.2 | garder L9 ; colonne X renommée Y ; complète R34 et R76 |
| R255 | Rotation du plan euclidien d'angle non multiple de π : aucune droite stable, donc ni valeur propre ni vecteur propre | exemple | L9:p2 | II.A.3 | garder L9 |
| R256 | Tout sous-espace propre associé à une valeur propre non nulle est inclus dans Im u | propriété + preuve | L9:p2 | II.B.1 | garder L9 (« lien avec l'image ») |
| R257 | Pour tous scalaires λ et μ, Ker((u + μ id) - λ id) = Ker(u - (λ - μ) id) ; λ est valeur propre de u + μ id si et seulement si λ - μ est valeur propre de u | propriété + preuve | L9:p2 | II.B.1 | garder L9 ; écrire Ker(…) quand le scalaire est quelconque (C3) |
| R258 | Décalage T des suites, T((w_n)) = (w_(n+1)) sur K^N : tout λ est valeur propre, sous-espace propre engendré par la suite géométrique (λ^n) ; cas λ = 0 | exemple | L9:p3 | II.B.1 | garder L9 ; suites renommées (w_n) ; T est ici un endomorphisme : le renommer τ (changement local à annoncer) |
| R259 | u(P) = XP sur K[X] : aucune valeur propre (argument de degré) | exemple | L9:p3 | II.B.2 | garder L9 |
| R260 | u(P) = XP sur K[X] : 0 n'est pas valeur propre, mais u n'est pas bijectif, donc 0 est valeur spectrale | exemple | L9:p5 | II.B.2 | garder L9 ; illustre R253, suite de R259 |
| R261 | Preuve de R42 : u - λ id commute avec v, donc son noyau est stable par v | preuve | L9:p32 | II.B.3 | deuxième preuve de R42 ; s'appuie sur R13 |
| R262 | F stable par u : les valeurs propres de l'induit u_F sont les valeurs propres λ de u telles que E_λ(u) rencontre F en un vecteur non nul, et E_λ(u_F) est l'intersection de E_λ(u) et de F | proposition | L9:p4 | II.B.3 | garder L9 (« immédiat par définition » : pas de preuve détaillée) ; compléter : F ≠ {0_E} |
| R263 | Si, pour tout x de E, u(x) est colinéaire à x (il existe λ dépendant de x tel que u(x) = λx), alors u est une homothétie | propriété | L9:p2 | II.B.4 | garder L9 (réciproque de R44) ; sans preuve dans les sources |
| R264 | Preuve de R45 par le lien avec l'image : si λ ≠ 0 est valeur propre de p, E_λ(p) est inclus dans Im p, donc λ = 1 | preuve | L9:p2 | II.B.4 | autre preuve de R45 ; utilise R256 ; C5 (hypothèses p ≠ 0 et p ≠ id écrites) |
| R265 | Preuve de R47 : s = 2p - id, donc s(x) = λx équivaut à p(x) = ((λ+1)/2) x | preuve | L9:p2 | II.B.4 | autre preuve de R47 ; à comparer à celle de L3 : même argument = ne pas répéter ; C5 |
| R266 | Les suites géométriques (λ^n) de raisons deux à deux distinctes forment une famille libre, comme vecteurs propres du décalage | exemple | L9:p4 | II.C.2 | garder L9 ; suite de R258 |
| R267 | En dimension finie, la somme des dimensions des sous-espaces propres associés à des valeurs propres distinctes est au plus dim E | corollaire + preuve | L9:p4,20 | II.C.3 | garder L9 ; conséquence de R50 |
| R268 | Matrice réelle : Sp_R(A) est l'intersection de Sp_C(A) et de R ; plus généralement, pour un sous-corps K' de K et A à coefficients dans K', Sp_K'(A) est l'intersection de Sp_K(A) et de K' | propriété + preuve | L9:p7-8 | II.D.1 | garder L9 ; plus précis que R21 (inclusion seule) ; preuve donnée pour R et C (déterminant) |
| R269 | Matrice réelle et valeur propre réelle : les sous-espaces propres réel et complexe ont la même dimension (sur R et sur C) | propriété + preuve | L9:p8 | II.D.1 | garder L9 ; théorème du rang (R56) |
| R270 | Matrice réelle : λ est valeur propre complexe si et seulement si son conjugué l'est ; Y est dans E_λ(A) si et seulement si le conjugué de Y est dans le sous-espace propre associé au conjugué de λ | proposition + preuve | L9:p7 | II.D.1 | garder L9 ; colonne X renommée Y ; R93 porte sur les multiplicités |
| R271 | Matrice complexe : le spectre de la matrice conjuguée de A est l'ensemble des conjugués des valeurs propres de A, et les vecteurs propres se conjuguent | remarque | L9:p8 | II.D.1 | garder L9 (« en adaptant la démonstration » de R270) |
| R272 | Deux matrices semblables ont le même spectre et des sous-espaces propres de même dimension | corollaire + preuve | L9:p7 | II.D.2 | garder L9 ; R70 donne le spectre par le polynôme caractéristique, pas les dimensions |
| R273 | Si A = PBP^(-1), alors E_λ(A) est l'ensemble des PY pour Y dans E_λ(B) | remarque | L9:p7 | II.D.2 | garder L9 ; suite de R272 |
| R274 | Justification que λ ↦ det(λI_n - A) est polynomiale : le déterminant est une fonction polynomiale des coefficients de la matrice, eux-mêmes polynomiaux en λ | preuve | L9:p10 | III.A.1 | autre preuve de l'existence dans R68, sans permutations ; première preuve : R69 |
| R275 | Unicité du polynôme χ_A (deux polynômes de même fonction sur un corps infini sont égaux) ; l'écriture det(XI_n - A) est un abus (matrice à coefficients dans K(X)) | remarque | L9:p10 | III.A.1 | garder L9 |
| R276 | Une matrice réelle a le même polynôme caractéristique, qu'on la considère comme réelle ou comme complexe | remarque | L9:p10 | III.A.1 | garder L9 |
| R277 | Preuve de R73 : det(λI_n - A^T) = det((λI_n - A)^T) = det(λI_n - A) | preuve | L9:p10 | III.A.2 | preuve de R73 (énoncé déjà présent, sans preuve rédigée) |
| R278 | Pour A et B carrées de même taille, AB et BA ont le même polynôme caractéristique | propriété + preuve | L9:p11 | III.A.2 | garder L9 (exemple 14) ; A inversible, puis cas général avec A - tI_n et une infinité de scalaires t ; C1 (la source calcule det(AB - λI_n)) |
| R279 | Le polynôme caractéristique d'un endomorphisme n'a aucun sens en dimension infinie | mise en garde | L9:p14 | III.A.2 | garder L9 |
| R280 | Méthode : en taille 2, écrire directement χ_A = X^2 - tr(A) X + det(A) | méthode | L9:p11 | III.A.3 | garder L9 ; énoncé : R74 |
| R281 | Matrice triangulaire par blocs : χ_M est le produit des polynômes caractéristiques des blocs diagonaux ; cas de deux blocs et généralisation ; blocs de taille 1 : matrice triangulaire | propriété + preuve | L9:p11 | III.A.3 | garder L9 (exemple 15) ; redonne R90 ; utilisée par R107 et R298 |
| R282 | Méthode : calculer det(A - λI_n) = (-1)^n χ_A(λ) plutôt que det(λI_n - A) | méthode | L9:p12 | III.A.3 | garder L9 ; C1 |
| R283 | Méthode : obtenir le polynôme caractéristique factorisé par opérations élémentaires (faire apparaître des facteurs communs dans les lignes ou les colonnes, se ramener à une matrice triangulaire) | méthode | L9:p13 | III.A.3 | garder L9 ; complète R75, sans le répéter |
| R284 | Matrice 3×3 (3 5 -6 ; 4 7 -9 ; 3 6 -7) : vecteur évident pour 2, somme des colonnes, Sp sur C = {2, -j, -j^2}, Sp sur R = {2} | exemple | L9:p13 | III.A.3 | garder L9 ; C1 (calcul de det(A - λI_3)) |
| R285 | Endomorphisme de rang 1 en dimension n : χ_u = X^(n-1) (X - tr(u)) | propriété + preuve | L9:p14 | III.A.3 | garder L9 (exemple 19) ; voir R134 |
| R286 | Matrice (0 -1 ; 1 0) : Sp sur C = {i, -i}, Sp sur R vide | exemple | L9:p8 | III.B.1 | garder L9 ; transposée de la matrice de R89 : la placer à côté, en une ligne |
| R287 | Preuve de « valeurs propres d'une matrice triangulaire = coefficients diagonaux » par l'inversibilité de A - λI_n, sans polynôme caractéristique | preuve | L9:p6 | III.B.2 | autre preuve de R90 (valeurs propres seulement, sans les multiplicités) |
| R288 | Preuve de R92 : le polynôme caractéristique, réel de degré impair, a une racine réelle (théorème des valeurs intermédiaires) | preuve | L9:p13-14 | III.B.3 | preuve de R92, jusqu'ici sans preuve ; vaut aussi pour une matrice réelle de taille impaire |
| R289 | En dimension infinie, un endomorphisme d'un C-espace vectoriel n'a pas nécessairement de valeur propre | mise en garde | L9:p14 | III.B.3 | garder L9 ; contre-exemple : R259 |
| R290 | Pour n ≥ 3, les autres coefficients de χ_A n'ont pas d'expression aussi simple ; convention χ_A = 1 pour n = 0 | remarque | L9:p11 | III.C.1 | garder L9 |
| R291 | Preuve du polynôme caractéristique d'une matrice compagnon par l'opération L_1 ← L_1 + λL_2 + … + λ^(n-1) L_n, puis développement selon la première ligne | preuve | L9:p12 | III.C.2 | autre preuve de R98 ; à comparer à celle de L6 : même argument = ne pas répéter ; polynôme écrit X^n - a_(n-1)X^(n-1) - … - a_0 dans L9 : garder la convention de signe de R98 ou annoncer le changement ; C1 ; ERREUR L9 p.12 |
| R292 | Transposée de la matrice compagnon de P : λ est valeur propre si et seulement si P(λ) = 0, et le sous-espace propre est la droite engendrée par (1, λ, …, λ^(n-1)) | exemple | L9:p6 | III.C.2 | garder L9 (résolution complète du système) ; colonne X renommée Y |
| R293 | Sans calcul : les sous-espaces propres de cette matrice sont de dimension 1, car A - λI_n est de rang au moins n-1 (matrice extraite triangulaire) | remarque + preuve | L9:p6 | III.C.2 | garder L9 ; suite de R292 ; ERREUR L9 p.6 (matrice notée A au lieu de A - λI_n) |
| R294 | Ensemble et liste des valeurs propres : χ_u = Q × produit des (X - λ_i)^(m_i), Q sans racine dans K ; liste des valeurs propres comptées avec multiplicité, unique à l'ordre près ; longueur n si χ_u est scindé | remarque | L9:p16-17 | III.D.2 | garder L9 ; généralise R106 au cas non scindé |
| R295 | Rotation du plan d'angle θ non multiple de π : χ = X^2 - 2X cos θ + 1, non scindé sur R | exemple | L9:p17 | III.D.2 | garder L9 ; valeurs propres complexes : R88 |
| R296 | L'ordre de multiplicité d'une valeur propre n'a pas de sens en dimension infinie | mise en garde | L9:p15 | III.D.2 | garder L9 |
| R297 | F stable par u : Sp(u_F) est inclus dans Sp(u) | corollaire | L9:p15 | III.D.3 | garder L9 ; conséquence de R107 ; compléter : F ≠ {0_E} |
| R298 | Si E est somme directe de sous-espaces stables, χ_u est le produit des polynômes caractéristiques des endomorphismes induits | propriété + preuve | L9:p15 | III.D.3 | garder L9 ; sous-espaces renommés F_1, …, F_r ; preuve par matrice diagonale par blocs |
| R299 | Si rg(u) ≤ r, alors X^(n-r) divise χ_u | propriété + preuve | L9:p16 | III.D.4 | garder L9 (exemple 20) ; r est ici un entier majorant le rang : le renommer q (r = nombre de valeurs propres) |
| R300 | Matrice de taille n dont seules la dernière ligne et la dernière colonne sont non nulles (α_1, …, α_(n-1), coefficient 0) : χ_A = X^(n-2) (X^2 - β), β = somme des α_i^2 | exemple | L9:p16 | III.D.4 | garder L9 ; E désigne ici K^n ; base canonique notée ε_i, donc e_0 à renommer (changement local) |
| R301 | Méthode : pour montrer que u ou A est diagonalisable, il suffit que la somme des dimensions des sous-espaces propres soit supérieure ou égale à n | méthode | L9:p20 | IV.B.1 | garder L9 ; s'appuie sur R267 et R120 |
| R302 | Si E est somme de sous-espaces stables sur chacun desquels u induit une homothétie, u est diagonalisable ; application aux projecteurs et symétries sans cas particulier | propriété + preuve | L9:p21 | IV.B.1 | garder L9 (remarque et exemple 31) ; somme non nécessairement directe ; projecteurs et symétries : autre justification de R131 et R132 |
| R303 | f(M) = M + tr(M) I_n sur M_n(K) : diagonalisable (hyperplan de trace nulle et droite Vect(I_n)) | exemple | L9:p21 | IV.B.1 | garder L9 ; matrice variable renommée M ; applique R302 |
| R304 | Preuve de R121 par χ_u = Q × produit des (X - λ)^(m_λ) : somme des dim E_λ ≤ somme des m_λ = n - deg Q | preuve | L9:p22,33 | IV.B.2 | autre preuve de R121 ; à comparer aux preuves existantes : même argument = ne pas répéter |
| R305 | Dans le critère R121, il suffit de vérifier l'égalité dim E_λ(u) = m_λ(u) pour les valeurs propres multiples | remarque | L9:p22 | IV.B.2 | garder L9 ; justification : R109 |
| R306 | Méthode : savoir si u est diagonalisable à partir de χ_u (non scindé : non ; scindé : comparer dim E_λ et m_λ pour les valeurs propres multiples, par le rang de u - λ id) | méthode | L9:p22 | IV.B.2 | garder L9 ; voisine de l'étape 1 de R140 : ne pas répéter le calcul de P et D |
| R307 | Matrice complexe 4×4 dépendant de k : χ = X^2 (X^2 - kX - 3) ; diagonalisable si et seulement si k^2 + 12 ≠ 0 | exemple | L9:p20-21 | IV.B.2 | garder L9 ; k est ici un paramètre complexe : à annoncer |
| R308 | Matrice (1 a b ; 0 1 c ; 0 0 -1) : diagonalisable si et seulement si a = 0 | exemple | L9:p22 | IV.B.2 | garder L9 |
| R309 | Si u (ou A) a n valeurs propres distinctes, chaque sous-espace propre est de dimension 1 | corollaire + preuve | L9:p19,33 | IV.B.3 | garder L9 ; complète R124 |
| R310 | Avoir n valeurs propres distinctes, ou χ_u scindé à racines simples, est une condition suffisante mais non nécessaire de diagonalisabilité (cas d'une homothétie) | mise en garde | L9:p19,22 | IV.B.3 | garder L9 |
| R311 | Vocabulaire : un polynôme scindé à racines simples est aussi dit « simplement scindé » | remarque | L9:p21 | IV.B.3 | garder L9 |
| R312 | Matrice (1 2 3 ; 0 4 5 ; 0 0 6) : trois valeurs propres distinctes, donc diagonalisable | exemple | L9:p19 | IV.B.3 | garder L9 |
| R313 | A est diagonalisable si et seulement si sa transposée l'est (A^T = (P^T)^(-1) D P^T) | propriété + preuve | L9:p18 | IV.C.2 | garder L9 (exemple 23) ; R136 n'avait que le sens direct, sans preuve |
| R314 | Preuve de R135 : si λ est l'unique valeur propre, u est diagonalisable si et seulement si E_λ(u) = E, soit u = λ id ; de même A = λI_n | preuve | L9:p20 | IV.C.2 | preuve de R135, jusqu'ici sans preuve générale ; donner aussi la version pour un endomorphisme |
| R315 | Matrice triangulaire à diagonale constante λ : diagonalisable seulement si A = λI_n | propriété + preuve | L9:p20 | IV.C.2 | garder L9 (exemple 29) ; conséquence de R135 et R90 |
| R316 | Matrice symétrique complexe (i 1 ; 1 -i) : nilpotente non nulle, donc non diagonalisable | exemple | L10:p9 | IV.C.3 | garder L10 ; contre-exemple annoncé dans R137 ; utilise R330 (renvoi à la partie V) |
| R317 | Matrice (1 2 ; -1 4) : diagonalisation, valeurs propres 2 et 3 | exemple | L9:p19 | IV.D.1 | garder L9 ; vecteurs propres U, V renommés Y_1, Y_2 |
| R318 | La matrice de u dans (e_1, …, e_n) est triangulaire supérieure si et seulement si chaque Vect(e_1, …, e_i) est stable par u ; u est trigonalisable si et seulement s'il existe des sous-espaces stables emboîtés F_0, …, F_n avec dim F_i = i | propriété | L9:p24 | V.A.1 | garder L9 (« interprétation géométrique ») ; justification comprise dans le texte |
| R319 | Trigonaliser sous forme triangulaire inférieure revient au même : prendre la base (e_n, …, e_1) ; ce n'est pas la transposée | remarque | L9:p25 | V.A.1 | garder L9 ; C2 : montre que les deux définitions sont équivalentes |
| R320 | Preuve de R151 : celle de R114 en remplaçant « diagonale » par « triangulaire supérieure » | preuve | L9:p25 | V.A.1 | preuve de R151, jusqu'ici sans preuve ; preuve modèle L9 p.18 (R114) |
| R321 | Si χ_u est scindé, on peut choisir l'ordre des valeurs propres sur la diagonale de la matrice triangulaire | remarque | L9:p26 | V.A.2 | garder L9 (« en adaptant la démonstration » de R153) |
| R322 | A est trigonalisable si et seulement si sa transposée l'est | propriété + preuve | L9:p27 | V.A.2 | garder L9 (exemple 40) ; même polynôme caractéristique (R73) |
| R323 | u trigonalisable et F stable par u : l'induit u_F est trigonalisable | propriété + preuve | L9:p27 | V.A.2 | garder L9 (exemple 41) ; preuve par R107 ; compléter : F ≠ {0_E} |
| R324 | Matrice 3×3 (0 3 3 ; -1 8 6 ; 2 -14 -10) : χ = X(X+1)^2, trigonalisable et non diagonalisable | exemple | L9:p27 | V.A.2 | garder L9 (exemple 42, première partie) |
| R325 | Même matrice : trigonalisation, base (u, v, w), T = (0 0 2 ; 0 -1 -1 ; 0 0 -1) | exemple | L9:p27-28 | V.B.2 | garder L9 (exemple 42, suite de R324) ; HP PT/PTSI (trigonalisation effective) ; vecteurs u, v, w renommés Y_1, Y_2, Y_3 |
| R326 | Méthode : trigonaliser un endomorphisme en complétant un vecteur propre en une base, puis en trigonalisant le bloc de taille n-1 ; variante avec une base de E_λ(u) | méthode | L9:p25 | V.B.3 | garder L9 ; HP PT/PTSI (trigonalisation effective) ; bloc A renommé A' |
| R327 | Un endomorphisme nilpotent n'a que 0 pour valeur propre, en dimension quelconque ; 0 est valeur propre si E ≠ {0_E} | propriété + preuve | L9:p3 | V.C.2 | garder L9 ; preuve directe par u^k(x) = λ^k x |
| R328 | Une matrice est nilpotente si et seulement si elle est semblable à une matrice triangulaire supérieure stricte ; en particulier, toute matrice triangulaire supérieure stricte est nilpotente | proposition + preuve | L9:p29 | V.C.2 | garder L9 ; traduction matricielle de R169 |
| R329 | En dimension n, un endomorphisme (une matrice de M_n(K)) est nilpotent si et seulement si son polynôme caractéristique est X^n | corollaire + preuve | L9:p29 | V.C.2 | garder L9 ; étend R170 (énoncé sur C) à K et aux endomorphismes ; reformulation de R169 et R152 |
| R330 | Un endomorphisme nilpotent (une matrice nilpotente) n'est diagonalisable que s'il est nul | propriété + preuve | L9:p20 | V.C.2 | garder L9 (exemple 28) ; conséquence de R135 |
| R331 | Spectre d'un projecteur inclus dans {0,1}, d'une symétrie dans {-1,1}, par X^2 - X et X^2 - 1 ; X^2 - X annule id_E alors que 0 n'est pas valeur propre de id_E | exemple | L9:p9 | VII.B.2 | garder L9 (exemple 11 et « Attention ») ; HP PT/PTSI (polynôme annulateur) |
| R332 | Matrice de permutation circulaire 3×3 : A^3 = I_3, Sp sur R = {1}, Sp sur C = {1, j, j^2}, vecteurs propres | exemple | L9:p9 | VII.B.2 | garder L9 ; HP PT/PTSI (polynôme annulateur) ; cas particulier de R99 et R210 |
| R333 | Preuve de Cayley-Hamilton par trigonalisation : cas trigonalisable (sous-espaces Vect(e_1, …, e_k)), puis matrice de M_n(K) vue dans M_n(C) | preuve | L9:p34 | VII.B.3 | autre preuve de R208 ; HP PT/PTSI ; la « seconde démonstration » de L9 p.34 reprend l'idée de R208 (sous-espace engendré par les u^k(x)) : ne pas la répéter ; ERREUR L9 p.34 |
| R334 | Si u admet un polynôme minimal (dimension quelconque), ses valeurs propres sont les racines de π_u : preuve par π_u = (X - μ)P et minimalité | preuve | L9:p9,32 | VII.C.3 | autre preuve de R220, sans hypothèse de dimension finie ; à comparer à celle de L1 : même argument = ne pas répéter ; HP PT/PTSI |
| R335 | Preuve que les sous-espaces propres sont en somme directe par le lemme des noyaux | preuve | L9:p4,32 | VIII.A.2 | autre preuve de R50 ; démonstration HP PT/PTSI (polynômes d'endomorphisme) ; utilise R226 |
| R336 | Preuve de R313 par un polynôme annulateur scindé à racines simples : P(A^T) = P(A)^T = 0 | preuve | L9:p23 | VIII.B.1 | deuxième preuve de R313 ; démonstration HP PT/PTSI (polynômes de matrices) |
| R337 | Toute matrice de permutation A_σ est diagonalisable sur C, car annulée par X^N - 1 | exemple | L9:p23 | VIII.B.1 | garder L9 (exemple 36) ; HP PT/PTSI (polynôme annulateur, groupe symétrique) ; N est ici un entier : le renommer q ; généralise R99 |
| R338 | Matrice triangulaire par blocs (A C ; 0 B) diagonalisable : A et B sont diagonalisables | propriété + preuve | L9:p23 | VIII.B.2 | garder L9 (exemple 37) ; démonstration HP PT/PTSI (polynôme annulateur) |
| R339 | Autre preuve de R338 : endomorphisme induit pour A, transposée pour B | preuve | L9:p24 | VIII.B.2 | deuxième preuve de R338 (exemple 38) ; utilise R231 et R313 |
| R340 | Preuve de R233 : u trigonalisable si et seulement s'il a un polynôme annulateur scindé (Cayley-Hamilton, puis récurrence sur la dimension) | preuve | L9:p28-29,35 | VIII.C.1 | preuve de R233, jusqu'ici sans preuve détaillée ; HP PT/PTSI ; polynôme Π renommé P, matrices de passage notées S et S' |
| R341 | Preuve de R169 par les polynômes annulateurs : X^k annule u ; réciproque par Cayley-Hamilton | preuve | L9:p29 | VIII.C.1 | autre preuve de R169 ; démonstration HP PT/PTSI (polynômes d'endomorphisme) ; utilise R340 et R208 |
| R342 | χ_u scindé : E est aussi la somme directe des Ker((u - λ id)^(d_λ)), d_λ exposant de X - λ dans π_u | remarque | L9:p30 | VIII.C.1 | garder L9 ; HP PT/PTSI ; conséquence de R235 et R238 |
| R343 | Preuve de dim F_λ(u) = m_λ(u) par le produit des polynômes caractéristiques des induits | preuve | L9:p35 | VIII.C.1 | autre preuve de R236 ; à comparer à celle de L2 : même argument = ne pas répéter ; utilise R298 ; HP PT/PTSI |
| R344 | Matrice 3×3 (0 -3 -5 ; -1 0 -3 ; 1 2 5) : χ = (X-1)(X-2)^2, sous-espaces caractéristiques, T = (1 0 0 ; 0 2 1 ; 0 0 2) et matrice de passage | exemple | L9:p30-31 | VIII.C.2 | garder L9 ; HP PT/PTSI ; matrice de passage notée S |
| R345 | Existence de la décomposition de Dunford par les matrices : Diag(T_1, …, T_r) = D + N avec D_i scalaire, N_i triangulaire stricte, DN = ND | preuve | L9:p31 | VIII.E.1 | autre preuve de l'existence dans R249 (l'unicité est renvoyée à un exercice, non traitée dans L9) ; HP PT/PTSI ; d et n renommés δ et ν |
| R346 | Un endomorphisme trigonalisable d'un espace euclidien se trigonalise dans une base orthonormée (Gram-Schmidt) | propriété + preuve | L9:p25 | IX.B.2 | garder L9 (exemple 39) ; utilise R318 ; base orthonormée renommée 𝓑' |
| R347 | Théorème de représentation de Riesz : toute forme linéaire φ sur E s'écrit de façon unique φ(x) = produit scalaire de a et x | théorème + preuve | L10:p1 | IX.A.1 | garder L10 ; donner a = somme des φ(e_i) e_i ; cadre du chapitre : E euclidien, norme et distance associées |
| R348 | Adjoint u* de u : pour tous x et y, produit scalaire de x et u(y) = produit scalaire de u*(x) et y | définition | L10:p2 | IX.A.1 | garder L10 |
| R349 | u* est un endomorphisme de E | proposition + preuve | L10:p2,18 | IX.A.2 | garder L10 |
| R350 | u ↦ u* est linéaire ; (v∘u)* = u*∘v* ; (u*)* = u | proposition + preuve | L10:p2,18 | IX.A.2 | garder L10 |
| R351 | u ↦ u* est une symétrie de l'espace vectoriel L(E) | remarque | L10:p2 | IX.A.2 | garder L10 |
| R352 | Dans une base orthonormée, la matrice de u* est la transposée de celle de u | proposition + preuve | L10:p2,18 | IX.A.2 | garder L10 |
| R353 | L'adjoint de l'endomorphisme canoniquement associé à A est canoniquement associé à A^T | remarque | L10:p2 | IX.A.2 | garder L10 ; ERREUR L10 p.2 (mot « associé » oublié) |
| R354 | det(u*) = det(u), tr(u*) = tr(u), rg(u*) = rg(u) | corollaire + preuve | L10:p2 | IX.A.2 | garder L10 |
| R355 | Ker u* = orthogonal de Im u ; Im u* = orthogonal de Ker u | proposition + preuve | L10:p2,18 | IX.A.3 | garder L10 |
| R356 | Ker u = orthogonal de Im u* ; Im u = orthogonal de Ker u* | remarque | L10:p2 | IX.A.3 | garder L10 ; en remplaçant u par u* |
| R357 | F stable par u : l'orthogonal de F est stable par u* | proposition + preuve | L10:p3 | IX.A.3 | garder L10 |
| R358 | Matrice orthogonale : A^T A = I_n ; notations O_n(R) et O(n) | définition | L10:p3 | IX.B.1 | garder L10 |
| R359 | A orthogonale si et seulement si A inversible et A^T = A^(-1), si et seulement si ses colonnes forment une base orthonormée, si et seulement si ses lignes forment une base orthonormée | proposition + preuve | L10:p3,19 | IX.B.1 | garder L10 ; propriétés équivalentes entre elles |
| R360 | Méthode : montrer qu'une matrice carrée est orthogonale en vérifiant que ses colonnes (ou ses lignes) forment une famille orthonormée | méthode | L10:p3 | IX.B.1 | garder L10 |
| R361 | Matrice (1 1 ; 0 1) : non orthogonale, bien que de déterminant 1 | exemple | L10:p3-4 | IX.B.1 | garder L10 (exemples 1 et 6) |
| R362 | Matrice R(θ) : orthogonale et de déterminant 1 | exemple | L10:p3-4 | IX.B.1 | garder L10 (exemples 2 et 5) ; le déterminant positif sert en IX.B.3 |
| R363 | Matrices obtenues en permutant les colonnes ou les lignes de I_n : orthogonales | exemple | L10:p3 | IX.B.1 | garder L10 (exemple 3) |
| R364 | Si un coefficient d'une matrice orthogonale vaut 1 ou -1, les autres coefficients de sa ligne et de sa colonne sont nuls | exemple | L10:p3 | IX.B.1 | garder L10 (exemple 4) ; sans détail |
| R365 | 𝓑 base orthonormée et 𝓑' famille de n vecteurs : 𝓑' est une base orthonormée si et seulement si sa matrice dans 𝓑 est orthogonale | proposition + preuve | L10:p4,19 | IX.B.2 | garder L10 ; la notation e_i' est locale |
| R366 | Matrices orthogonalement semblables : A = PBP^(-1) avec P orthogonale | définition | L10:p4 | IX.B.2 | garder L10 |
| R367 | Deux matrices d'un même endomorphisme dans deux bases orthonormées sont orthogonalement semblables | remarque | L10:p4 | IX.B.2 | garder L10 |
| R368 | Méthode : montrer que A et B sont orthogonalement semblables (trouver une base orthonormée où l'endomorphisme canoniquement associé à A a pour matrice B) | méthode | L10:p4 | IX.B.2 | garder L10 |
| R369 | Le déterminant d'une matrice orthogonale vaut 1 ou -1 | remarque + preuve | L10:p4 | IX.B.3 | garder L10 |
| R370 | Matrice orthogonale positive (directe) ou négative (indirecte) ; ensemble SO_n(R), matrices de rotations | définition | L10:p4 | IX.B.3 | garder L10 ; le programme dit « directe / indirecte » pour les isométries |
| R371 | Un déterminant égal à 1 ou -1 ne suffit pas pour qu'une matrice soit orthogonale | mise en garde | L10:p5 | IX.B.3 | garder L10 ; contre-exemple : R361 |
| R372 | O_n(R) et SO_n(R) sont des sous-groupes de GL_n(R) : groupe orthogonal et groupe spécial orthogonal d'ordre n | proposition + preuve | L10:p5,19 | IX.B.3 | garder L10 ; aucune mention : le programme demande de vérifier les propriétés de groupe |
| R373 | det est un morphisme de groupes de O_n(R) dans R*, de noyau SO_n(R) | remarque | L10:p19 | IX.B.3 | garder L10 ; HP PT/PTSI (« la définition axiomatique des groupes est hors programme ») |
| R374 | Bases de même orientation : déterminant de l'une dans l'autre strictement positif | définition | L10:p5 | IX.B.4 | garder L10 ; E espace vectoriel réel de dimension finie non nulle |
| R375 | Avoir la même orientation est une relation d'équivalence sur les bases, avec exactement deux classes | proposition + preuve | L10:p5,20 | IX.B.4 | garder L10 |
| R376 | Orienter E par le choix d'une base 𝓑_0 ; base directe, base indirecte ; dans R^n, la base canonique est la référence | définition | L10:p5 | IX.B.4 | garder L10 |
| R377 | 𝓑' est une base orthonormée de même orientation que 𝓑 (orthonormée) si et seulement si sa matrice dans 𝓑 est dans SO_n(R) | proposition + preuve | L10:p5 | IX.B.4 | garder L10 |
| R378 | Les matrices de SO_n(R) sont les matrices de changement de bases orthonormées directes ; A est dans SO_n(R) si et seulement si ses colonnes forment une base orthonormée directe de R^n | remarque | L10:p6 | IX.B.4 | garder L10 |
| R379 | Le déterminant dans une base orthonormée directe ne dépend pas de la base choisie | corollaire + preuve | L10:p6 | IX.B.4 | garder L10 |
| R380 | Produit mixte de n vecteurs : déterminant dans une base orthonormée directe quelconque | définition | L10:p6 | IX.B.4 | garder L10 ; vecteurs u_1, …, u_n renommés x_1, …, x_n |
| R381 | Endomorphisme autoadjoint (ou symétrique) : u* = u ; ensemble S(E) | définition | L10:p6 | IX.C.1 | garder L10 ; HP PT/PTSI (« La notion d'endomorphisme symétrique est hors programme ») |
| R382 | S(E) est un sous-espace vectoriel de L(E) | proposition + preuve | L10:p6 | IX.C.1 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) |
| R383 | u est autoadjoint si et seulement si sa matrice dans une base orthonormée est symétrique | proposition + preuve | L10:p6 | IX.C.1 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) |
| R384 | L'endomorphisme canoniquement associé à A est autoadjoint si et seulement si A est symétrique | remarque | L10:p6 | IX.C.1 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) |
| R385 | La composée de deux autoadjoints est autoadjointe si et seulement s'ils commutent ; S(E) n'est pas stable par composition en général | mise en garde + preuve | L10:p7 | IX.C.1 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) |
| R386 | dim S(E) = n(n+1)/2 | corollaire + preuve | L10:p7 | IX.C.1 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) |
| R387 | u autoadjoint et F stable par u : l'induit u_F est autoadjoint | proposition + preuve | L10:p7 | IX.C.1 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) |
| R388 | Sous-espaces orthogonaux ; leur somme est directe, notée avec le symbole d'orthogonalité | définition | L10:p7 | IX.C.2 | garder L10 |
| R389 | F et G orthogonaux si et seulement si G est inclus dans l'orthogonal de F ; si E = F ⊕ G, si et seulement si G est l'orthogonal de F | proposition + preuve | L10:p7,20 | IX.C.2 | garder L10 |
| R390 | Projecteur orthogonal : Ker p et Im p orthogonaux ; alors chacun est l'orthogonal de l'autre | définition + remarque | L10:p7-8 | IX.C.2 | garder L10 |
| R391 | Un projecteur est orthogonal si et seulement s'il est autoadjoint | proposition + preuve | L10:p8,20 | IX.C.2 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) |
| R392 | L'endomorphisme canoniquement associé à A est un projecteur orthogonal si et seulement si A^2 = A et A est symétrique | remarque | L10:p8 | IX.C.2 | garder L10 ; énoncé matriciel : aucune mention |
| R393 | Lemme : un endomorphisme d'un R-espace vectoriel de dimension finie non nulle stabilise une droite ou un plan ; preuve par un facteur irréductible d'un polynôme annulateur | lemme + preuve | L10:p8,20 | IX.C.3 | même résultat que R67 (version matricielle, preuve par une valeur propre complexe) : le rappeler et donner cette nouvelle preuve ; démonstration HP PT/PTSI (polynômes d'endomorphisme) |
| R394 | u autoadjoint et F stable par u : l'orthogonal de F est stable par u | proposition + preuve | L10:p8 | IX.C.3 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) ; conséquence de R357 |
| R395 | Les sous-espaces propres d'un endomorphisme autoadjoint sont deux à deux orthogonaux | proposition + preuve | L10:p8,21 | IX.C.3 | garder L10 ; HP PT/PTSI pour l'endomorphisme ; la version « matrice symétrique réelle » est au programme : l'écrire à la suite, sans mention, par R384 |
| R396 | Lemme : un endomorphisme autoadjoint d'un espace euclidien de dimension 1 ou 2 possède un vecteur propre | lemme + preuve | L10:p21 | IX.C.3 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) ; sert à la preuve de R397 ; calcul voisin de R130 |
| R397 | Théorème spectral : u autoadjoint si et seulement si E est somme directe orthogonale des sous-espaces propres, si et seulement s'il existe une base orthonormée diagonalisant u | théorème + preuve | L10:p8,21 | IX.C.3 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) ; assertions équivalentes |
| R398 | A de M_n(R) est symétrique si et seulement si elle est orthogonalement semblable à une matrice diagonale | corollaire + preuve | L10:p9 | IX.C.3 | garder L10 ; énoncé au programme (sens direct : R137, à citer) sans mention ; démonstration HP PT/PTSI (« La démonstration est hors programme ») ; vocabulaire du programme : « orthogonalement diagonalisable » |
| R399 | u autoadjoint : le minimum et le maximum du produit scalaire de x et u(x) sur la sphère unité sont la plus petite et la plus grande valeur propre | exemple | L10:p9 | IX.C.3 | garder L10 (exemple 7) ; HP PT/PTSI (endomorphisme symétrique) |
| R400 | Matrice 3×3 de coefficients tous égaux à 1 : diagonalisation dans une base orthonormée, D = Diag(0,0,3) | exemple | L10:p9 | IX.C.3 | garder L10 ; vecteurs e_1, e_2, e_3 renommés Y_1, Y_2, Y_3 |
| R401 | Endomorphisme autoadjoint positif, défini positif ; ensembles S^+(E) et S^(++)(E) | définition | L10:p10 | IX.C.4 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) |
| R402 | u autoadjoint défini positif : (x, y) ↦ produit scalaire de x et u(y) est un produit scalaire sur E | remarque | L10:p10 | IX.C.4 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) |
| R403 | u*∘u est autoadjoint positif ; il est défini positif si et seulement si u est bijectif | exemple + preuve | L10:p10 | IX.C.4 | garder L10 (exemples 9 et 10) ; HP PT/PTSI (endomorphisme symétrique) |
| R404 | u autoadjoint est positif (défini positif) si et seulement si ses valeurs propres sont positives (strictement positives) | proposition + preuve | L10:p10,21-22 | IX.C.4 | garder L10 ; HP PT/PTSI (endomorphisme symétrique) |
| R405 | Matrice symétrique positive, définie positive ; caractérisation par le spectre | définition + propriété | L10:p11 | IX.C.4 | garder L10 ; notion matricielle : aucune mention ; séparer la définition et la caractérisation (« ou encore »), qui vient de R404 |
| R406 | La matrice nulle est symétrique positive | exemple | L10:p11 | IX.C.4 | garder L10 (exemple 11) |
| R407 | Une matrice symétrique définie positive a une trace et un déterminant strictement positifs ; réciproque fausse pour n ≥ 3 : Diag(-1,-1,3,…,3) | exemple | L10:p11 | IX.C.4 | garder L10 (exemple 12) |
| R408 | Les coefficients diagonaux d'une matrice symétrique positive (définie positive) sont positifs (strictement positifs) | exemple + preuve | L10:p11 | IX.C.4 | garder L10 (exemple 13) ; base canonique notée ε_i |
| R409 | Matrice symétrique réelle 2×2 : définie positive si et seulement si tr(A) > 0 et det(A) > 0 | exemple + preuve | L10:p11 | IX.C.4 | garder L10 (exemple 14) |
| R410 | Isométrie vectorielle : endomorphisme qui conserve la norme ; ensemble O(E) ; « automorphisme orthogonal » | définition | L10:p11-12 | IX.D.1 | garder L10 ; le programme préfère « isométrie vectorielle » |
| R411 | Caractérisations d'une isométrie : conservation du produit scalaire ; u inversible et u^(-1) = u* ; matrice orthogonale dans une base orthonormée ; image d'une base orthonormée orthonormée | proposition + preuve | L10:p12,22 | IX.D.1 | garder L10 ; cinq assertions équivalentes, 𝓑 base orthonormée fixée |
| R412 | Le déterminant d'une isométrie vectorielle vaut 1 ou -1 | proposition + preuve | L10:p12 | IX.D.2 | garder L10 |
| R413 | Isométrie directe (positive) ou indirecte (négative) ; ensemble SO(E), rotations de E | définition | L10:p12 | IX.D.2 | garder L10 |
| R414 | u est dans SO(E) si et seulement si sa matrice dans une base orthonormée est dans SO_n(R) | proposition + preuve | L10:p12 | IX.D.2 | garder L10 |
| R415 | A est orthogonale (orthogonale positive) si et seulement si l'endomorphisme canoniquement associé est une isométrie (isométrie directe) | corollaire | L10:p12 | IX.D.2 | garder L10 (« conséquence ») |
| R416 | O(E) et SO(E) sont des sous-groupes de GL(E) : groupe orthogonal et groupe spécial orthogonal de E | proposition + preuve | L10:p12-13,23 | IX.D.2 | garder L10 ; énoncé sans mention ; démonstration HP PT/PTSI (isomorphisme de groupes : théorie des groupes exclue) |
| R417 | u est dans SO(E) si et seulement si l'image d'une base orthonormée directe est une base orthonormée directe | proposition + preuve | L10:p13 | IX.D.2 | garder L10 ; E orienté |
| R418 | Symétrie orthogonale par rapport à F ; réflexion (F hyperplan) ; symétrie d'axe F (F droite) | définition | L10:p13 | IX.D.3 | garder L10 |
| R419 | Une symétrie orthogonale est une isométrie vectorielle | proposition + preuve | L10:p13,23 | IX.D.3 | garder L10 |
| R420 | Réflexion : matrice Diag(1, …, 1, -1) dans une base orthonormée adaptée, déterminant -1, isométrie indirecte | exemple | L10:p13 | IX.D.3 | garder L10 (exemple 15) |
| R421 | Une symétrie qui est une isométrie est une symétrie orthogonale | exemple + preuve | L10:p13 | IX.D.3 | garder L10 (exemple 16) ; démonstration HP PT/PTSI (endomorphisme symétrique) ; réciproque de R419 |
| R422 | Matrices de SO_2(R) : R(θ) ; matrices de O_2(R) hors de SO_2(R) : (cos θ, sin θ ; sin θ, -cos θ) | proposition + preuve | L10:p14,23 | IX.E.1 | garder L10 ; ERREUR L10 p.23 (M puis A) |
| R423 | R(θ)R(θ') = R(θ+θ') ; θ ↦ R(θ) est un morphisme de groupes surjectif de R sur SO_2(R), de noyau 2πZ | proposition + preuve | L10:p14,23 | IX.E.1 | garder L10 ; formule R(θ)R(θ') sans mention ; formulation « morphisme de groupes, noyau » HP PT/PTSI (groupes) |
| R424 | SO_2(R) est commutatif : AB = BA pour A et B dans SO_2(R) | proposition + preuve | L10:p14,23 | IX.E.1 | garder L10 (première partie de la proposition 34) |
| R425 | SO_2(R) est isomorphe au groupe U des complexes de module 1 | proposition + preuve | L10:p14,24 | IX.E.1 | garder L10 (seconde partie de la proposition 34) ; HP PT/PTSI (isomorphisme de groupes) ; 𝕌 à annoncer ; isomorphisme φ renommé Ψ |
| R426 | E plan euclidien orienté : une rotation u a la même matrice R(θ) dans toute base orthonormée directe, θ unique modulo 2π ; rotation d'angle θ | proposition et définition + preuve | L10:p14,24 | IX.E.2 | garder L10 ; matrice de passage P |
| R427 | Dans une base orthonormée indirecte, la matrice de la rotation d'angle θ est R(-θ) | remarque | L10:p14 | IX.E.2 | garder L10 |
| R428 | E plan euclidien orienté : SO(E) est commutatif et isomorphe à U | proposition + preuve | L10:p14 | IX.E.2 | garder L10 ; commutativité sans mention ; « isomorphe à U » HP PT/PTSI (groupes) |
| R429 | La composée des rotations d'angles θ et θ' est la rotation d'angle θ + θ' | remarque + preuve | L10:p14 | IX.E.2 | garder L10 |
| R430 | Une isométrie indirecte du plan est une réflexion | proposition + preuve | L10:p15,24 | IX.E.2 | garder L10 ; avec R426 : classification des isométries du plan |
| R431 | x et y unitaires du plan orienté : il existe une unique rotation envoyant x sur y | proposition + preuve | L10:p15,24 | IX.E.3 | garder L10 |
| R432 | Angle orienté de deux vecteurs non nuls du plan orienté | définition | L10:p15 | IX.E.3 | garder L10 |
| R433 | Relation de Chasles pour les angles orientés, modulo 2π | proposition + preuve | L10:p15,24 | IX.E.3 | garder L10 |
| R434 | L'endomorphisme induit par une isométrie sur un sous-espace stable est une isométrie | proposition + preuve | L10:p15 | IX.F.1 | garder L10 |
| R435 | u isométrie et F stable par u : l'orthogonal de F est stable par u | proposition + preuve | L10:p15,25 | IX.F.1 | garder L10 |
| R436 | Réduction des isométries : base orthonormée où la matrice est diagonale par blocs 1, -1 et R(θ), θ non multiple de π ; forme I_p, -I_q, R(θ_1), … | théorème + preuve | L10:p15-16,25 | IX.F.2 | garder L10 ; nombre de blocs de rotation r renommé ℓ, plan P renommé Π ; preuve par récurrence utilisant R393 ; ERREUR L10 p.25 |
| R437 | Toute matrice orthogonale est orthogonalement semblable à une matrice de cette forme | corollaire | L10:p16 | IX.F.2 | garder L10 (« conséquence ») |
| R438 | Dimension 3 : pour u dans SO(E), base orthonormée où la matrice est Diag(1, R(θ)) par blocs | proposition + preuve | L10:p16,25 | IX.F.3 | garder L10 ; ERREUR L10 p.25 (parenthèse) |
| R439 | Toute matrice de SO_3(R) est orthogonalement semblable à Diag(1, R(θ)) par blocs | corollaire | L10:p16 | IX.F.3 | garder L10 (« conséquence ») |
| R440 | Isométrie directe en dimension 3 : droite Δ fixe point par point et plan Π orthogonal à Δ sur lequel u induit une rotation | corollaire + preuve | L10:p16 | IX.F.3 | garder L10 ; droite D et plan P renommés Δ et Π (D et P sont des matrices) |
| R441 | Rotation d'angle θ en dimension 3 ; θ est déterminé au signe près par tr(u) = 1 + 2 cos θ | définition + remarque | L10:p17 | IX.F.3 | garder L10 |
| R442 | Isométrie indirecte en dimension 3 : -u est directe ; matrice Diag(-1, R(θ+π)) par blocs dans une base orthonormée | remarque + preuve | L10:p17 | IX.F.3 | garder L10 |
