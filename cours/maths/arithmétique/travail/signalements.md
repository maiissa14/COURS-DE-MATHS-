# Signalements : arithmétique

## Partie I

# Signalements : partie I

## Contradictions
Aucune.

## Énoncés complétés
- R4 (L1 p2) : ajout « b ∈ ℕ » ; « diviseurs naturels » précisé. Cadre ℕ de la source.
- R9 (L2 p2) : ajout « b ∈ ℤ ». Cadre ℤ de la section.
- R11 (L4 p1, L1 p2) : ajout « a, b, c ∈ ℤ ». L4 travaille dans ℤ, L1 dans ℕ.
- R14 (L2 p3) : ajout « d ∈ ℤ ». La preuve (L2 p19) traite d entier.
- R15 (L4 p1) : ajout « a, b, c ∈ ℤ ». Section de L4 dans ℤ. Pas de preuve dans les sources.
- R16 (L2 p3) : « a, b ∈ ℤ » explicité, déduit de « (a, b) ∈ ℤ² » en tête de la proposition.
- R18 et R22 (L1 p3, L2 p3) : q, a, b introduits en tête de remarque.

## Passages incomplets
- R19, deuxième preuve (L4 p2) : existence rédigée seulement pour a ≥ 0 (« on peut supposer a ≥ 0 pour simplifier ») ; le cas a < 0 n'est pas traité. La première preuve (L2) le couvre. Recopiée telle quelle.
- R11, R15, R23 : aucune preuve dans les sources.

## Exercices sans correction
Aucun.

## Changements de notation
- 𝒟_ℕ(a) pour les diviseurs naturels (L1 : 𝒟(a)) ; annoncé à R2.
- Cofacteur noté k (L4 p1 : q) à R5.
- Ensemble A dans la deuxième preuve de R19 (L4 p2 : 𝒩).

## Figures
FIGURE | exemples/I.tex | R21 | I.B.2 | après l'exemple « Division euclidienne de 6789 par 34 » (R20) | L4 p2 | division euclidienne posée de 6789 par 34 et schéma dividende, diviseur, quotient, reste

## Erreurs
ERREUR | R16 | preuves/I.tex | L2 p19 | « Soit n ∈ ℕ*. » | « Soit n ∈ ℤ*. » | l'énoncé (L2 p3) suppose seulement n entier non nul

## Partie II

# Signalements : partie II (PGCD et PPCM)

## Contradictions et choix
- Aucune contradiction réelle. PGCD dans ℤ : R41 (valeurs absolues, L2) et R42 (plus grand diviseur commun, L4) gardées toutes les deux.
- R31 : énoncé de L1 et L2 (a non nul) retenu.

## Énoncés complétés
- R34 (L4 p2) : ajout de « a, b ∈ ℕ* » (contexte du lemme 1 de L4) ; ajout d'un renvoi à la définition R41 pour le cas a − qb < 0.
- R26 (L1 p3, L2 p4) : mis sous forme de propriété (« Soient a, b… Alors… ») à partir du texte qui précède la définition 2.
- R48 (L4 p6) : « si a|c et b|c » écrit avec n ; précision « vrai si a et b sont premiers entre eux » avec renvoi à R100.

## Changements de notation
- pgcd(a, b), ppcm(a, b) (L4) notés a ∧ b, a ∨ b (annoncé dans le cours).
- Diviseur ou multiple commun quelconque noté n (d dans L4 p2-3, c dans L4 p6).
- Restes r_1, ..., r_k (L4 p3) notés a_2, ..., a_N, avec a_0 = a, a_1 = b (annoncé dans la méthode R55) ; les lignes de L4 sont renumérotées en conséquence.
- H_b (L2) noté ℋ_b.

## Renvois
- R38 : la « proposition 2 de la page 643 » (L2) est remplacée par la mention « simplification d'une divisibilité par un entier non nul (partie I) », sans étiquette : à remplacer par un \ref si souhaité.
- R48 renvoie à e:R100 (partie III).
- R61 renvoie aux notations de la méthode R55.

## Exercices sans correction, passages illisibles
- Aucun.

## Figures
FIGURE | latex/exemples/II.tex | R58 | II.C.1 | après les quatre divisions de l'exemple « Algorithme d'Euclide sur 600 et 124 », avant « Ainsi 600 ∧ 124 = 4 » | L4 p3 | flèches obliques : diviseur et reste d'une ligne deviennent dividende et diviseur de la suivante ; dernier reste non nul 4 en rouge

## Erreurs
ERREUR | R31 | latex/exemples/II.tex | L4 p2 | « Pour tout a ≥ 0 : pgcd(a, 0) = a » | « Pour tout a > 0 » (ou rappeler la convention 0 ∧ 0 = 0) | L4 définit le pgcd pour a, b non tous les deux nuls ; L1 et L2 écrivent « a non nul »
ERREUR | R32 | latex/exemples/II.tex | L4 p2 | « pgcd(a, ka) = a, pour tout k ∈ ℤ et a ≥ 0 » | « a > 0 » (ou rappeler la convention 0 ∧ 0 = 0) | pour a = 0 les deux entiers sont nuls, cas exclu par la définition de L4
ERREUR | R44 | latex/corps/II.tex | L4 p6 | « le plus petit entier ≥ 0 divisible par a et par b » | « le plus petit entier > 0 » (le cours suit L1 et L2) | pris à la lettre ce serait toujours 0, alors que L4 donne ppcm(12, 9) = 36
ERREUR | R55 | latex/methodes/II.tex | L4 p3 | « r_{k-1} = r_k q_k + 0 » (dans le cours : a_{N-1} = a_N q_{N-1} + 0) | « r_{k-1} = r_k q_{k+1} + 0 » (dans le cours : q_N) | la ligne précédente utilise déjà q_k
ERREUR | R61 | latex/corps/II.tex | L4 p3 | « à chaque étape le reste est plus petit que le quotient » | « plus petit que le diviseur » | la source en déduit 0 ≤ r_{i+1} < r_i, qui compare le reste au diviseur

## Partie III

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

## Partie IV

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

## Partie V

# Signalements : partie V (Congruences)

## Contradictions et fusions
- R147 : module n ∈ ℤ puis n ∈ ℕ (L2) contre n ≥ 2 (L4) : cadre large de L2 retenu ; les énoncés propres à L4 (R148, R154, R165) gardent n ≥ 2.
- R163 / R165 : « unique solution modulo n » et « a ∧ n classes » sont compatibles (R163 suppose a inversible).
- R153 : deux preuves (L2, puis L4 qui ne détaille que le produit).

## Énoncés complétés
- R148 (L4 p9) : ajout « n ≥ 2 entier, a ∈ ℤ » (cadre de la définition 6 de L4, dont la remarque fait partie).
- R150 (L2 p17, L4 p9) : ajout du quantificateur (a, b, c) ∈ ℤ³ (relation sur ℤ).
- R154 (L4 p9) : ajout « n ≥ 2 entier, (a, a') ∈ ℤ² » (cadre de la proposition 6 de L4) ; « k ≥ 0 » écrit « j ∈ ℕ ».
- R163 (L2 p18) : ajout « Lorsque a est inversible modulo n » (hypothèse de la proposition 32, qui précède).
- R165 (L4 p11) : ajout « Lorsqu'il en existe » au point 2 (la preuve commence par « Supposons qu'il existe des solutions »).

## Hors programme
- R147 à R173 : mention « (hors programme PTSI et PT) » sur les titres de notions.

## Passages illisibles, exercices sans correction, figures
- Aucun.

## Changements de notation
- a ≡ b (mod n), a = b (mod n) → a ≡ b [n] ; a, b, c, d de L4 → a, a', b, b' ; k de L4 (exposant) → j ; ℓ (cofacteur) → k', et m (preuve du produit) → k''.
- R152 : quotient b → q. R155 : entier n → N, chiffres a_0, ..., a_m, soulignement de L4 → barre.
- R165 : second membre b → c (b' → c'). R166 : paramètre m → ℓ ; pgcd → ∧. R167 : la barre désigne une classe (annoncé).
- R170, R171 : entier n → a ; inverse k → b ; H_n → ℋ_a.

## Renvois des sources
- Numéros de pages, de propositions et de sections remplacés par des renvois internes ou par « partie III.E » ; renvois à l'exemple 49 (L2 p17) retirés.
- R168 : renvoi à e:R112 (lemme d'Euclide, partie IV). Théorèmes de Bézout, de Gauss et de la division euclidienne cités par leur nom (identifiants d'une autre partie inconnus).

## Erreurs relevées (recopiées telles quelles dans le cours)
ERREUR | R153 | corps/V.tex | L2 p17 | ∀(a,b,a',b') ∈ ℤ² | ∀(a,b,a',b') ∈ ℤ⁴ | quatre variables sont quantifiées
ERREUR | R153 | preuves/V.tex | L4 p10 | il existe k' tel que b ≡ b' + k'n (source : c ≡ d + ℓn) | b = b' + k'n | la phrase parallèle précédente écrit a = a' + kn
ERREUR | R165 | preuves/V.tex | L4 p11 | est un solution | est une solution | accord
ERREUR | R168 | preuves/V.tex | L4 p12 | mais il sont tous < p | mais ils sont tous < p | accord
ERREUR | R170 | preuves/V.tex | L4 p12 | binom(p,1) + 1 (deux fois, deuxième preuve) | binom(p,1) a + 1 | formule du binôme de Newton : le terme de degré 1 en a manque de son facteur a
ERREUR | R171 | preuves/V.tex | L2 p24 | renvoi à la proposition 32 (R162) pour l'existence de l'inverse | renvoi à la proposition 31 (R160) | c'est la proposition 31 qui donne l'existence d'un inverse

## Partie conversion_L1

# Signalements de conversion, L1 (arithmétique dans N 1.pdf)

- Pages relues en image : 2 à 9 (formules abîmées à l'extraction). Aucune page illisible.
- Figure : [FIGURE p.6 : pictogramme de marge (livre) surmonté du nombre 908, à côté de la remarque sur le nombre de diviseurs] (renvoi décoratif, sans contenu mathématique).
- Encadré de code Python (algorithme d'Euclide, p.4) : transcrit en texte.
- Sommaire (p.1) : annonce des exercices page 660, absents des 9 pages du PDF.
- ERREUR | - | - | L1 p.8 | « tel que $H_k$ soit vérifiée » (démonstration de la proposition 4) | $\mathcal{H}_k$ | la propriété est notée $\mathcal{H}_n$, $\mathcal{H}_2$ sur la même page

## Partie conversion_L2

# Signalements de conversion — L2 (arithmétique Z 2.pdf)

Pages illisibles : aucune.

## Figures
- [FIGURE p.2] pastille décorative avec le numéro de chapitre « 17 ».
- [FIGURE p.7] schéma de remontée de l'algorithme d'Euclide (19 et 7), restes entourés reliés par des traits, deux flèches.

## Erreurs et incohérences internes (recopiées telles quelles)
ERREUR | - | - | L2 p.9 | a_1 ∧ a_1 ∧ ··· ∧ a_{k+1} | a_1 ∧ a_2 ∧ ··· ∧ a_{k+1} | membre de droite (a_1∧···∧a_k)∧a_{k+1}
ERREUR | - | - | L2 p.15 | « q = ∏_{j≠i} p_j^{α_j} premier avec p » | premier avec p_i | la factorisation est n = p_i^{α_i} q
ERREUR | - | - | L2 p.16 | « les diviseurs d de a » | les diviseurs d de n | l'exemple 13 porte sur n
ERREUR | - | - | L2 p.17 | ∀(a,b,a',b') ∈ Z^2 | ∈ Z^4 | quadruplet
ERREUR | - | - | L2 p.21 | entiers non nuls a_1, a_1, …, a_{k+1} | a_1, a_2, …, a_{k+1} | k+1 entiers distingués par leur indice
ERREUR | - | - | L2 p.21 | cf. théorème 9 de la page 648 | théorème 8 de la page 646 | d n'est pas forcément égal à 1
ERREUR | - | - | L2 p.24 | d'après la proposition 32 de la page 658, il existe k avec nk ≡ 1 [p] | proposition 31 (page 657) | l'existence d'un inverse est la proposition 31

## Partie conversion_L3

# Conversion L3

- L3 (arithmétique dans Z ne pas prendre la partie polynômes que arithmétique .pdf), 12 pages relues. Le PDF s'intitule « Arithmétique des polynômes et fractions rationnelles » (C. Bertault, MPSI) et non « Arithmétique dans Z ». Aucune partie sur les entiers : ni définition, ni théorème, ni preuve, ni exemple.
- Repris dans `L3.md` : seulement les phrases de rappel sur Z des p. 2 (irréductibles, analogue des nombres premiers) et 5 (lemme d'Euclide, valuations p-adiques, unicité de la factorisation première ; PGCD et PPCM par factorisation). La p. 1 renvoie au chapitre « Arithmétique des entiers » sans contenu mathématique : non reprise.
- Figures : aucune.
- À confirmer par l'utilisatrice : bon fichier déposé pour L3 ?

## Partie conversion_L4

# Conversion L4 (ch_arithmetique.pdf)

Pages converties : 1 à 13. Relues en image : 2 à 12. Aucune page illisible. Aucune partie sur les polynômes ni les fractions rationnelles.

## Figures
- p. 2 : division euclidienne posée (6789 par 34) et schéma dividende/diviseur/quotient/reste.
- p. 3 : flèches sur les divisions de l'Exemple 4.
- p. 4 : flèche en U de la remontée (Exemple 8).
- p. 4 : flèche en U de la remontée (Exemple 9).
- p. 7 : crible d'Eratosthène, 4 étapes (4 figures).

## Erreurs et incohérences (recopiées telles quelles)
ERREUR | — | — | L4 p.3 | « Comme à chaque étape le reste est plus petit que le quotient » | « plus petit que le diviseur » | la ligne continue par 0 ≤ r_{i+1} < r_i, r_i étant le diviseur
ERREUR | — | — | L4 p.6 | ppcm : « le plus petit entier ⩾ 0 divisible par a et par b » | « le plus petit entier > 0 » (a, b non nuls) | 0 est divisible par a et b ; l'exemple donne ppcm(12, 9) = 36
ERREUR | — | — | L4 p.11 | « x ∈ Z est un solution » | « une solution » | accord
ERREUR | — | — | L4 p.12 | « mais il sont tous < p » | « ils sont » | accord

## Partie lecteur

# Signalements du lecteur

## Exercices sans correction écartés
L1, L2 et L3 : aucun énoncé d'exercice (seulement des repères « Exo 17.x » dans L2). L4, « Mini-exercices » sans correction :
- L4 p3 : division euclidienne de 111 111 par l'année en cours.
- L4 p3 : diviseurs positifs communs de 10 008 et 10 014.
- L4 p4 : calcul de trois PGCD (560 et 133 ; 12 121 et 789 ; 99 999 et 1110).
- L4 p4 : entiers de 1 à 50 premiers avec 50, puis avec 52.
- L4 p6 : coefficients de Bézout pour 560 et 133, puis 12 121 et 789.
- L4 p6 : a ∧ (a + 1) = 1 par un corollaire de Bézout (le résultat et cette justification sont dans L2 p8 : gardés en R78).
- L4 p6 : résoudre 407x + 129y = 1, 720x + 54y = 6, 216x + 92y = 8.
- L4 p6 : couples (a, b) de PGCD 12 et de PPCM 360.
- L4 p9 : n! + 1 n'est divisible par aucun entier de 2 à n ; est-il toujours premier ?
- L4 p9 : nombres premiers inférieurs ou égaux à 103.
- L4 p9 : décomposition, PGCD et PPCM de 2 340 et 15 288.
- L4 p9 : décomposition et nombre de diviseurs de 48 400.
- L4 p9 : (a ∧ b)(a ∨ b) = ab par la décomposition (la preuve est dans L2 p16 : gardée en R101, deuxième preuve).
- L4 p12 : restes modulo 10, 11 et 12 de 122 + 455, 122 × 455 et 122^455.
- L4 p12 : critère de divisibilité par 3.
- L4 p12 : 3^10 modulo 23.
- L4 p12 : 3^100 modulo 23.
- L4 p13 : résoudre 3x ≡ 4 [7] et 4x ≡ 14 [30].

## Erreurs et incohérences des sources
ERREUR | R16 | preuves/I.tex | L2:p3,19 | énoncé : « n est un entier non nul » ; preuve : « Soit n ∈ ℕ* » | preuve : « Soit n ∈ ℤ non nul » | l'argument (simplifier par n ≠ 0) ne dépend pas du signe
ERREUR | R31 | exemples/II.tex | L4:p2 | « Pour tout a ≥ 0 : pgcd(a, 0) = a » | a > 0, ou a ≥ 0 avec la convention 0 ∧ 0 = 0 (R36) | définition 2 de L4 (p2) : a et b « non tous les deux nuls » ; L1 et L2 écrivent « a non nul »
ERREUR | R32 | exemples/II.tex | L4:p2 | « pgcd(a, ka) = a, pour tout k ∈ ℤ et a ≥ 0 » | a > 0, ou a ≥ 0 avec la convention 0 ∧ 0 = 0 (R36) | même raison
ERREUR | R44 | corps/II.tex | L4:p6 | « le plus petit entier ≥ 0 divisible par a et par b » | « le plus petit entier strictement positif » (a et b non nuls) | 0 est divisible par tout entier ; L4 p6 : ppcm(12, 9) = 36 ; L1 p4 et L2 p10
ERREUR | R61 | corps/II.tex | L4:p3 | « à chaque étape le reste est plus petit que le quotient » | « plus petit que le diviseur » | la conclusion de la phrase, 0 ≤ r_{i+1} < r_i, compare le reste au diviseur
ERREUR | R91 | corps/III.tex | L2:p9 | a_1 ∧ a_1 ∧ ⋯ ∧ a_{k+1} = (a_1 ∧ ⋯ ∧ a_k) ∧ a_{k+1} | a_1 ∧ a_2 ∧ ⋯ ∧ a_{k+1} | même relation écrite sans répétition dans le principe de la Prop. 15 (p9)
ERREUR | R92 | preuves/III.tex | L2:p21 | « k+1 entiers non nuls a_1, a_1, …, a_{k+1} » | a_1, a_2, …, a_{k+1} (ou a_1, …, a_{k+1}) | preuve de la Prop. 14 (p21) : « a_1, …, a_{k+1} »
ERREUR | R92 | preuves/III.tex | L2:p21 | « l'identité de Bézout (cf. théorème 9) » pour d'v + a_{k+1}u = d | renvoi au théorème 8 (R63) | le théorème 9 (R77) ne traite que le cas d = 1
ERREUR | R100 | preuves/III.tex | L2:p12,22 | énoncé : ∀n ∈ ℤ ; preuve : ∀n ∈ ℕ, k ∈ ℕ | preuve avec n ∈ ℤ et k ∈ ℤ | énoncé p12 ; le lemme de Gauss (R97) est donné pour des entiers relatifs
ERREUR | R122 | exemples/IV.tex | L4:p7 | le dernier état du crible s'arrête à 23 | liste jusqu'à 25 (24 et 25 rayés) | le texte annonce « de 2 à 25 », et les états précédents vont jusqu'à 25
ERREUR | R134 | corps/IV.tex | L2:p15 | « q = ∏_{j≠i} p_j^{α_j} premier avec p » | premier avec p_i | la phrase démontre v_{p_i}(n) = α_i
ERREUR | R141 | corps/IV.tex | L2:p16 | « les diviseurs d de a » (Ex. 13) | les diviseurs d de n | l'exemple porte sur n, et L1 p6 écrit « les diviseurs de n »
ERREUR | R153 | corps/V.tex | L2:p17 | ∀(a, b, a', b') ∈ ℤ² | ℤ⁴ | quatre entiers
ERREUR | R153 | preuves/V.tex | L4:p10 | « il existe ℓ ∈ ℤ tel que c ≡ d + ℓn » | c = d + ℓn | même phrase pour a : « a = b + kn », et l'égalité est utilisée ensuite
ERREUR | R165 | preuves/V.tex | L4:p11 | « au + bv = c devient ax - kn = b » | « ax + by = c devient ax - kn = b » | l'équation de la section 2.3 (p5) est ax + by = c
ERREUR | R171 | preuves/V.tex | L2:p24 | « D'après la proposition 32, il existe k ∈ ℤ tel que nk ≡ 1 [p] » | proposition 31 (R160) | c'est la Prop. 31 qui donne l'existence d'un inverse

## Preuves incomplètes dans les sources (à transcrire telles quelles)
- R19, deuxième preuve (L4 p2) : existence rédigée pour a ≥ 0 seulement (« pour simplifier ») ; la première preuve (L2 p19) traite tous les cas.
- R102 (L4 p6) : preuve rédigée pour a > 0 et b > 0 (« pour simplifier »).
- R103 (L4 p5) : pas de preuve générale, la source renvoie à l'exemple R105.
- R73 (L4 p4) : deux lignes de la remontée remplacées par « ⋯ », le résultat est donné.
- R170, deuxième preuve (L4 p12) : cas a ≤ 0 laissé au lecteur (« Il n'est pas dur d'en déduire ») ; la première preuve (L2 p24) le traite.

## Énoncés à compléter (hypothèses tirées du contexte)
- R14 (L2 p3) : introduire d ∈ ℤ (non présenté dans l'énoncé ; preuve p19).
- R15 (L4 p1) : a, b, c ∈ ℤ (cadre de la définition 1).
- R34 (L4 p2) : a, b ∈ ℕ* (lemme 1, juste avant).
- R93 (L2 p10) : k ∈ ℕ* et (a_1, …, a_k) non toute nulle (définition 5, p9).
- R103 (L4 p5) : (a, b) ≠ (0, 0), car la définition du PGCD dans L4 (p2) l'exige.
- R124 (L4 p8) : n ≥ 2 et facteur ≥ 2 (la justification écrit n = a × b avec a, b ≥ 2).
- R141 et R142 (L1 p6) : diviseurs dans ℕ, donc « diviseurs positifs » dans le cadre de ℤ (L2 p16).
- R163 (L2 p18) : a inversible modulo n (hypothèse de la proposition 32, juste avant).
- R168 (L4 p12) : p premier (contexte de la section, et L2 p18).

## Figures
FIGURE | exemples/I.tex | R21 | I.B.2 | après l'égalité de l'exemple R20 | L4 p2 | Division posée de 6789 par 34 et schéma dividende, diviseur, quotient, reste
FIGURE | exemples/II.tex | R58 | II.C.1 | après les divisions de l'exemple R57 | L4 p3 | Algorithme d'Euclide pour 600 et 124
FIGURE | exemples/III.tex | R70 | III.A.2 | après la remontée des calculs de l'exemple R69 | L2 p7 | Remontée de l'algorithme d'Euclide pour 19 et 7
FIGURE | exemples/III.tex | R72 | III.A.2 | après les deux colonnes de calculs de l'exemple R71 | L4 p4 | Descente et remontée de l'algorithme d'Euclide pour 600 et 124
FIGURE | exemples/III.tex | R74 | III.A.2 | après les deux colonnes de calculs de l'exemple R73 | L4 p4 | Descente et remontée de l'algorithme d'Euclide pour 9945 et 3003
FIGURE | exemples/IV.tex | R123 | IV.A.4 | une après chaque étape de l'exemple R122 (quatre figures) | L4 p7 | Crible d'Ératosthène de 2 à 25, étapes 1 à 4
(Pastille décorative de L2 p2 et pictogramme de marge de L1 p6 : sans contenu mathématique, ignorés.)

## Passages illisibles
Aucun dans les textes convertis.

