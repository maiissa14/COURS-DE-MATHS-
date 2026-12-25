# Dossier de la partie VI

## Plan

I. Vecteurs et repérage dans le plan
II. Produit scalaire et produit mixte dans le plan
III. Droites du plan
IV. Cercles et transformations vectorielles du plan
V. Vecteurs, repérage et produit scalaire dans l'espace
VI. Produit vectoriel et produit mixte dans l'espace orienté
  A. Produit vectoriel
    1. Définition et premières conséquences
    2. Bases orthonormées et aires
    3. Propriétés algébriques
    4. Expression en coordonnées
  B. Produit mixte
    1. Définition et interprétation
    2. Propriétés algébriques
    3. Expression et calcul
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

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | | Écrire « orthonormé » (et non « orthonormal »), virgules et non points-virgules dans les couples, bases et produits mixtes. |
| D2 | toutes | | Une équation cartésienne s'écrit toujours avec second membre nul : ax + by + c = 0. Les exemples de L5 (ax + by = c) gardent leurs résultats, réécrits sous cette forme si l'énoncé général est utilisé ; dans les formules de L5, remplacer c par -c. |
| D6 | toutes | | Dans le plan les angles sont orientés, modulo 2π. Dans l'espace ils ne le sont pas et sont pris dans [0, π], donc leur sinus est positif ou nul. |
| D12 | II, VI | R73,R271 | La mention « hors programme » de L7 vise un autre programme : aucune mention dans le cours. |
| D28 | V, VI | R212,R214,R218,R240,R243,R247,R263,R264,R267 | Énoncés au programme ; seules les démonstrations sont hors programme. Elles sont données en entier. |
| D29 | VI | R252 | Définition : (u ∧ v)·w. L'écriture u·(v ∧ w) de L3 et L7 est égale : la donner comme propriété. |
| D30 | VI | R240,R242,R243,R247 | Ordre : antisymétrie, lemme, bilinéarité, puis coordonnées. Les preuves de L3 par coordonnées de l'antisymétrie et de la bilinéarité s'appuient sur l'expression en base orthonormée directe, établie sans elles : le dire. |
| D31 | VI | R242 | L1 l1080 : la norme de n vaut norme de u fois norme de w, avec norme de w = norme de v fois sin θ. |
| D32 | VI | R249,R247 | L3 l238 : la deuxième coordonnée est l'opposé du déterminant (x, x' ; z, z'), la troisième est le déterminant (x, x' ; y, y'). |
| D33 | VI | R250 | En base orthonormée indirecte, u ∧ v est l'opposé de la formule de la base directe : le signe moins porte sur les trois coordonnées. |
| D34 | VI | R266 | L7 l925 : deux échanges successifs redonnent l'ordre de départ ou une permutation circulaire ; dans les deux cas le signe ne change pas. |
| D35 | VI | R263 | L7 l826 et l838 : le dernier terme porte sur w', et non sur w. |
| D36 | VI | R259,R262 | Le volume est la valeur absolue du produit mixte ; le signe du produit mixte dit si la base est directe. |
| D37 | VI | R269 | Trois présentations : recopier deux lignes dessous (L1, L7), deux colonnes à droite (L2), sans recopier (L7). |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| geometrie-de-l-espace-1-p7-1.jpg | trièdre orthonormé direct (i, j, i∧j) | R233 |
| geometrie-de-l-espace-1-p7-2.jpg | parallélogramme ABDC, hauteur AC sin θ | R237 |
| geometrie-de-l-espace-1-p9-1.jpg | parallélépipède construit sur AB, AC, AD, normale n à la base | R257 |
| geometrie-de-l-espace-1-p10-1.jpg | règle de Sarrus, deux lignes recopiées, diagonales et signes | R269 |
| geometrie-de-l-espace-1-p21-1.jpg | u selon k, v, w et n = u ∧ v dans l'espace | R242 |
| geometrie-de-l-espace-1-p21-2.jpg | vue dans le plan (i, j), n et w tournés du même angle φ | R242 |
| geometrie-de-l-espace-2-p6-1.jpg | u ∧ v orthogonal au parallélogramme construit sur u et v | R227 |
| geometrie-de-l-espace-2-p6-2.jpg | parallélépipède construit sur u, v, w | R257 |
| geometrie-de-l-espace-4-p4-1.jpg | base directe (u, v, u ∧ v) | R224 |
| geometrie-de-l-espace-4-p7-2.jpg | parallélépipède sur AB, AC, AD avec u, v, w | R257 |
| geometrie-du-plan-et-de-l-espace-3-p13-4.jpg | u ∧ v orthogonal au plan de u et v | R224 |
| geometrie-du-plan-et-de-l-espace-3-p13-5.jpg | main droite, pouce u, index v, majeur u ∧ v | R224 |
| geometrie-du-plan-et-de-l-espace-3-p16-1.jpg | Sarrus, première présentation, diagonales plus et moins | R269 |
| geometrie-du-plan-et-de-l-espace-3-p16-2.jpg | Sarrus, seconde présentation sans recopie | R269 |
| geometrie-du-plan-et-de-l-espace-3-p17-1.jpg | triangle ABC, moitié d'un parallélogramme | R238 |
| geometrie-du-plan-et-de-l-espace-3-p17-2.jpg | triangle du plan (O, i, j) plongé dans l'espace | R239 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l264-534 | vecteurs de l'espace orienté ; angles non orientés, dans [0, π] |
| L2:l1-224 | résumé de cours dans l'espace ; bases et repères orthonormés, directs pour les produits vectoriel et mixte |
| L2:l226-494 | l'espace est rapporté à un repère orthonormé direct (O, i, j, k) |
| L3:l76-1188 | l'espace est muni d'un repère orthonormé direct (O, i, j, k) |
| L7:l650-967 | vecteurs de l'espace orienté |
| L7:l1361-1388 | géométrie de l'espace, repère orthonormal direct |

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

ERREUR | R250 | - | L7 p.14 | u∧v = -(yz'-y'z)i - (xz'-x'z)j + (xy'-x'y)k en base indirecte | u∧v = -(yz'-y'z)i + (xz'-x'z)j - (xy'-x'y)k | en base indirecte i∧j = -k
ERREUR | R242 | - | L1 p.21 | norme de n = norme de u fois norme de (norme de v sin θ w) | norme de n = norme de u fois norme de w | la norme de w vaut déjà norme de v fois sin θ

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R224 | produit vectoriel de deux vecteurs | définition | L1:l276-284,L2:l44-46,L3:l139-153,L3:l155,L7:l660,L7:l662-674,L7:l691,L7:l719-729,L7:l734,L7:l736 | VI.A.1 | mixte |
| R225 | valeur absolue du sinus et cas du vecteur nul | mise en garde | L7:l676-677 | VI.A.1 | garder L7 |
| R226 | produit vectoriel, un vecteur, seulement dans l'espace | mise en garde | L3:l172-176 | VI.A.1 | garder L3 |
| R227 | norme, direction et sens du produit vectoriel | méthode | L2:l281-288,L2:l290 | VI.A.1 | garder L2 |
| R228 | colinéarité et produit vectoriel nul | théorème | L1:l287-289,L2:l52,L3:l178-184,L7:l225,L7:l650-656,L7:l685-689,L7:l713-717 | VI.A.1 | mixte |
| R229 | alignement de trois points de l'espace | méthode | L1:l291 | VI.A.1 | garder L1 |
| R230 | vecteurs orthogonaux et norme du produit vectoriel | propriété | L3:l162 | VI.A.1 | garder L3 |
| R231 | identité de Lagrange | propriété + preuve | L1:l321-325,L3:l157-159 | VI.A.1 | mixte |
| R232 | produit vectoriel de deux vecteurs orthonormés, unitaire | propriété | L7:l679-683,L7:l761-765 | VI.A.2 | garder L7 |
| R233 | base orthonormée directe (i, j, i∧j) | propriété | L1:l293-295,L1:l297,L3:l164 | VI.A.2 | mixte |
| R234 | base orthonormée directe ou indirecte par produit vectoriel | propriété | L7:l767-771 | VI.A.2 | garder L7 |
| R235 | démontrer qu'une base est orthonormée directe | méthode | L7:l229 | VI.A.2 | garder L7 |
| R236 | produits vectoriels des vecteurs d'une base orthonormée directe | propriété | L1:l313-319,L3:l166-170,L7:l779 | VI.A.2 | mixte |
| R237 | aire d'un parallélogramme de l'espace | théorème + preuve | L1:l299-303,L1:l311,L7:l231,L7:l935-937 | VI.A.2 | mixte |
| R238 | aire d'un triangle de l'espace | corollaire | L1:l305-309,L3:l284-290,L7:l231,L7:l939-941,l945,L7:l943 | VI.A.2 | mixte |
| R239 | aire dans le plan plongé dans l'espace | remarque | L7:l947-951,l955-959,L7:l953 | VI.A.2 | garder L7 |
| R240 | antisymétrie du produit vectoriel | proposition + preuve | L1:l331-337,L1:l339-341,L2:l48-50,L3:l241-255,L7:l745 | VI.A.3 | mixte, démonstration HP PT/PTSI |
| R241 | antisymétrie du produit vectoriel par les coordonnées | preuve | L3:l257-263 | VI.A.3 | autre preuve de R240, démonstration HP PT/PTSI |
| R242 | produit vectoriel avec un vecteur porté par k | lemme + preuve | L1:l1050-1076,l1079-1081,l1085-1087,L1:l1077,L1:l1083 | VI.A.3 | garder L1, démonstration HP PT/PTSI |
| R243 | bilinéarité du produit vectoriel | proposition + preuve | L1:l343-351,L1:l1048,l1091-1097,L2:l48-50,L3:l241-255,L7:l747-757 | VI.A.3 | mixte, démonstration HP PT/PTSI |
| R244 | bilinéarité du produit vectoriel par les coordonnées | preuve | L3:l265-277 | VI.A.3 | autre preuve de R243, démonstration HP PT/PTSI |
| R245 | formule du double produit vectoriel | théorème | L7:l799-807 | VI.A.3 | garder L7 |
| R246 | déterminant d'ordre deux | définition | L1:l356-360 | VI.A.4 | garder L1 |
| R247 | produit vectoriel en base orthonormée directe | théorème + preuve | L1:l362-376,L1:l1099-1103,L2:l55-59,L3:l186-192,L3:l235-239,L7:l785-795 | VI.A.4 | mixte, démonstration HP PT/PTSI |
| R248 | coordonnées du produit vectoriel par orthogonalité et norme | preuve | L3:l194-230 | VI.A.4 | autre preuve de R247, démonstration HP PT/PTSI |
| R249 | écriture symétrique des coordonnées | remarque | L1:l380-386 | VI.A.4 | garder L1 |
| R250 | produit vectoriel en base orthonormée indirecte | remarque | L7:l741,l797 | VI.A.4 | à compléter : le signe moins porte sur les trois coordonnées |
| R251 | calculer un produit vectoriel | méthode | L2:l292-320 | VI.A.4 | garder L2 |
| R252 | produit mixte de trois vecteurs de l'espace | définition | L1:l392-398,L2:l61-67,L3:l294-302,L3:l304,L7:l811-817 | VI.B.1 | mixte |
| R253 | trois vecteurs, résultat scalaire | mise en garde | L3:l306-310 | VI.B.1 | garder L3 |
| R254 | produit mixte avec un vecteur nul | corollaire | L7:l820-822 | VI.B.1 | garder L7 |
| R255 | produit mixte avec un vecteur répété | exemple | L1:l400-408 | VI.B.1 | garder L1 |
| R256 | produit mixte d'une base orthonormée directe | exemple | L1:l410-414 | VI.B.1 | garder L1 |
| R257 | volume d'un parallélépipède | théorème + preuve | L1:l419-431,L1:l425,L2:l324-327,L2:l333,L3:l312-316,L3:l318,L7:l963-967 | VI.B.1 | mixte |
| R258 | coplanarité et produit mixte nul | théorème + preuve | L1:l524-530,L1:l1105-1119,L2:l73,L3:l320-326,L7:l227,L7:l842-846,L7:l850-852 | VI.B.1 | mixte |
| R259 | volume nul et coplanarité | remarque | L2:l329 | VI.B.1 | garder L2 |
| R260 | quatre points coplanaires | corollaire | L1:l532,L3:l328 | VI.B.1 | mixte |
| R261 | base de l'espace et produit mixte non nul | corollaire | L7:l848,L7:l854-858 | VI.B.1 | garder L7 |
| R262 | base directe et produit mixte strictement positif | proposition | L2:l331,L3:l330-332 | VI.B.1 | mixte |
| R263 | trilinéarité du produit mixte | proposition + preuve | L1:l435-443,L1:l445-451,L2:l69-71,L3:l345-351,L7:l824-838 | VI.B.2 | mixte, démonstration HP PT/PTSI |
| R264 | antisymétrie du produit mixte | proposition + preuve | L1:l482-498,L1:l500-506,L2:l69-71,L3:l334-342,L7:l905-913 | VI.B.2 | mixte, démonstration HP PT/PTSI |
| R265 | permutation circulaire d'une liste | définition | L7:l917-923 | VI.B.2 | garder L7 |
| R266 | permutation circulaire et signes des six permutations | corollaire + preuve | L1:l508-520,L7:l915,L7:l925-928 | VI.B.2 | mixte |
| R267 | produit mixte en base orthonormée directe | théorème + preuve | L1:l455-461,L1:l463-467,L1:l471,L2:l75-77,L3:l353-359,L7:l862-868 | VI.B.3 | mixte, démonstration HP PT/PTSI |
| R268 | développement selon la première colonne | méthode | L7:l870-876,L7:l878-885 | VI.B.3 | garder L7 |
| R269 | règle de Sarrus, trois présentations | méthode | L1:l474-476,L1:l478,L2:l336-352,L7:l887-889,l893-901,L7:l891,L7:l903 | VI.B.3 | mixte |
| R270 | équation avec un déterminant d'ordre trois | exemple | L2:l354-362 | VI.B.3 | garder L2 |
| R271 | déterminant indépendant de la base orthonormée directe, espace | théorème | L7:l1380-1384,L7:l1386-1388 | VI.B.3 | garder L7 |

# Extraits des sources

## L1 p. 6, lignes 268-540
### Résultats admis

- Si $\vec{u}$ et $\vec{v}$ sont deux vecteurs non colinéaires, il existe un vecteur $\vec{n}$ non nul tel que l'ensemble des vecteurs orthogonaux à $\vec{u}$ et $\vec{v}$ soit la droite $\operatorname{Vect}(\vec{n})$.

![Figure](figures/geometrie-de-l-espace-1-p6-5.jpg)

- Avec les mêmes notations, l'ensemble des vecteurs orthogonaux à $\vec{n}$ est alors le plan $\operatorname{Vect}(\vec{u},\vec{v})$.

### 1 Définition

Définition 5

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace.

- Si $\vec{u}$ et $\vec{v}$ ne sont pas colinéaires, on définit le produit vectoriel de $\vec{u}$ et $\vec{v}$, noté $\vec{u} \wedge \vec{v}$, comme l'unique vecteur $\vec{n}$ orthogonal au plan vectoriel $\operatorname{Vect}(\vec{u}, \vec{v})$, de norme $\| \vec{u} \| \| \vec{v} \| |\sin (\vec{u}, \vec{v})|$, et tel que $(\vec{u}, \vec{v}, \vec{n})$ soit une base directe.

- Si les vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires, on pose $\vec{u} \wedge \vec{v} = \vec{0}$.

<!-- p. 7 -->
### Point méthode

- Deux vecteurs sont colinéaires si, et seulement si, leur produit vectoriel est nul.

- Trois points $A$, $B$ et $C$ sont alignés si, et seulement si, $\overrightarrow{AB} \wedge \overrightarrow{AC} = \vec{0}$.

### Remarques

- Si deux vecteurs unitaires $\vec{i}$ et $\vec{j}$ sont orthogonaux, alors la famille $(\vec{i},\vec{j},\vec{i}\wedge\vec{j})$ est une base orthonormée directe de l'espace.

![Figure](figures/geometrie-de-l-espace-1-p7-1.jpg)

- L'aire d'un parallélogramme (ABDC) étant $AB \times AC \times |\sin \theta|$,

où θ est l'angle entre $\overrightarrow{AB}$ et $\overrightarrow{AC}$, on en dé-

duit qu'elle est égale à la norme de $\overrightarrow{AB} \wedge \overrightarrow{AC}$.

- On obtient ainsi l'aire du triangle (ABC) :

$$
\mathcal {A}_{A B C} = \frac {1}{2} \big \| \overrightarrow {A B} \wedge \overrightarrow {A C} \big \|.
$$

![Figure](figures/geometrie-de-l-espace-1-p7-2.jpg)

Ex. 3. Soit $(\vec{i},\vec{j},\vec{k})$ une base orthonormée directe de l'espace. Alors on a :

$$
\vec {\imath} \wedge \vec {\jmath} = \vec {k}, \quad \vec {\jmath} \wedge \vec {k} = \vec {\imath} \quad \text { et } \quad \vec {k} \wedge \vec {\imath} = \vec {\jmath}.
$$

Ex. 4. La propriété $\forall\theta\in\mathbb{R}\quad\cos^{2}\theta+\sin^{2}\theta=1$ implique que, pour tous vecteurs $\vec{u}$ et $\vec{v}$ :

$$
\| \vec {u} \wedge \vec {v} \|^{2} + (\vec {u} \cdot \vec {v})^{2} = \| \vec {u} \|^{2} \| \vec {v} \|^{2}.
$$

### 2 Propriétés

Proposition 5 (Antisymétrie) \_\_\_\_

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs. On a :

$$
\vec {u} \wedge \vec {v} = -\vec {v} \wedge \vec {u}.
$$

Démonstration. Le résultat est immédiat si $\vec{u}$ et $\vec{v}$ sont colinéaires.

S'ils ne sont pas colinéaires, alors $\vec{u} \wedge \vec{v}$ et $\vec{v} \wedge \vec{u}$ ont même direction, même norme et sont de sens contraire. Donc $\vec{u} \wedge \vec{v} = -\vec{v} \wedge \vec{u}$.

Proposition 6 (Bilinéarité)

Soit $\vec{u}$, $\vec{v}$ et $\vec{w}$ trois vecteurs ainsi que $(\lambda, \mu) \in \mathbb{R}^2$. On a :

- $\vec{u} \wedge (\lambda \vec{v} + \mu \vec{w}) = \lambda (\vec{u} \wedge \vec{v}) + \mu (\vec{u} \wedge \vec{w})$ ;

- $(\lambda\vec{v}+\mu\vec{w})\wedge\vec{u}=\lambda(\vec{v}\wedge\vec{u})+\mu(\vec{w}\wedge\vec{u}).$

.Démonstration (non exigible) page 636.

<!-- p. 8 -->
### Chapitre 17. Géométrie élémentaire de l'espace

En vue de la proposition suivante, rappelons la notation de la page 117 :

$$
\left| \begin{array}{cc} a & c \\ b & d \end{array} \right| = a d - b c.
$$

Proposition

$$
7
$$

Soit $\vec{u}\left|\begin{array}{c}u_{1}\\ u_{2}\\ u_{3}\end{array}\right.$ et $\vec{v}\left|\begin{array}{c}v_{1}\\ v_{2}\\ v_{3}\end{array}\right.$ deux vecteurs dont les coordonnées sont données dans une base

orthonormée directe ( $\vec{\imath}$, $\vec{\jmath}$, $\vec{k}$ )

Les coordonnées du vecteur $\vec{u} \wedge \vec{v}$ dans la base $(\vec{i}, \vec{j}, \vec{k})$ sont alors :

$$
\left(\left| \begin{array}{cc} u_{2} & v_{2} \\ u_{3} & v_{3} \end{array} \right|,-\left| \begin{array}{cc} u_{1} & v_{1} \\ u_{3} & v_{3} \end{array} \right|, \left| \begin{array}{cc} u_{1} & v_{1} \\ u_{2} & v_{2} \end{array} \right|\right).
$$

.Démonstration page 637-

Remarque On peut également écrire ces coordonnées de façon « plus symétrique » :

Exo 17.2

$$
\left(\left| \begin{array}{cc} u_{2} & v_{2} \\ u_{3} & v_{3} \end{array} \right|, \left| \begin{array}{cc} u_{3} & v_{3} \\ u_{1} & v_{1} \end{array} \right|, \left| \begin{array}{cc} u_{1} & v_{1} \\ u_{2} & v_{2} \end{array} \right|\right).
$$

### IV Produit mixte

### 1 Définition

Définition 6

Le produit mixte de trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ de l'espace est le réel :

$$
[ \vec {u}, \vec {v}, \vec {w} ] = (\vec {u} \land \vec {v}) \cdot \vec {w}.
$$

Ex. 5. Soit $\vec{u}$ et $\vec{v}$ deux vecteurs. Alors :

$$
[ \vec {u}, \vec {u}, \vec {v} ] = [ \vec {u}, \vec {v}, \vec {u} ] = [ \vec {v}, \vec {u}, \vec {u} ] = 0.
$$

En effet, $\vec{u} \wedge \vec{u} = \vec{0}$ et le vecteur $\vec{u}$ est orthogonal aux vecteurs $\vec{u} \wedge \vec{v}$ et $\vec{v} \wedge \vec{u}$.

Ex. 6. Si $(\vec{i}, \vec{j}, \vec{k})$ est une base orthonormée directe de l'espace, alors :

$$
[ \vec {\imath}, \vec {\jmath}, \vec {k} ] = (\vec {\imath} \wedge \vec {\jmath}) \cdot \vec {k} = \vec {k} \cdot \vec {k} = \| \vec {k} \|^{2} = 1.
$$

<!-- p. 9 -->
### Interprétation en terme de volume

Le volume d'un parallélépipède construit sur les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{AD}$ est $\left|\left[\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}\right]\right|$.

En effet, le volume du parallélépipède est le produit de l'aire A du parallélogramme de base construit sur les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ et de la hauteur qui est égale à $|\vec{n} \cdot \overrightarrow{AD}|$ où $\vec{n}$ est un vecteur unitaire normal au plan contenant A, B et C.

![Figure](figures/geometrie-de-l-espace-1-p9-1.jpg)

Comme $\overrightarrow{AB} \wedge \overrightarrow{AC} = \pm \mathcal{A}\vec{n}$, le volume du parallélépipède est donné par :

$$
\mathcal {V} = \mathcal {A} | \vec {n} \cdot \overrightarrow {A D} | = | (\overrightarrow {A B} \wedge \overrightarrow {A C}) \cdot \overrightarrow {A D} | = | [ \overrightarrow {A B}, \overrightarrow {A C}, \overrightarrow {A D} ] |.
$$

### 2 Propriétés

Proposition 8 (Trilinéarité)

Soit $\vec{u},\vec{v},\vec{w},\vec{x}$ et $\vec{y}$ des vecteurs ainsi que $(\lambda ,\mu)\in \mathbb{R}^2$. Alors on a :

- $[\lambda\vec{x}+\mu\vec{y},\vec{v},\vec{w}]=\lambda[\vec{x},\vec{v},\vec{w}]+\mu[\vec{y},\vec{v},\vec{w}]$ ;

- $[\vec{u}, \lambda\vec{x} + \mu\vec{y}, \vec{w}] = \lambda[\vec{u}, \vec{x}, \vec{w}] + \mu[\vec{u}, \vec{y}, \vec{w}]$ ;

- $[\vec{u},\vec{v},\lambda\vec{x}+\mu\vec{y}]=\lambda[\vec{u},\vec{v},\vec{x}]+\mu[\vec{u},\vec{v},\vec{y}]$.

Démonstration.

$$
\begin{array}{r l} \bullet & \text { On a } [ \lambda \vec {x} + \mu \vec {y}, \vec {v}, \vec {w} ] = ((\lambda \vec {x} + \mu \vec {y}) \wedge \vec {v}) \cdot \vec {w} \\ & = (\lambda \vec {x} \wedge \vec {v} + \mu \vec {y} \wedge \vec {v}) \cdot \vec {w} \quad \text {(bilinéarité du produit vectoriel)} \\ & = \lambda (\vec {x} \wedge \vec {v}) \cdot \vec {w} + \mu (\vec {y} \wedge \vec {v}) \cdot \vec {w} \quad \text {(bilinéarité du produit scalaire)} \\ & = \lambda [ \vec {x}, \vec {v}, \vec {w} ] + \mu [ \vec {y}, \vec {v}, \vec {w} ]. \end{array}
$$

- Les deux points restants se démontrent de la même façon.

Proposition 9

Si, dans une base orthonormée directe, les vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ ont pour coordonnées respectivement $(u_1, u_2, u_3)$, $(v_1, v_2, v_3)$ et $(w_1, w_2, w_3)$, alors :

$$
\left[ \vec {u}, \vec {v}, \vec {w} \right] = u_{1} v_{2} w_{3} + u_{2} v_{3} w_{1} + u_{3} v_{1} w_{2} - u_{3} v_{2} w_{1} - u_{1} v_{3} w_{2} - u_{2} v_{1} w_{3}.
$$

Démonstration. Découle de l'expression du produit scalaire et du produit vectoriel dans une base orthonormée directe qui donnent :

$$
(\vec {u} \wedge \vec {v}) \cdot \vec {w} = (u_{2} v_{3} - u_{3} v_{2}) w_{1} + (u_{3} v_{1} - u_{1} v_{3}) w_{2} + (u_{1} v_{2} - u_{2} v_{1}) w_{3}.
$$

Notation Cette expression du produit mixte est notée $\left|\begin{array}{ccc}u_{1}&v_{1}&w_{1}\\ u_{2}&v_{2}&w_{2}\\ u_{3}&v_{3}&w_{3}\end{array}\right|$.

<!-- p. 10 -->
### Remarque

Cette formule peut se retrouver à l'aide de la règle de Sarrus : on recopie, sous sa troisième ligne, les deux premières lignes du tableau formé des coordonnées des trois vecteurs, puis l'on effectue les produits en diagonale, chacun étant compté positivement ou négativement, selon le schéma ci-contre.

![Figure](figures/geometrie-de-l-espace-1-p10-1.jpg)

Exo 17.3

La propriété suivante montre qu'échanger deux vecteurs dans un produit mixte le change en son opposé.

Proposition 10 (Antisymétrie)

Soit $\vec{u},\vec{v}$ et $\vec{w}$ trois vecteurs. Alors on a :

$$
[ \vec {v}, \vec {u}, \vec {w} ] = - [ \vec {u}, \vec {v}, \vec {w} ]
$$

$[\vec{w},\vec{v},\vec{u}]=-[\vec{u},\vec{v},\vec{w}]$ (échange de $\vec{w}$ et $\vec{u}$)

et

$$
[ \vec {u}, \underset {\biguplus} {\vec {w}}, \vec {v} ] = - [ \vec {u}, \vec {v}, \vec {w} ].
$$

Démonstration. En reprenant la formule de la proposition 9 de la page précédente, on a :

$$
[ \vec {v}, \vec {u}, \vec {w} ] = v_{1} u_{2} w_{3} + v_{2} u_{3} w_{1} + v_{3} u_{1} w_{2} - v_{3} u_{2} w_{1} - v_{1} u_{3} w_{2} - v_{2} u_{1} w_{3} = - [ \vec {u}, \vec {v}, \vec {w} ]
$$

et l'on procède de même pour obtenir les deux autres relations.

Ex. 7. Étant donné trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$, on a :

$$
[ \vec {u}, \vec {v}, \vec {w} ] = [ \vec {v}, \vec {w}, \vec {u} ] = [ \vec {w}, \vec {u}, \vec {v} ].
$$

En effet, en appliquant deux fois la propriété d'antisymétrie, on a :

$$
[ \vec {v}, \vec {w}, \vec {u} ] = - [ \vec {u}, \vec {w}, \vec {v} ] = [ \vec {u}, \vec {v}, \vec {w} ].
$$

Proposition 11

Exo 17.4

Trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont coplanaires si, et seulement si, le produit mixte $[\vec{u},\vec{v},\vec{w}]$ est nul.

-Démonstration page 637.

Ex. 8. Quatre points A, B, C et D appartiennent à un même plan si, et seulement si, les trois vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{AD}$ sont coplanaires, c'est-à-dire si, et seulement si, $\left[\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD}\right] = 0$.

<!-- p. 11 -->
### V Plans et droites

Dans cette section, l'espace est muni d'un repère orthonormé direct $(O, \vec{i}, \vec{j}, \vec{k})$.

## L1 p. 20, lignes 1040-1127
- Soit maintenant $\vec{u},\vec{v}$ et $\vec{w}$ trois vecteurs ainsi que $\lambda$ et $\mu$ deux réels. Notons $(x,y,z)$ et $(x^{\prime},y^{\prime},z^{\prime})$ les coordonnées respectives de $\vec{v}$ et $\vec{w}$ dans la base $(\vec{i},\vec{j},\vec{k})$ du lemme précédent. Alors le vecteur $\lambda \vec{v} +\mu \vec{w}$ a pour coordonnées $(\lambda x + \mu x^{\prime},\lambda y + \mu y^{\prime},\lambda z + \mu z^{\prime})$ dans la base $(\vec{i},\vec{j},\vec{k})$ et l'on a, d'après le lemme :

$$
\begin{array}{r l} & {\vec {u} \cdot (\lambda \vec {v} + \mu \vec {w}) = \| \vec {u} \| (\lambda z + \mu z^{\prime})} \\ & {\qquad = \lambda \| \vec {u} \| z + \mu \| \vec {u} \| z^{\prime} = \lambda \vec {u} \cdot \vec {v} + \mu \vec {u} \cdot \vec {w}.} \end{array}
$$

- Le second point de cette proposition se déduit du premier grâce à la propriété de symétrie du produit scalaire.

Proposition 6 On commence par établir le lemme qui suit.

Lemme

Soit $\vec{u}$ un vecteur de l'espace et $(\vec{i},\vec{j},\vec{k})$ une base orthonormée directe de l'espace telle que $\vec{u}=||\vec{u}||\vec{k}$.

Alors, pour tout vecteur $\vec{v}$ de coordonnées $(x,y,z)$ dans la base $(\vec{i},\vec{j},\vec{k})$, on a :

$$
\vec {u} \wedge \vec {v} = \| \vec {u} \| (-y \vec {\imath} + x \vec {\jmath}).
$$

Démonstration du lemme. Tout d'abord, le résultat est vrai si les vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires; en effet, dans ce cas, on a $\vec{u} \wedge \vec{v} = \vec{0} = \| \vec{u} \| (-y\vec{i} + x\vec{j})$ car :

- si $\vec{u}=\vec{0}$, alors $\|\vec{u}\|=0$ ;

- si $\vec{u} \neq \vec{0}$, alors la colinéarité de $\vec{u}$ et $\vec{v}$ donne $x = y = 0$.

<!-- p. 21 -->
Supposons dans la suite $\vec{u}$ et $\vec{v}$ non colinéaires. En notant $\theta$ l'angle $(\vec{u},\vec{v})$, le vecteur $\vec{v}$ se décompose sous la forme :

$$
\vec {v} = \left\| \vec {v} \right\| \cos \theta \vec {k} + \vec {w}
$$

où $\vec{w} = x\vec{i} + y\vec{j}$ est un vecteur du plan (Oxy) de norme $\|\vec{v}\|\sin\theta$.

Posons $\vec{n} = \| \vec{u}\| (-y\vec{i} + x\vec{j})$ et montrons que $\vec{u} \wedge \vec{v} = \vec{n}$. Le vecteur $\vec{n}$ est orthogonal aux vecteurs $\vec{u}$ et $\vec{v}$ et vérifie :

![Figure](figures/geometrie-de-l-espace-1-p21-1.jpg)

$$
\| \vec {n} \| = \| \vec {u} \| \sqrt {x^{2} + y^{2}} = \| \vec {u} \| \left| \left| \| \vec {v} \| \sin \theta \vec {w} \right| \right| = \| \vec {u} \| \| \vec {v} \| | \sin \theta |.
$$

![Figure](figures/geometrie-de-l-espace-1-p21-2.jpg)

De plus, la base $(\vec{u},\vec{v},\vec{n})$ est directe puisque $\vec{u}$ et $\vec{k}$ sont colinéaires de même sens, que $(\vec{i},\vec{j},\vec{k})$ est directe et que les vecteurs $\vec{w}$ et $\vec{n}$ se déduisent respectivement de $\|v\|\sin\theta\vec{i}$ et de $\|v\|\sin\theta\vec{j}$ par une même rotation dans le plan (Oxy).

Par définition, on a donc $\vec{u} \wedge \vec{v} = \vec{n}$, ce qui conclut.

- Soit maintenant $\vec{u},\vec{v}$ et $\vec{w}$ trois vecteurs ainsi que $\lambda$ et $\mu$ deux réels. Notons $(x,y,z)$ et $(x^{\prime},y^{\prime},z^{\prime})$ les coordonnées de $\vec{v}$ et $\vec{w}$ dans la base $(\vec{i},\vec{j},\vec{k})$ du lemme. Alors le vecteur $\lambda \vec{v} +\mu \vec{w}$ a pour coordonnées $(\lambda x + \mu x^{\prime},\lambda y + \mu y^{\prime},\lambda z + \mu z^{\prime})$ dans la base $(\vec{i},\vec{j},\vec{k})$ et d'après le lemme, on a :

$$
\begin{array}{r l} & {\vec {u} \wedge (\lambda \vec {v} + \mu \vec {w}) = \| \vec {u} \| \big ((\lambda x + \mu x^{\prime}) \vec {\jmath} - (\lambda y + \mu y^{\prime}) \vec {\imath} \big)} \\ & {\qquad = \lambda (\| \vec {u} \| (x \vec {\jmath} - y \vec {\imath}) + \mu \| \vec {u} \| (x^{\prime} \vec {\jmath} - y^{\prime} \vec {\imath}) = \lambda \vec {u} \wedge \vec {v} + \mu \vec {u} \wedge \vec {w}.} \end{array}
$$

- Le second point de cette proposition est une conséquence directe de la propriété d'antisymétrie et du premier point.

Proposition 7 On reprend les résultats de l'exemple 3 de la page 623. La bilinéarité et l'antisymétrie du produit vectoriel donnent alors :

$$
\begin{array}{r l} & {\vec {u} \wedge \vec {v} = (u_{1} \vec {\imath} + u_{2} \vec {\jmath} + u_{3} \vec {k}) \wedge (v_{1} \vec {\imath} + v_{2} \vec {\jmath} + v_{3} \vec {k})} \\ & {\qquad = (u_{1} v_{2} - u_{2} v_{1}) \vec {\imath} \wedge \vec {\jmath} + (u_{2} v_{3} - u_{3} v_{2}) \vec {\jmath} \wedge \vec {k} + (u_{3} v_{1} - u_{1} v_{3}) \vec {k} \wedge \vec {\imath}} \\ & {\qquad = (u_{1} v_{2} - u_{2} v_{1}) \vec {k} + (u_{2} v_{3} - u_{3} v_{2}) \vec {\imath} + (u_{3} v_{1} - u_{1} v_{3}) \vec {\jmath}.} \end{array}
$$

### Proposition 11

- Supposons les vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ coplanaires. Sans perte de généralité, on peut supposer que $\vec{w} \in \operatorname{Vect}(\vec{u}, \vec{v})$, c'est-à-dire qu'il existe $(\lambda, \mu) \in \mathbb{R}^2$ tel que $\vec{w} = \lambda \vec{u} + \mu \vec{v}$. Par trilinéarité puis en utilisant l'exemple 5 de la page 624, on a :

$$
[ \vec {u}, \vec {v}, \vec {w} ] = [ \vec {u}, \vec {v}, \lambda \vec {u} + \mu \vec {v} ] = \lambda [ \vec {u}, \vec {v}, \vec {u} ] + \mu [ \vec {u}, \vec {v}, \vec {v} ] = 0.
$$

- Réciproquement, supposons le produit mixte $[\vec{u},\vec{v},\vec{w}]$ nul. Cela signifie que $(\vec{u}\wedge \vec{v})\cdot \vec{w} = 0$, autrement dit les vecteurs $\vec{u}\wedge \vec{v}$ et $\vec{w}$ sont orthogonaux.

\* Si les vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires, alors les vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont coplanaires.

\* Sinon, l'orthogonalité des vecteurs $\vec{w}$ et $\vec{u} \wedge \vec{v}$ impliquent que $\vec{w} \in \operatorname{Vect}(\vec{u}, \vec{v})$ (cf. deuxième résultat admis page 622).

Dans les deux cas, les vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont coplanaires.

<!-- p. 22 -->
### Chapitre 17. Géométrie élémentaire de l'espace

### Proposition 12

- Commençons par montrer que $\mathcal{P}$ n'est pas l'ensemble vide.

## L2 p. 1, lignes 36-85
Théorème 15.2.— Expression du produit scalaire en BON —. Soit $\mathcal{B} = (\vec{e}_1, \vec{e}_2, \vec{e}_3)$ une base orthonormée de $\mathbb{R}^3$. Si $\vec{u}$ et $\vec{u}$ sont les vecteurs de coordonnées respectives $(u_1, u_2, u_3)$ et $(v_1, v_2, v_3)$ alors

$$
\vec {u} \cdot \vec {v} = u_{1} \times v_{1} + u_{2} \times v_{2} + u_{3} \times v_{3}
$$

### Produit vectoriel

Définition : Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace. On appelle

- produit vectoriel de $\vec{u}$ et $\vec{v}$ le vecteur, noté $\vec{u} \wedge \vec{v}$ défini par $\|\vec{u}\|\|\vec{v}\|\sin(\vec{u},\vec{v}) \cdot \vec{n}$ avec $\vec{n}$ est le vecteur unitaire directement orthogonal à $\vec{u}$ et $\vec{v}$ lorsque les vecteurs sont non colinéaires et $\vec{0}$ sinon.

Proposition 15.3.— Propriétés du produit vectoriel —.

- Le produit vectoriel est bilinéaire et antisymétrique (c'est-à-dire $\vec{u} \wedge \vec{v} = -\vec{v} \wedge \vec{u}$ ).

- Deux vecteurs sont colinéaires si et seulement si leur produit vectoriel est nul.

<!-- p. 2 -->
Théorème 15.4.— Expression du produit vectoriel en BOND —. Soit $\mathcal{B} = (\vec{e}_1, \vec{e}_2, \vec{e}_3)$ une base orthonormée directe de $\mathbb{R}^3$. Si $\vec{u}$ et $\vec{u}$ sont les vecteurs de coordonnées respectives $(u_1, u_2, u_3)$ et $(v_1, v_2, v_3)$ alors

$$
\boxed {\vec {u} \wedge \vec {v} = \left| \begin{array}{cc} u_{2} & v_{2} \\ u_{3} & v_{3} \end{array} \right| \cdot \vec {e}_{1} - \left| \begin{array}{cc} u_{1} & v_{1} \\ u_{3} & v_{3} \end{array} \right| \cdot \vec {e}_{2} + \left| \begin{array}{cc} u_{1} & v_{1} \\ u_{2} & v_{2} \end{array} \right| \cdot \vec {e}_{3}}
$$

### Produit mixte dans l'espace orienté

Définition : Soit $\vec{u}$, $\vec{v}$ et $\vec{w}$ trois vecteurs de l'espace $R^{3}$. On appelle produit mixte des trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ comme le nombre :

$$
[ \vec {u}, \vec {v}, \vec {w} ] = (\vec {u} \wedge \vec {v} \cdot \vec {w}).
$$

Proposition 15.5.— Propriétés du produit mixte —.

- Le produit vectoriel est trilinéaire et alternée (l'échange de deux vecteurs alterne le signe : $[\vec{v},\vec{u},\vec{w}] = -[\vec{u},\vec{v},\vec{w}] = [\vec{w},\vec{v},\vec{u}]$ par exemple).

- Trois vecteurs sont coplanaires si et seulement si leur produit mixte est nul.

Théorème 15.6.— Expression du produit mixte en BOND —. Soit $\mathcal{B} = (\vec{e}_1, \vec{e}_2, \vec{e}_3)$ une base orthonormée directe de $\mathbb{R}^3$. Si $\vec{u}, \vec{v}$ et $\vec{w}$ sont les vecteurs de coordonnées respectives $(u_1, u_2, u_3)$, $(v_1, v_2, v_3)$ et $(w_1, w_2, w_3)$ alors

$\boxed{[\vec{u},\vec{v},\vec{w}]=\left|\begin{matrix}u_{2}&v_{2}\\ u_{3}&v_{3}\end{matrix}\right|\cdot w_{1}-\left|\begin{matrix}u_{1}&v_{1}\\ u_{3}&v_{3}\end{matrix}\right|\cdot w_{2}+\left|\begin{matrix}u_{1}&v_{1}\\ u_{2}&v_{2}\end{matrix}\right|\cdot w_{3}}$

### Plans de l'espace

### Définition et caractérisations d'un plan

Définition : Soit $A \in \mathbb{R}^{3}$, $(\vec{u}, \vec{v})$ un couple de vecteurs non colinéaires de $\mathbb{R}^{3}$. Le plan affine passant par $A$ et dirigé par $\vec{u}$ et $\vec{v}$ est l'ensemble

$$

## L2 p. 5, lignes 273-370
où nous avons noté $\vec{u}_{\varphi} = \cos \varphi \cdot \vec{i} + \sin \varphi \cdot \vec{j}$ le vecteur polaire d'angle $\varphi$ dans le plan $\mathcal{P}(O, \vec{i}, \vec{j})$.

<!-- p. 6 -->
### Produits scalaires, vectoriels et de mixte

### Produit vectoriel

Méthode 15.2.— Comment interpréter géométriquement un produit vectoriel
Soit $\vec{u}$ et $\vec{v}$ deux vecteurs non colinéaires, $\vec{u} \wedge \vec{v}$ est le vecteur non nul caractérisé par :

- sa norme, $\| \vec{u} \wedge \vec{v} \| = \| \vec{u} \| \| \vec{v} \| | \sin(\vec{u}, \vec{v}) |$, c'est l'aire du parallélogramme engendré par les vecteurs;

- sa direction, $\vec{u} \wedge \vec{v}$ est orthogonal à $\vec{u}$ et $\vec{v}$ ;

- son sens, $(\vec{u},\vec{v},\vec{u}\wedge \vec{v})$ est une base directe de $\mathbb{R}^3$.

![Figure](figures/geometrie-de-l-espace-2-p6-1.jpg)

### Méthode 15.3.— Comment calculer un produit vectoriel

Soit $\vec{u} = (u_1, u_2, u_3)$ et $\vec{v} = (v_1, v_2, v_3)$ deux vecteurs de l'espace $\mathbb{R}^3$ rapporté à une base orthonormée. Les trois coordonnées du produit vectoriel $\vec{u} \wedge \vec{v}$ s'expriment à l'aide de déterminants $2 \times 2$.

① Écrire les coordonnées de $\vec{u}$ et $\vec{v}$ dans un tableau à 3 lignes et 2 colonnes

$$
\left| \begin{array}{cc} u_{1} & v_{1} \\ u_{2} & v_{2} \\ u_{3} & v_{3} \end{array} \right|
$$

② Calculer les trois déterminants d'ordre 2 extraits en warrant successivement les lignes 1, 2 et 3 :

$$
\left| \begin{array}{cc} u_{2} & v_{2} \\ u_{3} & v_{3} \end{array} \right| = u_{2} v_{3} - u_{3} v_{2};
$$

$$
\left| \begin{array}{cc} u_{1} & v_{1} \\ u_{3} & v_{3} \end{array} \right| = u_{1} v_{3} - u_{3} v_{1};
$$

$$
\left| \begin{array}{cc} u_{1} & v_{1} \\ u_{2} & v_{2} \end{array} \right| = u_{1} v_{2} - u_{2} v_{1}
$$

3 Attention à l'aternance de signe pour la composante dans la direction de $\vec{j}$ :

$$
\vec {u} \wedge \vec {v} \left( \begin{array}{c} u_{2} v_{3} - u_{3} v_{2} \\ -u_{1} v_{3} + u_{3} v_{1} \\ u_{1} v_{2} - u_{2} v_{1} \end{array} \right)
$$

### Produit mixte

☐ Méthode 15.4.— Comment interpréter géométriquement un produit mixte
Soit $\vec{u}, \vec{v}, \vec{w}$ trois vecteurs de $R^{3}$, alors

$|[[\vec{u},\vec{v},\vec{w})]|$ est le volume du parallélépipède construit sur $\vec{u},\vec{v}$ et $\vec{w}$

▶ Ce volume est nul si et seulement si les vecteurs $\vec{u}, \vec{v}$ et $\vec{w}$ sont coplanaires.

▶ Ce volume est strictement positif si et seulement si la famille $(\vec{u}, \vec{v}, \vec{w})$ est une base directe.

![Figure](figures/geometrie-de-l-espace-2-p6-2.jpg)

<!-- p. 7 -->
### Méthode 15.5.— Comment calculer un produit mixte

Soit $\vec{u} = (u_1, u_2, u_3)$, $\vec{v} = (v_1, v_2, v_3)$ et $\vec{w} = (w_1, w_2, w_3)$ trois vecteurs de l'espace $\mathbb{R}^3$ rapporté à une base orthonormée. Pour calculer le produit mixte $[\vec{u}, \vec{v}, \vec{w}]$ :

1 Écrire les coordonnées de $\vec{u}$, $\vec{v}$ et $\vec{w}$ en colonnes, pour former un tableau à trois lignes et trois colonnes :

$$
\left| \begin{array}{ccc} u_{1} & v_{1} & w_{1} \\ u_{2} & v_{2} & w_{2} \\ u_{3} & v_{3} & w_{3} \end{array} \right|
$$

② Recopier les deux premières colonnes à droite de la troisième.

③ Considérer les trois diagonales descendantes vers le bas à droite issues des trois premiers coefficients de la première ligne puis effectuer les trois produits des trois coefficients rencontrés par diagonale et en faire la somme : résultat noté $\alpha$.

4 Considérer les trois diagonales descendantes vers le bas à gauche issues des trois derniers coefficients de la première ligne puis effectuer les trois produits des trois coefficients rencontrés par diagonale et en faire la somme : résultat noté $\beta$.

5 Calculer $\alpha - \beta$ : le résultat donne le produit mixte (règle de Sarrus).

Exemple : résoudre l'équation $\left|\begin{array}{ccc}1 & 2 & \lambda \\ 0 & \lambda & 2 \\ -\lambda & -1 & 1\end{array}\right|=0$, d'inconnue $\lambda$ dans R.

On obtient en fonction de $\lambda : \left| \begin{array}{ccc} 1 & 2 & \lambda \\ 0 & \lambda & 2 \\ -\lambda & -1 & 1 \end{array} \right| = \lambda^3 - 3\lambda + 2$. Une solution évidente est $\lambda = 1$. On

factorise par $(\lambda-1):\lambda^{3}-3\lambda+2=(\lambda-1)\cdot(\lambda^{2}+\lambda-2)=(\lambda-1)^{2}\cdot(\lambda+2)$. L'équation admet exactement deux solutions réelles (dont une solution double!):

$$
\lambda = 1 \quad \mathrm{et} \quad \lambda = -2.
$$

### Plans de l'espace

Méthode 15.6.— Comment déterminer l’équation cartésienne d’un plan
Pour obtenir l’équation cartésienne d’un plan, on utilise la proposition 15.7. Tout dépend du mode de définition du plan P.

![Figure](figures/geometrie-de-l-espace-2-p7-1.jpg)

## L3 p. 4, lignes 131-367
Proposition 16.3 (Distance dans une base orthonormale).

Si A et B sont deux points de coordonnées $A(x_{A}, y_{A}, z_{A})$ et $B(x_{B}, y_{B}, z_{B})$ dans un repère orthonormé, alors :

$$
A B = \sqrt {(x_{B} - x_{A})^{2} + (y_{B} - y_{A})^{2} + (z_{B} - z_{A})^{2}}.
$$

Définition 16.8 (Produit vectoriel).

Soient $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace.

On définit le produit vectoriel de $\vec{u}$ et $\vec{v}$ par :

$$
\vec {u} \wedge \vec {v} = \left\{ \begin{array}{l l} \vec {w} & s i \vec {u} e t \vec {v} n o n n u l s e t n o n c o l i n é a i r e s \\ \vec {0} & s i n o n \end{array} \right.
$$

avec $\vec{w}$ un vecteur orthogonal au plan vectoriel dirigé par $\vec{u}$ et $\vec{v}$ et vérifiant :

(i) $(\vec{u}, \vec{v}, \vec{w})$ est une base directe;

(ii) $\|\vec{w}\|=\|\vec{u}\|\|\vec{v}\|\left|\sin(\vec{u},\vec{v})\right|$.

![Figure](figures/geometrie-de-l-espace-4-p4-1.jpg)

Remarques.

— $\|\vec{u}\wedge\vec{v}\|^{2}+(\vec{u}\cdot\vec{v})^{2}=\|\vec{u}\|^{2}\times\|\vec{v}\|^{2}$ (Identité de Lagrange).

<!-- p. 5 -->
— $\vec{u} \perp \vec{v} \iff \|\vec{u} \wedge \vec{v}\| = \|\vec{u}\| \times \|\vec{v}\|$.

— Si $(\vec{u}, \vec{v})$ est une base orthonormée du plan, alors $(\vec{u}, \vec{v}, \vec{u} \wedge \vec{v})$ est une base orthonormée directe de l'espace.

— Si $(\vec{i}, \vec{j}, \vec{k})$ est une base orthonormée directe de l'espace, alors :

$$
\vec {i} \wedge \vec {j} = \vec {k}, \quad \vec {j} \wedge \vec {k} = \vec {i}, \quad \vec {k} \wedge \vec {i} = \vec {j}.
$$

- Le produit vectoriel de deux vecteurs du plan $\mathbf{R}^2$ n'a pas de sens.

- Le produit vectoriel de deux vecteurs de l'espace est un vecteur de l'espace et non un scalaire.

Attention : Le produit vectoriel de deux vecteurs du plan $\mathbf{R}^2$ n'a pas de sens. Le produit vectoriel de deux vecteurs de l'espace est un vecteur de l'espace et non un scalaire.

Proposition 16.4 (Produit vectoriel et colinéarité).

Soient $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace, on a :

$$
\vec {u} \text { et } \vec {v} \text { colinéaires } \iff \vec {u} \wedge \vec {v} = \vec {0}.
$$

Proposition 16.5 (Expression dans une base orthonormale directe).

Si $\vec{u}$ et $\vec{v}$ sont deux vecteurs de coordonnées respectives $(x,y,z)$ et $(x',y',z')$ dans une base orthonormée directe de l'espace, alors le vecteur $\vec{u} \wedge \vec{v}$ a pour coordonnées dans cette b.o.n.d :

$$
\left(y z^{\prime} - y^{\prime} z, z x^{\prime} - z^{\prime} x, x y^{\prime} - x^{\prime} y\right).
$$

PREUVE. Notons $\vec{w} = \vec{u} \wedge \vec{v}$, et $(a, b, c)$ ses coordonnées.

$\vec{w}$ est orthogonal à $\vec{u}$ et $\vec{v}$, on a donc $\vec{u} \cdot \vec{w} = 0$ et $\vec{v} \cdot \vec{w} = 0$. On en déduit que :

$$
a x + b y + c z = a x^{\prime} + b y^{\prime} + c z^{\prime} = 0,
$$

et par suite que, si on élimine c, ou b, ou a dans les deux équations précédentes :

$$
a \left(x z^{\prime} - x^{\prime} z\right) + b \left(y z^{\prime} - y^{\prime} z\right) = a \left(x y^{\prime} - x^{\prime} y\right) + c \left(z y^{\prime} - z^{\prime} y\right) = b \left(y x^{\prime} - y^{\prime} x\right) + c \left(z x^{\prime} - z^{\prime} x\right) = 0.
$$

Si tous les déterminants sont nuls, $\vec{u}$ et $\vec{v}$ sont colinéaires, $\vec{w} = \vec{0}$ et la formule est vérifiée.

Sinon, on suppose par exemple que $yz' - y'z \neq 0$, et on note $\alpha = \frac{a}{yz' - y'z}$.

En remplaçant dans les égalités, on trouve :

$$
b = \alpha (x^{\prime} z - x z^{\prime}) \text { et } c = \alpha (x y^{\prime} - x^{\prime} y).
$$

D'autre part, on a :

$$
\| \vec {w} \|^{2} = \| \vec {u} \|^{2} \| \vec {v} \|^{2} \sin^{2} (\vec {u}; \vec {v}) = \| \vec {u} \|^{2} \| \vec {v} \|^{2} (1 - \cos^{2} (\vec {u}; \vec {v})) = \| \vec {u} \|^{2} \| \vec {v} \|^{2} - (\vec {u} \cdot \vec {v})^{2},
$$

ce qui nous donne :

$$
a^{2} + b^{2} + c^{2} = \left(x^{2} + y^{2} + z^{2}\right) \left(x^{\prime 2} + y^{\prime 2} + z^{\prime 2}\right) - \left(x x^{\prime} + y y^{\prime} + z z^{\prime}\right)^{2}.
$$

Après calculs, on trouve $\alpha^{2}=1$, et comme on sait par exemple que $\vec{i} \wedge \vec{j}=\vec{k}$, on obtient finalement $\alpha=1$, ce qui nous donne bien le résultat énoncé.

<!-- p. 6 -->
Remarque. On peut écrire

$$
\left( \begin{array}{c} x \\ y \\ z \end{array} \right) \wedge \left( \begin{array}{c} x^{\prime} \\ y^{\prime} \\ z^{\prime} \end{array} \right) = \left( \begin{array}{c} \left| \begin{array}{cc} y & y^{\prime} \\ z & z^{\prime} \end{array} \right| \\ -\left| \begin{array}{cc} x & x^{\prime} \\ z & z^{\prime} \\ x & x^{\prime} \\ y & y^{\prime} \end{array} \right| \end{array} \right).
$$

Proposition 16.6 (Antisymétrie et bilinéarité).

Soient $\vec{u} = x\vec{i} + y\vec{j} + z\vec{k}$, $\vec{v}$ et $\vec{w}$ des vecteurs de l'espace et $\lambda, \mu \in \mathbf{R}$, on a les propriétés suivantes :

(i) Antisymétrie :

$$
\vec {u} \wedge \vec {v} = - (\vec {v} \wedge \vec {u}).
$$

(ii) Linéarité par rapport à chaque variable :

$$
\begin{array}{l l} \vec {u} \wedge (\lambda \vec {v} + \mu \vec {w}) = & \lambda (\vec {u} \wedge \vec {v}) + \mu (\vec {u} \wedge \vec {w}) \\ (\lambda \vec {u} + \mu \vec {v}) \wedge \vec {w} = & \lambda (\vec {u} \wedge \vec {w}) + \mu (\vec {v} \wedge \vec {w}). \end{array}
$$

PREUVE. Soient $\vec{u} = x\vec{i} + y\vec{j} + z\vec{k}$, $\vec{v} = x'\vec{i} + y'\vec{j} + z'\vec{k}$, $\vec{w} = x''\vec{i} + y''\vec{j} + z''\vec{k}$ et $\lambda, \mu \in \mathbf{R}$.

(i) Il suffit d'utiliser la formule précédente pour obtenir :

$$
\begin{array}{r c l} \vec {u} \wedge \vec {v} & = & (x \vec {i} + y \vec {j} + z \vec {k}) \wedge (x^{\prime} \vec {i} + y^{\prime} \vec {j} + z^{\prime} \vec {k}) \\ & = & (y z^{\prime} - z y^{\prime}) \vec {i} + (z x^{\prime} - x z^{\prime}) \vec {j} + (x y^{\prime} - y x^{\prime}) \vec {k} \\ & = & - (y^{\prime} z - z^{\prime} y) \vec {i} - (z^{\prime} x - x^{\prime} z) \vec {j} - (x^{\prime} y - y^{\prime} x) \vec {k} \\ & = & - (\vec {v} \wedge \vec {u}). \end{array}
$$

(ii) D'autre part, on a :

$$
\begin{array}{l} \vec {u} \wedge (\lambda \vec {v} + \mu \vec {w}) = (x \vec {i} + y \vec {j} + z \vec {k}) \wedge \Big ((\lambda x^{\prime} + \mu x^{\prime \prime}) \vec {i} + (\lambda y^{\prime} + \mu y^{\prime \prime}) \vec {j} + (\lambda z^{\prime} + \mu z^{\prime \prime}) \vec {k} \Big) \\ = (y (\lambda z^{\prime} + \mu z^{\prime \prime}) - z (\lambda y^{\prime} + \mu y^{\prime \prime})) \vec {i} + (z (\lambda x^{\prime} + \mu x^{\prime \prime}) - x (\lambda z^{\prime} + \mu z^{\prime \prime})) \vec {j} \\ \qquad + (x (\lambda y^{\prime} + \mu y^{\prime \prime}) - y (\lambda x^{\prime} + \mu x^{\prime \prime})) \vec {k} \\ = \lambda \Big ((y z^{\prime} - z y^{\prime}) \vec {i} + (z x^{\prime} - x z^{\prime}) \vec {j} + (x y^{\prime} - y x^{\prime}) \vec {k} \Big) \\ + \mu \Big ((y z^{\prime \prime} - z y^{\prime \prime}) \vec {i} + (z x^{\prime \prime} - x z^{\prime \prime}) \vec {j} + (x y^{\prime \prime} - y x^{\prime \prime}) \vec {k} \Big) \\ = \lambda (\vec {u} \wedge \vec {v}) + \mu (\vec {u} \wedge \vec {w}). \end{array}
$$

ce qui nous donne l'antisymétrie et la linéarité par rapport à la première variable. Il suffit ensuite d'écrire :

$$
\begin{array}{r c l} (\lambda \vec {u} + \mu \vec {v}) \wedge \vec {w} & = & -\vec {w} \wedge (\lambda \vec {u} + \mu \vec {v}) \\ & = & - (\lambda (\vec {w} \wedge \vec {u}) + \mu (\vec {w} \wedge \vec {v})) \\ & = & \lambda (\vec {u} \wedge \vec {w}) + \mu (\vec {v} \wedge \vec {w}) \end{array}
$$

pour finir de montrer la bilinéarité.

<!-- p. 7 -->

Proposition 16.7 (Interprétation géométrique du produit vectoriel).

Soient A, B, C trois points de l'espace. Alors l'aire du triangle ABC est donnée par :

$$
\mathscr {A} (A B C) = \frac {\| \overrightarrow {A B} \wedge \overrightarrow {A C} \|}{2}.
$$

### 3 Produit mixte ou déterminant

Définition 16.9 (Définition du produit mixte).

Soient $\vec{u}$, $\vec{v}$ et $\vec{w}$ trois vecteurs de l'espace.

On appelle produit mixte ou déterminant de $\vec{u}$, $\vec{v}$ et $\vec{w}$, le réel défini par :

$$
\det (\vec {u}, \vec {v}, \vec {w}) = [ \vec {u}, \vec {v}, \vec {w} ] = \vec {u} \cdot (\vec {v} \wedge \vec {w}).
$$

Remarque. On a aussi $[\vec{u}, \vec{v}, \vec{w}] = (\vec{u} \wedge \vec{v}) \cdot \vec{w}$.

Attention

— Le produit mixte de deux vecteurs de l'espace n'a pas de sens.

$\geqslant$ — Le produit mixte de trois vecteurs de l'espace est un scalaire.

Proposition 16.8 (Interprétation géométrique du produit mixte).

Soient A, B, C et D quatre points tels que $\vec{u} = \overrightarrow{AB}$, $\vec{v} = \overrightarrow{AC}$ et $\vec{w} = \overrightarrow{AD}$.

Alors $\left|[\vec{u},\vec{v},\vec{w}]\right|$ représente le volume d'un parallélépipède dont les côtés sont construits avec les trois vecteurs.

![Figure](figures/geometrie-de-l-espace-4-p7-2.jpg)

Proposition 16.9 (Produit mixte et coplanarité).

Soient $\vec{u}$, $\vec{v}$ et $\vec{w}$ trois vecteurs de l'espace.

$$
\vec {u}, \vec {v} e t \vec {w} c o p l a n a i r e s \iff [ \vec {u}, \vec {v}, \vec {w} ] = 0.
$$

Remarque. Quatre points A, B, C et D de l'espace sont sur un même plan si, et seulement si, $\det(\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD}) = 0$.

Proposition 16.10 (Base directe).

Soient $\vec{u}$, $\vec{v}$ et $\vec{w}$ trois vecteurs non coplanaires. Alors la base ( $\vec{u}$, $\vec{v}$, $\vec{w}$ ) est une base directe si, et seulement si, det( $\vec{u}$, $\vec{v}$, $\vec{w}$ ) > 0.

Proposition 16.11 (Antisymétrie - Trilinéarité).

Soient $\vec{u}$, $\vec{u}_{1}$, $\vec{u}_{2}$, $\vec{v}$ et $\vec{w}$ des vecteurs de l'espace, et $\lambda, \mu \in \mathbf{R}$.

(i) Si l'on permute deux vecteurs dans un produit mixte, ce dernier change de signe :

$$
[ \vec {v}, \vec {u}, \vec {w} ] = - [ \vec {u}, \vec {v}, \vec {w} ], [ \vec {u}, \vec {w}, \vec {v} ] = - [ \vec {u}, \vec {v}, \vec {w} ], [ \vec {w}, \vec {v}, \vec {u} ] = - [ \vec {u}, \vec {v}, \vec {w} ].
$$

<!-- p. 8 -->
(ii) Le produit mixte est linéaire par rapport aux trois vecteurs :

$$
[ \lambda \vec {u}_{1} + \mu \vec {u}_{2}, \vec {v}, \vec {w} ] = \lambda [ \vec {u}_{1}, \vec {v}, \vec {w} ] + \mu [ \vec {u}_{2}, \vec {v}, \vec {w} ].
$$

(De même pour les deux autres variables).

Proposition 16.12 (Expression dans une base orthonormée directe).

Soient $(\vec{i},\vec{j},\vec{k})$ une base orthonormée directe de l'espace et $\vec{u},\vec{v},\vec{w}$ trois vecteurs de coordonnées respectives $(x,y,z),(x',y',z')$ et $(x'',y'',z'')$ dans cette base. Alors :

$$
\det (\vec {u}, \vec {v}, \vec {w}) = [ \vec {u}, \vec {v}, \vec {w} ] = \left| \begin{array}{ccc} x & x^{\prime} & x^{\prime \prime} \\ y & y^{\prime} & y^{\prime \prime} \\ z & z^{\prime} & z^{\prime \prime} \end{array} \right| = x \left| \begin{array}{cc} y^{\prime} & y^{\prime \prime} \\ z^{\prime} & z^{\prime \prime} \end{array} \right| - y \left| \begin{array}{cc} x^{\prime} & x^{\prime \prime} \\ z^{\prime} & z^{\prime \prime} \end{array} \right| + z \left| \begin{array}{cc} x^{\prime} & x^{\prime \prime} \\ y^{\prime} & y^{\prime \prime} \end{array} \right|.
$$

### 4 Plans

Proposition 16.13 (Caractérisation d'un plan de l'espace).

Un plan P est entièrement déterminé :

(i) soit par la donnée de trois points non alignés A, B et C. Le plan P est donc l'ensemble des points M tels que les points $\overrightarrow{AM}, \overrightarrow{AB}$ et $\overrightarrow{AC}$ sont coplanaires :

## L7 p. 6, lignes 217-239
- Th : Aire d'un parallélogramme construit sur deux vecteurs non colinéaires.

- Th : Volume d'un parallélépipède construit sur trois vecteurs non coplanaires.

### SAVOIR-FAIRE

- Démontrer la colinéarité (ou non) de deux vecteurs du plan en utilisant le produit mixte.

- Démontrer la colinéarité (ou non) de deux vecteurs de l'espace en utilisant le produit vectoriel.

- Démontrer la coplanarité (ou non) de trois vecteurs de l'espace en utilisant le produit mixte.

- Démontrer qu'une base de trois vecteurs est orthonormée directe en utilisant le produit vectoriel.

- Calculer l'aire d'un parallélogramme, d'un triangle en utilisant le produit vectoriel.

### CONNAÎTRE

- Déf : Cercle et disque du plan, sphère et boule de l'espace.

– Déf : Droite du plan et de l'espace, vecteur normal à une droite, droite vectorielle, droite affine.

– Th : Représentation paramétrique d'une droite dans le plan et dans l'espace.

## L7 p. 12, lignes 642-699
Soit $\mathfrak{B} = (\vec{i};\vec{j})$ une base orthonormale directe du plan. Soit $\vec{u} = x.\vec{i} + y.\vec{j}$ et $\vec{v} = x'.\vec{i} + y'.\vec{j}$. Alors $[\vec{u};\vec{v}] = xy' - yx'$.

On trouvera parfois la notation $\begin{vmatrix} x & x' \\ y & y' \end{vmatrix}$, qui permet de visualiser au brouillon, le « produit en croix » : $\begin{vmatrix} x & x' \\ y & y' \end{vmatrix}$. Cette formule peut vous rappeler des souvenirs.

En effet, en seconde, on pouvait voir que deux vecteurs $\vec{u}\binom{x}{y}$ et $\vec{v}\binom{x}{y'}$ étaient colinéaires si et seulement si $xy' - x'y = 0$. Cela venait du fait que l'on disait que les coordonnées étaient proportionnelles. C'est-à-dire que les coordonnées formaient un tableau de proportionnalité. Le produit des diagonales étaient égaux : $xy' = x'y$.

<!-- p. 13 -->
Propriété

Théorème : Nullité du produit vectoriel dans l'espace

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs de l'espace.

Le produit vectoriel  $\vec{u} \wedge \vec{v}$  est nul ssi l'un des deux vecteurs est nul ou les deux vecteurs sont colinéaires.

### 2. Produit vectoriel (dans l'espace)

Rappel : Un vecteur est entièrement déterminé par la donnée de sa norme, sa direction et son sens.

### 2.1. Norme

Comme son nom l'indique et contrairement au produit scalaire, le produit vectoriel de deux vecteurs $\vec{u}$ et $\vec{v}$ de l'espace est un vecteur noté $\vec{u} \wedge \vec{v}$.

Définition : Norme d'un produit vectoriel

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs de l'espace.

La norme du produit vectoriel de  $\vec{u}$  et  $\vec{v}$  est :

- Si  $\vec{u}$  et  $\vec{v}$  sont non nuls : ||  $\vec{u} \wedge \vec{v}$  || = ||  $\vec{u}$  ||.||  $\vec{v}$  ||.| sin( $\vec{u}$ ;  $\vec{v}$ ) |.

- Si  $\vec{u} = \vec{0}$  ou  $\vec{v} = \vec{0}$  : ||  $\vec{u} \wedge \vec{v}$  || = 0.

Remarques : • On fera bien sûr attention à la présence de la valeur absolue, car la norme doit être positive !
• Ici aussi, on a deux expressions dans la définition, selon que les vecteurs sont nuls ou pas.

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace.

$\mathrm{Si}||\vec{u}||=||\vec{v}||=1$ et $\vec{u}$ et $\vec{v}$ orthogonaux, alors $\|\vec{u}\wedge\vec{v}\|=1$.

Autrement dit, le produit vectoriel de deux vecteurs qui forment une base orthonormale est normé.

Conséquence immédiate : Colinéarité dans l'espace

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs non nuls de l'espace.

$\vec{u}$  et  $\vec{v}$  sont colinéaires  $\Leftrightarrow \vec{u} \wedge \vec{v} = \vec{0}$.

ATTENTION ! On n'a pas encore défini entièrement le produit vectoriel de deux vecteurs de l'espace. On a déjà défini sa norme. Il reste à définir sa direction et son sens.

### 2.2. Direction et sens

Définition : « Règle des trois doigts »

La « règle des trois doigts » est la suivante :

On dit qu'une base de trois vecteurs écrits dans l'ordre ( $\vec{u}$ ;  $\vec{v}$ ;  $\vec{w}$ )

## L7 p. 13, lignes 705-975
Le deuxième vecteur est en position de l'index

Le troisième vecteur est en position du majeur

de la main droite.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p13-2.jpg)

$$
\wedge \vec {v} = \vec {0}.
$$

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace. Si $\vec{u}=\vec{0}$ ou $\vec{v}=\vec{0}$, ou les vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires, alors $\vec{u}\wedge\vec{v}=\vec{0}$. Or le vecteur nul a certes une norme (égale à 0), mais n'a ni direction, ni sens.

Supposons que $\vec{u} \neq \vec{0}$, $\vec{v} \neq \vec{0}$ et $\vec{u}$ et $\vec{v}$ non colinéaires. Ainsi les vecteurs $\vec{u}$ et $\vec{v}$ définissent alors un plan.

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de l'espace, non nuls et non colinéaires.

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

Alors $\vec{u} \wedge \vec{v} = -(yz' - y'z)\vec{i} - (xz' - x'z)\vec{j} + (xy' - x'y)\vec{k}$.

### 2.3. Propriétés

- Antisymétrie ou anticommutativité : Pour tout couple de vecteurs ($\vec{u}$ ; $\vec{v}$), on a $\vec{v} \wedge \vec{u} = -(\vec{u} \wedge \vec{v})$.

- Distributivité sur l'addition : Pour tout triplet de vecteurs ($\vec{u}$ ; $\vec{v}$ ; $\vec{w}$), on a :

$\vec{u} \wedge (\vec{v} + \vec{w}) = (\vec{u} \wedge \vec{v}) + (\vec{u} \wedge \vec{w})$ et ($\vec{u} + \vec{v}$) $\wedge$ $\vec{w} = (\vec{u} \wedge \vec{w}) + (\vec{v} \wedge \vec{w})$.

- Multiplication externe : Pour tout couple de vecteurs ($\vec{u}$ ; $\vec{v}$) et tout réel $a$, on a :

$(a\vec{u}) \wedge \vec{v} = \vec{u} \wedge (a\vec{v}) = a(\vec{u} \wedge \vec{v})$.

- Bilinéarité : Le produit vectoriel dans l'espace est linéaire par rapport au 1$^{\text{er}}$ vecteur et par rapport au 2$^{\text{nd}}$. Pour tout triplet de vecteurs ($\vec{u}$ ; $\vec{v}$ ; $\vec{w}$) et tout couple de réels ($\lambda$; $\mu$), on a :

$(\lambda\vec{u} + \mu\vec{v}) \wedge \vec{w} = \lambda(\vec{u} \wedge \vec{w}) + \mu(\vec{v} \wedge \vec{w})$ et $\vec{u} \wedge (\lambda\vec{v} + \mu\vec{w}) = \lambda(\vec{u} \wedge \vec{v}) + \mu(\vec{u} \wedge \vec{w})$.

### 2.4. Bases orthonormales

Propriété

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs normés et orthogonaux de l'espace.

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

$$
\vec {u} \wedge \vec {v} = \left| \begin{array}{cc} y & y^{\prime} \\ z & z^{\prime} \end{array} \right| \vec {i} - \left| \begin{array}{cc} x & x^{\prime} \\ z & z^{\prime} \end{array} \right| \vec {j} + \left| \begin{array}{cc} x & x^{\prime} \\ y & y^{\prime} \end{array} \right| \vec {k}.
$$

$\underline{\text{Remarque}} : \text{Soit } \mathfrak{B} = (\vec{i} ; \vec{j} ; \vec{k}) \text{ une base orthonormale indirecte de l'espace. Soit } \vec{u}\begin{pmatrix} x \\ y \\ z \end{pmatrix}_B \text{ et } \vec{v}\begin{pmatrix} x' \\ y' \\ z' \end{pmatrix}_B.$

### 2.5. Double produit vectoriel (exercice)

La formule suivante n'est pas à connaître par cœur. Mais il faut savoir qu'elle existe et savoir la démontrer si elle est demandée.

Théorème : Formule du double produit vectoriel

Soit  $\vec{u}$,  $\vec{v}$  et  $\vec{w}$  trois vecteurs de l'espace.

$\vec{u} \wedge (\vec{v} \wedge \vec{w}) = (\vec{u}. \vec{w}) \vec{v} - (\vec{u}. \vec{v}) \vec{w}.$

### 3. Produit mixte dans l'espace 3. 1. Définition

Définition : Produit mixte dans l'espace

Soit  $\vec{u}$,  $\vec{v}$  et  $\vec{w}$  trois vecteurs de l'espace.

Le produit mixte de  $\vec{u}$,  $\vec{v}$,  $\vec{w}$  est le réel noté  $[\vec{u} ; \vec{v} ; \vec{w}]$  défini par :

$[\vec{u} ; \vec{v} ; \vec{w}] = \vec{u}.(\vec{v} \wedge \vec{w}).$

<!-- p. 15 -->
Conséquence immédiate

Si l’un des vecteurs  $\vec{u}$,  $\vec{v}$  ou  $\vec{w}$  est nul, alors  $[\vec{u} ; \vec{v} ; \vec{w}] = 0$.

### 3.2. Linéarité

Soit $\vec{u},\vec{v},\vec{w},\vec{u}^{\prime},\vec{v}^{\prime}$ et $\vec{w}^{\prime}$ six vecteurs de l'espace. Le produit mixte est distributif par rapport à chacun des trois vecteurs. $\begin{array}{l}[[\vec{u} +\vec{u}^{\prime};\vec{v};\vec{w}] = [\vec{u};\vec{v};\vec{w}] + [\vec{u}^{\prime};\vec{v};\vec{w} ].\\ [[\vec{u};\vec{v} +\vec{v}^{\prime};\vec{w}] = [\vec{u};\vec{v};\vec{w}] + [\vec{u};\vec{v}^{\prime};\vec{w} ].\\ [[\vec{u};\vec{v};\vec{w} +\vec{w}^{\prime}] = [\vec{u};\vec{v};\vec{w}] + [\vec{u};\vec{v};\vec{w} ]. \end{array}$

Propriété : Multiplication externe

Soit $\vec{u}$, $\vec{v}$ et $\vec{w}$ trois vecteurs de l'espace. Soit $a \in \mathbb{R}$. Le produit mixte est compatible avec le produit externe. $[a\vec{u} ; \vec{v} ; \vec{w}] = [\vec{u} ; a\vec{v} ; \vec{w}] = [\vec{u} ; \vec{v} ; a\vec{w}] = a[\vec{u} ; \vec{v} ; \vec{w}]$.

Soit $\vec{u},\vec{v},\vec{w},\vec{u}^{\prime},\vec{v}^{\prime}$ et $\vec{w}^{\prime}$ six vecteurs de l'espace. Soit $(\lambda ;\mu)\in \mathbb{R}^{2}$. Le produit mixte est linéaire par rapport à chacun des trois vecteurs.

- $[\lambda \vec{u} +\mu \vec{u}^{\prime};\vec{v};\vec{w}] = \lambda [\vec{u};\vec{v};\vec{w}] + \mu [\vec{u}^{\prime};\vec{v};\vec{w} ]$

- $[\vec{u};\lambda \vec{v} +\mu \vec{v}^{\prime};\vec{w}] = \lambda [\vec{u};\vec{v};\vec{w}] + \mu [\vec{u};\vec{v}^{\prime};\vec{w} ]$

- $[\vec{u};\vec{v};\lambda \vec{w} +\mu \vec{w}^{\prime}] = \lambda [\vec{u};\vec{v};\vec{w}] + \mu [\vec{u};\vec{v};\vec{w} ].$

### 3. 3. Vecteurs coplanaires

Théorème : Produit mixte nul dans l'espace

Soit $\vec{u}$, $\vec{v}$ et $\vec{w}$ trois vecteurs de l'espace.

Le produit mixte $[\vec{u} ; \vec{v} ; \vec{w}]$ est nul ssi l'un des vecteurs est nul ou deux vecteurs sont colinéaires ou les trois vecteurs sont coplanaires.

ie ssi ($\vec{u} , \vec{v} , \vec{w}$) n'est pas une base de l'espace.

Conséquence immédiate : Coplanarité de trois vecteurs de l'espace

Soit  $\vec{u}$,  $\vec{v}$  et  $\vec{w}$  trois vecteurs de l'espace, non nuls, non colinéaires deux à deux.  $\vec{u}$,  $\vec{v}$  et  $\vec{w}$  sont coplanaires  $\Leftrightarrow [\vec{u} ; \vec{v} ; \vec{w}] = 0$.

Conséquence immédiate : Base ou pas base ?

Soit  $\vec{u}$,  $\vec{v}$  et  $\vec{w}$  trois vecteurs de l'espace.

( $\vec{u}$ ;  $\vec{v}$ ;  $\vec{w}$ ) est une base de l'espace  $\Leftrightarrow [\vec{u} ; \vec{v} ; \vec{w}] \neq 0$.

### 3.4. Expression analytique du produit mixte

Théorème : Produit mixte par les coordonnées

Soit $\mathfrak{B} = (\vec{i};\vec{j};\vec{k})$ une base orthonormale directe de l'espace.

Soit $\vec{u} = x.\vec{i} + y.\vec{j} + z.\vec{k}$ et $\vec{v} = x'.\vec{i} + y'.\vec{j} + z'.\vec{k}$ et $\overrightarrow{w} = x''.\vec{i} + y''.\vec{j} + z''.\vec{k}$. Alors $[\vec{u};\vec{v};\overrightarrow{w}] = x(y'z'' - y''z') - y(x'z'' - x''z') + z(x'y' - x''y').$

Remarque : On trouvera parfois la notation  $[\vec{u} ; \vec{v} ; \vec{w}] = \begin{vmatrix} x & x' & x'' \\ y & y' & y'' \\ z & z' & z'' \end{vmatrix}$.

Voici trois moyens mnémotechniques de calcul de produit mixte de trois vecteurs de l'espace :

- En réinvestissant la notation du produit mixte dans le plan, qui illustre le « produit en croix » :

$$
[ \vec {u} ; \vec {v} ; \vec {w} ] = x. \left| \begin{array}{cc} y^{\prime} & y^{\prime \prime} \\ z^{\prime} & z^{\prime \prime} \end{array} \right| - y. \left| \begin{array}{cc} x^{\prime} & x^{\prime \prime} \\ z^{\prime} & z^{\prime \prime} \end{array} \right| + z. \left| \begin{array}{cc} x^{\prime} & x^{\prime \prime} \\ y^{\prime} & y^{\prime \prime} \end{array} \right|.
$$

- Méthode du développement selon la $1^{\text{ère}}$ colonne :

On prend successivement chaque valeur de la première colonne et on barre la ligne et la colonne correspondantes. On multiplie alors la valeur choisie par le produit en croix qui reste :

<!-- p. 16 -->
$$
[ \vec {u}; \vec {v}; \vec {w} ] = \left| \begin{array}{ccc} x & x^{\prime} & x^{\prime \prime} \\ y & y^{\prime} & y^{\prime \prime} \\ z & z^{\prime} & z^{\prime \prime} \end{array} \right| - \left| \begin{array}{ccc} x & x^{\prime} & x^{\prime \prime} \\ y & y^{\prime} & y^{\prime \prime} \\ z & z^{\prime} & z^{\prime \prime} \end{array} \right| + \left| \begin{array}{ccc} x & x^{\prime} & x^{\prime \prime} \\ y & y^{\prime} & y^{\prime \prime} \\ z & z^{\prime} & z^{\prime \prime} \end{array} \right|
$$

- Méthode dite « de Sarrus » :

1ère façon de présenter. On recopie les coordonnées des trois vecteurs, en colonne, côte à côte. Et on recopie dessous les abscisses et les ordonnées. On ajoute les produits des valeurs des trois diagonales principales et on soustrait les produits des trois diagonales secondaires :

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p16-1.jpg)

$$
\text { Pour trouver } x y^{\prime} z^{\prime \prime} + y z^{\prime} x^{\prime \prime} + z x^{\prime} y^{\prime \prime} - z y^{\prime} x^{\prime \prime} - x z^{\prime} y^{\prime \prime} - y x^{\prime} z^{\prime \prime}.
$$

$2^{nde}$ façon de présenter.

On ajoute les produits des diagonales principales schématisés ainsi :

On soustrait les produits des diagonales secondaires, schématisées ainsi :

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p16-2.jpg)

### Conséquences

- Lorsqu'on intervertit deux vecteurs, on change le signe du produit mixte.

Par exemple

$$
[ \vec {u}; \vec {v}; \vec {w} ] = - [ \vec {u}; \vec {w}; \vec {v} ].
$$

- Lorsqu'on effectue une permutation circulaire des vecteurs, on ne change pas le signe du produit mixte. Par exemple : $[\vec{u} ; \vec{v} ; \vec{w}] = [\vec{w} ; \vec{u} ; \vec{v}] = [\vec{v} ; \vec{w} ; \vec{u}]$.

Rappel : On appelle permutation circulaire d'éléments d'une liste, un « roulement » des éléments schématisé ainsi :

$$
(x_{1}; x_{2}; x_{3}; \dots ; x_{n})
$$

Par exemple, une permutation circulaire de $(x_{1}; x_{2}; x_{3}; x_{4})$ est $(x_{2}; x_{3}; x_{4}; x_{1})$, ou encore $(x_{4}; x_{1}; x_{2}; x_{3})$. Cela revient à choisir un quadruplet dans la liste (infinie ?) suivante : $x_{1}; x_{2}; x_{3}; x_{4}; x_{1}; x_{2}; x_{3}$ ...

Remarque : • Si on intervertit deux vecteurs, deux fois de suites dans un produit mixte, on ne change pas le signe. Normal ! Interverter deux fois de suite deux vecteurs, cela revient à faire une permutation circulaire des vecteurs.

- Ainsi, sur les six permutations possibles de trois vecteurs, trois donnent des produits mixtes égaux à une valeur $p$ et les trois autres des produits mixtes valent $-p$.
Autrement écrit, $[\vec{u} ; \vec{v} ; \vec{w}] = [\vec{w} ; \vec{u} ; \vec{v}] = [\vec{v} ; \vec{w} ; \vec{u}] = -[\vec{u} ; \vec{w} ; \vec{v}] = -[\vec{v} ; \vec{u} ; \vec{w}] = -[\vec{w} ; \vec{v} ; \vec{u}]$.

<!-- p. 17 -->
### 4. Géométrie

4.1. Surface

### Théorème : Aire d'un parallélogramme

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs non nuls de l'espace. Le parallélogramme construit sur $\vec{u}$ et $\vec{v}$ a pour aire $\| \vec{u} \wedge \vec{v} \|$.

### Conséquence

Soit $ABC$ un triangle dans l'espace. Alors l'aire de $ABC$ est $\frac{1}{2} \| \overrightarrow{AB} \wedge \overrightarrow{AC} \|$.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p17-1.jpg)

Remarque : L'aire du triangle ABC est $\frac{1}{2} \parallel \overrightarrow{AB} \wedge \overrightarrow{AC} \parallel = \frac{1}{2} \parallel \overrightarrow{BA} \wedge \overrightarrow{BC} \parallel = \frac{1}{2} \parallel \overrightarrow{CA} \wedge \overrightarrow{CB} \parallel \ldots$

Remarque : Si ABC est un triangle du plan muni du repère orthonormal direct $\mathcal{R} = (O; \rightarrow, )$.

Alors, on plonge le plan dans l'espace muni du repère orthonormal direct $\mathcal{R}' = (O; \to,^l, L)$.

Ce qui fait que : si $A(x_{A};y_{A})$, $B(x_{B};y_{B})$ et $C(x_{C};y_{C})$ dans $\mathcal{R}$, alors $A(x_{A};y_{A};0)$, $B(x_{B}^{l};y_{B}^{l};0)$ et $C(x_{C};y_{C};0)$ dans $\mathcal{R}'$. Ainsi l'aire de $ABC$ est égale à $\frac{1}{2}\parallel\overrightarrow{AB}\wedge\overrightarrow{AC}\parallel$.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p17-2.jpg)

On a alors deux façons de calculer l'aire d'un parallélogramme (ou d'un tringle) dans le plan :

- Avec la valeur absolue du produit mixte.

- Avec la norme du produit vectoriel en ayant pris soin de plonger le plan dans l'espace.

### 4.2. Volume

Théorème : Volume d'un parallélépipède

Soit $\vec{u}$, $\vec{v}$ et $\vec{w}$ trois vecteurs non nuls de l'espace.

Le parallélépipède construit sur $\vec{u}$, $\vec{v}$ et $\vec{w}$ a pour volume $|\vec{u} ;\vec{v} ;\vec{w} ]$ |.

<!-- p. 18 -->
### 1. Cercles et sphères

### 1. 1. Cercles et disques du plan

Rappel : Un cercle du plan est défini comme l'ensemble des points équidistants à un point, appelé centre du cercle. Conséquence : Un cercle est donc défini par un point (son centre) et un réel ≥ 0 (le rayon du cercle).

## L7 p. 24, lignes 1372-1396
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
