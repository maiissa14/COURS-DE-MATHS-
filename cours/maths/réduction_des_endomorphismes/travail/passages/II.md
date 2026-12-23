# Partie II : lignes du tableau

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
| R88 | Une matrice réelle admet un sous-espace stable de dimension 1 ou 2 | propriété et preuve | L5:p9-10 | II.C.2 | HP PT/PTSI ; énoncé et preuve L5 (exemple 9) ; vecteur complexe et parties réelle et imaginaire à renommer (voir notations) |
| R89 | Coefficients : χ_A = X^n - tr(A) X^(n-1) + ... + (-1)^n det A | théorème et preuve | L1:p10,L2:p5,10,L4:p8,L5:p8-9,L6:p1 | II.B.4 | HP PT/PTSI (formule générale ; degré et caractère unitaire au programme, R69) ; contradiction C1 ; première preuve L2, deuxième preuve L5 (det(A - X I_n)) ; grandes lignes de L4 p8 et terme constant de L1 p10 : mêmes arguments ; ERREUR L2 p5 : « aucun terme... degré n-1 » à limiter à σ ≠ id |
| R90 | Cas n = 2 : χ_A = X² - tr(A) X + det A | propriété et preuve | L3:p2,L4:p8 | II.B.4 | énoncé mixte (matrice et endomorphisme) ; preuve L4 exemple 11 |
| R91 | Si A (ou u) admet n valeurs propres comptées avec multiplicité : somme = trace, produit = déterminant | théorème et preuve | L4:p7-8,L5:p8,L2:p10 | II.B.4 | énoncé L4 à compléter (« comptées avec multiplicité », χ scindé) ; preuve L4 exemple 12 (identification) ; version trigonalisable : R146 |
| R92 | Deux matrices semblables ont le même polynôme caractéristique | théorème et preuve | L1:p12,L2:p4,L3:p4,L4:p6,L6:p2 | II.B.5 | énoncé mixte ; même preuve partout : garder L1 |
| R93 | Deux matrices semblables ont les mêmes valeurs propres avec les mêmes multiplicités ; rappel même trace, même déterminant | corollaire | L1:p13,L2:p7,L3:p4,L6:p2 | II.B.5 | mixte |
| R94 | Même polynôme caractéristique n'implique pas semblables | mise en garde | L3:p4 | II.B.5 | garder L3 |
| R95 | χ_A = χ de la transposée ; même spectre | propriété | L1:p13,L2:p4 | II.B.5 | énoncé L1 (admis) ; L2 : spectres égaux par invariance du déterminant par transposition |
| R96 | Matrice triangulaire : χ_A = produit des (X - a_ii), spectre = coefficients diagonaux | propriété et preuve | L3:p4,L4:p7,L1:p17 | II.B.6 | énoncé L3 ; preuve L4 exemple 10 (C1) |
| R97 | Matrice compagnon et son polynôme caractéristique | théorème et preuve | L4:p8-9,L2:p14 | II.B.6 | HP PT/PTSI ; définition, énoncé et preuve L4 (C1) ; forme de L2 (première ligne) : R167 |
| R98 | Matrice compagnon de X^n - 1 : valeurs propres = racines n-ièmes de l'unité | exemple | L4:p9 | II.B.6 | HP PT/PTSI ; garder L4, exemple 13 ; diagonalisabilité : R130 |
| R99 | Rappels : racine, multiplicité d'une racine, racine simple, double, caractérisation par les dérivées | définition | L2:p5,L5:p12 | II.C.1 | mixte |
| R100 | Rappels : polynôme scindé sur K, somme des multiplicités = degré, tout polynôme scindé sur C | définition | L1:p11,L5:p12-13 | II.C.1 | mixte ; compléter « non constant » d'après le contexte et coefficient dominant non nul (L5) |
| R101 | Racines et multiplicités de (X-2)^3(X²+X+1) sur R et sur C, multiplicité lue sur une factorisation | exemple | L5:p12 | II.C.1 | garder L5, exemples 13 et 14 |
| R102 | Polynômes scindés ou non : (X-2)^3(X²+X+1) et X²+4X-3 | exemple | L5:p13 | II.C.1 | garder L5, exemple 15 |
| R103 | Multiplicité d'une valeur propre d'un endomorphisme, d'une matrice | définition | L1:p10-11,L2:p5,L3:p3,L6:p3-4 | II.C.1 | mixte ; écriture avec le maximum (L1, L6) et avec le quotient (L3) |
| R104 | χ_u = (X-1)(X-2)² : valeur propre simple et valeur propre double | exemple | L2:p5 | II.C.1 | garder L2 |
| R105 | Si χ_u est scindé : χ_u = produit des (X - λ_i)^(multiplicité) | propriété | L1:p11,L6:p4 | II.C.1 | énoncé mixte |
| R106 | Sur C, exactement n valeurs propres comptées avec multiplicité ; sur R, au plus n | théorème | L1:p11,L2:p5,L3:p3 | II.C.2 | mixte |
| R107 | Valeurs propres complexes conjuguées d'une matrice réelle : même multiplicité | propriété | L2:p6 | II.C.2 | garder L2, sans preuve |
| R108 | Si F est stable par u, le polynôme caractéristique de l'endomorphisme induit divise χ_u | théorème et preuve | L2:p6 | II.C.3 | HP PT/PTSI ; garder L2 ; compléter F non réduit à 0 et E de dimension finie |
| R109 | 1 ≤ dim E_λ(u) ≤ m_λ(u) | théorème et preuve | L1:p11,L2:p6,L3:p3,L5:p13,17,L6:p4 | II.C.3 | énoncé mixte ; première preuve L1 = L5 (matrice par blocs), deuxième preuve L2 (par R108) |
| R110 | Valeur propre simple : sous-espace propre de dimension 1 | corollaire | L1:p11,L2:p6,L3:p3,L6:p4 | II.C.3 | mixte |
| R111 | Valeurs propres et multiplicités de h(x, y, z) = (2x-y-z, 2x+y-2z, 3x-y-2z) | exemple | L1:p11,23 | II.C.3 | garder L1, exemple 1.4.5 ; seule la question des valeurs propres est corrigée ; ERREUR L1 p23 : multiplicités inversées, χ_h = (X-1)²(X+1) donne m_1(h) = 2 et m_{-1}(h) = 1 |

# Passages sources

## L1 p. 9
Démonstration par récurrence
Soit $m\in\mathbb{N}^*$. Soit $(\lambda_i)_{i\in[\![1;m]\!]}$ une famille de valeurs propres deux à deux distinctes d'un endomorphisme $u$.
- **Initialisation.** Pour $m=1$. On a un seul sous-espace vectoriel propre associé à une unique valeur propre $\lambda_1$.
  $E_{\lambda_1}(u)=\bigoplus_{i=1}^{1}E_{\lambda_i}(u)$
- **Hérédité.** Soit $m\in\mathbb{N}^*$. Supposons que pour toute famille $(\lambda_i)_{i\in[\![1;m]\!]}$ de $m$ valeurs propres deux à deux distinctes, les sous-espaces vectoriels propres associés sont en somme directe.
  Démontrons que pour toute famille $(\lambda_i)_{i\in[\![1;m+1]\!]}$ de $m+1$ valeurs propres deux à deux distinctes, les sous-espaces vectoriels propres associés sont en somme directe.
  Soit une famille $(\lambda_i)_{i\in[\![1;m+1]\!]}$ de $m+1$ valeurs propres deux à deux distinctes.
  Soit $x_1,\dots,x_m,x_{m+1}$, $m+1$ vecteurs de $E_{\lambda_i}(u)$, chacun respectivement associé à la valeur propre $\lambda_1,\dots,\lambda_m,\lambda_{m+1}$.
  Démontrons que la seule décomposition du vecteur nul, c'est celle où tous les coefficients sont nuls.

Supposons que $x_1+\dots+x_m+x_{m+1}=0_E$ (1)
Montrons que $\forall i\in[\![1,m+1]\!],\ x_i=0_E$
Alors $(x_1+\dots+x_{m+1})=0_E$ donc $u(x_1)+\dots+u(x_{m+1})=0_E$
Donc $\lambda_1x_1+\lambda_2x_2+\dots+\lambda_mx_m+\lambda_{m+1}x_{m+1}=0_E$ (2)
$(2)-\lambda_{m+1}(1)$ donne $(\lambda_1-\lambda_{m+1})x_1+\dots+(\lambda_m-\lambda_{m+1})x_m+0_E=0_E$
Par hypothèse de récurrence $\forall i\in[\![1,m]\!],\ (\lambda_i-\lambda_{m+1})x_i=0_E$
Or $\forall i\in[\![1,m]\!],\ \lambda_i\ne\lambda_{m+1}$ donc $\forall i\in[\![1,m]\!],\ x_i=0_E$
Donc (1) devient $0_E+\dots+0_E+x_{m+1}=0_E$ donc $x_{m+1}=0_E$
car $0_E$ se décompose de façon unique selon $E_{\lambda_1}(u),\dots,E_{\lambda_m}(u)$ ❑

**Conséquence immédiate**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
$\sum_{\lambda\in\mathrm{Sp}(u)}E_\lambda(u)=\bigoplus_{\lambda\in\mathrm{Sp}(u)}E_\lambda(u)$.

**Conséquences immédiates**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
- Une famille de vecteurs propres associés à des valeurs propres distinctes deux à deux est libre.
- En **dimension finie $n$**, un endomorphisme ne peut pas avoir plus de $n$ valeurs propres. distincts

## 1.4. Éléments propres d'un endomorphisme **en dimension finie**

**Propriété**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ est une valeur propre de $u$ si et seulement si $\det(\lambda id_E-u)=0$.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$. Soit $\lambda\in K$.
$\lambda$ valeur propre de $u$ $\iff \lambda id_E-u$ non injective
$\iff \lambda id_E-u$ non bijective car on est en dimension finie
$\iff \det(\lambda id_E-u)=0$ ❑

**Définition**
Soit $u$ un endomorphisme d'un $K$-espace vectoriel $E$ **de dimension finie**.
On appelle **polynôme caractéristique de $u$** et on note $\chi_u$, le polynôme suivant : $\chi_u(X)=\det(X.id_E-u)$.
(encadré en marge : La lettre $\chi$ se lit Khi)

Exemple 1.4.1. : Soit $f:\mathbb{R}^3\to\mathbb{R}^3:(x;y;z)\mapsto(2x;\,x+3y+z;\,2x+8y+z)$. Calculer le polynôme caractéristique de $f$.

Exemple 1.4.2. : Soit $g:\mathbb{R}^3\to\mathbb{R}^3:(x;y;z)\mapsto(-y+z;\,x-z;\,z)$. Calculer le polynôme caractéristique de $g$.

## L1 p. 10
**Méthode**
Pour calculer un polynôme caractéristique **sous forme factorisée** :
1. On cherche à remplacer un des coefficients par 0. Mais **pas** un coefficient avec $X$. On choisit donc deux coefficients d'une même ligne ou même colonne et on cherche à créer une combinaison linéaire de façon à annuler ce coefficient, de façon à ce que les deux coefficients qui restent et qui contiennent $X$ soient proportionnels, de façon à factoriser la ligne ou la colonne par $X-\alpha$ (où $\alpha$ est un scalaire).
On commence par les coefficients 1, ou $-1$. C'est plus facile.
2. Dans la ligne ou la colonne où il y a un 0 et deux scalaires, on cherche à remplacer un des deux scalaires par 0 de façon à finir par un développement selon la ligne ou la colonne qui contient désormais deux 0.

Remarque : On note alors la fonction polynomiale associée, la fonction suivante : $\tilde\chi_u$ (imprimé $\chi_u$) $:x\mapsto\det(x.id_E-u)$.

De façon générale, si $E$ est de dimension $n$. Soit $B$ une base de $E$ et $A=(a_{i,j})_{1\le i,j\le n}$ la matrice de $u$ dans la base $B$.
Alors $\chi_u(X)=\det(Xid_E-u)=\det(XI_n-A)=\begin{vmatrix}X-a_{1,1}&\cdots&-a_{1,n}\\\vdots&\ddots&\vdots\\-a_{n,1}&\cdots&X-a_{n,n}\end{vmatrix}$.
On admet que cette relation s'écrit sous la forme : $\chi_u(X)=X^n-\mathrm{Tr}(u)X^{n-1}+\dots+(-1)^n\det(u)$.
Ainsi, le polynôme caractéristique de $u$ est un polynôme de degré $n$ de coefficient dominant 1, qui est indépendant de la base dans laquelle on effectue le calcul (en général, on choisit la base canonique).
Pour la constante, il suffit de substituer 0 à l'indéterminée $X$, pour trouver $\begin{vmatrix}-a_{1,1}&\cdots&-a_{1,n}\\\vdots&\ddots&\vdots\\-a_{n,1}&\cdots&-a_{n,n}\end{vmatrix}=(-1)^n\begin{vmatrix}a_{1,1}&\cdots&a_{1,n}\\\vdots&\ddots&\vdots\\a_{n,1}&\cdots&a_{n,n}\end{vmatrix}$.
Pour le degré, on effectue un développement selon $C_n$ en supposant que tout déterminant de taille $n-1$ de cette forme est un polynôme de degré $n-1$.
On a $\chi_u(X)=\begin{vmatrix}X-a_{1,1}&\cdots&-a_{1,n}\\\vdots&\ddots&\vdots\\-a_{n,1}&\cdots&X-a_{n,n}\end{vmatrix}_{[n]}\underset{\text{Dvt }C_n}{=}(X-a_{n,n})\begin{vmatrix}X-a_{1,1}&\cdots&-a_{1,n-1}\\\vdots&\ddots&\vdots\\-a_{n-1,1}&\cdots&X-a_{n-1,n-1}\end{vmatrix}_{[n-1]}+\sum_{i=1}^{n-1}(-1)^{i+n}a_{i,n}\Delta_{i,n}$.
Avec $\Delta_{i,n}=\begin{vmatrix}X-a_{1,1}&&&-a_{1,i}&&&-a_{1,n-1}\\&\ddots&&&&&\\&&X-a_{i-1,i-1}&-a_{i-1,i}&-a_{i-1,i+1}&&-a_{i-1,n-1}\\&&-a_{i+1,i-1}&-a_{i+1,i}&X-a_{i+1,i+1}&&-a_{i+1,n-1}\\&&&&&\ddots&X-a_{n-1,n-1}\\-a_{n,1}&&&-a_{n,i}&&&-a_{n,n-1}\end{vmatrix}_{[n-1]}$.
En effectuant un développement selon la colonne $i$, on obtient une combinaison linéaire de déterminants de taille $n-2$, qui sont des polynômes de degrés $\le n-2$.

**Propriété**
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
Les valeurs propres de $u$ sont les racines du polynôme caractéristique de $u$.

Démonstration
Soit $E$ un $K$-espace vectoriel et $u$ un endomorphisme de $E$.
$\lambda$ valeur propre de $u$ $\iff \det(\lambda id_E-u)=0$
$\iff \tilde\chi_u(\lambda)=0$
$\iff \lambda$ racine de $\chi_u$ ❑

Remarque : • Tout endomorphisme de $\mathbb{C}^n$ admet au moins une valeur propre complexe.
• Tout endomorphisme de $\mathbb{R}^n$, **avec $n$ impair**, admet au moins une valeur propre réelle.

**Définition**
Soit $u$ un endomorphisme d'un $K$-espace vectoriel $E$ **de dimension finie**. Soit $\lambda\in K$ une valeur propre de $u$.
On appelle **ordre de multiplicité de la valeur propre $\lambda$** l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique.

## L1 p. 11
Remarque : Une autre façon de définir l'ordre de multiplicité est la suivante :
$m_\lambda(u)=\max\{k\in[\![1;,n]\!]\,/\,(X-\lambda)^k \text{ divise } \chi_u(X)\}$.

Exemple 1.4.3. : En reprenant les exemples 1.4.1. et 1.4.2., déterminer les valeurs propres de $f$, puis de $g$ ainsi que leur ordre de multiplicité.

Exemple 1.4.4. : Soit $A=\begin{pmatrix}3&2&-2\\-1&0&1\\1&1&0\end{pmatrix}$ et $u$ l'endomorphisme canoniquement associé à $A$. Déterminer les valeurs propres de $u$ et leur ordre de multiplicité.

Remarque : • Puisqu'un polynôme de degré $n$ admet au maximum $n$ racines réelles (et exactement $n$ racines complexes comptées avec leur ordre de multiplicité), alors un endomorphisme d'un $K$-espace vectoriel de dimension $n$ admet au maximum $n$ valeurs propres deux à deux distinctes.
• Si le polynôme caractéristique $\chi_u$ est scindé sur $K$, et admet $p$ racines distinctes $\lambda_i$, d'ordre de multiplicité $m_{\lambda_i}$ pour $i\in[\![1;p]\!]$. Alors $\chi_u(X)=\prod_{i=1}^{p}(X-\lambda_i)^{m_{\lambda_i}(u)}$.

Rappels : • On dit qu'un polynôme $P$ de $K[X]$ est scindé sur $K$ lorsqu'il existe $\lambda\in K$ et $(a_1;\dots;a_n)\in K^n$ (non nécessairement distincts !), tels que $P=\lambda\prod_{i=1}^{n}(X-a_i)$.
• Tous les polynômes sont scindés sur $\mathbb{C}$.
• Sur $\mathbb{R}$, que dire de $X^2+1$, $X^2+4X+4$, $X^4+1$ et $X^4-1$ ?

**Propriété**
Soit $E$ un $K$-espace vectoriel **de dimension finie** et $u$ un endomorphisme de $E$.
Soit $\lambda$ une valeur propre de $u$ et $m_\lambda$ son ordre de multiplicité.
Alors $1\le\dim E_\lambda(u)\le m_\lambda$.

Démonstration
Soit $E$ un $K$-espace vectoriel **de dimension finie $n$** et $u$ un endomorphisme de $E$.
Soit $\lambda$ une valeur propre de $u$ et $m_\lambda$ son ordre de multiplicité.
Soit $p=\dim(E_\lambda(u))$. Soit $B_\lambda=(e_1,\dots,e_p)$ une base de $E_\lambda(u)$
On a : $\forall i\in[\![1,p]\!],\ u(e_i)=\lambda e_i$
On complète $B_\lambda$ en une base $B$ de $E$ et $\mathrm{Mat}_B(u)=\begin{pmatrix}\lambda I_p&A\\0&B\end{pmatrix}$, $A\in M_{p,n-p}(K)$, $B\in M_{n-p}(K)$
polynôme caractéristique : $\det(Xid_E-u)=\begin{vmatrix}X-\lambda&-A\\0_{n-p,p}&XI_{n-p}-B\end{vmatrix}$
on développera successivement par rapport aux P premières colonnes donc
$\det(Xid_E-u)=(X-\lambda)^p\times\det(XI_{n-p}-B)$ donc $(X-\lambda)^p$ divise $\chi_u(X)$
donc $\lambda$ est racine d'ordre AU MOINS $p$ donc $m_\lambda\ge p$
On a déjà vu que $p\ge 1$ (car $E_\lambda(u)\ne\{0_E\}$) ❑

Remarque : Si $\lambda$ est une valeur propre simple du polynôme caractéristique $\chi_u(X)$, alors le sous-espace vectoriel propre associé est une droite vectorielle.

Exemple 1.4.5. : Soit $h:\mathbb{R}^3\to\mathbb{R}^3:(x;y;z)\mapsto(2x-y-z;\,2x+y-2z;\,3x-y-2z)$. Calculer les valeurs propres de $h$ et déterminer les sous-espaces vectoriels propres associés.

## L1 p. 12
**Résumé**
Soit $E$ un $K$-espace vectoriel de dimension finie, $u$ un endomorphisme de $E$ et $\lambda\in K$.
$\lambda$ valeur propre de $u$
$\iff \exists x\in E, x\ne 0, u(x)=\lambda x$.
$\iff \exists x\in E, x\ne 0, \lambda\, id_E-u)(x)=0_E$.
$\iff \{x\in E/u(x)=\lambda x\}\ne\{0_E\}$.
$\iff \mathrm{Ker}(\lambda\, id_E-u)\ne\{0_E\}$.
$\iff \lambda\, id_E-u$ non injective.
$\iff \lambda\, id_E-u$ non bijective. (en dimension finie)
$\iff \det(\lambda\, id_E-u)=0$.
$\iff \tilde\chi_u(\lambda)=0$.
$\iff \lambda$ racine de $\chi_u$.

## 1.5. Éléments propres d'une matrice

**Définition**
Soit $A\in M_n(K)$ et $\lambda\in K$.
- On dit que $\lambda$ est une valeur propre de $A$ s'il existe une matrice $X\in M_{n,1}(K)$ **non nulle** telle que : $AX=\lambda X$.
- L'ensemble des valeurs propres de la matrice $A$ est appelé spectre de $A$ et noté $\mathrm{Sp}(A)$.

Remarque : Les valeurs propres de $A$ sont les valeurs propres de l'endomorphisme de $K^n$ canoniquement associé à $A$.
Soit $A\in M_n(K)$. Soit $u$ l'endomorphisme canoniquement associé à $A$.
Ainsi, $u:K^n\to K^n:t\mapsto u(t)$ avec $X=\mathrm{Mat}_{B0}(t)$, $AX=\mathrm{Mat}_{B0}(u(t))$.
On a donc $AX=\lambda X\iff u(t)=\lambda t$.

**Définition : Vecteur propre d'une matrice**
Soit $A\in M_n(K)$. Soit $X\in M_{n,1}(K)$ avec $X\ne 0$.
La matrice $X$ est un **vecteur propre de $A$** s'il existe un scalaire $\lambda$ de $K$ tel que : $AX=\lambda X$.

**Définition : Sous-espace vectoriel propre d'une matrice**
Soit $A\in M_n(K)$. Soit $\lambda\in K$.
L'ensemble des vecteurs propres de la matrice $A$, associés à la valeur propre $\lambda$, est appelé **sous-espace vectoriel propre de $A$** et noté parfois $E_\lambda(A)$.
**Autrement dit**, $E_\lambda(A)=\{X\in M_{n,1}(K)/AX=\lambda X\}=\mathrm{Ker}(\lambda I_n-A)=\mathrm{Ker}(A-\lambda I_n)$.

**Toutes les propriétés énoncées sur les éléments propres d'un endomorphisme en dimension finie se transposent aux éléments propres des matrices carrées.**

**Propriété**
Soit $\lambda\in K$ et $A\in M_n(K)$. Les propositions suivantes sont équivalentes :
(i) $\lambda$ est une valeur propre de $A$.
(ii) $\lambda$ est une racine du polynôme caractéristique de $A$.
(iii) $\lambda$ est une valeur propre de $u$, l'endomorphisme de $K^n$ canoniquement associé à $A$.
(iv) $\lambda$ est une valeur propre de tout endomorphisme d'un $K$-espace vectoriel de dimension fini $n$ dont la matrice dans une base est $A$.

**Propriété**
Deux matrices semblables ont le même polynôme caractéristique.

Démonstration
Soit $A$ et $B$ deux matrices semblables de $M_n(K)$.
Alors il existe une matrice $P$ inversible telle que : $A=P^{-1}BP$
donc $\chi_A(X)=\det(XI_n-A)=\det(XP^{-1}I_nP-P^{-1}BP)$
$=\det(P^{-1}(XI_n-B)P)$
$=\det(P^{-1})\times\det(XI_n-B)\times\det(P)=\det(XI_n-B)=\chi_B(X)$
(annotation sous $\det(P^{-1})$ : $=\frac{1}{\det(P)}$) ❑

## L1 p. 13
**Conséquence immédiate**
Deux matrices semblables ont les mêmes valeurs propres avec les mêmes ordres de multiplicité.

**Propriété (admise)**
Soit $A\in M_n(K)$. Alors le polynôme caractéristique de $A$ est égal au polynôme caractéristique de sa transposée $A^T$.

**Conséquence immédiate**
Une matrice et sa transposée ont le même spectre.

**Propriété**
Soit $E$ un $K$-espace vectoriel de dimension finie $n$, $B$ une base de $E$ et $u$ un endomorphisme de $E$. On note $A=\mathrm{Mat}_B(u)$.
Les propositions suivantes sont équivalentes :
(i) $x$ est un vecteur propre de $u$.
(ii) $X=\mathrm{Mat}_B(x)$ est un vecteur propre de $A$.

# 2. Diagonalisation

## 2.1. Endomorphisme diagonalisable

**Définition : Endomorphisme diagonalisable**
Soit $u$ un endomorphisme d'un $K$-espace vectoriel $E$ de dimension finie $n$ $(n\in\mathbb{N}^*)$.
On dit que $u$ est **diagonalisable** s'il existe une base de $E$ dans laquelle la matrice de $u$ est diagonale.

Remarque : Une telle base est constituée de vecteurs propres de $u$ et n'est pas unique. On parle de base de diagonalisation.

Vocabulaire : « Diagonaliser un endomorphisme $u$ » consiste à trouver une base de diagonalisation. C'est-à-dire une base de vecteurs propres de $u$. On l'obtient par réunion de bases de chacun des sous-espaces vectoriels propres.

Exemple 2.1.1. : Soit $E$ un $K$-espace vectoriel de dimension finie $n$ $(\in\mathbb{N}^*\setminus\{1\})$. Soit $F$ et $G$ deux sous-espaces vectoriels supplémentaires dans $E$ de dimensions respectives $m$ et $n-m$ et $k\in K$.
Soit $h$ l'homothétie vectorielle de rapport $k$, $p$ le projecteur sur $F$ parallèlement à $G$ et $s$ la symétrie vectorielle par rapport à $F$ parallèlement à $G$. Justifier que $h$, $p$ et $s$ sont diagonalisables.

**Théorème : Caractérisation 1 par les bases de vecteurs propres**
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$u$ est **diagonalisable** si et seulement s'il existe une base de $E$ formée uniquement de vecteurs propres de $u$.

Démonstration **à connaître** par double implication
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$\Rightarrow$ Supposons que $u$ soit diagonalisable donc il existe une base $B=(e_1,\dots,e_n)$
telle que : $\mathrm{Mat}_B(u)=\mathrm{diag}(\lambda_1,\dots,\lambda_n)$ avec $\lambda_1,\dots,\lambda_n\in K$ (pas forcément distincts)
Donc $\forall i\in[\![1,n]\!],\ u(e_i)=\lambda_ie_i$ donc $\forall i\in[\![1,n]\!],\ e_i$ est un vecteur propre de $u$
$\Leftarrow$ Supposons qu'il existe une base $B=(e_1,\dots,e_n)$ avec $e_1,\dots,e_n$ vecteurs propres de $u$
Donc $\forall i\in[\![1,n]\!],\ \exists\lambda_i\in K,\ u(e_i)=\lambda_ie_i$
Donc $\mathrm{Mat}_B(u)=\begin{pmatrix}\lambda_1&&0\\&\ddots&\\0&&\lambda_n\end{pmatrix}$ donc $u$ est diagonalisable ❑

**Théorème : Caractérisation 2 par les sous-espaces vectoriels propres**
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$u$ est **diagonalisable** si et seulement si la somme (directe) des sous-espaces vectoriels propres de $u$ est égale à $E$.

## L1 p. 16
**Astuce classique** : Quand on est en présence d'une matrice que l'on cherche à diagonaliser, on calcule la somme des colonnes. Si on trouve un vecteur colonne du type $\lambda\times\begin{pmatrix}1\\\vdots\\1\end{pmatrix}$, alors on peut conclure que $\lambda$ est valeur propre pour le vecteur propre $\begin{pmatrix}1\\\vdots\\1\end{pmatrix}$.

Explication : En notant $A=(C_1\ C_2\ \dots\ C_n)$ et $X=\begin{pmatrix}1\\\vdots\\1\end{pmatrix}$, on a $AX=A\times\begin{pmatrix}1\\\vdots\\1\end{pmatrix}=C_1+C_2+\dots+C_n$.
Et si on obtient $\lambda\times\begin{pmatrix}1\\\vdots\\1\end{pmatrix}=\lambda X$, alors on retrouve la définition d'une valeur propre et de son vecteur propre associé : $AX=\lambda X$ avec $X\ne 0$.

Exemple 2.2.1. : Sans aucun calcul, déterminer une valeur propre et deux vecteurs propres associés, puis la 3ème valeur propre de la matrice $A=\begin{pmatrix}1&0&3\\-1&4&1\\2&0&2\end{pmatrix}$.

Tous les théorèmes énoncés dans la partie 2.1. s'appliquent également à la diagonalisation des matrices.

**Théorème : Caractérisations**
Soit $A\in M_n(K)$. Les propositions suivantes sont équivalentes :
(i) $A$ est diagonalisable.
(ii) L'endomorphisme de $K^n$ canoniquement associé à $A$ est diagonalisable.
(iii) Tout endomorphisme d'un $K$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$, est diagonalisable.
(iv) Il existe une base de $M_{n,1}(K)$ formée de vecteurs propres de $A$.
(v) La somme (directe) des sous-espaces vectoriels propres de $A$ est égale à $M_{n,1}(K)$.
(vi) La somme des dimensions des sous-espaces vectoriels propres de $A$ est égale à $n$.
(vii) Le polynôme caractéristique de $A$ est scindé sur $K$ et l'ordre de multiplicité de chaque valeur propre de $A$ est égal à la dimension du sous-espace vectoriel propre associé.

**Théorème : Condition suffisante de diagonalisabilité**
Soit $A\in M_n(K)$. Si le polynôme caractéristique de $A$ est scindé sur $K$ et à racines simples, alors $A$ est diagonalisable.

Exemple 2.2.2. : Montrer que la matrice $A=\begin{pmatrix}0&3&-1\\2&1&-1\\2&-3&3\end{pmatrix}$ est diagonalisable. Puis diagonaliser $A$.

Exemple 2.2.3. : **De tête**, déterminer les valeurs propres de $A=\begin{pmatrix}1&0&4\\-1&4&2\\2&0&3\end{pmatrix}$.

# 3. Trigonalisation

## 3.1. Endomorphisme trigonalisable

**Définition : Endomorphisme trigonalisable**
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
On dit que $u$ est **trigonalisable** s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire (supérieure ou inférieure).

Remarques : • Les endomorphismes diagonalisables, sont trigonalisables.
• Dans la majorité des cas, on cherche une matrice triangulaire **supérieure**.

Vocabulaire : « Trigonaliser un endomorphisme $u$ » consiste à trouver une base de trigonalisation. C'est-à-dire une base $B=(e_1;\dots;e_n)$ de $E$ vérifiant :
$\forall k\in[\![1;n]\!]$, $u(e_k)\in\mathrm{Vect}(e_1;\dots;e_k)$ (pour une matrice triangulaire supérieure)

**Théorème : Caractérisation par le polynôme caractéristique (admis)**
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$u$ est **trigonalisable** si et seulement si le polynôme caractéristique est scindé sur $K$.

## L1 p. 17
**Conséquence**
Tout endomorphisme d'un $\mathbb{C}$-espace vectoriel est trigonalisable.

Démonstration
Cela vient du théorème de d'Alembert-Gauss : tout polynôme à coefficients complexes est scindé sur $\mathbb{C}$. ❑

**Propriété**
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
Supposons que le polynôme caractéristique $\chi_u$ est scindé sur $K$. C'est-à-dire que $\chi_u(X)=\prod_{i=1}^{p}(X-\lambda_i)^{m_{\lambda_i}(u)}$.
Alors $\mathrm{Tr}(u)=\sum_{i=1}^{p}m_{\lambda_i}(u)\lambda_i$ et $\det(u)=\prod_{i=1}^{p}\lambda_i^{m_{\lambda_i}(u)}$.

Démonstration
Ces deux quantités ne dépendent pas de la base choisie.
On se place dans une base où la matrice de $u$ est triangulaire supérieure.
On a juste à lire les résultats sur la diagonale. ❑

Remarque : Cette propriété est vraie quand $u$ est diagonalisable.

## 3.2. Matrice trigonalisable

**Définition : matrice trigonalisable**
Soit $A\in M_n(K)$. On dit que $A$ est **trigonalisable** si $A$ est semblable à une matrice triangulaire.
**Autrement dit**, s'il existe $P\in GL_n(K)$ et $T$ triangulaire, telles que $A=PTP^{-1}$.

Remarque : Une autre définition équivalente est de dire que $A$ est trigonalisable si l'endomorphisme canoniquement associé à $A$ est lui-même trigonalisable.

Remarque : Si $T$ est triangulaire, alors les coefficients diagonaux sont nécessairement les valeurs propres de $T$, avec leur multiplicité.
En effet, $\det(XI_n-T)=\prod_{i=1}^{n}(X-t_{i,i})$ où les $t_{i,i}$ sont les coefficients de la diagonale de $T$.

**Théorème : Caractérisation par le polynôme caractéristique (admis)**
Soit $A\in M_n(K)$. $A$ est **trigonalisable** si et seulement si le polynôme caractéristique est scindé sur $K$.

**Conséquence**
Toute matrice de $M_n(\mathbb{C})$ est trigonalisable.

Exemple 3.2.1. : Montrer que $A=\begin{pmatrix}0&-1\\1&2\end{pmatrix}$ est trigonalisable, mais pas diagonalisable. Puis trigonaliser $A$.

**Propriété**
Soit $A\in M_n(K)$. Supposons que le polynôme caractéristique $\chi_u$ est scindé sur $K$. C'est-à-dire que $\chi_A(X)=\prod_{i=1}^{p}(X-\lambda_i)^{m_{\lambda_i}(A)}$.
Alors $\mathrm{Tr}(A)=\sum_{i=1}^{p}m_{\lambda_i}(A)\lambda_i$ et $\det(A)=\prod_{i=1}^{p}\lambda_i^{m_{\lambda_i}(A)}$.

# 4. Applications : Puissances d'une matrice diagonalisable

**Propriété**
Soit $A$ une matrice **diagonalisable**. de $M_p(K)$
Alors $\exists P\in GL_p(K)$, $\exists D$ diagonale, $A=PDP^{-1}$.
Alors $\forall n\in\mathbb{N}$, $A^n=PD^nP^{-1}$.

Démonstration par récurrence
Soit $A$ une matrice **diagonalisable**. Alors $\exists P\in GL_n(K)$, $\exists D$ diagonale, $A=PDP^{-1}$.

## L1 p. 21
$\iff\begin{cases}\lambda=0\\na_n=0\quad(\text{annotation : }\ne 0)\\2a_2=0\\a_1=0\end{cases}\iff\lambda=0$ et $\deg(P)=0\iff\lambda=0$ et $P=a_0$

**Exemple 1.4.1 :**
$f:\mathbb{R}^3\to\mathbb{R}^3$, $\begin{pmatrix}x\\y\\z\end{pmatrix}\mapsto\begin{pmatrix}2x\\x+3y+z\\2x+8y+z\end{pmatrix}$
Base canonique de $\mathbb{R}^3$ : $B_0=(e_1,e_2,e_3)$
Notons $M=\mathrm{Mat}_{B_0}(f)=\begin{pmatrix}2&0&0\\1&3&1\\2&8&1\end{pmatrix}$
polynôme caractéristique de $u$ : $\chi_f(X)=\det(Xid_E-f)=\det(XI_3-M)$
or $XI_3-M=\begin{pmatrix}X-2&0&0\\-1&X-3&-1\\-2&-8&X-1\end{pmatrix}$
donc $\det(XI_3-M)=(X-2)\begin{vmatrix}X-3&-1\\-8&X-1\end{vmatrix}=(X-2)[(X-1)(X-3)-8]=(X-2)[X^2-4X-5]$
donc $\chi_u(X)=(X-2)(X-5)(X+1)=(X-2)(X-5)(X+1)$

**Exemple 1.4.2 :**
$g:\mathbb{R}^3\to\mathbb{R}^3$, $(x;y;z)\mapsto(-y+z;x-z;z)$
Soit $M=\mathrm{Mat}_{B_0}(g)=\begin{pmatrix}0&-1&1\\1&0&-1\\0&0&1\end{pmatrix}$
$XI_3-M=\begin{pmatrix}X&1&-1\\-1&X&1\\0&0&X-1\end{pmatrix}$
donc $\det(XI_3-M)\underset{\text{dvp }L_3}{=}(X-1)\begin{vmatrix}X&1\\-1&X\end{vmatrix}=(X-1)[X^2+1]=(X-1)(X+i)(X-i)$
donc $\chi_u(X)=(X-1)(X+i)(X-i)$
le degré du polynôme caractéristique → taille de la matrice

## L1 p. 22
**Exemple 1.4.3 :**
1) $\chi_f(X)=(X-2)(X-5)(X+1)$ donc $\mathrm{Sp}(f)=\{-1;2;5\}$, 3 racines simples
notations : $m_{-1}(f)=1$, $m_2(f)=1$, $m_5(f)=1$
2) $\chi_g(X)=(X-1)(X^2+1)$ donc $\mathrm{Sp}(g)=\{1\}$ dans $\mathbb{R}$, 1 est racine simple ; $=\{1;i;-i\}$ dans $\mathbb{C}$

**Exemple 1.4.4 :**
$A=\begin{pmatrix}3&2&-2\\-1&0&1\\1&1&0\end{pmatrix}$, $u$ endomorphisme canoniquement associé à $A$
Rappel : $u:\mathbb{R}^3\to\mathbb{R}^3$, $\begin{pmatrix}x\\y\\z\end{pmatrix}\mapsto\begin{pmatrix}3x+2y-2z\\-x+z\\x+y\end{pmatrix}$
$\det(XI_3-A)=\begin{vmatrix}X-3&-2&2\\1&X&-1\\-1&-1&X\end{vmatrix}\underset{C_1\leftarrow C_1-C_2}{=}\begin{vmatrix}X-1&-2&2\\1-X&X&-1\\0&-1&X\end{vmatrix}\underset{L_2\leftarrow L_2+L_1}{=}\begin{vmatrix}X-1&-2&2\\0&X-2&1\\0&-1&X\end{vmatrix}$
$\underset{\text{dvp }C_1}{=}(X-1)\begin{vmatrix}X-2&1\\-1&X\end{vmatrix}=(X-1)[(X-2)X+1]=(X-1)[X^2-2X+1]=(X-1)(X-1)^2=(X-1)^3$
donc $\mathrm{Sp}(u)=\{1\}$ et $m_1(u)=3$

vecteurs propres associés à 1, on résout $u(a)=1a$ avec $a=\begin{pmatrix}x\\y\\z\end{pmatrix}\in\mathbb{R}^3$
$u(a)=a\iff\begin{cases}3x+2y-2z=x\\-x+z=y\\x+y=z\end{cases}\iff\{x+y-z=0\iff a\in\mathrm{Vect}\left(\begin{pmatrix}1\\1\\2\end{pmatrix};\begin{pmatrix}0\\1\\1\end{pmatrix}\right)$

Remarque : au lieu de résoudre $u(a)=a$, on résout $a-u(a)=0_{\mathbb{R}^3}$ ie $(1id_E-u)(a)=0$ en utilisant la matrice $XI_3-A$ (avec $X=1$)
mieux ! on résout $AY=1Y$ ou $Y-AY=0$ ou $(I_3-A)Y=0$ ou $(I_3-A)Y=0$
avec $Y=\begin{pmatrix}x\\y\\z\end{pmatrix}\in M_{3,1}(\mathbb{R})$, on a $I_3-A=\begin{pmatrix}-2&-2&2\\1&1&-1\\-1&-1&1\end{pmatrix}$ (colonnes $C_1$, $C_2$, $C_3$)
$a=xe_1+ye_2+ze_3$, $(e_1;e_2;e_3)$ base cano de $\mathbb{R}^3$
donc $(id_E-u)(a)=x(id_E-u)(e_1)+y(id_E-u)(e_2)+z(id_E-u)(e_3)=0$ (les trois images sont $C_1$, $C_2$, $C_3$)
on cherche $x,y,z$ tq $xC_1+yC_2+zC_3=0$, on cherche des combinaisons linéaires nulles des 3 colonnes
$C_1=-C_3$ donc $C_1+C_3=0$, $1C_1+0C_2+1C_3=0$
$\dim E_1(u)=\dim\mathrm{Ker}(id_E-u)=\dim\mathrm{Ker}(I_3-A)$
$=\dim\mathbb{R}^3-\dim(\mathrm{Im}(I_3-A))=\dim\mathbb{R}^3-\mathrm{rg}(I_3-A)$
or $\mathrm{rg}(I_3-A)=\mathrm{rg}\begin{pmatrix}-2&-2&2\\1&1&-1\\-1&-1&1\end{pmatrix}\underset{\substack{C_3\leftarrow C_3+C_1\\C_2\leftarrow C_2-C_1}}{=}\mathrm{rg}\begin{pmatrix}-2&0&0\\1&0&0\\-1&0&0\end{pmatrix}=1$
donc $\dim E_1(u)=2$

## L1 p. 23
**Exemple 1.4.5 :**
$h:\mathbb{R}^3\to\mathbb{R}^3$, $\begin{pmatrix}x\\y\\z\end{pmatrix}\mapsto\begin{pmatrix}2x-y-z\\2x+y-2z\\3x-y-2z\end{pmatrix}$
$\det(XI_3-M)=\begin{vmatrix}X-2&1&1\\-2&X-1&2\\-3&1&X+2\end{vmatrix}\underset{C_1\leftarrow C_1+C_3}{=}\begin{vmatrix}X-1&1&1\\0&X-1&2\\X-1&1&X+2\end{vmatrix}=\begin{vmatrix}X-1&1&1\\0&X-1&2\\0&0&X+1\end{vmatrix}$
$=(X-1)\begin{vmatrix}X-1&2\\0&X+1\end{vmatrix}=(X-1)[(X-1)(X+1)]=(X-1)^2(X+1)$
dc $\mathrm{Sp}(h)=\{1;-1\}$ et $m_{-1}(h)=2$, $m_1(h)=1$

**Exemple 2.1.1 :**
$E$ $\mathbb{K}$ev, $\dim E=n\in\mathbb{N}^*\setminus\{1\}$
$F$ et $G$ deux sev de $G$, $F\oplus G=E$, $\dim F=m\in[\![1;n-1]\!]$, $\dim G=n-m$, $F\ne\{0_E\}$, $G\ne E$, $G\ne\{0_E\}$, $F\ne E$
1. $h:E\to E$, $x\mapsto Kx$, $K\in\mathbb{K}$, $h=K\times id_E$. Soit $B$ une base quelconque de $E$, $\mathrm{Mat}_B(h)=KI_n=\mathrm{diag}(K,\dots,K)$ donc $h$ est diagonalisable
2. $p:E\to E$, $x\mapsto x_F$ ($x=x_F+x_G$, $x_F\in F$, $x_G\in G$)
$p$ projecteur sur $F$ // à $G$ ($F$ : ensemble des vecteurs invariants de $p$)
Soit $B_F$ une base de $F$ : $B_F=(f_1,\dots,f_m)$
Soit $B_G$ une base de $G$ : $B_G=(g_{m+1},\dots,g_m)$
et $B=B_F\cup B_G$ une base adaptée à la décomposition en somme directe
$\mathrm{Mat}_B(p)=\begin{pmatrix}I&0\\0&0\end{pmatrix}$ (blocs : diagonale de 1 sur $B_F$, diagonale de 0 sur $B_G$ ; colonnes $p(B_F)$, $p(B_G)$)
Rappel : $F=E_1(p)=\mathrm{Ker}(id_E-p)$ et $G=E_0(p)=\mathrm{Ker}(p)$ donc $p$ est diagonalisable
3. $s:E\to E$, $x\mapsto x_F-x_G$, $s$ : symétrie vectorielle par rapport à $F$ // à $G$ ($F$ : ensemble de vecteurs invariants de $s$)
$\mathrm{Mat}_B(s)=\begin{pmatrix}I&0\\0&-I\end{pmatrix}$ (lignes $B_F$, $B_G$ ; colonnes $s(B_F)$, $s(B_G)$) $=\mathrm{diag}(\underbrace{1;\dots;1}_{m};\underbrace{-1;\dots;-1}_{n-m})$ donc $s$ est diagonalisable
Rappel : $F=E_1(s)=\mathrm{Ker}(id_E-s)=\mathrm{Ker}(s-id_E)$ et $G=E_{-1}(s)=\mathrm{Ker}(-id_E-s)=\mathrm{Ker}(s+id_E)$

## L1 p. 24
**Exemple 2.2.1 :**
Notons $A=\begin{pmatrix}1&0&3\\-1&4&1\\2&0&2\end{pmatrix}$, Notons $A=(C_1\ C_2\ C_3)$, on constate que $C_1+C_2+C_3=\begin{pmatrix}4\\4\\4\end{pmatrix}$
donc 4 est valeur propre et $\begin{pmatrix}1\\1\\1\end{pmatrix}$ est un vecteur propre associé à 4.
Notons $B_0=(e_1,e_2,e_3)$ la base canonique de $\mathbb{R}^3$ et $u$ l'endomorphisme canoniquement associé à $A$
ainsi $u:\mathbb{R}^3\to\mathbb{R}^3$, $\begin{pmatrix}x\\y\\z\end{pmatrix}\mapsto\begin{pmatrix}x+3z\\-1x+4y+z\\2x+2z\end{pmatrix}=u\begin{pmatrix}x\\y\\z\end{pmatrix}$ (on l'obtient en calculant $A\times\begin{pmatrix}x\\y\\z\end{pmatrix}\in M_{3,1}(\mathbb{R})$)
on constate que $u(e_2)=4e_2$ (2e colonne de $A$) ainsi $e_2=\begin{pmatrix}0\\1\\0\end{pmatrix}$ est ainsi vecteur propre associé à 4.
Remarque : 4 est valeur propre (au moins) double. 4 peut-il être valeur propre triple
Si c'était le cas, on aurait $\chi_A(X)=(X-4)^3$, $A$ semblable (éventuelle) à $\begin{pmatrix}4&0&0\\0&4&0\\0&0&4\end{pmatrix}=4I_3$ impossible ou $u=4id_E$
Pour trouver la 3e (on est sûrs qu'elle existe) valeur propre : $\lambda$
On a : $\mathrm{Tr}(A)=4+4+\lambda$ donc $7=8+\lambda$ donc $\lambda=-1$
Recherche de $E_{-1}(A)$ =
système on résout : $AX=-1X$ ou $-1X-AX=0$ ou $(1I_3-A)X=0$ avec $X=\begin{pmatrix}x\\y\\z\end{pmatrix}\ne 0$
or $-1I_3-A=\begin{pmatrix}-2&0&-3\\1&-5&-1\\-2&0&-3\end{pmatrix}$
$\begin{cases}x+3z=-x\\-x+4y+z=-y\\2x+2z=-z\end{cases}\iff\begin{cases}2x+3z=0\\-x+5y+z=0\\2x+3z=0\end{cases}$ donc $-1$ n'est pas valeur propre
on cherche la dimension du noyau, donc on cherche le rang, donc on échelonne pour obtenir le nombre de pivots non nuls
rg $=2$ donc $\dim E_{-1}(A)=1$
$\iff\begin{cases}x=-\frac32z\\y=\frac15\left(-\frac32z-z\right)=-\frac12z\end{cases}$ avec $z=2$ on a : $E_{-1}(A)=\mathrm{Vect}\begin{pmatrix}-3\\-1\\2\end{pmatrix}$
on a $3C_1+C_2=2C_3$

## L2 p. 2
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

## L2 p. 4
## B – Polynôme caractéristique d'un endomorphisme
On suppose désormais $E$ de dimension finie. Les notions de rang et déterminant pourront donc être employées.
$$\begin{aligned}\lambda\text{ valeur propre de }u&\iff\exists x\neq0_E,\ u(x)=\lambda x\\&\iff\mathrm{Ker}(u-\lambda\mathrm{id}_E)\neq\{0_E\}\\&\iff u-\lambda\mathrm{id}_E\text{ non injective}\\&\iff u-\lambda\mathrm{id}_E\text{ non bijective (dimension finie)}\\&\iff\det(u-\lambda\mathrm{id}_E)=0\iff\det(\lambda\mathrm{id}_E-u)=0\end{aligned}$$

La détermination de l'ensemble des valeurs propres d'un endomorphisme en dimension finie peut donc « en théorie » se ramener à un simple calcul de déterminant et à une recherche de racines d'un certain polynôme.

Commençons par définir le polynôme caractéristique d'une matrice. La définition donnée nous oblige à travailler avec des matrices à coefficients dans le corps des fractions $\mathbb K(X)$. La théorie du déterminant exposée sur le corps $\mathbb K$ reste valable dans $\mathbb K(X)$.

**Théorème / Définition 6.8 : Polynôme caractéristique d'une matrice**
Soit $M\in\mathcal M_n(\mathbb K)$. On appelle polynôme caractéristique de $M$ et on note généralement $\chi_M$ le polynôme $\chi_M=\det(XI_n-M)$.

**Démonstration**
$$\chi_M=\det(XI_n-M)=\begin{vmatrix}X-m_{1,1}&-m_{1,2}&\cdots&-m_{1,n}\\-m_{2,1}&X-m_{2,2}&\ddots&\vdots\\\vdots&\ddots&\ddots&-m_{n-1,n}\\-m_{n,1}&\cdots&m_{n,n-1}&X-m_{n,n}\end{vmatrix}=\sum_{\sigma\in\mathfrak S_n}\varepsilon(\sigma)\prod_{i=1}^n(X\delta_{\sigma(i),i}-m_{\sigma(i),i})\in\mathbb K[X].\quad\blacksquare$$

Le polynôme caractéristique est un invariant de similitude.

**Proposition 6.9**
Soient $A,B\in\mathcal M_n(\mathbb K)$. Si $A$ et $B$ sont semblables, alors $\chi_A=\chi_B$.

**Démonstration**
Soient $A,B\in\mathcal M_n(\mathbb K)$ et $P\in\mathrm{GL}_n(\mathbb K)$ telles que $B=P^{-1}AP$. Alors,
$$\chi_B=\det(XI_n-B)=\det(XI_n-P^{-1}AP)=\det(P^{-1})\det(XI_n-A)\det(P)=\chi_A$$

**Définition 6.10 : Polynôme caractéristique d'un endomorphisme**
Soit $u\in\mathcal L(E)$, où $E$ est un $\mathbb K$-espace vectoriel de dimension finie. On appelle polynôme caractéristique de $u$ et on note généralement $\chi_u$ le polynôme caractéristique de toute matrice représentative.

**Théorème 6.11**
Soit $u\in\mathcal L(E)$. $\lambda$ est valeur propre de $u$ si et seulement si $\lambda$ est racine de $\chi_u$.

**Exemple**
Soit $u$ définie sur $\mathbb R^3$ par $u(x,y,z)=(2y-z,\,3x-2y,\,-2x+2y+z)$. Déterminons ses éléments propres.
En notant $M$ la matrice de $u$ dans la base canonique, il vient $M=\begin{bmatrix}0&2&-1\\3&-2&0\\-2&2&1\end{bmatrix}$.
Après quelques calculs, $\mathrm{Sp}(M)=\{1,2,-4\}$ puis $E_1=\mathrm{Vect}((1,1,1))$, $E_2=\mathrm{Vect}((4,3,-2))$ et $E_{-4}=\mathrm{Vect}((2,-3,2))$. Notons que l'on obtient par concaténation une base de $\mathbb R^3$. Quelle est la matrice de $u$ dans cette base ?

Remarquons que $0\in\mathrm{Sp}(M)$ si et seulement si $\det(M)=0$, c'est-à-dire si et seulement si $M$ n'est pas inversible.
Notons aussi que par invariance du déterminant par transposition, pour tout $M\in\mathcal M_n(\mathbb K)$, $\mathrm{Sp}(M)=\mathrm{Sp}(M^\top)$.

## L2 p. 5
**Exercice 2**
Soient $M\in\mathcal M_n(\mathbb C)$ et $\alpha\in\mathbb C$ tels que pour tout $j\in[\![1,n]\!]$, $\sum_{i=1}^n m_{i,j}=\alpha$. Montrer que $\alpha\in\mathrm{Sp}(M)$.

**Théorème 6.12 : Propriétés du polynôme caractéristique**
Soit $M\in\mathcal M_n(\mathbb K)$. Le polynôme $\chi_M=\det(XI_n-M)$ est de degré $n$ et unitaire. De plus,
$$\chi_M=X^n-\mathrm{Tr}(M)X^{n-1}+\cdots+(-1)^n\det(M)$$

**Démonstration**
Rappelons que,
$$\chi_u=\det(XI_n-M)=\sum_{\sigma\in\mathfrak S_n}\varepsilon(\sigma)\prod_{i=1}^n(X\delta_{\sigma(i),i}-m_{\sigma(i),i})$$
où l'on a noté $\delta_{i,j}$ le symbole de Kronecker.
- Comme annoncé, $\chi_u$ est bien un polynôme, de degré au plus $n$.
- Mais à y regarder de plus près, le seul terme de degré $n$ apparaît dans la somme lorsque pour tout $i$ compris entre $1$ et $n$, $\sigma(i)=i$, c'est-à-dire lorsque $\sigma=\mathrm{id}$. Comme $\varepsilon(\mathrm{id})=1$, le terme correspondant dans la somme est $\prod_{i=1}^n(X-m_{i,i})$. $\chi_u$ est donc de degré $n$ et unitaire.
- Aucun terme de la forme $\prod_{i=1}^n(X\delta_{\sigma(i),i}-m_{\sigma(i),i})$ ne peut être de degré $n-1$. Il faudrait pour cela que la permutation $\sigma$ fixe exactement $n-1$ valeurs, sans fixer la dernière. La seule contribution de degré $n-1$ provient donc du développement du terme $\prod_{i=1}^n(X-m_{i,i})=X^n-(m_{1,1}+m_{2,2}+\cdots+m_{n,n})X^{n-1}+\cdots$. On retrouve bien l'opposé de la trace de $M$.
- Le terme constant s'obtient en calculant $\chi_u(0)=\sum_{\sigma\in\mathfrak S_n}\varepsilon(\sigma)\prod_{i=1}^n(-m_{\sigma(i),i})=(-1)^n\det(M)$. $\blacksquare$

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
$\chi_u=(X-1)(X-2)^2$ alors $1$ est valeur propre simple de $u$ et $2$ valeur propre double.

## L2 p. 6
**Proposition 6.15**
Si $M\in\mathcal M_n(\mathbb R)$, deux valeurs propres complexes conjuguées de $M$ ont même ordre de multiplicité.

**Proposition 6.16**
Soient $u\in\mathcal L(E)$ et $F$ un sous-espace vectoriel de $E$ stable par $u$.
Alors, le polynôme caractéristique de l'endomorphisme induit $\chi_{u_{|F}}$ divise $\chi_u$.

**Démonstration**
Considérons une base $\mathcal B$ de $F$ que l'on complète en une base $\mathcal B'$ de $E$. En posant $n=\dim(E)$ et $p=\dim(F)$,
$$\mathrm{Mat}_{\mathcal B'}(u)=\begin{bmatrix}\mathrm{Mat}_{\mathcal B}(u_{|F})&B\\0&C\end{bmatrix}\quad\text{et donc,}\quad\chi_M=\begin{vmatrix}XI_p-\mathrm{Mat}_{\mathcal B}(u_{|F})&-B\\0&XI_{n-p}-C\end{vmatrix}$$
C'est un déterminant triangulaire par blocs. Ainsi, $\chi_u=\chi_{u_{|F}}\times\det(XI_{n-p}-C)$, donc $\chi_{u_{|F}}\mid\chi_u$. $\blacksquare$

**Théorème 6.17**
Soit $\lambda$ une valeur propre de $u$ d'ordre de multiplicité $m(\lambda)$. Alors, $1\leqslant\dim(\mathrm{Ker}(u-\lambda\mathrm{id}_E))=\dim E_\lambda\leqslant m(\lambda)$.

**Démonstration**
Soit $\lambda$ une valeur propre de $u$. Posons $p=\dim(E_\lambda)$.
- Il existe $x\neq0_E$ tel que $u(x)=\lambda x$. Comme $E_\lambda\neq\{0_E\}$, $p\geqslant1$.
- De plus, $E_\lambda(u)$ est stable par $u$. L'endomorphisme induit par $u$ a pour matrice $\lambda I_p$, dans n'importe quelle base. Son polynôme caractéristique est $(X-\lambda)^p$. En vertu du lemme précédent, $(X-\lambda)^p$ divise $\chi_u$, ce qui nous assure que $p\leqslant m(\lambda)$. $\blacksquare$

**Corollaire 6.18**
Si $\lambda$ est racine simple, alors $\mathrm{Ker}(u-\lambda\mathrm{id}_E)$ est de dimension $1$.

**Exemple**
Si $M=\begin{bmatrix}0&2&-1\\3&-2&0\\-2&2&1\end{bmatrix}$, $\mathrm{Sp}(M)=\{1,2,-4\}$. Les sous-espaces propres de $M$ sont donc des droites vectorielles.

**Exercice 3**
Soit $A\in\mathcal M_n(\mathbb K)$.
(i) Comparer les polynômes caractéristiques de $A$ et $2A$. Que dire si $A$ et $2A$ sont semblables ?
(ii) On suppose que $A\in\mathrm{GL}_n(\mathbb K)$. Comparer les polynômes caractéristiques de $A$ et $A^{-1}$, de $A$ et $\mathrm{Com}(A)$.

## II | Diagonalisation d'un endomorphisme
Par la suite, $u$ désignera toujours un endomorphisme du $\mathbb K$-espace vectoriel $E$ de dimension finie $n$.

**Définition 6.19 : Diagonalisabilité d'un endomorphisme**
L'endomorphisme $u$ est dit diagonalisable s'il existe une base de $E$ dans laquelle sa matrice est diagonale.

Dans une telle base, la matrice de $u$ est de la forme $\begin{bmatrix}\lambda_1&&\\&\ddots&\\&&\lambda_n\end{bmatrix}$ avec $\lambda_i$ valeur propre de $u$.
Diagonaliser un endomorphisme, c'est déterminer une base de $E$ constituée de vecteurs propres de $u$.
Quelques remarques :
- Les $\lambda_i$ apparaissent dans la matrice précédente autant de fois que leur ordre de multiplicité.
- La matrice de $u$ dans une base quelconque est alors semblable à une matrice diagonale.

## L2 p. 7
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
$$\begin{aligned}E=\bigoplus_{i=1}^pF_i&\overset{\text{déf.}}{\iff}\forall x\in E\quad\exists!(x_1,\dots,x_p)\in F_1\times\cdots\times F_p\quad x=x_1+\cdots+x_p\\&\overset{\text{prop}}{\iff}\text{la concaténation de bases de }F_1,\dots,F_p\text{ est une base de }E\\&\overset{\text{prop}}{\iff}\sum_{i=1}^pF_i\text{ est directe et }\dim(E)=\sum_{i=1}^p\dim(F_i)\end{aligned}$$

**Théorème 6.21 : Condition nécessaire et suffisante de diagonalisabilité (1)**
L'endomorphisme $u$ est diagonalisable si et seulement si $E=\bigoplus_{\lambda\in\mathrm{Sp}(u)}E_\lambda$.

**Démonstration**
Raisonnons par double implication :
- [$\Longleftarrow$] Soit $(e_1,\dots,e_n)$ une base de $E$ obtenue par concaténation de bases des sous-espaces $E_\lambda$. Par définition, $u(e_i)=\lambda_ie_i$ donc la matrice représentative de $u$ dans cette base est diagonale.
- [$\Longrightarrow$] Réciproquement, si $(e_1,\dots,e_n)$ est une base de vecteurs propres de $u$, tout vecteur de $E$ s'écrit bien comme combinaison linéaire d'éléments des sous-espaces propres $E_{\lambda_i}$. Par ailleurs, cette décomposition est unique puisque ces sous-espaces sont en somme directe (cf. section I). $\blacksquare$

**Corollaire 6.22**
L'endomorphisme $u$ est diagonalisable si et seulement si $\dim(E)=\sum_{\lambda\in\mathrm{Sp}(u)}\dim(E_\lambda)$.

**Théorème 6.23 : Condition nécessaire et suffisante de diagonalisabilité (2)**
L'endomorphisme $u$ est diagonalisable ssi $\chi_u$ est scindé **et** pour tout $\lambda\in\mathrm{Sp}(u)$, $\dim E_\lambda=m(\lambda)$.

## L2 p. 8
**Démonstration**
Raisonnons là encore par double implication.
[$\Longrightarrow$] Notons $\alpha_i$ la dimension de $E_{\lambda_i}$. La matrice de $u$ dans une base de diagonalisation est de la forme :
$$M=\begin{bmatrix}\lambda_1I_{\alpha_1}&&\\&\ddots&\\&&\lambda_pI_{\alpha_p}\end{bmatrix}$$
Ainsi, $\chi_u=\chi_M=(X-\lambda_1)^{\alpha_1}\times\cdots\times(X-\lambda_p)^{\alpha_p}$. Le polynôme caractéristique de $u$ est donc scindé et l'ordre de multiplicité de $\lambda_i$ vaut $\dim(E_{\lambda_i})$ et ceci, quel que soit $i\in[\![1,p]\!]$.
[$\Longleftarrow$] Supposons que $\chi_u$ est scindé et que $m(\lambda)=\dim(E_\lambda)$ pour toute valeur propre $\lambda$. On a alors :
$$\dim(E)=\deg(\chi_u)\underset{\text{scindé}}{=}\sum_{\lambda\in\mathrm{Sp}(u)}m(\lambda)=\sum_{\lambda\in\mathrm{Sp}(u)}\dim(E_\lambda)\qquad\blacksquare$$

**Corollaire 6.24**
Si $\chi_u$ n'est pas scindé, $u$ n'est pas diagonalisable.

**Théorème 6.25 : Condition suffisante de diagonalisabilité**
Si $\chi_u$ est scindé et n'admet que des racines simples, alors $u$ est diagonalisable.

**Démonstration**
En effet, si $\lambda$ est valeur propre simple de $u$ alors $\dim E_\lambda=1=m(\lambda)$. $\blacksquare$

Pour les 5/2, rappelons comme résultat supplémentaire que toute matrice symétrique réelle est diagonalisable au moyen d'une matrice de passage orthogonale.

**Plan de diagonalisation** — (hors cas particulier)
❶ Étude de la diagonalisabilité de $u$.
- On détermine $\chi_u$.
- Si $\chi_u$ n'est pas scindé, $u$ n'est pas diagonalisable. Dans $\mathbb C$, $\chi_u$ est toujours scindé.
- Si $\chi_u$ est scindé, on compare $\dim E_\lambda$ et $m(\lambda)$. À ce stade, il n'est pas utile de déterminer une base de $E_\lambda$. On remarquera que $\dim E_\lambda=n-\mathrm{rg}(M-\lambda I_n)$. (théorème du rang)

❷ Diagonalisation de $u$ lorsque c'est possible.
On détermine une base de $E_\lambda$ pour chaque valeur propre en résolvant l'équation $MX=\lambda X$ et on concatène les bases obtenues.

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

## L2 p. 10
**Proposition 6.28**
La trace d'un endomorphisme est la somme de ses valeurs propres (complexes) comptées avec leur multiplicité, et le déterminant leur produit.

On rappelle que pour toute matrice $M\in\mathcal M_n(\mathbb K)$ :
$$\chi_M=X^n-\mathrm{Tr}(M)X^{n-1}+\cdots+(-1)^n\det(M)$$
Il suffit de développer le polynôme caractéristique et d'identifier :
$$\chi_M=(X-\lambda_1)\times\cdots\times(X-\lambda_n)=X^n-\underbrace{(\lambda_1+\cdots+\lambda_n)}_{=\mathrm{Tr}(M)}X^{n-1}+\cdots+(-1)^n\underbrace{\lambda_1\times\cdots\times\lambda_n}_{=\det(M)}$$

La trigonalisabilité de $M\in\mathcal M_n(\mathbb C)$ nous assure également que pour tout $k\in\mathbb N$, $\mathrm{Tr}(M^k)=\sum_{i=1}^n\lambda_i^k=\sum_{\lambda\in\mathrm{Sp}_{\mathbb C}(M)}m(\lambda)\lambda^k$.

### 2 – Trigonalisation effective dans le cas où $n=2$

On suppose $\chi_u$ scindé avec $u\in\mathcal L(E)$ et $\dim E=2$. On écrit alors $\chi_u=(X-\lambda_1)(X-\lambda_2)$.

❶ Si $\lambda_1\neq\lambda_2$, comme $\chi_u$ est scindé à racines simples, $u$ est diagonalisable. Dans une certaine base,
$$\mathrm{Mat}(u)=\begin{bmatrix}\lambda_1&0\\0&\lambda_2\end{bmatrix}$$
❷ Si $\lambda_1=\lambda_2=\lambda$, $u$ est-elle diagonalisable ? Si c'est le cas,
$$M=PDP^{-1}=P\begin{bmatrix}\lambda&0\\0&\lambda\end{bmatrix}P^{-1}=\lambda I_2$$
Et $u$ vaut alors $\lambda\mathrm{id}_E$.
Sinon, $\dim E_\lambda=1$. Soit $e_1\in E_\lambda$, $e_1\neq0_E$ et on complète la famille libre $(e_1)$ en une base $(e_1,e_2)$ de $E$. Dans cette base,
$$\mathrm{Mat}(u)=\begin{bmatrix}\lambda&\times\\0&\lambda\end{bmatrix}$$
On peut toujours choisir $e_2$ de sorte que $\mathrm{Mat}(u)=\begin{bmatrix}\lambda&1\\0&\lambda\end{bmatrix}$.

### 3 – Trigonalisation effective dans le cas où $n=3$

On suppose $\chi_u$ scindé avec $u\in\mathcal L(E)$ et $\dim E=3$. On écrit $\chi_u$ sous la forme $\chi_u=(X-\lambda_1)(X-\lambda_2)(X-\lambda_3)$.

❶ Si les $\lambda_i$ sont distincts, $\chi_u$ étant scindé à racines simples, $u$ est diagonalisable. Dans une certaine base,
$$\mathrm{Mat}(u)=\begin{bmatrix}\lambda_1&0&0\\0&\lambda_2&0\\0&0&\lambda_3\end{bmatrix}$$
❷ Si $\lambda_1$ est racine simple et si $\lambda_2=\lambda_3$, deux possibilités :
- soit $\dim E_{\lambda_2}=2$ et $u$ est diagonalisable.
- soit $\dim E_{\lambda_2}=1$ et alors, $u$ n'est pas diagonalisable. On choisit alors $e_1\in E_{\lambda_1}$ et $e_2\in E_{\lambda_2}$ non nuls que l'on complète en une base $(e_1,e_2,e_3)$ de $E$. Dans cette base,
$$\mathrm{Mat}(u)=\begin{bmatrix}\lambda_1&0&\times\\0&\lambda_2&\times\\0&0&\lambda_2\end{bmatrix}$$

## L2 p. 14
#### 2 – Suites récurrentes linéaires d'ordre $p$
On généralise aisément ce théorème à des suites récurrentes linéaires d'ordre supérieur.

**Théorème 6.33**
Soient $p\in\mathbb N^*$ et $(a_0,\dots,a_{p-1})\in\mathbb K^p$. L'ensemble des suites vérifiant une relation de récurrence de la forme :
$$\forall n\in\mathbb N,\quad u_{n+p}=a_{p-1}u_{n+p-1}+a_{p-2}u_{n+p-2}+\cdots+a_0u_n\quad(*)$$
forme un espace vectoriel de dimension $p$.

**Démonstration**
Notons $E_p$ l'ensemble des suites de $\mathbb K^{\mathbb N}$ qui vérifient la relation $(*)$.
- Montrons tout d'abord que $E_p$ est un espace vectoriel.
  - La suite nulle vérifie bien la relation de récurrence $(*)$.
  - Soient $(u_n)_{n\in\mathbb N}$ et $(v_n)_{n\in\mathbb N}$ deux suites de $E_p$ et $\lambda\in\mathbb K$. On pose alors $w_n=\lambda u_n+v_n$ pour tout $n\in\mathbb N$. Montrons que $(w_n)_{n\in\mathbb N}\in E_p$. On a pour tout $n\in\mathbb N$,
$$u_{n+p}=a_{p-1}u_{n+p-1}+a_{p-2}u_{n+p-2}+\cdots+a_0u_n\;;\quad v_{n+p}=a_{p-1}v_{n+p-1}+a_{p-2}v_{n+p-2}+\cdots+a_0v_n$$
Donc pour tout $n\in\mathbb N$,
$$\begin{aligned}w_{n+p}=\lambda u_{n+p}+v_{n+p}&=a_{p-1}(\lambda u_{n+p-1}+v_{n+p-1})+\cdots+a_0(\lambda u_n+v_n)\\&=a_{p-1}w_{n+p-1}+a_{p-2}w_{n+p-2}+\cdots+a_0w_n\end{aligned}$$
- Montrons maintenant que $E_p$ est de dimension $p$ en établissant un isomorphisme entre $E_p$ et $\mathbb K^p$. Considérons l'application $\varphi:E_p\to\mathbb K^p$ définie par $\varphi((u_n)_{n\in\mathbb N})=(u_0,\dots,u_{p-1})$. C'est tout simplement l'application qui à une suite de $E_p$ lui associe ses $p$ premières valeurs. Cette application est bien linéaire et toute suite de $E_p$ est entièrement définie par la donnée de $p$ conditions initiales. Bref, $\varphi$ est un isomorphisme d'espaces vectoriels, ce qui montre que $E_p$ est de dimension $p$. $\blacksquare$

Pour $p=2$, on retrouve le résultat du paragraphe précédent.
Essayons d'obtenir une base de $E_p$. L'idée consiste là encore à transformer notre relation de récurrence scalaire d'ordre $p$ en une récurrence vectorielle d'ordre 1. Posons pour cela :
$$X_n=\begin{bmatrix}u_{n+p-1}\\u_{n+p-2}\\\vdots\\u_n\end{bmatrix}\in\mathbb K^p\;;\quad A=\begin{bmatrix}a_{p-1}&a_{p-2}&\dots&\dots&a_0\\1&0&\dots&\dots&0\\0&1&0&\dots&0\\\vdots&\ddots&\ddots&\ddots&\vdots\\0&\dots&0&1&0\end{bmatrix}\in\mathcal M_p(\mathbb K)$$
Comme $X_{n+1}=AX_n$ pour tout entier $n$, on trouve $X_n=A^nX_0$. Ceci nous invite à réduire $A$ pour calculer $A^n$. On remarquera que le polynôme caractéristique de $A$ n'est rien d'autre que $X^p-a_{p-1}X^{p-1}-\cdots-a_1X-a_0$.
Supposons maintenant que $A$ admet $p$ valeurs propres simples. $A$ est alors diagonalisable. Il existe donc $\lambda_1,\dots,\lambda_n\in\mathbb K$ et $P\in\mathrm{GL}_p(\mathbb K)$ tels que :
$$\begin{bmatrix}u_{n+p-1}\\u_{n+p-2}\\\vdots\\u_n\end{bmatrix}=P\cdot\begin{bmatrix}\lambda_1^n&&\\&\ddots&\\&&\lambda_p^n\end{bmatrix}\cdot P^{-1}\cdot\begin{bmatrix}u_{p-1}\\u_{p-2}\\\vdots\\u_0\end{bmatrix}$$
$u_n$ est donc une combinaison linéaire des $\lambda_i^n$ et l'ensemble des suites vérifiant la relation $(*)$ est :
$$\mathrm{Vect}(n\mapsto\lambda_1^n,\dots,n\mapsto\lambda_p^n)$$
Comme la famille est génératrice et qu'elle comporte $p=\dim(E_p)$ vecteurs, c'est bien une base de $E_p$.

## L3 p. 2
Définition 2. (sous-espace propre) Soit $\lambda$ une valeur propre de $f$.
On appelle sous-espace propre de $f$ associé à la valeur propre $\lambda$, le s.e.v. de $E$ défini par
$$E_\lambda(f) = Ker(\lambda id_E - f) = \{u \in E \mid f(u) = \lambda u\}.$$

Remarque : $\lambda$ est valeur propre de $f$ ssi $\mathrm{Ker}(\lambda \mathrm{id}_E - f) \neq \{0_E\}$ ssi $\lambda \mathrm{id}_E - f$ n’est pas injectif.

Cas particuliers : $E_0(f) = \mathrm{Ker}(f)$, $E_{-1}(f) = \mathrm{Ker}(\mathrm{id}_E + f)$, $E_1(f) = \mathrm{Ker}(\mathrm{id}_E - f)$.

Exercice 2. Déterminer les valeurs propres et sous-espaces propres de $f : P \in \mathbb{K}[X] \longmapsto XP'$.

Théorème 2. (somme de sous-espaces propres) Une somme finie de sous-espaces propres de $f$ associés à des valeurs propres deux à deux **distinctes** est directe.

Corollaire 1. (famille de vecteurs propres) Toute famille de vecteurs propres de $f$ associés à des valeurs propres deux à deux **distinctes** est libre.

Exercice 3. Soit $f_i : x \longmapsto e^{\lambda_i x}$, avec $\lambda_1 < \lambda_2 < \cdots < \lambda_n$.
En considérant l’application $D : f \in \mathscr{C}^\infty(\mathbb{R}) \longmapsto f'$, montrer que $(f_1, \ldots, f_n)$ est libre.

**Pour tout ce qui suit, $E$ est un $\mathbb{K}$-espace vectoriel de dimension finie $n = \dim(E) \geq 1$.**

1.2 Recherche des éléments propres en dimension finie

Théorème 3. (et définition - polynôme caractéristique)
La fonction $x \longmapsto \det(x id_E - f)$ est polynomiale, unitaire, de degré $n = \dim(E)$.
On appelle polynôme caractéristique de $f$ le polynôme $\chi_f(X) = \det(X id_E - f)$.

Cas particulier : Si $\dim(E) = 2$ alors $\chi_f(X) = X^2 - \mathrm{tr}(f)X + \det(f)$.

Lycée Jean Perrin — Page 2/8 — Marseille

## L3 p. 3
Théorème 4. (et définition - racines du polynôme caractéristique)
On appelle spectre de $f$ l’ensemble des valeurs propres de $f$ dans $\mathbb{K}$, noté $Sp(f)$.
Les valeurs propres de $f$ sont les racines du polynôme caractéristique de $f$ :
$$\lambda \in Sp(f) \iff \chi_f(\lambda) = \det(\lambda id_E - f) = 0.$$
On appelle multiplicité d’une valeur propre $\lambda$ de $f$, sa multiplicité comme racine de $\chi_f(X)$.

Remarque : $\lambda \in \mathrm{Sp}(f)$ est de multiplicité $m_\lambda$ ssi $\chi_f(X) = (X - \lambda)^{m_\lambda} Q(X)$, $Q \in \mathbb{K}[X]$ et $Q(\lambda) \neq 0$.
Si $\mathbb{K} = \mathbb{C}$, $f$ possède exactement $n = \dim(E)$ valeurs propres (complexes) comptées avec multiplicité :
$$\chi_f(X) = \prod_{\lambda \in \mathrm{Sp}(f)} (X - \lambda)^{m_\lambda} \text{ est scindé et } \sum_{\lambda \in \mathrm{Sp}(f)} m_\lambda = \deg(\chi_f(X)) = n.$$
Si $\mathbb{K} = \mathbb{R}$, $f$ possède $m \leq n = \dim(E)$ valeurs propres (réelles) comptées avec multiplicité.

Propriété 1. (de la multiplicité d’une valeur propre)
Si $\lambda \in Sp(f)$ est de multiplicité $m_\lambda$ alors on a : $1 \leq \dim(E_\lambda(f)) \leq m_\lambda$.
En particulier, si $\lambda$ est une valeur propre **simple** de $f$ alors on a : $\dim(E_\lambda(f)) = 1$.

Définition 3. (éléments propres d’une matrice carrée) Soit $A \in \mathscr{M}_n(\mathbb{K})$.
1. $\lambda \in \mathbb{K}$ est une valeur propre de $A$ ssi il existe $X \in \mathbb{K}^n$ **non nul** tel que $AX = \lambda X$.
   Dans ce cas, on dit que $X$ est un vecteur propre de $A$ associé à la valeur propre $\lambda$.
2. Le spectre de $A$ est l’ensemble des valeurs propres de $A$ dans $\mathbb{K}$, noté $Sp(A)$.
   Le sous-espace propre de $A$ associé à $\lambda \in Sp(A)$ est le s.e.v. $E_\lambda(A) = Ker(\lambda I_n - A)$.
3. Le polynôme caractéristique de $A$ est le polynôme $\chi_A(X) = \det(X I_n - A) \in \mathbb{K}[X]$.
   La multiplicité de $\lambda \in Sp(A)$ est sa multiplicité comme racine de $\chi_A(X)$.

Remarque : Les éléments propres et le polynôme caractéristique de $A$ sont ceux de l’endomorphisme $f$ de $\mathbb{K}^n$ canoniquement associé à $A$. Ils vérifient les résultats précédents et, si $\lambda \in \mathrm{Sp}(A)$, par le théorème du rang, on a (encadré) :
$$\dim(E_\lambda(A)) = n - \mathrm{rg}(\lambda I_n - A).$$

Lycée Jean Perrin — Page 3/8 — Marseille

## L3 p. 4
Exercice 4. Soit $f$ l’endomorphisme de $\mathbb{R}^3$ défini par $f(x, y, z) = (2y - z, 3x - 2y, -2x + 2y + z)$.
1. Déterminer ses éléments propres (valeurs propres, sous-espaces propres).
2. En déduire une base $\mathscr{B}$ de $\mathbb{R}^3$ formée de vecteurs propres de $f$. Donner $D = Mat_{\mathscr{B}}(f)$.
3. Expliciter $u_n, v_n, w_n$ vérifiant $(u_0, v_0, w_0) = (1, 0, 0)$ et $(u_{n+1}, v_{n+1}, w_{n+1}) = f(u_n, v_n, w_n)$.

Application : (quelques cas particuliers, à savoir)
1. $0 \in \mathrm{Sp}(A) \iff \det(A) = 0 \iff \dim(\mathrm{Ker}(A)) \geq 1 \iff \mathrm{rg}(A) \leq n - 1$.
2. Si la somme des coefficients de chaque ligne est égale à $\lambda$ alors $\lambda \in \mathrm{Sp}(A)$ et $\begin{pmatrix} 1 \\ \vdots \\ 1 \end{pmatrix} \in E_\lambda(A)$.
3. Si $A = (a_{i,j})_{1 \leq i,j \leq n}$ est triangulaire alors $\chi_A(X) = \prod_{i=1}^{n} (X - a_{i,i})$ et $\mathrm{Sp}(A) = \{a_{1,1}, \ldots, a_{n,n}\}$.

Propriété 2. (cas des matrices semblables) Si $A$ et $B$ sont des matrices semblables alors elles ont le même polynôme caractéristique et donc les mêmes valeurs propres avec mêmes multiplicités.

Exercice 5. Montrer que $A = \begin{pmatrix} 3 & -1 & 1 \\ 2 & 0 & 1 \\ 1 & -1 & 2 \end{pmatrix}$ et $B = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}$ sont semblables.

[FIGURE p.4 : pictogramme d’avertissement (triangle avec « ! »)]
**Deux matrices ayant le même polynôme caractéristique ne sont pas nécessairement semblables.**

2 Réduction d’un endomorphisme
2.1 Diagonalisation d’un endomorphisme

Définition 4. (endomorphisme diagonalisable)
On dit que $f$ est diagonalisable ssi il existe une base $\mathscr{B}$ de $E$ telle que $Mat_{\mathscr{B}}(f)$ est diagonale.
Autrement dit, $f$ est diagonalisable ssi il existe une base $\mathscr{B}$ de $E$ de vecteurs propres de $f$.

Remarque : Si $\mathrm{Mat}_{\mathscr{B}}(f) = \mathrm{diag}(\lambda_1, \cdots, \lambda_n)$, alors les $\lambda_i$ sont les valeurs propres de $f$ comptées avec multiplicité et $\mathscr{B}$ est une base de $E$ de vecteurs propres de $f$ associés à $\lambda_1, \cdots, \lambda_n$ respectivement.

Lycée Jean Perrin — Page 4/8 — Marseille

## L4 p. 1
# Valeurs propres, vecteurs propres

Dans ce chapitre, nous allons définir et étudier les valeurs propres et les vecteurs propres d’une matrice. Ce chapitre peut être vu comme un cours minimal pour comprendre la diagonalisation ou comme une introduction à la théorie de la réduction des endomorphismes.

**Notations.**
$\mathbb{K}$ est un corps. Dans les exemples de ce chapitre, $\mathbb{K}$ sera $\mathbb{R}$ ou $\mathbb{C}$. Les matrices seront des éléments de $M_n(\mathbb{K})$, c’est-à-dire des matrices carrées, de taille $n\times n$, à coefficients dans $\mathbb{K}$.

## 1. Valeurs propres et vecteurs propres

### 1.1. Motivation
Voici deux transformations simples définies par une matrice :

1. $$h : \begin{pmatrix}x\\y\end{pmatrix} \mapsto \begin{pmatrix}2&0\\0&2\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix} = \begin{pmatrix}2x\\2y\end{pmatrix}$$
L’application $h$ est une homothétie de $\mathbb{R}^2$ (centrée à l’origine). Si $D$ est une droite passant par l’origine, alors elle est globalement invariante par cette transformation, c’est-à-dire si $P\in D$ alors $h(P)\in D$ (mais on n’a pas $h(P)=P$). On retient ici que n’importe quel vecteur $\binom{x}{y}$ est envoyé sur son double $2\binom{x}{y}$.

2. $$k : \begin{pmatrix}x\\y\end{pmatrix} \mapsto \begin{pmatrix}2&0\\0&3\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix} = \begin{pmatrix}2x\\3y\end{pmatrix}$$
L’application $k$ n’est plus une homothétie. Cependant l’axe $(Ox)$ est globalement invariant par $k$ ; de même, l’axe $(Oy)$ est globalement invariant. On retient qu’un vecteur du type $\binom{x}{0}$ est envoyé sur son double $2\binom{x}{0}$, alors qu’un vecteur du type $\binom{0}{y}$ est envoyé sur son triple $3\binom{0}{y}$.

Pour une matrice quelconque, il s’agit de voir comment on se ramène à ces situations géométriques simples. C’est ce qui nous amène à la notion de vecteurs propres et valeurs propres.

### 1.2. Définitions

**Définition 1.**
Soit $A\in M_n(\mathbb{K})$.
- $\lambda$ est dite **valeur propre** de la matrice $A$ s’il existe un vecteur non nul $X\in\mathbb{K}^n$ tel que $$\boxed{AX=\lambda X.}$$
- Le vecteur $X$ est alors appelé **vecteur propre** de $A$ associé à la valeur propre $\lambda$.

## L4 p. 2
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
  Il s’agit donc de trouver un vecteur $X_3=\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}$ tel que $AX_3=7X_3$.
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

## L4 p. 3
**Exemple 3.**
Soit
$$A_\theta=\begin{pmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{pmatrix}$$
la matrice de la rotation de l’espace d’angle $\theta$ et d’axe $(Oz)$. Soit $X_3=\begin{pmatrix}0\\0\\1\end{pmatrix}$. Alors $A_\theta X_3=X_3$. Donc $X_3$ est un vecteur propre de $A_\theta$ et la valeur propre associée est $1$.

**Exemple 4.**
Soit
$$A=\begin{pmatrix}0&1\\-1&-1\end{pmatrix}.$$
Le complexe $j=-\frac12+\mathrm{i}\frac{\sqrt3}{2}=e^{\mathrm{i}\frac{2\pi}{3}}$ est une valeur propre de $A$. En effet :
$$A\begin{pmatrix}1\\j\end{pmatrix}=j\begin{pmatrix}1\\j\end{pmatrix}$$

### 1.4. Cas d’une matrice diagonale
Le cas idéal est celui d’une matrice diagonale. Il est en effet très facile de lui trouver des valeurs propres et des vecteurs propres. C’est le but de la « diagonalisation » de se ramener à ce cas !

**Exemple 5** (Cas d’une matrice diagonale).
Soit $A$ la matrice diagonale
$$A=\begin{pmatrix}\lambda_1&0&\cdots&\cdots&0\\0&\lambda_2&0&\cdots&0\\\vdots&\ddots&\ddots&\ddots&\vdots\\0&\cdots&0&\lambda_{n-1}&0\\0&\cdots&\cdots&0&\lambda_n\end{pmatrix}.$$
Alors les scalaires $\lambda_1,\dots,\lambda_n$ sont des valeurs propres de $A$, admettant respectivement comme vecteurs propres associés :
$$X_1=\begin{pmatrix}1\\0\\\vdots\\0\end{pmatrix}\qquad\cdots\qquad X_n=\begin{pmatrix}0\\\vdots\\0\\1\end{pmatrix}.$$
La preuve est immédiate. Le vecteur $X_i=\begin{pmatrix}\vdots\\0\\1\\0\\\vdots\end{pmatrix}$ (où toutes les coordonnées sont nulles, sauf $1$ en position $i$) vérifie en effet
$$AX_i=\begin{pmatrix}\lambda_1&0&\cdots&\cdots&0\\0&\lambda_2&0&\cdots&0\\\vdots&\ddots&\ddots&\ddots&\vdots\\0&\cdots&0&\lambda_{n-1}&0\\0&\cdots&\dots&0&\lambda_n\end{pmatrix}\begin{pmatrix}\vdots\\0\\1\\0\\\vdots\end{pmatrix}=\begin{pmatrix}\vdots\\0\\\lambda_i\\0\\\vdots\end{pmatrix}=\lambda_iX_i.$$
Conclusion : les éléments diagonaux sont des valeurs propres de $A$ ! On verra plus loin dans ce chapitre qu’il n’y a pas d’autres valeurs propres.

## L4 p. 5
cours ?

## 2. Polynôme caractéristique
Comment trouver les valeurs propres d’une matrice parmi tous les éléments de $\mathbb{K}$ ?

### 2.1. Caractérisation des valeurs propres
Voici le résultat fondamental pour déterminer les valeurs propres.

**Proposition 1.**
Soient $A\in M_n(\mathbb{K})$ et $\lambda\in\mathbb{K}$. Alors :
$$\lambda \text{ est une valeur propre de } A \iff \det(A-\lambda I_n)=0.$$

Rappel : $I_n$ est la matrice identité de taille $n\times n$ ; quel que soit le vecteur $X\in\mathbb{K}^n$, $I_n\cdot X=X$.

*Démonstration.*
$$\begin{aligned}
\lambda\text{ est une valeur propre de }A &\iff \exists X\in\mathbb{K}^n\setminus\{0\},\ AX=\lambda X\\
&\iff \exists X\in\mathbb{K}^n\setminus\{0\},\ (A-\lambda I_n)X=0\\
&\iff \mathrm{Ker}(A-\lambda I_n)\neq\{0\}\\
&\iff A-\lambda I_n \text{ n’est pas injective}\\
&\iff A-\lambda I_n \text{ n’est pas inversible}\\
&\iff \det(A-\lambda I_n)=0. \qquad\square
\end{aligned}$$

### 2.2. Polynôme caractéristique
Nous transformons la caractérisation précédente en un outil pratique :

**Définition 2.**
Soit $A\in M_n(\mathbb{K})$. Le **polynôme caractéristique** de $A$ est
$$\boxed{\chi_A(X)=\det(A-XI_n).}$$

La proposition 1 devient alors :
$$\boxed{\lambda\text{ valeur propre de }A \iff \chi_A(\lambda)=0}$$

**Remarque.**
- La matrice $A-XI_n$ est à coefficients dans $\mathbb{K}[X]$, donc son déterminant $\chi_A(X)$ appartient à $\mathbb{K}[X]$.
- On notera aussi souvent $\chi_A(\lambda)=\det(A-\lambda I_n)$ comme un polynôme en $\lambda$, plutôt que $\chi_A(X)$.
- Pour tout $\lambda\in\mathbb{K}$, $\det(\lambda I_n-A)=(-1)^n\chi_A(\lambda)$.

La matrice $A$ étant de taille $n\times n$, alors le polynôme caractéristique de $A$ est un polynôme de degré $n$. Cela conduit aux propriétés suivantes :

**Corollaire 1.**
- Soit $A\in M_n(\mathbb{K})$. Alors $A$ admet au plus $n$ valeurs propres.
- Si le corps $\mathbb{K}=\mathbb{C}$, alors toute matrice $A\in M_n(\mathbb{C})$ admet au moins une valeur propre.

## L4 p. 6
En effet, nous savons qu’un polynôme de degré $n$ a au plus $n$ racines. Et sur $\mathbb{C}$ un polynôme non constant admet toujours au moins une racine.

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
Donc les valeurs propres sont : $-2$, $7$ et $13$.

**Exemple 7.**
$$A=\begin{pmatrix}0&1\\1&1\end{pmatrix}$$
Alors
$$\chi_A(X)=\begin{vmatrix}0-X&1\\1&1-X\end{vmatrix}=X^2-X-1=\left(X-\frac{1-\sqrt5}{2}\right)\left(X-\frac{1+\sqrt5}{2}\right)$$
donc les valeurs propres sont :
$$\frac{1-\sqrt5}{2}\quad\text{et}\quad\frac{1+\sqrt5}{2}.$$

## L4 p. 7
**Exemple 8.**
$$A=\begin{pmatrix}0&1\\-1&-1\end{pmatrix}$$
Alors :
$$\chi_A(X)=\begin{vmatrix}0-X&1\\-1&-1-X\end{vmatrix}=X^2+X+1=(X-j)(X-\bar j)$$
où $j=-\frac12+\mathrm{i}\frac{\sqrt3}{2}$. Bilan :
- sur $\mathbb{K}=\mathbb{R}$, la matrice $A$ n’a aucune valeur propre,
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
$$\chi_A(X)=\begin{vmatrix}a_{11}-X&a_{12}&\cdots&\cdots&\cdots&a_{1n}\\0&a_{22}-X&\cdots&\cdots&\cdots&a_{2n}\\\vdots&\ddots&\ddots&&&\vdots\\\vdots&&\ddots&\ddots&&\vdots\\\vdots&&&\ddots&\ddots&\vdots\\0&\cdots&\cdots&\cdots&0&a_{nn}-X\end{vmatrix}=\prod_{i=1}^{n}(a_{ii}-X)=(-1)^n\prod_{i=1}^{n}(X-a_{ii}).$$
Le calcul de ce déterminant se fait d’abord en développant la première colonne, puis par récurrence.
L’ensemble des valeurs propres est donc $\{a_{ii}\mid 1\leqslant i\leqslant n\}$. On retient :

$$\boxed{\text{Les valeurs propres d’une matrice triangulaire sont exactement ses éléments diagonaux.}}$$

### 2.4. Coefficients du polynôme caractéristique
La somme et le produit des valeurs propres peuvent se calculer facilement à partir de la matrice.

**Proposition 3.**
Si une matrice $A\in M_n(\mathbb{K})$ admet $n$ valeurs propres alors :
$$\boxed{\text{La somme des valeurs propres vaut }\mathrm{tr}\,A.}$$

## L4 p. 8
$$\boxed{\text{Le produit des valeurs propres vaut }\det A.}$$

Rappel : la **trace** de $A$, $\mathrm{tr}\,A$, est la somme des coefficients diagonaux de $A$.
Cette proposition est évidente pour une matrice diagonale. Elle se démontre aussi facilement si la matrice est diagonalisable. Nous allons ici déduire cette proposition d’un résultat plus général sur les coefficients du polynôme caractéristique.

**Proposition 4.**
Soit $A\in M_n(\mathbb{K})$. Soit $\chi_A(X)$ son polynôme caractéristique. C’est un polynôme de degré $n$ qui vérifie :
$$\chi_A(X)=(-1)^nX^n+(-1)^{n-1}(\mathrm{tr}\,A)X^{n-1}+\cdots+\det A.$$

**Exemple 11.**
Voici le cas $n=2$. Soit $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. On a
$$\chi_A(X)=\begin{vmatrix}a-X&b\\c&d-X\end{vmatrix}=(a-X)(d-X)-bc=X^2-\underbrace{(a+d)}_{\mathrm{tr}\,A}X+\underbrace{ad-bc}_{\det A}.$$

**Exemple 12.**
Si $\lambda_1,\lambda_2,\dots,\lambda_n\in\mathbb{K}$ sont les valeurs propres de $A$, alors le polynôme caractéristique s’écrit aussi
$$\chi_A(X)=(-1)^n(X-\lambda_1)(X-\lambda_2)\cdots(X-\lambda_n).$$
En développant cette expression, on trouve
$$\chi_A(X)=(-1)^n\Big(X^n-(\lambda_1+\cdots+\lambda_n)X^{n-1}+\cdots+(-1)^n(\lambda_1\cdot\lambda_2\cdots\lambda_n)\Big).$$
En identifiant ce polynôme avec l’expression de la proposition 4, on obtient la proposition 3.

Voici les grandes lignes de la preuve de la proposition 4 (on reviendra sur cette preuve dans le chapitre suivant « Diagonalisation »).

*Démonstration.* Si $A=(a_{ij})_{1\leqslant i,j\leqslant n}$, on a
$$\chi_A(X)=\begin{vmatrix}a_{11}-X&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}-X&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}-X\end{vmatrix}.$$
On a alors :
- Le polynôme $\chi_A(X)$ est de degré $n$.
- Les termes de degré $n$ et $n-1$ proviennent du produit
  $$(a_{11}-X)\cdots(a_{nn}-X)=(-1)^nX^n+(-1)^{n-1}(\mathrm{tr}\,A)X^{n-1}+\cdots$$
- Le terme constant, quant à lui, est donné par $\chi_A(0)=\det A$. $\square$

### 2.5. Matrice compagnon
Est-ce que n’importe quel polynôme peut être réalisé comme polynôme caractéristique ? La réponse est oui !

**Proposition 5.**
Soit $P(X)=X^n+c_{n-1}X^{n-1}+\cdots+c_1X+c_0\in\mathbb{K}[X]$. Soit $A\in M_n(\mathbb{K})$ la **matrice compagnon** du polynôme

## L4 p. 9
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
Alors $\chi_A(X)=(-1)^n(X^n-1)$. Les valeurs propres de $A$ sont donc les racines $n$-ièmes de l’unité.

## L5 p. 1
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

## L5 p. 7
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
si B est la matrice du même endomorphisme f mais dans une autre base $\mathcal{B}'$, alors on sait qu’il
existe P ∈ Mn (K) inversible telle que B = P −1 AP. On écrit :
                                         B − X I n = P −1 (A − X I n )P.
Alors,
$$\chi_B(X) = \det(B - XI_n) = \frac{1}{\det(P)}\cdot\det(A - XI_n)\cdot\det(P) = \det(A - XI_n) = \chi_A(X).$$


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

## L5 p. 8
DIAGONALISATION                                                          2. POLYNÔME CARACTÉRISTIQUE     8

Exemple 7.
Si D est la matrice diagonale
$$D=\begin{pmatrix}\lambda_1&0&\cdots&0\\0&\lambda_2&\ddots&\vdots\\\vdots&\ddots&\ddots&0\\0&\cdots&0&\lambda_n\end{pmatrix}$$
alors χ D (X ) = (λ1 − X ) · · · (λn − X ) et donc les λi sont les racines de χ D (X ) et aussi les valeurs
propres de D.
Exemple 8.
Soit E un C-espace vectoriel de dimension finie. Soit f : E → E une symétrie, c’est-à-dire un
endomorphisme qui vérifie f 2 = − f . Montrons que le polynôme caractéristique est de la forme
χ f (X ) = ±X a (X + 1) b avec a, b ⩾ 0.
Pour cela, cherchons quelle peut être une valeur propre de f . Soit λ ∈ K une valeur propre, et soit
v ∈ E \ {0} un vecteur propre associé. Alors :
                                               
                          f (v) = λv =⇒ f f (v) = f (λv)
                                     =⇒ − f (v) = λ f (v)          car f 2 = − f
                                     =⇒ −λv = λ2 v             car v vecteur propre
                                     =⇒ −λ = λ2            car v non nul
                                     =⇒ λ(λ + 1) = 0
                                     =⇒ λ = 0       ou     λ = −1
Conséquence : les seules valeurs propres possibles sont 0 ou −1. Par la proposition 3, les seules
racines possibles de χ f (X ) sont 0 et −1. Donc χ f (X ) = αX a (X + 1) b où α ∈ C∗ , a, b ⩾ 0. Nous
verrons juste après que le coefficient dominant est ±1. Ainsi χ f (X ) = ±X a (X + 1) b .


2.3. Coefficients du polynôme caractéristique

   Proposition 4.
   Soit E un K-espace vectoriel de dimension n. Soit f : E → E un endomorphisme. Soit A la matrice
   de f dans une base B. Le polynôme caractéristique de f est de degré n et vérifie :
                           χ f (X ) = (−1)n X n + (−1)n−1 (tr A)X n−1 + · · · + det A.

Si f admet n valeurs propres, qui sont donc toutes les racines de χ f (X ), alors de l’égalité
                                                     n
                                                     Y
                                   χ f (X ) = (−1) n
                                                       (X − λi )
                                                         i=1
on en déduit :

                               La somme des valeurs propres vaut tr A.


                              Le produit des valeurs propres vaut det A.

## L5 p. 9
DIAGONALISATION                                                                   2. POLYNÔME CARACTÉRISTIQUE    9

Preuve de la proposition 4. Si A = (ai j )1⩽i, j ⩽n est la matrice de f , on a
$$\chi_f(X)=\det(A-XI_n)=\begin{vmatrix}a_{11}-X&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}-X&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{n1}&a_{n2}&\cdots&a_{nn}-X\end{vmatrix}.$$
Par la définition du déterminant :
                    X
         χ f (X ) =    ε(σ)bσ(1)1 · · · bσ(n)n        où bi j = ai j si i ≠ j            et     bii = aii − X
                    σ∈Sn

On met à part la permutation identité :
                                                                 X
                   χ f (X ) = (a11 − X ) · · · (ann − X ) +                 ε(σ)bσ(1)1 · · · bσ(n)n .
                                                              σ∈Sn ,σ≠id

Or, si σ ≠ id, il y a au plus n − 2 entiers k tels que σ(k) = k, et donc le polynôme
                                         X
                                                ε(σ)bσ(1)1 · · · bσ(n)n
                                       σ∈Sn ,σ≠id

est de degré au plus n − 2.
Conclusion :
 • Le polynôme χ f (X ) est de degré n.
 • Les termes de degré n et n − 1 proviennent du produit
                       (a11 − X ) · · · (ann − X ) = (−1)n X n + (−1)n−1 (tr A)X n−1 + · · ·
 • Le terme constant, quant à lui, est donné par χ f (0) = det A.



2.4. Exemples et applications
Voyons quelques applications du polynôme caractéristique :
 • Si E est un K-espace vectoriel de dimension n, alors tout endomorphisme f : E → E admet au
   plus n valeurs propres. En effet, le polynôme caractéristique de f est un polynôme de degré n,
   donc admet au plus n racines dans K.
 • Si E est un C-espace vectoriel, alors tout endomorphisme f : E → E admet au moins une valeur
   propre. En effet, le polynôme caractéristique de f est un polynôme complexe non constant
   donc admet (au moins) une racine λ ∈ C. Alors λ est une valeur propre de f .
Exemple 9.
Soit A ∈ Mn (R) une matrice. Alors A possède un sous-espace invariant de dimension 1 ou 2.

Démonstration. Considérons la matrice A ∈ Mn (R) comme une matrice de Mn (C). Alors A possède
une valeur propre λ = a + i b ∈ C (a, b réels), et un vecteur propre associé Z = X + i Y ∈ Cn \ {0}
où X , Y ∈ Rn .
Alors :
                           AZ = λZ =⇒ A(X + i Y ) = (a + i b)(X + i Y )
                                     =⇒ AX + i AY = (aX − bY ) + i(bX + aY )
                                          AX = aX − bY
                                        
                                     =⇒
                                          AY = bX + aY

## L5 p. 10
DIAGONALISATION                                                                          3. DIAGONALISATION       10

En particulier, AX et AY appartiennent à Vect(X , Y ), donc le sous-espace (réel) Vect(X , Y ) est stable
par A. Or X ou Y n’est pas nul, donc Vect(X , Y ) est de dimension 1 ou 2.

Exemple 10.
Soit f un endomorphisme de E. Si E est de dimension n et si le polynôme caractéristique χ f (X ) ∈
K[X ] admet n racines distinctes dans K, alors il existe une base de E formée de vecteurs propres
de f .

Démonstration. Soient λ1 , . . . , λn ∈ K les n racines distinctes de χ f (X ). Ce sont aussi n valeurs
propres de f . Soient v1 , . . . , vn des vecteurs propres associés. Par le corollaire 1, la famille (v1 , . . . , vn )
est une famille libre de E. C’est donc une famille libre à n éléments dans un espace vectoriel de
dimension n : cela implique que (v1 , . . . , vn ) est une base de E.

  Mini-exercices.
  1. Calculer le polynôme caractéristique d’une matrice triangulaire.
  2. Trouver une application linéaire f : R2 → R2 qui n’admet aucune valeur propre réelle. Montrer
     que les valeurs propres complexes d’un tel endomorphisme f seront toujours conjuguées.
  3. Calculer le polynôme caractéristique de $A=\begin{pmatrix}-1&\alpha+1&0\\1&\alpha&1\\3&-\alpha-1&2\end{pmatrix}$ en fonction de α ∈ R. Montrer que
     −1 est valeur propre et en déduire les autres valeurs propres. Quelle est la multiplicité de
     chaque valeur propre ? Trouver un vecteur propre pour chaque valeur propre.
  4. Soit E un C-espace vectoriel de dimension n. Soit f : E → E un endomorphisme tel que f n
     soit l’application nulle (c’est-à-dire, pour tout x ∈ E, f ◦ f ◦ · · · ◦ f (x) = 0). Si λ est une valeur
     propre de f , que peut valoir λ ? En déduire le polynôme caractéristique de f .



3. Diagonalisation
Dans le chapitre « Valeurs propres, vecteurs propres », nous avions énoncé un critère qui permet
de diagonaliser certaines matrices. Ici nous allons énoncer un critère plus fort : nous trouvons des
conditions qui sont exactement équivalentes à ce qu’une matrice soit diagonalisable.


3.1. Endomorphisme diagonalisable

   Définition 6.
   On dit qu’un endomorphisme f : E → E est diagonalisable s’il existe une base de E formée de
   vecteurs propres de f .

Rappelons que :
   Définition 7.
   Soit A une matrice de Mn (K). On dit que A est diagonalisable sur K s’il existe une matrice
   P ∈ Mn (K) inversible telle que P −1 AP soit diagonale.

Bien sûr, les deux définitions sont cohérentes :
   Proposition 5.
   Si A est la matrice de f dans une base B quelconque alors :

## L5 p. 12
DIAGONALISATION                                                                   3. DIAGONALISATION      12

   Proposition 6.
   Si f est un endomorphisme de E et si on note λ1 , . . . , λ r ses valeurs propres distinctes alors :
                  f est diagonalisable ⇐⇒ E = Ker( f − λ1 id E ) ⊕ · · · ⊕ Ker( f − λ r id E ).
   Autrement dit, f est diagonalisable si et seulement si E est somme directe des sous-espaces propres
   de f .

Notons que, dans les deux exemples précédents (la projection et la symétrie), l’espace vectoriel E
est bien la somme directe des deux seuls sous-espaces propres.

Démonstration.
 • =⇒. Par le théorème 1, les sous-espaces propres de f sont en somme directe. Notons F =
   Eλ1 ⊕ · · · ⊕ Eλr . Comme f est supposé diagonalisable, alors il existe une base de E formée de
   vecteurs propres de f . Mais ces vecteurs propres sont aussi des éléments de F . Ainsi F contient
   une base de E. On en conclut que E = F = Eλ1 ⊕ · · · ⊕ Eλr .
 • ⇐=. Par hypothèse, les sous-espaces propres sont en somme directe dans E. On choisit une
   base pour chacun des sous-espaces propres Eλ = Ker( f − λ id E ). Les vecteurs de chacune de
   ces bases sont des vecteurs propres de f . L’union de ces bases est une base de E formée de
   vecteurs propres de f , donc f est diagonalisable.



3.2. Rappels sur les polynômes
Rappelons quelques définitions. Soit P(X ) ∈ K[X ] un polynôme.
 • λ ∈ K est racine de P si P(λ) = 0.
 • λ ∈ K est racine de P si et seulement si P(X ) = (X − λ)Q(X ) pour un polynôme Q ∈ K[X ].
 • La multiplicité de λ ∈ K dans P est le plus grand entier m tel que P(X ) = (X − λ)mQ(X ) pour
   un polynôme Q ∈ K[X ].
Notation. On note m(λ) la multiplicité de λ comme racine de P.
 • Une racine de multiplicité 1 est une racine simple.
 • Une racine de multiplicité 2 est une racine double. . .
 • Si λ n’est pas racine de P, on posera m(λ) = 0.
Exemple 13.
 • P(X ) = (X − 2)3 (X 2 + X + 1) ∈ R[X ] admet 2 comme racine, et sa multiplicité est 3.
 • Le même polynôme considéré cette fois dans C[X ] s’écrit
$$P(X)=(X-2)^3\left(X+\tfrac12+\mathrm{i}\tfrac{\sqrt3}{2}\right)\left(X+\tfrac12-\mathrm{i}\tfrac{\sqrt3}{2}\right).$$
   Les racines complexes $-\tfrac12\pm\mathrm{i}\tfrac{\sqrt3}{2}$ sont chacune de multiplicité 1.
Exemple 14.
Si λ1 , . . . , λ r sont deux à deux distincts et si
                                      P(X ) = (X − λ1 )m1 · · · (X − λ r )mr ,
alors mi est la multiplicité de λi dans P(X ), pour tout i (1 ⩽ i ⩽ r).
   Définition 8.
   Un polynôme P(X ) ∈ K[X ] est scindé sur K s’il s’écrit
                                           P(X ) = an (X − λ1 ) · · · (X − λn )

## L5 p. 13
DIAGONALISATION                                                                      3. DIAGONALISATION   13

  pour certains λi ∈ K et un an ∈ K∗ .

Souvent, on regroupe les racines égales et on écrit :
                              P(X ) = an (X − λ1 )m(λ1 ) · · · (X − λ r )m(λr )
avec les λi deux à deux distinctes et leurs multiplicités m(λi ) ⩾ 1.
Exemple 15.
 • Le polynôme P(X ) = (X − 2)3 (X 2 + X + 1) ∈ R[X ] n’est pas scindé sur R, car X 2 + X + 1 n’a
   pas de racine réelle. Par contre, il est scindé sur C (voir le commentaire ci-dessous).
 • Le polynôme $P(X) = X^2 + 4X - 3$ est scindé sur R car ses racines sont les réels $\lambda_1=-2-\sqrt7$, $\lambda_2=-2+\sqrt7$. Il s’écrit donc aussi $P(X)=(X-\lambda_1)(X-\lambda_2)$.

Quelques commentaires importants :
 • Pour un polynôme P ∈ K[X ] non nul, on a :
                                                               X
                          P scindé sur K        ⇐⇒                         m(λ) = deg P
                                                           λ racine de P

• D’après le théorème de d’Alembert-Gauss :
                 Tous les polynômes sont scindés lorsque le corps de base est C.

• Et donc, si K = C, on a toujours :
                                                        X
                                          deg P =                   m(λ).
                                                    λ racine de P



3.3. Diagonalisation
Nous allons énoncer un critère simple qui caractérise si un endomorphisme est diagonalisable ou
pas. Ce critère se base sur le polynôme caractéristique et la dimension des sous-espaces propres,
pour lesquels on établit un premier lien dans la proposition suivante. Les preuves seront faites
dans la section 3.6.
  Proposition 7.
  Soient f un endomorphisme de E et χ f son polynôme caractéristique. Soit λ une valeur propre de
  f , de multiplicité m(λ) comme racine de χ f , et soit Eλ le sous-espace propre associé. Alors on a

                                           1 ⩽ dim Eλ ⩽ m(λ).

Énonçons maintenant le théorème principal de ce chapitre. C’est un critère pour savoir si un
endomorphisme – ou une matrice – est diagonalisable. Contrairement aux critères précédents, il
s’agit ici d’une équivalence.
  Théorème 2.
  Soit f : E → E un endomorphisme. Alors :
$$f \text{ est diagonalisable sur } \mathbb{K} \iff \begin{cases}\text{i) } \chi_f(X) \text{ est scindé sur } \mathbb{K}\\ \text{et}\\ \text{ii) pour toute valeur propre } \lambda \text{ de } f,\ m(\lambda)=\dim\operatorname{Ker}(f-\lambda\,\mathrm{id}_E).\end{cases}$$

## L5 p. 17
DIAGONALISATION                                                                      3. DIAGONALISATION   17

3.6. Preuves
Il nous reste à prouver la proposition 7 et le théorème 2 de la section 3.3. Rappelons l’énoncé de
la proposition 7.
   Proposition (Proposition 7).
   Soient f un endomorphisme de E et χ f son polynôme caractéristique. Soient λ une valeur propre
   de f , de multiplicité m(λ) comme racine de χ f , et Eλ le sous-espace propre associé. Alors on a
                                              1 ⩽ dim Eλ ⩽ m(λ).

Démonstration. Tout d’abord, par définition d’une valeur propre et d’un sous-espace propre, on a
dim Eλ ⩾ 1. Notons p = dim Eλ et (e1 , . . . , e p ) une base de Eλ . On complète cette base en une base
(e1 , . . . , e p , e p+1 , . . . , en ) de E. Dans cette base, la matrice de f est de la forme
$$A=\left(\begin{array}{c|c}\lambda I_p&C\\\hline 0&B\end{array}\right).$$

En effet, pour chaque 1 ⩽ i ⩽ p, on a f (ei ) = λei . Maintenant, en calculant le déterminant d’une
matrice triangulaire par blocs :
             det(A − X I n ) = det((λ − X )I p ) · det(B − X I n−p ) = (λ − X ) p det(B − X I n−p ).
Cela prouve que (λ − X ) p divise χ f (X ) et donc, par définition de la multiplicité d’une racine, on a
m(λ) ⩾ p.

Passons à la preuve du théorème 2.
   Théorème (Théorème 2).
   Soit f : E → E un endomorphisme. Alors :
$$f \text{ est diagonalisable sur } \mathbb{K} \iff \begin{cases}\text{i) } \chi_f(X) \text{ est scindé sur } \mathbb{K}\\ \text{et}\\ \text{ii) pour toute valeur propre } \lambda \text{ de } f,\ m(\lambda)=\dim\operatorname{Ker}(f-\lambda\,\mathrm{id}_E).\end{cases}$$

Démonstration.
 • =⇒. Supposons f diagonalisable et notons λ1 , . . . , λ r ses valeurs propres et m(λ1 ), . . . , m(λ r )
   leurs multiplicités respectives dans χ f (X ). Comme f est diagonalisable, alors il existe une base
   B dans laquelle la matrice de f est une matrice diagonale D. Notons ni le nombre de fois où
   λi apparaît dans la diagonale de D. On a alors
                                                          r
                                                          Y
                                    χ f (X ) = χ D (X ) =   (λi − X )ni .
                                                             i=1
   Cela prouve que χ f (X ) est scindé sur K et que m(λi ) = ni pour tout 1 ⩽ i ⩽ r.
   Comme D est diagonale, pour tout 1 ⩽ i ⩽ r, il existe ni vecteurs v de la base B de E tels que
   f (v) = λi v. Il existe donc ni vecteurs linéairement indépendants dans Eλi , d’où dim Eλi ⩾ ni .
   Mais on sait que ni = m(λi ), donc dim Eλi ⩾ m(λi ). Enfin, on a démontré dans la proposition 7
   que dim Eλi ⩽ m(λi ), d’où l’égalité.
 • ⇐=. On suppose que χ f (X ) est scindé sur K et que, pour toute racine λi (avec 1 ⩽ i ⩽ r), on
   a dim Eλi = m(λi ). En particulier, on a
                                                   r
                                                   Y
                                        χ f (X ) =   (λi − X )m(λi ) .
                                                      i=1

## L6 p. 1
# Résumé de cours

Dans tout ce chapitre, $\mathbb{K}$ désigne l'ensemble $\mathbb{R}$ ou $\mathbb{C}$.

## Éléments propres

### Valeurs propres d'un endomorphisme

Soit $E$ un $\mathbb{K}$-espace vectoriel et $u$ un endomorphisme de $E$.

**Définition :** *Un scalaire $\lambda\in\mathbb{K}$ est une **valeur propre** de $u$ s'il existe un vecteur $x$ de $E$ tel que :*
- (i) $x\neq 0$ ;
- (ii) $u(x)=\lambda x$.

**Commentaire** ▷ L'ensemble des valeurs propres de $u$ est appelé le **spectre de $u$**, que l'on note $\mathrm{Sp}(u)$.

> **Proposition 3.1** — Les propositions suivantes sont équivalentes :
> - (i) $\lambda$ est une valeur propre de $u$ ;
> - (ii) l'endomorphisme $\lambda\,\mathrm{id}_E-u$ n'est pas injectif.

**Commentaire** ▷ Si $E$ est de dimension **finie**, on sait que, $\lambda\,\mathrm{id}_E-u$ n'est pas injectif, est équivalent à, $\lambda\,\mathrm{id}_E-u$ n'est pas bijectif. Et par conséquent :

$$\boxed{\lambda\in\mathrm{Sp}(u)\iff\det(\lambda\,\mathrm{id}_E-u)=0}$$

> **Théorème 3.2** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$ de dimension **finie** égale à $n$. La fonction $x\mapsto\det(x\,\mathrm{id}_E-u)$ est polynomiale, unitaire de degré $n$.

**Définition :** *On appelle **polynôme caractéristique** de $u$, et l'on note $\chi_u$, le polynôme*

$$\boxed{\chi_u(X)=\det(X\,\mathrm{id}_E-u).}$$

**Commentaires** ▷ Supposons que $E$ soit de dimension $n$. Si $\mathcal{B}$ est une base de $E$ et si $A=(a_{ij})$ est la matrice de $u$ dans $\mathcal{B}$. On a :

$$\chi_u(X)=\det(XI_n-A)=\begin{vmatrix}X-a_{11}&-a_{12}&\cdots&-a_{1n}\\-a_{21}&X-a_{22}&\cdots&-a_{2n}\\\vdots&&\ddots&\vdots\\-a_{n1}&\cdots&\cdots&X-a_{nn}\end{vmatrix};$$

on admet que cette relation s'écrit sous la forme :

$$\chi_u(X)=X^n-\mathrm{Tr}(u)X^{n-1}+\cdots+(-1)^n\det(u).$$

Le polynôme caractéristique de $u$ est **un polynôme de degré $n$** de coefficient dominant égal à 1, qui est indépendant de la base dans laquelle on effectue le calcul.

▷ Les valeurs propres de $u$ sont les **racines** du polynôme caractéristique de $u$.

▷ Puisqu'un polynôme de degré $n$ admet au maximum $n$ racines (comptées avec leurs multiplicités), un endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ admet **au maximum** $n$ valeurs propres deux à deux distinctes.

## L6 p. 2
### Valeurs propres d'une matrice

Soit $A\in\mathcal{M}_n(\mathbb{K})$, $n\geqslant 2$.

**Définition :** *Un scalaire $\lambda\in\mathbb{K}$ est une **valeur propre** de la matrice $A$ s'il existe une matrice colonne $X\in\mathcal{M}_{n,1}(\mathbb{K})$ telle que :*
- (i) $X\neq 0$ ;
- (ii) $AX=\lambda X$.

> **Proposition 3.3** — Soit $\lambda\in\mathbb{K}$. Les propositions suivantes sont équivalentes :
> - (i) $\lambda$ est une valeur propre de $A$ ;
> - (ii) la matrice $\lambda I_n-A$ n'est pas inversible ;
> - (iii) $\det(\lambda I_n-A)=0$.

**Définition :** *On appelle **polynôme caractéristique de la matrice** $A$ de $\mathcal{M}_n(\mathbb{K})$, et l'on note $\chi_A$, le polynôme*

$$\boxed{\chi_A(X)=\det(XI_n-A).}$$

**Commentaire** ▷ Le polynôme caractéristique d'une matrice de $\mathcal{M}_n(\mathbb{K})$ est un polynôme de degré $n$, de coefficient dominant égal à 1. Une matrice de $\mathcal{M}_n(\mathbb{K})$ admet au maximum $n$ valeurs propres deux à deux distinctes.

> **Proposition 3.4** — Soient $\lambda\in\mathbb{K}$ et $A\in\mathcal{M}_n(\mathbb{K})$. Les propositions suivantes sont équivalentes :
> - (i) $\lambda$ est une valeur propre de $A$ ;
> - (ii) $\lambda$ est une racine du polynôme caractéristique de $A$ ;
> - (iii) $\lambda$ est une valeur propre de $v$, endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$ ;
> - (iv) $\lambda$ est une valeur propre de tout endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$.

> **Proposition 3.5** — Deux matrices semblables ont le même polynôme caractéristique.

**Commentaire** ▷ En particulier, deux matrices semblables ont le même spectre.

### Vecteurs propres d'un endomorphisme, sous-espace propre

Soit $E$ un $\mathbb{K}$-espace vectoriel et $u$ un endomorphisme de $E$.

**Définition :** *On dit qu'un vecteur $x$ de $E$ est un **vecteur propre** de $u$ lorsque :*
- (i) $x\neq 0$ ;
- (ii) il existe $\lambda\in\mathbb{K}$ tel que $u(x)=\lambda x$. Ce scalaire $\lambda$ (nécessairement **unique**) est appelé **la valeur propre** associée à $x$ ; $x$ est **un vecteur propre** associé à la **valeur propre** $\lambda$.

**Commentaires** ▷ Un vecteur non nul $x$ est un vecteur propre de $u$ si et seulement si la droite vectorielle $\mathrm{Vect}(x)$ est stable par $u$.

▷ Si $x$ est un vecteur propre de $u$ associé à la valeur propre $\lambda$, alors $x$ est un vecteur non nul appartenant à $\ker(u-\lambda\,\mathrm{id}_E)$. Cela motive la définition suivante.

## L6 p. 3
**Définition :** *Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$, $\lambda$ une valeur propre de $u$. Le **sous-espace propre associé à $\lambda$** est l'ensemble noté $E_\lambda(u)$, défini par :*

$$\boxed{E_\lambda(u)=\ker(u-\lambda\,\mathrm{id}_E)=\{x\in E,\ u(x)=\lambda x\}}.$$

**Commentaire** ▷ L'ensemble $E_\lambda(u)$ est donc formé du vecteur nul $0_E$ et de l'ensemble des vecteurs propres de $u$ associés à la valeur propre $\lambda$. C'est un sous-espace vectoriel de $E$, et puisque un vecteur propre est non nul par définition, on a toujours : $\dim\big(E_\lambda(u)\big)\geqslant 1$.

> **Théorème 3.6** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$. Alors toute famille finie de vecteurs propres de $u$ associés à des valeurs propres **distinctes deux à deux** est libre.

> **Corollaire 3.7** — Une somme finie de sous-espaces propres associés à des valeurs propres distinctes deux à deux est directe.

### Vecteurs propres d'une matrice

Soit $A\in\mathcal{M}_n(\mathbb{K})$, $n\geqslant 1$.

**Définition :** *Une matrice colonne $X\in\mathcal{M}_{n,1}(\mathbb{K})$ est un **vecteur propre** de $A$ lorsque :*
- (i) $X\neq 0$ ;
- (ii) il existe $\lambda\in\mathbb{K}$ tel que $AX=\lambda X$. Ce scalaire $\lambda$ (nécessairement unique) est appelé **la valeur propre** associée à $X$ ; $X$ est **un vecteur propre** associé à la **valeur propre** $\lambda$.

**Commentaires** ▷ Si $X$ est un vecteur propre de $A$ associé à la valeur propre $\lambda$, alors $X$ est un vecteur non nul appartenant à $\ker(A-\lambda I_n)$. Ce noyau est appelé le **sous-espace propre associé à $\lambda$**, il est noté $E_\lambda(A)$ :

$$\boxed{E_\lambda(A)=\ker(A-\lambda I_n)=\{X\in\mathcal{M}_{n,1}(\mathbb{K})\mid AX=\lambda X\}.}$$

▷ Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n$, $\mathcal{B}$ une base de $E$, $u$ un endomorphisme de $E$. On note $A=\mathrm{Mat}_{\mathcal{B}}(u)$ et on a :

$$\boxed{x\text{ est un vecteur propre de }u\iff X=\mathrm{Mat}_{\mathcal{B}}(x)\text{ est un vecteur propre de }A}$$

## Réduction en dimension finie

Soit $E$ un $\mathbb{K}$-espace vectoriel de **dimension finie** égale à $n$ et $u$ un endomorphisme de $E$.

### Ordre de multiplicité d'une valeur propre

**Définition :** *Soit $\lambda$ une valeur propre de $u$. **L'ordre de multiplicité de la valeur propre $\lambda$** est l'entier noté $m_\lambda(u)$ défini par :*

$$\boxed{m_\lambda(u)=\max\big\{k\in[\![1,n]\!],\ (X-\lambda)^k\text{ divise }\chi_u(X)\big\}.}$$

**Commentaires** ▷ Il s'agit de l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique de $u$. Puisque le polynôme caractéristique $\chi_u$ est de degré $n$, on a : $1\leqslant m_\lambda(u)\leqslant n$.

## L6 p. 4
▷ Si $\chi_u$ est scindé sur $\mathbb{K}$ et si $\lambda_1,\dots,\lambda_p$ sont les valeurs propres de $u$, alors :

$$\chi_u(X)=\prod_{i=1}^{p}(X-\lambda_i)^{m_{\lambda_i}(u)}.$$

▷ Si $\lambda$ est une valeur propre d'une matrice $A$ de $\mathcal{M}_n(\mathbb{K})$, son ordre de multiplicité est défini de manière analogue : il s'agit de l'ordre de multiplicité de $\lambda$ en tant que racine du polynôme caractéristique de $A$. On le note $m_\lambda(A)$.

Le théorème suivant donne une minoration plus précise de l'ordre de multiplicité d'une valeur propre.

> **Théorème 3.8** — Soit $\lambda$ une valeur propre de $u$. L'ordre de multiplicité de $\lambda$ est supérieur ou égal à la dimension du sous-espace propre associé :
> $$\boxed{1\leqslant\dim\big(E_\lambda(u)\big)\leqslant m_\lambda(u)}$$

**Commentaire** ▷ Si $\lambda$ est une valeur propre simple de $\chi_u$, c'est-à-dire de multiplicité égale à 1, l'espace propre associé est une droite vectorielle.

## Diagonalisation

### Endomorphisme diagonalisable

**Définition :** *L'endomorphisme $u$ d'un $\mathbb{K}$-espace vectoriel $E$ de dimension finie est dit **diagonalisable** lorsqu'il existe une base de $E$ dans laquelle sa matrice est diagonale.*

**Commentaires** ▷ Une telle base est constituée de vecteurs propres de $u$, et n'est pas unique. On parle de base de diagonalisation de $u$.

▷ **Diagonaliser** $u$ consiste à déterminer une base de diagonalisation de $u$. Elle s'obtient (lorsque $u$ est diagonalisable) par **concaténation de bases de chaque sous-espace propre de $u$**.

> **Théorème 3.9** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$ de dimension finie. Les propositions suivantes sont équivalentes :
> - (i) $u$ est diagonalisable ;
> - (ii) il existe une base de $E$ formée de vecteurs propres de $u$ ;
> - (iii) la somme des sous-espaces propres de $u$ est égale à $E$ ;
> - (iv) le polynôme caractéristique de $u$ est scindé sur $\mathbb{K}$ et l'ordre de multiplicité de chaque valeur propre de $u$ est égal à la dimension du sous-espace propre associé.

> **Proposition 3.10** — Soit $u$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$ de dimension finie. Si le polynôme caractéristique de $u$ est scindé à racines simples, alors $u$ est diagonalisable.

### Projecteur et symétrie

> **Théorème 3.11** — Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie et $p$ un projecteur de $E$ différent de $\mathrm{id}_E$ et de l'endomorphisme nul. Alors $p$ est diagonalisable et $\mathrm{Sp}(p)=\{0,1\}$.

**Commentaire** ▷ On rappelle qu'un projecteur $p$ de $E$ est un endomorphisme vérifiant $p^2=p$.

## L6 p. 9
▷ *Synthèse* – Vérifions que $0$, $2$ et $-2$ sont valeurs propres de $u$.

⋄ Soit $Q$ un polynôme non nul et posons $P=(X-1)(X+1)Q$. Puisque $P(1)=P(-1)=0$, on a $u(P)=0$. Ainsi $0$ est valeur propre de $u$.

⋄ On a $u(X^2)=2X^2$, donc $2$ est valeur propre de $u$.

⋄ On a $u(X)=-2X$ donc $-2$ est valeur propre de $u$.

En résumé, on a prouvé que $\mathrm{Sp}(u)=\{0,2,-2\}$ et de plus on a établi que :

$$E_0(u)=\{(X^2-1)Q\mid Q\in\mathbb{R}[X]\},\quad E_2(u)=\mathrm{Vect}(X^2),\quad E_{-2}(u)=\mathrm{Vect}(X).$$

## Comment déterminer les éléments propres de $u\in\mathcal{L}(E)$ si $E$ est un $\mathbb{K}$-espace vectoriel de dimension $n$

> **Méthode 3.2** —
> - On détermine la matrice $A$ de $u$ dans une base de $E$.
> - On calcule le polynôme caractéristique de $u$ : $\chi_u(X)=\det(XI_n-A)$.
> - On détermine ses racines dans $\mathbb{K}$.
> - Pour chaque valeur propre $\lambda$ de $u$, on détermine une base de $E_\lambda(u)=\ker(u-\lambda\,\mathrm{id}_E)$.

**Mise en œuvre :** de l'**exercice 3.11** à l'**exercice 3.17**

**Exemple 3.2** – *Soit $T=\begin{pmatrix}1&3\\0&2\end{pmatrix}$. Déterminer les éléments propres de l'endomorphisme $u$ de $\mathcal{M}_2(\mathbb{R})$ défini par :*

$$\forall M\in\mathcal{M}_2(\mathbb{R}),\quad u(M)=TM.$$

▷ Notons $\mathcal{B}=(E_{11},E_{12},E_{21},E_{22})$ la base canonique de $\mathcal{M}_2(\mathbb{R})$. On a :

$$u(E_{11})=E_{11},\ u(E_{12})=E_{12},\ u(E_{21})=\begin{pmatrix}3&0\\2&0\end{pmatrix}=3E_{11}+2E_{21},\ u(E_{22})=\begin{pmatrix}0&3\\0&2\end{pmatrix}=3E_{12}+2E_{22}.$$

On en déduit que la matrice de $u$ dans $\mathcal{B}$ est :

$$A=\begin{pmatrix}1&0&3&0\\0&1&0&3\\0&0&2&0\\0&0&0&2\end{pmatrix}.$$

▷ Puisque $A$ est triangulaire, on a : $\chi_u(X)=(X-1)^2(X-2)^2$. Les valeurs propres de $u$ sont $1$ et $2$.

▷ *Recherche d'une base de $E_1(u)$.* La matrice

$$A-I_4=\begin{pmatrix}0&0&3&0\\0&0&0&3\\0&0&1&0\\0&0&0&1\end{pmatrix}$$

est de rang 2, donc d'après le théorème du rang, $E_1(A)=\ker(A-I_4)$ est de dimension 2. On vient de constater que $E_{11}$ et $E_{12}$ sont des vecteurs propres de $u$ associés à la valeur propre $1$, la famille $(E_{11},E_{12})$ étant libre, c'est une base de $E_1(u)$ : $E_1(u)=\mathrm{Vect}(E_{11},E_{12})$.

## L6 p. 10
▷ *Recherche d'une base de $E_2(u)$.* On a :

$$(A-2I_4)\begin{pmatrix}x\\y\\z\\t\end{pmatrix}=0\iff\begin{pmatrix}-1&0&3&0\\0&-1&0&3\\0&0&0&0\\0&0&0&0\end{pmatrix}\begin{pmatrix}x\\y\\z\\t\end{pmatrix}=0\iff\begin{cases}-x+3z=0\\-y+3t=0\end{cases}.$$

On en déduit que $E_2(A)$ est de dimension 2. De plus, en posant $X_1=\begin{pmatrix}3\\0\\1\\0\end{pmatrix}$ et $X_2=\begin{pmatrix}0\\3\\0\\1\end{pmatrix}$, on définit une famille libre de $E_2(A)$ et donc une base de $E_2(A)$. Ainsi, on a :

$$E_2(u)=\mathrm{Vect}(3E_{11}+E_{21},3E_{12}+E_{22})=\mathrm{Vect}\left(\begin{pmatrix}3&0\\1&0\end{pmatrix},\begin{pmatrix}0&3\\0&1\end{pmatrix}\right).$$

## Comment justifier que $\lambda\in\mathbb{K}$ est valeur propre de $u\in\mathcal{L}(E)$

> **Méthode 3.3** —
> - On détermine un vecteur $x$ non nul vérifiant $u(x)=\lambda x$.
> - On établit que l'endomorphisme $u-\lambda\,\mathrm{id}_E$ n'est pas injectif.
> - Si $E$ est de dimension **finie**, on montre que $\lambda$ est racine du polynôme caractéristique de $u$, ce qui revient à établir que $\det(\lambda\,\mathrm{id}_E-u)=0$.

**Exemple 3.3** – *Soit $a\in\mathbb{K}$ et $u$ l'endomorphisme de $\mathbb{K}^3$ canoniquement associé à la matrice*

$$A=\begin{pmatrix}1&-1&0\\a&-1&1\\0&1+a&3\end{pmatrix}.$$

*Déterminer la valeur de $a$ pour que $2$ soit valeur propre de $u$.*

$2$ est valeur propre de $u$ si et seulement si $\chi_u(2)=\det(2I_3-A)=0$. Or $\det(2I_3-A)=-(4+2a)$, ainsi $2$ est valeur propre de $u$ si et seulement si $a=-2$.

## Comment justifier que $x\in E$ est vecteur propre de $u\in\mathcal{L}(E)$

> **Méthode 3.4** —
> - On commence par vérifier que $x$ est non nul.
> - On établir ensuite que les vecteurs $x$ et $u(x)$ sont colinéaires. On a plusieurs possibilités :
>   - on calcule $u(x)$ et on montre qu'il existe un scalaire $\lambda$ tel que $u(x)=\lambda x$ ;
>   - on montre que $\mathrm{Vect}(x)$ est stable par $u$.

**Exemple 3.4** – *Soit $A=\begin{pmatrix}5&-1&1\\-1&3&1\\-1&1&3\end{pmatrix}$ et soit $u$ l'endomorphisme de $\mathbb{R}^3$ canoniquement associé à la matrice $A$. Justifier que $x=(-1,-2,1)$ est un vecteur propre de $u$.*
