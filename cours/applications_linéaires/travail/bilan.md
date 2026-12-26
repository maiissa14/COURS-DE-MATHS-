# Bilan : applications_linéaires

280 notions, dont 15 hors programme ; 20 figures.

## Questions pour toi

- L2 — les pages 22 et 23 (dimension d'une intersection d'hyperplans avec le rang, bidual, base antéduale) ne sont rangées dans aucun autre chapitre : faut-il les ajouter à Dimension finie ?
- L2 — les pages 2, 4, 6 et 7 (image et noyau d'une matrice, calculs par colonnes et par lignes) ne sont rangées dans aucun autre chapitre : faut-il les ajouter à Matrices d'applications linéaires ?
- L10 — les pages 4 à 14 (matrice d'une application de R^p dans R^n, composée, réciproque) ne sont rangées dans aucun autre chapitre : faut-il les ajouter à Matrices d'applications linéaires ?

Contrôle réussi.

## Erreurs de maths corrigées : 7

- R18, L1 p.4, L3 p.3 : pour tout x dans E, u(x) = λx → pour tout x dans K, u(x) = λx (u est définie sur K)
- R45, L2 p.2 : dérivation de D(I,R) dans R^R → de D(I,R) dans R^I (f' est définie sur I)
- R47, L10 p.38 : f(x) ↦ intégrale de 0 à x de f(t) dt → f ↦ (x ↦ intégrale de 0 à x de f(t) dt) (l'argument de l'application est la fonction f et son image est une fonction)
- R107, L10 p.40 : prendre y' = y → prendre y = y' (c'est y que l'on choisit)
- R256, L2 p.21 : la forme linéaire nulle x ↦ 0_E → la forme linéaire nulle x ↦ 0 (une forme linéaire est à valeurs dans K)
- R272, L2 p.22 : En géométrie analytique plane → En géométrie analytique dans l'espace (un plan d'équation à trois coordonnées est dans l'espace)
- R275, L3 p.18 : L'ensemble H est donc un hyperplan affine → L'ensemble 𝓗 est donc un hyperplan affine (H désigne la direction vectorielle)

## Erreurs de maths laissées telles quelles : 0

## Erreurs signalées mais non traitées : 0

## Fautes d'écriture corrigées par le rédacteur : 2

- R25 — exemples/I.tex — L2 p.1 — (λx+x' - (2λy+2y') — λx+x' - (2λy+2y')
- R26 — exemples/I.tex — L10 p.35 — ensemble d'arrivée non imprimé après la flèche — R^2

## Erreurs des sources absentes du cours : 5

- R27 — L8 p.9 — deux composantes gardées à chaque ligne, selon la décision
- R64 — L2 p.4 — « a x + y » au lieu de « α x + y » ; la version L1 est retenue
- R124 — L3 p.18 — le principe de démonstration prend « un élément a de F » au lieu d'une solution dans E ; le principe écrit prend une solution x_0 de l'ensemble des solutions
- R154 — L2 p.8 — dernière ligne fausse non recopiée, conclusion λu(x)+u(y) selon D14
- R238 — L2 p.20 — lu (U_1P_1)(u)(x) dans Ker P_2(u) selon D22

## Contradictions entre sources : 0

## Étapes et hypothèses ajoutées par le rédacteur (à vérifier en premier) : 47

- R8 — preuves/I.tex — L1 p.3 — « une récurrence immédiate » — récurrence sur le nombre de vecteurs
- R10 — preuves/I.tex — L1 p.3 — sens direct « immédiat » — calcul de u(λx+y)
- R11 — preuves/I.tex — L2 p.1 — u(0_E) = 0_F utilisé sans être établi — λ = 1 et x = y = 0_E
- R22 — preuves/I.tex — L10 p.4 — preuve absente du dossier (la source la fait avec une matrice) — preuve dans les deux sens sans matrice
- R18 — exemples/I.tex — L1 p.4 — réciproque « on vérifie aisément » — calcul de la linéarité de x ↦ λx
- R27 — exemples/I.tex — L8 p.9 — deuxième ligne du calcul avec une seule composante — les deux composantes
- R43 — exemples/I.tex — L10 p.9 — images de (x,y,z) données seulement par des matrices — (x,0,z) et (0,y,z)
- R44 — exemples/I.tex — L10 p.9 — images de (x,y,z) données seulement par des matrices — (x,-y,z) et (-x,y,z)
- R53 — exemples/I.tex — L2 p.2 — linéarité non démontrée — calcul de (λP+R)∘Q
- R69 — corps/II.tex — L2 p.4 — justification laissée au lecteur (« faites l'effort de vous en convaincre ») — égalité sans linéarité et contre-exemple avec t ↦ t^2
- R74 — corps/II.tex — L2 p.3 — réciproque de la composée — énoncé de (v∘u)^{-1} = u^{-1}∘v^{-1}
- R74 — preuves/II.tex — L2 p.3 — composée de deux isomorphismes sans preuve détaillée — linéarité, bijectivité et vérification des deux composées
- R76 — preuves/II.tex — L2 p.3 — symétrie et transitivité non démontrées — symétrie par R73, transitivité par R74
- R81 — exemples/II.tex — L2 p.3 — « il n'est pas dur de comprendre » que T est la réciproque de S — calcul de T∘S et de S∘T
- R83 — exemples/II.tex — L2 p.4 — vérification de la réciproque — résolution du système
- R85 — exemples/II.tex — L10 p.11 — formules en coordonnées, sans matrice d'application — expressions de u et u^{-1} et vérification
- R99 — preuves/III.tex — L2 p.6 — preuve absente, demandée par la décision — équivalence en une ligne entre appartenir au noyau de la restriction et appartenir à l'intersection de E' et Ker u
- R119 — exemples/III.tex — L2 p.6 — calcul « après calcul » non écrit — résolution de 2b-d=b-2d=c-2a=2c-a=0
- R120 — exemples/III.tex — L2 p.7 — affirmation que seule la fonction nulle de Ker S est continue — par continuité, f est nulle aussi aux points de πZ
- R276 — corps/III.tex — L5 p.4 — équation homogène associée non définie, demandée par la décision — l'équation homogène associée est u(x) = 0_F
- R278 — exemples/III.tex — L5 p.4 — application linéaire, solution particulière et noyau absents, demandés par la décision — u(x,y) = ax+by, solution (ac, bc) divisé par a²+b², noyau Vect((-b,a)) par double inclusion
- R279 — exemples/III.tex — L5 p.4 — applications linéaires absentes, demandées par la décision — u de R^3 dans R et v de R^3 dans R^2, ensembles x_0 + Ker u et x_0 + Ker v
- R135 — preuves/IV.tex — L1 p.15 — preuve réduite à « immédiat » — les deux sens rédigés avec le corollaire R134
- R151 — preuves/IV.tex — L1 p.23 — restriction à E_2 traitée par « de même » — décomposition x = 0_E + x et calcul u(x) = w(x)
- R159 — exemples/V.tex — L1 p.9 — linéarité de r admise par « de même », celle de s renvoyée à un exemple antérieur — vérification de la linéarité de s et de r
- R160 — exemples/V.tex — L10 p.10 — calcul fait avec les matrices des applications (autre chapitre) — formules de f et g, images de (1,0) en coordonnées
- R167 — preuves/V.tex — L1 p.9 — preuve « analogue au cas des réels » — commutation de v avec u^k puis récurrence sur n
- R168 — preuves/V.tex — L1 p.9 — preuve « analogue au cas des réels » — développement et somme télescopique
- R175 — preuves/V.tex — L1 p.10 — formule de la réciproque « immédiate » — vérification des deux composées
- R176 — preuves/V.tex — L3 p.9 — égalité entre inversibles de L(E) et GL(E) non justifiée — les deux inclusions
- R177 — preuves/V.tex — L1 p.10 — « récurrence immédiate » — récurrence sur k
- R184 — preuves/V.tex — L1 p.10 — énoncé sans calcul — calcul de u(λx)
- R186 — preuves/V.tex — L8 p.11 — énoncé sans preuve, preuve demandée par le plan — cas libre et cas lié, rapport commun
- R195 — preuves/VI.tex — L2 p.18 — égalité F_2 = Ker p dite « tout aussi claire » — équivalences p(x)=0 ssi x dans F_2
- R197 — preuves/VI.tex — L1 p.12 — propriété sans preuve, à compléter selon le dossier — q(x)=x_2 puis image et noyau par R194
- R198 — preuves/VI.tex — L2 p.19 — relations sans preuve, à compléter selon le dossier — calcul sur x = x_1+x_2
- R221 — preuves/VI.tex — L2 p.18 — « à vous de jouer » — noyaux de s-Id et s+Id, puis s∘s = Id
- R224 — preuves/VI.tex — L2 p.18 — « on montre de même que x_2 est dans Ker(s+Id) » — calcul de s(x_2)
- R231 — exemples/VI.tex — L1 p.14 — noyaux de s-Id et s+Id non donnés — Vect((1,1)) et Vect((1,-1))
- R213 — exemples/VI.tex — L8 p.13 — cas Q constant non traité — image {0}
- R234 — corps/VI.tex — L2 p.4 — formule de P(u) renvoyée aux polynômes de matrices — P(u) = somme des a_k u^k
- R238 — preuves/VI.tex — L2 p.20 — « on montre de même » pour (U_1P_1)(u)(x) — calcul de P_2(u) sur ce vecteur
- R239 — preuves/VI.tex — L2 p.20 — « comme on l'a prouvé avec deux » — inclusions et somme directe pour r polynômes
- R263 — preuves/VII.tex — L3 p.24 — non-nullité de la forme construite dans la réciproque — φ(a)=1 donc φ non nulle
- R265 — preuves/VII.tex — L3 p.17 — preuve réduite à « conséquence immédiate » — a hors de H, intersection nulle, somme égale à E
- R269 — exemples/VII.tex — L2 p.22 — justification par la dimension, non utilisable ici — forme linéaire non nulle et droite supplémentaire dans les deux cas
- R273 — preuves/VII.tex — L2 p.21 — aucune justification de l'équivalence avec une équation linéaire — a_i = φ(e_i) pour le sens direct, φ = somme des a_i e_i^* pour la réciproque

## Passages illisibles ou incomplets : 1

- programme PTSI l.1531-1534 — lignes absentes du dossier : fin de la phrase « équivalence entre injectivité, sur- » et début de la phrase finissant par « dimension de Mn,p (K) » dans attendus.tex (marquées […])

## Exercices sans correction écartés : 12

- L2.22,L2.23,L2.40,L2.41 — application associée à une matrice et matrice inversible, traitées dans Matrices d'applications linéaires
- L2.63,L2.64,L2.65,L2.66,L2.80,L2.81,L2.82,L2.83 — image et noyau d'une matrice, traités dans Matrices d'applications linéaires
- L2.95,L2.96,L2.97 — dimension et isomorphismes, traités dans Dimension finie
- L2.136,L2.146,L2.147,L2.148 — dimension et intersection d'hyperplans, traitées dans Dimension finie
- L2.149,L2.150,L2.151,L2.152,L2.153,L2.154,L2.155 — rang, bidual et base antéduale, à traiter dans Dimension finie
- L10.1 — produit matriciel et produit scalaire, hors du chapitre
- L10.2,L10.28,L10.44,L10.46,L10.59,L10.77,L10.107 — mini-exercices sans corrigé
- L10.5,L10.7,L10.29,L10.32,L10.36,L10.37,L10.40,L10.41,L10.42,L10.43 — matrice d'une application linéaire, traitée dans Matrices d'applications linéaires
- L10.45 — preuve du chapitre Espaces vectoriels
- L5.4,L5.6,L5.7,L5.8,L5.15,L5.16 — rang, dimension et isomorphismes en dimension finie, traités dans Dimension finie
- L14.1,L14.2,L14.3 — rang d'une matrice et vecteurs lignes, traités dans Matrices d'applications linéaires
- L14.4 — mini-exercices sans corrigé

## Figures sans image : 0

## Changements de notation : 0

## Figures sans image dans les .md (à fournir) : 0

## Images écartées car décoratives (à vérifier) : 9

- appli-5-p7-2.jpg : ornement
- appli-5-p7-3.jpg : signe + d'une formule encadrée : solution générale de l'équation complète = solution particulière + solution générale de l'équation homogène
- appli-5-p7-5.jpg : ornement
- appli-p9-5.jpg : doublon : même dessin que appli-1-p11-2.jpg, à ne tracer qu'une fois
- appli-p11-4.jpg : doublon : même dessin que appli-1-p13-2.jpg, à ne tracer qu'une fois
- ev-dim-finie-appli-3-p10-1.jpg : ornement
- ev-dim-finie-appli-3-p37-2.jpg : doublon : droites F et G, u = v+w, v = p(u) ; même dessin que appli-1-p11-2.jpg
- ev-dim-finie-appli-3-p41-1.jpg : doublon : même dessin que ev-dim-finie-appli-3-p37-2.jpg, à ne tracer qu'une fois
- ev-dim-finie-appli-3-p43-1.jpg : ornement

## Autres remarques des agents (hors format) : 0

## Publication

PDF publié : bibliotheque/4 - Algèbre/Applications linéaires.pdf
