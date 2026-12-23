# Signalements : partie V

## Contradictions traitées
- C3 (R190) : énoncé principal « tout polynôme non nul de C[X] est scindé » (L1, L2) ; la version de L4 (non constants) est mentionnée en remarque.

## Énoncés complétés ou précisés
- R181 (L2 p.19) : cadre « P ∈ K[X] irréductible, deg P ≥ 2, racine dans K » ; tiré de la remarque et de sa justification.
- R189 (L1 p.10, L4 p.8, L5 p.13) : ajout « P non nul » ; donné par L1.
- R191 (L2 p.21, L3 p.3, L4 p.8, L5 p.13) : ajout « P non nul » (L2), racines deux à deux distinctes et somme des multiplicités égale à deg P (L4).
- R196 : ajout « P non nul » ; un polynôme nul n'a pas de multiplicité définie (L1 p.7, définition).
- R201 (L2 p.21, L3 p.3, L4 p.9, L5 p.13) : ajout « P non nul » (L2) et « trinômes deux à deux distincts » (nécessaire à l'unicité de L3 ; les z_j de la preuve L4 sont les racines listées). La phrase de L5 est complétée par « à une constante multiplicative près ».

## Preuves absentes
- R186 (admis), R189, R191, R194, R202 : aucune preuve rédigée dans les sources fournies.
- R195 : seul le sens « P réel » est prouvé (L2 p.34).
- R200 : la deuxième preuve (L4 p.9) ne traite pas le degré au moins 3.

## Exemples
- Tous ont une correction. R183 : justification en une ligne (L2).
- L3 p.6 (exemple X^n − 1 dans C[X]) figure dans les passages mais sur aucune ligne de la partie V : non repris ici, à vérifier.

## Figures
- Aucune.

## Notations
- Facteurs et polynôme renommés dans les preuves R180 et R184 (A = BC devient P = AB) ; a du corrigé R206 noté a_4 ; Q_i de L4 écrit X² + β_j X + γ_j ; λ (L2 p.34) écrit z_1 ou α.

## Erreurs des sources (recopiées telles quelles)
ERREUR | R184 | preuves/V.tex | L2 p.34 | « Supposons H_0, …, H_{n−1} » | H_1, …, H_{n−1} | H_n n'est définie que pour n ≥ 1
ERREUR | R192 | methodes/V.tex | L4 p.12 | facteurs de la forme (x−α)^m | (X−α)^m | l'indéterminée est X
ERREUR | R193 | exemples/V.tex | L4 p.13 | Δ = −sin²(α) | −4 sin²(α) | racines cos α ± i sin α
ERREUR | R193 | exemples/V.tex | L4 p.13 | somme des racines = −3+i | 3−i | le coefficient de X² vaut −3+i
ERREUR | R196 | preuves/V.tex | L4 p.9 | P^{m−1}(α), P^{m}(α) (P^{k−1}, P^k dans la source) | P^{(m−1)}(α), P^{(m)}(α) | contexte de dérivées
ERREUR | R198 | exemples/V.tex | L4 p.11 | 5+3α+α²−2α−4 | α remplacé par j | α non défini
ERREUR | R201 | preuves/V.tex | L4 p.9 | X²−2Re(z_j)+|z_j|² | X²−2Re(z_j)X+|z_j|² | développement qui précède
ERREUR | R206 | exemples/V.tex | L3 p.7 | (X−e^{iπ/3})(X−e^{2iπ/3}) = X²−X+1 et (X+e^{iπ/3})(X+e^{2iπ/3}) = X²+X+1 | (X−e^{iπ/3})(X+e^{2iπ/3}) et (X+e^{iπ/3})(X−e^{2iπ/3}) | le conjugué de e^{iπ/3} est −e^{2iπ/3}

## Hors programme (mentions revues le 23/12/2026)

- Mention retirée avec la règle précisée (découle du programme, ou doute) : R194, R195.
