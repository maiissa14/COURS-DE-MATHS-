# Signalements : déterminants

## I

ERREUR | R10 | preuves/I.tex | L4 p.6 | A' = (C_1 … C_i … C_j … C_n) après échange des colonnes i et j | A' = (C_1 … C_j … C_i … C_n) | la phrase qui suit dit que C_j est en colonne i et C_i en colonne j
ERREUR | R10 | preuves/I.tex | L4 p.6 | encore grâce à (i) pour les deux déterminants nuls du milieu | grâce à (ii) | la nullité vient des deux colonnes identiques
COMPLETE | R10 | preuves/I.tex | L3 p.5 | sens antisymétrique donc nul sur deux colonnes égales, absent de L4 | argument B = A de L3, écrit pour f
COMPLETE | R16 | preuves/I.tex | L4 p.6 | cas n = 1 non couvert par l'argument des deux colonnes | det(0) = 0 par linéarité
EVITEE | R12 | - | L3 p.4 | « linéarité par rapport à la première ligne » au lieu de colonne (décision D5)
EVITEE | R12 | - | L3 p.4 | λC_i+μC_i écrit sans prime : la version correcte de L4 p.5 est utilisée
EVITEE | R17 | - | L3 p.5 | « λ1 λn » et matrices 3×3 avec λ_n : écriture générale reprise de L2 p.2
ERREUR | R18 | exemples/I.tex | L3 p.12 | d2 = (après C1↔C3) det de l'identité = -det(13) = -1 | d2 = -det(I_3) = -1 (signe moins dès l'échange) | un échange de colonnes change le signe
ERREUR | R18 | exemples/I.tex | L3 p.12 | det(C_n) = 1 | det(C_n) = (-1)^{n(n-1)/2} | n = 2 donne -1
ERREUR | R18 | exemples/I.tex | L3 p.12 | det(C_n) = -1 si n = 2k+1, 1 si n = 2k | det(C_n) = (-1)^k pour n = 2k ou n = 2k+1 | C_1 = (1) a pour déterminant 1, il faut floor(n/2) échanges
COQUILLE | R14 | exemples/I.tex | L4 p.5 | 1 0 - 4 | 10-4
COMPLETE | R19 | preuves/I.tex | L4 p.8 | linéarité pour les colonnes k < n (« similaire ») | calcul complet
COMPLETE | R19 | preuves/I.tex | L4 p.8 | antisymétrie non justifiée à partir de la nullité sur deux colonnes égales | renvoi à la proposition R10
COMPLETE | R19 | preuves/I.tex | L4 p.8 | preuve faite seulement pour i = n | cas d'une ligne i quelconque pour (i), (ii), (iii)
EVITEE | R19 | - | L4 p.8 | det A_{1,2} au lieu de det A_{n,2} : la formule correcte est donnée juste au-dessus
ERREUR | R19 | preuves/I.tex | L4 p.8 | det A = (-1)^{n+r} det A_{n,r} + (-1)^{n+s} det A_{n,s} | det A = (-1)^{n+r} a_{n,r} det A_{n,r} + (-1)^{n+s} a_{n,s} det A_{n,s} | coefficients oubliés
ERREUR | R19 | preuves/I.tex | L4 p.8 | det A = ((-1)^{n+r} + (-1)^{n+2s-r-1}) det A_{n,r} = 0 | ajouter le facteur a_{n,r} | a_{n,r} = a_{n,s}
ERREUR | R22 | preuves/I.tex | L2 p.12 | f(λA+μA') avec A et A' ne différant que par la première colonne | f appliquée à la matrice de colonnes λC_1+μC_1' et C_2 | la seconde colonne de λA+μA' est (λ+μ)C_2
COMPLETE | R22 | preuves/I.tex | L2 p.12 | linéarité par rapport à la seconde colonne (« de même ») | calcul
COMPLETE | R24 | exemples/I.tex | L3 p.12 | valeur finale non calculée | -2
ERREUR | R26 | preuves/I.tex | L2 p.12 | f(λA+μA') avec A et A' ne différant que par la première colonne | f appliquée à la matrice de première colonne λC_1+μC_1' | les autres colonnes de λA+μA' sont multipliées par λ+μ
COMPLETE | R26 | preuves/I.tex | L2 p.12 | linéarité des colonnes 2 et 3 (« de même ») | facteurs concernés dans les six produits
COMPLETE | R26 | preuves/I.tex | L2 p.12 | antisymétrie pour les échanges 1-3 et 2-3 (« de même ») | calcul des deux cas
EVITEE | R35 | - | L4 p.3 | matrice de (v1, v2') avec b au lieu de c en position (2,1) (décision D4)
COMPLETE | R35 | preuves/I.tex | L4 p.3 | cas a = 0 non traité | rectangle obtenu avec v2' horizontal
COMPLETE | R40 | preuves/I.tex | L6 p.2 | preuve non écrite | produit vectoriel en coordonnées puis produit scalaire
COMPLETE | R41 | preuves/I.tex | L4 p.4 | cas de la dimension 3 « de façon analogue » | réduction à un pavé par opérations sur les vecteurs
COMPLETE | R42 | corps/I.tex | L3 p.8 | développement selon la première colonne non écrit | les trois termes

## II

COMPLETE | R59 | preuves/II.tex | L3 p.5 | calcul arrêté après le premier facteur lambda | chaîne complète jusqu'à lambda^n det(A)
COMPLETE | R60 | corps/II.tex | L1 p.3 | contre-exemple demandé par le plan | A = B = I_2 : det(A+B) = 4 et det(A) + det(B) = 2
COMPLETE | R61 | preuves/II.tex | L4 p.7 | étape k remplacée par « l'on continue ainsi » | étape générale : factoriser a_{k,k} puis C_j ← C_j − a_{k,j}C_k
COMPLETE | R61 | preuves/II.tex | L4 p.7 | cas triangulaire inférieur dit « identique » | même procédé en partant de la dernière colonne
COMPLETE | R63 | preuves/II.tex | L4 p.10 | det(AE) = det(A)det(E) « conséquence immédiate » | AE est la matrice transformée, effet de chaque opération
COMPLETE | R66 | preuves/II.tex | L2 p.13 | linéarité et antisymétrie sur les autres colonnes « de même » | argument pour la colonne k et pour l'échange de C_k et C_l
COMPLETE | R67 | preuves/II.tex | L4 p.11 | hypothèse X non nul oubliée | X non nul tel que BX = 0
COMPLETE | R66 | preuves/II.tex | L5 p.7 | caractère alterné et conclusion par proportionnalité absents du dossier | AC_k = AC_l, puis phi proportionnelle à det avec phi(B_n) = det(A)
COMPLETE | R69 | preuves/II.tex | L2 p.5 | « récurrence immédiate » | récurrence écrite
COMPLETE | R72 | preuves/II.tex | L7 p.4 | aucune preuve, demandée par le plan | les deux sens par R51, R50 et R70
COMPLETE | R75 | preuves/II.tex | L7 p.2 | vérification directe demandée par le plan | produit de A par la formule égal à I_2
COMPLETE | R78 | exemples/II.tex | L3 p.13 | calcul du déterminant renvoyé à l'exemple 1.3.2, absent du dossier | opérations sur les colonnes, det(A) = −9
COMPLETE | R81 | corps/II.tex | L7 p.5 | contre-exemple demandé par le plan | I_2 et la matrice de lignes (1,1), (0,1)
COMPLETE | R82 | preuves/II.tex | L9 p.16 | preuve arrêtée à « il existe lambda tel que » | évaluation sur la base canonique, lambda = 1
EVITEE | R53 | - | L3 p.5 | somme sans k ≠ j et « = » écrit à la place de « + » ; la version correcte de la même source et de L7 est utilisée
EVITEE | R53 | - | L4 p.5 | somme sur j de 1 à n sans exclure j = i ; la version avec indice exclu (L3, L7) est utilisée
EVITEE | R55 | - | L4 p.6 | A' écrite comme A au lieu d'avoir C_j et C_i échangés ; version correcte de L5 utilisée
EVITEE | R55 | - | L4 p.6 | les déterminants nuls attribués à la propriété (i) au lieu du caractère alterné
EVITEE | R61 | - | L3 p.6 | opération écrite avec a_{i,j} et égalité finale avec I_n ; preuve de L4 retenue
EVITEE | R61 | - | L4 p.7 | « soustrait la colonne multipliée par −a_{1j} » ; décision D7 appliquée
EVITEE | R66 | - | L2 p.13 | « det A(lambda M + mu N) » ; la combinaison ne porte que sur la première colonne, version de L5 utilisée

## III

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

## IV

COMPLETE | R157 | preuves/IV.tex | L2 p.9 | propriétés reprises de celles des matrices sans preuve écrite | preuve par les colonnes de la matrice de la famille
COMPLETE | R164 | exemples/IV.tex | L4 p.18 | équivalence a^3 + b^3 = 0 ssi a = -b laissée en exercice | démonstration par injectivité de t ↦ t^3 sur R
COMPLETE | R169 | preuves/IV.tex | L5 p.6 | existence d'au moins deux classes non montrée | la base (-e_1, e_2, …, e_n) n'a pas l'orientation de B
COMPLETE | R189 | corps/IV.tex | L6 p.6 | synthèse sans renvois aux preuves | renvois vers R186, R70, R158, R174
COMPLETE | R191 | exemples/IV.tex | L1 p.9 | vérification que f est un endomorphisme de R_n[X] non faite | calcul de f(P) sur les coefficients et linéarité
COMPLETE | R192 | exemples/IV.tex | L8 p.6 | nature de a, b, c non précisée | a, b, c réels
COMPLETE | R196 | exemples/IV.tex | L5 p.12 | hypothèse manquante pour sp(J) = {0, n} | lorsque n ⩾ 2
EVITEE | R156 | - | L3 p.9 | vecteurs transcrits comme fractions 1/2 ; colonnes (1,2) et (-1,2) reprises d'après la matrice de la même source
EVITEE | R162 | - | L3 p.13 | famille transcrite (μ, ν, ω) ; (u, v, w) repris d'après la définition de la même source
EVITEE | R163 | - | L3 p.9 | vecteurs tronqués à deux composantes ; trois composantes reprises de L3 p.13
EVITEE | R179 | - | L3 p.14 | calcul intermédiaire transcrit avec un coefficient -1 et E = M_2(18) ; version correcte de la même source reprise
EVITEE | R184 | - | L5 p.13 | égalité écrite à la place de « différent de » (décision D21)
EVITEE | R194 | - | L5 p.11 | P dans GL_n(C) remplacé par GL_n(K) (décision D22)
COQUILLE | R169 | preuves/IV.tex | L5 p.6 | B''' | B''
ERREUR | R196 | exemples/IV.tex | L5 p.12 | L_2 ← L_2 - L_1 | L_i ← L_i - L_1 pour tout i ∈ [\![2,n]\!] | les lignes 2 à n de la matrice obtenue sont toutes modifiées

## V

COMPLETE | R198 | preuves/V.tex | L9 p.2 | preuve renvoyée à une page absente | groupe, cardinal n! par choix successifs, deux transpositions qui ne commutent pas
COQUILLE | R201 | corps/V.tex | L9 p.3 | est appelée transposition | est une transposition
COQUILLE | R202 | corps/V.tex | L9 p.3 | cycles identiques juxtaposés sans séparateur | ajout de virgules
EVITEE | R205 | - | L9 p.4 | produit écrit jusqu'à n : borne r retenue (décision D25, présente dans la source à la ligne suivante)
ERREUR | R209 | preuves/V.tex | L9 p.24 | $\sigma\vert_{A_{j}}=c_{j}\vert_{A_{i}}$ | $\sigma\vert_{A_{j}}=c_{j}\vert_{A_{j}}$ | indice i au lieu de j
ERREUR | R211 | exemples/V.tex | L9 p.5 | orbite 3, 4, 5 puis 1 | orbite 3, 4, 5 puis 3 | la matrice donne sigma(5) = 3
COQUILLE | R212 | preuves/V.tex | L9 p.24 | $(a_1\ a_2 \cdots , a_p)$ et crochet ouvrant mal fermé de l'ensemble $[1,n]$ | virgule et crochet corrigés
COMPLETE | R212 | preuves/V.tex | L9 p.24 | récurrence descendante annoncée et non faite | initialisation, hérédité et rang 1
COQUILLE | R216 | exemples/V.tex | L6 p.2 | barre verticale et tableau parasites autour de l'égalité | égalité seule
COMPLETE | R217 | preuves/V.tex | L9 p.25 | exercice 26.4 absent, cas b fixe | (a b)c1 = (a x1 ... xp b)
COMPLETE | R217 | preuves/V.tex | L9 p.25 | exercice 26.4 absent, cas a et b dans le même cycle | scission du cycle en deux orbites
ERREUR | R217 | preuves/V.tex | L9 p.25 | $\sigma = \prod_{i\in [1,x]}c_{i}$ | $\sigma=\prod_{i\in[\![1,r]\!]}c_i$ | x au lieu de r, r utilisé à la ligne suivante
COMPLETE | R222 | preuves/V.tex | L9 p.6 | corollaire annoncé « aisément » sans preuve | morphisme et signature de chaque cycle
ERREUR | R224 | exemples/V.tex | L5 p.4 | permutation paire, $(-1)^{3-1}(-1)^{4-1}=1$ | permutation impaire, le produit vaut $-1$ | $(-1)^2(-1)^3=-1$

## VI

EVITEE | R241 | - | L5 p.3 | signes de la seconde permutation rétablis (-, +, -) dans exemples/VI.tex, comme le prévoit la décision
COMPLETE | R241 | exemples/VI.tex | L5 p.3 | signes manquants pour la seconde permutation | signes successifs -, +, - et résultat -φ(e1,e2,e3,e4)
EVITEE | R262 | - | L5 p.8 | produit a_{1,1} … a_{n,n} repris de L6
EVITEE | R245 | - | L5 p.5 | forme n-linéaire alternée reprise de L9
EVITEE | R234 | - | L9 p.26 | étiquettes (*) rétablies dans la relation de la preuve
EVITEE | R237 | - | L9 p.9 | le principe de la source suppose à tort u_i = u_j ; principe rédigé sans cette hypothèse
COMPLETE | R242 | preuves/VI.tex | L9 p.9 | récurrence annoncée et non faite | initialisation et hérédité sur le nombre de transpositions
COMPLETE | R244 | preuves/VI.tex | L5 p.5 | multilinéarité laissée au lecteur | calcul de la linéarité par rapport à la j-ème variable
COMPLETE | R256 | preuves/VI.tex | L9 p.28 | « clairement une forme n-linéaire alternée » | justification de la multilinéarité et du caractère alterné
COMPLETE | R264 | preuves/VI.tex | L5 p.8 | « le cas général s'en déduit par récurrence » | récurrence sur le nombre de blocs
COQUILLE | R255 | preuves/VI.tex | L5 p.7 | t(AB) | det(AB)

## lecteur

ERREUR | R35 | - | L4 p.3 | matrice de (v1, v2') avec b en position (2,1) | c en position (2,1) | v1 = (a, c)
ERREUR | R211 | - | L9 p.5 | orbite 3, 4, 5 puis 1 | orbite 3, 4, 5 puis 3 | la matrice donne sigma(5) = 3
ERREUR | R117 | - | L3 p.12 | C3 remplacée par 3C3 + 2C2 sans facteur | C3 + (2/3)C2 | valeur finale -9 vérifiée
ERREUR | R241 | - | L5 p.3 | signes manquants pour la seconde permutation | signes successifs -, +, - donc résultat -f(e1,e2,e3,e4) | 4-cycle de signature -1
ERREUR | R149 | - | L4 p.19 | vj défini pour j de 1 à n | j de 1 à p | famille de p vecteurs
ERREUR | R262 | - | L5 p.8 | produit a_1 … a_n | produit a_{1,1} … a_{n,n} | coefficients diagonaux
ERREUR | R194 | - | L5 p.11 | P dans GL_n(C) | P dans GL_n(K) | A et B dans M_n(K)
ERREUR | R245 | - | L5 p.5 | forme n-alternée | forme n-linéaire alternée | même titre
ERREUR | R234 | - | L9 p.26 | étiquettes d'équation (*) mal converties | relation (*) de la preuve | aucune conséquence
CONTRADICTION | R129 | - | L3 p.12, L1 p.10 | C1 : -1 si n impair et 1 si n pair ; (-1)^{n(n-1)/2} | L1, car le déterminant vaut -1 pour n = 2 et 1 pour n = 5
CONTRADICTION | R104 | - | L1 p.6, L5 p.8, L6 p.4, L7 p.4 | C2 : produit des coefficients diagonaux ; produit des déterminants des blocs | L5, L6, L7 ; contre-exemple à L1 : un seul bloc de lignes (0,1) et (1,0)
CONTRADICTION | R184 | - | L5 p.13, L5 p.7, L1 p.3 | C3 : égalité écrite pour det(lambda u + mu v) ; différent en général | différent en général ; contre-exemple u = v = Id en dimension 2
CONTRADICTION | R93 | - | L9 p.29, L2 p.14 | C4 : dernier vecteur e_j ; dernier vecteur e_i | L2, car la colonne j est remplacée par e_i
CONTRADICTION | R87 | - | L3 p.8, L4 p.13, L1 p.6 | C5 : premier signe + en haut à droite ; en haut à gauche | L4 et L1 ; en taille 2, le signe en haut à droite est -
ECARTE | L3.1 | programme officiel recopié
ECARTE | L4.11,L4.39,L4.53,L4.70 | exercices sans corrigé
ECARTE | L4.27 | exercices sans corrigé, résultats déjà dans le cours
ECARTE | L6.1 | citation sans contenu mathématique
ECARTE | L6.47,L7.5,L7.10,L7.19,L7.22,L7.26,L7.28,L7.33,L7.38,L7.41 | exercice sans corrigé
