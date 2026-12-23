# Décisions du lecteur : polynômes (niveau 1)

## Contradictions entre sources
**C1 — Degré d'une composée** (R51, place I.C.5).
- L1 p.4 : deg(P∘Q) = deg P × deg Q si Q n'est pas constant.
- L5 p.8 : même formule pour P et Q seulement « non nuls ». Elle est fausse si Q est une constante racine de P (P∘Q = 0).
- Programme : « Composition » seulement, silencieux sur le degré. À mettre en énoncé principal : L1 (prouvée) ; mentionner la version de L5.

**C2 — Diviseur nul** (R57 et R58, place II.A.1).
- L1 p.5, L2 p.9, L3 p.1, L4 p.5 : B divise A sans condition sur B (donc 0 divise 0).
- L5 p.8 : B est supposé non nul, « on ne dira pas que 0 est un diviseur de 0 ».
- Programme silencieux. À mettre en énoncé principal : la version majoritaire ; mentionner celle de L5.

**C3 — Polynôme scindé et constantes** (R128, place III.D.1 ; effet sur R190, V.B.3).
- L1 p.9 et L2 p.14 : une constante non nulle est scindée (L2 le dit explicitement).
- L4 p.8 : un polynôme scindé est non constant. L3 p.2 et L5 p.14 : « produit de polynômes de degré 1 », sans trancher.
- Programme silencieux (« Polynôme scindé »). À mettre en énoncé principal : L1 et L2 ; mentionner L4.

**C4 — Formule de Taylor et polynôme nul** (R162, place IV.C.1).
- L5 p.11 : « la formule ne convient pas pour le seul polynôme nul ».
- L1 p.4, L2 p.18, L3 p.1 : formule valable pour tout P de K[X] (ou de K_n[X]), donc aussi pour 0.
- Programme : « Formule de Taylor polynomiale », sans restriction. À mettre en énoncé principal : L1, L2, L3 ; mentionner la remarque de L5 (également listée en ERREUR ci-dessous).

## Différences de pure forme (forme la plus complète gardée)
- Multiplicité définie à partir de 1 (L4, L5) ou de 0 (L1, L2, L3) : L1 et L2 incluent la multiplicité 0 par convention (R114).
- Polynôme irréductible : trois formulations équivalentes (R177).
- Binôme : L5 suppose P et Q non nuls et n non nul ; L2 ne suppose rien (R30).
- Décomposition en éléments simples : L3 suppose la fraction irréductible et Q unitaire, L2 non ; L3 ajoute l'unicité, L2 la valeur des coefficients (R215).

## Règle suivie pour « HP PT/PTSI »
Marqué hors programme : ce qui est exclu par le programme (construction de K[X], fonctions symétriques élémentaires), ce qu'une source dit hors programme, et toute notion ou tout théorème qui a un nom ou un énoncé propre et n'y figure pas (anneau et morphisme, conjugué d'un polynôme, valuation, polynômes associés, dérivée d'une composée, Lagrange, fraction formelle, polynômes annulateurs, corps finis…). Non marqué : les conséquences immédiates d'une ligne du programme (règles sur la divisibilité, corollaire sur le degré impair, dérivées de X^n…).
Démonstrations hors programme : celle de la décomposition en éléments simples (R215) est gardée avec la mention ; celle de d'Alembert-Gauss (R186) n'est dans aucune source.
Interpolation de Lagrange placée en III.E, car la preuve de R215 (partie VI) l'utilise.

## Erreurs des sources (à recopier telles quelles et à signaler ; seul l'agent 3b corrige)
Les numéros R1 à R15 de `signalements/conversion.md` sont des numéros d'ordre, sans lien avec le tableau. Ci-dessous, avec les identifiants du tableau.

ERREUR | R2 | corps/I.tex | L3 p.1 et L5 p.5 | (a_0,…,a_n) ∈ K^n | K^{n+1} | L5 p.5, « Notation » ; nouvelle pour L3
ERREUR | R44 | corps/I.tex | L5 p.5 | (n+1)-uplet dans K^n | K^{n+1} | même page
ERREUR | R46 | preuves/I.tex | L2 p.6 (principe) | coefficients de A+B nuls à partir du rang n | rang n+1 | la même phrase étudie ensuite le coefficient en X^n ; nouvelle
ERREUR | R70 | preuves/II.tex | L4 p.6 | A_1 = A − B(a_{n+1}/b_m)X^{n−m} (3 occurrences de X^{n−m}) | X^{n+1−m} | A est de degré n+1 et ce terme doit disparaître ; nouvelle
ERREUR | R70 | preuves/II.tex | L4 p.6 | hypothèse « P(n) vraie pour un n ≥ m », appliquée à deg A_1 ≤ n | supposer P(0),…,P(n) vraies, avec n ≥ m−1 | « deg(A_1) ≤ n » dans l'hérédité ; nouvelle
ERREUR | R70 | preuves/II.tex | L4 p.5 | Q_1, Q_2, R_1, R_2 de R[X] | K[X] | énoncé du théorème ; nouvelle
ERREUR | R75 | exemples/II.tex | L4 p.10 | Q = 2X³+3X−1 (2 occurrences) | 2X²+3X−1 | division posée juste au-dessus
ERREUR | R119 | methodes/III.tex | L5 p.12 | vérifier que chaque racine de B est racine de P | ajouter : B scindé, multiplicités au moins égales | L3 p.5, méthode 16.5 ; nouvelle
ERREUR | R118 | methodes/III.tex | L5 p.12 | reste nul par (X−α)^p : racine d'ordre p | d'ordre au moins p | définition de la même page ; nouvelle
ERREUR | R118 | methodes/III.tex | L2 p.19 | « polynôme non nul de et α » | « non nul et α » | coquille
ERREUR | R109 | exemples/III.tex | L4 p.12 | P ∈ K[X] | P ∈ R[X] | la solution utilise la positivité de P(t)² ; nouvelle
ERREUR | R120 | preuves/III.tex | L2 p.31 | « en tant de racine » | « en tant que racine » | coquille
ERREUR | R128 | corps/III.tex | L5 p.14 | « on dit qe Pest scindé » | « que P est » | coquille
ERREUR | R134 | exemples/III.tex | L1 p.9 | X³+27 = (X−3)(…)(…) | (X+3)(…)(…) | la solution trouve la racine −3 ; nouvelle
ERREUR | R140 | preuves/III.tex | L1 p.10 | le coefficient de degré k est la somme des (−1)^k λ_{i1}…λ_{ik} | coefficient de degré n−k | formule du théorème ; nouvelle
ERREUR | R140 | corps/III.tex | L5 p.14 | σ_2 = α1α2+α2α3+…+αnα1 | somme sur tous les i<j | L1 p.10
ERREUR | R143 | exemples/III.tex | L1 p.11 | relations du polynôme X³−2X+5 | X³−3X+4 | σ_2 = −3 et σ_3 = −4 dans la même phrase, résultat final cohérent avec l'énoncé
ERREUR | R151 | preuves/IV.tex | L2 p.31 | « on en déduit que A ≠ 0 » | A' ≠ 0 | la phrase conclut sur deg A' ; nouvelle
ERREUR | R153 | preuves/IV.tex | L2 p.32 | AB = (X^{p+q})' | (AB)' = (X^{p+q})' | suite de l'égalité ; nouvelle
ERREUR | R153 | preuves/IV.tex | L1 p.4 | preuve étiquetée (iii) | (ii) | numérotation de l'énoncé ; nouvelle
ERREUR | R162 | corps/IV.tex | L5 p.11 | la formule ne convient pas pour le polynôme nul | elle convient aussi | L1 p.4 et L2 p.18, voir C4 ; nouvelle
ERREUR | R167 | preuves/IV.tex | L4 p.7 | dernier terme de Q divisé par i! | n! | terme (X−α)^{n−k}, P^{(n)} ; écriture correcte en L4 p.8
ERREUR | R170 | exemples/IV.tex | L4 p.11-12 | P^n(α) | P^{(n)}(α) | contexte de dérivées ; nouvelle
ERREUR | R196 | preuves/V.tex | L4 p.9 | P^{k−1}(α), P^k(α) | P^{(k−1)}(α), P^{(k)}(α) | contexte de dérivées ; nouvelle
ERREUR | R198 | exemples/V.tex | L4 p.11 | 5+3α+α²−2α−4 | α remplacé par j | α non défini
ERREUR | R201 | preuves/V.tex | L4 p.9 | Q_i = X²−2Re(z_i)+module² | X²−2Re(z_i)X+module² | développement qui précède
ERREUR | R193 | exemples/V.tex | L4 p.13 | Δ = −sin²(α) | −4 sin²(α) | racines cos α ± i sin α
ERREUR | R193 | exemples/V.tex | L4 p.13 | somme des racines = −3+i | 3−i | le coefficient de X² vaut −3+i
ERREUR | R206 | exemples/V.tex | L3 p.7 | (X−e^{iπ/3})(X−e^{2iπ/3}) = X²−X+1 et (X+e^{iπ/3})(X+e^{2iπ/3}) = X²+X+1 | (X−e^{iπ/3})(X+e^{2iπ/3}) et (X+e^{iπ/3})(X−e^{2iπ/3}) | « produits de facteurs conjugués » : le conjugué de e^{iπ/3} est −e^{2iπ/3} ; nouvelle
ERREUR | R218 | methodes/VI.tex | L3 p.8 | (X−a_i)P(X)/Q(X) | (X−α_i)P(X)/Q(X) | phrase précédente
ERREUR | R220 | exemples/VI.tex | L2 p.24 | c = 1/(3 j̄) | 1/(3 j̄²) | Q' = 3X² et c = conjugué de b ; nouvelle
ERREUR | R221 | exemples/VI.tex | L3 p.9 | 5X+7 | 5X+3 | identité de la même ligne
ERREUR | R232 | corps/VI.tex | L2 p.27 | R_1,…,R_p | R_1,…,R_q | produit indexé jusqu'à q
ERREUR | R244 | preuves/VII.tex | L1 p.13 | coefficients et polynômes dans C | dans K | énoncé sur K ; nouvelle

## Énoncés à compléter (règle « Énoncés rigoureux »)
Repérés par « énoncé à compléter » dans la colonne « décision ». Le cas le plus fréquent est l'hypothèse « P non nul », oubliée par L3, L4 ou L5 et donnée par L1 ou L2.

## Changements de notation prévus
Voir la fin de `notations.md`.

## Preuves absentes ou seulement évoquées
- R30 : renvoi au cas réel. R160 : récurrence seulement citée. R189 : « par récurrence », sans détail.
- R36, R194, R231, R232, R202, R32 : aucune preuve dans les sources.
- R200 : la preuve de L4 p.9 omet le degré au moins 3 ; celle de L2 p.34 est complète.

## Mise à niveau avec les prompts actuels (23/12/2026)
- Règle appliquée : la mention « (hors programme PTSI et PT) » est portée seulement si la notion est absente des deux programmes.
- Mention retirée : .
- Mention ajoutée (partie VII) : .
- Mention réécrite : .
- Tableau de Horner de R94 : remplacé par la figure, qui montre le même tableau.

## Règle « hors programme » précisée (23/12/2026)
- Sans mention : ce qui est écrit dans un programme, ce qui en découle directement, et les cas douteux. Avec mention : ce qu'un programme exclut noir sur blanc, et ce qui a son propre nom ou théorème sans figurer dans aucun programme.
- Mention retirée : R66, R69, R78, R154, R194, R195, R231, R232.
- Doute entre « découle du programme » et « hors programme », donc sans mention : R78, R194, R231, R232 (le programme dit seulement que la forme cherchée est fournie).
- Démonstrations exclues noir sur blanc par le programme, mention sur la démonstration seulement : R215.
