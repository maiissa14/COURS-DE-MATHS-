# Décisions — maths / systemes_lineaires

## Contradictions

C1 — Définition d'un système échelonné (R41, R42), III.C.1.
- L2 p. 2 : (S) est échelonné s'il existe r, 0 ⩽ r ⩽ min(n, p), tel que (S) s'écrive avec r équations principales dont les coefficients diagonaux a_{1,1}, …, a_{r,r} sont non nuls (zéros sous la diagonale), suivies de n − r équations 0 = b_i. Les inconnues principales sont donc x_1, …, x_r (la méthode 5.3 autorise une permutation des inconnues pour s'y ramener).
- L3 p. 6 : un système est échelonné si le nombre de coefficients nuls commençant une ligne croît strictement ligne après ligne (les pivots ne sont pas forcément sur la diagonale) ; échelonné réduit si, en plus, chaque premier coefficient non nul vaut 1 et est le seul non nul de sa colonne.
- Nature : définitions différentes du même terme (L2 plus restrictive). Programme officiel : silencieux (il parle seulement de l'algorithme du pivot). On garde les deux définitions, avec la mention « programme silencieux ».

## Autres décisions

D1 — Corps : 𝕂 = ℝ ou ℂ partout (L1, L2, programme) ; les énoncés de L3 écrits pour ℝ sont transposés à 𝕂 grâce à sa propre remarque (R3). Signalé comme énoncé complété (R1).
D2 — Structure de 𝒮 (R31) : énoncé mixte en écriture matricielle (L1, programme), avec l'hypothèse « (S) compatible » de L2 et la notation X_0 du programme.
D3 — Formules de Cramer 2 × 2 (R64) et formule de l'inverse 2 × 2 (R66) : HP (le programme PTSI déclare hors programme les formules de Cramer et la comatrice). Gardées avec la mention « (hors programme PTSI) ».
D4 — Système de Cramer (R61) : seule L2 le définit (n × n, unique solution). Le programme (Matrices et applications linéaires, d) appelle « de Cramer » le système AX = B avec A carrée inversible : on garde la définition de L2 et on ajoute une courte mention de la formulation du programme.
D5 — Mini-exercices de L3 (R26, R29, R58) : gardés en Annexe B comme exercices, sans correction (signalés).
D6 — Renvoi de L1 à l'exercice 19.1 (R57) : exercice absent des sources, renvoi non reproduit.
D7 — Changements de notation locaux : voir notations.md (IV.A : notations de L1 puis de L2 ; (E) de L2 renommé (S_e) pour ne pas confondre avec l'équation (E) de L1 ; (S̃) de la preuve de L1 renommé (S′) comme dans L3).
D8 — Ordre : I.B et II suivent l'ordre du programme (écriture matricielle, homogène associé, compatibilité, structure des solutions) ; le reste suit la progression logique.
