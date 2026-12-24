# Partie III : lignes du tableau

| R37 | Valeur de a pour que 2 soit valeur propre d'une matrice 3×3 : a = -2 | exemple | L8:p10 | III.B.1 | garder L8 |
| R48 | Endomorphisme d'un C-espace vectoriel tel que u∘u = -u : valeurs propres possibles 0 et -1, polynôme caractéristique X^a (X+1)^b | exemple | L7:p8 | III.B.1 | garder L7 ; ERREUR (le mot « symétrie » est faux) ; C1 (signe du polynôme caractéristique) |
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

# Passages sources

## L1 p. 5
Donc
$$P(f)(x)=a_0x+a_1f(x)+a_2f^2(x)+\cdots+a_mf^m(x).$$
Chaque terme $a_kf^k(x)\in F$, donc $P(f)(x)\in F$ car $F$ est un espace vectoriel. Conclusion : $F$ est stable par $P(f)$. □

Une autre proposition souvent utile est la suivante :

**Proposition 2.**
Soient $f$ et $g$ deux endomorphismes de $E$ qui commutent, c’est-à-dire tels que $f\circ g=g\circ f$. Alors $\mathrm{Ker}\,g$ et $\mathrm{Im}\,g$ sont stables par $f$.

*Démonstration.*
- Soit $x\in\mathrm{Ker}\,g$. On a $g(x)=0$, d’où $g(f(x))=f(g(x))=f(0)=0$, donc $f(x)\in\mathrm{Ker}\,g$.
- Soit $y\in\mathrm{Im}\,g$. Il existe $x\in E$ tel que $y=g(x)$, d’où $f(y)=f(g(x))=g(f(x))$, donc $f(y)\in\mathrm{Im}\,g$.
□

### 2.3. Polynôme caractéristique
Soit $F$ un sous-espace stable par un endomorphisme $f:E\to E$. Dans ce cas, on note $f_{|F}:F\to F$, $x\in F\mapsto f(x)\in F$, la **restriction** de $f$ à $F$. L’application $f_{|F}$ est un endomorphisme de $F$.

**Lemme 2.**
Soit $f$ un endomorphisme de $E$ (de dimension finie). On suppose aussi qu’il existe un sous-espace $F$ de $E$ laissé stable par $f$. Notons $\chi_{f_{|F}}$ le polynôme caractéristique de la restriction de $f$ à $F$. Alors :
$$\chi_{f_{|F}}(X)\ \text{ divise }\ \chi_f(X)\ \text{ dans }\mathbb{K}[X].$$

*Démonstration.* On considère une base $(e_1,\ldots,e_p)$ de $F$, et on la complète en une base $(e_1,\ldots,e_p,e_{p+1},\ldots,e_n)$ de $E$. La matrice de $f$ dans cette base est de la forme
$$M=\left(\begin{array}{c|c}A&B\\\hline0&D\end{array}\right)$$
où $A\in M_p(\mathbb{K})$ est la matrice de $f_{|F}$ dans la base $(e_1,\ldots,e_p)$.
On a alors
$$\begin{aligned}\chi_f(X)&=\det(M-XI_n)\\&=\left|\begin{array}{c|c}A-XI_p&B\\\hline0&D-XI_{n-p}\end{array}\right|\\&=\det(A-XI_p)\times\det(D-XI_{n-p})\\&=\chi_{f_{|F}}(X)\times Q(X).\end{aligned}$$
Cela prouve que $\chi_{f_{|F}}(X)$ divise $\chi_f(X)$. □

**Mini-exercices.**
1. Soit $f:\mathbb{R}^3\to\mathbb{R}^3$, $f(x,y,z)=(2x-y,3x-2y,\frac13 z)$. Calculer la matrice de $f$ dans la base canonique et déterminer le polynôme caractéristique de $f$. En déduire les sous-espaces stables de l’application $f$.

## L1 p. 12
### 4.3. Diagonalisation
Nous arrivons à une nouvelle condition nécessaire et suffisante de diagonalisation.

**Théorème 2.**
Une matrice $A\in M_n(\mathbb{K})$ (resp. un endomorphisme $f\in\mathcal{L}(E)$) est diagonalisable sur $\mathbb{K}$ si et seulement si son polynôme minimal est scindé à racines simples dans $\mathbb{K}$.

On rappelle qu’un polynôme $P(X)\in\mathbb{K}[X]$ est **scindé à racines simples dans** $\mathbb{K}$ s’il se factorise en :
$$P(X)=a(X-\lambda_1)\cdots(X-\lambda_r)$$
où $a\in\mathbb{K}^*$ et $\lambda_1,\ldots,\lambda_r\in\mathbb{K}$ sont deux à deux distincts.

**Exemple 13.**
Soit
$$A=\begin{pmatrix}2&1&-1\\-1&-1&3\\0&-1&3\end{pmatrix}.$$
On a
$$\chi_A(X)=\begin{vmatrix}2-X&1&-1\\-1&-1-X&3\\0&-1&3-X\end{vmatrix}=(2-X)(1-X)^2.$$
Le polynôme minimal $\mu_A$ de $A$ divise $\chi_A$ et admet les mêmes racines : il est donc égal à $(X-1)(X-2)$ ou $(X-1)^2(X-2)$. Or
$$(A-I_3)(A-2I_3)=\begin{pmatrix}-1&-1&1\\2&2&-2\\1&1&-1\end{pmatrix}\neq0,$$
donc le polynôme minimal de $A$ n’est pas $(X-1)(X-2)$. Ainsi, le polynôme minimal est égal à $(X-1)^2(X-2)$, et en particulier il admet une racine double. Par conséquent, le théorème 2 implique que $A$ n’est diagonalisable ni dans $\mathbb{R}$ ni dans $\mathbb{C}$.

*Démonstration.*
- $\Longrightarrow$. Si $A$ est diagonalisable, $A$ est semblable à une matrice diagonale. Or deux matrices semblables ont le même polynôme minimal (à faire en exercice). Donc il suffit de calculer le polynôme minimal d’une matrice diagonale, ce qui est l’objet d’un exercice précédent (exemple 12) : ce polynôme est scindé à racines simples.
- $\Longleftarrow$. On suppose que le polynôme minimal de $A$ est scindé à racines simples : $\mu_A(X)=(X-\lambda_1)\cdots(X-\lambda_r)$ avec $\lambda_1,\ldots,\lambda_r\in\mathbb{K}$ deux à deux distincts.
  - La décomposition en éléments simples de la fraction $\frac{1}{\mu_A(X)}$ donne :
$$\frac{1}{\mu_A(X)}=\frac{a_1}{X-\lambda_1}+\cdots+\frac{a_r}{X-\lambda_r}$$
où $a_i\in\mathbb{K}^*$ pour tout $1\leqslant i\leqslant r$. On multiplie par $\mu_A(X)$ des deux côtés :
$$1=a_1\frac{\mu_A(X)}{X-\lambda_1}+\cdots+a_r\frac{\mu_A(X)}{X-\lambda_r}$$
On définit les polynômes :
$$Q_i(X)=\frac{\mu_A(X)}{X-\lambda_i}=\prod_{\substack{j=1,\ldots,r\\j\neq i}}(X-\lambda_j)$$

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

## L3 p. 9
Démonstration par récurrence
Soit $m\in\mathbb{N}^*$. Soit $(\lambda_i)_{i\in[\![1;m]\!]}$ une famille de valeurs propres deux à deux distinctes d'un endomorphisme $u$.
• Initialisation. Pour $m=1$. On a un seul sous-espace vectoriel propre associé à une unique valeur propre $\lambda_1$.
$E_{\lambda_1}(u)=\bigoplus_{i=1}^{1}E_{\lambda_i}(u)$
• Hérédité. Soit $m\in\mathbb{N}^*$. Supposons que pour toute famille $(\lambda_i)_{i\in[\![1;m]\!]}$ de $m$ valeurs propres deux à deux distinctes, les sous-espaces vectoriels propres associés sont en somme directe.
Démontrons que pour toute famille $(\lambda_i)_{i\in[\![1;m+1]\!]}$ de $m+1$ valeurs propres deux à deux distinctes, les sous-espaces vectoriels propres associés sont en somme directe.
Soit une famille $(\lambda_i)_{i\in[\![1;m+1]\!]}$ de $m+1$ valeurs propres deux à deux distinctes.
Soit $x_1,\dots,x_m,x_{m+1}$, $m+1$ vecteurs de $E_{\lambda_i}(u)$, chacun respectivement associé à la valeur propre $\lambda_1,\dots,\lambda_m,\lambda_{m+1}$.
Démontrons que la seule décomposition du vecteur nul, c'est celle où tous les coefficients sont nuls.
Supposons que $x_1+\dots+x_m+x_{m+1}=0_E$ (1)
Montrons que $\forall i\in[\![1,m+1]\!]$, $x_i=0_E$
Alors $(x_1+\dots+x_{m+1})=0_E$ donc $u(x_1)+\dots+u(x_{m+1})=0_E$
Donc $\lambda_1x_1+\lambda_2x_2+\dots+\lambda_mx_m+\lambda_{m+1}x_{m+1}=0_E$ (2)
$(2)-\lambda_{m+1}(1)$ donne $(\lambda_1-\lambda_{m+1})x_1+\dots+(\lambda_m-\lambda_{m+1})x_m+0_E=0_E$
Par hypothèse de récurrence $\forall i\in[\![1,m]\!]$, $(\lambda_i-\lambda_{m+1})x_i=0_E$
Or $\forall i\in[\![1,m]\!]$, $\lambda_i\neq\lambda_{m+1}$ donc $\forall i\in[\![1,m]\!]$, $x_i=0_E$
Donc (1) devient $0_E+\dots+0_E+x_{m+1}=0_E$ donc $x_{m+1}=0_E$
car $0_E$ se décompose de façon unique selon $E_{\lambda_1}(u),\dots,E_{\lambda_m}(u)$ ❑

Conséquence immédiate
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
$\sum_{\lambda\in Sp(u)}E_\lambda(u)=\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)$.

Conséquences immédiates
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
• Une famille de vecteurs propres associés à des valeurs propres distinctes deux à deux est libre.
• En **dimension finie $n$**, un endomorphisme ne peut pas avoir plus de $n$ valeurs propres. distincts (mot ajouté à la suite)

1.4. Éléments propres d'un endomorphisme **en dimension finie**

Propriété
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ est une valeur propre de $u$ si et seulement si $\det(\lambda id_E-u)=0$.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ valeur propre de $u$ $\iff \lambda id_E-u$ non injective
$\iff \lambda id_E-u$ non bijective car on est en dimension finie
$\iff \det(\lambda id_E-u)=0$ ❑

Définition
Soit $u$ un endomorphisme d'un $K$-espace vectoriel $E$ **de dimension finie**.
On appelle **polynôme caractéristique de $u$** et on note $\chi_u$, le polynôme suivant : $\chi_u(X)=\det(X.id_E-u)$.
(Encadré en marge : La lettre $\chi$ se lit Khi)

Exemple 1.4.1. : Soit $f:\mathbb{R}^3\to\mathbb{R}^3:(x;y;z)\mapsto(2x;x+3y+z;2x+8y+z)$. Calculer le polynôme caractéristique de $f$.
Exemple 1.4.2. : Soit $g:\mathbb{R}^3\to\mathbb{R}^3:(x;y;z)\mapsto(-y+z;x-z;z)$. Calculer le polynôme caractéristique de $g$.

## L3 p. 10
Méthode
Pour calculer un polynôme caractéristique **sous forme factorisée** :
**1.** On cherche à remplacer un des coefficients par 0. Mais **pas** un coefficient avec $X$. On choisit donc deux coefficients d'une même ligne ou même colonne et on cherche à créer une combinaison linéaire de façon à annuler ce coefficient, de façon à ce que les deux coefficients qui restent et qui contiennent $X$ soient proportionnels, de façon à factoriser la ligne ou la colonne par $X-\alpha$ (où $\alpha$ est un scalaire).
On commence par les coefficients 1, ou $-1$. C'est plus facile.
**2.** Dans la ligne ou la colonne où il y a un 0 et deux scalaires, on cherche à remplacer un des deux scalaires par 0 de façon à finir par un développement selon la ligne ou la colonne qui contient désormais deux 0.

Remarque : On note alors la fonction polynomiale associée, la fonction suivante : $\chi_u: x\mapsto\det(x.id_E-u)$.

De façon générale, si $E$ est de dimension $n$. Soit $\mathcal{B}$ une base de $E$ et $A=(a_{i,j})_{1\le i,j\le n}$ la matrice de $u$ dans la base $\mathcal{B}$.
Alors $\chi_u(X)=\det(Xid_E-u)=\det(XI_n-A)=\begin{vmatrix}X-a_{1,1}&\cdots&-a_{1,n}\\\vdots&\ddots&\vdots\\-a_{n,1}&\cdots&X-a_{n,n}\end{vmatrix}$.
On admet que cette relation s'écrit sous la forme : $\chi_u(X)=X^n-Tr(u)X^{n-1}+\dots+(-1)^n\det(u)$.
Ainsi, le polynôme caractéristique de $u$ est un polynôme de degré $n$ de coefficient dominant 1, qui est indépendant de la base dans laquelle on effectue le calcul (en général, on choisit la base canonique).
Pour la constante, il suffit de substituer 0 à l'indéterminée $X$, pour trouver $\begin{vmatrix}-a_{1,1}&\cdots&-a_{1,n}\\\vdots&\ddots&\vdots\\-a_{n,1}&\cdots&-a_{n,n}\end{vmatrix}=(-1)^n\begin{vmatrix}a_{1,1}&\cdots&a_{1,n}\\\vdots&\ddots&\vdots\\a_{n,1}&\cdots&a_{n,n}\end{vmatrix}$.
Pour le degré, on effectue un développement selon $C_n$ en supposant que tout déterminant de taille $n-1$ de cette forme est un polynôme de degré $n-1$.
On a $\chi_u(X)=\begin{vmatrix}X-a_{1,1}&\cdots&-a_{1,n}\\\vdots&\ddots&\vdots\\-a_{n,1}&\cdots&X-a_{n,n}\end{vmatrix}_{[n]}\underset{\text{Dvt }C_n}{=}(X-a_{n,n})\begin{vmatrix}X-a_{1,1}&\cdots&-a_{1,n-1}\\\vdots&\ddots&\vdots\\-a_{n-1,1}&\cdots&X-a_{n-1,n-1}\end{vmatrix}_{[n-1]}+\sum_{i=1}^{n-1}(-1)^{i+n}a_{i,n}\Delta_{i,n}$.
Avec $\Delta_{i,n}=\begin{vmatrix}X-a_{1,1}&&&-a_{1,i}&&&-a_{1,n-1}\\&\ddots&&&&&\\&&X-a_{i-1,i-1}&-a_{i-1,i}&-a_{i-1,i+1}&&-a_{i-1,n-1}\\&&-a_{i+1,i-1}&-a_{i+1,i}&X-a_{i+1,i+1}&&-a_{i+1,n-1}\\&&&&&\ddots&X-a_{n-1,n-1}\\-a_{n,1}&&&-a_{n,i}&&&-a_{n,n-1}\end{vmatrix}_{[n-1]}$.
En effectuant un développement selon la colonne $i$, on obtient une combinaison linéaire de déterminants de taille $n-2$, qui sont des polynômes de degrés $\le n-2$.

Propriété
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
Les valeurs propres de $u$ sont les racines du polynôme caractéristique de $u$.
Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
$\lambda$ valeur propre de $u$ $\iff \det(\lambda id_E-u)=0$
$\iff \tilde\chi_u(\lambda)=0$
$\iff \lambda$ racine de $\chi_u$ ❑

Remarque : • Tout endomorphisme de $\mathbb{C}^n$ admet au moins une valeur propre complexe.
• Tout endomorphisme de $\mathbb{R}^n$, **avec $n$ impair**, admet au moins une valeur propre réelle.

Définition
Soit $u$ un endomorphisme d'un $K$-espace vectoriel $E$ **de dimension finie**.
Soit $\lambda\in K$ une valeur propre de $u$.
On appelle **ordre de multiplicité de la valeur propre $\lambda$** l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique.

## L3 p. 11
Remarque : Une autre façon de définir l'ordre de multiplicité est la suivante :
$m_\lambda(u)=\max\{k\in[\![1;,n]\!] / (X-\lambda)^k \text{ divise } \chi_u(X)\}$.

Exemple 1.4.3. : En reprenant les exemples 1.4.1. et 1.4.2., déterminer les valeurs propres de $f$, puis de $g$ ainsi que leur ordre de multiplicité.
Exemple 1.4.4. : Soit $A=\begin{pmatrix}3&2&-2\\-1&0&1\\1&1&0\end{pmatrix}$ et $u$ l'endomorphisme canoniquement associé à $A$. Déterminer les valeurs propres de $u$ et leur ordre de multiplicité.

Remarque : • Puisqu'un polynôme de degré $n$ admet au maximum $n$ racines réelles (et exactement $n$ racines complexes comptées avec leur ordre de multiplicité), alors un endomorphisme d'un $K$-espace vectoriel de dimension $n$ admet au maximum $n$ valeurs propres deux à deux distinctes.
• Si le polynôme caractéristique $\chi_u$ est scindé sur $K$, et admet $p$ racines distinctes $\lambda_i$, d'ordre de multiplicité $m_{\lambda_i}$ pour $i\in[\![1;p]\!]$.
Alors $\chi_u(X)=\prod_{i=1}^p(X-\lambda_i)^{m_{\lambda_i}(u)}$.

Rappels : • On dit qu'un polynôme $P$ de $K[X]$ est scindé sur $K$ lorsqu'il existe $\lambda\in K$ et $(a_1;\dots;a_n)\in K^n$ (non nécessairement distincts !), tels que $P=\lambda\prod_{i=1}^n(X-a_i)$.
• Tous les polynômes sont scindés sur $\mathbb{C}$.
• Sur $\mathbb{R}$, que dire de $X^2+1$, $X^2+4X+4$, $X^4+1$ et $X^4-1$ ?

Propriété
Soit $E$ un $K$-espace vectoriel **de dimension finie** et $u$ un endomorphisme de $E$.
Soit $\lambda$ une valeur propre de $u$ et $m_\lambda$ son ordre de multiplicité.
Alors $1\le\dim E_\lambda(u)\le m_\lambda$.

Démonstration
Soit $E$ un $K$-espace vectoriel **de dimension finie $n$** et $u$ un endomorphisme de $E$.
Soit $\lambda$ une valeur propre de $u$ et $m_\lambda$ son ordre de multiplicité.
Soit $p=\dim(E_\lambda(u))$. Soit $B_\lambda=(e_1,\dots,e_p)$ une base de $E_\lambda(u)$
On a : $\forall i\in[\![1,p]\!]$, $u(e_i)=\lambda e_i$
On complète $B_\lambda$ en une base $B$ de $E$ et $Mat_B(u)=\begin{pmatrix}\lambda I_p&A\\0&B\end{pmatrix}$, $A\in M_{p,n-p}(K)$, $B\in M_{n-p}(K)$
polynôme caractéristique : $\det(Xid_E-u)=\begin{vmatrix}X-\lambda&-A\\0_{n-p,p}&XI_{n-p}-B\end{vmatrix}$
on développera successivement par rapport aux $P$ premières colonnes donc
$\det(Xid_E-u)=(X-\lambda)^p\times\det(XI_{n-p}-B)$ donc $(X-\lambda)^p$ divise $\chi_u(X)$
donc $\lambda$ est racine d'ordre AU MOINS $p$ donc $m_\lambda\ge p$
On a déjà vu que $p\ge1$ (car $E_\lambda(u)\neq\{0_E\}$)
(lignes pointillées restées vides) ❑

Remarque : Si $\lambda$ est une valeur propre simple du polynôme caractéristique $\chi_u(X)$, alors le sous-espace vectoriel propre associé est une droite vectorielle.

Exemple 1.4.5. : Soit $h:\mathbb{R}^3\to\mathbb{R}^3:(x;y;z)\mapsto(2x-y-z;2x+y-2z;3x-y-2z)$.
Calculer les valeurs propres de $h$ et déterminer les sous-espaces vectoriels propres associés.

## L3 p. 12
Résumé
Soit $E$ un $K$-espace vectoriel de dimension finie, $u$ un endomorphisme de $E$ et $\lambda\in K$.
$\lambda$ valeur propre de $u$ $\iff\exists x\in E$, $x\neq0$, $u(x)=\lambda x$.
$\iff\exists x\in E$, $x\neq0$, $\lambda\,id_E-u)(x)=0_E$.
$\iff\{x\in E/u(x)=\lambda x\}\neq\{0_E\}$.
$\iff Ker(\lambda id_E-u)\neq\{0_E\}$.
$\iff\lambda id_E-u$ non injective.
$\iff\lambda id_E-u$ non bijective. (en dimension finie)
$\iff\det(\lambda id_E-u)=0$.
$\iff\tilde\chi_u(\lambda)=0$.
$\iff\lambda$ racine de $\chi_u$.

1.5. Éléments propres d'une matrice

Définition
Soit $A\in M_n(K)$ et $\lambda\in K$.
• On dit que $\lambda$ est une valeur propre de $A$ s'il existe une matrice $X\in M_{n,1}(K)$ **non nulle** telle que : $AX=\lambda X$.
• L'ensemble des valeurs propres de la matrice $A$ est appelé spectre de $A$ et noté $Sp(A)$.

Remarque : Les valeurs propres de $A$ sont les valeurs propres de l'endomorphisme de $K^n$ canoniquement associé à $A$.
Soit $A\in M_n(K)$. Soit $u$ l'endomorphisme canoniquement associé à $A$.
Ainsi, $u: K^n\to K^n: t\mapsto u(t)$ avec $X=Mat_{\mathcal{B}0}(t)$, $AX=Mat_{\mathcal{B}0}(u(t))$.
On a donc $AX=\lambda X\iff u(t)=\lambda t$.

Définition : Vecteur propre d'une matrice
Soit $A\in M_n(K)$. Soit $X\in M_{n,1}(K)$ avec $X\neq0$.
La matrice $X$ est un **vecteur propre de $A$** s'il existe un scalaire $\lambda$ de $K$ tel que : $AX=\lambda X$.

Définition : Sous-espace vectoriel propre d'une matrice
Soit $A\in M_n(K)$. Soit $\lambda\in K$.
L'ensemble des vecteurs propres de la matrice $A$, associés à la valeur propre $\lambda$, est appelé **sous-espace vectoriel propre de $A$** et noté parfois $E_\lambda(A)$.
Autrement dit, $E_\lambda(A)=\{X\in M_{n,1}(K)/AX=\lambda X\}=Ker(\lambda I_n-A)=Ker(A-\lambda I_n)$.

**Toutes les propriétés énoncées sur les éléments propres d'un endomorphisme en dimension finie se transposent aux éléments propres des matrices carrées.**

Propriété
Soit $\lambda\in K$ et $A\in M_n(K)$. Les propositions suivantes sont équivalentes :
(i) $\lambda$ est une valeur propre de $A$.
(ii) $\lambda$ est une racine du polynôme caractéristique de $A$.
(iii) $\lambda$ est une valeur propre de $u$, l'endomorphisme de $K^n$ canoniquement associé à $A$.
(iv) $\lambda$ est une valeur propre de tout endomorphisme d'un $K$-espace vectoriel de dimension fini $n$ dont la matrice dans une base est $A$.

Propriété
Deux matrices semblables ont le même polynôme caractéristique.
Démonstration
Soit $A$ et $B$ deux matrices semblables de $M_n(K)$.
Alors il existe une matrice $P$ inversible telle que : $A=P^{-1}BP$
donc $\chi_A(X)=\det(XI_n-A)=\det(XP^{-1}I_nP-P^{-1}BP)$
$=\det(P^{-1}(XI_n-B)P)$
$=\det(P^{-1})\times\det(XI_n-B)\times\det(P)=\det(XI_n-B)=\chi_B(X)$
(annotation sous $\det(P^{-1})$ : $=\dfrac{1}{\det(P)}$) ❑

## L3 p. 13
Conséquence immédiate
Deux matrices semblables ont les mêmes valeurs propres avec les mêmes ordres de multiplicité.

Propriété (admise)
Soit $A\in M_n(K)$.
Alors le polynôme caractéristique de $A$ est égal au polynôme caractéristique de sa transposée $A^T$.

Conséquence immédiate
Une matrice et sa transposée ont le même spectre.

Propriété
Soit $E$ un $K$-espace vectoriel de dimension finie $n$, $\mathcal{B}$ une base de $E$ et $u$ un endomorphisme de $E$.
On note $A=Mat_{\mathcal{B}}(u)$.
Les propositions suivantes sont équivalentes :
(i) $x$ est un vecteur propre de $u$.
(ii) $X=Mat_{\mathcal{B}}(x)$ est un vecteur propre de $A$.

2. Diagonalisation
2.1. Endomorphisme diagonalisable

Définition : Endomorphisme diagonalisable
Soit $u$ un endomorphisme d'un $K$-espace vectoriel $E$ de dimension finie $n$ ($n\in\mathbb{N}^*$).
On dit que $u$ est **diagonalisable** s'il existe une base de $E$ dans laquelle la matrice de $u$ est diagonale.

Remarque : Une telle base est constituée de vecteurs propres de $u$ et n'est pas unique. On parle de base de diagonalisation.
Vocabulaire : « Diagonaliser un endomorphisme $u$ » consiste à trouver une base de diagonalisation. C'est-à-dire une base de vecteurs propres de $u$. On l'obtient par réunion de bases de chacun des sous-espaces vectoriels propres.

Exemple 2.1.1. : Soit $E$ un $K$-espace vectoriel de dimension finie $n$ ($\in\mathbb{N}^*\setminus\{1\}$). Soit $F$ et $G$ deux sous-espaces vectoriels supplémentaires dans $E$ de dimensions respectives $m$ et $n-m$ et $k\in K$.
Soit $h$ l'homothétie vectorielle de rapport $k$, $p$ le projecteur sur $F$ parallèlement à $G$ et $s$ la symétrie vectorielle par rapport à $F$ parallèlement à $G$. Justifier que $h$, $p$ et $s$ sont diagonalisables.

Théorème : Caractérisation 1 par les bases de vecteurs propres
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$u$ est **diagonalisable** si et seulement s'il existe une base de $E$ formée uniquement de vecteurs propres de $u$.

Démonstration à connaître par double implication
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$\Rightarrow$ Supposons que $u$ soit diagonalisable donc il existe une base $B=(e_1,\dots,e_n)$
telle que : $Mat_B(u)=diag(\lambda_1,\dots,\lambda_n)$ avec $\lambda_1,\dots,\lambda_n\in K$ (pas forcément distincts)
Donc $\forall i\in[\![1,n]\!]$, $u(e_i)=\lambda_ie_i$ donc $\forall i\in[\![1,n]\!]$, $e_i$ est un vecteur propre de $u$
$\Leftarrow$ Supposons qu'il existe une base $B=(e_1,\dots,e_n)$ avec $e_1,\dots,e_n$ vecteurs propres de $u$
Donc $\forall i\in[\![1,n]\!]$, $\exists\lambda_i\in K$, $u(e_i)=\lambda_ie_i$
Donc $Mat_B(u)=\begin{pmatrix}\lambda_1&&0\\&\ddots&\\0&&\lambda_n\end{pmatrix}$ donc $u$ est diagonalisable ❑

Théorème : Caractérisation 2 par les sous-espaces vectoriels propres
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$u$ est **diagonalisable** si et seulement si la somme (directe) des sous-espaces vectoriels propres de $u$ est égale à $E$.

## L3 p. 17
Conséquence
Tout endomorphisme d'un $\mathbb{C}$-espace vectoriel est trigonalisable.
Démonstration : Cela vient du théorème de d'Alembert-Gauss : tout polynôme à coefficients complexes est scindé sur $\mathbb{C}$. ❑

Propriété
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
Supposons que le polynôme caractéristique $\chi_u$ est scindé sur $K$.
C'est-à-dire que $\chi_u(X)=\prod_{i=1}^p(X-\lambda_i)^{m_{\lambda_i}(u)}$.
Alors $Tr(u)=\sum_{i=1}^pm_{\lambda_i}(u)\lambda_i$ et $\det(u)=\prod_{i=1}^p\lambda_i^{m_{\lambda_i}(u)}$.
Démonstration
Ces deux quantités ne dépendent pas de la base choisie.
On se place dans une base où la matrice de $u$ est triangulaire supérieure.
On a juste à lire les résultats sur la diagonale. ❑

Remarque : Cette propriété est vraie quand $u$ est diagonalisable.

3.2. Matrice trigonalisable

Définition : matrice trigonalisable
Soit $A\in M_n(K)$.
On dit que $A$ est **trigonalisable** si $A$ est semblable à une matrice triangulaire.
Autrement dit, s'il existe $P\in GL_n(K)$ et $T$ triangulaire, telles que $A=PTP^{-1}$.

Remarque : Une autre définition équivalente est de dire que $A$ est trigonalisable si l'endomorphisme canoniquement associé à $A$ est lui-même trigonalisable.
Remarque : Si $T$ est triangulaire, alors les coefficients diagonaux sont nécessairement les valeurs propres de $T$, avec leur multiplicité.
En effet, $\det(XI_n-T)=\prod_{i=1}^n(X-t_{i,i})$ où les $t_{i,i}$ sont les coefficients de la diagonale de $T$.

Théorème : Caractérisation par le polynôme caractéristique (admis)
Soit $A\in M_n(K)$.
$A$ est **trigonalisable** si et seulement si le polynôme caractéristique est scindé sur $K$.

Conséquence
Toute matrice de $M_n(\mathbb{C})$ est trigonalisable.

Exemple 3.2.1. : Montrer que $A=\begin{pmatrix}0&-1\\1&2\end{pmatrix}$ est trigonalisable, mais pas diagonalisable. Puis trigonaliser $A$.

Propriété
Soit $A\in M_n(K)$.
Supposons que le polynôme caractéristique $\chi_u$ est scindé sur $K$.
C'est-à-dire que $\chi_A(X)=\prod_{i=1}^p(X-\lambda_i)^{m_{\lambda_i}(A)}$.
Alors $Tr(A)=\sum_{i=1}^pm_{\lambda_i}(A)\lambda_i$ et $\det(A)=\prod_{i=1}^p\lambda_i^{m_{\lambda_i}(A)}$.

4. Applications : Puissances d'une matrice diagonalisable

Propriété
Soit $A$ une matrice **diagonalisable**. de $Mp(K)$ (ajout à la suite)
Alors $\exists P\in GL_p(K)$, $\exists D$ diagonale, $A=PDP^{-1}$.
Alors $\forall n\in\mathbb{N}$, $A^n=PD^nP^{-1}$.
Démonstration par récurrence
Soit $A$ une matrice **diagonalisable**.
Alors $\exists P\in GL_n(K)$, $\exists D$ diagonale, $A=PDP^{-1}$.

## L3 p. 21
$\iff\begin{cases}\lambda=0\\na_n=0\ \text{(rose sous }a_n\text{ : }\neq0)\\2a_2=0\\a_1=0\end{cases}\iff\lambda=0$ et $\deg(P)=0\iff\lambda=0$ et $P=a_0$

Exemple 1.4.1 :
$f:\mathbb{R}^3\to\mathbb{R}^3$, $\begin{pmatrix}x\\y\\z\end{pmatrix}\mapsto\begin{pmatrix}2x\\x+3y+z\\2x+8y+z\end{pmatrix}$ ; Base canonique de $\mathbb{R}^3$ : $B_0=(e_1,e_2,e_3)$
Notons $M=Mat_{B_0}(f)=\begin{pmatrix}2&0&0\\1&3&1\\2&8&1\end{pmatrix}$ ; polynôme caractéristique de $u$ : $\chi_f(X)=\det(Xid_E-f)=\det(XI_3-M)$
or $XI_3-M=\begin{pmatrix}X-2&0&0\\-1&X-3&-1\\-2&-8&X-1\end{pmatrix}$
donc $\det(XI_3-M)=(X-2)\begin{vmatrix}X-3&-1\\-8&X-1\end{vmatrix}=(X-2)[(X-1)(X-3)-8]=(X-2)[X^2-4X-5]$
donc $\chi_u(X)=(X-2)(X-5)(X+1)=(X-2)(X-5)(X+1)$

Exemple 1.4.2 :
$g:\mathbb{R}^3\to\mathbb{R}^3$, $(x;y;z)\mapsto(-y+z;x-z;z)$ ; Soit $M=Mat_{B_0}(g)=\begin{pmatrix}0&-1&1\\1&0&-1\\0&0&1\end{pmatrix}$
$XI_3-M=\begin{pmatrix}X&1&-1\\-1&X&1\\0&0&X-1\end{pmatrix}$
donc $\det(XI_3-M)\underset{\text{dvp }L_3}{=}(X-1)\begin{vmatrix}X&1\\-1&X\end{vmatrix}=(X-1)[X^2+1]=(X-1)(X+i)(X-i)$
donc $\chi_u(X)=(X-1)(X+i)(X-i)$
le degré du polynôme caractéristique → taille de la matrice

## L3 p. 22
Exemple 1.4.3 :
1) $\chi_f(X)=(X-2)(X-5)(X+1)$ donc $Sp(f)=\{-1;2;5\}$, 3 racines simples
notations : $m_{-1}(f)=1$ ; $m_2(f)=1$ ; $m_5(f)=1$
2) $\chi_g(X)=(X-1)(X^2+1)$ donc $Sp(g)=\{1\}$ dans $\mathbb{R}$ ; 1 est racine simple ; $=\{1;i;-i\}$ dans $\mathbb{C}$

Exemple 1.4.4 :
$A=\begin{pmatrix}3&2&-2\\-1&0&1\\1&1&0\end{pmatrix}$ ; $u$ endomorphisme canoniquement associé à $A$
Rappel : $u:\mathbb{R}^3\to\mathbb{R}^3$, $\begin{pmatrix}x\\y\\z\end{pmatrix}\mapsto\begin{pmatrix}3x+2y-2z\\-x+z\\x+y\end{pmatrix}$
$\det(XI_3-A)=\begin{vmatrix}X-3&-2&2\\1&X&-1\\-1&-1&X\end{vmatrix}\underset{C_1\leftarrow C_1-C_2}{=}\begin{vmatrix}X-1&-2&2\\1-X&X&-1\\0&-1&X\end{vmatrix}\underset{L_2\leftarrow L_2+L_1}{=}\begin{vmatrix}X-1&-2&2\\0&X-2&1\\0&-1&X\end{vmatrix}$
$\underset{\text{dvp }C_1}{=}(X-1)\begin{vmatrix}X-2&1\\-1&X\end{vmatrix}=(X-1)[(X-2)X+1]=(X-1)[X^2-2X+1]=(X-1)(X-1)^2=(X-1)^3$
donc $Sp(u)=\{1\}$ et $m_1(u)=3$
vecteurs propres associés à 1, on résout $u(a)=1a$ avec $a=\begin{pmatrix}x\\y\\z\end{pmatrix}\in\mathbb{R}^3$
$u(a)=a\iff\begin{cases}3x+2y-2z=x\\-x+z=y\\x+y=z\end{cases}\iff\{x+y-z=0\iff a\in Vect\left(\begin{pmatrix}1\\1\\2\end{pmatrix};\begin{pmatrix}0\\1\\1\end{pmatrix}\right)$
Remarque : au lieu de résoudre $u(a)=a$, on résout $a-u(a)=0_{\mathbb{R}^3}$ ie $(1id_E-u)(a)=0$ en utilisant la matrice $XI_3-A$ (avec $X=1$)
mieux ! on résout $AY=1Y$ ou $Y-AY=0$ ou $(I_3-A)Y=0$ ou $(I_3-A)Y=0$
avec $Y=\begin{pmatrix}x\\y\\z\end{pmatrix}\in M_{3,1}(\mathbb{R})$, on a $I_3-A=\begin{pmatrix}-2&-2&2\\1&1&-1\\-1&-1&1\end{pmatrix}$ (colonnes $C_1,C_2,C_3$)
$a=xe_1+ye_2+ze_3$ ($(e_1;e_2;e_3)$ base cano de $\mathbb{R}^3$)
donc $(id_E-u)(a)=x\underbrace{(id_E-u)(e_1)}_{C_1}+y\underbrace{(id_E-u)(e_2)}_{C_2}+z\underbrace{(id_E-u)(e_3)}_{C_3}=0$
on cherche $x,y,z$ tq $xC_1+yC_2+zC_3=0$, on cherche des combinaisons linéaires nulles des 3 colonnes
$C_1=-C_3$ donc $C_1+C_3=0$ ; $1C_1+0C_2+1C_3=0$
$\dim E_1(u)=\dim Ker(id_E-u)=\dim Ker(I_3-A)=\dim\mathbb{R}^3-\dim(Im(I_3-A))=\dim\mathbb{R}^3-rg(I_3-A)$
or $rg(I_3-A)=rg\begin{pmatrix}-2&-2&2\\1&1&-1\\-1&-1&1\end{pmatrix}\underset{C_3\leftarrow C_3+C_1,\ C_2\leftarrow C_2-C_1}{=}rg\begin{pmatrix}-2&0&0\\1&0&0\\-1&0&0\end{pmatrix}=1$
donc $\dim E_1(u)=2$

## L3 p. 23
Exemple 1.4.5 :
$h:\mathbb{R}^3\to\mathbb{R}^3$, $\begin{pmatrix}x\\y\\z\end{pmatrix}\mapsto\begin{pmatrix}2x-y-z\\2x+y-2z\\3x-y-2z\end{pmatrix}$
$\det(XI_3-M)=\begin{vmatrix}X-2&1&1\\-2&X-1&2\\-3&1&X+2\end{vmatrix}\underset{C_1\leftarrow C_1+C_3}{=}\begin{vmatrix}X-1&1&1\\0&X-1&2\\X-1&1&X+2\end{vmatrix}=\begin{vmatrix}X-1&1&1\\0&X-1&2\\0&0&X+1\end{vmatrix}$
$=(X-1)\begin{vmatrix}X-1&2\\0&X+1\end{vmatrix}=(X-1)[(X-1)(X+1)]=(X-1)^2(X+1)$
dc $Sp(h)=\{1;-1\}$ et $m_{-1}(h)=2$, $m_1(h)=1$

Exemple 2.1.1 :
$E$ $K$ev ; $\dim E=n\in\mathbb{N}^*\setminus\{1\}$
$F$ et $G$ deux sev de $G$ ; $F\oplus G=E$ ; $\dim F=m\in[\![1;n-1]\!]$ ; $\dim G=n-m$ ; $F\neq\{0_E\}$, $G\neq E$ ; $G\neq\{0_E\}$, $F\neq E$
1. $h:E\to E$, $x\mapsto Kx$, $K\in K$ ; $h=K\times id_E$ ; Soit $B$ une base quelconque de $E$ : $Mat_B(h)=KI_n=diag(K,\dots,K)$ donc $h$ est diagonalisable
2. $p:E\to E$, $x\mapsto x_F$ ($=x_F+x_G$, $x_F\in F$, sous $x_G$ est écrit « $\in F$ »)
$p$ projecteur sur $F$ // à $G$ (rose : ensemble des vecteurs invariants de $p$)
Soit $B_F$ une base de $F$ : $B_F=(f_1,\dots,f_m)$
Soit $B_G$ une base de $G$ : $B_G=(g_{m+1},\dots,g_m)$
et $B=B_F\cup B_G$ une base adaptée à la décomposition en somme directe
$Mat_B(p)=\begin{pmatrix}I_m & 0\\0 & 0\end{pmatrix}$ (blocs : diagonale de 1 puis diagonale de 0 ; lignes $B_F$, $B_G$ ; colonnes $p(B_F)$, $p(B_G)$)
Rappel : $F=E_1(p)=Ker(id_E-p)$ et $G=E_0(p)=Ker(p)$ donc $p$ est diagonalisable
3. $s:E\to E$, $x\mapsto x_F-x_G$ ; $s$ : symétrie vectorielle par rapport à $F$ // à $G$ (rose : ensemble de vecteurs invariants de $s$)
$Mat_B(s)=\begin{pmatrix}I_m&0\\0&-I_{n-m}\end{pmatrix}$ (lignes $B_F$, $B_G$ ; colonnes $s(B_F)$, $s(B_G)$) $=diag(\underbrace{1;\dots;1}_{m};\underbrace{-1;\dots;-1}_{n-m})$ donc $s$ est diagonalisable
Rappel : $F=E_1(s)=Ker(id_E-s)=Ker(s-id_E)$ et $G=E_{-1}(s)=Ker(-id_E-s)=Ker(s+id_E)$

## L4 p. 4
## B – Polynôme caractéristique d'un endomorphisme

On suppose désormais $E$ de dimension finie. Les notions de rang et déterminant pourront donc être employées.
$$\begin{aligned}\lambda\text{ valeur propre de }u&\iff\exists x\neq0_E,\ u(x)=\lambda x\\&\iff\mathrm{Ker}(u-\lambda\mathrm{id}_E)\neq\{0_E\}\\&\iff u-\lambda\mathrm{id}_E\text{ non injective}\\&\iff u-\lambda\mathrm{id}_E\text{ non bijective (dimension finie)}\\&\iff\det(u-\lambda\mathrm{id}_E)=0\iff\det(\lambda\mathrm{id}_E-u)=0\end{aligned}$$
La détermination de l'ensemble des valeurs propres d'un endomorphisme en dimension finie peut donc « en théorie » se ramener à un simple calcul de déterminant et à une recherche de racines d'un certain polynôme.

Commençons par définir le polynôme caractéristique d'une matrice. La définition donnée nous oblige à travailler avec des matrices à coefficients dans le corps des fractions $\mathbb K(X)$. La théorie du déterminant exposée sur le corps $\mathbb K$ reste valable dans $\mathbb K(X)$.

**Théorème / Définition 6.8 : Polynôme caractéristique d'une matrice**
Soit $M\in\mathcal M_n(\mathbb K)$. On appelle polynôme caractéristique de $M$ et on note généralement $\chi_M$ le polynôme $\chi_M=\det(XI_n-M)$.

**Démonstration**
$$\chi_M=\det(XI_n-M)=\begin{vmatrix}X-m_{1,1}&-m_{1,2}&\cdots&-m_{1,n}\\-m_{2,1}&X-m_{2,2}&\ddots&\vdots\\\vdots&\ddots&\ddots&-m_{n-1,n}\\-m_{n,1}&\cdots&m_{n,n-1}&X-m_{n,n}\end{vmatrix}=\sum_{\sigma\in\mathfrak S_n}\epsilon(\sigma)\prod_{i=1}^n(X\delta_{\sigma(i),i}-m_{\sigma(i),i})\in\mathbb K[X].\ ∎$$

Le polynôme caractéristique est un invariant de similitude.

**Proposition 6.9**
Soient $A,B\in\mathcal M_n(\mathbb K)$. Si $A$ et $B$ sont semblables, alors $\chi_A=\chi_B$.

**Démonstration**
Soient $A,B\in\mathcal M_n(\mathbb K)$ et $P\in GL_n(\mathbb K)$ telles que $B=P^{-1}AP$. Alors,
$$\chi_B=\det(XI_n-B)=\det(XI_n-P^{-1}AP)=\det(P^{-1})\det(XI_n-A)\det(P)=\chi_A$$

**Définition 6.10 : Polynôme caractéristique d'un endomorphisme**
Soit $u\in\mathcal L(E)$, où $E$ est un $\mathbb K$-espace vectoriel de dimension finie. On appelle polynôme caractéristique de $u$ et on note généralement $\chi_u$ le polynôme caractéristique de toute matrice représentative.

**Théorème 6.11**
Soit $u\in\mathcal L(E)$. $\lambda$ est valeur propre de $u$ si et seulement si $\lambda$ est racine de $\chi_u$.

**Exemple**
Soit $u$ définie sur $\mathbb R^3$ par $u(x,y,z)=(2y-z,3x-2y,-2x+2y+z)$. Déterminons ses éléments propres.
En notant $M$ la matrice de $u$ dans la base canonique, il vient $M=\begin{bmatrix}0&2&-1\\3&-2&0\\-2&2&1\end{bmatrix}$.
Après quelques calculs, $\mathrm{Sp}(M)=\{1,2,-4\}$ puis $E_1=\mathrm{Vect}((1,1,1))$, $E_2=\mathrm{Vect}((4,3,-2))$ et $E_{-4}=\mathrm{Vect}((2,-3,2))$.
Notons que l'on obtient par concaténation une base de $\mathbb R^3$. Quelle est la matrice de $u$ dans cette base ?

Remarquons que $0\in\mathrm{Sp}(M)$ si et seulement si $\det(M)=0$, c'est-à-dire si et seulement si $M$ n'est pas inversible.
Notons aussi que par invariance du déterminant par transposition, pour tout $M\in\mathcal M_n(\mathbb K)$, $\mathrm{Sp}(M)=\mathrm{Sp}(M^\top)$.

## L4 p. 5
**Exercice 2**
Soient $M\in\mathcal M_n(\mathbb C)$ et $\alpha\in\mathbb C$ tels que pour tout $j\in⟦1,n⟧$, $\sum_{i=1}^n m_{i,j}=\alpha$. Montrer que $\alpha\in\mathrm{Sp}(M)$.

**Théorème 6.12 : Propriétés du polynôme caractéristique**
Soit $M\in\mathcal M_n(\mathbb K)$. Le polynôme $\chi_M=\det(XI_n-M)$ est de degré $n$ et unitaire. De plus,
$$\chi_M=X^n-\mathrm{Tr}(M)X^{n-1}+\cdots+(-1)^n\det(M)$$

**Démonstration**
Rappelons que,
$$\chi_u=\det(XI_n-M)=\sum_{\sigma\in\mathfrak S_n}\epsilon(\sigma)\prod_{i=1}^n(X\delta_{\sigma(i),i}-m_{\sigma(i),i})$$
où l'on a noté $\delta_{i,j}$ le symbole de Kronecker.
- Comme annoncé, $\chi_u$ est bien un polynôme, de degré au plus $n$.
- Mais à y regarder de plus près, le seul terme de degré $n$ apparaît dans la somme lorsque pour tout $i$ compris entre 1 et $n$, $\sigma(i)=i$, c'est-à-dire lorsque $\sigma=\mathrm{id}$. Comme $\epsilon(\mathrm{id})=1$, le terme correspondant dans la somme est $\prod_{i=1}^n(X-m_{i,i})$. $\chi_u$ est donc de degré $n$ et unitaire.
- Aucun terme de la forme $\prod_{i=1}^n(X\delta_{\sigma(i),i}-m_{\sigma(i),i})$ ne peut être de degré $n-1$. Il faudrait pour cela que la permutation $\sigma$ fixe exactement $n-1$ valeurs, sans fixer la dernière. La seule contribution de degré $n-1$ provient donc du développement du terme $\prod_{i=1}^n(X-m_{i,i})=X^n-(m_{1,1}+m_{2,2}+\cdots+m_{n,n})X^{n-1}+\cdots$. On retrouve bien l'opposé de la trace de $M$.
- Le terme constant s'obtient en calculant $\chi_u(0)=\sum_{\sigma\in\mathfrak S_n}\epsilon(\sigma)\prod_{i=1}^n(-m_{\sigma(i),i})=(-1)^n\det(M)$. ∎

Quel est le nombre de racines de $\chi_u$ donc de valeurs propres de $u$ ?

**Proposition 6.13**
- Si $E$ est un $\mathbb C$-e.v. de dimension $n$ alors $u\in\mathcal L(E)$ admet exactement $n$ valeurs propres, comptées avec leur ordre de multiplicité.
- Lorsque $E$ est un $\mathbb R$-e.v. de dimension $n$, $u\in\mathcal L(E)$ en admet au plus $n$.

**Exemple**
Soit $A=\begin{bmatrix}0&1\\-1&0\end{bmatrix}$. $\chi_A=\begin{vmatrix}X&-1\\1&X\end{vmatrix}=X^2+1$. Dès lors, $\mathrm{Sp}_{\mathbb C}(A)=\{\pm i\}$ et $\mathrm{Sp}_{\mathbb R}(A)=\varnothing$.

Plus généralement, pour deux corps $\mathbb K$ et $\mathbb K'$ tels que $\mathbb K\subset\mathbb K'$, $\mathrm{Sp}_{\mathbb K}(u)\subset\mathrm{Sp}_{\mathbb K'}(u)$.

**Définition 6.14 : Ordre de multiplicité**
On appelle ordre de multiplicité de la valeur propre $\lambda$ de $u$, l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique de $u$.

Rappelons que $\alpha$ est une racine de $P\in\mathbb K[X]$ d'ordre de multiplicité $p$ si et seulement si une des deux propriétés équivalentes suivantes est vérifiée :
(i) Il existe $Q\in\mathbb K[X]$ tel que $P=(X-\alpha)^pQ$ ; (ii) $P(\alpha)=P'(\alpha)=\cdots=P^{(p-1)}(\alpha)=0$.

**Exemple**
$\chi_u=(X-1)(X-2)^2$ alors 1 est valeur propre simple de $u$ et 2 valeur propre double.

## L4 p. 6
**Proposition 6.15**
Si $M\in\mathcal M_n(\mathbb R)$, deux valeurs propres complexes conjuguées de $M$ ont même ordre de multiplicité.

**Proposition 6.16**
Soient $u\in\mathcal L(E)$ et $F$ un sous-espace vectoriel de $E$ stable par $u$.
Alors, le polynôme caractéristique de l'endomorphisme induit $\chi_{u_{|F}}$ divise $\chi_u$.

**Démonstration**
Considérons une base $\mathcal B$ de $F$ que l'on complète en une base $\mathcal B'$ de $E$. En posant $n=\dim(E)$ et $p=\dim(F)$,
$$\mathrm{Mat}_{\mathcal B'}(u)=\begin{bmatrix}\mathrm{Mat}_{\mathcal B}(u_{|F})&B\\0&C\end{bmatrix}\quad\text{et donc,}\quad\chi_M=\begin{vmatrix}XI_p-\mathrm{Mat}_{\mathcal B}(u_{|F})&-B\\0&XI_{n-p}-C\end{vmatrix}$$
C'est un déterminant triangulaire par blocs. Ainsi, $\chi_u=\chi_{u_{|F}}\times\det(XI_{n-p}-C)$, donc $\chi_{u_{|F}}\mid\chi_u$. ∎

**Théorème 6.17**
Soit $\lambda$ une valeur propre de $u$ d'ordre de multiplicité $m(\lambda)$. Alors, $1\leqslant\dim(\mathrm{Ker}(u-\lambda\mathrm{id}_E))=\dim E_\lambda\leqslant m(\lambda)$.

**Démonstration**
Soit $\lambda$ une valeur propre de $u$. Posons $p=\dim(E_\lambda)$.
- Il existe $x\neq0_E$ tel que $u(x)=\lambda x$. Comme $E_\lambda\neq\{0_E\}$, $p\geqslant1$.
- De plus, $E_\lambda(u)$ est stable par $u$. L'endomorphisme induit par $u$ a pour matrice $\lambda I_p$, dans n'importe quelle base. Son polynôme caractéristique est $(X-\lambda)^p$.
  En vertu du lemme précédent, $(X-\lambda)^p$ divise $\chi_u$, ce qui nous assure que $p\leqslant m(\lambda)$. ∎

**Corollaire 6.18**
Si $\lambda$ est racine simple, alors $\mathrm{Ker}(u-\lambda\mathrm{id}_E)$ est de dimension 1.

**Exemple**
Si $M=\begin{bmatrix}0&2&-1\\3&-2&0\\-2&2&1\end{bmatrix}$, $\mathrm{Sp}(M)=\{1,2,-4\}$. Les sous-espaces propres de $M$ sont donc des droites vectorielles.

**Exercice 3**
Soit $A\in\mathcal M_n(\mathbb K)$.
(i) Comparer les polynômes caractéristiques de $A$ et $2A$. Que dire si $A$ et $2A$ sont semblables ?
(ii) On suppose que $A\in GL_n(\mathbb K)$. Comparer les polynômes caractéristiques de $A$ et $A^{-1}$, de $A$ et $\mathrm{Com}(A)$.

## II | Diagonalisation d'un endomorphisme

Par la suite, $u$ désignera toujours un endomorphisme du $\mathbb K$-espace vectoriel $E$ de dimension finie $n$.

**Définition 6.19 : Diagonalisabilité d'un endomorphisme**
L'endomorphisme $u$ est dit diagonalisable s'il existe une base de $E$ dans laquelle sa matrice est diagonale.

Dans une telle base, la matrice de $u$ est de la forme $\begin{bmatrix}\lambda_1&&\\&\ddots&\\&&\lambda_n\end{bmatrix}$ avec $\lambda_i$ valeur propre de $u$.
Diagonaliser un endomorphisme, c'est déterminer une base de $E$ constituée de vecteurs propres de $u$.

Quelques remarques :
- Les $\lambda_i$ apparaissent dans la matrice précédente autant de fois que leur ordre de multiplicité.
- La matrice de $u$ dans une base quelconque est alors semblable à une matrice diagonale.

## L4 p. 7
**Exemples**
$\mathrm{id}_E$ est diagonalisable ; un projecteur est diagonalisable.

**Définition 6.20 : Diagonalisabilité d'une matrice**
Par analogie, une matrice est dite diagonalisable si elle est semblable à une matrice diagonale.

**Rappel** : Deux matrices semblables ont même trace, même déterminant et même polynôme caractéristique donc mêmes valeurs propres.

Attention, une matrice (ou un endomorphisme) n'est pas toujours diagonalisable ! De plus, l'ensemble des matrices (ou des endomorphismes) diagonalisables n'est pas stable par addition, ni par composition.

**Exemple**
Soit $M=\begin{bmatrix}0&1\\0&0\end{bmatrix}$. Clairement, $\mathrm{Sp}(M)=\{0\}$. Si $M$ était diagonalisable, $M=P\times\begin{bmatrix}0&0\\0&0\end{bmatrix}\times P^{-1}=\begin{bmatrix}0&0\\0&0\end{bmatrix}$. Absurde !
Remarquons par ailleurs que $E_0(M)=\mathrm{Vect}\left(\begin{bmatrix}1\\0\end{bmatrix}\right)$.

À quelle condition un endomorphisme est-il diagonalisable ? De façon grossière, il faut et il suffit qu'il admette *suffisamment* de vecteurs propres pour pouvoir former une base de $E$ et ainsi construire une matrice diagonale. C'est exactement ce qu'expriment les théorèmes suivants. Mais rappelons auparavant que :
$$\begin{aligned}E=\bigoplus_{i=1}^pF_i&\overset{\text{déf.}}{\iff}\forall x\in E\ \ \exists!(x_1,\dots,x_p)\in F_1\times\cdots\times F_p\quad x=x_1+\cdots+x_p\\&\overset{\text{prop}}{\iff}\text{la concaténation de bases de }F_1,\dots,F_p\text{ est une base de }E\\&\overset{\text{prop}}{\iff}\sum_{i=1}^pF_i\text{ est directe et }\dim(E)=\sum_{i=1}^p\dim(F_i)\end{aligned}$$

**Théorème 6.21 : Condition nécessaire et suffisante de diagonalisabilité (1)**
L'endomorphisme $u$ est diagonalisable si et seulement si $E=\bigoplus_{\lambda\in\mathrm{Sp}(u)}E_\lambda$.

**Démonstration**
Raisonnons par double implication :
- $\Longleftarrow$ Soit $(e_1,\dots,e_n)$ une base de $E$ obtenue par concaténation de bases des sous-espaces $E_\lambda$. Par définition, $u(e_i)=\lambda_ie_i$ donc la matrice représentative de $u$ dans cette base est diagonale.
- $\Longrightarrow$ Réciproquement, si $(e_1,\dots,e_n)$ est une base de vecteurs propres de $u$, tout vecteur de $E$ s'écrit bien comme combinaison linéaire d'éléments des sous-espaces propres $E_{\lambda_i}$. Par ailleurs, cette décomposition est unique puisque ces sous-espaces sont en somme directe (cf. section I). ∎

**Corollaire 6.22**
L'endomorphisme $u$ est diagonalisable si et seulement si $\dim(E)=\sum_{\lambda\in\mathrm{Sp}(u)}\dim(E_\lambda)$.

**Théorème 6.23 : Condition nécessaire et suffisante de diagonalisabilité (2)**
L'endomorphisme $u$ est diagonalisable ssi $\chi_u$ est scindé **et** pour tout $\lambda\in\mathrm{Sp}(u)$, $\dim E_\lambda=m(\lambda)$.

## L5 p. 2
Maths en PT*                                                                               Année 2026 - 2027



Définition 2. (sous-espace propre) Soit λ une valeur propre de f .

      On appelle sous-espace propre de f associé à la valeur propre λ, le s.e.v. de E défini par

                             Eλ (f ) = Ker(λidE − f ) = {u ∈ E | f (u) = λu}.




Remarque : λ est valeur propre de f ssi Ker(λidE − f ) ̸= {0E } ssi λidE − f n’est pas injectif.


Cas particuliers : E0 (f ) = Ker(f ), E−1 (f ) = Ker(idE + f ), E1 (f ) = Ker(idE − f ).


Exercice 2. Déterminer les valeurs propres et sous-espaces propres de $f : P \in \mathbb{K}[X] \longmapsto XP'$.




Théorème 2. (somme de sous-espaces propres)            Une somme finie de sous-espaces propres

      de f associés à des valeurs propres deux à deux distinctes est directe.




Corollaire 1. (famille de vecteurs propres)         Toute famille de vecteurs propres

      de f associés à des valeurs propres deux à deux distinctes est libre.




Exercice 3. Soit $f_i : x \longmapsto e^{\lambda_i x}$, avec $\lambda_1 < \lambda_2 < \cdots < \lambda_n$.
En considérant l’application $D : f \in C^\infty(\mathbb{R}) \longmapsto f'$, montrer que $(f_1, \ldots, f_n)$ est libre.


Pour tout ce qui suit, E est un K-espace vectoriel de dimension finie n = dim(E) ≥ 1.



1.2    Recherche des éléments propres en dimension finie



Théorème 3. (et définition - polynôme caractéristique)

      La fonction $x \longmapsto \det(x\,id_E - f)$ est polynomiale, unitaire, de degré $n = \dim(E)$.

      On appelle polynôme caractéristique de f le polynôme $\chi_f(X) = \det(X\,id_E - f)$.



Cas particulier : Si dim(E) = 2 alors $\chi_f(X) = X^2 - tr(f)X + \det(f)$.


Lycée Jean Perrin                                 Page 2/8                                         Marseille

## L5 p. 3
Théorème 4. (et définition - racines du polynôme caractéristique)

On appelle spectre de $f$ l'ensemble des valeurs propres de $f$ dans $\mathbb{K}$, noté $Sp(f)$.

Les valeurs propres de $f$ sont les racines du polynôme caractéristique de $f$ :
$$\lambda \in Sp(f) \iff \chi_f(\lambda) = \det(\lambda id_E - f) = 0.$$

On appelle multiplicité d'une valeur propre $\lambda$ de $f$, sa multiplicité comme racine de $\chi_f(X)$.

Remarque : $\lambda \in Sp(f)$ est de multiplicité $m_\lambda$ ssi $\chi_f(X) = (X-\lambda)^{m_\lambda} Q(X)$, $Q \in \mathbb{K}[X]$ et $Q(\lambda) \neq 0$.

Si $\mathbb{K} = \mathbb{C}$, $f$ possède exactement $n = \dim(E)$ valeurs propres (complexes) comptées avec multiplicité :
$$\chi_f(X) = \prod_{\lambda \in Sp(f)} (X-\lambda)^{m_\lambda} \text{ est scindé et } \sum_{\lambda \in Sp(f)} m_\lambda = \deg(\chi_f(X)) = n.$$

Si $\mathbb{K} = \mathbb{R}$, $f$ possède $m \le n = \dim(E)$ valeurs propres (réelles) comptées avec multiplicité.

Propriété 1. (de la multiplicité d'une valeur propre)

Si $\lambda \in Sp(f)$ est de multiplicité $m_\lambda$ alors on a : $1 \le \dim(E_\lambda(f)) \le m_\lambda$.

En particulier, si $\lambda$ est une valeur propre **simple** de $f$ alors on a : $\dim(E_\lambda(f)) = 1$.

Définition 3. (éléments propres d'une matrice carrée) Soit $A \in M_n(\mathbb{K})$.

1. $\lambda \in \mathbb{K}$ est une valeur propre de $A$ ssi il existe $X \in \mathbb{K}^n$ **non nul** tel que $AX = \lambda X$.

   Dans ce cas, on dit que $X$ est un vecteur propre de $A$ associé à la valeur propre $\lambda$.

2. Le spectre de $A$ est l'ensemble des valeurs propres de $A$ dans $\mathbb{K}$, noté $Sp(A)$.

   Le sous-espace propre de $A$ associé à $\lambda \in Sp(A)$ est le s.e.v. $E_\lambda(A) = Ker(\lambda I_n - A)$.

3. Le polynôme caractéristique de $A$ est le polynôme $\chi_A(X) = \det(XI_n - A) \in \mathbb{K}[X]$.

   La multiplicité de $\lambda \in Sp(A)$ est sa multiplicité comme racine de $\chi_A(X)$.

Remarque : Les éléments propres et le polynôme caractéristique de $A$ sont ceux de l'endomorphisme $f$ de $\mathbb{K}^n$ canoniquement associé à $A$. Ils vérifient les résultats précédents et, si $\lambda \in Sp(A)$, par le théorème du rang, on a (encadré) :
$$\dim(E_\lambda(A)) = n - rg(\lambda I_n - A).$$

## L5 p. 4
Exercice 4. Soit $f$ l'endomorphisme de $\mathbb{R}^3$ défini par $f(x,y,z) = (2y - z,\ 3x - 2y,\ -2x + 2y + z)$.

1. Déterminer ses éléments propres (valeurs propres, sous-espaces propres).
2. En déduire une base $\mathcal{B}$ de $\mathbb{R}^3$ formée de vecteurs propres de $f$. Donner $D = Mat_{\mathcal{B}}(f)$.
3. Expliciter $u_n, v_n, w_n$ vérifiant $(u_0,v_0,w_0) = (1,0,0)$ et $(u_{n+1},v_{n+1},w_{n+1}) = f(u_n,v_n,w_n)$.

Application : (quelques cas particuliers, à savoir)

1. $0 \in Sp(A) \iff \det(A) = 0 \iff \dim(Ker(A)) \ge 1 \iff rg(A) \le n-1$.
2. Si la somme des coefficients de chaque ligne est égale à $\lambda$ alors $\lambda \in Sp(A)$ et $\begin{pmatrix}1\\ \vdots\\ 1\end{pmatrix} \in E_\lambda(A)$.
3. Si $A = (a_{i,j})_{1\le i,j\le n}$ est triangulaire alors $\chi_A(X) = \prod_{i=1}^n (X - a_{i,i})$ et $Sp(A) = \{a_{1,1}, \ldots, a_{n,n}\}$.

Propriété 2. (cas des matrices semblables) Si $A$ et $B$ sont des matrices semblables alors elles ont le même polynôme caractéristique et donc les mêmes valeurs propres avec mêmes multiplicités.

Exercice 5. Montrer que $A = \begin{pmatrix}3&-1&1\\2&0&1\\1&-1&2\end{pmatrix}$ et $B = \begin{pmatrix}1&0&0\\0&2&1\\0&0&2\end{pmatrix}$ sont semblables.

⚠ (panneau d'attention) **Deux matrices ayant le même polynôme caractéristique ne sont pas nécessairement semblables.**

2 Réduction d'un endomorphisme

2.1 Diagonalisation d'un endomorphisme

Définition 4. (endomorphisme diagonalisable)

On dit que $f$ est diagonalisable ssi il existe une base $\mathcal{B}$ de $E$ telle que $Mat_{\mathcal{B}}(f)$ est diagonale.

Autrement dit, $f$ est diagonalisable ssi il existe une base $\mathcal{B}$ de $E$ de vecteurs propres de $f$.

Remarque : Si $Mat_{\mathcal{B}}(f) = diag(\lambda_1, \cdots, \lambda_n)$, alors les $\lambda_i$ sont les valeurs propres de $f$ comptées avec multiplicité et $\mathcal{B}$ est une base de $E$ de vecteurs propres de $f$ associés à $\lambda_1, \cdots, \lambda_n$ respectivement.

## L6 p. 5
cours ?

## 2. Polynôme caractéristique

Comment trouver les valeurs propres d'une matrice parmi tous les éléments de $\mathbb{K}$ ?

### 2.1. Caractérisation des valeurs propres

Voici le résultat fondamental pour déterminer les valeurs propres.

**Proposition 1.**
Soient $A\in M_n(\mathbb{K})$ et $\lambda\in\mathbb{K}$. Alors :
$$\lambda\text{ est une valeur propre de }A\iff\det(A-\lambda I_n)=0.$$

Rappel : $I_n$ est la matrice identité de taille $n\times n$ ; quel que soit le vecteur $X\in\mathbb{K}^n$, $I_n\cdot X=X$.

*Démonstration.*
$$\begin{aligned}
\lambda\text{ est une valeur propre de }A&\iff\exists X\in\mathbb{K}^n\setminus\{0\},\quad AX=\lambda X\\
&\iff\exists X\in\mathbb{K}^n\setminus\{0\},\quad(A-\lambda I_n)X=0\\
&\iff\operatorname{Ker}(A-\lambda I_n)\neq\{0\}\\
&\iff A-\lambda I_n\text{ n'est pas injective}\\
&\iff A-\lambda I_n\text{ n'est pas inversible}\\
&\iff\det(A-\lambda I_n)=0.\qquad\square
\end{aligned}$$

### 2.2. Polynôme caractéristique

Nous transformons la caractérisation précédente en un outil pratique :

**Définition 2.**
Soit $A\in M_n(\mathbb{K})$. Le **polynôme caractéristique** de $A$ est
$$\boxed{\chi_A(X)=\det(A-XI_n).}$$

La proposition 1 devient alors :
$$\boxed{\lambda\text{ valeur propre de }A\quad\iff\quad\chi_A(\lambda)=0}$$

**Remarque.**
- La matrice $A-XI_n$ est à coefficients dans $\mathbb{K}[X]$, donc son déterminant $\chi_A(X)$ appartient à $\mathbb{K}[X]$.
- On notera aussi souvent $\chi_A(\lambda)=\det(A-\lambda I_n)$ comme un polynôme en $\lambda$, plutôt que $\chi_A(X)$.
- Pour tout $\lambda\in\mathbb{K}$, $\det(\lambda I_n-A)=(-1)^n\chi_A(\lambda)$.

La matrice $A$ étant de taille $n\times n$, alors le polynôme caractéristique de $A$ est un polynôme de degré $n$. Cela conduit aux propriétés suivantes :

**Corollaire 1.**
- Soit $A\in M_n(\mathbb{K})$. Alors $A$ admet au plus $n$ valeurs propres.
- Si le corps $\mathbb{K}=\mathbb{C}$, alors toute matrice $A\in M_n(\mathbb{C})$ admet au moins une valeur propre.

## L6 p. 6
En effet, nous savons qu'un polynôme de degré $n$ a au plus $n$ racines. Et sur $\mathbb{C}$ un polynôme non constant admet toujours au moins une racine.

**Proposition 2.**
Deux matrices semblables ont le même polynôme caractéristique. Autrement dit, si $B=P^{-1}AP$ alors $\chi_A(X)=\chi_B(X)$.

*Démonstration.* On écrit
$$B-XI_n=P^{-1}AP-X(P^{-1}I_nP)=P^{-1}(A-XI_n)P.$$
Mais on sait que le déterminant vérifie $\det(MN)=\det(M)\cdot\det(N)$ pour toutes matrices $M$ et $N$ et $\det(M^{-1})=\frac{1}{\det(M)}$ pour une matrice $M$ inversible. Donc
$$\chi_B(X)=\det(B-XI_n)=\frac{1}{\det(P)}\cdot\det(A-XI_n)\cdot\det(P)=\det(A-XI_n)=\chi_A(X).\qquad\square$$

### 2.3. Exemples

Reprenons les exemples du début de ce chapitre et traitons-les en utilisant le polynôme caractéristique.

**Exemple 6.**
$$A=\begin{pmatrix}1&3&3\\-2&11&-2\\8&-7&6\end{pmatrix}$$
Alors
$$\begin{aligned}
\chi_A(X)&=\det(A-XI_3)\\
&=\det\left(\begin{pmatrix}1&3&3\\-2&11&-2\\8&-7&6\end{pmatrix}-X\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}\right)\\
&=\begin{vmatrix}1-X&3&3\\-2&11-X&-2\\8&-7&6-X\end{vmatrix}\\
&=\cdots\\
&=-X^3+18X^2-51X-182\\
&=-(X+2)(X-7)(X-13).
\end{aligned}$$
Donc les valeurs propres sont :
$$-2,\ 7\ \text{et}\ 13.$$

**Exemple 7.**
$$A=\begin{pmatrix}0&1\\1&1\end{pmatrix}$$
Alors
$$\chi_A(X)=\begin{vmatrix}0-X&1\\1&1-X\end{vmatrix}=X^2-X-1=\left(X-\frac{1-\sqrt5}{2}\right)\left(X-\frac{1+\sqrt5}{2}\right)$$
donc les valeurs propres sont :
$$\frac{1-\sqrt5}{2}\qquad\text{et}\qquad\frac{1+\sqrt5}{2}.$$

## L6 p. 7
**Exemple 8.**
$$A=\begin{pmatrix}0&1\\-1&-1\end{pmatrix}$$
Alors :
$$\chi_A(X)=\begin{vmatrix}0-X&1\\-1&-1-X\end{vmatrix}=X^2+X+1=(X-j)(X-\bar j)$$
où $j=-\frac12+\mathrm{i}\frac{\sqrt3}{2}$. Bilan :
- sur $\mathbb{K}=\mathbb{R}$, la matrice $A$ n'a aucune valeur propre,
- sur $\mathbb{K}=\mathbb{C}$, la matrice $A$ a deux valeurs propres : $j$ et $\bar j$.

**Exemple 9.**
$$A=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$$
Alors :
$$\chi_A(X)=\begin{vmatrix}\cos\theta-X&-\sin\theta\\\sin\theta&\cos\theta-X\end{vmatrix}=X^2-2\cos(\theta)X+1=(X-e^{\mathrm{i}\theta})(X-e^{-\mathrm{i}\theta}).$$
Sur $\mathbb{C}$, les valeurs propres sont $e^{-\mathrm{i}\theta}$ et $e^{\mathrm{i}\theta}$.

**Exemple 10** (Cas des matrices triangulaires).
Soit $A$ une matrice triangulaire supérieure
$$A=\begin{pmatrix}a_{11}&a_{12}&\cdots&\cdots&\cdots&a_{1n}\\0&a_{22}&\cdots&\cdots&\cdots&a_{2n}\\\vdots&\ddots&\ddots&&&\vdots\\\vdots&&\ddots&\ddots&&\vdots\\\vdots&&&\ddots&\ddots&\vdots\\0&\cdots&\cdots&\cdots&0&a_{nn}\end{pmatrix}.$$
Alors
$$\chi_A(X)=\begin{vmatrix}a_{11}-X&a_{12}&\cdots&\cdots&\cdots&a_{1n}\\0&a_{22}-X&\cdots&\cdots&\cdots&a_{2n}\\\vdots&\ddots&\ddots&&&\vdots\\\vdots&&\ddots&\ddots&&\vdots\\\vdots&&&\ddots&\ddots&\vdots\\0&\cdots&\cdots&\cdots&0&a_{nn}-X\end{vmatrix}=\prod_{i=1}^n(a_{ii}-X)=(-1)^n\prod_{i=1}^n(X-a_{ii}).$$
Le calcul de ce déterminant se fait d'abord en développant la première colonne, puis par récurrence.
L'ensemble des valeurs propres est donc $\{a_{ii}\mid1\leqslant i\leqslant n\}$. On retient :

$$\boxed{\text{Les valeurs propres d'une matrice triangulaire sont exactement ses éléments diagonaux.}}$$

### 2.4. Coefficients du polynôme caractéristique

La somme et le produit des valeurs propres peuvent se calculer facilement à partir de la matrice.

**Proposition 3.**
Si une matrice $A\in M_n(\mathbb{K})$ admet $n$ valeurs propres alors :

$$\boxed{\text{La somme des valeurs propres vaut }\operatorname{tr}A.}$$

## L6 p. 8
$$\boxed{\text{Le produit des valeurs propres vaut }\det A.}$$

Rappel : la **trace** de $A$, $\operatorname{tr}A$, est la somme des coefficients diagonaux de $A$.
Cette proposition est évidente pour une matrice diagonale. Elle se démontre aussi facilement si la matrice est diagonalisable. Nous allons ici déduire cette proposition d'un résultat plus général sur les coefficients du polynôme caractéristique.

**Proposition 4.**
Soit $A\in M_n(\mathbb{K})$. Soit $\chi_A(X)$ son polynôme caractéristique. C'est un polynôme de degré $n$ qui vérifie :
$$\chi_A(X)=(-1)^nX^n+(-1)^{n-1}(\operatorname{tr}A)X^{n-1}+\cdots+\det A.$$

**Exemple 11.**
Voici le cas $n=2$. Soit $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. On a
$$\chi_A(X)=\begin{vmatrix}a-X&b\\c&d-X\end{vmatrix}=(a-X)(d-X)-bc=X^2-\underbrace{(a+d)}_{\operatorname{tr}A}X+\underbrace{ad-bc}_{\det A}.$$

**Exemple 12.**
Si $\lambda_1,\lambda_2,\dots,\lambda_n\in\mathbb{K}$ sont les valeurs propres de $A$, alors le polynôme caractéristique s'écrit aussi
$$\chi_A(X)=(-1)^n(X-\lambda_1)(X-\lambda_2)\cdots(X-\lambda_n).$$
En développant cette expression, on trouve
$$\chi_A(X)=(-1)^n\Big(X^n-(\lambda_1+\cdots+\lambda_n)X^{n-1}+\cdots+(-1)^n(\lambda_1\cdot\lambda_2\cdots\lambda_n)\Big).$$
En identifiant ce polynôme avec l'expression de la proposition 4, on obtient la proposition 3.

Voici les grandes lignes de la preuve de la proposition 4 (on reviendra sur cette preuve dans le chapitre suivant « Diagonalisation »).

*Démonstration.* Si $A=(a_{ij})_{1\leqslant i,j\leqslant n}$, on a
$$\chi_A(X)=\begin{vmatrix}a_{11}-X&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}-X&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}-X\end{vmatrix}.$$
On a alors :
- Le polynôme $\chi_A(X)$ est de degré $n$.
- Les termes de degré $n$ et $n-1$ proviennent du produit
$$(a_{11}-X)\cdots(a_{nn}-X)=(-1)^nX^n+(-1)^{n-1}(\operatorname{tr}A)X^{n-1}+\cdots$$
- Le terme constant, quant à lui, est donné par $\chi_A(0)=\det A$. $\square$

### 2.5. Matrice compagnon

Est-ce que n'importe quel polynôme peut être réalisé comme polynôme caractéristique ? La réponse est oui !

**Proposition 5.**
Soit $P(X)=X^n+c_{n-1}X^{n-1}+\cdots+c_1X+c_0\in\mathbb{K}[X]$. Soit $A\in M_n(\mathbb{K})$ la **matrice compagnon** du polynôme

## L6 p. 9
$P$ :
$$A=\begin{pmatrix}0&\cdots&\cdots&0&-c_0\\1&\ddots&&\vdots&\vdots\\0&\ddots&\ddots&\vdots&\vdots\\\vdots&\ddots&\ddots&0&\vdots\\0&\cdots&0&1&-c_{n-1}\end{pmatrix}$$
Alors
$$\boxed{\chi_A(X)=(-1)^nP(X).}$$

*Démonstration.* La preuve est par récurrence sur $n\geqslant1$.
**Initialisation.** Si $n=1$ alors la matrice compagnon est la matrice $A=(-c_0)$, de taille $1\times1$. Ainsi $\det(A-XI_1)=\det(-c_0-X)=-X-c_0=-P(X)$.
**Hérédité.** Fixons $n\geqslant2$ et supposons la formule vraie pour des matrices compagnons de taille $(n-1)\times(n-1)$. Alors :
$$\begin{aligned}
\chi_A(X)&=\det(A-XI_n)\\
&=\begin{vmatrix}-X&0&\cdots&0&-c_0\\1&\ddots&\ddots&\vdots&\vdots\\0&\ddots&\ddots&0&\vdots\\\vdots&\ddots&\ddots&-X&\vdots\\0&\cdots&0&1&-X-c_{n-1}\end{vmatrix}\quad\text{on développe par rapport à la première ligne :}\\
&=(-X)\underbrace{\begin{vmatrix}-X&0&\cdots&0&-c_1\\1&\ddots&\ddots&\vdots&\vdots\\0&\ddots&\ddots&0&\vdots\\\vdots&\ddots&\ddots&-X&\vdots\\0&\cdots&0&1&-X-c_{n-1}\end{vmatrix}}_{\substack{\text{polynôme caractéristique associé à une}\\\text{matrice compagnon de taille }(n-1)\times(n-1)}}+(-1)^nc_0\underbrace{\begin{vmatrix}1&-X&0&\cdots&0\\0&\ddots&\ddots&\ddots&\vdots\\\vdots&\ddots&\ddots&\ddots&0\\\vdots&&\ddots&\ddots&-X\\0&\cdots&\cdots&0&1\end{vmatrix}}_{=1}\\
&=(-X)\Big((-1)^{n-1}(X^{n-1}+c_{n-1}X^{n-2}+\cdots+c_1)\Big)+(-1)^nc_0\times1\quad\text{par hypothèse de récurrence}\\
&=(-1)^n(X^n+c_{n-1}X^{n-1}+\cdots+c_1X+c_0)\\
&=(-1)^nP(X)
\end{aligned}$$
**Conclusion.** Par le principe de récurrence, la proposition est vérifiée pour tout $n\geqslant1$. $\square$

**Exemple 13.**
Soit $A$ la matrice :
$$A=\begin{pmatrix}0&\cdots&\cdots&0&1\\1&\ddots&&\vdots&0\\0&\ddots&\ddots&\vdots&\vdots\\\vdots&\ddots&\ddots&0&\vdots\\0&\cdots&0&1&0\end{pmatrix}\in M_n(\mathbb{C})$$
Alors $\chi_A(X)=(-1)^n(X^n-1)$. Les valeurs propres de $A$ sont donc les racines $n$-ièmes de l'unité.

## L7 p. 7
DIAGONALISATION                                                            2. POLYNÔME CARACTÉRISTIQUE   7

2. Polynôme caractéristique
Le polynôme caractéristique permet de trouver facilement les valeurs propres. Encore une fois, le
chapitre « Valeurs propres, vecteurs propres » sur les matrices fournit de nombreux exemples.


2.1. Polynôme caractéristique

   Définition 5.
   Soit f : E → E un endomorphisme d’un K-espace vectoriel E de dimension finie n. Soit
   A ∈ Mn (K) la matrice de f dans une base B.
   Le polynôme caractéristique de f est égal au polynôme caractéristique de la matrice A :

                                       χ f (X ) = χA(X ) = det(A − X I n ).

Le polynôme caractéristique est indépendant de la matrice A (et du choix de la base B). En effet,
si B est la matrice du même endomorphisme f mais dans une autre base B 0 , alors on sait qu’il
existe P ∈ Mn (K) inversible telle que B = P −1 AP. On écrit :
                                         B − X I n = P −1 (A − X I n )P.
Alors,
                                         1
         χB (X ) = det(B − X I n ) =          · det(A − X I n ) · det(P) = det(A − X I n ) = χA(X ).
                                       det(P)


2.2. Caractérisation des valeurs propres

   Proposition 3.

                               λ valeur propre de f          ⇐⇒        χ f (λ) = 0

Voyons une autre formulation. Soit f : E → E. Soit A ∈ Mn (K) sa matrice dans une base B. Soit
λ ∈ K. Alors :
                        λ valeur propre de f ⇐⇒ det(A − λI n ) = 0

Démonstration.
               λ est une valeur propre de f           ⇐⇒        ∃v ∈ E \ {0},     f (v) = λv
                                                      ⇐⇒        Ker( f − λ id E ) ≠ {0}
                                                      ⇐⇒        f − λ id E n’est pas injective
                                                      ⇐⇒        f − λ id E n’est pas bijective
                                                      ⇐⇒        A − λI n n’est pas inversible
                                                      ⇐⇒        det(A − λI n ) = 0
                                                      ⇐⇒        χ f (λ) = 0
Noter que l’équivalence entre « f − λ id E non injective » et « f − λ id E non bijective » repose sur le
fait que : (a) f − λ id E est un endomorphisme (il va de E dans lui-même) et (b) E est de dimension
finie.

## L7 p. 8
Exemple 7.
Si $D$ est la matrice diagonale
$$D=\begin{pmatrix}\lambda_1&0&\cdots&0\\0&\lambda_2&\ddots&\vdots\\\vdots&\ddots&\ddots&0\\0&\cdots&0&\lambda_n\end{pmatrix}$$
alors $\chi_D(X)=(\lambda_1-X)\cdots(\lambda_n-X)$ et donc les $\lambda_i$ sont les racines de $\chi_D(X)$ et aussi les valeurs propres de $D$.

Exemple 8.
Soit $E$ un $\mathbb{C}$-espace vectoriel de dimension finie. Soit $f:E\to E$ une symétrie, c’est-à-dire un endomorphisme qui vérifie $f^2=-f$. Montrons que le polynôme caractéristique est de la forme $\chi_f(X)=\pm X^a(X+1)^b$ avec $a,b\geqslant 0$.
Pour cela, cherchons quelle peut être une valeur propre de $f$. Soit $\lambda\in\mathbb{K}$ une valeur propre, et soit $v\in E\setminus\{0\}$ un vecteur propre associé. Alors :
$$\begin{aligned} f(v)=\lambda v &\implies f\big(f(v)\big)=f(\lambda v)\\ &\implies -f(v)=\lambda f(v) \quad\text{car } f^2=-f\\ &\implies -\lambda v=\lambda^2 v \quad\text{car $v$ vecteur propre}\\ &\implies -\lambda=\lambda^2 \quad\text{car $v$ non nul}\\ &\implies \lambda(\lambda+1)=0\\ &\implies \lambda=0 \ \text{ ou }\ \lambda=-1\end{aligned}$$
Conséquence : les seules valeurs propres possibles sont 0 ou $-1$. Par la proposition 3, les seules racines possibles de $\chi_f(X)$ sont 0 et $-1$. Donc $\chi_f(X)=\alpha X^a(X+1)^b$ où $\alpha\in\mathbb{C}^*$, $a,b\geqslant 0$. Nous verrons juste après que le coefficient dominant est $\pm1$. Ainsi $\chi_f(X)=\pm X^a(X+1)^b$.

2.3. Coefficients du polynôme caractéristique

Proposition 4.
Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n$. Soit $f:E\to E$ un endomorphisme. Soit $A$ la matrice de $f$ dans une base $\mathcal{B}$. Le polynôme caractéristique de $f$ est de degré $n$ et vérifie :
$$\chi_f(X)=(-1)^nX^n+(-1)^{n-1}(\mathrm{tr}A)X^{n-1}+\cdots+\det A.$$

Si $f$ admet $n$ valeurs propres, qui sont donc toutes les racines de $\chi_f(X)$, alors de l’égalité
$$\chi_f(X)=(-1)^n\prod_{i=1}^n(X-\lambda_i)$$
on en déduit :

[Encadré] La somme des valeurs propres vaut $\mathrm{tr}A$.

[Encadré] Le produit des valeurs propres vaut $\det A$.

## L7 p. 9
Preuve de la proposition 4. Si $A=(a_{ij})_{1\leqslant i,j\leqslant n}$ est la matrice de $f$, on a
$$\chi_f(X)=\det(A-XI_n)=\begin{vmatrix}a_{11}-X&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}-X&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}-X\end{vmatrix}.$$
Par la définition du déterminant :
$$\chi_f(X)=\sum_{\sigma\in\mathcal{S}_n}\epsilon(\sigma)b_{\sigma(1)1}\cdots b_{\sigma(n)n} \quad\text{où } b_{ij}=a_{ij}\text{ si } i\neq j \text{ et } b_{ii}=a_{ii}-X$$
On met à part la permutation identité :
$$\chi_f(X)=(a_{11}-X)\cdots(a_{nn}-X)+\sum_{\sigma\in\mathcal{S}_n,\sigma\neq\mathrm{id}}\epsilon(\sigma)b_{\sigma(1)1}\cdots b_{\sigma(n)n}.$$
Or, si $\sigma\neq\mathrm{id}$, il y a au plus $n-2$ entiers $k$ tels que $\sigma(k)=k$, et donc le polynôme
$$\sum_{\sigma\in\mathcal{S}_n,\sigma\neq\mathrm{id}}\epsilon(\sigma)b_{\sigma(1)1}\cdots b_{\sigma(n)n}$$
est de degré au plus $n-2$.
Conclusion :
• Le polynôme $\chi_f(X)$ est de degré $n$.
• Les termes de degré $n$ et $n-1$ proviennent du produit
$$(a_{11}-X)\cdots(a_{nn}-X)=(-1)^nX^n+(-1)^{n-1}(\mathrm{tr}A)X^{n-1}+\cdots$$
• Le terme constant, quant à lui, est donné par $\chi_f(0)=\det A$. □

2.4. Exemples et applications
Voyons quelques applications du polynôme caractéristique :
• Si $E$ est un $\mathbb{K}$-espace vectoriel de dimension $n$, alors tout endomorphisme $f:E\to E$ admet au plus $n$ valeurs propres. En effet, le polynôme caractéristique de $f$ est un polynôme de degré $n$, donc admet au plus $n$ racines dans $\mathbb{K}$.
• Si $E$ est un $\mathbb{C}$-espace vectoriel, alors tout endomorphisme $f:E\to E$ admet au moins une valeur propre. En effet, le polynôme caractéristique de $f$ est un polynôme complexe non constant donc admet (au moins) une racine $\lambda\in\mathbb{C}$. Alors $\lambda$ est une valeur propre de $f$.

Exemple 9.
Soit $A\in M_n(\mathbb{R})$ une matrice. Alors $A$ possède un sous-espace invariant de dimension 1 ou 2.

Démonstration. Considérons la matrice $A\in M_n(\mathbb{R})$ comme une matrice de $M_n(\mathbb{C})$. Alors $A$ possède une valeur propre $\lambda=a+\mathrm{i}b\in\mathbb{C}$ ($a,b$ réels), et un vecteur propre associé $Z=X+\mathrm{i}Y\in\mathbb{C}^n\setminus\{0\}$ où $X,Y\in\mathbb{R}^n$.
Alors :
$$\begin{aligned} AZ=\lambda Z &\implies A(X+\mathrm{i}Y)=(a+\mathrm{i}b)(X+\mathrm{i}Y)\\ &\implies AX+\mathrm{i}AY=(aX-bY)+\mathrm{i}(bX+aY)\\ &\implies \begin{cases}AX=aX-bY\\AY=bX+aY\end{cases}\end{aligned}$$

## L7 p. 10
En particulier, $AX$ et $AY$ appartiennent à $\mathrm{Vect}(X,Y)$, donc le sous-espace (réel) $\mathrm{Vect}(X,Y)$ est stable par $A$. Or $X$ ou $Y$ n’est pas nul, donc $\mathrm{Vect}(X,Y)$ est de dimension 1 ou 2. □

Exemple 10.
Soit $f$ un endomorphisme de $E$. Si $E$ est de dimension $n$ et si le polynôme caractéristique $\chi_f(X)\in\mathbb{K}[X]$ admet $n$ racines distinctes dans $\mathbb{K}$, alors il existe une base de $E$ formée de vecteurs propres de $f$.

Démonstration. Soient $\lambda_1,\dots,\lambda_n\in\mathbb{K}$ les $n$ racines distinctes de $\chi_f(X)$. Ce sont aussi $n$ valeurs propres de $f$. Soient $v_1,\dots,v_n$ des vecteurs propres associés. Par le corollaire 1, la famille $(v_1,\dots,v_n)$ est une famille libre de $E$. C’est donc une famille libre à $n$ éléments dans un espace vectoriel de dimension $n$ : cela implique que $(v_1,\dots,v_n)$ est une base de $E$. □

Mini-exercices.
1. Calculer le polynôme caractéristique d’une matrice triangulaire.
2. Trouver une application linéaire $f:\mathbb{R}^2\to\mathbb{R}^2$ qui n’admet aucune valeur propre réelle. Montrer que les valeurs propres complexes d’un tel endomorphisme $f$ seront toujours conjuguées.
3. Calculer le polynôme caractéristique de $A=\begin{pmatrix}-1&\alpha+1&0\\1&\alpha&1\\3&-\alpha-1&2\end{pmatrix}$ en fonction de $\alpha\in\mathbb{R}$. Montrer que $-1$ est valeur propre et en déduire les autres valeurs propres. Quelle est la multiplicité de chaque valeur propre ? Trouver un vecteur propre pour chaque valeur propre.
4. Soit $E$ un $\mathbb{C}$-espace vectoriel de dimension $n$. Soit $f:E\to E$ un endomorphisme tel que $f^n$ soit l’application nulle (c’est-à-dire, pour tout $x\in E$, $f\circ f\circ\cdots\circ f(x)=0$). Si $\lambda$ est une valeur propre de $f$, que peut valoir $\lambda$ ? En déduire le polynôme caractéristique de $f$.

3. Diagonalisation
Dans le chapitre « Valeurs propres, vecteurs propres », nous avions énoncé un critère qui permet de diagonaliser certaines matrices. Ici nous allons énoncer un critère plus fort : nous trouvons des conditions qui sont exactement équivalentes à ce qu’une matrice soit diagonalisable.

3.1. Endomorphisme diagonalisable

Définition 6.
On dit qu’un endomorphisme $f:E\to E$ est diagonalisable s’il existe une base de $E$ formée de vecteurs propres de $f$.

Rappelons que :
Définition 7.
Soit $A$ une matrice de $M_n(\mathbb{K})$. On dit que $A$ est diagonalisable sur $\mathbb{K}$ s’il existe une matrice $P\in M_n(\mathbb{K})$ inversible telle que $P^{-1}AP$ soit diagonale.

Bien sûr, les deux définitions sont cohérentes :
Proposition 5.
Si $A$ est la matrice de $f$ dans une base $\mathcal{B}$ quelconque alors :

## L7 p. 12
Proposition 6.
Si $f$ est un endomorphisme de $E$ et si on note $\lambda_1,\dots,\lambda_r$ ses valeurs propres distinctes alors :
$$f \text{ est diagonalisable} \iff E=\mathrm{Ker}(f-\lambda_1\mathrm{id}_E)\oplus\cdots\oplus\mathrm{Ker}(f-\lambda_r\mathrm{id}_E).$$
Autrement dit, $f$ est diagonalisable si et seulement si $E$ est somme directe des sous-espaces propres de $f$.

Notons que, dans les deux exemples précédents (la projection et la symétrie), l’espace vectoriel $E$ est bien la somme directe des deux seuls sous-espaces propres.

Démonstration.
• $\Longrightarrow$. Par le théorème 1, les sous-espaces propres de $f$ sont en somme directe. Notons $F=E_{\lambda_1}\oplus\cdots\oplus E_{\lambda_r}$. Comme $f$ est supposé diagonalisable, alors il existe une base de $E$ formée de vecteurs propres de $f$. Mais ces vecteurs propres sont aussi des éléments de $F$. Ainsi $F$ contient une base de $E$. On en conclut que $E=F=E_{\lambda_1}\oplus\cdots\oplus E_{\lambda_r}$.
• $\Longleftarrow$. Par hypothèse, les sous-espaces propres sont en somme directe dans $E$. On choisit une base pour chacun des sous-espaces propres $E_\lambda=\mathrm{Ker}(f-\lambda\,\mathrm{id}_E)$. Les vecteurs de chacune de ces bases sont des vecteurs propres de $f$. L’union de ces bases est une base de $E$ formée de vecteurs propres de $f$, donc $f$ est diagonalisable. □

3.2. Rappels sur les polynômes
Rappelons quelques définitions. Soit $P(X)\in\mathbb{K}[X]$ un polynôme.
• $\lambda\in\mathbb{K}$ est racine de $P$ si $P(\lambda)=0$.
• $\lambda\in\mathbb{K}$ est racine de $P$ si et seulement si $P(X)=(X-\lambda)Q(X)$ pour un polynôme $Q\in\mathbb{K}[X]$.
• La multiplicité de $\lambda\in\mathbb{K}$ dans $P$ est le plus grand entier $m$ tel que $P(X)=(X-\lambda)^mQ(X)$ pour un polynôme $Q\in\mathbb{K}[X]$.
Notation. On note $m(\lambda)$ la multiplicité de $\lambda$ comme racine de $P$.
• Une racine de multiplicité 1 est une racine simple.
• Une racine de multiplicité 2 est une racine double…
• Si $\lambda$ n’est pas racine de $P$, on posera $m(\lambda)=0$.

Exemple 13.
• $P(X)=(X-2)^3(X^2+X+1)\in\mathbb{R}[X]$ admet 2 comme racine, et sa multiplicité est 3.
• Le même polynôme considéré cette fois dans $\mathbb{C}[X]$ s’écrit
$$P(X)=(X-2)^3\left(X+\tfrac12+\mathrm{i}\tfrac{\sqrt3}{2}\right)\left(X+\tfrac12-\mathrm{i}\tfrac{\sqrt3}{2}\right).$$
Les racines complexes $-\frac12\pm\mathrm{i}\frac{\sqrt3}{2}$ sont chacune de multiplicité 1.

Exemple 14.
Si $\lambda_1,\dots,\lambda_r$ sont deux à deux distincts et si
$$P(X)=(X-\lambda_1)^{m_1}\cdots(X-\lambda_r)^{m_r},$$
alors $m_i$ est la multiplicité de $\lambda_i$ dans $P(X)$, pour tout $i$ ($1\leqslant i\leqslant r$).

Définition 8.
Un polynôme $P(X)\in\mathbb{K}[X]$ est scindé sur $\mathbb{K}$ s’il s’écrit
$$P(X)=a_n(X-\lambda_1)\cdots(X-\lambda_n)$$

## L7 p. 13
pour certains $\lambda_i\in\mathbb{K}$ et un $a_n\in\mathbb{K}^*$.

Souvent, on regroupe les racines égales et on écrit :
$$P(X)=a_n(X-\lambda_1)^{m(\lambda_1)}\cdots(X-\lambda_r)^{m(\lambda_r)}$$
avec les $\lambda_i$ deux à deux distinctes et leurs multiplicités $m(\lambda_i)\geqslant 1$.

Exemple 15.
• Le polynôme $P(X)=(X-2)^3(X^2+X+1)\in\mathbb{R}[X]$ n’est pas scindé sur $\mathbb{R}$, car $X^2+X+1$ n’a pas de racine réelle. Par contre, il est scindé sur $\mathbb{C}$ (voir le commentaire ci-dessous).
• Le polynôme $P(X)=X^2+4X-3$ est scindé sur $\mathbb{R}$ car ses racines sont les réels $\lambda_1=-2-\sqrt7$, $\lambda_2=-2+\sqrt7$. Il s’écrit donc aussi $P(X)=(X-\lambda_1)(X-\lambda_2)$.

Quelques commentaires importants :
• Pour un polynôme $P\in\mathbb{K}[X]$ non nul, on a :
$$P \text{ scindé sur } \mathbb{K} \iff \sum_{\lambda \text{ racine de } P} m(\lambda)=\deg P$$
• D’après le théorème de d’Alembert-Gauss :
[Encadré] Tous les polynômes sont scindés lorsque le corps de base est $\mathbb{C}$.
• Et donc, si $\mathbb{K}=\mathbb{C}$, on a toujours :
$$\deg P=\sum_{\lambda \text{ racine de } P} m(\lambda).$$

3.3. Diagonalisation
Nous allons énoncer un critère simple qui caractérise si un endomorphisme est diagonalisable ou pas. Ce critère se base sur le polynôme caractéristique et la dimension des sous-espaces propres, pour lesquels on établit un premier lien dans la proposition suivante. Les preuves seront faites dans la section 3.6.

Proposition 7.
Soient $f$ un endomorphisme de $E$ et $\chi_f$ son polynôme caractéristique. Soit $\lambda$ une valeur propre de $f$, de multiplicité $m(\lambda)$ comme racine de $\chi_f$, et soit $E_\lambda$ le sous-espace propre associé. Alors on a
$$1\leqslant\dim E_\lambda\leqslant m(\lambda).$$

Énonçons maintenant le théorème principal de ce chapitre. C’est un critère pour savoir si un endomorphisme – ou une matrice – est diagonalisable. Contrairement aux critères précédents, il s’agit ici d’une équivalence.

Théorème 2.
Soit $f:E\to E$ un endomorphisme. Alors :
$$f \text{ est diagonalisable sur } \mathbb{K} \iff \begin{cases}\text{i) } \chi_f(X) \text{ est scindé sur } \mathbb{K}\\ \text{et}\\ \text{ii) pour toute valeur propre } \lambda \text{ de } f,\\ \quad m(\lambda)=\dim\mathrm{Ker}(f-\lambda\,\mathrm{id}_E).\end{cases}$$

## L7 p. 14
Voici une autre reformulation pour mieux comprendre ce théorème.
Soit $f:E\to E$. L’endomorphisme $f$ est diagonalisable si et seulement si le polynôme caractéristique de $f$, $\chi_f(X)$, est scindé sur $\mathbb{K}$ et si, pour chacune des racines $\lambda$, la multiplicité de $\lambda$ est égale à la dimension du sous-espace propre $E_\lambda=\mathrm{Ker}(f-\lambda\,\mathrm{id}_E)$.

Bien évidemment, il faut savoir transcrire ce théorème en termes de matrices :
Soit $A\in M_n(K)$. Alors :
$$A \text{ est diagonalisable sur } \mathbb{K} \iff \begin{cases}\text{i) } \chi_A(X) \text{ est scindé sur } \mathbb{K}\\ \text{et}\\ \text{ii) pour toute valeur propre } \lambda \text{ de } A,\\ \quad m(\lambda)=\dim\mathrm{Ker}(A-\lambda I_n).\end{cases}$$

Corollaire 2.
Si le polynôme $\chi_f(X)$ (resp. $\chi_A(X)$) est scindé et si les racines sont simples, alors $f$ (resp. $A$) est diagonalisable.

En effet, dans ce cas, la multiplicité $m(\lambda)$ vaut 1 pour chaque valeur. Par la proposition 7, on a $1\leqslant\dim E_\lambda\leqslant m(\lambda)$, donc la dimension de chaque sous-espace propre est aussi 1. Par le théorème 2, l’endomorphisme (ou la matrice) est diagonalisable.

3.4. Exemples
Exemple 16.
Toute matrice réelle $2\times2$ symétrique $A=\begin{pmatrix}a&b\\b&d\end{pmatrix}$ est diagonalisable sur $\mathbb{R}$.
La trace vaut $\mathrm{tr}A=a+d$, le déterminant vaut $\det A=ad-b^2$. On utilise la formule de la proposition 4 pour en déduire, sans calculs, que le polynôme caractéristique est :
$$\chi_A(X)=X^2-\mathrm{tr}(A)X+\det(A)=X^2-(a+d)X+ad-b^2.$$
Sans les calculer, montrons que $\chi_A(X)$ admet deux racines réelles. On calcule le discriminant de l’équation du second degré donnée par $\chi_A(X)=0$ :
$$\Delta=(a+d)^2-4(ad-b^2)=a^2+d^2-2ad+4b^2=(a-d)^2+4b^2. \qquad (3)$$
Cela prouve que $\Delta\geqslant0$. Ainsi les deux racines $\lambda_1$ et $\lambda_2$ du polynôme caractéristique sont réelles.
Conclusion :
• Si $\Delta>0$ alors ces deux racines sont réelles et distinctes. Ainsi $\chi_A(X)=(X-\lambda_1)(X-\lambda_2)$ est scindé à racines simples, donc la matrice $A$ est diagonalisable.
• Si $\Delta=0$ alors, par l’équation (3), on a $(a-d)^2=0$ et $b^2=0$. Donc $a=d$ et $b=0$. La matrice $A$ est une matrice diagonale (donc diagonalisable !).

Exemple 17.
La matrice de permutation circulaire
$$A=\begin{pmatrix}0&\cdots&\cdots&0&1\\1&0&\cdots&\cdots&0\\0&1&\ddots&&\vdots\\\vdots&\ddots&\ddots&\ddots&\vdots\\0&\cdots&0&1&0\end{pmatrix}\in M_n(\mathbb{C})$$
est diagonalisable sur $\mathbb{C}$.

## L7 p. 17
3.6. Preuves
Il nous reste à prouver la proposition 7 et le théorème 2 de la section 3.3. Rappelons l’énoncé de la proposition 7.

Proposition (Proposition 7).
Soient $f$ un endomorphisme de $E$ et $\chi_f$ son polynôme caractéristique. Soient $\lambda$ une valeur propre de $f$, de multiplicité $m(\lambda)$ comme racine de $\chi_f$, et $E_\lambda$ le sous-espace propre associé. Alors on a
$$1\leqslant\dim E_\lambda\leqslant m(\lambda).$$

Démonstration. Tout d’abord, par définition d’une valeur propre et d’un sous-espace propre, on a $\dim E_\lambda\geqslant1$. Notons $p=\dim E_\lambda$ et $(e_1,\dots,e_p)$ une base de $E_\lambda$. On complète cette base en une base $(e_1,\dots,e_p,e_{p+1},\dots,e_n)$ de $E$. Dans cette base, la matrice de $f$ est de la forme
$$A=\left(\begin{array}{c|c}\lambda I_p&C\\\hline 0&B\end{array}\right).$$
En effet, pour chaque $1\leqslant i\leqslant p$, on a $f(e_i)=\lambda e_i$. Maintenant, en calculant le déterminant d’une matrice triangulaire par blocs :
$$\det(A-XI_n)=\det((\lambda-X)I_p)\cdot\det(B-XI_{n-p})=(\lambda-X)^p\det(B-XI_{n-p}).$$
Cela prouve que $(\lambda-X)^p$ divise $\chi_f(X)$ et donc, par définition de la multiplicité d’une racine, on a $m(\lambda)\geqslant p$. □

Passons à la preuve du théorème 2.

Théorème (Théorème 2).
Soit $f:E\to E$ un endomorphisme. Alors :
$$f \text{ est diagonalisable sur } \mathbb{K} \iff \begin{cases}\text{i) } \chi_f(X) \text{ est scindé sur } \mathbb{K}\\ \text{et}\\ \text{ii) pour toute valeur propre } \lambda \text{ de } f,\\ \quad m(\lambda)=\dim\mathrm{Ker}(f-\lambda\,\mathrm{id}_E).\end{cases}$$

Démonstration.
• $\Longrightarrow$. Supposons $f$ diagonalisable et notons $\lambda_1,\dots,\lambda_r$ ses valeurs propres et $m(\lambda_1),\dots,m(\lambda_r)$ leurs multiplicités respectives dans $\chi_f(X)$. Comme $f$ est diagonalisable, alors il existe une base $\mathcal{B}$ dans laquelle la matrice de $f$ est une matrice diagonale $D$. Notons $n_i$ le nombre de fois où $\lambda_i$ apparaît dans la diagonale de $D$. On a alors
$$\chi_f(X)=\chi_D(X)=\prod_{i=1}^r(\lambda_i-X)^{n_i}.$$
Cela prouve que $\chi_f(X)$ est scindé sur $\mathbb{K}$ et que $m(\lambda_i)=n_i$ pour tout $1\leqslant i\leqslant r$.
Comme $D$ est diagonale, pour tout $1\leqslant i\leqslant r$, il existe $n_i$ vecteurs $v$ de la base $\mathcal{B}$ de $E$ tels que $f(v)=\lambda_iv$. Il existe donc $n_i$ vecteurs linéairement indépendants dans $E_{\lambda_i}$, d’où $\dim E_{\lambda_i}\geqslant n_i$. Mais on sait que $n_i=m(\lambda_i)$, donc $\dim E_{\lambda_i}\geqslant m(\lambda_i)$. Enfin, on a démontré dans la proposition 7 que $\dim E_{\lambda_i}\leqslant m(\lambda_i)$, d’où l’égalité.
• $\Longleftarrow$. On suppose que $\chi_f(X)$ est scindé sur $\mathbb{K}$ et que, pour toute racine $\lambda_i$ (avec $1\leqslant i\leqslant r$), on a $\dim E_{\lambda_i}=m(\lambda_i)$. En particulier, on a
$$\chi_f(X)=\prod_{i=1}^r(\lambda_i-X)^{m(\lambda_i)}.$$

## L7 p. 18
Notons $F=E_{\lambda_1}+\cdots+E_{\lambda_r}$. On sait que les sous-espaces propres sont en somme directe d’après le théorème 1, donc $F=E_{\lambda_1}\oplus\cdots\oplus E_{\lambda_r}$. Ainsi, par la proposition 2, $\dim F=\sum_{i=1}^r\dim E_{\lambda_i}=\sum_{i=1}^r m(\lambda_i)=\deg\chi_f=\dim E$. On en conclut que $F\subset E$ et $\dim F=\dim E$, d’où $F=E$.
Pour chaque $1\leqslant i\leqslant r$, on note $\mathcal{B}_i$ une base de $E_{\lambda_i}$. Soit $\mathcal{B}=\bigcup_{i=1}^r\mathcal{B}_i$. Alors $\mathcal{B}$ est une base de $E$ (puisque c’est une base de $F$). Les vecteurs de $E_{\lambda_i}$ sont des vecteurs propres. Ainsi, il existe une base de $E$ formée de vecteurs propres de $f$, ce qui prouve que $f$ est diagonalisable. □

Mini-exercices.
1. Montrer que si $\lambda$ est racine simple du polynôme caractéristique alors $\dim E_\lambda=1$. Que peut-on dire pour une racine double ?
2. Soit $A=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$. Calculer le polynôme caractéristique de $A$. En déduire les valeurs propres. Déterminer une base de chaque sous-espace propre. La matrice $A$ est-elle diagonalisable ? Généraliser au cas d’une matrice de taille $n\times n$ dont tous les coefficients sont 1.
3. Soit
$$A=\begin{pmatrix}1&1&0&\cdots&0\\0&1&1&\ddots&\vdots\\\vdots&\ddots&\ddots&\ddots&0\\\vdots&&\ddots&\ddots&1\\0&\cdots&\cdots&0&1\end{pmatrix}\in M_n(\mathbb{R}).$$
Calculer le polynôme caractéristique de $A$, ses valeurs propres, leur multiplicité et la dimension des sous-espaces propres. $A$ est-elle diagonalisable ?
4. Soit $f$ un endomorphisme d’un $\mathbb{K}$-espace vectoriel $E$. On suppose qu’il existe un sous-espace $F$ de $E$ laissé stable par $f$. Notons $\chi_{f|F}$ le polynôme caractéristique de la restriction à $F$. Montrer alors que $\chi_{f|F}(X)$ divise $\chi_f(X)$ dans $\mathbb{K}[X]$. Indication : s’inspirer de la preuve de la proposition 7.

Auteurs du chapitre
D’après un cours de Sandra Delaunay et un cours d’Alexis Tchoudjem.
Revu et augmenté par Arnaud Bodin.
Relu par Stéphanie Bodin et Vianney Combet.

## L8 p. 1
# Résumé de cours

Dans tout ce chapitre, $\mathbb{K}$ désigne l'ensemble $\mathbb{R}$ ou $\mathbb{C}$.

## Éléments propres

### Valeurs propres d'un endomorphisme

Soit $E$ un $\mathbb{K}$-espace vectoriel et $u$ un endomorphisme de $E$.

**Définition :** Un scalaire $\lambda\in\mathbb{K}$ est une **valeur propre** de $u$ s'il existe un vecteur $x$ de $E$ tel que :
(i) $x\neq 0$ ;
(ii) $u(x)=\lambda x$.

**Commentaire** ▷ L'ensemble des valeurs propres de $u$ est appelé le **spectre de $u$**, que l'on note $\mathrm{Sp}(u)$.

**Proposition 3.1** — Les propositions suivantes sont équivalentes :
(i) $\lambda$ est une valeur propre de $u$ ;
(ii) l'endomorphisme $\lambda\,\mathrm{id}_E-u$ n'est pas injectif.

**Commentaire** ▷ Si $E$ est de dimension **finie**, on sait que, $\lambda\,\mathrm{id}_E-u$ n'est pas injectif, est équivalent à, $\lambda\,\mathrm{id}_E-u$ n'est pas bijectif. Et par conséquent :

$$\boxed{\lambda\in\mathrm{Sp}(u)\iff \det(\lambda\,\mathrm{id}_E-u)=0}$$

**Théorème 3.2** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$ de dimension **finie** égale à $n$. La fonction $x\mapsto\det(x\,\mathrm{id}_E-u)$ est polynomiale, unitaire de degré $n$.

**Définition :** On appelle **polynôme caractéristique** de $u$, et l'on note $\chi_u$, le polynôme
$$\boxed{\chi_u(X)=\det(X\,\mathrm{id}_E-u).}$$

**Commentaires** ▷ Supposons que $E$ soit de dimension $n$. Si $\mathcal{B}$ est une base de $E$ et si $A=(a_{ij})$ est la matrice de $u$ dans $\mathcal{B}$. On a :
$$\chi_u(X)=\det(XI_n-A)=\begin{vmatrix}X-a_{11}&-a_{12}&\cdots&-a_{1n}\\-a_{21}&X-a_{22}&\cdots&-a_{2n}\\\vdots&&\ddots&\vdots\\-a_{n1}&\cdots&\cdots&X-a_{nn}\end{vmatrix};$$
on admet que cette relation s'écrit sous la forme :
$$\chi_u(X)=X^n-\mathrm{Tr}(u)X^{n-1}+\cdots+(-1)^n\det(u).$$
Le polynôme caractéristique de $u$ est **un polynôme de degré** $n$ de coefficient dominant égal à 1, qui est indépendant de la base dans laquelle on effectue le calcul.
▷ Les valeurs propres de $u$ sont les **racines** du polynôme caractéristique de $u$.
▷ Puisqu'un polynôme de degré $n$ admet au maximum $n$ racines (comptées avec leurs multiplicités), un endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ admet **au maximum** $n$ valeurs propres deux à deux distinctes.

## L8 p. 2
### Valeurs propres d'une matrice

Soit $A\in\mathcal{M}_n(\mathbb{K})$, $n\geqslant 2$.

**Définition :** Un scalaire $\lambda\in\mathbb{K}$ est une **valeur propre** de la matrice $A$ s'il existe une matrice colonne $X\in\mathcal{M}_{n,1}(\mathbb{K})$ telle que :
(i) $X\neq 0$ ;
(ii) $AX=\lambda X$.

**Proposition 3.3** — Soit $\lambda\in\mathbb{K}$. Les propositions suivantes sont équivalentes :
(i) $\lambda$ est une valeur propre de $A$ ;
(ii) la matrice $\lambda I_n-A$ n'est pas inversible ;
(iii) $\det(\lambda I_n-A)=0$.

**Définition :** On appelle **polynôme caractéristique de la matrice** $A$ de $\mathcal{M}_n(\mathbb{K})$, et l'on note $\chi_A$, le polynôme
$$\boxed{\chi_A(X)=\det(XI_n-A).}$$

**Commentaire** ▷ Le polynôme caractéristique d'une matrice de $\mathcal{M}_n(\mathbb{K})$ est un polynôme de degré $n$, de coefficient dominant égal à 1. Une matrice de $\mathcal{M}_n(\mathbb{K})$ admet au maximum $n$ valeurs propres deux à deux distinctes.

**Proposition 3.4** — Soient $\lambda\in\mathbb{K}$ et $A\in\mathcal{M}_n(\mathbb{K})$. Les propositions suivantes sont équivalentes :
(i) $\lambda$ est une valeur propre de $A$ ;
(ii) $\lambda$ est une racine du polynôme caractéristique de $A$ ;
(iii) $\lambda$ est une valeur propre de $v$, endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$ ;
(iv) $\lambda$ est une valeur propre de tout endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$.

**Proposition 3.5** — Deux matrices semblables ont le même polynôme caractéristique.

**Commentaire** ▷ En particulier, deux matrices semblables ont le même spectre.

### Vecteurs propres d'un endomorphisme, sous-espace propre

Soit $E$ un $\mathbb{K}$-espace vectoriel et $u$ un endomorphisme de $E$.

**Définition :** On dit qu'un vecteur $x$ de $E$ est un **vecteur propre** de $u$ lorsque :
(i) $x\neq 0$ ;
(ii) il existe $\lambda\in\mathbb{K}$ tel que $u(x)=\lambda x$. Ce scalaire $\lambda$ (nécessairement **unique**) est appelé **la valeur propre** associée à $x$ ; $x$ est **un vecteur propre** associé à la **valeur propre** $\lambda$.

**Commentaires** ▷ Un vecteur non nul $x$ est un vecteur propre de $u$ si et seulement si la droite vectorielle $\mathrm{Vect}(x)$ est stable par $u$.
▷ Si $x$ est un vecteur propre de $u$ associé à la valeur propre $\lambda$, alors $x$ est un vecteur non nul appartenant à $\ker(u-\lambda\,\mathrm{id}_E)$. Cela motive la définition suivante.

## L8 p. 3
**Définition :** Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$, $\lambda$ une valeur propre de $u$. Le **sous-espace propre associé à** $\lambda$ est l'ensemble noté $E_\lambda(u)$, défini par :
$$\boxed{E_\lambda(u)=\ker(u-\lambda\,\mathrm{id}_E)=\{x\in E,\,u(x)=\lambda x\}}.$$

**Commentaire** ▷ L'ensemble $E_\lambda(u)$ est donc formé du vecteur nul $0_E$ et de l'ensemble des vecteurs propres de $u$ associés à la valeur propre $\lambda$. C'est un sous-espace vectoriel de $E$, et puisque un vecteur propre est non nul par définition, on a toujours : $\dim(E_\lambda(u))\geqslant 1$.

**Théorème 3.6** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$. Alors toute famille finie de vecteurs propres de $u$ associés à des valeurs propres **distinctes deux à deux** est libre.

**Corollaire 3.7** — Une somme finie de sous-espaces propres associés à des valeurs propres distinctes deux à deux est directe.

### Vecteurs propres d'une matrice

Soit $A\in\mathcal{M}_n(\mathbb{K})$, $n\geqslant 1$.

**Définition :** Une matrice colonne $X\in\mathcal{M}_{n,1}(\mathbb{K})$ est un **vecteur propre** de $A$ lorsque :
(i) $X\neq 0$ ;
(ii) il existe $\lambda\in\mathbb{K}$ tel que $AX=\lambda X$. Ce scalaire $\lambda$ (nécessairement unique) est appelé **la valeur propre** associée à $X$ ; $X$ est **un vecteur propre** associé à la **valeur propre** $\lambda$.

**Commentaires** ▷ Si $X$ est un vecteur propre de $A$ associé à la valeur propre $\lambda$, alors $X$ est un vecteur non nul appartenant à $\ker(A-\lambda I_n)$. Ce noyau est appelé le **sous-espace propre associé à** $\lambda$, il est noté $E_\lambda(A)$ :
$$\boxed{E_\lambda(A)=\ker(A-\lambda I_n)=\{X\in\mathcal{M}_{n,1}(\mathbb{K})\mid AX=\lambda X\}.}$$
▷ Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n$, $\mathcal{B}$ une base de $E$, $u$ un endomorphisme de $E$. On note $A=\mathrm{Mat}_{\mathcal{B}}(u)$ et on a :
$$\boxed{x\text{ est un vecteur propre de }u\iff X=\mathrm{Mat}_{\mathcal{B}}(x)\text{ est un vecteur propre de }A}$$

## Réduction en dimension finie

Soit $E$ un $\mathbb{K}$-espace vectoriel de **dimension finie** égale à $n$ et $u$ un endomorphisme de $E$.

### Ordre de multiplicité d'une valeur propre

**Définition :** Soit $\lambda$ une valeur propre de $u$. **L'ordre de multiplicité de la valeur propre** $\lambda$ est l'entier noté $m_\lambda(u)$ défini par :
$$\boxed{m_\lambda(u)=\max\{k\in[\![1,n]\!],\,(X-\lambda)^k\text{ divise }\chi_u(X)\}.}$$

**Commentaires** ▷ Il s'agit de l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique de $u$. Puisque le polynôme caractéristique $\chi_u$ est de degré $n$, on a : $1\leqslant m_\lambda(u)\leqslant n$.

## L8 p. 4
▷ Si $\chi_u$ est scindé sur $\mathbb{K}$ et si $\lambda_1,\dots,\lambda_p$ sont les valeurs propres de $u$, alors :
$$\chi_u(X)=\prod_{i=1}^{p}(X-\lambda_i)^{m_{\lambda_i}(u)}.$$
▷ Si $\lambda$ est une valeur propre d'une matrice $A$ de $\mathcal{M}_n(\mathbb{K})$, son ordre de multiplicité est défini de manière analogue : il s'agit de l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique de $A$. On le note $m_\lambda(A)$.
Le théorème suivant donne une minoration plus précise de l'ordre de multiplicité d'une valeur propre.

**Théorème 3.8** — Soit $\lambda$ une valeur propre de $u$. L'ordre de multiplicité de $\lambda$ est supérieur ou égal à la dimension du sous-espace propre associé :
$$\boxed{1\leqslant\dim(E_\lambda(u))\leqslant m_\lambda(u)}$$

**Commentaire** ▷ Si $\lambda$ est une valeur propre simple de $\chi_u$, c'est-à-dire de multiplicité égale à 1, l'espace propre associé est une droite vectorielle.

## Diagonalisation

### Endomorphisme diagonalisable

**Définition :** L'endomorphisme $u$ d'un $\mathbb{K}$-espace vectoriel $E$ de dimension finie est dit **diagonalisable** lorsqu'il existe une base de $E$ dans laquelle sa matrice est diagonale.

**Commentaires** ▷ Une telle base est constituée de vecteurs propres de $u$, et n'est pas unique. On parle de base de diagonalisation de $u$.
▷ **Diagonaliser** $u$ consiste à déterminer une base de diagonalisation de $u$. Elle s'obtient (lorsque $u$ est diagonalisable) par **concaténation de bases de chaque sous-espace propre de** $u$.

**Théorème 3.9** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$ de dimension finie. Les propositions suivantes sont équivalentes :
(i) $u$ est diagonalisable ;
(ii) il existe une base de $E$ formée de vecteurs propres de $u$ ;
(iii) la somme des sous-espaces propres de $u$ est égale à $E$ ;
(iv) le polynôme caractéristique de $u$ est scindé sur $\mathbb{K}$ et l'ordre de multiplicité de chaque valeur propre de $u$ est égal à la dimension du sous-espace propre associé.

**Proposition 3.10** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$ de dimension finie. Si le polynôme caractéristique de $u$ est scindé à racines simples, alors $u$ est diagonalisable.

### Projecteur et symétrie

**Théorème 3.11** — Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie et $p$ un projecteur de $E$ différent de $\mathrm{id}_E$ et de l'endomorphisme nul. Alors $p$ est diagonalisable et $\mathrm{Sp}(p)=\{0,1\}$.

**Commentaire** ▷ On rappelle qu'un projecteur $p$ de $E$ est un endomorphisme vérifiant $p^2=p$.

## L8 p. 9
▷ *Synthèse* – Vérifions que $0$, $2$ et $-2$ sont valeurs propres de $u$.
◇ Soit $Q$ un polynôme non nul et posons $P=(X-1)(X+1)Q$. Puisque $P(1)=P(-1)=0$, on a $u(P)=0$. Ainsi $0$ est valeur propre de $u$.
◇ On a $u(X^2)=2X^2$, donc $2$ est valeur propre de $u$.
◇ On a $u(X)=-2X$ donc $-2$ est valeur propre de $u$.
En résumé, on a prouvé que $\mathrm{Sp}(u)=\{0,2,-2\}$ et de plus on a établi que :
$$E_0(u)=\{(X^2-1)Q\mid Q\in\mathbb{R}[X]\},\quad E_2(u)=\mathrm{Vect}(X^2),\quad E_{-2}(u)=\mathrm{Vect}(X).$$

## Comment déterminer les éléments propres de $u\in\mathcal{L}(E)$ si $E$ est un $\mathbb{K}$-espace vectoriel de dimension $n$

**Méthode 3.2** — ▶ On détermine la matrice $A$ de $u$ dans une base de $E$.
▶ On calcule le polynôme caractéristique de $u$ : $\chi_u(X)=\det(XI_n-A)$.
▶ On détermine ses racines dans $\mathbb{K}$.
▶ Pour chaque valeur propre $\lambda$ de $u$, on détermine une base de $E_\lambda(u)=\ker(u-\lambda\,\mathrm{id}_E)$.

**Mise en œuvre :** de l'**exercice 3.11** à l'**exercice 3.17**

**Exemple 3.2** – Soit $T=\begin{pmatrix}1&3\\0&2\end{pmatrix}$. Déterminer les éléments propres de l'endomorphisme $u$ de $\mathcal{M}_2(\mathbb{R})$ défini par :
$$\forall M\in\mathcal{M}_2(\mathbb{R}),\qquad u(M)=TM.$$
▷ Notons $\mathcal{B}=(E_{11},E_{12},E_{21},E_{22})$ la base canonique de $\mathcal{M}_2(\mathbb{R})$. On a :
$$u(E_{11})=E_{11},\ u(E_{12})=E_{12},\ u(E_{21})=\begin{pmatrix}3&0\\2&0\end{pmatrix}=3E_{11}+2E_{21},\ u(E_{22})=\begin{pmatrix}0&3\\0&2\end{pmatrix}=3E_{12}+2E_{22}.$$
On en déduit que la matrice de $u$ dans $\mathcal{B}$ est :
$$A=\begin{pmatrix}1&0&3&0\\0&1&0&3\\0&0&2&0\\0&0&0&2\end{pmatrix}.$$
▷ Puisque $A$ est triangulaire, on a : $\chi_u(X)=(X-1)^2(X-2)^2$. Les valeurs propres de $u$ sont $1$ et $2$.
▷ *Recherche d'une base de $E_1(u)$.* La matrice
$$A-I_4=\begin{pmatrix}0&0&3&0\\0&0&0&3\\0&0&1&0\\0&0&0&1\end{pmatrix}$$
est de rang 2, donc d'après le théorème du rang, $E_1(A)=\ker(A-I_4)$ est de dimension 2. On vient de constater que $E_{11}$ et $E_{12}$ sont des vecteurs propres de $u$ associés à la valeur propre $1$, la famille $(E_{11},E_{12})$ étant libre, c'est une base de $E_1(u)$ : $E_1(u)=\mathrm{Vect}(E_{11},E_{12})$.

## L8 p. 10
▷ *Recherche d'une base de $E_2(u)$.* On a :
$$(A-2I_4)\begin{pmatrix}x\\y\\z\\t\end{pmatrix}=0\iff\begin{pmatrix}-1&0&3&0\\0&-1&0&3\\0&0&0&0\\0&0&0&0\end{pmatrix}\begin{pmatrix}x\\y\\z\\t\end{pmatrix}=0\iff\begin{cases}-x+3z=0\\-y+3t=0\end{cases}.$$
On en déduit que $E_2(A)$ est de dimension 2. De plus, en posant $X_1=\begin{pmatrix}3\\0\\1\\0\end{pmatrix}$ et $X_2=\begin{pmatrix}0\\3\\0\\1\end{pmatrix}$, on définit une famille libre de $E_2(A)$ et donc une base de $E_2(A)$. Ainsi, on a :
$$E_2(u)=\mathrm{Vect}(3E_{11}+E_{21},3E_{12}+E_{22})=\mathrm{Vect}\left(\begin{pmatrix}3&0\\1&0\end{pmatrix},\begin{pmatrix}0&3\\0&1\end{pmatrix}\right).$$

## Comment justifier que $\lambda\in\mathbb{K}$ est valeur propre de $u\in\mathcal{L}(E)$

**Méthode 3.3** — ▶ On détermine un vecteur $x$ non nul vérifiant $u(x)=\lambda x$.
▶ On établit que l'endomorphisme $u-\lambda\,\mathrm{id}_E$ n'est pas injectif.
▶ Si $E$ est de dimension **finie**, on montre que $\lambda$ est racine du polynôme caractéristique de $u$, ce qui revient à établir que $\det(\lambda\,\mathrm{id}_E-u)=0$.

**Exemple 3.3** – Soit $a\in\mathbb{K}$ et $u$ l'endomorphisme de $\mathbb{K}^3$ canoniquement associé à la matrice
$$A=\begin{pmatrix}1&-1&0\\a&-1&1\\0&1+a&3\end{pmatrix}.$$
Déterminer la valeur de $a$ pour que $2$ soit valeur propre de $u$.
$2$ est valeur propre de $u$ si et seulement si $\chi_u(2)=\det(2I_3-A)=0$.
Or $\det(2I_3-A)=-(4+2a)$, ainsi $2$ est valeur propre de $u$ si et seulement si $a=-2$.

## Comment justifier que $x\in E$ est vecteur propre de $u\in\mathcal{L}(E)$

**Méthode 3.4** — ▶ On commence par vérifier que $x$ est non nul.
▶ On établir ensuite que les vecteurs $x$ et $u(x)$ sont colinéaires. On a plusieurs possibilités :
◆ on calcule $u(x)$ et on montre qu'il existe un scalaire $\lambda$ tel que $u(x)=\lambda x$ ;
◆ on montre que $\mathrm{Vect}(x)$ est stable par $u$.

**Exemple 3.4** – Soit $A=\begin{pmatrix}5&-1&1\\-1&3&1\\-1&1&3\end{pmatrix}$ et soit $u$ l'endomorphisme de $\mathbb{R}^3$ canoniquement associé à la matrice $A$. Justifier que $x=(-1,-2,1)$ est un vecteur propre de $u$.

## L9 p. 5
**Attention** Il arrive parfois que l'on parle du spectre d'un endomorphisme $u$ en dimension infinie : il s'agit alors de l'ensemble des scalaires $\lambda$ tels que $u - \lambda\,\mathrm{Id}_E$ soit non *bijectif*, alors que les valeurs propres de $u$ sont les scalaires $\lambda$ tels que $u - \lambda\,\mathrm{Id}_E$ soit non *injectif*. Les éléments du spectre sont appelés les **valeurs spectrales** de $u$.

**Ex. 7.** On a vu à l'exemple 4 de la page 94 que l'endomorphisme $u : P \mapsto XP$ de $\mathbb{K}[X]$ n'admettait pas de valeur propre. En particulier, $0$ n'est pas valeur propre de $u$ et pourtant $u$ est non bijectif puisque son image est contenue dans l'hyperplan d'équation $P(0) = 0$ ($0$ est donc valeur spectrale de $u$).

**Corollaire 6**
Le spectre d'un endomorphisme d'un espace vectoriel de dimension $n$ a au plus $n$ éléments.

**Démonstration.** D'après le corollaire 4 de la page précédente, à toute famille de $p$ valeurs propres deux à deux distinctes on peut associer une famille libre de $p$ vecteurs propres. □

### 4 Éléments propres d'une matrice carrée
Soit $A \in \mathcal{M}_n(\mathbb{K})$.

**Définition 3**
Les **éléments propres** de $A$ sont les éléments propres de son endomorphisme canoniquement associé. Plus précisément :
- on dit que $\lambda \in \mathbb{K}$ est **valeur propre** de $A$ s'il existe $X \in \mathbb{K}^n$ *non nul* tel que $AX = \lambda X$ ;
- on dit que $X \in \mathbb{K}^n$ est un **vecteur propre** de $A$ **associé à la valeur propre** $\lambda \in \mathbb{K}$ si $X$ est *non nul* et vérifie $AX = \lambda X$ ;
- si $\lambda \in \mathbb{K}$ est valeur propre de $A$, le **sous-espace propre** de $A$ **associé à la valeur propre** $\lambda$ est :
$$E_\lambda(A) = \mathrm{Ker}(A - \lambda I_n) = \{X \in \mathbb{K}^n : AX = \lambda X\}\ ;$$
- l'ensemble des valeurs propres de $A$ est appelé le **spectre** de $A$ et noté $\mathrm{Sp}(A)$.

**Remarque** Le scalaire $\lambda$ est valeur propre de $A$ si, et seulement si, $A - \lambda I_n$ est non inversible, c'est-à-dire si, et seulement si, $\mathrm{rg}(A - \lambda I_n) < n$. [Exo 3.4]
De plus, d'après le théorème du rang, $\dim E_\lambda(A) = n - \mathrm{rg}(A - \lambda I_n)$.

**Corollaire 7**
Une matrice $A \in \mathcal{M}_n(\mathbb{K})$ admet au plus $n$ valeurs propres.

**Démonstration.** Le corollaire 6 nous donne le résultat pour l'endomorphisme canoniquement associé à $A$. □

**Point méthode** Pour rechercher les éléments propres d'une matrice $A$, on peut résoudre l'équation $AX = \lambda X$ appelée **équation aux éléments propres**.

## L9 p. 6
**Remarque** On verra comment, à l'aide du polynôme caractéristique ou d'un polynôme annulateur, obtenir les valeurs propres d'une matrice sans résolution de système.

**Ex. 8.** Les valeurs propres d'une matrice triangulaire (supérieure ou inférieure) sont les éléments de sa diagonale. En effet, si $A$ triangulaire a pour diagonale $(a_1, \ldots, a_n)$, pour tout $\lambda \in \mathbb{K}$, la matrice $A - \lambda I_n$ est triangulaire et a pour diagonale $(a_1 - \lambda, \ldots, a_n - \lambda)$ et l'on sait qu'une matrice triangulaire est inversible si, et seulement si, ses coefficients diagonaux sont tous non nuls.

**Ex. 9.** Soit $(a_0, \ldots, a_{n-1}) \in \mathbb{K}^n$.
Déterminons les valeurs propres et les vecteurs propres de la transposée de la matrice compagnon du polynôme $P = X^n - a_{n-1}X^{n-1} - \cdots - a_1 X - a_0$ (cf. remarque de la page 66) :
$$A = \begin{pmatrix} 0 & 1 & 0 & \cdots & 0 \\ \vdots & \ddots & \ddots & \ddots & \vdots \\ \vdots & \ddots & \ddots & \ddots & 0 \\ 0 & \cdots & \cdots & 0 & 1 \\ a_0 & \cdots & \cdots & a_{n-2} & a_{n-1} \end{pmatrix} \in \mathcal{M}_n(\mathbb{K}).$$
Soit $\lambda \in \mathbb{K}$. En posant $X = \begin{pmatrix} x_0 \\ \vdots \\ x_{n-1} \end{pmatrix}$, le système $AX = \lambda X$ se traduit par :
$$\forall i \in [\![0, n-2]\!]\ \ x_{i+1} = \lambda x_i \quad\text{et}\quad a_0 x_0 + \cdots + a_{n-1}x_{n-1} = \lambda x_{n-1}.$$
On a donc $AX = \lambda X$ si, et seulement si :
$$\forall i \in [\![0, n-1]\!]\ \ x_i = \lambda^i x_0 \quad\text{et}\quad x_0\underbrace{(a_0 + a_1\lambda + \cdots + a_{n-1}\lambda^{n-1} - \lambda^n)}_{=-P(\lambda)} = 0.$$
Il y a donc une solution $X$ non nulle si, et seulement si, $P(\lambda) = 0$. Ainsi, le scalaire $\lambda$ est valeur propre de $A$ si, et seulement s'il est racine de $P$, et dans ce cas le sous-espace propre associé est la droite engendrée par le vecteur $\begin{pmatrix} 1 \\ \lambda \\ \vdots \\ \lambda^{n-1} \end{pmatrix}$.

**Remarque** On peut facilement voir sans calcul que les sous-espaces propres de $A$ sont de dimension $1$. En effet, pour tout $\lambda \in \mathbb{K}$, la matrice $A - \lambda I_n$ est de la forme (le bloc encadré est formé des $n-1$ premières lignes et des $n-1$ dernières colonnes) :
$$A = \left(\begin{array}{c|cccc} * & 1 & 0 & \cdots & 0 \\ \vdots & * & \ddots & \ddots & \vdots \\ \vdots & \vdots & \ddots & \ddots & 0 \\ \vdots & * & \cdots & * & 1 \\ \hline * & \cdots & \cdots & \cdots & * \end{array}\right)$$
et donc de rang au moins $n-1$ puisque la matrice extraite indiquée ci-dessus est de rang $n-1$ car triangulaire inférieure avec coefficients diagonaux tous non nuls.

## L9 p. 8
**Remarques** Soit $A \in \mathcal{M}_n(\mathbb{R})$.
- On a l'égalité $\mathrm{Sp}_{\mathbb{R}}(A) = \mathrm{Sp}_{\mathbb{C}}(A) \cap \mathbb{R}$.
  En effet, $\lambda$ est valeur propre de $A$ si, et seulement si, $A - \lambda I_n$ est non inversible, c'est-à-dire si, et seulement si, $\det(A - \lambda I_n) = 0$. Or, pour $\lambda \in \mathbb{R}$, le déterminant de $A - \lambda I_n$ est le même que l'on considère cette matrice comme réelle ou complexe.
- En distinguant les deux sous-espaces propres réel et complexe de $A$ :
$$E_\lambda^{(\mathbb{R})}(A) = \{X \in \mathbb{R}^n : AX = \lambda X\} \quad\text{et}\quad E_\lambda^{(\mathbb{C})}(A) = \{X \in \mathbb{C}^n : AX = \lambda X\},$$
  on a $\dim_{\mathbb{R}} E_\lambda^{(\mathbb{R})}(A) = \dim_{\mathbb{C}} E_\lambda^{(\mathbb{C})}(A)$ puisque chacune de ces deux dimensions est égale à $n - \mathrm{rg}(A - \lambda I_n)$ d'après le théorème du rang.

**Ex. 10.** Soit $A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} \in \mathcal{M}_2(\mathbb{R})$.
Pour $\lambda \in \mathbb{C}$, on a $\det(A - \lambda I_2) = \lambda^2 + 1$, donc la matrice $A - \lambda I_2$ est non inversible si, et seulement si, $\lambda = \pm i$.
On a donc $\mathrm{Sp}_{\mathbb{C}}(A) = \{i, -i\}$ et $\mathrm{Sp}_{\mathbb{R}}(A) = \varnothing$.

**Généralisations**
- En adaptant la démonstration de la proposition 10 de la page précédente, on peut démontrer que si $A$ est une matrice complexe, alors $\mathrm{Sp}(\overline{A}) = \overline{\mathrm{Sp}\,A}$ et que, pour tout $\lambda \in \mathrm{Sp}(A)$, les éléments de $E_\lambda(A)$ et de $E_{\overline{\lambda}}(\overline{A})$ sont conjugués.
- Si $\mathbb{K}'$ est un sous-corps du corps $\mathbb{K}$ et $A \in \mathcal{M}_n(\mathbb{K}')$, alors :
$$\mathrm{Sp}_{\mathbb{K}'}(A) \subset \mathrm{Sp}_{\mathbb{K}}(A) \quad\text{et, plus précisément,}\quad \mathrm{Sp}_{\mathbb{K}'}(A) = \mathrm{Sp}_{\mathbb{K}}(A) \cap \mathbb{K}'.$$

### 5 Utilisation d'un polynôme annulateur
Soit $u \in \mathcal{L}(E)$ et $A \in \mathcal{M}_n(\mathbb{K})$.

**Proposition 11**
Soit $P$ un polynôme à coefficients dans $\mathbb{K}$ et $\lambda \in \mathbb{K}$.
- Si $x \in E_\lambda(u)$, on a $P(u)(x) = P(\lambda)x$.
- Si $X \in E_\lambda(A)$, on a $P(A)X = P(\lambda)X$.

**Démonstration.** Si $u(x) = \lambda x$, on établit, par une récurrence immédiate :
$$\forall k \in \mathbb{N}\quad u^k(x) = \lambda^k x. \qquad (\star)$$
Les deux applications $P \mapsto P(u)(x)$ et $P \mapsto P(\lambda)x$ sont évidemment linéaires de $\mathbb{K}[X]$ dans $E$. La relation $(\star)$ montre qu'elles coïncident sur la base canonique de $\mathbb{K}[X]$ et donc sont égales.
La démonstration est similaire pour les matrices. □

## L9 p. 10
## II Polynôme caractéristique
### 1 Polynôme caractéristique d'une matrice
Soit $A \in \mathcal{M}_n(\mathbb{K})$.
Par définition, $\lambda \in \mathbb{K}$ est valeur propre de $A \in \mathcal{M}_n(\mathbb{K})$ si, et seulement si, la matrice $A - \lambda I_n$ est non inversible donc si, et seulement si, $\det(\lambda I_n - A) = 0$.
Comme le déterminant d'une matrice est une fonction polynomiale en ses coefficients et que les coefficients de $\lambda I_n - A$ sont polynomiaux en $\lambda$, on en déduit que $\det(\lambda I_n - A)$ est polynomiale en $\lambda$. Cela permet de poser la définition suivante.

**Définition 4**
On appelle **polynôme caractéristique** de $A$, et l'on note $\chi_A$, l'unique polynôme tel que :
$$\forall \lambda \in \mathbb{K}\quad \chi_A(\lambda) = \det(\lambda I_n - A).$$

**Remarques**
- Il y a bien unicité d'un tel polynôme. En effet, $\mathbb{K}$ étant un sous-corps de $\mathbb{C}$, il contient $\mathbb{Q}$, qui est infini, et donc deux polynômes ayant même fonction polynomiale associée sont égaux.
- Par abus, on note parfois $\chi_A(X) = \det(XI_n - A)$ que l'on peut considérer comme déterminant d'une matrice à coefficients dans le corps $\mathbb{K}(X)$ des fractions rationnelles. Il s'agit d'un léger abus dans le cadre du programme. En effet, on a défini uniquement le déterminant d'une matrice à coefficients dans un sous-corps de $\mathbb{C}$.
- Si $A \in \mathcal{M}_n(\mathbb{R})$, son polynôme caractéristique $\chi_A$ est identique que l'on considère $A$ comme une matrice réelle ou comme une matrice complexe.

**Ex. 13.** On a $\chi_A = \chi_{A^T}$. En effet, pour tout $\lambda \in \mathbb{K}$, on a :
$$\chi_{A^T}(\lambda) = \det(\lambda I_n - A^T) = \det\big((\lambda I_n - A)^T\big) = \det(\lambda I_n - A) = \chi_A(\lambda).$$

**Proposition 14** [Exo 3.8]
Le polynôme caractéristique $\chi_A$ est un polynôme unitaire de degré $n$ et l'on a :
$$\chi_A = X^n - (\mathrm{tr}\,A)\,X^{n-1} + \cdots + (-1)^n \det A.$$
(Démonstration page 123)

**Principe de démonstration.** Rappelons que, si $A = (a_{i,j})_{1\leqslant i,j\leqslant n} \in \mathcal{M}_n(\mathbb{K})$, on a :
$$\det A = \sum_{\sigma \in S_n} \varepsilon(\sigma)a_{\sigma(1),1}\cdots a_{\sigma(n),n} \quad (\varepsilon(\sigma) \text{ représente la signature de } \sigma).$$
On remarque que $\lambda \mapsto \det(\lambda I_n - A) - \prod_{i=1}^{n}(\lambda - a_{i,i})$ est une fonction polynomiale de degré strictement inférieur à $n-1$.

## L9 p. 11
**Point méthode**
Le polynôme caractéristique de $A \in \mathcal{M}_2(\mathbb{K})$ est $X^2 - (\mathrm{tr}\,A)X + \det A$.

**Remarques**
- Lorsque $n \geqslant 3$, les autres coefficients du polynôme caractéristique n'ont pas été explicités, car il n'ont pas d'expression aussi simple.
- Rappelons que, par convention, un déterminant de taille nulle est égal à $1$.
  Pour $n = 0$, on a donc $\chi_A = 1$ et il s'agit bien d'un polynôme unitaire de degré $0$.

**Proposition 15**
Deux matrices semblables ont même polynôme caractéristique.

**Démonstration.** Soit $A \in \mathcal{M}_n(\mathbb{K})$ et $P \in \mathcal{GL}_n(\mathbb{K})$. On a, pour tout $\lambda \in \mathbb{K}$ :
$$\chi_{P^{-1}AP}(\lambda) = \det(\lambda I_n - P^{-1}AP) = \det\big(P^{-1}(\lambda I_n - A)P\big) = \det(\lambda I_n - A) = \chi_A(\lambda).\quad □$$

**Ex. 14.** Soit $(A, B) \in \mathcal{M}_n(\mathbb{K})^2$. Montrons que $\chi_{AB} = \chi_{BA}$.
- Dans le cas où $A$ est inversible, les matrices $AB$ et $BA$ sont semblables d'après l'égalité $AB = A(BA)A^{-1}$. Elles ont donc même polynôme caractéristique.
- Dans le cas général, pour $t \in \mathbb{K}$, posons $A_t = A - tI_n$.
  Le polynôme $\chi_A$ étant non nul, il admet un nombre fini de racines, donc il y a une infinité de scalaires $t$ pour lesquels $A_t$ est inversible. Pour de tels $t$, on a donc $\chi_{A_tB} = \chi_{BA_t}$.
  Fixons $\lambda \in \mathbb{K}$, on a donc $\det(A_tB - \lambda I_n) = \det(BA_t - \lambda I_n)$ pour une infinité de scalaires $t$. Comme les deux fonctions :
$$t \mapsto \det(A_tB - \lambda I_n) \quad\text{et}\quad t \mapsto \det(BA_t - \lambda I_n)$$
  sont polynomiales (les coefficients des matrices $A_tB - \lambda I_n$ et $BA_t - \lambda I_n$ sont polynomiaux en $t$) et qu'elles coïncident sur un ensemble infini, les polynômes associés sont égaux et donc en particulier ont la même valeur en $0$, ce qui donne $\det(AB - \lambda I_n) = \det(BA - \lambda I_n)$.

### 2 Exemples de calculs de polynômes caractéristiques

**Ex. 15.** Si $M$ est une matrice triangulaire supérieure par blocs de la forme $\begin{pmatrix} A & C \\ 0 & D \end{pmatrix}$, alors son polynôme caractéristique est $\chi_M = \chi_A\chi_D$ puisqu'un calcul par blocs donne :
$$\forall \lambda \in \mathbb{K}\quad \chi_M(\lambda) = \det\begin{pmatrix} \lambda I_p - A & -C \\ 0 & \lambda I_q - D \end{pmatrix} = \chi_A(\lambda)\chi_D(\lambda).$$
[Exo 3.9] Ce résultat se généralise à toute matrice triangulaire (supérieure ou inférieure) par blocs : le polynôme caractéristique est le produit des polynômes caractéristiques des blocs diagonaux.
[Exo 3.10] En particulier, pour des blocs de taille $1$, on obtient le résultat suivant.

## L9 p. 12
**Proposition 16**
Si $A \in \mathcal{M}_n(\mathbb{K})$ est triangulaire de diagonale $(\alpha_1, \ldots, \alpha_n)$, alors son polynôme caractéristique est $\prod_{k=1}^{n}(X - \alpha_k)$.

**Ex. 16. Polynôme caractéristique d'une matrice compagnon.** Soit $(a_0, \ldots, a_{n-1}) \in \mathbb{K}^n$ et :
$$A = \begin{pmatrix} 0 & \cdots & \cdots & 0 & a_0 \\ 1 & \ddots & \ddots & \vdots & \vdots \\ 0 & \ddots & \ddots & \vdots & \vdots \\ \vdots & \ddots & \ddots & 0 & a_{n-2} \\ 0 & \cdots & 0 & 1 & a_{n-1} \end{pmatrix} \in \mathcal{M}_n(\mathbb{K}).$$
Soit $\lambda \in \mathbb{K}$. Calculons, pour commencer, le déterminant de :
$$A - \lambda I_n = \begin{pmatrix} -\lambda & 0 & \cdots & 0 & a_0 \\ 1 & \ddots & \ddots & \vdots & \vdots \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & -\lambda & a_{n-2} \\ 0 & \cdots & 0 & 1 & a_{n-1} - \lambda \end{pmatrix}.$$
Par l'opération $L_1 \leftarrow L_1 + \lambda L_2 + \cdots + \lambda^{n-1}L_n$ (qui conserve le déterminant comme suite de transvections), la matrice $A - \lambda I_n$ se transforme en :
$$\begin{pmatrix} 0 & 0 & \cdots & 0 & \alpha \\ 1 & -\lambda & \ddots & \vdots & a_1 \\ 0 & \ddots & \ddots & 0 & \vdots \\ \vdots & \ddots & \ddots & -\lambda & a_{n-2} \\ 0 & \cdots & 0 & 1 & a_{n-1} - \lambda \end{pmatrix}$$
où $\alpha = a_0 + a_1\lambda + \cdots + a_2\lambda^{n-2} + a_{n-1}\lambda^{n-1} - \lambda^n$.
Un développement suivant la première ligne donne alors $(-1)^n\chi_A(\lambda) = \det(A - \lambda I_n) = (-1)^{n+1}\alpha$.
Le polynôme caractéristique de $A$ est donc $\chi_A = X^n - a_{n-1}X^{n-1} - \cdots - a_0$.

**Point méthode** Comme on l'a fait dans l'exemple précédent, il est parfois plus intéressant de calculer $\det(A - \lambda I_n) = (-1)^n\chi_A(\lambda)$ plutôt que $\det(\lambda I_n - A) = \chi_A(\lambda)$.

### 3 Polynôme caractéristique et spectre

**Proposition 17**
Un scalaire $\lambda \in \mathbb{K}$ est une valeur propre de $A$ si, et seulement s'il est racine du polynôme caractéristique de $A$.

**Démonstration.** Un scalaire $\lambda$ est valeur propre de $A$ si, et seulement si, $A - \lambda I_n \notin \mathcal{GL}_n(\mathbb{K})$, c'est-à-dire si, et seulement si, $\det(A - \lambda I_n) = 0$.
Comme $\det(A - \lambda I_n) = (-1)^n\chi_A(\lambda)$, on en déduit le résultat. □

## L9 p. 13
**Remarque** Comme on sait que le polynôme caractéristique d'une matrice de taille $n$ est de degré $n$ (proposition 14 de la page 101), cela permet donc de retrouver qu'une matrice carrée de taille $n$ a au plus $n$ valeurs propres.

**Ex. 17.** Les valeurs propres d'une matrice triangulaire sont ses coefficients diagonaux.

**Point méthode** La proposition 17 de la page précédente montre l'importance pratique d'obtenir, dans la mesure du possible, le polynôme caractéristique sous forme factorisée. On réalise dans les cas concrets cet objectif en calculant le déterminant de $A - \lambda I_n$ par opérations élémentaires afin (suivant les cas) :
- de faire apparaître des facteurs communs dans les lignes ou les colonnes,
- de se ramener à une matrice triangulaire (au moins en partie).

**Ex. 18.** Déterminons le spectre de $A = \begin{pmatrix} 3 & 5 & -6 \\ 4 & 7 & -9 \\ 3 & 6 & -7 \end{pmatrix}$.
Commençons par remarquer que $A\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} = 2\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, ce qui montre que $2$ est valeur propre et que la somme des colonnes de $A - 2I_3$ est nulle. Cela incite, dans le calcul du polynôme caractéristique, à ajouter à une colonne la somme des autres.
Soit $\lambda \in \mathbb{C}$. Ajoutons donc à la dernière colonne de $A - \lambda I_3$ la somme des deux autres pour pouvoir factoriser par $2 - \lambda$ :
$$\det(A - \lambda I_3) = \begin{vmatrix} 3-\lambda & 5 & 2-\lambda \\ 4 & 7-\lambda & 2-\lambda \\ 3 & 6 & 2-\lambda \end{vmatrix} = (2-\lambda)\begin{vmatrix} 3-\lambda & 5 & 1 \\ 4 & 7-\lambda & 1 \\ 3 & 6 & 1 \end{vmatrix}.$$
Cela donne ensuite, par les opérations élémentaires $L_1 \leftarrow L_1 - L_3$ et $L_2 \leftarrow L_2 - L_3$ :
$$\det(A - \lambda I_3) = (2-\lambda)\begin{vmatrix} -\lambda & -1 & 0 \\ 1 & 1-\lambda & 0 \\ 3 & 6 & 1 \end{vmatrix} = (2-\lambda)\begin{vmatrix} -\lambda & -1 \\ 1 & 1-\lambda \end{vmatrix} = (2-\lambda)(\lambda^2 - \lambda + 1).$$
On a donc $\mathrm{Sp}_{\mathbb{C}}(A) = \{2, -j, -j^2\}$ et $\mathrm{Sp}_{\mathbb{R}}(A) = \{2\}$.

**Remarque** Soit $A \in \mathcal{M}_n(\mathbb{K})$, avec $n \in \mathbb{N}^*$.
En utilisant la proposition 17 de la page précédente, on voit que :
- si $\mathbb{K} = \mathbb{C}$, alors $A$ a au moins une valeur propre, d'après le théorème de d'Alembert-Gauss,
- si $\mathbb{K} = \mathbb{R}$ et si $n$ est impair, alors $A$ a au moins une valeur propre réelle d'après le théorème des valeurs intermédiaires.

## L9 p. 14
### 4 Polynôme caractéristique d'un endomorphisme
Dans toute cette section, on suppose $E$ de dimension finie $n$ et l'on considère un endomorphisme $u$ de $E$.

**Définition 5**
On appelle **polynôme caractéristique** de $u$, et l'on note $\chi_u$, l'unique polynôme vérifiant :
$$\forall \lambda \in \mathbb{K}\quad \chi_u(\lambda) = \det(\lambda\,\mathrm{Id}_E - u),$$
c'est-à-dire le polynôme caractéristique de sa matrice dans n'importe quelle base.

En particulier, si $u$ est l'endomorphisme canoniquement associé à la matrice $A$, alors $\chi_u = \chi_A$.

**Attention** La notion de polynôme caractéristique d'un endomorphisme n'a aucun sens si $E$ n'est pas de dimension finie.

**Ex. 19.** Soit $u \in \mathcal{L}(E)$ de rang $1$.
Pour calculer son polynôme caractéristique, écrivons sa matrice dans une base bien choisie. Complétons une base de $\mathrm{Im}\,u$ en une base de $E$. Dans une telle base, la matrice de $u$ a la forme triangulaire :
$$\begin{pmatrix} \alpha_{1,1} & \ldots & \ldots & \alpha_{1,n} \\ 0 & \ldots & \ldots & 0 \\ \vdots & & & \vdots \\ 0 & \ldots & \ldots & 0 \end{pmatrix}.$$
Son polynôme caractéristique est donc $X^{n-1}(X - \alpha_{1,1})$ et comme $\alpha_{1,1}$ est la trace de $u$, on obtient :
$$\chi_u(X) = X^{n-1}(X - \mathrm{tr}\,u).$$

**Proposition 18**
Un scalaire $\lambda \in \mathbb{K}$ est une valeur propre de $u$ si, et seulement si, c'est une racine du polynôme caractéristique de $u$.

**Démonstration.** Un scalaire $\lambda \in \mathbb{K}$ est une valeur propre de $u$ si, et seulement si, $u - \lambda\,\mathrm{Id}_E$ n'est pas inversible, c'est-à-dire :
$$\chi_u(\lambda) = \det(\lambda\,\mathrm{Id}_E - u) = 0.\quad □$$

**Remarques**
- On retrouve le fait qu'un endomorphisme d'un espace vectoriel de dimension $n$ a au plus $n$ valeurs propres distinctes.
- Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie $n \neq 0$.
  D'après la remarque de la page ci-contre :
  - si $\mathbb{K} = \mathbb{C}$, alors $u$ a au moins une valeur propre,
  - si $\mathbb{K} = \mathbb{R}$ et si $n$ est impair, alors $u$ a au moins une valeur propre.

**Attention** Comme le montre l'exemple 4 de la page 94, en dimension infinie, un endomorphisme d'un $\mathbb{C}$-espace vectoriel n'admet pas nécessairement de valeur propre.

## L9 p. 15
**Proposition 19**
Si $F$ est un sous-espace vectoriel de $E$ stable par $u$, alors le polynôme caractéristique de l'endomorphisme induit par $u$ sur $F$ divise $\chi_u$. (Démonstration page 123)

**Remarques**
- On a donc, en particulier, l'inclusion $\mathrm{Sp}(u_F) \subset \mathrm{Sp}\,u$.
- Le polynôme caractéristique d'un endomorphisme $u$ stabilisant les sous-espaces vectoriels d'une décomposition $E = E_1 \oplus \cdots \oplus E_p$ est :
$$\chi_u = \prod_{i=1}^{p} \chi_{u_i},$$
  où, pour tout $i \in [\![1,p]\!]$, $u_i$ est l'endomorphisme induit par $u$ sur $E_i$.
  En effet, si $(\mathcal{B}_1, \ldots, \mathcal{B}_p)$ est une base de $E$ adaptée à la décomposition considérée, la matrice de $u$ dans cette base est $A = \mathrm{Diag}(A_1, \ldots, A_p)$ où $A_i$ est, pour tout $i \in [\![1,p]\!]$, la matrice de $u_i$ dans la base $\mathcal{B}_i$ de $E_i$.
  Alors, pour tout $\lambda \in \mathbb{K}$ :
$$\lambda I_n - A = \mathrm{Diag}(\lambda I_{n_1} - A_1, \ldots, \lambda I_{n_p} - A_p),$$
  en notant $n_1, \ldots, n_p$ les dimensions de $E_1, \ldots, E_p$. Le résultat s'ensuit par calcul du déterminant d'une matrice diagonale par blocs.

### 5 Ordre de multiplicité d'une valeur propre
Soit $u \in \mathcal{L}(E)$, où $E$ est toujours supposé de dimension finie.

**Définition 6**
On appelle **ordre de multiplicité** d'une valeur propre $\lambda$ de $u$, son ordre de multiplicité en tant que racine du polynôme caractéristique de $u$.
On définit de même l'ordre de multiplicité des valeurs propres d'une matrice.

**Remarque** En particulier, une valeur propre de $u$ est dite simple, double, triple… si c'est une racine simple, double, triple… du polynôme caractéristique de $u$.

**Notation** Dans la suite, l'ordre de multiplicité de $\lambda$ sera noté $m(\lambda)$.

**Attention** La notion d'ordre de multiplicité n'a pas de sens en dimension infinie.

**Proposition 20**
Pour tout $\lambda \in \mathrm{Sp}(u)$, on a :
$$1 \leqslant \dim E_\lambda(u) \leqslant m(\lambda).$$

**Démonstration.** Notons $n(\lambda)$ la dimension du sous-espace propre $E_\lambda(u)$.
Comme $E_\lambda(u)$ est non réduit à $\{0\}$, on a $1 \leqslant n(\lambda)$. De plus, $E_\lambda(u)$ est stable par $u$ et l'endomorphisme induit par $u$ sur $E_\lambda(u)$ est l'homothétie $\lambda\,\mathrm{Id}_{E_\lambda(u)}$ ; son polynôme caractéristique vaut donc $(X - \lambda)^{n(\lambda)}$. D'après la proposition 19, il divise $\chi_u(X)$, ce qui donne $n(\lambda) \leqslant m(\lambda)$. □

## L9 p. 16
**Ex. 20.** Si $u$ est de rang inférieur ou égal à $r$, le polynôme $\chi_u$ est divisible par $X^{n-r}$, puisque le noyau $\mathrm{Ker}\,u = E_0(u)$ est de dimension supérieure ou égale à $n - r$.

**Ex. 21.** Ainsi, le polynôme caractéristique de la matrice :
$$A = \left(\begin{array}{ccc|c} & & & \alpha_1 \\ & 0 & & \vdots \\ & & & \alpha_{n-1} \\ \hline \alpha_1 & \cdots & \alpha_{n-1} & 0 \end{array}\right)$$
de rang inférieur ou égal à $2$ est de la forme :
$$\chi_A = X^{n-2}\left(X^2 + aX + b\right).$$
Comme la trace de $A$ est nulle, on en déduit $a = 0$, mais la valeur de $b$ n'est pas facile à trouver de cette façon. Nous allons donc procéder autrement.
Supposons les $\alpha_i$ non tous nuls (sinon, $A = 0$ et $\chi_A = X^n$). En notant $(e_1, \ldots, e_n)$ la base canonique de $\mathbb{K}^n$, une base de l'image de l'endomorphisme $u$ canoniquement associé à $A$ est donnée par les vecteurs $e_n$ et $e_0 = u(e_n) = \sum_{i=1}^{n-1}\alpha_i e_i$. Complétons $(e_n, e_0)$ en une base $\mathcal{B}$ de $E$. On a $u(e_0) = \sum_{i=1}^{n-1}\alpha_i u(e_i) = \sum_{i=1}^{n-1}\alpha_i^2 e_n$, donc en posant $\beta = \sum_{i=1}^{n-1}\alpha_i^2$, la matrice de $u$ dans $\mathcal{B}$ est de la forme :
$$M = \left(\begin{array}{cc|c} 0 & \beta & * \\ 1 & 0 & \\ \hline \multicolumn{2}{c|}{0} & 0 \end{array}\right).$$
On a donc $\chi_A = \chi_u = \chi_M = X^{n-2}(X^2 - \beta)$.

**Corollaire 21**
Si $\lambda$ est valeur propre simple de $u$, alors $\dim E_\lambda(u) = 1$.

**Remarque** Le spectre de $u$ est, par définition, l'ensemble des racines de $\chi_u$ dans $\mathbb{K}$. Comme dans le cas des polynômes, on distinguera soigneusement les notions d'ensemble et de liste des valeurs propres de $u$.
- L'ensemble des valeurs propres est le spectre de $u$. S'il est égal à $\{\lambda_1, \ldots, \lambda_p\}$, avec $\lambda_1, \ldots, \lambda_p$ distincts deux à deux, alors on a :
$$\chi_u = Q\prod_{i=1}^{p}(X - \lambda_i)^{m(\lambda_i)}$$
  où $Q \in \mathbb{K}[X]$ n'a pas de racine dans $\mathbb{K}$ et les $m(\lambda_i)$ sont les ordres de multiplicité.
- Une liste des valeurs propres comptées avec ordre de multiplicité est une famille de scalaires répétant les valeurs propres avec leurs multiplicités. Une telle liste est unique à l'ordre près et si $(\mu_1, \ldots, \mu_s)$ en est une, alors on a :
$$\chi_u = Q\prod_{i=1}^{s}(X - \mu_i)$$
  où $Q \in \mathbb{K}[X]$ n'a pas de racine dans $\mathbb{K}$.

## L9 p. 17
**Ex. 22.** La diagonale d'une matrice triangulaire constitue une liste de ses valeurs propres, comptées avec leur ordre de multiplicité.

- Bien sûr, la liste $(\mu_1, \ldots, \mu_s)$ est formée des $\lambda_1, \ldots, \lambda_p$ répétés autant de fois que leur multiplicité, c'est-à-dire, à l'ordre près :
$$(\mu_1, \ldots, \mu_s) = (\underbrace{\lambda_1, \ldots, \lambda_1}_{m(\lambda_1)\text{ fois}}, \ldots\ldots, \underbrace{\lambda_p, \ldots, \lambda_p}_{m(\lambda_p)\text{ fois}}).$$
  On a donc :
$$s = m(\lambda_1) + \cdots + m(\lambda_p).$$
- Si $\chi_u$ est scindé, alors on a $s = n$ et :
$$\chi_u = \prod_{k=1}^{p}(X - \lambda_k)^{m(\lambda_k)} = \prod_{i=1}^{n}(X - \mu_i).$$

**Proposition 22**
Si $\chi_u = \prod_{i=1}^{n}(X - \mu_i)$ est scindé, alors :
$$\mathrm{tr}\,u = \sum_{i=1}^{n}\mu_i \quad\text{et}\quad \det u = \prod_{i=1}^{n}\mu_i.$$

**Démonstration.** C'est une conséquence des relations entre les coefficients et les racines d'un polynôme scindé, puisque :
$$\chi_u = X^n - (\mathrm{tr}\,u)\,X^{n-1} + \cdots + (-1)^n\det u.\quad □$$

**Autre formulation** Si $\mathrm{Sp}(u) = \{\lambda_1, \ldots, \lambda_p\}$, avec $\lambda_1, \ldots, \lambda_p$ distincts deux à deux :
$$\mathrm{tr}\,u = \sum_{i=1}^{p} m(\lambda_i)\lambda_i \quad\text{et}\quad \det u = \prod_{i=1}^{p}\lambda_i^{m(\lambda_i)}.$$

**Remarques**
- Tout endomorphisme d'un espace vectoriel complexe de dimension finie a un polynôme caractéristique scindé puisque tout polynôme non nul de $\mathbb{C}[X]$ est scindé.
- Il existe des endomorphismes d'espace vectoriel réel de dimension finie dont le polynôme caractéristique n'est pas scindé.
  Par exemple, la rotation d'angle $\theta \not\equiv 0\ [\pi]$ du plan euclidien $\mathbb{R}^2$, de matrice, dans la base canonique :
$$R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$$
  a pour polynôme caractéristique :
$$X^2 - 2X\cos\theta + 1.$$
  Il n'est donc pas scindé sur $\mathbb{R}$, puisque ses racines $e^{i\theta}$ et $e^{-i\theta}$ sont non réelles.

## L9 p. 28
On peut compléter $(u, v)$ en une base de $\mathbb{K}^3$ à l'aide de $w = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$.
  En notant $P = \begin{pmatrix} 2 & 3 & 1 \\ 1 & 3 & 0 \\ -1 & -4 & 0 \end{pmatrix}$, la matrice de passage de la base canonique de $\mathbb{K}^3$ à la base $(u, v, w)$, il existe $(\alpha, \beta, \gamma) \in \mathbb{K}^3$ tel que :
$$P^{-1}AP = \begin{pmatrix} 0 & 0 & \alpha \\ 0 & -1 & \beta \\ 0 & 0 & \gamma \end{pmatrix} \quad\text{avec}\quad \gamma = -1 \text{ puisque } \mathrm{tr}\,A = -2.$$
  On pourrait alors calculer $P^{-1} = \begin{pmatrix} 0 & 4 & 3 \\ 0 & -1 & -1 \\ 1 & -5 & -3 \end{pmatrix}$ pour obtenir $P^{-1}AP$ mais il est plus simple d'écrire $Aw = \begin{pmatrix} 0 \\ -1 \\ 2 \end{pmatrix} = 2u - v - w$ (par résolution d'un système) pour en déduire la matrice, dans la base $(u, v, w)$, de l'endomorphisme canoniquement associé à $A$, soit $P^{-1}AP = \begin{pmatrix} 0 & 0 & 2 \\ 0 & -1 & -1 \\ 0 & 0 & -1 \end{pmatrix}$.

### 3 Théorème de Cayley-Hamilton

**Théorème 37 (Théorème de Cayley-Hamilton)**
Le polynôme caractéristique de $u$ annule $u$, c'est-à-dire $\chi_u(u) = 0$.
De même, si $A \in \mathcal{M}_n(\mathbb{K})$, alors $\chi_A(A) = 0$. (Démonstration (non exigible) page 125)

**Corollaire 38**
Le polynôme minimal d'un endomorphisme d'un espace vectoriel de dimension finie $n$ est de degré inférieur ou égal à $n$.
On a le même résultat pour une matrice carrée de taille $n$.

**Démonstration.** En effet, le polynôme minimal, qui divise tout polynôme annulateur, divise le polynôme caractéristique qui est de degré $n$. □

### 4 Utilisation d'un polynôme annulateur

**Remarque** Rappelons qu'un polynôme scindé est *non nul* par définition.

**Théorème 39**
L'endomorphisme $u$ est trigonalisable si, et seulement s'il possède un polynôme annulateur scindé.
On a le même résultat pour $A \in \mathcal{M}_n(\mathbb{K})$. (Démonstration page 126)

**Principe de démonstration.**
- Si $u$ est trigonalisable, son polynôme caractéristique est scindé, et il est annulateur d'après le théorème de Cayley-Hamilton.
- Pour la réciproque, on procède par récurrence, à l'aide du point méthode de la page 116.

## L9 p. 32
## Démonstrations

**Proposition 1** Soit $u$ et $v$ deux endomorphismes qui commutent.
Soit $\lambda$ une valeur propre de $u$ ; comme $u$ et $v$ commutent, il en est de même de $u - \lambda\,\mathrm{Id}_E$ et $v$. D'après la proposition 11 de la page 57, $E_\lambda(u) = \mathrm{Ker}(u - \lambda\,\mathrm{Id}_E)$ est stable par $v$.

**Proposition 3** Les polynômes $(X - \lambda_1), \ldots, (X - \lambda_p)$ sont premiers entre eux deux à deux puisqu'irréductibles, unitaires et distincts. En posant $P = (X - \lambda_1)\cdots(X - \lambda_p)$, le lemme de décomposition des noyaux donne :
$$\mathrm{Ker}\,P(u) = \bigoplus_{i\in[\![1,p]\!]} \mathrm{Ker}(u - \lambda_i\,\mathrm{Id}_E),$$
ce qui montre que les sous-espaces propres $E_{\lambda_i}(u) = \mathrm{Ker}(u - \lambda_i\,\mathrm{Id}_E)$ sont en somme directe.

**Proposition 13**
- On sait, d'après la proposition 12, que toute valeur propre de $u$ est racine de $\pi_u$.
- Réciproquement, soit $\mu$ une racine de $\pi_u$.
  On peut alors écrire $\pi_u = (X - \mu)P$, avec $0 \leqslant \deg(P) < \deg(\pi_u)$. Par minimalité de $\pi_u$, le polynôme $P$ n'est pas annulateur de $u$, donc $P(u) \neq 0$ et il existe $x \in E$ tel que $y = P(u)(x) \neq 0$. Alors, $u(y) - \mu y = (u - \mu\,\mathrm{Id}_E)\big(P(u)(x)\big) = \pi_u(u)(x) = 0$, ce qui prouve que $\mu$ est valeur propre de $u$.

**Proposition 14** Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}$. Le déterminant de la matrice $(\lambda I_n - A)$ étant donné par :
$$\sum_{\sigma\in S_n}\varepsilon(\sigma)\big(\lambda\delta_{\sigma(1),1} - a_{\sigma(1),1}\big)\cdots\big(\lambda\delta_{\sigma(n),n} - a_{\sigma(n),n}\big),$$
la fonction $\lambda \mapsto \det(\lambda I_n - A)$ est polynomiale de degré inférieur ou égal à $n$.
Soit $\sigma \in S_n$ différente de l'identité. Il existe alors au moins deux éléments distincts $i$ et $j$ de $[\![1,n]\!]$ tels que $\delta_{\sigma(i),i}$ et $\delta_{\sigma(j),j}$ soient nuls et le terme :
$$\varepsilon(\sigma)\big(X\delta_{\sigma(1),1} - a_{\sigma(1),1}\big)\cdots\big(X\delta_{\sigma(n),n} - a_{\sigma(n),n}\big)$$
est de degré inférieur ou égal à $n-2$. Les termes de degré $n$ et $n-1$ de $\chi_A$ sont donc ceux du produit qui correspond à $\sigma = \mathrm{Id}_{[\![1,n]\!]}$ :
$$(X - a_{1,1})\cdots(X - a_{n,n}),$$
soit respectivement $X^n$ et $-(a_{1,1} + \cdots + a_{n,n})X^{n-1} = -\mathrm{tr}(A)X^{n-1}$.
On obtient finalement le terme constant de $\chi_A$ en évaluant en $0$.

**Proposition 19** Soit $p$ la dimension de $F$ et $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$ adaptée à $F$, c'est-à-dire telle que $\mathcal{B}_F = (e_1, \ldots, e_p)$ soit une base de $F$.
La matrice de $u$ dans $\mathcal{B}$ est alors de la forme $\begin{pmatrix} A & B \\ 0 & D \end{pmatrix}$, où $A$ est la matrice de $u_F$ dans la base $\mathcal{B}_F$. Le polynôme caractéristique de $u$, égal à $\chi_A\chi_D$ (cf. exemple 15 de la page 102), est donc divisible par le polynôme caractéristique $\chi_A$ de $u_F$.
