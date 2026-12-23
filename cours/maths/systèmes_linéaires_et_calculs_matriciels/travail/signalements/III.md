# Signalements, partie III

## Contradictions traitées
- C4 (R135) : les deux définitions d'un système échelonné sont gardées (étiquettes R135 et R135bis), la première (pivots sur la diagonale) est signalée comme plus restrictive ; programme silencieux. R136 renvoie à R135bis, R137 à R135 (R143 : échanges d'inconnues mentionnés).
- C5 (R154, R155) : substitution présentée en méthode, mise en garde gardée, mention que le programme officiel prévoit l'algorithme du pivot.

## Énoncés complétés
- R164 (L3 p.7, L7 p.1-2) : ajout de (a,b) ≠ (0,0), (a',b') ≠ (0,0) et « parallèles sans être confondues » pour le cas vide (présents dans L3).
- R161, R162, R166 (L3 p.6-7) : repère orthonormal annoncé en tête de III.D.1 et III.D.2 (texte voisin de L3).
- R103, R106 : « Soient n, p ∈ ℕ* » et notation 𝒮 de l'ensemble des solutions (L6 p.1).
- R167 (L7 p.2-3) : « jamais une unique solution » ajouté en conclusion, comme dans le tableau.

## Résultats sans preuve dans les sources
- R119 laissé à démontrer. R117 : seule la phrase de justification de L7 p.9 est reprise, sans preuve en annexe.

## Changements de notation
- Rang d'un système échelonné : ρ (r en L6), annoncé en III.C.3.
- Paramètre géométrique λ de L3 noté t (R169, R170).
- R161 : point A de L3 noté M_0.
- R176 : second point A de L6 noté E ; plan Π noté P'.
- L6 p.6 : (S^(1)), (S^(2)) décrits comme sous-système, sans nom ; L4 : (ℰ) noté (E_1).
- R135 à R136 : la seconde définition porte l'étiquette R135bis.

## Erreurs repérées (recopiées telles quelles dans le cours)
ERREUR | R120 | preuves/III.tex | L4:p12, L5:p12 | X_0 ∈ M_{n,1}(K), X ∈ M_{n,1}(K) | M_{p,1}(K) pour X_0 et X | A ∈ M_{n,p}(K) et X colonne des p inconnues
ERREUR | R121 | corps/III.tex | L4:p12 | dirigé par H | dirigé par 𝒮_0 | H désigne un élément quelconque de 𝒮_0 dans la proposition
ERREUR | R122 | corps/III.tex | L3:p6 | combinaisons linéaires de X_1,…,X_n | X_1,…,X_r | la famille est X_1,…,X_r
ERREUR | R133 | corps/III.tex | L6:p2 | coefficients diagonaux de (T) | de (S) | le système est nommé (S)
ERREUR | R137 | corps/III.tex | L6:p2 | rang du système (E) | du système (S) | le système est nommé (S)
ERREUR | R144 | methodes/III.tex | L4:p14, L5:p14 | (x_2,…,x_p) solution de (S) (dernière phrase de l'étape « Sous-système ») | solution de (Ŝ) | la phrase précédente dit « solution de (Ŝ) »
ERREUR | R144 | methodes/III.tex | L6:p6 | a_{i_1}^{(1)} | a_{i,1}^{(1)} | coefficient de x_1 à la ligne i
ERREUR | R153 | exemples/III.tex | L7:p8 | x_1 − 2x_2 2x_4 = −8 | x_1 − 2x_2 + 2x_4 = −8 | signe manquant ; L_1 − 3L_3 donne +2x_4
ERREUR | R160 | exemples/III.tex | L6:p9 | L_1 ↔ L_1 | L_1 ↔ L_3 | échange des lignes 1 et 3

## Figures à extraire
FIGURE | corps/III.tex | R126 | III.B.3 | après « Les Vect ont une interprétation géométrique naturelle. » | L3:p6 | droite Vect(u) du plan
FIGURE | corps/III.tex | R126 | III.B.3 | juste après la figure de la droite Vect(u) | L3:p6 | plans Vect(u,v) et Vect(v,w)
FIGURE | corps/III.tex | R163 | III.D.1 | après la propriété « Vecteur directeur d'une droite du plan » | L3:p7 | vecteurs orthogonaux (a,b) et (−b,a)
FIGURE | corps/III.tex | R165 | III.D.1 | après la propriété « Intersection de deux droites » | L7:p2 | droites sécantes
FIGURE | corps/III.tex | R165 | III.D.1 | après la figure des droites sécantes | L7:p2 | droites parallèles distinctes
FIGURE | corps/III.tex | R165 | III.D.1 | après la figure des droites parallèles | L7:p2 | droites confondues
FIGURE | exemples/III.tex | R170 | III.D.2 | à la fin de l'exemple « Intersection de deux plans, une droite » | L3:p7 | droite dirigée par u, graduée par le paramètre
FIGURE | methodes/III.tex | R148 | III.C.4 | méthode « Échelonner un système », avant le premier cas | L3:p8 | système de départ figuré par des points
FIGURE | methodes/III.tex | R148 | III.C.4 | même méthode, après l'étape « Choix du pivot et échange » | L3:p8 | pivot choisi puis placé en (1,1)
FIGURE | methodes/III.tex | R148 | III.C.4 | même méthode, après l'étape « Élimination » | L3:p8 | élimination sous le pivot
FIGURE | methodes/III.tex | R148 | III.C.4 | même méthode, après l'étape « Itération » | L3:p8 | sous-système, nouveau pivot, élimination
FIGURE | methodes/III.tex | R148 | III.C.4 | même méthode, après « Le résultat final est une forme échelonnée du système. » | L3:p8 | forme échelonnée
FIGURE | methodes/III.tex | R148 | III.C.4 | à la fin de la méthode « Remontée et forme échelonnée réduite » | L3:p8 | remontée en trois systèmes
