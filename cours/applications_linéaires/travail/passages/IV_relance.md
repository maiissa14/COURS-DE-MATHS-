# Dossier de la partie IV

## Plan

I. Applications linéaires : définition et exemples
II. Opérations et isomorphismes
III. Noyau, image et équations linéaires
IV. Applications linéaires et familles de vecteurs
  A. Image d'une famille de vecteurs
    1. Image d'un sous-espace engendré
    2. Injectivité, surjectivité et familles
    3. Exemples
  B. Application linéaire définie par l'image d'une base
    1. Théorème
    2. Méthode et exemples
  C. Application linéaire définie par des restrictions
    1. Deux sous-espaces supplémentaires
    2. Plusieurs sous-espaces en somme directe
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
| IV | images imposées des vecteurs de la base | $(f_i)_{i\in I}$ | y_i (L2, L5), v_i (L14) |
| IV | sous-espaces supplémentaires de E où u est donnée | $E_1, E_2$ | |
| IV | polynômes de Lagrange | $L_1,\dots,L_n$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C ; familles et bases finies, sauf dans R150 et R253 (base infinie, hors programme) |
| D2 | toutes | - | dimension, rang, matrice d'une application, noyau et image d'une matrice : autres chapitres, ne pas les utiliser, même dans une preuve ou une remarque. « Espace de dimension 1 » devient « droite vectorielle » |
| D3 | toutes | - | le chapitre Espaces vectoriels vient avant : sous-espaces, Vect, familles libres et génératrices, bases, supplémentaires et sous-espaces affines sont connus. X donne AX et l'inverse d'une matrice sont connus aussi |
| D13 | IV | R154 | rappeler ce que veut dire E = E_1 ⊕ … ⊕ E_p : tout vecteur s'écrit de façon unique x_1+…+x_p |
| D14 | IV | R154 | L2 l406 : le calcul de u(λx+y) est recopié trois fois et la dernière ligne est fausse ; garder les deux premières égalités puis conclure λu(x)+u(y) |
| D15 | IV | R143 | les formes coordonnées sont définies au VII.A.2 : dire dans la preuve que e_j^*(x) est la coordonnée de x selon e_j et que x ↦ e_j^*(x) est linéaire |
| D16 | IV | R148 | ne pas dire « de dimension 2 » : E possède une base (e_1, e_2) |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L14:l36-105 | K est R ou C ; E possède une base finie (e_1,…,e_n), F est un K-espace vectoriel quelconque |

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R280 | Application de R^n dans R[X] avec u(e_i) = (X+1)^i | exemple | L14:l55-63 | IV.B.2 | garder L14 |

# Extraits des sources

## L14 p. 6, lignes 47-71
<!-- p. 7 -->
$$
f (e_{i}) = v_{i}.
$$

Le théorème ne fait aucune hypothèse sur la dimension de l'espace vectoriel d'arrivée $F$.

### Exemple 6.

Il existe une unique application linéaire $f : R^{n} \to R[X]$ telle que $f(e_{i}) = (X + 1)^{i}$ pour $i = 1, \ldots, n$ (où $(e_{1}, \ldots, e_{n})$ est la base canonique de $R^{n}$ ).

Pour un vecteur $x = (x_{1},\ldots ,x_{n})$, on a

$$
f (x_{1}, \ldots , x_{n}) = f (x_{1} e_{1} + \dots + x_{n} e_{n}) = x_{1} f (e_{1}) + \dots + x_{n} f (e_{n}) = \sum_{i = 1}^{n} x_{i} (X + 1)^{i}.
$$

Démonstration.

- Unicité. Supposons qu'il existe une application linéaire $f: E \to F$ telle que $f(e_i) = v_i$, pour tout $i = 1, \ldots, n$. Pour $x \in E$, il existe des scalaires $x_1, x_2, \ldots, x_n$ uniques tels que $x = \sum_{i=1}^{n} x_i e_i$. Comme $f$ est linéaire, on a

$$
f (x) = f \left(\sum_{i = 1}^{n} x_{i} e_{i}\right) = \sum_{i = 1}^{n} x_{i} f (e_{i}) = \sum_{i = 1}^{n} x_{i} v_{i}.\tag{*}
$$
