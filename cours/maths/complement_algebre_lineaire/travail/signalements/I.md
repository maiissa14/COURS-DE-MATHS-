# Signalements : partie I

## Contradictions
Aucune contradiction Cn dans la partie I.

## Énoncés complétés
| énoncé | source | ajout | justification |
|---|---|---|---|
| R5 | L4:p2 | quantificateurs ∀x ∈ E, ∀λ ∈ 𝕂 | « Pour u ∈ E et λ ∈ K » dans la source |
| R9 | L1:p2, L3:p2, L4:p3 | F ⊂ E | L4 écrit « Soit F ⊂ E » |
| R30, R32 | L3:p3, L4:p4 | énoncé mixte (forme quantifiée et forme Vect) | les deux sources |
| R55, R56, R58, R62 | L3:p5, L4:p6 | E non nul conservé (D6) ; famille génératrice finie (R55) | hypothèses de L4 et L3 ; convention dim {0_E} = 0 |
| R61 | L3:p5 | familles finies de vecteurs de E | comparaison de cardinaux |
| R71 | L4:p7 | quantificateur sur k ∈ ⟦0,n⟧ | indices de la famille |
| R76 | L4:p7 | cadre « F = (u_1,…,u_p) famille de E » | remarque qui suit la définition du rang |

## Changements de notation
- Familles de vecteurs nommées 𝒰 (quelconque) et 𝒢 (génératrice) au lieu de F, G (réservés aux sous-espaces).
- Vecteurs x_i (L3) des familles notés u_i ; vecteurs de base e_i ; u, v, w (L4) notés x, y, z ; permutation φ notée σ.
- R20 : E_{a,b} noté F_{a,b} ; suites (u_n) notées (x_k). R53, R59 : sous-espace E noté F. R67 : plan P noté Π (P désigne un polynôme).

## Exemples sans correction dans les sources
R15 à R20 : gardés, l'énoncé donne le résultat. (R29, R42, R48 : résultats donnés sans justification.)

## Preuves
Aucune démonstration dans les sources pour la partie I : preuves/I.tex ne contient qu'un commentaire.

## Figures
FIGURE | corps/I.tex | R2 | I.A.1 | juste après l'encadré « Introduction historique » | L3 p1 | portrait de Carl Friedrich Gauss (non faite : portrait, impossible en TikZ)

## Erreurs (recopiées telles quelles)
ERREUR | R4 | corps/I.tex | L4 p1 | commutativité « ∀(x,y) ∈ E » | « ∀(x,y) ∈ E² » | les autres axiomes sur deux vecteurs portent sur E²
ERREUR | R12 | corps/I.tex | L4 p3 | « s.e.v. de 𝕂|X] » | « s.e.v. de 𝕂[X] » | définition de 𝕂_n[X] dans la même ligne
ERREUR | R19 | exemples/I.tex | L3 p2 | S_n(𝕂), A_n(𝕂) définis avec M ∈ M_n(ℝ) | M ∈ M_n(𝕂) | L4 p22 les définit dans M_n(K)
ERREUR | R29 | exemples/I.tex | L3 p3 | « (x,y,z) ℝ³ » | « (x,y,z) ∈ ℝ³ » | symbole d'appartenance oublié
ERREUR | R34 | corps/I.tex | L3 p4 | « (u_1) est libre si et seulement si x ≠ 0_E » | « u_1 ≠ 0_E » | la famille est (u_1)
ERREUR | R48 | exemples/I.tex | L3 p8 | « base ℝ » ; « Mat_B' = (2 ; −1) » | « base de ℝ² » ; « Mat_B'((2,1)) = (2 ; −1) » | décomposition de (2,1) dans les deux bases
ERREUR | R53 | exemples/I.tex | L5 p8 | « Soit i ∈ ⟦1,n⟧ » | « i ∈ ⟦0,n−1⟧ » | famille étudiée (I_n, A, …, A^{n−1})
ERREUR | R65 | (non reproduite) | L3 p6 | « dim M_n[X] = n² » | « dim M_n(𝕂) = n² » | version L4 retenue (np), rien à corriger dans le cours

## Exercices sans correction écartés
- R21 (L3 p.3) : suites géométriques : espace vectoriel ?.
- R22 (L4 p.3) : trois ensembles à tester.
- R43 (L4 p.4) : trois vecteurs : libre ou liée ?.
- R59 (L3 p.5) : extraire une base.
- R60 (L3 p.5) : compléter (X², X²+1).
- R66 (L3 p.6) : bases : triangulaires, P(2)=P(4)=0.
- R67 (L3 p.6) : droite et plan de suites.
- R72 (L3 p.6) : base de R^4 ; non-base de M_2(R).
- R77 (L4 p.7) : rang de (exp, ch, sh).
