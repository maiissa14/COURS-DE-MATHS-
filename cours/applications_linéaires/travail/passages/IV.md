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
| L1:l24-1312 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L1:l775-832 | l'ensemble d'indices I est fini |
| L1:l834-899 | l'ensemble d'indices I est fini |
| L3:l27-1392 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L3:l693-813 | l'ensemble d'indices I peut être infini dans la source ; ici I est fini |
| L2:l1-459 | K est un corps quelconque dans la source ; ici K est R ou C |
| L14:l36-105 | K est R ou C ; E possède une base finie (e_1,…,e_n), F est un K-espace vectoriel quelconque |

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

## Erreurs des sources déjà repérées

ERREUR | R154 | - | L2 p.8 | dernière ligne du calcul de u(λx+y), sans λ | λu(x)+u(y) | les deux premières égalités de la même ligne

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R131 | Image d'une famille de vecteurs | définition | L1:l787-789,L3:l703-705 | IV.A.1 | garder L1 |
| R132 | Image d'un sous-espace engendré par une famille finie | proposition + preuve | L1:l781-783,L1:l785,L2:l234-236,L3:l697-699,L3:l701 | IV.A.1 | garder L1 |
| R133 | Image d'un sous-espace engendré, par double inclusion | preuve | L2:l238-240 | IV.A.1 | autre preuve de R132 |
| R134 | Image d'une famille génératrice ; Im u avec une base | corollaire + preuve | L1:l793-795,L1:l797,L2:l234-236,L3:l709-711,L3:l713,L5:l28,L14:l91-103,L14:l105 | IV.A.1 | garder L1 |
| R135 | Surjectivité et familles génératrices | corollaire + preuve | L1:l801-807,L1:l809,L3:l717-723,L3:l725 | IV.A.2 | garder L1 |
| R136 | Image d'une famille libre par une application injective | proposition + preuve | L1:l811-815,L1:l1217-1223,L3:l730-732,L3:l1225-1231 | IV.A.2 | garder L1 |
| R137 | Injectivité, surjectivité, bijectivité avec l'image d'une base | théorème + preuve | L1:l820-832,L1:l1225-1239,L2:l431-437,L2:l439-445,L3:l734-746,L3:l1233-1247,L5:l16-22 | IV.A.2 | garder L1 |
| R138 | Application (x_1,…,x_n) donne x_1e_1+…+x_ne_n, famille libre ou génératrice | propriété + preuve | L2:l417-429 | IV.A.2 | garder L2 |
| R139 | Base de l'image de (2x+y, 3x+5y, y) | exemple | L2:l242-244 | IV.A.3 | garder L2 |
| R140 | Image de la dérivation sur K_n[X] | exemple | L2:l247-251 | IV.A.3 | garder L2 |
| R141 | Évaluation en n points, isomorphisme de K_{n-1}[X] sur K^n | exemple | L2:l447,L3:l748-756 | IV.A.3 | garder L3 |
| R142 | Existence et unicité de u avec u(e_i) = f_i sur une base | théorème + preuve | L1:l836-850,L1:l1242-1272,L2:l370,L3:l764-774,L3:l1250-1278,L5:l6-10,L14:l44-51,L14:l53,L14:l65-83 | IV.B.1 | garder L1 |
| R143 | Existence et unicité avec les formes coordonnées | preuve | L2:l374-392 | IV.B.1 | autre preuve de R142 |
| R144 | Une application linéaire est caractérisée par l'image d'une base | remarque | L1:l852,L2:l372,L3:l776,L5:l12,L14:l38-42 | IV.B.1 | mixte |
| R145 | u est nulle si et seulement si elle s'annule sur une base | propriété | L1:l862,L3:l786 | IV.B.1 | garder L1 |
| R146 | Définir une application linéaire ou montrer une égalité sur une base | méthode | L1:l854-858,L3:l778-782 | IV.B.2 | garder L1 |
| R147 | Application de R^3 dans R^2 retrouvée avec trois valeurs | exemple | L2:l365-367 | IV.B.2 | garder L2 |
| R148 | Endomorphisme défini par u(e_1) = e_2 et u(e_2) = e_1+e_2 | exemple | L2:l372 | IV.B.2 | garder L2 |
| R149 | Formule de Taylor polynomiale dans K_n[X] | exemple | L1:l864-899 | IV.B.2 | garder L1 |
| R150 | Formule de Taylor polynomiale dans K[X], avec la base infinie (X^n) | exemple | L3:l789-813 | IV.B.2 | HP PT/PTSI |
| R151 | Application linéaire définie sur deux sous-espaces supplémentaires | théorème + preuve | L1:l903-917,L1:l1274-1312,L3:l817-831,L3:l1280-1327 | IV.C.1 | garder L1 |
| R152 | Définir ou comparer sur deux sous-espaces supplémentaires | méthode | L1:l919-923,L3:l833-839 | IV.C.1 | garder L1 |
| R153 | Application de R_4[X] dans R_2[X] définie par ses restrictions | exemple | L2:l408-410 | IV.C.1 | garder L2 |
| R154 | Application linéaire définie sur une somme directe de p sous-espaces | théorème + preuve | L2:l394-398,L2:l400-406 | IV.C.2 | garder L2 |
| R280 | Application de R^n dans R[X] avec u(e_i) = (X+1)^i | exemple | L14:l55-63 | IV.B.2 | garder L14 |

# Extraits des sources

## L1 p. 14, lignes 773-931
<!-- p. 15 -->
## III Applications linéaires et familles de vecteurs

On considère dans cette partie un ensemble fini I.

### 1 Image d'une famille de vecteurs

**Proposition 21**

Soit  $(e_i)_{i \in I}$  une famille de vecteurs de E et  $u \in \mathcal{L}(E, F)$. Alors l'image par u de Vect  $((e_i)_{i \in I})$  est le sous-espace vectoriel de F engendré par  $(u(e_i))_{i \in I}$.

Démonstration. Soit $E'$ le sous-espace vectoriel engendré par la famille $(e_i)_{i \in I}$. C'est l'ensemble des combinaisons linéaires de la famille $(e_i)_{i \in I}$. Ainsi, par linéarité de $u$, $u(E')$ est l'ensemble des combinaisons linéaires de la famille $(u(e_i))_{i \in I}$, c'est-à-dire le sous-espace vectoriel engendré par la famille $(u(e_i))_{i \in I}$.

### Terminologie

La famille $\left(u(e_{i})\right)_{i\in I}$ est appelée image par $u$ de la famille $(e_{i})_{i\in I}$.

### 2 Liens avec l'injectivité et la surjectivité

**Corollaire 22**

Soit $u \in \mathcal{L}(E, F)$. Alors l'image par $u$ de toute famille génératrice de $E$ est génératrice de l'image de $u$.

Démonstration. Il s'agit d'une conséquence immédiate de la proposition précédente puisque si $E = \operatorname{Vect}\left((e_i)_{i\in I}\right)$ alors $\operatorname{Im} u = u(E) = u\left(\operatorname{Vect}\left((e_i)_{i\in I}\right)\right) = \operatorname{Vect}\left((u(e_i))_{i\in I}\right)$.

On en déduit le corollaire suivant.

### Çorollaire 23

Soit $u\in \mathcal{L}(E,F)$

- Si l'image d'une famille génératrice de $E$ est génératrice de $F$, alors $u$ est surjective.

- Si $u$ est surjective, alors l'image de toute famille génératrice de $E$ est génératrice de $F$.

Démonstration. Immédiat puisque la surjectivité de u se traduit par Im u = F. □

**Proposition 24**

Soit $u \in \mathcal{L}(E, F)$. Si $u$ est injective alors l'image par $u$ de toute famille libre est libre.

Démonstration page 802

<!-- p. 16 -->
### Chapitre 22. Applications linéaires

### Corollaire 25

Soit $(e_i)_{i\in I}$ une base de $E$ et $u\in \mathcal{L}(E,F)$. Alors:

(i) u est injective si, et seulement si, la famille $(u(e_{i}))_{i\in I}$ est libre;

(ii) u est surjective si, et seulement si, la famille $(u(e_{i}))_{i\in I}$ est génératrice de F ;

Exo 22.4

(iii) $u$ est bijective si, et seulement si, la famille $\left(u(e_i)\right)_{i\in I}$ est une base de $F$.

.Démonstration page 802.

### IV Caractérisation d'une application linéaire

Dans cette partie, I désigne toujours un ensemble fini.

### 1 À l'aide d'une base

**Théorème 26**

Étant donné une base $\mathcal{B} = (e_i)_{i\in I}$ de $E$ et une famille finie $(f_i)_{i\in I}$ de vecteurs de $F$, il existe une unique application linéaire $u$ de $E$ dans $F$ telle que :

$$
\forall i \in I u (e_{i}) = f_{i}.
$$

.Démonstration page 803.

Principe de démonstration. Travailler par analyse-synthèse.

Remarque On fait souvent référence au résultat précédent en disant qu'une application linéaire est caractérisée par l'image d'une base.

### Point méthode

- Pour définir une application linéaire partant d'un espace vectoriel $E$ possédant une base, il suffit de donner les images des vecteurs de cette base.

- Pour prouver que $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(E, F)$ sont égales, il suffit de montrer qu'elles coïncident sur une base $\mathcal{B} = (e_i)_{i \in I}$ de $E$.

Exo 22.5

En particulier, on a $u = 0$ si, et seulement si, $\forall i \in I \quad u(e_i) = 0$.

Ex. 30. Soit $n \in \mathbb{N}$ et $a \in \mathbb{K}$. Démontrons à nouveau la formule de Taylor polynomiale :

$$
\forall P \in \mathbb {K}_{n} [ X ] \quad P (a + X) = \sum_{k = 0}^{n} \frac {P^{(k)} (a)}{k !} X^{k}\tag{$(*)\}
$$

$(*)$

en utilisant les applications :

$$
u: \mathbb {K}_{n} [ X ] \longrightarrow \mathbb {K}_{n} [ X ]
$$

$$
P \quad \longmapsto \quad P (a + X)
$$

$$
\begin{array}{r c l} \text {et} & v: & \mathbb {K}_{n} [ X ] \quad \longrightarrow \quad \mathbb {K}_{n} [ X ] \\ & & P \quad \longmapsto \quad \sum_{k = 0}^{n} \frac {P^{(k)} (a)}{k !} X^{k}. \end{array}
$$

- L'application $u$ est clairement linéaire.

- L'application $v$ est linéaire par linéarité de la dérivation.

<!-- p. 17 -->
La formule du binôme permet de vérifier que, pour tout $p \in [0, n]$ :

$$
\begin{array}{c} u (X^{p}) = (a + X)^{p} = \sum_{k = 0}^{p} \binom {p} {k} a^{p - k} X^{k} = \sum_{k = 0}^{p} \frac {p (p - 1) \cdots (p - k + 1)}{k !} a^{p - k} X^{k} \\ = \sum_{k = 0}^{n} \frac {(X^{p})^{(k)} (a)}{k !} X^{k} = v (X^{p}). \end{array}
$$

Ainsi $u$ et $v$ coïncident sur la base canonique $(X^p)_{p \in [0, n]}$ de $\mathbb{IK}_n[X]$ donc sont égales, ce qui prouve (\*).

### 2 À l'aide de sous-espaces vectoriels supplémentaires

De même que l'on peut définir une application linéaire par l'image d'une base de l'espace de départ, il est possible de la définir par ses restrictions à deux sous-espaces vectoriels supplémentaires.

Théorème 27

Soit $E_1$ et $E_2$ deux sous-espaces vectoriels supplémentaires de $E$. Alors, pour tout $v \in \mathcal{L}(E_1, F)$ et tout $w \in \mathcal{L}(E_2, F)$, il existe une unique application linéaire $u \in \mathcal{L}(E, F)$ telle que :

$$
u_{|_{E_{1}}} = v \qquad \mathrm{et} \qquad u_{|_{E_{2}}} = w.
$$

-Démonstration page 803-

Principe de démonstration. Raisonner par analyse-synthèse à partir de la décomposition d'un vecteur $x = x_{1} + x_{2}$ avec $(x_{1}, x_{2}) \in E_{1} \times E_{2}$.

### Point méthode

- Pour définir une application linéaire sur $E$, il suffit de la définir sur deux sous-espaces vectoriels supplémentaires de $E$.

- Deux applications linéaires, définies sur $E$, sont égales dès qu'elles coïncident sur deux sous-espaces vectoriels supplémentaires de $E$.

Ex. 31. La proposition précédente permet de donner une caractérisation des projecteurs et symétries (qui aurait pu en être la définition). En effet, étant donné $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires de $E$, le projecteur sur $F_1$ parallèlement à $F_2$ est l'unique endomorphisme $p$ de $E$ tel que :

$$
\forall x \in F_{1} \quad p (x) = x \qquad \text { et } \qquad \forall x \in F_{2} \quad p (x) = 0,
$$

et la symétrie par rapport à $F_{1}$ parallèlement à $F_{2}$ est l'unique endomorphisme $s$ de $E$ tel que :

## L1 p. 22, lignes 1209-1312
- Réciproquement, supposons que $s$ soit linéaire et vérifie $s \circ s = \mathrm{Id}_E$. Posons $p = \frac{1}{2}(s + \mathrm{Id}_E)$. Alors $p$ est une application linéaire en tant que combinaison linéaire d'applications linéaires. De plus, on a :

$$
p \circ p = \frac {1}{2} (s + \mathrm{Id}_{E}) \circ \frac {1}{2} (s + \mathrm{Id}_{E}) = \frac {1}{4} (s \circ s + 2 s + \mathrm{Id}_{E}) = \frac {1}{2} (s + \mathrm{Id}_{E}) = p
$$

donc p est un projecteur. Or $s = 2p - Id_{E}$ donc, toujours d'après la remarque de la page 793, on peut affirmer que s est une symétrie.

Proposition 24 Supposons $u$ injective. Soit $(e_i)_{i \in I}$ une famille libre; montrons que $\left(u(e_i)\right)_{i \in I}$ est libre. Soit $(\lambda_i)_{i \in I} \in \mathbb{K}^I$ tel que $\sum_{i \in I} \lambda_i u(e_i) = 0$. Puisque $u$ est linéaire, on a :

$$
u \left(\sum_{i \in I} \lambda_{i} e_{i}\right) = 0 \quad \text { donc } \quad \sum_{i \in I} \lambda_{i} e_{i} \in \operatorname{Ker} u.
$$

L'application $u$ étant injective, on a $\operatorname{Ker} u = \{0\}$, ce qui entraîne $\sum_{i \in I} \lambda_i e_i = 0$. La famille $(e_i)_{i \in I}$ étant libre, on en déduit que la famille $(\lambda_i)_{i \in I}$ est nulle, ce qui prouve que la famille $(u(e_i))_{i \in I}$ est libre.

### Corollaire 25

(i) • Une base étant une famille libre, la proposition 24 de la page 795 assure le sens direct.

- Réciproquement, supposons que la famille $\left(u(e_i)\right)_{i\in I}$ soit libre et montrons que $u$ est injective. Soit $x\in\text{Ker } u$. La famille $(e_i)_{i\in I}$ étant une base, il existe $(\lambda_i)_{i\in I}\in\mathbb{K}^I$ telle que $x=\sum_{i\in I}\lambda_i e_i$. On a alors:

$$
0 = u (x) = \sum_{i \in I} \lambda_{i} u \left(e_{i}\right).
$$

Comme la famille $\left(u(e_{i})\right)_{i\in I}$ est libre, on en déduit que la famille $(\lambda_{i})_{i\in I}$ est nulle, et ainsi $x=0$. Par suite, l'application linéaire $u$ est injective.

(ii) Une base étant une famille génératrice, le corollaire 22 de la page 795 assure que la famille $\left(u(e_{i})\right)_{i\in I}$ est génératrice de Im $u$ et l'équivalence est alors immédiate.

(iii) Ce dernier point est une conséquence immédiate des deux premiers.

<!-- p. 23 -->
Théorème 26 Procédons par analyse-synthèse.

Analyse - Unicité Soit u une telle application linéaire.

Considérons $x \in E$ dont la décomposition dans la base $\mathcal{B}$ est $x = \sum \lambda_i e_i$.

La linéarité de $u$ nous donne $u(x) = \sum_{i \in I} \lambda_i u(e_i) = \sum_{i \in I} \lambda_i f_i$.

$i \in I$

On en déduit l'unicité d'une telle application linéaire u.

Synthèse - Existence Soit $x \in E$. En utilisant sa décomposition (unique) dans la base $\mathcal{B}$ que nous notons $x = \sum_{i \in I} \lambda_i e_i$, posons $u(x) = \sum_{i \in I} \lambda_i f_i$.

On définit ainsi une application u de E dans F.

- Montrons qu'elle est linéaire. Soit donc $(x,y)\in E^{2}$ et $\alpha\in\mathbb{K}$.

En décomposant $x$ et $y$ dans la base $\mathcal{B}$ sous la forme $x = \sum_{i \in I} \lambda_i e_i$ et $y = \sum_{i \in I} \mu_i e_i$, on

a la décomposition $\alpha x + y = \sum_{i\in I}(\alpha \lambda_i + \mu_i)e_i$ et ainsi :

$$
\begin{array}{l} u (\alpha x + y) = \sum_{i \in I} (\alpha \lambda_{i} + \mu_{i}) f_{i} \\ \qquad = \alpha \Big (\sum_{i \in I} \lambda_{i} f_{i} \Big) + \Big (\sum_{i \in I} \mu_{i} f_{i} \Big) = \alpha u (x) + u (y), \end{array}
$$

ce qui prouve la linéarité de u.

- De plus, pour tout $i \in I$, on a $u(e_i) = f_i$ puisque les coordonnées de $e_i$ dans la base $\mathcal{B}$ sont toutes nulles, hormis celle d'indice $i$, qui vaut 1.

On en déduit l'existence d'une telle application linéaire u.

### Théorème 27

Analyse - Unicité Soit u une application linéaire telle que :

$$
u_{| E_{1}} = v \quad \text { et } \quad u_{| E_{2}} = w.
$$

Pour tout $x \in E$, il existe $x_{1} \in E_{1}$ et $x_{2} \in E_{2}$ tels que $x = x_{1} + x_{2}$ et alors :

$$
u (x) = u \left(x_{1} + x_{2}\right) = u \left(x_{1}\right) + u \left(x_{2}\right) = v \left(x_{1}\right) + w \left(x_{2}\right).
$$

Cela prouve l'unicité d'une telle application linéaire u.

Synthèse - Existence Pour tout $x \in E$, désignons par $(x_{1}, x_{2})$ l'unique couple de $E_{1} \times E_{2}$ tel que $x = x_{1} + x_{2}$ ; on peut alors poser :

$$
u (x) = v \left(x_{1}\right) + w \left(x_{2}\right),
$$

ce qui définit une application u de E dans F.

- Montrons que $u$ est linéaire. Soit $(x, y) \in E^2$ et $\lambda \in \mathbb{K}$. Prenons $(x_1, x_2) \in E_1 \times E_2$ ainsi que $(y_1, y_2) \in E_1 \times E_2$ tels que $x = x_1 + x_2$ et $y = y_1 + y_2$. On a alors :

$$
\lambda x + y = (\lambda x_{1} + y_{1}) + (\lambda x_{2} + y_{2}),
$$

et, comme $\lambda x_{1} + y_{1} \in E_{1}$ et $\lambda x_{2} + y_{2} \in E_{2}$, on a :

$$
\begin{array}{l} u (\lambda x + y) = v (\lambda x_{1} + y_{1}) + w (\lambda x_{2} + y_{2}) \\ \qquad = \big (\lambda v (x_{1}) + v (y_{1}) \big) + \big (\lambda w (x_{2}) + w (y_{2}) \big) \\ \qquad = \lambda \big (v (x_{1}) + w (x_{2}) \big) + \big (v (y_{1}) + w (y_{2}) \big) = \lambda u (x) + u (y). \end{array}
$$

- Pour $x \in E_1$, la décomposition $x = x + 0$, avec $0 \in E_2$, montre que $u(x) = v(x)$. Par suite, on a $u|_{E_1} = v$. On montre de même $u|_{E_2} = w$.

Ainsi, l'application u répond bien au problème, ce qui prouve l'existence.

## L2 p. 5, lignes 226-259
Exemple L'image de l'endomorphisme $(x,y,z)\stackrel{g}{\longmapsto}(x+2y+z,2x+y-z,x+2y+z)$ de $R^{3}$ est le plan d'équation z=x.

$$
\begin{array}{l} \text {Démonstration} \quad \text {Pour tout} (x, y, z) \in \mathbb {R}^{3}: \quad (x, y, z) \in \operatorname{Im} g \quad \Longleftrightarrow \quad \boxed {\exists (a, b, c) \in \mathbb {R}^{3},} \quad (x, y, z) = g (a, b, c) \\ \Longleftrightarrow \quad \exists (a, b, c) \in \mathbb {R}^{3}, \quad \left\{ \begin{array}{ccccccc} a & + & 2 b & + & c & = & x \\ 2 a & + & b & - & c & = & y \\ a & + & 2 b & + & c & = & z \end{array} \right. \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \\ \Longleftrightarrow \quad \exists (a, b, c) \in \mathbb {R}^{3}, \quad \left\{ \begin{array}{ccccccc} a & + & 2 b & + & c & = & x \\ & & 3 b & + & 3 c & = & 2 x - y \\ & & & & 0 & = & z - x \end{array} \right. \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad z = x. \end{array}
$$

La dernière équivalence dans laquelle le système disparaît n'est pas un tour de passe-passe à reproduire bêtement. Le système final possède une solution — existence — si et seulement si z = x. Il est clair qu'il n'a pas de solution si $z \neq x$, et on en obtient si z = x en utilisant c comme paramètre.

Théorème (Image d'un Vect par une application linéaire) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$. Pour toute partie $X$ de $E: f(\operatorname{Vect}(X)) = \operatorname{Vect}(f(X))$.

En particulier, si E possède une base $(e_{i})_{i\in I}$ : Im $f = \text{Vect}(f(e_{i}))_{i\in I}$.

Démonstration $f(\operatorname{Vect}(X))$ est un sous-espace vectoriel de F contenant $f(X)$, donc $\operatorname{Vect}(f(X)) \subset f(\operatorname{Vect}(X))$. Inversement, pour tout $y \in f(\operatorname{Vect}(X))$, $y = f(\lambda_1 x_1 + \ldots + \lambda_n x_n)$ pour certains $x_1, \ldots, x_n \in X$ et $\lambda_1, \ldots, \lambda_n \in K$, donc $y = \lambda_1 f(x_1) + \ldots + \lambda_n f(x_n) \in \operatorname{Vect}(f(X))$ par linéarité de f.

Enfin, si E possède une base $(e_{i})_{i\in I}$ : Im $f = f(E) = f\big(\text{Vect}(e_{i})_{i\in I}\big) = \text{Vect}\big(f(e_{i})\big)_{i\in I}$.

Exemple On note $f$ l'application linéaire $(x,y)\longmapsto (2x + y,3x + 5y,y)$ de $\mathbb{R}^2$ dans $\mathbb{R}^3$. Alors $\big((2,3,0),(1,5,1)\big)$ est une base de $\operatorname{Im}f$.

Démonstration La famille $\left((1,0),(0,1)\right)$ est une base de $R^{2}$, donc $\left(f(1,0),f(0,1)\right)=\left((2,3,0),(1,5,1)\right)$ engendre Im f et cette famille est évidemment libre.

<!-- p. 6 -->
Exemple Pour tout $n \in N^{*}$, l'image de la dérivation D des polynômes sur $K_{n}[X]$ est $K_{n-1}[X]$.

$$
\begin{array}{l} \text {Démonstration} \quad \text {Comme} (1, X, \ldots , X^{n}) \text {est une base de} \mathbb {K}_{n} [ X ]: \\ \qquad \operatorname{Im} D = \operatorname{Vect} \bigl (D (1), D (X), \ldots , D \bigl (X^{n} \bigr) \bigr) = \operatorname{Vect} \bigl (0, 1, 2 X, \ldots , n X^{n - 1} \bigr) = \operatorname{Vect} \bigl (1, X, \ldots , X^{n - 1} \bigr) = \mathbb {K}_{n - 1} [ X ]. \end{array}
$$

Définition-théorème (Image d'une matrice) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. On appelle image de $A$ et on note Im $A$ l'image de son application linéaire canoniquement associée $X \longmapsto AX$ de $\mathbb{K}^p$ dans $\mathbb{K}^n$.

L'image de $A$ se calcule aisément à partir des colonnes de $A$ : $\operatorname{Im} A = \operatorname{Vect}\big(C_1(A), \ldots, C_p(A)\big)$.

Démonstration En notant $(E_{1},\ldots,E_{p})$ la base canonique de $K^{p}$ :

$$

## L2 p. 7, lignes 357-455
$$

Observons pour finir que le noyau d'une matrice se lit parfois bien sur ses coefficients. Notons A la matrice $\begin{pmatrix}1&2&3&-6\\0&1&1&-2\\1&1&2&-4\end{pmatrix}$ et $C_{1},C_{2},C_{3},C_{4}$ ses colonnes.

$C_{1}, C_{2}, C_{3}, C_{4}$ ses colonnées.
— Tout d'abord, $C_{3} = C_{1} + C_{2}$ donc $C_{1} + C_{2} - C_{3} = 0$, donc $(1, 1, -1, 0) \in \operatorname{Ker} A$ car $A\left( \begin{array}{c}1\\ 1\\ -1\\ 0 \end{array} \right) = \left( \begin{array}{c}0\\ 0\\ 0 \end{array} \right)$.
— De même, $C_{1} + C_{2} + C_{3} + C_{4} = 0$ donc $(1, 1, 1, 1) \in \operatorname{Ker} A$.

### 1.5 CARACTÉRISATION D'UNE APPLICATION LINÉAIRE SUR UNE BASE OU UNE SOMME DIRECTE

Pour connaître une application en général, on n'a pas tellement d'autre choix que de connaître l'ensemble de ses valeurs point par point. Pour une application linéaire en revanche, ce lot considérable d'informations peut être réduit à un nombre restreint de valeurs stratégiques. Par exemple, on connaît parfaitement l'application $(x,y,z)\longmapsto(2x+y+z,3x-z)$ de $R^{3}$ dans $R^{2}$ si on sait qu'elle est linéaire et si on sait que: $f(1,0,0)=(2,3)$, $f(0,1,0)=(1,0)$ et $f(0,0,1)=(1,-1)$. En effet, pour tout $(x,y,z)\in\mathbb{R}^{3}$ : $f(x,y,z)=f\big(x(1,0,0)+y(0,1,0)+z(0,0,1)\big)=xf(1,0,0)+yf(0,1,0)+zf(0,0,1)$ $=x(2,3)+y(1,0)+z(1,-1)=(2x+y+z,3x-z).$

<!-- p. 8 -->
Théorème (Caractérisation d'une application linéaire par l'image d'une base) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. On suppose que $E$ possède une base $(e_i)_{i \in I}$. Pour toute famille $(y_i)_{i \in I}$ de vecteurs de $F$, il existe une et une seule application linéaire $u$ de $E$ dans $F$ pour laquelle $u(e_i) = y_i$ pour tout $i \in I$.

En résumé, pour connaître/définir une application linéaire complètement, il suffit de connaître/définir les valeurs qu'elle prend sur une base de l'espace de départ. Un exercice peut ainsi commencer de la façon suivante : « Soient E un R-espace vectoriel de dimension 2 de base $(e_{1}, e_{2})$. On note f l'unique endomorphisme de E défini par $f(e_{1}) = e_{2}$ et $f(e_{2}) = e_{1} + e_{2}$. »

Démonstration Pour tout $j \in I$, notons $e_{j}^{\star}$ la forme coordonnée de E selon $e_{j}$ dans la base $(e_{i})_{i \in I}$ — c'est-à-dire l'application qui, à tout vecteur de E, associe sa coordonnée selon $e_{j}$ dans la base $(e_{i})_{i \in I}$. Nous avons déjà vu que les formes coordonnées sont des formes linéaires de E.

Soit $(y_{i})_{i\in I}$ une famille de vecteurs de $F$.

- Analyse : Soit $u \in \mathcal{L}(E, F)$. Si $u(e_i) = y_i$ pour tout $i \in I$, alors pour tout $x \in E$ :

$$
u (x) = u \bigg (\sum_{i \in I} e_{i}^{\star} (x) e_{i} \bigg) = \sum_{i \in I} e_{i}^{\star} (x) u (e_{i}) = \sum_{i \in I} e_{i}^{\star} (x) y_{i}.
$$

- Synthèse : Notons $u$ l'application $x \longmapsto \sum_{i \in I} e_i^*(x) y_i$ de $E$ dans $F$. Cette application est linéaire car les

formes coordonnées le sont, mais détaillons. Pour tous $x, x' \in E$ et $\lambda \in \mathbb{K}$ :

$$
u \left(\lambda x + x^{\prime}\right) = \sum_{i \in I} e_{i}^{*} \left(\lambda x + x^{\prime}\right) y_{i} = \sum_{i \in I} \left(\lambda e_{i}^{*} (x) + e_{i}^{*} \left(x^{\prime}\right)\right) y_{i} = \lambda \sum_{i \in I} e_{i}^{*} (x) y_{i} + \sum_{i \in I} e_{i}^{*} \left(x^{\prime}\right) y_{i} = \lambda u (x) + u \left(x^{\prime}\right).
$$

Enfin, pour tout $j \in I$ : $u(e_j) = \sum_{i \in I} e_i^*(e_j) y_i = \sum_{i \in I} \delta_{ij} y_i = y_j.$

Dans le théorème suivant, on ne définit plus les applications linéaires par l'image d'une base mais par leurs restrictions aux sous-espaces vectoriels d'une somme directe. L'idée est la même, cela dit.

Théorème (Caractérisation d'une application linéaire par ses restrictions sur une somme directe) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels, $E_1, \ldots, E_p$ des sous-espaces vectoriels de $E$ pour lesquels $E = E_1 \oplus \ldots \oplus E_p$ et $u_1 \in \mathcal{L}(E_1, F)$, ..., $u_p \in \mathcal{L}(E_p, F)$. Il existe une et une seule application linéaire $u \in \mathcal{L}(E, F)$ pour laquelle $u|_{E_i} = u_i$ pour tout $i \in [[1, p]]$.

En résumé, tout élément de $\mathcal{L}(E,F)$ est une sorte de concatenation/recollement d'éléments de $\mathcal{L}(E_{1},F),\ldots,\mathcal{L}(E_{p},F)$.

Démonstration Par hypothèse, tout vecteur de $E$ est la somme d'une et une seule manière d'un vecteur de $E_{1}$, ... et d'un vecteur de $E_{p}$.

- Analyse : Soit $u \in \mathcal{L}(E, F)$. Supposons que $u|_{E_i} = u_i$ pour tout $i \in [[1, p]]$. Pour tout $x = x_1 + \ldots + x_p \in E$ avec $x_1 \in E_1, \ldots, x_p \in E_p$ : $u(x) = u(x_1 + \ldots + x_p) = u(x_1) + \ldots + u(x_p) = u_1(x_1) + \ldots + u_p(x_p)$. Cette expression qui ne dépend que de $u_1, \ldots, u_p$ et $x$ montre l'unicité cherchée.

- Synthèse : Pour tout $x = x_1 + \ldots + x_p \in E$ avec $x_1 \in E_1, \ldots, x_p \in E_p$, posons $u(x) = u_1(x_1) + \ldots + u_p(x_p)$. On définit ainsi une application de $E$ dans $F$.

— Soit $i \in [[1, p]]$. Montrons que $u|_{E_i} = u_i$. Pour tout $x_i \in E_i$ : $u(x_i) = u(0_E + \ldots + 0_E + x_i + 0_E + \ldots + 0_E) = u_1(0_E) + \ldots + u_{i-1}(0_E) + u_i(x_i) + u_{i+1}(0_E) + \ldots + u_p(0_E) = u_i(x_i).$ — Pour la linéarité de u, soient $\lambda \in K$ et $x = x_1 + \ldots + x_p$, $y = y_1 + \ldots + y_p \in E$ avec $x_i, y_i \in E_i$ pour tout $i \in [[1, p]]$. Aussitôt, $\lambda x + y = (\lambda x_1 + y_1) + \ldots + (\lambda x_p + y_p)$ avec $\lambda x_i + y_i \in E_i$ pour tout $i \in [[1, p]]$, donc: $u(\lambda x + y) = u_1(\lambda x_1 + y_1) + \ldots + u_p(\lambda x_p + y_p) = (\lambda u_1(x_1) + u_1(y_1)) + \ldots + (\lambda u_p(x_p) + u_p(y_p))$ $u(\lambda x + y) = u_1(\lambda x_1 + y_1) + \ldots + u_p(\lambda x_p + y_p) = (\lambda u_1(x_1) + u_1(y_1)) + \ldots + (\lambda u_p(x_p) + u_p(y_p))$ $u(\lambda x + y) = u_1(\lambda x_1 + y_1) + u_p(\lambda x_p + y_p) = (u_1(y_1) + u_p(y_p)) + (u_1(y_1) + u_p(y_p)) = \lambda u(x) + u(y).$

Exemple C'est bien connu, $\mathbb{R}_4[X] = \mathbb{R}_3[X] \oplus \mathrm{Vect}(X^4)$. D'après le théorème précédent, il existe donc une et une seule application linéaire $\varphi$ de $\mathbb{R}_4[X]$ dans $\mathbb{R}_2[X]$ pour laquelle pour tout $P \in \mathbb{R}_3[X]$ $\varphi(P) = P'$ et $\varphi(X^4) = X$. Cette application est obtenue à partir de l'application linéaire $P \longmapsto P'$ de $\mathbb{R}_3[X]$ dans $\mathbb{R}_2[X]$ et de l'unique application linéaire qui envoie $X^4$ sur $X$ de $\mathrm{Vect}(X^4)$ dans $\mathrm{Vect}(X)$.

Concrètement, pour tout $P = aX^{4} + bX^{3} + cX^{2} + dX + e \in R_{4}[X]$ : $\varphi(P) = aX + (3bX^{2} + 2cX + d) = 3bX^{2} + (a + 2c)X + d.$

<!-- p. 9 -->
### 2 CE QU'ON PERD D'UN CÔTÉ, ON LE GAGNE DE L'AUTRE

### 2.1 EFFET D'UNE APPLICATION LINÉAIRE SUR LA DIMENSION, NOTION DE RANG

Soient $E$ un $\mathbb{K}$ -espace vectoriel et $e_1, \ldots, e_n \in E$. Notons $\varphi$ l'application $(x_1, \ldots, x_n) \longmapsto x_1 e_1 + \ldots + x_n e_n$ de $\mathbb{K}^n$ dans $E$. Avec cette expression, $\varphi$ est l'unique application linéaire de $\mathbb{K}^n$ dans $E$ qui envoie la base canonique de $\mathbb{K}^n$ sur la famille $(e_1, \ldots, e_n)$. À quelle condition $\varphi$ est-elle surjective/injective?

— D'abord, $\varphi$ est surjective si et seulement si: $\forall x\in E,\quad\exists(x_{1},\ldots,x_{n})\in\mathbb{K}^{n},\quad x=x_{1}e_{1}+\ldots+x_{n}e_{n},\quad i.e.$ si et seulement si la famille $(e_{1},\ldots,e_{n})$ engendre $E$.

— Ensuite, $\varphi$ est injective si et seulement si $\operatorname{Ker} \varphi = \{(0, \ldots, 0)\}$, i.e. si et seulement si :

$$
\forall (x_{1}, \ldots , x_{n}) \in \mathbb {K}^{n}, \quad x_{1} e_{1} + \ldots + x_{n} e_{n} = 0_{E} \quad \Longrightarrow \quad x_{1} = \ldots = x_{n} = 0,
$$

i.e. si et seulement si la famille $(e_{1},\ldots,e_{n})$ est libre.

Cet exemple mérite d'être médité avec soin même si le théorème qui suit le généralise largement.

Théorème (Caractérisation de l'injectivité/surjectivité d'une application linéaire par l'image d'une base) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$. On suppose que $E$ possède une base $(e_i)_{i \in I}$.

(i) $f$ est surjective de $E$ sur $F$ si et seulement $\mathrm{si}\left(f(e_i)\right)_{i\in I}$ engendre $F$.

(ii) $f$ est injective sur $E$ si seulement $\mathrm{si}\left(f(e_i)\right)_{i\in I}$ est libre.

(iii) $f$ est un isomorphisme de $E$ sur $F$ si et seulement $\mathrm{si}\left(f(e_i)\right)_{i\in I}$ est une base de $F$.

Démonstration

(i) $\operatorname{Im} f = \operatorname{Vect}\big(f(e_i)\big)_{i \in I}$, donc $\operatorname{Im} f = F$ si et seulement $\operatorname{si}\big(f(e_i)\big)_{i \in I}$ engendre $F$.

(ii) Supposons $f$ injective et montrons que $(f(e_i))_{i \in I}$ est libre. Soit $(\lambda_i)_{i \in I} \in \mathbb{K}^I$ une famille presque nulle. Si $\sum_{i \in I} \lambda_i f(e_i) = 0_F$, alors $f\left(\sum_{i \in I} \lambda_i e_i\right) = 0_F$ par linéarité, i.e. $\sum_{i \in I} \lambda_i e_i \in \text{Ker } f$, donc $\sum_{i \in I} \lambda_i e_i = 0_E$ par injectivité de $f$, et enfin $\lambda_i = 0$ pour tout $i \in I$ par liberté de $(e_i)_{i \in I}$.

Réciproquement, supposons $\left(f(e_{i})\right)_{i\in I}$ libre et montrons que f est injective. Soient $x\in Ker f$ de coordonnées $(x_{i})_{i\in I}$ dans $(e_{i})_{i\in I}$. Ainsi: $0_{F}=f(x)=f\left(\sum_{i\in I}x_{i}e_{i}\right)=\sum_{i\in I}x_{i}f(e_{i}),\quad\text{donc }x_{i}=0\text{ pour tout }i\in I\text{ par liberté de } \left(f(e_{i})\right)_{i\in I}$. A fortiori, $x=0_{E}$.

Exemple Pour tous $x_1, \ldots, x_n \in \mathbb{K}$ distincts, l'application $P \longmapsto (P(x_1), \ldots, P(x_n))$ est un isomorphisme de $\mathbb{K}_{n-1}[X]$ sur $\mathbb{K}^n$. Démonstration Linéaire, cette application transforme la base $(L_1, \ldots, L_n)$ des polynômes de Lagrange de $x_1, \ldots, x_n$ en une base de $\mathbb{K}^n$, à savoir la base canonique de $\mathbb{K}^n$ car $L_i(x_j) = \delta_{ij}$ pour tous $i, j \in [1, n]$.

D'après la classification des espaces vectoriels de dimension finie que voici, les K-espaces vectoriels de dimension finie sont tous isomorphes à un et un seul $K^{n}$. En d'autres termes, à isomorphisme près, on connaît tout d'un espace vectoriel de dimension finie quand on connaît sa dimension. Une telle classification est à la fois satisfaisante — chouette, $K^{n}$ est une grande vérité des mathématiques — et décevante — bof, quel manque d'exotisme!

Théorème (Effet d'un isomorphisme sur la dimension)

(i) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. Si $E$ est de dimension finie et si $F$ est isomorphe à $E$, alors $F$ est de dimension finie et $\dim E = \dim F$.

(ii) Réciproquement, deux $\mathbb{K}$ -espaces vectoriels de MÊMES dimensions finies sont isomorphes. En particulier, tout $\mathbb{K}$ -espace vectoriel de dimension finie $n$ est isomorphe à $\mathbb{K}^n$.

## L3 p. 13, lignes 689-847
Une symétrie $s$ est un automorphisme et $s^{-1} = s$.

Démonstration. Immédiat puisqu'une symétrie est linéaire et l'on a $s \circ s = \mathrm{Id}_E$.

### III Applications linéaires et familles de vecteurs

### 1 Image d'une famille de vecteurs

### Proposition 17

Soit $(e_i)_{i\in I}$ une famille d'éléments de $E$ et $u\in \mathcal{L}(E,F)$. Alors l'image par $u$ de $\mathrm{Vect}\left((e_i)_{i\in I}\right)$ est le sous-espace vectoriel de $F$ engendré par $\left(u(e_i)\right)_{i\in I}$.

Démonstration. Soit $E'$ le sous-espace vectoriel engendré par la famille $(e_i)_{i \in I}$. C'est l'ensemble des combinaisons linéaires de la famille $(e_i)_{i \in I}$. Ainsi, par linéarité de $u$, $u(E')$ est l'ensemble des combinaisons linéaires de la famille $(u(e_i))_{i \in I}$ c'est-à-dire le sous-espace vectoriel engendré par la famille $(u(e_i))_{i \in I}$.

### Terminologie

On appelle image par u de la famille $(e_{i})_{i\in I}$ la famille $(u(e_{i}))_{i\in I}$.

### 2 Liens avec l'injectivité et la surjectivité

### Çorollaire 18

Soit $u \in \mathcal{L}(E, F)$. Alors l'image par $u$ de toute famille génératrice de $E$ est génératrice de l'image de $u$.

Démonstration. Il s'agit d'une conséquence immédiate de la proposition précédente puisque si $E = \operatorname{Vect}\left((e_i)_{i \in I}\right)$ alors $\operatorname{Im} u = u(E) = u\left(\operatorname{Vect}\left((e_i)_{i \in I}\right)\right) = \operatorname{Vect}\left((u(e_i))_{i \in I}\right)$.

On en déduit le corollaire suivant.

Corollaire 19

Soit $u \in \mathcal{L}(E, F)$.

- Si l'image d'une famille génératrice de $E$ est génératrice de $F$, alors $u$ est surjective.

- Si $u$ est surjective, alors l'image de toute famille génératrice de $E$ est génératrice de $F$.

Démonstration. Immédiat puisque la surjectivité de u se traduit par Im u = F.

<!-- p. 14 -->
### Chapitre 23. Applications linéaires

**Proposition 20**

Soit $u \in \mathcal{L}(E, F)$. Si $u$ est injective alors l'image par $u$ de toute famille libre est libre. Démonstration page 892

### Çorollaire 21

Soit $(e_i)_{i\in I}$ une base de $E$ et $u\in \mathcal{L}(E,F)$. Alors:

(i) u est injective si, et seulement si, la famille $\left(u(e_{i})\right)_{i\in I}$ est libre;

(ii) u est surjective si, et seulement si, la famille $(u(e_{i}))_{i\in I}$ est génératrice de F ;

Exo 23.4

(iii) $u$ est bijective si, et seulement si, la famille $\left(u(e_i)\right)_{i\in I}$ est une base de $F$.

.Démonstration page 892.

Ex. 27. Soit $n \in \mathbb{N}^{*}$ et $x_{1}, \ldots, x_{n}$ des éléments deux à deux distincts de $\mathbb{K}$. Considérons l'application linéaire :

$$
\begin{array}{r c l} \varphi_{n}: & \mathbb {K}_{n - 1} [ X ] & \longrightarrow \\ & P & \longmapsto \end{array} \begin{array}{l} \mathbb {K}^{n} \\ \big (P (x_{1}), P (x_{2}), \ldots , P (x_{n}) \big). \end{array}
$$

Notons $(L_{1},\ldots,L_{n})$ la famille des polynômes de Lagrange associés à la famille $(x_{1},\ldots,x_{n})$ (cf. page 752). On a montré dans l'exemple 58 de la page 852 que la famille $(L_{1},\ldots,L_{n})$ est une base de $\mathbb{IK}_{n-1}[X]$. En remarquant que l'image de la base $(L_{1},\ldots,L_{n})$ par $\varphi_{n}$ est la base canonique de $\mathbb{IK}^{n}$, on déduit de la proposition précédente que $\varphi_{n}$ est un isomorphisme.

### IV Caractérisation d'une application linéaire

### 1 À l'aide d'une base

**Théorème 22**

Étant donné une base $\mathcal{B} = (e_i)_{i\in I}$ de $E$ et une famille quelconque $(f_i)_{i\in I}$ de vecteurs de $F$, il existe une unique application linéaire $u$ de $E$ dans $F$ telle que :

$$
\forall i \in I u (e_{i}) = f_{i}.
$$

.Démonstration page 893.

Principe de démonstration. Travailler par analyse-synthèse.

Remarque On fait souvent référence au résultat précédent en disant qu'une application linéaire est caractérisée par l'image d'une base.

### Point méthode

- Pour définir une application linéaire partant d'un espace vectoriel $E$ possédant une base, il suffit de donner les images des vecteurs de cette base.

- Pour prouver que $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(E, F)$ sont égales, il suffit de montrer qu'elles coïncident sur une base $\mathcal{B} = (e_i)_{i \in I}$ de $E$.

Exo 23.5

En particulier, on a $u = 0$ si, et seulement si, $\forall i \in I \quad u(e_i) = 0$.

<!-- p. 15 -->
Ex. 28. Soit $a \in \mathbb{K}$. Démontrons à nouveau la formule de Taylor polynomiale :

$$
\forall P \in \mathbb {K} [ X ] \quad P (a + X) = \sum_{k = 0}^{+ \infty} \frac {P^{(k)} (a)}{k !} X^{k}\tag{$(*)\}
$$

$(*)$

en utilisant les applications :

$$
\begin{array}{ccc} u: \mathbb {K} [ X ] & \longrightarrow & \mathbb {K} [ X ] \\ P & \longmapsto & P (a + X) \end{array} \qquad \qquad \begin{array}{cccc} \text {et} & v: \mathbb {K} [ X ] & \longrightarrow & \mathbb {K} [ X ] \\ P & \longmapsto & \sum_{k = 0}^{+ \infty} \frac {P^{(k)} (a)}{k !} X^{k}. \end{array}
$$

- L'application $u$ est linéaire par linéarité à gauche de la composition.

- L'application $v$ est bien définie puisque, pour tout $P \in \mathbb{IK}[X]$, il n'y a qu'un nombre fini de $P^{(k)}$ non nuls, et elle est linéaire par linéarité de la dérivation.

La formule du binôme permet de vérifier que, pour tout $n \in IN$ :

$$
\begin{array}{c} {u (X^{n}) = (a + X)^{n} = \sum_{k = 0}^{n} {\binom {n} {k}} a^{n - k} X^{k} = \sum_{k = 0}^{n} \frac {n (n - 1) \cdots (n - k + 1)}{k !} a^{n - k} X^{k}} \\ {= \sum_{k = 0}^{+ \infty} \frac {(X^{n})^{(k)} (a)}{k !} X^{k} = v (X^{n}).} \end{array}
$$

Ainsi $u$ et $v$ coïncident sur la base canonique $(X^n)_{n\in \mathbb{N}}$ de $\mathbb{IK}[X]$ donc sont égales, ce qui prouve (\*).

### 2 À l'aide de sous-espaces vectoriels supplémentaires

De même que l'on peut définir une application linéaire par l'image d'une base de l'espace de départ, il est possible de la définir par sa restriction à deux sous-espaces vectoriels supplémentaires.

**Théorème 23**

Soit $E_1$ et $E_2$ deux sous-espaces vectoriels supplémentaires de $E$. Alors, pour tout $v \in \mathcal{L}(E_1, F)$ et tout $w \in \mathcal{L}(E_2, F)$, il existe une unique application linéaire $u \in \mathcal{L}(E, F)$ telle que :

$$
u_{|_{E_{1}}} = v \qquad \mathrm{et} \qquad u_{|_{E_{2}}} = w.
$$

.Démonstration page 893.

Principe de démonstration. Raisonner par analyse-synthèse à partir de la décomposition d'un vecteur $x = x_{1} + x_{2}$ avec $(x_{1}, x_{2}) \in E_{1} \times E_{2}$.

Point méthode

- Pour définir une application linéaire sur $E$, il suffit de la définir sur deux sous-espaces vectoriels supplémentaires de $E$.

Exo 23.6

- Deux applications linéaires, définies sur $E$, sont égales dès qu'elles coïncident sur deux sous-espaces vectoriels supplémentaires de $E$.

Ex. 29. La proposition précédente permet de donner une caractérisation des projecteurs et symétries (qui aurait pu en être la définition). En effet, étant donné deux $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires de E, le projecteur sur $F_{1}$ parallèlement à $F_{2}$ est l'unique endomorphisme p de E tel que :

<!-- p. 16 -->
$$
\forall x \in F_{1} \quad p (x) = x \qquad \text { et } \qquad \forall x \in F_{2} \quad p (x) = 0,
$$

## L3 p. 22, lignes 1217-1335
- Réciproquement, supposons que $s$ soit linéaire et vérifie $s \circ s = \mathrm{Id}_E$. Posons $p = \frac{1}{2} (s + \mathrm{Id}_E)$. Alors $p$ est une application linéaire en tant que combinaison linéaire d'applications linéaires. De plus, on a :

$$
p \circ p = \frac {1}{2} (s + \mathrm{Id}_{E}) \circ \frac {1}{2} (s + \mathrm{Id}_{E}) = \frac {1}{4} (s \circ s + 2 s + \mathrm{Id}_{E}) = \frac {1}{2} (s + \mathrm{Id}_{E}) = p
$$

donc p est un projecteur. Or $s = 2p - Id_{E}$ donc, toujours d'après la remarque de la page 881, s est une symétrie.

Proposition 20 Supposons u injective. Soit $(e_{i})_{i\in I}$ une famille libre; montrons que $(u(e_{i}))_{i\in I}$ est libre. Soit $(\lambda_{i})_{i\in I}\in\mathbb{K}^{(I)}$ tel que $\sum_{i\in I}\lambda_{i}u(e_{i})=0$. Puisque u est linéaire, on a :

$$
u \left(\sum_{i \in I} \lambda_{i} e_{i}\right) = 0 \quad \text {donc} \quad \sum_{i \in I} \lambda_{i} e_{i} \in \operatorname{Ker} u.
$$

L'application $u$ étant injective, on a $\operatorname{Ker} u = \{0\}$, ce qui entraîne $\sum_{i \in I} \lambda_i e_i = 0$. La famille $(e_i)_{i \in I}$ étant libre, on en déduit que la famille $(\lambda_i)_{i \in I}$ est nulle, ce qui prouve que la famille $(u(e_i))_{i \in I}$ est libre.

### Corollaire 21

(i) • Une base étant une famille libre, la proposition 20 de la page 884 assure le sens direct.

- Réciproquement, supposons que la famille $\left(u(e_i)\right)_{i\in I}$ soit libre et montrons que $u$ est injective. Soit $x\in\operatorname{Ker}u$. La famille $(e_i)_{i\in I}$ étant une base, il existe $(\lambda_i)_{i\in I}\in\mathbb{K}^{(I)}$ telle que $x=\sum_{i\in I}\lambda_i e_i$. On a alors:

$$
0 = u (x) = \sum_{i \in I} \lambda_{i} u \left(e_{i}\right).
$$

Comme la famille $\left(u(e_{i})\right)_{i\in I}$ est libre, on en déduit que la famille $(\lambda_{i})_{i\in I}$ est nulle, et ainsi x=0. Par suite, l'application linéaire u est injective.

(ii) Une base étant une famille génératrice, le corollaire 18 de la page 883 assure que la famille $\left(u(e_i)\right)_{i\in I}$ est génératrice de Im $u$ et l'équivalence est alors immédiate.

(iii) Ce dernier point est une conséquence immédiate des deux premiers.

<!-- p. 23 -->
Théorème 22 Procédons par analyse-synthèse.

Unicité-Analyse Soit u une telle application linéaire.

Considérons $x \in E$ dont la décomposition dans la base $\mathcal{B}$ est $x = \sum_{i \in I} \lambda_i e_i$.

La linéarité de $u$ nous donne $u(x) = \sum_{i \in I} \lambda_i u(e_i) = \sum_{i \in I} \lambda_i f_i$.

On en déduit l'unicité d'une telle application linéaire u.

Synthèse-Existence Soit $x \in E$. En utilisant sa décomposition (unique) dans la base B que nous notons $x = \sum_{i \in I} \lambda_i e_i$, posons $u(x) = \sum_{i \in I} \lambda_i f_i$.

On définit ainsi une application u de E dans F.

- Montrons qu'elle est linéaire. Soit donc $(x,y)\in E^{2}$ et $\alpha\in\mathbb{K}$.

En décomposant $x$ et $y$ dans la base $\mathcal{B}$ sous la forme $x = \sum_{i \in I} \lambda_i e_i$ et $y = \sum_{i \in I} \mu_i e_i$, on

a alors la décomposition $\alpha x + y = \sum_{i\in I}(\alpha \lambda_i + \mu_i)e_i$ et ainsi :

$$
\begin{array}{l} u (\alpha x + y) = \sum_{i \in I} (\alpha \lambda_{i} + \mu_{i}) f_{i} \\ \qquad = \alpha \left(\sum_{i \in I} \lambda_{i} f_{i}\right) + \left(\sum_{i \in I} \mu_{i} f_{i}\right) = \alpha u (x) + u (y), \end{array}
$$

ce qui prouve la linéarité de u.

- De plus, pour tout $i \in I$, on a $u(e_i) = f_i$ puisque les composantes de $e_i$ dans la base $\mathcal{B}$ sont toutes nulles, hormis celle d'indice $i$, qui vaut 1.

On en déduit l'existence d'une telle application linéaire u.

### Théorème 23

Analyse - Unicité. Soit u une application linéaire telle que :

$$
u_{| E_{1}} = v \quad \text { et } \quad u_{| E_{2}} = w.
$$

Pour tout $x \in E$, il existe $x_{1} \in E_{1}$ et $x_{2} \in E_{2}$ tels que $x = x_{1} + x_{2}$ et alors :

$$
u (x) = u \left(x_{1} + x_{2}\right) = u \left(x_{1}\right) + u \left(x_{2}\right) = v \left(x_{1}\right) + w \left(x_{2}\right).
$$

Cela prouve l'unicité d'une telle application linéaire u.

Synthèse - Existence. Pour tout $x \in E$, désignons par $(x_{1}, x_{2})$ l'unique couple de $E_{1} \times E_{2}$ tel que $x = x_{1} + x_{2}$ ; on peut alors poser :

$$
u (x) = v \left(x_{1}\right) + w \left(x_{2}\right),
$$

ce qui définit une application u de E dans F.

- Montrons que $u$ est linéaire. Soit $(x, y) \in E^2$. Prenons $(x_1, x_2) \in E_1 \times E_2$ ainsi que $(y_1, y_2) \in E_1 \times E_2$ tels que :

$$
x = x_{1} + x_{2} \quad \text { et } \quad y = y_{1} + y_{2}.
$$

Pour tout $\lambda\in\mathbb{K}$, on a alors :

$$
\lambda x + y = (\lambda x_{1} + y_{1}) + (\lambda x_{2} + y_{2}),
$$

et, comme $\lambda x_{1} + y_{1} \in E_{1}$ et $\lambda x_{2} + y_{2} \in E_{2}$, on a :

$$
\begin{array}{l} u (\lambda x + y) = v (\lambda x_{1} + y_{1}) + w (\lambda x_{2} + y_{2}) \\ \qquad = \left(\lambda v (x_{1}) + v (y_{1})\right) + \left(\lambda w (x_{2}) + w (y_{2})\right) \\ \qquad = \lambda \left(v (x_{1}) + w (x_{2})\right) + \left(v (y_{1}) + w (y_{2})\right) = \lambda u (x) + u (y). \end{array}
$$

<!-- p. 24 -->
### Chapitre 23. Applications linéaires

- Pour $x \in E_1$, la décomposition $x = x + 0$, avec $0 \in E_2$, montre que $u(x) = v(x)$. Par suite, on a $u|_{E_1} = v$. On montre de même $u|_{E_2} = w$.

Ainsi, l'application u répond bien au problème, ce qui prouve l'existence.

### Proposition 25

- Supposons que $H$ soit un hyperplan de $E$.

Soit $\varphi$ une forme linéaire non nulle telle que $H = \operatorname{Ker} \varphi$. Comme $\varphi$ n'est pas l'application nulle, on peut trouver un vecteur $a$ de $E$ tel que $\varphi(a) \neq 0$. Posons $D = \operatorname{Vect}(a)$. Le sous-espace vectoriel $D$ est bien une droite vectorielle puisque $a \neq 0$ (car $\varphi(a) \neq 0$ ). Montrons que $E = H \oplus D$.

\* Montrons $H \cap D = \{0\}$ ou, en fait, $H \cap D \subset \{0\}$. Soit donc $x \in H \cap D$.

## L5 p. 3, lignes 1-36
<!-- p. 3 -->
### Applications linéaires en dimension finie

### Construction d'applications linéaires

Théorème 18.11.— Soit E et F deux espaces vectoriels sur le corps K. On suppose que E est de dimension finie. On note  $\mathcal{B}=(e_{1},e_{2},\ldots,e_{p})$  une base de E.

Alors, pour tous vecteurs  $y_{1},\ldots,y_{p}$  de F, il existe une application linéaire  $f\in\mathcal{L}(E,F)$  unique telle que :

$\forall i\in[1,p],f(e_{i})=y_{i}.$

Commentaires : ainsi, $f$ est entièrement déterminée par la famille $\mathcal{F} = (f(e_1), f(e_2) \ldots, f(e_p))$ des images par $f$ des vecteurs de la base $\mathcal{B}$.

### Image d'une base par une application linéaire

Proposition 18.12.— Soit E et F deux K-espaces vectoriels, avec E de dimension finie, une base  $\mathcal{B} = (e_{1}, \ldots, e_{p})$  de E et  $f \in \mathcal{L}(E, F)$  une application linéaire. On note  $f(\mathcal{B}) = (f(e_{1}), \ldots, f(e_{p}))$  l'image de la base B par f. Alors:

- f est injective si et seulement si la famille  $f(\mathcal{B})$  est libre;

- f est surjective si et seulement si la famille  $f(\mathcal{B})$  est génératrice dans F;

- f est un isomorphisme si et seulement si la famille  $f(\mathcal{B})$  est une base de F.

### Rang d'une application linéaire

Proposition-Définition 18.13.— Soit $f: E \to F$ une application linéaire. On suppose que $E$ est de dimension finie. Alors, Im $f$ de $F$ est un espace vectoriel de dimension finie (même si $F$ n'est pas de dimension finie). On appelle rang de $f$, la dimension de Im $f$. On note Rg $f = \dim \operatorname{Im} f$.

Proposition 18.14.— Soit $f \in \mathcal{L}(E, F)$ une application linéaire, avec $E$ un espace de dimension finie. Alors, pour toute famille génératrice $(e_i)_{i \in I}$ de $E$, la famille $(f(e_i))_{i \in I}$ est une famille génératrice de l'espace $\operatorname{Im} f$.

Théorème 18.15.— Théorème du rang —. Soit E et F deux espaces vectoriels, avec E de dimension finie. Soit $f: E \rightarrow F$ une application linéaire. Alors :

$\dim E = \dim \operatorname{Ker} f + \dim \operatorname{Im} f$

Corollaire 18.16.— Soit E et F deux espaces vectoriels, avec E de dimension finie. Si $f: E \to F$ est un isomorphisme, alors F est de dimension finie et dim F = dim E.

### Théorème 18.17.— Caractérisation des isomorphismes en dimension finie —.

## L14 p. 6, lignes 30-106
3. Calculer le rang de $\begin{pmatrix}2&4&-5&-7\\-1&3&1&2\\1&a&-2&b\end{pmatrix}$ en fonction de a et b.

4. Calculer les rangs précédents en utilisant les vecteurs lignes.

5. Soit $f: E \to F$ une application linéaire. Quelle inégalité relie $\text{rg}(f(v_1), \ldots, f(v_p))$ et $\text{rg}(v_1, \ldots, v_p)$ ? Que se passe-t-il si $f$ est injective?

### 2. Applications linéaires en dimension finie

Lorsque $f: E \to F$ est une application linéaire et que $E$ est de dimension finie, la théorie de la dimension fournit de nouvelles propriétés très riches pour l'application linéaire $f$.

### 2.1. Construction et caractérisation

Une application linéaire $f: E \to F$, d'un espace vectoriel de dimension finie dans un espace vectoriel quelconque, est entièrement déterminée par les images des vecteurs d'une base de l'espace vectoriel $E$ de départ. C'est ce qu'affirme le théorème suivant :

Théorème 2 (Construction d'une application linéaire).

Soient E et F deux espaces vectoriels sur un même corps K. On suppose que l'espace vectoriel E est de dimension finie n et que $(e_{1},\ldots,e_{n})$ est une base de E. Alors pour tout choix $(v_{1},\ldots,v_{n})$ de n vecteurs de F, il existe une et une seule application linéaire $f:E\to F$ telle que, pour tout $i=1,\ldots,n$ :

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

$(*)$

Donc, si elle existe, f est unique.

- Existence. Nous venons de voir que s'il existe une solution c'est nécessairement l'application définie par l'équation (\*). Montrons qu'une application définie par l'équation (\*) est linéaire et vérifie $f(e_i) = v_i$. Si $(x_1, \ldots, x_n)$ (resp. $y = (y_1, \ldots, y_n)$ ) sont les coordonnées de $x$ (resp. $y$ ) dans la base $(e_1, \ldots, e_n)$, alors

$$
\begin{array}{r c l} (\lambda x + \mu y) & = & f \left(\sum_{i = 1}^{n} (\lambda x_{i} + \mu y_{i}) e_{i}\right) = \sum_{i = 1}^{n} (\lambda x_{i} + \mu y_{i}) f (e_{i}) \\ & = & \lambda \sum_{i = 1}^{n} x_{i} f (e_{i}) + \mu \sum_{i = 1}^{n} y_{i} f (e_{i}) = \lambda f (x) + \mu f (y). \end{array}
$$

Enfin les coordonnées de $e_i$ sont $(0, \ldots, 0, 1, 0, \ldots, 0)$ (avec un 1 en $i$ -ème position), donc $f(e_i) = 1 \cdot v_i = v_i$. Ce qui termine la preuve du théorème.

### 2.2. Rang d'une application linéaire

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et soit $f:E\to F$ une application linéaire. On rappelle que l'on note $f(E)$ par $\operatorname{Im}f$, c'est-à-dire $\operatorname{Im}f=\left\{f(x)|x\in E\right\}$. $\operatorname{Im}f$ est un sous-espace vectoriel de $F$.

Proposition 5.

Si E est de dimension finie, alors :

- $\operatorname{Im} f = f(E)$ est un espace vectoriel de dimension finie.

- $Si(e_1, \ldots, e_n)$ est une base de $E$, alors $\operatorname{Im} f = \operatorname{Vect}\big(f(e_1), \ldots, f(e_n)\big)$.

La dimension de cet espace vectoriel Im f est appelée rang de f :

$$
\operatorname{rg} (f) = \dim \operatorname{Im} f = \dim \operatorname{Vect} \left(f (e_{1}), \ldots , f (e_{n})\right)
$$

Démonstration. Il suffit de démontrer que tout élément de Im f est combinaison linéaire des vecteurs $f(e_{1}),\ldots,f(e_{n})$.
