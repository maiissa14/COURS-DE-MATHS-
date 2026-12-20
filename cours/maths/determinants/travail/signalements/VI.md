# Signalements : partie VI (compléments hors programme)

Lignes traitées : R227 à R271 (45 lignes).

## Erreurs (recopiées telles quelles)
ERREUR | R239 | exemples/VI.tex | L6 p4 | « (1 5 3)(2 4 6 1) est une permutation paire car ε = (−1)^{3−1}(−1)^{4−1} = 1 » | « impaire, ε = −1 » | (−1)^2 (−1)^3 = −1 (une permutation de ce type est impaire)
ERREUR | R244 | preuves/VI.tex | L5 p8 | « det A = (-1)^{n+r} det A_{n,r} + (-1)^{n+s} det A_{n,s} » puis « det A = ((-1)^{n+r} + (-1)^{n+2s-r-1}) det A_{n,r} = 0 » | « det A = (-1)^{n+r} a_{n,r} det A_{n,r} + (-1)^{n+s} a_{n,s} det A_{n,s} », puis « … a_{n,r} det A_{n,r} = 0 » (a_{n,r} = a_{n,s} car C_r = C_s) | formule de récurrence du théorème (chaque terme porte a_{n,j})
ERREUR | R244 | preuves/VI.tex | L5 p8 | « (-1)^{n+2} a_{n,2} det A_{1,2} » | « (-1)^{n+2} a_{n,2} det A_{n,2} » | les autres termes de la même ligne
ERREUR | R266 | corps/VI.tex | L5 p19 | « Posons v_j = Σ a_{i,j} e_i pour 1 ⩽ j ⩽ n » | « … pour 1 ⩽ j ⩽ p » | l'énoncé porte sur v_1, …, v_p, A ∈ M_{n,p}(K)
ERREUR | R268 | preuves/VI.tex | L6 p11 | « P ∈ GL_n(C) » | « P ∈ GL_n(K) » | cadre K quelconque du théorème

## Changements de notation
f (formes multilinéaires, applications de M_n(K) dans K) noté φ ; u, v (L6) notés f, g ; x_i notés u_i ; algèbre notée 𝔸 ; fonctions de l'exemple R228 notées u, v ; variables de L5 (A', A'' dans la preuve R244) notées A^{(1)}, A^{(2)} ; cofacteurs C_{ij} de L5 écrits (−1)^{i+j}Δ_{i,j} ; matrice de remplacement de la preuve R253 notée B avec mineurs Δ_{j,k}(B) ; indices u, v de la preuve R241 notés k, l ; taille p de R271 notée n.

## Passages illisibles ou incomplets
R236 : les parenthèses des décompositions de L7 p2 sont perdues à la conversion ; les produits de transpositions ont été reconstitués d'après la suite de chiffres (à vérifier sur le PDF). R270 : la preuve de L6 p13 s'arrête en bas de page (suite sur L6 p14, non fournie) : seule l'indépendance vis-à-vis de la base est démontrée. R263 : la source renvoie sa preuve au théorème R266 (version améliorée).

## Exemples sans correction
R271.

## Autres
Tout le contenu est marqué « (hors programme PTSI et PT) » sauf R262 (rappel), R265 (énoncé au programme PTSI, preuve hors programme) et R268 à R271 (« hors programme PTSI », au programme PT). Cadre « corps quelconque » de L5 et L6 annoncé en tête de partie.
