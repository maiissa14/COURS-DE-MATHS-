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
