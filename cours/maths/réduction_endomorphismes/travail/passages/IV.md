# Partie IV : lignes du tableau

| R99 | Matrice de permutation circulaire : χ = X^n - 1, valeurs propres = racines n-ièmes de l'unité, diagonalisable sur C | exemple | L6:p9,L7:p14-15 | IV.B.3 | mixte ; C1 |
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

# Passages sources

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

## L3 p. 14
Autrement dit, $u$ est diagonalisable ssi $E=\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)$.

Démonstration par double implication
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$\Rightarrow$ Supposons que $u$ soit diagonalisable donc il existe une base $B=(e_1,\dots,e_n)$
avec $e_1,\dots,e_n$ vecteurs propres de $u$ telle que : $Mat_B(u)=diag(\lambda_1,\dots,\lambda_n)$
On a : $\forall i\in[\![1,n]\!]$, $e_i\in\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)$
Donc $Vect(e_1,\dots,e_n)\subset\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)$ (« = E » écrit sous le Vect)
Donc $E\subset\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)$
L'autre inclusion $\left(\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)\subset E\right)$ est triviale donc $\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)=E$
$\Leftarrow$ Supposons que $\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)=E$. Soit $B=(e_1,\dots,e_n)$ une base adaptée à
cette décomposition en somme directe. Donc chaque $e_i$ est un vecteur propre de $u$
Alors (caractérisation 1) $u$ est diagonalisable ❑

Théorème : Caractérisation 3 par les dimensions des sous-espaces vectoriels propres
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$u$ est **diagonalisable** si et seulement si $\dim E=\sum_{\lambda\in Sp(u)}\dim E_\lambda(u)$.

Démonstration
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
On sait que la somme des sev propres est directe donc $u$ diagonalisable
$\iff\bigoplus_{\lambda\in Sp(u)}E_\lambda(u)=E\iff\dim E=\sum_{\lambda\in Sp(u)}\dim E_\lambda(u)$ ❑

Théorème : Caractérisation 4 par le polynôme caractéristique
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$u$ est **diagonalisable** si et seulement si
• le polynôme caractéristique de $u$ est scindé sur $K$.
**et** • si l'ordre de multiplicité de chaque valeur propre est égale à la dimension du sous-espace vectoriel propre associé.

Démonstration par double implication
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
$\Rightarrow$ Supposons que $u$ est diagonalisable
Soit $B=(e_1,\dots,e_n)$ une base de vecteurs propres de $u$, adaptée à la décomposition
en somme directe selon les $E_{\lambda_i}(u)$ où $\lambda_i$ sont les valeurs propres, au nombre de $p$
Donc $\chi_u(X)=\det(Xid_E-u)=\prod_{i=1}^p(X-\lambda_i)^{\dim(E_{\lambda_i(u)})}$ (déterminant diagonal)
Donc • $\chi_u(X)$ est scindé sur $K$
• l'ordre de multiplicité de $\lambda_i(m_{\lambda_i}(u))$ est $\dim(E_{\lambda_i(u)})$
$\Leftarrow$ Supposons que ...
Donc on a : • $\chi_u(X)=\prod_{i=1}^p(X-\lambda_i)^{\dim(E_{\lambda_i(u)})}$ et • $m_{\lambda_i(u)}=\dim(E_{\lambda_i}(u))$ pour $i\in[\![1,p]\!]$
↳ avec $\sum_{i=1}^pm_{\lambda_i}(u)=n$

## L3 p. 15
Ainsi $\sum_{i=1}^pm_{\lambda_i}(u)=n=\dim E=\sum_{i=1}^p\dim(E_{\lambda_i}(u))$ donc $u$ est diagonalisable (caractérisation 3) ❑

Théorème : Condition **suffisante 1** de diagonalisabilité
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
Si $u$ admet $n$ valeurs propres distinctes, alors $u$ est diagonalisable.
Démonstration
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
Supposons que $u$ admet $n$ valeurs propres distinctes $\lambda_1,\dots,\lambda_n$
Soit $e_1,\dots,e_n$ $n$ vecteurs propres respectivement associés
Comme les valeurs propres sont distinctes alors $B=(e_1,\dots,e_n)$ est libre
or, $\dim E=n$, alors $B$ est une base de $E$, formée de vecteurs propres de $u$
Donc $u$ est diagonalisable (caractérisation 1) ❑

Théorème : Condition **suffisante 2** de diagonalisabilité
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
Si $\chi_u$ est scindé sur $K$ et à racines simples, alors $u$ est diagonalisable.
Démonstration
Soit $u$ un endomorphisme d'un $K$-espace vectoriel de dimension finie $n$.
Supposons que $\chi_u(X)$ est scindé et à racines simples
Alors $\chi_u(X)=\prod_{i=1}^p(X-\lambda_i)^1$ $p$ étant le nombre de valeurs propres distinctes
or $\deg(\chi_u(X))=n$ donc $\sum_{i=1}^p1=n$
Donc il y a $p=n$ valeurs propre distinctes, donc $u$ est diagonalisable ❑

Remarque : Si un endomorphisme d'un $\mathbb{R}$-espace vectoriel de dimension $n$ admet $n-1$ valeurs propres réelles, alors il en admet $n$.

2.2. Matrice diagonalisable

Définition : Matrice diagonalisable
Soit $A\in M_n(K)$.
On dit que $A$ est **diagonalisable** si $A$ est semblable à une matrice diagonale.
Autrement dit, s'il existe $P\in GL_n(K)$ et $D$ diagonale, telles que $A=PDP^{-1}$.

Remarque : Une autre définition équivalente est de dire que $A$ est diagonalisable si l'endomorphisme canoniquement associé à $A$ est lui-même diagonalisable.
Remarque : Si $A$ est diagonalisable, alors les coefficients diagonaux sont nécessairement les valeurs propres de $A$, avec leur multiplicité.
Remarque : Soit $A$ une matrice diagonalisable de $M_n(K)$. Notons $D=Diag(\lambda_1;\dots;\lambda_n)$.
On a $P\in GL_n(K)$ et $D$ diagonale, telles que $A=PDP^{-1}$ ou encore $AP=PD$.
Notons $P=(C_1\ \dots\ C_n)$.
Donc $AP=(AC_1\ \dots\ AC_n)$ et $PD=(\lambda_1C_1\ \dots\ \lambda_nC_n)$.
Donc, en identifiant les colonnes, on obtient : $\forall j\in[\![1;n]\!]$, $AC_j=\lambda_jC_j$.
On voit alors que **les colonnes de $P$ sont des vecteurs propres de la matrice $A$**.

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

## L3 p. 25
Exemple 2.2.2 :
$A=\begin{pmatrix}0&3&-1\\2&1&-1\\2&-3&3\end{pmatrix}$
$\det(XI_3-A)=\begin{vmatrix}X&-3&1\\-2&X-1&1\\-2&3&X-3\end{vmatrix}\underset{L_2\leftarrow L_2-L_3}{=}\begin{vmatrix}X&-3&1\\0&X-4&4-X\\-2&3&X-3\end{vmatrix}=\begin{vmatrix}X&-2&1\\0&0&4-X\\-2&X&X-3\end{vmatrix}$
$\underset{\text{dvp }L_2}{=}-(4-X)\begin{vmatrix}X&-2\\-2&X\end{vmatrix}=(X-4)[X^2-4]=(X-4)(X-2)(X+2)$
→ scindé sur $\mathbb{R}$ est à racine simple dc $A$ est diagonalisable.
↳ 3 valeurs propres simples
$1\le\dim E_\lambda(A)\le m_\lambda(A)$ or $m_{-2}(A)=m_2(A)=m_4(A)=1$ donc $\dim E_{-2}(A)=\dim E_2(A)=\dim E_4(A)=1$

Exemple 3.2.1 :
$A=\begin{pmatrix}0&-1\\1&2\end{pmatrix}$ ; $\det(XI_2-A)=\begin{vmatrix}X&1\\-1&X-2\end{vmatrix}=X(X-2)+1=X^2-2X+1=(X-1)^2$
$\chi_A(X)$ est scindé sur $\mathbb{R}$ donc $A$ est trigonalisable
1 est valeur propre double $Sp(A)=\{1\}$
donc $1\le\dim E_1(A)\le2$
$\dim E_1(A)\neq2$ car il n'y a qu'une seule relation de dépendance sur les colonnes de $1I_2-A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$
Si $\dim E_1(A)=2$ alors $A$ est diagonalisable et $A$ est semblable à $\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_2$ ce qui est faux.
Choisir $\begin{pmatrix}x\\y\end{pmatrix}$ pour que $\left(\begin{pmatrix}1\\-1\end{pmatrix};\begin{pmatrix}x\\y\end{pmatrix}\right)$ soit une base de $\mathbb{R}^3$
Par exemple, $\begin{pmatrix}1\\0\end{pmatrix}$. Trouver $a$
On a $T=P^{-1}AP=\frac11\begin{pmatrix}0&-1\\1&1\end{pmatrix}\begin{pmatrix}0&-1\\1&2\end{pmatrix}\begin{pmatrix}1&1\\-1&0\end{pmatrix}$
En fait : $A=PTP^{-1}\iff AP=PT$
$P=(C_1\ C_2)$ donc $AP=(AC_1\ AC_2)$ ; $PT=(1C_1\ \ aC_1+C_2)$
$A=PTP^{-1}\iff\begin{cases}AC_1=1C_1\ \text{(on le savait)}\\AC_2=aC_1+C_2\end{cases}$ (sous $AC_2$ : colonne 1 de $A$)
$\iff\begin{pmatrix}0\\1\end{pmatrix}=a\begin{pmatrix}1\\-1\end{pmatrix}+\begin{pmatrix}1\\0\end{pmatrix}\iff\begin{cases}0=a+1\\1=-a+0\end{cases}\iff a=-1$
(en grand, en bas de page) $A^{-1}=\dfrac{1}{\det(A)}\times coef(A)^T$ ; $Adj(A)$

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

## L5 p. 6
Corollaire 3. (condition suffisante de diagonalisabilité)

Si $\chi_f(X)$ est scindé à racines simples alors $f$ est diagonalisable.

Autrement dit, si $f$ admet $n = \dim(E)$ valeurs propres **distinctes** alors $f$ est diagonalisable.

Définition 5. (matrice carrée diagonalisable) Soit $A \in M_n(\mathbb{K})$.

$A$ est dite diagonalisable dans $\mathbb{K}$ ssi $A$ est semblable à une matrice diagonale de $M_n(\mathbb{K})$ :
il existe $P \in M_n(\mathbb{K})$ inversible et $D \in M_n(\mathbb{K})$ diagonale telles que $A = PDP^{-1}$.

Remarque : $A$ est diagonalisable ssi $f \in \mathcal{L}(\mathbb{K}^n)$ canoniquement associé à $A$ est diagonalisable. Dans ce cas, les coefficients diagonaux de $D = diag(\lambda_1, \cdots, \lambda_n)$ semblable à $A$ sont les valeurs propres de $A$ comptées avec multiplicité et les colonnes $(C_1, \cdots, C_n)$ de $P$ forment une base de $\mathbb{K}^n$ de vecteurs propres de $A$ associés à $\lambda_1, \cdots, \lambda_n$ respectivement. Les résultats concernant la diagonalisabilité de $f$ s'appliquent naturellement à $A$.

Exercice 7. Les matrices suivantes sont-elles diagonalisables dans $\mathbb{R}$ ? Sont-elles semblables ?
$$A = \begin{pmatrix}5&-4&2\\4&-3&2\\2&-2&2\end{pmatrix}, \quad B = \begin{pmatrix}1&-1&1\\-2&1&1\\-2&0&2\end{pmatrix}.$$

Application : (quelques cas particuliers, à savoir)

1. Si $rg(A) = 1$ et $tr(A) = \lambda \neq 0$ alors on a :
   $A$ est diagonalisable de valeurs propres 0 de multiplicité $n-1$ et $\lambda$ de multiplicité 1.
2. Si $A$ admet une **unique** valeur propre $\lambda$ alors on a : $A$ est diagonalisable ssi $A = \lambda I_n$.
3. Si $A$ est diagonalisable alors $A^k$ $(k \in \mathbb{N})$, $A^T$ et $A^{-1}$ (si $A$ inversible) le sont aussi.

Exercice 8. Les matrices suivantes sont-elles diagonalisables dans $\mathbb{R}$ ? Si oui, les diagonaliser.
$$N = \begin{pmatrix}0&1\\0&0\end{pmatrix}, \quad M = \begin{pmatrix}0&1&0\\-1&0&1\\0&-1&0\end{pmatrix} \quad J = \begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}, \quad K = \begin{pmatrix}6&5&5\\5&6&5\\5&5&6\end{pmatrix}.$$

## L5 p. 7
Maths en PT*                                                                              Année 2026 - 2027



Point méthode : Pour diagonaliser une matrice, on peut :

      1. Calculer et factoriser le polynôme caractéristique χA (X) :
         si χA (X) n’est pas scindé : A n’est pas diagonalisable ;

      2. Si χA (X) est scindé à racines simples : A est diagonalisable ;
         on cherche un vecteur propre associé à chaque valeur propre λ en résolvant AX = λX ;
         on forme ainsi la matrice P avec une base de vecteurs propres ; $D = P^{-1}AP$ est diagonale
         de coefficients diagonaux les valeurs propres associées aux colonnes de P respectivement ;

      3. Si χA (X) est scindé et il existe λ ∈ Sp(A) tel que dim(Eλ (A)) = n − rg(λIn − A) ̸= mλ :
         A n’est pas diagonalisable ;

      4. Si χA (X) est scindé et ∀λ ∈ Sp(A), dim(Eλ (A)) = n − rg(λIn − A) = mλ :
         A est diagonalisable ; on cherche une base de chaque Eλ (A) en résolvant AX = λX ;
         comme en 2., on forme P par concaténation des bases des Eλ (A), λ ∈ Sp(A) ; on conclut.

      5. Si $A = PDP^{-1}$, avec $D = diag(\lambda_1, \ldots, \lambda_n)$, alors $\forall k \in \mathbb{N}$, $A^k = PD^kP^{-1}$,
         avec $D^k = diag(\lambda_1^k, \ldots, \lambda_n^k)$ ; ainsi $A^k$ est diagonalisable dans la même base que $A$.




2.2    Trigonalisation d’un endomorphisme



Définition 6. (endomorphisme trigonalisable)

      On dit que f est trigonalisable ssi il existe une base B de E telle que MatB (f ) est triangulaire.




Théorème 6. (condition nécessaire et suffisante de trigonalisabilité)

      f est trigonalisable ssi son polynôme caractéristique χf (X) est scindé.

      En particulier, si E est un C-e.v. alors f ∈ L (E) est trigonalisable.




Propriété 3. (des endomorphismes trigonalisables)

      Si f ∈ L (E) est trigonalisable alors f admet n valeurs propres λ1 , . . . , λn comptées avec

      multiplicité et on a :   tr(f ) = λ1 + · · · + λn et det(f ) = λ1 × · · · × λn .



Lycée Jean Perrin                                 Page 7/8                                           Marseille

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

## L6 p. 10
**Mini-exercices.**
1. Calculer le polynôme caractéristique des matrices suivantes, et en déduire leurs valeurs propres :
$A=\begin{pmatrix}2&3\\7&4\end{pmatrix}$, $B=\begin{pmatrix}-6&3&-7\\5&0&5\\5&-1&6\end{pmatrix}$, $C=\begin{pmatrix}-3&-1&0&0\\1&-3&0&0\\0&0&-1&2\\0&0&5&2\end{pmatrix}$.
2. Calculer, à la main, les coefficients du polynôme caractéristique d'une matrice $A$ de taille $3\times3$ : $A=\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{pmatrix}$.
3. Trouver plusieurs matrices de taille $2\times2$ dont la somme des valeurs propres fait $6$ et le produit des valeurs propres fait $2$.
4. Trouver une matrice, ni diagonale ni triangulaire, dont le polynôme caractéristique est $(X-1)^2(X^2+X+1)$. Trouver une matrice, ni diagonale ni triangulaire, dont l'ensemble des valeurs propres est $\{0,1,-1,\mathrm{i},-\mathrm{i}\}$.

## 3. Diagonaliser à la main

Nous avons vu qu'une matrice $A$ et une matrice semblable $P^{-1}AP$ ont le même polynôme caractéristique, donc les mêmes valeurs propres. Nous allons voir un critère simple (mais pas le plus général) pour obtenir une matrice $P^{-1}AP$ qui est diagonale, les coefficients diagonaux étant les valeurs propres de $A$.

### 3.1. Matrice diagonalisable

**Définition 3.**
Soit $A\in M_n(\mathbb{K})$. On dit que $A$ est **diagonalisable** sur $\mathbb{K}$ s'il existe une matrice $P\in M_n(\mathbb{K})$ inversible telle que $P^{-1}AP$ soit une matrice diagonale.

Il y a beaucoup d'intérêt à se ramener à une matrice diagonale. Voici juste une application.

**Exemple 14.**
Soient
$$A=\begin{pmatrix}1&2\\3&-4\end{pmatrix}\qquad P=\begin{pmatrix}1&1\\-3&\frac12\end{pmatrix}\qquad P^{-1}=\begin{pmatrix}\frac17&-\frac27\\\frac67&\frac27\end{pmatrix}.$$
Alors
$$D=P^{-1}AP=\begin{pmatrix}-5&0\\0&2\end{pmatrix}\qquad\text{donc}\qquad D^k=\begin{pmatrix}(-5)^k&0\\0&2^k\end{pmatrix}.$$
La matrice $D$ étant diagonale, la matrice $A$ est diagonalisable. Calculons maintenant $A^k$.
Comme $D=P^{-1}AP$ alors $A=PDP^{-1}$, donc
$$A^k=(PDP^{-1})^k=\underbrace{(PDP^{-1})(PDP^{-1})\cdots(PDP^{-1})}_{k\text{ occurrences}}=PD^kP^{-1}.$$
D'où
$$A^k=\begin{pmatrix}\frac67\times2^k+\frac17\times(-5)^k&\frac27\times2^k-\frac27\times(-5)^k\\\frac37\times2^k-\frac37\times(-5)^k&\frac17\times2^k+\frac67\times(-5)^k\end{pmatrix}.$$

### 3.2. Un critère pour diagonaliser

Comment trouver cette matrice $P$ qui permet de diagonaliser ?
Nous allons donner une méthode sous l'hypothèse que la matrice admette $n$ valeurs propres distinctes. Nous verrons des critères plus puissants dans les chapitres suivants.

## L6 p. 11
**Proposition 6.**
Soit $A\in M_n(\mathbb{K})$ une matrice. Supposons que $A$ admette $n$ valeurs propres distinctes $\lambda_1,\dots,\lambda_n\in\mathbb{K}$. Soient $X_1,\dots,X_n$ des vecteurs propres associés. Alors :
- La matrice $A$ est diagonalisable.
- Si on note $P$ la matrice dont les vecteurs colonnes sont les $(X_1,\dots,X_n)$, alors $D=P^{-1}AP$ est la matrice diagonale formée des valeurs propres de $A$.

*Démonstration.*
- Par le théorème 1, la famille $(X_1,\dots,X_n)$ est une famille libre, car les valeurs propres sont distinctes. Comme cette famille possède $n$ éléments, c'est une base de $\mathbb{K}^n$.
- La matrice $P$ est inversible car ses vecteurs colonnes forment une base de $\mathbb{K}^n$. On pose $D=P^{-1}AP$.
- Notons $(Y_1,\dots,Y_n)$ la base canonique de $\mathbb{K}^n$ : $Y_i=\begin{pmatrix}\vdots\\0\\1\\0\\\vdots\end{pmatrix}$ (où le $1$ est en position $i$). On remarque que la multiplication $MY_i$ renvoie la $i$-ème colonne de la matrice $M$. En particulier, $PY_i=X_i$ et donc $Y_i=P^{-1}X_i$.
Calculons $DY_i$ pour chaque $1\leqslant i\leqslant n$ :
$$\begin{aligned}
DY_i&=(P^{-1}AP)Y_i=(P^{-1}A)PY_i\\
&=(P^{-1}A)X_i=P^{-1}(AX_i)\\
&=P^{-1}(\lambda_iX_i)=\lambda_iP^{-1}X_i\\
&=\lambda_iY_i
\end{aligned}$$
Nous avons utilisé le fait que $X_i$ est un vecteur propre associé à la valeur propre $\lambda_i$. Ainsi on vient de prouver que la $i$-ème colonne de $D$, qui est $DY_i$, est aussi $\lambda_iY_i=\begin{pmatrix}\vdots\\0\\\lambda_i\\0\\\vdots\end{pmatrix}$.
La matrice $D$ est donc bien la matrice diagonale dont les coefficients sont les $\lambda_i$ :
$$D=\begin{pmatrix}\lambda_1&0&\cdots&0\\0&\lambda_2&\ddots&\vdots\\\vdots&\ddots&\ddots&0\\0&\cdots&0&\lambda_n\end{pmatrix}\qquad\square$$

### 3.3. Méthode pour diagonaliser

Soit $A\in M_n(\mathbb{K})$ une matrice carrée $n\times n$. Pour essayer de la diagonaliser :
1. On calcule d'abord son polynôme caractéristique $\chi_A(X)$.
2. On cherche les racines de $\chi_A(X)$ : ce sont les valeurs propres de $A$.

*On suppose ici que l'on a trouvé $n$ valeurs propres distinctes : $\lambda_1,\dots,\lambda_n$.*

3. Pour chaque valeur propre $\lambda_i$ de $A$, on cherche un vecteur propre $X_i$.
4. Soit $P$ la matrice dont les vecteurs colonnes sont les $(X_1,\dots,X_n)$. Alors $D=P^{-1}AP$ est la matrice diagonale :
$$D=\begin{pmatrix}\lambda_1&0&\cdots&0\\0&\lambda_2&\ddots&\vdots\\\vdots&\ddots&\ddots&0\\0&\cdots&0&\lambda_n\end{pmatrix}$$

## L6 p. 12
### 3.4. Exemples

**Exemple 15.**
Diagonalisons la matrice
$$A=\begin{pmatrix}4&-2\\1&1\end{pmatrix}.$$
1. Pour cela, on détermine ses valeurs propres :
$$\det(A-\lambda I)=\begin{vmatrix}4-\lambda&-2\\1&1-\lambda\end{vmatrix}=(4-\lambda)(1-\lambda)+2=\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3).$$
2. Ainsi, la matrice $A$ admet deux valeurs propres distinctes, qui sont $\lambda_1=2$ et $\lambda_2=3$. Par la proposition 6, elle est diagonalisable.
3. Déterminons une base de vecteurs propres. Tout d'abord pour $\lambda_1=2$ :
$$\begin{pmatrix}4&-2\\1&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}2x\\2y\end{pmatrix}\iff x=y,$$
d'où le vecteur propre $X_1=\binom11$ associé à la valeur propre $\lambda_1=2$. Pour la valeur propre $\lambda_2=3$ :
$$\begin{pmatrix}4&-2\\1&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}3x\\3y\end{pmatrix}\iff x=2y,$$
d'où le vecteur propre $X_2=\binom21$ associé à la valeur propre $\lambda_2=3$.
4. Dans la base $(X_1,X_2)$, la matrice s'écrit
$$D=\begin{pmatrix}2&0\\0&3\end{pmatrix}.$$
Plus précisément $D=P^{-1}AP$, où
$$P=\begin{pmatrix}1&2\\1&1\end{pmatrix}\qquad\text{et}\qquad P^{-1}=\begin{pmatrix}-1&2\\1&-1\end{pmatrix}.$$

**Exemple 16.**
Soit
$$A=\begin{pmatrix}1&0&0\\5&-4&0\\6&-6&2\end{pmatrix}.$$
Démontrons que $A$ est diagonalisable et trouvons une matrice $P$ telle que $P^{-1}AP$ soit diagonale.
1. Commençons par calculer le polynôme caractéristique de $A$ :
$$\chi_A(X)=\begin{vmatrix}1-X&0&0\\5&-4-X&0\\6&-6&2-X\end{vmatrix}=-(X-1)(X+4)(X-2)$$
2. Les racines du polynôme caractéristique, et donc les valeurs propres de $A$, sont les réels $\lambda_1=1$, $\lambda_2=-4$ et $\lambda_3=2$. Il y a trois valeurs propres distinctes, et donc par la proposition 6, la matrice est diagonalisable.
3. Déterminons des vecteurs propres associés. Par exemple, pour $\lambda_2=-4$ :
$$\begin{pmatrix}1&0&0\\5&-4&0\\6&-6&2\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}-4x\\-4y\\-4z\end{pmatrix}\iff\begin{cases}5x=0\\5x=0\\6x-6y+6z=0\end{cases}\iff\begin{cases}x=0\\y=z\end{cases}$$
L'ensemble des solutions est donc $\left\{\begin{pmatrix}0\\t\\t\end{pmatrix}\mid t\in\mathbb{R}\right\}$. D'où le vecteur propre $X_2=\begin{pmatrix}0\\1\\1\end{pmatrix}$ associé à la valeur propre $\lambda_2=-4$.

## L6 p. 13
De même, on trouve $X_1$ (associé à $\lambda_1=1$) et $X_3$ (associé à $\lambda_3=2$) :
$$X_1=\begin{pmatrix}1\\1\\0\end{pmatrix}\qquad X_2=\begin{pmatrix}0\\1\\1\end{pmatrix}\qquad X_3=\begin{pmatrix}0\\0\\1\end{pmatrix}$$
4. La base $(X_1,X_2,X_3)$ diagonalise la matrice $A$, c'est-à-dire $D=P^{-1}AP$ avec
$$D=\begin{pmatrix}1&0&0\\0&-4&0\\0&0&2\end{pmatrix}\quad\text{et}\quad P=\begin{pmatrix}1&0&0\\1&1&0\\0&1&1\end{pmatrix}\quad P^{-1}=\begin{pmatrix}1&0&0\\-1&1&0\\1&-1&1\end{pmatrix}.$$

**Mini-exercices.**
1. Soit $A=\begin{pmatrix}-4&5&0\\0&1&0\\-7&7&3\end{pmatrix}$. Calculer les valeurs propres de $A$. Trouver un vecteur propre pour chaque valeur propre. Trouver une matrice $P$ telle que $D=P^{-1}AP$ soit une matrice diagonale. Calculer $P^{-1}$. Calculer $D^k$ ($k\in\mathbb{N}$). En déduire $A^k$.
2. Même exercice avec $A=\begin{pmatrix}1&-2&0&0\\-1&1&0&0\\0&0&1&-3\\0&0&-3&1\end{pmatrix}$.
3. Dans le cas d'une matrice $A\in M_n(\mathbb{K})$ ayant $n$ valeurs propres distinctes, donner une nouvelle preuve des assertions : « La somme des valeurs propres vaut $\operatorname{tr}A$. » et « Le produit des valeurs propres vaut $\det A$. »
4. Soit $T$ une matrice triangulaire, non diagonale, dont les coefficients sur la diagonale sont tous $1$. Montrer qu'elle n'est pas diagonalisable. Indications : (a) Quelles sont les valeurs propres de $T$ ? (b) Si $T$ était diagonalisable en une matrice $D$, que vaudrait $D$ ? (c) À quoi pourrait être semblable cette matrice $D$ ?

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

## L7 p. 15
En effet :
• son polynôme caractéristique est $\chi_A(X)=(-1)^n(X^n-1)$ (voir le chapitre « Valeurs propres, vecteurs propres », section « Matrice compagnon »),
• les valeurs propres sont les racines $n$-ièmes de l’unité :
$$1, e^{\mathrm{i}\frac{2\pi}{n}},\dots, e^{\mathrm{i}\frac{2(n-1)\pi}{n}}$$
• les racines sont simples,
• le polynôme caractéristique est bien sûr scindé sur $\mathbb{C}$,
• par le corollaire 2, la matrice $A$ est donc diagonalisable.
Exercice : Trouver une base de vecteurs propres.

Exemple 18.
Soit $n\geqslant2$. Soit la matrice
$$A=\begin{pmatrix}0&1&0&\cdots&0\\\vdots&\ddots&\ddots&\ddots&\vdots\\\vdots&&\ddots&\ddots&0\\\vdots&&&\ddots&1\\0&\cdots&\cdots&\cdots&0\end{pmatrix}\in M_n(\mathbb{K})$$
définie par des 1 au-dessus de la diagonale. Cette matrice n’est jamais diagonalisable ! En effet :
• Le polynôme caractéristique de $A$ est $\chi_A(X)=(-1)^nX^n$ (la matrice est triangulaire, de diagonale nulle). Donc $\lambda=0$ est la seule valeur propre et $m(0)=n$.
• Par contre, $E_0=\mathrm{Ker}(A-\lambda I_n)=\mathrm{Ker}A$ est de dimension $\dim\mathrm{Ker}A<n$ car $A$ n’est pas la matrice nulle.
• Comme $\dim E_0<m(0)$ alors, par le théorème 2, $A$ n’est pas diagonalisable.

3.5. Diagonaliser
Diagonaliser une matrice $A\in M_n(\mathbb{K})$ signifie trouver, si elles existent, $P\in M_n(\mathbb{K})$ inversible et $D\in M_n(\mathbb{K})$ diagonale telles que
$$A=PDP^{-1}.$$

Soit $A\in M_n(\mathbb{K})$ une matrice carrée $n\times n$. Pour la diagonaliser :
1. On calcule d’abord son polynôme caractéristique $\chi_A(X)$.
2. On cherche les racines de $\chi_A(X)$ : ce sont les valeurs propres de $A$. Si $\chi_A(X)$ n’est pas scindé sur $\mathbb{K}$, alors $A$ n’est pas diagonalisable.
3. Pour chaque valeur propre $\lambda$ de $A$, on cherche une base de $\mathrm{Ker}(A-\lambda I_n)$, c’est-à-dire on cherche une base de l’espace des solutions du système $AX=\lambda X$.
4. Si, pour toute valeur propre $\lambda$ de $A$, $\dim\mathrm{Ker}(A-\lambda I_n)=m(\lambda)$, alors $A$ est diagonalisable. Sinon elle n’est pas diagonalisable.
5. Dans le cas diagonalisable, la réunion des bases des sous-espaces propres forme une base de vecteurs propres. Ainsi, si $P$ est la matrice dont les vecteurs colonnes sont ces vecteurs propres, alors $D=P^{-1}AP$ est une matrice diagonale dont les éléments diagonaux sont les valeurs propres $\lambda$ de $A$, chacune apparaissant $m(\lambda)$ fois.

## L7 p. 16
On renvoie une dernière fois au chapitre « Valeurs propres, vecteurs propres » pour des exemples de diagonalisation.

Exemple 19.
Soit
$$A=\begin{pmatrix}1&0&0\\0&1&0\\1&-1&2\end{pmatrix}.$$
Démontrons que $A$ est diagonalisable sur $\mathbb{R}$ et trouvons une matrice $P$ telle que $P^{-1}AP$ soit diagonale.
1. Commençons par calculer le polynôme caractéristique de $A$ :
$$\chi_A(X)=\det(A-XI_3)=\begin{vmatrix}1-X&0&0\\0&1-X&0\\1&-1&2-X\end{vmatrix}=(1-X)^2(2-X)$$
2. Les racines du polynôme caractéristique sont les réels 1 avec la multiplicité $m(1)=2$, et 2 avec la multiplicité $m(2)=1$. On remarque de plus que le polynôme est scindé sur $\mathbb{R}$.
3. Déterminons les sous-espaces propres associés.
• Soit $E_1$ le sous-espace propre associé à la valeur propre double 1 : $E_1=\mathrm{Ker}(A-I_3)=\{X\in\mathbb{R}^3\mid A\cdot X=X\}$. Si on note $X=\begin{pmatrix}x\\y\\z\end{pmatrix}$ alors :
$$X\in E_1\iff AX=X\iff\begin{cases}x=x\\y=y\\x-y+2z=z\end{cases}\iff x-y+z=0$$
$E_1=\left\{\begin{pmatrix}x\\y\\-x+y\end{pmatrix}\mid x\in\mathbb{R},y\in\mathbb{R}\right\}$ est donc un plan vectoriel dont, par exemple, les vecteurs $X_1=\begin{pmatrix}1\\0\\-1\end{pmatrix}$ et $X_2=\begin{pmatrix}0\\1\\1\end{pmatrix}$ forment une base.
• Soit $E_2$ le sous-espace propre associé à la valeur propre simple 2 : $E_2=\mathrm{Ker}(A-2I_3)=\{X\in\mathbb{R}^3\mid A\cdot X=2X\}$. Alors :
$$X\in E_2\iff AX=2X\iff\begin{cases}x=2x\\y=2y\\x-y+2z=2z\end{cases}\iff x=0 \text{ et } y=0$$
$E_2=\left\{\begin{pmatrix}0\\0\\z\end{pmatrix}\mid z\in\mathbb{R}\right\}$ est donc une droite vectorielle, dont le vecteur $X_3=\begin{pmatrix}0\\0\\1\end{pmatrix}$ est une base.
4. Les dimensions des sous-espaces propres sont égales aux multiplicités des valeurs propres correspondantes : $\dim E_1=2=m(1)$, $\dim E_2=1=m(2)$. La matrice $A$ est donc diagonalisable.
5. Dans la base $(X_1,X_2,X_3)$, l’endomorphisme représenté par $A$ (dans la base canonique) a pour matrice
$$D=\begin{pmatrix}1&0&0\\0&1&0\\0&0&2\end{pmatrix}.$$
Autrement dit, si on note $P$ la matrice de passage dont les vecteurs colonnes sont $X_1$, $X_2$ et $X_3$, c’est-à-dire
$$P=\begin{pmatrix}1&0&0\\0&1&0\\-1&1&1\end{pmatrix},$$
alors $P^{-1}AP=D$.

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

## L8 p. 12
▷ *Recherche de la dimension de $E_1(A)=\ker(A-I_3)$.* On a :
$$\mathrm{rg}(A-I_3)=\mathrm{rg}\begin{pmatrix}-1&1&1\\1&1&-1\\-1&1&1\end{pmatrix}=\mathrm{rg}\begin{pmatrix}-1&1&1\\0&2&0\\0&0&0\end{pmatrix}=2.\quad\begin{pmatrix}L_2\leftarrow L_2+L_1\\L_3\leftarrow L_3-L_1\end{pmatrix}$$
D'après le théorème du rang, on a : $\dim(\ker(A-I_3))=3-2=1\neq m_1(A)=2$.
▷ La matrice $A$ n'est pas diagonalisable.

## Comment diagonaliser une matrice $A\in\mathcal{M}_n(\mathbb{K})$

**Méthode 3.6** — On doit déterminer une matrice inversible $P$ telle que la matrice $P^{-1}AP$ soit diagonale, pour cela :
▶ on détermine une base de chaque sous-espace propre de $A$ ;
▶ on obtient ainsi une base de $\mathcal{M}_{n,1}(\mathbb{K})$, $(X_1,\dots,X_n)$, formée de vecteurs propres de $A$ ;
▶ on définit $P$ comme étant la matrice de $\mathcal{M}_n(\mathbb{K})$ ayant pour $j^{\text{ième}}$ colonne $X_j$.
▶ On a alors : $P^{-1}AP=\mathrm{diag}(\lambda_1,\dots,\lambda_n)$, si $X_i$ est associé à la valeur propre $\lambda_i$.

**Mise en œuvre : exercice 3.11**, **exercice 3.12**, **exercice 3.17**, **exercice 3.25** et **exercice 3.26**.

**Exemple 3.7** – Justifier que la matrice $A=\begin{pmatrix}5&2&4\\12&3&8\\-12&-4&-9\end{pmatrix}$ est diagonalisable, puis la diagonaliser.
▷ On détermine le polynôme caractéristique de $A$ :
$$\chi_A(X)=\begin{vmatrix}X-5&-2&-4\\-12&X-3&-8\\12&4&X+9\end{vmatrix}\qquad L_3\longleftarrow L_3+L_2$$
$$\chi_A(X)=(X+1)\begin{vmatrix}X-5&-2&-4\\-12&X-3&-8\\0&1&1\end{vmatrix}\qquad C_2\longleftarrow C_2-C_3$$
$$\chi_A(X)=(X+1)\begin{vmatrix}X-5&2&-4\\-12&X+5&-8\\0&0&1\end{vmatrix}$$
$$\chi_A(X)=(X+1)\bigl((X-5)(X+5)+24\bigr)=(X+1)(X^2-1)$$
$$\chi_A(X)=(X-1)(X+1)^2.$$
▷ $\chi_A$ est scindé sur $\mathbb{R}$. Les valeurs propres de $A$ sont $1$ et $-1$ avec : $m_1(A)=1$ et $m_{-1}(A)=2$.
▷ Puisque $m_1(A)=1$, on sait que $E_1(A)$ est de dimension 1 (**théorème 3.8**).
▷ *Recherche de la dimension de $E_{-1}(A)=\ker(A+I_3)$.* On a
$$\mathrm{rg}(A+I_3)=\mathrm{rg}\begin{pmatrix}6&2&4\\12&4&8\\-12&-4&-8\end{pmatrix}=1\ ;$$

## L8 p. 13
en effet toutes les colonnes sont proportionnelles.
D'après le théorème du rang, on a : $\dim E_{-1}(A)=3-1=2$.
▷ Le **théorème 3.14** nous permet d'affirmer que la matrice $A$ est diagonalisable.
▷ *Recherche d'une base de $E_{-1}(A)$.* On a :
$$X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in E_{-1}(A)\iff(A+I_3)X=0\iff 3x+y+2z=0.$$
Les matrices $X_1$ et $X_2$ définies par
$$X_1=\begin{pmatrix}1\\-3\\0\end{pmatrix}\quad\text{et}\quad X_2=\begin{pmatrix}0\\2\\-1\end{pmatrix}$$
appartiennent à $E_{-1}(A)$ et sont linéairement indépendantes : $(X_1,X_2)$ est une base de $E_{-1}(A)$.
▷ *Recherche d'une base de $E_1(A)$.* On a :
$$X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in E_1(A)\iff(A-I_3)X=0\iff\begin{cases}2x+y+2z=0\\6x+y+4z=0\\-6x-2y-5z=0\end{cases}$$
$$\overset{L_3\leftarrow L_3+L_2}{\iff}\begin{cases}2x+y+2z=0\\6x+y+4z=0\\y+z=0\end{cases}\iff\begin{cases}2x+z=0\\y+z=0\end{cases}.$$
Le vecteur $X_3=\begin{pmatrix}1\\2\\-2\end{pmatrix}$ dirige la droite $E_1(A)$.
▷ Soit $P=\begin{pmatrix}1&0&1\\-3&2&2\\0&-1&-2\end{pmatrix}$, on sait que $P$ est inversible et vérifie : $P^{-1}AP=\mathrm{diag}(-1,-1,1)$.

## Comment prouver qu'une matrice $A\in\mathcal{M}_n(\mathbb{K})$ est trigonalisable

**Méthode 3.7** — On applique le **théorème 3.20**, pour cela :
▶ on calcule le polynôme caractéristique de $A$ ;
▶ on vérifie qu'il est scindé sur $\mathbb{K}$.

**Mise en œuvre : exercice 3.13** et **exercice 3.28**.

**Exemple 3.8** – Soit $a\in\mathbb{R}$ et $A=\begin{pmatrix}3&a\\2&1\end{pmatrix}$. Déterminer la valeur de $a$ telle que $A$ soit uniquement trigonalisable sur $\mathbb{R}$, non diagonalisable (sur $\mathbb{R}$ et sur $\mathbb{C}$).
On a $\chi_A(X)=X^2-4X+3-2a=(X-2)^2-(1+2a)$. Plusieurs cas se présentent suivant les valeurs de $1+2a$.

## L9 p. 18
## III Diagonalisation
Dans cette section, $u \in \mathcal{L}(E)$ où $E$ est supposé de dimension finie $n$, et $A \in \mathcal{M}_n(\mathbb{K})$.

### 1 Définitions et premières propriétés

**Définition 7**
- L'endomorphisme $u$ est dit **diagonalisable** s'il existe une base de $E$ dans laquelle la matrice de $u$ est diagonale.
  Une telle base s'appelle une **base de diagonalisation** de $u$.
- La matrice $A$ est dite **diagonalisable** si elle est semblable à une matrice diagonale, c'est-à-dire s'il existe $D$ diagonale et $P$ inversible telles que $A = PDP^{-1}$.

**Reformulation** Autrement dit, $u$ est diagonalisable si, et seulement s'il existe une base de $E$ constituée de vecteurs propres de $u$.

**Proposition 23**
Soit $A$ une matrice représentant un endomorphisme $u$.
Alors $A$ est diagonalisable si, et seulement si, $u$ est diagonalisable.

**Démonstration.** Supposons que $A$ soit la matrice de $u$ dans une certaine base $\mathcal{B}$ de $E$.
- Si $u$ est diagonalisable, il existe une base $\mathcal{B}'$ de $E$ dans laquelle la matrice $D$ de $u$ est diagonale et donc les matrices $A$ et $D$ sont semblables comme matrices d'un même endomorphisme.
- Supposons $A$ diagonalisable et prenons une matrice $D$ diagonale et une matrice $P$ inversible telles que $A = PDP^{-1}$. Considérons alors la base $\mathcal{B}'$ de $E$ telle que $\mathrm{Mat}_{\mathcal{B}}(\mathcal{B}') = P$. Les formules de changement de base nous disent que la matrice de $u$ dans $\mathcal{B}'$ est $P^{-1}AP$, c'est-à-dire $D$. Donc $u$ est diagonalisable. □

**Corollaire 24**
La matrice $A$ est diagonalisable si, et seulement si, son endomorphisme canoniquement associé est diagonalisable.

**Terminologie**
- **Diagonaliser** un endomorphisme $u$ de $E$ signifie trouver une base de $E$ dans laquelle la matrice de $u$ est diagonale, c'est-à-dire une base de $E$ constituée de vecteurs propres pour $u$.
- **Diagonaliser** une matrice signifie diagonaliser son endomorphisme canoniquement associé, ce qui revient à trouver une matrice $D$ diagonale et une matrice $P$ inversible telles que $A = PDP^{-1}$.

**Ex. 23.** Une matrice est diagonalisable si, et seulement si, sa transposée est diagonalisable.
En effet, si $A$ est diagonalisable, il existe $P$ inversible et $D$ diagonale telles que $A = PDP^{-1}$.
Alors, les égalités $A^T = (P^{-1})^T D^T P^T = (P^T)^{-1}D^T P^T$ montrent que $A^T$ est semblable à la matrice diagonale $D^T = D$, donc est également diagonalisable.
La réciproque s'obtient en appliquant ce qui précède à la matrice $A^T$.

## L9 p. 19
**Point méthode** Soit $A \in \mathcal{M}_n(\mathbb{K})$ diagonalisable et $(E_1, \ldots, E_n)$ une base de $\mathbb{K}^n$ constituée de vecteurs propres de $A$ associés aux valeurs propres $\lambda_1, \ldots, \lambda_n$.
Si l'on pose $P$ la matrice dont les colonnes sont $E_1, \ldots, E_n$, alors :
$$A = PDP^{-1} \quad\text{où}\quad D = \mathrm{Diag}(\lambda_1, \ldots, \lambda_n).$$

**Ex. 24.** Diagonalisons la matrice $A = \begin{pmatrix} 1 & 2 \\ -1 & 4 \end{pmatrix}$. Son polynôme caractéristique est :
$$\chi_A = X^2 - \mathrm{tr}(A)X + \det(A) = X^2 - 5X + 6 = (X-2)(X-3) \quad\text{donc}\quad \mathrm{Sp}(A) = \{2, 3\}.$$
- Comme les colonnes de $A - 2I_2 = \begin{pmatrix} -1 & 2 \\ -1 & 2 \end{pmatrix}$ vérifient la relation linéaire $2C_1 + C_2 = 0$, un vecteur propre associé à la valeur propre $2$ est $U = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$.
- De même $A - 3I_2 = \begin{pmatrix} -2 & 2 \\ -1 & 1 \end{pmatrix}$, et $V = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ est un vecteur propre associé à la valeur propre $3$.

La famille $(U, V)$ est libre puisque ce sont des vecteurs propres associés à des valeurs propres différentes, donc $A = PDP^{-1}$, avec $D = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ et $P = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$.

**Proposition 25**
Si $E$ est de dimension $n$ et si $u \in \mathcal{L}(E)$ possède $n$ valeurs propres distinctes, alors $u$ est diagonalisable et chaque sous-espace propre est de dimension $1$.
De même, si $A \in \mathcal{M}_n(\mathbb{K})$ possède $n$ valeurs propres distinctes, alors $A$ est diagonalisable et chaque sous-espace propre est de dimension $1$. (Démonstration page 124)

**Ex. 25.** La matrice $A = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 4 & 5 \\ 0 & 0 & 6 \end{pmatrix}$ est diagonalisable. En effet, son polynôme caractéristique est $(X-1)(X-4)(X-6)$, donc $A$ admet trois valeurs propres distinctes.

**Attention** Il ne s'agit bien que d'une *condition suffisante* pour que $u$ soit diagonalisable. La proposition suivante donne une caractérisation qui peut être utile dans le cas où le nombre de valeurs propres est strictement inférieur à la dimension de $E$.

**Proposition 26**
Les propriétés suivantes sont équivalentes :
- (i) l'endomorphisme $u$ est diagonalisable,
- (ii) $\displaystyle\bigoplus_{\lambda\in\mathrm{Sp}(u)} E_\lambda(u) = E$,
- (iii) $\displaystyle\sum_{\lambda\in\mathrm{Sp}(u)} \dim E_\lambda(u) = \dim E$.

(Démonstration page 124)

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

## L9 p. 21
Le sous-espace propre associé à la valeur propre $0$ est de dimension $4 - 2 = 2$ puisque $u$ est de rang $2$.
- Si $k^2 + 12 \neq 0$, le trinôme $X^2 - kX - 3$ a deux racines $\lambda_1$ et $\lambda_2$ distinctes non nulles. Les sous-espaces propres associés étant de dimension supérieure ou égale à $1$, la matrice $A$ est diagonalisable puisque la somme des dimensions des sous-espaces propres est supérieure ou égale à $4$.
- Si $k^2 + 12 = 0$, i.e. si $k = \pm 2i\sqrt{3}$, le trinôme $X^2 - kX - 3$ a une seule racine $\lambda = \dfrac{k}{2}$.
  Le sous-espace propre est obtenu en résolvant :
$$\begin{cases} -\lambda x + y = 0 \\ x + (k - \lambda)y + z + t = 0 \\ y - \lambda z = 0 \\ y - \lambda t = 0. \end{cases}$$
  Il est de dimension $1$, engendré par $\begin{pmatrix} 1 \\ \lambda \\ 1 \\ 1 \end{pmatrix}$. La dimension de la somme des sous-espaces propres valant $3$, la matrice $A$ n'est pas diagonalisable.

**Remarque** Si $E$ est somme de sous-espaces vectoriels stables $E_1, \ldots, E_p$ sur chacun desquels $u$ induit une homothétie, alors $u$ est diagonalisable.
En effet, en prenant dans chaque $E_i$ des vecteurs en constituant une base, on obtient une famille génératrice de $E$, constituée de vecteurs propres, de laquelle on peut extraire une base de $E$.

**Ex. 31.** Si $p$ est un projecteur de $E$, on sait que l'on a $E = E_0(p) \oplus E_1(p)$, avec $p_{E_0(p)} = 0$ et $p_{E_1(p)} = \mathrm{Id}_{E_1(p)}$, donc $p$ est diagonalisable.
De même, toute symétrie $s$ de $E$ est diagonalisable puisque $E = E_1(s) \oplus E_{-1}(s)$.

**Ex. 32.** Soit $f \in \mathcal{L}\big(\mathcal{M}_n(\mathbb{K})\big)$ défini par $f(A) = A + \mathrm{tr}(A)I_n$.
- Considérons l'hyperplan $H$ noyau de la forme linéaire trace. On a immédiatement $f_{|H} = \mathrm{Id}_H$.
- D'autre part, $f(I_n) = (n+1)I_n$, donc la droite $D = \mathrm{Vect}(I_n)$ est stable par l'endomorphisme $f$ et $f_{|D} = (n+1)\,\mathrm{Id}_D$.

Comme $\mathcal{M}_n(\mathbb{K}) = D + H$, l'endomorphisme $f$ est diagonalisable.

### 2 Utilisation du polynôme caractéristique
Les valeurs propres étant les racines du polynôme caractéristique, la proposition 25 de la page 110 se réécrit :

**Proposition 28**
Si le polynôme caractéristique de $u$ (respectivement de $A$) est scindé à racines simples, alors $u$ (respectivement $A$) est diagonalisable.

**Terminologie** Un polynôme scindé à racines simples est dit aussi **simplement scindé**.

## L9 p. 22
**Attention** Il faut bien noter que le résultat précédent ne fournit qu'une condition *suffisante* pour que $u$ soit diagonalisable comme le montre, par exemple, le cas d'une homothétie.
Le théorème qui suit donne une condition nécessaire et suffisante.

**Théorème 29**
Pour que $u$ soit diagonalisable, il faut et il suffit qu'il vérifie les deux conditions suivantes :
- son polynôme caractéristique $\chi_u$ est scindé sur $\mathbb{K}$ ;
- pour toute valeur propre de $u$, la dimension du sous-espace propre associé est égale à l'ordre de multiplicité de cette valeur propre, c'est-à-dire :
$$\forall \lambda \in \mathrm{Sp}(u)\quad \dim E_\lambda(u) = m(\lambda).$$

On a le même résultat pour une matrice $A \in \mathcal{M}_n(\mathbb{K})$. (Démonstration page 124)

**Principe de démonstration.** On écrit $\chi_u = Q\prod_{\lambda\in\mathrm{Sp}(u)}(X - \lambda)^{m(\lambda)}$, où $Q$ n'a pas de racine dans $\mathbb{K}$ et l'on utilise le fait que $\dim E_\lambda(u) \leqslant m(\lambda)$, pour tout $\lambda \in \mathrm{Sp}(u)$.

**Remarque** Si $\lambda$ est valeur propre simple, on a toujours $\dim E_\lambda(u) = m(\lambda)$ car :
$$E_\lambda(u) \neq \{0\} \quad\text{et}\quad \dim E_\lambda(u) \leqslant m(\lambda) = 1.$$
Dans la caractérisation précédente, on peut donc se limiter aux sous-espaces propres associés à des valeurs propres multiples.

**Point méthode** Pour savoir si un endomorphisme $u$ est diagonalisable, on peut calculer son polynôme caractéristique.
- S'il n'est pas scindé, alors $u$ n'est pas diagonalisable.
- Sinon, pour toute valeur propre multiple, on compare $\dim E_\lambda(u)$ et $m(\lambda)$ (par exemple en calculant le rang de $u - \lambda\,\mathrm{Id}_E$).

**Ex. 33.** Soit $A = \begin{pmatrix} 1 & a & b \\ 0 & 1 & c \\ 0 & 0 & -1 \end{pmatrix} \in \mathcal{M}_3(\mathbb{K})$. Donnons une condition nécessaire et suffisante portant sur $(a, b, c) \in \mathbb{K}^3$ pour que la matrice $A$ soit diagonalisable.
On a $\chi_A = (X-1)^2(X+1)$ ; ainsi $\chi_A$ est scindé, $-1$ est valeur propre simple et $1$ est valeur propre double. La matrice $A$ est diagonalisable si, et seulement si, $\dim E_1(A) = 2$.
En appliquant le théorème du rang, cela équivaut à $\mathrm{rg}(A - I_3) = \dim(\mathbb{K}^3) - 2 = 1$.
Comme $A - I_3 = \begin{pmatrix} 0 & a & b \\ 0 & 0 & c \\ 0 & 0 & -2 \end{pmatrix}$, on a $\mathrm{rg}(A - I_3) = 1$ si, et seulement si, la deuxième colonne est proportionnelle à la dernière, ce qui équivaut à $a = 0$.

## L9 p. 33
**Proposition 25** Supposons que $u$ possède $n$ valeurs propres $\lambda_1, \ldots, \lambda_n$ distinctes.
Pour chaque $i \in [\![1,n]\!]$, il existe un vecteur propre $e_i$ associé à $\lambda_i$, et les vecteurs $e_1, \ldots, e_n$ sont linéairement indépendants puisque ce sont des vecteurs propres associés à des valeurs propres distinctes (cf. corollaire 4 de la page 95). Donc $(e_1, \ldots, e_n)$ est une base de $E$, puisque $\dim E = n$, constituée de vecteurs propres pour $u$, ce qui prouve que $u$ est diagonalisable.
D'autre part, les sous-espaces propres $E_{\lambda_1}(u), \ldots, E_{\lambda_n}(u)$ sont en somme directe, d'après la proposition 3 de la page 95, et chacun est de dimension au moins $1$. On en déduit :
$$n \leqslant \sum_{i=1}^{n}\dim E_{\lambda_i}(u) \leqslant \dim E = n$$
Donc les $E_{\lambda_i}(u)$ sont tous de dimension $1$, ce qui prouve que les sous-espaces propres sont des droites (il n'y a pas d'autre valeur propre d'après le corollaire 6 de la page 96).

**Proposition 26**
- Supposons $(i)$. Puisqu'il existe une base de $E$ constituée de vecteurs propres de $u$, la somme directe $\bigoplus_{\lambda\in\mathrm{Sp}(u)} E_\lambda(u)$ contient une base de $E$, ce qui implique $(ii)$.
- La somme $\bigoplus_{\lambda\in\mathrm{Sp}(u)} E_\lambda(u)$ étant directe d'après la proposition 3 de la page 95, on a :
$$\dim\left(\bigoplus_{\lambda\in\mathrm{Sp}(u)} E_\lambda(u)\right) = \sum_{\lambda\in\mathrm{Sp}(u)}\dim E_\lambda(u).$$
  On en déduit que $(ii) \Rightarrow (iii)$.
- Supposons $(iii)$. En concaténant des bases de chaque sous-espace propre de $u$, on obtient une famille libre de $E$, puisque les sous-espaces propres sont en somme directe (cf. proposition 3 de la page 95). Cette famille libre est constituée de $\dim E$ vecteurs de $E$. Il s'agit ainsi d'une base de $E$ constituée de vecteurs propres de $u$ ; cela prouve $(i)$.

**Théorème 29** Écrivons $\chi_u = Q\prod_{\lambda\in\mathrm{Sp}(u)}(X - \lambda)^{m(\lambda)}$, où $Q$ n'a pas de racine dans $\mathbb{K}$. On a :
$$\sum_{\lambda\in\mathrm{Sp}(u)}\dim E_\lambda(u) \leqslant \sum_{\lambda\in\mathrm{Sp}(u)} m(\lambda) = \dim E - \deg Q.$$
L'endomorphisme $u$ est diagonalisable si, et seulement si, $\sum_{\lambda\in\mathrm{Sp}(u)}\dim E_\lambda(u) = \dim E$ d'après la proposition 26 de la page 110, c'est-à-dire si, et seulement si, $\deg Q = 0$ et $\dim E_\lambda(u) = m(\lambda)$ pour tout $\lambda \in \mathrm{Sp}(u)$, ce qui est la caractérisation annoncée.

**Théorème 30**
- Supposons $u$ diagonalisable et montrons que le polynôme $P = \prod_{\lambda\in\mathrm{Sp}(u)}(X - \lambda)$, qui est scindé à racines simples, est annulateur de $u$. Comme $E = \bigoplus_{\lambda\in\mathrm{Sp}(u)} E_\lambda(u)$ par hypothèse, il suffit de montrer que la restriction de l'endomorphisme $v = \prod_{\lambda\in\mathrm{Sp}(u)}(u - \lambda\,\mathrm{Id}_E)$ à chaque sous-espace propre est nulle. Soit donc $\mu \in \mathrm{Sp}(u)$ et $x \in E_\mu(u)$. On a alors $(u - \mu\,\mathrm{Id}_E)(x) = 0$ et puisque $v = \Big(\prod_{\lambda\neq\mu}(u - \lambda\,\mathrm{Id}_E)\Big)\circ(u - \mu\,\mathrm{Id}_E)$, on en déduit $v(x) = 0$.
