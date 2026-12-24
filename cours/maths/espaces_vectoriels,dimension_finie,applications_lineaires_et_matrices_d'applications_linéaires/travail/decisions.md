# Décisions du lecteur

## Contradictions
- **C1, sens de « somme directe »** (II.D.2). L1:p9, L2:p9, L8:p9 : la somme F_1 + F_2 est directe lorsque la décomposition de chacun de ses éléments est unique (ou, de façon équivalente, lorsque l'intersection est nulle). L7:p30 : F et G sont « en somme directe dans E » lorsque l'intersection est nulle ET F + G = E, ce que les autres sources appellent « supplémentaires dans E ». Version du programme officiel PTSI : unicité de la décomposition ; supplémentaires est une notion distincte. Le cours garde les deux et indique la version officielle.
- **C2, corps de base** (I.A.2). L7:p15, L11:p1, L16:p1 : 𝕂 est un corps quelconque (en pratique ℝ ou ℂ). Autres sources : 𝕂 = ℝ ou ℂ. Version du programme officiel PTSI et PT : 𝕂 désigne ℝ ou ℂ. Le cours prend ℝ ou ℂ et mentionne l'autre cadre en remarque. Les énoncés sur les symétries (division par 2) sont écrits pour ℝ ou ℂ.

## Définitions différentes mais équivalentes (forme la plus complète gardée)
- **D1, dimension finie** (IV.A.1). L7:p56 : il existe une base finie, avec dim {0} = 0 par convention. Autres sources et programme : il existe une famille génératrice finie. On garde cette seconde forme ; la base vide donne dim {0} = 0.
- **D2, hyperplan** (V.E.3, VI.D.2). L7:p61 : sous-espace de dimension n - 1 dans un espace de dimension n. L10:p17, L11:p21 : noyau d'une forme linéaire non nulle. Programme PT : sous-espace admettant une droite comme supplémentaire. La définition générale est le noyau d'une forme linéaire non nulle ; les deux autres formes sont ses caractérisations.
- **D3, supplémentaires** (II.D.3). L3:p2 : F + G = E et intersection nulle ; les autres : existence et unicité de la décomposition.
- **D4, base** (III.C.1). L8:p11 : existence et unicité de la décomposition ; les autres : famille libre et génératrice.
- **D5, application linéaire** (V.A.1). L11:p1 : une seule égalité avec deux scalaires ; les autres : deux conditions.
- **D6, sous-espace vectoriel** (II.A.1). L8:p7 : partie non vide qui est un espace vectoriel pour les mêmes lois ; les autres : contient 0 et stable par les deux lois.
- L8:p8 écrit qu'il n'y a « aucun théorème » sur la réunion : L1 et L2 donnent un exemple et une caractérisation, gardés.

## Hors programme : exclusions relevées dans les deux programmes
- programme_1.md, l. 1391 : « Tout développement théorique sur les espaces de dimension infinie est hors programme. » Concerne III.B.4 (familles libres infinies), III.C.4 (bases infinies), IV.B.5 (caractérisation de la dimension infinie) : `HP PT/PTSI`. Le mot « dimension infinie », les exemples dans 𝕂[X] et les contre-exemples ne portent aucune mention.
- programme_2.md, l. 380 : « Tout développement sur les polynômes d'endomorphisme est hors programme. » Concerne V.C.6 (polynômes en u, polynôme annulateur, lemme des noyaux), VIII.A.6 (bloc obtenu par un polynôme annulateur), IX.D (valeurs propres et polynômes annulateurs, caractérisation par un polynôme scindé à racines simples) : `HP PT/PTSI`. Quand seule la démonstration s'appuie sur ces polynômes : `démonstration HP PT/PTSI`.
- programme_1.md, l. 1004 et 1519 : la définition axiomatique des groupes est hors programme. Le cours n'en donne pas de définition ; GL(E) et ses propriétés sont au programme, sans mention.
- programme_2.md, l. 286-287 : « Pour la somme de plus de trois sous-espaces, toute autre caractérisation est hors programme » (que l'unicité de la décomposition du vecteur nul). Aucune autre caractérisation dans les sources.
- programme_1.md, l. 1646 et programme_2.md, l. 327 : formules de Cramer, groupe symétrique, formes multilinéaires hors programme. Absents des sources ; les systèmes de Cramer sont au programme.
- programme_1.md, l. 1679 et programme_2.md, l. 359 : la notion de comatrice est hors programme. Absente des sources.
- Pas de mention (non exclu noir sur blanc) : dual et bidual, noyaux itérés et décomposition de Fitting, algèbre 𝓛(E), matrices équivalentes et extraites, matrice de Vandermonde, invariance du rang par transposition (résultat admis au programme, preuves gardées ; L14:p13 la dit hors programme), preuve du lemme de L7:p59, diagonalisation (programme de PT).

## Changements locaux de notation à annoncer dans le cours
- Début de la partie V : F désigne désormais l'espace d'arrivée ; un sous-espace vectoriel seul est noté F_1.
- Partie VII : les sous-espaces affines sont notés 𝓥 et 𝓦 (𝓕 et 𝓖 désignent des familles). En VII.A, la direction est notée F ; en VII.B, F redevient l'espace d'arrivée.
- Début de la partie VIII : dim E = p et dim F = n, donc la matrice d'une application linéaire a n lignes et p colonnes ; pour un endomorphisme, dim E = n.
- II.D, V.C.4, V.C.5, V.D.3 : la décomposition selon une somme directe s'écrit x = y + z (x_1, x_2 sont des coordonnées).
- V.C.4, V.C.5, V.D.3, VIII.A.6, IX.B.2 et IX.D : p désigne un projecteur (« Dans la suite, on note p… »). Dans ces points, ne pas employer p pour un nombre de vecteurs, de colonnes ou de sous-espaces : prendre n ou m.
- L7:p61 : la lettre K qui désigne un ensemble d'entiers devient I.
- V.C.6 et IX.D : P désigne un polynôme ; en IX.A, IX.B et pour A = PDP^{-1}, P désigne une matrice de passage. Le préciser au début de chaque point.

## Organisation
- Le chapitre des matrices est partagé en deux parties (VIII et IX) pour garder des parties de taille raisonnable.
- L7:p2-14 (applications linéaires de ℝ^p dans ℝ^n et leurs matrices) est réparti entre I.A.1, VIII.A et VIII.B.
- IX.D (L16:p8-12) introduit la diagonalisation, au programme de PT ; elle est gardée car présente dans les sources.
- Preuves multiples : une ligne par preuve, numérotées « première », « deuxième », « troisième ».
- L'écriture « et principe » signale que la source donne aussi un principe de démonstration.
- Pages sans ligne au tableau : pages de titre et sommaires seulement (L1, L2, L4, L5, L9, L10, L14 : p. 1 ; L8 : p. 2-3).
