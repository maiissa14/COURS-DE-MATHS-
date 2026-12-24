# Signalements — partie III

46 lignes traitées : R37, R48, R66 à R98, R100 à R110.

## Contradictions
- C1 (R68, R72, R94 et calculs de L6, L7) : χ_A = det(XI_n − A) partout ; les deux versions et la relation (−1)^n sont écrites à R68, rappel à R72 et R94 ; les calculs de det(A − XI_n) sont gardés puis convertis.

## Énoncés complétés ou précisés
- R68 (L4:p4, L5:p2) : ajout « fonction définie sur K » ; justification : énoncé sur la fonction x ↦ det(xI_n − A).
- R90 (L6:p7, L5:p4) : la preuve ne traite que le cas triangulaire supérieur ; énoncé laissé pour « triangulaire » comme L5.
- R91 (L3, L5:p3, L6) : ajout E ≠ {0_E} (décision §5).
- R93 (L4:p6) : « deux valeurs propres conjuguées » écrites λ et son conjugué, avec m_λ(A) = m de son conjugué ; sans preuve.
- R97 (L6:p7-8, L7:p8) : ajout « comptées avec multiplicité » (justification : preuve par le polynôme caractéristique).
- R98 (L6:p8-9) : ajout n ≥ 1 (récurrence de la preuve) ; « n'importe quel polynôme » précisé en « polynôme unitaire » (hypothèse de la proposition 5).
- R100 (L4:p5, L7:p12) : ajout P non nul, Q(λ) ≠ 0 dans (i) et P^(m)(λ) ≠ 0 dans (ii) (décision §5 ; Q(λ) ≠ 0 figure en L5:p3, la maximalité en L7:p12).
- R102 (L3:p11, L7:p12-13) : ajout P non constant et coefficient dominant non nul (décision §5) ; critère de scindage énoncé pour P non constant (L7 : « non nul ») ; d'Alembert-Gauss pour les polynômes non constants.
- R107 (L1:p5, L4:p6) : ajout F ≠ {0_E} (décision §5).

## Erreurs et incohérences des sources
ERREUR | R48 | exemples/III.tex | L7:p8 | « une symétrie, c'est-à-dire un endomorphisme qui vérifie f² = −f » | supprimer le mot « symétrie » (« Soit u un endomorphisme tel que u² = −u ») | une symétrie vérifie s² = id
ERREUR | R66 | corps/III.tex | L3:p12 | « λ id_E − u)(x) = 0_E » | « (λ id_E − u)(x) = 0_E » | parenthèse ouvrante manquante
ERREUR | R69 | preuves/III.tex | L4:p4 | coefficient « m_{n,n−1} » (ici a_{n,n−1}) sans signe moins dans le déterminant | −a_{n,n−1} | les autres coefficients hors diagonale sont précédés du signe moins
ERREUR | R95 | preuves/III.tex | L4:p5 | « χ_u = det(XI_n − M) » (première preuve, repris dans les quatre puces) | χ_A | l'énoncé porte sur la matrice M (renommée A)
ERREUR | R96 | preuves/III.tex | L3:p10 | « + Σ (−1)^{i+n} a_{i,n} Δ_{i,n} » (deuxième preuve) | « − Σ (−1)^{i+n} a_{i,n} Δ_{i,n} » | le coefficient de la colonne n est −a_{i,n} (repéré à la rédaction, à vérifier)
ERREUR | R78 | exemples/III.tex | L3:p21 | « χ_u(X) » pour l'endomorphisme f | sans objet : f est renommé u, l'écriture χ_u est cohérente | définition de f
ERREUR | R79 | exemples/III.tex | L3:p21 | « χ_u(X) » pour l'endomorphisme g | sans objet : g est renommé u | définition de g
ERREUR | R100 | corps/III.tex | L4:p5 | caractérisation de l'ordre p sans Q(α) ≠ 0 ni P^(p)(α) ≠ 0 | déjà complétée dans le cours (décision §5, voir « Énoncés complétés ») | L7:p12 (plus grand entier m), L5:p3 (Q(λ) ≠ 0)
ERREUR | R104 | corps/III.tex | L3:p11 | « k ∈ ⟦1;,n⟧ » | ⟦1, n⟧ ; non reproduite : formule reprise de L8:p3 (énoncé mixte) | L8:p3
ERREUR | R108 | preuves/III.tex | L3:p11 | bloc « X − λ » dans le déterminant par blocs (première preuve) | (X − λ)I_p | bloc de taille p × p, et le résultat (X − λ)^p
ERREUR | R108 | preuves/III.tex | L3:p11 | « par rapport aux P premières colonnes » | « aux p premières colonnes » | p = dim E_λ(u)
ERREUR | R110 | exemples/III.tex | L3:p23 | « m_{−1}(h) = 2, m_1(h) = 1 » | m_1 = 2, m_{−1} = 1 | χ = (X−1)²(X+1) obtenu juste avant

## Questions sans correction écartées (aucune ligne entière écartée)
- R81 (L4:p4) : « Quelle est la matrice de u dans cette base ? » (D non écrite dans les sources).
- R110 (L3:p11) : détermination des sous-espaces propres (non corrigée).
- R102 (L3:p11) : « Sur R, que dire de X²+1, X²+4X+4, X⁴+1, X⁴−1 ? » (sans réponse).
- R76 (L8:p9) : « Mise en œuvre : exercices 3.11 à 3.17 » non reprise (renvoi à des exercices).

## Remarques des pages sources sans ligne dans la partie III (à vérifier : autre partie ou oubli)
- L4:p5 : Sp_K(u) ⊂ Sp_K'(u) pour K ⊂ K'.
- L6:p9, exemple 13 : matrice de permutation circulaire, χ = X^n − 1, racines n-ièmes de l'unité.
- L7:p8, exemple 7 : polynôme caractéristique d'une matrice diagonale.

## Passages illisibles
- Aucun. R85 : le calcul intermédiaire est remplacé par « ⋯ » dans la source (L6:p6), gardé tel quel.

## Changements de notation
- f, g, h (L3, L7) renommés u (R48, R78, R79, R110) ; M (L4, L3) renommée A ; vecteur v (L7) renommé x ; α (L3, L4) renommé λ ; base canonique notée ε_i.
- R67 : colonnes X, Y renommées Y_1, Y_2 (Z = Y_1 + iY_2) ; R77 : colonnes X_1, X_2 renommées Y_1, Y_2.
- R77 : les vecteurs de M_2(R) restent notés M, base canonique E_11… (annoncé dans l'exemple).
- R80 : le vecteur a (L3) est écrit directement (x, y, z).
- III.C.2 et III.D.1 : P polynôme (annoncé) ; III.D.1 : d = degré de P, multiplicité m_λ (L4 : p, L7 : m(λ)).
- R107, R108 : p = dim F, resp. dim E_λ(u) ; blocs B, C.

## Figures
- Aucune.

## Renvois entre parties
- R97 : la version scindée (R157) est seulement annoncée « en partie V », sans \ref.

## Complément (relance R274 à R300 : 27 lignes traitées)

### Énoncés complétés ou précisés
- R278 (L9:p11) : énoncé tiré de l'exemple 14, mis en proposition.
- R281 (L9:p11) : précisé « blocs diagonaux carrés » ; seule la preuve à deux blocs figure dans la source (généralisation sans preuve).
- R285 (L9:p14) : énoncé tiré de l'exemple 19, mis en propriété (dim E = n).
- R297 (L9:p15) : ajout F ≠ {0_E} (décision) et dimension finie (cadre de la source).
- R299 (L9:p16) : ajout q ∈ ⟦0, n⟧ (l'exposant n − q doit être un entier naturel) et dim E = n finie.
- R300 (L9:p16) : ajout n ≥ 2 (exposant n − 2).
- R288 (L9:p13-14) : preuve de R92 (la source n'invoque que le théorème des valeurs intermédiaires).

### Preuve commune
- R277 : même argument que la preuve déjà rédigée de R73 ; balise ajoutée à côté, pas de répétition.
- R291 : argument différent de R98 (opération sur les lignes), rédigé en deuxième preuve.

### Changements de notation
- R291, R292 : polynôme X^n − a_{n−1}X^{n−1} − … − a_0 de L9 réécrit avec la convention de R98 (c_i = −a_i) ; matrice de R292 notée A^⊤ ; colonne X renommée Y (composantes y_i).
- R294 : p renommé r, m(λ_i) noté m_i. R298 : E_i, u_i, p renommés F_i, u_{F_i}, r. R299 : r renommé q. R300 : e_i renommés ε_i, e_0 renommé x_0.

### Erreurs et incohérences des sources (complément)
ERREUR | R291 | preuves/III.tex | L9:p12 | « α = … + a_2 λ^{n−2} + a_{n−1} λ^{n−1} − λ^n » (reproduit avec c_2) | a_{n−2} λ^{n−2} (c_{n−2}) | termes a_0 + a_1 λ + … et dernière colonne a_{n−2}
ERREUR | R293 | preuves/III.tex | L9:p6 | la matrice affichée est notée « A » (reproduit avec A^⊤) | A − λI_n (ici A^⊤ − λI_n) | la phrase qui précède annonce la forme de A − λI_n

