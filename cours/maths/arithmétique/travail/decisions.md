# Décisions : Arithmétique

## Contradictions
Aucune vraie contradiction entre L1 et L2. L1 travaille dans ℕ (cadre du programme PTSI), L2 dans ℤ : ce sont deux cadres, pas deux versions opposées. Les énoncés de cadre différent ont des lignes séparées (R1/R5, R3/R7, R4/R8, R15/R17, R16/R18, R20/R21).
- 0 ∧ 0 : non défini dans L1 et au programme (« dont l'un au moins est non nul ») ; L2 pose 0 ∧ 0 = 0 par convention (R29). Ce n'est pas une contradiction : la convention est ajoutée comme remarque.
- Nombre premier (R77) : L1 dit « diviseurs » (dans ℕ), L2 « diviseurs positifs » (dans ℤ) : même notion, garder « positifs ».

## Hors programme
Passages des programmes qui concernent le chapitre :
1. PTSI, « Raisonnement et vocabulaire ensembliste » : « Le programme se limite strictement aux notions de base figurant ci-dessous. Toute étude systématique de la logique, de la théorie des ensembles ou de l'arithmétique est hors programme. »
2. PTSI, même section, c) : « Existence et unicité de la décomposition d'un entier naturel non nul en produit de nombres premiers. » ; « La démonstration est hors programme. »
3. Programme PT : aucune mention d'arithmétique, donc aucune de ces notions n'y est au programme.

Critère retenu pour l'exclusion 1 (elle ne nomme pas les notions une à une, c'est une interprétation) :
- `HP PT/PTSI` : les théories qui vont au-delà des « notions de base » listées : relation de Bézout, produits d'entiers premiers entre eux, PGCD d'une famille, lemme de Gauss, valuation p-adique, congruences modulo n, inverse modulo n, petit théorème de Fermat ; et les résultats, exemples et méthodes qui reposent dessus (R48-R52, R55, R56, R61-R74, R82, R83, R93-R98, R105-R119).
- Aucune mention : tout ce qui porte sur les notions listées (divisibilité, division euclidienne, PGCD, PPCM, algorithme d'Euclide, nombres premiers, décomposition), y compris leur version dans ℤ, leurs caractérisations et le crible d'Ératosthène (en cas de doute, aucune mention) ; de même la simple définition « a ∧ b = 1 » (R53) et ses conséquences directes (R54, R57-R60, R75, R76, R80, R81).
- `démonstration HP PT/PTSI` : la mention va sur la preuve seule (à l'Annexe A), jamais sur l'énoncé. R85 et R90 : exclusion 2 (existence, puis unicité). R57, R75 et première preuve de R76 : énoncé sans mention, mais preuve reposant sur Bézout ou Gauss.
- R99 : énoncé et première preuve (L1) sans mention ; seule la deuxième façon, par les valuations (R98), porte la mention.

## Plan
- Ordre du programme pour les notions listées : divisibilité, division euclidienne, PGCD, PPCM, algorithme d'Euclide, nombres premiers, décomposition. Le lemme d'Euclide (R27) est placé avec la caractérisation du PGCD (II.A.2) car la preuve de R28 l'utilise ; l'algorithme (II.C) y renvoie.
- La partie III (Bézout, Gauss) est placée avant les nombres premiers, comme dans L2 : les preuves de R82 et de l'unicité de R90 en dépendent.
- R76, deuxième preuve : utilise la décomposition (R99), qui vient en partie IV ; l'annoncer par un renvoi.
- R58 (« Ex. 3 » de L1) et R40 (« Ex. 6 » de L2) sont des propriétés générales démontrées : énoncé au corps, preuve à l'Annexe A.

## Notations : changements à annoncer dans le cours
- 𝒟_ℕ(a) (I.A.1) : ensemble des diviseurs naturels, noté 𝒟(a) dans L1 ; 𝒟(a) est réservé aux diviseurs dans ℤ. Pour a naturel, 𝒟_ℕ(a) = 𝒟(a) ∩ ℕ.
- Exemple R51 (19 et 7) : L2 note les restes c, d, e, puis passe elle-même à a_0, ..., a_4. Écrire directement l'exemple avec a_0 = 19, a_1 = 7, a_2 = 5, a_3 = 2, a_4 = 1, car d désigne le PGCD.
- III.D : rationnel noté x (r est le reste) ; autre écriture a_1/b_1 au lieu de a'/b'.
- IV.B : nombre de facteurs premiers distincts toujours noté r ; diviseur d ; produit des p_i^min noté g, produit des p_i^max noté m.
- V.A, critère par 9 : entier noté N (n est le module).
- V.C : l'entier du petit théorème de Fermat est noté a (a^p ≡ a [p]), son inverse modulo p est noté b ; n est réservé au module. Dans R116 et R117, a et b sont deux entiers quelconques.

## Renvois internes des sources
- Numéros de pages, de propositions et d'exercices du livre (« page 644 », « Exo 17.3 », etc.) : à remplacer par un renvoi interne au cours, ou à retirer.
- L2 p3 et p17 renvoient à des exemples d'autres chapitres du livre (absents des sources) : renvois à retirer, l'affirmation reste.
