# Signalements : systèmes_linéaires_et_calcul_matriciel

## I

COMPLETE | R27 | preuves/I.tex | L2 p.3 | seul le point 4 est démontré (« par exemple ») ; points 1 et 2 renvoyés aux propriétés de K (L4 p.3) | calculs coefficient par coefficient des points 1, 2, 3 et 5
COMPLETE | R39 | preuves/I.tex | L4 p.5 | preuve remplacée par « immédiat » | calcul du coefficient d'indice (k,l) de la somme avec les symboles de Kronecker

## II

COMPLETE | R58 | preuves/II.tex | L4 p.26 | seconde formule annoncée analogue | calcul du coefficient de A(λC+μD)
EVITEE | R60 | - | L4 p.26, L5 p.26 | dernière somme sur l écrite de 1 à q : borne p utilisée (décision, L2 et L3)
COMPLETE | R63 | preuves/II.tex | L2 p.6 | égalité I_n A = A annoncée « de la même façon » | calcul du coefficient de I_n A
COMPLETE | R64 | exemples/II.tex | L3 p.3 | « un simple calcul montre » que JAJ = sJ | calcul de AJ puis de JAJ
EVITEE | R67 | - | L3 p.2 | B déclaré de taille (q,r) : taille (p,r) par décision ; B n'intervient plus que dans R69
COMPLETE | R69 | preuves/II.tex | L4 p.27, L5 p.27 | point sur les lignes « de la même manière » | calcul du coefficient de L_i B
ILLISIBLE | R73 | - | L3 p.3 | schéma des tailles des blocs mal converti : tailles écrites d'après la compatibilité des produits

## III

COMPLETE | R91 | preuves/III.tex | L4 p.10 | démonstration remplacée par « analogue à la précédente » | preuve par transposition à partir de la proposition sur les lignes
COMPLETE | R92 | exemples/III.tex | L3 p.13 | « comme on le vérifie aisément » pour l'inverse de la matrice d'échange | PP = I_n en échangeant de nouveau les lignes i et j
EVITEE | R117 | - | L4 p.12 | X et la solution particulière dits de M_{n,1} : la version de L3 (X dans K^p) est utilisée
ERREUR | R118 | corps/III.tex | L4 p.12 | sous-espace affine dirigé par H | dirigé par l'ensemble des solutions du système homogène associé | proposition 11 : H désigne un élément de cet ensemble
ERREUR | R119 | corps/III.tex | L3 p.6 | combinaisons linéaires de X_1, …, X_n | combinaisons linéaires de X_1, …, X_r | la notation et la formule qui suivent portent sur X_1, …, X_r

## IV

COMPLETE | R126 | preuves/IV.tex | L4 p.28 | cas de la dilatation traité « de la même manière » | vérification de la i-ème équation et dilatation inverse
COMPLETE | R126 | preuves/IV.tex | L3 p.8 | preuve faite sur des exemples d'opérations | opération inverse de chacune des trois opérations générales
COMPLETE | R132 | preuves/IV.tex | L3 p.15 | « découle directement du précédent » | matrice triangulaire à diagonale non nulle inversible (R327) puis solution unique (R279) ; seul le sens suffisant est prouvé dans les sources
COMPLETE | R146 | methodes/IV.tex | L4 p.14 | formule des solutions renvoyant au système de départ (S) | (x2, …, xp) solution du sous-système chapeau, selon la décision
COMPLETE | R152 | exemples/IV.tex | L6 p.7 | étapes d'échelonnement L3 et L4 absentes | L3 ← L3 − L2 et L4 ← L4 − 3L2
COMPLETE | R158 | preuves/IV.tex | L7 p.9 | preuve réduite à « implique le résultat suivant » | système échelonné réduit homogène, rang au plus n, strictement inférieur à p, donc infinité de solutions
COMPLETE | R159 | exemples/IV.tex | L7 p.9 | forme échelonnée réduite donnée sans calcul | suite des opérations élémentaires
COMPLETE | R172 | preuves/IV.tex | L3 p.7 | vecteur normal au plan « pour une raison analogue » | preuve par le produit scalaire
ERREUR | R155 | preuves/IV.tex | L2 p.16 | au plus p - 1 itérations | au plus p itérations | la matrice colonne (1, 1) a p = 1 et demande une itération
ERREUR | R164 | exemples/IV.tex | L6 p.8 | L3 ← L3 − 5L2 (après L2 ← L2/5 à la même étape) | L3 ← L3 − 25L2 | juste seulement si L2 désigne l'ancienne ligne ; avec la nouvelle, 25y − 5y ne s'annule pas
ERREUR | R166 | exemples/IV.tex | L6 p.9 | annotation L1 ↔ L1 sur la troisième ligne | L3 ↔ L1 | la troisième ligne est l'ancienne première
EVITEE | R154 | - | L3 p.9 | dernière ligne écrite y = -1 - t, conforme aux solutions annoncées dans l'énoncé
COQUILLE | R132 | corps/IV.tex | L6 p.2 | coefficients diagonaux de (T) | ses coefficients diagonaux
COQUILLE | R136 | corps/IV.tex | L6 p.2 | rang du système (E) | rang du système (S)
COQUILLE | R146 | methodes/IV.tex | L6 p.6 | a_{i_1}^{(1)} | a_{i,1}^{(1)}

## V

COMPLETE | R196 | exemples/V.tex | L3 p.3 | calcul de J au carré et récurrence laissés au lecteur (récurrence dite immédiate dans L1 p.6) | J au carré égale nJ, initialisation et hérédité
COMPLETE | R199 | preuves/V.tex | L3 p.3, L5 p.15, L2 p.7 | preuve renvoyée au cas réel | commutation de B avec les puissances de A, puis récurrence avec la formule de Pascal
COMPLETE | R200 | preuves/V.tex | L3 p.3, L5 p.15 | preuve renvoyée au cas réel | développement et somme télescopique
COMPLETE | R215 | preuves/V.tex | L4 p.17, L5 p.17 | preuve remplacée par « c'est évident » | calcul des coefficients de AB, puis BA
COMPLETE | R217 | preuves/V.tex | L2 p.19 | récurrence annoncée mais non écrite | initialisation et hérédité
COMPLETE | R236 | exemples/V.tex | L2 p.22 | cas de la seconde matrice traité par « idem » | calcul de la transposée du produit de la transposée de B par B
COMPLETE | R249 | exemples/V.tex | L1 p.6 | carré et cube de la matrice nilpotente non calculés | les deux puissances
COMPLETE | R252 | exemples/V.tex | L1 p.7 | expression de la suite beta non calculée | beta_k pour tout k
COMPLETE | R254 | exemples/V.tex | L1 p.11 | récurrence sur les puissances de A non écrite | initialisation et hérédité
ERREUR | R249 | exemples/V.tex | L1 p.6 | somme jusqu'à n, en supposant n au moins 2 (lettres du cours : exposant k, indice i) | somme jusqu'à k ; la formule vaut pour tout k | les cas k = 0 et k = 1 se vérifient directement
EVITEE | R214 | - | L4 p.17, L5 p.17 | corrigée selon la décision de la notion : le cours écrit que LC (et non CL) est de taille 1
EVITEE | R212 | - | L4 p.16, L5 p.16 | la source introduit A puis écrit M dans l'égalité ; le cours écrit A, comme dans la remarque suivante de la source
EVITEE | R250 | - | L2 p.7 | la source écrit k dans N pour la nilpotence ; le cours écrit k dans N*, comme la définition retenue
COQUILLE | R247 | methodes/V.tex | L1 p.6 | (D+N)^p \sum (signe égal manquant) | (D+N)^p = \sum

## VI

COMPLETE | R265 | exemples/VI.tex | L2 p.8 | vérification de BA = I laissée au lecteur | calcul du produit BA
COMPLETE | R268 | exemples/VI.tex | L3 p.10 | vérification « aisée » non faite | calcul des produits AB et BA
COMPLETE | R274 | preuves/VI.tex | L2 p.9 | preuve remplacée par « de façon analogue » | récurrence sur m
COMPLETE | R275 | preuves/VI.tex | L3 p.12 | récurrence et cas négatif non rédigés | récurrence pour k positif, puis cas k négatif appliqué à l'inverse
COMPLETE | R284 | preuves/VI.tex | L3 p.10 | seul le cas de la première ligne est traité | cas d'une ligne quelconque, puis des colonnes par transposition
COMPLETE | R290 | preuves/VI.tex | L2 p.10 | vérification de BA = I remplacée par « idem » | calcul du produit BA
EVITEE | R284 | - | L3 p.10 | la ligne est écrite avec les indices à partir de 2 dans les deux égalités, comme dans la première égalité de la source et selon la décision du tableau
QUESTION | R280 | corps/VI.tex | L1 p.4 | L1 énonce sans preuve l'équivalence entre système de Cramer (pour un second membre donné) et inversibilité ; D7 demande de la montrer : faut-il ajouter une preuve de la réciproque à partir des résultats de la partie VII ?

## VII

COMPLETE | R297 | preuves/VII.tex | L4 p.20 | vérification du produit dite immédiate | produits calculés par les opérations sur les lignes
COMPLETE | R298 | preuves/VII.tex | L4 p.20 | réciproque de la conservation de l'inversibilité | retour de B à A par l'opération inverse
COMPLETE | R302 | preuves/VII.tex | L2 p.17 | inversibilité de A déduite d'un seul produit EA égal à I_n | A égale E^{-1} car E est inversible
COMPLETE | R303 | preuves/VII.tex | L2 p.18 | implication (iii) vers (ii) | cas B nul
COMPLETE | R305 | corps/VII.tex | L4 p.22 | hypothèse n au moins égal à 2 | ajoutée à l'énoncé
COMPLETE | R306 | preuves/VII.tex | L4 p.30 | cas du pivot déjà en première ligne | aucun échange si i égale 1
COMPLETE | R328 | preuves/VII.tex | L2 p.20 | annulation des coefficients au-dessus des pivots | transvections
COMPLETE | R328 | preuves/VII.tex | L2 p.20 | absence de pivot en colonne l dite claire | argument sur les lignes l à n
COMPLETE | R329 | preuves/VII.tex | L3 p.15 | étape générale remplacée par et ainsi de suite | étape k rédigée
COMPLETE | R322 | exemples/VII.tex | L5 p.23 | opération L2 reçoit L2 - 2L3 non notée | opération indiquée
COMPLETE | R323 | exemples/VII.tex | L4 p.24 | dernière opération manquante | L1 reçoit -L1 et L2 reçoit -L2
ERREUR | R308 | methodes/VII.tex | L1 p.7 | Chacune de ces méthodes permet de savoir si A est inversible ou pas | la relation polynomiale ne conclut que si le terme constant est non nul | I_n vérifie A² - A = 0 et est inversible
EVITEE | R319 | - | L1 p.9 | écrit L1 échangée avec L2, selon la décision
EVITEE | R319 | - | L1 p.9 | écrit 0 en position (1,3) après L1 moins L3, selon la décision
EVITEE | R323 | - | L4 p.24, L5 p.24 | opération écrite une seule fois, dernière étape corrigée selon la décision
EVITEE | R322 | - | L4 p.23 | étiquettes d'opérations décalées dans L4 : celles de L5 sont reprises
EVITEE | R326 | - | L3 p.10 | produit écrit deux fois dans le même ordre : les deux ordres sont écrits, comme en L4
ILLISIBLE | R311 | - | L1 p.8 | colonnes tronquées à deux composantes : écrit X égale A^{-1}Y
ILLISIBLE | R321 | - | L3 p.13 | second membre de la troisième équation et de la troisième ligne finale tronqués : écrits c et b - c
ILLISIBLE | R323 | - | L4 p.24 | matrice intermédiaire et dernière ligne du tableau brouillées : omises
ILLISIBLE | R325 | - | L1 p.10 | présentation brouillée de A, A² et A³ : écrites séparément
COQUILLE | R306 | preuves/VII.tex | L4 p.31 | [1, j - 1] | intervalle d'entiers de 1 à j - 1

## lecteur

ERREUR | R249 | - | L1 p.6 | somme jusqu'à n, en supposant n au moins 2 | somme jusqu'à p ; la formule vaut pour tout p | le cas p = 0 et p = 1 se vérifie directement
ERREUR | R308 | - | L1 p.7 | chaque méthode permet de savoir si A est inversible ou non | la relation polynomiale ne conclut que si le terme constant est non nul | I_n vérifie A² - A = 0 et est inversible
ERREUR | R319 | - | L1 p.9 | première opération notée L2 échangée avec L2 | L1 échangée avec L2 | les deux premières lignes sont échangées
ERREUR | R319 | - | L1 p.9 | coefficient (1,3) égal à 1 après L1 moins L3 | coefficient (1,3) égal à 0 | la matrice suivante a bien 0
ERREUR | R155 | - | L2 p.16 | au plus p - 1 itérations | au plus p itérations | la matrice colonne (1, 1) a p = 1 et demande une itération
ERREUR | R154 | - | L3 p.9 | dernière ligne y = -1 | y = -1 - t | solutions annoncées dans l'énoncé
ERREUR | R284 | - | L3 p.10 | ligne (1, -lambda_1, …, -lambda_n) | ligne (1, -lambda_2, …, -lambda_n) | première égalité de la preuve
ERREUR | R118 | - | L4 p.12 | sous-espace affine dirigé par H | dirigé par l'ensemble des solutions du système homogène associé | proposition 11
ERREUR | R214 | - | L4 p.17, L5 p.17 | la matrice CL est de taille 1 | la matrice LC est de taille 1 | C a n lignes et 1 colonne
ERREUR | R323 | - | L4 p.24, L5 p.24 | dernière opération L3 reçoit L3 + L1 + L2 écrite deux fois | L1 reçoit -L1 et L2 reçoit -L2 | les deux premières lignes changent de signe
CONTRADICTION | R202 | - | L1 p.6, L3 p.3, L4 p.15 | l'indice de nilpotence vaut au moins 2, ou au moins 1 | au moins 1 : la matrice nulle est nilpotente d'indice 1 (C1)
ECARTE | L2.17,L2.18,L2.19,L2.43,L2.44,L2.45,L2.63,L2.64,L2.65,L2.70,L2.71,L2.72,L2.93,L2.94,L2.95,L2.121,L2.122,L2.123,L2.124,L2.125,L2.126,L7.16,L7.17,L7.18,L7.32,L7.33,L7.34,L7.35,L7.46,L7.47,L7.48,L7.49,L7.50 | exercice sans corrigé
