# Signalements : partie II (PGCD et PPCM)

## Contradictions et choix
- Aucune contradiction réelle. PGCD dans ℤ : R41 (valeurs absolues, L2) et R42 (plus grand diviseur commun, L4) gardées toutes les deux.
- R31 : énoncé de L1 et L2 (a non nul) retenu.

## Énoncés complétés
- R34 (L4 p2) : ajout de « a, b ∈ ℕ* » (contexte du lemme 1 de L4) ; ajout d'un renvoi à la définition R41 pour le cas a − qb < 0.
- R26 (L1 p3, L2 p4) : mis sous forme de propriété (« Soient a, b… Alors… ») à partir du texte qui précède la définition 2.
- R48 (L4 p6) : « si a|c et b|c » écrit avec n ; précision « vrai si a et b sont premiers entre eux » avec renvoi à R100.

## Changements de notation
- pgcd(a, b), ppcm(a, b) (L4) notés a ∧ b, a ∨ b (annoncé dans le cours).
- Diviseur ou multiple commun quelconque noté n (d dans L4 p2-3, c dans L4 p6).
- Restes r_1, ..., r_k (L4 p3) notés a_2, ..., a_N, avec a_0 = a, a_1 = b (annoncé dans la méthode R55) ; les lignes de L4 sont renumérotées en conséquence.
- H_b (L2) noté ℋ_b.

## Renvois
- R38 : la « proposition 2 de la page 643 » (L2) est remplacée par la mention « simplification d'une divisibilité par un entier non nul (partie I) », sans étiquette : à remplacer par un \ref si souhaité.
- R48 renvoie à e:R100 (partie III).
- R61 renvoie aux notations de la méthode R55.

## Exercices sans correction, passages illisibles
- Aucun.

## Figures
FIGURE | latex/exemples/II.tex | R58 | II.C.1 | après les quatre divisions de l'exemple « Algorithme d'Euclide sur 600 et 124 », avant « Ainsi 600 ∧ 124 = 4 » | L4 p3 | flèches obliques : diviseur et reste d'une ligne deviennent dividende et diviseur de la suivante ; dernier reste non nul 4 en rouge

## Erreurs
ERREUR | R31 | latex/exemples/II.tex | L4 p2 | « Pour tout a ≥ 0 : pgcd(a, 0) = a » | « Pour tout a > 0 » (ou rappeler la convention 0 ∧ 0 = 0) | L4 définit le pgcd pour a, b non tous les deux nuls ; L1 et L2 écrivent « a non nul »
ERREUR | R32 | latex/exemples/II.tex | L4 p2 | « pgcd(a, ka) = a, pour tout k ∈ ℤ et a ≥ 0 » | « a > 0 » (ou rappeler la convention 0 ∧ 0 = 0) | pour a = 0 les deux entiers sont nuls, cas exclu par la définition de L4
ERREUR | R44 | latex/corps/II.tex | L4 p6 | « le plus petit entier ≥ 0 divisible par a et par b » | « le plus petit entier > 0 » (le cours suit L1 et L2) | pris à la lettre ce serait toujours 0, alors que L4 donne ppcm(12, 9) = 36
ERREUR | R55 | latex/methodes/II.tex | L4 p3 | « r_{k-1} = r_k q_k + 0 » (dans le cours : a_{N-1} = a_N q_{N-1} + 0) | « r_{k-1} = r_k q_{k+1} + 0 » (dans le cours : q_N) | la ligne précédente utilise déjà q_k
ERREUR | R61 | latex/corps/II.tex | L4 p3 | « à chaque étape le reste est plus petit que le quotient » | « plus petit que le diviseur » | la source en déduit 0 ≤ r_{i+1} < r_i, qui compare le reste au diviseur
