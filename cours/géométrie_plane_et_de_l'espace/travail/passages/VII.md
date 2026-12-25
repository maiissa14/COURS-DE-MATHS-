# Dossier de la partie VII

## Plan

I. Vecteurs et repérage dans le plan
II. Produit scalaire et produit mixte dans le plan
III. Droites du plan
IV. Cercles et transformations vectorielles du plan
V. Vecteurs, repérage et produit scalaire dans l'espace
VI. Produit vectoriel et produit mixte dans l'espace orienté
VII. Plans et droites de l'espace
  A. Plans
    1. Définir un plan
    2. Représentations paramétriques
    3. Équations cartésiennes
    4. Passer d'une représentation à l'autre
    5. Positions relatives, plan médiateur et régionnement
  B. Droites de l'espace
    1. Définir une droite de l'espace
    2. Représentations paramétriques
    3. Système d'équations cartésiennes et passages
    4. Positions relatives
VIII. Projections et distances dans l'espace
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
| VII | paramètre d'une droite de l'espace | $t$ | $\lambda$ (L1), $k$ (L7) |
| VII | paramètres d'un plan | $(s,t)$ | $(\lambda,\mu)$ (L1, L2), $(k,k')$ (L7) |
| VII | équation d'un plan | $ax+by+cz+d=0$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | | Écrire « orthonormé » (et non « orthonormal »), virgules et non points-virgules dans les couples, bases et produits mixtes. |
| D2 | toutes | | Une équation cartésienne s'écrit toujours avec second membre nul : ax + by + c = 0. Les exemples de L5 (ax + by = c) gardent leurs résultats, réécrits sous cette forme si l'énoncé général est utilisé ; dans les formules de L5, remplacer c par -c. |
| D6 | toutes | | Dans le plan les angles sont orientés, modulo 2π. Dans l'espace ils ne le sont pas et sont pris dans [0, π], donc leur sinus est positif ou nul. |
| D38 | VII | R278 | L2 l103 : AM, u et v sont coplanaires, et non colinéaires ; M est un point de l'espace. |
| D39 | V, VII | R175,R277 | L7 l1263 : lire « non colinéaires » ; L7 l1281 : trois points non alignés. |
| D40 | VII | R280,R284,R287 | L7 l1299 : équations d'un plan ; l1329 : (a, b, c) non nul ; l1365 : les vecteurs directeurs sont u et v. |
| D41 | VII | R306 | L3 l483 : deux points distincts ; l485 : vecteur non nul. |
| D42 | VII | R307 | L7 l1491 : u = n ∧ n'. |
| D43 | VII | R298,R299 | Deux plans parallèles sont confondus ou strictement parallèles : distinguer les deux cas. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| geometrie-de-l-espace-1-p11-1.jpg | plan A + Vect(u,v), point M, vecteur normal n | R276 |
| geometrie-de-l-espace-1-p12-2.jpg | plan (ABC) et vecteur normal AB ∧ AC | R288 |
| geometrie-de-l-espace-1-p14-1.jpg | plans P et P' sécants selon D dirigée par n ∧ n' | R307 |
| geometrie-de-l-espace-2-p4-1.jpg | plans sécants, normales n et n', direction n ∧ n' | R307 |
| geometrie-de-l-espace-2-p7-1.jpg | trois façons de définir un plan | R290 |
| geometrie-de-l-espace-4-p8-1.jpg | plan P, point A, directeurs u et v, normale n, point M | R277 |
| geometrie-du-plan-et-de-l-espace-3-p22-1.jpg | plan contenant A et M, vecteur normal n | R276 |
| geometrie-du-plan-et-de-l-espace-3-p24-3.jpg | plan médiateur de [AB], milieu I | R301, R302 |
| geometrie-du-plan-et-de-l-espace-3-p25-1.jpg | plans parallèles et normales colinéaires | R298 |
| geometrie-du-plan-et-de-l-espace-3-p25-2.jpg | plans sécants selon D dirigée par u | R307 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l537-893 | l'espace est muni d'un repère orthonormé direct (O, i, j, k) |
| L2:l1-224 | résumé de cours dans l'espace ; bases et repères orthonormés, directs pour les produits vectoriel et mixte |
| L2:l226-494 | l'espace est rapporté à un repère orthonormé direct (O, i, j, k) |
| L3:l76-1188 | l'espace est muni d'un repère orthonormé direct (O, i, j, k) |
| L7:l650-967 | vecteurs de l'espace orienté |
| L7:l1249-1339 | géométrie de l'espace, repère quelconque |
| L7:l1341-1359 | géométrie de l'espace, repère orthonormal |
| L7:l1361-1388 | géométrie de l'espace, repère orthonormal direct |
| L7:l1406-1418 | géométrie de l'espace, repère quelconque |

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
| R272 | plan par un point et deux vecteurs directeurs | définition | L1:l543-551,L2:l83-87,L3:l379,L7:l1269-1277 | VII.A.1 | mixte |
| R273 | direction et repère d'un plan | définition | L2:l89-93 | VII.A.1 | garder L2 |
| R274 | vecteur normal à un plan | définition | L1:l553,L7:l1251-1253 | VII.A.1 | mixte |
| R275 | vecteur normal par produit vectoriel des directeurs | propriété | L1:l555-557,L7:l731-732,L7:l1283-1285 | VII.A.1 | mixte |
| R276 | plan par un point et un vecteur normal | propriété + preuve | L1:l559,l563,L1:l561,L7:l1255-1257,L7:l1259 | VII.A.1 | mixte |
| R277 | données qui déterminent un plan | propriété | L2:l95,L3:l363-377,l381-387,L3:l389,L7:l1269-1277,L7:l1279-1281 | VII.A.1 | mixte |
| R278 | appartenance à un plan par produit mixte ou scalaire | proposition | L2:l97-116,L3:l363-377,l381-387 | VII.A.1 | mixte |
| R279 | vecteur orthogonal au vecteur normal | remarque | L3:l406-408 | VII.A.1 | garder L3 |
| R280 | représentation paramétrique d'un plan | théorème + preuve | L1:l579-598,L2:l120-126,L3:l410-416,L7:l1287-1306 | VII.A.2 | mixte |
| R281 | réciproque, un système à deux paramètres définit un plan | propriété | L7:l1309-1313 | VII.A.2 | à compléter : supposer les deux vecteurs non colinéaires |
| R282 | plan passant par trois points, paramétrage | propriété | L1:l616-626 | VII.A.2 | garder L1 |
| R283 | équation cartésienne d'un plan, réciproque et vecteur normal | théorème + preuve | L1:l565-575,L1:l1124-1148,L2:l128-141,L3:l391-400,L3:l402-404,L7:l1317-1321,L7:l1325-1327,L7:l1353-1355 | VII.A.3 | mixte |
| R284 | plans passant par l'origine | remarque | L7:l1323,l1329 | VII.A.3 | garder L7 |
| R285 | équations des plans de coordonnées | exemple | L7:l1331-1339 | VII.A.3 | garder L7 |
| R286 | équation d'un plan par un vecteur normal | propriété + preuve | L1:l649-656,L7:l1341-1351 | VII.A.3 | mixte |
| R287 | équation d'un plan par produit mixte | méthode | L1:l600-604,L7:l1361-1369 | VII.A.3 | mixte |
| R288 | vecteur normal au plan (ABC) | remarque | L1:l620,L1:l628 | VII.A.3 | garder L1 |
| R289 | équation du plan (ABC) | méthode | L1:l630-638 | VII.A.3 | garder L1 |
| R290 | choisir la méthode pour l'équation d'un plan | méthode | L2:l366-367,l371-381,L2:l369,L3:l664-680,L7:l286 | VII.A.3 | mixte |
| R291 | équation d'un plan par produit mixte, calcul | exemple | L1:l606-612 | VII.A.3 | garder L1 |
| R292 | paramétrage et équation de deux plans | exemple | L3:l684-721 | VII.A.3 | garder L3 |
| R293 | d'un paramétrage à une équation, plan | méthode | L3:l723-737,L3:l739-741,L7:l288 | VII.A.4 | mixte |
| R294 | équation d'un plan paramétré, deux façons | exemple | L3:l743-771 | VII.A.4 | garder L3 |
| R295 | trouver un point simple d'un plan | méthode | L7:l1357-1359 | VII.A.4 | garder L7 |
| R296 | d'une équation à un paramétrage, plan | méthode | L3:l774-787,L3:l789-791,l820,L7:l288 | VII.A.4 | mixte |
| R297 | paramétrages du plan 2x + y - z - 3 = 0 | exemple | L3:l793-818 | VII.A.4 | garder L3 |
| R298 | parallélisme et perpendicularité de deux plans | propriété | L3:l916-926,L7:l1475 | VII.A.5 | mixte |
| R299 | plans sécants et direction de la droite commune | propriété | L3:l928-932 | VII.A.5 | garder L3 |
| R300 | positions relatives de deux plans à paramètres | exemple | L3:l934-950 | VII.A.5 | garder L3 |
| R301 | plan médiateur d'un segment, points équidistants | définition | L7:l1372-1374,l1392-1394,L7:l1396 | VII.A.5 | garder L7 |
| R302 | plan médiateur par le milieu, de vecteur normal AB | théorème | L7:l1396,L7:l1398-1404 | VII.A.5 | garder L7 |
| R303 | plan médiateur par produit scalaire avec le milieu | théorème | L7:l290,L7:l1376-1378 | VII.A.5 | garder L7 |
| R304 | régionnement de l'espace | théorème | L7:l1406-1418 | VII.A.5 | garder L7 |
| R305 | droite de l'espace, vecteur directeur | définition | L1:l641-647,L7:l1455-1467 | VII.B.1 | mixte |
| R306 | données qui déterminent une droite de l'espace | propriété | L3:l479-489,L7:l1455-1467,L7:l1469 | VII.B.1 | mixte |
| R307 | intersection de deux plans non parallèles, vecteur directeur | théorème | L1:l694-698,L1:l704,L2:l184,L2:l186,L7:l1455-1467,L7:l1479-1493,L7:l1495 | VII.B.1 | mixte |
| R308 | représentation paramétrique d'une droite de l'espace | théorème + preuve | L1:l661-677,L2:l188-190,L3:l498-504,L7:l1497-1509 | VII.B.2 | mixte |
| R309 | réciproque, un système à un paramètre définit une droite | propriété | L7:l1511-1518 | VII.B.2 | garder L7 |
| R310 | droite de l'espace par deux points, paramétrage | propriété | L1:l679-691 | VII.B.2 | garder L1 |
| R311 | système d'équations cartésiennes d'une droite et réciproque | théorème | L1:l698-702,l706-712,L2:l170-176,L3:l506-516,L7:l1471-1473 | VII.B.3 | mixte |
| R312 | non-proportionnalité des coefficients | remarque | L7:l1439-1453,l1477 | VII.B.3 | garder L7 |
| R313 | représenter une droite de l'espace selon les données | méthode | L7:l282 | VII.B.3 | garder L7 |
| R314 | d'un paramétrage à un système d'équations, droite | méthode | L2:l402-410,L3:l822-838 | VII.B.3 | mixte |
| R315 | système d'équations par produit vectoriel nul | exemple | L1:l712-732 | VII.B.3 | garder L1 |
| R316 | système d'équations d'une droite, deux méthodes | exemple | L3:l840-865 | VII.B.3 | garder L3 |
| R317 | d'un système d'équations à un paramétrage, droite | méthode | L2:l394-400,L3:l867-881,L3:l883-887,l912,L7:l284 | VII.B.3 | mixte |
| R318 | paramétrage d'une droite, deux méthodes | exemple | L3:l889-909 | VII.B.3 | garder L3 |
| R319 | droite perpendiculaire à un plan | définition | L3:l493 | VII.B.4 | garder L3 |
| R320 | droite parallèle à un plan | définition | L3:l495 | VII.B.4 | garder L3 |
| R321 | droites parallèles, orthogonales, coplanaires | propriété | L3:l955-959 | VII.B.4 | garder L3 |
| R322 | droites orthogonales sans être sécantes | mise en garde | L3:l961 | VII.B.4 | garder L3 |
| R323 | positions relatives de deux droites à paramètres | exemple | L3:l963-991 | VII.B.4 | garder L3 |

# Extraits des sources

## L1 p. 10, lignes 535-740
<!-- p. 11 -->
### V Plans et droites

Dans cette section, l'espace est muni d'un repère orthonormé direct $(O, \vec{i}, \vec{j}, \vec{k})$.

### 1 Modes de définition d'un plan

### Définition 7

On dit que $\mathcal{P}$ est un plan s'il existe un point $A$ ainsi que deux vecteurs non colinéaires $\vec{u}$ et $\vec{v}$ tels que :

$$
\mathcal {P} = \left\{A + \lambda \vec {u} + \mu \vec {v} \mid (\lambda , \mu) \in \mathbb {R}^{2} \right\}.
$$

On note $\mathcal{P}=A+\operatorname{Vect}(\vec{u},\vec{v})$ et l'on dit que P est le plan passant par le point A et dirigé par $\operatorname{Vect}(\vec{u},\vec{v})$, ou encore de vecteurs directeurs $\vec{u}$ et $\vec{v}$.

On appelle vecteur normal au plan P tout vecteur non nul orthogonal aux vecteurs $\vec{u}$ et $\vec{v}$.

### Point méthode

Un vecteur normal au plan $A + \text{Vect}(\vec{u}, \vec{v})$ est simplement donné par $\vec{u} \wedge \vec{v}$.

Soit $A$ un point de l'espace et $\vec{n}$ un vecteur non nul. Notons $\vec{u}$ et $\vec{v}$ deux vecteurs non colinéaires orthogonaux à $\vec{n}$. Alors, l'ensemble des points $M$ de l'espace tels que $\overrightarrow{AM}$ et $\vec{n}$ sont orthogonaux est aussi l'ensemble des points tels que $\vec{u},\vec{v}$ et $\overrightarrow{AM}$ sont coplanaires (cf.

![Figure](figures/geometrie-de-l-espace-1-p11-1.jpg)

deuxième résultat admis page 622), c'est-à-dire le plan $\mathcal{P}=A+\mathrm{Vect}(\vec{u},\vec{v})$. On dit que $\mathcal{P}$ est le plan passant par $A$ de vecteur normal $\vec{n}$.

### Équations cartésiennes de plans

Proposition 12

Soit $(a,b,c)\in\mathbb{R}^{3}\setminus\{(0,0,0)\}$ et $d\in\mathbb{R}$. L'ensemble $\mathcal{P}$ d'équation cartésienne :

$$
\mathcal {P}: a x + b y + c z + d = 0
$$

est un plan de vecteur normal $\vec{n}(a,b,c)$.

.Démonstration page 638.

### Définition par point et vecteurs directeurs

Soit $A\left|\begin{array}{l}x_A\\ y_A\\ z_A\end{array}\right.$ un point, ainsi que $\vec{u}\left|\begin{array}{ll}a\\ b\\ c\end{array}\right.$ et $\vec{v}\left|\begin{array}{l}a^{\prime}\\ b^{\prime}\\ c^{\prime}\end{array}\right.$ deux vecteurs non colinéaires. Consi- dérons le plan $\mathcal{P}=A+\operatorname{Vect}(\vec{u},\vec{v})$.

- Un point $M\left| \begin{array}{l}x\\ y\\ z \end{array} \right.$ de l'espace appartient à $\mathcal{P}$ si, et seulement s'il existe $(\lambda ,\mu)\in \mathbb{R}^2$

<!-- p. 12 -->
tel que :

$$
\left\{ \begin{array}{l} x = x_{A} + \lambda a + \mu a^{\prime} \\ y = y_{A} + \lambda b + \mu b^{\prime} \\ z = z_{A} + \lambda c + \mu c^{\prime}. \end{array} \right.
$$

Le système :

$$
\left\{ \begin{array}{l} x = x_{A} + \lambda a + \mu a^{\prime} \\ y = y_{A} + \lambda b + \mu b^{\prime} \\ z = z_{A} + \lambda c + \mu c^{\prime} \end{array} \right. \quad \text { avec } \quad (\lambda , \mu) \in \mathbb {R}^{2}
$$

est appelé paramétrage du plan P.

- On peut déterminer une équation cartésienne de $\mathcal{P}$ en utilisant le produit mixte. Un point de l'espace $M(x,y,z)$ appartient au plan $\mathcal{P}$ si, et seulement si, les vecteurs $\vec{u},\vec{v}$ et $\overrightarrow{AM}$ sont coplanaires, c'est-à-dire si, et seulement si :

$$
[ \vec {u}, \vec {v}, \overrightarrow {A M} ] = 0.
$$

$\sqrt{\text{Ex. 9. Soit } \vec{u}\left|\begin{array}{c}1\\3\\-1\end{array},\vec{v}\right|\begin{array}{c}1\\0\\1\end{array},A\left|\begin{array}{c}-1\\1\end{array}\right.$ et $\mathcal{P}=A+\operatorname{Vect}(\vec{u},\vec{v})$

Si $M\left| \begin{array}{c}x\\ y\\ z \end{array} \right.$ est un point de l'espace, on a les équivalences suivantes :

$$
\begin{array}{r l} {M \in \mathcal {P}} & {\Longleftrightarrow [ \vec {u}, \vec {v}, \overrightarrow {A M} ] = 0} \\ & {\Longleftrightarrow \left| \begin{array}{ccc} 1 & 1 & x + 1 \\ 3 & 0 & y - 1 \\ -1 & 1 & z - 1 \end{array} \right| = 0 \Longleftrightarrow 3 x - 2 y - 3 z + 8 = 0.} \end{array}
$$

### Définition par trois points non alignés

Soit $A \left| \begin{array}{c} x_A \\ y_A \\ z_A \end{array} \right.$, $B \left| \begin{array}{c} x_B \\ y_B \\ z_B \end{array} \right.$ et $C \left| \begin{array}{c} x_C \\ y_C \\ z_C \end{array} \right.$ trois points non alignés et P le plan (ABC). Le plan P passe par A et les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont non colinéaires, donc $\mathcal{P} = A + \text{Vect}(\overrightarrow{AB}, \overrightarrow{AC})$.

![Figure](figures/geometrie-de-l-espace-1-p12-2.jpg)

- On dispose du paramétrage suivant du plan $\mathcal{P}$ :

$$
\left\{ \begin{array}{l l} x = x_{A} + \lambda (x_{B} - x_{A}) + \mu (x_{C} - x_{A}) \\ y = y_{A} + \lambda (y_{B} - y_{A}) + \mu (y_{C} - y_{A}) \\ z = z_{A} + \lambda (z_{B} - z_{A}) + \mu (z_{C} - z_{A}) \end{array} \right. \quad \text {avec} \quad (\lambda , \mu) \in \mathbb {R}^{2}.
$$

- Le vecteur $\overrightarrow{AB} \wedge \overrightarrow{AC}$ est un vecteur normal au plan $\mathcal{P}$.

- Un point $M$ appartient au plan $\mathcal{P}$ si, et seulement si, les vecteurs $\overrightarrow{AB},\overrightarrow{AC}$ et $\overrightarrow{AM}$ sont coplanaires, c'est-à-dire si, et seulement si :

$$
[ \overrightarrow {A B}, \overrightarrow {A C}, \overrightarrow {A M} ] = 0.
$$

En calculant le produit mixte $[\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AM}]$, on trouve une équation cartésienne du plan (ABC).

<!-- p. 13 -->
Définition 8

On dit que D est une droite s'il existe un point A et un vecteur non nul  $\vec{u}$  tels que :

$\mathcal{D} = \{A + \lambda\vec{u} \mid \lambda \in \mathbb{R}\}$.

On note  $D = A + \operatorname{Vect}\vec{u}$  et l'on dit que D est la droite passant par le point A dirigée par le vecteur  $\vec{u}$, appelé vecteur directeur de la droite D.

### Définition par point et vecteur normal

Soit $A\left| \begin{array}{c}x_{A}\\ y_{A}\\ z_{A} \end{array} \right.$ un point de l'espace et $\vec{n}\left| \begin{array}{c}a\\ b\\ c \end{array} \right.$ un vecteur non nul. Notons $\mathcal{P}$ le plan passant par $A$ et de vecteur normal $\vec{n}$. Un point $M\left| \begin{array}{c}x\\ y\\ z \end{array} \right.$ appartient au plan $\mathcal{P}$ si, et seulement si, les vecteurs $\overrightarrow{AM}$ et $\vec{n}$ sont orthogonaux, c'est-à-dire si, et seulement si:

Exo 17.6

$$
\overrightarrow {A M} \cdot \vec {n} = 0 \qquad \mathrm{soit} \qquad a (x - x_{A}) + b (y - y_{A}) + c (z - z_{A}) = 0.
$$

### 2 Modes de définition d'une droite

### Définition par point et vecteur directeur

Soit $A \left| \begin{array}{c} x_{A} \\ y_{A} \\ z_{A} \end{array} \right.$ un point et $\vec{u} \left| \begin{array}{c} a \\ b \\ c \end{array} \right.$ un vecteur non nul.

Considérons la droite $\mathcal{D} = A + \mathrm{Vect}(\vec{u})$. Un point $M\left| \begin{array}{c}x\\ y\\ z \end{array} \right.$ de l'espace appartient à la droite $\mathcal{D}$ si, et seulement s'il existe $\lambda \in \mathbb{R}$ tel que:

$$
\left\{ \begin{array}{l l} x = x_{A} + \lambda a \\ y = y_{A} + \lambda b \\ z = z_{A} + \lambda c. \end{array} \right.
$$

Le système :

$$
\left\{ \begin{array}{l l} x = x_{A} + \lambda a \\ y = y_{A} + \lambda b \\ z = z_{A} + \lambda c \end{array} \right. \quad \text { avec } \quad \lambda \in \mathbb {R}
$$

est appelé paramétrage de la droite D.

### Définition par deux points distincts

Soit $A\left| \begin{array}{ll}x_{A}\\ y_{A}\\ z_{A} \end{array} \right.$ et $B\left| \begin{array}{ll}x_{B}\\ y_{B}\\ z_{B} \end{array} \right.$ deux points distincts et $\mathcal{D}$ la droite $(AB)$.

La droite $\mathcal{D}$ passe par $A$ et le vecteur $\overrightarrow{AB}$ en est un vecteur directeur.

Donc $\mathcal{D} = A + \mathrm{Vect}\overrightarrow{AB}$ et l'on dispose du paramétrage suivant de la droite $\mathcal{D}$ :

Exo 17.7

$$
\left\{ \begin{array}{l l} x = x_{A} + \lambda (x_{B} - x_{A}) \\ y = y_{A} + \lambda (y_{B} - y_{A}) \\ z = z_{A} + \lambda (z_{B} - z_{A}) \end{array} \right. \quad \mathrm{avec} \quad \lambda \in \mathbb {R}.
$$

<!-- p. 14 -->
### Définition par intersection de deux plans non parallèles

Soit $\vec{n}(a,b,c)$ et $\vec{n}'(a',b',c')$ deux vecteurs non colinéaires, ainsi que $\mathcal{P}$ et $\mathcal{P}'$ deux plans de vecteurs normaux respectifs $\vec{n}$ et $\vec{n}'$.

Alors on admet que les plans $\mathcal{P}$ et $\mathcal{P}'$ sont ne sont pas parallèles et que leur intersection $\mathcal{D} = \mathcal{P} \cap \mathcal{P}'$ est une droite de vecteur directeur $\vec{n} \wedge \vec{n}'$. Si de plus les plans $\mathcal{P}$ et $\mathcal{P}'$ admettent comme équations cartésiennes :

$$
\left\{ \begin{array}{l} \mathcal {P}: a x + b y + c z + d = 0 \\ \mathcal {P}^{\prime}: a^{\prime} x + b^{\prime} y + c^{\prime} z + d^{\prime} = 0 \end{array} \right.
$$

![Figure](figures/geometrie-de-l-espace-1-p14-1.jpg)

alors un point $M \left| \begin{array}{c} x \\ y \\ z \end{array} \right.$ appartient à la droite D si, et seulement si :

$$
\left\{ \begin{array}{l} a x + b y + c z + d = 0 \\ a^{\prime} x + b^{\prime} y + c^{\prime} z + d^{\prime} = 0. \end{array} \right.
$$

Le système précédent s'appelle système d'équations cartésiennes de $\mathcal{D}$. L'exemple suivant montre comment obtenir un système d'équations cartésiennes d'une droite définie par un paramétrage.

Ex. 10. Soit D la droite définie par le paramétrage

$$
\left\{ \begin{array}{l} x = 1 + 2 \lambda \\ y = 1 + \lambda \\ z = 2 - \lambda \end{array} \right. \quad \text { avec } \quad \lambda \in \mathbb {R}.
$$

On note $A \left| \begin{array}{c} 1 \\ 1 \\ 2 \end{array} \right.$ et $\vec{u} \left| \begin{array}{c} 2 \\ 1 \\ -1 \end{array} \right.$. On a $D = A + \operatorname{Vect} \vec{u}$, donc un point $M \left| \begin{array}{c} x \\ y \\ z \end{array} \right.$ appartient à la droite D si, et seulement si, les vecteurs $\vec{u}$ et $\overrightarrow{AM}$ sont colinéaires, c'est-à-dire si, et seulement si :

$$
\vec {u} \wedge \overrightarrow {A M} = 0 \quad \text {soit} \quad \left\{ \begin{array}{r l r l} (y - 1) + & (z - 2) = 0 & & (L_{1}) \\ - (x - 1) & -2 (z - 2) = 0 & & (L_{2}) \\ - (x - 1) + 2 (y - 1) & = 0 & & (L_{3}). \end{array} \right.
$$

Comme $L_{3} = 2L_{1} + L_{2}$, le système suivant :

$$
\left\{ \begin{array}{r l} (y - 1) + (z - 2) & = 0 \\ - (x - 1) - 2 (z - 2) & = 0 \end{array} \right. \quad \text {soit} \quad \left\{ \begin{array}{r l} y + z - 3 & = 0 \\ -x - 2 z + 5 & = 0 \end{array} \right.
$$

est un système d'équations cartésiennes de la droite D, les deux équations cartésiennes obtenues étant les équations de deux plans d'intersection D.

<!-- p. 15 -->
### 3 Projection d'un point sur une droite ou sur un plan Projeté orthogonal sur une droite

Soit D une droite et A un point de l'espace. Dans un plan contenant A et D, la droite passant par A et perpendiculaire à D intersecte celle-ci en un point H appelé projeté orthogonal du point A sur la droite D.

## L1 p. 21, lignes 1116-1156
\* Sinon, l'orthogonalité des vecteurs $\vec{w}$ et $\vec{u} \wedge \vec{v}$ impliquent que $\vec{w} \in \operatorname{Vect}(\vec{u}, \vec{v})$ (cf. deuxième résultat admis page 622).

Dans les deux cas, les vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont coplanaires.

<!-- p. 22 -->
### Chapitre 17. Géométrie élémentaire de l'espace

### Proposition 12

- Commençons par montrer que $\mathcal{P}$ n'est pas l'ensemble vide.

Puisque les réels $a$, $b$ et $c$ ne sont pas tous nuls, on a $a^2 + b^2 + c^2 > 0$ et l'on peut poser :

$$
\alpha = -\frac {a d}{a^{2} + b^{2} + c^{2}}, \quad \beta = -\frac {b d}{a^{2} + b^{2} + c^{2}} \quad \mathrm{et} \quad \gamma = -\frac {c d}{a^{2} + b^{2} + c^{2}}.
$$

On a alors :

$$
a \alpha + b \beta + c \gamma + d = -\frac {d}{a^{2} + b^{2} + c^{2}} (a^{2} + b^{2} + c^{2}) + d = 0.
$$

Le point $A(\alpha,\beta,\gamma)$ appartient donc à l'ensemble P.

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

## L2 p. 2, lignes 75-149
Théorème 15.6.— Expression du produit mixte en BOND —. Soit $\mathcal{B} = (\vec{e}_1, \vec{e}_2, \vec{e}_3)$ une base orthonormée directe de $\mathbb{R}^3$. Si $\vec{u}, \vec{v}$ et $\vec{w}$ sont les vecteurs de coordonnées respectives $(u_1, u_2, u_3)$, $(v_1, v_2, v_3)$ et $(w_1, w_2, w_3)$ alors

$\boxed{[\vec{u},\vec{v},\vec{w}]=\left|\begin{matrix}u_{2}&v_{2}\\ u_{3}&v_{3}\end{matrix}\right|\cdot w_{1}-\left|\begin{matrix}u_{1}&v_{1}\\ u_{3}&v_{3}\end{matrix}\right|\cdot w_{2}+\left|\begin{matrix}u_{1}&v_{1}\\ u_{2}&v_{2}\end{matrix}\right|\cdot w_{3}}$

### Plans de l'espace

### Définition et caractérisations d'un plan

Définition : Soit $A \in \mathbb{R}^{3}$, $(\vec{u}, \vec{v})$ un couple de vecteurs non colinéaires de $\mathbb{R}^{3}$. Le plan affine passant par $A$ et dirigé par $\vec{u}$ et $\vec{v}$ est l'ensemble

$$
\mathcal {P} (A, \vec {u}, \vec {v}) = \{M \in \mathbb {R}^{3} | \overrightarrow {A M} \in \mathcal {P} (\vec {u}, \vec {v}) \} = \{A + \lambda \cdot \vec {u} + \mu \cdot \vec {v}; (\lambda , \mu) \in \mathbb {R}^{2} \}
$$

Vocabulaire :

- La direction de $\mathcal{P}$ est l'ensemble $\vec{\mathcal{P}}$ de ses vecteurs $\vec{\mathcal{P}} = \{\overrightarrow{AB}; (A, B) \in \mathcal{P} \times \mathcal{P}\}$.

- Le triplet $(A; \vec{u}, \vec{v})$ est appelé un repère de $\mathcal{P}$. On note $\mathcal{P} = \mathcal{P}(A; \vec{u}, \vec{v})$ ou $\mathcal{P} = A + \operatorname{Vect}(\vec{u}, \vec{v})$ le plan de repère $(A; \vec{u}, \vec{v})$.

Remarque : un plan affine est entièrement caractérisé par la donnée d'un repère A, $\vec{u}$, $\vec{v}$ ou de trois points A, B, C non alignés, ou d'un point A et un vecteur normal $\vec{n}$.

Proposition 15.7.— Soit P le plan passant par A, dirigée par ( $\vec{u}, \vec{v}$ ), de vecteur normal $\vec{n}$. Pour tout point M du plan, on a

$$
M \in \mathcal {P} \quad \Longleftrightarrow \quad \overrightarrow {A M}
$$

$\vec{u}$ et $\vec{v}$ sont colinéaires

$$
\Longleftrightarrow [ \overrightarrow {A M}, \vec {u}, \vec {v} ] = 0
$$

$$
\Longleftrightarrow \overrightarrow {A M}
$$

et $\vec{n}$ sont orthogonaux

$$
\Longleftrightarrow \overrightarrow {A M} \cdot \vec {n} = 0.
$$

<!-- p. 3 -->
### Représentations paramétriques d'un plan

Soit $\mathcal{P} = \mathcal{P}(A, \vec{u}, \vec{v})$. Par définition, un point $M$ appartient à $\mathcal{P}$ si et seulement si, le vecteur $\overrightarrow{AM}$ est combinaison linéaire de $\vec{u}$ et $\vec{v}$. Autrement dit :

Proposition 15.8.— Soit $\mathcal{R} = (O, \vec{e}_1, \vec{e}_2, \vec{e}_3)$ un repère orthonormé direct (ROND) de $\mathbb{R}^3$. Si $\vec{u}$ et $\vec{u}$ sont les vecteurs de coordonnées respectives $(u_1, u_2, u_3)$ et $(v_1, v_2, v_3)$ et $A$ a pour coordonnées $(a_1, a_2, a_3)$, alors $\mathcal{P}(A, \vec{u}, \vec{v})$ admet pour système d'équations paramétriques :

$\left\{ \begin{array}{ccc} x & = & a_1 + \lambda u_1 + \mu v_1 \\ y & = & a_2 + \lambda u_2 + \mu v_2 \\ z & = & a_3 + \lambda u_3 + \mu v_3 \end{array} \right.$, $(\lambda, \mu) \in \mathbb{R}^2$

### Équations cartésiennes d'un plan

Proposition 15.9.— Équations cartésiennes de plans —.
Tout plan P de l'espace admet une équation cartésienne de la forme

$$
a x + b y + c z + d = 0,
$$

$$
(a, b, c) \neq (0, 0, 0)
$$

Réciproquement, pour tout triplet $(a,b,c)\neq (0,0,0)$, l'ensemble des points de l'espace vérifiant l'équation ci-dessus est un plan $\mathcal{P}$ de vecteur normal $\vec{n}$ de coordonnées $(a,b,c)$ et de de direction le plan vectoriel $\vec{\mathcal{P}}$ d'équation cartésienne $ax + by + cz = 0$.

### Distance d'un point à un plan

Proposition 15.10.— Projeté orthogonal sur un plan —. Soit P un plan et  $M_{0}$  un point de  $R^{3}$.

Il existe un point H de  $R^{3}$, unique, tel que  $\left\{\begin{array}{l}\bullet\quad H\in\mathcal{P}\\ \bullet\quad\overrightarrow{HM_{0}}\perp\vec{\mathcal{P}}\end{array}\right.$.

Le point H est appelé le projeté orthogonal de  $M_{0}$  sur P.

## L2 p. 3, lignes 162-198
d (M_{0}, \mathcal {P}) = \min \{M_{0} M; M \in \mathcal {P} \} = M_{0} H
$$

Proposition 15.11.— Distance d'un point à un plan —. Dans l'espace  $\mathbb{R}^{3}$  rapporté à un ROND, on considère un point  $M_{0}(x_{0},y_{0},z_{0})$  et un plan  $\mathcal{P}$  d'équation cartésienne  $ax+by+cz+d=0$, de vecteur normal  $\vec{n}\begin{pmatrix} a \\ b \\ c \end{pmatrix}$, de repère  $(A,\vec{v}_{1},\vec{v}_{2})$. Pour tout point  $M_{0}$  de  $E$  de coordonnées  $(x_{0},y_{0},z_{0})$, on a :

$d(M,\mathcal{P})=\frac{\left|\overrightarrow{AM_{0}},\vec{v}_{1},\vec{v}_{2}\right|}{\|\vec{v}_{1}\wedge\vec{v}_{2}\|}=\frac{\left|\overrightarrow{AM_{0}}\cdot\vec{n}\right|}{\|\vec{n}\|}=\frac{|ax_{0}+by_{0}+cz_{0}+d|}{\sqrt{a^{2}+b^{2}+c^{2}}}$

<!-- p. 4 -->
Proposition 15.12.— Équations cartésiennes des droites de l'espace

Les droites de l'espace $\mathbb{R}^3$ sont données par des équations de la forme:

$\left\{\begin{array}{l}ax+by+cz+d=0\\a'x+b'y+c'z+d'=0\end{array}\right.$

avec les vecteurs $\vec{n}=(a,b,c)$ et $\vec{n}'=(a',b',c')$ non colinéaires.

[Diagram: P, n, n', n, n, n']

### Droites de l'espace

### Définition et caractérisations d'une droite

Une droite est l'intersection de deux plans non parallèles, d'où la propriété :

![Figure](figures/geometrie-de-l-espace-2-p4-1.jpg)

### Équations paramétriques d'une droite

Proposition 15.13.— Équations paramétriques des droites de l'espace —. La droite D passant par le point  $A(x_{A},y_{A},z_{A})$  et dirigée par le vecteur non nul  $\vec{u}=(\alpha,\beta,\gamma)$  est déterminée par les équations paramétriques :  $\left\{\begin{aligned}x&=x_{A}+t\cdot\alpha\\ y&=y_{A}+t\cdot\beta\\ z&=z_{A}+t\cdot\gamma\end{aligned}\right.$,  $t\in R$.

### Distance d'un point à une droite

Proposition 15.14.— Distance d'un point à une droite de l'espace

Étant donné un point $M_{0}$ de l'espace et une droite $\mathcal{D}$ passant par un point $A$ et dirigée par un vecteur non nul $\vec{u}$, la distance du point $M_{0}$ à la droite $\mathcal{D}$ est obtenue par :

$$

## L2 p. 7, lignes 358-418
factorise par $(\lambda-1):\lambda^{3}-3\lambda+2=(\lambda-1)\cdot(\lambda^{2}+\lambda-2)=(\lambda-1)^{2}\cdot(\lambda+2)$. L'équation admet exactement deux solutions réelles (dont une solution double!):

$$
\lambda = 1 \quad \mathrm{et} \quad \lambda = -2.
$$

### Plans de l'espace

Méthode 15.6.— Comment déterminer l’équation cartésienne d’un plan
Pour obtenir l’équation cartésienne d’un plan, on utilise la proposition 15.7. Tout dépend du mode de définition du plan P.

![Figure](figures/geometrie-de-l-espace-2-p7-1.jpg)

$$
\mathcal {P}: \overrightarrow {A M} \cdot \vec {n} = 0
$$

$$
\mathcal {P}: [ \overrightarrow {A M}, \vec {u}, \vec {v} ] = 0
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

② Trouver une solution particulière au système de deux équations à trois inconnues en prenant par exemple l'une des inconnues égale à 0 : un point de $\mathcal{D}$.

▶ Pour passer d’équations paramétriques $\left\{ \begin{array}{l} x = \alpha \cdot t + p \\ y = \beta \cdot t + q \\ z = \gamma \cdot t + r \end{array} \right.$ à des équations cartésiennes, en notant $A(p, q, r)$ et $\vec{u} = (\alpha, \beta, \gamma)$:

① Trouver un vecteur $\vec{n}$ orthogonal à $\vec{u}$.

② Calculer $\vec{n}' = \vec{n} \wedge \vec{u}$.

③ Déterminer des équations des plans $\mathcal{P}: \overrightarrow{AM} \cdot \vec{n} = 0$ et $\mathcal{P}': \overrightarrow{AM} \cdot \vec{n}' = 0$.

④ Regrouper les deux équations à trois inconnues.

### Mise en œuvre : exercice 15.2, exercice 15.3

☐ Méthode 15.8.— Comment calculer une perpendiculaire commune à deux droites non parallèles

Soit D et D' deux droites non parallèles de l'espace. Voici une démarche infaillible :

① Trouver deux points A et A' puis deux vecteurs directeurs  $\vec{u}$  et  $\vec{u}'$  respectivement pour les droites D et D'.

## L3 p. 8, lignes 355-424
Soient $(\vec{i},\vec{j},\vec{k})$ une base orthonormée directe de l'espace et $\vec{u},\vec{v},\vec{w}$ trois vecteurs de coordonnées respectives $(x,y,z),(x',y',z')$ et $(x'',y'',z'')$ dans cette base. Alors :

$$
\det (\vec {u}, \vec {v}, \vec {w}) = [ \vec {u}, \vec {v}, \vec {w} ] = \left| \begin{array}{ccc} x & x^{\prime} & x^{\prime \prime} \\ y & y^{\prime} & y^{\prime \prime} \\ z & z^{\prime} & z^{\prime \prime} \end{array} \right| = x \left| \begin{array}{cc} y^{\prime} & y^{\prime \prime} \\ z^{\prime} & z^{\prime \prime} \end{array} \right| - y \left| \begin{array}{cc} x^{\prime} & x^{\prime \prime} \\ z^{\prime} & z^{\prime \prime} \end{array} \right| + z \left| \begin{array}{cc} x^{\prime} & x^{\prime \prime} \\ y^{\prime} & y^{\prime \prime} \end{array} \right|.
$$

### 4 Plans

Proposition 16.13 (Caractérisation d'un plan de l'espace).

Un plan P est entièrement déterminé :

(i) soit par la donnée de trois points non alignés A, B et C. Le plan P est donc l'ensemble des points M tels que les points $\overrightarrow{AM}, \overrightarrow{AB}$ et $\overrightarrow{AC}$ sont coplanaires :

$$
M \in \mathcal {P} \iff \det (\overrightarrow {A M}, \overrightarrow {A B}, \overrightarrow {A C}) = 0;
$$

(ii) soit par la donnée d'un point A et de deux vecteurs $\vec{u}$ et $\vec{v}$ non colinéaires (dits directeurs). Le plan P est donc l'ensemble des points M pour lesquels le vecteur $\overrightarrow{AM}$ est coplanaire avec les vecteurs $\vec{u}$ et $\vec{v}$ :

$$
M \in \mathcal {P} \iff \det (\overrightarrow {A M}, \vec {u}, \vec {v}) = 0.
$$

On note $\mathcal{P} = A + \mathrm{Vect}(\vec{u},\vec{v})$ ou encore $\mathcal{P} = A + \mathbf{R}\vec{u} +\mathbf{R}\vec{v};$

(iii) soit par la donnée d'un point A et d'un vecteur $\vec{n} \neq \vec{0}$ orthogonal au plan.

Le plan P est donc l'ensemble des points M tels que les vecteurs $\overrightarrow{AM}$ sont orthogonaux au vecteur $\vec{n}$ :

$$
M \in \mathcal {P} \iff \overrightarrow {A M} \cdot \vec {n} = 0.
$$

![Figure](figures/geometrie-de-l-espace-4-p8-1.jpg)

Proposition 16.14 (Équation cartésienne d'un plan).

(i) Tout plan de l'espace admet une équation cartésienne du type :

$$
a x + b y + c z + d = 0 \text { où } a, b, c, d \in \mathbf {R} \text { avec } (a, b, c) \neq (0, 0, 0)
$$

<!-- p. 9 -->
(ii) Réciproquement toute équation cartésienne du type $ax + by + cz + d = 0$ avec $(a, b, c) \neq (0, 0, 0)$ définit un plan.

Proposition 16.15 (Vecteur normal d'un plan).

Le plan d'équation $ax + by + cz + d = 0$ avec $(a,b,c) \neq (0,0,0)$ admet le vecteur $\vec{n}(a,b,c)$ pour vecteur normal.

Remarque.

Soit un plan P de vecteur normal $\vec{n}$. Tout vecteur $\vec{u}$ qui vérifie $\vec{u} \cdot \vec{n} = 0$ est parallèle au plan P.

Proposition 16.16 (Paramétrage d'un plan).

Le plan P passant par le point $A(x_{A},y_{A},z_{A})$ et dirigé par les deux vecteurs $\vec{u}(x_{u},y_{u},z_{u})$ et $\vec{v}(x_{v},y_{v},z_{v})$ est caractérisé par :

$$
\begin{array}{r l} M (x, y, z) \in \mathcal {P} & \Longleftrightarrow \left\{ \begin{array}{l} x = x_{A} + s x_{u} + t x_{v} \\ y = y_{A} + s y_{u} + t y_{v} \\ z = z_{A} + s z_{u} + t z_{v} \end{array} \right. (s, t) \in \mathbf {R}^{2} \\ & \Longleftrightarrow M = A + s \vec {u} + t \vec {v} o \dot {u} s, t \in \mathbf {R} \\ & \Longleftrightarrow \mathcal {P} = A + \mathrm{Vect} (\vec {u}, \vec {v}). \end{array}
$$

Définition 16.10 (Distance d'un point à un plan).

La distance du point $M_{0}$ à un plan P est la distance $M_{0}H$ avec H le projeté orthogonal de $M_{0}$ sur le plan P.

Proposition 16.17 (Expression de la distance d'un point à un plan).

Soit P un plan passant par le point A, de vecteurs directeurs $(\vec{u}, \vec{v})$, de vecteur normal $\vec{n}$ et d'équation cartésienne $ax + by + cz + d = 0$. Soit $M_{0}(x_{0}, y_{0}, z_{0})$ un point quelconque de l'espace. La distance de $M_{0}$ à P est donnée par :

## L3 p. 10, lignes 471-524
$$

Comme $\|\vec{n}\|=\sqrt{a^{2}+b^{2}+c^{2}}$, on obtient bien le dernier résultat attendu.

### 5 Droites

Proposition 16.18 (Caractérisation d'une droite de l'espace).

Une droite D est entièrement déterminée :

(i) soit par la donnée de deux points non alignés A et B. La droite D est donc l'ensemble des points M tels que les vecteurs $\overrightarrow{AM}$ et $\overrightarrow{AB}$ sont colinéaires;

(ii) soit par la donnée d'un point A et d'un vecteur $\vec{u}$. La droite D est donc l'ensemble des points M tels que les vecteurs $\overrightarrow{AM}$ et $\vec{u}$ sont colinéaires.

On note $\mathcal{D} = A + \mathbf{R}\vec{u}$ ou $\mathcal{D} = A + \mathrm{Vect}(\vec{u})$ ;

(iii) soit par la donnée de deux plans sécants P et P'. La droite D est alors l'ensemble des points M appartenant à la fois à P et à P'.

### Remarques.

— Une droite $\mathcal{D}=A+\mathrm{Vect}(\vec{u})$ est dite perpendiculaire (ou orthogonale) à un plan $\mathcal{P}$ de vecteur normal $\vec{n}$ si les vecteurs $\vec{u}$ et $\vec{n}$ sont colinéaires, cela signifie que $\mathcal{D}$ est orthogonale à toute droite contenue dans $\mathcal{P}$.

— Une droite $\mathcal{D}=A+\operatorname{Vect}(\vec{u})$ est dite parallèle à un plan P de vecteur normal $\vec{n}$ si les vecteurs $\vec{u}$ et $\vec{n}$ sont orthogonaux.

<!-- p. 11 -->
Proposition 16.19 (Représentation paramétrique d'une droite (RP)).

La droite D passant par le point $A(x_{A},y_{A},z_{A})$ et dirigée par le vecteur $\vec{u}(x_{u},y_{u},z_{u})$ est paramétrée par :

$$
\left\{ \begin{array}{l l} x = x_{A} + t x_{u} \\ y = y_{A} + t y_{u} & t \in \mathbf {R}. \\ z = z_{A} + t z_{u} \end{array} \right.
$$

Proposition 16.20 (Système d'équations cartésiennes d'une droite).

(i) Toute droite de l'espace admet un système d'équations cartésiennes (SEC) du type :

$$
\left\{ \begin{array}{l} a x + b y + c z + d = 0 \\ a^{\prime} x + b^{\prime} y + c^{\prime} z + d^{\prime} = 0 \end{array} \right.
$$

où $(a,b,c)$ et $(a',b',c')$ ne sont pas proportionnels.

(ii) Réciproquement, tout système du type précédent définit une droite.

Définition 16.11 (Distance d'un point à une droite).

La distance du point $M_{0}$ à une droite D est la distance $M_{0}H$ avec H le projeté orthogonal de $M_{0}$ sur la droite D.

Proposition 16.21 (Expression de la distance d'un point à une droite).

Soit D une droite passant par le point A et dirigée par un vecteur $\vec{u}$.

## L3 p. 14, lignes 656-999
— Les réflexions vectorielles de l'espace possèdent les mêmes propriétés que les symétries vectorielles du plan : conservation des longueurs, des mesures d'angles géométriques.

De même, S est inversible et $S^{-1} = S$.

— La réflexion par rapport à la droite vectorielle $\mathcal{D} = (O, \vec{K})$ correspond à la rotation d'axe $\mathcal{D}$ et d'angle $\pi$.

<!-- p. 15 -->
Méthode 1 : Caractériser un plan

Un plan P est déterminé :

- Soit par la donnée d'un point  $A(x_{A}, y_{A}, z_{A})$  et d'un vecteur  $\vec{n}(a, b, c) \neq \vec{0}$  orthogonal au plan. Le plan P est donc d'équation  $ax + by + cz + d = 0$, puis on détermine d grâce au fait que les coordonnées de A vérifient l'équation du plan. En résumé :

$\mathcal{P}: a(x - x_{A}) + b(y - y_{A}) + c(z - z_{A}) = 0.$

- Soit par la donnée d'un point  $A(x_{A}, y_{A}, z_{A})$  et de deux vecteurs  $\vec{u}(x_{u}, y_{u}, z_{u})$  et  $\vec{v}(x_{v}, y_{v}, z_{v})$  non colinéaires.

Le plan P est donc d'équation :

$\left|\begin{matrix}x-x_{A}&x_{u}&x_{v}\\y-y_{A}&y_{u}&y_{v}\\z-z_{A}&z_{u}&z_{v}\end{matrix}\right|=0.$

- Soit par la donnée de trois points non alignés A, B et C.

On reprend précédent point avec  $\vec{u}=\overrightarrow{AB}$  et  $\vec{v}=\overrightarrow{AC}$.

### Méthodes

### Exemple 16.1

1/ Donner une paramétrisation et une équation cartésienne d'un plan passant par le point A(1,2,3) et dirigée par $\vec{u}(0,-1,3)$ et $\vec{v}(1,0,2)$.

2/ Déterminer une paramétrisation et une équation cartésienne du plan passant par $A(1,2,3), B(1,0,1)$ et $C(0,1,1)$.

### Solution :

1/

- Paramétrisation du plan $\mathcal{P} = A + \mathrm{Vect}(\vec{u},\vec{v})$ :

$$
\left\{ \begin{array}{l l} x = 1 + t \\ y = 2 - s \\ z = 3 + 3 s + 2 t \end{array} \right. (s, t) \in \mathbf {R}^{2}.
$$

- Équation cartésienne de $\mathcal{P}$ :

$$
\left| \begin{array}{ccc} x - 1 & 0 & 1 \\ y - 2 & -1 & 0 \\ z - 3 & 3 & 2 \end{array} \right| = 0 \iff - 2 x + 3 y + z - 7 = 0.
$$

2/ On trouve $\overrightarrow{AB}(0,-2,-2)$ colinéaire à $\vec{u}(0,1,1)$ et $\overrightarrow{BC}(-1,1,0)$ et on en déduit que le plan $Q = A + \text{Vect}(\overrightarrow{AB}, \overrightarrow{BC}) = A + \text{Vect}(\vec{u}, \overrightarrow{BC})$.

<!-- p. 16 -->
- Paramétrisation du plan $\mathcal{Q}$ :

$$
\left\{ \begin{array}{l} x = 1 - t \\ y = 2 + s + t (s, t) \in \mathbf {R}^{2}. \\ z = 3 + s \end{array} \right.
$$

- Équation cartésienne de $\mathcal{Q}$ :

$$
\left| \begin{array}{ccc} x - 1 & 0 & -1 \\ y - 2 & 1 & 1 \\ z - 3 & 1 & 0 \end{array} \right| = 0 \iff x + y - z = 0.
$$

√ On aurait pu également effectuer le produit vectoriel des vecteurs directeurs afin d'obtenir un vecteur normal, ce qui nous aurait permis d'utiliser le premier point de la méthode.

### Méthode 2 : Passage d'une RP à une EC d'un plan

Soit $\mathcal{P}$ un plan dont on connaît une représentation paramétrique (RP):

$$
A + s \vec {u} + t \vec {v}, (s, t) \in \mathbf {R}^{2}.
$$

Pour obtenir une équation cartésienne (EC) de $\mathcal{P}$ :

1. extraire de la paramétrisation les coordonnées d'un point de passage A du plan ;

2. extraire aussi deux vecteurs directeurs $\vec{u}$ et $\vec{v}$ ou encore un vecteur normal $\vec{n} = \vec{u} \wedge \vec{v}$ au plan;

3. enfin, appliquer la méthode 1.

### Remarque.

On peut aussi utiliser la méthode rapide suivante : on élimine les paramètres s et t entre les trois équations pour ne laisser qu'une seule équation cartésienne. Cela revient donc à trouver une condition nécessaire et suffisante sur $(x, y, z)$ pour que le système d'équations ait une solution commune en $(s, t)$.

### Exemple 16.2

Déterminer une équation cartésienne de plan $\mathcal{P}:\left\{ \begin{array}{ll}x = 2 + s\\ y = -1 + 2s + t & (s,t)\in \mathbf{R}^{2}\\ z = 1 + s + t \end{array} \right.$

de deux façons différentes.

### Solution :

- Méthode 1

On remarque que $\mathcal{P}$ passe par $A(2,-1,1)$ et qu'il est dirigé par $\vec{u}(1,2,1)$ et $\vec{v}(0,1,1)$. On en déduit qu'il admet pour vecteur normal :

$$
\vec {u} (1, 2, 1) \wedge \vec {v} (0, 1, 1) = \vec {n} (1,-1, 1)
$$

<!-- p. 17 -->
et qu'il admet donc pour équation cartésienne :

$$
(x - 2) - (y + 1) + (z - 1) = 0 \iff x - y + z - 4 = 0.
$$

### Méthode 2

Exprimons les paramètres s et t à l'aide des deux premières équations de la représentation paramétrique en fonction de x, y et z. On obtient s = x - 2 et $t = y - 2x + 5$. On reporte ces résultats dans la dernière équation et on trouve :

$$
z = 1 + x - 2 + y - 2 x + 5 \iff x - y + z - 4 = 0.
$$

- Méthode 3 : Passage d'une EC à une RP d'un plan
Soit $\mathcal{P}$ un plan dont on connaît une équation cartésienne (EC) :

$$
a x + b y + c z + d = 0.
$$

Pour obtenir une représentation paramétrique (RP) de $\mathcal{P}$, on peut suivre la démarche suivante :

1. extraire de l'équation cartésienne $\vec{n}(a,b,c)$ un vecteur normal au plan et les coordonnées d'un point de passage $A$ en fixant arbitrairement deux de ses coordonnées;

2. chercher un vecteur $\vec{u}$ tel que $\vec{u} \perp \vec{n}$, puis on peut prendre $\vec{v} = \vec{u} \wedge \vec{n}$. Ainsi $\vec{u}$ et $\vec{v}$ sont non colinéaires et orthogonaux à $\vec{n}$, donc ils dirigent le plan $\mathcal{P}$ ;

3. écrire la paramétrisation de $\mathcal{P}: A + s\vec{u} + t\vec{v}$, $(s,t) \in \mathbf{R}^2$.

### Remarque.

On peut également poser l'une des trois variables égale à t, une autre égale à s puis on exprime, si cela est possible, la troisième variable en fonction de s et t.

### Exemple 16.3

Déterminer à l'aide de deux méthodes différentes une représentation paramétrique du plan :

$$
\mathcal {P}: 2 x + y - z - 3 = 0.
$$

### Solution :

### Méthode 1

On fixe $x = z = 0$, on obtient $y = 3$. Ainsi, $A(0,3,0)$ est un point de $\mathcal{P}$. Le vecteur $\vec{n}(2,1,-1)$ étant normal à $\mathcal{P}$, on en déduit que $\vec{u}(0,1,1)$ qui est clairement orthogonal à $\vec{n}$ est un vecteur directeur de $\mathcal{P}$, de même le vecteur $\vec{n}(2,1,-1) \wedge \vec{u}(0,1,1) = \vec{v}(2,-2,2) = 2\vec{v}'$ avec $\vec{v}'(1,-1,1)$ est aussi vecteur directeur de $\mathcal{P}$. On en déduit une représentation paramétrique du plan :

$$
\mathcal {P} = A + \mathrm{Vect} (\vec {u}, \vec {v}^{\prime}): \left\{ \begin{array}{l l} x = t \\ y = 3 + s - t & (s, t) \in \mathbf {R}^{2}. \\ z = s + t \end{array} \right.
$$

<!-- p. 18 -->
### Méthode 2

Posons $x = s$ et $y = t$, on obtient $z = 2s + t - 3$ puis la paramétrisation suivante :

$$
\left\{ \begin{array}{l l} x = s \\ y = t \\ z = 2 s + t - 3 \end{array} \right. (s, t) \in \mathbf {R}^{2}.
$$

√ Il arrive que cette méthode très rapide ne fonctionne pas si l'on pose une des coordonnées égale à un paramètre alors qu'elle est constante.

### Méthode 4 : Passage d'une RP à un SEC d'une droite

Soit D une droite dont on connaît une représentation paramétrique (RP) :

$$
\mathcal {D}: A + t \vec {u} \text { où } t \in \mathbf {R}.
$$

Pour obtenir un système d'équations cartésiennes (SEC) de la droite $\mathcal{D}$ :

1. choisir le point $A$ de la droite et son vecteur directeur $\vec{u}(x_u,y_u,z_u)$ ;

2. un SEC de $\mathcal{D}$ est donné par l'identité $\overrightarrow{AM} \wedge \overrightarrow{u} = \overrightarrow{0}$ où $M$ est un point de la droite $\mathcal{D}$ de coordonnées $(x, y, z)$.

### Remarque.

On peut aussi utiliser une méthode rapide qui consiste à éliminer le paramètre t entre les trois équations pour ne laisser que deux équations cartésiennes non proportionnelles.

### Exemple 16.4

Soit la droite $\mathcal{D}:\left\{ \begin{array}{ll}x = 1 + 2t\\ y = -1 - t & ,t\in \mathbf{R}. \end{array} \right.$ Déterminer à l'aide de deux méthodes $z = 2 + t$

différentes un système d'équations cartésiennes de D.

### Solution :

### Méthode 1

La droite $\mathcal{D}$ passe par $A(1,-1,2)$ et elle est dirigée par $\vec{u}(2,-1,1)$. On obtient ainsi, pour tout point $M(x,y,z)$ de $\mathcal{D}$ :

$$
\overrightarrow {A M} \wedge \overrightarrow {u} = \overrightarrow {0} \iff \left\{ \begin{array}{l l} y + z - 1 = 0 \\ x - 2 z + 3 = 0 \\ x + 2 y + 1 = 0 \end{array} \right. \iff \left\{ \begin{array}{l l} y + z - 1 = 0 \\ x - 2 z + 3 = 0 \end{array} \right.
$$

√ Il y a toujours une des trois équations qui est combinaison linéaire des deux autres. Il faut cependant veiller à garder deux équations indépendantes (c'est-à-dire non proportionnelles).

<!-- p. 19 -->
### Méthode 2

La troisième équation de la représentation paramétrique de la droite D nous donne t = z - 2. On remplace alors t dans les deux premières équations et on obtient :

$$
\left\{ \begin{array}{l} x = 1 + 2 (z - 2) \\ y = -1 - (z - 2) \end{array} \right. \iff \left\{ \begin{array}{l} x - 2 z + 3 = 0 \\ y + z - 1 = 0 \end{array} \right.
$$

### Méthode 5 : Passage d'un SEC à une RP d'une droite

Soit D une droite dont on connaît un système d'équations cartésiennes (SEC) :

$$
\left\{ \begin{array}{l} a x + b y + c z + d = 0 \\ a^{\prime} x + b^{\prime} y + c^{\prime} z + d^{\prime} = 0 \end{array} \right.
$$

Pour obtenir une représentation paramétrique (RP) de la droite $\mathcal{D}$ :

1. déterminer un vecteur directeur $\vec{u} = \vec{n}_1 \wedge \vec{n}_2$ de la droite $\mathcal{D}$ avec $\vec{n}_1$ et $\vec{n}_2$ des vecteurs normaux respectivement aux plans $\mathcal{P}_1: ax + by + cz + d = 0$ et $\mathcal{P}_2: a'x + b'y + c'z + d' = 0$ ;

2. choisir un point arbitraire $A(x_{A},y_{A},z_{A})$ de $\mathcal{D}$ c'est-à-dire dont les coordonnées vérifient le système;

3. enfin, former une RP de la droite $\mathcal{D}: A + t\vec{u}$ où $t \in \mathbf{R}$.

### Remarque.

On peut aussi résoudre le système linéaire à l'aide de la méthode du pivot de Gauss, puis on fixe l'inconnue secondaire comme étant égale au paramètre t.

Autrement, on pose l'une des trois variables égale à t et on exprime les deux autres variables en fonction de t si la droite n'est pas parallèle à l'un des plans coordonnées.

### Exemple 16.5

Déterminer une représentation paramétrique de la droite $\mathcal{D}:\left\{ \begin{array}{l}x + y + z = 1\\ x - y + 2z = 0 \end{array} \right.$

### Solution :

### Méthode 1

Vecteur directeur de $\mathcal{D}:\vec{n}_{1}(1,1,1)\wedge\vec{n}_{2}(1,-1,2)=\vec{u}(3,-1,-2)$.

Le point $A(2,0,-1)$ est clairement sur $\mathcal{D}$ qui admet donc pour représentation

paramétrique $\left\{ \begin{array}{ll}x = 2 + 3t\\ y = -t\\ z = -1 - 2t \end{array} \right., t\in \mathbf{R}.$

### Méthode 2

Posons $y = t$. On obtient alors :

$$
\left\{ \begin{array}{l} y = t \\ x + t + z = 1 \\ x - t + 2 z = 0 \end{array} \right. \quad \Longleftrightarrow \quad \left\{ \begin{array}{l} x = 2 - 3 t \\ y = t \\ z = -1 + 2 t \end{array} \right., t \in \mathbf {R}.
$$

<!-- p. 20 -->
√ Le choix de la coordonnée que l'on attribue au paramètre t peut ne pas donner de solution si cette coordonnée est constante. Il suffit alors d'en changer pour que cette méthode fonctionne.

### Méthode 6 : Déterminer les positions relatives de deux plans

Soient $\mathcal{P}$ le plan d'équation $ax + by + cz + d = 0$ avec $(a,b,c)\neq (0,0,0)$, et $\mathcal{P}'$ le plan d'équation $a'x + b'y + c'z + d' = 0$ avec $(a',b',c')\neq (0,0,0)$. Notons leurs vecteurs normaux respectifs $\vec{n}$ et $\vec{n}'$.

- $\mathcal{P} // \mathcal{P}' \iff \vec{n} \land \vec{n}' = \vec{0}$ (les vecteurs normaux sont colinéaires).

$$
\mathcal {P} \bot \mathcal {P}^{\prime} \iff \vec {n} \cdot \vec {n}^{\prime} = 0
$$

- $\mathcal{P}//\mathcal{P}' \iff \vec{n}\wedge\vec{n}'=\vec{0}$ (les vecteurs normaux sont colinéaires). - $\mathcal{P}\perp\mathcal{P}' \iff \vec{n}\cdot\vec{n}'=0$ (les vecteurs normaux sont orthogonaux).

### Remarque.

Deux plans $\mathcal{P}$ et $\mathcal{P}'$ sont sécants selon une droite si, et seulement si, $\vec{n} \wedge \vec{n}' \neq \vec{0}$. Dans ce cas, $\vec{n} \wedge \vec{n}'$ dirige cette droite et les coordonnées des points de la droite sont

solutions du système $\left\{\begin{aligned}ax+by+cz+d=0\\ a^{\prime}x+b^{\prime}y+c^{\prime}z+d^{\prime}=0\end{aligned}\right.$ qui est de rang 2.

### Exemple 16.6

Étudier les positions relatives des plans $\mathcal{P}: 2x + ay + z - 1 = 0$ et $\mathcal{P}': x + y + bz + c = 0$ en fonction du triplet de réels $(a, b, c)$.

### Solution :

Notons leurs vecteurs normaux respectifs $\vec{n}(2,a,1)$ et $\vec{n}'(1,1,b)$.

- On obtient $\vec{n} \wedge \vec{n}' = \vec{u}(ab - 1, 1 - 2b, 2 - a)$, ce qui implique que les plans $\mathcal{P}$ et $\mathcal{P}'$ sont parallèles si, et seulement si, $a = 2$ et $b = \frac{1}{2}$.

- Déterminons, pour $a = 2$ et $b = \frac{1}{2}$, si nos deux plans sont strictement parallèles ou confondus. Puisque on a $\mathcal{P}: 2x + 2y + z - 1 = 0$, alors le point $A(0,0,1)$ est clairement dans $\mathcal{P}$. Il faut que l'on ait $c = -\frac{1}{2}$ pour qu'il soit également dans $\mathcal{P}': x + y + \frac{z}{2} + c = 0$.

Conclusion, si $a = 2$, $b = \frac{1}{2}$ et $c = -\frac{1}{2}$, les plans $\mathcal{P}$ et $\mathcal{P}'$ sont confondus, et si $a = 2$, $b = \frac{1}{2}$ et $c \neq -\frac{1}{2}$, alors $\mathcal{P}$ et $\mathcal{P}'$ sont strictement parallèles.

- D'autre part, $\vec{n} \cdot \vec{n}' = 2 + a + b$, donc $\mathcal{P}$ et $\mathcal{P}'$ sont perpendiculaires si, et seulement si, $a + b = -2$. Ils se coupent alors selon une droite dirigée par le vecteur $\vec{u} = \vec{n} \wedge \vec{n}'(-(a + 1)^2, 2a + 5, 2 - a)$.

- Dans tous les autres cas, les plans $\mathcal{P}$ et $\mathcal{P}'$ sont sécants (non orthogonalement) selon une droite dirigée par le vecteur $\vec{u}(ab - 1, 1 - 2b, 2 - a)$.

<!-- p. 21 -->

Méthode 7 : Déterminer les positions relatives de deux droites

Soient $\mathcal{D}_1 = A + \mathrm{Vect}(\vec{u})$ et $\mathcal{D}_2 = B + \mathrm{Vect}(\vec{v})$ deux droites de l'espace.

$\begin{array}{l}\bullet \mathcal{D}//\mathcal{D}' \iff \vec{u} \wedge \vec{v} = \vec{0}\text{(les vecteurs directeurs sont colinéaires).}\\ \bullet \mathcal{D}\bot\mathcal{D}' \iff \vec{u} \cdot \vec{v} = 0.\text{(les vecteurs directeurs sont orthogonaux).}\\ \bullet \mathcal{D}\text{ et } \mathcal{D}'\text{ sont coplanaires } \iff \det(\overrightarrow{AB},\vec{u},\vec{v}) = 0. \end{array}$

Remarque. Deux droites peuvent être orthogonales sans être sécantes.

Exemple 16.7

Soient la droite $\mathcal{D}_1$ passant par $A(a,b,1)$ et $B(1,0,2)$, et la droite $\mathcal{D}_2: x = y = z$.

Étudier les positions relatives de ces deux droites en fonction des réels $a$ et $b$.

Solution :

On remarque tout d'abord que la droite $\mathcal{D}_2$ passe par l'origine et qu'elle est dirigée par $\vec{u}(1,1,1)$, alors que $\mathcal{D}_1$ est dirigée par $\overrightarrow{AB}(1 - a,-b,1)$. On obtient ainsi:

$\bullet$ 1$^{\text{er}}$ Cas :

$\mathcal{D}_1//\mathcal{D}_2 \iff \overrightarrow{AB} \wedge \vec{u} = \vec{0} \iff (-b-1,a,1-a+b) = (0,0,0)$ $\iff (a,b) = (0,-1)$.

$\bullet$ 2$^{\text{e}}$ Cas :

$\mathcal{D}_1\perp\mathcal{D}_2 \iff \overrightarrow{AB}\cdot\vec{u}=0 \iff a+b=2$.

$\bullet$ 3$^{\text{e}}$ Cas :

$\mathcal{D}_1$ et $\mathcal{D}_2$ coplanaires $\iff \det(\overrightarrow{OA},\overrightarrow{AB},\vec{u})=\left|\begin{array}{ccc}a & 1-a & 1\\ b & -b & 1\\ 1 & 1 & 1\end{array}\right|=0$ $\iff 2a-b=1$.

$\checkmark \mathcal{D}_1$ et $\mathcal{D}_2$ sont coplanaires et orthogonales (on dit qu'elles sont perpendiculari-

laires) si, et seulement si, $a+b=2$ et $2a-b=1$, ce qui équivaut à $a=b=1$.

Si $a+b=2$ et $a\neq b$, les droites sont orthogonales mais pas coplanaires.

Le cas où $\mathcal{D}_1$ et $\mathcal{D}_2$ sont parallèles et bien évidemment un cas particulier du cas $\mathcal{D}_1$ et $\mathcal{D}_2$ coplanaires et on vérifie que $(a,b)=(0,-1)$ est compatible avec $2a-b=1$.

Méthode 8 : Savoir déterminer le projeté orthogonal d'un point

Pour déterminer le projeté orthogonal d'un point $M_0$ sur un plan $\mathcal{P}$ de vecteur normal $\vec{n}$ (resp. une droite $\mathcal{D}$ dirigée par $\vec{u}$), on peut chercher un point $H$ qui vérifie les deux conditions suivantes :

$\hookrightarrow H\in\mathcal{P}$ (resp. $H\in\mathcal{D}$)

$\hookrightarrow \overline{M_0H}//\vec{n}$ (resp. $\overline{M_0H}\perp\vec{u}$). Autrement dit, $\overline{M_0H}\wedge\vec{n}=0$ (resp.

## L7 p. 7, lignes 274-298
- Déterminer une équation cartésienne d'une sphère dans l'espace connaissant son centre et son rayon aussi bien que son diamètre.

- Déterminer l'ensemble des points du plan d'équation cartésienne $x^2 + y^2 + ax + by + c = 0$.

- Déterminer l'ensemble des points de l'espace d'équation cartésienne $x^{2} + y^{2} + z^{2} + ax + by + cz + d = 0$.

- Déterminer une représentation paramétrique, aussi bien qu'une équation cartésienne de droite dans le plan, connaissant un point et un vecteur directeur, ou un point et un vecteur normal.

- Déterminer une représentation paramétrique de droite, aussi bien que deux équations cartésiennes de droite dans l'espace, connaissant un point et un vecteur directeur, ou un point et un vecteur normal.

- Déterminer un point, un vecteur directeur et un vecteur normal d'une droite connaissant une représentation paramétrique ou une équation cartésienne, dans le plan comme dans l'espace.

- Déterminer une représentation paramétrique aussi bien qu'une équation cartésienne de plan dans l'espace, connaissant un point et deux vecteurs directeurs, ou un point et un vecteur normal.

- Déterminer un point, un vecteur directeur et un vecteur normal d'un plan connaissant une représentation paramétrique ou une équation cartésienne, dans l'espace.

- Déterminer une équation cartésienne du plan médiateur d'un segment dans l'espace.

- Calculer la distance d'un point à une droite (dans le plan et l'espace), ou d'un point à un plan (dans l'espace).

- Calculer les coordonnées du projeté orthogonal d'un point sur une droite (dans le plan et l'espace), ou d'un point sur un plan (dans l'espace).

<!-- p. 8 -->
Soit $\vec{u}$ un vecteur. $\vec{u}^2 = ||\vec{u}||^2$ et $||\vec{u}|| = \sqrt{\vec{u}^2}$.

## L7 p. 13, lignes 723-740
- La direction de $\vec{u} \wedge \vec{v}$ est la direction orthogonale à $\vec{u}$ et $\vec{v}$.

C'est-à-dire perpendiculaire au plan dirigé par les vecteurs $\vec{u}$ et $\vec{v}$.

- Le sens est défini par la « règle du tire-bouchon » ou « règle des trois doigts ».

C'est-à-dire que la base ($\vec{u}$ ; $\vec{v}$ ; $\vec{u} \wedge \vec{v}$) est directe.

Remarque : Si $\vec{u}$ et $\vec{v}$ sont deux vecteurs non nuls et non colinéaires de l'espace, alors $\vec{u} \wedge \vec{v}$ est un vecteur normal à tout plan de vecteurs directeurs $\vec{u}$ et $\vec{v}$.
Ainsi, le produit vectoriel de deux vecteurs non nuls et non colinéaires est représenté de la façon suivante avec la « règle des trois doigts » :

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p13-4.jpg)

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p13-5.jpg)

<!-- p. 14 -->
Remarque : À partir de trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ non nuls, non colinéaires deux à deux, non coplanaires, on peut fabriquer $3!=6$ bases :

## L7 p. 22, lignes 1243-1426
Si les coordonnées de ce point $A$ vérifient l'inéquation, alors le demi-plan est celui de frontière $\mathfrak{D}$ contenant le point $A$.

Sinon, il s'agit du demi-plan de frontière $\mathfrak{D}$ ne contenant pas le point $A$.

### 3. Plan dans l'espace

3. 1. Définitions

Définition : Vecteur normal à un plan

Soit $\mathcal{P}$ un plan de l'espace. Le vecteur non nul $\vec{n}$ est un vecteur normal de $\mathcal{P}$ s'il est orthogonal à deux vecteurs non colinéaires de $\mathcal{P}$.

Conséquence

Soit $\mathcal{P}$ un plan de l'espace, $\vec{n} \neq \vec{0}$ un vecteur normal à $\mathcal{P}$ et $A$ un point de $\mathcal{P}$. $M \in \mathcal{P} \Leftrightarrow \overrightarrow{AM}. \vec{n} = 0$.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p22-1.jpg)

Définition : Plan vectoriel

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs non nuls, non coplanaires.

On appelle plan vectoriel engendrée par $\vec{u}$ et $\vec{v}$ et on note $\operatorname{Vect}(\vec{u};\vec{v})$ l'ensemble des vecteurs coplanaires avec $\vec{u}$ et $\vec{v}$. ie l'ensemble des combinaisons linéaires des vecteurs $\vec{u}$ et $\vec{v}$.

Autrement dit, $\operatorname{Vect}(\vec{u};\vec{v}) = \{\alpha \vec{u} +\beta \vec{v} /(\alpha ;\beta)\in \mathbb{R}^2\}$.

Définition : Plan affine

Un plan de l'espace peut être défini par :

- Un point $A$ et deux vecteurs directeurs $\vec{u}$ et $\vec{v}$ non nuls, non colinéaires. On le notera $A + \operatorname{Vect}(\vec{u};\vec{v})$.

- Trois points distincts et non alignés $A, B$ et $C$. On le notera $A + \operatorname{Vect}(\overrightarrow{AB}; \overrightarrow{AC})$.

- Un point $A$ et un vecteur normal $\vec{n}$.

Remarque : Quand on demande de « déterminer un plan de l'espace », on attend :

soit trois points distincts, soit un point et deux vecteurs directeurs non colinéaires, soit un point et un vecteur normal. On peut aussi attendre une équation cartésienne ou une représentation paramétrique.

Rappel : On se place dans l'espace. Soit un plan P de vecteurs directeurs $\vec{u}$ et $\vec{v}$, non nuls, non colinéaires.

Alors un vecteur normal du plan $\mathcal{P}$ est: $\vec{u} \wedge \vec{v}$.

### 3. 2. Équations paramétriques d'un plan

Soit un repère quelconque $(O; \vec{i}, \vec{j}, \vec{k})$ de l'espace E.

Soit $\mathcal{P}$ le plan passant par $A(x_A; y_A; z_A)$ et de vecteurs directeurs $\vec{u}\begin{pmatrix}\alpha \\ \beta \\ \gamma\end{pmatrix} \neq \vec{0}$ et $\vec{v}\begin{pmatrix}\alpha' \\ \beta' \\ \gamma'\end{pmatrix} \neq \vec{0}$ avec $\vec{u}$ et $\vec{v}$ non colinéaires.

On le note $\mathcal{P}=A+\operatorname{Vec}(\vec{u};\vec{v})$. Soit $M(x;y;z)\in E$.

Caractérisons les points du plan P.

$M \in \mathcal{P} \Leftrightarrow \overrightarrow{AM}, \vec{u}$ et $\vec{v}$ coplanaires $\Leftrightarrow \exists (k; k') \in \mathbb{R}^2$, $\overrightarrow{AM} = k.\vec{u} + k'.\vec{v} \Leftrightarrow \exists (k; k') \in \mathbb{R}^2$, $\begin{cases} x = x_A + k\alpha + k' \alpha' \\ y = y_A + k\beta + k' \beta'. \\ z = z_A + k\gamma + k' \gamma'\end{cases}$

Théorème : Équations paramétriques d'une droite

```latex
Dans un repère quelconque, tout plan admet un système d'équations paramétriques de la forme :
 [ \left\{\begin{aligned}x &= x_{A} + k\alpha + k^{\prime}\alpha^{\prime}\\ y &= y_{A} + k\beta + k^{\prime}\beta^{\prime}\\ z &= z_{A} + k\gamma + k^{\prime}\gamma^{\prime}\end{aligned}\right. \text{ avec } (k; k^{\prime}) \in \mathbb{R}^{2}. ]
```

Ce système s'appelle aussi représentation paramétrique du plan

<!-- p. 23 -->
Réciproque

Dans un repère quelconque, l'ensemble des points  $M(x; y; z)$  vérifiant :  $\left\{\begin{aligned}x &= x_{A} + k\alpha + k^{'}\alpha^{'}\\ y &= y_{A} + k\beta + k^{'}\beta^{'}\text{ avec }(k; k^{'}) \in \mathbb{R}^{2}\text{ est un plan.}\\ z &= z_{A} + k\gamma + k^{'}\gamma^{'}\end{aligned}\right.$

Il passe par  $A(x_{A}; y_{A}; z_{A})$  et a pour vecteurs directeurs  $\vec{u}\begin{pmatrix}\alpha\\ \beta \\ \gamma\end{pmatrix}$  et  $\vec{v}\begin{pmatrix}\alpha^{'}\\ \beta^{'}\\ \gamma^{'}\end{pmatrix}.$

### 3. 3. Équation cartésienne d'un plan

### 3. 3. 1. Dans un repère quelconque

Théorème : Équation cartésienne d'un plan

Dans un repère quelconque, tout plan de l'espace admet une équation cartésienne de la forme $ax + by + cz + d = 0$.

Remarque : Tout plan passant par l'origine a une équation cartésienne de la forme $ax + by + cz = 0$.

Réciproque

Dans un repère quelconque, l'ensemble des points $M(x; y; z)$ vérifiant : $ax + by + cz + d = 0$ avec $(a; b; c) \neq (0; 0; 0)$ est un plan.

Remarque : Toute équation de la forme $ax + by + cz = 0$ avec $(a; b; 0) \neq (0; 0; 0)$ est celle d'un plan passant par l'origine.

Exemples : Des équations de plans :

$x = 0$ : Plan passant par $O$ et de vecteurs directeurs $\vec{j}$ et $\vec{k}$.

On peut passer par sa représentation paramétrique $\begin{cases} x = 0 \\ y = k \\ z = k' \end{cases}$ ($k; k') \in \mathbb{R}^2$.

$y = 0$ : Plan passant par $O$ et de vecteurs directeurs $\vec{i}$ et $\vec{k}$.

$z = 0$ : Plan passant par $O$ et de vecteurs directeurs $\vec{i}$ et $\vec{j}$.

3. 3. 2. Dans un repère orthonormal

Soit $\mathcal{P}$ le plan passant par $A(x_A; y_A; z_A)$ et de vecteur normal $\vec{n}\begin{pmatrix} a \\ b \\ c \end{pmatrix} \neq \vec{0}$.

Caractérisons les points du plan $\mathcal{P}$.

$M(x; y; z) \in \mathcal{P} \Leftrightarrow \overrightarrow{AM} \perp \vec{n} \Leftrightarrow (x_A - x)a + (y_A - y)b + (z_A - z)c = 0 \Leftrightarrow ax + by + cz - ax_A - by_A - cz_A = 0$.

Théorème

Dans un repère orthonormal, tout plan de vecteur normal $\vec{n}\begin{pmatrix} a \\ b \\ c \end{pmatrix} \neq \vec{0}$ a une équation cartésienne de la forme $ax + by + cz + d = 0$.

Réciproque

Dans un repère orthonormal, l'ensemble des points $M(x; y; z)$ vérifiant : $ax + by + cz + d = 0$ avec $(a; b; c) \neq (0; 0; 0)$ est un plan dont un vecteur normal est $\vec{n}\begin{pmatrix} a \\ b \\ c \end{pmatrix}$.

Remarque : Pour déterminer les coordonnées d'un point d'un plan dont on connaît une équation cartésienne, on fixe deux composantes et on calcule la troisième.

L'idée est de trouver des coordonnées les plus simples possibles (des entiers relatifs !). On peut fixer deux coordonnées nulles. Mais si la $3^{\text{ème}}$ coordonnées $\notin \mathbb{Z}$, alors on change.

3. 3. 3. Dans un repère orthonormal direct

Méthode

Dans un repère orthonormal direct, pour déterminer une équation cartésienne d'un plan défini par un point $A$ et des vecteurs directeurs non colinéaires $\vec{n}$ et $\vec{n}'$ on écrit l'équation : $[\overrightarrow{AM}; \vec{n}'; \vec{n}] = 0$.

$$
[ \overrightarrow {A M}; \vec {u}; \vec {v} ] = 0.
$$

<!-- p. 24 -->
Définition : Le plan médiateur d'un segment $[AB]$ est l'ensemble des points équidistants de $A$ et de $B$.

Conséquence : $M$ appartient au plan médiateur d'un segment $[AB]$ ssi $MA=MB$.

Théorème : Caractérisation du plan médiateur d'un segment

M appartient au plan médiateur d'un segment [AB] ssi  $\overrightarrow{IM}.\overrightarrow{AB}=0$  avec I milieu de [AB].

Rappels

- Trois vecteurs non nuls $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont coplanaires $\underline{\mathbf{ssi}}$ [ $\vec{u}$ ; $\vec{v}$ ; $\vec{w}$ ] = 0.

- Dans un repère orthonormal direct, si $\vec{u}\begin{pmatrix} x \\ y \\ z \end{pmatrix}$, $\vec{v}\begin{pmatrix} x' \\ y' \\ z' \end{pmatrix}$ et $\vec{w}\begin{pmatrix} x'' \\ y'' \\ z'' \end{pmatrix}$, alors $[\vec{u};\vec{v};\vec{w}] = \begin{vmatrix} x & x' & x'' \\ y & y' & y'' \\ z & z' & z'' \end{vmatrix}$.

Théorème : Déterminant de trois vecteurs

Le déterminant des composantes des trois vecteurs de l'espace $\vec{u}\begin{pmatrix} x \\ y \\ z \end{pmatrix}$, $\vec{v}\begin{pmatrix} x' \\ y' \\ z' \end{pmatrix}$ et $\vec{w}\begin{pmatrix} x'' \\ y'' \\ z'' \end{pmatrix}$ dans une base orthonormale directe NE DÉPEND PAS DE LA base orthonormale directe choisie. On note: $\operatorname{Det}(\vec{u};\vec{v};\vec{w}) = \begin{vmatrix} x & x' & x'' \\ y & y' & y'' \\ z & z' & z'' \end{vmatrix}$.

### 3. 5. Plan médiateur d'un segment

Définition

Conséquence

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p24-3.jpg)

Théorème

Le plan médiateur du segment [AB] est le plan passant par le milieu de [AB] et perpendiculaire à (AB).

Conséquence immédiate

Le vecteur $\overrightarrow{AB}$ est un vecteur normal au plan médiateur du segment [AB].

### 3. 6. Régionnement de l'espace

Théorème et méthode

Soit quatre réels $a$, $b$, $c$ et $d$ tels que $(a; b; c) \neq (0; 0; 0)$.

Dans un repère quelconque, l'ensemble des points $M(x; y; z)$ qui vérifient $ax + by + cz + d \geq 0$ est un demi-espace de frontière le plan $\mathcal{P}$ d'équation $ax + by + cz + d = 0$.

Pour déterminer celui des deux demi-espaces qui convient, on choisit un point $A$ qui n'appartient pas à la frontière (si possible l'origine du repère), et on vérifie si ses coordonnées vérifient ou non l'inéquation.

Si les coordonnées de ce point $A$ vérifient l'inéquation, alors le demi-espace est celui de frontière $\mathcal{P}$ contenant le point $A$.

Sinon, il s'agit du demi-espace de frontière $\mathcal{P}$ ne contenant pas le point $A$.

### 3. 7. Plan tangent à une sphère

Définition

Soit S une sphère de centre Ω et A un point de S.

Le plan tangent en A à S est le plan passant par A et de vecteur normal  $\overrightarrow{A\Omega}$.

## L7 p. 24, lignes 1431-1526
Soit P le plan tangent à S en A.

$M \in P \Leftrightarrow \overrightarrow{AM}. \overrightarrow{A\Omega} = 0.$

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p24-4.jpg)

<!-- p. 25 -->
Remarque : Expliquons la non proportionnalité de  $(a ; b ; c)$  et  $(a^{\prime} ; b^{\prime} ; c^{\prime})$.

Une droite est définie par l'intersection de deux plans non parallèles.

Notons  $ax + by + cz + d = 0$  et  $a^{\prime}x + b^{\prime}y + c^{\prime}z + d^{\prime} = 0$  les deux équations de ces deux plans.

Avec bien sûr  $(a ; b ; c) \neq (0 ; 0 ; 0)$  et  $(a^{\prime} ; b^{\prime} ; c^{\prime}) \neq (0 ; 0 ; 0)$.

Or deux plans se coupent si et seulement s'ils sont non parallèles.

Or deux plans sont parallèles si et seulement s'ils ont des vecteurs normaux colinéaires.

Or un vecteur normal du premier plan est  $\vec{n}\begin{pmatrix} a \\ b \\ c \end{pmatrix}$  et du second plan est  $\vec{n}^{\prime}\begin{pmatrix} a^{\prime} \\ b^{\prime} \\ c^{\prime} \end{pmatrix}$.

Donc les deux plans se coupent si et seulement si les coordonnées de  $\vec{n}$  et  $\vec{n}^{\prime}$  ne sont pas proportionnelles.

### 4. Droites dans l'espace 4. 1. Définition

Définition : Droite affine

Definition : Droite affine

Une droite de l'espace peut être définie par :

- Un point A et un vecteur directeur  $\vec{u}$  non nul. On la notera  $A + \text{Vect}(\vec{u})$.

- Deux points distincts A et B. On la notera  $A + \text{Vect}(\overrightarrow{AB})$.

- L'intersection de deux plans non parallèles.

Remarque : Quand on demande de « déterminer une droite de l'espace », on attend : soit deux points distincts, soit un point et un vecteur directeur, soit deux plans non parallèles. On peut aussi attendre deux équations cartésiennes ou une représentation paramétrique.

Conséquence

Dans un repère quelconque de l'espace, toute droite est représentée par un système de deux équations de la forme : $\left\{\begin{array}{l}ax + by + cz + d = 0 \\ a'x + b'y + c'z + d' = 0\end{array}\right.$ avec $(a; b; c) \neq (0; 0; 0)$ et $(a'; b'; c') \neq (0; 0; 0)$ et les listes $(a; b; c)$ et $(a'; b'; c')$ ne sont pas proportionnelles.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p25-1.jpg)

Donc les deux plans se coupent si et seulement si les coordonnées de $\vec{n}$ et $\vec{n}'$ ne sont pas proportionnelles.

Propriété

Dans un repère orthonormal de l'espace.

Soit la droite D d'équations cartésiennes :

$\left\{\begin{aligned}ax+by+cz+d=0\\ a^{\prime}x+b^{\prime}y+c^{\prime}z+d^{\prime}=0\end{aligned}\right.$

avec  $(a;b;c)\neq(0;0;0)$  et  $(a^{\prime};b^{\prime};c^{\prime})\neq(0;0;0)$

et les listes  $(a;b;c)$  et  $(a^{\prime};b^{\prime};c^{\prime})$  ne sont pas proportionnelles.

Un vecteur directeur de D est  $\vec{u}=\vec{n}\wedge\vec{n}$  où  $\vec{n}\binom{a}{b}$  et  $\vec{n}^{\prime}\binom{a^{\prime}}{b^{\prime}}$.

$c^{\prime}$

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p25-2.jpg)

### 4. 2. Représentation paramétrique d'une droite dans l'espace

Soit un repère quelconque $(O; \vec{i}, \vec{j}, \vec{k})$ de l'espace E.

Soit $\mathfrak{D}$ la droite passant par $A(x_A; y_A; z_A)$ et de vecteur directeur $\vec{u}\begin{pmatrix} \alpha \\ \beta \\ \gamma \end{pmatrix} \neq \vec{0}$. On la note $\mathfrak{D} = A + \operatorname{Vec}(\vec{u})$. Soit $M(x; y; z) \in E$. Caractérisons les points de la droite $\mathfrak{D}$.

$M\in \mathfrak{D}\Leftrightarrow \overrightarrow{AM}$ et $\vec{u}$ colinéaires $\Leftrightarrow \exists k\in \mathbb{R},\overrightarrow{AM} = k.\vec{u}\Leftrightarrow \exists k\in \mathbb{R},\left\{ \begin{array}{l}x = x_{A} + k\alpha \\ y = y_{A} + k\beta .\\ z = z_{A} + k\gamma \end{array} \right.$

Théorème : Équations paramétriques d'une droite

Dans un repère quelconque, toute droite admet un système d'équations paramétriques de la forme  $\left\{\begin{aligned}x &= x_{A} + k\alpha \\ y &= y_{A} + k\beta \\ z &= z_{A} + k\gamma\end{aligned}\right.$  avec  $k \in R$.

Ce système s'appelle aussi représentation paramétrique de la droite.

<!-- p. 26 -->
Réciproque

Soit $(\alpha; \beta; \gamma) \neq (0; 0; 0)$.

Dans un repère quelconque, l'ensemble des points $M(x; y; z)$ vérifiant: $\begin{cases} x = x_A + k\alpha \\ y = y_A + k\beta \text{ avec } k \in \mathbb{R} \text{ est une droite.} \\ z = z_A + k\gamma \end{cases}$

Elle passe par $A(x_A; y_A; z_A)$ et a pour vecteur directeur $\vec{u}\begin{pmatrix} \alpha \\ \beta \\ \gamma \end{pmatrix}$.

### 5. Projection d'un point

5. 1. Dans le plan sur une droite

Définition : Distance d'un point à une droite

La distance d'un point M à une droite D est la plus petite longueur entre M et tout point de D.
