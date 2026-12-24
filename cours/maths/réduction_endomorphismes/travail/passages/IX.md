# Partie IX : lignes du tableau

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

# Passages sources

## L10 p. 1
# Chapitre 4 — Endomorphismes d'un espace euclidien

[FIGURE p.1 : médaillon décoratif (disque gris) portant le numéro de chapitre « 4 », à droite du titre]

Dans ce chapitre, on considère un espace euclidien $E$ dont le produit scalaire sera noté $(\ \mid\ )$. La norme et la distance euclidiennes associées seront respectivement notées $\|\ \|$ et $d$.

## I Adjoint d'un endomorphisme
### 1 Définition

Pour tout vecteur $a$, l'application $x \mapsto (a \mid x)$ est une forme linéaire sur $E$. Le théorème de Riesz permet de montrer réciproquement que toute forme linéaire sur $E$ est de cette forme.

**Théorème 1 (Théorème de représentation de Riesz)**
Soit $\varphi$ une forme linéaire sur $E$.
Il existe un unique vecteur $a \in E$ tel que : $\forall x \in E \quad \varphi(x) = (a \mid x)$.

**Démonstration.** Comme $E$ est un espace euclidien, il possède une base orthonormée $(e_1,\dots,e_n)$. Soit $a \in E$. La forme linéaire $x \mapsto (a \mid x)$ est égale à $\varphi$ si, et seulement si, elle coïncide avec $\varphi$ sur une base. Donc le vecteur $a$ est solution si, et seulement si :
$$\forall i \in [\![1,n]\!] \quad (a \mid e_i) = \varphi(e_i),$$
c'est-à-dire si, et seulement si, $a = \sum_{i=1}^n \varphi(e_i)\, e_i$ puisque la base est orthonormée. On en déduit qu'il existe un unique vecteur solution : $a = \sum_{i=1}^n \varphi(e_i)\, e_i$.

[Marge : Exo 4.1]

## L10 p. 2
Le théorème de Riesz permet de définir l'adjoint d'un endomorphisme de $E$.

**Définition 1**
Soit $u \in \mathcal{L}(E)$. Pour tout $x \in E$, l'application $y \mapsto (x \mid u(y))$ est une forme linéaire sur $E$ donc il existe un unique vecteur, que l'on notera $u^*(x)$, vérifiant :
$$\forall y \in E \quad (x \mid u(y)) = (u^*(x) \mid y).$$
L'application $u^*$ définie de $E$ vers $E$ est appelée **adjoint** de l'endomorphisme $u$.

### 2 Propriétés

**Proposition 2**
Soit $u \in \mathcal{L}(E)$. Alors $u^* \in \mathcal{L}(E)$.
(Démonstration page 175)

**Proposition 3**
- L'application $u \mapsto u^*$ est linéaire sur $\mathcal{L}(E)$.
- Pour tout $(u,v) \in \mathcal{L}(E)^2$, on a :
$$(v \circ u)^* = u^* \circ v^* \quad \text{et} \quad (u^*)^* = u.$$

(Démonstration page 175)

**Remarque** De la propriété précédente découle que $u \mapsto u^*$ est une symétrie de l'espace vectoriel $\mathcal{L}(E)$.

**Proposition 4**
Soit $u \in \mathcal{L}(E)$ et $\mathcal{B}$ une base orthonormée de $E$. Alors $\mathrm{Mat}_{\mathcal{B}}(u^*) = \mathrm{Mat}_{\mathcal{B}}(u)^T$.
(Démonstration page 175)

**Remarque** On munit $\mathbb{R}^n$ de sa structure euclidienne canonique. Soit $A \in \mathcal{M}_n(\mathbb{R})$ dont on note $\varphi_A$ l'endomorphisme canoniquement. Alors $(\varphi_A)^*$ est l'endomorphisme canoniquement associé à $A^T$ car la base canonique de $\mathbb{R}^n$ est une base orthonormée.

**Corollaire 5**
Soit $u \in \mathcal{L}(E)$. Alors on a :
$$\det u^* = \det u, \quad \mathrm{tr}\, u^* = \mathrm{tr}\, u \quad \text{et} \quad \mathrm{rg}\, u^* = \mathrm{rg}\, u.$$

**Démonstration.** C'est une conséquence de la conservation du déterminant, de la trace et du rang par la transposition des matrices carrées. $\square$

[Marge : Exo 4.2]

**Proposition 6**
Soit $u \in \mathcal{L}(E)$. Alors on a :
$$\mathrm{Ker}\, u^* = (\mathrm{Im}\, u)^\perp \quad \text{et} \quad \mathrm{Im}\, u^* = (\mathrm{Ker}\, u)^\perp.$$
(Démonstration page 175)

**Remarque** En remplaçant $u$ par $u^*$ et en utilisant $(u^*)^* = u$, on a aussi :
$$\mathrm{Ker}\, u = (\mathrm{Im}\, u^*)^\perp \quad \text{et} \quad \mathrm{Im}\, u = (\mathrm{Ker}\, u^*)^\perp.$$

[Marge : Exo 4.3]

## L10 p. 3
**Proposition 7**
Soit $u \in \mathcal{L}(E)$ et $F$ un sous-espace vectoriel de $E$ stable par $u$.
Alors $F^\perp$ est stable par $u^*$.

**Démonstration.** Soit $x \in F^\perp$. Pour tout $y \in F$, on a $u(y) \in F$ puis :
$$(u^*(x) \mid y) = (x \mid u(y)) = 0.$$
On en déduit $u^*(x) \in F^\perp$, donc $F^\perp$ est stable par $u^*$. $\square$

## II Matrices orthogonales
### 1 Définition

**Définition 2**
Soit $A \in \mathcal{M}_n(\mathbb{R})$. On dit que $A$ est une **matrice orthogonale** si $A^T A = I_n$.

**Notation** On note $\mathcal{O}_n(\mathbb{R})$ ou $\mathcal{O}(n)$ l'ensemble des matrices orthogonales de $\mathcal{M}_n(\mathbb{R})$.

Soit $A \in \mathcal{M}_n(\mathbb{R})$ dont on note $C_1,\dots,C_n$ les colonnes et $L_1,\dots,L_n$ les lignes (vues comme des vecteurs de $\mathbb{R}^n$).

**Proposition 8**
La matrice $A$ est orthogonale si, et seulement si, l'une des propriétés équivalentes suivantes est vérifiée :
- (i) $A \in \mathcal{GL}_n(\mathbb{R})$ et $A^T = A^{-1}$ ;
- (ii) la famille $(C_1,\dots,C_n)$ est une base orthonormée ;
- (iii) la famille $(L_1,\dots,L_n)$ est une base orthonormée.

(Démonstration page 176)

**Point méthode** Une famille orthonormée de $n$ vecteurs de $\mathbb{R}^n$ étant évidemment une base de $\mathbb{R}^n$, il suffira de vérifier le caractère orthonormé de la famille des colonnes (ou des lignes) d'une matrice carrée pour démontrer que la matrice est orthogonale.

**Ex. 1.** La matrice $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ n'est pas une matrice orthogonale. En effet, sa deuxième colonne n'est pas unitaire.

**Ex. 2.** Pour tout $\theta \in \mathbb{R}$, la matrice $R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ est orthogonale. En effet, les deux colonnes sont évidemment orthogonales et aussi unitaires car :
$$\cos^2\theta + \sin^2\theta = 1.$$

**Ex. 3.** La base canonique de $\mathbb{R}^n$ étant une base orthonormée, toute matrice obtenue en permutant les colonnes et/ou les lignes de la matrice $I_n$ est orthogonale.

**Ex. 4.** Si l'un des coefficients d'une matrice orthogonale vaut $1$ ou $-1$, alors tous les autres coefficients de sa ligne et de sa colonne sont nuls.

[Marge : Exo 4.4]

## L10 p. 4
La propriété suivante exprime que les matrices de $\mathcal{O}_n(\mathbb{R})$ sont les matrices de changement de base orthonormée dans n'importe quel espace euclidien de dimension $n$.

**Proposition 9**
Soit $\mathcal{B}$ une base orthonormée de $E$ et $\mathcal{B}'$ une famille de $n$ vecteurs de $E$. Alors $\mathcal{B}'$ est une base orthonormée si, et seulement si, $\mathrm{Mat}_{\mathcal{B}}(\mathcal{B}') \in \mathcal{O}_n(\mathbb{R})$.
(Démonstration page 176)

**Définition 3**
Deux matrices $A$ et $B$ de $\mathcal{M}_n(\mathbb{R})$ sont dites **orthogonalement semblables** si :
$$\exists P \in \mathcal{O}_n(\mathbb{R}) \quad A = PBP^{-1}.$$

**Remarque** Deux matrices qui représentent un même endomorphisme dans deux bases orthonormées sont orthogonalement semblables, d'après les formules de changement de base et la proposition 9.

**Point méthode** Pour montrer que deux matrices $A$ et $B$ de $\mathcal{M}_n(\mathbb{R})$ sont orthogonalement semblables, on pourra montrer qu'il existe une base orthonormée de $\mathbb{R}^n$ dans laquelle l'endomorphisme canoniquement associé à $A$ a pour matrice $B$.

[Marge : Exo 4.5]

### 2 Le groupe orthogonal

**Remarque** Soit $A \in \mathcal{O}_n(\mathbb{R})$. Alors $A^TA = I_n$ puis, par passage au déterminant et conservation du déterminant par la transposition :
$$1 = \det I_n = \det(A^TA) = \det A^T \det A = (\det A)^2.$$
On en déduit $\det A \in \{1,-1\}$, ce qui justifie la définition qui suit.

**Définition 4**
Une matrice $A \in \mathcal{O}_n(\mathbb{R})$ est dite :
- **positive**, ou **directe**, si $\det A = 1$ ;
- **négative**, ou **indirecte**, si $\det A = -1$.

**Notation** On note $\mathcal{SO}_n(\mathbb{R})$ l'ensemble des matrices orthogonales positives de $\mathcal{M}_n(\mathbb{R})$, également appelées **matrices de rotations**.

**Ex. 5.** Pour tout $\theta \in \mathbb{R}$, la matrice $R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ est orthogonale positive. En effet, les deux colonnes sont évidemment orthogonales et aussi unitaires car :
$$\cos^2\theta + \sin^2\theta = 1.$$
Comme $\det R(\theta) = 1$, on a bien $R(\theta) \in \mathcal{SO}_2(\mathbb{R})$.

**Ex. 6.** La matrice $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ n'est pas une matrice orthogonale (positive). En effet, sa deuxième colonne n'est pas unitaire. En revanche, on a $\det A = 1$.

## L10 p. 5
**Attention** Comme le montre l'exemple 6 de la page précédente, ces conditions sur le déterminant ne sont pas des conditions *suffisantes* d'appartenance à $\mathcal{O}_n(\mathbb{R})$, ou $\mathcal{SO}_n(\mathbb{R})$, pour une matrice quelconque de $\mathcal{M}_n(\mathbb{R})$.

**Proposition 10**
Les ensembles $\mathcal{O}_n(\mathbb{R})$ et $\mathcal{SO}_n(\mathbb{R})$ sont des sous-groupes de $\mathcal{GL}_n(\mathbb{R})$.
(Démonstration page 176)

**Terminologie** Ces groupes sont appelés respectivement **groupe orthogonal d'ordre $n$** et **groupe spécial orthogonal d'ordre $n$**.

### 3 Espaces vectoriels euclidiens orientés
#### Orientation d'un espace vectoriel réel de dimension finie non nulle

Dans cette sous-section, $E$ désigne un espace vectoriel réel de dimension finie non nulle. Si $\mathcal{B}$ et $\mathcal{B}'$ sont deux bases de $E$, le réel $\det_{\mathcal{B}}(\mathcal{B}')$ est non nul.
On définit sur l'ensemble des bases de $E$ la relation suivante :
$$\mathcal{B}\, \mathcal{R}\, \mathcal{B}' \iff \det_{\mathcal{B}}(\mathcal{B}') > 0.$$
Lorsque $\mathcal{B}\, \mathcal{R}\, \mathcal{B}'$, on dit que les bases $\mathcal{B}$ et $\mathcal{B}'$ ont **même orientation**.

**Proposition 11**
La relation $\mathcal{R}$ est une relation d'équivalence sur l'ensemble des bases de $E$. Elle possède deux classes d'équivalences.
(Démonstration page 177)

Choisir une orientation de $E$, c'est choisir une classe d'équivalence et donc un représentant $\mathcal{B}_0$ de cette classe. Fixons une telle base.

**Définition 5**
On dit qu'une base $\mathcal{B}$ de $E$ est :
- **directe** si $\mathcal{B}\, \mathcal{R}\, \mathcal{B}_0$, c'est-à-dire si $\det_{\mathcal{B}_0}(\mathcal{B}) > 0$ ;
- **indirecte** sinon.

**Remarque** En pratique, dans $\mathbb{R}^n$, on choisit toujours la base canonique comme base directe de référence.

#### Bases orthonormées directes

Dans cette sous-section, on suppose que $E$ est un espace euclidien non nul orienté.

**Proposition 12**
Soit $\mathcal{B}$ une base orthonormée de $E$ et $\mathcal{B}'$ une famille de $n$ vecteurs de $E$.
Alors $\mathcal{B}'$ est une base orthonormée de même orientation que $\mathcal{B}$ si, et seulement si, $\mathrm{Mat}_{\mathcal{B}}(\mathcal{B}') \in \mathcal{SO}_n(\mathbb{R})$.

**Démonstration.** L'équivalence souhaitée résulte des deux propriétés suivantes :
- la base $\mathcal{B}'$ est une base orthonormée de $E$ si, et seulement si, $\mathrm{Mat}_{\mathcal{B}}(\mathcal{B}') \in \mathcal{O}_n(\mathbb{R})$ ;
- la base $\mathcal{B}'$ a même orientation que $\mathcal{B}$ si, et seulement si, $\det \mathrm{Mat}_{\mathcal{B}}(\mathcal{B}') > 0$.

On en déduit l'équivalence souhaitée. $\square$

## L10 p. 6
**Remarque** Les matrices orthogonales positives sont donc les matrices de changement de bases orthonormées directes. En particulier, $A \in \mathcal{SO}_n(\mathbb{R})$ si, et seulement si, la famille des colonnes de $A$ est une base orthonormée directe de $\mathbb{R}^n$.

**Corollaire 13**
Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases orthonormées directes de $E$. Alors, on a :
$$\det_{\mathcal{B}} = \det_{\mathcal{B}'}.$$

**Démonstration.** On a $\det \mathrm{Mat}_{\mathcal{B}}(\mathcal{B}') = 1$ donc $\det_{\mathcal{B}} = \det_{\mathcal{B}'}$ d'après la formule de changement de base pour les déterminants. $\square$

**Terminologie** Pour $(u_1,\dots,u_n) \in E^n$, le réel $\det_{\mathcal{B}}(u_1,\dots,u_n)$, indépendant de la base orthonormée directe $\mathcal{B}$ choisie, est appelé **produit mixte** de $(u_1,\dots,u_n)$ et parfois noté $[u_1,\dots,u_n]$.

## III Endomorphismes autoadjoints
### 1 Généralités

**Définition 6**
On dit qu'un endomorphisme $u \in \mathcal{L}(E)$ est **autoadjoint** si $u^* = u$, c'est-à-dire si :
$$\forall (x,y) \in E^2 \quad (x \mid u(y)) = (u(x) \mid y).$$

**Notation** L'ensemble des endomorphismes autoadjoints de $E$ est noté $\mathcal{S}(E)$.

**Terminologie** Un endomorphisme autoadjoint est parfois appelé **endomorphisme symétrique**, ce qui explique la notation $\mathcal{S}(E)$.

**Proposition 14**
L'ensemble $\mathcal{S}(E)$ est un sous-espace vectoriel de $\mathcal{L}(E)$.

**Démonstration.** C'est le noyau de l'application linéaire $u \mapsto u - u^*$. $\square$

**Proposition 15**
Soit $\mathcal{B}$ une base orthonormée de $E$ et $u \in \mathcal{L}(E)$. Alors :
$$u \in \mathcal{S}(E) \iff \mathrm{Mat}_{\mathcal{B}}(u) \in \mathcal{S}_n(\mathbb{R}).$$

**Démonstration.** On a $\mathrm{Mat}_{\mathcal{B}}(u^*) = \mathrm{Mat}_{\mathcal{B}}(u)^T$, car $\mathcal{B}$ est une base orthonormée, donc $u^* = u$ si, et seulement si, $\mathrm{Mat}_{\mathcal{B}}(u)^T = \mathrm{Mat}_{\mathcal{B}}(u)$, soit $\mathrm{Mat}_{\mathcal{B}}(u) \in \mathcal{S}_n(\mathbb{R})$. $\square$

**Remarque** On munit $\mathbb{R}^n$ de sa structure euclidienne canonique, si bien que la base canonique est une base orthonormée. Soit $A \in \mathcal{M}_n(\mathbb{R})$. L'endomorphisme canoniquement associée à la matrice $A$ est autoadjoint si, et seulement si, $A \in \mathcal{S}_n(\mathbb{R})$.

## L10 p. 7
**Attention** L'ensemble $\mathcal{S}(E)$ n'est en général pas stable par composition. En effet, si $(u,v) \in \mathcal{S}(E)^2$, on a :
$$v \circ u \in \mathcal{S}(E) \iff (v \circ u)^* = v \circ u \iff u^* \circ v^* = v \circ u \iff u \circ v = v \circ u.$$
Ainsi, la composée $v \circ u$ est autoadjointe si, et seulement si, $u$ et $v$ commutent, et il est facile de trouver un contre-exemple en dimension supérieure ou égale à $2$.

**Corollaire 16**
L'espace vectoriel $\mathcal{S}(E)$ est de dimension $\dfrac{n(n+1)}{2}$.

**Démonstration.** Soit $\mathcal{B}$ une base orthonormée de $E$.
L'application $\mathcal{L}(E) \longrightarrow \mathcal{M}_n(\mathbb{R})$, $u \longmapsto \mathrm{Mat}_{\mathcal{B}}(u)$ induit un isomorphisme de $\mathcal{S}(E)$ sur $\mathcal{S}_n(\mathbb{R})$ donc :
$$\dim \mathcal{S}(E) = \dim \mathcal{S}_n(\mathbb{R}) = \frac{n(n+1)}{2}. \quad \square$$

**Proposition 17**
Soit $u \in \mathcal{S}(E)$ et $F$ un sous-espace vectoriel de $E$ stable par $u$. Alors l'endomorphisme induit $u_F$ est autoadjoint.

**Démonstration.** La relation $(x \mid u(y)) = (u(x) \mid y)$ pour tout $(x,y) \in E^2$ montre que :
$$\forall (x,y) \in F^2 \quad (x \mid u_F(y)) = (u_F(x) \mid y). \quad \square$$

#### Projecteurs orthogonaux

**Définition 7**
Soit $F$ et $G$ deux sous-espaces vectoriels de $E$. On dit que $F$ et $G$ sont **orthogonaux**, et l'on note $F \perp G$, si :
$$\forall (x,y) \in F \times G \quad (x \mid y) = 0.$$

**Notation** Si $F$ et $G$ sont orthogonaux, la somme $F+G$ est une somme directe que l'on peut noter $F \overset{\perp}{\oplus} G$.

**Proposition 18**
Soit $F$ et $G$ deux sous-espaces vectoriels de $E$. Alors :
- $F \perp G$ si, et seulement si, $G \subset F^\perp$ ;
- si $E = F \oplus G$, on a :
$$F \perp G \iff G = F^\perp.$$

(Démonstration page 177)

**Définition 8**
Soit $p$ un projecteur de $E$. On dit que $p$ est un **projecteur orthogonal** si $\mathrm{Ker}\, p$ et $\mathrm{Im}\, p$ sont orthogonaux.

## L10 p. 8
**Remarque** Si $p$ est un projecteur orthogonal, on a la décomposition :
$$E = \mathrm{Im}\, p \overset{\perp}{\oplus} \mathrm{Ker}\, p \quad \text{donc} \quad \mathrm{Im}\, p = (\mathrm{Ker}\, p)^\perp \quad \text{et} \quad \mathrm{Ker}\, p = (\mathrm{Im}\, p)^\perp.$$

**Proposition 19**
Un projecteur de $E$ est un projecteur orthogonal si, et seulement s'il est autoadjoint.
(Démonstration page 177)

**Remarque** On munit $\mathbb{R}^n$ de sa structure euclidienne canonique. Soit $A \in \mathcal{M}_n(\mathbb{R})$. L'endomorphisme canoniquement associé à $A$ est un projecteur orthogonal de $\mathbb{R}^n$ si, et seulement si, $A^2 = A$ et $A \in \mathcal{S}_n(\mathbb{R})$.

### 2 Réduction des endomorphismes autoadjoints

**Lemme 20**
Soit $u$ un endomorphisme d'un $\mathbb{R}$-espace vectoriel $E$ de dimension finie non nulle.
Alors il existe une droite ou un plan stable par $u$.
(Démonstration page 177)

**Principe de démonstration.** Utiliser un facteur irréductible d'un polynôme annulateur de $u$.

**Proposition 21**
Soit $u \in \mathcal{S}(E)$ et $F$ un sous-espace vectoriel de $E$ stable par $u$. Alors $F^\perp$ est stable par $u$.

**Démonstration.** C'est une conséquence directe de la proposition 7 de la page 160 et du fait que $u^* = u$. $\square$

**Proposition 22**
Les sous-espaces propres d'un endomorphisme autoadjoint sont deux à deux orthogonaux.
(Démonstration page 178)

Dans le théorème suivant et dans le reste du chapitre, $E_\lambda(u)$ désigne le sous-espace propre de l'endomorphisme $u$ associé à la valeur propre $\lambda$.

**Théorème 23 (Théorème spectral)**
Soit $u \in \mathcal{L}(E)$. Les propriétés suivantes sont équivalentes :
- (i) $u$ est autoadjoint ;
- (ii) $E = \overset{\perp}{\bigoplus\limits_{\lambda \in \mathrm{Sp}(u)}} E_\lambda(u)$ ;
- (iii) il existe une base orthonormée de $E$ diagonalisant $u$.

(Démonstration page 178)

## L10 p. 9
**Ex. 7.** Soit $u \in \mathcal{S}(E)$.
Utilisons le théorème spectral pour expliciter les extrema de $x \mapsto (x \mid u(x))$ sur la sphère unité de $E$. Notons $(\lambda_1,\dots,\lambda_n)$ la liste *croissante* des valeurs propres de $u$ comptées avec multiplicité ainsi que $(e_1,\dots,e_n)$ une base *orthonormée* de vecteurs propres associés respectivement à $(\lambda_1,\dots,\lambda_n)$. Pour $x = \sum_{k=1}^n x_k e_k \in E$ un vecteur *unitaire*, on a :
$$\sum_{k=1}^n x_k^2 = 1, \quad (x \mid u(x)) = \sum_{k=1}^n \lambda_k x_k^2 \quad \text{et} \quad \forall k \in [\![1,n]\!] \quad \lambda_1 x_k^2 \leqslant \lambda_k x_k^2 \leqslant \lambda_n x_k^2.$$
Par somme, on obtient $\lambda_1 \leqslant (x \mid u(x)) \leqslant \lambda_n$.
De plus, $(e_1 \mid u(e_1)) = \lambda_1$ et $(e_n \mid u(e_n)) = \lambda_n$ donc :
$$\min_{\|x\|=1} (x \mid u(x)) = \lambda_1 \quad \text{et} \quad \max_{\|x\|=1} (x \mid u(x)) = \lambda_n.$$

[Marge : Exo 4.9]

**Corollaire 24**
Une matrice $A \in \mathcal{M}_n(\mathbb{R})$ est symétrique si, et seulement si, elle est orthogonalement semblable à une matrice diagonale.

**Démonstration.** On applique le théorème spectral à l'endomorphisme de $\mathbb{R}^n$ canoniquement associé à la matrice $A$. $\square$

**Remarque** Le corollaire 24 fournit une condition suffisante extrêmement simple de diagonalisabilité d'une matrice réelle : il suffit qu'elle soit symétrique.

**Attention** On aura garde de croire que ce résultat reste vrai pour les matrices complexes : la matrice complexe symétrique $\begin{pmatrix} i & 1 \\ 1 & -i \end{pmatrix}$ est nilpotente, non nulle, donc n'est pas diagonalisable.

**Ex. 8.** Soit $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix} \in \mathcal{S}_3(\mathbb{R})$.
- On a $\mathrm{rg}\, A = 1$ donc $0$ est valeur propre de multiplicité $2$ puisque $A$ est symétrique réelle donc diagonalisable. Le noyau de $A$ est le plan d'équation $x+y+z=0$ dont $(e_1,e_2)$ est une base orthonormée, avec :
$$e_1 = \frac{1}{\sqrt 2}\begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix} \quad \text{et} \quad e_2 = \frac{1}{\sqrt 6}\begin{pmatrix} 1 \\ 1 \\ -2 \end{pmatrix}.$$
- Par ailleurs, $\mathrm{tr}\, A = 3$ donc $3$ est la dernière valeur propre et $e_3 = \dfrac{1}{\sqrt 3}\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$ est un vecteur propre unitaire associé.
- On pose $P \in \mathcal{O}_3(\mathbb{R})$ la matrice dont les colonnes sont $(e_1,e_2,e_3)$ et, par les formules de changements de bases, on a :
$$A = PDP^{-1} \quad \text{avec} \quad D = \mathrm{Diag}(0,0,3) \quad \text{et} \quad P^{-1} = P^T.$$

[Marge : Exo 4.10, Exo 4.11]

## L10 p. 10
### 3 Endomorphismes autoadjoints (définis) positifs

**Définition 9**
Soit $u \in \mathcal{S}(E)$.
- On dit que $u$ est autoadjoint **positif** si :
$$\forall x \in E \quad (x \mid u(x)) \geqslant 0.$$
- On dit que $u$ est autoadjoint **défini positif** si :
$$\forall x \in E \setminus \{0\} \quad (x \mid u(x)) > 0.$$

**Notation** L'ensemble des endomorphismes autoadjoints positifs (respectivement définis positifs) de $E$ est noté $\mathcal{S}^+(E)$ (respectivement $\mathcal{S}^{++}(E)$).

**Remarque** Si $u \in \mathcal{S}^{++}(E)$, alors l'application :
$$(x,y) \mapsto (x \mid u(y))$$
est un produit scalaire sur $E$.

**Ex. 9.** Soit $u \in \mathcal{L}(E)$. Alors $u^* \circ u \in \mathcal{S}^+(E)$.
En effet, on a $(u^* \circ u)^* = u^* \circ (u^*)^* = u^* \circ u$ donc $u^* \circ u \in \mathcal{S}(E)$.
Par ailleurs, pour tout $x \in E$, on a :
$$(x \mid u^*(u(x))) = (u(x) \mid u(x)) = \|u(x)\|^2 \geqslant 0.$$

**Ex. 10.** L'exemple précédent et le fait qu'un endomorphisme de $E$ est bijectif si, et seulement si, son noyau est nul montre que $u^* \circ u \in \mathcal{S}^{++}(E)$ si, et seulement si, $u \in \mathcal{GL}(E)$.

La propriété suivante fournit une caractérisation des endomorphismes autoadjoints (définis) positifs à l'aide de leur spectre.

**Proposition 25**
Soit $u \in \mathcal{S}(E)$. On a les équivalences suivantes :
$$u \in \mathcal{S}^+(E) \iff \mathrm{Sp}(u) \subset \mathbb{R}_+ \quad \text{et} \quad u \in \mathcal{S}^{++}(E) \iff \mathrm{Sp}(u) \subset \mathbb{R}_+^*.$$
(Démonstration page 178)

**Principe de démonstration.** Calculer $(x \mid u(x))$ en décomposant $x$ sur une base orthonormée de vecteurs propres de $u$.

On munit $\mathbb{R}^n$ de sa structure euclidienne canonique. En appliquant les définitions et caractérisations qui précèdent à l'endomorphisme de $\mathbb{R}^n$ canoniquement associé à une matrice, on obtient les définitions suivantes.

## L10 p. 11
**Définition 10**
Soit $A \in \mathcal{S}_n(\mathbb{R})$. On dit que $A$ est une matrice :
- **symétrique positive** si :
$$\forall x \in \mathbb{R}^n \quad (x \mid Ax) \geqslant 0 \quad \text{ou encore} \quad \mathrm{Sp}(A) \subset \mathbb{R}_+ ;$$
- **symétrique définie positive** si :
$$\forall x \in \mathbb{R}^n \setminus \{0\} \quad (x \mid Ax) > 0 \quad \text{ou encore} \quad \mathrm{Sp}(A) \subset \mathbb{R}_+^*.$$

**Notation** On note $\mathcal{S}_n^+(\mathbb{R})$ et $\mathcal{S}_n^{++}(\mathbb{R})$ l'ensemble des matrices respectivement symétriques positives et symétriques définies positives.

**Ex. 11.** La matrice nulle est une matrice symétrique positive.

**Ex. 12.** Par caractérisation par le spectre, si une matrice symétrique est définie positive, elle a une trace et un déterminant strictement positifs. La réciproque est fausse lorsque $n \geqslant 3$ comme le montre l'exemple de la matrice $\mathrm{Diag}(-1,-1,3,\dots,3)$.

**Ex. 13.** Soit $A \in \mathcal{M}_n(\mathbb{R})$. En notant $(e_1,\dots,e_n)$ la base canonique de $\mathbb{R}^n$, on a :
$$\forall i \in [\![1,n]\!] \quad a_{i,i} = (e_i \mid Ae_i).$$
Une matrice symétrique (définie) positive a donc tous ses coefficients diagonaux (strictement) positifs.

**Ex. 14.** Soit $A \in \mathcal{S}_2(\mathbb{R})$. Montrons que :
$$A \in \mathcal{S}_2^{++}(\mathbb{R}) \iff \mathrm{tr}\, A > 0 \quad \text{et} \quad \det A > 0.$$
La matrice $A$ est symétrique réelle donc diagonalisable. Notons $\lambda_1$ et $\lambda_2$ les deux racines réelles éventuellement confondues du polynôme caractéristique de $A$. On a alors :
$$\mathrm{tr}\, A = \lambda_1 + \lambda_2 \quad \text{et} \quad \det A = \lambda_1\lambda_2.$$
- Supposons $A \in \mathcal{S}_2^{++}(\mathbb{R})$. Alors, $\mathrm{Sp}\, A \subset \mathbb{R}_+^*$ donc :
$$\mathrm{tr}\, A > 0 \quad \text{et} \quad \det A > 0.$$
- Supposons $\mathrm{tr}\, A > 0$ et $\det A > 0$. Alors :
$$\lambda_1 + \lambda_2 > 0 \quad \text{et} \quad \lambda_1\lambda_2 > 0.$$
La deuxième relation montre que $\lambda_1$ et $\lambda_2$ sont de même signe strict. La première relation montre alors que $\lambda_1$ et $\lambda_2$ sont strictement positifs. Donc $A \in \mathcal{S}_2^{++}(\mathbb{R})$.

[Marge : Exo 4.12, Exo 4.13, Exo 4.14]

## IV Isométries vectorielles
### 1 Généralités

**Définition 11**
Soit $u \in \mathcal{L}(E)$. On dit que $u$ est une **isométrie vectorielle** si :
$$\forall x \in E \quad \|u(x)\| = \|x\|.$$

[Marge : Exo 4.19]

**Notation** On note $\mathcal{O}(E)$ l'ensemble des isométries vectorielles de $E$.

## L10 p. 12
**Proposition 26**
Soit $u \in \mathcal{L}(E)$. Soit $\mathcal{B}$ une base orthonormée de $E$. Les propriétés suivantes sont équivalentes :
- (i) $u \in \mathcal{O}(E)$ ;
- (ii) $\forall (x,y) \in E^2 \quad (u(x) \mid u(y)) = (x \mid y)$ ;
- (iii) $u \in \mathcal{GL}(E)$ et $u^{-1} = u^*$ ;
- (iv) $\mathrm{Mat}_{\mathcal{B}}(u) \in \mathcal{O}_n(\mathbb{R})$ ;
- (v) La famille $u(\mathcal{B})$ est une base orthonormée de $E$.

(Démonstration page 179)

**Terminologie** Une isométrie étant un élément de $\mathcal{GL}(E)$, on parle parfois d'**automorphisme orthogonal** pour désigner un tel élément, ce qui explique la notation $\mathcal{O}(E)$.

**Proposition 27**
Soit $u \in \mathcal{O}(E)$. Alors, $\det u \in \{-1,1\}$.

**Démonstration.** C'est une conséquence directe du point (iv) de la proposition 26 et de la remarque de la page 161. $\square$

**Définition 12**
Une isométrie vectorielle $u \in \mathcal{O}(E)$ est dite :
- **positive** ou **directe** si $u$ est de déterminant $1$ ;
- **négative** ou **indirecte** si $u$ est de déterminant $-1$.

**Notation** On note $\mathcal{SO}(E)$ l'ensemble des isométries positives de $E$, aussi appelées **rotations** de $E$.

**Proposition 28**
Soit $u \in \mathcal{L}(E)$ et $\mathcal{B}$ une base orthonormée de $E$. Alors on a :
$$u \in \mathcal{SO}(E) \iff \mathrm{Mat}_{\mathcal{B}}(u) \in \mathcal{SO}_n(\mathbb{R}).$$

**Démonstration.** Puisque $\mathcal{B}$ est une base orthonormée, on a les équivalences suivantes :
$$u \in \mathcal{SO}(E) \iff \begin{cases} u \in \mathcal{O}(E) \\ \det u = 1 \end{cases} \iff \begin{cases} \mathrm{Mat}_{\mathcal{B}}(u) \in \mathcal{O}_n(\mathbb{R}) \\ \det \mathrm{Mat}_{\mathcal{B}}(u) = 1 \end{cases} \iff \mathrm{Mat}_{\mathcal{B}}(u) \in \mathcal{SO}_n(\mathbb{R}). \quad \square$$

**Conséquence** On munit $\mathbb{R}^n$ de sa structure euclidienne canonique.
Soit $A \in \mathcal{M}_n(\mathbb{R})$. La matrice $A$ est orthogonale (respectivement orthogonale positive) si, et seulement si, l'endomorphisme canoniquement associé à $A$ est une isométrie (respectivement isométrie directe).

**Proposition 29**
Les ensembles $\mathcal{O}(E)$ et $\mathcal{SO}(E)$ sont des sous-groupes de $\mathcal{GL}(E)$.
(Démonstration page 180)

## L10 p. 13
**Terminologie** Les groupes $\mathcal{O}(E)$ et $\mathcal{SO}(E)$ sont appelés respectivement **groupe orthogonal de $E$** et **groupe spécial orthogonal de $E$**.

Dans la propriété suivante, on suppose que $E$ est orienté par le choix d'une base directe de référence.

**Proposition 30**
Soit $u \in \mathcal{L}(E)$ et $\mathcal{B}$ une base orthonormée directe de $E$. Alors $u \in \mathcal{SO}(E)$ si, et seulement si, l'image de $\mathcal{B}$ par $u$ est une base orthonormée directe de $E$.

**Démonstration.**
- Supposons $u \in \mathcal{SO}(E)$. Comme $u$ est une isométrie vectorielle, $u$ envoie la base orthonormée $\mathcal{B}$ sur une base orthonormée. Par ailleurs, $\det u > 0$ donc l'endomorphisme $u$ conserve l'orientation des bases. Ainsi, l'image de $\mathcal{B}$ par $u$ est une base orthonormée directe de $E$.
- Supposons que $u$ envoie la base orthonormée directe $\mathcal{B}$ sur une base orthonormée directe $\mathcal{B}'$. Comme $u$ envoie une base orthonormée sur une base orthonormée, on a $u \in \mathcal{O}(E)$. Par ailleurs, $\det u = \det \mathrm{Mat}_{\mathcal{B}}(\mathcal{B}') > 0$ donc $\det u = 1$, ce qui conclut. $\square$

#### Symétries orthogonales

**Définition 13**
Soit $F$ un sous-espace vectoriel de $E$. On appelle **symétrie orthogonale** par rapport à $F$ la symétrie par rapport à $F$ parallèlement à $F^\perp$.

**Terminologie**
- Une symétrie orthogonale par rapport à un hyperplan est appelée **réflexion**.
- Lorsque $F$ est une droite, la symétrie orthogonale par rapport à $F$ est appelée **symétrie d'axe $F$**.

**Proposition 31**
Soit $s \in \mathcal{L}(E)$ une symétrie orthogonale. Alors $s \in \mathcal{O}(E)$.
(Démonstration page 180)

**Ex. 15.** Soit $s \in \mathcal{L}(E)$ une réflexion par rapport à un hyperplan $H$. En considérant une base orthonormée $\mathcal{B}$ adaptée à la décomposition $E = H \overset{\perp}{\oplus} H^\perp$, on a :
$$\mathrm{Mat}_{\mathcal{B}}(s) = \begin{pmatrix} 1 & & & (0) \\ & \ddots & & \\ & & 1 & \\ (0) & & & -1 \end{pmatrix} \quad \text{donc} \quad \det s = -1.$$
Par ailleurs, $s$ est une isométrie vectorielle puisque c'est une symétrie orthogonale.
Une réflexion est donc une isométrie indirecte.

**Ex. 16.** Soit $s$ une symétrie de $E$ vérifiant $s \in \mathcal{O}(E)$. Alors on a :
$$s^2 = \mathrm{Id}_E \quad \text{et} \quad s^* \circ s = \mathrm{Id}_E \quad \text{donc} \quad s = s^*.$$
Comme $s$ est un endomorphisme autoadjoint, les sous-espaces propres $\mathrm{Ker}(s - \mathrm{Id}_E)$ et $\mathrm{Ker}(s + \mathrm{Id}_E)$ sont orthogonaux, donc $s$ est une symétrie orthogonale.

## L10 p. 14
### 2 Isométries en dimension 2

**Proposition 32**
Soit $A \in \mathcal{M}_2(\mathbb{R})$.
- $A \in \mathcal{SO}_2(\mathbb{R}) \iff \exists \theta \in \mathbb{R} \quad A = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}.$
- $A \in \mathcal{O}_2(\mathbb{R}) \setminus \mathcal{SO}_2(\mathbb{R}) \iff \exists \theta \in \mathbb{R} \quad A = \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}.$

(Démonstration page 180)

**Proposition 33**
L'application suivante :
$$R : (\mathbb{R},+) \longrightarrow (\mathcal{SO}_2(\mathbb{R}),\times), \quad \theta \longmapsto \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$$
est un morphisme de groupes surjectif de noyau $2\pi\mathbb{Z}$.
(Démonstration page 180)

**Proposition 34**
Le groupe $\mathcal{SO}_2(\mathbb{R})$ est commutatif et isomorphe à $\mathbb{U}$.
(Démonstration page 180)

Dans le reste de cette section, $E$ désigne un plan euclidien orienté, c'est-à-dire un espace euclidien de dimension $2$ que l'on oriente par le choix d'une base directe de référence.

**Proposition 35**
Soit $u \in \mathcal{SO}(E)$. Il existe $\theta \in \mathbb{R}$, unique modulo $2\pi$, tel que, pour toute base orthonormée directe $\mathcal{B}$, on ait :
$$\mathrm{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}.$$
(Démonstration page 181)

**Terminologie** Un tel élément de $\mathcal{SO}(E)$ est appelé **rotation d'angle $\theta$**.

**Remarque** Si $\mathcal{B} = (e_1,e_2)$ est une base orthonormée indirecte de $E$ et $u$ une rotation d'angle $\theta$, alors $\mathcal{B}' = (-e_1,e_2)$ est une base orthonormée directe de $E$, donc on a $\mathrm{Mat}_{\mathcal{B}'}(u) = R(\theta)$ puis $\mathrm{Mat}_{\mathcal{B}}(u) = R(-\theta)$ par vérification immédiate.

**Proposition 36**
Le groupe $\mathcal{SO}(E)$ est commutatif et isomorphe à $\mathbb{U}$.

**Démonstration.** C'est une conséquence directe de la proposition 34. $\square$

**Remarque** Soit $(u,v) \in \mathcal{SO}(E)^2$ deux rotations d'angles respectifs $\theta$ et $\theta'$. Si $\mathcal{B}$ est une base orthonormée directe de $E$, on a :
$$\mathrm{Mat}_{\mathcal{B}}(u \circ v) = \mathrm{Mat}_{\mathcal{B}}(u)\,\mathrm{Mat}_{\mathcal{B}}(v) = R(\theta)R(\theta') = R(\theta+\theta'),$$
donc $u \circ v$ est la rotation d'angle $\theta + \theta'$.

## L10 p. 15
**Proposition 37**
Soit $u \in \mathcal{O}(E) \setminus \mathcal{SO}(E)$. Alors $u$ est une réflexion de $E$.
(Démonstration page 181)

#### Angles orientés de vecteurs dans $E$

**Proposition 38**
Soit $x$ et $y$ deux vecteurs unitaires de $E$. Il existe une unique rotation $u \in \mathcal{SO}(E)$ telle que $u(x) = y$.
(Démonstration page 181)

**Définition 14**
Soit $x$ et $y$ deux vecteurs non nuls du plan $E$.
- Il existe une unique rotation $u$ telle que $u\left(\frac{x}{\|x\|}\right) = \frac{y}{\|y\|}$.
- L'angle de cette rotation est appelé **angle orienté des vecteurs $x$ et $y$**.

**Notation** L'angle orienté des vecteurs non nuls $x$ et $y$ est noté $(x,y)$.

**Proposition 39 (Relation de Chasles)**
Soit $(x,y,z) \in E^3$ trois vecteurs non nuls. Alors on a :
$$(x,z) = (x,y) + (y,z) \ [2\pi].$$
(Démonstration page 181)

### 3 Réduction des isométries vectorielles

**Proposition 40**
L'endomorphisme induit sur un sous-espace vectoriel stable par une isométrie vectorielle est aussi une isométrie vectorielle.

**Démonstration.** La propriété de conservation de la norme reste vraie par restriction à un sous-espace stable. $\square$

**Proposition 41**
Soit $u$ une isométrie vectorielle et $F$ un sous-espace vectoriel de $E$.
Si $F$ est stable par $u$, alors $F^\perp$ est aussi stable par $u$.
(Démonstration page 182)

**Principe de démonstration.** Montrer que $F^\perp$ est stable par $u^{-1}$ puis utiliser les dimensions.

**Théorème 42**
Soit $u$ une isométrie vectorielle. Il existe une base orthonormée $\mathcal{B}$ de $E$ dans laquelle la matrice de $u$ est égale à une matrice diagonale par blocs avec des blocs diagonaux :
- de taille $1$ de la forme $(\gamma)$ avec $\gamma \in \{-1,1\}$ ;
- de taille $2$ et de la forme :
$$R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} \quad \text{avec } \theta \in \mathbb{R} \setminus \pi\mathbb{Z}.$$

(Démonstration page 182)

## L10 p. 16
Autrement dit, la matrice d'une isométrie dans une telle base orthonormée peut se mettre sous la forme :
$$\begin{pmatrix} I_p & & & & \\ & -I_q & & (0) & \\ & & R(\theta_1) & & \\ & (0) & & \ddots & \\ & & & & R(\theta_r) \end{pmatrix} \quad \text{avec} \quad (\theta_1,\dots,\theta_r) \in (\mathbb{R} \setminus \pi\mathbb{Z})^r.$$

[Marge : Exo 4.20]

**Conséquence** On munit $\mathbb{R}^n$ de sa structure euclidienne canonique. Toute matrice orthogonale est orthogonalement semblable à une matrice de la forme précédente.

#### Rotations en dimension 3

Dans le reste de cette section, $E$ désigne un espace euclidien de dimension $3$ que l'on oriente par le choix d'une base directe de référence.

**Proposition 43**
Si $u \in \mathcal{SO}(E)$, alors il existe une base orthonormée $\mathcal{B}$ de $E$ telle que :
$$\mathrm{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta \end{pmatrix} \quad \text{avec} \quad \theta \in \mathbb{R}.$$
(Démonstration page 182)

**Conséquence** On munit $\mathbb{R}^3$ de sa structure euclidienne canonique.
Soit $A \in \mathcal{SO}_3(\mathbb{R})$. Alors $A$ est orthogonalement semblable à une matrice de la forme :
$$\begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta \end{pmatrix} \quad \text{avec} \quad \theta \in \mathbb{R}.$$

**Corollaire 44**
Si $u$ est une isométrie vectorielle directe de $E$, il existe une droite $D$ et un plan $P$ orthogonal à $D$ tel que $u_{|D} = \mathrm{Id}_D$ et tel que $u_{|P}$ soit une rotation.

[Marge : Exo 4.21]

**Démonstration.** D'après la proposition 43, il existe une base orthonormée $\mathcal{B} = (e_1,e_2,e_3)$ telle que :
$$\mathrm{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta \\ 0 & \sin\theta & \cos\theta \end{pmatrix} \quad \text{avec} \quad \theta \in \mathbb{R}.$$
On définit la droite $D$ et le plan $P$ par :
$$D = \mathrm{Vect}(e_1) \quad \text{et} \quad P = \mathrm{Vect}(e_2,e_3).$$
Par construction, $D$ et $P$ sont orthogonaux, $u_D = \mathrm{Id}_D$ et $u_P$ est une rotation du plan $P$ car sa matrice dans la base orthonormée $(e_2,e_3)$ est la matrice de rotation $R(\theta)$. $\square$

## L10 p. 17
**Remarques**
- On dit qu'une telle isométrie vectorielle directe de $E$ est une **rotation** d'angle $\theta$.
  L'angle $\theta$ de la rotation peut être déterminé, au signe près, par $\mathrm{tr}(u) = 1 + 2\cos\theta$.
- Si $u \in \mathcal{O}(E) \setminus \mathcal{SO}(E)$ est une isométrie indirecte, alors $-u \in \mathcal{SO}(E)$.
  En effet, $u$ conserve la norme donc $-u$ également et donc $-u \in \mathcal{O}(E)$.
  Par ailleurs, $\det(-u) = (-1)^3 \det u = 1$.
  D'après la proposition 43 de la page précédente, il existe une base orthonormée $\mathcal{B}$ telle que :
$$\mathrm{Mat}_{\mathcal{B}}(-u) = \begin{pmatrix} 1 & 0 \\ 0 & R(\theta) \end{pmatrix} \quad \text{donc} \quad \mathrm{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} -1 & 0 \\ 0 & R(\theta+\pi) \end{pmatrix}.$$

[Marge : Exo 4.22]

## L10 p. 18
## Démonstrations

**Proposition 2** Soit $(x,y) \in E^2$ et $\lambda \in \mathbb{R}$. On a, $\forall e \in E$ :
$$\begin{aligned} (x+\lambda y \mid u(e)) &= (x \mid u(e)) + \lambda (y \mid u(e)) && \text{(bilinéarité du produit scalaire)} \\ &= (u^*(x) \mid e) + \lambda (u^*(y) \mid e) && \text{(définition de l'adjoint)} \\ &= (u^*(x) + \lambda u^*(y) \mid e). && \text{(bilinéarité du produit scalaire)} \end{aligned}$$
On en déduit $u^*(x+\lambda y) = u^*(x) + \lambda u^*(y)$ par définition de l'adjoint.

**Proposition 3** Fixons $(u,v) \in \mathcal{L}(E)^2$ et $\lambda \in \mathbb{R}$.
- Soit $x \in E$. On a, $\forall y \in E$ :
$$\begin{aligned} (x \mid (u+\lambda v)(y)) &= (x \mid u(y)) + \lambda (x \mid v(y)) && \text{(bilinéarité du produit scalaire)} \\ &= (u^*(x) \mid y) + \lambda (v^*(x) \mid y) && \text{(définition de l'adjoint)} \\ &= ((u^*+\lambda v^*)(x) \mid y). && \text{(bilinéarité du produit scalaire)} \end{aligned}$$
On en déduit $(u+\lambda v)^*(x) = (u^*+\lambda v^*)(x)$ par définition de l'adjoint, donc $(u+\lambda v)^* = u^* + \lambda v^*$.
- Soit $x \in E$. On a :
$$\forall y \in E \quad (u^*(v^*(x)) \mid y) = (v^*(x) \mid u(y)) = (x \mid v(u(y))),$$
ce qui montre que $(v \circ u)^*(x) = u^*(v^*(x))$ pour tout $x \in E$ donc $(v \circ u)^* = u^* \circ v^*$.
On a aussi :
$$\forall y \in E \quad (u(x) \mid y) = (x \mid u^*(y)),$$
ce qui montre que $u(x) = (u^*)^*(x)$ pour tout $x \in E$ donc $(u^*)^* = u$.

**Proposition 4** Notons $\mathcal{B} = (e_1,\dots,e_n)$, $A = \mathrm{Mat}_{\mathcal{B}}(u)$ et $B = \mathrm{Mat}_{\mathcal{B}}(u^*)$.
Par expression des coordonnées dans une base orthonormée et définition de l'adjoint, on a :
$$b_{i,j} = (u^*(e_j) \mid e_i) = (e_j \mid u(e_i)) = a_{j,i}.$$
On en déduit $B = A^T$.

**Proposition 6**
- Soit $x \in E$. On a les équivalences suivantes :
$$\begin{aligned} x \in \mathrm{Ker}\, u^* &\iff u^*(x) = 0 \\ &\iff \forall y \in E \quad (u^*(x) \mid y) = 0 \\ &\iff \forall y \in E \quad (x \mid u(y)) = 0 \\ &\iff \forall z \in \mathrm{Im}\, u \quad (x \mid z) = 0 \\ &\iff x \in (\mathrm{Im}\, u)^\perp. \end{aligned}$$
- En passant à l'orthogonal dans l'égalité $\mathrm{Ker}\, u^* = (\mathrm{Im}\, u)^\perp$, on obtient $\mathrm{Im}\, u = (\mathrm{Ker}\, u^*)^\perp$. Vu que $u^* \in \mathcal{L}(E)$, on peut remplacer $u$ par $u^*$ dans cette égalité. En observant que $(u^*)^* = u$, il vient $\mathrm{Im}\, u^* = (\mathrm{Ker}\, u)^\perp$.

## L10 p. 19
**Proposition 8**
- Par caractérisation de l'inversibilité d'une matrice carrée, on a directement :
$$A^TA = I_n \iff A \in \mathcal{GL}_n(\mathbb{R}) \quad \text{et} \quad A^T = A^{-1}.$$
- Les équivalences suivantes :
$$\begin{aligned} A \in \mathcal{O}_n(\mathbb{R}) &\iff \forall (i,j) \in [\![1,n]\!]^2 \quad (A^TA)_{i,j} = \delta_{i,j} \\ &\iff \forall (i,j) \in [\![1,n]\!]^2 \quad \sum_{k=1}^n a_{k,i}a_{k,j} = \delta_{i,j} \\ &\iff \forall (i,j) \in [\![1,n]\!]^2 \quad (C_i \mid C_j) = \delta_{i,j} \end{aligned}$$
montrent que $A$ est une matrice orthogonale si, et seulement si, la famille $(C_1,\dots,C_n)$ est une base orthonormée.
- Enfin, $(L_1,\dots,L_n)$ étant la famille des colonnes de $A^T$, d'après le point précédent, c'est une base orthonormée si, et seulement si, $A^T \in \mathcal{O}_n(\mathbb{R})$, c'est-à-dire si, et seulement si, $AA^T = I_n$. Par caractérisation de l'inversibilité, on retrouve la propriété (i) qui caractérise que $A \in \mathcal{O}_n(\mathbb{R})$.

**Proposition 9** Posons $A = \mathrm{Mat}_{\mathcal{B}}(\mathcal{B}')$ ainsi que $\mathcal{B} = (e_1,\dots,e_n)$ et $\mathcal{B}' = (e_1',\dots,e_n')$. En utilisant l'expression du produit scalaire en fonction des coordonnées dans la base orthonormée $\mathcal{B}$ et en notant $(C_1,\dots,C_n)$ les colonnes de $A$, on obtient que $\mathcal{B}'$ est une base orthonormée de $E$ si, et seulement si :
$$\forall (i,j) \in [\![1,n]\!]^2 \quad \sum_{k=1}^n a_{k,i}a_{k,j} = \delta_{i,j} \quad \text{c'est-à-dire} \quad C_i{}^T C_j = \delta_{i,j}.$$
Cette dernière propriété traduit le fait que $(C_1,\dots,C_n)$ est une famille orthonormée de $\mathbb{R}^n$, ou encore que $A \in \mathcal{O}_n(\mathbb{R})$.

**Proposition 10** Montrons que $\mathcal{O}_n(\mathbb{R})$ et $\mathcal{SO}_n(\mathbb{R})$ sont des sous-groupes de $\mathcal{GL}_n(\mathbb{R})$.
- On a déjà les inclusions $\mathcal{SO}_n(\mathbb{R}) \subset \mathcal{O}_n(\mathbb{R}) \subset \mathcal{GL}_n(\mathbb{R})$.
- Ensuite, $I_n \in \mathcal{O}_n(\mathbb{R})$ puisque $I_n^T I_n = I_n^2 = I_n$ et $I_n \in \mathcal{SO}_n(\mathbb{R})$ car $\det I_n = 1$.
- Soit $(A,B) \in \mathcal{O}_n(\mathbb{R})^2$.
  - Par propriété de la transposition, on a :
$$\begin{aligned} (A^{-1}B)^T A^{-1}B &= B^T (A^{-1})^T A^{-1} B \\ &= B^{-1}AA^{-1}B = I_n, \qquad (A^T = A^{-1} \text{ et } B^T = B^{-1}) \end{aligned}$$
  donc $A^{-1}B \in \mathcal{O}_n(\mathbb{R})$.
  - Si de plus, $A$ et $B$ sont dans $\mathcal{SO}_n(\mathbb{R})$, on a aussi :
$$\det(A^{-1}B) = (\det A)^{-1}\det B = 1$$
  puisque $\det A = 1$ et $\det B = 1$. Donc $A^{-1}B \in \mathcal{SO}_n(\mathbb{R})$.

**Remarque** L'application $\det$ permet de définir un morphisme de groupes de $(\mathcal{O}_n(\mathbb{R}),\times)$ sur $(\mathbb{R}^*,\times)$ et $\mathcal{SO}_n(\mathbb{R})$ est le noyau de ce morphisme.

## L10 p. 20
**Proposition 11** La relation $\mathcal{R}$ est :
- **réflexive** car pour toute base $\mathcal{B}$, on a $\det_{\mathcal{B}}(\mathcal{B}) = 1$, donc $\mathcal{B}\,\mathcal{R}\,\mathcal{B}$ ;
- **symétrique** car pour toutes bases $\mathcal{B}$ et $\mathcal{B}'$, les réels $\det_{\mathcal{B}}(\mathcal{B}')$ et $\det_{\mathcal{B}'}(\mathcal{B})$ sont non nuls et inverses l'un de l'autre, donc de même signe strict ;
- **transitive** car pour toutes bases $\mathcal{B}$, $\mathcal{B}'$ et $\mathcal{B}''$, on a :
$$\det_{\mathcal{B}}(\mathcal{B}'') = \det_{\mathcal{B}}(\mathcal{B}')\det_{\mathcal{B}'}(\mathcal{B}'')$$
donc $\det_{\mathcal{B}}(\mathcal{B}'')$ est un réel strictement positif dès que $\mathcal{B}\,\mathcal{R}\,\mathcal{B}'$ et $\mathcal{B}'\,\mathcal{R}\,\mathcal{B}''$.

Choisissons une base $\mathcal{B}_0 = (e_1,\dots,e_n)$ et posons $\mathcal{B}_0' = (-e_1,e_2,\dots,e_n)$. Si $\mathcal{B}$ est une base de $E$, alors deux alternatives sont possibles :
- $\det_{\mathcal{B}_0}(\mathcal{B}) > 0$ donc $\mathcal{B}\,\mathcal{R}\,\mathcal{B}_0$ ;
- ou $\det_{\mathcal{B}_0}(\mathcal{B}) < 0$ et dans ce cas, on a :
$$\det_{\mathcal{B}_0'}(\mathcal{B}) = \det_{\mathcal{B}_0'}(\mathcal{B}_0)\det_{\mathcal{B}_0}(\mathcal{B}) = -\det_{\mathcal{B}_0}(\mathcal{B}) > 0 \quad \text{donc} \quad \mathcal{B}\,\mathcal{R}\,\mathcal{B}_0'.$$

Les bases $\mathcal{B}_0$ et $\mathcal{B}_0'$ ne sont pas en relation car $\det_{\mathcal{B}_0}(\mathcal{B}_0') = -1 < 0$ donc la relation $\mathcal{R}$ possède exactement deux classes d'équivalences.

**Proposition 18**
- Le premier point est une conséquence directe des définitions.
- Supposons $E = F \oplus G$.
  - **Sens direct** Supposons $F \perp G$. Déjà, on a $G \subset F^\perp$. Ensuite, si $x \in F^\perp$, on peut noter $x = a+b$ sa décomposition sur la somme directe $F \oplus G$. Comme $b \in G \subset F^\perp$, on a $x - b \in F^\perp$ donc $(a \mid a) = (x-b \mid a) = 0$ puis $a = 0$ et enfin, $x = b \in G$.
  - **Sens réciproque** C'est une conséquence immédiate du premier point.

**Proposition 19** Soit $p$ un projecteur de $E$.
- Supposons que $p$ soit un projecteur orthogonal. Soit $(x,y) \in E^2$. On a :
$$(p(x) \mid y) = (p(x) \mid p(y) + y - p(y)) = (p(x) \mid p(y))$$
puisque $p(x)$ appartient à $\mathrm{Im}\, p$ et $y - p(y)$ à $\mathrm{Ker}\, p = (\mathrm{Im}\, p)^\perp$.
Le résultat étant symétrique en $(x,y)$, on en déduit :
$$(p(x) \mid y) = (p(y) \mid x) = (x \mid p(y)),$$
ce qui montre que $p$ est autoadjoint.
- Si $p$ est un projecteur autoadjoint, alors pour tout $(x,y) \in \mathrm{Ker}\, p \times \mathrm{Im}\, p$, on a :
$$(x \mid y) = (x \mid p(y)) = (p(x) \mid y) = (0 \mid y) = 0.$$
Ainsi, $\mathrm{Ker}\, p$ et $\mathrm{Im}\, p$ sont orthogonaux, ce qui prouve que $p$ est un projecteur orthogonal.

**Lemme 20** Comme $u$ possède un polynôme annulateur dans $\mathbb{R}[X]$, il existe des polynômes unitaires $P_1,\dots,P_r$ de degré 1 ou 2 tels que :
$$(P_1 \dots P_r)(u) = 0 \quad \text{c'est-à-dire} \quad P_1(u) \circ \dots \circ P_r(u) = 0,$$
avec $r \geqslant 1$ puisque $E \neq \{0\}$.
Parmi les endomorphismes $P_1(u),\dots,P_r(u)$ l'un d'entre eux est donc non injectif. Sans perdre de généralité, on suppose qu'il s'agit de $P_1(u)$ et l'on considère $x \in \mathrm{Ker}\, P_1(u)$ non nul.
Comme $P_1$ est de degré inférieur ou égal à $2$, on a $u^2(x) \in \mathrm{Vect}(x,u(x))$. Par conséquent, $\mathrm{Vect}(x,u(x))$ est une droite ou un plan stable par $u$.

## L10 p. 21
**Proposition 22** Soit $x$ et $y$ deux vecteurs propres d'un endomorphisme autoadjoint $u$ associés à des valeurs propres différentes $\lambda$ et $\mu$. On a alors :
$$\lambda (x \mid y) = (u(x) \mid y) = (x \mid u(y)) = \mu (x \mid y)$$
donc $(\lambda-\mu)(x \mid y) = 0$, puis $(x \mid y) = 0$, car $\lambda - \mu \neq 0$, ce qui prouve que les vecteurs $x$ et $y$ sont orthogonaux.

**Théorème 23** On commence par le lemme suivant.

**Lemme**
Tout endomorphisme autoadjoint $u$ d'un espace euclidien $E$ de dimension $1$ ou $2$ possède un vecteur propre.

**Démonstration.** Il suffit de montrer que le polynôme caractéristique de $u$ est scindé dans $\mathbb{R}[X]$. Le résultat est évident si l'espace est une droite. Supposons $E$ de dimension $2$ et fixons $\mathcal{B}$ une base orthonormée de $E$. Alors $\mathrm{Mat}_{\mathcal{B}}(u)$ est une matrice symétrique réelle que l'on peut noter $\mathrm{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$. On a ensuite $\chi_u(X) = X^2 - (a+c)X + (ac-b^2)$, polynôme du second degré de discriminant :
$$\Delta = (a+c)^2 - 4(ac-b^2) = (a-c)^2 + 4b^2 \geqslant 0,$$
donc scindé dans $\mathbb{R}[X]$. $\square$

Passons à la démonstration du théorème spectral.
- La propriété (ii) implique la propriété (iii) : il suffit de choisir une base orthonormée adaptée à la décomposition $E = \overset{\perp}{\bigoplus\limits_{\lambda\in\mathrm{Sp}(u)}} E_\lambda(u)$.
- Si l'on suppose (iii), alors il existe $\mathcal{B}$ une base orthonormée de $E$ telle que $\mathrm{Mat}_{\mathcal{B}}(u)$ soit diagonale et en particulier symétrique. D'après la proposition 15 de la page 163, on en déduit que $u^* = u$.
- Supposons (i). Le sous-espace vectoriel $G = \overset{\perp}{\bigoplus\limits_{\lambda\in\mathrm{Sp}(u)}} E_\lambda(u)$ est stable par $u$. Son supplémentaire orthogonal $G^\perp$ l'est aussi d'après la proposition 21 de la page 165.
  L'endomorphisme $u'$ induit par $u$ sur $G^\perp$ est autoadjoint. Si $G^\perp$ n'est pas réduit à $\{0\}$, l'endomorphisme autoadjoint $u'$ possède une droite ou un plan stable (cf. lemme 20 de la page 165), donc au moins un vecteur propre (d'après le lemme ci-dessus), ce qui contredit $G \cap G^\perp = \{0\}$ puisque tout vecteur propre de $u'$ appartient aussi à $G$. Il vient alors $G^\perp = \{0\}$ puis $G = E$.

**Proposition 25** Fixons $\mathcal{B} = (e_1,\dots,e_n)$ une base orthonormée de vecteurs propres de $u$ et $(\lambda_1,\dots,\lambda_n)$ les valeurs propres associées. Soit $x \in E$ que l'on écrit :
$$x = \sum_{k=1}^n x_k e_k.$$
Alors, on a $u(x) = \sum_{k=1}^n \lambda_k x_k e_k$ puis, d'après l'expression du produit scalaire dans une base orthonormée :
$$(x \mid u(x)) = \sum_{k=1}^n \lambda_k x_k^2.$$

## L10 p. 22
(Suite de la démonstration de la proposition 25)
- Supposons $u \in \mathcal{S}^+(E)$. Pour $j \in [\![1,n]\!]$, en prenant $x = e_j$ dans ce qui précède, il vient :
$$(e_j \mid u(e_j)) = \lambda_j \quad \text{donc} \quad \lambda_j \geqslant 0.$$
Si $u \in \mathcal{S}^{++}(E)$, comme le vecteur $e_j$ est non nul, on a $\lambda_j > 0$.
- Réciproquement, si l'on suppose que $\mathrm{Sp}\, u \subset \mathbb{R}_+$, on a immédiatement $(x \mid u(x)) \geqslant 0$, avec égalité si, et seulement si :
$$\forall k \in [\![1,n]\!] \quad \lambda_k x_k^2 = 0.$$
Ainsi, en supposant que $\mathrm{Sp}\, u \subset \mathbb{R}_+^*$, on a $(x \mid u(x)) > 0$ dès que le vecteur $x$ est non nul.

**Proposition 26**
- Supposons (i) et montrons (ii). D'après une identité de polarisation, on a pour tout $(x,y)$ :
$$\begin{aligned} (u(x) \mid u(y)) &= \tfrac12\left(\|u(x)+u(y)\|^2 - \|u(x)\|^2 - \|u(y)\|^2\right) \\ &= \tfrac12\left(\|x+y\|^2 - \|x\|^2 - \|y\|^2\right) && \text{(conservation de la norme)} \\ &= (x \mid y). && \text{(identité de polarisation)} \end{aligned}$$
- Supposons (ii) et montrons (iii). Soit $y \in E$. On a pour tout $x \in E$ :
$$(x \mid (u^*\circ u)(y)) = (u(x) \mid u(y)) = (x \mid y) \quad \text{donc} \quad (x \mid (u^*\circ u)(y) - y) = 0,$$
ce qui prouve $(x \mid (u^*\circ u)(y) - y) = 0$ puis $(u^*\circ u)(y) = y$. On en déduit $u^*\circ u = \mathrm{Id}_E$ puis, par caractérisation de l'inversibilité d'un endomorphisme d'un espace vectoriel de dimension finie, on a :
$$u \in \mathcal{GL}(E) \quad \text{et} \quad u^{-1} = u^*.$$
- Supposons (iii) et montrons (iv).
  On a alors $\mathrm{Mat}_{\mathcal{B}}(u^*u) = \mathrm{Mat}_{\mathcal{B}}(\mathrm{Id}_E)$ puis $\mathrm{Mat}_{\mathcal{B}}(u^*)\,\mathrm{Mat}_{\mathcal{B}}(u) = I_n$ et enfin :
$$\mathrm{Mat}_{\mathcal{B}}(u)^T\,\mathrm{Mat}_{\mathcal{B}}(u) = I_n,$$
  ce qui montre que $\mathrm{Mat}_{\mathcal{B}}(u) \in \mathcal{O}_n(\mathbb{R})$.
- Supposons (iv) et montrons (v). Alors, la matrice de la famille $u(\mathcal{B})$ dans la base orthonormée $\mathcal{B}$ est une matrice orthogonale. D'après la proposition 9 de la page 161, $u(\mathcal{B})$ est une base orthonormée de $E$.
- Supposons (v) et montrons (i). On pose $\mathcal{B} = (e_1,\dots,e_n)$.
  Soit $x \in E$ dont on note $(x_1,\dots,x_n)$ la famille des coordonnées dans la base $\mathcal{B}$.
  Par expression de la norme dans une base orthonormée, on a :
$$\|x\| = \sqrt{\sum_{k=1}^n x_k^2}.$$
  On a aussi $u(x) = \sum_{k=1}^n x_k u(e_k)$ et, par expression de la norme dans la base orthonormée $(u(e_1),\dots,u(e_n))$, il vient :
$$\|u(x)\| = \sqrt{\sum_{k=1}^n x_k^2} = \|x\|,$$
  ce qui conclut.

## L10 p. 23
**Proposition 29** L'application $\mathrm{Mat}_{\mathcal{B}}^{-1}$ est un isomorphisme de groupes de $\mathcal{GL}_n(\mathbb{R})$ vers $\mathcal{GL}(E)$ qui envoie le sous-groupe $\mathcal{O}_n(\mathbb{R})$ (respectivement $\mathcal{SO}_n(\mathbb{R})$) sur $\mathcal{O}(E)$ (respectivement $\mathcal{SO}(E)$).
Comme l'image d'un sous-groupe est un sous-groupe, $\mathcal{O}(E)$ et $\mathcal{SO}(E)$ sont des sous-groupes de $\mathcal{GL}(E)$.

**Proposition 31** Soit $x \in E$ dont on note $x = a+b$ la décomposition sur $F \overset{\perp}{\oplus} F^\perp$. On a alors $s(x) = a-b$ puis, d'après le théorème de Pythagore :
$$\|s(x)\|^2 = \|a-b\|^2 = \|a\|^2 + \|b\|^2 = \|a+b\|^2 = \|x\|^2.$$
Par positivité de la norme, on a $\|s(x)\| = \|x\|$ donc $s \in \mathcal{O}(E)$.

**Proposition 32**
- Soit $M = \begin{pmatrix} a & c \\ b & d \end{pmatrix} \in \mathcal{O}_2(\mathbb{R})$. Par orthogonalité des colonnes, il vient $ac+bd = 0$ qui se réécrit $\begin{vmatrix} -b & c \\ a & d \end{vmatrix} = 0$. Comme la première colonne de ce déterminant est non nulle (car unitaire), il existe $\lambda \in \mathbb{R}$ tel que $(c,d) = \lambda(-b,a)$. Par passage à la norme, il vient $|\lambda| = 1$ donc $(c,d) = \pm(-b,a)$ et :
$$A = \begin{pmatrix} a & -b \\ b & a \end{pmatrix} \quad \text{ou} \quad A = \begin{pmatrix} a & b \\ b & -a \end{pmatrix}.$$
  Dans le premier cas, on a $\det A = a^2+b^2 = 1$ et dans le second cas, on a $\det A = -1$.
  Par ailleurs, comme $a^2+b^2 = 1$, il existe $\theta \in \mathbb{R}$ (unique modulo $2\pi$) tel que $a = \cos\theta$ et $b = \sin\theta$ donc :
  - si $A \in \mathcal{SO}_2(\mathbb{R})$, alors on est dans le premier cas et $A = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ ;
  - si $A \in \mathcal{O}_2(\mathbb{R}) \setminus \mathcal{SO}_2(\mathbb{R})$, alors on est dans le second cas et $A = \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}$.
- Les deux sens réciproques sont des vérifications immédiates.

**Proposition 33**
- Soit $(\theta,\theta') \in \mathbb{R}^2$. Un calcul direct utilisant les formules d'addition donne :
$$R(\theta)R(\theta') = \begin{pmatrix} \cos(\theta+\theta') & -\sin(\theta+\theta') \\ \sin(\theta+\theta') & \cos(\theta+\theta') \end{pmatrix} = R(\theta+\theta'),$$
  ce qui montre que $R$ est un morphisme de groupes de $(\mathbb{R},+)$ sur $(\mathcal{SO}_2(\mathbb{R}),\times)$.
- La surjectivité découle de la proposition 32 de la page 171.
- Un réel $\theta$ appartient au noyau de $R$ si, et seulement si, $R(\theta) = I_2$, *i.e.* si, et seulement si :
$$\cos\theta = 1 \quad \text{et} \quad \sin\theta = 0,$$
  soit $\theta \equiv 0 \ [2\pi]$. Ainsi, $\mathrm{Ker}\, R = 2\pi\mathbb{Z}$.

**Proposition 34**
- Soit $(A,B) \in \mathcal{SO}_2(\mathbb{R})^2$. Il existe $(\theta,\theta') \in \mathbb{R}^2$ tels que $A = R(\theta)$ et $B = R(\theta')$. On a alors :
$$AB = R(\theta+\theta') = R(\theta'+\theta) = BA.$$

## L10 p. 24
(Suite de la démonstration de la proposition 34)
- Posons $\varphi : \mathcal{SO}_2(\mathbb{R}) \longrightarrow \mathbb{U}$, $\begin{pmatrix} a & -b \\ b & a \end{pmatrix} \longmapsto a+ib$.
  La fonction $\varphi$ est bien définie, injective et surjective.
  Soit $A = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}$ et $B = \begin{pmatrix} c & -d \\ d & c \end{pmatrix}$ deux matrices orthogonales positives. Alors on a :
$$AB = \begin{pmatrix} ac-bd & -(bc+ad) \\ bc+ad & ac-bd \end{pmatrix} \quad \text{et} \quad (a+ib)(c+id) = (ac-bd) + i(bc+ad),$$
  ce qui achève de montrer que $\varphi$ est un isomorphisme de groupes.

**Proposition 35** Soit $\mathcal{B}_0$ une base orthonormée directe de $E$. La matrice de $u$ dans $\mathcal{B}_0$ appartient à $\mathcal{SO}_2(\mathbb{R})$, donc il existe $\theta \in \mathbb{R}$ (unique modulo $2\pi$) tel que $\mathrm{Mat}_{\mathcal{B}_0}(u) = R(\theta)$.
Si $\mathcal{B}$ est une base orthonormée directe de $E$, la matrice $P$ de passage de $\mathcal{B}_0$ à $\mathcal{B}$ est aussi dans $\mathcal{SO}_2(\mathbb{R})$. Comme ce groupe est commutatif, on en déduit :
$$\mathrm{Mat}_{\mathcal{B}}(u) = P^{-1}R(\theta)P = R(\theta).$$

**Proposition 37** Soit $\mathcal{B}$ une base orthonormée de $E$. Alors $\mathrm{Mat}_{\mathcal{B}}(u) \in \mathcal{O}_2(\mathbb{R}) \setminus \mathcal{SO}_2(\mathbb{R})$ donc est de la forme :
$$\mathrm{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix} \in \mathcal{S}_2(\mathbb{R}).$$
On a donc $\chi_u = X^2-1$ et $u \in \mathcal{S}(E)$. Le polynôme caractéristique est scindé à racines simples donc $u$ est diagonalisable et ses sous-espaces propres sont de dimension $1$, et orthogonaux car $u \in \mathcal{S}(E)$. On a donc :
$$E = \mathrm{Ker}(u - \mathrm{Id}_E) \overset{\perp}{\oplus} \mathrm{Ker}(u + \mathrm{Id}_E) \quad \text{et} \quad \dim \mathrm{Ker}(u-\mathrm{Id}_E) = \dim\mathrm{Ker}(u+\mathrm{Id}_E) = 1.$$
Ainsi, $u$ est une symétrie orthogonale par rapport à l'hyperplan $\mathrm{Ker}(u - \mathrm{Id}_E)$.

**Proposition 38**
- **Existence.** Le vecteur $x$ est unitaire donc il existe $e_2 \in E$ tel que $(x,e_2)$ soit une base orthonormée de $E$. Quitte à remplacer $e_2$ par $-e_2$, on peut supposer que $(x,e_2)$ est une base orthonormée directe de $E$. De même, il existe $e_2' \in E$ tel que $(y,e_2')$ soit une base orthonormée directe de $E$. L'unique endomorphisme $u$ de $E$ qui envoie la base orthonormée directe $(x,e_2)$ sur la base orthonormée directe $(y,e_2')$ est un élément de $\mathcal{SO}(E)$ et vérifie $u(x) = y$.
- **Unicité.** Comme dans la partie existence, fixons $\mathcal{B} = (x,e_2)$ une base orthonormée directe de $E$. Soit $u \in \mathcal{SO}(E)$ tel que $u(x) = y$. Notons $\theta$ l'angle de cette rotation et $(a,b) \in \mathbb{R}^2$ tel que $y = ax + be_2$. Comme $\mathcal{B}$ est une base orthonormée directe de $E$, on a $\mathrm{Mat}_{\mathcal{B}}(u) = R(\theta)$ donc $y = \cos\theta x + \sin\theta e_2$ puis $\cos\theta = a$ et $\sin\theta = b$, ce qui détermine l'angle $\theta$ de façon unique modulo $2\pi$ et achève la preuve de l'unicité.

**Proposition 39** Notons $u$ et $v$ les rotations du plan qui envoient respectivement $\frac{x}{\|x\|}$ sur $\frac{y}{\|y\|}$ et $\frac{y}{\|y\|}$ sur $\frac{z}{\|z\|}$.
Alors $v \circ u \in \mathcal{SO}(E)$ et cette rotation envoie $\frac{x}{\|x\|}$ sur $\frac{z}{\|z\|}$.
Par ailleurs, si $u$ est d'angle $\theta$ et $v$ d'angle $\theta'$, alors $v \circ u$ est la rotation d'angle $\theta + \theta'$, ce qui conclut.

## L10 p. 25
**Proposition 41**
Supposons $F$ stable par $u$. Comme $u \in \mathcal{O}(E)$, on a $u^{-1} = u^*$ donc $F^\perp$ est stable par $u^{-1}$ (cf. proposition 7 de la page 160). On en déduit $u^{-1}(F^\perp) \subset F^\perp$ puis $F^\perp \subset u(F^\perp)$. Comme $u$ est un isomorphisme, $u(F^\perp)$ et $F^\perp$ ont même dimension finie. Par inclusion et égalité des dimensions, il vient $u(F^\perp) = F^\perp$ et, en particulier, $F^\perp$ est stable par $u$.

**Théorème 42** On va démontrer le résultat par récurrence sur la dimension de $E$.
Si $E$ est de dimension 1, alors le résultat est trivial.
Soit $n \in \mathbb{N}^*$. Supposons le résultat vrai pour toute isométrie d'un espace euclidien de dimension inférieure ou égale à $n-1$ et considérons $u$ une isométrie d'un espace euclidien de dimension $n$.
- Supposons que $u$ possède une valeur propre réelle $\lambda$.
  Soit $e_1$ un vecteur propre associé à $\lambda$. On a alors $E = \mathbb{R}e_1 \overset{\perp}{\oplus} (\mathbb{R}e_1)^\perp$. Comme $\mathbb{R}e_1$ est stable par l'isométrie $u$, son orthogonal aussi.
  Par hypothèse de récurrence, comme l'endomorphisme induit par $u$ sur $(\mathbb{R}e_1)^\perp$ est une isométrie, il existe une base orthonormée de $(\mathbb{R}e_1)^\perp$ dans laquelle sa matrice est de la forme annoncée. Il suffit de la compléter avec $\frac{e_1}{\|e_1\|}$ pour obtenir une base orthonormée de $E$ dans laquelle la matrice de $u$ est de la forme annoncée. En effet, $u$ étant une isométrie, $\lambda = \pm 1$.
- Supposons que $u$ ne possède pas de valeur propre réelle. Alors $u$ possède un plan stable $P$ (cf. lemme 20 de la page 165). Soit $\mathcal{B}$ une base orthonormée de $P$ et $\tilde u$ l'endomorphisme induit par $u$ sur $P$. La matrice $\mathrm{Mat}_{\mathcal{B}}(u)$ est alors une matrice de $\mathcal{O}_2(\mathbb{R})$ sans valeur propre réelle.
  Or, d'après la proposition 32 de la page 171, les matrices de $\mathcal{O}_2(\mathbb{R})$ sont de la forme :
$$R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} \quad \text{ou} \quad S(\theta) = \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}.$$
  Comme $u$ ne possède pas de valeur propre réelle, $\tilde u$ non plus et ce n'est donc pas une symétrie. On en déduit que $\mathrm{Mat}_{\mathcal{B}}(u)$ est de la forme $R(\theta)$ avec $\sin\theta \neq 0$.
  Par hypothèse de récurrence, comme l'endomorphisme induit par $u$ sur $P^\perp$ est une isométrie, il existe une base orthonormée de $P^\perp$ dans laquelle sa matrice est de la forme annoncée. Il suffit de la compléter avec une base orthonormée de $P$ pour obtenir une base orthonormée de $E$ dans laquelle la matrice de $u$ est de la forme annoncée.

**Proposition 43** D'après le théorème de réduction des isométries vectorielles (cf. théorème 42 de la page 172), il existe une base orthonormée $\mathcal{B}$ de $E$ telle que :
$$\mathrm{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} I_p & & & & \\ & -I_q & & (0) & \\ & & R(\theta_1) & & \\ & (0) & & \ddots & \\ & & & & R(\theta_r) \end{pmatrix} \quad \text{avec} \quad (\theta_1,\dots,\theta_r) \in (\mathbb{R}\setminus\pi\mathbb{Z})^r.$$
Pour la disjonction de cas qui suit, on observe que $p+q+2r = 3$ et que $(-1)^q = \det u = 1$ donc $q$ est un entier pair puis $(p,q,r) \in \{(3,0,0),(1,0,1),(1,2,0)\}$.
- Si $(p,q,r) = (3,0,0)$, alors $\mathrm{Mat}_{\mathcal{B}}(u) = I_3 = \begin{pmatrix} 1 & 0 \\ 0 & R(0) \end{pmatrix}$.
- Si $(p,q,r) = (1,0,1)$, alors $\mathrm{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} 1 & 0 \\ 0 & R(\theta_1) \end{pmatrix}$.
- Si $(p,q,r) = 1,2,0)$, alors $\mathrm{Mat}_{\mathcal{B}}(u) = \mathrm{Diag}(1,-1,-1) = \begin{pmatrix} 1 & 0 \\ 0 & R(\pi) \end{pmatrix}$.

## L9 p. 25
**Ex. 39.** Supposons $\mathbb{K} = \mathbb{R}$ et $E$ euclidien. Soit $u$ un endomorphisme trigonalisable de $E$. Considérons une base $\mathcal{B} = (e_1, \ldots, e_n)$ de trigonalisation de $u$. Par le procédé d'orthonormalisation de Gram-Schmidt, on peut alors trouver une base orthonormée $\mathcal{C} = (f_1, \ldots, f_n)$ de $E$ telle que :
$$\forall i \in [\![1,n]\!]\quad \mathrm{Vect}(e_1, \ldots, e_i) = \mathrm{Vect}(f_1, \ldots, f_i).$$
D'après l'interprétation ci-dessus, la matrice de $u$ est alors également triangulaire supérieure dans la base $\mathcal{C}$. Autrement dit, un endomorphisme trigonalisable de $E$ peut être trigonalisé dans une base orthonormée.

**Proposition 33**
Soit $A$ une matrice représentant un endomorphisme $u$.
Alors $A$ est trigonalisable si, et seulement si, $u$ est trigonalisable.

**Démonstration.** Comme pour la proposition 23 de la page 109 en remplaçant « diagonalisable » et « diagonale » respectivement par « trigonalisable » et « triangulaire supérieure ». □

**Corollaire 34**
La matrice $A$ est trigonalisable si, et seulement si, son endomorphisme canoniquement associé est trigonalisable.

**Remarque** On aurait pu aussi choisir la forme triangulaire inférieure. En effet, si la matrice de $u \in \mathcal{L}(E)$ dans la base $(e_1, e_2, \ldots, e_n)$ est triangulaire supérieure, alors la matrice de $u$ dans la base $(e_n, e_{n-1}, \ldots, e_1)$ est triangulaire inférieure (attention : ce n'est pas la transposée !).

**Point méthode**
- Une base de trigonalisation commençant par un vecteur propre, pour trigonaliser un endomorphisme $u$, on commence souvent par compléter un vecteur propre de $u$ en une base de $E$, base dans laquelle la matrice de $u$ est donc de la forme :
$$\begin{pmatrix} \lambda & L \\ 0 & A \end{pmatrix} \in \mathcal{M}_n(\mathbb{K}) \quad\text{où}\quad A \in \mathcal{M}_{n-1}(\mathbb{K}) \text{ et } L \in \mathcal{M}_{1,n-1}(\mathbb{K}).$$
- Il suffit alors de montrer que l'on peut prendre $A$ triangulaire supérieure pour conclure. Comme la matrice $A$ n'est pas *a priori* la matrice d'un endomorphisme induit par $u$, on raisonne le plus souvent matriciellement en trigonalisant la matrice $A$.

**Remarques**
- La démonstration du théorème 35 de la page ci-contre est une illustration de cette méthode.
- Il peut être parfois plus intéressant d'utiliser la forme suivante :
$$\begin{pmatrix} \lambda I_p & B \\ 0 & A \end{pmatrix} \quad\text{où}\quad A \in \mathcal{M}_{n-p}(\mathbb{K}) \text{ et } B \in \mathcal{M}_{p,n-p}(\mathbb{K})$$
  en complétant une base du sous-espace propre $E_\lambda(u)$ en une base de $E$.
