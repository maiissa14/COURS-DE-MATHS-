# Signalements : partie V (Congruences)

## Contradictions et fusions
- R147 : module n ∈ ℤ puis n ∈ ℕ (L2) contre n ≥ 2 (L4) : cadre large de L2 retenu ; les énoncés propres à L4 (R148, R154, R165) gardent n ≥ 2.
- R163 / R165 : « unique solution modulo n » et « a ∧ n classes » sont compatibles (R163 suppose a inversible).
- R153 : deux preuves (L2, puis L4 qui ne détaille que le produit).

## Énoncés complétés
- R148 (L4 p9) : ajout « n ≥ 2 entier, a ∈ ℤ » (cadre de la définition 6 de L4, dont la remarque fait partie).
- R150 (L2 p17, L4 p9) : ajout du quantificateur (a, b, c) ∈ ℤ³ (relation sur ℤ).
- R154 (L4 p9) : ajout « n ≥ 2 entier, (a, a') ∈ ℤ² » (cadre de la proposition 6 de L4) ; « k ≥ 0 » écrit « j ∈ ℕ ».
- R163 (L2 p18) : ajout « Lorsque a est inversible modulo n » (hypothèse de la proposition 32, qui précède).
- R165 (L4 p11) : ajout « Lorsqu'il en existe » au point 2 (la preuve commence par « Supposons qu'il existe des solutions »).

## Hors programme
- R147 à R173 : mention « (hors programme PTSI et PT) » sur les titres de notions.

## Passages illisibles, exercices sans correction, figures
- Aucun.

## Changements de notation
- a ≡ b (mod n), a = b (mod n) → a ≡ b [n] ; a, b, c, d de L4 → a, a', b, b' ; k de L4 (exposant) → j ; ℓ (cofacteur) → k', et m (preuve du produit) → k''.
- R152 : quotient b → q. R155 : entier n → N, chiffres a_0, ..., a_m, soulignement de L4 → barre.
- R165 : second membre b → c (b' → c'). R166 : paramètre m → ℓ ; pgcd → ∧. R167 : la barre désigne une classe (annoncé).
- R170, R171 : entier n → a ; inverse k → b ; H_n → ℋ_a.

## Renvois des sources
- Numéros de pages, de propositions et de sections remplacés par des renvois internes ou par « partie III.E » ; renvois à l'exemple 49 (L2 p17) retirés.
- R168 : renvoi à e:R112 (lemme d'Euclide, partie IV). Théorèmes de Bézout, de Gauss et de la division euclidienne cités par leur nom (identifiants d'une autre partie inconnus).

## Erreurs relevées (recopiées telles quelles dans le cours)
ERREUR | R153 | corps/V.tex | L2 p17 | ∀(a,b,a',b') ∈ ℤ² | ∀(a,b,a',b') ∈ ℤ⁴ | quatre variables sont quantifiées
ERREUR | R153 | preuves/V.tex | L4 p10 | il existe k' tel que b ≡ b' + k'n (source : c ≡ d + ℓn) | b = b' + k'n | la phrase parallèle précédente écrit a = a' + kn
ERREUR | R165 | preuves/V.tex | L4 p11 | est un solution | est une solution | accord
ERREUR | R168 | preuves/V.tex | L4 p12 | mais il sont tous < p | mais ils sont tous < p | accord
ERREUR | R170 | preuves/V.tex | L4 p12 | binom(p,1) + 1 (deux fois, deuxième preuve) | binom(p,1) a + 1 | formule du binôme de Newton : le terme de degré 1 en a manque de son facteur a
ERREUR | R171 | preuves/V.tex | L2 p24 | renvoi à la proposition 32 (R162) pour l'existence de l'inverse | renvoi à la proposition 31 (R160) | c'est la proposition 31 qui donne l'existence d'un inverse
