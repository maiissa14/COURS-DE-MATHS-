# Dossier de la partie IV

## Plan

I. Vecteurs et repérage dans le plan
II. Produit scalaire et produit mixte dans le plan
III. Droites du plan
IV. Cercles et transformations vectorielles du plan
  A. Cercles
    1. Définition et données déterminant un cercle
    2. Équations et paramétrage
    3. Droite et cercle, tangente
    4. Intersection de deux cercles
  B. Transformations vectorielles du plan
    1. Rotations
    2. Symétries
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
| IV | cercle | $\mathcal{C}(\Omega,R)$ | $C$ |
| IV | centre d'un cercle | $\Omega(x_\Omega,y_\Omega)$ | $(a,b)$ (L4), $A$ (L5) |
| IV | angle du paramétrage d'un cercle | $t$ | $\theta$ (L4, L5) |
| IV | rotation vectorielle du plan | $r$ | |
| IV | symétrie vectorielle du plan | $s$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | | Écrire « orthonormé » (et non « orthonormal »), virgules et non points-virgules dans les couples, bases et produits mixtes. |
| D2 | toutes | | Une équation cartésienne s'écrit toujours avec second membre nul : ax + by + c = 0. Les exemples de L5 (ax + by = c) gardent leurs résultats, réécrits sous cette forme si l'énoncé général est utilisé ; dans les formules de L5, remplacer c par -c. |
| D6 | toutes | | Dans le plan les angles sont orientés, modulo 2π. Dans l'espace ils ne le sont pas et sont pris dans [0, π], donc leur sinus est positif ou nul. |
| D21 | IV, IX | R137,R359 | Rayon strictement positif (L1, L3, L4, L6). Pour R = 0 (L2, L5, L7) l'ensemble est réduit au centre : le dire dans une remarque. |
| D22 | IV | R146,R147,R148 | Pour ne pas donner deux sens à a et b, écrire la forme développée x² + y² + ax + by + c = 0 (L5, L7) : centre (-a/2, -b/2) et second membre (a² + b²)/4 - c. Même choix pour la sphère avec a, b, c, d. |
| D23 | IV | R149 | Calcul juste : (x - 1/2)² + (y - 1/2)² = 1/2 ; cercle de centre (1/2, 1/2) et de rayon racine de 2 sur 2. Vérification : le cercle passe par l'origine. |
| D24 | IV | R155 | L7 l1210 : lire « M appartient à la tangente en A », et non « M appartient au cercle ». |
| D25 | IV | R161,R158 | Supposer les centres distincts ; les cercles concentriques sont traités avant. |
| D26 | IV | R156 | L6 l805 : lire (x - 1)² + y² = 1 ; l814 : la distance est celle de Ω à la droite. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| geometrie-du-plan-1-p13-4.jpg | cercle C(Ω, R) et diamètre [AB] | R137, R138 |
| geometrie-du-plan-1-p14-1.jpg | cercle circonscrit et médiatrices de deux côtés | R141 |
| geometrie-du-plan-1-p15-1.jpg | cercle de diamètre [AB], angle droit en M | R143 |
| geometrie-du-plan-1-p15-3.jpg | droite extérieure au cercle, distance supérieure à R | R153 |
| geometrie-du-plan-1-p15-4.jpg | droite sécante au cercle, distance inférieure à R | R153 |
| geometrie-du-plan-1-p15-5.jpg | droite tangente au cercle, distance égale à R | R153, R154 |
| geometrie-du-plan-1-p16-1.jpg | deux cercles sécants en A et B, droite D = (AB) | R158, R159 |
| geometrie-du-plan-1-p16-3.jpg | cercles unité centrés en O et (1,0), points M1 et M2 | R162 |
| geometrie-du-plan-1-p18-1.jpg | triangle ΩHM pour les points d'intersection | R153 |
| geometrie-du-plan-2-p4-2.jpg | paramétrage d'un cercle par l'angle θ | R150 |
| geometrie-du-plan-4-p8-1.jpg | rotation vectorielle d'angle θ, u et r(u) | R163 |
| geometrie-du-plan-4-p9-1.jpg | symétrie d'axe D dirigé par k, u et s(u) | R168 |
| geometrie-du-plan-4-p16-1.jpg | droites tangente, sécante et extérieure à un cercle | R153 |
| geometrie-du-plan-et-de-l-espace-3-p18-1.jpg | cercle de centre Ω et rayon R | R137 |
| geometrie-du-plan-et-de-l-espace-3-p18-2.jpg | cercle de diamètre [AB], angle droit en M | R143 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L4:l713-902 | le plan est muni d'un repère orthonormé (O, i, j) |
| L4:l907-1026 | démonstrations dans le plan orienté |
| L5:l1-161 | géométrie du plan ; angles orientés |
| L5:l166-390 | le plan est muni d'un repère orthonormé direct |
| L6:l61-817 | le plan est muni d'un repère orthonormé direct (O, i, j) ; angles orientés |
| L6:l389-461 | endomorphismes du plan vectoriel, base orthonormée directe (i, j) |
| L7:l974-1035 | géométrie du plan, repère orthonormal |
| L7:l1188-1210 | géométrie du plan, repère orthonormal |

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

ERREUR | R149 | - | L5 p.8 | (x-1/2)²+(y-1/2)² = 1/4, rayon 1/2 | second membre 1/2, rayon racine de 2 sur 2 | l'origine vérifie x²+y² = x+y et est à distance racine de 2 sur 2 du centre

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R137 | cercle de centre et de rayon donnés | définition | L4:l719-723,L4:l727,L5:l137-139,L6:l361-363,L7:l974-980,L7:l982 | IV.A.1 | mixte |
| R138 | diamètre d'un cercle | définition | L4:l725,L4:l727 | IV.A.1 | garder L4 |
| R139 | disque et son inéquation | définition | L7:l1027-1031,L7:l1033-1035 | IV.A.1 | garder L7 |
| R140 | données qui déterminent un cercle | proposition | L5:l141 | IV.A.1 | garder L5 |
| R141 | cercle circonscrit à un triangle | proposition + preuve | L4:l730,l734-740,L4:l732 | IV.A.1 | garder L4 |
| R142 | cercle circonscrit à un triangle rectangle | propriété | L7:l1006-1011 | IV.A.1 | garder L7 |
| R143 | cercle de diamètre [AB] par produit scalaire nul | théorème + preuve | L4:l801-805,L4:l807,L4:l994-1008,L6:l381-387,L7:l1013-1019,L7:l1021 | IV.A.1 | mixte |
| R144 | équation cartésienne réduite d'un cercle | proposition + preuve | L4:l744-750,L4:l752-756,L5:l145-151,L6:l365-371,L7:l984-986 | IV.A.2 | mixte |
| R145 | équation du cercle unité | exemple | L7:l1004 | IV.A.2 | garder L7 |
| R146 | équation cartésienne développée d'un cercle | propriété | L4:l760-762,L5:l145-151,L7:l988-994 | IV.A.2 | mixte |
| R147 | réciproque, ensemble vide, point ou cercle | propriété + preuve | L4:l764-772,L7:l996-998 | IV.A.2 | mixte |
| R148 | reconnaître un cercle par la forme canonique | méthode | L5:l297-313,L7:l276,L7:l1000-1002 | IV.A.2 | mixte |
| R149 | lieu des points vérifiant x carré + y carré = x + y | exemple | L5:l315-323 | IV.A.2 | à compléter : calcul de L5 faux, second membre 1/2 et rayon racine de 2 sur 2 |
| R150 | paramétrage d'un cercle | proposition + preuve | L4:l774-799,L5:l155-161,L5:l163,L6:l373-379 | IV.A.2 | mixte |
| R151 | déterminer l'équation d'un cercle selon les données | méthode | L5:l325-331,L7:l269-271,L7:l1023-1025 | IV.A.2 | mixte |
| R152 | équation du cercle de diamètre [AB] | exemple | L5:l333-337 | IV.A.2 | garder L5 |
| R153 | positions relatives d'une droite et d'un cercle | théorème + preuve | L4:l815-825,L4:l831,L4:l833,L4:l835,L4:l1010-1014,l1018-1026,L4:l1016,L5:l358-370,L6:l774-783,L6:l785 | IV.A.3 | mixte |
| R154 | droite tangente à un cercle | définition | L4:l827-829,L4:l835,L6:l774-783,L7:l1200-1202 | IV.A.3 | mixte |
| R155 | équation de la tangente en un point du cercle | théorème + preuve | L4:l837-845,L7:l1204-1210 | IV.A.3 | mixte |
| R156 | trois droites face au cercle de centre (1,0) | exemple | L6:l787-817 | IV.A.3 | garder L6 |
| R157 | cercles concentriques, confondus ou disjoints | propriété | L4:l852 | IV.A.4 | garder L4 |
| R158 | intersection de deux cercles non concentriques, droite radicale | propriété + preuve | L4:l854-872,L4:l878 | IV.A.4 | garder L4 |
| R159 | deux points communs, droite (AB) | remarque | L4:l874,L4:l878 | IV.A.4 | garder L4 |
| R160 | cercles tangents | définition | L4:l876,l880 | IV.A.4 | garder L4 |
| R161 | position de deux cercles selon la distance des centres | propriété | L5:l374-390 | IV.A.4 | à compléter : supposer les centres distincts, le cas concentrique est à part |
| R162 | intersection de deux cercles de rayon 1 | exemple | L4:l882-896,l900-902,L4:l898 | IV.A.4 | garder L4 |
| R163 | rotation vectorielle du plan | définition | L6:l391-397,L6:l399 | IV.B.1 | à compléter : image du vecteur nul égale au vecteur nul |
| R164 | matrice d'une rotation du plan | proposition | L6:l401-411 | IV.B.1 | garder L6 |
| R165 | produit et inverse de matrices de rotation | proposition | L6:l422-426 | IV.B.1 | garder L6 |
| R166 | rotations, conservation de l'orthogonalité et de la colinéarité | propriété | L6:l414-418 | IV.B.1 | garder L6 |
| R167 | image d'un cercle ou d'une droite par rotation | propriété | L6:l420 | IV.B.1 | garder L6 |
| R168 | symétrie vectorielle d'axe D | définition | L6:l428-434,L6:l436 | IV.B.2 | à compléter : image du vecteur nul égale au vecteur nul |
| R169 | matrice d'une symétrie du plan | proposition | L6:l438-448 | IV.B.2 | garder L6 |
| R170 | produit et inverse de matrices de symétrie | proposition | L6:l457-461 | IV.B.2 | garder L6 |
| R171 | symétries, conservation de l'orthogonalité et de la colinéarité | propriété | L6:l450-452 | IV.B.2 | garder L6 |
| R172 | image d'un cercle ou d'une droite par symétrie | propriété | L6:l454 | IV.B.2 | garder L6 |

# Extraits des sources

## L4 p. 13, lignes 711-910
Cela donne donc aussi: $d(A,\mathcal{D}) = \frac{|\vec{n}\cdot\overrightarrow{AM}|}{||\vec{n}||}$.

### V Cercles

Dans cette section, le plan est muni d'un repère orthonormé $(O,\vec{i},\vec{j})$.

### 1 Généralités

Définition 7

Soit $\Omega$ un point et $R > 0$. On appelle cercle de centre $\Omega$ et de rayon $R > 0$ l'ensemble des points $M$ tels que $\Omega M = R$.

Notation On note $\mathcal{C}(\Omega,R)$ le cercle de centre $\Omega$ et de rayon R.

On appelle diamètre du cercle $\mathcal{C}(\Omega,R)$ tout segment d'extrémités deux points du cercle symétriques par rapport à $\Omega$, c'est-à-dire tout segment [AB] pour lequel il existe un vecteur $\vec{u}$ unitaire tel que $A=\Omega-R\vec{u}$ et $B=\Omega+R\vec{u}$.

![Figure](figures/geometrie-du-plan-1-p13-4.jpg)

<!-- p. 14 -->
Ex. 11. Par trois points non alignés A, B, C passe un et un seul cercle, appelé cercle circonscrit au triangle ABC.

![Figure](figures/geometrie-du-plan-1-p14-1.jpg)

En effet, il suffit de montrer l'existence et l'unicité d'un point $\Omega$ à égale distance de $A$, $B$ et $C$, le cercle recherché étant alors le cercle de centre $\Omega$ et de rayon $R = \Omega A = \Omega B = \Omega C$.

Un tel point $\Omega$ doit donc être sur la médiatrice du segment $[AB]$, et également sur la médiatrice du segment $[AC]$. Puisque les droites $(AB)$ et $(AC)$ sont non parallèles, ces médiatrices sont non parallèles donc se coupent en un unique point. Cela prouve l'unicité du centre $\Omega$, puis du rayon $R = \Omega A$ d'un tel cercle.

Réciproquement, le point Ω intersection des médiatrices des

segments $[AB]$ et $[AC]$ est alors à égale distance de A et B et à égale distance de A et C, donc $\Omega A = \Omega B = \Omega C$, ce qui permet de conclure.

### Proposition 13

Le cercle C de centre $\Omega(a,b)$ et de rayon R>0 a pour équation cartésienne :

$$
(x - a)^{2} + (y - b)^{2} = R^{2}.
$$

Démonstration. Pour tout point $M(x,y)$, on a :

$$
M \in \mathcal {C} \Longleftrightarrow \Omega M = R \Longleftrightarrow \Omega M^{2} = R^{2} \Longleftrightarrow (x - a)^{2} + (y - b)^{2} = R^{2}.
$$

### Remarques

- L'équation $(x - a)^2 + (y - b)^2 = R^2$ peut se réécrire $x^2 + y^2 - 2ax - 2by + c = 0$ avec $c = a^2 + b^2 - R^2$.

- Réciproquement, une équation de la forme $x^{2} + y^{2} - 2ax - 2by + c = 0$, qui s'écrit encore $(x - a)^{2} + (y - b)^{2} = a^{2} + b^{2} - c$, admet des solutions si, et seulement si, $a^{2} + b^{2} - c \geqslant 0$.

L'ensemble des points vérifiant l'équation est alors :

\* réduit au point de coordonnées $(a,b)$ si $c=a^{2}+b^{2}$,

\* le cercle de centre $\Omega(a, b)$ et de rayon $\sqrt{a^2 + b^2 - c}$ si $c < a^2 + b^2$.

### Paramétrage

Soit R > 0 et $\Omega(a,b)$ un point du plan. Un point $M(x,y)$ appartient au cercle de centre $\Omega$ et de rayon R si, et seulement si, $\Omega M^{2} = R^{2}$, c'est-à-dire si, et seulement si :

$$
\left(\frac {x - a}{R}\right)^{2} + \left(\frac {y - b}{R}\right)^{2} = 1
$$

ce qui équivaut à l'existence d'un réel $\theta\in[0,2\pi[$ tel que :

$$
x = a + R \cos \theta \quad \text { et } \quad y = b + R \sin \theta .
$$

<!-- p. 15 -->
On dit que

$$
\left\{ \begin{array}{l l} x = a + R \cos \theta \\ y = b + R \sin \theta \end{array} \right.
$$

$$
\text { avec } \quad \theta \in [ 0, 2 \pi [
$$

est un paramétrage du cercle $\mathcal{C}(\Omega, R)$.

Proposition 14

Soit $A$ et $B$ deux points distincts.

Il existe un unique cercle $\mathcal{C}$ de diamètre $[AB]$ ; il s'agit de l'ensemble $A$ des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$.

![Figure](figures/geometrie-du-plan-1-p15-1.jpg)

.Démonstration page 605.

Démonstration page 605

### 2 Exemples de problèmes d'intersection

### Droites et cercles

Proposition 15

Soit C le cercle de centre $\Omega$ et de rayon R > 0, et D une droite.

1. Si $d(\Omega, \mathcal{D}) > R$, alors $\mathcal{D} \cap \mathcal{C} = \varnothing$.

2. Si $d(\Omega, \mathcal{D}) < R$, alors $\mathcal{D}$ et $\mathcal{C}$ ont deux points d'intersection distincts.

3. Si $d(\Omega, \mathcal{D}) = R$, alors $\mathcal{D} \cap \mathcal{C}$ est réduit à un point, projeté orthogonal de $\Omega$ sur $\mathcal{D}$. Démonstration page 605

Terminologie Lorsque $D \cap C$ est réduit à un point, on dit que la droite D est tangente à C en ce point.

Les figures ci-dessous illustrent chacune des trois situations.

![Figure](figures/geometrie-du-plan-1-p15-3.jpg)

![Figure](figures/geometrie-du-plan-1-p15-4.jpg)

![Figure](figures/geometrie-du-plan-1-p15-5.jpg)

Ex. 12. Soit C un cercle de centre $\Omega = (a, b)$ et de rayon R.

Déterminons une équation de la tangente à C en un point $M_{0}(x_{0},y_{0})$ de C. La tangente en $M_{0}$ est dirigée par tout vecteur non nul orthogonal à $\overrightarrow{\Omega M_{0}}$. Ainsi, un point $M(x,y)$ appartient à la tangente à C en $M_{0}$ si, et seulement si :

$$
\overrightarrow {M_{0} M} \cdot \overrightarrow {\Omega M_{0}} = 0 \quad \text { soit } \quad (x - x_{0}) (x_{0} - a) + (y - y_{0}) (y_{0} - b) = 0.
$$

<!-- p. 16 -->
### Intersection de cercles

Si deux cercles sont concentriques, c'est-à-dire s'ils ont le même centre, alors ils sont confondus ou disjoints, suivant que leurs rayons sont égaux ou pas.

Étant donné deux cercles $\mathcal{C}_1$ et $\mathcal{C}_2$ non concentriques d'équations respectives :

$$
x^{2} + y^{2} - 2 a_{1} x - 2 b_{1} y + c_{1} = 0 \quad \mathrm{et} \quad x^{2} + y^{2} - 2 a_{2} x - 2 b_{2} y + c_{2} = 0,
$$

le problème d'intersection de $\mathcal{C}_1$ et $\mathcal{C}_2$ mène au système :

$$
\left\{ \begin{array}{l} x^{2} + y^{2} - 2 a_{1} x - 2 b_{1} y + c_{1} = 0 \\ 2 (a_{2} - a_{1}) x + 2 (b_{2} - b_{1}) y + c_{1} - c_{2} = 0. \end{array} \right.
$$

Les deux cercles n'étant pas concentriques, on a $(a_{2}-a_{1},b_{2}-b_{1})\neq(0,0)$. La seconde équation est donc l'équation d'une droite D et l'on a :

$$
\mathcal {C}_{1} \cap \mathcal {C}_{2} = \mathcal {C}_{1} \cap \mathcal {D} = \mathcal {C}_{2} \cap \mathcal {D}.
$$

D'après la proposition 15 de la page précédente, les cercles $\mathcal{C}_1$ et $\mathcal{C}_2$ ont donc 0, 1 ou 2 points d'intersection, suivant que cette droite rencontre ou non chacun des deux cercles.

- Dans le cas où $\mathcal{C}_1$ et $\mathcal{C}_2$ ont deux points d'intersection $A$ et $B$, on a $\mathcal{D} = (AB)$.

- Lorsque $\mathcal{C}_1$ et $\mathcal{C}_2$ ont un unique point d'intersection, alors $\mathcal{D}$ est tangente à $\mathcal{C}_1$ et $\mathcal{C}_2$.

![Figure](figures/geometrie-du-plan-1-p16-1.jpg)

On dit alors que les deux cercles sont tangents.

Ex. 13. Soit $\mathcal{C}_1$ et $\mathcal{C}_2$ deux cercles d'équations respectives :

$$
x^{2} + y^{2} = 1 \quad \text { et } \quad (x - 1)^{2} + y^{2} = 1.
$$

Un point $M(x,y)$ appartient à $C_{1} \cap C_{2}$ si, et seulement si, $\left\{\begin{aligned}x^{2}+y^{2}=1\\ x^{2}-2x+1+y^{2}=1\end{aligned}\right.$, ce qui équivaut au système suivant :

$$
\left\{ \begin{array}{r l} x^{2} + y^{2} & = 1 \\ -2 x + 1 & = 0 \end{array} \right.
$$

qui se résout en $x = \frac{1}{2}$ et $y = \pm \frac{\sqrt{3}}{2}$.

![Figure](figures/geometrie-du-plan-1-p16-3.jpg)

En conclusion: $\mathcal{C}_1\cap \mathcal{C}_2 = \{M_1,M_2\}$ où $M_{1}\left(\frac{1}{2},\frac{\sqrt{3}}{2}\right)$

et $M_2\left(\frac{1}{2},-\frac{\sqrt{3}}{2}\right)$.

<!-- p. 17 -->
## Démonstrations

### Proposition 2 On commence par établir le lemme qui suit.

## L4 p. 18, lignes 986-1026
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

Donc, pour tout point M, on a :

$$
\overrightarrow {M A} \cdot \overrightarrow {M B} = M \Omega^{2} - R^{2}.
$$

Par suite, $M \in C \Longleftrightarrow \Omega M = R \Longleftrightarrow \overrightarrow{MA} \cdot \overrightarrow{MB} = 0$.

Proposition 15 Rechercher les points d'intersection de D et C revient à déterminer les points de D dont la distance à Ω vaut R.

1. Si $d(\Omega, \mathcal{D}) > R$, alors il n'y a évidemment aucun point d'intersection.

2.

![Figure](figures/geometrie-du-plan-1-p18-1.jpg)

Si $d = d(\Omega, \mathcal{D}) < R$, alors, en appelant $H$ le projeté orthogonal de $\Omega$ sur $\mathcal{D}$, le théorème de Pythagore implique que, pour tout $M \in \mathcal{D}$, on a :

$$
\Omega M^{2} = \Omega H^{2} + H M^{2}.
$$

Les points d'intersection de $\mathcal{D}$ et $\mathcal{C}$ sont donc les points $M\in\mathcal{D}$ tels que $HM^{2}=R^{2}-d^{2}$, c'est-à-dire les deux points $H\pm\sqrt{R^{2}-d^{2}}\vec{u}$, où $\vec{u}$ est un vecteur directeur unitaire de $\mathcal{D}$.

3. Si $d(\Omega, \mathcal{D}) = R$, alors il n'y a qu'un seul point $M$ de $\mathcal{D}$ tel que $d(\Omega, M) = R$ ; il s'agit du projeté orthogonal de $\Omega$ sur $\mathcal{D}$. La droite $\mathcal{D}$ est alors orthogonale à $(\Omega M)$.

## L5 p. 4, lignes 129-171
Proposition-Définition 14.14.— Soit D une droite du plan, $M_{0}$ un point du plan et H son projeté orthogonal sur la droite D. $M_{0}H$ est la plus courte distance de $M_{0}$ à un point de D. On appelle distance du point $M_{0}$ à D, et on note $d(M_{0},\mathcal{D})$, cette distance :

$$
d (M_{0}, \mathcal {D}) = M_{0} H = \min \{M_{0} M; M \in \mathcal {D} \}
$$

### Cercles

Définition et caractérisations d'un cercle

Définition : Soit Ω un point du plan et $R \geqslant 0$. Le cercle de centre Ω et de rayon R est l'ensemble du plan, noté $\mathcal{C}(\Omega, R)$ défini par $\mathcal{C}(\Omega, R) = \{M \in \mathcal{P} \mid \Omega M = R\}$.

Proposition 14.15.— Caractérisations d'un cercle —. Un cercle C est entièrement et uniquement déterminé par la donnée de son centre et de son rayon ou d'un de ses diamètres [AB] ou encore par trois de ses points.

### Équations cartésiennes

La propriété suivante fournit l'équation cartésienne du cercle, dans un plan muni d'un repère orthonormé :

Proposition 14.16.— Équations cartésiennes d'un cercle —. Étant donné un point $A(x_{A},y_{A})$, un nombre $R$ positif, le cercle $\mathcal{C}$ de centre $A$ et de rayon $R$ a pour équation cartésienne :

$$
M \in \mathcal {C} \iff A M^{2} = R^{2} \iff x^{2} + y^{2} - 2 x_{A} \cdot x - 2 y_{A} \cdot y + (x_{A}^{2} + y_{A}^{2} - R^{2}) = 0
$$

### Équations paramétriques

Proposition 14.17.— Équations paramétriques d'un cercle —.

Le cercle de centre $A(x_{A},y_{A})$ et de rayon $R>0$ est donné par les équations paramétriques:

$$
\left\{ \begin{array}{l} x = x_{A} + R \cdot \cos \theta \\ y = y_{A} + R \cdot \sin \theta \end{array} \right., \theta \in \mathbb {R} \text {ou} \theta \in [ 0, 2 \pi ].
$$

![Figure](figures/geometrie-du-plan-2-p4-2.jpg)

<!-- p. 5 -->
## Méthodes

### Droites

### Comment déterminer un repère d'une droite

## L5 p. 7, lignes 289-345
Méthode 14.7.— Comme déterminer les lignes de niveau de $M \mapsto [\vec{u}, \overrightarrow{OM}]$. Soit $\vec{u}$ un vecteur non nul du plan. Pour tout $c \in \mathbb{R}$, on note $\mathcal{L}_c = \{M \in \mathcal{P} \mid [\vec{u}, \overrightarrow{OM}] = c\}$. $\mathcal{L}_c$ est appelée la ligne de niveau $c$ de l'application $M \mapsto [\vec{u}, \overrightarrow{OM}]$. C'est une droite dirigée par $\vec{u}$. Pour déterminer une équation cartésienne de $\mathcal{L}_c$, il suffit d'expliciter la relation $\vec{u} \cdot \overrightarrow{OM} = c$ en coordonnées cartésiennes. Si $\vec{u}$ a pour coordonnées $(a, b)$, alors

$$
M \binom {x} {y} \in \mathcal {L}_{c} \iff [ \vec {u}, \overrightarrow {O M} ] = c \iff \left| \begin{array}{cc} a & x \\ b & y \end{array} \right| = c \iff a y - b x = c
$$

<!-- p. 8 -->
Méthode 14.8.— Comment reconnaître l'équation cartésienne d'un cercle

Elles sont toutes de la forme :

$x^{2} + y^{2} + a \cdot x + b \cdot y + c = 0,$  avec des réels a, b et c.

Réciproquement, si une telle équation est donnée :

① Mettre les termes  $(x^{2} + a \cdot x)$  et  $(y^{2} + b \cdot y)$  sous forme canonique (par exemple :

$x^{2} + a \cdot x = \left(x + \frac{a}{2}\right)^{2} - \frac{a^{2}}{4}$ ).

② Aboutir à une équation de la forme :  $(x - \alpha)^{2} + (y - \beta)^{2} = \gamma$.

▶ Si γ < 0, l'ensemble est vide.

▶ Si γ ≥ 0, l'ensemble est le cercle de centre Ω(α, β) et de rayon √γ (éventuellement nul).

Exemple : étudions le lieu des points $M\binom{x}{y}$ du plan vérifiant $x^{2} + y^{2} = x + y$.

☐ Pour tout $(x,y)\in\mathbb{R}^{2}$, on a

$$
\begin{array}{r l} x^{2} + y^{2} = x + y & \Longleftrightarrow x^{2} - x + y^{2} - y = 0 \\ & \Longleftrightarrow (x - \frac {1}{2})^{2} + (y - \frac {1}{2})^{2} = \frac {1}{4} \end{array}
$$

② On reconnaît l'équation cartésienne du cercle de centre $\Omega\left(\frac{1}{2}, \frac{1}{2}\right)$ et de rayon $\frac{1}{2}$.

Méthode 14.9.— Comment déterminer l'équation cartésienne d'un cercle

- Si C est donné par son centre et son rayon, explicitez en BOND la relation $\|\Omega M\|^{2}=R^{2}$.

- Si $\mathcal{C}$ est donné par un de ses diamètres [AB], explicitez en BOND la relation $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$.

- Si C est donné par trois de ses points A, B, C, déterminez les coefficients a, b, c de l'équation de C, $x^{2} + y^{2} - 2ax - 2by = c$ en résolvant le système obtenu en remplaçant x et y par les corrodonnées de A, de B puis de C.

Exemple : déterminons une équation du cercle de diamètre $[A, B]$ où $A\binom{0}{1}$ et $B\binom{2}{3}$. On peut calculer les coordonnées du centre I, milieu de $[A, B]$ et son rayon $R = \frac{1}{2} AB$. Cependant, il est plus direct d'exploiter la relation $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ :

$$
\begin{array}{r l} M \binom {x} {y} \in \mathcal {C} & \Longleftrightarrow \overrightarrow {M A} \cdot \overrightarrow {M B} = 0 \Longleftrightarrow \binom {x - x_{A}} {y - y_{A}} \cdot \binom {x - x_{B}} {y - y_{B}} = 0 \\ & \Longleftrightarrow (x - x_{A}) (x - x_{B}) + (y - y_{A}) (y - y_{B}) = 0 \Longleftrightarrow x (x - 2) + (y - 1) (y - 3) = 0 \\ & \Longleftrightarrow x^{2} + y^{2} - 2 x - 4 y + 3 = 0 \end{array}
$$

Mise en œuvre : exercice 14.16, exercice 14.18.

<!-- p. 9 -->
### Problèmes d'incidences

### Positions relatives de droites et droites

## L5 p. 9, lignes 350-390
$\mathcal{D}$ et $\mathcal{D}'$ sont parallèles si et seulement si $\left| \begin{array}{cc}a & a'\end{array} \right| = 0$

Lorsque $\mathcal{D}$ et $\mathcal{D}'$ ne sont pas parallèles, elles s'intersectent en un point unique. Ses coordonnées vérifient le système $\left\{\begin{array}{rcl}ax+by&= &c\\ a'x+b'y&= &c\end{array}\right.$

Remarque : lorsqu'on connaît une paramétrisation de $\mathcal{D}'$ : $\left\{\begin{array}{rcl}x & = & a + \alpha t \\ y & = & b + \beta t\end{array}\right.$, on peut remplacer directement $x$ et $y$ dans l'équation de $\mathcal{D}$ pour en déduire la valeur du paramètre $t$ et donc les coordonnées du point d'intesection.

### Positions relatives de cercles et droites

☐ Méthode 14.10.— Comment déterminer  $C \cap D$

Soit  $C(\Omega, R)$  un cercle de centre  $\Omega$  et de rayon R, puis une droite D dans le plan. Pour déterminer l'intersection  $C \cap D$

☐ Déterminer la distance de  $\Omega$  à D.

☐ Pour conclure, trois cas de figure se présentent :

▶ Si  $d(\Omega, \mathcal{D}) < R$, l'intersection  $C(\Omega, R) \cap \mathcal{D}$  compte deux points.

▶ Si  $d(\Omega, \mathcal{D}) = R$, l'intersection  $C(\Omega, R) \cap \mathcal{D}$  compte un seul point, le point de tangence entre la droite et le cercle.

▶ Si  $d(\Omega, \mathcal{D}) > R$, l'intersection  $C(\Omega, R) \cap \mathcal{D}$  est vide.

### Positions relatives cercles/cercles

☐ Méthode 14.11.— Comment déterminer  $C_{1} \cap C_{2}$

Soit  $\mathcal{C}_{1}(\Omega_{1}, R_{1})$  et  $\mathcal{C}_{2}(\Omega_{2}, R_{2})$  deux cercles du plan. Pour déterminer  $C_{1} \cap C_{2}$  :

① Calculer la distance  $\Omega_{1}\Omega_{2}$

② Pour conclure, cinq cas de figure se présentent :

▶ Si  $\Omega_{1}\Omega_{2} < |R_{2} - R_{1}|$  : l'intersection entre les deux cercles est vide et l'un des deux cercles à l'intérieur de l'autre ;

▶ Si  $\Omega_{1}\Omega_{2} = |R_{2} - R_{1}|$  : les deux cercles sont tangents intérieurement.

▶ Si  $|R_{2} - R_{1}| < \Omega_{1}\Omega_{2} < R_{1} + R_{2}$  : les deux cercles ont deux points en commun.

▶ Si  $\Omega_{1}\Omega_{2} = R_{1} + R_{2}$  : les deux cercles sont tangents extérieurement.

▶ Si  $\Omega_{1}\Omega_{2} > R_{1} + R_{2}$  : les deux cercles sont disjoints et extérieurs l'un par rapport à l'autre.

## L6 p. 7, lignes 353-469
Définition 15.8 (Distance d'un point à une droite).

La distance du point $M_{0}$ à une droite D est la distance entre le point $M_{0}$ et son projeté orthogonal H sur la droite D.

<!-- p. 8 -->
### 5 Cercles

Définition 15.9 (Cercle).

Soient $\Omega$ un point du plan et $R$ un réel strictement positif. On appelle cercle de centre $\Omega$ et de rayon $R$, l'ensemble des points $M$ du plan tels que $\Omega M = R$.

Proposition 15.17 (Équation cartésienne d'un cercle).

Le cercle de centre $\Omega(x_{\Omega},y_{\Omega})$ et de rayon $R>0$ admet pour équation :

$$
(x - x_{\Omega})^{2} + (y - y_{\Omega})^{2} = R^{2}.
$$

Proposition 15.18 (Représentation paramétrique d'un cercle).

Le cercle de centre $\Omega(x_{\Omega},y_{\Omega})$ et de rayon $R>0$ admet pour représentation paramétrique:

$$
\left\{ \begin{array}{l} x = x_{\Omega} + R \cos (t) \\ y = y_{\Omega} + R \sin (t) \end{array} , t \in \mathbf {R}. \right.
$$

Proposition 15.19 (Caractérisation d'un cercle avec son diamètre).

Soit C le cercle de diamètre [AB].

$$
M \in \mathcal {C} \Longleftrightarrow \overrightarrow {M A} \cdot \overrightarrow {M B} = 0.
$$

### 6 Transformations vectorielles du plan

Définition 15.10 (Rotation).

Soit $\theta\in\mathbf{R}$. On appelle rotation vectorielle d'angle $\theta$, l'application $r$ du plan qui à un vecteur $\vec{u}$ associe le vecteur $\vec{v}=r(\vec{u})$ qui vérifie :

$$
\| \vec {u} \| = \| \vec {v} \| e t (\vec {u}, \vec {v}) = \theta (2 \pi).
$$

![Figure](figures/geometrie-du-plan-4-p8-1.jpg)

Proposition 15.20 (Matrice de rotation).

Soit r la rotation vectorielle d'angle $\theta\in\mathbf{R}$. Si un vecteur $\vec{u}$ est de coordonnées $\begin{pmatrix}x\\y\end{pmatrix}$.

l'image de $\vec{u}$ par r est le vecteur $\vec{v}$ de coordonnées $\begin{pmatrix} x' \\ y' \end{pmatrix}$ vérifiant :

$$
\binom{x^{\prime}}{y^{\prime}} = R_{\theta} \times \binom{x}{y} \text { avec } R_{\theta} = \left( \begin{array}{cc} \cos (\theta) & -\sin (\theta) \\ \sin (\theta) & \cos (\theta) \end{array} \right).
$$

$R_{\theta}$ s'appelle matrice de la rotation r.

<!-- p. 9 -->
Remarques.

— Les rotations conservent l'orthogonalité, c'est-à-dire si $\vec{u} \perp \vec{v}$, alors $r(\vec{u}) \perp r(\vec{v})$.

— Les rotations conservent aussi la colinéarité, c'est-à-dire si $\vec{u} // \vec{v}$, alors $r(\vec{u}) // r(\vec{v})$.

— En particulier, l'image par une rotation vectorielle d'un cercle est un cercle de même rayon et l'image d'une droite est une droite.

Proposition 15.21 (Opérations sur les rotations).

Pour tous $(\theta, \theta') \in \mathbf{R}^2$, on $a$ :

$R_{\theta} \times R_{\theta'} = R_{\theta + \theta'}, R_{\theta}$ est invertible et $R_{\theta}^{-1} = R_{-\theta}$.

Définition 15.11 (Symétrie).

Soit D une droite de vecteur directeur $\vec{k}$. On appelle symétrie vectorielle d'axe D, l'application s du plan qui à un vecteur $\vec{u}$ associe le vecteur $\vec{v} = s(\vec{u})$ qui vérifie :

$$
\| \vec {u} \| = \| \vec {v} \| e t (\vec {u}, \vec {k}) = (\vec {k}, \vec {v}) (2 \pi).
$$

![Figure](figures/geometrie-du-plan-4-p9-1.jpg)

Proposition 15.22 (Matrice de symétrie).

Soit s la symétrie vectorielle d'axe D de vecteur directeur $\vec{k}$ tel que $(\vec{i},\vec{k}) = \theta /2$

Si un vecteur $\vec{u}$ est de coordonnées $\begin{pmatrix} x \\ y \end{pmatrix}$, l'image de $\vec{u}$ par s est le vecteur $\vec{v}$ de coordonnées $\begin{pmatrix} x' \\ y' \end{pmatrix}$ vérifiant :

$$
\binom{x^{\prime}}{y^{\prime}} = S_{\theta} \times \binom{x}{y} \text { avec } S_{\theta} = \left( \begin{array}{cc} \cos (\theta) & \sin (\theta) \\ \sin (\theta) & -\cos (\theta) \end{array} \right).
$$

$S_{\theta}$ s'appelle matrice de la symétrie s.

Remarque.

Les symétries vectorielles conservent l'orthogonalité, cela signifie que si $\vec{u} \perp \vec{v}$ alors $s(\vec{u}) \perp s(\vec{v})$. Les symétries vectorielles conservent aussi la colinéarité, c'est-à-dire si $\vec{u} // \vec{v}$ alors $s(\vec{u}) // s(\vec{v})$.

En particulier, l'image par une symétrie vectorielle d'un cercle est un cercle de même rayon et l'image d'une droite est une droite.

<!-- p. 10 -->
Proposition 15.23 (Opérations sur les symétries).

Pour tous $(\theta, \theta') \in \mathbf{R}^2$, on $a$ :

$S_{\theta} \times S_{\theta'} = R_{\theta - \theta'}, S_{\theta}$ est invertible et $S_{\theta}^{-1} = S_{\theta}$.

### Méthodes

Méthode 1 : Relations entre coordonnées cartésiennes et coordonnées polaires

$\lesssim$ Soit un point $M$ de coordonnées cartésiennes $(x,y)$ et de coordonnées polaires $[r,\theta]$.

## L6 p. 15, lignes 766-817
On va éliminer le paramètre t entre les deux équations en remarquant que t = 2 - y, ce qui nous donne alors :

$$
x = 3 + 4 (2 - y) \iff x + 4 y - 11 = 0.
$$

<!-- p. 16 -->
- Méthode 7 : Savoir déterminer les positions relatives d'une droite et d'un cercle

Cette méthode consiste à donner la position relative d'une droite par rapport à un cercle grâce à la distance du centre du cercle à la droite étudiée.
Soient C un cercle de centre Ω et de rayon R, et D une droite du plan.

(i) Si $d(\Omega, \mathcal{D}) = R$, alors $\mathcal{D}$ coupe $\mathcal{C}$ en un seul point $M$, on dit que $\mathcal{D}$ est tangente à $\mathcal{C}$ en $M$ ;

(ii) Si $d(\Omega, \mathcal{D}) < R$, alors $\mathcal{D}$ coupe le cercle $\mathcal{C}$ en deux points distincts;

(iii) Si $d(\Omega, \mathcal{D}) > R$, alors $\mathcal{D}$ ne coupe pas $\mathcal{C}$.

![Figure](figures/geometrie-du-plan-4-p16-1.jpg)

### Exemple 15.9

Soit le cercle C d'équation $x^{2} + y^{2} - 2x = 0$. Déterminer les positions des droites suivantes relativement au cercle C :

$$
1 / \mathcal {D}_{1}: - x + y + \frac {1}{2} = 0;
$$

$$
2 / \mathcal {D}_{2}: y - 1 = 0;
$$

$$
3 / \mathcal {D}_{3}: \left\{ \begin{array}{l l} x = t \\ y = 3 - t \end{array} \right., t \in \mathbf {R}.
$$

### Solution :

Remarquons tout d'abord que l'on a $x^{2} + y^{2} - 2x = 0 \iff (x - 1)^{2} + y = 1$, donc C est le cercle de centre $\Omega(1,0)$ et de rayon R = 1.

1/ Puisque $d(\Omega, \mathcal{D}_{1}) = \frac{|-1 + \frac{1}{2}|}{\sqrt{(-1)^{2} + 1^{2}}} = \frac{1}{2\sqrt{2}} < R = 1$, on en déduit que la droite $D_{1}$ coupe le cercle C en deux points distincts.

2/ On trouve cette fois-ci $d(\Omega, \mathcal{D}_{2}) = 1 = R$, donc la droite $D_{2}$ est tangente au cercle C.

3/ Comme la droite $D_{3}$ passe par $A(0,3)$ et qu'elle est dirigée par $\vec{u}\binom{1}{-1}$, on obtient :

$$
d (M, \mathcal {D}_{3}) = \frac {\left| \det (\overrightarrow {A \Omega} , \vec {u}) \right|}{\| \vec {u} \|} = \frac {\left| \begin{array}{cc} 1 & 1 \\ -3 & -1 \end{array} \right|}{\sqrt {1^{2} + (-1)^{2}}} = \frac {2}{\sqrt {2}} = \sqrt {2} > R = 1,
$$

on en déduit que la droite $D_{3}$ ne coupe pas le cercle C.

## L7 p. 6, lignes 261-284
– Th : Caractérisation de la distance d'un point à une droite (dans le plan), à une droite (dans l'espace), à un plan (dans l'espace) en passant par le projeté orthogonal.

- Th : Distance d'un point à une droite dans le plan.

- Th : Distance d'un point à un plan dans l'espace.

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

## L7 p. 17, lignes 966-1043
Le parallélépipède construit sur $\vec{u}$, $\vec{v}$ et $\vec{w}$ a pour volume $|\vec{u} ;\vec{v} ;\vec{w} ]$ |.

<!-- p. 18 -->
### 1. Cercles et sphères

### 1. 1. Cercles et disques du plan

Rappel : Un cercle du plan est défini comme l'ensemble des points équidistants à un point, appelé centre du cercle. Conséquence : Un cercle est donc défini par un point (son centre) et un réel ≥ 0 (le rayon du cercle).

```txt
Définition : Caractérisation d'un point d'un cercle du plan
Soit Ω un point du plan P et R ≥ 0.
Le point M est un point du cercle C de centre Ω et de rayon R si ΩM = R.
```

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p18-1.jpg)

Propriété : Équation cartésienne réduite d'un cercle

Soit $\Omega(x_{\Omega}; y_{\Omega})$ un point du plan muni d'un repère orthonormal ($O; \vec{i}, \vec{j}$) et $R \geq 0$. $M(x; y)$ appartient au cercle $\mathcal{C}$ de centre $\Omega$ et de rayon $R \underline{\mathbf{ssi}} (x - x_{\Omega})^{2} + (y - y_{\Omega})^{2} = R^{2}$. L'équation $(x - x_{\Omega})^{2} + (y - y_{\Omega})^{2} = R^{2}$ s'appelle équation (cartésienne) réduite du cercle $\mathcal{C}$.

Théorème : Équation cartésienne d'un cercle

Dans le plan muni d'un repère orthonormal  $(O; \vec{i}, \vec{j})$,

tout cercle admet une équation cartésienne de la forme  $x^{2} + y^{2} + ax + by + c = 0$, avec  $(a; b; c) \in \mathbb{R}^{3}$.

Remarque : Si on donne un cercle dans le plan, on peut arguer de l'existence de trois réels $a$, $b$ et $c$ tels que : une équation cartésienne du cercle est $x^{2} + y^{2} + ax + by + c = 0$.

Réciproque : Équation cartésienne d'un cercle

Soit $(a; b; c) \in \mathbb{R}^{3}$. Dans le plan muni d'un repère orthonormal $(O; \vec{i}, \vec{j})$, l'ensemble des points $M(x; y)$ vérifiant $x^{2} + y^{2} + ax + by + c = 0$ est soit vide, soit un point, soit un cercle.

Méthode

Pour déterminer l'ensemble des points $M(x; y)$ vérifiant $x^2 + y^2 + ax + by + c = 0$, on réduit l'expression sous forme canonique. Rappel: $\forall (x; a) \in \mathbb{R}^2, x^2 + ax = \left(x + \frac{a}{2}\right)^2 - \frac{a^2}{4}$.

Remarque : $x^{2} + y^{2} = 1$ est l'équation du cercle de centre l'origine du repère et de rayon 1.

Rappel : Vous avez vu au collège le théorème du cercle circonscrit à un triangle rectangle.
• si AMB est un triangle rectangle en M, alors il existe un unique cercle passant par A, M et B. C'est le cercle de diamètre [AB] (C'est le cercle circonscrit au triangle AMB).

- Réciproquement, si $\mathcal{C}$ est un cercle de diamètre [AB],

alors pour tout point $M \in C$, le triangle AMB est rectangle en M.

Propriété : Cercle défini par son diamètre

Soit A et B deux points du plan.

Le cercle de diamètre [AB] est l'ensemble des points M du plan tels que :  $\overrightarrow{MA}.\overrightarrow{MB} = 0$.

Remarque : Bien sûr, on peut écrire indifféremment $\overrightarrow{MA}.\overrightarrow{MB}=0$ ou bien $\overrightarrow{AM}.\overrightarrow{BM}=0$.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p18-2.jpg)

Utilisation

L'utilisation du produit scalaire permet de trouver l'équation cartésienne du cercle dont on connaît le diamètre.

Définition : Disque

Soit $\Omega$ un point du plan et $R\geq 0$.

On appelle disque de centre $\Omega$ et de rayon $R$ l'ensemble des points $M$ du plan tels que $\Omega M \leq R$.

Conséquence

Soit $\Omega(x_{\Omega}; y_{\Omega})$ un point du plan muni d'un repère orthonormal $(O; \vec{i}, \vec{j})$ et $R \geq 0$. $M(x; y)$ appartient au disque de centre $\Omega$ et de rayon $R \underline{\mathbf{ssi}} (x - x_{\Omega})^2 + (y - y_{\Omega})^2 \leq R^2$.

<!-- p. 19 -->
Conséquence

Soit Ω(xΩ; yΩ; zΩ) un point de l'espace muni d'un repère orthonormal (O; i, j, k) et R ≥ 0. M(x; y; z) appartient à la boule de centre Ω et de rayon R ssi (x - xΩ)2 + (y - yΩ)2 + (z - zΩ)2 ≤ R2.

Soit Ω un point de l'espace et R ≥ 0.

## L7 p. 21, lignes 1192-1218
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
