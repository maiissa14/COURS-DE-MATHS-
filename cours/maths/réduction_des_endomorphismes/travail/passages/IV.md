# Partie IV : lignes du tableau

| R146 | χ scindé : trace = somme des valeurs propres, déterminant = produit, avec multiplicités (u et A) | théorème et preuve | L1:p17,L2:p10,L3:p7-8,L6:p6-7 | IV.B.2 | énoncé L1 ; première preuve L1 (base de trigonalisation), deuxième preuve L2 (identification des coefficients) |
| R148 | Endomorphisme trigonalisable | définition | L1:p16,L2:p9,L3:p7,L6:p6 | IV.A.1 | contradiction C2 (supérieure seulement, ou supérieure ou inférieure) |
| R149 | Base de trigonalisation, trigonaliser : condition sur Vect(e_1, ..., e_k) | remarque | L1:p16,L6:p6,L3:p8 | IV.A.1 | garder L6 (cas supérieur et inférieur) ; coefficients diagonaux = valeurs propres avec multiplicité (L3 p8) |
| R150 | Tout endomorphisme diagonalisable est trigonalisable, réciproque fausse | remarque | L1:p16,L6:p6 | IV.A.1 | garder L6 |
| R151 | Matrice trigonalisable | définition | L1:p17,L2:p9,L3:p8,L6:p6 | IV.A.2 | mixte ; contradiction C2 ; préciser « sur R, sur C » (L6) |
| R152 | A trigonalisable si et seulement si l'endomorphisme associé l'est, et tout endomorphisme représenté par A | propriété | L1:p17,L3:p8,L6:p7 | IV.A.2 | garder L6 (théorème 3.20, iii et iv) |
| R153 | Matrice triangulaire T semblable à A : coefficients diagonaux = valeurs propres avec multiplicité | remarque | L1:p17,L2:p9,L3:p8 | IV.A.2 | mixte ; calcul de χ_T de L1 |
| R154 | u (ou A) trigonalisable si et seulement si son polynôme caractéristique est scindé | théorème et preuve | L1:p16-17,L2:p9,L3:p7,L6:p6-7 | IV.B.1 | énoncé mixte, au programme ; preuve L2 (la démonstration n'est pas demandée par le programme) ; ERREUR L2 p9 : bloc P'^(-1) M P' à lire P'^(-1) M' P' |
| R155 | Sur C, tout endomorphisme en dimension finie et toute matrice sont trigonalisables | corollaire et preuve | L1:p17,L2:p9,L3:p7-8,L6:p6-7 | IV.B.1 | énoncé L6, compléter dimension finie dans L1 ; preuve L1 (d'Alembert-Gauss) |
| R156 | tr(A^k) = somme des λ_i^k | propriété | L2:p10 | IV.B.2 | HP PT/PTSI ; garder L2 ; justification : trigonalisabilité sur C |
| R157 | Méthode : prouver qu'une matrice est trigonalisable | méthode | L6:p13 | IV.B.1 | garder L6, méthode 3.7 |
| R158 | Trigonalisabilité et diagonalisabilité de (3, a ; 2, 1) selon a | exemple | L6:p13-14 | IV.B.1 | garder L6, exemple 3.8 ; « théorème 3.15 » à lire proposition 3.15 |
| R159 | Trigonalisation en dimension 2 : formes réduites selon les valeurs propres | propriété et preuve | L2:p10 | IV.C.1 | HP PT/PTSI (technique de trigonalisation effective) ; garder L2 |
| R160 | Trigonaliser (0, -1 ; 1, 2) | exemple | L1:p17,25 | IV.C.1 | HP PT/PTSI pour la partie « trigonaliser » ; garder L1, exemple 3.2.1 ; ERREUR L1 p25 : base de R^3 à lire R^2 ; T = (1, -1 ; 0, 1) |
| R161 | Trigonalisation en dimension 3 : formes réduites selon les multiplicités | propriété et preuve | L2:p10-11 | IV.C.2 | HP PT/PTSI ; garder L2 ; ERREUR L2 p11, racine triple et dim E_λ = 2 : la matrice affiche λ_1, λ_2, λ_2, à lire λ, λ, λ ; le cas dim E_λ = 1 est annoncé mais non traité |
| R162 | Méthode : trigonaliser une matrice 3x3 de polynôme (X-λ)²(X-β) | méthode | L6:p14 | IV.C.2 | HP PT/PTSI ; garder L6, méthode 3.8 |
| R163 | Trigonaliser (0, 1, 1 ; 1, 2, -1 ; -1, 1, 2) | exemple | L6:p14-15 | IV.C.2 | HP PT/PTSI ; garder L6, exemple 3.9 ; suite de R142 |
| R164 | Endomorphisme nilpotent, matrice nilpotente | définition | L2:p11 | IV.D.1 | garder L2 ; notion citée au programme PTSI (éléments nilpotents) |
| R165 | Indice de nilpotence | définition | L2:p11 | IV.D.1 | HP PT/PTSI ; garder L2 |
| R166 | Une matrice 3x3 nilpotente | exemple | L2:p11 | IV.D.1 | garder L2 (affirmation) ; la question sur l'indice, non corrigée, est écartée |
| R168 | Indice de nilpotence au plus dim E ; u^n = 0 | théorème et preuve | L2:p11-12 | IV.D.1 | HP PT/PTSI ; garder L2 |
| R169 | Indice maximal n : base (u^(n-1)(x), ..., u(x), x) et matrice associée, non diagonalisable | propriété | L2:p12 | IV.D.1 | HP PT/PTSI ; garder L2 |
| R170 | u nilpotent si et seulement si u trigonalisable de seule valeur propre 0 | théorème et preuve | L2:p12 | IV.D.2 | HP PT/PTSI ; garder L2 |

# Passages sources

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

## L1 p. 25
**Exemple 2.2.2 :**
$A=\begin{pmatrix}0&3&-1\\2&1&-1\\2&-3&3\end{pmatrix}$
$\det(XI_3-A)=\begin{vmatrix}X&-3&1\\-2&X-1&1\\-2&3&X-3\end{vmatrix}\underset{\ell_2\leftarrow\ell_2-\ell_3}{=}\begin{vmatrix}X&-3&1\\0&X-4&4-X\\-2&3&X-3\end{vmatrix}\underset{\text{dvp }\ell_2}{=}\begin{vmatrix}X&-2&1\\0&0&4-X\\-2&X&X-3\end{vmatrix}$
$=-(4-X)\begin{vmatrix}X&-2\\-2&X\end{vmatrix}=(X-4)[X^2-4]=(X-4)(X-2)(X+2)$
→ scindé sur $\mathbb{R}$ est à racine simple dc $A$ est diagonalisable.
↳ 3 valeurs propres simples
$1\le\dim E_\lambda(A)\le m_\lambda(A)$ or $m_{-2}(A)=m_2(A)=m_4(A)=1$ donc $\dim E_{-2}(A)=\dim E_2(A)=\dim E_4(A)=1$

**Exemple 3.2.1 :**
$A=\begin{pmatrix}0&-1\\1&2\end{pmatrix}$, $\det(XI_2-A)=\begin{vmatrix}X&1\\-1&X-2\end{vmatrix}=X(X-2)+1=X^2-2X+1=(X-1)^2$
$\chi_A(X)$ est scindé sur $\mathbb{R}$ donc $A$ est trigonalisable
1 est valeur propre double $\mathrm{Sp}(A)=\{1\}$ donc $1\le\dim E_1(A)\le 2$
$\dim E_1(A)\ne 2$ car il n'y a qu'une seule relation de dépendance sur les colonnes de $1I_2-A=\begin{pmatrix}1&1\\-1&-1\end{pmatrix}$
si $\dim E_1(A)=2$ alors $A$ est diagonalisable et $A$ est semblable à $\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_2$ ce qui est faux.
Choisir $\begin{pmatrix}x\\y\end{pmatrix}$ pour que $\left(\begin{pmatrix}1\\-1\end{pmatrix};\begin{pmatrix}x\\y\end{pmatrix}\right)$ soit une base de $\mathbb{R}^3$
Par exemple, $\begin{pmatrix}1\\0\end{pmatrix}$. Trouver $a$
On a $T=P^{-1}AP=\frac11\begin{pmatrix}0&-1\\1&1\end{pmatrix}\begin{pmatrix}0&-1\\1&2\end{pmatrix}\begin{pmatrix}1&1\\-1&0\end{pmatrix}$
En fait : $A=PTP^{-1}\iff AP=PT$
$P=(C_1\ C_2)$ donc $AP=(AC_1\ AC_2)$, $PT=(1C_1\ \ aC_1+C_2)$
$A=PTP^{-1}\iff\begin{cases}AC_1=1C_1\ (\text{on le savait})\\AC_2=aC_1+C_2\end{cases}$ ($AC_2$ : colonne 1 de $A$)
$\iff\begin{pmatrix}0\\1\end{pmatrix}=a\begin{pmatrix}1\\-1\end{pmatrix}+\begin{pmatrix}1\\0\end{pmatrix}\iff\begin{cases}0=a+1\\1=-a+0\end{cases}\iff a=-1$
(en bas de page) $A^{-1}=\frac{1}{\det(A)}\times\mathrm{coef}(A)^T$ ; $\mathrm{Adj}(A)$

## L2 p. 9
## III | Trigonalisation d'un endomorphisme
### 1 – Définition

**Définition 6.26 : Trigonalisabilité**
- Un endomorphisme $u$ de $E$ est dit trigonalisable s'il existe une base de $E$ dans laquelle la matrice de $u$ est triangulaire supérieure.
- Une matrice est dite trigonalisable si elle est semblable à une matrice triangulaire supérieure.

**Théorème 6.27**
$u$ est trigonalisable si et seulement si son polynôme caractéristique est scindé.

Toute matrice est donc trigonalisable dans $\mathcal M_n(\mathbb C)$. Ainsi, pour toute matrice $M\in\mathcal M_n(\mathbb C)$, il existe une matrice triangulaire $T$ (dont la diagonale est constituée par les valeurs propres de $M$) et $P$ inversible telles que :
$$T=P^{-1}MP=\begin{bmatrix}\lambda_1&\times&\times\\0&\ddots&\times\\0&0&\lambda_n\end{bmatrix}$$

**Démonstration**
[$\Longrightarrow$] Supposons l'endomorphisme $u$ trigonalisable. Il existe donc une base de $E$ dans laquelle la matrice de $u$ est de la forme :
$$\begin{bmatrix}\lambda_1&\times&\times\\0&\ddots&\times\\0&0&\lambda_n\end{bmatrix}$$
Son polynôme caractéristique est alors $\prod_{i=1}^n(X-\lambda_i)$, il est scindé.

[$\Longleftarrow$] Raisonnons par récurrence sur la dimension de $E$.
- **Initialisation** – Le résultat est vrai en dimension 1 puisque toute matrice représentative de $u$ est triangulaire supérieure.
- **Hérédité** – Supposons le résultat établi au rang $n-1$, montrons qu'il est encore vrai au rang $n$. Le polynôme caractéristique de $u$ étant scindé et de degré $n\geqslant1$, il admet au moins une racine $\lambda$. En notant $e_1$ un vecteur propre associé, que l'on complète en une base $\mathcal B=(e_1,\dots,e_n)$ de $E$, la matrice de $u$ dans cette base est de la forme :
$$M=\begin{bmatrix}\lambda&\star\\0&M'\end{bmatrix}\quad\text{où }M'\in\mathcal M_{n-1}(\mathbb K)$$
$\chi_M=(X-\lambda)\chi_{M'}$. $\chi_{M'}$ étant scindé, par hypothèse de récurrence, la matrice $M'$ est trigonalisable. On peut alors écrire $T=P'^{-1}M'P'$ avec $P'\in\mathrm{GL}_{n-1}(\mathbb K)$. Considérons alors la matrice :
$$P=\begin{bmatrix}1&0\\0&P'\end{bmatrix}\in\mathrm{GL}_n(\mathbb K)$$
En effectuant un produit par blocs, il vient :
$$P^{-1}MP=\begin{bmatrix}1&0\\0&P'^{-1}\end{bmatrix}\begin{bmatrix}\lambda&\star\\0&M'\end{bmatrix}\begin{bmatrix}1&0\\0&P'\end{bmatrix}=\begin{bmatrix}\lambda&\bullet\\0&P'^{-1}MP'\end{bmatrix}=\begin{bmatrix}\lambda&\bullet\\0&T\end{bmatrix}$$
Cette dernière matrice est bien triangulaire, ce qui achève la démonstration par récurrence. $\blacksquare$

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

## L2 p. 11
On essaie souvent de choisir $(e_1,e_2,e_3)$ de sorte que $\mathrm{Mat}(u)=\begin{bmatrix}\lambda_1&0&0\\0&\lambda_2&1\\0&0&\lambda_2\end{bmatrix}$.

❸ $\lambda$ est racine triple. Là aussi, plusieurs possibilités :
- si $\dim E_\lambda=3$ alors $u$ est diagonalisable. $u=\lambda\mathrm{id}_E$.
- si $\dim E_\lambda=2$ et alors on complète une base $(e_1,e_2)$ de $E_\lambda$ en une base $(e_1,e_2,e_3)$ de $E$. Dans cette base,
$$\mathrm{Mat}(u)=\begin{bmatrix}\lambda_1&0&\times\\0&\lambda_2&\times\\0&0&\lambda_2\end{bmatrix}$$
- si $\dim E_\lambda=1$, la question est plus délicate et sera abordée en fin de chapitre.

**Exercice 6**
Réduire la matrice $M=\begin{bmatrix}8&-1&2\\7&0&2\\-18&3&-4\end{bmatrix}$.

## IV | Endomorphismes nilpotents
Dans cette partie, $E$ désigne toujours un $\mathbb K$-espace vectoriel de dimension finie $n$.

**Définition 6.29 : Endomorphisme nilpotent**
Un endomorphisme $u$ de $E$ est dit nilpotent s'il existe $k\in\mathbb N$ tel que $u^k=0_{\mathcal L(E)}$. On appelle alors indice de nilpotence de $u$ le plus petit de ces entiers $p$.

Si l'on note $p\in\mathbb N^*$ l'indice de nilpotence d'un endomorphisme nilpotent $u$, $u^p=0_{\mathcal L(E)}$ et $u^{p-1}\neq0_{\mathcal L(E)}$.
On définit de façon analogue la propriété de nilpotence d'une matrice.

**Exemple**
La matrice $\begin{bmatrix}3&-3&-1\\2&-2&-2\\-1&1&-1\end{bmatrix}$ est nilpotente. Quel est son indice de nilpotence ?

**Proposition 6.30**
L'indice de nilpotence d'un endomorphisme nilpotent est inférieur ou égal à $\dim(E)$.

**Démonstration**
Soit $p$ l'indice de nilpotence d'un endomorphisme nilpotent $u$. Comme $u^{p-1}\neq0_{\mathcal L(E)}$, il existe $x\in E$ tel que $u^{p-1}(x)\neq0_E$. Montrons alors que la famille $(x,u(x),\dots,u^{p-1}(x))$ est libre.
Soit, pour cela, $(\lambda_0,\dots,\lambda_{p-1})\in\mathbb K^p$ tel que $\lambda_0x+\lambda_1u(x)+\cdots+\lambda_{p-2}u^{p-2}(x)+\lambda_{p-1}u^{p-1}(x)=0_E$. On applique successivement $u,u^2,\dots,u^{p-1}$ de telle sorte que, par nilpotence,
$$\begin{aligned}\lambda_0x+\lambda_1u(x)+\cdots+\lambda_{p-2}u^{p-2}(x)+\lambda_{p-1}u^{p-1}(x)&=0_E\\\lambda_0u(x)+\lambda_1u^2(x)+\cdots+\lambda_{p-2}u^{p-1}(x)&=0_E\\&\ \,\vdots\\\lambda_0u^{p-2}(x)+\lambda_1u^{p-1}(x)&=0_E\\\lambda_0u^{p-1}(x)&=0_E\end{aligned}$$
Comme $u^{p-1}(x)\neq0_E$, on trouve $\lambda_0=0$ puis, en remontant, on a successivement $\lambda_0=\lambda_1=\cdots=\lambda_{p-1}=0$. Nous avons une famille libre de $p$ vecteurs. Nécessairement, $p\leqslant\dim(E)$. $\blacksquare$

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

## L3 p. 8
Remarque : Si $\mathscr{B} = (e_1, \cdots, e_n)$ est une base de trigonalisation de $f$ et $T = \mathrm{Mat}_{\mathscr{B}}(f)$ alors les coefficients diagonaux de $T$ sont les valeurs propres de $f$ comptées avec multiplicité.

Exercice 9. Soit $E$ de dimension finie et $f \in \mathscr{L}(E)$ nilpotent non nul.
Montrer que l’unique valeur propre de $f$ (dans $\mathbb{C}$) est $0$. En déduire $tr(f)$ et $\det(f)$.

Définition 7. (matrice carrée trigonalisable) Soit $A \in \mathscr{M}_n(\mathbb{K})$.
$A$ est trigonalisable dans $\mathbb{K}$ ssi $A$ est semblable à une matrice triangulaire de $\mathscr{M}_n(\mathbb{K})$ :
il existe $P \in \mathscr{M}_n(\mathbb{K})$ inversible et $T \in \mathscr{M}_n(\mathbb{K})$ triangulaire telles que $A = PTP^{-1}$.

Remarque : $A$ est trigonalisable ssi $f \in \mathscr{L}(\mathbb{K}^n)$ canoniquement associé à $A$ est trigonalisable. Les résultats concernant la trigonalisabilité de $f$ s’appliquent naturellement à $A$. En particulier, toute matrice $A \in \mathscr{M}_n(\mathbb{C})$ est trigonalisable dans $\mathbb{C}$ : $\exists (\lambda_1, \ldots, \lambda_n) \in \mathbb{C}^n$,
$$\chi_A(X) = (X - \lambda_1) \cdots (X - \lambda_n), \ \mathrm{tr}(A) = \lambda_1 + \cdots + \lambda_n \text{ et } \det(A) = \lambda_1 \times \cdots \times \lambda_n.$$

Exercice 10. Les matrices suivantes sont-elles trigonalisables dans $\mathbb{R}$ ? Si oui, les trigonaliser.
$$M = \begin{pmatrix} 1 & 1 \\ -1 & 3 \end{pmatrix}, \quad N = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}, \quad K = \begin{pmatrix} 0 & 0 & 1 \\ 2 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \quad L = \begin{pmatrix} 1 & 4 & -2 \\ 0 & 6 & -3 \\ -1 & 4 & 0 \end{pmatrix}.$$

Lycée Jean Perrin — Page 8/8 — Marseille

## L6 p. 6
## Trigonalisation

Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension $n\geqslant 1$ et $u$ un endomorphisme de $E$.

### Endomorphisme trigonalisable

**Définition :** *L'endomorphisme $u$ est dit **trigonalisable** s'il existe une base de $E$ dans laquelle sa matrice est triangulaire (supérieure ou inférieure).*

**Commentaires** ▷ **Trigonaliser** l'endomorphisme $u$ revient à déterminer une **base de trigonalisation** de $u$, c'est-à-dire une base $\mathcal{B}=(e_1,\dots,e_n)$ de $E$ vérifiant :

$$\forall k\in[\![1,n]\!],\quad u(e_k)\in\mathrm{Vect}(e_1,\dots,e_k)\ ;\qquad\text{(sup)}$$

ou vérifiant

$$\forall k\in[\![1,n]\!],\quad u(e_k)\in\mathrm{Vect}(e_k,\dots,e_n).\qquad\text{(inf)}$$

Dans le premier cas, la matrice $\mathrm{Mat}_{\mathcal{B}}(u)$ est triangulaire supérieure ; elle est triangulaire inférieure dans le second cas.

▷ Tout endomorphisme diagonalisable est trigonalisable, mais la réciproque est fausse. Pour savoir si un endomorphisme est ou non trigonalisable, on utilisera le théorème suivant.

> **Théorème 3.17** — Les propositions suivantes sont équivalentes :
> - (i) $u$ est trigonalisable ;
> - (ii) le polynôme caractéristique de $u$ est scindé sur $\mathbb{K}$.

> **Corollaire 3.18** — Tout endomorphisme d'un $\mathbb{C}$-espace vectoriel de dimension finie est trigonalisable.

> **Corollaire 3.19** — On suppose que $\chi_u$ est scindé sur $\mathbb{K}$, c'est-à-dire $\chi_u(X)=\prod_{i=1}^{p}(X-\lambda_i)^{n_i}$. On a alors :
> $$\boxed{\mathrm{Tr}(u)=\sum_{i=1}^{p}n_i\lambda_i\quad\text{et}\quad\det(u)=\prod_{i=1}^{p}\lambda_i^{n_i}}$$

### Matrice trigonalisable

Soit $A\in\mathcal{M}_n(\mathbb{K})$, $n\geqslant 1$.

**Définition :** *La matrice $A$ est dite **trigonalisable** s'il existe une matrice inversible $P\in\mathrm{GL}_n(\mathbb{K})$ telle que la matrice $P^{-1}AP$ soit triangulaire.*

**Commentaires** ▷ Une matrice $A$ est trigonalisable si et seulement si $A$ est semblable à une matrice triangulaire.

▷ Une matrice réelle $A$ est trigonalisable sur $\mathbb{R}$ (resp. sur $\mathbb{C}$) si la matrice $P$ est réelle (resp. complexe).

## L6 p. 7
> **Théorème 3.20** — Les propositions suivantes sont équivalentes :
> - (i) $A$ est trigonalisable ;
> - (ii) le polynôme caractéristique de $A$ est scindé sur $\mathbb{K}$ ;
> - (iii) l'endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A$ est trigonalisable ;
> - (iv) tout endomorphisme d'un $\mathbb{K}$-espace vectoriel de dimension $n$ dont la matrice dans une base est $A$, est trigonalisable.

> **Corollaire 3.21** — Toute matrice de $\mathcal{M}_n(\mathbb{C})$ est trigonalisable.

> **Corollaire 3.22** — Si on suppose que $\chi_A(X)=\prod_{i=1}^{p}(X-\lambda_i)^{n_i}$, on a alors :
> $$\boxed{\mathrm{Tr}(A)=\sum_{i=1}^{p}n_i\lambda_i\quad\text{et}\quad\det(A)=\prod_{i=1}^{p}\lambda_i^{n_i}}$$

## L6 p. 13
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

> **Méthode 3.7** — On applique le **théorème 3.20**, pour cela :
> - on calcule le polynôme caractéristique de $A$ ;
> - on vérifie qu'il est scindé sur $\mathbb{K}$.

**Mise en œuvre : exercice 3.13** et **exercice 3.28**.

**Exemple 3.8** – *Soit $a\in\mathbb{R}$ et $A=\begin{pmatrix}3&a\\2&1\end{pmatrix}$. Déterminer la valeur de $a$ telle que $A$ soit uniquement trigonalisable sur $\mathbb{R}$, non diagonalisable (sur $\mathbb{R}$ et sur $\mathbb{C}$).*

On a $\chi_A(X)=X^2-4X+3-2a=(X-2)^2-(1+2a)$. Plusieurs cas se présentent suivant les valeurs de $1+2a$.

## L6 p. 14
- (i) Si $1+2a>0$, $\chi_A$ est scindé simple sur $\mathbb{R}$ et $A$ est diagonalisable sur $\mathbb{R}$ (**théorème 3.15**).
- (ii) Si $1+2a<0$, $\chi_A$ n'est pas scindé sur $\mathbb{R}$ donc $A$ n'est pas trigonalisable sur $\mathbb{R}$. Cependant puisque $\chi_A$ est scindé simple sur $\mathbb{C}$, $A$ est diagonalisable sur $\mathbb{C}$.
- (iii) Si $1+2a=0$, $\chi_A$ est scindé sur $\mathbb{R}$ et $2$ est l'unique valeur propre de $A$. Si $A$ était diagonalisable, il existerait une matrice inversible $P$ telle que :

$$P^{-1}AP=2I_2\iff A=2I_2.$$

Puisque $A$ est différente de $2I_2$, la matrice $A$ n'est pas diagonalisable. Puisque $\chi_A$ est scindé sur $\mathbb{R}$, elle est trigonalisable sur $\mathbb{R}$.

Finalement, $A$ est trigonalisable, non diagonalisable si et seulement si $a=-1/2$.

## Comment trigonaliser une matrice $A\in\mathcal{M}_3(\mathbb{K})$ sachant que son polynôme caractéristique est $\chi_A(X)=(X-\lambda)^2(X-\beta)$, $\lambda\neq\beta$

> **Méthode 3.8** — On suppose que $E_\lambda(A)$ est de dimension $1$ ($A$ n'est pas diagonalisable).
> - On détermine une base de $E_\lambda(A)$, ce qui revient à déterminer un vecteur propre $X_1$ associé à $\lambda$.
> - On détermine une base de $E_\beta(A)$, ce qui revient à déterminer un vecteur propre $X_2$ associé à $\beta$.
> - On choisit un vecteur $X_3$ de sorte que la famille $(X_1,X_2,X_3)$ soit libre.
> - On introduit $P$ la matrice ayant pour colonnes $X_1$, $X_2$ et $X_3$. On sait que la matrice $P$ est inversible et qu'il existe $(a,b)\in\mathbb{K}^2$ tel que :
>
>   $$P^{-1}AP=\begin{pmatrix}\lambda&0&a\\0&\beta&b\\0&0&\lambda\end{pmatrix}=T.$$
>
> - Pour déterminer les scalaires $a$ et $b$, on utilise l'égalité $AP=PT$ et plus particulièrement la relation obtenue en égalant les troisièmes colonnes de ces matrices :
>
>   $$AX_3=P\begin{pmatrix}a\\b\\\lambda\end{pmatrix}=aX_1+bX_2+\lambda X_3.$$

**Mise en œuvre : exercice 3.13** et **exercice 3.28**.

**Exemple 3.9** – *Trigonaliser la matrice $A=\begin{pmatrix}0&1&1\\1&2&-1\\-1&1&2\end{pmatrix}$*

▷ On a montré (voir **exemple 3.6**) que $\chi_A(X)=(X-2)(X-1)^2$ et que $A$ n'était pas diagonalisable mais trigonalisable puisque $\chi_A$ est scindé sur $\mathbb{R}$.

## L6 p. 15
▷ *Recherche d'une base de $E_1(A)$.* On a :

$$X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in E_1(A)\iff(A-I_3)X=0\iff\begin{pmatrix}-1&1&1\\1&1&-1\\-1&1&1\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=0$$

$$\iff\begin{cases}-x+y+z=0\\x+y-z=0\end{cases}\overset{L_2\leftarrow L_2+L_1}{\iff}\begin{cases}y=0\\x=z\end{cases}.$$

Le vecteur $X_1=\begin{pmatrix}1\\0\\1\end{pmatrix}$ forme une base de $E_1(A)$.

▷ *Recherche d'une base de $E_2(A)$.* On remarque que (voir calcul de $\chi_A$) :

$$A\begin{pmatrix}1\\1\\1\end{pmatrix}=\begin{pmatrix}2\\2\\2\end{pmatrix}=2\begin{pmatrix}1\\1\\1\end{pmatrix};$$

ainsi en posant $X_2=\begin{pmatrix}1\\1\\1\end{pmatrix}$ on détermine une base de $E_2(A)$.

▷ Pour simplifier les calculs, on choisit $X_3$ parmi les vecteurs de la base canonique ; par exemple posons $X_3=\begin{pmatrix}1\\0\\0\end{pmatrix}$. Soit alors $P=\begin{pmatrix}1&1&1\\0&1&0\\1&1&0\end{pmatrix}$. Puisque $\det(P)=-1\neq 0$, $P$ est une matrice inversible et il existe $(a,b)\in\mathbb{R}^2$ tel que :

$$P^{-1}AP=T=\begin{pmatrix}1&0&a\\0&2&b\\0&0&1\end{pmatrix}\iff AP=PT.$$

En particulier, on a :

$$AX_3=P\begin{pmatrix}a\\b\\1\end{pmatrix}\iff\begin{pmatrix}0\\1\\-1\end{pmatrix}=\begin{pmatrix}a+b+1\\b\\a+b\end{pmatrix}.$$

On en déduit que $b=1$ et $a=-2$ et par conséquent :

$$P^{-1}AP=\begin{pmatrix}1&0&-2\\0&2&1\\0&0&1\end{pmatrix}.$$
