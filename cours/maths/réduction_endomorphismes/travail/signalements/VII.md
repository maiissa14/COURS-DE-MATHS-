# Signalements : partie VII

## Erreurs et incohérences

ERREUR | R204 | preuves/VII.tex | L2 p.3 | « ∃(U,V) ∈ 𝕂[X] » (noté (A,B) dans la source) | « ∃(U,V) ∈ 𝕂[X]² » | un couple de polynômes appartient à 𝕂[X]²
ERREUR | R211 | preuves/VII.tex | L2 p.3 | « ∃(Q,R) ∈ 𝕂[X] » (deuxième preuve) | « ∃(Q,R) ∈ 𝕂[X]² » | même glissement que R204
ERREUR | R217 | preuves/VII.tex | L2 p.4 | « ∃(Q,R) ∈ 𝕂[X] » | « ∃(Q,R) ∈ 𝕂[X]² » | même glissement que R204
ERREUR | R205 | preuves/VII.tex | L1 p.8 | « Soit x est vecteur propre » | « Soit x un vecteur propre » | faute de rédaction
ERREUR | R220 | preuves/VII.tex | L2 p.6 | deuxième preuve : « π_u | (X−λ_1)^{m_1}×⋯×(X−λ_r)^{m_r} » sans hypothèse | supposer χ_u scindé (déjà ajouté dans le titre de la preuve, decisions.md §5) | cette écriture n'est justifiée que si χ_u est scindé
ERREUR | R333 | preuves/VII.tex | L9 p.34 | « ((u−λ_1 id_E)∘⋯∘(u−λ_n id_E))(u) = 0 » | « (u−λ_1 id_E)∘⋯∘(u−λ_n id_E) = 0 » | le membre de gauche est déjà un endomorphisme, et la ligne conclut χ_u(u) = 0

## Contradictions et conventions

- C1 (signe) : R209, R210, R224 : calculs de det(A − XI_n) gardés tels quels, puis χ_A = (−1)^n det(A − XI_n). R221 : le « ± » de L1 p.11 est supprimé (χ_A = det(XI_n − A)). R208, première preuve : le « ± » de la source est conservé (compatible avec les deux conventions).
- C6 (R211) : énoncé pour tout u (L1) ; remarque sur l'hypothèse « u non nul » de L2.

## Énoncés complétés

- R187 (L1 p.1, L2 p.1) : cadre (E, u, A, P) explicité.
- R198 (L2 p.2) : E de dimension finie et base 𝓑 explicités pour « M représente u ».
- R203 (L2 p.3) : « de degré au plus n² » ajouté à l'énoncé (remarque qui suit la preuve).
- R208, R211, R212, R219, R220 (L1 p.8-11, L2 p.3-6) : E de dimension finie (contexte des sources).
- R211 : π_u est lui-même annulateur (L1) ; « non nul » précisé pour les polynômes annulateurs comparés en degré.
- R216 (L2 p.4) : conclusion écrite π_A = π_B.
- R217 (L2 p.4) : « u non nul » ajouté (la preuve commence par « pour u non nul » ; 7.9 de L2 le suppose).
- R218 (L2 p.4) : E de dimension finie, F ≠ {0_E} (decisions.md §5).
- R221 (L1 p.11) : λ_i deux à deux distincts, m_i ≥ 1 (déjà dans L1), quantificateur sur i.

## Changements de notation

- f → u ; μ_f, μ_A → π_u, π_A ; matrice de passage S (annoncé dans l'introduction de la partie).
- Bézout : (A,B) → (U,V) ; pgcd D → Δ (D est la matrice diagonale).
- Quotient de la division euclidienne B → H (R213, R211 première preuve, R220 première preuve).
- M → A ; matrice de l'induit notée A_F ; dimension de F dans les preuves de R208 : q (au lieu de p).
- Preuves de R208 : vecteurs v_k → b_k ; coefficients λ_k → a_k ; R203 et R217 : λ_k → a_k.
- R195 : f, g → v, w. R188 : K_n[u] → 𝕂_k[u]. R223 : matrices nommées A_1, A_2, A_3.
- R332 : vecteurs propres X_0, X_1, X_2 → Y_0, Y_1, Y_2 (X est réservé à l'indéterminée).

## Preuves ajoutées (relance R331 à R334)

- R333 : troisième preuve du théorème R208 (trigonalisation) ; la « autre démonstration » de L9 p.34 reprend l'idée de la preuve déjà rédigée et n'est pas répétée.
- R334 : troisième preuve du théorème R220 (argument différent de la réciproque de L1), valable en dimension quelconque dès que π_u existe.

## Renvois vers d'autres parties

- R171 renvoie à `\ref{e:R170}` (énoncé rédigé hors partie VII) : vérifier que l'étiquette existe ; il est cité comme « résultat ».
- R208 : la divisibilité χ_{u_F} | χ_u (III.D.3) est citée sans numéro (étiquette inconnue).

## Figures, exercices écartés, passages illisibles

Aucun.
