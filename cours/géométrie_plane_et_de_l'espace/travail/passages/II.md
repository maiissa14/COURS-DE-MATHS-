# Dossier de la partie II

## Plan

I. Vecteurs et repérage dans le plan
II. Produit scalaire et produit mixte dans le plan
  A. Produit scalaire dans le plan
    1. Définition et orthogonalité
    2. Propriétés algébriques et identités
    3. Expressions en coordonnées
  B. Produit mixte dans le plan orienté
    1. Définition, colinéarité et aire
    2. Propriétés algébriques et expression
III. Droites du plan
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

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | | Écrire « orthonormé » (et non « orthonormal »), virgules et non points-virgules dans les couples, bases et produits mixtes. |
| D2 | toutes | | Une équation cartésienne s'écrit toujours avec second membre nul : ax + by + c = 0. Les exemples de L5 (ax + by = c) gardent leurs résultats, réécrits sous cette forme si l'énoncé général est utilisé ; dans les formules de L5, remplacer c par -c. |
| D6 | toutes | | Dans le plan les angles sont orientés, modulo 2π. Dans l'espace ils ne le sont pas et sont pris dans [0, π], donc leur sinus est positif ou nul. |
| D7 | I, II, V | R5,R53,R211 | Le vecteur nul est colinéaire, et orthogonal, à tout vecteur. Les énoncés de colinéarité et d'orthogonalité valent pour des vecteurs quelconques, même si L6 et L7 les supposent non nuls. |
| D8 | II | R52 | L6 l213 : lire « norme de u fois norme de v », sans carré. L6 l223 : la dernière parenthèse est (norme de u + norme de v) au carré. |
| D9 | II | R55,R71 | L6 l160 et l311 : le second facteur est x'i + y'j. |
| D10 | II | R75 | L4 l430 : le parallélogramme est ABDC, et non ABCD. |
| D11 | II | R57 | L7 l556 : la première formule donne i' = a i + b j ; la nouvelle base est (i', j'). |
| D12 | II, VI | R73,R271 | La mention « hors programme » de L7 vise un autre programme : aucune mention dans le cours. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| geometrie-du-plan-1-p4-4.jpg | triangle équilatéral, angle π/3 | R40 |
| geometrie-du-plan-1-p6-6.jpg | angle de j vers i égal à -π/2 | R62 |
| geometrie-du-plan-1-p6-8.jpg | parallélogramme ABCD et ses diagonales | R48 |
| geometrie-du-plan-1-p6-9.jpg | triangle ABC rectangle en A | R50 |
| geometrie-du-plan-1-p7-1.jpg | parallélogramme indirect, sin θ négatif, hauteur | R66 |
| geometrie-du-plan-1-p7-2.jpg | parallélogramme direct, sin θ positif, hauteur | R66 |
| geometrie-du-plan-1-p8-1.jpg | triangle ABC, moitié du parallélogramme ABDC | R75, R67 |
| geometrie-du-plan-1-p17-1.jpg | v dans la base (i, j) avec u selon i, abscisse de v | R42 |
| geometrie-du-plan-1-p17-2.jpg | v dans la base (i, j) avec u selon i, ordonnée de v | R69 |
| geometrie-du-plan-4-p6-1.jpg | parallélogramme sur u et v, hauteur CH | R66 |
| geometrie-du-plan-et-de-l-espace-3-p9-1.jpg | projeté H de C sur (AB), même sens | R36 |
| geometrie-du-plan-et-de-l-espace-3-p9-2.jpg | projeté H de C sur (AB), sens contraires | R36 |
| geometrie-du-plan-et-de-l-espace-3-p9-3.jpg | projetés H et K, égalité AB.AH = AK.AC | R37 |
| geometrie-du-plan-et-de-l-espace-3-p11-2.jpg | vecteur u dans deux bases orthonormales | R57 |
| geometrie-du-plan-et-de-l-espace-3-p12-1.jpg | parallélogramme ABDC construit sur u et v, base indirecte | R66 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L4:l150-436 | vecteurs du plan orienté ; angles orientés |
| L4:l907-1026 | démonstrations dans le plan orienté |
| L5:l1-161 | géométrie du plan ; angles orientés |
| L6:l61-817 | le plan est muni d'un repère orthonormé direct (O, i, j) ; angles orientés |
| L7:l297-396 | vecteurs du plan ou de l'espace |
| L7:l573-647 | vecteurs du plan orienté |
| L7:l1212-1228 | géométrie du plan, repère orthonormal direct |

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
| R32 | produit scalaire de deux vecteurs du plan | définition | L4:l152-162,L5:l26,L6:l92-98,L7:l301-309 | II.A.1 | mixte |
| R33 | carré scalaire et norme | propriété | L4:l164-166,L6:l100,L7:l297,L7:l343-345 | II.A.1 | mixte |
| R34 | norme nulle et vecteur nul | propriété | L7:l347-351 | II.A.1 | garder L7 |
| R35 | cosinus de l'angle de deux vecteurs non nuls | propriété | L7:l177-179,l185,L7:l311-315 | II.A.1 | garder L7 |
| R36 | produit scalaire et projeté orthogonal | propriété | L5:l28-34,L6:l102-108,L7:l370-384,L7:l386,L7:l388 | II.A.1 | mixte |
| R37 | égalité AB.AH et AK.AC avec deux projetés | corollaire | L7:l390-394,L7:l396 | II.A.1 | garder L7 |
| R38 | orthogonalité de deux vecteurs et produit scalaire nul | théorème | L4:l182-184,L5:l38-40,L6:l110-112,L7:l319-321,L7:l323-327 | II.A.1 | mixte |
| R39 | triangle rectangle et produit scalaire nul | remarque | L6:l114 | II.A.1 | garder L6 |
| R40 | produit scalaire dans un triangle équilatéral | exemple | L4:l186-192,L4:l194 | II.A.1 | garder L4 |
| R41 | symétrie du produit scalaire dans le plan | proposition + preuve | L4:l201-209,L5:l43-47,L6:l116-125,L7:l331 | II.A.2 | mixte |
| R42 | produit scalaire avec un vecteur porté par i | lemme + preuve | L4:l911-923,L4:l925 | II.A.2 | garder L4 |
| R43 | bilinéarité du produit scalaire dans le plan | proposition + preuve | L4:l211-221,L4:l909,l927-933,L5:l43-47,L6:l127-135,L7:l333-341 | II.A.2 | mixte |
| R44 | normes de la somme et de la différence | proposition + preuve | L4:l241-247,L4:l255-265,L4:l267-275,L5:l49-55,L6:l137-143,L7:l353-359 | II.A.2 | mixte |
| R45 | produit scalaire de la somme par la différence | propriété | L7:l361 | II.A.2 | garder L7 |
| R46 | polarisation avec un demi | proposition + preuve | L4:l249-253,L4:l255-265,L7:l363-367 | II.A.2 | mixte |
| R47 | polarisation avec un quart | proposition | L4:l267-275,L5:l57,L6:l147 | II.A.2 | mixte |
| R48 | identité du parallélogramme et interprétation | proposition | L4:l267-275,L4:l292,l296-306,L4:l294,L5:l49-55,L6:l145 | II.A.2 | mixte |
| R49 | théorème de Pythagore vectoriel | proposition + preuve | L4:l280,l308-312 | II.A.2 | garder L4 |
| R50 | triangle rectangle et carrés des côtés | corollaire | L4:l314-316,L4:l318 | II.A.2 | garder L4 |
| R51 | inégalité de Cauchy-Schwarz et cas d'égalité, plan | théorème + preuve | L4:l168-174,L6:l175-185 | II.A.2 | mixte |
| R52 | Cauchy-Schwarz par le discriminant | preuve | L6:l196-216 | II.A.2 | autre preuve de R51 |
| R53 | égalité sans valeur absolue, vecteurs positivement colinéaires | propriété | L4:l176-180 | II.A.2 | garder L4 |
| R54 | inégalité triangulaire et cas d'égalité | proposition + preuve | L6:l187-193,L6:l218-232 | II.A.2 | garder L6 |
| R55 | produit scalaire en base orthonormée du plan | proposition + preuve | L4:l225-231,L4:l233-239,L5:l59-61,L6:l149-155,L6:l157-163,L7:l181-183,L7:l449-455 | II.A.3 | mixte |
| R56 | coordonnées dans une base orthonormée par produits scalaires, plan | théorème | L7:l526-532 | II.A.3 | garder L7 |
| R57 | changement de base orthonormée du plan | théorème | L7:l548-564,L7:l566 | II.A.3 | garder L7 |
| R58 | matrice d'une base orthonormée, inverse égale à la transposée | propriété | L7:l568-570 | II.A.3 | garder L7 |
| R59 | produit scalaire et nombres complexes | proposition + preuve | L4:l408-428,L6:l165-171,L6:l173 | II.A.3 | mixte |
| R60 | produit mixte ou déterminant de deux vecteurs du plan | définition | L4:l284,l322-330,L5:l67,L6:l244-252,L7:l573-583 | II.B.1 | mixte |
| R61 | deux expressions selon que les vecteurs sont nuls | mise en garde | L7:l585 | II.B.1 | garder L7 |
| R62 | produit mixte des vecteurs d'une base orthonormée directe | exemple | L4:l288,L4:l338-350 | II.B.1 | garder L4 |
| R63 | colinéarité de deux vecteurs et produit mixte nul | théorème + preuve | L4:l332-336,L5:l75-77,L6:l265-271,L6:l273-277,L7:l221-223,L7:l605-609,L7:l611-615 | II.B.1 | mixte |
| R64 | base du plan et produit mixte non nul | corollaire | L7:l617-623 | II.B.1 | garder L7 |
| R65 | alignement de trois points et produit mixte | corollaire | L6:l281 | II.B.1 | garder L6 |
| R66 | aire orientée et aire d'un parallélogramme du plan | propriété | L4:l353-355,l361-365,L4:l357,L4:l359,L5:l69,L6:l255-261,L6:l263,L7:l587-597,l603,L7:l599 | II.B.1 | mixte |
| R67 | aire d'un triangle du plan | corollaire | L4:l436,L5:l71 | II.B.1 | mixte |
| R68 | antisymétrie du produit mixte dans le plan | proposition + preuve | L4:l369-375,L4:l377-379,L5:l80-84,L6:l283-291,L7:l625 | II.B.2 | mixte |
| R69 | produit mixte avec un vecteur porté par i | lemme + preuve | L4:l937-947,L4:l949 | II.B.2 | garder L4 |
| R70 | bilinéarité du produit mixte dans le plan | proposition + preuve | L4:l381-387,L4:l935,l951-957,L5:l80-84,L6:l293-297,L7:l627-639 | II.B.2 | mixte |
| R71 | produit mixte en base orthonormée directe du plan | proposition + preuve | L4:l391-397,L4:l399-405,L5:l86-88,L6:l299-305,L6:l308-320,L7:l641-645 | II.B.2 | mixte |
| R72 | colinéarité et proportionnalité des coordonnées | remarque | L7:l647 | II.B.2 | garder L7 |
| R73 | déterminant indépendant de la base orthonormée directe, plan | propriété | L7:l1218-1224,L7:l1226-1228 | II.B.2 | garder L7 |
| R74 | produit mixte et nombres complexes | proposition + preuve | L4:l408-428,L6:l322-328 | II.B.2 | mixte |
| R75 | aire d'un triangle à partir des affixes | exemple | L4:l430-434,L4:l436 | II.B.2 | garder L4 |

# Extraits des sources

## L4 p. 4, lignes 144-444
$$
\theta = \operatorname{Arccos} {\frac {1}{\sqrt {5}}} \qquad \mathrm{ouencore} \qquad \theta = \operatorname{Arcsin} {\frac {2}{\sqrt {5}}} \cdot
$$

Ex. 2. Le point $B(1, -2)$ a pour coordonnées polaires $(\sqrt{5}, \theta)$ où $\cos \theta = \frac{1}{\sqrt{5}}$ et $\sin \theta = -\frac{2}{\sqrt{5}}$. Comme $\cos \theta$ est positif et $\sin \theta$ est négatif, on peut choisir $\theta$ dans l'intervalle $[-\frac{\pi}{2}, 0]$. D'après la définition de la fonction Arcsin, on a $\theta = \text{Arcsin} \frac{-2}{\sqrt{5}} = -\text{Arcsin} \frac{2}{\sqrt{5}}$.

### II Produit scalaire

### 1 Définition

Définition 4

Si $\vec{u}$ et $\vec{v}$ sont deux vecteurs non nuls, on appelle produit scalaire entre $\vec{u}$ et $\vec{v}$ le réel :

$$
\vec {u} \cdot \vec {v} = \| \vec {u} \| \| \vec {v} \| \cos (\vec {u}, \vec {v}).
$$

Si l'un des deux vecteurs est nul, alors on pose $\vec{u} \cdot \vec{v} = 0$.

Remarques Les propriétés de la fonction cos donnent facilement les résultats suivants (le cas où l’un des vecteurs est nul étant immédiat).

- On a $\vec{u} \cdot \vec{u} = ||\vec{u}||^2$.

- On a l'inégalité suivante dite inégalité de Cauchy-Schwarz :

$$
| \vec {u} \cdot \vec {v} | \leqslant \| \vec {u} \| \| \vec {v} \|.
$$

Étant donné que $|\cos \theta| = 1$ si, et seulement si, $\theta \equiv 0$ [π], on a égalité dans l'inégalité précédente si, et seulement si, les vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires.

Étant donné que $\cos\theta=1$ si, et seulement si, $\theta\equiv0\left[2\pi\right]$, on a $\vec{u}\cdot\vec{v}=\|\vec{u}\|\|\vec{v}\|$ si, et seulement si, les vecteurs $\vec{u}$ et $\vec{v}$ sont positivement colinéaires, c'est-à-dire si, et seulement si :

$$
\exists \lambda \in \mathbb {R}_{+} \quad \vec {u} = \lambda \vec {v} \quad \text { ou } \quad \vec {v} = \lambda \vec {u}.
$$

### Point méthode

Deux vecteurs sont orthogonaux si, et seulement si, leur produit scalaire est nul.

Ex. 3. Soit ABC un triangle équilatéral de côté a > 0. Alors on a :

$$
\overrightarrow {A B} \cdot \overrightarrow {A C} = a^{2} \cos (\overrightarrow {A B}, \overrightarrow {A C}) = a^{2} \cos \left(\pm \frac {\pi}{3}\right) = \frac {a^{2}}{2}.
$$

![Figure](figures/geometrie-du-plan-1-p4-4.jpg)

<!-- p. 5 -->
### Chapitre 16. Géométrie élémentaire du plan

### 2 Propriétés

Proposition 1 (Symétrie)

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs. Alors on a :

$$
\vec {u} \cdot \vec {v} = \vec {v} \cdot \vec {u}.
$$

Démonstration. Conséquence immédiate de la propriété de parité de la fonction cos.

Proposition 2 (Bilinéarité)

Soit $\vec{u}$, $\vec{v}$, $\vec{w}$ trois vecteurs et $(\lambda, \mu) \in \mathbb{R}^2$. Alors on a :

$$
\bullet \vec {u} \cdot (\lambda \vec {v} + \mu \vec {w}) = \lambda (\vec {u} \cdot \vec {v}) + \mu (\vec {u} \cdot \vec {w});
$$

Exo 16.2

- $(\lambda\vec{u}+\mu\vec{v})\cdot\vec{w}=\lambda(\vec{u}\cdot\vec{w})+\mu(\vec{v}\cdot\vec{w}).$

.Démonstration (non exigible) page 604.

### Proposition 3

Soit $(\vec{i},\vec{j})$ une base orthonormée du plan. Si $\vec{u}$ et $\vec{v}$ sont deux vecteurs de coordonnées respectives $(x,y)$ et $(x',y')$ dans la base $(\vec{i},\vec{j})$, alors :

$$
\vec {u} \cdot \vec {v} = x x^{\prime} + y y^{\prime}.
$$

Démonstration. Par bilinéarité et symétrie, on a :

$$
\begin{array}{r l} & {\vec {u} \cdot \vec {v} = (x \vec {\imath} + y \vec {\jmath}) \cdot (x^{\prime} \vec {\imath} + y^{\prime} \vec {\jmath})} \\ & {\qquad = x x^{\prime} \| \vec {\imath} \|^{2} + (x y^{\prime} + y x^{\prime}) \vec {\imath} \cdot \vec {\jmath} + y y^{\prime} \| \vec {\jmath} \|^{2}.} \end{array}
$$

La base $(\vec{i},\vec{j})$ étant orthonormée, on a $\|\vec{i}\|^{2}=\|\vec{j}\|^{2}=1$ et $\vec{i}\cdot\vec{j}=0$, ce qui donne le résultat annoncé: $\vec{u}\cdot\vec{v}=xx'+yy'$.

### Proposition 4

Pour tous vecteurs $\vec{u}$ et $\vec{v}$, on a :

$$
\bullet \quad \| \vec {u} + \vec {v} \|^{2} = \| \vec {u} \|^{2} + \| \vec {v} \|^{2} + 2 \vec {u} \cdot \vec {v},
$$

$$
\bullet \vec {u} \cdot \vec {v} = \frac {1}{2} \left(\| \vec {u} + \vec {v} \|^{2} - \| \vec {u} \|^{2} - \| \vec {v} \|^{2}\right)
$$

(formule de polarisation).

Démonstration. Par bilinéarité puis symétrie du produit scalaire, on a :

$$
\begin{array}{r l} & {\| \vec {u} + \vec {v} \|^{2} = (\vec {u} + \vec {v}) \cdot (\vec {u} + \vec {v})} \\ & {\qquad = \vec {u} \cdot \vec {u} + \vec {u} \cdot \vec {v} + \vec {v} \cdot \vec {u} + \vec {v} \cdot \vec {v}} \\ & {\qquad = \| \vec {u} \|^{2} + \| \vec {v} \|^{2} + 2 \vec {u} \cdot \vec {v}} \end{array}
$$

(bilinéarité)

(symétrie).

La formule de polarisation s'en déduit immédiatement.

Ex. 4. On a également les relations suivantes :

- $\|\vec{u}-\vec{v}\|^{2}=\|\vec{u}\|^{2}+\|\vec{v}\|^{2}-2\vec{u}\cdot\vec{v};$

- $\|\vec{u}+\vec{v}\|^{2}-\|\vec{u}-\vec{v}\|^{2}=4\vec{u}\cdot\vec{v};$

- $\| \vec{u} +\vec{v}\|^2 +\| \vec{u} -\vec{v}\|^2 = 2\| \vec{u}\|^2 +2\| \vec{v}\|^2.$

<!-- p. 6 -->

Proposition 5 (Théorème de Pythagore)

Définition 5

![Figure](figures/geometrie-du-plan-1-p6-6.jpg)

La dernière égalité est connue sous le nom d'identité du parallélogramme et traduit le fait que, dans un parallélogramme, la somme des carrés des longueurs des deux diagonales est égale à la somme des carrés des longueurs des quatre côtés.

![Figure](figures/geometrie-du-plan-1-p6-8.jpg)

$$
A C^{2} + B D^{2}
$$

$$
= A B^{2} + B C^{2} + C D^{2} + D A^{2}
$$

$$
= 2 \left(A B^{2} + B C^{2}\right).
$$

Exo 16.4

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs. On a $\| \vec{u} +\vec{v}\|^2 = \| \vec{u}\|^2 +\| \vec{v}\|^2$ si, et seulement si, les vecteurs $\vec{u}$ et $\vec{v}$ sont orthogonaux.

Démonstration. Découle de la proposition 4 de la page précédente.

### Remarque

Si $ABC$ est un triangle, en appliquant cela aux vecteurs $\overrightarrow{BA}$ et $\overrightarrow{AC}$, on retrouve le résultat bien connu suivant : $ABC$ est un triangle rectangle en $A$ si, et seulement si, $BC^2 = AB^2 + AC^2$.

![Figure](figures/geometrie-du-plan-1-p6-9.jpg)

### III Produit mixte

### 1 Définition

Si $\vec{u}$ et $\vec{v}$ sont deux vecteurs non nuls, on appelle produit mixte de $\vec{u}$ et $\vec{v}$ le réel :

$$
[ \vec {u}, \vec {v} ] = \| \vec {u} \| \| \vec {v} \| \sin (\vec {u}, \vec {v}).
$$

Si l'un des vecteurs est nul, on pose $[\vec{u},\vec{v}] = 0$

### Point méthode

Deux vecteurs sont colinéaires si, et seulement si, leur produit mixte est nul.

Le cas où l'un des deux vecteurs est nul est immédiat et le cas où les deux vecteurs sont non nuls découle du fait que $\sin\theta=0$ si, et seulement si, $\theta\equiv0\left[\pi\right]$.

Ex. 5. Soit $(\vec{i}, \vec{j})$ une base orthonormée directe du plan. Alors on a :

$$
[ \vec {\imath}, \vec {\jmath} ] = - [ \vec {\jmath}, \vec {\imath} ] = 1.
$$

En effet, les vecteurs $\vec{i}$ et $\vec{j}$ sont unitaires et l'on a :

Exo 16.5

$$
(\vec {i}, \vec {\jmath}) \equiv \frac {\pi}{2} [ 2 \pi ] \quad \text {et} \quad (\vec {\jmath}, \vec {\imath}) \equiv - \frac {\pi}{2} [ 2 \pi ].
$$

<!-- p. 7 -->
### Interprétation géométrique

Soit $\vec{u},\vec{v}$ deux vecteurs non colinéaires et $ABCD$ un parallélogramme tel que $\overrightarrow{AB} = \vec{u}$ et $\overrightarrow{AD} = \vec{v}$. Notons également $\theta$ l'angle orienté $(\vec{u},\vec{v})$ et $S$ l'aire du parallélogramme $ABCD$. On appelle aire orientée du parallélogramme $ABCD$ le réel $S$ si $\sin\theta >0$ et $-S$ si $\sin\theta < 0$.

![Figure](figures/geometrie-du-plan-1-p7-1.jpg)

![Figure](figures/geometrie-du-plan-1-p7-2.jpg)

On a alors, en notant $\mathcal{A}$ l'aire orientée du parallélogramme $ABCD$ :

$$
\mathcal {A} = [ \vec {u}, \vec {v} ] \qquad \text { et } \qquad S = | [ \vec {u}, \vec {v} ] |.
$$

### 2 Propriétés

Proposition 6 (Antisymétrie)

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs. On a :

$$
[ \vec {u}, \vec {v} ] = - [ \vec {v}, \vec {u} ].
$$

Démonstration. C'est évident si l'un des deux vecteurs est nul.

Sinon, en notant $\theta$ l'angle orienté $(\vec{u},\vec{v})$, on a $(\vec{v},\vec{u})\equiv -\theta [2\pi ]$ et l'imparité de la fonction sin permet de conclure.

Proposition 7 (Bilinéarité)

Soit $\vec{u}$, $\vec{v}$ et $\vec{w}$ trois vecteurs ainsi que $(\lambda, \mu) \in \mathbb{R}^2$. On a :

- $[\vec{u}, \lambda\vec{v} + \mu\vec{w}] = \lambda [\vec{u}, \vec{v}] + \mu [\vec{u}, \vec{w}]$ ;

- $[\lambda\vec{u}+\mu\vec{v},\vec{w}]=\lambda[\vec{u},\vec{w}]+\mu[\vec{v},\vec{w}]$.

.Démonstration (non exigible) page 604.

### Proposition 8

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs de coordonnées respectives $(x,y)$ et $(x',y')$ dans une base orthonormée directe $(\vec{i},\vec{j})$. On a alors :

$$
[ \vec {u}, \vec {v} ] = x y^{\prime} - x^{\prime} y.
$$

Démonstration. On exploite la bilinéarité puis l'antisymétrie du produit mixte :

$$
\begin{array}{r l} {[ \vec {u}, \vec {v} ] = [ x \vec {\imath} + y \vec {\jmath}, x^{\prime} \vec {\imath} + y^{\prime} \vec {\jmath} ]} \\ & {= x x^{\prime} [ \vec {\imath}, \vec {\imath} ] + x y^{\prime} [ \vec {\imath}, \vec {\jmath} ] + y x^{\prime} [ \vec {\jmath}, \vec {\imath} ] + y y^{\prime} [ \vec {\jmath}, \vec {\jmath} ].} \end{array}
$$

On a $[\vec{i},\vec{i}]=[ \vec{j},\vec{j}]=0$ et, puisque la base $(\vec{i},\vec{j})$ est orthonormée directe, $[\vec{i},\vec{j}]=-[\vec{j},\vec{i}]=1$ (cf. exemple 5 de la page précédente). Cela donne le résultat annoncé: $[\vec{u},\vec{v}]=xy^{\prime}-x^{\prime}y$. ☐

<!-- p. 8 -->
### Lien avec les nombres complexes

On munit le plan d'un repère orthonormé direct $(O,\vec{i},\vec{j})$.

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs d'affixes respectives $z$ et $z'$ que l'on écrit sous forme algébrique :

$$
z = x + i y \quad \text { et } \quad z^{\prime} = x^{\prime} + i y^{\prime}.
$$

Le produit $\bar{z}z'$ se développe ainsi :

$$
\bar {z} z^{\prime} = (x - i y) (x^{\prime} + i y^{\prime}) = (x x^{\prime} + y y^{\prime}) + i (x y^{\prime} - y x^{\prime}).
$$

L'expression du produit scalaire et du produit mixte dans la base orthonormée directe $(\vec{i},\vec{j})$ donne :

$$
\vec {u} \cdot \vec {v} = \operatorname{Re} (\bar {z} z^{\prime}) \qquad \text {et} \qquad [ \vec {u}, \vec {v} ] = \operatorname{Im} (\bar {z} z^{\prime}).
$$

Ex. 6. Soit ABC un triangle dont les sommets sont d'affixes a, b et c. On note D l'unique point du plan tel que ABDC soit un parallélogramme. Alors l'aire A du triangle ABC est la moitié de l'aire du parallélogramme ABCD, soit :

$$
\mathcal {A} = \frac {1}{2} \left| \left[ \overrightarrow {A B}, \overrightarrow {A C} \right] \right| = \frac {1}{2} \left| \mathrm{Im} \left((\bar {b} - \bar {a}) (c - a)\right) \right|.
$$

![Figure](figures/geometrie-du-plan-1-p8-1.jpg)

### IV Droites

Dans cette section, le plan est muni d'un repère orthonormé direct $(O,\vec{i},\vec{j})$.

### 1 Modes de définition d'une droite

## L4 p. 16, lignes 901-965
et $M_2\left(\frac{1}{2},-\frac{\sqrt{3}}{2}\right)$.

<!-- p. 17 -->
## Démonstrations

### Proposition 2 On commence par établir le lemme qui suit.

### Lemme

Soit $\vec{u}$ un vecteur du plan et $(\vec{i},\vec{j})$ une base orthonormée directe du plan telle que $\vec{u} = \| \vec{u}\| \vec{i}$. Alors, pour tout vecteur $\vec{v}$ de coordonnées $(x,y)$ dans la base $(\vec{i},\vec{j})$, on a: $\vec{u}\cdot \vec{v} = \| \vec{u}\| x$.

Démonstration du lemme.

C'est immédiat si  $\vec{u}=0$  ou  $\vec{v}=0$.

Supposons donc  $\vec{u} \neq 0$  et  $\vec{v} \neq 0$  et notons  $\theta$  l'angle ( $\vec{u}, \vec{v}$ ).

Alors, en posant  $\vec{u}_{\theta} = \cos\theta\vec{i} + \sin\theta\vec{j}$, on a  $\vec{v} = ||\vec{v}||\vec{u}_{\theta}$  donc  $x = ||\vec{v}||\cos\theta$.

La définition du produit scalaire permet ainsi de prouver l'égalité  $\vec{u} \cdot \vec{v} = ||\vec{u}||x$.

![Figure](figures/geometrie-du-plan-1-p17-1.jpg)

- Soit maintenant $\vec{u},\vec{v}$ et $\vec{w}$ trois vecteurs ainsi que $\lambda$ et $\mu$ deux réels. Notons $(x,y)$ et $(x^{\prime},y^{\prime})$ les coordonnées respectives de $\vec{v}$ et $\vec{w}$ dans la base $(\vec{i},\vec{j})$ du lemme. Alors le vecteur $\lambda \vec{v} +\mu \vec{w}$ a pour coordonnées $(\lambda x + \mu x^{\prime},\lambda y + \mu y^{\prime})$ dans la base $(\vec{i},\vec{j})$ et d'après le lemme, on a :

$$
\begin{array}{r l} & {\vec {u} \cdot (\lambda \vec {v} + \mu \vec {w}) = \| \vec {u} \| (\lambda x + \mu x^{\prime})} \\ & {\qquad = \lambda \| \vec {u} \| x + \mu \| \vec {u} \| x^{\prime} = \lambda (\vec {u} \cdot \vec {v}) + \mu (\vec {u} \cdot \vec {w}).} \end{array}
$$

- Le second point de cette proposition est une conséquence directe de la propriété de symétrie et du premier point.

Proposition 7 On commence par établir le lemme qui suit.

### Lemme

Soit $\vec{u}$ un vecteur du plan et $(\vec{i},\vec{j})$ une base orthonormée directe du plan telle que $\vec{u} = ||\vec{u}||\vec{i}$. Alors, pour tout vecteur $\vec{v}$ de coordonnée $(x,y)$ dans la base $(\vec{i},\vec{j})$, on a: $[\vec{u},\vec{v}] = ||\vec{u}||y$.

Démonstration du lemme.

C'est immédiat si  $\vec{u}=0$  ou  $\vec{v}=0$. Supposons donc  $\vec{u}\neq0$  et  $\vec{v}\neq0$  et notons  $\theta$  l'angle orienté ( $\vec{u},\vec{v}$ ).

Alors, en posant  $\vec{u}_{\theta} = \cos\theta\vec{i} + \sin\theta\vec{j}$, on a  $\vec{v} = \| \vec{v} \| \vec{u}_{\theta}$  donc  $y = \| \vec{v} \| \sin\theta$.

La définition du produit mixte permet ainsi de prouver l'égalité  $[\vec{u},\vec{v}] = \| \vec{u} \| y.$

![Figure](figures/geometrie-du-plan-1-p17-2.jpg)

- Soit maintenant $\vec{u},\vec{v}$ et $\vec{w}$ trois vecteurs ainsi que $\lambda$ et $\mu$ deux réels. Notons $(x,y)$ et $(x^{\prime},y^{\prime})$ les coordonnées respectives de $\vec{v}$ et $\vec{w}$ dans la base $(\vec{i},\vec{j})$ du lemme. Alors le vecteur $\lambda \vec{v} +\mu \vec{w}$ a pour coordonnées $(\lambda x + \mu x^{\prime},\lambda y + \mu y^{\prime})$ dans la base $(\vec{i},\vec{j})$ et d'après le lemme, on a :

$$
\begin{array}{r l} & {[ \vec {u}, \lambda \vec {v} + \mu \vec {w} ] = \| \vec {u} \| (\lambda y + \mu y^{\prime})} \\ & {\qquad = \lambda \| \vec {u} \| y + \mu \| \vec {u} \| y^{\prime} = \lambda [ \vec {u}, \vec {v} ] + \mu [ \vec {u}, \vec {w} ].} \end{array}
$$

- Le second point de cette proposition est une conséquence directe de la propriété d'antisymétrie et du premier point.

<!-- p. 18 -->
### Proposition 9

- Commençons par montrer que $\mathcal{D}$ n'est pas l'ensemble vide.

Puisque les réels $a$ et $b$ ne sont pas tous les deux nuls, il existe $(\alpha, \beta) \in \mathbb{R}^2$ tel que $a\alpha + b\beta + c = 0$. En effet, si $a \neq 0$, on peut poser $\beta = 0$ et $\alpha = -\frac{c}{a}$, tandis que si $b \neq 0$, on peut prendre $\alpha = 0$ et $\beta = -\frac{c}{b}$.

## L5 p. 1, lignes 18-96
### Produit scalaire

Produit scalaire de deux vecteurs, norme euclidienne d'un vecteur

Définition : Dans le plan vectoriel $\mathbb{R}^{2}$ rapporté à une base orthonormée (BON) ( $\vec{e}_{1},\vec{e}_{2}$ ), pour tous vecteurs $\vec{u}$ et $\vec{v}$, on appelle :

- norme euclidienne du vecteur $\vec{u}=u_{1}\cdot\vec{e}_{1}+u_{2}\cdot\vec{e}_{2}$, le nombre positif $\|\vec{u}\|=\sqrt{u_{1}^{2}+u_{2}^{2}}$ ;

- produit scalaire entre les vecteurs $\vec{u}$ et $\vec{v}$, le nombre $\vec{u} \cdot \vec{v} = \| \vec{u} \| \| \vec{v} \|\cos \theta$, avec $\theta$ l'angle orienté $(\vec{u}, \vec{v})$ (si les vecteurs sont non nuls) - le produit scalaire étant nul si l'un des vecteurs est nul.

Proposition 14.1.— Soit $\vec{u}$, $\vec{v}$ deux vecteurs non nuls du plan puis $O, A, B$ des points tels que $\vec{u} = \overrightarrow{OA}$, $\vec{v} = \overrightarrow{OB}$. On note $\Delta = (OA)$ et $B'$ le projeté orthogonal de $B$ sur $\Delta$. Alors

$$
\vec {u} \cdot \vec {v} = \overrightarrow {O A} \cdot \overrightarrow {O B} = \overline {{{O A}}} \times \overline {{{O B^{\prime}}}}.
$$

où $\overline{OA}$ et $\overline{OB'}$ désignent les mesures algébriques des vecteurs $OA$ et $OB'$ sur la droite orientée $\Delta$.

### Propriétés du produit scalaire

Théorème 14.2.— Caractérisation de l'orthogonalité entre deux vecteurs —. Soit $(\vec{u},\vec{v})$ un couple de vecteurs du plan.

$\vec{u}$ et $\vec{v}$ sont orthogonaux si et seulement si leur produit scalaire $\vec{u} \cdot \vec{v}$ est nul.

<!-- p. 2 -->
Proposition 14.3.— Le produit scalaire est linéaire par rapport à chaque variable et symétrique.

Ainsi, étant donné $\vec{u},\vec{v}$ et $\vec{w}$ des vecteurs, $\lambda,\mu$ des réels, on a :

$\vec{u}\cdot\vec{v}=\vec{v}\cdot\vec{u};$ $\vec{u}\cdot(\lambda\vec{v}+\mu\vec{w})=\lambda\vec{u}\cdot\vec{v}+\mu\vec{u}\cdot\vec{w};$ $(\lambda\vec{u}+\mu\vec{v})\cdot\vec{w}=\lambda\vec{u}\cdot\vec{w}+\mu\vec{v}\cdot\vec{w}.$

Proposition 14.4.— Identités remarquables —. Soit $\vec{u},\vec{v}$ des vecteurs du plan:

- $\| \vec{u} +\vec{v}\|^2 = \| \vec{u}\|^2 +2\vec{u}\cdot \vec{v} +\| \vec{v}\|^2$

- $\| \vec{u} -\vec{v}\|^2 = \| \vec{u}\|^2 -2\vec{u}\cdot \vec{v} +\| \vec{v}\|^2$

- $\| \vec{u} +\vec{v}\|^2 +\| \vec{u} -\vec{v}\|^2 = 2\| \vec{u}\|^2 +2\| \vec{v}\|^2$

Remarque : on en déduit la formule de polarisation $\vec{u} \cdot \vec{v} = \frac{1}{4}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u} - \vec{v}\|^2\right)$.

Proposition 14.5.— Expression du produit scalaire en base orthonormée —. Soit $(\vec{e}_{1}, \vec{e}_{2})$ une base orthonormée du plan, $\vec{u}$ et $\vec{v}$ des vecteurs tels que $\vec{u} = u_{1} \cdot \vec{e}_{1} + u_{2} \cdot \vec{e}_{2}$ et $\vec{v} = v_{1} \vec{e}_{1} + v_{2} \vec{e}_{2}$. Alors

$\vec{u}\cdot\vec{v}=u_1v_1+u_2v_2$

### Produit mixte

### Produit mixte ou déterminant de deux vecteurs

Définition : Dans le plan vectoriel $\mathbb{R}^{2}$ rapporté à une base orthonormée directe (BOND) $(\vec{e}_{1},\vec{e}_{2})$, pour tous vecteurs $\vec{u}$ et $\vec{v}$, on appelle produit mixte ou déterminant des vecteurs $\vec{u}$ et $\vec{v}$, le nombre réel $[\vec{u},\vec{v}] = \| \vec{u}\|\| \vec{v}\|\sin \theta$, avec $\theta$ l'angle orienté $(\vec{u},\vec{v})$ si les vecteurs sont non nuls et 0 sinon.

Remarque : le produit mixte de $\vec{u}$ et $\vec{v}$ s'interprète comme l'aire (algébrique) du parallélogramme engendré par $\vec{u}$ et $\vec{v}$. Ainsi :

Proposition 14.6.— Aire d'un triangle —. Soit $A, B, C$ trois points du plan. L'aire du triangle $ABC$ du plan est donnée par : $\mathcal{A}(ABC) = \frac{1}{2}\left|\overrightarrow{AB},\overrightarrow{AC}\right|$.

### Propriétés du produit mixte

Théorème 14.7.— Caractérisation de la colinéarité entre deux vecteurs —. Soit ( $\vec{u}, \vec{v}$ ) un couple de vecteurs du plan.

$\vec{u}$ et $\vec{v}$ sont colinéaires si et seulement si leur produit mixte $[\vec{u},\vec{v}]$ est nul.

<!-- p. 3 -->
Proposition 14.8.— Le produit mixte est linéaire par rapport à chaque variable et anti-symétrique.

Ainsi, étant donné $\vec{u},\vec{v}$ et $\vec{w}$ des vecteurs, $\lambda,\mu$ des réels, on a :

$\begin{array}{l}[ \vec{u},\vec{v} ] = - [ \vec{v},\vec{u} ] ;\\ [ \vec{u},(\lambda \vec{v} +\mu \vec{w})] = \lambda [\vec{u},\vec{v}] + \mu [\vec{u},\vec{w} ];\\ [ (\lambda \vec{u} +\mu \vec{v}),\vec{w}] = \lambda [\vec{u},\vec{w}] + \mu [\vec{v},\vec{w} ]. \end{array}$

Proposition 14.9.— Expression du produit mixte en base orthonormée directe—. Soit $(\vec{e}_{1}, \vec{e}_{2})$ une base orthonormée directe du plan, $\vec{u}$ et $\vec{v}$ des vecteurs tels que $\vec{u} = u_{1} \cdot \vec{e}_{1} + u_{2} \cdot \vec{e}_{2}$ et $\vec{v} = v_{1} \vec{e}_{1} + v_{2} \vec{e}_{2}$. Alors

$\boxed{[\vec{u},\vec{v}]=\left|\begin{array}{cc}u_{1}&v_{1}\\ u_{2}&v_{2}\end{array}\right|=u_{1}\cdot v_{2}-u_{2}\cdot v_{1}}$

### Droites affines du plan

### Définition et caractérisations d'une droite

Définition : Soit A un point du plan et $\vec{u}$ un vecteur non nul du plan. La droite affine D passant par A et de direction $\vec{u}$ est l'ensemble des points M du plan tels que $\overrightarrow{AM}$ et $\vec{u}$ sont colinéaires.
Vocabulaire :

## L6 p. 3, lignes 84-336
![Figure](figures/geometrie-du-plan-4-p3-2.jpg)

Attention

Les coordonnées polaires d'un point donné ne sont pas uniques. Par exemple, $(r,\theta)$, $(r,\theta + 2\pi)$ et $(-r,\theta + \pi)$ sont des coordonnées polaires d'un même point.

### 2 Produit scalaire

Définition 15.6 (Définition géométrique du produit scalaire).

Soient $\vec{u}$ et $\vec{v}$ deux vecteurs de $\vec{E}$, on définit le produit scalaire de $\vec{u}$ et $\vec{v}$ par :

$$
\vec {u} \cdot \vec {v} = \left\{ \begin{array}{l l} \| \vec {u} \| \| \vec {v} \| \cos (\vec {u}, \vec {v}) & s i \vec {u} e t \vec {v} s o n t n o n n u l s \\ 0 & s i n o n. \end{array} \right.
$$

Remarque. On a en particulier, $\vec{u} \cdot \vec{u} = \|\vec{u}\|^{2}$.

Proposition 15.1 (Interprétation du produit scalaire).

Soient A, B et C trois points du plan tels que $\vec{u} = \overrightarrow{AB}$ et $\vec{v} = \overrightarrow{AC}$. Si H est le projeté orthogonal de C sur l'axe orienté (A; $\vec{u}$ ), alors on a :

$$
\vec {u} \cdot \vec {v} = A B \times A C \times \cos (\vec {u}, \vec {v}) = A B \times \overline {{{A H}}}.
$$

Proposition 15.2 (Produit scalaire et orthogonalité).

Soient $\vec{u}$ et $\vec{v}$ deux vecteurs non nuls du plan vectoriel, alors les vecteurs $\vec{u}$ et $\vec{v}$ sont orthogonaux (on note $\vec{u} \perp \vec{v}$ ) si, et seulement si, $\vec{u} \cdot \vec{v} = 0$.

Remarque. Trois points $A, B, C$ deux à deux distincts forment un triangle rectangle en $A$ si, et seulement si, $\overrightarrow{AB} \cdot \overrightarrow{AC} = 0$.

Proposition 15.3 (Symétrie et bilinéarité).

Soient $\vec{u}$, $\vec{v}$, $\vec{w}$ des vecteurs du plan vectoriel et $\lambda, \mu \in \mathbf{R}$. Alors on $a$ :

<!-- p. 4 -->
(i) Symétrie :

$$
\vec {u} \cdot \vec {v} = \vec {v} \cdot \vec {u}.
$$

(ii) Linéarité par rapport à chaque variable.

$$
\vec {u} \cdot (\lambda \vec {v} + \mu \vec {w}) = \lambda \times (\vec {u} \cdot \vec {v}) + \mu \times (\vec {u} \cdot \vec {w});
$$

$$
(\lambda \vec {v} + \mu \vec {w}) \cdot \vec {u} = \lambda \times (\vec {v} \cdot \vec {u}) + \mu \times (\vec {w} \cdot \vec {u}).
$$

Proposition 15.4 (Identités remarquables).

Soient deux vecteurs $\vec{u}$ et $\vec{v}$. On a :

(i) $\|\vec{u}+\vec{v}\|^{2}=\|\vec{u}\|^{2}+\|\vec{v}\|^{2}+2\vec{u}\cdot\vec{v};$

(ii) $\|\vec{u}-\vec{v}\|^{2}=\|\vec{u}\|^{2}+\|\vec{v}\|^{2}-2\vec{u}\cdot\vec{v};$

(iii) $\|\vec{u}-\vec{v}\|^{2}+\|\vec{u}+\vec{v}\|^{2}=2\left(\|\vec{u}\|^{2}+\|\vec{v}\|^{2}\right)$ (identité du parallélogramme);

(iv) $\vec{u} \cdot \vec{v} = \frac{1}{4}\left(\|\vec{u} + \vec{v}\|^2 - \|\vec{u} - \vec{v}\|^2\right)$ (identité de polarisation).

Proposition 15.5 (Expression dans une base orthonormée).

Soient $(\vec{i},\vec{j})$ une base orthonormée du plan et $\vec{u}$, $\vec{v}$ deux vecteurs de coordonnées respectives $\binom{x}{y}$ et $\binom{x'}{y'}$ dans cette base. Alors :

$$
\vec {u} \cdot \vec {v} = x x^{\prime} + y y^{\prime}.
$$

PREUVE. On a $\vec{u} = x\vec{i} + y\vec{j}$ et $\vec{v} = x'\vec{i} + y'\vec{j}$ et par bilinéarité du produit scalaire, on obtient :

$$
\vec {u} \cdot \vec {v} = (x \vec {i} + y \vec {j}) \cdot (x \vec {i} + y \vec {j}) = x x^{\prime} (\vec {i} \cdot \vec {i}) + x y^{\prime} (\vec {i} \cdot \vec {j}) + y x^{\prime} (\vec {j} \cdot \vec {i}) + y y^{\prime} (\vec {j} \cdot \vec {j}).
$$

Comme $(\vec{i},\vec{j})$ est une famille orthonormée, alors $\vec{i}\cdot \vec{i} = \| \vec{i}\|^2 = 1 = \vec{j}\cdot \vec{j} = \| \vec{j}\|^2$ et $\vec{i}\cdot \vec{j} = \vec{j}\cdot \vec{i} = 0$. Il vient donc $\vec{u}\cdot \vec{v} = xx^{\prime} + yy^{\prime}$.

Proposition 15.6 (Interprétation en termes de nombres complexes).

Soient $\vec{u}$ et $\vec{v}$ deux vecteurs d'affixes respectives z et $z'$, alors :

$$
\vec {u} \cdot \vec {v} = \operatorname{Re} \left(\overline {{z}} \times z^{\prime}\right).
$$

Remarque. On peut identifier le plan vectoriel $\vec{E}$ et l'ensemble des complexes C.

Proposition 15.7 (Inégalités de Cauchy-Schwarz - Inégalité triangulaire).

Soient $\vec{u}$ et $\vec{v}$ deux vecteurs du plan vectoriel.

(i) Inégalité de Cauchy-Schwarz :

$$
| \vec {u} \cdot \vec {v} | \leqslant \| \vec {u} \| \| \vec {v} \|.
$$

On a l'égalité si, et seulement si, les vecteurs sont colinéaires.

(ii) Inégalité triangulaire :

$$
\| \vec {u} + \vec {v} \| \leqslant \| \vec {u} \| + \| \vec {v} \|.
$$

On a l'égalité si, et seulement si, les vecteurs sont colinéaires et de même sens.

<!-- p. 5 -->
### PREUVE. (i) Inégalité de Cauchy-Schwarz

- Commençons par remarquer que, si $\vec{u}$ ou $\vec{v}$ est nul, l'inégalité est évidente (c'est une égalité). Supposons maintenant que les deux vecteurs sont nonnuls et posons pour tout réel $t$ :

$$
P (t) = \| \vec {u} + t \vec {v} \|^{2} = t^{2} \| \vec {v} \|^{2} + 2 t (\vec {u} \cdot \vec {v}) + \| \vec {u} \|^{2}.
$$

Alors, P est un trinôme du second degré puisque $\|\vec{v}\|^{2} \neq 0$ et pour tout $t \in R$, $P(t) \geqslant 0$. Cela signifie que son discriminant $\Delta$ vérifie :

$$
\Delta = 4 ((\vec {u} \cdot \vec {v})^{2} - \| \vec {u} \|^{2} \times \| \vec {v} \|^{2}) \leqslant 0.
$$

On en déduit ainsi $(\vec{u} \cdot \vec{v})^{2} \leqslant \|\vec{u}\|^{2} \times \|\vec{v}\|^{2}$, puis finalement :

$$
| (\vec {u} \cdot \vec {v}) | \leqslant \| \vec {u} \|^{2} \times \| \vec {v} \|.
$$

- La cas d'égalité correspond au cas où l'on a $\Delta = 0$, c'est-à-dire quand il existe un réel $k$ tel que $\| \vec{u} + k\vec{v}\|^2 = 0$, ce qui correspond bien au cas où $\vec{u}$ et $\vec{v}$ sont liés.

### (ii) Inégalité triangulaire

- En utilisant l'inégalité de Cauchy-Schwarz, on obtient immédiatement :

$$
\begin{array}{r c l} \| \vec {u} + \vec {v} \|^{2} & = & (\vec {u} + \vec {v}) \cdot (\vec {u} + \vec {v}) = \| \vec {u} \|^{2} + 2 (\vec {u} \cdot \vec {v}) + \| \vec {v} \|^{2} \\ & \leqslant & \| \vec {u} \|^{2} + 2 \| \vec {u} \| \times \| \vec {v} \| + \| \vec {v} \|^{2} = (\| \vec {u} \| + \| \vec {u} \|)^{2}. \end{array}
$$

- On obtient de plus qu'il y a égalité si, et seulement si, on a :

$$
\vec {u} \cdot \vec {v} = \| \vec {u} \| \times \| \vec {v} \|,
$$

c'est-à-dire si, et seulement si, $\vec{u}$ et $\vec{v}$ sont colinéaires (d'après le théorème de Cauchy-Schwarz) et de même sens c'est-à-dire, il existe $k \geqslant 0$ tel que $\vec{u} = k\vec{v}$ ou $\vec{v} = k\vec{u}$ (puisque le second membre de l'égalité est positif).

### Proposition 15.8 (Distance dans une base orthonormale).

Si A et B sont deux points de coordonnées $(x_{A}, y_{A})$ et $(x_{B}, y_{B})$ dans un repère orthonormé, alors on a :

$$
A B = \sqrt {(x_{B} - x_{A})^{2} + (y_{B} - y_{A})^{2}}.
$$

### 3 Produit mixte

Définition 15.7 (Produit mixte ou déterminant).

Soient $\vec{u}$, $\vec{v}$ deux vecteurs du plan vectoriel.

On définit le produit mixte (ou déterminant) de $\vec{u}$ et $\vec{v}$ par :

$$
\det (\vec {u}, \vec {v}) = [ \vec {u}, \vec {v} ] = \left\{ \begin{array}{l l} \| \vec {u} \| \| \vec {v} \| \sin (\vec {u}, \vec {v}) & s i \vec {u} e t \vec {v} s o n t n o n n u l s \\ 0 & s i n o n. \end{array} \right.
$$

<!-- p. 6 -->
Proposition 15.9 (Interprétation géométrique du produit mixte).

Soient $A, B$ et $C$ trois points du plan tels que $\vec{u} = \overrightarrow{AB}$ et $\vec{v} = \overrightarrow{AC}$.

On note H le projeté orthogonal de C sur l'axe orienté (A; $\overrightarrow{AB}$ ).

Alors $[\vec{u}, \vec{v}]$ représente l'aire algébrique d'un parallélogramme dont les côtés sont construits avec les deux vecteurs et $|\vec{u}, \vec{v}|$ représente donc l'aire du parallélogramme.

![Figure](figures/geometrie-du-plan-4-p6-1.jpg)

Proposition 15.10 (Produit mixte et colinéarité).

Soient $\vec{u}$ et $\vec{v}$, $\vec{w}$ deux vecteurs du plan vectoriel. Alors on a :

$$
\vec {u} \text { et } \vec {v} \text { colinéaires } \iff \det (\vec {u}, \vec {v}) = [ \vec {u}, \vec {v} ] = 0.
$$

PREUVE. Si l'un des deux vecteurs est nul, alors la proposition découle de la définition. Supposons, maintenant, que les deux vecteurs sont non-nuls.

(implies) Supposons que les vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires, alors $(\vec{u},\vec{v}) = 0[\pi ]$ et par suite det $(\vec{u},\vec{v}) = \| \vec{u}\| \| \vec{v}\|\sin (\vec{u},\vec{v}) = 0.$

(⇐) Réciproquement, si $\det(\vec{u},\vec{v})=0$, alors $\sin(\vec{u},\vec{v})=0$ puisque $\vec{u}\neq\vec{0}$ et $\vec{v}\neq\vec{0}$. Autrement dit, $\vec{u},\vec{v})=0[\pi]$ ce qui signifie que les vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires.

Remarque. Trois points $A, B$ et $C$ sont alignés si, et seulement si, $\det(\overrightarrow{AB}, \overrightarrow{AC}) = 0$.

Proposition 15.11 (Antisymétrie et bilinéarité).

Soient $\vec{u}$, $\vec{v}$, $\vec{w}$ des vecteurs du plan vectoriel et $\lambda, \mu \in R$. Alors on a :

(i) Si on échange les deux vecteurs dans un produit mixte, ce dernier change de signe :

$$
[ \vec {v}, \vec {u} ] = - [ \vec {u}, \vec {v} ]
$$

(ii) Le produit mixte est linéaire par rapport aux deux vecteurs :

$$
\begin{array}{l} {[ \lambda \vec {u} + \mu \vec {v}, \vec {w} ] = \lambda [ \vec {u}, \vec {w} ] + \mu [ \vec {v}, \vec {w} ]} \\ {[ \vec {u}, \lambda \vec {v} + \mu \vec {w} ] = \lambda [ \vec {u}, \vec {v} ] + \mu [ \vec {u}, \vec {w} ].} \end{array}
$$

Proposition 15.12 (Expression dans une base orthonormée directe).

Soient $(\vec{i},\vec{j})$ une base orthonormée directe du plan et $\vec{u}$, $\vec{v}$ deux vecteurs de coordonnées respectives $\begin{pmatrix} x \\ y \end{pmatrix}$ et $\begin{pmatrix} x' \\ y' \end{pmatrix}$ dans cette base. Alors :

$$
[ \vec {u}, \vec {v} ] = \det (\vec {u}, \vec {v}) = \left| \begin{array}{cc} x & x^{\prime} \\ y & y^{\prime} \end{array} \right| = x y^{\prime} - y x^{\prime}.
$$

<!-- p. 7 -->
PREUVE. On a $\vec{u} = x\vec{i} + y\vec{j}$ et $\vec{v} = x'\vec{i} + y'\vec{j}$ et par bilinéarité du déterminant, on obtient :

$$
\begin{array}{r c l} \det (\vec {u}, \vec {v}) & = & \det (x \vec {i} + y \vec {j}, x \vec {i} + y \vec {j}) \\ & = & x x^{\prime} \det (\vec {i}, \vec {i}) + x y^{\prime} \det (\vec {i}, \vec {j}) + y x^{\prime} \det (\vec {j}, \vec {i}) + y y^{\prime} \det (\vec {j}, \vec {j}). \end{array}
$$

Comme $(\vec{i}, \vec{j})$ est une base orthonormée directe, alors :

$$
\det (\vec {i}, \vec {j}) = \| \vec {i} \| \| \vec {j} \| \sin (\vec {i}, \vec {j}) = 1 \times 1 \times \sin \left(\frac {\pi}{2}\right) = 1 \text { et } \det (\vec {j}, \vec {i}) = -\det (\vec {i}, \vec {j}) = -1.
$$

D'autre part, $\det(\vec{i},\vec{i})=\det(\vec{j},\vec{j})=0$. Il vient donc $\det(\vec{u},\vec{v})=xy'-yx'$. ☐

Proposition 15.13 (Interprétation en termes de nombres complexes).

Soient $\vec{u}$ et $\vec{v}$ deux vecteurs d'affixes respectives z et $z'$, alors :

$$
\det (\vec {u}, \vec {v}) = \operatorname{Im} \left(\overline {{z}} \times z^{\prime}\right).
$$

### 4 Droites

Proposition 15.14 (Équation cartésienne d'une droite).

(i) Toute droite du plan admet une équation cartésienne (EC) du type :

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

## L7 p. 6, lignes 213-231
– Prop : Interversion de deux vecteurs, permutation circulaire des vecteurs.

- Th : Expression analytique du produit mixte de trois vecteurs de l'espace dans une base orthonormée directe.

- Th : Aire d'un parallélogramme construit sur deux vecteurs non colinéaires.

- Th : Volume d'un parallélépipède construit sur trois vecteurs non coplanaires.

### SAVOIR-FAIRE

- Démontrer la colinéarité (ou non) de deux vecteurs du plan en utilisant le produit mixte.

- Démontrer la colinéarité (ou non) de deux vecteurs de l'espace en utilisant le produit vectoriel.

- Démontrer la coplanarité (ou non) de trois vecteurs de l'espace en utilisant le produit mixte.

- Démontrer qu'une base de trois vecteurs est orthonormée directe en utilisant le produit vectoriel.

- Calculer l'aire d'un parallélogramme, d'un triangle en utilisant le produit vectoriel.

## L7 p. 7, lignes 289-404
- Déterminer une équation cartésienne du plan médiateur d'un segment dans l'espace.

- Calculer la distance d'un point à une droite (dans le plan et l'espace), ou d'un point à un plan (dans l'espace).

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

- Bilinéarité : Le produit scalaire est linéaire par rapport au 1$^{\text{er}}$ vecteur et par rapport au 2$^{\text{nd}}$.

Pour tout triplet de vecteurs ($\vec{u}$ ; $\vec{v}$ ; $\vec{w}$) et tout couple de réels ($\lambda$; $\mu$), on a :

$(\lambda\vec{u} + \mu\vec{v}).\vec{w} = \lambda\vec{u}.\vec{w} + \mu\vec{v}.\vec{w}$ et (par symétrie) $\vec{u}.\vec{(l\vec{v} + \mu\vec{w})} = \lambda\vec{u}.\vec{v} + \mu\vec{u}.\vec{w}$.

Définition : Carré scalaire

Soit $\vec{u}$ un vecteur. Le carré scalaire de $\vec{u}$ est le produit scalaire $\vec{u}.\vec{u}$. On le note $\vec{u}^2$.

Propriété : Norme d'un vecteur

Propriété

Soit $\vec{u}$ un vecteur. $\| \vec{u} \| = 0 \Leftrightarrow \vec{u} = \vec{0}$.

Propriétés : Identités remarquables

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs.

$\bullet (\vec{u} + \vec{v})^2 = \vec{u}^2 + 2\vec{u}. \vec{v} + \vec{v}^2$, ce qui s'écrit aussi $\| \vec{u} + \vec{v} \|^2 = \| \vec{u} \|^2 + 2\vec{u}. \vec{v} + \| \vec{v} \|^2$.

$\bullet (\vec{u} - \vec{v})^2 = \vec{u}^2 - 2\vec{u}. \vec{v} + \vec{v}^2$, ce qui s'écrit aussi $\| \vec{u} - \vec{v} \|^2 = \| \vec{u} \|^2 - 2\vec{u}. \vec{v} + \| \vec{v} \|^2$.

$\bullet (\vec{u} + \vec{v}). (\vec{u} - \vec{v}) = \vec{u}^2 - \vec{v}^2$, ce qui s'écrit aussi $(\vec{u} + \vec{v}). (\vec{u} - \vec{v}) = \| \vec{u} \|^2 - \| \vec{v} \|^2$.

Conséquence

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs.

$\vec{u}.\vec{v} = \frac{1}{2} (\| \vec{u} + \vec{v} \|^2 - \| \vec{u} \|^2 - \| \vec{v} \|^2) = -\frac{1}{2} (\| \vec{u} - \vec{v} \|^2 - \| \vec{u} \|^2 - \| \vec{v} \|^2)$.

<!-- p. 9 -->
### 1. 3. Définition par le projeté orthogonal

Définition-Propriété : Produit scalaire par le projeté orthogonal

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs non nuls.

Soit A un point du plan ou de l'espace et les points B et C définis par : $\overrightarrow{AB} = \vec{u}$ et $\overrightarrow{AC} = \vec{v}$. Soit H le projeté orthogonal de C sur la droite (AB),

Alors $\vec{u}.\vec{v}=\overrightarrow{AB}.\overrightarrow{AC}=$ AB.AH si $\overrightarrow{AB}$ et $\overrightarrow{AH}$ sont de même sens.

- $AB.AH$ si $\overrightarrow{AB}$ et $\overrightarrow{AH}$ sont de sens contraires.

Soit K le projeté orthogonal de B sur la droite (AC),

Alors $\vec{u}.\vec{v} = \overrightarrow{AB}.\overrightarrow{AC} =$ $AK.AC\mathrm{si}\overrightarrow{AC}$ et $\overrightarrow{AK}$ sont de même sens. - $AK.AC\mathrm{si}\overrightarrow{AC}$ et $\overrightarrow{AK}$ sont de sens contraires.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p9-1.jpg)

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p9-2.jpg)

Conséquence

Soit $A, B$ et $C$ trois points distincts, du plan ou de l'espace.

Soit $H$ le projeté orthogonal de $C$ sur $(AB)$ et $K$ le projeté orthogonal de $B$ sur $(AC)$. Alors $AB.AH = AK.AC$.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p9-3.jpg)

### 2. Applications à la géométrie

Il existe de nombreuses applications à la géométrie qui donnent des résultats très pratiques sur les calculs de longueurs ou d'angles dans des triangles quelconques. Ces applications sont traitées en exercices. Même si ces formules de géométrie ne sont pas forcément à connaître par cœur, vous devez savoir qu'elles existent et savoir les retrouver. Vous en avez vues plusieurs en première et terminale.

### 3. Expression analytique du produit scalaire

3. 1. Coordonnées d'un vecteur dans une base

## L7 p. 10, lignes 441-463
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

## L7 p. 11, lignes 518-655
Soit ( $\vec{i}$ ;  $\vec{j}$ ;  $\vec{k}$ ) une base orthonormale de l'espace.

Soit  $\vec{u}$  un vecteur de l'espace, alors  $\vec{u} = (\vec{u}. \vec{i}) \vec{i} + (\vec{u}. \vec{j}) \vec{j} + (\vec{u}. \vec{k}) \vec{k}$.

ie les coordonnées de  $\vec{u}$  dans la base orthonormale ( $\vec{i}$ ;  $\vec{j}$ ;  $\vec{k}$ ) sont ( $\vec{u}. \vec{i}$ ;  $\vec{u}. \vec{j}$ ;  $\vec{u}. \vec{k}$ ).

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p11-1.jpg)

Théorème : Expression d'un vecteur dans une base orthonormale du plan

Soit ( $\vec{i}$ ;  $\vec{j}$ ) une base orthonormale du plan.

Soit  $\vec{u}$  un vecteur de l'espace, alors  $\vec{u} = (\vec{u}. \vec{i}) \vec{i} + (\vec{u}. \vec{j}) \vec{j}$.

ie les coordonnées de  $\vec{u}$  dans la base orthonormale ( $\vec{i}$ ;  $\vec{j}$ ) sont ( $\vec{u}. \vec{i}$ ;  $\vec{u}. \vec{j}$ ).

À retenir : Une manipulation classique sur les normes :

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs et  $k \in R$.

Si  $\vec{u} = k.\vec{v}$, alors  $\|\vec{u}\| = |k|.||\vec{v}\|$.

Rappelons aussi que s'il existe  $k \in R^{*}$  tel que  $\vec{u} = k.\vec{v}$  ou  $\vec{v} = k.\vec{u}$, alors  $\vec{u}$  et  $\vec{v}$  sont colinéaires.

De plus, si k > 0, alors  $\vec{u}$  et  $\vec{v}$  sont de même sens.

Et si k < 0, alors  $\vec{u}$  et  $\vec{v}$  sont de sens contraires.

Ainsi, à partir d'un vecteur  $\vec{u}$  non nul, on peut obtenir un unique vecteur  $\vec{i}$  normé colinéaire à  $\vec{u}$  et de même sens de la façon suivante :  $\vec{i} = \frac{1}{\|\vec{u}\|}\vec{u}$.

### 4. 3. Changement de base orthonormale

On n'apprendra pas par cœur ce résultat. On retiendra le moyen d'y parvenir.

Théorème : Formules de changement de base

Soit $\mathfrak{B} = (\vec{i};\vec{j})$ une base orthonormale du plan.

Soit $\vec{i} = a.\vec{i} + b.\vec{j}$ et $\vec{j}' = a'.\vec{i} + b'.\vec{j}$ deux vecteurs orthogonaux et normés du plan.

Soit $\vec{u}$ un vecteur quelconque du plan tel que $\vec{u} = x.\vec{i} + y.\vec{j} = \binom{x}{y}_B$.

Alors les composantes de $\vec{u}$ dans la base orthonormale $\mathfrak{B}' = (\vec{i};\vec{j}')$ sont

[\begin{cases}x' = ax + by \\y' = a'x + b'y\end{cases}]

Notation matricielle: $\binom{x'}{y'} = \left( \begin{array}{cc}a & b\\ a' & b' \end{array} \right)\binom{x}{y}$.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p11-2.jpg)

### Complément

Soit $A = \begin{pmatrix} a & a' \\ b & b' \end{pmatrix}$ où les colonnes sont les coordonnées de deux vecteurs $\vec{i} = \begin{pmatrix} a \\ b \end{pmatrix}$ et $\vec{j} = \begin{pmatrix} a' \\ b' \end{pmatrix}$ formant une base orthonormée. Alors $A$ est inversible et $A^{-1} = {}^t A$.

<!-- p. 12 -->
### 1. Produit mixte dans le plan 1. 1. Définition par les angles

Définition : Produit mixte dans le plan

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs du plan.

Le produit mixte de  $\vec{u}$  et  $\vec{v}$, noté [ $\vec{u}$ ;  $\vec{v}$ ] est le réel défini par :

- Si  $\vec{u}$  et  $\vec{v}$  sont non nuls : [ $\vec{u}$ ;  $\vec{v}$ ] = ||  $\vec{u}$  ||.||  $\vec{v}$  ||.sin( $\vec{u}$,  $\vec{v}$ ).

- Si  $\vec{u} = \vec{0}$  ou  $\vec{v} = \vec{0} : [\vec{u} ; \vec{v}] = 0$.

Remarque : On fera attention au fait que le produit mixte est défini par deux expressions selon que les vecteurs sont nuls ou pas. En effet, un angle orienté de vecteurs, dont l'un des vecteurs est nul, n'existe pas !

Interprétation géométrique

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs non nuls.

[ $\vec{u}$ ;  $\vec{v}$ ] est l'aire orientée du parallélogramme construit sur  $\vec{u}$  et  $\vec{v}$.

ie l'aire du parallélogramme est | [ $\vec{u}$ ;  $\vec{v}$ ] |.

Et plus précisément, [ $\vec{u}$ ;  $\vec{v}$ ] si la base ( $\vec{u}$ ;  $\vec{v}$ ) est directe.

et  $-[\vec{u} ; \vec{v}]$  si la base ( $\vec{u}$ ;  $\vec{v}$ ) est indirecte.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p12-1.jpg)

### 1.2. Propriétés

Ici, la base $(\vec{u} ; \vec{v})$ est indirecte.

Théorème : Colinéarité deux vecteurs

Soit $\vec{u}$ et $\vec{v}$ deux vecteurs non nuls.

$\vec{u}$ et $\vec{v}$ sont colinéaires ssi leur produit mixte est nul.

Conséquence immédiate : Nullité du produit mixte dans le plan

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs.

$[\vec{u} ; \vec{v}] = 0 \Leftrightarrow l'$  un des vecteurs  $\vec{u}$  et  $\vec{v}$  est nul, ou bien ils sont colinéaires.

Autrement dit,  $[\vec{u} ; \vec{v}] = 0 \Leftrightarrow (\vec{u} ; \vec{v})$  n'est pas une base du plan.

Conséquence immédiate : Base ou pas base ?

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs du plan.

( $\vec{u}$ ;  $\vec{v}$ ) est une base du plan  $\Leftrightarrow [\vec{u} ; \vec{v}] \neq 0$.

(i) Antisymétrie ou anticommutativité : Pour tout couple de vecteurs ( $\vec{u}$ ;  $\vec{v}$ ), on a [ $\vec{v}$ ;  $\vec{u}$ ] = -[ $\vec{u}$ ;  $\vec{v}$ ].

(ii) Distributivité sur l'addition : Pour tout triplet de vecteurs ( $\vec{u}$ ;  $\vec{v}$ ;  $\vec{w}$ ), on a :

[ $\vec{u}$ ;  $\vec{v}$ +  $\vec{w}$ ] = [ $\vec{u}$ ;  $\vec{v}$ ] + [ $\vec{u}$ ;  $\vec{w}$ ] et [ $\vec{u}$ +  $\vec{v}$ ;  $\vec{w}$ ] = [ $\vec{u}$ ;  $\vec{w}$ ] + [ $\vec{v}$ ;  $\vec{w}$ ].

(iii) Multiplication externe : Pour tout couple de vecteurs ( $\vec{u}$ ;  $\vec{v}$ ) et tout réel a, on a :

[a $\vec{u}$ ;  $\vec{v}$ ] = [ $\vec{u}$ ; a $\vec{v}$ ] = a [ $\vec{u}$ ;  $\vec{v}$ ].

(iv) Bilinéarité : Le produit mixte dans le plan est linéaire par rapport au 1 $^{er}$ vecteur et par rapport au 2 $^{nd}$.

Pour tout triplet de vecteurs ( $\vec{u}$ ;  $\vec{v}$ ;  $\vec{w}$ ) et tout couple de réels ( $\lambda$ ;  $\mu$ ), on a :

[ $\lambda\vec{u}$ +  $\mu\vec{v}$ ;  $\vec{w}$ ] =  $\lambda[\vec{u}$ ;  $\vec{w}$ ] +  $\mu[\vec{v}$ ;  $\vec{w}$ ] et [ $\vec{u}$ ;  $\lambda\vec{v}$ +  $\mu\vec{w}$ ] =  $\lambda[\vec{u}$ ;  $\vec{v}$ ] +  $\mu[\vec{u}$ ;  $\vec{w}$ ].

### 1. 3. Expression analytique du produit mixte

Soit $\mathfrak{B} = (\vec{i};\vec{j})$ une base orthonormale directe du plan. Soit $\vec{u} = x.\vec{i} + y.\vec{j}$ et $\vec{v} = x'.\vec{i} + y'.\vec{j}$. Alors $[\vec{u};\vec{v}] = xy' - yx'$.

On trouvera parfois la notation $\begin{vmatrix} x & x' \\ y & y' \end{vmatrix}$, qui permet de visualiser au brouillon, le « produit en croix » : $\begin{vmatrix} x & x' \\ y & y' \end{vmatrix}$. Cette formule peut vous rappeler des souvenirs.

En effet, en seconde, on pouvait voir que deux vecteurs $\vec{u}\binom{x}{y}$ et $\vec{v}\binom{x}{y'}$ étaient colinéaires si et seulement si $xy' - x'y = 0$. Cela venait du fait que l'on disait que les coordonnées étaient proportionnelles. C'est-à-dire que les coordonnées formaient un tableau de proportionnalité. Le produit des diagonales étaient égaux : $xy' = x'y$.

<!-- p. 13 -->
Propriété

Théorème : Nullité du produit vectoriel dans l'espace

Soit  $\vec{u}$  et  $\vec{v}$  deux vecteurs de l'espace.

## L7 p. 21, lignes 1210-1236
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
