# Décisions du lecteur : Réduction des endomorphismes

## 1. Exclusions des programmes qui concernent le chapitre
- PT, réduction : « Tout développement sur les polynômes d'endomorphisme est hors programme. »
- PT, trigonalisation : « Un endomorphisme est trigonalisable si et seulement si son polynôme caractéristique est scindé. » / « La démonstration est hors programme. »
- PT, trigonalisation : « Aucune technique de trigonalisation effective n'est au programme. »
- PT, sommes de sous-espaces : « Caractérisation par l'unicité de la décomposition du vecteur nul. Pour la somme de plus de trois sous-espaces, toute autre caractérisation est hors programme. »
- PTSI et PT, déterminants : « le groupe symétrique et les formules de Cramer sont hors programme. »
- PT, théorème spectral : « La démonstration est hors programme. » (aucune source ne la donne)

Conséquences (mention « (hors programme PTSI et PT) ») :
- Partie VII en entier (sauf le rappel de division euclidienne R213), et VIII.A, VIII.B.1, VIII.C, VIII.E : tout repose sur les polynômes d'endomorphismes.
- VIII.B.2 : l'énoncé R231 ne parle pas de polynômes d'endomorphismes : seule sa démonstration (R232) porte la mention.
- VIII.D : diagonalisation simultanée, racines carrées et commutant ne sont exclus par aucun programme : aucune mention, bien que L2 les dise hors programme. Exception : R247, qui porte sur K[u].
- R170 : énoncé sans mention, démonstration par Cayley-Hamilton (R171) avec mention.
- R152 : énoncé sans mention, démonstration (R153) avec mention.
- V.B et R164 : trigonalisation effective, avec mention. La méthode pour prouver qu'une matrice est trigonalisable (R155) n'est pas une technique de trigonalisation : aucune mention.
- R69 et R95 : preuves par le groupe symétrique, avec mention ; les énoncés n'en portent pas.
- R3, R4, R5 : caractérisations d'une somme directe de r sous-espaces, avec mention ; la dimension d'une somme directe et la base adaptée (R7, R6) n'en portent pas.
- En cas de doute, aucune mention : VI.A.2, VI.B et VI.C (absents ou partiellement présents, jamais exclus).

## 2. Contradictions
- **C1. Signe du polynôme caractéristique.** det(XI_n - A) : L2, L3, L4, L5, L8 (L3:p9-10, L4:p4, L5:p2-3, L8:p1-2). det(A - XI_n) : L1, L6, L7 (L1:p5-6, L6:p5, L7:p7). Les deux diffèrent du facteur (-1)^n. Programme PT : x ↦ det(xI_n - A), unitaire. Décision : χ_A = det(XI_n - A) partout. À la définition (R68), écrire les deux versions, la relation det(A - XI_n) = (-1)^n χ_A, et dire que la première est celle du programme. Pour les formules et calculs de L1, L6, L7 : garder le calcul de det(A - XI_n) écrit ainsi, sans l'appeler χ_A, puis conclure χ_A = (-1)^n det(A - XI_n).
- **C2. Triangulaire.** Endomorphisme ou matrice trigonalisable : matrice « triangulaire supérieure » (L4:p9), « triangulaire » supérieure ou inférieure (L3:p16, L5:p7, L8:p6). Programme PT : « triangulaire ». Décision : version du programme dans la définition, version de L4 en remarque.
- **C3. Sous-espace propre.** E_λ(u) défini pour une valeur propre (L3:p6, L4:p2, L5:p2, L8:p3) ou pour tout scalaire λ (L7:p3 ; L3:p6 emploie aussi la notation pour tout λ). Programme silencieux. Décision : sous-espace propre réservé aux valeurs propres ; signaler la version de L7 et écrire Ker(u - λ id_E) quand λ est quelconque.
- **C4. Spectre.** Défini en dimension finie (L4:p2, L5:p3) ou en toute dimension (L3:p5, L7:p1, L8:p1). Programme PT : « Spectre d'un endomorphisme en dimension finie ». Décision : donner la définition générale, dire que celle du programme se limite à la dimension finie ; les exemples de L3, L7, L8 en dimension infinie utilisent la définition générale.
- **C5. Valeurs propres d'un projecteur, d'une symétrie.** {0,1} et {-1,1} sans hypothèse (L3:p7, L5:p5), avec p ≠ id_E et p ≠ 0, s ≠ ± id_E (L8:p4-5) ; L2:p5 rappelle qu'une symétrie peut avoir une seule valeur propre. Programme silencieux. Décision : énoncé avec F ≠ {0_E} et G ≠ {0_E} (version L8) ; signaler les cas exclus.
- **C6. Existence du polynôme minimal.** « u non nul » dans L2:p3, tout u dans L1:p9 (qui donne X pour la matrice nulle). Programme : sujet exclu. Décision : énoncé pour tout u (version L1, prouvée), mention de l'hypothèse de L2.

## 3. Différences de forme (pas de contradiction)
- Endomorphisme diagonalisable : par la matrice diagonale (L3, L4, L5, L8 et programme) ou par une base de vecteurs propres (L7) : équivalent, garder la première (R111, R118).
- Corps : R ou C (L4, L5, L8 et programme), avec Q (L1), quelconque (L6, L7). Garder R ou C.
- « Réflexion » (L1, L7) et « symétrie » : garder « symétrie ». Le programme PT réserve « réflexion » aux espaces euclidiens.
- Ker(u - λ id) et Ker(λ id - u) : même sous-espace.
- Polynôme minimal : « de plus petit degré » (L1) et « divise tous les polynômes annulateurs » (L2) : énoncé unique R211.

## 4. Changements locaux de notation à annoncer dans le cours
- III.C.2 et III.D.1 : P est un polynôme (ailleurs, jusqu'à la partie VI, P est la matrice de passage).
- II.B : exemples dans K[X], P et Q sont des polynômes et les vecteurs de l'espace.
- Parties VII et VIII : P et Q sont des polynômes ; la matrice de passage se note S.
- V.C : p est l'indice de nilpotence ; VI.B : p est l'ordre de la récurrence ; II.B.4 et IV.C.1 : p est un projecteur.
- VI.C : Y(t) est l'inconnue, Z(t) = P^(-1) Y(t).
- VIII.E : la décomposition de Dunford s'écrit u = δ + ν (n est la dimension).
- Partout : les colonnes se notent Y (X est l'indéterminée).

## 5. Énoncés à compléter (l'hypothèse vient du contexte des sources)
- R9, R107, R218, R231 : F stable et F ≠ {0_E}.
- R30 : dimension finie, sinon seulement E_λ(u) ≠ {0_E}.
- R44 : E ≠ {0_E} (justification : un vecteur propre est non nul).
- R53 : « valeurs propres distinctes ».
- R91 : E ≠ {0_E}.
- R97, R127 : « comptées avec multiplicité » (justification : preuve par le polynôme caractéristique).
- R21 : à lire pour une matrice de u à coefficients dans K.
- R102 : polynôme non constant, coefficient dominant non nul.
- R100 : conditions exactes de multiplicité (voir signalements).
- R154 : dimension finie.
- R165 : indice ≥ 1, E ≠ {0_E}.
- R177 : équation caractéristique écrite, racine double non nulle.
- R182, R186 : ensembles des constantes et des solutions.
- R211 : π_u est lui-même annulateur.
- R220, deuxième preuve : χ_u scindé.

## 6. Plan et exercices
- Ordre du programme pour I à V ; applications en VI ; polynômes d'endomorphismes regroupés en VII et VIII. VIII.D est placé là car la diagonalisation simultanée utilise R231 et sert à Dunford.
- Un exercice d'une source est gardé quand une autre source du chapitre en donne la solution : R45, R47, R44 (L4 ex. 1), R52 (L5 ex. 3), R81 (L5 ex. 4, questions 1 et 2), R117 et R129 (L5 ex. 8, matrices N et M), R33, R49, R169 et R107 (mini-exercices de L7), R198 et R216 (mini-exercices de L1).

## 7. Complément : sources L9 et L10 (R252 à la fin du tableau)
Les lignes R1 à R251 gardent leur numéro, leur place et leur décision ; seules des pages de L9 et L10 ont été ajoutées à leur colonne « sources ». Tout ce que L9 et L10 apportent de nouveau a sa propre ligne : la rédaction du complément se limite donc aux lignes R252 et suivantes. Pour une ligne qui cite un Rn existant (preuve, précision), compléter à côté de Rn, sans le réécrire.

### Exclusions supplémentaires (partie IX)
- PT, matrices symétriques réelles : « La notion d'endomorphisme symétrique est hors programme. » : tout IX.C qui parle d'endomorphisme autoadjoint porte la mention ; les énoncés sur les matrices symétriques n'en portent pas.
- PT, théorème spectral : « La démonstration est hors programme. » : mention sur la démonstration de R398. La remarque de la partie 1 « aucune source ne la donne » ne vaut plus : L10 la donne (R397).
- PT et PTSI : « la définition axiomatique des groupes est hors programme », mais « on vérifie les propriétés lui conférant une structure de groupe » : R372 et l'énoncé de R416 sans mention ; morphismes et isomorphismes de groupes (R373, R425, partie de R423 et de R428, démonstration de R416) avec mention.
- L'adjoint (IX.A) n'est nommé dans aucun des deux programmes, donc pas exclu : aucune mention. De même pour les matrices symétriques positives et la réduction des isométries en dimension n.
- Polynômes annulateurs : mention sur R331, R332, R333, R334, R337, R340, R342, R343, R344, R345 ; mention sur la démonstration seulement pour R335, R336, R338, R341, R393.
- Trigonalisation effective : mention sur R325 et R326.

### Contradictions
- **C7. Spectre en dimension infinie.** Ensemble des valeurs propres (L3:p5, L7:p1, L8:p1, voir C4), ou ensemble des λ tels que u - λ id ne soit pas bijectif (L9:p5, « valeurs spectrales »). Programme PT : spectre défini en dimension finie seulement, où les deux sens coïncident. Décision : garder la définition de R17 et donner la version de L9 en mise en garde (R253) ; dans tout le cours, Sp(u) désigne l'ensemble des valeurs propres.
- C1 : L9 définit χ_A = det(λI_n - A) (version du programme) mais calcule souvent det(A - λI_n) = (-1)^n χ_A(λ) : garder ses calculs ainsi écrits.
- C2 : L9 (p.24) définit « trigonalisable » avec une matrice triangulaire supérieure ; sa remarque p.25 (R319) montre l'équivalence avec la version du programme.
- C3 : L9 (p.1) définit E_λ(u) pour une valeur propre, puis emploie la notation pour tout λ : même décision.
- C4 : L9 (p.4) définit le spectre en dimension finie, comme le programme.
- C5 : L9 (p.2) écrit les hypothèses p ≠ 0, p ≠ id_E, s ≠ ± id_E, comme L8.

### Différences de forme
- Corps : L9 prend un sous-corps de C ; garder R ou C, sauf dans R268 où l'énoncé porte sur les sous-corps.
- « Positive / négative » (L10) et « directe / indirecte » (programme) pour les isométries : donner les deux, employer « directe / indirecte ».
- « Autoadjoint » (L10) et « symétrique » (programme) : employer « autoadjoint », donner le synonyme.

### Changements locaux de notation à annoncer
- IX : P redevient une matrice de passage (orthogonale) ; droite Δ et plan Π ; ℓ blocs de rotation ; [x_1, …, x_n] pour le produit mixte.
- II.B.1 : τ désigne le décalage des suites. R307 : k est un paramètre complexe. R303 : M est la matrice variable. R337 : q est l'ordre de la permutation.
- L10 note x une colonne de R^n (Ax) : écrire Y et AY.

### Énoncés à compléter
- R262, R297, R323 : F ≠ {0_E} (R9).
- R395 : version matricielle déduite de R384 (elle figure au programme).
- Partie IX : E est un espace euclidien de dimension n ≥ 1 ; F, G sont des sous-espaces de E ; préciser « base orthonormée » partout où la source la fixe dans le texte voisin.
- R411 : la base orthonormée 𝓑 est fixée avant les cinq assertions.

### Plan
- Nouveau point V.B.3 (trigonalisation en dimension n) et nouvelle partie IX ; aucun point existant n'est renuméroté.
- R346 (L9, exemple 39) est placé en IX.B.2, car il utilise les bases orthonormées.
- R393 redonne R67 avec une autre preuve : placé en IX.C.3, où il sert.
