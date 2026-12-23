# Notations : géométrie du plan et de l'espace

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | vecteurs | \vec u, \vec v, \vec w | \vec x, \vec y (L5, trilinéarité) |
| global | scalaires d'une combinaison linéaire | \lambda, \mu | \alpha, \beta (L1, L3) ; a, b (L3) |
| global | norme d'un vecteur | \lVert \vec u\rVert | aucune |
| global | angle de deux vecteurs | (\vec u,\vec v), précédé du mot « angle » | (\vec u;\vec v) (L3) ; \theta (L2, L6) |
| global | produit scalaire | \vec u\cdot\vec v | \vec u.\vec v (L3) ; (u barre v) (L6, L7) |
| global | repère du plan | (O,\vec\imath,\vec\jmath) | (O,\vec e_1,\vec e_2) (L2) ; (O;\vec i,\vec j) (L4) |
| global | repère de l'espace | (O,\vec\imath,\vec\jmath,\vec k) | (O,\vec e_1,\vec e_2,\vec e_3) (L6) |
| global | nom d'un repère | \mathcal R | aucune |
| global | nom d'une base | \mathcal B | aucune |
| global | point courant | M, de coordonnées (x,y) ou (x,y,z) | (x_1,x_2,x_3) (L6) |
| global | droite affine | \mathcal D | D (L3) |
| global | plan affine de l'espace | \mathcal P | P (L3) ; ne pas l'employer pour le plan tout entier (L2, L3) |
| global | ensemble des combinaisons linéaires | \mathrm{Vect}(\vec u), \mathrm{Vect}(\vec u,\vec v) | Vec (L3) ; \mathbf R\vec u (L4, L7) |
| global | vecteur normal | \vec n | aucune |
| global | projeté orthogonal d'un point | H | B' (L2) |
| global | distance d'un point à une droite ou à un plan | d(M_0,\mathcal D), d(M_0,\mathcal P) | d(A,\mathcal D) (L1, L5) ; d(M;\mathcal D) (L3) |
| global | centre d'un cercle ou d'une sphère | \Omega, de coordonnées (x_\Omega,y_\Omega) ou (x_\Omega,y_\Omega,z_\Omega) | A(x_A,y_A) (L2) ; A (L5) ; \Omega(a,b), \Omega(a,b,c) (L1, L5) |
| global | rayon d'un cercle ou d'une sphère | R | aucune |
| global | ensembles de nombres | \mathbb R, \mathbb C | \mathbf R, \mathbf C (L4, L7) |
| repérage | rayon polaire ou cylindrique | r | \rho (L2, L6) |
| repérage | angle polaire ou cylindrique | \theta | \varphi (L6) |
| repérage | vecteurs du repère polaire | \vec u_\theta, \vec v_\theta | \vec u_\varphi (L6) |
| repérage | cote | z | x_3 (L6) |
| produits | coordonnées de deux vecteurs du plan | (x,y), (x',y') | (u_1,u_2), (v_1,v_2) (L2) |
| produits | coordonnées de trois vecteurs de l'espace | (x,y,z), (x',y',z'), (x'',y'',z'') | (u_1,u_2,u_3), (v_1,v_2,v_3), (w_1,w_2,w_3) (L5, L6) |
| produits | produit mixte dans le plan | [\vec u,\vec v] | [\vec u;\vec v] (L3) ; \det(\vec u,\vec v) (L4) ; Det (L3) |
| produits | produit mixte dans l'espace | [\vec u,\vec v,\vec w] | [\vec u;\vec v;\vec w] (L3) ; \det(\vec u,\vec v,\vec w) (L7) ; Det (L3) |
| produits | produit vectoriel | \vec u\wedge\vec v | aucune |
| produits | aire (positive) | \mathcal A | S (L1) ; \mathscr A (L7) |
| produits | aire orientée d'un parallélogramme | \mathcal A_{\mathrm{or}} | \mathcal A (L1 p.7) |
| produits | volume | \mathcal V | aucune |
| produits | projection orthogonale sur un plan ou une droite | p, p_{\mathcal P}, p_{\mathcal D} | p_P, p_D (L3) |
| produits | affixes de deux vecteurs | z, z' | aucune ; ne pas employer z comme cote dans cette partie du cours (II.C) |
| droites et plans | coefficients d'une équation cartésienne, coordonnées du vecteur normal | a, b, c (et a', b', c') | aucune ; ax+by=c (L2) réécrit ax+by+c=0 |
| droites et plans | terme constant de l'équation d'un plan | d (et d') | aucune |
| droites et plans | coordonnées d'un vecteur directeur | (\alpha,\beta), (\alpha,\beta,\gamma) (et avec des primes) | (a,b), (a,b,c) (L1, L5) ; (x_u,y_u,z_u) (L4, L7) ; (u_1,u_2,u_3) (L6) |
| droites et plans | point de passage | A, de coordonnées (x_A,y_A) ou (x_A,y_A,z_A) | (a_1,a_2,a_3) (L6) ; (a,b) (L2) ; (p,q,r) (L6) ; (\alpha,\beta,\gamma) (L1, L5, preuves) |
| droites et plans | point projeté ou dont on mesure la distance | M_0, de coordonnées (x_0,y_0) ou (x_0,y_0,z_0) | A (L1, L5) ; M (L1, L2, L3, L5) |
| droites et plans | paramètre d'une droite | t | \lambda (L1, L5) ; k (L3) |
| droites et plans | paramètres d'un plan | (s,t) | (\lambda,\mu) (L5, L6) ; (k,k') (L3) |
| droites et plans | valeur d'une ligne de niveau | k | \lambda, \lambda_0 (L1) ; c (L2) |
| droites et plans | lignes de niveau de M donne u·AM | \mathcal L_k | \mathcal D_\lambda (L1) ; \mathcal L_c (L2) |
| droites et plans | lignes de niveau de M donne [u,AM] | \mathcal L'_k | \mathcal D'_\lambda (L1) ; \mathcal L_c (L2) |
| droites et plans | direction d'une droite, d'un plan | \vec{\mathcal D}, \vec{\mathcal P} | aucune |
| droites et plans | milieu d'un segment | I | aucune |
| droites et plans | perpendiculaire commune | \Delta | aucune ; \Delta de L2 p.6 (perpendiculaire à D) : écrire (M_0H) |
| droites et plans | deux droites de l'espace | \mathcal D_1, \mathcal D_2 (points A_1, A_2 ; vecteurs \vec u_1, \vec u_2 ; pieds H_1, H_2) | \mathcal D, \mathcal D' (L6) |
| cercles et sphères | cercle | \mathcal C(\Omega,R) | \mathcal C (tous) |
| cercles et sphères | sphère | \mathcal S | aucune |
| cercles et sphères | coefficients de l'équation développée | a, b, c (cercle) ; a, b, c, d (sphère) | -2a, -2b, c (L1) ; -2a, -2b, -2c, d (L5) |
| cercles et sphères | paramètre d'un cercle | \theta | t (L4) |
| cercles et sphères | deux cercles, deux sphères : centres et rayons | \Omega_1, \Omega_2 et R_1, R_2 | r_1, r_2 (L5) |
| cercles et sphères | distance des centres (preuve sur deux sphères) | \delta | d (L5) |
| cercles et sphères | rayon du cercle d'intersection plan-sphère | R' | r (L7) |
| cercles et sphères | point de tangence | A | M_0 (L1, exemple 12) ; M (L4, L7) |
| transformations | rotation vectorielle | r | aucune ; à annoncer, r est un rayon en I et V |
| transformations | angle de rotation | \theta | aucune |
| transformations | matrice de rotation | R_\theta | aucune |
| transformations | symétrie ou réflexion vectorielle | s | aucune |
| transformations | matrices de symétrie (plan) et de réflexion (espace) | S_\theta et S | aucune |
| transformations | vecteur directeur de l'axe | \vec K | \vec k (L4) |
| transformations | base adaptée de l'espace | (\vec I,\vec J,\vec K) | aucune |

Contextes : repérage (I, V.A, V.B) ; produits (II, V.C, V.D, VI) ; droites et plans (III, VII, VIII) ; cercles et sphères (IV, IX) ; transformations (X).
