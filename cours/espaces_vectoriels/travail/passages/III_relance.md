# Dossier de la partie III

## Plan

I. Structure d'espace vectoriel
II. Sous-espaces vectoriels
III. Familles finies de vecteurs
  A. Familles génératrices
    1. Définition
    2. Exemples
    3. Propriétés
  B. Familles libres
    1. Définition
    2. Exemples
    3. Familles d'un, deux ou trois vecteurs
    4. Propriétés
  C. Bases
    1. Base et coordonnées
    2. Exemples de bases
IV. Somme de deux sous-espaces vectoriels
V. Compléments

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires (R ou C) | $\mathbb{K}$ | IK, K, K gras |
| global | espace vectoriel ambiant | $E$ | |
| global | sous-espaces vectoriels de E | $F, G$ | F_1, F_2 (L7, L11) |
| global | troisième sous-espace vectoriel | $H$ | G (L7, L11 dans les preuves) |
| global | famille de sous-espaces vectoriels | $(F_i)_{i\in I}$ | |
| global | vecteurs quelconques de E | $x, y$ | u, v (L9, L10) |
| global | vecteurs de K^n donnés par leurs composantes | $u, v, w$ | x (L7, L11) |
| global | composantes d'un vecteur de K^n | $(\alpha_1,\dots,\alpha_n)$ | (x_1,…,x_n) (L7, L8, L11), u_i (L10) |
| global | composantes d'un vecteur de R^2 ou R^3 | $(x,y,z)$ | |
| global | vecteur nul | $0_E$ | 0 quand il n'y a pas d'ambiguïté |
| global | scalaires | $\lambda, \mu$ | a, b (L9) |
| global | famille finie de vecteurs | $(x_1,\dots,x_n)$ | (u_1,…,u_p) (L9), (v_1,…,v_n) (L10), (a_i), (g_i) (L11) |
| global | coefficients d'une combinaison linéaire | $\lambda_1,\dots,\lambda_n$ | a_i, x_i (L9) |
| global | nom donné à une famille de vecteurs | $\mathcal{A}$ | F cursif (L7, L8, L9, L11), Z (L9) |
| global | famille génératrice nommée | $\mathcal{G}$ | F cursif (L9) |
| global | base | $\mathcal{B}$ | B, B gothique (L9) |
| global | vecteurs d'une base | $(e_1,\dots,e_n)$ | |
| global | matrices élémentaires | $E_{i,j}$ | |
| global | sous-espace engendré | $\operatorname{Vect}(x_1,\dots,x_n)$ | |
| global | applications de Ω dans E | $E^{\Omega}$ | F(Ω, E) cursif (L8, L9, L10) |
| global | fonctions de R dans R | $\mathbb{R}^{\mathbb{R}}$ | F(R, R) cursif (L8, L9, L10) |
| global | suites à valeurs dans K | $\mathbb{K}^{\mathbb{N}}$ | S cursif (L10) |
| global | matrices de taille (n,p) | $\mathcal{M}_{n,p}(\mathbb{K})$ | M_{n,p} (L10) |
| global | matrices symétriques, antisymétriques | $\mathcal{S}_n(\mathbb{K}),\ \mathcal{A}_n(\mathbb{K})$ | S_n (L10) |
| global | matrices triangulaires supérieures, inférieures | $\mathcal{T}_n^{+}(\mathbb{K}),\ \mathcal{T}_n^{-}(\mathbb{K})$ | |
| global | polynômes de degré au plus n | $\mathbb{K}_n[X]$ | |
| global | intervalle d'entiers | $\llbracket 1,n \rrbracket$ | [1, n] |
| global | fonctions paires, fonctions impaires | $\mathcal{P},\ \mathcal{I}$ | P, I gothiques (L8) |
| global | décomposition d'un vecteur sur F et G | $x = x_F + x_G$ | x_1 + x_2 (L7, L11), f + g (L9), v + w (L10) |
| global | somme directe | $F \oplus G$ | |
| global | transposée | $M^{\mathsf{T}}$ | |
| III | famille de polynômes échelonnée en degré | $(P_0,\dots,P_n)$ | |
| III | polynômes de Lagrange | $L_k$ | |
| III | points d'interpolation | $a_1,\dots,a_n$ | x_i (L11) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C partout (L10 prend un corps quelconque) |
| D2 | toutes | - | applications linéaires, dimension, rang, hyperplans : autres chapitres, ne pas les utiliser dans une preuve. « Espace de dimension n » (L10 p.1) : dire seulement R^n |
| D11 | III | R152, R156 | définition d'une base : libre et génératrice (L7, L8, L11) ; la définition de L9 par l'unicité de l'écriture devient le théorème R156 |
| D12 | III | R159 | L9 l668 : (1, X, …, X^n) est la base canonique de K_n[X] et non de K[X] ; celle de K[X] est au R224 |
| D13 | III | R138, R141 | L9 l622 et l637 : coefficients dans K et non seulement dans R |
| D14 | III | R145, R146 | R146 : garder la preuve directe, puis la justification par R145 |
| D15 | III, V | R114, R205 | la version pour les parties va au V.B ; au III, seulement les familles |
| D19 | III | R231, R239, R240, R241 | ne pas utiliser la dimension : seulement les résultats du chapitre Systèmes linéaires et calcul matriciel (un système homogène ayant plus d'inconnues que d'équations a une solution non nulle ; A inversible : AX=B a une unique solution) ; pas de déterminant (L10 l1727) |
| D20 | III | R225, R226, R227, R228, R231, R232, R233, R238, R239, R241 | L10 écrit les vecteurs de R^n en colonnes : les écrire en n-uplets, comme le reste de la partie III ; leurs composantes sont les colonnes de la matrice |
| D21 | III | R243, R244, R245 | méthodes de L5 : retirer toute phrase sur la dimension et les renvois aux théorèmes 18.x ; renvoyer à R156 pour l'écriture unique |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-appli-3-p51-1.jpg | v = λ_1 v_1 + λ_2 v_2 décomposé par un parallélogramme sur deux vecteurs non colinéaires du plan | R236 |
| ev-dim-finie-appli-3-p52-2.jpg | même vecteur v de R^2 décomposé dans la base canonique (e_1, e_2) et dans la base (v_1, v_2) | R238 |
| ev-dim-finie-appli-3-p52-3.jpg | les trois vecteurs e_1, e_2, e_3 de la base canonique de R^3 | R238 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L10:l1256-1759 | K est un corps quelconque dans la source ; ici K est R ou C ; E est un K-espace vectoriel ; familles finies |
| L5:l1-160 | K est R ou C ; E est un K-espace vectoriel ; familles finies |

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R225 | Dans R^n, une famille est libre ou liée selon un système linéaire homogène | remarque | L10:l1293 | III.B.2 | garder L10 ; renvoyer à la méthode R126 |
| R226 | Trois vecteurs liés de R^3 par la réduction de Gauss | exemple | L10:l1295-1339 | III.B.2 | garder L10 |
| R227 | Trois vecteurs libres de R^3 par un système | exemple | L10:l1341-1349 | III.B.2 | à compléter : résolution du système (λ_1 = -λ_3, puis λ_2 = 0, puis λ_3 = 0) |
| R228 | Trois vecteurs liés de R^4 | exemple | L10:l1351-1357 | III.B.2 | garder L10 |
| R229 | Trois polynômes liés de R[X] | exemple | L10:l1362-1368 | III.B.2 | garder L10 |
| R230 | Famille (cos, sin) libre, famille (cos^2, sin^2, 1) liée | exemple | L10:l1370-1378 | III.B.2 | garder L10 |
| R231 | Une famille de plus de n vecteurs de R^n est liée | proposition + preuve | L10:l1447-1449,L10:l1451-1469 | III.B.4 | garder L10 ; preuve par les systèmes, voir D19 |
| R232 | Deux vecteurs qui n'engendrent pas R^3 | exemple | L10:l1515-1523 | III.A.2 | garder L10 |
| R233 | Deux familles génératrices différentes de R^2 | exemple | L10:l1526-1540 | III.A.2 | garder L10 |
| R234 | K[X] n'a pas de famille génératrice finie | propriété + preuve | L10:l1544 | III.A.2 | à compléter : preuve par le degré maximal des polynômes de la famille |
| R235 | Retirer un vecteur combinaison linéaire des autres, preuve par substitution | preuve | L10:l1564-1588 | III.A.3 | autre preuve de R120 (point 4 seulement) |
| R236 | La notion de base généralise celle de repère | remarque | L10:l1603,L10:l1605 | III.C.1 | garder L10 |
| R237 | Une base est ordonnée : permuter ses vecteurs permute les coordonnées | remarque | L10:l1625 | III.C.1 | garder L10 |
| R238 | Base canonique et autre base de R^2, base canonique de R^3 | exemple | L10:l1652-1656,l1662,L10:l1658,L10:l1660 | III.C.2 | à compléter : ((3,1),(1,2)) est une base, par le système, λ_1 = (2x-y)/5 et λ_2 = (3y-x)/5 |
| R239 | Trois vecteurs de R^3 forment une base : système et matrice inversible | exemple | L10:l1664-1729 | III.C.2 | à compléter : inversibilité de la matrice par le pivot, voir D19 |
| R240 | Montrer que n vecteurs de R^n forment une base par une matrice inversible | méthode | L10:l1741-1743 | III.C.2 | à compléter : justification par les systèmes AX=B et AX=0, voir D19 |
| R241 | Base de R^n formée des vecteurs (1,2,…,k,0,…,0) | exemple | L10:l1745-1751 | III.C.2 | à compléter : matrice triangulaire à coefficients diagonaux 1, 2, …, n non nuls, donc inversible |
| R242 | Base (1, 1+X, …, 1+X+…+X^n) de R_n[X] | exemple | L10:l1759 | III.C.2 | à compléter : justification par les degrés échelonnés R162 |
| R243 | Montrer qu'une famille est génératrice | méthode | L5:l86-100 | III.A.1 | garder L5 ; sans la remarque sur la dimension |
| R244 | Montrer qu'une famille est une base | méthode | L5:l125-139 | III.C.1 | garder L5 ; seulement le cas sans dimension, retirer « dim E = p » |
| R245 | Trouver une base d'un espace vectoriel donné par des équations | méthode | L5:l151-158 | III.C.1 | à compléter : l'écriture est unique car les paramètres sont des composantes de x |

# Extraits des sources

## L5 p. 5, lignes 78-108
② On traduit cette égalité vectorielle (on obtient souvent un système linéaire homogène).

3 On montre que la seule solution est $\lambda_{1}=\cdots=\lambda_{p}=0$.

On conclut que la seule combinaison linéaire de $u_{1}, \ldots, u_{p}$ qui donne le vecteur nul de E est la combinaison linéaire triviale $0 \cdot u_{1} + \cdots + 0 \cdot u_{p} = 0_{E}$. La famille F est libre.

Remarque : si la dimension de E est connue, une condition nécessaire pour que F soit libre est que Card F soit inférieur à dim E. Ainsi, si p = Card F > dim E, alors F est forcément liée!

### Méthode 18.2.— Comment montrer que F est une famille est génératrice de E

$\mathcal{F}$ engendre $E$ lorsque tout vecteur de $E$ peut s'écrire comme combinaison linéaire des vecteurs $u_{1},\ldots ,u_{p}$. Pour le vérifier :

☐ Soit $x \in E$ arbitraire. On cherche $(\lambda_{1}, \ldots, \lambda_{p})$ des scalaires tels que

$$
\lambda_{1} \cdot u_{1} + \lambda_{2} \cdot u_{2} + \dots + \lambda_{p} \cdot u_{p} = x.
$$

② On traduit cette égalité vectorielle, vous obtenez (souvent) un système linéaire.

3 On montre que ce système est compatible, c'est-à-dire qu'il possède (au moins) une solution (que l'on ne cherche pas à calculer). Pour cela, on peut échelonner ce système et montrer qu'il est compatible.

Ainsi, tout vecteur x de E peut s'écrire comme combinaison linéaire des vecteurs de F : cette famille est génératrice de E.

Remarque : si la dimension de E est connue, une condition nécessaire pour que F soit génératrice est que Card F soit supérieur à dim E. Ainsi, si p = Card F < dim E, alors F ne peut être génératrice!

<!-- p. 6 -->
### Bases d'un espace vectoriel de dimension finie

La notion de base est essentielle en algèbre linéaire de dimension finie. En effet, si E est un espace vectoriel de dimension finie, rapporté à une base $\mathcal{B} = (e_{1}, \ldots, e_{n})$ tout vecteur x de E s'écrit de façon unique sous la forme

## L5 p. 6, lignes 117-161
$$

désignent les coordonnées de $x$ et

$$
y.
$$

Méthode 18.3.— Comment montrer que B est une famille est une base de E

Soit  $\mathcal{B} = (e_1, \ldots, e_p)$  une famille finie de vecteurs de E. Pour montrer que B est une base, tout dépend si la dimension de E est connue.

▶ Si dim E n'est pas connue, vous pouvez montrer que B est libre et génératrice, ou bien utiliser la caractérisation des bases (théorème 18.1):

① Soit  $x \in E$  arbitraire. On cherche  $(\lambda_1, \ldots, \lambda_p)$  des scalaires tels que

$\lambda_1 \cdot e_1 + \lambda_2 \cdot e_2 + \cdots + \lambda_p \cdot e_p = x$.

② On traduit cette égalité vectorielle sous la forme d'un système linéaire.

③ On montre qu'il admet une unique solution.

Ainsi, tout vecteur de E s'écrit de manière unique comme combinaison linéaire de  $e_1, \ldots, e_p$. Par conséquent B est une base de E et dim E = p.

▶ Si dim E est connue, vous utilisez la caractérisation des bases (théorème 18.6):

① On vérifie que B a exactement n vecteurs (si  $n \neq p$, B n'est pas une base de E).

② On montre, au choix, que B est libre ou que B est génératrice.

Ainsi, B est libre maximale ou génératrice minimale, c'est donc une base de E.

### Mise en œuvre : exercice 18.4

```txt
Méthode 18.4.— Comment trouver une base d'un espace vectoriel
Lorsqu'un espace vectoriel E est donné par des équations :
① Considérer un vecteur x.
② Résoudre les équations relativement au vecteur x : il s'agit d'un système linéaire que l'on résout à l'aide du pivot de Gauss : les variables principales s'expriment en fonction des variables libres (paramètres).
③ Exprimer le vecteur x comme combinaison linéaire d'une famille B de vecteurs en faisant intervenir les paramètres.
Ainsi tout vecteur de E s'écrit de manière unique comme combinaison linéaire de vecteurs de B, c'est une base de E.
```

### Mise en œuvre : exercice 18.2.

## L10 p. 45, lignes 1285-1386
\lambda_{1} = 0, \quad \lambda_{2} = 0, \quad \ldots \quad \lambda_{p} = 0.
$$

Dans le cas contraire, c'est-à-dire s'il existe une combinaison linéaire nulle à coefficients non tous nuls, on dit que la famille est liée ou linéairement dépendante. Une telle combinaison linéaire s'appelle alors une relation de dépendance linéaire entre les $v_{j}$.

<!-- p. 46 -->
### 1.3. Premiers exemples

Pour des vecteurs de $\mathbb{R}^{n}$, décider si une famille $\{\nu_{1},\ldots,\nu_{p}\}$ est libre ou liée revient à résoudre un système linéaire.

Exemple 1.

Dans le R-espace vectoriel $R^{3}$, considérons la famille

$$
\left\{\left( \begin{array}{c} 1 \\ 2 \\ 3 \end{array} \right), \left( \begin{array}{c} 4 \\ 5 \\ 6 \end{array} \right), \left( \begin{array}{c} 2 \\ 1 \\ 0 \end{array} \right) \right\}.
$$

On souhaite déterminer si elle est libre ou liée. On cherche des scalaires $(\lambda_{1}, \lambda_{2}, \lambda_{3})$ tels que

$$
\lambda_{1} \left( \begin{array}{c} 1 \\ 2 \\ 3 \end{array} \right) + \lambda_{2} \left( \begin{array}{c} 4 \\ 5 \\ 6 \end{array} \right) + \lambda_{3} \left( \begin{array}{c} 2 \\ 1 \\ 0 \end{array} \right) = \left( \begin{array}{c} 0 \\ 0 \\ 0 \end{array} \right)
$$

ce qui équivaut au système :

$$
\left\{ \begin{array}{l c l c l c l} \lambda_{1} & + & 4 \lambda_{2} & + & 2 \lambda_{3} & = & 0 \\ 2 \lambda_{1} & + & 5 \lambda_{2} & + & \lambda_{3} & = & 0 \\ 3 \lambda_{1} & + & 6 \lambda_{2} & & & = & 0 \end{array} \right.
$$

On calcule (voir un peu plus bas) que ce système est équivalent à :

$$
\left\{ \begin{array}{l l l l l} \lambda_{1} & - & 2 \lambda_{3} & = & 0 \\ & \lambda_{2} & + & \lambda_{3} & = & 0 \end{array} \right.
$$

Ce système a une infinité de solutions et en prenant par exemple $\lambda_{3}=1$ on obtient $\lambda_{1}=2$ et $\lambda_{2}=-1$, ce qui fait que

$$
2 \left( \begin{array}{c} 1 \\ 2 \\ 3 \end{array} \right) - \left( \begin{array}{c} 4 \\ 5 \\ 6 \end{array} \right) + \left( \begin{array}{c} 2 \\ 1 \\ 0 \end{array} \right) = \left( \begin{array}{c} 0 \\ 0 \\ 0 \end{array} \right).
$$

La famille

$$
\left\{\left( \begin{array}{c} 1 \\ 2 \\ 3 \end{array} \right), \left( \begin{array}{c} 4 \\ 5 \\ 6 \end{array} \right), \left( \begin{array}{c} 2 \\ 1 \\ 0 \end{array} \right) \right\}
$$

est donc une famille liée.

Voici les calculs de la réduction de Gauss sur la matrice associée au système :

$$
\left( \begin{array}{ccc} 1 & 4 & 2 \\ 2 & 5 & 1 \\ 3 & 6 & 0 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 4 & 2 \\ 0 & -3 & -3 \\ 0 & -6 & -6 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 4 & 2 \\ 0 & -3 & -3 \\ 0 & 0 & 0 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 4 & 2 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 0 & -2 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{array} \right)
$$

Exemple 2.

Soient $v_1 = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$, $v_2 = \begin{pmatrix} 2 \\ -1 \\ 0 \end{pmatrix}$, $v_3 = \begin{pmatrix} 2 \\ 1 \\ 1 \end{pmatrix}$. Est-ce que la famille $\{v_1, v_2, v_3\}$ est libre ou liée? Résolvons le système linéaire correspondant à l'équation $\lambda_1 v_1 + \lambda_2 v_2 + \lambda_3 v_3 = 0$ :

$$
\left\{ \begin{array}{ccccccc} \lambda_{1} & + & 2 \lambda_{2} & + & 2 \lambda_{3} & = & 0 \\ \lambda_{1} & - & \lambda_{2} & + & \lambda_{3} & = & 0 \\ \lambda_{1} & & & + & \lambda_{3} & = & 0 \end{array} \right.
$$

On résout ce système et on trouve comme seule solution $\lambda_{1}=0,\lambda_{2}=0,\lambda_{3}=0$. La famille $\{v_{1},v_{2},v_{3}\}$ est donc une famille libre.

Exemple 3.

Soient $v_{1}=\begin{pmatrix}2\\-1\\0\\3\end{pmatrix}$, $v_{2}=\begin{pmatrix}1\\2\\5\\-1\end{pmatrix}$ et $v_{3}=\begin{pmatrix}7\\-1\\5\\8\end{pmatrix}$. Alors $\{v_{1},v_{2},v_{3}\}$ forme une famille liée, car

$$
3 \nu_{1} + \nu_{2} - \nu_{3} = 0.
$$

<!-- p. 47 -->
### 1.4. Autres exemples

### Exemple 4.

Les polynômes $P_{1}(X)=1-X$, $P_{2}(X)=5+3X-2X^{2}$ et $P_{3}(X)=1+3X-X^{2}$ forment une famille liée dans l'espace vectoriel R[X], car

$$
3 P_{1} (X) - P_{2} (X) + 2 P_{3} (X) = 0.
$$

Exemple 5.

Dans le R-espace vectoriel $\mathcal{F}(\mathbb{R},\mathbb{R})$ des fonctions de R dans R, on considère la famille $\{\cos,\sin\}$. Montrons que c'est une famille libre. Supposons que l'on ait $\lambda\cos+\mu\sin=0$. Cela équivaut à

$$
\forall x \in \mathbb {R} \quad \lambda \cos (x) + \mu \sin (x) = 0.
$$

En particulier, pour x = 0, cette égalité donne $\lambda = 0$. Et pour $x = \frac{\pi}{2}$, elle donne $\mu = 0$. Donc la famille $\{\cos, \sin\}$ est libre. En revanche la famille $\{\cos^{2}, \sin^{2}, 1\}$ est liée car on a la relation de dépendance linéaire $\cos^{2} + \sin^{2} - 1 = 0$. Les coefficients de dépendance linéaire sont $\lambda_{1} = 1, \lambda_{2} = 1, \lambda_{3} = -1$.

### 1.5. Famille liée

Soit E un K-espace vectoriel. Si $v \neq 0$, la famille à un seul vecteur $\{v\}$ est libre (et liée si v = 0). Considérons le cas particulier d'une famille de deux vecteurs.

Proposition 1.

La famille $\{v_{1}, v_{2}\}$ est liée si et seulement si $v_{1}$ est un multiple de $v_{2}$ ou $v_{2}$ est un multiple de $v_{1}$.

## L10 p. 48, lignes 1439-1477
- Dans $\mathbb{R}^2$ ou $\mathbb{R}^3$, deux vecteurs sont linéairement dépendants si et seulement s'ils sont colinéaires. Ils sont donc sur une même droite vectorielle.

- Dans $\mathbb{R}^3$, trois vecteurs sont linéairement dépendants si et seulement s'ils sont coplanaires. Ils sont donc dans un même plan vectoriel.

Proposition 2.

Soit $\mathcal{F} = \{v_1, v_2, \ldots, v_p\}$ une famille de vecteurs de $\mathbb{R}^n$. Si $\mathcal{F}$ contient plus de $n$ éléments ( $c'$ -est-à-dire $p > n$ ), alors $\mathcal{F}$ est une famille liée.

Démonstration. Supposons que

$$
v_{1} = \left( \begin{array}{c} v_{11} \\ v_{21} \\ \vdots \\ v_{n 1} \end{array} \right) \qquad v_{2} = \left( \begin{array}{c} v_{12} \\ v_{22} \\ \vdots \\ v_{n 2} \end{array} \right) \quad \ldots \quad v_{p} = \left( \begin{array}{c} v_{1 p} \\ v_{2 p} \\ \vdots \\ v_{n p} \end{array} \right).
$$

L'équation

$$
x_{1} v_{1} + x_{2} v_{2} + \dots + x_{p} v_{p} = 0
$$

donne alors le système suivant

$$
\left\{ \begin{array}{r c l} {v_{11} x_{1} + v_{12} x_{2} + \dots + v_{1 p} x_{p}} & = & 0 \\ {v_{21} x_{1} + v_{22} x_{2} + \dots + v_{2 p} x_{p}} & = & 0 \\ {\vdots} \\ {v_{n 1} x_{1} + v_{n 2} x_{2} + \dots + v_{n p} x_{p}} & = & 0 \end{array} \right.
$$

C'est un système homogène de n équations à p inconnues. Lorsque p > n, ce système a des solutions non triviales (voir le chapitre « Systèmes linéaires », dernier théorème) ce qui montre que la famille F est une famille liée.

<!-- p. 49 -->
### Mini-exercices.

1. Pour quelles valeurs de $t \in R$, $\left\{\binom{-1}{t}, \binom{t^{2}}{-t}\right\}$ est une famille libre de $R^{2}$ ? Même question avec la famille $\left\{\binom{1}{t}, t^{2}\binom{t^{2}}{1}, t^{2}\binom{1}{1}\right\}$ de $R^{3}$.

2. Montrer que toute famille contenant une famille liée est liée.

## L10 p. 49, lignes 1507-1552
Considérons par exemple les vecteurs $v_{1}=\begin{pmatrix}1\\0\\0\end{pmatrix}$, $v_{2}=\begin{pmatrix}0\\1\\0\end{pmatrix}$ et $v_{3}=\begin{pmatrix}0\\0\\1\end{pmatrix}$ de $E=R^{3}$. La famille $\{v_{1},v_{2},v_{3}\}$ est génératrice car tout vecteur $v=\begin{pmatrix}x\\y\\z\end{pmatrix}$ de $R^{3}$ peut s'écrire

$$
\left( \begin{array}{c} x \\ y \\ z \end{array} \right) = x \left( \begin{array}{c} 1 \\ 0 \\ 0 \end{array} \right) + y \left( \begin{array}{c} 0 \\ 1 \\ 0 \end{array} \right) + z \left( \begin{array}{c} 0 \\ 0 \\ 1 \end{array} \right).
$$

Les coefficients sont ici $\lambda_{1}=x,\lambda_{2}=y,\lambda_{3}=z$.

### Exemple 7.

Soient maintenant les vecteurs $v_{1}=\begin{pmatrix}1\\1\\1\end{pmatrix}$, $v_{2}=\begin{pmatrix}1\\2\\3\end{pmatrix}$ de $E=R^{3}$. Les vecteurs $\{v_{1},v_{2}\}$ ne forment pas une famille génératrice de $R^{3}$. Par exemple, le vecteur $v=\begin{pmatrix}0\\1\\0\end{pmatrix}$ n'est pas dans $\operatorname{Vect}(v_{1},v_{2})$. En effet, si c'était le cas, alors il existerait $\lambda_{1},\lambda_{2}\in R$ tels que $v=\lambda_{1}v_{1}+\lambda_{2}v_{2}$. Ce qui s'écrirait aussi $\begin{pmatrix}0\\1\\0\end{pmatrix}=\lambda_{1}\begin{pmatrix}1\\1\\1\end{pmatrix}+\lambda_{2}\begin{pmatrix}1\\2\\3\end{pmatrix}$, d'où le système linéaire :

$$
\left\{ \begin{array}{r c l} \lambda_{1} + \lambda_{2} & = & 0 \\ \lambda_{1} + 2 \lambda_{2} & = & 1 \\ \lambda_{1} + 3 \lambda_{2} & = & 0 \end{array} \right.
$$

Ce système n'a pas de solution. (La première et la dernière ligne impliquent $\lambda_{1}=0,\lambda_{2}=0$, ce qui est incompatible avec la deuxième.)

<!-- p. 50 -->
### Exemple 8.

Soit $E = \mathbb{R}^2$

- Soient $v_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ et $v_2 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. La famille $\{v_1, v_2\}$ est génératrice de $\mathbb{R}^2$ car tout vecteur de $\mathbb{R}^2$ se décompose comme $\begin{pmatrix} x \\ y \end{pmatrix} = x \begin{pmatrix} 1 \\ 0 \end{pmatrix} + y \begin{pmatrix} 0 \\ 1 \end{pmatrix}$.

- Soient maintenant $v_1' = \binom{2}{1}$ et $v_2' = \binom{1}{1}$. Alors $\{v_1', v_2'\}$ est aussi une famille génératrice. En effet, soit $v = \binom{x}{y}$ un élément quelconque de $\mathbb{R}^2$. Montrer que $v$ est combinaison linéaire de $v_1'$ et $v_2'$ revient à démontrer l'existence de deux réels $\lambda$ et $\mu$ tels que $v = \lambda v_1' + \mu v_2'$. Il s'agit donc d'étudier l'existence de solutions au système :

$$
\left\{ \begin{array}{r c l} 2 \lambda + \mu & = & x \\ \lambda + \mu & = & y \end{array} \right.
$$

l a pour solution $\lambda = x - y$ et $\mu = -x + 2y$, et ceci, quels que soient les réels $x$ et $y$.

Ceci prouve qu'il peut exister plusieurs familles finies différentes, non incluses les unes dans les autres, engendrant le même espace vectoriel.

### Exemple 9.

Soit $R_{n}[X]$ l'espace vectoriel des polynômes de degré $\leqslant n$. Alors les polynômes $\{1,X,\ldots,X^{n}\}$ forment une famille génératrice. Par contre, l'espace vectoriel $R[X]$ de tous les polynômes ne possède pas de famille finie génératrice.

### 2.3. Liens entre familles génératrices

La proposition suivante est souvent utile :

Proposition 3.

Soit $\mathcal{F} = \left\{v_{1}, v_{2}, \ldots, v_{p}\right\}$ une famille génératrice de $E$. Alors $\mathcal{F}' = \left\{v_{1}', v_{2}', \ldots, v_{q}'\right\}$ est aussi une famille génératrice de $E$ si et seulement si tout vecteur de $\mathcal{F}$ est une combinaison linéaire de vecteurs de $\mathcal{F}'$.

## L10 p. 50, lignes 1556-1613
Nous chercherons bientôt à avoir un nombre minimal de générateurs. Voici une proposition sur la réduction d'une famille génératrice.

### Proposition 4.

Si la famille de vecteurs $\{v_{1},\ldots,v_{p}\}$ engendre E et si l'un des vecteurs, par exemple $v_{p}$, est combinaison linéaire des autres, alors la famille $\{v_{1},\ldots,v_{p}\}\setminus\{v_{p}\}=\{v_{1},\ldots,v_{p-1}\}$ est encore une famille génératrice de E.

Démonstration. En effet, comme les vecteurs $v_1, \ldots, v_p$ engendrent $E$, alors pour tout élément $v$ de $E$, il existe des scalaires $\lambda_1, \ldots, \lambda_p$ tels que

$$
\nu = \lambda_{1} \nu_{1} + \dots + \lambda_{p} \nu_{p}.
$$

Or l'hypothèse $v_{p}$ est combinaison linéaire des vecteurs $v_{1},\ldots,v_{p-1}$ se traduit par l'existence de scalaires $\alpha_{1},\ldots,\alpha_{p-1}$ tels que

$$
\nu_{p} = \alpha_{1} \nu_{1} + \dots + \alpha_{p - 1} \nu_{p - 1}.
$$

Alors, le vecteur ν s'écrit :

$$
\nu = \lambda_{1} \nu_{1} + \dots + \lambda_{p - 1} \nu_{p - 1} + \lambda_{p} \left(\alpha_{1} \nu_{1} + \dots + \alpha_{p - 1} \nu_{p - 1}\right).
$$

Donc

$$
\nu = \left(\lambda_{1} + \lambda_{p} \alpha_{1}\right) \nu_{1} + \dots + \left(\lambda_{p - 1} + \lambda_{p} \alpha_{p - 1}\right) \nu_{p - 1},
$$

ce qui prouve que v est combinaison linéaire des vecteurs $v_{1},\ldots,v_{p-1}$. Ceci achève la démonstration. Il est clair que si l'on remplace $v_{p}$ par n'importe lequel des vecteurs $v_{i}$, la démonstration est la même. ☐

<!-- p. 51 -->
Mini-exercices.

1. À quelle condition sur $t \in \mathbb{R}$, la famille $\left\{\binom{0}{t-1}, \binom{t}{-t}\binom{t^2-t}{t-1}\right\}$ est une famille génératrice de $\mathbb{R}^2$ ?

2. Même question avec la famille $\left\{\binom{1}{0}_{t}\binom{1}{t^{2}}\binom{1}{t^{2}}_{1}\right\}$ de $\mathbb{R}^3$.

3. Montrer qu'une famille de vecteurs contenant une famille génératrice est encore une famille génératrice de E.

4. Montrer que si $f: E \to F$ est une application linéaire surjective et que $\{v_1, \ldots, v_p\}$ est une famille génératrice de $E$, alors $\{f(v_1), \ldots, f(v_p)\}$ est une famille génératrice de $F$.

### 3. Base

La notion de base généralise la notion de repère. Dans $R^{2}$, un repère est donné par un couple de vecteurs non colinéaires. Dans $R^{3}$, un repère est donné par un triplet de vecteurs non coplanaires. Dans un repère, un vecteur se décompose suivant les vecteurs d'une base. Il en sera de même pour une base d'un espace vectoriel.

![Figure](figures/ev-dim-finie-appli-3-p51-1.jpg)

### 3.1. Définition

Définition 4 (Base d'un espace vectoriel).

Soit $E$ un $\mathbb{K}$ -espace vectoriel. Une famille $\mathcal{B} = (v_{1}, v_{2}, \ldots, v_{n})$ de vecteurs de $E$ est une base de $E$ si $\mathcal{B}$ est une famille libre et génératrice.

Théorème 2.

## L10 p. 51, lignes 1617-1633
$$
\nu = \lambda_{1} \nu_{1} + \lambda_{2} \nu_{2} + \dots + \lambda_{n} \nu_{n}.
$$

### Remarque.

1. $(\lambda_{1},\ldots,\lambda_{n})$ s'appellent les coordonnées du vecteur v dans la base B.

2. Il faut observer que pour une base $\mathcal{B} = (v_{1}, v_{2}, \ldots, v_{n})$ on introduit un ordre sur les vecteurs. Bien sûr, si on permutait les vecteurs on obtiendrait toujours une base, mais il faudrait aussi permuter les coordonnées.

3. Notez que l'application

$$
\begin{array}{r c l}\phi&:&\mathbb {K}^{n} \quad \rightarrow \quad E\\(\lambda_{1}, \lambda_{2}, \ldots , \lambda_{n})&\mapsto&\lambda_{1} \nu_{1} + \lambda_{2} \nu_{2} + \dots + \lambda_{n} \nu_{n}\end{array}
$$

<!-- p. 52 -->

## L10 p. 52, lignes 1644-1760
Cela prouve la partie existence.

- Il reste à montrer l'unicité des $\lambda_1, \lambda_2, \ldots, \lambda_n$. Soient $\mu_1, \mu_2, \ldots, \mu_n \in \mathbb{K}$ d'autres scalaires tels que $\nu = \mu_1\nu_1 + \mu_2\nu_2 + \cdots + \mu_n\nu_n$. Alors, par différence on a: $(\lambda_1 - \mu_1)\nu_1 + (\lambda_2 - \mu_2)\nu_2 + \cdots + (\lambda_n - \mu_n)\nu_n = 0$. Comme $\mathcal{B} = \{\nu_1, \ldots, \nu_n\}$ est une famille libre, ceci implique $\lambda_1 - \mu_1 = 0$, $\lambda_2 - \mu_2 = 0$, ..., $\lambda_n - \mu_n = 0$ et donc $\lambda_1 = \mu_1$, $\lambda_2 = \mu_2$, ..., $\lambda_n = \mu_n$.

### 3.2. Exemples

Exemple 10.

1. Soient les vecteurs $e_{1}=\binom{1}{0}$ et $e_{2}=\binom{0}{1}$. Alors $(e_{1},e_{2})$ est une base de $R^{2}$, appelée base canonique de $R^{2}$.

2. Soient les vecteurs $v_{1}=\binom{3}{1}$ et $v_{2}=\binom{1}{2}$. Alors $(v_{1},v_{2})$ forment aussi une base de $R^{2}$.

![Figure](figures/ev-dim-finie-appli-3-p52-2.jpg)

![Figure](figures/ev-dim-finie-appli-3-p52-3.jpg)

3. De même dans $\mathbb{R}^3$, si $e_1 = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$, $e_2 = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$, $e_3 = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$, alors $(e_1, e_2, e_3)$ forment la base canonique de $\mathbb{R}^3$.

Exemple 11.

Soient $v_{1}=\begin{pmatrix}1\\2\\1\end{pmatrix}$, $v_{2}=\begin{pmatrix}2\\9\\0\end{pmatrix}$ et $v_{3}=\begin{pmatrix}3\\3\\4\end{pmatrix}$. Montrons que la famille $\mathcal{B}=(v_{1},v_{2},v_{3})$ est une base de $R^{3}$. Dans les deux premiers points, nous ramenons le problème à l'étude d'un système linéaire.

1. Montrons d'abord que $\mathcal{B}$ est une famille génératrice de $\mathbb{R}^3$. Soit $v = \begin{pmatrix} a_1 \\ a_2 \\ a_3 \end{pmatrix}$ un vecteur quelconque de $\mathbb{R}^3$. On cherche $\lambda_1, \lambda_2, \lambda_3 \in \mathbb{R}$ tels que

$$
\nu = \lambda_{1} \nu_{1} + \lambda_{2} \nu_{2} + \lambda_{3} \nu_{3}.
$$

Ceci se reformule comme suit :

$$
\left( \begin{array}{c} a_{1} \\ a_{2} \\ a_{3} \end{array} \right) = \lambda_{1} \left( \begin{array}{c} 1 \\ 2 \\ 1 \end{array} \right) + \lambda_{2} \left( \begin{array}{c} 2 \\ 9 \\ 0 \end{array} \right) + \lambda_{3} \left( \begin{array}{c} 3 \\ 3 \\ 4 \end{array} \right) = \left( \begin{array}{c} \lambda_{1} + 2 \lambda_{2} + 3 \lambda_{3} \\ 2 \lambda_{1} + 9 \lambda_{2} + 3 \lambda_{3} \\ \lambda_{1} + 4 \lambda_{3} \end{array} \right).
$$

Ceci conduit au système suivant :

$$
\left\{ \begin{array}{r c l r c l r c l} \lambda_{1} & + & 2 \lambda_{2} & + & 3 \lambda_{3} & = & a_{1} \\ 2 \lambda_{1} & + & 9 \lambda_{2} & + & 3 \lambda_{3} & = & a_{2} \\ \lambda_{1} & & & + & 4 \lambda_{3} & = & a_{3}. \end{array} \right.\tag{S}
$$

$(S)$

Il nous restera à montrer que ce système a une solution $\lambda_{1},\lambda_{2},\lambda_{3}$.

<!-- p. 53 -->
2. Pour montrer que B est une famille libre, il faut montrer que l'unique solution de

$$
\lambda_{1} v_{1} + \lambda_{2} v_{2} + \lambda_{3} v_{3} = 0
$$

est

$$
\lambda_{1} = \lambda_{2} = \lambda_{3} = 0.
$$

Ceci équivaut à montrer que le système

$$
\left\{ \begin{array}{r c c c c c c} \lambda_{1} & + & 2 \lambda_{2} & + & 3 \lambda_{3} & = & 0 \\ 2 \lambda_{1} & + & 9 \lambda_{2} & + & 3 \lambda_{3} & = & 0 \\ \lambda_{1} & & & + & 4 \lambda_{3} & = & 0 \end{array} \right.\tag{S'}
$$

$(S')$

a une unique solution

$$
\lambda_{1} = \lambda_{2} = \lambda_{3} = 0.
$$

3. Nous pouvons maintenant répondre à la question sans explicitement résoudre les systèmes.

Remarquons que les deux systèmes ont la même matrice de coefficients. On peut donc montrer simultanément que $\mathcal{B}$ est une famille génératrice et une famille libre de $\mathbb{R}^3$ en montrant que la matrice des coefficients est inversible. En effet, si la matrice des coefficients est inversible, alors (S) admet une solution $(\lambda_1, \lambda_2, \lambda_3)$ quel que soit $(a_1, a_2, a_3)$ et d'autre part (S') admet la seule solution $(0, 0, 0)$.

Cette matrice est

$$
A = \left( \begin{array}{ccc} 1 & 2 & 3 \\ 2 & 9 & 3 \\ 1 & 0 & 4 \end{array} \right).
$$

Pour montrer qu'elle est inversible, on peut calculer son inverse ou seulement son déterminant qui vaut detA = -1 (le déterminant étant non nul la matrice est inversible).

Conclusion : B est une famille libre et génératrice ; c'est une base de $R^{3}$.

### Exemple 12.

Les vecteurs de $\mathbb{K}^{n}$ :

$$
e_{1} = \left( \begin{array}{c} 1 \\ 0 \\ \vdots \\ 0 \end{array} \right) \quad e_{2} = \left( \begin{array}{c} 0 \\ 1 \\ \vdots \\ 0 \end{array} \right) \quad \ldots \quad e_{n} = \left( \begin{array}{c} 0 \\ \vdots \\ 0 \\ 1 \end{array} \right)
$$

forment une base de $K^{n}$, appelée la base canonique de $K^{n}$.

### Remarque.

L'exemple 11 se généralise de la façon suivante. Pour montrer que n vecteurs de $R^{n}$ forment une base de $R^{n}$, il suffit de montrer la chose suivante : la matrice A constituée des composantes de ces vecteurs (chaque vecteur formant une colonne de A) est inversible.

Application : montrer que les vecteurs

$$
v_{1} = \left( \begin{array}{c} 1 \\ 0 \\ 0 \\ \vdots \\ 0 \end{array} \right) \qquad v_{2} = \left( \begin{array}{c} 1 \\ 2 \\ 0 \\ \vdots \\ 0 \end{array} \right) \qquad \ldots \qquad v_{n} = \left( \begin{array}{c} 1 \\ 2 \\ 3 \\ \vdots \\ n \end{array} \right)
$$

forment aussi une base de $\mathbb{R}^n$.

Voici quelques autres exemples :

Exemple 13.

1. La base canonique de $\mathbb{R}_n[X]$ est $\mathcal{B} = (1, X, X^2, \ldots, X^n)$. Attention, il y a $n + 1$ vecteurs!

2. Voici une autre base de $\mathbb{R}_{n}[X]:(1,1+X,1+X+X^{2},\ldots,1+X+X^{2}+\cdots+X^{n})$.
