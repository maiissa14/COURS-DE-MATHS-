# Partie II : lignes du tableau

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

# Passages sources

## L1 p. 3
**Exemple 4.**
Montrer plus généralement que pour une matrice triangulaire
$$T=\begin{pmatrix}\lambda_1&*&\cdots&*\\0&\lambda_2&\ddots&\vdots\\\vdots&\ddots&\ddots&*\\0&\cdots&0&\lambda_n\end{pmatrix}$$
on a :
$$P(T)=\begin{pmatrix}P(\lambda_1)&*&\cdots&*\\0&P(\lambda_2)&\ddots&\vdots\\\vdots&\ddots&\ddots&*\\0&\cdots&0&P(\lambda_n)\end{pmatrix}$$
pour tout polynôme $P(X)\in\mathbb{K}[X]$. Les coefficients au-dessus de la diagonale peuvent avoir une expression compliquée, mais les coefficients diagonaux sont obtenus simplement en leur appliquant le polynôme $P$.

**Mini-exercices.**
1. Soit $A=\begin{pmatrix}-2&1\\0&3\end{pmatrix}$. Pour $P(X)=X^2-X$, calculer $P(A)$. Idem avec $P(X)=X^3-X$, puis $P(X)=X^4-X$.
2. Soit $f:\mathbb{R}^3\to\mathbb{R}^3$, $f(x,y,z)=(\frac{y}{2},-x,3z)$. Pour $P(X)=X^n$, calculer $P(f)$ en fonction de $n\geqslant1$ (commencer par les petites valeurs de $n$ : $n=1,2,3,4,\ldots$).
3. Soient $A=\begin{pmatrix}2&-3\\-4&1\end{pmatrix}$, $P(X)=X^2-3X$. Montrer que $P(A)=10I_2$. Factoriser $P(X)$ et en déduire $A^{-1}$. Faire un travail similaire pour $A=\begin{pmatrix}1&0&-2\\0&-4&1\\1&0&-1\end{pmatrix}$, $P(X)=X^3+4X^2+X$.
4. Soient $A,A',B$ des matrices (avec $B$ inversible) telles que $A'=BAB^{-1}$. Montrer que, pour tout polynôme $P(X)\in\mathbb{K}[X]$, $P(A')=BP(A)B^{-1}$.
5. Trouver une matrice $A$ de taille $3\times3$ telle que $A^2\neq0$, mais $A^3=0$. Trouver une matrice $B$ de taille $3\times3$ telle que $B^2\neq I_3$, mais $B^3=I_3$.

## 2. Sous-espaces stables
### 2.1. Définition
**Définition 1.**
Soit $E$ un $\mathbb{K}$-espace vectoriel. Soit $f\in\mathcal{L}(E)$. Le sous-espace vectoriel $F$ de $E$ est **stable** par $f$ si :
$$\forall x\in F\quad f(x)\in F.$$

Autrement dit, $F$ est stable par $f$ si $f(F)\subset F$.
Un premier exemple : les sous-espaces propres de $f$ sont stables par $f$. En effet, si $F=\mathrm{Ker}(f-\lambda\,\mathrm{id}_E)$ alors, pour $x\in F$, $f(x)=\lambda x\in F$.

**Exemple 5.**
Soit $(e_1,e_2,e_3)$ la base canonique de $\mathbb{R}^3$. Soit $r_\theta$ la rotation d’axe vertical $e_3$ et d’angle $\theta$. L’endo-

## L3 p. 5
(Dans les démonstrations à trous, les passages remplis après les pointillés sont transcrits à la suite du texte imprimé.)

Chapitre 9 — RÉDUCTION DES ENDOMORPHISMES ET DES MATRICES

1. Éléments propres d'un endomorphisme
1.1. Valeurs propres d'un endomorphisme

Définition : Valeur propre d'un endomorphisme
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
• Un scalaire $\lambda$ est une **valeur propre de $u$** s'il existe un vecteur **non nul** $x$ de $E$ tel que : $u(x)=\lambda x$.
• L'ensemble des valeurs propres de l'endomorphisme $u$ est appelé spectre de $u$ et noté $Sp(u)$.

Exemple 1.1.1 : Soit $p$ un projecteur de $E$, sur $F$ parallèlement à $G$ avec $F \oplus G = E$. Déterminer les valeurs propres de $p$.

1.2. Vecteurs propres d'un endomorphisme

Définition : Vecteur propre d'un endomorphisme
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $x$ un vecteur **non nul** de $E$.
Le vecteur $x$ est un **vecteur propre de $u$** s'il existe un scalaire $\lambda$ de $K$ tel que : $u(x)=\lambda x$.

Remarque : Un vecteur propre ne peut pas être nul. Le vecteur nul n'est jamais un vecteur propre.
Remarque : L'ensemble des vecteurs propres associés à une valeur propre $\lambda$ se note aussi $\{x \in E / x \neq 0_E \text{ et } u(x)=\lambda x\}$.
Vocabulaire : L'équation $u(x)=\lambda x$ est appelée **équation aux éléments propres**.

Caractérisation des vecteurs propres par une droite stable
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $x \in E$ et $x \neq 0$.
$x$ est un vecteur propre de $u$ ssi $Vect(x)$ est stable par $u$.

Démonstration à connaître par double implication
Soit $x \in E$ et $x \neq 0$.
$\Rightarrow$ Supposons que $x$ est un vecteur propre de $u$. Alors $\exists \lambda \in K$, $u(x)=\lambda x$.
Montrons que $Vect(x)$ est stable par $u$, ie $u(Vect(x)) \subset Vect(x)$.
Soit $y \in Vect(x)$. Montrons que $u(y) \in Vect(x)$.
↳ donc $\exists \alpha \in K$, $y=\alpha x$. Alors $u(y)=u(\alpha x)=\alpha u(x)=\alpha\lambda x$. Donc $u(y)\in Vect(x)$.
$\Leftarrow$ Supposons que $Vect(x)$ est stable par $u$, ie $\forall y\in Vect(x)$, $u(y)\in Vect(x)$.
or $x\in Vect(x)$ donc $u(x)\in Vect(x)$
donc $\exists\lambda\in K$, $u(x)=\lambda x$ donc $x$ est un vecteur propre de $u$. ❑

1.3. Sous-espaces vectoriels propres d'un endomorphisme
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
Supposons que $\lambda$ est une valeur propre de $u$.
Alors il existe un vecteur $x$ de $E$, non nul, tel que $u(x)=\lambda x$.
Si $x$ est un vecteur propre de $u$, alors tout vecteur de $Vect(x)$ est un vecteur propre de $u$.

## L3 p. 6
Notons $V_\lambda$, l'ensemble $V$ des vecteurs propres de $u$, associés à la valeur propre $\lambda$.
L'ensemble $V_\lambda$ n'est pas un sous-espace vectoriel de $E$ car il ne contient pas le vecteur nul.
En revanche, on peut démontrer que $E_\lambda(u)=V_\lambda\cup\{0_E\}$ est un sous-espace vectoriel de $E$.
Notons que $E_\lambda(u)=\{x\in E / u(x)=\lambda x\}$.

Propriété
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$E_\lambda(u)=\{x\in E / u(x)=\lambda x\}=Ker(\lambda id_E-u)=Ker(u-\lambda id_E)$.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$E_\lambda(u)=\{x\in E/u(x)=\lambda x\}=\{x\in E/u(x)-\lambda x=0_E\}$
$=\{x\in E/\lambda x-u(x)=0_E\}=\{x\in E/(u-\lambda id_E)(x)=0_E\}$
$=\{x\in E/(\lambda id_E-u)(x)=0_E\}$
$=Ker(u-\lambda id_E)=Ker(\lambda id_E-u)$ ❑

Théorème
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
L'ensemble $E_\lambda(u)=\{x\in E / u(x)=\lambda x\}$ est un sous-espace vectoriel de $E$.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$E_\lambda(u)=\{x\in E/u(x)=\lambda x\}=Ker(u-\lambda id_E)$
or $u=id_E\in L(E)$ donc $E_\lambda$ est un sev de $E$ ❑

Remarque : Autre démonstration avec la caractérisation par stabilité par combinaisons linéaires.
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$E_\lambda\subset E$
$0_E\in E_\lambda(u)$ car $u(0_E)=0_E=\lambda 0_E$ donc $E_\lambda(u)\neq\phi$
Soit $(x,x')\in(E_\lambda(u))^2$ et $(\alpha,\beta)\in K^2$
Montrons que $\alpha x+\beta x'\in E_\lambda(u)$
on a : $u(\alpha x+\beta x')=\alpha u(x)+\beta u(x')$ car $u$ est linéaire
$=\alpha\cdot\lambda x+\beta\cdot\lambda x'=x\cdot(\alpha x+\beta x')$
Donc $E_\lambda(u)$ est stable par combinaison linéaire
Donc $E_\lambda(u)$ est un sev de $E$ ❑

Définition : Sous-espace vectoriel propre d'un endomorphisme
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
Supposons que $\lambda$ est une valeur propre de $u$.
La réunion de $\{0_E\}$ et de l'ensemble des vecteurs propres de l'endomorphisme $u$, associés à la valeur propre $\lambda$, est appelée **sous-espace vectoriel propre de $u$** et noté parfois $E_\lambda(u)$.
Autrement dit, $E_\lambda(u)=\{x\in E / u(x)=\lambda x\}=Ker(\lambda id_E-u)=Ker(u-\lambda id_E)$.

J'insiste ! $E_\lambda(u)$ est donc formé de tous les vecteurs propres associés à la valeur propre $\lambda$, ainsi que du vecteur nul $0_E$.

## L3 p. 7
Conséquence immédiate
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ est valeur propre de $u$ si et seulement si $Ker(\lambda id_E-u)\neq\{0_E\}$.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ valeur propre de $u$ ssi $\exists x\in E$, $x\neq0$, $u(x)=\lambda x$
$\iff \exists x\in E$, $x\neq0$, $x\in E_\lambda(u)=\{y\in E/u(y)=\lambda y\}$
$\iff E_\lambda(u)=(0_E)$ ❑

Remarque : Si 0 est valeur propre de $u$, alors $Ker(u)=E_0(u)$.
Autrement dit, le noyau de $u$, c'est le sous-espace vectoriel propre associé à la valeur propre 0, quand elle existe.

Pour commencer, on va rechercher les valeurs propres des endomorphismes remarquables que sont les homothéties vectorielles, les projecteurs et les symétries vectorielles.

Exemple 1.3.1. : Soit $E$ un $K$-espace vectoriel de dimension finie $n$. Soit $k\in K$. Soit $F$ et $G$ deux sous-espaces vectoriels supplémentaires dans $E$. Déterminer les valeurs propres et les sous-espaces vectoriels propres associés des endomorphismes suivants :
a. L'homothétie vectorielle $h$ de rapport $k$. b. Le projecteur $p$ sur $F$ parallèlement à $G$.
c. La symétrie vectorielle $s$ par rapport à $F$, parallèlement à $G$.

Propriétés
Soit $E$ un $K$-espace vectoriel.
• Soit $k\in K$. Soit $h$ l'homothétie vectorielle de rapport $k$.
La seule valeur propre de $h$ est $k$. De plus $E_k(h)=E$.
• Soit $F$ et $G$ deux sous-espaces vectoriels supplémentaires de $E$.
Soit $p$ le projecteur sur $F$ parallèlement à $G$ et $s$ la symétrie vectorielle par rapport $F$ parallèlement à $G$.
Les valeurs propres de $p$ sont 0 et 1.
De plus, $E_0(p)=G$ et $E_1(p)=F$. = ensemble des vecteurs invariants par $p$
Les valeurs propres de $s$ sont $-1$ et 1.
De plus, $E_{-1}(s)=G$ et $E_1(s)=F$. = ensemble des vecteurs invariants par $s$

Exemple 1.3.2. : Soit $d$ l'endomorphisme de $E=C^\infty(\mathbb{R};\mathbb{R})$ défini par $d(f)=f'$.
Déterminer les valeurs propres de $d$ et leurs sous-espaces vectoriels propres associés.
Exemple 1.3.3. : Soit $D$ l'endomorphisme de $E=\mathbb{R}[X]$ défini par $D(P)=P'$.
Déterminer les valeurs propres de $D$ et leurs sous-espaces vectoriels propres associés.
Exemple 1.3.4. : Soit $\varphi$ l'endomorphisme de $E=\mathbb{R}[X]$ défini par $\varphi(P)=XP'$.
Déterminer les valeurs propres de $\varphi$ et leurs sous-espaces vectoriels propres associés.

Remarque : Soit $\lambda$ une valeur propre de $u$. Soit $x$ un vecteur propre associé à $\lambda$.
Comme un vecteur propre est non nul, alors $x\neq0_E$. Donc $x\in E_\lambda(u)$, donc $E_\lambda(u)\neq\{0_E\}$.
Donc $\dim E_\lambda(u)\geq1$.
(Rappelons que le seul sous-espace vectoriel de dimension 0 est $\{0_E\}$).

Rappelons un résultat de PTSI : un endomorphisme est injectif si et seulement si son noyau est $\{0_E\}$.

Propriété
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ est une valeur propre de $u$ si et seulement si l'endomorphisme $\lambda id_E-u$ n'est pas injectif.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
On a vu que $\lambda$ valeur propre de $u$ ssi $Ker(\lambda id_E-u)\neq\{0_E\}$
$\iff \lambda id_E-u$ non injectif ❑

## L3 p. 8
Cas particulier : la valeur propre 0.

Conséquence immédiate 1
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
0 est valeur propre de $u$ si et seulement si $Ker(u)\neq\{0_E\}$,
si et seulement si $u$ n'est pas injectif.
Démonstration : On remplace $\lambda$ par 0 dans la propriété ci-dessus. ❑

Conséquence immédiate 2
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
$u$ est injectif si et seulement si 0 n'est pas valeur propre de $u$.
Démonstration : C'est la contraposée de la conséquence immédiate 1. ❑

Conséquence immédiate 3
Soit $E$ un $K$-espace vectoriel **de dimension finie** et $u$ un endomorphisme de $E$.
$u$ est **bijectif** si et seulement si 0 n'est pas valeur propre de $u$.
Démonstration : C'est la conséquence immédiate 2 en dimension finie. Rappelons qu'en dimension finie, $u$ injective $\iff u$ bijective. ❑

Propriété
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
Supposons que $\lambda$ est une valeur propre de $u$.
Notons $E_\lambda(u)$ le sous-espace vectoriel propre associé à $\lambda$.
Alors (i) $E_\lambda(u)$ est stable par $u$.
(ii) l'endomorphisme induit par $u$ sur $E_\lambda(u)$ est l'homothétie vectorielle de rapport $\lambda$.
Autrement dit, tout sous-espace vectoriel propre d'un endomorphisme est stable par cet endomorphisme.

Démonstration
Soit $\lambda$ une valeur propre de $u$ et $E_\lambda(u)$ le sous-espace vectoriel propre associé. $=\{x\in E/u(x)=\lambda x\}$
(i) Montrons que $\forall x\in E_\lambda(u)$, $u(x)\in E_\lambda(u)$
Soit $x\in E_\lambda(u)$ alors $u(x)=\lambda x$ ce qu'appartient à $E_\lambda(u)$ car $E_\lambda(u)$ est un espace vectoriel
Donc $E_\lambda(u)$ est stable par $u$
(ii) Soit $v$ l'endomorphisme induit par $u$ sur $E_\lambda(u)$
$v: E_\lambda(u)\to E_\lambda(u)$, $x\mapsto u(x)$
Soit $x\in E_\lambda(u)$ alors $v(x)=u(x)=\lambda x$ (déf de $v$ ; déf de $E_\lambda(u)$)
Donc $v$ est l'homothétie vectorielle de rapport $\lambda$. ❑

Remarque : **En dimension finie.** Soit $E$ un $K$-espace vectoriel de dimension $n\in\mathbb{N}^*$, $u$ un endomorphisme de $E$, $\lambda\in K$ une valeur propre de $u$, $k\in[\![1;n]\!]$ la dimension de $E_\lambda(u)$, le sous-espace vectoriel propre associé à $\lambda$ et $(e_1;\dots;e_k)$ une base de $E_\lambda(u)$. Soit $G$ un supplémentaire de $E_\lambda(u)$ dans $E$. Soit $(e_{k+1};\dots;e_n)$ une base de $G$.
Soit $\mathcal{B}=(e_1;\dots;e_n)$ la base de $E$ adaptée à la décomposition en somme directe.
Alors $Mat_{\mathcal{B}}(u)=\begin{pmatrix}\lambda I_k & A\\ O_{n-k} & B\end{pmatrix}$ où $A\in M_{n-k,k}(K)$ et $B\in M_{n-k}(K)$.

Propriété
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
Toute somme finie de sous-espaces vectoriels propres associés à des valeurs propres **distinctes** est directe.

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

## L3 p. 16
Astuce classique : Quand on est en présence d'une matrice que l'on cherche à diagonaliser, on calcule la somme des colonnes. Si on trouve un vecteur colonne du type $\lambda\times\begin{pmatrix}1\\\vdots\\1\end{pmatrix}$, alors on peut conclure que $\lambda$ est valeur propre pour le vecteur propre $\begin{pmatrix}1\\\vdots\\1\end{pmatrix}$.
Explication : En notant $A=(C_1\ C_2\ \dots\ C_n)$ et $X=\begin{pmatrix}1\\\vdots\\1\end{pmatrix}$, on a $AX=A\times\begin{pmatrix}1\\\vdots\\1\end{pmatrix}=C_1+C_2+\dots+C_n$.
Et si on obtient $\lambda\times\begin{pmatrix}1\\\vdots\\1\end{pmatrix}=\lambda X$, alors on retrouve la définition d'une valeur propre et de son vecteur propre associé : $AX=\lambda X$ avec $X\neq0$.

Exemple 2.2.1. : Sans aucun calcul, déterminer une valeur propre et deux vecteurs propres associés, puis la 3ème valeur propre de la matrice $A=\begin{pmatrix}1&0&3\\-1&4&1\\2&0&2\end{pmatrix}$.

Tous les théorèmes énoncés dans la partie 2.1. s'appliquent également à la diagonalisation des matrices.

Théorème : Caractérisations
Soit $A\in M_n(K)$. Les propositions suivantes sont équivalentes :
(i) $A$ est diagonalisable.
(ii) L'endomorphisme de $K^n$ canoniquement associé à $A$ est diagonalisable.
(iii) Tout endomorphisme d'un $K$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$, est diagonalisable.
(iv) Il existe une base de $M_{n,1}(K)$ formée de vecteurs propres de $A$.
(v) La somme (directe) des sous-espaces vectoriels propres de $A$ est égale à $M_{n,1}(K)$.
(vi) La somme des dimensions des sous-espaces vectoriels propres de $A$ est égale à $n$.
(vii) Le polynôme caractéristique de $A$ est scindé sur $K$ et l'ordre de multiplicité de chaque valeur propre de $A$ est égal à la dimension du sous-espace vectoriel propre associé.

Théorème : Condition **suffisante** de diagonalisabilité
Soit $A\in M_n(K)$.
Si le polynôme caractéristique de $A$ est scindé sur $K$ et à racines simples, alors $A$ est diagonalisable.

Exemple 2.2.2. : Montrer que la matrice $A=\begin{pmatrix}0&3&-1\\2&1&-1\\2&-3&3\end{pmatrix}$ est diagonalisable. Puis diagonaliser $A$.
Exemple 2.2.3. : **De tête**, déterminer les valeurs propres de $A=\begin{pmatrix}1&0&4\\-1&4&2\\2&0&3\end{pmatrix}$.

3. Trigonalisation
3.1. Endomorphisme trigonalisable

Définition : Endomorphisme trigonalisable
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
On dit que $u$ est **trigonalisable** s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire (supérieure ou inférieure).

Remarques : • Les endomorphismes diagonalisables, sont trigonalisables.
• Dans la majorité des cas, on cherche une matrice triangulaire **supérieure**.
Vocabulaire : « Trigonaliser un endomorphisme $u$ » consiste à trouver une base de trigonalisation. C'est-à-dire une base $\mathcal{B}=(e_1;\dots;e_n)$ de $E$ vérifiant :
$\forall k\in[\![1;n]\!]$, $u(e_k)\in Vect(e_1;\dots;e_k)$ (pour une matrice triangulaire supérieure)

Théorème : Caractérisation par le polynôme caractéristique (admis)
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$u$ est **trigonalisable** si et seulement si le polynôme caractéristique est scindé sur $K$.

## L3 p. 19
(Pages 19 à 27 : corrections manuscrites des exemples ; les annotations en rose sont signalées « (rose) ».)

Exemple 1.1.1 :
$E$ : $K$-ev ; $F$ et $G$ des sev de $E$ ; $F\oplus G=E$ ; $p$ = projecteur sur $F$ parallèlement à $G$ ↳ projec° vectorielle
Rappel : $p:E\to E$, $x\mapsto p(x)=x_F$ (rose : $=x_F+x_G$, avec $x_F\in F$, $x_G\in G$)
[FIGURE p.19 : schéma de la projection : plan $F=Im\,p$, droite $G=Ker\,p$, origine $0_E$, vecteur $x$ et ses composantes $x_F$, $x_G$]
on a $\forall x\in G$, $p(x)=0_E$ ; $\forall x\in F$, $p(x)=x$ ; $x=\underbrace{x}_{\in F}+\underbrace{0_E}_{\in G}$
1 est valeur propre de $p$
0 aussi
$Sp(u)=\{0;1\}$
(rose) Remarque : quand $p(x)=x$, on dit que $x$ est un vecteur invariant
$F=Im\,p$ = ensemble de vecteurs invariants par $p$ $=\{x\in E/p(x)=x\}=\{x\in E\,/\,p(x)-x=0_E\}=Ker(p-id_E)$
Ici, l'ensemble des vecteurs propres associé à 1 si $F\setminus\{0_E\}$
et l'ensemble des vecteurs propres associé à 0 est $G\setminus\{0_E\}$

Exemple 1.3.1 :
a) $h:E\to E$, $x\mapsto Kx$
Soit $\lambda$ une valeur propre de $h$. Soit $x$ un vecteur propre ($x\neq0_E$) associé à $\lambda$.
Alors $h(x)=\lambda x$ donc $hx=\lambda x$ donc $(K-\lambda)\underbrace{x}_{\neq0_E}=0_E$ donc $K-\lambda=0$ donc $K=\lambda$
on a : $Sp(u)\subset\{K\}$
• Réciproquement : on cherche des vecteurs $x\neq0_E$ tq : $u(x)=Kx$ (1)
or n'importe quel vecteur $x$ de $E$ vérifie (1). donc $Sp(u)=\{K\}$
• Sev propre associé à $K$ : $E_K(h)$ ; alors $E_K(h)=E$
b) $p:E\to E$, $x\mapsto x_F$ (rose : $=x_F+x_G$)
Soit $\lambda$ valeur propre de $p$. Soit $x$ un vecteur propre associé à $\lambda$ (rose : $x\neq0_E$).
Alors $p(x)=\lambda x$
Alors $p(p(x))=p(\lambda x)$ or $p\circ p=p$ (rose : caractérisation d'un projecteur)
Alors $p(x)=\lambda p(x)$ alors $\lambda x=\lambda x\times\lambda x$
Alors $(\lambda-\lambda^2)\underbrace{x}_{\neq0_E}=0_E$ (rose sous $\lambda-\lambda^2$ : $\lambda(1-\lambda)$) alors $\lambda=0$ ou $\lambda=1$ donc $Sp(u)\subset\{0;1\}$
Réciproquement : voir exemple 1.1.1
• $\forall x\in F$, $p(x)=\lambda x$ ; $\forall x\in G$, $p(x)=0x$ • $E_0(p)=G$ ; $E_1(p)=F$
donc $Sp(p)=\{0;1\}$ ; $E_0(p)=G$ ; $E_1(p)=F$

## L3 p. 20
c) $s:E\to E$, $x\mapsto x_F-x_G$ (rose : $=x_F+x_G$)
Soit $\lambda$ valeur propre de $s$. Soit $x$ un vecteur propre associé à $\lambda$ (rose : $x\neq0_E$).
Alors $s(x)=\lambda x$
Alors $\underbrace{s(s(x))}_{=x}=s(\lambda x)=\lambda s(x)=\lambda\lambda x$ car $s\circ s=id_E$
Réciproquement : Comme $\forall x\in F$, $s(x)=x$ ↳ $1\in Sp(s)$, $E_1(s)=F$
$\forall x\in G$, $s(x)=-x$ ↳ $-1\in Sp(s)$, $E_{-1}(s)=G$ ; $Sp(s)=\{-1;1\}$

Exemple 1.3.2 :
$E=C^\infty(\mathbb{R};\mathbb{R})$ ; $d:E\to E$, $f\mapsto d(f)=f'$
Soit $\lambda$ une valeur propre de $d$. Soit $f$ un vecteur propre associé à $\lambda$ ($f\neq0_E$).
Alors $d(f)=\lambda f=f'$ donc $f'=\lambda f$
$f$ est solu° de l'équation différentielle : $y'=\lambda y\iff y'-\lambda y=0$
on a solution : $t\mapsto Ce^{\lambda t}$ avec $C\in\mathbb{R}$. choisissons par exemple $f:t\mapsto e^{\lambda t}$
donc tous les réels sont candidats pour être valeur propre
Réciproquement : Soit $\lambda\in\mathbb{R}$ ; $\lambda$ est valeur propre de $d$ parce qu'on peut trouver la fonction $f:t\mapsto e^{\lambda t}$ qui vérifie $d(f)=\lambda f$ donc $\mathbb{R}\subset Sp(d)$ donc $Sp(d)=\mathbb{R}$
• Soit $\lambda\in\mathbb{R}$
$f\in E_\lambda(d)\iff d(f)=\lambda f\iff f'=\lambda f$
$\iff f:t\mapsto Ce^{\lambda t}$ avec $C\in\mathbb{R}$
$\iff f\in Vect(t\mapsto e^{\lambda t})$
donc $E_\lambda(d)=Vect(t\mapsto e^{\lambda t})$ et $E_\lambda(d)=1$

Exemple 1.3.3 :
$E=\mathbb{R}[X]$ ; $D:E\to E$, $P\mapsto D(P)=P'$
méthode 1 : utiliser l'exemple 1.3.2 en cherchant les fonctions polynomiales
seul $\lambda=0$ donne $E_0(D)=Vect(1)=\mathbb{R}_0[X]$ ; $Sp(D)=\{0\}$
méthode 2 : $D(P)=\lambda P\iff P'=\lambda P$
$P\neq0$ ; Si $n=0$ : $P$ = constante (rose : $\neq0$) (1)$\iff 0=\lambda\,\text{constante}$ (rose : $\neq0$) $\iff\lambda=0$
Si $n\ge1$ : $\deg P'=\deg(\lambda P)$ donc $n-1=\begin{cases}n \text{ si }\lambda\neq0\\-\infty \text{ si }\lambda=0\end{cases}$
méthode 3 : $P=\sum_{K=0}^na_KX^K$ avec $a_n\neq0$
$P'=\sum_{K=0}^{n-1}(K+1)a_{K+1}X^K=\sum_{K=1}^nKa_KX^{K-1}$
si $n\neq0$ :
$D(P)=\lambda P\iff P'=\lambda P\iff\sum_{K=0}^{n-1}(K+1)a_{K+1}X^K=\sum_{K=0}^n\lambda a_KX^K\iff\begin{cases}K=0 & a_1=\lambda a_0\\K=1 & 2a_2=\lambda a_1\\K=n-1 & na_n=\lambda a_{n-1}\\K=n & 0=\lambda a_n\end{cases}$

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

## L4 p. 1
# 6 — Réduction d'endomorphismes (1)

« Les chaussures sont un instrument pour marcher, les maths sont un instrument pour penser. On peut marcher sans chaussures, mais on va moins loin. » Jean-Marie Souriau (1995)

**Plan de cours** : I Éléments propres d'un endomorphisme (p. 2) ; II Diagonalisation d'un endomorphisme (p. 6) ; III Trigonalisation d'un endomorphisme (p. 9) ; IV Endomorphismes nilpotents (p. 11) ; V Applications classiques de la réduction (p. 12).

**♦ Introduction** – Étant donné un endomorphisme $u$ d'un $\mathbb K$-espace vectoriel $E$ de dimension finie $n$, on cherche à déterminer une représentation matricielle de $u$ de la forme la plus simple possible pour répondre à des objectifs aussi variés que le calcul des puissances successives, la résolution de systèmes différentiels linéaires, la résolution d'équations matricielles, la recherche du commutant...

Réduire l'endomorphisme $u$ revient au fond à identifier au sein d'une classe de similitude de $\mathcal M_n(\mathbb K)$ donnée (l'ensemble des matrices représentatives de $u$) le ou les représentants les plus adaptés à ces objectifs. Pour y parvenir, il nous faudra « casser » l'espace $E$ en somme directe de sous-espaces stables par $u$. En effet, dans une base adaptée, la matrice obtenue sera diagonale par blocs. Nous serons donc amenés à comprendre comment déterminer de tels sous-espaces et, s'ils existent, sous quelles conditions obtenir des blocs triangulaires, voire diagonaux.

[FIGURE p.1 : portrait photographique de Camille Jordan (légende « Camille Jordan », note 1)]

Dans un premier temps, et parce que la forme diagonale est de loin la plus avantageuse, faisons l'hypothèse qu'il existe une base $\mathcal B=(e_1,\dots,e_n)$ qui *diagonalise* $u$, c'est-à-dire pour laquelle la matrice associée est diagonale :
$$\mathrm{Mat}_{\mathcal B}(u)=\begin{bmatrix}\lambda_1&&\\&\ddots&\\&&\lambda_n\end{bmatrix}\quad\text{où}\quad\lambda_1,\dots,\lambda_n\in\mathbb K$$

Nécessairement, $u(e_i)=\lambda_ie_i$ pour tout $i\in⟦1,n⟧$. En d'autres termes, $e_i\in\mathrm{Ker}(u-\lambda_i\mathrm{id}_E)$. De plus, puisque $\mathcal B$ est une base, de tels vecteurs $e_i$ ne peuvent être nuls : les applications $u-\lambda_i\mathrm{id}_E$ ne sont pas injectives, donc non bijectives. Bref, $\det(u-\lambda_i\mathrm{id}_E)=0$ ! En conclusion, si une telle base existe, les coefficients de la matrice diagonale sont à chercher parmi les valeurs de $\lambda$ pour lesquelles $\det(u-\lambda\mathrm{id}_E)=0$.

Réciproquement, connaissant de telles valeurs $\lambda$, est-on en mesure de construire une base de diagonalisation ? Formulé autrement, peut-on décomposer $E$ en somme directe de sous-espaces stables sur chacun desquels $u$ va agir telle une homothétie ? La réponse sera hélas négative pour des endomorphismes ne respectant pas certains critères, comme par exemple les endomorphismes nilpotents. La diagonalisation d'un endomorphisme ou d'une matrice ne constitue pas en ce sens une réduction « universelle ».

Ce premier chapitre consacré à la réduction vise à énoncer des premiers critères simples de diagonalisabilité et de trigonalisabilité. Il sera complété d'un deuxième opus où nous verrons comment les polynômes d'endomorphismes peuvent être efficacement mis au service de la réduction.

(Note 1 : Camille Jordan (1838 – 1922), un des grands contributeurs à la théorie de la réduction.)

## L4 p. 2
2                                       Chap. 6 Réduction d’endomorphismes (1)


          I | Éléments propres d’un endomorphisme
Soient E un K-espace vectoriel, K désignant sauf mention contraire R ou C, et u un endomorphisme de E .

A – Valeurs propres, vecteurs propres et sous-espaces propres

    Définition 6.1 : Valeur propre, vecteur propre
      • On dit que λ ∈ K est une valeur propre de u s’il existe un vecteur x non nul de E tel que u (x ) = λx .
      • On dit alors que x est un vecteur propre de u associé à la valeur propre λ.
      • On appelle éléments propres de u les valeurs et vecteurs propres de u .
      • Lorsque E est de dimension finie, on appelle spectre de u l’ensemble des valeurs propres de u dans K.
        Il sera par la suite noté Sp(u ).

Quelques remarques en vrac :
    • Un vecteur propre n’est jamais nul ! (sinon, tout scalaire serait valeur propre)
    • En dimension finie, en notant M la matrice de u dans une base B donnée, x est un vecteur propre de u
      associé à la valeur propre λ ssi M X = λX avec X le vecteur coordonnées de x dans B. On dira que X est
      un vecteur propre de M associé à la valeur propre λ.
    • x est un vecteur propre de u si et seulement si la droite Vect(x ) est stable par u.
Considérons maintenant un scalaire λ et un vecteur x .

                          u (x ) = λx    ⇐⇒      (u − λidE )(x ) = 0E     ⇐⇒      x ∈ Ker(u − λidE )

Comme x est non nul, cela revient à dire que Ker(u − λidE ) ̸= {0E }, c’est-à-dire que u − λidE n’est pas injective.
En particulier, 0 est valeur propre de u si et seulement si u n’est pas injective.

    Définition 6.2 : Sous-espace propre
    Soit λ une valeur propre de u . On appelle sous-espace propre associé à λ l’ensemble Eλ (u ) = Ker(u −λidE ).

Eλ (u ) est un sous-espace vectoriel en tant que noyau d’endomorphisme. Si λ ∉ Sp(u ), alors Eλ (u ) = {0E }.

Exercice 1
  Déterminer les éléments propres d’une homothétie, d’un projecteur et d’une symétrie vectorielle.

    Proposition 6.3
    Soient u , v ∈ L (E ) tels que u ◦ v = v ◦ u . Alors tout sous-espace propre de u est stable par v .


Démonstration
  Soit λ ∈ Sp(u). Pour tout x ∈ Eλ (u ), u (x ) = λx , d’où u (v (x )) = v (u (x )) = λv (x ). Ainsi v (x ) ∈ Eλ (u ).      ■

Lorsque deux endomorphismes u et v commutent, on pourra introduire l’endomorphisme induit par v sur
Eλ (u ). Cette idée, riche de conséquences, sera développée ultérieurement.
Dans la preuve précédente, on notera qu’il n’est pas acquis que v (x ) soit un vecteur propre de u : il se pourrait
que v (x ) = 0E .

    Proposition 6.4
    Deux sous-espaces propres associés à des valeurs propres distinctes sont en somme directe.
    Autrement dit, si λ ̸= µ, alors Ker(u − λidE ) ∩ Ker(u − µidE ) = {0E }.


Démonstration
  Si λ ̸= µ et x ∈ Eλ (u ) ∩ Eµ (u ), u (x ) = λx = µx . Donc (λ − µ)x = 0E et même x = 0E puisque λ ̸= µ.                  ■

On généralise aisément ce résultat.


© Mickaël PROST                                                                                                Année 2026/2027

## L4 p. 3
Partie I – Éléments propres d’un endomorphisme                                        3


   Théorème 6.5
  La somme de sous-espaces propres associés à des valeurs propres deux à deux distinctes est directe.


Démonstration
  Montrons par récurrence sur p ∈ N∗ que la somme de p sous-espaces propres d’un endomorphisme u
  associés à des valeurs propres distinctes est directe.
    (i) Initialisation – Il n’y a rien à démontrer pour p = 1 ; le résultat vient d’être démontré pour p = 2.
   (ii) Hérédité – Supposons la propriété établie pour p sous-espaces propres. Montrons qu’elle est encore
        vraie pour p + 1 sous-espaces propres. Considérons pour cela λ1 , . . ., λp +1 valeurs propres deux à deux
        distinctes et (e1 , . . . , ep +1 ) ∈ Eλ1 × . . . × Eλp +1 vecteurs propres associés tels que :

                                                     e1 + · · · + ep + ep +1 = 0 (∗)

        Ce qui nous donne, en appliquant u :

                                               λ1 e1 + · · · + λp ep + λp +1 ep +1 = 0 (∗∗)

        Multiplions (∗) par λp +1 et soustrayons l’équation obtenue à (∗∗) :

                                               (λ1 − λp +1 )e1 + · · · + (λp − λp +1 )ep = 0

        L’hypothèse de récurrence conduit alors à (λ1 − λp +1 )e1 = (λ2 − λp +1 )e2 = · · · = (λp − λp +1 )ep = 0E .
        Ce qui, compte tenu du fait que les valeurs propres sont distinctes, donne e1 = · · · = ep = 0E .
        En reportant dans l’équation initiale, il vient également ep +1 = 0E .                                         ■

   Corollaire 6.6
  Toute famille de vecteurs propres associés à des valeurs propres distinctes est libre.


Démonstration
  La concaténation de familles libres d’espaces en somme directe est libre. Il suffit alors de considérer pour
  chaque sous-espace propre une famille (ek ) à un seul élément (non nul puisque c’est un vecteur propre). ■

   Corollaire 6.7
  En dimension finie, un endomorphisme ne peut admettre plus de n = dim(E ) valeurs propres.

Démonstration
  Une famille libre ne peut contenir plus de dim(E ) vecteurs.                                                         ■

En dimension infinie, il peut cependant exister une infinité de valeurs propres.

Exemple 1
  Soit ϕ : R[X ] → R[X ] définie par ϕ(P ) = P ′ . Déterminons les éléments propres de ϕ.

                                   ∃P ̸= 0̃,     ϕ(P ) = λP      ⇐⇒      ∃P ̸= 0̃,   λP = P ′

  Pour des questions de degré, seul 0 est valeur propre et E0 (ϕ) = Ker ϕ = R0 [X ] = Vect(1).

Exemple 2
  Soit ψ : C ∞ (R) → C ∞ (R) définie par ψ(f ) = f ′ . Déterminons les éléments propres de ψ.

                                   ∃ f ̸= 0,     ψ(f ) = λf      ⇐⇒      ∃f ̸= 0,    λf = f ′

  Aucune condition ne porte sur λ et nécessairement, f = x 7→ C eλx avec C ∈ R.
  Ainsi, tout réel λ est valeur propre de ψ et Eλ (ψ) = Ker(ϕ − λidE ) = {x 7→ C eλx | C ∈ R} = Vect(x 7→ eλx ).
  On en déduit à cette occasion que la famille (x 7→ eλx )λ∈R est libre. À retenir : identifier une famille de
  vecteurs comme une famille de vecteurs propres peut s’avérer efficace pour justifier la liberté de la famille.

Année 2026/2027                                                                                 Lycée Louis-le-Grand – MP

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

## L4 p. 8
**Démonstration**
Raisonnons là encore par double implication.
- $\Longrightarrow$ Notons $\alpha_i$ la dimension de $E_{\lambda_i}$. La matrice de $u$ dans une base de diagonalisation est de la forme :
$$M=\begin{bmatrix}\lambda_1I_{\alpha_1}&&\\&\ddots&\\&&\lambda_pI_{\alpha_p}\end{bmatrix}$$
  Ainsi, $\chi_u=\chi_M=(X-\lambda_1)^{\alpha_1}\times\cdots\times(X-\lambda_p)^{\alpha_p}$. Le polynôme caractéristique de $u$ est donc scindé et l'ordre de multiplicité de $\lambda_i$ vaut $\dim(E_{\lambda_i})$ et ceci, quel que soit $i\in⟦1,p⟧$.
- $\Longleftarrow$ Supposons que $\chi_u$ est scindé et que $m(\lambda)=\dim(E_\lambda)$ pour toute valeur propre $\lambda$. On a alors :
$$\dim(E)=\deg(\chi_u)\underset{\text{scindé}}{=}\sum_{\lambda\in\mathrm{Sp}(u)}m(\lambda)=\sum_{\lambda\in\mathrm{Sp}(u)}\dim(E_\lambda)\ ∎$$

**Corollaire 6.24**
Si $\chi_u$ n'est pas scindé, $u$ n'est pas diagonalisable.

**Théorème 6.25 : Condition suffisante de diagonalisabilité**
Si $\chi_u$ est scindé et n'admet que des racines simples, alors $u$ est diagonalisable.

**Démonstration**
En effet, si $\lambda$ est valeur propre simple de $u$ alors $\dim E_\lambda=1=m(\lambda)$. ∎

Pour les 5/2, rappelons comme résultat supplémentaire que toute matrice symétrique réelle est diagonalisable au moyen d'une matrice de passage orthogonale.

**Plan de diagonalisation** — (hors cas particulier)
1. Étude de la diagonalisabilité de $u$.
   - On détermine $\chi_u$.
   - Si $\chi_u$ n'est pas scindé, $u$ n'est pas diagonalisable. Dans $\mathbb C$, $\chi_u$ est toujours scindé.
   - Si $\chi_u$ est scindé, on compare $\dim E_\lambda$ et $m(\lambda)$. À ce stade, il n'est pas utile de déterminer une base de $E_\lambda$. On remarquera que $\dim E_\lambda=n-\mathrm{rg}(M-\lambda I_n)$. (théorème du rang)
2. Diagonalisation de $u$ lorsque c'est possible. On détermine une base de $E_\lambda$ pour chaque valeur propre en résolvant l'équation $MX=\lambda X$ et on concatène les bases obtenues.

**Exemples**
Les matrices suivantes sont-elles diagonalisables ? Si oui, les diagonaliser.
$$A=\begin{bmatrix}5&1&-1\\2&4&-2\\1&-1&3\end{bmatrix};\quad B=\begin{bmatrix}8&-1&2\\7&0&2\\-18&3&-4\end{bmatrix};\quad C=\begin{bmatrix}0&1&0\\-1&0&1\\0&-1&0\end{bmatrix}$$
$\chi_A=(X-2)(X-4)(X-6)$, $A$ diagonalisable. $\chi_B=(X-2)(X-1)^2$ et $\dim E_1=1$ donc $B$ n'est pas diagonalisable.
$\chi_C=X(X^2+2)$, $C$ diagonalisable dans $\mathcal M_3(\mathbb C)$ mais pas dans $\mathcal M_3(\mathbb R)$.

Pour finir, on notera que diagonaliser un endomorphisme revient à l'exprimer comme une combinaison linéaire de projecteurs.

**Exercice 4**
Soient $u\in\mathcal L(E)$ diagonalisable et $\lambda\in\mathrm{Sp}(u)$. On note $p_\lambda$ le projecteur spectral associé à $\lambda$, i.e. la projection sur $E_\lambda(u)$ parallèlement à la somme des autres sous-espaces propres. Montrer que $p_\lambda$ est un polynôme en $u$.

**Exercice 5**
Trouver le spectre d'une matrice compagnon et une condition nécessaire et suffisante de diagonalisabilité.

## L5 p. 1
Maths en PT*                                                                         Année 2026 - 2027


                                              Chapitre n° 7


                   Réduction d’endomorphismes

Table des matières
1 Éléments propres d’un endomorphisme                                                                 1
  1.1 Valeurs propres, vecteurs propres et espaces propres . . . . . . . . . . . . . . . . . . .        1
  1.2 Recherche des éléments propres en dimension finie . . . . . . . . . . . . . . . . . . . .       2

2     Réduction d’un endomorphisme                                                                     4
      2.1 Diagonalisation d’un endomorphisme . . . . . . . . . . . . . . . . . . . . . . . . . . . .    4
      2.2 Trigonalisation d’un endomorphisme . . . . . . . . . . . . . . . . . . . . . . . . . . . .    7


Dans ce chapitre, K désigne R ou C, E est un K-espace vectoriel et f un endomorphisme de E.



1 Éléments propres d’un endomorphisme
1.1     Valeurs propres, vecteurs propres et espaces propres



Théorème 1. Soit u un vecteur non nul de E.

      La droite D = Vect(u) est stable par f ssi il existe un scalaire λ tel que f (u) = λu.




Définition 1. (valeur propre et vecteur propre)

       1. Un scalaire λ de K est appelé valeur propre de f
          ssi il existe un vecteur non nul u de E tel que f (u) = λu.

       2. Un vecteur non nul u de E est appelé vecteur propre de f
          ssi il existe un scalaire λ de K tel que f (u) = λu.
          Dans ce cas, on dit que u est un vecteur propre de f associé à la valeur propre λ.




Exercice 1. Soit f ∈ L (E) admettant une valeur propre λ.

      1. Montrer que $\lambda^2$ est valeur propre de $f^2$.
      2. Si, de plus, $f^2 = 3f - 2id_E$, montrer que $\lambda \in \{1,2\}$.


Lycée Jean Perrin                              Page 1/8                                         Marseille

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

## L5 p. 5
Application : (cas des homothéties, projecteurs et symétries vectorielles, à savoir)

• Toute base $\mathcal{B}$ de $E$ est une base de diagonalisation de l'homothétie $h_\lambda$ :
$$Mat_{\mathcal{B}}(h_\lambda) = \lambda I_n = diag(\lambda, \cdots, \lambda) \quad\text{et}\quad \chi_{h_\lambda}(X) = (X-\lambda)^n,$$
donc $Sp(h_\lambda) = \{\lambda\}$, $E_\lambda(h_\lambda) = E$ et $m_\lambda = n = \dim(E)$.

• Si $\mathcal{B}$ est une base adaptée à la décomposition $E = F \oplus G$, $\dim(E) = n$ et $\dim(F) = r$, alors

1. le projecteur $p$ sur $F$ parallèlement à $G$ est diagonalisable dans la base $\mathcal{B}$ et on a :
$$Mat_{\mathcal{B}}(p) = diag(\underbrace{1,\cdots,1}_{r\text{ valeurs}}, \underbrace{0,\cdots,0}_{n-r\text{ valeurs}}) \quad\text{et}\quad \chi_p(X) = (X-1)^r X^{n-r},$$
donc $Sp(p) = \{0,1\}$, $E_1(p) = F$, $E_0(p) = G$, $m_1 = r = \dim(F)$ et $m_0 = n-r = \dim(G)$ ;

2. la symétrie $s$ par rapport à $F$ parallèlement à $G$ est diagonalisable dans la base $\mathcal{B}$ et on a :
$$Mat_{\mathcal{B}}(s) = diag(\underbrace{1,\cdots,1}_{r\text{ valeurs}}, \underbrace{-1,\cdots,-1}_{n-r\text{ valeurs}}) \quad\text{et}\quad \chi_s(X) = (X-1)^r (X+1)^{n-r},$$
donc $Sp(s) = \{-1,1\}$, $E_1(s) = F$, $E_{-1}(s) = G$, $m_1 = r = \dim(F)$ et $m_{-1} = n-r = \dim(G)$.

Exercice 6. Soit $A \in M_n(\mathbb{R})$ de trace **non nulle**. Pour $M \in M_n(\mathbb{R})$, $u(M) = tr(M)A - tr(A)M$.
Montrer que $u \in \mathcal{L}(M_n(\mathbb{R}))$, déterminer ses éléments propres et justifier que $u$ est diagonalisable.

Théorème 5. (conditions nécessaires et suffisantes de diagonalisabilité)

Si $f$ admet exactement $k$ valeurs propres distinctes $\lambda_1, \cdots, \lambda_k$, alors on a :
$$\begin{aligned} f \text{ est diagonalisable} &\text{ ssi } E = E_{\lambda_1}(f) \oplus \cdots \oplus E_{\lambda_k}(f)\\ &\text{ ssi } \dim(E) = \dim(E_{\lambda_1}(f)) + \cdots + \dim(E_{\lambda_k}(f))\\ &\text{ ssi } \chi_f(X) \text{ est scindé et } \forall i \in \llbracket 1,k \rrbracket,\ \dim(E_{\lambda_i}(f)) = m_{\lambda_i}. \end{aligned}$$

Corollaire 2. (condition nécessaire de diagonalisabilité)

Si $f$ est diagonalisable alors $\chi_f(X)$ est scindé (produit de polynômes de degré 1).

Autrement dit, si $\chi_f(X)$ n'est pas scindé alors $f$ n'est pas diagonalisable.

## L6 p. 1
# Valeurs propres, vecteurs propres

Dans ce chapitre, nous allons définir et étudier les valeurs propres et les vecteurs propres d'une matrice.
Ce chapitre peut être vu comme un cours minimal pour comprendre la diagonalisation ou comme une
introduction à la théorie de la réduction des endomorphismes.

**Notations.**
$\mathbb{K}$ est un corps. Dans les exemples de ce chapitre, $\mathbb{K}$ sera $\mathbb{R}$ ou $\mathbb{C}$. Les matrices seront des éléments de $M_n(\mathbb{K})$, c'est-à-dire des matrices carrées, de taille $n\times n$, à coefficients dans $\mathbb{K}$.

## 1. Valeurs propres et vecteurs propres

### 1.1. Motivation

Voici deux transformations simples définies par une matrice :

1. $$h:\begin{pmatrix}x\\y\end{pmatrix}\mapsto\begin{pmatrix}2&0\\0&2\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}2x\\2y\end{pmatrix}$$
L'application $h$ est une homothétie de $\mathbb{R}^2$ (centrée à l'origine). Si $D$ est une droite passant par l'origine, alors elle est globalement invariante par cette transformation, c'est-à-dire si $P\in D$ alors $h(P)\in D$ (mais on n'a pas $h(P)=P$). On retient ici que n'importe quel vecteur $\binom{x}{y}$ est envoyé sur son double $2\binom{x}{y}$.

2. $$k:\begin{pmatrix}x\\y\end{pmatrix}\mapsto\begin{pmatrix}2&0\\0&3\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}2x\\3y\end{pmatrix}$$
L'application $k$ n'est plus une homothétie. Cependant l'axe $(Ox)$ est globalement invariant par $k$ ; de même, l'axe $(Oy)$ est globalement invariant. On retient qu'un vecteur du type $\binom{x}{0}$ est envoyé sur son double $2\binom{x}{0}$, alors qu'un vecteur du type $\binom{0}{y}$ est envoyé sur son triple $3\binom{0}{y}$.

Pour une matrice quelconque, il s'agit de voir comment on se ramène à ces situations géométriques simples.
C'est ce qui nous amène à la notion de vecteurs propres et valeurs propres.

### 1.2. Définitions

**Définition 1.**
Soit $A\in M_n(\mathbb{K})$.
- $\lambda$ est dite **valeur propre** de la matrice $A$ s'il existe un vecteur non nul $X\in\mathbb{K}^n$ tel que
$$\boxed{AX=\lambda X.}$$
- Le vecteur $X$ est alors appelé **vecteur propre** de $A$ associé à la valeur propre $\lambda$.

## L6 p. 2
### 1.3. Exemples

**Exemple 1.**
Soit $A\in M_3(\mathbb{R})$ la matrice
$$A=\begin{pmatrix}1&3&3\\-2&11&-2\\8&-7&6\end{pmatrix}.$$

- Vérifions que $X_1=\begin{pmatrix}-1\\0\\1\end{pmatrix}$ est vecteur propre de $A$.
En effet,
$$AX_1=\begin{pmatrix}1&3&3\\-2&11&-2\\8&-7&6\end{pmatrix}\begin{pmatrix}-1\\0\\1\end{pmatrix}=\begin{pmatrix}2\\0\\-2\end{pmatrix}=-2\begin{pmatrix}-1\\0\\1\end{pmatrix}=-2X_1.$$
Donc $X_1$ est un vecteur propre de $A$ associé à la valeur propre $\lambda_1=-2$.
- Vérifions que $X_2=\begin{pmatrix}0\\1\\-1\end{pmatrix}$ est vecteur propre de $A$.
On calcule $AX_2$ et on vérifie que :
$$AX_2=13X_2$$
Donc $X_2$ est un vecteur propre de $A$ associé à la valeur propre $\lambda_2=13$.
- Vérifions que $\lambda_3=7$ est valeur propre de $A$.
Il s'agit donc de trouver un vecteur $X_3=\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}$ tel que $AX_3=7X_3$.
$$\begin{aligned}
AX_3=7X_3 &\iff \begin{pmatrix}1&3&3\\-2&11&-2\\8&-7&6\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=7\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}\\
&\iff \begin{pmatrix}x_1+3x_2+3x_3\\-2x_1+11x_2-2x_3\\8x_1-7x_2+6x_3\end{pmatrix}=\begin{pmatrix}7x_1\\7x_2\\7x_3\end{pmatrix}\\
&\iff \begin{cases}-6x_1+3x_2+3x_3=0\\-2x_1+4x_2-2x_3=0\\8x_1-7x_2-x_3=0\end{cases}
\end{aligned}$$
On résout ce système linéaire et on trouve comme ensemble de solutions : $\left\{\begin{pmatrix}t\\t\\t\end{pmatrix}\mid t\in\mathbb{R}\right\}$. Autrement dit, les solutions sont engendrées par le vecteur $X_3=\begin{pmatrix}1\\1\\1\end{pmatrix}$.
On vient de calculer que $AX_3=7X_3$. Ainsi $X_3$ est un vecteur propre de $A$ associé à la valeur propre $\lambda_3=7$.

**Exemple 2.**
Soit
$$A=\begin{pmatrix}0&1\\1&1\end{pmatrix}.$$
Le réel $\alpha=\frac{1+\sqrt5}{2}$ est une valeur propre de $A$. En effet :
$$A\begin{pmatrix}1\\\alpha\end{pmatrix}=\alpha\begin{pmatrix}1\\\alpha\end{pmatrix}$$

## L6 p. 3
**Exemple 3.**
Soit
$$A_\theta=\begin{pmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{pmatrix}$$
la matrice de la rotation de l'espace d'angle $\theta$ et d'axe $(Oz)$. Soit $X_3=\begin{pmatrix}0\\0\\1\end{pmatrix}$. Alors $A_\theta X_3=X_3$. Donc $X_3$ est un vecteur propre de $A_\theta$ et la valeur propre associée est $1$.

**Exemple 4.**
Soit
$$A=\begin{pmatrix}0&1\\-1&-1\end{pmatrix}.$$
Le complexe $j=-\frac12+\mathrm{i}\frac{\sqrt3}{2}=e^{\mathrm{i}\frac{2\pi}{3}}$ est une valeur propre de $A$. En effet :
$$A\begin{pmatrix}1\\j\end{pmatrix}=j\begin{pmatrix}1\\j\end{pmatrix}$$

### 1.4. Cas d'une matrice diagonale

Le cas idéal est celui d'une matrice diagonale. Il est en effet très facile de lui trouver des valeurs propres et des vecteurs propres. C'est le but de la « diagonalisation » de se ramener à ce cas !

**Exemple 5** (Cas d'une matrice diagonale).
Soit $A$ la matrice diagonale
$$A=\begin{pmatrix}\lambda_1&0&\cdots&\cdots&0\\0&\lambda_2&0&\cdots&0\\\vdots&\ddots&\ddots&\ddots&\vdots\\0&\cdots&0&\lambda_{n-1}&0\\0&\cdots&\cdots&0&\lambda_n\end{pmatrix}.$$
Alors les scalaires $\lambda_1,\dots,\lambda_n$ sont des valeurs propres de $A$, admettant respectivement comme vecteurs propres associés :
$$X_1=\begin{pmatrix}1\\0\\\vdots\\0\end{pmatrix}\qquad\cdots\qquad X_n=\begin{pmatrix}0\\\vdots\\0\\1\end{pmatrix}.$$
La preuve est immédiate. Le vecteur $X_i=\begin{pmatrix}\vdots\\0\\1\\0\\\vdots\end{pmatrix}$ (où toutes les coordonnées sont nulles, sauf $1$ en position $i$) vérifie en effet
$$AX_i=\begin{pmatrix}\lambda_1&0&\cdots&\cdots&0\\0&\lambda_2&0&\cdots&0\\\vdots&\ddots&\ddots&\ddots&\vdots\\0&\cdots&0&\lambda_{n-1}&0\\0&\cdots&\dots&0&\lambda_n\end{pmatrix}\begin{pmatrix}\vdots\\0\\1\\0\\\vdots\end{pmatrix}=\begin{pmatrix}\vdots\\0\\\lambda_i\\0\\\vdots\end{pmatrix}=\lambda_iX_i.$$
Conclusion : les éléments diagonaux sont des valeurs propres de $A$ ! On verra plus loin dans ce chapitre qu'il n'y a pas d'autres valeurs propres.

## L6 p. 4
### 1.5. Les vecteurs propres forment une famille libre

**Théorème 1.**
Soit $A\in M_n(\mathbb{K})$. Soient $\lambda_1,\lambda_2,\dots,\lambda_r$ des valeurs propres distinctes de $A$, et soit $X_i$ un vecteur propre associé à $\lambda_i$ (pour $1\leqslant i\leqslant r$). Alors les vecteurs $X_1,X_2,\dots,X_r$ sont linéairement indépendants.

*Démonstration.* Raisonnons par récurrence sur $r$, le nombre de valeurs propres.
- **Initialisation.** Pour $r=1$, la famille constituée du seul vecteur $\{X_1\}$ est toujours une famille libre, car $X_1$ est non nul.
- **Hérédité.** Supposons que $X_1,X_2,\dots,X_{r-1}$ soient des vecteurs propres linéairement indépendants (où $r\geqslant2$ est fixé). Soit $\lambda_r$ une autre valeur propre, et soit $X_r$ un vecteur propre associé. Soient $\alpha_1,\alpha_2,\dots,\alpha_{r-1},\alpha_r\in\mathbb{K}$ tels que
$$\alpha_1X_1+\alpha_2X_2+\cdots+\alpha_{r-1}X_{r-1}+\alpha_rX_r=0.\tag{1}$$
Ainsi
$$A\big(\alpha_1X_1+\alpha_2X_2+\cdots+\alpha_{r-1}X_{r-1}+\alpha_rX_r\big)=0$$
donc
$$\alpha_1AX_1+\alpha_2AX_2+\cdots+\alpha_{r-1}AX_{r-1}+\alpha_rAX_r=0.$$
Comme les $X_i$ sont des vecteurs propres, alors
$$\alpha_1\lambda_1X_1+\alpha_2\lambda_2X_2+\cdots+\alpha_{r-1}\lambda_{r-1}X_{r-1}+\alpha_r\lambda_rX_r=0.\tag{2}$$
À partir des équations (1) et (2), on calcule l'expression $(2)-\lambda_r(1)$ :
$$\alpha_1(\lambda_1-\lambda_r)X_1+\alpha_2(\lambda_2-\lambda_r)X_2+\cdots+\alpha_{r-1}(\lambda_{r-1}-\lambda_r)X_{r-1}=0\tag{3}$$
(le vecteur $X_r$ n'apparaît plus dans cette identité). Comme la famille $\{X_1,X_2,\dots,X_{r-1}\}$ est une famille libre, alors la combinaison linéaire nulle (3) implique que tous ses coefficients sont nuls :
$$\alpha_1(\lambda_1-\lambda_r)=0\qquad\alpha_2(\lambda_2-\lambda_r)=0\qquad\cdots\qquad\alpha_{r-1}(\lambda_{r-1}-\lambda_r)=0$$
Mais comme les valeurs propres sont distinctes alors $\lambda_i-\lambda_r\neq0$ (pour $i=1,\dots,r-1$). Ainsi
$$\alpha_1=0\qquad\alpha_2=0\qquad\cdots\qquad\alpha_{r-1}=0.$$
En se souvenant qu'un vecteur propre n'est pas le vecteur nul, alors l'équation (1) implique en plus
$$\alpha_r=0.$$
Bilan : on vient de prouver que la famille $\{X_1,X_2,\dots,X_r\}$ est une famille libre.
- **Conclusion.** Par le principe de récurrence, des vecteurs propres associés à des valeurs propres distinctes sont linéairement indépendants. $\square$

**Mini-exercices.**
1. Soit $A=\begin{pmatrix}2&5\\3&4\end{pmatrix}$. Montrer que $X_1=\binom{1}{1}$ et $X_2=\binom{5}{-3}$ sont des vecteurs propres de $A$. Quelles sont les valeurs propres associées ? Même question avec $A=\begin{pmatrix}2&-1\\-1&3\end{pmatrix}$, $X_1=\binom{2}{\sqrt5-1}$, $X_2=\binom{2}{-\sqrt5-1}$.
2. Soit $A=\begin{pmatrix}-1&-1&0\\0&-2&0\\-1&0&0\end{pmatrix}$. Montrer que $\lambda_1=-2$, $\lambda_2=-1$ et $\lambda_3=0$ sont valeurs propres de $A$. Pour chaque valeur propre, trouver un vecteur propre associé.
3. Quelles sont les valeurs propres et les vecteurs propres de la matrice identité $I_n$ ? Et de la matrice nulle $0_n$ ?
4. Montrer qu'une matrice $A\in M_n(\mathbb{K})$ a au plus $n$ valeurs propres distinctes (utiliser un résultat du cours).
5. Soit $A=\begin{pmatrix}5&-7&7\\0&5&0\\0&7&-2\end{pmatrix}$. Montrer que les vecteurs $X_1=\begin{pmatrix}3\\-1\\-1\end{pmatrix}$, $X_2=\begin{pmatrix}0\\2\\2\end{pmatrix}$, $X_3=\begin{pmatrix}5\\1\\1\end{pmatrix}$ sont vecteurs propres de $A$. Montrer que $\{X_1,X_2,X_3\}$ *ne forme pas* une famille libre. Est-ce que cela contredit un résultat du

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

## L7 p. 1
Diagonalisation

La diagonalisation est une opération fondamentale des matrices. Nous allons énoncer des conditions
qui déterminent exactement quand une matrice est diagonalisable. Nous reprenons pas à pas les
notions du chapitre « Valeurs propres, vecteurs propres », mais du point de vue plus théorique des
applications linéaires.

Notations.
Dans ce chapitre, E est un K-espace vectoriel. K est un corps. Dans les exemples de ce chapitre, K
sera R ou C. Sauf mention contraire, E sera de dimension finie.



1. Valeurs propres, vecteurs propres
Commençons par définir les valeurs et les vecteurs propres d’une application linéaire. Il est
important d’avoir d’abord compris le chapitre « Valeurs propres, vecteurs propres » des matrices.


1.1. Définitions
Rappel. f : E → E est appelé un endomorphisme si f est une application linéaire de E dans
lui-même. Autrement dit, pour tout v ∈ E, f (v) ∈ E et, en plus, pour tous u, v ∈ E et tout α ∈ K :
                          f (u + v) = f (u) + f (v)   et   f (αv) = α f (v)

  Définition 1.
  Soit f : E → E un endomorphisme.
   • λ ∈ K est dite valeur propre de l’endomorphisme f s’il existe un vecteur non nul v ∈ E tel
     que
                                                f (v) = λv.

   • Le vecteur v est alors appelé vecteur propre de f , associé à la valeur propre λ.
   • Le spectre de f est l’ensemble des valeurs propres de f . Notation : sp( f ) (ou spK ( f ) si on
     veut préciser le corps de base).

Si v est un vecteur propre alors, pour tout α ∈ K∗ , αv est aussi un vecteur propre.
Ces définitions sont bien sûr compatibles avec celles pour les matrices. Soit A ∈ Mn (K). Soit
f : Kn → Kn l’application linéaire définie par f (v) = Av (où v est considéré comme un vecteur
colonne). Alors les valeurs propres (et les vecteurs propres) de f sont celles de A.

## L7 p. 2
1.2. Exemples
La principale source d’exemples provient des matrices et nous renvoyons encore une fois au chapitre « Valeurs propres, vecteurs propres ».

Exemple 1.
Soit $f : \mathbb{R}^3 \to \mathbb{R}^3$ définie par
$$f(x,y,z) = \big(-2x-2y+2z,\; -3x-y+3z,\; -x+y+z\big).$$
1. Écriture en terme de matrice. L’application $f$ s’écrit aussi $f(X)=AX$ avec :
$$X=\begin{pmatrix}x\\y\\z\end{pmatrix} \quad\text{et}\quad A=\begin{pmatrix}-2&-2&2\\-3&-1&3\\-1&1&1\end{pmatrix}$$
2. Le vecteur $v_1=(1,1,0)$ est vecteur propre.
   En effet, $f(1,1,0)=(-4,-4,0)$, autrement dit $f(v_1)=-4v_1$. Ainsi $v_1$ est un vecteur propre associé à la valeur propre $\lambda_1=-4$.
   Si on préfère faire les calculs avec les matrices, on considère $v_1$ comme un vecteur colonne et on calcule $Av_1=-4v_1$.
3. $\lambda_2=2$ est valeur propre.
   Pour le prouver, il s’agit de trouver un vecteur non nul dans $\mathrm{Ker}(f-\lambda_2\,\mathrm{id}_{\mathbb{R}^3})$ pour $\lambda_2=2$. Pour cela, on calcule $A-\lambda_2 I_3$ :
$$A-2I_3=\begin{pmatrix}-4&-2&2\\-3&-3&3\\-1&1&-1\end{pmatrix}$$
   On trouve que $v_2=(0,1,1)$ est dans le noyau de $A-2I_3$, c’est-à-dire $(A-2I_3)v_2$ est le vecteur nul. En d’autres termes, $v_2\in\mathrm{Ker}(f-\lambda_2\,\mathrm{id}_{\mathbb{R}^3})$, c’est-à-dire $f(v_2)-2v_2=0$, donc $f(v_2)=2v_2$.
   Bilan : $v_2$ est un vecteur propre associé à la valeur propre $\lambda_2=2$.
4. $\lambda_3=0$ est valeur propre.
   On peut faire juste comme au-dessus et trouver que $v_3=(1,0,1)$ vérifie $f(v_3)=(0,0,0)$. Ainsi $f(v_3)=0\cdot v_3$. Bilan : $v_3$ est vecteur propre associé à la valeur propre $\lambda_3=0$.
5. On a trouvé 3 valeurs propres, et il ne peut y en avoir plus car la matrice $A$ est de taille $3\times 3$.
   Conclusion : $\mathrm{sp}(f)=\{-4,2,0\}$.

Exemple 2.
Soit $f:\mathbb{R}^n\to\mathbb{R}^n$ l’application linéaire définie par $(x_1,\dots,x_{n-1},x_n)\mapsto(x_1,\dots,x_{n-1},0)$. Géométriquement, $f$ est une projection sur $\mathbb{R}^{n-1}\times\{0\}\subset\mathbb{R}^n$. Notons $e_1=(1,0,0,\dots)$, $e_2=(0,1,0,\dots)$,…, $e_n=(0,\dots,0,1)$ les $n$ vecteurs de la base canonique de $\mathbb{R}^n$.
Alors
$$f(e_1)=e_1 \quad f(e_2)=e_2 \quad \dots \quad f(e_{n-1})=e_{n-1} \quad\text{et}\quad f(e_n)=0.$$
Ainsi $e_1,\dots,e_{n-1}$ sont des vecteurs propres associés à la valeur propre 1. Et $e_n$ est un vecteur propre associé à la valeur propre 0. Conclusion : $\mathrm{sp}(f)=\{0,1\}$.
Voici d’autres exemples plus théoriques.

Exemple 3.

## L7 p. 3
1. Soit $E=\mathbb{R}_n[X]$ l’espace des polynômes de degré $\leqslant n$. Soit $d:E\to E$, $P(X)\mapsto P'(X)$ l’application de dérivation. Pour des raisons de degré,
$$P'=\lambda P \implies \lambda=0 \ \text{ et }\ P \text{ constant}$$
De plus, tout polynôme constant non nul est un vecteur propre de $d$, de valeur propre associée 0 ; donc $\mathrm{sp}(d)=\{0\}$.
2. (Cet exemple est en dimension infinie.) Soit $E=\mathcal{C}^\infty(\mathbb{R})$ l’espace des fonctions infiniment dérivables de $\mathbb{R}$ dans $\mathbb{R}$. Soit $d:E\to E$, $\phi\mapsto\phi'$ l’application de dérivation.
Pour tout $\lambda\in\mathbb{R}$, définissons la fonction
$$e_\lambda:\mathbb{R}\to\mathbb{R},\quad x\mapsto\exp(\lambda x).$$
On a $e_\lambda'=\lambda e_\lambda$, donc chaque fonction $e_\lambda$ est un vecteur propre de $d$ de valeur propre associée $\lambda$. Ici, $\mathrm{sp}(d)=\mathbb{R}$.

1.3. Sous-espaces propres
Cherchons une autre écriture de la relation de colinéarité définissant les vecteurs propres :
$$\begin{aligned} f(v)=\lambda v &\iff f(v)-\lambda v=0\\ &\iff (f-\lambda\,\mathrm{id}_E)(v)=0\\ &\iff v\in\mathrm{Ker}(f-\lambda\,\mathrm{id}_E)\end{aligned}$$
D’où la définition :

Définition 2.
Soit $f$ un endomorphisme de $E$. Soit $\lambda\in\mathbb{K}$. Le sous-espace propre associé à $\lambda$ est le sous-espace vectoriel $E_\lambda$ défini par :
$$E_\lambda=\mathrm{Ker}(f-\lambda\,\mathrm{id}_E)$$

On notera aussi ce sous-espace $E_\lambda(f)$ si on souhaite signaler sa dépendance vis-à-vis de l’endomorphisme $f$.
Autrement dit :
$$E_\lambda=\{v\in E \mid f(v)=\lambda v\}$$
C’est le sous-espace vectoriel de $E$ constitué des vecteurs propres de $f$ associés à la valeur propre $\lambda$, auquel on ajoute le vecteur nul. Être valeur propre, c’est donc exactement avoir un sous-espace propre non trivial :
$$\lambda \text{ valeur propre} \iff E_\lambda\neq\{0\}$$

Remarque.
Plaçons-nous dans le cas où $E$ est de dimension finie.
• Si $\lambda$ est une valeur propre de $f$, alors le sous-espace propre associé $E_\lambda$ est de dimension $\geqslant 1$.
• Le sous-espace propre $E_\lambda$ est stable par $f$, c’est-à-dire $f(E_\lambda)\subset E_\lambda$. En effet :
$$v\in\mathrm{Ker}(f-\lambda\,\mathrm{id}_E)\implies f(f(v))=f(\lambda v)=\lambda f(v)\implies f(v)\in\mathrm{Ker}(f-\lambda\,\mathrm{id}_E)$$

Théorème 1.
Soit $f$ un endomorphisme de $E$. Soient $\lambda_1,\dots,\lambda_r$ des valeurs propres distinctes de $f$. Alors les sous-espaces propres associés $E_{\lambda_1},\dots,E_{\lambda_r}$ sont en somme directe.

## L7 p. 4
DIAGONALISATION                                                        1. VALEURS PROPRES, VECTEURS PROPRES              4

On retrouve un résultat déjà prouvé dans le cas des matrices :
   Corollaire 1.
   Soient λ1 , . . . , λ r des valeurs propres distinctes de f et, pour 1 ⩽ i ⩽ r, soit vi un vecteur propre
   associé à λi . Alors les vi sont linéairement indépendants.

Cela implique que le nombre de valeurs propres est ⩽ dim E.
Avant de lire les exemples et la preuve de ce théorème, lire si besoin la section suivante sur les
sommes directes.
Exemple 4.
Reprenons l’exemple 1 avec f : R3 → R3 définie par
                                                                                
                         f (x, y, z) = − 2x − 2 y + 2z, −3x − y + 3z, −x + y + z .
Nous avions trouvé les valeurs propres et les vecteurs propres associés suivants :
             λ1 = −4       v1 = (1, 1, 0)        λ2 = 2     v2 = (0, 1, 1)        λ3 = 0     v3 = (1, 0, 1)
Par le corollaire 1, (v1 , v2 , v3 ) forme une famille libre de R3 (ce que l’on vérifie par un calcul
direct). Mais trois vecteurs indépendants de R3 forment automatiquement une base. Conclusion :
(v1 , v2 , v3 ) est une base de vecteurs propres de R3 .
Ce que l’on peut aussi écrire :
                                           R3 = Rv1 ⊕ Rv2 ⊕ Rv3
ou encore
                                            R3 = E−4 ⊕ E2 ⊕ E0 .
Exemple 5.
Reprenons l’exemple 2, avec f : Rn → Rn définie par (x 1 , . . . , x n−1 , x n ) ↦ (x 1 , . . . , x n−1 , 0).
Nous avions trouvé deux valeurs propres 0 et 1.
Pour la valeur propre 0, nous avions un seul vecteur propre en = (0, . . . , 0, 1), ainsi E0 = Ren .
Pour la valeur propre 1, nous avions trouvé n − 1 vecteurs propres linéairement indépendants
e1 = (1, 0, 0, . . .), e2 = (0, 1, 0, . . .),. . . , en−1 = (0, . . . , 0, 1, 0). Plus précisément,
                                                       
E1 = Ker( f −idRn ) = Vect(e1 , . . . , en−1 ) = (x 1 , x 2 , . . . , x n−1 , 0) ∈ Rn | x 1 , . . . , x n−1 ∈ R = Rn−1 ×{0}.
Nous avons bien
                                                                   
                                     Rn = E0 ⊕ E1 = Ren ⊕ Rn−1 × {0} .


Preuve du théorème 1. Pour chaque 1 ⩽ i ⩽ r, soit vi ∈ Eλi . On suppose v1 + · · · + vr = 0, et nous
allons montrer par récurrence qu’alors v1 = 0, v2 = 0,. . . , vr = 0.
Si r = 1, c’est vérifié. Fixons r ⩾ 2 et supposons notre assertion vraie pour les familles de r − 1
vecteurs. Soit une famille qui vérifie
                                            v1 + v2 + · · · + vr−1 + vr = 0.                                           (1)
Par composition par l’application linéaire f ,
                                   f (v1 ) + f (v2 ) + · · · + f (vr−1 ) + f (vr ) = 0.
Mais comme vi ∈ Eλi alors f (vi ) = λi vi et donc :
                                    λ1 v1 + λ2 v2 + · · · + λ r−1 vr−1 + λ r vr = 0.                                   (2)
À partir des équations (1) et (2), on calcule l’expression (2) − λ r (1) :
                            (λ1 − λ r )v1 + (λ2 − λ r )v2 + · · · + (λ r−1 − λ r )vr−1 = 0

## L7 p. 5
DIAGONALISATION                                                       1. VALEURS PROPRES, VECTEURS PROPRES     5

(le vecteur vr n’apparaît plus dans cette expression). On applique l’hypothèse de récurrence à la
famille de n − 1 vecteurs (λ1 − λ r )v1 , . . . ,(λ r−1 − λ r )vr−1 , ce qui implique que tous ces vecteurs
sont nuls :
                          (λ1 − λ r )v1 = 0          ...      (λ r−1 − λ r )vr−1 = 0
Comme les valeurs propres sont distinctes, alors λi − λ r ≠ 0 (pour i = 1, . . . , r − 1). Ainsi
                                           v1 = 0        ...       vr−1 = 0.
L’équation (1) implique en plus
                                                        vr = 0.
Cela termine la récurrence.


1.4. Rappels sur les sommes directes
Il faut bien comprendre le vocabulaire suivant. On commence par le cas de deux sous-espaces.
   Définition 3.
   Soient E1 , E2 deux sous-espaces vectoriels d’un espace vectoriel E.
    • La somme de E1 et de E2 est
                                           
                                 E1 + E2 = v1 + v2 | v1 ∈ E1 et v2 ∈ E2 .
    • On dit que E1 et E2 sont en somme directe si E1 ∩ E2 = {0}.
    • On dit que E1 et E2 sont en somme directe dans E si E1 + E2 = E et E1 ∩ E2 = {0}. On note
      alors E = E1 ⊕ E2 .

Cela se généralise à plusieurs sous-espaces.
   Définition 4.
   Soient E1 , E2 , . . . , E r des sous-espaces vectoriels d’un espace vectoriel E.
    • La somme de E1 , E2 , . . . , E r est
                                              
                       E1 + E2 + · · · + E r = v1 + v2 + · · · + vr | v1 ∈ E1 , v2 ∈ E2 , . . . , vr ∈ E r .
    • On dit que E1 , E2 , . . . , E r sont en somme directe si
                      ∀v1 ∈ E1 , . . . , ∀vr ∈ E r      v1 + · · · + vr = 0 =⇒ v1 = 0, . . . , vr = 0.
    • On dit que E1 , E2 , . . . , E r sont en somme directe dans E s’ils sont en somme directe et que
      E1 + E2 + · · · + E r = E. On note alors E = E1 ⊕ E2 ⊕ · · · ⊕ E r .

Exemple 6.
 • Si (v1 , . . . , vn ) est une famille libre de E, alors les droites Kv1 , . . . , Kvn sont en somme directe.
 • Si (v1 , . . . , vn ) est une base de E, alors les droites Kv1 , . . . , Kvn sont en somme directe dans E :
   E = Kv1 ⊕ · · · ⊕ Kvn .
La notion de somme directe généralise celle de base :
   Proposition 1.
   Les sous-espaces vectoriels E1 , . . . , E r sont en somme directe si et seulement si, pour chaque v ∈
   E1 + · · · + E r , il existe vi ∈ Ei unique (1 ⩽ i ⩽ r) tel que
                                                 v = v1 + v2 + · · · + vr .

## L7 p. 6
DIAGONALISATION                                                   1. VALEURS PROPRES, VECTEURS PROPRES          6

En particulier, E = E1 ⊕ · · · ⊕ E r si et seulement si, pour tout v ∈ E, il existe un unique vi ∈ Ei tel
que
                                            v = v1 + v2 + · · · + vr .
Voici une autre application : si E = E1 ⊕ · · · ⊕ E r et si Bi est une base de Ei (pour 1 ⩽ i ⩽ r) alors
B = B1 ∪ . . . ∪ B r est une base de E.

Il est facile de calculer la dimension d’une somme directe :
   Proposition 2.
   Les sous-espaces vectoriels E1 , . . . , E r sont en somme directe si et seulement si
                                 dim(E1 + · · · + E r ) = dim E1 + · · · + dim E r .

En particulier, si E = E1 + · · · + E r , alors les sous-espaces vectoriels E1 , . . . , E r sont en somme directe
dans E si et seulement si
                                          dim E = dim E1 + · · · + dim E r .
  Mini-exercices.
  1. Soit f : E → E un endomorphisme. Quel est le lien entre l’assertion « f injective » et les
     valeurs propres de f ? Si E est de dimension finie, que peut-on dire de plus ?
  2. Soit f : E → E un endomorphisme. Dire si les assertions suivantes sont vraies ou fausses.
     Justifier.
     (a) Si λ1 et λ2 sont valeurs propres, alors λ1 + λ2 aussi.
     (b) Si v1 et v2 sont vecteurs propres, alors v1 + v2 aussi.
     (c) Si λ est valeur propre, alors µ · λ aussi (pour µ ∈ K∗ ).
     (d) Si v est vecteur propre, alors µ · v aussi (pour µ ∈ K∗ ).
  3. Soient f , g : E → E deux endomorphismes. Dire si les assertions suivantes sont vraies ou
     fausses. Justifier.
     (a) Si λ est valeur propre pour f et pour g, alors λ est valeur propre pour f + g.
     (b) Si v est vecteur propre pour f et pour g, alors v est vecteur propre pour f + g.
     (c) Si λ est valeur propre pour f , alors µ · λ est valeur propre pour µ · f (pour µ ∈ K∗ ).
     (d) Si v est vecteur propre pour f , alors µ · v est vecteur propre pour µ · f (pour µ ∈ K∗ ).
  4. Montrer (sans utiliser le cours) que si λ et µ sont deux valeurs propres distinctes d’un
     endomorphisme f : E → E alors Eλ ∩ Eµ = {0}.
  5. Montrer que si f : E → E est un endomorphisme vérifiant f 2 = f (c’est-à-dire, pour tout
     x ∈ E, f ( f (x)) = f (x)) alors E0 = Ker f et E1 = Im f .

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

## L7 p. 11
$$f \text{ diagonalisable} \iff A \text{ diagonalisable}$$

Cette proposition est facile, mais il faut bien comprendre ce lien.

Démonstration.
• $\Longrightarrow$. Soit $f$ un endomorphisme diagonalisable.
— Si $D$ est la matrice de $f$ dans la base $(v_1,\dots,v_n)$ formée de vecteurs propres, alors $D$ est une matrice diagonale. En effet, comme $f(v_i)=\lambda_iv_i$, la matrice $D$ est diagonale et le $i$-ème coefficient de la diagonale est $\lambda_i$.
— Si $A$ est la matrice de $f$ dans une base $\mathcal{B}$ quelconque, alors $A$ est semblable à la matrice $D$ ci-dessus. Il existe donc $P$ inversible telle que $D=P^{-1}AP$ soit diagonale.
• $\Longleftarrow$. Soit $A$ une matrice diagonalisable.
L’endomorphisme $f$, considéré comme une application $f:\mathbb{K}^n\to\mathbb{K}^n$, s’écrit $f(X)=AX$ où les coordonnées de $X$ s’expriment dans la base canonique $(Y_1,\dots,Y_n)$ :
$$Y_1=\begin{pmatrix}1\\0\\0\\\vdots\end{pmatrix}\quad Y_2=\begin{pmatrix}0\\1\\0\\\vdots\end{pmatrix}\quad\cdots$$
Soit $P$ une matrice telle que $D=P^{-1}AP$ soit une matrice diagonale. Notons $\lambda_1,\dots,\lambda_n$ les coefficients de la diagonale. Notons $(X_1,\dots,X_n)$ les vecteurs colonnes de $P$. Ils s’obtiennent aussi comme $X_i=PY_i$. Montrons que $X_i$ est un vecteur propre de $f$, associé à la valeur propre $\lambda_i$ :
$$f(X_i)=AX_i=(PDP^{-1})(PY_i)=PDY_i=P(\lambda_iY_i)=\lambda_i(PY_i)=\lambda_iX_i.$$
Comme $P$ est inversible, alors $(X_1,\dots,X_n)$ est une base de vecteurs propres. □

Exemple 11 (Projection).
On suppose que $E=F\oplus G$ avec $F$ et $G$ deux sous-espaces vectoriels de $E$. N’importe quel $v\in E$ se décompose de façon unique en $v=x+y$ avec $x\in F$, $y\in G$. La projection sur $F$ suivant $G$ est l’endomorphisme de $E$ défini par :
$$p:\ \begin{array}{ccc}E&\longrightarrow&E\\v=x+y&\longmapsto&x\end{array}$$
• Pour $v=x\in F$, on a $p(x)=x$ ; ces $x$ sont les vecteurs propres pour la valeur propre 1 :
$$F=\mathrm{Ker}(p-\mathrm{id}_E)=E_1(p).$$
• Pour $v=y\in G$, on a $p(y)=0$ ; ces $y$ sont les vecteurs propres pour la valeur propre 0 :
$$G=\mathrm{Ker}\,p=E_0(p).$$
• Comme $E=F\oplus G$, alors l’union d’une base de vecteurs propres de $E_1(p)$ et d’une base de vecteurs propres de $E_0(p)$ forme une base de vecteurs propres de $E$.
• Conclusion : $p$ est diagonalisable.

Exemple 12 (Réflexion).
On suppose encore que $E=F\oplus G$. On définit la réflexion par rapport à $F$ suivant $G$ par :
$$r:\ \begin{array}{ccc}E&\longrightarrow&E\\v=x+y&\longmapsto&x-y\end{array}$$
De façon semblable à l’exemple précédent, on montre que $r$ est diagonalisable avec
$$F=\mathrm{Ker}(r-\mathrm{id}_E)=E_1(r)\quad\text{et}\quad G=\mathrm{Ker}(r+\mathrm{id}_E)=E_{-1}(r).$$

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

## L8 p. 5
**Théorème 3.12** — Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie et $s$ une symétrie de $E$ différente de $\pm\mathrm{id}_E$. Alors $s$ est diagonalisable et $\mathrm{Sp}(s)=\{-1,1\}$.

**Commentaire** ▷ On rappelle qu'une symétrie de $E$ est un endomorphisme vérifiant $s^2=\mathrm{id}_E$.

### Matrice diagonalisable

**Définition :** Une matrice $A$ de $\mathcal{M}_n(\mathbb{K})$ est **diagonalisable** lorsqu'elle est semblable à une matrice diagonale.

**Commentaires** ▷ Une matrice $A$ de $\mathcal{M}_n(\mathbb{K})$ est diagonalisable s'il existe une matrice $P$ de $\mathrm{GL}_n(\mathbb{K})$ telle que la matrice $D=P^{-1}AP$ soit diagonale. Désignons par $C_1,\dots,C_n$ les colonnes de la matrice $P$ et posons $D=\mathrm{diag}(\lambda_1,\dots,\lambda_n)$. La relation $D=P^{-1}AP$ est équivalente à $AP=PD$ et donc à :
$$\forall j\in[\![1,n]\!],\quad AC_j=\lambda_j C_j.$$
**Les colonnes de la matrice $P$ sont des vecteurs propres de la matrice $A$.**
▷ Diagonaliser une matrice $A$ (lorsque cela est possible) consiste à déterminer une matrice inversible $P$ telle que la matrice $P^{-1}AP$ soit diagonale.
▷ On dit que la matrice $A\in\mathcal{M}_n(\mathbb{R})$ est diagonalisable sur $\mathbb{R}$ (resp. sur $\mathbb{C}$) s'il existe une matrice $P$ inversible à coefficients réels (resp. complexes) telle que $P^{-1}AP$ soit diagonale.

**Théorème 3.13** — Soit $A\in\mathcal{M}_n(\mathbb{K})$. Les propositions suivantes sont équivalentes.
(i) $A$ est diagonalisable ;
(ii) l'endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$ est diagonalisable ;
(iii) tout endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$, est diagonalisable.

Le **théorème 3.9** s'applique également aux matrices.

**Théorème 3.14** — Soit $A$ une matrice de $\mathcal{M}_n(\mathbb{K})$. Les propositions suivantes sont équivalentes :
(i) $A$ est diagonalisable ;
(ii) il existe une base de $\mathcal{M}_{n,1}(\mathbb{K})$ formée de vecteurs propres de $A$ ;
(iii) la somme des sous-espaces propres de $A$ est égale à $\mathcal{M}_{n,1}(\mathbb{K})$ ;
(iv) le polynôme caractéristique de $A$ est scindé sur $\mathbb{K}$ et l'ordre de multiplicité de chaque valeur propre de $A$ est égal à la dimension du sous-espace propre associé.

**Proposition 3.15** — Soit $A$ une matrice de $\mathcal{M}_n(\mathbb{K})$. Si le polynôme caractéristique de $A$ est scindé à racines simples, alors $A$ est diagonalisable.

### Matrices symétriques réelles

**Théorème 3.16** (théorème spectral) — Toute matrice symétrique à coefficients réels est diagonalisable.

**Commentaire** ▷ Ce théorème ne s'applique pas aux matrices symétriques à coefficients complexes.

## L8 p. 8
# Méthodes

## Comment déterminer les valeurs propres de $u\in\mathcal{L}(E)$ si $E$ est de dimension infinie

**Méthode 3.1** — On revient à la définition d'une valeur propre, et on résout l'équation aux éléments propres $u(x)=\lambda x$. Pour cela, on peut procéder par analyse-synthèse.
▶ *Analyse* – On suppose que le scalaire $\lambda$ est une valeur propre de $u$, on cherche une (des) condition(s) nécessaire(s) à l'existence d'un vecteur $x$ non nul vérifiant $u(x)=\lambda x$.
▶ *Synthèse* – On vérifie que les conditions obtenues sont suffisantes, c'est-à-dire que $x$ est un vecteur non nul de $E$ vérifiant $u(x)=\lambda x$.

**Mise en œuvre : exercice 3.4** et **exercice 3.10**.

**Exemple 3.1** – Déterminer les valeurs propres de l'endomorphisme $u$ de $\mathbb{R}[X]$ défini par :
$$\forall P\in\mathbb{R}[X],\qquad u(P)=(X^2-X)P(1)+(X^2+X)P(-1).$$

▷ *Analyse* – Soit $\lambda\in\mathbb{R}$. Supposons que $\lambda$ soit une valeur propre de $u$. Il existe alors un polynôme $P$ non nul tel que $u(P)=\lambda P$ soit :
$$\bigl(P(1)+P(-1)\bigr)X^2-\bigl(P(1)-P(-1)\bigr)X=\lambda P.\qquad(*)$$
À ce stade, on distingue deux cas suivant que $\lambda$ soit nul ou non.
◇ Si $\lambda=0$, puisque $(X,X^2)$ est libre dans $\mathbb{R}[X]$ on a :
$$\begin{cases}P(1)+P(-1)=0\\P(1)-P(-1)=0\end{cases}\iff P(1)=P(-1)=0.$$
Le polynôme $P$ admet $1$ et $-1$ comme racines donc il existe un polynôme $Q$ non nul tel que $P=(X-1)(X+1)Q$.
◇ Si $\lambda\neq 0$, alors $P=\dfrac{\bigl(P(1)+P(-1)\bigr)X^2-\bigl(P(1)-P(-1)\bigr)X}{\lambda}$ et $P\in\mathrm{Vect}(X,X^2)$. Il existe ainsi $(a,b)\neq(0,0)$ tel que : $P=aX^2+bX$. La relation $(*)$ s'écrit alors :
$$2aX^2-2bX=\lambda(aX^2+bX).$$
On en déduit que : $\begin{cases}a(\lambda-2)=0\\b(\lambda+2)=0\end{cases}$. Puisque $(a,b)\neq 0$, le système précédent est équivalent à :
$$\begin{cases}a\neq 0\\\lambda=2\\b=0\end{cases}\quad\text{ou}\quad\begin{cases}b\neq 0\\\lambda=-2\\a=0\end{cases}.$$
Finalement, les valeurs propres possibles de $u$ sont $0$, $2$ et $-2$.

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

## L8 p. 11
▷ Le vecteur $x$ est non nul.
▷ On a $A\begin{pmatrix}-1\\-2\\1\end{pmatrix}=\begin{pmatrix}-2\\-4\\2\end{pmatrix}$, ainsi $u(x)=2x$. Finalement $x$ est un vecteur propre de $u$ associé à la valeur propre 2.

**Exemple 3.5** – Soit $f$ un endomorphisme d'un $\mathbb{C}$-espace vectoriel $E$, $\lambda$ une valeur propre de $f$ et $g$ un endomorphisme de $E$ commutant avec $f$. On suppose que $\dim(E_\lambda(f))=1$. Montrer que si $x$ est un vecteur propre de $f$ associé à la valeur propre $\lambda$, alors $x$ est un vecteur propre de $g$.
▷ Puisque $x$ est non nul, alors $(x)$ est une base de $E_\lambda(f)$ et donc $E_\lambda(f)=\mathrm{Vect}(x)$.
▷ Montrons que $E_\lambda(f)$ est stable par $g$. Soit $y\in E_\lambda(f)$. Montrons que $g(y)\in E_\lambda(f)$.
Puisque $f$ et $g$ commutent, on a, par linéarité de $g$ :
$$f\bigl(g(y)\bigr)=g\bigl(f(y)\bigr)=g(\lambda y)=\lambda g(y).$$
Finalement $g(y)\in E_\lambda(f)$ et $E_\lambda(f)=\mathrm{Vect}(x)$ est stable par $g$.
▷ On en déduit que $x$ est un vecteur propre de $g$.

## Comment prouver qu'une matrice $A\in\mathcal{M}_n(\mathbb{K})$ (ou qu'un endomorphisme) est diagonalisable

**Méthode 3.5** — On applique l'une des propositions du **théorème 3.14** ou la **proposition 3.15**, pour cela :
▶ on détermine le polynôme caractéristique de $A$ ;
▶ on vérifie qu'il est scindé sur $\mathbb{K}$ ;
▶ on recherche la dimension de chaque sous-espace propre que l'on compare avec l'ordre de multiplicité de la valeur propre.

**Mise en œuvre :** de l'**exercice 3.11** à l'**exercice 3.17**, de l'**exercice 3.25** à l'**exercice 3.29**.

**Exemple 3.6** – La matrice $A=\begin{pmatrix}0&1&1\\1&2&-1\\-1&1&2\end{pmatrix}$ est-elle diagonalisable sur $\mathbb{R}$ ?
▷ On détermine le polynôme caractéristique de $A$ :
$$\chi_A(X)=(X-2)\begin{vmatrix}1&-1&-1\\1&X-2&1\\1&-1&X-2\end{vmatrix}\qquad C_1\longleftarrow C_1+C_2+C_3$$
$$\chi_A(X)=(X-2)\begin{vmatrix}1&-1&-1\\0&X-1&2\\0&0&X-1\end{vmatrix}\qquad L_i\longleftarrow L_i-L_1$$
$$\chi_A(X)=(X-2)(X-1)^2.$$
$\chi_A$ est scindé sur $\mathbb{R}$. Les valeurs propres de $A$ sont $2$ et $1$ de multiplicité respective $1$ et $2$.
▷ Puisque $2$ est de multiplicité 1, on sait que $\dim E_2(A)=1$ (**théorème 3.8**).

## L9 p. 1
**Chapitre 3 : Réduction des endomorphismes**

Dans ce chapitre, $E$ est un espace vectoriel de dimension quelconque sur un sous-corps $\mathbb{K}$ de $\mathbb{C}$. On se limite dans la pratique au cas où $\mathbb{K}$ est $\mathbb{R}$ ou $\mathbb{C}$.
On étudie, dans ce chapitre, des endomorphismes de $E$ et, en particulier lorsque $E$ est de dimension finie, on cherche, si c'est possible, une base de $E$ dans laquelle un tel endomorphisme possède une matrice simple : diagonale, voire triangulaire.
Cela revient, pour une matrice carrée donnée, à chercher une matrice diagonale ou triangulaire qui lui est semblable.

## I Éléments propres
### 1 Éléments propres d'un endomorphisme
Soit $u \in \mathcal{L}(E)$.

**Définition 1**
- On dit que $\lambda \in \mathbb{K}$ est **valeur propre** de $u$ s'il existe un vecteur *non nul* $x \in E$ tel que $u(x) = \lambda x$.
- On dit que $x \in E$ est un **vecteur propre** de $u$ **associé à la valeur propre** $\lambda \in \mathbb{K}$ s'il est *non nul* et vérifie $u(x) = \lambda x$.
- Si $\lambda \in \mathbb{K}$ est valeur propre de $u$, le **sous-espace propre** de $u$ **associé à la valeur propre** $\lambda$ est : [Exo 3.1]
$$E_\lambda(u) = \mathrm{Ker}(u - \lambda\,\mathrm{Id}_E) = \{x \in E : u(x) = \lambda x\}.$$

**Remarques**
- Un vecteur propre n'est associé qu'à une seule valeur propre.
- Une droite vectorielle est stable par $u$ si, et seulement si, elle est engendrée par un vecteur propre de $u$.
- Si $\lambda \in \mathbb{K}$ est valeur propre de $u$, les vecteurs propres associés à la valeur propre $\lambda$ sont les vecteurs *non nuls* de $E_\lambda(u)$. En particulier, si $E = \{0\}$, il n'y a aucun vecteur propre et donc aucune valeur propre.
- Plus généralement, on notera $E_\lambda(u) = \mathrm{Ker}(u - \lambda\,\mathrm{Id}_E)$ pour tout $\lambda \in \mathbb{K}$. Il est non réduit à $\{0\}$ si, et seulement si, $\lambda$ est valeur propre de $u$.

## L9 p. 2
- **Lien avec le noyau.** On a $E_0(u) = \mathrm{Ker}\,u$, donc l'endomorphisme $u$ admet $0$ pour valeur propre si, et seulement s'il n'est pas injectif. Plus généralement, $\lambda$ est valeur propre de $u$ si, et seulement si, $u - \lambda\,\mathrm{Id}_E$ n'est pas injectif.
- **Lien avec l'image.** Tout sous-espace propre associé à une valeur propre *non nulle* est inclus dans $\mathrm{Im}\,u$.
  En effet, si $\lambda \neq 0$ et si $x \in \mathrm{Ker}(u - \lambda\,\mathrm{Id}_E)$, alors $x = u\left(\frac{x}{\lambda}\right)$, donc $x \in \mathrm{Im}\,u$.
- Pour tout $(\lambda, \mu) \in \mathbb{K}^2$, on a :
$$E_\lambda(u + \mu\,\mathrm{Id}_E) = \mathrm{Ker}\big((u + \mu\,\mathrm{Id}_E) - \lambda\,\mathrm{Id}_E\big) = \mathrm{Ker}\big(u - (\lambda - \mu)\,\mathrm{Id}_E\big) = E_{\lambda-\mu}(u),$$
  donc $\lambda$ est valeur propre de $u + \mu\,\mathrm{Id}_E$ si, et seulement si, $\lambda - \mu$ est valeur propre de $u$.

**Point méthode** Pour rechercher les éléments propres d'un endomorphisme $u$ (valeurs propres et sous-espaces propres associés) on peut résoudre l'équation $u(x) = \lambda x$ appelée **équation aux éléments propres**.

**Ex. 1. Endomorphismes remarquables**

**Homothétie.** Tout vecteur non nul est vecteur propre de l'homothétie $\lambda\,\mathrm{Id}_E$ pour la valeur propre $\lambda$. Par suite, si $E \neq \{0\}$, cette homothétie admet $\lambda$ pour unique valeur propre et le sous-espace propre associé est $E$. Rappelons la réciproque classique suivante (cf. exercice 2.15 de la page 75) : si $u$ est un endomorphisme de $E$ tel que $\forall x \in E\ \ \exists \lambda \in \mathbb{K}\ \ u(x) = \lambda x$, alors $u$ est une homothétie.

**Rotation.** On a vu dans le chapitre précédent (cf. exemple 22 de la page 57) qu'une rotation du plan euclidien $\mathbb{R}^2$ d'angle non multiple de $\pi$ ne stabilisait aucune droite. Elle n'a donc ni valeur propre, ni vecteur propre.

**Projection.** Soit $p \in \mathcal{L}(E)$ un projecteur.
Si $\lambda$ est une valeur propre non nulle, alors $E_\lambda(p) \subset \mathrm{Im}\,p$ (voir « lien avec l'image » ci-dessus) donc $\lambda = 1$ puisque $p$ coïncide avec l'identité sur son image. Il ne peut donc y avoir que deux valeurs propres, $0$ et $1$, avec :
$$E_0(p) = \mathrm{Ker}\,p \quad\text{et}\quad E_1(p) = \mathrm{Ker}(p - \mathrm{Id}_E) = \mathrm{Im}\,p.$$
Réciproquement, si $p \neq \mathrm{Id}_E$ et $p \neq 0$, on a $\mathrm{Ker}\,p \neq \{0\}$ et $\mathrm{Im}\,p \neq \{0\}$, donc $0$ et $1$ sont les valeurs propres de $p$.

**Symétries.** Soit $F$ et $G$ supplémentaires dans $E$ et $s$ la symétrie par rapport à $F$ parallèlement à $G$.
Rappelons que, si $p$ est le projecteur d'image $F$ et de noyau $G$, on a $s = 2p - \mathrm{Id}_E$. Ainsi la relation $s(x) = \lambda x$ équivaut à $p(x) = \dfrac{\lambda+1}{2}\,x$.
On déduit de ce qui a été prouvé sur les projections que, si $s \neq \pm\,\mathrm{Id}_E$, alors $s$ admet pour valeurs propres $1$ et $-1$ et que les sous-espaces propres associés sont respectivement $F$ et $G$.

## L9 p. 3
**Endomorphismes nilpotents.** Un endomorphisme nilpotent $u$ n'admet que $0$ pour valeur propre. En effet, si $\lambda$ est une valeur propre de $u$ et $x$ un vecteur propre associé, on a $u(x) = \lambda x$, et par une récurrence immédiate : $\forall k \in \mathbb{N}\ \ u^k(x) = \lambda^k x$.
En prenant $k$ tel que $u^k = 0$, cela donne $\lambda^k = 0$ puisque $x \neq 0$, donc $\lambda = 0$.
Réciproquement, si $E \neq \{0\}$, $0$ est valeur propre de $u$ puisqu'un endomorphisme nilpotent est alors non injectif.

**Ex. 2.** Soit $E = \mathcal{C}^\infty(\mathbb{R}, \mathbb{K})$, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{K} = \mathbb{C}$. Déterminons les valeurs propres et les sous-espaces propres de la dérivation $D \in \mathcal{L}(E)$.
Un scalaire $\lambda$ est valeur propre de $D$ si, et seulement si, l'équation $f' = \lambda f$ a une solution non nulle dans $E$. Or les solutions de l'équation différentielle $y' = \lambda y$ sont les éléments de la droite vectorielle engendrée par la fonction non nulle $e_\lambda : t \mapsto \exp(\lambda t)$.
En conclusion, tout $\lambda \in \mathbb{K}$ est valeur propre de $D$ et $E_\lambda(D) = \mathrm{Vect}(e_\lambda)$.

**Ex. 3.** Soit $E = \mathbb{K}^{\mathbb{N}}$. Déterminons les éléments propres de $T \in \mathcal{L}(E)$ défini par :
$$T\big((u_n)_{n\in\mathbb{N}}\big) = (v_n)_{n\in\mathbb{N}} \quad\text{avec}\quad \forall n \in \mathbb{N}\ \ v_n = u_{n+1}.$$
Un scalaire $\lambda$ est valeur propre de $T$ si, et seulement si, l'équation $T(u) = \lambda u$ a une solution non nulle dans $E$. Or $T(u) = \lambda u$ équivaut à :
$$\forall n \in \mathbb{N}\quad u_{n+1} = \lambda u_n,$$
donc $E_\lambda(T)$ est l'ensemble des suites géométriques de raison $\lambda$.
En conclusion, tout $\lambda \in \mathbb{K}$ est valeur propre de $T$, le sous-espace propre associé étant la droite vectorielle engendrée par la suite géométrique $(\lambda^n)_{n\in\mathbb{N}}$.
Rappelons que, pour $\lambda = 0$, on a $(\lambda^n)_{n\in\mathbb{N}} = (\delta_{0,n})_{n\in\mathbb{N}} = (1, 0, 0, \ldots)$.

**Ex. 4.** Soit $E = \mathbb{K}[X]$ et $u \in \mathcal{L}(E)$ défini par $u(P) = XP$.
Un scalaire $\lambda$ est valeur propre de $u$ si, et seulement si, l'équation $XP = \lambda P$ a une solution non nulle dans $E$.
Or, pour $P \neq 0$, on a :
$$\deg(XP) = 1 + \deg(P) \in \mathbb{N} \quad\text{et}\quad \deg(\lambda P) = \begin{cases} \deg(P) & \text{si } \lambda \neq 0 \\ -\infty & \text{si } \lambda = 0, \end{cases}$$
ce qui rend l'égalité $XP = \lambda P$ impossible puisque $\deg(\lambda P) < \deg(XP)$.
En conclusion, $u$ n'a pas de valeur propre.

### 2 Propriétés

**Proposition 1**
Si deux endomorphismes commutent, les sous-espaces propres de l'un sont stables par l'autre. (Démonstration page 123)

Le résultat suivant est immédiat par définition d'un sous-espace propre.

## L9 p. 4
**Proposition 2**
Si $F$ est un sous-espace vectoriel de $E$ stable par $u$, les valeurs propres de l'endomorphisme $u_F$ induit par $u$ sur $F$ sont les valeurs propres $\lambda$ de $u$ telles que $E_\lambda(u) \cap F \neq \{0\}$. On a alors :
$$E_\lambda(u_F) = E_\lambda(u) \cap F.$$

**Proposition 3**
Si $\lambda_1, \ldots, \lambda_p$ sont des valeurs propres de $u$ deux à deux distinctes, alors les sous-espaces propres associés $E_{\lambda_1}(u), \ldots, E_{\lambda_p}(u)$ sont en somme directe. (Démonstration page 123)

**Principe de démonstration.** Appliquer le lemme de décomposition des noyaux à $P = (X - \lambda_1)\cdots(X - \lambda_p)$.

**Corollaire 4** [Exo 3.2]
Toute famille de vecteurs propres associés à des valeurs propres deux à deux distinctes est libre.

**Démonstration.** [Exo 3.3] Ce sont des vecteurs non nuls appartenant à des sous-espaces vectoriels en somme directe (cf. exemple 5 de la page 47). □

**Ex. 5.** En reprenant l'exemple 2 de la page précédente, on voit que, si $\lambda_1, \ldots, \lambda_n$ sont des scalaires deux à deux distincts, la famille de fonctions $(e_{\lambda_1}, \ldots, e_{\lambda_n})$ est une famille libre de $\mathcal{C}^\infty(\mathbb{R}, \mathbb{K})$ (on a noté $e_\lambda$ la fonction définie par $e_\lambda : t \mapsto e^{\lambda t}$).
Ainsi, la famille $(e_\lambda)_{\lambda \in \mathbb{K}}$ est libre.

**Ex. 6.** En reprenant l'exemple 3 de la page ci-contre, on voit que, si $\lambda_1, \ldots, \lambda_p$ sont des scalaires deux à deux distincts, la famille de suites géométriques $\big((\lambda_1^n)_{n\in\mathbb{N}}, \ldots, (\lambda_p^n)_{n\in\mathbb{N}}\big)$ est libre dans $\mathbb{K}^{\mathbb{N}}$. Ainsi, la famille $\big((\lambda^n)_{n\in\mathbb{N}}\big)_{\lambda\in\mathbb{K}}$ est libre.

### 3 Cas de la dimension finie

**Corollaire 5**
Si $E$ est de dimension finie et si $\lambda_1, \ldots, \lambda_p$ sont des valeurs propres de $u$ deux à deux distinctes, alors :
$$\sum_{i=1}^{p} \dim E_{\lambda_i}(u) \leqslant \dim E.$$

**Démonstration.** En effet, les $E_{\lambda_i}(u)$ étant en somme directe, on a (voir page 49) :
$$\sum_{i=1}^{p} \dim E_{\lambda_i}(u) = \dim \bigoplus_{i=1}^{p} E_{\lambda_i}(u) \leqslant \dim E.\quad □$$

**Définition 2**
Si $u$ est un endomorphisme d'un espace vectoriel de dimension finie, l'ensemble des valeurs propres de $u$ est appelé le **spectre** de $u$. On le note $\mathrm{Sp}(u)$.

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

## L9 p. 7
**Proposition 8**
Soit $A$ une matrice représentant $u$ dans une base $\mathcal{B} = (e_1, \ldots, e_n)$.
On a alors $\mathrm{Sp}(A) = \mathrm{Sp}(u)$ et, pour tout $\lambda \in \mathrm{Sp}(u)$ :
$$x = \sum_{i=1}^{n} x_i e_i \in E_\lambda(u) \iff X = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix} \in E_\lambda(A).$$

**Démonstration.** Si $X$ est la matrice représentant un vecteur $x \in E$ dans la base $\mathcal{B}$, on a l'équivalence $u(x) = \lambda x \iff AX = \lambda X$. □

**Corollaire 9**
Deux matrices semblables ont le même spectre et les sous-espaces propres associés sont de même dimension.

**Démonstration.** Deux matrices semblables représentent le même endomorphisme. □

**Remarque** Plus précisément, si $A = PBP^{-1}$, alors pour tout $\lambda \in \mathrm{Sp}(B)$ :
$$E_\lambda(A) = \{PX \mid X \in E_\lambda(B)\}.$$

**Cas des matrices réelles considérées comme matrices complexes**
Une matrice $A \in \mathcal{M}_n(\mathbb{R})$ peut également être vue comme une matrice de $\mathcal{M}_n(\mathbb{C})$.
- On considère, dans le premier cas, les éléments propres réels et, dans le second, les éléments propres complexes de $A$.
- On distinguera donc le spectre réel de $A$, noté $\mathrm{Sp}_{\mathbb{R}}(A)$, de son spectre complexe $\mathrm{Sp}_{\mathbb{C}}(A)$.

**Proposition 10**
Soit $A$ une matrice *réelle* et $\lambda \in \mathbb{C}$. On a :
$$\lambda \in \mathrm{Sp}_{\mathbb{C}}(A) \iff \overline{\lambda} \in \mathrm{Sp}_{\mathbb{C}}(A) \quad\text{et}\quad \forall X \in \mathbb{C}^n\ \ X \in E_\lambda(A) \iff \overline{X} \in E_{\overline{\lambda}}(A).$$

**Démonstration.** Si $X = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix} \in \mathbb{C}^n$, on note bien entendu $\overline{X} = \begin{pmatrix} \overline{x_1} \\ \vdots \\ \overline{x_n} \end{pmatrix}$.
En notant $a_{i,j}$ les coefficients de la matrice $A$, l'égalité $AX = \lambda X$ se traduit par :
$$\forall i \in [\![1, n]\!]\quad \sum_{j=1}^{n} a_{i,j}x_j = \lambda x_i.$$
Par conjugaison de ces relations, en tenant compte du fait que les $a_{i,j}$ sont réels, on obtient :
$$AX = \lambda X \iff A\overline{X} = \overline{\lambda}\,\overline{X},$$
ce qui donne les deux résultats. □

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

## L9 p. 20
**Corollaire 27**
Il y a équivalence entre :
- (i) la matrice $A$ est diagonalisable,
- (ii) $\displaystyle\bigoplus_{\lambda\in\mathrm{Sp}(A)} E_\lambda(A) = \mathbb{K}^n$,
- (iii) $\displaystyle\sum_{\lambda\in\mathrm{Sp}(A)} \dim E_\lambda(A) = n$. [Exo 3.15]

**Ex. 26.** Un projecteur $p$ de $E$ est diagonalisable.
- Si $p = 0$ ou $p = \mathrm{Id}_E$, c'est immédiat.
- Sinon, on sait que $\mathrm{Sp}(p) = \{0, 1\}$ et l'on a $E_0(p) \oplus E_1(p) = E$.

L'exemple 31 de la page suivante montre comment éviter de traiter les cas particuliers.

**Ex. 27.** Soit $u \in \mathcal{L}(E)$ admettant $\lambda$ pour unique valeur propre. Alors $u$ est diagonalisable si, et seulement si, le sous-espace propre associé à $\lambda$ est égal à $E$, c'est-à-dire si, et seulement si, $u = \lambda\,\mathrm{Id}_E$.
De même, lorsque $A \in \mathcal{M}_n(\mathbb{K})$ admet $\lambda$ pour unique valeur propre, elle est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est égal à $\lambda\,\mathrm{Id}_{\mathbb{K}^n}$, c'est-à-dire si, et seulement si, $A = \lambda I_n$.

**Ex. 28.** En particulier un endomorphisme nilpotent (respectivement une matrice nilpotente) n'est diagonalisable que s'il (elle) est nul(le).

**Ex. 29.** De même, si $A \in \mathcal{M}_n(\mathbb{K})$ est triangulaire de termes diagonaux tous égaux à $\lambda$, alors son polynôme caractéristique est égal à $(X - \lambda)^n$. La matrice $A$ admet donc $\lambda$ pour unique valeur propre ; elle n'est par conséquent diagonalisable que si $A = \lambda I_n$.

**Remarque** Les sous-espaces propres étant en somme directe, la somme de leurs dimensions est majorée par la dimension de $E$.

**Point méthode** Pour montrer qu'un endomorphisme d'un espace vectoriel de dimension $n$, ou une matrice de taille $n$, est diagonalisable, il suffit de montrer que la somme des dimensions de ses sous-espaces propres est supérieure ou égale à $n$.

**Ex. 30.** Considérons la matrice complexe $A = \begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & k & 1 & 1 \\ 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \end{pmatrix}$.
Notons $u$ l'endomorphisme de $\mathbb{C}^4$ associé à la matrice $A$ dans la base canonique $(e_1, e_2, e_3, e_4)$.
Par lecture de la matrice $A$, une base de l'image de $u$ est $(e_2, e_0)$, où $e_0 = e_1 + ke_2 + e_3 + e_4$.
Dans une base de $\mathbb{C}^4$ obtenue en complétant $(e_2, e_0)$, l'endomorphisme $u$ a pour matrice :
$$M = \left(\begin{array}{cc|c} 0 & 3 & * \\ 1 & k & \\ \hline \multicolumn{2}{c|}{0} & 0 \end{array}\right),$$
donc le polynôme caractéristique de $u$ est $X^2(X^2 - kX - 3)$.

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
