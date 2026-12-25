# Dossier de la partie II

## Plan

I. Ensemble des polynômes à une indéterminée
II. Divisibilité et division euclidienne
  A. Divisibilité
    1. Diviseurs et multiples
    2. Polynômes associés
  B. Division euclidienne
    1. Théorème de la division euclidienne
    2. Algorithme de la division euclidienne
    3. Division euclidienne et divisibilité
III. Fonctions polynomiales et racines
IV. Multiplicité et polynômes scindés
V. Dérivation
VI. Factorisation dans C[X] et R[X]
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

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | définir un polynôme comme expression a_0+a_1X+…+a_nX^n ; la construction par les suites reste au I.A.4 seulement |
| D2 | toutes | - | deg(0) = -∞, avec -∞ + n = -∞ ; le polynôme nul n'a ni coefficient dominant ni ordre de multiplicité |
| D3 | II | R58, R59 | divisibilité définie sans condition sur B (L1, L2, L3, L4) ; B non nul exigé par L5 et pour la division euclidienne ; 0 ne divise que 0 |
| D8 | II | R68, R69 | L4 p.6 : dans A_1 et dans Q, l'exposant de X est n+1-m et non n-m ; l'hypothèse de récurrence doit porter sur tout degré au plus n (version de L2) |
| D9 | II | R72 | la disposition posée de L2 est illisible : refaire la division, quotient 2X^3-3X^2-X+6 et reste 7X-11 vérifiés |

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
R183 Tout polynôme de degré 1 est irréductible
R184 Un irréductible de degré au moins 2 n'a pas de racine
R187 Tout polynôme non constant est produit d'irréductibles
R189 Théorème de d'Alembert-Gauss
R192 Polynômes irréductibles de C[X]
R193 Tout polynôme non nul de C[X] est scindé
R194 Factorisation dans C[X]
R201 Divisibilité dans C[X] et comparaison des multiplicités
R202 Polynôme réel caractérisé par la conjugaison des valeurs
R203 Racines conjuguées d'un polynôme réel : même multiplicité
R209 Polynômes irréductibles de R[X]
R210 Factorisation dans R[X]
R211 Polynôme réel de degré impair : au moins une racine réelle
R224 Partie entière d'une fonction rationnelle
R227 Décomposition en éléments simples, dénominateur scindé à rac
R229 Autre expression du coefficient relatif à un pôle simple
R245 Décomposition en éléments simples, dénominateur scindé
R246 Décomposition en éléments simples d'une fonction rationnelle
R253 Polynôme annulateur : polynômes en A et inversibilité
R262 Toute fonction de F_p dans F_p est polynomiale

## Erreurs des sources déjà repérées

ERREUR | R74 | - | L4 p.10 | Q = 2X^3+3X-1 | Q = 2X^2+3X-1 | la division posée donne 2X^2+3X-1

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R57 | Analogie entre l'arithmétique de K[X] et celle de Z | remarque | L1:l232,L1:l271,L5:l423 | II.A.1 | mixte |
| R58 | Divisibilité, diviseur, multiple | définition | L1:l234,L2:l380-384,L3:l60,L4:l207-211,L5:l425-433 | II.A.1 | mixte |
| R59 | Diviseur nul et unicité du quotient exact | remarque | L5:l435-443 | II.A.1 | garder L5 |
| R60 | (X-1)(X-2) divise (X-1)^2(X-2)(X^2+X+1) | exemple | L2:l386 | II.A.1 | garder L2 |
| R61 | Degré d'un diviseur d'un polynôme non nul | propriété + preuve | L2:l390-398,L5:l454-459 | II.A.1 | mixte |
| R62 | Divisibilité d'une combinaison linéaire de multiples | propriété | L1:l242-244,L2:l400-404 | II.A.1 | à compléter : preuve |
| R63 | Divisibilité et produits, puissances | propriété | L1:l246 | II.A.1 | à compléter : preuve |
| R64 | Divisibilité et multiplication du diviseur par un scalaire non nul | propriété | L5:l445-449 | II.A.1 | à compléter : preuve |
| R65 | Réflexivité et transitivité de la divisibilité | propriété | L1:l236,L2:l406-410,L5:l469-473 | II.A.1 | à compléter : preuve |
| R66 | Polynômes associés, caractérisation par double divisibilité | définition + théorème + preuve | L1:l236-238,L1:l248-252,L5:l461-465 | II.A.2 | mixte |
| R67 | Relation d'ordre sur les polynômes unitaires ou nuls | propriété | L1:l240,L5:l467 | II.A.2 | à compléter : preuve à partir des polynômes associés |
| R68 | Théorème de la division euclidienne | théorème + preuve | L1:l254-256,L1:l259-263,L2:l413-431,L3:l63-65,L4:l219-227,L5:l487-493 | II.B.1 | mixte |
| R69 | Existence de la division euclidienne par récurrence sur le degré, unicité | preuve | L2:l1469-1529,L4:l235-272 | II.B.1 | autre preuve de R68 |
| R70 | Sens de la condition sur le degré du reste | remarque | L4:l229-231,L5:l495 | II.B.1 | mixte |
| R71 | Algorithme de la division euclidienne posée | méthode | L2:l439-443,L3:l208-212,L4:l486-492,L5:l504-514 | II.B.2 | mixte |
| R72 | Division de 2X^5-3X^4+3X^3+5X+1 par X^2+2 | exemple | L2:l445-457 | II.B.2 | garder L2 |
| R73 | Division de X^4-5X^3+6X-2 par X^2-2 | exemple | L3:l214-219 | II.B.2 | garder L3 |
| R74 | Division de 2X^4+7X^3+11X^2+9X-2 par X^2+2X+3 | exemple | L4:l494-514 | II.B.2 | garder L4 |
| R75 | Divisibilité et reste nul | proposition + preuve | L2:l433-437,L2:l1531-1535,L3:l67,L4:l233,L5:l497-500 | II.B.3 | mixte |
| R76 | Montrer qu'un polynôme en divise un autre par division euclidienne | méthode | L3:l233-235,L5:l543-545 | II.B.3 | mixte |
| R77 | Divisibilité dans C[X] de polynômes réels | théorème + preuve | L1:l265-267,L1:l269 | II.B.3 | garder L1 |

# Extraits des sources

## L1 p. 5, lignes 224-279
Pour la conjugaison des polynômes, on suppose que $\mathbb{K}=\mathbb{C}$.

Définition-théorème (Conjugaison) On pose $\overline{P} = \sum_{k=0}^{+\infty} \overline{a}_k X^k$ pour tout $P = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{C}[X]$. Pour tous $P, Q \in \mathbb{C}[X]$ : $\overline{\lambda P + Q} = \overline{\lambda} \overline{P} + \overline{Q}$, $\overline{PQ} = \overline{P} \overline{Q}$ et $\overline{P \circ Q} = \overline{P} \circ \overline{Q}$.

Seuls les coefficients sont vraiment conjugués. En particulier, $\overline{X}=X$.

### 2 DIVISIBILITÉ ET DIVISION EUCLIDIENNE DANS K[X]

Si on veut une définition simple et générale, l'arithmétique est la théorie de la divisibilité dans les anneaux. La notion de divisibilité peut être définie dans n'importe quel anneau, et pas seulement dans $\mathbb{Z}$, et les anneaux sont plus ou moins semblables ou dissemblables selon les propriétés de leur relation de divisibilité. Nous nous contenterons quant à nous des anneaux $\mathbb{Z}$ et $\mathbb{K}[X]$ et verrons peu à peu qu'ils sont quasiment identiques d'un point de vue arithmétique. À quoi cela tient-il? Ces deux anneaux partagent un même théorème de la division euclidienne.

Définition-théorème (Relation de divisibilité) Soient $A, B \in \mathbb{K}[X]$. On dit que $A$ divise $B$, ce qu'on note $A \mid B$, si $B = AP$ pour un certain $P \in \mathbb{K}[X]$. On dit aussi que $A$ est un diviseur de $B$, que $B$ est divisible par $A$ ou que $B$ est un multiple de $A$.

- Relation d'ordre : La relation de divisibilité | est réflexive et transitive sur $\mathbb{K}[X]$, mais pas antisymétrique car pour tous $A, B \in \mathbb{K}[X]$ :

$A \mid B \quad \text{et} \quad B \mid A \quad \Longleftrightarrow \quad \exists \lambda \in \mathbb{K}^{*}, \quad A = \lambda B.$ Le cas échéant, on dit que $A$ et $B$ sont associés.

Cela dit, la relation | est une relation d'ordre sur l'ensemble des polynômes unitaires ou nuls de $\mathbb{K}[X]$.

- Combinaisons linéaires et produits : Soient $A, B, C, D \in \mathbb{K}[X]$.

— Si $D$ | $A$ et $D$ | $B$, alors $D$ | $(AU + BV)$ pour tous $U, V \in \mathbb{K}[X]$.

— Si $A \mid B$ et $C \mid D$, alors $AC \mid BD$, et en particulier, $A^k \mid B^k$ pour tout $k \in \mathbb{N}$.

Démonstration Pour le défaut d'antisymétrie, si $A = \lambda B$ pour un certain $\lambda \in \mathbb{K}^*$, alors $B = \frac{1}{\lambda} A$, donc $A \mid B$ et $B \mid A$. Réciproquement, faisons l'hypothèse que $A \mid B$ et $B \mid A$. Ainsi, $A = BP$ et $B = AQ$ pour certains $P, Q \in \mathbb{K}[X]$, donc $B = B(PQ)$.

— Si B = 0, alors A = BP = 0, donc A = λB pour λ = 1.

— Si $B \neq 0$, alors PQ = 1 par intégrité de K[X], donc $\deg(P) + \deg(Q) = 0$, donc $\deg(P) = \deg(Q) = 0$ car $\deg(P)$ et $\deg(Q)$ appartiennent à N ∪ $\{-\infty\}$. Ainsi, P est une constante non nulle $\lambda$ et $A = \lambda B$.

Nous pratiquons la division euclidienne des polynômes depuis la fin du chapitre « Techniques élémentaires de calcul intégral », mais nous n'avions rien démontré à ce moment-là.

Théorème (Théorème de la division euclidienne) Soient $A, B \in \mathbb{K}[X]$ avec $B \neq 0$. Il existe un et un seul couple $(Q, R) \in \mathbb{K}[X] \times \mathbb{K}[X]$ pour lequel $A = BQ + R$ et $\deg(R) < \deg(B)$. On appelle $A$ le dividende de la division euclidienne de $A$ par $B$, $B$ son diviseur, $Q$ son quotient et $R$ son reste.

<!-- p. 6 -->
### Démonstration

- Existence : Êtes-vous d'accord que toute partie non vide $\mathbb{N} \cup \{-\infty\}$ possède un plus petit élément ? Tant mieux. Notons $b$ le degré de $B$ et $\beta$ son coefficient dominant. L'ensemble $\mathcal{D} = \left\{\deg(A - BK) \mid K \in \mathbb{K}[X]\right\}$ est une partie non vide de $\mathbb{N} \cup \{-\infty\}$, donc possède un plus petit élément $r$. Notons $Q \in \mathbb{K}[X]$ un polynôme pour lequel $\deg(A - BQ) = r$, puis posons $R = A - BQ$. Est-il vrai que $\deg(R) < \deg(B)$ ? Par l'absurde, supposons $r \geqslant b$ et notons $\rho$ le coefficient dominant de $R$. Alors $\deg\left(R - \frac{\rho}{\beta} X^{r-b}B\right) < r$ car la soustraction de $\frac{\rho}{\beta} X^{r-b}B$ tue le terme dominant $\rho X^r$ de $R$. Pourtant, $\deg\left(R - \frac{\rho}{\beta} X^{r-b}B\right) = \deg(A - BK) \in \mathcal{D}$ pour $K = Q + \frac{\rho}{\beta} X^{r-b}$, donc la minimalité de $r$ est contredite et $r < b$ comme voulu.

- Unicité : Soient $(Q_1, R_1)$ et $(Q_2, R_2)$ deux couples de division euclidienne de $A$ par $B$. Si $Q_1 \neq Q_2$, alors $\deg(Q_1 - Q_2) \geqslant 0$, donc : $\deg(B) \leqslant \deg(B) + \deg(Q_1 - Q_2) \leqslant \deg(B(Q_1 - Q_2)) = \deg(R_1 - R_2) \leqslant \max\left\{\deg(R_1), \deg(R_2)\right\} < \deg(B)$ — contradiction. Ainsi $Q_1 = Q_2$, donc $R_1 = A - BQ_1 = A - BQ_2 = R_2$.

Telle qu'elle est définie, la notion de divisibilité aurait pu dépendre du corps K, mais en fait non.

Théorème (Divisibilité dans $\mathbb{C}[X]$ de polynômes réels) Soient $A, B \in \mathbb{R}[X]$ — à coefficients réels, donc. A divise $B$ dans $\mathbb{C}[X]$ si et seulement si $A$ divise $B$ dans $\mathbb{R}[X]$.

Démonstration On peut effectuer a priori deux divisions euclidiennes de $B$ par $A$, une dans $\mathbb{R}[X]$ et une dans $\mathbb{C}[X]$. Cela dit, la division euclidienne dans $\mathbb{R}[X]$ est aussi une division euclidienne dans $\mathbb{C}[X]$, donc par unicité de la division euclidienne dans $\mathbb{C}[X]$, les deux divisions euclidiennes coïncident et le résultat en découle.

À partir de ce théorème dans $\mathbb{K}[X]$ identique à celui que nous avons démontré dans $\mathbb{Z}$, deux chemins naturels d'étude de $\mathbb{K}[X]$ se présentent à nous. Nous pourrions suivre la piste arithmétique des PGCD, relations de Bézout, lemme d'Euclide et prouver que les polynômes possèdent une et une seule factorisation irréductible, cet analogue polynomial de la factorisation première dans $\mathbb{Z}$. Le long de ce chemin, les preuves sont essentiellement les mêmes que dans $\mathbb{Z}$, mais nous verrons cela plus tard au chapitre « Arithmétique des polynômes et fractions rationnelles ». L'autre chemin que nous suivons à présent, c'est celui des racines, très spécifique aux polynômes et qui nous permet de contourner l'arithmétique encore quelques temps.

### 3 RACINES

### 3.1 RACINES ET MULTIPLICITÉS

Théorème (Division euclidienne par $X - \lambda$ ) Soient $\lambda \in \mathbb{K}$ et $P \in \mathbb{K}[X]$. Le reste de la division euclidienne de $P$ par $X - \lambda$ est $P(\lambda)$.

## L2 p. 9, lignes 372-465
- Comme dans la proposition 11 de la page ci-contre et avec une démonstration similaire, on a, pour $(A,B,P)\in\mathbb{IK}[X]^{3}$ et $(\lambda,\mu)\in\mathbb{IK}^{2}$ :

$$
(\lambda A + \mu B) (P) = \lambda A (P) + \mu B (P) \quad \text { et } \quad (A B) (P) = A (P) B (P).
$$

### II Divisibilité et division euclidienne

### 1 Multiples, diviseurs

### Définition 8

Soit $A$ et $B$ deux polynômes de $\mathbb{K}[X]$. On dit que $B$ divise $A$ ou que $A$ est multiple de $B$, et l'on note $B \mid A$, s'il existe $C \in \mathbb{K}[X]$ tel que $A = BC$. On dit aussi que $B$ est un diviseur de $A$ ou que $A$ est un multiple de $B$.

Ex. 3. Le polynôme $B = (X - 1)(X - 2)$ divise $A = (X - 1)^{2}(X - 2)(X^{2} + X + 1)$. En effet, $A = BC$, où $C = (X - 1)(X^{2} + X + 1)$.

### Remarques

- Si $B \mid A$ et si $A$ est non nul, alors $\deg B \leqslant \deg A$.

En effet, il existe alors un polynôme C non nul tel que A = BC, et donc :

$$
\deg A = \deg B + \deg C \geqslant \deg B.
$$

- Étant donné trois polynômes $A, B$ et $D$, on a :

$$
\forall (P, Q) \in \mathbb {K} [ X ]^{2} \quad (D \mid A \text { et } D \mid B) \Rightarrow D \mid P A + Q B.
$$

- Transitivité de la divisibilité. Étant donné trois polynômes $A$, $B$ et $C$, on a :

$$
(A \mid B \text { et } B \mid C) \implies A \mid C.
$$

<!-- p. 10 -->
### 2 Division euclidienne dans IK[X]

### Théorème 12 (Division euclidienne)

Soit A et B deux polynômes de $\mathbb{K}[X]$, avec $B \neq 0$. Il existe un unique couple $(Q, R)$ de polynômes de $\mathbb{K}[X]$ vérifiant :

$$
A = B Q + R \quad \text { et } \quad \deg R < \deg B.
$$

On appelle $Q$ le quotient et $R$ le reste de la division euclidienne de $A$ par $B$.

Démonstration page 729

Principe de démonstration.

- Pour l'unicité, on suppose que $(Q_{1}, R_{1})$ et $(Q_{2}, R_{2})$ sont deux couples vérifiant les conditions demandées, et l'on étudie $\deg(R_{2} - R_{1})$.

- L'existence se démontre par récurrence en « suivant » l'algorithme présenté ci-après.

### Proposition 13

Soit A et B deux polynômes de $\mathbb{K}[X]$ avec $B \neq 0$. Le polynôme B divise A si, et seulement si, le reste de la division de A par B est nul.

Démonstration page 729

### Algorithm de la division euclidienne

On peut effectuer une division euclidienne en la « posant », comme pour une division d'entiers. Comme dans le cas des entiers, l'idée est de trouver les termes du quotient un à un (c'est-à-dire, monôme par monôme), en partant des termes les plus importants (c'est-à-dire de plus haut degré).

Pour commencer, on choisit le monôme $cX^{i}$ de telle sorte que $cX^{i}B$ et A aient le même degré et le même coefficient dominant. On se ramène ainsi à la division euclidienne de $A - cX^{i}B$ (qui est de degré strictement inférieur à celui de A) par B, et ainsi de suite jusqu'à aboutir à un polynôme de degré strictement inférieur à celui de B.

Par exemple, dans le calcul suivant, le monôme $2X^{3}$ du quotient a été choisi pour que le produit $2X^{3}(X^{2}+2)=2X^{5}+4X^{3}$ ait précisément le même degré et le même coefficient dominant que $2X^{5}-3X^{4}+3X^{3}+5X+1$ ; on recommence alors le procédé avec la différence de ces deux polynômes, qui est maintenant de degré 4, etc.

$$
\begin{array}{cc} 2 X^{5} & -3 X^{4} \quad + 3 X^{3} \\ -\left(2 X^{5} \right. & + 4 X^{3}) \\ \hline & -3 X^{4} \quad - \quad X^{3} \\ \hline & -\left(-3 X^{4} \right. \\ & -\quad X^{3} \quad + 6 X^{2} \\ & -\left(-\quad X^{3} \right. \\ & 6 X^{2} \quad + 7 X \quad + 1 \\ & -\left(6 X^{2} \right. \\ & 7 X \quad - 11 \end{array} \qquad \begin{array}{cc} + 5 X & + 1 \\ + 5 X & + 1 \\ & -6 X^{2}) \\ + 5 X & + 1 \\ & -2 X) \\ & - (6 X^{2} \quad + 1 2) \\ & - (6 X^{2} \quad + 1 2) \\ & -11 \end{array} \qquad \begin{array}{c} X^{2} + 2 \\ \hline 2 X^{3} - 3 X^{2} - X + 6 \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hline \\ \hbar^{-1} = 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 1 0, 1 1, 1 2, 1 3, 1 4, 1 5, 1 6, 1 7, 1 8, 1 9, 2 0, 2 1, 2 2, 2 3, 2 4, 2 5, 2 6, 2 7, 2 8, 2 9, 3 0, 3 1, 3 2, 3 3, 3 4, 3 5, 3 6, 3 7, 3 8, 3 9, 4 0, 4 1, 4 2, 4 3, 4 4, 4 5, 4 6, 4. \end{array}
$$

On a alors :

$$
2 X^{5} - 3 X^{4} + 3 X^{3} + 5 X + 1 = (X^{2} + 2) (\underbrace {2 X^{3} - 3 X^{2} - X + 6}_{\text {quotient}}) + (\underbrace {7 X - 1 1}_{\text {reste}}).
$$

<!-- p. 11 -->

**Définition 10**

**Définition 11**

## L2 p. 28, lignes 1461-1543
<!-- p. 29 -->
et, d'après les règles de calcul dans IK :

$$
\begin{array}{l} (A B) (\alpha) = \sum_{k = 0}^{n} \sum_{\ell = 0}^{m} a_{k} b_{\ell} \alpha^{k + \ell} \\ = \sum_{k = 0}^{n} \sum_{\ell = 0}^{m} a_{k} \alpha^{k} b_{\ell} \alpha^{\ell} = \left(\sum_{k = 0}^{n} a_{k} \alpha^{k}\right) \left(\sum_{\ell = 0}^{m} b_{\ell} \alpha^{\ell}\right) = A (\alpha) B (\alpha). \end{array}
$$

### Théorème 12

Unicité. Soit $(Q_{1}, R_{1}) \in \mathbb{K}[X]^{2}$ et $(Q_{2}, R_{2}) \in \mathbb{K}[X]^{2}$ tels que :

$$
\bullet \quad A = B Q_{1} + R_{1} \quad \text { avec } \quad \deg R_{1} < \deg B,
$$

$$
\bullet \quad A = B Q_{2} + R_{2} \quad \text { avec } \quad \deg R_{2} < \deg B.
$$

On a alors :

$$
(Q_{1} - Q_{2}) B = R_{2} - R_{1}.
$$

Les hypothèses sur $R_1$ et $R_2$ entraînent $\deg(R_2 - R_1) < \deg B$. Par ailleurs, on a :

$$
\deg \left(R_{2} - R_{1}\right) = \deg \left(\left(Q_{1} - Q_{2}\right) B\right) = \deg \left(Q_{1} - Q_{2}\right) + \deg B.
$$

En retranchant $\deg B$ (qui est un entier car $B \neq 0$ ), on obtient $\deg(Q_1 - Q_2) < 0$, donc $Q_1 - Q_2 = 0$, d'où l'on tire $Q_1 = Q_2$, puis $R_1 = R_2$.

Existence. Notons $m = \deg B$. On peut donc écrire $B = \sum_{k=0}^{m} b_k X^k$, avec $b_m \neq 0$.

Si $m=0$, le polynôme $B$ est constant non nul, donc il suffit de poser $Q=b_{m}^{-1}A$ et $R=0$. Dans la suite, on suppose donc $m\in\mathbb{N}^{*}$ et l'on démontre par récurrence sur $n\in\mathbb{N}^{*}$ la propriété $H_{n}:$ « Pour tout polynôme $A$ de $\mathbb{K}_{n-1}[X]$, il existe un couple $(Q,R)\in\mathbb{K}[X]^{2}$ tel que $A=BQ+R$ et $\deg R<m$ .»

- La propriété $H_{n}$ est vraie pour tout entier $n \leqslant m$, car si $\deg A < m$, il suffit de prendre $R = A$ et $Q = 0$.

- Supposons $H_{n}$ pour un certain $n \geqslant m$, et démontrons $H_{n+1}$.

Soit $A \in \mathbb{IK}_{n}[X]$. On peut écrire $A = \sum_{k=0}^{n} a_{k} X^{k}$ et alors le polynôme :

$$
A_{1} = A - a_{n} b_{m}^{-1} X^{n - m} B\tag{a}
$$

$(a)$

appartient à $\mathbb{IK}_{n-1}[X]$. On peut donc lui appliquer l'hypothèse de récurrence : il existe un couple $(Q_1, R)$ tel que :

$$
A_{1} = B Q_{1} + R \quad \text { avec } \quad \deg R < m.\tag{b}
$$

$(b)$

En posant :

$$
Q = Q_{1} + a_{n} b_{m}^{-1} X^{n - m}
$$

et en utilisant (a) et (b), on obtient :

$$
A = B Q + R.
$$

Proposition 13 Soit A et B deux polynômes de $\mathbb{K}[X]$ avec $B \neq 0$.

- Si le reste de la division euclidienne de $A$ par $B$ est nul, il existe $Q \in \mathbb{IK}[X]$ tel que $A = BQ$ donc $B$ divise $A$.

- Réciproquement, si $B$ divise $A$, il existe un polynôme $Q$ tel que $A = BQ$ et l'unicité de la division euclidienne prouve que $Q$ et 0 sont respectivement les quotient et reste de la division euclidienne de $A$ par $B$, puisque $\deg 0 = -\infty < \deg B \in \mathbb{N}$.

<!-- p. 30 -->
Proposition 15 Démontrons par récurrence sur $p \in \mathbb{N}^*$ qu'un polynôme admettant $p$ racines distinctes, notées $\alpha_1, \ldots, \alpha_p$, est divisible par $\prod_{i=1}^{p} (X - \alpha_i)$.

- C'est vrai pour $p = 1$ d'après la proposition 14 de la page 711.

- Supposons le résultat vrai pour $p \in \mathbb{N}^*$ et démontrons-le pour $p + 1$. Soit $A$ un polynôme admettant $p + 1$ racines distinctes; notons-les $\alpha_0, \alpha_1, \ldots, \alpha_p$.
D'après l'hypothèse de récurrence, il existe un polynôme $B_1 \in \mathbb{K}[X]$ tel que :

## L3 p. 1, lignes 52-75
Théorème 16.4.— Soit $P \in \mathbb{K}[X]$ un polynôme de degré inférieur ou égal à $n$ et $\alpha \in \mathbb{K}$. Alors :

$$
\boxed {P = P (\alpha) + \frac {P^{\prime} (\alpha)}{1 !} (X - \alpha) + \frac {P^{\prime \prime} (\alpha)}{2 !} (X - \alpha)^{2} + \dots + \frac {P^{(n)} (\alpha)}{n !} (X - \alpha)^{n} = \sum_{k = 0}^{n} \frac {P^{(k)} (\alpha)}{k !} (X - \alpha)^{k}}
$$

### Divisibilité dans $\mathbb{K}[X]$

Définition : Soit $(A, B) \in \mathbb{K}[X]^{2}$ deux polynômes. B divise A s'il existe un polynôme $Q \in \mathbb{K}[X]$ tel que $A = B \times Q$. On note $B \mid A$ cette relation.

<!-- p. 2 -->
Théorème 16.5.— Division euclidienne —. Soit $(A, B) \in \mathbb{K}[X] \times (\mathbb{K}[X] \setminus \{0\})$.

Il existe un couple $(Q,R)\in \mathbb{K}[X]^2$, unique tel que $\left\{ \begin{array}{ll}A = B\times Q + R\\ d^{\circ}R < d^{\circ}B \end{array} \right.$

Remarque : si $B \neq 0$, alors $B \mid A$ ssi le reste de la division euclidienne de $A$ par $B$ est nul.

- Racines d'un polynôme

Définition : Soit $P \in \mathbb{K}[X]$ et $\alpha \in \mathbb{K}$. $\alpha$ est racine de $P$ si $P(\alpha) = 0$.

Théorème 16.6.— Caractérisation des racines —. Soit $P \in \mathbb{K}[X]$ et $\alpha \in \mathbb{K}$.

$\alpha$ est racine de $P$ si et seulement si $(X - \alpha)$ divise $P$

## L3 p. 4, lignes 200-243
▶ P est de degré strictement négatif;

▶ P est de degré inférieur à n et a (au moins) $n+1$ racines comptées avec multiplicité;

▶ P possède une infinité de racines.

Remarque : cette méthode s'applique aussi pour démontrer que deux polynômes $P_{1}$ et $P_{2}$ sont égaux : il suffit d'appliquer les méthodes ci-dessus à $P = P_{1} - P_{2}$.

### Divisibilité

Division euclidienne de $A$ par $B$ dans $\mathbb{K}[X]$

Lorsque A et B sont déterminés explicitement, vous obtenez la division euclidienne de A par B, en posant la division suivant les puissances décroissantes :

Exemple : posons la division euclidienne de $A = X^{4} - 5X^{3} + 6X - 2$ par $B = X^{2} - 2$.

<!-- p. 5 -->
$$
\begin{array}{cccccc} A \leftrightarrow & X^{4} & -5 X^{3} & + 6 X & -2 \\ & & -5 X^{3} & + 2 X^{2} & + 6 X & -2 \\ & & & + 2 X^{2} & -4 X & -2 \\ & & & & -4 X & + 2 \end{array} \quad \left| \begin{array}{cc} X^{2} - 2 & \leftrightarrow B \\ \hline X^{2} - 5 X + 2 \end{array} \right.
$$

Lorsque les coefficients ne sont pas explicites, on peut obtenir le reste en procédant comme suit :

### ☐ Méthode 16.4.— Comment calculer le reste de la d.e. de A par B

Si $d^{\circ}B = p$, vous savez que $d^{\circ}R \leqslant p - 1$. Vous devez donc déterminer les $p$ coefficients de $R$, pour cela, il faut $p$ équations.

- Pour obtenir ces équations, évaluez la relation $A = B \times Q + R$, aux points $\alpha$ qui annulent $B$.

- S'il vous en manque, c'est que B a des racines multiples. Vous pouvez alors dériver la relation $A = B \times Q + R$ et évaluer en $\alpha$ pour obtenir plus d'équations.

Exemple : calculons le reste de la division euclidienne de $A = X^{n} + 2X - 2$ par $B = (X - 1)^{2}$. D'après le théorème 16.5, A s'écrit $A = B \times Q + R$, où $R = aX + b$ est un polynôme de degré inférieur à 1. En évaluant cette égalité polynomiale ainsi que sa dérivée en $\alpha = 1$, on obtient que $a = n + 2$ et $b = -n - 1$. Finalement, $R(X) = (n + 2)X - (n + 1)$.

### ☐ Méthode 16.5.— Comment montrer que Q divise P

- À l'aide de la division euclidienne de $P$ par $Q$ : si le reste est nul, alors $Q$ divise $P$.

▶ Lorsque Q est scindé $Q = \prod_{k=1}^{p}(X - \alpha_k)^{r_k}$, les $\alpha_k$ étant deux à deux distincts, il suffit de vérifier que les $\alpha_1, \ldots, \alpha_p$ sont racines de P de multiplicités supérieures à $r_1, \ldots r_p$ respectivement. Le théorème 16.7 permet alors de conclure que $Q \mid P$.

▶ Si les décompositions primaires de P et Q sont connues, il suffit de vérifier que tout facteur irréductible de Q apparaît dans la décomposition de P avec un exposant supérieur.

### Racines d'un polynôme

☐ Méthode 16.6.— Comment montrer que $\alpha$ est racine de P

## L4 p. 4, lignes 199-280
P = \sum_{k = 0}^{\deg (P)} \frac {P^{(k)} (\alpha)}{k !} (X - \alpha)^{k}.
$$

<!-- p. 5 -->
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

Q et R sont respectivement appelés quotient et reste de la division euclidienne de A par B.

Remarques.

— La condition $\deg(R) < \deg(B)$ signifie R = 0 ou $0 \leqslant \deg(R) < \deg(B)$.

— A est divisible par B si, et seulement si, R = 0.

PREUVE.

### Non multiplicité

Supposons qu'il existe des polynômes $Q_{1}, Q_{2}, R_{1}$ et $R_{2}$ de $\mathbf{R}[X]$ tels que: $\left\{\begin{array}{l}A = BQ_{1} + R_{1}\\ \deg(R_{1}) < \deg(B)\end{array}\right.$ et $\left\{\begin{array}{l}A = BQ_{2} + R_{2}\\ \deg(R_{2}) < \deg(B)\end{array}\right.$, alors on a $B(Q_{1}-Q_{2}) = R_{1}-R_{2}$ ce qui entraîne que $\deg(R_{1}-R_{2}) \geqslant \deg(B)$. Or, par hypothèse, $\deg(R_{1}-R_{2}) < \deg(B)$, donc $Q_{1}-Q_{2}=0$ c'est-à-dire $Q_{1}=Q_{2}$ et par suite $R_{1}=R_{2}$.

Existence

Posons $B = b_{0} + \cdots + b_{m} X^{m}$ un polynôme de degré $m \in N$.

On remarque que si $m=0$, alors il suffit de choisir $Q=A/b_{0}\in\mathbf{K}[X]$ et $R=0$ pour avoir $A=BQ+R$ et $\deg(R)<\deg(B)$.

Supposons pour toute la suite que $m \in \mathbf{N}^{*}$.

Soit $n\in\mathbf{N}$, notons $\mathcal{P}(n)$ la propriété :

Pour tout polynôme $A \in \mathbf{K}[X]$ de degré $n$, il existe $Q, R \in \mathbf{K}[X]$ tel que :

$$
A = B Q + R \quad \text { et } \quad \deg (R) < \deg (B).
$$

- Initialisation : si $\deg(A) = 0$, alors $A$ est une constante, on pose $Q = 0$ et $R = A$. On a bien $A = BQ + R$ et $\deg(R) = \deg(A) < \deg(B) = m$. Ce qui nous assure que $\mathcal{P}(0)$ est vraie.

√ On a aussi $\mathcal{P}(1),\ldots,\mathcal{P}(m-1)$ vraies, car $\deg(R)=\deg(A)<\deg(B)$.

<!-- p. 6 -->
- Hypothèse de récurrence : supposons que pour un entier donné $n \geqslant m$, la propriété $\mathcal{P}(n)$ est vraie.

- Hérédité : Soit $A = a_{n+1}X^{n+1} + a_nX^n + \cdots + a_0$ avec $a_{n+1} \neq 0$. Posons $A_1 = A - B\frac{a_{n+1}}{b_m} X^{n-m}$ (c'est-à-dire que l'on a éliminé le monôme $a_{n+1}X^{n+1}$ de $A$ ). Sachant que $\deg(A_1) \leqslant n$, alors d'après l'hypothèse de récurrence appliquée à $A_1$, il existe $Q_1, R_1$ des polynômes de $\mathbf{K}[X]$ tels que $A_1 = BQ_1 + R_1$ et $\deg(R_1) < \deg(B)$. Il vient donc :

$$
A = B \left(\frac {a_{n + 1}}{b_{m}} X^{n - m} + Q_{1}\right) + R_{1}.
$$

Ainsi $Q = \frac{a_{n+1}}{b_m} X^{n-m} + Q_1$ et $R = R_1 \text{ avec } \deg(R) < \deg(B) \text{ conviennent.}$

- Conclusion, d'après le principe de récurrence, la propriété $\mathcal{P}(n)$ est vraie pour tout $n \in \mathbf{N}$.

Proposition 17.6 (Division par $(X - \alpha)$ ).

Soit $\alpha\in\mathbf{K}$, le reste de la division euclidienne de $P\in\mathbf{K}[X]$ par $X-\alpha$ est $P(\alpha)$.

PREUVE. La division euclidienne de $P$ par $X-\alpha$ donne un unique $(Q,R)\in\mathbf{K}[X]^{2}$ tel que $P=(X-\alpha)Q+R$ où $R$ est une constante car $\deg(R)<\deg(X-\alpha)=1$. Ainsi $P(\alpha)=R$.

## L4 p. 10, lignes 478-522
Théorème 17.6 (Relations entre coefficients et somme et produit des racines).

Soit un polynôme $P = a_{n}X^{n} + a_{n-1}X^{n-1} + \cdots + a_{2}X^{2} + a_{1}X + a_{0} \in \mathbf{K}[X]$ de degré $n \geqslant 1$. Si $\alpha_{1}, \alpha_{2}, \ldots, \alpha_{n}$ sont les racines distinctes ou non de P, alors :

$$
\alpha_{1} + \alpha_{2} + \dots + \alpha_{n} = -\frac {a_{n - 1}}{a_{n}} e t \alpha_{1} \times \alpha_{2} \times \dots \times \alpha_{n} = (-1)^{n} \frac {a_{0}}{a_{n}}.
$$

### Méthodes

### Méthode 1 : Savoir effectuer une division euclidienne

Pour faire la division euclidienne de $A \in \mathbf{K}[X]$ par $B \in \mathbf{K}[X] \setminus \{0\}$, on applique l'algorithme qui a permis de prouver l'existence de $Q$ et $R$ tels que $A = BQ + R$ et $\deg(R) < \deg(B)$ voir théorème 17.2. Le principe de cet algorithme est la construction progressive des monômes $c_r X^r$ de $Q$ tels que le monôme de plus haut degré de $c_r X^r \times B$ soit égal au monôme de plus haut degré du dividende.

### Exemple 17.1

Déterminer le quotient et le reste de la division euclidienne du polynôme :

$$
A = 2 X^{4} + 7 X^{3} + 11 X^{2} + 9 X - 2 \text { par } B = X^{2} + 2 X + 3.
$$

Solution :

On pose :

$$
\begin{array}{cc} 2 X^{4} + 7 X^{3} + 11 X^{2} + 9 X - 2 & X^{2} + 2 X + 3 \\ -\underline {{2 X^{4} + 4 X^{3} + 6 X^{2}}} & \\ \hline 3 X^{3} + 5 X^{2} + 9 X - 2 & 2 X^{2} + 3 X - 1 \\ -\underline {{3 X^{3} + 6 X^{2} + 9 X}} & \\ \hline - X^{2} - 2 & \\ -\underline {{-X^{2} - 2 X - 3}} & \\ \hline 2 X + 1 & \end{array}
$$

On obtient donc $Q = 2X^3 + 3X - 1$ et $R = 2X + 1$. On peut ainsi écrire :

$$
2 X^{4} + 7 X^{3} + 11 X^{2} + 9 X - 2 = (X^{2} + 2 X + 3) (2 X^{3} + 3 X - 1) + (2 X + 1).
$$

<!-- p. 11 -->

Méthode 2 : Savoir montrer que $(X - \alpha)^{k}(X - \beta)|P$ où $k\in \mathbf{N}^{*}$ Pour cela, il suffit de prouver que :

$$
P (\beta) = 0 \text { et } P (\alpha) = P^{\prime} (\alpha) = \dots = P^{(k - 1)} (\alpha) = 0.

## L5 p. 8, lignes 415-522
Remarque : On peut avoir des problèmes de confusions et d'ambiguïtés dus aux notations :

Il ne faut pas confondre  $P(X+1)$, la composée de P par  $X+1$, avec  $P(X+1)$, le produit de P par  $X+1$.

Pour éviter cette ambiguïté, on écrira plutôt  $(X+1)P$  dans le cas d'un produit. On peut aussi écrire  $P_{\circ}(X+1)$.

### 2. Divisibilité dans K[X]

Le fait de pouvoir factoriser des expressions polynomiales permet d'introduire un vocabulaire similaire à celui des entiers naturels (diviseurs, multiple, quotient, reste, division euclidienne, algorithme d'Euclide, PGCD, ...) avec quelques nuances.

### 2.1. Diviseurs

```txt
Definition : Diviseur d'un polynome
Soit A et B dans K[X] avec B non nul.
B divise A (ou B est un diviseur de A) s'il existe Q ∈ K[X] tel que A = BQ.
On note B | A.
On dit aussi que A est un multiple de B.
```

$$
\boldsymbol {K} [ X ], Q_{1} - Q_{2} = 0,
$$

Remarque : • Si $B=0$, alors $A=0$ et $Q$ est quelconque. Mais on **ne dira pas** que 0 est un diviseur de 0… • Si $B\neq0$, alors $Q$ est unique. En effet, en supposant que $A=BQ_1=BQ_2$, alors $(Q_1-Q_2)B=0$ et par intégrité de $\mathbf{K}[X]$, $Q_1-Q_2=0$, donc

$$
Q_{1} = Q_{2}
$$

Propriété

Soit A et B dans K[X].

Si B divise A, alors  $\forall \lambda \in K^{*}$,  $\lambda B$  divise A.

<!-- p. 9 -->
Soit $a \in K$ et $P \in K[X]$. Le reste de la division euclidienne de $P$ par $X - a$ est $\tilde{P}(a)$.

```txt
Propriétés
Soit A et B dans K[X] tels que B divise A.
• Si A ≠ 0, alors deg(B) ≤ deg(A).
• Contraposée : Si deg(B) > deg(A), alors A = 0.
```

### Définition

Deux polynômes $A$ et $B$ de $\mathbf{K}[X]$ sont associés s'il existe $\lambda \in \mathbf{K}^*$ tel que $A = \lambda B$.

$A$ et $B \in K[X]$ sont associés $\underline{\mathbf{ssi}} A \mid B$ et $B \mid A$.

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

Autrement dit, si on note $\deg(B) = b \in \mathbb{N}$, alors $R \in K_{b-1}[X]$.

```txt
Conséquence immédiate
B divise A ssi R = 0.
```

Propriété : Reste de la division euclidienne par un polynôme affine unitaire

Méthode pour déterminer la division euclidienne dans K[X]

```txt
On écrit les polynômes A et B dans l'ordre des puissances décroissantes.
On pose la division sous la forme :
A    B
    Q
R
```

Remarque : On fera bien attention à laisser des espaces lorsqu'une puissance de X manquera dans le dividende.

Astuce : Méthode de Horner ou de Ruffini

Pour effectuer la division euclidienne d'un polynôme $P$ par un polynôme $X - x_0$, on utilise l'algorithme de Horner.

On a déjà vu que le reste vaut $\tilde{P}(x_0)$. Cherchons à calculer le quotient.

Soit $P = a_{n}X^{n} + a_{n - 1}X^{n - 1} + \ldots +a_{1}X + a_{0} = (X - x_{0})Q + \widetilde{P}(x_{0})\mathrm{avec}\deg (Q) = n - 1.$

## L5 p. 10, lignes 535-553
Par identification : $q_{n - 1} = a_n$ ce qui donne $q_{n - 1} = a_n$ $\cdots$ $q_{k - 1} - q_kx_0 = a_k$ pour $0 < k < n$ $q_{k - 1} = a_k + q_kx_0$ $\cdots$ $\widetilde{P}(x_0) - q_0x_0 = a_0.$ $\widetilde{P}(x_0) = a_0 + q_0x_0$

Ainsi les n valeurs de la suite $(q_{k})_{0\leq k\leq n-1}$ sont les n valeurs calculées par l'algorithme de Horner.

<table><tr><td>Coefficients de  $P$ </td><td> $a_n$ </td><td> $a_{n-1}$ </td><td>...</td><td> $a_2$ </td><td> $a_1$ </td><td> $a_0$ </td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Coefficients de  $Q$ </td><td> $q_{n-1}$ </td><td> $q_{n-2} = a_{n-1} + q_{n-1}x_0$ </td><td>...</td><td> $q_1 = a_2 + q_2x_0$ </td><td> $q_0 = a_1 + q_1x_0$ </td><td>Reste $\widetilde{P}(x_0) = a_0 + q_0x_0$ </td></tr></table>

La flèche  $\rightarrow$  signifie  $\times x_{0}$.

Méthode

Pour démontrer qu'un polynôme $A$ est divisible par un polynôme $B$, on peut effectuer la division euclidienne de $A$ par $B$ et montrer que le reste est nul.

### 3. Polynôme dérivé

On ne peut pas utiliser la notion de dérivée usuelle pour les polynômes formels car elle nécessite d'utiliser des propriétés de R, en particulier des calculs de limite. On va alors donner une définition de la dérivée formelle d'un polynôme. Celle-ci s'obtient en dérivant terme à terme. On reconnaît bien sûr la dérivée de la fonction polynôme correspondante de R dans R.

### 3.1. Dérivation dans $K[X]$

Definition : Derivée d'un polynôme
