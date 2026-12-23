# Signalements : partie IV

## Contradictions
- C4 (R162) : la formule de Taylor est énoncée pour tout P (L1 p.4, L2 p.18, L3 p.1) ; L5 p.11 exclut le polynôme nul. Énoncé principal = version majoritaire (programme) ; version de L5 citée en remarque.

## Énoncés complétés
- R150 (L1 p.4, L2 p.16, L4 p.3, L5 p.10) : ajout « lorsque K = R » au lien avec la dérivée des fonctions (L2 p.16 : A dans R[X] ; programme : « pour K = R »).
- R165 (L1 p.7, L2 p.18) : ajout « P non nul » et m dans N* (L1 p.7 définit la multiplicité pour P non nul ; L2 suppose P non constant).
- R166 (L5 p.13) : m au moins 1 au lieu de « k dans N » (L2 p.18 : r dans N*).
- R167 (L2 p.18, L3 p.2, L4 p.7, L5 p.13) : ajout « P non nul » (L1 p.7 : multiplicité définie pour P non nul ; sinon l'ordre n'existe pas).
- R171 (L4 p.11) : ajout « α et β distincts » (sans quoi les conditions ne donnent pas la divisibilité ; l'exemple R172 utilise 0 et 1).
- R176 (L3 p.5) : « degré inférieur à 1 » précisé en « inférieur ou égal à 1 » (méthode 16.4, même page : deg R au plus p − 1).

## Preuves esquissées ou seulement évoquées
- R156 (L2 p.17) : « par récurrence sur r », sans détail.
- R159, deuxième preuve (L1 p.4) : « récurrence » pour les dérivées d'ordre supérieur.
- R160 (L2 p.17) : récurrence seulement citée.
- R157, R158 : pas de preuve reprise (les sources disent seulement « par récurrence »).

## Changements de notation
- A, B (L2) renommés P, Q ; λ (L1) et a (L5) renommés α ; ordre de dérivation noté r ; multiplicité notée m (au lieu de r ou k).
- R153 : exposants des monômes notés i, j (au lieu de p, q) ; degré de Q noté d.
- R162, troisième preuve : monôme X^n (au lieu de X^p), degré de P noté d.
- R167, troisième preuve : B_1 et proposition 17.7 de L4 remplacés par les énoncés du cours (lien racine et divisibilité).

## Renvois vers d'autres parties
- methodes/IV.tex (M de R168) renvoie à la méthode R118 (partie III, label me:R118).

## Figures
- Aucune.

## Erreurs des sources (recopiées telles quelles)
ERREUR | R151 | preuves/IV.tex | L2 p.31 | « on en déduit que P ≠ 0 » (A ≠ 0 dans la source) | P' ≠ 0 | la phrase conclut sur deg P'
ERREUR | R153 | preuves/IV.tex | L2 p.32 | PQ = (X^{i+j})' (AB = (X^{p+q})' dans la source) | (PQ)' = (X^{i+j})' | suite de l'égalité
ERREUR | R153 | preuves/IV.tex | L1 p.4 | preuve étiquetée (iii) | (ii) | numérotation de l'énoncé
ERREUR | R162 | corps/IV.tex | L5 p.11 | la formule ne convient pas pour le polynôme nul | elle convient aussi | L1 p.4 et L2 p.18, voir C4
ERREUR | R167 | preuves/IV.tex | L4 p.7 | dernier terme de Q divisé par i! | n! | terme (X−α)^{n−m}, P^{(n)} ; écriture correcte en L4 p.8
ERREUR | R170 | exemples/IV.tex | L4 p.11-12 | P^n(α) | P^{(n)}(α) | contexte de dérivées

## Hors programme (mentions revues le 23/12/2026)

- Mention retirée avec la règle précisée (découle du programme, ou doute) : R154.
