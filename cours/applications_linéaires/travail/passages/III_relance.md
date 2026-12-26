# Dossier de la partie III

## Plan

I. Applications linéaires : définition et exemples
II. Opérations et isomorphismes
III. Noyau, image et équations linéaires
  A. Images de sous-espaces vectoriels
    1. Image directe et image réciproque
    2. Noyau et image
  B. Injectivité et surjectivité
    1. Caractérisations
    2. Noyau, image et composition
    3. Noyau et image d'une restriction
  C. Calculs de noyaux et d'images
    1. Méthodes
    2. Dans R^n
    3. Fonctions, polynômes et matrices
    4. Reconnaître un sous-espace vectoriel
  D. Équations linéaires
    1. Ensemble des solutions
    2. Exemples
IV. Applications linéaires et familles de vecteurs
V. Endomorphismes
VI. Projecteurs et symétries
VII. Formes linéaires et hyperplans

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires (R ou C) | $\mathbb{K}$ | IK, K |
| global | espaces vectoriels de départ, d'arrivée, troisième espace | $E, F, G$ | |
| global | applications linéaires | $u, v, w$ | f, g (L2, L5, L8, L10, L14) |
| global | ensemble des applications linéaires | $\mathcal{L}(E,F)$ | |
| global | ensemble des endomorphismes | $\mathcal{L}(E)$ | |
| global | groupe linéaire | $\mathrm{GL}(E)$ | GL cursif (L1, L3) |
| global | identité | $\mathrm{Id}_E$ | id_E (L8, L10) |
| global | vecteurs quelconques | $x, y$ | u, v (L10) |
| global | composantes d'un vecteur de K^n | $(x_1,\dots,x_n)$ | |
| global | composantes d'un vecteur de R^2 ou R^3 | $(x,y,z)$ | |
| global | vecteurs nuls | $0_E, 0_F$ | 0 quand il n'y a pas d'ambiguïté |
| global | scalaires | $\lambda, \mu, \alpha$ | β, a, b |
| global | noyau, image | $\operatorname{Ker} u, \operatorname{Im} u$ | |
| global | sous-espaces vectoriels de E et de F | $E', F'$ | A, B (L2) |
| global | sous-espace engendré | $\operatorname{Vect}(x_1,\dots,x_n)$ | |
| global | base de E | $\mathcal{B}=(e_i)_{i\in I}$ | |
| global | coordonnées dans une base | $(\lambda_i)_{i\in I}$ | |
| global | fonctions réelles | $f, g$ | |
| global | fonctions paires, fonctions impaires | $\mathcal{P},\ \mathcal{I}$ | P, I gothiques (L2) |
| global | fonctions de R dans R | $\mathbb{R}^{\mathbb{R}}$ | F(R, R) cursif (L10) |
| global | applications de E dans F | $F^{E}$ | F(E, F) cursif (L10) |
| global | fonctions de classe C^k | $\mathcal{C}^k(I,\mathbb{R})$ | |
| global | polynômes, polynômes de degré au plus n | $\mathbb{K}[X],\ \mathbb{K}_n[X]$ | |
| global | matrices | $\mathcal{M}_{n,p}(\mathbb{K})$ | M_{n,p} (L10) |
| global | matrices symétriques, antisymétriques | $\mathcal{S}_n(\mathbb{K}),\ \mathcal{A}_n(\mathbb{K})$ | |
| global | transposée | $M^{\mathsf{T}}$ | |
| global | restriction | $u_{\vert E'}$ | |
| global | intervalle d'entiers | $\llbracket 1,n \rrbracket$ | [1, n] |
| III | second membre d'une équation linéaire | $b$ (sauf R278 et R279) | y_0 (L2, L5), a (L5) |
| III | solution particulière | $x_0$ | a (L3) |
| III | ensemble des solutions | $\mathcal{F}_b$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C ; familles et bases finies, sauf dans R150 et R253 (base infinie, hors programme) |
| D2 | toutes | - | dimension, rang, matrice d'une application, noyau et image d'une matrice : autres chapitres, ne pas les utiliser, même dans une preuve ou une remarque. « Espace de dimension 1 » devient « droite vectorielle » |
| D3 | toutes | - | le chapitre Espaces vectoriels vient avant : sous-espaces, Vect, familles libres et génératrices, bases, supplémentaires et sous-espaces affines sont connus. X donne AX et l'inverse d'une matrice sont connus aussi |
| D10 | III | R100 | L2 l311 : le signe × est un « différent de » ; lire : Im de la restriction = u(E'), différent en général de E' ∩ Im u |
| D11 | III | R124, R126, R128 | donner les deux formulations : x_0 + Ker u, et sous-espace affine de direction Ker u |
| D12 | III | R105 | L8 l248 : le système est celui de l'équation (E), et non (E_0) |
| D27 | III | R278, R279 | garder les équations usuelles ax+by = c et ax+by+cz = d : le second membre est c, puis d, et b est un coefficient ; ne parler ni de dimension ni de rang |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L5:l43-110 | K est R ou C ; E et F sont des K-espaces vectoriels, f est une application linéaire de E dans F |

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R276 | Équation linéaire u(x) = b, équation homogène associée | définition | L5:l45 | III.D.1 | à compléter : l'équation homogène associée est u(x) = 0_F ; à placer avant R124 |
| R277 | Résoudre une équation linéaire | méthode | L5:l100-110 | III.D.1 | garder L5 |
| R278 | Droites du plan, équation ax+by = c | exemple | L5:l55-57 | III.D.2 | à compléter : application linéaire (x,y) donne ax+by, une solution particulière, noyau Vect((-b,a)), sans la dimension |
| R279 | Plans et droites de l'espace, une ou deux équations linéaires | exemple | L5:l59 | III.D.2 | à compléter : application linéaire de R^3 dans R puis dans R^2 dont ce sont les ensembles de solutions, sans la dimension |

# Extraits des sources

## L5 p. 3, lignes 37-67
Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de même dimension finie et $f \in \mathcal{L}(E, F)$ une application linéaire. Les assertions suivantes sont équivalentes :

$f$ est bijective $\iff f$ est injective $\iff f$ est surjective

<!-- p. 4 -->
### Équations linéaires

Définition : On appelle équation linéaire, une équation de la forme $f(x) = y_0$, où $f: E \to F$ est une application linéaire entre deux $\mathbb{K}$ -espaces vectoriels, $y_0$ est un vecteur de $F$ et $x \in E$ est l'inconnue de l'équation.

Si p et n sont deux entiers naturels, on appelle système d'équations linéaires de n équations à p inconnues $x_{1}, \cdots, x_{p}$, toute équation de la forme :

$$
\left\{ \begin{array}{r c l} a_{1, 1} \cdot x_{1} + a_{1, 2} \cdot x_{2} + \dots + a_{1, p} \cdot x_{p} & = & y_{1} \\ a_{2, 1} \cdot x_{1} + a_{1, 2} \cdot x_{2} + \dots + a_{1, p} \cdot x_{p} & = & y_{2} \\ \vdots & \vdots & \vdots \\ a_{n, 1} \cdot x_{1} + a_{n, 2} \cdot x_{2} + \dots + a_{n, p} \cdot x_{p} & = & y_{n} \end{array} \right.
$$

avec les coefficients $a_{i,j} \in \mathbb{K}$ et $y_j$ connus.

### Exemples :

- Les droites du plan sont caractérisées par la donnée d'un système d'une équation à deux inconnues de la forme $a \cdot x + b \cdot y = c$, où le vecteur $(a, b)$ est non nul.

- Les plans de l'espace sont caractérisé par un système d'une seule équation à trois inconnues de la forme $a \cdot x + b \cdot y + c \cdot z = d$ où le vecteur $(a, b, c)$ est non nul. Les droites de l'espace $\mathbb{R}^3$ sont caractérisées par un système de deux équations linéaires à trois inconnues, de la forme $\left\{ \begin{array}{c} a \cdot x + b \cdot y + c \cdot z = d \\ a' \cdot x + b' \cdot y + c' \cdot z = d' \end{array} \right.$, avec les vecteurs $(a, b, c)$ et $(a', b', c')$ non colinéaires.

- Toute équation différentielle linéaire d'ordre 1 de la forme $a(x) \cdot y' + b(x) \cdot y = f(x)$ définie sur un intervalle $I$ où la fonction continue $a(\cdot)$ ne s'annule pas (les deux autres fonctions $b(\cdot)$ et $f(\cdot)$ étant également continues) peut être interprétée comme une équation linéaire dont les solutions de l'équation homogène associée forment un espace vectoriel de dimension 1.

- De même, toute équation différentielle d'ordre 2 de la forme $a \cdot y'' + b \cdot y' + c \cdot y = f(x)$, avec $a \neq 0$ correspond à une équation linéaire. L'ensemble des solutions de l'équation homogène associée forment un espace de dimension 2.

<!-- p. 11 -->
### Isomorphismes d'espaces vectoriels de dimension finie

## L5 p. 11, lignes 92-111
- De plus, pour tout $P \in \mathbb{R}_n[X]$, $\Phi(P) \in \mathbb{R}_n[X]$. Plus précisément, on vérifie aisément que pour tout polynôme $P \in \mathbb{R}_n[X]$, $\Phi(P)$ a le même degré que $P$.

$\boxed{1}$ Déterminons le noyau de $\Phi$. Soit $P \in E$, tel que $\Phi(P) = 0_{\mathbb{R}_n[X]}$. Comme $P$ et $\Phi(P)$ ont même degré, une solution de cette équation a pour degré $-\infty$ (le degré du polynôme nul). Ainsi, $P$ est nécessairement le polynôme nul. Par conséquent $\text{Ker } \Phi = \{0_{\mathbb{R}_n[X]}\}$. $\Phi$ est donc injectif.

② On peut conclure à l'aide du théorème 18.17 que $\Phi: E \to E$ est un automorphisme de $E$.

### Équations linéaires

### Méthode 18.10.— Comment résoudre une équation linéaire

Étant donné une équation de la forme $f(x)=a$, avec $f:E\to F$ une application linéaire et $a\in F$, le principe de résolution est toujours le même :

① Trouver une solution particulière $x_{0}$ à l'équation ; lorsque ceci est impossible, l'équation n'admet aucune solution.

[2] Résoudre alors l'équation $f(x) = a \iff f(x) = f(x_0) \iff f(x - x_0) = 0 \iff x - x_0 \in \operatorname{Ker} f$ en détaillant le noyau $\operatorname{Ker} f$.

3 Les solutions sont la somme d'une solution particulière $x_0$ avec les solutions à l'équation $f(u) = 0$.

Mise en œuvre : exercice 18.14
