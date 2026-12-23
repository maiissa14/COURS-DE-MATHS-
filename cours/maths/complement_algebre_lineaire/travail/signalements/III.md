# Signalements : partie III

## Contradiction traitée
- C3 (R191) : projecteur défini de E dans E (L4 p21, version du programme, retenue) ou de E dans F (L3 p23, mentionnée en remarque).

## Énoncés complétés
| Rn | source+page | ajout | justification |
|---|---|---|---|
| R145 | L4 p11 | n ∈ ℕ* | quantificateur implicite |
| R146 | L4 p11 | E_1, E_2 sous-espaces de E, f, g ∈ ℒ(E,F) | contexte de la propriété 15 |
| R166, R168, R169, R170 | L4 p13, L3 p17 | E de dimension finie | une base finie (e_1, …, e_n) est donnée ; titre de la source |
| R171 | L4 p13 | F de dimension finie | dim(F) apparaît dans l'énoncé |
| R174 | L3 p15 | F de dimension finie | décision du lecteur |
| R176 | L4 p14 | E, F de dimension finie, f, g explicités | contexte de la propriété 18 |
| R178 | L4 p14 | S sous-espace de E | contexte |
| R181 | L3 p16, L4 p14 | E et F de dimension finie | L4 |
| R183, R184 | L3 p17, L4 p14 | cadre « Soient E, F… » et équivalences explicitées | texte de la source |
| R201, R202 | L3 p24, L4 p22 | s symétrie par rapport à F parallèlement à G | contexte |

## Changements de notation
- R146 à R148 : φ, ψ (L4) notés g, g' ; secondes applications de ℒ(E,F) notées f'.
- R162 : G (L4) noté W.
- R166 à R171 : dim(E) = p (L4) notée n ; λ_i (coordonnées, L3) notées x_i dans les preuves R166 et R170.
- R178, R180 : supplémentaire G (L4) et F (L4, exercice 11) notés S ; formes φ, ψ notées f, g.
- R186 : φ, ψ notées f, g ; suite (v_n) notée (w_n).
- R191, R199 : x = y + z (L3) et u = u_1 + u_2 (L4) notés x = x_F + x_G.
- R206 : f notée s.

## Erreurs repérées
ERREUR | R152 | exemples/III.tex | L3 p13 | « f(λP + X) = … (XQ' − 2Q') » | « f(λP + Q) = … (XQ' − 2Q) » | f(P) = XP' − 2P
ERREUR | R153 | exemples/III.tex | L3 p14 | « (x,y,z) = 2x + y − z » | « (x,y,z) ↦ 2x + y − z » | même forme que l'exemple suivant
ERREUR | R170 | preuves/III.tex | L3 p17 | « f(x) = 0_E » et « 0_E = f(x) » | « 0_F » | f va de E dans F
ERREUR | R179 | preuves/III.tex | L3 p16 | « la famille Vect(f(e_{p+1}), …) est libre » ; « ∀i ∈ ⟦1,p⟧, λ_i = 0 » | « la famille (f(e_{p+1}), …) » ; « ∀i ∈ ⟦1,n⟧ » | la conclusion porte sur λ_{p+1}, …, λ_n
ERREUR | R149 | preuves/III.tex | L3 p14 | « Mat_{B_F,B_E}(K) » | « Mat_{B_E,B_F}(f) » | notation de la définition 77 (L3 p19)
ERREUR | R155 | corps/III.tex | L3 p14 | définition d'un groupe réduite à « loi interne associative » | ajouter l'existence d'un neutre et d'un symétrique pour tout élément | la suite de la remarque les utilise
ERREUR | R189 | preuves/III.tex | L3 p25 | « Mat_B(λI_n) est inversible » | « Mat_B(h_λ) = λI_n est inversible » | ligne précédente

(Coquille d'orthographe « si f est g » de L3 p14 écrite « si f et g ».)

## Figures à extraire
FIGURE FAITE (TikZ) | corps/III.tex | R192 | III.C.2 | après la remarque qui suit la définition « Projecteur » | L4 p21 | projection sur F parallèlement à G
FIGURE FAITE (TikZ) | corps/III.tex | R200 | III.C.3 | après la définition « Symétrie vectorielle » | L4 p22 (autre version : L3 p24) | symétrie par rapport à F parallèlement à G

## Points à vérifier par le contrôle
- R149 : le point dim ℒ(E,F) = dim E × dim F (L3 p14) est placé ici avec son idée de preuve ; vérifier qu'il n'est pas répété en partie IV.
- R189 : la seule preuve des sources (L3 p25) suppose E de dimension finie ; l'énoncé reste général.
- Matrices en base adaptée des projecteurs et symétries, trace et rang (L3 p23-25, L4 p20-22) : non reprises ici, parties IV.C et VI.

## Exercices sans correction écartés
- R157 (L4 p.13) : (f-2id)(f-3id)=0 : inverse.
- R163 (L3 p.15) : noyau et injectivité.
- R164 (L4 p.12) : injective non surjective.
- R177 (L3 p.16) : rang de deux endomorphismes.
- R187 (L3 p.17) : suites récurrentes d'ordre 3.
- R190 (L3 p.22) : endomorphismes avec (x,h(x)) liée.
- R196 (L3 p.23) : projecteur du plan.
- R198 (L4 p.21) : projecteur sur une droite du plan.
- R205 (L3 p.24) : symétrie, matrice 3x3.
- R206 (L4 p.22) : reconnaître une symétrie.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R180 (L4 p.14) : noyau d'une forme linéaire non nulle.
- R197 (L3 p.23) : projecteurs associés.

## Hors programme
- Notions marquées (exclues noir sur blanc par un programme, ou qui en découlent) : R155.

## Ajouts de L6 (R351 à R354)

- Changements de notation (III.C.4) : E_i → F_i, u_i → f_i, u → f, espace d'arrivée F → G, famille indexée par ⟦1, m⟧ au lieu de I.

ERREUR | R353 | preuves/III.tex | L6 p28 | « f = ∑_{i=1}^{p} f_i ∘ p_i » (source : u = ∑_{i=1}^p u_i ∘ p_i) | « f = ∑_{i=1}^{m} f_i ∘ p_i » | l'analyse, p27, somme sur tout I
