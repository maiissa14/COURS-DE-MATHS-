# Signalements : applications_linéaires

## I

ILLISIBLE | - | - | programme PTSI l.1531-1534 | lignes absentes du dossier : fin de la phrase « équivalence entre injectivité, sur- » et début de la phrase finissant par « dimension de Mn,p (K) » dans attendus.tex (marquées […])
COMPLETE | R8 | preuves/I.tex | L1 p.3 | « une récurrence immédiate » | récurrence sur le nombre de vecteurs
COMPLETE | R10 | preuves/I.tex | L1 p.3 | sens direct « immédiat » | calcul de u(λx+y)
COMPLETE | R11 | preuves/I.tex | L2 p.1 | u(0_E) = 0_F utilisé sans être établi | λ = 1 et x = y = 0_E
COMPLETE | R22 | preuves/I.tex | L10 p.4 | preuve absente du dossier (la source la fait avec une matrice) | preuve dans les deux sens sans matrice
ERREUR | R18 | exemples/I.tex | L1 p.4, L3 p.3 | pour tout x dans E, u(x) = λx | pour tout x dans K, u(x) = λx | u est définie sur K
COMPLETE | R18 | exemples/I.tex | L1 p.4 | réciproque « on vérifie aisément » | calcul de la linéarité de x ↦ λx
COQUILLE | R25 | exemples/I.tex | L2 p.1 | (λx+x' - (2λy+2y') | λx+x' - (2λy+2y')
COQUILLE | R26 | exemples/I.tex | L10 p.35 | ensemble d'arrivée non imprimé après la flèche | R^2
EVITEE | R27 | - | L8 p.9 | deux composantes gardées à chaque ligne, selon la décision
COMPLETE | R27 | exemples/I.tex | L8 p.9 | deuxième ligne du calcul avec une seule composante | les deux composantes
COMPLETE | R43 | exemples/I.tex | L10 p.9 | images de (x,y,z) données seulement par des matrices | (x,0,z) et (0,y,z)
COMPLETE | R44 | exemples/I.tex | L10 p.9 | images de (x,y,z) données seulement par des matrices | (x,-y,z) et (-x,y,z)
ERREUR | R45 | exemples/I.tex | L2 p.2 | dérivation de D(I,R) dans R^R | de D(I,R) dans R^I | f' est définie sur I
ERREUR | R47 | exemples/I.tex | L10 p.38 | f(x) ↦ intégrale de 0 à x de f(t) dt | f ↦ (x ↦ intégrale de 0 à x de f(t) dt) | l'argument de l'application est la fonction f et son image est une fonction
COMPLETE | R53 | exemples/I.tex | L2 p.2 | linéarité non démontrée | calcul de (λP+R)∘Q

## II

COMPLETE | R69 | corps/II.tex | L2 p.4 | justification laissée au lecteur (« faites l'effort de vous en convaincre ») | égalité sans linéarité et contre-exemple avec t ↦ t^2
COMPLETE | R74 | corps/II.tex | L2 p.3 | réciproque de la composée | énoncé de (v∘u)^{-1} = u^{-1}∘v^{-1}
COMPLETE | R74 | preuves/II.tex | L2 p.3 | composée de deux isomorphismes sans preuve détaillée | linéarité, bijectivité et vérification des deux composées
COMPLETE | R76 | preuves/II.tex | L2 p.3 | symétrie et transitivité non démontrées | symétrie par R73, transitivité par R74
COMPLETE | R81 | exemples/II.tex | L2 p.3 | « il n'est pas dur de comprendre » que T est la réciproque de S | calcul de T∘S et de S∘T
COMPLETE | R83 | exemples/II.tex | L2 p.4 | vérification de la réciproque | résolution du système
COMPLETE | R85 | exemples/II.tex | L10 p.11 | formules en coordonnées, sans matrice d'application | expressions de u et u^{-1} et vérification
EVITEE | R64 | - | L2 p.4 | « a x + y » au lieu de « α x + y » ; la version L1 est retenue

## III

COMPLETE | R99 | preuves/III.tex | L2 p.6 | preuve absente, demandée par la décision | équivalence en une ligne entre appartenir au noyau de la restriction et appartenir à l'intersection de E' et Ker u
COMPLETE | R119 | exemples/III.tex | L2 p.6 | calcul « après calcul » non écrit | résolution de 2b-d=b-2d=c-2a=2c-a=0
COMPLETE | R120 | exemples/III.tex | L2 p.7 | affirmation que seule la fonction nulle de Ker S est continue | par continuité, f est nulle aussi aux points de πZ
ERREUR | R107 | exemples/III.tex | L10 p.40 | prendre y' = y | prendre y = y' | c'est y que l'on choisit, comme dans la conclusion f(-x'/2, y', 0) = (x', y')
EVITEE | R124 | - | L3 p.18 | le principe de démonstration prend « un élément a de F » au lieu d'une solution dans E ; le principe écrit prend une solution x_0 de l'ensemble des solutions
COMPLETE | R276 | corps/III.tex | L5 p.4 | équation homogène associée non définie, demandée par la décision | l'équation homogène associée est u(x) = 0_F
COMPLETE | R278 | exemples/III.tex | L5 p.4 | application linéaire, solution particulière et noyau absents, demandés par la décision | u(x,y) = ax+by, solution (ac, bc) divisé par a²+b², noyau Vect((-b,a)) par double inclusion
COMPLETE | R279 | exemples/III.tex | L5 p.4 | applications linéaires absentes, demandées par la décision | u de R^3 dans R et v de R^3 dans R^2, ensembles x_0 + Ker u et x_0 + Ker v

## IV

COMPLETE | R135 | preuves/IV.tex | L1 p.15 | preuve réduite à « immédiat » | les deux sens rédigés avec le corollaire R134
COMPLETE | R151 | preuves/IV.tex | L1 p.23 | restriction à E_2 traitée par « de même » | décomposition x = 0_E + x et calcul u(x) = w(x)
EVITEE | R154 | - | L2 p.8 | dernière ligne fausse non recopiée, conclusion λu(x)+u(y) selon D14

## V

COMPLETE | R159 | exemples/V.tex | L1 p.9 | linéarité de r admise par « de même », celle de s renvoyée à un exemple antérieur | vérification de la linéarité de s et de r
COMPLETE | R160 | exemples/V.tex | L10 p.10 | calcul fait avec les matrices des applications (autre chapitre) | formules de f et g, images de (1,0) en coordonnées
COMPLETE | R167 | preuves/V.tex | L1 p.9 | preuve « analogue au cas des réels » | commutation de v avec u^k puis récurrence sur n
COMPLETE | R168 | preuves/V.tex | L1 p.9 | preuve « analogue au cas des réels » | développement et somme télescopique
COMPLETE | R175 | preuves/V.tex | L1 p.10 | formule de la réciproque « immédiate » | vérification des deux composées
COMPLETE | R176 | preuves/V.tex | L3 p.9 | égalité entre inversibles de L(E) et GL(E) non justifiée | les deux inclusions
COMPLETE | R177 | preuves/V.tex | L1 p.10 | « récurrence immédiate » | récurrence sur k
COMPLETE | R184 | preuves/V.tex | L1 p.10 | énoncé sans calcul | calcul de u(λx)
COMPLETE | R186 | preuves/V.tex | L8 p.11 | énoncé sans preuve, preuve demandée par le plan | cas libre et cas lié, rapport commun

## VI

COMPLETE | R195 | preuves/VI.tex | L2 p.18 | égalité F_2 = Ker p dite « tout aussi claire » | équivalences p(x)=0 ssi x dans F_2
COMPLETE | R197 | preuves/VI.tex | L1 p.12 | propriété sans preuve, à compléter selon le dossier | q(x)=x_2 puis image et noyau par R194
COMPLETE | R198 | preuves/VI.tex | L2 p.19 | relations sans preuve, à compléter selon le dossier | calcul sur x = x_1+x_2
COMPLETE | R221 | preuves/VI.tex | L2 p.18 | « à vous de jouer » | noyaux de s-Id et s+Id, puis s∘s = Id
COMPLETE | R224 | preuves/VI.tex | L2 p.18 | « on montre de même que x_2 est dans Ker(s+Id) » | calcul de s(x_2)
COMPLETE | R231 | exemples/VI.tex | L1 p.14 | noyaux de s-Id et s+Id non donnés | Vect((1,1)) et Vect((1,-1))
COMPLETE | R213 | exemples/VI.tex | L8 p.13 | cas Q constant non traité | image {0}
COMPLETE | R234 | corps/VI.tex | L2 p.4 | formule de P(u) renvoyée aux polynômes de matrices | P(u) = somme des a_k u^k
COMPLETE | R238 | preuves/VI.tex | L2 p.20 | « on montre de même » pour (U_1P_1)(u)(x) | calcul de P_2(u) sur ce vecteur
COMPLETE | R239 | preuves/VI.tex | L2 p.20 | « comme on l'a prouvé avec deux » | inclusions et somme directe pour r polynômes
EVITEE | R238 | - | L2 p.20 | lu (U_1P_1)(u)(x) dans Ker P_2(u) selon D22

## VII

ERREUR | R256 | corps/VII.tex | L2 p.21 | la forme linéaire nulle $x\longmapsto 0_E$ | la forme linéaire nulle $x\longmapsto 0$ | une forme linéaire est à valeurs dans K
ERREUR | R272 | corps/VII.tex | L2 p.22 | En géométrie analytique plane, le plan d'équation $x+y+2z=0$ | En géométrie dans l'espace, le plan d'équation $x+y+2z=0$ | trois coordonnées
ERREUR | R275 | exemples/VII.tex | L3 p.18 | L'ensemble $H$ est donc un hyperplan affine | L'ensemble $\mathcal{H}$ est donc un hyperplan affine | H désigne la direction vectorielle
COMPLETE | R263 | preuves/VII.tex | L3 p.24 | non-nullité de la forme construite dans la réciproque | φ(a)=1 donc φ non nulle
COMPLETE | R265 | preuves/VII.tex | L3 p.17 | preuve réduite à « conséquence immédiate » | a hors de H, intersection nulle, somme égale à E
COMPLETE | R269 | exemples/VII.tex | L2 p.22 | justification par la dimension, non utilisable ici | forme linéaire non nulle et droite supplémentaire dans les deux cas
COMPLETE | R273 | preuves/VII.tex | L2 p.21 | aucune justification de l'équivalence avec une équation linéaire | a_i = φ(e_i) pour le sens direct, φ = somme des a_i e_i^* pour la réciproque

## lecteur

ERREUR | R18 | - | L1 p.4, L3 p.3 | pour tout x dans E, u(x) = λx | pour tout x dans K, u(x) = λx | u est définie sur K
ERREUR | R27 | - | L8 p.9 | deuxième ligne du calcul de f(λx+μy) avec une seule composante | garder les deux composantes | f est à valeurs dans R^2
ERREUR | R45 | - | L2 p.2 | la dérivation va de D(I,R) dans R^R | elle va de D(I,R) dans R^I | f' est définie sur I
ERREUR | R107 | - | L10 p.40 | prendre y' = y | prendre y = y' | c'est y que l'on choisit, comme dans la conclusion f(-x'/2, y', 0) = (x', y')
ERREUR | R256 | - | L2 p.21 | la forme linéaire nulle est x ↦ 0_E | la forme linéaire nulle est x ↦ 0 (le scalaire) | une forme linéaire est à valeurs dans K
ERREUR | R272 | - | L2 p.22 | en géométrie plane, le plan x+y+2z = 0 | dans l'espace, le plan x+y+2z = 0 | trois coordonnées
ERREUR | R238 | - | L2 p.20 | (U_1P_1)(f) est dans Ker P_2(f) | (U_1P_1)(f)(x) est dans Ker P_2(f) | le noyau contient des vecteurs
ERREUR | R154 | - | L2 p.8 | dernière ligne du calcul de u(λx+y), sans λ | λu(x)+u(y) | les deux premières égalités de la même ligne
ECARTE | L2.22,L2.23,L2.40,L2.41 | application associée à une matrice et matrice inversible, traitées dans Matrices d'applications linéaires
ECARTE | L2.63,L2.64,L2.65,L2.66,L2.80,L2.81,L2.82,L2.83 | image et noyau d'une matrice, traités dans Matrices d'applications linéaires
ECARTE | L2.95,L2.96,L2.97 | dimension et isomorphismes, traités dans Dimension finie
ECARTE | L2.136,L2.146,L2.147,L2.148 | dimension et intersection d'hyperplans, traitées dans Dimension finie
ECARTE | L2.149,L2.150,L2.151,L2.152,L2.153,L2.154,L2.155 | rang, bidual et base antéduale, à traiter dans Dimension finie
ECARTE | L10.1 | produit matriciel et produit scalaire, hors du chapitre
ECARTE | L10.2,L10.28,L10.44,L10.46,L10.59,L10.77,L10.107 | mini-exercices sans corrigé
ECARTE | L10.5,L10.7,L10.29,L10.32,L10.36,L10.37,L10.40,L10.41,L10.42,L10.43 | matrice d'une application linéaire, traitée dans Matrices d'applications linéaires
ECARTE | L10.45 | preuve du chapitre Espaces vectoriels
QUESTION | L2 | les pages 22 et 23 (dimension d'une intersection d'hyperplans avec le rang, bidual, base antéduale) ne sont rangées dans aucun autre chapitre : faut-il les ajouter à Dimension finie ?
QUESTION | L2 | les pages 2, 4, 6 et 7 (image et noyau d'une matrice, calculs par colonnes et par lignes) ne sont rangées dans aucun autre chapitre : faut-il les ajouter à Matrices d'applications linéaires ?
QUESTION | L10 | les pages 4 à 14 (matrice d'une application de R^p dans R^n, composée, réciproque) ne sont rangées dans aucun autre chapitre : faut-il les ajouter à Matrices d'applications linéaires ?
ECARTE | L5.4,L5.6,L5.7,L5.8,L5.15,L5.16 | rang, dimension et isomorphismes en dimension finie, traités dans Dimension finie
ECARTE | L14.1,L14.2,L14.3 | rang d'une matrice et vecteurs lignes, traités dans Matrices d'applications linéaires
ECARTE | L14.4 | mini-exercices sans corrigé
