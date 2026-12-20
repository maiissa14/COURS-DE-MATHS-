# Signalements partie IV (Calcul des déterminants)

Lignes traitées : R127 à R182 (56 lignes). Partie III : 25 lignes. Total : 81 lignes.

## Erreurs ou incohérences des sources (recopiées telles quelles)
ERREUR | R132 | corps/IV.tex | L3 p8 | « en commençant par un + en haut à droite » | « en commençant par un + en haut à gauche » | « Toujours un + pour le 1er coefficient : (−1)^{1+1} » ; tableau de signes des autres sources
ERREUR | R150 | methodes/IV.tex | L2 p6 | « Si A est triangulaire (ou triangulaire par blocs) son déterminant est le produit des coefficients diagonaux » | « Si A est triangulaire, … produit des coefficients diagonaux ; si A est triangulaire par blocs, produit des déterminants des blocs diagonaux » | L6 p8, L7 p4, L8 p4

## Contradictions
- C2 (R128, R129) : deux versions gardées (mineur = det A_{i,j} ; version de L2 : (−1)^{i+j} det A_{i,j}, présentée en remarque). Le programme est silencieux ; la version R128 (majoritaire) est retenue pour le cours.

## Énoncés complétés
- R138, R139 : « On suppose n ≥ 2 » (L1 p7, début de la section).
- R127 : taille de A_{i,j} (n−1) précisée, n ≥ 2.

## Passages illisibles, reconstitués ou incomplets
- R135 : coefficients de la comatrice de L7 p5 illisibles à la conversion ; non reproduits (partie hors programme).
- R176 : corrigé manuscrit de L3 p13 illisible ; D1 et D2 transcrits d'après le texte converti (matrice D1 = (0 2 1 ; 2 3 0 ; 1 1 1), D2 = (5 0 2 4 ; 0 1 1 0 ; 0 −3 5 0 ; 3 0 −1 3)).
- R141 : matrice de L1 p9 reconstituée (1 a 2 ; a 2 0 ; a 1 3) d'après le calcul de la source (texte converti dégradé).
- R162 : annotations d'opérations intermédiaires perdues à la conversion (seule « L1 ↔ L4 » est lisible).
- R163, R175, R182 : matrices lues sur l'image de la page (L6 p9-10, L8 p5) car le texte converti était illisible.
- R143 : parenthèses de la ligne finale ajoutées (perdues à la conversion).

## Changements de notation
- Cofacteur de L5 C_{ij} écrit (−1)^{i+j}Δ_{i,j} ; Δ, Δ_n, u_n des sources → D, D_n ; V_n pour Vandermonde ; A' → A_{i,j} dans la preuve R136.

## Figures
- R131 (L3 p8, L5 p13) : figure rendue par des matrices LaTeX, pas de TikZ.

## Exemples sans correction
R146, R167, R168, R169, R176, R182 (et R115 en partie III).

## Autres
- R129 : le théorème de développement de L2 (avec le mineur signé) est mentionné dans la remarque.
- R150 à R152, R155, R157, R159, R164, R170, R171, R177 : renvoyés en annexe C (méthodes M1 à M10).
