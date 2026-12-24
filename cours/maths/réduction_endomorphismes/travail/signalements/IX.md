# Signalements : partie IX (R346 à R442)

## Erreurs et incohérences des sources (recopiées telles quelles)

ERREUR | R353 | corps/IX.tex | L10 p.2 | « dont on note u_A l'endomorphisme canoniquement » (φ_A dans la source) | « dont on note u_A l'endomorphisme canoniquement associé » | la phrase suivante dit « canoniquement associé à A^T »
ERREUR | R373 | corps/IX.tex | L10 p.19 | « morphisme de groupes de (O_n(ℝ),×) sur (ℝ*,×) » | « de (O_n(ℝ),×) dans (ℝ*,×) » | det ne prend que les valeurs ±1 sur O_n(ℝ) (L10 p.4)
ERREUR | R411 | preuves/IX.tex | L10 p.22 | « donc (x ∣ (u*∘u)(y) − y) = 0, ce qui prouve (x ∣ (u*∘u)(y) − y) = 0 puis (u*∘u)(y) = y » | supprimer la répétition : « donc (x ∣ (u*∘u)(y) − y) = 0 pour tout x, ce qui prouve (u*∘u)(y) = y » | la même égalité est écrite deux fois
ERREUR | R422 | preuves/IX.tex | L10 p.23 | « Soit M = (a c ; b d) ∈ O_2(ℝ) » puis « A = … » | « Soit A = (a c ; b d) ∈ O_2(ℝ) » | la suite de la preuve et l'énoncé nomment la matrice A
ERREUR | R436 | preuves/IX.tex | L10 p.25 | « La matrice Mat_B(u) est alors une matrice de O_2(ℝ) » et « Mat_B(u) est de la forme R(θ) » | Mat_B(u_Π) aux deux endroits | 𝓑 est une base orthonormée du plan Π et l'induit u_Π vient d'être introduit
ERREUR | R438 | preuves/IX.tex | L10 p.25 | « (p,q,ℓ) = 1,2,0) » | « (p,q,ℓ) = (1,2,0) » | parenthèse ouvrante manquante

## Énoncés complétés ou réorganisés
- Cadre de la partie (L10 p.1) : E euclidien, n ≥ 1, F et G sous-espaces (decisions.md §7).
- R346 (L9 p.25) : mis sous forme de propriété (u trigonalisable ⟹ base orthonormée de trigonalisation triangulaire supérieure), d'après la dernière phrase de l'exemple 39.
- R347 (L10 p.1) : ajout de a = Σ φ(e_i) e_i dans l'énoncé (tiré de la preuve).
- R405 (L10 p.11) : définition et caractérisation spectrale séparées (la seconde vient de R404).
- R411 (L10 p.12) : base orthonormée fixée avant les cinq assertions.
- R416, preuve (L10 p.23) : ajout de « Soit 𝓑 une base orthonormée de E » (nécessaire, contexte des propositions 26 et 28).
- R419, preuve (L10 p.23) : ajout de « Notons F le sous-espace… ».
- R421 (L10 p.13) : conclusion « s est une symétrie orthogonale » placée en tête de l'exemple.
- R441 (L10 p.17) : « une telle isométrie » remplacé par la référence explicite à la forme matricielle de R438.
- R395 : version « matrice symétrique réelle » ajoutée sans mention HP (étiquette R395m), déduite par R384 (decisions.md).
- Étiquettes supplémentaires : R395m, R405s, R423m, R428m (énoncés scindés pour placer la mention HP ou séparer définition et propriété).

## Changements de notation
- P redevient une matrice de passage orthogonale (annoncé).
- φ_A → u_A (R353) ; u' → u_{G^⊥} (R397) ; ũ → u_Π (R436) ; isomorphisme φ → Ψ (R425).
- 𝓒 = (f_i) → 𝓑' = (e_i') (R346) ; produit mixte [x_1,…,x_n] ; vecteurs propres Y_1, Y_2, Y_3 (R400) ; base canonique ε_i (R408) ; x, Ax → Y, AY (R405).
- Polynômes P_1,…,P_r → P_1,…,P_m, annoncé (R393) ; indice de sommation k → i ; la matrice (cos θ sin θ ; sin θ −cos θ) n'est plus nommée S(θ) (R436).
- Tailles de blocs p, q, nombre ℓ de blocs de rotation, droite Δ et plan Π (annoncés).

## Contradictions
- Aucune nouvelle dans la partie IX. « Positive / directe » et « autoadjoint / symétrique » : les deux vocabulaires donnés.

## À vérifier
- Renvois vers d'autres parties : \ref{e:R67}, \ref{e:R137}, \ref{e:R318} (étiquettes non vérifiées, fichiers des autres parties non ouverts).
- L10 p.9 : la « Remarque » (symétrie = condition suffisante de diagonalisabilité) et l'« Attention » (matrice complexe symétrique (i 1 ; 1 −i) non diagonalisable) n'ont pas de ligne dans la partie IX : non retranscrites ici, à vérifier dans IV.C.3.
- Au programme PT (section B, d) mais sans ligne dans la partie IX : orientation d'une droite ou d'un plan, rotation d'axe orienté et d'angle donnés, détermination de l'axe et de l'angle d'une rotation.
- attendus.tex : parenthèse isolée de l'extraction du PDF retirée après « A = PDP^{-1} » ; l'extrait « A - Structure préhilbertienne (rappels) » n'est pas recopié (autre section).

## Figures
- Aucune figure à extraire (L10 p.1 : médaillon décoratif, non reproduit).

## Exercices sans correction
- Aucun parmi les lignes de la partie.
