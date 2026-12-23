# Corrections : Arithmétique (agent 3b)

Les doublons entre `lecteur.md`, les signalements de partie et ceux de conversion sont regroupés en une ligne.

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 1 | R16 | preuves/I.tex | L2 p19 | Soit n ∈ ℕ*. | Soit n ∈ ℤ*. | l'énoncé suppose seulement n entier non nul |
| 2 | R32 | exemples/II.tex | L4 p2 | a ∧ (ka) = a pour tout k ∈ ℤ et a ≥ 0 | … et a > 0 (corrigé par rapport à la source) | la définition de L4 exclut a et b tous deux nuls |
| 3 | R55 | methodes/II.tex | L4 p3 | a_{N-1} = a_N q_{N-1} + 0 | a_{N-1} = a_N q_N + 0 | la ligne précédente utilise déjà q_{N-1} |
| 4 | R61 | corps/II.tex | L4 p3 | le reste est plus petit que le quotient | … que le diviseur | la suite de la phrase compare le reste au diviseur |
| 5 | R91 | corps/III.tex | L2 p9 | a_1 ∧ a_1 ∧ ⋯ ∧ a_{k+1} | a_1 ∧ a_2 ∧ ⋯ ∧ a_{k+1} (corrigé par rapport à la source) | le second membre porte sur a_1, …, a_{k+1} |
| 6 | R92 | preuves/III.tex | L2 p21 | a_1, a_1, …, a_{k+1} | a_1, a_2, …, a_{k+1} | famille indexée de 1 à k+1 |
| 7 | R92 | preuves/III.tex | L2 p21 | identité de Bézout, renvoi à R77 (théorème 9) | renvoi à R63 (coefficients de Bézout) | R77 ne traite que le PGCD égal à 1 |
| 8 | R100 | preuves/III.tex | L2 p12, p22 | ∀n ∈ ℕ ; k ∈ ℕ | ∀n ∈ ℤ ; k ∈ ℤ | l'énoncé porte sur ℤ |
| 9 | R113 | preuves/IV.tex | L2 p13 | la proposition R110 citée pour « ne divise pas ce produit » | citée pour « premier avec chacun d'entre eux » | R110 dit : p ne divise pas k implique k ∧ p = 1 |
| 10 | R134 | preuves/IV.tex | L2 p15 | q premier avec p | q premier avec p_i | la factorisation est n = p_i^{α_i} q |
| 11 | R122, R123 | exemples/IV.tex | L4 p7 | légende de la dernière figure : grisés jusqu'à 23 (la ligne s'arrête à 23) | grisés jusqu'à 25 (24 et 25 compris) | le crible est annoncé de 2 à 25 |
| 12 | R125 | methodes/IV.tex | L4 p8 | un nombre ≤ 100 : tester la divisibilité par 2, 3, 5, 7 | un nombre ≤ 100 distinct de 2, 3, 5 et 7 (corrigé par rapport à la source) | 7 est premier mais divisible par 7 |
| 13 | R153 | corps/V.tex | L2 p17 | (a,b,a',b') ∈ ℤ² | ℤ⁴ (corrigé par rapport à la source) | quatre variables quantifiées |
| 14 | R153 | preuves/V.tex | L4 p10 | b ≡ b' + k'n | b = b' + k'n | la phrase parallèle écrit a = a' + kn |
| 15 | R165 | preuves/V.tex | L4 p11 | est un solution | est une solution | accord |
| 16 | R168 | preuves/V.tex | L4 p12 | il sont tous | ils sont tous | accord |
| 17 | R170 | preuves/V.tex | L4 p12 | binom(p,1) + 1 (deux fois) | binom(p,1) a + 1 | formule du binôme : facteur a manquant |
| 18 | R171 | preuves/V.tex | L2 p24 | renvoi à R162 | renvoi à R160 | c'est R160 qui donne l'existence de l'inverse |

## Renvoi entre parties complété (hors lignes ERREUR)

- R38, preuves/II.tex : « (partie I) » remplacé par « (proposition \ref{e:R16}) ».

## Signalées non corrigées

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| N1 | R31 | exemples/II.tex | L4 p2 | pgcd(a, 0) = a pour tout a ≥ 0 | inchangé | le cours écrit déjà « a entier naturel non nul » |
| N2 | R44 | corps/II.tex | L4 p6 | ppcm : plus petit entier ≥ 0 | inchangé | le cours suit déjà L1 et L2 (multiples strictement positifs) |
| N3 | R141 | non repris | L2 p16 | les diviseurs d de a | inchangé | passage non repris dans le cours (version L1 gardée) |
| N4 | R165 | preuves/V.tex | L4 p11 | au + bv = c devient ax - kn = b | inchangé | la formule n'est pas reprise dans le cours |
| N5 | (proposition 4 de L1) | preuves | L1 p8 | H_k | inchangé | le cours note déjà ℋ (notations.md) |

## Second passage (demande de l'utilisatrice : points restants du bilan)

Les ajouts de preuves sont marqués dans le cours par `\corrsource` ; les solutions de mini-exercices par la mention « (solution ajoutée par rapport à la source) », dans le même gris. Ces demandes remplacent, pour ces seuls points, la note « ne rien ajouter » de decisions.md (R103).

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 19 | R125 | methodes/IV.tex | L4 p8 | un nombre inférieur ou égal à 100, distinct de 2, 3, 5 et 7 | un nombre compris entre 2 et 100, distinct de 2, 3, 5 et 7 | 1 n'est pas premier mais n'est divisible par aucun des quatre |
| 20 | R11 | corps/I.tex, preuves/I.tex | L4 p1, L1 p2 | aucune preuve | principe, renvoi et preuve par les cofacteurs | preuve absente |
| 21 | R15 | corps/I.tex, preuves/I.tex | L4 p1 | aucune preuve | principe, renvoi et preuve par R14 | preuve absente |
| 22 | R23 | corps/I.tex, preuves/I.tex | L2 p3 | aucune preuve | principe, renvoi et preuve par unicité (R17, R19) | preuve absente |
| 23 | R19 (2e preuve) | preuves/I.tex | L4 p2 | existence pour a ≥ 0 seulement | ajout du cas a < 0 | preuve incomplète |
| 24 | R102 | preuves/III.tex | L4 p6 | a = 0 ou b = 0 : justification d'une ligne ; a ou b négatif non traité | cas nul détaillé ; ajout du cas négatif (valeurs absolues, R41 et R52) | la preuve suppose a > 0 et b > 0 |
| 25 | R103 | corps/III.tex, preuves/III.tex | L4 p5 | aucune preuve générale | principe, renvoi et preuve (R14, R63, R81, R97) | preuve absente |
| 26 | R124 | preuves/IV.tex | L4 p8 | « raisonner par l'absurde » | texte conservé, suivi de la preuve détaillée | preuve réduite à une indication |
| 27 | R139 (2e preuve) | preuves/IV.tex | L2 p16 | « C'est une conséquence de la proposition R138 » | phrase conservée, suivie du détail (R133, R138, valuations) | preuve réduite à une phrase |
| 28 | R170 (2e preuve) | preuves/V.tex | L4 p12 | « Il n'est pas dur d'en déduire le cas des a ≤ 0 » | phrase conservée, suivie du cas a < 0 (R151, R154, R150) | cas laissé au lecteur |
| 29 | R73 | exemples/III.tex | L4 p4 | deux lignes « ⋯ » ; « Les lignes en pointillés restent à compléter. » | 39 = 3003×5 + 936×(−16) et 39 = 936×(−1) + 195×5, avec leur calcul ; phrase remplacée | remontée incomplète |
| 30 | ME1 | corps/I.tex, exemples/I.tex | L4 p3 | mini-exercice écarté (sans correction) | division de 111 111 par 2026 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 31 | ME2 | corps/II.tex, exemples/II.tex | L4 p3 | mini-exercice écarté (sans correction) | diviseurs communs de 10 008 et 10 014 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 32 | ME3 | corps/II.tex, exemples/II.tex | L4 p4 | mini-exercice écarté (sans correction) | trois PGCD : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 33 | ME4 | corps/III.tex, exemples/III.tex | L4 p4 | mini-exercice écarté (sans correction) | entiers de 1 à 50 premiers avec 50, puis avec 52 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 34 | ME5 | corps/III.tex, exemples/III.tex | L4 p6 | mini-exercice écarté (sans correction) | coefficients de Bézout : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 35 | ME6 | corps/III.tex, exemples/III.tex | L4 p6 | mini-exercice écarté (sans correction) | a ∧ (a+1) = 1 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 36 | ME7 | corps/III.tex, exemples/III.tex | L4 p6 | mini-exercice écarté (sans correction) | trois équations ax + by = c : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 37 | ME8 | corps/III.tex, exemples/III.tex | L4 p6 | mini-exercice écarté (sans correction) | couples de PGCD 12 et PPCM 360 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 38 | ME9 | corps/IV.tex, exemples/IV.tex | L4 p9 | mini-exercice écarté (sans correction) | n! + 1 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 39 | ME10 | corps/IV.tex, exemples/IV.tex | L4 p9 | mini-exercice écarté (sans correction) | nombres premiers jusqu'à 103 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 40 | ME11 | corps/IV.tex, exemples/IV.tex | L4 p9 | mini-exercice écarté (sans correction) | PGCD et PPCM de 2 340 et 15 288 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 41 | ME12 | corps/IV.tex, exemples/IV.tex | L4 p9 | mini-exercice écarté (sans correction) | diviseurs de 48 400 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 42 | ME13 | corps/IV.tex, exemples/IV.tex | L4 p9 | mini-exercice écarté (sans correction) | formule PGCD × PPCM par la décomposition : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 43 | ME14 | corps/V.tex, exemples/V.tex | L4 p12 | mini-exercice écarté (sans correction) | restes modulo 10, 11, 12 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 44 | ME15 | corps/V.tex, exemples/V.tex | L4 p12 | mini-exercice écarté (sans correction) | critère de divisibilité par 3 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 45 | ME16 | corps/V.tex, exemples/V.tex | L4 p12 | mini-exercice écarté (sans correction) | 3^10 modulo 23 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 46 | ME17 | corps/V.tex, exemples/V.tex | L4 p12 | mini-exercice écarté (sans correction) | 3^100 modulo 23 : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |
| 47 | ME18 | corps/V.tex, exemples/V.tex | L4 p13 | mini-exercice écarté (sans correction) | 3x ≡ 4 [7] et 4x ≡ 14 [30] : énoncé et solution ajoutée, renvoi dans le corps | demande de l'utilisatrice ; calculs numériques vérifiés par script |

Notes : « année en cours » = 2026 (ME1). ME4 : pour 52, la recherche porte aussi sur 1 ≤ a ≤ 50 (jusqu'à 52, il faudrait ajouter 51).

### Signalements vérifiés au second passage, cours inchangé

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| N1 | R31 | exemples/II.tex | L4 p2 | pgcd(a, 0) = a pour tout a ≥ 0 | inchangé | le cours est déjà juste (a entier naturel non nul) |
| N2 | R44 | corps/II.tex | L4 p6 | plus petit entier ≥ 0 | inchangé | le cours est déjà juste (multiples strictement positifs) |
| N3 | R141 | non repris | L2 p16 | les diviseurs d de a | inchangé | passage non repris dans le cours |
| N4 | R165 | preuves/V.tex | L4 p11 | au + bv = c devient ax − kn = b | inchangé | formule non reprise ; le cours écrit ax + by = c et ax − kn = c |
| N5 | R117 | preuves/IV.tex | L1 p8 | H_k | inchangé | le cours écrit déjà ℋ_k |

## Ajout des figures (demande de l'utilisatrice)

Figures en TikZ dans les exemples, à la place des mentions « Figure à extraire » ; cette demande remplace, pour ces figures, la règle « aucune figure TikZ ».

| n° | notion (Rn) | fichier | source+page | AVANT | APRÈS | raison |
|---|---|---|---|---|---|---|
| 48 | R21 | exemples/I.tex | L4 p2 | mention « Figure à extraire » | division posée de 6789 par 34 et schéma dividende, diviseur, quotient, reste | demande de l'utilisatrice |
| 49 | R58 | exemples/II.tex | L4 p3 | mention « Figure à extraire » | divisions de 600 et 124 avec flèches obliques ; dernier reste 4 en rouge ; flèches en noir et gris (rouge et orange dans la source) | demande de l'utilisatrice |
| 50 | R70 | exemples/III.tex | L2 p7 | mention « Figure à extraire » | descente et remontée pour 19 et 7, entiers entourés et reliés | demande de l'utilisatrice |
| 51 | R72 | exemples/III.tex | L4 p4 | mention « Figure à extraire » | flèche en U sur 600 et 124 (flèche noire, rouge dans la source) | demande de l'utilisatrice |
| 52 | R74 | exemples/III.tex | L4 p4 | mention « Figure à extraire » | flèche en U sur 9945 et 3003 ; les deux lignes en pointillés de la source portent les valeurs déjà complétées (n° 29) | demande de l'utilisatrice |
| 53 | R123 | exemples/IV.tex | L4 p7 | mention « Figure à extraire » | crible, étape 1 : 2 entouré, multiples de 2 grisés | demande de l'utilisatrice |
| 54 | R123 | exemples/IV.tex | L4 p7 | mention « Figure à extraire » | crible, étape 2 : 2 et 3 entourés | demande de l'utilisatrice |
| 55 | R123 | exemples/IV.tex | L4 p7 | mention « Figure à extraire » | crible, étape 3 : 2, 3 et 5 entourés | demande de l'utilisatrice |
| 56 | R123 | exemples/IV.tex | L4 p7 | mention « Figure à extraire » | crible terminé, de 2 à 25 (voir n° 11) | demande de l'utilisatrice |
