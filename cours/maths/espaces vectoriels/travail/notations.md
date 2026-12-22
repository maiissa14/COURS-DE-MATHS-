# Notations : espaces vectoriels

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires (ℝ ou ℂ) | 𝕂 | IK, K, $ (L3) |
| global | espace vectoriel de travail (espace de départ d'une application linéaire) | E | aucune |
| global | vecteur nul de E | 0_E (ou 0 sans ambiguïté) | 0 |
| global | vecteurs quelconques | x, y, z | u, v, w (L3, L4) ; a (L1, droite vectorielle) |
| global | scalaires quelconques | λ, μ | ω (L3, police dégradée), a, b (L4) |
| global | vecteurs d'une famille finie | (x_1, …, x_p) ou (x_i)_{i∈I} | v_i (L3), u_i (L4, L7), e_i hors base (L6 ex. 4) |
| global | coefficients d'une combinaison linéaire ; coordonnées | (λ_1, …, λ_p) ; seconde écriture (μ_1, …, μ_p) | a_i (L4), x_i (L2, L4, L7 pour les coordonnées), α_i et β_i (L3) |
| global | ensemble fini d'indices | I | aucune |
| global | base de E | 𝓑 = (e_1, …, e_n) | (v_i) (L3), (x_i) (L2), B (L1, L4) |
| global | matrices élémentaires | E_{i,j} | M_1, …, M_4 (L3, cas 2 × 2) |
| global | sous-espace engendré | Vect(x_1, …, x_p) | aucune |
| global | dimension ; rang | dim E ; rg | Rg (L7) |
| global | ensembles de matrices | 𝓜_{n,p}(𝕂), 𝓜_n(𝕂), 𝓢_n(𝕂), 𝓐_n(𝕂) | M_{n,p}, S_n, A_n |
| global | polynômes de degré au plus n | 𝕂_n[X] | IK_n[X] |
| global | applications de Ω dans E | E^Ω (E^ℕ : suites) | 𝓕(X, F) (L2), F(I ; K) (L4) |
| global | ensemble de départ quelconque | Ω | X (L2) |
| global | nombre imaginaire | \mathrm{i} | i |
| parties I à V | sous-espaces vectoriels de E | F, G ; famille (F_i)_{i∈I} | F_1, F_2 (L1), H (L3, L7), E_1, E_2 (L7) |
| parties I à V | nombre de vecteurs d'une famille | p | n (L1, L3, L4), Card |
| parties I à V | dimension de E | n | aucune |
| parties I à V | famille quelconque ou famille libre à compléter | 𝓕 | F (L4), ℒ (L3, L7), L (L4) |
| parties I à V | famille génératrice | 𝓖 | G (L1, L4, L6) |
| parties I à V | famille de vecteurs ajoutés pour compléter | 𝓗 | 𝓕 (L3 p54-55), 𝓖 (L7 p9) |
| parties I à V | partie quelconque de E | 𝓐 | V (L3) |
| parties I à V | base de F ; base de G | (f_1, …, f_p) ; (g_1, …, g_q) | (u_i, v_j), (u_i, w_k) (L3, preuve de Grassmann) |
| partie I.D.2 | produit scalaire de ℝ^n | ⟨x, y⟩ | ⟨u, v⟩ (L3) |
| parties VI à VIII | espaces vectoriels d'arrivée | F ; H (troisième espace) | F, G (L3, L5, L6) |
| parties VI à VIII | applications linéaires | u ; v | f, g (L2, L3, L7), φ, Φ (exemples) |
| parties VI à VIII | sous-espaces supplémentaires de E | E_1, E_2 | F, G (L2, L3), F_1, F_2 (L5) |
| parties VI à VIII | sous-espaces dont on prend l'image directe ; réciproque | E' ; F' | aucune |
| parties VI à VIII | applications linéaires données sur E_1 et E_2 | v_1 ; v_2 | v, w (L5, théorème 27) |
| parties VI à VIII | dimension de E ; dimension de F | n ; m | p (L7, dimension de E) |
| parties VI à VIII | famille des images d'une base | (f_1, …, f_n) | (y_1, …, y_p) (L7) |
| parties VI à VIII | noyau ; image | Ker u ; Im u | Ker(f), Im(f) |
| partie VI.D | second membre ; solution particulière ; ensemble des solutions | b ; x_0 ; 𝓢_b | y_0 (L7), a (L7 p11), F_b (L5) |
| partie VIII.D | supplémentaire du noyau | S | aucune |
| partie VII | projecteurs | p ; q = Id_E − p | f (L2) |
| partie VII | symétrie | s | f (L2) |
| partie VII | exposants des itérés | k, ℓ | p, q (L5) |
| partie IX | matrices | A, B, C, D | aucune |
| partie IX | applications linéaires et leurs composées | u : ℝ^p → ℝ^n ; v : ℝ^q → ℝ^p | f, g (L3) |
| partie IX | colonne des coordonnées ; second membre | X ; Y | aucune |
| partie IX | nombres de lignes et de colonnes | n ; p ; q | aucune |
| partie IX | colonnes d'une matrice | C_1, …, C_p | c_i, v_i (L3) |
| partie IX | angle d'une rotation | θ | ϖ (L3, police dégradée) |
| exemples | fonctions paires ; fonctions impaires | 𝓟 ; 𝓘 | 𝔓, 𝔍 (L2), P, I (L5) |
| exemples | intervalle de ℝ | J | I (L1, L5, L6) |
| exemples | fonctions | f, g, h | aucune |
| exemples | polynômes | P, Q, R | aucune |

## Changements locaux à annoncer dans le cours
- Début de la partie VI : « Dans la suite, F désigne un espace vectoriel d'arrivée ; les sous-espaces supplémentaires de E sont notés E_1 et E_2. » (F et G désignent des sous-espaces dans les parties I à V.)
- Partie VII : p désigne un projecteur ; le nombre de vecteurs n'y est jamais noté p.
- Début de la partie VIII : n = dim E, m = dim F, S = supplémentaire de Ker u.
- Début de la partie IX : p et q sont des nombres de colonnes ; C, D des matrices.
- Exemples : l'intervalle est noté J (I est l'ensemble d'indices) ; l'ensemble des suites étudié en L7 p8 (noté F avec une lettre ronde dans la source) devient un sous-espace F de ℝ^ℕ.
- II.C.1 et suivants : une matrice élémentaire E_{i,j} (deux indices) ne se confond pas avec les sous-espaces E_1, E_2 (un indice).

## Lecture des symboles dégradés par l'extraction
Correspondances déduites du contexte des pages ; aucune formule n'est corrigée dans les sources.
- **L3** : « ! » = ℝ ; « $ » = 𝕂 ; « % » = ℂ ; « & » = ℕ ; « ω » = λ ; « → » = ∈ ; « ↘ » ou « ↑↘ » = → ; « ≃↘ » = ↦ ; « ↑ » = signe moins ; « ↓ » = × ; « ⇒ » en exposant = prime ; « ∃ » = ∩ ; « ¬ » = ∪ ; « ▽ » = ⊕ ; « ∀ » = ⊂ ; « ∞ » = ∀ ; « ℑ » = ∃ ; « ⇔↖ » = ⟺ ; « =↖ » = ⟹ ; « ⇐= » = ≠ ; « ↭ » = ≥ ; « ↫ » = ≤ ; « ⇑ » = ∘ ; « ⇓ » = racine carrée ; « ϱ, ϕ » = α, β ; « ϖ » = θ ; « ς » = π ; « ′ (…) » = ensemble d'applications ; « ′ » seul = famille ; « ⊥ » = 𝓑 ; « ℜ » = 𝓛 ; « ℵ » = 𝓖 ; « ↙ » = fonctions paires ou plan ; « 7 » = fonctions impaires ; « ∈ » = ensemble des suites ou des matrices symétriques ; « ∝ » = droite ; « ̸ » = classe C ; « ↔u | v↗ » = produit scalaire.
- **L1, L5, L6** : « $−→ », « %−→ », « #−→ », « &−→ » = ↦ ; « "= », « != », « #= », « &= », « %= » = ≠ ; « ! », « " » ou « ' » en exposant = prime ; « ! », « " », « # » isolés au-dessus d'un indice = Σ ou grande parenthèse ; IK, IR, IN = 𝕂, ℝ, ℕ.
- **L4** : ∈, ∉, ∀, ∃, λ, ≤, ≥, ≠, ⟺, ⟹, ∪, ∩, ⊕, ∅ ont souvent disparu (espace vide) ; à rétablir seulement quand une autre source ou la phrase « Autrement dit » qui suit donne le sens.
