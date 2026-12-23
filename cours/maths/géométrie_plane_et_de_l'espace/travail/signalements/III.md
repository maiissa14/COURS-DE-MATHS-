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
