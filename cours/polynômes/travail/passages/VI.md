# Dossier de la partie VI

## Plan

I. Ensemble des polynômes à une indéterminée
II. Divisibilité et division euclidienne
III. Fonctions polynomiales et racines
IV. Multiplicité et polynômes scindés
V. Dérivation
VI. Factorisation dans C[X] et R[X]
  A. Polynômes irréductibles
    1. Définition et premiers exemples
    2. Décomposition en produit d'irréductibles
  B. Factorisation dans C[X]
    1. Théorème de d'Alembert-Gauss
    2. Irréductibles et factorisation
    3. Divisibilité et racines complexes
  C. Factorisation dans R[X]
    1. Racines complexes d'un polynôme réel
    2. Irréductibles et factorisation
    3. Factoriser en pratique
VII. Décomposition en éléments simples
VIII. Compléments

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base (R ou C) | $\mathbb{K}$ | K gras (L4, L5) |
| global | indéterminée | $X$ | |
| global | polynômes quelconques | $P, Q$ | A, B (L2) hors division |
| global | dividende et diviseur | $A, B$ | |
| global | degré | $\deg(P)$ | d°P (L3) |
| global | coefficients de P | $a_k$ | |
| global | coefficients de Q | $b_k$ | |
| global | scalaires d'une combinaison linéaire | $\lambda, \mu$ | |
| global | racine d'un polynôme | $\alpha$ | λ (L1), a (L5), x_i (L3) |
| global | racines distinctes | $\alpha_1,\dots,\alpha_r$ | λ_i (L1), β_k (L2) |
| global | multiplicité d'une racine | $m$ | p, r (L2), k (L3, L4), p (L5) |
| global | multiplicités des racines distinctes | $m_1,\dots,m_r$ | r_i (L2), p_i (L3, L5), k_i (L4) |
| global | fonction polynomiale associée | $\widetilde{P}$ | P (L3, L4) |
| global | divise | $B \mid A$ | |
| global | polynôme dérivé d'ordre k | $P^{(k)}$ | |
| global | polynômes de degré au plus n | $\mathbb{K}_n[X]$ | |
| global | intervalle d'entiers | $\llbracket 0,n \rrbracket$ | [0;n] (L5) |
| global | polynôme conjugué | $\overline{P}$ | |
| IV, VI | racines n-ièmes de l'unité | $\mathbb{U}_n$ | |
| VI | facteur irréductible réel de degré 2 | $X^2+\beta_j X+\gamma_j$ | Q_i (L4) |
| VI | exposant d'un facteur irréductible de degré 2 | $q_j$ | s_k (L2), ℓ_i (L4) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | définir un polynôme comme expression a_0+a_1X+…+a_nX^n ; la construction par les suites reste au I.A.4 seulement |
| D2 | toutes | - | deg(0) = -∞, avec -∞ + n = -∞ ; le polynôme nul n'a ni coefficient dominant ni ordre de multiplicité |
| D4 | IV, VI | R129, R130, R193 | un polynôme scindé est non nul ; les constantes non nulles sont scindées (L1, L2). L4 demande non constant : simple convention |
| D7 | IV, VI | R133 | factorisation de X^n-1 faite au IV.B.1 ; le VI.B y renvoie |
| D12 | VI | R210 | L4 p.9 : lire le facteur $X^2-2\operatorname{Re}(z_i)X+z_i\overline{z_i}$ |
| D13 | V, VI | R204, R179 | L4 écrit P^k pour la dérivée d'ordre k : écrire P^{(k)} |
| D14 | VI | R194, R210 | L3 énonce la factorisation pour tout P : prendre P non nul |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-650 | K est R ou C |
| L2:l30-1830 | K est R ou C |
| L3:l1-516 | K est R ou C |
| L4:l1-692 | K est R ou C |
| L5:l149-873 | K est R ou C |

## Énoncés des autres parties (pour les renvois)

R4 Égalité de deux polynômes et identification des coefficients
R16 K[X] est un espace vectoriel
R17 Règles de calcul de l'addition : commutativité, associativit
R18 Anneau commutatif K[X] : règles de calcul du produit
R20 Formule du binôme
R21 Identités remarquables
R22 Formule de Bernoulli pour P^n - Q^n
R25 Construction : somme, produit, multiplication par un scalair
R27 Construction : X comme suite et écriture polynomiale unique
R36 Degré d'une somme, cas d'égalité
R37 Degré d'un produit
R38 Degré de λP
R44 Inclusions entre les K_n[X]
R45 Stabilité de K_n[X] par combinaison linéaire, sous-espace ve
R46 Intégrité de K[X] : produit de facteurs nul
R48 Simplification par un polynôme non nul
R50 Valuation d'une somme et d'un produit
R53 Composée d'une combinaison linéaire et d'un produit
R54 Degré d'une composée
R61 Degré d'un diviseur d'un polynôme non nul
R62 Divisibilité d'une combinaison linéaire de multiples
R63 Divisibilité et produits, puissances
R64 Divisibilité et multiplication du diviseur par un scalaire n
R65 Réflexivité et transitivité de la divisibilité
R67 Relation d'ordre sur les polynômes unitaires ou nuls
R68 Théorème de la division euclidienne
R75 Divisibilité et reste nul
R77 Divisibilité dans C[X] de polynômes réels
R79 Évaluation d'une combinaison linéaire et d'un produit
R84 Fonction associée à une composée de polynômes
R87 Reste de la division euclidienne par X-α
R89 Racine et divisibilité par X-α
R94 Divisibilité par le produit des X-α_i, racines distinctes
R96 Un polynôme de degré n a au plus n racines distinctes
R97 Polynôme nul : n+1 racines ou une infinité de racines
R100 Polynôme de degré n ayant n racines distinctes
R102 Un polynôme est déterminé par sa fonction polynomiale
R111 Polynôme d'interpolation de Lagrange de degré minimal
R113 Détermination d'un polynôme par ses valeurs
R116 Caractérisation de l'ordre par P = (X-α)^m Q et Q(α) non nul
R120 Factorisation par les racines avec multiplicités
R124 Au plus deg P racines comptées avec multiplicité
R125 Polynôme de K_n[X] ayant n+1 racines comptées avec multiplic
R130 Scindé si et seulement si la somme des ordres vaut le degré
R131 Polynôme de K_n[X] ayant n racines distinctes : scindé
R135 Somme et produit des racines d'un polynôme scindé
R136 Somme et produit des racines en degré 2
R137 Système somme-produit : deux nombres de somme et produit don
R139 Relations coefficients-racines en degré 3
R140 Relations coefficients-racines en degré n, fonctions symétri
R142 Polynôme dont les racines ont des fonctions symétriques donn
R146 Lien avec la dérivée de la fonction polynomiale réelle
R147 Degré du polynôme dérivé, polynômes de dérivé nul
R148 Majoration du degré du polynôme dérivé
R149 Linéarité de la dérivation
R151 Dérivée d'un produit
R153 Dérivée d'une composée
R155 Dérivées successives de X^n
R157 Linéarité de la dérivée d'ordre r
R158 Expression de la dérivée d'ordre p d'un polynôme
R159 Degré du polynôme dérivé d'ordre r, cas nul
R160 Majoration du degré du dérivé d'ordre r
R162 Formule de Leibniz
R163 Formule de Taylor polynomiale
R165 Formule de Mac-Laurin, coefficients par les dérivées en 0
R167 Racine d'ordre r de A : racine d'ordre r-1 de A'
R168 Racine d'ordre au moins r et dérivées successives nulles
R169 Caractérisation de l'ordre exact par les dérivées successive
R224 Partie entière d'une fonction rationnelle
R227 Décomposition en éléments simples, dénominateur scindé à rac
R229 Autre expression du coefficient relatif à un pôle simple
R245 Décomposition en éléments simples, dénominateur scindé
R246 Décomposition en éléments simples d'une fonction rationnelle
R253 Polynôme annulateur : polynômes en A et inversibilité
R262 Toute fonction de F_p dans F_p est polynomiale

## Erreurs des sources déjà repérées

ERREUR | R215 | - | L3 p.7 | (X-e^{iπ/3})(X-e^{2iπ/3}) = X^2-X+1 et (X+e^{iπ/3})(X+e^{2iπ/3}) = X^2+X+1 | (X-e^{iπ/3})(X+e^{2iπ/3}) = X^2-X+1 et (X+e^{iπ/3})(X-e^{2iπ/3}) = X^2+X+1 | le conjugué de e^{iπ/3} est -e^{2iπ/3}
ERREUR | R198 | - | L4 p.13 | Δ = -sin^2(α) | Δ = -4sin^2(α) | Δ = 4cos^2(α)-4
ERREUR | R199 | - | L4 p.13 | la somme des racines vaut -3+i | la somme des racines vaut 3-i | somme = -a_{n-1}/a_n, d'où 1+1+(1-i)
ERREUR | R208 | - | L4 p.11 | P(j) = 5+3α+α^2-2α-4 | P(j) = 5+3j+j^2-2j-4 = j^2+j+1 = 0 | α mis pour j

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R180 | Polynôme irréductible | définition | L2:l950-958,L2:l966-970,L4:l213-215,L5:l475-479 | VI.A.1 | mixte |
| R181 | Analogie avec les nombres premiers | remarque | L2:l960-964 | VI.A.1 | garder L2 |
| R182 | Préciser le corps : irréductible dans K[X] | mise en garde | L5:l485 | VI.A.1 | garder L5 |
| R183 | Tout polynôme de degré 1 est irréductible | propriété + preuve | L2:l972-976,L4:l217,L5:l481-483 | VI.A.1 | mixte |
| R184 | Un irréductible de degré au moins 2 n'a pas de racine | propriété + preuve | L2:l980-982 | VI.A.1 | garder L2 |
| R185 | X^2+1 : irréductible dans R[X], pas dans C[X] | exemple | L2:l987 | VI.A.1 | garder L2 |
| R186 | (X^2+1)^2 : sans racine réelle, mais pas irréductible | exemple | L2:l989 | VI.A.1 | garder L2 |
| R187 | Tout polynôme non constant est produit d'irréductibles | théorème + preuve | L2:l993-999,L2:l1727-1735 | VI.A.2 | garder L2 |
| R188 | Montrer que Q divise P par les décompositions en irréductibles | méthode | L3:l239 | VI.A.2 | garder L3 |
| R189 | Théorème de d'Alembert-Gauss | théorème | L1:l469-473,L2:l1001-1007,L3:l132-134,L4:l382-384,L5:l754-759 | VI.B.1 | démonstration HP PT/PTSI |
| R190 | Histoire du théorème de d'Alembert-Gauss | remarque | L5:l761 | VI.B.1 | garder L5 |
| R191 | Le théorème est faux sur R | mise en garde | L1:l475,L2:l1009-1011 | VI.B.1 | mixte |
| R192 | Polynômes irréductibles de C[X] | proposition + preuve | L2:l1013-1019,L3:l146-149,L4:l408 | VI.B.2 | mixte |
| R193 | Tout polynôme non nul de C[X] est scindé | corollaire + preuve | L1:l471-473,L2:l1021-1025,L4:l396-398,L5:l827-829 | VI.B.2 | mixte |
| R194 | Factorisation dans C[X] | théorème | L2:l1040-1050,L3:l136-140,L4:l400-406,L5:l763-765 | VI.B.2 | à compléter : polynôme non nul, unicité à l'ordre près |
| R195 | Factoriser un polynôme dans C[X] | méthode | L3:l256-276,L4:l588-598,L5:l767,L5:l809-811 | VI.B.2 | mixte |
| R196 | Factorisation de X^4+1 dans C[X] | exemple | L4:l600-606,l620-632,L2:l1067-1071 | VI.B.2 | mixte |
| R197 | Factorisation de X^3-1 dans C[X] | exemple | L4:l608-610,l634-639 | VI.B.2 | garder L4 |
| R198 | Factorisation de X^2-2X cos α+1 dans C[X] | exemple | L4:l612-614,l641-647 | VI.B.2 | garder L4 |
| R199 | Factorisation de X^3+(-3+i)X^2+(3-2i)X-1+i | exemple | L4:l616-618,l649-650 | VI.B.2 | garder L4 |
| R200 | Un polynôme de degré n : trois façons de le connaître | remarque | L1:l536-552 | VI.B.2 | garder L1 |
| R201 | Divisibilité dans C[X] et comparaison des multiplicités | théorème | L1:l477-481 | VI.B.3 | à compléter : preuve par les factorisations |
| R202 | Polynôme réel caractérisé par la conjugaison des valeurs | proposition | L4:l410-416 | VI.C.1 | à compléter : preuve dans les deux sens |
| R203 | Racines conjuguées d'un polynôme réel : même multiplicité | théorème + preuve | L1:l358,L1:l360-367,L2:l938-946,L4:l418,L4:l420-424,L5:l791-801 | VI.C.1 | garder L1 |
| R204 | Racines conjuguées : preuve par les dérivées successives | preuve | L2:l1721-1725,L4:l426-431 | VI.C.1 | autre preuve de R203 |
| R205 | Faux pour un polynôme à coefficients complexes | mise en garde | L4:l435-439 | VI.C.1 | garder L4 |
| R206 | X^2+1 divise X^n+1 si et seulement si n ≡ 2 [4] | exemple | L1:l389,L1:l391-395 | VI.C.1 | garder L1 |
| R207 | Montrer qu'un irréductible réel de degré 2 divise P | méthode | L4:l525 | VI.C.1 | garder L4 |
| R208 | X^2+X+1 divise 5X^6+3X^4+X^2-2X-4 | exemple | L4:l535-549 | VI.C.1 | garder L4 |
| R209 | Polynômes irréductibles de R[X] | proposition + preuve | L2:l1027-1038,L2:l1737-1749,L3:l146,l150-151,L4:l441-443,L4:l453 | VI.C.2 | mixte |
| R210 | Factorisation dans R[X] | théorème + preuve | L2:l1052-1060,L3:l136,l142-144,L4:l445-451,L4:l455-469,L5:l803-807 | VI.C.2 | à compléter : polynôme non nul, unicité à l'ordre près |
| R211 | Polynôme réel de degré impair : au moins une racine réelle | corollaire | L4:l473-475 | VI.C.2 | à compléter : preuve par la factorisation dans R[X] |
| R212 | Factoriser un polynôme dans R[X] | méthode | L2:l1064,L3:l298-308,L4:l652-660,L5:l809,l812 | VI.C.3 | mixte |
| R213 | Factorisation de X^4+1 dans R[X] | exemple | L2:l1067-1077,L4:l662-668,l682-692 | VI.C.3 | mixte |
| R214 | Factorisation de X^3-1 dans R[X] | exemple | L4:l662-680 | VI.C.3 | garder L4 |
| R215 | Factorisation de X^4+X^2+1 dans R[X] par les racines complexes | exemple | L3:l311-347 | VI.C.3 | garder L3 |
| R216 | Factorisation de X^4+X^2+1 par une identité remarquable | exemple | L3:l349-357 | VI.C.3 | garder L3 |

# Extraits des sources

## L1 p. 7, lignes 350-375
Exemple 1 est de multiplicité 2 dans le polynôme $P = X^4 + 3X^3 - 3X^2 - 7X + 6$, car d'abord $P(1) = 1 + 3 - 3 - 7 + 6 = 0$, ensuite $P' = 4X^3 + 9X^2 - 6X - 7$ donc $P'(1) = 0$, et enfin $P'' = 12X^2 + 18X - 6$ donc $P''(1) = 24 \neq 0$.

Soient $A, B \in \mathbb{K}[X]$ avec $B \neq 0$. On l'a vu, le reste de la division euclidienne de $A$ par $B$ peut être calculé à partir des racines de $B$. Pour $B = (X - 2)^3 (X + 3)$, cette division s'écrit $A = (X - 2)^3 (X + 3)Q + aX^3 + bX^2 + cX + d$ pour certains $Q \in \mathbb{R}[X]$ et $a, b, c, d \in \mathbb{R}$. On n'obtient que deux équations linéaires en évaluant en 2 et $-3$ alors qu'il nous en faut quatre pour calculer $a, b, c$ et $d$, mais la multiplicité de 2 dans $B$ cache deux équations supplémentaires. Pour les faire surgir, on dérive! Le réel 2 est de multiplicité au moins 3 dans $BQ = (X - 2)^3 (X + 3)Q$, donc au moins 2 dans $(BQ)'$ et au moins 1 dans $(BQ)''$. Deux nouvelles équations en découlent: $A'(2) = 12a + 4b + c$ et $A''(2) = 12a + 2b$, et on conclut en résolvant un système linéaire $4 \times 4$.

Exemple Pour tout $n \in N^{*}$, le reste de la division euclidienne de $X^{n}$ par $X(X-1)^{2}$ vaut $(n-1)X^{2} - (n-2)X$.

Démonstration La division euclidienne étudiée s'écrit $X^n = X(X - 1)^2 Q + aX^2 + bX + c$ pour certains $Q \in \mathbb{R}[X]$ et $a, b, c \in \mathbb{R}$. Évaluons en 0: $c = 0$, puis en 1: $a + b + c = 1$. Ainsi $a + b = 1$ et $c = 0$, mais il nous manque une équation. Dérivons puis évaluons en 1, sachant que 1 est de multiplicité 2 dans $X(X - 1)^2 Q$ : $2a + b = n$. Après calcul: $a = n - 1$, $b = 2 - n$ et $c = 0$.

Théorème (Racines complexes d'un polynôme réel) Soient $P \in \mathbb{R}[X]$ — à coefficients réels, donc — et $\lambda \in \mathbb{C}$. Alors $\lambda$ et $\overline{\lambda}$ ont la même multiplicité dans $P$.

<!-- p. 8 -->
Démonstration L'application $T \longmapsto \overline{T}$ est un automorphisme d'anneau de C[X], donc pour tout $k \in N$ :

$$
\begin{array}{l l} (X - \lambda)^{k} \text {divise} P & \iff \exists Q \in \mathbb {C} [ X ], \quad P = (X - \lambda)^{k} Q \\ & \iff \exists Q \in \mathbb {C} [ X ], \quad \overline {{P}} = \left(X - \overline {{\lambda}}\right)^{k} \overline {{Q}} \end{array} \qquad \Longleftrightarrow \qquad \begin{array}{l l} \exists Q \in \mathbb {C} [ X ], \quad \overline {{P}} = \overline {{(X - \lambda)^{k} Q}} \\ & \iff \left(X - \overline {{\lambda}}\right)^{k} \text {divise} \overline {{P}}, \end{array}
$$

donc en effet, $\lambda$ et $\overline{\lambda}$ ont la même multiplicité dans P.

### 3.2 NOMBRE MAXIMAL DE RACINES

On dit souvent qu'on factorise par les racines, mais en réalité, ce ne sont pas les racines $\lambda$ qu'on met en facteur, ce sont les polynômes $X - \lambda$.

Théorème (Factorisation par les racines) Soient $P \in \mathbb{K}[X]$ non nul et $\lambda_1, \ldots, \lambda_r$ des racines distinctes de $P$ de multiplicités respectives $m_1, \ldots, m_r$. Alors $(X - \lambda_1)^{m_1} \ldots (X - \lambda_r)^{m_r}$ divise $P$. En particulier, $m_1 + \ldots + m_r \leqslant \deg(P)$.

Démonstration Montrons par récurrence que pour tout $k \in [[1, r]]$, $(X - \lambda_1)^{m_1} \ldots (X - \lambda_k)^{m_k}$ divise $P$.

## L1 p. 8, lignes 381-403
— Dans ces conditions, $P = (X - \lambda_1)^{m_1} \ldots (X - \lambda_k)^{m_k} A$ pour un certain $A \in \mathbb{K}[X]$.

— Ensuite, si on note $\alpha$ la multiplicité de $\lambda_{k+1}$ dans $A$, $A = (X - \lambda_{k+1})^\alpha B$ pour un certain $B \in \mathbb{K}[X]$ avec $B(\lambda_{k+1}) \neq 0$. Et comme $(X - \lambda_{k+1})^\alpha$ divise $A$, il divise aussi $P$, donc $\alpha \leqslant m_{k+1}$.

— Enfin, $P = (X - \lambda_{k+1})^{m_{k+1}} C$ pour un certain $C \in \mathbb{K}[X]$ avec $C(\lambda_{k+1}) \neq 0$.

Il découle de ces trois points que: $(X - \lambda_1)^{m_1} \ldots (X - \lambda_k)^{m_k}(X - \lambda_{k+1})^\alpha B = (X - \lambda_{k+1})^{m_{k+1}} C$. Divisions par $(X - \lambda_{k+1})^\alpha$ grâce à l'intégrité de $\mathbb{K}[X]$: $(X - \lambda_1)^{m_1} \ldots (X - \lambda_k)^{m_k} B = (X - \lambda_{k+1})^{m_{k+1}-\alpha} C$. Or le polynôme de gauche n'admet pas $\lambda_{k+1}$ pour racine, donc celui de droite non plus, donc $\alpha = m_{k+1}$. Conclusion: $(X - \lambda_{k+1})^{m_{k+1}}$ divise $A$, donc $(X - \lambda_1)^{m_1} \ldots (X - \lambda_{k+1})^{m_{k+1}}$ divise $P$.

Exemple À quelle condition nécessaire et suffisante sur $n \in \mathbb{N}$ le polynôme $X^2 + 1$ divise-t-il $X^n + 1$? Réponse: $n \equiv 2$ [4].

Démonstration $X^2 + 1$ divise $X^n + 1 \iff i$ et $-i$ sont racines de $X^n + 1$ $\iff i$ est racine de $X^n + 1$ car $X^n + 1$ est à coefficients réels $\iff i^n + 1 = 0$ $\iff e^{\frac{i n\pi}{2}} = e^{i\pi} \iff \frac{n\pi}{2} \equiv \pi[2\pi] \iff n \equiv 2$ [4].

Dans cette chaîne d'équivalences, le théorème de factorisation par les racines justifie l'implication:

$i$ et $-i$ sont racines de $X^n + 1 \implies X^2 + 1$ divise $X^n + 1$.

Exemple Le polynôme $(X-1)^4 X^2(X+2)$ possède en tout trois racines distinctes, à savoir 1 de multiplicité 4, 0 qui est double et $-2$ qui est simple. On dit en revanche qu'il possède $7 = 4 + 2 + 1$ racines comptées avec multiplicité.

Théorème (Rigidité de $\mathbb{K}[X]$) Un polynôme NON NUL $P \in \mathbb{K}[X]$ possède au plus deg($P$) racines comptées avec multiplicité. En particulier, seul le polynôme nul possède une infinité de racines.

### × Attention!

En dépit des apparences, ce théorème est l'un des plus importants du chapitre!

## L1 p. 9, lignes 461-489
$$
\Longleftrightarrow \exists k \in [ [ 0, 2 ] ], r = 3 \mathrm{e}^{\frac {\mathrm{i} \pi}{3} + \frac {2 \mathrm{i} k \pi}{3}}.
$$

Les racines complexes de $X^{3} + 27$ sont ainsi $3 e^{\frac{1\pi}{3}}$ pour k = 0, -3 pour k = 1 et $3 e^{-\frac{1\pi}{3}}$ pour k = 2. Ces trois racines sont distinctes et $X^{3} + 27$ est de degré 3, donc scindé sur C à racines simples, et par ailleurs unitaire.

<!-- p. 10 -->
Mais finalement, tout polynôme possède-t-il une racine ? Question essentielle à laquelle nous n'avons pas encore répondu. La réponse affirmative suivante est un théorème majeur de l'algèbre.

Théorème (Théorème de d'Alembert-Gauss) Tout polynôme non constant de $\mathbb{C}[X]$ possède une racine COMPLEXE. A fortiori, tout polynôme non nul de $\mathbb{C}[X]$ est scindé sur $\mathbb{C}$.

Démonstration Nous démontrerons la première partie du théorème au chapitre « Topologie de R et C ». Le caractère scindé de tout polynôme non nul de C[X] en découle aisément par récurrence.

✗ Attention ! Le théorème est faux sur R — un polynôme non nul de R[X] peut ne pas avoir de racine RÉELLE, par exemple le polynôme $X^{2} + 1$.

Les multiplicités sont aux polynômes ce que les valuations p-adiques sont aux entiers. Le critère de divisibilité qui suit se démontre ainsi dans $C[X]$ comme son analogue dans Z.

Théorème (Divisibilité dans $\mathbb{C}[X]$ et racines) Soient $A, B \in \mathbb{C}[X]$ non nuls. Alors $A$ divise $B$ si et seulement si pour tout $\lambda \in \mathbb{C}$, la multiplicité de $\lambda$ dans $A$ est inférieure à sa multiplicité dans $B$.

Ce théorème ramène toute question de divisibilité à une comparaison de multiplicités, mais une telle réduction n'est possible que dans $\mathbb{C}[X]$ car grâce au théorème de d'Alembert-Gauss, on connaît tout d'un polynôme complexe quand on connaît son coefficient dominant, ses racines et leurs multiplicités. Ici, les coefficients dominants ne servent à rien car la relation de divisibilité n'y est pas sensible.

### 3.4 RELATIONS COEFFICIENTS-RACINES

Le théorème de d'Alembert-Gauss nous permet d'explorer dans ce paragraphe quelques relations universelles liant les coefficients d'un polynôme de $\mathbb{C}[X]$ à ses racines.

- Polynômes de degré 2 : Soit $P = a_2X^2 + a_1X + a_0 \in \mathbb{C}[X]$ de racines $\lambda_1$ et $\lambda_2$ comptées avec multiplicité. Alors : $P = a_2(X - \lambda_1)(X - \lambda_2) = a_2X^2 - a_2(\lambda_1 + \lambda_2)X + a_2\lambda_1\lambda_2$, donc après identification : $\lambda_1 + \lambda_2 = -\frac{a_1}{a_2}$ et $\lambda_1\lambda_2 = \frac{a_0}{a_2}$.

- Polynômes de degré 3 : Soit $P = a_3X^3 + a_2X^2 + a_1X + a_0 \in \mathbb{C}[X]$ de racines $\lambda_1, \lambda_2, \lambda_3$ comptées avec multiplicité. Alors : $P = a_3(X - \lambda_1)(X - \lambda_2)(X - \lambda_3) = a_3X^3 - a_3(\lambda_1 + \lambda_2 + \lambda_3)X^2 + a_3(\lambda_1\lambda_2 + \lambda_1\lambda_3 + \lambda_2\lambda_3)X - a_3\lambda_1\lambda_2\lambda_3$, donc après identification : $\lambda_1 + \lambda_2 + \lambda_3 = -\frac{a_2}{a_3}, \quad \lambda_1\lambda_2\lambda_3 = -\frac{a_0}{a_3} \quad \text{et} \quad \lambda_1\lambda_2 + \lambda_1\lambda_3 + \lambda_2\lambda_3 = \frac{a_1}{a_3}$.

## L1 p. 11, lignes 528-560
Vous verrez ci-dessous qu'on arrive au résultat sans jamais avoir eu la moindre idée de ce que valent x, y et z.

Démonstration Il s'agit de calculer explicitement les coefficients du polynôme $(X - xy)(X - xz)(X - yz)$. Posons pour cela $\sigma_{1} = x + y + z$, $\sigma_{2} = xy + yz + zx$ et $\sigma_{3} = xyz$. Les relations coefficients-racines du polynôme $X^{3} - 2X + 5$ s'écrivent : $\sigma_{1} = 0$, $\sigma_{2} = -3$ et $\sigma_{3} = -4$, donc :

$$
\begin{array}{r} (X - x y) (X - x z) (X - y z) = X^{3} - (x y + x z + y z) X^{2} + \big (x^{2} y z + x y^{2} z + x y z^{2} \big) X - x^{2} y^{2} z^{2} \\ = X^{3} - \sigma_{2} X^{2} + \sigma_{1} \sigma_{3} X - \sigma_{3}^{2} = X^{3} + 3 X^{2} - 16. \end{array}
$$

### 4 UN POLYNÔME, C'EST COMBIEN D'INFORMATIONS?

### 4.1 RÉSUMÉ DU CHAPITRE ET PERSPECTIVES

Donnons-nous un polynôme $P \in \mathbb{C}[X]$ non nul de degré $n$. Que suffit-il de connaître pour connaître $P$ entièrement? On peut répondre de trois manières à cette question.

— Par définition, P est entièrement déterminé par ses coefficients : $P = a_{n}X^{n} + \ldots + a_{1}X + a_{0}$.

— D'après le théorème de d'Alembert-Gauss, $P$ est entièrement déterminé par son coefficient dominant et de ses racines complexes comptées avec multiplicité : $P = a_{n}(X - \lambda_{1})\ldots (X - \lambda_{n})$.

— D'après la théorie des polynômes d'interpolation de Lagrange du prochain paragraphe, P est entièrement déterminé par la donnée de $n + 1$ valeurs $P(x_{1}), \ldots, P(x_{n+1})$.

Dans les trois cas, P est entièrement déterminé par une collection de $n + 1$ nombres — soit $n + 1$ coefficients, soit le coefficient dominant et les n racines complexes comptées avec multiplicité, soit $n + 1$ valeurs. À mes yeux, cette trinité de points de vue est très importante, car manipuler des polynômes, c'est jongler avec les points de vue.

Si on creuse un peu, pourtant, il est très curieux que les deux premiers points de vue soient équivalents. Pour la clarté du propos, supposons $P$ unitaire, i.e. que $a_{n} = 1$. Connaître $P$ revient alors connaître au choix soit ses coefficients $a_{0},\ldots ,a_{n - 1}$, soit ses racines $\lambda_1,\dots ,\lambda_n$. La bizarrerie de l'affaire, c'est qu'on modifie $P = X^n +a_{n - 1}X^{n - 1} + \ldots +a_0 = (X - \lambda_1)\ldots (X - \lambda_n)$ quand on modifie l'ordre des coefficients mais pas quand on modifie l'ordre des racines, indiscernables par commutativité de $\mathbb{K}[X]$. Il y a ainsi autant d'information dans la collection ordonnée des coefficients que dans la collection non ordonnée des racines alors qu'on manipule $n$ nombres dans les deux cas.

Le point intéressant, c'est que $a_0, \ldots, a_{n-1}$ et $\lambda_1, \ldots, \lambda_n$ ont beau déterminer entièrement $P$, on ne connaît pas $P$ de la même manière selon qu'on connaît les uns ou les autres. Quand on connaît $\lambda_1, \ldots, \lambda_n$, on n'a qu'à développer le produit $P = (X - \lambda_1) \ldots (X - \lambda_n)$ pour calculer $a_0, \ldots, a_{n-1}$. Le résultat, ce sont les relations coefficients-racines, mais à défaut d'exprimer chaque racine individuellement en fonction des coefficients, ces relations donnent à toutes les racines le même rôle. En sens inverse, on ne sait pas faire, on ne sait pas calculer les racines à partir des coefficients et cette affirmation est fortement liée à l'indiscernabilité des racines. On aurait bien aimé pouvoir exprimer les racines à partir des coefficients à l'aide des symboles $+, \times, \div$ et $\sqrt[k]{\cdot}$ comme on sait le faire avec les polynômes de degré 2. Des formules sont disponibles jusqu'au degré $n = 4$, mais à partir de $n = 5$, un théorème profond énonce qu'aucune formule ne saurait convenir.

<!-- p. 12 -->
### 4.2 INTERPOLATION DE LAGRANGE

Étant donnés des réels $x_1, \ldots, x_n$ pour lesquels $x_1 < \ldots < x_n$ et des réels $y_1, \ldots, y_n$ quelconques, le problème de l'interpolation consiste à construire des fonctions $f: [x_1, x_n] \longrightarrow \mathbb{R}$ pour lesquelles $f(x_i) = y_i$ pour tout $i \in [[1, n]]$. Il existe bien sûr beaucoup de fonctions de ce genre, on peut par exemple en construire une en reliant linéairement les points de coordonnées $(x_1, y_1), \ldots, (x_n, y_n)$. La méthode d'interpolation de Lagrange de ce paragraphe propose une autre approche.

Définition (Polynômes de Lagrange d'une famille de points distincts) Soient $x_1, \ldots, x_n \in \mathbb{K}$ distincts. Pour tout $i \in [[1, n]]$, on pose $L_i = \prod_{\substack{1 \leqslant k \leqslant n \\ k \neq i}} \frac{X - x_k}{x_i - x_k}$. Les polynômes $L_1, \ldots, L_n$ sont appelés les polynômes de Lagrange de $x_1, \ldots, x_n$.

## L2 p. 19, lignes 930-1085
Exo 20.17

- si $A$ est écrit sous forme factorisée, on cherche la plus grande puissance de $(X - \alpha)$ qui divise le polynôme $A$ ;

Exo 20.18

- si $A$ est écrit sous forme développée, il est plus naturel de s'intéresser aux évaluations en $\alpha$ des polynômes dérivés successifs de $A$.

Étant donné un polynôme $A \in \mathbb{R}[X]$, on peut s'intéresser à ses racines dans $\mathbb{C}$. Celles-ci possèdent une propriété de symétrie fondamentale.

**Proposition 37**

Soit $A \in \mathbb{R}[X]$, $\alpha \in \mathbb{C}$ et $r \in \mathbb{N}$. Alors $\alpha$ est racine de $A$ d'ordre $r$ si, et seulement si, $\overline{\alpha}$ est racine de $A$ d'ordre $r$.

.Démonstration page 734.

Principe de démonstration. On utilise la proposition précédente, en remarquant qu'un nombre complexe $\alpha$ est racine d'un certain polynôme réel si, et seulement si, $\overline{\alpha}$ l'est.

### V Factorisation dans $\mathbb{C}[X]$ et $\operatorname{IR}[X]$

### 1 Polynômes irréductibles

Définition 16

Un polynôme $P \in \mathbb{K}[X]$ est dit irréductible s'il est non constant et si :

$$
\forall (A, B) \in \mathbb {K} [ X ]^{2} \quad P = A B \implies (\deg A = 0 \quad \text { ou } \quad \deg B = 0).
$$

Remarque On remarquera l'analogie de cette notion avec celle concernant les nombres premiers dans IN : un entier p est premier si $p \geqslant 2$ et si :

$$
\forall (a, b) \in \mathbb {N}^{2} \quad p = a b \Rightarrow (a = 1 \text { ou } b = 1).
$$

Reformulations Un polynôme non constant P est :

- non irréductible si, et seulement s'il peut s'écrire comme produit de deux polynômes non constants;

- irréductible si, et seulement s'il ne possède aucun diviseur non constant $Q$ tel que $\deg Q < \deg P$.

Ex. 13. Tout polynôme de degré 1 est irréductible.

En effet, si A est un polynôme de degré 1, considérons des polynômes B et C tels que A = BC. On a alors $\deg B + \deg C = \deg A = 1$. Comme $\deg B$ et $\deg C$ sont des entiers positifs, on en déduit $\deg B = 0$ ou $\deg C = 0$, autrement dit au moins l'un des deux polynômes B et C est constant. Cela prouve que A est irréductible.

Remarque À l'exception des polynômes de degré 1, irréductibles d'après l'exemple précédent, les polynômes irréductibles ne peuvent pas avoir de racines.

En effet, si $\deg P \geqslant 2$ et si P possède une racine $\alpha$, alors on peut trouver $Q \in \mathbb{K}[X]$ tel que $P = (X - \alpha)Q$ et $\deg Q = \deg P - 1 \geqslant 1$, ce qui montre que P n'est pas irréductible.

<!-- p. 20 -->

Ex. 14. Le polynôme $P = X^2 + 1$ n'est pas irréductible dans $\mathbb{C}[X]$ puisqu'il est divisible par $X - i$. En revanche, le fait que $P$ ne possède pas de racine réelle entraîne que $P$ est irréductible dans $\mathbb{R}[X]$. En effet, si $P$ s'écrivait comme produit de deux polynômes réels non constants, ceux-ci seraient de degré 1, et l'on aboutirait à l'existence d'au moins une racine réelle pour $P$.

Ex. 15. Le polynôme $(X^{2}+1)^{2}$ n'est irréductible ni dans $\mathbb{R}[X]$, ni dans $\mathbb{C}[X]$, puisque divisible par $X^{2}+1$.

**Théorème 38**

Dans $\mathbb{K}[X]$, tout polynôme non constant est le produit de polynômes irréductibles. Démonstration page 734.

Principe de démonstration. Par récurrence sur le degré.

Remarque Quitte à mettre en facteur le coefficient dominant du polynôme considéré, les polynômes irréductibles intervenant dans le produit peuvent être pris unitaires.

### 2 Théorème de d'Alembert-Gauss

Nous admettons le théorème fondamental suivant.

Théorème 39 (Théorème de d'Alembert-Gauss)

Tout polynôme non constant de $\mathbb{C}[X]$ possède au moins une racine dans $\mathbb{C}$.

Remarque Ce résultat est évidemment faux dans $\mathbb{R}[X]$, puisque, par exemple, le polynôme $X^{2} + 1$ est sans racine sur $\mathbb{R}$.

Cependant, tout polynôme à coefficients réels est aussi un polynôme à coefficients complexes et, par suite, admet au moins une racine dans $\mathbb{C}$ s'il est non constant.

**Proposition 40**

Les polynômes irréductibles de $\mathbb{C}[X]$ sont les polynômes de degré 1.

Démonstration. Les polynômes de degré 1 sont irréductibles (cf. exemple 13).

Réciproquement, un polynôme irréductible P est non constant par définition et possède donc une racine $\alpha \in C$ d'après le théorème de d'Alembert-Gauss. On peut donc trouver un polynôme $Q \in \mathbb{C}[X]$ tel que $P = (X - \alpha)Q$. Par irréductibilité de P, on doit avoir $\deg Q = 0$, et donc $\deg P = 1$.

**Corollaire 41**

Tout polynôme non nul de $\mathbb{C}[X]$ est scindé.

Démonstration. C'est une conséquence du fait que tout polynôme s'écrit comme produit d'irréductibles (cf. théorème 38) et du fait que les irréductibles de $\mathbb{C}[X]$ sont de degré 1.

<!-- p. 21 -->
Proposition 42

Les polynômes irréductibles de $\mathbb{R}[X]$ sont :

- les polynômes de degré 1 ;

- les polynômes de degré 2 dont le discriminant est strictement négatif.

-Démonstration page 734.

Principe de démonstration. Pour montrer qu'un polynôme de degré au moins 3 n'est pas irréductible, on invoquera le théorème de d'Alembert-Gauss qui assure l'existence d'au moins une racine complexe.

### 3 Factorisation dans $\mathbb{C}[X]$ et dans $\mathbb{IR}[X]$

Sachant désormais ce que sont les polynômes irréductibles de $\mathbb{C}[X]$ et ceux de $\mathbb{R}[X]$, nous pouvons donner une forme plus explicite, dans chacun des deux cas, de la factorisation d'un polynôme comme produit d'irréductibles (dont l'existence est fournie par le théorème 38 de la page précédente).

### Factorisation dans $\mathbb{C}[X]$

Soit $A \in C[X]$ un polynôme non nul. En notant $\lambda$ le coefficient dominant de A, $\alpha_{1},\ldots,\alpha_{p}$ ses racines complexes distinctes, et $r_{1},\ldots,r_{p}$ leurs ordres de multiplicité respectifs, alors on a :

$$
A = \lambda \prod_{k = 1}^{p} (X - \alpha_{k})^{r_{k}}.
$$

### Factorisation dans IR[X]

Soit $A \in \mathbb{R}[X]$ un polynôme non nul. En notant $\lambda$ le coefficient dominant de $A$, $\alpha_1, \ldots, \alpha_p$ ses racines réelles distinctes, et $r_1, \ldots r_p$ leurs ordres de multiplicité respectifs, alors $A$ s'écrit :

$$
A = \lambda \prod_{j = 1}^{p} (X - \alpha_{j})^{r_{j}} \prod_{k = 1}^{q} (X^{2} + \beta_{k} X + \gamma_{k})^{s_{k}}
$$

avec $q \in \mathbb{N}$ et, pour tout $k \in [1, q]$, $s_k$ un entier naturel non nul et $X^2 + \beta_k X + \gamma_k$ un polynôme irréductible de degré 2 (i.e. tel que $\beta_k^2 - 4\gamma_k < 0$ ).

Point méthode Pour factoriser un polynôme dans $\mathbb{R}[X]$, on peut commencer par le factoriser dans $\mathbb{C}[X]$, puis regrouper par couples de conjuguées ses racines complexes non réelles (on sait que, dans un polynômes réel, deux racines complexes conjuguées ont le même ordre de multiplicité) pour faire apparaître les facteurs irréductibles de degré 2.

<!-- p. 22 -->
Ex. 16. Factorisons $X^4 + 1$ dans $\mathbb{R}[X]$. Commençons par le factoriser dans $\mathbb{C}[X]$, en utilisant les racines quatrièmes de $-1$ :

$$
X^{4} + 1 = \left(X - e^{i \pi / 4}\right) \left(X - e^{-i \pi / 4}\right) \left(X - e^{3 i \pi / 4}\right) \left(X - e^{-3 i \pi / 4}\right).
$$

On en déduit la factorisation de $X^4 + 1$ dans $\mathbb{R}[X]$ en développant $(X - e^{i\pi /4})(X - e^{-i\pi /4})$ et $(X - e^{3i\pi /4})(X - e^{-3i\pi /4})$ :

$$
\begin{array}{r l} & X^{4} + 1 = \left(X^{2} - 2 \cos \left(\frac {\pi}{4}\right) X + 1\right) \left(X^{2} - 2 \cos \left(\frac {3 \pi}{4}\right) X + 1\right) \\ & \qquad = (X^{2} - \sqrt {2} X + 1) (X^{2} + \sqrt {2} X + 1). \end{array}
$$

## VI Fonctions rationnelles : décomposition en éléments simples

**Définition 17**

Soit $A$ une partie infinie de $\mathbb{K}$. Une fonction $f: A \to \mathbb{K}$ est dite fonction rationnelle s'il existe deux polynômes $(P, Q) \in \mathbb{K}[X]^2$ vérifiant :

## L2 p. 33, lignes 1713-1757
$$
A = \sum_{k = r}^{+ \infty} \frac {A^{(k)} (\alpha)}{k !} (X - \alpha)^{k} = (X - \alpha)^{r} \sum_{k = r}^{+ \infty} \frac {A^{(k)} (\alpha)}{k !} (X - \alpha)^{k - r}.
$$

Par suite, $A$ est divisible par $(X-\alpha)^{r}$, donc $\alpha$ est racine d'ordre au moins $r$ de $A$.

<!-- p. 34 -->
Proposition 37 Pour tout polynôme $B \in \mathbb{R}[X]$, on a, d'après les propriétés de la conjugaison des nombres complexes, que $\overline{B(\alpha)} = B(\overline{\alpha})$. En particulier, $\alpha$ est racine de $B$ si, et seulement si, son conjugué $\overline{\alpha}$ l'est. En appliquant cette propriété aux différents polynômes dérivés de $A$, on a :

$$
\begin{array}{r l} \alpha \text { racine d'ordre r de A} & \Longleftrightarrow \left(A (\alpha) = A^{\prime} (\alpha) = \dots = A^{(r - 1)} (\alpha) = 0 \quad \text { et } \quad A^{(r)} (\alpha) \neq 0\right) \\ & \Longleftrightarrow \left(A (\overline {{\alpha}}) = A^{\prime} (\overline {{\alpha}}) = \dots = A^{(r - 1)} (\overline {{\alpha}}) = 0 \quad \text { et } \quad A^{(r)} (\overline {{\alpha}}) \neq 0\right) \\ & \Longleftrightarrow \overline {{\alpha}} \text { racine d'ordre r de A. } \end{array}
$$

Théorème 38 Montrons par récurrence sur $n \geqslant 1$ la propriété $H_{n}$ : « tout polynôme de degré $n$ est le produit de polynômes irréductibles. »

Initialisation. La propriété $H_{1}$ est vraie car tout polynôme de degré 1 est irréductible.

Hérédité. Soit $n \geqslant 2$. Supposons $H_{0}, \ldots, H_{n-1}$ et montrons $H_{n}$. Soit A un polynôme de degré n. Montrons que A est le produit de polynômes irréductibles.

- Si $A$ est irréductible, alors $A$ est le produit d'un seul polynôme irréductible : lui-même.

- Sinon, on peut trouver deux polynômes non constants $B$ et $C$ tels que $A = BC$. Les polynômes $B$ et $C$ étant alors de degré au plus $n - 1$, l'hypothèse de récurrence assure que $B$ et $C$ sont produits de polynômes irréductibles, donc $A$ aussi.

### Proposition 42

- D'après l'exemple 13 de la page 719, tout polynôme de degré 1 est irréductible.

- Les polynômes de degré 2 ayant un discriminant strictement négatif sont irréductibles car, n'admettant pas de racines réelles, ils ne possèdent aucun diviseur de degré 1. En revanche, un polynôme de discriminant positif ou nul possède au moins une racine $\lambda \in \mathbb{R}$, donc n'est pas irréductible car est divisible par $X - \lambda$.

- Il reste à prouver que si $P \in \mathbb{R}[X]$ est de degré au moins 3, il n'est pas irréductible. Soit $P$ un tel polynôme. D'après le théorème de d'Alembert-Gauss, $P$ admet au moins une racine complexe $\lambda$.

\* Si $\lambda \in \mathbb{R}$, alors $P$ est divisible par $X - \lambda$.

\* Si $\lambda \in \mathbb{C} \backslash \mathbb{R}$, alors comme $P$ est à coefficients réels, $\overline{\lambda}$ est aussi racine de $P$. Mais alors $P$ est divisible par le polynôme $(X - \lambda)(X - \overline{\lambda}) = X^2 - 2\operatorname{Re}(\lambda)X + |\lambda|^2$, puisque $\overline{\lambda} \neq \lambda$ vu que $\lambda$ n'est pas réel.

Donc $P$ n'est pas irréductible, puisqu'il admet un diviseur de degré 2 (et $1 \leqslant 2 < \deg P$ ).

Proposition 43 Notons $A = \{x \in \mathbb{K} : Q(x) \neq 0\}$. Si $(E, R) \in \mathbb{K}[X]^{2}$ est un couple de polynômes vérifiant la condition souhaitée, alors on a $\deg R < \deg Q$ et :

$$
\forall x \in A \frac {P (x)}{Q (x)} = E (x) + \frac {R (x)}{Q (x)}.
$$

En multipliant par $Q(x)$, on a :

## L3 p. 2, lignes 124-159
$$
x^{2} - s x + p = 0.
$$

<!-- p. 3 -->
### Factorisation des polynômes

Théorème fondamental de l'algèbre et décompositions primaires

Théorème 16.11.— Tout polynôme $P \in \mathbb{C}[X]$ non constant admet une racine complexe.

Théorème 16.12.— Décomposition primaire d'un polynôme —. Tout polynôme $P \in \mathbb{K}[X]$ se factorise de façon unique – à l'ordre des facteurs près – sous la forme

$\blacktriangleright[\mathbb{K} = \mathbb{C}] \quad P = a (X - \alpha_1)^{p_1} \times \cdots \times (X - \alpha_n)^{p_n} = a \prod_{i=1}^{n} (X - \alpha_i)^{p_i},$

où $\alpha_1, \ldots, \alpha_n$ sont les racines complexes distinctes de $P$ de multiplicités respectives $p_1, \ldots, p_n$.

$\blacktriangleright[\mathbb{K} = \mathbb{R}] \quad P = a \prod_{i=1}^{n} (X - \alpha_i)^{p_i} \times \prod_{j=1}^{m} (X^2 + \beta_j X + \gamma_j)^{q_j},$

où $\alpha_1, \ldots, \alpha_n$ sont les racines réelles distinctes de $P$ de multiplicités respectives $p_1, \ldots, p_n$ et les polynômes à coefficients réels ($X^2 + \beta_j X + \gamma_j$) ne possèdent pas de racines réelles.

Corollaire 16.13.— Polynômes irréductibles de K[X] —.

```txt
▶ [K = C] Les polynômes irréductibles de C[X] sont les polynômes de degré 1.
▶ [K = R] Les polynômes irréductibles de R[X] sont les polynômes de degré 1 et les polynômes de degré 2 de discriminant strictement négatif.
```

### Fractions rationnelles

Définition : Une fraction rationnelle à coefficients dans K et d'indéterminée X est une expression de la forme $F = P/Q$, où $(P,Q) \in \mathbb{K}[X]^{2}$ et $Q$ n'est pas le polynôme nul. $F$ est présentée sous forme irréductible si de plus $P$ et $Q$ sont premiers entre eux et $Q$ est unitaire.

Définition : Soit $F = P/Q$ une fraction rationnelle irréductible et $\alpha \in \mathbb{K}$. $\alpha$ est un zéro (resp. pôle) de $F$ de multiplicité $p$ si $\alpha$ est une racine de $P$ (resp. $Q$ ) d'ordre de multiplicité $p$.

Théorème 16.14.— Décomposition en éléments simples —. Soit $F = \frac{P}{Q} \in \mathbb{K}(X)$ une fraction rationnelle non nulle présentée sous forme irréductible. On suppose que $Q$ est scindé à racines simples décomposé sous la forme $Q(X) = \prod_{i=1}^{n}(X - \alpha_i)$. Alors, il existe $a_1, \ldots, a_n$ dans $\mathbb{K}$, un polynôme $E \in \mathbb{K}[X]$, uniques tels que :

## L3 p. 5, lignes 231-284
Exemple : calculons le reste de la division euclidienne de $A = X^{n} + 2X - 2$ par $B = (X - 1)^{2}$. D'après le théorème 16.5, A s'écrit $A = B \times Q + R$, où $R = aX + b$ est un polynôme de degré inférieur à 1. En évaluant cette égalité polynomiale ainsi que sa dérivée en $\alpha = 1$, on obtient que $a = n + 2$ et $b = -n - 1$. Finalement, $R(X) = (n + 2)X - (n + 1)$.

### ☐ Méthode 16.5.— Comment montrer que Q divise P

- À l'aide de la division euclidienne de $P$ par $Q$ : si le reste est nul, alors $Q$ divise $P$.

▶ Lorsque Q est scindé $Q = \prod_{k=1}^{p}(X - \alpha_k)^{r_k}$, les $\alpha_k$ étant deux à deux distincts, il suffit de vérifier que les $\alpha_1, \ldots, \alpha_p$ sont racines de P de multiplicités supérieures à $r_1, \ldots r_p$ respectivement. Le théorème 16.7 permet alors de conclure que $Q \mid P$.

▶ Si les décompositions primaires de P et Q sont connues, il suffit de vérifier que tout facteur irréductible de Q apparaît dans la décomposition de P avec un exposant supérieur.

### Racines d'un polynôme

☐ Méthode 16.6.— Comment montrer que $\alpha$ est racine de P

▶ Par définition : $\alpha$ est racine de P ssi $P(\alpha)=0$.

▶ D'après la caractérisation : $\alpha$ est racine de P ssi $(X - \alpha)$ divise P.

Méthode 16.7.— Comment calculer l'ordre de multiplicité d'une racine $\alpha$ de $P$ Pour établir que $\alpha$ est racine d'ordre $k$ de $P$, vous utilisez définition ou caractérisation :

▶ s'il existe $Q \in K[X]$ tel que $P = Q \times (X - \alpha)^{k}$ et $Q(\alpha) \neq 0$ ;

▶ si $P(\alpha) = P'(\alpha) = \cdots = P^{(k-1)}(\alpha) = 0$ et $P^{(k)}(\alpha) \neq 0$.

<!-- p. 6 -->
### Décomposition primaire

Méthode 16.8.— Comment obtenir la décomposition primaire dans C[X]

D'après le théorème fondamental de l'algèbre ceci revient à déterminer les racines de P. Donc :

1 Déterminez les racines complexes $\alpha_{i}$ de $P$, ce qui revient à résoudre dans $\mathbb{C}$ l'équation

$$
P (z) = 0
$$

② Calculez les ordres de multiplicités $p_{i}$ de chacune de ces racines;

3 D'après le théorème 16.12, P s'écrit

$$
P = a (X - \alpha_{1})^{p_{1}} \times \dots \times (X - \alpha_{n})^{p_{n}}, \text { où } a \in \mathbb {C}
$$

4 Par identification des coefficients, $a$ est le coefficient dominant de $P$.

Exemple : soit $n \in N^{\star}$, déterminons la décomposition primaire de $P(X) = X^{n} - 1$ dans $\mathbb{C}[X]$.

$$
X^{n} - 1 = \prod_{k = 0}^{n - 1} (X - \omega^{k})
$$

1 Les racines de P sont les nombres complexes qui vérifient l'équation polynomiale $P(z) = 0$, soit: $z^{n} = 1$.

## L3 p. 6, lignes 290-365
3 En conséquence, $P(X) = a_{n} \prod_{k=0}^{K} (X - \omega^{k})$.

4 Enfin, un simple examen des coefficients dominants des deux polynômes permet de conclure que $a_{n}=1$. Ainsi :

$$
X^{n} - 1 = \prod_{k = 0}^{n - 1} (X - \omega^{k})
$$

Lorsque le polynôme est à coefficients réels, on souhaite obtenir sa décomposition en produits de polynômes irréductibles de $\mathbb{R}[X]$. Pour cela, la démarche générale est la suivante :

### Méthode 16.9.— Comment obtenir la décomposition primaire dans $\mathbb{R}[X]$

Vous savez que $\mathbb{R}[X] \subset \mathbb{C}[X]$, vous pouvez donc considérer $P \in \mathbb{R}[X]$ comme un polynôme à coefficients complexes.

$\boxed{1}$ Décomposez $P$ en produit de facteurs $(X - \zeta_i)^{p_i}$, où les $\zeta_i$ sont les racines réelles ou complexes de $P$ dans $\mathbb{C}[X]$.

2 Pour les racines complexes de P, comme elles sont deux à deux conjuguées, regroupez les facteurs $(X - \zeta_{j})^{q_{j}}(X - \overline{\zeta}_{j})^{q_{j}} = \left(X^{2} - 2\Re \zeta_{j} X + |\zeta_{j}|^{2}\right)^{q_{j}}$.

3 Déterminez le coefficient $a_{n}$ par identification.

<!-- p. 7 -->
Exemple : déterminons la décomposition primaire dans $\mathbb{R}[X]$ de $P(X)=X^{4}+X^{2}+1$.

① On décompose P dans C[X].

- Soit $z \in \mathbb{C}$. Résolvons $P(z) = 0$. On a :

$$
\begin{array}{r l} P (z) = 0 & \Longleftrightarrow z^{4} + z^{2} + 1 = 0 \Longleftrightarrow \left\{ \begin{array}{r c l} w & = & z^{2} \\ w^{2} + w + 1 & = & 0 \end{array} \right. \\ & \Longleftrightarrow \left\{ \begin{array}{l} w = z^{2} \\ w = e^{\frac {2 i \pi}{3}} \text {ou} w = e^{\frac {4 i \pi}{3}} \end{array} \right. \\ & \Longleftrightarrow \left\{ \begin{array}{r c l} z^{2} & = & e^{\frac {2 i \pi}{3}} \\ \text {ou} \\ z^{2} & = & e^{\frac {4 i \pi}{3}} \end{array} \right. \end{array}
$$

Les racines du pôlynômes P sont donc les racines carrées complexes de $e^{\frac{2i\pi}{3}}$ et de $e^{\frac{4i\pi}{3}}$.

$$
\mathcal {S} = \{\pm e^{\frac {i \pi}{3}}; \pm e^{\frac {2 i \pi}{3}} \}
$$

- On a trouvé quatre racines distinctes. P étant de degré 4, on peut affirmer que l'on a trouvé toutes les racines et qu'elles sont toutes simples.

- Par conséquent, il existe $a \in C$ tel que $P(X) = a (X - e^{\frac{i\pi}{3}})(X + e^{\frac{i\pi}{3}})(X - e^{\frac{2i\pi}{3}})(X + e^{\frac{2i\pi}{3}})$.

- En identifiant le coefficient dominant, on obtient finalement :

$$
P (X) = (X - e^{\frac {i \pi}{3}}) (X - e^{\frac {2 i \pi}{3}}) (X + e^{\frac {i \pi}{3}}) (X + e^{\frac {2 i \pi}{3}})
$$

② On développe les produits de facteurs conjugués :

$$
\begin{array}{r c l} (X - e^{\frac {i \pi}{3}}) (X - e^{\frac {2 i \pi}{3}}) & = & X^{2} - 2 \Re (e^{\frac {i \pi}{3}}) X + 1 = X^{2} - X + 1 \\ (X + e^{\frac {i \pi}{3}}) (X + e^{\frac {2 i \pi}{3}}) & = & X^{2} + 2 \Re (e^{\frac {i \pi}{3}}) X + 1 = X^{2} + X + 1 \end{array}
$$

3 Il existe donc $a \in \mathbb{C}$ tel que $P(X) = a(X^2 + X + 1) \times (X^2 - X + 1)$. Finalement, en identifiant le coefficient dominant, nous obtenons la décomposition primaire de $P(X)$ dans $\mathbb{R}[X]$ :

$$
P (X) = \left(X^{2} + X + 1\right) \times \left(X^{2} - X + 1\right)
$$

Cette méthode classique est parfois longue à mettre en œuvre. On peut parfois recourir à une identité remarquable pour optimiser les calculs.

Exemple : reprenons la décomposition primaire dans $\mathbb{R}[X]$ de $P(X)=X^{4}+X^{2}+1$.

$$
P (X) = \left[ X^{4} + 2 X^{2} + 1 \right] - X^{2} = \left[ X^{2} + 1 \right]^{2} - X^{2} = \left(X^{2} + X + 1\right) \times \left(X^{2} - X + 1\right)
$$

Les deux facteurs de degré 2 sont irréductibles sur R car leurs discriminants sont strictement négatifs. Il s'agit donc de la décomposition primaire de P dans R[X].

<!-- p. 8 -->
## Décomposition d'une fraction rationnelle en éléments simples (DES)

### Démarche générale

Étant donné une fraction rationnelle $F(X) = \frac{P(X)}{Q(X)}$, on va la décomposer en une combinaison linéaire de fractions plus simples, notamment plus simples à primitiver.

## L4 p. 5, lignes 205-225
### 3 Division euclidienne - Racine d'un polynôme

Définition 17.7 (Divisibilité).

Soient $A, B \in \mathbf{K}[X]$, on dit que $B$ divise $A$ (ou que $A$ est divisible par $B$ ) s'il existe $Q \in \mathbf{K}[X]$ tel que $A = BQ$. On note alors $B|A$.

Remarque. On dit aussi que $A$ est multiple de $B$.

Définition 17.8 (Polynôme irréductible).

On dit qu'un polynôme $P$ de $\mathbf{K}[X]$ est irréductible dans $\mathbf{K}[X]$ s'il est de degré supérieur ou égal à 1 et s'il est divisible seulement par les polynômes constants et les polynômes de la forme $\lambda P$ avec $\lambda \in \mathbf{K}^*$ (c'est-à-dire les polynômes constants non nuls et les polynômes associés à $P$ ).

Remarque. Les polynômes de degré 1 sont par définition irréductibles.

Théorème 17.2 (Division euclidienne des polynômes).

Soient $A, B \in \mathbf{K}[X]$, avec $B \neq 0$, alors il existe un unique polynôme $Q \in \mathbf{K}[X]$ et il existe un unique polynôme $R \in \mathbf{K}[X]$ tels que :

$$
A = B Q + R \quad e t \quad \deg (R) < \deg (B).
$$

## L4 p. 8, lignes 374-483
$$
\text { avec } Q = \frac {P^{(k)} (\alpha)}{k !} + \frac {P^{(k + 1)} (\alpha)}{(k + 1) !} (X - \alpha) + \dots + \frac {P^{(n)} (\alpha)}{n !} (X - \alpha)^{n - k} \text { et } n = \deg (P).
$$

Donc $(X-\alpha)^{k}$ divise P. Sachant que $P^{(k)}(\alpha)\neq0$, alors $Q(\alpha)\neq0$ ce qui signifie que Q n'est pas divisible par $X-\alpha$. On conclut donc que $(X-\alpha)^{k+1}$ ne divise pas P.

Théorème 17.3 (Théorème de d'Alembert-Gauss).

Tout polynôme de C[X] de degré $n \geqslant 1$ (c'est-à-dire non constant) possède au moins une racine dans C. Il admet exactement n racines si l'on compte chaque racine avec sa multiplicité.

Définition 17.11 (Polynôme scindé).

Un polynôme non constant P de K[X] est dit scindé sur K si on peut l'écrire sous la forme :

$$
P = \lambda (X - \alpha_{1})^{k_{1}} (X - \alpha_{2})^{k_{2}} \dots (X - \alpha_{r})^{k_{r}},
$$

où $\lambda\in\mathbf{K}$, $\alpha_{1},..., \alpha_{r}$ sont les racines distinctes de $P$ et $k_{1},..., k_{r}$ leurs multiplicités respectives.

Théorème 17.4 (Factorisation dans C[X]).

Tout polynôme non constant de C[X] est scindé sur C.

Cela signifie que si $P \in C[X]$ est de degré $n \geqslant 1$, alors :

$$
P = \lambda (X - \alpha_{1})^{k_{1}} (X - \alpha_{2})^{k_{2}} \dots (X - \alpha_{r})^{k_{r}},
$$

où $\lambda\in\mathbf{K}$ est le coefficient dominant de $P$, $\alpha_{1},\ldots,\alpha_{r}$ sont les racines distinctes de $P$, $k_{1},\ldots,k_{r}$ leurs multiplicités respectives telles que $k_{1}+\cdots+k_{r}=n$.

Remarque. Les seuls polynômes irréductibles de C[X] sont les polynômes de degré 1.

Proposition 17.10.

Soit P un polynôme de C[X]. Alors :

$$
\forall z \in \mathbf {C}, P (\overline {{z}}) = \overline {{P (z)}} \iff P \in \mathbf {R} [ X ].
$$

Remarque. Si $P \in \mathbf{R}[X]$, alors ses racines sont soit réelles soit des nombres complexes conjugués deux à deux.

Proposition 17.11 (Racine conjuguée).

Soient $P$ un polynôme de $\mathbf{R}[X]$, $\alpha \in \mathbf{C}$ et $k \in \mathbf{N}^*$. Alors :

α racine d'ordre k de P ⇔ $\overline{\alpha}$ racine d'ordre k de P.

<!-- p. 9 -->
PREUVE. On a la suite d'équivalence :

$$
\begin{array}{r c l} \alpha \text {racine d'ordre k de P} & \Longleftrightarrow & P (\alpha) = P^{\prime} (\alpha) = \dots = P^{k - 1} (\alpha) = 0 \text {et} P^{k} (\alpha) \neq 0 \\ & \Longleftrightarrow & \overline {{P (\alpha)}} = \overline {{P^{\prime} (\alpha)}} = \dots = \overline {{P^{k - 1} (\alpha)}} = 0 \text {et} \overline {{P^{k} (\alpha)}} \neq 0 \\ & \Longleftrightarrow & P (\overline {{\alpha}}) = P^{\prime} (\overline {{\alpha}}) = \dots = P^{k - 1} (\overline {{\alpha}}) = 0 \text {et} P^{k} (\overline {{\alpha}}) \neq 0 \\ & \Longleftrightarrow & \overline {{\alpha}} \text {racine d'ordre k de P}. \end{array}
$$

Attention

$\sum$ Si $P \in \mathbf{C}[X]$ et $\alpha$ est une racine complexe de $P$, alors $\overline{\alpha}$ n'est pas nécessairement

$\sum$ une racine de $P$.

Théorème 17.5 (Factorisation dans R[X]).

(i) Les polynômes irréductibles de R[X] sont les polynômes de degré 1 ainsi que les polynômes de degré 2 ayant un discriminant $\Delta < 0$ c'est-à-dire sans racine réelle.

(ii) Si $P \in \mathbf{R}[X]$ est de degré $n \geqslant 1$, alors $P$ s'écrit sous la forme :

$$
P = \lambda (X - \alpha_{1})^{k_{1}} (X - \alpha_{2})^{k_{2}} \dots (X - \alpha_{r})^{k_{r}} Q_{1}^{\ell_{1}} \dots Q_{s}^{\ell_{s}},
$$

où les $\alpha_{i}$ sont les racines réelles distinctes de multiplicité $k_{i}$ et les $Q_{i}$ sont des polynômes irréductibles de degré 2 c'est-à-dire $Q_{i} = X^{2} + \beta_{i}X + \gamma_{i}$ avec $\Delta = \beta_{i}^{2} - 4\gamma_{i} < 0$.

PREUVE. (i) Par définition, les polynômes de degré 1 sont irréductibles, de même un trinôme du second degré est irréductible si, et seulement si, il n'a pas de racine réelle, autrement dit si, et seulement si, son discriminant $\Delta$ est strictement négatif.

(ii) D'après le théorème 17.4, P est scindé sur C et ses racines sont, d'après la dernière remarque, ou réelles ou complexes deux à deux conjuguées. On peut donc écrire :

$$
P = \lambda (X - \alpha_{1})^{k_{1}} \dots (X - \alpha_{r})^{k_{r}} (X - z_{1})^{\ell_{1}} (X - \overline {{z_{1}}})^{\ell_{1}} \dots (X - z_{s})^{\ell_{s}} (X - \overline {{z_{s}}})^{\ell_{s}},
$$

où les $\alpha_{i}$ sont les racines réelles distinctes de multiplicité $k_{i}$ et les $z_{i}$ sont les racines complexes de multiplicité $\ell_{i}$ de $P$.

On a, pour tout $i \in [1, s]$ :

$$
Q_{i} = (X - z_{i}) (X - \overline {{z_{i}}}) = X^{2} - (z_{i} + \overline {{z_{i}}}) X + z_{i} \overline {{z_{i}}} = X^{2} - 2 \operatorname{Re} (z_{i}) + | z_{i} |^{2},
$$

et il est clair que le discriminant de $Q_{i}$ est strictement négatif car il n'admet pas de racine réelle. D'où la conclusion.

Corollaire (Polynôme de degré impair).

Tout polynôme de R[X] de degré impair admet au moins une racine réelle.

<!-- p. 10 -->
Théorème 17.6 (Relations entre coefficients et somme et produit des racines).

Soit un polynôme $P = a_{n}X^{n} + a_{n-1}X^{n-1} + \cdots + a_{2}X^{2} + a_{1}X + a_{0} \in \mathbf{K}[X]$ de degré $n \geqslant 1$. Si $\alpha_{1}, \alpha_{2}, \ldots, \alpha_{n}$ sont les racines distinctes ou non de P, alors :

$$
\alpha_{1} + \alpha_{2} + \dots + \alpha_{n} = -\frac {a_{n - 1}}{a_{n}} e t \alpha_{1} \times \alpha_{2} \times \dots \times \alpha_{n} = (-1)^{n} \frac {a_{0}}{a_{n}}.

## L4 p. 11, lignes 517-557
Méthode 2 : Savoir montrer que $(X - \alpha)^{k}(X - \beta)|P$ où $k\in \mathbf{N}^{*}$ Pour cela, il suffit de prouver que :

$$
P (\beta) = 0 \text { et } P (\alpha) = P^{\prime} (\alpha) = \dots = P^{(k - 1)} (\alpha) = 0.
$$

Remarque. En particulier, pour établir qu'un polynôme irréductible dans $\mathbf{R}[X]$ divise $P$, on montre que les racines complexes de ce polynôme irréductible sont aussi racines de $P$.

### Exemple 17.2

Soit $n \in \mathbf{N}^*$, montrer que $P = nX^{n+3} - (n+2)X^{n+2} + (n+2)X^2 - nX$ est divisible par $X(X-1)^3$.

### Solution :

On vérifie rapidement que $P(0) = 0$. On calcule $P(1) = n - (n + 2) + (n + 2) - n = 0$, puis, $P' = n(n + 3)X^{n + 2} - (n + 2)^2 X^{n + 1} + 2(n + 2)X - n$ entraîne $P'(1) = 0$. Enfin, $P'' = n(n + 3)(n + 2)X^{n + 1} - (n + 1)(n + 2)^2 X^n + 2(n + 2)$ donne $P''(1) = 0$ et ainsi $P$ est divisible par $X(X - 1)^3$.

### Exemple 17.3

Montrer que $P = 5X^{6} + 3X^{4} + X^{2} - 2X - 4$ est divisible par $X^{2} + X + 1$.

### Solution :

Le polynôme $X^{2} + X + 1$ est irréductible dans R[X] car son discriminant est négatif.
Les racines de $X^{2} + X + 1$ dans C sont $j = e^{i\frac{2\pi}{3}}$ et $\overline{j}$ (car $X^{2} + X + 1 \in R[X]$ ).
On calcule :

$$
{ \begin{array}{r l} {P (j)} & {= 5 \mathrm{e}^{\mathrm{i} 4 \pi} + 3 \mathrm{e}^{\mathrm{i} {\frac {8 \pi}{3}}} + \mathrm{e}^{\mathrm{i} {\frac {4 \pi}{3}}} - 2 \mathrm{e}^{\mathrm{i} {\frac {2 \pi}{3}}} - 4} \\ & {= 5 + 3 \alpha + \alpha^{2} - 2 \alpha - 4 = \alpha^{2} + \alpha + 1 = 0.} \end{array} }
$$

On en déduit d'après la propriété 17.11 page 526 que l'on a aussi $P(\overline{j}) = 0$ et donc $(X^2 + X + 1)|P$.

### Méthode 3 : Savoir montrer qu'un polynôme est nul

Pour cela, il suffit d'établir que le nombre de ses racines comptées avec leurs multiplicités dépasse le degré de $P$.

Remarque. En particulier, tout polynôme qui admet une infinité de racines est nul.

## L4 p. 12, lignes 580-692
$$

### Solution :

La fonction $t \mapsto (P(t))^2 e^{-t}$ étant continue et positive sur [0, 1], on en déduit qu'elle est nulle sur [0, 1].

Comme $e^{-t}$ ne s'annule jamais, on en déduit que P admet une infinité de racines, donc que c'est le polynôme nul.

### Méthode 4 : Savoir factoriser un polynôme de R[X] dans C[X]

Soit $P$ un polynôme de $\mathbf{R}[X]$ de degré $n$ que l'on veut factoriser dans $\mathbf{C}[X]$. Pour cela, on peut suivre la démarche suivante :

1. commencer par chercher les racines complexes de P, sachant que pour chaque racine complexe $\alpha$ trouvée, $\overline{\alpha}$ est aussi racine de P;

2. chercher la multiplicité de chacune des racines trouvées;

3. utiliser éventuellement les relations entre les coefficients de P et la somme et le produit des racines afin de déterminer des racines;

4. dès que le nombre des racines comptées avec leur multiplicité vaut n, écrire P comme le produit de son coefficient dominant et des facteurs de la forme $(x - \alpha)^{m}$ où $\alpha$ est une racine de P et m sa multiplicité.

### Exemple 17.6

Factoriser dans C[X] les polynômes suivants :

$$
1 / P_{1} = X^{4} + 1;
$$

$$
2 / P_{2} = X^{3} - 1;
$$

$$
3 / P_{3} = X^{2} - 2 X \cos \alpha + 1;
$$

$$
4 / P_{4} = X^{3} + (-3 + \mathrm{i}) X^{2} + (3 - 2 \mathrm{i}) X - 1 + \mathrm{i}.
$$

### Solution :

1/ Pour $P_{1}=X^{4}+1$, on cherche $z\in C$ qui vérifie $z^{4}=-1$. On pose $z=r e^{i\theta}$, et on obtient r=1 et $4\theta=\pi+2k\pi$ avec $k\in Z$. Les racines de $X^{4}+1$ sont donc :

$$
z_{0} = \mathrm{e}^{\mathrm{i} \frac {\pi}{4}}, \overline {{z_{0}}} = \mathrm{e}^{-\mathrm{i} \frac {\pi}{4}}, z_{1} = \mathrm{e}^{\mathrm{i} \frac {3 \pi}{4}}, \overline {{z_{1}}} = \mathrm{e}^{-\mathrm{i} \frac {3 \pi}{4}}.
$$

Ainsi $P_{1}$ se factorise dans $\mathbf{C}[X]$ :

$$
X^{4} + 1 = \left(X - \mathrm{e}^{\mathrm{i} \frac {\pi}{4}}\right) \left(X - \mathrm{e}^{-\mathrm{i} \frac {\pi}{4}}\right) \left(X - \mathrm{e}^{\mathrm{i} \frac {3 \pi}{4}}\right) \left(X - \mathrm{e}^{-\mathrm{i} \frac {3 \pi}{4}}\right).
$$

<!-- p. 13 -->
2/ Pour décomposer $P_{2} = X^{3} - 1$, on commence par la recherche des racines cubiques de l'unité et on obtient :

$$
X^{3} - 1 = (X - 1) \left(X - \mathrm{e}^{\mathrm{i} \frac {2 \pi}{3}}\right) \left(X - \mathrm{e}^{-\mathrm{i} \frac {2 \pi}{3}}\right).
$$

3/ Pour $P_{3} = X^{2} - 2X \cos(\alpha) + 1$, on cherche ses racines à l'aide du discriminant. On trouve $\Delta = -\sin^{2}(\alpha)$, ce qui nous donne les racines $\cos(\alpha) \pm i \sin(\alpha)$.

On en déduit que l'on a :

$$
P_{3} = (X - \cos (\alpha) - \mathrm{i} \sin (\alpha)) (X - \cos (\alpha) + \mathrm{i} \sin (\alpha)).
$$

4/ Il est clair que $P_{4}(1) = P_{4}^{\prime}(1) = 0$, donc 1 est une racine double, il nous reste une dernière racine à déterminer. Sachant que la somme des racines comptées avec leurs multiplicité vaut $(-3 + i)$, on en déduit que la dernière racine est 1 - i.
En résumé, $P_{4} = (X - 1)^{2}(X - 1 + i)$.

- Méthode 5 : Savoir factoriser dans R[X]

Soit P un polynôme dans R[X] de degré n à factoriser dans R[X], pour cela, on peut :

1. factoriser P dans C[X];

2. puis regrouper les facteurs ayant des racines conjuguées :

$(X-\alpha)^{m}(X-\overline{\alpha})^{m}=(X^{2}-(\alpha+\overline{\alpha})X+\alpha\overline{\alpha})^{m}=(X^{2}-2\operatorname{Re}(\alpha)X+|\alpha|^{2})^{m}$

### Exemple 17.7

Factoriser $X^{3}-1$ et $X^{4}+1$ dans R[X].

### Solution :

Pour un polynôme à coefficient réels, si $\alpha$ est une racine alors $\overline{\alpha}$ l'est aussi.

- Pour décomposer $X^{3}-1$ dans $\mathbf{R}[X]$, on commence par le décomposer dans $\mathbf{C}[X]$ :

$$
X^{3} - 1 = (X - 1) \left(X - \mathrm{e}^{\mathrm{i} \frac {2 \pi}{3}}\right) \left(X - \mathrm{e}^{-\mathrm{i} \frac {2 \pi}{3}}\right).
$$

Puis on regroupe les facteurs ayant des racines conjuguées :

$$
X^{3} - 1 = (X - 1) \left(X^{2} - 2 X \cos \left(\frac {2 \pi}{3}\right) + 1\right) = (X - 1) \left(X^{2} + X + 1\right).
$$

- Pour $X^{4} + 1$, on rappelle sa factorisation dans $\mathbf{C}[X]$ vue dans l'exemple précédent :

$$
X^{4} + 1 = \left(X - \mathrm{e}^{\mathrm{i} \frac {\pi}{4}}\right) \left(X - \mathrm{e}^{-\mathrm{i} \frac {\pi}{4}}\right) \left(X - \mathrm{e}^{\mathrm{i} \frac {3 \pi}{4}}\right) \left(X - \mathrm{e}^{-\mathrm{i} \frac {3 \pi}{4}}\right).
$$

Dans la décomposition ci-dessus, on regroupe les facteurs ayant des racines conjuguées, cela conduit à un polynôme à coefficients réels :

$$
\begin{array}{r l} X^{4} + 1 & = \left(X^{2} - 2 X \cos \left(\frac {\pi}{4}\right) + 1\right) \left(X^{2} - 2 X \cos \left(\frac {3 \pi}{4}\right) + 1\right) \\ & = \left(X^{2} - \sqrt {2} X + 1\right) \left(X^{2} + \sqrt {2} X + 1\right), \end{array}
$$

## L5 p. 9, lignes 467-493
Remarque : Si les polynômes $A$ et $B$ sont unitaires, alors $A \mid B$ et $B \mid A \Rightarrow A = B$.

Propriétés

- Réflexivité : Soit $A \in K[X]$. $A \mid A$.

- Transitivité : Soit $(A; B; C) \in K[X]^3$. $A \mid B$ et $B \mid C \Rightarrow A \mid C$.

```txt
Un polynôme de K[X] est irréductible si :
- Il est non constant.
- Ses seuls diviseurs sont les polynômes constants non nuls et ses polynômes associés.
```

Propriété

Un polynôme de degré 1 est irréductible dans $K[X]$.

À noter que certains polynômes peuvent être irréductibles dans $\mathbb{R}[X]$ et pas irréductibles dans $\mathbb{C}[X]$. Il est donc impératif de préciser : « irréductible dans... ».

### 2.2. Division euclidienne

Théorème : Division euclidienne dans K[X]

Soit $A$ et $B \in K[X]$ avec $B \neq 0$.

Alors il existe un unique couple $(Q; R)$ dans $K[X]$ tel que $A = BQ + R$ et $\deg(R) < \deg(B)$.

## L5 p. 12, lignes 746-775
Un polynôme admet-il autant de racines que son degré ?

ou encore

Un polynôme admet n toujours des racines :
Sur R, ce n'est pas vrai. Par exemple, $X^{2} + 1$ n'a pas de racines. En revanche, sur C, c'est différent. C'est vrai. Le résultat est connu sous le nom de :

<!-- p. 13 -->
Théorème de d'Alembert-Gauss ou Théorème fondamental de l'algèbre

Soit  $P \in C[X]$  un polynôme à coefficients dans C.

Alors P admet autant de racines (comptées avec leur ordre de multiplicité) que son degré.

Remarque : Jean Le Rond d'Alembert (1717-1783) en a donné une première démonstration malheureusement incomplète. La première démonstration rigoureuse est due à Carl-Friedrich Gauss (1777-1855). Ce théorème est admis car il nécessite pour sa démonstration, malgré son nom, des outils d'analyse, en dehors de l'algèbre.

Théorème : Théorème de factorisation dans $\mathbb{C}[X]$

Soit $P \in \mathbb{C}[X]$ et $\alpha_{1}, \alpha_{2}, \ldots, \alpha_{k}$ sont des racines d'ordres $p_{1}, p_{2}, \ldots, p_{k}$ de $P$ avec $\alpha_{i} \neq \alpha_{j}$ si $i \neq j$ et $a_{n}$ le coefficient dominant de $P$ avec $n = \sum_{i=1}^{k} p_{i}$, alors $P = a_{n} \prod_{i=1}^{k} (X - \alpha_{i})^{p_{i}}$. On dit qu'on a factorisé $P$ sur le corps $\mathbb{C}$.

Pour factoriser un polynôme $P$ dans $\mathbb{C}[X]$, on peut résoudre l'équation $P(z) = 0$ dans $\mathbb{C}$. Si $n$ est le degré de $P$, $a_{n}$ son coefficient dominant et $\alpha_{i}$ (avec $i \in [1; n]$ ses $n$ racines), alors $P = a_{n} \prod_{i=1}^{n}(X - \alpha_{i})$.

### 4. 4. Caractérisation des racines multiples

Une autre façon, plus pratique, plus rapide de déterminer si un nombre est une racine multiple d'un polynôme (c'est-à-dire une autre caractérisation des racines multiples) :

Théorème : Racines multiples et dérivées

Soit $P \in K[X]$, $\alpha \in K$ et $k \in \mathbb{N}$.

## L5 p. 13, lignes 783-837
Théorème : Racines multiples et dérivées

Soit $P \in K[X]$, $\alpha \in K$ et $k \in \mathbb{N}$.

Alors la racine $\alpha$ est une racine d'ordre exactement $k \underline{\mathbf{ssi}} \widetilde{P}(\alpha) = \widetilde{P}'(\alpha) = \ldots = \widetilde{P}^{(k-1)}(\alpha) = 0$ et $\widetilde{P}^{(k)}(\alpha) \neq 0$.

### 5. Décomposition dans $\mathbb{R}[X]$

### 5. 1. Racines conjuguées

Théorème : Racines d'un polynôme de $\mathbb{R}[X]$

Theoreme : Racines d'un polynome de $\mathbb{R}[X]$

Soit $P \in \mathbb{R}[X]$.

- Si $\alpha$ est une racine complexe d'ordre $k$ de $P$, alors son conjugué $\overline{\alpha}$ est aussi une racine complexe d'ordre $k$ de $P$.

- Les racines de $P$ se regroupent ainsi en deux classes : les racines réelles et les paires de racines complexes, non réelles, conjuguées deux à deux.

### 5.2. Factorisation dans $\mathbb{R}[X]$

Théorème : Factorisation dans $\mathbb{R}[X]$

Tout polynôme $P \in \mathbb{R}[X]$ se factorise dans $\mathbb{R}[X]$ sous la forme d'un produit de polynômes réels de degré 1 et/ou de polynômes réels de degré 2 sans racines réelles.

### Méthode

- Pour décomposer un polynôme $P$ dans $\mathbb{C}[X]$, on cherche ses racines $\alpha_k$ (par exemple en résolvant l'équation $\widetilde{P}(z) = 0$ ) puis on factorise avec le théorème de factorisation. On peut aussi tester des racines simples $(0, 1, -1, i, -i)$.
- Pour décomposer un polynôme dans $\mathbb{R}[X]$, on le décompose dans $\mathbb{C}[X]$, puis on regroupe les facteurs $(X - \alpha)(X - \bar{\alpha})$ avec $\alpha$ racine complexe non réelle.

<!-- p. 14 -->
### 6. Relation entre coefficients et racines 6. 1. Polynôme scindé

### Définition : Polynôme scindé

Un polynôme $P$ est scindé sur $K$ s'il peut s'écrire comme un produit de polynômes de degré 1 dans $K[X]$.

Un polynôme scindé sur K peut s'écrire $P = a \prod_{i=1}^{n}(X - \alpha_i)$ où a et les $\alpha_i$ sont dans K (mais pas forcément distincts). Si un polynôme peut s'écrire sous la forme $P = a \prod_{i=1}^{n}(X - \alpha_i)$ où a et les $\alpha_i$ sont dans K (mais pas forcément distincts), alors on dit que Pest scindé sur K.

Conséquence immédiate

Un polynôme est scindé si et seulement si il a autant de racines que son degré (en comptant l'ordre de multiplicité).

Théorème

Tout polynôme à coefficients complexes est scindé sur $\mathbb{C}$.

Attention : Ce n'est pas vrai sur R.

Par exemple, $P = X^{2} + 1$ n'est pas scindé sur R, mais il est scindé sur C car $P = (X - i)(X + i)$.

### 6. 2. Polynôme de degré 2

Propriété
