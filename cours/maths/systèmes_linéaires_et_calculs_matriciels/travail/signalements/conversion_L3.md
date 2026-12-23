# Signalements conversion L3 (calcul matriciel 4.pdf)

Illisible : aucun. Pages relues en image : 1 à 15.

## Figures
- [FIGURE p.2 : schéma « Produit et somme » : la ligne 1 de A = (a11 … a1q) et la colonne 1 de B = (b11 … bq1), encadrées et fléchées, donnent le coefficient Σ_{k=1}^q a1k bk1 en position (1,1) de la matrice produit (coins : Σ a1k bkr, Σ apk bk1, Σ apk bkr)]
- [FIGURE p.3 : doubles flèches donnant les tailles des blocs : première matrice, lignes p et p', colonnes q et q' ; seconde matrice, lignes q et q', colonnes r et r']
- [FIGURE p.6 : dans un repère du plan, la droite en pointillés Vect(u), portée par le vecteur u issu de l'origine]
- [FIGURE p.6 : dans l'espace, deux plans Vect(u,v) et Vect(v,w) avec les vecteurs u, v, w de même origine]
- [FIGURE p.7 : repère (O, i, j) avec les vecteurs orthogonaux de coordonnées (a,b) et (−b,a), angle droit en O, projections en pointillés sur les axes]
- [FIGURE p.7 : droite passant par A dirigée par u, graduée avec les points correspondant à λ = −3/2, −1/2, 0 (point A), 1 (extrémité de u), 2]
- [FIGURE p.8 : système figuré de 3 équations à 5 inconnues, chaque coefficient et second membre représenté par un point •]
- [FIGURE p.8 : à gauche le système avec le pivot ✓ en ligne 3, colonne 2 ; « devient : » à droite le même système avec ✓ en position (1,1), annoté « Le pivot »]
- [FIGURE p.8 : système avec ✓ en (1,1) et plus aucun coefficient sous lui dans la première colonne]
- [FIGURE p.8 : trois systèmes successifs : sous-système des lignes 2 et 3 encadré avec un ✓ en ligne 3 ; « devient : » nouveau pivot en ligne 2, colonne 2 (« Le nouveau pivot ») ; « puis : » coefficient sous ce pivot annulé]
- [FIGURE p.8 : forme échelonnée, pivots ✓ en (1,1), (2,2), (3,3)]
- [FIGURE p.8 : trois systèmes successifs : forme échelonnée ; coefficients au-dessus du 3e pivot annulés ; puis coefficient au-dessus du 2e pivot annulé (restent les pivots et les colonnes 4, 5 et second membre)]
- [FIGURE p.13 : matrice P de permutation : diagonale de 1, sauf 0 aux positions (i,i) et (j,j) et 1 aux positions (i,j) et (j,i) ; lignes i, j et colonnes correspondantes repérées en pointillés]
- [FIGURE p.13 : matrice diagonale avec des 1 partout sauf λ en position (i,i), ligne i fléchée]
- [FIGURE p.13 : matrice avec diagonale de 1 et un coefficient λ en ligne i, colonne j (sous la diagonale sur le dessin)]

## Erreurs et incohérences de la source (recopiées telles quelles)
ERREUR | — | — | L3 p.2 | théorème « lignes et colonnes » : B ∈ M_{q,r}(K) puis AB | B ∈ M_{p,r}(K) | AB n'est défini que si q = p (définition du produit, même page)
ERREUR | — | — | L3 p.6 | combinaisons linéaires de X_1,…,X_n | X_1,…,X_r | la même définition pose X_1,…,X_r et Vect(X_1,…,X_r)
ERREUR | — | — | L3 p.6 | « Solution quelconque du sytème HOMOGÈNE » | système | coquille
ERREUR | — | — | L3 p.10 | (1 −λ1 ⋯ −λn) = (0 ⋯ 0) | (1 −λ2 ⋯ −λn) | la ligne précédente donne (1 −λ2 ⋯ −λn) × A
ERREUR | — | — | L3 p.10 | démonstration diag : le produit diag(α)×diag(α⁻¹) = I_n est écrit deux fois | second produit : diag(α⁻¹)×diag(α) | la définition de l'inverse demande AB = BA = I_n
ERREUR | — | — | L3 p.5 | A,B ∈ M_n(K) (K italique) | M_n(𝕂) | notation du reste du document
