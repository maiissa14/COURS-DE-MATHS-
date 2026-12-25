# Dossier de la partie VIII

## Plan

I. Ensemble des polynômes à une indéterminée
II. Divisibilité et division euclidienne
III. Fonctions polynomiales et racines
IV. Multiplicité et polynômes scindés
V. Dérivation
VI. Factorisation dans C[X] et R[X]
VII. Décomposition en éléments simples
VIII. Compléments
  A. Polynômes annulateurs d'une matrice carrée
    1. Définition et exemples
    2. Inverse et puissances d'une matrice
  B. Polynômes à coefficients dans F_p
    1. Ce qui est conservé, ce qui change
    2. Fonctions polynomiales sur F_p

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
| VIII | matrice carrée | $M$ | A (L1) |
| VIII | polynôme annulateur | $\Pi$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | définir un polynôme comme expression a_0+a_1X+…+a_nX^n ; la construction par les suites reste au I.A.4 seulement |
| D2 | toutes | - | deg(0) = -∞, avec -∞ + n = -∞ ; le polynôme nul n'a ni coefficient dominant ni ordre de multiplicité |
| D19 | VIII | R249, R250, R253, R256 | matrice notée M au lieu de A |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-650 | K est R ou C |
| L1:l653-679 | p est un nombre premier, F_p est le corps Z/pZ |
| L1:l604-650 | A est une matrice carrée d'ordre n à coefficients dans K |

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

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R249 | Polynôme en une matrice carrée | définition | L1:l604-606,L1:l608 | VIII.A.1 | HP PT/PTSI |
| R250 | Polynôme annulateur d'une matrice carrée | définition | L1:l610-612 | VIII.A.1 | HP PT/PTSI |
| R251 | X^3-2X^2-1 annule une matrice d'ordre 3 | exemple | L1:l614 | VIII.A.1 | HP PT/PTSI |
| R252 | X^2-tr(A)X+det(A) annule une matrice d'ordre 2 | exemple | L1:l616 | VIII.A.1 | HP PT/PTSI |
| R253 | Polynôme annulateur : polynômes en A et inversibilité | théorème + preuve | L1:l618-622,L1:l624-628 | VIII.A.2 | HP PT/PTSI |
| R254 | Inverse d'une matrice par un polynôme annulateur | exemple | L1:l630 | VIII.A.2 | HP PT/PTSI |
| R255 | Puissances d'une matrice : division euclidienne et racines | méthode | L1:l632 | VIII.A.2 | HP PT/PTSI |
| R256 | Puissances k-ièmes d'une matrice d'ordre 3 | exemple | L1:l634,L1:l636-650 | VIII.A.2 | HP PT/PTSI |
| R257 | Anneau F_p[X] : résultats conservés | remarque | L1:l4,L1:l653-665 | VIII.B.1 | HP PT/PTSI |
| R258 | Puissances de X+1 dans F_3[X] | exemple | L1:l667 | VIII.B.1 | HP PT/PTSI |
| R259 | Dans F_p[X], la dérivation et Taylor posent problème | mise en garde | L1:l669 | VIII.B.1 | HP PT/PTSI |
| R260 | Factorisation de X^p-X dans F_p[X] | exemple | L1:l671,L1:l673 | VIII.B.2 | HP PT/PTSI |
| R261 | Dans F_p[X], le polynôme n'est plus déterminé par sa fonction | remarque | L1:l675 | VIII.B.2 | HP PT/PTSI |
| R262 | Toute fonction de F_p dans F_p est polynomiale | théorème + preuve | L1:l677,L1:l679 | VIII.B.2 | HP PT/PTSI |

# Extraits des sources

## L1 p. 1, lignes 1-12
<!-- p. 1 -->
## POLYNÔMES ET RACINES

Dans ce chapitre, K est l'un des corps R ou C, sauf dans la dernière partie où une généralisation au cas des corps finis $F_{p}$ est abordée.

### 1 CONSTRUCTION DES ANNEAUX DE POLYNÔMES

Jusqu'ici, vous n'avez jamais distingué les polynômes des fonctions polynomiales, et pourtant nous allons faire en sorte que les polynômes ne soient plus des fonctions.

La fonction polynomiale $x \stackrel{P}{\longmapsto} 3x^{2} + 4x + 1$ est définie de R dans R, mais de nouvelles formes d'objets $P(x)$ apparaîtront dans les prochains mois dans lesquels x est autre chose qu'un nombre. Par exemple, pour tout $M \in \mathcal{M}_{n}(\mathbb{R})$, on aura envie et besoin de noter $P(M)$ la matrice $3M^{2} + 4M + I_{n}$. Plus généralement, dans tout anneau A dans lequel on sait multiplier par un réel, l'objet $3a^{2} + 4a + 1_{A}$ mérite d'être noté $P(a)$ pour tout $a \in A$. Le polynôme P gagnerait ainsi à être défini comme une recette de calcul dont les ingrédients sont les coefficients 1, 4 et 3 plutôt que comme une fonction.

## L1 p. 12, lignes 596-679
Théorème (Détermination d'un polynôme par ses valeurs) Soient $x_{1},\ldots,x_{n}\in\mathbb{K}$ distincts. On note $L_{1},\ldots,L_{n}$ leurs polynômes de Lagrange.

Pour tout $P \in \mathbb{K}_{n-1}[X]$ : $P = \sum_{i=1}^{n} P(x_i) L_i$, et aucun autre polynôme de la forme $\sum_{i=1}^{n} y_i L_i$ ne coïncide avec P.

Démonstration Pour tout $P \in \mathbb{K}_{n-1}[X]$, $P$ envoie $x_i$ sur $P(x_i)$ pour tout $i \in [[1, n]]$, donc d'après le théorème précédent, $P = P(x_1)L_1 + \ldots + P(x_n)L_n$.

<!-- p. 13 -->
### 5 POLYNÔMES ANNULATEURS D'UNE MATRICE CARRÉE

Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Pour tout $P = \sum_{k=0}^{+\infty} a_{k} X^{k} \in \mathbb{K}[X]$, on pose $P(A) = \sum_{k=0}^{+\infty} a_{k} A^{k}$. Le résultat de cette évaluation en $A$ est une matrice carrée et non pas un polynôme, mais on dit que cette matrice carrée est un polynôme en $A$. L'ensemble des polynômes en $A$ est quant à lui noté $\mathbb{K}[A]$.

✗ Attention ! Évalué en A, le polynôme constant 1 se change en $I_{n}$. Par exemple, si $P = X^{2} + 3$, alors $P(A) = A^{2} + 3I_{n}$.

Définition-théorème (Polynômes annulateurs d'une matrice carrée) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On appelle polynôme annulateur de $A$ tout polynôme $P \in \mathbb{K}[X]$ pour lequel $P(A) = 0$.

On dit aussi que A annule P, mais jamais que A est « racine de P ». Les racines sont définitivement des éléments de K.

Exemple Le polynôme $X^{3}-2X^{2}-1$ annule $A=\begin{pmatrix}1&1&1\\1&1&0\\0&1&0\end{pmatrix}$ car $A^{3}-2A^{2}-I_{3}=0$ après calcul.

Exemple Soit $A \in \mathcal{M}_2(\mathbb{C})$. Il n'est pas dur de vérifier coefficient par coefficient que le polynôme $X^2 - \operatorname{tr}(A)X + \det(A)$ annule $A$, i.e. que $A^2 = \operatorname{tr}(A)A - \det(A)I_2$. Par exemple, $X^2 - 6X - 1$ annule $\begin{pmatrix} 1 & 3 \\ 2 & 5 \end{pmatrix}$.

Théorème (Deux remarques sur les polynômes annulateurs) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$.

(i) Si A possède un polynôme annulateur de degré d, tout polynôme en A est combinaison linéaire des puissances $I_{n}, A, A^{2}, \ldots, A^{d-1}$.

(ii) Si $A$ possède un polynôme annulateur dont le coefficient constant est non nul, alors $A$ est inversible.

Démonstration Faisons l'hypothèse que $A$ possède un polynôme annulateur $\Pi = a_{d}X^{d} + \ldots + a_{1}X + a_{0}$ avec $a_{0}, \ldots, a_{d-1} \in \mathbb{C}$ et $a_{d} \in \mathbb{C}^{*}$.

(i) Soit $P \in \mathbb{C}[X]$. Par division euclidienne, $P = \Pi Q + R$ pour certains $Q \in \mathbb{C}[X]$ et $R \in \mathbb{C}_{d-1}[X]$, donc après évaluation en $A: P(A) = \Pi(A)Q(A) + R(A) = R(A)$, donc $P(A)$ est combinaison linéaire de $I_n, A, \ldots, A^{d-1}$.

(ii) Si $a_0 \neq 0$, alors: $-a_0 I_n = \sum_{k=1}^{d} a_k A^k = A \times \left( \sum_{k=1}^{d} a_k A^{k-1} \right) = \left( \sum_{k=1}^{d} a_k A^{k-1} \right) \times A$, donc $A$ est invertible. d'inverse $-\frac{1}{a_0} \sum_{k=1}^{d} a_k A^{k-1}$.

Exemple Revenons à la matrice $A=\begin{pmatrix}1&1&1\\1&1&0\\0&1&0\end{pmatrix}$ et à son polynôme annulateur $X^{3}-2X^{2}-1$. Comme $A^{3}-2A^{2}=I_{3}$, alors $A\times(A^{2}-2A)=(A^{2}-2A)\times A=I_{3}$, donc A est inversible et $A^{-1}=A^{2}-2A=\begin{pmatrix}0&1&-1\\0&0&1\\1&-1&0\end{pmatrix}$.

Les polynômes annulateurs d'une matrice carrée servent aussi à calculer ses puissances. Deux mots d'ordre en la matière, division euclidienne et racines!

Example On pose $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{pmatrix}$. Pour tout $k \in \mathbb{N}^*$ : $A^k = \frac{1}{3} \begin{pmatrix} 2^{k+1} + (-1)^k & 2^k - (-1)^k & 2^k - (-1)^k \\ 2^k - (-1)^k & 2^{k-1} + (-1)^k & 2^{k-1} + (-1)^k \\ 2^k - (-1)^k & 2^{k-1} + (-1)^k & 2^{k-1} + (-1)^k \end{pmatrix}$.

Démonstration $A^{2}=\begin{pmatrix}3&1&1\\1&1&1\\1&1&1\end{pmatrix}$ et $A^{3}=\begin{pmatrix}5&3&3\\3&1&1\\3&1&1\end{pmatrix}=A^{2}+2A,$

donc le polynôme $P = X^{3} - X^{2} - 2X = (X + 1)X(X - 2)$ annule A.

À présent, soit $k \in \mathbb{N}^*$. La division euclidienne de $X^k$ par $P$ s'écrit $X^k = PQ + aX^2 + bX + c$ pour certains $Q \in \mathbb{R}[X]$ et $a, b, c \in \mathbb{R}$. Évaluons en les racines de $P: (-1)^k = a - b + c$, $0 = c$ et $2^k = 4a + 2b + c$. Après calcul :

$$
a = \frac {2^{k - 1} + (-1)^{k}}{3}, \quad b = \frac {2^{k - 1} - 2 (-1)^{k}}{3} \quad \text { et } \quad c = 0,
$$

donc :

$$
A^{k} = \underbrace {P (A)}_{= 0} Q (A) + a A^{2} + b A + c I_{3} = \frac {2^{k - 1} + (-1)^{k}}{3} \left( \begin{array}{ccc} 3 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{array} \right) + \frac {2^{k - 1} - 2 (-1)^{k}}{3} \left( \begin{array}{ccc} 1 & 1 & 1 \\ 1 & 0 & 0 \\ 1 & 0 & 0 \end{array} \right).
$$

<!-- p. 14 -->
### 6 QUELQUES REMARQUES SUR L'ANNEAU $\mathbb{F}_p[X]$

Dans ce paragraphe, p est un nombre premier fixé une fois pour toutes. Nous avons construit $K[X]$ pour $K \in \{R, C\}$, mais n'importe quel corps aurait fait l'affaire en réalité. Pour tout corps K, l'anneau $K[X]$ est commutatif intègre et les résultats suivants sont conservés :

— le théorème de la division euclidienne,

— le théorème de factorisation par les racines,

— le théorème de rigidité,

— le théorème d'interpolation de Lagrange.

Certains phénomènes dépendent tout de même de K. Jusqu'où $\mathbb{F}_{p}[X]=\left(\mathbb{Z}/_{p}\mathbb{Z}\right)[X]$ ressemble-t-il à $\mathbb{R}[X]$ et $\mathbb{C}[X]$ ?

Example Dans $\mathbb{F}_3[X]$ : $(X + \overline{1})^2 = X^2 +\overline{2} X + \overline{1} = X^2 -X + \overline{1}$ et $(X + \overline{1})^3 = X^3 +\overline{3} X^2 +\overline{3} X + \overline{1} = X^3 +\overline{1}.$

Attention ! La dérivation pose problème dans $\mathbb{F}_p[X]$. Par exemple, $(X^p)' = \overline{p} X^{p-1} = \overline{0}$ alors que $X^p$ n'est pas constant. Il n'est donc pas vrai que $\deg(P') = \deg(P) - 1$ pour tout $P \in \mathbb{F}_p[X]$ non constant. La formule de Taylor tombe également, et avec elle la possibilité de calculer les multiplicités à partir des polynômes dérivés. En effet, $p$ divise $k!$ pour tout $k \geqslant p$, donc $\overline{k!} = \overline{0}$ et on ne peut pas diviser par $\overline{0}$.

Exemple $X^{p}-X=\prod_{x\in\mathbb{F}_{p}}(X-x)$. A fortiori, le polynôme $X^{p}-X+1$ n'a pas de racine dans $F_{p}$.

Démonstration De degré $p$, $X^p - X$ possède au plus $p$ racines comptées avec multiplicité. Cela dit, tout élément de $\mathbb{F}_p$ en est racine d'après le petit théorème de Fermat, donc $X^p - X$ est scindé sur $\mathbb{F}_p$ et le résultat proposé est sa forme scindée.

Nous l'avons vu, les fonctions de $\mathbb{R}$ dans $\mathbb{R}$ ne sont pas toutes polynomiales, mais au moins, tout polynôme peut être identifié à la fonction polynomiale qui lui est associée. Sur $\mathbb{F}_p$, c'est l'inverse! Toute fonction est polynomiale, mais le théorème d'identification tombe. Par exemple, les polynômes $X^p$ et $X$ sont distincts, mais $x^p = x$ pour tout $x \in \mathbb{F}_p$ d'après le petit théorème de Fermat.

Théorème (Toute fonction est polynomiale) Le morphisme d'anneaux $P \longmapsto \widetilde{P}$ est surjectif de $\mathbb{F}_p[X]$ sur $\mathbb{F}_p^{\mathbb{F}_p}$. En d'autres termes, toute fonction de $\mathbb{F}_p$ dans $\mathbb{F}_p$ est polynomiale.

Démonstration Notons $L_{0},\ldots,L_{p-1}$ les polynômes de Lagrange de $\overline{0},\ldots,\overline{p-1}$. Toute fonction $f:\mathbb{F}_{p}\longrightarrow\mathbb{F}_{p}$ coïncide avec la fonction polynomiale $\widetilde{P}$ si on note $P$ le polynôme $f(\overline{0})L_{0}+\ldots+f(\overline{p-1})L_{p-1}$.
