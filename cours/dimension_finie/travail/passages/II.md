# Dossier de la partie II

## Plan

I. Dimension d'un espace vectoriel
II. Sous-espaces vectoriels en dimension finie
  A. Dimension d'un sous-espace vectoriel
    1. Majoration et cas d'égalité
    2. Égalité de deux sous-espaces vectoriels
  B. Rang d'une famille finie de vecteurs
    1. Définition et encadrement du rang
    2. Calcul du rang
  C. Produits, sommes et supplémentaires
    1. Dimension d'un produit
    2. Bases adaptées et somme directe
    3. Existence et construction d'un supplémentaire
    4. Formule de Grassmann
    5. Caractérisation des supplémentaires
III. Applications linéaires en dimension finie
IV. Formes linéaires et hyperplans en dimension finie

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires | $\mathbb{K}$ | $K$, $\mathbf{K}$, $IK$ |
| global | espace vectoriel étudié | $E$ | |
| global | vecteur nul de E | $0_E$ | $0$ |
| global | dimension de E | $n$ | |
| global | dimension | $\dim E$ | $\dim_{\mathbb{K}} E$ seulement si le corps est ambigu |
| global | nombre d'éléments d'une famille | $\operatorname{Card}\mathcal{F}$ | card |
| global | base de E | $\mathcal{B}=(e_1,\ldots,e_n)$ | $\mathfrak{B}$, $(\epsilon_i)$, $(v_i)$, $\{v_1,\ldots,v_n\}$ |
| global | famille de vecteurs | $\mathcal{F}$ | $\mathfrak{F}$, $\{v_1,\ldots,v_p\}$ |
| global | famille génératrice | $\mathcal{G}$ | |
| global | sous-espace engendré | $\operatorname{Vect}(u_1,\ldots,u_p)$ | $\operatorname{Vect}\{u\}$, $\mathbb{K}u$ |
| global | intervalle d'entiers | $[\![1,n]\!]$ | $[1,n]$, $[[1,n]]$ |
| global | rang | $\operatorname{rg}$ | Rg |
| global | application linéaire | $f$ | $u$ |
| global | espace des applications linéaires de E dans F | $\mathcal{L}(E,F)$ | $\mathscr{L}(E,F)$ |
| global | identité de E | $\operatorname{Id}_E$ | $\mathrm{id}_E$ |
| global | base canonique de $\mathcal{M}_{n,p}(\mathbb{K})$ | $(E_{i,j})$ | $(M_1,M_2,M_3,M_4)$ |
| II | sous-espaces vectoriels de E | $F$, $G$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | Le chapitre vient après Espaces vectoriels et Applications linéaires, avant Matrices d'applications linéaires. Familles libres, génératrices, bases, coordonnées, sommes, noyau, image, isomorphismes, application linéaire définie par l'image d'une base et lien entre l'image d'une base et l'injectivité ou la surjectivité sont supposés connus : les utiliser sans les redémontrer. |
| D2 | toutes | - | Ne pas utiliser la matrice d'une application linéaire, l'application canoniquement associée à une matrice, ni le rang d'une matrice : ils viennent au chapitre suivant. Le pivot de Gauss, les systèmes et l'inverse d'une matrice sont connus. |
| D5 | I,II | R27,R13,R24,R65 | L9 et L10 excluent l'espace nul, L4 et L6 l'incluent avec la base vide : garder les énoncés de L4 et L6, valables aussi pour l'espace nul. |
| D8 | II | R83 | Énoncer sans preuve et renvoyer à la partie III, où la preuve par isomorphisme est donnée (R84). |
| D20 | II | R98 | L5 l399 : lire « famille génératrice de H » et « base de H ». |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L4:l18-926 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $E$ est un $\mathbb{K}$-espace vectoriel, $n,p\in\mathbb{N}$, toutes les familles sont finies |
| L6:l23-1280 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $E$ est un $\mathbb{K}$-espace vectoriel, $n,p\in\mathbb{N}$ |
| L4:l310-325,L6:l333-348 | $\mathcal{F}$ est une famille de $n$ vecteurs de $E$ |
| L9:l388-487 | $E\neq\{0_E\}$ |
| L10:l539-1040 | les espaces vectoriels ne sont pas réduits à $\{0\}$ ; $E$ admet une famille génératrice finie |

## Énoncés des autres parties (pour les renvois)

R11 Compléter une sous-famille libre d'une famille génératrice f
R12 Théorème de la base incomplète
R13 Théorème de la base extraite
R14 Existence d'une base en dimension finie
R15 Compléter une famille libre par des vecteurs d'une famille g
R19 Dans un espace engendré par n vecteurs, n+1 vecteurs sont li
R21 Card L inférieur ou égal à Card G pour L libre et G génératr
R22 Dans R^n, plus de n vecteurs forment une famille liée
R23 En dimension finie, toute famille libre et toute base sont f
R24 Théorème de la dimension et définition de la dimension
R39 Caractérisation de la dimension infinie par une suite libre
R40 Cardinal d'une famille libre, d'une famille génératrice en d
R47 Caractérisation des bases en dimension n
R110 Espaces isomorphes et dimension
R113 Isomorphisme de K^n sur E associé à une base, coordonnées
R114 Tout espace de dimension n est isomorphe à K^n
R120 Dimension et base de L(E,F)
R121 Im f engendrée par l'image d'une famille génératrice
R124 rg f au plus min(dim E, dim F), cas d'égalité
R127 Majoration du rang d'une composée
R128 Invariance du rang par composition par un isomorphisme
R130 Forme géométrique du théorème du rang
R132 Théorème du rang
R144 Injective, surjective, bijective entre espaces de même dimen
R146 Endomorphisme injectif, surjectif, bijectif en dimension fin
R157 Endomorphisme inversible à gauche ou à droite en dimension f
R160 g o f = 0 si et seulement si Im f est inclus dans Ker g
R162 Si f et g commutent, Im g et Ker g sont stables par f
R163 Noyaux itérés et indice d'un endomorphisme
R165 Images itérées
R167 Décomposition de Fitting
R168 Noyau, image et indice d'un endomorphisme nilpotent
R172 Les formes coordonnées forment une base de L(E,K)
R173 Expression d'une forme linéaire dans une base
R176 H hyperplan de E si et seulement si dim H = dim E - 1
R180 Caractérisation d'un hyperplan par une équation dans une bas
R184 Hyperplans égaux si et seulement si équations proportionnell
R187 L'intersection de m hyperplans est de dimension au moins n-m
R191 Tout sous-espace de dimension n-m est l'intersection de m hy
R194 Isomorphisme de E sur son bidual
R195 Base antéduale : existence et unicité
R197 Anté-orthogonal et sa dimension
R198 Dimension exacte d'une intersection d'hyperplans par le rang

## Erreurs des sources déjà repérées

ERREUR | R98 | - | L5 p.9 | (u1,u2) base de F | (u1,u2) base de H | le plan s'appelle H dans l'énoncé

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R64 | Sous-espaces de F(R,R) de dimension finie et infinie | exemple | L10:l869-877 | II.A.1 | garder L10 |
| R65 | Dimension d'un sous-espace vectoriel et cas d'égalité | théorème + preuve | L4:l272-280,L4:l774-784,L6:l295-303,L6:l1036-1046,L5:l74-78,L9:l190-196,L9:l533-541,L9:l555,L10:l879-891,L10:l893-916 | II.A.1 | mixte |
| R66 | On ne peut pas toujours extraire une base de F d'une base de E | mise en garde | L4:l282,L6:l305 | II.A.1 | garder L6 |
| R67 | Sous-espaces vectoriels d'une droite vectorielle | exemple | L4:l288,L6:l311 | II.A.1 | garder L6 |
| R68 | Sous-espaces vectoriels d'un espace de dimension 2 | exemple | L10:l918-928 | II.A.1 | garder L10 |
| R69 | Sous-espaces vectoriels de R^3 | remarque | L9:l543-547 | II.A.1 | garder L9 |
| R70 | Prouver l'égalité de deux sous-espaces : inclusion et dimensions | méthode | L4:l284,L6:l307,L9:l549-553,L10:l932-942 | II.A.2 | mixte |
| R71 | F = G dans R^3 : Vect((1,1,-2),(-2,1,1)) et x+y+z=0 | exemple | L4:l290-300,L6:l313-323 | II.A.2 | garder L6 |
| R72 | F = G dans R^3 : 2x-3y+z=0 et Vect(u,v) | exemple | L10:l948-963 | II.A.2 | garder L10 |
| R73 | Deux droites vectorielles sont égales ou d'intersection nulle | exemple | L10:l944-946 | II.A.2 | à compléter : justifier par la dimension de l'intersection |
| R74 | Rang d'une famille finie de vecteurs | définition | L4:l306-308,L6:l329-331,L9:l160,L9:l471-475 | II.B.1 | mixte |
| R75 | Le rang est au plus le nombre de vecteurs, cas d'égalité | propriété | L4:l310-318,L6:l333-341,L9:l485-487 | II.B.1 | mixte |
| R76 | Le rang est au plus min(nombre de vecteurs, dim E) | propriété | L4:l323,L6:l346,L9:l489-491 | II.B.1 | mixte |
| R77 | Minorer le rang par une sous-famille libre | propriété | L4:l325,L6:l348 | II.B.1 | garder L6 |
| R78 | Rang d'une famille libre, d'une famille génératrice | théorème | L9:l162-166,L9:l477-483 | II.B.1 | à compléter : justifier (ii) par le cas d'égalité des dimensions |
| R79 | Opérations qui ne changent pas le rang d'une famille | théorème | L9:l168-176,L9:l493-503 | II.B.2 | à compléter : justifier par l'égalité des sous-espaces engendrés |
| R80 | Une famille de R^3 de rang 2 | exemple | L4:l327-335,L6:l350-360 | II.B.2 | garder L6 |
| R81 | Dimension de E x F | proposition + preuve | L6:l366-378,L6:l1048-1087,L5:l88-90 | II.C.1 | mixte |
| R82 | Dimension de E^2 | exemple | L6:l380 | II.C.1 | garder L6 |
| R83 | Dimension de E_1 x ... x E_p | proposition | L6:l382-390,L6:l392 | II.C.1 | garder L6 |
| R85 | Dimension de E^p | corollaire | L6:l394-396 | II.C.1 | garder L6 |
| R86 | On retrouve dim K^n = n | exemple | L6:l398-400 | II.C.1 | garder L6 |
| R87 | Base fractionnée, bases concaténées, base adaptée à une somme directe | proposition + preuve | L4:l341-363,L4:l786-825,L6:l405-429,L6:l1089-1130,L9:l358-368 | II.C.2 | mixte |
| R88 | Concaténer, fractionner des bases | remarque | L4:l365-369,L6:l431-435,L5:l296 | II.C.2 | mixte |
| R89 | Une famille libre coupée en deux donne deux sous-espaces en somme directe | propriété | L9:l370-372 | II.C.2 | à compléter : preuve courte par la liberté |
| R90 | Dimension d'une somme directe | proposition + preuve | L4:l404-412,L4:l414-418,L6:l470-478,L6:l480-484,L9:l563 | II.C.2 | mixte |
| R91 | Dimension d'une somme directe de n sous-espaces | corollaire | L9:l580-582 | II.C.2 | à compléter : récurrence sur le nombre de sous-espaces |
| R92 | Existence d'un supplémentaire | proposition + preuve | L4:l371-375,L4:l377-381,L6:l437-441,L6:l443-447,L9:l200-202,L9:l565-573,L10:l991-995 | II.C.3 | mixte |
| R93 | Base adaptée à un sous-espace vectoriel | définition | L4:l384,L6:l449 | II.C.3 | garder L6 |
| R94 | Dimensions de deux sous-espaces supplémentaires | corollaire | L4:l420-424,L6:l488-492,L9:l200-202,L9:l565-573,L10:l975-977 | II.C.3 | mixte |
| R95 | Base de R^2 adaptée à Vect(e1+e2) | exemple | L4:l386,L6:l451 | II.C.3 | garder L6 |
| R96 | Base de K_3[X] adaptée à {P : P(1)=0} | exemple | L4:l390-400,L6:l456-466 | II.C.3 | garder L6 |
| R97 | Construire un supplémentaire | méthode | L5:l379-395 | II.C.3 | garder L5 |
| R98 | Supplémentaire d'un plan de R^3 | exemple | L5:l397-421 | II.C.3 | à compléter : lire H au lieu de F |
| R99 | Compléter une famille libre par échelonnement | méthode | L9:l592-594 | II.C.3 | garder L9 |
| R100 | Formule de Grassmann (théorème des quatre dimensions) | théorème + preuve | L4:l428-440,L4:l827-849,L6:l498-510,L6:l1132-1154,L5:l80-82,L9:l198,L9:l557-561,L10:l965-973 | II.C.4 | mixte |
| R101 | Formule de Grassmann, par complétion d'une base de l'intersection | preuve | L10:l1005-1028 | II.C.4 | autre preuve de R100 |
| R102 | Analogie avec Card(A union B) | remarque | L10:l997-1003 | II.C.4 | garder L10 |
| R103 | dim(F+G) au plus dim F + dim G, cas d'égalité | corollaire + preuve | L4:l459-461,L4:l463-471,L6:l527-529,L6:l531-539 | II.C.4 | garder L6 |
| R104 | Intersection de deux plans distincts en dimension 3 | exemple | L4:l445-455,L6:l513-523 | II.C.4 | garder L6 |
| R105 | Intersection et somme de sous-espaces en dimension 6 | exemple | L10:l979-989 | II.C.4 | garder L10 |
| R106 | Caractérisation dimensionnelle des supplémentaires | théorème + preuve | L4:l475-477,L4:l851-867,L6:l543-549,L6:l1156-1174,L5:l84-86,L9:l204,L9:l584-590 | II.C.5 | mixte |
| R107 | Supplémentaires si et seulement si la réunion des bases est une base | propriété | L9:l576-578 | II.C.5 | à compléter : le sens réciproque découle de la base fractionnée |
| R108 | Montrer que E est somme directe de F et G | méthode | L5:l359-377 | II.C.5 | garder L5 |
| R109 | K^2 est somme directe de Vect((1,0)) et Vect((1,1)) | exemple | L4:l479-485,L6:l551-557 | II.C.5 | garder L6 |

# Extraits des sources

## L4 p. 6, lignes 264-493
est un plan vectoriel, car engendré par deux suites non colinéaires (cf. page 325).

<!-- p. 7 -->
### 4 Sous-espace vectoriel d'un espace de dimension finie

Théorème 9

Si E est de dimension n, alors tout sous-espace vectoriel F de E est de dimension finie $p \leqslant n$. De plus, F est égal à E si, et seulement si, p = n.

Démonstration page 828.

Principe de démonstration.

Parmi les familles libres de F, en considérer une de cardinal maximal.

Attention Si $F$ est un sous-espace vectoriel de $E$, alors toute base de $F$ peut être complétée en une base de $E$. En revanche, il n'est pas toujours possible, d'une base de $E$, d'extraire une base de $F$. Par exemple, dans $\mathbb{R}^2$, si l'on note $u = (1,1)$, alors la droite vectorielle $F = \operatorname{Vect}(u)$ ne contient aucun des deux vecteurs de la base canonique.

Point méthode Pour prouver que deux espaces vectoriels de dimension finie sont égaux, il suffit de montrer une inclusion et l'égalité des dimensions.

Ex. 21. Si E est une droite vectorielle, alors E ne possède que deux sous-espaces vectoriels : l'espace nul et lui-même. En effet, si F est un sous-espace vectoriel de E, et comme dim E = 1, on a dim $F \in \{0, 1\}$. Si dim F = 0, alors $F = \{0\}$, et si dim F = 1, alors F = E.

Ex. 22. Dans l'espace vectoriel IR $^{3}$, montrons l'égalité des sous-espaces vectoriels :

$$
F = \operatorname{Vect} ((1, 1,-2), (-2, 1, 1)) \quad \text {et} \quad G = \{(x, y, z) \in \mathbb {R}^{3}: x + y + z = 0 \}.
$$

- On voit facilement que les vecteurs $(1,1,-2)$ et $(-2,1,1)$ appartiennent à $G$ ; le sous-espace vectoriel $F$ qu'ils engendrent est donc inclus dans $G$.

- Comme les vecteurs $(1,1,-2)$ et $(-2,1,1)$ ne sont pas proportionnels, ils forment une base du sous-espace vectoriel F qu'ils engendrent, et donc dim F = 2.

- Comme $F \subset G \subset \mathbb{R}^3$, on a $\dim F \leqslant \dim G \leqslant \dim \mathbb{R}^3$ et donc $2 \leqslant \dim G \leqslant 3$. Ainsi, le nombre entier $\dim G$ vaut 2 ou 3. Si l'on avait $\dim G = 3$, alors on aurait $\dim G = \dim \mathbb{R}^3$ donc $G = \mathbb{R}^3$, ce qui est absurde puisque $(1,1,1) \notin G$. Par suite, on a $\dim F = \dim G = 2$, et donc $F = G$ puisque $F \subset G$.

### 5 Rang d'une famille finie de vecteurs

Définition 2

Soit F une famille finie de vecteurs de E. On appelle rang de F, et l'on note rg F, la dimension du sous-espace vectoriel de E engendré par F.

Remarques Soit F une famille de n vecteurs de E.

- Comme la famille $\mathcal{F}$ est génératrice de l'espace vectoriel Vect $\mathcal{F}$, on a :

$$
\dim \operatorname{Vect} \mathcal {F} \leqslant n \quad i. e. \quad \operatorname{rg} \mathcal {F} \leqslant n,
$$

avec égalité si, et seulement si, la famille F est libre.

<!-- p. 8 -->
### Chapitre 23. Dimension finie

- Supposons $E$ de dimension finie. Comme l'ensemble $\operatorname{Vect}\mathcal{F}$ est un sous-espace vectoriel de $E$, on a $\dim \operatorname{Vect}\mathcal{F} \leqslant \dim E$, i.e. $\operatorname{rg}\mathcal{F} \leqslant \dim E$.

- Si $\mathcal{F}$ possède une sous-famille libre de cardinal $r$, alors on a $\operatorname{rg} \mathcal{F} \geqslant r$.

Ex. 23. La famille $\mathcal{F} = ((1,2,3),(3,2,1),(1,1,1))$, d'éléments de $\mathbb{R}^3$, est de rang 2, car :

- les vecteurs (1, 2, 3) et (3, 2, 1) n'étant pas colinéaires, on a $\operatorname{rg} \mathcal{F} \geqslant 2$ ;

- comme $(1,2,3) + (3,2,1) = 4(1,1,1)$, on $a$:

$\operatorname{Vect} \mathcal{F} = \operatorname{Vect}\left((1,2,3),(3,2,1)\right) \quad \text{et donc} \quad \operatorname{rg} \mathcal{F} \leqslant 2.$

### 6 Sommes de sous-espaces vectoriels, base adaptée Base adaptée à une somme directe

Proposition 10

Supposons E de dimension finie n. Soit  $p \in [0, n]$.

1. Soit  $(e_{1}, \ldots, e_{n})$  une base de E. Alors les sous-espaces vectoriels :

$F = \text{Vect}(e_{1}, \ldots, e_{p})$  et  $G = \text{Vect}(e_{p+1}, \ldots, e_{n})$

sont supplémentaires dans E.

2. Soit F et G deux sous-espaces vectoriels supplémentaires de E.

Si  $(f_{1}, \ldots, f_{p})$  est une base de F et  $(g_{1}, \ldots, g_{q})$  une base de G, alors la famille  $(f_{1}, \ldots, f_{p}, g_{1}, \ldots, g_{q})$  est une base de E.

Une telle base est dite adaptée à la décomposition  $E = F \oplus G$.

Démonstration page 828

### Principe de démonstration.

1. Montrer $E = F + G$ et $F \cap G = \{0\}$ en utilisant que $(e_{1}, \ldots, e_{n})$ est une base.

2. Montrer que $(f_{1},\ldots,f_{p},g_{1},\ldots,g_{q})$ est libre et génératrice.

### Interprétation

- En « concaténant » des bases de deux sous-espaces vectoriels supplémentaires de $E$, on obtient une base de $E$.

- En « fractionnant » en deux une base de $E$, on obtient des bases de deux sous-espaces vectoriels supplémentaires.

### Existence d'un supplémentaire

### Proposition 11

Si E est de dimension finie, alors tout sous-espace vectoriel F de E admet au moins un supplémentaire dans E.

Démonstration. Soit E de dimension finie et F un sous-espace vectoriel de E.

- On sait que $F$ est de dimension finie. Posons $p = \dim F$ et considérons $(e_1, \ldots, e_p)$ une base de $F$. C'est en particulier une famille libre de $E$.

- Complétons-la en une base $\mathcal{B}$ de $E$ de la forme $\mathcal{B} = (e_1, \ldots, e_p, e_{p+1}, \ldots, e_n)$. D'après le premier point de la proposition 10, $G = \text{Vect}(e_{p+1}, \ldots, e_n)$ est un supplémentaire de $F$.

<!-- p. 9 -->
Terminologie La base $\mathcal{B} = (e_1, \ldots, e_p, e_{p+1}, \ldots, e_n)$ construite dans la démonstration précédente « débute » par une base de $F$ : elle est dite adaptée à $F$.

Ex. 24. Dans $\mathbb{R}^2$, si l'on note $\mathcal{B} = (e_1, e_2)$ la base canonique, et si $F = \operatorname{Vect}(e_1 + e_2)$, alors $(e_1 + e_2, e_1)$ est une base de $\mathbb{R}^2$ adaptée à $F$.

Ex. 25. Dans $\mathbb{IK}_{3}[X]$, l'ensemble $F = \{P \in \mathbb{IK}_{3}[X] : P(1) = 0\}$ est un sous-espace vectoriel car c'est le noyau de l'application linéaire $\mathbb{IK}_{3}[X] \longrightarrow \mathbb{IK}$

$$
P \mapsto P (1).
$$

- On constate que les polynômes $P_1 = (X - 1)$, $P_2 = (X - 1)^2$ et $P_3 = (X - 1)^3$ appartiennent à $F$. Puisque la famille $(P_1, P_2, P_3)$ est libre car échelonnée en degré, on obtient $\dim F \geqslant 3$.

- Il est clair que $F$ n'est pas égal à $\mathbb{IK}_{3}[X]$ car par exemple le polynôme 1 n'est pas dans $F$. Par suite, $\dim F = 3$, et $(P_{1}, P_{2}, P_{3})$ est une base de $F$.

- Une base de $\mathbb{K}_{3}[X]$ adaptée à $F$ est alors $(P_{1}, P_{2}, P_{3}, 1)$.

### Dimension d'une somme directe, d'une somme

Proposition 12

Soit F et G deux sous-espaces vectoriels de dimension finie de E. Alors $F + G$ est de dimension finie. De plus, si F et G sont en somme directe, alors on a :

$$
\dim (F \oplus G) = \dim F + \dim G.
$$

Démonstration. Notons $p = \dim F$ et $q = \dim G$. Considérons $(f_1, \ldots, f_p)$ une base de $F$, et $(g_1, \ldots, g_q)$ une base de $G$.

- Il est clair que la famille finie $(f_1, \ldots, f_p, g_1, \ldots, g_q)$ est génératrice de $F + G$, ce qui assure que $F + G$ est de dimension finie.

- Supposons $F$ et $G$ en somme directe. Alors $F$ et $G$ sont supplémentaires dans $F \oplus G$, et la famille $(f_1, \ldots, f_p, g_1, \ldots, g_q)$ est une base de $F \oplus G$ (cf. proposition 10 de la page ci-contre). Par suite, on a $\dim(F \oplus G) = p + q = \dim F + \dim G$.

Ex. 26. En particulier, si E est de dimension finie, et si F et G sont deux sous-espaces supplémentaires dans E, alors on a :

$$
\dim E = \dim F + \dim G.
$$

Proposition 13 (Formule de Grassmann)

Soit $F$ et $G$ deux sous-espaces vectoriels de $E$. Si $F$ et $G$ sont de dimension finie, alors $F + G$ est aussi de dimension finie, et l'on a :

$$
\dim (F + G) = \dim F + \dim G - \dim (F \cap G).
$$

-Démonstration page 829.

Principe de démonstration. En notant S un supplémentaire de $F \cap G$ dans G, montrer que F et S sont supplémentaires dans $F + G$.

<!-- p. 10 -->
### Chapitre 23. Dimension finie

Ex. 27. Dans un IK-espace vectoriel E de dimension 3, montrons que l'intersection de deux plans vectoriels distincts $H_{1}$ et $H_{2}$ est une droite vectorielle. La formule de Grassmann donne :

$$
\begin{array}{c} \dim (H_{1} \cap H_{2}) = \dim H_{1} + \dim H_{2} - \dim (H_{1} + H_{2}) \\ = 4 - \dim (H_{1} + H_{2}). \end{array}
$$

Pour obtenir que $\dim(H_{1} \cap H_{2}) = 1$, justifions que $\dim(H_{1} + H_{2}) = 3$.

- Comme $H_1$ et $H_2$ ont même dimension, si l'un était inclus dans l'autre, ils seraient égaux. On en déduit que $H_2$ n'est pas inclus dans $H_1$ ; l'inclusion de $H_1$ dans $H_1 + H_2$ est donc stricte, ce qui assure que $\dim(H_1 + H_2) > \dim H_1$ i.e. $\dim(H_1 + H_2) \geqslant 3$.

- L'inégalité $\dim(H_1 + H_2) \leqslant 3$ est quant à elle immédiate car $H_1 + H_2$ est un sous-espace vectoriel de $E$.

### Çorollaire 14

Soit $F$ et $G$ deux sous-espaces vectoriels de dimension finie de $E$. On a alors $\dim(F + G) \leqslant \dim F + \dim G$, avec égalité si, et seulement si, la somme est directe.

Démonstration. Les sous-espaces $F$ et $G$ étant de dimension finie, on a, d'après la formule de Grassmann :

$$
\dim (F + G) = \dim F + \dim G - \dim (F \cap G).
$$

- L'inégalité souhaitée vient du fait que $\dim(F \cap G) \geqslant 0$.

- Il y a égalité si, et seulement si, $\dim F \cap G = 0$, i.e. $F \cap G = \{0\}$.

Supposons $E$ de dimension finie. Soit $F$ et $G$ deux sous-espaces vectoriels de $E$. Alors les propositions suivantes sont équivalentes : (i) $F$ et $G$ sont supplémentaires dans $E$; (ii) $F \cap G = \{0\}$ et $\dim E = \dim F + \dim G$; (iii) $F + G = E$ et $\dim E = \dim F + \dim G$. Démonstration page 829

Principe de démonstration. Utiliser la formule de Grassmann.

Ex. 28. On a $\mathbb{K}^2 = \operatorname{Vect}\left((1,0)\right) \oplus \operatorname{Vect}\left((1,1)\right)$ car :

- ces deux sous-espaces vectoriels de $\mathbb{K}^2$ sont de dimension 1, et donc la somme de leurs dimensions est égale à celle de $\mathbb{K}^2$ ;

- ils sont en somme directe car les vecteurs (1,0) et (1,1) ne sont pas proportionnels.

### II Applications linéaires et dimension finie

### 1 Dimension finie et isomorphismes

$$

## L4 p. 15, lignes 766-875
<!-- p. 16 -->
Théorème 8 Les implications $(i) \Rightarrow (ii)$ et $(i) \Rightarrow (iii)$ sont immédiates.

(ii) $\Rightarrow$ (i) Supposons (ii). Comme B est une famille libre d'éléments de E, on peut, par le théorème de la base incomplète, la compléter en une base $B'$ de E. Comme dim E = n, on a card $B' = n$. Ainsi, B et $B'$ ont même cardinal. Comme l'une est une sous-famille de l'autre, on a donc nécessairement $B = B'$ ; en particulier, B est une base de E.

$(iii) \Rightarrow (i)$ Supposons $(iii)$. Puisque $\mathcal{B}$ est une famille génératrice de $E$, on peut, grâce au théorème de la base extraite, en extraire une base $\mathcal{B}'$. Comme $\dim E = n$, on a card $\mathcal{B}' = n$. Ainsi, $\mathcal{B}$ et $\mathcal{B}'$ ont même cardinal. Comme l'une est une sous-famille de l'autre, on a donc nécessairement $\mathcal{B} = \mathcal{B}'$ ; en particulier, $\mathcal{B}$ est une base de $E$.

### Théorème 9

- Toute famille libre de $F$ est aussi une famille libre de $E$, donc admet au plus $n$ éléments. Considérons-en une de cardinal maximal noté $p \leqslant n$ ; notons-la $(x_{1}, \ldots, x_{p})$.

- Pour tout élément $x$ de $F$, la famille $(x_1, \ldots, x_p, x)$ possède $p + 1$ éléments; elle n'est donc pas libre par définition de $p$. Par liberté de $(x_1, \ldots, x_p)$, on a alors $x \in \text{Vect}(x_1, \ldots, x_p)$. Par suite, la famille libre $(x_1, \ldots, x_p)$ est génératrice de $F$ ; il s'agit donc d'une base de $F$. Cela prouve que $F$ est de dimension finie et que $\dim F = p \leqslant n$.

- Prouvons maintenant que $F = E$ si, et seulement si, $p = n$.

\* Si E = F, alors ils ont même dimension, i.e. n = p.

\* Réciproquement, supposons $n = p$. Une base $(x_{1}, \ldots, x_{n})$ de $F$ est alors une famille libre de $E$ possédant $n$ vecteurs. Il s'agit donc d'une base de $E$, puisque $E$ est de dimension $n$. Par suite, les espaces vectoriels $E$ et $F$ admettent $(x_{1}, \ldots, x_{n})$ comme base commune et sont donc égaux.

### Proposition 10

1. Les familles $(e_{1},\ldots,e_{p})$ et $(e_{p+1},\ldots,e_{n})$, sous-familles d'une base, sont toutes deux libres et sont donc des bases des sous-espaces vectoriels de E qu'elles engendrent. Montrons que F et G sont supplémentaires dans E.

- Montrons que $F + G = E$. Soit $x \in E$ ; montrons que $x \in F + G$. Écrivons $x$ dans la base $(e_1, \ldots, e_n)$ sous la forme $x = \sum_{i=1}^{n} \lambda_i e_i$. En posant $y = \sum_{i=1}^{p} \lambda_i e_i$ et $z = \sum_{i=p+1}^{n} \lambda_i e_i$, on a alors $x = y + z$, avec $y \in F$ et $z \in G$. D'où $x \in F + G$.

- Montrons que $F \cap G = \{0\}$. Soit $x \in F \cap G$. Notons $(\lambda_1, \ldots, \lambda_p)$ ses composantes dans la base $(e_1, \ldots, e_p)$ de $F$, et $(\mu_{p+1}, \ldots, \mu_n)$ ses composantes dans la base $(e_{p+1}, \ldots, e_n)$ de $G$. On a alors :

$$
x = \sum_{i = 1}^{p} \lambda_{i} e_{i}, \quad x = \sum_{i = p + 1}^{n} \mu_{i} e_{i} \quad \text { et donc } \quad \sum_{i = 1}^{p} \lambda_{i} e_{i} = \sum_{i = p + 1}^{n} \mu_{i} e_{i}.
$$

En posant $\lambda_{i} = -\mu_{i}$ pour tout $i\in [[p + 1,n]]$, on a alors $\sum_{i = 1}^{n}\lambda_{i}e_{i} = 0$

Comme la famille $(e_{1},\ldots,e_{n})$ est libre, on en déduit que tous les $\lambda_{i}$ sont nuls et donc x=0.

Ainsi, on a démontré $E = F \oplus G$.

2. Montrons que $\mathcal{B}=(f_{1}\ldots,f_{p},g_{1},\ldots,g_{q})$ est une base de E.

- Caractère générateur. Soit $x \in E$. Comme $E = F \oplus G$, il existe $y \in F$ et $z \in G$ tels que $x = y + z$. Le vecteur $y$ est combinaison linéaire des éléments de $(f_1, \ldots, f_p)$, et $z$ de ceux de $(g_1, \ldots, g_q)$. Par suite, $x$ est combinaison linéaire des éléments de $\mathcal{B}$, qui est donc une famille génératrice de $E$.

<!-- p. 17 -->
- Liberté. Soit $(\lambda_1, \ldots, \lambda_p) \in \mathbb{K}^p$ et $(\mu_1, \ldots, \mu_q) \in \mathbb{K}^q$ tels que :

$$
\sum_{i = 1}^{p} \lambda_{i} f_{i} + \sum_{i = 1}^{q} \mu_{i} g_{i} = 0.
$$

Posons $y = \sum_{i=1}^{p} \lambda_i f_i$ et $z = \sum_{i=1}^{q} \mu_i g_i$. On a alors $y + z = 0$, avec $y \in F$ et $z \in G$.

Puisque F et G sont en somme directe, on a donc y = 0 et z = 0, c'est-à-dire :

$$
\sum_{i = 1}^{p} \lambda_{i} f_{i} = 0 \quad \text { et } \quad \sum_{i = 1}^{q} \mu_{i} g_{i} = 0.
$$

Chacune des familles $(f_{1},\ldots,f_{p})$ et $(g_{1},\ldots,g_{q})$ étant libre, on en déduit que tous les scalaires sont nuls. Ainsi la famille B est libre.

Par suite, B est une base de E.

Proposition 13 Soit S un supplémentaire de $F \cap G$ dans G, montrons que F et S sont supplémentaires dans $F + G$.

- Tout d'abord, $F$ et $S$ sont bien des sous-espaces vectoriels de $F + G$.

- Montrons que $F \cap S = \{0\}$. Soit $x \in F \cap S$. Par définition de $S$, on a $S \subset G$, donc $x$, en plus d'être dans $F$ et dans $S$, est aussi dans $G$. On a ainsi $x \in (F \cap G) \cap S$, donc $x = 0$ puisque $F \cap G$ et $S$ sont en somme directe.

- Montrons que $F + S = F + G$. Soit $x \in F + G$. Écrivons $x = f + g$ avec $(f, g) \in F \times G$. Puisque $(F \cap G) \oplus S = G$, on peut écrire $g = g_1 + g_2$ avec $g_1 \in F \cap G$ et $g_2 \in S$. Alors on a :

$$
x = \underbrace {f + g_{1}}_{\in F} + \underbrace {g_{2}}_{\in S} \quad \mathrm{d}^{\prime} \mathrm{o} \dot {\mathrm{u}} \quad x \in F + S.
$$

Cela prouve que F et S sont supplémentaires dans $F + G$. Il en résulte que :

$$
\dim (F + G) = \dim F + \dim S.
$$

Or, S étant un supplémentaire de $F \cap G$ dans G, on a $\dim G = \dim(F \cap G) + \dim S$. En remplaçant $\dim S$ par $\dim G - \dim(F \cap G)$ dans la relation précédente, on peut conclure :

$$
\dim (F + G) = \dim F + \dim G - \dim (F \cap G).
$$

### Théorème 15

- L'assertion (i) entraîne immédiatement (ii) et (iii) d'après ce que l'on a vu sur les dimensions de deux sous-espaces vectoriels supplémentaires.

- $(ii) \Rightarrow (i)$. Supposons $(ii)$, i.e. $F \cap G = \{0\}$ et $\dim E = \dim F + \dim G$ ; alors on a: $\dim(F + G) = \dim F + \dim G - \dim(F \cap G) = \dim E$.

Comme $F + G$ est un sous-espace de $E$, on en déduit $F + G = E$ et donc $(i)$.

- $(iii) \Rightarrow (i)$. Supposons $(iii)$, i.e. $F + G = E$ et $\dim E = \dim F + \dim G$ ; alors on a :

$$
\mathrm{n} (F \cap G) = \dim F + \dim G - \dim (F + G) = 0
$$

et donc $F \cap G = \{0\}$, ce qui entraîne (i).

<!-- p. 18 -->
### Chapitre 23. Dimension finie

### Proposition 16

- S'il existe un isomorphisme $u$ de $E$ dans $F$ et si $(e_i)_{1 \leqslant i \leqslant n}$ est une base de $E$, alors, d'après le corollaire 25 de la page 796, la famille $(u(e_i))_{1 \leqslant i \leqslant n}$ est une base de $F$, donc $F$ est de dimension finie $n$.

## L5 p. 2, lignes 66-98
Théorème 18.6.— Caractérisation des bases en dimension finie —. Soit $E$ un espace vectoriel de dimension finie et $\mathcal{F}$ une famille de vecteurs de $E$. Les assertions suivantes sont équivalentes :

```txt
• F est une base
• F est génératrice minimale
• F est libre maximale
```

### Sous-espaces vectoriels en dimension finie

Proposition 18.7.— Dimension des sous-espaces —. Soit E un espace vectoriel de dimension finie. Soit  $F \subset E$  un sous-espace de E. Alors

$\dim F \leqslant \dim E$, avec égalité si et seulement si F = E

Proposition 18.8.— Formule de Grassmann —. Soit F et G deux sous-espaces d'un espace E de dimension finie. Alors F, G, $F \cap G$ et $F + G$ sont de dimensions finies et :

$\dim (F + G) = \dim F + \dim G - \dim (F \cap G)$

Théorème 18.9.— Caractérisation des supplémentaires en dimension finie —. Soit $F$ et $G$ deux sous-espaces d'un espace $E$ de dimension finie. Alors

$F$ et $G$ sont supplémentaires si et seulement si $\left\{ \begin{array}{ll}\bullet & F\cap G = \{0_E\} \\ \bullet & \dim F + \dim G = \dim E \end{array} \right.$

Proposition 18.10.— Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions finies.

- L'espace produit $E \times F$ est de dimension finie et $\dim (E \times F) = \dim E + \dim F$.

- L'espace $\mathcal{L}(E,F)$ est un espace vectoriel de dimension finie et $\dim \mathcal{L}(E,F) = \dim (E)\times$ $\dim (F)$. En particulier: $\dim \mathcal{L}(E) = (\dim (E))^2$.

<!-- p. 3 -->
### Applications linéaires en dimension finie

### Construction d'applications linéaires

## L5 p. 7, lignes 288-304
$$
x \in E \iff \left\{ \begin{array}{r r r r} x_{1} & -2 x_{2} & = & -x_{4} \\ & -2 x_{2} & = x_{3} & -2 x_{4} \end{array} \right. \iff \left\{ \begin{array}{r r r r} x_{1} & = -x_{3} & + x_{4} \\ & x_{2} & = -\frac {1}{2} x_{3} & + x_{4} \end{array} \right.
$$

3 Ainsi $x = (-x_{3} + x_{4},-\frac{1}{2} x_{3} + x_{4}, x_{3}, x_{4}) = x_{3} \cdot (-1,-\frac{1}{2}, 1, 0) + x_{4} \cdot (1, 1, 0, 1) = x_{3} \cdot u_{1} + x_{4} \cdot u_{2}$, où on a noté $u_{1} = (-1,-\frac{1}{2}, 1, 0)$ et $u_{2} = (1, 1, 0, 1)$.

La famille à deux vecteurs $(u_{1}, u_{2})$ est donc génératrice dans E. Comme ces deux vecteurs ne sont pas colinéaires, la famille est libre. C'est une base de E.

Remarque : lorsque $E$ est donné comme une somme directe de sous-espaces vectoriels, on obtient une base de $E$ en regroupant des bases de chacun des sous-espaces (méthode 18.7).

### Espaces et sous-espaces vectoriels en dimension finie

### Dimension

Comme nous allons le voir, il existe plusieurs méthodes pour calculer de la dimension d'un espace vectoriel E, la plus directe est d'utiliser le théorème de la dimension. Cela revient à compter le nombre de vecteurs d'une de ses bases. C'est ainsi que l'on démontre que les espaces suivants sont de dimension finie :

- $E = \mathbb{K}^n$ est de dimension finie $n$. Une base de $E$ est donnée par $\mathcal{B} = (e_1, e_2, \ldots, e_n)$ où

## L5 p. 8, lignes 351-429
$$
\forall n \in \mathbb {N}, w_{n} = \alpha \cdot \left(\frac {1 + \sqrt {5}}{2}\right)^{n} + \beta \cdot \left(\frac {1 - \sqrt {5}}{2}\right)^{n},
$$

avec deux constantes réelles $\alpha$ et $\beta$ déterminées par $w_{0}$ et $w_{1}$.

<!-- p. 9 -->
### Sous-espaces supplémentaires

☐ Méthode 18.6.— Comment montrer que $E = F \oplus G$

Soit E un espace vectoriel de dimension finie, F et G deux sous-espaces. Pour montrer que F et G sont supplémentaires, on peut :

▶ Utiliser la caractérisation des sous-espaces supplémentaires (théorème 18.9). On montre que :

① F et G s'intersectent transversalement : $F \cap G = \{0_{E}\}$.

② $\dim F$ et $\dim G$ se complètent : $\dim F + \dim G = \dim E$.

▶ Utiliser une caractérisation par les bases :

① On construit une base F de F et une base G de G.

② On montre que la réunion des deux bases $F \cup G$ est une base de E.

Notation : $\mathcal{F} \cup \mathcal{G}$ désigne -abusivement- la famille composée des vecteurs de $\mathcal{F}$ et de $\mathcal{G}$.

### Méthode 18.7.— Comment construire un sous-espace supplémentaire de F

Dans un espace vectoriel de dimension finie, tout sous-espace F possède des supplémentaires. Pour construire un tel sous-espace, on met en œuvre le théorème 18.2 :

1 On construit une base $\mathcal{F}$ de $F$. Alors $\mathcal{F}$ est une famille libre de vecteurs de $E$.

② D'après le théorème de la base incomplète, F peut se compléter en une base de E :

il existe une famille $\mathcal{G}$ de vecteurs de $E$ telle que

$$
\mathcal {B} = \mathcal {F} \cup \mathcal {G} \text { est une base de } E
$$

3 On pose $G = \operatorname{Vect}(\mathcal{G})$. Alors $G$ est un supplémentaire de $F$ dans $E: E = F \oplus G$.

En pratique : lorsque $E$ est rapporté à une base $\mathcal{B}$, on peut toujours compléter $\mathcal{F}$ en une base de $E$ en lui ajoutant des vecteurs de $\mathcal{B}$ (conséquence du théorème de la base incomplète).

Exemple : plaçons-nous dans $E = \mathbb{R}^3$ et considérons $H = \operatorname{Vect}(u_1, u_2)$, où $u_1 = (1, -2, 2)$, $u_2 = (1, 1, 2)$. Construisons un supplémentaire $D$ de $H$ dans $E$.

$\boxed{1} \mathcal{F} = (u_{1}, u_{2})$ est une famille génératrice de $F$ par construction. De plus comme $u_{1}$ et $u_{2}$ sont deux vecteurs non colinéaires, ils sont linéairement indépendants : $\mathcal{F}$ est donc une base de $F$.

② Pour compléter $\mathcal{F}$ en une base de $E$, on va lui rajouter un vecteur de la base canonique de $E$. Posons $u_{3} = (1,0,0)$. On vérifie que $(u_{1}, u_{2}, u_{3})$ est une base de $\mathbb{R}^{3}$. Soit $(\lambda_{1}, \lambda_{2}, \lambda_{3}) \in \mathbb{R}^{3}$ tel que

$$
\lambda_{1} \cdot u_{1} + \lambda_{2} \cdot u_{2} + \lambda_{3} \cdot u_{3} = 0_{E}.\tag{V}
$$

$(V)$

Cette équation vectorielle se traduit par le système aux coordonnées suivant :

$$
(V) \iff \left\{ \begin{array}{r c l} \lambda_{1} + \lambda_{2} + \lambda_{3} & = & 0 \\ -2 \lambda_{1} + \lambda_{2} & = & 0 \\ 2 \lambda_{1} + 2 \lambda_{2} & = & 0 \end{array} \right. \iff \left\{ \begin{array}{r c l} 1 \lambda_{1} + \lambda_{2} + \lambda_{3} & = & 0 \\ 3 \lambda_{2} + 2 \lambda_{3} & = & 0 \\ 2 \lambda_{3} & = & 0 \end{array} \right.
$$

Ce système est triangulaire de rang 3, donc de Cramer : la seule solution est $\lambda_{1} = \lambda_{2} = \lambda_{3} = 0$. La famille $(u_{1}, u_{2}, u_{3})$ est donc libre maximale dans $E$, c'est une base.

3 On peut donc poser $D = \text{Vect}(u_{3})$. Cette droite vectorielle est un supplémentaire de H :

$$
\mathbb {R}^{3} = H \oplus D.
$$

<!-- p. 10 -->
### Applications linéaires en dimension finie

Avant toute étude d'une application linéaire $f: E \to F$ entre espaces vectoriels de dimensions finies, vous devez penser à la formule du rang, absolument incontournable dans ce contexte. Grâce à ce théorème, on obtient ainsi de nouvelles méthodes pour des problèmes déjà abordés au chapitre précédent.

### Image et noyau d'une application linéaire

## L6 p. 6, lignes 287-565
est un plan vectoriel, car engendré par deux suites non colinéaires (cf. page 339).

<!-- p. 7 -->
### 4 Sous-espace vectoriel d'un espace de dimension finie

Théorème 10

Si $E$ est de dimension $n$, alors tout sous-espace vectoriel $F$ de $E$ est de dimension finie $p \leqslant n$. De plus, $F$ est égal à $E$ si, et seulement si, $p = n$.

Démonstration page 926

Principe de démonstration.

Parmi les familles libres de F, en considérer une de cardinal maximal.

Attention Si F est un sous-espace vectoriel de E, alors toute base de F peut être complétée en une base de E. En revanche, il n'est pas toujours possible, d'une base de E, d'extraire une base de F. Par exemple, dans $R^{2}$, si l'on note $u = (1, 1)$, alors la droite vectorielle $F = \text{Vect}(u)$ ne contient aucun des deux vecteurs de la base canonique.

Point méthode Pour prouver que deux espaces vectoriels de dimension finie sont égaux, il suffit de montrer une inclusion et l'égalité des dimensions.

Ex. 21. Si E est une droite vectorielle, alors E ne possède que deux sous-espaces vectoriels : l'espace nul et lui-même. En effet, si F est un sous-espace vectoriel de E, et comme dim E = 1, on a dim $F \in \{0, 1\}$. Si dim F = 0, alors $F = \{0\}$, et si dim F = 1, alors F = E.

Ex. 22. Dans l'espace vectoriel IR $^{3}$, montrons l'égalité des sous-espaces vectoriels :

$$
F = \operatorname{Vect} ((1, 1,-2), (-2, 1, 1)) \quad \text { et } \quad G = \{(x, y, z) \in \mathbb {R}^{3}: x + y + z = 0 \}.
$$

- On voit facilement que les vecteurs $(1,1,-2)$ et $(-2,1,1)$ appartiennent à G ; le sous-espace vectoriel F qu'ils engendrent est donc inclus dans G.

- Comme les vecteurs $(1,1,-2)$ et $(-2,1,1)$ ne sont pas proportionnels, ils forment une base du sous-espace vectoriel F qu'ils engendrent, et donc $\dim F = 2$.

- Comme $F \subset G \subset \mathbb{R}^3$, on a $\dim F \leqslant \dim G \leqslant \dim \mathbb{R}^3$ et donc $2 \leqslant \dim G \leqslant 3$. Ainsi, le nombre entier $\dim G$ vaut 2 ou 3. Si l'on avait $\dim G = 3$, alors on aurait $\dim G = \dim \mathbb{R}^3$ donc $G = \mathbb{R}^3$, ce qui est absurde puisque $(1,1,1) \notin G$. Par suite, on a $\dim F = \dim G = 2$, et donc $F = G$ puisque $F \subset G$.

### 5 Rang d'une famille finie de vecteurs

Définition 2

Soit F une famille finie de vecteurs de E. On appelle rang de F, et l'on note rg F, la dimension du sous-espace vectoriel de E engendré par F.

Remarques Soit F une famille de n vecteurs de E.

- Comme la famille $\mathcal{F}$ est génératrice de l'espace vectoriel Vect $\mathcal{F}$, on a :

$$
\dim \operatorname{Vect} \mathcal {F} \leqslant n \quad i. e. \quad \operatorname{rg} \mathcal {F} \leqslant n,
$$

avec égalité si, et seulement si, la famille F est libre.

<!-- p. 8 -->
### Chapitre 24. Dimension finie

- Supposons $E$ de dimension finie. Comme l'ensemble $\operatorname{Vect}\mathcal{F}$ est un sous-espace vectoriel de $E$, on a $\dim \operatorname{Vect}\mathcal{F} \leqslant \dim E$, i.e. $\operatorname{rg}\mathcal{F} \leqslant \dim E$.

- Si $\mathcal{F}$ possède une sous-famille libre de cardinal $r$, alors on a $\operatorname{rg} \mathcal{F} \geqslant r$.

Ex. 23. La famille $\mathcal{F} = ((1,2,3),(3,2,1),(1,1,1))$, d'éléments de $\mathbb{R}^3$, est de rang 2, car :

- les vecteurs (1, 2, 3) et (3, 2, 1) n'étant pas colinéaires, on a $\operatorname{rg} \mathcal{F} \geqslant 2$ ;

- comme $(1,2,3) + (3,2,1) = 4(1,1,1)$, on $a$ :

$$
\operatorname{Vect} \mathcal {F} = \operatorname{Vect} ((1, 2, 3), (3, 2, 1)) \quad \text { et donc } \quad \operatorname{rg} \mathcal {F} \leqslant 2.
$$

### II Relations entre les dimensions

### 1 Produit d'espaces vectoriels

### Proposition 11

Si $E$ et $F$ sont deux $\mathbb{K}$ -espaces vectoriels de dimension finie, alors $E \times F$ est de dimension finie et :

$$
\dim (E \times F) = \dim E + \dim F.
$$

.Démonstration page 926-

Principe de démonstration. Prendre $(e_{i})_{1\leqslant i\leqslant n}$ base de E et $(f_{i})_{1\leqslant i\leqslant p}$ base de F, puis montrer que $\mathcal{G}=(e_{1},0),\ldots,(e_{n},0),(0,f_{1}),\ldots,(0,f_{p})$ est une base de $E\times F$.

Ex. 24. Si $\dim E = n$, alors l'espace produit $E^2$ est de dimension finie et $\dim E^2 = 2n$.

Le résultat précédent s'étend au cas de plusieurs espaces vectoriels :

Proposition 12

Soit un entier $p \geqslant 2$ ainsi que $E_{1}, \ldots, E_{p}$ des K-espaces vectoriels de dimension finie. Alors $E_{1} \times \cdots \times E_{p}$ est de dimension finie, et l'on a :

$$
\dim (E_{1} \times \dots \times E_{p}) = \dim E_{1} + \dots + \dim E_{p}.
$$

Démonstration. La démonstration de la proposition 11 s'adapte à cette situation plus générale, donnant une preuve assez lourde et sans idée nouvelle ; nous ne l'écrirons pas. La frustration du lecteur sera soulagée par l'exemple 33 de la page 918.

### Çorollaire 13

Supposons $E$ de dimension finie. Alors, pour tout $p \in \mathbb{N}^*$, l'espace vectoriel $E^p$ est de dimension finie, et l'on a $\dim E^p = p \dim E$.

Ex. 25. On retrouve ainsi que $\dim (\mathbb{K}^n) = n$.

Ex. 25. On retrouve ainsi que $\dim(\mathbb{K}^n) = n$.

<!-- p. 9 -->
## 2 Sommes de sous-espaces vectoriels, base adaptée Base adaptée à une somme directe

### Proposition 14

Supposons $E$ de dimension finie $n$. Soit $p \in [0, n]$.

1. Soit $(e_{1},\ldots,e_{n})$ une base de E. Alors les sous-espaces vectoriels :

$$
F = \operatorname{Vect} (e_{1}, \dots , e_{p}) \qquad \text { et } \qquad G = \operatorname{Vect} (e_{p + 1}, \dots , e_{n})
$$

sont supplémentaires dans E.

2. Soit F et G deux sous-espaces vectoriels supplémentaires de E.

Si $(f_{1},\ldots ,f_{p})$ est une base de $F$ et $(g_{1},\dots,g_{q})$ une base de $G$, alors la famille $(f_{1},\ldots ,f_{p},g_{1},\ldots ,g_{q})$ est une base de $E$.

Une telle base est dite adaptée à la décomposition $E = F \oplus G$.

Démonstration page 927

### Principe de démonstration.

1. Montrer $E = F + G$ et $F \cap G = \{0\}$ en utilisant que $(e_{1}, \ldots, e_{n})$ est une base.

2. Montrer que $(f_{1},\ldots,f_{p},g_{1},\ldots,g_{q})$ est libre et génératrice.

### Interprétation

- En « concaténant » des bases de deux sous-espaces vectoriels supplémentaires de $E$, on obtient une base de $E$.

- En « fractionnant » en deux une base de $E$, on obtient des bases de deux sous-espaces vectoriels supplémentaires.

### Existence d'un supplémentaire

### Proposition 15

Si E est de dimension finie, alors tout sous-espace vectoriel F de E admet au moins un supplémentaire dans E.

Démonstration. Soit E de dimension finie et F un sous-espace vectoriel de E.

- On sait que $F$ est de dimension finie. Posons $p = \dim F$ et considérons $(e_1, \ldots, e_p)$ une base de $F$. C'est en particulier une famille libre de $E$.

- Complétons-la en une base $\mathcal{B}$ de $E$ de la forme $\mathcal{B} = (e_1, \ldots, e_p, e_{p+1}, \ldots, e_n)$. D'après le premier point de la proposition précédente, $G = \text{Vect}(e_{p+1}, \ldots, e_n)$ est un supplémentaire de $F$.

Terminologie La base $\mathcal{B}=(e_{1},\ldots,e_{p},e_{p+1},\ldots,e_{n})$ construite dans la démonstration précédente « débute » par une base de $F$ : elle est dite adaptée à $F$.

Ex. 26. Dans $\mathbb{R}^2$, si l'on note $\mathcal{B} = (e_1, e_2)$ la base canonique, et si $F = \operatorname{Vect}(e_1 + e_2)$, alors $(e_1 + e_2, e_1)$ est une base de $\mathbb{R}^2$ adaptée à $F$.

<!-- p. 10 -->
### Chapitre 24. Dimension finie

Ex. 27. Dans $\mathbb{IK}_{3}[X]$, l'ensemble $F = \{P \in \mathbb{IK}_{3}[X] : P(1) = 0\}$ est un sous-espace vectoriel car c'est le noyau de la forme linéaire $\mathbb{IK}_{3}[X] \longrightarrow \mathbb{IK}$

$$
P \mapsto P (1).
$$

- On constate que les polynômes $P_1 = (X - 1)$, $P_2 = (X - 1)^2$ et $P_3 = (X - 1)^3$ appartiennent à $F$. Puisque la famille $(P_1, P_2, P_3)$ est libre car échelonnée en degré, on obtient $\dim F \geqslant 3$.

- Il est clair que $F$ n'est pas égal à $\mathbb{K}_{3}[X]$ car par exemple le polynôme 1 n'est pas dans $F$. Par suite, $\dim F = 3$, et $(P_{1}, P_{2}, P_{3})$ est une base de $F$.

- Une base de $\mathbb{IK}_{3}[X]$ adaptée à $F$ est alors $(P_{1}, P_{2}, P_{3}, 1)$.

### Dimension d'une somme directe, d'une somme

Proposition 16

Soit $F$ et $G$ deux sous-espaces vectoriels de dimension finie de $E$. Alors $F + G$ est de dimension finie. De plus, si $F$ et $G$ sont en somme directe, alors on a :

$$
\dim (F \oplus G) = \dim F + \dim G.
$$

Démonstration. Notons $p = \dim F$ et $q = \dim G$. Considérons $(f_1, \ldots, f_p)$ une base de $F$, et $(g_1, \ldots, g_q)$ une base de $G$.

- Il est clair que la famille finie $(f_1, \ldots, f_p, g_1, \ldots, g_q)$ est génératrice de $F + G$, ce qui assure que $F + G$ est de dimension finie.

- Supposons $F$ et $G$ en somme directe. Alors $F$ et $G$ sont supplémentaires dans $F \oplus G$, et la famille $(f_1, \ldots, f_p, g_1, \ldots, g_q)$ est une base de $F \oplus G$ (cf. proposition 14 de la page précédente). Par suite, on a $\dim(F \oplus G) = p + q = \dim F + \dim G$.

Ex. 28. En particulier, si E est de dimension finie, et si F et G sont deux sous-espaces supplémentaires dans E, alors on a :

$$
\dim E = \dim F + \dim G.
$$

Ex. 29. Soit E un espace vectoriel de dimension n. On sait qu'un sous-espace vectoriel H de E est un hyperplan si, et seulement s'il possède un supplémentaire de dimension 1. Ainsi, H est un hyperplan si, et seulement si, dim H = n - 1. On retrouvera ce résultat à la proposition 31 de la page 922.

Proposition 17 (Formule de Grassmann)

Soit $F$ et $G$ deux sous-espaces vectoriels de $E$. Si $F$ et $G$ sont de dimension finie, alors $F + G$ est aussi de dimension finie, et l'on a :

Exo 24.7

$$
\dim (F + G) = \dim F + \dim G - \dim (F \cap G).
$$

.Démonstration page 928.

Principe de démonstration. En notant S un supplémentaire de $F \cap G$ dans G, montrer que F et S sont supplémentaires dans $F + G$.

<!-- p. 11 -->
Ex. 30. Dans un IK-espace vectoriel E de dimension 3, montrons que l'intersection de deux plans vectoriels distincts $H_{1}$ et $H_{2}$ est une droite vectorielle. La formule de Grassmann donne :

$$
\begin{array}{c} \dim (H_{1} \cap H_{2}) = \dim H_{1} + \dim H_{2} - \dim (H_{1} + H_{2}) \\ = 4 - \dim (H_{1} + H_{2}). \end{array}
$$

Pour obtenir que $\dim(H_{1} \cap H_{2}) = 1$, justifions que $\dim(H_{1} + H_{2}) = 3$.

- Comme $H_1$ et $H_2$ ont même dimension, si l'un était inclus dans l'autre, ils seraient égaux. On en déduit que $H_2$ n'est pas inclus dans $H_1$ ; l'inclusion de $H_1$ dans $H_1 + H_2$ est donc stricte, ce qui assure que $\dim(H_1 + H_2) > \dim H_1$ i.e. $\dim(H_1 + H_2) \geqslant 3$.

- L'inégalité $\dim(H_1 + H_2) \leqslant 3$ est quant à elle immédiate car $H_1 + H_2$ est un sous-espace vectoriel de $E$.

### Çorollaire 18

Soit $F$ et $G$ deux sous-espaces vectoriels de dimension finie de $E$. On a alors $\dim(F + G) \leqslant \dim F + \dim G$, avec égalité si, et seulement si, la somme est directe.

Démonstration. Les sous-espaces $F$ et $G$ étant de dimension finie, on a, d'après la formule de Grassmann :

$$
\dim (F + G) = \dim F + \dim G - \dim (F \cap G).
$$

- L'inégalité souhaitée vient du fait que $\dim(F \cap G) \geqslant 0$.

- Il y a égalité si, et seulement si, $\dim F \cap G = 0$, i.e. $F \cap G = \{0\}$.

### Théorème 19

Supposons $E$ de dimension finie. Soit $F$ et $G$ deux sous-espaces vectoriels de $E$. Alors les propositions suivantes sont équivalentes : (i) $F$ et $G$ sont supplémentaires dans $E$; (ii) $F \cap G = \{0\}$ et $\dim E = \dim F + \dim G$; (iii) $F + G = E$ et $\dim E = \dim F + \dim G$. Démonstration page 928

-Démonstration page 928.

Principe de démonstration. Utiliser la formule de Grassmann.

Ex. 31. On a $\mathbb{K}^2 = \operatorname{Vect}\left((1,0)\right) \oplus \operatorname{Vect}\left((1,1)\right)$ car :

- ces deux sous-espaces vectoriels de $\mathbb{K}^2$ sont de dimension 1, et donc la somme de leurs dimensions est égale à celle de $\mathbb{K}^2$ ;

- ils sont en somme directe car les vecteurs (1,0) et (1,1) ne sont pas proportionnels.

### III Applications linéaires et dimension finie

### 1 Dimension finie et isomorphismes

Proposition 20

## L6 p. 20, lignes 1028-1182
$(iii) \Rightarrow (i)$ Par la contraposée. Si E est de dimension finie, alors en notant $n = \dim E$, toute famille d'éléments de E contenant strictement plus de n éléments est liée (cf. proposition 7 de la page 911).

Théorème 9 Les implications $(i) \Rightarrow (ii)$ et $(i) \Rightarrow (iii)$ sont immédiates.

(ii) $\Rightarrow$ (i) Supposons (ii). Comme B est une famille libre finie d'éléments de E, on peut, par le théorème de la base incomplète, la compléter en une base $B'$ de E. Comme dim E = n, on a card $B' = n$. Ainsi, B et $B'$ ont même cardinal. Comme l'une est une sous-famille de l'autre, on a donc nécessairement $B = B'$ ; en particulier, B est une base de E.

$(iii) \Rightarrow (i)$ Supposons $(iii)$. Puisque $\mathcal{B}$ est une famille génératrice finie de $E$, on peut, grâce au théorème de la base extraite, en extraire une base $\mathcal{B}'$. Comme $\dim E = n$, on a card $\mathcal{B}' = n$. Ainsi, $\mathcal{B}$ et $\mathcal{B}'$ ont même cardinal. Comme l'une est une sous-famille de l'autre, on a donc nécessairement $\mathcal{B} = \mathcal{B}'$ ; en particulier, $\mathcal{B}$ est une base de $E$.

### Théorème 10

- Toute famille libre de $F$ est aussi une famille libre de $E$, donc admet au plus $n$ éléments. Considérons-en une de cardinal maximal noté $p \leqslant n$ ; notons-la $(x_{1}, \ldots, x_{p})$.

- Pour tout élément $x$ de $F$, la famille $(x_1, \ldots, x_p, x)$ possède $p + 1$ éléments; elle n'est donc pas libre par définition de $p$. Par liberté de $(x_1, \ldots, x_p)$, on a alors $x \in \text{Vect}(x_1, \ldots, x_p)$. Par suite, la famille libre $(x_1, \ldots, x_p)$ est génératrice de $F$ ; il s'agit donc d'une base de $F$. Cela prouve que $F$ est de dimension finie et que $\dim F = p \leqslant n$.

- Prouvons maintenant que $F = E$ si, et seulement si, $p = n$.

\* Si E = F, alors ils ont même dimension, i.e. n = p.

\* Réciproquement, supposons $n = p$. Une base $(x_{1}, \ldots, x_{n})$ de $F$ est alors une famille libre de $E$ possédant $n$ vecteurs. Il s'agit donc d'une base de $E$, puisque $E$ est de dimension $n$. Par suite, les espaces vectoriels $E$ et $F$ admettent $(x_{1}, \ldots, x_{n})$ comme base commune et sont donc égaux.

Proposition 11 Posons $n = \dim E$ et $p = \dim F$. Soit $(e_i)_{1 \leqslant i \leqslant n}$ une base de $E$ et $(f_i)_{1 \leqslant i \leqslant p}$ une base de $F$. Montrons que la famille :

$$
\mathcal {G} = \left((e_{1}, 0), (e_{2}, 0), \dots , (e_{n}, 0), (0, f_{1}), (0, f_{2}), \dots , (0, f_{p})\right)
$$

est une base de $E \times F$. Commençons par remarquer que si $\lambda_{1}, \ldots, \lambda_{n}, \mu_{1}, \ldots, \mu_{p}$ sont des scalaires, alors par propriétés de calcul dans l'espace produit $E \times F$, on a :

$$
\left(\sum_{i = 1}^{n} \lambda_{i} e_{i}, \sum_{i = 1}^{p} \mu_{i} f_{i}\right) = \sum_{i = 1}^{n} \lambda_{i} (e_{i}, 0) + \sum_{i = 1}^{p} \mu_{i} (0, f_{i}).\tag{★}
$$

$(\star)$

<!-- p. 21 -->
- Montrons que $\mathcal{G}$ engendre $E \times F$. Si $(x, y) \in E \times F$, alors les vecteurs $x$ et $y$ se décomposent dans les bases respectives $(e_i)_{1 \leqslant i \leqslant n}$ et $(f_i)_{1 \leqslant i \leqslant p}$ sous la forme :

$$
x = \sum_{i = 1}^{n} \lambda_{i} e_{i} \quad \text { et } \quad y = \sum_{i = 1}^{p} \mu_{i} f_{i}.
$$

Alors, la relation $(\star)$ entraîne que $(x,y)$ est combinaison linéaire des vecteurs de la famille $\mathcal{G}$. D'où le caractère générateur de la famille $\mathcal{G}$.

- Montrons que $\mathcal{G}$ est libre. Soit $\lambda_1, \ldots, \lambda_n, \mu_1, \ldots, \mu_p$ des scalaires tels que :

$$
\sum_{i = 1}^{n} \lambda_{i} (e_{i}, 0) + \sum_{i = 1}^{p} \mu_{i} (0, f_{i}) = 0.
$$

Alors la relation ( $\star$ ) donne $\sum_{i=1}^{n}\lambda_{i}e_{i}=0$ et $\sum_{i=1}^{p}\mu_{i}f_{i}=0$, puis, par liberté des fa-

milles $(e_{i})_{1\leqslant i\leqslant n}$ et $(f_{i})_{1\leqslant i\leqslant p}$, on obtient :

$$
\forall i \in [ [ 1, n ] ] \quad \lambda_{i} = 0 \qquad \text { et } \qquad \forall i \in [ [ 1, p ] ] \quad \mu_{i} = 0.
$$

D'où la liberté de G.

Par suite, $\mathcal{G}$ est une base de $E\times F$. On en déduit que $\dim (E\times F) = \operatorname {card}\mathcal{G} = n + p$.

### Proposition 14

1. Les familles $(e_{1},\ldots,e_{p})$ et $(e_{p+1},\ldots,e_{n})$, sous-familles d'une base, sont toutes deux libres et sont donc des bases des sous-espaces vectoriels de E qu'elles engendrent. Montrons que F et G sont supplémentaires dans E.

- Montrons que $F + G = E$. Soit $x \in E$ ; montrons que $x \in F + G$. Écrivons $x$ dans la base $(e_1, \ldots, e_n)$ sous la forme $x = \sum_{i=1}^{n} \lambda_i e_i$. En posant $y = \sum_{i=1}^{p} \lambda_i e_i$ et $z = \sum_{i=p+1}^{n} \lambda_i e_i$,

on a alors $x = y + z$, avec $y \in F$ et $z \in G$. D'où $x \in F + G$.

- Montrons que $F \cap G = \{0\}$. Soit $x \in F \cap G$. Notons $(\lambda_1, \ldots, \lambda_p)$ ses composantes dans la base $(e_1, \ldots, e_p)$ de $F$, et $(\mu_{p+1}, \ldots, \mu_n)$ ses composantes dans la base $(e_{p+1}, \ldots, e_n)$ de $G$. On a alors :

$$
x = \sum_{i = 1}^{p} \lambda_{i} e_{i}, \quad x = \sum_{i = p + 1}^{n} \mu_{i} e_{i} \quad \text { et donc } \quad \sum_{i = 1}^{p} \lambda_{i} e_{i} = \sum_{i = p + 1}^{n} \mu_{i} e_{i}.
$$

En posant $\lambda_{i} = -\mu_{i}$ pour tout $i\in [[p + 1,n]]$, on a alors $\sum_{i = 1}^{n}\lambda_{i}e_{i} = 0$

Comme la famille $(e_{1},\ldots,e_{n})$ est libre, on en déduit que tous les $\lambda_{i}$ sont nuls et donc x=0.

Ainsi, on a démontré $E = F \oplus G$.

2. Montrons que $\mathcal{B} = (f_1\ldots ,f_p,g_1,\ldots ,g_q)$ est une base de $E$

- Caractère générateur. Soit $x \in E$. Comme $E = F \oplus G$, il existe $y \in F$ et $z \in G$ tels que $x = y + z$. Le vecteur $y$ est combinaison linéaire des éléments de $(f_1, \ldots, f_p)$, et $z$ de ceux de $(g_1, \ldots, g_q)$. Par suite, $x$ est combinaison linéaire des éléments de $\mathcal{B}$, qui est donc une famille génératrice de $E$.

- Liberté. Soit $(\lambda_1, \ldots, \lambda_p) \in \mathbb{K}^p$ et $(\mu_1, \ldots, \mu_q) \in \mathbb{K}^q$ tels que :

$$
\sum_{i = 1}^{p} \lambda_{i} f_{i} + \sum_{i = 1}^{q} \mu_{i} g_{i} = 0.
$$

<!-- p. 22 -->
Posons $y = \sum_{i=1}^{p} \lambda_i f_i$ et $z = \sum_{i=1}^{q} \mu_i g_i$. On a alors $y + z = 0$, avec $y \in F$ et $z \in G$.

Puisque F et G sont en somme directe, on a donc y = 0 et z = 0, c'est-à-dire :

$$
\sum_{i = 1}^{p} \lambda_{i} f_{i} = 0 \quad \text { et } \quad \sum_{i = 1}^{q} \mu_{i} g_{i} = 0.
$$

Chacune des familles $(f_{1},\ldots,f_{p})$ et $(g_{1},\ldots,g_{q})$ étant libre, on en déduit que tous les scalaires sont nuls. Ainsi la famille B est libre.

Par suite, B est une base de E.

Proposition 17 Soit S un supplémentaire de $F \cap G$ dans G, montrons que F et S sont supplémentaires dans $F + G$.

- Tout d'abord, $F$ et $S$ sont bien des sous-espaces vectoriels de $F + G$.

- Montrons que $F \cap S = \{0\}$. Soit $x \in F \cap S$. Par définition de $S$, on a $S \subset G$, donc $x$, en plus d'être dans $F$ et dans $S$, est aussi dans $G$. On a ainsi $x \in (F \cap G) \cap S$, donc $x = 0$ puisque $F \cap G$ et $S$ sont en somme directe.

- Montrons que $F + S = F + G$. Soit $x \in F + G$. Écrivons $x = f + g$ avec $(f, g) \in F \times G$. Puisque $(F \cap G) \oplus S = G$, on peut écrire $g = g_1 + g_2$ avec $g_1 \in F \cap G$ et $g_2 \in S$. Alors on a :

$$
x = \underbrace {f + g_{1}}_{\in F} + \underbrace {g_{2}}_{\in S} \quad \mathrm{d}^{\prime} \mathrm{o} \dot {\mathrm{u}} \quad x \in F + S.
$$

Cela prouve que F et S sont supplémentaires dans $F + G$. Il en résulte que :

$$
\dim (F + G) = \dim F + \dim S.
$$

Or, S étant un supplémentaire de $F \cap G$ dans G, on a $\dim G = \dim(F \cap G) + \dim S$. En remplaçant $\dim S$ par $\dim G - \dim(F \cap G)$ dans la relation précédente, on peut conclure :

$$
\dim (F + G) = \dim F + \dim G - \dim (F \cap G).
$$

### Théorème 19

- L'assertion (i) entraîne immédiatement (ii) et (iii) d'après ce que l'on a vu sur les dimensions de deux sous-espaces vectoriels supplémentaires.

- $(ii) \Rightarrow (i)$. Supposons $(ii)$, i.e. $F \cap G = \{0\}$ et $\dim E = \dim F + \dim G$ ; alors on a :

$$
\dim (F + G) = \dim F + \dim G - \dim (F \cap G) = \dim E.
$$

Comme $F + G$ est un sous-espace de $E$, on en déduit $F + G = E$ et donc (i).

- $(iii) \Rightarrow (i)$. Supposons $(iii)$, i.e. $F + G = E$ et $\dim E = \dim F + \dim G$ ; alors on a :

$$
\dim (F \cap G) = \dim F + \dim G - \dim (F + G) = 0
$$

et donc $F \cap G = \{0\}$, ce qui entraîne (i).

### Proposition 20

- S'il existe un isomorphisme $u$ de $E$ dans $F$ et si $(e_i)_{1 \leqslant i \leqslant n}$ est une base de $E$, alors d'après le corollaire 21 de la page 884, la famille $(u(e_i))_{1 \leqslant i \leqslant n}$ est une base de $F$, donc $F$ est de dimension finie $n$.

- Supposons $\dim E = \dim F = n$. Soit $(e_i)_{1 \leqslant i \leqslant n}$ une base de $E$ et $(f_i)_{1 \leqslant i \leqslant n}$ une base de $F$. Il existe une (unique) application linéaire $u$ de $E$ dans $F$ telle que :

$$

## L9 p. 5, lignes 152-212
- Th : Soit $E$ un espace vectoriel de dimension $n$ et $\mathcal{F}$ une famille de $p$ vecteurs.

Si F est une famille génératrice de E, alors $p \geq n$ et si F est libre, alors $p \leq n$.

- Th : Soit $E$ un espace vectoriel de dimension $n$ et $\mathcal{F}$ une famille de $n$ vecteurs.

F est une base ssi F est une famille libre ssi F est une famille génératrice de E.

– Déf : Rang d'une famille de vecteurs.

– Th : Soit F une famille de n vecteurs.

- $\mathcal{F}$ est libre ssi rg(F) = n.

- $\mathcal{F}$ est une famille génératrice de $E$ ssi $\operatorname{rg}(\mathcal{F}) = \dim E$.

- Th : On ne change pas le rang d'une famille de vecteurs :

(i) en changeant l'ordre des vecteurs.

(ii) en multipliant un vecteur par un scalaire non nul.

(iii) en ajoutant à un vecteur de la famille une combinaison linéaire des autres vecteurs.

(iv) en enlevant de la famille le vecteur nul ou un vecteur qui est combinaison linéaire des autres.

- Déf : Rang d'une matrice.

- Th : On ne change pas le rang d'une matrice :

(i) en échangeant deux colonnes de la matrice.

(ii) en multipliant une colonne par un scalaire non nul.

(iii) en ajoutant à une colonne une combinaison linéaire des autres colonnes.

(iv) en enlevant de la matrice une colonne de zéros ou une colonne qui est combinaison linéaire des autres.

- Th : Soit $E$ un espace vectoriel de dimension finie et $F$ un sous-espace vectoriel de $E$.

- $\dim F \leq \dim E$.

$$
\bullet E = F \Leftrightarrow \dim E = \dim F.
$$

– Th : Formule de Grassmann.

- Th : Soit $E$ un espace vectoriel de dimension finie. Tout sous-espace vectoriel $F$ de $E$ admet un supplémentaire $G$.

On a $F \oplus G = E$ et $\dim F + \dim G = \dim E$.

- Prop : $E = F \oplus G \Leftrightarrow \begin{cases} E = F + G \\ \dim E = \dim F + \dim G \end{cases} \Leftrightarrow \begin{cases} F \cap G = \{0\} \\ \dim E = \dim F + \dim G. \end{cases}$

### SAVOIR-FAIRE

- Démontrer qu'une famille de vecteurs est libre.

- Démontrer qu'une famille de vecteurs est génératrice d'un espace vectoriel.

- Démontrer qu'une famille est une base d'un espace vectoriel.

## L9 p. 11, lignes 350-380
Conséquence

Soit E un K-espace vectoriel et  $(u_{1};\ldots;u_{n})$  une famille de vecteurs de E. Soit  $F=\operatorname{Vect}(u_{1};\ldots;u_{n})$.

$(u_{1};\ldots;u_{n})$  est une base de  $F\Leftrightarrow(u_{1};\ldots;u_{n})$  est une famille libre de F.

<!-- p. 12 -->
Propriété : Base adaptée à une somme directe

Soit E un K-espace vectoriel de dimension n. Soit F et G deux sous-espaces vectoriels de E de dimensions respectives p et n - p.

Notons  $(f_{1} ; \ldots ; f_{p})$  une base de F et  $(g_{p+1} ; \ldots ; g_{n})$  une base de G.

Si  $E = F \oplus G$.

Alors la famille  $(f_{1} ; \ldots ; f_{p} ; g_{p+1} ; \ldots ; g_{n})$  est une base de E.

On dit que cette base est une base adaptée à la somme directe  $F \oplus G$.

Propriété : Réciproque

Soit $E$ un $\pmb{K}$-espace vectoriel. Soit $n \in \mathbb{N}$ et $n \geq 2$ et $k \in [[1; n]]$. Si $(e_1 ; \ldots ; e_k ; e_{k+1} ; \ldots e_n)$ est une famille libre de $E$. Alors $\mathrm{Vect}(e_1 ; \ldots ; e_k)$ et $\mathrm{Vect}(e_{k+1} ; \ldots ; e_n)$ sont en somme directe.

### 2. Espace vectoriel de dimension finie 2. 1. Définition

Définition : Espace vectoriel de dimension finie

- Un espace vectoriel est de dimension finie s'il est engendré par un nombre fini de vecteurs. ie s'il admet une famille génératrice finie.

- Les espaces de dimension finie sont les espaces de la forme $\operatorname{Vect}(u_1, u_2, ..., u_n)$ avec $n \in \mathbb{N}^*$.

## L9 p. 13, lignes 463-511
Résumé : Méthodes

Pour démontrer qu'une famille de vecteurs $\mathfrak{F}$ est une base de l'espace vectoriel $E$.

(i) Montrer que $\mathfrak{F}$ est une famille libre et génératrice.

(ii) Si on connaît $n = \dim E$ et si $\mathfrak{F}$ contient $n$ vecteurs, montrer que $\mathfrak{F}$ est une famille libre (ou génératrice).

### 3. 3. Rang d'une famille

Définition : Rang d'une famille de vecteurs

Soit $\mathfrak{F} = (u_1, u_2, \ldots, u_n)$ une famille de $n$ vecteurs d'un espace vectoriel $E$. On appelle rang de la famille $\mathfrak{F}$, la dimension de l'espace qu'elle engendre, ie Vect($\mathfrak{F}$). On note $\mathrm{rg}(u_1, u_2, \ldots, u_n) = \dim(\mathrm{Vect}(u_1, u_2, \ldots, u_n))$.

Théorème

Soit $u_1, u_2, \ldots, u_n \in E$. Alors

(i) $(u_1, u_2, \ldots, u_n)$ est libre dans $E \underline{\mathbf{s}\mathbf{s}\mathbf{i}} \operatorname{rg}(u_1, u_2, \ldots, u_n) = n$.

(ii) $(u_1, u_2, \ldots, u_n)$ est génératrice dans $E \underline{\mathbf{s}\mathbf{s}\mathbf{i}} \operatorname{rg}(u_1, u_2, \ldots, u_n) = \dim E$.

Remarques

- Comme, par définition, $(u_1, u_2, \ldots, u_n)$ est une famille génératrice de $\operatorname{Vect}(u_1, u_2, \ldots, u_n)$ et que d'une famille génératrice, on peut toujours extraire une base, on a $\operatorname{rg}(u_1, u_2, \ldots, u_n) \leq n$.

- Puisque $\operatorname{Vect}(u_1, u_2, \ldots, u_n) \subset E$, on a aussi $\operatorname{rg}(u_1, u_2, \ldots, u_n) \leq \dim E$.

- Ainsi, si $u_1, u_2, \ldots, u_n$ sont des vecteurs de $E$, alors $\operatorname{rg}(u_1, u_2, \ldots, u_n) \leq \min(n; \dim E)$.

### 3.4. Calcul du rang

Théorème

```txt
On ne change pas le rang d'une famille de vecteurs :
(i) en changeant l'ordre des vecteurs.
(ii) en multipliant un vecteur par un scalaire non nul.
(iii) en ajoutant à un vecteur de la famille une combinaison linéaire des autres vecteurs.
(iv) en enlevant de la famille le vecteur nul ou un vecteur qui est combinaison linéaire des autres.
```

<!-- p. 14 -->
### 3.5. Rang d'une matrice

Définition : Rang d'une matrice

Soit  $A \in \mathcal{M}_{n,p}(K)$  une matrice à n lignes et p colonnes.

## L9 p. 14, lignes 525-594
Une matrice de $\mathcal{M}_{n,p}(\boldsymbol{K})$ échelonnée présente donc un « triangle » de zéros au-dessous de la diagonale principale. On notera que $n \geq p$. Le cas n = p correspond à une matrice triangulaire supérieure.

Théorème

Soit A une matrice échelonnée de  $\mathcal{M}_{n,p}(\mathbf{K})$. On suppose que  $a_{i,i} \neq 0$  pour tout  $i \in [1; n]$. Alors  $\operatorname{rg}(A) = p$.

Autrement dit, le rang d'une matrice échelonnée de p colonnes, dont aucun pivot n'est nul, a pour rang p.

### 4. Sous-espace vectoriel de dimension finie

### 4. 2. Dimension d'un sous-espace vectoriel

Théorème

Soit E un K-espace vectoriel de dimension finie.

Tout sous-espace vectoriel F de E est alors de dimension finie et dim  $F \leq \dim E$.

Remarque : L'espace usuel que l'on peut identifier à  $R^{3}$, est de dimension 3.

Un sous-espace vectoriel de  $R^{3}$  sera donc de dimension 0, 1, 2 ou 3.

Ainsi  $R^{3}$  a pour seuls sous-espaces vectoriels  $\{0_{E}\}$, les droites vectorielles, les plans vectoriels et  $R^{3}$.

Théorème

Si E et F sont deux K-espaces vectoriels de dimension finie.

Alors  $E = F \Leftrightarrow F \subset E$  et dim F = dim E.

Autrement dit, Soit E un K-espace vectoriel et F un sous-espace vectoriel de E, alors  $E = F \Leftrightarrow \dim E = \dim F$.

### 4. 3. Dimension d'une somme de sous-espaces vectoriels

Theoreme : Formale de Grassmann

Soit E un K-espace vectoriel de dimension finie et F et G deux sous-espaces vectoriels de E. Alors  $F + G$  est de dimension finie et dim  $(F + G) = \dim F + \dim G - \dim (F \cap G)$.

Soit $E$ un $\pmb{K}$-espace vectoriel de dimension finie et $F$ et $G$ deux sous-espaces vectoriels de $E$ en somme directe. Alors $\dim(F \oplus G) = \dim F + \dim G$.

### 4. 4. Supplémentaires

Theoreme

Soit E un espace vectoriel de dimension finie.

Tout sous-espace vectoriel F de E admet un supplémentaire G.

On a  $F \oplus G = E$  et dim  $F + \dim G = \dim E$.

<!-- p. 15 -->
Propriété

Soit $\mathfrak{B}'$ une base de $F$ et $\mathfrak{B}''$ une base de $G$. $F \oplus G = E \Leftrightarrow \left\{ \begin{array}{l} \mathfrak{B}' \cup \mathfrak{B}'' \text{ base de } E. \\ \mathfrak{B}' \cap \mathfrak{B}'' = \emptyset. \end{array} \right.$

Corollaire (Généralisation)

$\mathrm{Si}E = F_{1}\oplus F_{2}\oplus \dots \oplus F_{n},$ alors $\dim E = \dim F_1 + \dim F_2 + \dots +\dim F_n.$

Conséquence

$$
\begin{array}{c} E = F \oplus G \Leftrightarrow \left\{ \begin{array}{l} E = F + G. \\ \dim E = \dim F + \dim G. \\ \Leftrightarrow \left\{ \begin{array}{l} F \cap G = \{0_{E} \}. \\ \dim E = \dim F + \dim G. \end{array} \right. \end{array} \right. \end{array}
$$

$\operatorname{car} \dim(F \cap G) = 0 \Leftrightarrow F \cap G = \{0_E\}$.

Méthode : Construction d'un supplémentaire

Connaissant une base $(e_{1} ; \ldots ; e_{n})$ d'un espace vectoriel E, on se donne une famille libre de vecteurs $(u_{1} ; \ldots u_{p})$. On écrit la matrice des composantes des p vecteurs et on l'échelonne. Puis on complète par des vecteurs de la base de départ afin d'avoir une matrice échelonnée d'ordre n.

## L10 p. 60, lignes 861-1036
3. Une famille de p < n vecteurs dans un espace vectoriel de dimension n est libre.

4. Une famille génératrice de $p \leqslant n$ vecteurs dans un espace vectoriel de dimension n est libre.

5. Une famille de $p \neq n$ vecteurs dans un espace vectoriel de dimension n n'est pas une base.

6. Toute famille libre à $p$ éléments d'un espace vectoriel de dimension $n$ se complète par une famille ayant exactement $n - p$ éléments en une base de $E$.

### 5. Dimension des sous-espaces vectoriels

Tout sous-espace vectoriel $F$ d'un $\mathbb{K}$ -espace vectoriel $E$ étant lui même un $\mathbb{K}$ -espace vectoriel, la question est de savoir s'il est de dimension finie ou s'il ne l'est pas.

Prenons l'exemple de l'espace vectoriel $E = \mathcal{F}(\mathbb{R},\mathbb{R})$ des fonctions de $\mathbb{R}$ dans $\mathbb{R}$ :

- il contient le sous-espace vectoriel $F_1 = \mathbb{R}_n[X]$ des (fonctions) polynômes de degré $\leqslant n$, qui est de dimension finie;

- et aussi le sous-espace vectoriel $F_2 = \mathbb{R}[X]$ de l'ensemble des (fonctions) polynômes, qui lui est de dimension infinie.

### 5.1. Dimension d'un sous-espace vectoriel

Nous allons voir par contre que lorsque E est de dimension finie alors F aussi.

Théorème 8.

Soit E un K-espace vectoriel de dimension finie.

1. Alors tout sous-espace vectoriel F de E est de dimension finie;

2. $\dim F \leqslant \dim E$ ;

3. $F = E \Longleftrightarrow \dim F = \dim E$.

Démonstration.

- Soit $E$ un espace vectoriel de dimension $n$ et soit $F$ un sous-espace vectoriel de $E$. Si $F = \{0\}$ il n'y a rien à montrer. On suppose donc $F \neq \{0\}$ et soit $v$ un élément non nul de $F$. La famille $\{v\}$ est une famille libre de $F$, donc $F$ contient des familles libres. Toute famille libre d'éléments de $F$ étant une famille libre d'éléments de $E$ (voir la définition des familles libres), alors comme $E$ est de dimension $n$, toutes les familles libres de $F$ ont au plus $n$ éléments.

<!-- p. 61 -->
- On considère l'ensemble $K$ des entiers $k$ tels qu'il existe une famille libre de $F$ ayant $k$ éléments :

$$
K = \left\{k \in \mathbb {N} \mid \exists \left\{\nu_{1}, \nu_{2}, \dots , \nu_{k} \right\} \subset F \text {et} \left\{\nu_{1}, \nu_{2}, \dots , \nu_{k} \right\} \text {est une famille libre de} F \right\}
$$

Cet ensemble K est non vide (car $1 \in K$ ); K est un sous-ensemble borné de N (puisque tout élément de K est compris entre 1 et n) donc K admet un maximum. Notons p ce maximum et soit $\{v_{1}, v_{2}, \ldots, v_{p}\}$ une famille libre de F ayant p éléments.

- Montrons que $\{v_1, v_2, \ldots, v_p\}$ est aussi génératrice de $F$. Par l'absurde, s'il existe $w$ un élément de $F$ qui n'est pas dans $\operatorname{Vect}(v_1, \ldots, v_p)$, alors la famille $\{v_1, \ldots, v_p, w\}$ ne peut pas être libre (sinon $p$ ne serait pas le maximum de $K$ ). La famille $\{v_1, \ldots, v_p, w\}$ est donc liée, mais alors la relation de dépendance linéaire implique que $w \in \operatorname{Vect}(v_1, \ldots, v_p)$, ce qui est une contradiction.

Conclusion : $(v_{1},\ldots,v_{p})$ est une famille libre et génératrice, donc est une base de F.

- On a ainsi démontré simultanément que :

— F est de dimension finie (puisque $(\nu_{1}, \nu_{2}, \ldots, \nu_{p})$ est une base de F).

— Ainsi dim $F = p$, donc $\dim F \leqslant \dim E$ (puisque toute famille libre de $F$ a au plus $n$ éléments).

— De plus, lorsque $p = n$, le $p$ -uplet $(v_1, v_2, \ldots, v_p)$, qui est une base de $F$, est aussi une base de $E$ (car $\{v_1, v_2, \ldots, v_p\}$ est alors une famille libre de $E$ ayant exactement $n$ éléments, donc est une base de $E$ ). Tout élément de $E$ s'écrit comme une combinaison linéaire de $v_1, v_2, \ldots, v_p$, d'où $E = F$.

### 5.2. Exemples

### Exemple 19.

Si $E$ est un $\mathbb{K}$ -espace vectoriel de dimension 2, les sous-espaces vectoriels de $E$ sont :

- soit de dimension 0 : c'est alors le sous-espace {0} ;

- soit de dimension 1 : ce sont les droites vectorielles, c'est-à-dire les sous-espaces $\mathbb{K}u = \operatorname{Vect}\{u\}$ engendrés par les vecteurs non nuls $u$ de $E$ ;

- soit de dimension 2 : c'est alors l'espace $E$ tout entier.

Vocabulaire. Plus généralement, dans un K-espace vectoriel E de dimension $n (n \geqslant 2)$, tout sous-espace vectoriel de E de dimension 1 est appelé droite vectorielle de E et tout sous-espace vectoriel de E de dimension 2 est appelé plan vectoriel de E. Tout sous-espace vectoriel de E de dimension n - 1 est appelé hyperplan de E. Pour n = 3, un hyperplan est un plan vectoriel; pour n = 2, un hyperplan est une droite vectorielle.

Le théorème 8 précédent permet de déduire le corollaire suivant :

### Corollaire 2.

Soit $E$ un $\mathbb{K}$ -espace vectoriel. Soient $F$ et $G$ deux sous-espaces vectoriels de $E$. On suppose que $F$ est de dimension finie et que $G \subset F$. Alors :

$$
F = G \iff \dim F = \dim G
$$

Autrement dit, sachant qu'un sous-espace est inclus dans un autre, alors pour montrer qu'ils sont égaux il suffit de montrer l'égalité des dimensions.

### Exemple 20.

Deux droites vectorielles F et G sont soit égales, soit d'intersection réduite au vecteur nul.

### Exemple 21.

Soient les sous-espaces vectoriels de $\mathbb{R}^3$ suivants :

$$
F = \left\{\binom{x}{\frac {y}{z}} \in \mathbb {R}^{3} \mid 2 x - 3 y + z = 0 \right\} \quad \text {et} \quad G = \operatorname{Vect} (u, v) \quad \text {où} u = \left( \begin{array}{c} 1 \\ 1 \\ 1 \end{array} \right) \text {et} v = \left( \begin{array}{c} 2 \\ 1 \\ -1 \end{array} \right).
$$

Est-ce que $F = G$ ?

<!-- p. 62 -->
1. On remarque que les vecteurs u et v ne sont pas colinéaires, donc G est de dimension 2, et de plus ils appartiennent à F, donc G est contenu dans F.

2. Pour trouver la dimension de $F$, on pourrait déterminer une base de $F$ et on montrerait alors que la dimension de $F$ est 2. Mais il est plus judicieux ici de remarquer que $F$ est contenu strictement dans $\mathbb{R}^{3}$ (par exemple le vecteur $\begin{pmatrix}1\\0\\0\end{pmatrix}$ de $\mathbb{R}^{3}$ n'est pas dans $F$ ), donc $\dim F < \dim \mathbb{R}^{3} = 3$ ; mais puisque $F$ contient $G$ alors $\dim F \geqslant \dim G = 2$, donc la dimension de $F$ ne peut être que 2.

3. On a donc démontré que $G \subset F$ et que $\dim G = \dim F$, ce qui entraîne $G = F$.

### 5.3. Théorème des quatre dimensions

Théorème 9 (Théorème des quatre dimensions).

Soient E un espace vectoriel de dimension finie et F, G des sous-espaces vectoriels de E. Alors :

$$
\dim (F + G) = \dim F + \dim G - \dim (F \cap G)
$$

### Corollaire 3.

Si $E = F\oplus G$, alors $\dim E = \dim F + \dim G$

### Exemple 22.

Dans un espace vectoriel E de dimension 6, on considère deux sous-espaces F et G avec dim F = 3 et dim G = 4. Que peut-on dire de $F \cap G$ ? de $F + G$ ? Peut-on avoir $F \oplus G = E$ ?

- $F \cap G$ est un sous-espace vectoriel inclus dans $F$, donc $\dim(F \cap G) \leqslant \dim F = 3$. Donc les dimensions possibles pour $F \cap G$ sont pour l'instant $0, 1, 2, 3$.

- $F + G$ est un sous-espace vectoriel contenant $G$ et inclus dans $E$, donc $4 = \dim G \leqslant \dim (F + G) \leqslant \dim E = 6$. Donc les dimensions possibles pour $F + G$ sont 4, 5, 6.

- Le théorème 9 des quatre dimensions nous donne la relation: $\dim(F \cap G) = \dim F + \dim G - \dim(F + G) = 3 + 4 - \dim(F + G) = 7 - \dim(F + G)$. Comme $F + G$ est de dimension 4, 5 ou 6, alors la dimension de $F \cap G$ est 3, 2 ou 1.

- Conclusion : les dimensions possibles pour $F + G$ sont 4, 5 ou 6 ; les dimensions correspondantes pour $F \cap G$ sont alors 3, 2 ou 1. Dans tous les cas, $F \cap G \neq \{0\}$ et en particulier $F$ et $G$ ne sont jamais en somme directe dans $E$.

La méthode de la preuve du théorème 9 des quatre dimensions implique aussi :

### Corollaire 4.

Tout sous-espace vectoriel F d'un espace vectoriel E de dimension finie admet un supplémentaire.

Preuve du théorème 9.

- Notez l'analogie de la formule avec la formule pour les ensembles finis :

$$
\operatorname{Card} (A \cup B) = \operatorname{Card} A + \operatorname{Card} B - \operatorname{Card} (A \cap B).
$$

- Nous allons partir d'une base $\mathcal{B}_{F\cap G} = \{u_1,\ldots ,u_p\}$ de $F\cap G$. On commence par compléter $\mathcal{B}_{F\cap G}$ en une base $\mathcal{B}_F = \{u_1,\dots,u_p,v_{p + 1},\dots,v_q\}$ de $F$. On complète ensuite $\mathcal{B}_{F\cap G}$ en une base $\mathcal{B}_G = \{u_1,\dots,u_p,w_{p + 1},\dots,w_r\}$ de $G$.

- Nous allons maintenant montrer que la famille

$$
\{u_{1}, \ldots , u_{p}, v_{p + 1}, \ldots , v_{q}, w_{p + 1}, \ldots , w_{r} \}
$$

est une base de $F + G$. Il est tout d'abord clair que c'est une famille génératrice de $F + G$ (car $B_{F}$ est une famille génératrice de F et $B_{G}$ est une famille génératrice de G).

<!-- p. 63 -->
- Montrons que cette famille est libre. Soit une combinaison linéaire nulle :

$$
\sum_{i = 1}^{p} \alpha_{i} u_{i} + \sum_{j = p + 1}^{q} \beta_{j} v_{j} + \sum_{k = p + 1}^{r} \gamma_{k} w_{k} = 0\tag{1}
$$

$(1)$

On pose $u = \sum_{i=1}^{p} \alpha_i u_i$, $v = \sum_{j=p+1}^q \beta_j v_j$, $w = \sum_{k=p+1}^r \gamma_k w_k$. Alors d'une part $u + v \in F$ (car $\mathcal{B}_F$ est une base de $F$ ) mais comme l'équation (1) équivaut à $u + v + w = 0$, alors $u + v = -w \in G$ (car $w \in G$ ). Maintenant $u + v \in F \cap G$ et aussi bien sûr $u \in F \cap G$, donc $v = \sum_{j=p+1}^q \beta_j v_j \in F \cap G$. Cela implique $\beta_j = 0$ pour tout $j$ (car les $\{v_j\}$ complètent la base de $F \cap G$ ).

La combinaison linéaire nulle (1) devient $\sum_{i=1}^{p} \alpha_i u_i + \sum_{k=p+1}^{r} \gamma_k w_k = 0$. Or $\mathcal{B}_G$ est une base de $G$, donc $\alpha_i = 0$ et $\gamma_k = 0$ pour tout $i, k$. Ainsi $\mathcal{B}_{F+G} = \{u_1, \ldots, u_p, v_{p+1}, \ldots, v_q, w_{p+1}, \ldots, w_r\}$ est une base de $F + G$.

- Il ne reste plus qu'à compter le nombre de vecteurs de chaque base : $\dim F \cap G = \operatorname{Card} \mathcal{B}_{F \cap G} = p$, $\dim F = \operatorname{Card} \mathcal{B}_F = q$, $\dim G = \operatorname{Card} \mathcal{B}_G = r$, $\dim(F + G) = \operatorname{Card} \mathcal{B}_{F + G} = q + r - p$. Ce qui prouve bien $\dim(F + G) = \dim F + \dim G - \dim(F \cap G)$.

### Mini-exercices.

1. Soient $F = \operatorname{Vect}\left(\left( \begin{array}{c}1\\ 2\\ 3 \end{array} \right),\left( \begin{array}{c}3\\ -1\\ 2 \end{array} \right)\right)$ et $G = \operatorname{Vect}\left(\left( \begin{array}{c}7\\ 7\\ 0 \end{array} \right),\left( \begin{array}{c}6\\ 5\\ 11 \end{array} \right)\right)$. Montrer que $F = G$.

2. Dans $\mathbb{R}^3$, on considère $F = \operatorname{Vect}\left(\left( \begin{array}{c}1\\ t \\ -1 \end{array} \right),\left( \begin{array}{c}t\\ 1 \\ 1 \end{array} \right)\right)$, $G = \operatorname{Vect}\left( \begin{array}{c}1\\ 1\\ 1 \end{array} \right)$. Calculer les dimensions de $F, G, F \cap G, F + G$ en fonction de $t \in \mathbb{R}$.

3. Dans un espace vectoriel de dimension 7, on considère des sous-espaces $F$ et $G$ vérifiant $\dim F = 3$ et $\dim G \leqslant 2$. Que peut-on dire pour $\dim(F \cap G)$ ? Et pour $\dim(F + G)$ ?
