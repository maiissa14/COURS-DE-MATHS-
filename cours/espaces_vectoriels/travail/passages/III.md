# Dossier de la partie III

## Plan

I. Structure d'espace vectoriel
II. Sous-espaces vectoriels
III. Familles finies de vecteurs
  A. Familles génératrices
    1. Définition
    2. Exemples
    3. Propriétés
  B. Familles libres
    1. Définition
    2. Exemples
    3. Familles d'un, deux ou trois vecteurs
    4. Propriétés
  C. Bases
    1. Base et coordonnées
    2. Exemples de bases
IV. Somme de deux sous-espaces vectoriels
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
| III | famille de polynômes échelonnée en degré | $(P_0,\dots,P_n)$ | |
| III | polynômes de Lagrange | $L_k$ | |
| III | points d'interpolation | $a_1,\dots,a_n$ | x_i (L11) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C partout (L10 prend un corps quelconque) |
| D2 | toutes | - | applications linéaires, dimension, rang, hyperplans : autres chapitres, ne pas les utiliser dans une preuve. « Espace de dimension n » (L10 p.1) : dire seulement R^n |
| D11 | III | R152, R156 | définition d'une base : libre et génératrice (L7, L8, L11) ; la définition de L9 par l'unicité de l'écriture devient le théorème R156 |
| D12 | III | R159 | L9 l668 : (1, X, …, X^n) est la base canonique de K_n[X] et non de K[X] ; celle de K[X] est au R224 |
| D13 | III | R138, R141 | L9 l622 et l637 : coefficients dans K et non seulement dans R |
| D14 | III | R145, R146 | R146 : garder la preuve directe, puis la justification par R145 |
| D15 | III, V | R114, R205 | la version pour les parties va au V.B ; au III, seulement les familles |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-4-p11-1.jpg | deux vecteurs u et v non colinéaires dans un plan, famille libre | R142 |
| ev-dim-finie-4-p11-2.jpg | deux vecteurs u et v sur une même droite, famille liée | R142 |
| ev-dim-finie-4-p11-3.jpg | u et v dans un plan, w hors du plan, famille (u, v, w) libre | R142 |
| ev-dim-finie-4-p11-4.jpg | u, v et w dans un même plan, famille (u, v, w) liée et (u, v) libre | R142 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L7:l19-1211 | K est R ou C |
| L7:l104-1211 | E est un K-espace vectoriel |
| L7:l638-960 | toutes les familles de vecteurs sont finies |
| L8:l1-311 | K est R ou C |
| L9:l78-688 | K est R ou C |
| L11:l24-1513 | K est R ou C |
| L11:l77-1513 | E est un K-espace vectoriel |
| L11:l670-717 | n est un entier supérieur ou égal à 1, familles et parties finies |
| L11:l809-984 | toutes les familles de vecteurs sont finies |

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
R165 F+G est le plus petit sous-espace vectoriel contenant F et G
R166 Commutativité, F+{0}, F+E, F+F
R167 Somme de deux sous-espaces engendrés
R173 Caractérisations de la somme directe
R178 Caractérisations des sous-espaces supplémentaires
R193 Composée et réciproque de translations
R195 a+F est un sous-espace vectoriel si et seulement si a appart
R196 Égalité de a+F et a'+F'
R199 Tout point du sous-espace affine peut servir de point de dép
R203 Intersection de deux sous-espaces affines
R208 Partie d'une partie libre, partie contenant une partie liée
R215 Famille génératrice quelconque
R222 Unicité de la décomposition sur une famille libre quelconque
R223 Décomposition dans une base quelconque

## Erreurs des sources déjà repérées

ERREUR | R143 | - | L7 p.17, L11 p.19 | pour une famille de plus de trois vecteurs | pour une famille de trois vecteurs ou plus | l'exemple qui suit a trois vecteurs

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R105 | Famille génératrice | définition | L7:l640-648,L8:l98-106,L9:l471-479,L11:l660-668 | III.A.1 | mixte |
| R106 | Traduction avec l'existence de coefficients | propriété | L7:l650-656,L8:l98-106,L8:l116,L11:l670-684 | III.A.1 | mixte |
| R107 | L'ordre des vecteurs est sans effet | remarque | L7:l658,L11:l686 | III.A.1 | mixte |
| R108 | Les vecteurs de la famille doivent appartenir à l'espace | mise en garde | L7:l680,L11:l713 | III.A.1 | mixte |
| R109 | ((1,0),(0,1)) n'engendre pas la droite x=y | exemple | L7:l682,L11:l715 | III.A.1 | mixte |
| R110 | Famille génératrice (e_1,…,e_n) de K^n | exemple | L7:l663-669,L11:l688-696 | III.A.2 | mixte |
| R111 | (1,i) engendre le R-espace vectoriel C | exemple | L7:l671,L11:l698 | III.A.2 | mixte |
| R112 | (1,X,…,X^n) engendre K_n[X] | exemple | L7:l672-676,L11:l700-704 | III.A.2 | mixte |
| R113 | Les matrices élémentaires engendrent l'espace des matrices | exemple | L7:l678,L11:l706-708 | III.A.2 | mixte |
| R114 | Sur-famille d'une famille génératrice | proposition + preuve | L7:l686-691,L8:l130,L11:l751-757,L11:l760-764 | III.A.3 | mixte |
| R115 | (1,i,1+i) engendre C | exemple | L7:l697,L11:l772 | III.A.3 | mixte |
| R116 | Sur-famille génératrice de K_2[X] | exemple | L7:l699,L11:l770 | III.A.3 | mixte |
| R117 | Comparaison à une famille génératrice connue | proposition + preuve | L7:l704-706,L7:l708-710,L7:l1158-1162,L11:l776-782,L11:l1412-1416 | III.A.3 | mixte |
| R118 | Famille génératrice de R^3 par sommes deux à deux | exemple | L7:l712-724,L11:l784-796 | III.A.3 | mixte |
| R119 | (1,j) engendre le R-espace vectoriel C | exemple | L7:l726,L11:l798-802 | III.A.3 | mixte |
| R120 | Opérations qui conservent une famille génératrice | théorème | L9:l115-123,L9:l484-494,L9:l496 | III.A.3 | à compléter : preuve par la comparaison à une famille génératrice |
| R121 | Famille libre, famille liée | définition | L7:l732-750,L8:l108-114,L8:l116,L9:l558-564,L9:l596-602,L11:l806-821 | III.B.1 | mixte |
| R122 | Vecteurs indépendants ou dépendants, relation de dépendance linéaire | définition | L7:l752,L9:l608-614,L11:l823 | III.B.1 | mixte |
| R123 | Famille liée : scalaires non tous nuls | propriété | L7:l755-757,L9:l596-602,L11:l806-821 | III.B.1 | mixte |
| R124 | La famille vide est libre | remarque | L7:l759,L11:l825-827 | III.B.1 | mixte |
| R125 | Permuter les vecteurs ne change pas la liberté | remarque | L7:l761,L11:l829 | III.B.1 | mixte |
| R126 | Montrer qu'une famille est libre | méthode | L9:l566-568,L11:l870 | III.B.1 | mixte |
| R127 | (e_1,…,e_n) est libre dans K^n | exemple | L7:l765,L7:l767-773,L11:l831,L11:l833-839 | III.B.2 | mixte |
| R128 | (1,i) est libre dans le R-espace vectoriel C | exemple | L7:l775,L11:l841 | III.B.2 | mixte |
| R129 | (1,i) est liée dans le C-espace vectoriel C | exemple | L7:l777,L11:l843 | III.B.2 | mixte |
| R130 | (1,j) est libre dans le R-espace vectoriel C | exemple | L7:l779,L11:l845 | III.B.2 | mixte |
| R131 | Trois vecteurs liés de K^3 | exemple | L7:l781,L11:l847 | III.B.2 | mixte |
| R132 | (1,X,…,X^n) est libre dans K_n[X] | exemple | L7:l783,L11:l849 | III.B.2 | mixte |
| R133 | Les matrices élémentaires forment une famille libre | exemple | L7:l785-789,L11:l852-856 | III.B.2 | mixte |
| R134 | Famille d'un seul vecteur | propriété + preuve | L7:l795-801,L8:l122,L9:l616-620,L11:l872-878 | III.B.3 | mixte |
| R135 | Vecteurs colinéaires | définition | L7:l804-812,L11:l880-884 | III.B.3 | mixte |
| R136 | Colinéaires ne se traduit pas seulement par x=λy | mise en garde | L7:l814,L11:l886 | III.B.3 | mixte |
| R137 | Colinéarité quand y est non nul | remarque | L7:l816,L11:l888 | III.B.3 | mixte |
| R138 | Famille liée de deux vecteurs | proposition + preuve | L7:l818-822,L7:l1164-1174,L8:l124,L9:l622,L11:l890-894,L11:l1418-1430 | III.B.3 | mixte |
| R139 | Vecteurs de R^3 colinéaires ou non | exemple | L7:l824-830,L11:l896-902 | III.B.3 | mixte |
| R140 | Famille liée si et seulement si un vecteur est combinaison des autres | théorème | L9:l604-606 | III.B.3 | à compléter : preuve dans les deux sens |
| R141 | Famille liée de trois vecteurs | propriété | L9:l637 | III.B.3 | à compléter : cas particulier de R140 |
| R142 | Vecteurs du plan non colinéaires, vecteurs de l'espace non coplanaires | remarque | L9:l625,L9:l627-635,L9:l639,L9:l641-648 | III.B.3 | garder L9 |
| R143 | Deux à deux non colinéaires ne suffit pas pour être libre | mise en garde | L7:l834,L11:l907 | III.B.3 | mixte |
| R144 | (1,0), (0,1), (1,1) dans R^2 | exemple | L7:l836,L11:l909 | III.B.3 | mixte |
| R145 | Sous-famille d'une famille libre, sur-famille d'une famille liée | proposition + preuve | L7:l838-848,L7:l850-854,L7:l1176-1188,L8:l126-128,L9:l171,L9:l570-578,L11:l913-929,L11:l1432-1444 | III.B.4 | mixte |
| R146 | Une famille contenant le vecteur nul est liée | propriété + preuve | L7:l793,L7:l856-858,L8:l118-120,L9:l650-655,L11:l862,L11:l931-933 | III.B.4 | mixte |
| R147 | Une famille contenant deux vecteurs colinéaires est liée | remarque | L7:l860,L11:l935 | III.B.4 | mixte |
| R148 | Ajout d'un vecteur à une famille libre | proposition + preuve | L7:l865-869,L7:l871,L7:l1191-1211,L8:l132,L11:l937-951,L11:l1447-1471 | III.B.4 | mixte |
| R149 | Famille de polynômes de degrés deux à deux distincts | corollaire + preuve | L7:l873-877,L7:l879-887,L9:l173,L9:l590-594,L11:l953-957,L11:l959-969 | III.B.4 | mixte |
| R150 | Unicité de la décomposition sur une famille libre | théorème + preuve | L7:l889-895,L7:l897,L9:l580-582,L11:l974-982,L11:l984 | III.B.4 | mixte |
| R151 | Identifier les coefficients sur une famille libre | méthode | L9:l584-588 | III.B.4 | garder L9 |
| R152 | Base d'un espace vectoriel | définition | L7:l901-913,L8:l134-138,L11:l1049-1061 | III.C.1 | mixte |
| R153 | La famille vide est une base de {0} | remarque | L7:l915,L11:l1063 | III.C.1 | mixte |
| R154 | Décomposition d'un vecteur dans une base | théorème + preuve | L7:l918-922,L7:l924,L11:l1066-1070,L11:l1072 | III.C.1 | mixte |
| R155 | Coordonnées d'un vecteur dans une base | définition | L7:l926-936,L8:l146,L9:l657-665,L11:l1074-1084 | III.C.1 | mixte |
| R156 | Base si et seulement si tout vecteur s'écrit de façon unique | théorème | L8:l140-144,L9:l179,L9:l657-665,L9:l672-678,L9:l680-682 | III.C.1 | à compléter : preuve du sens réciproque (liberté par l'unicité de l'écriture de 0) |
| R157 | Une famille libre est une base du sous-espace qu'elle engendre | corollaire | L9:l181,L9:l684-688 | III.C.1 | à compléter : une phrase de justification |
| R158 | Base canonique de K^n | exemple | L7:l938-952,L9:l667-670,L11:l1086-1100 | III.C.2 | mixte |
| R159 | Base canonique de K_n[X] | exemple | L7:l954,L9:l667-670,L11:l1102 | III.C.2 | mixte |
| R160 | Base canonique de l'espace des matrices | exemple | L7:l956,L9:l667-670,L11:l1104 | III.C.2 | mixte |
| R161 | Base (1,i) du R-espace vectoriel C | exemple | L7:l958,L11:l1106 | III.C.2 | mixte |
| R162 | Base de K_n[X] formée de polynômes de degrés 0, 1, …, n | propriété | L9:l52 | III.C.2 | à compléter : énoncé exact et preuve par récurrence sur n, sans la dimension |
| R163 | Base des polynômes de Lagrange | exemple | L11:l1108-1127 | III.C.2 | garder L11 |

# Extraits des sources

## L7 p. 13, lignes 632-966
Soit $n \in \mathbb{N}$ et $(x_1, \ldots, x_n)$ une famille de vecteurs de $E$. Tout sous-espace vectoriel contenant les vecteurs $x_1, \ldots, x_n$ contient $\text{Vect}(x_1, \ldots, x_n)$.

Démonstration. Un sous-espace vectoriel étant stable par combinaison linéaire, tout sous-espace vectoriel $F$ contenant $x_{1},\ldots,x_{n}$ contient toute combinaison linéaire de $(x_{1},\ldots,x_{n})$ et ainsi $\operatorname{Vect}(x_{1},\ldots,x_{n})\subset F$.

Reformulation De manière informelle, on dit que $\operatorname{Vect}(x_{1},\ldots,x_{n})$ est, au sens de l'inclusion, le plus petit sous-espace vectoriel contenant $x_{1},\ldots,x_{n}$.

### III Familles finies de vecteurs

Conformément au programme, toutes les familles considérées sont finies.

### 1 Familles génératrices

### Définition 8

Soit $(x_{1},\ldots,x_{n})$ une famille finie de vecteurs de E. On dit que $(x_{1},\ldots,x_{n})$ est une famille génératrice de E si $E=\mathrm{Vect}(x_{1},\ldots,x_{n})$.

Terminologie Lorsqu'une famille est génératrice de $E$, on dit aussi qu'elle engendre l'espace vectoriel $E$.

### Remarques

- Soit $n \in \mathbb{N}^*$. D'après le paragraphe précédent, une famille $(x_1, \ldots, x_n)$ de vecteurs de $E$ est une famille génératrice de $E$ si, et seulement si :

$$
\forall x \in E \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n} \quad x = \sum_{i = 1}^{n} \lambda_{i} x_{i}.
$$

- Le caractère générateur d'une famille finie de vecteurs ne dépend pas de l'ordre dans lequel sont donnés les vecteurs de cette famille.

<!-- p. 14 -->

Ex. 30. Soit $n \in \mathbb{N}^{*}$. Dans l'espace vectoriel $\mathbb{K}^{n}$, la famille $(e_{i})_{1 \leqslant i \leqslant n}$ définie par :

$$
e_{1} = (1, 0, 0, \dots , 0), \quad e_{2} = (0, 1, 0, \dots , 0), \quad \dots \quad , \quad e_{n} = (0, 0, \dots , 0, 1)
$$

est une famille génératrice de $\mathbb{K}^{n}$ puisque, pour tout vecteur $x = (x_{1},\ldots ,x_{n})\in \mathbb{K}^{n}$, on a $x = \sum_{i = 1}^{n}x_{i}e_{i}$.

Ex. 31. La famille $(1, i)$ est une famille génératrice de $\mathbb{C}$ en tant que IR-espace vectoriel.
Ex. 32. Si $n \in \mathbb{N}$, alors $(1, X, \ldots, X^n)$ est une famille génératrice de $\mathbb{IK}_n[X]$ puisque, pour tout polynôme $P$ de degré au plus $n$, il existe $(a_0, a_1, \ldots, a_n) \in \mathbb{IK}^{n+1}$ tel que :

$$
P = \sum_{k = 0}^{n} a_{k} X^{k}.
$$

Ex. 33. La famille $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une famille génératrice de $\mathcal{M}_{n,p}(\mathbb{IK})$ puisque toute ma-trice $A = (a_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}\in \mathcal{M}_{n,p}(\mathbb{IK})$ s'écrit $A = \sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}a_{i,j}E_{i,j}$.

Attention Si $F$ est un sous-espace vectoriel de $E$, et si l'on souhaite prouver qu'une famille finie $\mathcal{G}$ est génératrice de $F$, on n'oubliera pas, en plus de montrer que tout vecteur de $F$ est combinaison linéaire de la famille $\mathcal{G}$, de vérifier que tout élément de $\mathcal{G}$ appartient à $F$.

Ex. 34. L'ensemble $F = \{(x, y) \in \mathbb{K}^2 : x = y\}$ est un $\mathbb{K}$ -espace vectoriel en tant que sous-espace vectoriel de $\mathbb{K}^2$. Si l'on pose $e_1 = (1, 0)$ et $e_2 = (0, 1)$, il est clair que tout vecteur de $F$ est combinaison linéaire de la famille $(e_1, e_2)$ car tout vecteur de $\mathbb{K}^2$ l'est. Néanmoins, $(e_1, e_2)$ n'est pas une famille génératrice de $F$ car $e_1 \notin F$ (et $e_2 \notin F$ ).

### Propriétés des familles génératrices

Proposition 15
Soit G et G' deux familles finies de vecteurs de E. Si G est génératrice de E et si G est une sous-famille de G', alors G' engendre aussi E.

Démonstration. Étant donné que Vect $\mathcal{G}'$ est un sous-espace vectoriel de $E$ qui contient les vecteurs de $\mathcal{G}'$ donc ceux de $\mathcal{G}$, on déduit de la proposition 14 de la page précédente que $\operatorname{Vect} \mathcal{G} \subset \operatorname{Vect} \mathcal{G}'$. Or, par hypothèse $\operatorname{Vect} \mathcal{G} = E$ et l'on a $\operatorname{Vect} \mathcal{G}' \subset E$ donc $\operatorname{Vect} \mathcal{G}' = E$.

Ex. 35. Dans le IR-espace vectoriel $\mathbb{C}$, la famille $(1, i, 1 + i)$ est génératrice de $\mathbb{C}$ puisque la sous-famille $(1, i)$ est déjà génératrice.

Ex. 36. Comme la famille $(1, X, X^{2})$ est une famille génératrice de l'espace vectoriel $\mathbb{K}_{2}[X]$, la sur-famille $(1, X, X^{2}, X^{2} - 3X + 1)$ est aussi une famille génératrice de $\mathbb{K}_{2}[X]$.

<!-- p. 15 -->
### Proposition 16

Soit $\mathcal{G}$ une famille génératrice de $E$ et $\mathcal{F}$ une famille finie de vecteurs de $E$. Alors, la famille $\mathcal{F}$ est génératrice de $E$ si, et seulement si, tout vecteur de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$.

-Démonstration page 768.

Principe de démonstration. Dans le sens non trivial, utiliser que tout sous-espace vectoriel contenant les vecteurs de $\mathcal{G}$ contient $\operatorname{Vect}(\mathcal{G})$.

Ex. 37. Dans $\mathbb{R}^3$, posons $e_1 = (1,0,0)$, $e_2 = (0,1,0)$, $e_3 = (0,0,1)$ puis:

$$
u_{1} = e_{2} + e_{3}, \qquad u_{2} = e_{1} + e_{3} \qquad \mathsf {e t} \qquad u_{3} = e_{1} + e_{2}.
$$

Montrons que la famille $\mathcal{F} = (u_{1}, u_{2}, u_{3})$ est génératrice de $\mathbb{R}^{3}$. La famille $\mathcal{G} = (e_{1}, e_{2}, e_{3})$ étant génératrice de $\mathbb{R}^{3}$, il suffit de montrer que chacun des vecteurs de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$. C'est bien le cas, puisque l'on a :

$$
e_{1} = \frac {1}{2} (u_{2} + u_{3} - u_{1}), \qquad e_{2} = \frac {1}{2} (u_{1} + u_{3} - u_{2}) \qquad \mathsf {e t} \qquad e_{3} = \frac {1}{2} (u_{1} + u_{2} - u_{3}).
$$

Ex. 38. Si $j = e^{2i\pi / 3}$, alors $\mathcal{F} = (1, j)$ engendre le IR-espace vectoriel $\mathbb{C}$, puisque les éléments de la famille génératrice $(1, i)$ sont combinaisons linéaires des vecteurs de $\mathcal{F}$ (c'est évident pour 1 et l'on a $i = \frac{2}{\sqrt{3}} \cdot j + \frac{1}{\sqrt{3}} \cdot 1$ ).

### 2 Familles libres

Par définition, si G est une famille finie de vecteurs de E, tout vecteur de $\operatorname{Vect}(\mathcal{G})$ s'écrit comme une combinaison linéaire des éléments de G. Dans cette partie nous allons étudier dans quelle mesure la famille des coefficients intervenant dans une telle décomposition est unique.

Définition 9

Soit $n \in \mathbb{N}$ et $(x_1, \ldots, x_n)$ une famille de vecteurs de $E$.

Exo 21.7

- On dit que la famille $(x_{1},\ldots ,x_{n})$ est libre si:

Exo 21.8

$$
\forall (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n} \quad \sum_{i = 1}^{n} \lambda_{i} x_{i} = 0 \Longrightarrow \bigl (\forall i \in [ [ 1, n ] ] \quad \lambda_{i} = 0 \bigr).
$$

Exo 21.9

- Dans le cas contraire, on dit que la famille $(x_{1},\ldots ,x_{n})$ est liée.

Terminologie Si la famille $(x_{1},\ldots,x_{n})$ est libre, on dit que les vecteurs $x_{1},\ldots,x_{n}$ sont linéairement indépendants. Si $(x_{1},\ldots,x_{n})$ est liée, on dit qu'ils sont linéairement dépendants.

<!-- p. 16 -->
### Remarques

- La famille $(x_{1},\ldots ,x_{n})$ est liée si, et seulement s'il existe une famille $(\lambda_1,\dots ,\lambda_n)$ de scalaires non tous nuls vérifiant $\sum_{i = 1}^{n}\lambda_{i}x_{i} = 0$.

- Dans le cas où $n = 0$, la condition de liberté est vérifiée : la famille vide est libre.

- Si $(x_{1},\ldots ,x_{n})$ est une famille libre (respectivement liée) de $E$, alors il en est de même pour tout $n$ -uplet obtenu en permutant les vecteurs.

Ex. 39. Dans $\mathbb{K}^3$, montrons que les vecteurs $e_1 = (1,0,0)$, $e_2 = (0,1,0)$ et $e_3 = (0,0,1)$ forment une famille libre. Soit $(\lambda_1,\lambda_2,\lambda_3)\in \mathbb{K}^3$ tel que $\lambda_1e_1 + \lambda_2e_2 + \lambda_3e_3 = 0$. On a alors $(\lambda_1,\lambda_2,\lambda_3) = (0,0,0)$ donc $\lambda_1 = \lambda_2 = \lambda_3 = 0$.

Ex. 40. Plus généralement, dans $\mathbb{K}^{n}$, où $n$ est un entier naturel non nul, les vecteurs :

$$
e_{1} = (1, 0, 0, \dots , 0), e_{2} = (0, 1, 0, \dots , 0), \dots , e_{n} = (0, 0, \dots , 0, 1)
$$

forment une famille libre.

Ex. 41. Dans le IR-espace vectoriel C, la famille $(1, i)$ est libre, puisque, pour tout $(a, b) \in \mathbb{R}^{2}$, on a $a + ib = 0 \Longrightarrow a = b = 0$.

Ex. 42. En revanche, dans le $\mathbb{C}$ -espace vectoriel $\mathbb{C}$, la famille $(1, i)$ est liée, puisque l'on a la relation $i \cdot 1 + (-1) \cdot i = 0$.

Ex. 43. Dans le IR-espace vectoriel C, la famille $(1,j)$ est libre. En effet, si $(a,b)\in\mathbb{R}^{2}$ vérifie $a+bj=0$, alors l'égalité des parties imaginaires donne $b\operatorname{Im}j=0$ et donc b=0; il est alors immédiat que a=0.

Ex. 44. Dans $\mathbb{K}^3$, les vecteurs $x_1 = (-1,1,0)$, $x_2 = (0,-1,1)$ et $x_3 = (1,0,-1)$ sont linéairement dépendants puisque l'on a $x_1 + x_2 + x_3 = 0$.

Ex. 45. Pour tout $n \in \mathbb{N}$, la famille $(1, X, \ldots, X^n)$ est une famille libre de $\mathbb{K}_n[X]$ puisque si $\lambda_0, \ldots, \lambda_n$ sont des scalaires vérifiant $\sum_{p=0}^{n} \lambda_p X^p = 0$, alors ils sont tous nuls.

Ex. 46. La famille $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une famille libre de $\mathcal{M}_{n,p}(\mathbb{IK})$, puisque, étant donné une famille de scalaires $(\lambda_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$, l'égalité $\sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}\lambda_{i,j}E_{i,j}=0$ implique immédiatement:

$$
\forall (i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ] \quad \lambda_{i, j} = 0.
$$

Remarque Toute famille $(x_{1},\ldots,x_{n})$ contenant le vecteur nul est liée : en effet, si $x_{j}=0$, alors, en posant $\lambda_{j}=1$ et $\lambda_{i}=0$ pour $i\neq j$, on a $\sum_{i=1}^{n}\lambda_{i}x_{i}=0$.

### Cas particulier des familles à un vecteur

Une famille $(x)$ à un vecteur est libre si, et seulement si, $x \neq 0$. En effet :

- si $x = 0$, alors $1 \cdot x = 0$ et, comme $1 \neq 0$, la famille $(x)$ est liée;

- si $x \neq 0$, alors, pour $\lambda \in \mathbb{K}$, on a $\lambda x = 0 \Longrightarrow \lambda = 0$ (cf. page 749), et (x) est donc une famille libre.

<!-- p. 17 -->
### Cas particulier des familles à deux vecteurs

Définition 10

Deux vecteurs $x \in E$ et $y \in E$ sont dits proportionnels, ou colinéaires, si :

$$
\exists \lambda \in \mathbb {K} \quad x = \lambda y \quad \text { ou } \quad y = \lambda x.
$$

Attention Pour traduire que deux vecteurs $x$ et $y$ sont colinéaires, on ne peut pas, a priori, simplement écrire $x = \lambda y$, avec $\lambda \in \mathbb{K}$. En effet, si $y$ est nul et que $x$ ne l'est pas, alors $x$ et $y$ sont colinéaires puisque $y = 0 \cdot x$, mais il est clair que l'on ne peut pas trouver de scalaire $\lambda$ tel que $x = \lambda y$.

Remarque En revanche, si $y$ est non nul, la colinéarité de $x$ et $y$ peut effectivement se traduire par l'existence de $\lambda\in\mathbb{K}$ tel que $x=\lambda y$. En effet, si l'on a $y=\mu x$ avec $\mu\in\mathbb{K}$, alors la non-nullité de $y$ implique que $\mu$ est non nul, ce qui permet d'écrire $x=\frac{1}{\mu}y$.

Proposition 17

Une famille de deux vecteurs $(x,y)$ est liée si, et seulement si, les vecteurs x et y sont colinéaires.

Démonstration page 768

Ex. 47. Dans $\mathbb{R}^3$, on considère $u = (1, -1, 3)$, $v = (2, -2, 6)$ et $w = (1, 1, 1)$.

- Il est évident que l'on a $v = 2u$. La famille $(u, v)$ est donc liée.

- En revanche, les vecteurs $u$ et $w$ ne sont pas colinéaires donc la famille $(u, w)$ est libre.

Attention Pour une famille de plus de trois vecteurs, le fait que les vecteurs soient deux à deux non colinéaires n'implique pas que la famille soit libre.

Ex. 48. Les vecteurs $u = (1,0)$, $v = (0,1)$ et $w = (1,1)$ de $\mathbb{R}^2$ sont deux à deux non colinéaires mais la famille $(u,v,w)$ est liée puisque $u + v - w = 0$.

### Propriétés des familles libres

Proposition 18

Exo 21.10

- Toute sous-famille d'une famille libre est libre.

- Toute sur-famille finie d'une famille liée est liée.

Démonstration page 768

### Principe de démonstration.

- Montrer que si $(x_{1},\ldots ,x_{n})$ est libre et $p\leqslant n$, alors $(x_{1},\ldots ,x_{p})$ est libre.

- Le second point découle du premier.

### Remarques

- On retrouve qu'une famille est liée dès qu'elle contient le vecteur nul, puisque la famille réduite au vecteur nul est liée.

- Une famille contenant deux vecteurs colinéaires (en particulier, deux vecteurs égaux) est liée puisque deux vecteurs colinéaires forment une famille liée.

<!-- p. 18 -->
### Chapitre 21. Espaces vectoriels

Proposition 19

Soit $n \in \mathbb{N}$, $(x_1, \ldots, x_n)$ une famille libre d'éléments de $E$ et $x$ un vecteur de $E$. Alors la famille $(x_1, \ldots, x_n, x)$ est liée si, et seulement si, $x \in \text{Vect}(x_1, \ldots, x_n)$, c'est-à-dire si, et seulement si, $x$ est combinaison linéaire de $x_1, \ldots, x_n$.

Démonstration page 769

Principe de démonstration. Si $\alpha x + \sum_{i=1}^{n} \lambda_i x_i = 0$ avec $\alpha$ non nul, alors $x = -\frac{1}{\alpha} \sum_{i=1}^{n} \lambda_i x_i$.

Corollaire 20

Une famille finie de polynômes non nuls (à coefficients dans $\mathbb{K}$) de degrés deux à deux distincts est libre.

Terminologie Une telle famille est dite échelonnée en degré.

Démonstration. Quitte à modifier l'ordre des vecteurs, on peut supposer qu'une telle famille s'écrit $(P_0, P_1, \ldots, P_n)$ avec:

$0 \leqslant \deg P_0 < \deg P_1 < \cdots < \deg P_n$.

On montre alors par récurrence que, pour tout $k \in [0, n]$, la famille $(P_0, \ldots, P_k)$ est libre.

- Comme $P_0 \neq 0$, la famille $(P_0)$ est libre.

- Soit $k \in [1, n]$ tel que $(P_0, \ldots, P_{k-1})$ soit libre. Une considération élémentaire de degré prouve que $P_k \notin \text{Vect}(P_0, \ldots, P_{k-1})$. On déduit alors de la proposition précédente que la famille $(P_0, P_1, \ldots, P_k)$ est libre, ce qui achève la récurrence.

Théorème 21 (Unicité de la décomposition)

Soit $n \in \mathbb{N}^*$ et $(x_1, \ldots, x_n)$ une famille libre d'éléments de $E$.

Pour tout $(\lambda_i)_{i \in [1, n]} \in \mathbb{K}^n$ et tout $(\mu_i)_{i \in [1, n]} \in \mathbb{K}^n$, on a :

$\left( \sum_{i=1}^{n} \lambda_i x_i = \sum_{i=1}^{n} \mu_i x_i \right) \Longrightarrow (\forall i \in [1, n] \quad \lambda_i = \mu_i)$.

Démonstration. Si $\left( \sum_{i=1}^{n} \lambda_i x_i = \sum_{i=1}^{n} \mu_i x_i \right)$ alors $\sum_{i=1}^{n} (\lambda_i - \mu_i) x_i = 0$, ce qui, par liberté de la famille $(x_1, \ldots, x_n)$, implique $\forall i \in [1, n] \quad \lambda_i = \mu_i$.

3 Bases

Définition

Soit $B = (e_1, \ldots, e_n)$ une famille finie de vecteurs de $E$. Nous avons vu que :

- tout vecteur du sous-espace vectoriel $\text{Vect}(B)$ s'écrit sous la forme d'une combinaison linéaire des $e_i$;

- si la famille $B$ est libre, alors cette décomposition est unique.

Nous allons relier ces deux propriétés grâce à la notion de base.

Définition 11

Une base de $E$ est une famille libre et génératrice de $E$.

Remarque La famille vide est une base de $\{0\}$, puisqu'elle est libre et que le sous-espace vectoriel qu'elle engendre est $\{0\}$.

<!-- p. 19 -->
### Décomposition dans une base

Théorème 22 (Décomposition d'un vecteur dans une base) Soit $n \in \mathbb{N}^*$ et $(e_1, \ldots, e_n)$ une base de $E$. Alors, pour tout $x \in E$, il existe un unique $n$-uplet $(\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n$ tel que $x = \sum_{i=1}^{n} \lambda_i e_i$.

Démonstration. L'existence de la décomposition provient de ce que la famille $(e_{1},\ldots,e_{n})$ engendre E. L'unicité est conséquence du fait que cette famille est libre.

### Définition 12

Avec les notations précédentes :

- la famille $(\lambda_i)_{1 \leqslant i \leqslant n}$ est appelée famille des coordonnées (ou composantes) de $x$ dans la base $(e_1, \ldots, e_n)$;

- pour tout $i \in [1, n]$, le scalaire $\lambda_i$ est appelé la $i$-ème coordonnée (ou composante) de $x$ dans la base $(e_1, \ldots, e_n)$.

Terminologie Lorsque, pour $x \in E$, on écrit l'égalité $x = \sum_{i=1}^{n} \lambda_i e_i$, on dit aussi que l'on décompose le vecteur x dans la base $(e_1, \ldots, e_n)$.

Ex. 49. La famille $\mathcal{B}=(e_{1},\ldots,e_{n})$ définie par :

$$
e_{1} = (1, 0, 0, \dots , 0), e_{2} = (0, 1, 0, \dots , 0), \dots , e_{n} = (0, 0, \dots , 0, 1)
$$

est une base de $\mathbb{K}^{n}$ appelée base canonique de $\mathbb{K}^{n}$. L'égalité :

$$
(x_{1}, \ldots , x_{n}) = \sum_{i = 1}^{n} x_{i} e_{i}
$$

montre que les coordonnées du vecteur $x = (x_{1}, \ldots, x_{n})$ dans cette base canonique B sont les coefficients du n-uplet $(x_{1}, \ldots, x_{n})$.

Ex. 50. La famille $(1, X, \ldots, X^{n})$ est une base de $\mathbb{IK}_{n}[X]$ appelée base canonique de $\mathbb{IK}_{n}[X]$. Ici aussi, les coordonnées dans cette base d'un polynôme de $\mathbb{IK}_{n}[X]$ sont les coefficients de ce polynôme.

Ex. 51. La famille des matrices élémentaires $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une base de $\mathcal{M}_{n,p}(\mathbb{IK})$, appelée base canonique de $\mathcal{M}_{n,p}(\mathbb{IK})$.

Ex. 52. La famille $(1, i)$ est une base du IR-espace vectoriel C, puisqu'elle est libre et qu'elle est génératrice de C comme on l'a vu précédemment. Les coordonnées d'un nombre complexe dans la base $(1, i)$ sont ses parties réelle et imaginaire.

<!-- p. 20 -->
### Démonstrations

Proposition 1 Soit $x \in E$ et $\lambda \in K$.

## L7 p. 22, lignes 1150-1211
et $(\mu_{1},\ldots,\mu_{n})\in\mathbb{K}^{n}$ tels que $x=\sum_{k=1}^{n}\lambda_{k}x_{k}$ et $y=\sum_{k=1}^{n}\mu_{k}x_{k}$ et ainsi :

$$
\lambda x + y = \lambda \sum_{k = 1}^{n} \lambda_{k} x_{k} + \sum_{k = 1}^{n} \mu_{k} x_{k} = \sum_{k = 1}^{n} (\lambda \lambda_{k} + \mu_{k}) x_{k}
$$

donc $\lambda x + y$ appartient à $\operatorname{Vect}(x_1, \ldots, x_n)$.

### Proposition 16

- Supposons la famille $\mathcal{F}$ génératrice de $E$. Tout vecteur de $E$ est alors combinaison linéaire de $\mathcal{F}$, et a fortiori tout vecteur de $\mathcal{G}$.

- Réciproquement, supposons que tout vecteur de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$. Ainsi tout vecteur de $\mathcal{G}$ appartient au sous-espace vectoriel $\operatorname{Vect}(\mathcal{F})$ donc $\operatorname{Vect}(\mathcal{G}) \subset \operatorname{Vect}(\mathcal{F})$ d'après la proposition 14 de la page 759. Comme on a $\operatorname{Vect}(\mathcal{G}) = E$, on en déduit $E \subset \operatorname{Vect}(\mathcal{F})$ et ainsi $E = \operatorname{Vect}(\mathcal{F})$.

Proposition 17 Supposons d'abord les vecteurs x et y colinéaires.

- Si y = 0 alors la famille $(x, y)$ est liée.

- Sinon, d'après la remarque précédente, il existe $\lambda \in \mathbb{K}$ tel que $x = \lambda y$ et l'on a $1x - \lambda y = 0$ donc la famille $(x, y)$ est liée.

Réciproquement, si la famille $(x,y)$ est liée, alors il existe deux scalaires $\alpha$ et $\beta$, non tous deux nuls, tels que $\alpha x + \beta y = 0$. Les vecteurs x et y sont colinéaires, car :

- si $\alpha \neq 0$, alors on a $x = (-\beta/\alpha)y$ ;

- sinon, on a $\beta \neq 0$ et alors $y = (-\alpha/\beta)x$.

### Proposition 18

L'énoncé est trivial dans le cas de la famille vide.

Soit $n \in \mathbb{N}^*$ et $(x_1, \ldots, x_n)$ une famille libre d'éléments de $E$. On se donne alors une sous-famille de $(x_1, \ldots, x_n)$. S'il s'agit de la famille vide alors elle est libre. Sinon, puisque la liberté d'un $n$ -uplet ne dépend pas de l'ordre de ses éléments, on peut supposer que la sous-famille qui nous intéresse est $(x_1, \ldots, x_p)$ avec $p \in [[1, n]]$.

Soit $(\lambda_{1},\ldots,\lambda_{p})\in\mathbb{K}^{p}$ une famille telle que $\sum_{i=1}^{p}\lambda_{i}x_{i}=0$.

Pour tout $i \in [[p + 1, n]]$, posons $\lambda_i = 0$. On obtient alors $\sum_{i=1}^{n} \lambda_i x_i = 0$.

Puisque $(x_{1},\ldots,x_{n})$ est libre, on en déduit que, pour tout $i\in[1,n]$, et en particulier pour tout $i\in[1,p]$, on a $\lambda_{i}=0$. Par suite, $(x_{1},\ldots,x_{p})$ est libre.

- Le second point est la contraposée du premier.

<!-- p. 23 -->
### Proposition 19

- Supposons que $x$ soit combinaison linéaire des vecteurs $x_1, \ldots, x_n$. Il existe alors des scalaires $\lambda_1, \ldots, \lambda_n$ tels que $x = \sum_{i=1}^{n} \lambda_i x_i$. On a alors $1x + \sum_{i=1}^{n} (-\lambda_i)x_i = 0$ ; par suite, la famille $(x_1, \ldots, x_n, x)$ est liée.

- Supposons la famille $(x_{1},\ldots ,x_{n},x)$ liée.

Alors il existe des scalaires $\alpha, \lambda_{1}, \ldots, \lambda_{n}$ non tous nuls tels que :

$$
\alpha x + \sum_{i = 1}^{n} \lambda_{i} x_{i} = 0.
$$

\* Si $\alpha = 0$, alors on a $\sum_{i=1}^{n} \lambda_i x_i = 0$ avec les $\lambda_i$ non tous nuls, ce qui est impossible puisque la famille $(x_1, \ldots, x_n)$ est libre.

\* Par suite, α est non nul et l'on peut alors écrire :

$$
x = -\sum_{i = 1}^{n} \frac {\lambda_{i}}{\alpha} x_{i},
$$

ce qui prouve $x \in \text{Vect}(x_{1}, \ldots, x_{n})$.

## L8 p. 2, lignes 90-154
Proposition 17.7.— Caractérisation des sous-espaces supplémentaires —. Soit F et G, deux sous-espaces vectoriels dans un espace vectoriel E.

$F\oplus G = E$ ssi pour tout $v\in E$ ,il existe $(x,y)\in E^{2}$ ,unique tel que $\begin{array}{ll}\bullet & v = x + y\\ \bullet & x\in F\\ \bullet & y\in G \end{array}$

<!-- p. 3 -->
### Familles finies de vecteurs de E

### Familles libres et génératrices de E

Définition : Soit E un espace vectoriel, $\mathcal{F} = (x_{1},\ldots ,x_{p})$ une famille de vecteurs de $E$. On dit que :

- $\mathcal{F}$ est une famille génératrice de $E$ si $\operatorname{Vect}(x_1, \ldots, x_p) = E$, c'est-à-dire si :

$$
\forall x \in E, \exists (\lambda_{1}, \dots , \lambda_{p}) \in \mathbb {K}^{p}, t e l q u e x = \lambda_{1} \cdot x_{1} + \lambda_{2} \cdot x_{2} + \dots + \lambda_{p} \cdot x_{p}
$$

- F est une famille libre si :

$$
\forall (\lambda_{1}, \dots , \lambda_{p}) \in \mathbb {K}^{p}, \quad \lambda_{1} \cdot x_{1} + \lambda_{2} \cdot x_{2} + \dots + \lambda_{p} \cdot x_{p} = 0_{E} \quad \Rightarrow \quad \lambda_{1} = \dots = \lambda_{p} = 0
$$

Lorsqu'une famille n'est pas libre, on dit qu'elle est liée.

Commentaires : une famille $(x_{i})_{1\leqslant i\leqslant p}$ est génératrice dans E si tout vecteur de E peut s'écrire comme combinaison linéaire des $x_{i}$. Une famille $(x_{i})_{1\leqslant i\leqslant p}$ est libre si la seule combinaison linéaire des $x_{i}$ qui donne $0_{E}$ est la combinaison linéaire obtenue en prenant tous les $\lambda_{i}$ nuls.

Proposition 17.8.— Propriétés des familles libres et génératrices —. Soit E un espace vectoriel, F une famille de vecteurs de E.

- Si  $0 \in F$, alors F est liée.

- Si  $\mathcal{F} = (u)$, alors F est libre si et seulement si  $u \neq 0$.

- Si  $\mathcal{F} = (u; v)$, alors F est libre si et seulement si u et v ne sont pas colinéaires.

- Si F est libre et  $L \subseteq F$  est une sous-famille de F, alors L est libre.

- Si F est liée, et  $F \subseteq L$  est une sur-famille de F, alors L est liée.

- Si F est génératrice et  $F \subseteq G$  est une sur-famille de F, alors G est génératrice.

Proposition 17.9.— Soit $\mathcal{F} = (x_i)_{i\in I}$ une famille libre de vecteurs de $E$, $y$ un vecteur de $E$. Si $\mathcal{F} \cup \{y\}$ est liée, alors $y$ est combinaison linéaire des $(x_i)_{i\in I}$.

### Bases de l'espace vectoriel E

Définition : Soit E un K-espace vectoriel.

- On dit que la famille $(x_{i})_{1\leqslant i\leqslant n}$ est une base de $E$ si elle est libre et génératrice de $E$.

Théorème 17.10.— Caractérisation des bases —. Soit E un espace vectoriel,  $\mathcal{B} = (x_{i})_{1 \leqslant i \leqslant n}$  une famille de vecteurs de E.

$\mathcal{B}$  est un base de E si et seulement si

tout vecteur x de E s'écrit, de manière unique, comme combinaison linéaire des  $(x_{i})_{1 \leqslant i \leqslant n}$

Vocabulaire : Soit $\mathcal{B} = (x_i)_{1 \leqslant i \leqslant n}$ une base de $E$. Les scalaires $(\lambda_i)_{1 \leqslant i \leqslant n}$ tels que $x = \sum_{1 \leqslant i \leqslant n} \lambda_i \cdot x_i$ s'appellent les coordonnées du vecteur $x$ dans la base $\mathcal{B}$.

<!-- p. 6 -->
### Méthodes

### Espaces vectoriels et sous-espaces vectoriels

### Espaces vectoriels de référence

## L9 p. 2, lignes 44-60
5.3. Sous-espaces vectoriels supplémentaires

<!-- p. 3 -->
### B. Espaces vectoriels de dimension finie

Programme

<table><tr><td>CONTENUS</td><td>CAPACITES &amp; COMMENTAIRES</td></tr><tr><td colspan="2">b) Familles finies de vecteurs</td></tr><tr><td>Famille génératrice.Famille libre, liée.Base, coordonnées.</td><td>Ajout d&#x27;un vecteur à une famille libre.Liberté d&#x27;une famille de polynômes à degrés distincts.Bases canoniques de  $K^n$ ,  $\mathcal{M}_{n,p}(K)$ ,  $K_n[X]$ . Bases de polynômes à degrés échelonnées dans  $K_n[X]$ .</td></tr><tr><td colspan="2">a) Existence de bases</td></tr><tr><td>Un espace vectoriel est dit de dimension finie s&#x27;il possède une famille génératrice finie.Si  $(x_i)_{1 \leq i \leq n}$  engendre  $E$  et si  $(x_i)_{i \in I}$  est libre pour une certaine partie  $I$  de  $\{1, \ldots, n\}$ , alors il existe une partie  $J$  de  $\{1, \ldots, n\}$  contenant  $I$  pour laquelle  $(x_j)_{j \in J}$  est une base de  $E$ .</td><td>Existence de bases en dimension finie.Théorèmes de la base extraite (de toute famille génératrice on peut extraire une base), de la base incomplète (toute famille libre peut être complétée en une base).</td></tr><tr><td colspan="2">a) Dimension finie</td></tr><tr><td>Dans un espace engendré par  $n$  vecteurs, toute famille de  $n + 1$  vecteurs est liée.Dimension d&#x27;un espace de dimension finie.Dans un espace de dimension  $n$ , caractérisation des bases comme familles libres ou génératrices de  $n$  vecteurs.Rang d&#x27;une famille finie de vecteurs.</td><td>Dimensions de  $K^n$ , de  $K_n[X]$ , de  $\mathcal{M}_{n,p}(K)$ .Dimension de l&#x27;espace des solutions d&#x27;une équation différentielle linéaire homogène d&#x27;ordre 1, de l&#x27;espace des solutions d&#x27;une équation différentielle linéaire homogène d&#x27;ordre 2 à coefficients constants, de l&#x27;espace des suites vérifiant une relation de récurrence linéaire homogène d&#x27;ordre 2 à coefficients constants.</td></tr><tr><td colspan="2">d) Sous-espaces et dimension finie</td></tr><tr><td>Dimension d&#x27;un sous-espace de dimension finie, cas d&#x27;égalité.Dimension d&#x27;une somme de deux sous-espaces : formule de Grassmann.Tout sous-espace d&#x27;un espace de dimension fini possède un supplémentaire. Caractérisation dimensionnelle des couples de sous-espaces supplémentaires.Base adaptée à un sous-espace, à une décomposition en somme directe de deux sous-espaces.</td><td></td></tr></table>

### Sommaire

### 1. Famille libre

1. 1. Définition
1. 2. Famille liée
1. 3. Base

## L9 p. 4, lignes 107-131
- [Th] : L'intersection de deux sous-espaces vectoriels est un sous-espace vectoriel.

- Th : L'ensemble des combinaisons linéaires de $n$ vecteurs de $E$ est un sous-espace vectoriel de $E$.

- Déf : Droite vectorielle, plan vectoriel.

- Déf : Famille génératrice d'un espace vectoriel.

– Th : Soit F une famille génératrice d'un espace vectoriel E. Les familles suivantes restent des familles génératrices de E :

- en échangeant deux vecteurs.

- En multipliant un vecteur par un scalaire non nul.

- En ajoutant à un vecteur une combinaison linéaire des autres.

- En retirant un vecteur qui soit combinaison linéaire des autres.

- Déf : Somme de deux sous-espaces vectoriels.

- [Th]: La somme de deux sous-espaces vectoriels est un sous-espace vectoriel.

- Déf : Somme directe.

- Th : Caractérisation de la somme directe par l'intersection nulle.

## L9 p. 4, lignes 163-189
que l'intersection est réduite au vecteur nul.

### B. Espaces vectoriels de dimension finie

### CONNAÎTRE

- Déf : Famille libre.

- Prop : Si on enlève un vecteur à une famille libre, elle reste libre.

- Prop : Toute famille de polynômes de degrés deux à deux distincts est libre.

- Déf : Famille liée.

- Déf : Base.

- Th : Caractérisation : une famille de vecteurs est une base ssi cette famille est libre et génératrice.

- Prop : Soit $\mathcal{B}$ une famille de vecteurs et $F = \operatorname{Vect}(\mathcal{B})$. B est une base de $F$ ssi $\mathcal{B}$ est une famille libre de $F$.

- Déf : Espace vectoriel de dimension finie.

– Th : Théorème de la base extraite.

– Th : Théorème de la base incomplète.

- Prop : Une famille de $n+1$ vecteurs qui sont combinaison linéaire de $n$ vecteurs, est liée.

## L9 p. 8, lignes 463-504
Définition : Plan vectoriel
Soit E un K-espace vectoriel.
On appelle plan vectoriel de E, tout ensemble de vecteurs engendré par deux vecteurs de E,
vecteurs n'appartenant pas à la même droite vectorielle.
```

### 3. Intersection de sous-espaces vectoriels

### 4. 2. Famille génératrice d'un espace vectoriel

Définition : Famille génératrice d'un espace vectoriel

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

## L9 p. 9, lignes 550-689
Soit F et G deux sous-espaces vectoriels d'un espace vectoriel E.
• F et G sont supplémentaires dans E ssi ∀ u ∈ E, il existe un unique couple de vecteurs f ∈ F et g ∈ G tel que u = f + g.
• F et G sont supplémentaires dans E ssi E = F + G et F ∩ G = {0}.
```

<!-- p. 10 -->
### 1. Famille libre

### 1. 1. Définition

Définition : Famille libre

Soit $p \in \mathbb{N}^*$ et $E$ un espace vectoriel sur $K$ et $\mathcal{F} = (u_1; u_2; \ldots; u_p)$ une famille de $p$ vecteurs de $E$. On dit que la famille $\mathcal{F}$ est libre si l'équation $x_1u_1 + x_2u_2 + \ldots + x_pu_p = 0_E$ d'inconnues les scalaires de $K, x_1, x_2, \ldots, x_p$ admet pour unique solution $x_1 = x_2 = \ldots = x_p = 0$. ie $\forall (x_1, x_2, \ldots, x_p) \in K^p, x_1u_1 + x_2u_2 + \ldots + x_pu_p = 0_E \Rightarrow x_1 = x_2 = \ldots = x_p = 0$.

Autrement dit, la seule combinaison linéaire nulle est celle dont tous les coefficients sont nuls.

### Méthode

Pour démontrer qu'une famille $\mathfrak{F} = (u_1; u_2; \ldots; u_p)$ est libre, on prend $p$ scalaires $x_1, x_2, \ldots, x_p$ de $K$. On forme l'équation $x_1u_1 + x_2u_2 + \ldots + x_pf_p = 0_E$, d'inconnues $x_1, \ldots, x_p$, que l'on cherche à résoudre. Si la seule solution est le $p$-uplet $(0; \ldots; 0)$, alors la famille est libre.

Propriété

```txt
Si on enlève un vecteur à une famille libre, elle reste libre.
```

### Conséquence

On peut enlever autant de vecteurs que l'on veut à une famille libre, elle reste libre.

Propriété : Unicité de l'écriture

Soit $p \in \mathbb{N}^*$ et $(u_1, u_2, \ldots, u_p)$ une famille libre d'un $K$-espace vectoriel $E$. Soit $(x_1; \ldots; x_p; y_1; \ldots; y_p) \in K^{2p}$. Si $x_1u_1 + x_2u_2 + \ldots + x_pf_p = y_1u_1 + y_2u_2 + \ldots + y_pf_p$. Alors $x_1 = y_1, \ldots, x_p = y_p$.

Méthode : identification

Soit deux vecteurs d'un espace vectoriel, exprimés en fonction de vecteurs d'une famille libre.

Les deux vecteurs sont égaux si et seulement si on peut identifier les composantes des différents vecteurs de la famille.

### Propriété

Dans $K[X]$, toute famille de polynômes de degrés deux à deux distincts est une famille libre.

On dit aussi que la famille de polynômes est échelonnée en degrés.

### 1. 2. Famille liée

Définition : famille liée

Une famille de vecteurs est liée si elle n'est pas libre.

Autrement dit, cela revient à dire qu'une famille de vecteurs $(u_{1}; u_{2}; \ldots; u_{p})$ est liée s'il existe des scalaires, non tous nuls, $x_{1}, x_{2}, \ldots, x_{p}$, tels que $x_{1}u_{1} + x_{2}u_{2} + \ldots + x_{p}u_{p} = 0_{E}$.

### Théorème

Une famille de vecteurs est liée ssi l'un des vecteurs de cette famille est combinaison linéaire d'autres vecteurs de cette famille.

Vocabulaire

- Lorsque la famille $\mathfrak{F} = (u_1; u_2; \ldots; u_p)$ est liée, alors la relation $x_1u_1 + x_2u_2 + \ldots + x_pu_p = 0_E$ s'appelle une relation de dépendance linéaire entre $u_1, u_2, \ldots, u_p$.

On dit aussi que les vecteurs $u_{1}, u_{2}, \ldots, u_{p}$ sont linéairement dépendants.

- En revanche, si la famille $\mathcal{F} = (u_1; u_2; \ldots; u_p)$ est libre, on dira que les vecteurs $u_1, u_2, \ldots, u_p$ sont linéairement indépendants.

Cas particuliers

- Une famille $(u)$ ne contenant qu'un seul vecteur est libre $\underline{\mathbf{ssi}}$ $u \neq 0$ car $\lambda u = 0 \Rightarrow \lambda = 0$ ou $u = 0$.

Donc l'équation $\lambda u = 0$ n'a que la solution $\lambda = 0$ lorsque $u \neq 0$.

- Une famille de deux vecteurs $(u; v)$ est liée $\underline{\mathbf{ssi}}$ l'un des deux vecteurs est combinaison linéaire de l'autre, ce qui se traduit par $u = av$ ou $v = bu$, avec $(a; b) \in \mathbb{R}^2$.

<!-- p. 11 -->
Dans l'ensemble $\mathcal{O}_P$ des vecteurs du plan, une famille de deux vecteurs est libre $\underline{\mathbf{ssi}}$ ces deux vecteurs ne sont pas colinéaires. $\underline{\mathbf{ssi}}$ ils forment une base du plan.

On retiendra les schémas :

(u ; v) est une famille libre

![Figure](figures/ev-dim-finie-4-p11-1.jpg)

(u ; v) est une famille liée

![Figure](figures/ev-dim-finie-4-p11-2.jpg)

- Une famille de trois vecteurs ( $u; v: w$ ) est liée $\underline{\mathbf{ssi}}$ l'un des trois vecteurs est combinaison linéaire des deux autres, ce qui se traduit par exemple par $w = au + bv$, avec $(a; b) \in \mathbb{R}^2$.

Dans l'ensemble $\mathcal{O}_E$ des vecteurs de l'espace, une famille de trois vecteurs est libre $\underline{\mathbf{ssi}}$ ces trois vecteurs ne sont pas coplanaires. $\underline{\mathbf{ssi}}$ ils forment une base de l'espace.

On retiendra les schémas :

$(u ; v ; w)$ est une famille libre $(u ; v)$ est une famille libre
et $(u ; v ; w)$ est une famille liée

![Figure](figures/ev-dim-finie-4-p11-3.jpg)

![Figure](figures/ev-dim-finie-4-p11-4.jpg)

- Une famille contenant le vecteur nul est nécessairement liée.

Une ramine contellaient le vecteur nul est nécessairement lieu.
Prenons la famille $(u_{1};\ldots;u_{n};0_{E})$. Comme le vecteur nul $0_{E}$, s'écrit: $0_{E}=0.u_{1}+\ldots+0.u_{n}$, Alors $0_{E}$ est combinaison linéaire des autres vecteurs.

Alors $0_{E}$ est combinaison linéaire des autres vecteurs.

### 1.3. Base

Définition : Base d'une famille

La famille $\mathcal{B} = (e_1; e_2; \ldots; e_n)$ est une base de l'espace vectoriel $E$ si tout vecteur de $E$ s'écrit de façon unique sous forme d'une combinaison linéaire des vecteurs $e_1, \ldots, e_n$.

$ie \forall u \in E, \exists ! (x_1; x_2; \ldots; x_n) \in K^n, u = x_1e_1 + x_2e_2 + \ldots + x_ne_n$.

On dit alors que $(x_{1}; x_{2}; \ldots; x_{n})$ sont les composantes de u dans la base B.

Exemples : • La base canonique de $K^{n}$ est $(e_{i})_{i\in[[1;n]]}$ où $\forall i\in[[1;n]], e_{i}$ est le n-uplet nul ayant un 1 pour i-ème composante.
• La base canonique de K[X] est $(1; X; ..; X^{n})$.

- La base canonique de $\mathcal{M}_{n,p}(\boldsymbol{K})$ est la famille $(E_{i,j})_{1\leq i\leq n}$ et $1\leq j\leq p$ où $E_{i,j}$ est la matrice nulle ayant un 1 au coefficient de la $i$ -ème ligne et $j$ -ème colonne.

Propriété

Soit $E$ un $\pmb{K}$ -espace vectoriel. Toute base de $E$ est une famille génératrice de $E$.

Propriété

Soit $E$ un $\pmb{K}$ -espace vectoriel. Toute base de $E$ est une famille libre de $E$.

Théorème : Caractérisation d'une base

Soit $E$ un $\mathbf{K}$ -espace vectoriel et $\mathfrak{B} = (e_1; e_2; \ldots; e_n)$ une famille de vecteurs de $E$. $\mathfrak{B}$ est une base de $E \Leftrightarrow \mathfrak{B}$ est une famille libre et génératrice de $E$.

Conséquence

Soit E un K-espace vectoriel et  $(u_{1};\ldots;u_{n})$  une famille de vecteurs de E. Soit  $F=\operatorname{Vect}(u_{1};\ldots;u_{n})$.

$(u_{1};\ldots;u_{n})$  est une base de  $F\Leftrightarrow(u_{1};\ldots;u_{n})$  est une famille libre de F.

## L11 p. 13, lignes 652-723
il est immédiat que $F = \text{Vect}(u, v)$ où $u = (1, 2, 3)$ et $v = (-2, 1, -2)$. En particulier, F est un sous-espace vectoriel de $IR^{3}$.

<!-- p. 14 -->
### III Familles de vecteurs

### 1 Parties et familles génératrices

Définition 11

- On dit que $A$ est une partie génératrice de $E$ si $A$ est une partie de $E$ telle que $E = \operatorname{Vect}(A)$.

- On dit que $\mathcal{G}$ est une famille génératrice de $E$ si $\mathcal{G}$ est une famille d'éléments de $E$ telle que $E = \operatorname{Vect}(\mathcal{G})$.

Terminologie Lorsqu'une partie ou une famille est génératrice de E, on dit aussi qu'elle engendre l'espace vectoriel E.

### Parties et familles génératrices finies

Soit $n \in \mathbb{N}^*$. D'après le paragraphe précédent, nous pouvons énoncer les résultats suivants.

- Une partie $A = \{g_1, \ldots, g_n\}$ de $E$ est génératrice de $E$ si, et seulement si :

$$
\forall x \in E \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n} \quad x = \sum_{i = 1}^{n} \lambda_{i} g_{i}.
$$

- Une famille $\mathcal{G} = (g_1, \ldots, g_n)$ de vecteurs de $E$ est une famille génératrice de $E$ si, et seulement si :

$$
\forall x \in E \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n} \quad x = \sum_{i = 1}^{n} \lambda_{i} g_{i}.
$$

Remarque Le caractère générateur d'une famille finie de vecteurs ne dépend pas de l'ordre dans lequel sont donnés les vecteurs de cette famille.

Ex. 31. Soit $n \in \mathbb{N}^{*}$. Dans l'espace vectoriel $\mathbb{K}^{n}$, la famille $(e_{i})_{1 \leqslant i \leqslant n}$ définie par :

$$
e_{1} = (1, 0, 0, \dots , 0), \quad e_{2} = (0, 1, 0, \dots , 0), \quad \dots \quad , \quad e_{n} = (0, 0, \dots , 0, 1)
$$

est une famille génératrice de $\mathbb{K}^{n}$ puisque, pour tout vecteur $x = (x_{1},\ldots ,x_{n})\in \mathbb{K}^{n}$, on a $x = \sum_{i = 1}^{n}x_{i}e_{i}$.

Ex. 32. La famille $(1, i)$ est une famille génératrice de $\mathbb{C}$ en tant que IR-espace vectoriel.

Ex. 33. Si $n \in \mathbb{N}$, alors $(1, X, \ldots, X^n)$ est une famille génératrice de $\mathbb{IK}_n[X]$ puisque, pour tout polynôme $P$ de degré au plus $n$, il existe $(a_0, a_1, \ldots, a_n) \in \mathbb{IK}^{n+1}$ tel que :

$$
P = \sum_{k = 0}^{n} a_{k} X^{k}.
$$

Ex. 34. La famille $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une famille génératrice de $\mathcal{M}_{n,p}(\mathbb{IK})$ puisque toute ma-

trice $A = (a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} \in \mathcal{M}_{n,p}(\mathbb{K})$ s'écrit $A = \sum_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} a_{i,j}E_{i,j}$.

<!-- p. 15 -->
Attention Par définition, une famille $\mathcal{G}$ génératrice de $E$ est une famille de vecteurs de $E$. Même si tout vecteur de $E$ est combinaison linéaire de la famille $\mathcal{G}$, on n'oubliera pas de s'assurer que les vecteurs de $\mathcal{G}$ appartiennent à bien à $E$ avant de conclure que $\mathcal{G}$ est génératrice de $E$.

Ex. 35. L'ensemble $E = \{(x, y) \in \mathbb{K}^2 : x = y\}$ est un $\mathbb{K}$ -espace vectoriel en tant que sous-espace vectoriel de $\mathbb{K}^2$. Si l'on pose $e_1 = (1, 0)$ et $e_2 = (0, 1)$, il est clair que tout vecteur de $E$ est combinaison linéaire de la famille $(e_1, e_2)$ car tout vecteur de $\mathbb{K}^2$ l'est. Néanmoins, $(e_1, e_2)$ n'est pas une famille génératrice de $E$ car $e_1 \notin E$ (et $e_2 \notin E$ ).

### Familles et parties génératrices quelconques

On généralise ce qui précède dans le cas des familles et parties quelconques.

- Une partie non vide $A$ de l'espace vectoriel $E$ est une partie génératrice de $E$ si, et seulement si :

## L11 p. 15, lignes 743-992
$$
\exists n \in \mathbb {N}^{*} \quad \exists (a_{1}, \dots , a_{n}) \in \mathbb {R}^{n} \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {R}^{n} \quad f = \sum_{k = 1}^{n} \lambda_{k} \mathbb {1}_{\{a_{k} \}}.
$$

Il ne s'agit donc pas de l'espace vectoriel $IR^{R}$, mais du sous-espace vectoriel des fonctions nulles sauf en un nombre fini de points.

### 2 Propriétés des familles génératrices

Proposition 14

- Soit $A$ et $B$ deux parties de $E$. Si $A$ est une partie génératrice de $E$ et si $A \subset B$, alors $B$ est une partie génératrice de $E$.

- Soit $\mathcal{G}$ et $\mathcal{G}'$ deux familles de vecteurs de $E$. Si $\mathcal{G}$ est génératrice de $E$ et si $\mathcal{G}$ est une sous-famille de $\mathcal{G}'$, alors $\mathcal{G}'$ engendre aussi $E$.

<!-- p. 16 -->
### Démonstration.

- On a $A \subset B \subset \operatorname{Vect} B$. Étant donné que $\operatorname{Vect} B$ est un sous-espace vectoriel de $E$ et que $\operatorname{Vect} A$ est le plus petit sous-espace vectoriel de $E$ contenant $A$, on en déduit que l'on a $E = \operatorname{Vect} A \subset \operatorname{Vect} B$. Ainsi $B$ est une partie génératrice de $E$.

- Conséquence du premier point puisque si l'on note $A$ (respectivement $B$ ) l'ensemble des vecteurs de la famille $\mathcal{G}$ (respectivement $\mathcal{G}'$ ), alors $\operatorname{Vect} \mathcal{G} = \operatorname{Vect} A$ et $\operatorname{Vect} \mathcal{G}' = \operatorname{Vect} B$.

Ex. 38. Comme la famille $(1, X, X^{2})$ est une famille génératrice de l'espace vectoriel $\mathbb{IK}_{2}[X]$, la sur-famille $(1, X, X^{2}, X^{2} - 3X + 1)$ est aussi une famille génératrice de $\mathbb{IK}_{2}[X]$.

Ex. 39. Dans le IR-espace vectoriel C, la partie $\{1,i,1+i\}$ est génératrice de C puisqu'elle contient $\{1,i\}$ qui est déjà génératrice.

Proposition 15

Soit G une famille génératrice de E et F une famille de vecteurs de E. Alors, la famille F est génératrice de E si, et seulement si, tout vecteur de G est combinaison linéaire de F.

Démonstration page 858

Principe de démonstration. Dans le sens non trivial, utiliser que $\operatorname{Vect}(\mathcal{G})$ est le plus petit sous-espace vectoriel contenant tous les vecteurs de G.

Ex. 40. Dans $IR^{3}$, posons $e_{1} = (1, 0, 0)$, $e_{2} = (0, 1, 0)$, $e_{3} = (0, 0, 1)$ puis :

$$
u_{1} = e_{2} + e_{3}, \qquad u_{2} = e_{1} + e_{3} \qquad \mathsf {e t} \qquad u_{3} = e_{1} + e_{2}.
$$

Montrons que la famille $\mathcal{F} = (u_{1}, u_{2}, u_{3})$ est génératrice de $\mathbb{R}^{3}$. La famille $\mathcal{G} = (e_{1}, e_{2}, e_{3})$ étant génératrice de $\mathbb{R}^{3}$, il suffit de montrer que chacun des vecteurs de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$. C'est bien le cas, puisque l'on a :

$$
e_{1} = \frac {1}{2} (u_{2} + u_{3} - u_{1}), \qquad e_{2} = \frac {1}{2} (u_{1} + u_{3} - u_{2}) \qquad \mathsf {e t} \qquad e_{3} = \frac {1}{2} (u_{1} + u_{2} - u_{3}).
$$

Ex. 41. Si $j = e^{2i\pi/3}$, alors $\mathcal{F} = (1, j)$ engendre le IR-espace vectoriel $\mathbb{C}$. En effet :

- $\mathcal{F}$ est une famille de vecteurs de $\mathbb{C}$ ;

- les éléments de la famille génératrice $(1, i)$ sont combinaisons linéaires des vecteurs de $\mathcal{F}$ (c'est évident pour 1 et l'on a $i = \frac{2}{\sqrt{3}} \cdot j + \frac{1}{\sqrt{3}} \cdot 1$ ).

### 3 Familles et parties libres

Si G est une famille d'éléments de E, nous avons vu que tout vecteur de $\operatorname{Vect}(\mathcal{G})$ s'écrit comme une combinaison linéaire des éléments de G. Dans cette partie nous allons étudier dans quelle mesure la famille des coefficients intervenant dans une telle décomposition est unique.

<!-- p. 17 -->
### Familles libres finies

Définition 12

Soit $n \in \mathbb{N}$ et $(x_1, \ldots, x_n)$ une famille (finie) de vecteurs de $E$.

- On dit que la famille $(x_1, \ldots, x_n)$ est libre si:

$\forall (\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n \sum_{i=1}^{n} \lambda_i x_i = 0 \Longrightarrow (\forall i \in [1, n] \quad \lambda_i = 0)$.

- Dans le cas contraire, on dit que la famille $(x_1, \ldots, x_n)$ est liée.

Cela signifie alors qu'il existe une famille $(\lambda_1, \ldots, \lambda_n)$ de scalaires non tous nuls vérifiant $\sum_{i=1}^{n} \lambda_i x_i = 0$.

Terminologie Si la famille $(x_{1},\ldots,x_{n})$ est libre, on dit que les vecteurs $x_{1},\ldots,x_{n}$ sont linéairement indépendants. Si $(x_{1},\ldots,x_{n})$ est liée, on dit qu'ils sont linéairement dépendants.

### Remarques

- Dans le cas où $n = 0$, la condition de liberté est vérifiée : la famille vide est libre.

- Si $(x_{1},\ldots ,x_{n})$ est une famille libre (respectivement liée) de $E$, alors il en est de même pour tout $n$ -uplet obtenu en permutant les éléments.

Ex. 42. Dans $\mathbb{K}^3$, montrons que les vecteurs $e_1 = (1,0,0)$, $e_2 = (0,1,0)$ et $e_3 = (0,0,1)$ forment une famille libre. Soit $(\lambda_1,\lambda_2,\lambda_3)\in \mathbb{K}^3$ tel que $\lambda_1e_1 + \lambda_2e_2 + \lambda_3e_3 = 0$. On a alors $(\lambda_1,\lambda_2,\lambda_3) = (0,0,0)$ donc $\lambda_1 = \lambda_2 = \lambda_3 = 0$.

Ex. 43. Plus généralement, dans $\mathbb{K}^{n}$, où $n$ est un entier naturel non nul, les vecteurs :

$$
e_{1} = (1, 0, 0, \dots , 0), e_{2} = (0, 1, 0, \dots , 0), \dots , e_{n} = (0, 0, \dots , 0, 1)
$$

forment une famille libre.

Ex. 44. Dans le IR-espace vectoriel C, la famille $(1,i)$ est libre, puisque pour tout $(a,b)\in\mathbb{R}^{2}$ on a $a+ib=0\Longrightarrow a=b=0$.

Ex. 45. En revanche, dans le $\mathbb{C}$ -espace vectoriel $\mathbb{C}$, la famille $(1, i)$ est liée, puisque l'on a la relation $i \cdot 1 + (-1) \cdot i = 0$.

Ex. 46. Dans le IR-espace vectoriel C, la famille $(1,j)$ est libre. En effet, si $(a,b)\in\mathbb{R}^{2}$ vérifie $a+bj=0$, alors l'égalité des parties imaginaires donne b Im j=0 et donc b=0; il est alors immédiat que a=0.

Ex. 47. Dans $\mathbb{K}^3$, les vecteurs $x_1 = (-1,1,0)$, $x_2 = (0,-1,1)$ et $x_3 = (1,0-1)$ sont linéairement dépendants puisque l'on a $x_1 + x_2 + x_3 = 0$.

Ex. 48. Pour tout $n \in \mathbb{N}$, la famille $(1, X, \ldots, X^n)$ est une famille libre de $\mathbb{IK}_n[X]$ puisque si $\lambda_0, \ldots, \lambda_n$ sont des scalaires vérifiant $\sum_{p=0}^{n} \lambda_p X^p = 0$, alors ils sont tous nuls.

<!-- p. 18 -->
Ex. 49. La famille $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une famille libre de $\mathcal{M}_{n,p}(\mathbb{IK})$, puisqu'étant donné une famille de scalaires $(\lambda_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$, l'égalité $\sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}\lambda_{i,j}E_{i,j}=0$ implique immédiatement:

$$
\forall (i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ] \quad \lambda_{i, j} = 0.
$$

Remarque Toute famille $(x_{1},\ldots,x_{n})$ contenant le vecteur nul est liée : en effet, si $x_{j}=0$, alors, en posant $\lambda_{j}=1$ et $\lambda_{i}=0$ pour $i\neq j$, on a $\sum_{i=1}^{n}\lambda_{i}x_{i}=0$.

Exo 22.8

Exo 22.9

Point méthode Pour montrer qu'une famille finie est libre, on se donne une combinaison linéaire quelconque de ses éléments que l'on suppose nulle. Il faut alors prouver que tous les scalaires utilisés sont nuls.

### Cas particulier des familles à un vecteur

Une famille $(x)$ à un vecteur est libre si, et seulement si, $x \neq 0$. En effet :

- si $x = 0$, alors $1 \cdot x = 0$, et comme $1 \neq 0$, la famille $(x)$ est liée;

- si $x \neq 0$, alors pour $\lambda \in \mathbb{K}$, on a $\lambda x = 0 \Longrightarrow \lambda = 0$ (cf. page 833), et (x) est donc une famille libre.

### Cas particulier des familles à deux vecteurs

Définition 13

Deux vecteurs $x \in E$ et $y \in E$ sont dits proportionnels, ou colinéaires, si: $\exists\lambda\in\mathbb{K}\quad x=\lambda y\quad\text{ou}\quad y=\lambda x.$

Attention Pour traduire que deux vecteurs $x$ et $y$ sont colinéaires, on ne peut pas, a priori, simplement écrire $x = \lambda y$, avec $\lambda \in \mathbb{K}$. En effet, si $y$ est nul et que $x$ ne l'est pas, alors $x$ et $y$ sont colinéaires puisque $y = 0 \cdot x$, mais il est clair que l'on ne peut pas trouver de scalaire $\lambda$ tel que $x = \lambda y$.

Remarque En revanche, si $y$ est non nul, la colinéarité de $x$ et $y$ peut effectivement se traduire par l'existence de $\lambda \in \mathbb{K}$ tel que $x = \lambda y$. En effet, si l'on a $y = \mu x$ avec $\mu \in \mathbb{K}$, alors la non-nullité de $y$ implique que $\mu$ est non nul, ce qui permet d'écrire $x = \frac{1}{\mu} y$.

Proposition 16

Une famille de deux vecteurs $(x,y)$ est liée si, et seulement si, les vecteurs x et y sont colinéaires.

.Démonstration page 858.

Ex. 50. Dans $\mathbb{R}^3$, on considère $u = (1, -1, 3)$, $v = (2, -2, 6)$ et $w = (1, 1, 1)$.

- Il est évident que l'on a $v = 2u$. La famille $(u, v)$ est donc liée.

- En revanche, les vecteurs $u$ et $w$ ne sont pas colinéaires donc la famille $(u, w)$ est libre.

<!-- p. 19 -->
Attention Pour une famille de plus de trois vecteurs, le fait que les vecteurs soient deux à deux non colinéaires n'implique pas que la famille soit libre.

Ex. 51. Les vecteurs $u = (1,0)$, $v = (0,1)$ et $w = (1,1)$ de $\mathbb{R}^2$ sont deux à deux non colinéaires mais la famille $(u,v,w)$ est liée puisque $u + v - w = 0$.

### Propriétés des familles libres finies

### Proposition 17

Exo 22.10

- Toute sous-famille d'une famille finie libre est libre.

- Toute sur-famille d'une famille finie liée est liée.

Démonstration page 858

Principe de démonstration.

- Montrer que si $(x_{1},\ldots ,x_{n})$ est libre et $p\leqslant n$, alors $(x_{1},\ldots ,x_{p})$ est libre.

- Le second point découle du premier.

### Remarques

- On retrouve qu'une famille est liée dès qu'elle contient le vecteur nul, puisque la famille réduite au vecteur nul est liée.

- Une famille contenant deux vecteurs colinéaires (en particulier, deux vecteurs égaux) est liée puisque deux vecteurs colinéaires forment une famille liée.

### Proposition 18

Soit $n \in \mathbb{N}$, $(x_1, \ldots, x_n)$ une famille libre d'éléments de $E$ et $x$ un vecteur de $E$. Alors la famille $(x_1, \ldots, x_n, x)$ est liée si, et seulement si :

$$
x \in \operatorname{Vect} (x_{1}, \dots , x_{n}),
$$

c'est-à-dire si, et seulement si, x est combinaison linéaire de $x_{1},\ldots,x_{n}$.

-Démonstration page 859.

Principe de démonstration.

Si $\alpha x + \sum_{i=1}^{n} \lambda_i x_i = 0$ avec $\alpha$ non nul, alors $x = -\frac{1}{\alpha} \sum_{i=1}^{n} \lambda_i x_i$.

### Çorollaire 19

Une famille finie de polynômes non nuls (à coefficients dans $\mathbb{K}$ ) de degrés deux à deux distincts est libre.

Terminologie Une telle famille est dite échelonnée en degré.

Démonstration. Quitte à modifier l'ordre des éléments, on peut supposer qu'une telle famille s'écrit $(P_{0}, P_{1}, \ldots, P_{n})$ avec :

$$
0 \leqslant \deg P_{0} < \deg P_{1} < \dots < \deg P_{n}.
$$

On montre alors par récurrence que pour tout $k \in [0, n]$, la famille $(P_0, \ldots, P_k)$ est libre.

- Comme $P_{0} \neq 0$, la famille $(P_{0})$ est libre.

- Soit $k \in [[1, n]]$ tel que $(P_0, \ldots, P_{k-1})$ soit libre. Une considération élémentaire de degré prouve que $P_k \notin \text{Vect}(P_0, \ldots, P_{k-1})$. On déduit alors de la proposition précédente que la famille $(P_0, P_1, \ldots, P_k)$ est libre, ce qui achève la récurrence.

<!-- p. 20 -->
### Chapitre 22. Espaces vectoriels

Théorème 20 (Unicité de la décomposition)

Soit $n\in\mathbb{N}^{*}$ et $(x_{1},\ldots,x_{n})$ une famille libre d'éléments de $E$.

Pour tout $(\lambda_i)_{i\in [\![ 1,n]\! ]}\in \mathbb{K}^n$ et tout $(\mu_i)_{i\in [\![ 1,n]\! ]}\in \mathbb{K}^n$, on a:

$$
\Big (\sum_{i = 1}^{n} \lambda_{i} x_{i} = \sum_{i = 1}^{n} \mu_{i} x_{i} \Big) \Longrightarrow \big (\forall i \in [ [ 1, n ] ] \quad \lambda_{i} = \mu_{i} \big).
$$

Démonstration. Si $\left(\sum_{i=1}^{n}\lambda_{i}x_{i}=\sum_{i=1}^{n}\mu_{i}x_{i}\right)$ alors $\sum_{i=1}^{n}\left(\lambda_{i}-\mu_{i}\right)x_{i}=0$, ce qui, par liberté de la famille $(x_{1},\ldots,x_{n})$, implique $\forall i\in[[1,n]]\quad\lambda_{i}=\mu_{i}$.

### Familles libres quelconques

Définition 14

Une famille d'éléments de E est dite libre si toutes ses sous-familles finies sont libres. Elle est dite liée dans le cas contraire, c'est-à-dire si elle possède une sous-famille finie liée.

Remarque Il est immédiat de vérifier que la proposition 17 de la page précédente se généralise aux familles quelconques.

## L11 p. 21, lignes 1041-1135
- toute partie d'une partie libre de $E$ est une partie libre;

- toute partie de $E$ contenant une partie liée est liée.

Point méthode Pour montrer qu'une partie A est liée, il suffit de montrer qu'il existe un entier $n \in N^{*}$ et des éléments $a_{1}, \ldots, a_{n}$ de A deux à deux distincts tels que la famille $(a_{1}, \ldots, a_{n})$ soit liée.

### 4 Bases

### Définition

Soit $\mathcal{B} = (e_i)_{i\in I}$ une famille d'éléments de $E$. On a vu que :

- tout élément du sous-espace vectoriel $\operatorname{Vect}(\mathcal{B})$ s'écrit sous la forme d'une combinaison linéaire des $e_i$ ;

- si la famille $\mathcal{B}$ est libre, alors cette décomposition est unique.

Nous allons relier ces deux propriétés grâce à la notion de base.

### Définition 16

Une base de E est une famille libre et génératrice de E.

Remarque La famille vide est une base de $\{0\}$, puisqu'elle est libre et que le sous-espace vectoriel qu'elle engendre est $\{0\}$.

<!-- p. 22 -->
### Décomposition dans une base finie

Exo 22.11

Théorème 22 (Décomposition d'un vecteur dans une base finie) Soit $n \in \mathbb{N}^*$ et $(e_1, \ldots, e_n)$ une base de $E$. Alors, pour tout $x \in E$, il existe un unique $n$-uplet $(\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n$ tel que $x = \sum_{i=1}^{n} \lambda_i e_i$.

Démonstration. L'existence de la décomposition provient de ce que la famille $(e_{1},\ldots,e_{n})$ engendre E. L'unicité est conséquence du fait que cette famille est libre.

Définition 17

Avec les notations précédentes :

- la famille $(\lambda_i)_{1 \leqslant i \leqslant n}$ est appelée famille des coordonnées (ou composantes) de $x$ dans la base $(e_1, \ldots, e_n)$;

- pour tout $i \in [1, n]$, le scalaire $\lambda_i$ est appelé la $i$-ème coordonnée (ou composante) de $x$ dans la base $(e_1, \ldots, e_n)$.

Exo 22.12

Terminologie Lorsque, pour $x \in E$, on écrit l'égalité $x = \sum_{i=1}^{n} \lambda_i e_i$, on dit aussi que l'on décompose le vecteur x dans la base $(e_1, \ldots, e_n)$.

Ex. 54. La famille $\mathcal{B}=(e_{1},\ldots,e_{n})$ définie par :

$$
e_{1} = (1, 0, 0, \dots , 0), e_{2} = (0, 1, 0, \dots , 0), \dots , e_{n} = (0, 0, \dots , 0, 1)
$$

est une base de $\mathbb{K}^{n}$ appelée base canonique de $\mathbb{K}^{n}$. L'égalité :

$$
(x_{1}, \dots , x_{n}) = \sum_{i = 1}^{n} x_{i} e_{i}
$$

montre que les coordonnées du vecteur $x = (x_{1}, \ldots, x_{n})$ dans cette base canonique B sont les coefficients du n-uplet $(x_{1}, \ldots, x_{n})$.

Ex. 55. La famille $(1, X, \ldots, X^n)$ est une base de $\mathbb{IK}_n[X]$ appelée base canonique de $\mathbb{IK}_n[X]$. Ici aussi, les coordonnées dans cette base d'un polynôme de $\mathbb{IK}_n[X]$ sont les coefficients de ce polynôme.

Ex. 56. La famille des matrices élémentaires $(E_{i,j})_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}$ est une base de $\mathcal{M}_{n,p}(\mathbb{IK})$, appelée base canonique de $\mathcal{M}_{n,p}(\mathbb{IK})$.

Ex. 57. La famille $(1, i)$ est une base du IR-espace vectoriel C, puisqu'elle est libre et qu'elle est génératrice de C comme on l'a vu précédemment. Les coordonnées d'un nombre complexe dans la base $(1, i)$ sont ses parties réelle et imaginaire.

Ex. 58. Soit $n \in \mathbb{N}^{*}$ et $x_{1}, \ldots, x_{n}$ des scalaires deux à deux distincts. Montrons que la famille $(L_{1}, \ldots, L_{n})$ des polynômes de Lagrange (cf. page 751) est une base de $\mathbb{IK}_{n-1}[X]$.

- Liberté. Soit $(\lambda_1, \ldots, \lambda_n) \in \mathbb{K}^n$ tel que $\sum_{k=1}^{n} \lambda_k L_k = 0$. Alors, pour tout $i \in [1, n]$, on a :

$$
0 = \sum_{k = 1}^{n} \lambda_{k} L_{k} (x_{i}) = \lambda_{i}
$$

donc la famille $(L_{1},\ldots,L_{n})$ est libre.

<!-- p. 23 -->
- Caractère générateur. Soit $P \in \mathbb{IK}_{n-1}[X]$. D'après le théorème d'interpolation, le polynôme $\tilde{P} = \sum_{k=1}^{n} P(x_k)L_k$ est l'unique polynôme de $\mathbb{IK}_{n-1}[X]$ tel que

$$
\forall i \in [ [ 1, n ] ] \quad \tilde {P} (x_{i}) = P (x_{i}).
$$

On en déduit que $P = \tilde{P}$ et par conséquent $P$ est une combinaison linéaire de $(L_1, \ldots, L_n)$. De plus, pour tout $k \in [1, n]$, on a $\deg(L_k) = n - 1$ donc $L_k \in \mathbb{IK}_{n-1}[X]$. On en déduit que la famille $(L_1, \ldots, L_n)$ est génératrice de $\mathbb{IK}_{n-1}[X]$.

Finalement, on a montré que $(L_1, \ldots, L_n)$ est une base de $\mathbb{IK}_{n-1}[X]$ et la famille des coordonnées dans cette base d'un polynôme $P$ de $\mathbb{IK}_{n-1}[X]$ est $(P(x_1), \ldots, P(x_n))$.

### Décomposition dans une base quelconque

Dans le cas d'une famille quelconque, on peut énoncer le théorème de décomposition (analogue au théorème 22 de la page ci-contre) à l'aide de familles à support fini.

Théorème 23 (Décomposition dans une base quelconque)

## L11 p. 28, lignes 1404-1479
Ainsi $F$ est un sous-espace vectoriel de $E$.

- De plus, pour tout $a \in A$, on peut écrire $a = 1 \cdot a$ donc $A \subset F$.

- Enfin, soit $G$ un sous-espace vectoriel de $E$ contenant $A$. Puisque $G$ est stable par combinaison linéaire, on a immédiatement $F \subset G$.

Ainsi, F est bien le plus petit sous-espace vectoriel de E contenant tous les éléments de A, c'est-à-dire le sous-espace vectoriel Vect A.

### Proposition 15

- Supposons la famille $\mathcal{F}$ génératrice de $E$. Tout vecteur de $E$ est alors combinaison linéaire de $\mathcal{F}$, et a fortiori tout vecteur de $\mathcal{G}$.

- Réciproquement, supposons que tout vecteur de $\mathcal{G}$ est combinaison linéaire de $\mathcal{F}$. Ainsi tout vecteur de $\mathcal{G}$ appartient à $\operatorname{Vect}(\mathcal{F})$ donc $\operatorname{Vect}(\mathcal{G}) \subset \operatorname{Vect}(\mathcal{F})$ puisque $\operatorname{Vect}(\mathcal{G})$ est le plus petit sous-espace contenant tous les vecteurs de $\mathcal{G}$. Comme on a $\operatorname{Vect}(\mathcal{G}) = E$, on en déduit $E \subset \operatorname{Vect}(\mathcal{F})$ et ainsi $E = \operatorname{Vect}(\mathcal{F})$.

Proposition 16 Supposons d'abord les vecteurs x et y colinéaires.

- Si y = 0 alors la famille $(x, y)$ est liée.

- Sinon, d'après la remarque précédente, il existe $\lambda \in \mathbb{K}$ tel que $x = \lambda y$ et l'on a $1x - \lambda y = 0$ donc la famille $(x, y)$ est liée.

Réciproquement, si la famille $(x,y)$ est liée, alors il existe deux scalaires $\alpha$ et $\beta$, non tous deux nuls, tels que $\alpha x + \beta y = 0$.

- Si $\alpha \neq 0$, alors on a $x = (-\beta/\alpha)y$.

- Sinon, on a $\beta \neq 0$ et alors $y = (-\alpha/\beta)x$.

Donc les vecteurs x et y sont colinéaires.

### Proposition 17

- L'énoncé est trivial dans le cas de la famille vide.

Soit $n \in \mathbb{N}^*$ et $(x_1, \ldots, x_n)$ une famille libre d'éléments de $E$. On se donne alors une sous-famille de $(x_1, \ldots, x_n)$. S'il s'agit de la famille vide alors elle est libre. Sinon, puisque la liberté d'un $n$ -uplet ne dépend pas de l'ordre de ses éléments, on peut supposer que la sous-famille qui nous intéresse est $(x_1, \ldots, x_p)$ avec $p \in [1, n]$.

Soit $(\lambda_{1},\ldots,\lambda_{p})\in\mathbb{K}^{p}$ une famille telle que $\sum_{i=1}^{p}\lambda_{i}x_{i}=0$.

Pour tout $i \in [[p + 1, n]]$, posons $\lambda_i = 0$. On obtient alors $\sum_{i=1}^{n} \lambda_i x_i = 0$.

Puisque $(x_{1},\ldots ,x_{n})$ est libre, on en déduit que pour tout $i\in [1,n]$, et en particulier pour tout $i\in [[1,p]]$, on a $\lambda_{i} = 0$. Par suite, $(x_{1},\ldots ,x_{p})$ est libre.

- Le second point est la contraposée du premier.

<!-- p. 29 -->
### Proposition 18

- Supposons que $x$ soit combinaison linéaire des vecteurs $x_1, \ldots, x_n$. Il existe alors des scalaires $\lambda_1, \ldots, \lambda_n$ tels que $x = \sum_{i=1}^{n} \lambda_i x_i$. On a alors $1x + \sum_{i=1}^{n} (-\lambda_i)x_i = 0$ ; par suite, la famille $(x_1, \ldots, x_n, x)$ est liée.

- Supposons la famille $(x_{1},\ldots ,x_{n},x)$ liée.

Alors il existe des scalaires $\alpha$, $\lambda_1, \ldots, \lambda_n$ non tous nuls tels que :

$$
\alpha x + \sum_{i = 1}^{n} \lambda_{i} x_{i} = 0.
$$

\* Si $\alpha = 0$, alors on a $\sum_{i=1}^{n} \lambda_i x_i = 0$ avec les $\lambda_i$ non tous nuls, ce qui est impossible puisque

$$
(x_{1}, \dots , x_{n})
$$

\* Par suite, α est non nul et l'on peut alors écrire :

$$
x = -\sum_{i = 1}^{n} \frac {\lambda_{i}}{\alpha} x_{i},
$$

ce qui prouve $x \in \text{Vect}(x_{1}, \ldots, x_{n})$.

Lemme 25 Supposons que $a + F$ soit un sous-espace vectoriel. Alors il contient 0 et il existe alors $f \in F$ tel que $a + f = 0$ donc $a = -f$ ; on en déduit $a \in F$.

Réciproquement, supposons $a \in F$. Alors :

- tout $a + f$ avec $f \in F$ est élément de $F$ puisque $F$ est un sous-espace vectoriel;

- si $f \in F$, alors l'écriture $f = a + (f - a)$ montre que $f \in a + F$.
