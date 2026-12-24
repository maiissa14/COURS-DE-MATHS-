# Notations du chapitre

Le nom d'un sous-espace vectoriel seul et l'indice p changent selon la partie : chaque changement est annoncé dans le cours (« Dans la suite, on note… »), voir decisions.md.

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base (ℝ ou ℂ) | 𝕂 | K |
| global | espace vectoriel ambiant ou de départ | E | E_p, E_n, espace noté V |
| global | ensemble d'indices | I | K (ensemble d'entiers, L7:p61) ; J pour une partie de I |
| global | ensemble de départ de fonctions | X (dans 𝓕(X, 𝕂)) | A, I |
| global | vecteurs de E | x, y, z | u, v, w (L7, L8) ; vecteurs fléchés |
| global | vecteur nul de E | 0_E | 0 |
| global | scalaires, coefficients d'une combinaison linéaire | λ, μ, λ_i | α, β, a_i |
| global | famille finie quelconque de vecteurs | (v_1, …, v_p) | (x_1, …, x_n), (u_1, …, u_n), (a_1, …, a_n) |
| global | coordonnées d'un vecteur dans une base, composantes dans 𝕂^n | x_1, …, x_n | α_i, λ_i |
| global | base de l'espace de départ | 𝓑 = (e_1, …, e_n) | 𝓔, base (e) |
| global | deuxième base de l'espace de départ (nouvelle base) | 𝓑' = (e'_1, …, e'_n) | (ε_i), 𝓑_1, 𝓑_2 |
| global | base de l'espace d'arrivée | 𝓒 = (f_1, …, f_n) | 𝓑', 𝓕, 𝓑_F |
| global | deuxième base de l'espace d'arrivée | 𝓒' | 𝓑'_F, 𝓕' |
| global | famille génératrice | 𝓖 | G |
| global | famille libre | 𝓛 | L |
| parties I à VI | famille quelconque de vecteurs (nom global) | 𝓕 | 𝓐, 𝓕 |
| parties VIII et IX | famille quelconque de vecteurs (nom global) | 𝓕 | 𝓐 |
| global | ensemble des fonctions de X dans 𝕂 | 𝓕(X, 𝕂) | 𝕂^X, F(X, 𝕂) |
| global | suites à valeurs dans 𝕂 | 𝕂^ℕ | S |
| global | polynômes, polynômes de degré au plus n | 𝕂[X], 𝕂_n[X] | E_n |
| global | sous-espace engendré | Vect | ⟨ ⟩, Vec |
| parties I à IV et VII.A | sous-espace vectoriel seul | F | G, H, A |
| parties V, VI, VII.B, VIII, IX | sous-espace vectoriel seul | F_1 | F, A, G |
| global | deux sous-espaces vectoriels | F_1, F_2 | F, G ; E_1, E_2 |
| global | plusieurs sous-espaces vectoriels | F_1, …, F_m | E_1, …, E_p |
| parties V, VI, VII.B, VIII, IX | espace d'arrivée d'une application linéaire | F | E', E_n |
| global | troisième espace vectoriel (composition) | G | H |
| II.D, V.C.4, V.C.5 et V.D.3 | composantes de x selon F_1 et F_2 | x = y + z | x = x_1 + x_2, x = f + g, w = u + v |
| global | somme directe de sous-espaces | F_1 ⊕ F_2 | |
| global | dimension | dim E | dim_𝕂 E |
| parties I à VII | dimension de E | n | p, d |
| parties VIII et IX | dimension de E (nombre de colonnes) | p | n |
| parties VIII et IX | dimension de F (nombre de lignes) | n | p, m |
| global | applications linéaires | u, v, w | f, g, h (L3, L6, L7, L8, L11, L15) ; a, b (L12) ; φ, ψ, T |
| global | fonctions numériques | f, g, h | |
| global | espace des applications linéaires, des endomorphismes | 𝓛(E, F), 𝓛(E) | L(E, F), L(E) |
| global | identité de E | id_E | Id_E, id |
| global | noyau, image | Ker u, Im u | ker, im |
| global | rang | rg | Rg |
| global | groupe linéaire | GL(E), GL_n(𝕂) | 𝓖𝓛(E), 𝓖𝓛_n(𝕂) |
| global | puissance d'un endomorphisme ou d'une matrice | u^k, A^k | u^n, f^p |
| global | indice de nilpotence | q | p, r |
| V.C.4, V.C.5, V.D.3, VIII.A.6, IX.B.2 et IX.D | projecteur | p | π, q, f |
| global | symétrie | s | σ |
| global | homothétie de rapport λ | λ id_E | h_λ |
| global | rotation du plan d'angle θ | r_θ | Rot_θ, f |
| global | forme linéaire | φ, ψ | ℓ, f, λ_i |
| global | formes linéaires coordonnées de la base 𝓑 | e_i^* | φ_i, λ_i |
| global | dual de E | E^* | 𝓛(E, 𝕂) |
| global | hyperplan | H | H_i |
| global | droite vectorielle, vecteur directeur | D = Vect(a) = 𝕂a | 𝕂u, Ku |
| global | nombre d'hyperplans ou d'équations | m | p |
| partie VII | sous-espaces affines | 𝓥, 𝓦 | 𝓕, 𝓖 (réservés aux familles) |
| partie VII | point de passage d'un sous-espace affine | a | A, x_0 |
| partie VII | translation de vecteur a | t_a | τ_a, T |
| partie VII | ensemble des solutions de l'équation u(x) = b | 𝓢_b | 𝓕_b |
| global | second membre d'une équation linéaire | b | y_0, y |
| global | solution particulière | x_0 (vecteur), X_0 (colonne) | a |
| global | matrices | A, B, M | U, C, D |
| global | ensemble de matrices | 𝓜_{n,p}(𝕂), 𝓜_n(𝕂) | M_{n,p}(K), M_n(𝕂) |
| global | colonnes, lignes d'une matrice | C_j, L_i | v_j, w_i |
| global | matrices colonnes des coordonnées | colonne X de x, colonne Y de y | |
| global | matrice identité, matrice nulle | I_n, 0 | I, O |
| global | matrices symétriques, antisymétriques | 𝓢_n(𝕂), 𝓐_n(𝕂) | S_n, A_n |
| global | matrice d'un vecteur ou d'une famille dans 𝓑 | Mat_𝓑(x), Mat_𝓑(v_1, …, v_p) | M_𝓔(x) |
| global | matrice d'une application linéaire | Mat_{𝓑,𝓒}(u) (départ, arrivée) | M_{𝓔,𝓕}(a) |
| global | matrice d'un endomorphisme | Mat_𝓑(u) | Mat_{𝓑,𝓑}(u) |
| global | application linéaire canoniquement associée à A | Â (A surmonté d'un chapeau) | φ_A, u_A, f, a |
| global | transposée | A^⊤ | ᵗA, A^T |
| global | matrice de passage de 𝓑 à 𝓑' | P_{𝓑→𝓑'}, en abrégé P | P_{𝓑,𝓑'}, P_𝓑^{𝓑'}, Pass(𝓑, 𝓑') |
| global | matrice de passage dans l'espace d'arrivée | Q | |
| global | matrice de rang r de référence | J_r | |
| global | trace | tr | Tr |
| IX.D | sous-espace propre associé à λ | E_λ(u), E_λ(A) | |
| IX.D | spectre | Sp(u), Sp(A) | sp |
| V.C.6 et IX.D | polynôme évalué en u | P(u) | P(f) |
| VIII.A.6, IX.B.2 et IX.D | dimensions de deux blocs supplémentaires | n_1, n_2 | p, q, m, n |
