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
