# Notations du chapitre

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base | 𝕂 (ℝ ou ℂ) | K |
| global | espace vectoriel ambiant | E |  |
| global | vecteur nul de E | 0_E |  |
| global | vecteurs quelconques | x, y, z | u, v, w (L4) |
| global | scalaires | λ, μ, α |  |
| global | coordonnées d'un vecteur dans une base | x_1, …, x_n | λ_i (L3) |
| global | vecteurs numérotés : famille finie, ou composantes u_i ∈ F_i d'une somme | u_1, u_2, … | x_i (L1, L3), f_i (L5) |
| global | base de E et ses vecteurs | ℬ = (e_1, …, e_n) | B |
| global | seconde base de E | ℬ' = (e'_1, …, e'_n) | B' |
| global | base du sous-espace F_i | ℬ_i | B_i |
| global | sous-espace engendré | Vect(u_1, …, u_k) |  |
| global | dimension | dim(E) |  |
| global | rang | rg |  |
| global | noyau, image | Ker, Im | ker |
| global | application linéaire ou endomorphisme | f | u (L1, L2), g (L5) |
| global | seconde application linéaire | g | φ, ψ (L4) |
| global | ensembles d'applications linéaires | ℒ(E,F), ℒ(E) |  |
| global | automorphismes, matrices inversibles | GL(E), GL_n(𝕂) |  |
| global | identité | id_E |  |
| global | matrices de taille n × p, carrées | ℳ_{n,p}(𝕂), ℳ_n(𝕂) | M_{n,p}(K) |
| global | matrices élémentaires | E_{i,j} | E_ij |
| global | matrice identité, matrice nulle | I_n, 0_n | O_n (L2) |
| global | matrice d'un vecteur, d'un endomorphisme | Mat_ℬ(x), Mat_ℬ(f) |  |
| global | transposée | A^⊤ | M^>, A^T |
| global | matrices symétriques, antisymétriques | 𝒮_n(𝕂), 𝒜_n(𝕂) | S_n, A_n |
| global | trace | tr | Tr |
| global | intervalle d'entiers | ⟦1, n⟧ |  |
| global | somme directe | ⊕ |  |
| I | dimension de E | n |  |
| I | sous-espaces vectoriels | F, G |  |
| II | dimension de E | n |  |
| II | deux sous-espaces vectoriels | F, G |  |
| II | nombre de sous-espaces ou d'espaces | m | n (L4, L5), p (L3) |
| II | sous-espaces d'une somme | F_1, …, F_m |  |
| II | espaces d'un produit | E_1, …, E_m | E_1, …, E_n |
| II | application somme, de F_1 × … × F_m dans la somme | Φ |  |
| II | ensembles d'indices d'une famille finie | I, J, I_1, I_2 |  |
| II | nombre de paquets d'indices | r | p (L6) |
| III.A | espace d'arrivée | F |  |
| III.A | troisième espace | G |  |
| III.A | sous-espace de F (image réciproque) | W | G (L4) |
| III.B | dimension de E | n | p (L4) |
| III.B | espace d'arrivée | F |  |
| III.B | troisième espace | G |  |
| III.B | dimension du noyau | p |  |
| III.B | vecteurs de F, images imposées | v_1, …, v_n | v_1, …, v_p (L4) |
| III.B | supplémentaire du noyau | S | G (L4) |
| III.C | sous-espaces supplémentaires | F, G |  |
| III.C | composantes d'un vecteur dans E = F ⊕ G | x_F, x_G | y, z (L3), u_1, u_2 (L4) |
| III.C | homothétie de rapport λ | h_λ | h |
| III.C | projecteur | p |  |
| III.C | symétrie | s |  |
| III.C | sous-espaces d'une décomposition (III.C.4) | F_1, …, F_m | E_i (L6) |
| III.C | projecteurs associés à une décomposition | p_1, …, p_m |  |
| III.C | applications linéaires imposées sur les F_i | f_1, …, f_m | u_i (L6) |
| IV.A | dimension de E (colonnes) | p |  |
| IV.A | dimension de F (lignes) | n |  |
| IV.A | espace d'arrivée | F |  |
| IV.A | base de F | 𝒞 = (v_1, …, v_n) | B_F, B' (L4) |
| IV.A | colonnes des coordonnées de x et de f(x) | X, Y |  |
| IV.A | application canoniquement associée à A | f_A | u (L5) |
| IV.A | matrices | A, B | M (L3) |
| IV.B | dimension de E | n |  |
| IV.B | espace d'arrivée | F |  |
| IV.B | bases de F | 𝒞, 𝒞' |  |
| IV.B | matrices de passage | P = P_{ℬ,ℬ'}, Q = P_{𝒞,𝒞'} | P_{B→B'} |
| IV.B | coordonnées dans les deux bases | X, X' |  |
| IV.B | matrices de f dans les deux bases | A, A' | M, M' (L3) ; A, B (L4) |
| IV.C | dimension de E | n |  |
| IV.C | sous-espaces supplémentaires | F, G |  |
| IV.C | dimension de F | d | k (L4) |
| IV.C | projecteur | p |  |
| IV.C | symétrie | s |  |
| IV.D | taille des matrices et des blocs | n, p |  |
| IV.D | nombre de lignes et de colonnes de blocs | m, ℓ | n, p (L6) |
| IV.D | nombre de colonnes de blocs du second facteur | q |  |
| IV.D | matrices ou blocs | A, B, C, D |  |
| IV.D | blocs indexés | A_{i,j}, B_{i,j} |  |
| IV.D | blocs diagonaux | A_1, …, A_m | A_1, …, A_n (L6) |
| IV.D | matrice diagonale par blocs | Diag(A_1, …, A_m) |  |
| IV.D | matrice d'une transvection par blocs | T |  |
| IV.D | matrice à r coefficients 1 sur la diagonale | J_r |  |
| V | dimension de E | n |  |
| V | sous-espace stable | F |  |
| V | supplémentaire de F | G |  |
| V | dimension de F | p |  |
| V | endomorphisme induit sur F | f_F | u_F (L2), f_∣F (L3), f (L5) |
| V | restriction de f à F, à valeurs dans E | f_∣F | u_∣F (L2) |
| V | blocs | A, B, C | D (L4) |
| V | sous-espaces stables d'une somme directe | F_1, …, F_m |  |
| V | dimensions de ces sous-espaces | p_1, …, p_m |  |
| V | blocs diagonaux | A_1, …, A_m |  |
| V | bloc inférieur gauche | D | B (L6) |
| V | projection sur G parallèlement à F | q | p (L6) |
| V | sous-espace cyclique engendré par x | E_x |  |
| VI.A | taille des matrices | n, p |  |
| VI.A | matrices | A, B, C |  |
| VI.A | matrice inversible de la similitude | P |  |
| VI.B | dimension de E | n |  |
| VI.B | projecteur | p |  |
| VI.B | symétrie | s |  |
| VI.B | dimension de F | d | k (L4) |
| VII | dimension de E | n |  |
| VII | nombre d'hyperplans | p |  |
| VII | hyperplans | H, H_1, …, H_p | F (L4, L5) |
| VII | sous-espace décrit par des équations | F |  |
| VII | droite supplémentaire | D |  |
| VII | forme linéaire | φ | ϕ, f |
| VII | coefficients d'une équation d'hyperplan | a_1, …, a_n |  |
| VII | coefficients d'une seconde équation | b_1, …, b_n |  |
| VIII | dimension de E | n |  |
| VIII | indice de nilpotence | p |  |
| VIII | polynômes | P, Q, R |  |
| VIII | coefficients d'un polynôme | a_k, b_k |  |
| VIII | famille de polynômes deux à deux premiers entre eux | P_1, …, P_r |  |
| VIII | polynômes de la relation de Bézout | U_1, U_2 |  |
| VIII | polynômes en f, en A | 𝕂[f], 𝕂[A] | 𝕂[u] (L6) |
| VIII | polynôme minimal | π_f, π_A | π_u (L6) |
| VIII | degré du polynôme minimal, dimension de E_x | d |  |
| VIII | sous-espace cyclique engendré par x | E_x |  |
| VIII | matrice carrée | A |  |
| VIII | endomorphisme de décalage des suites | T |  |
| VIII | dérivation | D |  |

Dans les exemples, les polynômes sont notés P, Q et les matrices des exercices gardent la lettre de leur source quand elle ne crée pas de confusion.
