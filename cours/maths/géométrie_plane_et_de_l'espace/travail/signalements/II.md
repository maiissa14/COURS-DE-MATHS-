# Signalements : partie II (lignes R41 à R94)

## Contradictions
Aucune dans cette partie. Différences de forme : F5 (les deux formules de polarisation, 1/2 et 1/4, sont gardées), F7 (théorèmes d'orthogonalité et de colinéarité énoncés pour des vecteurs quelconques).

## Hors programme
R89 (indépendance du déterminant) : mention « (hors programme PTSI et PT) » dans le titre de la boîte. R70 (Cauchy-Schwarz) : au programme PT, sans mention.

## Énoncés complétés
- R47, produit scalaire et projeté orthogonal (L2:p1, L3:p9, L4:p3). Ajout : définition de la mesure algébrique sur une droite orientée (MN ou -MN selon le sens). Justification : L2 et L4 emploient la mesure algébrique sur la droite orientée ; L3 distingue les cas « même sens / sens contraires ».
- R52, vecteurs orthogonaux (L3:p8). Ajout : par convention le vecteur nul est orthogonal à tout vecteur. Justification : usage de L1 et L2 (vecteurs quelconques).
- R90, partie réelle (L1:p8, L4:p4). Ajout : repère orthonormé direct. Justification : hypothèse posée par L1 p. 8.
- R91, partie imaginaire (L1:p8, L4:p7). Ajout : repère orthonormé direct. Justification : hypothèse posée par L1 p. 8.

## Choix de rédaction à connaître
- R46 : les savoir-faire de L3 p. 6 renvoient aux énoncés (R43, R62), la partie II n'ayant pas de ligne « méthode » pour eux.
- R53, R79 : les « Point méthode » de L1 (p. 4 et p. 6) sont rédigés en méthodes à l'Annexe C.
- R62 : seule la preuve de L1 est reproduite (décision du tableau) ; celle de L4 (même idée) ne l'est pas.
- R86 : preuve de L1, complétée par le calcul de [i,j] de L4.
- R78 : L2 ne donne pas de preuve ; renvoi à l'exemple R93.
- R63 : aucune preuve dans les sources ; de même R89.

## Changements de notation
- L'angle de deux vecteurs noté θ par L1 (p. 7, 17) et L2 est écrit « angle (u,v) » ; dans les preuves des lemmes R59 et R83, θ reste comme mesure de cet angle et angle polaire de v (vecteur u_θ).
- Aire du parallélogramme : S (L1) devient 𝒜 ; l'aire orientée, 𝒜 chez L1, devient 𝒜_or.
- Produit mixte : det (L4) et Det (L3) deviennent [u,v] ; « déterminant » est gardé comme synonyme.
- Scalaires k (L4) et a (L3) : λ.
- Coordonnées (u1,u2), (v1,v2) et vecteurs e1, e2 (L2) : (x,y), (x',y'), i, j.
- K désigne un point (projeté orthogonal) dans cette partie.

## Passages illisibles, exemples sans correction
Aucun.

## Figures à extraire
FIGURE FAITE (TikZ) | exemples/II.tex | R45 | II.A.1 | après l'exemple « Produit scalaire dans un triangle équilatéral » | L1 p.4 | triangle équilatéral et angle π/3
FIGURE FAITE (TikZ) | corps/II.tex | R49 | II.A.2 | après la proposition « Produit scalaire et projeté orthogonal » (R47) | L3 p.9 | projeté H de C sur (AB), deux configurations
FIGURE FAITE (TikZ) | corps/II.tex | R50 | II.A.2 | après le corollaire « Projetés dans un triangle » (R48) | L3 p.9 | triangle ABC et projetés H et K
FIGURE FAITE (TikZ) | corps/II.tex | R57 | II.A.3 | après la remarque sur le triangle rectangle (R56) | L1 p.6 | triangle ABC rectangle en A
FIGURE FAITE (TikZ) | preuves/II.tex | R60 | II.A.4 | à la fin de la preuve du lemme R59 | L1 p.17 | lemme du produit scalaire, x = ‖v‖ cos θ
FIGURE FAITE (TikZ) | corps/II.tex | R69 | II.A.6 | après la proposition « Identité du parallélogramme » (R68) | L1 p.6 | parallélogramme ABCD et ses diagonales
FIGURE FAITE (TikZ) | exemples/II.tex | R75 | II.B.1 | après l'exemple R74 | L1 p.6 | angles (i,j) et (j,i)
FIGURE FAITE (TikZ) | corps/II.tex | R77 | II.B.2 | après la proposition « Aire orientée d'un parallélogramme » (R76) | L1 p.7 | parallélogramme construit sur u et v, hauteur, deux orientations
FIGURE FAITE (TikZ) | preuves/II.tex | R84 | II.B.4 | à la fin de la preuve du lemme R83 | L1 p.17 | lemme du produit mixte, y = ‖v‖ sin θ
FIGURE FAITE (TikZ) | corps/II.tex | R88 | II.B.5 | après la remarque sur le produit en croix (R87) | L3 p.12 | schéma du produit en croix
FIGURE FAITE (TikZ) | exemples/II.tex | R94 | II.C.1 | après l'exemple R93 | L1 p.8 | triangle ABC complété en parallélogramme

## Erreurs des sources
ERREUR | R62 | preuves/II.tex | L4 p.4 | u·v = (xi + yj)·(xi + yj) = xx'(i·i) + ... | u·v = (xi + yj)·(x'i + y'j) = xx'(i·i) + ... | la suite du calcul et l'énoncé donnent xx' + yy' ; preuve de L4 non reproduite (décision : garder L1), rien à modifier dans le cours
ERREUR | R63 | corps/II.tex | L3 p.11 | Soit u un vecteur de l'espace (théorème « base orthonormale du plan ») | Soit u un vecteur du plan | le titre et la base (i,j) sont ceux du plan
ERREUR | R70 | preuves/II.tex | L4 p.5 | valeur absolue de u·v inférieure ou égale à (norme de u)² × (norme de v) | valeur absolue de u·v inférieure ou égale à (norme de u) × (norme de v) | la ligne précédente porte sur les carrés et l'énoncé (i) p.4
ERREUR | R71 | preuves/II.tex | L4 p.5 | ... = (norme de u + norme de u)² | ... = (norme de u + norme de v)² | développement de la même ligne et énoncé (ii) p.4
ERREUR | R79 | corps/II.tex | L4 p.6 | Soient u et v, w deux vecteurs du plan vectoriel | Soient u et v deux vecteurs du plan vectoriel | l'énoncé ne fait intervenir que u et v
ERREUR | R79 | preuves/II.tex | L4 p.6 | u,v) = 0 [π] (parenthèse ouvrante absente) | (u,v) = 0 [π] | même écriture dans le sens direct
ERREUR | R86 | preuves/II.tex | L4 p.7 | det(u,v) = det(xi + yj, xi + yj) | det(u,v) = det(xi + yj, x'i + y'j) | développement de la ligne suivante ; ligne de L4 non reproduite (preuve de L1 gardée), rien à modifier dans le cours
ERREUR | R93 | exemples/II.tex | L1 p.8 | la moitié de l'aire du parallélogramme ABCD | la moitié de l'aire du parallélogramme ABDC | D est défini par ABDC parallélogramme

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée (notion au programme de PTSI ou de PT) : R70.

- Mention retirée avec la règle précisée (découle du programme, ou doute) : R89.
