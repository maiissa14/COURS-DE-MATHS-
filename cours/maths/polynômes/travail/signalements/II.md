# Signalements : partie II

## Contradiction
- C2 (R57, II.A.1) : diviseur nul. Version majoritaire (L1, L2, L3, L4) en énoncé principal, version de L5 (B non nul) en remarque ; programme silencieux.

## Énoncés complétés
- R61 (L2 p.9, L5 p.9) : cadre « Soient A, B ∈ K[X] tels que B | A ».
- R62, R63, R65 (L1 p.5, L2 p.9, L5 p.9) : cadre et quantificateurs explicites.
- R71 (L4 p.5, L5 p.9) : condition m = deg B ≥ 1 ajoutée pour écrire R ∈ K_{m−1}[X] (K_{−1}[X] non défini ; cas m = 0 traité à part dans la preuve L2 p.29).
- R78 (L1 p.6) : énoncé gardé pour tous A, B réels ; la preuve ajoute le cas B = 0 (immédiat), la source divisant par le diviseur.

## Changements de notation
- Diviseur B, dividende A partout (L1 définit « A divise B » : lettres échangées dans R57, R78).
- Quotient C (L2 p.9) → Q ; multiplicateurs P, Q → U, V ; dans R68, P, Q (L1 p.5) → U, V.
- R63, R65 : A_1, A_2, A_3, B_1, B_2 à la place de A, B, C, D.
- R70, première preuve : b = deg B → m, β → b_m, K → U. R71 : b → m.

## Preuves absentes
- R62, R63, R64, R65, R66, R69, R71 : aucune preuve dans les sources.

## Figures
FIGURE FAITE (TikZ) | exemples/II.tex | R73 | II.B.2 | après le paragraphe « Correction » de l'exemple « Division par un polynôme de degré 2 » | L2 p.10 | division euclidienne posée de 2X^5−3X^4+3X^3+5X+1 par X^2+2
FIGURE FAITE (TikZ) | exemples/II.tex | R74 | II.B.2 | après « Correction. » de l'exemple « Division avec des puissances absentes » | L3 p.5 | division euclidienne posée de A par B
FIGURE FAITE (TikZ) | exemples/II.tex | R75 | II.B.2 | après « On pose la division : » de l'exemple « Division par un trinôme » | L4 p.10 | division euclidienne posée de A par B
FIGURE FAITE (TikZ) | methodes/II.tex | R72 | II.B.2 | à la fin de la méthode « Poser une division euclidienne », après la dernière étape | L5 p.9 | disposition de la division euclidienne posée

## Erreurs des sources (recopiées telles quelles)
ERREUR | R70 | preuves/II.tex | L4 p.6 | A_1 = A − B(a_{n+1}/b_m)X^{n−m} (3 occurrences de X^{n−m}) | X^{n+1−m} | A est de degré n+1 et ce terme doit disparaître
ERREUR | R70 | preuves/II.tex | L4 p.6 | hypothèse « P(n) vraie pour un n ≥ m », appliquée à deg A_1 ≤ n | supposer P(0),…,P(n) vraies, avec n ≥ m−1 | « deg(A_1) ≤ n » dans l'hérédité
ERREUR | R70 | preuves/II.tex | L4 p.5 | Q_1, Q_2, R_1, R_2 de R[X] | K[X] | énoncé du théorème
ERREUR | R70 | preuves/II.tex | L4 p.5 | B(Q_1−Q_2) = R_1−R_2 | R_2−R_1 | A = BQ_1+R_1 = BQ_2+R_2
ERREUR | R70 | preuves/II.tex | L4 p.5 | « ce qui entraîne que deg(R_1−R_2) ≥ deg(B) » | ajouter : si Q_1 ≠ Q_2 | la conclusion de la même phrase est Q_1−Q_2 = 0
ERREUR | R70 | preuves/II.tex | L4 p.5-6 | P(n) porte sur les polynômes de degré n ∈ N : le cas A = 0 n'est pas traité | ajouter : si A = 0, Q = R = 0 | théorème énoncé pour tout A de K[X]
ERREUR | R75 | exemples/II.tex | L4 p.10 | Q = 2X^3+3X−1 (2 occurrences) | 2X^2+3X−1 | division posée juste au-dessus

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R67, R68.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R66, R69, R78.
