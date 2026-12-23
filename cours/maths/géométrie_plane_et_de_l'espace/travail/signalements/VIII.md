# Signalements, partie VIII

## Erreurs des sources (recopiées telles quelles)

ERREUR | R370 | exemples/VIII.tex | L7 p.22 | $H\in\mathcal D$ ... En reportant les coordonnées de $H$ | $K\in\mathcal D$ ... En reportant les coordonnées de $K$ | la source note K le projeté sur D
ERREUR | R377 | exemples/VIII.tex | L7 p.24 | x=t\\y=-t_0 (système de la méthode 2) | x=t_0 | les deux autres lignes utilisent t_0
ERREUR | R377 | exemples/VIII.tex | L7 p.24 | \frac{...}{\lVert\vec u\rVert}) (parenthèse fermante en trop) | supprimer la parenthèse | aucune parenthèse ouvrante correspondante
ERREUR | R379 | preuves/VIII.tex | L5 p.22 | c(z+tc) | c(z_0+tc) | coordonnées de H données à la ligne précédente
ERREUR | R379 | corps/VIII.tex | L6 p.3 | d(M,\mathcal P) | d(M_0,\mathcal P) | l'énoncé définit M_0(x_0,y_0,z_0)
ERREUR | R379 | preuves/VIII.tex | L7 p.10 | \lvert\overrightarrow{AM}\cdot\vec n\rvert | \lvert\overrightarrow{AM_0}\cdot\vec n\rvert | tout le reste de la preuve porte sur M_0
ERREUR | R380 | corps/VIII.tex | L5 p.17 | d(A,\mathcal P) | d(M_0,\mathcal P) | la phrase annonce la distance de M_0 à P
ERREUR | R382 | preuves/VIII.tex | L5 p.17 | d(A,\mathcal P)=HM_0 | d(M_0,\mathcal P)=HM_0 | H est le projeté orthogonal de M_0 sur P
ERREUR | R383 | methodes/VIII.tex | L7 p.22 | d(M_0,\mathcal D)=\lVert\overrightarrow{M_0H}\rVert | d(M_0,\mathcal P)=\lVert\overrightarrow{M_0H}\rVert | H est le projeté de M_0 sur le plan P
ERREUR | R385 | exemples/VIII.tex | L7 p.23 | normal au plan (ABC) | normal au plan (BCD) | l'énoncé définit P par B, C et D
ERREUR | R388 | methodes/VIII.tex | L6 p.8 | plan P_2 dirigé par \vec u_1 et \vec u_1\wedge\vec u_2 | dirigé par \vec u_2 et \vec u_1\wedge\vec u_2 | exemple L6 p.9 et L7 p.12
ERREUR | R389 | exemples/VIII.tex | L6 p.9 | les coordonnées (x_{H_2},y_{H_2},z_{H_2}) du point $B$ | du point $H_2$ | indices H_2 et définition de H_2

## Figures à extraire

FIGURE | corps/VIII.tex | R363 | VIII.A.1 | après la conséquence sur le vecteur AH (R362) | L5 p.15 | projeté orthogonal d'un point sur une droite et distance
FIGURE | corps/VIII.tex | R367 | VIII.A.2 | après la conséquence sur le vecteur MH (R366) | L5 p.16 | projeté orthogonal d'un point sur un plan
FIGURE | preuves/VIII.tex | R374 | VIII.B.1 | à la fin de la première preuve de R373 | L5 p.16 | parallélogramme construit sur u et AM0
FIGURE | preuves/VIII.tex | R381 | VIII.B.2 | à la fin de la première preuve de R380 | L5 p.17 | parallélépipède et hauteur
FIGURE | corps/VIII.tex | R387 | VIII.C.1 | après le théorème R386 | L7 p.12 | perpendiculaire commune à deux droites

## Changements de notation

- Point projeté ou dont on mesure la distance : M_0 (M ou A dans L1, L3, L5), y compris dans les exemples (M(3,2,2), A(2,3,1), A(1,-1,2)) et les figures décrites.
- Paramètre t au lieu de λ (L5) et de k (tableau « À retenir » de L3, R368) ; vecteur normal n au lieu de u dans l'exemple R369 (L5).
- K désigne le projeté sur la droite dans l'exemple R370 (annoncé).
- Deux droites : D_1, D_2, A_1, A_2, u_1, u_2, H_1, H_2, P_1, P_2 au lieu de D, D', A, A', u, u', H, H', P, P' (L6) ; milieu de [A_1B] au lieu de [AB] dans R391.
- Produit mixte [.,.,.] au lieu de det (L7) et des vecteurs u, v au lieu de v_1, v_2 (L6) ; (.|.) écrit avec un point.
- L5 p.17 : la remarque notant la distance de M au plan est reprise avec M_0.

## Autres

- Lignes marquées `HP PTSI` seul (ancienne marque du tableau) : R386, R388, R389, R390, R391, R392 ; conformément à la règle actuelle, aucune mention hors programme dans le cours. Même marque pour le plan médiateur (R357, partie VII) cité dans la remarque R371 : pas de mention.

- Aucun énoncé complété au sens des décisions ; R365 réunit L6 (existence, unicité) et L5 (point le plus proche), L5 construisant H comme intersection de la perpendiculaire.
- R365 : existence et unicité sans preuve dans les sources ; seule la preuve du point le plus proche est donnée. R362, R366, R386, R392 : sans preuve dans les sources.
- R371 : les renvois vers les autres parties pointent les sections du plan (étiquettes des méthodes des autres parties non connues du rédacteur).
- R377, méthode 3 : la source écrit d(M_0,D)^2 = ||M_0M||^2 avant de prendre le minimum (abus d'écriture conservé).
- Fautes de frappe de français corrigées (« On a obtient » L7 p.10, « Prend » L7 p.23).
