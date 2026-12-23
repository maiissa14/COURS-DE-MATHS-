# Signalements : partie IV (R106 à R146)

## Contradictions
Aucune vraie contradiction. R106 : « diviseurs » (L1, cadre ℕ) et « diviseurs positifs » (L2, L4) : « positifs » gardé, condition p ≥ 2 de L4 reprise.

## Énoncés complétés
- R106 (L1 p5, L2 p12, L4 p7) : ajout « p ≥ 2 (en particulier p ≠ 1) » ; justification : L4.
- R110 (L2 p13) : « tous les entiers » précisé en k ∈ ℤ ; justification : la preuve prend « k un entier non multiple de p ».
- R112 (L4 p8) : ajout (a, b) ∈ ℤ² ; justification : cadre de L4 (entiers).
- R113 (L2 p13) : ajout des facteurs a_1, ..., a_r ∈ ℤ et de la formule d'équivalence ; phrase de la source conservée.
- R117 (L1 p5, L2 p13) : ajout de l'écriture n = q_1⋯q_t ; justification : L2 p14.
- R124 (L4 p8) : ajout n ≥ 2 et facteurs a, b ≥ 2 ; justification : texte de la remarque.
- R125 (L4 p8) : règle générale « diviseurs premiers inférieurs ou égaux à √n », n ≥ 2, déduite de la remarque et de son exemple n ≤ 100.
- R127 : aucune hypothèse ajoutée.
- R133 (L2 p15) : ajout k ∈ ℕ ; justification : définition de la valuation.
- R139 (L1 p6, L2 p16) : ajout exposants α_i, β_i ∈ ℕ (écriture avec exposants nuls, R131).
- R140 (L2 p16) : « avec les notations » de R139 (celles du texte source).
- R141 (L1 p6) : « diviseurs » précisé en « diviseurs positifs » ; justification : L2 p16, L1 travaille dans ℕ.
- R142 (L1 p6, L2 p16) : ajout n ∈ ℕ* décomposé, diviseurs positifs (L2).

## Preuves
- R124 (L4 p8) : la source ne donne qu'une indication (raisonnement par l'absurde non écrit) ; recopiée telle quelle, rien d'ajouté.
- R139 : la deuxième façon (L2 p16) se réduit à « Ainsi » après la proposition sur les valuations.

## Renvois à vérifier (contrôle)
- preuves/IV.tex renvoie à \ref{e:R86} (partie III, non ouverte) dans les preuves de R113 et R136, sous le nom « énoncé » ; vérifier que l'étiquette existe et qu'il s'agit bien du produit d'entiers premiers avec p.
- R112, R115 et R137 nomment le lemme de Gauss ou le lemme d'Euclide ; aucun renvoi vers la partie III pour Gauss.
- La preuve de R139 renvoie à R141, énoncé plus loin dans la même partie (ordre des sources).

## Notations
- k (nombre de facteurs premiers, L1, L2) renommé r ; indice j de L1 p9 renommé s ; décomposition non regroupée q_1⋯q_t.
- R113 : facteurs du produit notés a_1, ..., a_r (lettres absentes de notations.md pour IV.A).
- R115 : a' désigne le quotient a/p (L4).
- R145 : exposants α, β, γ de la source renommés δ_1, δ_2, δ_3.
- R146 : pgcd, ppcm de L4 notés ∧, ∨.

## Figures à extraire
FIGURE | exemples/IV.tex | R123 | IV.A.4 | après « ... (car divisibles par 2) : » (exemple R122) | L4 p7 | crible, étape 1 : liste de 2 à 25, 2 entouré, les autres multiples de 2 grisés
FIGURE | exemples/IV.tex | R123 | IV.A.4 | après « On entoure 3 et on raye tous les multiples de 3 (6, 9, 12, ...). » | L4 p7 | crible, étape 2 : 2 et 3 entourés, multiples de 2 et de 3 grisés
FIGURE | exemples/IV.tex | R123 | IV.A.4 | après « On raye les multiples de 5. » | L4 p7 | crible, étape 3 : 2, 3 et 5 entourés, multiples de 2, 3 et 5 grisés
FIGURE | exemples/IV.tex | R123 | IV.A.4 | après « 11, 13, 17, 19, 23 sont premiers. » | L4 p7 | crible terminé (la ligne s'arrête à 23)

## Exercices sans correction
Aucun dans les lignes de la partie.

## Erreurs et incohérences
ERREUR | R134 | preuves/IV.tex | L2 p15 | « q = ∏_{j≠i} p_j^{α_j} premier avec p » | « premier avec p_i » | la phrase porte sur n = p_i^{α_i} q
ERREUR | R113 | preuves/IV.tex | L2 p13 | « ... et donc avec leur produit, ce qui, d'après la proposition 21, prouve qu'il ne divise pas ce produit » | citer la proposition (R110) pour « premier avec chacun d'entre eux » ; la fin découle de p ≥ 2 | la proposition 21 donne « p ne divise pas k implique k ∧ p = 1 »
ERREUR | R123 | exemples/IV.tex | L4 p7 | la dernière figure du crible s'arrête à 23 | afficher aussi 24 et 25, grisés | le crible est annoncé de 2 à 25
ERREUR | R125 | methodes/IV.tex | L4 p8 | « pour tester si un nombre ≤ 100 est premier ... il suffit en fait de tester la divisibilité par 2, 3, 5 et 7 » | exclure les nombres 2, 3, 5, 7 eux-mêmes (et 1) | 7 est premier mais divisible par 7
ERREUR | R141 | non repris dans le cours | L2 p16 | « les diviseurs d de a s'écrivent » | « les diviseurs d de n » | l'exemple porte sur n ; la version L1 est gardée
