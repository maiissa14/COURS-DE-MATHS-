# Notations : Systèmes linéaires et Calculs Matriciels

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base (réels ou complexes) | $\mathbb K$ | corps quelconque en L2 (voir C1) |
| global | tailles des matrices | $n,p,q,r$ (et $s$ si besoin) | |
| global | indice de ligne, indice de colonne | $i,\ j$ | |
| global | ensemble des matrices de taille (n,p) | $\mathcal M_{n,p}(\mathbb K)$ | $M_{n,p}(\mathbb K)$ (L2, L5), $\mathcal M_{n,p}$ (L1) |
| global | ensemble des matrices carrées d'ordre n | $\mathcal M_n(\mathbb K)$ | $M_n(\mathbb K)$ (L2, L5) |
| global | matrices courantes | $A,\ B,\ C$ | $M$, $N$ réservées à d'autres rôles sauf en taille 2 |
| global | coefficient d'indice (i,j) de A | $a_{i,j}$ ou $[A]_{i,j}$ | $a_{ij}$, $A_{ij}$, $(A)_{i,j}$ |
| global | produit matriciel | $AB$ | $A\times B$, $A\cdot B$ |
| global | i-ème ligne de A | $L_i(A)$, ou $L_i$ sans ambiguïté | |
| global | j-ème colonne de A | $C_j(A)$, ou $C_j$ sans ambiguïté | |
| global | matrice nulle | $0_{n,p}$ ou $0$ | $O_{n,p}$, $O$, $O_n$ (L1), $0_{\mathcal M_{n,p}(\mathbb K)}$ (L4, L5) |
| global | matrice identité d'ordre n | $I_n$ | $I$ (L2) |
| global | matrice élémentaire | $E_{i,j}$ ou $E_{i,j}^{(n,p)}$ | $E_{ij}$ (L3) |
| global | symbole de Kronecker | $\delta_{i,j}$ | $\delta_{ij}$ |
| global | scalaires | $\lambda,\ \mu$ | $\alpha,\ \beta$ (L2) |
| global | transposée de A | $A^\top$ | $A^T$ (L1, L2, L4, L5), ${}^tA$ (L2, L3) |
| global | inverse de A | $A^{-1}$ | |
| global | groupe linéaire | $\mathrm{GL}_n(\mathbb K)$ | $GL_n(\mathbb K)$, $\mathcal{GL}_n(\mathbb K)$ (L4) |
| global | trace de A | $\mathrm{tr}(A)$ | $\mathrm{Tr}(A)$, $\mathrm{tr}\,A$ |
| global | matrice diagonale de coefficients donnés | $\mathrm{Diag}(\lambda_1,\dots,\lambda_n)$ | $\mathrm{diag}$ (L3), coefficients $\alpha_i$ (L2, L3, L4) |
| global | ensemble des matrices diagonales | $\mathcal D_n(\mathbb K)$ | $D_n(\mathbb K)$ (L5) |
| global | ensembles des matrices triangulaires supérieures, inférieures | $\mathcal T_n^+(\mathbb K),\ \mathcal T_n^-(\mathbb K)$ | $T_n^+(\mathbb K)$, $T_n^-(\mathbb K)$ (L5) |
| global | ensemble des matrices symétriques | $\mathcal S_n(\mathbb K)$ | $S_n(\mathbb K)$ (L5) |
| global | ensemble des matrices antisymétriques | $\mathcal A_n(\mathbb K)$ | $A_n(\mathbb K)$ (L5) |
| global | matrice de transvection | $T_{i,j,\lambda}$ | $T_{i,j}^n(\lambda)$ (L1), $E_{L_i\leftarrow L_i+\lambda L_j}$ (L2), $P$ (L3) |
| global | matrice de dilatation | $D_{i,\mu}$ | $D_i^n(\lambda)$ (L1), $E_{L_i\leftarrow\lambda L_i}$ (L2), $P$ (L3) |
| global | matrice de permutation | $P_{i,j}$ | $P_{i,j}^n$ (L1), $E_{L_i\leftrightarrow L_j}$ (L2), $P$ (L3) |
| global | équivalence par lignes | $\underset{L}{\sim}$ | $\sim$ (L2, L1) |
| global | équivalence par colonnes | $\underset{C}{\sim}$ | |
| global | équivalence par lignes et colonnes | $\sim$ | |
| global | combinaisons linéaires d'une famille de colonnes | $\mathrm{Vect}(X_1,\dots,X_r)$ | |
| puissances | exposant d'une puissance de matrice | $k$ | $p$ (L1, L2, L4, L5), $n$ (L1, suites) |
| global | système linéaire | $(S)$ | $(\mathcal S)$ (L4), $(E)$ (L6) |
| global | système homogène associé | $(S_0)$ | $(\mathcal S_0)$ (L4), $(S_o)$ (L6) |
| global | ensemble des solutions de (S) | $\mathcal S$ | $S$ (L4, L5) |
| global | ensemble des solutions du système homogène associé | $\mathcal S_0$ | $S_0$ (L4, L5), $\mathcal S_o$ (L6) |
| global | matrice colonne des inconnues | $X$ | |
| systèmes | matrice colonne second membre | $B$ (de coefficients $b_i$) | |
| systèmes | solution particulière | $X_0$ | $X_1$ (L4, L5), $X_{\rm part}$ (L3), $x^\circ$ (L6) |
| systèmes | rang d'un système échelonné | $\rho$ | $r$ (L6) |
| systèmes | systèmes intermédiaires de l'algorithme du pivot | $(\widetilde S),\ (\hat S)$ | $(\widetilde{\mathcal S})$, $(\hat{\mathcal S})$ (L4), $(S^{(1)})$, $(S^{(2)})$ (L6) |
| systèmes | équation isolée dans l'algorithme du pivot | $(E_1)$ | $(\mathcal E)$ (L4), $(E)$ (L5) |
| systèmes | paramètre d'un système à coefficients paramétrés | $m$ | |
| formule du binôme | indice de sommation du binôme | $\ell$ | $k$ (L1, L2, L4, L5), $i$ (L3) |
| produit | indice de sommation du produit matriciel | $k$ | |
| nilpotence | matrice nilpotente | $N$ | $D$ (L1, second exemple), $A$ |
| nilpotence | indice de nilpotence | $k_0$ | $p$ (L1, L3) |
| puissances | matrice dont tous les coefficients valent 1 | $J$ | $A$ (L1) |
| puissances | coefficients de la relation donnant les puissances de A | $\alpha_k,\ \beta_k$ | $\alpha_p$, $\beta_p$ (L1) |
| suites | rang d'un terme d'une suite de matrices | $m$ | $n$ (L1) |
| suites | suite de matrices colonnes | $(U_m)$ | $(U_n)$ (L1) |
| symétriques | matrice à décomposer | $M$ | $A$ (L2) |
| symétriques | parties symétrique et antisymétrique | $S_M,\ A_M$ | $S$, $A$ (L4, L5), $B$, $C$ (L2) |
| inversibilité | second membre quelconque | $Y$ | $B$ (L2) |
| inversibilité | matrices d'opérations successives | $E_1,\dots,E_r$ | $L_1,\dots,L_p$ (L1), $P_1,\dots,P_r$ (L3), $E_1,\dots,E_p$ (L4, L5) |
| inversibilité | forme échelonnée réduite de A | $U$ | $T$ (L1, forme échelonnée) |
| inversibilité | sous-matrice sans première ligne ni première colonne | $\widetilde A$ | $\tilde A$ |
| taille 2 | coefficients d'une matrice d'ordre 2 | $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ | $\begin{pmatrix}a&c\\b&d\end{pmatrix}$ (L3) |
| taille 2 | second membre d'un système 2×2 | $(e,f)$ | $(c,c')$ (L3) |
| taille 2 | déterminant d'ordre 2 | $\det(A)$ ou $\begin{vmatrix}a&b\\c&d\end{vmatrix}$ | |
| taille 2 | deux matrices d'ordre 2 du produit de déterminants | $M,\ N$ | |
| géométrie | droites | $\mathcal D,\ \mathcal D'$ | $D_1$, $D_2$ (L7) |
| géométrie | plans | $\mathcal P,\ \mathcal P'$ | $\Pi$ (L6) |
| géométrie | vecteur normal, vecteurs directeurs | $\vec n$ ; $\vec u,\ \vec v$ (ou $\vec u_1,\ \vec u_2$) | |
| géométrie | paramètres d'une représentation paramétrique | $t$ ; $t_1,\ t_2$ | $\lambda$ (L3) |

Changements locaux à annoncer dans le cours : voir `decisions.md`, section « Notations ».
