# Signalements : matrices_d'applications_linéaires

## I

COMPLETE | R16 | exemples/I.tex | L15 p.1 | matrice de l'endomorphisme perdue | matrice de lignes (1 0 2), (3 1 4), (0 4 5) reconstruite à partir des images (décision C1)
COMPLETE | R20 | exemples/I.tex | L14 p.13 | « on montre facilement » que les deux familles sont des bases | vecteurs non colinéaires dans R^2 ; liberté des trois vecteurs de R^3 par le système
COMPLETE | R31 | exemples/I.tex | L12 p.6 | « on vérifie aisément » que f est un endomorphisme | linéarité et calcul du degré de f(P)
COMPLETE | R38 | preuves/I.tex | L15 p.1 | preuve remplacée par « appliquer la définition » | u_A(E_j)=AE_j, j-ième colonne de A
COQUILLE | R12 | corps/I.tex | L13 p.3 | indices « 1 ≤ j ≤ p » déplacés dans la formule | (a_{i,j}) avec 1 ≤ i ≤ n et 1 ≤ j ≤ p
COQUILLE | R19 | exemples/I.tex | L14 p.13 | colonne écrite comme la fraction (1/-2) | colonne (1,-2)
EVITEE | R11 | - | L12 p.1 | a(e_n) écrit comme dernier vecteur : a(e_p) utilisé (décision D4)
EVITEE | R27 | - | L12 p.6 | deux fois Rot(i) : la seconde ligne porte sur le vecteur j, comme dans la version de L13
ERREUR | R28 | exemples/I.tex | L16 p.4 | pour (a,b) dans R^2, la similitude directe z ↦ (a+ib)z | ajouter (a,b) ≠ (0,0) | pour a=b=0 l'application est nulle

## II

COMPLETE | R66 | exemples/II.tex | L14 p.19 | troisième coordonnée du noyau perdue, résolution non écrite | x_3=t, x_2=-t, x_1=t ; Ker u = Vect(e_1-e_2+e_3)
EVITEE | R66 | - | L14 p.19 | le couple (t,-t) de la source est remplacé par (t,-t,t)
COMPLETE | R69 | corps/II.tex | L10 p.4 | formule du coefficient d'un produit | somme des a_{i,k} b_{k,j}
COMPLETE | R77 | preuves/II.tex | L14 p.16 | récurrence seulement annoncée | initialisation et hérédité
EVITEE | R79 | - | L12 p.6 | la seconde image est écrite Rot_θ(i) au lieu de Rot_θ(j) ; la matrice des sources donne la bonne version
COMPLETE | R80 | exemples/II.tex | L14 p.16 | récurrence non écrite | récurrence à partir de R_θ R_φ = R_{θ+φ}
EVITEE | R83 | - | L10 p.13 | la matrice est écrite Mat(u ∘ v)
COMPLETE | R87 | exemples/II.tex | L12 p.7 | inversion de M non faite | pivot sur MX=Y
COMPLETE | R87 | exemples/II.tex | L12 p.7 | formule de la réciproque fausse (décision C2) | colonne (c,b,a) et facteur 1/3
EVITEE | R87 | - | L12 p.7 | formule corrigée selon la décision C2 ; le polynôme aX^2+bX+X de la source est écrit aX^2+bX+c
COMPLETE | R88 | exemples/II.tex | L14 p.17 | second calcul de (BA)^{-1} laissé en pointillés | produit A^{-1}B
COMPLETE | R98 | exemples/II.tex | L12 p.5 | rang 3 non justifié | pivot sur les lignes
COMPLETE | R99 | exemples/II.tex | L13 p.7 | hypothèse n ≥ 2 et inversibilité renvoyée à un exercice | J^2=nJ puis inverse de J-I_n
EVITEE | R99 | - | L13 p.7 | l'hypothèse n ≥ 2 est écrite
EVITEE | R102 | - | L15 p.4 | 0_F de la source écrit 0_E (décision D10)
COMPLETE | R106 | exemples/II.tex | L15 p.3 | calcul de A^2 non écrit | produit A A = I_4
COMPLETE | R106 | exemples/II.tex | L15 p.3 | égalité des deux familles génératrices de Ker(u-Id) | somme des deux polynômes
COMPLETE | R106 | exemples/II.tex | L15 p.3 | Ker(u+Id) obtenu par « de même » | résolution de (A+I_4)X=0

## III

COMPLETE | R112 | exemples/III.tex | L2 p.6 | opération sur la troisième colonne non indiquée | C3 ← 4C1 − C3
COMPLETE | R115 | exemples/III.tex | L13 p.8 | résolution du système non détaillée | opérations sur les lignes, paramétrage et solution
COMPLETE | R123 | preuves/III.tex | L2 p.13 | majoration du rang sans justification | preuve par les dimensions
COMPLETE | R145 | preuves/III.tex | L14 p.12 | début de la preuve manquant (décision D12) | définition de X ↦ XA et injectivité
COMPLETE | R147 | preuves/III.tex | L13 p.9 | équivalence entre triangulaire supérieure et stabilité des E_k non démontrée | démonstration des deux sens
EVITEE | R110 | - | L13 p.9 | « endomorphisme canoniquement associé » pour une matrice de taille (n,p) : écrit « application linéaire » d'après L2
EVITEE | R110 | - | L12 p.3 | colonnes indexées jusqu'à n au lieu de p : indexées jusqu'à p d'après L13 et L16
EVITEE | R113 | - | L13 p.8 | X dans R^p pour une matrice à coefficients dans K : écrit K^p d'après L12
EVITEE | R126 | - | L16 p.24 | isomorphisme de K^p dans M_{p,1}(K) : la première preuve suit L13, de E dans K^p (décision D15)
EVITEE | R127 | - | L13 p.21 | dernier vecteur u(e_j) : écrit u(e_p) (décision D14)
EVITEE | R129 | - | L12 p.9 | base de E_p pour une famille de vecteurs de E_n : écrit une base de l'espace contenant les vecteurs d'après L2
EVITEE | R131 | - | L12 p.8 | Vect(a_1,…,a_n) pour une famille de p vecteurs : indexé jusqu'à p d'après L2

## IV

COMPLETE | R149 | preuves/IV.tex | L14 p.3 | cas général C_i ← C_i + somme non démontré | successions d'opérations C_i ← C_i + λ_j C_j
COMPLETE | R150 | preuves/IV.tex | L14 p.3 | premier et troisième points dits faciles | égalité des sous-espaces engendrés pour la multiplication et l'échange
COMPLETE | R150 | preuves/IV.tex | L14 p.3 | preuve faite seulement pour C_1 ← C_1 + λC_2 | cas C_i ← C_i + λC_j par C_i = (C_i + λC_j) − λC_j
COMPLETE | R154 | preuves/IV.tex | L2 p.13 | colonnes traitées par « de même » | rg(AQ) = rg(u_A ∘ u_Q) = rg(A) avec Q inversible
COMPLETE | R156 | preuves/IV.tex | L9 p.14 | énoncé sans preuve (décision : à compléter) | le sous-espace engendré par les colonnes est inchangé
COMPLETE | R158 | preuves/IV.tex | L2 p.15 | cas A = 0 non traité | les deux rangs sont nuls
COMPLETE | R163 | preuves/IV.tex | L14 p.3 | liberté des colonnes non nulles dite facile | indices des premiers coefficients non nuls strictement croissants, combinaison nulle
COMPLETE | R164 | preuves/IV.tex | L9 p.14 | énoncé sans preuve (décision : à compléter) | les p premières lignes forment une matrice triangulaire inversible, colonnes libres
COMPLETE | R168 | methodes/IV.tex | L12 p.9 | échanges nécessaires à la forme réduite non mentionnés | échanges de colonnes ou de lignes permis, sinon forme échelonnée
COMPLETE | R184 | exemples/IV.tex | L2 p.14 | inversibilité laissée en question | matrice triangulaire à diagonale non nulle
COMPLETE | R188 | preuves/IV.tex | L16 p.12 | ensemble des solutions sans preuve (décision : à compléter) | équivalences AX = B ⟺ X − X_1 ∈ S_0
EVITEE | R164 | - | L9 p.14 | l'énoncé porte i de 1 à p (décision C4)
EVITEE | R181 | - | L2 p.14 | la preuve utilise la base canonique de M_{n,1}(K) (décision D18)
EVITEE | R158 | - | L2 p.15 | B est prise dans M_{n,r}(K) et non M_{n,r}(R) (décision D16)
EVITEE | R182 | - | L16 p.26 | la preuve écrit rg(Ã) ≤ rg(A) et note k la taille (décision D19)
COQUILLE | R158 | preuves/IV.tex | L2 p.15 | A^⊤⊤ | (A^T)^T

## V

COMPLETE | R198 | preuves/V.tex | L15 p.5 | unicité laissée au lecteur (décision : à compléter) | les colonnes de P donnent les vecteurs de la base
COMPLETE | R206 | exemples/V.tex | L15 p.5 | inversibilité par le déterminant, non disponible (décision D23) | produit avec la matrice d'angle −θ égal à I_2
COMPLETE | R235 | preuves/V.tex | L16 p.20 | récurrence annoncée non écrite | initialisation k = 0 et hérédité
COMPLETE | R241 | preuves/V.tex | L16 p.21 | preuve dite immédiate | calcul sur les coefficients diagonaux
COMPLETE | R247 | preuves/V.tex | L15 p.7 | trace du conjugué énoncée sans preuve | tr(v∘u∘v^{-1}) = tr(u∘v^{-1}∘v) = tr(u)
EVITEE | R247 | - | L16 p.22 | énoncé écrit avec forme linéaire sur L(E) et non sur E (décision D27)
EVITEE | R207 | - | L14 p.22 | les indices abîmés des bases ne sont pas repris (décision D24)
EVITEE | R218 | - | L16 p.25 | la preuve avec H = Vect(e_{r+1},…,e_p) n'est pas reprise (décision D22)
EVITEE | R231 | - | L15 p.7 | P = P_{B'} incomplet, version de L16 utilisée
EVITEE | R237 | - | L16 p.21 | sous-espaces supplémentaires dans K^n et non dans E (décision D26)
COQUILLE | R215 | corps/V.tex | L16 p.15 | r ∈ [[0, min(n,p)] | crochet fermant ajouté
COQUILLE | R218 | preuves/V.tex | L15 p.6 | (e_i)_{1⩽j⩽p} | (e_j)_{1⩽j⩽p}
COQUILLE | R242 | corps/V.tex | L16 p.21 | M_{n,p} × M_{p,n}(K) | M_{n,p}(K) × M_{p,n}(K)

## lecteur

CONTRADICTION | R218 | - | L16 p.25, L15 p.6 | supplémentaire de Ker u : Vect(e_{r+1},...,e_p) contre Vect(e_1,...,e_r) | D22 : version de L15, car Vect(e_{r+1},...,e_p) = Ker u par construction
ERREUR | R87 | - | L12 p.7 | f^{-1}(aX^2+bX+c) = (a+b-2c)X^2+(2a-b+2c)X-(2a-b-c), colonne (a,b,c) | facteur 1/3 et colonne (c,b,a) | la matrice M^{-1} de la même page porte le facteur 1/3
ERREUR | R99 | - | L13 p.7, L16 p.7 | base de K^n pour tout n | supposer n ≥ 2 | pour n = 1 la famille est (0)
ERREUR | R164 | - | L9 p.14 | a_{i,i} ≠ 0 pour i ∈ [1;n] | i ∈ [1;p] | la matrice a p colonnes et n ≥ p
ERREUR | R181 | - | L2 p.14 | (E'_i) base canonique de M_{n',1}(K) | base canonique de M_{n,1}(K) | le produit U'^T A doit être défini
ERREUR | R83 | - | L10 p.13 | Mat(f) | Mat(f ∘ g) | l'énoncé demande la matrice de la composée
ERREUR | R247 | - | L16 p.22 | forme linéaire sur E | forme linéaire sur L(E) | l'application va de L(E) dans K
ERREUR | R27 | - | L12 p.6 | deux fois Rot(i) | la seconde est Rot(j) | matrice obtenue ensuite
ILLISIBLE | L15 p.1 | matrice de l'exemple dans R_2[X], reconstituée en C1
ILLISIBLE | L14 p.19 | troisième coordonnée du vecteur directeur du noyau, reconstituée : (1,-1,1)
ILLISIBLE | L14 p.12 | début de la preuve de l'inverse à gauche (page 11 absente), reconstitué en D12
ILLISIBLE | L10 p.4 | début de la remarque sur le produit matriciel (page 3 absente), reconstitué dans R69
QUESTION | L15 | l'exemple des deux valeurs propres λ1, λ2 (p. 4) est écarté avec la diagonalisation : penser à le reprendre, avec les p. 8 et suivantes, dans le chapitre de réduction ?
ECARTE | L2.1,L2.2,L2.3,L2.7,L2.8,L2.9,L2.13,L2.14,L2.15,L2.16,L2.17,L2.23,L2.24,L2.25,L2.26,L2.27,L2.28,L2.34,L14.23 | sujet hors du chapitre : relève du chapitre Applications linéaires
ECARTE | L2.41,L2.55,L2.56,L2.57,L9.7,L9.8,L9.9,L9.10,L10.48,L10.49,L10.50,L10.51,L14.1,L14.2,L14.3,L14.4,L15.30 | sujet hors du chapitre : relève du chapitre Dimension finie
ECARTE | L15.33,L15.79,L15.80 | sujet hors du chapitre : diagonalisation, réservée au chapitre de réduction
ECARTE | L10.2,L10.28,L10.47,L14.22,L14.25,L14.44,L14.68 | exercices sans corrigé
