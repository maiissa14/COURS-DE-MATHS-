# Signalements : partie IV

## Contradiction
- C6 (R193) : L1:p6 affirme que l'ordre de nilpotence est toujours au moins 2 ; L3:p3, L4:p16, L5:p16 donnent 1 pour la matrice nulle. Version L4 retenue, l'autre affirmation est mentionnée en remarque (IV.A.3). Programme silencieux.

## Énoncés complétés
- R178 (L1:p3, L4:p14-15) : ajout de « Soit n ∈ N* » (contexte : ordre d'une matrice carrée).
- R181 (L4:p15) : ajout de « Pour n ≥ 2, cet anneau n'est pas commutatif » dans la proposition (texte de la remarque voisine).
- R183 (L5:p15) : exposants notés k, ℓ entiers naturels, A carrée d'ordre n (contexte).
- R192, R193 (L4:p15-16) : matrice notée N, cadre « Soit N ∈ M_n(K) ».
- R217 (L1:p3) : « par récurrence sur k » repris de L2:p19, placé sous l'énoncé (pas de preuve en Annexe A).
- R228 (L4:p18) : ajout de la forme « a_{i,i} = 0 pour tout i » (conséquence directe de la définition, L3:p4).
- R233 (L2:p22) : « B quelconque » précisé en B ∈ M_{n,p}(K), avec les ordres n et p des deux produits.

## Changements de notation
- Exposants p (L1, L2, L4, L5) notés k ; indice de sommation du binôme noté ℓ.
- Suites de matrices (R206 à R209) : rang m, taille p (annoncé dans le corps).
- Matrices de coefficients tous égaux à 1 : J (A dans L1, R187).
- Matrices nilpotentes : N (A ou D dans les sources ; R192, R196, R197, R203).
- R186 : degré de la relation polynomiale noté d (m dans L1, lettre réservée au rang des suites).
- R214 : Diag(μ_i), Diag(ν_i) et scalaire λ (L3 : α_i, β_i).
- R235, R236 : parties symétrique et antisymétrique S_M, A_M ; matrice M.

## Exercices sans correction, figures, passages illisibles
- Aucun.

## Erreurs repérées dans les sources (recopiées telles quelles)
ERREUR | R185 | methodes/IV.tex | L1:p6 | A^k = (D+N)^k Σ_{ℓ=0}^{k} C(k,ℓ) N^ℓ D^{k-ℓ} | A^k = (D+N)^k = Σ_{ℓ=0}^{k} C(k,ℓ) N^ℓ D^{k-ℓ} | formule du binôme : le signe = manque
ERREUR | R191 | exemples/IV.tex | L4:p17, L5:p17 | « la matrice CL appartient à M_1(K) » puis « A^2 = λ(CL) = λA » | « la matrice LC appartient à M_1(K) » ; la conclusion A^2 = λ(CL) = λA reste | A^2 = C(LC)L et CL est d'ordre n
ERREUR | R203 | exemples/IV.tex | L1:p6 | « en supposant n ≥ 2 » et somme de ℓ = 0 à n | « en supposant k ≥ 2 » et somme de ℓ = 0 à k | la somme suivante va jusqu'à k (p dans la source)
ERREUR | R213 | corps/IV.tex | L4:p16, L5:p16 | « pour A ∈ M_n(K), on a (λI_n)M = λM = M(λI_n) » | (λI_n)A = λA = A(λI_n) | la matrice déclarée est A, M est utilisée ensuite
