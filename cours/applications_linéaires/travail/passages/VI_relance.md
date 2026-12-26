# Dossier de la partie VI

## Plan

I. Applications linéaires : définition et exemples
II. Opérations et isomorphismes
III. Noyau, image et équations linéaires
IV. Applications linéaires et familles de vecteurs
V. Endomorphismes
VI. Projecteurs et symétries
  A. Projecteurs
    1. Définition
    2. Propriétés
    3. Caractérisation
    4. Exemples
  B. Symétries
    1. Définition
    2. Propriétés
    3. Caractérisation
    4. Exemples
  C. Polynômes d'un endomorphisme
    1. Définition et règles de calcul
    2. Décomposition des noyaux
VII. Formes linéaires et hyperplans

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires (R ou C) | $\mathbb{K}$ | IK, K |
| global | espaces vectoriels de départ, d'arrivée, troisième espace | $E, F, G$ | |
| global | applications linéaires | $u, v, w$ | f, g (L2, L8, L10) |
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
| VI | sous-espaces supplémentaires d'un projecteur ou d'une symétrie | $F_1, F_2$ | F, G (L2, L8, L10) |
| VI | décomposition d'un vecteur | $x = x_1 + x_2$ | f + g (L2), x_F + x_G (L8), v + w (L10) |
| VI | projecteur, projecteur associé | $p, q$ | p' (L2) |
| VI | symétrie | $s$ | |
| VI | polynôme évalué en un endomorphisme | $P(u)$ | P(f) (L2) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C ; familles et bases finies, sauf dans R150 et R253 (base infinie, hors programme) |
| D2 | toutes | - | dimension, rang, matrice d'une application, noyau et image d'une matrice : autres chapitres, ne pas les utiliser, même dans une preuve ou une remarque. « Espace de dimension 1 » devient « droite vectorielle » |
| D3 | toutes | - | le chapitre Espaces vectoriels vient avant : sous-espaces, Vect, familles libres et génératrices, bases, supplémentaires et sous-espaces affines sont connus. X donne AX et l'inverse d'une matrice sont connus aussi |
| D18 | VI | R187, R214, R191, R218 | F_1 et F_2 partout, et x = x_1+x_2, aussi dans les figures |
| D19 | VI | R208 | L2 l480 : lire « projection sur F », et non « par rapport à F » |
| D20 | VI | R213 | L8 l338-345 : la phrase est coupée par le changement de page ; lire l338, puis l343, puis l341. Si Q est constant, l'image est {0} |
| D21 | VI | R234, R238 | la section VI.C est hors programme : ne rien en utiliser ailleurs |
| D22 | VI | R238 | L2 l629 : lire (U_1P_1)(u)(x) dans Ker P_2(u) ; il manque (x) |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| appli-1-p11-2.jpg | droites F1 et F2, parallélogramme, x = x_1+x_2, x_1 = p(x) sur F1 | R190 |
| appli-1-p13-2.jpg | droites F1 et F2, x, x_1 = p(x), x_2, -x_2 et s(x) = x_1-x_2 | R217 |
| appli-p9-5.jpg | même dessin que appli-1-p11-2.jpg, à ne tracer qu'une fois | R190 |
| appli-p11-4.jpg | même dessin que appli-1-p13-2.jpg, à ne tracer qu'une fois | R217 |
| ev-dim-finie-appli-3-p37-2.jpg | droites F et G, u = v+w, v = p(u) ; même dessin que appli-1-p11-2.jpg | R190 |
| ev-dim-finie-appli-3-p41-1.jpg | même dessin que ev-dim-finie-appli-3-p37-2.jpg, à ne tracer qu'une fois | R190 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l24-1312 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L3:l27-1392 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L10:l555-1113 | K est un corps quelconque dans la source ; ici K est R ou C |
| L10:l854-1003 | E et F sont des K-espaces vectoriels, f est une application linéaire de E dans F |

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R190 | Projection dans le plan | figure | L1:l551,L3:l474,L10:l730,L10:l956 | VI.A.1 | garder L1 |
| R217 | Symétrie dans le plan | figure | L1:l677,L3:l587 | VI.B.1 | garder L1 |

# Extraits des sources

## L1 p. 11, lignes 543-559
est appelée projection (ou projecteur) sur $F_{1}$ parallèlement à $F_{2}$.

Remarque Une telle application est bien définie car tout vecteur x s'écrit de manière unique :

$$
x = x_{1} + x_{2} \quad \mathrm{avec} \quad (x_{1}, x_{2}) \in F_{1} \times F_{2}.
$$

![Figure](figures/appli-1-p11-2.jpg)

Ex. 21. Dans IR $^{3}$, les sous-espaces vectoriels :

$$
F_{1} = \operatorname{Vect} ((1, 0, 0)) \quad \text { et } \quad F_{2} = \operatorname{Vect} ((0, 1, 0), (0, 0, 1))
$$

## L1 p. 13, lignes 669-685
- Si $p$ est la projection sur $F_{1}$ parallèlement à $F_{2}$ alors on a, pour $x \in E$ :

$$
x_{1} - x_{2} = 2 x_{1} - \left(x_{1} + x_{2}\right) = 2 p (x) - x.
$$

Ainsi, une application $s: E \to E$ est la symétrie par rapport à $F_{1}$ parallèlement à $F_{2}$ si, et seulement si, $s = 2p - \mathrm{Id}_{E}$, ce qui s'écrit aussi $p = \frac{1}{2}(s + \mathrm{Id}_{E})$.

![Figure](figures/appli-1-p13-2.jpg)

Reprenons les exemples de sous-espaces vectoriels supplémentaires de la page 791 pour donner quelques exemples de symétries.

Ex. 25. Dans $\mathbb{R}^3$, la symétrie par rapport au sous-espace vectoriel $F_1 = \operatorname{Vect}\left((1,0,0)\right)$ parallèlement à $F_2 = \operatorname{Vect}\left((0,1,0),(0,0,1)\right)$ est l'application $\mathbb{R}^3 \longrightarrow \mathbb{R}^3$

$$

## L3 p. 9, lignes 466-482
$$
\begin{array}{ccc} E = F_{1} \oplus F_{2} & \longrightarrow & E \\ x = x_{1} + x_{2} & \longmapsto & x_{1} \end{array}
$$

est appelée projection (ou projecteur) sur $F_{1}$ parallèlement à $F_{2}$.

Remarque Une telle application est bien définie car tout vecteur x s'écrit de manière unique $x = x_{1} + x_{2}$ avec $(x_{1}, x_{2}) \in F_{1} \times F_{2}$.

![Figure](figures/appli-p9-5.jpg)

<!-- p. 10 -->

Ex. 19. Dans IR $^{3}$, les sous-espaces vectoriels :

$$
F_{1} = \operatorname{Vect} ((1, 0, 0)) \quad \text { et } \quad F_{2} = \operatorname{Vect} ((0, 1, 0), (0, 0, 1))

## L3 p. 11, lignes 579-595
- Si $p$ est la projection sur $F_{1}$ parallèlement à $F_{2}$ alors on a, pour $x \in E$ :

$$
x_{1} - x_{2} = 2 x_{1} - (x_{1} + x_{2}) = 2 p (x) - x.
$$

Ainsi, une application $s: E \to E$ est la symétrie par rapport $F_{1}$ parallèlement à $F_{2}$ si, et seulement si, $s = 2p - \mathrm{Id}_{E}$, c'est-à-dire si, et seulement si, l'application $\frac{1}{2}(s + \mathrm{Id}_{E})$ est la projection sur $F_{1}$ parallèlement à $F_{2}$.

![Figure](figures/appli-p11-4.jpg)

$\mathbb{R}^{3}$

$F_{2} = \operatorname {Vect}\left((0,1,0),(0,0,1)\right)$

$F_{1} = \operatorname {Vect}\left((1,0,0)\right)$

## L10 p. 37, lignes 722-738
$$
f_{\lambda} (\alpha u + \beta v) = \lambda (\alpha u + \beta v) = \alpha (\lambda u) + \beta (\lambda v) = \alpha f_{\lambda} (u) + \beta f_{\lambda} (v).
$$

Projection.

Soient $E$ un $\mathbb{K}$ -espace vectoriel et $F$ et $G$ deux sous-espaces vectoriels supplémentaires dans $E$, c'est-à-dire $E = F \oplus G$. Tout vecteur $u$ de $E$ s'écrit de façon unique $u = v + w$ avec $v \in F$ et $w \in G$. La projection sur $F$ parallèlement à $G$ est l'application $p: E \to E$ définie par $p(u) = v$.

![Figure](figures/ev-dim-finie-appli-3-p37-2.jpg)

- Une projection est une application linéaire.

En effet, soient $u, u' \in E$, $\lambda, \mu \in \mathbb{K}$. On décompose $u$ et $u'$ en utilisant que $E = F \oplus G : u = v + w$, $u' = v' + w'$ avec $v, v' \in F$, $w, w' \in G$. Commençons par écrire

$$
\lambda u + \mu u^{\prime} = \lambda (v + w) + \mu (v^{\prime} + w^{\prime}) = (\lambda v + \mu v^{\prime}) + (\lambda w + \mu w^{\prime}).
$$

## L10 p. 41, lignes 948-964
### Exemple 29.

Un plan $\mathcal{P}$ passant par l'origine, d'équation $(ax + by + cz = 0)$, est un sous-espace vectoriel de $\mathbb{R}^3$. En effet, soit $f: \mathbb{R}^3 \to \mathbb{R}$ l'application définie par $f(x, y, z) = ax + by + cz$. Il est facile de vérifier que $f$ est linéaire, de sorte que $\operatorname{Ker} f = \left\{(x, y, z) \in \mathbb{R}^3 \mid ax + by + cz = 0\right\} = \mathcal{P}$ est un sous-espace vectoriel.

### Exemple 30.

Soient $E$ un $\mathbb{K}$ -espace vectoriel, $F$ et $G$ deux sous-espaces vectoriels de $E$, supplémentaires: $E = F \oplus G$. Soit $p$ la projection sur $F$ parallèlement à $G$. Déterminons le noyau et l'image de $p$.

![Figure](figures/ev-dim-finie-appli-3-p41-1.jpg)

Un vecteur $u$ de $E$ s'écrit d'une manière unique $u = v + w$ avec $v \in F$ et $w \in G$ et par définition $p(u) = v$.

- $\operatorname{Ker}(p) = G$ : le noyau de $p$ est l'ensemble des vecteurs $u$ de $E$ tels que $\nu = 0$, c'est donc $G$.

- $\operatorname{Im}(p) = F$. Il est immédiat que $\operatorname{Im}(p) \subset F$. Réciproquement, si $u \in F$ alors $p(u) = u$, donc $F \subset \operatorname{Im}(p)$. Conclusion :

$$
