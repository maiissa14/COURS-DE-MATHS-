# Signalements : partie VII (plans et droites de l'espace)

## Contradictions

Aucune contradiction Cn dans les lignes R308 à R360.

## Énoncés complétés ou précisés

- R316 (L3:p22), remarque « déterminer un plan » : « trois points distincts » complété par « et non alignés » ; justification : définition du plan affine, même page.
- R317 (L7:p9), représentation paramétrique d'un plan : « non colinéaires » ajouté aux deux vecteurs directeurs ; justification : L3 p.22 et L5 p.11. Le repère orthonormé direct de L6 p.3 n'est cité que comme cas particulier (L3 : repère quelconque).
- R318 (L3:p23), réciproque : ajout « (α,β,γ) et (α',β',γ') non colinéaires » ; justification : hypothèse de la page 22.
- R320 (L3:p23,L5:p11,L6:p3,L7:p8-9), équation cartésienne : le rôle de vecteur normal de (a,b,c) est énoncé en repère orthonormé ; justification : L3 p.23. Sens direct et réciproque séparés.
- R333 (L7:p10), caractérisations d'une droite : « vecteur u non nul » ajouté ; justification : L3 p.25, L5 p.13.
- R339 (L3:p25,L5:p14), vecteur directeur de l'intersection : cadre « repère orthonormé direct » et « n, n' non colinéaires » ; justification : L5 p.11 et p.14, L3 p.25.
- R349 (L7:p20), positions relatives de deux plans : « repère orthonormé direct » ajouté dans le corps ; justification : (a,b,c) doit être normal au plan (L3 p.23) et n∧n' se calcule en repère direct (L5 p.11).
- R357, R358, R359 (L3:p24), plan médiateur : « A et B distincts » ; justification : la droite (AB) et le vecteur normal AB l'exigent.

## Résultats sans preuve dans les sources (ni principe ni renvoi)

R313, R318, R333, R336, R338 (admis par L5 p.14), R339 (admis par L5 p.14), R355, R358, R359. La preuve de R315 reprend les justifications de L5 p.12-13 ; le paragraphe de L3 p.25 sur la non-proportionnalité sert de preuve à R340.

## Passages illisibles, exemples sans correction
Aucun. L6 p.3 écrit « Si u et u sont les vecteurs de coordonnées » (R317) : coquille non reproduite, l'énoncé mixte ne reprend pas cette phrase.

## Changements de notation

- Paramètres d'un plan (s,t) au lieu de (λ,μ) (L5, L6) et (k,k') (L3) ; paramètre d'une droite t au lieu de λ (L5) et k (L3) ; l'exemple R346 est donc écrit x = 1 + 2t, y = 1 + t, z = 2 - t.
- Coordonnées d'un vecteur directeur (α,β,γ) au lieu de (a,b,c) (L5), (x_u,y_u,z_u) (L7), (u1,u2,u3) (L6). Point de passage A(x_A,y_A,z_A) au lieu de (α,β,γ) (L5 p.22, preuve R320) et de (p,q,r) (L6 p.8, méthode R345).
- Produit mixte [·,·,·] au lieu de det (L7). « Vect » au lieu de « Vec » (L3) et de Ru + Rv (L7, cité comme variante dans R309).
- Dans R348, les normales n1, n2 (L7) sont notées n, n' ; de même dans la méthode R343.
- R329, R331, R347, R348 : « Méthode 1/2 » des solutions écrit « Première/Deuxième méthode » pour ne pas confondre avec les méthodes M1, M2…

## Figures à extraire

FIGURE FAITE (TikZ) | corps/VII.tex | R314 | VII.A.2 | après la remarque « Tout vecteur u qui vérifie u·n = 0 est parallèle au plan » | L5 p.11 | plan A+Vect(u,v), point M et droite A+Vect(n)
FIGURE FAITE (TikZ) | corps/VII.tex | R314 | VII.A.2 | juste après la figure de la page 11 | L5 p.12 | plan (ABC) avec la normale AB∧AC
FIGURE FAITE (TikZ) | methodes/VII.tex | R325 | VII.A.5 | dans la méthode « Déterminer une équation cartésienne d'un plan », après la liste des trois cas | L6 p.7 | trois définitions d'un plan (point et normale ; point et deux vecteurs ; trois points)
FIGURE FAITE (TikZ) | corps/VII.tex | R341 | VII.B.3 | après le renvoi à la preuve de la remarque sur la non-proportionnalité | L5 p.14 | deux plans sécants suivant D, normales n, n' et n∧n'
FIGURE FAITE (TikZ) | corps/VII.tex | R342 | VII.B.3 | juste après la figure des deux plans sécants | L3 p.25 | deux plans parallèles et leurs normales n et n'
FIGURE FAITE (TikZ) | corps/VII.tex | R360 | VII.C.5 | après le théorème « Caractérisation du plan médiateur d'un segment » | L3 p.24 | plan médiateur de [AB], milieu I, point M équidistant de A et B (hors programme PTSI)

## Erreurs et incohérences des sources (recopiées telles quelles)

ERREUR | R308 | corps/VII.tex | L3 p.22 | Soit u et v deux vecteurs non nuls, non coplanaires | Soit u et v deux vecteurs non nuls, non colinéaires | deux vecteurs sont toujours coplanaires ; L5 p.6
ERREUR | R315 | corps/VII.tex | L6 p.2 | AM, u et v sont colinéaires si et seulement si [AM,u,v] = 0 | AM, u et v sont coplanaires si et seulement si [AM,u,v] = 0 | proposition 15.5 p.2
ERREUR | R315 | corps/VII.tex | L7 p.8 | les points AM, AB et AC sont coplanaires | les vecteurs AM, AB et AC sont coplanaires | AM, AB et AC sont des vecteurs
ERREUR | R315 | corps/VII.tex | L6 p.2 | Pour tout point M du plan, on a | Pour tout point M de l'espace, on a | l'équivalence caractérise l'appartenance de M au plan ; L7 p.8 parle de l'ensemble des points M
ERREUR | R317 | corps/VII.tex | L3 p.22 | Théorème : Équations paramétriques d'une droite | Théorème : Équations paramétriques d'un plan | l'énoncé porte sur « tout plan »
ERREUR | R321 | corps/VII.tex | L3 p.23 | avec (a;b;0) différent de (0;0;0) | avec (a;b;c) différent de (0;0;0) | hypothèse du théorème réciproque juste au-dessus
ERREUR | R333 | corps/VII.tex | L7 p.10 | la donnée de deux points non alignés A et B | la donnée de deux points distincts A et B | deux points sont toujours alignés ; L5 p.13
ERREUR | R346 | exemples/VII.tex | L5 p.14 | u ∧ AM = 0 (réel) | u ∧ AM = vecteur nul | un produit vectoriel est un vecteur
ERREUR | R352 | corps/VII.tex | L7 p.21 | D parallèle à D', D orthogonale à D', D et D' coplanaires | D1 et D2 à la place de D et D' | l'énoncé définit D1 = A + Vect(u) et D2 = B + Vect(v)
ERREUR | R352 | methodes/VII.tex | L7 p.21 | D parallèle à D', D orthogonale à D', D et D' coplanaires | D1 et D2 à la place de D et D' | la méthode définit D1 = A + Vect(u) et D2 = B + Vect(v)

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R357, R358, R359.
