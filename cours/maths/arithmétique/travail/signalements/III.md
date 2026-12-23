# Signalements : partie III

## Contradictions
Aucune dans les lignes R63 à R105.

## Erreurs repérées (recopiées telles quelles dans le cours)
ERREUR | R91 | corps/III.tex | L2 p9 | a_1∧a_1∧⋯∧a_{k+1} | a_1∧a_2∧⋯∧a_{k+1} | le second membre est (a_1∧⋯∧a_k)∧a_{k+1}
ERREUR | R92 | preuves/III.tex | L2 p21 | « k+1 entiers non nuls a_1, a_1, ..., a_{k+1} » | a_1, a_2, ..., a_{k+1} | la famille est indexée de 1 à k+1 et d' porte sur (a_1, ..., a_k)
ERREUR | R92 | preuves/III.tex | L2 p21 | « l'identité de Bézout (théorème 9) » pour d'v_{k+1} + a_{k+1}u_{k+1} = d (renvoi au théorème R77) | renvoyer au théorème des coefficients de Bézout (R63) | le théorème 9 ne concerne que les entiers premiers entre eux (second membre égal à 1)
ERREUR | R100 | corps/III.tex, preuves/III.tex | L2 p12, p22 | énoncé « pour tout n ∈ Z », preuve pour n ∈ N et k ∈ N | écrire la preuve avec n ∈ Z et k ∈ Z | l'énoncé de la p12 porte sur Z

## Énoncés complétés ou précisés
- R64 (L2 p6) : « d = a ∧ b » explicité (contexte du théorème des coefficients de Bézout). La non-unicité annoncée ne vaut pas pour a = b = 0, où (u - b, v + a) = (u, v).
- R65 (L4 p4) : a, b, d entiers relatifs (cadre du théorème 2 de L4).
- R86 (L2 p8) : ajout de k ∈ N* et de b_1, ..., b_k entiers relatifs, énoncé écrit comme équivalence (preuve p21).
- R93 (L2 p10) : ajout de k ∈ N* et d'une famille non toute nulle (contexte de la définition du PGCD d'une famille, p9).
- R96 (L2 p10) : même ajout que R93.
- R98 (L4 p5) : c ∈ Z (cadre du lemme de Gauss).
- R103 (L4 p5) : ajout de (a, b) ≠ (0, 0), nécessaire pour que a ∧ b soit défini.
- R104 (L4 p5-6) : méthode générale rédigée à partir des étapes de l'exemple R105, avec a' = a/d et b' = b/d ; a et b supposés non nuls (cas de l'exemple).
- R101 (L2 p16), deuxième preuve : formules des exposants (R139) réécrites avec r facteurs premiers.
- R102 (L4 p6) : le cas a = 0 ou b = 0 renvoie à la convention du PPCM (R53, non lue dans ce fil) ; vérifier qu'elle donne bien a ∨ b = 0.

## Changements de notation
- III.A : restes de l'exemple R69 notés a_0, ..., a_4 (au lieu de a, b, c, d, e).
- III.B : valeur d'une combinaison au + bv notée e (R79) ; entiers consécutifs notés a et a+1 (n et n+1 dans L2).
- III.D : rationnel noté x (r dans L2), autre écriture a_1/b_1 (a'/b') ; ℓ de L4 noté k' (R102).

## Renvois vers d'autres parties (à contrôler)
Étiquettes utilisées sans avoir lu les autres parties : e:R33, e:R38, e:R43, e:R51, e:R139. Elles supposent que ces lignes sont rédigées dans une boîte d'énoncé portant cette étiquette.

## Passages illisibles, exercices sans correction
Aucun. R73 : les deux lignes en pointillés de la source sont laissées telles quelles.

## Figures à extraire
FIGURE | exemples/III.tex | R70 | III.A.2 | après l'exemple « Coefficients de Bézout de 19 et 7 » (après « Ainsi 19×3 + 7×(-8) = 1 ») | L2 p7 | schéma de la remontée de l'algorithme d'Euclide pour 19 et 7
FIGURE | exemples/III.tex | R72 | III.A.2 | après l'exemple « Coefficients de Bézout de 600 et 124 » | L4 p4 | flèche en U : descente puis remontée de l'algorithme d'Euclide pour 600 et 124
FIGURE | exemples/III.tex | R74 | III.A.2 | après l'exemple « Coefficients de Bézout de 9945 et 3003 » | L4 p4 | flèche en U : descente puis remontée de l'algorithme d'Euclide pour 9945 et 3003
