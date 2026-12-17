# Décisions du lecteur : Déterminants (maths, PTSI et PT)

## 1. Cadre
- Niveaux : PTSI (programme 1) et PT (programme 2). Les deux programmes ont une section « B - Déterminants » identique mot pour mot (voir `programme_chapitre.md`) ; le programme PT ajoute seulement, dans le commentaire, « le déterminant d'une matrice carrée est nul si et seulement si la famille de ses colonnes est liée ».
- Hors programme : une notion est marquée `HP` si elle est absente des deux programmes ou déclarée hors programme par eux (vocabulaire des formes multilinéaires alternées, groupe symétrique, formules de Cramer, comatrice, formule de changement de base, démonstration de l'existence pour n ⩾ 4). Mention à porter : « (hors programme PTSI et PT) ». Seul le polynôme caractéristique est au programme PT (section Réduction) et absent du programme PTSI : mention « (hors programme PTSI) » (4 lignes).
- Une conséquence immédiate d'une ligne du programme n'est pas marquée HP (det(A^p), matrices semblables, det(λf), det(Id_E)), car elle sert à établir ou traduire une ligne du programme (déterminant d'un endomorphisme). Sont marqués HP les énoncés nouveaux absents des programmes : formule de l'inverse d'une matrice 2 x 2, matrices triangulaires par blocs, morphisme de groupes, rang par les mineurs, orientation d'un espace vectoriel réel.
- Cadre du cours : K = R ou C (programme PT, L1, L4, L8). Le cadre « corps quelconque » de L5 et L6 est gardé et marqué HP (R8).

## 2. Plan
- Ordre du programme (a. déterminant d'une matrice carrée, b. propriétés, c. famille de vecteurs et endomorphisme), précédé d'une partie I sur les dimensions 2 et 3 (cinq sources sur huit commencent ainsi, et le programme demande le lien avec le produit mixte pour n ∈ {2, 3}).
- Les grandes notions hors programme (formes multilinéaires, groupe symétrique et formule explicite, changement de base et orientation, comatrice et Cramer, mineurs et rang, polynôme caractéristique) sont regroupées en partie VI « Compléments », pour garder le corps conforme au programme ; les petites remarques HP (vocabulaire « alterné », blocs, morphisme de groupes) restent à leur place logique avec leur mention.
- Les textes d'introduction (historiques, citation, objectifs, cadre) sont placés en I.A.1, en tête de chapitre.

## 3. Règles de regroupement appliquées
- Fusion seulement si l'énoncé (hypothèses et conclusion) est le même ; la forme retenue est la plus complète. Énoncés voisins mais formulés autrement gardés séparés, par exemple : « une colonne est combinaison linéaire des autres » (R76) et « les colonnes sont liées » (R77) ; « multiplier une colonne par λ ∈ K » (R86) et « dilatation avec λ ≠ 0 » (R87) ; deux définitions de la signature (L6, L7) ; deux variantes de la règle de Sarrus (L1 sur les lignes, L5 et L6 sur les colonnes).
- Les preuves sont rattachées à la ligne de leur énoncé (colonne « décision » ; pages ajoutées dans « sources » pour que les passages les contiennent). Plusieurs preuves différentes : « Première preuve », « Deuxième preuve »… (exemple : triangulaire, R95 ; inversibilité 2 x 2, R31). Les lemmes situés dans une preuve ont leur propre ligne (R106, R253).
- Les preuves à pointillés de L3 (texte à compléter par l'élève) ne donnent que leur principe ; elles sont citées mais ne fournissent pas de démonstration complète.
- Exemples : une ligne par exemple, ou par petit groupe d'exemples de la même source au même endroit, chaque numéro étant nommé dans la ligne.

## 4. Contradictions
- **C1 : définition du déterminant.** L1 p2, L2 p3, L3 p4, L4 p6, L8 p3 : caractérisation par la linéarité par rapport aux colonnes, l'**antisymétrie** (échanger deux colonnes change le signe) et det(In) = 1 (R63). L5 p4 : caractérisation par la linéarité, la propriété « **si deux colonnes sont identiques, le déterminant est nul** » et det(In) = 1 (R64). Nature : axiome (ii) différent. Version du programme officiel (PTSI et PT, a) : l'antisymétrie (R63). Les deux versions sont gardées ; R64 porte la mention de la version officielle. Les sources donnent les deux implications reliant ces propriétés (L1 p3 : l'antisymétrie entraîne la nullité pour deux colonnes égales ; L5 p6 et L6 p2 : la réciproque) ; L6 p5 signale que cela suppose 2 ≠ 0 dans K, ce qui est le cas pour R et C.
- **C2 : sens du mot « mineur ».** L1 p8, L3 p8, L4 p9, L5 p12, L6 p10, L7 p5 : le mineur d'indice (i, j) est Δ_{i,j} = det(A_{i,j}) et le cofacteur est (-1)^{i+j} Δ_{i,j} (R128, R130). L2 p3 : le « mineur d'indices (i0, j0) » est (-1)^{i0+j0} Det(A_{i0j0}), c'est-à-dire le cofacteur des autres sources (R129) ; le théorème 20.3 de L2 est écrit avec ce Δ signé. Programme : silencieux (mineurs et cofacteurs non cités, comatrice hors programme). Les deux versions sont gardées ; la version majoritaire (R128) est celle du cours, et R129 est présentée comme la terminologie de L2, avec sa notation renommée (voir § 6).

Ne sont pas des contradictions (différences de cadre ou de grandeur, énoncés compatibles) : aire orientée = det (L2, L4, L7, L8) et aire = valeur absolue de det (L3, L5) ; déterminant 2 x 2 et 3 x 3 défini sur M2(R), M3(R) chez L4 et sur Mn(K) ailleurs ; Sarrus par lignes ou par colonnes ; dilatation avec λ ≠ 0 et multiplication par tout λ. L'affirmation de L2 p6 (« triangulaire par blocs : produit des coefficients diagonaux ») contredit L6, L7, L8, mais c'est une erreur interne de L2 (sa proposition 20.4 ne parle que des matrices triangulaires) : elle est traitée comme une ligne `ERREUR` (R150), pas comme une contradiction.

## 5. Énoncés à compléter (règle du complément maths)
- R111 : L2 p5 (théorème 20.6) parle de A sans l'introduire : ajouter « Soit A ∈ Mn(K) » (cadre déduit des autres points et du titre).
- R93 : L3 p7, le symbole entre « det(A) = 0 » et « det(B) = 0 » est perdu à la conversion ; l'explication de la source (une opération élémentaire ne change rien, multiplie par -1 ou par λ non nul) donne l'équivalence.
- R105, R120 (L5 p10, p11 : théorème 3 et corollaire 4 sans cadre) : ajouter « Soient A, B ∈ Mn(K) » d'après le texte voisin.
- R87 : L3 p6, « λ ≠ 0 » (symbole perdu à la conversion), confirmé par L5 et L8.

## 6. Notations et changements locaux à annoncer
Voir `notations.md`. Changements à annoncer dans le cours (« Dans la suite, on note… ») :
- en IV.A.1 : la quantité appelée « mineur » par L2 est notée (-1)^{i+j} Δ_{i,j} (cofacteur) ; le C_{ij} de L5 (cofacteur) est écrit (-1)^{i+j} Δ_{i,j} pour éviter la collision avec les colonnes C_j ;
- en II.A et VI.A : l'application de Mn(K) dans K (f chez L1, L2, L6) est notée φ, f étant réservé aux endomorphismes ;
- en V.B : les endomorphismes φ, ψ (L3) et u, v (L6) sont notés f, g ;
- en V.A : les familles (x1, …, xn), X, (a1, …, an), (v1, …, vn) sont notées (u_1, …, u_n), ou \mathcal{F} ;
- dans les exemples : Δ, Δ_n, u_n, d1, d2 deviennent D, D_n, D_1, D_2 (Δ est réservé aux mineurs) ;
- en III.A.2 : l'exposant n de L8 (det(A^n)) est noté p, n étant la taille des matrices ;
- en III.A.1 et IV.B.2 : E désigne une matrice élémentaire (contexte distinct de l'espace vectoriel E des parties V et VI).

## 7. Outils et dépôt
- `couverture.py` lit `cours/maths/determinants/recoupement.md` alors que `passages.py` et `controle.py` lisent `travail/recoupement.md` et `travail/notations.md`. Les fichiers sont écrits à l'emplacement du prompt (`cours/maths/determinants/`) et `travail/recoupement.md`, `travail/notations.md` sont des liens symboliques vers eux, pour que les trois scripts lisent les mêmes fichiers.
- Branche : travail poussé sur la branche de travail autorisée, sans pull request (consigne de ce lancement, qui remplace l'écriture directe sur `main` décrite dans la base commune).
- `squelette.py` a été lancé avec le niveau « PTSI et PT ».
