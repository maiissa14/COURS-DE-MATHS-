# Dossier de la partie IX

## Plan

I. Vecteurs et repérage dans le plan
II. Produit scalaire et produit mixte dans le plan
III. Droites du plan
IV. Cercles et transformations vectorielles du plan
V. Vecteurs, repérage et produit scalaire dans l'espace
VI. Produit vectoriel et produit mixte dans l'espace orienté
VII. Plans et droites de l'espace
VIII. Projections et distances dans l'espace
IX. Sphères et transformations vectorielles de l'espace
  A. Sphères
    1. Définition et équations
    2. Sphère et plan, sphère et droite
    3. Intersection de deux sphères
  B. Transformations vectorielles de l'espace
    1. Rotations
    2. Réflexions

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | vecteurs quelconques | $\vec{u}, \vec{v}, \vec{w}$ | $\vec{x}, \vec{y}$ (L1), $\vec{u}_1, \vec{u}_2$ (L3) |
| global | produit scalaire | $\vec{u}\cdot\vec{v}$ | $\vec{u}.\vec{v}$ (L7), $(\vec{u}\mid\vec{v})$ (L2, L3) |
| global | produit vectoriel | $\vec{u}\wedge\vec{v}$ | |
| global | produit mixte dans le plan | $[\vec{u},\vec{v}]$ | $\det(\vec{u},\vec{v})$ (L6), $[\vec{u};\vec{v}]$ et $\mathrm{Det}$ (L7) |
| global | produit mixte dans l'espace | $[\vec{u},\vec{v},\vec{w}]$ | $\det(\vec{u},\vec{v},\vec{w})$ (L3), $[\vec{u};\vec{v};\vec{w}]$ (L7) |
| global | norme d'un vecteur | $\lVert\vec{u}\rVert$ | |
| global | angle de deux vecteurs | $(\vec{u},\vec{v})$ | $(\vec{u};\vec{v})$ (L7), $\theta$ (L2, L5) |
| global | base orthonormée du plan | $(\vec{\imath},\vec{\jmath})$ | $(\vec{e}_1,\vec{e}_2)$ (L5) |
| global | base orthonormée de l'espace | $(\vec{\imath},\vec{\jmath},\vec{k})$ | $(\vec{e}_1,\vec{e}_2,\vec{e}_3)$ (L2), $(\vec{I},\vec{J},\vec{K})$ gardé pour les transformations (L3) |
| global | coordonnées de trois vecteurs | $(x,y,z), (x',y',z'), (x'',y'',z'')$ | $(u_1,u_2,u_3), (v_1,v_2,v_3), (w_1,w_2,w_3)$ (L1, L2, L5) |
| global | droite | $\mathcal{D}$ | $D$, $\mathfrak{D}$ |
| global | plan de l'espace | $\mathcal{P}$ | $P$ |
| global | vecteur normal | $\vec{n}$ | |
| global | ensemble des combinaisons linéaires | $\mathrm{Vect}(\vec{u}), \mathrm{Vect}(\vec{u},\vec{v})$ | $\mathbf{R}\vec{u}$ (L3, L6), $\mathcal{P}(\vec{u},\vec{v})$ (L2) |
| global | distance d'un point à un ensemble | $d(M_0,\mathcal{D}), d(M_0,\mathcal{P})$ | $d(A,\mathcal{D})$ (L1, L4), $d(M;\mathcal{D})$ (L7) |
| global | point dont on cherche la distance | $M_0$ | $A$ (L1, L4), $M$ (L7) |
| global | projeté orthogonal d'un point | $H$ | $B'$ (L5) |
| IX | sphère | $\mathcal{S}$ | $S$, $\mathfrak{S}$ |
| IX | centre d'une sphère | $\Omega(x_\Omega,y_\Omega,z_\Omega)$ | $A$ et $(a,b,c)$ (L1) |
| IX | rayon d'une sphère | $R$ | |
| IX | rayons de deux sphères | $R_1, R_2$ | $r_1, r_2$ (L1) |
| IX | rayon du cercle d'intersection | $\rho$ | $r$ (L3) |
| IX | rotation vectorielle de l'espace | $r$ | |
| IX | réflexion vectorielle | $s$ | |
| IX | vecteur unitaire de l'axe ou normal au plan | $\vec{K}$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | | Écrire « orthonormé » (et non « orthonormal »), virgules et non points-virgules dans les couples, bases et produits mixtes. |
| D2 | toutes | | Une équation cartésienne s'écrit toujours avec second membre nul : ax + by + c = 0. Les exemples de L5 (ax + by = c) gardent leurs résultats, réécrits sous cette forme si l'énoncé général est utilisé ; dans les formules de L5, remplacer c par -c. |
| D6 | toutes | | Dans le plan les angles sont orientés, modulo 2π. Dans l'espace ils ne le sont pas et sont pris dans [0, π], donc leur sinus est positif ou nul. |
| D21 | IV, IX | R137,R359 | Rayon strictement positif (L1, L3, L4, L6). Pour R = 0 (L2, L5, L7) l'ensemble est réduit au centre : le dire dans une remarque. |
| D47 | IX | R359 | L3 l583 : points de l'espace, et non du plan. |
| D48 | IX | R385 | Il s'agit de la symétrie orthogonale par rapport à la droite dirigée par K. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| geometrie-de-l-espace-1-p18-1.jpg | coupe de la sphère par un plan, triangle ΩHM | R369 |
| geometrie-de-l-espace-4-p13-1.jpg | rotation d'axe D orienté par K et d'angle θ | R377 |
| geometrie-de-l-espace-4-p14-1.jpg | réflexion par rapport au plan P, u, p(u) et s(u) | R381 |
| geometrie-du-plan-et-de-l-espace-3-p19-2.jpg | sphère de centre Ω et rayon R | R359 |
| geometrie-du-plan-et-de-l-espace-3-p24-4.jpg | plan tangent en A à la sphère de centre Ω | R370 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l896-1009 | l'espace est muni d'un repère orthonormé |
| L2:l1-224 | résumé de cours dans l'espace ; bases et repères orthonormés, directs pour les produits vectoriel et mixte |
| L2:l226-494 | l'espace est rapporté à un repère orthonormé direct (O, i, j, k) |
| L3:l76-1188 | l'espace est muni d'un repère orthonormé direct (O, i, j, k) |
| L3:l600-661 | endomorphismes de l'espace des vecteurs, base orthonormée directe (I, J, K) avec K unitaire |
| L7:l1038-1084 | géométrie de l'espace, repère orthonormal |

## Énoncés des autres parties (pour les renvois)

R1 représentants d'un même vecteur et parallélogramme
R9 norme de ku, vecteurs de même sens ou de sens contraires
R10 vecteur unitaire de même sens qu'un vecteur non nul
R11 base du plan, existence et unicité des coordonnées d'un vect
R12 coordonnées d'une combinaison linéaire
R18 coordonnées du vecteur AB dans le plan
R19 changement d'origine d'un repère du plan
R20 norme et distance en base orthonormée du plan
R26 coordonnées polaires et affixe
R33 carré scalaire et norme
R34 norme nulle et vecteur nul
R35 cosinus de l'angle de deux vecteurs non nuls
R36 produit scalaire et projeté orthogonal
R37 égalité AB.AH et AK.AC avec deux projetés
R38 orthogonalité de deux vecteurs et produit scalaire nul
R41 symétrie du produit scalaire dans le plan
R42 produit scalaire avec un vecteur porté par i
R43 bilinéarité du produit scalaire dans le plan
R44 normes de la somme et de la différence
R45 produit scalaire de la somme par la différence
R46 polarisation avec un demi
R47 polarisation avec un quart
R48 identité du parallélogramme et interprétation
R49 théorème de Pythagore vectoriel
R50 triangle rectangle et carrés des côtés
R51 inégalité de Cauchy-Schwarz et cas d'égalité, plan
R53 égalité sans valeur absolue, vecteurs positivement colinéair
R54 inégalité triangulaire et cas d'égalité
R55 produit scalaire en base orthonormée du plan
R56 coordonnées dans une base orthonormée par produits scalaires
R57 changement de base orthonormée du plan
R58 matrice d'une base orthonormée, inverse égale à la transposé
R59 produit scalaire et nombres complexes
R63 colinéarité de deux vecteurs et produit mixte nul
R64 base du plan et produit mixte non nul
R65 alignement de trois points et produit mixte
R66 aire orientée et aire d'un parallélogramme du plan
R67 aire d'un triangle du plan
R68 antisymétrie du produit mixte dans le plan
R69 produit mixte avec un vecteur porté par i
R70 bilinéarité du produit mixte dans le plan
R71 produit mixte en base orthonormée directe du plan
R73 déterminant indépendant de la base orthonormée directe, plan
R74 produit mixte et nombres complexes
R80 droite passant par un point, de vecteur normal donné
R81 données qui déterminent une droite du plan
R82 appartenance à une droite par produit mixte ou scalaire
R84 médiatrice, droite par le milieu perpendiculaire au segment
R85 médiatrice par produit scalaire avec le milieu
R86 représentation paramétrique d'une droite du plan
R87 réciproque, un système paramétrique définit une droite
R88 droite passant par deux points, paramétrage
R89 paramétrage par un point et un vecteur normal
R91 équation cartésienne d'une droite et réciproque
R97 équation cartésienne par un vecteur normal
R109 parallélisme de deux droites par leurs équations
R110 perpendicularité de deux droites par leurs vecteurs normaux
R111 droites sécantes et système de Cramer
R114 lignes de niveau de M donne u scalaire AM
R116 lignes de niveau de M donne le produit mixte de u et AM
R119 demi-plan défini par une inégalité sur le produit scalaire
R120 demi-plans séparés par une droite, produit mixte
R121 régionnement du plan par le signe de ax + by + c
R123 projeté, point le plus proche, distance à une droite
R124 formules vectorielles du projeté sur une droite du plan
R125 formules du projeté avec un vecteur unitaire, plan
R130 distance à une droite par une équation cartésienne
R131 distance à une droite par un vecteur directeur
R132 distance à une droite par un vecteur normal
R140 données qui déterminent un cercle
R141 cercle circonscrit à un triangle
R142 cercle circonscrit à un triangle rectangle
R143 cercle de diamètre [AB] par produit scalaire nul
R144 équation cartésienne réduite d'un cercle
R146 équation cartésienne développée d'un cercle
R147 réciproque, ensemble vide, point ou cercle
R150 paramétrage d'un cercle
R153 positions relatives d'une droite et d'un cercle
R155 équation de la tangente en un point du cercle
R157 cercles concentriques, confondus ou disjoints
R158 intersection de deux cercles non concentriques, droite radic
R161 position de deux cercles selon la distance des centres
R164 matrice d'une rotation du plan
R165 produit et inverse de matrices de rotation
R166 rotations, conservation de l'orthogonalité et de la colinéar
R167 image d'un cercle ou d'une droite par rotation
R169 matrice d'une symétrie du plan
R170 produit et inverse de matrices de symétrie
R171 symétries, conservation de l'orthogonalité et de la colinéar
R172 image d'un cercle ou d'une droite par symétrie
R179 orthogonalité et colinéarité par l'angle
R181 vecteurs orthogonaux à deux vecteurs non colinéaires
R182 vecteurs orthogonaux au vecteur normal
R183 base de l'espace, coordonnées d'un vecteur
R186 six bases ordonnées, permutation circulaire et échange
R190 coordonnées cartésiennes d'un point de l'espace
R192 coordonnées du vecteur AB dans l'espace
R193 changement d'origine d'un repère de l'espace
R194 norme et distance en base orthonormée de l'espace
R199 cylindriques de M et polaires de son projeté
R200 point hors de l'axe Oz, formules et unicité
R209 orthogonalité et produit scalaire nul, espace
R210 inégalité de Cauchy-Schwarz et cas d'égalité, espace
R211 vecteurs positivement colinéaires de l'espace
R212 symétrie du produit scalaire dans l'espace
R213 produit scalaire avec un vecteur porté par k
R214 bilinéarité du produit scalaire dans l'espace
R215 norme d'une somme et polarisation, espace
R217 relation de Pythagore dans l'espace
R218 produit scalaire en base orthonormée de l'espace
R219 cosinus de l'angle par les coordonnées
R220 coordonnées dans une base orthonormée par produits scalaires
R222 linéarité de la projection orthogonale
R223 projeté orthogonal d'un vecteur sur un axe
R228 colinéarité et produit vectoriel nul
R230 vecteurs orthogonaux et norme du produit vectoriel
R231 identité de Lagrange
R232 produit vectoriel de deux vecteurs orthonormés, unitaire
R233 base orthonormée directe (i, j, i∧j)
R234 base orthonormée directe ou indirecte par produit vectoriel
R236 produits vectoriels des vecteurs d'une base orthonormée dire
R237 aire d'un parallélogramme de l'espace
R238 aire d'un triangle de l'espace
R240 antisymétrie du produit vectoriel
R242 produit vectoriel avec un vecteur porté par k
R243 bilinéarité du produit vectoriel
R245 formule du double produit vectoriel
R247 produit vectoriel en base orthonormée directe
R254 produit mixte avec un vecteur nul
R257 volume d'un parallélépipède
R258 coplanarité et produit mixte nul
R260 quatre points coplanaires
R261 base de l'espace et produit mixte non nul
R262 base directe et produit mixte strictement positif
R263 trilinéarité du produit mixte
R264 antisymétrie du produit mixte
R266 permutation circulaire et signes des six permutations
R267 produit mixte en base orthonormée directe
R271 déterminant indépendant de la base orthonormée directe, espa
R275 vecteur normal par produit vectoriel des directeurs
R276 plan par un point et un vecteur normal
R277 données qui déterminent un plan
R278 appartenance à un plan par produit mixte ou scalaire
R280 représentation paramétrique d'un plan
R281 réciproque, un système à deux paramètres définit un plan
R282 plan passant par trois points, paramétrage
R283 équation cartésienne d'un plan, réciproque et vecteur normal
R286 équation d'un plan par un vecteur normal
R298 parallélisme et perpendicularité de deux plans
R299 plans sécants et direction de la droite commune
R302 plan médiateur par le milieu, de vecteur normal AB
R303 plan médiateur par produit scalaire avec le milieu
R304 régionnement de l'espace
R306 données qui déterminent une droite de l'espace
R307 intersection de deux plans non parallèles, vecteur directeur
R308 représentation paramétrique d'une droite de l'espace
R309 réciproque, un système à un paramètre définit une droite
R310 droite de l'espace par deux points, paramétrage
R311 système d'équations cartésiennes d'une droite et réciproque
R321 droites parallèles, orthogonales, coplanaires
R325 projeté sur une droite, point le plus proche, distance
R326 formule vectorielle du projeté sur une droite de l'espace
R327 projeté sur une droite, vecteur directeur unitaire
R329 projeté sur un plan, point le plus proche, distance
R330 formule vectorielle du projeté sur un plan
R331 projeté sur un plan, vecteur normal unitaire
R332 projeté sur un plan, vecteurs directeurs orthonormés
R337 distance d'un point à une droite de l'espace
R342 distance à un plan par une équation cartésienne
R344 distance à un plan par produit mixte
R346 distance à un plan par un vecteur normal
R350 perpendiculaire commune à deux droites non parallèles
R355 distance entre deux droites parallèles
R356 distance entre deux droites non parallèles

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R359 | sphère de centre et de rayon donnés | définition | L1:l900-902,L3:l581-583,L7:l1048-1052,L7:l1054 | IX.A.1 | mixte |
| R360 | boule et son inéquation | définition | L7:l1038-1044,l1084 | IX.A.1 | garder L7 |
| R361 | équation cartésienne réduite d'une sphère | propriété | L1:l904-910,L2:l208-214,L3:l586-592,L7:l1056-1058 | IX.A.1 | mixte |
| R362 | équation de la sphère unité | exemple | L7:l1068 | IX.A.1 | garder L7 |
| R363 | équation cartésienne développée d'une sphère | propriété | L1:l912-916,L7:l1060-1062 | IX.A.1 | mixte |
| R364 | réciproque, ensemble vide, point ou sphère | propriété + preuve | L1:l918-936,L7:l1064-1066 | IX.A.1 | mixte |
| R365 | reconnaître une sphère par la forme canonique | méthode | L7:l278,L7:l1070-1072 | IX.A.1 | garder L7 |
| R366 | centre et rayon d'une sphère par son équation | exemple | L1:l938-944 | IX.A.1 | garder L1 |
| R367 | sphère de diamètre [AB] par produit scalaire nul | théorème | L2:l216-220,L3:l594-598,L7:l1074-1078 | IX.A.1 | mixte |
| R368 | équation d'une sphère selon les données | méthode | L7:l274,L7:l1080-1082 | IX.A.1 | garder L7 |
| R369 | intersection d'une sphère et d'un plan | théorème + preuve | L1:l948-962,l966-973,L1:l964,L2:l222-224,L3:l1131-1137,L3:l1144 | IX.A.2 | mixte |
| R370 | plan tangent à une sphère | définition | L1:l977,L3:l1131-1137,L7:l1422-1426,L7:l1436 | IX.A.2 | mixte |
| R371 | plan tangent par produit scalaire | propriété | L7:l1428-1434 | IX.A.2 | garder L7 |
| R372 | intersection d'une sphère et d'une droite | propriété | L3:l1131-1137 | IX.A.2 | garder L3 |
| R373 | point de tangence, projeté du centre | remarque | L3:l1139-1141 | IX.A.2 | garder L3 |
| R374 | plans et droites à paramètre face à une sphère | exemple | L3:l1146-1188 | IX.A.2 | garder L3 |
| R375 | sphère tangente à deux droites non coplanaires | exemple | L2:l385-390 | IX.A.2 | garder L2 |
| R376 | intersection de deux sphères | théorème + preuve | L1:l979-995,L1:l997-1009,L2:l222-224 | IX.A.3 | mixte |
| R377 | rotation vectorielle d'axe orienté | définition | L3:l602-610,L3:l612 | IX.B.1 | garder L3 |
| R378 | matrice d'une rotation dans une base adaptée | proposition | L3:l614-624 | IX.B.1 | garder L3 |
| R379 | rotations, conservation des longueurs et des angles | propriété | L3:l627-629 | IX.B.1 | garder L3 |
| R380 | produit et inverse de matrices de rotation, espace | propriété | L3:l630 | IX.B.1 | garder L3 |
| R381 | réflexion vectorielle par rapport à un plan | définition | L3:l632-640,L3:l642 | IX.B.2 | garder L3 |
| R382 | matrice d'une réflexion dans une base adaptée | proposition | L3:l644-653 | IX.B.2 | à compléter : vecteur K unitaire et base orthonormée directe adaptée |
| R383 | réflexions, conservation des longueurs et des angles | propriété | L3:l655-657 | IX.B.2 | garder L3 |
| R384 | matrice d'une réflexion, égale à son inverse | propriété | L3:l659 | IX.B.2 | garder L3 |
| R385 | symétrie par rapport à une droite, rotation d'angle pi | remarque | L3:l661 | IX.B.2 | garder L3 |

# Extraits des sources

## L1 p. 17, lignes 892-1017
$d(A,\mathcal{P}) = HM = \frac{\left|\vec{n}\cdot\overrightarrow{AM}\right|}{\|\vec{n}\|}$

<!-- p. 18 -->
### VI Sphères

### 1 Généralités

### Définition 9

On appelle sphère de centre A et de rayon R > 0 l'ensemble des points M tels que AM = R.

### Équations cartésiennes dans un repère orthonormé

- La sphère de rayon $R$ dont le centre a pour coordonnées $(a, b, c)$ admet pour équation :

$$
(x - a)^{2} + (y - b)^{2} + (z - c)^{2} = R^{2}
$$

ou encore :

$$
x^{2} + y^{2} + z^{2} - 2 a x - 2 b y - 2 c z + d = 0 \qquad \mathrm{avec} \qquad d = a^{2} + b^{2} + c^{2} - R^{2}.
$$

- Réciproquement, une équation de la forme :

$$
x^{2} + y^{2} + z^{2} - 2 a x - 2 b y - 2 c z + d = 0,
$$

qui s'écrit aussi :

$$
(x - a)^{2} + (y - b)^{2} + (z - c)^{2} + d - a^{2} - b^{2} - c^{2} = 0,
$$

admet des solutions si, et seulement si, $a^{2} + b^{2} + c^{2} - d \geqslant 0$.

L'ensemble des points vérifiant l'équation est alors :

\* réduit au point de coordonnées $(a,b,c)$ si $d = a^{2} + b^{2} + c^{2}$,

\* la sphère de centre $\Omega(a, b, c)$ et de rayon $\sqrt{a^2 + b^2 + c^2 - d}$ si $d < a^2 + b^2 + c^2$.

Ex. 16. L'équation cartésienne $x^{2} + y^{2} + z^{2} + 2x - 4y + 6z = 0$ se réécrit :

$$
(x + 1)^{2} - 1 + (y - 2)^{2} - 4 + (z + 3)^{2} - 9 = 0 \quad \text {soit} \quad (x + 1)^{2} + (y - 2)^{2} + (z + 3)^{2} = 14.
$$

Il s'agit donc d'une équation cartésienne de la sphère de centre $\Omega$ $\begin{vmatrix} -1 \\ 2 \\ -3 \end{vmatrix}$ et de rayon $\sqrt{14}$.

### 2 Problèmes d'intersection

### Intersection d'une sphère et d'un plan

Soit $\mathcal{P}$ un plan et $\mathcal{S}$ une sphère de centre $\Omega$ et de rayon $R$.

Notons $H$ le projeté orthogonal de $\Omega$ sur $\mathcal{P}$. Si $M$ est un point de $\mathcal{P}$, le théorème de Pythagore permet d'écrire :

$$
\Omega M^{2} = \Omega H^{2} + H M^{2} = d^{2} (\Omega , \mathcal {P}) + H M^{2}.
$$

Donc M appartient à la sphère S si, et seulement si :

$$
H M^{2} = R^{2} - d^{2} (\Omega , \mathcal {P}).
$$

![Figure](figures/geometrie-de-l-espace-1-p18-1.jpg)

Ainsi,

- si $d(\Omega, \mathcal{P}) > R$, alors $P \cap S = \varnothing$,

<!-- p. 19 -->
- si $d(\Omega, \mathcal{P}) = R$, alors $P \cap S = \{H\}$,

- si $d(\Omega, \mathcal{P}) < R$, alors $\mathcal{P} \cap \mathcal{S}$ est le cercle inclus dans le plan $\mathcal{P}$ de centre $H$ et de rayon $\sqrt{R^2 - d^2(\Omega, \mathcal{P})}$.

Remarque Dans le cas où l'intersection du plan P et de la sphère est réduite à un point, on dit que le plan P est tangent à la sphère S.

### Intersection de deux sphères

Soit $S_{1}$ et $S_{2}$ deux sphères de centres respectifs $\Omega_{1}$ et $\Omega_{2}$ et de rayons respectifs $r_{1}$ et $r_{2}$.

- Si les deux sphères sont concentriques, c'est-à-dire si $\Omega_1 = \Omega_2$, alors :

\* soit $r_1 = r_2$, et dans ce cas elles sont confondues,

\* soit elles sont d'intersection vide.

- Supposons désormais $\Omega_1 \neq \Omega_2$ et montrons que l'intersection de $S_1$ et $S_2$ est :

\* un point si $\Omega_1\Omega_2 = r_1 + r_2$ ou $\Omega_1\Omega_2 = |r_1 - r_2|$,

\* un cercle si $|r_1 - r_2| < \Omega_1\Omega_2 < r_1 + r_2$,

\* vide sinon.

On se place dans un repère orthonormé adapté centré sur $\Omega_{1}$ tel que $\Omega_{2}$ ait pour coordonnées $(d,0,0)$ avec $d = \Omega_{1}\Omega_{2} > 0$. On est donc ramené à déterminer les solutions du système :

$$
\left\{ \begin{array}{c} x^{2} + y^{2} + z^{2} = r_{1}^{2} \\ (x - d)^{2} + y^{2} + z^{2} = r_{2}^{2} \end{array} \right.
$$

qui est équivalent à :

$$
\left\{ \begin{array}{c} x^{2} + y^{2} + z^{2} = r_{1}^{2} \\ 2 d x = d^{2} + r_{1}^{2} - r_{2}^{2}, \end{array} \right.
$$

ce qui correspond à l'intersection de $S_{1}$ et d'un plan P. On est alors ramené au problème précédent, ce qui permet d'obtenir que l'intersection de $S_{1}$ et $S_{2}$ est un cercle, un point ou l'ensemble vide.

<!-- p. 20 -->
## Démonstrations

Proposition 2 On commence par établir le lemme qui suit.

Lemme

## L2 p. 4, lignes 200-232
$$

![Figure](figures/geometrie-de-l-espace-2-p4-2.jpg)

### Sphères

On se place de nouveau dans l'espace rapporté à un repère orthonormé $\mathcal{R}=(O,\vec{\tau},\vec{j},\vec{k})$.

Proposition 15.15.— Équations cartésiennes des sphères —.

- La sphère $S$ de centre $\Omega(x_{\Omega}, y_{\Omega}, z_{\Omega})$ et de rayon $R$ a pour équation cartésienne :

$$
\forall M (x, y, z) \quad M \in \mathcal {S} \iff \Omega M^{2} = R^{2} \iff (x - x_{\Omega})^{2} + (y - y_{\Omega})^{2} + (z - z_{\Omega})^{2} = R^{2}.
$$

- La sphère $S$ de diamètre $[AB]$ est donnée par :

$$
\forall M \in \mathbb {R}^{3}, \quad M \in \mathcal {S} \iff (\overrightarrow {A M} \cdot \overrightarrow {B M}) = 0.
$$

Intersections sphères/plans et sphères/sphères

L'intersection sphère/plan ou sphère/sphère peut donner l'ensemble vide, un singleton (en cas de tangence) ou un cercle, selon les mêmes configurations que pour les intersections cercles/droites et cercles/cercles dans le plan.

<!-- p. 5 -->
## Méthodes

### Modes de repérage dans l'espace

Dans toutes les méthodes ci-après, l'espace $\mathbb{R}^{3}$ est rapporté à une repère orthonormé direct $\mathcal{R} = (O, \vec{\imath}, \vec{j}, \vec{k})$. On note $M\begin{pmatrix} x \\ y \\ z \end{pmatrix}$ le point de coordonnées $(x, y, z)$ dans le repère $\mathcal{R}$.

## L2 p. 7, lignes 377-398
$$

$$
\mathcal {P}: [ \overrightarrow {A M}, \overrightarrow {A B}, \overrightarrow {A C} ] = 0
$$

Mise en œuvre : exercice 15.1, exercice 15.7

Exemple : si $\mathcal{D}(A, \vec{u})$ et $\mathcal{D}'(A', \vec{u}')$ sont deux droites non coplanaires dans l'espace, comment trouver

<!-- p. 8 -->
la sphère tangente à D en A et tangente à $D'$ en $A'$ ?

On trouve d'abord les équations cartésiennes des plans P et $P'$ orthogonaux à D et $D'$ en A et $A'$ respectivement, grâce à un produit scalaire. On trouve le plan médiateur de $[AA']$ grâce encore à un produit scalaire (faire intervenir le milieu) et l'intersection de ces trois plans donne le centre $\Omega$ de la sphère en résolvant un système linéaire. Le rayon vaudra $r = \Omega A$.

### Droites de l'espace

Méthode 15.7.— Comment passer d’équations cartésiennes à paramétriques

▶ Pour passer d’équations cartésiennes $\mathcal{D}: \left\{ \begin{array}{l} a \cdot x + b \cdot y + c \cdot z + d = 0 \\ a' \cdot x + b' \cdot y + c' \cdot z + d' = 0 \end{array} \right.$, à des équations paramétriques:

① Calculer $(a, b, c) \wedge (a', b', c')$ : un vecteur directeur de $\mathcal{D}$.

## L3 p. 12, lignes 573-669
$$
d (\mathcal {D}_{1}, \mathcal {D}_{2}) = \frac {\left| \det (\overrightarrow {u_{1}} , \overrightarrow {u_{2}} , \overrightarrow {A_{1} A_{2}}) \right|}{\| \overrightarrow {u_{1}} \wedge \overrightarrow {u_{2}} \|}.
$$

Remarque. La deuxième formule découle de la formule du volume du parallélépipède construit à l'aide des vecteurs $\overrightarrow{A_{1}A_{2}},\overrightarrow{u_{1}}$ et $\overrightarrow{u_{2}}$.

### 6 Sphères

Définition 16.12 (Sphère).

Soient $\Omega$ un point du plan et $R$ un réel strictement positif. On appelle sphère de centre $\Omega$ et de rayon $R$, l'ensemble des points $M$ du plan tels que $\Omega M = R$.

<!-- p. 13 -->
Proposition 16.24 ( Équation cartésienne d'une sphère).

La sphère de centre $\Omega(x_{\Omega},y_{\Omega},z_{\Omega})$ et de rayon $R\geqslant0$ admet pour équation:

$$
(x - x_{\Omega})^{2} + (y - y_{\Omega})^{2} + (z - z_{\Omega})^{2} = R^{2}.
$$

Proposition 16.25 ( Caractérisation d'une sphère avec son diamètre). Soit S la sphère de diamètre [AB].

$$
M \in \mathcal {S} \iff \overrightarrow {M A} \cdot \overrightarrow {M B} = 0.
$$

### 7 Transformations vectorielles de l'espace

Définition 16.13 (Rotation).

Soient D une droite vectorielle (c'est-à-dire passant par O) dirigée par $\vec{K}$ et $\theta \in \mathbf{R}$. On appelle rotation vectorielle d'axe D orienté par $\vec{K}$ et d'angle $\theta$, l'application r de l'espace qui à un vecteur $\vec{u}$ associe le vecteur :

$$
\vec {v} = r (\vec {u}) = r_{\theta} (p (\vec {u})) + \vec {u} - p (\vec {u}),
$$

où p est la projection orthogonale sur le plan vectoriel P orthogonal à $\vec{K}$, et $r_{\theta}$ est la rotation vectorielle dans ce plan.

![Figure](figures/geometrie-de-l-espace-4-p13-1.jpg)

Proposition 16.26 (Matrice de rotation).

Soient D une droite vectorielle dirigée et orientée par un vecteur unitaire $\vec{K}$ et $\theta \in R$. Soit r la rotation vectorielle d'axe D et d'angle $\theta$.

Si $\vec{u}$ est de coordonnées $(x,y,z)$ dans une base orthonormée directe $\mathcal{B}=(\vec{I},\vec{J},\vec{K})$, l'image de $\vec{u}$ par r est le vecteur $\vec{v}$ de coordonnées $(x',y',z')$ vérifiant :

$$
\left( \begin{array}{c} x^{\prime} \\ y^{\prime} \\ z^{\prime} \end{array} \right) = R_{\theta} \times \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \quad a v e c R_{\theta} = \left( \begin{array}{ccc} \cos (\theta) & -\sin (\theta) & 0 \\ \sin (\theta) & \cos (\theta) & 0 \\ 0 & 0 & 1 \end{array} \right).
$$

$R_{\theta}$ s'appelle matrice de la rotation r dans la base B.

<!-- p. 14 -->
Remarque.

Les rotations vectorielles de l'espace possèdent les mêmes propriétés que les rotations vectorielles du plan : conservation des longueurs, des mesures d'angles.
De même, $R_{\theta} \times R_{\theta'} = R_{\theta + \theta'}$, $R_{\theta}$ est inversible et $R_{\theta}^{-1} = R_{-\theta}$.

Définition 16.14 (Réflexion).

Soit P un plan vectoriel de l'espace. On appelle réflexion vectorielle ou symétrie vectorielle par rapport au plan P, l'application s de l'espace qui à un vecteur $\vec{u}$ associe le vecteur $\vec{v}=s(\vec{u})$ qui vérifie :

$$
\vec {v} = 2 p (\vec {u}) - \vec {u},
$$

où p est la projection orthogonale sur le plan P.

![Figure](figures/geometrie-de-l-espace-4-p14-1.jpg)

Proposition 16.27 (Matrice de réflexion).

Soit s la symétrie vectorielle par rapport au plan P de vecteur normal $\vec{K}$.
Si $\vec{u}$ est de coordonnées $(x,y,z)$ dans une base orthonormée directe $\mathcal{B}=(\vec{I},\vec{J},\vec{K})$, l'image de $\vec{u}$ par s est le vecteur $\vec{v}=s(\vec{u})$ de coordonnées $(x',y',z')$ vérifiant :

$$
\left( \begin{array}{c} x^{\prime} \\ y^{\prime} \\ z^{\prime} \end{array} \right) = S \times \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \quad a v e c S = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{array} \right).
$$

S s'appelle matrice de la réflexion s dans la base B.

Remarques.

— Les réflexions vectorielles de l'espace possèdent les mêmes propriétés que les symétries vectorielles du plan : conservation des longueurs, des mesures d'angles géométriques.

De même, S est inversible et $S^{-1} = S$.

— La réflexion par rapport à la droite vectorielle $\mathcal{D} = (O, \vec{K})$ correspond à la rotation d'axe $\mathcal{D}$ et d'angle $\pi$.

<!-- p. 15 -->
Méthode 1 : Caractériser un plan

Un plan P est déterminé :

- Soit par la donnée d'un point  $A(x_{A}, y_{A}, z_{A})$  et d'un vecteur  $\vec{n}(a, b, c) \neq \vec{0}$  orthogonal au plan. Le plan P est donc d'équation  $ax + by + cz + d = 0$, puis on détermine d grâce au fait que les coordonnées de A vérifient l'équation du plan. En résumé :

## L3 p. 24, lignes 1123-1188
$$
\begin{array}{r c l} d (M_{0}, \mathcal {D})^{2} & = & \| \overrightarrow {M_{0} M} \|^{2} = (t - 1)^{2} + (-t + 2)^{2} + t^{2} \\ & = & 3 t^{2} - 6 t + 5 \end{array}
$$

admet son minimum pour $t = t_0 = 1$. On trouve alors $d(M_0, \mathcal{D}) = \sqrt{2}$.

√ Le paramètre trouvé t = 1 nous fournit aussi les coordonnées du projeté orthogonal du point $M_{0}$ sur la droite D, on obtient ainsi $H(1, -1, 3)$.

```txt
Méthode 11 : Déterminer la position relative d'une droite ou d'un plan par rapport à une sphère
Soient S une sphère de centre Ω et de rayon R, D une droite et P un plan de l'espace.
• Si d(Ω, P) = R (resp. d(Ω, D) = R), alors P (resp. D) coupe S en un seul point M, on dit que P (resp. D) est tangent(e) à S en M;
• Si d(Ω, P) < R (resp. d(Ω, D) < R), alors P (resp. D) coupe la sphère S en un cercle (resp. deux points distincts);
• Si d(Ω, P) > R (resp. d(Ω, D) > R), alors P (resp. D) ne coupe pas S.
```

### Remarques.

— Dans le cas où le plan P (resp. D) est tangent à S, le point de tangence M est le projeté orthogonal de Ω sur P (resp. D).

<!-- p. 25 -->
— Dans le cas où le plan P coupe S en un cercle, le centre de ce cercle est le projeté orthogonal de $\Omega$, centre de la sphère, sur P et son rayon r vérifie la relation de Pythagore $R^{2}=r^{2}+d(\Omega,\mathcal{P})^{2}$.

### Exemple 16.11

On considère la sphère S d'équation cartésienne $x^{2} + y^{2} + z^{2} + 4x - 2y + 2z + 2 = 0$, le point $A(0,0,b)$ et le vecteur $\vec{u}(2,1,1)$.

1/ Déterminer la position relative des plans $\mathcal{P}_{a}: x + y + z = a$ par rapport à $S$ en fonction du réel $a$.

2/ Déterminer la position relative des droites $D_{b} = A + \text{Vect}(\vec{u})$ par rapport à S en fonction du réel b.

### Solution :

Remarquons tout d'abord que l'on a :

$$
x^{2} + y^{2} + z^{2} + 4 x - 2 y + 2 z + 2 = 0 \iff (x + 2)^{2} + (y - 1)^{2} + (z + 1)^{2} = 2^{2},
$$

donc que S est la sphère de centre $\Omega(-2,1,-1)$ et de rayon R=2.
1/ Calculons la distance $d_{a}$ de $\Omega$ à $P_{a}$ :

$$
d_{a} = \frac {| - 2 + 1 - 1 - a |}{\| \vec {n} (1 , 1 , 1) \|} = \frac {| 2 + a |}{\sqrt {3}}.
$$

On compare alors $d_{a}$ et $R$ et on obtient :

$$
\begin{array}{r c l} d_{a} < R & \Longleftrightarrow & \frac {| 2 + a |}{\sqrt {3}} < 2 \Longleftrightarrow | 2 + a | < 2 \sqrt {3} \\ & \Longleftrightarrow & -2 - 2 \sqrt {3} < a < - 2 + 2 \sqrt {3}. \end{array}
$$

Conclusion, si $a = -2 \pm 2\sqrt{3}$, alors $\mathcal{P}_a$ est tangent à $\mathcal{S}$, si $a \in ]-2-2\sqrt{3}, -2+2\sqrt{3}[$, alors $\mathcal{P}_a \cap \mathcal{S}$ est un cercle et si $a \notin [-2-2\sqrt{3}, -2+2\sqrt{3}]$, alors $\mathcal{P}_a \cap \mathcal{S} = \varnothing$. 2/ La distance $d_b$ de $\Omega$ à $\mathcal{D}_b$ vaut :

$$
d_{b} = \frac {\| \overrightarrow {A \Omega} (-2 , 1 ,-1 - b) \wedge \vec {u} (2 , 1 , 1) \|}{\| \vec {u} \|}) = \frac {\| \vec {n} (2 + b ,-2 b ,-4) \|}{\sqrt {6}} = \frac {\sqrt {5 b^{2} + 4 b + 2 0}}{\sqrt {6}}.
$$

On compare alors $d_{b}$ et $R$ et on obtient :

$$
d_{b} < R \Longleftrightarrow \frac {\sqrt {5 b^{2} + 4 b + 2 0}}{\sqrt {6}} < 2 \Longleftrightarrow 5 b^{2} + 4 b - 4 < 0 \Longleftrightarrow \frac {-2 - 2 \sqrt {6}}{5} < b < \frac {-2 + 2 \sqrt {6}}{5}.
$$

Conclusion, si $b=\frac{-2\pm2\sqrt{6}}{5}$, alors $D_{b}$ est tangente à S, si $b\in\left]\frac{-2-2\sqrt{6}}{5},\frac{-2+2\sqrt{6}}{5}\right[$,
alors $D_{b} \cap S$ est réduit à deux points et si $b \notin \left[\frac{-2 - 2\sqrt{6}}{5}, \frac{-2 + 2\sqrt{6}}{5}\right]$, alors $D_{b} \cap S = \varnothing$.

## L7 p. 6, lignes 266-286
- Th : Distance d'un point à une droite dans l'espace.

### SAVOIR-FAIRE

- Déterminer une équation cartésienne d'un cercle dans le plan connaissant son centre et son rayon aussi bien que son diamètre.

<!-- p. 7 -->
- Déterminer une équation cartésienne d'une sphère dans l'espace connaissant son centre et son rayon aussi bien que son diamètre.

- Déterminer l'ensemble des points du plan d'équation cartésienne $x^2 + y^2 + ax + by + c = 0$.

- Déterminer l'ensemble des points de l'espace d'équation cartésienne $x^{2} + y^{2} + z^{2} + ax + by + cz + d = 0$.

- Déterminer une représentation paramétrique, aussi bien qu'une équation cartésienne de droite dans le plan, connaissant un point et un vecteur directeur, ou un point et un vecteur normal.

- Déterminer une représentation paramétrique de droite, aussi bien que deux équations cartésiennes de droite dans l'espace, connaissant un point et un vecteur directeur, ou un point et un vecteur normal.

- Déterminer un point, un vecteur directeur et un vecteur normal d'une droite connaissant une représentation paramétrique ou une équation cartésienne, dans le plan comme dans l'espace.

- Déterminer une représentation paramétrique aussi bien qu'une équation cartésienne de plan dans l'espace, connaissant un point et deux vecteurs directeurs, ou un point et un vecteur normal.

## L7 p. 18, lignes 1030-1092
On appelle disque de centre $\Omega$ et de rayon $R$ l'ensemble des points $M$ du plan tels que $\Omega M \leq R$.

Conséquence

Soit $\Omega(x_{\Omega}; y_{\Omega})$ un point du plan muni d'un repère orthonormal $(O; \vec{i}, \vec{j})$ et $R \geq 0$. $M(x; y)$ appartient au disque de centre $\Omega$ et de rayon $R \underline{\mathbf{ssi}} (x - x_{\Omega})^2 + (y - y_{\Omega})^2 \leq R^2$.

<!-- p. 19 -->
Conséquence

Soit Ω(xΩ; yΩ; zΩ) un point de l'espace muni d'un repère orthonormal (O; i, j, k) et R ≥ 0. M(x; y; z) appartient à la boule de centre Ω et de rayon R ssi (x - xΩ)2 + (y - yΩ)2 + (z - zΩ)2 ≤ R2.

Soit Ω un point de l'espace et R ≥ 0.

On appelle boule de centre Ω et de rayon R l'ensemble des points M de l'espace tels que ΩM ≤ R.

### 1. 2. Sphères et boules de l'espace

Rappel : Une sphère de l'espace est définie comme l'ensemble des points équidistants à un point, appelé centre de la sphère. Conséquence : Une sphère est donc définie par un point (son centre) et un réel ≥ 0 (le rayon de la sphère).

Définition : sphère de l'espace

Soit $\Omega$ un point de l'espace et $R\geq 0$. Le point $M$ est un point de la sphère $\mathfrak{S}$ de centre $\Omega$ et de rayon $R$ si $\Omega M = R$.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p19-2.jpg)

Propriété : Équation cartésienne réduite d'une sphère

Soit $\Omega(x_{\Omega}; y_{\Omega}; z_{\Omega})$ un point de l'espace muni d'un repère orthonormal ($O; \vec{l}, \vec{j}, \vec{k}$) et $R \geq 0$. $M(x; y; z)$ appartient à la sphère $\mathfrak{S}$ de centre $\Omega$ et de rayon $R \underline{\mathbf{ssi}} (x - x_{\Omega})^2 + (y - y_{\Omega})^2 + (z - z_{\Omega})^2 = R^2$. L'équation $(x - x_{\Omega})^2 + (y - y_{\Omega})^2 + (z - z_{\Omega})^2 = R^2$ s'appelle équation (cartésienne) réduite de la sphère $\mathfrak{S}$.

Théorème : Équation cartésienne d'une sphère

Dans l'espace muni d'un repère orthonormal $(O; \vec{i}, \vec{j}, \vec{k})$, toute sphère admet une équation cartésienne de la forme $x^2 + y^2 + z^2 + ax + by + cz + d = 0$.

Réciproque : Équation cartésienne d'une sphère

Dans l'espace $\mathcal{E}$ muni d'un repère orthonormal $(O; \vec{i}, \vec{j}, \vec{k})$, L'ensemble des points $M(x; y; z)$ vérifiant $x^2 + y^2 + z^2 + ax + by + cz + d = 0$ est soit vide, soit un point, soit une sphère.

Remarque: $x^{2} + y^{2} + z^{2} = 1$ est l'équation de la sphère de centre l'origine du repère et de rayon 1.

Méthode

Pour déterminer l'ensemble des points $M(x; y; z)$ vérifiant $x^2 + y^2 + z^2 + ax + by + cz + d = 0$, on réduit l'expression sous forme canonique.

Propriété : Sphère défini par son diamètre

Soit A et B deux points de l'espace.

La sphère de diamètre [AB] est l'ensemble des points M de l'espace tels que :  $\overrightarrow{MA}.\overrightarrow{MB} = 0$.

Utilisation

L'utilisation du produit scalaire permet de trouver l'équation cartésienne de la sphère dont on connaît le diamètre.

Définition : Boule

### 2. Droites dans le plan

2.1. Définition

Définition : Vecteur normal à une droite

Soit D une droite du plan. Le vecteur non nul $\vec{n}$ est un vecteur normal de D s'il est orthogonal à un vecteur de D.

## L7 p. 24, lignes 1414-1444
Pour déterminer celui des deux demi-espaces qui convient, on choisit un point $A$ qui n'appartient pas à la frontière (si possible l'origine du repère), et on vérifie si ses coordonnées vérifient ou non l'inéquation.

Si les coordonnées de ce point $A$ vérifient l'inéquation, alors le demi-espace est celui de frontière $\mathcal{P}$ contenant le point $A$.

Sinon, il s'agit du demi-espace de frontière $\mathcal{P}$ ne contenant pas le point $A$.

### 3. 7. Plan tangent à une sphère

Définition

Soit S une sphère de centre Ω et A un point de S.

Le plan tangent en A à S est le plan passant par A et de vecteur normal  $\overrightarrow{A\Omega}$.

Conséquence

Soit S une sphère de centre Ω et A un point de S.

Soit P le plan tangent à S en A.

$M \in P \Leftrightarrow \overrightarrow{AM}. \overrightarrow{A\Omega} = 0.$

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p24-4.jpg)

<!-- p. 25 -->
Remarque : Expliquons la non proportionnalité de  $(a ; b ; c)$  et  $(a^{\prime} ; b^{\prime} ; c^{\prime})$.

Une droite est définie par l'intersection de deux plans non parallèles.

Notons  $ax + by + cz + d = 0$  et  $a^{\prime}x + b^{\prime}y + c^{\prime}z + d^{\prime} = 0$  les deux équations de ces deux plans.
