# Recoupement des notions : Déterminants (maths, PTSI et PT)

Sources : L1 à L8 (`sources/maths/determinants/fichiers.md`). Programmes : `travail/programme_chapitre.md`.
Pas d'extraits (agent 2a non utilisé) : colonne « items » vide. Pages = pages du PDF (balises `<!-- p. N -->`).
Les preuves sont rattachées à la ligne de leur énoncé (colonne « décision » : « preuve(s) … ») ; elles vont à l'Annexe A.
Les exemples vont à l'Annexe B, les méthodes à l'Annexe C (renvoi dans le corps).

Légende de « décision » : « garder Lk » (une seule source) ; « fusion » (même propriété, forme la plus complète) ;
« mixte » (énoncé réunissant les hypothèses explicites de plusieurs sources) ; « HP » (mention à porter à côté du titre :
« (hors programme PTSI et PT) » ou « (hors programme PTSI) » selon la ligne) ; « contradiction Cn » (voir `travail/decisions.md`) ;
« ERREUR » (voir `travail/signalements/lecture.md`) ; « sans correction » (exemple ou exercice sans solution dans la source).

271 lignes, dont 54 marquées HP (4 hors programme PTSI seulement, au programme PT ailleurs).

| id | notion | nature | sources | place | décision | items |
|---|---|---|---|---|---|---|
| R1 | Remarque historique : Maclaurin (1748), Cramer, Vandermonde et Laplace (développements), Cauchy (théorèmes généraux) | remarque | L2:p1 | I.A.1 | garder L2 (encadré historique court en tête de chapitre) | |
| R2 | Remarque historique : Cardan, puis Leibniz et Cramer | remarque | L4:p1 | I.A.1 | garder L4 (encadré historique, distinct de la ligne précédente) | |
| R3 | Citation de Jacobi (1830) sur le but des mathématiques | remarque | L7:p1 | I.A.1 | garder L7 (épigraphe facultative) | |
| R4 | Introduction : le déterminant associe un nombre à n vecteurs de R^n (volume du parallélépipède), à une matrice ; il décide de l'inversibilité et sert aux systèmes linéaires | remarque | L5:p1 | I.A.1 | garder L5 (introduction du chapitre) | |
| R5 | Introduction : visée pratique, calcul sans excès de technicité par opérations élémentaires ou développements | remarque | L7:p1 | I.A.1 | garder L7 (introduction ; rejoint le bandeau du programme) | |
| R6 | Objectifs : montrer l'inversibilité ; calculer par multilinéarité, manipulations de lignes et colonnes, développements ; fonctions polynomiales ; volumes en dimension n | remarque | L2:p2 | I.A.1 | garder L2 (objectifs, à placer près de l'encadré des attendus) | |
| R7 | Cadre du chapitre : K = R ou K = C, n entier naturel non nul (n ⩾ 2 pour la théorie générale) | remarque | L1:p1,L4:p6,L8:p1 | I.A.1 | mixte (cadre du programme PT : K désigne R ou C) | |
| R8 | Cadre général : K corps commutatif (L5) ou corps quelconque (L6), en pratique R ou C | remarque | L5:p1,L6:p1,5 | I.A.1 | HP (hors programme PTSI et PT : le programme fixe K = R ou C) ; L6 p5 suppose la caractéristique différente de 2 dans une preuve, voir C1 | |
| R9 | Définition géométrique : dans le plan muni d'une base orthonormée directe, det(u,v) = norme(u) norme(v) sin(u,v) si u et v non nuls, 0 sinon | définition | L4:p2,L7:p1 | I.A.1 | fusion | |
| R10 | Exemples : det(i,j) = 1, det(j,i) = -1 ; det(i,i) = det(j,j) = 0 | exemple | L4:p2 | I.A.1 | garder L4 | |
| R11 | Terminologie : det(u,v) est aussi appelé produit mixte de u et v, noté [u,v] | définition | L4:p2 | I.A.1 | garder L4 | |
| R12 | Interprétation : det(u,v) est l'aire orientée (algébrique) du parallélogramme engendré par u et v | remarque | L4:p2,L7:p1 | I.A.1 | fusion ; figures L4 p2 et L7 p1 à refaire en TikZ | |
| R13 | Propriété : det(u,v) = 0 si et seulement si u et v sont colinéaires (parallélogramme aplati) | propriété | L4:p2,L7:p1 | I.A.2 | fusion | |
| R14 | Théorème : (u,v) est libre dans R^2 si et seulement si det(u,v) ≠ 0 ; (u,v) est une base de R^2 si et seulement si det(u,v) ≠ 0 | théorème | L4:p2,L7:p1 | I.A.2 | mixte (L4 : libre et base ; L7 : base) | |
| R15 | Proposition : bilinéarité (linéarité à gauche et à droite) et antisymétrie det(v,u) = -det(u,v) | proposition | L4:p3,L7:p1 | I.A.2 | fusion ; preuve L4 p3 | |
| R16 | Théorème : dans une base orthonormée directe, det(u,v) = xy' - yx' (déterminant 2 x 2 des coordonnées) | théorème | L4:p2,L7:p1-2 | I.A.3 | fusion ; preuve L7 p2 | |
| R17 | Rappel : produit vectoriel u ∧ v de deux vecteurs non colinéaires (norme = aire non orientée du parallélogramme, orthogonal au plan, (u,v,u∧v) directe) ; u ∧ v = 0 si colinéaires ; u ∧ v = norme(u) norme(v) valeur absolue de sin(u,v) n1 | définition | L4:p4-5 | I.B.1 | garder L4 (rappel de la section Géométrie du programme PTSI) | |
| R18 | Définition : det(u,v,w) est le produit mixte [u,v,w] = (u ∧ v) · w | définition | L4:p5,L7:p2 | I.B.1 | fusion | |
| R19 | Interprétation : [u,v,w] = A h = V, volume orienté (algébrique) du parallélépipède engendré ; nul si et seulement si u, v, w coplanaires | remarque | L4:p5,L7:p2 | I.B.1 | fusion ; ERREUR L4 p5 « aire orientée » (voir signalements) ; figures L4 p5 et L7 p2 | |
| R20 | Théorème : (u,v,w) est libre dans R^3 si et seulement si det(u,v,w) ≠ 0 ; base de R^3 si et seulement si det(u,v,w) ≠ 0 | théorème | L4:p5,L7:p2 | I.B.2 | mixte ; ERREUR L4 p5 coquille det(u,v) (voir signalements) | |
| R21 | Proposition : trilinéarité et antisymétrie du produit mixte | proposition | L4:p5-6,L7:p2 | I.B.2 | fusion | |
| R22 | Exemples : det(u, v + λv', w) = det(u,v,w) + λ det(u,v',w) ; det(w,v,u) = -det(u,v,w) | exemple | L4:p6 | I.B.2 | garder L4 | |
| R23 | Théorème : expression du produit mixte dans une base orthonormée directe (déterminant 3 x 3 des coordonnées, développé puis en six termes) | théorème | L4:p5,L7:p2 | I.B.3 | fusion (forme la plus complète : L4, avec l'étape développée) | |
| R24 | Définition : déterminant d'une matrice A = (a b ; c d) de M2(R), det(A) = ad - bc | définition | L4:p3 | I.C.1 | garder L4 (cadre M2(R)) | |
| R25 | Proposition : pour A ∈ M2(K), det A = ad - bc (conséquence du théorème fondamental) | proposition | L1:p3,12,L5:p1 | I.C.1 | fusion (L1 écrit A par colonnes (a,b) et (c,d), L5 par lignes : même formule, notation unifiée) ; preuve L1 p12 ; principe de démonstration L1 p3 | |
| R26 | Théorème-définition (n = 2) : il existe une unique application det de M2(K) dans K bilinéaire, antisymétrique, avec det(I2) = 1 ; det(A) = ad - bc | théorème | L8:p1 | I.C.1 | garder L8 | |
| R27 | Remarque : det(A) est le déterminant des vecteurs u = ai + cj et v = bi + dj, c'est-à-dire des colonnes C1, C2 ; bilinéarité et antisymétrie valent pour les matrices ; échanger les colonnes multiplie par -1 | remarque | L4:p3 | I.C.1 | garder L4 | |
| R28 | Remarque : produit des termes de la diagonale principale moins produit des termes de l'autre diagonale (schéma) | remarque | L5:p1 | I.C.1 | garder L5 ; figure L5 p1 | |
| R29 | Exemples : det(I2) = 1 ; déterminant d'une matrice triangulaire 2 x 2 = ad | exemple | L4:p4 | I.C.1 | garder L4 | |
| R30 | Exemple 7 : det((1 2 ; 3 4)) = -2 | exemple | L1:p3 | I.C.1 | garder L1 | |
| R31 | Théorème : A ∈ M2 est inversible si et seulement si det(A) = ad - bc ≠ 0 | théorème | L4:p4 | I.C.1 | garder L4 ; deux preuves L4 p4 (première : endomorphisme associé ; seconde : produit par (d -b ; -c a)) | |
| R32 | Théorème : inverse d'une matrice 2 x 2 : si ad - bc ≠ 0, A^{-1} = (1/(ad - bc)) (d -b ; -c a) | théorème | L8:p2,L7:p6,L6:p11 | I.C.1 | HP (hors programme PTSI et PT : la formule de l'inverse 2 x 2 n'est pas au programme, qui demande l'inverse par opérations élémentaires) ; mixte (L8 énoncé, L7 remarque « très utile », L6 exemple de la formule d'inversion) | |
| R33 | Définition : déterminant d'une matrice de M3(R) par la formule à six termes | définition | L4:p6 | I.C.2 | garder L4 (cadre M3(R)) | |
| R34 | Proposition : pour A ∈ M3(K), formule à six termes (conséquence du théorème fondamental) | proposition | L1:p4,12,L5:p1 | I.C.2 | fusion ; preuve L1 p12 ; principe de démonstration L1 p4 | |
| R35 | Théorème-définition (n = 3) : unique application det de M3(K) dans K trilinéaire, antisymétrique, det(I3) = 1 ; formule aei + bfg + cdh - ceg - bdi - afh | théorème | L8:p2 | I.C.2 | garder L8 | |
| R36 | Remarque : det(A) est le déterminant des vecteurs colonnes, noté det(C1, C2, C3) | remarque | L4:p6 | I.C.2 | garder L4 | |
| R37 | Exemple : det(I3) = 1 | exemple | L4:p6 | I.C.2 | garder L4 | |
| R38 | Règle de Sarrus, version L1 : recopier les deux premières lignes sous la matrice et faire les produits en diagonale avec le signe + ou - | méthode | L1:p4 | I.C.2 | garder L1 (annexe C) ; figure L1 p4 | |
| R39 | Règle de Sarrus, version L5 et L6 : recopier les deux premières colonnes à droite, ajouter les diagonales descendantes, retrancher les diagonales montantes | méthode | L5:p2,L6:p5 | I.C.2 | fusion (L6 : diagonales descendantes et montantes) ; annexe C ; figure L5 p2 ; variante différente de la ligne précédente (pas une contradiction) | |
| R40 | Mise en garde : la règle de Sarrus ne se généralise pas aux matrices de taille différente de 3 | mise en garde | L1:p4,L5:p2 | I.C.2 | fusion (forme la plus complète : L1 « différente de 3 », L5 « supérieure à 3 ») | |
| R41 | Exemple 1 : calcul d'un déterminant 3 x 3 par la règle de Sarrus (résultat -6) | exemple | L5:p2 | I.C.2 | garder L5 | |
| R42 | Exemple 8 : déterminants 3 x 3 triangulaires par la formule | exemple | L1:p4 | I.C.2 | garder L1 | |
| R43 | Exemple 1.1.4 : déterminants d'une matrice 2 x 2 et d'une matrice 3 x 3 | exemple | L3:p4,12 | I.C.2 | garder L3 ; correction manuscrite illisible (L3 p12), à signaler comme exemple sans correction | |
| R44 | Théorème : A ∈ M3(R) est inversible si et seulement si det(A) ≠ 0 | théorème | L4:p6 | I.C.2 | garder L4 (sans preuve dans la source) | |
| R45 | Interprétation (cas réel, plan) : si les colonnes de A sont les coordonnées de u, v dans une base orthonormée directe, det(A) = [u,v] = norme(u) norme(v) sin(u,v), aire algébrique (positive si (u,v) directe) ; det(I2) = 1 aire du carré unité | remarque | L1:p4,L8:p2 | I.C.3 | mixte | |
| R46 | Interprétation (cas réel, espace) : det(A) = [u,v,w] = (u ∧ v) · w ; volume algébrique du parallélépipède (positif si directe), sa valeur absolue est le volume ; det(I3) = 1 volume du cube unité | remarque | L1:p4,L8:p3 | I.C.3 | mixte | |
| R47 | Remarque : pour A ∈ M2(K), la valeur absolue de det(A) est l'aire du parallélogramme construit sur les colonnes ; pour A ∈ M3(K), le volume du parallélépipède ; lien avec le produit mixte | remarque | L3:p4 | I.C.3 | garder L3 | |
| R48 | Proposition 1 : l'aire du parallélogramme engendré par v1, v2 est la valeur absolue de det(v1, v2) | proposition | L5:p2-4 | I.C.3 | garder L5 ; preuve L5 p3-4 (dimension 2) ; figures L5 p2-4 | |
| R49 | Proposition 2 : le volume du parallélépipède engendré par v1, v2, v3 est la valeur absolue de det(v1, v2, v3) | proposition | L5:p3-4 | I.C.3 | garder L5 ; preuve : « cas tridimensionnel analogue » (L5 p4) ; figure L5 p3 | |
| R50 | Remarque : unité d'aire = aire du carré unité de R^2, unité de volume = volume du cube unité de R^3 | remarque | L5:p3 | I.C.3 | garder L5 | |
| R51 | Mini-exercices : déterminants de A, B, AB, A+B, A^{-1}, λA, A^T (tailles 2 et 3) ; aire d'un parallélogramme ; volume d'un parallélépipède | exemple | L5:p4 | I.C.3 | garder L5 ; sans correction | |
| R52 | Exercice 1 : aire du parallélogramme engendré par u = -i + 2j et v = 3i + j et angle orienté (u,v) | exemple | L8:p2 | I.C.3 | garder L8 ; sans correction | |
| R53 | Exercice 2 : volume engendré par (AB, AC, AD) et distance de D au plan (ABC) | exemple | L8:p3 | I.C.3 | garder L8 ; sans correction ; ERREUR « parallélogramme » (voir signalements) | |
| R54 | Notation : une matrice A ∈ Mn(K) de colonnes C1, ..., Cn est notée (C1 ... Cn) | notation | L1:p1,L3:p4,L4:p6,L5:p4,L8:p1 | II.A.1 | fusion (notation unifiée, voir notations.md) | |
| R55 | Définition : f : Mn(K) → K est linéaire par rapport à chacune des colonnes de sa variable lorsque, pour tout j, l'application C ↦ f(C1, ..., C, ..., Cn) (C en j-ème place) est linéaire ; terminologie « linéarité par rapport à la j-ème colonne » | définition | L1:p1,L2:p3,L3:p4,L5:p4-5 | II.A.1 | mixte (L2 dit « multi-linéaire » : vocabulaire HP, voir ligne dédiée) | |
| R56 | Exemples 1 et 2 : linéarité par rapport à la deuxième, puis à la troisième colonne | exemple | L1:p1-2 | II.A.1 | garder L1 | |
| R57 | Remarque : écriture explicite de la linéarité par rapport à une colonne (coefficients λa + μb dans la colonne) | remarque | L3:p4,L5:p5 | II.A.1 | fusion ; ERREUR L3 p4 « première ligne » au lieu de colonne (voir signalements) | |
| R58 | Exemple 1.1.1 : linéarité sur la deuxième colonne et mise en facteur d'un scalaire | exemple | L3:p4 | II.A.1 | garder L3 (calcul donné dans l'énoncé) | |
| R59 | Exemple 2 : mise en facteur de 5 dans une colonne ; linéarité sur la troisième colonne | exemple | L5:p5 | II.A.1 | garder L5 | |
| R60 | Définition : f est antisymétrique par rapport aux colonnes lorsque f(B) = -f(A) pour toute matrice B obtenue à partir de A en échangeant deux colonnes | définition | L1:p2,L2:p3,L3:p4 | II.A.1 | mixte (L3 : remarque « on dit aussi antisymétrique ») | |
| R61 | Remarque : on dit aussi que le déterminant est une forme n-linéaire (multilinéaire) | remarque | L3:p4,L5:p5,L2:p3,7 | II.A.1 | HP (vocabulaire des formes multilinéaires, hors programme PTSI et PT) ; fusion (L2 p7 : « forme n-linéaire alternée ») | |
| R62 | Remarque : il s'agit plutôt d'un théorème, la définition demanderait des objets hors programme | remarque | L3:p4 | II.A.2 | garder L3 | |
| R63 | Théorème fondamental (admis) : il existe une unique application det : Mn(K) → K linéaire par rapport à chacune des colonnes, antisymétrique par rapport aux colonnes, et telle que det(In) = 1 | théorème | L1:p2,L2:p3,L3:p3-4,L4:p6,L8:p3 | II.A.2 | mixte (n ⩾ 2 chez L1, L4, L8) ; contradiction C1 ; version du programme officiel (démonstration pour n ⩾ 4 hors programme ; L3 p3 recopie le programme) | |
| R64 | Théorème 1 (version L5) : unique application det linéaire par rapport à chaque colonne, nulle sur toute matrice ayant deux colonnes identiques, avec det(In) = 1 | théorème | L5:p4,7 | II.A.2 | contradiction C1 (caractérisation par « deux colonnes identiques », différente de celle du programme) ; garder les deux versions ; existence prouvée en VI.B.3, unicité admise (L5 p7) | |
| R65 | Notation : det(A), ou tableau des coefficients entre barres verticales | notation | L1:p2,L2:p3,L3:p4,L5:p4,L6:p7 | II.A.3 | fusion (Det de L2 renommé det) | |
| R66 | Notation : det(A) = det(C1, ..., Cn) où C1, ..., Cn sont les colonnes de A | notation | L2:p7,L5:p4 | II.A.3 | fusion | |
| R67 | Propriété : le déterminant d'une matrice diagonale est le produit des coefficients diagonaux | propriété | L1:p2,L3:p4-5,L5:p6 | II.B.1 | fusion (L1 exemple 4, L3 propriété, L5 corollaire 2) ; preuve L3 p5 (pointillés : principe seul lisible) et calcul L1 p2 | |
| R68 | Exemple 3 : déterminant diagonal 3 x 3 par linéarité successive sur les colonnes | exemple | L1:p2 | II.B.1 | garder L1 | |
| R69 | Exemple 4 (suite) : det(λIn) = λ^n et det((λ)) = λ pour une matrice de taille 1 | exemple | L1:p2 | II.B.1 | garder L1 | |
| R70 | Propriété : det(0n) = 0 et det(In) = 1 | propriété | L5:p5,L6:p7 | II.B.1 | garder L5 | |
| R71 | Exemple 1.1.2 : déterminants d1 (taille 2) et d2 (taille 3) de matrices anti-diagonales de 1 | exemple | L3:p4,12 | II.B.1 | garder L3 ; correction manuscrite illisible (L3 p12) | |
| R72 | Exemple 1.1.3 : déterminants de In, de λIn et de la matrice anti-diagonale Cn | exemple | L3:p4,12 | II.B.1 | garder L3 ; correction manuscrite illisible (L3 p12 ; fragment : ±1 selon n modulo 4) | |
| R73 | Propriété : si l'une des colonnes de A est nulle, det A = 0 | propriété | L1:p3,L8:p3 | II.B.2 | fusion ; preuve L1 p3 | |
| R74 | Propriété : le déterminant d'une matrice ayant deux colonnes égales est nul | propriété | L1:p3,L3:p5,L4:p6-7,L8:p3 | II.B.2 | fusion (énoncé du programme) ; preuves L1 p3, L3 p5, L4 p6-7 (même argument) | |
| R75 | Remarque : on dit que le déterminant est alterné | remarque | L3:p5,L5:p5 | II.B.2 | HP (vocabulaire des formes multilinéaires alternées, hors programme PTSI et PT) ; fusion | |
| R76 | Conséquence : si une colonne de A est combinaison linéaire des autres colonnes, det A = 0 | propriété | L1:p3,L3:p5,L5:p6 | II.B.2 | fusion ; preuves L1 p3, L3 p5 (pointillés) | |
| R77 | Propriété : le déterminant d'une matrice dont les colonnes sont liées est nul | propriété | L4:p6-7 | II.B.2 | garder L4 (formulation voisine de la ligne précédente, non fusionnée) ; preuve L4 p7 | |
| R78 | Exemple 5 : trois déterminants nuls sans calcul (colonnes égales, proportionnelles, demi-somme) | exemple | L1:p3 | II.B.2 | garder L1 | |
| R79 | Propriété : pour A ∈ Mn(K) et λ ∈ K, det(λA) = λ^n det(A) | propriété | L1:p5,L2:p3,L3:p5,L4:p7,L6:p7,L7:p3,L8:p3 | II.B.3 | fusion (énoncé du programme) ; preuves L1 p5, L3 p5 (pointillés), L4 p7 | |
| R80 | Exemples : det(3I2) = 9 et det(2I3) = 8 | exemple | L4:p7 | II.B.3 | garder L4 | |
| R81 | Mise en garde : on n'a aucune formule générale pour det(A + B) | mise en garde | L2:p3 | II.B.3 | garder L2 | |
| R82 | Mise en garde : le déterminant n'est pas linéaire ; en général det(λA + μB) ≠ λ det(A) + μ det(B) | mise en garde | L6:p7 | II.B.3 | garder L6 ; le symbole ≠ a été perdu à la conversion (texte converti « = »), voir signalements | |
| R83 | Mini-exercices : det(-In) ; det(λA) ; invariance par ajout d'une combinaison linéaire des autres colonnes | exemple | L5:p9 | II.B.3 | garder L5 ; sans correction | |
| R84 | Propriété : l'opération Cj ← Cj + λCk (k ≠ j) ne change pas le déterminant | propriété | L1:p3,L3:p5,L4:p7,L5:p5-6,L6:p9,L8:p4 | II.C.1 | fusion ; preuves L1 p3, L4 p7 (ERREUR dans la dernière égalité, voir signalements), L5 p6, L6 p9 | |
| R85 | Propriété : ajouter à une colonne une combinaison linéaire des autres colonnes ne change pas le déterminant | propriété | L1:p3,L2:p7,L3:p5-6,L5:p5,L7:p4,L8:p4 | II.C.1 | fusion ; preuve L3 p6 (pointillés) | |
| R86 | Propriété : multiplier une colonne par un scalaire λ ∈ K multiplie le déterminant par λ | propriété | L1:p6,L2:p7,L4:p7,L7:p4 | II.C.1 | fusion ; découle de la linéarité (L4 p7) | |
| R87 | Propriété : l'opération élémentaire de dilatation Cj ← λCj, avec λ ≠ 0, multiplie le déterminant par λ (L8 : det(A) = (1/λ) det(B)) | propriété | L3:p6,L5:p5,L8:p4 | II.C.1 | fusion (hypothèse λ ≠ 0 des trois sources ; non fusionnée avec la ligne précédente, qui vaut pour tout λ) ; L3 : symbole ≠ perdu à la conversion | |
| R88 | Propriété : échanger deux colonnes change le déterminant en son opposé | propriété | L1:p6,L2:p7,L3:p6,L4:p7,L5:p5-6,L7:p4,L8:p4 | II.C.1 | fusion ; preuve L5 p6 (déduite de la version C1) ; pour L3 et L4 c'est la définition | |
| R89 | Méthode 20.2 : comment manipuler les lignes ou les colonnes d'un déterminant (ajout de combinaison, colonne somme C' + C'', échange, une colonne fois λ, toutes les colonnes fois λ donne λ^n ; mêmes règles sur les lignes) ; remarque : on fait ainsi apparaître des zéros sans changer le déterminant | méthode | L2:p7 | II.C.1 | garder L2 (annexe C) ; L2 y parle de « forme n-linéaire alternée » (vocabulaire HP) | |
| R90 | Remarque : en pratique on ne multiplie presque jamais une colonne par un réel λ ≠ 1 | remarque | L3:p6 | II.C.1 | garder L3 | |
| R91 | Exemple 1.3.1 : déterminants obtenus après des opérations sur les colonnes (à compléter) | exemple | L3:p6,12 | II.C.1 | garder L3 ; correction manuscrite illisible (L3 p12) | |
| R92 | Exemple : effet d'opérations sur les colonnes de déterminants 2 x 2 (échange, mise en facteur, C1 ← C1 - C2) | exemple | L4:p8 | II.C.1 | garder L4 | |
| R93 | Propriété : si A et B sont équivalentes par colonnes, det(A) = 0 si et seulement si det(B) = 0 ; explication par les opérations élémentaires | propriété | L3:p7 | II.C.2 | garder L3 ; symbole d'équivalence perdu à la conversion, sens déduit de l'explication de la source (énoncé complété, voir signalements) | |
| R94 | Exemples 1.3.2 et 1.3.3 : calcul de déterminants (3 x 3 numérique, 2 x 2 littéral) par l'algorithme de Gauss-Jordan sur les colonnes | exemple | L3:p7,12-13 | II.C.2 | garder L3 ; correction manuscrite illisible (L3 p12-13) | |
| R95 | Théorème : le déterminant d'une matrice triangulaire (supérieure ou inférieure) est le produit de ses coefficients diagonaux | théorème | L1:p7,L2:p4,L3:p6,L4:p9-10,L5:p6-7,L6:p8,L7:p4,L8:p4 | II.D.1 | fusion (énoncé du programme) ; preuves : L1 p7 (récurrence et transposition), L4 p10 (développements successifs), L5 p7 (pivot sur les colonnes), L3 p6 (pointillés, même idée que L5), L6 p8 et L7 p4 (formule explicite, HP) | |
| R96 | Remarque : la transposée d'une triangulaire supérieure est triangulaire inférieure, d'où le résultat pour les triangulaires inférieures | remarque | L4:p10 | II.D.1 | garder L4 | |
| R97 | Exemple : déterminant triangulaire 3 x 3 égal à -2 | exemple | L6:p8 | II.D.1 | garder L6 | |
| R98 | Théorème : le déterminant d'une matrice triangulaire par blocs est le produit des déterminants des blocs diagonaux | théorème | L6:p8,L7:p4,L8:p4 | II.D.2 | HP (hors programme PTSI et PT) ; mixte (L6, L7 : r blocs ; L8 : deux blocs, « à savoir ») ; preuves L6 p8, L7 p4 | |
| R99 | Mise en garde : en général det((A B ; C D)) ≠ det(A)det(D) - det(B)det(C), même pour des blocs carrés | mise en garde | L7:p4 | II.D.2 | HP (hors programme PTSI et PT) ; garder L7 | |
| R100 | Exemple : déterminant 4 x 4 triangulaire par blocs égal à 14 | exemple | L6:p8 | II.D.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R101 | Exemple : déterminant 5 x 5 triangulaire par blocs | exemple | L7:p4 | II.D.2 | HP (hors programme PTSI et PT) ; garder L7 | |
| R102 | Définition (rappel) : matrices élémentaires associées aux opérations sur les colonnes (dilatation, transvection, échange), l'opération sur A donnant A E | définition | L5:p9 | III.A.1 | garder L5 (au programme PTSI, section Calcul matriciel) ; figure L5 p9 | |
| R103 | Proposition : det des matrices élémentaires (λ pour la dilatation, 1 pour la transvection, -1 pour l'échange) et det(A E) = det(A) det(E) | proposition | L5:p9-10 | III.A.1 | garder L5 ; preuve L5 p9-10 | |
| R104 | Exemple 6 : une matrice de transvection a pour déterminant 1 | exemple | L1:p3 | III.A.1 | garder L1 | |
| R105 | Théorème : pour A, B ∈ Mn(K), det(AB) = det(A) det(B) | théorème | L1:p5,13,L2:p3,L3:p7,L4:p8,L5:p10-11,L6:p7,L7:p3,L8:p4 | III.A.2 | fusion (énoncé du programme ; démonstration hors programme selon le programme) ; preuves L1 p13 (non exigible), L5 p10-11, L6 p7 (formes alternées) | |
| R106 | Lemme : si φ : Mn(K) → K est linéaire et antisymétrique par rapport aux colonnes, alors φ(M) = φ(In) det M pour tout M | lemme | L1:p13 | III.A.2 | HP (notion générale de forme multilinéaire, hors programme PTSI et PT) ; garder L1 ; preuve L1 p13 | |
| R107 | Remarque : det(AB) = det(A) det(B) = det(BA) | remarque | L1:p5,L3:p7 | III.A.2 | fusion | |
| R108 | Propriété : det(A^p) = (det A)^p pour tout p ∈ N | propriété | L1:p5,L8:p4 | III.A.2 | fusion (L1 exemple 9, L8 propriété 3 ; exposant n de L8 renommé p) | |
| R109 | Exemple : déterminant d'un produit de deux matrices 2 x 2 (égal à -48) calculé de deux façons | exemple | L4:p8 | III.A.2 | garder L4 | |
| R110 | Remarque : la restriction de det à GLn(K) est un morphisme de groupes de GLn(K) dans K* | remarque | L6:p7 | III.A.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R111 | Théorème : A ∈ Mn(K) est inversible si et seulement si det(A) ≠ 0 | théorème | L1:p5,L2:p5,L3:p7,L4:p8,L5:p11,L6:p7-8,L7:p3,L8:p4 | III.B.1 | fusion (énoncé du programme ; L2 parle de A sans l'introduire, énoncé à compléter) ; preuves L1 p5, L4 p8, L5 p11, L6 p8, L3 p7 (pointillés, ERREUR ou perte de ≠, voir signalements) | |
| R112 | Remarque : det(A) = 0 si et seulement si la famille des colonnes de A est liée | remarque | L3:p3,L8:p4 | III.B.1 | garder L8 (commentaire du programme PT, aussi recopié L3 p3) | |
| R113 | Mise en garde : cette caractérisation ne permet pas de calculer l'inverse | mise en garde | L3:p7 | III.B.1 | garder L3 | |
| R114 | Exemple 11 : déterminant d'une matrice égale à In sauf la dernière colonne (λ1, ..., λn), égal à λn | exemple | L1:p5 | III.B.1 | garder L1 | |
| R115 | Exemples 1.4.1 et 1.4.2 : inversibilité d'une matrice 3 x 3 ; condition nécessaire et suffisante pour une matrice 2 x 2 | exemple | L3:p7,13 | III.B.1 | garder L3 ; correction manuscrite illisible (L3 p13) | |
| R116 | Propriété : si A est inversible, det(A^{-1}) = 1/det(A) | propriété | L1:p5,L2:p5,L3:p7,L4:p8,L5:p11,L6:p7,L7:p3,L8:p4 | III.B.2 | fusion (énoncé du programme) ; preuves L1 p5, L4 p8, L5 p11, L3 p7 (démonstration à connaître, pointillés ; ERREUR ou perte de ≠, voir signalements) | |
| R117 | Exemple 10 : pour A ∈ GLn(K), det(A^p) = (det A)^p pour tout p ∈ Z | exemple | L1:p5 | III.B.2 | garder L1 | |
| R118 | Propriété : deux matrices semblables ont le même déterminant | propriété | L1:p6,L3:p8,L4:p8-9,L5:p11,L6:p7-8,L7:p3,L8:p5 | III.B.3 | fusion ; preuves L1 p6 (et remarque : autre preuve), L4 p9, L5 p11, L6 p8, L3 p8 (pointillés) | |
| R119 | Mise en garde : la réciproque est fausse | mise en garde | L8:p5 | III.B.3 | garder L8 | |
| R120 | Théorème : pour A ∈ Mn(K), det(A^T) = det(A) | théorème | L1:p6,13-14,L2:p3,L3:p8,L4:p8,L5:p11-12,L6:p7-8,L7:p3,L8:p5 | III.C.1 | fusion (énoncé du programme ; démonstration hors programme selon le programme) ; preuves L1 p13-14 (non exigible), L5 p12, L6 p8 (formule explicite, HP) | |
| R121 | Exemple : déterminant d'une matrice 2 x 2 et de sa transposée | exemple | L4:p8 | III.C.1 | garder L4 | |
| R122 | Exemple 12 : une matrice antisymétrique de taille impaire a un déterminant nul | exemple | L1:p6 | III.C.1 | garder L1 | |
| R123 | Remarque : le déterminant vérifie les mêmes propriétés vis-à-vis des lignes que des colonnes (linéarité et antisymétrie par rapport aux lignes) | remarque | L1:p6,L2:p7,L3:p8,L4:p8,L5:p12,L6:p7,L7:p3,L8:p5 | III.C.2 | fusion (commentaire du programme) | |
| R124 | Règles sur les lignes et les colonnes : deux lignes ou colonnes identiques, échange, ligne ou colonne combinaison linéaire des autres, ligne ou colonne nulle, ajout d'une combinaison linéaire, multiplication par λ | propriété | L1:p6,L3:p8,L8:p5 | III.C.2 | mixte | |
| R125 | Opérations élémentaires sur les lignes : Li ← λLi (λ ∈ K) multiplie par λ, Li ← Li + λLj (j ≠ i) ne change rien, Li ↔ Lj change le signe | propriété | L4:p10,L6:p9 | III.C.2 | fusion (L6 : énoncé commun lignes et colonnes) | |
| R126 | Opérations élémentaires sur les lignes (version L5) : Li ← λLi avec λ ≠ 0, Li ← Li + λLj, Li ↔ Lj | propriété | L5:p12 | III.C.2 | garder L5 (hypothèse λ ≠ 0 de la dilatation ; non fusionnée avec la ligne précédente) | |
| R127 | Notation : A_{i,j} désigne la matrice extraite de A en supprimant la i-ème ligne et la j-ème colonne | notation | L2:p3,L5:p7,12,L7:p5,L8:p5 | IV.A.1 | fusion (notation unifiée) | |
| R128 | Définition : le mineur d'indice (i,j) de A est le déterminant Δ_{i,j} de la matrice extraite A_{i,j} (L5 : mineur d'ordre n - 1) | définition | L1:p8,L3:p8,L4:p9,L5:p12,L6:p10,L7:p5 | IV.A.1 | fusion ; contradiction C2 (L2) | |
| R129 | Définition (version L2) : le mineur d'indices (i0,j0) est (-1)^{i0+j0} Det(A_{i0j0}) | définition | L2:p3 | IV.A.1 | contradiction C2 (ce que les autres sources appellent cofacteur) ; programme silencieux ; garder les deux versions | |
| R130 | Définition : le cofacteur d'indice (i,j) est (-1)^{i+j} Δ_{i,j} | définition | L1:p8,L5:p12,L6:p10,L7:p5 | IV.A.1 | fusion | |
| R131 | Figure : matrice A et matrice extraite A_{i,j} (ligne i et colonne j enlevées) | figure | L3:p8,L5:p13 | IV.A.1 | fusion ; tableau ou TikZ | |
| R132 | Tableau des signes (-1)^{i+j} en damier, en commençant par + pour le coefficient (1,1) | remarque | L2:p6,L3:p8,L5:p13,L6:p10 | IV.A.1 | fusion ; ERREUR L3 p8 « en haut à droite » (voir signalements) | |
| R133 | Exemple : Δ_{1,1} = -3 et Δ_{2,3} = -6 pour la matrice (1 2 3 ; 4 5 6 ; 7 8 9) | exemple | L4:p9 | IV.A.1 | garder L4 | |
| R134 | Exemple 5 : matrices extraites A11, A32 et cofacteurs correspondants | exemple | L5:p13 | IV.A.1 | garder L5 | |
| R135 | Exemple : A_{2,3}, mineur -6 et cofacteur 6 pour la matrice (1 2 3 ; 4 5 6 ; 7 8 9), et sa comatrice | exemple | L7:p5 | IV.A.1 | garder L7 (la partie comatrice est HP, hors programme PTSI et PT) | |
| R136 | Théorème : développement par rapport à la colonne j, det A = somme sur i de (-1)^{i+j} a_{i,j} Δ_{i,j}, et par rapport à la ligne i | théorème | L1:p8,14,L2:p3,L3:p8,L4:p9,L5:p13-14,L6:p9-10,L7:p5,L8:p5 | IV.A.2 | fusion (énoncé du programme ; démonstration non exigible) ; preuves L1 p14 (colonne puis transposition, L1 p8), L5 p14 (existence et transposition), L6 p9 (calcul) | |
| R137 | Remarque : un déterminant de taille n est une combinaison linéaire de déterminants de taille n - 1, ceux de matrices extraites | remarque | L6:p10 | IV.A.2 | garder L6 | |
| R138 | Proposition : si A = (A' * ; 0 ... 0 a_{n,n}), alors det A = a_{n,n} det A' | proposition | L1:p7,14 | IV.A.2 | garder L1 ; preuve L1 p14 (non exigible) | |
| R139 | Corollaire : si A = (A' 0 ; * ... * a_{n,n}) (dernière colonne nulle sauf a_{n,n}), alors det A = a_{n,n} det A' | corollaire | L1:p7 | IV.A.2 | garder L1 ; preuve L1 p7 | |
| R140 | Remarque : on retrouve le déterminant d'une matrice triangulaire par développement | remarque | L7:p5 | IV.A.2 | garder L7 | |
| R141 | Exemple 14 : développement d'un déterminant 3 x 3 suivant la troisième colonne | exemple | L1:p9 | IV.A.2 | garder L1 | |
| R142 | Exemple : déterminant 4 x 4 développé selon la deuxième ligne (résultat 6) | exemple | L4:p9 | IV.A.2 | garder L4 | |
| R143 | Exemple 7 : déterminant 4 x 4 développé selon la deuxième colonne (résultat 83) | exemple | L5:p14 | IV.A.2 | garder L5 | |
| R144 | Exemple : développement du déterminant de (1 4 7 ; 2 5 8 ; 3 6 9) selon la première colonne, nul : matrice non inversible | exemple | L6:p10 | IV.A.2 | garder L6 | |
| R145 | Exemples : déterminant 4 x 4 développé selon L2 (résultat -48) ; un déterminant 3 x 3 à coefficients affines en x est un polynôme de degré au plus 3 | exemple | L7:p5 | IV.A.2 | garder L7 | |
| R146 | Mini-exercices : matrices extraites, mineurs, cofacteurs ; déterminants par développement ; déterminant triangulaire par développement | exemple | L5:p15-16 | IV.A.2 | garder L5 ; sans correction (la question sur l'inverse par comatrice est HP) | |
| R147 | Remarque : retrouver les déterminants de taille 2 et 3 par développement (première colonne pour la taille 2, troisième ou dernière colonne pour la taille 3) ; on peut développer suivant la rangée de son choix | remarque | L1:p9,L2:p6 | IV.A.3 | fusion | |
| R148 | Exemple 6 : retrouver la formule 3 x 3 par développement suivant la première ligne | exemple | L5:p14 | IV.A.3 | garder L5 | |
| R149 | Remarque : calculer le produit mixte de trois vecteurs revient à développer selon la colonne C1 | remarque | L3:p8 | IV.A.3 | garder L3 | |
| R150 | Méthodes de calcul pratique : produit en croix (taille 2) ; matrice triangulaire « ou triangulaire par blocs » ; triangulation par opérations ; développement ; méthode implicite par récurrence | méthode | L2:p6 | IV.B.1 | garder L2 (annexe C) ; ERREUR sur les blocs (voir signalements) | |
| R151 | Point méthode : pivot de Gauss vers une triangulaire ; zéros puis développement ; somme constante des lignes ; récurrence | méthode | L8:p6 | IV.B.1 | garder L8 (annexe C) | |
| R152 | Point méthode : les règles de transformation servent à prouver qu'un déterminant est nul ou à faire apparaître des zéros avant de développer | méthode | L1:p7 | IV.B.1 | garder L1 (annexe C) | |
| R153 | Remarque : on s'intéresse surtout à la nullité d'un déterminant, d'où l'intérêt d'une forme factorisée (triangulation) | remarque | L2:p9 | IV.B.1 | garder L2 | |
| R154 | Remarque : privilégier la méthode du pivot, qui donne des résultats factorisés ; développer selon une rangée riche en zéros | remarque | L6:p10 | IV.B.1 | garder L6 | |
| R155 | Méthode : calcul par triangulation, avec les pièges L1 ← L2 - L1 (multiplie par -1) et C3 ← 2C3 - C1 - C2 (multiplie par 2) ; utile pour factoriser | méthode | L2:p8 | IV.B.2 | garder L2 (annexe C) | |
| R156 | Exemple : déterminant 3 x 3 par triangulation (résultat -9) | exemple | L2:p8 | IV.B.2 | garder L2 | |
| R157 | Méthode : algorithme de Gauss avec matrices élémentaires, T = A E1 ... Er donne det T = det A det E1 ... det Er | méthode | L5:p10 | IV.B.2 | garder L5 (annexe C) | |
| R158 | Exemple 3 : déterminant 3 x 3 par pivot sur les colonnes (résultat 165) | exemple | L5:p10 | IV.B.2 | garder L5 | |
| R159 | Méthode : se ramener à une matrice triangulaire par opérations élémentaires sur les lignes ou les colonnes, en tenant compte de leurs effets | méthode | L4:p10,L7:p4 | IV.B.2 | fusion (L7 : triangulaires ou diagonales, éventuellement par blocs) ; annexe C | |
| R160 | Remarque : de la triangulaire au cas général par échelonnement, procédé similaire à Gauss-Jordan | remarque | L3:p6-7 | IV.B.2 | garder L3 | |
| R161 | Remarque : on peut calculer un déterminant par l'algorithme du pivot de Gauss sur les lignes | remarque | L8:p5 | IV.B.2 | garder L8 | |
| R162 | Exemple : déterminant 4 x 4 (2 -8 6 8 ; ...) par opérations successives, résultat -36 (L7 : la famille des colonnes est une base de R^4) | exemple | L4:p10,L7:p5 | IV.B.2 | fusion (même exemple) ; solution L4 p10 | |
| R163 | Exemple : déterminant 4 x 4 par opérations sur lignes et colonnes (résultat 2) | exemple | L6:p9 | IV.B.2 | garder L6 | |
| R164 | Méthode : pour un déterminant régulier, commencer par L1 ← L1 + ... + Ln ou C1 ← C1 + ... + Cn et factoriser la valeur constante obtenue | méthode | L6:p9,L8:p6 | IV.B.2 | garder L6 (annexe C ; même idée que le point 3 de L8 p6) | |
| R165 | Exemple : det((a b b ; b a b ; b b a)) = (a + 2b)(b - a)^2 | exemple | L6:p9 | IV.B.2 | garder L6 | |
| R166 | Exemple 13 : forme factorisée du déterminant de Vandermonde 3 x 3 par opérations sur les lignes | exemple | L1:p8 | IV.B.2 | garder L1 | |
| R167 | Mini-exercices : déterminants par opérations élémentaires (matrices triangulaires, Vandermonde 4 x 4, matrice en j = e^{2iπ/3}) | exemple | L5:p12 | IV.B.2 | garder L5 ; sans correction | |
| R168 | Exercice 3 : déterminant 4 x 4 numérique | exemple | L8:p4 | IV.B.2 | garder L8 ; sans correction | |
| R169 | Exercice 5 : déterminant 5 x 5 à diagonale a et coefficients b | exemple | L8:p5 | IV.B.2 | garder L8 ; sans correction | |
| R170 | Point méthode : combiner opérations élémentaires (faire apparaître des zéros) et développement suivant une rangée riche en zéros | méthode | L1:p8 | IV.B.3 | garder L1 (annexe C) | |
| R171 | Méthode 20.1 : comment calculer le déterminant d'une matrice carrée (zéros, développement, itération jusqu'à la taille 2) | méthode | L2:p7 | IV.B.3 | garder L2 (annexe C) | |
| R172 | Remarque : la méthode de développement en pratique (rangée avec le plus de zéros et de coefficients simples, signes, matrices extraites) | remarque | L3:p8 | IV.B.3 | garder L3 | |
| R173 | Remarque : en pratique, faire apparaître une ligne ou une colonne de zéros sauf une valeur | remarque | L3:p9 | IV.B.3 | garder L3 | |
| R174 | Remarque : le développement ramène une taille n à n déterminants de taille n - 1, soit n! sous-déterminants ; utile seulement avec beaucoup de zéros, après opérations élémentaires | remarque | L5:p14 | IV.B.3 | garder L5 | |
| R175 | Exemple : déterminant 4 x 4 par L1 ← L1 + L3 puis développement (résultat 4) | exemple | L6:p10 | IV.B.3 | garder L6 | |
| R176 | Exemples 1.6.1, 1.6.2, 1.6.3 : déterminants D1 (3 x 3) et D2 (4 x 4) par développement, déterminant 2 x 2, reprise avec des zéros | exemple | L3:p9,13 | IV.B.3 | garder L3 ; correction manuscrite illisible (L3 p13) | |
| R177 | Méthode 20.3 : calcul d'un déterminant d'ordre n par récurrence (développer pour relier D_n à D_{n-1} et D_{n-2}, puis conditions initiales) | méthode | L2:p6,8 | IV.B.4 | garder L2 (annexe C) | |
| R178 | Notation : on indique en indice l'ordre d'un déterminant | notation | L2:p9 | IV.B.4 | garder L2 | |
| R179 | Exemple : déterminant tridiagonal de 1, D_n = D_{n-1} - D_{n-2}, D_n = cos(nπ/3) + sin(nπ/3)/racine(3), suite 6-périodique | exemple | L2:p8-9 | IV.B.4 | garder L2 (u_n de la source renommé D_n) | |
| R180 | Exemple : déterminant tridiagonal (3, 2, 1) égal à 2^{n+1} - 1 | exemple | L6:p10 | IV.B.4 | garder L6 ; preuve dans la source (récurrence) | |
| R181 | Exemple : déterminant de Vandermonde, égal au produit des (x_j - x_i) pour i < j ; matrice inversible si et seulement si les x_i sont distincts | exemple | L6:p12 | IV.B.4 | garder L6 ; preuve dans la source (polynôme en X) | |
| R182 | Exercice 6 : déterminant 4 x 4 et déterminant anti-diagonal Δn | exemple | L8:p5 | IV.B.4 | garder L8 (Δn renommé D_n) ; sans correction | |
| R183 | Définition : déterminant de la famille (u1, ..., un) dans la base B, det_B(u1, ..., un) = det Mat_B(u1, ..., un) | définition | L1:p9,L2:p4,L3:p9,L4:p11,L8:p6,L6:p7 | V.A.1 | fusion (L6 : théorème de lien, sa définition par la formule explicite est en VI.B.2) | |
| R184 | Remarque : det_B(u1, ..., un) est le déterminant des coordonnées des u_j rangées en colonnes | remarque | L3:p9,L8:p6 | V.A.1 | fusion | |
| R185 | Mise en garde : le déterminant d'une famille dépend de la base ; il n'est défini que pour n vecteurs, n = dim E | mise en garde | L3:p9,L6:p5,L8:p6 | V.A.1 | fusion | |
| R186 | Théorème (dimensions 2 et 3) : det_B(x,y) = x1 y2 - x2 y1 ; det_B(x,y,z) par la règle de Sarrus | théorème | L6:p5 | V.A.1 | garder L6 ; énoncé au programme, preuve par le groupe symétrique (HP) | |
| R187 | Exemple 15 : det_B(B) = 1 | exemple | L1:p9 | V.A.1 | garder L1 | |
| R188 | Exemple 16 : si B est la base canonique de K^n et C1, ..., Cn les colonnes de A, det A = det_B(C1, ..., Cn) | exemple | L1:p9 | V.A.1 | garder L1 | |
| R189 | Exemple 2.1 : déterminant de (u,v) dans la base canonique puis dans la base (u,v) | exemple | L3:p9,13 | V.A.1 | garder L3 ; correction manuscrite illisible (L3 p13) | |
| R190 | Exercice 7 : montrer que (u1,u2) est une base de R^2 et calculer det dans cette base de (v1,v2) | exemple | L8:p6 | V.A.1 | garder L8 ; sans correction | |
| R191 | Proposition : det_B(u1, ..., un) est inchangé si l'on ajoute à l'un des vecteurs une combinaison linéaire des autres | proposition | L1:p9,L3:p9 | V.A.2 | fusion | |
| R192 | Propriétés : det_B est linéaire par rapport à chaque vecteur, nul si deux vecteurs sont égaux, changé en son opposé par l'échange de deux vecteurs | propriété | L3:p9 | V.A.2 | garder L3 | |
| R193 | Théorème : (u1, ..., un) est une base de E si et seulement si det_B(u1, ..., un) ≠ 0 | théorème | L1:p9,15,L2:p5,L3:p9,L4:p11,L5:p17-18,L6:p6,L7:p3,L8:p7 | V.A.3 | fusion (énoncé du programme) ; preuves L1 p15, L4 p11, L5 p18, L6 p6, L3 p9 (pointillés) | |
| R194 | Théorème : (u1, ..., un) est liée si et seulement si det_B = 0, libre si et seulement si det_B ≠ 0 | théorème | L4:p11,L7:p3,L8:p7 | V.A.3 | mixte (L7 : libre, base, déterminant non nul ; L8 : remarque sur les familles liées) ; preuve L4 p11 | |
| R195 | Corollaire : n vecteurs de R^n forment une base si et seulement si le déterminant de leurs coordonnées est non nul | corollaire | L5:p17 | V.A.3 | garder L5 | |
| R196 | Exemples 2.3 et 2.4 : justifier qu'une famille de R^3 est une base, qu'une autre est liée | exemple | L3:p9,14 | V.A.3 | garder L3 ; correction manuscrite illisible (L3 p14) | |
| R197 | Exemple 10 : valeurs de a, b pour lesquelles trois vecteurs forment une base de R^3 (a^3 ≠ -b^3) ; exercice : a^3 + b^3 = 0 si et seulement si a = -b | exemple | L5:p17-18 | V.A.3 | garder L5 ; l'exercice final est sans correction | |
| R198 | Exercice 4 : valeurs de m pour lesquelles (u1, u2, u3) engendre R^3 | exemple | L8:p4 | V.A.3 | garder L8 ; sans correction | |
| R199 | Exercice 8 : polynômes P tels que (X^2 + 1, X^2 + X, P) soit une base de R2[X] | exemple | L8:p7 | V.A.3 | garder L8 ; sans correction | |
| R200 | Mini-exercices : système à paramètre, base de R^3, rang selon des paramètres | exemple | L5:p20-21 | V.A.3 | garder L5 ; sans correction (la question de rang relève de VI.E) | |
| R201 | Interprétation : dans R^2, det_B(x1,x2) est l'aire algébrique du parallélogramme (signe selon l'angle) ; dans R^3, volume algébrique ; base si et seulement si non colinéaires, non coplanaires | remarque | L2:p4 | V.A.4 | garder L2 ; figures L2 p4 | |
| R202 | Aires et volumes orientés par rapport à une base directe B (unité), det_B(B) = 1, orientation, exemples ; caractérisation des bases, caractère alterné, antisymétrie, multilinéarité, caractérisation de l'orientation (base directe si et seulement si det_B > 0) | remarque | L6:p1 | V.A.4 | garder L6 (motivation géométrique) ; figures L6 p1 | |
| R203 | Figures : aires de parallélogrammes (base fois hauteur) et valeurs des déterminants correspondants | figure | L6:p6 | V.A.4 | garder L6 ; figures L6 p6 | |
| R204 | Proposition : le déterminant de la matrice de f dans une base de E ne dépend pas de la base | théorème | L1:p10,15,L2:p5,L3:p9-10,L4:p11,L6:p13,L7:p6,L8:p7 | V.B.1 | fusion ; preuves L1 p15, L4 p11 (remarque), L6 p13, L3 p10 (pointillés) | |
| R205 | Définition : le déterminant de f est det f = det Mat_B(f) pour n'importe quelle base B | définition | L1:p10,L2:p5,L3:p10,L4:p11,L6:p13,L7:p6,L8:p7 | V.B.1 | fusion | |
| R206 | Motivation : un endomorphisme multiplie les aires orientées par le déterminant de sa matrice (exemple de R^2, facteur 2) | remarque | L6:p12 | V.B.1 | garder L6 ; figure L6 p12 | |
| R207 | Remarque : si B = (e1, ..., en), det f = det_B(f(e1), ..., f(en)) | remarque | L1:p10,L6:p13 | V.B.1 | fusion | |
| R208 | Mise en garde : seul le déterminant d'un endomorphisme est ainsi défini ; il ne dépend pas d'une base, contrairement à celui d'une famille | mise en garde | L6:p13 | V.B.1 | garder L6 | |
| R209 | Théorème : si f_A est l'endomorphisme de K^n canoniquement associé à A, det(f_A) = det(A) | théorème | L6:p13 | V.B.1 | garder L6 ; preuve L6 p13 | |
| R210 | Propriété : det(Id_E) = 1 | propriété | L1:p10,L3:p10,L4:p11,L7:p6 | V.B.1 | fusion (L1 exemple 17) ; preuve L3 p10 | |
| R211 | Exemple 18 : une homothétie de rapport λ a pour déterminant λ^n | exemple | L1:p10 | V.B.1 | garder L1 | |
| R212 | Exemple 19 : endomorphisme f(e_i) = e_{i+1}, f(e_n) = e_1 ; det f = (-1)^{n-1} | exemple | L1:p10-11 | V.B.1 | garder L1 | |
| R213 | Exemple 3.1 : déterminant de M ↦ M^T sur M2(R) | exemple | L3:p10 | V.B.1 | garder L3 ; sans correction lisible | |
| R214 | Remarque : pour calculer le déterminant d'un endomorphisme, on se ramène presque toujours à un calcul matriciel | remarque | L7:p6 | V.B.1 | garder L7 | |
| R215 | Propriété : det(f ∘ g) = det f det g | propriété | L1:p11,15,L3:p10-11,L4:p11,L6:p13,L7:p6,L8:p7 | V.B.2 | fusion ; preuves L1 p15, L6 p13, L3 p10-11 (pointillés) | |
| R216 | Remarque : det(f ∘ g) = det(g ∘ f), même si en général f ∘ g ≠ g ∘ f | remarque | L1:p11,L3:p10 | V.B.2 | fusion (L1 exemple 20) | |
| R217 | Propriété : det(λf) = λ^n det f | propriété | L1:p11,15,L6:p13,L7:p6,L8:p7 | V.B.2 | fusion ; preuve L1 p15 | |
| R218 | Théorème : pour toute base B et toute famille X de n vecteurs, det_B(f(X)) = det(f) det_B(X) | théorème | L6:p13 | V.B.2 | garder L6 ; preuve L6 p13 | |
| R219 | Exemple 21 : s'il existe f ∈ L(E) avec f^2 = -Id_E (E réel), alors dim E est paire | exemple | L1:p11 | V.B.2 | garder L1 | |
| R220 | Mise en garde : le déterminant n'est pas linéaire sur L(E) ; en général det(λf + μg) ≠ λ det f + μ det g | mise en garde | L6:p13 | V.B.2 | garder L6 ; symbole ≠ perdu à la conversion (voir signalements) | |
| R221 | Remarque : la restriction de det à GL(E) est un morphisme de groupes de GL(E) dans K* | remarque | L6:p13 | V.B.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R222 | Théorème : f est un automorphisme de E si et seulement si det f ≠ 0 ; alors det(f^{-1}) = 1/det f | théorème | L1:p11,15,L2:p5,L3:p10-11,L4:p11,L6:p13,L7:p6,L8:p7 | V.B.3 | mixte (L3, L4 : caractérisation ; L3 p11 : conséquence sur f^{-1}) ; ERREUR L4 p11 « f ∈ GL(E) » (voir signalements) ; preuves L1 p15, L6 p13, L3 p10-11 (pointillés) | |
| R223 | Méthode 20.4 : utiliser le déterminant pour montrer qu'une matrice est inversible ou qu'un endomorphisme est un automorphisme | méthode | L2:p9 | V.B.3 | garder L2 (annexe C) | |
| R224 | Exemple : f : P ↦ X^n P(1/X) est un automorphisme de R_n[X] (matrice anti-diagonale, déterminant (-1)^{n(n+1)/2}) | exemple | L2:p9-10 | V.B.3 | garder L2 (Δ_{n+1} renommé D_{n+1}) ; observation de conversion sur Δ1 omis (voir signalements) | |
| R225 | Exercice 9 : f(P) = P(X+1) - P' induit un automorphisme de R3[X] | exemple | L8:p7 | V.B.3 | garder L8 ; sans correction | |
| R226 | Théorème de synthèse : f bijective, A inversible, rg(A) = n, det(A) = det(f) ≠ 0, (f(e1), ..., f(en)) base, det_B(f(e1), ..., f(en)) ≠ 0 sont équivalents | théorème | L7:p6 | V.B.4 | garder L7 | |
| R227 | Définition : application n-linéaire (bilinéaire, trilinéaire), forme n-linéaire | définition | L6:p2 | VI.A.1 | HP (hors programme PTSI et PT) ; garder L6 | |
| R228 | Exemples d'applications bilinéaires : produit scalaire, produit vectoriel, (λ,x) ↦ λx, produit dans une algèbre, produit matriciel, composition | exemple | L6:p2 | VI.A.1 | HP (hors programme PTSI et PT) ; garder L6 | |
| R229 | Définition : forme multilinéaire alternée (nulle sur toute famille dont deux vecteurs sont égaux) | définition | L6:p2 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R230 | Théorème : une forme n-linéaire alternée est nulle sur toute famille liée, inchangée par ajout d'une combinaison linéaire des autres variables, antisymétrique | théorème | L6:p2 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L6 ; preuve L6 p2 | |
| R231 | Calcul : f(x1, ..., xn) = somme sur σ de produit des a_{σ(i),i} fois f(e_{σ(1)}, ..., e_{σ(n)}) ; exemples pour n = 4 | remarque | L6:p3 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R232 | Remarque : le déterminant est la seule forme multilinéaire alternée valant 1 en In ; les autres en sont des multiples scalaires | remarque | L5:p5 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L5 | |
| R233 | Théorème : toute forme n-linéaire alternée f vérifie f = f(B) det_B ; les formes n-linéaires alternées forment une droite vectorielle | théorème | L6:p5 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L6 ; preuve L6 p5 | |
| R234 | Théorème : det_B est l'unique forme n-linéaire alternée sur E valant 1 en B ; les formes n-linéaires alternées sont proportionnelles | théorème | L7:p3 | VI.A.2 | HP (hors programme PTSI et PT) ; garder L7 (forme voisine de la ligne précédente, non fusionnée) | |
| R235 | Théorème : S_n est engendré par les transpositions ; décomposition non unique, parité du nombre de transpositions invariante | théorème | L6:p3,L7:p2 | VI.B.1 | HP (hors programme PTSI et PT : groupe symétrique) ; mixte ; preuve L6 p3 | |
| R236 | Exemple : décomposition d'une permutation de S5 en produit de transpositions | exemple | L7:p2 | VI.B.1 | HP (hors programme PTSI et PT) ; garder L7 | |
| R237 | Définition-théorème : signature ε, unique morphisme de S_n dans {±1} valant -1 sur les transpositions ; permutations paires et impaires | définition | L6:p3-4 | VI.B.1 | HP (hors programme PTSI et PT) ; garder L6 ; preuve L6 p4 | |
| R238 | Définition : ε(σ) = 1 si le nombre de transpositions d'une décomposition est pair, -1 sinon ; ε est un morphisme de groupes | définition | L7:p2 | VI.B.1 | HP (hors programme PTSI et PT) ; garder L7 (définition différente de la ligne précédente, non fusionnée) | |
| R239 | Théorème : la signature d'un p-cycle est (-1)^{p-1} ; exemple | théorème | L6:p4 | VI.B.1 | HP (hors programme PTSI et PT) ; garder L6 ; preuve L6 p4 | |
| R240 | Théorème : pour une forme n-linéaire alternée f et σ ∈ S_n, f(x_{σ(1)}, ..., x_{σ(n)}) = ε(σ) f(x1, ..., xn) | théorème | L6:p4 | VI.B.1 | HP (hors programme PTSI et PT) ; garder L6 ; preuve L6 p4 | |
| R241 | Définition-théorème : det_B(X) = somme sur σ ∈ S_n de ε(σ) produit des a_{σ(i),i} ; det_B est n-linéaire alternée et det_B(B) = 1 | définition | L6:p5,L7:p3 | VI.B.2 | HP (hors programme PTSI et PT) ; mixte ; preuve L6 p5 (caractéristique différente de 2) | |
| R242 | Définition : det(A) = somme sur σ de ε(σ) produit des a_{σ(i),i}, déterminant des colonnes dans la base canonique ; det(A) est un polynôme en les coefficients | définition | L6:p7,L7:p3 | VI.B.2 | HP (hors programme PTSI et PT) ; mixte | |
| R243 | Remarque : par invariance par transposition, on peut remplacer a_{σ(i),i} par a_{i,σ(i)} dans la formule | remarque | L6:p7 | VI.B.2 | HP (hors programme PTSI et PT) ; garder L6 | |
| R244 | Théorème : existence du déterminant par récurrence (det((a)) = a ; formule de développement suivant une ligne i) | théorème | L5:p7-9 | VI.B.3 | HP (démonstration de l'existence pour n ⩾ 4 hors programme PTSI et PT) ; garder L5 ; preuve L5 p8-9 (ERREURS, voir signalements) | |
| R245 | Remarque : par unicité, le résultat ne dépend pas de la ligne choisie | remarque | L5:p9 | VI.B.3 | HP (hors programme PTSI et PT) ; garder L5 | |
| R246 | Théorème : formule de changement de base det_B(X) = det_B(B') det_{B'}(X) | théorème | L6:p6,L7:p3 | VI.C.1 | HP (le programme déclare cette formule hors programme PTSI et PT) ; fusion ; preuve L6 p6 | |
| R247 | Propriété : si X est une base, det_X(B) = 1/det_B(X) | propriété | L6:p6,L7:p3 | VI.C.1 | HP (hors programme PTSI et PT) ; fusion ; preuve L6 p6 | |
| R248 | Remarque : det_B et det_{B'} sont proportionnelles | remarque | L7:p3 | VI.C.1 | HP (hors programme PTSI et PT) ; garder L7 | |
| R249 | Définition-théorème : orientation d'un R-espace vectoriel (B' a la même orientation que B si det_B(B') > 0 ; relation d'équivalence à deux classes ; bases directes et indirectes ; orientation canonique de R^n) | définition | L6:p6,L7:p3 | VI.C.2 | HP (hors programme PTSI et PT ; en PT, l'orientation n'est au programme que pour les plans et espaces euclidiens, section Isométries, sans cette définition générale) ; mixte ; preuve L6 p6 | |
| R250 | Définition : comatrice Com(A), matrice des cofacteurs | définition | L5:p15,L6:p10,L7:p5 | VI.D.1 | HP (le programme déclare la comatrice hors programme PTSI et PT) ; fusion | |
| R251 | Théorème : formule d'inversion A Com(A)^T = Com(A)^T A = det(A) In ; si A est inversible, A^{-1} = Com(A)^T / det(A) | théorème | L6:p11,L7:p6 | VI.D.1 | HP (hors programme PTSI et PT) ; fusion ; preuve L6 p11 | |
| R252 | Théorème : si A est inversible, A^{-1} = (1/det A) C^T où C est la comatrice | théorème | L5:p15 | VI.D.1 | HP (hors programme PTSI et PT) ; garder L5 ; preuve par le lemme suivant | |
| R253 | Lemme : pour toute matrice A, A C^T = (det A) In, soit somme sur k de a_{i,k} C_{j,k} = det A si i = j, 0 sinon | lemme | L5:p15 | VI.D.1 | HP (hors programme PTSI et PT) ; garder L5 ; preuve L5 p15 | |
| R254 | Exemple 8 : inverse d'une matrice 3 x 3 par la comatrice | exemple | L5:p15 | VI.D.1 | HP (hors programme PTSI et PT) ; garder L5 | |
| R255 | Exemple : comatrice d'une matrice 3 x 3 (à vérifier de tête) | exemple | L6:p10 | VI.D.1 | HP (hors programme PTSI et PT) ; garder L6 | |
| R256 | Mise en garde : la formule d'inversion n'est pas faite pour inverser une matrice concrète (coût) ; rôle surtout théorique | mise en garde | L6:p11,L7:p6 | VI.D.1 | HP (hors programme PTSI et PT) ; fusion | |
| R257 | Théorème (règle de Cramer) : si det A ≠ 0, l'unique solution de AX = B est x_j = det A_j / det A, A_j obtenue en remplaçant la j-ème colonne de A par B | théorème | L5:p16-17 | VI.D.2 | HP (le programme déclare les formules de Cramer hors programme PTSI et PT) ; garder L5 ; preuve L5 p16-17 | |
| R258 | Exemple 9 : résolution d'un système 3 x 3 par la règle de Cramer | exemple | L5:p17 | VI.D.2 | HP (hors programme PTSI et PT) ; garder L5 | |
| R259 | Remarque : la méthode de Cramer n'est pas la plus efficace, mais elle est utile pour les systèmes à paramètres | remarque | L5:p17 | VI.D.2 | HP (hors programme PTSI et PT) ; garder L5 | |
| R260 | Définition : mineur d'ordre k d'une matrice de M_{n,p}(K) (déterminant d'une matrice carrée de taille k extraite) | définition | L5:p18 | VI.E.1 | HP (hors programme PTSI et PT) ; garder L5 | |
| R261 | Exemple 11 : mineurs d'ordre 1, 2, 3 d'une matrice 3 x 4 | exemple | L5:p18 | VI.E.1 | HP (hors programme PTSI et PT) ; garder L5 | |
| R262 | Définition (rappel) : rang d'une matrice, dimension de l'espace engendré par les colonnes | définition | L5:p18 | VI.E.2 | garder L5 (rappel, au programme PTSI) | |
| R263 | Théorème : le rang de A est le plus grand entier r tel qu'il existe un mineur d'ordre r non nul | théorème | L5:p18-20 | VI.E.2 | HP (hors programme PTSI et PT) ; garder L5 ; preuve en L5 p19-20 | |
| R264 | Exemple 12 : rang d'une matrice 3 x 4 selon un paramètre α | exemple | L5:p19 | VI.E.2 | HP (hors programme PTSI et PT) ; garder L5 | |
| R265 | Proposition : le rang de A est égal au rang de A^T | proposition | L5:p19 | VI.E.2 | garder L5 (énoncé au programme PTSI, section Matrices, où il est admis) ; preuve par les mineurs HP | |
| R266 | Théorème : p vecteurs (p ⩽ n) forment une famille libre si et seulement s'il existe un mineur d'ordre p non nul de leur matrice | théorème | L5:p19-20 | VI.E.2 | HP (hors programme PTSI et PT) ; garder L5 ; preuve L5 p19-20 ; ERREUR d'indice (voir signalements) | |
| R267 | Remarque : déterminants de matrices à coefficients dans K(X) ou K[X] (fraction rationnelle, polynôme) | remarque | L6:p11 | VI.F.1 | HP (hors programme PTSI et PT) ; garder L6 | |
| R268 | Théorème : polynôme caractéristique χ_A = det(X In - A), unitaire de degré n, ses racines sont les valeurs propres, invariant par similitude ; usage pour les éléments propres | théorème | L6:p11 | VI.F.2 | HP (hors programme PTSI ; au programme PT, section Réduction) ; garder L6 ; preuve L6 p11 | |
| R269 | Exemple : χ_J = X^{n-1}(X - n) pour la matrice J dont tous les coefficients valent 1 ; sp(J) = {0, n} | exemple | L6:p12 | VI.F.2 | HP (hors programme PTSI ; au programme PT) ; garder L6 | |
| R270 | Théorème : polynôme caractéristique χ_f d'un endomorphisme (indépendant de la base), unitaire de degré n, racines = valeurs propres | théorème | L6:p13 | VI.F.2 | HP (hors programme PTSI ; au programme PT, section Réduction) ; garder L6 ; preuve L6 p13 | |
| R271 | Exercice 2 : polynôme caractéristique d'une matrice compagnon | exemple | L7:p6 | VI.F.2 | HP (hors programme PTSI ; au programme PT) ; garder L7 ; sans correction | |
