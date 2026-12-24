# Signalements : espaces_vectoriels,dimension_finie,applications_lineaires_et_matrices_d'applications_linéaires

## Partie I

# Signalements, partie I

## Contradictions
- C2 (corps de base, I.A.2) : définition donnée avec K = R ou C, remarque sur le corps quelconque, version officielle indiquée.

## Énoncés complétés
- R9 (L7:p3-4) : ajout de « à coefficients réels » (contexte : chapitre sur R^n).
- R22 (L1:p3, L3:p1, L7:p21) : énoncé mixte, ajout du cas (-1)·x = -x.
- R29 (L7:p21) : quantificateurs « pour tous (x, y) dans E², (lambda, mu) dans K² » ajoutés.
- R44 (L1:p4, L7:p20) : « n, p dans N* » ajouté ; vecteur nul et opposé repris de L7.

## Changements de notation
- Vecteurs u, v, w de L7 renommés x, y, z ; familles (x_1, …, x_n) de L1/L2 renommées (v_1, …, v_p) ; famille A de L2/L3 renommée F calligraphique ; Omega renommé X ; lignes et colonnes l_i, c_j renommées L_i, C_j ; variables de fonctions notées t ; composantes (x, y, z) de L7 notées x_1, x_2, x_3.
- La lettre F calligraphique désigne à la fois une famille et l'ensemble F(X, K) (les deux sont fixés par notations.md) : à vérifier.
- Les figures de L7 gardent les lettres u, v de la source.

## Points à vérifier
- R48 : seule la méthode 17.1 de L3:p6 est rédigée. La méthode 17.2 (K_n[X], fonctions de classe C^n) porte sur des sous-espaces : vérifier qu'elle a une ligne en partie II.
- Attendus : symboles typographiques autour de la phrase sur le déterminant (notés « F » dans programme_chapitre.md) non reproduits.

## Exercices sans correction
Aucun dans les lignes de la partie I.

## Figures à extraire
FIGURE | corps/I.tex | R4 | I.A.1 | après la remarque sur R, R^2, R^3 et R^n | L7 p.1 | le triplet comme point et comme vecteur de l'espace
FIGURE | corps/I.tex | R5 | I.A.1 | après la définition des opérations dans R^n | L7 p.2 et p.16 | vecteurs u, v, u+v, lambda u, -u dans le plan
FIGURE | corps/I.tex | R7 | I.A.1 | après le théorème des huit propriétés et la phrase qui le suit | L7 p.3 | parallélogramme illustrant u+v = v+u
FIGURE | exemples/I.tex | R39 | I.B.1 | après l'exemple « Un plan passant par l'origine » | L7 p.17 | plan passant par l'origine

## Erreurs repérées
ERREUR | R60 | corps/I.tex | L2 p.5 | somme sur i dans J de lambda_j a_j (indices i et j mélangés) | somme sur j dans J de lambda_j a_j | J est le support, l'indice de sommation doit être celui des termes

## Partie II

# Signalements de la partie II

## Contradictions traitées
- C1 (somme directe) : définition du programme (R154), autre usage de L7:p30 en remarque (R162), version officielle indiquée.

## Énoncés complétés ou reformulés
- R67 (L1:p5, L2:p6, L7:p26) : énoncé mixte en trois assertions ; « F non vide (ou 0_E dans F) » repris de L7 et L3 dans les formes à une seule stabilité.
- R93 (L8:p4) : L8 cite seulement le théorème ; renvoi à la définition générale d'un hyperplan (point V.E.3, décision D2). Aucune définition propre à K^n dans la source.
- R98 (L7:p24, L3:p1) : énoncé écrit sur K (L3) au lieu de R (L7) ; la preuve R99 suit (lambda dans K).
- R104 (L1:p7, L8:p8) : famille quelconque et cas de m sous-espaces réunis.
- R113 (L2:p8) : cadre « F_1, F_2 sous-espaces de E » ajouté (contexte de la source).
- R146 (L8:p9) : K-espace E et familles finies explicités.
- R139 (L8:p8, L7:p33) : « n'appartenant pas à une même droite vectorielle » et « non colinéaires » réunis.
- R163 : la formulation de L3 (F+G=E et intersection nulle) est ajoutée comme équivalente.
- R164 : (i) E = F_1 ⊕ F_2 numéroté comme assertion, les trois énoncés de la source deviennent (ii) à (iv). La preuve R166 (L7) démontre l'équivalence avec l'unicité de la décomposition.

## Changements de notation et d'ordre
- Coordonnées dans R^2, R^3 : (x_1, x_2, x_3) au lieu de (x, y, z) ; décomposition x = y + z.
- Intervalle I des sources noté X (R94, R100), ensemble de départ de fonctions.
- Coefficients a, b (R78) notés lambda_1, lambda_2 ; fonction a(x) de l'équation différentielle notée g ; points a_k (R137) notés t_k.
- II.C.2 : la lettre A est conservée pour une partie de E (annoncé dans le cours) alors que A désigne ailleurs une matrice ; à vérifier.
- R129 placé après R135, car sa définition utilise Vect d'une partie (R130).
- R95 : l'ensemble des fonctions continues par morceaux n'est donné que sur R (L2) ; les fonctions en escalier sur K (L1).

## Erreurs et incohérences
ERREUR | R66 | corps/II.tex | L8:p7 | « pour tout (lambda ; mu) dans F^2 » | « pour tout (lambda, mu) dans K^2 » | la méthode qui suit prend « deux scalaires lambda et mu de K » ; recopié tel quel dans le cours
ERREUR | R138 | corps/II.tex | L8:p8 | Vect(u), u quelconque, « est une droite vectorielle » | ajouter « u non nul » | la définition de L8:p8 exige un vecteur non nul ; non reproduit dans le cours
ERREUR | R139 | corps/II.tex | L8:p8 | Vect(u ; v), (u ; v) quelconques, « est un plan vectoriel » | ajouter « u, v non colinéaires » | définition du plan vectoriel sur la même page ; non reproduit dans le cours
ERREUR | R140 | corps/II.tex | L7:p33 | figure étiquetée « K = Vect(u) » | « Ku = Vect(u) » | le texte note la droite Ku ; à vérifier sur la figure extraite
ERREUR | R110 | corps/II.tex | L8:p8 | « il n'y a aucun théorème sur la réunion de deux sous-espaces vectoriels » | caractérisation R113 | L2:p8 démontre un théorème sur la réunion ; non reproduit dans le cours

## Figures à extraire
FIGURE | exemples/II.tex | R84 | II.A.1 | après l'exemple R83 (droite x+y=0) | L7:p23 | la droite x + y = 0
FIGURE | exemples/II.tex | R87 | II.A.1 | après l'exemple R86 | L7:p23 | les trois ensembles F1, F2, F3 qui ne sont pas des sous-espaces
FIGURE | exemples/II.tex | R109 | II.B.1 | après l'exemple R108 | L7:p27 | deux plans F et G se coupant suivant une droite
FIGURE | corps/II.tex | R114 | II.B.2 | après la mise en garde « la réunion n'est pas un sous-espace » (R110) | L2:p8 | deux droites sécantes F et G et la somme x + y hors de la réunion
FIGURE | exemples/II.tex | R117 | II.B.2 | après l'exemple R116 | L7:p28 | les deux axes et la somme (1, 1)
FIGURE | corps/II.tex | R140 | II.C.3 | après la définition du plan vectoriel (R139) | L7:p33 | la droite Vect(u) et le plan Vect(u, v)
FIGURE | corps/II.tex | R149 | II.D.1 | après la définition de la somme (R142) | L7:p28 | deux droites F et G et le plan F + G
FIGURE | exemples/II.tex | R151 | II.D.1 | après l'exemple R150 | L7:p29 | les axes F et G et le plan F + G
FIGURE | exemples/II.tex | R153 | II.D.1 | après l'exemple R152 | L7:p30 | les plans x = 0 et y = 0
FIGURE | corps/II.tex | R167 | II.D.3 | après la définition des supplémentaires (R163) | L3:p2 | plan F et droite G supplémentaires, décomposition d'un vecteur
FIGURE | exemples/II.tex | R178 | II.D.3 | après l'exemple R170 | L7:p31 | la droite F et deux supplémentaires G et G' dans le plan
FIGURE | exemples/II.tex | R181 | II.D.3 | après l'exemple R180 | L7:p31 | plan F traversé par la droite G

Les légendes et dessins des figures gardent les lettres des sources (x, y, z, u, v, F, G), différentes de celles du texte.

## Passages illisibles et exercices sans correction
Aucun dans les lignes de la partie II.

## Partie III

# Signalements de la partie III

## Contradictions et définitions
- D4 (III.C.1, R258) : L8:p11 définit la base par l'existence et l'unicité de la décomposition ; définition retenue « libre et génératrice », l'équivalence est mentionnée après R258.

## Énoncés complétés (cadre ajouté, sens inchangé)
- R182, R203, R205 : L1:p13, L8:p9, L7:p50 ; « p ∈ ℕ* » et « Soit E un 𝕂-espace vectoriel » précisés (les familles des sources sont non vides).
- R239 : L3:p3 donne une implication pour une famille libre quelconque ; ajoutée après l'équivalence finie, sans la modifier.
- R261, R265, R268 : quantificateurs et cadre explicités (L1:p19, L7:p12).
- R225 : forme contraposée « libre ssi non colinéaires » reprise (L3:p3, L7:p47).

## Changements de notation
- Vecteurs des familles x_i, u_i, g_i renommés v_i (g_i gardé dans R183, L2) ; coordonnées λ_i renommées x_i ; α renommé λ ou μ ; base (v_i) de L3/L7 renommée (e_i) ; R^p de L7:p12 noté R^n (dimension) ; points d'interpolation de Lagrange x_i (L2:p22) notés a_i ; sous-espace E de l'exemple R186 (L2:p15) noté F.
- Les parties génératrices ou libres sont notées A, B comme dans L2, faute d'entrée dans notations.md (A désigne aussi une matrice) : à harmoniser avec la partie II si besoin.

## Erreurs et incohérences
ERREUR | R231 | corps/III.tex | L1:p17, L2:p19 | « Pour une famille de plus de trois vecteurs » | « Pour une famille d'au moins trois vecteurs » | le contre-exemple qui suit (R232) comporte exactement trois vecteurs
ERREUR | R192 | methodes/III.tex | L6:p5 | « p = Card F < dim E » | « p = Card 𝓕 < dim E » | la famille est notée 𝓕 dans toute la méthode
ERREUR | R211 | methodes/III.tex | L6:p5 | « p = Card F > dim E » | « p = Card 𝓕 > dim E » | la famille est notée 𝓕 dans toute la méthode
- R215 : L2:p17 écrit (1,0-1) au lieu de (1,0,-1) ; la version correcte de L1:p16 est retenue.
- R241 : L8:p10 omet « non nuls » ; l'hypothèse de L1 et L2 est conservée.
- R270 : L8:p11 écrit « base canonique de K[X] : (1, X, …, X^n) » (il s'agit de K_n[X]) ; la version des autres sources est retenue.

## Exercices sans correction écartés (hors tableau)
- L7:p49 et p51 (mini-exercices), L7:p53 (application « montrer que v_1, …, v_n forment une base de R^n »), L7:p54 (les quatre matrices M'_i de M_2(R)).

## Passages vus dans la partie III mais sans ligne
- L7:p48 proposition 2 (plus de n vecteurs de R^n) et L7:p52 (isomorphisme de 𝕂^n sur E associé à une base) : à vérifier dans les parties IV et VI.

## Figures à extraire
FIGURE | corps/III.tex | R228 | III.B.2 | après le renvoi à l'exemple « trois vecteurs de R^3 » (après la proposition « Famille de deux vecteurs ») | L7:p48, L8:p11 | deux vecteurs non colinéaires dans un plan ; deux vecteurs colinéaires sur une droite
FIGURE | corps/III.tex | R230 | III.B.2 | après la proposition « Famille de trois vecteurs » | L7:p48, L8:p11 | trois vecteurs non coplanaires ; trois vecteurs coplanaires
FIGURE | corps/III.tex | R263 | III.C.1 | après le corollaire « Base du sous-espace engendré » | L7:p51 | décomposition d'un vecteur du plan suivant deux vecteurs (parallélogramme)
FIGURE | corps/III.tex | R274 | III.C.3 | après les renvois aux exemples de bases canoniques et de Lagrange | L7:p52 | base canonique du plan et autre base ; base canonique de l'espace

## Partie IV

# Signalements de la partie IV

## Erreurs repérées (recopiées telles quelles dans le cours)
ERREUR | R321 | methodes/IV.tex | L6 p.8 | dim(F1∩F2) = dim F1 + dim F2 − dim(F1∩F2), « E est une intersection » | dim(F1+F2) = dim F1 + dim F2 − dim(F1∩F2), « E est une somme » | formule de Grassmann énoncée L6 p.2
ERREUR | R372 | exemples/IV.tex | L6 p.9 | « génératrice de F », « base de F » | « de H » | le plan considéré est noté H dans tout l'exemple

## Contradictions
Aucune dans cette partie. Dimension finie : forme « famille génératrice finie » gardée (décision D1).

## Énoncés complétés
- R290 (L4 p.3, L5 p.3) et R292 : « finie » précisé pour les familles (version L5) ; justification : dimension finie.
- R309 (L4 p.5, L5 p.4) : la dimension notée p dans la source est notée n ; convention dim {0} = 0 de L7 et L8 jointe.
- R317 (L4 p.6, L5 p.6) : ajout « suites réelles » ; justification : (a, b) ∈ R² et exemple des suites réelles de L6 p.8.
- R320 (L6 p.7) : ajout « E de dimension finie » (rubrique de la source).
- R344 (L8 p.13) : ajout « E de dimension finie » (dim E utilisée).
- R348 (L8 p.13) : ajout « famille finie de vecteurs de E » (définition du rang).
- R362 (L4 p.9, L5 p.9) : terminologie mise en forme de définition, avec le cadre (E de dimension finie, dim F = p).
- R366 (L8 p.15, L6 p.9) : ajout « E de dimension finie » (contexte du chapitre des sources).
- R376 (L8 p.15) : ajout « E de dimension finie » (contexte).

## Remarques sur les sources
- R330 (L6 p.2) : « libre maximale » et « génératrice minimale » sont définies par le cardinal n (usage particulier à L6), recopié.
- R303 (L7 p.59) : les coefficients à indice supérieur sont réécrits μ_{i,j}.
- R307 (L7 p.57-58) : la preuve utilise le lemme R310, démontré par la preuve R303.

## Notations
- Vecteurs des familles renommés v_i (et y_i, z_i pour des deuxièmes familles) ; sous-espaces F, F_1, F_2 ; supplémentaire S.
- Produits (IV.D.5) : espaces notés E_1, …, E_m (annoncé dans le cours) ; nombre d'espaces m.
- R315 : intervalle J, primitive g, solution h (source : I, A, y_0). Suites notées (s_n) ; isomorphisme de R392 noté u.

## Figures, exercices écartés, passages illisibles
Aucun dans les lignes de la partie IV.

## Passages sans ligne dans la partie IV (à vérifier au contrôle)
- L6 p.8 : exemple des suites u_{n+2} = u_{n+1} + u_n (contient « α − β = 0 » pour n = 1, faux).
- L5 p.10 : exemple 29 (hyperplan et dimension n − 1) ; L5 p.12 : exemple 32 (dimension des suites récurrentes par isomorphisme).

## Partie IX

# Signalements de la partie IX

## Figures à extraire
FIGURE | latex/corps/IX.tex | R938 | IX.A.2 (Formules de changement de bases) | après le théorème « Changement de bases pour une application linéaire », son principe et le renvoi à la preuve | L16 p. 6 | diagramme commutatif du changement de bases
FIGURE | latex/exemples/IX.tex | R937 | IX.A.2 (Formules de changement de bases) | dans l'exemple « Base tournée d'un angle dans le plan », après les deux systèmes de formules et avant la justification | L16 p. 5 | base canonique du plan et base tournée d'un angle theta
FIGURE | latex/corps/IX.tex | R944 | IX.A.3 (Matrices équivalentes et rang) | après la définition de la matrice J_r | L13 p. 15 | schéma par blocs de J_r
FIGURE | latex/corps/IX.tex | R975 | IX.C.1 (Rang, système homogène et compatibilité) | après la phrase qui introduit les systèmes (Sigma) et (Sigma_0) | L12 p. 4 | triangle équation vectorielle, équation matricielle, système linéaire

## Énoncés complétés
- R942 (L13 p. 16, L16 p. 6) : les deux formes B = PAQ et B = Q^{-1}AP sont réunies (équivalentes, les matrices étant inversibles) ; les lettres de la seconde forme de L13 sont notées M et N.
- R954 (L13 p. 20, L14 p. 17-18, L16 p. 7) : la remarque directe et la réciproque sont réunies en un énoncé avec la conclusion « si et seulement si » (L12 p. 2).
- R963 (L13 p. 22, L16 p. 8) : hypothèse « E de dimension finie non nulle » ajoutée d'après L16.
- R978 (L13 p. 12, L14 p. 19) : ensemble des solutions noté S_b = X_0 + Ker A.
- R981 (L7 p. 12) : cadre « A dans M_n(R) » ajouté, déduit du contexte de la source (applications de R^p dans R^n). La preuve imprimée sous ce théorème est celle du « théorème 2 » (bijectivité de l'application associée) et n'a pas de ligne dans la partie IX : non reprise ici, à vérifier dans la partie VIII.
- R984 (L16 p. 8) : la forme de la matrice (première colonne (lambda_1, 0, ..., 0)) est écrite avec les zéros, déduits de u(e_1) = lambda_1 e_1.
- R987 (L16 p. 9) : ajout de la mention « après division de L_2 par 2 - lambda » entre les deux matrices, lue sur la ligne (1, 1, 0).

## Preuves
- R1006 (L16 p. 12) : sens direct (i) => (ii) complété comme le demande la décision (base de vecteurs propres) ; l'équivalence avec l'égalité des dimensions est justifiée par la somme directe.
- R923 (L16 p. 5) : l'unicité de la base est laissée au lecteur par la source.
- R1005 et R1007 (L16 p. 12) : le théorème de la source est séparé en deux (sous-espaces propres ; polynôme annulateur, hors programme), avec renumérotation des assertions.
- R952 : deuxième preuve de l'invariance du rang par transposition ; l'énoncé est dans une autre partie, une courte remarque en IX.A.3 porte le renvoi.
- R931 et R932 : trois preuves de A' = Q^{-1}AP (deux sous R931, la troisième sous R932).

## Changements de notation
- Vecteurs u_1, u_2 et epsilon_1, epsilon_2 des exemples notés e'_1, e'_2 ; bases B_1, B_2 notées B', B'' ; base B_theta notée B' ; vecteur (x, y) noté x de coordonnées x_1, x_2.
- Bases B_E, B_F notées B, C ; matrice B = Mat(f) des exemples notée A'.
- Second membre B des systèmes noté b, solution particulière X_1 notée X_0, système (S) noté (Sigma).
- IX.B.2 : format M_{n,p} de tr(AB) noté M_{n,m} (p désigne un projecteur).
- IX.D : nombre de vecteurs ou de valeurs propres noté m, nombre de racines d ; coefficients alpha_i notés mu_i ; endomorphisme phi noté u ; vecteurs propres x_i d'une base notés e_i ; automorphisme g de la trace noté w ; supplémentaire I noté F_1.
- R958 : dimension p = dim Ker(s - id) notée n_1.

## Erreurs et incohérences des sources (recopiées sans correction)
ERREUR | R958 | latex/exemples/IX.tex | L13 p. 21, L14 p. 18 | « Ker(p - id) et Ker(p) sont supplémentaires dans E » | « supplémentaires dans K^n » | p est un endomorphisme de K^n et la décomposition écrite ensuite est celle de K^n

## Erreurs des sources qui ne figurent pas dans le texte rédigé
ERREUR | R969 | latex/corps/IX.tex | L13 p. 22 | « forme linéaire sur E » | « forme linéaire sur L(E) » (forme retenue, qui est celle de la ligne du tableau) | l'application est définie sur L(E)
ERREUR | R947 | latex/preuves/IX.tex | L16 p. 5 | « B = (e_i) pour 1 <= j <= p » | « B = (e_j) pour 1 <= j <= p » (la preuve rédigée écrit les familles en extension) | indices incohérents
ERREUR | R999 | latex/preuves/IX.tex | L16 p. 11 | « sp(u) = {lambda_1, ..., lambda_,} » | « sp(u) = {lambda_1, ..., lambda_n} » (écrit ainsi) | coquille d'indice, confirmée par la fin de la preuve

## Partie V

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

## Partie VI

# Signalements de la partie VI

## Contradictions
Aucune dans cette partie.

## Énoncés complétés
- R616, R617 (L4:p11, L15:p8) : ajout du cadre « u ∈ L(E, F) » et de la conclusion « u de rang fini » (L11:p10).
- R623 (L4:p12) : hypothèse « u et v de rang fini » reprise de la source.
- R626 (L11:p12, L4:p12) : « supplémentaire de Ker u » posé en hypothèse (L11).
- R630 : ajout de « u de rang fini » (L4:p12).
- R642 (L11:p15) : ajout de « n = dim E, n ≥ 1 » (décision du lecteur ; n figure dans l'énoncé source sans être défini).
- R646 (L11:p16) : ajout de « n ≥ 1 » (le point (ii) utilise l'indice de Fitting, défini pour n ≥ 1).
- R637 (L11:p12) : précision « F_1 sous-espace de E de dimension finie ».
- R641 (L15:p10) : ajout de « n ≥ 1 » (décision du lecteur).
- R663 (L5:p14) : hypothèse « x_i distincts, n ∈ ℕ* » reprise de L5 (absente de L4).
- R675 (L11:p10) : e_i^* f_j explicité comme l'application x ↦ e_i^*(x) f_j (preuve de la même page).
- R698, R699 (L5:p18) : rien ajouté ; lettres renommées.

## Preuves hors des lignes du tableau
- R617 : justification de L4:p11 et L5:p13 placée en deuxième preuve.
- R618 : démonstration de L15:p7-8 (Im u engendrée par l'image d'une base) placée en Annexe A.
- R651 : preuve de L15:p11 placée en deuxième preuve (pr:R651b) ; R652 devient la troisième.
- R673 : démonstration par les matrices de L13:p5 et L14:p5 placée en deuxième preuve (pr:R674b) ; elle s'appuie sur la partie VIII.
- R625 : la preuve de L11 suppose les espaces de dimension finie (phrase ajoutée).

## Changements de notation
- f, g, φ, ψ, Φ, Δ, D (applications) renommées u, v, w ; supplémentaire I ou S renommé F_1 ; sous-espace A ou F renommé F_1.
- VI.B.3 : indice p renommé q.
- VI.C.3 : on annonce n = dim E et p = dim F (les sources font l'inverse) ; L(E, F) isomorphe à M_{p,n}(K).
- VI.D : nombre d'hyperplans ou de formes p renommé m ; coefficients a_i, b_i renommés λ_i, μ_i ; facteur de proportionnalité ν ; vecteurs u, v de R682 renommés e'_1, e'_2 ; sous-espace A du dual renommé F_1 ; forme f_x renommée ψ_x.
- R632 : vecteurs ε_i renommés e'_i, dimension du noyau notée k.
- R653, R654 : suites notées y = (y_k), coefficients λ, μ (la source réutilise (a, b) pour deux rôles).

## Figures
FIGURE | corps/VI.tex | R619 | VI.A.1 | après la phrase « L'application u est injective si et seulement si rg u = dim E, et surjective si et seulement si rg u = dim F. » | L11 p.10 | schémas cas général, cas injectif, cas surjectif
Note : la figure de L11 p.21 (hyperplan et droite supplémentaire) n'a pas de ligne dans la partie VI (à vérifier en V.E.3).

## Passages illisibles, exercices sans correction
Aucun.

## Erreurs repérées
ERREUR | R625 | preuves/VI.tex | L11 p.13 | rg(ψ_{Im f}) (écrit rg(v_{Im u})) | rg(v_{|Im u}) : barre de restriction manquante | même ligne : « Im ψ_{|Im f} »
ERREUR | R636 | exemples/VI.tex | L11 p.12 | L_3 ← L_3 − L_1 | L_3 ← L_1 − L_3 | la ligne obtenue est (0, 1, −2)
ERREUR | R638 | exemples/VI.tex | L11 p.12 | Im (f^i)|Ker f^{i+j} ⊂ Im f^j | ⊂ Ker f^j | la phrase précédente montre y ∈ Ker f^j (recopié tel quel)
ERREUR | R662 | exemples/VI.tex | L6 p.11 | « Spot (P, Q) ∈ E² » | « Soit (P, Q) ∈ E² » | coquille
ERREUR | R675 | preuves/VI.tex | L11 p.10 | base de F^n écrite avec (f_1, 0, …), …, (f_n, 0, …) dans chaque bloc (notations du cours) | f_1, …, f_p avec p = dim F | la base de F est (f_1, …, f_p)
ERREUR | R675 | preuves/VI.tex | L11 p.10 | envoie les e_k (k ≠ i) sur 0_E | sur 0_F | l'application est à valeurs dans F
ERREUR | R683 | exemples/VI.tex | L11 p.21 | base canonique de R^n, (x_1, …, x_n) ∈ R^n | K^n | φ est une forme linéaire de K^n
ERREUR | R709 | exemples/VI.tex | L11 p.23 | pour tous λ_1, …, λ_n | λ_0, …, λ_n | la combinaison commence à λ_0
ERREUR | R709 | exemples/VI.tex | L11 p.23 | pour tous i, j ∈ [[1, n]] | [[0, n]] | les familles sont indexées de 0 à n

## Partie VII

# Signalements de la partie VII

## Erreurs repérées dans les sources

ERREUR | R732 | corps/VII.tex | L6 p.4 | deuxième ligne du système : a_{2,1}x_1 + a_{1,2}x_2 + … + a_{1,p}x_p = y_2 (recopiée avec n inconnues et second membre b_2) | a_{2,1}x_1 + a_{2,2}x_2 + … + a_{2,n}x_n = b_2 | les lignes d'indice i doivent porter les coefficients a_{i,j}, comme la dernière ligne a_{n,j}

## Contradictions

Aucune.

## Énoncés complétés

- R710, R711 (L2 p.23) : ajout du cadre « E un K-espace vectoriel » (la source écrit « un espace vectoriel E »).
- R713 (L2 p.24) : définition mise sous la forme « On dit que … lorsque » ; la terminologie (point de passage, direction) y est incluse.
- R714 (L2 p.24) : ajout du cadre « V sous-espace affine de E de direction F » et « v non nul de E » (contexte de la source).
- R730 (L10 p.18) : ajout du cadre « V sous-espace affine de E de direction H » (contexte de la source).
- R732 (L6 p.4, L9 p.18) : énoncé mixte ; l'équation homogène associée, nommée dans L9, est ajoutée à la définition.
- R737 (L9 p.18, L10 p.18, L11 p.7) : énoncé mixte (cas vide de L11, forme x_0 + Ker u de L9, sous-espace affine de L10 et L11).

## Changements de notation

- Sous-espaces affines F, G (L2, L10) : V, W ; directions F, G ou F, F' : F_1, F_2 ; hyperplan affine noté H calligraphié (L10) : V.
- Second vecteur de translation b (L2 p.23) : a' (b est le second membre d'une équation).
- Éléments f de F (L2) : y ; vecteur directeur u (L2 p.24) : v.
- Équations linéaires : f(x) = y_0, f(x) = a (L6, L11) : u(x) = b ; ensemble F_b : S_b.
- Systèmes : n équations à p inconnues : m équations à n inconnues ; y_j : b_j ; application φ_A : A avec chapeau.
- R733 (L6 p.4) : coefficients a, b, c, d et a', b', c', d' : λ_i, μ_i, b, b_1, b_2.
- R734 (L6, L9, L10) : inconnue y : f ; coefficients a(x), b(x) : g_1, g_2 ou g ; second membre f(x) : b(x) ; constantes a, b, c : λ, μ, ν. La solution particulière, une fonction, reste notée f_0.
- R736 (L6 p.12) : f : u ; entier d : n ; restriction f_d : v.
- R741 (L9 p.19) : scalaires a, b : λ, μ ; paramètre λ : ν ; suite (u_n) : (x_n) ; application Δ : u.
- R742 (L11 p.7) : suite (u_n) : (x_n) ; inconnue (x_n) : (y_n) ; application T : u.

## Passages illisibles, exercices sans correction

Aucun.

## Figures à extraire

FIGURE | corps/VII.tex | R720 | VII.A.2 | après l'encadré « Notation » (a + F) | L2 p.24 | droite affine passant par a et x, parallèle à sa direction (droite vectorielle par O portant x − a)
FIGURE | corps/VII.tex | R729 | VII.A.3 | dans l'encadré « Interprétation graphique dans l'espace », après la première phrase | L2 p.25 | premier cas : droite parallèle au plan, au-dessus de lui
FIGURE | corps/VII.tex | R729 | VII.A.3 | même encadré, après la figure du premier cas | L2 p.25 | deuxième cas : droite contenue dans le plan, avec un point a
FIGURE | corps/VII.tex | R729 | VII.A.3 | même encadré, après la figure du deuxième cas | L2 p.25 | troisième cas : droite traversant le plan en un point a

## Partie VIII

# Signalements, partie VIII

## Erreurs et incohérences (format ERREUR)

ERREUR | R755 | exemples/VIII.tex | L13:p7, L14:p7 | la famille des sommes des e_j (j différent de i) est une base de K^n, pour tout n non nul | ajouter n ≥ 2 | pour n = 1 la matrice M - I_1 est nulle, donc non inversible
ERREUR | R804 | exemples/VIII.tex | L12:p6 | r_θ(e_1) = -sin θ e_1 + cos θ e_2 (deuxième égalité) | r_θ(e_2) = -sin θ e_1 + cos θ e_2 | la première égalité donne déjà r_θ(e_1) et la matrice a deux colonnes différentes
ERREUR | R810 | exemples/VIII.tex | L16:p3 | Ker(ω - id) ... par rapport auquel ω est une symétrie | remplacer ω par u | l'endomorphisme étudié est nommé u (f dans la source)
ERREUR | R821 | exemples/VIII.tex | L12:p7 | P(X) = aX^2+bX+X | P(X) = aX^2+bX+c | la formule qui suit utilise aX^2+bX+c
ERREUR | R821 | exemples/VIII.tex | L12:p7 | produit de M^{-1} par la colonne (a, b, c) | colonne (c, b, a) | base canonique (1, X, X^2), voir la mise en garde R876
ERREUR | R821 | exemples/VIII.tex | L12:p7 | u^{-1}(aX^2+bX+c) = (a+b-2c)X^2+(2a-b+2c)X-(2a-b-c) | multiplier le second membre par 1/3 | M^{-1} comporte le facteur 1/3
ERREUR | R834 | exemples/VIII.tex | L7:p13 | la matrice de u∘v est Mat(u) = ... | Mat(u∘v) = ... | la phrase précédente annonce la matrice de la composée
ERREUR | R865 | preuves/VIII.tex | L14:p22 | dim Vect(u(e_1), ..., u(e_j)) | dim Vect(u(e_1), ..., u(e_p)) | le second membre porte sur C_1, ..., C_p
ERREUR | R881 | corps/VIII.tex | L8:p14 | a_{i,i} non nul pour tout i de 1 à n | pour tout i de 1 à p | n ≥ p : les coefficients a_{i,i} n'existent que pour i ≤ p
ERREUR | R886 | methodes/VIII.tex | L12:p9 | opérations sur les lignes (ou sur les colonnes) menant à des coefficients diagonaux non nuls | opérations sur les lignes et, au besoin, échanges de colonnes | L11:p13 utilise des permutations de lignes et de colonnes pour placer le pivot
ERREUR | R887 | exemples/VIII.tex | L11:p14 | ligne 4 de la matrice : (-2, 4, -4, 1) pour les polynômes donnés, dont le deuxième est X^3 | (-2, 1, -4, 1), ou bien deuxième polynôme 4X^3 (le rang reste 4) | coefficient de X^3 des quatre polynômes
ERREUR | R888 | corps/VIII.tex | L12:p8 | rg(v_1, ..., v_p) = dim Vect(v_1, ..., v_n) | dim Vect(v_1, ..., v_p) | la famille compte p vecteurs
ERREUR | R889 | methodes/VIII.tex | L12:p9 | matrice de la famille dans une base de l'espace de dimension p | base de E, de dimension n | la famille est formée de p vecteurs d'un espace de dimension n
ERREUR | R910 | preuves/VIII.tex | L11:p15 | B dans M_{n,r}(R) | M_{n,r}(K) | A est à coefficients dans K

## Contradictions

Aucune contradiction entre sources dans cette partie.

## Énoncés complétés ou reformulés

- R750 (L12:p1, L13:p7) : cadre « E de dimension n, B base de E, famille de n vecteurs » explicité.
- R785 (L16:p4) : « E de dimension finie » ajouté (la base adaptée et les dimensions des deux sous-espaces l'imposent).
- R791, R800 (L13:p5-6) : dimensions finies non nulles rappelées en tête de partie (L16:p2).
- R811 (L7:p11, L11:p4) : énoncé mixte sur K^n avec A et l'application X -> AX.
- R813 (L7:p11) : énoncé écrit sur K^n avec la forme de L11:p4.
- R823 (L16:p3) : « distincts » précisé en « deux à deux distincts » (la preuve distingue le cas où deux scalaires sont égaux).
- R826 (L7:p4) : quantification « il existe des réels a_{i,j} » ajoutée.
- R830 (L7:p12) : « linéaire » renvoie à la définition par formules R826.
- R870 (L13:p12) : A et B carrées de taille n (déjà dans la source), titre ajouté.
- R881 (L8:p14, L12:p9) : le cas (ii) (r pivots non nuls, lignes suivantes nulles) reprend la réduite de Gauss de L12:p9.
- R897 (L13:p18) : n ≥ 2 et p ≥ 2 ajoutés pour que la sous-matrice existe.
- R905 (L11:p14, L13:p17) : « matrice extraite » retenu à la place de « sous-matrice ».

## Renvois hors de la partie ou hors des sources

- R755 (L13:p7, L14:p7) : l'inversibilité de M - I_n est renvoyée par les sources à un exercice non fourni ; la mention de l'exercice est retirée, rien n'est ajouté.
- R812 (L7:p11-12) : le théorème sur les systèmes, cité comme venant du chapitre sur les matrices, est rappelé dans la preuve. La deuxième preuve porte l'étiquette R812b.
- R861 (L13:p9) : le rang d'une composée (partie VI) est cité sans référence numérotée.
- R862 (L13:p9) : stabilité des sous-espaces engendrés renvoyée à un exercice dans la source ; mention retirée.
- R872 (L15:p12) : « théorème 4 » de la source remplacé par sa formulation (endomorphisme injectif en dimension finie).
- L13:p26 (preuve de l'invariance du rang par transposition avec J_r) : aucune ligne dans la partie VIII, non reprise ici (à vérifier en partie IX).
- L12:p3 (Im A engendrée par « a_1, ..., a_n ») : indice erroné non recopié, la forme correcte C_1, ..., C_p des autres sources est retenue (R842).
- Aucun passage illisible. Aucun exercice sans correction dans les lignes de la partie.

## Changements de notation

- Début de partie : p = dim E, n = dim F ; pour les vecteurs, les familles et les endomorphismes n = dim E ; B_0 et C_0 bases canoniques.
- Sources -> cours : E_p, F_n -> E, F ; (ε_i), a_i, u_i, f_j (familles) -> v_j ; f, a, g, b (applications) -> u, v ; bases B_E, B_F, B_G -> B, C, D ; ε_i, φ_i (nouvelles bases de l'exemple R771) -> e'_i, f'_i.
- Coordonnées (x, y, z, t) -> (x_1, x_2, x_3, x_4) ; (x', y') -> (y_1, y_2) ; distance r -> ρ (R780).
- Isomorphisme des coordonnées : Φ_B (φ, Ψ dans les sources) ; u -> Mat(u) : Ψ (R791) ou φ_B (R805).
- h_λ -> λ id_E ; Rot_θ -> r_θ ; φ (second angle) -> θ' ; R_θ -> A_θ.
- J (matrice de uns, R755) et J (nilpotente, R838) -> M ; e (vecteur, R873) -> v.
- Vandermonde : x_i -> λ_i, φ -> u (R823, R824) ; matrices P, U, U' -> M, M' (R885, R906) ; sous-espaces F, G, E_k -> F_1, F_2, F_k.
- VIII.A.6 : p = projecteur, n_1 et n_2 = dimensions des blocs ; blocs A, B, C, D -> A_{1,1}, A_{2,1}, A_{1,2}, A_{2,2}.
- VIII.B.2 : dim G = q.

## Figures à extraire

FIGURE | corps/VIII.tex | R752 | VIII.A.2 Matrice d'une famille de vecteurs | après la définition « Matrice d'une famille de vecteurs » | L12:p4 | lecture des colonnes et des lignes de la matrice d'une famille
FIGURE | corps/VIII.tex | R759 | VIII.A.3 Matrice d'une application linéaire | après la définition « Matrice d'une application linéaire dans un couple de bases » | L12:p6 (ou L16:p1) | lecture des colonnes et des lignes de la matrice d'une application linéaire
FIGURE | exemples/VIII.tex | R776 | VIII.A.5 Matrices de transformations géométriques | après la matrice de la réflexion par rapport à (Oy) | L7:p6 | réflexion par rapport à (Oy)
FIGURE | exemples/VIII.tex | R776 | VIII.A.5 Matrices de transformations géométriques | après la matrice de la réflexion par rapport à (Ox) | L7:p6 | réflexion par rapport à (Ox)
FIGURE | exemples/VIII.tex | R776 | VIII.A.5 Matrices de transformations géométriques | après la matrice de la réflexion par rapport à la droite (y=x) | L7:p6 | réflexion par rapport à la droite (y=x)
FIGURE | exemples/VIII.tex | R778 | VIII.A.5 Matrices de transformations géométriques | après la matrice de l'homothétie | L7:p7 | homothétie de centre O
FIGURE | exemples/VIII.tex | R781 | VIII.A.5 Matrices de transformations géométriques | après « Soit r_θ la rotation d'angle θ centrée à l'origine. » | L7:p7 | rotation d'angle θ
FIGURE | exemples/VIII.tex | R783 | VIII.A.5 Matrices de transformations géométriques | après la matrice de la projection sur (Ox) | L7:p8 | projection orthogonale sur (Ox)
FIGURE | exemples/VIII.tex | R783 | VIII.A.5 Matrices de transformations géométriques | après la matrice de la projection sur (Oxy) | L7:p9 | projection orthogonale sur le plan (Oxy)
FIGURE | exemples/VIII.tex | R799 | VIII.B.2 Matrice d'une composée | après « Voici, pour X = (1, 0), les images... » | L7:p10 | images d'un point par u, v, u∘v et v∘u
FIGURE | preuves/VIII.tex | R809 | VIII.B.2 Matrice d'une composée | deuxième preuve, après « Mat_B(e_j) est le j-ème vecteur de la base canonique » | L16:p3 | colonne des coordonnées de e_j, 1 en position j
FIGURE | exemples/VIII.tex | R816 | VIII.B.3 Isomorphismes et matrices inversibles | après « aucun point en dehors de l'axe (Ox) n'est dans l'image » | L7:p11 | points de même abscisse projetés sur le même point

## Partie conversion_L1

# Conversion L1 (ev 1.pdf)

Figures :
- [FIGURE p.2 : pastille décorative portant le numéro de chapitre « 21 »] (ornement, sans contenu mathématique ; les crochets d'encadrement des exemples et les pastilles « Exo » en marge ne sont pas comptés comme figures, les renvois sont transcrits [Exo 21.x])

Passages illisibles : aucun. Les en-têtes courants et numéros de page imprimés ne sont pas recopiés (pages 2 à 23).

Incohérences :
ERREUR | — | — | L1 p.17 | « Pour une famille de plus de trois vecteurs, le fait que les vecteurs soient deux à deux non colinéaires n'implique pas que la famille soit libre. » | « de trois vecteurs ou plus » | l'exemple 48 qui suit illustre avec exactement trois vecteurs

Incomplet : le sommaire (p.1) annonce des « Exercices » page 770, absents du PDF (il s'arrête à la page imprimée 769).

## Partie conversion_L10

# Conversion L10 (appli..pdf, 24 pages)

Pages relues en image : 2 à 24 (formules abîmées à l'extraction) ; page 1 vue en planche. Aucune page illisible.

## Figures
- [FIGURE p.2] pastille décorative au numéro de chapitre « 23 »
- [FIGURE p.4] pictogramme de livre en marge (renvoi « 1084 »)
- [FIGURE p.9] projection sur F1 parallèlement à F2
- [FIGURE p.11] symétrie par rapport à F1 parallèlement à F2

## Erreurs de la source (recopiées telles quelles)
ERREUR | R1 | — | L10 p.3 (Ex. 3) | « ∀x ∈ E u(x) = λx » | « ∀x ∈ K » | u est définie de K dans K
ERREUR | R1 | — | L10 p.9 (Définition 3) | « est appelée homothétie » | « est appelé homothétie » | accord avec « L'endomorphisme »
ERREUR | R1 | — | L10 p.11 (Remarques, Symétries) | « symétrie par rapport F1 » | « symétrie par rapport à F1 » | formulation de la Définition 6
ERREUR | R1 | — | L10 p.15 (Ex. 29) | « étant donné deux F1 et F2 deux sous-espaces » | « étant donné F1 et F2 deux sous-espaces » | « deux » répété
ERREUR | R1 | — | L10 p.15 (Ex. 29) | « La proposition précédente » | « Le théorème précédent » | renvoie au Théorème 23
ERREUR | R1 | — | L10 p.14 (Ex. 27) | « de la proposition précédente » | « du corollaire précédent » | résultat utilisé : Corollaire 21
ERREUR | R1 | — | L10 p.18 (Proposition 28, principe) | « un élément a de F » | « un élément a de F_b » | suite : F_b = a + Ker u
ERREUR | R1 | — | L10 p.19 (Ex. 38 et 40) | « le théorème précédent » | « la proposition précédente » | renvoie à la Proposition 28

## Partie conversion_L11

# Signalements de conversion : L11 (appli 5.pdf, 23 pages)

Pages illisibles : aucune. Texte recopié tel quel, rien n'a été corrigé.

## Figures
- L11 p.3 : isomorphisme entre ℝ³ et ℝ₂[X] (deux repères)
- L11 p.10 : trois schémas ensemblistes E, Im f, F (cas général, injectif, surjectif)
- L11 p.17 : projection sur F parallèlement à G
- L11 p.17 : symétrie par rapport à F parallèlement à G
- L11 p.18 : projecteur τ sur ℝ₂[X] de direction X³ℝ[X]
- L11 p.19 : transposition comme symétrie (𝒮ₙ, 𝒜ₙ)
- L11 p.19 : lien projecteur/symétrie (p, p′, s)
- L11 p.21 : hyperplan H = Ker φ et droite Vect(v)

## Erreurs et incohérences de la source
ERREUR | - | - | L11 p.1 | démonstration « L(E) en dimension 1 » : « f(e) = λe » écrit avant « soit f ∈ L(E) » | introduire f d'abord | ordre des phrases
ERREUR | - | - | L11 p.1 | « (λx + x′ − (2λy + 2y′) » | « (λx + x′) − (2λy + 2y′) » | application (x, x+y, x−2y) ; parenthèse non fermée
ERREUR | - | - | L11 p.5 | « le plus petit entier p pour laquelle » | « pour lequel » | accord
ERREUR | - | - | L11 p.9 | (ii) « injective sur E si seulement si » | « si et seulement si » | (i) et (iii)
ERREUR | - | - | L11 p.10 | base de Fᵖ écrite avec f₁, …, f_p | f₁, …, f_n | base (f₁,…,f_n) de F, j ∈ ⟦1,n⟧
ERREUR | - | - | L11 p.10 | « envoie e₁,…,e_p (sauf e_i) sur 0_E » | « sur 0_F » | application de E dans F
ERREUR | - | - | L11 p.12 | « L₃ ← L₃ − L₁ » avec ligne obtenue (0, 1, −2) | « L₃ ← L₁ − L₃ » | L₃ − L₁ donne (0, −1, 2)
ERREUR | - | - | L11 p.12 | « Im (f^i)|Ker f^{i+j} ⊂ Im f^j » | « ⊂ Ker f^j » | phrase précédente : y ∈ Ker f^j
ERREUR | - | - | L11 p.15 | « B une matrice de M_{n,r}(ℝ) » | « M_{n,r}(𝕂) » | A ∈ M_{n,p}(𝕂)
ERREUR | - | - | L11 p.18 | « constitué des ceux » | « de ceux » | grammaire
ERREUR | - | - | L11 p.20 | « (U₁P₁)(f) ∈ Ker P₂(f) » | « (U₁P₁)(f)(x) ∈ Ker P₂(f) » | parallèle avec (U₂P₂)(f)(x)
ERREUR | - | - | L11 p.21 | exemple sur 𝕂ⁿ : « base canonique de ℝⁿ », « (x₁,…,x_n) ∈ ℝⁿ » | 𝕂ⁿ | φ forme linéaire de 𝕂ⁿ
ERREUR | - | - | L11 p.21 | « forme linéaire nulle x ⟼ 0_E » | « x ⟼ 0 » (0 de 𝕂) | une forme linéaire est à valeurs dans 𝕂
ERREUR | - | - | L11 p.23 | « pour tous λ₁,…,λ_n » | « λ₀,…,λ_n » | la somme commence à λ₀
ERREUR | - | - | L11 p.23 | « pour tous i, j ∈ ⟦1,n⟧ » | « ⟦0,n⟧ » | bases indexées de 0 à n

## Partie conversion_L12

# Conversion L12

PDF scanné (9 pages sans texte, pas d'OCR) : les 9 pages ont été transcrites à partir des images. Aucune page illisible.

## Figures
- L12 p.4 : triangle « Équation vectorielle / Équation matricielle / Système d'équations linéaires »
- L12 p.4 : schéma de M_E(a_1,…,a_p), colonnes a_j et lignes e_i fléchées
- L12 p.6 : schéma de M_{E,F}(f), colonnes f(e_j) et lignes f_i fléchées

## Erreurs et incohérences de la source (recopiées telles quelles)
ERREUR | - | - | L12 p.1 | Prop. 19.1 : « tout vecteur x de E_n » | « de E » | l'espace est nommé E dans l'énoncé
ERREUR | - | - | L12 p.1 | M_{E,F}(a) = M_F(a(e_1), …, a(e_n)) | a(e_p) au lieu de a(e_n) | base (e_1,…,e_p)
ERREUR | - | - | L12 p.3 | Im A engendrée par a_1, a_2, …, a_n | a_1, …, a_p | A a p colonnes (th. 19.11)
ERREUR | - | - | L12 p.5 | a ∈ K(E_p,F_n) | a ∈ L(E_p,F_n) | méthode 19.3
ERREUR | - | - | L12 p.6 | « la puissance n-ième A » | « la puissance n-ième de A » | mot manquant
ERREUR | - | - | L12 p.6 | second membre : Rot_θ(i) = −sin θ i + cos θ j | Rot_θ(j) | seconde colonne de R_θ
ERREUR | - | - | L12 p.7 | P(X) = aX²+bX+X | aX²+bX+c | formule de f^{-1} qui suit
ERREUR | - | - | L12 p.7 | M^{-1} × colonne (a,b,c) | colonne (c,b,a) | base (P_0,P_1,P_2) de la p.6
ERREUR | - | - | L12 p.7 | f^{-1}(aX²+bX+c) sans facteur 1/3 | ajouter 1/3 devant le second membre | M^{-1} = (1/3)(…)
ERREUR | - | - | L12 p.7 | « endomorphisme canoniquement associée » | « associé » | accord
ERREUR | - | - | L12 p.8 | Rg(A) = dim Vect(a_1, …, a_n) | a_p | famille de p vecteurs
ERREUR | - | - | L12 p.9 | méthode 19.7 : « base E de E_p » | base de E_n | famille de vecteurs de E_n

## Partie conversion_L13

# Conversion L13 (matrices dappli ..pdf, 27 pages)

Aucune page illisible. Pages 2 à 27 relues en image et retranscrites (formules abîmées à l'extraction) ; page 1 (sommaire) gardée. Les numéros « page 9xx » cités dans le texte sont ceux du livre ; PDF p. N = livre p. 942+N à partir de la p. 3.

## Figures
- [p.2] pastille décorative avec le numéro de chapitre « 25 » (rien à extraire).
- [p.15] schéma par blocs de J_r^(n,p), avec accolades r, n−r, p−r.

## Erreurs et incohérences de la source (recopiées telles quelles)
ERREUR | - | - | L13 p.25 (Démonstration de la prop. 22) | « Le sous-espace H = Vect(e_{r+1},…,e_p) étant un supplémentaire de Ker u » | H = Vect(e_1,…,e_r) | (e_{r+1},…,e_p) est une base de Ker u et f_i = u(e_i) pour i ≤ r
ERREUR | - | - | L13 p.24 (Démonstration de la prop. 11) | « L'isomorphisme φ : K^p → M_{p,1}(K) » | φ : E → M_{p,1}(K) | φ(x) = Mat_{B_E}(x), avec x ∈ E
ERREUR | - | - | L13 p.22 (Proposition 33) | « une forme linéaire sur E » | une forme linéaire sur L(E) | tr : L(E) → K
ERREUR | - | - | L13 p.21 (Ex. 25) | « supplémentaires dans E » | supplémentaires dans K^n | p ∈ L(K^n)
ERREUR | - | - | L13 p.9 (Démonstration de la prop. 9) | « l'endomorphisme canoniquement associé à A » | l'application linéaire canoniquement associée à A | A ∈ M_{n,p}(K)
ERREUR | - | - | L13 p.8 (Remarque après les notations) | « X ∈ R^p » | X ∈ K^p | définition 6 sur K
ERREUR | - | - | L13 p.10 (Reformulation) | « (ce qui revient à Ker A = {0}, puisque … par linéarité. » | fermer la parenthèse après « linéarité » | parenthèse ouverte non fermée
ERREUR | - | - | L13 p.17 (Démonstration du cor. 24) | « de la page 954 page 954 » | de la page 954 | répétition
ERREUR | - | - | L13 p.13 (Notation, déf. 7) | « P_{B→B'} » avec B en italique simple | P_{𝓑→𝓑'} | notation calligraphique partout ailleurs
ERREUR | - | - | L13 p.14 (Remarques) | « Soit A ∈ GL_n(K) et B est une base de E » | et B une base de E | grammaire
ERREUR | - | - | L13 p.20 (Démonstration de la prop. 29) | « la base de E tel que » | la base de E telle que | accord

## Partie conversion_L14

# Signalements de conversion L14

## Pages
- Relues en image : p. 2 à 23 (formules abîmées à l'extraction). Illisibles : aucune.

## Figures
- [FIGURE p.2] pastille décorative portant le numéro de chapitre 24 (rien à extraire).

## Erreurs et incohérences de la source (recopiées telles quelles)
ERREUR | - | - | L14 p.9 | démonstration de la proposition 10 : « l'endomorphisme canoniquement associé à A » | « l'application linéaire canoniquement associée à A » | A est dans M_{n,p}(K), pas forcément carrée
ERREUR | - | - | L14 p.8 | « Un vecteur X ∈ IR^p appartient à Ker A » | X ∈ K^p | A est dans M_{n,p}(K)
ERREUR | - | - | L14 p.18 | ex. 21 : « supplémentaires dans E » | « supplémentaires dans K^n » | la décomposition écrite ensuite est celle de K^n
ERREUR | - | - | L14 p.22 | « dim Vect(u(e_1),…,u(e_j)) » | dim Vect(u(e_1),…,u(e_p)) | le second membre porte sur C_1,…,C_p
ERREUR | - | - | L14 p.22 | isomorphisme noté ψ puis Ψ | une seule notation | même application

## Autres
- La proposition 19 (p.13) est énoncée sans démonstration : la source la dit « hors-programme » et renvoie à l'exercice 24.16 (p. 866 du livre), absent du PDF.
- Les exercices (à partir de la p. 864 du livre) ne sont pas dans le PDF ; les pastilles « Exo 24.x » en marge y renvoient.

## Partie conversion_L15

# Conversion L15 (matrices dappli 3 .pdf)
- Plus de la moitié des pages douteuses (24/24) : polices mathématiques mal extraites (le script n'en signalait aucune) ; toutes retranscrites d'après l'image.
- Figures : aucune (seulement des pictogrammes décoratifs : liens « Vidéo » p.1, filet en zigzag des mini-exercices).
- Pages illisibles : aucune.

## Partie conversion_L16

# Conversion L16 (matrices dappli 4.pdf, 12 pages)

Pages relues en image : 1 à 12 (formules et matrices abîmées par l'extraction). Aucune page illisible.

## Figures (non reproduites)
- p.1 : annotations de la matrice Mat_{B,C}(u) (flèches u(e_j), f_i, colonne j encadrée)
- p.3 : note en marge sur Mat_B(e_j), flèche « position j »
- p.5 : repère avec les vecteurs i, j, u_θ, v_θ
- p.6 : diagramme commutatif du changement de bases

## Erreurs de la source (recopiées telles quelles)
ERREUR | L16 | - | L16 p.3 | Ker(ω − Id) … par rapport auquel ω est une symétrie | Ker(f − Id) … f est une symétrie | l'énoncé et la suite de la preuve nomment l'endomorphisme f
ERREUR | L16 | - | L16 p.6 | B = (e_i)_{1≤j≤p} | B = (e_j)_{1≤j≤p} | l'indice muet est j, repris ensuite (e_j)
ERREUR | L16 | - | L16 p.11 | sp(u) = {λ_1, …, λ_,} | sp(u) = {λ_1, …, λ_n} | la fin de la preuve écrit {λ_1, …, λ_n}

## Partie conversion_L2

# Signalements de conversion : L2 (ev ..pdf)

## Pages illisibles
Aucune.

## Figures
- L2 p.2 : pastille décorative portant le numéro de chapitre « 22 ».
- L2 p.8 : droites F et G sécantes, vecteurs x, y et x+y (réunion de deux sous-espaces).
- L2 p.24 : droite affine passant par a et x, et sa direction F passant par O.
- L2 p.25 : droite parallèle à un plan (intersection vide).
- L2 p.25 : droite contenue dans un plan (point a).
- L2 p.25 : droite traversant un plan en un point a.

## Erreurs ou incohérences de la source (recopiées telles quelles)
ERREUR | — | — | L2 p.15 | « appartiennent à bien à E » | « appartiennent bien à E » | mot « à » en trop dans la phrase « Attention »
ERREUR | — | — | L2 p.17 | x3 = (1, 0 − 1) (Ex. 47) | x3 = (1, 0, −1) | vecteurs de K^3 et relation x1+x2+x3=0
ERREUR | — | — | L2 p.19 | « Pour une famille de plus de trois vecteurs » | « Pour une famille d'au moins trois vecteurs » | l'Ex. 51 qui suit porte sur exactement trois vecteurs

## Remarques
- Pastilles de marge « Exo 22.n » notées [Exo 22.n] ; les énoncés de ces exercices ne figurent pas dans les 29 pages.

## Partie conversion_L3

# Conversion L3 (ev appli 2 .pdf)

PDF entièrement en images (13 pages sans texte, pas d'OCR) : toutes les pages transcrites depuis l'image. Aucune page illisible.

## Figures
- L3 p.2 : supplémentaires, plan F et droite G, décomposition x = x_F + x_G.
- L3 p.5 : projection p(x) et symétrie s(x) par rapport à F parallèlement à G.

## Erreurs de la source (recopiées telles quelles)
ERREUR | — | — | L3 p.1 | $\mathcal{A}_n(K)$ | $\mathcal{A}_n(\mathbb{K})$ | $\mathcal{S}_n(\mathbb{K})$ sur la même ligne
ERREUR | — | — | L3 p.8 | fonction nulle $f:x\to0$ | $f:x\mapsto0$ | notation $x\mapsto$ utilisée plus bas
ERREUR | — | — | L3 p.9 | 2e ligne du calcul : $(3\lambda x_1+\lambda x_2-\lambda x_3)+(3\mu y_1+\mu y_2-\mu y_3)$ | ajouter la 2e composante (couple) | 1re et 3e lignes à deux composantes
ERREUR | — | — | L3 p.11 | $(E_0)\iff$ système de second membre $(y_1,y_2)$ | $(E)$ | équation $(E)$ définie p.10
ERREUR | — | — | L3 p.13 | « de $P(X)$ par $Q(X))$ est nul » | parenthèse en trop | —
ERREUR | — | — | L3 p.1, 3, 4, 5, 6, 11, 12, 13 | « composition externe noté », « un base », « on dit qu'un endomorphisme … est appelé », « Soit E est un », « les ensembles suivant », « une sous-espace », « stablilité », « isomorphime », « homothétie et simple », « sclaire », « éléments caractéristique », « le projection », « Im f est formé » | coquilles de langue | —

## Partie conversion_L4

# Conversion L4 (dim finie 1.pdf)

## Figures
- [FIGURE p.2] : pastille décorative portant le numéro de chapitre « 23 » (aucune figure mathématique dans le PDF).

## Pages illisibles
Aucune.

## Erreurs et incohérences des sources (recopiées telles quelles)
ERREUR | R1 | - | L4 p.15 | « il suffit de montrer que tout vecteur G appartient à Vect(A) » | « tout vecteur de G » | la phrase suivante prend « Soit x ∈ G »
ERREUR | R2 | - | L4 p.13 | Polynômes de Lagrange : les x_i ne sont pas introduits dans l'énoncé | ajouter « soit x_1, …, x_n des éléments de K deux à deux distincts » | la preuve utilise « n racines distinctes »
ERREUR | R3 | - | L4 p.16 | « B = (f1 . . . , fp , g1 , . . . , gq) » | « (f1, . . . , fp, g1, . . . , gq) » | virgule manquante après f1

## Partie conversion_L5

# Signalements de conversion : L5 (dim finie . .pdf)

- Pages : 24. Pages illisibles : aucune.
- Figures : aucune.

ERREUR | — | — | L5 p.9 (démonstration de la prop. 15) | B = (e1, , …, ep, ep+1, …, en) | B = (e1, …, ep, ep+1, …, en) | double virgule
ERREUR | — | — | L5 p.19 (démonstration de la prop. 1) | « tout vecteur G appartient à Vect(A) » | « tout vecteur de G appartient à Vect(A) » | la phrase suivante : « Soit x ∈ G »

## Partie conversion_L6

# Conversion L6 (dim finie 2 .pdf)

12 pages, scan sans texte : toutes transcrites à partir de l'image (p. 1-12). Pages illisibles : aucune. Figures : aucune (le bandeau latéral « Méthodes » est décoratif).

## Erreurs et incohérences de la source (recopiées telles quelles)
ERREUR | - | - | L6 p.4 | 2e ligne du système : $a_{2,1}x_1+a_{1,2}x_2+\dots+a_{1,p}x_p$ | $a_{2,1}x_1+a_{2,2}x_2+\dots+a_{2,p}x_p$ | notation $a_{i,j}$ et dernière ligne $a_{n,2}, a_{n,p}$
ERREUR | - | - | L6 p.8 | « $E$ est une intersection $\dim(E_1\cap E_2)=\dim E_1+\dim E_2-\dim(E_1\cap E_2)$ » | « $E$ est une somme : $\dim(E_1+E_2)=\dim E_1+\dim E_2-\dim(E_1\cap E_2)$ » | formule de Grassmann (Proposition 18.8, p.2)
ERREUR | - | - | L6 p.9 | « famille génératrice de $F$ » ; « base de $F$ » | $H$ au lieu de $F$ | l'exemple définit $H=\mathrm{Vect}(u_1,u_2)$
ERREUR | - | - | L6 p.11 | « Spot $(P,Q)\in E^2$ » | « Soit » | coquille
ERREUR | - | - | L6 p.1 | « est un base » (théorème 18.1) | « est une base » | coquille
ERREUR | - | - | L6 p.5-6 | titres des méthodes 18.1, 18.2, 18.3 : « est une famille est libre / génératrice / une base » | « est une famille libre / génératrice / une base » | coquille

## Partie conversion_L7

# Signalements : conversion L7 (pages 1-40)

Toutes les pages 1-40 ont été relues et retranscrites à partir de l'image (l'extraction texte abîmait les formules). Aucune page illisible. En-têtes courants non recopiés.

## Erreurs et incohérences de la source (recopiées telles quelles)
- ERREUR | Rn | (à attribuer) | L7 p.13 | Exemple 7 : « Mat(f) = (1/2, √3/2 ; √3/2, −1/2) » | Mat(f∘g) | la phrase précédente annonce « la matrice de f∘g »
- ERREUR | Rn | (à attribuer) | L7 p.31 | « Il n’y rien à prouver » | Il n’y a rien à prouver | faute de frappe
- ERREUR | Rn | (à attribuer) | L7 p.33 | figure : « K = Vect(u) » | Ku = Vect(u) | exemple 20 : la droite Vect(u) est notée Ku
- ERREUR | Rn | (à attribuer) | L7 p.37 | « F et G sont des un sous-espaces vectoriels » | des sous-espaces vectoriels | faute de frappe

## Figures (non reproduites)
- [FIGURE p.1 : deux repères de l'espace ; à gauche le point $(x_1,x_2,x_3)$, à droite le vecteur d'origine O et d'extrémité ce point]
- [FIGURE p.2 : dans le plan, les vecteurs $u$, $v$, $u+v$ (parallélogramme), $\lambda\cdot u$ et $-u$]
- [FIGURE p.3 : parallélogramme illustrant $u+v=v+u$]
- [FIGURE p.6 : réflexion par rapport à $(Oy)$ : les points $(x,y)$ et $(-x,y)$]
- [FIGURE p.6 : réflexion par rapport à $(Ox)$ : les points $(x,y)$ et $(x,-y)$]
- [FIGURE p.6 : réflexion par rapport à la droite $(y=x)$ : les points $(x,y)$ et $(y,x)$]
- [FIGURE p.7 : homothétie : les points $(x,y)$ et $(\lambda x,\lambda y)$ alignés avec O]
- [FIGURE p.7 : rotation d'angle $\theta$ : point $(x,y)$ à distance $r$ de O, faisant l'angle $\alpha$ avec l'horizontale, et son image $(x',y')$]
- [FIGURE p.8 : projection orthogonale du point $(x,y)$ sur l'axe $(Ox)$, image $(x,0)$]
- [FIGURE p.9 : repère de l'espace, projection orthogonale du point $(x,y,z)$ sur le plan $(Oxy)$, image $(x,y,0)$]
- [FIGURE p.10 : les points $X$, $f(X)$, $g(X)$, $f\circ g(X)$, $g\circ f(X)$, la droite $(y=x)$ et les angles $\pi/3$]
- [FIGURE p.11 : plusieurs points $(x,y)$ de même abscisse projetés sur le même point $(x,0)$]
- [FIGURE p.16 : dans le plan, les vecteurs $u$, $v$, $u+v$, $\lambda\cdot u$, $-u$ et $0$]
- [FIGURE p.17 : un plan passant par l'origine $0$]
- [FIGURE p.23 : la droite $F$ d'équation $x+y=0$ dans le plan]
- [FIGURE p.23 : les trois ensembles $F_1$ (droite ne passant pas par 0), $F_2$ (réunion des deux axes), $F_3$ (quart de plan)]
- [FIGURE p.27 : deux plans $F$ et $G$ se coupant suivant la droite $\mathcal{D}$]
- [FIGURE p.28 : les axes $F$ et $G$, les vecteurs $(0,1)$, $(1,0)$ et leur somme $(1,1)$]
- [FIGURE p.28 : deux droites $F$ et $G$ et le plan $F+G$]
- [FIGURE p.29 : les droites $F$ (axe des $x$) et $G$ (axe des $y$) et le plan $F+G$]
- [FIGURE p.30 : les deux plans $F$ et $G$ dans $\mathbb{R}^3$]
- [FIGURE p.31 : les droites $F$, $G$ et $G'$ dans le plan]
- [FIGURE p.31 : le plan $F$ et la droite $G$ qui le traverse en 0]
- [FIGURE p.33 : la droite $\mathrm{Vect}(u)$ (étiquetée « $\mathbb{K}=\mathrm{Vect}(u)$ ») et le plan $\mathrm{Vect}(u,v)$]
- [FIGURE p.37 : symétrie centrale $f(u)=-u$ et homothétie $f_\lambda(u)=\lambda\cdot u$]
- [FIGURE p.37 : projection sur $F$ parallèlement à $G$ : $u=v+w$, $v=p(u)$]
- [FIGURE p.38 : projection du point $(x,y,z)$ sur le plan $F$ parallèlement à la droite $G$]

# Signalements : conversion L7 (suite, pages 41-67)

Toutes les pages 41-67 ont été relues et retranscrites à partir de l'image. Aucune page illisible ; la page 64 est blanche dans la source. En-têtes courants non recopiés.

## Erreurs et incohérences de la source (recopiées telles quelles)
- ERREUR | Rn | (à attribuer) | L7 p.49 | « toute famille inclue dans une famille libre » | incluse | faute d'orthographe
- ERREUR | Rn | (à attribuer) | L7 p.55 | « est construite partir de » | est construite à partir de | mot manquant
- ERREUR | Rn | (à attribuer) | L7 p.59 | « alors elle vraie au rang n » | alors elle est vraie au rang n | mot manquant
- ERREUR | Rn | (à attribuer) | L7 p.60 | « étant lui même » | lui-même | trait d'union manquant
- ERREUR | Rn | (à attribuer) | L7 p.67 | « il suffit de montrer v1 est combinaison linéaire » | montrer que v1 est | mot manquant
- ERREUR | Rn | (à attribuer) | L7 p.67 | « l’opération C_i ← C_i + Σ_{i≠j} λ_j C_j » | somme sur j ≠ i | l'indice de sommation est j

## Remarque
- p.59 : la source qualifie elle-même la démonstration du lemme 1 de « hors-programme » (à confronter aux programmes officiels).

## Figures (non reproduites)
- [FIGURE p.41 : projection sur $F$ parallèlement à $G$ : droites $F$ et $G$, vecteur $u$ décomposé en $w$ sur $G$ et $v=p(u)$ sur $F$]
- [FIGURE p.48 : une droite passant par $0$ portant les deux vecteurs colinéaires $v_1$ et $v_2$]
- [FIGURE p.48 : repère $(e_1,e_2,e_3)$ de l'espace et trois vecteurs coplanaires $v_1$, $v_2$, $v_3$]
- [FIGURE p.51 : décomposition $v=\lambda_1v_1+\lambda_2v_2$ d'un vecteur du plan suivant $v_1$, $v_2$ (parallélogramme)]
- [FIGURE p.52 : dans le plan, $v=\lambda_1v_1+\lambda_2v_2$ décomposé sur $(v_1,v_2)$ et sur la base canonique $(e_1,e_2)$]
- [FIGURE p.52 : les trois vecteurs $e_1$, $e_2$, $e_3$ de la base canonique de l'espace]

## Partie conversion_L8

# Conversion L8 (ev dim finie 4.pdf)

Pages illisibles : aucune. Les 15 pages ont été relues en image (symboles mathématiques abîmés à l'extraction).

## Figures
- [FIGURE p.11] plan contenant deux vecteurs u, v non colinéaires (famille libre)
- [FIGURE p.11] droite portant u et v colinéaires (famille liée)
- [FIGURE p.11] plan contenant u, v, et w hors du plan (famille libre ; origine notée O)
- [FIGURE p.11] u, v, w coplanaires (famille liée)

## Erreurs et incohérences (recopiées telles quelles)
ERREUR | - | - | L8 p.2 | Notation Vect(X_i)_{i∈I} | Vect(x_i)_{i∈I} | la ligne suivante écrit Vect(x_i)
ERREUR | - | - | L8 p.3 | « d) Sous-espaces et dimension finie » avec « finie » barré ; « dimension fini » | « dimension finie » | reste du tableau
ERREUR | - | - | L8 p.4 | « B est une base de F » | « 𝓑 est une base de F » | la famille est nommée 𝓑
ERREUR | - | - | L8 p.5 | rg(F) = n | rg(𝓕) = n | la famille est nommée 𝓕
ERREUR | - | - | L8 p.6 | « des applications 'un ensemble » | « des applications d'un ensemble » | coquille
ERREUR | - | - | L8 p.7 | ∀(λ;µ) ∈ F² | ∀(λ;µ) ∈ K² | théorème « Méthode 1 » même page : K²
ERREUR | - | - | L8 p.10 | « Défnition » | « Définition » | coquille
ERREUR | - | - | L8 p.10-11 | (a;b) ∈ ℝ² | (a;b) ∈ K² | E est un K-espace vectoriel (sauf si l'on reste dans le cas géométrique réel)
ERREUR | - | - | L8 p.11 | (u ; v : w) | (u ; v ; w) | coquille
ERREUR | - | - | L8 p.11 | « Base d'une famille » (titre) | « Base d'un espace vectoriel » | la définition porte sur une base de E
ERREUR | - | - | L8 p.11 | base canonique de K[X] est (1 ; X ; .. ; Xⁿ) | base canonique de K_n[X] | la famille s'arrête à Xⁿ ; p.3 cite K_n[X]
ERREUR | - | - | L8 p.12 | 𝓛 ⊂ 𝓑 ⊂ 𝒢 | 𝓛 ⊂ 𝓑 ⊂ 𝓛 ∪ 𝒢 | la phrase précédente : 𝓛 complétée par des vecteurs de 𝒢
ERREUR | - | - | L8 p.14 | a_{i,i} ≠ 0 pour tout i ∈ ⟦1;n⟧ | i ∈ ⟦1;p⟧ | la page indique n ≥ p
ERREUR | - | - | L8 p.15 | (u1 ; … up) | (u1 ; … ; up) | coquille

## Partie conversion_L9

# Signalements de conversion : L9 (appli 1.pdf)

## Relecture
- 23 pages. Pages 2 à 23 relues en image (formules abîmées par l'extraction : ↦, ′, ≠, grandes parenthèses, sommes). Page 1 (table des matières) : extraction conservée.
- Aucune page illisible. Retours à la ligne et mise en page des applications (schémas « départ → arrivée, x ↦ image ») transcrits en ligne.

## Figures
- p.2 : pastille ronde décorative portant le numéro de chapitre 22.
- p.5 : pictogramme de livre en marge de l'Ex. 12, surmonté du numéro 934.
- p.11 : schéma de la projection sur F1 parallèlement à F2.
- p.13 : schéma de la symétrie par rapport à F1 parallèlement à F2.

## Erreurs et incohérences de la source (recopiées telles quelles)
ERREUR | - | - | L9 p.4 (Ex. 3) | « ∀x ∈ E u(x) = λx » | ∀x ∈ K | u est une application de K dans K
ERREUR | - | - | L9 p.8 (Prop. 10) | « est un endomorphisme E » | est un endomorphisme de E | second point de la même proposition
ERREUR | - | - | L9 p.10 (Déf. 4) | « L'endomorphisme λ Id_E est appelée » | est appelé | accord
ERREUR | - | - | L9 p.17 (Ex. 31) | « La proposition précédente » | Le théorème précédent | renvoie au Théorème 27
ERREUR | - | - | L9 p.18-19 (Ex. 32, 34, 35) | « le théorème précédent » | la proposition précédente | renvoie à la Proposition 28
ERREUR | - | - | L9 p.18 (Ex. 32) | « solutions de (⋆) » | solutions de (∗) | l'équation est numérotée (∗)

## Partie lecteur

# Signalements du lecteur

## Erreurs des sources

ERREUR | R60 | corps/I.tex | L2:p5 | somme indexée par i dans J de λ_j a_j | somme indexée par j dans J | indice j utilisé dans le terme
ERREUR | R66 | corps/II.tex | L8:p7 | pour tout (lambda ; mu) dans F², lambda u + mu v dans F | pour tout (lambda ; mu) dans K² | les scalaires sont dans K partout ailleurs (même page, théorème Méthode 1)
ERREUR | R138 | corps/II.tex | L8:p8 | Vect(u), avec u quelconque dans E, est une droite vectorielle de E (et Vect(u ; v) un plan) | ajouter u non nul (et u, v non colinéaires pour le plan) | définitions de droite et de plan vectoriels, même page
ERREUR | R140 | corps/II.tex | L7:p33 | figure : étiquette « K = Vect(u) » | « Ku = Vect(u) » | notation Ku définie dans le même exemple
ERREUR | R215 | exemples/III.tex | L2:p17 | x3 = (1, 0-1) | x3 = (1, 0, -1) | L1:p16, exemple 44
ERREUR | R231 | corps/III.tex | L1:p17,L2:p19 | « Pour une famille de plus de trois vecteurs » | « Pour une famille d'au moins trois vecteurs » | l'exemple qui suit a exactement trois vecteurs
ERREUR | R270 | exemples/III.tex | L8:p11 | La base canonique de K[X] est (1 ; X ; .. ; X^n) | base canonique de K_n[X] | famille arrêtée à X^n ; L1:p19 et L8:p13 (dim K_n[X] = n + 1)
ERREUR | R288 | corps/IV.tex | L8:p12 | on peut trouver une base B telle que L ⊂ B ⊂ G | L ⊂ B ⊂ L ∪ G | l'énoncé juste au-dessus complète L par des vecteurs de G, L n'étant pas incluse dans G
ERREUR | R312 | exemples/IV.tex | L8:p13 | dim C = 1 (dans une liste sur R et K) | préciser : dim C = 1 sur C, dim C = 2 sur R | L4:p4, exemple 8
ERREUR | R321 | methodes/IV.tex | L6:p8 | « E est une intersection » : dim(E1 ∩ E2) = dim E1 + dim E2 − dim(E1 ∩ E2) | « E est une somme » : dim(E1 + E2) = dim E1 + dim E2 − dim(E1 ∩ E2) | formule de Grassmann, L6:p2
ERREUR | R372 | exemples/IV.tex | L6:p9 | « génératrice de F », « base de F » | « génératrice de H », « base de H » | le sous-espace de l'exemple est noté H
ERREUR | R397 | exemples/V.tex | L3:p9 | deuxième ligne du calcul : une seule composante (3λx1 + λx2 − λx3) + (3μy1 + μy2 − μy3) | écrire aussi la seconde composante (λx1 + λx2 + λx3) + (μy1 + μy2 + μy3) | f est à valeurs dans R² (lignes voisines)
ERREUR | R410 | exemples/V.tex | L11:p2 | « linéaire de D(I, R) dans R^R » | « linéaire de D(I, R) dans R^I » | les fonctions sont définies sur l'intervalle I
ERREUR | R414 | exemples/V.tex | L9:p4 | « ∀x ∈ E u(x) = λx » dans l'exemple des applications linéaires de K dans K | « ∀x ∈ K u(x) = λx » | l'exemple prend u ∈ L(K)
ERREUR | R414 | exemples/V.tex | L10:p3 | « ∀x ∈ E u(x) = λx » | « ∀x ∈ K u(x) = λx » | l'exemple prend u ∈ L(K)
ERREUR | R420 | exemples/V.tex | L11:p1 | « (λx + x' − (2λy + 2y') » | « (λx + x') − (2λy + 2y') » | parenthèse non refermée dans l'égalité
ERREUR | R450 | exemples/V.tex | L3:p11 | le système est noté (E0) | le noter (E) | l'équation f(x) = y est notée (E) à la page 10
ERREUR | R451 | exemples/V.tex | L7:p40 | « On peut prendre par exemple x = -x'/2, y' = y, z = 0 » | « x = -x'/2, y = y', z = 0 » | f(-x'/2, y', 0) = (x', y')
ERREUR | R482 | corps/V.tex | L11:p5 | « Le plus petit entier p pour laquelle » | « Le plus petit entier p ≥ 1 pour lequel » | p est pris dans N* dans la définition
ERREUR | R483 | corps/V.tex | L9:p8 | « est un endomorphisme E » | « est un endomorphisme de E » | deuxième point de la même proposition
ERREUR | R502 | corps/V.tex | L9:p10 | « L'endomorphisme λ Id_E est appelée homothétie » | « est appelé homothétie » | accord avec « L'endomorphisme »
ERREUR | R502 | corps/V.tex | L10:p9 | « est appelée homothétie » | « est appelé homothétie » | accord avec « L'endomorphisme »
ERREUR | R509 | exemples/V.tex | L11:p1 | « f(e) = λe pour un certain λ. À présent, soit f ∈ L(E). » | « Soit f ∈ L(E). f(e) = λe pour un certain λ. » | f est utilisée avant d'être introduite
ERREUR | R556 | corps/V.tex | L11:p19 | « donc P(f) est aussi » | « donc P(f) aussi » | mot en trop
ERREUR | R558 | preuves/V.tex | L11:p20 | « (U1P1)(f) ∈ Ker P2(f) » | « (U1P1)(f)(x) ∈ Ker P2(f) » | l'élément est un vecteur de E, comme dans la phrase qui précède
ERREUR | R563 | preuves/V.tex | L15:p7 | « (λx + μy) = f(…) » | « f(λx + μy) = f(…) » | suite du calcul : « = λf(x) + μf(y) »
ERREUR | R586 | exemples/V.tex | L10:p15 | « étant donné deux F1 et F2 deux sous-espaces vectoriels » | « étant donné F1 et F2 deux sous-espaces vectoriels » | mot en trop (L9:p17)
ERREUR | R608 | corps/V.tex | L11:p22 | « En géométrie analytique plane, le plan d'équation x + y + 2z = 0 » | « En géométrie analytique dans l'espace, … » | équations à trois inconnues
ERREUR | R611 | corps/V.tex | L11:p21 | « la forme linéaire nulle x ↦ 0_E » | « x ↦ 0 » | une forme linéaire est à valeurs dans 𝕂
ERREUR | R625 | preuves/VI.tex | L11:p13 | « rg(ψ_{Im f}) » | « rg(ψ restreinte à Im f) » | restriction de ψ à Im f utilisée juste avant
ERREUR | R636 | exemples/VI.tex | L11:p12 | opération « L3 ← L3 − L1 » | « L3 ← L1 − L3 » | la troisième ligne obtenue est (0, 1, −2)
ERREUR | R638 | exemples/VI.tex | L11:p12 | « Im (f^i) restreint : Ker f^{i+j} ⊂ Im f^j » | « ⊂ Ker f^j » | la phrase précédente montre y ∈ Ker f^j et la conclusion utilise dim Ker f^j
ERREUR | R642 | corps/VI.tex | L11:p15 | n utilisé sans être défini dans « p ∈ [[1, n]] » | ajouter « n = dim E, n ≥ 1 » | la preuve compare n + 1 à dim E
ERREUR | R669 | corps/VI.tex | L11:p11 | « A, B ∈ M_n(K) » (K non ajouré) | « A, B ∈ M_n(𝕂) » | notation 𝕂 du reste de la source
ERREUR | R675 | corps/VI.tex | L11:p10 | base de F^p écrite avec f_1, …, f_p dans chaque bloc | f_1, …, f_n dans chaque bloc | la base de F est (f_1, …, f_n) dans l'énoncé
ERREUR | R675 | corps/VI.tex | L11:p10 | « envoie e_1, …, e_{i−1}, e_{i+1}, …, e_p sur 0_E » | « sur 0_F » | l'application va de E dans F
ERREUR | R683 | exemples/VI.tex | L11:p21 | « la base canonique de R^n », « (x1, …, xn) ∈ R^n » | « 𝕂^n » | φ est une forme linéaire de 𝕂^n
ERREUR | R709 | exemples/VI.tex | L11:p23 | « λ_1, …, λ_n » et « i, j ∈ [[1, n]] » | « λ_0, …, λ_n » et « i, j ∈ [[0, n]] » | les formes sont φ_0, …, φ_n
ERREUR | R732 | corps/VII.tex | L6:p4 | deuxième équation : a_{2,1} x1 + a_{1,2} x2 + ... + a_{1,p} xp = y2 | a_{2,1} x1 + a_{2,2} x2 + ... + a_{2,p} xp = y2 | première et dernière lignes du même système
ERREUR | R734 | exemples/VII.tex | L9:p18 | « solutions de (⋆) » | « solutions de (*) » | l'équation est étiquetée (*) quelques lignes plus haut
ERREUR | R736 | exemples/VII.tex | L6:p12 | image de 1, X^2, ..., X^d de degrés distincts : la famille notée omet f_d(X) sans le dire | préciser que f_d(X) = 1 = f_d(1) est écarté | même page : « f_d(1) = 1 et f_d(X) = 1 sont égaux »
ERREUR | R738 | preuves/VII.tex | L10:p18 | « un élément a de 𝓕 » | « un élément a de 𝓕_b » | l'ensemble est noté 𝓕_b dans l'énoncé
ERREUR | R756 | corps/VIII.tex | L12:p1 | « M_F(a(e1), a(e2), …, a(en)) » | « M_F(a(e1), a(e2), …, a(ep)) » | la base de E est (e1, …, ep) et la matrice a p colonnes
ERREUR | R758 | methodes/VIII.tex | L12:p5 | « a ∈ K(Ep, Fn) » | « a ∈ L(Ep, Fn) » | ensemble des applications linéaires, comme dans la méthode
ERREUR | R780 | exemples/VIII.tex | L12:p6 | « Rot_θ(i) = −sin(θ)·i + cos(θ)·j » | « Rot_θ(j) = −sin(θ)·i + cos(θ)·j » | deuxième colonne de la matrice R_θ
ERREUR | R785 | corps/VIII.tex | L16:p4 | « u(e_j) = 0_F » | « u(e_j) = 0_E » | u est un endomorphisme de E
ERREUR | R803 | methodes/VIII.tex | L12:p6 | « est la puissance n-ième A » | « est la puissance n-ième de A » | mot manquant
ERREUR | R808 | exemples/VIII.tex | L15:p16 | « Soit r_θ la matrice de la rotation d'angle θ » | « Soit r_θ la rotation d'angle θ » | exemple 14, même page : r_θ est une application
ERREUR | R810 | exemples/VIII.tex | L16:p3 | « Ker(ω − Id) », « ω est une symétrie » | remplacer ω par f | l'endomorphisme est noté f dans l'énoncé et dans la suite
ERREUR | R821 | exemples/VIII.tex | L12:p7 | « P(X) = aX² + bX + X » | « P(X) = aX² + bX + c » | la formule finale porte sur aX² + bX + c
ERREUR | R821 | exemples/VIII.tex | L12:p7 | produit de M^{-1} par la colonne (a, b, c) | produit de M^{-1} par la colonne (c, b, a) | coordonnées dans la base (1, X, X²)
ERREUR | R821 | exemples/VIII.tex | L12:p7 | « f^{-1}(aX² + bX + c) = (a + b − 2c)X² + (2a − b + 2c)X − (2a − b − c) » | même expression multipliée par 1/3 | facteur 1/3 de M^{-1} oublié
ERREUR | R834 | exemples/VIII.tex | L7:p13 | Mat(f) = ... pour la matrice de la composée | Mat(f∘g) = ... | « Donc la matrice de f∘g est », ligne précédente
ERREUR | R842 | corps/VIII.tex | L12:p3 | « a1, a2, …, an, canoniquement associés aux colonnes de A » | « a1, a2, …, ap » | A a p colonnes
ERREUR | R843 | preuves/VIII.tex | L13:p9 | « Notons u l'endomorphisme canoniquement associé à A » | « Notons u l'application linéaire canoniquement associée à A » | A est de taille n x p
ERREUR | R843 | preuves/VIII.tex | L14:p9 | « Notons u l'endomorphisme canoniquement associé à A » | « Notons u l'application linéaire canoniquement associée à A » | A est de taille n x p
ERREUR | R864 | preuves/VIII.tex | L13:p24 | « L'isomorphisme φ : 𝕂^p → M_{p,1}(𝕂), x ↦ Mat(x) » | « φ : E → M_{p,1}(𝕂) » | la phrase suivante prend x ∈ E
ERREUR | R865 | preuves/VIII.tex | L14:p22 | « dim Vect(u(e_1), …, u(e_j)) » | « dim Vect(u(e_1), …, u(e_p)) » | l'image de u est engendrée par les p vecteurs
ERREUR | R865 | preuves/VIII.tex | L14:p22 | l'isomorphisme est noté ψ puis Ψ | une seule lettre | même application
ERREUR | R874 | exemples/VIII.tex | L15:p19 | « Les deux premiers vecteurs de la matrice A » | « Les deux premiers vecteurs colonnes de la matrice A » | les vecteurs cités ensuite sont les colonnes 1 et 2
ERREUR | R881 | corps/VIII.tex | L8:p14 | a_{i,i} non nul pour tout i dans [[1 ; n]] | pour tout i dans [[1 ; p]] | « on notera que n ⩾ p » et rg(A) = p, même page
ERREUR | R888 | corps/VIII.tex | L12:p8 | « Rg(A) = dim Vect(a1, …, an) » | « dim Vect(a1, …, ap) » | la famille a p vecteurs
ERREUR | R889 | methodes/VIII.tex | L12:p9 | « une base E de Ep » | « une base E de En » | les vecteurs sont dans En
ERREUR | R910 | preuves/VIII.tex | L11:p15 | « matrice de M_{n,r}(R) » | « matrice de M_{n,r}(𝕂) » | A est à coefficients dans 𝕂
ERREUR | R947 | preuves/IX.tex | L13:p25 | « H = Vect(e_{r+1}, …, e_p) étant un supplémentaire de Ker u » | « H = Vect(e_1, …, e_r) » | (e_{r+1}, …, e_p) est une base de Ker u
ERREUR | R947 | preuves/IX.tex | L16:p6 | « 𝓑 = (e_i)_{1 ≤ j ≤ p} » | « 𝓑 = (e_j)_{1 ≤ j ≤ p} » | famille (e_j) utilisée dans la suite de la preuve
ERREUR | R958 | exemples/IX.tex | L13:p21 | « sont supplémentaires dans E » | « sont supplémentaires dans 𝕂^n » | p est un endomorphisme de 𝕂^n
ERREUR | R958 | exemples/IX.tex | L14:p18 | « sont supplémentaires dans E » | « sont supplémentaires dans 𝕂^n » | p est un endomorphisme de 𝕂^n
ERREUR | R965 | corps/IX.tex | L13:p21 | « (A, B) ∈ M_{n,p} × M_{p,n}(𝕂) » | « M_{n,p}(𝕂) × M_{p,n}(𝕂) » | corps oublié dans le premier facteur
ERREUR | R969 | corps/IX.tex | L13:p22 | « tr : L(E) → 𝕂 est une forme linéaire sur E » | « est une forme linéaire sur L(E) » | l'ensemble de départ est L(E)
ERREUR | R999 | preuves/IX.tex | L16:p11 | « sp(u) = {λ_1, …, λ_,} » | « sp(u) = {λ_1, …, λ_n} » | énoncé (i), même page

## Énoncés à compléter

- R138 (L8:p8) : vecteur non nul (et non colinéaires pour un plan) ; justification : définition donnée dans L1:p12.
- R641 (L15:p10) : n supérieur ou égal à 1 ; justification : le noyau Vect(1, X) est pris dans R_n[X].
- R642 (L11:p15) : n = dim E, n supérieur ou égal à 1 ; justification : la preuve compare n + 1 à dim E.
- R537 (L11:p18) : K = R ou C ; justification : la preuve divise par 2 ; autres sources et programme.
- R312 (L8:p13) : préciser le corps de base ; justification : L4:p4.
- R1006 (L16:p12) : sens direct à écrire : une base de vecteurs propres est formée de vecteurs des sous-espaces propres ; justification : définition (i) de L16:p11.

## Exercices sans correction écartés

- L7:p4 | mini-exercices : dessins des 8 propriétés, propriétés du produit scalaire
- L7:p9-10 | mini-exercices : images par une matrice, matrices de rotations, réflexions, projections
- L7:p14 | mini-exercices : composées réflexion, rotation, projection
- L7:p18 | mini-exercices : axiomes de R^3, droite, contre-exemples, stabilité par récurrence
- L7:p21-22 | mini-exercices : reconnaître des espaces vectoriels, propriétés de la soustraction
- L7:p25 | mini-exercices : reconnaître des sous-espaces vectoriels
- L7:p28 | mini-exercices : colinéarité et combinaison linéaire avec paramètre
- L7:p34 | mini-exercices : sommes et intersections de sous-espaces de R^3 et de M_2(R)
- L7:p36 | mini-exercices : linéarité et nature géométrique d'applications de R^2
- L7:p39 | mini-exercices : linéarité d'applications, partie symétrique et antisymétrique d'une matrice
- L7:p43-44 | mini-exercices : noyau, image et inverse d'applications ; linéarité d'une symétrie ; dérivée seconde sur R_n[X]
- L7:p49 | mini-exercices : familles libres dépendant de t, sur-familles et sous-familles, image d'une famille liée ou libre
- L7:p51 | mini-exercices : familles génératrices dépendant de t, sur-famille, image d'une famille génératrice
- L7:p53 | application : base (1, 0, ..., 0), (1, 2, 0, ..., 0), ..., (1, 2, ..., n) de R^n
- L7:p54 | exercice annoncé dans l'exemple 13 : quatre autres matrices formant une base de M_2(R)
- L7:p56 | mini-exercices : bases de R^2, base extraite, bases de sous-espaces définis par des équations
- L7:p60 | mini-exercices : vrai ou faux sur le nombre de vecteurs et la dimension
- L7:p63 | mini-exercices : égalité de sous-espaces, dimensions selon t, supplémentaires et dimensions, hyperplan
- L15:p6 | mini-exercices : rangs de familles et de matrices dépendant de paramètres, rang de l'image d'une famille
- L15:p12 | mini-exercices : application donnée sur une base, noyau, image et théorème du rang, dimensions et injectivité
- L15:p17-18 | mini-exercices : matrices de symétries, projections, rotations, homothéties du plan et de l'espace
- L15:p23-24 | mini-exercices : changement de base pour un endomorphisme et un vecteur de R^2, puis de R^3

## Passages illisibles

Aucun passage illisible relevé.

