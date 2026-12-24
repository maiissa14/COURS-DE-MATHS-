# Signalements, partie VIII

## Erreurs et incohérences (format ERREUR)

ERREUR | R755 | exemples/VIII.tex | L13:p7, L14:p7 | la famille des sommes des e_j (j différent de i) est une base de K^n, pour tout n non nul | ajouter n ≥ 2 | pour n = 1 la matrice M - I_1 est nulle, donc non inversible
ERREUR | R804 | exemples/VIII.tex | L12:p6 | r_θ(e_1) = -sin θ e_1 + cos θ e_2 (deuxième égalité) | r_θ(e_2) = -sin θ e_1 + cos θ e_2 | la première égalité donne déjà r_θ(e_1) et la matrice a deux colonnes différentes
ERREUR | R810 | exemples/VIII.tex | L16:p3 | Ker(ω - id) ... par rapport auquel ω est une symétrie | remplacer ω par u | l'endomorphisme étudié est nommé u (f dans la source)
ERREUR | R821 | exemples/VIII.tex | L12:p7 | P(X) = aX^2+bX+X | P(X) = aX^2+bX+c | la formule qui suit utilise aX^2+bX+c
ERREUR | R821 | exemples/VIII.tex | L12:p7 | produit de M^{-1} par la colonne (a, b, c) | colonne (c, b, a) | base canonique (1, X, X^2), voir la mise en garde R876
ERREUR | R821 | exemples/VIII.tex | L12:p7 | u^{-1}(aX^2+bX+c) = (a+b-2c)X^2+(2a-b+2c)X-(2a-b-c) | multiplier le second membre par 1/3 | M^{-1} comporte le facteur 1/3
ERREUR | R834 | exemples/VIII.tex | L7:p13 | la matrice de u∘v est Mat(u) = ... | Mat(u∘v) = ... | la phrase précédente annonce la matrice de la composée
ERREUR | R865 | preuves/VIII.tex | L14:p22 | dim Vect(u(e_1), ..., u(e_j)) | dim Vect(u(e_1), ..., u(e_p)) | le second membre porte sur C_1, ..., C_p
ERREUR | R881 | corps/VIII.tex | L8:p14 | a_{i,i} non nul pour tout i de 1 à n | pour tout i de 1 à p | n ≥ p : les coefficients a_{i,i} n'existent que pour i ≤ p
ERREUR | R886 | methodes/VIII.tex | L12:p9 | opérations sur les lignes (ou sur les colonnes) menant à des coefficients diagonaux non nuls | opérations sur les lignes et, au besoin, échanges de colonnes | L11:p13 utilise des permutations de lignes et de colonnes pour placer le pivot
ERREUR | R887 | exemples/VIII.tex | L11:p14 | ligne 4 de la matrice : (-2, 4, -4, 1) pour les polynômes donnés, dont le deuxième est X^3 | (-2, 1, -4, 1), ou bien deuxième polynôme 4X^3 (le rang reste 4) | coefficient de X^3 des quatre polynômes
ERREUR | R888 | corps/VIII.tex | L12:p8 | rg(v_1, ..., v_p) = dim Vect(v_1, ..., v_n) | dim Vect(v_1, ..., v_p) | la famille compte p vecteurs
ERREUR | R889 | methodes/VIII.tex | L12:p9 | matrice de la famille dans une base de l'espace de dimension p | base de E, de dimension n | la famille est formée de p vecteurs d'un espace de dimension n
ERREUR | R910 | preuves/VIII.tex | L11:p15 | B dans M_{n,r}(R) | M_{n,r}(K) | A est à coefficients dans K

## Contradictions

Aucune contradiction entre sources dans cette partie.

## Énoncés complétés ou reformulés

- R750 (L12:p1, L13:p7) : cadre « E de dimension n, B base de E, famille de n vecteurs » explicité.
- R785 (L16:p4) : « E de dimension finie » ajouté (la base adaptée et les dimensions des deux sous-espaces l'imposent).
- R791, R800 (L13:p5-6) : dimensions finies non nulles rappelées en tête de partie (L16:p2).
- R811 (L7:p11, L11:p4) : énoncé mixte sur K^n avec A et l'application X -> AX.
- R813 (L7:p11) : énoncé écrit sur K^n avec la forme de L11:p4.
- R823 (L16:p3) : « distincts » précisé en « deux à deux distincts » (la preuve distingue le cas où deux scalaires sont égaux).
- R826 (L7:p4) : quantification « il existe des réels a_{i,j} » ajoutée.
- R830 (L7:p12) : « linéaire » renvoie à la définition par formules R826.
- R870 (L13:p12) : A et B carrées de taille n (déjà dans la source), titre ajouté.
- R881 (L8:p14, L12:p9) : le cas (ii) (r pivots non nuls, lignes suivantes nulles) reprend la réduite de Gauss de L12:p9.
- R897 (L13:p18) : n ≥ 2 et p ≥ 2 ajoutés pour que la sous-matrice existe.
- R905 (L11:p14, L13:p17) : « matrice extraite » retenu à la place de « sous-matrice ».

## Renvois hors de la partie ou hors des sources

- R755 (L13:p7, L14:p7) : l'inversibilité de M - I_n est renvoyée par les sources à un exercice non fourni ; la mention de l'exercice est retirée, rien n'est ajouté.
- R812 (L7:p11-12) : le théorème sur les systèmes, cité comme venant du chapitre sur les matrices, est rappelé dans la preuve. La deuxième preuve porte l'étiquette R812b.
- R861 (L13:p9) : le rang d'une composée (partie VI) est cité sans référence numérotée.
- R862 (L13:p9) : stabilité des sous-espaces engendrés renvoyée à un exercice dans la source ; mention retirée.
- R872 (L15:p12) : « théorème 4 » de la source remplacé par sa formulation (endomorphisme injectif en dimension finie).
- L13:p26 (preuve de l'invariance du rang par transposition avec J_r) : aucune ligne dans la partie VIII, non reprise ici (à vérifier en partie IX).
- L12:p3 (Im A engendrée par « a_1, ..., a_n ») : indice erroné non recopié, la forme correcte C_1, ..., C_p des autres sources est retenue (R842).
- Aucun passage illisible. Aucun exercice sans correction dans les lignes de la partie.

## Changements de notation

- Début de partie : p = dim E, n = dim F ; pour les vecteurs, les familles et les endomorphismes n = dim E ; B_0 et C_0 bases canoniques.
- Sources -> cours : E_p, F_n -> E, F ; (ε_i), a_i, u_i, f_j (familles) -> v_j ; f, a, g, b (applications) -> u, v ; bases B_E, B_F, B_G -> B, C, D ; ε_i, φ_i (nouvelles bases de l'exemple R771) -> e'_i, f'_i.
- Coordonnées (x, y, z, t) -> (x_1, x_2, x_3, x_4) ; (x', y') -> (y_1, y_2) ; distance r -> ρ (R780).
- Isomorphisme des coordonnées : Φ_B (φ, Ψ dans les sources) ; u -> Mat(u) : Ψ (R791) ou φ_B (R805).
- h_λ -> λ id_E ; Rot_θ -> r_θ ; φ (second angle) -> θ' ; R_θ -> A_θ.
- J (matrice de uns, R755) et J (nilpotente, R838) -> M ; e (vecteur, R873) -> v.
- Vandermonde : x_i -> λ_i, φ -> u (R823, R824) ; matrices P, U, U' -> M, M' (R885, R906) ; sous-espaces F, G, E_k -> F_1, F_2, F_k.
- VIII.A.6 : p = projecteur, n_1 et n_2 = dimensions des blocs ; blocs A, B, C, D -> A_{1,1}, A_{2,1}, A_{1,2}, A_{2,2}.
- VIII.B.2 : dim G = q.

## Figures à extraire

FIGURE | corps/VIII.tex | R752 | VIII.A.2 Matrice d'une famille de vecteurs | après la définition « Matrice d'une famille de vecteurs » | L12:p4 | lecture des colonnes et des lignes de la matrice d'une famille
FIGURE | corps/VIII.tex | R759 | VIII.A.3 Matrice d'une application linéaire | après la définition « Matrice d'une application linéaire dans un couple de bases » | L12:p6 (ou L16:p1) | lecture des colonnes et des lignes de la matrice d'une application linéaire
FIGURE | exemples/VIII.tex | R776 | VIII.A.5 Matrices de transformations géométriques | après la matrice de la réflexion par rapport à (Oy) | L7:p6 | réflexion par rapport à (Oy)
FIGURE | exemples/VIII.tex | R776 | VIII.A.5 Matrices de transformations géométriques | après la matrice de la réflexion par rapport à (Ox) | L7:p6 | réflexion par rapport à (Ox)
FIGURE | exemples/VIII.tex | R776 | VIII.A.5 Matrices de transformations géométriques | après la matrice de la réflexion par rapport à la droite (y=x) | L7:p6 | réflexion par rapport à la droite (y=x)
FIGURE | exemples/VIII.tex | R778 | VIII.A.5 Matrices de transformations géométriques | après la matrice de l'homothétie | L7:p7 | homothétie de centre O
FIGURE | exemples/VIII.tex | R781 | VIII.A.5 Matrices de transformations géométriques | après « Soit r_θ la rotation d'angle θ centrée à l'origine. » | L7:p7 | rotation d'angle θ
FIGURE | exemples/VIII.tex | R783 | VIII.A.5 Matrices de transformations géométriques | après la matrice de la projection sur (Ox) | L7:p8 | projection orthogonale sur (Ox)
FIGURE | exemples/VIII.tex | R783 | VIII.A.5 Matrices de transformations géométriques | après la matrice de la projection sur (Oxy) | L7:p9 | projection orthogonale sur le plan (Oxy)
FIGURE | exemples/VIII.tex | R799 | VIII.B.2 Matrice d'une composée | après « Voici, pour X = (1, 0), les images... » | L7:p10 | images d'un point par u, v, u∘v et v∘u
FIGURE | preuves/VIII.tex | R809 | VIII.B.2 Matrice d'une composée | deuxième preuve, après « Mat_B(e_j) est le j-ème vecteur de la base canonique » | L16:p3 | colonne des coordonnées de e_j, 1 en position j
FIGURE | exemples/VIII.tex | R816 | VIII.B.3 Isomorphismes et matrices inversibles | après « aucun point en dehors de l'axe (Ox) n'est dans l'image » | L7:p11 | points de même abscisse projetés sur le même point
