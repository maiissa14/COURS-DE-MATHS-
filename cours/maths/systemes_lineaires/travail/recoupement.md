# Tableau de recoupement — maths / systemes_lineaires (niveau 1)

Sources : L1 (manuel, chap. 19, partie II), L2 (résumé de cours et méthodes), L3 (Exo7). Pas d'extraits (colonne items vide). Coefficients : on se place dans 𝕂 = ℝ ou ℂ (L1, L2) ; L3 travaille dans ℝ et signale les autres corps (R3).

| id | notion | nature | sources | place | décision | items |
|---|---|---|---|---|---|---|
| R1 | Équation linéaire dans les inconnues x_1, …, x_p : a_1x_1 + ⋯ + a_px_p = b | définition | L3:p4 | I.A.1 | garder L3 ; énoncé à compléter (cadre 𝕂 au lieu de « nombres réels », d'après R3 et L1/L2) | |
| R2 | Exemples d'équations linéaires (2x + 3y = 6) et non linéaires (2x + y² = 1, y = sin x, x = √y) | exemple | L3:p1 | I.A.1 | garder L3, Annexe B | |
| R3 | Remarque : équations linéaires implicites ; résoudre = rendre explicite ; coefficients rationnels ou complexes possibles | remarque | L3:p4-5 | I.A.1 | garder L3 | |
| R4 | Système de n équations linéaires à p inconnues ; coefficients, second membre, inconnues | définition | L1:p11,L2:p1,L3:p5 | I.A.1 | mixte (cadre 𝕂 et écriture générale de L1/L2, « liste de n équations » de L3, mot « inconnues » de L2) | |
| R5 | Remarque : convention d'indices a_{i,j} (i numéro de ligne, j numéro de colonne = inconnue) | remarque | L2:p1,L3:p5 | I.A.1 | fusion (même remarque), forme la plus complète L3 + L2 | |
| R6 | Exemple 4 : système à 2 équations et 3 inconnues, identification de n, p, a_{i,j}, b_i | exemple | L3:p5 | I.A.1 | garder L3, Annexe B | |
| R7 | Écriture condensée : ∀i ∈ ⟦1, n⟧, Σ_{j=1}^{p} a_{i,j}x_j = b_i | propriété | L1:p11 | I.A.1 | garder L1 | |
| R8 | Solution d'un système (p-uplet de 𝕂^p vérifiant les n équations) ; ensemble des solutions ; résoudre | définition | L1:p11,L2:p1,L3:p5 | I.A.2 | mixte (L2 le plus complet ; « p-liste » L1, « substituer » L3 = différences de forme) | |
| R9 | Exemple 5 : (−18, −6, 1) solution, (7, 2, 0) non solution | exemple | L3:p5 | I.A.2 | garder L3, Annexe B | |
| R10 | Système compatible (au moins une solution) / incompatible (aucune solution) | définition | L1:p11,L2:p1,L3:p6 | I.A.2 | fusion, forme la plus complète L2 | |
| R11 | Système homogène (second membre nul, « sans second membre ») ; système homogène associé (S_0) | définition | L1:p11,L2:p1,L3:p6 | I.A.3 | mixte ; notation (S_0) (L2 : (S_o)) | |
| R12 | Tout système homogène est compatible (solution nulle, appelée solution triviale) | propriété | L1:p11,L2:p1,L3:p6 | I.A.3 | fusion ; vocabulaire « solution triviale » de L3 | |
| R13 | Interprétation géométrique d'un système homogène 2 × 2 : deux droites passant par l'origine | remarque | L3:p6 | I.A.3 | garder L3 | |
| R14 | Systèmes équivalents (même ensemble de solutions) ; notation (S_1) ⟺ (S_2) | définition | L2:p1,L3:p5 | I.A.4 | fusion, notation de L2 | |
| R15 | Principe de résolution : transformer en un système équivalent plus simple | remarque | L3:p5 | I.A.4 | garder L3 | |
| R16 | Écriture matricielle AX = B ; matrice du système ; (x_1, …, x_p) solution ⟺ AX = B | définition | L1:p11 | I.B.1 | garder L1 (version du programme) | |
| R17 | Le système homogène associé s'écrit AX = 0 | propriété | L1:p11 | I.B.1 | garder L1 | |
| R18 | AX = Σ_{j=1}^{p} x_jC_j ; (x_1, …, x_p) solution ⟺ Σ x_jC_j = B | propriété | L1:p12 | I.B.2 | garder L1 | |
| R19 | (S) compatible ⟺ B combinaison linéaire des colonnes de A | propriété | L1:p12 | I.B.2 | garder L1 (programme : « compatible si B est combinaison linéaire des colonnes de A ») | |
| R20 | Droite du plan ax + by = e ; intersection de deux droites : un point, aucun, une infinité (trois cas) | remarque | L3:p1 | I.C.1 | garder L3 | |
| R21 | Figure : deux droites sécantes, parallèles, confondues | figure | L3:p2 | I.C.1 | Figure à extraire (L3 p. 2) | |
| R22 | Plan de l'espace ax + by + cz = d ; intersection de deux plans (trois cas) ; trois plans peuvent se couper en un point | remarque | L3:p2-3 | I.C.1 | garder L3 ; notation locale a′, b′, c′, d′ | |
| R23 | Exemple 1 : trois systèmes de 2 équations à 3 inconnues (aucune solution, un plan, une droite) | exemple | L3:p2-3 | I.C.1 | garder L3, Annexe B | |
| R24 | Méthode de substitution (exprimer une inconnue, remplacer ; réservée aux très petits systèmes) | méthode | L2:p4,L3:p2 | I.C.2 | fusion (même méthode) ; Annexe C | |
| R25 | Exemple : résolution de 3x + 2y = 1, 2x − 7y = −2 par substitution | exemple | L3:p2 | I.C.2 | garder L3, Annexe B | |
| R26 | Mini-exercices de la partie 1 (droites, Cramer, inverse, paramètre t) | exemple | L3:p4 | V.B | garder L3, Annexe B ; sans correction (à signaler) | |
| R27 | Un système linéaire admet soit aucune solution, soit une unique solution, soit une infinité de solutions | théorème | L2:p3,L3:p6 | II.A | fusion (L2 Prop. 5.5 = L3 Th. 1) ; aucune preuve dans les sources | |
| R28 | Remarque : deux solutions distinctes ⟹ une infinité de solutions | remarque | L3:p6 | II.A | garder L3 | |
| R29 | Mini-exercices de la partie 2 (systèmes à construire, systèmes à résoudre, homogène à solution non nulle) | exemple | L3:p6 | II.A | garder L3, Annexe B ; sans correction (à signaler) | |
| R30 | Structure de 𝒮_0 : contient (0, …, 0), stable par somme et par multiplication par un scalaire | proposition | L2:p3 | II.B | garder L2 | |
| R31 | Structure de 𝒮 : si (S) est compatible et X_0 une solution particulière, 𝒮 = X_0 + 𝒮_0 (X ∈ 𝒮 ⟺ X − X_0 ∈ 𝒮_0) | proposition | L1:p12,L2:p3 | II.C | mixte (hypothèse « compatible » de L2, écriture matricielle de L1, équivalence explicite de L2) ; version du programme | |
| R32 | Preuve de la structure de 𝒮 | preuve | L1:p12 | II.C | garder L1, Annexe A ; ERREUR E1 (M_{n,1}(𝕂) au lieu de M_{p,1}(𝕂)) ; renommer X_1 → X_0, H → Y | |
| R33 | Opérations élémentaires sur les lignes : échange L_i ↔ L_j, dilatation L_i ← λL_i (λ ≠ 0), transvection L_i ← L_i + λL_j (i ≠ j) | définition | L2:p1,L3:p7 | III.A | fusion ; notations du programme | |
| R34 | Toute opération élémentaire transforme un système en un système équivalent | théorème | L1:p12,L2:p1,L3:p7 | III.A | fusion (L1 Prop. 12, L2 Th.-déf. 5.1, L3 § 3.2) | |
| R35 | Preuve : les opérations élémentaires conservent l'ensemble des solutions | preuve | L1:p28 | III.A | garder L1, Annexe A ; renommer (S̃) → (S′) et µ → λ | |
| R36 | On peut remplacer L_i par une combinaison linéaire de lignes dans laquelle L_i figure | remarque | L2:p4 | III.A | garder L2 ; énoncé à compléter (coefficient de L_i non nul, déduit des opérations élémentaires combinées) | |
| R37 | Exemple 8 : résolution d'un système 3 × 3 par opérations élémentaires | exemple | L3:p7-8 | III.A | garder L3, Annexe B | |
| R38 | Système triangulaire supérieur (n équations, n inconnues, a_{i,j} = 0 pour i > j) ; triangulaire inférieur par analogie | définition | L2:p2 | III.B | garder L2 | |
| R39 | Un système triangulaire possède une unique solution ⟺ tous ses coefficients diagonaux sont non nuls | théorème | L2:p2 | III.B | garder L2 ; ERREUR E2 (« (T) » pour « (S) ») ; aucune preuve | |
| R40 | Méthode de remontée (résolution d'un système triangulaire) | méthode | L2:p4 | III.B | garder L2, Annexe C | |
| R41 | Système échelonné, définition de L2 : r pivots diagonaux a_{1,1}, …, a_{r,r} non nuls, puis n − r équations 0 = b_i | définition | L2:p2 | III.C.1 | contradiction C1 | |
| R42 | Système échelonné, définition de L3 : nombre de coefficients nuls en tête croissant strictement ; échelonné réduit | définition | L3:p6 | III.C.1 | contradiction C1 ; énoncé à compléter (cadre : n équations, p inconnues) | |
| R43 | Vocabulaire : pivots, équations principales et auxiliaires (de compatibilité), inconnues principales, paramètres, rang r | définition | L2:p2,5 | III.C.1 | garder L2 ; ERREUR E3 (« (E) » pour « (S) ») | |
| R44 | Exemple 6 : un système échelonné, un système non échelonné | exemple | L3:p6 | III.C.1 | garder L3, Annexe B | |
| R45 | Exemple 7 : résolution d'un système échelonné réduit | exemple | L3:p7 | III.C.1 | garder L3, Annexe B | |
| R46 | Système échelonné de rang r : compatible ⟺ équations auxiliaires vérifiées ; alors unique solution ⟺ r = p, infinité ⟺ r < p | théorème | L2:p2 | III.C.2 | garder L2 ; aucune preuve | |
| R47 | Méthode : résoudre un système échelonné | méthode | L2:p5 | III.C.2 | garder L2, Annexe C | |
| R48 | Exemple : systèmes échelonnés (S_1), (S_2), (S_3) dans ℝ⁴ | exemple | L2:p5 | III.C.2 | garder L2, Annexe B | |
| R49 | Tout système de n équations linéaires à p inconnues est équivalent à un système échelonné | théorème | L2:p3 | IV.A | garder L2 ; aucune preuve (la méthode R50 en tient lieu dans L1, sans être présentée comme preuve) | |
| R50 | Algorithme du pivot de Gauss, présentation générale (colonne nulle, choix du pivot, échange, transvections, équation (E) et système (Ŝ), solutions (∗), itération) | méthode | L1:p12-14 | IV.A | garder L1, Annexe C (version du programme : « en termes d'opérations élémentaires, toute technicité est exclue ») ; ERREUR E4 | |
| R51 | Méthode : échelonner un système par le pivot (total) de Gauss, avec permutation éventuelle des inconnues | méthode | L2:p6 | IV.A | garder L2, Annexe C ; ERREUR E5 (a_{i_1}^{(1)}) | |
| R52 | En pratique : permuter les inconnues seulement si indispensable, encadrer les pivots, arrêter dès une équation auxiliaire incompatible | remarque | L2:p6 | IV.B | garder L2 | |
| R53 | Méthode du pivot sur un exemple : forme échelonnée (pivots), forme échelonnée réduite (de bas à droite vers haut à gauche), solutions | méthode | L3:p8-9 | IV.B | garder L3, Annexe C | |
| R54 | Exemple : système 3 × 4 traité par les parties A, B, C | exemple | L3:p8-9 | IV.B | garder L3, Annexe B | |
| R55 | Méthode : résoudre un système (opérations évidentes, sinon pivot puis méthode R47) | méthode | L2:p7 | IV.B | garder L2, Annexe C ; ERREUR E6 (« (S) » pour le système échelonné) | |
| R56 | Exemple : système de 4 équations à 3 inconnues résolu par le pivot | exemple | L2:p7 | IV.B | garder L2, Annexe B | |
| R57 | Remarque : il peut être plus efficace de ne pas suivre strictement le pivot (analyse-synthèse) | remarque | L1:p14 | IV.B | garder L1 ; renvoi à l'exercice 19.1 absent des sources, non reproduit | |
| R58 | Mini-exercices de la partie 3 (systèmes échelonnés, opération réciproque, pivot, paramètres a, b) | exemple | L3:p9-10 | IV.B | garder L3, Annexe B ; sans correction (à signaler) | |
| R59 | Tout système homogène dont le nombre d'inconnues est strictement supérieur au nombre d'équations a une infinité de solutions | théorème | L3:p9 | IV.C | garder L3 ; seule justification : une phrase (forme échelonnée réduite) | |
| R60 | Exemple 9 : système homogène 4 × 5, ensemble infini de solutions | exemple | L3:p9 | IV.C | garder L3, Annexe B | |
| R61 | Système de Cramer : n équations, n inconnues, unique solution | définition | L2:p3 | V.A | garder L2 ; voir décision D4 (définition du programme par A inversible) | |
| R62 | (S) de Cramer ⟺ (S) équivalent à un système triangulaire à coefficients diagonaux non nuls | proposition | L2:p3 | V.A | garder L2 ; aucune preuve | |
| R63 | (S) de Cramer ⟺ (S_0) possède une unique solution | théorème | L2:p3 | V.A | garder L2 ; aucune preuve | |
| R64 | Formules de Cramer pour 2 équations à 2 inconnues (si ad − bc ≠ 0) | théorème | L3:p3 | V.B | HP (formules de Cramer hors programme PTSI) ; énoncé à compléter (cadre, unicité) | |
| R65 | Exemple 2 : système tx − 2y = 1, 3x + ty = 1 par Cramer | exemple | L3:p3 | V.B | garder L3, Annexe B | |
| R66 | Écriture matricielle d'un système 2 × 2 et résolution par X = A⁻¹B (formule de l'inverse d'une matrice 2 × 2) | propriété | L3:p3-4 | V.B | HP (formule de l'inverse 2 × 2 absente du programme, comatrice hors programme) ; renommer Y → B | |
| R67 | Exemple 3 : système x + y = 1, x + t²y = t par inversion, discussion sur t | exemple | L3:p4 | V.B | garder L3, Annexe B | |
| R68 | Méthode : système à second membre paramétré | méthode | L2:p7 | VI.A | garder L2, Annexe C | |
| R69 | Exemple : système à paramètres a, b, c au second membre | exemple | L2:p8 | VI.A | garder L2, Annexe B | |
| R70 | Méthode : système à coefficients paramétrés (triangulariser, retarder la discussion) | méthode | L2:p8 | VI.A | garder L2, Annexe C | |
| R71 | Exemple : système homogène (S_m) discuté selon m | exemple | L2:p8-9 | VI.A | garder L2, Annexe B ; ERREUR E7 (L_1 ↔ L_1) | |
| R72 | Droite du plan, droite de l'espace, plan de l'espace définis par un point et un ou deux vecteurs directeurs | définition | L2:p10 | VI.B | garder L2 | |
| R73 | Systèmes d'équations paramétriques d'une droite du plan, d'une droite de l'espace, d'un plan de l'espace | propriété | L2:p10 | VI.B | garder L2 | |
| R74 | Méthode : passer des équations paramétriques aux équations cartésiennes | méthode | L2:p10 | VI.B | garder L2, Annexe C | |
| R75 | Exemple : équation cartésienne du plan (ABC) | exemple | L2:p10-11 | VI.B | garder L2, Annexe B | |
| R76 | Méthode : intersection de deux plans | méthode | L2:p11 | VI.C | garder L2, Annexe C | |
| R77 | Exemple : intersection des plans Π et 𝒫 | exemple | L2:p11 | VI.C | garder L2, Annexe B | |
| R78 | Méthode : intersection d'une droite et d'un plan | méthode | L2:p11 | VI.C | garder L2, Annexe C | |
