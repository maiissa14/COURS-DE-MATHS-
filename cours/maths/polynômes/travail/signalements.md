# Signalements : polynômes

## Partie I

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

## Partie II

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

## Partie III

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

## Partie IV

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

## Partie V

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

## Partie VI

# Signalements : partie VI

## Erreurs des sources (recopiées telles quelles dans le cours)
ERREUR | R218 | methodes/VI.tex | L3 p.8 | (X−λ_k)P(X)/Q(X) (source : (X−a_i)P(X)/Q(X), a_i renommé λ_k) | (X−α_k)P(X)/Q(X) | phrase précédente
ERREUR | R220 | exemples/VI.tex | L2 p.24 | c = 1/(3 j̄) | 1/(3 j̄²) | Q' = 3X² et c = conjugué de b
ERREUR | R221 | exemples/VI.tex | L3 p.9 | 5X+7 | 5X+3 | identité de la même ligne
ERREUR | R232 | corps/VI.tex | L2 p.27 | R_1,…,R_p | R_1,…,R_q | produit indexé jusqu'à q

## Énoncés complétés ou mixtes
- R215 (L2 p.23, L3 p.3) : unicité ajoutée d'après L3, avec ses hypothèses (fraction non nulle, irréductible, Q = produit unitaire des X−α_k). L'unicité n'a pas de preuve dans les sources.
- R217 (L2 p.23) : « sous les hypothèses du théorème de décomposition » explicité (cadre de la remarque).
- R223 (L2 p.26, L3 p.9) : cadre explicité (F = P/Q, pôle α_k de multiplicité m_k, G sans pôle en α_k).
- R226 (L3 p.9) : u, v réels et K = R explicités ; G non précisée par la source.
- R227 (L3 p.9-10) : la racine choisie est non réelle (le facteur est irréductible dans R[X]) ; Q = (X²+βX+γ)S.
- R229 (L3 p.10) : « en des valeurs simples (qui ne sont pas des pôles) », d'après L3 p.8 (« en des points non polaires »).
- R233 (L2 p.25) et R235 : méthodes dégagées des exemples ; « intervalle ne contenant aucun pôle » et α réel tirés du contexte.

## Points à vérifier
- R209 (L3 p.3) : « premiers entre eux » n'est défini dans aucune source.
- R210 : porte sur les fractions de R209 (hors programme PTSI et PT) mais n'est pas marquée hors programme au tableau.
- R229 (L3 p.10) : le « degré » d'une fraction rationnelle n'est pas défini.
- R222 (L2 p.25) : la remarque renvoie à l'exercice 20.28, absent des sources ; renvoi non recopié.
- R215 : la preuve renvoie à la partie III.E (polynômes de Lagrange), sans étiquette précise.

## Changements de notation
- R210 : multiplicité p renommée m.
- R223, R224 : a_0, …, a_{p−1} renommés λ_{k,m_k}, …, λ_{k,1} ; Q chapeau renommé Q_k.
- R227 : b_0 + c_0 X renommé uX+v ; cofacteur noté S.
- R221 : a_1, a_2 renommés λ_1, λ_2.
- R232 : r_k, a_{k,ℓ}, b_{k,ℓ} renommés m_k, u_{j,ℓ}, v_{j,ℓ}.
- R234 : primitive notée Φ (F est réservée aux fractions rationnelles).
- R225, R228, R230 : lettres a, b, c, d, a_0, b_0, b_1, c_0, d_0 de la source gardées.

## Figures
Aucune.

## Hors programme (mentions revues le 23/12/2026)
- Mention réécrite en « (hors programme PTSI et PT) » : R209, R215.
- Mention retirée avec la règle précisée (découle du programme, ou doute) : R231, R232.

## Partie VII

# Signalements : partie VII

## Erreurs des sources (recopiées telles quelles)
ERREUR | R244 | preuves/VII.tex | L1 p.13 | coefficients et polynômes dans C | dans K | énoncé sur K, preuve sur C

## Changements de notation
- VII.A : coefficient dominant a_n et racines α_1, …, α_n (λ_i dans L1).
- VII.B : A matrice, n sa taille, Π polynôme annulateur (annoncé). Dans l'exemple R247, le polynôme annulateur P de L1 est noté Π.
- VII.C : p nombre premier (annoncé). R248 : 𝕂 désigne un corps quelconque (annoncé).

## Écarts et précisions
- R237 : L1 ne précise pas que les n+1 points x_i sont distincts ; texte gardé sans ajout.
- R243 : vérification laissée au lecteur dans la source, non rédigée.
- R245 : méthode composée à partir de la démonstration de L1 p.13 et des exemples R246 et R247.
- R252 : « +1 » écrit avec la barre (1 de F_p), comme dans le reste du paragraphe.

## Hors programme (mentions revues le 23/12/2026)
- Mention « (hors programme PTSI et PT) » ajoutée : R237, R238, R239, R240, R241, R242, R243, R244, R245, R246, R247, R248, R249, R250, R251, R252, R253.

## Partie conversion

# Signalements de conversion : polynômes

## Pages relues en image
- L1 : 1 à 14 (sommes, indices, surlignements, tildes et matrices abîmés à l'extraction)
- L2 : 2 à 19 et 21 à 35 (symboles Σ, ∏, ≠, ↦ illisibles) ; 20 sur planche réduite seulement ; 1 sur planche réduite
- L3 : 1 à 10 (scan) ; L4 : 1 à 13 (scan)
- L5 : 6, 7, 9, 10, 11, 14 ; 1-5, 8, 12, 13 sur planche réduite (figures). Caractères de la police Symbol (α, ∈, ≠…) rétablis par script.

## Pages illisibles
Aucune.

## Figures
- L1 : p.4 (flèche d'annotation), p.12 (3 : courbes de Lagrange, sin(xπ/2), L1−L3)
- L2 : p.2 (pastille « 20 »), p.10 (division posée). Les petites icônes de marge (renvois de page) ne sont pas balisées.
- L3 : p.5 (division posée)
- L4 : p.10 (division posée)
- L5 : p.5 (cercle rouge), p.6 (accolades ; schéma de Horner), p.9 (disposition de la division), p.10 (tableau de Horner ; flèche)

## Erreurs ou incohérences des sources (recopiées telles quelles)
ERREUR | R1 | — | L1 p.11 | énoncé sur X³−3X+4, preuve sur X³−2X+5 | à trancher | relations écrites pour X³−2X+5
ERREUR | R2 | — | L3 p.8 | (X−a_i)F(X)=(X−a_i)P(X)/Q(X) | (X−α_i) | phrase précédente : « par (X−α_i) »
ERREUR | R3 | — | L3 p.9 | X²+2X+5=1×(X²−3X+2)+5X+7 | 5X+3 | identité de la même ligne
ERREUR | R4 | — | L4 p.7 | dernier terme de Q divisé par i! | n! | terme (X−α)^{n−k}, P^{(n)}
ERREUR | R5 | — | L4 p.9 | Q_i=X²−2Re(z_i)+|z_i|² | X²−2Re(z_i)X+|z_i|² | développement qui précède
ERREUR | R6 | — | L4 p.10 | Q=2X³+3X−1 | 2X²+3X−1 | division posée juste au-dessus
ERREUR | R7 | — | L4 p.11 | P(j)=…=5+3α+α²−2α−4 | α remplacé par j | α non défini
ERREUR | R8 | — | L4 p.13 | Δ=−sin²(α) | −4 sin²(α) | racines cos α ± i sin α
ERREUR | R9 | — | L4 p.13 | somme des racines = −3+i | 3−i | coefficient de X² égal à −3+i
ERREUR | R10 | — | L2 p.27 | polynômes R1,…,Rp | R1,…,Rq | produit indexé jusqu'à q
ERREUR | R11 | — | L2 p.31 | « en tant de racine » | « en tant que racine » | coquille
ERREUR | R12 | — | L2 p.19 | « polynôme non nul de et α » | « non nul et α » | coquille
ERREUR | R13 | — | L5 p.5 | (a0;…;an) ∈ K^n pour un (n+1)-uplet | K^{n+1} | même page, « Notation »
ERREUR | R14 | — | L5 p.14 | σ2=α1α2+α2α3+…+αnα1 | somme sur tous les i<j | L1 p.10
ERREUR | R15 | — | L5 p.14 | « on dit qe Pest scindé » | « que P est » | coquille

