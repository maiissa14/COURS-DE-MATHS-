# Dossier de la partie V

## Plan

I. Applications linéaires : définition et exemples
II. Opérations et isomorphismes
III. Noyau, image et équations linéaires
IV. Applications linéaires et familles de vecteurs
V. Endomorphismes
  A. L'ensemble des endomorphismes
    1. Opérations
    2. Itérés
    3. Endomorphismes nilpotents
  B. Groupe linéaire
    1. Automorphismes
    2. Puissances
  C. Homothéties
    1. Définition et propriétés
    2. Reconnaître une homothétie
VI. Projecteurs et symétries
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

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C ; familles et bases finies, sauf dans R150 et R253 (base infinie, hors programme) |
| D2 | toutes | - | dimension, rang, matrice d'une application, noyau et image d'une matrice : autres chapitres, ne pas les utiliser, même dans une preuve ou une remarque. « Espace de dimension 1 » devient « droite vectorielle » |
| D3 | toutes | - | le chapitre Espaces vectoriels vient avant : sous-espaces, Vect, familles libres et génératrices, bases, supplémentaires et sous-espaces affines sont connus. X donne AX et l'inverse d'une matrice sont connus aussi |
| D17 | V | R164, R176 | mots anneau et algèbre seulement dans ces deux notions ; GL(E) : vérifier les propriétés (stabilité, identité, réciproque) sans la définition d'un groupe |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-appli-3-p10-2.jpg | X = (1,0), f(X) = (0,1), g(X), f∘g(X), g∘f(X), droite y = x et deux angles π/3 | R161 |
| ev-dim-finie-appli-3-p37-1.jpg | deux dessins : u et -u ; u et λu | R183 |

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
| R155 | Combinaisons linéaires et composées d'endomorphismes | proposition + preuve | L1:l392-400,L10:l1039,L10:l1047-1049 | V.A.1 | garder L1 |
| R156 | L'identité est élément neutre pour la composition | propriété | L1:l404-410 | V.A.1 | garder L1 |
| R157 | La composition n'est pas commutative en général | remarque | L1:l413,L3:l413 | V.A.1 | garder L1 |
| R158 | Endomorphismes qui commutent | définition | L1:l439 | V.A.1 | garder L1 |
| R159 | r(x,y) = (-y,x) et s(x,y) = (y,x) ne commutent pas | exemple | L1:l415-435,L3:l415-430 | V.A.1 | garder L1 |
| R160 | Réflexion et rotation d'angle π/3 ne commutent pas | exemple | L10:l326-334,l339-351 | V.A.1 | à compléter : images de (1, 0) en coordonnées, sans matrice d'application |
| R161 | Images de (1, 0) par f, g, f∘g et g∘f | figure | L10:l336 | V.A.1 | garder L10 |
| R162 | Dérivation et multiplication par X ne commutent pas | exemple | L2:l210 | V.A.1 | garder L2 |
| R163 | Notation vu pour la composée v∘u | remarque | L2:l195 | V.A.1 | garder L2 |
| R164 | Anneau et algèbre des endomorphismes | proposition + preuve | L2:l187-193,L2:l208,L3:l399,L3:l401-411 | V.A.1 | HP PT/PTSI |
| R165 | Itérés d'un endomorphisme | définition | L1:l441-447,L2:l197,L3:l432 | V.A.2 | garder L1 |
| R166 | Règles de calcul sur les itérés | propriété | L1:l449-453 | V.A.2 | garder L1 |
| R167 | Formule du binôme pour deux endomorphismes qui commutent | proposition + preuve | L1:l455-463,L1:l465,L2:l199-205 | V.A.2 | à compléter : preuve par récurrence avec la bilinéarité et u∘v = v∘u |
| R168 | Factorisation de u^n - v^n pour deux endomorphismes qui commutent | proposition + preuve | L1:l467-473,L1:l475,L2:l199-205 | V.A.2 | à compléter : preuve par développement et télescopage |
| R169 | Vérifier que u et v commutent avant d'utiliser ces formules | mise en garde | L1:l477,L2:l199-205 | V.A.2 | mixte |
| R170 | Endomorphisme nilpotent, indice de nilpotence | définition | L2:l212 | V.A.3 | garder L2 |
| R171 | La dérivation sur K_n[X] est nilpotente d'indice n+1 | exemple | L2:l214-216 | V.A.3 | garder L2 |
| R172 | Groupe linéaire GL(E) | définition | L1:l482-484,L2:l100-104,L3:l434-442,L8:l32,L10:l1070 | V.B.1 | mixte |
| R173 | L'identité est un automorphisme | exemple | L1:l486-488 | V.B.1 | garder L1 |
| R174 | Réciproque d'un automorphisme | proposition + preuve | L1:l490-496 | V.B.1 | garder L1 |
| R175 | Composée de deux automorphismes | proposition + preuve | L1:l498-504 | V.B.1 | garder L1 |
| R176 | GL(E) est le groupe des inversibles de l'anneau L(E) | preuve | L2:l187-193,L3:l444 | V.B.1 | HP PT/PTSI |
| R177 | Puissances d'un automorphisme | proposition | L1:l506-510 | V.B.2 | à compléter : récurrence |
| R178 | Puissances négatives et règles de calcul dans Z | définition | L1:l512-516,L3:l432 | V.B.2 | garder L1 |
| R179 | Homothétie de rapport λ | définition | L1:l520-524,L2:l32-34,L3:l448-452,L8:l68-76,L10:l702-710 | V.C.1 | mixte |
| R180 | Une homothétie est linéaire | preuve | L2:l32-34,L10:l720-724 | V.C.1 | garder L10 |
| R181 | Cas particuliers λ = 1, λ = 0, λ = -1 | remarque | L10:l712-718 | V.C.1 | garder L10 |
| R182 | Symétrie centrale par rapport à 0_E | exemple | L10:l687-697 | V.C.1 | garder L10 |
| R183 | Symétrie centrale et homothétie | figure | L10:l700 | V.C.1 | garder L10 |
| R184 | Une homothétie commute avec tout endomorphisme | propriété | L1:l528,L3:l456 | V.C.1 | à compléter : calcul en une ligne |
| R185 | Réciproque d'une homothétie de rapport non nul | propriété | L1:l530,L3:l458,L8:l68-76 | V.C.1 | mixte |
| R186 | Si u(x) est colinéaire à x pour tout x, alors u est une homothétie | propriété | L8:l290-292 | V.C.2 | à compléter : preuve avec x et y non colinéaires puis colinéaires, et rapport commun |

# Extraits des sources

## L1 p. 8, lignes 384-538
- Un polynôme $P$ appartient au noyau de $\varphi$ si, et seulement s'il admet chaque $x_{i}$ pour racine. Comme ce sont des scalaires distincts deux à deux, cela revient à dire que $P$ est divisible par $A = \prod_{i=1}^{n}(X - x_{i})$. Ainsi $\operatorname{Ker} \varphi = \left\{AQ \mid Q \in \mathbb{K}[X]\right\}$.

### II Endomorphismes

### 1 L'ensemble des endomorphismes

Rappelons que l'on note $\mathcal{L}(E)$ l'ensemble des endomorphismes de $E$. Cet ensemble est stable par combinaison linéaire et par composition :

Proposition 10

- Toute combinaison linéaire d'endomorphismes de $E$ est un endomorphisme $E$.

- La composée de deux endomorphismes de $E$ est un endomorphisme de $E$.

Démonstration. C'est une conséquence immédiate du corollaire 4 de la page 785 et de la proposition 5 de la page 785.

### Remarques

- L'application $\mathrm{Id}_E$ est un endomorphisme de $E$ et l'on a :

$$
\forall u \in \mathcal {L} (E) \quad u \circ \operatorname{Id}_{E} = \operatorname{Id}_{E} \circ u = u.
$$

On dit que l'endomorphisme $Id_{E}$ est élément neutre de $\mathcal{L}(E)$ pour la composition.

<!-- p. 9 -->
- La composée de deux endomorphismes $u$ et $v$ de $E$ est un endomorphisme mais $u \circ v \neq v \circ u$ en général comme le montre l'exemple suivant.

Ex. 19. Soit r et s les deux applications de $IR^{2}$ dans $IR^{2}$ définies par :

$$
\forall (x, y) \in \mathbb {R}^{2} \quad s ((x, y)) = (y, x) \quad \text { et } \quad r ((x, y)) = (-y, x).
$$

On a montré dans l'exemple 4 de la page 784 que $s$ appartient à $\mathcal{L}(\mathbb{R}^{2})$. On montre de même que $r$ appartient à $\mathcal{L}(\mathbb{R}^{2})$.

De plus, pour tout $(x,y)\in\mathbb{R}^{2}$, on a :

$$
(r \circ s) ((x, y)) = r (s ((x, y))) = r ((y, x)) = (-x, y),
$$

$$
(s \circ r) ((x, y)) = s (r ((x, y))) = s ((-y, x)) = (x,-y).
$$

On a donc $(r \circ s)\big((1,1)\big) \neq (s \circ r)\big((1,1)\big)$ et ainsi $r \circ s \neq s \circ r$.

Terminologie On dit que deux endomorphismes u et v commutent si $u \circ v = v \circ u$.

Itérés d'un endomorphisme Pour $u \in \mathcal{L}(E)$ et $k \in \mathbb{N}$, l'itéré $k$ -ième de $u$ pour la composition, noté $u^k$, est l'endomorphisme :

$$
u^{k} = \underbrace {u \circ \cdots \circ u}_{k \text {fois}}
$$

avec la convention $u^0 = \mathrm{Id}_E$.

On a naturellement les propriétés calculatoires suivantes :

$$
\forall (p, q) \in \mathbb {N}^{2} \quad u^{p + q} = u^{p} \circ u^{q} \quad \text { et } \quad (u^{p})^{q} = u^{p q}.
$$

De façon analogue aux puissances de matrices, on dispose de deux formules pour des endomorphismes qui commutent.

**Proposition 11 (Formule du binôme)**

Soit $(u,v)\in \mathcal{L}(E)^2$. Si $u\circ v = v\circ u$ alors, pour tout $n\in \mathbb{N}$, on a :

$$
(u + v)^{n} = \sum_{k = 0}^{n} {\binom {n} {k}} u^{k} \circ v^{n - k}.
$$

Démonstration. Analogue à celle faite dans le cas des nombres réels (cf. page 112).

Proposition 12 (Factorisation de $u^n - v^n$ ) \_\_\_\_

Soit $(u,v)\in \mathcal{L}(E)^2$. Si $u\circ v = v\circ u$ alors, pour tout $n\in \mathbb{N}^*$, on a :

$$
u^{n} - v^{n} = (u - v) \circ \sum_{k = 0}^{n - 1} u^{k} \circ v^{n - 1 - k}.
$$

Démonstration. Analogue à celle faite dans le cas des nombres réels (cf. page 105).

Attention La composition étant non commutative, il est indispensable, avant d'appliquer les formules des propositions 11 et 12, de vérifier que u et v commutent.

<!-- p. 10 -->
### 2 Groupe linéaire

**Définition 3**

On appelle groupe linéaire de E, et l'on note $\mathcal{GL}(E)$, l'ensemble des automorphismes de E, c'est-à-dire l'ensemble des endomorphismes bijectifs de E.

Ex. 20. On a $\operatorname{Id}_E \in \mathcal{GL}(E)$.

**Ex. 20.** On a $\mathrm{Id}_E \in \mathcal{GL}(E)$.

**Proposition 13**

$$
\text { Si } u \in \mathcal {G L} (E), \text { alors } u^{-1} \in \mathcal {G L} (E).
$$

Démonstration. C'est une conséquence immédiate de la proposition 7 de la page 786.

**Proposition 14**

$$
\operatorname{Si} (u, v) \in \mathcal {G L} (E)^{2} \text { alors } u \circ v \in \mathcal {G L} (E) \text { et } (u \circ v)^{-1} = v^{-1} \circ u^{-1}.
$$

Démonstration. Immédiat car la composée de deux endomorphismes est un endomorphisme et la composée de deux bijections est une bijection.

Une récurrence immédiate permet alors d'obtenir le résultat suivant.

**Proposition 15**

Si $u \in \mathcal{GL}(E)$ alors, pour tout $k \in \mathbb{N}$, on a $u^k \in \mathcal{GL}(E)$ et $(u^k)^{-1} = (u^{-1})^k$.

Notation Pour $u \in \mathcal{GL}(E)$ et $k \in \mathbb{N}$, l'automorphisme $(u^k)^{-1}$ est noté $u^{-k}$. Les propriétés calculatoires vues à la page 789 s'étendent alors pour tout couple d'entiers relatifs :

$$
\forall (p, q) \in \mathbb {Z}^{2} u^{p + q} = u^{p} \circ u^{q} \text {et} (u^{p})^{q} = u^{p q}.
$$

### 3 Endomorphismes remarquables

### Homothéties

**Définition 4**

Soit $\lambda\in\mathbb{K}$. L'endomorphisme $\lambda$ Id $_{E}$ est appelée homothétie de rapport $\lambda$.

### Remarques

- Une homothétie commute avec tout endomorphisme.

- Si $\lambda \neq 0$ alors l'homothétie de rapport $\lambda$ est un automorphisme dont la réciproque est l'homothétie de rapport $\frac{1}{\lambda}$.

<!-- p. 11 -->
### Projecteurs ou projections

**Définition 5**

Soit $F_{1}$ et $F_{2}$ deux sous-espaces vectoriels supplémentaires de $E$. L'application :

## L2 p. 1, lignes 24-42
Toute application linéaire $f \in \mathcal{L}(E, F)$ est un morphisme de groupes additifs, donc : $f(0_E) = 0_F$.

Ensuite, si $A$ est un sous-espace vectoriel de $E$, l'application restreinte $f|_{A}$ est elle aussi linéaire. En effet, s'il est vrai que $f(\lambda x + \mu y) = \lambda f(x) + \mu f(y)$ pour tous $x, y \in E$ et $\lambda, \mu \in \mathbb{K}$, c'est a fortiori vrai pour tous $x, y \in A$.

Enfin, pour vérifier que $f$ est linéaire, il est suffisant de vérifier que $f(\lambda x + y) = \lambda f(x) + f(y)$ pour tous $x, y \in E$ et $\lambda \in \mathbb{K}$ — un seul scalaire, donc. Dans ce cas, en effet: $f(\lambda x) = f(\lambda x + 0_E) = \lambda f(x) + f(0_E) = \lambda f(x) + 0_F = \lambda f(x)$ pour tous $x, y \in E$ et $\lambda, \mu \in \mathbb{K}$, donc $f(\lambda x + \mu y) = f(\lambda x) + f(\mu y) = \lambda f(x) + \mu f(y)$.

Définition (Morphisme d'algèbres) Soient $A$ et $B$ deux $\mathbb{K}$ -algèbres. On appelle morphisme d'algèbres de $A$ dans $B$ toute application $f: A \longrightarrow B$ qui est à la fois un morphisme d'anneaux et linéaire.

Définition (Homothétie) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $\lambda \in \mathbb{K}$. L'application $\lambda \operatorname{Id}_E$ est un endomorphisme de $E$ appelé l'homothétie de $E$ de rapport $\lambda$. En particulier, $\operatorname{Id}_E \in \mathcal{L}(E)$.

Démonstration Pour tous $x, y \in E$ et $\alpha \in \mathbb{K}$ : $(\lambda \operatorname{Id}_E)(\alpha x + y) = \lambda (\alpha x + y) = \alpha (\lambda \operatorname{Id}_E)(x) + (\lambda \operatorname{Id}_E)(y)$.

Exemple Pour tout K-espace vectoriel E de dimension 1, $\mathcal{L}(E)$ est l'ensemble des homothéties $\lambda$ $Id_{E}$, $\lambda$ décrivant K. En particulier, les endomorphismes du R-espace vectoriel R sont exactement les fonctions qu'on appelait linéaires au lycée!

Démonstration Fixons $e \in E$ non nul. Par hypothèse, $E = \operatorname{Vect}(e)$. En particulier, $f(e) = \lambda e$ pour un certain $\lambda \in \mathbb{K}$. À présent, soit $f \in \mathcal{L}(E)$. Pour tout $x \in E$, $x = ae$ pour un certain $a \in \mathbb{K}$, donc $f(x) = af(e) = \lambda ae = \lambda x$, ce qui montre bien que $f = \lambda \operatorname{Id}_E$.

Exemple L'application $(x,y)\stackrel{f}{\longmapsto}(x,x+y,x-2y)$ est linéaire de $R^{2}$ dans $R^{3}$.

Démonstration Pour tous $(x, y)$, $(x', y') \in \mathbb{R}^{2}$ et $\lambda \in R$ :

## L2 p. 2, lignes 92-112
Exemple

- Les formes coordonnées de $\mathbb{R}^n$ pour sa base canonique sont, dans cet ordre, les applications $(x_1,\ldots ,x_n)\longmapsto x_1$, $(x_{1},\ldots ,x_{n})\longmapsto x_{2},\ldots ,(x_{1},\ldots ,x_{n})\longmapsto x_{n}$.

- Les formes coordonnées de $\mathbb{R}_n[X]$ pour sa base canonique sont, dans cet ordre, les applications $P \longmapsto a_0$, $P \longmapsto a_1$, ..., $P \longmapsto a_n$ si on note $a_0, \ldots, a_n$ les coefficients de $P: P = a_nX^n + \ldots + a_1X + a_0$.

<!-- p. 3 -->
Définition (Isomorphisme, espaces vectoriels isomorphes) Soient E et F deux K-espaces vectoriels.

- Isomorphisme linéaire : On appelle isomorphisme (linéaire) de E sur F toute application linéaire bijective de E sur F.

Si $E = F$, on parle plutôt d'automorphisme (linéaire) de $E$. L'ensemble des automorphismes de $E$ est noté $\mathrm{GL}(E)$ et appelé le groupe linéaire de $E$.

- Espaces vectoriels isomorphes : On dit que $F$ est isomorphe à $E$ (en tant qu'espace vectoriel) s'il existe un isomorphisme (linéaire) de $E$ sur $F$.

Le fait que deux espaces vectoriels soient isomorphes signifie qu'à défaut d'être identiques au sens propre, ils le sont d'un point de vue vectoriel. Tout isomorphisme entre eux est comme un dictionnaire parfait pour passer de l'un à l'autre. Toute propriété vectorielle — i.e. que l'on peut exprimer en termes de combinaisons linéaires — de l'un des espaces a son analogue dans l'autre espace. Nous verrons bientôt que les isomorphismes préservent la dimension.

L'application linéaire $(a, b, c) \stackrel{\varphi}{\longrightarrow} a + bX + cX^2$ est par exemple un isomorphisme de $\mathbb{R}^3$ dans $\mathbb{R}_2[X]$. Cet isomorphisme « géométrise » $\mathbb{R}_2[X]$ en en faisant une sorte de copie parfaite de $\mathbb{R}^3$. La coplanarité des vecteurs $(0, 1, 0)$, $(0, 0, 1)$ et $\left(0, 1, \frac{1}{2}\right)$ se traduit dans $\mathbb{R}_2[X]$ par celle des vecteurs $X$, $X^2$ et $X + \frac{X^2}{2}$.

![Figure](figures/appli-5-p3-1.jpg)

## L2 p. 4, lignes 179-224
Observons à présent que pour tous $f, f' \in \mathcal{L}(E, F)$ et $g, g' \in \mathcal{L}(F, G)$ :

$$
g \circ (f + f^{\prime}) = (g \circ f) + (g \circ f^{\prime}) \quad \text { et } \quad (g + g^{\prime}) \circ f = (g \circ f) + (g^{\prime} \circ f).
$$

Attention cependant! La relation $(g + g') \circ f = (g \circ f) + (g' \circ f)$ est vraie en toute généralité sans linéarité alors que la relation $g \circ (f + f') = (g \circ f) + (g \circ f')$ requiert à tout prix la linéarité de g. Faites l'effort de vous en convaincre.

L'énoncé qui suit repose essentiellement sur la stabilité de $\mathcal{L}(E)$ par composition, i.e. sur le fait que la composition est une loi interne sur $\mathcal{L}(E)$.

Théorème (Algèbre $\mathcal{L}(E)$) Soit $E$ un $\mathbb{K}$-espace vectoriel.

- Le quadruplet $(\mathcal{L}(E), +, \cdot, \circ)$ est une $\mathbb{K}$-algèbre d'élément neutre multiplicatif $1_{\mathcal{L}(E)} = \mathrm{Id}_E$, non commutative en général.

- $\mathrm{GL}(E)$ est le groupe des inversibles de l'anneau $\mathcal{L}(E): \quad \mathrm{U}(\mathcal{L}(E)) = \mathrm{GL}(E)$.

On omet souvent de noter le symbole $\circ$ de composition en notant $gf$ à la place de $g \circ f$ pour tous $f, g \in \mathcal{L}(E)$.

La loi produit de $\mathcal{L}(E)$ est la composition. Pour tous $f \in \mathcal{L}(E)$ et $n \in \mathbb{N}$, $f^n$ désigne donc $\mathrm{Id}_E$ si $n = 0$ et $f \circ \ldots \circ f$ ( $n$ termes) si $n \geqslant 1$. On définit ensuite les polynômes en $f$ de la même manière qu'on a défini les polynômes en $A$ pour une matrice carrée $A$. L'ensemble des polynômes en $f$ est noté $\mathbb{K}[f]$.

Comme dans tout anneau, deux formules importantes sont vraies dans $\mathcal{L}(E)$ :

$$
(f + g)^{n} = \sum_{k = 0}^{n} \binom {n} {k} f^{k} g^{n - k} \quad (\text {formule du binôme}) \qquad \text {et} \qquad f^{n} - g^{n} = (f - g) \sum_{k = 0}^{n - 1} f^{k} g^{n - k - 1}
$$

pour tous $f, g \in \mathcal{L}(E)$ QUI COMMUTENT. Il est essentiel que $f$ et $g$ commutent. Pour montrer que $(f + g)(f - g) = f^2 - g^2$ par exemple, il faut pouvoir simplifier $fg$ avec $gf$.

<!-- p. 5 -->
Démonstration Pour commencer, $\mathcal{L}(E)$ est un $\mathbb{K}$ -espace vectoriel comme on vient de le voir. Ensuite, la composition est une loi interne sur $\mathcal{L}(E)$ car $\mathcal{L}(E)$ est stable par composition. Cette loi est associative et admet $\mathrm{Id}_E$, qui est linéaire, pour élément neutre. Pour finir, la composition est distributive sur l'addition comme on l'a observé juste avant et $(\lambda \cdot g) \circ f = g \circ (\lambda \cdot f) = \lambda \cdot (g \circ f)$ pour tous $f, g \in \mathcal{L}(E)$ et $\lambda \in \mathbb{K}$.

Exemple Les endomorphismes $P \stackrel{D}{\longmapsto} P'$ et $P \stackrel{M}{\longmapsto} XP$ de $\mathbb{K}[X]$ ne commutent pas, donc l'anneau $\mathcal{L}(\mathbb{K}[X])$ n'est pas commutatif. Par exemple, $D \circ M(X) = 2X$ alors que $M \circ D(X) = X$.

Définition (Endomorphisme nilpotent) Soit $E$ un $\mathbb{K}$ -espace vectoriel et $f \in \mathcal{L}(E)$. On dit que $f$ est nilpotent si $f^p = 0_{\mathcal{L}(E)}$ pour un certain $p \in \mathbb{N}^*$. Le plus petit entier $p$ pour laquelle cette relation est vraie est appelé l'indice de nilpotence de $f$.

Exemple Pour tout $n \in \mathbb{N}$, l'endomorphisme $P \xrightarrow{D} P'$ de $\mathbb{K}_n[X]$ est nilpotent d'indice $n + 1$.

Démonstration Pour tout $P \in \mathbb{K}_{n}[X]$ : $P^{(n+1)} = 0$, donc $D^{n+1} = 0_{\mathscr{L}(\mathbb{K}_{n}[X])}$, donc D est nilpotent d'indice au plus $n + 1$. L'égalité $(X^{n})^{(n)} = n!$ montre cependant que $D^{n} \neq 0_{\mathscr{L}(\mathbb{K}_{n}[X])}$, donc D est d'indice $n + 1$ (exactement).

### 1.3 IMAGE D'UN SOUS-ESPACE VECTORIEL

Théorème (Image d'un sous-espace vectoriel par une application linéaire) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$. Pour tout sous-espace vectoriel $A$ de $E$, l'image $f(A)$ de $A$ par $f$ est un sous-espace vectoriel de $F$.

En particulier, l'image $\operatorname{Im} f = f(E)$ est un sous-espace vectoriel de $F$ et $f$ est surjective de $E$ sur $F$ si et seulement si $\operatorname{Im} f = F$.

Démonstration Pour commencer, $f(A) \subset F$ et $0_F = f(0_E) \in f(A)$ car $0_E \in A$. Ensuite, pour la stabilité par combinaison linéaire, soient $y, y' \in f(A)$ et $\lambda \in \mathbb{K}$, disons $y = f(a)$ et $y' = f(a')$ pour certains $a, a' \in A$. Par linéarité de $f$, $\lambda y + y' = \lambda f(a) + f(a') = f(\lambda a + a')$ avec $\lambda a + a' \in A$ car $A$ est un sous-espace vectoriel de $E$, donc $\lambda y + y' \in f(A)$.

## L3 p. 8, lignes 391-466
- Un polynôme $P$ appartient au noyau de $\varphi$ si, et seulement s'il admet chaque $x_{i}$ pour racine. Comme ce sont des scalaires distincts deux à deux, cela revient à dire que $P$ est divisible par $A = \prod_{i=1}^{n}(X - x_{i})$. Ainsi $\operatorname{Ker} \varphi = \left\{AQ \mid Q \in \mathbb{K}[X]\right\}$.

### II Endomorphismes

### 1 L'anneau des endomorphismes

Proposition 10 (Anneau $\mathcal{L}(E)$ des endomorphismes) L'ensemble $(\mathcal{L}(E), +, \circ)$ est un anneau.

### Démonstration.

- L'ensemble $\mathcal{L}(E)$ est un espace vectoriel (proposition 3 de la page 875) donc un groupe commutatif pour l'addition.

- Il est stable pour la composition des applications (proposition 5 de la page 875).

- Il contient l'application $\mathrm{Id}_E$ qui est élément neutre pour la loi $\circ$.

- La composition des applications est associative, donc celle des applications linéaires l'est a fortiori.

- La distributivité de $\circ$ par rapport à + provient de la bilinéarité de la composition dans $\mathcal{L}(E)$ (proposition 6 de la page 875).

Remarque Cet anneau est en général non commutatif comme le montre l'exemple 18.

Ex. 18. Soit r et s les deux applications de $IR^{2}$ dans $IR^{2}$ définies par :

$$
\forall (x, y) \in \mathbb {R}^{2} \quad s (x, y) = (y, x) \qquad \text { et } \qquad r (x, y) = (-y, x).
$$

On a montré dans l'exemple 4 de la page 874 que $s$ appartient à $\mathcal{L}(\mathbb{R}^{2})$. On montre de même que $r$ appartient à $\mathcal{L}(\mathbb{R}^{2})$.

<!-- p. 9 -->
De plus, pour tout $(x,y)\in\mathbb{R}^{2}$, on a :

$$
\begin{array}{l} (r \circ s) (x, y) = r (s (x, y)) = r (y, x) = (-x, y), \\ (s \circ r) (x, y) = s (r (x, y)) = s (-y, x) = (x,-y). \end{array}
$$

Les applications $r \circ s$ et $s \circ r$ sont donc différentes puisque $(r \circ s)(1,1) \neq (s \circ r)(1,1)$.

Itérés d'un endomorphisme Soit $u \in \mathcal{L}(E)$. Comme dans tout anneau, pour tout $k \in IN$, on note $u^{k}$ l'itéré k-ième de u pour la composition. Lorsque u est bijectif, donc inversible pour la composition, alors pour tout $k \in IN$, l'endomorphisme $u^{k}$ est inversible et son inverse se note $u^{-k}$.

### Groupe linéaire

$$
\mathcal {G L} (E)
$$

**Proposition 11 (Groupe $\mathcal{GL}(E)$ des automorphismes)**

L'ensemble des automorphismes de $E$, que l'on note $\mathcal{GL}(E)$, muni de la composition, est un groupe. On l'appelle le groupe linéaire de $E$.

Démonstration. C'est le groupe des unités de l'anneau $\mathcal{L}(E)$.

### 2 Endomorphismes remarquables Homothéties

**Définition 3**

Soit $\lambda\in\mathbb{K}$. L'endomorphisme $\lambda$ Id $_{E}$ est appelée homothétie de rapport $\lambda$.

### Remarques

- Une homothétie commute avec tout endomorphisme.

- Si $\lambda \neq 0$ alors l'homothétie de rapport $\lambda$ est un automorphisme dont la réciproque est l'homothétie de rapport $\frac{1}{\lambda}$.

### Projecteurs ou projections

**Définition 4**

Étant donné $F_{1}$ et $F_{2}$ deux sous-espaces vectoriels supplémentaires de E, l'application :

$$

## L8 p. 4, lignes 24-40
Définition : Soit E et F des K-espaces vectoriels. On appelle isomorphisme de E sur F toute application linéaire et bijective f de E sur F.

Lorsque $E = F$, on dit qu'un endomorphisme bijectif $f: E \to E$ est appelé un automorphisme.

Proposition 17.12.— Isomorphisme réciproque —. Soit $f$ un isomorphisme de $E$ sur $F$. Alors

$f^{-1}$ est un isomorphisme de $F$ sur $E$, appelé isomorphisme réciproque de $f$.

Définition : Soit E un espace vectoriel. L'ensemble des automorphismes de E est appelé le groupe linéaire de E. On le note GL(E).

Image et noyau d'une application linéaire

Définition : Soit $f: E \to F$ une application linéaire. On appelle

- image de $f$ le sous-ensemble de $F$, $\operatorname{Im} f = \{f(x); x \in E\} = \{y \in F \mid \exists x \in E; f(x) = y\}$ ;

- noyau de $f$ le sous-ensemble de $E$, $\operatorname{Ker} f = \{x \in E \mid f(x) = 0_F\}$.

## L8 p. 5, lignes 60-84
- La projection (ou projecteur) de $E$ sur $F$ parallèlement à $G$ est l'application, notée $p: E \to E$ définie par :

Pour tout $x \in E$ tel que $x = x_F + x_G$, $p(x) = x_F$.

La projection $p$ est un endomorphisme de $E$ qui vérifie

### Projecteurs, symétries, homothéties

Parmi les endomorphismes de $E$ certains sont de nature plus géométrique.

Proposition-Définition 17.15.— Soit E est un K-espace vectoriel,  $\lambda \in K$  un scalaire.

L'homothétie de rapport  $\lambda$  est l'application  $h : E \to E$  définie par :

Pour tout vecteur x de E,  $h(x) = \lambda \cdot x$.

Si  $\lambda \neq 0$, l'homothétie h est un automorphisme de E. Son automorphisme réciproque est l'homothétie de rapport  $\frac{1}{\lambda}$.

Proposition-Définition 17.16.— Soit E est un K-espace vectoriel. Soit F et G deux sous-espaces vectoriels supplémentaires de E, de sorte que tout vecteur  $x \in E$  se décompose, de manière unique, sous la forme  $x = x_{F} + x_{G}$, avec  $x_{F} \in F$  et  $x_{G} \in G$.

$$
p \circ p = p.
$$

- La symétrie de $E$ par rapport à $F$ parallèlement à $G$ est l'application, notée $s:E\to E$ définie par :

## L8 p. 11, lignes 282-300
② Montrer que $f:E\to F$ est bijective. Pour cela, vous pouvez :

▶ Utiliser la méthode 17.9 pour montrer que f est injective et surjective.

▶ Adopter le point de vue équations : il s'agit d'établir que pour tout vecteur $y \in F$, l'équation vectorielle $f(x) = y$ admet une unique solution dans E.

- Adopter le point de vue application réciproque et montrer qu'il existe une application $g: F \to E$ telle que $g \circ f = id_E$ et $f \circ g = id_F$.

### Exemples d'applications linéaires

Montrer qu'un endomorphisme $f: E \to E$ est une homothétie et simple. Il s'agit de démontrer l'existence d'un sclaire $\lambda \in \mathbb{K}$ tel que $\forall x \in E, f(x) = \lambda \cdot x$. On peut même se contenter de prouver que pour chaque vecteur $x$ de $E$, $f(x)$ est colinéaire à $x$.

<!-- p. 12 -->
En revanche, démontrer qu'un endomorphisme est une symétrie ou une projection et déterminer le cas échéant ses éléments caractéristiques (base et direction) nécessite plus de travail.

☐ Méthode 17.11.— Comment caractériser une symétrie

Soit f dans $\mathcal{L}(E)$ un endomorphisme de E.

## L10 p. 10, lignes 318-359
Autrement dit, la matrice associée à la composition de deux applications linéaires est égale au produit de leurs matrices :

$$
\operatorname{Mat} (f \circ g) = \operatorname{Mat} (f) \times \operatorname{Mat} (g)
$$

En fait le produit de matrices, qui au premier abord peut sembler bizarre et artificiel, est défini exactement pour vérifier cette relation.

Exemple 3.

Soit $f : R^{2} \longrightarrow R^{2}$ la réflexion par rapport à la droite (y = x) et soit $g : R^{2} \longrightarrow R^{2}$ la rotation d'angle $\theta = \frac{\pi}{3}$ (centrée à l'origine). Les matrices sont

$$
A = \operatorname{Mat} (f) = \left( \begin{array}{cc} 0 & 1 \\ 1 & 0 \end{array} \right) \qquad \text {et} \qquad B = \operatorname{Mat} (g) = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right) = \left( \begin{array}{cc} \frac {1}{2} & -\frac {\sqrt {3}}{2} \\ \frac {\sqrt {3}}{2} & \frac {1}{2} \end{array} \right).
$$

Voici pour $X = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ les images $f(X)$, $g(X)$, $f \circ g(X)$, $g \circ f(X)$ :

![Figure](figures/ev-dim-finie-appli-3-p10-2.jpg)

<!-- p. 11 -->
Alors

$$
C = \mathrm{Mat} (f \circ g) = \mathrm{Mat} (f) \times \mathrm{Mat} (g) = \left( \begin{array}{cc} 0 & 1 \\ 1 & 0 \end{array} \right) \times \left( \begin{array}{cc} \frac {1}{2} & -\frac {\sqrt {3}}{2} \\ \frac {\sqrt {3}}{2} & \frac {1}{2} \end{array} \right) = \left( \begin{array}{cc} \frac {\sqrt {3}}{2} & \frac {1}{2} \\ \frac {1}{2} & -\frac {\sqrt {3}}{2} \end{array} \right).
$$

Notons que si l'on considère la composition $g \circ f$ alors

$$
D = \mathrm{Mat} (g \circ f) = \mathrm{Mat} (g) \times \mathrm{Mat} (f) = \left( \begin{array}{cc} \frac {1}{2} & -\frac {\sqrt {3}}{2} \\ \frac {\sqrt {3}}{2} & \frac {1}{2} \end{array} \right) \times \left( \begin{array}{cc} 0 & 1 \\ 1 & 0 \end{array} \right) = \left( \begin{array}{cc} - \frac {\sqrt {3}}{2} & \frac {1}{2} \\ \frac {1}{2} & \frac {\sqrt {3}}{2} \end{array} \right).
$$

Les matrices $C = AB$ et $D = BA$ sont distinctes, ce qui montre que la composition d'applications linéaires, comme la multiplication des matrices, n'est pas commutative en général.

### 3.2. Application linéaire bijective et matrice inversible

Théorème 2.

Une application linéaire $f: \mathbb{R}^{n} \to \mathbb{R}^{n}$ est bijective si et seulement si sa matrice associée $A = \text{Mat}(f) \in M_{n}(\mathbb{R})$ est inversible.

L'application $f$ est définie par $f(X) = AX$. Donc si $f$ est bijective, alors d'une part $f(X) = Y \iff X = f^{-1}(Y)$, mais d'autre part $AX = Y \iff X = A^{-1}Y$. Conséquence : la matrice de $f^{-1}$ est $A^{-1}$.

## L10 p. 36, lignes 679-732
3. $f_{3}(x,y) = (x,-y)$ ;

4. $f_{4}(x,y) = (-x,y)$ ;

5. $f_{5}(x,y)=\left(\frac{\sqrt{3}}{2}x-\frac{1}{2}y,\frac{1}{2}x+\frac{\sqrt{3}}{2}y\right)$.

### 7. Application linéaire (milieu)

### 7.1. Exemples géométriques

Symétrie centrale.

Soient $E$ un $\mathbb{K}$ -espace vectoriel. On définit l'application $f$ par :

$$
\begin{array}{r c l} f: E & \to & E \\ u & \mapsto & -u \end{array}
$$

$f$ est linéaire et s'appelle la symétrie centrale par rapport à l'origine $0_{E}$.

<!-- p. 37 -->
![Figure](figures/ev-dim-finie-appli-3-p37-1.jpg)

Homothétie.

Soient $E$ un $\mathbb{K}$ -espace vectoriel et $\lambda\in\mathbb{K}$. On définit l'application $f_{\lambda}$ par :

$$
\begin{array}{r c l} f_{\lambda}: E & \to & E \\ u & \mapsto & \lambda u \end{array}
$$

$f_{\lambda}$ est linéaire. $f_{\lambda}$ est appelée homothétie de rapport $\lambda$.

Cas particuliers notables :

- $\lambda = 1$, $f_{\lambda}$ est l'application identité;

- $\lambda = 0$, $f_{\lambda}$ est l'application nulle;

- $\lambda = -1$, on retrouve la symétrie centrale.

Preuve que $f_{\lambda}$ est une application linéaire :

$$
f_{\lambda} (\alpha u + \beta v) = \lambda (\alpha u + \beta v) = \alpha (\lambda u) + \beta (\lambda v) = \alpha f_{\lambda} (u) + \beta f_{\lambda} (v).
$$

Projection.

Soient $E$ un $\mathbb{K}$ -espace vectoriel et $F$ et $G$ deux sous-espaces vectoriels supplémentaires dans $E$, c'est-à-dire $E = F \oplus G$. Tout vecteur $u$ de $E$ s'écrit de façon unique $u = v + w$ avec $v \in F$ et $w \in G$. La projection sur $F$ parallèlement à $G$ est l'application $p: E \to E$ définie par $p(u) = v$.

![Figure](figures/ev-dim-finie-appli-3-p37-2.jpg)

- Une projection est une application linéaire.

## L10 p. 42, lignes 1031-1057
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

## L10 p. 43, lignes 1062-1078
$$

### Vocabulaire.

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels.

- Une application linéaire bijective de $E$ sur $F$ est appelée isomorphisme d'espaces vectoriels. Les deux espaces vectoriels $E$ et $F$ sont alors dits isomorphes.

- Un endomorphisme bijectif de $E$ (c'est-à-dire une application linéaire bijective de $E$ dans $E$ ) est appelé automorphisme de $E$. L'ensemble des automorphismes de $E$ est noté $GL(E)$.

Proposition 12 (Linéarité de l'application réciproque d'un isomorphisme).

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. Si $f$ est un isomorphisme de $E$ sur $F$, alors $f^{-1}$ est un isomorphisme de $F$ sur $E$.

Démonstration. Comme $f$ est une application bijective de $E$ sur $F$, alors $f^{-1}$ est une application bijective de $F$ sur $E$. Il reste donc à prouver que $f^{-1}$ est bien linéaire. Soient $u'$ et $v'$ deux vecteurs de $F$ et soient $\alpha$ et $\beta$ deux éléments de $\mathbb{K}$. On pose $f^{-1}(u') = u$ et $f^{-1}(v') = v$, et on a alors $f(u) = u'$ et $f(v) = v'$. Comme $f$ est linéaire, on a

$$
