# Signalements : partie IV

## Contradictions traitées
- C1 (R99, R121, R128, R145, R146) : les calculs de L6 et L7 en det(A − XI_n) sont gardés ainsi, puis χ_A = (−1)^n det(A − XI_n). Sources : L6 p.9 et p.12-13, L7 p.15-18.
- C5 (R131, R132) : énoncés avec F ≠ {0_E} et G ≠ {0_E}. Cas exclus (p = 0 ou id_E, s = ± id_E : homothéties à une seule valeur propre) signalés en remarque dans le cours.

## Énoncés complétés
- R127 (L3 p.15) : « comptées avec multiplicité » ajouté (décision du lecteur ; preuve par le polynôme caractéristique).
- R134 (L5 p.6) : A ∈ M_n(K) précisé (rang, trace et multiplicité n−1 supposent A carrée de taille n).
- R135, R136 (L5 p.6) : « Soit A ∈ M_n(K) » ajouté (contexte de la définition 5 de L5).
- R137 (L8 p.5, L4 p.8) : « sur R » précisé (matrice réelle, matrice de passage orthogonale selon L4).
- R115 (L3 p.15, L5 p.6, L8 p.5) : hypothèse P ∈ GL_n(K) et notation de D explicitées.
- R121 (L3 p.14) : dans la deuxième preuve (L7 p.17-18), la matrice A de u dans une base est nommée pour écrire det(A − XI_n).
- R131 : « rang de p » indiqué à côté de m_1 = dim F (décision du lecteur).
- R131, R132, deuxièmes preuves (L7 p.11) : décomposition x = y + z réécrite pour ces preuves ; « x non nuls » précisé pour les vecteurs propres.

## Choix de rédaction
- R119 : preuves L3 puis L7 ; la preuve voisine de L4 p.7 n'est pas reprise (décision du lecteur).
- R121, première preuve : sens direct de L3 p.14, réciproque de L4 p.8.
- R133 : la preuve donnée est celle de L3 p.23.
- R114 : les preuves renvoient au résultat « u diagonalisable ssi A diagonalisable » (L7 p.10-11).
- R140 : l'étape sur les puissances (L5 p.7, point 5) est gardée à la fin de la méthode.

## Passages incomplets
- R121 : L3 p.14, réciproque commencée par « Supposons que ... » (hypothèse non écrite) ; la réciproque de L4 p.8 est utilisée.

## Exercices ou questions sans correction écartés
- R129 (L4 p.8) : « Si oui, les diagonaliser » non corrigé, question écartée.
- R143 (L3 p.16 et p.25) : « Puis diagonaliser A » non corrigé, question écartée.
- R99 (L7 p.15) : « Trouver une base de vecteurs propres » non corrigé, question écartée.

## Figures à extraire
Aucune.

## Changements de notation
- Colonnes : X_i, X, C_j (L3, L5, L6, L7, L8) notées Y_i, Y, Y_j.
- Base canonique : Y_i (L6, L7) notée ε_i.
- Endomorphisme : f notée u ; vecteurs v_i notés e_i.
- Nombre de valeurs propres distinctes : p, k notés r.
- Dimension de F : r (L5), m (L3) notés dim F ; homothétie h de rapport k notée h_λ ; « réflexion » r (L7) notée symétrie s.
- R117 : matrice M notée A.
- R121, deuxième preuve : n_i (nombre d'occurrences de λ_i sur la diagonale) noté α_i, pour ne pas le confondre d'avance avec m_{λ_i}.

## Erreurs et incohérences
ERREUR | R131 | preuves/IV.tex | L3 p.23 | « F et G deux sous-espaces vectoriels de G » | « de E » | F ⊕ G = E sur la même ligne
ERREUR | R131 | preuves/IV.tex | L3 p.23 | B_G = (g_{m+1}, …, g_m) (recopié avec m = dim F) | B_G = (g_{m+1}, …, g_n) | dim G = n − m
ERREUR | R131 | preuves/IV.tex | L3 p.23 | x_G ∈ F | x_G ∈ G | p projecteur sur F parallèlement à G
ERREUR | R143 | exemples/IV.tex | L3 p.25 | passage au troisième déterminant sans opération indiquée | ajouter C_2 ← C_2 + C_3 | la deuxième colonne devient (−2, 0, X)
ERREUR | R114 | preuves/IV.tex | L7 p.11 | la réciproque ne traite que l'endomorphisme canoniquement associé à A | pour u de matrice A dans une base B, prendre pour Y_i les coordonnées dans B des vecteurs propres | l'énoncé (L7 p.10) porte sur toute base B
