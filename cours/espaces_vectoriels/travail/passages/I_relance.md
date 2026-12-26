# Dossier de la partie I

## Plan

I. Structure d'espace vectoriel
  A. L'espace vectoriel R^n
    1. Opérations sur les vecteurs de R^n
    2. Règles de calcul dans R^n
  B. Définition d'un espace vectoriel
    1. Définition et axiomes
    2. Premières conséquences
    3. Règles de calcul
  C. Espaces vectoriels de référence
    1. Espace vectoriel K^n
    2. Produit d'espaces vectoriels
    3. Espaces d'applications et de suites
    4. Matrices et polynômes
  D. Combinaisons linéaires
    1. Combinaison linéaire d'une famille finie
    2. Exemples
II. Sous-espaces vectoriels
III. Familles finies de vecteurs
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

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C partout (L10 prend un corps quelconque) |
| D2 | toutes | - | applications linéaires, dimension, rang, hyperplans : autres chapitres, ne pas les utiliser dans une preuve. « Espace de dimension n » (L10 p.1) : dire seulement R^n |
| D3 | I | R6, R10, R17 | écrire les huit axiomes en toutes lettres, sans le mot groupe ; groupe et morphisme n'apparaissent que dans R10 et R17 |
| D4 | I | R6 | L9 compte dix propriétés car il ajoute la stabilité par les deux lois ; elle est déjà dans la définition des lois : garder huit axiomes |
| D5 | I | R1, R4 | le I.A est une introduction : les huit règles de R^n deviennent les axiomes du I.B ; la preuve pour K^n est au R24 |
| D18 | I, II | R21, R66 | préciser toujours le corps (R ou C) pour l'espace C |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-appli-3-p2-1.jpg | u, v, u+v (parallélogramme), λu avec λ = 2 et -u dans R^2 | R2 |
| ev-dim-finie-appli-3-p16-1.jpg | même dessin que p2-1 : u, v, u+v, λu et -u, à ne tracer qu'une fois | R23, R2 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L10:l18-166 | les scalaires sont réels, les vecteurs sont des colonnes de R^n |
| L10:l186-1200 | K est un corps quelconque dans la source ; ici K est R ou C |

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R2 | Somme, produit par un scalaire, vecteur nul et opposé dans R^n | définition | L10:l35-45,L10:l47-49 | I.A.1 | garder L10 |
| R23 | Espace vectoriel R^2 | exemple | L10:l231-251,L10:l253 | I.C.1 | garder L10 |

# Extraits des sources

## L10 p. 1, lignes 27-57
Le symbole $\begin{pmatrix} x_{1} \\ x_{2} \\ x_{3} \end{pmatrix}$ a deux interprétations géométriques : soit comme un point de l'espace (figure de gauche), soit comme un vecteur (figure de droite) :

![Figure](figures/ev-dim-finie-appli-3-p1-1.jpg)

On généralise ces notions en considérant des espaces de dimension n pour tout entier positif $n = 1, 2, 3, 4, \ldots$. Les éléments de l'espace de dimension n sont les n-uples $\begin{pmatrix} x_{1} \\ x_{2} \\ \vdots \\ x_{n} \end{pmatrix}$ de nombres réels. L'espace de dimension n est noté $R^{n}$. Comme en dimensions 2 et 3, le n-uple $\begin{pmatrix} x_{1} \\ x_{2} \\ \vdots \\ x_{n} \end{pmatrix}$ dénote aussi bien un point qu'un vecteur de l'espace de dimension n.

<!-- p. 2 -->
Soient $u = \begin{pmatrix} u_1 \\ u_2 \\ \vdots \\ u_n \end{pmatrix}$ et $v = \begin{pmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{pmatrix}$ deux vecteurs de $\mathbb{R}^n$.

Définition 1.

- Somme de deux vecteurs. Leur somme est par définition le vecteur $u + v = \begin{pmatrix} u_1 + v_1 \\ \vdots \\ u_n + v_n \end{pmatrix}$.

- Produit d'un vecteur par un scalaire. Soit $\lambda \in \mathbb{R}$ (appelé un scalaire): $\lambda \cdot u = \begin{pmatrix} \lambda u_1 \\ \vdots \\ \lambda u_n \end{pmatrix}$

- Le vecteur nul de $\mathbb{R}^n$ est le vecteur $0 = \begin{pmatrix} 0 \\ \vdots \\ 0 \end{pmatrix}$.

- L'opposé du vecteur $u = \begin{pmatrix} u_1 \\ \vdots \\ u_n \end{pmatrix}$ est le vecteur $-u = \begin{pmatrix} -u_1 \\ \vdots \\ -u_n \end{pmatrix}$.

Voici des vecteurs dans $\mathbb{R}^{2}$ (ici $\lambda=2$ ):

![Figure](figures/ev-dim-finie-appli-3-p2-1.jpg)

Dans un premier temps, vous pouvez noter $\vec{u},\vec{v},\vec{0}$ au lieu de u, v, 0. Mais il faudra s'habituer rapidement à la notation sans flèche. De même, si $\lambda$ est un scalaire et u un vecteur, on notera souvent $\lambda u$ au lieu de $\lambda\cdot u$.

Théorème 1.
Soient $u = \begin{pmatrix} u_{1} \\ \vdots \\ u_{n} \end{pmatrix}$, $v = \begin{pmatrix} v_{1} \\ \vdots \\ v_{n} \end{pmatrix}$ et $w = \begin{pmatrix} w_{1} \\ \vdots \\ w_{n} \end{pmatrix}$ des vecteurs de $R^{n}$ et $\lambda, \mu \in R$. Alors :

1. $u + v = v + u$

## L10 p. 16, lignes 223-261
7. $\lambda \cdot (u + v) = \lambda \cdot u + \lambda \cdot v$ (pour tous $\lambda \in \mathbb{K}$, $u, v \in E$ )

8. $(\lambda + \mu) \cdot u = \lambda \cdot u + \mu \cdot u$ (pour tous $\lambda, \mu \in K, u \in E$ )

Nous reviendrons en détail sur chacune de ces propriétés juste après des exemples.

### 1.2. Premiers exemples

Exemple 1 (Le R-espace vectoriel $\mathbb{R}^2$ ).

Posons $\mathbb{K} = \mathbb{R}$ et $E = \mathbb{R}^2$. Un élément $u \in E$ est donc un couple $(x, y)$ avec $x$ élément de $\mathbb{R}$ et $y$ élément de $\mathbb{R}$. Ceci s'écrit

$$
\mathbb {R}^{2} = \left\{(x, y) \mid x \in \mathbb {R}, y \in \mathbb {R} \right\}.
$$

- Définition de la loi interne. Si $(x, y)$ et $(x', y')$ sont deux éléments de $\mathbb{R}^2$, alors :

$$
(x, y) + (x^{\prime}, y^{\prime}) = (x + x^{\prime}, y + y^{\prime}).
$$

- Définition de la loi externe. Si $\lambda$ est un réel et $(x, y)$ est un élément de $\mathbb{R}^2$, alors :

$$
\lambda \cdot (x, y) = (\lambda x, \lambda y).
$$

L'élément neutre de la loi interne est le vecteur nul $(0,0)$. Le symétrique de $(x,y)$ est $(-x,-y)$, que l'on note aussi $-(x,y)$.

![Figure](figures/ev-dim-finie-appli-3-p16-1.jpg)

L'exemple suivant généralise le précédent. C'est aussi le bon moment pour lire ou relire le chapitre « L'espace vectoriel $R^{n}$ ».

<!-- p. 17 -->
Exemple 2 (Le R-espace vectoriel $\mathbb{R}^n$ ).

Soit n un entier supérieur ou égal à 1. Posons K = R et $E = R^{n}$. Un élément $u \in E$ est donc un n-uplet $(x_{1}, x_{2}, \ldots, x_{n})$ avec $x_{1}, x_{2}, \ldots, x_{n}$ des éléments de R.
