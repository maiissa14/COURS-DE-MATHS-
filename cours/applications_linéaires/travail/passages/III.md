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

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-appli-3-p11-1.jpg | trois vecteurs de même abscisse x, tous projetés sur (x,0) | R111 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l24-1312 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L3:l27-1392 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L2:l1-459 | K est un corps quelconque dans la source ; ici K est R ou C |
| L8:l1-118 | E et F sont des K-espaces vectoriels |
| L10:l24-500 | les scalaires sont réels, les vecteurs sont des colonnes de R^n |
| L10:l555-1113 | K est un corps quelconque dans la source ; ici K est R ou C |
| L10:l854-1003 | E et F sont des K-espaces vectoriels, f est une application linéaire de E dans F |
| L5:l43-110 | K est R ou C ; E et F sont des K-espaces vectoriels, f est une application linéaire de E dans F |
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

## Erreurs des sources déjà repérées

ERREUR | R107 | - | L10 p.40 | prendre y' = y | prendre y = y' | c'est y que l'on choisit, comme dans la conclusion f(-x'/2, y', 0) = (x', y')

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R86 | Image directe d'un sous-espace vectoriel | théorème + preuve | L1:l258-266,L1:l1092-1120,L2:l220-222,L2:l224,L3:l251-259,L3:l1094-1126,L8:l46-50,L10:l856-864,L10:l866-870,L10:l878-895 | III.A.1 | mixte |
| R87 | Image réciproque d'un sous-espace vectoriel | théorème + preuve | L1:l258-266,L1:l1092-1120,L2:l271-275,L2:l279,L3:l251-259,L3:l1094-1126,L8:l46-50 | III.A.1 | mixte |
| R88 | Noyau d'une application linéaire | définition | L1:l268-278,L2:l271-275,L3:l261-271,L8:l34-36,l40,L10:l899-909 | III.A.2 | mixte |
| R89 | Image d'une application linéaire | définition | L1:l268-278,L2:l220-222,L3:l261-271,L8:l34-38,L10:l856-864,L14:l89 | III.A.2 | mixte |
| R90 | Le noyau et l'image sont des sous-espaces vectoriels | corollaire | L1:l280,L2:l220-222,L2:l271-275,L3:l273,L8:l42-44,L10:l866-870,L10:l911-913 | III.A.2 | mixte |
| R91 | Preuve directe pour le noyau | preuve | L10:l915 | III.A.2 | autre preuve de R90 |
| R92 | Le noyau est l'ensemble des solutions de u(x) = 0_F ; u(x+k) = u(x) si k est dans Ker u | remarque | L2:l277 | III.A.2 | garder L2 |
| R93 | Surjective si et seulement si Im u = F | propriété | L1:l333,L2:l220-222,L3:l354,L8:l52-55,L10:l872-876 | III.B.1 | mixte |
| R94 | Injective si et seulement si Ker u = {0_E} | théorème + preuve | L1:l335-337,L1:l339-353,L2:l271-275,L3:l356-358,L8:l52-53,l57,L10:l968-980,L10:l982-986 | III.B.1 | mixte |
| R95 | Injectivité et noyau par les morphismes de groupes | preuve | L3:l360 | III.B.1 | autre preuve de R94 ; HP PT/PTSI |
| R96 | Montrer qu'une application linéaire est injective ou surjective | méthode | L1:l364-368,L3:l368-372,L8:l253-266 | III.B.1 | mixte |
| R97 | Inclusions entre noyaux et entre images d'une composée | propriété + preuve | L1:l315-325,L3:l334-346 | III.B.2 | garder L1 |
| R98 | v∘u est nulle si et seulement si Im u est inclus dans Ker v | propriété + preuve | L1:l327-331,L3:l348-352 | III.B.2 | garder L1 |
| R99 | Noyau d'une restriction | propriété | L2:l304-306 | III.B.3 | à compléter : preuve en une ligne |
| R100 | Image d'une restriction | mise en garde | L2:l308-314 | III.B.3 | garder L2 |
| R101 | Déterminer un noyau | méthode | L8:l178-191 | III.C.1 | garder L8 |
| R102 | Déterminer une image | méthode | L8:l219-230 | III.C.1 | garder L8 |
| R103 | Noyau et image de (x-y+z, z) | exemple | L1:l282-298,L3:l275-291 | III.C.2 | garder L1 |
| R104 | Noyau de (3x_1+x_2-x_3, x_1+x_2+x_3) | exemple | L8:l193-217 | III.C.2 | garder L8 |
| R105 | Image de (3x_1+x_2-x_3, x_1+x_2+x_3) | exemple | L8:l234-251 | III.C.2 | garder L8 |
| R106 | Cette application est surjective et non injective | exemple | L8:l270-274 | III.C.2 | garder L8 |
| R107 | Noyau et image de (-2x, y+3z) | exemple | L10:l917-939 | III.C.2 | garder L10 |
| R108 | Noyau de (2x+y-z, x-y) | exemple | L2:l283-289 | III.C.2 | garder L2 |
| R109 | Image de (x+2y+z, 2x+y-z, x+2y+z) | exemple | L2:l226-232 | III.C.2 | garder L2 |
| R110 | La projection sur (Ox) n'est ni injective ni surjective | exemple | L10:l381-383,l387 | III.C.2 | garder L10 |
| R111 | Projection sur (Ox), vecteurs de même image | figure | L10:l385 | III.C.2 | garder L10 |
| R112 | Noyau de X donne AX | exemple | L10:l941-943 | III.C.2 | garder L10 |
| R113 | Noyau et image de P donne XP | exemple | L1:l301-309,L3:l293-309 | III.C.3 | garder L3 |
| R114 | P donne XP de R_n[X] dans R_{n+1}[X] | exemple | L10:l988-1003 | III.C.3 | garder L10 |
| R115 | La dérivation des fonctions n'est pas injective | exemple | L1:l358-360,L3:l362-364 | III.C.3 | garder L1 |
| R116 | Noyau de la dérivation des polynômes | exemple | L2:l281 | III.C.3 | garder L2 |
| R117 | f donne af''+bf'+cf n'est pas injective | exemple | L1:l370-372,L3:l377-379 | III.C.3 | garder L1 |
| R118 | Noyau de l'évaluation en n points distincts | exemple | L1:l374-384,L3:l381-391 | III.C.3 | garder L1 |
| R119 | AM - tr(M)A est un endomorphisme injectif de M_2(R) | exemple | L2:l291-293 | III.C.3 | garder L2 |
| R120 | Multiplication par sinus, injective seulement sur les fonctions continues | exemple | L2:l295-302 | III.C.3 | à compléter : par continuité, f est nulle aussi aux points de πZ |
| R121 | Reconnaître un sous-espace vectoriel comme noyau ou image | méthode | L1:l311,L3:l314 | III.C.4 | garder L1 |
| R122 | x+2y+3z = 0 et x+y = 0 dans K^3 | exemple | L1:l313,L3:l316-332 | III.C.4 | garder L1 |
| R123 | Plan de R^3 passant par l'origine | exemple | L10:l946-950 | III.C.4 | garder L10 |
| R124 | Ensemble des solutions de u(x) = b | théorème + preuve | L1:l939-946,L1:l950-956,L2:l318-322,L2:l335-339,L3:l984-990,L3:l1386-1392 | III.D.1 | mixte |
| R125 | Solution générale = solution particulière + solution générale de l'équation homogène | remarque | L1:l960,L2:l324-333,L3:l992 | III.D.1 | mixte |
| R126 | Équation différentielle linéaire d'ordre 1 | exemple | L1:l964-986,L3:l997-1015,L5:l61 | III.D.2 | mixte |
| R127 | Équation différentielle linéaire d'ordre 2 à coefficients constants | exemple | L1:l988,L3:l1017,L5:l63 | III.D.2 | mixte |
| R128 | Système linéaire | exemple | L1:l991-1013,L3:l1019-1035,L5:l47-53 | III.D.2 | mixte |
| R129 | Suites arithmético-géométriques | exemple | L1:l1015-1035 | III.D.2 | garder L1 |
| R130 | Suite u_{n+2} = u_{n+1} + 2u_n - 4 | exemple | L2:l341-343 | III.D.2 | garder L2 |
| R276 | Équation linéaire u(x) = b, équation homogène associée | définition | L5:l45 | III.D.1 | à compléter : l'équation homogène associée est u(x) = 0_F ; à placer avant R124 |
| R277 | Résoudre une équation linéaire | méthode | L5:l100-110 | III.D.1 | garder L5 |
| R278 | Droites du plan, équation ax+by = c | exemple | L5:l55-57 | III.D.2 | à compléter : application linéaire (x,y) donne ax+by, une solution particulière, noyau Vect((-b,a)), sans la dimension |
| R279 | Plans et droites de l'espace, une ou deux équations linéaires | exemple | L5:l59 | III.D.2 | à compléter : application linéaire de R^3 dans R puis dans R^2 dont ce sont les ensembles de solutions, sans la dimension |

# Extraits des sources

## L1 p. 6, lignes 250-392
Proposition 7 (Inverse d'un isomorphisme) Si u est un isomorphisme de E dans F, alors sa bijection réciproque  $u^{-1}$  est linéaire.

Démonstration page 800

Terminologie Lorsqu'il existe un isomorphisme de E dans F, on dit que les espaces vectoriels E et F sont isomorphes. Le caractère symétrique de cette terminologie est justifié par la proposition précédente.

### 3 Noyau et image d'une application linéaire

Proposition 8

Soit $u \in \mathcal{L}(E, F)$.

- Si $E'$ est un sous-espace vectoriel de $E$, alors $u(E')$ est un sous-espace vectoriel de $F$.

- Si $F'$ est un sous-espace vectoriel de $F$, alors $u^{-1}(F')$ est un sous-espace vectoriel de $E$.

Principe de démonstration. Utiliser la caractérisation d'un sous-espace vectoriel.

Définition 2

Soit $u \in \mathcal{L}(E, F)$. On appelle:

- noyau de $u$, et l'on note $\operatorname{Ker} u$, le sous-espace vectoriel de $E$ défini par :

$\operatorname{Ker} u = u^{-1}(\{0\}) = \{x \in E : u(x) = 0\}$;

- image de $u$, et l'on note $\operatorname{Im} u$, le sous-espace vectoriel de $F$ défini par :

$\operatorname{Im} u = u(E) = \{u(x) \mid x \in E\}$.

Remarque D'après la proposition 8, le noyau et l'image de $u$ sont bien des sous-espaces vectoriels en tant qu'image réciproque du sous-espace vectoriel {0} et image directe du sous-espace vectoriel $E$ par l'application linéaire $u$.

Ex. 13. Considérons l'application linéaire $u: \begin{array}{ccc}\mathbb{R}^3 & \longrightarrow & \mathbb{R}^2\\ (x,y,z) & \longmapsto & (x - y + z,z). \end{array}$

- Déterminons le noyau de $u$. Soit $(x,y,z) \in \mathbb{R}^3$. On a :

$$
u \bigl ((x, y, z) \bigr) = 0 \iff \left(x - y + z = 0 \quad \text { et } \quad z = 0\right) \iff (x = y \text { et } z = 0).
$$

Par conséquent :

$$
\operatorname{Ker} u = \left\{(x, y, z) \in \mathbb {R}^{3}: x = y \text {et} z = 0 \right\} = \left\{(x, x, 0) \in \mathbb {R}^{3} \mid x \in \mathbb {R} \right\} = \operatorname{Vect} ((1, 1, 0)).
$$

- Déterminons l'image de $u$. Pour $(a, b) \in \mathbb{R}^2$, on a $u(a, b, b) = (a, b)$, donc tout vecteur de $\mathbb{R}^2$ appartient à l'image de $u$ et ainsi $\operatorname{Im} u = \mathbb{R}^2$.

<!-- p. 7 -->
Ex. 14. Considérons l'endomorphisme $\varphi: \mathbb{K}[X] \longrightarrow \mathbb{K}[X]$ $P \longmapsto XP.$

- Déterminons le noyau de $\varphi$.

Si $P \in \mathbb{K}[X]$ vérifie $\varphi(P) = 0$ alors, par intégrité de $\mathbb{K}[X]$, on a $P = 0$ puisque $X$ n'est pas le polynôme nul. Ainsi $\operatorname{Ker} \varphi \subset \{0\}$. Or $\operatorname{Ker} \varphi$, qui est un sous-espace vectoriel, contient 0. Donc $\operatorname{Ker} \varphi = \{0\}$.

- Déterminons l'image de $\varphi$. Soit $Q \in \mathbb{K}[X]$.

Alors $Q \in \operatorname{Im} \varphi$ si, et seulement s'il existe $P \in \mathbb{K}[X]$ tel que $Q = XP$, c'est-à-dire $X$ divise $Q$, ou encore : 0 est racine de $Q$. On a donc $\operatorname{Im} \varphi = \left\{ Q \in \mathbb{K}[X] : Q(0) = 0 \right\}$.

Point méthode Pour montrer qu'une partie est un sous-espace vectoriel, il peut être efficace de montrer que c'est le noyau ou l'image d'une application linéaire.

Ex. 15. L'ensemble $\{(x,y,z)\in\mathbb{K}^{3}:x+2y+3z=0$ et $x+y=0\}$ est un sous-espace vectoriel de $\mathbb{K}^{3}$ puisque c'est le noyau de l'application linéaire $\begin{array}{ccc}\mathbb{K}^{3}&\longrightarrow&\mathbb{K}^{2}\\ (x,y,z)&\longmapsto&(x+2y+3z,x+y).\end{array}$

Remarques Soit $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$.

- On dispose des deux inclusions suivantes :

$\operatorname{Ker}(u) \subset \operatorname{Ker}(v \circ u) \quad \text{et} \quad \operatorname{Im}(v \circ u) \subset \operatorname{Im} v.$

En effet :

\* si $x \in \operatorname{Ker} u$, on a $u(x) = 0$ donc $v(u(x)) = 0$, par linéarité de v, c'est-à-dire $x \in \operatorname{Ker}(v \circ u)$ ;

\* si $y \in \text{Im}(v \circ u)$, il existe $x \in E$ tel que $y = (v \circ u)(x) = v(u(x))$, donc $y \in \text{Im } v$.

- L'application $v \circ u$ est nulle si, et seulement si, Im $u \subset \operatorname{Ker} v$. En effet :

$$
\begin{array}{r l} v \circ u = 0 & \Longleftrightarrow \forall x \in E \quad v (u (x)) = 0 \\ & \Longleftrightarrow \forall x \in E \quad u (x) \in \operatorname{Ker} v \\ & \Longleftrightarrow \operatorname{Im} (u) \subset \operatorname{Ker} v. \end{array}
$$

Remarque Une application $u \in \mathcal{L}(E, F)$ est surjective si, et seulement si, Im u = F.

Théorème 9

Une application $u \in \mathcal{L}(E, F)$ est injective si, et seulement si, $\operatorname{Ker} u = \{0\}$.

Démonstration.

- Supposons $u$ injective et considérons $x \in \operatorname{Ker} u$ ; on a alors $u(x) = 0 = u(0)$.

Comme $u$ est injective, il s'ensuit $x = 0$ ; par suite $\operatorname{Ker} u \subset \{0\}$.

Or Ker u, qui est un sous-espace vectoriel, contient 0. Donc Ker u = {0}.

- Supposons $\operatorname{Ker} u = \{0\}$. Soit $(x, y) \in E^2$ vérifiant $u(x) = u(y)$. On a alors, par linéarité :

$$
u (x - y) = u (x) - u (y) = 0,
$$

donc $x - y \in \operatorname{Ker} u$. Comme $\operatorname{Ker} u = \{0\}$, on en déduit x - y = 0 et ainsi x = y, ce qui prouve que u est injective.

<!-- p. 8 -->
### Chapitre 22. Applications linéaires

Ex. 16. La dérivation $D: \mathcal{C}^{1}(\mathbb{R},\mathbb{R}) \longrightarrow \mathcal{C}^{0}(\mathbb{R},\mathbb{R})$ est une application linéaire non injective $f \longmapsto f'$

puisque son noyau, l'ensemble des applications constantes, n'est pas réduit à $\{0\}$.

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

- Soit $P \in \mathbb{IK}_{n-1}[X]$ un élément de $\operatorname{Ker} \varphi_n$. Chacun des $x_i$ est alors racine de $P$ ; ces nombres étant deux à deux distincts, le polynôme $P$ possède (au moins) $n$ racines. Or $\deg P \leqslant n-1$ donc $P = 0$ et ainsi $\operatorname{Ker} \varphi_n = \{0\}$. Donc $\varphi_n$ est injective.

- Un polynôme $P$ appartient au noyau de $\varphi$ si, et seulement s'il admet chaque $x_{i}$ pour racine. Comme ce sont des scalaires distincts deux à deux, cela revient à dire que $P$ est divisible par $A = \prod_{i=1}^{n}(X - x_{i})$. Ainsi $\operatorname{Ker} \varphi = \left\{AQ \mid Q \in \mathbb{K}[X]\right\}$.

### II Endomorphismes

### 1 L'ensemble des endomorphismes

Rappelons que l'on note $\mathcal{L}(E)$ l'ensemble des endomorphismes de $E$. Cet ensemble est stable par combinaison linéaire et par composition :

## L1 p. 17, lignes 931-1043
et la symétrie par rapport à $F_{1}$ parallèlement à $F_{2}$ est l'unique endomorphisme $s$ de $E$ tel que :

$$
\forall x \in F_{1} \quad s (x) = x \qquad \text {et} \qquad \forall x \in F_{2} \quad s (x) = -x.
$$

<!-- p. 18 -->
Proposition 28

Soit $u \in \mathcal{L}(E, F)$ et $b \in F$. Si l'ensemble $\mathcal{F}_b$ des solutions de l'équation linéaire $u(x) = b$ est non vide, alors on a:

$\mathcal{F}_b = x_0 + \text{Ker } u = \{x_0 + x_K \mid x_K \in \text{Ker } u\}$

où $x_0$ désigne une solution (quelconque) de cette équation.

### V Équations linéaires

Démonstration. Supposons l'ensemble $F_{b}$ non vide; soit alors $x_{0}$ une solution de l'équation $u(x)=b$. Pour $x\in E$, on a, par linéarité de u :

$$
x \in \mathcal {F}_{b} \iff u (x) = b \iff u (x) = u (x_{0}) \iff u (x - x_{0}) = 0 \iff x - x_{0} \in \operatorname{Ker} u.
$$

On a donc $F_{b}=x_{0}+\operatorname{Ker}u$.

On a déjà rencontré le résultat précédent dans divers contextes; énoncé sous la forme : « pour obtenir toutes les solutions de l’équation linéaire $u(x) = b$, il suffit d’en connaître une (alors appelée solution particulière) et de lui ajouter toutes les solutions (ou encore la solution générale) de l’équation homogène associée, $u(x) = 0$ ».

Ex. 32. Soit deux fonctions $a$ et $b$ continues sur un intervalle d'intérieur non vide $I$ de IR, ainsi que l'équation différentielle linéaire du premier ordre :

$$
y^{\prime} + a (x) y = b (x).\tag{$(*)\}
$$

$(*)$

On sait, d'après le chapitre 8, que l'équation (\*) possède (au moins) une solution $f_0$, et que $f_0$ est de classe $\mathcal{C}^1$ puisque $f_0' = b - af_0$ est continue, par continuité de $a$ et $b$.

En utilisant l'application linéaire :

$$
\begin{array}{r c l} u: & \mathcal {C}^{1} (I, \mathbb {R}) & \longrightarrow \\ & f & \longmapsto \end{array} \begin{array}{r c l} \mathcal {C}^{0} (I, \mathbb {R}) \\ \big (x \mapsto f^{\prime} (x) + a (x) f (x) \big), \end{array}
$$

le théorème précédent nous dit que l'ensemble des fonctions solutions de (★) est :

$$
f_{0} + \operatorname{Ker} u = \left\{f_{0} + f \mid f \in \operatorname{Ker} u \right\}.
$$

Remarquons que le sous-espace vectoriel Ker u est l'ensemble des solutions de l'équation homogène associée, qui ici, est une droite vectorielle.

Ex. 33. On dispose d'un résultat analogue pour les solutions d'une équation différentielle linéaire du second ordre à coefficients constants; le sous-espace vectoriel des solutions de l'équation homogène est, cette fois, engendré par deux fonctions.

<!-- p. 19 -->
Ex. 34. Soit un système linéaire tel que ceux rencontrés au chapitre 19 :

$(\mathcal{S})$

$$
: \left\{ \begin{array}{c} a_{1, 1} x_{1} + \dots + a_{1, j} x_{j} + \dots + a_{1, p} x_{p} = b_{1} \\ \vdots \\ a_{i, 1} x_{1} + \dots + a_{i, j} x_{j} + \dots + a_{i, p} x_{p} = b_{i} \\ \vdots \\ a_{n, 1} x_{1} + \dots + a_{n, j} x_{j} + \dots + a_{n, p} x_{p} = b_{n} \end{array} \right.\tag{S}
$$

avec $n\in \mathbb{N}^*$, $p\in \mathbb{N}^*$, $(a_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}\in \mathcal{M}_{n,p}(\mathbb{K})$ et $(b_{1},\ldots ,b_{n})\in \mathbb{K}^{n}$.

En utilisant l'application linéaire :

$$
\begin{array}{cccc} \varphi_{A}: & \mathbb {K}^{p} & \longrightarrow & \mathbb {K}^{n} \\ & X & \longmapsto & A X \end{array}
$$

le théorème précédent nous dit que, si le système est compatible, l'ensemble de ses solutions est :

$$
X_{0} + \operatorname{Ker} \varphi_{A} = \left\{X_{0} + X \mid X \in \operatorname{Ker} \varphi_{A} \right\}
$$

où $X_{0}$ est une solution particulière ; le sous-espace vectoriel Ker $\varphi_{A}$ est l'ensemble des solutions du système homogène associé.

Ex. 35. Soit $(a,b)\in\mathbb{K}^{2}$. Considérons l'application :

$$
\begin{array}{r c l} \Delta : & \mathbb {K}^{\mathbb {N}} & \longrightarrow \\ & (u_{n})_{n \in \mathbb {N}} & \longmapsto \end{array} \begin{array}{r c l} \mathbb {K}^{\mathbb {N}} \\ & \longmapsto & \left(u_{n + 1} - a u_{n}\right)_{n \in \mathbb {N}}. \end{array}
$$

On vérifie aisément que $\Delta$ est linéaire et que son noyau est constitué des suites géométriques de raison $a$, c'est-à-dire $\operatorname{Ker} \Delta = \operatorname{Vect}\left((a^n)_{n \in \mathbb{N}}\right)$.

L'ensemble des suites solutions de l'équation linéaire $\Delta\left((u_n)_{n\in\mathbb{N}}\right)=(b)_{n\in\mathbb{N}}$ est l'ensemble des suites arithmético-géométriques vérifiant :

$$
\forall n \in \mathbb {N} u_{n + 1} = a u_{n} + b.\tag{★}
$$

$(\star)$

Si $a \neq 1$, la suite constante $\left(\frac{b}{1-a}\right)_{n \in \mathbb{N}}$ vérifie ( $\star$ ) donc le théorème précédent affirme que l'ensemble des suites vérifiant ( $\star$ ) est :

$$
\begin{array}{c} \left(\frac {b}{1 - a}\right)_{n \in \mathbb {N}} + \operatorname{Ker} \Delta = \left(\frac {b}{1 - a}\right)_{n \in \mathbb {N}} + \operatorname{Vect} \left((a^{n})_{n \in \mathbb {N}}\right) \\ = \left\{\left(\frac {b}{1 - a} + \lambda a^{n}\right)_{n \in \mathbb {N}} | \lambda \in \mathbb {K} \right\}. \end{array}
$$

<!-- p. 20 -->
## Démonstrations

Proposition 3 Montrons que $\mathcal{L}(E,F)$ est un sous-espace vectoriel de $F^{E}$.

## L1 p. 20, lignes 1084-1128
Soit $\lambda\in\mathbb{K}$ et $(y_{1},y_{2})\in F^{2}$. Posons $x_{1}=u^{-1}(y_{1})$ et $x_{2}=u^{-1}(y_{2})$. Alors :

$$
\begin{array}{r l r} u^{-1} (\lambda y_{1} + y_{2}) & = u^{-1} \big (\lambda u (x_{1}) + u (x_{2}) \big) \\ & = u^{-1} \big (u (\lambda x_{1} + x_{2}) \big) & \text {(par linéarité de $u$)} \\ & = (u^{-1} \circ u) (\lambda x_{1} + x_{2}) \\ & = \lambda x_{1} + x_{2} & \text {(car $u^{-1}$}\circ u = \mathrm{Id}_{E}) \\ & = \lambda u^{-1} (y_{1}) + u^{-1} (y_{2}), \end{array}
$$

ce qui prouve que $u^{-1}$ est linéaire.

Proposition 8

- Soit $E'$ un sous-espace vectoriel de $E$ ; par définition, on a $u(E') = \{u(x) \mid x \in E'\}$.

\* On a bien $u(E') \subset F$.

\* Puisque $0 \in E'$, on a $0 = u(0) \in u(E')$.

\* Soit $\lambda\in\mathbb{K}$ et $(y_{1},y_{2})\in u(E')^{2}$.

Il existe donc $(x_{1}, x_{2}) \in E'^{2}$ tel que $y_{1} = u(x_{1})$ et $y_{2} = u(x_{2})$ et alors :

$$
\lambda y_{1} + y_{2} = \lambda u (x_{1}) + u (x_{2}) = u (\lambda x_{1} + x_{2}).
$$

Comme $E'$ est un sous-espace vectoriel de $E$, on a $\lambda x_1 + x_2 \in E'$ donc $\lambda y_1 + y_2 \in u(E')$. Par suite, $u(E')$ est un sous-espace vectoriel de $F$.

<!-- p. 21 -->
- Soit $F'$ un sous-espace vectoriel de $F$ ; par définition, on a $u^{-1}(F') = \{x \in E : u(x) \in F'\}$.
\* On a bien $u^{-1}(F') \subset E$.

\* Comme u est linéaire, on a $u(0) = 0 \in F'$ donc $0 \in u^{-1}(F')$.

\* Soit $(x_{1}, x_{2}) \in u^{-1}(F')^{2}$ et $\lambda \in K$. On a alors $u(\lambda x_{1} + x_{2}) = \lambda u(x_{1}) + u(x_{2})$.

Étant donné que $\left(u(x_1), u(x_2)\right) \in F'^2$ et que $F'$ est un sous-espace vectoriel, on en déduit que $u(\lambda x_1 + x_2) \in F'$, c'est-à-dire $\lambda x_1 + x_2 \in u^{-1}(F')$.

Par suite, $u^{-1}(F')$ est un sous-espace vectoriel de E.

### Proposition 16

- Soit $(x,y)\in E^{2}$ et $\lambda\in\mathbb{K}$.

Écrivons $x = x_{1} + x_{2}$ et $y = y_{1} + y_{2}$ avec $\left((x_{1}, x_{2}), (y_{1}, y_{2})\right) \in (F_{1} \times F_{2})^{2}$.

On a alors $\lambda x + y = \underbrace{\lambda x_{1} + y_{1}}_{\in F_{1}} + \underbrace{\lambda x_{2} + y_{2}}_{\in F_{2}}$ donc :

## L2 p. 5, lignes 212-240
Définition (Endomorphisme nilpotent) Soit $E$ un $\mathbb{K}$ -espace vectoriel et $f \in \mathcal{L}(E)$. On dit que $f$ est nilpotent si $f^p = 0_{\mathcal{L}(E)}$ pour un certain $p \in \mathbb{N}^*$. Le plus petit entier $p$ pour laquelle cette relation est vraie est appelé l'indice de nilpotence de $f$.

Exemple Pour tout $n \in \mathbb{N}$, l'endomorphisme $P \xrightarrow{D} P'$ de $\mathbb{K}_n[X]$ est nilpotent d'indice $n + 1$.

Démonstration Pour tout $P \in \mathbb{K}_{n}[X]$ : $P^{(n+1)} = 0$, donc $D^{n+1} = 0_{\mathscr{L}(\mathbb{K}_{n}[X])}$, donc D est nilpotent d'indice au plus $n + 1$. L'égalité $(X^{n})^{(n)} = n!$ montre cependant que $D^{n} \neq 0_{\mathscr{L}(\mathbb{K}_{n}[X])}$, donc D est d'indice $n + 1$ (exactement).

### 1.3 IMAGE D'UN SOUS-ESPACE VECTORIEL

Théorème (Image d'un sous-espace vectoriel par une application linéaire) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$. Pour tout sous-espace vectoriel $A$ de $E$, l'image $f(A)$ de $A$ par $f$ est un sous-espace vectoriel de $F$.

En particulier, l'image $\operatorname{Im} f = f(E)$ est un sous-espace vectoriel de $F$ et $f$ est surjective de $E$ sur $F$ si et seulement si $\operatorname{Im} f = F$.

Démonstration Pour commencer, $f(A) \subset F$ et $0_F = f(0_E) \in f(A)$ car $0_E \in A$. Ensuite, pour la stabilité par combinaison linéaire, soient $y, y' \in f(A)$ et $\lambda \in \mathbb{K}$, disons $y = f(a)$ et $y' = f(a')$ pour certains $a, a' \in A$. Par linéarité de $f$, $\lambda y + y' = \lambda f(a) + f(a') = f(\lambda a + a')$ avec $\lambda a + a' \in A$ car $A$ est un sous-espace vectoriel de $E$, donc $\lambda y + y' \in f(A)$.

Exemple L'image de l'endomorphisme $(x,y,z)\stackrel{g}{\longmapsto}(x+2y+z,2x+y-z,x+2y+z)$ de $R^{3}$ est le plan d'équation z=x.

$$
\begin{array}{l} \text {Démonstration} \quad \text {Pour tout} (x, y, z) \in \mathbb {R}^{3}: \quad (x, y, z) \in \operatorname{Im} g \quad \Longleftrightarrow \quad \boxed {\exists (a, b, c) \in \mathbb {R}^{3},} \quad (x, y, z) = g (a, b, c) \\ \Longleftrightarrow \quad \exists (a, b, c) \in \mathbb {R}^{3}, \quad \left\{ \begin{array}{ccccccc} a & + & 2 b & + & c & = & x \\ 2 a & + & b & - & c & = & y \\ a & + & 2 b & + & c & = & z \end{array} \right. \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \\ \Longleftrightarrow \quad \exists (a, b, c) \in \mathbb {R}^{3}, \quad \left\{ \begin{array}{ccccccc} a & + & 2 b & + & c & = & x \\ & & 3 b & + & 3 c & = & 2 x - y \\ & & & & 0 & = & z - x \end{array} \right. \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad z = x. \end{array}
$$

La dernière équivalence dans laquelle le système disparaît n'est pas un tour de passe-passe à reproduire bêtement. Le système final possède une solution — existence — si et seulement si z = x. Il est clair qu'il n'a pas de solution si $z \neq x$, et on en obtient si z = x en utilisant c comme paramètre.

Théorème (Image d'un Vect par une application linéaire) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$. Pour toute partie $X$ de $E: f(\operatorname{Vect}(X)) = \operatorname{Vect}(f(X))$.

En particulier, si E possède une base $(e_{i})_{i\in I}$ : Im $f = \text{Vect}(f(e_{i}))_{i\in I}$.

Démonstration $f(\operatorname{Vect}(X))$ est un sous-espace vectoriel de F contenant $f(X)$, donc $\operatorname{Vect}(f(X)) \subset f(\operatorname{Vect}(X))$. Inversement, pour tout $y \in f(\operatorname{Vect}(X))$, $y = f(\lambda_1 x_1 + \ldots + \lambda_n x_n)$ pour certains $x_1, \ldots, x_n \in X$ et $\lambda_1, \ldots, \lambda_n \in K$, donc $y = \lambda_1 f(x_1) + \ldots + \lambda_n f(x_n) \in \operatorname{Vect}(f(X))$ par linéarité de f.

Enfin, si E possède une base $(e_{i})_{i\in I}$ : Im $f = f(E) = f\big(\text{Vect}(e_{i})_{i\in I}\big) = \text{Vect}\big(f(e_{i})\big)_{i\in I}$.

## L2 p. 6, lignes 263-351
Les Vect tolèrent très bien qu'on y permute les vecteurs et qu'on y remplace un vecteur x par une combinaison linéaire des autres à condition de ne pas faire disparaître x complètement. Pour ces raisons, l'image d'une matrice peut être calculée rapidement par des opérations élémentaires sur les colonnes.

$$
\begin{array}{r l} \text {Example} & \operatorname{Im} \left( \begin{array}{cccc} 1 & 2 & 4 & 0 \\ 1 & -1 & 0 & 1 \\ 2 & 1 & 4 & 1 \end{array} \right) = \operatorname{Im} \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 1 & 3 & 4 & 1 \\ 2 & 3 & 4 & 1 \end{array} \right) \quad C_{2} \leftarrow 2 C_{1} - C_{2} \\ & = \operatorname{Im} \left( \begin{array}{cc} 1 & 0 \\ 1 & 1 \\ 2 & 1 \end{array} \right) = \operatorname{Im} \left( \begin{array}{cc} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{array} \right) \quad C_{1} \leftarrow C_{1} - C_{2} \\ & = \operatorname{Vect} \big ((1, 0, 1), (0, 1, 1) \big). \end{array}
$$

### 1.4 ÉQUATIONS LINÉAIRES ET NOYAU

En tant que morphisme de groupes additifs, toute application linéaire possède un noyau et on sait déjà que celui-ci caractérise l'injectivité.

Théorème (Image réciproque d'un sous-espace vectoriel par une application linéaire et noyau) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$. Pour tout sous-espace vectoriel $B$ de $F$, l'image réciproque $f^{-1}(B)$ de $B$ par $f$ est un sous-espace vectoriel de $E$.

En particulier, le noyau $\operatorname{Ker} f = f^{-1}\bigl(\{0_F\}\bigr) = \left\{x \in E \mid f(x) = 0_F\right\}$ de $f$ est un sous-espace vectoriel de $E$ et $f$ est injective sur $E$ si et seulement si $\operatorname{Ker} f = \{0_E\}$.

Le noyau de $f$ n'est jamais que l'ensemble des solutions de l'équation linéaire homogène $f(x) = 0_F$ d'inconnue $x \in E$. On peut dire aussi que $\operatorname{Ker} f$ est l'ensemble des éléments de $E$ qui ne comptent pas aux yeux de $f$, qu'elle ne voit pas, car pour tous $x \in E$ et $k \in \operatorname{Ker} f: f(x + k) = f(x)$.

Démonstration Pour commencer, $f^{-1}(B) \subset E$ et $0_E \in f^{-1}(B)$ car $f(0_E) = 0_F \in B$. Ensuite, pour la stabilité par combinaison linéaire, soient $x, x' \in f^{-1}(B)$ et $\lambda \in \mathbb{K}$. Ainsi $f(x) \in B$ et $f(x') \in B$, donc $\lambda f(x) + f(x') \in B$ puisque $B$ est un sous-espace vectoriel de $F$. Or $f(\lambda x + x') = \lambda f(x) + f(x')$ par linéarité de $f$, donc $f(\lambda x + x') \in B$, i.e. $\lambda x + x' \in f^{-1}(B)$.

Exemple La dérivation polynomiale $P \longmapsto P'$ sur K[X] a pour noyau $K_{0}[X]$.

Exemple Notons $f$ l'application linéaire $(x,y,z)\longmapsto (2x + y - z,x - y)$ de $\mathbb{R}^3$ dans $\mathbb{R}^2$. Alors $\operatorname{Ker} f = \operatorname{Vect}\bigl ((1,1,3)\bigr)$.

Démonstration Pour tout $(x,y,z)\in\mathbb{R}^{3}$ : $(x,y,z)\in\operatorname{Ker}f$

$\mathbb{R}^3$ : $(x,y,z)\in\operatorname{Ker} f \iff f(x,y,z)=(0,0) \iff \begin{cases}2x+y-z=0\\x-y=0\end{cases} \iff \begin{cases}y=x\\z=3x,\end{cases}$

donc $\operatorname{Ker} f = \left\{(x, x, 3x) \mid x \in \mathbb{R}\right\} = \operatorname{Vect}\bigl((1, 1, 3)\bigr)$.

Exemple On pose $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$. L'endomorphisme $M \stackrel{\varphi}{\longmapsto} AM - \operatorname{tr}(M)A$ de $\mathcal{M}_2(\mathbb{R})$ est injectif.

Démonstration L'inclusion $\operatorname{Ker} \varphi \subset \{0\}$ suffira. Pour tout $M = \begin{pmatrix} a & c \\ b & d \end{pmatrix} \in \operatorname{Ker} \varphi : \quad \varphi(M) = \begin{pmatrix} 2b - d & c - 2a \\ b - 2d & 2c - a \end{pmatrix} = 0$, donc $2b - d = b - 2d = c - 2a = 2c - a = 0$, donc $a = b = c = d = 0$ après calcul, autrement dit $M = 0$.

Exemple L'endomorphisme $f \stackrel{S}{\longleftrightarrow} f \times \sin \mathrm{de} \mathbb{R}^{\mathbb{R}}$ n'est pas injectif, mais sa restriction $S|_{\mathcal{C}(\mathbb{R},\mathbb{R})}$ l'est.

**Démonstration**

- Le noyau Ker $S$ de $S$ est l'ensemble des fonctions $f$ pour lesquelles $f(x)\sin x = 0$ pour tout $x \in \mathbb{R}$, i.e. l'ensemble des fonctions de $\mathbb{R}$ dans $\mathbb{R}$ qui sont nulles sur $\mathbb{R} \smallsetminus \pi\mathbb{Z}$ — et qui prennent des valeurs quelconques sur $\pi\mathbb{Z}$. En particulier, $\text{Ker } S \neq \left\{0_{\mathbb{R}^{\mathbb{R}}}\right\}$ donc $S$ n'est pas injective.

<!-- p. 7 -->
- Ensuite: $\operatorname{Ker} S|_{\mathcal{C}(\mathbb{R},\mathbb{R})} = \left\{f \in \mathcal{C}(\mathbb{R},\mathbb{R}) \mid S(f) = 0_{\mathbb{R}^{\mathbb{R}}}\right\} = \mathcal{C}(\mathbb{R},\mathbb{R}) \cap \operatorname{Ker} S$. Or dans $\operatorname{Ker} S$, seule la fonction nulle est continue, donc $\operatorname{Ker} S|_{\mathcal{C}(\mathbb{R},\mathbb{R})} = \left\{0_{\mathbb{R}^{\mathbb{R}}}\right\}$, ce qui montre bien que $S|_{\mathcal{C}(\mathbb{R},\mathbb{R})}$ est injective.

Que faut-il en retenir? Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels, $f \in \mathcal{L}(E, F)$ et $A$ un sous-espace vectoriel de $E$.

$\operatorname{Ker} f_{|A} = A\cap\operatorname{Ker} f$,

mais par contre attention :

$$
\operatorname{Im} f_{|_{A}} = f (A) \times A \cap \operatorname{Im} f,
$$

ne serait-ce que parce que $\operatorname{Im} f \subset F$ alors que $A \subset E$.

Théorème (Solutions d'une équation linéaire) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels, $f \in \mathcal{L}(E,F)$ et $y_0 \in F$.

— Si $y_{0} \notin \operatorname{Im} f$, l'équation $f(x) = y_{0}$ d'inconnue $x \in E$ n'a pas de solution.

— Si $y_{0} \in \operatorname{Im} f$, alors en notant $x_{0}$ un antécédent de $y_{0}$ par $f: \left\{x \in E \mid f(x) = y_{0}\right\} = x_{0} + \operatorname{Ker} f$. En particulier, l'ensemble des solutions de l'équation $f(x) = y_{0}$ d'inconnue $x \in E$ est un sous-espace affine de E de direction Ker f.

En résumé :

Solution particulière

Solution générale
de l'équation homogène

Solution générale de l'équation complète = Solution particulière + Solution générale de l'équation homogène

Démonstration Dans le cas où $y_{0} \in \operatorname{Im} f$, $y_{0} = f(x_{0})$ pour un certain $x_{0} \in E$, donc pour tout $x \in E$ :

$$
y_{0} = f (x) \quad \Longleftrightarrow \quad f (x_{0}) = f (x) \quad \Longleftrightarrow \quad f (x - x_{0}) = 0_{F} \quad \Longleftrightarrow \quad x - x_{0} \in \operatorname{Ker} f \quad \Longleftrightarrow \quad x \in x_{0} + \operatorname{Ker} f.
$$

Exemple On note $(u_n)_{n\in \mathbb{N}}$ la suite définie par $u_0 = 1$, $u_1 = 0$ et $u_{n + 2} = u_{n + 1} + 2u_n - 4$ pour tout $n\in \mathbb{N}$. Pour tout $n\in \mathbb{N}$ : $u_{n} = 2 - 2^{n}$.

Démonstration L'application $(x_{n})_{n\in \mathbb{N}}\stackrel {T}{\longleftrightarrow}\big(x_{n + 2} - x_{n + 1} - 2x_{n}\big)_{n\in \mathbb{N}}$ est linéaire de $\mathbb{R}^{\mathbb{N}}$ dans $\mathbb{R}^{\mathbb{N}}$, donc $(u_{n})_{n\in \mathbb{N}}$ est solution de l'équation linéaire $T\big((x_n)_{n\in \mathbb{N}}\big) = (-4)_{n\in \mathbb{N}}$ d'inconnue $(x_{n})_{n\in \mathbb{N}}\in \mathbb{R}^{\mathbb{N}}$. Or les solutions de l'équation homogène associée sont les suites récurrentes linéaires de polynôme caractéristique $X^{2} - X - 2 = (X + 1)(X - 2)$, i.e. les suites $\left(2^{n}\lambda +(-1)^{n}\mu\right)_{n\in \mathbb{N}},\lambda$ et $\mu$ décrivant $\mathbb{R}$, mais d'autre part, il est facile de vérifier que la suite constante $(2)_{n\in \mathbb{N}}$ est solution de l'équation complète. La suite $(u_{n})_{n\in \mathbb{N}}$ étudiée est ainsi de la forme $\left(2^{n}\lambda +(-1)^{n}\mu +2\right)_{n\in \mathbb{N}}$ pour certains $\lambda ,\mu \in \mathbb{R}$. Les égalités $u_0 = 1$ et $u_{1} = 0$ montrent enfin que $\lambda = -1$ et $\mu = 0$.

Définition-théorème (Noyau d'une matrice) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. On appelle noyau de $A$ et on note Ker $A$ le noyau de son application linéaire canoniquement associée $X \longmapsto AX$ de $\mathbb{K}^p$ dans $\mathbb{K}^n$.

Les lignes de A décrivent les équations du système linéaire homogène dont KerA est l'ensemble des solutions.

Calculer KerA revient à résoudre un système linéaire et cela se fait naturellement par des opérations élémentaires sur les équations. Matriciellement, il est cela dit équivalent d'effectuer les mêmes opérations sur les lignes de A et on peut préférer procéder ainsi à condition de bien comprendre ce que les calculs désincarnés cachent.

## L3 p. 5, lignes 243-399
.Démonstration page 890.

Terminologie Lorsqu'il existe un isomorphisme de E dans F, on dit que les espaces vectoriels E et F sont isomorphes. Le caractère symétrique de cette terminologie est justifié par la proposition précédente.

<!-- p. 6 -->
### 3 Noyau et image d'une application linéaire

Soit $u$ une application linéaire de $E$ dans $F$.

- Si $E'$ est un sous-espace vectoriel de $E$, alors $u(E')$ est un sous-espace vectoriel de $F$.

- Si $F'$ est un sous-espace vectoriel de $F$, alors $u^{-1}(F')$ est un sous-espace vectoriel de $E$.

Démonstration page 890

Principe de démonstration. Utiliser la caractérisation d'un sous-espace vectoriel.

Définition 2

Soit $u \in \mathcal{L}(E, F)$. On appelle:

- noyau de $u$, et l'on note Ker $u$, le sous-espace vectoriel de $E$ défini par :

$\operatorname{Ker} u = u^{-1}(\{0\}) = \{x \in E : u(x) = 0\}$;

- image de $u$, et l'on note Im $u$, le sous-espace vectoriel de $F$ défini par :

$\operatorname{Im} u = u(E) = \{u(x) \mid x \in E\}$.

Remarque D'après la proposition précédente, le noyau et l'image de u sont bien des sous-espaces vectoriels en tant qu'image réciproque du sous-espace vectoriel $\{0\}$ et image directe du sous-espace vectoriel E.

Ex. 12. Considérons l'application linéaire $u: \mathbb{R}^3 \longrightarrow \mathbb{R}^2$ $(x, y, z) \longmapsto (x - y + z, z)$.

- Déterminons le noyau de $u$. Soit $(x,y,z) \in \mathbb{R}^3$. On a :

$$
u (x, y, z) = 0 \iff (x - y + z = 0 \text { et } z = 0) \iff (x = y \text { et } z = 0).
$$

Par conséquent :

$$
\operatorname{Ker} u = \left\{(x, y, z) \in \mathbb {R}^{3}: x = y, z = 0 \right\} = \left\{(x, x, 0) \in \mathbb {R}^{3} \mid x \in \mathbb {R} \right\} = \operatorname{Vect} ((1, 1, 0)).
$$

- Déterminons l'image de $u$. Pour $(a, b) \in \mathbb{R}^2$, on a $u(a, b, b) = (a, b)$, donc tout vecteur de $\mathbb{R}^2$ appartient à l'image de $u$ et ainsi $\operatorname{Im} u = \mathbb{R}^2$.

Ex. 13. Considérons l'endomorphisme $\varphi: \mathbb{K}[X] \longrightarrow \mathbb{K}[X]$

$$
P \mapsto X P.
$$

- Déterminons le noyau de $\varphi$. Soit $P \in \mathbb{K}[X]$.

Par intégrité de $\mathbb{K}[X]$, on a $\varphi(P) = 0$ si, et seulement si, $P = 0$. Ainsi $\operatorname{Ker} \varphi = \{0\}$.

- Déterminons l'image de $\varphi$. Soit $Q \in \mathbb{K}[X]$.

\* Si $Q \in \operatorname{Im} \varphi$ alors il existe $P \in \mathbb{K}[X]$ tel que $Q = XP$ et ainsi $Q(0) = 0$, ce qui signifie que 0 est racine de $Q$.

\* Réciproquement, si 0 est racine de $Q$ alors $Q$ est divisible par $X$, donc il existe $P \in \mathbb{K}[X]$ tel que $Q = XP = \varphi(P)$ ; ainsi, $Q \in \operatorname{Im} \varphi$.

On en déduit $\operatorname{Im} \varphi = \left\{ Q \in \mathbb{K}[X] : Q(0) = 0 \right\}$.

<!-- p. 7 -->
Point méthode Pour montrer qu'une partie est un sous-espace vectoriel, il peut être efficace de montrer que c'est le noyau ou l'image d'une application linéaire.

$$
\{(x, y, z) \in \mathbb {K}^{3}: x + 2 y + 3 z = 0 \text {et} x + y = 0 \}
$$

$$
\mathbb {K}^{3}
$$

$$
\mathbb {K}^{3} \longrightarrow \mathbb {K}^{2}
$$

$$
(x, y, z) \quad \longmapsto \quad (x + 2 y + 3 z, x + y).
$$

**Ex. 14.** L'ensemble $\{(x,y,z)\in\mathbb{K}^3 : x+2y+3z=0 \text{ et } x+y=0\}$ est un sous-espace vectoriel de $\mathbb{K}^3$ puisque c'est le noyau de l'application linéaire $\mathbb{K}^3\to\mathbb{K}^2$, $(x,y,z)\mapsto(x+2y+3z,x+y)$.

Remarques Soit $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$.

- On dispose des deux inclusions suivantes :

$$
\operatorname{Ker} (u) \subset \operatorname{Ker} (v \circ u) \qquad \text {et} \qquad \operatorname{Im} (v \circ u) \subset \operatorname{Im} v.
$$

En effet,

\* si $x \in \operatorname{Ker} u$, on a $u(x) = 0$ donc $v(u(x)) = 0$, par linéarité de v, c'est-à-dire $x \in \operatorname{Ker}(v \circ u)$ ;

\* si $y \in \text{Im}(v \circ u)$, il existe $x \in E$ tel que $y = (v \circ u)(x) = v(u(x))$, donc $y \in \text{Im } v$.

- De plus, l'application $v \circ u$ est nulle si, et seulement si, $\operatorname{Im} u \subset \operatorname{Ker} v$. En effet, on a :

$$
\begin{array}{r l} v \circ u = 0 & \Longleftrightarrow \forall x \in E \quad v (u (x)) = 0 \\ & \Longleftrightarrow \forall x \in E \quad u (x) \in \mathrm{Ker} v \\ & \Longleftrightarrow \mathrm{Im} (u) \subset \mathrm{Ker} v. \end{array}
$$

Remarque Une application $u \in \mathcal{L}(E, F)$ est surjective si, et seulement si, Im u = F.

**Théorème 9**

Une application $u \in \mathcal{L}(E, F)$ est injective si, et seulement si, $\operatorname{Ker} u = \{0\}$.

Démonstration. C'est une conséquence du fait que $u$ est en particulier un morphisme de groupe (théorème 12 de la page 685).

Ex. 15. La dérivation $D: \mathcal{C}^{1}(\mathbb{R},\mathbb{R}) \longrightarrow \mathcal{C}^{0}(\mathbb{R},\mathbb{R})$ est une application linéaire non injective $f \longmapsto f'$

puisque son noyau, l'ensemble des applications constantes, est non nul.

Point méthode Pour démontrer qu'une application linéaire est injective, on utilisera systématiquement cette dernière caractérisation à l'aide du noyau. Puisque $\{0\}\subset\operatorname{Ker}u$, il s'agira essentiellement de montrer l'inclusion $\operatorname{Ker}u\subset\{0\}$, c'est-à-dire :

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

- Soit $P \in \mathbb{IK}_{n-1}[X]$ un élément de $\operatorname{Ker} \varphi_n$. Chacun des $x_i$ est donc racine de $P$ ; ces nombres étant deux à deux distincts, le polynôme $P$ possède (au moins) $n$ racines. Or $\deg P \leqslant n-1$ donc $P = 0$ et ainsi $\operatorname{Ker} \varphi_n = \{0\}$. Donc $\varphi_n$ est injective.

- Un polynôme $P$ appartient au noyau de $\varphi$ si, et seulement s'il admet chaque $x_{i}$ pour racine. Comme ce sont des scalaires distincts deux à deux, cela revient à dire que $P$ est divisible par $A = \prod_{i=1}^{n}(X - x_{i})$. Ainsi $\operatorname{Ker} \varphi = \left\{AQ \mid Q \in \mathbb{K}[X]\right\}$.

### II Endomorphismes

### 1 L'anneau des endomorphismes

Proposition 10 (Anneau $\mathcal{L}(E)$ des endomorphismes) L'ensemble $(\mathcal{L}(E), +, \circ)$ est un anneau.

## L3 p. 18, lignes 976-1043
$$

et passant par le point $(1,0,0)$. L'ensemble H est donc un hyperplan affine de $R^{3}$.

### VI Équations linéaires

**Proposition 28**

Soit $u \in \mathcal{L}(E, F)$ et $b \in F$. Si l'ensemble $\mathcal{F}_b$ des solutions de l'équation $u(x) = b$ est non vide, alors c'est un sous-espace affine de $E$ de direction $\operatorname{Ker} u$.

Démonstration page 894

Principe de démonstration. Lorsque $F_{b}$ est non vide, on considère un élément a de F et l'on montre que $F_{b} = a + Ker u$.

On a déjà rencontré le résultat précédent dans divers contextes ; il était alors énoncé sous la forme : « pour obtenir toutes les solutions de l’équation linéaire $u(x) = b$, il suffit d’en connaître une (alors appelée solution particulière) et de lui ajouter toutes les solutions (ou encore la solution générale) de l'équation homogène associée, $u(x) = 0$. Les exemples suivants donnent une reformulation de tels résultats en termes de sous-espaces affines.

<!-- p. 19 -->

Ex. 38. Soit deux fonctions $a$ et $b$ continues sur un intervalle d'intérieur non vide $I$ de IR, ainsi que l'équation différentielle linéaire du premier ordre :

$$
y^{\prime} + a (x) y = b (x).\tag{$(*)\}
$$

$(*)$

On sait, d'après le chapitre 8, que l'équation (\*) possède (au moins) une solution $f_0$, et que $f_0$ est de classe $\mathcal{C}^1$ puisque $f_0' = b - af_0$ est continue, par continuité de $a$ et $b$.

En utilisant l'application linéaire :

$$
\begin{array}{r c l} u: & \mathcal {C}^{1} (I, \mathbb {R}) & \longrightarrow \\ & f & \longmapsto \end{array} \begin{array}{l} \mathcal {C}^{0} (I, \mathbb {R}) \\ \Big (x \mapsto f^{\prime} (x) + a (x) f (x) \Big), \end{array}
$$

le théorème précédent nous dit que l'ensemble des fonctions solutions est un sous-espace affine de l'espace vectoriel des fonctions de classe $C^{1}$, passant par $f_{0}$ et de direction $\operatorname{Ker} u = S_{0}$, ensemble des solutions de l'équation homogène associée.

Comme le sous-espace vectoriel des solutions de l'équation homogène est engendré par une solution non nulle, l'ensemble des solutions de (\*) est une droite affine.

Ex. 39. On dispose d'un résultat analogue pour les solutions d'une équation différentielle linéaire du second ordre à coefficients constants, sauf que le sous-espace vectoriel des solutions de l'équation homogène est, cette fois, engendré par un ensemble de deux fonctions.

Ex. 40. Soit un système linéaire tel que ceux rencontrés au chapitre 19 :

$(\mathcal{S})$

$$
: \left\{ \begin{array}{c} a_{1, 1} x_{1} + \dots + a_{1, j} x_{j} + \dots + a_{1, p} x_{p} = b_{1} \\ \vdots \\ a_{i, 1} x_{1} + \dots + a_{i, j} x_{j} + \dots + a_{i, p} x_{p} = b_{i} \\ \vdots \\ a_{n, 1} x_{1} + \dots + a_{n, j} x_{j} + \dots + a_{n, p} x_{p} = b_{n} \end{array} \right.\tag{S}
$$

où $n \in \mathbb{N}^*$, $p \in \mathbb{N}^*$, $(a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}}$ est une famille d'éléments de $\mathbb{IK}$ indexée par $[1, n] \times [1, p]$ et $(b_1, \ldots, b_n) \in \mathbb{IK}^n$.

En utilisant l'application linéaire :

$$
\begin{array}{c c c} \mathbb {K}^{p} & \longrightarrow & \mathbb {K}^{n} \\ \left( \begin{array}{c} x_{1} \\ \vdots \\ x_{p} \end{array} \right) & \longmapsto & \left( \begin{array}{c} a_{1, 1} x_{1} + \dots + a_{1, p} x_{p} \\ \vdots \\ a_{n, 1} x_{1} + \dots + a_{n, p} x_{p} \end{array} \right) \end{array}
$$

le théorème précédent nous dit que, si le système est compatible, alors l'ensemble de ses solutions est un sous-espace affine de $\mathsf{IK}^p$ passant par une solution particulière et dirigé par l'ensemble des solutions du système homogène associé.

<!-- p. 20 -->
## Démonstrations

Proposition 3 Montrons que $\mathcal{L}(E,F)$ est un sous-espace vectoriel de $F^{E}$.

## L3 p. 20, lignes 1086-1134
$$

$$
\begin{array}{l} \text {(par linéarité de u)} \\ \text { (car u^{-1} \circ u = Id_{E})} \end{array}
$$

ce qui termine la démonstration.

Proposition 8

- Soit $E'$ un sous-espace vectoriel de $E$ ; par définition, on a $u(E') = \{u(x) \mid x \in E'\}$.

\* On a bien $u(E') \subset F$.

\* Puisque $0 \in E'$, on a $0 = u(0) \in u(E')$.

\* Soit $\lambda\in\mathbb{K}$ et $(y_{1},y_{2})\in u(E')^{2}$.

Il existe donc $(x_{1}, x_{2}) \in E'^{2}$ tel que $y_{1} = u(x_{1})$ et $y_{2} = u(x_{2})$ et alors :

$$
\lambda y_{1} + y_{2} = \lambda u (x_{1}) + u (x_{2}) = u (\lambda x_{1} + x_{2}).
$$

Comme $E'$ est un sous-espace vectoriel de $E$, on a $\lambda x_1 + x_2 \in E'$ donc $\lambda y_1 + y_2 \in u(E')$. Par suite, $u(E')$ est un sous-espace vectoriel de $F$.

- Soit $F'$ un sous-espace vectoriel de $F$ ; par définition, on a $u^{-1}(F') = \{x \in E : u(x) \in F'\}$.
\* On a bien $u^{-1}(F') \subset E$.

<!-- p. 21 -->
\* Comme u est linéaire, on a $u(0)=0\in F'$ donc $0\in u^{-1}(F')$.

\* Soit $(x_{1}, x_{2}) \in u^{-1}(F')^{2}$ et $\lambda \in \mathbb{K}$. On a alors:

$$
u (\lambda x_{1} + x_{2}) = \lambda u (x_{1}) + u (x_{2}).
$$

Étant donné que $u(x_1) \in F'$ et $u(x_2) \in F'$, et que $F'$ est un sous-espace vectoriel, on en déduit que $u(\lambda x_1 + x_2) \in F'$ donc $\lambda x_1 + x_2 \in u^{-1}(F')$.

Par suite, $u^{-1}(F')$ est un sous-espace vectoriel de E.

### Proposition 12

- Soit $(x,y)\in E^{2}$ et $\lambda\in\mathbb{K}$.

Écrivons $x = x_{1} + x_{2}$ et $y = y_{1} + y_{2}$ avec $\left((x_{1}, x_{2}), (y_{1}, y_{2})\right) \in (F_{1} \times F_{2})^{2}$.

On a alors $\lambda x + y = \underbrace{\lambda x_1 + y_1}_{\in F_1} + \underbrace{\lambda x_2 + y_2}_{\in F_2}$ donc :

## L3 p. 24, lignes 1378-1392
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

## L5 p. 3, lignes 37-71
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

Méthode 18.9.— Comment montrer que $f \in \mathcal{L}(E, F)$ est un isomorphisme. Soit $f \in \mathcal{L}(E, F)$ une application linéaire entre deux espaces vectoriels de dimensions finies. La caractérisation des isomorphismes en dimension finie est incontournable. Pour prouver que $f$ est un isomorphisme de $E$ sur $F$.

1 On vérifie que $\dim E = \dim F$ (sinon, il ne peut exister d'isomorphisme de E sur F!)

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

## L8 p. 4, lignes 26-65
Lorsque $E = F$, on dit qu'un endomorphisme bijectif $f: E \to E$ est appelé un automorphisme.

Proposition 17.12.— Isomorphisme réciproque —. Soit $f$ un isomorphisme de $E$ sur $F$. Alors

$f^{-1}$ est un isomorphisme de $F$ sur $E$, appelé isomorphisme réciproque de $f$.

Définition : Soit E un espace vectoriel. L'ensemble des automorphismes de E est appelé le groupe linéaire de E. On le note GL(E).

Image et noyau d'une application linéaire

Définition : Soit $f: E \to F$ une application linéaire. On appelle

- image de $f$ le sous-ensemble de $F$, $\operatorname{Im} f = \{f(x); x \in E\} = \{y \in F \mid \exists x \in E; f(x) = y\}$ ;

- noyau de $f$ le sous-ensemble de $E$, $\operatorname{Ker} f = \{x \in E \mid f(x) = 0_F\}$.

Proposition 17.13.— Soit $E, F$ des $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$. Alors

- Im $f$ est un sous-espace vectoriel de $F$ - Ker $f$ est un sous-espace vectoriel de $E$

Remarque : plus généralement, étant donné $f \in \mathcal{L}(E, F)$.

- L'image directe par $f$ d'un sous-espace de $E$ est un sous-espace vectoriel de $F$.

- L'image réciproque par $f$ d'un sous-espace de $F$ est un sous-espace vectoriel de $E$.

Théorème 17.14.— Caractérisation des applications linéaires injectives/surjectives
Soit E, F des K-espaces vectoriels et f ∈ L(E, F) une application linéaire de E vers F, alors

- $f: E \to F$ est surjective si et seulement si. Im $f = F$.

- $f: E \to F$ est injective si et seulement si. Ker $f = \{0_E\}$.

<!-- p. 5 -->
- La projection (ou projecteur) de $E$ sur $F$ parallèlement à $G$ est l'application, notée $p: E \to E$ définie par :

Pour tout $x \in E$ tel que $x = x_F + x_G$, $p(x) = x_F$.

La projection $p$ est un endomorphisme de $E$ qui vérifie

## L8 p. 9, lignes 170-282
② Vérifier que $f: E \to E$ est linéaire comme ci-dessus.

### Image et noyau d'une application linéaire

Avec l'introduction au prochain chapitre des concepts de base d'un espace vectoriel et de dimension d'un espace vectoriel, nous aurons d'autres méthodes qui permettent de déterminer l'image et le noyau d'une application linéaire. Ici encore, nous appliquons simplement les définitions.

<!-- p. 10 -->
Méthode 17.7.— Comment déterminer le noyau d'une application linéaire
Soit $f \in \mathcal{L}(E, F)$ une application linéaire. Un vecteur $x \in E$ appartient à Ker $f$ si et seulement si $x$ est solution de l'équation vectorielle :

$$
f (x) = 0_{F}\tag{$(E_{0}) \}
$$

$(E_0)$

Ainsi, Ker f est simplement l'ensemble des solutions de l'équation vectorielle $(E_{0})$.

1 En traduisant cette équation, on obtient souvent un système d'équations linéaires homogène.

② On résout ce système grâce à la méthode du pivot de Gauss (méthode 5.3) : on obtient ainsi une famille génératrice de Ker f.

Exemple : reprenons l'application $f \in \mathcal{L}(\mathbb{R}^{3}, \mathbb{R}^{2})$ définie à l'exemple précédent.

- Déterminons le noyau de $f$ : il s'agit de résoudre dans $\mathbb{R}^{3}$ l'équation vectorielle

$$
f (x) = 0_{F} \iff (3 x_{1} + x_{2} - x_{3}; x_{1} + x_{2} + x_{3}) = (0, 0)\tag{$(E_{0}) \}
$$

$(E_0)$

① Cette équation vectorielle se traduit par un système d'équations linéaires homogène :

$$
(E_{0}) \quad \Longleftrightarrow \quad \left\{ \begin{array}{cccc} 3 x_{1} & + x_{2} & -x_{3} & = 0 \\ x_{1} & + x_{2} & + x_{3} & = 0 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{cccc} 3 x_{1} & + x_{2} & -x_{3} & = 0 \\ & 2 x_{2} & + 4 x_{3} & = 0 \end{array} \right.
$$

Ce système est échelonné, de rang 2. Il admet une variable libre. On résout par remontée : il en résulte $x_{1}=x_{3}$ ; $x_{2}=-2x_{3}$.

2 Ainsi,

$$
\begin{array}{r c l} \text {Ker} f & = & \{(x_{1}, x_{2}, x_{3}) \in \mathbb {R}^{3} \mid x_{1} = x_{3}; x_{2} = -2 x_{3} \} \\ & = & \{(x_{3},-2 x_{3}, x_{3}); x_{3} \in \mathbb {R} \} = \text {Vect} \{(1,-2, 1) \} \end{array}
$$

En conclusion, Ker $f$ est le sous-espace vectoriel de $\mathbb{R}^{3}$ engendré par le vecteur $u = (1, -2, 1)$.

Méthode 17.8.— Comment déterminer l'image d'une application linéaire
Soit $f \in \mathcal{L}(E, F)$ une application linéaire. Un vecteur $y \in F$ appartient à Im $f$ si et seulement si il existe $x \in E$ solution de l'équation vectorielle :

$$
f (x) = y\tag{E}
$$

$(E)$

1 En traduisant cette équation, on obtient souvent un système d'équations linéaires. On l'échelonne à l'aide de la méthode du pivot de Gauss.

② Le vecteur y appartient à Im f si le système obtenu est compatible. C'est le cas lorsque toutes les équations auxiliaires sont vérifiées!

### Mise en œuvre : exercice 17.8, exercice 17.9

Exemple : reprenons l'application $f \in \mathcal{L}(\mathbb{R}^{3}, \mathbb{R}^{2})$ définie à l'exemple précédent.

- Déterminons l'image de $f$ : soit $y = (y_{1}, y_{2}) \in \mathbb{R}^{2}$. $y$ appartient à $\operatorname{Im} f$ si et seulement si l'équation vectorielle $(E)$ est compatible, où

$$
f (x) = y \iff (3 x_{1} + x_{2} - x_{3}; x_{1} + x_{2} + x_{3}) = (y_{1}, y_{2})\tag{E}
$$

$(E)$

<!-- p. 11 -->
1 Cette équation vectorielle se traduit par le système :

$$
(E_{0}) \quad \Longleftrightarrow \quad \left\{ \begin{array}{cccc} 3 x_{1} & + x_{2} & -x_{3} & = y_{1} \\ x_{1} & + x_{2} & + x_{3} & = y_{2} \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{cccc} 3 x_{1} & + x_{2} & -x_{3} & = y_{1} \\ & 2 x_{2} & + 4 x_{3} & = 3 y_{2} - y_{1} \end{array} \right.
$$

② Ce système est échelonné, de rang 2. Il n'admet aucune équation de compatibilité! il est donc compatible quel que soit le second membre $y = (y_1, y_2) \in \mathbb{R}^2$. Ainsi, $\operatorname{Im} f = \mathbb{R}^2$.

### Applications linéaires injectives, surjectives, isomorphismes

Soit $f:E\to F$ une application linéaire. Comme pour toute fonction, on peut s'intéresser à savoir si $f$ est injective, surjective, voire bijective. Toutes les méthodes présentées au Chapitre Ensembles et applications sont utilisées pour le cas particulier des applications linéaires. Nous présentons ici des méthodes spécifiques aux applications linéaires.

Méthode 17.9.— Comment montrer que f est injective ou surjective
Soit $f:E\to F$ une application linéaire.

- Pour montrer que $f$ est injective, on utilise systématiquement le théorème 17.14 : $f$ est injective si et seulement si $\operatorname{Ker} f = \{0_E\}$. Pour cela,

1 Soit $x \in E$. On suppose que $x \in \operatorname{Ker} f$, c'est-à-dire que $f(x) = 0_F$.

② On montre que $x = 0_{E}$.

- Pour montrer que $f$ est surjective, on peut utiliser le théorème 17.14 : $f$ est surjective si et seulement si $\operatorname{Im} f = F$.

Mise en œuvre : exercice 17.9.

Exemple : nous avons déjà calculé image et noyau de l'application $f: \mathbb{R}^{3} \to \mathbb{R}^{2}$ l'application définie par : $\forall(x_{1}, x_{2}, x_{3}) \in \mathbb{R}^{3}$, $f(x_{1}, x_{2}, x_{3}) = (3x_{1} + x_{2} - x_{3}; x_{1} + x_{2} + x_{3})$.

- $\operatorname{Ker} f = \operatorname{Vect}(u) \neq \{0_{\mathbb{R}^3}\}$. Donc $f$ n'est pas injective.

- $\operatorname{Im} f = \mathbb{R}^2$, donc $f$ est surjective.

### Méthode 17.10.— Comment montrer que f est un isomorphisme

Soit $f:E\to F$ une application. Pour montrer que $f$ est un isomorphime, vous devez :

1 Montrer que $f:E\to F$ est linéaire.

② Montrer que $f:E\to F$ est bijective. Pour cela, vous pouvez :

## L10 p. 11, lignes 373-395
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

La preuve du théorème 2 est une conséquence directe du théorème suivant, vu dans le chapitre sur les matrices :

<!-- p. 12 -->
Théorème 3.

Les assertions suivantes sont équivalentes :

## L10 p. 39, lignes 848-958
(f) $\mathcal{C}^0 ([0,1],\mathbb{R})\longrightarrow \mathbb{R},\quad f\longmapsto \max_{x\in [0,1]}f(x)$

(g) $\mathbb{R}_3[X] \longrightarrow \mathbb{R}_3[X]$, $P(X) \longmapsto P(X + 1) - P(0)$

2. Soient $f, g: M_n(\mathbb{R}) \longrightarrow M_n(\mathbb{R})$ définies par $A \longmapsto \frac{A + A^T}{2}$ et $A \longmapsto \frac{A - A^T}{2}$. Montrer que $f$ et $g$ sont des applications linéaires. Montrer que $f(A)$ est une matrice symétrique, $g(A)$ une matrice antisymétrique et que $A = f(A) + g(A)$. En déduire que les matrices symétriques et les matrices antisymétriques sont en somme directe dans $M_n(\mathbb{R})$. Caractériser géométriquement $f$ et $g$.

### 8. Application linéaire (fin)

### 8.1. Image d'une application linéaire

Commençons par des rappels. Soient $E$ et $F$ deux ensembles et $f$ une application de $E$ dans $F$. Soit $A$ un sous-ensemble de $E$. L'ensemble des images par $f$ des éléments de $A$, appelé image directe de $A$ par $f$, est noté $f(A)$. C'est un sous-ensemble de $F$. On a par définition :

$$
f (A) = \left\{f (x) \mid x \in A \right\}.
$$

Dans toute la suite, E et F désigneront des K-espaces vectoriels et $f : E \to F$ sera une application linéaire. $f(E)$ s'appelle l'image de l'application linéaire f et est noté Im f.

Proposition 8 (Structure de l'image d'un sous-espace vectoriel).

1. Si $E'$ est un sous-espace vectoriel de E, alors $f(E')$ est un sous-espace vectoriel de F.

2. En particulier, Im f est un sous-espace vectoriel de F.

Remarque.

On a par définition de l'image directe $f(E)$ :

f est surjective si et seulement si Im f = F.

Démonstration. Tout d'abord, comme $0_E \in E'$ alors $0_F = f(0_E) \in f(E')$. Ensuite on montre que pour tout couple $(y_1, y_2)$ d'éléments de $f(E')$ et pour tous scalaires $\lambda, \mu$, l'élément $\lambda y_1 + \mu y_2$ appartient à $f(E')$. En effet :

$$
y_{1} \in f (E^{\prime}) \Longleftrightarrow \exists x_{1} \in E^{\prime}, f (x_{1}) = y_{1}
$$

$$
y_{2} \in f (E^{\prime}) \Longleftrightarrow \exists x_{2} \in E^{\prime}, f (x_{2}) = y_{2}.
$$

<!-- p. 40 -->
Comme f est linéaire, on a

$$
\lambda y_{1} + \mu y_{2} = \lambda f (x_{1}) + \mu f (x_{2}) = f (\lambda x_{1} + \mu x_{2}).
$$

Or $\lambda x_{1} + \mu x_{2}$ est un élément de $E'$, car $E'$ est un sous-espace vectoriel de E, donc $\lambda y_{1} + \mu y_{2}$ est bien un élément de $f(E')$.

### 8.2. Noyau d'une application linéaire

Définition 7 (Définition du noyau).

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f$ une application linéaire de $E$ dans $F$. Le $noyau$ de $f$, noté $\operatorname{Ker}(f)$, est l'ensemble des éléments de $E$ dont l'image est $0_{F}$ :

$$
\mathrm{Ker} (f) = \left\{x \in E \mid f (x) = 0_{F} \right\}
$$

Autrement dit, le noyau est l'image réciproque du vecteur nul de l'espace d'arrivée : $\text{Ker}(f) = f^{-1}\{0_F\}$.

### Proposition 9.

Soient E et F deux K-espaces vectoriels et f une application linéaire de E dans F. Le noyau de f est un sous-espace vectoriel de E.

Démonstration. $\operatorname{Ker}(f)$ est non vide car $f(0_E) = 0_F$ donc $0_E \in \operatorname{Ker}(f)$. Soient $x_1, x_2 \in \operatorname{Ker}(f)$ et $\lambda, \mu \in \mathbb{K}$. Montrons que $\lambda x_1 + \mu x_2$ est un élément de $\operatorname{Ker}(f)$. On a, en utilisant la linéarité de $f$ et le fait que $x_1$ et $x_2$ sont des éléments de $\operatorname{Ker}(f): f(\lambda x_1 + \mu x_2) = \lambda f(x_1) + \mu f(x_2) = \lambda 0_F + \mu 0_F = 0_F$.

### Exemple 27.

Reprenons l'exemple de l'application linéaire f définie par

$$
\begin{array}{r c l} f: & \mathbb {R}^{3} & \to \\ (x, y, z) & \mapsto & (-2 x, y + 3 z) \end{array}
$$

- Calculons le noyau $\text{Ker}(f)$.

$$
\begin{array}{r l} (x, y, z) \in \mathrm{Ker} (f) & \Longleftrightarrow f (x, y, z) = (0, 0) \\ & \Longleftrightarrow (-2 x, y + 3 z) = (0, 0) \\ & \Longleftrightarrow \left\{ \begin{array}{r c l} - 2 x & = & 0 \\ y + 3 z & = & 0 \end{array} \right. \\ & \Longleftrightarrow (x, y, z) = (0,-3 z, z), \quad z \in \mathbb {R} \end{array}
$$

Donc $\operatorname{Ker}(f) = \left\{(0, -3z, z) \mid z \in \mathbb{R}\right\}$. Autrement dit, $\operatorname{Ker}(f) = \operatorname{Vect}\left\{(0, -3, 1)\right\}$ : c'est une droite vectorielle.

- Calculons l'image de $f$. Fixons $(x', y') \in \mathbb{R}^2$.

$$
\begin{array}{r c l} (x^{\prime}, y^{\prime}) = f (x, y, z) & \Longleftrightarrow & (-2 x, y + 3 z) = (x^{\prime}, y^{\prime}) \\ & \Longleftrightarrow & \left\{ \begin{array}{r c l} - 2 x & = & x^{\prime} \\ y + 3 z & = & y^{\prime} \end{array} \right. \end{array}
$$

On peut prendre par exemple $x = -\frac{x'}{2}$, $y' = y$, $z = 0$. Conclusion: pour n'importe quel $(x', y') \in \mathbb{R}^2$, on a $f(-\frac{x'}{2}, y', 0) = (x', y')$. Donc $\operatorname{Im}(f) = \mathbb{R}^2$, et $f$ est surjective.

### Exemple 28.

Soit $A \in M_{n,p}(\mathbb{R})$. Soit $f: \mathbb{R}^p \longrightarrow \mathbb{R}^n$ l'application linéaire définie par $f(X) = AX$. Alors $\text{Ker}(f) = \{X \in \mathbb{R}^p \mid AX = 0\}$ : c'est donc l'ensemble des $X \in \mathbb{R}^p$ solutions du système linéaire homogène $AX = 0$. On verra plus tard que $\text{Im}(f)$ est l'espace engendré par les colonnes de la matrice $A$.

<!-- p. 41 -->
Le noyau fournit une nouvelle façon d'obtenir des sous-espaces vectoriels.

### Exemple 29.

Un plan $\mathcal{P}$ passant par l'origine, d'équation $(ax + by + cz = 0)$, est un sous-espace vectoriel de $\mathbb{R}^3$. En effet, soit $f: \mathbb{R}^3 \to \mathbb{R}$ l'application définie par $f(x, y, z) = ax + by + cz$. Il est facile de vérifier que $f$ est linéaire, de sorte que $\operatorname{Ker} f = \left\{(x, y, z) \in \mathbb{R}^3 \mid ax + by + cz = 0\right\} = \mathcal{P}$ est un sous-espace vectoriel.

### Exemple 30.

Soient $E$ un $\mathbb{K}$ -espace vectoriel, $F$ et $G$ deux sous-espaces vectoriels de $E$, supplémentaires: $E = F \oplus G$. Soit $p$ la projection sur $F$ parallèlement à $G$. Déterminons le noyau et l'image de $p$.

Un vecteur $u$ de $E$ s'écrit d'une manière unique $u = v + w$ avec $v \in F$ et $w \in G$ et par définition $p(u) = v$.

## L10 p. 41, lignes 960-1011
- $\operatorname{Ker}(p) = G$ : le noyau de $p$ est l'ensemble des vecteurs $u$ de $E$ tels que $\nu = 0$, c'est donc $G$.

- $\operatorname{Im}(p) = F$. Il est immédiat que $\operatorname{Im}(p) \subset F$. Réciproquement, si $u \in F$ alors $p(u) = u$, donc $F \subset \operatorname{Im}(p)$. Conclusion :

$$
\operatorname{Ker} (p) = G \qquad \text {et} \qquad \operatorname{Im} (p) = F.
$$

Théorème 5 (Caractérisation des applications linéaires injectives).

Soient E et F deux K-espaces vectoriels et f une application linéaire de E dans F. Alors :

$$
f \text {injective} \iff \operatorname{Ker} (f) = \left\{0_{E} \right\}
$$

Autrement dit, $f$ est injective si et seulement si son noyau ne contient que le vecteur nul. En particulier, pour montrer que $f$ est injective, il suffit de vérifier que :

$$
\mathrm{si} f (x) = 0_{F} \text { alors } x = 0_{E}.
$$

Démonstration.

- Supposons que $f$ soit injective et montrons que $\operatorname{Ker}(f) = \{0_E\}$. Soit $x$ un élément de $\operatorname{Ker}(f)$. On a $f(x) = 0_F$. Or, comme $f$ est linéaire, on a aussi $f(0_E) = 0_F$. De l'égalité $f(x) = f(0_E)$, on déduit $x = 0_E$ car $f$ est injective. Donc $\operatorname{Ker}(f) = \{0_E\}$.

- Réciproquement, supposons maintenant que $\operatorname{Ker}(f) = \{0_E\}$. Soient $x$ et $y$ deux éléments de $E$ tels que $f(x) = f(y)$. On a donc $f(x) - f(y) = 0_F$. Comme $f$ est linéaire, on en déduit $f(x - y) = 0_F$, c'est-à-dire $x - y$ est un élément de $\operatorname{Ker}(f)$. Donc $x - y = 0_E$, soit $x = y$.

### Exemple 31.

Considérons, pour $n \geqslant 1$, l'application linéaire

$$
\begin{array}{r c l} f: \mathbb {R}_{n} [ X ] & \longrightarrow & \mathbb {R}_{n + 1} [ X ] \\ P (X) & \longmapsto & X \cdot P (X). \end{array}
$$

Étudions d'abord le noyau de $f$ : soit $P(X) = a_{n}X^{n} + \cdots + a_{1}X + a_{0} \in \mathbb{R}_{n}[X]$ tel que $X \cdot P(X) = 0$. Alors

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

## L14 p. 7, lignes 81-97
$$

Enfin les coordonnées de $e_i$ sont $(0, \ldots, 0, 1, 0, \ldots, 0)$ (avec un 1 en $i$ -ème position), donc $f(e_i) = 1 \cdot v_i = v_i$. Ce qui termine la preuve du théorème.

### 2.2. Rang d'une application linéaire

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et soit $f:E\to F$ une application linéaire. On rappelle que l'on note $f(E)$ par $\operatorname{Im}f$, c'est-à-dire $\operatorname{Im}f=\left\{f(x)|x\in E\right\}$. $\operatorname{Im}f$ est un sous-espace vectoriel de $F$.

Proposition 5.

Si E est de dimension finie, alors :

- $\operatorname{Im} f = f(E)$ est un espace vectoriel de dimension finie.

- $Si(e_1, \ldots, e_n)$ est une base de $E$, alors $\operatorname{Im} f = \operatorname{Vect}\big(f(e_1), \ldots, f(e_n)\big)$.
