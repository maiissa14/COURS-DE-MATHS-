# Dossier de la partie VII

## Plan

I. Applications linéaires : définition et exemples
II. Opérations et isomorphismes
III. Noyau, image et équations linéaires
IV. Applications linéaires et familles de vecteurs
V. Endomorphismes
VI. Projecteurs et symétries
VII. Formes linéaires et hyperplans
  A. Formes linéaires
    1. Définition et exemples
    2. Formes coordonnées
    3. Dual et base duale
  B. Hyperplans
    1. Définition et exemples
    2. Droite supplémentaire
    3. Équations d'un hyperplan
    4. Hyperplans affines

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
| VII | formes linéaires | $\varphi, \psi$ | |
| VII | forme linéaire coordonnée | $e_i^*$ | e_i étoile (L2) |
| VII | dual | $E^*$ | E étoile (L2) |
| VII | hyperplan | $H$ | |
| VII | droite supplémentaire | $D=\operatorname{Vect}(a)$ | Vect(v) (L2), Vect(x_0) (L3) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C ; familles et bases finies, sauf dans R150 et R253 (base infinie, hors programme) |
| D2 | toutes | - | dimension, rang, matrice d'une application, noyau et image d'une matrice : autres chapitres, ne pas les utiliser, même dans une preuve ou une remarque. « Espace de dimension 1 » devient « droite vectorielle » |
| D3 | toutes | - | le chapitre Espaces vectoriels vient avant : sous-espaces, Vect, familles libres et génératrices, bases, supplémentaires et sous-espaces affines sont connus. X donne AX et l'inverse d'une matrice sont connus aussi |
| D23 | VII | R256, R263 | définition : noyau d'une forme linéaire non nulle (L2, L3) ; le programme PT prend « sous-espace qui a une droite pour supplémentaire » : le dire après R263 |
| D24 | VII | R242 | L2 l666 mélange R^n et K^n : écrire K^n partout |
| D25 | VII | R254, R255 | la base duale se prouve avec une base finie, sans parler de dimension |
| D26 | VII | R261, R262 | dire seulement hyperplan, sans la dimension |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| appli-5-p21-1.jpg | plan H = Ker φ et droite Vect(v), E = H ⊕ Vect(v) | R264 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L3:l27-1392 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L2:l1-459 | K est un corps quelconque dans la source ; ici K est R ou C |
| L2:l651-824 | E est un K-espace vectoriel, K est R ou C |

## Énoncés des autres parties (pour les renvois)

R5 Images de 0_E et de -x
R8 Image d'une combinaison linéaire finie
R9 Restriction d'une application linéaire à un sous-espace vect
R10 Caractérisation avec un seul scalaire
R12 Caractérisation avec deux scalaires
R22 Forme générale des applications linéaires de R^p dans R^n
R64 L(E,F) est un espace vectoriel
R65 Combinaison linéaire d'applications linéaires
R66 Composée de deux applications linéaires
R67 Bilinéarité de la composition
R73 Réciproque d'un isomorphisme
R74 Composée de deux isomorphismes
R76 Être isomorphe est une relation d'équivalence
R86 Image directe d'un sous-espace vectoriel
R87 Image réciproque d'un sous-espace vectoriel
R90 Le noyau et l'image sont des sous-espaces vectoriels
R93 Surjective si et seulement si Im u = F
R94 Injective si et seulement si Ker u = {0_E}
R97 Inclusions entre noyaux et entre images d'une composée
R98 v∘u est nulle si et seulement si Im u est inclus dans Ker v
R99 Noyau d'une restriction
R124 Ensemble des solutions de u(x) = b
R132 Image d'un sous-espace engendré par une famille finie
R134 Image d'une famille génératrice ; Im u avec une base
R135 Surjectivité et familles génératrices
R136 Image d'une famille libre par une application injective
R137 Injectivité, surjectivité, bijectivité avec l'image d'une ba
R138 Application (x_1,…,x_n) donne x_1e_1+…+x_ne_n, famille libre
R142 Existence et unicité de u avec u(e_i) = f_i sur une base
R145 u est nulle si et seulement si elle s'annule sur une base
R151 Application linéaire définie sur deux sous-espaces supplémen
R154 Application linéaire définie sur une somme directe de p sous
R155 Combinaisons linéaires et composées d'endomorphismes
R156 L'identité est élément neutre pour la composition
R164 Anneau et algèbre des endomorphismes
R166 Règles de calcul sur les itérés
R167 Formule du binôme pour deux endomorphismes qui commutent
R168 Factorisation de u^n - v^n pour deux endomorphismes qui comm
R174 Réciproque d'un automorphisme
R175 Composée de deux automorphismes
R177 Puissances d'un automorphisme
R184 Une homothétie commute avec tout endomorphisme
R185 Réciproque d'une homothétie de rapport non nul
R186 Si u(x) est colinéaire à x pour tout x, alors u est une homo
R194 Un projecteur est linéaire ; son image, son noyau et ses vec
R196 Un projecteur vérifie p∘p = p
R197 Projecteurs associés p et Id_E - p
R198 p + q = Id_E et p∘q = q∘p = 0 pour deux projecteurs associés
R201 Caractérisation des projecteurs par p linéaire et p∘p = p
R216 Relation s = 2p - Id_E
R220 Une symétrie est linéaire ; vecteurs invariants et vecteurs
R222 Une symétrie est un automorphisme et s^{-1} = s
R223 Caractérisation des symétries par s linéaire et s∘s = Id_E
R235 Règles de calcul sur P(u)
R238 Lemme de décomposition des noyaux

## Erreurs des sources déjà repérées

ERREUR | R256 | - | L2 p.21 | la forme linéaire nulle est x ↦ 0_E | la forme linéaire nulle est x ↦ 0 (le scalaire) | une forme linéaire est à valeurs dans K
ERREUR | R272 | - | L2 p.22 | en géométrie plane, le plan x+y+2z = 0 | dans l'espace, le plan x+y+2z = 0 | trois coordonnées

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R241 | Forme linéaire | définition | L2:l20,L3:l858-862 | VII.A.1 | garder L3 |
| R242 | Formes linéaires de K^2 et de K^n | exemple | L2:l666,L3:l866 | VII.A.1 | mixte |
| R243 | Intégrale sur un segment, forme linéaire | exemple | L2:l65,L3:l868-872 | VII.A.1 | mixte |
| R244 | Évaluation P(α), forme linéaire sur K[X] | exemple | L2:l49-51,L3:l874 | VII.A.1 | mixte |
| R245 | Limite des suites réelles convergentes, forme linéaire | exemple | L2:l67 | VII.A.1 | garder L2 |
| R246 | Formes linéaires de K_n[X] | exemple | L2:l668-670 | VII.A.1 | garder L2 |
| R247 | Une forme linéaire est nulle ou surjective | propriété + preuve | L3:l880 | VII.A.1 | garder L3 |
| R248 | Forme linéaire coordonnée e_i^* | définition | L2:l89,L3:l882-888,L3:l890 | VII.A.2 | mixte |
| R249 | Linéarité des formes coordonnées par le calcul | preuve | L2:l91 | VII.A.2 | garder L2 |
| R250 | e_i^* donne la coordonnée d'indice i ; x est la somme des e_i^*(x)e_i | proposition + preuve | L2:l89,L3:l892-894,L3:l897-903 | VII.A.2 | garder L3 |
| R251 | Formes coordonnées de la base canonique de R^n | exemple | L2:l93-95 | VII.A.2 | garder L2 |
| R252 | Formes coordonnées de la base canonique de R_n[X] | exemple | L2:l97 | VII.A.2 | garder L2 |
| R253 | Formes coordonnées de K[X] dans la base infinie (X^k) | exemple | L3:l905 | VII.A.2 | HP PT/PTSI |
| R254 | Dual E^* d'un espace vectoriel | définition | L2:l651-655,L3:l878 | VII.A.3 | mixte |
| R255 | Base duale d'une base finie | théorème + preuve | L2:l657-659,L2:l662-664 | VII.A.3 | garder L2 |
| R256 | Hyperplan, noyau d'une forme linéaire non nulle | définition | L2:l672-674,L3:l909-913 | VII.B.1 | mixte |
| R257 | Plans x+y+z = 0 et 2x+y-z = 0 de R^3 | exemple | L2:l680-682,L3:l915 | VII.B.1 | mixte |
| R258 | Polynômes dont α est racine | exemple | L3:l919 | VII.B.1 | garder L3 |
| R259 | Hyperplan P'(1)+P(0) = 0 de R_3[X] | exemple | L2:l684-696 | VII.B.1 | garder L2 |
| R260 | Hyperplan f'(0) = f(0) des fonctions de classe C^∞ | exemple | L2:l698 | VII.B.1 | garder L2 |
| R261 | Hyperplan 2x+y = z+t de R^4 | exemple | L2:l723-725 | VII.B.1 | garder L2 |
| R262 | Hyperplan P(0) = P(1) de R_4[X] | exemple | L2:l727 | VII.B.1 | garder L2 |
| R263 | Un sous-espace est un hyperplan si et seulement s'il a une droite supplémentaire | théorème + preuve | L2:l700-704,L2:l710-712,L2:l716-718,L3:l923-929,L3:l1329-1369 | VII.B.2 | garder L3 |
| R264 | Hyperplan H = Ker φ et droite supplémentaire Vect(v) | figure | L2:l714 | VII.B.2 | garder L2 |
| R265 | Toute droite non incluse dans H est un supplémentaire de H | proposition + preuve | L3:l933-937,L3:l939 | VII.B.2 | à compléter : écrire l'argument, D = Vect(a) avec a hors de H |
| R266 | R est un hyperplan du R-espace vectoriel C et ses supplémentaires | exemple | L3:l931,L3:l944 | VII.B.2 | garder L3 |
| R267 | Droite supplémentaire du plan x+y+z = 0 | exemple | L3:l942 | VII.B.2 | garder L3 |
| R268 | Supplémentaires de l'hyperplan P(α) = 0 | exemple | L3:l946 | VII.B.2 | garder L3 |
| R269 | K_n[X] est un hyperplan de K_{n+1}[X], K^n×{0} est un hyperplan de K^{n+1} | exemple | L2:l721 | VII.B.2 | à compléter : donner une droite supplémentaire ou la forme linéaire, sans la dimension |
| R270 | Deux formes linéaires non nulles de même noyau sont proportionnelles | théorème + preuve | L2:l729,L3:l950-958,L3:l1371-1384 | VII.B.3 | garder L3 |
| R271 | Même noyau, avec la forme φ(v)ψ - ψ(v)φ | preuve | L2:l733-735 | VII.B.3 | autre preuve de R270 |
| R272 | Un hyperplan a une seule équation à un facteur non nul près | remarque | L2:l731,L3:l960 | VII.B.3 | mixte |
| R273 | Avec une base finie, un hyperplan est décrit par une équation linéaire non nulle | propriété | L2:l676-677 | VII.B.3 | à compléter : a_i = φ(e_i), équation a_1x_1+…+a_nx_n = 0 |
| R274 | Hyperplan affine | définition | L3:l962-968 | VII.B.4 | garder L3 |
| R275 | Hyperplan affine x+y+z = 1 de R^3 | exemple | L3:l970-978 | VII.B.4 | garder L3 |

# Extraits des sources

## L2 p. 1, lignes 12-28
$$
\forall x, y \in E, \quad \forall \lambda , \mu \in \mathbb {K}, \quad f (\lambda x + \mu y) = \lambda f (x) + \mu f (y).
$$

L'ensemble des applications linéaires de E dans F est noté $\mathcal{L}(E,F)$.

Si $E=F$, on dit plutôt que $f$ est un endomorphisme (linéaire) de $E$. L'ensemble des endomorphismes (linéaires) de $E$ est noté $\mathcal{L}(E)$.

Si $F = \mathbb{K}$, on dit plutôt que $f$ est une forme linéaire de $E$.

Quand on parle d'endomorphisme d'un espace vectoriel sans autre précision, il est toujours sous-entendu qu'il s'agit d'un endomorphisme linéaire.

Toute application linéaire $f \in \mathcal{L}(E, F)$ est un morphisme de groupes additifs, donc : $f(0_E) = 0_F$.

Ensuite, si $A$ est un sous-espace vectoriel de $E$, l'application restreinte $f|_{A}$ est elle aussi linéaire. En effet, s'il est vrai que $f(\lambda x + \mu y) = \lambda f(x) + \mu f(y)$ pour tous $x, y \in E$ et $\lambda, \mu \in \mathbb{K}$, c'est a fortiori vrai pour tous $x, y \in A$.

Enfin, pour vérifier que $f$ est linéaire, il est suffisant de vérifier que $f(\lambda x + y) = \lambda f(x) + f(y)$ pour tous $x, y \in E$ et $\lambda \in \mathbb{K}$ — un seul scalaire, donc. Dans ce cas, en effet: $f(\lambda x) = f(\lambda x + 0_E) = \lambda f(x) + f(0_E) = \lambda f(x) + 0_F = \lambda f(x)$ pour tous $x, y \in E$ et $\lambda, \mu \in \mathbb{K}$, donc $f(\lambda x + \mu y) = f(\lambda x) + f(\mu y) = \lambda f(x) + \mu f(y)$.

## L2 p. 1, lignes 41-75
Démonstration Pour tous $(x, y)$, $(x', y') \in \mathbb{R}^{2}$ et $\lambda \in R$ :

$$
\begin{array}{r l} & f \big (\lambda (x, y) + (x^{\prime}, y^{\prime}) \big) = f (\lambda x + x^{\prime}, \lambda y + y^{\prime}) = \big (\lambda x + x^{\prime}, (\lambda x + x^{\prime}) + (\lambda y + y^{\prime}), (\lambda x + x^{\prime} - (2 \lambda y + 2 y^{\prime}) \big) \\ & \qquad = \lambda (x, x + y, x - 2 y) + (x^{\prime}, x^{\prime} + y^{\prime}, x^{\prime} - 2 y^{\prime}) = \lambda f (x, y) + f (x^{\prime}, y^{\prime}). \end{array}
$$

<!-- p. 2 -->
Exemple

- Pour tout $x \in \mathbb{K}$, l'application $P \longmapsto P(x)$ d'évaluation en $x$ est un morphisme d'algèbres de $\mathbb{K}[X]$ dans $\mathbb{K}$. En tant qu'application linéaire, on peut aussi dire que $P \longmapsto P(x)$ est une FORME linéaire de $\mathbb{K}[X]$.

Plus généralement, pour toute $\mathbb{K}$ -algèbre $A$ et tout $a \in A$, l'application $P \longmapsto P(a)$ d'évaluation en $a$ est un morphisme d'algèbres de $\mathbb{K}[X]$ dans $A$.

En particulier, pour tout $Q \in \mathbb{K}[X]$, l'application $P \longmapsto P \circ Q$ de composition à DROITE par $Q$ est un endomorphisme de $\mathbb{K}[X]$. Au cas où vous ne l'auriez pas remarqué, $P \circ Q$ n'est jamais que l'évaluation du polynôme $P$ en $Q$ dans la $\mathbb{K}$ -algèbre $\mathbb{K}[X]$.

- Pour tout $A \in \mathbb{K}[X]$, l'application $P \longmapsto AP$ de multiplication par $A$ est un endomorphisme de $\mathbb{K}[X]$.

- L'application $P \longmapsto P'$ de dérivation est un endomorphisme de $\mathbb{K}[X]$.

Exemple

- Pour tout intervalle $I$, l'application $f \longmapsto f'$ est linéaire de $\mathcal{D}(I, \mathbb{R})$ dans $\mathbb{R}^{\mathbb{R}}$ ou de $\mathcal{C}^{1}(I, \mathbb{R})$ dans $\mathcal{C}(I, \mathbb{R})$. Comme elle envoie $\mathcal{C}^{\infty}(I, \mathbb{R})$ dans lui-même, c'est également un endomorphisme de $\mathcal{C}^{\infty}(I, \mathbb{R})$.

- L'application $f \longmapsto \int_{0}^{1} f$ est une forme linéaire de $\mathcal{C}([0,1],\mathbb{R})$.

- L'application $u \longmapsto \lim_{n \to +\infty} u_n$ est une forme linéaire du $\mathbb{R}$ -espace vectoriel des suites réelles convergentes.

Exemple

- L'application $(x,y)\stackrel{\varphi}{\longmapsto}x + y + 1$ n'est pas linéaire de $\mathbb{R}^2$ dans $\mathbb{R}$ car $\varphi(0,0) = 1 \neq 0$.

- L'application $(x, y) \stackrel{\psi}{\longleftrightarrow} x^2 + y^2$ n'est pas linéaire de $\mathbb{R}^2$ dans $\mathbb{R}$ car $\psi(2(1,1)) = \psi(2,2) = 8 \neq 4 = 2\psi(1,1)$.

Définition-théorème (Application linéaire canoniquement associée à une matrice) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. L'application $X \longmapsto AX$ est linéaire de $\mathbb{K}^p$ dans $\mathbb{K}^n$ et appelée l'application linéaire canoniquement associée à $A$. Je la noterai souvent $\widehat{A}$ dans ce cours, mais cette notation est tout à fait personnelle.

## L2 p. 2, lignes 81-105
car pour tout $X \in \mathbb{K}^r$ :

$$
\widehat {A B} (X) = (A B) X = A (B X) = \widehat {A} (B X) = \widehat {A} \circ \widehat {B} (X).
$$

Exemple L'application linéaire canoniquement associée à $\begin{pmatrix}0&1&2\\3&4&5\end{pmatrix}$ est l'application $(x,y,z)\longmapsto(y+2z,3x+4y+5z)$ de $R^{3}$ dans $R^{2}$.

Définition-théorème (Formes coordonnées relativement à une base) Soit $E$ un $\mathbb{K}$ -espace vectoriel. On suppose que $E$ possède une base $\mathcal{B} = (e_i)_{i \in I}$. Pour tout $i \in I$, l'application qui associe à tout vecteur de $E$ sa coordonnée dans $\mathcal{B}$ selon $e_i$ est une forme linéaire de $E$ appelée la $i^{\text{ème}}$ forme coordonnée de $E$ (dans $\mathcal{B}$ ). Pour tout $x \in E: x = \sum_{i \in I} e_i^*(x)e_i$.

Démonstration Soient $x, y \in E$ de coordonnées respectives $(x_i)_{i \in I}, (y_i)_{i \in I}$ dans $\mathcal{B}$ et $\lambda \in \mathbb{K}$. Le vecteur $\lambda x + y$ admet $(\lambda x_i + y_i)_{i \in I}$ pour coordonnées dans $\mathcal{B}$ car: $\lambda x + y = \lambda \sum_{i \in I} x_i e_i + \sum_{i \in I} y_i e_i = \sum_{i \in I} (\lambda x_i + y_i) e_i$. En particulier, pour tout $i \in I$, la coordonnée selon $e_i$ de $\lambda x + y$ est $\lambda x_i + y_i$. C'est la linéarité souhaitée!

Exemple

- Les formes coordonnées de $\mathbb{R}^n$ pour sa base canonique sont, dans cet ordre, les applications $(x_1,\ldots ,x_n)\longmapsto x_1$, $(x_{1},\ldots ,x_{n})\longmapsto x_{2},\ldots ,(x_{1},\ldots ,x_{n})\longmapsto x_{n}$.

- Les formes coordonnées de $\mathbb{R}_n[X]$ pour sa base canonique sont, dans cet ordre, les applications $P \longmapsto a_0$, $P \longmapsto a_1$, ..., $P \longmapsto a_n$ si on note $a_0, \ldots, a_n$ les coefficients de $P: P = a_nX^n + \ldots + a_1X + a_0$.

<!-- p. 3 -->
Définition (Isomorphisme, espaces vectoriels isomorphes) Soient E et F deux K-espaces vectoriels.

- Isomorphisme linéaire : On appelle isomorphisme (linéaire) de E sur F toute application linéaire bijective de E sur F.

Si $E = F$, on parle plutôt d'automorphisme (linéaire) de $E$. L'ensemble des automorphismes de $E$ est noté $\mathrm{GL}(E)$ et appelé le groupe linéaire de $E$.

## L2 p. 20, lignes 643-743
$$

En d'autres termes, pour résoudre l'équation différentielle $y'' - 3y' + 2y = 0$ d'ordre 2, il suffit de savoir résoudre deux équations différentielles d'ordre 1, en l'occurrence $y' - y = 0$ et $y' - 2y = 0$. Vous qui résolvez quotidiennement ce genre d'équations différentielles dans les autres disciplines, vous ne devriez pas être surpris. Vous savez bien que :

$$
\operatorname{Ker} \left(D - \operatorname{Id}_{E}\right) = \operatorname{Vect} \left(x \longmapsto \mathrm{e}^{x}\right), \quad \operatorname{Ker} \left(D - 2 \operatorname{Id}_{E}\right) = \operatorname{Vect} \left(x \longmapsto \mathrm{e}^{2 x}\right) \quad \text {et} \quad \operatorname{Ker} \left(D^{2} - 3 D + 2 \operatorname{Id}_{E}\right) = \operatorname{Vect} \left(x \longmapsto \mathrm{e}^{x}, x \longmapsto \mathrm{e}^{2 x}\right).
$$

### 4 FORMES LINÉAIRES ET HYPERPLANS

Rappelons pour commencer qu'une forme linéaire n'est jamais qu'une application linéaire à valeurs dans K.

Définition-théorème (Dual d'un espace vectoriel) Soient $E$ un $\mathbb{K}$ -espace vectoriel. Le $\mathbb{K}$ -espace vectoriel $\mathcal{L}(E, \mathbb{K})$ des formes linéaires de $E$ est appelé le dual de $E$ et noté $E^{\star}$.

Si $E$ est de dimension finie $n$, alors pour toute base $(e_{1},\ldots,e_{n})$ de $E$, la famille $(e_{1}^{\star},\ldots,e_{n}^{\star})$ des formes coordonnées associée est une base de $E^{\star}$ appelée la base duale de $(e_{1},\ldots,e_{n})$. En particulier, $\dim E^{\star}=\dim E$.

En résumé, en dimension finie, les formes linéaires ne sont rien de plus que les combinaisons linéaires des formes coordonnées dans une base fixée.

<!-- p. 21 -->
Démonstration Pour le caractère générateur, soit $\varphi \in E^{\star}$. Pour tout $x \in E: x = \sum_{i=1}^{n} \overbrace{e_i^{\star}(x)}^{\in \mathbb{K}} e_i$, donc $\varphi(x) = \sum_{i=1}^{n} \varphi(e_i) e_i^{\star}(x)$ par linéarité de $\varphi$, donc $\varphi = \sum_{i=1}^{n} \underbrace{\varphi(e_i)}_{\in \mathbb{K}} e_i^{\star}$.

Pour la liberté, soient $\lambda_1, \ldots, \lambda_n \in \mathbb{K}$. Si $\sum_{i=1}^{n} \lambda_i e_i^{\star} = 0_{E^{\star}}$, alors $\lambda_j = \sum_{i=1}^{n} \lambda_i e_i^{\star}(e_j) = 0$ pour tout $j \in [[1, n]]$.

Exemple Soit $\varphi$ une forme linéaire de $\mathbb{K}^n$. Notons $(e_1, \ldots, e_n)$ la base canonique de $\mathbb{R}^n$ et posons $a_i = \varphi(e_i)$ pour tout $i \in [1, n]$. Pour tout $(x_1, \ldots, x_n) \in \mathbb{R}^n: \varphi(x_1, \ldots, x_n) = \varphi(x_1 e_1 + \ldots + x_n e_n) = x_1 \varphi(e_1) + \ldots + x_n \varphi(e_n) = a_1 x_1 + \ldots + a_n x_n$, donc $\varphi$ est l'application $(x_1, \ldots, x_n) \longmapsto a_1 x_1 + \ldots + a_n x_n$. Vous avez là sous les yeux la forme générale de toutes les formes linéaires de $\mathbb{K}^n$, et n'oubliez pas que les applications $(x_1, \ldots, x_n) \longmapsto x_1, \ldots, (x_1, \ldots, x_n) \longmapsto x_n$ sont les formes coordonnées de la base canonique de $\mathbb{K}^n$.

Exemple Soit $\varphi$ une forme linéaire de $\mathbb{K}_n[X]$. Posons $\varphi_k = \varphi(X^k)$ pour tout $k \in [0, n]$.
Pour tout $P = \sum_{k=0}^{n} a_k X^k \in \mathbb{K}_n[X]$ : $\varphi(P) = \sum_{k=0}^{n} a_k \varphi(X^k) = \sum_{k=0}^{n} \varphi_k a_k$, donc $\varphi$ est l'application $P \longmapsto \sum_{k=0}^{n} \varphi_k a_k$.
Par exemple, la forme linéaire $P \longmapsto P(2)$ de $\mathbb{R}_3[X]$ envoie tout polynôme $P = a_3 X^3 + a_2 X^2 + a_1 X + a_0$ sur la combinaison linéaire suivante de $a_0, a_1, a_2$ et $a_3: P(2) = a_0 + 2a_1 + 4a_2 + 8a_3$.

Définition (Hyperplan) Soit $E$ un $\mathbb{K}$ -espace vectoriel — pas forcément de dimension finie. On appelle hyperplan de $E$ tout noyau d'une forme linéaire NON NULLE de $E$.

Le noyau de la forme linéaire nulle $x \longmapsto 0_{E}$ est E tout entier. On précise donc « non nulle » dans la définition pour éviter que E lui-même soit un hyperplan de E.

```txt
En dimension finie : Hyperplan = Ensemble décrit par UNE équation linéaire non nulle sur les coordonnées dans une base fixée
```

Exemple

- Le plan d'équation $2x + y - z = 0$ est un hyperplan de $\mathbb{R}^3$, noyau de la forme linéaire non nulle $(x, y, z) \longmapsto 2x + y - z$.

- L'ensemble $H = \left\{ P \in \mathbb{R}_3[X] \mid P'(1) + P(0) = 0 \right\}$ est un hyperplan de $\mathbb{R}_3[X]$, noyau de la forme linéaire non nulle $P \longmapsto P'(1) + P(0)$. On voit moins bien ici que $H$ est décrit par une équation linéaire sur les coordonnées, mais si on introduit les coefficients $a, b, c, d$ de $P: \ldots, P = aX^3 + bX^2 + cX + d$. $H$ est décrit par l'équation $3a + 2b + c + d = 0$.

$$
a, b, c,
$$

$$
P: \quad P = a X^{3} + b X^{2} + c X + d
$$

$$
3 a + 2 b + c + d = 0
$$

- L'ensemble $\left\{f \in \mathcal{C}^{\infty}(\mathbb{R}, \mathbb{R}) \mid f'(0) = f(0)\right\}$ est un hyperplan de $\mathcal{C}^{\infty}(\mathbb{R}, \mathbb{R})$, noyau de la forme linéaire non nulle $f \longmapsto f(0) - f'(0)$. Ici, $\mathcal{C}^{\infty}(\mathbb{R}, \mathbb{R})$ est de dimension infinie.

Théorème (Caractérisation géométrique des hyperplans) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $H$ une partie de $E$. Les assertions suivantes sont équivalentes :

(i) H est un hyperplan de E.

(ii) H est supplémentaire d'une droite de E.

Si $E$ est de dimension finie $n \geqslant 1$, les hyperplans de $E$ sont donc ses sous-espaces vectoriels de dimension $n - 1$.

En dimension 3, hyperplan = plan. En dimension 2, hyperplan = droite.

Démonstration

(ii) $\Longrightarrow$ (i) Par hypothèse, $E = H \oplus \operatorname{Vect}(v)$ pour un certain $v \in E$ non nul. Nous pouvons alors noter $\varphi$ l'unique forme linéaire de $E$ pour laquelle $\varphi|_{H} = 0_{\mathcal{L}(H,\mathbb{K})}$ et $\varphi(v) = 1$. Assez clairement, $\varphi$ est non nulle et $\operatorname{Ker} \varphi = H$, donc $H$ est un hyperplan de $E$.

![Figure](figures/appli-5-p21-1.jpg)

(i) $\Longrightarrow$ (ii) Donnons-nous une forme linéaire non nulle $\varphi$ de noyau $H$ et un vecteur $\nu$ de $E \smallsetminus H$. Pour montrer que $E = H \oplus \operatorname{Vect}(\nu)$, montrons simplement que $E \subset H + \operatorname{Vect}(\nu)$ car $H \cap \operatorname{Vect}(\nu) = \{0_E\}$.

Soit $x \in E$. Par définition de v, $\varphi(v) \neq 0$ donc $\varphi\left(x - \frac{\varphi(x)}{\varphi(v)} v\right) = \varphi(x) - \frac{\varphi(x)}{\varphi(v)} \varphi(v) = 0$. En d'autres termes $x - \frac{\varphi(x)}{\varphi(v)} v \in \operatorname{Ker} \varphi = H$, donc $x \in H + \operatorname{Vect}(v)$.

<!-- p. 22 -->
Exemple Pour tout $n \in N$, pour une raison de dimension, $K_{n}[X]$ est un hyperplan de $K_{n+1}[X]$ et $K^{n} \times \{0\}$ un hyperplan de $K^{n+1}$.

Exemple

- L'ensemble $\left\{(x,y,z,t)\in\mathbb{R}^{4}\mid2x+y=z+t\right\}$ est un sous-espace vectoriel de $\mathbb{R}^{4}$ de dimension $4-1=3$ en tant que noyau de la forme linéaire non nulle $(x,y,z,t)\longmapsto2x+y-z-t$.

- L'ensemble $\left\{P \in \mathbb{R}_4[X] \mid P(0) = P(1)\right\}$ est un sous-espace vectoriel de $\mathbb{R}_4[X]$ de dimension $5 - 1 = 4$ en tant que noyau de la forme linéaire non nulle $P \longmapsto P(1) - P(0)$.

Théorème (Comparaison des équations d'un hyperplan) Soient $E$ un $\mathbb{K}$ -espace vectoriel, $H$ un hyperplan de $E$ et $\varphi, \psi$ deux formes linéaires non nulles de $E$ dont $H$ est le noyau. Alors $\psi = \lambda \varphi$ pour un certain $\lambda \in \mathbb{K}^*$.

En résumé, tout hyperplan possède une et une seule « vraie » équation, toutes ses équations sont multiples les unes des autres. En géométrie analytique plane, le plan d'équation $x + y + 2z = 0$ et le plan d'équation $2x + 2y + 4z = 0$ sont un seul et même plan et ce plan n'a pas d'autre équation réellement différente.

Démonstration Grâce au théorème précédent, $E = H \oplus \operatorname{Vect}(v)$ pour un certain $v \in E$. La forme linéaire $\varphi(v)\psi - \psi(v)\varphi$ est alors nulle sur $H$ par définition de $\varphi$ et $\psi$, mais également nulle en $v$, donc nulle sur $E$ tout

entier par linéarité. Or $\varphi(v) \neq 0$ — sans quoi $\varphi$ serait nulle sur $E$ tout entier — donc $\psi = \lambda \varphi$ avec $\lambda = \frac{\psi(v)}{\varphi(v)}$.

Théorème (Intersections d'hyperplans) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n \geqslant 1$ et $p \in [[1, n]]$.

(i) L'intersection de $p$ hyperplans de $E$ est un sous-espace vectoriel de $E$ de dimension AU MOINS $n - p$.

(ii) Tout sous-espace vectoriel de E de dimension n - p est l'intersection d'exactement p hyperplans de E.

Dans $\mathbb{R}^3$, nous savons bien qu'une équation scalaire décrit un plan et que deux telles équations, pour peu qu'elles ne soient pas multiples l'une de l'autre, décrivent une droite. L'idée générale du théorème ci-dessus, c'est que dans un système linéaire, chaque équation occasionne potentiellement la perte d'une dimension par rapport au nombre total d'inconnues. Pourquoi potentiellement ? Parce que certaines équations peuvent être redondantes et ne pas compter vraiment dans le système. Par

## L3 p. 16, lignes 850-986
$$
\forall x \in F_{1} \quad s (x) = x \qquad \mathsf {e t} \qquad \forall x \in F_{2} \quad s (x) = -x.
$$

### V Formes linéaires et hyperplans

### 1 Formes linéaires

**Définition 8**

On appelle forme linéaire sur E toute application linéaire de E dans K.

1. Si $(a,b)\in\mathbb{K}^{2}$, l'application $\mathbb{K}^{2}\quad\longrightarrow\quad\mathbb{K}$ est une forme linéaire sur $\mathbb{K}^{2}$. $(x,y)\quad\longmapsto\quad ax+by$

2. L'intégrale sur le segment $[a, b]$ est une forme linéaire sur $\mathcal{CM}([a, b], \mathbb{R})$ :

$$
\begin{array}{r c l} \mathcal {C M} ([ a, b ], \mathbb {R}) & \longrightarrow & \mathbb {R} \\ f & \longmapsto & \int_{a}^{b} f (t) \mathrm{d} t. \end{array}
$$

3. Pour $\alpha \in \mathbb{K}$, l'application $P \mapsto P(\alpha)$ est une forme linéaire sur $\mathbb{K}[X]$.

Notation L'ensemble $\mathcal{L}(E, \mathbb{K})$ des formes linéaires sur $E$ se note aussi $E^{*}$.

Remarque Une forme linéaire $\varphi$ est nulle ou surjective. En effet, si $\varphi \neq 0$, on peut trouver $x \in E$ tel que $\varphi(x) \neq 0$. Si l'on pose alors $a = \varphi(x)$, alors pour tout $\lambda \in \mathbb{K}$, on a $\lambda = \varphi\left(\frac{\lambda}{a}x\right)$, ce qui prouve que $\varphi$ est surjective.

**Définition 9**

Soit $\mathcal{B} = (e_j)_{j\in I}$ une base de $E$. Pour tout $i\in I$, on appelle forme linéaire coordonnée d'indice $i$ relative à la base $(e_j)_{j\in I}$, et l'on note $e_i^*$, l'unique forme linéaire sur $E$ telle que :

$$
e_{i}^{*} (e_{i}) = 1 \qquad \text {et} \qquad \forall j \in I \setminus \{i \} \quad e_{i}^{*} (e_{j}) = 0.
$$

Remarque Pour chaque $i \in I$, il y a bien existence et unicité de l'application linéaire $e_{i}^{*}$ (qui est définie par les images des vecteurs de la base B).

**Proposition 24**

Soit $\mathcal{B} = (e_i)_{i\in I}$ une base de $E$. Pour tout $i\in I$, la forme linéaire $e_i^*$ associe à tout vecteur de $E$ sa coordonnée d'indice $i$ dans la base $\mathcal{B}$.

<!-- p. 17 -->
Démonstration. Soit $x$ un vecteur de $E$ et $(\lambda_{i})_{i\in I}$ la famille (presque nulle) de ses coordonnées dans la base $\mathcal{B}$. Alors, pour tout $i\in I$, on a :

$$
e_{i}^{*} (x) = e_{i}^{*} \left(\sum_{j \in I} \lambda_{j} e_{j}\right) = \sum_{j \in I} \lambda_{j} e_{i}^{*} (e_{j}) = \lambda_{i}
$$

puisque $e_{i}^{*}(e_{j}) = 0$ si $j \neq i$, et $e_{i}^{*}(e_{i}) = 1$. Ainsi, l'application linéaire $e_{i}^{*}$ associe au vecteur x sa coordonnée d'indice i dans la base B.

Ex. 30. Si l'on munit l'espace vectoriel $\mathbb{K}[X]$ de sa base canonique $\mathcal{B} = (X^k)_{k\in \mathbb{N}}$, alors, pour tout $i\in \mathbb{IN}$ et pour tout polynôme $P = \sum_{k = 0}^{n}\lambda_{k}X^{k}$, on a $(X^{i})^{*}(P) = \lambda_{i}$.

### 2 Hyperplans vectoriels

### Définition 10

On appelle hyperplan (vectoriel) de E tout sous-espace vectoriel qui est le noyau d'une forme linéaire non nulle.

Ex. 31. Dans $\mathbb{R}^3$, le noyau de la forme linéaire non nulle $(x,y,z) \mapsto x + y + z$ est l'hyperplan $H = \left\{(x,y,z) \in \mathbb{R}^3 : x + y + z = 0\right\}$.

Ex. 32. Soit $\alpha \in \mathbb{K}$. L'ensemble des polynômes dont $\alpha$ est racine est un hyperplan de $\mathbb{K}[X]$ puisque c'est le noyau de la forme linéaire non nulle $\varphi: P \mapsto P(\alpha)$.

**Proposition 25 (Caractérisation des hyperplans)**

Soit $H$ un sous-espace vectoriel de $E$. Alors $H$ est un hyperplan de $E$ si, et seulement s'il existe une droite vectorielle $D$ telle que $E = H \oplus D$.

Démonstration page 894

Principe de démonstration. Pour le sens direct, montrer que si $a \notin H$, alors la droite engendrée par $a$ convient. Pour le sens réciproque, construire une forme linéaire $\varphi$ adéquate par sa restriction sur les sous-espaces vectoriels supplémentaires $H$ et $D$.

Ex. 33. L'ensemble IR est un hyperplan du IR-espace vectoriel C, puisque IR ⊕ iIR = C. On aurait pu aussi le justifier en remarquant que c'est le noyau de la forme linéaire Im.

### Proposition 26

Exo 23.7

Si $H$ est un hyperplan de $E$, et si $D$ est une droite vectorielle qui n'est pas incluse dans $H$, alors $E = H \oplus D$.

Démonstration. C'est une conséquence immédiate de la démonstration de la proposition précédente puisque (en utilisant les mêmes notations) $D \subset H$ équivaut à $a \in H$.

<!-- p. 18 -->
Ex. 34. Dans $\mathbb{R}^3$, considérons à nouveau l'hyperplan $H = \{(x, y, z) \in \mathbb{R}^3 : x + y + z = 0\}$. On a alors $H \oplus \operatorname{Vect}((1, 0, 0)) = \mathbb{R}^3$ puisque $(1, 0, 0)$ n'appartient pas à $H$.

Ex. 35. L'ensemble IR est un hyperplan du IR-espace vectoriel C ; pour tout complexe non réel ω, on a donc IR ⊕ ωIR = C.

Ex. 36. Soit $\alpha \in \mathbb{K}$. Dans $\mathbb{K}[X]$, l'hyperplan $H = \{P \in \mathbb{K}[X] : P(\alpha) = 0\}$ a pour supplémentaire $\operatorname{Vect}(1)$ et, plus généralement, tout sous-espace vectoriel de la forme $\operatorname{Vect}(A)$ où $A$ est un polynôme dont $\alpha$ n'est pas racine.

**Proposition 27**

Soit $\varphi$ et $\psi$ deux formes linéaires non nulles.

Si $\operatorname{Ker} \varphi = \operatorname{Ker} \psi$, alors il existe $\lambda \in \mathbb{K}^*$ tel que $\psi = \lambda \varphi$.

.Démonstration page 894.

Principe de démonstration. Fixer $x_{0}$ tel que $\varphi(x_{0}) \neq 0$, puis poser $D = \operatorname{Vect}(x_{0})$ et $\lambda = \frac{\psi(x_{0})}{\varphi(x_{0})}$. Montrer alors que $\psi$ et $\lambda\varphi$ coïncident sur les deux sous-espaces vectoriels supplémentaires Ker $\varphi$ et D.

Conséquence Si H est un hyperplan de E, alors les formes linéaires (non nulles) dont H est le noyau sont toutes colinéaires.

### 3 Hyperplans affines

**Définition 11**

Exo 23.8

Un sous-espace affine de direction F est appelé hyperplan affine si sa direction F est un hyperplan vectoriel.

Ex. 37. Dans $\mathbb{R}^3$, considérons l'ensemble $\mathcal{H} = \left\{(x,y,z) \in \mathbb{R}^3 : x + y + z = 1\right\}$. C'est un sous-espace affine de $\mathbb{R}^3$ dirigé par l'hyperplan vectoriel:

$$
H = \left\{(x, y, z) \in \mathbb {R}^{3}: x + y + z = 0 \right\}
$$

et passant par le point $(1,0,0)$. L'ensemble H est donc un hyperplan affine de $R^{3}$.

### VI Équations linéaires

**Proposition 28**

Soit $u \in \mathcal{L}(E, F)$ et $b \in F$. Si l'ensemble $\mathcal{F}_b$ des solutions de l'équation $u(x) = b$ est non vide, alors c'est un sous-espace affine de $E$ de direction $\operatorname{Ker} u$.

## L3 p. 23, lignes 1321-1392
<!-- p. 24 -->
### Chapitre 23. Applications linéaires

- Pour $x \in E_1$, la décomposition $x = x + 0$, avec $0 \in E_2$, montre que $u(x) = v(x)$. Par suite, on a $u|_{E_1} = v$. On montre de même $u|_{E_2} = w$.

Ainsi, l'application u répond bien au problème, ce qui prouve l'existence.

### Proposition 25

- Supposons que $H$ soit un hyperplan de $E$.

Soit $\varphi$ une forme linéaire non nulle telle que $H = \operatorname{Ker} \varphi$. Comme $\varphi$ n'est pas l'application nulle, on peut trouver un vecteur $a$ de $E$ tel que $\varphi(a) \neq 0$. Posons $D = \operatorname{Vect}(a)$. Le sous-espace vectoriel $D$ est bien une droite vectorielle puisque $a \neq 0$ (car $\varphi(a) \neq 0$ ). Montrons que $E = H \oplus D$.

\* Montrons $H \cap D = \{0\}$ ou, en fait, $H \cap D \subset \{0\}$. Soit donc $x \in H \cap D$.

★ Étant donné que $x \in H$, on a $\varphi(x) = 0$.

★ Vu que $x \in \text{Vect}(a)$, il existe $\lambda \in \mathbb{K}$ tel que $x = \lambda a$ et alors $\varphi(x) = \lambda \varphi(a)$.

Comme $\varphi(a) \neq 0$, l'égalité $\varphi(x) = 0$ entraîne $\lambda = 0$ et donc $x = 0$.

\* Montrons $E = H + D$ ou, en fait, $E \subset H + D$. Soit donc $x \in E$.

Posons $\lambda = \frac{\varphi(x)}{\varphi(a)}$ et $h = x - \lambda a$. On a alors $x = h + \lambda a$, et la linéarité de $\varphi$ donne $\varphi(h) = 0$, ce qui termine la démonstration.

- Réciproquement, supposons qu'il existe une droite vectorielle $D$ telle que $E = H \oplus D$.

Puisque $D$ est une droite vectorielle, il existe $a \in E \setminus \{0\}$ tel que $D = \operatorname{Vect}(a)$.

\* Soit v l'application nulle de H dans IK,

\* Soit $w$ l'application linéaire de $D$ dans $\mathbb{K}$ telle que $w(a) = 1$ ; cette application est bien définie puisque la famille $(a)$ est une base du sous-espace vectoriel $D$.

Comme D et H sont supplémentaires, il existe une unique application $\varphi \in \mathcal{L}(E, \mathbb{I}\mathsf{K})$ telle que :

$$
\varphi_{| H} = v \qquad \text { et } \qquad \varphi_{| D} = w.
$$

\* Par construction, on a $H \subset \operatorname{Ker} \varphi$.

\* Réciproquement, soit $x \in \operatorname{Ker} \varphi$. Comme $E = H \oplus \operatorname{Vect}(a)$, il existe $h \in H$ et $\lambda \in \mathbb{IK}$ tels que $x = h + \lambda a$. On a alors :

$$
0 = \varphi (x) = \varphi (h) + \lambda \varphi (a) = \lambda .
$$

Ainsi $x = h$ donc $x \in H$, ce qui prouve l'inclusion réciproque.

Proposition 27 Comme $\varphi \neq 0$, le sous-espace vectoriel $H = \operatorname{Ker} \varphi$ est un hyperplan et, si l'on prend $x_0 \in E \setminus H$, alors $D = \operatorname{Vect}(x_0)$ est un supplémentaire de $H$.

Puisque $x_{0} \notin \operatorname{Ker} \varphi$ et $\operatorname{Ker} \varphi = \operatorname{Ker} \psi$, on a aussi $\psi(x_{0}) \neq 0$. Posons alors $\lambda = \frac{\psi(x_{0})}{\varphi(x_{0})} \neq 0$.
Par suite, les applications linéaires $\psi$ et $\lambda\varphi$ :

- coïncident sur $H$, puisque leurs restrictions à $H$ sont nulles;

- coïncident sur $D$, par définition de $\lambda$ ; en effet, pour tout $x \in D$, il existe $\mu \in \mathbb{K}$ tel que $x = \mu x_0$ et l'on a :

$$
\lambda \varphi (x) = \lambda \varphi (\mu x_{0}) = \mu \lambda \varphi (x_{0}) = \mu \psi (x_{0}) = \psi (\mu x_{0}) = \psi (x).
$$

Par conséquent, les applications linéaires $\psi$ et $\lambda\varphi$, qui coïncident sur deux sous-espaces vectoriels supplémentaires de $E$, sont égales.

Proposition 28 Supposons l'ensemble $\mathcal{F}_b$ non vide; soit alors $a$ une solution de l'équation $u(x) = b$. Pour $x \in E$, on $a$, par linéarité de $u$ :

$$
x \in \mathcal {F}_{b} \iff u (x) = b \iff u (x) = u (a) \iff u (x - a) = 0 \iff x - a \in \operatorname{Ker} u.
$$

On a donc $F_{b}=a+Ker u$.
