# Signalements, partie V

## Contradictions traitées
- Systèmes de Cramer (R275, R276) : deux formulations équivalentes (R277), pas de contradiction.
- C2 (notation ∼) : les calculs sur les lignes de L1 sont écrits avec ∼ indicé L (R301).

## Énoncés complétés ou précisés
- R269 (L4:p22) : ajout de n ≥ 2 (la sous-matrice doit exister).
- R279 (L6:p3) : « système de n équations à n inconnues » ajouté (contexte : systèmes de Cramer).
- R260 (L2:p9) : ajout « inversible » comme conclusion et m ≥ 1 (déduit de la formule).
- R261 (L3:p12, L5:p20) : énoncé mixte ; exposants notés k et k'.
- R277 : « de Cramer » précisé au sens « possède une unique solution » ; la preuve des sources ne traite que le sens « A inversible implique unique solution ».
- R311 (L3:p12, L7:p3) : coefficients pris dans K (L3 : C).

## Résultats sans preuve dans les sources
- R234, R260, R274, R278, R279, R320.

## Changements de notation
- R305 à R313 : taille 2 en disposition a b / c d, second membre (e,f) ; énoncés et preuves de L3 transposés (b et c échangés) (R306, R308, R311).
- R285, R286, R293 : inconnues x_i et seconds membres y_i au lieu de x, y, z et a, b, c.
- R280 : colonnes de I_n notées C_i(I_n) au lieu de E_i.
- R281, R315 : indice du premier zéro diagonal noté j_0.
- R296 : degré de la relation polynomiale noté d (annoncé dans la méthode).
- R303 : colonne notée X au lieu de C.
- R314 : coefficients λ_i, matrice inverse D'.
- R260 : m désigne le nombre de facteurs (annoncé).

## Renvois vers une autre partie
- methodes/V.tex (R283) renvoie à \ref{e:R71} (partie I) : vérifier que cette étiquette existe.

## Figures à extraire
FIGURE | preuves/V.tex | R271 | V.B.2 | après l'étape 3 de la preuve de la proposition R270 | L4:p31 | Matrice à l'étape 3 de la réduction : diagonale de 1, colonne j en cours d'annulation

## Exercices sans correction
- Aucun dans les lignes de la partie V. Le renvoi à l'exercice 19.12 (R290) est retiré.

## Erreurs repérées dans les sources
ERREUR | R264 | preuves/V.tex | L3:p10 | (1 −λ1 ⋯ −λn) = (0 ⋯ 0) | (1 −λ2 ⋯ −λn) = (0 ⋯ 0) | la ligne précédente écrit (1 −λ2 ⋯ −λn)
ERREUR | R291 | exemples/V.tex | L1:p9 | opération L2↔L2 | L1↔L2 | la matrice suivante a les deux premières lignes échangées
ERREUR | R291 | exemples/V.tex | L1:p9 | après L1←L1−L3, première ligne (1 −1 1 | 0 −1 1) | (1 −1 0 | 0 −1 1) | la matrice suivante a bien 0 en position (1,3)
ERREUR | R295 | exemples/V.tex | L4:p24 | « ce qui facile la suite » | « ce qui facilite la suite » | coquille
ERREUR | R314 | preuves/V.tex | L3:p10 | le second produit Diag(λ)×Diag(λ⁻¹) = I_n répète le premier | Diag(λ⁻¹)×Diag(λ) = I_n | il faut vérifier les deux ordres
ERREUR | R316 | preuves/V.tex | L4:p31 | « permettant transformer A en I_n » | « permettant de transformer A en I_n » | coquille
