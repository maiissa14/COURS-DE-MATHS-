# Signalements : partie III

## Erreurs des sources (recopiées telles quelles dans le cours)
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
ERREUR | R87 | methodes/III.tex | L5 p.6 | dans la 2e ligne du tableau, coefficient dominant dans la 1re colonne (puis somme des lignes 1 et 2 en 3e ligne) | coefficient dominant écrit en 3e ligne, 1re cellule de la 2e ligne vide | le schéma de Horner de la même page place a_n en 3e ligne ; nouvelle
ERREUR | R119 | methodes/III.tex | L4 p.11 | (X−α)^k(X−β) divise P si P(β)=0 et les dérivées s'annulent en α (notée ici avec m) | ajouter l'hypothèse α ≠ β | faux si α = β ; nouvelle

## Figures à extraire
FIGURE FAITE (TikZ) | methodes/III.tex | R87 | III.A.3 Méthode de Horner | après le tableau de la méthode « Évaluer P(α) par la méthode de Horner » | L5 p.6 | accolades sous l'expression de Horner (valeurs intermédiaires)
FIGURE FAITE (TikZ) | methodes/III.tex | R87 | III.A.3 Méthode de Horner | après la figure précédente | L5 p.6 | schéma de Horner en tableau de trois lignes avec flèches
FIGURE FAITE (TikZ) | methodes/III.tex | R94 | III.B.2 Racine et divisibilité par X − α | après le tableau des coefficients de Q | L5 p.10 | tableau de Horner avec flèches obliques
FIGURE FAITE (TikZ) | exemples/III.tex | R148 | III.E.2 Polynôme d'interpolation | après le calcul de L_1 − L_3 | L1 p.12 | cinq courbes des polynômes de Lagrange L_0 à L_4
FIGURE FAITE (TikZ) | exemples/III.tex | R148 | III.E.2 Polynôme d'interpolation | après la figure précédente | L1 p.12 | courbe de sin(xπ/2) avec les points d'interpolation
FIGURE FAITE (TikZ) | exemples/III.tex | R148 | III.E.2 Polynôme d'interpolation | après la figure précédente | L1 p.12 | courbe de L_1 − L_3 avec les points d'interpolation

## Contradictions traitées
- C3 (R128) : énoncé principal de L1 et L2 (les constantes non nulles sont scindées) ; version « non constant » (L4) mentionnée en remarque.

## Énoncés complétés ou mixtes
- R97 (L5 p.11) : ajout de « P non nul » ; sans lui la formule du degré de Q n'a pas de sens.
- R112, R114, R116 (L3 p.2, L4 p.7, L5 p.12) : « P non nul », donné par L1 p.7 et L2 p.12-13.
- R122 (L2 p.14) : « non nul » dans la première partie (L1 p.8 le donne).
- R128 (L3 p.2, L4 p.8, L5 p.14) : scalaire non nul (L2 p.14).
- R135 (L2 p.15, L4 p.10) : degré au moins 1, P scindé, racines comptées avec multiplicité (L3 p.2).
- R136 (L5 p.14) : a_2 non nul, racines comptées avec multiplicité (L1 p.10).
- R137 (L5 p.14) : « comptées avec multiplicité » (L3 p.2 : « éventuellement confondues ») ; sinon l'équivalence est imprécise.
- R139 (L5 p.14) : a_3 non nul, racines comptées avec multiplicité (L1 p.10).
- R140 (L1 p.10, L5 p.14) : énoncé sur K avec P scindé (L5), L1 l'énonce dans C[X].
- R141 (L1 p.10-11) : cadre ajouté (n non nul, α_i dans K).
- R147 (L1 p.12) : « aucun autre polynôme de cette forme ne coïncide avec P » reformulé en unicité de l'écriture.

## Preuves
- R110 : la preuve de L1 p.9 (injectivité sur K entier) est adaptée à une partie infinie (même argument).
- R96 : seul le sens direct est démontré dans les sources.
- Sans preuve dans les sources : R83, R98, R100, R101, R122, R132, R137, propriété de R145.

## Exemples sans correction dans la source
- R97 (L5 p.11) ; R102 (L5 p.12 : conclusion seule). R117, R124, R125 sont de simples illustrations.

## Changements de notation
- A, B, λ_i, x_i des sources renommés en P, Q, α_i ; multiplicités r, k, p en m.
- R87 et R94 : b_k de L5 p.6 devient q_(k−1) ; x_0 devient α.
- R120 (preuves) : cofacteurs notés Q_1, Q_2, Q_3 ; multiplicité intermédiaire notée s.
- R119 : diviseur noté B (Q dans L3 p.5).
- III.D.3 : S et Π (s et p dans L2, L3 ; S et P dans L5), annoncé dans le cours.
- III.E : n est le nombre de points, annoncé dans le cours.
- R143 : x, y, z de la source conservés.

## Hors programme (mentions revues le 23/12/2026)
- Mention retirée (notion au programme de PTSI ou de PT) : R111.
- Mention réécrite en « (hors programme PTSI et PT) » : R81, R139, R140, R141, R142, R143, R144, R145, R146, R147, R148.
