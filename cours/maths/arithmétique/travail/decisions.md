# Décisions : Arithmétique

Lecture mise à jour pour les quatre sources L1 à L4. Les numéros Rn ont été refaits (l'ancienne numérotation du commit fc67b60 ne vaut plus ; rien n'était rédigé).

## Contradictions
Aucune vraie contradiction entre les sources. L1 travaille dans ℕ (cadre du programme PTSI), L2 et L4 dans ℤ : ce sont deux cadres, pas deux versions opposées. Les énoncés de cadre différent ont des lignes séparées (R1/R5, R3/R7, R4/R9, R17/R19, R18/R22, R24/R25, R27/R42, R101/R102).
- PPCM (R44) : L4 écrit « le plus petit entier ≥ 0 divisible par a et par b ». Pris à la lettre, ce serait toujours 0, ce que contredit l'exemple de L4 lui-même (12 ∨ 9 = 36). C'est une erreur interne de L4 (signalée ERREUR), pas une deuxième version : le cours garde « strictement positifs » (L1, L2). Programme silencieux sur la définition (« PPCM. »).
- PGCD dans ℤ : L2 passe par les valeurs absolues (R41), L4 prend directement le plus grand entier qui divise a et b (R42). Les deux définitions donnent le même PGCD ; les deux sont gardées.
- 0 ∧ 0 : non défini dans L1, L4 et au programme (« dont l'un au moins est non nul ») ; L2 pose 0 ∧ 0 = 0 par convention (R36). Ce n'est pas une contradiction : la convention est ajoutée comme remarque.
- Nombre premier (R106) : L1 dit « diviseurs » (dans ℕ), L2 et L4 « diviseurs positifs » (dans ℤ) : même notion, garder « positifs ».
- Module d'une congruence (R147) : n ∈ ℤ puis n ∈ ℕ dans L2, n ≥ 2 dans L4 : garder le cadre le plus large (L2). Les énoncés propres à L4 (R165) gardent leur condition n ≥ 2.
- Équation ax ≡ c [n] : « une unique solution modulo n » (R163, L2) et « a ∧ n classes de solutions » (R165, L4) sont compatibles : R163 suppose a inversible modulo n, donc a ∧ n = 1.

## Hors programme
Passages des programmes qui concernent le chapitre :
1. PTSI, « Raisonnement et vocabulaire ensembliste » : « Le programme se limite strictement aux notions de base figurant ci-dessous. Toute étude systématique de la logique, de la théorie des ensembles ou de l'arithmétique est hors programme. »
2. PTSI, même section, c) : « Existence et unicité de la décomposition d'un entier naturel non nul en produit de nombres premiers. » ; « La démonstration est hors programme. »
3. Programme PT : aucune mention d'arithmétique, donc aucune de ces notions n'y est au programme.

Critère retenu pour l'exclusion 1 (elle ne nomme pas les notions une à une, c'est une interprétation) :
- `HP PT/PTSI` : les théories qui vont au-delà des « notions de base » listées : relation de Bézout, produits d'entiers premiers entre eux, PGCD d'une famille, lemme de Gauss, lemme d'Euclide, équation ax + by = c, valuation p-adique, congruences modulo n, inverse modulo n, équations de congruence, petit théorème de Fermat ; et les résultats, exemples et méthodes qui reposent dessus. Lignes concernées : R63, R64, R67 à R74, R77, R79, R80, R85 à R99, R103 à R105, R112 à R114, R132 à R138, R147 à R173.
- Aucune mention : tout ce qui porte sur les notions listées (divisibilité, division euclidienne, PGCD, PPCM, algorithme d'Euclide, nombres premiers, décomposition), y compris leur version dans ℤ, leurs caractérisations, le crible d'Ératosthène et le test de primalité (en cas de doute, aucune mention) ; de même la simple définition « a ∧ b = 1 » (R75) et ses conséquences directes (R76, R81, R82, R83, R84, R100, R101, R110, R111).
- `démonstration HP PT/PTSI` : la mention va sur la preuve seule (à l'Annexe A), jamais sur l'énoncé. Lignes concernées : R65, R78, R81, R100 à R102, R115, R117, R127. R117 et R127 : exclusion 2 (existence, puis unicité). Les autres : énoncé sans mention, mais preuve reposant sur Bézout, Gauss ou le lemme d'Euclide.
- R78 : la mention va seulement sur la justification par Bézout (L2) ; celle de L4, par un diviseur commun, n'en porte pas.
- R101 : la mention va seulement sur la première preuve (Gauss).
- R139 : énoncé et première preuve (L1) sans mention ; seule la deuxième façon, par les valuations (R138), porte la mention.

## Plusieurs preuves
- « Première preuve », « Deuxième preuve » à l'Annexe A : R19, R33, R77, R78 (justifications de l'exemple, à l'Annexe B), R101, R119, R127, R139, R153, R168, R170. Aucune n'est supprimée.
- R97 : les preuves de L2 et L4 sont les mêmes ; en écrire une seule.
- R103 : aucune preuve générale dans les sources (L4 traite l'exemple R105) ; ne rien ajouter.

## Plan
- Ordre du programme pour les notions listées : divisibilité, division euclidienne, PGCD, PPCM, algorithme d'Euclide, nombres premiers, décomposition. Le lemme R33 (mêmes diviseurs communs, a ∧ b = b ∧ r) est placé avec la caractérisation du PGCD (II.A.2) car la preuve de R35 l'utilise ; l'algorithme (II.C) y renvoie. Le nom « lemme d'Euclide » est réservé à R112 (p divise ab).
- La partie III (Bézout, Gauss) est placée avant les nombres premiers, comme dans L2 et L4 : les preuves de R113, de R112 et de l'unicité de R127 en dépendent.
- Ajouts dus à L4 : III.E (équation ax + by = c), test de primalité en IV.A.4, V.B.3 (cas général de ax ≡ c [n]), V.C.3 (cryptage : préambule de L4, placé en fin de cours car il cite Bézout, les congruences et Fermat).
- R101, deuxième preuve : utilise la décomposition (R139), qui vient en partie IV ; l'annoncer par un renvoi.
- Exemples des sources qui sont des propriétés générales démontrées : énoncé au corps, preuve à l'Annexe A (R82 « Ex. 3 » de L1, R51 « Ex. 6 » de L2, R115 « Ex. 11 » de L4, R155 critère par 9).

## Source L3
L3 ne contient que trois phrases de rappel sur les entiers (p. 2 et 5) : elles sont rattachées à R112, R127 et R143, et la remarque R137 en vient. Rien sur les polynômes n'est repris.

## Notations : changements à annoncer dans le cours
- a ∧ b et a ∨ b partout ; à la définition, signaler une fois les notations pgcd(a, b) et ppcm(a, b) de L4.
- 𝒟_ℕ(a) (I.A.1) : ensemble des diviseurs naturels, noté 𝒟(a) dans L1 ; 𝒟(a) est réservé aux diviseurs dans ℤ. Pour a naturel, 𝒟_ℕ(a) = 𝒟(a) ∩ ℕ.
- Restes de l'algorithme d'Euclide : a_0 = a, a_1 = b, a_2, ..., a_N dans tout le cours (notation de L2). Les restes r_1, ..., r_k de L4 (R55) deviennent a_2, ..., a_N ; les quotients q_1, q_2, ... gardent leur numéro.
- Exemple R69 (19 et 7) : L2 note les restes c, d, e, puis passe elle-même à a_0, ..., a_4. Écrire directement l'exemple avec a_0 = 19, a_1 = 7, a_2 = 5, a_3 = 2, a_4 = 1, car d désigne le PGCD.
- R79 : valeur de la combinaison au + bv notée e (d est le PGCD).
- III.D : rationnel noté x (r est le reste) ; autre écriture a_1/b_1 au lieu de a'/b'. En III.E, x redevient une inconnue : l'annoncer.
- IV.A, preuve de R119 : la liste finie des nombres premiers est p_1, ..., p_r (n est l'entier étudié). Preuve de R118 : ensemble des diviseurs supérieurs ou égaux à 2 noté A.
- IV.B : nombre de facteurs premiers distincts toujours noté r ; diviseur d ; produit des p_i^min noté g, produit des p_i^max noté m. Preuves d'unicité de R127 : la deuxième décomposition a pour facteurs p'_i (L4) et pour exposants α'_i (L2 et L4), car β_i est réservé aux exposants de b.
- V.A, critère par 9 : entier noté N (n est le module), chiffres a_0, ..., a_m (k est un cofacteur) ; puissances d'exposant j ; compatibilité écrite a ≡ a' et b ≡ b'.
- V.B : second membre toujours noté c (b est l'inverse de a modulo n). La barre au-dessus d'une lettre désigne une classe modulo n en R167 et l'écriture en base 10 en V.A : l'annoncer.
- V.C : l'entier du petit théorème de Fermat est noté a (a^p ≡ a [p]), son inverse modulo p est noté b ; n est réservé au module. Dans R168 et R169, a et b sont deux entiers quelconques. Dans R173, n = pq est le module du cryptage.

## Renvois internes des sources
- Numéros de pages, de propositions, de sections et d'exercices (« page 644 », « Exo 17.3 », « voir section 2.3 », vidéos et fiche d'exercices de L4, etc.) : à remplacer par un renvoi interne au cours, ou à retirer.
- L2 p3 et p17 renvoient à des exemples d'autres chapitres du livre (absents des sources) : renvois à retirer, l'affirmation reste.
