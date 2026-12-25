# Dossier de la partie III

## Plan

I. Vecteurs et repérage dans le plan
II. Produit scalaire et produit mixte dans le plan
III. Droites du plan
  A. Définir une droite
    1. Droites, vecteurs directeurs et vecteurs normaux
    2. Représentations paramétriques
    3. Équations cartésiennes
    4. Passer d'une représentation à l'autre
  B. Positions relatives, lignes de niveau et régionnement
    1. Positions relatives de deux droites
    2. Lignes de niveau
    3. Régionnement du plan
  C. Projection orthogonale et distance
    1. Projeté orthogonal d'un point sur une droite
    2. Distance d'un point à une droite
IV. Cercles et transformations vectorielles du plan
V. Vecteurs, repérage et produit scalaire dans l'espace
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
| III | paramètre d'une droite du plan | $t$ | $\lambda$ (L4), $k$ (L7) |
| III | coefficients d'une droite du plan | $ax+by+c=0$ | $ax+by=c$ (L5) |
| III | ligne de niveau du produit scalaire | $\mathcal{L}_\lambda$ | $\mathcal{D}_\lambda$ (L4), $\mathcal{L}_c$ (L5) |
| III | ligne de niveau du produit mixte | $\mathcal{L}'_\lambda$ | $\mathcal{D}'_\lambda$ (L4), $\mathcal{L}_c$ (L5) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | | Écrire « orthonormé » (et non « orthonormal »), virgules et non points-virgules dans les couples, bases et produits mixtes. |
| D2 | toutes | | Une équation cartésienne s'écrit toujours avec second membre nul : ax + by + c = 0. Les exemples de L5 (ax + by = c) gardent leurs résultats, réécrits sous cette forme si l'énoncé général est utilisé ; dans les formules de L5, remplacer c par -c. |
| D6 | toutes | | Dans le plan les angles sont orientés, modulo 2π. Dans l'espace ils ne le sont pas et sont pris dans [0, π], donc leur sinus est positif ou nul. |
| D13 | III | R79 | Un vecteur normal est un vecteur non nul orthogonal à un vecteur directeur (non nul) de la droite. |
| D14 | III | R117 | L5 l290 : la relation à traduire est [u, OM] = c, et non le produit scalaire. |
| D15 | III | R118 | Traiter les deux familles : lignes de niveau du produit scalaire (vecteur normal commun) et du produit mixte (vecteur directeur commun). |
| D16 | III | R114,R116 | Énoncer avec un point A quelconque (L4) ; le cas A = O est celui des méthodes de L5. |
| D17 | III | R125 | L7 l1548-1550 : écrire MH = (n·MA) n et AH = (u·AM) u, comme dans l'espace ; un vecteur n'est pas égal à un réel. |
| D18 | III | R131,R132 | L4 l701 et l711 : la distance est celle de M, et non de A. |
| D19 | III | R133 | L5 l268 : ignorer la suite d'égalités sans dénominateurs ; les trois formules correctes sont dans la formule qui suit. |
| D20 | III | R112 | L5 l354 : le point de la droite paramétrée ne doit pas s'appeler (a, b), déjà pris par l'équation ; écrire (x_0, y_0). |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| geometrie-du-plan-1-p8-4.jpg | droite D, vecteur directeur u et vecteur normal n en A | R80 |
| geometrie-du-plan-1-p9-1.jpg | deux demi-plans et signe du produit mixte [u, AM] | R120 |
| geometrie-du-plan-1-p10-1.jpg | droite (AB) et vecteur directeur AB | R88 |
| geometrie-du-plan-1-p10-4.jpg | médiatrice de [AB], point M équidistant | R83, R84 |
| geometrie-du-plan-1-p11-1.jpg | lignes de niveau D0 et Dλ0, demi-plan hachuré | R119 |
| geometrie-du-plan-1-p12-1.jpg | projeté H de A sur D, distance d et point M | R123 |
| geometrie-du-plan-1-p13-1.jpg | parallélogramme sur A, u et M, hauteur MH | R131 |
| geometrie-du-plan-2-p4-1.jpg | droite, vecteur normal (a, b) et directeur (-b, a) | R91 |
| geometrie-du-plan-4-p13-3.jpg | M0, projeté H sur D, vecteurs n et u | R126 |
| geometrie-du-plan-et-de-l-espace-3-p19-4.jpg | droite D, points A et M, vecteur normal n | R80 |
| geometrie-du-plan-et-de-l-espace-3-p20-1.jpg | médiatrice de [AB] passant par le milieu I | R83, R84 |
| geometrie-du-plan-et-de-l-espace-3-p26-1.jpg | distances de M aux points de D, minimum en H | R123 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L4:l440-711 | le plan est muni d'un repère orthonormé direct (O, i, j) |
| L4:l907-1026 | démonstrations dans le plan orienté |
| L5:l1-161 | géométrie du plan ; angles orientés |
| L5:l166-390 | le plan est muni d'un repère orthonormé direct |
| L6:l61-817 | le plan est muni d'un repère orthonormé direct (O, i, j) ; angles orientés |
| L7:l1086-1186 | géométrie du plan, repère quelconque |
| L7:l1188-1210 | géométrie du plan, repère orthonormal |
| L7:l1212-1228 | géométrie du plan, repère orthonormal direct |
| L7:l1233-1245 | géométrie du plan, repère quelconque |
| L7:l1524-1550 | géométrie du plan, repère orthonormal |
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

## Erreurs des sources déjà repérées

ERREUR | R128 | - | L5 p.7 | y_H = (2a+2b-2)/5 | y_H = (2a+b-2)/5 | b - 2t avec t = (1+2b-a)/5, et x_H - 2y_H = 1

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R76 | droite vectorielle engendrée par un vecteur non nul | définition | L7:l1102-1105,l1110 | III.A.1 | garder L7 |
| R77 | droite du plan, vecteur directeur, notation Vect | définition | L4:l446-454,L5:l94,L7:l1119-1127 | III.A.1 | mixte |
| R78 | direction et repère d'une droite | définition | L5:l95-101 | III.A.1 | garder L5 |
| R79 | vecteur normal à une droite | définition | L4:l456,L7:l1088-1092 | III.A.1 | mixte |
| R80 | droite passant par un point, de vecteur normal donné | propriété | L4:l458,l462,L4:l460,L7:l1094-1099,L7:l1108 | III.A.1 | mixte |
| R81 | données qui déterminent une droite du plan | propriété | L5:l103,L6:l502-524,L7:l1119-1127,L7:l1129,l1230 | III.A.1 | mixte |
| R82 | appartenance à une droite par produit mixte ou scalaire | proposition | L5:l105-107,L6:l502-524 | III.A.1 | mixte |
| R83 | médiatrice d'un segment, points équidistants | définition | L4:l568,L4:l572,L7:l1131-1135,L7:l1143 | III.A.1 | mixte |
| R84 | médiatrice, droite par le milieu perpendiculaire au segment | théorème | L4:l568,L4:l572,L7:l1137-1141,L7:l1143 | III.A.1 | mixte |
| R85 | médiatrice par produit scalaire avec le milieu | propriété | L7:l1198 | III.A.1 | garder L7 |
| R86 | représentation paramétrique d'une droite du plan | proposition | L4:l483-499,L5:l109-115,L6:l346-352,L7:l1113-1117,l1145-1153 | III.A.2 | mixte |
| R87 | réciproque, un système paramétrique définit une droite | propriété | L7:l1155-1161 | III.A.2 | garder L7 |
| R88 | droite passant par deux points, paramétrage | propriété | L4:l522-532,L4:l526 | III.A.2 | garder L4 |
| R89 | paramétrage par un point et un vecteur normal | propriété | L4:l548-558 | III.A.2 | garder L4 |
| R90 | lire un point et un vecteur directeur sur un paramétrage | méthode | L5:l187-192,L7:l284 | III.A.2 | mixte |
| R91 | équation cartésienne d'une droite et réciproque | théorème + preuve | L4:l465-473,L4:l960-984,L5:l118-121,L5:l123,L6:l332-340,L6:l342-344,L7:l1167-1173,L7:l1182-1184,L7:l1188-1196 | III.A.3 | mixte |
| R92 | sens d'une équation cartésienne | remarque | L4:l477-479 | III.A.3 | garder L4 |
| R93 | équation réduite et droites non verticales | remarque | L4:l481 | III.A.3 | garder L4 |
| R94 | droites passant par l'origine | remarque | L7:l1179,l1186 | III.A.3 | garder L7 |
| R95 | équation cartésienne par un vecteur directeur | méthode | L4:l501-507,L7:l1175-1177,L7:l1212-1216 | III.A.3 | mixte |
| R96 | équation cartésienne de la droite (AB) | méthode | L4:l534-538 | III.A.3 | garder L4 |
| R97 | équation cartésienne par un vecteur normal | propriété | L4:l560-566,L7:l1188-1196 | III.A.3 | mixte |
| R98 | choisir la méthode pour une équation cartésienne | méthode | L5:l196-203,L6:l502-524,L7:l280 | III.A.3 | mixte |
| R99 | équation x sur a plus y sur b égale 1 | exemple | L4:l540-544 | III.A.3 | garder L4 |
| R100 | équation de la droite passant par (1,-2) et (2,1) | exemple | L5:l212-216 | III.A.3 | garder L5 |
| R101 | équation par un vecteur normal (2,3) | exemple | L5:l218-222 | III.A.3 | garder L5 |
| R102 | équations cartésiennes de trois droites | exemple | L6:l526-555 | III.A.3 | garder L6 |
| R103 | d'une équation cartésienne à un paramétrage, droite du plan | méthode | L5:l172-177,L6:l680-687,L6:l691-696,L7:l284 | III.A.4 | mixte |
| R104 | paramétrage de la droite x + 2y = 5 | exemple | L5:l179-183 | III.A.4 | garder L5 |
| R105 | paramétrages de deux droites, deux méthodes | exemple | L6:l698-749 | III.A.4 | garder L6 |
| R106 | d'un paramétrage à une équation cartésienne, droite du plan | méthode | L6:l689,L6:l691-696 | III.A.4 | garder L6 |
| R107 | équation d'une droite paramétrée par t | exemple | L5:l206-210 | III.A.4 | garder L5 |
| R108 | équation d'une droite paramétrée, deux méthodes | exemple | L6:l751-771 | III.A.4 | garder L6 |
| R109 | parallélisme de deux droites par leurs équations | propriété | L5:l344-350,L6:l559-571 | III.B.1 | mixte |
| R110 | perpendicularité de deux droites par leurs vecteurs normaux | propriété | L6:l573-577 | III.B.1 | garder L6 |
| R111 | droites sécantes et système de Cramer | propriété | L5:l352,L6:l579-585 | III.B.1 | mixte |
| R112 | intersection avec une droite paramétrée | méthode | L5:l354 | III.B.1 | garder L5 |
| R113 | droites perpendiculaires, droites strictement parallèles | exemple | L6:l587-605 | III.B.1 | garder L6 |
| R114 | lignes de niveau de M donne u scalaire AM | proposition + preuve | L4:l577-587,L4:l589-597 | III.B.2 | garder L4 |
| R115 | équation des lignes de niveau du produit scalaire | méthode | L5:l284-288 | III.B.2 | garder L5 |
| R116 | lignes de niveau de M donne le produit mixte de u et AM | proposition + preuve | L4:l613-621,L4:l623-629 | III.B.2 | garder L4 |
| R117 | équation des lignes de niveau du produit mixte | méthode | L5:l290-294 | III.B.2 | garder L5 |
| R118 | parallélisme des lignes de niveau | remarque | L4:l599-601,L4:l631-633 | III.B.2 | garder L4 |
| R119 | demi-plan défini par une inégalité sur le produit scalaire | propriété | L4:l603-607,l611,L4:l609 | III.B.3 | garder L4 |
| R120 | demi-plans séparés par une droite, produit mixte | propriété | L4:l509-517,L4:l519 | III.B.3 | garder L4 |
| R121 | régionnement du plan par le signe de ax + by + c | théorème | L7:l1233-1245 | III.B.3 | garder L7 |
| R122 | projeté orthogonal d'un point sur une droite du plan | définition | L4:l638,L5:l125-127 | III.C.1 | mixte |
| R123 | projeté, point le plus proche, distance à une droite | théorème + preuve | L4:l640,l644,L4:l642,L5:l129-133,L6:l354-356,L7:l1524-1526,L7:l1528,L7:l1530-1532 | III.C.1 | mixte |
| R124 | formules vectorielles du projeté sur une droite du plan | propriété | L7:l1540-1546 | III.C.1 | garder L7 |
| R125 | formules du projeté avec un vecteur unitaire, plan | corollaire | L7:l1548-1550 | III.C.1 | garder L7 |
| R126 | déterminer les coordonnées du projeté, plan | méthode | L5:l228-240,L6:l610-618,l622-624,L6:l620,L7:l294,L7:l1577 | III.C.1 | mixte |
| R127 | projeté de (2,3) sur la droite 2x + y = 3 | exemple | L4:l646-662 | III.C.1 | garder L4 |
| R128 | projeté de (a,b) sur la droite x - 2y = 1 | exemple | L5:l242-256,l258-263 | III.C.1 | garder L5 |
| R129 | projeté de (1,0) sur la droite x = y | exemple | L6:l626-636 | III.C.1 | garder L6 |
| R130 | distance à une droite par une équation cartésienne | théorème + preuve | L4:l674-684,L4:l986-992,L5:l267-272,L6:l640-645,L7:l1534-1538 | III.C.2 | mixte |
| R131 | distance à une droite par un vecteur directeur | propriété + preuve | L4:l691-693,l697-701,L4:l695,L5:l267-272,L6:l640-645 | III.C.2 | mixte |
| R132 | distance à une droite par un vecteur normal | propriété + preuve | L4:l703-711,L5:l267-272,L6:l640-645,L7:l1534-1538 | III.C.2 | mixte |
| R133 | calculer la distance d'un point à une droite du plan | méthode | L5:l267-272,L6:l640-645,L7:l292 | III.C.2 | mixte |
| R134 | distance de (2,3) à la droite 2x + y = 3 | exemple | L4:l664-670 | III.C.2 | garder L4 |
| R135 | distance de (a,b) à la droite x - 2y = 1 | exemple | L5:l274-278 | III.C.2 | garder L5 |
| R136 | distance de (1,2) à une droite, trois méthodes | exemple | L6:l647-678 | III.C.2 | garder L6 |

# Extraits des sources

## L4 p. 8, lignes 438-719
### IV Droites

Dans cette section, le plan est muni d'un repère orthonormé direct $(O,\vec{i},\vec{j})$.

### 1 Modes de définition d'une droite

Définition 6

On dit que $\mathcal{D}$ est une droite s'il existe un point $A$ et un vecteur non nul $\vec{u}$ tels que :

$$
\mathcal {D} = \{A + \lambda \vec {u} | \lambda \in \mathbb {R} \}.
$$

On note $D = A + \operatorname{Vect} \vec{u}$ et l'on dit que D est la droite passant par le point A dirigée par le vecteur $\vec{u}$, appelé vecteur directeur de la droite D.

On appelle vecteur normal à la droite D tout vecteur non nul orthogonal à un vecteur directeur.

Soit $A$ un point du plan et $\vec{n}$ un vecteur non nul. On note $\vec{u}$ un vecteur non nul orthogonal à $\vec{n}$. Alors l'ensemble des points $M$ du plan tel que $\overrightarrow{AM}$ et $\vec{n}$ sont orthogonaux est aussi l'ensemble des points tels que $\overrightarrow{AM}$ et $\vec{u}$ sont colinéaires, c'est-à-dire la droite $\mathcal{D} = A + \operatorname{Vect} \vec{u}$.

![Figure](figures/geometrie-du-plan-1-p8-4.jpg)

On dit que D est la droite passant par A et de vecteur normal $\vec{n}$.

<!-- p. 9 -->
### Équations cartésiennes de droites

Proposition 9

Soit $(a,b)\in\mathbb{R}^{2}\setminus\{(0,0)\}$ et $c\in\mathbb{R}$. L'ensemble $\mathcal{D}$ d'équation cartésienne :

$\mathcal{D}:ax+by+c=0$

est une droite de vecteur directeur $\vec{u}(-b,a)$ et de vecteur normal $\vec{n}(a,b)$.

Démonstration page 605

### Remarques

- Dire que $ax + by + c = 0$ est une équation cartésienne de $\mathcal{D}$ signifie qu'un point $M\big|_{y}^{x}$ appartient à $\mathcal{D}$ si, et seulement si, $ax + by + c = 0$.

- Si $\alpha$ et $\beta$ sont deux réels, l'ensemble d'équation cartésienne $y = \alpha x + \beta$ est une droite (de pente $\alpha$ ). Seules les droites non verticales (c'est-à-dire non dirigées par $\vec{j}$ ) admettent une équation de cette forme.

### Définition par point et vecteur directeur

Soit $A|_{y_A}^{x_A}$ un point, $\vec{u}|_b^a$ un vecteur non nul et $\mathcal{D} = A + \mathrm{Vect}(\vec{u})$.

- Un point $M \big|_{y}^{x}$ appartient à $\mathcal{D}$ si, et seulement s'il existe $\lambda \in \mathbb{R}$ tel que :

$$
\left\{ \begin{array}{l} x = x_{A} + \lambda a \\ y = y_{A} + \lambda b. \end{array} \right.
$$

Le système

$$
\left\{ \begin{array}{l} x = x_{A} + \lambda a \\ y = y_{A} + \lambda b \end{array} \right. \quad \text { avec } \quad \lambda \in \mathbb {R}
$$

est appelé paramétrage de la droite D.

- On peut déterminer une équation cartésienne de la droite $\mathcal{D}$ en utilisant la caractérisation de la colinéarité par le produit mixte.

Un point $M(x,y)$ du plan appartient à la droite D si, et seulement si, les vecteurs $\vec{u}$ et $\overrightarrow{AM}$ sont colinéaires, c'est-à-dire si, et seulement si :

$$
[ \vec {u}, \overrightarrow {A M} ] = 0 \qquad \mathrm{soit} \qquad a (y - y_{A}) - b (x - x_{A}) = 0.
$$

Remarque La droite $A + \text{Vect } \vec{u}$ sépare le plan en deux demi-plans (ouverts) :

$$
\left\{M: [ \vec {u}, \overrightarrow {A M} ] > 0 \right\} \quad \text {et} \quad \left\{M: [ \vec {u}, \overrightarrow {A M} ] < 0 \right\}.
$$

Le premier est l'ensemble des points M tels que $(\vec{u}, \overrightarrow{AM})$ soit une base directe,

Le second est l'ensemble des points M tels que $(\vec{u}, \overrightarrow{AM})$ soit une base indirecte.

![Figure](figures/geometrie-du-plan-1-p9-1.jpg)

<!-- p. 10 -->
### Définition par deux points distincts

Soit $A|_{y_A}^{x_A}$ et $B|_{y_B}^{x_B}$ deux points distincts et $\mathcal{D}$ la droite $(AB)$.

![Figure](figures/geometrie-du-plan-1-p10-1.jpg)

- La droite $\mathcal{D}$ passe par $A$ et admet $\overrightarrow{AB}$ comme vecteur directeur, donc $\mathcal{D} = A + \operatorname{Vect}\overrightarrow{AB}$ et l'on dispose du paramétrage suivant de la droite $\mathcal{D}$ :

$$
\left\{ \begin{array}{l l} x = x_{A} + \lambda (x_{B} - x_{A}) \\ y = y_{A} + \lambda (y_{B} - y_{A}) \end{array} \right. \quad \text { avec } \quad \lambda \in \mathbb {R}.
$$

- Un point $M|_{y}^{x}$ appartient à la droite $(AB)$ si, et seulement si, les vecteurs $\overrightarrow{AM}$ et $\overrightarrow{AB}$ sont colinéaires, c'est-à-dire si, et seulement si :

$$
[ \overrightarrow {A M}, \overrightarrow {A B} ] = 0 \quad \text {soit} \quad (x - x_{A}) (y_{B} - y_{A}) - (y - y_{A}) (x_{B} - x_{A}) = 0.
$$

Ex. 7. Soit a et b deux réels non nuls.

La droite passant par $A\big|_{0}^{a}$ et $B\big|_{b}^{0}$ a pour équation $\frac{x}{a} +\frac{y}{b} = 1$

En effet cette équation est l'équation d'une droite puisque $\left(\frac{1}{a},\frac{1}{b}\right)\neq(0,0)$ et cette droite contient évidement A et B.

### Définition par point et vecteur normal

Soit $A\big|_{y_A}^{x_A}$ un point du plan et $\vec{n}\big|_b^a$ un vecteur non nul.

Notons $\mathcal{D}$ la droite passant par $A$ et de vecteur normal $\vec{n}$.

- Le vecteur $\vec{u}\big|_{a}^{-b}$ est un vecteur non nul orthogonal à $\vec{n}$ puisque $\vec{u} \cdot \vec{n} = 0$, et donc est un vecteur directeur de la droite $\mathcal{D}$. On a donc $\mathcal{D} = A + \text{Vect } \vec{u}$ et l'on dispose du paramétrage suivant :

$$
\left\{ \begin{array}{l} x = x_{A} - \lambda b \\ y = y_{A} + \lambda a \end{array} \right. \quad \text { avec } \quad \lambda \in \mathbb {R}.
$$

- Un point $M|_y^x$ appartient à la droite $\mathcal{D}$ si, et seulement si, les vecteurs $\overrightarrow{AM}$ et $\vec{n}$ sont orthogonaux, c'est-à-dire si, et seulement si :

$$
\overrightarrow {A M} \cdot \vec {n} = 0 \quad \text { soit } \quad a (x - x_{A}) + b (y - y_{A}) = 0.
$$

![Figure](figures/geometrie-du-plan-1-p10-4.jpg)

$\overrightarrow{AB}$

Ex. 8. Soit A et B deux points distincts. La droite passant par le milieu du segment [AB] et orthogonale à $\overrightarrow{AB}$ est la médiatrice du segment [AB]. C'est l'ensemble des points M à égale distance de A et B.

<!-- p. 11 -->
### 2 Lignes de niveaux

Soit $A(x_{A},y_{A})$ un point du plan et $\vec{u}(a,b)$ un vecteur non nul.

Proposition 10

Pour tout $\lambda\in\mathbb{R}$, l'ensemble $\mathcal{D}_{\lambda}$ des points $M$ du plan vérifiant :

$$
\vec {u} \cdot \overrightarrow {A M} = \lambda
$$

est une droite dont $\vec{u}$ est un vecteur normal.

Démonstration. Un point $M(x,y)$ appartient à l'ensemble $D_{\lambda}$ si, et seulement si :

$$
\vec {u} \cdot \overrightarrow {A M} = \lambda \quad \text { soit } \quad a (x - x_{A}) + b (y - y_{A}) = \lambda .
$$

Exo 16.7

Cette équation est de la forme $ax + by + (\cdots) = 0$ donc, d'après la proposition 9 de la page 596, $D_{\lambda}$ est une droite de vecteur normal $\vec{u}$.

### Remarques

- Ayant un vecteur normal en commun, les droites $\mathcal{D}_{\lambda}$ sont parallèles entre elles.

- Si $\lambda_0 \in \mathbb{R}$ est fixé, l'ensemble des points $M$ vérifiant $\vec{u} \cdot \overrightarrow{AM} \geqslant \lambda_0$ est le demi-plan délimité par la droite $\mathcal{D}_{\lambda_0}$ et :

\* contenant le point A si $\lambda_0 < 0$,

\* ne contenant pas le point A si $\lambda_0 > 0$,

![Figure](figures/geometrie-du-plan-1-p11-1.jpg)

\* contenant le point $A + \vec{u}$ si $\lambda_{0} = 0$.

Proposition 11

Pour tout $\lambda\in\mathbb{R}$, l'ensemble $\mathcal{D}_{\lambda}^{\prime}$ des points $M$ du plan vérifiant :

$$
[ \vec {u}, \overrightarrow {A M} ] = \lambda
$$

est une droite dont $\vec{u}$ est un vecteur directeur.

Démonstration. Un point $M(x,y)$ appartient à l'ensemble $\mathcal{D}_{\lambda}'$ si, et seulement si :

$$
[ \vec {u}, \overrightarrow {A M} ] = \lambda \quad \text { soit } \quad - b (x - x_{A}) + a (y - y_{A}) = \lambda .
$$

Cette équation est de la forme $-bx+ay+(\cdots)=0$ donc, d'après la proposition 9 de la page 596, $D_{\lambda}$ est une droite de vecteur normal $\vec{n}\big|_{a}^{-b}$, donc de vecteur directeur $\vec{u}\big|_{b}^{a}$.

### Remarque

Ayant un vecteur directeur en commun, les droites $D_{\lambda}^{\prime}$ sont parallèles entre elles.

<!-- p. 12 -->
### 3 Projection d'un point sur une droite

Soit D une droite et A un point de l'espace. La droite passant par A et perpendiculaire à la droite D intersecte celle-ci en un point H appelé projeté orthogonal du point A sur la droite D.

Pour tout point $M$ de $\mathcal{D}$, les vecteurs $\overrightarrow{AH}$ et $\overrightarrow{HM}$ sont orthogonaux. Donc $AM^{2} = AH^{2} + HM^{2}$ d'après le théorème de Pythagore, ce qui donne $AM^{2} \geqslant AH^{2}$

![Figure](figures/geometrie-du-plan-1-p12-1.jpg)

avec égalité si, et seulement si, M = H. Le point H est donc le point de D le plus proche de A. La distance AH s'appelle distance de A à D et est notée $d(A, \mathcal{D})$. En utilisant les différents modes de définition d'une droite D, on peut expliciter les coordonnées du projeté orthogonal d'un point sur D et donc calculer sa distance à la droite D.

Ex. 9. Soit D la droite d'équation cartésienne $2x + y = 3$ et $A(2,3)$.

Le vecteur $\vec{u}(2,1)$ est normal à la droite $\mathcal{D}$ donc est un vecteur directeur de la perpendiculaire à $\mathcal{D}$ passant par $A$. En notant $H(x_{H},y_{H})$ le projeté orthogonal de $A$ sur $\mathcal{D}$, il existe $\lambda\in\mathbb{R}$ tel que :

$$
x_{H} = 2 + 2 \lambda \quad \text { et } \quad y_{H} = 3 + \lambda .
$$

Le point H appartient à la droite D donc :

$$
2 (2 + 2 \lambda) + (3 + \lambda) = 3 \quad \mathrm {d^{\prime} o\dot {u}} \quad \lambda = -\frac {4}{5},
$$

ce qui donne $x_{H} = \frac{2}{5}$ et $y_{H} = \frac{11}{5}$.

Ex. 10. Calculons la distance du point A à la droite D, c'est-à-dire la longueur AH.

En reprenant le paramétrage précédent, le vecteur $\overrightarrow{AH}$ a pour coordonnées $(2\lambda,\lambda)$ puis :

$$
A H = \sqrt {(2 \lambda)^{2} + \lambda^{2}} = | \lambda | \sqrt {2^{2} + 1^{2}} = \frac {4 \sqrt {5}}{5}.
$$

La proposition qui suit permet de calculer directement la distance d'un point à une droite lorsque l'on dispose d'une équation cartésienne.

Proposition 12

Soit $(a,b)\in\mathbb{R}^{2}\setminus\{(0,0)\}$ et $c\in\mathbb{R}$. Considérons la droite $\mathcal{D}$ d'équation cartésienne $ax+by+c=0$.

Si $A(x_{A},y_{A})$ est un point du plan, alors la distance de $A$ à $\mathcal{D}$ est donnée par :

$$
d (A, \mathcal {D}) = \frac {| a x_{A} + b y_{A} + c |}{\sqrt {a^{2} + b^{2}}}.
$$

.Démonstration page 605.

<!-- p. 13 -->
### Chapitre 16. Géométrie élémentaire du plan

Remarque Soit $D = A + \operatorname{Vect}(\vec{u})$ une droite, M un point du plan et H son projeté orthogonal sur D.

En calculant de deux façons l'aire du parallélogramme $(A, A + \vec{u}, M + \vec{u}, M)$, on obtient l'égalité :

![Figure](figures/geometrie-du-plan-1-p13-1.jpg)

$$
\left| \left[ \vec {u}, \overrightarrow {A M} \right] \right| = \| \vec {u} \| M H,
$$

donc la distance de $M$ à $\mathcal{D}$ est donnée par: $d(A,\mathcal{D}) = \frac{|\vec{[u]},\overrightarrow{AM} |}{||\vec{u}||}$.

Si $\vec{n}|_b^a$ est un vecteur normal à $\mathcal{D}$, le vecteur $\vec{u}|_{-a}^b$ est un vecteur directeur de $\mathcal{D}$ de même norme. En notant $\overrightarrow{AM}|_y^x$, on a :

$$
[ \vec {u}, \overrightarrow {A M} ] = b y + a x = \vec {n} \cdot \overrightarrow {A M}.
$$

Cela donne donc aussi: $d(A,\mathcal{D}) = \frac{|\vec{n}\cdot\overrightarrow{AM}|}{||\vec{n}||}$.

### V Cercles

Dans cette section, le plan est muni d'un repère orthonormé $(O,\vec{i},\vec{j})$.

### 1 Généralités

Définition 7

## L4 p. 17, lignes 952-1000
$$
\begin{array}{r l} & {[ \vec {u}, \lambda \vec {v} + \mu \vec {w} ] = \| \vec {u} \| (\lambda y + \mu y^{\prime})} \\ & {\qquad = \lambda \| \vec {u} \| y + \mu \| \vec {u} \| y^{\prime} = \lambda [ \vec {u}, \vec {v} ] + \mu [ \vec {u}, \vec {w} ].} \end{array}
$$

- Le second point de cette proposition est une conséquence directe de la propriété d'antisymétrie et du premier point.

<!-- p. 18 -->
### Proposition 9

- Commençons par montrer que $\mathcal{D}$ n'est pas l'ensemble vide.

Puisque les réels $a$ et $b$ ne sont pas tous les deux nuls, il existe $(\alpha, \beta) \in \mathbb{R}^2$ tel que $a\alpha + b\beta + c = 0$. En effet, si $a \neq 0$, on peut poser $\beta = 0$ et $\alpha = -\frac{c}{a}$, tandis que si $b \neq 0$, on peut prendre $\alpha = 0$ et $\beta = -\frac{c}{b}$.

Le point A de coordonnées $(\alpha,\beta)$ appartient à l'ensemble D.

- Montrons que $D = A + \operatorname{Vect} \vec{u}$.

\* Soit maintenant $M(x,y)$ un point du plan vérifiant $ax+by+c=0$. Le calcul du produit mixte suivant :

$$
[ \vec {u}, \overrightarrow {A M} ] = -b (y - \beta) - a (x - \alpha) = (a \alpha + b \beta) - (a x + b y) = -c + c = 0
$$

montre que les vecteurs $\overrightarrow{AM}$ et $\vec{u}$ sont colinéaires, donc que M appartient à la droite $A + \operatorname{Vect}\vec{u}$.

\* Réciproquement, si $M(x,y)$ est un point de la droite $A + \text{Vect}(\vec{u})$, alors il existe $\lambda \in \mathbb{R}$ tel que $M = A + \lambda \vec{u}$, ce qui donne $x = \alpha - \lambda b$ et $y = \beta + \lambda a$. On a donc :

$$
a x + b y + c = a (\alpha - \lambda b) + b (\beta + \lambda a) + c = a \alpha + b \beta + c = 0.
$$

En conclusion, D est une droite de vecteur directeur $\vec{u}(-b,a)$ et de vecteur normal $\vec{n}(a,b)$ (puisque $\vec{u}\cdot\vec{n}=0$ ).

Proposition 12 Le vecteur $\vec{n}(a,b)$ est un vecteur normal à la droite $\mathcal{D}$ donc il existe $\lambda\in\mathbb{R}$ tel que $H$ ait pour coordonnées $(x_{A}+\lambda a,y_{A}+\lambda b)$. Le point $H$ appartient à la droite $\mathcal{D}$ donc :

$$
a (x_{A} + \lambda a) + b (y_{A} + \lambda b) + c = 0 \quad \text {puis} \quad \lambda = \frac {-c - a x_{A} - b y_{A}}{a^{2} + b^{2}}.
$$

Ainsi, $AH = |\lambda| \sqrt{a^{2} + b^{2}} = \frac{|ax_{A} + by_{A} + c|}{\sqrt{a^{2} + b^{2}}}$.

Proposition 14 L'unique cercle C de diamètre [AB] est celui de rayon $\frac{AB}{2}$ et dont le centre est le milieu $\Omega$ du segment [AB]. De plus, pour tout point M, on a :

$$
\overrightarrow {M A} \cdot \overrightarrow {M B} = (\overrightarrow {M \Omega} + \overrightarrow {\Omega A}) \cdot (\overrightarrow {M \Omega} + \overrightarrow {\Omega B}) = M \Omega^{2} + \overrightarrow {M \Omega} \cdot (\overrightarrow {\Omega A} + \overrightarrow {\Omega B}) + \overrightarrow {\Omega A} \cdot \overrightarrow {\Omega B}.
$$

Comme $\Omega$ est le milieu du segment $[AB]$, on a $\overrightarrow{\Omega A} + \overrightarrow{\Omega B} = \overrightarrow{0}$ et $\overrightarrow{\Omega A} \cdot \overrightarrow{\Omega B} = -R^2$.

## L5 p. 3, lignes 86-141
Proposition 14.9.— Expression du produit mixte en base orthonormée directe—. Soit $(\vec{e}_{1}, \vec{e}_{2})$ une base orthonormée directe du plan, $\vec{u}$ et $\vec{v}$ des vecteurs tels que $\vec{u} = u_{1} \cdot \vec{e}_{1} + u_{2} \cdot \vec{e}_{2}$ et $\vec{v} = v_{1} \vec{e}_{1} + v_{2} \vec{e}_{2}$. Alors

$\boxed{[\vec{u},\vec{v}]=\left|\begin{array}{cc}u_{1}&v_{1}\\ u_{2}&v_{2}\end{array}\right|=u_{1}\cdot v_{2}-u_{2}\cdot v_{1}}$

### Droites affines du plan

### Définition et caractérisations d'une droite

Définition : Soit A un point du plan et $\vec{u}$ un vecteur non nul du plan. La droite affine D passant par A et de direction $\vec{u}$ est l'ensemble des points M du plan tels que $\overrightarrow{AM}$ et $\vec{u}$ sont colinéaires.
Vocabulaire :

- La direction de $\mathcal{D}$ est l'ensemble $\vec{\mathcal{D}}$ de ses vecteurs $\vec{\mathcal{D}} = \{\overrightarrow{AB}; (A, B) \in \mathcal{D} \times \mathcal{D}\}$.

- Un vecteur non nul de $\vec{D}$ est appelé un vecteur directeur de $D$.

- Le couple $(A; \vec{u})$ est appelé un repère de $\mathcal{D}$. On note $\mathcal{D} = \mathcal{D}(A; \vec{u})$ ou $\mathcal{D} = A + \operatorname{Vect}(\vec{u})$ la droite de repère $(A; \vec{u})$.

Remarque : une droite affine est entièrement et uniquement caractérisée par la donnée d'un point et d'un vecteur directeur ou de deux de ses points ou d'un point et d'un vecteur normal. En exploitant les propriétés essentielles des produits scalaire et mixte, on obtient :

Proposition 14.10.— Soit D la droite passant par A, dirigée par $\vec{u}$, de vecteur normal $\vec{n}$. Pour tout point M du plan, on a

$M\in \mathcal{D}\quad \Longleftrightarrow \quad \overrightarrow{AM}$ et $\vec{u}$ sont colinéaires $\Longleftrightarrow [\overrightarrow{AM},\vec{u}] = 0$ $\Longleftrightarrow \quad \overrightarrow{AM}$ et $\vec{n}$ sont orthogonaux $\Longleftrightarrow \overrightarrow{AM}\cdot \vec{n} = 0.$

### Équations paramétriques

Proposition 14.11.— Équations paramétriques d'une droite du plan —. Dans le plan $\mathbb{R}^2$ muni d'un repère $\mathcal{R}$, une droite $\mathcal{D}$ passant par un point $A(x_A, y_A)$ et dirigée par un vecteur non nul $\vec{u} = (\alpha, \beta)$ est donnée par les équations paramétriques :

$$
\left\{ \begin{array}{l} x = x_{A} + t \cdot \alpha \\ y = y_{A} + t \cdot \beta \end{array} \right., t \in \mathbb {R}.
$$

<!-- p. 4 -->
### Équations cartésiennes

Proposition 14.12.— Équations cartésiennes d'une droite du plan —.
Une droite du plan $\mathbb{R}^2$ muni du repère orthonormé $(O, \vec{i}, \vec{j})$ admet une équation de la forme: $a \cdot x + b \cdot y + c = 0$, avec le vecteur $\vec{n} = (a, b)$ non nul.

![Figure](figures/geometrie-du-plan-2-p4-1.jpg)

Projeté orthogonal d'un point sur une droite

Proposition-Définition 14.13.— Soit D une droite et $M_{0}$ un point du plan. On appelle projeté orthogonal de $M_{0}$ sur D le point H uniquement déterminé par : $\left\{\begin{array}{ll}\bullet&H\text{ est élément de }D;\\ \bullet&\overrightarrow{HM_{0}}\text{ est orthogonal à }D.\end{array}\right.$

Proposition-Définition 14.14.— Soit D une droite du plan, $M_{0}$ un point du plan et H son projeté orthogonal sur la droite D. $M_{0}H$ est la plus courte distance de $M_{0}$ à un point de D. On appelle distance du point $M_{0}$ à D, et on note $d(M_{0},\mathcal{D})$, cette distance :

$$
d (M_{0}, \mathcal {D}) = M_{0} H = \min \{M_{0} M; M \in \mathcal {D} \}
$$

### Cercles

Définition et caractérisations d'un cercle

Définition : Soit Ω un point du plan et $R \geqslant 0$. Le cercle de centre Ω et de rayon R est l'ensemble du plan, noté $\mathcal{C}(\Omega, R)$ défini par $\mathcal{C}(\Omega, R) = \{M \in \mathcal{P} \mid \Omega M = R\}$.

Proposition 14.15.— Caractérisations d'un cercle —. Un cercle C est entièrement et uniquement déterminé par la donnée de son centre et de son rayon ou d'un de ses diamètres [AB] ou encore par trois de ses points.

## L5 p. 4, lignes 164-302
<!-- p. 5 -->
## Méthodes

### Droites

### Comment déterminer un repère d'une droite

☐ Méthode 14.1.— Droite donnée par une équation cartésienne
Soit D la droite d'équation cartésienne $ax + by = c, (a, b) \neq (0, 0)$.

- Une solution particulière de l'équation donne les coordonnées d'un point de $\mathcal{D}$.

- Les vecteurs directeurs de $\mathcal{D}$ sont les vecteurs $\vec{u}\binom{x}{y}$ non nuls, dont les coordonnées vérifient l'équation homogène associée $ax + by = 0$. En particulier, $\vec{u}\binom{-b}{a}$ est un vecteur directeur de $\mathcal{D}$.

Exemple : déterminons un système d'équations paramétriques de la droite d'équation $x + 2y = 5$.

- Le couple $(1,2)$ est solution particulière de l'équation. Donc le point $A(1,2)$ appartient à $\mathcal{D}$.

- L'équation homogène associée est $x + 2y = 0$. Le couple $(2, -1)$ est une solution non nulle de cette équation, par conséquent le vecteur $\vec{u}(2, -1)$ est un vecteur directeur de $\mathcal{D}$.

Mise en œuvre : exercice 14.6.

☐ Méthode 14.2.— Droite donnée par un système d'équations paramétriques
Si $\left\{\begin{array}{r}x=a+\alpha t\\y=b+\beta t\end{array}\right.$ ; $t \in R$ est un système d'équations paramétriques de D. Alors

- Un point de $\mathcal{D}$ est le point $A\binom{a}{b}$.

- Un vecteur directeur de $\mathcal{D}$ est donné par $\vec{u}\begin{pmatrix} \alpha \\ \beta \end{pmatrix}$

### Équations cartésiennes de droites

Méthode 14.3.— Comment déterminer une équation cartésienne de droite
Soit D une droite du plan R² muni du repère orthonormé habituel. Pour déterminer une équation cartésienne de D, on adapte la méthode suivant le mode de définition de D.

▶ Si la droite D est définie par un repère $(A, \vec{u})$, on obtient une équation cartésienne en traduisant en coordonnées $M \in D \iff [\overrightarrow{AM}, \vec{u}] = 0$ ;

▶ Si la droite D est définie par deux points A et B, on obtient une équation cartésienne en traduisant en coordonnées $M \in D \iff [\overrightarrow{AM}, \overrightarrow{AB}] = 0$ ;

▶ Si la droite D est définie par un point A et un vecteur normal $\vec{n}$, on obtient une équation cartésienne en traduisant en coordonnées $M \in D \iff \overrightarrow{AM} \cdot \vec{n} = 0$.

<!-- p. 6 -->
Exemple : déterminons une équation cartésienne de la droite D paramétrée par $\left\{\begin{array}{l}x=1+2t\\y=1+t\end{array}\right.$. Un repère de cette droite est $A\binom{1}{1}\vec{u}\binom{2}{1}$. Par conséquent, une équation cartésienne de $\mathcal{D}(A;\vec{u})$ est

$$
M \binom {x} {y} \in \mathcal {D} \iff [ \overrightarrow {A M}, \vec {u} ] = 0 \iff \left| \begin{array}{cc} x - 1 & 2 \\ y - 1 & 1 \end{array} \right| = 0 \iff x - 2 y = -1
$$

Exemple : déterminons une équation cartésienne de la droite (AB) où $A\binom{1}{-2}$ et $B\binom{2}{1}$.

$$
M \binom {x} {y} \in (A B) \iff [ \overrightarrow {A M}, \overrightarrow {A B} ] = 0 \iff \left| \begin{array}{cc} x - 1 & 1 \\ y + 2 & 3 \end{array} \right| = 0 \iff 3 x - y = 5.
$$

Exemple : déterminons une équation cartésienne de la droite D passant par le point $A\left(\frac{-1}{2}\right)$ et de vecteur normal $\vec{n}\left(\frac{2}{3}\right)$.

$$
M \binom {x} {y} \in \mathcal {D} \iff \overrightarrow {A M} \cdot \vec {n} = 0 \iff \binom {x + 1} {y - 2} \cdot \binom {2} {3} = 0 \iff 2 x + 3 y = 4.
$$

Mise en œuvre : exercice 14.6, exercice 14.7, exercice 14.11, exercice 14.17 et exercice 14.12.

Projection orthogonale et distance d'un point à une droite

☐ Méthode 14.4.— Comment déterminer le projeté orthogonal d'un point

Soit  $M\binom{x_{0}}{y_{0}}$  et D la droite d'équation cartésienne  $ax + by = c$. On note  $H\binom{x_{1}}{y_{1}}$  son projeté orthogonal sur D.

Par définition, H est l'unique point du plan tel que  $\left\{\begin{array}{ll} \bullet & H \in D \\ \bullet & (HM) \perp D\end{array}\right.$.

Pour déterminer ses coordonnées,

☐ On utilise une paramétrisation de la droite (MH), perpendiculaire à D issue de M,

$\left\{\begin{aligned}x_{1}&=x_{0}+at\\ y_{1}&=y_{0}+bt\end{aligned}\right.$

☐ On réinjecte dans l'équation cartésienne de D pour obtenir successivement t puis  $x_{1}$  et  $y_{1}$.

Exemple : déterminons le projeté orthogonal de $M_{0}\binom{a}{b}$ sur la droite $\mathcal{D}$ d'équation $x-2y=1$.

$\boxed{1}$ H appartient à la droite $\Delta$, perpendiculaire à $\mathcal{D}$ passant par $M_0$, il en résulte qu'il existe $t \in \mathbb{R}$

tel que

$$
\left\{ \begin{array}{r c l} x_{H} & = & a + t \\ y_{H} & = & b - 2 t \end{array} \right.
$$

② Comme $(x_{H}, y_{H})$ vérifie en outre l'équation de D, il vient

$$
\begin{array}{l l} & (a + t) - 2 (b - 2 t) = 1 \\ \Longleftrightarrow & 5 t = 1 + 2 b - a \end{array}
$$

Ainsi, $t = \frac{-a + 2b + 1}{5}$. En réinjectant dans l'expression de $x_{H}$ et $y_{H}$, on trouve que H est le point de coordonnées :

<!-- p. 7 -->
$$
\left\{ \begin{array}{r c l} {x_{H}} & = & {\frac {4 a + 2 b + 1}{5}} \\ {y_{H}} & = & {\frac {2 a + 2 b - 2}{5}} \end{array} \right.
$$

Mise en œuvre : exercice 14.14.

Méthode 14.5.— Comment déterminer la distance d'un point à une droite
On sait que $d(M, \mathcal{D}) = MH$, où $H$ est le projeté orthogonal de $M$ sur la droite $\mathcal{D}$. Cependant, il n'est pas nécessaire de déterminer $H$ pour avoir $d(M, \mathcal{D})$. Suivant que vous connaissiez un repère, $(A, \vec{u})$, un point $A$ et un vecteur normal $\vec{n}$, ou bien une équation cartésienne de $\mathcal{D}$, $ax + by = c$, vous pouvez utiliser directement l'une des trois expressions ci-dessous : $\left|\overrightarrow{AM_0}, \vec{u}\right| = \left|\overrightarrow{AM_0} \cdot \vec{n}\right| = |ax_0 + by_0 - c|$

$$
d (M_{0}, \mathcal {D}) = \frac {| [ \overrightarrow {A M_{0}} , \vec {u} ] |}{\| \vec {u} \|} = \frac {| \overrightarrow {A M_{0}} \cdot \vec {n} |}{\| \vec {n} \|} = \frac {| a x_{0} + b y_{0} - c |}{\sqrt {a^{2} + b^{2}}}
$$

Exemple : reprenons l'exemple précédent et déterminons la distance du point $M_{0}$ à D en fonction de a et b. Comme D est donnée par une équation cartésienne, nous utilisons la troisième expression de la distance.

$$
d (M_{0}, \mathcal {D}) = \frac {| a - 2 b - 1 |}{\sqrt {5}}
$$

Mise en œuvre : exercice 14.11 et exercice 14.12.

Lignes de niveau

Méthode 14.6.— Comme déterminer les lignes de niveau de $M \mapsto \vec{u} \cdot \overrightarrow{OM}$ Soit $\vec{u}$ un vecteur non nul du plan. Pour tout $c \in \mathbb{R}$, on note $\mathcal{L}_c = \{M \in \mathcal{P} \mid \vec{u} \cdot \overrightarrow{OM} = c\}$. $\mathcal{L}_c$ est appelée la ligne de niveau $c$ de l'application $M \mapsto \vec{u} \cdot \overrightarrow{OM}$. C'est une droite perpendiculaire à $\vec{u}$. Pour déterminer une équation cartésienne de $\mathcal{L}_c$, il suffit d'expliciter la relation $\vec{u} \cdot \overrightarrow{OM} = c$ en coordonnées cartésiennes. Si $\vec{u}$ a pour coordonnées $(a, b)$, alors

$$
M \binom {x} {y} \in \mathcal {L}_{c} \iff \vec {u} \cdot \overrightarrow {O M} = c \iff \binom {a} {b} \cdot \binom {x} {y} = c \iff a x + b y = c
$$

Méthode 14.7.— Comme déterminer les lignes de niveau de $M \mapsto [\vec{u}, \overrightarrow{OM}]$. Soit $\vec{u}$ un vecteur non nul du plan. Pour tout $c \in \mathbb{R}$, on note $\mathcal{L}_c = \{M \in \mathcal{P} \mid [\vec{u}, \overrightarrow{OM}] = c\}$. $\mathcal{L}_c$ est appelée la ligne de niveau $c$ de l'application $M \mapsto [\vec{u}, \overrightarrow{OM}]$. C'est une droite dirigée par $\vec{u}$. Pour déterminer une équation cartésienne de $\mathcal{L}_c$, il suffit d'expliciter la relation $\vec{u} \cdot \overrightarrow{OM} = c$ en coordonnées cartésiennes. Si $\vec{u}$ a pour coordonnées $(a, b)$, alors

$$
M \binom {x} {y} \in \mathcal {L}_{c} \iff [ \vec {u}, \overrightarrow {O M} ] = c \iff \left| \begin{array}{cc} a & x \\ b & y \end{array} \right| = c \iff a y - b x = c
$$

<!-- p. 8 -->
Méthode 14.8.— Comment reconnaître l'équation cartésienne d'un cercle

Elles sont toutes de la forme :

$x^{2} + y^{2} + a \cdot x + b \cdot y + c = 0,$  avec des réels a, b et c.

## L5 p. 8, lignes 336-362
\begin{array}{r l} M \binom {x} {y} \in \mathcal {C} & \Longleftrightarrow \overrightarrow {M A} \cdot \overrightarrow {M B} = 0 \Longleftrightarrow \binom {x - x_{A}} {y - y_{A}} \cdot \binom {x - x_{B}} {y - y_{B}} = 0 \\ & \Longleftrightarrow (x - x_{A}) (x - x_{B}) + (y - y_{A}) (y - y_{B}) = 0 \Longleftrightarrow x (x - 2) + (y - 1) (y - 3) = 0 \\ & \Longleftrightarrow x^{2} + y^{2} - 2 x - 4 y + 3 = 0 \end{array}
$$

Mise en œuvre : exercice 14.16, exercice 14.18.

<!-- p. 9 -->
### Problèmes d'incidences

### Positions relatives de droites et droites

Soit $\mathcal{D}$ et $\mathcal{D}'$ deux droites définies respectivement par $(E)$ $ax + by = c$ et $(E')$ $a'x + b'y = c'$.

Les droites $\mathcal{D}$ et $\mathcal{D}'$ sont parallèles si et seulement si leurs vecteurs directeurs sont colinéaires, ou, ce qui revient au même leurs vecteurs normaux le sont. Ainsi :

$\mathcal{D}$ et $\mathcal{D}'$ sont parallèles si et seulement si $\left| \begin{array}{cc}a & a'\end{array} \right| = 0$

Lorsque $\mathcal{D}$ et $\mathcal{D}'$ ne sont pas parallèles, elles s'intersectent en un point unique. Ses coordonnées vérifient le système $\left\{\begin{array}{rcl}ax+by&= &c\\ a'x+b'y&= &c\end{array}\right.$

Remarque : lorsqu'on connaît une paramétrisation de $\mathcal{D}'$ : $\left\{\begin{array}{rcl}x & = & a + \alpha t \\ y & = & b + \beta t\end{array}\right.$, on peut remplacer directement $x$ et $y$ dans l'équation de $\mathcal{D}$ pour en déduire la valeur du paramètre $t$ et donc les coordonnées du point d'intesection.

### Positions relatives de cercles et droites

☐ Méthode 14.10.— Comment déterminer  $C \cap D$

Soit  $C(\Omega, R)$  un cercle de centre  $\Omega$  et de rayon R, puis une droite D dans le plan. Pour déterminer l'intersection  $C \cap D$

☐ Déterminer la distance de  $\Omega$  à D.

## L6 p. 7, lignes 324-364
Soient $\vec{u}$ et $\vec{v}$ deux vecteurs d'affixes respectives z et $z'$, alors :

$$
\det (\vec {u}, \vec {v}) = \operatorname{Im} \left(\overline {{z}} \times z^{\prime}\right).
$$

### 4 Droites

Proposition 15.14 (Équation cartésienne d'une droite).

(i) Toute droite du plan admet une équation cartésienne (EC) du type :

$$
a x + b y + c = 0 \quad o u a, b, c \in \mathbf {R} \quad a v e c (a, b) \neq (0, 0).
$$

(ii) Réciproquement, toute équation du type $ax + by + c = 0$ avec $(a, b) \neq (0, 0)$ définit une droite.

Proposition 15.15 (Vecteur directeur et vecteur normal).

La droite d'équation $ax + by + c = 0$ avec $(a, b) \neq (0, 0)$ admet le vecteur $\vec{u}$ de coordonnées $\binom{-b}{a}$ pour vecteur directeur et le vecteur $\vec{n}$ de coordonnées $\binom{a}{b}$ pour vecteur normal.

Proposition 15.16 (Paramétrage d'une droite).

La droite D passant par le point $A(x_{A},y_{A})$ et dirigée par le vecteur $\vec{u}\binom{x_{u}}{y_{u}}$ admet pour représentation paramétrique (RP):

$$
\left\{ \begin{array}{l l} x = x_{A} + t x_{u} \\ y = y_{A} + t y_{u} \end{array} \right., t \in \mathbf {R}.
$$

Définition 15.8 (Distance d'un point à une droite).

La distance du point $M_{0}$ à une droite D est la distance entre le point $M_{0}$ et son projeté orthogonal H sur la droite D.

<!-- p. 8 -->
### 5 Cercles

Définition 15.9 (Cercle).

Soient $\Omega$ un point du plan et $R$ un réel strictement positif. On appelle cercle de centre $\Omega$ et de rayon $R$, l'ensemble des points $M$ du plan tels que $\Omega M = R$.

## L6 p. 11, lignes 494-779
### Exemple 15.2

Déterminer des coordonnées cartésiennes d'un point M de coordonnées polaires $\left[r=1,\theta=\frac{2\pi}{3}\right]$.

### Solution :

On obtient immédiatement $x = 1 \times \cos\left(\frac{2\pi}{3}\right) = -\frac{1}{2}$ et $y = 1 \times \sin\frac{2\pi}{3} = \frac{\sqrt{3}}{2}$.

### Méthode 2 : Savoir caractériser une droite

### Une droite D est déterminée :

(i) Soit par la donnée de deux points distincts $A$ et $B$. La droite $\mathcal{D}$ est donc l'ensemble des points $M$ tels que les points $A, M, B$ sont alignés :

$$
M \in \mathcal {D} \iff \det (\overrightarrow {A M}, \overrightarrow {A B}) = 0.
$$

(ii) Soit par la donnée d'un point $A$ et d'un vecteur directeur $\vec{u} \neq \vec{0}$. La droite $\mathcal{D}$ est donc l'ensemble des points $M$ tels que les vecteurs $\overrightarrow{AM}$ sont colinéaires au vecteur $\vec{u}$ :

$$
M \in \mathcal {D} \iff \det (\overrightarrow {A M}, \vec {u}) = 0.
$$

On note $\mathcal{D} = A + \mathbf{R}\vec{u}$.

(iii) Soit par la donnée d'un point $A$ et d'un vecteur orthogonal $\vec{n} \neq \vec{0}$. La droite $\mathcal{D}$ est donc l'ensemble des points $M$ tels que les vecteurs $\overrightarrow{AM}$ sont orthogonaux au vecteur $\vec{n}$ :

$$
M \in \mathcal {D} \iff \overrightarrow {A M} \cdot \vec {n} = 0.
$$

### Exemple 15.3

Déterminer pour chacune des droites suivantes une équation cartésienne :

1/ D passant par A(2,3) et B(-1,4).

2/ D passant par A(2,1) et dirigée par $\vec{u}\begin{pmatrix}-3\\-1\end{pmatrix}$.

3/ D passant par A(2,1) et orthogonale à l'axe des ordonnées.

Solution :

1/ La D passant par $A(2,3)$ et $B(-1,4)$ admet pour équation cartésienne :

$$
\det (\overrightarrow {A M}, \overrightarrow {A B}) = 0 \iff \left| \begin{array}{cc} x - 2 & -3 \\ y - 3 & 1 \end{array} \right| = 0 \iff x + 3 y - 11 = 0.
$$

2/ la droite D passant par $A(2,1)$ et dirigée par $\vec{u}\begin{pmatrix}-3\\-1\end{pmatrix}$ admet pour équation cartésienne :

$$
\det (\overrightarrow {A M}, \vec {u}) = 0 \iff \left| \begin{array}{l l} x - 2 & -3 \\ y - 1 & -1 \end{array} \right| = 0 \iff - x + 3 y - 1 = 0.
$$

<!-- p. 12 -->
3/ La D passant par $A(2,1)$ et orthogonale à l'axe des ordonnées admet pour équation cartésienne :

$$
\overrightarrow {A M} \cdot \overrightarrow {j} = 0 \iff (x - 2) \times 0 + (y - 1) \times 1 = 0 \iff y - 1 = 0.
$$

### Méthode 3 : Savoir trouver les positions relatives de deux droites

Soient $\mathcal{D}$ la droite d'équation $ax + by + c = 0$ avec $(a,b)\neq (0,0)$, et

$D'$ la droite d'équation $a'x + b'y + c' = 0$ avec $(a', b') \neq (0, 0)$.

Notons leurs vecteurs normaux respectifs $\vec{n}\binom{a}{b}$ et $\vec{n}'\binom{a'}{b'}$ :

$$
\mathcal {D} / / \mathcal {D}^{\prime} \iff \det (\vec {n}, \vec {n}^{\prime}) = \left| \begin{array}{cc} a & a^{\prime} \\ b & b^{\prime} \end{array} \right| = a b^{\prime} - b a^{\prime} = 0
$$

(les vecteurs normaux sont colinéaires).

$$
(i i) \mathcal {D} \bot \mathcal {D}^{\prime} \iff \vec {n} \cdot \vec {n}^{\prime} = a a^{\prime} + b b^{\prime} = 0
$$

(les vecteurs normaux sont orthogonaux).

### Remarque.

Deux droites D et $D'$ sont sécantes si, et seulement si, $ab' - ba' \neq 0$.

Dans ce cas, les coordonnées de leur point d'intersection sont solutions du système de

Cramer $\left\{ \begin{array}{l}ax + by = -c\\ a^{\prime}x + b^{\prime}y = -c^{\prime} \end{array} \right.$

### Exemple 15.4

Déterminer si les droites suivantes sont confondues, parallèles ou perpendiculaires :
1/ $D_{1}:3x+5y-2=0$ et $D_{2}:-5x+3y+1=0$.
2/ $D_{1}:x-y-2=0$ et $D_{2}:-2x+2y+3=0$.

### Solution :

1/ Les droites $D_{1}:3x+5y-2=0$ et $D_{2}:-5x+3y+1=0$ sont perpendiculaires car leurs vecteurs normaux respectifs $\vec{n}_{1}$ et $\vec{n}_{2}$ sont orthogonaux puisqu'ils vérifient :

$$
\vec {n}_{1} \cdot \vec {n}_{2} = \binom {3} {5}. \binom {-5} {3} = 0.
$$

2/ Les droites $D_{1}: x - y - 2 = 0$ et $D_{2}: -2x + 2y + 3 = 0$ sont strictement parallèles car leurs vecteurs normaux respectifs $\vec{n}_{1}$ et $\vec{n}_{2}$ vérifient :

$$
\det (\vec {n}_{1}, \vec {n}_{2}) = \left| \begin{array}{cc} 1 & -2 \\ -1 & 2 \end{array} \right| = 0, \text { mais } A (2, 0) \in \mathcal {D}_{1} \text { et } A (2, 0) \notin \mathcal {D}_{2}.
$$

<!-- p. 13 -->

### Méthode 4 : Savoir déterminer le projeté orthogonal d'un point

Pour déterminer le projeté orthogonal d'un point $M_0$ sur une droite $\mathcal{D}$ dirigée par $\vec{u}$ (resp. de vecteur normal $\vec{n}$ ), on cherche un point $H$ qui vérifie les conditions suivantes :

- $H\in\mathcal{D}$ ;

$$
\begin{array}{r l} {\sum} & {\hookrightarrow \overrightarrow {M_{0} H} \bot \vec {u} (\mathrm{resp.} \overrightarrow {M_{0} H} / / \vec {n}).} \end{array}
$$

![Figure](figures/geometrie-du-plan-4-p13-3.jpg)

Remarque.

La deuxième condition se traduit par $\overrightarrow{M_{0}H}\cdot\vec{u}=0$ (resp. det( $\overrightarrow{M_{0}H}$, $\vec{n}$ ) = 0).

### Exemple 15.5

Déterminer les coordonnées du projeté orthogonal du point $A(1,0)$ sur la droite $\mathcal{D}:x-y=0$.

### Solution :

Les coordonnées $(x_{H}, y_{H})$ du projeté orthogonal H du point $A(1,0)$ sur la droite D : x - y = 0 sont déterminées par :

$$
\left\{ \begin{array}{l l} x_{H} - y_{H} = 0 \\ \det (\overrightarrow {A H}, \vec {n}) = \left| \begin{array}{cc} x_{H} - 1 & 1 \\ y_{H} & -1 \end{array} \right| = -x_{H} + 1 - y_{H} = 0 \end{array} \right. \iff x_{H} = y_{H} = \frac {1}{2}.
$$

Méthode 5 : Savoir calculer la distance d'un point à une droite
Pour déterminer la distance d'un point $M_0$ à une droite $\mathcal{D}$ passant par $A$ et dirigée par $\vec{u}$ (resp. de vecteur normal $\vec{n}$ ) ou connaissant son équation cartésienne $ax + by + c = 0$, on utilise l'une des relations suivantes :

$$
d (M_{0}, \mathcal {D}) = \frac {\left| \det (\overrightarrow {A M_{0}} , \vec {u}) \right|}{\| \vec {u} \|} = \frac {| \overrightarrow {A M_{0}} \cdot \vec {n} |}{\| \vec {n} \|} = \frac {| a x_{0} + b y_{0} + c |}{\sqrt {a^{2} + b^{2}}}.
$$

### Exemple 15.6

Calculer la distance du point $M_{0}(1,2)$ à la droite D: $3x + 4y - 2 = 0$.

### Solution :

Nous allons utiliser trois méthodes pour déterminer cette distance.

### Méthode 1

En remarquant que la droite D passe par $A(2,-1)$ et qu'elle est dirigée par $\vec{u}\binom{-4}{3}$, on obtient :

$$
d (M_{0}, \mathcal {D}) = \frac {\left| \det (\overrightarrow {A M_{0}} , \vec {u}) \right|}{\| \vec {u} \|} = \frac {\left| \begin{array}{cc} - 1 & -4 \\ 3 & 3 \end{array} \right|}{\sqrt {(-4)^{2} + 3^{2}}} = \frac {9}{5}.
$$

<!-- p. 14 -->
### Méthode 2

En remarquant que la droite $\mathcal{D}$ passe par $A(2,-1)$ et qu'elle admet pour vecteur normal $\vec{n}\binom{3}{4}$, on obtient :

$$
d (M_{0}, \mathcal {D}) = \frac {| \overrightarrow {A M_{0}} \cdot \overrightarrow {n} |}{\| \overrightarrow {n} \|} = \frac {\left| \binom {-1} {3} \cdot \binom {3} {4} \right|}{\sqrt {3^{2} + 4^{2}}} = \frac {9}{5}.
$$

### Méthode 3

En utilisant l'équation cartésienne de la droite D, on trouve immédiatement :

$$
d (M_{0}, \mathcal {D}) = \frac {| 3 \times 1 + 4 \times 2 - 2 |}{\sqrt {3^{2} + 4^{2}}} = \frac {9}{5}.
$$

- Méthode 6 : Savoir passer d'une RP à une EC et inversement
Soit D une droite dont on connaît une équation cartésienne (EC) : $ax+by+c=0$ ou une représentation paramétrique (RP) :

$$
M \in \mathcal {D} \iff M = A + t \vec {u} \text { où } t \in \mathbf {R}.
$$

- Pour passer d'une EC à une RP, on détermine son vecteur directeur $\vec{u}\begin{pmatrix} -b \\ a \end{pmatrix}$ puis un point arbitraire $A(x_A, y_A)$ de $\mathcal{D}$ c'est-à-dire dont les coordonnées vérifient $ax_A + by_A + c = 0$, et on obtient $\mathcal{D} = A + \mathbf{R} \vec{u}$.

- Pour passer d'une RP à une EC, on détermine son vecteur directeur $\vec{u}\begin{pmatrix} x_u \\ y_u \end{pmatrix}$ et un point $A$ de la droite, alors une EC de $\mathcal{D}$ est de la forme $\det(\overrightarrow{AM}, \vec{u})$ où $M$ est un point de la droite $\mathcal{D}$ de coordonnées $(x, y)$.

### Remarques.

On peut aussi utiliser les méthodes rapides suivantes :

- pour passer d'une RP à une EC, on élimine le paramètre $t$ entre les deux équations;
- pour passer d'une EC à une RP, on pose $x = t$ ou $y = t$ et on exprime l'autre variable en fonction de $t$ si la droite n'est pas parallèle à l'un des axes des coordonnées.

### Exemple 15.7

Déterminer une représentation paramétrique des droites suivantes :

$$
1 / \mathcal {D}_{1}: 3 x + y - 2 = 0;
$$

$$
2 / \mathcal {D}_{2}: y - 1 = 0.
$$

### Solution :

Nous allons traiter chacun des deux exemples avec des méthodes différentes.

$$
1 / \mathcal {D}_{1}: 3 x + y - 2 = 0.
$$

<!-- p. 15 -->
### Méthode 1

La droite $D_{1}$ admet pour vecteur directeur $\vec{u}\begin{pmatrix}-1\\3\end{pmatrix}$ et passe par le point $A(0,2)$, donc elle est caractérisée par la RP suivante :

$$
\left\{ \begin{array}{l} x = -t \\ y = 2 + 3 t \end{array} \right., t \in \mathbf {R}.
$$

### Méthode 2

En posant $x = t$, on obtient $y = 2 - 3t$, d'où la RP suivante (équivalente à la première):

$$
\left\{ \begin{array}{l} x = t \\ y = 2 - 3 t \end{array} \right., t \in \mathbf {R}.
$$

2/ $\mathcal{D}_2:y - 1 = 0$

### Méthode 1

La droite $D_{2}$ admet pour vecteur directeur $\vec{u}\begin{pmatrix}1\\0\end{pmatrix}$ et passe par le point $A(0,1)$, donc elle est caractérisée par la RP suivante :

$$
\left\{ \begin{array}{l} x = t \\ y = 1 \end{array} \right., t \in \mathbf {R}.
$$

Méthode 2

En posant x = t, puisque l'on a y = 1, on obtient immédiatement la même RP que précédemment.

√ On ne pouvait pas ici poser y = t puisque notre droite est parallèle à l'axe des abscisses.

### Exemple 15.8

Déterminer une équation cartésienne de la droite $\mathcal{D}:\left\{\begin{array}{l}x=3+4t\\y=2-t\end{array}\right.$, $t\in\mathbf{R}$.

Solution :

Méthode 1

Le vecteur $\vec{u}\binom{4}{-1}$ étant un vecteur directeur de $\mathcal{D}$ et $A(3,2)$ étant un point de $\mathcal{D}$, une EC de $\mathcal{D}$ est de la forme :

$$
\det (\overrightarrow {A M}, \vec {u}) = \left| \begin{array}{cc} x - 3 & 4 \\ y - 2 & -1 \end{array} \right| = 0 \iff x + 4 y - 11 = 0.
$$

### Méthode 2

On va éliminer le paramètre t entre les deux équations en remarquant que t = 2 - y, ce qui nous donne alors :

$$
x = 3 + 4 (2 - y) \iff x + 4 y - 11 = 0.
$$

<!-- p. 16 -->
- Méthode 7 : Savoir déterminer les positions relatives d'une droite et d'un cercle

Cette méthode consiste à donner la position relative d'une droite par rapport à un cercle grâce à la distance du centre du cercle à la droite étudiée.
Soient C un cercle de centre Ω et de rayon R, et D une droite du plan.

(i) Si $d(\Omega, \mathcal{D}) = R$, alors $\mathcal{D}$ coupe $\mathcal{C}$ en un seul point $M$, on dit que $\mathcal{D}$ est tangente à $\mathcal{C}$ en $M$ ;

## L7 p. 6, lignes 272-302
<!-- p. 7 -->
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

### 1. Définitions géométriques

### 1. 1. Définition par les angles

## L7 p. 19, lignes 1080-1253
Utilisation

L'utilisation du produit scalaire permet de trouver l'équation cartésienne de la sphère dont on connaît le diamètre.

Définition : Boule

### 2. Droites dans le plan

2.1. Définition

Définition : Vecteur normal à une droite

Soit D une droite du plan. Le vecteur non nul $\vec{n}$ est un vecteur normal de D s'il est orthogonal à un vecteur de D.

Conséquence

Soit $\mathcal{D}$ une droite du plan, $\vec{n}$ un vecteur normal à $\mathcal{D}$ et $A$ un point de $\mathcal{D}$.

$$
M \in \mathfrak {D} \Leftrightarrow \overrightarrow {A M}. \vec {n} = 0.
$$

Définition : Droite vectorielle

$$
\operatorname{Vect} (\vec {u}) = \{\lambda \vec {u} / \lambda \in \mathbb {R} \}
$$

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p19-4.jpg)

Soit $\vec{u}$ un vecteur non nul. On appelle droite vectorielle engendrée par $\vec{u}$ et on note $\mathrm{Vect}(\vec{u})$ l'ensemble des vecteurs colinéaires à $\vec{u}$. Autrement dit, $\mathrm{Vect}(\vec{u})=\{\lambda\vec{u}\ /\ \lambda\in\mathbb{R}\}$.

<!-- p. 20 -->
Dans un repère quelconque, toute droite admet un système d'équations paramétriques de la forme  $\left\{\begin{aligned}x&=x_{A}+k\alpha\\ y&=y_{A}+k\beta\end{aligned}\right.$  avec  $k\in R$.

Ce système s'appelle aussi représentation paramétrique de la droite.

On parle alors d'une paramétrisation de la droite.

Définition : Droite affine

Une droite du plan (aussi appelée droite affine) peut être définie par :

- Un point A et un vecteur directeur  $\vec{u}$  non nul. On la notera  $A + \text{Vect}(\vec{u})$.

- Deux points distincts A et B. On la notera  $A + \text{Vect}(\overrightarrow{AB})$.

- Un point A et un vecteur normal  $\vec{n}$.

Remarque : Quand on demande de « déterminer une droite du plan », on attend : soit deux points distincts, soit un point et un vecteur directeur, soit un point et un vecteur normal. On peut aussi attendre une équation cartésienne ou une représentation paramétrique.

```txt
Définition : Médiatrice d'un segment
Soit A et B deux points distincts du plan.
On appelle médiatrice du segment [AB] l'ensemble des points équidistants à A et à B.
```

```txt
Théorème : Médiatrice d'un segment
Soit A et B deux points distincts du plan.
La médiatrice du segment [AB] est la droite passant par le milieu de [AB] et perpendiculaire à (AB).
```

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p20-1.jpg)

### 2. 2. Équations paramétriques

Soit un repère quelconque $(O; \vec{i}, \vec{j})$ du plan P.

Soit $\mathfrak{D}$ la droite passant par $A(x_A; y_A)$ et de vecteur directeur $\vec{u}\binom{\alpha}{\beta} \neq \vec{0}$. On la note $\mathfrak{D} = A + \operatorname{Vect}(\vec{u})$. Soit $M(x; y) \in \mathfrak{P}$. Caractérisons les points de la droite $\mathfrak{D}$.

$M \in \mathfrak{D} \Leftrightarrow \overrightarrow{AM}$ et $\vec{u}$ colinéaires $\Leftrightarrow \exists k \in \mathbb{R}$, $\overrightarrow{AM} = k.\vec{u} \Leftrightarrow \exists k \in \mathbb{R}$, $\left\{ \begin{array}{l} x = x_A + k\alpha \\ y = y_A + k\beta. \end{array} \right.$

### Théorème : Équations paramétriques d'une droite

Reciproque

Soit (α ; β) ≠ (0 ; 0).

Dans un repère quelconque, l'ensemble des points M(x ; y) vérifiant : {x = x_A + kα / y = y_A + kβ avec k ∈ ℝ est une droite.

Cette droite passe par le point A(x_A ; y_A) et a pour vecteur directeur $\vec{u}\binom{\alpha}{\beta}$.

### 2. 3. Équation cartésienne de droite

Regardons ce que l'on peut faire, à partir d'une représentation paramétrique d'une droite, selon la nature du repère dans lequel on se place !

### 2. 3. 1. Dans un repère quelconque

Théorème : Équation cartésienne d'une droite

Dans un repère quelconque, toute droite du plan admet une équation cartésienne de la forme  $ax + by + c = 0$.

Remarque : Si on donne une droite dans le plan, on peut arguer de l'existence de trois réels $a$, $b$ et $c$ avec $(a; b) \neq (0; 0)$ tels que : une équation cartésienne de la droite est $ax + by + c = 0$.

Conséquence : Équation cartésienne d'une droite

Dans un repère quelconque, toute droite de vecteur directeur  $\vec{u}\binom{a}{b}$  avec  $(a;b)\neq(0;0)$  admet une équation cartésienne de la forme :  $bx - ay + c = 0$.

Remarque : Toute droite passant par l'origine a une équation cartésienne de la forme $ax + by = 0$.

<!-- p. 21 -->
Réciproque

Dans un repère quelconque, l'ensemble des points  $M(x; y)$  vérifiant :  $ax + by + c = 0$  avec  $(a; b) \neq (0; 0)$  est une droite. Elle a pour vecteur directeur  $\vec{u}\begin{pmatrix}-b\\a\end{pmatrix}$.

Remarque : Toute équation de la forme $ax + by = 0$ avec $(a; b) \neq (0; 0)$ est celle d'une droite passant par l'origine.

### 2. 3. 2. Dans un repère orthonormal

Dans un repère orthonormal, toute droite de vecteur normal non  $\text{nul}\vec{n}\binom{a}{b}$  a une équation cartésienne de la forme  $ax + by + c = 0$.

Autrement dit, en prenant une droite D dont on connaît un vecteur normal non  $\text{nul}\vec{n}\binom{a}{b}$, on peut déduire l'existence d'un réel c tel qu'une équation cartésienne de D est  $ax + by + c = 0$.

Réciproque

Dans un repère orthonormal, l'ensemble des points $M(x; y)$ vérifiant : $ax + by + c = 0$ avec $(a; b) \neq (0; 0)$ est une droite dont un vecteur normal est $\vec{n}\begin{pmatrix} a \\ b \end{pmatrix}$.

Soit A et B deux points distincts du plan. Soit I le milieu du segment [AB]. La médiatrice du segment [AB] est l'ensemble des points M du plan tel que :  $\overrightarrow{IM}.\overrightarrow{AB}=0$.

Définition : Tangente à un cercle

Soit $\mathcal{C}$ un cercle de centre $\Omega$ et de rayon $R > 0$. Soit $A$ un point de $\mathcal{C}$. La tangente au cercle $\mathcal{C}$ en $A$ est la droite passant par $A$ et perpendiculaire à $(\Omega A)$.

Théorème : Tangente à un cercle

Soit C un cercle de centre Ω et de rayon R > 0. Soit A un point de C.

Soit M un point du plan.

$M \in C \Leftrightarrow \overrightarrow{AM}. \overrightarrow{A\Omega} = 0.$

### 2. 3. 3. Dans un repère orthonormal direct

Méthode

Dans un repère orthonormal direct, pour déterminer une équation cartésienne d'une droite définie par un point A et de vecteur directeur  $\vec{u}$, on écrit l'équation :  $[\overrightarrow{AM};\vec{u}]=0$.

### 2. 4. Déterminant de deux vecteurs du plan (Hors programme)

Rappels

- Deux vecteurs non nuls $\vec{u}$ et $\vec{v}$ sont colinéaires $\underline{\mathbf{ssi}}[\vec{u};\vec{v}]=0$.

- Dans un repère orthonormal direct, si $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$, alors $[\vec{u}; \vec{v}] = \begin{vmatrix} x & x' \\ y & y' \end{vmatrix}$.

Le déterminant des composantes des deux vecteurs du plan $\vec{u}\begin{pmatrix} x \\ y \end{pmatrix}$ et $\vec{v}\begin{pmatrix} x' \\ y' \end{pmatrix}$ dans une base orthonormale directe NE DÉPEND PAS DE LA base orthonormale directe choisie.

On note : Det($\vec{u}$ ; $\vec{v}$) = $\begin{vmatrix} x & x' \\ y & y' \end{vmatrix}$.

En résumé, on doit pourvoir passer à partir de l'une des définitions d'une droite à l'ensemble des renseignements suivants : coordonnées de deux points, vecteur directeur, vecteur normal, représentation paramétrique, équation cartésienne.

<!-- p. 22 -->
### 2.5. Régionnement du plan

Théorème et méthode

Soit trois réels $a, b$ et $c$ tels que $(a; b) \neq (0; 0)$.

Dans un repère quelconque, l'ensemble des points $M(x; y)$ qui vérifient $ax + by + c \geq 0$ est un demi-plan de frontière la droite $\mathfrak{D}$ d'équation $ax + by + c = 0$.

Pour déterminer celui des deux demi-plans qui convient, on choisit un point $A$ qui n'appartient pas à la frontière (si possible l'origine du repère), et on vérifie si ses coordonnées vérifient ou non l'inéquation.

Si les coordonnées de ce point $A$ vérifient l'inéquation, alors le demi-plan est celui de frontière $\mathfrak{D}$ contenant le point $A$.

Sinon, il s'agit du demi-plan de frontière $\mathfrak{D}$ ne contenant pas le point $A$.

### 3. Plan dans l'espace

3. 1. Définitions

Définition : Vecteur normal à un plan

Soit $\mathcal{P}$ un plan de l'espace. Le vecteur non nul $\vec{n}$ est un vecteur normal de $\mathcal{P}$ s'il est orthogonal à deux vecteurs non colinéaires de $\mathcal{P}$.

## L7 p. 26, lignes 1516-1558
Dans un repère quelconque, l'ensemble des points $M(x; y; z)$ vérifiant: $\begin{cases} x = x_A + k\alpha \\ y = y_A + k\beta \text{ avec } k \in \mathbb{R} \text{ est une droite.} \\ z = z_A + k\gamma \end{cases}$

Elle passe par $A(x_A; y_A; z_A)$ et a pour vecteur directeur $\vec{u}\begin{pmatrix} \alpha \\ \beta \\ \gamma \end{pmatrix}$.

### 5. Projection d'un point

5. 1. Dans le plan sur une droite

Définition : Distance d'un point à une droite

La distance d'un point M à une droite D est la plus petite longueur entre M et tout point de D.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p26-1.jpg)

Théorème : Distance d'un point à une droite

La distance d'un point $M$ à une droite $\mathfrak{D}$ est la longueur $MH$ où $H$ est le projeté orthogonal de $M$ sur $\mathfrak{D}$.

Il est cependant possible d'apprendre par cœur les formules suivantes :

Théorème : Distance d'un point à une droite

Dans un repère orthonormal du plan $\mathcal{P}$, on considère la droite $\mathcal{D}$ d'équation cartésienne $ax + by + c = 0$ avec $(a; b) \neq (0; 0)$, le point $M(x_0; y_0)$ et $A$ un point quelconque de $\mathcal{D}$. Soit $\vec{u}$ un vecteur directeur de $\mathcal{D}$ et $\vec{n}$ un vecteur normal de $\mathcal{D}$. Alors la distance de $M$ à $\mathcal{D}$ est : $d(M; \mathcal{D}) = \frac{|\vec{n}.\overrightarrow{MA}|}{\|\vec{n}\|} = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$.

Conséquence

Soit $A$ un point quelconque de $\mathfrak{D}$. Le projeté orthogonal $H$ de $M$ sur $\mathfrak{D}$ est défini par :

$\overrightarrow{MH} = \frac{\vec{n}. \overrightarrow{MA}}{\left\|\vec{n}\right\|^2} \vec{n}$ ou encore $\overrightarrow{AH} = \frac{\vec{u}. \overrightarrow{AM}}{\left\|\vec{u}\right\|^2} \vec{u}$.

Cela permet de déterminer les coordonnées de H si besoin.

Remarque : • Si le vecteur normal $\vec{n}$ à D est unitaire, alors $\overrightarrow{MH} = \vec{n}. \overrightarrow{MA}$.

- Si le vecteur directeur $\vec{u}$ de $\mathcal{D}$ est unitaire, alors $\overrightarrow{AH} = \vec{u}.\overrightarrow{AM}$.

### 5.2. Dans l'espace sur un plan

Définition : Distance d'un point à un plan

La distance d'un point M à un plan P est la plus petite longueur entre M et tout point de P.

Définition équivalente : Distance d'un point à un plan

## L7 p. 26, lignes 1569-1585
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
