# Signalements : partie IV

## Contradiction traitée
Aucune.

## Énoncés complétés
| Rn | source+page | ajout | justification |
|---|---|---|---|
| R207 à R215 | L3 p19-20, L4 p15-16 | cadre commun (dim E = p, dim F = n, bases ℬ et 𝒞), f, g explicités | texte des sources |
| R214 | L3 p20, L4 p16 | E, F, G de dimension finie | bases données |
| R216 | L3 p20, L4 p16 | dim(E) = dim(F) = n | L4 p16 |
| R220, R236 | L4 p16-17 | B dans 𝕂^n ou ℳ_n(𝕂) | contexte |
| R230 | L3 p9 | famille (u_1, …, u_p) de F, base 𝒞 (notations de IV.A) | renommage |
| R231, R232 | L3 p9, L4 p16 | tailles des matrices | L4 p16 |
| R255, R258 à R260 | L3 p21-24, L4 p19-22 | cadre « Soient… » | contexte |

## Changements de notation
- IV.A : dim E = p, dim F = n. IV.B : dim E = n. M, M' (L3) et B (L4) deviennent A' ; C (R237) devient 𝓕 ; dimension de F notée d (p chez L3, k chez L4) ; base G de L4 notée 𝒢.
- R246 : repères (F, u, v) et (F, i, j) conservés (figure de la source) ; F désigne ici un foyer.

## Figures

## Erreurs
ERREUR | R207 | corps/IV.tex | L3 p19 | « f(e_j) = ∑ a_ij e_i » | « ∑ a_ij v_i » | la base d'arrivée est (v_1,…,v_n) (E23)
ERREUR | R213 | preuves/IV.tex | L3 p14 | « sa matrice Mat_{𝒞,ℬ}(𝕂) » | « sa matrice Mat_{ℬ,𝒞}(f) » | la base de départ s'écrit en premier
ERREUR | R216 | corps/IV.tex | L3 p20 | « f ∈ GL(E) est bijectif si et seulement si » | « f ∈ ℒ(E) est bijectif si et seulement si » | tout élément de GL(E) est déjà bijectif (E24)
ERREUR | R244 | corps/IV.tex | L3 p21 | « X' = Mat_ℬ'(x') » ; « P ∈ GL_n(ℝ) » | « X' = Mat_ℬ'(x) » ; « GL_n(𝕂) » | L3 p8 (E25)
ERREUR | R244 | preuves/IV.tex | L3 p8 | « ∑_{i=1}^n x'_j e'_j » | « ∑_{j=1}^n x'_j e'_j » | la somme externe porte sur j
ERREUR | R249 | corps/IV.tex | L2 p3 | « P = Mat_{ℬ,ℬ'}(u) » | « P = P_{ℬ,ℬ'} » | formule de changement de base L3 p21, L4 p18 (E26)
ERREUR | R258 | corps/IV.tex | L4 p20 | « Mat_ℬ(h_λ) = λI_p » | « λI_n », n = dim E | L3 p22 (E27)

## Exercices sans correction écartés
- R210 (L4 p.15) : matrice dans les bases canoniques.
- R218 (L4 p.16) : automorphisme et réciproque.
- R228 (L3 p.22) : noyau et image par la matrice.
- R229 (L4 p.17) : XP' − 2P dans une autre base.
- R237 (L3 p.9) : rang d'une famille de polynômes.
- R238 (L3 p.22) : image et rang.
- R239 (L4 p.17) : noyau, image, rang de deux matrices.
- R240 (L4 p.17) : AB = diag(0,9,9).
- R245 (L3 p.9) : photographie et orbite.
- R246 (L3 p.9) : orbite elliptique.
- R251 (L4 p.18) : diagonalisation et puissances.
- R257 (L4 p.19) : matrices semblables.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R209 (L3 p.19) : matrices dans plusieurs bases.

## Ajouts de la source L6 (R355 à R385, section IV.D)

### Énoncés complétés
| Rn | source+page | ajout | justification |
|---|---|---|---|
| R355 | L6 p8 | M ∈ ℳ_{n,p}(𝕂), blocs = sous-matrices de M | phrase d'introduction de la source |
| R361 | L6 p9 | λ, μ ∈ 𝕂 | combinaison linéaire |
| R370 | L6 p11 | énoncé général sorti de l'exemple 14 (D8) | réutilisé ensuite |
| R371 | L6 p12 | A_1, …, A_m carrées ; justification de l'inverse par le produit par blocs R369 (D8) | la source annonce « par récurrence » et affirme l'inverse |
| R377 | L6 p13 | « si M est carrée » pour le déterminant | le déterminant n'est défini que pour une matrice carrée |
| R378 | L6 p13 | B ∈ ℳ_{n,p}(𝕂) | A ∈ GL_n(𝕂), C ∈ ℳ_p(𝕂) |

### Changements de notation
- IV.D : m × ℓ blocs (n × p dans L6) ; indice de sommation c (m dans L6) dans la preuve de R362 ; blocs diagonaux A_1, …, A_m.
- R356 : les blocs E et F de la source deviennent M_1 et M_2 (E et F désignent des espaces).
- R358 : dimension de F notée d (r dans L6), projecteur p et symétrie s.
- R370 : l'isomorphisme φ de la source est noté g.
- Renvois de L6 à ses exercices et pages non repris (D11).

### Figures
Aucune.

### Erreurs
ERREUR | R375 | corps/IV.tex | L6 p12 | « T = (t_{i,j}), 1 ≤ i ≤ n, 1 ≤ j ≤ p » | « 1 ≤ i ≤ p, 1 ≤ j ≤ n » | la même phrase utilise t_{j,i} avec i ∈ ⟦1,n⟧ et j ∈ ⟦1,p⟧ (E42)
