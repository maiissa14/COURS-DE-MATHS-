# Signalements de la partie III

## Contradictions traitées
- C4 (R97, R98) : définition de L2 (existence de m dans N* avec N^m = 0) ; versions de L1 (nilpotente d'ordre k_0) et de L3 (m dans N) mentionnées en remarque ; le programme ne fixe pas la définition.

## Énoncés complétés
- R87 (L1:p3, L2:p15, L3:p6) : ajout du cadre « pour tous A, B dans M_n(K), λ, μ dans K » et « il existe A, B telles que AB différent de BA » ; justification : sens de « stable » et « non commutatif », contre-exemple de L2 p.15.
- R93 (L2:p15, L3:p7) : cadre « A, B dans M_n(K) », repris des formules voisines.

## Preuves par simple renvoi (D9)
- R94, R95 : les sources renvoient au cas réel (L2:p15, L3:p7) ; renvoi reproduit sans les numéros de pages de L2.
- R115, R117 : preuves des sources réduites à une indication (« immédiat », « par récurrence »).

## Figures à extraire
- Aucune dans cette partie.

## Changements de notation et de rédaction
- Exposants p, k renommés m (second exposant : m') ; indice de nilpotence k_0 ; degré de la relation polynomiale d.
- R103 : la matrice de coefficients tous égaux à 1 est notée J.
- R105 : la matrice nilpotente D de L1 est notée N ; « nilpotente d'ordre 3 » devient « d'indice 3 ».
- R107 : suites α_p, β_p notées u_m, v_m ; « on part de A² = α_2 A + β_2 I_3 » reformulé en existence des deux suites.
- R108 : suite U_n notée U_m, taille n×1 (au lieu de p×1).
- R116 : α_i, β_i notés λ_i, μ_i.
- R121 : indices de la preuve renommés (k = indice de sommation).
- R127 : M = S + A' (D8).
- R131 : α noté λ ; coefficients c_ij, d_ij notés [AB]_{i,j}, [BA]_{i,j}.
- R92 : le renvoi « dernière pastille de la remarque précédente » devient un renvoi à la remarque sur les matrices scalaires, placée plus loin (III.B.1).
- R120 : la mention « chapitre 21 » est omise (D6).

## Erreurs des sources
ERREUR | R92 | exemples/III.tex | L2 p.17 | « la matrice CL appartient à M_1(K) » | « la matrice LC appartient à M_1(K) », puis A² = λ(CL) | C est une colonne et L une ligne ; la ligne précédente isole LC
ERREUR | R98 | corps/III.tex | L1 p.6 | « Il est clair que k_0 est un entier au moins égal à 2 (car N^0=I_n par convention) » | k_0 au moins égal à 1, et au moins égal à 2 si la matrice est non nulle | la matrice nulle vérifie N^1 = 0 et N^0 = I_n (voir C4)
ERREUR | R102 | methodes/III.tex | L1 p.6 | « A^m=(D+N)^m Σ_{k=0}^{m} binom(m,k) N^k D^{m-k} » | « A^m=(D+N)^m = Σ_{k=0}^{m} … » | signe = manquant avant la somme
ERREUR | R105 | exemples/III.tex | L1 p.6 | « (en supposant n ⩾ 2) : A^m = Σ_{k=0}^{n} binom(m,k) I_3^{m-k} N^k » | « (en supposant m ⩾ 2) » et borne supérieure m | la somme suivante va jusqu'à m ; n désigne ici l'exposant dans la source
ERREUR | R114 | corps/III.tex | L2 p.16 | « (λI_n)M=λM=M(λI_n) » | « (λI_n)A=λA=A(λI_n) » | la phrase introduit A et non M

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R128 (L3 p.23) : triangulaires, transposées, symétriques, trace.

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée (notion au programme de PTSI ou de PT) : R129, R130, R131.
- Mention réécrite en « (hors programme PTSI et PT) » : R98.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R95, R102, R107, R108, R109, R110.
