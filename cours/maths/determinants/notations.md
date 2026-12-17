# Notations : Déterminants

Une lettre par rôle et par contexte ; les variantes des sources sont renommées (colonne 4). « global » recoupe tous les contextes.
Contextes : global ; matrices (parties II, III, IV) ; développement (IV.A) ; matrices élémentaires (III.A, IV.B.2) ; blocs (II.D.2) ;
géométrie (partie I, V.A.4) ; familles (V.A) ; endomorphismes (V.B) ; applications de Mn(K) dans K (II.A, III.A.2, VI.A) ;
exemples (annexe B) ; polynômes (exemples sur R_n[X]) ; groupe symétrique (VI.B) ; Cramer (VI.D.2) ; comatrice (VI.D.1) ;
mineurs et rang (VI.E) ; polynôme caractéristique (VI.F).
Le symbole « barre verticale » est écrit `\mid` dans ce tableau pour ne pas casser les colonnes.

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires (R ou C) | `\K` | IK (L1), 𝕂 |
| global | taille des matrices carrées, dimension de l'espace | `n` | (aucune) |
| global | scalaire | `\lambda`, `\mu` | (aucune) |
| global | intervalle d'entiers | `\intn{1}{n}` | [[1, n]] (L1), {1, …, n} (L2), ¹1, nº (L6) |
| global | ensemble des matrices carrées de taille n | `\mathcal{M}_n(\K)` | (aucune) |
| global | matrice identité, matrice nulle | `I_n`, `0_n` | (aucune) |
| global | groupe linéaire | `GL_n(\K)` | (aucune) |
| global | déterminant (matrice, endomorphisme) | `\det` | Det (L2) |
| global | transposée | `A^{\top}` | A^T (L1, L3, L5), tA (L2, L4) |
| global | base d'un espace vectoriel | `\mathcal{B}`, `\mathcal{B}'` | B (sans calligraphie, L3, L4) |
| global | matrice dans une base | `\mathrm{Mat}_{\mathcal{B}}` | M_B (L2), MatB |
| global | rang | `\mathrm{rg}` | (aucune) |
| matrices | matrices carrées quelconques | `A`, `B` | M (L3 p7, L5), A' (L5 p5, matrice transformée : écrire « la matrice obtenue ») |
| matrices | coefficient d'indice (i, j) | `a_{i,j}` | a_{ij}, a_ij (L2, L5, L6) |
| matrices | colonnes d'une matrice | `C_1, \dots, C_n` | (aucune) |
| matrices | matrice de colonnes C_1, …, C_n | `(C_1 \mid \cdots \mid C_n)` | [C1, …, Cn] (L1), (C1 C2 … Cn) (L3, L5) |
| matrices | lignes d'une matrice | `L_1, \dots, L_n` | (aucune) |
| matrices | matrice diagonale | `\mathrm{diag}(\lambda_1, \dots, \lambda_n)` | (aucune) |
| matrices | matrice triangulaire | `T` | T_n (L3) |
| matrices | matrice inversible, matrice de passage | `P` | P_{B→B'} (L4) |
| matrices | exposant d'une puissance | `p` | n (L8, det(A^n)) |
| développement | matrice extraite (ligne i et colonne j supprimées) | `A_{i,j}` | A_ij (L5), A_{i0j0} (L2) |
| développement | mineur d'indice (i, j) | `\Delta_{i,j}` | det A_{ij} (L5, L7), Δ_{ij}(A) (L6) |
| développement | cofacteur d'indice (i, j) | `(-1)^{i+j}\Delta_{i,j}` | C_{ij} (L5, collision avec les colonnes), Δ_{i0j0} de L2 (voir C2) |
| développement | sous-matrice de taille n − 1 (propositions de L1) | `A'` | (aucune) |
| matrices élémentaires | matrice d'opération élémentaire | `E`, `E_1, \dots, E_r` | E_{Ci←λCi} (L5, gardé en indice descriptif) |
| matrices élémentaires | matrice de transvection | `T_{i,j,\lambda}` | (aucune) |
| blocs | blocs diagonaux et taille | `A_1, \dots, A_r` de tailles `p_1, \dots, p_r` | (aucune) |
| blocs | matrice triangulaire par blocs à deux blocs | `\begin{pmatrix} A & B \\ 0 & C \end{pmatrix}`, `A \in \mathcal{M}_p(\K)`, `C \in \mathcal{M}_q(\K)` | (A X ; 0 B) (L6), A ∈ Mn, C ∈ Mp (L8) |
| géométrie | vecteurs du plan ou de l'espace | `\vec u`, `\vec v`, `\vec w` | u, v, w (L6), v1, v2, v3 (L5) |
| géométrie | base orthonormée directe | `(\vec\imath, \vec\jmath, \vec k)` | (aucune) |
| géométrie | coordonnées | `(x, y, z)`, `(x', y', z')`, `(x'', y'', z'')` | (aucune) |
| géométrie | produit vectoriel | `\vec u \wedge \vec v` | (aucune) |
| géométrie | produit mixte | `[\vec u, \vec v]`, `[\vec u, \vec v, \vec w]` | (aucune) |
| géométrie | aire, volume (non orientés ou orientés selon le texte) | `\mathcal{A}`, `\mathcal{V}` | A, V (L4, L5) |
| géométrie | hauteur | `h` | (aucune) |
| géométrie | angle orienté (u, v) | `\theta` | (aucune) |
| géométrie | angle entre w et la normale | `\varphi` | (aucune) |
| géométrie | vecteur normal unitaire | `\vec n_1` | (aucune) |
| familles | famille de n vecteurs | `\mathcal{F} = (u_1, \dots, u_n)` | (x1, …, xn) (L3, L4), X (L6, L7), (a1, …, an) (L2), (v1, …, vn) (L5), x1, x2 (L2 p4) |
| familles | déterminant dans la base B | `\det_{\mathcal{B}}(u_1, \dots, u_n)` | Det_B (L2) |
| familles | vecteurs de la base | `e_1, \dots, e_n` | (aucune) |
| familles | espace vectoriel de dimension n | `E` | (aucune) |
| endomorphismes | endomorphismes | `f`, `g` | φ, ψ (L3), u, v (L6) |
| endomorphismes | endomorphisme canoniquement associé à A | `f_A` | Â (L6) |
| endomorphismes | homothétie | `h` | (aucune) |
| endomorphismes | ensembles d'endomorphismes | `\mathcal{L}(E)`, `GL(E)` | (aucune) |
| endomorphismes | identité de E | `\mathrm{Id}_E` | id_E (L3, L4) |
| applications de Mn(K) dans K | application étudiée, forme multilinéaire | `\varphi` | f (L1 déf. 1 et 2, L2 th. 20.1, L6 formes) |
| applications de Mn(K) dans K | matrice variable | `M` | (aucune) |
| applications de Mn(K) dans K | espaces de départ et d'arrivée (applications multilinéaires) | `E_1, \dots, E_n`, `F` | (aucune) |
| exemples | déterminant numérique d'un exemple | `D`, `D_1`, `D_2` | Δ (L1 ex. 13, L2 p8, L8), d1, d2 (L3) |
| exemples | suite de déterminants d'ordre n | `D_n` | Δ_n, Δ_{n+1} (L2, L8), u_n (L2) |
| exemples | déterminant de Vandermonde | `V_n(x_1, \dots, x_n)` | (aucune) |
| polynômes | polynôme | `P` | (aucune) |
| groupe symétrique | groupe symétrique | `\mathfrak{S}_n` | Sn (L6, L7) |
| groupe symétrique | permutation, transposition | `\sigma`, `\tau` | (aucune) |
| groupe symétrique | signature | `\varepsilon` | ǫ (L6), ϵ (L7) |
| Cramer | système, inconnue, second membre | `AX = B`, `X`, `B` | (aucune) |
| Cramer | matrice A dont la j-ème colonne est remplacée par B | `A_j` | (aucune) |
| comatrice | comatrice | `\mathrm{Com}(A)` | com(A) (L6), Ã (L7), C (L5) |
| mineurs et rang | famille de p vecteurs | `u_1, \dots, u_p` | v1, …, vp (L5) |
| polynôme caractéristique | polynôme caractéristique | `\chi_A`, `\chi_f` | χ_u (L6) |
| polynôme caractéristique | indéterminée | `X` | (aucune) |
| polynôme caractéristique | matrice dont tous les coefficients valent 1 | `J` | (aucune) |
| polynôme caractéristique | spectre | `\mathrm{Sp}` | sp (L6) |
