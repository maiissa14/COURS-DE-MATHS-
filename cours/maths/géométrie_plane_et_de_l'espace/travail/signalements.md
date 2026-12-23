# Signalements : géométrie_plane_et_de_l'espace

## Partie I

# Signalements : partie I

Aucune erreur (format ERREUR) repérée dans les passages de la partie I. Aucune preuve dans les sources. Aucun passage illisible, aucun exemple sans correction, aucune notion hors programme.

## Contradiction
- C1 (R30, R31) : coordonnées polaires, r > 0 et M distinct de O (L1 p.3) contre r de signe quelconque (L2 p.1, L4 p.3). Les deux versions sont gardées, avec la mention que le programme ne tranche pas. R32 et R33 sont rattachés à la convention r > 0 ; R34 donne les deux descriptions de la non-unicité.

## Énoncés complétés
- R2 (L1 p.1, L4 p.1) : « Pour tout point A et tout vecteur u » ; quantificateurs donnés par le texte de L4 p.1.
- R6 (L3 p.11) : « u et v non nuls » pour « même sens » et « sens contraires » (le vecteur nul n'a pas de sens) ; « u non nul » pour le vecteur normé, déjà dans la source.
- R7 (L1 p.1) : égalités d'angles orientés écrites modulo 2π (convention d'écriture des angles de L1 p.3).
- R18 (L1 p.2-3, L3 p.9, L4 p.2) : vecteurs non nuls pour une base orthogonale (sinon l'angle n'est pas défini) ; angles modulo 2π.
- R36 (L1 p.3, L4 p.10) : M distinct de O pour cos θ et sin θ (dénominateur non nul ; L1 p.3, définition 3).

## Changements de notation
- R6 : k (L3) devient λ. R9 : k (L4) devient λ. R16 : α, β (L1) deviennent λ, μ ; les vecteurs w, w' et la base (u, v) de L1 sont conservés.
- Repère et base : (e1, e2) et (i, j) non fléchés des sources notés (i, j) avec flèches ; ρ (L2) devient r.
- R15 : la remarque du parallélogramme (L3 p.9, écrite avec i, j et u) est réécrite avec la base (u, v) et le vecteur w du théorème.
- « Dans la suite, on note r le rayon polaire » annoncé en tête de I.C.

## Divers
- R29 : mention ajoutée d'après L2 p.1 : u_θ est l'image de i par la rotation d'angle θ.
- R36 : le renvoi « (Exo 16.1) » de L1 n'est pas recopié.

## Figures à extraire
FIGURE FAITE (TikZ) | corps/I.tex | R3 | I.A.1 | après la remarque sur B = A + u | L1 p.1 | parallélogramme ABDC avec ses diagonales, côtés AB et CD portant u
FIGURE FAITE (TikZ) | corps/I.tex | R8 | I.A.2 | après la définition de l'angle orienté (R7) | L1 p.1 | angle orienté (u, v) et sens positif
FIGURE FAITE (TikZ) | corps/I.tex | R13 | I.A.3 | après la mise en garde R12 | L1 p.2 | vecteurs colinéaires u et v = (3/2)u
FIGURE FAITE (TikZ) | corps/I.tex | R17 | I.B.1 | après la propriété R16 | L1 p.2 | décomposition w = x u + y v (parallélogramme)
FIGURE FAITE (TikZ) | corps/I.tex | R21 | I.B.2 | après la définition des coordonnées d'un point (R20) | L4 p.2 | repère oblique, point M et ses coordonnées
FIGURE FAITE (TikZ) | corps/I.tex | R21 | I.B.2 | après la figure du repère oblique | L4 p.2 | repère orthonormé, point M de coordonnées x, y
FIGURE FAITE (TikZ) | corps/I.tex | R22 | I.B.2 | après les figures de R21 | L1 p.3 | repère orthonormé direct du plan
FIGURE FAITE (TikZ) | corps/I.tex | R35 | I.C.1 | après la mise en garde sur la non-unicité (R34) | L1 p.3 | point M de coordonnées polaires (r, θ) et vecteur u_θ

## Partie II

# Signalements : partie II (lignes R41 à R94)

## Contradictions
Aucune dans cette partie. Différences de forme : F5 (les deux formules de polarisation, 1/2 et 1/4, sont gardées), F7 (théorèmes d'orthogonalité et de colinéarité énoncés pour des vecteurs quelconques).

## Hors programme
R89 (indépendance du déterminant) : mention « (hors programme PTSI et PT) » dans le titre de la boîte. R70 (Cauchy-Schwarz) : au programme PT, sans mention.

## Énoncés complétés
- R47, produit scalaire et projeté orthogonal (L2:p1, L3:p9, L4:p3). Ajout : définition de la mesure algébrique sur une droite orientée (MN ou -MN selon le sens). Justification : L2 et L4 emploient la mesure algébrique sur la droite orientée ; L3 distingue les cas « même sens / sens contraires ».
- R52, vecteurs orthogonaux (L3:p8). Ajout : par convention le vecteur nul est orthogonal à tout vecteur. Justification : usage de L1 et L2 (vecteurs quelconques).
- R90, partie réelle (L1:p8, L4:p4). Ajout : repère orthonormé direct. Justification : hypothèse posée par L1 p. 8.
- R91, partie imaginaire (L1:p8, L4:p7). Ajout : repère orthonormé direct. Justification : hypothèse posée par L1 p. 8.

## Choix de rédaction à connaître
- R46 : les savoir-faire de L3 p. 6 renvoient aux énoncés (R43, R62), la partie II n'ayant pas de ligne « méthode » pour eux.
- R53, R79 : les « Point méthode » de L1 (p. 4 et p. 6) sont rédigés en méthodes à l'Annexe C.
- R62 : seule la preuve de L1 est reproduite (décision du tableau) ; celle de L4 (même idée) ne l'est pas.
- R86 : preuve de L1, complétée par le calcul de [i,j] de L4.
- R78 : L2 ne donne pas de preuve ; renvoi à l'exemple R93.
- R63 : aucune preuve dans les sources ; de même R89.

## Changements de notation
- L'angle de deux vecteurs noté θ par L1 (p. 7, 17) et L2 est écrit « angle (u,v) » ; dans les preuves des lemmes R59 et R83, θ reste comme mesure de cet angle et angle polaire de v (vecteur u_θ).
- Aire du parallélogramme : S (L1) devient 𝒜 ; l'aire orientée, 𝒜 chez L1, devient 𝒜_or.
- Produit mixte : det (L4) et Det (L3) deviennent [u,v] ; « déterminant » est gardé comme synonyme.
- Scalaires k (L4) et a (L3) : λ.
- Coordonnées (u1,u2), (v1,v2) et vecteurs e1, e2 (L2) : (x,y), (x',y'), i, j.
- K désigne un point (projeté orthogonal) dans cette partie.

## Passages illisibles, exemples sans correction
Aucun.

## Figures à extraire
FIGURE FAITE (TikZ) | exemples/II.tex | R45 | II.A.1 | après l'exemple « Produit scalaire dans un triangle équilatéral » | L1 p.4 | triangle équilatéral et angle π/3
FIGURE FAITE (TikZ) | corps/II.tex | R49 | II.A.2 | après la proposition « Produit scalaire et projeté orthogonal » (R47) | L3 p.9 | projeté H de C sur (AB), deux configurations
FIGURE FAITE (TikZ) | corps/II.tex | R50 | II.A.2 | après le corollaire « Projetés dans un triangle » (R48) | L3 p.9 | triangle ABC et projetés H et K
FIGURE FAITE (TikZ) | corps/II.tex | R57 | II.A.3 | après la remarque sur le triangle rectangle (R56) | L1 p.6 | triangle ABC rectangle en A
FIGURE FAITE (TikZ) | preuves/II.tex | R60 | II.A.4 | à la fin de la preuve du lemme R59 | L1 p.17 | lemme du produit scalaire, x = ‖v‖ cos θ
FIGURE FAITE (TikZ) | corps/II.tex | R69 | II.A.6 | après la proposition « Identité du parallélogramme » (R68) | L1 p.6 | parallélogramme ABCD et ses diagonales
FIGURE FAITE (TikZ) | exemples/II.tex | R75 | II.B.1 | après l'exemple R74 | L1 p.6 | angles (i,j) et (j,i)
FIGURE FAITE (TikZ) | corps/II.tex | R77 | II.B.2 | après la proposition « Aire orientée d'un parallélogramme » (R76) | L1 p.7 | parallélogramme construit sur u et v, hauteur, deux orientations
FIGURE FAITE (TikZ) | preuves/II.tex | R84 | II.B.4 | à la fin de la preuve du lemme R83 | L1 p.17 | lemme du produit mixte, y = ‖v‖ sin θ
FIGURE FAITE (TikZ) | corps/II.tex | R88 | II.B.5 | après la remarque sur le produit en croix (R87) | L3 p.12 | schéma du produit en croix
FIGURE FAITE (TikZ) | exemples/II.tex | R94 | II.C.1 | après l'exemple R93 | L1 p.8 | triangle ABC complété en parallélogramme

## Erreurs des sources
ERREUR | R62 | preuves/II.tex | L4 p.4 | u·v = (xi + yj)·(xi + yj) = xx'(i·i) + ... | u·v = (xi + yj)·(x'i + y'j) = xx'(i·i) + ... | la suite du calcul et l'énoncé donnent xx' + yy' ; preuve de L4 non reproduite (décision : garder L1), rien à modifier dans le cours
ERREUR | R63 | corps/II.tex | L3 p.11 | Soit u un vecteur de l'espace (théorème « base orthonormale du plan ») | Soit u un vecteur du plan | le titre et la base (i,j) sont ceux du plan
ERREUR | R70 | preuves/II.tex | L4 p.5 | valeur absolue de u·v inférieure ou égale à (norme de u)² × (norme de v) | valeur absolue de u·v inférieure ou égale à (norme de u) × (norme de v) | la ligne précédente porte sur les carrés et l'énoncé (i) p.4
ERREUR | R71 | preuves/II.tex | L4 p.5 | ... = (norme de u + norme de u)² | ... = (norme de u + norme de v)² | développement de la même ligne et énoncé (ii) p.4
ERREUR | R79 | corps/II.tex | L4 p.6 | Soient u et v, w deux vecteurs du plan vectoriel | Soient u et v deux vecteurs du plan vectoriel | l'énoncé ne fait intervenir que u et v
ERREUR | R79 | preuves/II.tex | L4 p.6 | u,v) = 0 [π] (parenthèse ouvrante absente) | (u,v) = 0 [π] | même écriture dans le sens direct
ERREUR | R86 | preuves/II.tex | L4 p.7 | det(u,v) = det(xi + yj, xi + yj) | det(u,v) = det(xi + yj, x'i + y'j) | développement de la ligne suivante ; ligne de L4 non reproduite (preuve de L1 gardée), rien à modifier dans le cours
ERREUR | R93 | exemples/II.tex | L1 p.8 | la moitié de l'aire du parallélogramme ABCD | la moitié de l'aire du parallélogramme ABDC | D est défini par ABDC parallélogramme

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée (notion au programme de PTSI ou de PT) : R70.

- Mention retirée avec la règle précisée (découle du programme, ou doute) : R89.

## Partie III

# Signalements : partie III (droites du plan)

## Contradictions traitées

- Aucune contradiction Cn sur les lignes R95 à R160.
- Différences de forme : F2 (médiatrice définie par l'équidistance, R104 ; perpendiculaire au milieu en théorème, R105), F4 (distance : minimum et longueur M0H, R153), F8 (ax + by = c de L2 réécrit ax + by + c = 0 : R121, R130, R148, R157 ; les exemples numériques gardent leur forme d'origine).

## Hors programme

- Aucune notion hors programme dans la partie III.

## Énoncés complétés ou précisés

- R98 (L3 p.19) : « orthogonal à un vecteur de la droite » remplacé par « vecteur directeur » (version L1 p.8, décision du tableau).
- R101 (L2 p.3, L3 p.20, L4 p.11) : conditions « vecteur directeur non nul », « points distincts », « vecteur normal non nul » explicitées dans les trois cas (L4 p.11, L3 p.20).
- R105, R106 (L3 p.20-21) : rien ajouté ; A et B distincts figurent dans la source.
- R108 (L1 p.9, L4 p.7) : ajout « vecteur directeur non nul » (L2 p.3, L3 p.20).
- R113 (L1 p.9, 18, L2 p.4, L3 p.20-21, L4 p.7) : repère quelconque pour l'équation et le vecteur directeur, repère orthonormé pour le vecteur normal (L3 p.20-21) ; (a,b) non nul dans la réciproque. La preuve du sens direct (L1 p.9) utilise le produit mixte, donc un repère orthonormé direct, alors que l'énoncé vaut en repère quelconque (L3).
- R116 (L1 p.9-10, L2 p.5, L3 p.21, L4 p.11) : repère orthonormé direct indiqué (L1 section IV, L3 p.21).
- R128 (L2 p.9, L4 p.12) : ajout « repère orthonormé » (vecteurs normaux (a,b) et (a',b'), L3 p.21).
- R129 (L4 p.12) : ajout de la distinction confondues / strictement parallèles par le test d'un point, déduite de l'exemple 15.4 (L4 p.12), comme demandé par la décision.
- R154 (L1 p.12) : ajout « repère orthonormé » (L3 p.26, L1 section IV).
- R157 (L2 p.7, L4 p.13) : « en repère orthonormé » ajouté (L3 p.26).
- Cadre de la partie : repère orthonormé direct sauf mention contraire (L1 p.8, début de la section « Droites »).
- Principes de démonstration composés pour R99, R108, R110, R112, R113, R132, R134, R145, R154, R155 ; les justifications de L1 pour R99, R110, R112 et la remarque de L1 p.13 (R155) sont placées à l'Annexe A comme preuves.

## Passages illisibles

- Aucun.

## Exemples sans correction ou incomplets
- R122 (L2 p.5) : le système d'équations paramétriques annoncé n'est pas écrit dans la source.
- R117 à R120, R125 à R127, R131, R150 à R152, R158 à R160 : corrigés présents.

## Changements de notation

- Paramètre d'une droite : t (λ chez L1, k chez L3, y compris « MH = k n » du tableau de L3 p.27).
- Vecteur directeur : (α,β) au lieu de (a,b) (L1, L3) et (x_u,y_u) (L4) ; pour les lignes de niveau de [u,AM], u(α,β).
- Point de passage : A(x_A,y_A) au lieu de (a,b) (L2) et (α,β) (preuve L1 p.18).
- Point projeté : M_0(x_0,y_0) au lieu de A (L1, L4 exemple 15.5), M (L1, L2, L3) et (a,b) (exemples L2 p.6-7) ; projeté (x_H,y_H) au lieu de (x_1,y_1) (L2).
- Droite (M_0H) au lieu de Δ (L2 p.6).
- det et [ ; ] : [u,v] (L3, L4) ; Vect(u) au lieu de Ru (L4), la notation A + Ru étant citée comme variante.
- Lignes de niveau : L_k (u·AM) et L'_k ([u,AM]) au lieu de D_λ, D'_λ (L1) et L_c (L2) ; valeur k (λ chez L1, c chez L2), k_0 au lieu de λ_0.
- Équation réduite : y = mx + q au lieu de y = αx + β (L1 p.9), α et β étant réservés au vecteur directeur ; annoncé dans le cours (R114).
- Droite par deux points des axes : A(x_A,0), B(0,y_B) au lieu de (a,0), (0,b) (L1 p.10), a et b étant réservés au vecteur normal.
- R150 : vecteur normal noté n au lieu de u (L1 p.12).

## Figures à extraire

FIGURE FAITE (TikZ) | corps/III.tex | R100 | III.A.2 Vecteur normal | après la proposition R99 et son renvoi à la preuve | L1 p.8 | droite D passant par A, vecteur directeur u et vecteur normal n
FIGURE FAITE (TikZ) | corps/III.tex | R107 | III.A.4 Médiatrice d'un segment | après le théorème R106 | L3 p.20 | médiatrice de [AB] passant par le milieu I, point M équidistant de A et de B
FIGURE FAITE (TikZ) | corps/III.tex | R111 | III.B.1 Représentation paramétrique | après la proposition R110 et son renvoi à la preuve | L1 p.10 | droite D passant par A et B, vecteur AB
FIGURE FAITE (TikZ) | corps/III.tex | R139 | III.C.3 Régionnement du plan | après la remarque R138 | L1 p.11 | droites L_0 (par A) et L_k0, vecteur u, demi-plan hachuré
FIGURE FAITE (TikZ) | corps/III.tex | R141 | III.C.3 Régionnement du plan | après la proposition R140 | L1 p.9 | droite D, vecteur u, points M et N dans les deux demi-plans
FIGURE FAITE (TikZ) | corps/III.tex | R146 | III.D.1 Projeté orthogonal sur une droite | après la proposition R145 et son renvoi à la preuve | L1 p.12 | point M_0, droite D, projeté H, point M de D, distance de M_0 à D
FIGURE FAITE (TikZ) | corps/III.tex | R149 | III.D.1 Projeté orthogonal sur une droite | après le renvoi à la méthode R148 | L3 p.27 | schémas du projeté H dans les trois situations (droite du plan, plan, droite de l'espace) ; figure à rappeler en VIII
FIGURE FAITE (TikZ) | corps/III.tex | R156 | III.D.2 Distance d'un point à une droite | après la proposition R155 et son renvoi à la preuve | L1 p.13 | parallélogramme construit sur u et AM_0, hauteur M_0H

## Erreurs repérées (recopiées telles quelles, non corrigées)

ERREUR | R124 | methodes/III.tex | L4 p.14 | une équation cartésienne de D est de la forme [AM,u] | une équation cartésienne de D est de la forme [AM,u] = 0 | méthode 2 p.11 et exemple 15.8 p.15
ERREUR | R130 | methodes/III.tex | L2 p.9 | second équation du système : a'x + b'y + c = 0 (source : a'x + b'y = c) | a'x + b'y + c' = 0 | équation de la droite D' et système de Cramer de L4 p.12
ERREUR | R134 | preuves/III.tex | L1 p.11 | L_k est une droite de vecteur normal n(-β,α) (source : D_λ) | L'_k est une droite de vecteur normal n(-β,α) | l'énoncé de la proposition porte sur L'_k
ERREUR | R137 | methodes/III.tex | L2 p.7 | il suffit d'expliciter la relation u·OM = k | il suffit d'expliciter la relation [u,OM] = k | définition de L'_k et calcul de la même méthode
ERREUR | R144 | corps/III.tex | L1 p.12 | Soient D une droite et M_0 un point de l'espace | Soient D une droite et M_0 un point du plan | chapitre de géométrie du plan ; L2 p.4
ERREUR | R147 | corps/III.tex | L3 p.26 | si n est unitaire, M_0H = n·M_0A (vecteur égal à un réel) | M_0H = (n·M_0A) n | formule générale juste au-dessus et remarque analogue p.27
ERREUR | R147 | corps/III.tex | L3 p.26 | si u est unitaire, AH = u·AM_0 (vecteur égal à un réel) | AH = (u·AM_0) u | formule générale juste au-dessus et remarque analogue p.27
ERREUR | R151 | exemples/III.tex | L2 p.7 | y_H = (2x_0 + 2y_0 - 2)/5 | y_H = (2x_0 + y_0 - 2)/5 | y_H = y_0 - 2t avec t = (-x_0 + 2y_0 + 1)/5
ERREUR | R155 | corps/III.tex | L1 p.13 | d(A,D) = |[u,AM_0]| / ||u|| et d(A,D) = |n·AM_0| / ||n|| | d(M_0,D) = ... (deux fois) | la phrase annonce la distance de M_0 à D
ERREUR | R155 | preuves/III.tex | L1 p.13 | d(A,D) = |[u,AM_0]| / ||u|| et d(A,D) = |n·AM_0| / ||n|| | d(M_0,D) = ... (deux fois) | la phrase annonce la distance de M_0 à D

## Partie IV

# Signalements : partie IV (Cercles du plan)

## Contradictions
- C3 (R161, R162) : rayon R > 0 (L1 p.13, L4 p.8) ou R ≥ 0 (L2 p.4, L3 p.18). Les deux définitions sont gardées, avec mention que le programme ne tranche pas. R167 et R166 sont énoncés avec R ≥ 0 ; R169 mentionne le cas du rayon nul.

## Énoncés complétés
- R176 (L1 p.15, L3 p.18, L4 p.8) : ajouté « A et B distincts » (hypothèse de L1, absente de L3 et L4).
- R180 (L2 p.4) : ajouté « non alignés » pour les trois points (hypothèse de L1 p.14 ; par trois points alignés distincts il ne passe aucun cercle).
- R195 (L2 p.9) : ajouté « non concentriques » (le cas Ω1 = Ω2 et R1 = R2 n'entre pas correctement dans les cinq cas ; les cercles concentriques sont traités par R192).

## Changements de notation et de forme
- Centres : (a,b) (L1) et A(x_A,y_A) (L2) réécrits Ω(x_Ω,y_Ω) ; (α,β), γ de L2 p.8 : centre (x_Ω,y_Ω), γ conservé ; centre I de L2 p.8 écrit Ω.
- Équation développée x² + y² + ax + by + c = 0 : la discussion de L1 p.14 (-2a x - 2b y + c) et le système de L1 p.16 sont réécrits, ainsi que x² + y² - 2ax - 2by = c (L2 p.8, R173).
- R174 : t (L4) écrit θ. R191 : M_0 écrit A. R183 : la distance notée d (L1 p.18) est écrite d(Ω,D). R187 : det écrit [ , ].
- R173 : « en BOND » (L2 p.8) rendu par « dans un repère orthonormé » (sens probable : base orthonormée directe) ; coquille « corrodonnées » non reproduite.

## Erreurs repérées (recopiées telles quelles)
ERREUR | R171 | methodes/IV.tex | L3 p.18 | x² + ax = (x + a/2) avec un exposant « 2 2 » moins a²/4 | x² + ax = (x + a/2)² - a²/4 | faute de frappe évidente ; même formule dans L2 p.8
ERREUR | R187 | exemples/IV.tex | L4 p.16 | (x-1)² + y = 1 | (x-1)² + y² = 1 | équation de départ et rayon 1
ERREUR | R187 | exemples/IV.tex | L4 p.16 | d(M,D3) = ... | d(Ω,D3) = ... | le calcul utilise le vecteur AΩ
ERREUR | R190 | corps/IV.tex | L3 p.21 | M appartient à C si et seulement si AM·AΩ = 0 | M appartient à la tangente à C en A si et seulement si AM·AΩ = 0 | titre « Tangente à un cercle », définition juste au-dessus et L1 p.15

## Figures à extraire
FIGURE FAITE (TikZ) | corps/IV.tex | R164 | IV.A.1 | après la définition « Diamètre d'un cercle » | L1 p.13 | cercle C(Ω,R), diamètre [AB] et rayon R
FIGURE FAITE (TikZ) | corps/IV.tex | R175 | IV.A.3 | après le renvoi à la preuve de la représentation paramétrique | L2 p.4 | cercle de centre Ω, rayon R, point M repéré par l'angle θ
FIGURE FAITE (TikZ) | corps/IV.tex | R178 | IV.A.4 | après le rappel du collège | L1 p.15 | cercle de diamètre [AB], centre Ω, triangle AMB rectangle en M
FIGURE FAITE (TikZ) | exemples/IV.tex | R182 | IV.A.5 | après l'exemple « Cercle circonscrit à un triangle » | L1 p.14 | triangle ABC, cercle circonscrit de centre Ω et médiatrices
FIGURE FAITE (TikZ) | corps/IV.tex | R184 | IV.B.1 | après le renvoi à la preuve de l'intersection droite et cercle | L1 p.15 | trois positions relatives d'une droite et d'un cercle
FIGURE FAITE (TikZ) | preuves/IV.tex | R185 | IV.B.1 | après la preuve de l'intersection droite et cercle | L1 p.18 | cercle, droite D, point M, projeté H, distance, rayon
FIGURE FAITE (TikZ) | corps/IV.tex | R194 | IV.B.3 | après le renvoi à la preuve de l'intersection de deux cercles | L1 p.16 | deux cercles sécants en A et B, droite D
FIGURE FAITE (TikZ) | exemples/IV.tex | R197 | IV.B.3 | après l'exemple « Intersection de deux cercles » | L1 p.16 | cercles C1 et C2, droite D, points M1 et M2

## Partie IX

# Signalements : partie IX (sphères)

## Contradictions traitées
- C5 (R393, R394), rayon d'une sphère : R > 0 (L5 p.18, L7 p.12) ou R ≥ 0 (L3 p.19, L7 p.13). Les deux définitions sont gardées, avec une remarque ; le programme ne tranche pas.

## Énoncés complétés
- R404, sphère de diamètre [AB] (L3 p.19, L6 p.4, L7 p.13) : ajout « A et B distincts » ; décision de lecture (un diamètre suppose deux points distincts).
- R399, forme développée (L3 p.19, L5 p.18) : précisé « a, b, c, d réels » et les valeurs des coefficients, reprises de L5 p.18.
- R411, plan tangent en A (L3 p.24) : ajout R > 0, pour que le vecteur AΩ soit non nul (il est dit vecteur normal) ; L5 p.18 définit la sphère avec R > 0.
- R412, caractérisation du plan tangent (L3 p.24) : même ajout R > 0, même justification.
- R416, intersection de deux sphères : la remarque tirée de L6 p.4 précise « cercle (pour deux sphères non confondues) », à cause du cas des sphères confondues traité par L5 p.19.

## Lignes sans mention hors programme (au programme)
- R396, boule de centre Ω et de rayon R.
- R397, inéquation cartésienne d'une boule.

## Changements de notation
- Équation développée : x² + y² + z² + ax + by + cz + d = 0 ; la discussion de L5 (coefficients -2a, -2b, -2c) est réécrite avec x_Ω, y_Ω, z_Ω.
- Centre A (L5) noté Ω ; rayons r_1, r_2 (L5) notés R_1, R_2 ; distance des centres d (L5) notée δ ; rayon du cercle d'intersection r (L7) noté R'.
- Point de tangence M (L7) noté A ; distances d_a, d_b (L7) notées d(Ω, P_a), d(Ω, D_b).
- R415 : droites D, D' et points A, A' (L6) notés D_1, D_2 et A_1, A_2 ; rayon r noté R.

## Passages illisibles et exercices sans correction
- Aucun passage illisible ; aucun exercice écarté.
- R415 : exemple sans calcul numérique (démarche seule).
- Renvoi « Exo 17.10 » (L5 p.19) non recopié.

## Figures à extraire
FIGURE FAITE (TikZ) | latex/corps/IX.tex | R395 | IX.A.1 Sphère et boule | après la remarque sur les deux définitions de la sphère | L3 p.19 | sphère de centre Ω et de rayon R, point M
FIGURE FAITE (TikZ) | latex/corps/IX.tex | R407 | IX.B.1 Sphère et plan | après le renvoi à la preuve de la proposition « Intersection d'une sphère et d'un plan » | L5 p.18 | coupe d'une sphère S de centre Ω par un plan P
FIGURE FAITE (TikZ) | latex/corps/IX.tex | R413 | IX.B.2 Plan tangent à une sphère | après le corollaire « Caractérisation du plan tangent en un point » | L3 p.24 | sphère de centre Ω et plan tangent en A

## Erreurs repérées
ERREUR | R393 | corps/IX.tex | L7 p.12 | Soient Ω un point du plan... l'ensemble des points M du plan | Soient Ω un point de l'espace... l'ensemble des points M de l'espace | titre « Sphère » et proposition 16.24
ERREUR | R408 | methodes/IX.tex | L7 p.24 | coupe la sphère S en en un cercle | coupe la sphère S en un cercle | mot répété
ERREUR | R409 | exemples/IX.tex | L7 p.25 | quotient de la norme de AΩ ∧ u par la norme de u, suivi d'une parenthèse fermante isolée | supprimer la parenthèse isolée | aucune parenthèse ouvrante correspondante

## Partie V

# Signalements : partie V

## Erreurs (recopiées telles quelles dans le cours)

ERREUR | R209 | corps/V.tex | L7 p.1 | On appelle repère cartésien du plan tout quadruplet | On appelle repère cartésien de l'espace tout quadruplet | O est un point de l'espace et la famille a trois vecteurs
ERREUR | R238 | corps/V.tex | L6 p.1 | Si u et u sont les vecteurs de coordonnées respectives | Si u et v sont les vecteurs de coordonnées respectives | coordonnées (u1,u2,u3) et (v1,v2,v3)
ERREUR | R242 | corps/V.tex | L7 p.4 | norme de (u + v) = (norme de u)² + (norme de v)² | (norme de (u + v))² = (norme de u)² + (norme de v)² | la source parle de relation de Pythagore ; L1 p.6
ERREUR | R252 | corps/V.tex | L3 p.11 | coordonnées de deux vecteurs i = (a,b) et j = (a',b') | coordonnées de deux vecteurs i' = (a,b) et j' = (a',b') | notations du théorème juste au-dessus

## Contradictions traitées

- C2 (R199, R239) : angle non orienté dans [0, π] (L5, L6) contre « angle orienté » dans l'espace (L3). Les deux sont mentionnés ; programme silencieux.
- C4 (R218, R219) : rayon cylindrique positif ou nul (L5, L6) contre réel quelconque (L7). Les deux définitions sont gardées ; programme silencieux. R220 et R225 (formules inverses) sont rédigés avec r positif ou nul.

## Énoncés complétés

- R198 (L5 p.2, L7 p.1) : « pour tout point A et tout vecteur u » ; unicité de B donnée par L7 p.1.
- R205 (L3 p.10, L5 p.3, L6 p.1, L7 p.2) : quantificateurs explicites ; séparation base (vecteurs) / repère (points).
- R207 (L3 p.10, L5 p.3, L7 p.2) : vecteurs non nuls pour une base orthogonale, deux à deux orthogonaux ; contexte de la définition de base (absent de L5).
- R233 (L3 p.8, L5 p.5, L6 p.1) : vecteurs quelconques, avec la convention que le vecteur nul est orthogonal à tout vecteur (forme générale de L5 et L6 ; L3 se limite aux vecteurs non nuls).
- R240 (L3 p.8, L5 p.6) : « pour tous vecteurs de l'espace ».
- R244 (L3 p.10) : plan et droite précisés comme vectoriels et orthogonaux ; justification : on décompose des vecteurs, et L3 construit la droite orthogonale au plan.
- R247 (L3 p.11) : u non nul pour la formule avec le cosinus (l'angle n'est défini que pour des vecteurs non nuls).

## Exemples sans correction
- R241 (L5 p.6, L3 p.8) : identités énoncées sans démonstration (L5 renvoie à un exercice absent des sources).

## Changements de notation

- r désigne le rayon cylindrique (annoncé dans le cours) ; ρ, φ (L6) renommés r, θ ; vecteur polaire u_φ renommé u_θ.
- e1, e2, e3 (L6) renommés i, j, k ; coordonnées x1, x2, x3 et u_i, v_i renommées x, y, z et x', y', z'.
- (u | v) (L6, L7) abandonné au profit de u·v.
- L'angle θ entre deux vecteurs (L3 p.11, L5 p.5 et p.20) est écrit (u,v).
- R201 : la mesure de l'angle orienté dans le plan, notée θ par L5 p.2, est notée ω.
- R202 : vecteurs de la définition de coplanarité (i, j, k chez L5) notés u, v, w.
- R246 : réels a, b (L3) notés λ, μ.

## Figures à extraire

FIGURE FAITE (TikZ) | corps/V.tex | R206 | V.A.2 Coplanarité, bases et repères | après la remarque sur le parallélépipède (suit R205) | L3 p.9 | décomposition d'un vecteur dans une base de l'espace
FIGURE FAITE (TikZ) | corps/V.tex | R208 | V.A.2 Coplanarité, bases et repères | après la définition des bases orthonormées (R207) | L5 p.3 | règle des trois doigts de la main droite
FIGURE FAITE (TikZ) | corps/V.tex | R211 | V.A.3 Coordonnées d'un point | après la définition des coordonnées cartésiennes (R210) | L7 p.2 | coordonnées cartésiennes d'un point de l'espace
FIGURE FAITE (TikZ) | corps/V.tex | R223 | V.B.1 Repère cylindrique et coordonnées cylindriques | après la remarque sur les autres systèmes (R222) | L5 p.4 | coordonnées cylindriques d'un point
FIGURE FAITE (TikZ) | corps/V.tex | R224 | V.B.1 Repère cylindrique et coordonnées cylindriques | après la figure R223 | L6 p.5 | deux coupes, plans (O,k,OM) et (O,i,j)
FIGURE FAITE (TikZ) | corps/V.tex | R229 | V.B.3 Orientation d'un plan de l'espace | après la définition R228 | L6 p.5 | plan orienté par sa normale
FIGURE FAITE (TikZ) | preuves/V.tex | R236 | V.C.2 Orthogonalité, symétrie et bilinéarité | à la fin de la preuve du lemme R235 (Annexe A) | L5 p.20 | lemme du produit scalaire dans l'espace
FIGURE FAITE (TikZ) | corps/V.tex | R245 | V.D.1 Projection sur un plan ou une droite | après la définition R244 | L3 p.10 | décomposition selon un plan et une droite
FIGURE FAITE (TikZ) | corps/V.tex | R248 | V.D.2 Projection sur un axe et coordonnées | après le théorème R247 | L3 p.11 | projection d'un vecteur sur un axe
FIGURE FAITE (TikZ) | corps/V.tex | R251 | V.D.3 Changement de base orthonormée | après le théorème R250 | L3 p.11 | changement de base orthonormée

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée (notion au programme de PTSI ou de PT) : R228, R243, R246, R250, R252.
- Mention réécrite en « (hors programme PTSI et PT) » : R222, R234, R237, R238.

## Partie VI

# Signalements : partie VI (produit vectoriel et produit mixte dans l'espace)

## Différences de forme traitées (aucune contradiction propre à la partie VI)

- F1, produit mixte (R284, R285) : les deux écritures sont gardées en deux définitions, avec la mention que la version du programme est (u ∧ v)·w.
- F6, produit vectoriel (R255) : l'écriture de L6 (sinus sans valeur absolue) est donnée comme « autre écriture », avec la précision que l'angle est dans [0, π].
- C2 (angle dans l'espace, traité en partie V) : le cours dit « angle », sans « orienté ».

## Énoncés complétés ou reformulés

- R276 (L6 p.6) : « base orthonormée » complété en « base orthonormée directe ». Justification : la formule en coordonnées n'est donnée par les sources que dans une base orthonormée directe (L5 p.8, L6 p.2), signe opposé sinon (L3 p.14).
- R298 (L3 p.15-16) : « base orthonormée directe » rappelée dans la méthode. Justification : théorème de L3 p.15 auquel la méthode se rattache.
- R299 (L3 p.16, L5 p.10, L6 p.7) : « base orthonormée » complété en « base orthonormée directe ». Justification : L5 Prop. 9, L3 p.15.
- R253 (L5 p.6) : définition de Vect(u,v) et quantificateur (λ, μ) ∈ R² repris du texte voisin.
- R262 (L3 p.13, L5 p.7, L6 p.1, L7 p.5) : énoncé mixte pour deux vecteurs quelconques (le vecteur nul est colinéaire à tout vecteur).
- R265 (L3 p.13-14, L5 p.7, L7 p.5) : énoncé mixte.
- R289 (L3 p.17, L5 p.9, L7 p.7) : énoncé mixte (points A, B, C, D et vecteurs non nuls).

## Changements de notation

- L5 p.7, p.20-21 et L6 : l'angle θ est écrit « l'angle (u,v) ».
- L5, L6 : coordonnées (u1,u2,u3), (v1,v2,v3), (w1,w2,w3) écrites (x,y,z), (x',y',z'), (x'',y'',z'').
- L5 p.9 (trilinéarité) : vecteurs x, y remplacés par u et u'.
- L3 p.15, p.14 : réel a de la multiplication externe écrit λ.
- L3 p.24 : « Det(u;v;w) » écrit [u,v,w] ; L7 « det » écrit [u,v,w] (le mot « déterminant » est conservé).
- L5 p.8 : rappel du déterminant 2×2 écrit avec x, x', y, y' (au lieu de a, b, c, d).
- Renvois aux pages et exercices des livres remplacés par les numéros du cours ou supprimés.

## Exemples sans correction, résultats sans preuve
- R267 (L5 p.7, L7 p.5) : exemple sans correction dans la source (résultats seulement énoncés).
- R283 (L3 p.14) : formule du double produit vectoriel donnée comme exercice, sans preuve.
- R304, R306, R307, R262 : aucune preuve dans les sources.

## Erreurs repérées (recopiées telles quelles dans le cours)

ERREUR | R270 | preuves/VI.tex | L5 p.21 | norme de (norme de v × sin(u,v) × w), avec w = xi + yj | norme de w, avec w = xi + yj déjà de norme (norme de v) sin(u,v) | définition de w juste au-dessus : norme de w = (norme de v) sin(u,v)
ERREUR | R270 | preuves/VI.tex | L5 p.21 | w et n se déduisent respectivement de (norme de v) sin(u,v) i et de (norme de v) sin(u,v) j par une même rotation | n se déduit de (norme de u)(norme de v) sin(u,v) j | n = (norme de u)(-yi + xj) défini juste au-dessus
ERREUR | R272 | preuves/VI.tex | L5 p.21 | λ(‖u‖(x j − y i) + μ‖u‖(x' j − y' i) (parenthèse non fermée) | λ‖u‖(x j − y i) + μ‖u‖(x' j − y' i) | ligne précédente et ligne suivante du même calcul
ERREUR | R272 | preuves/VI.tex | L7 p.6 | l'antisymétrie et la linéarité par rapport à la première variable | l'antisymétrie et la linéarité par rapport à la seconde variable | le calcul (ii) porte sur u ∧ (λv + μw)
ERREUR | R273 | corps/VI.tex | L6 p.2 | Si u et u sont les vecteurs de coordonnées respectives | Si u et v sont les vecteurs de coordonnées respectives | coordonnées (u1,u2,u3) et (v1,v2,v3) dans la source
ERREUR | R284 | corps/VI.tex | L6 p.2 | [u,v,w] = (u ∧ v · w), parenthèse mal placée | [u,v,w] = (u ∧ v)·w | L5 p.8 et programme
ERREUR | R290 | methodes/VI.tex | L6 p.6 | |[u,v,w)]| (parenthèse au lieu d'un crochet) | |[u,v,w]| | notation du produit mixte dans le reste de la source
ERREUR | R290 | methodes/VI.tex | L6 p.6 | Ce volume est strictement positif si et seulement si (u,v,w) est une base directe | Le produit mixte [u,v,w] est strictement positif si et seulement si (u,v,w) est une base directe | L7 p.7, proposition 16.10 ; la valeur absolue est positive aussi pour une base indirecte
ERREUR | R292 | corps/VI.tex | L6 p.2 | Le produit vectoriel est trilinéaire et alternée | Le produit mixte est trilinéaire et alterné | titre « Propriétés du produit mixte »

## Figures à extraire

FIGURE FAITE (TikZ) | corps/VI.tex | R254 | VI.A.1 Définition géométrique | après la proposition « Droite et plan orthogonaux » | L5 p.6 | plan Vect(u,v) et droite Vect(n) orthogonale
FIGURE FAITE (TikZ) | corps/VI.tex | R258 | VI.A.1 Définition géométrique | après le renvoi à la méthode « interpréter un produit vectoriel » | L6 p.6 | parallélogramme engendré par u et v, vecteur u ∧ v orthogonal au plan
FIGURE FAITE (TikZ) | corps/VI.tex | R259 | VI.A.1 Définition géométrique | après la figure R258 | L3 p.13 | main droite : u, v, u ∧ v
FIGURE FAITE (TikZ) | corps/VI.tex | R266 | VI.A.3 Bases orthonormées directes | après la propriété « Construction d'une base orthonormée directe » | L5 p.7 | base orthonormée directe (i, j, i ∧ j)
FIGURE FAITE (TikZ) | preuves/VI.tex | R271 | VI.A.4 Antisymétrie et bilinéarité | preuve du lemme, après le calcul de la norme de n | L5 p.21 | repère (O,x,y,z) avec u, v, n, w et les angles
FIGURE FAITE (TikZ) | preuves/VI.tex | R271 | VI.A.4 Antisymétrie et bilinéarité | preuve du lemme, après « ce qui conclut » | L5 p.21 | rotation dans le plan (i,j) envoyant sur w et n
FIGURE FAITE (TikZ) | corps/VI.tex | R280 | VI.A.6 Calculs d'aires | après le principe et le renvoi du théorème « Aire d'un parallélogramme » | L5 p.7 | parallélogramme ABDC, angle et hauteur
FIGURE FAITE (TikZ) | corps/VI.tex | R281 | VI.A.6 Calculs d'aires | après la remarque sur l'aire dans le plan | L3 p.17 | triangle du plan plongé dans l'espace
FIGURE FAITE (TikZ) | corps/VI.tex | R291 | VI.B.2 Interprétation en volume | après le renvoi à la méthode « interpréter un produit mixte » | L5 p.9 | parallélépipède construit sur A, B, C, D avec la normale n
FIGURE FAITE (TikZ) | corps/VI.tex | R294 | VI.B.3 Trilinéarité et antisymétrie | après la proposition « Antisymétrie du produit mixte » et son renvoi | L5 p.10 | flèches repérant les vecteurs échangés
FIGURE FAITE (TikZ) | corps/VI.tex | R296 | VI.B.3 Trilinéarité et antisymétrie | à la fin de l'encadré « Rappel » (permutation circulaire) | L3 p.16 | flèches circulaires illustrant la permutation
FIGURE FAITE (TikZ) | methodes/VI.tex | R300 | VI.B.4 Expression dans une base orthonormée directe | à la fin de la méthode « développement selon la première colonne » | L3 p.16 | déterminant développé en trois déterminants annotés
FIGURE FAITE (TikZ) | methodes/VI.tex | R301 | VI.B.4 Expression dans une base orthonormée directe | méthode « règle de Sarrus », après la deuxième présentation | L3 p.16 | règle de Sarrus, deux présentations

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R269, R272, R273, R282, R283, R292, R293, R297.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R307.

## Partie VII

# Signalements : partie VII (plans et droites de l'espace)

## Contradictions

Aucune contradiction Cn dans les lignes R308 à R360.

## Énoncés complétés ou précisés

- R316 (L3:p22), remarque « déterminer un plan » : « trois points distincts » complété par « et non alignés » ; justification : définition du plan affine, même page.
- R317 (L7:p9), représentation paramétrique d'un plan : « non colinéaires » ajouté aux deux vecteurs directeurs ; justification : L3 p.22 et L5 p.11. Le repère orthonormé direct de L6 p.3 n'est cité que comme cas particulier (L3 : repère quelconque).
- R318 (L3:p23), réciproque : ajout « (α,β,γ) et (α',β',γ') non colinéaires » ; justification : hypothèse de la page 22.
- R320 (L3:p23,L5:p11,L6:p3,L7:p8-9), équation cartésienne : le rôle de vecteur normal de (a,b,c) est énoncé en repère orthonormé ; justification : L3 p.23. Sens direct et réciproque séparés.
- R333 (L7:p10), caractérisations d'une droite : « vecteur u non nul » ajouté ; justification : L3 p.25, L5 p.13.
- R339 (L3:p25,L5:p14), vecteur directeur de l'intersection : cadre « repère orthonormé direct » et « n, n' non colinéaires » ; justification : L5 p.11 et p.14, L3 p.25.
- R349 (L7:p20), positions relatives de deux plans : « repère orthonormé direct » ajouté dans le corps ; justification : (a,b,c) doit être normal au plan (L3 p.23) et n∧n' se calcule en repère direct (L5 p.11).
- R357, R358, R359 (L3:p24), plan médiateur : « A et B distincts » ; justification : la droite (AB) et le vecteur normal AB l'exigent.

## Résultats sans preuve dans les sources (ni principe ni renvoi)

R313, R318, R333, R336, R338 (admis par L5 p.14), R339 (admis par L5 p.14), R355, R358, R359. La preuve de R315 reprend les justifications de L5 p.12-13 ; le paragraphe de L3 p.25 sur la non-proportionnalité sert de preuve à R340.

## Passages illisibles, exemples sans correction
Aucun. L6 p.3 écrit « Si u et u sont les vecteurs de coordonnées » (R317) : coquille non reproduite, l'énoncé mixte ne reprend pas cette phrase.

## Changements de notation

- Paramètres d'un plan (s,t) au lieu de (λ,μ) (L5, L6) et (k,k') (L3) ; paramètre d'une droite t au lieu de λ (L5) et k (L3) ; l'exemple R346 est donc écrit x = 1 + 2t, y = 1 + t, z = 2 - t.
- Coordonnées d'un vecteur directeur (α,β,γ) au lieu de (a,b,c) (L5), (x_u,y_u,z_u) (L7), (u1,u2,u3) (L6). Point de passage A(x_A,y_A,z_A) au lieu de (α,β,γ) (L5 p.22, preuve R320) et de (p,q,r) (L6 p.8, méthode R345).
- Produit mixte [·,·,·] au lieu de det (L7). « Vect » au lieu de « Vec » (L3) et de Ru + Rv (L7, cité comme variante dans R309).
- Dans R348, les normales n1, n2 (L7) sont notées n, n' ; de même dans la méthode R343.
- R329, R331, R347, R348 : « Méthode 1/2 » des solutions écrit « Première/Deuxième méthode » pour ne pas confondre avec les méthodes M1, M2…

## Figures à extraire

FIGURE FAITE (TikZ) | corps/VII.tex | R314 | VII.A.2 | après la remarque « Tout vecteur u qui vérifie u·n = 0 est parallèle au plan » | L5 p.11 | plan A+Vect(u,v), point M et droite A+Vect(n)
FIGURE FAITE (TikZ) | corps/VII.tex | R314 | VII.A.2 | juste après la figure de la page 11 | L5 p.12 | plan (ABC) avec la normale AB∧AC
FIGURE FAITE (TikZ) | methodes/VII.tex | R325 | VII.A.5 | dans la méthode « Déterminer une équation cartésienne d'un plan », après la liste des trois cas | L6 p.7 | trois définitions d'un plan (point et normale ; point et deux vecteurs ; trois points)
FIGURE FAITE (TikZ) | corps/VII.tex | R341 | VII.B.3 | après le renvoi à la preuve de la remarque sur la non-proportionnalité | L5 p.14 | deux plans sécants suivant D, normales n, n' et n∧n'
FIGURE FAITE (TikZ) | corps/VII.tex | R342 | VII.B.3 | juste après la figure des deux plans sécants | L3 p.25 | deux plans parallèles et leurs normales n et n'
FIGURE FAITE (TikZ) | corps/VII.tex | R360 | VII.C.5 | après le théorème « Caractérisation du plan médiateur d'un segment » | L3 p.24 | plan médiateur de [AB], milieu I, point M équidistant de A et B (hors programme PTSI)

## Erreurs et incohérences des sources (recopiées telles quelles)

ERREUR | R308 | corps/VII.tex | L3 p.22 | Soit u et v deux vecteurs non nuls, non coplanaires | Soit u et v deux vecteurs non nuls, non colinéaires | deux vecteurs sont toujours coplanaires ; L5 p.6
ERREUR | R315 | corps/VII.tex | L6 p.2 | AM, u et v sont colinéaires si et seulement si [AM,u,v] = 0 | AM, u et v sont coplanaires si et seulement si [AM,u,v] = 0 | proposition 15.5 p.2
ERREUR | R315 | corps/VII.tex | L7 p.8 | les points AM, AB et AC sont coplanaires | les vecteurs AM, AB et AC sont coplanaires | AM, AB et AC sont des vecteurs
ERREUR | R315 | corps/VII.tex | L6 p.2 | Pour tout point M du plan, on a | Pour tout point M de l'espace, on a | l'équivalence caractérise l'appartenance de M au plan ; L7 p.8 parle de l'ensemble des points M
ERREUR | R317 | corps/VII.tex | L3 p.22 | Théorème : Équations paramétriques d'une droite | Théorème : Équations paramétriques d'un plan | l'énoncé porte sur « tout plan »
ERREUR | R321 | corps/VII.tex | L3 p.23 | avec (a;b;0) différent de (0;0;0) | avec (a;b;c) différent de (0;0;0) | hypothèse du théorème réciproque juste au-dessus
ERREUR | R333 | corps/VII.tex | L7 p.10 | la donnée de deux points non alignés A et B | la donnée de deux points distincts A et B | deux points sont toujours alignés ; L5 p.13
ERREUR | R346 | exemples/VII.tex | L5 p.14 | u ∧ AM = 0 (réel) | u ∧ AM = vecteur nul | un produit vectoriel est un vecteur
ERREUR | R352 | corps/VII.tex | L7 p.21 | D parallèle à D', D orthogonale à D', D et D' coplanaires | D1 et D2 à la place de D et D' | l'énoncé définit D1 = A + Vect(u) et D2 = B + Vect(v)
ERREUR | R352 | methodes/VII.tex | L7 p.21 | D parallèle à D', D orthogonale à D', D et D' coplanaires | D1 et D2 à la place de D et D' | la méthode définit D1 = A + Vect(u) et D2 = B + Vect(v)

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R357, R358, R359.

## Partie VIII

# Signalements, partie VIII

## Erreurs des sources (recopiées telles quelles)

ERREUR | R370 | exemples/VIII.tex | L7 p.22 | $H\in\mathcal D$ ... En reportant les coordonnées de $H$ | $K\in\mathcal D$ ... En reportant les coordonnées de $K$ | la source note K le projeté sur D
ERREUR | R377 | exemples/VIII.tex | L7 p.24 | x=t\\y=-t_0 (système de la méthode 2) | x=t_0 | les deux autres lignes utilisent t_0
ERREUR | R377 | exemples/VIII.tex | L7 p.24 | \frac{...}{\lVert\vec u\rVert}) (parenthèse fermante en trop) | supprimer la parenthèse | aucune parenthèse ouvrante correspondante
ERREUR | R379 | preuves/VIII.tex | L5 p.22 | c(z+tc) | c(z_0+tc) | coordonnées de H données à la ligne précédente
ERREUR | R379 | corps/VIII.tex | L6 p.3 | d(M,\mathcal P) | d(M_0,\mathcal P) | l'énoncé définit M_0(x_0,y_0,z_0)
ERREUR | R379 | preuves/VIII.tex | L7 p.10 | \lvert\overrightarrow{AM}\cdot\vec n\rvert | \lvert\overrightarrow{AM_0}\cdot\vec n\rvert | tout le reste de la preuve porte sur M_0
ERREUR | R380 | corps/VIII.tex | L5 p.17 | d(A,\mathcal P) | d(M_0,\mathcal P) | la phrase annonce la distance de M_0 à P
ERREUR | R382 | preuves/VIII.tex | L5 p.17 | d(A,\mathcal P)=HM_0 | d(M_0,\mathcal P)=HM_0 | H est le projeté orthogonal de M_0 sur P
ERREUR | R383 | methodes/VIII.tex | L7 p.22 | d(M_0,\mathcal D)=\lVert\overrightarrow{M_0H}\rVert | d(M_0,\mathcal P)=\lVert\overrightarrow{M_0H}\rVert | H est le projeté de M_0 sur le plan P
ERREUR | R385 | exemples/VIII.tex | L7 p.23 | normal au plan (ABC) | normal au plan (BCD) | l'énoncé définit P par B, C et D
ERREUR | R388 | methodes/VIII.tex | L6 p.8 | plan P_2 dirigé par \vec u_1 et \vec u_1\wedge\vec u_2 | dirigé par \vec u_2 et \vec u_1\wedge\vec u_2 | exemple L6 p.9 et L7 p.12
ERREUR | R389 | exemples/VIII.tex | L6 p.9 | les coordonnées (x_{H_2},y_{H_2},z_{H_2}) du point $B$ | du point $H_2$ | indices H_2 et définition de H_2

## Figures à extraire

FIGURE FAITE (TikZ) | corps/VIII.tex | R363 | VIII.A.1 | après la conséquence sur le vecteur AH (R362) | L5 p.15 | projeté orthogonal d'un point sur une droite et distance
FIGURE FAITE (TikZ) | corps/VIII.tex | R367 | VIII.A.2 | après la conséquence sur le vecteur MH (R366) | L5 p.16 | projeté orthogonal d'un point sur un plan
FIGURE FAITE (TikZ) | preuves/VIII.tex | R374 | VIII.B.1 | à la fin de la première preuve de R373 | L5 p.16 | parallélogramme construit sur u et AM0
FIGURE FAITE (TikZ) | preuves/VIII.tex | R381 | VIII.B.2 | à la fin de la première preuve de R380 | L5 p.17 | parallélépipède et hauteur
FIGURE FAITE (TikZ) | corps/VIII.tex | R387 | VIII.C.1 | après le théorème R386 | L7 p.12 | perpendiculaire commune à deux droites

## Changements de notation

- Point projeté ou dont on mesure la distance : M_0 (M ou A dans L1, L3, L5), y compris dans les exemples (M(3,2,2), A(2,3,1), A(1,-1,2)) et les figures décrites.
- Paramètre t au lieu de λ (L5) et de k (tableau « À retenir » de L3, R368) ; vecteur normal n au lieu de u dans l'exemple R369 (L5).
- K désigne le projeté sur la droite dans l'exemple R370 (annoncé).
- Deux droites : D_1, D_2, A_1, A_2, u_1, u_2, H_1, H_2, P_1, P_2 au lieu de D, D', A, A', u, u', H, H', P, P' (L6) ; milieu de [A_1B] au lieu de [AB] dans R391.
- Produit mixte [.,.,.] au lieu de det (L7) et des vecteurs u, v au lieu de v_1, v_2 (L6) ; (.|.) écrit avec un point.
- L5 p.17 : la remarque notant la distance de M au plan est reprise avec M_0.

## Autres


- Aucun énoncé complété au sens des décisions ; R365 réunit L6 (existence, unicité) et L5 (point le plus proche), L5 construisant H comme intersection de la perpendiculaire.
- R365 : existence et unicité sans preuve dans les sources ; seule la preuve du point le plus proche est donnée. R362, R366, R386, R392 : sans preuve dans les sources.
- R371 : les renvois vers les autres parties pointent les sections du plan (étiquettes des méthodes des autres parties non connues du rédacteur).
- R377, méthode 3 : la source écrit d(M_0,D)^2 = ||M_0M||^2 avant de prendre le minimum (abus d'écriture conservé).
- Fautes de frappe de français corrigées (« On a obtient » L7 p.10, « Prend » L7 p.23).

## Hors programme (mentions revues le 23/12/2026)
- Mention « (hors programme PTSI et PT) » ajoutée : R386, R388, R389, R390, R391, R392.

## Partie X

# Signalements : partie X (Transformations vectorielles)

19 lignes traitées (R417 à R435). Aucune contradiction, aucun passage illisible, aucun exercice écarté, aucune erreur de source repérée. Les passages ne donnent ni preuve, ni exemple, ni méthode pour ces lignes.

## Lignes sans mention hors programme (au programme)

R420, R421, R422, R424, R425, R426, R427, R429, R430, R431, R433, R434, R435.

## Énoncés complétés

- R417, L4 p. 8 : « vecteur non nul » pour la condition d'angle, et image du vecteur nul égale au vecteur nul. Justification : l'angle n'est pas défini pour le vecteur nul.
- R419, L4 p. 8 : « base orthonormée directe ». Justification : la matrice donnée n'est valable que dans une telle base (repère du cours).
- R422, L4 p. 9 : même ajout que R417 pour la symétrie.
- R424, L4 p. 9 : « base orthonormée directe (i, j) ». Justification : la source repère l'axe par l'angle (i, k) = θ/2 sans présenter la base.
- R427, L7 p. 13 : rotation r_θ « d'angle θ », plan P « orienté par K ». Justification : axe orienté par K dans la source ; matrice de la proposition 16.26 dans la base directe (I, J, K).
- R433, L7 p. 14 : K unitaire. Justification : la base (I, J, K) est orthonormée.

## Changements de notation

- r désigne la rotation (et non plus un rayon) et K un vecteur (et non un point) : annoncé en tête de partie.
- Vecteur directeur k (L4) renommé K ; vecteur i écrit \vec\imath.
- D = (O, K) (L7 p. 14) écrit Vect(K).

## Remarque de vocabulaire

- R435, L7 p. 14 : la source dit « réflexion par rapport à la droite vectorielle » ; gardé tel quel.

## Figures à extraire

FIGURE FAITE (TikZ) | corps/X.tex | R418 | X.A.1 | après la définition « Rotation vectorielle du plan » (R417) | L4 p. 8 | vecteur u et son image v = r(u), angle θ
FIGURE FAITE (TikZ) | corps/X.tex | R423 | X.A.2 | après la définition « Symétrie vectorielle du plan » (R422) | L4 p. 9 | symétrie d'axe D dirigé par K, vecteurs u et v = s(u), angles α égaux
FIGURE FAITE (TikZ) | corps/X.tex | R428 | X.B.1 | après la définition « Rotation vectorielle de l'espace » (R427) | L7 p. 13 | rotation d'axe D orienté par K, vecteurs u, r(u), p(u), r_θ(p(u)), angle θ
FIGURE FAITE (TikZ) | corps/X.tex | R432 | X.B.2 | après la définition « Réflexion vectorielle de l'espace » (R431) | L7 p. 14 | réflexion par rapport au plan P de normale K : u, p(u), s(u)

## Partie conversion

# Signalements : conversion

## Pages relues en image

- L1 : 1-18 (toutes)
- L2 : 1-9 (toutes)
- L3 : 1-28 (toutes)
- L4 : 1-16 (toutes)
- L5 : 1-22 (toutes)
- L6 : 1-10 (toutes)
- L7 : 1-25 (toutes)

- Aucune page illisible. Balises de page : aucune manquante (contrôle par script).
- Pas d'OCR local disponible : L2, L4, L6, L7 (scans ou pages sans texte exploitable) transcrits d'après les images.
- L1, L3, L5 : texte extrait aux formules abîmées (flèches des vecteurs), pages retranscrites d'après les images ; L3 p.2 et p.7 gardent le texte extrait.
- L3 p.1 : couverture sans texte ; L3 p.28 : page vide (numéro seul).
- L3 p.9 : texte en partie masqué par une figure, rétabli d'après la couche texte.

## Erreurs et incohérences des sources (recopiées telles quelles)

ERREUR | R1 | - | L1 p.11 | dans la démonstration sur D'_λ : « D_λ est une droite de vecteur normal » | D'_λ | énoncé : « l'ensemble D'_λ »
ERREUR | R2 | - | L2 p.8 | « les corrodonnées de A » | les coordonnées de A | faute de frappe
ERREUR | R3 | - | L2 p.9 | système {ax+by=c ; a'x+b'y=c} | a'x+b'y=c' | (E') : a'x+b'y=c'
ERREUR | R4 | - | L3 p.21 | « M∈C ⟺ AM.AΩ = 0 » (C : cercle) | M appartient à la tangente au cercle en A | définition de la tangente sur la même page
ERREUR | R5 | - | L3 p.22 | titre « Équations paramétriques d'une droite » pour un théorème sur les plans | Équations paramétriques d'un plan | section 3.2 « … d'un plan »
ERREUR | R6 | - | L3 p.23 | « avec (a;b;0)≠(0;0;0) » | (a;b;c)≠(0;0;0) | autres énoncés de la page
ERREUR | R7 | - | L4 p.4 | preuve 15.5 : (x i + y j)·(x i + y j) | (x i + y j)·(x' i + y' j) | v = x' i + y' j
ERREUR | R8 | - | L4 p.5 | |(u·v)| ≤ ‖u‖²×‖v‖ | |u·v| ≤ ‖u‖×‖v‖ | ligne précédente : (u·v)² ≤ ‖u‖²×‖v‖²
ERREUR | R9 | - | L4 p.5 | (‖u‖+‖u‖)² | (‖u‖+‖v‖)² | développement précédent
ERREUR | R10 | - | L4 p.6 | « Autrement dit, u,v)=0[π] » | (u,v)=0[π] | parenthèse manquante
ERREUR | R11 | - | L4 p.7 | det(x i + y j, x i + y j) | det(x i + y j, x' i + y' j) | développement : xx', xy', yx', yy'
ERREUR | R12 | - | L4 p.16 | (x−1)²+y=1 | (x−1)²+y²=1 | équation x²+y²−2x=0
ERREUR | R13 | - | L4 p.16 | d(M,D3) = |det(AΩ,u)|/‖u‖ | d(Ω,D3) | le calcul porte sur le centre Ω
ERREUR | R14 | - | L5 p.14 | « sont ne sont pas parallèles » | ne sont pas parallèles | mot en trop
ERREUR | R15 | - | L5 p.17 | « la distance entre du point A au plan P » | la distance du point A au plan P | mot en trop
ERREUR | R16 | - | L5 p.17 | d(A,P) = |[u,v,AM]|/‖u∧v‖ | d(M,P) | « donc la distance de M à P »
ERREUR | R17 | - | L5 p.21 | λ(‖u‖(x j − y i) + μ‖u‖(x' j − y' i) | λ‖u‖(x j − y i) + μ‖u‖(x' j − y' i) | parenthèse non refermée
ERREUR | R18 | - | L5 p.22 | c(z+λc) | c(z_A+λc) | coordonnées de H : z_A+λc
ERREUR | R19 | - | L6 p.1 | Th. 15.2 « Si u et u sont les vecteurs » | u et v | deux triplets de coordonnées
ERREUR | R20 | - | L6 p.2 | Th. 15.4 « Si u et u sont les vecteurs » | u et v | deux triplets de coordonnées
ERREUR | R21 | - | L6 p.2 | « Le produit vectoriel est trilinéaire et alternée » | Le produit mixte est trilinéaire et alterné | exemple donné avec [u,v,w]
ERREUR | R22 | - | L6 p.3 | d(M,P) = |[AM0,v1,v2]|/‖v1∧v2‖ | d(M0,P) | le second membre porte sur M0
ERREUR | R23 | - | L6 p.8 | P'(A', u, u∧u') | P'(A', u', u∧u') | P' contient la droite dirigée par u'
ERREUR | R24 | - | L6 p.9 | « les coordonnées (x_H',y_H',z_H') du point B » | du point H' | indices H'
ERREUR | R25 | - | L7 p.1 | Déf. 16.2 « repère cartésien du plan » avec trois vecteurs | repère cartésien de l'espace | trois vecteurs non coplanaires
ERREUR | R26 | - | L7 p.4 | u⊥v ⟺ ‖u+v‖ = ‖u‖²+‖v‖² | ‖u+v‖² = ‖u‖²+‖v‖² | relation de Pythagore
ERREUR | R27 | - | L7 p.12 | Déf. 16.12 (sphère) : « un point du plan », « points M du plan » | de l'espace | définition d'une sphère
ERREUR | R28 | - | L7 p.22 | conditions de K : « H∈D » | K∈D | K est le projeté sur D
ERREUR | R29 | - | L7 p.22 | après le projeté H sur P : « d(M0,D) = ‖M0H‖ » | d(M0,P) | H est le projeté sur P
ERREUR | R30 | - | L7 p.24 | x=t, y=−t0, z=2+t0 | x=t0 | « il existe t0 »

## Figures

- L1 p.1 : parallélogramme ABDC avec ses diagonales, deux côtés AB et CD portant u
- L1 p.1 : angle orienté (u, v), sens positif +
- L1 p.2 : vecteurs colinéaires u et v = (3/2) u
- L1 p.2 : décomposition de w = x u + y v (parallélogramme)
- L1 p.3 : repère (O, i, j), angle +π/2
- L1 p.3 : point M de coordonnées polaires (r, θ), vecteur u_θ
- L1 p.4 : triangle équilatéral, sommets A, « B ou C », « C ou B », angle π/3 en A
- L1 p.6 : parallélogramme ABCD et ses diagonales
- L1 p.6 : triangle ABC rectangle en A
- L1 p.6 : repère (O, i, j), angle −π/2
- L1 p.7 : deux parallélogrammes (u = AB, v = AD dans des orientations différentes), hauteur DH = ‖v‖ |sin θ|
- L1 p.8 : triangle ABC complété en parallélogramme avec D
- L1 p.8 : droite D par A, vecteur directeur u et vecteur normal n
- L1 p.9 : droite D, vecteur u, points M et N dans les deux demi-plans
- L1 p.10 : droite D passant par A et B, vecteur AB
- L1 p.10 : médiatrice de [AB] passant par M
- L1 p.11 : droites D_0 (par A) et D_λ0, vecteur u, demi-plan hachuré
- L1 p.12 : point A, droite D, projeté H, point M, distance d
- L1 p.13 : parallélogramme construit sur u et AM, hauteur MH
- L1 p.13 : cercle C(Ω, R), diamètre [AB] et rayon R
- L1 p.14 : triangle ABC, cercle circonscrit de centre Ω et médiatrices
- L1 p.15 : cercle de diamètre [AB], centre Ω, triangle AMB rectangle en M
- L1 p.15 : trois positions relatives d'une droite D et d'un cercle C (extérieure, sécante, tangente)
- L1 p.16 : deux cercles C1 et C2 sécants en A et B, droite D
- L1 p.16 : cercles C1 et C2, droite D, points M1 et M2
- L1 p.17 : repère (i, j), vecteurs u, u_θ, v, angle θ, x = ‖v‖ cos θ
- L1 p.17 : repère (i, j), vecteurs u, u_θ, v, angle θ, y = ‖v‖ sin θ
- L1 p.18 : cercle de centre Ω, droite D, point M, projeté H, distance d, rayon R
- L2 p.1 : repère (O, i, j), point M(x,y) avec ses projections x et y sur les axes
- L2 p.1 : repère (O, i, j), point M(ρ,θ), segment de longueur ρ faisant l'angle θ avec i
- L2 p.4 : droite avec vecteur normal n=(a,b) et vecteur directeur u=(-b,a) orthogonaux
- L2 p.4 : cercle C de centre A(x_A,y_A), rayon R, point M repéré par l'angle θ
- L3 p.1 : couverture unie rose (aucun texte)
- L3 p.9 : projeté H de C sur (AB), deux configurations (H au-delà de B ; H de l'autre côté de A)
- L3 p.9 : triangle ABC avec les projetés H (sur (AB)) et K (sur (AC))
- L3 p.9 : parallélogramme de côtés portés par i et j, de diagonale u
- L3 p.9 : parallélépipède construit sur i, j, k, de diagonale u
- L3 p.10 : décomposition de u en v (dans le plan P) et w (sur la droite D)
- L3 p.11 : projection p_D(u) de u sur l'axe D dirigé par i
- L3 p.11 : cercle unité, bases (i,j) et (i',j'), point U et coordonnées x, y, x', y'
- L3 p.12 : parallélogramme ACDB construit sur u = AB et v = AC, hauteur BH. Légende : « Ici, la base (u ; v) est indirecte. »
- L3 p.12 : schéma du « produit en croix » sur le déterminant 2×2
- L3 p.13 : main droite, pouce u, index v, majeur w
- L3 p.13 : plan contenant u et v, vecteur u ∧ v normal
- L3 p.13 : main droite, pouce u, index v, majeur u ∧ v
- L3 p.16 : $[\vec u;\vec v;\vec w]$ développé en trois déterminants 3×3 annotés (ligne et colonne barrées, produit en croix restant), avec les signes +, −, +
- L3 p.16 : règle de Sarrus, tableau des coordonnées complété des deux premières lignes, diagonales entourées (+ et −)
- L3 p.16 : règle de Sarrus, 2nde présentation, diagonales principales puis secondaires schématisées
- L3 p.16 : flèches circulaires illustrant la permutation
- L3 p.17 : triangle ABC complété en parallélogramme
- L3 p.17 : triangle ABC dans le plan (O, i, j) plongé dans l'espace avec k
- L3 p.18 : cercle de centre Ω, rayon R, point M
- L3 p.18 : cercle de diamètre [AB], triangle AMB rectangle en M
- L3 p.19 : sphère de centre Ω, rayon R, point M
- L3 p.19 : droite D passant par A et M, vecteur normal n
- L3 p.20 : médiatrice de [AB] passant par le milieu I, point M équidistant de A et B
- L3 p.22 : plan P contenant A et M, vecteur normal n
- L3 p.24 : plan médiateur de [AB], milieu I, point M équidistant de A et B
- L3 p.24 : sphère de centre Ω et plan tangent en A
- L3 p.25 : deux plans parallèles P et P' avec leurs vecteurs normaux n et n'
- L3 p.25 : intersection de deux plans P et P' selon la droite D dirigée par u, normales n et n'
- L3 p.26 : point M, droite D avec points A1, A2, A3 et projeté H
- L3 p.26 : point M, plan P avec points A1 à A4 et projeté H
- L3 p.26 : point M, normale n, plan P, points A et H
- L3 p.27 : point M, droite D dirigée par u, points A, B et projeté H
- L3 p.27 : trois schémas du projeté H de M (droite dans le plan ; plan ; droite dans l'espace)
- L4 p.2 : repère oblique (O, i, j), point M et ses coordonnées x, y par parallèles aux axes
- L4 p.2 : repère orthonormé (O, i, j), point M de coordonnées x, y
- L4 p.3 : repère (O, i, j), vecteur u_θ, angle θ, point M à la distance r de O
- L4 p.6 : parallélogramme construit sur u = AB et v = AC, hauteur CH avec angle droit en H
- L4 p.8 : vecteur u et son image v = r(u), angle θ
- L4 p.9 : symétrie d'axe D dirigé par k, vecteurs u et v = s(u), angles α égaux
- L4 p.13 : point M0, droite D, projeté H (angle droit), vecteur normal n et vecteur directeur u
- L4 p.16 : cercle de centre Ω ; D1 tangente, D2 sécante, D3 extérieure
- L5 p.2 : bandeau de titre du chapitre, pastille ronde avec le numéro 17
- L5 p.3 : règle des trois doigts de la main droite, repère $(O,\vec\imath,\vec\jmath,\vec k)$
- L5 p.4 : coordonnées cylindriques d'un point $M$ (axes $x,y,z$, projeté $H$, rayon $r$, angle $\theta$, cote $z$)
- L5 p.6 : plan $\mathrm{Vect}(\vec u,\vec v)$ et droite $\mathrm{Vect}(\vec n)$ orthogonale
- L5 p.7 : base orthonormée directe $(\vec\imath,\vec\jmath,\vec\imath\wedge\vec\jmath)$
- L5 p.7 : parallélogramme $ABDC$, angle $\theta$, hauteur $AC\,|\sin\theta|$
- L5 p.9 : parallélépipède construit sur $A,B,C,D$ avec la normale $\vec n$
- L5 p.10 : schéma de la règle de Sarrus (diagonales + et −)
- L5 p.10 : flèches sous les formules repérant les deux vecteurs échangés
- L5 p.11 : plan $A+\mathrm{Vect}(\vec u,\vec v)$, point $M$, droite $A+\mathrm{Vect}(\vec n)$
- L5 p.12 : plan $(ABC)$ avec la normale $\overrightarrow{AB}\wedge\overrightarrow{AC}$
- L5 p.14 : deux plans $\mathcal P$ et $\mathcal P'$ sécants suivant $\mathcal D$, normales $\vec n$, $\vec n'$ et $\vec n\wedge\vec n'$
- L5 p.15 : projeté orthogonal $H$ de $A$ sur la droite $\mathcal D$, distance $d$
- L5 p.16 : parallélogramme construit sur $\vec u$ et $\overrightarrow{AM}$, projeté $H$ de $M$ sur $\mathcal D$
- L5 p.16 : projeté orthogonal $H$ de $A$ sur le plan $\mathcal P$, point $M$ du plan
- L5 p.17 : parallélépipède construit sur $A$, $\vec u$, $\vec v$, $M$, hauteur $MH$
- L5 p.18 : coupe d'une sphère $\mathcal S$ de centre $\Omega$ par un plan $\mathcal P$
- L5 p.20 : décomposition de $\vec v$ dans le repère $(O,x,y,z)$ avec $\vec u$ porté par $(Oz)$ et $\vec w$ dans $(Oxy)$
- L5 p.21 : repère $(O,x,y,z)$ avec $\vec u$, $\vec v$, $\vec n$, $\vec w$, angles $\theta$ et $\varphi$
- L5 p.21 : rotation d'angle $\varphi$ dans le plan $(\vec\imath,\vec\jmath)$ envoyant sur $\vec w$ et $\vec n$
- L6 p.1 : repère de l'espace (O, e1, e2, e3), point M(x1,x2,x3) et ses projections
- L6 p.3 : point M0 et son projeté orthogonal H sur le plan P
- L6 p.4 : deux plans P et P' de normales n et n', droite D = P ∩ P' dirigée par n ∧ n'
- L6 p.4 : droite D dirigée par u passant par A, point M0 et sa distance à D (angle droit)
- L6 p.5 : plan P orienté par sa normale n, sens positif +
- L6 p.5 : coordonnées cylindriques — cylindre, point M, angle φ, cote z
- L6 p.5 : coupe dans le plan (O,k,OM) : O, H, M, ρ et z
- L6 p.5 : coupe dans le plan (O,i,j) : H repéré par ρ et φ
- L6 p.6 : parallélogramme engendré par u et v, vecteur u ∧ v orthogonal au plan
- L6 p.6 : parallélépipède construit sur u, v, w
- L6 p.7 : trois définitions d'un plan P (point A et normale n=(a,b,c) ; point A et vecteurs u, v ; trois points A, B, C)
- L7 p.2 : repère (O, i, j, k), point M, projeté P, coordonnées x, y, z
- L7 p.3 : trièdre direct (i, j, k) avec sens positifs
- L7 p.3 : coordonnées cylindriques (cylindre, point M, angle θ, rayon r, cote z)
- L7 p.4 : vecteurs u, v et w = u ∧ v orthogonal à u et v
- L7 p.7 : parallélépipède construit sur u = AB, v = AC, w = AD
- L7 p.8 : plan P, point A, vecteurs u, v, normale n et point M
- L7 p.11 : droite D passant par A, vecteur u, point M0 et son projeté H (angle droit)
- L7 p.12 : droites D1 (A1, H1) et D2 (A2, H2), plans P1 et P2, perpendiculaire commune Δ dirigée par u1 ∧ u2
- L7 p.13 : rotation d'axe D orienté par K, vecteurs u, r(u), p(u), r_θ(p(u)), angle θ
- L7 p.14 : réflexion par rapport au plan P de normale K : u, p(u), s(u)

