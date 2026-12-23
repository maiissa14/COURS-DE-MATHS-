# Partie II : lignes du tableau

| R85 | Opérations élémentaires sur les lignes d'une matrice : transvection, dilatation, échange (permutation) | définition | L2:p11,L2:p13,L3:p13,L4:p9,L5:p9 | II.A.1 | garder L5 (i ≠ j pour l'échange), λ quelconque pour la transvection, facteur non nul pour la dilatation |
| R86 | Opérations élémentaires sur les colonnes d'une matrice | définition | L3:p13,L4:p9,L5:p9 | II.A.1 | garder L5 ; L3 écrit $C_j\leftarrow C_j+\lambda C_i$ |
| R87 | Deux opérations élémentaires ne commutent pas en général : n'en regrouper plusieurs dans une étape qu'après avoir vérifié qu'elles commutent | mise en garde | L4:p23,L5:p23 | II.A.1 | garder L4 |
| R88 | Matrices équivalentes par lignes ; notations $\underset{L}{\sim}$ (lignes), $\underset{C}{\sim}$ (colonnes), $\sim$ (lignes et colonnes) | définition | L1:p11,L2:p14,L3:p13 | II.A.2 | contradiction C2 (sens du symbole ~) : notations de L3, sens différent de L2 signalé |
| R89 | Matrices de transvection, de dilatation, de permutation : par la formule ($I_n+\lambda E_{i,j}$, etc.) et comme résultat de l'opération appliquée à $I_n$ | définition | L1:p2,L2:p13,L3:p13,L4:p10,L5:p10 | II.B.1 | contradiction C3 (dilatation : λ quelconque en L1, non nul ailleurs) ; mixte : formules de L4 et description par $I_n$ de L1, L2, L3 ; notations de L4 |
| R90 | Forme des trois types de matrices d'opérations élémentaires | figure | L3:p13,L4:p10,L5:p10 | II.B.1 | figures à extraire (trois) : L4:p10 ; mêmes schémas en L3 avec les indices i et j repérés |
| R91 | Matrices 4×4 des opérations $L_2\leftarrow5L_2$, $L_2\leftarrow L_2-3L_1$, $L_2\leftrightarrow L_4$ | exemple | L2:p13-14 | II.B.1 | garder L2 ; renommer les notations $E_{L_i\dots}$ |
| R92 | Opération sur les lignes = multiplication à gauche par la matrice d'opération élémentaire | proposition + preuve | L1:p2,L2:p14,L3:p13,L4:p10,L4:p27-28,L5:p10,L5:p27-28 | II.B.2 | garder L4 (énoncé et preuve) |
| R93 | Opération sur les colonnes = multiplication à droite par la matrice d'opération élémentaire | proposition + preuve | L1:p2,L3:p13,L4:p10,L5:p10 | II.B.2 | garder L4 ; attention : $AT_{i,j,\lambda}$ correspond à $C_j\leftarrow C_j+\lambda C_i$ |
| R94 | Produits de trois matrices d'opérations élémentaires 3×3 par une matrice générale 3×3 | exemple | L2:p14 | II.B.2 | garder L2 |
| R95 | Matrice échelonnée, matrice échelonnée réduite | définition | L2:p14 | II.C.1 | garder L2 |
| R96 | Forme générale d'une matrice échelonnée et d'une matrice échelonnée réduite (coefficients * et +) | exemple | L2:p14-15 | II.C.1 | garder L2 |
| R97 | Pour toute matrice A de taille (n,p), il existe une unique matrice échelonnée réduite obtenue à partir de A par opérations élémentaires sur les lignes | théorème + preuve | L2:p15-16 | II.C.2 | garder L2 ; l'unicité est admise dans la source, l'existence est l'algorithme de Gauss (parties A et B) |
| R98 | Mettre une matrice sous forme échelonnée puis échelonnée réduite : choix du pivot, élimination, boucle, homothéties, élimination en remontant | méthode | L2:p15-16 | II.C.2 | garder L2 ; algorithme tiré de la preuve de R97, la preuve reste entière à l'Annexe A |
| R99 | Forme échelonnée puis réduite d'une matrice 3×4 | exemple | L2:p16-17 | II.C.2 | garder L2 |

# Passages sources

## L1 p. 2
**Théorème 12.2. — Propriétés du produit de matrices.** Soit $A,B,C$ des matrices à coefficients dans $\mathbb{K}$. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :
- $A\times(B\times C)=(A\times B)\times C$
- $A\times(B+C)=A\times B+A\times C$
- $(A+B)\times C=A\times C+B\times C$
- $\lambda(A\times B)=(\lambda A)\times B=A\times(\lambda B)$
- Si $A\in\mathcal{M}_{n,p}$ alors $I_n\times A=A\times I_p=A$
- $A\times O=O$ et $O\times A=O$

**Attention !** même lorsque ces produits sont définis, on n'a pas en général que $A\times B=B\times A$.

**Définition :** Soit $A\in\mathcal{M}_{n,p}(\mathbb{K})$, on définit, la :
- **transposée** de $A$, notée $A^T\in\mathcal{M}_{p,n}(\mathbb{K})$ par $\forall(i,j)\in[\![1,p]\!]\times[\![1,n]\!]$, $(A^T)_{i,j}=a_{j,i}$.

**Proposition 12.3. — Propriétés de la transposition.** Soit $A,B$ des matrices à coefficients dans $\mathbb{K}$, $\lambda,\mu$ des scalaires. Pourvu que les produits et sommes ci-dessous soient bien définis, on a :
- $(\lambda A+\mu B)^T=\lambda A^T+\mu B^T$
- $(A\times B)^T=B^T\times A^T$

## Matrices et systèmes d'équations linéaires

**Proposition 12.4. — Écriture matricielle des systèmes d'équations linéaires.** Considérons le système de $n$ équations linéaires à $p$ inconnues $(S)$ ci-dessous. On note $A=(a_{i,j})\in\mathcal{M}_{n,p}(\mathbb{K})$ la matrice des coefficients et $B=(b_i)\in\mathcal{M}_{n,1}(\mathbb{K})$ la matrice colonne second membre. On a alors l'écriture matricielle :
$$(S)\ \begin{cases}\begin{aligned}a_{1,1}x_1+a_{1,2}x_2+\cdots+a_{1,p}x_p&=b_1\\a_{2,1}x_1+a_{2,2}x_2+\cdots+a_{2,p}x_p&=b_2\\&\ \,\vdots\\a_{n,1}x_1+a_{n,2}x_2+\cdots+a_{n,p}x_p&=b_n\end{aligned}\end{cases}\iff A\times X=B$$

**Remarque :** le système $(S)$ $AX=B$ est compatible si et seulement si la matrice colonne $B$ est combinaison linéaire des colonnes de $A$.

**Définition :** Soit $(i,j)\in[\![1,n]\!]^2$, $\lambda\in\mathbb{K}$. On définit les **matrices d'opérations élémentaires**.
- La **matrice de dilatation** $D_i^n(\lambda)$ s'obtient en multipliant la $i$-ième ligne de $I_n$ par $\lambda$.
- La **matrice de permutation** $P_{i,j}^n$ s'obtient en échangeant les $i$-ième et $j$-ième lignes de $I_n$.
- La **matrice de transvection** $T_{i,j}^n(\lambda)$ s'obtient en appliquant l'opération $L_i\leftarrow L_i+\lambda L_j$ à $I_n$.

Les opérations élémentaires sur les systèmes d'équations linéaires se traduisent matriciellement.

**Proposition 12.5.** Étant donné une matrice $A$, on peut agir sur ses lignes en multipliant $A$ à gauche par ces matrices d'opérations élémentaires. Plus précisément,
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

### Suites géométriques de matrices colonnes

**Méthode 12.7. — Comment déterminer le terme général d'une suite de matrices**
Soit $(U_n)_{n\in\mathbb{N}}$ la suite de matrices colonnes de taille $p\times 1$ définie par la donnée de son premier terme $U_0$ et la relation de récurrence $U_{n+1}=A\,U_n$ où $A$ est une matrice carrée d'ordre $p$. Pour expliciter la matrice $U_n$,
1. On observe que pour tout entier $n\in\mathbb{N}$, $U_n=A^n\,U_0$.
2. Il ne reste plus dès lors qu'à calculer la puissance $n$-ième de la matrice $A$.

**Exemple :** soit $U_0=\begin{pmatrix}1\\1\end{pmatrix}$ et $A=\begin{pmatrix}7&-12\\4&-7\end{pmatrix}$. On souhaite expliciter le terme de rang $n$ de la suite de matrices colonnes vérifiant la relation de récurrence $\forall n\in\mathbb{N}$, $U_{n+1}=A\times U_n$.
1. On observe que $U_n=A^n\times U_0$.
2. On démontre par récurrence par exemple, que $A^n=\begin{pmatrix}4-3\cdot(-1)^n&6\cdot(-1)^n-6\\2-2\cdot(-1)^n&4\cdot(-1)^n-3\end{pmatrix}$.

On peut conclure que $U_n=\begin{pmatrix}3\cdot(-1)^n-2\\2\cdot(-1)^n-1\end{pmatrix}$

La méthode précédente s'applique notamment pour l'étude de suites récurrente (double, triple, etc.) ou pour des suites récurrentes linéaires imbriquées.
- Soit $(u_n)$ la suite définie par la donnée de ses deux premiers termes et la relation de récurrence :
$$\forall n\in\mathbb{N},\ u_{n+2}=au_{n+1}+bu_n$$
Pour expliciter matriciellement le terme général de la suite $(u_n)$, on introduit une suite de matrice colonnes, $U_n=\begin{pmatrix}u_n\\u_{n+1}\end{pmatrix}$, telle que $U_0=\begin{pmatrix}u_0\\u_1\end{pmatrix}$ et $\forall n\in\mathbb{N}$, $U_{n+1}=\begin{pmatrix}0&1\\b&a\end{pmatrix}\times U_n$.
- Soit $(u_n)$ et $(v_n)$ définies par la donnée de leurs premiers termes $u_0$, $v_0$ et la relation de récurrence
$$\forall n\in\mathbb{N},\ \begin{cases}u_{n+1}=au_n+bv_n\\v_{n+1}=cu_n+dv_n\end{cases}$$
Pour expliciter le terme général de deux suites, on introduit une suite de matrice colonnes, $U_n=\begin{pmatrix}u_n\\v_n\end{pmatrix}$, telle que $U_0=\begin{pmatrix}u_0\\v_0\end{pmatrix}$ et $\forall n\in\mathbb{N}$, $U_{n+1}=\begin{pmatrix}a&b\\c&d\end{pmatrix}\times U_n$

**Mise en œuvre : exercice 12.12, exercice 12.13** et **exercice 12.14**.

## L2 p. 11
de cette matrice augmentée, on effectue des opérations élémentaires jusqu'à obtenir le tableau $(I\mid B)$. Et alors $B=A^{-1}$.

Ces opérations élémentaires sur les lignes sont :
1. $L_i\leftarrow\lambda L_i$ avec $\lambda\neq0$ : on peut multiplier une ligne par un réel non nul (ou un élément de $\mathbb{K}\setminus\{0\}$).
2. $L_i\leftarrow L_i+\lambda L_j$ avec $\lambda\in\mathbb{K}$ (et $j\neq i$) : on peut ajouter à la ligne $L_i$ un multiple d'une autre ligne $L_j$.
3. $L_i\leftrightarrow L_j$ : on peut échanger deux lignes.

N'oubliez pas : tout ce que vous faites sur la partie gauche de la matrice augmentée, vous devez aussi le faire sur la partie droite.

### 4.3. Un exemple

Calculons l'inverse de $A=\begin{pmatrix}1&2&1\\4&0&-1\\-1&2&2\end{pmatrix}$.

Voici la matrice augmentée, avec les lignes numérotées :
$$(A\mid I)=\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\4&0&-1&0&1&0\\-1&2&2&0&0&1\end{array}\right)\begin{array}{l}L_1\\L_2\\L_3\end{array}$$
On applique la méthode de Gauss pour faire apparaître des $0$ sur la première colonne, d'abord sur la deuxième ligne par l'opération élémentaire $L_2\leftarrow L_2-4L_1$ qui conduit à la matrice augmentée :
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&-8&-5&-4&1&0\\-1&2&2&0&0&1\end{array}\right)\quad L_2\leftarrow L_2-4L_1$$
Puis un $0$ sur la première colonne, à la troisième ligne, avec $L_3\leftarrow L_3+L_1$ :
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&-8&-5&-4&1&0\\0&4&3&1&0&1\end{array}\right)\quad L_3\leftarrow L_3+L_1$$
On multiplie la ligne $L_2$ afin qu'elle commence par $1$ :
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&1&\frac58&\frac12&-\frac18&0\\0&4&3&1&0&1\end{array}\right)\quad L_2\leftarrow-\tfrac18L_2$$
On continue afin de faire apparaître des $0$ partout sous la diagonale, et on multiplie la ligne $L_3$. Ce qui termine la première partie de la méthode de Gauss :
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&1&\frac58&\frac12&-\frac18&0\\0&0&\frac12&-1&\frac12&1\end{array}\right)\quad L_3\leftarrow L_3-4L_2$$
puis
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&1&\frac58&\frac12&-\frac18&0\\0&0&1&-2&1&2\end{array}\right)\quad L_3\leftarrow2L_3$$
Il ne reste plus qu'à « remonter » pour faire apparaître des zéros au-dessus de la diagonale :
$$\left(\begin{array}{ccc|ccc}1&2&1&1&0&0\\0&1&0&\frac74&-\frac34&-\frac54\\0&0&1&-2&1&2\end{array}\right)\quad L_2\leftarrow L_2-\tfrac58L_3$$

## L2 p. 13
### 5.2. Matrices inversibles et systèmes linéaires

Considérons le cas où le nombre d'équations égale le nombre d'inconnues :
$$\underbrace{\begin{pmatrix}a_{11}&\dots&a_{1n}\\a_{21}&\dots&a_{2n}\\\vdots&&\vdots\\a_{n1}&\dots&a_{nn}\end{pmatrix}}_{A}\underbrace{\begin{pmatrix}x_1\\x_2\\\vdots\\x_n\end{pmatrix}}_{X}=\underbrace{\begin{pmatrix}b_1\\b_2\\\vdots\\b_n\end{pmatrix}}_{B}.$$
Alors $A\in M_n(\mathbb{K})$ est une matrice carrée et $B$ un vecteur de $M_{n,1}(\mathbb{K})$. Pour tout second membre, nous pouvons utiliser les matrices pour trouver la solution du système linéaire.

**Proposition 10.**
Si la matrice $A$ est inversible, alors la solution du système $AX=B$ est unique et est :
$$\boxed{X=A^{-1}B.}$$

La preuve est juste de vérifier que si $X=A^{-1}B$, alors $AX=A\big(A^{-1}B\big)=\big(AA^{-1}\big)B=I\cdot B=B$. Réciproquement si $AX=B$, alors nécessairement $X=A^{-1}B$. Nous verrons bientôt que si la matrice n'est pas inversible, alors soit il n'y a pas de solution, soit une infinité.

### 5.3. Les matrices élémentaires

Pour calculer l'inverse d'une matrice $A$, et aussi pour résoudre des systèmes linéaires, nous avons utilisé trois opérations élémentaires sur les lignes qui sont :
1. $L_i\leftarrow\lambda L_i$ avec $\lambda\neq0$ : on peut multiplier une ligne par un réel non nul (ou un élément de $\mathbb{K}\setminus\{0\}$).
2. $L_i\leftarrow L_i+\lambda L_j$ avec $\lambda\in\mathbb{K}$ (et $j\neq i$) : on peut ajouter à la ligne $L_i$ un multiple d'une autre ligne $L_j$.
3. $L_i\leftrightarrow L_j$ : on peut échanger deux lignes.

Nous allons définir trois matrices élémentaires $E_{L_i\leftarrow\lambda L_i}$, $E_{L_i\leftarrow L_i+\lambda L_j}$, $E_{L_i\leftrightarrow L_j}$ correspondant à ces opérations. Plus précisément, le produit $E\times A$ correspondra à l'opération élémentaire sur $A$. Voici les définitions accompagnées d'exemples.

1. La matrice $E_{L_i\leftarrow\lambda L_i}$ est la matrice obtenue en multipliant par $\lambda$ la $i$-ème ligne de la matrice identité $I_n$, où $\lambda$ est un nombre réel non nul.
$$E_{L_2\leftarrow5L_2}=\begin{pmatrix}1&0&0&0\\0&5&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$$
2. La matrice $E_{L_i\leftarrow L_i+\lambda L_j}$ est la matrice obtenue en ajoutant $\lambda$ fois la $j$-ème ligne de $I_n$ à la $i$-ème ligne de $I_n$.
$$E_{L_2\leftarrow L_2-3L_1}=\begin{pmatrix}1&0&0&0\\-3&1&0&0\\0&0&1&0\\0&0&0&1\end{pmatrix}$$
3. La matrice $E_{L_i\leftrightarrow L_j}$ est la matrice obtenue en permutant les $i$-ème et $j$-ème lignes de $I_n$.

## L2 p. 14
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

**Définition 8.**
Deux matrices $A$ et $B$ sont dites *équivalentes par lignes* si l'une peut être obtenue à partir de l'autre par une suite d'opérations élémentaires sur les lignes. On note $A\sim B$.

**Définition 9.**
Une matrice est *échelonnée* si :
- le nombre de zéros commençant une ligne croît strictement ligne par ligne jusqu'à ce qu'il ne reste plus que des zéros.

Elle est *échelonnée réduite* si en plus :
- le premier coefficient non nul d'une ligne (non nulle) vaut $1$ ;
- et c'est le seul élément non nul de sa colonne.

Exemple d'une matrice échelonnée (à gauche) et échelonnée réduite (à droite) ; les $*$ désignent des

## L2 p. 15
coefficients quelconques, les $+$ des coefficients non nuls :
$$\begin{pmatrix}+&*&*&*&*&*&*\\0&0&+&*&*&*&*\\0&0&0&+&*&*&*\\0&0&0&0&0&0&+\\0&0&0&0&0&0&0\\0&0&0&0&0&0&0\end{pmatrix}\qquad\begin{pmatrix}1&*&0&0&*&*&0\\0&0&1&0&*&*&0\\0&0&0&1&*&*&0\\0&0&0&0&0&0&1\\0&0&0&0&0&0&0\\0&0&0&0&0&0&0\end{pmatrix}$$

**Théorème 2.**
Étant donnée une matrice $A\in M_{n,p}(\mathbb{K})$, il existe une unique matrice échelonnée réduite $U$ obtenue à partir de $A$ par des opérations élémentaires sur les lignes.

Ce théorème permet donc de se ramener par des opérations élémentaires à des matrices dont la structure est beaucoup plus simple : les matrices échelonnées réduites.

*Démonstration.* Nous admettons l'unicité.
L'existence se démontre grâce à l'algorithme de Gauss. L'idée générale consiste à utiliser des substitutions de lignes pour placer des zéros là où il faut de façon à créer d'abord une forme échelonnée, puis une forme échelonnée réduite.

Soit $A$ une matrice $n\times p$ quelconque.

**Partie A. Passage à une forme échelonnée.**
**Étape A.1.** *Choix du pivot.*
On commence par inspecter la première colonne. Soit elle ne contient que des zéros, auquel cas on passe directement à l'étape A.3, soit elle contient au moins un terme non nul. On choisit alors un tel terme, que l'on appelle le *pivot*. Si c'est le terme $a_{11}$, on passe directement à l'étape A.2 ; si c'est un terme $a_{i1}$ avec $i\neq1$, on échange les lignes $1$ et $i$ ($L_1\leftrightarrow L_i$) et on passe à l'étape A.2.
Au terme de l'étape A.1, soit la matrice $A$ a sa première colonne nulle (à gauche) ou bien on obtient une matrice équivalente dont le premier coefficient $a'_{11}$ est non nul (à droite) :
$$\begin{pmatrix}0&a_{12}&\cdots&a_{1j}&\cdots&a_{1p}\\0&a_{22}&\cdots&a_{2j}&\cdots&a_{2p}\\\vdots&\vdots&&\vdots&&\vdots\\0&a_{i2}&\cdots&a_{ij}&\cdots&a_{ip}\\\vdots&\vdots&&\vdots&&\vdots\\0&a_{n2}&\cdots&a_{nj}&\cdots&a_{np}\end{pmatrix}=A\quad\text{ou}\quad\begin{pmatrix}a'_{11}&a'_{12}&\cdots&a'_{1j}&\cdots&a'_{1p}\\a'_{21}&a'_{22}&\cdots&a'_{2j}&\cdots&a'_{2p}\\\vdots&\vdots&&\vdots&&\vdots\\a'_{i1}&a'_{i2}&\cdots&a'_{ij}&\cdots&a'_{ip}\\\vdots&\vdots&&\vdots&&\vdots\\a'_{n1}&a'_{n2}&\cdots&a'_{nj}&\cdots&a'_{np}\end{pmatrix}\sim A.$$

**Étape A.2.** *Élimination.*
On ne touche plus à la ligne $1$, et on se sert du pivot $a'_{11}$ pour éliminer tous les termes $a'_{i1}$ (avec $i\ge2$) situés sous le pivot. Pour cela, il suffit de remplacer la ligne $i$ par elle-même moins $\frac{a'_{i1}}{a'_{11}}\times$ la ligne $1$, ceci pour $i=2,\dots,n$ : $L_2\leftarrow L_2-\frac{a'_{21}}{a'_{11}}L_1$, $L_3\leftarrow L_3-\frac{a'_{31}}{a'_{11}}L_1$,…
Au terme de l'étape A.2, on a obtenu une matrice de la forme
$$\begin{pmatrix}a'_{11}&a'_{12}&\cdots&a'_{1j}&\cdots&a'_{1p}\\0&a''_{22}&\cdots&a''_{2j}&\cdots&a''_{2p}\\\vdots&\vdots&&\vdots&&\vdots\\0&a''_{i2}&\cdots&a''_{ij}&\cdots&a''_{ip}\\\vdots&\vdots&&\vdots&&\vdots\\0&a''_{n2}&\cdots&a''_{nj}&\cdots&a''_{np}\end{pmatrix}\sim A.$$

## L2 p. 16
**Étape A.3.** *Boucle.*
Au début de l'étape A.3, on a obtenu dans tous les cas de figure une matrice de la forme
$$\begin{pmatrix}a^1_{11}&a^1_{12}&\cdots&a^1_{1j}&\cdots&a^1_{1p}\\0&a^1_{22}&\cdots&a^1_{2j}&\cdots&a^1_{2p}\\\vdots&\vdots&&\vdots&&\vdots\\0&a^1_{i2}&\cdots&a^1_{ij}&\cdots&a^1_{ip}\\\vdots&\vdots&&\vdots&&\vdots\\0&a^1_{n2}&\cdots&a^1_{nj}&\cdots&a^1_{np}\end{pmatrix}\sim A$$
dont la première colonne est bien celle d'une matrice échelonnée. On va donc conserver cette première colonne. Si $a^1_{11}\neq0$, on conserve aussi la première ligne, et l'on repart avec l'étape A.1 en l'appliquant cette fois à la sous-matrice $(n-1)\times(p-1)$ (ci-dessous à gauche : on « oublie » la première ligne et la première colonne de $A$) ; si $a^1_{11}=0$, on repart avec l'étape A.1 en l'appliquant à la sous-matrice $n\times(p-1)$ (à droite, on « oublie » la première colonne) :
$$\begin{pmatrix}a^1_{22}&\cdots&a^1_{2j}&\cdots&a^1_{2p}\\\vdots&&\vdots&&\vdots\\a^1_{i2}&\cdots&a^1_{ij}&\cdots&a^1_{ip}\\\vdots&&\vdots&&\vdots\\a^1_{n2}&\cdots&a^1_{nj}&\cdots&a^1_{np}\end{pmatrix}\qquad\begin{pmatrix}a^1_{12}&\cdots&a^1_{1j}&\cdots&a^1_{1p}\\a^1_{22}&\cdots&a^1_{2j}&\cdots&a^1_{2p}\\\vdots&&\vdots&&\vdots\\a^1_{i2}&\cdots&a^1_{ij}&\cdots&a^1_{ip}\\\vdots&&\vdots&&\vdots\\a^1_{n2}&\cdots&a^1_{nj}&\cdots&a^1_{np}\end{pmatrix}$$
Au terme de cette deuxième itération de la boucle, on aura obtenu une matrice de la forme
$$\begin{pmatrix}a^1_{11}&a^1_{12}&\cdots&a^1_{1j}&\cdots&a^1_{1p}\\0&a^2_{22}&\cdots&a^2_{2j}&\cdots&a^2_{2p}\\\vdots&\vdots&&\vdots&&\vdots\\0&0&\cdots&a^2_{ij}&\cdots&a^2_{ip}\\\vdots&\vdots&&\vdots&&\vdots\\0&0&\cdots&a^2_{nj}&\cdots&a^2_{np}\end{pmatrix}\sim A,$$
et ainsi de suite.
Comme chaque itération de la boucle travaille sur une matrice qui a une colonne de moins que la précédente, alors au bout d'au plus $p-1$ itérations de la boucle, on aura obtenu une matrice échelonnée.

**Partie B. Passage à une forme échelonnée réduite.**
**Étape B.1.** *Homothéties.*
On repère le premier élément non nul de chaque ligne non nulle, et on multiplie cette ligne par l'inverse de cet élément. Exemple : si le premier élément non nul de la ligne $i$ est $\alpha\neq0$, alors on effectue $L_i\leftarrow\frac1\alpha L_i$. Ceci crée une matrice échelonnée avec des $1$ en position de pivots.
**Étape B.2.** *Élimination.*
On élimine les termes situés au-dessus des positions de pivot comme précédemment, en procédant à partir du bas à droite de la matrice. Ceci ne modifie pas la structure échelonnée de la matrice en raison de la disposition des zéros dont on part. □

**Exemple 15.**
Soit
$$A=\begin{pmatrix}1&2&3&4\\0&2&4&6\\-1&0&1&0\end{pmatrix}.$$

## L2 p. 17
**A. Passage à une forme échelonnée.**
Première itération de la boucle, étape A.1. Le choix du pivot est tout fait, on garde $a^1_{11}=1$.
Première itération de la boucle, étape A.2. On ne fait rien sur la ligne $2$ qui contient déjà un zéro en bonne position et on remplace la ligne $3$ par $L_3\leftarrow L_3+L_1$. On obtient
$$A\sim\begin{pmatrix}1&2&3&4\\0&2&4&6\\0&2&4&4\end{pmatrix}.$$
Deuxième itération de la boucle, étape A.1. Le choix du pivot est tout fait, on garde $a^2_{22}=2$.
Deuxième itération de la boucle, étape A.2. On remplace la ligne $3$ avec l'opération $L_3\leftarrow L_3-L_2$. On obtient
$$A\sim\begin{pmatrix}1&2&3&4\\0&2&4&6\\0&0&0&-2\end{pmatrix}.$$
Cette matrice est échelonnée.

**B. Passage à une forme échelonnée réduite.**
Étape B.1, homothéties. On multiplie la ligne $2$ par $\frac12$ et la ligne $3$ par $-\frac12$ et l'on obtient
$$A\sim\begin{pmatrix}1&2&3&4\\0&1&2&3\\0&0&0&1\end{pmatrix}.$$
Étape B.2, première itération. On ne touche plus à la ligne $3$ et on remplace la ligne $2$ par $L_2\leftarrow L_2-3L_3$ et $L_1\leftarrow L_1-4L_3$. On obtient
$$A\sim\begin{pmatrix}1&2&3&0\\0&1&2&0\\0&0&0&1\end{pmatrix}.$$
Étape B.2, deuxième itération. On ne touche plus à la ligne $2$ et on remplace la ligne $1$ par $L_1\leftarrow L_1-2L_2$. On obtient
$$A\sim\begin{pmatrix}1&0&-1&0\\0&1&2&0\\0&0&0&1\end{pmatrix}$$
qui est bien échelonnée et réduite.

### 5.5. Matrices élémentaires et inverse d'une matrice

**Théorème 3.**
Soit $A\in M_n(\mathbb{K})$. La matrice $A$ est inversible si et seulement si sa forme échelonnée réduite est la matrice identité $I_n$.

*Démonstration.* Notons $U$ la forme échelonnée réduite de $A$. Et notons $E$ le produit de matrices élémentaires tel que $EA=U$.
$\Longleftarrow$ Si $U=I_n$ alors $EA=I_n$. Ainsi par définition, $A$ est inversible et $A^{-1}=E$.
$\Longrightarrow$ Nous allons montrer que si $U\neq I_n$, alors $A$ n'est pas inversible.
— Supposons $U\neq I_n$. Alors la dernière ligne de $U$ est nulle (sinon il y aurait un pivot sur chaque ligne donc ce serait $I_n$).
— Cela entraîne que $U$ n'est pas inversible : en effet, pour tout matrice carrée $V$, la dernière ligne de $UV$ est nulle ; on n'aura donc jamais $UV=I_n$.
— Alors, $A$ n'est pas inversible non plus : en effet, si $A$ était inversible, on aurait $U=EA$ et $U$ serait inversible comme produit de matrices inversibles ($E$ est inversible car c'est un produit de matrices élémentaires qui sont inversibles).

## L3 p. 13
Les opérations élémentaires sur les lignes que nous avons définies pour les systèmes linéaires sont définies de la même manière pour les matrices et notées aussi $L_i\leftrightarrow L_j$, $L_i\leftarrow\lambda L_i$ et $L_i\leftarrow L_i+\lambda L_j$, mais des opérations sur les colonnes sont utilisées également, notées $C_i\leftrightarrow C_j$, $C_j\leftarrow\lambda C_j$ et $C_j\leftarrow C_j+\lambda C_i$.

**Exemple** Soient $A\in\mathcal M_{n,p}(\mathbb K)$ et $i,j\in[\![1,n]\!]$. Notons $P$ la grosse matrice ci-contre obtenue par application de l'opération élémentaire $L_i\leftrightarrow L_j$ à la matrice $I_n$. Cette matrice est inversible car d'inverse elle-même comme on le vérifie aisément.
[FIGURE p.13 : matrice P de permutation : diagonale de 1, sauf 0 aux positions (i,i) et (j,j) et 1 aux positions (i,j) et (j,i) ; lignes i, j et colonnes correspondantes repérées en pointillés]
Un simple calcul montre ensuite que le produit $PA$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $L_i\leftrightarrow L_j$.
À présent, si on choisit $i$ et $j$ dans $[\![1,p]\!]$ et non dans $[\![1,n]\!]$ et si on note $P$ la grosse matrice ci-contre obtenue par application de l'opération élémentaire $C_i\leftrightarrow C_j$ à la matrice $I_p$, un simple calcul montre cette fois que le produit $AP$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $C_i\leftrightarrow C_j$.

**Exemple** Soient $A\in\mathcal M_{n,p}(\mathbb K)$, $i\in[\![1,n]\!]$ et $\lambda\in\mathbb K^*$. Notons $P$ la matrice ci-contre obtenue par application de l'opération élémentaire $L_i\leftarrow\lambda L_i$ à la matrice $I_n$. Cette matrice est inversible car diagonale à coefficients diagonaux non nuls.
[FIGURE p.13 : matrice diagonale avec des 1 partout sauf λ en position (i,i), ligne i fléchée]
Un simple calcul montre ensuite que le produit $PA$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $L_i\leftarrow\lambda L_i$.
À présent, si on choisit $i$ dans $[\![1,p]\!]$ et non dans $[\![1,n]\!]$ et si on note $P$ la matrice ci-contre obtenue par application de l'opération élémentaire $C_i\leftarrow\lambda C_i$ à la matrice $I_p$, un simple calcul montre cette fois que le produit $AP$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $C_i\leftarrow\lambda C_i$.

**Exemple** Soient $A\in\mathcal M_{n,p}(\mathbb K)$, $i,j\in[\![1,n]\!]$ avec $i\ne j$ et $\lambda\in\mathbb K$. Notons $P$ la matrice ci-contre obtenue par application de l'opération élémentaire $L_i\leftarrow L_i+\lambda L_j$ à la matrice $I_n$. Cette matrice est inversible d'inverse la « même » matrice dans laquelle on a remplacé $\lambda$ par $-\lambda$.
[FIGURE p.13 : matrice avec diagonale de 1 et un coefficient λ en ligne i, colonne j (sous la diagonale sur le dessin)]
Un simple calcul montre ensuite que le produit $PA$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $L_i\leftarrow L_i+\lambda L_j$.
À présent, si on choisit $i$ et $j$ dans $[\![1,p]\!]$ et non dans $[\![1,n]\!]$ et si on note $P$ la matrice ci-contre obtenue par application de l'opération élémentaire $C_j\leftarrow C_j+\lambda C_i$ à la matrice $I_p$, un simple calcul montre cette fois que le produit $AP$ n'est autre que la matrice $A$ à laquelle on a fait subir l'opération élémentaire $C_j\leftarrow C_j+\lambda C_i$.

Que retenir finalement de ces trois exemples ? Essentiellement ceci :
- Opération élémentaire sur les LIGNES = Multiplication à GAUCHE par une matrice inversible
- Opération élémentaire sur les COLONNES = Multiplication à DROITE par une matrice inversible

Ces observations vont nous permettre de présenter les questions d'inversibilité et d'inversion autrement que comme des résolutions de systèmes. Sur le fond, nous allons faire la même chose exactement, mais les calculs auront une autre tête.
- Effectuer des opérations élémentaires sur $A$ revient à multiplier $A$ par une série de matrices inversibles. Si $A$ est elle-même inversible, le résultat de ces multiplications sera inversible à chaque étape. Par contraposition, il est certain que $A$ n'est pas inversible si l'une des multiplications produit une matrice non inversible.
- Faisons à présent l'hypothèse que nous avons réussi à transformer $A$ en $I_n$ par des opérations élémentaires $P_1,\dots,P_r$ sur les LIGNES dans cet ordre. Matriciellement, cela revient à dire que $P_r\ldots P_1A=I_n$ — multiplications à GAUCHE — mais $P_1,\dots,P_r$ sont inversibles, donc $A=P_1^{-1}\ldots P_r^{-1}$ est inversible par produit. Que vaut son inverse ? Tout simplement : $A^{-1}=P_r\ldots P_1=P_r\ldots P_1I_n$. Conclusion inattendue : les mêmes opérations qui ont transformé $A$ en $I_n$ permettent de transformer $I_n$ en $A^{-1}$. Les mêmes opérations dans le même ordre.

  On vient de travailler SEULEMENT SUR LES LIGNES, mais on aurait pu travailler SEULEMENT SUR SES COLONNES. Choisissez ce que vous préférez, mais gardez le cap. Les mélanges ne permettent pas d'inverser $A$.

Pour toutes matrices $A,B\in\mathcal M_{n,p}(\mathbb K)$, on notera finalement $A\underset{\rm L}{\sim}B$ la proposition « On peut passer de $A$ à $B$ par des opérations sur les lignes seulement », $A\underset{\rm C}{\sim}B$ la proposition analogue sur les colonnes seulement, et $A\sim B$ la proposition « On peut passer de $A$ à $B$ par des opérations faites indifféremment sur les lignes et les colonnes ».

## L4 p. 9
**Remarque** On appelle **transposition** des matrices de taille $(n,p)$ l'application :
$$\begin{array}{rcl}\mathcal M_{n,p}(\mathbb K)&\longrightarrow&\mathcal M_{p,n}(\mathbb K)\\A&\longmapsto&A^T.\end{array}$$
Le résultat précédent indique que cette application est linéaire.

**Proposition 8 (Transposition et produit matriciel).** Pour $(A,B)\in\mathcal M_{n,p}(\mathbb K)\times\mathcal M_{p,q}(\mathbb K)$, on a :
$$(AB)^T=B^TA^T.$$

**Démonstration.** On a $AB\in\mathcal M_{n,q}(\mathbb K)$, donc $(AB)^T\in\mathcal M_{q,n}(\mathbb K)$. On constate qu'on a aussi $B^TA^T\in\mathcal M_{q,n}(\mathbb K)$. De plus, pour $(i,j)\in[\![1,q]\!]\times[\![1,n]\!]$, le coefficient d'indice $(i,j)$ de la matrice $(AB)^T$ vaut :
$$\begin{aligned}\left[(AB)^T\right]_{i,j}&=\left[AB\right]_{j,i}=\sum_{k=1}^{p}[A]_{j,k}\,[B]_{k,i}=\sum_{k=1}^{p}[A^T]_{k,j}\,[B^T]_{i,k}\\&=\sum_{k=1}^{p}[B^T]_{i,k}\,[A^T]_{k,j}=\left[B^TA^T\right]_{i,j}.\quad\square\end{aligned}$$

### 5 Opérations élémentaires

Nous avons déjà rencontré la notion d'opération élémentaire, dans le chapitre 4, pour des systèmes linéaires. Nous allons ici la définir sur les matrices, en conservant les mêmes notations.
Dans cette section, $A$ désigne un élément de $\mathcal M_{n,p}(\mathbb K)$, dont nous noterons respectivement $L_i$ et $C_j$ sa $i$-ème ligne et sa $j$-ème colonne.

**Définition 8 (Opérations élémentaires sur les lignes d'une matrice).** On appelle **opération élémentaire** sur les lignes de $A$ l'une des trois opérations suivantes :
- $L_i\leftarrow L_i+\lambda L_j$, avec $i\neq j$ et $\lambda\in\mathbb K$, appelée **transvection** ;
- $L_i\leftarrow\mu L_i$, avec $\mu\in\mathbb K^*$, appelée **dilatation** ;
- $L_i\leftrightarrow L_j$, appelée **échange** (ou **permutation**).

Sur le même principe, on définit trois types d'opérations élémentaires sur les colonnes d'une matrice :

**Définition 9 (Opérations élémentaires sur les colonnes d'une matrice).** On appelle **opération élémentaire** sur les colonnes de $A$ l'une des trois opérations suivantes :
- **transvection** : $C_i\leftarrow C_i+\lambda C_j$, avec $i\neq j$ et $\lambda\in\mathbb K$ ;
- **dilatation** : $C_i\leftarrow\mu C_i$, avec $\mu\in\mathbb K^*$ ;
- **échange** (ou **permutation**) : $C_i\leftrightarrow C_j$.

## L4 p. 10
**Traduction en termes de produit matriciel**

**Définition 10 (Matrices d'opérations élémentaires).**
- On appelle **matrice de transvection** toute matrice de la forme : $T_{i,j,\lambda}=I_n+\lambda E_{i,j}$ avec $i\neq j$ et $\lambda\in\mathbb K$.
- On appelle **matrice de dilatation** toute matrice de la forme : $D_{i,\mu}=I_n+(\mu-1)E_{i,i}$ avec $\mu\in\mathbb K^*$.
- On appelle **matrice de permutation** toute matrice de la forme : $P_{i,j}=I_n-E_{i,i}-E_{j,j}+E_{i,j}+E_{j,i}$ avec $i\neq j$.

Voici visuellement la forme des trois types de matrices d'opérations élémentaires :

[FIGURE p.10 : matrice de transvection : diagonale de 1, un coefficient $\lambda$ hors diagonale au-dessus (à la ligne d'un 1 de la diagonale et à la colonne d'un autre, reliés par des traits), zéros $(0)$ ailleurs]
[FIGURE p.10 : matrice de dilatation : diagonale $1,\dots,1,\mu,1,\dots,1$, zéros $(0)$ ailleurs]
[FIGURE p.10 : matrice de permutation : diagonale de 1 sauf deux 0 (aux positions $i$ et $j$), deux 1 aux positions $(i,j)$ et $(j,i)$ formant un carré avec les deux 0, zéros $(0)$ ailleurs]

**Proposition 9.** Effectuer une opération élémentaire sur les *lignes* de $A$ revient à multiplier $A$ *à gauche* par la matrice d'opération élémentaire correspondante :
- $T_{i,j,\lambda}A$ est obtenue à partir de $A$ par la transvection $L_i\leftarrow L_i+\lambda L_j$ ;
- $D_{i,\mu}A$ est obtenue à partir de $A$ par la dilatation $L_i\leftarrow\mu L_i$ ;
- $P_{i,j}A$ est obtenue à partir de $A$ par l'échange $L_i\leftrightarrow L_j$.

(Démonstration page 727)

**Principe de démonstration.** Dans chaque cas, utiliser la définition des matrices d'opérations élémentaires, et comparer aux lignes de $A$ les lignes de la matrice obtenue après produit matriciel.

**Proposition 10.** Effectuer une opération élémentaire sur les *colonnes* de $A$ revient à multiplier $A$ *à droite* par la matrice d'opération élémentaire correspondante :
- $A\,T_{i,j,\lambda}$ est obtenue à partir de $A$ par la transvection $C_j\leftarrow C_j+\lambda C_i$ ;
- $A\,D_{i,\mu}$ est obtenue à partir de $A$ par la dilatation $C_i\leftarrow\mu C_i$ ;
- $A\,P_{i,j}$ est obtenue à partir de $A$ par l'échange $C_i\leftrightarrow C_j$.

**Démonstration.** Analogue à la précédente, en raisonnant cette fois sur les colonnes. On peut aussi déduire ce résultat par transposition à l'aide de la proposition 9. $\square$

## L4 p. 23
**Remarque** Soit $A\in\mathcal{GL}_n(\mathbb K)$. Notons en respectant l'ordre $E_1,\dots,E_p$ les matrices d'opérations élémentaires *sur les lignes* permettant de transformer $A$ en $I_n$. Alors :
$$E_p\cdots E_1A=I_n.$$
En multipliant à droite par $A^{-1}$, on en déduit :
$$A^{-1}=E_p\cdots E_1\quad\text{ou encore}\quad A^{-1}=E_p\cdots E_1I_n.$$

**Point méthode (Calcul de l'inverse d'une matrice par opérations élémentaires)**
Étant donné $A\in\mathcal{GL}_n(\mathbb K)$, on obtient donc $A^{-1}$ en effectuant, sur la matrice $I_n$, les mêmes opérations élémentaires *sur les lignes* que celles qui ont permis de transformer $A$ en $I_n$.

**Ex. 24.** Considérons la matrice $A=\begin{pmatrix}1&1&1\\1&2&3\\1&3&7\end{pmatrix}$. Montrons que $A$ est inversible et calculons son inverse. Pour cela, transformons $A$ en $I_3$ à l'aide d'opérations élémentaires sur les lignes, et appliquons en parallèle ces opérations élémentaires sur la matrice $I_3$.
$$(A\mid I_3)=\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\1&2&3&0&1&0\\1&3&7&0&0&1\end{array}\right)$$
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&2&-1&1&0\\0&2&6&-1&0&1\end{array}\right)\quad L_2\leftarrow L_2-L_1,\ L_3\leftarrow L_3-L_1$$
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&2&-1&1&0\\0&0&2&1&-2&1\end{array}\right)\quad L_3\leftarrow L_3-2L_2$$
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&2&-1&1&0\\0&0&1&\frac12&-1&\frac12\end{array}\right)\quad L_3\leftarrow\tfrac12L_3$$
$$\left(\begin{array}{ccc|ccc}1&1&0&\frac12&1&-\frac12\\0&1&0&-2&3&-1\\0&0&1&\frac12&-1&\frac12\end{array}\right)\quad L_1\leftarrow L_1-L_3,\ L_2\leftarrow L_2-2L_3$$
$$\left(\begin{array}{ccc|ccc}1&0&0&\frac52&-2&\frac12\\0&1&0&-2&3&-1\\0&0&1&\frac12&-1&\frac12\end{array}\right)\quad L_1\leftarrow L_1-L_2$$
Conclusion : la matrice $A$ est inversible et $A^{-1}=\frac12\begin{pmatrix}5&-4&1\\-4&6&-2\\1&-2&1\end{pmatrix}$.

**Attention** En général, deux opérations élémentaires ne commutent pas : l'ordre dans lequel on les applique importe. Par conséquent, on ne s'autorisera à effectuer plusieurs opérations élémentaires lors d'une seule étape uniquement après avoir vérifié que celles-ci commutent (comme c'est le cas pour les transvections $L_2\leftarrow L_2-L_1$ et $L_3\leftarrow L_3-L_1$ lors de la deuxième étape de l'exemple précédent).

## L4 p. 27
**Proposition 5**
- Soit $A=(a_{k,\ell})_{(k,\ell)\in[\![1,n]\!]\times[\![1,p]\!]}\in\mathcal M_{n,p}(\mathbb K)$ et $E_{i,j}\in\mathcal M_{q,n}(\mathbb K)$. On a :
$$A=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}E_{k,\ell}\quad\text{donc}\quad E_{i,j}A=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}E_{i,j}E_{k,\ell}.$$
En utilisant le résultat de la proposition 4 de la page 707, on a :
$$E_{i,j}A=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}\,\delta_{k,j}E_{i,\ell}=\sum_{1\leqslant\ell\leqslant p}a_{j,\ell}E_{i,\ell},$$
ce qui justifie la forme annoncée pour la matrice $E_{i,j}A$.
- Soit $A=(a_{k,\ell})_{(k,\ell)\in[\![1,n]\!]\times[\![1,p]\!]}\in\mathcal M_{n,p}(\mathbb K)$ et $E_{i,j}\in\mathcal M_{p,q}(\mathbb K)$. On a :
$$A=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}E_{k,\ell}\quad\text{donc}\quad AE_{i,j}=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}E_{k,\ell}E_{i,j}.$$
En utilisant la proposition 4 de la page 707, on a :
$$AE_{i,j}=\sum_{\substack{1\leqslant k\leqslant n\\1\leqslant\ell\leqslant p}}a_{k,\ell}\,\delta_{\ell,i}E_{k,j}=\sum_{1\leqslant k\leqslant n}a_{k,i}E_{k,j},$$
ce qui justifie le résultat annoncé.

**Proposition 6** Notons $a_{i,j}$ et $b_{i,j}$ les coefficients d'indice $(i,j)$ de $A$ et $B$ respectivement.
- Soit $j\in[\![1,q]\!]$. Montrons que la $j$-ème colonne de $AB$ vaut $AC_j$, en montrant l'égalité de leurs coefficients. Pour $i\in[\![1,n]\!]$ :
  - le $i$-ème coefficient de la $j$-ème colonne de $AB$ est le coefficient d'indice $(i,j)$ de $AB$ :
  $$[AB]_{i,j}=\sum_{k=1}^{p}a_{i,k}b_{k,j}\ ;$$
  - le $i$-ème coefficient de la matrice colonne $AC_j$ vaut :
  $$[AC_j]_{i,1}=\sum_{k=1}^{p}a_{i,k}[C_j]_{k,1}=\sum_{k=1}^{p}a_{i,k}b_{k,j}.$$
  D'où le résultat.
- Le second point de la proposition s'obtient de la même manière : on montre, en regardant les coefficients, que la $i$-ème ligne de la matrice $AB$ est $L_iB$.

**Proposition 9** Notons $L_1,\dots,L_n$ les lignes de la matrice $A\in\mathcal M_{n,p}(\mathbb K)$.
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\neq j$, et $\lambda\in\mathbb K$. On a :
$$T_{i,j,\lambda}A=(I_n+\lambda E_{i,j})A=A+\lambda E_{i,j}A.$$
Or, $E_{i,j}A$ est la matrice dont les lignes sont nulles, exceptée la $i$-ème qui vaut $L_j$. Par conséquent, les lignes de la matrice $T_{i,j,\lambda}A$ sont celles de $A$, exceptée la $i$-ème qui vaut $L_i+\lambda L_j$. Ainsi, la matrice $T_{i,j,\lambda}A$ est bien obtenue à partir de $A$ par la transvection $L_i\leftarrow L_i+\lambda L_j$.
- Soit $(i,\mu)\in[\![1,n]\!]\times\mathbb K^*$. On a :
$$D_{i,\mu}A=(I_n+(\mu-1)E_{i,i})A=A+(\mu-1)E_{i,i}A.$$
Or, les lignes de $E_{i,i}A$ sont nulles, exceptée la $i$-ème qui vaut $L_i$. Par conséquent, les lignes de $D_{i,\mu}A$ sont celles de $A$, exceptée la $i$-ème qui vaut $\left(1+(\mu-1)\right)L_i$, i.e. $\mu L_i$. Ainsi, la matrice $D_{i,\mu}A$ est bien obtenue à partir de $A$ par la dilatation $L_i\leftarrow\mu L_i$.

## L4 p. 28
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\neq j$. On a :
$$\begin{aligned}P_{i,j}A&=(I_n-E_{i,i}-E_{j,j}+E_{i,j}+E_{j,i})A\\&=A-E_{i,i}A-E_{j,j}A+E_{i,j}A+E_{j,i}A.\end{aligned}$$
  - Pour $k\in[\![1,n]\!]\setminus\{i,j\}$, les $k$-ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles ; par conséquent, la $k$-ième ligne de $P_{i,j}A$ vaut $L_k$ ;
  - les $i$-èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$-èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$-ème ligne de $P_{i,j}A$ vaut $L_i-L_i+L_j$, i.e. $L_j$ ;
  - par un raisonnement analogue, la $j$-ème ligne de $P_{i,j}A$ vaut $L_j-L_j+L_i$, i.e. $L_i$.

Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i\leftrightarrow L_j$.

**Proposition 12** Soit $(\mathcal S)$ un système linéaire et $(\widetilde{\mathcal S})$ un système obtenu à partir de $(\mathcal S)$ par une opération élémentaire sur les lignes. Montrons que $(\mathcal S)$ et $(\widetilde{\mathcal S})$ ont les mêmes solutions.
- C'est évident si l'opération réalisée est un échange de deux lignes.
- Supposons que l'opération réalisée soit une transvection : $L_i\leftarrow L_i+\lambda L_j$ ($\lambda\in\mathbb K$ et $i\neq j$).
  - Montrons que toute solution $(x_1,\dots,x_p)$ de $(\mathcal S)$ est aussi solution de $(\widetilde{\mathcal S})$. Toutes les équations de $(\widetilde{\mathcal S})$ sauf éventuellement la $i$-ème sont vérifiées (car ce sont les mêmes que celles de $(\mathcal S)$). Quant à la $i$-ème équation de $(\widetilde{\mathcal S})$, elle est également vérifiée car :
  $$\underbrace{a_{i,1}x_1+\dots+a_{i,p}x_p}_{=b_i}+\lambda\underbrace{(a_{j,1}x_1+\dots+a_{j,p}x_p)}_{=b_j}=b_i+\lambda\,b_j.$$
  - Réciproquement, le point précédent nous donne que toute solution de $(\widetilde{\mathcal S})$ est également solution de $(\mathcal S)$, car on passe de $(\widetilde{\mathcal S})$ à $(\mathcal S)$ en appliquant la transvection $L_i\leftarrow L_i-\lambda L_j$.
- Le cas où l'opération est une dilatation : $L_i\leftarrow\mu L_i$ (avec $\mu\neq0$) se traite de la même manière que le cas précédent (l'opération permettant de passer de $(\widetilde{\mathcal S})$ à $(\mathcal S)$ étant alors la dilatation $L_i\leftarrow\frac1\mu L_i$).

**Proposition 13** Les axiomes de la définition d'un anneau (la définition 12 de la page 686) sont vérifiés :
- il a déjà été mentionné que $(\mathcal M_n(\mathbb K),+)$ est un groupe commutatif ;
- le produit matriciel est une loi de composition interne sur $\mathcal M_n(\mathbb K)$, associative (cf. proposition 3), distributive par rapport à l'addition (cf. proposition 2), et possédant la matrice $I_n$ comme élément neutre.

## L5 p. 9
**Remarque.** On appelle **transposition** des matrices de taille $(n,p)$ l'application :
$$M_{n,p}(\mathbb K)\longrightarrow M_{p,n}(\mathbb K),\quad A\longmapsto A^T.$$
[FIGURE p.9 : pictogramme de marge (livre) avec le renvoi « 782 »]
Le résultat précédent indique que cette application est linéaire.

**Proposition 8 (Transposition et produit matriciel).** Pour $(A,B)\in M_{n,p}(\mathbb K)\times M_{p,q}(\mathbb K)$, on a :
$$(AB)^T=B^TA^T.$$

**Démonstration.** On a $AB\in M_{n,q}(\mathbb K)$, donc $(AB)^T\in M_{q,n}(\mathbb K)$. On constate qu'on a aussi $B^TA^T\in M_{q,n}(\mathbb K)$. De plus, pour $(i,j)\in[\![1,q]\!]\times[\![1,n]\!]$, le coefficient d'indice $(i,j)$ de la matrice $(AB)^T$ vaut :
$$\begin{aligned}\big[(AB)^T\big]_{i,j}=\big[AB\big]_{j,i}&=\sum_{k=1}^{p}[A]_{j,k}\,[B]_{k,i}=\sum_{k=1}^{p}[A^T]_{k,j}\,[B^T]_{i,k}\\&=\sum_{k=1}^{p}[B^T]_{i,k}\,[A^T]_{k,j}=\big[B^TA^T\big]_{i,j}.\quad\square\end{aligned}$$

### 5 Opérations élémentaires

Nous avons déjà rencontré la notion d'opération élémentaire, dans le chapitre 4, pour des systèmes linéaires. Nous allons ici la définir sur les matrices, en conservant les mêmes notations.
Dans cette section, $A$ désigne un élément de $M_{n,p}(\mathbb K)$, dont nous noterons respectivement $L_i$ et $C_j$ sa $i$-ème ligne et sa $j$-ème colonne.

**Définition 8 (Opérations élémentaires sur les lignes d'une matrice).** On appelle **opération élémentaire sur les lignes** de $A$ l'une des trois opérations suivantes :
- $L_i\leftarrow L_i+\lambda L_j$, avec $i\ne j$ et $\lambda\in\mathbb K$, appelée **transvection** ;
- $L_i\leftarrow\mu L_i$, avec $\mu\in\mathbb K^*$, appelée **dilatation** ;
- $L_i\leftrightarrow L_j$, avec $i\ne j$, appelée **échange** (ou **permutation**).

Sur le même principe, on définit trois types d'opérations élémentaires sur les colonnes d'une matrice :

**Définition 9 (Opérations élémentaires sur les colonnes d'une matrice).** On appelle **opération élémentaire sur les colonnes** de $A$ l'une des trois opérations suivantes :
- **transvection** : $C_i\leftarrow C_i+\lambda C_j$, avec $i\ne j$ et $\lambda\in\mathbb K$ ;
- **dilatation** : $C_i\leftarrow\mu C_i$, avec $\mu\in\mathbb K^*$ ;
- **échange** (ou **permutation**) : $C_i\leftrightarrow C_j$, avec $i\ne j$.

## L5 p. 10
**Traduction en termes de produit matriciel**

**Définition 10 (Matrices d'opérations élémentaires).**
- On appelle **matrice de transvection** toute matrice de la forme : $T_{i,j,\lambda}=I_n+\lambda E_{i,j}$ avec $i\ne j$ et $\lambda\in\mathbb K$.
- On appelle **matrice de dilatation** toute matrice de la forme : $D_{i,\mu}=I_n+(\mu-1)E_{i,i}$ avec $\mu\in\mathbb K^*$.
- On appelle **matrice de permutation** toute matrice de la forme : $P_{i,j}=I_n-E_{i,i}-E_{j,j}+E_{i,j}+E_{j,i}$ avec $i\ne j$.

Voici visuellement la forme des trois types de matrices d'opérations élémentaires :

[FIGURE p.10 : (matrice de transvection) diagonale de 1, un coefficient $\lambda$ hors diagonale, au-dessus, relié par des traits à la diagonale (ligne $i$, colonne $j$), $(0)$ ailleurs]

[FIGURE p.10 : (matrice de dilatation) diagonale de 1 sauf un coefficient diagonal $\mu$, $(0)$ ailleurs]

[FIGURE p.10 : (matrice de permutation) diagonale de 1, sauf deux 0 diagonaux, les 1 correspondants étant placés aux positions croisées $(i,j)$ et $(j,i)$, $(0)$ ailleurs]

**Proposition 9.** Effectuer une opération élémentaire sur les *lignes* de $A$ revient à multiplier $A$ *à gauche* par la matrice d'opération élémentaire correspondante :
- $T_{i,j,\lambda}A$ est obtenue à partir de $A$ par la transvection $L_i\leftarrow L_i+\lambda L_j$ ;
- $D_{i,\mu}A$ est obtenue à partir de $A$ par la dilatation $L_i\leftarrow\mu L_i$ ;
- $P_{i,j}A$ est obtenue à partir de $A$ par l'échange $L_i\leftrightarrow L_j$.

(Démonstration page 689)

**Principe de démonstration.** Dans chaque cas, utiliser la définition des matrices d'opérations élémentaires, et comparer aux lignes de $A$ les lignes de la matrice obtenue après produit matriciel.

**Proposition 10.** Effectuer une opération élémentaire sur les *colonnes* de $A$ revient à multiplier $A$ *à droite* par la matrice d'opération élémentaire correspondante :
- $A\,T_{i,j,\lambda}$ est obtenue à partir de $A$ par la transvection $C_j\leftarrow C_j+\lambda C_i$ ;
- $A\,D_{i,\mu}$ est obtenue à partir de $A$ par la dilatation $C_i\leftarrow\mu C_i$ ;
- $A\,P_{i,j}$ est obtenue à partir de $A$ par l'échange $C_i\leftrightarrow C_j$.

**Démonstration.** Analogue à la précédente, en raisonnant cette fois sur les colonnes. On peut aussi déduire ce résultat par transposition à l'aide de la proposition 9. $\square$

## L5 p. 23
**Remarque.** Soit $A\in GL_n(\mathbb K)$. Notons en respectant l'ordre $E_1,\dots,E_p$ les matrices d'opérations élémentaires *sur les lignes* permettant de transformer $A$ en $I_n$. Alors :
$$E_p\cdots E_1A=I_n.$$
En multipliant à droite par $A^{-1}$, on en déduit :
$$A^{-1}=E_p\cdots E_1\quad\text{ou encore}\quad A^{-1}=E_p\cdots E_1I_n.$$

**Point méthode (Calcul de l'inverse d'une matrice par opérations élémentaires).** Étant donné $A\in GL_n(\mathbb K)$, on obtient donc $A^{-1}$ en effectuant, sur la matrice $I_n$, les mêmes opérations élémentaires *sur les lignes* que celles qui ont permis de transformer $A$ en $I_n$. (marge : Exo 19.9)

**Ex. 27.** Considérons la matrice $A=\begin{pmatrix}1&1&1\\1&2&3\\1&3&7\end{pmatrix}$. Montrons que $A$ est inversible et calculons son inverse. Pour cela, transformons $A$ en $I_3$ à l'aide d'opérations élémentaires sur les lignes, et appliquons en parallèle ces opérations élémentaires sur la matrice $I_3$.
$$\big(A\,\big|\,I_3\big)=\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\1&2&3&0&1&0\\1&3&7&0&0&1\end{array}\right)$$
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&2&-1&1&0\\0&2&6&-1&0&1\end{array}\right)\begin{array}{l}\\L_2\leftarrow L_2-L_1\\L_3\leftarrow L_3-L_1\end{array}$$
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&2&-1&1&0\\0&0&2&1&-2&1\end{array}\right)\begin{array}{l}\\\\L_3\leftarrow L_3-2L_2\end{array}$$
$$\left(\begin{array}{ccc|ccc}1&1&1&1&0&0\\0&1&2&-1&1&0\\0&0&1&\frac12&-1&\frac12\end{array}\right)\begin{array}{l}\\\\L_3\leftarrow\frac12L_3\end{array}$$
$$\left(\begin{array}{ccc|ccc}1&1&0&\frac12&1&-\frac12\\0&1&0&-2&3&-1\\0&0&1&\frac12&-1&\frac12\end{array}\right)\begin{array}{l}L_1\leftarrow L_1-L_3\\L_2\leftarrow L_2-2L_3\\\\\end{array}$$
$$\left(\begin{array}{ccc|ccc}1&0&0&\frac52&-2&\frac12\\0&1&0&-2&3&-1\\0&0&1&\frac12&-1&\frac12\end{array}\right)\begin{array}{l}L_1\leftarrow L_1-L_2\\\\\\\end{array}$$
Conclusion : la matrice $A$ est inversible et $A^{-1}=\dfrac12\begin{pmatrix}5&-4&1\\-4&6&-2\\1&-2&1\end{pmatrix}$.

**Attention.** En général, deux opérations élémentaires ne commutent pas : l'ordre dans lequel on les applique importe. Par conséquent, on ne s'autorisera à effectuer plusieurs opérations élémentaires lors d'une seule étape uniquement après avoir vérifié que celles-ci commutent (comme c'est le cas pour les transvections $L_2\leftarrow L_2-L_1$ et $L_3\leftarrow L_3-L_1$ lors de la deuxième étape de l'exemple précédent).

## L5 p. 27
**Proposition 5**
- Soit $A=(a_{k,\ell})_{(k,\ell)\in[\![1,n]\!]\times[\![1,p]\!]}\in M_{n,p}(\mathbb K)$ et $E_{i,j}\in M_{q,n}(\mathbb K)$. On a :
$$A=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}E_{k,\ell}\quad\text{donc}\quad E_{i,j}A=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}E_{i,j}E_{k,\ell}.$$
En utilisant le résultat de la proposition 4 de la page 669, on a :
$$E_{i,j}A=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}\,\delta_{k,j}E_{i,\ell}=\sum_{1\le\ell\le p}a_{j,\ell}E_{i,\ell},$$
ce qui justifie la forme annoncée pour la matrice $E_{i,j}A$.
- Soit $A=(a_{k,\ell})_{(k,\ell)\in[\![1,n]\!]\times[\![1,p]\!]}\in M_{n,p}(\mathbb K)$ et $E_{i,j}\in M_{p,q}(\mathbb K)$. On a :
$$A=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}E_{k,\ell}\quad\text{donc}\quad AE_{i,j}=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}E_{k,\ell}E_{i,j}.$$
En utilisant la proposition 4 de la page 669, on a :
$$AE_{i,j}=\sum_{\substack{1\le k\le n\\1\le\ell\le p}}a_{k,\ell}\,\delta_{\ell,i}E_{k,j}=\sum_{1\le k\le n}a_{k,i}E_{k,j},$$
ce qui justifie le résultat annoncé.

**Proposition 6.** Notons $a_{i,j}$ et $b_{i,j}$ les coefficients d'indice $(i,j)$ de $A$ et $B$ respectivement.
- Soit $j\in[\![1,q]\!]$. Montrons que la $j$-ème colonne de $AB$ vaut $AC_j$, en montrant l'égalité de leurs coefficients. Pour $i\in[\![1,n]\!]$ :
  - le $i$-ème coefficient de la $j$-ème colonne de $AB$ est le coefficient d'indice $(i,j)$ de $AB$ :
$$[AB]_{i,j}=\sum_{k=1}^{p}a_{i,k}b_{k,j}\ ;$$
  - le $i$-ème coefficient de la matrice colonne $AC_j$ vaut :
$$[AC_j]_{i,1}=\sum_{k=1}^{p}a_{i,k}[C_j]_{k,1}=\sum_{k=1}^{p}a_{i,k}b_{k,j}.$$
  D'où le résultat.
- Le second point de la proposition s'obtient de la même manière : on montre, en regardant les coefficients, que la $i$-ème ligne de la matrice $AB$ est $L_iB$.

**Proposition 9.** Notons $L_1,\dots,L_n$ les lignes de la matrice $A\in M_{n,p}(\mathbb K)$.
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\ne j$, et $\lambda\in\mathbb K$. On a :
$$T_{i,j,\lambda}A=(I_n+\lambda E_{i,j})A=A+\lambda E_{i,j}A.$$
Or, $E_{i,j}A$ est la matrice dont les lignes sont nulles, exceptée la $i$-ème qui vaut $L_j$. Par conséquent, les lignes de la matrice $T_{i,j,\lambda}A$ sont celles de $A$, exceptée la $i$-ème qui vaut $L_i+\lambda L_j$. Ainsi, la matrice $T_{i,j,\lambda}A$ est bien obtenue à partir de $A$ par la transvection $L_i\leftarrow L_i+\lambda L_j$.
- Soit $(i,\mu)\in[\![1,n]\!]\times\mathbb K^*$. On a :
$$D_{i,\mu}A=(I_n+(\mu-1)E_{i,i})A=A+(\mu-1)E_{i,i}A.$$
Or, les lignes de $E_{i,i}A$ sont nulles, exceptée la $i$-ème qui vaut $L_i$. Par conséquent, les lignes de $D_{i,\mu}A$ sont celles de $A$, exceptée la $i$-ème qui vaut $\big(1+(\mu-1)\big)L_i$, *i.e.* $\mu L_i$. Ainsi, la matrice $D_{i,\mu}A$ est bien obtenue à partir de $A$ par la dilatation $L_i\leftarrow\mu L_i$.

## L5 p. 28
- Soit $(i,j)\in[\![1,n]\!]^2$ tel que $i\ne j$. On a :
$$\begin{aligned}P_{i,j}A&=(I_n-E_{i,i}-E_{j,j}+E_{i,j}+E_{j,i})A\\&=A-E_{i,i}A-E_{j,j}A+E_{i,j}A+E_{j,i}A.\end{aligned}$$
  - Pour $k\in[\![1,n]\!]\setminus\{i,j\}$, les $k$-ièmes lignes des matrices $E_{i,i}A$, $E_{j,j}A$, $E_{i,j}A$ et $E_{j,i}A$ sont nulles ; par conséquent, la $k$-ième ligne de $P_{i,j}A$ vaut $L_k$ ;
  - les $i$-èmes lignes des matrices $E_{j,j}A$ et $E_{j,i}A$ sont nulles, tandis que les $i$-èmes lignes de $E_{i,i}A$ et $E_{i,j}A$ et valent respectivement $L_i$ et $L_j$ ; par conséquent, la $i$-ème ligne de $P_{i,j}A$ vaut $L_i-L_i+L_j$, *i.e.* $L_j$ ;
  - par un raisonnement analogue, la $j$-ème ligne de $P_{i,j}A$ vaut $L_j-L_j+L_i$, *i.e.* $L_i$.

  Ainsi, la matrice $P_{i,j}A$ est bien obtenue à partir de $A$ par l'échange $L_i\leftrightarrow L_j$.

**Proposition 12.** Soit $(S)$ un système linéaire et $(\widetilde S)$ un système obtenu à partir de $(S)$ par une opération élémentaire sur les lignes. Montrons que $(S)$ et $(\widetilde S)$ ont les mêmes solutions.
- C'est évident si l'opération réalisée est un échange de deux lignes.
- Supposons que l'opération réalisée soit une transvection : $L_i\leftarrow L_i+\lambda L_j$ ($\lambda\in\mathbb K$ et $i\ne j$).
  - Montrons que toute solution $(x_1,\dots,x_p)$ de $(S)$ est aussi solution de $(\widetilde S)$. Toutes les équations de $(\widetilde S)$ sauf éventuellement la $i$-ème sont vérifiées (car ce sont les mêmes que celles de $(S)$). Quant à la $i$-ème équation de $(\widetilde S)$, elle est également vérifiée car :
$$\underbrace{a_{i,1}x_1+\dots+a_{i,p}x_p}_{=b_i}+\lambda\underbrace{(a_{j,1}x_1+\dots+a_{j,p}x_p)}_{=b_j}=b_i+\lambda b_j.$$
  - Réciproquement, le point précédent nous donne que toute solution de $(\widetilde S)$ est également solution de $(S)$, car on passe de $(\widetilde S)$ à $(S)$ en appliquant la transvection $L_i\leftarrow L_i-\lambda L_j$.
- Le cas où l'opération est une dilatation : $L_i\leftarrow\mu L_i$ (avec $\mu\ne0$) se traite de la même manière que le cas précédent (l'opération permettant de passer de $(\widetilde S)$ à $(S)$ étant alors la dilatation $L_i\leftarrow\dfrac1\mu L_i$).

**Proposition 16**
- Soit $(A,B)\in T_n^+(\mathbb K)^2$. En notant $a_{i,j}$ et $b_{i,j}$ les coefficients des matrices $A$ et $B$, on a, pour $1\le k<i\le n$ :
$$[AB]_{i,k}=\sum_{j=1}^{n}a_{i,j}\,b_{j,k}.\qquad(*)$$
Soit $j\in[\![1,n]\!]$ :
  - si $j>k$, alors $b_{j,k}=0$ car $B$ est triangulaire supérieure ;
  - si $j\le k$, alors $j<i$ (puisque $k<i$) et donc $a_{i,j}=0$ car $A$ est triangulaire supérieure.

  Donc tous les termes intervenant dans la somme de la relation $(*)$ sont nuls, et l'on en déduit que $[AB]_{i,k}$ est nul. Par suite, $AB$ est une matrice triangulaire supérieure.
  On peut de plus remarquer que, pour tout $i\in[\![1,n]\!]$ : $[AB]_{i,i}=a_{i,i}\,b_{i,i}$.
- Si $(A,B)\in T_n^-(\mathbb K)^2$, alors la relation $AB=\big((AB)^T\big)^T=(B^TA^T)^T$ donne, d'après le point précédent, que $AB$ est la transposée d'une matrice triangulaire supérieure, donc est triangulaire inférieure.
