# Dossier de la partie V

## Plan

I. Vecteurs et repérage dans le plan
II. Produit scalaire et produit mixte dans le plan
III. Droites du plan
IV. Cercles et transformations vectorielles du plan
V. Vecteurs, repérage et produit scalaire dans l'espace
  A. Vecteurs et modes de repérage
    1. Colinéarité, coplanarité et angles
    2. Bases, repères et orientation
    3. Coordonnées cartésiennes
    4. Coordonnées cylindriques
  B. Produit scalaire dans l'espace
    1. Définition et propriétés
    2. Expression en coordonnées
    3. Projection orthogonale d'un vecteur
VI. Produit vectoriel et produit mixte dans l'espace orienté
VII. Plans et droites de l'espace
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
| V | rayon cylindrique | $r$ | $\rho$ (L2) |
| V | angle cylindrique | $\theta$ | $\varphi$ (L2) |
| V | vecteur unitaire d'angle cylindrique | $\vec{u}_\theta$ | $\vec{u}_\varphi$ (L2) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | | Écrire « orthonormé » (et non « orthonormal »), virgules et non points-virgules dans les couples, bases et produits mixtes. |
| D2 | toutes | | Une équation cartésienne s'écrit toujours avec second membre nul : ax + by + c = 0. Les exemples de L5 (ax + by = c) gardent leurs résultats, réécrits sous cette forme si l'énoncé général est utilisé ; dans les formules de L5, remplacer c par -c. |
| D5 | V | R197,R200 | Coordonnées cylindriques avec r positif ou nul (L1, L2). Signaler que certaines définitions acceptent r réel (L3). Hors de l'axe (Oz), r est unique et θ unique modulo 2π, donc unique dans [0, 2π[. |
| D6 | toutes | | Dans le plan les angles sont orientés, modulo 2π. Dans l'espace ils ne le sont pas et sont pris dans [0, π], donc leur sinus est positif ou nul. |
| D7 | I, II, V | R5,R53,R211 | Le vecteur nul est colinéaire, et orthogonal, à tout vecteur. Les énoncés de colinéarité et d'orthogonalité valent pour des vecteurs quelconques, même si L6 et L7 les supposent non nuls. |
| D27 | V | R187,R183 | L3 l28 : lire « repère cartésien de l'espace ». |
| D28 | V, VI | R212,R214,R218,R240,R243,R247,R263,R264,R267 | Énoncés au programme ; seules les démonstrations sont hors programme. Elles sont données en entier. |
| D39 | V, VII | R175,R277 | L7 l1263 : lire « non colinéaires » ; L7 l1281 : trois points non alignés. |
| D49 | V | R217 | Écrire : u et v sont orthogonaux si et seulement si la norme de u + v au carré est la somme des carrés des normes. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| geometrie-de-l-espace-1-p3-1.jpg | main droite et repère orthonormé direct (O, i, j, k) | R185 |
| geometrie-de-l-espace-1-p4-2.jpg | coordonnées cylindriques (r, θ, z) de M et projeté H sur (Oxy) | R197 |
| geometrie-de-l-espace-1-p6-5.jpg | plan Vect(u,v) et droite Vect(n) orthogonale | R181, R182 |
| geometrie-de-l-espace-1-p20-2.jpg | décomposition de v selon k et w, z = norme de v fois cos θ | R213 |
| geometrie-de-l-espace-2-p1-1.jpg | coordonnées (x1, x2, x3) d'un point M dans un repère | R190 |
| geometrie-de-l-espace-2-p5-1.jpg | plan P orienté par le vecteur normal n | R189 |
| geometrie-de-l-espace-2-p5-2.jpg | cylindre et coordonnées cylindriques (rayon, angle, z) de M | R197 |
| geometrie-de-l-espace-2-p5-3.jpg | plan (O, k, OM), rayon OH et cote z | R202 |
| geometrie-de-l-espace-2-p5-4.jpg | plan (O, i, j), rayon et angle polaires de H | R202 |
| geometrie-de-l-espace-4-p2-1.jpg | coordonnées x, y, z de M et projeté P sur le plan (Oxy) | R190 |
| geometrie-de-l-espace-4-p3-1.jpg | base orthonormée directe et sens positif | R185 |
| geometrie-de-l-espace-4-p3-2.jpg | repère cylindrique et coordonnées (r, θ, z) | R196, R197 |
| geometrie-du-plan-et-de-l-espace-3-p9-5.jpg | parallélépipède et diagonale u sur la base (i, j, k) | R183 |
| geometrie-du-plan-et-de-l-espace-3-p10-1.jpg | décomposition u = v + w sur un plan P et une droite D | R221 |
| geometrie-du-plan-et-de-l-espace-3-p11-1.jpg | projeté de u sur l'axe D dirigé par i | R223 |
| geometrie-du-plan-et-de-l-espace-3-p13-2.jpg | main droite, pouce u, index v, majeur w | R185 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l28-50 | rappels de lycée ; dans l'espace, les angles ne sont pas orientés |
| L1:l81-140 | l'espace est muni d'un repère orthonormé direct (O, i, j, k) |
| L1:l264-534 | vecteurs de l'espace orienté ; angles non orientés, dans [0, π] |
| L2:l1-224 | résumé de cours dans l'espace ; bases et repères orthonormés, directs pour les produits vectoriel et mixte |
| L2:l226-494 | l'espace est rapporté à un repère orthonormé direct (O, i, j, k) |
| L3:l1-74 | espace euclidien ; repères cartésiens quelconques |
| L3:l76-1188 | l'espace est muni d'un repère orthonormé direct (O, i, j, k) |
| L7:l297-396 | vecteurs du plan ou de l'espace |
| L7:l650-967 | vecteurs de l'espace orienté |
| L7:l1249-1339 | géométrie de l'espace, repère quelconque |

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
| R173 | vecteurs colinéaires et droite Vect u, espace | définition | L1:l32-38 | V.A.1 | garder L1 |
| R174 | combinaison linéaire de deux vecteurs | définition | L1:l266 | V.A.1 | garder L1 |
| R175 | plan vectoriel Vect(u,v) | définition | L1:l264,L7:l1261-1267 | V.A.1 | mixte |
| R176 | trois vecteurs coplanaires | définition | L1:l54-58,L3:l12-22 | V.A.1 | mixte |
| R177 | vecteur nul coplanaire à tout couple de vecteurs | remarque | L3:l24 | V.A.1 | garder L3 |
| R178 | angle non orienté de deux vecteurs de l'espace | définition | L1:l40 | V.A.1 | garder L1 |
| R179 | orthogonalité et colinéarité par l'angle | propriété | L1:l42-46 | V.A.1 | garder L1 |
| R180 | angle orienté d'un plan et angle dans l'espace | remarque | L1:l48 | V.A.1 | garder L1 |
| R181 | vecteurs orthogonaux à deux vecteurs non colinéaires | théorème | L1:l268-270,L1:l272 | V.A.1 | garder L1 |
| R182 | vecteurs orthogonaux au vecteur normal | théorème | L1:l272,L1:l274 | V.A.1 | garder L1 |
| R183 | base de l'espace, coordonnées d'un vecteur | théorème | L1:l63,L3:l26-28,L7:l428-430,l435-445,L7:l432 | V.A.2 | mixte |
| R184 | base orthogonale, base orthonormée de l'espace | définition | L1:l63,L3:l61-65,L7:l447 | V.A.2 | mixte |
| R185 | base orthonormée directe, règle des trois doigts | définition | L1:l81,L1:l95,L3:l67,L3:l70,L7:l695-709,L7:l711 | V.A.2 | mixte |
| R186 | six bases ordonnées, permutation circulaire et échange | propriété | L7:l739,l773-783 | V.A.2 | garder L7 |
| R187 | repère, repère orthonormé direct de l'espace | définition | L1:l65,L1:l81,L3:l26-28,L3:l72-74 | V.A.2 | mixte |
| R188 | base pour les vecteurs, repère pour les points, espace | remarque | L3:l49 | V.A.2 | garder L3 |
| R189 | orientation d'un plan de l'espace par un vecteur normal | définition | L2:l233-235,L2:l237 | V.A.2 | garder L2 |
| R190 | coordonnées cartésiennes d'un point de l'espace | théorème | L1:l67-71,L2:l6-10,l14-18,L2:l12,L3:l31-41,L3:l43,L3:l45-47 | V.A.3 | mixte |
| R191 | abscisse, ordonnée et cote | définition | L3:l51-59 | V.A.3 | garder L3 |
| R192 | coordonnées du vecteur AB dans l'espace | propriété | L1:l73-75 | V.A.3 | garder L1 |
| R193 | changement d'origine d'un repère de l'espace | propriété | L1:l77 | V.A.3 | garder L1 |
| R194 | norme et distance en base orthonormée de l'espace | propriété | L1:l83-93,L3:l131-137,L7:l457-459 | V.A.3 | mixte |
| R195 | norme euclidienne dans R3 | définition | L1:l100-106,L2:l24-26 | V.A.3 | mixte |
| R196 | repère cylindrique | définition | L3:l78-86,L3:l94 | V.A.4 | garder L3 |
| R197 | coordonnées cylindriques d'un point | définition | L1:l108-114,L1:l124,L2:l241-251,l255,L2:l253,L3:l88-92,L3:l94 | V.A.4 | mixte |
| R198 | distance à l'axe, longitude et cote | définition | L2:l257 | V.A.4 | garder L2 |
| R199 | cylindriques de M et polaires de son projeté | propriété | L1:l130 | V.A.4 | garder L1 |
| R200 | point hors de l'axe Oz, formules et unicité | propriété | L1:l116-122,l126-128,L3:l96 | V.A.4 | mixte |
| R201 | coordonnées cylindriques d'un point de l'axe Oz | remarque | L1:l132 | V.A.4 | garder L1 |
| R202 | lecture des coordonnées cylindriques dans deux plans | remarque | L2:l259,L2:l261,L2:l263 | V.A.4 | garder L2 |
| R203 | des coordonnées cylindriques aux cartésiennes | méthode | L2:l265-274,L3:l98-104 | V.A.4 | mixte |
| R204 | coordonnées cylindriques de A(1,1,2) | exemple | L1:l134-140 | V.A.4 | garder L1 |
| R205 | autres systèmes de coordonnées de l'espace | remarque | L2:l20 | V.A.4 | garder L2 |
| R206 | produit scalaire de deux vecteurs de l'espace | définition | L1:l146-156,L2:l28,L3:l109-115,L7:l301-309 | V.B.1 | mixte |
| R207 | produit scalaire de l'espace et produit scalaire du plan | remarque | L3:l117-119 | V.B.1 | garder L3 |
| R208 | carré scalaire dans l'espace | remarque | L1:l171 | V.B.1 | garder L1 |
| R209 | orthogonalité et produit scalaire nul, espace | théorème | L1:l187-189,L2:l34,L7:l323-327 | V.B.1 | mixte |
| R210 | inégalité de Cauchy-Schwarz et cas d'égalité, espace | propriété + preuve | L1:l173-179 | V.B.1 | garder L1 |
| R211 | vecteurs positivement colinéaires de l'espace | propriété | L1:l181-185 | V.B.1 | garder L1 |
| R212 | symétrie du produit scalaire dans l'espace | proposition + preuve | L1:l193-195,L2:l30-32 | V.B.1 | mixte, démonstration HP PT/PTSI |
| R213 | produit scalaire avec un vecteur porté par k | lemme + preuve | L1:l1016-1036,L1:l1038 | V.B.1 | garder L1, démonstration HP PT/PTSI |
| R214 | bilinéarité du produit scalaire dans l'espace | proposition + preuve | L1:l159-165,l197,L1:l1014,l1040-1046,L2:l30-32 | V.B.1 | mixte, démonstration HP PT/PTSI |
| R215 | norme d'une somme et polarisation, espace | proposition + preuve | L1:l222-230,L1:l232-242 | V.B.1 | garder L1 |
| R216 | autres identités sur les normes, espace | exemple | L1:l246-260 | V.B.1 | garder L1 |
| R217 | relation de Pythagore dans l'espace | propriété | L3:l121 | V.B.1 | à compléter : le membre de gauche est la norme de u + v au carré |
| R218 | produit scalaire en base orthonormée de l'espace | théorème + preuve | L1:l199-205,L1:l207-217,L2:l36-40,L3:l123-129,L7:l457-459 | V.B.2 | mixte, démonstration HP PT/PTSI |
| R219 | cosinus de l'angle par les coordonnées | corollaire | L7:l177-179,l185,L7:l461-465 | V.B.2 | garder L7 |
| R220 | coordonnées dans une base orthonormée par produits scalaires, espace | théorème | L7:l516-522 | V.B.2 | garder L7 |
| R221 | projetés orthogonaux d'un vecteur sur un plan et une droite | définition | L7:l471-489,L7:l477 | V.B.3 | garder L7 |
| R222 | linéarité de la projection orthogonale | théorème | L7:l491-499 | V.B.3 | garder L7 |
| R223 | projeté orthogonal d'un vecteur sur un axe | théorème | L7:l502-514,L7:l524 | V.B.3 | garder L7 |

# Extraits des sources

## L1 p. 1, lignes 24-282
<!-- p. 2 -->
## Géométrie élémentaire de l'espace

Ce chapitre a pour but de présenter de façon élémentaire la géométrie de l'espace en partant des notions vues dans le secondaire $^{1}$.

Nous supposons donc acquises les notions de points, de vecteurs, de norme et donc de distance, comme cela a été le cas dans le chapitre précédent de géométrie plane. Comme dans le plan, deux vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires si, et seulement s'il existe $\lambda \in \mathbb{R}$ tel que :

$$
\vec {u} = \lambda \vec {v} \quad \mathrm{ou} \quad \vec {v} = \lambda \vec {u}.
$$

Si $\vec{u}$ est non nul, on note Vect $\vec{u}$ la droite constituée de l'ensemble des vecteurs colinéaires à $\vec{u}$.

La différence essentielle avec ce qui se passe dans le plan concerne la notion d'angle : ici, les angles ne sont pas orientés et donc, si $\vec{u}$ et $\vec{v}$ sont deux vecteurs non nuls, on a $(\vec{u},\vec{v}) = (\vec{v},\vec{u})$. Un tel angle peut être représenté par un élément de $[0,\pi]$. On ne peut pas ajouter les angles et il n'y a donc pas de relation de Chasles.

Deux vecteurs non nuls $\vec{u}$ et $\vec{v}$ sont

- orthogonaux si, et seulement si, $(\vec{u},\vec{v}) = \pi /2$

- colinéaires si, et seulement si, $(\vec{u}, \vec{v}) = 0$ ou $(\vec{u}, \vec{v}) = \pi$.

Si l'on considère le plan usuel comme une partie de l'espace, deux vecteurs non nuls $\vec{u}$ et $\vec{v}$ de ce plan faisant un angle $\theta \in [-\pi, \pi]$ dans ce plan vérifient alors la relation $(\vec{u}, \vec{v}) = |\theta|$ dans l'espace.

### I Modes de repérage

### 1 Coordonnées cartésiennes

On rappelle que trois vecteurs $(\vec{i},\vec{j},\vec{k})$ sont coplanaires si l'on peut exprimer l'un des trois comme combinaison linéaire des deux autres, c'est-à-dire lorsque :

$$
\exists (\lambda , \mu) \in \mathbb {R}^{2} \quad \vec {\imath} = \lambda \vec {\jmath} + \mu \vec {k} \quad \mathrm{ou} \quad \vec {\jmath} = \lambda \vec {\imath} + \mu \vec {k} \quad \mathrm{ou} \quad \vec {k} = \lambda \vec {\imath} + \mu \vec {\jmath}.
$$

1. En utilisant les propriétés des espaces vectoriels vues plus loin dans ce livre et les notions d'espace vectoriel euclidien qui seront abordées en deuxième année, tout cela pourrait être rigoureusement établi et démontré.

<!-- p. 3 -->
Nous admettons que lorsque trois vecteurs de l'espace $\vec{i},\vec{j}$ et $\vec{k}$ ne sont pas coplanaires, alors ils forment une base de l'espace, c'est-à-dire que tout vecteur $\vec{u}$ s'écrit de manière unique sous la forme $\vec{u}=x\vec{i}+y\vec{j}+z\vec{k}$, où $x,y$ et $z$ sont des réels. On dit que $(x,y,z)\in\mathbb{R}^{3}$ est le triplet de coordonnées de $\vec{u}$ dans la base $(\vec{i},\vec{j},\vec{k})$. On dit aussi que $x,y$ et $z$ sont les coordonnées du vecteur $\vec{u}$ dans la base $(\vec{i},\vec{j},\vec{k})$. On dit que la base $(\vec{i},\vec{j},\vec{k})$ est orthonormée si ses vecteurs sont orthogonaux et de norme 1.

Un repère de l'espace est un quadruplet $(O,\vec{i},\vec{j},\vec{k})$ où O est un point de l'espace appelé origine et $(\vec{i},\vec{j},\vec{k})$ une base de l'espace. Le repère est orthonormé si $(\vec{i},\vec{j},\vec{k})$ est une base orthonormée.

### Définition 1

On appelle coordonnées cartésiennes d'un point M de l'espace dans le repère  $\mathcal{R} = (O, \vec{i}, \vec{j}, \vec{k})$  le triplet de réels  $(x, y, z)$  tel que  $\overrightarrow{OM} = x\vec{i} + y\vec{j} + z\vec{k}$.

On note alors  $M \left| \begin{array}{c} x \\ y \\ z \end{array} \right.$  ou  $M(x, y, z)$.

### Remarques

- Si les points $A$ et $B$ ont pour coordonnées respectives $(x_A, y_A, z_A)$ et $(x_B, y_B, z_B)$ dans le repère $\mathcal{R} = (O, \vec{i}, \vec{j}, \vec{k})$, alors les coordonnées du vecteur $\overrightarrow{AB}$ dans la base $(\vec{i}, \vec{j}, \vec{k})$ sont $(x_B - x_A, y_B - y_A, z_B - z_A)$.

- Contrairement aux coordonnées d'un vecteur, les coordonnées d'un point dans un repère dépendent de son origine. Plus précisément, si le point $O'$ a pour coordonnées $(x_{O'}, y_{O'}, z_{O'})$ dans le repère $\mathcal{R}$, alors un point $M$ de coordonnées $(x, y, z)$ dans le repère $\mathcal{R}$ a pour coordonnées $(x - x_{O'}, y - y_{O'}, z - z_{O'})$ dans le repère $\mathcal{R}' = (O', \vec{i}, \vec{j}, \vec{k})$.

### 2 Coordonnées cylindriques

Dans cette partie, on munit l'espace d'un repère orthonormé direct $\mathcal{R} = (O, \vec{i}, \vec{j}, \vec{k})$. Le caractère direct signifie que l'on obtient le vecteur $\vec{k}$ à partir des vecteurs $\vec{i}$ et $\vec{j}$ en utilisant la « règle des trois doigts de la main droite ».

Lorsqu'un vecteur $\vec{u}$ a pour coordonnées $(x,y,z)$ dans la base $(\vec{\imath},\vec{j},\vec{k})$, la longueur $\|\vec{u}\|$ vérifie :

$$
\| \vec {u} \| = \sqrt {x^{2} + y^{2} + z^{2}}.
$$

La distance entre deux points A et B de coordonnées respectives $(x_{A}, y_{A}, z_{A})$ et $(x_{B}, y_{B}, z_{B})$ dans le repère R vérifie :

$$
A B = \| \overrightarrow {A B} \| = \sqrt {(x_{B} - x_{A})^{2} + (y_{B} - y_{A})^{2} + (z_{B} - z_{A})^{2}}.
$$

![Figure](figures/geometrie-de-l-espace-1-p3-1.jpg)

<!-- p. 4 -->
### Chapitre 17. Géométrie élémentaire de l'espace

Définition 2

La norme euclidienne de $(x,y,z)\in\mathbb{R}^{3}$ est définie par :

$$
\left\| (x, y, z) \right\| = \sqrt {x^{2} + y^{2} + z^{2}}.
$$

Définition 3

On appelle coordonnées cylindriques d'un point M dans le repère orthonormé direct R tout triplet de réels $(r, \theta, z)$ tel que :

$$
r \geqslant 0 \quad \mathrm{et} \quad \overrightarrow {O M} = r (\cos \theta \vec {\imath} + \sin \theta \vec {\jmath}) + z \vec {k}.
$$

Remarques Soit $M$ un point de coordonnées cartésiennes $(x,y,z)$.

- Si $M$ n'appartient pas à l'axe $(Oz)$, alors l'angle $\theta$ est unique modulo $2\pi : c'$ est l'angle orienté $(\vec{i}, \overrightarrow{OH})$ dans le plan $(Oxy)$ muni du repère orthonormé direct $(O, \vec{i}, \vec{j})$, où $H$ désigne le projeté orthogonal de $M$ sur ce plan. Dans ce cas, le point $M$ a pour coordonnées cylindriques $(r, \theta, z)$, où :

$$
r = \sqrt {x^{2} + y^{2}}
$$

![Figure](figures/geometrie-de-l-espace-1-p4-2.jpg)

$$
\cos \theta = \frac {x}{\sqrt {x^{2} + y^{2}}} \quad \text { et } \quad \sin \theta = \frac {y}{\sqrt {x^{2} + y^{2}}}.
$$

Remarquons alors que M a pour coordonnées cylindriques $(r, \theta, z)$ si, et seulement si, H a pour coordonnées polaires $(r, \theta)$ dans le plan $(Oxy)$ muni du repère orthonormé direct $(O, \vec{i}, \vec{j})$.

- Si $M$ appartient à l'axe $(Oz)$, alors $M$ admet pour coordonnées cylindriques tout triplet de la forme $(0, \theta, z)$ avec $\theta \in \mathbb{R}$.

Ex. 1. Déterminons un triplet $(r, \theta, z)$ de coordonnées cylindriques du point $A(1, 1, 2)$. Tout d'abord, $z = 2$. Ensuite, $r = \sqrt{1^2 + 1^2} = \sqrt{2}$. Enfin, on a :

$$
\cos \theta = \frac {1}{\sqrt {2}} \quad \mathrm{et} \quad \sin \theta = \frac {1}{\sqrt {2}} \qquad \mathrm{donc} \qquad \theta \equiv \frac {\pi}{4} [ 2 \pi ].
$$

### II Produit scalaire

### 1 Définition

Définition 4

Si $\vec{u}$ et $\vec{v}$ sont deux vecteurs non nuls, on appelle produit scalaire entre $\vec{u}$ et $\vec{v}$ le réel :

$$
\vec {u} \cdot \vec {v} = \| \vec {u} \| \| \vec {v} \| \cos (\vec {u}, \vec {v}).
$$

Si l'un des deux vecteurs est nul, alors on pose $\vec{u} \cdot \vec{v} = 0$.

<!-- p. 5 -->
Proposition 2 (Bilinearite)

Soit $\vec{u}$, $\vec{v}$, $\vec{w}$ trois vecteurs et $(\lambda, \mu) \in \mathbb{R}^2$. Alors on a:

$\vec{u} \cdot (\lambda \vec{v} + \mu \vec{w}) = \lambda (\vec{u} \cdot \vec{v}) + \mu (\vec{u} \cdot \vec{w})$;

$\left(\lambda \vec{u} + \mu \vec{v}\right) \cdot \vec{w} = \lambda (\vec{u} \cdot \vec{w}) + \mu (\vec{v} \cdot \vec{w})$.

Démonstration (non exigible) page 636

### Remarques

- On a $\vec{u} \cdot \vec{u} = ||\vec{u}||^2$.

- On a directement l’inégalité suivante, dite inégalité de Cauchy-Schwarz :

$$
| \vec {u} \cdot \vec {v} | \leqslant \| \vec {u} \| \| \vec {v} \|.
$$

\* Étant donné que $|\cos \theta| = 1$ si, et seulement si, $\theta \equiv 0$ [π], on a égalité dans l'inégalité précédente si, et seulement si, les vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires.

\* Étant donné que $\cos\theta=1$ si, et seulement si, $\theta\equiv0[2\pi]$, on a $\vec{u}\cdot\vec{v}=\|\vec{u}\|\|\vec{v}\|$ si, et seulement si, les vecteurs $\vec{u}$ et $\vec{v}$ sont positivement colinéaires, c'est-à-dire si, et seulement si:

$$
\exists \lambda \in \mathbb {R}_{+} \quad \vec {u} = \lambda \vec {v} \quad \text { ou } \quad \vec {v} = \lambda \vec {u}.
$$

### Point méthode

Deux vecteurs sont orthogonaux si, et seulement si, leur produit scalaire est nul.

### 2 Propriétés

Proposition 1 (Symétrie) Soit $\vec{u}$ et $\vec{v}$ deux vecteurs. Alors on a : $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$.

Démonstration. Conséquence immédiate de l'égalité d'angles $(\vec{u}, \vec{v}) = (\vec{v}, \vec{u})$. □

Proposition 2 (Bilinéarité)

### Proposition 3

Soit $(\vec{\imath},\vec{j},\vec{k})$ une base orthonormée de l'espace. Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de coordonnées respectives $(x,y,z)$ et $(x',y',z')$ dans la base $(\vec{\imath},\vec{j},\vec{k})$. On a alors :

$$
\vec {u} \cdot \vec {v} = x x^{\prime} + y y^{\prime} + z z^{\prime}.
$$

Démonstration. La base $(\vec{i},\vec{j},\vec{k})$ est une base orthonormée de l'espace donc :

$$
\| \vec {\imath} \|^{2} = \| \vec {\jmath} \|^{2} = \| \vec {k} \|^{2} = 1 \qquad \mathrm{et} \qquad \vec {\imath} \cdot \vec {\jmath} = \vec {\imath} \cdot \vec {k} = \vec {\jmath} \cdot \vec {k} = 0.
$$

Par bilinéarité puis symétrie, on a alors :

$$
\begin{array}{r l} & {\vec {u} \cdot \vec {v} = (x \vec {\imath} + y \vec {\jmath} + z \vec {k}) \cdot (x^{\prime} \vec {\imath} + y^{\prime} \vec {\jmath} + z^{\prime} \vec {k})} \\ & {\qquad = x x^{\prime} + y y^{\prime} + z z^{\prime}.} \end{array}
$$

<!-- p. 6 -->
### Chapitre 17. Géométrie élémentaire de l'espace

Proposition 4

Pour tous vecteurs $\vec{u}$ et $\vec{v}$, on a :

- $\|\vec{u}+\vec{v}\|^{2}=\|\vec{u}\|^{2}+\|\vec{v}\|^{2}+2\vec{u}\cdot\vec{v};$

$\bullet \vec{u}\cdot \vec{v} = \frac{1}{2}\left(\| \vec{u} +\vec{v}\|^{2} - \| \vec{u}\|^{2} - \| \vec{v}\|^{2}\right)$

(formule de polarisation).

Démonstration. Par bilinéarité puis symétrie du produit scalaire, on a :

$$
\begin{array}{r l} & {\| \vec {u} + \vec {v} \|^{2} = (\vec {u} + \vec {v}) \cdot (\vec {u} + \vec {v})} \\ & {\qquad = \vec {u} \cdot \vec {u} + \vec {u} \cdot \vec {v} + \vec {v} \cdot \vec {u} + \vec {v} \cdot \vec {v}} \\ & {\qquad = \| \vec {u} \|^{2} + \| \vec {v} \|^{2} + 2 \vec {u} \cdot \vec {v}} \end{array}
$$

(bilinéarité)

(symétrie).

La formule de polarisation s'en déduit immédiatement.

Ex. 2. On a également les relations suivantes :

- $\|\vec{u}-\vec{v}\|^{2}=\|\vec{u}\|^{2}+\|\vec{v}\|^{2}-2\vec{u}\cdot\vec{v};$

Exo 17.1

- $\|\vec{u}+\vec{v}\|^{2}-\|\vec{u}-\vec{v}\|^{2}=4\vec{u}\cdot\vec{v};$

$$
\| \vec {u} + \vec {v} \|^{2} + \| \vec {u} - \vec {v} \|^{2} = 2 \| \vec {u} \|^{2} + 2 \| \vec {v} \|^{2}.
$$

- $\|\vec{u}+\vec{v}\|^{2}+\|\vec{u}-\vec{v}\|^{2}=2\|\vec{u}\|^{2}+2\|\vec{v}\|^{2}$.

### III Produit vectoriel dans l'espace orienté

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace. On note $\operatorname{Vect}(\vec{u},\vec{v})$ l'ensemble des vecteurs de la forme $\lambda\vec{u}+\mu\vec{v}$ où $\lambda$ et $\mu$ sont deux réels. Lorsque les vecteurs $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires, $\operatorname{Vect}(\vec{u},\vec{v})$ est appelé plan vectoriel.

Terminologie Un vecteur de la forme $\lambda\vec{u}+\mu\vec{v}$ est appelé une combinaison linéaire de $\vec{u}$ et $\vec{v}$.

### Résultats admis

- Si $\vec{u}$ et $\vec{v}$ sont deux vecteurs non colinéaires, il existe un vecteur $\vec{n}$ non nul tel que l'ensemble des vecteurs orthogonaux à $\vec{u}$ et $\vec{v}$ soit la droite $\operatorname{Vect}(\vec{n})$.

![Figure](figures/geometrie-de-l-espace-1-p6-5.jpg)

- Avec les mêmes notations, l'ensemble des vecteurs orthogonaux à $\vec{n}$ est alors le plan $\operatorname{Vect}(\vec{u},\vec{v})$.

### 1 Définition

Définition 5

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace.

- Si $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires, on définit le produit vectoriel de $\vec{u}$ et $\vec{v}$, noté $\vec{u} \wedge \vec{v}$, comme l'unique vecteur $\vec{n}$ orthogonal au plan vectoriel $\operatorname{Vect}(\vec{u}, \vec{v})$, de norme $\| \vec{u} \| \| \vec{v} \| |\sin (\vec{u}, \vec{v})|$, et tel que $(\vec{u}, \vec{v}, \vec{n})$ soit une base directe.

## L1 p. 19, lignes 1006-1054
\left\{ \begin{array}{c} x^{2} + y^{2} + z^{2} = r_{1}^{2} \\ 2 d x = d^{2} + r_{1}^{2} - r_{2}^{2}, \end{array} \right.
$$

ce qui correspond à l'intersection de $S_{1}$ et d'un plan P. On est alors ramené au problème précédent, ce qui permet d'obtenir que l'intersection de $S_{1}$ et $S_{2}$ est un cercle, un point ou l'ensemble vide.

<!-- p. 20 -->
## Démonstrations

Proposition 2 On commence par établir le lemme qui suit.

Lemme

Soit $\vec{u}$ un vecteur de l'espace et $(\vec{i},\vec{j},\vec{k})$ une base orthonormée directe de l'espace telle que $\vec{u}=\|\vec{u}\|\vec{k}$.

Alors, pour tout vecteur $\vec{v}$ de coordonnée $(x,y,z)$ dans la base $(\vec{i},\vec{j},\vec{k})$, on a :

$$
\vec {u} \cdot \vec {v} = \| \vec {u} \| z.
$$

Démonstration du lemme. C'est immédiat si $\vec{u}=0$ ou $\vec{v}=0$.

Supposons dans la suite $\vec{u} \neq 0$ et $\vec{v} \neq 0$. En notant alors $\theta$ l'angle $(\vec{u}, \vec{v})$, le vecteur $\vec{v}$ se décompose sous la forme :

$$
\vec {v} = \| \vec {v} \| \cos \theta \vec {k} + \| \vec {v} \| \sin \theta \vec {w}
$$

où $\vec{w}$ est un vecteur unitaire du plan (Oxy). On en déduit que $z = \| \vec{v} \| \cos \theta$.

On a finalement $\vec{u} \cdot \vec{v} = ||\vec{u}|| ||\vec{v}|| \cos \theta = ||\vec{u}|| z$.

![Figure](figures/geometrie-de-l-espace-1-p20-2.jpg)

- Soit maintenant $\vec{u},\vec{v}$ et $\vec{w}$ trois vecteurs ainsi que $\lambda$ et $\mu$ deux réels. Notons $(x,y,z)$ et $(x^{\prime},y^{\prime},z^{\prime})$ les coordonnées respectives de $\vec{v}$ et $\vec{w}$ dans la base $(\vec{i},\vec{j},\vec{k})$ du lemme précédent. Alors le vecteur $\lambda \vec{v} +\mu \vec{w}$ a pour coordonnées $(\lambda x + \mu x^{\prime},\lambda y + \mu y^{\prime},\lambda z + \mu z^{\prime})$ dans la base $(\vec{i},\vec{j},\vec{k})$ et l'on a, d'après le lemme :

$$
\begin{array}{r l} & {\vec {u} \cdot (\lambda \vec {v} + \mu \vec {w}) = \| \vec {u} \| (\lambda z + \mu z^{\prime})} \\ & {\qquad = \lambda \| \vec {u} \| z + \mu \| \vec {u} \| z^{\prime} = \lambda \vec {u} \cdot \vec {v} + \mu \vec {u} \cdot \vec {w}.} \end{array}
$$

- Le second point de cette proposition se déduit du premier grâce à la propriété de symétrie du produit scalaire.

Proposition 6 On commence par établir le lemme qui suit.

Lemme

Soit $\vec{u}$ un vecteur de l'espace et $(\vec{i},\vec{j},\vec{k})$ une base orthonormée directe de l'espace telle que $\vec{u}=||\vec{u}||\vec{k}$.

Alors, pour tout vecteur $\vec{v}$ de coordonnées $(x,y,z)$ dans la base $(\vec{i},\vec{j},\vec{k})$, on a :

## L2 p. 1, lignes 1-48
<!-- p. 1 -->
## Résumé de cours

### Modes de repérage

Définition : Dans l'espace $\mathbb{R}^{3}$, on considère un repère $\mathcal{R} = (O, \vec{e}_{1}, \vec{e}_{2}, \vec{e}_{3})$, tels que les trois vecteurs $\vec{e}_{1}, \vec{e}_{2}$ et $\vec{e}_{3}$ ne soient pas coplanaires. Alors, pour tout point $M$ de $\mathbb{R}^{3}$, il existe une unique décomposition du vecteur $\overrightarrow{OM}$ :

$$
\overrightarrow {O M} = x_{1} \cdot \vec {e}_{1} + x_{2} \cdot \vec {e}_{2} + x_{3} \cdot \vec {e}_{3},
$$

![Figure](figures/geometrie-de-l-espace-2-p1-1.jpg)

où les nombres $x_{1}$, $x_{2}$ et $x_{3}$ sont réels.

Le triplet $(x_{1}, x_{2}, x_{3})$ est appelé triplet des coordonnées

cartésiennes du point M dans le repère R.

Remarque : d'autres systèmes de coordonnées (coordonnées cylindriques ou sphériques) trouvent leur utilité davantage en modélisation des phénomènes physiques par exemple.

### Produit scalaire

Définition : Dans l'espace $\mathbb{R}^{3}$ rapporté à une base orthonormée (BON) ( $\vec{e}_{1},\vec{e}_{2},\vec{e}_{3}$ ), pour tous vecteurs $\vec{u}$ et $\vec{v}$, on appelle :

- norme du vecteur $\vec{u}=u_{1}\cdot\vec{e}_{1}+u_{2}\cdot\vec{e}_{2}+u_{3}\cdot\vec{e}_{3}$, le nombre $\|\vec{u}\|=\sqrt{u_{1}^{2}+u_{2}^{2}+u_{3}^{2}}$ ;

- produit scalaire entre les vecteurs $\vec{u}$ et $\vec{v}$, le nombre $\vec{u} \cdot \vec{v} = \| \vec{u} \| \cdot \| \vec{v} \| \cdot \cos \theta$ avec $\theta$ l'angle géométrique entre $\vec{u}$ et $\vec{v}$ dans le plan vectoriel les contenant lorsque les vecteurs sont non nuls et égal à 0 si l'un des deux vecteurs est nul.

Proposition 15.1.— Propriétés du produit scalaire —.

- Le produit scalaire est bilinéaire et symétrique.

- Deux vecteurs sont orthogonaux si et seulement si leur produit scalaire est nul.

Théorème 15.2.— Expression du produit scalaire en BON —. Soit $\mathcal{B} = (\vec{e}_1, \vec{e}_2, \vec{e}_3)$ une base orthonormée de $\mathbb{R}^3$. Si $\vec{u}$ et $\vec{u}$ sont les vecteurs de coordonnées respectives $(u_1, u_2, u_3)$ et $(v_1, v_2, v_3)$ alors

$$
\vec {u} \cdot \vec {v} = u_{1} \times v_{1} + u_{2} \times v_{2} + u_{3} \times v_{3}
$$

### Produit vectoriel

Définition : Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace. On appelle

- produit vectoriel de $\vec{u}$ et $\vec{v}$ le vecteur, noté $\vec{u} \wedge \vec{v}$ défini par $\|\vec{u}\|\|\vec{v}\|\sin(\vec{u},\vec{v}) \cdot \vec{n}$ avec $\vec{n}$ est le vecteur unitaire directement orthogonal à $\vec{u}$ et $\vec{v}$ lorsque les vecteurs sont non colinéaires et $\vec{0}$ sinon.

Proposition 15.3.— Propriétés du produit vectoriel —.

## L2 p. 4, lignes 225-282
<!-- p. 5 -->
## Méthodes

### Modes de repérage dans l'espace

Dans toutes les méthodes ci-après, l'espace $\mathbb{R}^{3}$ est rapporté à une repère orthonormé direct $\mathcal{R} = (O, \vec{\imath}, \vec{j}, \vec{k})$. On note $M\begin{pmatrix} x \\ y \\ z \end{pmatrix}$ le point de coordonnées $(x, y, z)$ dans le repère $\mathcal{R}$.

### Orientation d'un plan de l'espace

Étant donné un plan P et un vecteur $\vec{n}$ orthogonal à ce plan, on dit que le vecteur $\vec{n}$ oriente le plan P en indiquant le sens de parcours positif des angles : il s'agit du sens trigonométrique lorsque l'on regarde le plan P «par dessus», le vecteur $\vec{n}$ pointant du plan vers notre œil.

![Figure](figures/geometrie-de-l-espace-2-p5-1.jpg)

### Coordonnées cylindriques

Pour mesurer les angles orientés de vecteurs dans le plan $\mathcal{P}(O,\vec{i},\vec{j})$, on l'oriente par le choix de $\vec{k}$. Soit $M$ un point de $\mathbb{R}^3$ non situé sur l'axe ( $Oz$ ). Soit $H$, le projeté orthogonal de $M$ sur le plan $\mathcal{P}(O,\vec{i},\vec{j})$.

Notons $\rho = OH$ et $\varphi = (\vec{\imath},\overrightarrow{OH})$ [2π], de sorte que $(\rho ,\varphi)$ soit un système de coordonnées polaires pour $H$ dans le plan orienté $\mathcal{P}(O,\vec{\imath},\vec{j})$.

Définition : Le triplet $(\rho, \varphi, z) \in \mathbb{R}^3$ tel que

- $\rho = OH.$

- $\varphi \equiv (\vec{i}, \overrightarrow{OH}) [2\pi].$

- $z$ est la cote de $M$.

![Figure](figures/geometrie-de-l-espace-2-p5-2.jpg)

est appelé un système de coordonnées cylindriques pour M.

Vocabulaire : soit $(\rho,\varphi,z)$ un système de coordonnées cylindriques pour M, $\rho$ est appelé la distance à l'axe, $\varphi$ la longitude et z est la cote.

Remarque : examinons la figure précédente dans les plans $\mathcal{P}(O,\vec{k},\overrightarrow{OM})$ et $\mathcal{P}(O,\vec{i},\vec{j})$. On a les situations figurées ci-contre.

![Figure](figures/geometrie-de-l-espace-2-p5-3.jpg)

![Figure](figures/geometrie-de-l-espace-2-p5-4.jpg)

Méthode 15.1.— Comment passer de coordonnées cylindriques à cartésiennes
Soit $\mathcal{R} = (O, \vec{i}, \vec{j}, \vec{k})$ un repère orthonormé direct de $\mathbb{R}^3$ et $M(x, y, z)$ un point de l'espace.
Si $(\rho, \varphi, z)$ est un système de coordonnées cylindriques pour $M$ alors $\overrightarrow{OM} = \rho \cdot \vec{u}_{\varphi} + z \cdot \vec{k}$.
Ainsi :

$$
\left\{ \begin{array}{r c l} x & = & \rho \cos \varphi \\ y & = & \rho \sin \varphi \\ z & = & z \end{array} \right.
$$

où nous avons noté $\vec{u}_{\varphi} = \cos \varphi \cdot \vec{i} + \sin \varphi \cdot \vec{j}$ le vecteur polaire d'angle $\varphi$ dans le plan $\mathcal{P}(O, \vec{i}, \vec{j})$.

<!-- p. 6 -->
### Produits scalaires, vectoriels et de mixte

### Produit vectoriel

Méthode 15.2.— Comment interpréter géométriquement un produit vectoriel
Soit $\vec{u}$ et $\vec{v}$ deux vecteurs non colinéaires, $\vec{u} \wedge \vec{v}$ est le vecteur non nul caractérisé par :

## L3 p. 1, lignes 4-145
## Géométrie élémentaire dans l'espace

### Les fondamentaux du cours

Dans tout ce chapitre, on considère l'espace géométrique euclidien E associé à l'espace des vecteurs $\vec{E}$ que l'on identifie à $R^{3}$. Ainsi, pour un point A de E et un vecteur $\vec{u}$ de $\vec{E}$, on note $A + \vec{u}$ l'unique point B tel que $\overrightarrow{AB} = \vec{u}$.

### 1 Repérage dans l'espace

Définition 16.1 (Coplanarité).

Trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont dits coplanaires si l'un des vecteurs peut s'exprimer comme combinaison linéaire des deux autres.

Autrement dit, s'il existe $(\lambda,\mu)\in\mathbf{R}^{2}$ tel que :

$$
\vec {u} = \lambda \vec {v} + \mu \vec {w} o u \vec {v} = \lambda \vec {u} + \mu \vec {w} o u \vec {w} = \lambda \vec {u} + \mu \vec {v}.
$$

On dit aussi que $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont liés.

Remarque. Le vecteur nul est coplanaire avec tout autre couple de vecteurs.

Définition 16.2 (Repère cartésien, base).

On appelle repère cartésien du plan tout quadruplet $(O; \vec{i}, \vec{j}, \vec{k})$ où O est un point quelconque de l'espace et $(\vec{i}, \vec{j}, \vec{k})$ sont trois vecteurs non coplanaires de l'espace. On dit que $(\vec{i}, \vec{j}, \vec{k})$ est une base de l'espace.

<!-- p. 2 -->
Théorème 16.1 (Existence et unicité des coordonnées cartésiennes).

Soit $(O; \vec{i}, \vec{j}, \vec{k})$ un repère cartésien de l'espace.

Pour tout point M de l'espace, il existe un unique triplet de réels $(x,y,z)$, appelé coordonnées cartésiennes de $\overrightarrow{OM}$, tel que :

$$
\overrightarrow {O M} = x \vec {i} + y \vec {j} + z \vec {k}.
$$

On note souvent $\overrightarrow{OM}\left( \begin{array}{c}x\\ y\\ z \end{array} \right)$ ou $M(x,y,z)$.

![Figure](figures/geometrie-de-l-espace-4-p2-1.jpg)

Notation :

Par commodité, on notera souvent le vecteur $\overrightarrow{OM}(x,y,z)$ au lieu de $\overrightarrow{OM}\begin{pmatrix}x\\y\\z\end{pmatrix}$.

Remarque. Une base de l'espace permet de déterminer d'une manière unique les coordonnées des vecteurs de l'espace alors qu'un repère permet de déterminer d'une manière unique les coordonnées des points de l'espace.

Définition 16.3 (Coordonnées d'un point).

Si M est un point de l'espace de coordonnées cartésiennes $(x,y,z)$ dans un repère $\mathcal{R}=(O;\vec{i},\vec{j},\vec{k})$, alors :

(i) x est appelé abscisse de M ;

(ii) y est appelé ordonnée de M ;

(iii) z est appelé cote de M.

Définition 16.4 (Base orthogonale, base orthonormée, base orthonormée directe). On dit que $(\vec{i},\vec{j},\vec{k})$ est :

(i) une base orthogonale de l'espace lorsque les vecteurs sont deux à deux orthogonaux;

(ii) une base orthonormée de l'espace lorsque les vecteurs sont deux à deux orthogonaux et $\|\vec{i}\|=\|\vec{j}\|=\|\vec{k}\|=1$ ;

(iii) une base orthonormée directe de l'espace lorsque $\left(\vec{i},\vec{j},\vec{k}\right)$ est une base orthonormée et directe (b.o.n.d); autrement dit, les trois vecteurs vérifient l'une des règles équivalentes suivantes : « Règle du bonhomme d'Ampère », « règle des trois doigts de la main droite ».

<!-- p. 3 -->
![Figure](figures/geometrie-de-l-espace-4-p3-1.jpg)

Définition 16.5 (Repère orthonormé direct).

On appelle repère orthonormé direct de l'espace tout repère (O; $\vec{i}$, $\vec{j}$, $\vec{k}$ ) où O est un point de l'espace et ( $\vec{i}$, $\vec{j}$, $\vec{k}$ ) est une base orthonormée directe de l'espace.

On se placera pour la suite dans un repère orthonormal direct de l'espace $(O; \vec{i}, \vec{j}, \vec{k})$ et on identifiera l'espace à $R^{3}$.

Définition 16.6 (Repère cylindrique, coordonnées cylindriques).

(i) Pour $\theta \in \mathbf{R}$, on pose :

$$
\begin{array}{l} \vec {u}_{\theta} = \cos (\theta) \vec {i} + \sin (\theta) \vec {j} \\ \vec {v}_{\theta} = \cos \left(\theta + \frac {\pi}{2}\right) \vec {i} + \sin \left(\theta + \frac {\pi}{2}\right) \vec {j} \end{array}
$$

Le triplet $(O; \vec{u}_{\theta}, \vec{v}_{\theta}, \vec{k})$ est un repère de l'espace, appelé repère cylindrique.

(ii) On appelle coordonnées cylindriques d'un point M de l'espace tout triplet de réels $(r,\theta,z)$ tel que :

$$
\overrightarrow {O M} = r \vec {u}_{\theta} + z \vec {k} = r (\cos (\theta) \vec {i} + \sin (\theta) \vec {j}) + z \vec {k}.
$$

![Figure](figures/geometrie-de-l-espace-4-p3-2.jpg)

Remarque. Si l'on choisit $r \geqslant 0$ et $\theta \in [0, 2\pi[$, les coordonnées cylindriques d'un point de l'espace hors de l'axe ( $Oz$ ) sont uniques.

Proposition 16.1 (Lien entre coordonnées cartésiennes et cylindriques).

Soit un point M de coordonnées cartésiennes $(x,y,z)$ et de coordonnées cylindriques $(r,\theta,z)$, on a :

$$
\left\{ \begin{array}{r c l} x & = & r \cos \theta \\ y & = & r \sin \theta \\ z & = & z \end{array} \right..
$$

<!-- p. 4 -->
### 2 Produit scalaire - Produit vectoriel

Définition 16.7 (Produit scalaire).

Soient $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace, on définit le produit scalaire de $\vec{u}$ et $\vec{v}$, noté $\vec{u} \cdot \vec{v}$ ou $(\vec{u}|\vec{v})$, par :

$$
\vec {u} \cdot \vec {v} = \left\{ \begin{array}{l l} \| \vec {u} \| \| \vec {v} \| \cos (\vec {u}, \vec {v}) & s i \vec {u} e t \vec {v} n o n n u l s \\ 0 & s i n o n. \end{array} \right.
$$

Remarques.

— On a la même définition que dans le plan car deux vecteurs de l'espace sont forcément coplanaires. Dans l'espace, le produit scalaire entre deux vecteurs garde les mêmes propriétés que dans le plan.

— $\vec{u} \perp \vec{v} \iff \| \vec{u} + \vec{v} \| = \| \vec{u} \|^{2} + \| \vec{v} \|^{2}$ (Relation de Pythagore).

Proposition 16.2 (Expression dans une base orthonormée).

Soient $\left(\vec{i},\vec{j},\vec{k}\right)$ une base orthonormée de l'espace et $\vec{u},\vec{v}$ deux vecteurs de coordonnées respectives $(x,y,z)$ et $(x^{\prime},y^{\prime},z^{\prime})$ dans cette base. Alors :

$$
\vec {u} \cdot \vec {v} = x x^{\prime} + y y^{\prime} + z z^{\prime}.
$$

Proposition 16.3 (Distance dans une base orthonormale).

Si A et B sont deux points de coordonnées $A(x_{A}, y_{A}, z_{A})$ et $B(x_{B}, y_{B}, z_{B})$ dans un repère orthonormé, alors :

$$
A B = \sqrt {(x_{B} - x_{A})^{2} + (y_{B} - y_{A})^{2} + (z_{B} - z_{A})^{2}}.
$$

Définition 16.8 (Produit vectoriel).

Soient $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace.

On définit le produit vectoriel de $\vec{u}$ et $\vec{v}$ par :

$$

## L7 p. 6, lignes 169-193
- Prop : Produit scalaire en fonction des normes.

- Th : Produit scalaire par le projeté orthogonal.

- Th : Expression analytique du produit scalaire dans une base orthonormée du plan ou de l'espace.

Th : Coordonnées d'un vecteur dans une base orthonormée.

### SAVOIR-FAIRE

- Calculer le cosinus d'un angle orienté, connaissant son produit scalaire.

- Calculer le produit scalaire de deux vecteurs dans une base orthonormée.

- Calculer la norme d'un vecteur connaissant ses coordonnées dans une base orthonormée.

- Calculer le cosinus d'un angle orienté dans une base orthonormée.

### CONNAÎTRE

- Déf : Produit mixte de deux vecteurs dans le plan.

- $\boxed{\text{Prop}}$ : Interprétation géométrique du produit mixte dans le plan.

- Th : Caractérisation de la colinéarité de deux vecteurs par le produit mixte nul.

## L7 p. 7, lignes 293-335
- Calculer les coordonnées du projeté orthogonal d'un point sur une droite (dans le plan et l'espace), ou d'un point sur un plan (dans l'espace).

<!-- p. 8 -->
Soit $\vec{u}$ un vecteur. $\vec{u}^2 = ||\vec{u}||^2$ et $||\vec{u}|| = \sqrt{\vec{u}^2}$.

### 1. Définitions géométriques

### 1. 1. Définition par les angles

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs du plan ou de l'espace.

Le produit scalaire de $\vec{u}$ et $\vec{v}$ est le nombre réel noté $\vec{u}.\vec{v}$ défini par :

- Si $\vec{u}$ et $\vec{v}$ sont non nuls : $\vec{u}.\vec{v} = ||\vec{u}||.||\vec{v}||.cos(\vec{u};\vec{v})$.

- Si $\vec{u} = \vec{0}$ ou $\vec{v} = \vec{0}: \vec{u}.\vec{v} = 0$.

Conséquence immédiate : Angle orienté de deux vecteurs

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs non nuls de l'espace ou du plan.

$\cos(\vec{u};\vec{v})=\frac{\vec{u}.\vec{v}}{\|\vec{u}\|\|\vec{v}\|}.$

### 1. 2. Propriétés

Définition : Vecteurs orthogonaux

Deux vecteurs $\vec{u}$ et $\vec{v}$ non nuls sont orthogonaux si leurs directions sont orthogonales.

Théorème : Orthogonalité de deux vecteurs

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs non nuls.

$\vec{u}$  et  $\vec{v}$  sont orthogonaux ssi leur produit scalaire est nul.

Propriétés

- Commutativité ou symétrie : Pour tout couple de vecteurs ($\vec{u}$ ; $\vec{v}$), on a $\vec{u}.\vec{v} = \vec{v}.\vec{u}$.

- Distributivité sur l'addition : Pour tout triplet de vecteurs ($\vec{u}$ ; $\vec{v}$ ; $\vec{w}$), on a $\vec{u}.\vec{(v + \vec{w})} = \vec{u}.\vec{v} + \vec{u}.\vec{w}$.

- Multiplication externe : Pour tout couple de vecteurs ($\vec{u}$ ; $\vec{v}$) et tout réel $a$, on a ($a\vec{u}$).$\vec{v} = \vec{u}.\vec{(a\vec{v})} = a(\vec{u}.\vec{v})$.

## L7 p. 9, lignes 420-532
Les réels $x$ et $y$ s'appellent les composantes du vecteur $\vec{u}$ dans la base $\mathcal{B} = (\vec{i};\vec{j})$.

Si $\mathcal{B} = (\vec{i};\vec{j})$, alors le vecteur $\vec{u} = x.\vec{i} +y.\vec{j}$ s'écrira $\vec{u}\binom{x}{y}_B$.

S'il n'y a pas de confusion possible, on omettra le B en indice.

- La base $(\vec{i};\vec{j})$ est dite orthonormale si les vecteurs $\vec{i}$ et $\vec{j}$ sont orthogonaux et normés. ie $\vec{i}.\vec{j}=0$ et $\|\vec{i}\|=||\vec{j}\|=1$.

Définition : Base de l'espace

- Trois vecteurs $\vec{i},\vec{j}$ et $\vec{k}$ de l'espace forment une base de l'espace si ils sont non coplanaires.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p9-5.jpg)

<!-- p. 10 -->
Remarquons que les trois vecteurs $\vec{i}, \vec{j}$ et $\vec{k}$ forment un parallélépipède.

Considérons un vecteur $\vec{u}$ de l'espace et construisons le prisme dont les arêtes sont portées par $\vec{i},\vec{j}$ et $\vec{k}$ et la diagonale est $\vec{u}$.

Alors $\vec{u}$ s'exprime comme la somme d'un vecteur colinéaire à $\vec{i}$ (donc de la forme $x.\vec{i}$, avec $x\in\mathbb{R}$), d'un vecteur colinéaire à $\vec{j}$ (donc de la forme $y.\vec{j}$, avec $y\in\mathbb{R}$) et d'un vecteur colinéaire à $\vec{k}$ (donc de la forme $z.\vec{k}$, avec $z\in\mathbb{R}$)

Donc tout vecteur de l'espace $\vec{u}$ s'écrit comme combinaison linéaire des vecteurs $\vec{i},\vec{j}$ et $\vec{k}: \vec{u}=x.\vec{i}+y.\vec{j}+z.\vec{k}$.

Les réels $x,y$ et $z$ s'appellent les composantes du vecteur $\vec{u}$ dans la base $\mathcal{B}=(\vec{i};\vec{j};\vec{k})$. Si $\mathcal{B}=(\vec{i};\vec{j};\vec{k})$, alors le vecteur $\vec{u}=x.\vec{i}+y.\vec{j}+z.\vec{k}$. s'écrira $\vec{u}\begin{pmatrix} x\\ y\\ z\end{pmatrix}_{B}$.

S'il n'y a pas de confusion possible, on omettra le $\mathcal{B}$ en indice.

- La base $(\vec{i};\vec{j};\vec{k})$ est dite orthonormale si les vecteurs $\vec{i},\vec{j}$ et $\vec{k}$ sont orthogonaux deux à deux et normés. ie $\vec{i}.\vec{j}=0,\vec{i}.\vec{k}=0$ et $\vec{j}.\vec{k}=0$ et $\|\vec{i}\|=\|\vec{j}\|=\|\vec{k}\|=1$.

### 3. 2. Produit scalaire par les coordonnées

Théorème : Produit scalaire par les coordonnées

- Soit $\mathcal{B} = (\vec{i};\vec{j})$ une base orthonormale du plan. Soit $\vec{u} = x.\vec{i} + y.\vec{j}$ et $\vec{v} = x'.\vec{i} + y'.\vec{j}$.

Alors $\vec{u}.\vec{v} = xx' + yy'$ et $\|\vec{u}\| = \sqrt{x^2 + y^2}$.

- Soit $\mathcal{B} = (\vec{i};\vec{j};\vec{k})$ une base orthonormale de l'espace. Soit $\vec{u} = x.\vec{i} + y.\vec{j} + z.\vec{k}$ et $\vec{v} = x'.\vec{i} + y'.\vec{j} + z'.\vec{k}$.

Alors $\vec{u}.\vec{v} = xx' + yy' + zz'$ et $\|\vec{u}\| = \sqrt{x^2 + y^2 + z^2}$.

Conséquence immédiate : Angle orienté de deux vecteurs

Soit $\vec{u}\begin{pmatrix}x\\y\\z\end{pmatrix}$ et $\vec{v}\begin{pmatrix}x'\\y'\\z'\end{pmatrix}$ deux vecteurs non nuls de l'espace, dans une base orthonormale.

$\cos(\vec{u};\vec{v}) = \frac{xx'+yy'+zz'}{\sqrt{x^2+y^2+z^2}\sqrt{x'^2+y'^2+z'^2}}$.

Les résultats qui suivent ne sont pas forcément à connaître par cœur bien qu'ils sont indispensables en physique ou en SI. Vous devez savoir qu'ils existent et savoir les retrouver si nécessaire.

### 4. Projection orthogonale

4. 1. Projection orthogonale sur un plan ou une droite

Dans l'espace, on peut projeter orthogonalement un vecteur sur un plan ou sur une droite.

Si un plan P est donné, on peut construire une droite D orthogonale à P. Si c'est la droite D qui est donnée, on peut construire un plan P orthogonal à D.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p10-1.jpg)

La figure illustre que si le vecteur $\vec{u}$ est donné, il existe un unique couple de vecteurs ( $\vec{v}$ ; $\overrightarrow{w}$ ) tel que

$$
\vec {v} \in P, \overrightarrow {w} \in D \text { et } \vec {u} = \vec {v} + \overrightarrow {w}.
$$

On dit qu'on a décomposé $\vec{u}$ selon P et D.

Le vecteur $\vec{v}$ s'appelle le projeté orthogonal de $\vec{u}$ sur le plan $P$. On note parfois $\vec{v} = p_{P}(\vec{u})$.

Le vecteur $\vec{w}$ s'appelle le projeté orthogonal de $\vec{u}$ sur la droite $D$. On note parfois $\vec{w} = p_D(\vec{u})$.

### Définition/Théorème

L'application p qui à un vecteur de l'espace associe son projeté orthogonal sur un plan ou une droite est appelée une projection orthogonale et c'est une application linéaire.

ie pour tout couple de vecteurs ( $\vec{u}$ ;  $\vec{v}$ ) et tout réel a, on a :  $p(\vec{u} + \vec{v}) = p(\vec{u}) + p(\vec{v})$  et  $p(a\vec{u}) = a.p(\vec{u})$.

Ce qui s'écrit aussi de façon équivalente :

pour tout couple de vecteurs ( $\vec{u}$ ;  $\vec{v}$ ) et tout couple de réels (a; b), on a :  $p(a\vec{u} + b\vec{v}) = a.p(\vec{u}) + b.p(\vec{v})$.

<!-- p. 11 -->
### 4. 2. Projection orthogonale d'un vecteur sur un axe

En mécanique, il est fondamental de savoir projeter un vecteur donné $\vec{u}$ sur un axe D orienté par un vecteur unitaire (normé) $\vec{i}$.

Si on construit un vecteur $\vec{j}$, normé et orthogonal à $\vec{i}$, puis un vecteur $\vec{k}$ normé et orthogonal à $\vec{i}$ et à $\vec{j}$, alors on obtient une base orthonormale $\mathcal{B} = (\vec{i};\vec{j};\vec{k})$.

Théorème : Projeté d'un vecteur sur un axe

Soit D un axe dirigé par un vecteur  $\vec{i}$  normé et  $p_{D}$  la projection orthogonale sur D.

- Soit  $\vec{u}$  un vecteur, alors  $p_{D}(\vec{u}) = (\vec{u}. \vec{i}) \vec{i}$.

- Soit  $\theta = (\vec{i}; \vec{u}) (2\pi)$  alors  $p_{D}(\vec{u}) = || \vec{u} || \cos(\theta) \vec{i}$.

Théorème : Expression d'un vecteur dans une base orthonormale de l'espace

Soit ( $\vec{i}$ ;  $\vec{j}$ ;  $\vec{k}$ ) une base orthonormale de l'espace.

Soit  $\vec{u}$  un vecteur de l'espace, alors  $\vec{u} = (\vec{u}. \vec{i}) \vec{i} + (\vec{u}. \vec{j}) \vec{j} + (\vec{u}. \vec{k}) \vec{k}$.

ie les coordonnées de  $\vec{u}$  dans la base orthonormale ( $\vec{i}$ ;  $\vec{j}$ ;  $\vec{k}$ ) sont ( $\vec{u}. \vec{i}$ ;  $\vec{u}. \vec{j}$ ;  $\vec{u}. \vec{k}$ ).

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p11-1.jpg)

Théorème : Expression d'un vecteur dans une base orthonormale du plan

Soit ( $\vec{i}$ ;  $\vec{j}$ ) une base orthonormale du plan.

Soit  $\vec{u}$  un vecteur de l'espace, alors  $\vec{u} = (\vec{u}. \vec{i}) \vec{i} + (\vec{u}. \vec{j}) \vec{j}$.

ie les coordonnées de  $\vec{u}$  dans la base orthonormale ( $\vec{i}$ ;  $\vec{j}$ ) sont ( $\vec{u}. \vec{i}$ ;  $\vec{u}. \vec{j}$ ).

## L7 p. 13, lignes 687-719
Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs non nuls de l'espace.

$\vec{u}$  et  $\vec{v}$  sont colinéaires  $\Leftrightarrow \vec{u} \wedge \vec{v} = \vec{0}$.

ATTENTION ! On n'a pas encore défini entièrement le produit vectoriel de deux vecteurs de l'espace. On a déjà défini sa norme. Il reste à définir sa direction et son sens.

### 2.2. Direction et sens

Définition : « Règle des trois doigts »

La « règle des trois doigts » est la suivante :

On dit qu'une base de trois vecteurs écrits dans l'ordre ( $\vec{u}$ ;  $\vec{v}$ ;  $\vec{w}$ )

vérifie la « règle des trois doigts » quand :

Le premier vecteur est en position du pouce

Le deuxième vecteur est en position de l'index

Le troisième vecteur est en position du majeur

de la main droite.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p13-2.jpg)

$$
\wedge \vec {v} = \vec {0}.
$$

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace. Si $\vec{u}=\vec{0}$ ou $\vec{v}=\vec{0}$, ou les vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires, alors $\vec{u}\wedge\vec{v}=\vec{0}$. Or le vecteur nul a certes une norme (égale à 0), mais n'a ni direction, ni sens.

Supposons que $\vec{u} \neq \vec{0}$, $\vec{v} \neq \vec{0}$ et $\vec{u}$ et $\vec{v}$ non colinéaires. Ainsi les vecteurs $\vec{u}$ et $\vec{v}$ définissent alors un plan.

## L7 p. 13, lignes 731-747
Remarque : Si $\vec{u}$ et $\vec{v}$ sont deux vecteurs non nuls et non colinéaires de l'espace, alors $\vec{u} \wedge \vec{v}$ est un vecteur normal à tout plan de vecteurs directeurs $\vec{u}$ et $\vec{v}$.
Ainsi, le produit vectoriel de deux vecteurs non nuls et non colinéaires est représenté de la façon suivante avec la « règle des trois doigts » :

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p13-4.jpg)

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p13-5.jpg)

<!-- p. 14 -->
Remarque : À partir de trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ non nuls, non colinéaires deux à deux, non coplanaires, on peut fabriquer $3!=6$ bases :

Alors $\vec{u} \wedge \vec{v} = -(yz' - y'z)\vec{i} - (xz' - x'z)\vec{j} + (xy' - x'y)\vec{k}$.

### 2.3. Propriétés

- Antisymétrie ou anticommutativité : Pour tout couple de vecteurs ($\vec{u}$ ; $\vec{v}$), on a $\vec{v} \wedge \vec{u} = -(\vec{u} \wedge \vec{v})$.

- Distributivité sur l'addition : Pour tout triplet de vecteurs ($\vec{u}$ ; $\vec{v}$ ; $\vec{w}$), on a :

## L7 p. 14, lignes 765-791
Alors  $\vec{u} \wedge \vec{v}$  et  $\vec{v} \wedge \vec{u}$  sont normés.

Soit ( $\vec{u}$ ;  $\vec{v}$ ;  $\vec{w}$ ) une base orthormale.

- ( $\vec{u}$ ;  $\vec{v}$ ;  $\vec{w}$ ) est une base orthormale directe si  $\vec{w} = \vec{u} \wedge \vec{v}$.

- ( $\vec{u}$ ;  $\vec{v}$ ;  $\vec{w}$ ) est une base orthormale indirecte si  $\vec{w} = -\vec{u} \wedge \vec{v}$.

$(\vec{u};\vec{v};\vec{w}),(\vec{u};\vec{w};\vec{v}),(\vec{v};\vec{u};\vec{w});(\vec{v};\vec{w};\vec{u}),(\vec{w};\vec{u};\vec{v})$ et $(\vec{w};\vec{v};\vec{u})$.

- Si $(\vec{u};\vec{v};\vec{w})$ est directe, alors $(\vec{v};\vec{w};\vec{u})$ et $(\vec{w};\vec{u};\vec{v})$ aussi.

En résumé, on ne change pas la « direction » de la base en effectuant une permutation circulaire des vecteurs.

Ainsi, si $(\vec{u};\vec{v};\vec{w})$ est orthonormale directe, alors $\vec{w} = \vec{u}\wedge \vec{v},\vec{u} = \vec{v}\wedge \vec{w}$ et $\vec{v} = \vec{w}\wedge \vec{u}$.

- Si $(\vec{u};\vec{v};\vec{w})$ est directe, alors $(\vec{u};\vec{w};\vec{v}),(\vec{v};\vec{u};\vec{w})$ et $(\vec{w};\vec{v};\vec{u})$ sont indirectes.

En résumé, on change la « direction » de la base en effectuant un échange de deux vecteurs de la base.

Théorème : Produit vectoriel analytique

Soit $\mathfrak{B} = (\vec{i};\vec{j};\vec{k})$ une base orthonormale directe de l'espace.

Soit $\vec{u}\begin{pmatrix} x \\ y \\ z \end{pmatrix}_B$ et $\vec{v}\begin{pmatrix} x' \\ y' \\ z' \end{pmatrix}_B$. Alors $\vec{u} \wedge \vec{v} = (yz' - y'z)\vec{i} - (xz' - x'z)\vec{j} + (xy' - x'y)\vec{k}$.

À l'instar du produit mixte de deux vecteurs du plan, on trouve parfois la notation :

## L7 p. 22, lignes 1253-1275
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
