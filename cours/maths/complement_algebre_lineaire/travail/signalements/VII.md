# Signalements : partie VII

## Contradictions
- C2 (R305, L1 p7, L5 p3, L3 p27, L4 p10) : dimension minimale de E. Définition sans minimum (version du programme PT) ; remarque mentionnant dim(E) ≥ 1 et dim(E) ≥ 2.

## Énoncés complétés
- R332 (L1 p11) : ajout « les coefficients des inconnues de chaque équation sont réels et non tous nuls ; chaque équation est celle d'une droite ou d'un plan ». Justification : le texte parle d'intersections de droites et de plans de systèmes réels.
- R322 (L3 p28) : « sous-espace vectoriel » repris de L3, p ∈ ⟦1,n⟧ (D5).
- R328 (L4 p11) : « dans une base de E » explicité (R314).

## Erreurs
ERREUR | R312 | preuves/VII.tex | L1 p8 | « telle que Ker φ = 1 » | « telle que Ker φ = H » | énoncé démontré : H = Ker φ
ERREUR | R312 | preuves/VII.tex | L3 p28 | « = λφ(x) + φ(x') » ; second « ⟹ » | « = αφ(x) + φ(x') » ; « ⟸ » | calcul de φ(αx + x') ; seconde implication
ERREUR | R322 | preuves/VII.tex | L1 p10 | hérédité pour p ∈ ⟦1,n⟧ ; « dim(∩H_{p+1}) + H_{p+1} » ; « ≥ n−1 » sous dim(H_{p+1}) | p ∈ ⟦1,n−1⟧ ; dim((H_1 ∩ … ∩ H_p) + H_{p+1}) ; « = n−1 » | L3 p29
ERREUR | R327 | preuves/VII.tex | L1 p11 | « x = λ_1, …, x_{n−p} = λ_{n−p} » ; « ∃λ(λ_1,…) » ; hyperplans F_i ; « n équations » | « x_1 = λ_1 » ; « ∃(λ_1,…) » ; hyperplans H_i ; « n équations et n−p inconnues » à vérifier | identification des coordonnées
- E35 (R305, L1 p7, « espace » au lieu de « sous-espace ») et E38 (R314, L3 p28, « non tous nuls » absent) : absorbées par les énoncés mixtes.

## Passages incomplets
- R308 (L3 p28) : « non tous nuls » absent pour le plan ; repris de L4 et L5.
- R312 (L3 p28) : la réciproque de la deuxième preuve se réduit à « appliquer le théorème du rang ».
- R314 (L3 p28) : la deuxième preuve ne traite que le passage de φ à l'équation.

## Figures à extraire
FIGURE FAITE (TikZ) | corps/VII.tex | R306 | VII.A.1 | après la remarque qui suit la définition d'un hyperplan | L4 p10 | hyperplan de ℝ^3 : plan et droite supplémentaire
FIGURE FAITE (TikZ) | exemples/VII.tex | R326 | VII.C.1 | exemple « Intersections de droites et de plans », après les cas du a. | L1 p10 | deux droites sécantes ; droites confondues
FIGURE FAITE (TikZ) | exemples/VII.tex | R326 | VII.C.1 | même exemple, après les cas du b. | L1 p10 | deux plans sécants ; plans confondus
FIGURE FAITE (TikZ) | exemples/VII.tex | R326 | VII.C.1 | même exemple, après les cas du c. | L1 p10 | trois plans : point, droite, confondus

## Notations
- F (L4, L5) → H pour les hyperplans ; ϕ → φ ; u (L3, vecteur directeur de la droite) → x, puis x_0 dans la preuve de R312 ; x' conservé pour un second vecteur.
- Bases de L1 (h_i, f_i) → u_i ; u, v, w (L5) → u_1, u_2, u_3 ; u, v (L1 p13) → u_1, u.

## Exercices sans correction écartés
- R331 (L4 p.11) : F = Vect(P,Q), deux hyperplans.
- R333 (L1 p.11) : cinq systèmes.
- R334 (L1 p.11) : système à quatre inconnues.

## Exercices réduits aux questions dont la réponse est dans les sources ou le cours
- R321 (L4 p.10) : hyperplan de R^4.

## Hors programme (mentions revues le 23/12/2026)

- Mention retirée avec la règle précisée (découle du programme, ou doute) : R312, R313, R317.
