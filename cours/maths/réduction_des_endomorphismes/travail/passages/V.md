# Partie V : lignes du tableau

| R167 | Suites récurrentes d'ordre ℓ : écriture matricielle (matrice compagnon), base de l'espace si ℓ valeurs propres simples | propriété et preuve | L2:p14 | V.B.2 | HP PT/PTSI ; garder L2 ; ERREUR L2 p14 : λ_1, ..., λ_n à lire λ_1, ..., λ_p |
| R171 | A = PDP^(-1) : A^k = P D^k P^(-1), avec D^k diagonale | théorème et preuve | L1:p17-18,L2:p12,L3:p7,L4:p10 | V.A.1 | énoncé mixte ; première preuve L1 (récurrence), deuxième preuve L4 (produit télescopique) ; A^k diagonalisable dans la même base (L3) |
| R172 | Puissances de (1, 2 ; 3, -4) | exemple | L4:p10 | V.A.1 | garder L4, exemple 14 |
| R173 | Puissances de (4, 1, -1 ; 2, 5, -2 ; 1, 1, 2) | exemple | L1:p18,26 | V.A.1 | garder L1, exemple 4.1.1 ; ERREUR L1 p26 : vecteur de E_5 (1, -2, 1) à lire (1, 2, 1) (indice : P réécrite avec 2 plus bas) ; première ligne de 2P^(-1) à lire (1, -1, 1) ; dans PD^n, dernière ligne à lire 3^n, 3^n, 5^n ; dans A^n, « 2×3 + 5^n » à lire 3^n + 5^n et « -3 + 5^n » à lire -3^n + 5^n (indice : n = 0 doit donner I_3, n = 1 doit donner A) |
| R174 | Méthode : puissances d'une matrice trigonalisable, T = D + N et formule du binôme si D et N commutent | méthode | L2:p12-13 | V.A.2 | HP PT/PTSI (trigonalisation effective) ; garder L2 |
| R175 | Puissances de T = (2, 1, 1 ; 0, 2, 1 ; 0, 0, 2) par le binôme | exemple | L1:p18,26-27 | V.A.2 | garder L1, exemple 4.1.2 (binôme et matrices nilpotentes au programme PTSI) ; conjecture par récurrence non achevée ; ERREUR L1 p27 : dernière matrice, coefficient (3, 3) nul à lire 2^n et coefficient (1, 3) manquant (indice : matrice précédente) |
| R176 | Suite récurrente linéaire d'ordre 2 : expression du terme général | théorème et preuve | L2:p13 | V.B.1 | énoncé L2 (théorème 6.32), compléter a, b réels et « équation caractéristique » (non définie dans l'énoncé) ; la preuve utilise a u_{n+2} + b u_{n+1} + c u_n = 0, avec a non nul : harmoniser ; ERREUR L2 p13 : « A admet deux racines simples » à lire valeurs propres ; constantes A, B à renommer |
| R177 | Espace vectoriel de dimension 2 des suites vérifiant la relation d'ordre 2 | propriété | L2:p13 | V.B.1 | garder L2 ; preuve : cas ℓ = 2 de R178 |
| R178 | Suites récurrentes linéaires d'ordre ℓ : espace vectoriel de dimension ℓ | théorème et preuve | L2:p14 | V.B.2 | HP PT/PTSI ; garder L2, théorème 6.33 |
| R179 | Système différentiel linéaire d'ordre 1 à coefficients constants, écriture matricielle | définition | L2:p15 | V.C.1 | HP PT/PTSI ; garder L2 |
| R180 | Solutions de U' = AU quand A est diagonalisable | théorème et preuve | L2:p15 | V.C.1 | HP PT/PTSI ; garder L2, théorème 6.34 ; constantes dans K (la preuve écrit R) |
| R181 | Méthode : résoudre U' = AU, A diagonalisable, sans calculer P^(-1) ; solutions réelles par parties réelle et imaginaire | méthode | L2:p15 | V.C.1 | HP PT/PTSI ; garder L2 |
| R182 | Méthode : résoudre U' = AU, A trigonalisable, en remontant | méthode | L2:p15-16 | V.C.2 | HP PT/PTSI ; garder L2 |
| R183 | Une équation différentielle linéaire scalaire d'ordre n se ramène à un système d'ordre 1 | propriété | L2:p16 | V.C.3 | HP PT/PTSI ; garder L2 ; ERREUR L2 p16 : colonne écrite avec y, y', à lire x, x' |
| R184 | Solutions réelles de ax'' + bx' + cx = 0 selon les racines de l'équation caractéristique | théorème et preuve | L2:p16-17 | V.C.3 | garder L2 (résultat au programme PTSI ; la preuve par les systèmes ne l'est pas) ; ERREUR L2 p17 : « y(t) = (c_1 t + c_2) e^(λt) » à lire y_1(t) |

# Passages sources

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

## L1 p. 18
Initialisation : $n=0$. D'une part : $A^0=I_p$. D'autre part : $PD^0P^{-1}=PI_pP^{-1}=PP^{-1}=I_p$
Hérédité : Soit $n\in\mathbb{N}$
Supposons que : $A^n=PD^nP^{-1}$
Démontrons que : $A^{n+1}=PD^{n+1}P^{-1}$
$A^{n+1}=A^n\times A=PD^nP^{-1}\times PDP^{-1}$
$=PD^nDP^{-1}=PD^{n+1}P^{-1}$ donc la propriété est héréditaire ❑
donc $\forall n\in\mathbb{N},\ A^n=PD^nP^{-1}$

Exemple 4.1.1. : Calculer $A^n$ pour $n\in\mathbb{N}$ avec $A=\begin{pmatrix}4&1&-1\\2&5&-2\\1&1&2\end{pmatrix}$.

Exemple 4.1.2. : Soit $T=\begin{pmatrix}2&1&1\\0&2&1\\0&0&2\end{pmatrix}$. Calculer $T^n$ pour $n\in\mathbb{N}$.

## L1 p. 26
**Exemple 4.1.1 :**
$A=\begin{pmatrix}4&1&-1\\2&5&-2\\1&1&2\end{pmatrix}$
$\chi_A(X)=\det(XI_3-A)=\begin{vmatrix}X-4&-1&1\\-2&X-5&2\\-1&-1&X-2\end{vmatrix}\underset{C_1\leftarrow C_1+C_3}{=}\begin{vmatrix}X-3&-1&1\\0&X-5&2\\X-3&-1&X-2\end{vmatrix}=(X-3)\begin{vmatrix}1&-1&1\\0&X-5&2\\1&-1&X-2\end{vmatrix}$
$\underset{\ell_1\leftarrow\ell_1-\ell_3}{=}(X-3)\begin{vmatrix}0&0&3-X\\0&X-5&2\\1&-1&X-2\end{vmatrix}\underset{\text{dvp }C_1}{=}(X-3)\begin{vmatrix}0&3-X\\X-5&2\end{vmatrix}=(X-3)^2(X-5)$
$3I_3-A=\begin{pmatrix}-1&-1&1\\-2&-2&2\\-1&-1&1\end{pmatrix}$, $1C_1+1C_3=0$, $1C_2+1C_3=0$, $\mathrm{Vect}\left(\begin{pmatrix}1\\0\\1\end{pmatrix};\begin{pmatrix}0\\1\\1\end{pmatrix}\right)$
donc $A$ diagonalisable sur $\mathbb{R}$
$5I_3-A=\begin{pmatrix}1&-1&1\\-2&0&2\\-1&-1&3\end{pmatrix}$
$1C_1-2C_2+1C_3=0$ donc $E_5(A)=\mathrm{Vect}\begin{pmatrix}1\\-2\\1\end{pmatrix}$
donc $A=PDP^{-1}$ avec $D=\begin{pmatrix}3&0&0\\0&3&0\\0&0&5\end{pmatrix}$, $P=\begin{pmatrix}1&0&1\\0&1&-2\\1&1&1\end{pmatrix}$
donc $P^{-1}=\frac{1}{-2}\begin{pmatrix}-2&-(-1)&-1\\-2&0&-2\\-1&-1&1\end{pmatrix}=\frac12\begin{pmatrix}2&-1&1\\-2&0&2\\1&1&-1\end{pmatrix}$
$A^n=PD^nP^{-1}$
$=\begin{pmatrix}1&0&1\\0&1&2\\1&1&1\end{pmatrix}\begin{pmatrix}3^n&0&0\\0&3^n&0\\0&0&5^n\end{pmatrix}\frac12\begin{pmatrix}2&-1&1\\-2&0&2\\1&1&-1\end{pmatrix}$
$=\frac12\begin{pmatrix}3^n&0&5^n\\0&3^n&2\times5^n\\5^n&3^n&5^n\end{pmatrix}\begin{pmatrix}2&-1&1\\-2&0&2\\1&1&-1\end{pmatrix}=\frac12\begin{pmatrix}2\times3+5^n&5^n-3^n&3^n-5^n\\-2\times3^n+2\times5^n&2\times5^n&2\times3^n-2\times5^n\\-3+5^n&5^n-3^n&3\times3^n-5^n\end{pmatrix}$
$R=PTP^{-1}$, $R^n=PT^nP^{-1}$

**Exemple 4.1.2 :**
$T=\begin{pmatrix}2&1&1\\0&2&1\\0&0&2\end{pmatrix}$ Soit $n\in\mathbb{N}$. $T^2=\begin{pmatrix}4&4&5\\0&4&4\\0&0&4\end{pmatrix}$, $T^3=\begin{pmatrix}8&12&18\\0&8&12\\0&0&8\end{pmatrix}$
conjecture : $T^n=\begin{pmatrix}2^n&a_n&b_n\\0&2^n&a_n\\0&0&2^n\end{pmatrix}$, $T^{n+1}=T^n\times T=\begin{pmatrix}2^{n+1}&2^n+2a_n&2^n+a_n+2b_n\\0&2^{n+1}&2^n+2a_n\\0&0&2^{n+1}\end{pmatrix}$
autre méthode :
$T=2I_3+N$ avec $N=\begin{pmatrix}0&1&1\\0&0&1\\0&0&0\end{pmatrix}$
$T^n=(2I_3+N)^n=\sum_{k=0}^{n}\binom{n}{k}N^k(2I_3)^{n-k}$ car $2I_3$ et $N$ commutent
$N^1=\begin{pmatrix}0&1&1\\0&0&1\\0&0&0\end{pmatrix}$, $N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$, $N^3=O_3$, $\forall k\ge 3,\ N^k=O_3$, $N$ est nilpotente d'

## L1 p. 27
$T^n=\sum_{k=0}^{2}\binom{n}{k}N^k(2I_3)^{n-k}+\sum_{k=3}^{n}\binom{n}{k}O_3$ (la seconde somme est barrée)
$=\binom{n}{0}N^0(2I_3)^n+\binom{n}{1}N^1(2I_3)^{n-1}+\binom{n}{2}N^2(2I_3)^{n-2}$
$=2^nI_3+n2^{n-1}N+\frac{n(n-1)}{2}2^{n-2}N^2=\begin{pmatrix}2^n&n2^{n-1}&n2^{n-1}+\frac{n(n-1)}{2}2^{n-2}\\0&2^n&n2^{n-1}\\0&0&2^n\end{pmatrix}=\begin{pmatrix}2^n&n2^{n-1}&\\0&2^n&n2^{n-1}\\0&0&0\end{pmatrix}$

## L2 p. 12
Ce résultat appelle plusieurs remarques. D'une part, on a obligatoirement $u^n=0_{\mathcal L(E)}$ puisque $p\leqslant n$. D'autre part, si l'indice de nilpotence est maximal, c'est-à-dire s'il est égal à $n$ alors la famille de vecteurs introduite dans la preuve est une base de $E$. On peut alors écrire la matrice de $u$ dans la base $(u^{n-1}(x),u^{n-2}(x),\dots,u(x),x)$ :
$$M=\begin{bmatrix}0&1&0&\cdots&0\\0&\ddots&\ddots&\ddots&\vdots\\\vdots&\ddots&\ddots&\ddots&0\\\vdots&&\ddots&\ddots&1\\0&\cdots&\cdots&0&0\end{bmatrix}$$
Cette matrice est triangulaire supérieure et elle n'est clairement pas diagonalisable. Nous allons montrer plus généralement que $0$ est la seule valeur propre complexe d'un endomorphisme nilpotent.

**Proposition 6.31**
Un endomorphisme est nilpotent si, et seulement s'il est trigonalisable et si $0$ est sa seule valeur propre.

**Démonstration**
Démontrons ce résultat par une approche matricielle.
[$\Longrightarrow$] Supposons la matrice $M$ nilpotente. Quitte à travailler dans $\mathbb C$, soit $\lambda$ une valeur propre de $M$ et $X$ un vecteur propre associé. $MX=\lambda X$ et une récurrence simple donne $M^nX=\lambda^nX=0$. Comme $X\neq0$, il vient $\lambda=0$. La seule valeur propre complexe de $M$ est $0$. $\chi_M=X^n$ est scindé sur $\mathbb R$ comme sur $\mathbb C$, la matrice est trigonalisable.
[$\Longleftarrow$] Si $M$ est trigonalisable et de valeurs propres toutes nulles, alors $M$ est semblable à $T=\begin{bmatrix}0&\times&\times\\\vdots&\ddots&\times\\0&\cdots&0\end{bmatrix}$.
Or $T^n=0$ (via l'endomorphisme de $\mathbb K^n$ canoniquement associé). Il s'ensuit que $M^n=0$. $\blacksquare$

**Exercice 7**
Trigonaliser la matrice $M=\begin{bmatrix}-2&2&3\\-2&1&2\\-3&2&4\end{bmatrix}$.

## V | Applications classiques de la réduction
### A – Calcul de puissances
Soient $A\in\mathcal M_n(\mathbb K)$ et $p\in\mathbb N^*$. On cherche à calculer $A^p$ par réduction de $A$.

❶ Si $A$ est diagonalisable alors il existe $P\in\mathrm{GL}_n(\mathbb K)$ tel que :
$$D=P^{-1}AP\text{ avec }D=\begin{bmatrix}\lambda_1&0&0\\0&\ddots&0\\0&0&\lambda_n\end{bmatrix}\text{ où }P\text{ est constituée de vecteurs propres de }A.$$
Par récurrence, $A^p=(PDP^{-1})^p=PD^pP^{-1}$ avec $D^p=\mathrm{diag}(\lambda_1^p,\dots,\lambda_n^p)$.

❷ Si $A$ est trigonalisable alors il existe $P\in\mathrm{GL}_n(\mathbb K)$ tel que :
$$T=P^{-1}AP\text{ avec }T=\begin{bmatrix}\lambda_1&\times&\times\\0&\ddots&\times\\0&0&\lambda_n\end{bmatrix}$$
Donc $A^p=(PTP^{-1})^p=PT^pP^{-1}$. Le calcul de $T^p$ est cependant plus délicat que dans le cas précédent.
$$T=\begin{bmatrix}\lambda_1&\times&\times\\0&\ddots&\times\\0&0&\lambda_n\end{bmatrix}=D+N\text{ avec }D=\begin{bmatrix}\lambda_1&0&0\\0&\ddots&0\\0&0&\lambda_n\end{bmatrix}\text{ et }N=\begin{bmatrix}0&\times&\times\\0&\ddots&\times\\0&0&0\end{bmatrix}$$

## L2 p. 13
$N$ est nilpotente donc $N^p$ se calcule aisément, tout comme $D^p$. À condition que $N$ et $D$ commutent, on peut utiliser la formule du binôme... Lorsque $n=2$ ou $n=3$, on cherchera généralement $T$ sous la forme :
$$\begin{bmatrix}\lambda&1\\0&\lambda\end{bmatrix}\quad\text{ou}\quad\begin{bmatrix}\lambda&0&0\\0&\mu&1\\0&0&\mu\end{bmatrix}$$
Les puissances de $T$ peuvent alors se calculer facilement.

### B – Suites récurrentes linéaires
#### 1 – Suites récurrentes linéaires d'ordre 2
On considère une suite $(u_n)_{n\in\mathbb N}$ vérifiant la relation de récurrence $au_{n+2}+bu_{n+1}+cu_n=0$ avec $a,b,c\in\mathbb R$ et $a\neq0$. On suppose que $u_0,u_1\in\mathbb R$. On cherche à exprimer $u_n$ en fonction de $n$.

Posons pour cela $X_n=\begin{bmatrix}u_{n+1}\\u_n\end{bmatrix}$. $X_{n+1}=\begin{bmatrix}u_{n+2}\\u_{n+1}\end{bmatrix}=\begin{bmatrix}-\frac ba u_{n+1}-\frac ca u_n\\u_{n+1}\end{bmatrix}=\begin{bmatrix}-\frac ba&-\frac ca\\1&0\end{bmatrix}X_n=AX_n$ avec $A=\begin{bmatrix}-\frac ba&-\frac ca\\1&0\end{bmatrix}$.
Par récurrence, $X_n=AX_{n-1}=A^2X_{n-2}=\cdots=A^nX_0=A^n\begin{bmatrix}u_1\\u_0\end{bmatrix}$. Réduisons $A$ pour déterminer $A^n$.
$$\chi_A=\begin{vmatrix}X+\frac ba&\frac ca\\-1&X\end{vmatrix}=X^2+\frac baX+\frac ca\quad\text{donc}\quad\chi_A(X)=0\iff aX^2+bX+c=0.$$

D'après ce qui précède, deux possibilités :
(i) $A$ admet deux racines simples $\lambda_1$ et $\lambda_2$. $A$ est diagonalisable et $A=P\begin{bmatrix}\lambda_1&0\\0&\lambda_2\end{bmatrix}P^{-1}$.
Donc $\begin{bmatrix}u_{n+1}\\u_n\end{bmatrix}=X_n=P\begin{bmatrix}\lambda_1^n&0\\0&\lambda_2^n\end{bmatrix}P^{-1}X_0$. Ainsi, il existe $\alpha,\beta\in\mathbb C$ tel que pour tout $n\in\mathbb N$, $u_n=\alpha\lambda_1^n+\beta\lambda_2^n$.
Lorsque les racines ne sont pas réelles, elles sont conjuguées :
$$\exists(\alpha,\beta)\in\mathbb C^2,\quad u_n=\alpha\lambda^n+\beta\overline\lambda^n$$
Comme $u_n\in\mathbb R$, $u_n=\overline{u_n}$ conduit à $\beta=\overline\alpha$. En posant $\lambda=\rho e^{i\theta}$,
$$\forall n\in\mathbb N,\quad u_n=\rho^n\left(\alpha e^{in\theta}+\overline{\alpha e^{in\theta}}\right)=2\rho^n\mathrm{Re}(\alpha e^{in\theta})=\rho^n(A\cos(n\theta)+B\sin(n\theta))\text{ avec }A,B\in\mathbb R$$
(ii) $A$ admet une racine double $\lambda$. Comme $A\neq\lambda I_2$, $A=P\begin{bmatrix}\lambda&1\\0&\lambda\end{bmatrix}P^{-1}$.
Donc $\begin{bmatrix}u_{n+1}\\u_n\end{bmatrix}=X_n=P\begin{bmatrix}\lambda^n&n\lambda^{n-1}\\0&\lambda^n\end{bmatrix}P^{-1}X_0$. Il existe $\alpha,\beta\in\mathbb R$ tel que pour tout $n\in\mathbb N$, $u_n=(\alpha+n\beta)\lambda^n$.

**Théorème 6.32 : Suite récurrente linéaire d'ordre 2**
Soit $(u_n)_{n\in\mathbb N}$ une suite vérifiant la relation de récurrence $u_{n+2}=au_{n+1}+bu_n$ $(*)$
- Si l'équation possède deux racines réelles distinctes $\lambda_1$ et $\lambda_2$, il existe $\alpha,\beta\in\mathbb R$ tels que :
$$\forall n\in\mathbb N,\quad u_n=\alpha\lambda_1^n+\beta\lambda_2^n$$
- Si l'équation possède une racine double $\lambda$, il existe $\alpha,\beta\in\mathbb R$ tels que :
$$\forall n\in\mathbb N,\quad u_n=(\alpha+n\beta)\lambda^n$$
- Si l'équation possède deux racines complexes conjuguées $\rho e^{\pm i\theta}$, il existe $\alpha,\beta\in\mathbb R$ tels que :
$$\forall n\in\mathbb N,\quad u_n=\rho^n(\alpha\cos(n\theta)+\beta\sin(n\theta))$$

L'ensemble des suites vérifiant la relation $(*)$ est un espace vectoriel de dimension 2.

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

## L2 p. 15
### C – Équations différentielles linéaires à coefficients constants
Un système d'équations différentielles linéaires d'ordre 1 à coefficients constants est un système de la forme :
$$\begin{cases}x_1'(t)=a_{11}x_1(t)+\cdots+a_{1n}x_n(t)+b_1\\x_2'(t)=a_{21}x_1(t)+\cdots+a_{2n}x_n(t)+b_2\\\qquad\vdots\\x_n'(t)=a_{n1}x_1(t)+\cdots+a_{nn}x_n(t)+b_n\end{cases}$$
Il peut s'écrire sous la forme $X'(t)=AX(t)+B$ avec, pour tout $t$ dans un certain intervalle $I\subset\mathbb R$,
$$X(t)=\begin{bmatrix}x_1(t)\\\vdots\\x_n(t)\end{bmatrix}\in\mathbb K^n\;;\quad A=\begin{bmatrix}a_{11}&\dots&a_{1n}\\\vdots&&\vdots\\a_{n1}&\dots&a_{nn}\end{bmatrix}\in\mathcal M_n(\mathbb K)\;;\quad B=\begin{bmatrix}b_1\\\vdots\\b_n\end{bmatrix}\in\mathbb K^n$$
Nous étudierons plus en détail ces systèmes linéaires dans un chapitre ultérieur ; nous exprimerons en particulier la solution générale à l'aide de l'exponentielle matricielle et justifierons l'existence et l'unicité de la solution dans le cas d'un problème de Cauchy (théorème de Cauchy-Lipschitz dans sa version linéaire). Retenons pour le moment que l'on peut facilement exprimer les solutions d'un tel système en réduisant la matrice $A$.

#### 1 – Résolution de $X'=AX$ lorsque $A$ est diagonalisable
Soient $A\in\mathcal M_n(\mathbb K)$ une matrice diagonalisable et $P\in\mathrm{GL}_n(\mathbb K)$ telle que $D=P^{-1}AP=\mathrm{diag}(\lambda_1,\dots,\lambda_n)$.
$$X'=AX\iff X'=PDP^{-1}X\iff P^{-1}X'=DP^{-1}X\iff Y'=DY\text{ avec }Y=P^{-1}X$$
Ainsi, pour tout $i\in[\![1,n]\!]$, $y_i'(t)=\lambda_iy_i(t)$ donc $y_i(t)=C_ie^{\lambda_it}$ avec $C_i\in\mathbb R$. D'où le résultat suivant :
$$X(t)=PY(t)=P\begin{bmatrix}C_1e^{\lambda_1t}\\\vdots\\C_ne^{\lambda_nt}\end{bmatrix}=C_1e^{\lambda_1t}X_1+\cdots+C_ne^{\lambda_nt}X_n$$
Les solutions s'écrivent comme des combinaisons linéaires des solutions $t\mapsto e^{\lambda t}X$ où $X$ est un vecteur propre associé à la valeur propre $\lambda$.

**Théorème 6.34**
Soit $A\in\mathcal M_n(\mathbb C)$ une matrice diagonalisable. Il existe alors une base $(X_1,\dots,X_n)$ de vecteurs propres associés aux valeurs propres $\lambda_1,\dots,\lambda_n$, éventuellement multiples.
Les solutions de l'équation $X'=AX$ sont de la forme :
$$X(t)=C_1e^{\lambda_1t}X_1+\cdots+C_ne^{\lambda_nt}X_n\quad\text{avec}\quad C_1,\dots,C_n\in\mathbb K$$

On notera qu'il est inutile de calculer $P^{-1}$ pour déterminer $X$. De plus, pour une matrice diagonalisable dans $\mathcal M_n(\mathbb C)$ seulement, il suffit d'extraire les parties réelle et imaginaire pour trouver les solutions réelles.

**Exercice 8**
Résoudre les systèmes : $\begin{cases}x_1'=3x_1-2x_2\\x_2'=-x_1+2x_2\end{cases}$ et $\begin{cases}x_1'=x_1+2x_2\\x_2'=-x_1+3x_2\end{cases}$

#### 2 – Résolution de $X'=AX$ lorsque $A$ est trigonalisable
On notera que cela est toujours possible, quitte à travailler dans $\mathcal M_n(\mathbb C)$.
Supposons que $A=PTP^{-1}$ avec $T=\begin{bmatrix}\lambda_1&\times&\times\\0&\ddots&\times\\0&0&\lambda_n\end{bmatrix}$. Avec les notations précédentes,

## L2 p. 16
$$Y'(t)=P^{-1}X'(t)=TY(t)\iff\begin{cases}y_1'(t)=\lambda_1y_1(t)+t_{12}y_2(t)+\cdots+t_{1,n}y_n(t)\\y_2'(t)=\lambda_2y_2(t)+\cdots+t_{2,n}y_n(t)\\\qquad\vdots\\y_n'(t)=\lambda_ny_n(t)\end{cases}$$
On détermine alors $y_n$ puis on remonte... On calcule ensuite $X=PY$ (il est toujours inutile de calculer $P^{-1}$).

#### 3 – Application aux équations différentielles linéaires scalaires d'ordre 2
L'étude des systèmes différentiels est en partie motivée par le fait que toute équation différentielle linéaire scalaire d'ordre $n$ se ramène, au moyen de l'équivalence suivante, à un système différentiel linéaire d'ordre 1 :
$$x^{(n)}=a_0x+a_1x'+\cdots+a_{n-1}x^{(n-1)}\iff X'=AX\text{ avec }X=\begin{bmatrix}y\\y'\\\vdots\\y^{(n-1)}\end{bmatrix}\text{ et }A=\begin{bmatrix}0&1&0&\cdots&0\\0&\ddots&\ddots&\ddots&\vdots\\\vdots&\ddots&\ddots&\ddots&0\\0&\cdots&0&0&1\\a_0&a_1&\cdots&\cdots&a_{n-1}\end{bmatrix}$$
On cherchera seulement à résoudre l'équation différentielle linéaire d'ordre 2 à coefficients constants suivante :
$$ax''+bx'+cx=0\quad(a\neq0)$$
Commençons par *vectorialiser* l'équation pour se ramener à une équation d'ordre 1. Posons pour cela $X=\begin{bmatrix}x\\x'\end{bmatrix}$.
$$\begin{bmatrix}x'\\x''\end{bmatrix}=\begin{bmatrix}0&1\\-c/a&-b/a\end{bmatrix}\begin{bmatrix}x\\x'\end{bmatrix},\quad\text{soit}\quad X'=AX\quad\text{avec}\quad A=\begin{bmatrix}0&1\\-c/a&-b/a\end{bmatrix}$$
Les valeurs propres de $A$ ne sont rien d'autres que les racines de l'équation (caractéristique !) $ar^2+br+c=0$. Sans aucune surprise, trois cas sont envisageables.

(i) Si $A$ admet deux valeurs propres réelles $\lambda_1$ et $\lambda_2$ distinctes, $A$ est diagonalisable. Il existe alors $P\in\mathrm{GL}_2(\mathbb R)$ telle que $A=PDP^{-1}$ avec $D=\mathrm{diag}(\lambda_1,\lambda_2)$.
$$X(t)=\begin{bmatrix}x(t)\\x'(t)\end{bmatrix}=C_1e^{\lambda_1t}X_1+C_2e^{\lambda_2t}X_2$$
$x$ est donc combinaison linéaire de $t\mapsto e^{\lambda_1t}$ et de $t\mapsto e^{\lambda_2t}$.

(ii) Si $A$ admet deux valeurs propres complexes non réelles conjuguées $\lambda$ et $\overline\lambda$, $A$ est diagonalisable. On peut donc écrire $x(t)=C_1e^{\lambda t}+C_2e^{\overline\lambda t}$ avec $(C_1,C_2)\in\mathbb C^2$. Écrivons $\lambda$ sous la forme $\alpha+i\beta$ avec $\beta\neq0$. Comme les solutions recherchées sont réelles, on a, en particulier :
$$x(0)=C_1+C_2\in\mathbb R\;;\quad x\left(\frac{\pi}{2\beta}\right)=ie^{\frac{\alpha\pi}{2\beta}}(C_1-C_2)\in\mathbb R$$
Ce qui conduit à $C=C_1=\overline{C_2}$, puis :
$$x(t)=e^{\alpha t}\left(Ce^{i\beta t}+\overline{Ce^{i\beta t}}\right)=2e^{\alpha t}\mathrm{Re}\left(Ce^{i\beta t}\right)=e^{\alpha t}\left(c_1\cos(\beta t)+c_2\sin(\beta t)\right)\quad(c_1,c_2)\in\mathbb R^2$$
$x$ est ainsi une combinaison linéaire (à coefficients réels) de $t\mapsto e^{\alpha t}\cos(\beta t)$ et $t\mapsto e^{\alpha t}\sin(\beta t)$.

**Exercice 9**
À quelle(s) condition(s) sur $\alpha$ et $\beta$ les solutions obtenues sont-elles bornées sur $\mathbb R_+$ ?

## L2 p. 17
(iii) Si $A$ admet une valeur propre double $\lambda$, $A$ n'est pas diagonalisable. En effet, $A$ serait alors semblable donc égale à $\lambda I_2$ ce qui n'est pas possible au vu de la forme de $A$.
Elle est cependant trigonalisable ! Il existe même $P\in\mathrm{GL}_2(\mathbb R)$ telle que $T=P^{-1}AP$ avec $T=\begin{bmatrix}\lambda&1\\0&\lambda\end{bmatrix}$.
$$X'=AX\iff X'=PTP^{-1}X\iff P^{-1}X'=TP^{-1}X\iff Y'=TY\text{ avec }Y=P^{-1}X$$
Le nouveau système obtenu est alors de la forme :
$$\begin{cases}y_1'(t)=\lambda y_1(t)+y_2(t)\\y_2'(t)=\lambda y_2(t)\end{cases}$$
On trouve alors $y_2(t)=c_1e^{\lambda t}$ puis $y_1'(t)=\lambda y_1(t)+c_1e^{\lambda t}$ donc $y(t)=(c_1t+c_2)e^{\lambda t}$.
En conclusion, $x$ est une combinaison linéaire de $t\mapsto e^{\lambda t}$ et $t\mapsto te^{\lambda t}$.

## L3 p. 7
Point méthode : Pour diagonaliser une matrice, on peut :
1. Calculer et factoriser le polynôme caractéristique $\chi_A(X)$ :
   si $\chi_A(X)$ n’est pas scindé : $A$ n’est pas diagonalisable ;
2. Si $\chi_A(X)$ est scindé à racines simples : $A$ est diagonalisable ;
   on cherche un vecteur propre associé à chaque valeur propre $\lambda$ en résolvant $AX = \lambda X$ ;
   on forme ainsi la matrice $P$ avec une base de vecteurs propres ; $D = P^{-1}AP$ est diagonale de coefficients diagonaux les valeurs propres associées aux colonnes de $P$ respectivement ;
3. Si $\chi_A(X)$ est scindé et il existe $\lambda \in \mathrm{Sp}(A)$ tel que $\dim(E_\lambda(A)) = n - \mathrm{rg}(\lambda I_n - A) \neq m_\lambda$ :
   $A$ n’est pas diagonalisable ;
4. Si $\chi_A(X)$ est scindé et $\forall \lambda \in \mathrm{Sp}(A)$, $\dim(E_\lambda(A)) = n - \mathrm{rg}(\lambda I_n - A) = m_\lambda$ :
   $A$ est diagonalisable ; on cherche une base de chaque $E_\lambda(A)$ en résolvant $AX = \lambda X$ ;
   comme en 2., on forme $P$ par concaténation des bases des $E_\lambda(A)$, $\lambda \in \mathrm{Sp}(A)$ ; on conclut.
5. Si $A = PDP^{-1}$, avec $D = \mathrm{diag}(\lambda_1, \ldots, \lambda_n)$, alors $\forall k \in \mathbb{N}$, $A^k = PD^kP^{-1}$,
   avec $D^k = \mathrm{diag}(\lambda_1^k, \ldots, \lambda_n^k)$ ; ainsi $A^k$ est diagonalisable dans la même base que $A$.

2.2 Trigonalisation d’un endomorphisme

Définition 6. (endomorphisme trigonalisable)
On dit que $f$ est trigonalisable ssi il existe une base $\mathscr{B}$ de $E$ telle que $Mat_{\mathscr{B}}(f)$ est triangulaire.

Théorème 6. (condition nécessaire et suffisante de trigonalisabilité)
$f$ est trigonalisable ssi son polynôme caractéristique $\chi_f(X)$ est scindé.
En particulier, si $E$ est un $\mathbb{C}$-e.v. alors $f \in \mathscr{L}(E)$ est trigonalisable.

Propriété 3. (des endomorphismes trigonalisables)
Si $f \in \mathscr{L}(E)$ est trigonalisable alors $f$ admet $n$ valeurs propres $\lambda_1, \ldots, \lambda_n$ comptées avec multiplicité et on a : $tr(f) = \lambda_1 + \cdots + \lambda_n$ et $\det(f) = \lambda_1 \times \cdots \times \lambda_n$.

Lycée Jean Perrin — Page 7/8 — Marseille

## L4 p. 10
**Mini-exercices.**
1. Calculer le polynôme caractéristique des matrices suivantes, et en déduire leurs valeurs propres :
   $A=\begin{pmatrix}2&3\\7&4\end{pmatrix}$, $B=\begin{pmatrix}-6&3&-7\\5&0&5\\5&-1&6\end{pmatrix}$, $C=\begin{pmatrix}-3&-1&0&0\\1&-3&0&0\\0&0&-1&2\\0&0&5&2\end{pmatrix}$.
2. Calculer, à la main, les coefficients du polynôme caractéristique d’une matrice $A$ de taille $3\times3$ :
   $A=\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{21}&a_{22}&a_{23}\\a_{31}&a_{32}&a_{33}\end{pmatrix}$.
3. Trouver plusieurs matrices de taille $2\times2$ dont la somme des valeurs propres fait $6$ et le produit des valeurs propres fait $2$.
4. Trouver une matrice, ni diagonale ni triangulaire, dont le polynôme caractéristique est $(X-1)^2(X^2+X+1)$. Trouver une matrice, ni diagonale ni triangulaire, dont l’ensemble des valeurs propres est $\{0,1,-1,\mathrm{i},-\mathrm{i}\}$.

## 3. Diagonaliser à la main
Nous avons vu qu’une matrice $A$ et une matrice semblable $P^{-1}AP$ ont le même polynôme caractéristique, donc les mêmes valeurs propres. Nous allons voir un critère simple (mais pas le plus général) pour obtenir une matrice $P^{-1}AP$ qui est diagonale, les coefficients diagonaux étant les valeurs propres de $A$.

### 3.1. Matrice diagonalisable

**Définition 3.**
Soit $A\in M_n(\mathbb{K})$. On dit que $A$ est **diagonalisable** sur $\mathbb{K}$ s’il existe une matrice $P\in M_n(\mathbb{K})$ inversible telle que $P^{-1}AP$ soit une matrice diagonale.

Il y a beaucoup d’intérêt à se ramener à une matrice diagonale. Voici juste une application.

**Exemple 14.**
Soient
$$A=\begin{pmatrix}1&2\\3&-4\end{pmatrix}\qquad P=\begin{pmatrix}1&1\\-3&\frac12\end{pmatrix}\qquad P^{-1}=\begin{pmatrix}\frac17&-\frac27\\\frac67&\frac27\end{pmatrix}.$$
Alors
$$D=P^{-1}AP=\begin{pmatrix}-5&0\\0&2\end{pmatrix}\qquad\text{donc}\qquad D^k=\begin{pmatrix}(-5)^k&0\\0&2^k\end{pmatrix}.$$
La matrice $D$ étant diagonale, la matrice $A$ est diagonalisable. Calculons maintenant $A^k$.
Comme $D=P^{-1}AP$ alors $A=PDP^{-1}$, donc
$$A^k=(PDP^{-1})^k=\underbrace{(PDP^{-1})(PDP^{-1})\cdots(PDP^{-1})}_{k\text{ occurrences}}=PD^kP^{-1}.$$
D’où
$$A^k=\begin{pmatrix}\frac67\times2^k+\frac17\times(-5)^k&\frac27\times2^k-\frac27\times(-5)^k\\\frac37\times2^k-\frac37\times(-5)^k&\frac17\times2^k+\frac67\times(-5)^k\end{pmatrix}.$$

### 3.2. Un critère pour diagonaliser
Comment trouver cette matrice $P$ qui permet de diagonaliser ?
Nous allons donner une méthode sous l’hypothèse que la matrice admette $n$ valeurs propres distinctes. Nous verrons des critères plus puissants dans les chapitres suivants.
