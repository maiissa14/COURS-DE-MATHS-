# Signalements : partie IX

## Contradictions
- C4 (R515, R516) : les deux définitions de « matrice échelonnée » sont gardées (définitions séparées + mise en garde) ; le programme n'en définit aucune.

## Erreurs des sources (recopiées telles quelles)
ERREUR | R510 | exemples/IX.tex | L3 p13 | « Donc la matrice de f∘g est : Mat(f) = … » (écrit Mat(u) après renommage) | Mat(u∘v) = … | la phrase qui précède la formule et l'énoncé de l'exemple portent sur f∘g
ERREUR | R518 | corps/IX.tex | L4 p14 | « a_{i,i} ≠ 0 pour tout i ∈ ⟦1;n⟧ » | i ∈ ⟦1;p⟧ | la source dit n ≥ p (a_{i,i} non défini si i > p) et « aucun pivot n'est nul » pour p colonnes

## Énoncés complétés
- R479 (L3 p4-5) : « il existe des réels a_ij », « pour tout (λ_1,…,λ_p) ∈ R^p », notation Mat(u) introduite ici (employée p10) : quantificateurs implicites.
- R497 (L3 p10) : mis en proposition avec hypothèses (u, v linéaires, tailles de A et B), tirées du texte qui précède.
- R501, R502 (L3 p11) : u : R^n → R^n linéaire, A = Mat(u) ∈ M_n(R) : contexte.
- R503 (L3 p12) : « Soit A ∈ M_n(R) », Y ∈ R^n : contexte du théorème précédent.
- R507, R508 (L3 p12) : quantificateurs sur x, y, λ (présents dans la source) ; définition de la base canonique rappelée en phrase.
- R512, R513 (L3 p66, L4 p14) : R513 mis en propriété avec ses hypothèses (dim E = n, base, coordonnées), tirées du paragraphe de L3.
- R516 (L4 p14) : « zéros au-dessous de la diagonale » précisé en a_ij = 0 si i > j.
- R519 (L3 p67) : i, j ∈ ⟦1,p⟧, j ≠ i, λ ≠ 0 ou quelconque ; bornes de la somme écrites (source : « somme sur i ≠ j »).
- R520 (L4 p5, p14) : « Soit A ∈ M_{n,p}(K) ».

## Preuves
- R517 : la source ne donne qu'une indication de preuve.
- R503, R513, R518, R520 : pas de preuve dans les sources.
- R508 : preuve commune avec R507 (étiquette pr:R507).

## Passages dégradés (relus en image)
- L3 p10, 11 et 14 : relus sur le PDF, transcription corrigée. Matrices A, B, C, D de R499, énoncés et matrices de R497 à R506 confirmés ; R511 confirmé (angles 2π/3 et π/2, plan (Oxz), axe (Oy)). Aucun écart avec `latex/` ; aucune erreur de la source constatée sur ces pages.

## Notations
- f, g (L3) → u, v ; X, Y de coordonnées λ_j, μ_i (x_j, y_i dans la source) ; u, v vecteurs (L3 p12) → x, y ; v_j (L3 p66-67) → x_j (familles) ou C_j (colonnes) ; matrice A' (preuve de R519) → B.
- Changement local annoncé : coordonnées (x, y, z) pour les transformations du plan et de l'espace (en IX.A.2 et dans leurs exemples).
- Translation (R489) : vecteur (u_0, v_0) → (t_1, t_2), application f → τ (u et v désignent des applications linéaires).

## Figures à extraire
FIGURE | exemples/IX.tex | R484 | IX.A.2 | après la matrice de la réflexion par rapport à (Oy) | L3 p6 | Réflexion par rapport à l'axe (Oy) ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R485 | IX.A.2 | après la matrice de la réflexion par rapport à (Ox) | L3 p6 | Réflexion par rapport à l'axe (Ox) ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R486 | IX.A.2 | après la matrice de la réflexion par rapport à y = x | L3 p6 | Réflexion par rapport à la droite y = x ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R488 | IX.A.2 | après la matrice de l'homothétie | L3 p7 | Homothétie de rapport λ ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R491 | IX.A.2 | après « Soit u la rotation d'angle θ, centrée à l'origine. » | L3 p7 | Rotation d'angle θ ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R493 | IX.A.2 | au début de l'exemple des projections orthogonales | L3 p8 | Projection orthogonale sur l'axe (Ox) ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R494 | IX.A.2 | après la matrice de la projection sur (Oxy) | L3 p9 | Projection orthogonale sur le plan (Oxy) ; convertie en niveaux de gris | insérée
FIGURE | exemples/IX.tex | R500 | IX.B.1 | après « Voici, pour X = (1,0), les images u(X), v(X), u∘v(X), v∘u(X). » | L3 p10 | Images de X par u, v, u∘v et v∘u ; convertie en niveaux de gris ; f, g → u, v | insérée
FIGURE | exemples/IX.tex | R506 | IX.B.2 | après « … n'est dans l'image de u. » | L3 p11 | Projection sur (Ox), non injective ni surjective ; convertie en niveaux de gris | insérée

## Exercices sans correction écartés
- R496 (L3 p.9-10) : images, rotations, réflexions, projections.
- R511 (L3 p.14) : matrices de composées.

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R515, R516, R517, R518, R521.
