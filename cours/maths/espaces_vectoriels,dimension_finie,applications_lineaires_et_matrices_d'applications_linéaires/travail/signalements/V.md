# Signalements de la partie V

## Contradictions et choix de version
- R394 (D5) : deux conditions (L7, L9, L10) pour la définition, puis caractérisation en une égalité (L3 et L11 en font la définition), R401.
- R537 (C2) : énoncé des symétries écrit pour K = R ou C (L11 prend un corps quelconque, sauf pour les symétries).
- R601 (D2) : hyperplan = noyau d'une forme linéaire non nulle ; droite supplémentaire et dimension n - 1 en caractérisations (R603).

## Énoncés complétés (ajout déduit du contexte des sources)
- R398, R401 (L7:p35, L10:p3) : cadre « u de E dans F » et quantificateurs sur x, y, lambda, mu.
- R424 (L3:p4) : « de E dans F » ajouté (contexte : L(E, F)).
- R429 (L7:p43, L11:p4) : cadre u, u1, u2 dans L(E, F), v, v1, v2 dans L(F, G), lambda dans K.
- R458, R459 (L9:p7) : cadre u dans L(E, F), v dans L(F, G) explicité.
- R464 (L11:p7) : « en général » devant la non-égalité Im u|F1 ≠ F1 ∩ Im u (la source écrit « ≠ » sans précision).
- R487, R489 (L9:p9) : quantificateurs sur n conservés, cadre u, v dans L(E).
- R552 (L11:p4) : formule P(u) = somme des a_k u^k écrite, la source renvoyant à la définition pour les matrices.
- R554 (L11:p15, L16:p4) : « stables par u » traduit en u(Im v) ⊂ Im v et u(Ker v) ⊂ Ker v (sens donné par la preuve).
- R593 (L10:p16) : « nulle ou surjective sur K » pour phi dans E*.
- R603 (L11:p21) : hypothèse n ≥ 1 conservée de L11 pour la forme en dimension finie.
- R606 (L10:p17) : « droite vectorielle de E » précisé.

## Passages illisibles
- Aucun.

## Exercices sans correction écartés
- Aucun dans les lignes de la partie V (les mini-exercices présents dans les passages n'ont pas de ligne).

## Figures à extraire
FIGURE | corps/V.tex | R507 | V.C.3 | après la remarque « cas particuliers d'homothéties » | L7:p37 | symétrie centrale et homothétie
FIGURE | corps/V.tex | R517 | V.C.4 | après la définition « Projection, ou projecteur » (renvoi à sa preuve) | L7:p37,41 ; L9:p11 ; L10:p9 ; L11:p17 | projection sur F1 parallèlement à F2
FIGURE | corps/V.tex | R536 | V.C.5 | après la définition « Symétrie » | L3:p5 ; L9:p13 ; L10:p11 ; L11:p17 | projection p(x) et symétrique s(x) d'un vecteur
FIGURE | corps/V.tex | R551 | V.C.5 | après la remarque sur le lien entre symétrie et projection | L11:p19 | lien entre les projections p, p' et la symétrie s
FIGURE | corps/V.tex | R613 | V.E.3 | après la propriété « Caractérisation des hyperplans » | L11:p21 | hyperplan H = Ker phi et droite supplémentaire
FIGURE | exemples/V.tex | R442 | V.A.4 | après l'exemple « Un isomorphisme de R^3 sur R_2[X] » | L11:p3 | correspondance entre les vecteurs de R^3 et les polynômes de R_2[X]
FIGURE | exemples/V.tex | R519 | V.C.4 | après l'exemple « Projection de R^3 sur un plan » | L7:p38 | projection du point (x, y, z) sur F1 parallèlement à F2
FIGURE | exemples/V.tex | R534 | V.C.4 | après l'exemple « Troncature des polynômes » | L11:p18 | troncature d'un polynôme vue comme projection
FIGURE | exemples/V.tex | R549 | V.C.5 | après l'exemple « La transposition, matrices symétriques et antisymétriques » | L11:p19 | matrices symétriques et antisymétriques, transposée

## Changements de notation
- Début de la partie V (annoncé) : F = espace d'arrivée, sous-espace seul = F1, applications linéaires u, v, w.
- V.C.4, V.C.5, V.D.3 (annoncé) : x = y + z, p = projecteur ; projecteur associé p' (au lieu de q) ; plusieurs sous-espaces F1, …, Fm ; polynômes du lemme des noyaux P1, …, Pm.
- V.C.6 (annoncé) : P désigne un polynôme.
- R395, R417 : algèbres notées en lettres gothiques A et B (au lieu de A, B, réservées aux matrices).
- R421, R475, R607 : polynômes renommés Q, R ; points d'évaluation a1, …, an (au lieu de x_i, alpha).
- R482, R498 : indice de nilpotence q.
- R516, R533 : projecteur noté p (au lieu de f, tau). R547 : transposition notée s.
- R582 : famille notée (v1, …, vp) au lieu de (e1, …, en), qui n'est pas une base.
- R418 : suite notée x = (x_n) au lieu de u.
- R577, R578 : coefficients presque nuls (lambda_i), sans la notation K^(I).

## Coquilles de source non reproduites dans le cours
- L15:p7 (R563) : « (λx+μy) = f(…) » pour « f(λx+μy) = f(…) » ; la preuve rédigée suit L9 et L10.

## Erreurs et incohérences (recopiées telles quelles dans le cours)
ERREUR | R397 | exemples/V.tex | L3:p9 | « = (3λx1+λx2−λx3)+(3μy1+μy2−μy3) » (seconde composante absente) | écrire les deux composantes : (3λx1+λx2−λx3 + 3μy1+μy2−μy3, λx1+λx2+λx3 + μy1+μy2+μy3) | la ligne suivante a bien deux composantes
ERREUR | R403 | preuves/V.tex | L11:p1 | u(0_E) = 0_F utilisé alors que la linéarité de u n'est pas encore établie | justifier d'abord u(0_E) = 0_F (λ = 1, x = y = 0_E) | l'hypothèse est seulement u(λx+y) = λu(x)+u(y)
ERREUR | R411 | exemples/V.tex | L7:p38 | « f(x) ⟼ intégrale de 0 à x de f(t) dt » | « f ⟼ (x ⟼ intégrale de 0 à x de f(t) dt) » | u va de C^0 dans C^1
ERREUR | R410 | exemples/V.tex | L11:p2 | f ⟼ f' linéaire de D(I,R) dans R^R | dans R^I, soit F(J, R) avec les notations du cours | la dérivée n'est définie que sur l'intervalle
ERREUR | R414 | exemples/V.tex | L9:p4, L10:p3 | « ∀x ∈ E u(x) = λx » | ∀x ∈ K | u est une application de K dans K
ERREUR | R420 | exemples/V.tex | L11:p1 | « (λx+x' − (2λy+2y') » (parenthèse non fermée) | « (λx+x') − (2λy+2y') » | image de x − 2y
ERREUR | R450 | exemples/V.tex | L3:p11 | le système avec second membre est repéré (E0) | (E) | (E0) désigne l'équation homogène
ERREUR | R509 | exemples/V.tex | L11:p1 | « f(e) = λe » est affirmé avant l'introduction de f | placer « soit u dans L(E) » avant « u(e) = λe » | λ dépend de u
ERREUR | R558 | preuves/V.tex | L11:p20 | « (U1P1)(f) ∈ Ker P2(f) » | (U1P1)(f)(x) ∈ Ker P2(f) | un vecteur est attendu
ERREUR | R611 | corps/V.tex | L11:p21 | « forme linéaire nulle x ⟼ 0_E » | x ⟼ 0 (élément de K) | une forme linéaire est à valeurs dans K
