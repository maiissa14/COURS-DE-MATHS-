# Notations

Les notations « global » valent dans tout le cours. Toute notation d'un contexte particulier est annoncée dans le cours (« Dans la suite, on note… »).

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base (réels ou complexes) | $\mathbb{K}$ | corps quelconque (L3) |
| global | nombre de lignes d'une matrice, ordre d'une matrice carrée | $n$ | |
| global | nombre de colonnes d'une matrice | $p$ | |
| global | nombre de colonnes du second facteur d'un produit | $q$ | |
| global | ensemble des matrices à n lignes et p colonnes | $\mathcal{M}_{n,p}(\mathbb{K})$ | $M_{n,p}(\mathbb{K})$ (L3, L6) |
| global | ensemble des matrices carrées d'ordre n | $\mathcal{M}_n(\mathbb{K})$ | $M_n(\mathbb{K})$ (L3, L6), $\mathcal{M}_{n,n}(\mathbb{K})$ |
| global | matrice générale | $A$ | |
| global | deuxième matrice | $B$ | |
| global | troisième matrice | $C$ | |
| global | coefficient de A, ligne i, colonne j | $a_{i,j}$ | $a_{ij}$ (L3, L6) |
| global | coefficient d'indice (i,j) d'une expression matricielle | $[A]_{i,j}$ | $(A)_{i,j}$ (L1), $c_{ij}$, $x_{ik}$ (L3) |
| global | intervalle d'entiers | $[\![1,n]\!]$ | $\{1,\dots,n\}$ (L6), $1\le i\le n$ admis en indice |
| global | matrice nulle | $0_{n,p}$ | $O_{n,p}$, $O$ (L1, L6), $0_{\mathcal{M}_{n,p}(\mathbb{K})}$ (L2) ; $0$ si la taille est claire |
| global | matrice identité | $I_n$ | $I$ (L3, L6) |
| global | symbole de Kronecker | $\delta_{i,j}$ | $\delta_{ij}$ |
| global | matrice élémentaire | $E_{i,j}$ | $E_{i,j}^{(n,p)}$ pour préciser la taille (L2) |
| global | scalaires | $\lambda,\mu$ | $\alpha,\beta$ (L3) |
| global | i-ème ligne d'une matrice | $L_i$ | $w_i$ (L6) |
| global | j-ème colonne d'une matrice | $C_j$ | $A_j$ (L4), $v_j$ (L6) |
| global | produit matriciel | $AB$ | $A\times B$ (L1, L4), $A\cdot B$ (L3) |
| global | transposée | $A^T$ | ${}^tA$ (citée une fois, L3) |
| global | inverse d'une matrice | $A^{-1}$ | |
| global | exposant d'une puissance | $m$ | $p$ (L1, L2, L3, L6), $k$ (L2, L5), $n$ (L4, L5) |
| global | indice de sommation | $k$ | $\ell$ pour une seconde somme |
| global | matrice colonne inconnue ou coordonnées d'un vecteur x | $X$ | |
| global | coordonnées de l'image, second membre à paramètres | $Y$ | |
| global | groupe linéaire | $\mathrm{GL}_n(\mathbb{K})$ | $\mathcal{GL}_n(\mathbb{K})$ (L2, L5), $GL_n(\mathbb{K})$ (L3) |
| global | sous-espace engendré | $\mathrm{Vect}$ | $\mathsf{Vect}$ (L4) |
| global | rang | $\mathrm{rg}$ | $\mathrm{Rg}$ (L4) |
| global | noyau | $\mathrm{Ker}$ | |
| global | image | $\mathrm{Im}$ | |
| global | matrice diagonale de coefficients donnés | $\mathrm{Diag}(\lambda_1,\dots,\lambda_n)$ | $\alpha_i$ (L2, L3) |
| matrices carrées particulières | ensemble des matrices diagonales | $\mathcal{D}_n(\mathbb{K})$ | |
| matrices carrées particulières | ensemble des triangulaires supérieures | $\mathcal{T}_n^+(\mathbb{K})$ | |
| matrices carrées particulières | ensemble des triangulaires inférieures | $\mathcal{T}_n^-(\mathbb{K})$ | |
| matrices carrées particulières | ensemble des matrices symétriques | $\mathcal{S}_n(\mathbb{K})$ | |
| matrices carrées particulières | ensemble des matrices antisymétriques | $\mathcal{A}_n(\mathbb{K})$ | |
| matrices carrées particulières | partie symétrique d'une matrice M | $S$ | $B$ (L3) |
| matrices carrées particulières | partie antisymétrique d'une matrice M | $A'$ | $A$ (L2), $C$ (L3) |
| matrices carrées particulières | trace | $\mathrm{tr}$ | |
| puissances | matrice diagonale | $D$ | |
| puissances | matrice nilpotente | $N$ | $D$ (deuxième exemple de L1 p.6), $J$ (Ex. 10 de L5) |
| puissances | indice de nilpotence | $k_0$ | $p$ (L1) |
| suites de matrices | suite de matrices colonnes | $(U_m)$ | $(U_n)$ (L1) |
| suites de matrices | suites numériques | $(u_m),(v_m)$ | $(u_n),(v_n)$ (L1) |
| opérations élémentaires | matrice de transvection | $T_{i,j}(\lambda)$ | $T_{i,j}^n(\lambda)$ (L1), $T_{i,j,\lambda}$ (L2), $E_{L_i\leftarrow L_i+\lambda L_j}$ (L3) |
| opérations élémentaires | matrice de dilatation | $D_i(\mu)$ | $D_i^n(\lambda)$ (L1), $D_{i,\mu}$ (L2), $E_{L_i\leftarrow\lambda L_i}$ (L3) |
| opérations élémentaires | matrice de permutation | $P_{i,j}$ | $P_{i,j}^n$ (L1), $E_{L_i\leftrightarrow L_j}$ (L3) |
| opérations élémentaires | matrices d'opérations successives | $G_1,\dots,G_s$ | $L_1,\dots,L_p$ (L1), $E_1,\dots,E_p$ (L2) |
| opérations élémentaires | produit des matrices d'opérations | $G$ | $L$ (L1), $E$ (L3) |
| global | équivalence par lignes | $\underset{L}{\sim}$ | $\sim$ (L3) |
| global | équivalence par opérations sur les lignes ou les colonnes | $\sim$ | (L1, L4, L6) |
| matrices échelonnées | forme échelonnée réduite | $U$ | |
| matrices échelonnées | matrice échelonnée obtenue par Gauss | $R$ | $E$ (L4), $T$ (L1) |
| global | sous-matrice obtenue sans la première ligne ni la première colonne | $\tilde{A}$ | |
| global | j-ème colonne de l'identité (base canonique en colonnes) | $E_j$ | $E_i$ (L2) ; ne pas confondre avec $E_{i,j}$ |
| systèmes linéaires | système linéaire | $(\mathcal{S})$ | $(S)$ (L1, L4) |
| systèmes linéaires | second membre d'un système | $B$ (matrice colonne) | |
| systèmes linéaires | système homogène associé | $(\mathcal{S}_0)$ | |
| systèmes linéaires | ensemble des solutions du système homogène | $S_0$ | |
| systèmes linéaires | solution particulière | $X_1$ | |
| relation polynomiale | degré de la relation | $d$ | $p$ (L1) |
| applications linéaires | espaces vectoriels | $E,F,G$ | $E_p,F_n$ (L4) |
| applications linéaires | sous-espace engendré par les k premiers vecteurs | $F_k$ | $E_k$ (Ex. 13 de L5) |
| applications linéaires | application linéaire | $u$ | $a$ (L4), $f$ (L4, L6), $D$ (Ex. 8 de L5) |
| applications linéaires | deuxième application linéaire | $v$ | $b$ (L4), $g$ (L6) |
| applications linéaires | espace des applications linéaires de E dans F | $\mathcal{L}(E,F)$ | |
| applications linéaires | application identité | $\mathrm{Id}_E$ | $id_E$ (L4), $\mathrm{id}_E$ (L6) |
| applications linéaires | famille de vecteurs | $(v_1,\dots,v_p)$ | $\mathcal{A}=(a_1,\dots,a_p)$ (L4), $\mathcal{F}=(f_1,\dots,f_p)$, $(x_1,\dots,x_n)$ (L5), $\{v_1,\dots,v_p\}$ (L6) |
| applications linéaires | base de l'espace E (seul espace) | $\mathcal{B}=(e_1,\dots,e_n)$ | $\mathcal{E}$ (L4), $\mathscr{B}$ (L6) |
| applications linéaires | base de l'espace de départ | $\mathcal{B}_E=(e_1,\dots,e_p)$ | $\mathcal{E}$ (L4), $\mathscr{B}$ (L6) |
| applications linéaires | base de l'espace d'arrivée | $\mathcal{B}_F=(f_1,\dots,f_n)$ | $\mathcal{F}$ (L4), $\mathscr{B}'$ (L6) |
| applications linéaires | base du troisième espace | $\mathcal{B}_G=(g_1,\dots,g_q)$ | $\mathcal{G}$ (L4), $\mathscr{B}''$ (L6) |
| applications linéaires | base canonique | $\mathcal{B}_0$ | $\mathcal{B}$ (L4), $\mathscr{B}$ (L6) |
| applications linéaires | nouvelle base de E | $\mathcal{B}'=(e'_1,\dots,e'_n)$ | $\mathcal{E}'$ (L4), $\epsilon_i$ (L6) |
| applications linéaires | troisième base de E | $\mathcal{B}''$ | |
| applications linéaires | matrice d'un vecteur | $\mathrm{Mat}_{\mathcal{B}}(x)$ | $\mathsf{M}_{\mathcal{E}}(x)$ (L4) |
| applications linéaires | matrice d'une famille de vecteurs | $\mathrm{Mat}_{\mathcal{B}}(v_1,\dots,v_p)$ | $\mathsf{M}_{\mathcal{E}}(a_1,\dots,a_p)$ (L4) |
| applications linéaires | matrice d'une application linéaire | $\mathrm{Mat}_{\mathcal{B}_E,\mathcal{B}_F}(u)$ | $\mathsf{M}_{\mathcal{E},\mathcal{F}}(a)$ (L4) |
| applications linéaires | matrice d'un endomorphisme | $\mathrm{Mat}_{\mathcal{B}}(u)$ | $\mathsf{M}_{\mathcal{E}}(a)$ (L4) |
| applications linéaires | isomorphisme vecteur vers matrice colonne | $\varphi$ | $\Phi$ (L4), $\psi$, $\Psi$ (L5 p.22) |
| applications linéaires | isomorphisme application linéaire vers matrice | $\Psi$ | $\varphi$ (L5 prop. 2) |
| applications linéaires | angles de rotation | $\theta,\theta'$ | $\theta,\varphi$ (L4) |
| applications linéaires | rotation d'angle θ | $r_\theta$ | $Rot_\theta$ (L4) |
| applications linéaires | matrice de la rotation d'angle θ | $R_\theta$ | |
| applications linéaires | homothétie de rapport λ | $h_\lambda$ | |
| applications linéaires | matrice dont tous les coefficients valent 1 | $J$ | |
| changement de bases | matrice de passage de l'ancienne à la nouvelle base | $P_{\mathcal{B}\to\mathcal{B}'}$ | $\mathcal{P}_{\mathcal{B}\to\mathcal{B}'}$ (L5), $\mathrm{P}_{\mathscr{B},\mathscr{B}'}$ (L6) |
| changement de bases | matrice de passage abrégée, espace de départ | $P$ | |
| changement de bases | matrice de passage abrégée, espace d'arrivée | $Q$ | |
| changement de bases | matrice de u dans les nouvelles bases | $A'$ | $B$ (L6) |
| changement de bases | coordonnées dans la nouvelle base | $X'$ | |
| changement de bases | projecteur | $\pi$ | $p$ (Ex. 21 de L5) |
| changement de bases | symétrie | $s$ | |
| changement de bases | dimension du sous-espace des vecteurs invariants | $r$ | $p$ (Ex. 22 de L5) |
