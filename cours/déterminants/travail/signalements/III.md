EVITEE | R86 | - | L1 p.3 | le signe est inclus dans le mineur ; convention D11 retenue : mineur sans signe, cofacteur avec signe, formules de L1 réécrites
EVITEE | R87 | - | L3 p.8 | premier signe + placé en haut à droite ; D12 : en haut à gauche
COMPLETE | R90 | preuves/III.tex | L2 p.14 | valeur de phi(I_{n-1}) renvoyée à un exemple du manuel non fourni | retrait à la dernière colonne d'une combinaison des autres pour obtenir I_n
COMPLETE | R92 | preuves/III.tex | L2 p.7 | « le résultat est alors immédiat par récurrence » | récurrence rédigée, initialisation en taille 1 comprise
COMPLETE | R94 | preuves/III.tex | L5 p.9 | « même chose sur les lignes » pour la formule suivant une ligne | application de la formule à la transposée
EVITEE | R93 | - | L9 p.29 | dernier vecteur de D_{i,j} noté e_j ; D13 : e_i, conforme à L2
COMPLETE | R104 | preuves/III.tex | L6 p.4 | déterminants des deux facteurs non calculés | développements successifs suivant la première colonne puis la dernière ligne
COMPLETE | R104 | preuves/III.tex | L6 p.4 | « la propriété se généralise par récurrence » | récurrence sur le nombre de blocs
EVITEE | R104 | - | L1 p.6 | déterminant triangulaire par blocs donné comme produit des coefficients diagonaux ; D14 : produit des déterminants des blocs diagonaux
COMPLETE | R105 | corps/III.tex | L6 p.4 | aucune justification de la non-égalité (contre-exemple demandé par le dossier) | matrice antidiagonale de taille 4 (exemple de L3 et L1) découpée en blocs 2x2
EVITEE | R108 | - | L1 p.7 | « ces manipulations changent les coefficients mais le déterminant reste identique », sans restriction ; restreint à l'ajout d'une combinaison des autres rangées
COMPLETE | R100 | exemples/III.tex | L6 p.5 | calcul du déterminant après développement | développement du déterminant de taille 3 jusqu'à -48
COMPLETE | R101 | exemples/III.tex | L6 p.5 | degré au plus 3 affirmé sans justification | argument par la formule de la taille 3
COMPLETE | R107 | exemples/III.tex | L6 p.4 | valeur finale non calculée | (-2)(-20)(8) = 320
ERREUR | R111 | exemples/III.tex | L3 p.13 | 1 × det(5 2 4 ; 0 1 0 ; 3 -1 3) + 3 × det(0 1 0 ; 0 5 0 ; 3 -1 3), puis mineurs de taille 2 (1 0 ; -1 3) et (1 0 ; 5 0) | 1 × det(5 2 4 ; 0 5 0 ; 3 -1 3) + 3 × det(5 2 4 ; 0 1 0 ; 3 -1 3) = 5 × det(5 4 ; 3 3) + 3 × det(5 4 ; 3 3) = 15 + 9 = 24 | développement suivant C2 recalculé, lignes et matrices mal transcrites
ERREUR | R111 | exemples/III.tex | L3 p.14 | 8 × (1.5 - 1.2) = 24 | 8 × (15 - 12) = 24 | det(5 4 ; 3 3) = 15 - 12
COMPLETE | R111 | exemples/III.tex | L3 p.14 | matrice obtenue après C2 ← C2 - C3 illisible dans la source | matrice de taille 4 écrite
COMPLETE | R114 | exemples/III.tex | L1 p.8 | opération L3 ← L3 + L2 non indiquée | opération ajoutée
COMPLETE | R115 | exemples/III.tex | L3 p.11 | valeur du déterminant non calculée | développement suivant C3, valeur -11
EVITEE | R117 | - | L3 p.12 | C3 remplacée par 3C3 + 2C2 sans diviser par 3 ; D16 : C3 ← C3 + (2/3)C2, valeur -9
COMPLETE | R117 | exemples/III.tex | L3 p.12 | opération C2 ← C2 + 2C1 non indiquée | opération ajoutée
COMPLETE | R119 | exemples/III.tex | L5 p.9 | opération L3 ← L3 - 4L1 non indiquée | opération ajoutée
COMPLETE | R120 | exemples/III.tex | L6 p.5 | « par opérations successives, on trouve -36 » | opérations et développements détaillés
ERREUR | R122 | exemples/III.tex | L3 p.13 | C1 ← -(c/d) C2 | C1 ← C1 - (c/d) C2 | le « a+2b, c+2d » intermédiaire est sans doute « a+λb, c+λd » avec λ = -c/d
COMPLETE | R124 | exemples/III.tex | L5 p.9 | opération L3 ← L3 - L1 non indiquée | opération ajoutée
COMPLETE | R127 | exemples/III.tex | L1 p.9 | « tous calculs faits » pour résoudre la récurrence | racines, forme générale et calcul des constantes
COMPLETE | R128 | exemples/III.tex | L5 p.10 | développement donnant la récurrence non écrit | mineurs des deux coefficients de la première colonne
COMPLETE | R129 | exemples/III.tex | L1 p.9 | « on vérifierait » que f est à valeurs dans E et linéaire | calcul de f(P)
COMPLETE | R129 | exemples/III.tex | L1 p.10 | fin de l'itération « de fil en aiguille » | somme des exposants et D_1 = 1
EVITEE | R129 | - | L3 p.11 | det(C_n) = -1 si n impair, 1 si n pair ; contradiction C1 : présentée seulement comme erreur à éviter
COMPLETE | R136 | exemples/III.tex | L5 p.10 | « vérifiez de tête » | les neuf cofacteurs
COMPLETE | R137 | exemples/III.tex | L6 p.5 | « essayez de la calculer de tête » | les neuf cofacteurs
COMPLETE | R138 | preuves/III.tex | L9 p.31 | « de manière analogue » pour Com(A)^T A | démonstration par les développements suivant les colonnes
ERREUR | R148 | preuves/III.tex | L4 p.19 | cette renumérotation n'a pas d'impact sur les mineurs de A | elle ne les change qu'au signe près | une permutation des lignes peut changer le signe d'un mineur
EVITEE | R149 | - | L4 p.19 | vj défini pour j de 1 à n ; D18 : j de 1 à p
COMPLETE | R149 | corps/III.tex | L4 p.18 | hypothèse A non nulle oubliée | ajoutée dans l'énoncé
COMPLETE | R149 | preuves/III.tex | L4 p.18 | preuve annoncée en section 5.6 mais non rédigée | déduction à partir du théorème sur les familles libres
COMPLETE | R151 | preuves/III.tex | L4 p.19 | cas A nulle non traité | les deux rangs sont nuls
