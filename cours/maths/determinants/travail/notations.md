# Notations — Déterminants

« Changement local » : à annoncer dans le cours par « Dans la suite, on note… ».

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base (ℝ ou ℂ) | $\mathbb K$ | $K$ (L3) |
| global | ordre de la matrice, dimension de l'espace | $n$ | — |
| global | ensemble des matrices carrées d'ordre n | $\mathcal M_n(\mathbb K)$ | $M_n(\mathbb K)$ (L5) |
| global | groupe des matrices inversibles | $\mathrm{GL}_n(\mathbb K)$ | $GL_n(K)$ (L3, L4) |
| global | matrice carrée | $A$ | — |
| global | seconde matrice carrée | $B$ | $A'$ pour la matrice obtenue par une opération (L5) |
| global | coefficient de A (ligne i, colonne j) | $a_{i,j}$ | $a_{ij}$ (L2, L4, L5, L6) |
| global | j-ème colonne | $C_j$ | $C_i$ |
| global | i-ème ligne | $L_i$ | — |
| global | matrice écrite par ses colonnes | $(C_1,\dots,C_n)$ | $[C_1,\dots,C_n]$ (L1), $(C_1 \vert \cdots \vert C_n)$ (L4, L8) |
| global | matrice identité | $I_n$ | — |
| global | déterminant | $\det$ | $\mathrm{Det}$ (L2) |
| global | scalaires | $\lambda, \mu, \lambda_k$ | — |
| global | transposée de A | $A^\top$ | ${}^tA$ (L2, L4), $A^T$ (L1, L3, L5, L8) |
| global | matrice de passage | $P$ | — |
| global | application de M_n(K) dans K, ou forme n-linéaire | $\varphi$ | $f$ (L1, L2, L6) |
| global | matrice extraite sans la ligne i ni la colonne j | $A_{i,j}$ | $A_{ij}$ (L5), $A_{i_0j_0}$ (L2) |
| global | mineur, déterminant de la matrice extraite | $\Delta_{i,j}$ | $\det A_{ij}$ (L5), $\Delta_{ij}(A)$ (L6), $\det(A_{i,j})$ (L7, L8) |
| global | cofacteur, signe compris | $\gamma_{i,j}$ | $\Delta_{i_0j_0}$ (L2), $C_{ij}$ (L5) |
| global | espace vectoriel de dimension n | $E$ | — |
| global | base de E | $\mathcal B$ | — |
| global | seconde base de E | $\mathcal B'$ | — |
| global | vecteurs de la base | $e_1,\dots,e_n$ | — |
| global | famille de n vecteurs | $\mathcal F=(u_1,\dots,u_n)$ | $(a_1,\dots,a_n)$ (L2), $(x_1,\dots,x_n)$ (L3, L4, L6), $(v_1,\dots,v_n)$ (L5), $\mathcal X$ (L6) |
| global | déterminant d'une famille dans une base | $\det_{\mathcal B}(\mathcal F)$ | $\mathrm{Det}_{\mathcal B}$ (L2) |
| global | matrice de f, d'une famille, dans une base | $\mathrm{Mat}_{\mathcal B}(f)$ | $M_{\mathcal B}(f)$ (L2) |
| global | endomorphismes de E | $f, g$ | $\varphi,\psi$ (L3), $u,v$ (L6) |
| global | identité de E | $\mathrm{id}_E$ | $\mathrm{Id}_E$ (L1, L6) |
| global | rang | $\mathrm{rg}$ | — |
| I | vecteurs du plan ou de l'espace | $\vec u,\vec v,\vec w$ | $x_1,x_2,x_3$ (L2), $v_1,v_2,v_3$ (L5), $u,v,w$ (L4, L6) |
| I | base orthonormée directe | $(\vec\imath,\vec\jmath,\vec k)$ | $(\vec i,\vec j,\vec k)$ (L4, L8) |
| I | coordonnées de u, v, w | $x,y,z$ puis $x',y',z'$ puis $x'',y'',z''$ | — |
| I | produit mixte | $[\vec u,\vec v]$, $[\vec u,\vec v,\vec w]$ | — |
| I | aire du parallélogramme | $\mathcal A$ | — |
| I | volume du parallélépipède | $\mathcal V$ | $V$ (L2), $\overline{\mathcal V}$ (L4, volume orienté : écrire « volume algébrique ») |
| I | angle orienté des deux vecteurs | $\theta$ | $(\vec u,\vec v)$ |
| I | angle entre w et la normale | $\alpha$ | $\varphi$ (L4) |
| I | vecteur normal | $\vec n$ | — |
| I | coefficients d'une matrice d'ordre 2 | $a,b,c,d$ | disposition (a c ; b d) de L1 ramenée à (a b ; c d) |
| II | matrice d'une opération élémentaire | $Q$ | $E$ (L5), $E_i$ (L1) ; changement local |
| III | matrice triangulaire | $T$ | — |
| III | blocs diagonaux et leurs tailles | $A_1,\dots,A_r$ et $p_1,\dots,p_r$ | $A, C$ (L7, L8) dans le cas de deux blocs ; changement local |
| III | déterminant d'ordre n dans une récurrence | $D_n$ | $\Delta_n$ (L2, L8), $u_n$ (L2) ; changement local |
| III | déterminant de Vandermonde | $V_n$ | — |
| III | nombres d'une matrice de Vandermonde | $x_1,\dots,x_n$ | — |
| IV | endomorphisme canoniquement associé à A | $\widehat A$ | — |
| V | permutation | $\sigma$ | — |
| V | groupe symétrique | $\mathfrak S_n$ | $S_n$ (L6) |
| V | signature | $\varepsilon$ | — |
| V | transposition | $\tau$ | — |
| VI | comatrice | $\mathrm{com}(A)$ | $C$ et $\mathrm{Com}(A)$ (L5), $\tilde A$ (L7) |
| VI.B | colonne des inconnues | $X$ | — |
| VI.B | colonne du second membre | $Y$ | $B$ (L5) ; changement local |
| VI.B | matrice où la colonne j est remplacée par le second membre | $A^{(j)}$ | $A_j$ (L5) ; changement local |
| VI.C | matrice rectangulaire | $M\in\mathcal M_{n,p}(\mathbb K)$ | $A$ (L5) ; changement local |
| VI.C | ordre d'un mineur | $k$ | — |
| VI.D | indéterminée | $X$ | — |
| VI.D | colonne vecteur propre | $V$ | $X$ (L6) ; changement local |
| VI.D | polynôme caractéristique | $\chi_A$, $\chi_f$ | $\chi_u$ (L6) |
