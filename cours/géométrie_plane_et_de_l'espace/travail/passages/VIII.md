# Dossier de la partie VIII

## Plan

I. Vecteurs et repérage dans le plan
II. Produit scalaire et produit mixte dans le plan
III. Droites du plan
IV. Cercles et transformations vectorielles du plan
V. Vecteurs, repérage et produit scalaire dans l'espace
VI. Produit vectoriel et produit mixte dans l'espace orienté
VII. Plans et droites de l'espace
VIII. Projections et distances dans l'espace
  A. Projection orthogonale d'un point
    1. Projeté sur une droite
    2. Projeté sur un plan
    3. Calcul des coordonnées du projeté
  B. Distances
    1. Distance d'un point à une droite
    2. Distance d'un point à un plan
    3. Perpendiculaire commune et distance entre deux droites
IX. Sphères et transformations vectorielles de l'espace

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
| VIII | paramètre d'un point sur une droite | $t$ | $\lambda$ (L1) |
| VIII | droites de la perpendiculaire commune | $\mathcal{D}_1, \mathcal{D}_2$ | $\mathcal{D}, \mathcal{D}'$ (L2) |
| VIII | perpendiculaire commune | $\Delta$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | | Écrire « orthonormé » (et non « orthonormal »), virgules et non points-virgules dans les couples, bases et produits mixtes. |
| D2 | toutes | | Une équation cartésienne s'écrit toujours avec second membre nul : ax + by + c = 0. Les exemples de L5 (ax + by = c) gardent leurs résultats, réécrits sous cette forme si l'énoncé général est utilisé ; dans les formules de L5, remplacer c par -c. |
| D6 | toutes | | Dans le plan les angles sont orientés, modulo 2π. Dans l'espace ils ne le sont pas et sont pris dans [0, π], donc leur sinus est positif ou nul. |
| D44 | VIII | R344,R346 | L1 l873 et l889 : la distance est celle de M, et non de A. L2 l167 : produit mixte entre crochets au numérateur. L1 l1153 : lire c(z_A + λc). |
| D45 | VIII | R351 | L2 l420 : le second plan est dirigé par u' et u ∧ u' (comme dans L3 et dans l'exemple). |
| D46 | VIII | R349 | L3 l1067 : le plan est (BCD), et non (ABC). |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| geometrie-de-l-espace-1-p15-1.jpg | projeté H de A sur D, distance d et point M de D | R325 |
| geometrie-de-l-espace-1-p16-2.jpg | parallélogramme sur A, u et M, hauteur MH | R337 |
| geometrie-de-l-espace-1-p16-4.jpg | projeté H de A sur le plan P et point M de P | R329, R328 |
| geometrie-de-l-espace-1-p17-3.jpg | parallélépipède sur u, v et AM, hauteur MH | R344 |
| geometrie-de-l-espace-2-p3-1.jpg | projeté orthogonal H de M0 sur le plan P | R328 |
| geometrie-de-l-espace-2-p4-2.jpg | point M0 et droite D passant par A dirigée par u | R337 |
| geometrie-de-l-espace-4-p11-1.jpg | projeté H de M0 sur D passant par A | R337 |
| geometrie-de-l-espace-4-p12-1.jpg | perpendiculaire commune Δ à D1 et D2, pieds H1 et H2 | R350 |
| geometrie-du-plan-et-de-l-espace-3-p26-2.jpg | distances de M aux points de P, minimum en H | R329 |
| geometrie-du-plan-et-de-l-espace-3-p26-3.jpg | projeté H de M sur P, vecteur normal n | R346 |
| geometrie-du-plan-et-de-l-espace-3-p27-1.jpg | projeté H de M sur D, points A et B, vecteur u | R337 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l537-893 | l'espace est muni d'un repère orthonormé direct (O, i, j, k) |
| L2:l1-224 | résumé de cours dans l'espace ; bases et repères orthonormés, directs pour les produits vectoriel et mixte |
| L2:l226-494 | l'espace est rapporté à un repère orthonormé direct (O, i, j, k) |
| L3:l76-1188 | l'espace est muni d'un repère orthonormé direct (O, i, j, k) |
| L7:l1552-1609 | géométrie de l'espace, repère orthonormal direct |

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
R361 équation cartésienne réduite d'une sphère
R363 équation cartésienne développée d'une sphère
R364 réciproque, ensemble vide, point ou sphère
R367 sphère de diamètre [AB] par produit scalaire nul
R369 intersection d'une sphère et d'un plan
R371 plan tangent par produit scalaire
R372 intersection d'une sphère et d'une droite
R376 intersection de deux sphères
R378 matrice d'une rotation dans une base adaptée
R379 rotations, conservation des longueurs et des angles
R380 produit et inverse de matrices de rotation, espace
R382 matrice d'une réflexion dans une base adaptée
R383 réflexions, conservation des longueurs et des angles
R384 matrice d'une réflexion, égale à son inverse

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R324 | projeté orthogonal d'un point sur une droite de l'espace | définition | L1:l739 | VIII.A.1 | garder L1 |
| R325 | projeté sur une droite, point le plus proche, distance | théorème + preuve | L1:l741-751,L1:l743,L3:l518-520 | VIII.A.1 | mixte |
| R326 | formule vectorielle du projeté sur une droite de l'espace | propriété | L7:l1603-1607 | VIII.A.1 | garder L7 |
| R327 | projeté sur une droite, vecteur directeur unitaire | corollaire | L7:l1609 | VIII.A.1 | garder L7 |
| R328 | projeté orthogonal d'un point sur un plan | définition | L1:l808,L1:l810,L2:l145-149,L2:l159 | VIII.A.2 | mixte |
| R329 | projeté sur un plan, point le plus proche, distance | théorème + preuve | L1:l810,L1:l812,L2:l151-157,l161-163,L3:l418-420,L7:l1552-1560,L7:l1562 | VIII.A.2 | mixte |
| R330 | formule vectorielle du projeté sur un plan | propriété | L7:l1579-1583 | VIII.A.2 | garder L7 |
| R331 | projeté sur un plan, vecteur normal unitaire | corollaire | L7:l1585 | VIII.A.2 | garder L7 |
| R332 | projeté sur un plan, vecteurs directeurs orthonormés | corollaire | L7:l1587 | VIII.A.2 | garder L7 |
| R333 | déterminer le projeté sur un plan ou une droite | méthode | L1:l753,l814,L3:l993-1001,L7:l294,L7:l1577 | VIII.A.3 | mixte |
| R334 | projeté de (3,2,2) sur une droite paramétrée | exemple | L1:l755-771 | VIII.A.3 | garder L1 |
| R335 | projeté de (2,3,1) sur le plan 2x + y = 3 | exemple | L1:l816-834 | VIII.A.3 | garder L1 |
| R336 | projetés de (1,0,1) sur un plan et une droite | exemple | L3:l1004-1022 | VIII.A.3 | garder L3 |
| R337 | distance d'un point à une droite de l'espace | théorème + preuve | L1:l775-786,L1:l788-800,L1:l802,L2:l192-200,L2:l202,L3:l522-530,L3:l532,L7:l1589-1599,L7:l1601 | VIII.B.1 | mixte |
| R338 | distance à une droite par bilinéarité | preuve | L3:l534-544 | VIII.B.1 | autre preuve de R337 |
| R339 | calculer la distance d'un point à une droite de l'espace | méthode | L3:l1073-1088,L7:l292 | VIII.B.1 | mixte |
| R340 | distance de (3,2,2) à une droite | exemple | L1:l773 | VIII.B.1 | garder L1 |
| R341 | distance à une droite, trois méthodes | exemple | L3:l1090-1129 | VIII.B.1 | garder L3 |
| R342 | distance à un plan par une équation cartésienne | théorème + preuve | L1:l845-853,L1:l1150-1156,L2:l165-167,L3:l422-428,L7:l1564-1572 | VIII.B.2 | mixte |
| R343 | distance à un plan par équation, avec le vecteur normal | preuve | L3:l455-473 | VIII.B.2 | autre preuve de R342 |
| R344 | distance à un plan par produit mixte | propriété + preuve | L1:l859-865,l869-873,L1:l867,L2:l165-167,L3:l422-428 | VIII.B.2 | mixte |
| R345 | distance à un plan par linéarité du déterminant | preuve | L3:l430-440 | VIII.B.2 | autre preuve de R344 |
| R346 | distance à un plan par un vecteur normal | propriété + preuve | L1:l877-893,L2:l165-167,L3:l422-428,L3:l443-453,L7:l1564-1572,L7:l1574 | VIII.B.2 | mixte |
| R347 | calculer la distance d'un point à un plan | méthode | L3:l1024-1038,L7:l292 | VIII.B.2 | mixte |
| R348 | distance de (2,3,1) au plan 2x + y = 3 | exemple | L1:l837-841 | VIII.B.2 | garder L1 |
| R349 | distances à deux plans, deux méthodes | exemple | L3:l1040-1071 | VIII.B.2 | garder L3 |
| R350 | perpendiculaire commune à deux droites non parallèles | proposition | L3:l549-557,L3:l559 | VIII.B.3 | garder L3 |
| R351 | déterminer la perpendiculaire commune, droites non parallèles | méthode | L2:l414-422 | VIII.B.3 | garder L2 |
| R352 | déterminer une perpendiculaire commune, droites parallèles | méthode | L2:l464-474 | VIII.B.3 | garder L2 |
| R353 | perpendiculaire commune à deux droites parallèles | exemple | L2:l476-494 | VIII.B.3 | garder L2 |
| R354 | distance entre deux droites | définition | L3:l561-563 | VIII.B.3 | garder L3 |
| R355 | distance entre deux droites parallèles | proposition | L3:l565-569 | VIII.B.3 | garder L3 |
| R356 | distance entre deux droites non parallèles | proposition | L3:l571-575 | VIII.B.3 | garder L3 |
| R357 | origine de la formule, volume du parallélépipède | remarque | L3:l577 | VIII.B.3 | garder L3 |
| R358 | perpendiculaire commune et distance de deux droites | exemple | L2:l424-461 | VIII.B.3 | garder L2 |

# Extraits des sources

## L1 p. 14, lignes 731-901
est un système d'équations cartésiennes de la droite D, les deux équations cartésiennes obtenues étant les équations de deux plans d'intersection D.

<!-- p. 15 -->
### 3 Projection d'un point sur une droite ou sur un plan Projeté orthogonal sur une droite

Soit D une droite et A un point de l'espace. Dans un plan contenant A et D, la droite passant par A et perpendiculaire à D intersecte celle-ci en un point H appelé projeté orthogonal du point A sur la droite D.

Pour tout point M de D, les vecteurs $\overrightarrow{AH}$ et $\overrightarrow{HM}$ sont orthogonaux. Donc, par le théorème de Pythagore, $AM^{2}=AH^{2}+HM^{2}$, ce qui donne $AM^{2}\geqslant AH^{2}$

![Figure](figures/geometrie-de-l-espace-1-p15-1.jpg)

$$
M = H
$$

avec égalité si, et seulement si, $M=H$. Le point $H$ est

donc le point de D le plus proche de A. La distance AH s'appelle distance de A à D et est notée $d(A, \mathcal{D})$.

En utilisant les différents modes de définition d'une droite D, on peut expliciter les coordonnées du projeté orthogonal d'un point sur D et donc calculer sa distance à la droite D.

Soit $\mathcal{D}$ la droite paramétrée par $\left\{ \begin{array}{ll}x = 2 + \lambda \\ y = 1 - \lambda \\ z = 1 + \lambda \end{array} \right.$ avec $\lambda \in \mathbb{R}$.

Ex. 11. Déterminons le projeté orthogonal du point $M$ $\left|\begin{array}{l}3\\2\\2\end{array}\right.$ sur la droite $\mathcal{D}$.

Notons $H \left| \begin{array}{c} x_{H} \\ y_{H} \\ z_{H} \end{array} \right.$ ce projeté orthogonal. Soit $\lambda \in IR$ tel que :

$$
x_{H} = 2 + \lambda , y_{H} = 1 - \lambda \mathrm{et} z_{H} = 1 + \lambda .
$$

Le vecteur $\vec{u}$ $\left|\begin{array}{c}1\\ -1\\ 1\end{array}\right.$ est un vecteur directeur de la droite D donc $\vec{u}\cdot\overrightarrow{MH}=0$ puis :

$$
(-1 + \lambda) - (-1 - \lambda) + (-1 + \lambda) = 0 \quad \text { donc } \quad \lambda = \frac {1}{3}.
$$

On en déduit que $H$ a pour coordonnées $\left( \begin{array}{l}7 / 3\\ 2 / 3\\ 4 / 3 \end{array} \right)$.

Ex. 12. Calculons maintenant la distance entre le point M et la droite D, c'est-à-dire la longueur MH. En reprenant ce qui précède, on a $\overrightarrow{MH}\left(-\frac{2}{3}, -\frac{4}{3}, -\frac{2}{3}\right)$ puis $MH = \frac{2\sqrt{6}}{3}$.

On peut calculer directement la distance d'un point à une droite sans passer par la détermination du projeté orthogonal, comme le montre la proposition qui suit.

<!-- p. 16 -->
### Chapitre 17. Géométrie élémentaire de l'espace

Proposition 13

Soit $\mathcal{D} = A + \mathrm{Vect}(\vec{u})$ une droite et $M$ un point de l'espace. La distance de $M$ à $\mathcal{D}$ est donnée par :

$$
d (M, \mathcal {D}) = \frac {\left\| \overrightarrow {\vec {u}} \wedge \overrightarrow {A M} \right\|}{\| \overrightarrow {\vec {u}} \|}.
$$

Démonstration. Notons H le projeté orthogonal du point M sur la droite D.

En calculant de deux façons l'aire du parallélogramme $(A, A + \vec{u}, M + \vec{u}, M)$, on obtient l'égalité :

$$
\left| \left| \vec {u} \wedge \overrightarrow {A M} \right| \right| = \| \vec {u} \| M H
$$

(cf. remarque de la page 623). On en déduit que la distance de M à D est donnée par :

$$
d (M, \mathcal {D}) = \frac {\left\| \vec {u} \wedge \overrightarrow {A M} \right\|}{\| \vec {u} \|}.
$$

![Figure](figures/geometrie-de-l-espace-1-p16-2.jpg)

### Projeté orthogonal sur un plan

Soit P un plan et A un point de l'espace. La droite passant par A et perpendiculaire au plan P intersecte celui-ci en un point H appelé projeté orthogonal du point A sur le plan P.

![Figure](figures/geometrie-de-l-espace-1-p16-4.jpg)

Pour tout point M de P, les vecteurs $\overrightarrow{AH}$ et $\overrightarrow{HM}$ sont orthogonaux. Donc, par le théorème de Pythagore, $AM^{2} = AH^{2} + HM^{2}$, ce qui donne $AM^{2} \geqslant AH^{2}$ avec égalité si, et seulement si, M = H. Le point H est donc le point de P le plus proche de A. La distance AH s'appelle distance de A à P et est notée $d(A, \mathcal{P})$.

En utilisant les différents modes de définition d'un plan, on peut expliciter les coordonnées du projeté orthogonal d'un point sur P et donc calculer sa distance au plan P.

Soit $\mathcal{P}$ le plan d'équation cartésienne $2x + y = 3$ et $A\left|\begin{array}{l}2\\ 3\\ 1\end{array}\right.$.

Ex. 13. Déterminons le projeté orthogonal de A sur P.

Le vecteur $\vec{u}\left|\begin{matrix}2\\ 1\\ 0\end{matrix}\right.$ est normal au plan P, donc est un vecteur directeur de la perpendiculaire à P

passant par A. En notant $H \left| \begin{array}{c} x_{H} \\ y_{H} \\ z_{H} \end{array} \right.$ le projeté orthogonal de A sur P, il existe $\lambda \in IR$ tel que :

$$
x_{H} = 2 + 2 \lambda , \quad y_{H} = 3 + \lambda \quad \text { et } \quad z_{H} = 1.
$$

Le point H appartient au plan P donc :

$$
2 (2 + 2 \lambda) + (3 + \lambda) = 3 \quad \mathrm{d}^{\prime} \mathrm{o} \dot {\mathrm{u}} \quad \lambda = -\frac {4}{5},
$$

ce qui donne $x_{H} = \frac{2}{5}$, $y_{H} = \frac{11}{5}$ et $z_{H} = 1$.

<!-- p. 17 -->
Ex. 14. Calculons maintenant la distance entre du point A au plan P, c'est-à-dire la longueur AH. En reprenant le paramétrage précédent, le vecteur $\overrightarrow{AH}$ a pour coordonnées $(2\lambda, \lambda, 0)$ puis :

$$
A H = | \lambda | \sqrt {2^{2} + 1^{2} + 0^{2}} = \frac {4 \sqrt {5}}{5}.
$$

La proposition qui suit permet de calculer directement la distance d'un point à un plan dont on dispose d'une équation cartésienne.

Proposition 14

Soit $(a,b,c)\in\mathbb{R}^{3}\setminus\{(0,0,0)\}$ et $d\in\mathbb{R}$. Considérons $\mathcal{P}$ le plan d'équation cartésienne $ax+by+cz+d=0$. Si $A\left|\begin{array}{c}x_{A}\\y_{A}\\z_{A}\end{array}\right.$ est un point de l'espace, alors la distance de $A$ à $\mathcal{P}$ est donnée par:

$$
d (A, \mathcal {P}) = \frac {| a x_{A} + b y_{A} + c z_{A} + d |}{\sqrt {a^{2} + b^{2} + c^{2}}}.
$$

Exo 17.9

.Démonstration page 638.

Remarque Soit $\mathcal{P}=A+\operatorname{Vect}(\vec{u},\vec{v})$ un plan et M un point de l'espace.

En calculant de deux façons le volume du parallélépipède construit sur les points $A$, $A + \vec{u}$, $A + \vec{v}$ et $M$, on obtient l'égalité :

$$
\big | [ \vec {u}, \vec {v}, \overrightarrow {A M} ] \big | = \underbrace {\| \vec {u} \wedge \vec {v} \|}_{\text {base}} \times \underbrace {M H}_{\text {hauteur}},
$$

![Figure](figures/geometrie-de-l-espace-1-p17-3.jpg)

donc la distance de M à P est donnée par :

$$
d (A, \mathcal {P}) = \frac {\left| [ \vec {u} , \vec {v} , \overrightarrow {A M} ] \right|}{\| \vec {u} \wedge \vec {v} \|}.
$$

$\vec{n}$

Ex. 15. Donnons une expression de la distance d'un point M au plan P passant par un point A et normal à un vecteur $\vec{n}$ non nul. En notant H le projeté orthogonal de M sur P, on a :

$\mathcal{P}$

$\mathcal{P}$

$\vec{n}\cdot \overrightarrow{AM} = \vec{n}\cdot \overrightarrow{AH} +\vec{n}\cdot \overrightarrow{HM}.$

Or, $\vec{n} \cdot \overrightarrow{AH} = 0$

$\overrightarrow{HM}$

Or, $\vec{n} \cdot \overrightarrow{AH} = 0$ puisque $\vec{n}$ est orthogonal à $\mathcal{P}$ qui contient $A$ et $H$. D'autre part, puisque $\vec{n}$ et $\overrightarrow{HM}$ sont colinéaires, on a $|\vec{n} \cdot \overrightarrow{HM}| = \| \vec{n} \| \times HM$. Donc $d(A, \mathcal{P}) = HM = \frac{|\vec{n} \cdot \overrightarrow{AM}|}{\|\vec{n}\|}$.

a $|\vec{n}\cdot \overrightarrow{HM}| = ||\vec{n}||\times HM$

$d(A,\mathcal{P}) = HM = \frac{\left|\vec{n}\cdot\overrightarrow{AM}\right|}{\|\vec{n}\|}$

<!-- p. 18 -->
### VI Sphères

### 1 Généralités

### Définition 9

## L1 p. 22, lignes 1142-1156
- Soit $M\left|\begin{array}{l}x\\y\\z\end{array}\right.$ un point de l'espace. Le calcul du produit scalaire suivant :

$$
\vec {n} \cdot \overrightarrow {A M} = a (x - \alpha) + b (y - \beta) + c (z - \gamma) = a x + b y + c z + d
$$

montre que $M$ appartient à l'ensemble $\mathcal{P}$ si, et seulement si, $\vec{n} \cdot \overrightarrow{AM} = 0$. Cela montre que $\mathcal{P}$ est le plan passant par $A$ de vecteur normal $\vec{n}$.

Proposition 14 Le vecteur $\vec{n}\left|\begin{array}{c}a\\b\\c\end{array}\right.$ est normal au plan $\mathcal{P}$, donc il existe $\lambda\in\mathbb{R}$ tel que $H$ ait pour coordonnées $(x_{A}+\lambda a,y_{A}+\lambda b,z_{A}+\lambda c)$. De plus, le point $H$ appartient au plan $\mathcal{P}$, donc:

$$
a (x_{A} + \lambda a) + b (y_{A} + \lambda b) + c (z + \lambda c) + d = 0 \quad \text {puis} \quad \lambda = \frac {-d - a x_{A} - b y_{A} - c z_{A}}{a^{2} + b^{2} + c^{2}}.
$$

Ainsi, $AH = |\lambda| \sqrt{a^{2} + b^{2} + c^{2}} = \frac{|ax_{A} + by_{A} + cz_{A} + d|}{\sqrt{a^{2} + b^{2} + c^{2}}}$.

## L2 p. 3, lignes 137-175
$$
(a, b, c) \neq (0, 0, 0)
$$

Réciproquement, pour tout triplet $(a,b,c)\neq (0,0,0)$, l'ensemble des points de l'espace vérifiant l'équation ci-dessus est un plan $\mathcal{P}$ de vecteur normal $\vec{n}$ de coordonnées $(a,b,c)$ et de de direction le plan vectoriel $\vec{\mathcal{P}}$ d'équation cartésienne $ax + by + cz = 0$.

### Distance d'un point à un plan

Proposition 15.10.— Projeté orthogonal sur un plan —. Soit P un plan et  $M_{0}$  un point de  $R^{3}$.

Il existe un point H de  $R^{3}$, unique, tel que  $\left\{\begin{array}{l}\bullet\quad H\in\mathcal{P}\\ \bullet\quad\overrightarrow{HM_{0}}\perp\vec{\mathcal{P}}\end{array}\right.$.

Le point H est appelé le projeté orthogonal de  $M_{0}$  sur P.

Remarque : le point $H$ est le point de $\mathcal{P}$ le plus proche de $M_{0}$, c'est-à-dire que $M_{0}H$ est la plus petite distance entre $M_{0}$ et un point de $\mathcal{P}$ :

$$
M_{0} H = \min \{M_{0} M; M \in \mathcal {P} \}
$$

Cette distance minimale entre $M_0$ et un point de $\mathcal{P}$ est la distance du point $M_0$ au plan $\mathcal{P}$, on la note $d(M_0, \mathcal{P})$ :

![Figure](figures/geometrie-de-l-espace-2-p3-1.jpg)

$$
d (M_{0}, \mathcal {P}) = \min \{M_{0} M; M \in \mathcal {P} \} = M_{0} H
$$

Proposition 15.11.— Distance d'un point à un plan —. Dans l'espace  $\mathbb{R}^{3}$  rapporté à un ROND, on considère un point  $M_{0}(x_{0},y_{0},z_{0})$  et un plan  $\mathcal{P}$  d'équation cartésienne  $ax+by+cz+d=0$, de vecteur normal  $\vec{n}\begin{pmatrix} a \\ b \\ c \end{pmatrix}$, de repère  $(A,\vec{v}_{1},\vec{v}_{2})$. Pour tout point  $M_{0}$  de  $E$  de coordonnées  $(x_{0},y_{0},z_{0})$, on a :

$d(M,\mathcal{P})=\frac{\left|\overrightarrow{AM_{0}},\vec{v}_{1},\vec{v}_{2}\right|}{\|\vec{v}_{1}\wedge\vec{v}_{2}\|}=\frac{\left|\overrightarrow{AM_{0}}\cdot\vec{n}\right|}{\|\vec{n}\|}=\frac{|ax_{0}+by_{0}+cz_{0}+d|}{\sqrt{a^{2}+b^{2}+c^{2}}}$

<!-- p. 4 -->
Proposition 15.12.— Équations cartésiennes des droites de l'espace

Les droites de l'espace $\mathbb{R}^3$ sont données par des équations de la forme:

$\left\{\begin{array}{l}ax+by+cz+d=0\\a'x+b'y+c'z+d'=0\end{array}\right.$

## L2 p. 4, lignes 184-210
Une droite est l'intersection de deux plans non parallèles, d'où la propriété :

![Figure](figures/geometrie-de-l-espace-2-p4-1.jpg)

### Équations paramétriques d'une droite

Proposition 15.13.— Équations paramétriques des droites de l'espace —. La droite D passant par le point  $A(x_{A},y_{A},z_{A})$  et dirigée par le vecteur non nul  $\vec{u}=(\alpha,\beta,\gamma)$  est déterminée par les équations paramétriques :  $\left\{\begin{aligned}x&=x_{A}+t\cdot\alpha\\ y&=y_{A}+t\cdot\beta\\ z&=z_{A}+t\cdot\gamma\end{aligned}\right.$,  $t\in R$.

### Distance d'un point à une droite

Proposition 15.14.— Distance d'un point à une droite de l'espace

Étant donné un point $M_{0}$ de l'espace et une droite $\mathcal{D}$ passant par un point $A$ et dirigée par un vecteur non nul $\vec{u}$, la distance du point $M_{0}$ à la droite $\mathcal{D}$ est obtenue par :

$$
d (M_{0}, \mathcal {D}) = \frac {\| \overrightarrow {M_{0} A} \wedge \vec {u} \|}{\| \vec {u} \|}
$$

![Figure](figures/geometrie-de-l-espace-2-p4-2.jpg)

### Sphères

On se place de nouveau dans l'espace rapporté à un repère orthonormé $\mathcal{R}=(O,\vec{\tau},\vec{j},\vec{k})$.

Proposition 15.15.— Équations cartésiennes des sphères —.

- La sphère $S$ de centre $\Omega(x_{\Omega}, y_{\Omega}, z_{\Omega})$ et de rayon $R$ a pour équation cartésienne :

## L2 p. 8, lignes 406-494
② Calculer $\vec{n}' = \vec{n} \wedge \vec{u}$.

③ Déterminer des équations des plans $\mathcal{P}: \overrightarrow{AM} \cdot \vec{n} = 0$ et $\mathcal{P}': \overrightarrow{AM} \cdot \vec{n}' = 0$.

④ Regrouper les deux équations à trois inconnues.

### Mise en œuvre : exercice 15.2, exercice 15.3

☐ Méthode 15.8.— Comment calculer une perpendiculaire commune à deux droites non parallèles

Soit D et D' deux droites non parallèles de l'espace. Voici une démarche infaillible :

① Trouver deux points A et A' puis deux vecteurs directeurs  $\vec{u}$  et  $\vec{u}'$  respectivement pour les droites D et D'.

② Déterminer des équations cartésiennes des plans  $\mathcal{P}(A, \vec{u}, \vec{u} \wedge \vec{u}')$  et  $\mathcal{P}'(A', \vec{u}, \vec{u} \wedge \vec{u}')$.

③ Regrouper ces deux équations pour former le système d'équations cartésiennes de la perpendiculaire commune à D et D'.

Exemple : déterminer la perpendiculaire commune entre la droite $\mathcal{D}:\left\{\begin{array}{l}2x+5y+z=9\\x+3y+2z=5\end{array}\right.$ et la droite $\mathcal{D}'\left\{\begin{array}{l}2x+3y-3z=7\\x+2y-z=5\end{array}\right.$. Déterminer ensuite les points $H$ et $H'$ appartenant à chacune de ces droites où la distance est atteinte, puis la distance entre les deux droites $\mathcal{D}$ et $\mathcal{D}'$. Comment peut-on vérifier le résultat précédent?

<!-- p. 9 -->
Un vecteur directeur de la droite $\mathcal{D}$ est $\vec{u} = (2,5,1) \wedge (1,3,2) = (7,-3,1)$ et un vecteur directeur de la droite $\mathcal{D}'$ est $\vec{u}' = (2,3,-3) \wedge (1,2,-1) = (3,-1,1)$.

La droite D passe par le point A(2,1,0) et la droite $D'$ passe par le point A'(-1,3,0).

En posant $\vec{v} = \vec{u} \wedge \vec{u}' = (-2, -4, 2) = -2 \cdot (1, 2, -1)$, puis le plan $\mathcal{P}$ passant par $A$ et dirigé par les vecteurs $\vec{u}$ et $\vec{v}$ et enfin le plan $\mathcal{P}'$ passant par le point $A'$ et dirigé par les vecteurs $\vec{u}'$ et $\vec{v}$, alors on dispose déjà des équations cartésiennes :

$$
\begin{array}{r c l} \forall M (x, y, z) \in \mathbb {R}^{3}, & M \in \mathcal {P} \iff [ \overrightarrow {A M}, \vec {u}, \vec {v} ] = 0 & \Longleftrightarrow \quad \left| \begin{array}{ccc} x - 2 & 7 & -2 \\ y - 1 & -3 & -4 \\ z & 1 & 2 \end{array} \right| = 0 \\ & \Longleftrightarrow & x + 8 y + 17 z = 10. \end{array}
$$

De la même façon, le plan $\mathcal{P}'$ a pour équation cartésienne : $-x + 4y + 7z = 13$.

L'intersection des deux plans $\mathcal{P}$ et $\mathcal{P}'$ fournit la perpendiculaire commune $\Delta$ aux droites $\mathcal{D}$ et $\mathcal{D}'$ :

$$
\Delta : \left\{ \begin{array}{l} x + 8 y + 17 z = 10 \\ -x + 4 y + 7 z = 13 \end{array} \right..
$$

La distance entre les deux droites est la distance entre les points $H$ et $H'$, respectivement points d'intersection entre $\mathcal{D}$ et $\Delta$, puis entre $\mathcal{D}'$ et $\Delta$.

Les coordonnées $(x_{H}, y_{H}, z_{H})$ du point H vérifient le système de quatre équations :

$$
\left\{ \begin{array}{l} 2 x_{H} + 5 y_{H} + z_{H} = 9 \\ x_{H} + 3 y_{H} + 2 z_{H} = 5 \\ x_{H} + 8 y_{H} + 17 z_{H} = 10 \\ -x_{H} + 4 y_{H} + 7 z_{H} = 13 \end{array} \right. \iff \left\{ \begin{array}{l} x_{H} = -\frac {53}{12} \\ y_{H} = \frac {15}{4} \\ z_{H} = -\frac {11}{12} \end{array} \right.
$$

De la même façon, les coordonnées $(x_{H'}, y_{H'}, z_{H'})$ du point B vérifient les équations :

$$
\left\{ \begin{array}{l} 2 x_{H^{\prime}} + 3 y_{H^{\prime}} - 3 z_{H^{\prime}} = 7 \\ x_{H^{\prime}} + 2 y_{H^{\prime}} - z_{H^{\prime}} = 5 \\ x_{H^{\prime}} + 8 y_{H^{\prime}} + 17 z_{H^{\prime}} = 10 \\ -x_{H^{\prime}} + 4 y_{H^{\prime}} + 7 z_{H^{\prime}} = 13 \end{array} \right. \iff \left\{ \begin{array}{l} x_{H^{\prime}} = -\frac {17}{4} \\ y_{H^{\prime}} = \frac {49}{12} \\ z_{H^{\prime}} = -\frac {13}{12} \end{array} \right.
$$

Finalement, la distance entre les droites $\mathcal{D}$ et $\mathcal{D}'$ vaut: $HH' = \frac{1}{\sqrt{6}}$.

On peut appliquer la formule :: $d(\mathcal{D}, \mathcal{D}') = \frac{\left|\left(\vec{u} \wedge \vec{u}' \mid \overrightarrow{HH'}\right)\right|}{\|\vec{u} \wedge \vec{u}'\|} = \frac{1}{\sqrt{6}}$. C'est bon!

<!-- p. 10 -->
### Méthode 15.9.— Comment calculer une perpendiculaire commune à deux droites parallèles

Soit $\mathcal{D}$ et $\mathcal{D}'$ deux droites parallèles dans l'espace $\mathbb{R}^3$ et non confondues. Pour déterminer une perpendiculaire commune $\Delta$ à ces deux droites :

- trouver deux points A et $A'$ respectivement sur D et sur $D'$ ;

- trouver un vecteur directeur $\vec{u}$ de la droite D (il dirigera également la droite $D'$ );

- calculer le produit vectoriel $\vec{n} = \vec{u} \wedge \overline{AA'}$, vecteur normal au plan contenant les deux droites;

- calculer le produit vectoriel $\vec{v} = \vec{n} \wedge \vec{u}$ : une perpendiculaire commune est la droite $\Delta$ passant par le point $A$ et dirigée par $\vec{v}$.

Exemple : soit $\mathcal{D}$ et $\mathfrak{D}'$ deux droites parallèles, avec la droite $\mathcal{D}$ passant par les points $A(0,1,1)$ et $B(3,-1,0)$ et la droite $\mathcal{D}'$ passant par le point $A'(1,1,1)$. Déterminer la perpendiculaire commune à ces deux droites passant par le milieu du segment [AB].

Les droites $\mathcal{D}$ et $\mathcal{D}'$ sont dirigées par le vecteur $\vec{u} = \overrightarrow{AB} = (3, -2, -1)$. Le vecteur $\vec{n} = \vec{u} \wedge \overrightarrow{AA'} = (0, -1, 2)$ est orthogonal au plan contenant les deux droites $\mathcal{D}$ et $\mathcal{D}'$.

Le vecteur $\vec{v} = \vec{n} \wedge \vec{u} = (5, 6, 3)$ dirige toutes les perpendiculaires communes aux deux droites. Le milieu du segment [AB] a pour coordonnées : $I\left(\frac{3}{2}, 0, \frac{1}{2}\right)$.

La perpendiculaire commune est caractérisée par : $\Delta : \left\{ \begin{array}{l} x = 3/2 + 5t \\ y = 6t \\ z = 1/2 + 3t \end{array} \right.$, avec $t$ décrivant $\mathbb{R}$. On peut également en donner des équations cartésiennes. Le plan P contenant les deux droites a pour équation : $M(x,y,z) \in \mathcal{P} \iff (\overrightarrow{AM} \mid \vec{n}) = 0 \iff -y + 2z = 1$.

Le plan passant par le point I et orthogonal au vecteur $\vec{u}$ a pour équation :

$$
3 x - 2 y - z = 4.
$$

Les deux plans précédents contiennent la droite $\Delta$ et ne sont pas confondus (ils sont même perpendiculaires!), d'où :

$$
\Delta : \left\{ \begin{array}{l l} - y + 2 z = 1 \\ 3 x - 2 y - z = 4 \end{array} \right.
$$

## L3 p. 9, lignes 410-481
Proposition 16.16 (Paramétrage d'un plan).

Le plan P passant par le point $A(x_{A},y_{A},z_{A})$ et dirigé par les deux vecteurs $\vec{u}(x_{u},y_{u},z_{u})$ et $\vec{v}(x_{v},y_{v},z_{v})$ est caractérisé par :

$$
\begin{array}{r l} M (x, y, z) \in \mathcal {P} & \Longleftrightarrow \left\{ \begin{array}{l} x = x_{A} + s x_{u} + t x_{v} \\ y = y_{A} + s y_{u} + t y_{v} \\ z = z_{A} + s z_{u} + t z_{v} \end{array} \right. (s, t) \in \mathbf {R}^{2} \\ & \Longleftrightarrow M = A + s \vec {u} + t \vec {v} o \dot {u} s, t \in \mathbf {R} \\ & \Longleftrightarrow \mathcal {P} = A + \mathrm{Vect} (\vec {u}, \vec {v}). \end{array}
$$

Définition 16.10 (Distance d'un point à un plan).

La distance du point $M_{0}$ à un plan P est la distance $M_{0}H$ avec H le projeté orthogonal de $M_{0}$ sur le plan P.

Proposition 16.17 (Expression de la distance d'un point à un plan).

Soit P un plan passant par le point A, de vecteurs directeurs $(\vec{u}, \vec{v})$, de vecteur normal $\vec{n}$ et d'équation cartésienne $ax + by + cz + d = 0$. Soit $M_{0}(x_{0}, y_{0}, z_{0})$ un point quelconque de l'espace. La distance de $M_{0}$ à P est donnée par :

$$
d (M_{0}, \mathcal {P}) = \frac {\left| \det (\overrightarrow {A M_{0}} , \vec {u} , \vec {v}) \right|}{\| \vec {u} \wedge \vec {v} \|} = \frac {| \overrightarrow {A M_{0}} \cdot \vec {n} |}{\| \vec {n} \|} = \frac {| a x_{0} + b y_{0} + c z_{0} + d |}{\sqrt {a^{2} + b^{2} + c^{2}}}.
$$

PREUVE. • Soit H le projeté orthogonal de $M_{0}$ sur le plan.

$$
\begin{array}{r c l} \det \left(\vec {u}, \vec {v}, \overrightarrow {A M_{0}}\right) & = & \det \left(\vec {u}, \vec {v}, (\overrightarrow {A H} + \overrightarrow {H M_{0}})\right) \\ & = & \underbrace {\det \left(\vec {u} , \vec {v} , \overrightarrow {A H}\right)}_{= 0} + \det \left(\vec {u}, \vec {v}, \overrightarrow {H M_{0}}\right) \\ & = & \det \left(\vec {u}, \vec {v}, \overrightarrow {H M_{0}}\right) \\ & = & (\vec {u} \wedge \vec {v}) \cdot \overrightarrow {H M_{0}}, \end{array}
$$

ce qui implique bien :

$$
d (M_{0}, \mathcal {P}) = H M_{0} = \frac {\left| \det (\overrightarrow {A M_{0}} , \vec {u} , \vec {v}) \right|}{\| \vec {u} \wedge \vec {v} \|}.
$$

<!-- p. 10 -->
- Dans le plan $(AM_0H)$, on a :

$$
\left| \overrightarrow {A M_{0}} \cdot \overrightarrow {n} \right| = M_{0} H \times \| \overrightarrow {n} \|,
$$

ce qui nous donne bien :

$$
d (M_{0}, \mathcal {P}) = M_{0} H = \frac {| \overrightarrow {A M_{0}} \cdot \overrightarrow {n} |}{\| \overrightarrow {n} \|}.
$$

- Si on prend pour $\vec{n}$ le vecteur normal à $\mathcal{P}$ de coordonnées $(a,b,c)$, on a obtient :

$$
\begin{array}{r c l} \left| \overrightarrow {A M_{0}} \cdot \overrightarrow {n} \right| & = & | (x_{0} - x_{A}) a + (y_{0} - y_{A}) b + (z_{0} - z_{A}) c | \\ & = & | a x_{0} + b y_{0} + c z_{0} - (a x_{A} + b y_{A} + c z_{A}) |. \end{array}
$$

Or, A étant un point de P on a :

$$
a x_{A} + b y_{A} + c z_{A} = -d,
$$

d'où :

$$
\left| \overrightarrow {A M} \cdot \vec {n} \right| = \left| a x_{0} + b y_{0} + c z_{0} + d \right|.
$$

Comme $\|\vec{n}\|=\sqrt{a^{2}+b^{2}+c^{2}}$, on obtient bien le dernier résultat attendu.

### 5 Droites

Proposition 16.18 (Caractérisation d'une droite de l'espace).

Une droite D est entièrement déterminée :

## L3 p. 11, lignes 510-585
$$
\left\{ \begin{array}{l} a x + b y + c z + d = 0 \\ a^{\prime} x + b^{\prime} y + c^{\prime} z + d^{\prime} = 0 \end{array} \right.
$$

où $(a,b,c)$ et $(a',b',c')$ ne sont pas proportionnels.

(ii) Réciproquement, tout système du type précédent définit une droite.

Définition 16.11 (Distance d'un point à une droite).

La distance du point $M_{0}$ à une droite D est la distance $M_{0}H$ avec H le projeté orthogonal de $M_{0}$ sur la droite D.

Proposition 16.21 (Expression de la distance d'un point à une droite).

Soit D une droite passant par le point A et dirigée par un vecteur $\vec{u}$.

Soit $M_{0}$ un point quelconque de l'espace. La distance de $M_{0}$ à $\mathcal{D}$ est donnée par :

$$
d (M_{0}, \mathcal {D}) = \frac {\| \overrightarrow {A M_{0}} \wedge \overrightarrow {u} \|}{\| \overrightarrow {u} \|}.
$$

![Figure](figures/geometrie-de-l-espace-4-p11-1.jpg)

PREUVE. Notons H le projeté orthogonal de $M_{0}$ sur D. On a :

$$
\begin{array}{r c l} \overrightarrow {A M_{0}} \wedge \overrightarrow {u} & = & (\overrightarrow {A H} + \overrightarrow {H M_{0}}) \wedge \overrightarrow {u} = \underbrace {\overrightarrow {A H} \wedge \overrightarrow {u}}_{\vec {0}} + \overrightarrow {H M_{0}} \wedge \overrightarrow {u} \\ & = & \overrightarrow {H M_{0}} \wedge \overrightarrow {u}. \end{array}
$$

Comme $\overrightarrow{HM_0} \perp \vec{u}$, alors $\| \overrightarrow{HM_0} \wedge \vec{u} \| = \| \overrightarrow{HM_0} \| \times \| \vec{u} \|$. Il vient donc :

$$
d (M_{0}, \mathcal {D}) = \| \overrightarrow {H M_{0}} \| = \frac {\| \overrightarrow {H M_{0}} \wedge \vec {u} \|}{\| \vec {u} \|} = \frac {\| \overrightarrow {A M_{0}} \wedge \vec {u} \|}{\| \vec {u} \|}.
$$

<!-- p. 12 -->
Proposition 16.22 (Perpendiculaire commune à deux droites).

Soient $\mathcal{D}_{1}$ et $\mathcal{D}_{2}$ deux droites non parallèles et dirigées respectivement par $\vec{u}_{1}$ et $\vec{u}_{2}$. Il existe une unique droite $\Delta$ rencontrant orthogonalement $\mathcal{D}_{1}$ et $\mathcal{D}_{2}$ ; cette droite est appelée la perpendiculaire commune à $\mathcal{D}_{1}$ et $\mathcal{D}_{2}$ et on $a$ :

$$
\Delta = \mathcal {P}_{1} \cap \mathcal {P}_{2},
$$

$o\dot{u}\mathcal{P}_{1}=A_{1}+\mathrm{Vect}\left(\vec{u_{1}},\vec{u_{1}}\wedge\vec{u_{2}}\right)$ et $\mathcal{P}_{2}=A_{2}+\mathrm{Vect}\left(\vec{u_{2}},\vec{u_{1}}\wedge\vec{u_{2}}\right).$

![Figure](figures/geometrie-de-l-espace-4-p12-1.jpg)

Proposition 16.23 (Distance entre deux droites).

Soient $D_{1}$ et $D_{2}$ passant resp. par $A_{1}$ et $A_{2}$, et dirigées respectivement par $\vec{u}_{1}$ et $\vec{u}_{2}$. La distance entre les deux droites $D_{1}$ et $D_{2}$ est la distance $H_{1}H_{2}$ où $H_{1}$ et $H_{2}$ sont les intersections de la (ou d'une) perpendiculaire commune à $D_{1}$ et $D_{2}$ avec $D_{1}$ et $D_{2}$.

(i) Si $\mathcal{D}_1$ et $\mathcal{D}_2$ sont parallèles alors :

$$
d (\mathcal {D}_{1}, \mathcal {D}_{2}) = \frac {\| \overrightarrow {A_{1} A_{2}} \wedge \overrightarrow {u_{1}} \|}{\| \overrightarrow {u_{1}} \|} = \frac {\| \overrightarrow {A_{1} A_{2}} \wedge \overrightarrow {u_{2}} \|}{\| \overrightarrow {u_{2}} \|}.
$$

(ii) Si $\mathcal{D}_1$ et $\mathcal{D}_2$ ne sont pas parallèles alors :

$$
d (\mathcal {D}_{1}, \mathcal {D}_{2}) = \frac {\left| \det (\overrightarrow {u_{1}} , \overrightarrow {u_{2}} , \overrightarrow {A_{1} A_{2}}) \right|}{\| \overrightarrow {u_{1}} \wedge \overrightarrow {u_{2}} \|}.
$$

Remarque. La deuxième formule découle de la formule du volume du parallélépipède construit à l'aide des vecteurs $\overrightarrow{A_{1}A_{2}},\overrightarrow{u_{1}}$ et $\overrightarrow{u_{2}}$.

### 6 Sphères

Définition 16.12 (Sphère).

Soient $\Omega$ un point du plan et $R$ un réel strictement positif. On appelle sphère de centre $\Omega$ et de rayon $R$, l'ensemble des points $M$ du plan tels que $\Omega M = R$.

<!-- p. 13 -->

## L3 p. 21, lignes 985-1137
$\checkmark \mathcal{D}_1$ et $\mathcal{D}_2$ sont coplanaires et orthogonales (on dit qu'elles sont perpendiculari-

laires) si, et seulement si, $a+b=2$ et $2a-b=1$, ce qui équivaut à $a=b=1$.

Si $a+b=2$ et $a\neq b$, les droites sont orthogonales mais pas coplanaires.

Le cas où $\mathcal{D}_1$ et $\mathcal{D}_2$ sont parallèles et bien évidemment un cas particulier du cas $\mathcal{D}_1$ et $\mathcal{D}_2$ coplanaires et on vérifie que $(a,b)=(0,-1)$ est compatible avec $2a-b=1$.

Méthode 8 : Savoir déterminer le projeté orthogonal d'un point

Pour déterminer le projeté orthogonal d'un point $M_0$ sur un plan $\mathcal{P}$ de vecteur normal $\vec{n}$ (resp. une droite $\mathcal{D}$ dirigée par $\vec{u}$), on peut chercher un point $H$ qui vérifie les deux conditions suivantes :

$\hookrightarrow H\in\mathcal{P}$ (resp. $H\in\mathcal{D}$)

$\hookrightarrow \overline{M_0H}//\vec{n}$ (resp. $\overline{M_0H}\perp\vec{u}$). Autrement dit, $\overline{M_0H}\wedge\vec{n}=0$ (resp.

$\overline{M_0H}\cdot\vec{u}=0$).

<!-- p. 22 -->
### Exemple 16.8

Déterminer la projection orthogonale de $M_{0}(1,0,1)$ sur le plan $\mathcal{P}:x+2y-z=1$, puis sur la droite $\mathcal{D}$ passant par le point $A(2,1,0)$ et dirigée par $\vec{u}(1,2,1)$.

Solution :

- Le plan $\mathcal{P}$ admet pour vecteur normal $\vec{n}(1,2,-1)$, donc le projeté orthogonal $H(x,y,z)$ de $M_0$ sur $\mathcal{P}$ vérifie les conditions $\left\{\begin{array}{l} H \in \mathcal{P} \\ \overrightarrow{M_0H} \wedge \vec{n} = \vec{0} \end{array}\right.$ ce qui se traduit par :

$$
\left\{ \begin{array}{l} x + 2 y - z = 1 \\ -y - 2 z + 2 = 0 \\ x + z - 2 = 0 \\ 2 x - y - 2 = 0 \end{array} \right. \quad \Longleftrightarrow \quad \left\{ \begin{array}{l} x + 2 y - z = 1 \\ z = 2 - x \\ y = 2 x - 2 \end{array} \right.
$$

On en déduit alors $x = \frac{7}{6}$, $y = \frac{1}{3}$, $z = \frac{5}{6}$.

- Si on note $K(x,y,z)$ le projeté orthogonal de $M_0$ sur $\mathcal{D}$, alors il vérifie les conditions $\left\{\begin{array}{l}H\in\mathcal{D}\\ \overrightarrow{M_{0}K}\cdot\vec{u}=0\end{array}\right.$. Ce qui signifie, d'une part qu'il existe $t\in\mathbf{R}$ tel

que $\left\{\begin{aligned}x=2+t\\ y=1+2t\\ z=t\end{aligned}\right.$ et d'autre part que $\overrightarrow{M_{0}K}\cdot\vec{u}=x+2y+z-2=0$. En reportant

les coordonnées de $H$ dans la dernière équation obtenue, il vient $t = -\frac{1}{3}$, ce qui nous donne $x = 2 - \frac{1}{3} = \frac{5}{3}$, $y = 1 - \frac{2}{3} = \frac{1}{3}$, $z = -\frac{1}{3}$.

### Méthode 9 : Savoir calculer la distance d'un point à un plan

Pour déterminer la distance d'un point $M_0(x_0, y_0, z_0)$ de l'espace à un plan $\mathcal{P} = A + \text{Vect}(\vec{u}) + \text{Vect}(\vec{v})$, de vecteur normal $\vec{n}$ et d'équation cartésienne $ax + by + cz + d = 0$, on peut suivre l'une des deux méthodes suivantes :

- appliquer directement l'une des formules du cours :

$$
d (M_{0}, \mathcal {P}) = \frac {\left| \det (\overrightarrow {A M_{0}} , \vec {u} , \vec {v}) \right|}{\| \vec {u} \wedge \vec {v} \|} = \frac {| \overrightarrow {A M_{0}} . \vec {n} |}{\| \vec {n} \|} = \frac {| a x_{0} + b y_{0} + c z_{0} + d |}{\sqrt {a^{2} + b^{2} + c^{2}}}.
$$

- Déterminer $H$ le projeté orthogonal de $M_0$ sur $\mathcal{P}$, puis déduire :

$$
d (M_{0}, \mathcal {D}) = \| \overrightarrow {M_{0} H} \|.
$$

### Exemple 16.9

1/ Calculer la distance de O au plan P : x - y + z = 1.

2/ Calculer, par deux méthodes, la distance de $A(1,-1,2)$ au plan $\mathcal{P}$ passant par $B(1,0,2), C(0,1,-1)$ et $D(-2,1,3)$.

<!-- p. 23 -->
Solution :

1/ Notons d la distance du point O au plan P: $x - y + z = 1$. On obtient alors :

$$
d = \frac {| 1 \times 0 - 1 \times 0 + 1 \times 0 - 1 |}{\sqrt {1^{2} + (-1)^{2} + 1^{2}}} = \frac {1}{\sqrt {3}}.
$$

2/ Nous allons utiliser deux méthodes distinctes pour déterminer cette distance.

- Méthode 1:
Puisque l'on a $\overrightarrow{BA}(0,-1,0)$, $\overrightarrow{BC}(-1,1,-3)$ et $\overrightarrow{BD}(-3,1,1)$, on trouve :

$$
d (A, \mathcal {P}) = \frac {\left| \det (\overrightarrow {B A} , \overrightarrow {B C} , \overrightarrow {B D}) \right|}{\| \overrightarrow {B C} \wedge \overrightarrow {B D} \|} = \frac {\left| \left| \begin{array}{ccc} 0 & -1 & -3 \\ -1 & 1 & 1 \\ 0 & -3 & 1 \end{array} \right| \right|}{\| \vec {n} (4 , 1 0 , 2) \|} = \frac {10}{2 \sqrt {30}} = \frac {\sqrt {30}}{6}.
$$

- Méthode 2 :

- Methode 2:
En remarquant que le vecteur $\frac{1}{2}\left(\overrightarrow{BC} \wedge \overrightarrow{BD}\right) = \vec{n}(2,5,1)$ est normal au plan (ABC), on obtient :

$$
d (A, \mathcal {P}) = \frac {| \overrightarrow {B A} . \vec {n} |}{\| \vec {n} \|} = \frac {| - 5 |}{\sqrt {30}} = \frac {\sqrt {30}}{6}.
$$

- Méthode 10 : Savoir calculer la distance d'un point à une droite
Pour déterminer la distance d'un point $M_0$ à une droite $\mathcal{D} = A + \text{Vect}(\vec{u})$, on peut suivre l'une des trois méthodes suivantes :

- appliquer la formule du cours :

$$
d (M_{0}, \mathcal {D}) = \frac {\| \overrightarrow {A M_{0}} \wedge \vec {u} \|}{\| \vec {u} \|}.
$$

- Déterminer $H$ le projeté orthogonal de $M_0$ sur $\mathcal{D}$, puis déduire :

$$
d (M_{0}, \mathcal {D}) = \| \overrightarrow {M_{0} H} \|.
$$

- Prend un point $M$ de paramètre $t$ sur $\mathcal{D}$ et chercher le minimum de la fonction $t \mapsto \| \overrightarrow{M_0 M} \|$.

### Exemple 16.10

Calculer la distance de $M_{0}(1,-2,2)$ à la droite D: $\left\{\begin{aligned}x &= t \\ y &= -t \\ z &= 2 + t\end{aligned}\right.$, $t \in R$ à l'aide de trois méthodes différentes.

de trois méthodes différentes.

<!-- p. 24 -->

### Solution :

### Méthode 1 :

À l'aide de notre paramétrisation, on obtient que la droite passe par le point $A(0,0,2)$ et qu'elle est dirigée par le vecteur $\vec{u}(1,-1,1)$. On obtient alors :

$$
d (M_{0}, \mathcal {D}) = \frac {\| \overrightarrow {A M_{0}} (1 ,-2 , 0) \wedge \vec {u} (1 ,-1 , 1) \|}{\| \vec {u} \|}) = \frac {\| \vec {n} (-2 ,-1 , 1) \|}{\sqrt {3}} = \frac {\sqrt {6}}{\sqrt {3}} = \sqrt {2}.
$$

### Méthode 2 :

Si on note $H(x,y,z)$ le projeté orthogonal de $M_0$ sur $\mathcal{D}$, alors d'une part il existe $t_0 \in \mathbf{R}$ tel que $\left\{ \begin{array}{l} x = t \\ y = -t_0 \\ z = 2 + t_0 \end{array} \right.$ et d'autre part on a $\overrightarrow{M_0H} \cdot \vec{u} = 0$ c'est-à-dire $x - y + z = 5$. On obtient ainsi $t_0 = 1$, ce qui nous donne:

$$
x = 1, \quad y = -1, \quad z = 3.
$$

On obtient alors $d(M_0,\mathcal{D}) = \| \overrightarrow{M_0H}(0,1,1)\| = \sqrt{2}$.

### Méthode 3 :

$d(M_{0},\mathcal{D})$ est le minimum de la distance de $M_{0}$ à un point M parcourant D. Cette distance étant positive sera minimum si, et seulement si, $d(M_{0},\mathcal{D})^{2}$ l'est. Or :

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

## L7 p. 7, lignes 284-302
- Déterminer un point, un vecteur directeur et un vecteur normal d'une droite connaissant une représentation paramétrique ou une équation cartésienne, dans le plan comme dans l'espace.

- Déterminer une représentation paramétrique aussi bien qu'une équation cartésienne de plan dans l'espace, connaissant un point et deux vecteurs directeurs, ou un point et un vecteur normal.

- Déterminer un point, un vecteur directeur et un vecteur normal d'un plan connaissant une représentation paramétrique ou une équation cartésienne, dans l'espace.

- Déterminer une équation cartésienne du plan médiateur d'un segment dans l'espace.

- Calculer la distance d'un point à une droite (dans le plan et l'espace), ou d'un point à un plan (dans l'espace).

- Calculer les coordonnées du projeté orthogonal d'un point sur une droite (dans le plan et l'espace), ou d'un point sur un plan (dans l'espace).

<!-- p. 8 -->
Soit $\vec{u}$ un vecteur. $\vec{u}^2 = ||\vec{u}||^2$ et $||\vec{u}|| = \sqrt{\vec{u}^2}$.

### 1. Définitions géométriques

### 1. 1. Définition par les angles

## L7 p. 26, lignes 1544-1613
$\overrightarrow{MH} = \frac{\vec{n}. \overrightarrow{MA}}{\left\|\vec{n}\right\|^2} \vec{n}$ ou encore $\overrightarrow{AH} = \frac{\vec{u}. \overrightarrow{AM}}{\left\|\vec{u}\right\|^2} \vec{u}$.

Cela permet de déterminer les coordonnées de H si besoin.

Remarque : • Si le vecteur normal $\vec{n}$ à D est unitaire, alors $\overrightarrow{MH} = \vec{n}. \overrightarrow{MA}$.

- Si le vecteur directeur $\vec{u}$ de $\mathcal{D}$ est unitaire, alors $\overrightarrow{AH} = \vec{u}.\overrightarrow{AM}$.

### 5.2. Dans l'espace sur un plan

Définition : Distance d'un point à un plan

La distance d'un point M à un plan P est la plus petite longueur entre M et tout point de P.

Définition équivalente : Distance d'un point à un plan

La distance d'un point M à un plan P est la longueur MH où H est le projeté orthogonal de M sur P.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p26-2.jpg)

Il est cependant possible d'apprendre par cœur les formules suivantes :

Théorème : Distance d'un point à un plan

Dans un repère orthonormal de l'espace $\mathfrak{E}$, on considère le plan $\mathcal{P}$ d'équation cartésienne $ax + by + cz + d = 0$ avec $(a; b; c) \neq (0; 0; 0)$, le point $M(x_0; y_0; z_0)$ et $A$ un point quelconque de $\mathcal{P}$. Alors la distance de $M$ à $\mathcal{P}$ est :

$$
d (M; \mathcal {P}) = \frac {\left| \vec {n} . \overrightarrow {M A} \right|}{\| \vec {n} \|} = \frac {| a x_{0} + b y_{0} + c z_{0} + d |}{\sqrt {a^{2} + b^{2} + c^{2}}}.
$$

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p26-3.jpg)

<!-- p. 27 -->
<table><tr><td rowspan="2"><img src="images/51fd634440fe1faebb213ff01df7df85c242dc29fae63cd425a48015f5c36b1b.jpg"/></td><td colspan="2">[DANS L’ESPACE]</td></tr><tr><td><img src="images/acca0b1914f369593ed8e2f16727eeac4b496b2fb33ea7078ad2fae0a2b24cfb.jpg"/></td><td>Distance d’un point Mà une droite D<img src="images/57bf5782f24dac38b77e5b4f5817039bcb4b5fcc4a226d45369dbcc57c551bee.jpg"/></td></tr><tr><td>On écrit H(xH; yH).Puis {H ∈ D/MH et n colinéairesie {H ∈ D/MH = k. n}</td><td>On écrit H(xH; yH; zH).Puis {H ∈ PMH et n colinéairesie {H ∈ PMH = k. n}</td><td>On écrit H(xH; yH; zH).Puis {H ∈ DMH et u orthogonauxie {H ∈ DMH. u = 0}</td></tr></table>

Conséquence

Soit $A$ un point de $\mathcal{P}$. Le projeté orthogonal $H$ est défini par $\overrightarrow{MH} = \frac{\vec{n}.\overrightarrow{MA}}{\|\vec{n}\|^2}\vec{n}$.

Cela permet de déterminer les coordonnées de $H$ si besoin.

Remarques • Si le vecteur normal $\vec{n}$ à P est unitaire, alors $\overrightarrow{MH} = (\vec{n} \cdot \overrightarrow{MA}) \vec{n}$.

- Si les vecteurs directeurs $\vec{u}$ et $\vec{v}$ de $\mathcal{P}$ sont unitaires et orthogonaux, alors $\overrightarrow{MH} = [\overrightarrow{MA};\vec{u};\vec{v}](\vec{u}\wedge \vec{v})$.

### 5. 3. Dans l'espace sur une droite

Il est cependant possible d'apprendre par cœur les formules suivantes :

Théorème : Distance d'un point à une droite

Dans l'espace E, on considère la droite D passant par A et de vecteur directeur $\vec{u}$. Soit M un point et H son projeté orthogonal sur D. Alors la distance de M à D est :

$$
d (M; \mathfrak {D}) = M H = \frac {\left\| \overrightarrow {A M} \wedge \vec {u} \right\|}{\| \vec {u} \|}.
$$

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p27-1.jpg)

### Conséquence

Le projeté orthogonal H est donné par : $\overrightarrow{AH} = \frac{\vec{u} \cdot \overrightarrow{AM}}{\|\vec{u}\|^2} \vec{u}$.

Cela permet de déterminer les coordonnées de H si besoin.

Remarque : Si le vecteur directeur $\vec{u}$ de $\mathcal{D}$ est unitaire, alors $\overrightarrow{AH} = (\vec{u} \cdot \overrightarrow{AM})\vec{u}$.

À retenir !

<!-- p. 28 -->
