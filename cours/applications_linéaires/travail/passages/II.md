# Dossier de la partie II

## Plan

I. Applications linéaires : définition et exemples
II. Opérations et isomorphismes
  A. Opérations
    1. Espace vectoriel L(E,F)
    2. Composition
    3. Exemples
  B. Isomorphismes
    1. Réciproque et composée
    2. Espaces vectoriels isomorphes
    3. Méthode et exemples
III. Noyau, image et équations linéaires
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

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C ; familles et bases finies, sauf dans R150 et R253 (base infinie, hors programme) |
| D2 | toutes | - | dimension, rang, matrice d'une application, noyau et image d'une matrice : autres chapitres, ne pas les utiliser, même dans une preuve ou une remarque. « Espace de dimension 1 » devient « droite vectorielle » |
| D3 | toutes | - | le chapitre Espaces vectoriels vient avant : sous-espaces, Vect, familles libres et génératrices, bases, supplémentaires et sous-espaces affines sont connus. X donne AX et l'inverse d'une matrice sont connus aussi |
| D8 | II | R66, R67 | la preuve de la composée avec α et β (L10) est la même que celle de L1 : une seule preuve |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| appli-5-p3-1.jpg | repères de R^3 et de R_2[X], (0,1,1/2) envoyé sur X+X²/2 par l'isomorphisme φ | R79 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l24-1312 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L3:l27-1392 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L2:l1-459 | K est un corps quelconque dans la source ; ici K est R ou C |
| L8:l1-118 | E et F sont des K-espaces vectoriels |
| L10:l24-500 | les scalaires sont réels, les vecteurs sont des colonnes de R^n |
| L10:l555-1113 | K est un corps quelconque dans la source ; ici K est R ou C |

## Énoncés des autres parties (pour les renvois)

R5 Images de 0_E et de -x
R8 Image d'une combinaison linéaire finie
R9 Restriction d'une application linéaire à un sous-espace vect
R10 Caractérisation avec un seul scalaire
R12 Caractérisation avec deux scalaires
R22 Forme générale des applications linéaires de R^p dans R^n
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
R247 Une forme linéaire est nulle ou surjective
R250 e_i^* donne la coordonnée d'indice i ; x est la somme des e_
R255 Base duale d'une base finie
R263 Un sous-espace est un hyperplan si et seulement s'il a une d
R265 Toute droite non incluse dans H est un supplémentaire de H
R270 Deux formes linéaires non nulles de même noyau sont proporti
R273 Avec une base finie, un hyperplan est décrit par une équatio

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R63 | Somme et produit par un scalaire d'applications | définition | L10:l1005-1011 | II.A.1 | garder L10 |
| R64 | L(E,F) est un espace vectoriel | proposition + preuve | L1:l195-203,L1:l1042-1072,L2:l167,L2:l169-173,L3:l188-196,L3:l1042-1070,L10:l1013-1015,L10:l1017-1037 | II.A.1 | garder L1 |
| R65 | Combinaison linéaire d'applications linéaires | corollaire | L1:l205-207,L2:l167,L3:l198-200,L8:l16-20 | II.A.1 | mixte |
| R66 | Composée de deux applications linéaires | proposition + preuve | L1:l209-213,L1:l1074-1080,L2:l126-130,L2:l136-142,L3:l202-206,L3:l1072-1078,L8:l16-20,L10:l1041-1045,L10:l1052-1056 | II.A.2 | garder L1 |
| R67 | Bilinéarité de la composition | proposition + preuve | L1:l215-223,L1:l225-243,L2:l179-183,L3:l208-216,L3:l218-230,L10:l1058-1062 | II.A.2 | garder L1 |
| R68 | Application bilinéaire | définition | L1:l248,L3:l232-238 | II.A.2 | garder L1 |
| R69 | Seule la distributivité à gauche exige la linéarité | mise en garde | L2:l185 | II.A.2 | à compléter : contre-exemple avec g non linéaire |
| R70 | Intégrale de 0 à 1 de f(t²) | exemple | L2:l151-153 | II.A.3 | garder L2 |
| R71 | P(X²)+2P'(1) est un endomorphisme de K[X] | exemple | L2:l175-177 | II.A.3 | garder L2 |
| R72 | f donne af''+bf'+cf est linéaire | exemple | L1:l370-372,L3:l377-379 | II.A.3 | garder L1 |
| R73 | Réciproque d'un isomorphisme | proposition + preuve | L1:l250-252,L1:l1082-1090,L2:l132,L2:l144-148,L3:l240-244,L3:l1080-1092,L8:l28-30,L10:l1072-1074,L10:l1076-1088 | II.B.1 | garder L1 |
| R74 | Composée de deux isomorphismes | propriété | L2:l126-130 | II.B.1 | à compléter : réciproque de la composée |
| R75 | Espaces vectoriels isomorphes | définition | L1:l254,L2:l106,L3:l246,L10:l1064-1068 | II.B.2 | mixte |
| R76 | Être isomorphe est une relation d'équivalence | propriété | L2:l134 | II.B.2 | à compléter : symétrie avec R73, transitivité avec R74 |
| R77 | Un isomorphisme traduit les propriétés vectorielles | remarque | L2:l108 | II.B.2 | garder L2 |
| R78 | Isomorphisme de R^3 sur R_2[X] | exemple | L2:l110 | II.B.2 | garder L2 |
| R79 | Isomorphisme de R^3 sur R_2[X] | figure | L2:l112 | II.B.2 | garder L2 |
| R80 | Montrer qu'une application est un isomorphisme | méthode | L8:l276-288 | II.B.3 | garder L8 |
| R81 | f donne (f', f(0)) est un isomorphisme | exemple | L2:l114-122 | II.B.3 | à compléter : vérification de S∘T = Id et T∘S = Id |
| R82 | Réciproque de (2x+3y, x+y) | exemple | L10:l1090-1092 | II.B.3 | garder L10 |
| R83 | Réciproque de (3x+y, 5x+2y) | exemple | L2:l163-165 | II.B.3 | à compléter : vérification par le système ou les composées |
| R84 | Réciproque de X donne AX quand A est inversible | exemple | L10:l1094-1102 | II.B.3 | garder L10 |
| R85 | Réciproque d'une rotation du plan | exemple | L10:l369-379 | II.B.3 | à compléter : formules en coordonnées, sans matrice d'application |

# Extraits des sources

## L1 p. 5, lignes 187-262
$$

Ex. 12. On verra au chapitre 27 que l'espérance est une application linéaire définie sur l'espace vectoriel des variables aléatoires réelles définies sur un univers fini non vide, à valeurs dans IR.

**Ex. 12.** On verra au chapitre 27 que l'espérance est une application linéaire définie sur l'espace vectoriel des variables aléatoires réelles définies sur un univers fini non vide, à valeurs dans $\mathbb{R}$.

### 2 Opérations sur les applications linéaires

**Proposition 3**

L'ensemble $\mathcal{L}(E,F)$ muni des lois usuelles est un $\mathbb{K}$ -espace vectoriel.

Démonstration page 800

Principe de démonstration. On montre que c'est un sous-espace vectoriel de $F^{E}$.

On en déduit immédiatement le corollaire suivant.

**Corollaire 4**

Toute combinaison linéaire d'applications linéaires est linéaire.

**Proposition 5**

Si $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$, alors $v \circ u \in \mathcal{L}(E, G)$.

.Démonstration page 800-

**Proposition 6 (Bilinéarité de la composition)**

Étant donné $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$, les applications :

$$
\begin{array}{ccc} \mathcal {L} (F, G) & \longrightarrow & \mathcal {L} (E, G) \\ w & \longmapsto & w \circ u \end{array} \qquad \text {et} \qquad \begin{array}{ccc} \mathcal {L} (E, F) & \longrightarrow & \mathcal {L} (E, G) \\ w & \longmapsto & v \circ w \end{array}
$$

sont linéaires.

Démonstration. La linéarité de la première est immédiate, celle de la seconde découle de la linéarité de v :

- pour $(w_1, w_2) \in \mathcal{L}(F, G)^2$ et $\lambda \in \mathbb{K}$, on a, par définition de l'application $\lambda w_1 + w_2$ :

$$
\left(\lambda w_{1} + w_{2}\right) \circ u = \lambda w_{1} \circ u + w_{2} \circ u;
$$

- pour $(w_{1}, w_{2}) \in \mathcal{L}(E, F)^{2}$ et $\lambda \in K$, on a, pour tout $x \in E$ :

$$
\begin{array}{r l} \big (v \circ (\lambda w_{1} + w_{2}) \big) (x) & = v \big (\lambda w_{1} (x) + w_{2} (x) \big) \\ & = \lambda v \big (w_{1} (x) \big) + v \big (w_{2} (x) \big) \quad \text {(linéarité de} v) \\ & = (\lambda v \circ w_{1} + v \circ w_{2}) (x), \end{array}
$$

ce qui montre que :

$$
v \circ (\lambda w_{1} + w_{2}) = \lambda v \circ w_{1} + v \circ w_{2}.
$$

<!-- p. 6 -->
### Chapitre 22. Applications linéaires

Terminologie L'application $\mathcal{L}(F,G)\times\mathcal{L}(E,F)\longrightarrow\mathcal{L}(E,G)$ est bilinéaire. $(v,u)\longmapsto v\circ u$

Proposition 7 (Inverse d'un isomorphisme) Si u est un isomorphisme de E dans F, alors sa bijection réciproque  $u^{-1}$  est linéaire.

Démonstration page 800

Terminologie Lorsqu'il existe un isomorphisme de E dans F, on dit que les espaces vectoriels E et F sont isomorphes. Le caractère symétrique de cette terminologie est justifié par la proposition précédente.

### 3 Noyau et image d'une application linéaire

Proposition 8

Soit $u \in \mathcal{L}(E, F)$.

- Si $E'$ est un sous-espace vectoriel de $E$, alors $u(E')$ est un sous-espace vectoriel de $F$.

## L1 p. 8, lignes 362-380
Point méthode Pour démontrer qu'une application linéaire est injective, on utilisera systématiquement cette dernière caractérisation à l'aide du noyau. Puisque $\{0\}\subset\operatorname{Ker}u$, il suffira de montrer l'inclusion $\operatorname{Ker}u\subset\{0\}$, c'est-à-dire :

$$
\forall x \in E \quad u (x) = 0 \implies x = 0.
$$

Ex. 17. Soit $(a,b,c)\in \mathbb{C}^3$ tel que $a\neq 0$. On pose $\varphi : \mathcal{C}^2 (\mathbb{R},\mathbb{C})\longrightarrow \mathcal{C}^0 (\mathbb{R},\mathbb{C})$ $f\longmapsto af'' + bf' + cf.$

L'application $\varphi$ est linéaire en tant que combinaison linéaire des applications linéaires $f\mapsto f$, $f\mapsto f'$ et $f\mapsto f''$. D'après les résultats du chapitre 8, l'équation différentielle linéaire à coefficients constants $ay'' + by' + cy = 0$ admet (au moins) une solution non nulle. Ainsi le noyau de $\varphi$ n'est pas réduit au vecteur nul et $\varphi$ n'est pas injective.

Ex. 18. Soit $n \in \mathbb{N}^{*}$ et $x_{1}, \ldots, x_{n}$ des éléments deux à deux distincts de $\mathbb{K}$. On pose :

$$
\begin{array}{r c l} \varphi : & \mathbb {K} [ X ] & \longrightarrow & \mathbb {K}^{n} \\ & P & \longmapsto & \big (P (x_{1}), \ldots , P (x_{n}) \big) \end{array}
$$

et l'on note $\varphi_{n}$ sa restriction à $\mathbb{IK}_{n-1}[X]$. Étant donné $a \in \mathbb{IK}$, l'application $P \mapsto P(a)$ est linéaire; par conséquent, les applications $\varphi$ et $\varphi_{n}$ sont linéaires. Déterminons leurs noyaux.

## L1 p. 19, lignes 1034-1098
\begin{array}{c} \left(\frac {b}{1 - a}\right)_{n \in \mathbb {N}} + \operatorname{Ker} \Delta = \left(\frac {b}{1 - a}\right)_{n \in \mathbb {N}} + \operatorname{Vect} \left((a^{n})_{n \in \mathbb {N}}\right) \\ = \left\{\left(\frac {b}{1 - a} + \lambda a^{n}\right)_{n \in \mathbb {N}} | \lambda \in \mathbb {K} \right\}. \end{array}
$$

<!-- p. 20 -->
## Démonstrations

Proposition 3 Montrons que $\mathcal{L}(E,F)$ est un sous-espace vectoriel de $F^{E}$.

- On a bien évidemment $\mathcal{L}(E,F)\subset F^{E}$.

- L'application nulle est linéaire ;

- Soit $(u,v)\in\mathcal{L}(E,F)^{2}$ et $\lambda\in\mathbb{K}$. Montrons que $\lambda u+v$ est linéaire.

Pour $(x,y)\in E^{2}$ et $\alpha\in IK$, on a :

$$
(\lambda u + v) (\alpha x + y) = \lambda u (\alpha x + y) + v (\alpha x + y)\tag{1}
$$

(1)

$$
= \lambda (\alpha u (x) + u (y)) + (\alpha v (x) + v (y))\tag{2}
$$

(2)

$$
= \alpha (\lambda u + v) (x) + (\lambda u + v) (y).\tag{3}
$$

(3)

Les égalités (1) et (3) proviennent de la définition de $\lambda u + v$ ; quant à l'égalité (2), elle provient de la linéarité de u et de v.

Ainsi, $\mathcal{L}(E,F)$ est un sous-espace vectoriel du $\mathbb{K}$ -espace vectoriel $F^{E}$.

Proposition 5 Pour $(x,y)\in E^{2}$ et $\alpha\in K$, on a :

$$
\begin{array}{l l} (v \circ u) (\alpha x + y) = v \big (u (\alpha x + y) \big) \\ \qquad = v \big (\alpha u (x) + u (y) \big) & \text {(par linéarité de $u$)} \\ \qquad = \alpha v \big (u (x) \big) + v \big (u (y) \big) & \text {(par linéarité de $v$)} \\ \qquad = \alpha (v \circ u) (x) + (v \circ u) (y), \end{array}
$$

ce qui prouve que $v \circ u$ est linéaire.

Proposition 7 Soit u un isomorphisme de E dans F. Montrons que $u^{-1}$ est linéaire.

Soit $\lambda\in\mathbb{K}$ et $(y_{1},y_{2})\in F^{2}$. Posons $x_{1}=u^{-1}(y_{1})$ et $x_{2}=u^{-1}(y_{2})$. Alors :

$$
\begin{array}{r l r} u^{-1} (\lambda y_{1} + y_{2}) & = u^{-1} \big (\lambda u (x_{1}) + u (x_{2}) \big) \\ & = u^{-1} \big (u (\lambda x_{1} + x_{2}) \big) & \text {(par linéarité de $u$)} \\ & = (u^{-1} \circ u) (\lambda x_{1} + x_{2}) \\ & = \lambda x_{1} + x_{2} & \text {(car $u^{-1}$}\circ u = \mathrm{Id}_{E}) \\ & = \lambda u^{-1} (y_{1}) + u^{-1} (y_{2}), \end{array}
$$

ce qui prouve que $u^{-1}$ est linéaire.

Proposition 8

- Soit $E'$ un sous-espace vectoriel de $E$ ; par définition, on a $u(E') = \{u(x) \mid x \in E'\}$.

\* On a bien $u(E') \subset F$.

\* Puisque $0 \in E'$, on a $0 = u(0) \in u(E')$.

## L2 p. 2, lignes 98-193
<!-- p. 3 -->
Définition (Isomorphisme, espaces vectoriels isomorphes) Soient E et F deux K-espaces vectoriels.

- Isomorphisme linéaire : On appelle isomorphisme (linéaire) de E sur F toute application linéaire bijective de E sur F.

Si $E = F$, on parle plutôt d'automorphisme (linéaire) de $E$. L'ensemble des automorphismes de $E$ est noté $\mathrm{GL}(E)$ et appelé le groupe linéaire de $E$.

- Espaces vectoriels isomorphes : On dit que $F$ est isomorphe à $E$ (en tant qu'espace vectoriel) s'il existe un isomorphisme (linéaire) de $E$ sur $F$.

Le fait que deux espaces vectoriels soient isomorphes signifie qu'à défaut d'être identiques au sens propre, ils le sont d'un point de vue vectoriel. Tout isomorphisme entre eux est comme un dictionnaire parfait pour passer de l'un à l'autre. Toute propriété vectorielle — i.e. que l'on peut exprimer en termes de combinaisons linéaires — de l'un des espaces a son analogue dans l'autre espace. Nous verrons bientôt que les isomorphismes préservent la dimension.

L'application linéaire $(a, b, c) \stackrel{\varphi}{\longrightarrow} a + bX + cX^2$ est par exemple un isomorphisme de $\mathbb{R}^3$ dans $\mathbb{R}_2[X]$. Cet isomorphisme « géométrise » $\mathbb{R}_2[X]$ en en faisant une sorte de copie parfaite de $\mathbb{R}^3$. La coplanarité des vecteurs $(0, 1, 0)$, $(0, 0, 1)$ et $\left(0, 1, \frac{1}{2}\right)$ se traduit dans $\mathbb{R}_2[X]$ par celle des vecteurs $X$, $X^2$ et $X + \frac{X^2}{2}$.

![Figure](figures/appli-5-p3-1.jpg)

Exemple L'application $f \stackrel{S}{\longmapsto} (f', f(0))$ est un isomorphisme de $\mathcal{C}^1(\mathbb{R}, \mathbb{R})$ sur $\mathcal{C}(\mathbb{R}, \mathbb{R}) \times \mathbb{R}$. Cet isomorphisme est un peu surprenant car $\mathcal{C}^1(\mathbb{R}, \mathbb{R})$ est à la fois beaucoup plus petit que $\mathcal{C}(\mathbb{R}, \mathbb{R})$ et isomorphe à $\mathcal{C}(\mathbb{R}, \mathbb{R}) \times \mathbb{R}$, donc plus gros que $\mathcal{C}(\mathbb{R}, \mathbb{R})!$

Démonstration L'application S est linéaire car pour tous $f, g \in \mathcal{C}^{1}(\mathbb{R}, \mathbb{R})$ et $\lambda \in R$ :

$$
S (\lambda f + g) = \left((\lambda f + g)^{\prime}, (\lambda f + g) (0)\right) = \left(\lambda f^{\prime} + g^{\prime}, \lambda f (0) + g (0)\right) = \lambda \left(f^{\prime}, f (0)\right) + \left(g^{\prime}, g (0)\right) = \lambda S (f) + S (g).
$$

Ensuite, il n'est pas dur de comprendre que l'application $T$ qui associe à tout couple $(g,a)\in\mathcal{C}(\mathbb{R},\mathbb{R})\times\mathbb{R}$ la fonction $x\longmapsto a+\int_{0}^{x}g(t)\,\mathrm{d}t$ de classe $\mathcal{C}^{1}$ admet $S$ pour réciproque.

### 1.2 OPÉRATIONS SUR LES APPLICATIONS LINÉAIRES

Théorème (Composition d'applications linéaires, réciproque d'un isomorphisme) Soient $E$, $F$ et $G$ trois $\mathbb{K}$ -espaces vectoriels.

(i) Composition: Pour tous $f \in \mathcal{L}(E, F)$ et $g \in \mathcal{L}(F, G)$ : $g \circ f \in \mathcal{L}(E, G)$.

En particulier, si $f$ est un isomorphisme de $E$ sur $F$ et $g$ un isomorphisme de $F$ sur $G$, $g \circ f$ est un isomorphisme de $E$ sur $G$.

(ii) Réciproque : Pour tout isomorphisme $f$ de $E$ sur $F$, $f^{-1}$ est un isomorphisme de $F$ sur $E$.

En particulier, la relation d'isomorphisme entre espaces vectoriels est une relation d'équivalence — pour la réflexivité, $Id_{E}$ est un automorphisme de E pour tout K-espace vectoriel E.

Démonstration

(i) Soient $f \in \mathcal{L}(E, F)$ et $g \in \mathcal{L}(F, G)$. Pour tous $x, y \in E$ et $\lambda \in \mathbb{K}$ :

$$
(g \circ f) (\lambda x + y) = g (f (\lambda x + y)) = g (\lambda f (x) + f (y)) = \lambda g (f (x)) + g (f (y)) = \lambda (g \circ f) (x) + (g \circ f) (y).
$$

(ii) Nous savons déjà que $f^{-1}$ est bijective de $F$ sur $E$, mais est-elle linéaire ? Pour tous $y, y' \in F$ et $\lambda \in \mathbb{K}$ :

$$
f^{-1} \big (\lambda y + y^{\prime} \big) = f^{-1} \big (\lambda f \big (f^{-1} (y) \big) + f \big (f^{-1} (y^{\prime}) \big) \big) = f^{-1} \big (f \big (\lambda f^{-1} (y) + f^{-1} (y^{\prime}) \big) \big) = \lambda f^{-1} (y) + f^{-1} (y^{\prime}).
$$

<!-- p. 4 -->
Exemple L'application $f \longmapsto \int_{0}^{1} f(t^2) \, \mathrm{d}t$ est linéaire de $\mathcal{C}([0,1],\mathbb{R})$ dans $\mathbb{R}$.

Démonstration Les applications $f \stackrel{\alpha}{\longmapsto} f \circ (t \longmapsto t^2)$ et $f \stackrel{\beta}{\longmapsto} \int_{0}^{1} f(x) \, \mathrm{d}x$ sont linéaires, donc $\beta \circ \alpha$ aussi.

Théorème (Traduction de l'inversibilité en termes d'application linéaire canoniquement associée) Une matrice $A \in \mathcal{M}_n(\mathbb{K})$ est inversible si et seulement si l'application linéaire $\widehat{A}$ canoniquement associée à $A$ est un automorphisme de $\mathbb{K}^n$. Dans ce cas, $\widehat{A}^{-1} = \widehat{A^{-1}}$.

Démonstration D'après la caractérisation de l'inversibilité en termes de systèmes linéaires :

A est inversible  $\Longleftrightarrow \forall Y \in K^{n}, \exists! X \in K^{n}, Y = AX \Longleftrightarrow \forall Y \in K^{n}, \exists! X \in K^{n}, Y = \widehat{A}(X)$ $\Longleftrightarrow \widehat{A}$  est un automorphisme de  $K^{n}$.

Dans ce cas,  $\widehat{A} \circ \widehat{A^{-1}} = \widehat{A A^{-1}} = \widehat{I_{n}} = \operatorname{Id}_{\mathbb{K}^{n}}$  et de même  $\widehat{A^{-1}} \circ \widehat{A} = \operatorname{Id}_{\mathbb{K}^{n}}$, donc  $\widehat{A}^{-1} = \widehat{A^{-1}}$.

Exemple L'application  $(x, y) \longmapsto (3x + y, 5x + 2y)$  est un automorphisme de  $R^{2}$.

Sa réciproque est l'application  $(x, y) \longmapsto (2x - y, -5x + 3y)$  car  $\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$  est inversible d'inverse  $\begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$.

Théorème (Combinaisons linéaires d'applications linéaires) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. L'ensemble $\mathcal{L}(E, F)$ est un sous-espace vectoriel de $F^E$, donc un $\mathbb{K}$ -espace vectoriel. En d'autres termes, toute combinaison linéaire d'applications linéaires de $E$ dans $F$ est une application linéaire de $E$ dans $F$.

Démonstration Pour commencer, $\mathcal{L}(E,F)\subset F^{E}$ et l'application nulle $x\longmapsto 0_{F}$ est linéaire de $E$ dans $F$. Pour la stabilité par combinaison linéaire, soient $f,g\in \mathcal{L}(E,F)$ et $\lambda \in \mathbb{K}$. Montrons que $\lambda f + g\in \mathcal{L}(E,F)$, i.e. que $\lambda f + g$ est linéaire. Pour tous $x,y\in E$ et $\alpha \in \mathbb{K}$ :

$$
\begin{array}{r l} & {(\lambda f + g) (a x + y) = \lambda f (a x + y) + g (a x + y) = \lambda (\alpha f (x) + f (y)) + (\alpha g (x) + g (y))} \\ & {\qquad = \alpha (\lambda f (x) + g (x)) + (\lambda f (y) + g (y)) = \alpha (\lambda f + g) (x) + (\lambda f + g) (y).} \end{array}
$$

Exemple L'application $P \longmapsto P(X^{2}) + 2P'(1)$ est un endomorphisme de K[X].

Démonstration L'application $P \stackrel{f}{\longmapsto} P(X^2)$ est linéaire. Ensuite, $P \stackrel{d}{\longmapsto} P'$ et $P \stackrel{e}{\longmapsto} P(1)$ sont linéaires, donc $e \circ d = (P \longmapsto P'(1))$ aussi. Comme voulu, $f + 2(e \circ d)$ est linéaire par combinaison linéaire.

Observons à présent que pour tous $f, f' \in \mathcal{L}(E, F)$ et $g, g' \in \mathcal{L}(F, G)$ :

$$
g \circ (f + f^{\prime}) = (g \circ f) + (g \circ f^{\prime}) \quad \text { et } \quad (g + g^{\prime}) \circ f = (g \circ f) + (g^{\prime} \circ f).
$$

Attention cependant! La relation $(g + g') \circ f = (g \circ f) + (g' \circ f)$ est vraie en toute généralité sans linéarité alors que la relation $g \circ (f + f') = (g \circ f) + (g \circ f')$ requiert à tout prix la linéarité de g. Faites l'effort de vous en convaincre.

L'énoncé qui suit repose essentiellement sur la stabilité de $\mathcal{L}(E)$ par composition, i.e. sur le fait que la composition est une loi interne sur $\mathcal{L}(E)$.

Théorème (Algèbre $\mathcal{L}(E)$) Soit $E$ un $\mathbb{K}$-espace vectoriel.

- Le quadruplet $(\mathcal{L}(E), +, \cdot, \circ)$ est une $\mathbb{K}$-algèbre d'élément neutre multiplicatif $1_{\mathcal{L}(E)} = \mathrm{Id}_E$, non commutative en général.

- $\mathrm{GL}(E)$ est le groupe des inversibles de l'anneau $\mathcal{L}(E): \quad \mathrm{U}(\mathcal{L}(E)) = \mathrm{GL}(E)$.

## L3 p. 4, lignes 180-254
Ex. 11. On verra au chapitre 29 que l'ensemble des variables aléatoires réelles définies sur un univers fini est un IR-espace vectoriel. L'espérance est alors une application linéaire de cet espace vectoriel vers IR.

<!-- p. 5 -->
### 2 Opérations sur les applications linéaires

**Proposition 3**

L'ensemble $\mathcal{L}(E,F)$ muni des lois usuelles est un $\mathbb{K}$ -espace vectoriel.

.Démonstration page 890.

Principe de démonstration. C'est un sous-espace vectoriel de $F^{E}$.

On en déduit immédiatement le corollaire suivant.

**Corollaire 4**

Toute combinaison linéaire d'applications linéaires est linéaire.

**Proposition 5**

Si $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$, alors $v \circ u \in \mathcal{L}(E, G)$.

.Démonstration page 890.

**Proposition 6 (Bilinéarité de la composition)**

Étant donné $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$, les applications :

$$
\begin{array}{ccc} \mathcal {L} (F, G) & \longrightarrow & \mathcal {L} (E, G) \\ w & \longmapsto & w \circ u \end{array} \qquad \text {et} \qquad \begin{array}{ccc} \mathcal {L} (E, F) & \longrightarrow & \mathcal {L} (E, G) \\ w & \longmapsto & v \circ w \end{array}
$$

sont linéaires.

Démonstration. La linéarité de la première est immédiate, celle de la seconde découle de la linéarité de v :

- pour $(w_1, w_2) \in \mathcal{L}(F, G)^2$ et $\lambda \in \mathbb{K}$, on $a$, par définition de $\lambda w_1 + w_2$ :

$$
\left(\lambda w_{1} + w_{2}\right) \circ u = \lambda w_{1} \circ u + w_{2} \circ u;
$$

- pour $(w_{1}, w_{2}) \in \mathcal{L}(E, F)^{2}$ et $\lambda \in K$, on a, par linéarité de v :

$$
v \circ (\lambda w_{1} + w_{2}) = \lambda v \circ w_{1} + v \circ w_{2}.
$$

### Terminologie

$$
\begin{array}{ccc} \mathcal {L} (F, G) \times \mathcal {L} (E, F) & \longrightarrow & \mathcal {L} (E, G) \\ (v, u) & \longmapsto & v \circ u \end{array}
$$

On dit que l'application $\mathcal{L}(F,G)\times\mathcal{L}(E,F)\quad\longrightarrow\quad\mathcal{L}(E,G)\quad\text{est bilinéaire.}$

**Proposition 7 (Inverse d'un isomorphisme)**

Si $u$ est un isomorphisme d'espaces vectoriels de $E$ dans $F$, alors sa bijection réciproque $u^{-1}$ est linéaire.

.Démonstration page 890.

Terminologie Lorsqu'il existe un isomorphisme de E dans F, on dit que les espaces vectoriels E et F sont isomorphes. Le caractère symétrique de cette terminologie est justifié par la proposition précédente.

<!-- p. 6 -->
### 3 Noyau et image d'une application linéaire

Soit $u$ une application linéaire de $E$ dans $F$.

- Si $E'$ est un sous-espace vectoriel de $E$, alors $u(E')$ est un sous-espace vectoriel de $F$.

## L3 p. 7, lignes 369-387
$$
\forall x \in E \quad u (x) = 0 \implies x = 0.
$$

<!-- p. 8 -->
### Chapitre 23. Applications linéaires

Ex. 16. Soit $(a,b,c)\in\mathbb{C}^{3}$ tel que $a\neq0$. On pose $\varphi:\quad\mathcal{C}^{2}(\mathbb{R},\mathbb{C})\quad\xrightarrow{\quad}\quad\mathcal{C}^{0}(\mathbb{R},\mathbb{C})$ $f\quad\xmap{\longmapsto}\quad af^{\prime\prime}+bf^{\prime}+cf.$

L'application $\varphi$ est linéaire en tant que combinaison linéaire d'applications linéaires et par linéarité de la dérivation. D'après les résultats du chapitre 8, l'équation différentielle linéaire à coefficients constants $ay'' + by' + cy = 0$ admet (au moins) une solution non nulle. Ainsi le noyau de $\varphi$ n'est pas réduit au vecteur nul et $\varphi$ n'est pas injective.

Ex. 17. Soit $n \in \mathbb{N}^{*}$ et $x_{1}, \ldots, x_{n}$ des éléments deux à deux distincts de $\mathbb{K}$. On pose :

$$
\begin{array}{cccc} \varphi : & \mathbb {K} [ X ] & \longrightarrow & \mathbb {K}^{n} \\ & P & \longmapsto & \big (P (x_{1}), \ldots , P (x_{n}) \big). \end{array}
$$

et l'on note $\varphi_{n}$ sa restriction à $\mathbb{IK}_{n-1}[X]$. Étant donné $a \in \mathbb{IK}$, l'application $P \mapsto P(a)$ est linéaire; par conséquent, les applications $\varphi$ et $\varphi_{n}$ sont linéaires. Déterminons leurs noyaux.

## L3 p. 19, lignes 1034-1100
le théorème précédent nous dit que, si le système est compatible, alors l'ensemble de ses solutions est un sous-espace affine de $\mathsf{IK}^p$ passant par une solution particulière et dirigé par l'ensemble des solutions du système homogène associé.

<!-- p. 20 -->
## Démonstrations

Proposition 3 Montrons que $\mathcal{L}(E,F)$ est un sous-espace vectoriel de $F^{E}$.

- On a bien évidemment $\mathcal{L}(E,F)\subset F^{E}$.

- L'application nulle est linéaire ;

- Soit $(u,v)\in\mathcal{L}(E,F)^{2}$ et $\lambda\in\mathbb{K}$. Alors, pour $(x,y)\in E^{2}$ et $\alpha\in\mathbb{K}$, on a :

$$
(\lambda u + v) (\alpha x + y) = \lambda u (\alpha x + y) + v (\alpha x + y)\tag{1}
$$

(1)

$$
= \lambda (\alpha u (x) + u (y)) + (\alpha v (x) + v (y))\tag{2}
$$

(2)

$$
= \alpha (\lambda u + v) (x) + (\lambda u + v) (y).\tag{3}
$$

(3)

Les égalités (1) et (3) proviennent de la définition de $\lambda u + v$ ; quant à l'égalité (2), elle provient de la linéarité de $u$ et de $v$.

Ainsi, $\mathcal{L}(E,F)$ est un sous-espace vectoriel du $\mathbb{K}$ -espace vectoriel $F^{E}$.

Proposition 5 Pour $(x,y)\in E^{2}$ et $\alpha\in IK$, on a :

$$
\begin{array}{r l r} (v \circ u) (\alpha x + y) & = v \big (u (\alpha x + y) \big) \\ & = v \big (\alpha u (x) + u (y) \big) & \text {(par linéarité de $u$)} \\ & = \alpha v \big (u (x) \big) + v \big (u (y) \big) & \text {(par linéarité de $v$)} \\ & = \alpha (v \circ u) (x) + (v \circ u) (y), \end{array}
$$

ce qui prouve que $v \circ u$ est linéaire.

Proposition 7 Soit u un isomorphisme de E dans F. Montrons que $u^{-1}$ est linéaire.

Soit $\lambda\in\mathbb{K}$ et $(y_{1},y_{2})\in F^{2}$. Posons $x_{1}=u^{-1}(y_{1})$ et $x_{2}=u^{-1}(y_{2})$. Alors:

$$
\begin{array}{r l} u^{-1} (\lambda y_{1} + y_{2}) & = u^{-1} \big (\lambda u (x_{1}) + u (x_{2}) \big) \\ & = u^{-1} \big (u (\lambda x_{1} + x_{2}) \big) \\ & = (u^{-1} \circ u) (\lambda x_{1} + x_{2}) \\ & = \lambda x_{1} + x_{2} \\ & = \lambda u^{-1} (y_{1}) + u^{-1} (y_{2}), \end{array}
$$

$$
\begin{array}{l} \text {(par linéarité de u)} \\ \text { (car u^{-1} \circ u = Id_{E})} \end{array}
$$

ce qui termine la démonstration.

Proposition 8

- Soit $E'$ un sous-espace vectoriel de $E$ ; par définition, on a $u(E') = \{u(x) \mid x \in E'\}$.

\* On a bien $u(E') \subset F$.

\* Puisque $0 \in E'$, on a $0 = u(0) \in u(E')$.

## L8 p. 4, lignes 8-38
$$
\forall (x, y) \in E^{2}, \forall (\lambda , \mu) \in \mathbb {K}^{2}, f (\lambda \cdot x + \mu \cdot y) = \lambda \cdot f (x) + \mu \cdot f (y).
$$

Lorsque $E = F$, on dit qu'une application linéaire $f: E \to E$ est un endomorphisme.

Notation : $\mathcal{L}(E,F)$ désigne l'ensemble des applications linéaires de $E$ vers $F$, $\mathcal{L}(E)=\mathcal{L}(E,E)$ est l'ensemble des endomorphismes de $E$.

Théorème 17.11.— Opérations algébriques sur les applications linéaires

- Toute combinaison linéaire d'applications linéaires de $E$ vers $F$ est elle-même linéaire.

- Toute composée d'applications linéaires est linéaire.

Isomorphismes d'espaces vectoriels

Définition : Soit E et F des K-espaces vectoriels. On appelle isomorphisme de E sur F toute application linéaire et bijective f de E sur F.

Lorsque $E = F$, on dit qu'un endomorphisme bijectif $f: E \to E$ est appelé un automorphisme.

Proposition 17.12.— Isomorphisme réciproque —. Soit $f$ un isomorphisme de $E$ sur $F$. Alors

$f^{-1}$ est un isomorphisme de $F$ sur $E$, appelé isomorphisme réciproque de $f$.

Définition : Soit E un espace vectoriel. L'ensemble des automorphismes de E est appelé le groupe linéaire de E. On le note GL(E).

Image et noyau d'une application linéaire

Définition : Soit $f: E \to F$ une application linéaire. On appelle

- image de $f$ le sous-ensemble de $F$, $\operatorname{Im} f = \{f(x); x \in E\} = \{y \in F \mid \exists x \in E; f(x) = y\}$ ;

## L8 p. 11, lignes 268-296
Mise en œuvre : exercice 17.9.

Exemple : nous avons déjà calculé image et noyau de l'application $f: \mathbb{R}^{3} \to \mathbb{R}^{2}$ l'application définie par : $\forall(x_{1}, x_{2}, x_{3}) \in \mathbb{R}^{3}$, $f(x_{1}, x_{2}, x_{3}) = (3x_{1} + x_{2} - x_{3}; x_{1} + x_{2} + x_{3})$.

- $\operatorname{Ker} f = \operatorname{Vect}(u) \neq \{0_{\mathbb{R}^3}\}$. Donc $f$ n'est pas injective.

- $\operatorname{Im} f = \mathbb{R}^2$, donc $f$ est surjective.

### Méthode 17.10.— Comment montrer que f est un isomorphisme

Soit $f:E\to F$ une application. Pour montrer que $f$ est un isomorphime, vous devez :

1 Montrer que $f:E\to F$ est linéaire.

② Montrer que $f:E\to F$ est bijective. Pour cela, vous pouvez :

▶ Utiliser la méthode 17.9 pour montrer que f est injective et surjective.

▶ Adopter le point de vue équations : il s'agit d'établir que pour tout vecteur $y \in F$, l'équation vectorielle $f(x) = y$ admet une unique solution dans E.

- Adopter le point de vue application réciproque et montrer qu'il existe une application $g: F \to E$ telle que $g \circ f = id_E$ et $f \circ g = id_F$.

### Exemples d'applications linéaires

Montrer qu'un endomorphisme $f: E \to E$ est une homothétie et simple. Il s'agit de démontrer l'existence d'un sclaire $\lambda \in \mathbb{K}$ tel que $\forall x \in E, f(x) = \lambda \cdot x$. On peut même se contenter de prouver que pour chaque vecteur $x$ de $E$, $f(x)$ est colinéaire à $x$.

<!-- p. 12 -->
En revanche, démontrer qu'un endomorphisme est une symétrie ou une projection et déterminer le cas échéant ses éléments caractéristiques (base et direction) nécessite plus de travail.

## L10 p. 11, lignes 361-387
Corollaire 1.

Si f est bijective, alors

$$
\operatorname{Mat} (f^{-1}) = \big (\operatorname{Mat} (f) \big)^{-1}.
$$

Exemple 4.

Soit $f:\mathbb{R}^{2}\longrightarrow\mathbb{R}^{2}$ la rotation d'angle $\theta$. Alors $f^{-1}:\mathbb{R}^{2}\longrightarrow\mathbb{R}^{2}$ est la rotation d'angle $-\theta$. On a

$$
\operatorname{Mat} (f) = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right),
$$

$$
\operatorname{Mat} (f^{-1}) = \big (\operatorname{Mat} (f) \big)^{-1} = \left( \begin{array}{cc} \cos \theta & \sin \theta \\ -\sin \theta & \cos \theta \end{array} \right) = \left( \begin{array}{cc} \cos (-\theta) & -\sin (-\theta) \\ \sin (-\theta) & \cos (-\theta) \end{array} \right).
$$

Exemple 5.

Soit $f: \mathbb{R}^{2} \longrightarrow \mathbb{R}^{2}$ la projection sur l'axe ( $Ox$ ). Alors $f$ n'est pas injective. En effet, pour $x$ fixé et tout $y \in \mathbb{R}$, $f\left(\begin{matrix} x \\ y \end{matrix}\right) = \binom{x}{0}$. L'application $f$ n'est pas non plus surjective : ceci se vérifie aisément car aucun point en-dehors de l'axe ( $Ox$ ) n'est dans l'image de $f$.

![Figure](figures/ev-dim-finie-appli-3-p11-1.jpg)

La matrice de $f$ est $\left( \begin{array}{cc}1 & 0\\ 0 & 0 \end{array} \right)$ ; elle n'est pas inversible.

## L10 p. 41, lignes 997-1110
$$
a_{n} X^{n + 1} + \dots + a_{1} X^{2} + a_{0} X = 0.
$$

<!-- p. 42 -->
Ainsi, $a_i = 0$ pour tout $i \in \{0, \ldots, n\}$ et donc $P(X) = 0$. Le noyau de $f$ est donc nul : $\text{Ker}(f) = \{0\}$. L'espace $\text{Im}(f)$ est l'ensemble des polynômes de $\mathbb{R}_{n+1}[X]$ sans terme constant : $\text{Im}(f) = \text{Vect}\left\{X, X^2, \ldots, X^{n+1}\right\}$. Conclusion : $f$ est injective, mais n'est pas surjective.

### 8.3. L'espace vectoriel $\mathcal{L}(E,F)$

Soient E et F deux K-espaces vectoriels. Remarquons tout d'abord que, similairement à l'exemple 4, l'ensemble des applications de E dans F, noté $\mathcal{F}(E,F)$, peut être muni d'une loi de composition interne + et d'une loi de composition externe, définies de la façon suivante : f, g étant deux éléments de $\mathcal{F}(E,F)$, et $\lambda$ étant un élément de K, pour tout vecteur u de E,

$$
(f + g) (u) = f (u) + g (u) \quad \text { et } \quad (\lambda \cdot f) (u) = \lambda f (u).
$$

### Proposition 10.

L'ensemble des applications linéaires entre deux $\mathbb{K}$ -espaces vectoriels $E$ et $F$, noté $\mathcal{L}(E,F)$, muni des deux lois définies précédemment, est un $\mathbb{K}$ -espace vectoriel.

Démonstration. L'ensemble $\mathcal{L}(E,F)$ est inclus dans le $\mathbb{K}$ -espace vectoriel $\mathcal{F}(E,F)$. Pour montrer que $\mathcal{L}(E,F)$ est un $\mathbb{K}$ -espace vectoriel, il suffit donc de montrer que $\mathcal{L}(E,F)$ est un sous-espace vectoriel de $\mathcal{F}(E,F)$ :

- Tout d'abord, l'application nulle appartient à $\mathcal{L}(E,F)$.

- Soient $f, g \in \mathcal{L}(E, F)$, et montrons que $f + g$ est linéaire. Pour tous vecteurs $u$ et $v$ de $E$ et pour tous scalaires $\alpha, \beta$ de $\mathbb{K}$,

$$
\begin{array}{r c l l} (f + g) (\alpha u + \beta v) & = & f (\alpha u + \beta v) + g (\alpha u + \beta v) & \text {(définition de $f + g$)} \\ & = & \alpha f (u) + \beta f (v) + \alpha g (u) + \beta g (v) & \text {(linéarité de $f$ et de $g$)} \\ & = & \alpha (f (u) + g (u)) + \beta (f (v) + g (v)) & \text {(propriétés des lois de $F$)} \\ & = & \alpha (f + g) (u) + \beta (f + g) (v) & \text {(définition de $f + g$)} \end{array}
$$

$f + g$ est donc linéaire et $\mathcal{L}(E,F)$ est stable pour l'addition.

- Soient $f \in \mathcal{L}(E, F)$, $\lambda \in \mathbb{K}$, et montrons que $\lambda f$ est linéaire.

$$
\begin{array}{r c l l} (\lambda f) (\alpha u + \beta v) & = & \lambda f (\alpha u + \beta v) & \text {(définition de \lambda f)} \\ & = & \lambda (\alpha f (u) + \beta f (v)) & \text {(linéarité de f)} \\ & = & \alpha \lambda f (u) + \beta \lambda f (v) & \text {(propriétés des lois de F)} \\ & = & \alpha (\lambda f) (u) + \beta (\lambda f) (v) & \text {(définition de \lambda f)} \end{array}
$$

$\lambda f$ est donc linéaire et $\mathcal{L}(E,F)$ est stable pour la loi externe.

$\mathcal{L}(E,F)$ est donc un sous-espace vectoriel de $\mathcal{F}(E,F)$.

En particulier, $\mathcal{L}(E)$ est un sous-espace vectoriel de $\mathcal{F}(E,E)$.

### 8.4. Composition et inverse d'applications linéaires

### Proposition 11 (Composée de deux applications linéaires).

Soient E, F, G trois K-espaces vectoriels, f une application linéaire de E dans F et g une application linéaire de F dans G. Alors g o f est une application linéaire de E dans G.

### Remarque.

En particulier, le composé de deux endomorphismes de E est un endomorphisme de E. Autrement dit, o est une loi de composition interne sur $\mathcal{L}(E)$.

<!-- p. 43 -->
Démonstration. Soient $u$ et $v$ deux vecteurs de $E$, et $\alpha$ et $\beta$ deux éléments de $\mathbb{K}$. Alors :

$$
\begin{array}{r c l l} (g \circ f) (\alpha u + \beta v) & = & g (f (\alpha u + \beta v)) & \text {(définition de g \circ f)} \\ & = & g (\alpha f (u) + \beta f (v)) & \text {(linéarité de f)} \\ & = & \alpha g (f (u)) + \beta g (f (v)) & \text {(linéarité de g)} \\ & = & \alpha (g \circ f) (u) + \beta (g \circ f) (v) & \text {(définition de g \circ f)} \end{array}
$$

La composition des applications linéaires se comporte bien :

$$
g \circ (f_{1} + f_{2}) = g \circ f_{1} + g \circ f_{2} \quad (g_{1} + g_{2}) \circ f = g_{1} \circ f + g_{2} \circ f \quad (\lambda g) \circ f = g \circ (\lambda f) = \lambda (g \circ f)
$$

### Vocabulaire.

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels.

- Une application linéaire bijective de $E$ sur $F$ est appelée isomorphisme d'espaces vectoriels. Les deux espaces vectoriels $E$ et $F$ sont alors dits isomorphes.

- Un endomorphisme bijectif de $E$ (c'est-à-dire une application linéaire bijective de $E$ dans $E$ ) est appelé automorphisme de $E$. L'ensemble des automorphismes de $E$ est noté $GL(E)$.

Proposition 12 (Linéarité de l'application réciproque d'un isomorphisme).

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. Si $f$ est un isomorphisme de $E$ sur $F$, alors $f^{-1}$ est un isomorphisme de $F$ sur $E$.

Démonstration. Comme $f$ est une application bijective de $E$ sur $F$, alors $f^{-1}$ est une application bijective de $F$ sur $E$. Il reste donc à prouver que $f^{-1}$ est bien linéaire. Soient $u'$ et $v'$ deux vecteurs de $F$ et soient $\alpha$ et $\beta$ deux éléments de $\mathbb{K}$. On pose $f^{-1}(u') = u$ et $f^{-1}(v') = v$, et on a alors $f(u) = u'$ et $f(v) = v'$. Comme $f$ est linéaire, on a

$$
f^{-1} (\alpha u^{\prime} + \beta v^{\prime}) = f^{-1} (\alpha f (u) + \beta f (v)) = f^{-1} (f (\alpha u + \beta v)) = \alpha u + \beta v
$$

car $f^{-1} \circ f = \text{id}_E$ (où $\text{id}_E$ désigne l'application identité de $E$ dans $E$ ). Ainsi

$$
f^{-1} (\alpha u^{\prime} + \beta v^{\prime}) = \alpha f^{-1} (u^{\prime}) + \beta f^{-1} (v^{\prime}),
$$

et $f^{-1}$ est donc linéaire.

### Exemple 32.

Soit $f: \mathbb{R}^2 \to \mathbb{R}^2$ définie par $f(x, y) = (2x + 3y, x + y)$. Il est facile de prouver que $f$ est linéaire. Pour prouver que $f$ est bijective, on pourrait calculer son noyau et son image. Mais ici nous allons calculer directement son inverse : on cherche à résoudre $f(x, y) = (x', y')$. Cela correspond à l'équation $(2x + 3y, x + y) = (x', y')$ qui est un système linéaire à deux équations et deux inconnues. On trouve $(x, y) = (-x' + 3y', x' - 2y')$. On pose donc $f^{-1}(x', y') = (-x' + 3y', x' - 2y')$. On vérifie aisément que $f^{-1}$ est l'inverse de $f$, et on remarque que $f^{-1}$ est une application linéaire.

### Exemple 33.

Plus généralement, soit $f: \mathbb{R}^{n} \to \mathbb{R}^{n}$ l'application linéaire définie par $f(X) = AX$ (où $A$ est une matrice de $M_{n}(\mathbb{R})$ ). Si la matrice $A$ est inversible, alors $f^{-1}$ est une application linéaire bijective et est définie par $f^{-1}(X) = A^{-1}X$.

Dans l'exemple précédent,

$$
X = \binom{x}{y} \qquad A = \left( \begin{array}{cc} 2 & 3 \\ 1 & 1 \end{array} \right) \qquad A^{-1} = \left( \begin{array}{cc} - 1 & 3 \\ 1 & -2 \end{array} \right).
$$

### Mini-exercices.

1. Soit $f: \mathbb{R}^3 \to \mathbb{R}^3$ définie par $f(x, y, z) = (-x, y + z, 2z)$. Montrer que $f$ est une application linéaire. Calculer $\operatorname{Ker}(f)$ et $\operatorname{Im}(f)$. $f$ admet-elle un inverse? Même question avec $f(x, y, z) = (x - y, x + y, y)$.

<!-- p. 44 -->
