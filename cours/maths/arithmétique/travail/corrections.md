# Corrections : Arithmétique (agent 3b)

Les doublons entre `lecteur.md`, les signalements de partie et ceux de conversion sont regroupés en une ligne.

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R16 | preuves/I.tex | L2 p19 | Soit n ∈ ℕ*. | Soit n ∈ ℤ*. | l'énoncé suppose seulement n entier non nul |
| 2 | R32 | exemples/II.tex | L4 p2 | a ∧ (ka) = a pour tout k ∈ ℤ et a ≥ 0 | … et a > 0 (corrigé par rapport à la source) | la définition de L4 exclut a et b tous deux nuls |
| 3 | R55 | methodes/II.tex | L4 p3 | a_{N-1} = a_N q_{N-1} + 0 | a_{N-1} = a_N q_N + 0 | la ligne précédente utilise déjà q_{N-1} |
| 4 | R61 | corps/II.tex | L4 p3 | le reste est plus petit que le quotient | … que le diviseur | la suite de la phrase compare le reste au diviseur |
| 5 | R91 | corps/III.tex | L2 p9 | a_1 ∧ a_1 ∧ ⋯ ∧ a_{k+1} | a_1 ∧ a_2 ∧ ⋯ ∧ a_{k+1} (corrigé par rapport à la source) | le second membre porte sur a_1, …, a_{k+1} |
| 6 | R92 | preuves/III.tex | L2 p21 | a_1, a_1, …, a_{k+1} | a_1, a_2, …, a_{k+1} | famille indexée de 1 à k+1 |
| 7 | R92 | preuves/III.tex | L2 p21 | identité de Bézout, renvoi à R77 (théorème 9) | renvoi à R63 (coefficients de Bézout) | R77 ne traite que le PGCD égal à 1 |
| 8 | R100 | preuves/III.tex | L2 p12, p22 | ∀n ∈ ℕ ; k ∈ ℕ | ∀n ∈ ℤ ; k ∈ ℤ | l'énoncé porte sur ℤ |
| 9 | R113 | preuves/IV.tex | L2 p13 | la proposition R110 citée pour « ne divise pas ce produit » | citée pour « premier avec chacun d'entre eux » | R110 dit : p ne divise pas k implique k ∧ p = 1 |
| 10 | R134 | preuves/IV.tex | L2 p15 | q premier avec p | q premier avec p_i | la factorisation est n = p_i^{α_i} q |
| 11 | R122, R123 | exemples/IV.tex | L4 p7 | légende de la dernière figure : grisés jusqu'à 23 (la ligne s'arrête à 23) | grisés jusqu'à 25 (24 et 25 compris) | le crible est annoncé de 2 à 25 |
| 12 | R125 | methodes/IV.tex | L4 p8 | un nombre ≤ 100 : tester la divisibilité par 2, 3, 5, 7 | un nombre ≤ 100 distinct de 2, 3, 5 et 7 (corrigé par rapport à la source) | 7 est premier mais divisible par 7 |
| 13 | R153 | corps/V.tex | L2 p17 | (a,b,a',b') ∈ ℤ² | ℤ⁴ (corrigé par rapport à la source) | quatre variables quantifiées |
| 14 | R153 | preuves/V.tex | L4 p10 | b ≡ b' + k'n | b = b' + k'n | la phrase parallèle écrit a = a' + kn |
| 15 | R165 | preuves/V.tex | L4 p11 | est un solution | est une solution | accord |
| 16 | R168 | preuves/V.tex | L4 p12 | il sont tous | ils sont tous | accord |
| 17 | R170 | preuves/V.tex | L4 p12 | binom(p,1) + 1 (deux fois) | binom(p,1) a + 1 | formule du binôme : facteur a manquant |
| 18 | R171 | preuves/V.tex | L2 p24 | renvoi à R162 | renvoi à R160 | c'est R160 qui donne l'existence de l'inverse |

## Renvoi entre parties complété (hors lignes ERREUR)

- R38, preuves/II.tex : « (partie I) » remplacé par « (proposition \ref{e:R16}) ».

## Signalées non corrigées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| N1 | R31 | exemples/II.tex | L4 p2 | pgcd(a, 0) = a pour tout a ≥ 0 | inchangé | le cours écrit déjà « a entier naturel non nul » |
| N2 | R44 | corps/II.tex | L4 p6 | ppcm : plus petit entier ≥ 0 | inchangé | le cours suit déjà L1 et L2 (multiples strictement positifs) |
| N3 | R141 | non repris | L2 p16 | les diviseurs d de a | inchangé | passage non repris dans le cours (version L1 gardée) |
| N4 | R165 | preuves/V.tex | L4 p11 | au + bv = c devient ax - kn = b | inchangé | la formule n'est pas reprise dans le cours |
| N5 | (proposition 4 de L1) | preuves | L1 p8 | H_k | inchangé | le cours note déjà ℋ (notations.md) |
