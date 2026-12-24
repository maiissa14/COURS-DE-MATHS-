# Notations : Réduction des endomorphismes

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base (ℝ ou ℂ) | 𝕂 | K ; L1 ajoute ℚ, L6 et L7 un corps quelconque |
| global | espace vectoriel | E | |
| global | dimension de E, taille des matrices | n | p (L3, puissances) |
| global | endomorphisme étudié | u | f (L1, L5, L6, L7), h, g dans les exemples |
| global | second endomorphisme | v | g (L1, L8) ; w = troisième (preuve de L2 p.9) |
| global | vecteur de E | x | u (L5), v (L7) |
| global | valeur propre | λ, λ_i | k, α (L3, L6) |
| global | seconde valeur propre | μ | β (L8, méthode 3.8) |
| global | matrice étudiée | A | M (L2, L4) |
| global | indéterminée | X | |
| global | colonne, vecteur propre d'une matrice | Y, Y_i | X, X_i, v_i : X est réservé à l'indéterminée |
| global | base de E | 𝓑 | B, B_λ |
| global | vecteurs d'une base | e_i | |
| global | base canonique de 𝕂^n (colonnes) | ε_i | Y_i (L6, L7) |
| global | sous-espace propre | E_λ(u), E_λ(A) | E_λ, V_λ |
| global | spectre | Sp(u), Sp(A) | sp(f), sp_K(f) |
| global | polynôme caractéristique | χ_u, χ_A | χ_f ; toujours det(X I_n − A), voir C1 |
| global | multiplicité d'une valeur propre | m_λ(u), m_λ(A), et m_i pour λ_i | m(λ), m_λ, n_i |
| global | nombre de valeurs propres distinctes | r | p (L3, L8), k (L5) |
| global | sous-espaces de E | F, G, F_1, …, F_r | E_1, …, E_r (L7) |
| global | matrice de u dans la base 𝓑 | Mat_𝓑(u) | Mat_B(u) |
| global | identité de E | id_E | |
| global | trace et déterminant | tr, det | Tr |
| global | transposée | A^⊤ | A^T |
| global | endomorphisme induit sur F | u_F | f restreint à F |
| global | ensembles de matrices | 𝓜_n(𝕂), GL_n(𝕂) | M_n(K) |
| global | matrice diagonale semblable à A | D | |
| global | matrice triangulaire semblable à A | T | |
| global | exposant, puissance | k | n, p (L3, L4) |
| parties I à VI | matrice de passage (inversible) | P | |
| rappels sur les polynômes (III.D.1), matrice compagnon (III.C.2) | polynôme quelconque | P | changement local à annoncer ; pas de matrice de passage dans ces points |
| exemples dans 𝕂[X] (II.B) | polynôme, vecteur de l'espace | P, Q | changement local à annoncer |
| projecteurs et symétries (II.B.4, IV.C.1) | projecteur | p | |
| projecteurs et symétries (II.B.4, IV.C.1) | symétrie | s | r (L7, « réflexion ») |
| projecteurs et symétries (II.B.4, IV.C.1) | homothétie de rapport λ | h_λ | h de rapport k |
| projecteurs et symétries (II.B.4, IV.C.1) | dimension de F | dim F | r (L5), m (L3) : r est déjà le nombre de valeurs propres |
| dérivation (II.B.1) | endomorphisme de dérivation | φ | d, D, ϕ, ψ |
| puissances (VI.A.2) et nilpotents (V.C) | matrice nilpotente | N | |
| nilpotents (V.C) | indice de nilpotence | p | |
| suites (VI.B) | suite récurrente | (w_n) | (u_n) : u est l'endomorphisme |
| suites (VI.B) | colonne associée à la suite | Y_n | X_n |
| suites (VI.B) | ordre de la récurrence | p | |
| systèmes différentiels (VI.C) | fonction inconnue à valeurs colonnes | Y(t) | X(t) |
| systèmes différentiels (VI.C) | inconnue après changement de base | Z(t) = P^(−1) Y(t) | Y(t) (L4) |
| parties VII et VIII | polynômes quelconques | P, Q | |
| parties VII et VIII | reste de division euclidienne | R | |
| parties VII et VIII | polynômes de Bézout | U, V | A, B (L2) : A est une matrice |
| parties VII et VIII | matrice de passage (annoncer le changement) | S | P, Q (L2), B (L1) : P est ici un polynôme |
| parties VII et VIII | polynôme minimal | π_u, π_A | μ_f, μ_A (L1) |
| parties VII et VIII | degré du polynôme minimal | d | |
| parties VII et VIII | exposant de X − λ_i dans π_u | d_i | k_i (L1) |
| parties VII et VIII | algèbre des polynômes en u | 𝕂[u], 𝕂[A] | 𝕂[M] |
| sous-espaces caractéristiques (VIII.C, VIII.E) | sous-espace caractéristique | F_λ(u), F_i pour λ_i | F_λ |
| commutant (VIII.D.3) | commutant de u | 𝒞(u) | |
| commutant (VIII.D.3) | isomorphisme de restriction | Φ | φ (L2) |
| racines carrées (VIII.D.2) | matrice inconnue | V | |
| Dunford (VIII.E) | partie diagonalisable | δ | d (L2) |
| Dunford (VIII.E) | partie nilpotente | ν | n (L2) : n est la dimension |
| Dunford (VIII.E) | projecteur sur F_i | p_i | |
| décalage des suites (II.B.1, II.C.2) | endomorphisme de décalage | τ | T (L9) : T est la matrice triangulaire |
| trigonalisation en dimension n (V.B.3) | bloc de taille n − 1 | A' | A (L9) |
| rang majoré (III.D.4) | majorant du rang | q | r (L9) : r est le nombre de valeurs propres |
| espaces euclidiens (IX) | produit scalaire de x et y | (x ∣ y) | |
| espaces euclidiens (IX) | norme et distance associées | ‖x‖, d(x, y) | d (L10) |
| espaces euclidiens (IX) | orthogonal de F | F^⊥ | |
| espaces euclidiens (IX) | adjoint de u | u* | |
| espaces euclidiens (IX) | forme linéaire, vecteur qui la représente | φ, a | |
| espaces euclidiens (IX) | matrice de passage orthogonale (P redevient une matrice : l'annoncer) | P | |
| espaces euclidiens (IX) | autre base orthonormée, base directe de référence | 𝓑', 𝓑_0 | 𝓒 (L9) |
| espaces euclidiens (IX) | groupes de matrices | O_n(ℝ), SO_n(ℝ) | O(n) |
| espaces euclidiens (IX) | groupes d'endomorphismes | O(E), SO(E) | |
| espaces euclidiens (IX) | matrice de rotation d'angle θ | R(θ) | |
| espaces euclidiens (IX) | matrices symétriques, positives, définies positives | S_n(ℝ), S_n^+(ℝ), S_n^{++}(ℝ) | |
| espaces euclidiens (IX) | endomorphismes autoadjoints, positifs, définis positifs | S(E), S^+(E), S^{++}(E) | |
| projecteurs et symétries (IX.C.2, IX.D.3) | projecteur orthogonal, symétrie orthogonale | p, s | |
| produit mixte (IX.B.4) | vecteurs et produit mixte | [x_1, …, x_n] | [u_1, …, u_n] (L10) : u est l'endomorphisme |
| dimension 2 (IX.E.1) | complexes de module 1 et isomorphisme avec SO_2(ℝ) | 𝕌, Ψ | φ (L10) : φ est une forme linéaire |
| réduction des isométries (IX.F) | tailles des blocs I et −I | p, q | |
| réduction des isométries (IX.F) | nombre de blocs de rotation | ℓ | r (L10) : r est le nombre de valeurs propres |
| réduction des isométries (IX.F) | droite et plan stables | Δ, Π | D, P (L10) : ce sont des matrices |
