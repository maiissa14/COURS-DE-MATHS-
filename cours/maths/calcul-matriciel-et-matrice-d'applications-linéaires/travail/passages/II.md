# Partie II : lignes du tableau

| R64 | Opérations élémentaires sur les lignes (transvection, dilatation, échange) | définition | L2:p9,L3:p11,13 | II.A.1 | mixte ; contradiction C5 (scalaire non nul) |
| R65 | Opérations élémentaires sur les colonnes | définition | L2:p9,L6:p3 | II.A.1 | garder L2 |
| R66 | Deux opérations élémentaires ne commutent pas en général | mise en garde | L2:p23 | II.A.1 | garder L2 |
| R67 | Matrices d'opérations élémentaires (transvection, dilatation, permutation) | définition | L1:p2,L2:p10,L3:p13-14 | II.A.2 | mixte (formules de L2 + description par I_n de L1 et L3) ; contradictions C2 et C5 |
| R68 | Forme des matrices de transvection, de dilatation et de permutation | figure | L2:p10 | II.A.2 | figure à extraire |
| R69 | Exemples de matrices d'opérations élémentaires 4x4 | exemple | L3:p13-14 | II.A.2 | garder L3 |
| R70 | Opérations sur les lignes : multiplication à gauche + preuve | proposition | L1:p2,L2:p10,27-28,L3:p14 | II.A.3 | garder L2 |
| R71 | Opérations sur les colonnes : multiplication à droite + preuve | proposition | L1:p2,L2:p10 | II.A.3 | garder L2 ; attention : A T_{i,j}(λ) agit sur C_j |
| R72 | Exemple 14 : effet de trois matrices d'opérations sur une matrice 3x3 | exemple | L3:p14 | II.A.3 | garder L3 |
| R73 | Matrices équivalentes par lignes | définition | L3:p14 | II.B.1 | HP PTSI ; garder L3 ; contradiction C3 (symbole) |
| R74 | Notation : B s'obtient à partir de A par opérations élémentaires sur les lignes ou les colonnes | notation | L1:p11,L4:p9 | II.B.1 | HP PTSI ; mixte ; contradiction C3 (symbole) |
| R75 | Matrice échelonnée, matrice échelonnée réduite (par lignes) | définition | L3:p14 | II.B.2 | HP PTSI ; garder L3 ; contradiction C7 |
| R76 | Exemple de forme échelonnée et de forme échelonnée réduite | exemple | L3:p14-15 | II.B.2 | HP PTSI ; garder L3 |
| R77 | Matrice échelonnée par rapport aux colonnes | définition | L6:p2 | II.B.2 | HP PTSI ; garder L6 |
| R78 | Exemple de matrice échelonnée par colonnes | exemple | L6:p2-3 | II.B.2 | HP PTSI ; garder L6 |
| R79 | Existence et unicité de la forme échelonnée réduite + preuve de l'existence | théorème | L3:p15-16 | II.B.3 | HP PTSI ; garder L3 ; unicité admise dans la source |
| R80 | Algorithme de Gauss : passage à la forme échelonnée puis échelonnée réduite | méthode | L3:p15-16 | II.B.3 | HP PTSI pour la forme réduite ; l'algorithme est la preuve d'existence, à rédiger aussi comme méthode |
| R81 | Exemple 15 : mise sous forme échelonnée réduite d'une matrice 3x4 | exemple | L3:p16-17 | II.B.3 | HP PTSI ; garder L3 |
| R82 | Écriture matricielle AX = B d'un système linéaire | proposition | L1:p2,L3:p12 | II.C.1 | mixte ; énoncer n équations, p inconnues, tailles de A, X, B |
| R83 | Le système AX = B est compatible si et seulement si B est combinaison linéaire des colonnes de A | remarque | L1:p2 | II.C.2 | garder L1 |
| R84 | Un système linéaire a zéro, une seule ou une infinité de solutions | théorème | L3:p12 | II.C.2 | garder L3 ; sans preuve dans la source |

# Passages sources

## L1 p. 2
**Théorème 12.2.— Propriétés du produit de matrices —.** Soit $A,B,C$ des matrices à coefficients dans $\mathbb{K}$. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :
- $A\times(B\times C)=(A\times B)\times C$
- $A\times(B+C)=A\times B+A\times C$
- $(A+B)\times C=A\times C+B\times C$
- $\lambda(A\times B)=(\lambda A)\times B=A\times(\lambda B)$
- Si $A\in\mathcal{M}_{n,p}$ alors $I_n\times A=A\times I_p=A$
- $A\times O=O$ et $O\times A=O$

**Attention !** même lorsque ces produits sont définis, on n'a pas en général que $A\times B=B\times A$.

**Définition :** Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$, on définit, la :
- **transposée** de $A$, notée $A^T\in\mathcal{M}_{p,n}(\mathbb{K})$ par $\forall(i,j)\in[\![1,p]\!]\times[\![1,n]\!]$, $(A^T)_{i,j}=a_{j,i}$.

**Proposition 12.3.— Propriétés de la transposition —.** Soit $A,B$ des matrices à coefficients dans $\mathbb{K}$, $\lambda,\mu$ des scalaires. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :
- $(\lambda A+\mu B)^T=\lambda A^T+\mu B^T$
- $(A\times B)^T=B^T\times A^T$

## Matrices et systèmes d'équations linéaires

**Proposition 12.4.— Écriture matricielle des systèmes d'équations linéaires —.** Considérons le système de $n$ équations linéaires à $p$ inconnues $(S)$ ci-dessous. On note $A=(a_{i,j})\in\mathcal{M}_{n,p}(\mathbb{K})$ la matrice des coefficients et $B=(b_i)\in\mathcal{M}_{n,1}(\mathbb{K})$ la matrice colonne second membre. On a alors l'écriture matricielle :
$$(S)\ \left\{\begin{array}{l}a_{1,1}x_1+a_{1,2}x_2+\cdots+a_{1,p}x_p=b_1\\ a_{2,1}x_1+a_{2,2}x_2+\cdots+a_{2,p}x_p=b_2\\ \quad\vdots\\ a_{n,1}x_1+a_{n,2}x_2+\cdots+a_{n,p}x_p=b_n\end{array}\right.\iff A\times X=B$$

**Remarque :** le système $(S)$ $AX=B$ est compatible si et seulement si la matrice colonne $B$ est combinaison linéaire des colonnes de $A$.

**Définition :** Soit $(i,j)\in[\![1,n]\!]^2$, $\lambda\in\mathbb{K}$. On définit les **matrices d'opérations élémentaires**.
- La **matrice de dilatation** $D_i^n(\lambda)$ s'obtient en multipliant la $i$-ième ligne de $I_n$ par $\lambda$.
- La **matrice de permutation** $P_{i,j}^n$ s'obtient en échangeant les $i$-ième et $j$-ième lignes de $I_n$.
- La **matrice de transvection** $T_{i,j}^n(\lambda)$ s'obtient en appliquant l'opération $L_i\leftarrow L_i+\lambda L_j$ à $I_n$.

Les opérations élémentaires sur les systèmes d'équations linéaires se traduisent matriciellement.

**Proposition 12.5.—** Étant donné une matrice $A$, on peut agir sur ses lignes en multipliant $A$ à gauche par ces matrices d'opérations élémentaires. Plus précisément,
- L'opération $L_i\leftarrow\lambda L_i$ s'obtient en multipliant $A$ à gauche par $D_i^n(\lambda)$ ;
- L'opération $L_i\leftrightarrow L_j$ s'obtient en multipliant $A$ à gauche par $P_{i,j}^n$ ;
- L'opération $L_i\leftarrow L_i+\lambda L_j$ s'obtient en multipliant $A$ à gauche par $T_{i,j}^n(\lambda)$ ;

**Remarque :** de façon analogue, on peut agir sur les colonnes de $A$ en multipliant $A$ à droite par les matrices d'opérations élémentaires.

## L1 p. 11
$$\begin{pmatrix}1&1&1\\4&1&-2\\5&1&-3\end{pmatrix}\sim\begin{pmatrix}1&1&1\\0&-3&-6\\0&-4&-8\end{pmatrix}\sim\begin{pmatrix}1&1&1\\0&1&2\\0&-4&-8\end{pmatrix}\sim\begin{pmatrix}1&1&1\\0&1&2\\0&0&0\end{pmatrix}$$
Cette dernière matrice est triangulaire et possède un coefficient nul sur la diagonale : elle n'est pas inversible. Donc $A$ n'est pas inversible.

**Notation :** ici $A\sim B$ signifie que $B$ s'obtient à partir de $A$ en lui appliquant un nombre fini d'opérations élémentaires sur les lignes ou sur les colonnes.

**Mise en œuvre : exercice 12.7, exercice 12.9** et **exercice 12.11**.

## Matrices et suites numériques

**Suites géométriques de matrices colonnes**

**Méthode 12.7.— Comment déterminer le terme général d'une suite de matrices**
Soit $(U_n)_{n\in\mathbb{N}}$ la suite de matrices colonnes de taille $p\times1$ définie par la donnée de son premier terme $U_0$ et la relation de récurrence $U_{n+1}=A\,U_n$ où $A$ est une matrice carrée d'ordre $p$. Pour expliciter la matrice $U_n$,
1. On observe que pour tout entier $n\in\mathbb{N}$, $U_n=A^n\,U_0$.
2. Il ne reste plus dès lors qu'à calculer la puissance $n$-ième de la matrice $A$.

**Exemple :** soit $U_0=\begin{pmatrix}1\\1\end{pmatrix}$ et $A=\begin{pmatrix}7&-12\\4&-7\end{pmatrix}$. On souhaite expliciter le terme de rang $n$ de la suite de matrices colonnes vérifiant la relation de récurrence $\forall n\in\mathbb{N}$, $U_{n+1}=A\times U_n$.
1. On observe que $U_n=A^n\times U_0$.
2. On démontre par récurrence par exemple, que $A^n=\begin{pmatrix}4-3\cdot(-1)^n&6\cdot(-1)^n-6\\2-2\cdot(-1)^n&4\cdot(-1)^n-3\end{pmatrix}$.

On peut conclure que $U_n=\begin{pmatrix}3\cdot(-1)^n-2\\2\cdot(-1)^n-1\end{pmatrix}$

La méthode précédente s'applique notamment pour l'étude de suites récurrente (double, triple, etc.) ou pour des suites récurrentes linéaires imbriquées.
- Soit $(u_n)$ la suite définie par la donnée de ses deux premiers termes et la relation de récurrence : $\forall n\in\mathbb{N}$, $u_{n+2}=au_{n+1}+bu_n$. Pour expliciter matriciellement le terme général de la suite $(u_n)$, on introduit une suite de matrice colonnes, $U_n=\begin{pmatrix}u_n\\u_{n+1}\end{pmatrix}$, telle que $U_0=\begin{pmatrix}u_0\\u_1\end{pmatrix}$ et $\forall n\in\mathbb{N}$, $U_{n+1}=\begin{pmatrix}0&1\\b&a\end{pmatrix}\times U_n$.
- Soit $(u_n)$ et $(v_n)$ définies par la donnée de leurs premiers termes $u_0$, $v_0$ et la relation de récurrence
$$\forall n\in\mathbb{N},\left\{\begin{array}{rcl}u_{n+1}&=&au_n+bv_n\\v_{n+1}&=&cu_n+dv_n\end{array}\right.$$
Pour expliciter le terme général de deux suites, on introduit une suite de matrice colonnes, $U_n=\begin{pmatrix}u_n\\v_n\end{pmatrix}$, telle que $U_0=\begin{pmatrix}u_0\\v_0\end{pmatrix}$ et $\forall n\in\mathbb{N}$, $U_{n+1}=\begin{pmatrix}a&b\\c&d\end{pmatrix}\times U_n$

**Mise en œuvre : exercice 12.12, exercice 12.13** et **exercice 12.14**.

## L2 p. 9
**Remarque** On appelle **transposition** des matrices de taille $(n,p)$ l'application :
$$\mathcal{M}_{n,p}(\mathbb{K})\longrightarrow\mathcal{M}_{p,n}(\mathbb{K}),\quad A\longmapsto A^T.$$
Le résultat précédent indique que cette application est linéaire.

**Proposition 8 (Transposition et produit matriciel).** Pour $(A,B)\in\mathcal{M}_{n,p}(\mathbb{K})\times\mathcal{M}_{p,q}(\mathbb{K})$, on a :
$$(AB)^T=B^TA^T.$$

**Démonstration.** On a $AB\in\mathcal{M}_{n,q}(\mathbb{K})$, donc $(AB)^T\in\mathcal{M}_{q,n}(\mathbb{K})$. On constate qu'on a aussi $B^TA^T\in\mathcal{M}_{q,n}(\mathbb{K})$. De plus, pour $(i,j)\in[\![1,q]\!]\times[\![1,n]\!]$, le coefficient d'indice $(i,j)$ de la matrice $(AB)^T$ vaut :
$$\left[(AB)^T\right]_{i,j}=\left[AB\right]_{j,i}=\sum_{k=1}^{p}[A]_{j,k}[B]_{k,i}=\sum_{k=1}^{p}[A^T]_{k,j}[B^T]_{i,k}=\sum_{k=1}^{p}[B^T]_{i,k}[A^T]_{k,j}=\left[B^TA^T\right]_{i,j}.\quad\square$$

### 5 Opérations élémentaires

Nous avons déjà rencontré la notion d'opération élémentaire, dans le chapitre 4, pour des systèmes linéaires. Nous allons ici la définir sur les matrices, en conservant les mêmes notations.
Dans cette section, $A$ désigne un élément de $\mathcal{M}_{n,p}(\mathbb{K})$, dont nous noterons respectivement $L_i$ et $C_j$ sa $i$-ème ligne et sa $j$-ème colonne.

**Définition 8 (Opérations élémentaires sur les lignes d'une matrice).** On appelle **opération élémentaire sur les lignes** de $A$ l'une des trois opérations suivantes :
- $L_i\leftarrow L_i+\lambda L_j$, avec $i\ne j$ et $\lambda\in\mathbb{K}$, appelée **transvection** ;
- $L_i\leftarrow\mu L_i$, avec $\mu\in\mathbb{K}^*$, appelée **dilatation** ;
- $L_i\leftrightarrow L_j$, avec $i\ne j$, appelée **échange** (ou **permutation**).

Sur le même principe, on définit trois types d'opérations élémentaires sur les colonnes d'une matrice :

**Définition 9 (Opérations élémentaires sur les colonnes d'une matrice).** On appelle **opération élémentaire sur les colonnes** de $A$ l'une des trois opérations suivantes :
- **transvection** : $C_i\leftarrow C_i+\lambda C_j$, avec $i\ne j$ et $\lambda\in\mathbb{K}$ ;
- **dilatation** : $C_i\leftarrow\mu C_i$, avec $\mu\in\mathbb{K}^*$ ;
- **échange** (ou **permutation**) : $C_i\leftrightarrow C_j$, avec $i\ne j$.

## L2 p. 10
**Traduction en termes de produit matriciel**

**Définition 10 (Matrices d'opérations élémentaires).**
- On appelle **matrice de transvection** toute matrice de la forme : $T_{i,j,\lambda}=I_n+\lambda E_{i,j}$ avec $i\ne j$ et $\lambda\in\mathbb{K}$.
- On appelle **matrice de dilatation** toute matrice de la forme : $D_{i,\mu}=I_n+(\mu-1)E_{i,i}$ avec $\mu\in\mathbb{K}^*$.
- On appelle **matrice de permutation** toute matrice de la forme : $P_{i,j}=I_n-E_{i,i}-E_{j,j}+E_{i,j}+E_{j,i}$ avec $i\ne j$.

Voici visuellement la forme des trois types de matrices d'opérations élémentaires :
[FIGURE p.10 : forme des matrices de transvection (diagonale de 1, un $\lambda$ hors diagonale, (0) ailleurs), de dilatation (diagonale de 1 avec un $\mu$) et de permutation (diagonale de 1 avec deux 0 sur la diagonale et deux 1 hors diagonale)]

**Proposition 9.** Effectuer une opération élémentaire sur les *lignes* de $A$ revient à multiplier $A$ *à gauche* par la matrice d'opération élémentaire correspondante :
- $T_{i,j,\lambda}A$ est obtenue à partir de $A$ par la transvection $L_i\leftarrow L_i+\lambda L_j$ ;
- $D_{i,\mu}A$ est obtenue à partir de $A$ par la dilatation $L_i\leftarrow\mu L_i$ ;
- $P_{i,j}A$ est obtenue à partir de $A$ par l'échange $L_i\leftrightarrow L_j$.

Démonstration page 689

**Principe de démonstration.** Dans chaque cas, utiliser la définition des matrices d'opérations élémentaires, et comparer aux lignes de $A$ les lignes de la matrice obtenue après produit matriciel.

**Proposition 10.** Effectuer une opération élémentaire sur les *colonnes* de $A$ revient à multiplier $A$ *à droite* par la matrice d'opération élémentaire correspondante :
- $A\,T_{i,j,\lambda}$ est obtenue à partir de $A$ par la transvection $C_j\leftarrow C_j+\lambda C_i$ ;
- $A\,D_{i,\mu}$ est obtenue à partir de $A$ par la dilatation $C_i\leftarrow\mu C_i$ ;
- $A\,P_{i,j}$ est obtenue à partir de $A$ par l'échange $C_i\leftrightarrow C_j$.

**Démonstration.** Analogue à la précédente, en raisonnant cette fois sur les colonnes. On peut aussi déduire ce résultat par transposition à l'aide de la proposition 9. $\square$

## L2 p. 23
**Remarque** Soit $A\in\mathcal{GL}_n(\mathbb{K})$. Notons en respectant l'ordre $E_1,\dots,E_p$ les matrices d'opérations élémentaires *sur les lignes* permettant de transformer $A$ en $I_n$. Alors : $E_p\cdots E_1A=I_n.$
En multipliant à droite par $A^{-1}$, on en déduit : $A^{-1}=E_p\cdots E_1$ ou encore $A^{-1}=E_p\cdots E_1I_n$.

**Point méthode (Calcul de l'inverse d'une matrice par opérations élémentaires)** Étant donné $A\in\mathcal{GL}_n(\mathbb{K})$, on obtient donc $A^{-1}$ en effectuant, sur la matrice $I_n$, les mêmes opérations élémentaires *sur les lignes* que celles qui ont permis de transformer $A$ en $I_n$.

**Ex. 27.** Considérons la matrice $A=\begin{pmatrix}1&1&1\\1&2&3\\1&3&7\end{pmatrix}$. Montrons que $A$ est inversible et calculons son inverse. Pour cela, transformons $A$ en $I_3$ à l'aide d'opérations élémentaires sur les lignes, et appliquons en parallèle ces opérations élémentaires sur la matrice $I_3$.
$$(\,A\mid I_3\,)=\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\1&2&3&0&1&0\\1&3&7&0&0&1\end{array}\right)$$
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&2&-1&1&0\\0&2&6&-1&0&1\end{array}\right)\quad L_2\leftarrow L_2-L_1,\ L_3\leftarrow L_3-L_1$$
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&2&-1&1&0\\0&0&2&1&-2&1\end{array}\right)\quad L_3\leftarrow L_3-2L_2$$
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&2&-1&1&0\\0&0&1&\frac12&-1&\frac12\end{array}\right)\quad L_3\leftarrow\frac12L_3$$
$$\left(\begin{array}{ccc|ccc}1&1&0&\frac12&1&-\frac12\\0&1&0&-2&3&-1\\0&0&1&\frac12&-1&\frac12\end{array}\right)\quad L_1\leftarrow L_1-L_3,\ L_2\leftarrow L_2-2L_3$$
$$\left(\begin{array}{ccc|ccc}1&0&0&\frac52&-2&\frac12\\0&1&0&-2&3&-1\\0&0&1&\frac12&-1&\frac12\end{array}\right)\quad L_1\leftarrow L_1-L_2$$
Conclusion : la matrice $A$ est inversible et $A^{-1}=\dfrac12\begin{pmatrix}5&-4&1\\-4&6&-2\\1&-2&1\end{pmatrix}$.

**Attention** En général, deux opérations élémentaires ne commutent pas : l'ordre dans lequel on les applique importe. Par conséquent, on ne s'autorisera à effectuer plusieurs opérations élémentaires lors d'une seule étape uniquement après avoir vérifié que celles-ci commutent (comme c'est le cas pour les transvections $L_2\leftarrow L_2-L_1$ et $L_3\leftarrow L_3-L_1$ lors de la deuxième étape de l'exemple précédent).

## L2 p. 27
**Proposition 5**
- Soit $A=(a_{k,\ell})_{(k,\ell)\in[\![1,n]\!]\times[\![1,p]\!]}\in\mathcal{M}_{n,p}(\mathbb{K})$ et $E_{i,j}\in\mathcal{M}_{q,n}(\mathbb{K})$. On a :
$$A=\sum_{1\le k\le n,\,1\le\ell\le p}a_{k,\ell}E_{k,\ell}\quad\text{donc}\quad E_{i,j}A=\sum_{1\le k\le n,\,1\le\ell\le p}a_{k,\ell}E_{i,j}E_{k,\ell}.$$
En utilisant le résultat de la proposition 4 de la page 669, on a :
$$E_{i,j}A=\sum_{1\le k\le n,\,1\le\ell\le p}a_{k,\ell}\,\delta_{k,j}E_{i,\ell}=\sum_{1\le\ell\le p}a_{j,\ell}E_{i,\ell},$$
ce qui justifie la forme annoncée pour la matrice $E_{i,j}A$.
- Soit $A=(a_{k,\ell})_{(k,\ell)\in[\![1,n]\!]\times[\![1,p]\!]}\in\mathcal{M}_{n,p}(\mathbb{K})$ et $E_{i,j}\in\mathcal{M}_{p,q}(\mathbb{K})$. On a :
$$A=\sum_{1\le k\le n,\,1\le\ell\le p}a_{k,\ell}E_{k,\ell}\quad\text{donc}\quad AE_{i,j}=\sum_{1\le k\le n,\,1\le\ell\le p}a_{k,\ell}E_{k,\ell}E_{i,j}.$$
En utilisant la proposition 4 de la page 669, on a :
$$AE_{i,j}=\sum_{1\le k\le n,\,1\le\ell\le p}a_{k,\ell}\,\delta_{\ell,i}E_{k,j}=\sum_{1\le k\le n}a_{k,i}E_{k,j},$$
ce qui justifie le résultat annoncé.

**Proposition 6** Notons $a_{i,j}$ et $b_{i,j}$ les coefficients d'indice $(i,j)$ de $A$ et $B$ respectivement.
- Soit $j\in[\![1,q]\!]$. Montrons que la $j$-ème colonne de $AB$ vaut $AC_j$, en montrant l'égalité de leurs coefficients. Pour $i\in[\![1,n]\!]$ :
  - le $i$-ème coefficient de la $j$-ème colonne de $AB$ est le coefficient d'indice $(i,j)$ de $AB$ : $[AB]_{i,j}=\sum_{k=1}^{p}a_{i,k}b_{k,j}$ ;
  - le $i$-ème coefficient de la matrice colonne $AC_j$ vaut : $[AC_j]_{i,1}=\sum_{k=1}^{p}a_{i,k}[C_j]_{k,1}=\sum_{k=1}^{p}a_{i,k}b_{k,j}$.
  D'où le résultat.
- Le second point de la proposition s'obtient de la même manière : on montre, en regardant les coefficients, que la $i$-ème ligne de la matrice $AB$ est $L_iB$.

**Proposition 9** Notons $L_1,\dots,L_n$ les lignes de la matrice $A\in\mathcal{M}_{n,p}(\mathbb{K})$.
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\ne j$, et $\lambda\in\mathbb{K}$. On a : $T_{i,j,\lambda}A=(I_n+\lambda E_{i,j})A=A+\lambda E_{i,j}A.$
Or, $E_{i,j}A$ est la matrice dont les lignes sont nulles, exceptée la $i$-ème qui vaut $L_j$. Par conséquent, les lignes de la matrice $T_{i,j,\lambda}A$ sont celles de $A$, exceptée la $i$-ème qui vaut $L_i+\lambda L_j$. Ainsi, la matrice $T_{i,j,\lambda}A$ est bien obtenue à partir de $A$ par la transvection $L_i\leftarrow L_i+\lambda L_j$.
- Soit $(i,\mu)\in[\![1,n]\!]\times\mathbb{K}^*$. On a : $D_{i,\mu}A=(I_n+(\mu-1)E_{i,i})A=A+(\mu-1)E_{i,i}A.$
Or, les lignes de $E_{i,i}A$ sont nulles, exceptée la $i$-ème qui vaut $L_i$. Par conséquent, les lignes de $D_{i,\mu}A$ sont celles de $A$, exceptée la $i$-ème qui vaut $(1+(\mu-1))L_i$, i.e. $\mu L_i$. Ainsi, la matrice $D_{i,\mu}A$ est bien obtenue à partir de $A$ par la dilatation $L_i\leftarrow\mu L_i$.

## L2 p. 28
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\ne j$. On a :
$$P_{i,j}A=(I_n-E_{i,i}-E_{j,j}+E_{i,j}+E_{j,i})A=A-E_{i,i}A-E_{j,j}A+E_{i,j}A+E_{j,i}A.$$
  - Pour $k\in[\![1,n]\!]\setminus\{i,j\}$, les $k$-ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles ; par conséquent, la $k$-ième ligne de $P_{i,j}A$ vaut $L_k$ ;
  - les $i$-èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$-èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$-ème ligne de $P_{i,j}A$ vaut $L_i-L_i+L_j$, i.e. $L_j$ ;
  - par un raisonnement analogue, la $j$-ème ligne de $P_{i,j}A$ vaut $L_j-L_j+L_i$, i.e. $L_i$.
  Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i\leftrightarrow L_j$.

[Passage écarté : démonstration de la proposition 12 (systèmes linéaires)]

**Proposition 16**
- Soit $(A,B)\in\mathcal{T}_n^+(\mathbb{K})^2$. En notant $a_{i,j}$ et $b_{i,j}$ les coefficients des matrices $A$ et $B$, on a, pour $1\le k<i\le n$ :
$$[AB]_{i,k}=\sum_{j=1}^{n}a_{i,j}\,b_{j,k}.\qquad(*)$$
Soit $j\in[\![1,n]\!]$ :
  - si $j>k$, alors $b_{j,k}=0$ car $B$ est triangulaire supérieure ;
  - si $j\le k$, alors $j<i$ (puisque $k<i$) et donc $a_{i,j}=0$ car $A$ est triangulaire supérieure.
Donc tous les termes intervenant dans la somme de la relation $(*)$ sont nuls, et l'on en déduit que $[AB]_{i,k}$ est nul. Par suite, $AB$ est une matrice triangulaire supérieure.
On peut de plus remarquer que, pour tout $i\in[\![1,n]\!]$ : $[AB]_{i,i}=a_{i,i}\,b_{i,i}$.
- Si $(A,B)\in\mathcal{T}_n^-(\mathbb{K})^2$, alors la relation $AB=\left((AB)^T\right)^T=(B^TA^T)^T$ donne, d'après le point précédent, que $AB$ est la transposée d'une matrice triangulaire supérieure, donc est triangulaire inférieure.

## L3 p. 11
de cette matrice augmentée, on effectue des opérations élémentaires jusqu'à obtenir le tableau $(I\mid B)$. Et alors $B=A^{-1}$.

Ces opérations élémentaires sur les lignes sont :
1. $L_i\leftarrow\lambda L_i$ avec $\lambda\ne0$ : on peut multiplier une ligne par un réel non nul (ou un élément de $\mathbb{K}\setminus\{0\}$).
2. $L_i\leftarrow L_i+\lambda L_j$ avec $\lambda\in\mathbb{K}$ (et $j\ne i$) : on peut ajouter à la ligne $L_i$ un multiple d'une autre ligne $L_j$.
3. $L_i\longleftrightarrow L_j$ : on peut échanger deux lignes.

N'oubliez pas : tout ce que vous faites sur la partie gauche de la matrice augmentée, vous devez aussi le faire sur la partie droite.

### 4.3. Un exemple

Calculons l'inverse de $A=\begin{pmatrix}1&2&1\\4&0&-1\\-1&2&2\end{pmatrix}$.
Voici la matrice augmentée, avec les lignes numérotées :
$$(A\mid I)=\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\4&0&-1&0&1&0\\-1&2&2&0&0&1\end{array}\right)\begin{matrix}L_1\\L_2\\L_3\end{matrix}$$
On applique la méthode de Gauss pour faire apparaître des 0 sur la première colonne, d'abord sur la deuxième ligne par l'opération élémentaire $L_2\leftarrow L_2-4L_1$ qui conduit à la matrice augmentée :
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&-8&-5&-4&1&0\\-1&2&2&0&0&1\end{array}\right)\quad L_2\leftarrow L_2-4L_1$$
Puis un 0 sur la première colonne, à la troisième ligne, avec $L_3\leftarrow L_3+L_1$ :
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&-8&-5&-4&1&0\\0&4&3&1&0&1\end{array}\right)\quad L_3\leftarrow L_3+L_1$$
On multiplie la ligne $L_2$ afin qu'elle commence par 1 :
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&1&\frac58&\frac12&-\frac18&0\\0&4&3&1&0&1\end{array}\right)\quad L_2\leftarrow-\tfrac18L_2$$
On continue afin de faire apparaître des 0 partout sous la diagonale, et on multiplie la ligne $L_3$. Ce qui termine la première partie de la méthode de Gauss :
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&1&\frac58&\frac12&-\frac18&0\\0&0&\frac12&-1&\frac12&1\end{array}\right)\quad L_3\leftarrow L_3-4L_2$$
puis
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&1&\frac58&\frac12&-\frac18&0\\0&0&1&-2&1&2\end{array}\right)\quad L_3\leftarrow2L_3$$
Il ne reste plus qu'à « remonter » pour faire apparaître des zéros au-dessus de la diagonale :
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&1&0&\frac74&-\frac34&-\frac54\\0&0&1&-2&1&2\end{array}\right)\quad L_2\leftarrow L_2-\tfrac58L_3$$

## L3 p. 12
puis
$$\left(\begin{array}{ccc|ccc}1&0&0&-\frac12&\frac12&\frac12\\0&1&0&\frac74&-\frac34&-\frac54\\0&0&1&-2&1&2\end{array}\right)\quad L_1\leftarrow L_1-2L_2-L_3$$
Ainsi l'inverse de $A$ est la matrice obtenue à droite et après avoir factorisé tous les coefficients par $\frac14$, on a obtenu :
$$A^{-1}=\frac14\begin{pmatrix}-2&2&2\\7&-3&-5\\-8&4&8\end{pmatrix}$$
Pour se rassurer sur ses calculs, on n'oublie pas de vérifier rapidement que $A\times A^{-1}=I$.

**Mini-exercices.**
1. Si possible calculer l'inverse des matrices : $\begin{pmatrix}3&1\\7&2\end{pmatrix}$, $\begin{pmatrix}2&-3\\-5&4\end{pmatrix}$, $\begin{pmatrix}0&2\\3&0\end{pmatrix}$, $\begin{pmatrix}\alpha+1&1\\2&\alpha\end{pmatrix}$.
2. Soit $A(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$. Calculer $A(\theta)^{-1}$.
3. Calculer l'inverse des matrices : $\begin{pmatrix}1&3&0\\2&1&-1\\-2&1&1\end{pmatrix}$, $\begin{pmatrix}2&-2&1\\3&0&5\\1&1&2\end{pmatrix}$, $\begin{pmatrix}1&0&1&0\\0&2&-2&0\\-1&2&0&1\\0&2&1&3\end{pmatrix}$, $\begin{pmatrix}2&1&1&1\\1&0&0&1\\0&1&-1&2\\0&1&1&0\end{pmatrix}$, $\begin{pmatrix}1&1&1&0&0\\0&1&2&0&0\\-1&1&2&0&0\\0&0&0&2&1\\0&0&0&5&3\end{pmatrix}$.

## 5. Inverse d'une matrice : systèmes linéaires et matrices élémentaires
### 5.1. Matrices et systèmes linéaires

Le système linéaire
$$\begin{cases}a_{11}x_1+a_{12}x_2+\cdots+a_{1p}x_p=b_1\\a_{21}x_1+a_{22}x_2+\cdots+a_{2p}x_p=b_2\\\qquad\dots\\a_{n1}x_1+a_{n2}x_2+\cdots+a_{np}x_p=b_n\end{cases}$$
peut s'écrire sous forme matricielle :
$$\underbrace{\begin{pmatrix}a_{11}&\dots&a_{1p}\\a_{21}&\dots&a_{2p}\\\vdots&&\vdots\\a_{n1}&\dots&a_{np}\end{pmatrix}}_{A}\underbrace{\begin{pmatrix}x_1\\x_2\\\vdots\\x_p\end{pmatrix}}_{X}=\underbrace{\begin{pmatrix}b_1\\b_2\\\vdots\\b_n\end{pmatrix}}_{B}.$$
On appelle $A\in M_{n,p}(\mathbb{K})$ la matrice des coefficients du système. $B\in M_{n,1}(\mathbb{K})$ est le vecteur du second membre. Le vecteur $X\in M_{p,1}(\mathbb{K})$ est une solution du système si et seulement si
$$AX=B.$$
Nous savons que :

**Théorème 1.** Un système d'équations linéaires n'a soit aucune solution, soit une seule solution, soit une infinité de solutions.

## L3 p. 13
### 5.2. Matrices inversibles et systèmes linéaires

Considérons le cas où le nombre d'équations égale le nombre d'inconnues :
$$\underbrace{\begin{pmatrix}a_{11}&\dots&a_{1n}\\a_{21}&\dots&a_{2n}\\\vdots&&\vdots\\a_{n1}&\dots&a_{nn}\end{pmatrix}}_{A}\underbrace{\begin{pmatrix}x_1\\x_2\\\vdots\\x_n\end{pmatrix}}_{X}=\underbrace{\begin{pmatrix}b_1\\b_2\\\vdots\\b_n\end{pmatrix}}_{B}.$$
Alors $A\in M_n(\mathbb{K})$ est une matrice carrée et $B$ un vecteur de $M_{n,1}(\mathbb{K})$. Pour tout second membre, nous pouvons utiliser les matrices pour trouver la solution du système linéaire.

**Proposition 10.** Si la matrice $A$ est inversible, alors la solution du système $AX=B$ est unique et est :
$$\boxed{X=A^{-1}B.}$$
La preuve est juste de vérifier que si $X=A^{-1}B$, alors $AX=A\left(A^{-1}B\right)=\left(AA^{-1}\right)B=I\cdot B=B$. Réciproquement si $AX=B$, alors nécessairement $X=A^{-1}B$. Nous verrons bientôt que si la matrice n'est pas inversible, alors soit il n'y a pas de solution, soit une infinité.

### 5.3. Les matrices élémentaires

Pour calculer l'inverse d'une matrice $A$, et aussi pour résoudre des systèmes linéaires, nous avons utilisé trois opérations élémentaires sur les lignes qui sont :
1. $L_i\leftarrow\lambda L_i$ avec $\lambda\ne0$ : on peut multiplier une ligne par un réel non nul (ou un élément de $\mathbb{K}\setminus\{0\}$).
2. $L_i\leftarrow L_i+\lambda L_j$ avec $\lambda\in\mathbb{K}$ (et $j\ne i$) : on peut ajouter à la ligne $L_i$ un multiple d'une autre ligne $L_j$.
3. $L_i\longleftrightarrow L_j$ : on peut échanger deux lignes.

Nous allons définir trois matrices élémentaires $E_{L_i\leftarrow\lambda L_i}$, $E_{L_i\leftarrow L_i+\lambda L_j}$, $E_{L_i\leftrightarrow L_j}$ correspondant à ces opérations. Plus précisément, le produit $E\times A$ correspondra à l'opération élémentaire sur $A$. Voici les définitions accompagnées d'exemples.

1. La matrice $E_{L_i\leftarrow\lambda L_i}$ est la matrice obtenue en multipliant par $\lambda$ la $i$-ème ligne de la matrice identité $I_n$, où $\lambda$ est un nombre réel non nul.
$$E_{L_2\leftarrow5L_2}=\begin{pmatrix}1&0&0&0\\0&5&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$$
2. La matrice $E_{L_i\leftarrow L_i+\lambda L_j}$ est la matrice obtenue en ajoutant $\lambda$ fois la $j$-ème ligne de $I_n$ à la $i$-ème ligne de $I_n$.
$$E_{L_2\leftarrow L_2-3L_1}=\begin{pmatrix}1&0&0&0\\-3&1&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$$
3. La matrice $E_{L_i\leftrightarrow L_j}$ est la matrice obtenue en permutant les $i$-ème et $j$-ème lignes de $I_n$.

## L3 p. 14
$$E_{L_2\leftrightarrow L_4}=E_{L_4\leftrightarrow L_2}=\begin{pmatrix}1&0&0&0\\0&0&0&1\\0&0&1&0\\0&1&0&0\end{pmatrix}$$
Les opérations élémentaires sur les lignes sont réversibles, ce qui entraîne l'inversibilité des matrices élémentaires.

Le résultat de la multiplication d'un matrice élémentaire $E$ par $A$ est la matrice obtenue en effectuant l'opération élémentaire correspondante sur $A$. Ainsi :
1. La matrice $E_{L_i\leftarrow\lambda L_i}\times A$ est la matrice obtenue en multipliant par $\lambda$ la $i$-ème ligne de $A$.
2. La matrice $E_{L_i\leftarrow L_i+\lambda L_j}\times A$ est la matrice obtenue en ajoutant $\lambda$ fois la $j$-ème ligne de $A$ à la $i$-ème ligne de $A$.
3. La matrice $E_{L_i\leftrightarrow L_j}\times A$ est la matrice obtenue en permutant les $i$-ème et $j$-ème lignes de $A$.

**Exemple 14.**
1. $$E_{L_2\leftarrow\frac13L_2}\times A=\begin{pmatrix}1&0&0\\0&\frac13&0\\0&0&1\end{pmatrix}\times\begin{pmatrix}x_1&x_2&x_3\\y_1&y_2&y_3\\z_1&z_2&z_3\end{pmatrix}=\begin{pmatrix}x_1&x_2&x_3\\\frac13y_1&\frac13y_2&\frac13y_3\\z_1&z_2&z_3\end{pmatrix}$$
2. $$E_{L_1\leftarrow L_1-7L_3}\times A=\begin{pmatrix}1&0&-7\\0&1&0\\0&0&1\end{pmatrix}\times\begin{pmatrix}x_1&x_2&x_3\\y_1&y_2&y_3\\z_1&z_2&z_3\end{pmatrix}=\begin{pmatrix}x_1-7z_1&x_2-7z_2&x_3-7z_3\\y_1&y_2&y_3\\z_1&z_2&z_3\end{pmatrix}$$
3. $$E_{L_2\leftrightarrow L_3}\times A=\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix}\times\begin{pmatrix}x_1&x_2&x_3\\y_1&y_2&y_3\\z_1&z_2&z_3\end{pmatrix}=\begin{pmatrix}x_1&x_2&x_3\\z_1&z_2&z_3\\y_1&y_2&y_3\end{pmatrix}$$

### 5.4. Équivalence à une matrice échelonnée

**Définition 8.** Deux matrices $A$ et $B$ sont dites **équivalentes par lignes** si l'une peut être obtenue à partir de l'autre par une suite d'opérations élémentaires sur les lignes. On note $A\sim B$.

**Définition 9.** Une matrice est **échelonnée** si :
- le nombre de zéros commençant une ligne croît strictement ligne par ligne jusqu'à ce qu'il ne reste plus que des zéros.

Elle est **échelonnée réduite** si en plus :
- le premier coefficient non nul d'une ligne (non nulle) vaut 1 ;
- et c'est le seul élément non nul de sa colonne.

Exemple d'une matrice échelonnée (à gauche) et échelonnée réduite (à droite) ; les $*$ désignent des

## L3 p. 15
coefficients quelconques, les $+$ des coefficients non nuls :
$$\begin{pmatrix}+&*&*&*&*&*&*\\0&0&+&*&*&*&*\\0&0&0&+&*&*&*\\0&0&0&0&0&0&+\\0&0&0&0&0&0&0\\0&0&0&0&0&0&0\end{pmatrix}\qquad\begin{pmatrix}1&*&0&0&*&*&0\\0&0&1&0&*&*&0\\0&0&0&1&*&*&0\\0&0&0&0&0&0&1\\0&0&0&0&0&0&0\\0&0&0&0&0&0&0\end{pmatrix}$$

**Théorème 2.** Étant donnée une matrice $A\in M_{n,p}(\mathbb{K})$, il existe une unique matrice échelonnée réduite $U$ obtenue à partir de $A$ par des opérations élémentaires sur les lignes.

Ce théorème permet donc de se ramener par des opérations élémentaires à des matrices dont la structure est beaucoup plus simple : les matrices échelonnées réduites.

*Démonstration.* Nous admettons l'unicité. L'existence se démontre grâce à l'algorithme de Gauss. L'idée générale consiste à utiliser des substitutions de lignes pour placer des zéros là où il faut de façon à créer d'abord une forme échelonnée, puis une forme échelonnée réduite.

Soit $A$ une matrice $n\times p$ quelconque.

**Partie A. Passage à une forme échelonnée.**
**Étape A.1.** *Choix du pivot.* On commence par inspecter la première colonne. Soit elle ne contient que des zéros, auquel cas on passe directement à l'étape A.3, soit elle contient au moins un terme non nul. On choisit alors un tel terme, que l'on appelle le **pivot**. Si c'est le terme $a_{11}$, on passe directement à l'étape A.2 ; si c'est un terme $a_{i1}$ avec $i\ne1$, on échange les lignes 1 et $i$ ($L_1\longleftrightarrow L_i$) et on passe à l'étape A.2.
Au terme de l'étape A.1, soit la matrice $A$ a sa première colonne nulle (à gauche) ou bien on obtient une matrice équivalente dont le premier coefficient $a'_{11}$ est non nul (à droite) :
$$\begin{pmatrix}0&a_{12}&\cdots&a_{1j}&\cdots&a_{1p}\\0&a_{22}&\cdots&a_{2j}&\cdots&a_{2p}\\\vdots&\vdots&&\vdots&&\vdots\\0&a_{i2}&\cdots&a_{ij}&\cdots&a_{ip}\\\vdots&\vdots&&\vdots&&\vdots\\0&a_{n2}&\cdots&a_{nj}&\cdots&a_{np}\end{pmatrix}=A\quad\text{ou}\quad\begin{pmatrix}a'_{11}&a'_{12}&\cdots&a'_{1j}&\cdots&a'_{1p}\\a'_{21}&a'_{22}&\cdots&a'_{2j}&\cdots&a'_{2p}\\\vdots&\vdots&&\vdots&&\vdots\\a'_{i1}&a'_{i2}&\cdots&a'_{ij}&\cdots&a'_{ip}\\\vdots&\vdots&&\vdots&&\vdots\\a'_{n1}&a'_{n2}&\cdots&a'_{nj}&\cdots&a'_{np}\end{pmatrix}\sim A.$$
**Étape A.2.** *Élimination.* On ne touche plus à la ligne 1, et on se sert du pivot $a'_{11}$ pour éliminer tous les termes $a'_{i1}$ (avec $i\ge2$) situés sous le pivot. Pour cela, il suffit de remplacer la ligne $i$ par elle-même moins $\frac{a'_{i1}}{a'_{11}}\times$ la ligne 1, ceci pour $i=2,\dots,n$ : $L_2\leftarrow L_2-\frac{a'_{21}}{a'_{11}}L_1$, $L_3\leftarrow L_3-\frac{a'_{31}}{a'_{11}}L_1$,…
Au terme de l'étape A.2, on a obtenu une matrice de la forme
$$\begin{pmatrix}a'_{11}&a'_{12}&\cdots&a'_{1j}&\cdots&a'_{1p}\\0&a''_{22}&\cdots&a''_{2j}&\cdots&a''_{2p}\\\vdots&\vdots&&\vdots&&\vdots\\0&a''_{i2}&\cdots&a''_{ij}&\cdots&a''_{ip}\\\vdots&\vdots&&\vdots&&\vdots\\0&a''_{n2}&\cdots&a''_{nj}&\cdots&a''_{np}\end{pmatrix}\sim A.$$

## L3 p. 16
**Étape A.3.** *Boucle.* Au début de l'étape A.3, on a obtenu dans tous les cas de figure une matrice de la forme
$$\begin{pmatrix}a^1_{11}&a^1_{12}&\cdots&a^1_{1j}&\cdots&a^1_{1p}\\0&a^1_{22}&\cdots&a^1_{2j}&\cdots&a^1_{2p}\\\vdots&\vdots&&\vdots&&\vdots\\0&a^1_{i2}&\cdots&a^1_{ij}&\cdots&a^1_{ip}\\\vdots&\vdots&&\vdots&&\vdots\\0&a^1_{n2}&\cdots&a^1_{nj}&\cdots&a^1_{np}\end{pmatrix}\sim A$$
dont la première colonne est bien celle d'une matrice échelonnée. On va donc conserver cette première colonne. Si $a^1_{11}\ne0$, on conserve aussi la première ligne, et l'on repart avec l'étape A.1 en l'appliquant cette fois à la sous-matrice $(n-1)\times(p-1)$ (ci-dessous à gauche : on « oublie » la première ligne et la première colonne de $A$) ; si $a^1_{11}=0$, on repart avec l'étape A.1 en l'appliquant à la sous-matrice $n\times(p-1)$ (à droite, on « oublie » la première colonne) :
$$\begin{pmatrix}a^1_{22}&\cdots&a^1_{2j}&\cdots&a^1_{2p}\\\vdots&&\vdots&&\vdots\\a^1_{i2}&\cdots&a^1_{ij}&\cdots&a^1_{ip}\\\vdots&&\vdots&&\vdots\\a^1_{n2}&\cdots&a^1_{nj}&\cdots&a^1_{np}\end{pmatrix}\qquad\begin{pmatrix}a^1_{12}&\cdots&a^1_{1j}&\cdots&a^1_{1p}\\a^1_{22}&\cdots&a^1_{2j}&\cdots&a^1_{2p}\\\vdots&&\vdots&&\vdots\\a^1_{i2}&\cdots&a^1_{ij}&\cdots&a^1_{ip}\\\vdots&&\vdots&&\vdots\\a^1_{n2}&\cdots&a^1_{nj}&\cdots&a^1_{np}\end{pmatrix}$$
Au terme de cette deuxième itération de la boucle, on aura obtenu une matrice de la forme
$$\begin{pmatrix}a^1_{11}&a^1_{12}&\cdots&a^1_{1j}&\cdots&a^1_{1p}\\0&a^2_{22}&\cdots&a^2_{2j}&\cdots&a^2_{2p}\\\vdots&\vdots&&\vdots&&\vdots\\0&0&\cdots&a^2_{ij}&\cdots&a^2_{ip}\\\vdots&\vdots&&\vdots&&\vdots\\0&0&\cdots&a^2_{nj}&\cdots&a^2_{np}\end{pmatrix}\sim A,$$
et ainsi de suite.
Comme chaque itération de la boucle travaille sur une matrice qui a une colonne de moins que la précédente, alors au bout d'au plus $p-1$ itérations de la boucle, on aura obtenu une matrice échelonnée.

**Partie B. Passage à une forme échelonnée réduite.**
**Étape B.1.** *Homothéties.* On repère le premier élément non nul de chaque ligne non nulle, et on multiplie cette ligne par l'inverse de cet élément. Exemple : si le premier élément non nul de la ligne $i$ est $\alpha\ne0$, alors on effectue $L_i\leftarrow\frac1\alpha L_i$. Ceci crée une matrice échelonnée avec des 1 en position de pivots.

**Étape B.2.** *Élimination.* On élimine les termes situés au-dessus des positions de pivot comme précédemment, en procédant à partir du bas à droite de la matrice. Ceci ne modifie pas la structure échelonnée de la matrice en raison de la disposition des zéros dont on part. $\square$

**Exemple 15.** Soit
$$A=\begin{pmatrix}1&2&3&4\\0&2&4&6\\-1&0&1&0\end{pmatrix}.$$

## L3 p. 17
**A. Passage à une forme échelonnée.**
Première itération de la boucle, étape A.1. Le choix du pivot est tout fait, on garde $a^1_{11}=1$.
Première itération de la boucle, étape A.2. On ne fait rien sur la ligne 2 qui contient déjà un zéro en bonne position et on remplace la ligne 3 par $L_3\leftarrow L_3+L_1$. On obtient
$$A\sim\begin{pmatrix}1&2&3&4\\0&2&4&6\\0&2&4&4\end{pmatrix}.$$
Deuxième itération de la boucle, étape A.1. Le choix du pivot est tout fait, on garde $a^2_{22}=2$.
Deuxième itération de la boucle, étape A.2. On remplace la ligne 3 avec l'opération $L_3\leftarrow L_3-L_2$. On obtient
$$A\sim\begin{pmatrix}1&2&3&4\\0&2&4&6\\0&0&0&-2\end{pmatrix}.$$
Cette matrice est échelonnée.

**B. Passage à une forme échelonnée réduite.**
Étape B.1, homothéties. On multiplie la ligne 2 par $\frac12$ et la ligne 3 par $-\frac12$ et l'on obtient
$$A\sim\begin{pmatrix}1&2&3&4\\0&1&2&3\\0&0&0&1\end{pmatrix}.$$
Étape B.2, première itération. On ne touche plus à la ligne 3 et on remplace la ligne 2 par $L_2\leftarrow L_2-3L_3$ et $L_1\leftarrow L_1-4L_3$. On obtient
$$A\sim\begin{pmatrix}1&2&3&0\\0&1&2&0\\0&0&0&1\end{pmatrix}.$$
Étape B.2, deuxième itération. On ne touche plus à la ligne 2 et on remplace la ligne 1 par $L_1\leftarrow L_1-2L_2$. On obtient
$$A\sim\begin{pmatrix}1&0&-1&0\\0&1&2&0\\0&0&0&1\end{pmatrix}$$
qui est bien échelonnée et réduite.

### 5.5. Matrices élémentaires et inverse d'une matrice

**Théorème 3.** Soit $A\in M_n(\mathbb{K})$. La matrice $A$ est inversible si et seulement si sa forme échelonnée réduite est la matrice identité $I_n$.

*Démonstration.* Notons $U$ la forme échelonnée réduite de $A$. Et notons $E$ le produit de matrices élémentaires tel que $EA=U$.
$\Longleftarrow$ Si $U=I_n$ alors $EA=I_n$. Ainsi par définition, $A$ est inversible et $A^{-1}=E$.
$\Longrightarrow$ Nous allons montrer que si $U\ne I_n$, alors $A$ n'est pas inversible.
- Supposons $U\ne I_n$. Alors la dernière ligne de $U$ est nulle (sinon il y aurait un pivot sur chaque ligne donc ce serait $I_n$).
- Cela entraîne que $U$ n'est pas inversible : en effet, pour tout matrice carrée $V$, la dernière ligne de $UV$ est nulle ; on n'aura donc jamais $UV=I_n$.
- Alors, $A$ n'est pas inversible non plus : en effet, si $A$ était inversible, on aurait $U=EA$ et $U$ serait inversible comme produit de matrices inversibles ($E$ est inversible car c'est un produit de matrices élémentaires qui sont inversibles).

## L4 p. 9
**Méthode 19.7.— Comment calculer le rang d'une famille de vecteurs**
$\mathcal{A}=(a_1,\dots,a_p)$ une famille de $p$ vecteurs de $E_n$. Pour calculer le rang de $\mathcal{A}$ :
1. Déterminer la matrice $A$ représentative de $\mathcal{A}$ dans une base $\mathcal{E}$ de $E_p$.
2. Calculer le rang $r$ de $A$ grâce à la **méthode 19.9**.
3. Conclure $\mathrm{Rg}(\mathcal{A})=\mathrm{Rg}(A)=r$.

**Méthode 19.8.— Comment calculer le rang d'une application linéaire**
Soit $a\in\mathcal{L}(E_p,F_n)$ une application linéaire de $E_p$ vers $F_n$. Pour calculer le rang de $a$ :
1. Déterminer la matrice $A$ représentative de $a$ relative à des bases $\mathcal{E}$ et $\mathcal{F}$ de $E_p$ et $F_n$.
2. Calculer le rang $r$ de $A$ grâce à la **méthode 19.9**.
3. Conclure $\mathrm{Rg}(a)=\mathrm{Rg}(A)=r$.

**Calcul du rang d'une matrice par la méthode de Gauss**
Grâce à l'utilisation répétée de la **proposition 19.12** sur les lignes et/ou sur les colonnes, la méthode du **pivot de Gauss** permet d'échelonner une matrice de proche en proche en conservant le rang à chaque étape. Le rang de $A$ est alors égal au rang de sa **réduite de Gauss** $E$ :

**Méthode 19.9.— Comment calculer le rang de $A$ par la méthode de Gauss**
Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$.
1. À l'aide d'opérations élémentaires sur les lignes (ou sur les colonnes), on échelonne $A$ de proche en proche jusqu'à obtenir sa réduite de Gauss, il s'agit d'une matrice échelonnée $E$ de la forme :
$$E=\begin{pmatrix}\boldsymbol{a_{1,1}}&a_{1,2}&\cdots&a_{1,r}&\cdots&a_{1,p}\\0&\boldsymbol{a_{2,2}}&\cdots&a_{2,r}&\cdots&a_{2,p}\\&0&\ddots&\vdots&&\vdots\\\vdots&&\ddots&\boldsymbol{a_{r,r}}&\cdots&a_{r,p}\\\vdots&&&0&\cdots&0\\&&&&\ddots&\vdots\\0&&\cdots&\cdots&&0\end{pmatrix}\quad\text{ou}\quad E=\begin{pmatrix}\boldsymbol{a_{1,1}}&0&&\cdots&\cdots&0\\a_{2,1}&\boldsymbol{a_{2,2}}&\ddots&&&\\\vdots&\vdots&\ddots&0&&\vdots\\a_{r,1}&a_{r,2}&\cdots&\boldsymbol{a_{r,r}}&0&\vdots\\\vdots&\vdots&&\vdots&\vdots&\ddots\\a_{n,1}&a_{n,2}&\cdots&a_{n,r}&0&\cdots\ 0\end{pmatrix}$$
où les coefficients diagonaux $\boldsymbol{a_{i,i}}$ pour $1\le i\le r$ sont **non nuls**.
2. Comme le rang est préservé, on peut alors conclure $\mathrm{Rg}(A)=\mathrm{Rg}(E)=r$.

**Notation :** *On note $A\sim B$ lorsque $B$ se déduit de $A$ par opérations élémentaires, sur les lignes ou les colonnes.*

**Exemple :**
$$\mathrm{Rg}\begin{pmatrix}2&-3&-4\\3&1&5\\-1&0&-1\\0&2&4\end{pmatrix}=\mathrm{Rg}\begin{pmatrix}\mathbf{1}&0&1\\2&-3&-4\\3&1&5\\0&2&4\end{pmatrix}=\mathrm{Rg}\begin{pmatrix}\mathbf{1}&0&1\\0&-3&-6\\0&\mathbf{1}&2\\0&2&4\end{pmatrix}=\mathrm{Rg}\begin{pmatrix}\mathbf{1}&0&1\\0&\mathbf{1}&2\\0&0&0\\0&0&0\end{pmatrix}=2.$$

**Mise en œuvre : exercice 19.14** et **exercice 19.15**.

## L6 p. 2
**Remarque.**
- Le rang d'une famille vaut 0 si et seulement si tous les vecteurs sont nuls.
- Le rang d'une famille $\{v_1,\dots,v_p\}$ vaut $p$ si et seulement si la famille $\{v_1,\dots,v_p\}$ est libre.

**Exemple 1.** Quel est le rang de la famille $\{v_1,v_2,v_3\}$ suivante dans l'espace vectoriel $\mathbb{R}^4$ ?
$$v_1=\begin{pmatrix}1\\0\\1\\0\end{pmatrix}\quad v_2=\begin{pmatrix}0\\1\\1\\1\end{pmatrix}\quad v_3=\begin{pmatrix}-1\\1\\0\\1\end{pmatrix}$$
- Ce sont des vecteurs de $\mathbb{R}^4$ donc $\mathrm{rg}(v_1,v_2,v_3)\le4$.
- Mais comme il n'y a que 3 vecteurs alors $\mathrm{rg}(v_1,v_2,v_3)\le3$.
- Le vecteur $v_1$ est non nul donc $\mathrm{rg}(v_1,v_2,v_3)\ge1$.
- Il est clair que $v_1$ et $v_2$ sont linéairement indépendants donc $\mathrm{rg}(v_1,v_2,v_3)\ge\mathrm{rg}(v_1,v_2)=2$.

Il reste donc à déterminer si le rang vaut 2 ou 3. On cherche si la famille $\{v_1,v_2,v_3\}$ est libre ou liée en résolvant le système linéaire $\lambda_1v_1+\lambda_2v_2+\lambda_3v_3=0$. On trouve $v_1-v_2+v_3=0$. La famille est donc liée. Ainsi $\mathrm{Vect}(v_1,v_2,v_3)=\mathrm{Vect}(v_1,v_2)$, donc $\mathrm{rg}(v_1,v_2,v_3)=\dim\mathrm{Vect}(v_1,v_2,v_3)=2$.

### 1.2. Rang d'une matrice

Une matrice peut être vue comme une juxtaposition de vecteurs colonnes.

**Définition 2.** On définit le **rang** d'une matrice comme étant le rang de ses vecteurs colonnes.

**Exemple 2.** Le rang de la matrice
$$A=\begin{pmatrix}1&2&-\frac12&0\\2&4&-1&0\end{pmatrix}\in M_{2,4}(\mathbb{K})$$
est par définition le rang de la famille de vecteurs de $\mathbb{K}^2$ : $\left\{v_1=\begin{pmatrix}1\\2\end{pmatrix},v_2=\begin{pmatrix}2\\4\end{pmatrix},v_3=\begin{pmatrix}-\frac12\\-1\end{pmatrix},v_4=\begin{pmatrix}0\\0\end{pmatrix}\right\}$. Tous ces vecteurs sont colinéaires à $v_1$, donc le rang de la famille $\{v_1,v_2,v_3,v_4\}$ est 1 et ainsi $\mathrm{rg}A=1$.

Réciproquement, on se donne une famille de $p$ vecteurs $\{v_1,\dots,v_p\}$ d'un espace vectoriel $E$ de dimension $n$. Fixons une base $\mathcal{B}=\{e_1,\dots,e_n\}$ de $E$. Chaque vecteur $v_j$ se décompose dans la base $\mathcal{B}$ : $v_j=a_{1j}e_1+\cdots+a_{ij}e_i+\cdots+a_{nj}e_n$, ce que l'on note $v_j=\begin{pmatrix}a_{1j}\\\vdots\\a_{ij}\\\vdots\\a_{nj}\end{pmatrix}_{\mathcal{B}}$. En juxtaposant ces vecteurs colonnes, on obtient une matrice $A\in M_{n,p}(\mathbb{K})$. Le rang de la famille $\{v_1,\dots,v_p\}$ est égal au rang de la matrice $A$.

**Définition 3.** On dit qu'une matrice est **échelonnée** par rapport aux colonnes si le nombre de zéros commençant une colonne croît strictement colonne après colonne, jusqu'à ce qu'il ne reste plus que des zéros. Autrement dit, la matrice transposée est échelonnée par rapport aux lignes.

Voici un exemple d'une matrice échelonnée par colonnes ; les $*$ désignent des coefficients quelconques, les $+$

## L6 p. 3
des coefficients non nuls :
$$\begin{pmatrix}+&0&0&0&0&0\\*&0&0&0&0&0\\*&+&0&0&0&0\\*&*&+&0&0&0\\*&*&*&0&0&0\\*&*&*&+&0&0\end{pmatrix}$$
Le rang d'une matrice échelonnée est très simple à calculer.

**Proposition 2.** Le rang d'une matrice échelonnée par colonnes est égal au nombre de colonnes non nulles.

Par exemple, dans la matrice échelonnée donnée en exemple ci-dessus, 4 colonnes sur 6 sont non nulles, donc le rang de cette matrice est 4.
La preuve de cette proposition consiste à remarquer que les vecteurs colonnes non nuls sont linéairement indépendants, ce qui au vu de la forme échelonnée de la matrice est facile.

### 1.3. Opérations conservant le rang

**Proposition 3.** Le rang d'une matrice ayant les colonnes $C_1,C_2,\dots,C_p$ n'est pas modifié par les trois opérations élémentaires suivantes sur les vecteurs :
1. $C_i\leftarrow\lambda C_i$ avec $\lambda\ne0$ : on peut multiplier une colonne par un scalaire non nul.
2. $C_i\leftarrow C_i+\lambda C_j$ avec $\lambda\in\mathbb{K}$ (et $j\ne i$) : on peut ajouter à la colonne $C_i$ un multiple d'une autre colonne $C_j$.
3. $C_i\longleftrightarrow C_j$ : on peut échanger deux colonnes.

Plus généralement, l'opération $C_i\leftarrow C_i+\sum_{i\ne j}\lambda_jC_j$ conserve le rang de la matrice. On a même un résultat plus fort, comme vous le verrez dans la preuve : l'espace vectoriel engendré par les vecteurs colonnes est conservé par ces opérations.

*Démonstration.* Le premier et troisième point de la proposition sont faciles. Pour simplifier l'écriture de la démonstration du deuxième point, montrons que l'opération $C_1\leftarrow C_1+\lambda C_2$ ne change pas le rang. Notons $v_i$ le vecteur correspondant à la colonne $C_i$ d'une matrice $A$. L'opération sur les colonnes $C_1\leftarrow C_1+\lambda C_2$ change la matrice $A$ en une matrice $A'$ dont les vecteurs colonnes sont : $v_1+\lambda v_2,v_2,v_3,\dots,v_p$.
Il s'agit de montrer que les sous-espaces $F=\mathrm{Vect}(v_1,v_2,\dots,v_p)$ et $G=\mathrm{Vect}(v_1+\lambda v_2,v_2,v_3,\dots,v_p)$ ont la même dimension. Nous allons montrer qu'ils sont égaux !
- Tout générateur de $G$ est une combinaison linéaire des $v_i$, donc $G\subset F$.
- Pour montrer que $F\subset G$, il suffit de montrer $v_1$ est combinaison linéaire des générateurs de $G$, ce qui s'écrit : $v_1=(v_1+\lambda v_2)-\lambda v_2$.

Conclusion : $F=G$ et donc $\dim F=\dim G$. $\square$

**Méthodologie.** Comment calculer le rang d'une matrice ou d'un système de vecteurs ?
Il s'agit d'appliquer la méthode de Gauss sur les colonnes de la matrice $A$ (considérée comme une juxtaposition de vecteurs colonnes). Le principe de la méthode de Gauss affirme que par les opérations élémentaires $C_i\leftarrow\lambda C_i$, $C_i\leftarrow C_i+\lambda C_j$, $C_i\longleftrightarrow C_j$, on transforme la matrice $A$ en une matrice échelonnée par rapport aux colonnes. Le rang de la matrice est alors le nombre de colonnes non nulles.
Remarque : la méthode de Gauss classique concerne les opérations sur les lignes et aboutit à une matrice échelonnée par rapport aux lignes. Les opérations sur les colonnes de $A$ correspondent aux opérations sur les lignes de la matrice transposée $A^T$.
