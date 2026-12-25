# Dossier de la partie I

## Plan

I. Vecteurs et repérage dans le plan
  A. Vecteurs du plan
    1. Points, vecteurs et angles orientés
  B. Modes de repérage
    1. Bases, repères et coordonnées cartésiennes
    2. Coordonnées polaires
II. Produit scalaire et produit mixte dans le plan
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
| I | rayon polaire | $r$ | $\rho$ (L5) |
| I | angle polaire | $\theta$ | |
| I | vecteur unitaire d'angle polaire | $\vec{u}_\theta$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | | Écrire « orthonormé » (et non « orthonormal »), virgules et non points-virgules dans les couples, bases et produits mixtes. |
| D2 | toutes | | Une équation cartésienne s'écrit toujours avec second membre nul : ax + by + c = 0. Les exemples de L5 (ax + by = c) gardent leurs résultats, réécrits sous cette forme si l'énoncé général est utilisé ; dans les formules de L5, remplacer c par -c. |
| D3 | I | R24,R25 | Coordonnées polaires : tout couple de réels (r, θ) tel que OM = r uθ (L6). Dire ensuite que l'on choisit le plus souvent r positif, alors r = OM et θ est une mesure de l'angle (i, OM) pour M distinct de O (L4). Le point O a pour coordonnées polaires (0, θ), θ quelconque. |
| D4 | I | R25 | Avec r réel, les couples (r, θ + 2kπ) et (-r, θ + (2k+1)π) repèrent le même point ; avec r strictement positif, r est unique et θ est unique modulo 2π. |
| D6 | toutes | | Dans le plan les angles sont orientés, modulo 2π. Dans l'espace ils ne le sont pas et sont pris dans [0, π], donc leur sinus est positif ou nul. |
| D7 | I, II, V | R5,R53,R211 | Le vecteur nul est colinéaire, et orthogonal, à tout vecteur. Les énoncés de colinéarité et d'orthogonalité valent pour des vecteurs quelconques, même si L6 et L7 les supposent non nuls. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| geometrie-du-plan-1-p1-3.jpg | parallélogramme et deux représentants de u | R1 |
| geometrie-du-plan-1-p1-4.jpg | angle orienté (u, v) et sens positif | R4 |
| geometrie-du-plan-1-p2-1.jpg | vecteurs colinéaires u et v = 3/2 u | R5 |
| geometrie-du-plan-1-p2-2.jpg | décomposition de w sur la base (u, v) | R11 |
| geometrie-du-plan-1-p3-1.jpg | base orthonormée directe, angle π/2 | R14, R13 |
| geometrie-du-plan-1-p3-3.jpg | coordonnées polaires r, θ et vecteur unitaire uθ | R24 |
| geometrie-du-plan-2-p1-1.jpg | coordonnées cartésiennes x, y de M | R16 |
| geometrie-du-plan-2-p1-2.jpg | coordonnées polaires (rayon, θ) de M | R24 |
| geometrie-du-plan-4-p2-1.jpg | coordonnées d'un vecteur dans une base quelconque | R11 |
| geometrie-du-plan-4-p2-3.jpg | coordonnées de M dans un repère orthonormé direct | R16, R15 |
| geometrie-du-plan-4-p3-2.jpg | axe dirigé par uθ et point M, rayon r | R23, R24 |
| geometrie-du-plan-et-de-l-espace-3-p9-4.jpg | parallélogramme et diagonale u sur la base (i, j) | R11 |

## Programme officiel (pour latex/attendus.tex)

## Programme PTSI (lignes 1126-1300)

```
Géométrie du plan et de l’espace
À l’issue de la terminale, les étudiants connaissent le plan géométrique euclidien et l’espace géométrique euclidien de
                                                                                                  °!
dimension 3 en tant qu’ensembles de points, la façon d’associer à deux points A et B le vecteur AB , ainsi que les propriétés
                                                                                            °!
opératoires usuelles. À ce titre, on pourra utiliser la notation B = A + ~u , équivalente à AB = ~
                                                                                                 u.
Cette section permet d’illustrer géométriquement la théorie des systèmes linéaires et de renforcer l’intuition géométrique
en lien avec l’étude des espaces vectoriels abstraits. Il convient d’avoir recours à de nombreuses figures en dimension 2 et
en dimension 3.

A - Géométrie du plan

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Modes de repérage

Coordonnées cartésiennes. Coordonnées polaires d’un
point du plan supposé muni d’un repère orthonormé (ou
orthonormal).

b) Produit scalaire

Norme euclidienne dans R2 .                                        Interprétation de la norme en termes de distance.
Définition géométrique du produit scalaire : si ~
                                                u et ~
                                                     v sont        Interprétation en termes de projection orthogonale.
non nuls, alors                     °     ¢
                 u ·~
                 ~  v = k~
                         u kk~
                             v k cos ~
                                     u ,~
                                        v
et ~
   u ·~
      v = 0 sinon.
Bilinéarité, symétrie.                                             La démonstration n’est pas exigible.



C ONTENUS                                               C APACITÉS & C OMMENTAIRES
Expression dans une base orthonormée.
Identité remarquable k~      v k2 = k~
                          u +~       u k2 + k~
                                             v k2 + 2~
                                                     u ·~
                                                        v.               Formule de polarisation associée.
Caractérisation de l’orthogonalité de deux vecteurs.

c) Produit mixte dans le plan orienté

Définition géométrique : si ~    u et ~v sont
                                          ° non ¢ nuls, alors            Interprétation en terme d’aire orientée d’un parallélo-
                   [~
                    u ,~
                       v ] = k~
                              u kk~
                                  v k sin ~u ,~
                                              v                          gramme.
et [~
    u ,~
       v ] = 0 sinon.                                                    La notion d’orientation du plan est admise.
Bilinéarité, antisymétrie.                                               La démonstration n’est pas exigible.
Expression dans une base orthonormée directe.
Caractérisation de la colinéarité de deux vecteurs.

d) Droites

Paramétrage et équation cartésienne d’une droite défi-                   Notation A + Vect(~u ).
                                                                                                      °°!                 °°!
nie par un point et un vecteur directeur, par deux points                Lignes de niveau de M 7! ~u . AM et de M 7! [~
                                                                                                                      u , AM ].
distincts, par un point et un vecteur normal.                            Application à des problèmes de régionnement du plan.
Projeté orthogonal d’un point sur une droite.                            Application à des calculs de distances.

e) Cercles

Équation cartésienne et paramétrage d’un cercle en re-                   Caractérisation du cercle de diamètre [AB ] par l’équation
                                                                         °°! °°!
père orthonormé.                                                         M A · M B = 0.
                                                                         Exemples de problèmes d’intersection.



B- Géométrie de l’espace

                              C ONTENUS                                               C APACITÉS & COMMENTAIRES

a) Modes de repérage

Coordonnées cartésiennes. Coordonnées cylindriques.

b) Produit scalaire

Norme euclidienne dans R3 .
Définition géométrique du produit scalaire.
Bilinéarité, symétrie, expression dans une base orthonor-                Les démonstrations sont hors programme.
mée.

c) Produit vectoriel dans l’espace orienté

Définition géométrique du produit vectoriel de deux vec-                 Notation ~u ^~v.
teurs : si ~
           u et ~
                v sont non colinéaires, alors le produit vecto-          La notion d’orientation de l’espace, reposant sur les
riel de ~
        u et ~
             v est le vecteur ~n orthogonal au plan Vect(~     u ,~
                                                                  v ),   conventions physiques usuelles, est admise.
de norme k~   u kk~
                  v k| sin(~
                           u ,~
                              v )|, tel que (~
                                             u ,~
                                                v ,~
                                                   n ) soit une base     Interprétation de k~
                                                                                            u ^~
                                                                                               v k comme aire du parallélogramme
directe ; sinon le produit vectoriel est le vecteur nul.                 construit sur ~
                                                                                       u et ~
                                                                                            v.
Bilinéarité, antisymétrie, expression dans une base ortho-               Les démonstrations sont hors programme.
normée directe.
Condition de colinéarité de deux vecteurs.

d) Produit mixte dans l’espace orienté

Définition du produit mixte de trois vecteurs :                          Interprétation de [~
                                                                                            u ,~
                                                                                               v, w
                                                                                                  ~ ] comme volume orienté du pa-
                 [~
                  u ,~
                     v, w
                        ~ ] = (~
                               u ^~
                                  v) · w
                                       ~.                                rallélépipède construit sur les vecteurs ~
                                                                                                                  u ,~
                                                                                                                     v et w
                                                                                                                          ~.

Trilinéarité, antisymétrie, expression dans une base or-                 Les démonstrations sont hors programme.
thonormée directe.




C ONTENUS                                                C APACITÉS & C OMMENTAIRES
Condition de coplanarité de trois vecteurs.

e) Plans et droites

Différents modes de définition d’un plan : par un point            Notation A + Vect(~
                                                                                     u ,~
                                                                                        v ).
et deux vecteurs non colinéaires, un point et un vecteur
normal, trois points non alignés.
Représentation paramétrique et équation cartésienne.               Application à des problèmes de régionnement de l’espace.
                                                                   Exemples de problèmes d’intersections de plusieurs
                                                                   plans.
Différents modes de définition d’une droite : par un point
et un vecteur directeur, par deux points distincts, comme
intersection de deux plans.
Représentation paramétrique et système d’équations car-
tésiennes.
Projeté orthogonal d’un point sur une droite ou un plan.           Application à des calculs de distances.
                                                                   Exemples de problèmes d’intersection.
```

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L3:l1-74 | espace euclidien ; repères cartésiens quelconques |
| L4:l1-76 | géométrie du plan ; angles orientés, mesurés modulo 2π |
| L4:l79-148 | le plan est muni d'un repère orthonormé direct (O, i, j) |
| L5:l1-161 | géométrie du plan ; angles orientés |
| L6:l1-59 | géométrie du plan ; repères cartésiens quelconques |
| L6:l61-817 | le plan est muni d'un repère orthonormé direct (O, i, j) ; angles orientés |

## Énoncés des autres parties (pour les renvois)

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
| R1 | représentants d'un même vecteur et parallélogramme | propriété | L4:l9-11,L4:l19 | I.A.1 | garder L4 |
| R2 | point A + u, plan et espace | définition | L3:l8,L4:l13,l17,L6:l8 | I.A.1 | mixte |
| R3 | norme, distance, vecteur unitaire | définition | L4:l21,L4:l25 | I.A.1 | garder L4 |
| R4 | angle orienté, opposé et relation de Chasles | définition | L4:l23,L4:l27,L4:l29 | I.A.1 | garder L4 |
| R5 | vecteurs colinéaires | définition | L4:l40-44,L4:l50,L6:l12-14 | I.A.1 | mixte |
| R6 | coefficient non nul entre vecteurs non nuls colinéaires | remarque | L4:l46-48 | I.A.1 | garder L4 |
| R7 | vecteur nul colinéaire à tout vecteur | remarque | L6:l16-18 | I.A.1 | garder L6 |
| R8 | colinéarité, piège du vecteur nul | mise en garde | L4:l52 | I.A.1 | garder L4 |
| R9 | norme de ku, vecteurs de même sens ou de sens contraires | propriété | L7:l534-544 | I.A.1 | garder L7 |
| R10 | vecteur unitaire de même sens qu'un vecteur non nul | propriété | L7:l546 | I.A.1 | garder L7 |
| R11 | base du plan, existence et unicité des coordonnées d'un vecteur | théorème | L4:l54,l58,L4:l56,L6:l20-22,L6:l28-33,L6:l37,L7:l406-424,L7:l414 | I.B.1 | mixte |
| R12 | coordonnées d'une combinaison linéaire | propriété | L4:l60 | I.B.1 | garder L4 |
| R13 | base orthogonale, orthonormée, orthonormée directe du plan | définition | L4:l54,l58,L4:l83,L6:l45-53,L7:l426 | I.B.1 | mixte |
| R14 | orientation du plan, sens trigonométrique | définition | L4:l81,L4:l83,L6:l24-26 | I.B.1 | mixte |
| R15 | repère, repère orthonormé, repère orthonormé direct du plan | définition | L4:l64,L4:l81,L6:l20-22,L6:l55-57,L6:l59 | I.B.1 | mixte |
| R16 | coordonnées cartésiennes d'un point du plan | définition | L4:l66-70,L5:l6,l10,L5:l8,L6:l35,L6:l59 | I.B.1 | mixte |
| R17 | base pour les vecteurs, repère pour les points, plan | remarque | L6:l41-43 | I.B.1 | garder L6 |
| R18 | coordonnées du vecteur AB dans le plan | propriété | L4:l72-74 | I.B.1 | garder L4 |
| R19 | changement d'origine d'un repère du plan | propriété | L4:l76 | I.B.1 | garder L4 |
| R20 | norme et distance en base orthonormée du plan | propriété | L4:l85-95,L6:l234-240,L7:l449-455 | I.B.1 | mixte |
| R21 | norme euclidienne dans R2 | définition | L4:l97-103,L5:l22-24 | I.B.1 | mixte |
| R22 | norme euclidienne et module d'un complexe | remarque | L4:l105 | I.B.1 | garder L4 |
| R23 | vecteur u theta et repère polaire | définition | L4:l115-123,L6:l63-71,L6:l84 | I.B.2 | mixte |
| R24 | coordonnées polaires d'un point du plan | définition | L4:l107-113,L4:l115-123,L4:l125,L5:l12,l16,L5:l14,L6:l76-82,L6:l84 | I.B.2 | mixte |
| R25 | non-unicité des coordonnées polaires | mise en garde | L4:l129,L5:l12,l16,L6:l86-88 | I.B.2 | mixte |
| R26 | coordonnées polaires et affixe | propriété | L4:l127 | I.B.2 | garder L4 |
| R27 | passage entre coordonnées cartésiennes et polaires | méthode | L4:l131-137,L6:l467-479 | I.B.2 | mixte |
| R28 | coordonnées polaires de A(1,2) | exemple | L4:l142-146 | I.B.2 | garder L4 |
| R29 | coordonnées polaires de B(1,-2) | exemple | L4:l148 | I.B.2 | garder L4 |
| R30 | coordonnées polaires d'un point, toutes les solutions | exemple | L6:l481-491 | I.B.2 | garder L6 |
| R31 | coordonnées cartésiennes à partir des polaires | exemple | L6:l494-500 | I.B.2 | garder L6 |

# Extraits des sources

## L3 p. 1, lignes 1-16
<!-- p. 1 -->
Chapitre 16

## Géométrie élémentaire dans l'espace

### Les fondamentaux du cours

Dans tout ce chapitre, on considère l'espace géométrique euclidien E associé à l'espace des vecteurs $\vec{E}$ que l'on identifie à $R^{3}$. Ainsi, pour un point A de E et un vecteur $\vec{u}$ de $\vec{E}$, on note $A + \vec{u}$ l'unique point B tel que $\overrightarrow{AB} = \vec{u}$.

### 1 Repérage dans l'espace

Définition 16.1 (Coplanarité).

Trois vecteurs $\vec{u}$, $\vec{v}$ et $\vec{w}$ sont dits coplanaires si l'un des vecteurs peut s'exprimer comme combinaison linéaire des deux autres.

Autrement dit, s'il existe $(\lambda,\mu)\in\mathbf{R}^{2}$ tel que :

## L4 p. 1, lignes 1-156
<!-- p. 1 -->
## Géométrie élémentaire du plan

Ce chapitre a pour but de présenter de façon élémentaire la géométrie du plan en partant des notions vues dans le secondaire $^{1}$.

Nous supposons donc acquises les notions de points, de vecteurs, d'angle et donc d'orthogonalité, ainsi que de norme et donc de distance.
Rappelons les liens vus au lycée entre vecteurs et points.

- Plusieurs couples de points peuvent représenter un même vecteur $\vec{u}$. Plus précisément, on a $\vec{u} = \overrightarrow{AB} = \overrightarrow{CD}$ si, et seulement si, le quadrilatère $ABDC$ est un parallélogramme, c'est-à-dire si, et seulement si, ses diagonales ont le même milieu.

- Étant donné un point $A$ et un vecteur $\vec{u}$, il existe un unique point $B$ tel que $\overrightarrow{AB} = \vec{u}$. On le note $B = A + \vec{u}$.

D

Si $\vec{u}$ est représenté par le couple de points $(C, D)$, alors le point B est l'unique point tel que le quadrilatère ABDC soit un parallélogramme.

![Figure](figures/geometrie-du-plan-1-p1-3.jpg)

Lorsque $\vec{u}$ est un vecteur, $\|\vec{u}\|$ désigne sa norme. Lorsque A et B sont deux points du plan, $AB = \|\overrightarrow{AB}\|$ est la distance entre A et B.

![Figure](figures/geometrie-du-plan-1-p1-4.jpg)

Un vecteur est dit unitaire, ou normé, s'il est de norme 1.

Lorsque $\vec{u}$ et $\vec{v}$ sont deux vecteurs non nuls, l'angle (orienté) entre les vecteurs $\vec{u}$ et $\vec{v}$ est noté $(\vec{u},\vec{v})$.

Le fait que l'angle soit orienté dit en particulier que $(\vec{v},\vec{u})=-(\vec{u},\vec{v})$ et que l'on dispose de la relation de Chasles : pour tous vecteurs non nuls $\vec{u}$, $\vec{v}$ et $\vec{w}$, on a $(\vec{u},\vec{w})=(\vec{u},\vec{v})+(\vec{v},\vec{w})$.

1. En utilisant les propriétés des espaces vectoriels exposées plus loin dans ce livre et les notions d'espace vectoriel euclidien qui seront abordées en deuxième année, tout cela pourrait être rigoureusement établi et démontré.

ce

<!-- p. 2 -->
### I Modes de repérage

### 1 Coordonnées cartésiennes

On rappelle que deux vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires si, et seulement s'il existe $\lambda \in IR$ tel que :

$$
\vec {u} = \lambda \vec {v} \quad \mathrm{ou} \quad \vec {v} = \lambda \vec {u}.
$$

### Remarque

Si $\vec{u}$ et $\vec{v}$ sont non nuls et si $\vec{v} = \lambda \vec{u}$, alors $\lambda \neq 0$ et $\vec{u} = \frac{1}{\lambda} \vec{v}$.

![Figure](figures/geometrie-du-plan-1-p2-1.jpg)

Attention Pour traduire que deux vecteurs $\vec{u}$ et $\vec{v}$ sont colinéaires, on ne peut pas, a priori, simplement écrire $\vec{v} = \lambda \vec{u}$, avec $\lambda \in \mathbb{R}$. En effet, si $\vec{u}$ est nul et que $\vec{v}$ ne l'est pas, alors $\vec{u}$ et $\vec{v}$ sont colinéaires puisque $\vec{u} = 0 \cdot \vec{v}$, mais il est clair que l'on ne peut pas trouver de réel $\lambda$ tel que $\vec{v} = \lambda \vec{u}$.

Nous admettons que si deux vecteurs $\vec{u}$ et $\vec{v}$ sont non colinéaires, alors ils forment une base du plan, c'est-à-dire que tout vecteur $\vec{w}$ s'écrit de manière unique sous la forme $\vec{w} = x\vec{u} + y\vec{v}$, où $x$ et $y$ sont des réels.

![Figure](figures/geometrie-du-plan-1-p2-2.jpg)

On dit que $(x,y)\in\mathbb{R}^{2}$ est le couple de coordonnées de $\vec{w}$ dans la base $(\vec{u},\vec{v})$. On dit aussi que x et y sont les coordonnées du vecteur $\vec{w}$ dans la base $(\vec{u},\vec{v})$. On dit que la base $(\vec{u},\vec{v})$ est orthonormée si les vecteurs $\vec{u}$ et $\vec{v}$ sont orthogonaux et de norme 1.

Ainsi, si $\vec{w}$ et $\vec{w}'$ sont deux vecteurs de coordonnées respectives $(x,y)$ et $(x',y')$ dans la base $(\vec{u},\vec{v})$, alors, pour tout $(\alpha,\beta)\in\mathbb{R}^{2}$, le vecteur $\alpha\vec{w}+\beta\vec{w}'$ a pour coordonnées $(\alpha x+\beta x',\alpha y+\beta y')$.

La notion de base sera reprise dans le chapitre 23 d'algèbre linéaire.

Un repère du plan est un triplet $(O, \vec{u}, \vec{v})$ où O est un point du plan appelé origine et $(\vec{u}, \vec{v})$ une base du plan. Le repère est orthonormé si $(\vec{u}, \vec{v})$ est une base orthonormée.

### Définition 1

On appelle coordonnées cartésiennes d'un point M dans le repère $\mathcal{R} = (O, \vec{u}, \vec{v})$ le couple de réels $(x, y)$ tel que $\overrightarrow{OM} = x\vec{u} + y\vec{v}$.

On note alors $M\big|_{y}^{x}$ ou $M(x,y)$.

### Remarques

- Si $A$ et $B$ sont deux points de coordonnées respectives $(x_A, y_A)$ et $(x_B, y_B)$ dans le repère $\mathcal{R} = (O, \vec{u}, \vec{v})$, alors le vecteur $\overrightarrow{AB}$ a pour coordonnées $(x_B - x_A, y_B - y_A)$ dans la base $(\vec{u}, \vec{v})$.

- Les coordonnées d'un point dépendent de l'origine. Plus précisément, si le point $O'$ a pour coordonnées $(x_{O'}, y_{O'})$ dans le repère $\mathcal{R} = (O, \vec{u}, \vec{v})$, alors un point $M$ de coordonnées $(x, y)$ dans le repère $\mathcal{R}$ a pour coordonnées $(x - x_{O'}, y - y_{O'})$ dans le repère $\mathcal{R}' = (O', \vec{u}, \vec{v})$.

<!-- p. 3 -->
### 2 Coordonnées polaires

Dans cette partie, on munit le plan d'un repère orthonormé direct $\mathcal{R} = (O, \vec{i}, \vec{j})$ (le caractère direct correspond au fait que l'on passe du vecteur $\vec{i}$ au vecteur $\vec{j}$ « en tournant de $\frac{\pi}{2}$ » dans le sens contraire des aiguilles d'une montre, appelé aussi sens positif).

![Figure](figures/geometrie-du-plan-1-p3-1.jpg)

Lorsque qu'un vecteur $\vec{u}$ a pour coordonnées $(x,y)$ dans la base orthonormée $(\vec{i},\vec{j})$, la longueur $\|\vec{u}\|$ vérifie :

$$
\| \vec {u} \| = \sqrt {x^{2} + y^{2}}.
$$

La distance entre deux points A et B de coordonnées respectives $(x_{A}, y_{A})$ et $(x_{B}, y_{B})$ dans un repère orthonormé vérifie :

$$
A B = \| \overrightarrow {A B} \| = \sqrt {(x_{B} - x_{A})^{2} + (y_{B} - y_{A})^{2}}.
$$

Définition 2

La norme euclidienne de $(x,y)\in\mathbb{R}^{2}$ est définie par :

$$
\left\| (x, y) \right\| = \sqrt {x^{2} + y^{2}}.
$$

Remarque La norme euclidienne du couple $(x,y)$ est aussi le module du complexe $x+iy$.

Définition 3

On appelle coordonnées polaires d'un point $M \neq O$ dans le repère orthonormé direct $(O, \vec{i}, \vec{j})$ tout couple de réels $(r, \theta)$ tel que :

$$
r = O M \quad \text { et } \quad (\vec {\imath}, \overrightarrow {O M}) \equiv \theta [ 2 \pi ].
$$

Remarques Soit M un point distinct de O.

- Pour $\theta \in \mathbb{R}$, on pose $u_{\theta} = \cos \theta \vec{\imath} + \sin \theta \vec{j}$.

Le point M a pour coordonnées polaires $(r,\theta)$ si, et seulement si :

$$
r > 0 \quad \mathrm{et} \quad \overrightarrow {O M} = r \vec {u}_{\theta}.
$$

![Figure](figures/geometrie-du-plan-1-p3-3.jpg)

- Si $M$ a pour affixe $z$, alors le point $M$ a pour coordonnées polaires $(r, \theta)$ si, et seulement si, $r = |z|$ et $\theta$ est un argument de $z$.

- Il n'y a pas unicité des coordonnées polaires : si un point $M$ a pour coordonnées polaires $(r, \theta)$, alors les coordonnées polaires de $M$ sont les couples $(r', \theta')$ tels que $r = r'$ et $\theta \equiv \theta'$ [2π].

Point méthode Si M a pour coordonnées cartésiennes $(x, y)$ et pour coordonnées polaires $(r, \theta)$ alors :

Exo 16.1

$$
r = \sqrt {x^{2} + y^{2}}, \quad \cos \theta = \frac {x}{\sqrt {x^{2} + y^{2}}} \quad \mathrm{et} \quad \sin \theta = \frac {y}{\sqrt {x^{2} + y^{2}}}.
$$

<!-- p. 4 -->

Ex. 1. Le point $A(1,2)$ a pour coordonnées polaires $(\sqrt{5},\theta)$ où $\cos \theta = \frac{1}{\sqrt{5}}$ et $\sin \theta = \frac{2}{\sqrt{5}}$. Comme $\cos \theta$ et $\sin \theta$ sont positifs, on peut choisir $\theta$ dans l'intervalle $[0,\frac{\pi}{2}]$ et, d'après les définitions des fonctions circulaires réciproques, on a :

$$
\theta = \operatorname{Arccos} {\frac {1}{\sqrt {5}}} \qquad \mathrm{ouencore} \qquad \theta = \operatorname{Arcsin} {\frac {2}{\sqrt {5}}} \cdot
$$

Ex. 2. Le point $B(1, -2)$ a pour coordonnées polaires $(\sqrt{5}, \theta)$ où $\cos \theta = \frac{1}{\sqrt{5}}$ et $\sin \theta = -\frac{2}{\sqrt{5}}$. Comme $\cos \theta$ est positif et $\sin \theta$ est négatif, on peut choisir $\theta$ dans l'intervalle $[-\frac{\pi}{2}, 0]$. D'après la définition de la fonction Arcsin, on a $\theta = \text{Arcsin} \frac{-2}{\sqrt{5}} = -\text{Arcsin} \frac{2}{\sqrt{5}}$.

### II Produit scalaire

### 1 Définition

Définition 4

Si $\vec{u}$ et $\vec{v}$ sont deux vecteurs non nuls, on appelle produit scalaire entre $\vec{u}$ et $\vec{v}$ le réel :

## L5 p. 1, lignes 1-32
<!-- p. 1 -->
## Résumé de cours

### Modes de repérage

Définition : Dans le plan $\mathbb{R}^{2}$, on considère un repère $\mathcal{R} = (O, \vec{i}, \vec{j})$, où $O$ est un point du plan et les vecteurs $\vec{i}$ et $\vec{j}$ sont non colinéaires. À tout point $M$ du plan, on peut associer le couple $(x, y)$ de ses coordonnées dans le repère $\mathcal{R}$, qui correspond à l'unique décomposition : $\overrightarrow{OM} = x \cdot \vec{i} + y \cdot \vec{j}$.

![Figure](figures/geometrie-du-plan-2-p1-1.jpg)

Le couple $(x,y)$ est appelé couple des coordonnées cartésiennes du point M dans le repère R.

Définition : Dans le plan $\mathbb{R}^2$ rapporté au repère orthonormé direct $\mathcal{R} = (O, \vec{i}, \vec{j})$, on peut repérer n'importe quel point $M$ par un angle $\theta$ tel que le vecteur $\vec{u}_{\theta} = (\cos \theta, \sin \theta)$ (image du vecteur $\vec{i}$ par une rotation d'angle $\theta$ ), soit colinéaire au vecteur $\overrightarrow{OM}$ et un nombre $\rho$ tel que $\overrightarrow{OM} = \rho \cdot \vec{u}_{\theta}$. En fait, on a au choix: $(\rho, \theta) = (OM, (\vec{i}, \overrightarrow{OM})(2\pi])$ ou $(\rho, \theta) = (-OM, (\vec{i}, \overrightarrow{OM}) + \pi[2\pi])$.

![Figure](figures/geometrie-du-plan-2-p1-2.jpg)

Le couple $(\rho,\theta)$ est appelé couple des coordonnées polaires du point M.

### Produit scalaire

Produit scalaire de deux vecteurs, norme euclidienne d'un vecteur

Définition : Dans le plan vectoriel $\mathbb{R}^{2}$ rapporté à une base orthonormée (BON) ( $\vec{e}_{1},\vec{e}_{2}$ ), pour tous vecteurs $\vec{u}$ et $\vec{v}$, on appelle :

- norme euclidienne du vecteur $\vec{u}=u_{1}\cdot\vec{e}_{1}+u_{2}\cdot\vec{e}_{2}$, le nombre positif $\|\vec{u}\|=\sqrt{u_{1}^{2}+u_{2}^{2}}$ ;

- produit scalaire entre les vecteurs $\vec{u}$ et $\vec{v}$, le nombre $\vec{u} \cdot \vec{v} = \| \vec{u} \| \| \vec{v} \|\cos \theta$, avec $\theta$ l'angle orienté $(\vec{u}, \vec{v})$ (si les vecteurs sont non nuls) - le produit scalaire étant nul si l'un des vecteurs est nul.

Proposition 14.1.— Soit $\vec{u}$, $\vec{v}$ deux vecteurs non nuls du plan puis $O, A, B$ des points tels que $\vec{u} = \overrightarrow{OA}$, $\vec{v} = \overrightarrow{OB}$. On note $\Delta = (OA)$ et $B'$ le projeté orthogonal de $B$ sur $\Delta$. Alors

$$
\vec {u} \cdot \vec {v} = \overrightarrow {O A} \cdot \overrightarrow {O B} = \overline {{{O A}}} \times \overline {{{O B^{\prime}}}}.
$$

## L6 p. 1, lignes 1-96
<!-- p. 1 -->
Chapitre 15

## Géométrie élémentaire du plan

### Les fondamentaux du cours

Dans tout ce chapitre, on considère le plan géométrique euclidien $E$ associé au plan vectoriel $\vec{E}$ que l'on identifie à $\mathbf{R}^{2}$ ou à $\mathbf{C}$, de telle sorte que si $A$ est un point de $E$ et $\vec{u}$ un vecteur de $\vec{E}$, on note $A + \vec{u}$ l'unique point $B$ tel que $\overrightarrow{AB} = \vec{u}$.

### 1 Repérage dans le plan

Définition 15.1 (Colinéarité).

Deux vecteurs $\vec{u}$ et $\vec{v}$ sont dits colinéaires s'il existe $k \in \mathbf{R}$ tel que $\vec{v} = k\vec{u}$ ou $\vec{u} = k\vec{v}$.

Remarque.

Le vecteur nul est colinéaire à tout autre vecteur.

Définition 15.2 (Repère cartésien).

On appelle repère cartésien du plan E tout triplet $(O, \vec{i}, \vec{j})$ où O est un point quelconque du plan E et $(\vec{i}, \vec{j})$ sont deux vecteurs non colinéaires du plan vectoriel $\vec{E}$. On dit que $(\vec{i}, \vec{j})$ est une base du plan vectoriel $\vec{E}$.

Remarque.

Le plan étant muni d'un repère $(O, \vec{i}, \vec{j})$, on choisira de l'orienter dans le sens anti-horaire, également appelé sens trigonométrique.

Théorème 15.1 (Existence et unicité des coordonnées).

Soit $(O; \vec{i}, \vec{j})$ un repère cartésien du plan.

<!-- p. 2 -->
Pour tout vecteur $\vec{u}$ du plan vectoriel il existe un unique couple de réels $(x,y)$, appelé couple de coordonnées cartésiennes de $\vec{u}$, tel que $\vec{u} = x\vec{i} + y\vec{j}$. On note souvent $\vec{u}\binom{x}{y}$.

Pour tout point M du plan, les coordonnées du vecteur OM sont appelées coordonnées cartésiennes de M.

![Figure](figures/geometrie-du-plan-4-p2-1.jpg)

M

Remarque.

Une base d'un plan permet de déterminer d'une manière unique les coordonnées des vecteurs du plan alors qu'un repère permet de déterminer d'une manière unique les coordonnées des points du plan.

Définition 15.3.

On dit que $(\vec{i}, \vec{j})$ est une :

(i) base orthogonale du plan lorsque $(\vec{i}, \vec{j}) = \pm\frac{\pi}{2}$ ;

(ii) base orthonormée du plan lorsque $(\vec{i}, \vec{j}) = \pm\frac{\pi}{2}$ et $\|\vec{i}\| = \|\vec{j}\| = 1$ ;

(iii) base orthonormée directe du plan lorsque $(\vec{i},\vec{j}) = \frac{\pi}{2}$ et $\| \vec{i}\| = \| \vec{j}\| = 1.$

Définition 15.4 (Repère orthonormé direct).

On appelle repère orthonormé direct du plan tout repère $(O; \vec{i}, \vec{j})$ avec O un point du plan E et $(\vec{i}, \vec{j})$ une base orthonormée directe du plan vectoriel $\vec{E}$.

![Figure](figures/geometrie-du-plan-4-p2-3.jpg)

On se placera pour la suite dans un repère orthonormal direct du plan $(O;\vec{i},\vec{j})$.

Définition 15.5 (Repère polaire, coordonnées polaires).

(i) Pour $\theta \in \mathbf{R}$, on pose :

$$
\vec {u}_{\theta} = \cos (\theta) \vec {i} + \sin (\theta) \vec {j} e t \vec {v}_{\theta} = \cos \left(\theta + \frac {\pi}{2}\right) \vec {i} + \sin \left(\theta + \frac {\pi}{2}\right) \vec {j}.
$$

Le triplet $(O; \vec{u}_{\theta}, \vec{v}_{\theta})$ est un repère du plan, appelé repère polaire d'angle $\theta$.

<!-- p. 3 -->

(ii) On appelle coordonnées polaires d'un point M du plan tout couple de réels $(r,\theta)$ tel que :

$$
\overrightarrow {O M} = r \vec {u}_{\theta} = r (\cos (\theta) \vec {i} + \sin (\theta) \vec {j}).
$$

On les notera [r, θ].

![Figure](figures/geometrie-du-plan-4-p3-2.jpg)

Attention

Les coordonnées polaires d'un point donné ne sont pas uniques. Par exemple, $(r,\theta)$, $(r,\theta + 2\pi)$ et $(-r,\theta + \pi)$ sont des coordonnées polaires d'un même point.

### 2 Produit scalaire

Définition 15.6 (Définition géométrique du produit scalaire).

Soient $\vec{u}$ et $\vec{v}$ deux vecteurs de $\vec{E}$, on définit le produit scalaire de $\vec{u}$ et $\vec{v}$ par :

$$

## L6 p. 5, lignes 226-248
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

## L6 p. 10, lignes 459-508
Pour tous $(\theta, \theta') \in \mathbf{R}^2$, on $a$ :

$S_{\theta} \times S_{\theta'} = R_{\theta - \theta'}, S_{\theta}$ est invertible et $S_{\theta}^{-1} = S_{\theta}$.

### Méthodes

Méthode 1 : Relations entre coordonnées cartésiennes et coordonnées polaires

$\lesssim$ Soit un point $M$ de coordonnées cartésiennes $(x,y)$ et de coordonnées polaires $[r,\theta]$.

Le passage des coordonnées cartésiennes aux coordonnées polaires d'un vecteur et inversement se fait d'après les relations suivantes :

$$
x = r \cos (\theta), y = r \sin (\theta) \mathrm{et} r^{2} = x^{2} + y^{2}.
$$

On choisit souvent $r = \sqrt{x^2 + y^2}$ plutôt que $r = -\sqrt{x^2 + y^2}$ mais dans tous les cas on adapte notre choix pour déterminer un angle $\theta$ qui convient.

### Exemple 15.1

Déterminer des coordonnées polaires d'un point M de coordonnées cartésiennes $(\sqrt{3}, -2)$.

Solution :

On calcule $r = \sqrt{(\sqrt{3})^2 + (-2)^2} = \sqrt{7}$ et on en déduit que l'on a $\cos(\theta) = \frac{\sqrt{3}}{\sqrt{7}}$ d'où $\theta = \pm \arccos\left(\frac{\sqrt{3}}{\sqrt{7}}\right)$. Or, puisque l'on a $\sin(\theta) = \frac{-2}{\sqrt{7}} < 0$, alors on en déduit finalement que $\theta = -\arccos\left(\frac{\sqrt{3}}{\sqrt{7}}\right)$. On pourrait bien évidement pu choisir $\theta = -\arccos\left(\frac{\sqrt{3}}{\sqrt{7}}\right) + 2k\pi$ pour n'importe quel entier $k$.

On aurait également pu prendre $[r, \theta]$ avec $r = -\sqrt{7}$ et $\theta = -\arccos\left(\frac{\sqrt{3}}{\sqrt{7}}\right) + (2k+1)\pi$, pour $k \in Z$.

√ Comme la fonction arccos est à valeurs dans $[0,\pi]$, si le sinus (donc y) était positif, alors on aurait obtenu $\theta = +\arccos\left(\frac{x}{r}\right)$.

<!-- p. 11 -->
### Exemple 15.2

Déterminer des coordonnées cartésiennes d'un point M de coordonnées polaires $\left[r=1,\theta=\frac{2\pi}{3}\right]$.

### Solution :

On obtient immédiatement $x = 1 \times \cos\left(\frac{2\pi}{3}\right) = -\frac{1}{2}$ et $y = 1 \times \sin\frac{2\pi}{3} = \frac{\sqrt{3}}{2}$.

### Méthode 2 : Savoir caractériser une droite

### Une droite D est déterminée :

(i) Soit par la donnée de deux points distincts $A$ et $B$. La droite $\mathcal{D}$ est donc l'ensemble des points $M$ tels que les points $A, M, B$ sont alignés :

$$

## L7 p. 9, lignes 398-434
### 2. Applications à la géométrie

Il existe de nombreuses applications à la géométrie qui donnent des résultats très pratiques sur les calculs de longueurs ou d'angles dans des triangles quelconques. Ces applications sont traitées en exercices. Même si ces formules de géométrie ne sont pas forcément à connaître par cœur, vous devez savoir qu'elles existent et savoir les retrouver. Vous en avez vues plusieurs en première et terminale.

### 3. Expression analytique du produit scalaire

3. 1. Coordonnées d'un vecteur dans une base

Définition : Base du plan

- Deux vecteurs $\vec{i}$ et $\vec{j}$ du plan forment une base du plan si ils sont non colinéaires.

Remarquons que les deux vecteurs $\vec{i}$ et $\vec{j}$ forment un parallélogramme.

Considérons un vecteur $\vec{u}$ du plan et construisons le parallélogramme dont les côtés sont portés par $\vec{i}$ et $\vec{j}$ et la diagonale est $\vec{u}$.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p9-4.jpg)

Alors $\vec{u}$ s'exprime comme la somme d'un vecteur colinéaire à $\vec{i}$ (donc de la forme $x.\vec{i}$, avec $x\in$ colinéaire à $\vec{j}$ (donc de la forme $y.\vec{j}$, avec $y\in\mathbb{R}$ )

Donc tout vecteur du plan $\vec{u}$ s'écrit comme combinaison linéaire des vecteurs $\vec{i}$ et $\vec{j}:\vec{u}=x.\vec{i}+y.\vec{j}$.

Les réels $x$ et $y$ s'appellent les composantes du vecteur $\vec{u}$ dans la base $\mathcal{B} = (\vec{i};\vec{j})$.

Si $\mathcal{B} = (\vec{i};\vec{j})$, alors le vecteur $\vec{u} = x.\vec{i} +y.\vec{j}$ s'écrira $\vec{u}\binom{x}{y}_B$.

S'il n'y a pas de confusion possible, on omettra le B en indice.

- La base $(\vec{i};\vec{j})$ est dite orthonormale si les vecteurs $\vec{i}$ et $\vec{j}$ sont orthogonaux et normés. ie $\vec{i}.\vec{j}=0$ et $\|\vec{i}\|=||\vec{j}\|=1$.

Définition : Base de l'espace

- Trois vecteurs $\vec{i},\vec{j}$ et $\vec{k}$ de l'espace forment une base de l'espace si ils sont non coplanaires.

![Figure](figures/geometrie-du-plan-et-de-l-espace-3-p9-5.jpg)

<!-- p. 10 -->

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

## L7 p. 11, lignes 526-554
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
