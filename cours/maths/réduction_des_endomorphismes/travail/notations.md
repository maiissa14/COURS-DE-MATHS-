# Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base (R ou C) | $\mathbb{K}$ | K |
| global | espace vectoriel | $E$ | |
| global | dimension de E, taille des matrices | $n$ | |
| global | endomorphisme étudié | $u$ | f (L3, L5, exemples), φ, ψ, d, D |
| global | second endomorphisme (qui commute avec u) | $v$ | g (L6) |
| global | endomorphisme induit par u sur F | $u_F$ | u restreint à F (L2), v (L1 p8) |
| global | vecteur de E | $x$ | v (L5), u (L3), a (L1 p22) |
| global | valeur propre | $\lambda$ | |
| global | autre valeur propre | $\mu$ | β (L6, méthode 3.8) |
| global | spectre | $\mathrm{Sp}(u)$, $\mathrm{Sp}(A)$ | sp (L5) |
| global | sous-espace propre | $E_\lambda(u)$, $E_\lambda(A)$ | E_λ seul |
| global | multiplicité d'une valeur propre | $m_\lambda(u)$, $m_\lambda(A)$ | m(λ) (L2, L5), m_λ (L3), n_i, α_i |
| global | polynôme caractéristique, det(XI_n - A) | $\chi_u$, $\chi_A$ | L4, L5 : det(A - XI_n) (voir C1) |
| global | indéterminée des polynômes | $X$ | |
| global | matrice carrée étudiée | $A$ | M (L1, L2, exemples) |
| global | matrice semblable à A, seconde matrice | $B$ | |
| global | colonne propre, colonne de coordonnées | $V$, $V_1,\dots,V_n$ | X, X_i, C_i (colonnes de P) ; X est réservé à l'indéterminée |
| global | matrice de passage | $P$ | |
| global | matrice diagonale | $D$ | |
| global | matrice triangulaire | $T$ | |
| global | matrice nilpotente (partie de T) | $N$ | |
| global | transposée | $A^\top$ | A^T |
| global | trace | $\mathrm{tr}$ | Tr |
| global | base de E | $\mathcal{B}$ | B |
| global | vecteurs d'une base | $e_1,\dots,e_n$ | v_i, Y_i (base canonique de K^n) |
| global | sous-espaces supplémentaires | $F$, $G$ | |
| global | sous-espaces d'une somme | $F_1,\dots,F_r$ | E_1, ..., E_r (L5) |
| global | nombre de valeurs propres distinctes, de sous-espaces | $r$ | p (L1, L2, L6), k (L3), m (L1 p9) |
| global | dimension de F ou d'un sous-espace propre | $q$ | p (L1, L2, L5), r (L3), m (L1), k (L1 p8) |
| global | projecteur | $p$ | |
| global | symétrie | $s$ | r (réflexion, L5) |
| global | homothétie | $h$ | h_λ (L3) |
| global | rapport d'une homothétie | $\kappa$ | k, K (L1), λ (L3) |
| global | exposant d'une puissance, rang d'une suite | $k$ | n (L1), p (L2) |
| global | indices de somme ou de ligne et colonne | $i$, $j$ | |
| global | nombre complexe de carré -1 | $\mathrm{i}$ | i |
| global | polynôme (élément de K[X]) | $Q$ | P (P est la matrice de passage) |
| global | quotient dans une factorisation de Q | $Q_1$ | Q |
| global | blocs d'une matrice par blocs (supérieur droit, inférieur droit) | $R$, $S$ | A, B (L1) ; B, C (L2) ; C, B (L5) |
| global | scalaires d'une combinaison linéaire | $\alpha$, $\beta$ | |
| preuve par les permutations | permutation, signature | $\sigma$, $\varepsilon(\sigma)$ | |
| preuve par les permutations | symbole de Kronecker | $\delta_{i,j}$ | |
| fonctions | fonction élément de E | $f$ | φ (L5) |
| fonctions | fonction exponentielle t ↦ exp(λt) | $f_\lambda$ | e_λ (L5) |
| fonctions | endomorphisme de dérivation | $\partial$ | d, D, φ, ψ |
| fonctions | variable réelle | $t$ | x |
| matrices réelles, vecteur complexe (R88) | parties réelle et imaginaire du vecteur propre | $V'$, $V''$ | X, Y |
| matrice compagnon | coefficients du polynôme | $c_0,\dots,c_{n-1}$ | |
| nilpotents | indice de nilpotence | $\nu$ | p |
| suites récurrentes | suite étudiée | $(y_k)$ | (u_n) (u est l'endomorphisme) |
| suites récurrentes | autres suites (combinaisons linéaires) | $(z_k)$, $(w_k)$ | (v_n), (w_n) |
| suites récurrentes | colonne de termes consécutifs | $U_k$ | X_n |
| suites récurrentes | ordre de la récurrence | $\ell$ | p |
| suites récurrentes | espace des suites solutions | $\mathcal{S}_\ell$ | E_p |
| suites récurrentes | coefficients de la récurrence | $a_0,\dots,a_{\ell-1}$ | |
| suites récurrentes | module et argument d'une racine complexe | $\rho$, $\theta$ | |
| suites récurrentes | constantes réelles du cas complexe | $\alpha$, $\beta$ réels | A, B |
| systèmes différentiels | fonction colonne inconnue | $U(t)$ | X(t) |
| systèmes différentiels | nouvelle inconnue P^(-1) U | $W(t)$ | Y(t) |
| systèmes différentiels | second membre constant | $b$ | B |
| systèmes différentiels | constantes d'intégration | $\gamma_1,\dots,\gamma_n$ | C_i, c_i |
| équation d'ordre 2 | coefficients de l'équation | $a$, $b$, $c$ | |
| équation d'ordre 2 | fonction inconnue | $x(t)$ | y |
| équation d'ordre 2 | racine complexe non réelle | $a_1+\mathrm{i}\,\omega$ | α + iβ |

Changements locaux à annoncer dans le cours (« Dans la suite, on note… ») :
- II.A.1 : la colonne propre est notée V, car X est l'indéterminée ; le programme écrit AX = λX.
- V.B : suite notée (y_k), colonne U_k (u reste l'endomorphisme).
- V.C : fonction colonne inconnue U(t) et W(t) ; en V.C.3, x(t) est la fonction inconnue, et non un vecteur de E.
- Exemples : les lettres propres à un énoncé (coordonnées x, y, z ; paramètre a ; application f, g, h de L1) peuvent être gardées si l'énoncé les définit.
