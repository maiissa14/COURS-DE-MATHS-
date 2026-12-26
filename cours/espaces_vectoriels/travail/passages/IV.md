# Dossier de la partie IV

## Plan

I. Structure d'espace vectoriel
II. Sous-espaces vectoriels
III. Familles finies de vecteurs
IV. Somme de deux sous-espaces vectoriels
  A. Somme
    1. Définition et propriétés
    2. Exemples
  B. Somme directe
    1. Définition et caractérisations
    2. Exemples
  C. Sous-espaces supplémentaires
    1. Définition et caractérisations
    2. Dans K^n
    3. Fonctions, matrices et polynômes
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
| D10 | IV | R171, R176 | L10 appelle somme directe ce que les autres nomment supplémentaires (il exige F+G=E). Garder L7, L8, L9, L11 : somme directe = unicité de l'écriture dans F+G ; supplémentaires = somme directe et F+G=E. Signaler la différence en une phrase |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-appli-2-p2-1.jpg | plan F, droite G et décomposition x = x_F + x_G par un parallélogramme | R176, R178 |
| ev-dim-finie-appli-3-p28-2.jpg | droites F et G et plan F+G qui les contient | R164 |
| ev-dim-finie-appli-3-p29-1.jpg | F axe des x, G axe des y dans R^3, plan F+G d'équation z = 0 | R169 |
| ev-dim-finie-appli-3-p30-1.jpg | plans F (x = 0) et G (y = 0) de R^3, sécants selon l'axe des z | R170 |
| ev-dim-finie-appli-3-p31-2.jpg | droites F (axe des x), G (axe des y) et G' (x = y) de R^2 | R183 |
| ev-dim-finie-appli-3-p31-3.jpg | plan F et droite G qui le perce en 0 | R187 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L7:l19-1211 | K est R ou C |
| L7:l104-1211 | E est un K-espace vectoriel |
| L7:l499-566 | F1 et F2 sont deux sous-espaces vectoriels de E |
| L8:l1-311 | K est R ou C |
| L9:l78-688 | K est R ou C |
| L10:l186-1200 | K est un corps quelconque dans la source ; ici K est R ou C |
| L11:l24-1513 | K est R ou C |
| L11:l77-1513 | E est un K-espace vectoriel |
| L11:l484-555 | F1 et F2 sont deux sous-espaces vectoriels de E |

## Énoncés des autres parties (pour les renvois)

R4 Huit propriétés des opérations de R^n
R13 Unicité du vecteur nul
R14 Unicité de l'opposé d'un vecteur
R16 Produits par 0, par le vecteur nul et par un opposé
R18 Produit nul : λx = 0 si et seulement si λ = 0 ou x = 0
R19 Soustraction de vecteurs et distributivité
R24 K^n est un K-espace vectoriel
R26 Espace vectoriel produit
R28 Espace vectoriel des applications d'un ensemble dans E
R31 Espace vectoriel des suites à valeurs dans K
R32 Espace vectoriel des matrices de taille (n,p)
R33 Espace vectoriel K[X]
R53 Caractérisation par la stabilité par combinaison linéaire
R55 Un sous-espace vectoriel est un espace vectoriel
R63 Solutions d'un système linéaire homogène
R76 K_n[X] sous-espace vectoriel de K[X]
R78 Intersection de deux sous-espaces vectoriels
R79 Intersection d'une famille de sous-espaces vectoriels
R84 Condition pour que la réunion soit un sous-espace vectoriel
R86 Sous-espace vectoriel engendré par une famille finie
R87 Écriture de Vect et caractérisation de ses éléments
R91 Vect est le plus petit sous-espace contenant la famille
R103 Existence du plus petit sous-espace contenant une partie
R104 Vect A est l'ensemble des combinaisons linéaires de vecteurs
R106 Traduction avec l'existence de coefficients
R114 Sur-famille d'une famille génératrice
R117 Comparaison à une famille génératrice connue
R120 Opérations qui conservent une famille génératrice
R123 Famille liée : scalaires non tous nuls
R134 Famille d'un seul vecteur
R138 Famille liée de deux vecteurs
R140 Famille liée si et seulement si un vecteur est combinaison d
R141 Famille liée de trois vecteurs
R145 Sous-famille d'une famille libre, sur-famille d'une famille
R146 Une famille contenant le vecteur nul est liée
R148 Ajout d'un vecteur à une famille libre
R149 Famille de polynômes de degrés deux à deux distincts
R150 Unicité de la décomposition sur une famille libre
R154 Décomposition d'un vecteur dans une base
R156 Base si et seulement si tout vecteur s'écrit de façon unique
R157 Une famille libre est une base du sous-espace qu'elle engend
R162 Base de K_n[X] formée de polynômes de degrés 0, 1, …, n
R193 Composée et réciproque de translations
R195 a+F est un sous-espace vectoriel si et seulement si a appart
R196 Égalité de a+F et a'+F'
R199 Tout point du sous-espace affine peut servir de point de dép
R203 Intersection de deux sous-espaces affines
R208 Partie d'une partie libre, partie contenant une partie liée
R215 Famille génératrice quelconque
R222 Unicité de la décomposition sur une famille libre quelconque
R223 Décomposition dans une base quelconque
R231 Une famille de plus de n vecteurs de R^n est liée
R234 K[X] n'a pas de famille génératrice finie

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R164 | Somme de deux sous-espaces vectoriels | définition | L7:l387-395,L8:l73-79,L9:l498-506,L9:l508-514,L10:l934-936,L10:l938-944,L10:l946,L11:l382-390 | IV.A.1 | mixte |
| R165 | F+G est le plus petit sous-espace vectoriel contenant F et G | proposition + preuve | L7:l397-403,L7:l1082-1103,L8:l73-79,L9:l127,L9:l482,L10:l949-955,L10:l957-969,L11:l392-396,L11:l1315-1347 | IV.A.1 | mixte |
| R166 | Commutativité, F+{0}, F+E, F+F | propriété | L7:l434-440,L7:l442,L11:l427-433 | IV.A.1 | à compléter : une justification courte par égalité |
| R167 | Somme de deux sous-espaces engendrés | théorème | L9:l516-520 | IV.A.1 | à compléter : preuve par double inclusion |
| R168 | Plan x+y+z=0 et droite x=y=z : la somme est R^3 | exemple | L7:l405-430,L11:l398-423 | IV.A.2 | mixte |
| R169 | Somme de deux axes de R^3 | exemple | L10:l971-983,L10:l979 | IV.A.2 | garder L10 |
| R170 | Deux plans de R^3 : somme sans unicité de l'écriture | exemple | L10:l985-998,L10:l994 | IV.A.2 | garder L10 |
| R171 | Sous-espaces vectoriels en somme directe | définition | L7:l444-446,L7:l454,L9:l522-530,L11:l435-439 | IV.B.1 | mixte |
| R172 | Somme directe et application injective | remarque | L7:l448-452 | IV.B.1 | garder L7 |
| R173 | Caractérisations de la somme directe | proposition + preuve | L7:l456-466,L7:l468,L7:l1105-1140,L9:l131,L9:l532-534,L11:l441-457,L11:l1349-1381 | IV.B.1 | mixte |
| R174 | Montrer qu'une somme est directe | méthode | L7:l470-474,L9:l157-163,L11:l459-463 | IV.B.1 | mixte |
| R175 | Fonctions constantes et fonctions nulles en un point | exemple | L7:l495,L11:l478 | IV.B.2 | mixte |
| R176 | Sous-espaces vectoriels supplémentaires | définition | L7:l481,l499-501,L8:l81-87,L8:l89,L9:l536-546,L10:l1000-1012,L11:l484-488 | IV.C.1 | mixte |
| R177 | Un supplémentaire de F dans E | définition | L7:l540,L9:l536-546,L10:l1022-1024,L11:l527 | IV.C.1 | mixte |
| R178 | Caractérisations des sous-espaces supplémentaires | proposition + preuve | L7:l503-511,L7:l513,L8:l91-93,L9:l135-137,L9:l548-552,L10:l1014-1016,L10:l1018-1020,L11:l490-498,L11:l500 | IV.C.1 | mixte |
| R179 | Unicité de l'écriture et supplémentaires, preuve directe | preuve | L10:l1028-1043 | IV.C.1 | autre preuve de R178 |
| R180 | Supplémentaire et complémentaire | mise en garde | L7:l560,L11:l549 | IV.C.1 | mixte |
| R181 | Un sous-espace a en général plusieurs supplémentaires | mise en garde | L7:l542,L10:l1022-1024,L11:l529 | IV.C.1 | mixte |
| R182 | Montrer que deux sous-espaces sont supplémentaires | méthode | L7:l562-564,L8:l254-282,L9:l157-163,L11:l551-553 | IV.C.1 | mixte |
| R183 | Deux supplémentaires d'une même droite de K^2 | exemple | L7:l544-558,L10:l1047-1067,L10:l1053,L11:l531-545 | IV.C.2 | mixte |
| R184 | Deux droites distinctes du plan passant par l'origine | exemple | L10:l1069 | IV.C.2 | à compléter : preuve avec Vect(u) et Vect(v), u et v non colinéaires dans R^2 |
| R185 | Plan x+y+z=0 et droite x=y=z supplémentaires | exemple | L7:l483-491,L7:l515-523,L11:l468-476,L11:l504-510 | IV.C.2 | mixte |
| R186 | L'analyse prouve aussi que la somme est directe | remarque | L7:l493 | IV.C.2 | garder L7 |
| R187 | Plan x-y-z=0 et droite y=z=0 supplémentaires | exemple | L10:l1071-1096,L10:l1081 | IV.C.2 | garder L10 |
| R188 | Fonctions paires et fonctions impaires | exemple | L7:l525,L8:l286-309,L10:l1098-1118,L11:l512 | IV.C.3 | mixte |
| R189 | Décomposition exp = ch + sh | exemple | L8:l311 | IV.C.3 | garder L8 |
| R190 | Matrices symétriques et matrices antisymétriques | exemple | L7:l497,L7:l528,L11:l480,L11:l514 | IV.C.3 | à compléter : décomposition par la demi-somme et la demi-différence de M et de sa transposée |
| R191 | Multiples de P et polynômes de degré inférieur à celui de P | exemple | L7:l530-536,L11:l517-523 | IV.C.3 | mixte |

# Extraits des sources

## L7 p. 8, lignes 379-572
Remarque Plus généralement, il sera prouvé dans l'exercice 21.6 de la page 770 que si F et G sont deux sous-espaces vectoriels de E, alors $F \cup G$ est un sous-espace vectoriel de E si, et seulement si, $F \subset G$ ou $G \subset F$.

Attention Le complémentaire d'un sous-espace vectoriel n'est jamais un sous-espace vectoriel car il ne contient pas le vecteur nul.

### Somme de deux sous-espaces vectoriels

Définition 4

Étant donné $F_1$ et $F_2$ deux sous-espaces vectoriels de $E$, on appelle somme de $F_1$ et $F_2$, et l'on note $F_1 + F_2$, l'ensemble des vecteurs de $E$ qui s'écrivent comme la somme d'un élément de $F_1$ et d'un élément de $F_2$ :

$$
F_{1} + F_{2} = \left\{x_{1} + x_{2} \mid (x_{1}, x_{2}) \in F_{1} \times F_{2} \right\}.
$$

Proposition 10

La somme de deux sous-espaces vectoriels de E est un sous-espace vectoriel de E contenant $F_{1}$ et $F_{2}$. De plus, si G est un sous-espace vectoriel de E contenant $F_{1}$ et $F_{2}$ alors G contient $F_{1} + F_{2}$.

Démonstration page 767

Reformulation De manière informelle, on dit que $F_{1} + F_{2}$ est, au sens de l'inclusion, le plus petit sous-espace vectoriel contenant $F_{1}$ et $F_{2}$.

Ex. 17. Dans IR $^{3}$, considérons les deux sous-espaces vectoriels :

$$
F_{1} = \left\{(x, y, z) \in \mathbb {R}^{3}: x + y + z = 0 \right\} \quad \text { et } \quad F_{2} = \left\{(x, y, z) \in \mathbb {R}^{3}: x = y = z \right\}
$$

et montrons que $F_{1} + F_{2} = IR^{3}$.

Comme, par définition, on a $F_{1} + F_{2} \subset \mathbb{R}^{3}$, démontrons $\mathbb{R}^{3} \subset F_{1} + F_{2}$.

Pour cela, raisonnons par analyse-synthèse. Soit $u = (x,y,z) \in \mathbb{R}^{3}$.

Analyse Soit $u_{1} = (x_{1}, y_{1}, z_{1}) \in F_{1}$ et $u_{2} = (x_{2}, y_{2}, z_{2}) \in F_{2}$. Supposons $u = u_{1} + u_{2}$. On a alors:

$$
\begin{array}{c} x + y + z = (x_{1} + x_{2}) + (y_{1} + y_{2}) + (z_{1} + z_{2}) \\ = (x_{1} + y_{1} + z_{1}) + (x_{2} + y_{2} + z_{2}) = 0 + 3 x_{2}. \end{array}
$$

Ainsi, en posant $s = \frac{1}{3} (x + y + z)$, on a $u_2 = (s, s, s)$ et $u_1 = u - u_2 = (x - s, y - s, z - s)$.

<!-- p. 9 -->
Synthèse On vérifie immédiatement qu'en posant $s = \frac{1}{3} (x + y + z)$, puis $u_{1} = (x - s, y - s, z - s)$ et $u_{2} = (s, s, s)$ on a bien $u_{1} \in F_{1}$, $u_{2} \in F_{2}$ et $u = u_{1} + u_{2}$.

Par suite, on a $F_{1} + F_{2} = R^{3}$.

### Remarques

- Par commutativité de l'addition dans un $\mathbb{K}$ -espace vectoriel, on a :

$$
F_{1} + F_{2} = F_{2} + F_{1}.
$$

- Étant donné un sous-espace vectoriel $F$ d'un espace vectoriel $E$, on vérifie aisément que l'on a $F + \{0\} = F$, $F + E = E$ et $F + F = F$.

### Somme directe de deux sous-espaces vectoriels

On dit que les sous-espaces vectoriels $F_1$ et $F_2$ sont en somme directe si, pour tout $x \in F_1 + F_2$, la décomposition $x = x_1 + x_2$, avec $x_1 \in F_1$ et $x_2 \in F_2$, est unique.

Reformulation Les sous-espaces vectoriels $F_{1}$ et $F_{2}$ sont en somme directe si l'application $F_{1} \times F_{2} \longrightarrow F_{1} + F_{2}$ est injective.

$$
(x_{1}, x_{2}) \longmapsto x_{1} + x_{2}
$$

Notation Lorsque $F_{1}$ et $F_{2}$ sont en somme directe, leur somme se note $F_{1} \oplus F_{2}$.

Proposition 11

Soit $F_1$ et $F_2$ deux sous-espaces vectoriels de $E$. Les assertions suivantes sont équivalentes :

(i) les sous-espaces vectoriels $F_1$ et $F_2$ sont en somme directe ;

(ii) $\forall (x_1, x_2) \in F_1 \times F_2 \quad x_1 + x_2 = 0 \implies (x_1, x_2) = (0, 0)$;

(iii) $F_1 \cap F_2 = \{0\}$.

Démonstration page 767

Principe de démonstration. Montrer la « chaîne d'implications » (i) ⇒ (ii) ⇒ (iii) ⇒ (i).

Point méthode Pour démontrer que $F_{1}$ et $F_{2}$ sont en somme directe, on prouve souvent la propriété $F_{1} \cap F_{2} = \{0\}$. Mais, étant donné que $F_{1} \cap F_{2}$, comme tout sous-espace vectoriel, contient 0, il suffit de montrer $F_{1} \cap F_{2} \subset \{0\}$, i.e.:

$$
\forall x \in E \quad x \in F_{1} \cap F_{2} \Longrightarrow x = 0.
$$

<!-- p. 10 -->

Définition 6 On dit que $F_{1}$ et $F_{2}$ sont deux sous-espaces vectoriels supplémentaires de $E$ si $E = F_{1} \oplus F_{2}$.

Ex. 18. Reprenons les deux sous-espaces vectoriels de IR $^{3}$ de l'exemple 17 :

$$
F_{1} = \left\{(x, y, z) \in \mathbb {R}^{3}: x + y + z = 0 \right\} \quad \text { et } \quad F_{2} = \left\{(x, y, z) \in \mathbb {R}^{3}: x = y = z \right\}
$$

et montrons que $F_{1}$ et $F_{2}$ sont en somme directe.

Soit $u \in F_{1} \cap F_{2}$. Comme $u \in F_{2}$, il existe $x \in IR$ tel que $u = (x, x, x)$. Comme $u \in F_{1}$, on a alors 3x = 0 et donc x = 0; par suite, on a u = 0, ce qui prouve que la somme $F_{1} + F_{2}$ est directe.

Remarque La partie « analyse » du raisonnement de l'exemple 17 permet aussi de montrer que la somme est directe puisqu'elle prouve l'unicité de la décomposition d'un vecteur comme somme d'un élément de $F_1$ et d'un élément de $F_2$.

Ex. 19. Dans $\mathsf{IK}^{\mathbb{R}}$, le sous-espace vectoriel des fonctions constantes et le sous-espace vectoriel des fonctions nulles en 1 sont en somme directe puisqu'une fonction constante et nulle en 1 est nécessairement la fonction nulle.

Ex. 20. Dans $\mathcal{M}_n(\mathbb{IK})$, les sous-espaces vectoriels $\mathcal{S}_n(\mathbb{IK})$ et $\mathcal{A}_n(\mathbb{IK})$ sont en somme directe. En effet, si $M \in \mathcal{S}_n(\mathbb{IK}) \cap \mathcal{A}_n(\mathbb{IK})$, alors on a $M^T = -M$ et $M^T = M$ donc $M = -M$ et $M = 0$.

### Sous-espaces vectoriels supplémentaires

Dans ce qui suit, $F_{1}$ et $F_{2}$ désignent deux sous-espaces vectoriels de E.

Proposition 12

La propriété  $E = F_{1} \oplus F_{2}$  se traduit par l'un des énoncés équivalents suivants :

(i) pour tout  $x \in E$, il existe un unique  $(x_{1}, x_{2}) \in F_{1} \times F_{2}$  tel que  $x = x_{1} + x_{2}$ ;

(ii) la somme  $F_{1} + F_{2}$  est directe et est égale à E;

(iii) on a  $E = F_{1} + F_{2}$  et  $F_{1} \cap F_{2} = \{0\}$.

Démonstration. L'équivalence de (i) et (ii) est évidente avec les définitions. L'équivalence de (iii) avec les autres est une conséquence de la proposition 11 de la page précédente.

Ex. 21. Dans IR $^{3}$, les sous-espaces vectoriels :

$$
F_{1} = \left\{(x, y, z) \in \mathbb {R}^{3}: x + y + z = 0 \right\} \quad \text { et } \quad F_{2} = \left\{(x, y, z) \in \mathbb {R}^{3}: x = y = z \right\}
$$

sont supplémentaires. En effet, on a montré que $IR^{3} = F_{1} + F_{2}$ (exemple 17 de la page 754) et $F_{1} \cap F_{2} = \{0\}$ (exemple 18).

Ex. 22. Dans $E = \mathbb{R}^{\mathbb{R}}$, l'ensemble des fonctions paires et l'ensemble des fonctions impaires sont deux sous-espaces vectoriels, et ils sont supplémentaires puisque toute fonction $f \in E$ se décompose de manière unique en la somme d'une fonction paire et d'une fonction impaire (cf. exercice 1.3 de la page 26).

<!-- p. 11 -->
Ex. 23. Dans $E = \mathcal{M}_n(\mathbb{IK})$, le sous-espace vectoriel des matrices symétriques $S_n(\mathbb{IK})$ et celui des matrices antisymétriques $\mathcal{A}_n(\mathbb{IK})$ sont deux sous-espaces vectoriels supplémentaires puisque toute matrice s'écrit de manière unique comme la somme d'une matrice symétrique et d'une matrice antisymétrique (cf. exemple 21 de la page 680).

Ex. 24. Soit $P \in \mathbb{K}[X] \setminus \{0\}$. Dans $E = \mathbb{K}[X]$, les sous-espaces vectoriels :

$$
F_{1} = \left\{P Q \mid Q \in \mathbb {K} [ X ] \right\} \quad \text { et } \quad F_{2} = \left\{R \in \mathbb {K} [ X ]: \deg (R) < \deg (P) \right\}
$$

sont deux sous-espaces vectoriels supplémentaires de $\mathbb{IK}[X]$. En effet, le théorème de la division euclidienne dans $\mathbb{IK}[X]$ affirme que tout élément de $E$ s'écrit de manière unique comme la somme d'un élément de $F_1$ et d'un élément de $F_2$.

Terminologie Lorsque F et G sont deux sous-espaces vectoriels supplémentaires de E, on dit que G est un supplémentaire de F dans E.

Attention En général, il n'y a pas unicité d'un supplémentaire. Ainsi, on ne parlera jamais « du » supplémentaire de F mais uniquement « d'un » supplémentaire de F.

Ex. 25. Dans $\mathbb{K}^2$, considérons le sous-espace vectoriel $F = \{(x,y) \in \mathbb{K}^2 : y = 0\}$ et les sous-espaces vectoriels :

$$
G_{1} = \left\{(x, y) \in \mathbb {K}^{2}: x = 0 \right\} \quad \text { et } \quad G_{2} = \left\{(x, y) \in \mathbb {K}^{2}: x = y \right\}.
$$

- D'une part, les sous-espaces vectoriels $F$ et $G_{1}$ sont évidemment supplémentaires dans $\mathbb{K}^{2}$ puisque tout élément $(x,y)\in\mathbb{K}^{2}$ s'écrit de manière unique sous la forme $(x,0)+(0,y)$ avec $(x,0)\in F$ et $(0,y)\in G_{1}$.

- D'autre part :

\* tout élément $(x,y)\in\mathbb{K}^{2}$ s'écrit $(x-y,0)+(y,y)$ avec $(x-y,0)\in F$ et $(y,y)\in G_{2}$ donc $F+G_{2}=\mathbb{K}^{2}$ ;

\* si $(x,y)\in F\cap G_{2}$ alors on a x=y=0 donc F et $G_{2}$ sont en somme directe.

Par conséquent, $G_1$ et $G_2$ sont tous deux des sous-espaces vectoriels supplémentaires de $F$.

Attention Ne pas confondre cette notion de supplémentaire avec celle de complémentaire : comme il a été signalé, le complémentaire d'un sous-espace vectoriel de $E$ n'est jamais un sous-espace vectoriel de $E$ puisqu'il ne contient pas 0.

Point méthode Pour démontrer $E = F_1 \oplus F_2$, on peut raisonner par analyse-synthèse pour montrer que tout vecteur de $E$ s'écrit de manière unique comme la somme d'un élément de $F_1$ et d'un élément de $F_2$.

La phase d'analyse fournit l'unicité d'une telle écriture (ce qui prouve que la somme est directe) et celle de synthèse son existence (ce qui montre $F_{1} + F_{2} = E$ ).

### Remarque

Nous verrons dans le chapitre 23 une autre méthode utilisant la notion de dimension.

<!-- p. 12 -->
### 3 Sous-espaces engendrés par une famille finie

## L7 p. 21, lignes 1074-1148
Proposition 9 Posons $F = \bigcap_{i\in I}F_i$.

- Chaque sous-espace vectoriel $F_{i}$ contient 0, donc leur intersection $F$ aussi.

- Soit $(x,y)\in F^{2}$ et $\lambda\in\mathbb{K}$. Pour tout $i\in I$, on a $x\in F_{i}$ et $y\in F_{i}$ donc, comme $F_{i}$ est un sous-espace vectoriel, $\lambda x+y\in F_{i}$. Par suite, $\lambda x+y$ appartient à $F$.

Ainsi, F est un sous-espace vectoriel.

### Proposition 10

- Par définition, on a $F_{1} + F_{2} \subset E$. De plus :

\* le vecteur nul de E appartient à $F_{1}$ et à $F_{2}$ et l'on a $0 = 0 + 0$ donc $0 \in F_{1} + F_{2}$ ;
\* soit $(x, y) \in (F_{1} + F_{2})^{2}$ et $\lambda$ un scalaire. Par définition, il existe $(x_{1}, x_{2}) \in F_{1} \times F_{2}$ et $(y_{1}, y_{2}) \in F_{1} \times F_{2}$ tels que $x = x_{1} + x_{2}$ et $y = y_{1} + y_{2}$. On peut donc écrire :

$$
\lambda x + y = \lambda (x_{1} + x_{2}) + (y_{1} + y_{2}) = (\lambda x_{1} + y_{1}) + (\lambda x_{2} + y_{2}).
$$

Or $x_{1}$ et $y_{1}$ appartiennent à $F_{1}$ qui est un sous-espace vectoriel donc $\lambda x_{1} + y_{1}$ appartient à $F_{1}$. De même, $\lambda x_{2} + y_{2}$ appartient à $F_{2}$. Ainsi, $\lambda x + y$ appartient à $F_{1} + F_{2}$.

Par suite, $F_{1} + F_{2}$ est un sous-espace vectoriel de E.

- De plus, on a $F_{1} \subset F_{1} + F_{2}$.

En effet, si $x \in F_{1}$ alors on peut écrire $x = \underbrace{x}_{\in F_{1}} + \underbrace{0}_{\in F_{2}}$ donc $x \in F_{1} + F_{2}$.

On montre de même $F_{2} \subset F_{1} + F_{2}$.

- Enfin, étant donné un sous-espace vectoriel $G$ contenant $F_1$ et $F_2$, montrons $F_1 + F_2 \subset G$. Soit $x \in F_1 + F_2$ ; il existe $(x_1, x_2) \in F_1 \times F_2$ tel que $x = x_1 + x_2$. Par hypothèse, on a $x_1 \in G$ et $x_2 \in G$ donc $x_1 + x_2 \in G$, c'est-à-dire $x \in G$ et l'inclusion est démontrée.

### Proposition 11

- Montrons $(i) \Rightarrow (ii)$. Supposons donc que $F_1$ et $F_2$ sont en somme directe.

Soit $(x_{1}, x_{2}) \in F_{1} \times F_{2}$ tel que $x_{1} + x_{2} = 0$. On a alors :

$$
\underbrace {x_{1}}_{\in F_{1}} + \underbrace {x_{2}}_{\in F_{2}} = 0 = \underbrace {0}_{\in F_{1}} + \underbrace {0}_{\in F_{2}}.
$$

L'unicité de la décomposition de 0 comme somme d'un élément de $F_{1}$ et d'un élément de $F_{2}$ implique $(x_{1}, x_{2}) = (0, 0)$.

- Montrons $(ii) \Rightarrow (iii)$. Supposons: $\forall(x_1, x_2) \in F_1 \times F_2 \quad x_1 + x_2 = 0 \Rightarrow (x_1, x_2) = (0, 0)$. Soit $x \in F_1 \cap F_2$. On a alors $-x \in F_1 \cap F_2$ et l'on peut écrire :

$$
\underbrace {x}_{\in F_{1}} + \underbrace {(-x)}_{\in F_{2}} = 0,
$$

ce qui implique $x = 0$ et ainsi $F_{1} \cap F_{2} \subset \{0\}$. L'inclusion réciproque étant immédiate, on a donc l'égalité $F_{1} \cap F_{2} = \{0\}$.

<!-- p. 22 -->
- Montrons $(iii) \Rightarrow (i)$. Supposons $F_1 \cap F_2 = \{0\}$.

Soit $x \in F_{1} + F_{2}$ ayant deux décompositions :

$$
x = x_{1} + x_{2} \quad \text {et} \quad x = y_{1} + y_{2} \quad \text {avec} \quad (x_{1}, y_{1}) \in F_{1}^{2} \quad \text {et} \quad (x_{2}, y_{2}) \in F_{2}^{2}.
$$

Comme $F_{1}$ et $F_{2}$ sont des sous-espaces vectoriels de $E$, on a :

$$
x_{1} - y_{1} \in F_{1} \quad \text { et } \quad y_{2} - x_{2} \in F_{2}.
$$

Par suite, $x_{1}-y_{1}=y_{2}-x_{2}\in F_{1}\cap F_{2}$ donc $x_{1}-y_{1}=y_{2}-x_{2}=0$ ; on en déduit $x_{1}=y_{1}$ et $y_{2}=x_{2}$, ce qui prouve l'unicité de la décomposition.

### Proposition 13

- Par définition, on a $\operatorname{Vect}(x_1, \ldots, x_n) \subset E$.

- Le vecteur nul est combinaison linéaire de $x_{1},\ldots,x_{n}$ (il suffit de prendre tous les scalaires nuls).

- Étant donné $(x,y)\in\left(\operatorname{Vect}(x_{1},\ldots,x_{n})\right)^{2}$ et $\lambda\in\mathbb{K}$, on peut trouver $(\lambda_{1},\ldots,\lambda_{n})\in\mathbb{K}^{n}$

## L8 p. 2, lignes 65-101
$$

- Si A une partie de E, on appelle combinaison linéaire de vecteurs de A, toute combinaison linéaire d'une famille finie de vecteurs de A.

Remarque : une combinaison linéaire d'une famille de vecteurs est toujours une somme finie.

Proposition-Définition 17.5.— Soit E un K-espace vectoriel, A une partie de E. On appelle sous-espace vectoriel engendré par A, et on note Vect(A) l'ensemble de toutes les combinaisons linéaires de vecteurs de A. Vect(A) est le plus petit sous-espace vectoriel de E contenant A.

### Sous-espaces supplémentaires

Proposition-Définition 17.6.— Soit F et G deux sous-espaces vectoriels d'un même K-espace vectoriel E, on note  $F + G$  l'ensemble de tous les vecteurs de E somme d'un vecteur de F et d'un vecteur de G:

[  F + G = \{x + y; x \in F, y \in G\} = \{v \in E \mid \exists(x, y) \in F \times G, v = x + y\}.  ]

F + G est un sous-espace vectoriel de E, appelé somme de F et G.

### Définition : Soit E un K-espace vectoriel.

On dit que deux sous-espaces F et G de E sont supplémentaires dans E, et on note $E = F \oplus G$ si :

- $F + G = E$ : tous les vecteurs de $E$ peuvent s'exprimer comme une somme d'un vecteur de $F$ et d'un vecteur de $G$ ;

- $F \cap G = \{0_E\}$ : le seul vecteur commun à $F$ et $G$ est le vecteur nul.

![Figure](figures/ev-appli-2-p2-1.jpg)

Proposition 17.7.— Caractérisation des sous-espaces supplémentaires —. Soit F et G, deux sous-espaces vectoriels dans un espace vectoriel E.

$F\oplus G = E$ ssi pour tout $v\in E$ ,il existe $(x,y)\in E^{2}$ ,unique tel que $\begin{array}{ll}\bullet & v = x + y\\ \bullet & x\in F\\ \bullet & y\in G \end{array}$

<!-- p. 3 -->
### Familles finies de vecteurs de E

### Familles libres et génératrices de E

Définition : Soit E un espace vectoriel, $\mathcal{F} = (x_{1},\ldots ,x_{p})$ une famille de vecteurs de $E$. On dit que :

## L8 p. 7, lignes 246-312
{ 0 } { = } { - ( \lambda \cdot x_{1} + x_{1}^{\prime} ) + 3 ( \lambda \cdot x_{2} + x_{2}^{\prime} ) + ( \lambda \cdot x_{3} + x_{3}^{\prime} ) + ( \lambda \cdot x_{4} + x_{4}^{\prime} ) - 4 ( \lambda \cdot x_{5} + x_{5}^{\prime} ) }
$$

Ainsi, le vecteur $\lambda\cdot x+x'$ appartient à $F$.

Ceci étant vrai pour tout couple $(x, x') \in F^2$ et pour tout $\lambda \in \mathbb{R}$, on peut conclure que $F$ est un sous-espace vectoriel de $\mathbb{R}^5$. C'est donc en particulier un $\mathbb{R}$ -espace vectoriel.

<!-- p. 8 -->
### Sous-espaces supplémentaires

Méthode 17.5.— Comment montrer que des sous-espaces sont supplémentaires

Soit F et G, deux sous-espaces d'un espace vectoriel E. Pour montrer que F et G sont

deux supplémentaires de E, deux pistes sont envisageables.

▶ À l'aide de la définition de sous-espaces supplémentaires :

① Montrer que  $F \cap G = \{0_E\}$, pour cela prendre un vecteur arbitraire  $x \in F \cap G$,

puis montrer que  $x = 0_E$.

② Montrer que  $F + G = E$, pour cela prendre un vecteur arbitraire  $x \in E$  et

«deviner» une décomposition  $x = x_F + x_G$, avec  $x_F$  dans F et  $x_G$  dans G.

▶ À l'aide de la caractérisation des sous-espaces supplémentaires :

Soit  $x \in E$  un vecteur arbitraire. Il s'agit de montrer, par analyse-synthèse, qu'il

existe un couple  $(x_F, x_G) \in E^2$, unique, tel que

- $x = x_F + x_G$

- $x_F \in F$

- $x_G \in G$

### Mise en œuvre : exercice 17.6.

Exemple : en notant respectivement P et I l'ensemble des fonctions paires et impaires définies de R dans R, montrer que les deux ensembles P et I sont deux sous-espaces supplémentaires dans l'espace vectoriel $\mathcal{F}(\mathbb{R},\mathbb{R})$.

Attention à ne rien oublier et également à adapter les notations au problème considéré : il serait malvenu de noter les vecteurs de l'espace $\mathcal{F}(\mathbb{R},\mathbb{R})$ par les lettres $x$ ou $x'$ car il s'agit en fait de fonctions. On prendra plutôt les lettres $f$ ou $g$.

- On montre que les ensembles $\mathfrak{P}$ et $\mathfrak{I}$ sont deux sous-espaces de l'espace vectoriel de référence $\mathcal{F}(\mathbb{R},\mathbb{R})$. Détaillons la rédaction pour $\mathfrak{P}$.

La fonction nulle $f: x \to 0$ est une fonction paire car : $\forall x \in R$, $f(-x) = 0 = f(x)$.

Ensuite, soit $f$ et $g$ dans $\mathfrak{P}$ puis $\lambda$ dans $\mathbb{R}$. Alors :

$$
\forall x \in \mathbb {R}, (\lambda \cdot f + g) (-x) = \lambda \cdot f (-x) + g (-x) = \lambda \cdot f (x) + g (x) = (\lambda \cdot f + g) (x).
$$

La fonction $(\lambda \cdot f + g)$ est encore dans l'ensemble P.

- On montre ensuite que $\mathcal{F}(\mathbb{R},\mathbb{R}) = \mathfrak{P} \oplus \mathfrak{I}$ à l'aide de la définition.

1 Soit f une fonction dans $P \cap J$.

Soit $x \in R$. Comme la fonction f est paire, alors $f(x) = f(-x)$ et comme la fonction f est également impaire, alors $f(x) = -f(-x)$, d'où $f(x) = -f(x)$ et $f(x) = 0$. La fonction f est la fonction nulle.
[2] Soit f une fonction de R dans R.

En posant $g: x \mapsto \frac{f(x) + f(-x)}{2}$ et $h: x \mapsto \frac{f(x) - f(-x)}{2}$, alors les fonctions g et h sont respectivement paires et impaires et $f = g + h$.

En guise d'illustration, on sait que la fonction exponentielle se décompose donc d'une seule façon en une fonction paire plus une fonction impaire. Voici cette décomposition : exp = ch + sh.

## L9 p. 4, lignes 119-145
- En multipliant un vecteur par un scalaire non nul.

- En ajoutant à un vecteur une combinaison linéaire des autres.

- En retirant un vecteur qui soit combinaison linéaire des autres.

- Déf : Somme de deux sous-espaces vectoriels.

- [Th]: La somme de deux sous-espaces vectoriels est un sous-espace vectoriel.

- Déf : Somme directe.

- Th : Caractérisation de la somme directe par l'intersection nulle.

- Déf : Sous espaces vectoriels supplémentaires dans $E$.

- Th : Caractérisation de sous-espaces vectoriels supplémentaires de $E$ par unicité de la décomposition.

- Th : $F$ et $G$ sont deux sous-espaces vectoriels supplémentaires de $E \Leftrightarrow E = F + G$ et $F \cap G = \{0\}$.

### SAVOIR-FAIRE

- Démontrer que $F$ est un sous-espace vectoriel de $E$ car $0 \in F$ et $F$ stable par combinaison linéaire.

- Justifier que $F$ n'est pas un sous-espace vectoriel de $E$ en montrant que $0 \notin F$.

- Justifier que $F$ n'est pas un sous-espace vectoriel de $E$ en trouvant une combinaison linéaire de vecteurs de $F$ qui n'est pas dans $F$.

## L9 p. 4, lignes 149-171
- Justifier que $F$ est un sous-espace vectoriel en reconnaissant une intersection de sous-espaces vectoriels.

- Justifier que $F$ est un sous-espace vectoriel en montrant qu'il est engendré par une famille finie de vecteurs.

- Déterminer une famille génératrice d'un espace vectoriel.

- Justifier qu'un vecteur appartient à $F + G$.

- Justifier qu'une somme de sous-espaces vectoriels est directe.

- Justifier que deux sous-espaces vectoriels sont en somme directe dans un espace vectoriel par unicité de la décomposition.

- Justifier que deux sous-espaces vectoriels sont en somme directe dans un espace vectoriel en montrant que la somme c'est $E$ et

que l'intersection est réduite au vecteur nul.

### B. Espaces vectoriels de dimension finie

### CONNAÎTRE

- Déf : Famille libre.

- Prop : Si on enlève un vecteur à une famille libre, elle reste libre.

## L9 p. 8, lignes 474-560
Soit E un K-espace vectoriel. Soit  $n \in N^{*}$.

On dit que les vecteurs  $u_{1}, u_{2}, \ldots, u_{n}$  forment une famille génératrice de E (ou qu'ils engendrent E) si E est un K-espace vectoriel engendré par  $u_{1}, u_{2}, \ldots, u_{n}$, ie si  $E = \text{Vect}(u_{1}, u_{2}, \ldots, u_{n})$.

Autrement dit, si tout vecteur de E est une combinaison linéaire de  $u_{1}, u_{2}, \ldots, u_{n}$.

<!-- p. 9 -->
Soit E un K-espace vectoriel. Soit F et G deux sous-espaces vectoriels de E. La somme  $F + G$  est un sous-espace vectoriel de E.

Soit E un K-espace vectoriel et  $\mathcal{F}=(u_{1},u_{2},...,u_{n})$  une famille génératrice de E.

Alors les familles suivantes sont encore génératrices de E :

(i) La famille obtenue en échangeant deux vecteurs de F.

(ii) La famille obtenue en multipliant un vecteur de F par un scalaire non nul.

(iii) La famille obtenue en ajoutant à un des vecteurs de F une combinaison linéaire des autres.

(iv) La famille obtenue en retirant de F un vecteur qui serait combinaison linéaire des autres.

Remarque : On peut aussi ajouter à une famille génératrice des vecteurs qui sont des combinaisons linéaires des autres. Mais cela présente, on le verra, peu d'intérêt !

### 5. Somme de sous-espaces vectoriels 5. 1. Définition

Définition : Somme de sous-espaces vectoriels

Soit E un K-espace vectoriel et F et G deux sous-espaces vectoriels de E. On appelle somme de F et de G l'ensemble noté  $F + G$  des vecteurs qui sont la somme d'un vecteur de F et d'un vecteur de G :

$F + G = \{u \in E / u = f + g \text{ avec } f \in F \text{ et } g \in G\}$.

Autrement dit,  $F + G$  est l'ensemble des combinaisons linéaires des vecteurs de F et de G.

Remarque : Si dans un exercice, on dit que $u \in F + G$, alors on peut écrire immédiatement que $u = f + g$ avec $f \in F$ et $g \in G$.

Caractérisation

En d'autres termes, les vecteurs de la somme  $F + G$  sont caractérisés par :

$u \in F + G \Leftrightarrow \exists f \in F, \exists g \in G, u = f + g.$

Théorème

Théorème

Soit $E$ un $\mathbf{K}$-espace vectoriel. Soit $F = \operatorname{Vect}(u_1; \ldots; u_n)$ et $G = \operatorname{Vect}(v_1; \ldots; v_p)$ deux sous-espaces vectoriels de $E$. Alors $F + G = \operatorname{Vect}(u_1; \ldots; u_n; v_1; \ldots; v_p)$.

### 5.2. Somme directe

Définition : Somme directe

Soit E un K-espace vectoriel. Soit F et G deux sous-espaces vectoriels de E.

On dit que la somme  $F + G$  est directe si tout vecteur de  $F + G$  se décompose de manière unique comme la somme d'un élément de F et d'un élément de G.

Lorsque $F$ et $G$ sont en somme directe, on note $F + G = F \oplus G$.

Théorème : Caractérisation de la somme directe

Soit E un K-espace vectoriel et F et G deux sous-espaces vectoriels de E. F + G est une somme directe  $\Leftrightarrow F \cap G = \{0\}$.

### 5.3. Sous-espaces vectoriels supplémentaires

Définition : Sous-espaces vectoriels supplémentaires

Soit E un K-espace vectoriel et F et G deux sous-espaces vectoriels de E.

On dit que F et G sont supplémentaires dans E si la somme  $F + G$  est directe et vaut E.

On a donc F et G supplémentaires  $\Leftrightarrow F \oplus G = E$.

On dit aussi que G est un supplémentaire de F dans E.

```txt
Théorème : Caractérisations des sous-espaces vectoriels supplémentaires
Soit F et G deux sous-espaces vectoriels d'un espace vectoriel E.
• F et G sont supplémentaires dans E ssi ∀ u ∈ E, il existe un unique couple de vecteurs f ∈ F et g ∈ G tel que u = f + g.
• F et G sont supplémentaires dans E ssi E = F + G et F ∩ G = {0}.
```

<!-- p. 10 -->
### 1. Famille libre

### 1. 1. Définition

Définition : Famille libre

## L10 p. 28, lignes 926-1126
Mini-exercices.

1. Peut-on trouver $t \in \mathbb{R}$ tel que les vecteurs $\binom{-2}{\sqrt{2}}_{t}$ et $\binom{-4\sqrt{2}}{4t}_{2\sqrt{2}}$ soient colinéaires?

2. Peut-on trouver $t \in \mathbb{R}$ tel que le vecteur $\begin{pmatrix} 1 \\ 3t \\ t \end{pmatrix}$ soit une combinaison linéaire de $\begin{pmatrix} 1 \\ 3 \\ 2 \end{pmatrix}$ et $\begin{pmatrix} -1 \\ 1 \\ -1 \end{pmatrix}$ ?

### 5. Sous-espace vectoriel (fin)

### 5.1. Somme de deux sous-espaces vectoriels

Comme la réunion de deux sous-espaces vectoriels F et G n'est pas en général un sous-espace vectoriel, il est utile de connaître les sous-espaces vectoriels qui contiennent à la fois les deux sous-espaces vectoriels F et G, et en particulier le plus petit d'entre eux (au sens de l'inclusion).

Définition 4 (Définition de la somme de deux sous-espaces).

Soient $F$ et $G$ deux sous-espaces vectoriels d'un $\mathbb{K}$ -espace vectoriel $E$. L'ensemble de tous les éléments $u + v$, où $u$ est un élément de $F$ et $v$ un élément de $G$, est appelé somme des sous-espaces vectoriels $F$ et $G$. Cette somme est notée $F + G$. On a donc

$$
F + G = \left\{u + v \mid u \in F, v \in G \right\}.
$$

![Figure](figures/ev-dim-finie-appli-3-p28-2.jpg)

<!-- p. 29 -->
### Proposition 4.

Soient F et G deux sous-espaces vectoriels du K-espace vectoriel E.

1. $F + G$ est un sous-espace vectoriel de $E$.

2. $F + G$ est le plus petit sous-espace vectoriel contenant à la fois F et G.

### Démonstration.

1. Montrons que $F + G$ est un sous-espace vectoriel.

- $0_E \in F$, $0_E \in G$, $\text{donc } 0_E = 0_E + 0_E \in F + G$.

- Soient $w$ et $w'$ des éléments de $F + G$. Comme $w$ est dans $F + G$, il existe $u$ dans $F$ et $v$ dans $G$ tels que $w = u + v$. Comme $w'$ est dans $F + G$, il existe $u'$ dans $F$ et $v'$ dans $G$ tels que $w' = u' + v'$. Alors $w + w' = (u + v) + (u' + v') = (u + u') + (v + v') \in F + G$, car $u + u' \in F$ et $v + v' \in G$.

- Soit $w$ un élément de $F + G$ et $\lambda \in \mathbb{K}$. Il existe $u$ dans $F$ et $v$ dans $G$ tels que $w = u + v$. Alors $\lambda w = \lambda(u + v) = (\lambda u) + (\lambda v) \in F + G$, car $\lambda u \in F$ et $\lambda v \in G$.

2. L'ensemble $F + G$ contient $F$ et contient $G$ : en effet tout élément $u$ de $F$ s'écrit $u = u + 0$ avec $u$ appartenant à $F$ et 0 appartenant à $G$ (puisque $G$ est un sous-espace vectoriel), donc $u$ appartient à $F + G$. De même pour un élément de $G$.

- Si $H$ est un sous-espace vectoriel contenant $F$ et $G$, alors montrons que $F + G \subset H$. C'est clair : si $u \in F$ alors en particulier $u \in H$ (car $F \subset H$ ), de même si $v \in G$ alors $v \in H$. Comme $H$ est un sous-espace vectoriel, alors $u + v \in H$.

### Exemple 15.

Déterminons $F + G$ dans le cas où $F$ et $G$ sont les sous-espaces vectoriels de $\mathbb{R}^3$ suivants :

$$
F = \left\{(x, y, z) \in \mathbb {R}^{3} \mid y = z = 0 \right\} \quad \text { et } \quad G = \left\{(x, y, z) \in \mathbb {R}^{3} \mid x = z = 0 \right\}.
$$

![Figure](figures/ev-dim-finie-appli-3-p29-1.jpg)

Un élément $w$ de $F + G$ s'écrit $w = u + v$ où $u$ est un élément de $F$ et $v$ un élément de $G$. Comme $u \in F$ alors il existe $x \in \mathbb{R}$ tel que $u = (x, 0, 0)$, et comme $v \in G$ il existe $y \in \mathbb{R}$ tel que $v = (0, y, 0)$. Donc $w = (x, y, 0)$. Réciproquement, un tel élément $w = (x, y, 0)$ est la somme de $(x, 0, 0)$ et de $(0, y, 0)$. Donc $F + G = \{(x, y, z) \in \mathbb{R}^3 \mid z = 0\}$. On voit même que, pour cet exemple, tout élément de $F + G$ s'écrit de façon unique comme la somme d'un élément de $F$ et d'un élément de $G$.

Un élément $w$ de $F + G$ s'écrit $w = u + v$ où $u$ est un élément de $F$ et $v$ un élément de $G$. Comme $u \in F$ alors il existe $x \in \mathbb{R}$ tel que $u = (x,0,0)$, et comme $v \in G$ il existe $y \in \mathbb{R}$ tel que $v = (0,y,0)$. Donc $w = (x,y,0)$. Réciproquement, un tel élément $w = (x,y,0)$ est la somme de $(x,0,0)$ et de $(0,y,0)$. Donc $F + G = \{(x,y,z) \in \mathbb{R}^3 \mid z = 0\}$. On voit même que, pour cet exemple, tout élément de $F + G$ s'écrit de façon unique comme la somme d'un élément de $F$ et d'un élément de $G$.

### Exemple 16.

Soient $F$ et $G$ les deux sous-espaces vectoriels de $\mathbb{R}^3$ suivants :

$$
F = \left\{(x, y, z) \in \mathbb {R}^{3} \mid x = 0 \right\} \quad \text {et} \quad G = \left\{(x, y, z) \in \mathbb {R}^{3} \mid y = 0 \right\}.
$$

<!-- p. 30 -->
![Figure](figures/ev-dim-finie-appli-3-p30-1.jpg)

Dans cet exemple, montrons que $F + G = R^{3}$. Par définition de $F + G$, tout élément de $F + G$ est dans $R^{3}$. Mais réciproquement, si $w = (x, y, z)$ est un élément quelconque de $R^{3}: w = (x, y, z) = (0, y, z) + (x, 0, 0)$, avec $(0, y, z) \in F$ et $(x, 0, 0) \in G$, donc w appartient à $F + G$.

Remarquons que, dans cet exemple, un élément de $\mathbb{R}^3$ ne s'écrit pas forcément de façon unique comme la somme d'un élément de $F$ et d'un élément de $G$. Par exemple $(1,2,3) = (0,2,3) + (1,0,0) = (0,2,0) + (1,0,3)$.

### 5.2. Sous-espaces vectoriels supplémentaires

Définition 5 (Définition de la somme directe de deux sous-espaces).

Soient F et G deux sous-espaces vectoriels de E. F et G sont en somme directe dans E si

- $F \cap G = \{0_E\}$,

- $F + G = E$.

On note alors $F \oplus G = E$.

Si $F$ et $G$ sont en somme directe, on dit que $F$ et $G$ sont des sous-espaces vectoriels supplémentaires dans $E$.

### Proposition 5.

F et G sont supplémentaires dans E si et seulement si tout élément de E s'écrit d'une manière unique comme la somme d'un élément de F et d'un élément de G.

### Remarque.

- Dire qu'un élément $w$ de $E$ s'écrit d'une manière unique comme la somme d'un élément de $F$ et d'un élément de $G$ signifie que si $w = u + v$ avec $u \in F$, $v \in G$ et $w = u' + v'$ avec $u' \in F$, $v' \in G$ alors $u = u'$ et $v = v'$.

- On dit aussi que $F$ est un sous-espace supplémentaire de $G$ (ou que $G$ est un sous-espace supplémentaire de $F$ ).

- Il n'y a pas unicité du supplémentaire d'un sous-espace vectoriel donné (voir un exemple ci-dessous).

- L'existence d'un supplémentaire d'un sous-espace vectoriel sera prouvée dans le cadre des espaces vectoriels de dimension finie.

### Démonstration.

- Supposons $E = F \oplus G$ et montrons que tout élément $u \in E$ se décompose de manière unique. Soient donc $u = v + w$ et $u = v' + w'$ avec $v, v' \in F$ et $w, w' \in G$. On a alors $v + w = v' + w'$, donc $v - v' = w' - w$. Comme $F$ est un sous-espace vectoriel alors $v - v' \in F$, mais d'autre part $G$ est aussi un sous-espace vectoriel donc $w' - w \in G$. Conclusion : $v - v' = w' - w \in F \cap G$. Mais par définition d'espaces supplémentaires $F \cap G = \{0_E\}$, donc $v - v' = 0_E$ et aussi $w' - w = 0_E$. On en déduit $v = v'$ et $w = w'$, ce qu'il fallait démontrer.

- Supposons que tout $u \in E$ se décompose de manière unique et montrons $E = F \oplus G$.

<!-- p. 31 -->
— Montrons $F \cap G = \{0_E\}$. Si $u \in F \cap G$, il peut s'écrire des deux manières suivantes comme somme d'un élément de $F$ et d'un élément de $G$ :

$$
u = 0_{E} + u \qquad \text { et } \qquad u = u + 0_{E}.
$$

Par l'unicité de la décomposition, $u=0_{E}$.

— Montrons $F + G = E$. Il n'y rien à prouver, car par hypothèse tout élément u se décompose en $u = v + w$, avec $v \in F$ et $w \in G$.

### Exemple 17.

1. Soient $F = \left\{(x,0) \in \mathbb{R}^2 \mid x \in \mathbb{R}\right\}$ et $G = \left\{(0,y) \in \mathbb{R}^2 \mid y \in \mathbb{R}\right\}$.

Montrons que $F \oplus G = \mathbb{R}^2$. La première façon de le voir est que l'on a clairement $F \cap G = \{(0,0)\}$ et que, comme $(x,y) = (x,0) + (0,y)$, alors $F + G = \mathbb{R}^2$. Une autre façon de le voir est d'utiliser la proposition 5, car la décomposition $(x,y) = (x,0) + (0,y)$ est unique.

![Figure](figures/ev-dim-finie-appli-3-p31-2.jpg)

2. Gardons $F$ et notons $G' = \{(x, x) \in \mathbb{R}^2 \mid x \in \mathbb{R}\}$. Montrons que l'on a aussi $F \oplus G' = \mathbb{R}^2$ :

(a) Montrons $F \cap G' = \{(0,0)\}$. Si $(x,y) \in F \cap G'$ alors d'une part $(x,y) \in F$ donc $y = 0$, et aussi $(x,y) \in G'$ donc $x = y$. Ainsi $(x,y) = (0,0)$.

(b) Montrons $F + G' = \mathbb{R}^2$. Soit $u = (x, y) \in \mathbb{R}^2$. Cherchons $v \in F$ et $w \in G'$ tels que $u = v + w$. Comme $v = (x_1, y_1) \in F$ alors $y_1 = 0$, et comme $w = (x_2, y_2) \in G'$ alors $x_2 = y_2$. Il s'agit donc de trouver $x_1$ et $x_2$ tels que

$$
(x, y) = (x_{1}, 0) + (x_{2}, x_{2}).
$$

Donc $(x,y)=(x_{1}+x_{2},x_{2})$. Ainsi $x=x_{1}+x_{2}$ et $y=x_{2}$, d'où $x_{1}=x-y$ et $x_{2}=y$. On trouve bien $(x,y)=(x-y,0)+(y,y)$,

qui prouve que tout élément de $\mathbb{R}^2$ est somme d'un élément de $F$ et d'un élément de $G'$.

3. De façon plus générale, deux droites distinctes du plan passant par l'origine forment des sous-espaces supplémentaires.

### Exemple 18.

Est-ce que les sous-espaces vectoriels $F$ et $G$ de $\mathbb{R}^3$ définis par

$$
F = \left\{(x, y, z) \in \mathbb {R}^{3} \mid x - y - z = 0 \right\} \quad \text { et } \quad G = \left\{(x, y, z) \in \mathbb {R}^{3} \mid y = z = 0 \right\}
$$

sont supplémentaires dans $\mathbb{R}^{3}$ ?

![Figure](figures/ev-dim-finie-appli-3-p31-3.jpg)

<!-- p. 32 -->
1. Il est facile de vérifier que $F \cap G = \{0\}$. En effet si l'élément $u = (x, y, z)$ appartient à l'intersection de $F$ et de $G$, alors les coordonnées de $u$ vérifient : $x - y - z = 0$ (car $u$ appartient à $F$ ), et $y = z = 0$ (car $u$ appartient à $G$ ), donc $u = (0, 0, 0)$.

2. Il reste à démontrer que $F + G = R^{3}$.

Soit donc $u = (x, y, z)$ un élément quelconque de $\mathbb{R}^3$ ; il faut déterminer des éléments $v$ de $F$ et $w$ de $G$ tels que $u = v + w$. L'élément $v$ doit être de la forme $v = (y_1 + z_1, y_1, z_1)$ et l'élément $w$ de la forme $w = (x_2, 0, 0)$. On a $u = v + w$ si et seulement si $y_1 = y$, $z_1 = z$, $x_2 = x - y - z$. On a donc

$$
(x, y, z) = (y + z, y, z) + (x - y - z, 0, 0)
$$

avec $v = (y + z, y, z)$ dans F et $w = (x - y - z, 0, 0)$ dans G.

Conclusion : $F \oplus G = R^{3}$.

### Exemple 19.

Dans le $\mathbb{R}$ -espace vectoriel $\mathcal{F}(\mathbb{R},\mathbb{R})$ des fonctions de $\mathbb{R}$ dans $\mathbb{R}$, on considère le sous-espace vectoriel des fonctions paires $\mathcal{P}$ et le sous-espace vectoriel des fonctions impaires $\mathcal{I}$. Montrons que $\mathcal{P} \oplus \mathcal{I} = \mathcal{F}(\mathbb{R},\mathbb{R})$.

1. Montrons $\mathcal{P} \cap \mathcal{I} = \{0_{\mathcal{F}(\mathbb{R},\mathbb{R})}\}$.

Soit $f \in \mathcal{P} \cap \mathcal{I}$, c'est-à-dire que $f$ est à la fois une fonction paire et impaire. Il s'agit de montrer que $f$ est la fonction identiquement nulle. Soit $x \in \mathbb{R}$. Comme $f(-x) = f(x)$ (car $f$ est paire) et $f(-x) = -f(x)$ (car $f$ est impaire), alors $f(x) = -f(x)$, ce qui implique $f(x) = 0$. Ceci est vrai quel que soit $x \in \mathbb{R}$ ; donc $f$ est la fonction nulle. Ainsi $\mathcal{P} \cap \mathcal{I} = \{0_{\mathcal{F}(\mathbb{R},\mathbb{R})}\}$.

2. Montrons $\mathcal{P} + \mathcal{I} = \mathcal{F}(\mathbb{R},\mathbb{R})$

Soit $f \in \mathcal{F}(\mathbb{R}, \mathbb{R})$. Il s'agit de montrer que $f$ peut s'écrire comme la somme d'une fonction paire et d'une fonction impaire.

Analyse. Si $f = g + h$, avec $g \in \mathcal{P}$, $h \in \mathcal{I}$, alors pour tout $x$, d'une part, (a) $f(x) = g(x) + h(x)$, et d'autre part, (b) $f(-x) = g(-x) + h(-x) = g(x) - h(x)$. Par somme et différence de (a) et (b), on tire que

$$
g (x) = \frac {f (x) + f (-x)}{2} \quad \text { et } \quad h (x) = \frac {f (x) - f (-x)}{2}.
$$

Synthèse. Pour $f \in \mathcal{F}(\mathbb{R}, \mathbb{R})$, on définit deux fonctions $g, h$ par $g(x) = \frac{f(x) + f(-x)}{2}$ et $h(x) = \frac{f(x) - f(-x)}{2}$. Alors d'une part $f(x) = g(x) + h(x)$ et d'autre part $g \in \mathcal{P}$ (vérifier $g(-x) = g(x)$ ) et $h \in \mathcal{I}$ (vérifier $h(-x) = -h(x)$ ). Bilan : $\mathcal{P} + \mathcal{I} = \mathcal{F}(\mathbb{R}, \mathbb{R})$.

En conclusion, P et I sont en somme directe dans $\mathcal{F}(\mathbb{R},\mathbb{R}) : \mathcal{P} \oplus \mathcal{I} = \mathcal{F}(\mathbb{R},\mathbb{R})$. Notez que, comme le prouvent nos calculs, les g et h obtenus sont uniques.

### 5.3. Sous-espace engendré

Théorème 4 (Théorème de structure de l'ensemble des combinaisons linéaires).

Soit $\{v_{1},\ldots,v_{n}\}$ un ensemble fini de vecteurs d'un $\mathbb{K}$ -espace vectoriel E. Alors :

- L'ensemble des combinaisons linéaires des vecteurs $\{v_1, \ldots, v_n\}$ est un sous-espace vectoriel de $E$.

## L11 p. 8, lignes 374-561
- Supposons maintenant que $F \not\subset G$ et $G \not\subset F$, et montrons que $F \cup G$ n'est pas un sous-espace vectoriel.

Comme $F \not\subset G$, il existe $x \in F \setminus G$. De même, il existe $y \in G \setminus F$. Si le vecteur $x + y$ appartenait à $G$ alors en écrivant $x = (x + y) - y$, on aurait $x \in G$, ce qui est faux. Donc $x + y \not\in G$. On montre de manière symétrique que $x + y \not\in F$. Ainsi $x + y \not\in F \cup G$. On en déduit que $F \cup G$ n'est pas stable par somme et n'est donc pas un sous-espace vectoriel.

![Figure](figures/ev-p8-1.jpg)

Attention Le complémentaire d'un sous-espace vectoriel n'est jamais un sous-espace vectoriel car il ne contient pas le vecteur nul.

Somme de deux sous-espaces vectoriels

Définition 6

Étant donné $F_1$ et $F_2$ deux sous-espaces vectoriels de $E$, on appelle somme de $F_1$ et $F_2$, et l'on note $F_1 + F_2$, l'ensemble des vecteurs de $E$ qui s'écrivent comme la somme d'un élément de $F_1$ et d'un élément de $F_2$ :

$$
F_{1} + F_{2} = \left\{x_{1} + x_{2} \mid \left(x_{1}, x_{2}\right) \in F_{1} \times F_{2} \right\}.
$$

Proposition 8

La somme de deux sous-espaces vectoriels de E est un sous-espace vectoriel de E. De plus, $F_{1} + F_{2}$ est le plus petit sous-espace vectoriel (au sens de l'inclusion) contenant $F_{1}$ et $F_{2}$.

.Démonstration page 857-

Ex. 18. Dans IR $^{3}$, considérons les deux sous-espaces vectoriels :

$$
F_{1} = \left\{(x, y, z) \in \mathbb {R}^{3}: x + y + z = 0 \right\} \quad \text { et } \quad F_{2} = \left\{(x, y, z) \in \mathbb {R}^{3}: x = y = z \right\}
$$

et montrons que $F_{1} + F_{2} = R^{3}$.

<!-- p. 9 -->
Comme, par définition, on a $F_{1} + F_{2} \subset \mathbb{R}^{3}$, démontrons $\mathbb{R}^{3} \subset F_{1} + F_{2}$.

Pour cela, raisonnons par analyse-synthèse. Soit $u = (x,y,z) \in \mathbb{R}^{3}$.

- Soit $u_{1} = (x_{1}, y_{1}, z_{1}) \in F_{1}$ et $u_{2} = (x_{2}, y_{2}, z_{2}) \in F_{2}$. Supposons $u = u_{1} + u_{2}$. On a alors:

$$
x + y + z = \left(x_{1} + x_{2}\right) + \left(y_{1} + y_{2}\right) + \left(z_{1} + z_{2}\right) = \left(x_{1} + y_{1} + z_{1}\right) + \left(x_{2} + y_{2} + z_{2}\right) = 0 + 3 x_{2}.
$$

Ainsi, en posant $s = \frac{1}{3}(x + y + z)$, on a $u_{2} = (s, s, s)$ et $u_{1} = u - u_{2} = (x - s, y - s, z - s)$.

- On vérifie immédiatement qu'en posant $s = \frac{1}{3} (x + y + z)$, puis $u_1 = (x - s, y - s, z - s)$ et $u_2 = (s, s, s)$ on a bien $u_1 \in F_1$, $u_2 \in F_2$ et $u = u_1 + u_2$.

Par suite, on a $F_{1} + F_{2} = IR^{3}$.

### Remarques

- Par commutativité de l'addition dans un $\mathbb{K}$ -espace vectoriel, on a $F_{1} + F_{2} = F_{2} + F_{1}$.

- Étant donné un sous-espace vectoriel $F$ d'un espace vectoriel $E$, on vérifie aisément que l'on a $F + \{0\} = F$, $F + E = E$ et $F + F = F$.

### Somme directe de deux sous-espaces vectoriels

Définition 7 On dit que les sous-espaces vectoriels $F_1$ et $F_2$ sont en somme directe si, pour tout $x \in F_1 + F_2$, la décomposition $x = x_1 + x_2$, avec $x_1 \in F_1$ et $x_2 \in F_2$, est unique.

Notation Lorsque $F_{1}$ et $F_{2}$ sont en somme directe, leur somme se note $F_{1} \oplus F_{2}$.

Proposition 9

Soit $F_1$ et $F_2$ deux sous-espaces vectoriels de $E$. Les assertions suivantes sont équivalentes :

(i) les sous-espaces vectoriels $F_1$ et $F_2$ sont en somme directe ;

(ii) $\forall (x_1, x_2) \in F_1 \times F_2 \quad x_1 + x_2 = 0 \implies (x_1, x_2) = (0, 0)$;

(iii) $F_1 \cap F_2 = \{0\}$.

Démonstration page 857

Principe de démonstration. Montrer la «chaîne d'implications» :

$$
(i) \Rightarrow (i i) \Rightarrow (i i i) \Rightarrow (i).
$$

Point méthode Pour démontrer que $F_{1}$ et $F_{2}$ sont en somme directe, on prouve souvent la propriété $F_{1} \cap F_{2} = \{0\}$. Mais, étant donné que $F_{1} \cap F_{2}$, comme tout sous-espace vectoriel, contient 0, il suffit de montrer $F_{1} \cap F_{2} \subset \{0\}$, i.e.:

$$
\forall x \in E \quad x \in F_{1} \cap F_{2} \Longrightarrow x = 0.
$$

<!-- p. 10 -->

Ex. 19. Dans IR $^{3}$, considérons les deux sous-espaces vectoriels :

$$
F_{1} = \left\{(x, y, z) \in \mathbb {R}^{3}: x + y + z = 0 \right\} \quad \text { et } \quad F_{2} = \left\{(x, y, z) \in \mathbb {R}^{3}: x = y = z \right\}
$$

et montrons que $F_{1}$ et $F_{2}$ sont en somme directe.

Soit $u \in F_{1} \cap F_{2}$. Comme $u \in F_{2}$, il existe $x \in IR$ tel que $u = (x, x, x)$. Comme $u \in F_{1}$, on a alors 3x = 0 et donc x = 0; par suite, on a u = 0, ce qui prouve que la somme $F_{1} + F_{2}$ est directe.

Ex. 20. Dans $\mathsf{IK}^{\mathbb{R}}$, le sous-espace vectoriel des fonctions constantes et le sous-espace vectoriel des fonctions nulles en 0 sont en somme directe puisqu'une fonction constante et nulle en 0 est nécessairement la fonction nulle.

Ex. 21. Dans $\mathcal{M}_n(\mathbb{IK})$, les sous-espaces vectoriels $\mathcal{S}_n(\mathbb{IK})$ et $\mathcal{A}_n(\mathbb{IK})$ sont en somme directe. En effet, si $M \in \mathcal{S}_n(\mathbb{IK}) \cap \mathcal{A}_n(\mathbb{IK})$, alors on a $M^T = -M$ et $M^T = M$ donc $M = -M$ et $M = 0$.

### Sous-espaces vectoriels supplémentaires

Dans cette partie, $F_{1}$ et $F_{2}$ désignent deux sous-espaces vectoriels de E.

Definition 8 On dit que $F_{1}$ et $F_{2}$ sont deux sous-espaces vectoriels supplémentaires de $E$ si $E = F_{1} \oplus F_{2}$.

Proposition 10

La propriété $E = F_1 \oplus F_2$ se traduit par l'un des énoncés équivalents suivants :

(i) pour tout $x \in E$, il existe un unique $(x_1, x_2) \in F_1 \times F_2$ tel que $x = x_1 + x_2$;

(ii) la somme $F_1 + F_2$ est directe et est égale à $E$;

(iii) on a $E = F_1 + F_2$ et $F_1 \cap F_2 = \{0\}$.

Démonstration. L'équivalence de (i) et (ii) est évidente avec les définitions. L'équivalence de (iii) avec les autres est une conséquence de la proposition 9 de la page précédente.

Ex. 22. Dans IR $^{3}$, les sous-espaces vectoriels :

$$
F_{1} = \left\{(x, y, z) \in \mathbb {R}^{3}: x + y + z = 0 \right\} \quad \text {et} \quad F_{2} = \left\{(x, y, z) \in \mathbb {R}^{3}: x = y = z \right\}
$$

sont supplémentaires. En effet, on a montré que $IR^{3} = F_{1} + F_{2}$ (exemple 18 de la page 838) et $F_{1} \cap F_{2} = \{0\}$ (exemple 19).

Ex. 23. Dans $E = \mathbb{R}^{\mathbb{R}}$, l'ensemble des fonctions paires et l'ensemble des fonctions impaires sont deux sous-espaces vectoriels, et ils sont supplémentaires puisque toute fonction $f \in E$ se décompose de manière unique en la somme d'une fonction paire et d'une fonction impaire (cf. exercice 1.3 de la page 26).

Ex. 24. Dans $E = \mathcal{M}_n(\mathbb{IK})$, le sous-espace vectoriel des matrices symétriques $S_n(\mathbb{IK})$ et celui des matrices antisymétriques $\mathcal{A}_n(\mathbb{IK})$ sont deux sous-espaces vectoriels supplémentaires puisque toute matrice s'écrit de manière unique comme la somme d'une matrice symétrique et d'une matrice antisymétrique (cf. exemple 19 de la page 718).

<!-- p. 11 -->
Ex. 25. Soit $P \in \mathbb{K}[X] \setminus \{0\}$. Dans $E = \mathbb{K}[X]$, les sous-espaces vectoriels :

$$
F_{1} = \{P Q \mid Q \in \mathbb {K} [ X ] \} \quad \text { et } \quad F_{2} = \{R \in \mathbb {K} [ X ]: \deg (R) < \deg (P) \}
$$

sont deux sous-espaces vectoriels supplémentaires de $\mathbb{IK}[X]$. En effet, le théorème 10 de la page 748 de division euclidienne affirme que tout élément de $E$ s'écrit de manière unique comme la somme d'un élément de $F_{1}$ et d'un élément de $F_{2}$.

Terminologie Lorsque $F_{1}$ et $F_{2}$ sont deux sous-espaces vectoriels supplémentaires de E, on dit que $F_{2}$ est un supplémentaire de $F_{1}$ dans E.

Attention En général, il n'y a pas unicité d'un supplémentaire. Ainsi, on ne parlera jamais « du » supplémentaire de $F_1$ mais uniquement « d'un » supplémentaire de $F_1$.

Ex. 26. Dans $\mathbb{K}^2$, considérons le sous-espace vectoriel $F = \{(x,y) \in \mathbb{K}^2 : y = 0\}$ et les sous-espaces vectoriels:

$$
G_{1} = \left\{(x, y) \in \mathbb {K}^{2}: x = 0 \right\} \quad \text { et } \quad G_{2} = \left\{(x, y) \in \mathbb {K}^{2}: x = y \right\}.
$$

- D'une part, les sous-espaces vectoriels $F$ et $G_{1}$ sont évidemment supplémentaires dans $\mathbb{K}^{2}$ puisque tout élément $(x,y)\in\mathbb{K}^{2}$ s'écrit de manière unique sous la forme $(x,0)+(0,y)$ avec $(x,0)\in F$ et $(0,y)\in G_{1}$.

- D'autre part :

\* tout élément $(x,y)\in\mathbb{K}^{2}$ s'écrit $(x-y,0)+(y,y)$ avec $(x-y,0)\in F$ et $(y,y)\in G_{2}$ donc $F+G_{2}=\mathbb{K}^{2}$ ;

\* si $(x,y)\in F\cap G_{2}$ alors on a x=y=0 donc F et $G_{2}$ sont en somme directe.

Par conséquent, $G_1$ et $G_2$ sont tous deux des sous-espaces vectoriels supplémentaires de $F$.

Attention Ne pas confondre cette notion de supplémentaire avec celle de complémentaire : le complémentaire d'un sous-espace vectoriel de $E$ n'est jamais un sous-espace vectoriel de $E$ puisqu'il ne contient pas 0.

Point méthode Pour démontrer $E = F_1 \oplus F_2$, on peut raisonner par analyse-synthèse pour montrer que tout vecteur de $E$ s'écrit de manière unique comme la somme d'un élément de $F_1$ et d'un élément de $F_2$.

La phase d'analyse fournit l'unicité d'une telle écriture (ce qui prouve que la somme est directe) et celle de synthèse son existence (ce qui montre $F_{1} + F_{2} = E$ ).

Remarque Nous verrons dans le chapitre 24 une autre méthode utilisant la notion de dimension.

<!-- p. 12 -->
### 3 Sous-espaces engendrés

### Sous-espace vectoriel engendré par une partie

## L11 p. 26, lignes 1307-1389
- Chaque sous-espace vectoriel $F_{i}$ contient 0, donc leur intersection $F$ aussi.

- Soit $(x,y)\in F^{2}$ et $\lambda\in\mathbb{K}$. Pour tout $i\in I$, on a $x\in F_{i}$ et $y\in F_{i}$ donc, comme $F_{i}$ est un sous-espace vectoriel, $\lambda x+y\in F_{i}$. Par suite, $\lambda x+y$ appartient à $F$.

Ainsi, F est un sous-espace vectoriel.

<!-- p. 27 -->
### Proposition 8

- Par définition, on a $F_{1} + F_{2} \subset E$. De plus :

\* le vecteur nul de E appartient à $F_{1}$ et à $F_{2}$ et l'on a $0 = 0 + 0$ donc $0 \in F_{1} + F_{2}$ ;

$$
(x, y) \in (F_{1} + F_{2})^{2}
$$

* soit $(x,y) \in (F_1+F_2)^2$ et $\lambda$ un scalaire. Par définition, il existe

$$
\left(x_{1}, x_{2}\right) \in F_{1} \times F_{2}
$$

et $(y_{1}, y_{2}) \in F_{1} \times F_{2}$ tels que $x = x_{1} + x_{2}$ et $y = y_{1} + y_{2}$. On peut donc écrire :

$$
\lambda x + y = \lambda (x_{1} + x_{2}) + (y_{1} + y_{2}) = (\lambda x_{1} + y_{1}) + (\lambda x_{2} + y_{2}).
$$

Or $x_1$ et $y_1$ appartiennent à $F_1$ qui est un sous-espace vectoriel donc $\lambda x_1 + y_1$ appartient à $F_1$. De même $\lambda x_2 + y_2$ appartient à $F_2$. Ainsi, $\lambda x + y$ appartient à $F_1 + F_2$.

Par suite, $F_{1} + F_{2}$ est un sous-espace vectoriel de E.

- De plus, on a $F_{1} \subset F_{1} + F_{2}$.

En effet, si $x \in F_{1}$ alors on peut écrire $x = \underbrace{x}_{\in F_{1}} + \underbrace{0}_{\in F_{2}}$ donc $x \in F_{1} + F_{2}$.

On montre de même $F_{2} \subset F_{1} + F_{2}$.

- Enfin, étant donné un sous-espace vectoriel $G$ contenant $F_1$ et $F_2$, montrons $F_1 + F_2 \subset G$. Soit $x \in F_1 + F_2$ ; il existe $(x_1, x_2) \in F_1 \times F_2$ tel que $x = x_1 + x_2$. Par hypothèse, on a $x_1 \in G$ et $x_2 \in G$ donc $x_1 + x_2 \in G$, c'est-à-dire $x \in G$ et l'inclusion est démontrée.

### Proposition 9

- Montrons $(i) \Rightarrow (ii)$. Supposons donc que $F_{1}$ et $F_{2}$ sont en somme directe. Soit $(x_{1}, x_{2}) \in F_{1} \times F_{2}$ tel que $x_{1} + x_{2} = 0$. On a alors :

$$
\underbrace {x_{1}}_{\in F_{1}} + \underbrace {x_{2}}_{\in F_{2}} = 0 = \underbrace {0}_{\in F_{1}} + \underbrace {0}_{\in F_{2}}.
$$

L'unicité de la décomposition de 0 comme somme d'un élément de $F_{1}$ et d'un élément de $F_{2}$ implique $(x_{1}, x_{2}) = (0, 0)$.

- Montrons $(ii) \Rightarrow (iii)$. Supposons: $\forall(x_1, x_2) \in F_1 \times F_2 \quad x_1 + x_2 = 0 \Rightarrow (x_1, x_2) = (0, 0)$. Soit $x \in F_1 \cap F_2$. On a alors $-x \in F_1 \cap F_2$ et l'on peut écrire :

$$
\underbrace {x}_{\in F_{1}} + \underbrace {(-x)}_{\in F_{2}} = 0,
$$

ce qui implique $x=0$ et ainsi $F_{1}\cap F_{2}\subset\{0\}$. L'inclusion réciproque étant immédiate, on a donc l'égalité $F_{1}\cap F_{2}=\{0\}$.

- Montrons $(iii) \Rightarrow (i)$. Supposons $F_1 \cap F_2 = \{0\}$.

Soit $x \in F_{1} + F_{2}$ ayant deux décompositions :

$$
x = x_{1} + x_{2} \quad \text { et } \quad x = y_{1} + y_{2} \quad \text { avec } \quad (x_{1}, y_{1}) \in F_{1}^{2} \quad \text { et } \quad (x_{2}, y_{2}) \in F_{2}^{2}.
$$

Comme $F_{1}$ et $F_{2}$ sont des sous-espaces vectoriels de E, on a :

$$
x_{1} - y_{1} \in F_{1} \quad \text { et } \quad y_{2} - x_{2} \in F_{2}.
$$

Par suite, $x_{1}-y_{1}=y_{2}-x_{2}\in F_{1}\cap F_{2}$ donc $x_{1}-y_{1}=y_{2}-x_{2}=0$ ; on en déduit $x_{1}=y_{1}$ et $y_{2}=x_{2}$, ce qui prouve l'unicité de la décomposition.

Proposition 11 Soit $(F_{i})_{i\in I}$ la famille de tous les sous-espaces vectoriels de $E$ contenant $A$. Posons $G = \bigcap_{i\in I}F_{i}$.

- L'ensemble $G$ contient $A$, puisque chaque ensemble $F_{i}$ contient $A$.

- D'après la proposition 7 de la page 838, $G$ est un sous-espace vectoriel de $E$.

- Soit $H$ un sous-espace vectoriel de $E$ contenant $A$. Alors, par définition de $(F_i)_{i \in I}$, il existe $i_0 \in I$ tel que $H = F_{i_0}$. Par suite, $G = \bigcap_{i \in I} F_i$ est inclus dans $H$.
