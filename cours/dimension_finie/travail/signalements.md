# Signalements : dimension_finie

## I

COMPLETE | R18 | exemples/I.tex | L10 p.55 | liberté de (P1,P2,P4) laissée au lecteur (calcul rapide) | identification des coefficients : c=0, b=0, a=0
COMPLETE | R21 | preuves/I.tex | L10 p.57 | preuve du lemme Card L inférieur ou égal à Card G non rédigée | déduit du lemme R19 par l'absurde sur une sous-famille de Card G + 1 vecteurs
COMPLETE | R50 | exemples/I.tex | L10 p.53 | justification absente | P_k de degré k, donc base par les degrés échelonnés
COMPLETE | R53 | exemples/I.tex | L10 p.53 | inversibilité justifiée par le déterminant, non connu (D7) | pivot de Gauss jusqu'à une matrice triangulaire à diagonale non nulle
COMPLETE | R54 | methodes/I.tex | L10 p.53 | application non traitée | matrice triangulaire supérieure à diagonale 1, ..., n donc inversible
COMPLETE | R55 | exemples/I.tex | L10 p.54 | preuve laissée en exercice | liberté par identification des coefficients puis dimension 4
COMPLETE | R58 | exemples/I.tex | L4 p.4 | liberté de (f1,f2,f3) non montrée | calcul de la combinaison linéaire nulle
COMPLETE | R60 | exemples/I.tex | L10 p.56 | résolution du système et liberté de (v1,v2) laissées au lecteur (on vérifie) | pivot et identification des coordonnées
ERREUR | R59 | exemples/I.tex | L5 p.7 | -2x_2+2x_4=0 (deuxième équation du système échelonné) | -2x_2-x_3+2x_4=0 | L2 moins L1 donne ce terme, et la ligne suivante écrit -2x_2=x_3-2x_4
EVITEE | R15 | - | L9 p.12 | inclusion L dans B dans G fausse (décision C2) : écrite L dans B dans L union G, l'autre version seulement en erreur à éviter
EVITEE | R56 | - | L5 p.8 | formule dim de l'intersection fausse (décision C1) : remplacée par la formule avec dim(E1+E2), l'autre seulement en erreur à éviter

## II

COMPLETE | R73 | exemples/II.tex | L10 p.61 | aucune justification de l'alternative | discussion sur dim(F∩G) égale à 0 ou 1
COMPLETE | R78 | preuves/II.tex | L9 p.13 | preuve de (ii) | Vect = E si et seulement si les dimensions sont égales
COMPLETE | R79 | preuves/II.tex | L9 p.13 | preuve des quatre opérations | égalité des sous-espaces engendrés dans chaque cas
COMPLETE | R89 | preuves/II.tex | L9 p.12 | preuve de la somme directe | un vecteur de l'intersection est nul par liberté
COMPLETE | R91 | preuves/II.tex | L9 p.15 | preuve de la généralisation à plusieurs sous-espaces | récurrence sur le nombre de sous-espaces
COMPLETE | R107 | preuves/II.tex | L9 p.15 | preuve de l'équivalence, dont le sens réciproque | bases concaténées pour le sens direct, base fractionnée pour la réciproque
EVITEE | R98 | - | L5 p.9 | décision D20 appliquée : famille génératrice de H et base de H
COQUILLE | R72 | exemples/II.tex | L10 p.61 | \binom{x}{\frac{y}{z}} | (x,y,z)

## III

COMPLETE | R84 | preuves/III.tex | L6 p.12 | récurrence sur p non rédigée, isomorphisme « on peut démontrer » | initialisation, hypothèse de récurrence, linéarité et réciproque de φ
COMPLETE | R121 | preuves/III.tex | L14 p.7 | preuve faite seulement pour une base | cas d'une famille génératrice quelconque
COMPLETE | R142 | corps/III.tex | L2 p.12 | A de dimension finie non précisé | ajout de l'hypothèse
COMPLETE | R118 | exemples/III.tex | L5 p.8 | structure de sous-espace non détaillée | vérification de la stabilité
COMPLETE | R118 | exemples/III.tex | L5 p.8 | « faire une récurrence » non rédigée | récurrence sur (u_n,u_{n+1})
COMPLETE | R139 | exemples/III.tex | L14 p.10 | hypothèse sur n oubliée | n ≥ 1
COMPLETE | R163 | corps/III.tex | L2 p.15 | hypothèse sur n oubliée | n ≥ 1
COMPLETE | R166 | exemples/III.tex | L2 p.16 | noyau et image de D^k corrompus dans la source | Ker D^k = K_{k-1}[X] et Im D^k = K[X]
COMPLETE | R167 | preuves/III.tex | L2 p.16 | fin de preuve illisible | injectivité de la restriction de f à Im f^p (D11)
COMPLETE | R168 | corps/III.tex | L2 p.16 | n ≥ 1 nécessaire pour comparer les deux indices | ajout de l'hypothèse
ERREUR | R116 | methodes/III.tex | L5 p.8 | dim(E_1 ∩ E_2) = dim E_1 + dim E_2 - dim(E_1 ∩ E_2) pour « E est une intersection » | dim(E_1 + E_2) pour « E est une somme » (version utilisée dans le cours) | formule de Grassmann, L5 p.2
ERREUR | R117 | exemples/III.tex | L6 p.12 | pour tout (a,b) il existe une unique suite telle que (u_0,u_1)=(a,b) | noter ce couple (c,d) | (a,b) désigne déjà les coefficients de la récurrence
ERREUR | R120 | preuves/III.tex | L2 p.10 | envoie e_1,...,e_p (sauf e_i) sur 0_E | sur 0_F | application de E dans F
ERREUR | R165 | corps/III.tex | L2 p.15 | (Im f^k) strictement décroissante jusqu'au rang p | préciser « si f n'est pas injectif » | f injectif : p=1 et Im f^0 = Im f^1 = E
EVITEE | R120 | - | L2 p.10 | indices de la base de F corrigés de 1 à n (D14)
EVITEE | R126 | - | L14 p.8 | e1 écrit avec trois composantes (D9)
EVITEE | R139 | - | L14 p.10 | n ≥ 1 supposé
EVITEE | R143 | - | L2 p.12 | inclusion corrigée en Ker f^j (D13)
EVITEE | R126 | - | L14 p.8 | remarque sur les lignes de la matrice A non reprise (rang d'une matrice exclu par D2)
ILLISIBLE | R166 | - | L2 p.16 | phrase « en dimension infinie... on ne ... de plus en général » reconstituée en « on ne sait rien de plus en général »
ILLISIBLE | R167 | - | L2 p.16 | fin de la preuve (remplacée selon D11)
QUESTION | R163 | corps/III.tex | L2 p.15 | la source dit l'indice et la décomposition de Fitting hors programme : faut-il l'indiquer (R163 à R167) ?

## IV

ERREUR | R186 | exemples/IV.tex | L2 p.22 | En géométrie analytique plane, le plan d'équation x+y+2z=0 | En géométrie analytique de l'espace | des plans d'équation à trois inconnues vivent dans l'espace, pas dans le plan
EVITEE | R196 | - | L2 p.23 | indices corrigés selon D12 : λ_0,...,λ_n et i, j dans [[0,n]]

## lecteur

CONTRADICTION | R56 | - | L5 p.8, L5 p.2 | dim(E1 ∩ E2) = dim E1 + dim E2 - dim(E1 ∩ E2) contre formule de Grassmann | C1 : Grassmann, contre-exemple de deux droites distinctes de K^2
CONTRADICTION | R15 | - | L9 p.12, L10 p.54 | L ⊂ B ⊂ G contre B = L ∪ F avec F ⊂ G | C2 : version de L10, contre-exemple L = ((1,1)) et G base canonique de K^2
ERREUR | R143 | - | L2 p.12 | Im(f^i restreint à Ker f^{i+j}) ⊂ Im f^j | Im(f^i restreint à Ker f^{i+j}) ⊂ Ker f^j | la phrase précédente montre y ∈ Ker f^j
ERREUR | R120 | - | L2 p.10 | base de F notée (f_1,...,f_p) dans la base de F^p | (f_1,...,f_n) avec n = dim F | l'énoncé donne n vecteurs à la base de F
ERREUR | R196 | - | L2 p.23 | λ_1,...,λ_n et i,j ∈ [[1,n]] | λ_0,...,λ_n et i,j ∈ [[0,n]] | la famille a n+1 formes
ERREUR | R126 | - | L14 p.8 | e1 à deux composantes (1,0) | e1 = (1,0,0) | base canonique de R^3
ERREUR | R139 | - | L14 p.10 | dim Ker f = 2 pour tout n | supposer n ≥ 1 | pour n = 0 le noyau est de dimension 1
ERREUR | R98 | - | L5 p.9 | (u1,u2) base de F | (u1,u2) base de H | le plan s'appelle H dans l'énoncé
ILLISIBLE | L2 p.16 | fin de la preuve de Fitting (restriction de f à Im f^p), reconstituée en D11 ; exemple de la dérivation, reconstitué : Ker D^k = K_{k-1}[X], Im D^k = K[X]
QUESTION | L10 | les p. 45-53 (exemples de familles libres, liées et génératrices, preuve de « liée ⇔ un vecteur est combinaison des autres », unicité de l'écriture, figures) et L5 p. 1, 5-6 (méthodes 18.1 et 18.2) relèvent d'Espaces vectoriels et sont écartées ici, mais ces pages n'étaient pas dans les sources de ce chapitre-là : faut-il les y ajouter ?
QUESTION | L5 | les p. 3-4 et 11 (équations linéaires, méthode 18.10) et L14 p. 6-7 (application définie par l'image d'une base) relèvent d'Applications linéaires et sont écartées ici, mais ces pages n'étaient pas dans les sources de ce chapitre-là : faut-il les y ajouter ?
ECARTE | L5.1,L5.2,L5.3,L5.4,L5.5,L5.35,L5.36,L5.38,L5.40,L9.2,L9.3,L9.20,L9.21,L9.22,L9.23,L9.24,L9.25,L9.26,L9.27,L9.28,L9.29,L9.30,L9.31,L9.32,L9.33,L9.34,L9.35,L9.36,L9.37,L9.38,L9.39,L9.40,L10.2,L10.3,L10.4,L10.5,L10.6,L10.7,L10.8,L10.9,L10.10,L10.11,L10.12,L10.13,L10.14,L10.15,L10.19,L10.20,L10.21,L10.22,L10.24,L10.25,L10.27,L10.28,L10.29,L10.30,L10.31,L10.33,L10.34,L10.35,L10.36 | sujet hors du chapitre : relève du chapitre Espaces vectoriels
ECARTE | L2.2,L2.3,L5.22,L5.23,L5.24,L5.30,L5.31,L5.32,L5.60,L14.4,L14.5,L14.6 | sujet hors du chapitre : relève du chapitre Applications linéaires
ECARTE | L2.37,L2.38,L2.39,L2.40,L2.41,L2.44,L2.45,L2.46,L2.47,L2.48,L2.49,L2.50,L2.51,L2.52,L2.53,L2.54,L2.55,L9.14,L9.66,L9.67,L9.68,L9.69,L14.1,L14.2,L14.23 | sujet hors du chapitre : relève du chapitre Matrices d'applications linéaires
ECARTE | L10.18,L10.26,L10.51,L10.71,L10.86,L14.3,L14.22 | exercices sans corrigé
ECARTE | L9.1 | extrait du programme officiel, sans contenu
ECARTE | L9.19 | liste de savoir-faire sans contenu
ECARTE | L2.65 | ornement de page
