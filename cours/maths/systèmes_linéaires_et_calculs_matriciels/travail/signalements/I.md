# Signalements : partie I

## Contradictions
- C1 (R1) : corps de base. L2:p1 : corps quelconque ; L1, L3, L4, L5, L6 : R ou C (programme). Les deux versions sont gardées.

## Énoncés complétés ou précisés
- R17 (L2:p2, L4:p3) : « de même taille » précisé. Justification : définition de L2:p2.
- R28 (L2:p3, « Justifier l'affirmation ») : ajout de A dans M_{n,p}(K), λ, μ dans K, entier k dans N*. Justification : cadre de la proposition 1 de L2.
- R29 (L2:p3) : ajout « A et B de même taille ». Justification : la somme A+B doit être définie. Sans preuve dans les sources.
- R49 (L1:p2, L2:p6) : tailles I_n, I_p d'après L2.
- R51 (L4:p7, L3:p2) : tailles des matrices ajoutées (preuve L4:p26, énoncé L3).
- R52 (L1:p2, L2:p5) : tailles ajoutées, déduites de la compatibilité des sommes et produits. Sans preuve propre (L2 : « comme celle de l'associativité », phrase placée à la fin de la preuve de R50).
- R53 (L1:p2, L2:p5) : tailles des matrices nulles ajoutées, déduites de la compatibilité des produits.
- R65 (L4:p7) : E_{i,j} dans M_{n,p}(K), E_{k,l} dans M_{p,q}(K), d'après la preuve L4:p26.
- R66 (L4:p7) : tailles ajoutées d'après la preuve L4:p27.
- R73 (L3:p3) : tailles des blocs (lignes p, p' ; colonnes q, q' ; puis r, r') d'après le schéma. Sans preuve.

## Résultats laissés à démontrer, gardés sans preuve
- R28, R29.

## Changements de notation
- R28 : entier noté k (annoncé dans le cours) au lieu de n.
- R34, R48 : matrice M des sources renommée A.
- R41 : vecteurs u, v de L2 notés A (ligne) et B (colonne).
- R65 : indices a, b, c de la preuve notés u, v, w.
- R71 : colonnes E_j écrites E_{j,1}^{(p,1)}.
- R3 : les variantes a_{ij} et A_{ij} sont citées dans la remarque, car elles en sont le contenu.

## Figures à extraire
FIGURE | latex/corps/I.tex | R32 | I.B.3 | après la définition « Matrices élémentaires » | L4:p4 | matrice élémentaire E_{i,j} annotée « ligne i » et « colonne j »
FIGURE | latex/corps/I.tex | R42 | I.C.1 | après la remarque « produit d'une ligne par une colonne » | L4:p5 | disposition pratique du produit matriciel
FIGURE | latex/corps/I.tex | R74 | I.C.6 | après le théorème « Produit par blocs » | L3:p3 | tailles des blocs indiquées par doubles flèches

## Erreurs et incohérences des sources
ERREUR | R3 | latex/corps/I.tex | L2:p2 | on note indifféremment a_{ij} où a_{i,j} | on note indifféremment a_{ij} ou a_{i,j} | « où » au lieu de « ou »
ERREUR | R26 | latex/preuves/I.tex | L4:p3 | viennent des même propriétés | viennent des mêmes propriétés | accord au pluriel
ERREUR | R31 | latex/corps/I.tex | L3:p1 | Pour tous i,j ∈ [1,n]×[1,p] | Pour tout (i,j) ∈ [1,n]×[1,p] (le cours suit déjà L4, correct) | L4:p4 écrit (i,j)
ERREUR | R50 | latex/preuves/I.tex | L4:p26, L5:p26 | [A(BC)]_{i,j} = somme sur l de 1 à q et sur k de 1 à q | somme sur l de 1 à p et sur k de 1 à q | la ligne précédente écrit la somme sur l jusqu'à p
ERREUR | R69 | latex/corps/I.tex | L3:p2 | B ∈ M_{q,r}(K) avec A de taille n×p | B ∈ M_{p,q}(K) (le cours suit déjà L4, correct) | le produit AB demande p colonnes et p lignes
