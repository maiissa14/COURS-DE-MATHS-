# Recoupement des notions : Systèmes linéaires (maths, PTSI et PT)

Sources : L1 à L3 (`sources/maths/systemes_lineaires/fichiers.md`). Programmes : `travail/programme_chapitre.md`.
Pas d'extraits (agent 2a non utilisé) : colonne « items » vide. Pages = pages du PDF (balises `<!-- p. N -->`).
Règles HP : voir `decisions.md`. Une ligne « + preuve » donne une balise dans le corps et une dans l'Annexe A.

| id | notion | nature | sources | place | décision | items |
|---|---|---|---|---|---|---|
| R1 | Rôle des systèmes linéaires et but du chapitre | remarque (introduction) | L3:p1 | I.A.1 | garder L3 (sans les liens vidéo ni le renvoi au chapitre « Matrices ») |  |
| R2 | Équation linéaire dans les variables x_1, …, x_p | définition | L3:p1,L3:p4 | I.A.1 | garder L3:p4 (cas général) ; le cas ax+by=e de L3:p1 en est un cas particulier ; énoncé à compléter : coefficients dans K (L3 dit « réels », sa remarque p. 5 et L1, L2 autorisent K) |  |
| R3 | Équations linéaires à coefficients rationnels ou complexes | remarque | L3:p5 | I.A.1 | garder L3 |  |
| R4 | Équations implicites ; résoudre = rendre explicite | remarque | L3:p4 | I.A.1 | garder L3 |  |
| R5 | Équation linéaire 2x+3y=6 et contre-exemples (y^2, sin x, racine de y) | exemple | L3:p1 | I.A.1 | garder L3 |  |
| R6 | Système linéaire de n équations à p inconnues ; coefficients, inconnues, second membre | définition | L1:p11,L2:p1,L3:p5 | I.A.2 | mixte (liste d'équations de L3, forme générale et ensembles d'indices de L1 et L2, « inconnues » de L2 et L3) ; énoncé à compléter : n ≥ 1 (L3), coefficients dans K (L1, L2) |  |
| R7 | Rôle des indices i (ligne, équation) et j (colonne, inconnue) ; rangement en lignes et colonnes | remarque | L2:p1,L3:p5 | I.A.2 | mixte |  |
| R8 | Système de 2 équations à 3 inconnues : lecture de n, p et des coefficients (exemple 4 de L3) | exemple | L3:p5 | I.A.2 | garder L3 |  |
| R9 | Écriture du système avec le symbole somme | remarque | L1:p11 | I.A.2 | garder L1 |  |
| R10 | Système homogène (ou sans second membre) | définition | L1:p11,L2:p1,L3:p6 | I.A.3 | mixte (même propriété : tous les b_i nuls ; vocabulaire « sans second membre » de L1) |  |
| R11 | Système homogène associé | définition | L1:p11,L2:p1 | I.A.3 | mixte ; notation (S_0) |  |
| R12 | Solution d'un système linéaire | définition | L1:p11,L2:p1,L3:p5 | I.B.1 | mixte (p-uplet, p-liste ; L3 dit « réels » : forme générale K^p de L1 et L2) |  |
| R13 | Ensemble des solutions ; résoudre un système | définition | L2:p1,L3:p5 | I.B.1 | mixte |  |
| R14 | Vérifier qu'un triplet est ou n'est pas solution (exemple 5 de L3) | exemple | L3:p5 | I.B.1 | garder L3 |  |
| R15 | Système compatible | définition | L1:p11,L2:p1 | I.B.2 | mixte |  |
| R16 | Système incompatible | définition | L2:p1,L3:p6 | I.B.2 | mixte |  |
| R17 | Tout système homogène est compatible : solution nulle (dite triviale) | propriété | L1:p11,L2:p1,L3:p6 | I.B.2 | mixte ; justification en une phrase dans les trois sources |  |
| R18 | Systèmes équivalents (même ensemble de solutions) et notation ⟺ | définition | L2:p1,L3:p5 | I.B.3 | mixte (notation de L2) ; énoncé à compléter : même nombre d'inconnues (implicite) |  |
| R19 | Principe de résolution : se ramener à un système équivalent plus simple | remarque | L1:p12,L3:p5 | I.B.3 | mixte |  |
| R20 | Écriture matricielle AX = B : équivalence avec le système | propriété | L1:p11,L3:p3-4 | I.C.1 | garder L1 (cas général) ; L3 en est le cas 2×2, second membre Y renommé B ; énoncé à compléter : tailles de A, X et B |  |
| R21 | Écriture matricielle et matrice du système (vocabulaire) | définition | L1:p11 | I.C.1 | garder L1 |  |
| R22 | Écriture matricielle AX = 0 du système homogène associé | propriété | L1:p11 | I.C.1 | garder L1 |  |
| R23 | AX combinaison linéaire des colonnes de A ; caractérisation des solutions | propriété | L1:p12 | I.C.2 | garder L1 |  |
| R24 | Compatible si et seulement si B est combinaison linéaire des colonnes de A | propriété | L1:p12 | I.C.2 | garder L1 ; conforme au programme PTSI |  |
| R25 | Structure de l'ensemble des solutions du système homogène : solution nulle, somme, multiple (prop. 5.6 de L2) | proposition | L2:p3 | I.D.1 | garder L2 ; aucune preuve dans les sources |  |
| R26 | Un système homogène ayant une solution non nulle en a une infinité (mini-exercice 4) | exercice sans correction | L3:p6 | I.D.1 | garder L3 en Annexe B ; sans correction : à signaler ; ne pas rédiger de preuve |  |
| R27 | Structure de l'ensemble des solutions d'un système compatible : solution particulière + solutions du système homogène associé | proposition + preuve | L1:p12,L2:p3 | I.D.2 | mixte (même propriété) ; preuve de L1 en Annexe A ; énoncé à compléter : système supposé compatible (L2) ; ERREUR de taille dans la preuve de L1 |  |
| R28 | Opérations élémentaires sur les lignes : échange, dilatation, transvection | définition | L1:p28,L2:p1,L3:p7 | II.A.1 | mixte (noms de L1, notations communes) |  |
| R29 | Toute opération élémentaire sur les lignes donne un système équivalent | proposition + preuve | L1:p12,28,L2:p1,L3:p7 | II.A.2 | mixte (prop. 12 de L1 = th. 5.1 de L2) ; preuve de L1:p28 en Annexe A |  |
| R30 | Remplacer une ligne par une combinaison linéaire de lignes où elle figure | remarque | L2:p4 | II.A.2 | garder L2 ; énoncé à compléter : « figure » = coefficient non nul (déduit du th. 5.1) |  |
| R31 | Résolution d'un système 3×3 par opérations élémentaires (exemple 8 de L3) | exemple | L3:p7-8 | II.A.2 | garder L3 |  |
| R32 | Quelle opération permet de revenir de (S') à (S) ? (mini-exercice 3) | exercice sans correction | L3:p9 | II.A.2 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R33 | Système triangulaire supérieur | définition | L2:p2 | II.B.1 | garder L2 |  |
| R34 | Système triangulaire inférieur, par analogie | remarque | L2:p2 | II.B.1 | garder L2 (ne pas développer) |  |
| R35 | Système triangulaire : solution unique si et seulement si les coefficients diagonaux sont non nuls (th. 5.2) | théorème | L2:p2 | II.B.2 | garder L2 ; aucune preuve dans les sources ; ERREUR (T) pour (S) |  |
| R36 | Résoudre un système triangulaire par remontée (méthode 5.1) | méthode | L2:p4 | II.B.2 | garder L2 |  |
| R37 | Système (L_i) : x_i − x_{i+1} = 1, (L_n) : x_n = 1 (mini-exercice 2) | exercice sans correction | L3:p6 | II.B.2 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R38 | Système échelonné, version à pivots diagonaux et équations auxiliaires | définition | L2:p2 | II.C.1 | contradiction C1 ; garder L2, à côté de R39 |  |
| R39 | Système échelonné, version « nombre de coefficients nuls en début de ligne » | définition | L3:p6 | II.C.1 | contradiction C1 ; garder L3, à côté de R38 ; énoncé imprécis pour les lignes entièrement nulles : à signaler |  |
| R40 | Un système échelonné non réduit et un système non échelonné (exemple 6 de L3) | exemple | L3:p6 | II.C.1 | garder L3 ; relève de la définition R39 |  |
| R41 | Pivots d'un système échelonné | définition | L2:p2 | II.C.2 | garder L2 ; à distinguer du pivot choisi pendant l'algorithme (R55) |  |
| R42 | Inconnues principales ; inconnues (variables) auxiliaires, libres ou paramètres | définition | L2:p2,L2:p5,L3:p9 | II.C.2 | mixte (« variable libre » de L2:p5 et L3:p9) |  |
| R43 | Équations principales et équations auxiliaires (ou de compatibilité) | définition | L2:p2,L2:p5 | II.C.2 | garder L2 |  |
| R44 | Rang d'un système échelonné | définition | L2:p2 | II.C.2 | garder L2 ; ERREUR (E) pour (S) |  |
| R45 | Compatibilité d'un système échelonné et nombre de solutions selon r = p ou r < p (th. 5.3) | théorème | L2:p2 | II.C.3 | garder L2 ; aucune preuve dans les sources |  |
| R46 | Résoudre un système échelonné (méthode 5.2) | méthode | L2:p5 | II.C.3 | garder L2 |  |
| R47 | Résolution de trois systèmes échelonnés à quatre inconnues | exemple | L2:p5 | II.C.3 | garder L2 |  |
| R48 | Trois systèmes échelonnés à résoudre (mini-exercice 2) | exercice sans correction | L3:p9 | II.C.3 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R49 | Système échelonné réduit | définition | L3:p6 | II.C.4 | HP (PTSI et PT) ; garder L3 |  |
| R50 | Les systèmes échelonnés réduits sont particulièrement simples à résoudre | remarque | L3:p6 | II.C.4 | HP (PTSI et PT) ; garder L3 |  |
| R51 | Résolution d'un système échelonné réduit à quatre inconnues (exemple 7 de L3) | exemple | L3:p7 | II.C.4 | HP (PTSI et PT) ; garder L3 |  |
| R52 | Écrire des systèmes échelonnés, réduits ou non (mini-exercice 1) | exercice sans correction | L3:p9 | II.C.4 | HP (PTSI et PT) ; garder L3 en Annexe B ; sans correction : à signaler |  |
| R53 | Tout système linéaire est équivalent à un système échelonné (th. 5.4) | théorème | L2:p3,L3:p8 | II.D.1 | garder L2 ; aucune preuve complète dans les sources ; avec la définition R38, vrai à permutation près des inconnues (L2:p6) : à signaler |  |
| R54 | Tout système linéaire se ramène à un système échelonné réduit | propriété | L3:p8,L3:p9 | II.D.1 | HP (PTSI et PT) ; garder L3 ; ligne séparée de R53 (conclusion plus forte) |  |
| R55 | Pivot choisi à une étape de l'algorithme | définition | L1:p13,L2:p6,L3:p8 | II.D.2 | mixte ; L1 et L3 le choisissent dans la colonne de x_1, L2 parmi tous les coefficients non nuls (choix de méthode, pas une contradiction) |  |
| R56 | Algorithme du pivot, présentation générale : colonne de x_1 nulle ou non, échange, élimination, itération | méthode | L1:p12-14 | II.D.2 | garder L1 |  |
| R57 | Correspondance entre les solutions de (S) et celles du système réduit à p−1 inconnues, formule (*) | propriété + preuve | L1:p13-14 | II.D.2 | garder L1 ; justification de L1:p14 en Annexe A ; ERREUR (S) pour (S chapeau) |  |
| R58 | Échelonner un système par le pivot total (méthode 5.3) | méthode | L2:p6 | II.D.2 | garder L2 ; ligne séparée de R56 (permutation des inconnues) |  |
| R59 | Conseils pratiques pour l'algorithme de Gauss | remarque | L2:p6 | II.D.2 | garder L2 |  |
| R60 | Résoudre un système linéaire quelconque en deux étapes (méthode 5.4) | méthode | L2:p7 | II.D.2 | garder L2 |  |
| R61 | Résolution d'un système de 4 équations à 3 inconnues | exemple | L2:p7 | II.D.2 | garder L2 |  |
| R62 | Du système échelonné au système échelonné réduit : parties A, B et C | méthode | L3:p8-9 | II.D.2 | HP (PTSI et PT) pour le passage à la forme réduite ; garder L3, étapes tirées de la description sur l'exemple |  |
| R63 | Pivot de Gauss complet sur un système de 3 équations à 4 inconnues | exemple | L3:p8-9 | II.D.2 | HP (PTSI et PT) pour la partie B ; garder L3 |  |
| R64 | Deux systèmes à résoudre par le pivot de Gauss (mini-exercice 4) | exercice sans correction | L3:p10 | II.D.2 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R65 | Un système linéaire a aucune, une seule ou une infinité de solutions | théorème | L2:p3,L3:p6 | II.D.3 | mixte (même propriété) ; preuve renvoyée par L3 à un autre chapitre : pas de preuve |  |
| R66 | Deux solutions différentes donnent une infinité de solutions | remarque | L3:p6 | II.D.3 | garder L3 |  |
| R67 | Écrire un système de 4 équations à 3 inconnues sans solution, à solution unique, à infinité de solutions (mini-exercice 1) | exercice sans correction | L3:p6 | II.D.3 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R68 | Trois systèmes à résoudre (mini-exercice 3) | exercice sans correction | L3:p6 | II.D.3 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R69 | Système homogène ayant strictement plus d'inconnues que d'équations : infinité de solutions (th. 2 de L3) | théorème | L3:p9 | II.D.3 | garder L3 ; L3 le déduit de R54 sans preuve détaillée ; lié au programme PTSI (dimension de l'espace des solutions) |  |
| R70 | Système homogène de 4 équations à 5 inconnues (exemple 9 de L3) | exemple | L3:p9 | II.D.3 | garder L3 ; utilise la forme échelonnée réduite |  |
| R71 | Résolution par substitution | méthode | L2:p4,L3:p2 | II.D.4 | mixte (étapes communes ; limite n, p ≤ 2 de L2) |  |
| R72 | Système 2×2 résolu par substitution | exemple | L3:p2 | II.D.4 | garder L3 |  |
| R73 | Ne pas suivre scrupuleusement le pivot ; analyse-synthèse | remarque | L1:p14 | II.D.4 | garder L1 sans le renvoi à l'exercice 19.1 (absent des sources) |  |
| R74 | Système de Cramer | définition | L2:p3 | III.A.1 | garder L2 ; programme PTSI : A carrée et inversible (formulation équivalente, voir decisions.md) |  |
| R75 | De Cramer si et seulement si équivalent à un système triangulaire à diagonale non nulle (prop. 5.8) | proposition | L2:p3 | III.A.2 | garder L2 ; aucune preuve dans les sources |  |
| R76 | De Cramer si et seulement si le système homogène associé a une unique solution (th. 5.9) | théorème | L2:p3 | III.A.3 | garder L2 ; aucune preuve dans les sources |  |
| R77 | Déterminant d'ordre 2 | définition | L3:p3 | III.B.1 | garder L3 |  |
| R78 | Inverse d'une matrice 2×2 de déterminant non nul | propriété | L3:p4 | III.B.2 | garder L3 ; aucune preuve dans les sources |  |
| R79 | Solution unique X = A^{-1}B lorsque A est inversible (cas 2×2) | propriété | L3:p3-4 | III.B.2 | garder L3 (énoncé limité au cas 2×2) ; second membre Y renommé B ; aucune preuve dans les sources |  |
| R80 | Résoudre un système par inversion de matrice | méthode | L3:p3-4 | III.B.2 | garder L3 |  |
| R81 | Système 2×2 à paramètre t résolu par inversion (exemple 3 de L3) | exemple | L3:p4 | III.B.2 | garder L3 |  |
| R82 | Formules de Cramer pour un système 2×2 | propriété | L3:p3 | III.B.3 | HP (PTSI et PT, cité comme tel par les deux programmes) ; garder L3 ; aucune preuve dans les sources |  |
| R83 | Numérateurs des formules de Cramer : colonne remplacée par le second membre | remarque | L3:p3 | III.B.3 | HP (PTSI et PT) ; garder L3 |  |
| R84 | Résoudre un système 2×2 par la méthode de Cramer | méthode | L3:p3 | III.B.3 | HP (PTSI et PT) ; garder L3 |  |
| R85 | Système 2×2 à paramètre t résolu par les formules de Cramer (exemple 2 de L3) | exemple | L3:p3 | III.B.3 | HP (PTSI et PT) ; garder L3 |  |
| R86 | Résoudre deux systèmes de trois façons et tracer les droites (mini-exercice 1) | exercice sans correction | L3:p4 | III.B.3 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R87 | Résoudre un système à second membre paramétré (méthode 5.5) | méthode | L2:p7 | IV.A.1 | garder L2 |  |
| R88 | Système 3×3 à second membre (a, b, c) | exemple | L2:p8 | IV.A.1 | garder L2 |  |
| R89 | Système 2×2 de second membre (t, t^2) (mini-exercice 2) et système 3×3 selon a et b (mini-exercice 5) | exercice sans correction | L3:p4,L3:p10 | IV.A.1 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R90 | Paramètres au premier membre : retarder la discussion | remarque | L2:p8 | IV.A.2 | garder L2 |  |
| R91 | Résoudre un système à coefficients paramétrés (méthode 5.6) | méthode | L2:p8 | IV.A.2 | garder L2 |  |
| R92 | Système homogène (S_m) | exemple | L2:p8-9 | IV.A.2 | garder L2 |  |
| R93 | Deux systèmes 2×2 à discuter selon t (mini-exercice 3) | exercice sans correction | L3:p4 | IV.A.2 | garder L3 en Annexe B ; sans correction : à signaler |  |
| R94 | Équation d'une droite du plan | propriété | L3:p1 | IV.B.1 | garder L3 |  |
| R95 | Équation d'un plan de l'espace | propriété | L3:p2 | IV.B.1 | garder L3 |  |
| R96 | Droite du plan : point et vecteur directeur | définition | L2:p10 | IV.B.2 | garder L2 |  |
| R97 | Droite de l'espace : point et vecteur directeur | définition | L2:p10 | IV.B.2 | garder L2 ; énoncé à compléter : vecteur directeur non nul (dit pour la droite du plan et dans la méthode 5.7) |  |
| R98 | Plan de l'espace : point et deux vecteurs directeurs non colinéaires | définition | L2:p10 | IV.B.2 | garder L2 |  |
| R99 | Systèmes d'équations paramétriques d'une droite du plan, d'une droite de l'espace, d'un plan | propriété | L2:p10 | IV.B.2 | garder L2 |  |
| R100 | Passer des équations paramétriques aux équations cartésiennes (méthode 5.7) | méthode | L2:p10 | IV.B.3 | garder L2 |  |
| R101 | Plan passant par trois points : équation cartésienne | exemple | L2:p10-11 | IV.B.3 | garder L2 |  |
| R102 | Intersection de deux droites du plan : trois cas | propriété | L3:p1,L3:p2 | IV.C.1 | garder L3 ; énoncé à compléter : cas 2 « parallèles et distinctes » (déduit du cas 3) |  |
| R103 | Droites sécantes, parallèles, confondues | figure | L3:p2 | IV.C.1 | garder L3 ; figure à extraire |  |
| R104 | Système homogène 2×2 : deux droites passant par l'origine | remarque | L3:p6 | IV.C.1 | garder L3 |  |
| R105 | Intersection de deux plans : trois cas | propriété | L3:p2 | IV.C.2 | garder L3 |  |
| R106 | Deux plans : aucune ou une infinité de solutions ; plans confondus et droite commune à distinguer | remarque | L3:p3 | IV.C.2 | garder L3 (sans le renvoi aux « chapitres suivants ») |  |
| R107 | Déterminer l'intersection de deux plans (méthode 5.8) | méthode | L2:p11 | IV.C.2 | garder L2 |  |
| R108 | Trois systèmes de 2 équations à 3 inconnues : plans parallèles, confondus, sécants (exemple 1 de L3) | exemple | L3:p2-3 | IV.C.2 | garder L3 |  |
| R109 | Intersection de deux plans donnés par leurs équations | exemple | L2:p11 | IV.C.2 | garder L2 ; point A renommé N (A désigne déjà un autre point dans R101) |  |
| R110 | Trois plans peuvent se couper en un seul point | remarque | L3:p3 | IV.C.2 | garder L3 |  |
| R111 | Déterminer l'intersection d'une droite et d'un plan (méthode 5.9) | méthode | L2:p11 | IV.C.3 | garder L2 ; aucun exemple dans les sources |  |
