# Signalements : partie I

## Contradictions
- C1 (R51) : degré d'une composée. L1 p.4 (Q non constant) en énoncé principal ; version de L5 p.8 (P, Q non nuls) mentionnée en remarque. Programme silencieux sur le degré.

## Erreurs des sources (recopiées telles quelles)
ERREUR | R2 | corps/I.tex | L3 p.1 et L5 p.5 | (a_0,a_1,…,a_n) ∈ K^n | K^{n+1} | L5 p.5, « Notation » : (a_0;…;a_n) ∈ K^{n+1}
ERREUR | R44 | corps/I.tex | L5 p.5 | (n+1)-uplet (a_0,…,a_n) ∈ K^n | K^{n+1} | « (n+1)-uplet » dans la même phrase
ERREUR | R46 | corps/I.tex | L2 p.6 (principe) | coefficients de P+Q nuls à partir du rang n | à partir du rang n+1 | la même phrase étudie ensuite le coefficient en X^n (le fichier est corps/I.tex : le principe de la source est repris sous le théorème)

## Énoncés complétés
- R10 (L4 p.1, L5 p.5) : « égaux si les coefficients sont égaux » écrit « si et seulement si » ; L1 p.1 et L2 p.3.
- R21 (L5 p.7), R22 (L5 p.6) : cadre « Soient… » explicité ; rien de nouveau.
- R40 (L5 p.7) : ajout « polynôme non nul » ; le polynôme nul n'a pas de coefficient dominant (L5 p.5).
- R42 (L5 p.5) : « degré 0 = constant » précisé « non nul » ; L2 p.6, L4 p.1.
- R45 (L2 p.7) : ajout « n ∈ N » ; notation K_n[X] définie au même endroit.
- R49 (L1 p.3, L2 p.28) : coefficient dominant a_n b_m énoncé pour P, Q non nuls ; calcul de c_{n+m} dans les deux preuves.
- R56 (L5 p.5) : ajout « P non nul » dans la définition, val(0) = +∞ étant donnée par convention.
- R15, R16 : « λ ∈ K » / « λ ∈ K*, k ∈ N » explicités d'après L2 p.4-5.

## Preuves absentes ou seulement évoquées
- R23, R31, R32, R36, R48, R56 : aucune preuve rédigée reprise (R48 est inclus dans l'énoncé (ii) de L1 p.3 sans preuve propre).
- R30 : simple renvoi au cas réel (L2 p.4), recopié en Annexe A.
- R34 : « démonstration similaire » à la proposition sur l'évaluation (L2 p.9) ; mention dans le corps, aucune preuve en annexe.
- R51 : la preuve de L1 p.4 suppose a_n non nul et ne traite pas P = 0.
- R32 : les hypothèses P, Q non nuls (L5 p.7) sont conservées.

## Exemples sans correction
- R41 (L1 p.2), R47 (L2 p.6) : affirmations sans calcul détaillé.

## Changements de notation
- Troisième polynôme T ; ses coefficients sont notés t_k dans la preuve de R28 (c_k réservé au produit).
- Degrés de P et Q notés n et m dans les preuves (L1 : m et n).
- R1 : la matrice de L2 p.2, notée A, est notée M.

## Figures
FIGURE FAITE (TikZ) | preuves/I.tex | R51 | I.C.5 | juste après l'inégalité « deg(a_{n-1}Q^{n-1}+…+a_0) ≤ (n−1) deg Q < n deg Q » | L1 p.4 | annotation « Inégalité STRICTE ! » fléchant le signe <

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R4, R6, R7, R8, R9, R18, R29, R36, R56.
