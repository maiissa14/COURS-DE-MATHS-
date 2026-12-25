# Dossier de la partie V

## Plan

I. Ensemble des polynômes à une indéterminée
II. Divisibilité et division euclidienne
III. Fonctions polynomiales et racines
IV. Multiplicité et polynômes scindés
V. Dérivation
  A. Polynôme dérivé
    1. Définition et degré
    2. Opérations
  B. Dérivées successives
    1. Définition et calcul
    2. Formule de Leibniz
    3. Formule de Taylor
  C. Dérivées et multiplicité d'une racine
    1. Caractérisation de l'ordre d'une racine
    2. Applications à la divisibilité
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
| C2 | V | R163 | contradiction : L5 dit que Taylor ne convient pas au polynôme nul. Faux : pour P = 0, les deux membres sont nuls. Garder L1 et L2 : formule vraie pour tout P de K[X] |
| D1 | toutes | - | définir un polynôme comme expression a_0+a_1X+…+a_nX^n ; la construction par les suites reste au I.A.4 seulement |
| D2 | toutes | - | deg(0) = -∞, avec -∞ + n = -∞ ; le polynôme nul n'a ni coefficient dominant ni ordre de multiplicité |
| D6 | IV, V | R114, R169, R168 | en IV, multiplicité par la divisibilité ; la caractérisation par les dérivées vient au V.C |
| D10 | V | R170 | L4 p.7 : dans Q, les dénominateurs sont k!, (k+1)!, …, n! |
| D11 | V | R147 | L2 p.31 : lire A' ≠ 0 et non A ≠ 0 |
| D13 | V, VI | R204, R179 | L4 écrit P^k pour la dérivée d'ordre k : écrire P^{(k)} |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-650 | K est R ou C |
| L1:l298-348 | P est un polynôme non nul de K[X], λ est un élément de K |
| L2:l30-1830 | K est R ou C |
| L3:l1-516 | K est R ou C |
| L4:l1-692 | K est R ou C |
| L4:l273-331 | P est un polynôme de K[X], α est un élément de K |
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

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R145 | Polynôme dérivé | définition | L1:l177-179,L2:l743-751,L3:l18,L4:l117-123,L5:l551-563 | V.A.1 | mixte |
| R146 | Lien avec la dérivée de la fonction polynomiale réelle | propriété | L1:l189,L2:l753,L4:l125-131,L5:l549 | V.A.1 | à compléter : preuve pour K = R |
| R147 | Degré du polynôme dérivé, polynômes de dérivé nul | proposition + preuve | L1:l199-201,L2:l755-767,L2:l1612-1618,L3:l30,L4:l133,L5:l565-571 | V.A.1 | mixte |
| R148 | Majoration du degré du polynôme dérivé | corollaire | L2:l769-771 | V.A.1 | garder L2 |
| R149 | Linéarité de la dérivation | proposition + preuve | L1:l187,L2:l773-781,L2:l1620-1624,L4:l135-141,L5:l573-577 | V.A.2 | mixte |
| R150 | Dérivée d'une combinaison linéaire de n polynômes | remarque | L2:l785-793 | V.A.2 | garder L2 |
| R151 | Dérivée d'un produit | proposition + preuve | L1:l187,L1:l203-207,L2:l795-803,L4:l143,L5:l577-579 | V.A.2 | mixte |
| R152 | Dérivée d'un produit par les monômes et la linéarité | preuve | L2:l805,L2:l1627-1651 | V.A.2 | autre preuve de R151 |
| R153 | Dérivée d'une composée | proposition + preuve | L1:l187,L1:l209,L4:l145-147 | V.A.2 | mixte |
| R154 | Polynômes dérivés successifs | définition | L1:l181,L2:l808-818,L4:l149-157,L5:l581-587 | V.B.1 | mixte |
| R155 | Dérivées successives de X^n | proposition | L1:l195,L2:l830-834,L4:l160-164,L5:l589-606 | V.B.1 | à compléter : preuve par récurrence |
| R156 | Dérivées de X^n avec un coefficient binomial | remarque | L5:l610-618 | V.B.1 | garder L5 |
| R157 | Linéarité de la dérivée d'ordre r | proposition + preuve | L2:l820-828,L3:l40-46 | V.B.1 | mixte |
| R158 | Expression de la dérivée d'ordre p d'un polynôme | proposition | L3:l34-38,L5:l620-622 | V.B.1 | à compléter : preuve par linéarité |
| R159 | Degré du polynôme dérivé d'ordre r, cas nul | proposition + preuve | L1:l185,L2:l836-848,L2:l1653-1665,L5:l608 | V.B.1 | mixte |
| R160 | Majoration du degré du dérivé d'ordre r | corollaire | L2:l850-852 | V.B.1 | garder L2 |
| R161 | Calculer les dérivées successives d'un polynôme | méthode | L3:l184-193 | V.B.1 | garder L3 |
| R162 | Formule de Leibniz | proposition + preuve | L2:l854-862,L3:l48-50,L4:l166-172,L5:l638-642 | V.B.2 | à compléter : récurrence avec la relation de Pascal |
| R163 | Formule de Taylor polynomiale | théorème + preuve | L1:l191,L1:l211-222,L2:l867-877,L3:l52-56,L4:l174-180,L4:l182-200,L5:l624-630 | V.B.3 | contradiction C2 ; mixte |
| R164 | Formule de Taylor par le binôme et la linéarité | preuve | L2:l1667-1684,L2:l879 | V.B.3 | autre preuve de R163 |
| R165 | Formule de Mac-Laurin, coefficients par les dérivées en 0 | corollaire | L1:l193,L5:l632-636 | V.B.3 | mixte |
| R166 | Taylor : somme finie, forme P(α+X), polynôme connu en un point | remarque | L1:l197,L2:l881-885 | V.B.3 | mixte |
| R167 | Racine d'ordre r de A : racine d'ordre r-1 de A' | proposition + preuve | L1:l314,L2:l889-895,L2:l1686-1698 | V.C.1 | mixte |
| R168 | Racine d'ordre au moins r et dérivées successives nulles | proposition + preuve | L2:l897-911,L2:l1700-1718,L5:l769-777 | V.C.1 | mixte |
| R169 | Caractérisation de l'ordre exact par les dérivées successives | théorème + preuve | L1:l310-312,L2:l913-921,L3:l79-81,L4:l321-331,L5:l783-787 | V.C.1 | mixte |
| R170 | Ordre et dérivées : Taylor donne la division par (X-α)^m | preuve | L1:l320-348,L4:l333-378 | V.C.1 | autre preuve de R169 |
| R171 | Racine simple : A(α) = 0 et A'(α) non nul | remarque | L2:l923-925 | V.C.1 | garder L2 |
| R172 | Déterminer l'ordre de multiplicité d'une racine | méthode | L2:l928-936,L3:l249-253,L5:l721-723,L5:l779-781 | V.C.1 | mixte |
| R173 | 1 est racine double de X^4+3X^3-3X^2-7X+6 | exemple | L1:l350 | V.C.1 | garder L1 |
| R174 | Reste de la division quand le diviseur a des racines multiples | méthode | L1:l352,L3:l229 | V.C.2 | mixte |
| R175 | Reste de X^n par X(X-1)^2 | exemple | L1:l354,L1:l356 | V.C.2 | garder L1 |
| R176 | Reste de X^n+2X-2 par (X-1)^2 | exemple | L3:l231 | V.C.2 | garder L3 |
| R177 | Montrer que (X-α)^k(X-β) divise P | méthode | L4:l519-523 | V.C.2 | garder L4 |
| R178 | X(X-1)^3 divise nX^(n+3)-(n+2)X^(n+2)+(n+2)X^2-nX | exemple | L4:l527-533 | V.C.2 | garder L4 |
| R179 | Polynômes de K_n[X] dont les n premières dérivées s'annulent en α | exemple | L4:l559-572 | V.C.2 | garder L4 |

# Extraits des sources

## L1 p. 4, lignes 169-230
$$
\deg \left(a_{m - 1} Q^{m - 1} + \dots + a_{1} Q + a_{0}\right) \leqslant (m - 1) \deg (Q) < m \deg (Q) = \deg \left(a_{m} Q^{m}\right).
$$

donc: $\deg(P \circ Q) = \deg\big(a_m Q^m + \ldots + a_1 Q + a_0\big) = \max \big\{\deg\big(a_m Q^m\big), \deg\big(a_{m-1} Q^{m-1} + \ldots + a_1 Q + a_0\big)\big\}$, enfin $\deg(P \circ Q) = \deg(P) \times \deg(Q)$.

et

Définition-théorème (Dérivation) On pose  $P' = \sum_{k=0}^{+\infty} ka_k X^{k-1}$  pour tout  $P = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{K}[X]$.

Attention, on convient ici que  $0 \cdot X^{-1} = 0$  pour k = 0 — fausse apparition de  $X^{-1}$, donc.

À partir de là, on définit les polynômes dérivés successifs de P en posant  $P^{(0)} = P$  et  $P^{(n+1)} = (P^{(n)})'$  pour tout  $n \in N$.

Soient  $P, Q \in K[X]$,  $\lambda \in K$  et  $n \in N$.

(i) Degré : Si  $n \leqslant \deg(P)$, alors  $\deg(P^{(n)}) = \deg(P) - n$, et si au contraire  $n > \deg(P)$, alors  $P^{(n)} = 0$.

(ii) Opérations usuelles :  $(\lambda P + Q)' = \lambda P' + Q', (PQ)' = P'Q + PQ'$  et  $(P \circ Q)' = Q' \times P' \circ Q$.

(iii) Lien avec la dérivation des fonctions :  $\widetilde{P'} = \widetilde{P}'$. Le symbole ' a deux sens très différents ici!

(iv) Formule de Taylor polynomiale : Pour tous  $P \in K[X]$  et  $\lambda \in K$ :  $P = \sum_{k=0}^{+\infty} \frac{P^{(k)}(\lambda)}{k!} (X - \lambda)^k$.

En particulier, le coefficient de degré k de P vaut  $\frac{P^{(k)}(0)}{k!}$  pour tout  $k \in N$.

Le seuil $n = \deg(P)$ de l'assertion (i) doit être bien compris. Sur l'exemple du polynôme $P = X^{n}$, voilà ce que ça donne : $P' = nX^{n-1}$, $P'' = n(n-1)X^{n-2}$, ..., $P^{(n)} = n!$, puis $P^{(n+1)} = 0$.

La formule de Taylor montre qu'on connaît tout d'un polynôme quand on le connaît « profondément » en un point, i.e. si on connaît la valeur de toutes ses dérivées en ce seul point.

Démonstration Introduisons les coefficients de $P$ et $Q$ : $P = \sum_{k=0}^{+\infty} a_k X^k$ et $Q = \sum_{k=0}^{+\infty} b_k X^k$.

(i) Posons $d = \deg(P)$. Si $d \leqslant 0$, alors $P' = 0$. Si au contraire $d \geqslant 1$, alors $P' = \sum_{k=0}^{d} ka_k X^{k-1}$ avec $da_d \neq 0$, donc $\deg(P') = d - 1$. Pour les dérivées suivantes, récurrence!

(iii) Montrons que $(PQ)' = P'Q + PQ'$. Soit $k \in \mathbb{N}$. Le coefficient de degré $k$ de $(PQ)'$ vaut $(k+1)\sum_{i=0}^{k+1} a_i b_{k+1-i}$ et celui de $P'Q + PQ'$ vaut $\sum_{j=0}^{k} (j+1)a_{j+1}b_{k-j} + \sum_{i=0}^{k} a_i (k-i+1)b_{k-i+1}$. Ces coefficients sont égaux car :

$$
\begin{array}{c} \sum_{j = 0}^{k} (j + 1) a_{j + 1} b_{k - j} + \sum_{i = 0}^{k} a_{i} (k - i + 1) b_{k - i + 1} \stackrel {{i = j + 1}} {{=}} \sum_{i = 1}^{k + 1} i a_{i} b_{k + 1 - i} + \sum_{i = 0}^{k} a_{i} (k - i + 1) b_{k - i + 1} \\ = \sum_{i = 0}^{k + 1} i a_{i} b_{k + 1 - i} + \sum_{i = 0}^{k + 1} a_{i} (k - i + 1) b_{k - i + 1} = \sum_{i = 0}^{k + 1} \left(i a_{i} b_{k + 1 - i} + a_{i} (k - i + 1) b_{k + 1 - i}\right) = (k + 1) \sum_{i = 0}^{k + 1} a_{i} b_{k + 1 - i}. \end{array}
$$

Montrons que $(P \circ Q)' = Q' \times P' \circ Q$. Par récurrence à partir de la relation précédente, $(Q^{k})' = kQ'Q^{k-1}$ pour tout $k \in N$, donc $(P \circ Q)' = \sum_{k=0}^{+\infty} a_{k}(Q^{k})' = Q' \sum_{k=0}^{+\infty} ka_{k}Q^{k-1} = Q' \times P' \circ Q$.

<!-- p. 5 -->
et on compose à droite par $X-\lambda$ pour terminer.

(iv) Cas où $\lambda = 0$ : En notant $P = \sum_{i=0}^{+\infty} a_i X^i$, dérivons $k$ fois pour tout $k \in \mathbb{N}$ : $P^{(k)} = \sum_{i=k}^{+\infty} a_i \frac{i!}{(i-k)!} X^{i-k}$, puis évaluons en $0: P^{(k)}(0) = \underbrace{a_k k!}_{i=k}$. Aussitôt, $a_k = \frac{P^{(k)}(0)}{k!}$ donc $P = \sum_{k=0}^{+\infty} \frac{P^{(k)}(0)}{k!} X^k$.

Cas général : Posons $Q = P(X + \lambda)$. Pour tout $k \in \mathbb{N}$ : $Q^{(k)} = P^{(k)}(X + \lambda)$, donc :

$$
Q = \sum_{k = 0}^{+ \infty} \frac {Q^{(k)} (0)}{k !} X^{k} = \sum_{k = 0}^{+ \infty} \frac {P^{(k)} (\lambda)}{k !} X^{k},
$$

Pour la conjugaison des polynômes, on suppose que $\mathbb{K}=\mathbb{C}$.

Définition-théorème (Conjugaison) On pose $\overline{P} = \sum_{k=0}^{+\infty} \overline{a}_k X^k$ pour tout $P = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{C}[X]$. Pour tous $P, Q \in \mathbb{C}[X]$ : $\overline{\lambda P + Q} = \overline{\lambda} \overline{P} + \overline{Q}$, $\overline{PQ} = \overline{P} \overline{Q}$ et $\overline{P \circ Q} = \overline{P} \circ \overline{Q}$.

Seuls les coefficients sont vraiment conjugués. En particulier, $\overline{X}=X$.

### 2 DIVISIBILITÉ ET DIVISION EUCLIDIENNE DANS K[X]

## L1 p. 7, lignes 302-364
En particulier, dire que $\lambda$ est de multiplicité 0 dans $P$, c'est dire que $\lambda$ n'est pas racine de $P$. Une racine est dite simple si elle est de multiplicité 1, double si elle est de multiplicité 2, etc.

Plus concrètement, $m$ est caractérisé par les deux propositions équivalentes suivantes :

- $P$ est divisible par $(X - \lambda)^m$ mais pas par $(X - \lambda)^{m+1}$.

- Il existe $Q \in \mathbb{K}[X]$ pour lequel $P = (X - \lambda)^m Q$ et $Q(\lambda) \neq 0$.

(ii) Caractérisation de la multiplicité par les dérivées successives : Soit $m \in \mathbb{N}$.

$\lambda$ est de multiplicité $m$ dans $P$ si et seulement si $P^{(i)}(\lambda) = 0$ pour tout $i \in [[0, m-1]]$ mais $P^{(m)}(\lambda) \neq 0$.

Il en découle que si $\lambda$ est de multiplicité $m \geqslant 1$ dans $P$, $\lambda$ est de multiplicité $m-1$ dans $P'$.

Démonstration

(i) Pour montrer que l'ensemble $\mathcal{M} = \left\{k \in \mathbb{N} \mid (X - \lambda)^k \text{ divise } P\right\}$ possède un plus grand élément, montrons que c'est une partie non vide majorée de $\mathbb{N}$. Or déjà, $\mathcal{M}$ contient 0. Montrons maintenant que $\deg(P)$ majore $\mathcal{M}$. Pour tout $k \in \mathcal{M}$, $P = (X - \lambda)^k Q$ pour un certain $Q \in \mathbb{K}[X]$, or $Q \neq 0$ car $P \neq 0$, donc $\deg(Q) \geqslant 0$, et enfin $k \leqslant \deg(Q) + k = \deg((X - \lambda)^k Q) = \deg(P)$.

(ii) Montrons seulement l'équivalence, le résultat sur la dérivation en découle directement. L'air de rien, la formule de Taylor nous fournit facilement la division euclidienne de $P$ par $(X - \lambda)^{m}$ :

$$
P \stackrel {\text {Taylor}} {=} \sum_{i = 0}^{+ \infty} \frac {P^{(i)} (\lambda)}{i !} (X - \lambda)^{i} = (X - \lambda)^{m} \sum_{i = m}^{+ \infty} \frac {P^{(i)} (\lambda)}{i !} (X - \lambda)^{i - m} + \sum_{i = 0}^{m - 1} \frac {P^{(i)} (\lambda)}{i !} (X - \lambda)^{i}.
$$

On en tire les équivalences suivantes :

(sous-accolade : « degré strictement inférieur à $m$ »)

$\lambda$ est de multiplicité au moins $m$ dans $P\iff (X-\lambda)^m$ divise

$$
P \quad \Longleftrightarrow \quad \sum_{i = 0}^{m - 1} \frac {P^{(i)} (\lambda)}{i !} (X - \lambda)^{i} = 0
$$

$$
\Longleftrightarrow \sum_{i = 0}^{m - 1} \frac {P^{(i)} (\lambda)}{i !} X^{i} = 0
$$

après composition à droite par

$$
X + \lambda
$$

$\iff\forall i\in[\![0,m-1]\!],\ P^{(i)}(\lambda)=0$.

A fortiori : $\lambda$ est de multiplicité au moins $m+1$ dans $P \iff \forall i \in [0, m]$, $P^{(i)}(\lambda) = 0$, donc $\lambda$ est de multiplicité exactement $m$ si et seulement si $P^{(i)}(\lambda) = 0$ pour tout $i \in [0, m-1]$ mais $P^{(m)}(\lambda) \neq 0$.

Exemple 1 est de multiplicité 2 dans le polynôme $P = X^4 + 3X^3 - 3X^2 - 7X + 6$, car d'abord $P(1) = 1 + 3 - 3 - 7 + 6 = 0$, ensuite $P' = 4X^3 + 9X^2 - 6X - 7$ donc $P'(1) = 0$, et enfin $P'' = 12X^2 + 18X - 6$ donc $P''(1) = 24 \neq 0$.

Soient $A, B \in \mathbb{K}[X]$ avec $B \neq 0$. On l'a vu, le reste de la division euclidienne de $A$ par $B$ peut être calculé à partir des racines de $B$. Pour $B = (X - 2)^3 (X + 3)$, cette division s'écrit $A = (X - 2)^3 (X + 3)Q + aX^3 + bX^2 + cX + d$ pour certains $Q \in \mathbb{R}[X]$ et $a, b, c, d \in \mathbb{R}$. On n'obtient que deux équations linéaires en évaluant en 2 et $-3$ alors qu'il nous en faut quatre pour calculer $a, b, c$ et $d$, mais la multiplicité de 2 dans $B$ cache deux équations supplémentaires. Pour les faire surgir, on dérive! Le réel 2 est de multiplicité au moins 3 dans $BQ = (X - 2)^3 (X + 3)Q$, donc au moins 2 dans $(BQ)'$ et au moins 1 dans $(BQ)''$. Deux nouvelles équations en découlent: $A'(2) = 12a + 4b + c$ et $A''(2) = 12a + 2b$, et on conclut en résolvant un système linéaire $4 \times 4$.

Exemple Pour tout $n \in N^{*}$, le reste de la division euclidienne de $X^{n}$ par $X(X-1)^{2}$ vaut $(n-1)X^{2} - (n-2)X$.

Démonstration La division euclidienne étudiée s'écrit $X^n = X(X - 1)^2 Q + aX^2 + bX + c$ pour certains $Q \in \mathbb{R}[X]$ et $a, b, c \in \mathbb{R}$. Évaluons en 0: $c = 0$, puis en 1: $a + b + c = 1$. Ainsi $a + b = 1$ et $c = 0$, mais il nous manque une équation. Dérivons puis évaluons en 1, sachant que 1 est de multiplicité 2 dans $X(X - 1)^2 Q$ : $2a + b = n$. Après calcul: $a = n - 1$, $b = 2 - n$ et $c = 0$.

Théorème (Racines complexes d'un polynôme réel) Soient $P \in \mathbb{R}[X]$ — à coefficients réels, donc — et $\lambda \in \mathbb{C}$. Alors $\lambda$ et $\overline{\lambda}$ ont la même multiplicité dans $P$.

<!-- p. 8 -->
Démonstration L'application $T \longmapsto \overline{T}$ est un automorphisme d'anneau de C[X], donc pour tout $k \in N$ :

$$
\begin{array}{l l} (X - \lambda)^{k} \text {divise} P & \iff \exists Q \in \mathbb {C} [ X ], \quad P = (X - \lambda)^{k} Q \\ & \iff \exists Q \in \mathbb {C} [ X ], \quad \overline {{P}} = \left(X - \overline {{\lambda}}\right)^{k} \overline {{Q}} \end{array} \qquad \Longleftrightarrow \qquad \begin{array}{l l} \exists Q \in \mathbb {C} [ X ], \quad \overline {{P}} = \overline {{(X - \lambda)^{k} Q}} \\ & \iff \left(X - \overline {{\lambda}}\right)^{k} \text {divise} \overline {{P}}, \end{array}

## L2 p. 15, lignes 735-944
\prod_{\omega \in \mathbf {U}_{n}} \omega = (-1)^{n - 1} \quad \text { et } \quad \sum_{\omega \in \mathbf {U}_{n}} \omega = 0.
$$

<!-- p. 16 -->
### IV Dérivation

### 1 Polynôme dérivé

### Définition 14

Soit $A = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{K}[X]$. On définit le polynôme dérivé de A, noté $A'$, par :

$$
A^{\prime} = \sum_{k = 1}^{+ \infty} k a_{k} X^{k - 1}
$$

Remarque Si $A \in \mathbb{R}[X]$, la fonction polynomiale associée à $A'$ est la dérivée de la fonction polynomiale associée à A.

### Proposition 25

Soit $A$ un polynôme de $\mathbb{K}[X]$. Alors :

- si $\deg A \geqslant 1$, alors $\deg(A') = \deg(A) - 1$ ;

- si $\deg A \leqslant 0$, alors $A' = 0$.

.Démonstration page 731.

### Conséquence

Un polynôme est constant si, et seulement si, son polynôme dérivé est nul.

**Corollaire 26**

Pour tout polynôme $A$ de $\mathbb{K}[X]$, on a $\deg(A') \leqslant \deg A - 1$.

**Proposition 27 (Linéarité de la dérivation)**

Soit $A$ et $B$ deux polynômes de $\mathbb{K}[X]$, $\lambda$ et $\mu$ des éléments de $\mathbb{K}$. Alors, on a :

$$
(\lambda A + \mu B)^{\prime} = \lambda A^{\prime} + \mu B^{\prime}.
$$

.Démonstration page 731.

### Remarques

- La dérivation des polynômes définit donc une application linéaire.

- Une récurrence immédiate permet d'obtenir que si $A_{1},\ldots,A_{n}$ sont des polynômes, et $\lambda_{1},\ldots,\lambda_{n}$ des scalaires, alors :

$$
\left(\sum_{k = 1}^{n} \lambda_{k} A_{k}\right)^{\prime} = \sum_{k = 1}^{n} \lambda_{k} A_{k}^{\prime}.
$$

**Proposition 28**

Étant donné deux polynômes $A$ et $B$ de $\mathbb{K}[X]$, on a :

$$
(A B)^{\prime} = A^{\prime} B + A B^{\prime}.
$$

.Démonstration page 732.

Principe de démonstration. On vérifie d'abord la formule dans le cas $A = X^p$ et $B = X^q$, puis on utilise la linéarité de la dérivation pour conclure.

<!-- p. 17 -->
### 2 Dérivées successives, formule de Taylor

### Définition 15

Étant donné un polynôme $A$ de $\mathbb{K}[X]$, on définit par récurrence les dérivées successives de $A$ par :

$$
A^{(0)} = A \quad \text { et } \quad \forall r \in \mathbb {N} \quad A^{(r + 1)} = \left(A^{(r)}\right)^{\prime}.
$$

Pour $r \in \mathbb{N}$, le polynôme $A^{(r)}$ est appelé polynôme dérivé d'ordre $r$ de $A$.

### Proposition 29

Soit $A$ et $B$ deux polynômes de $\mathbb{K}[X]$, $\lambda$ et $\mu$ des éléments de $\mathbb{K}$. Alors :

$$
\forall r \in \mathbb {N} (\lambda A + \mu B)^{(r)} = \lambda A^{(r)} + \mu B^{(r)}.
$$

Démonstration. Par récurrence sur $r$ en utilisant la proposition 27 de la page ci-contre.

Remarque Pour tout $(n,r)\in\mathbb{N}^{2}$, on obtient, par récurrence, le résultat suivant :

$$
(X^{n})^{(r)} = \left\{ \begin{array}{c l} n (n - 1) \dots (n - r + 1) X^{n - r} = \frac {n !}{(n - r) !} X^{n - r} & \text {si} r \in [ [ 0, n ] ] \\ 0 & \text {si} r > n. \end{array} \right.
$$

Proposition 30

Soit $A$ un polynôme de $\mathbb{K}[X]$ et $r\in\mathbb{N}$. On a :

- si $\deg A \geqslant r$, alors $\deg (A^{(r)}) = \deg(A) - r$ ;

- si $\deg A < r$, alors $A^{(r)} = 0$.

.Démonstration page 732.

Principe de démonstration. C'est un calcul direct à partir de la remarque précédente.

Conséquence On a $A^{(r)} = 0$ si, et seulement si, $\deg A < r$.

**Corollaire 31**

Soit $A$ un polynôme de $\mathbb{K}[X]$ et $r\in\mathbb{N}$. Alors $\deg(A^{(r)})\leqslant\deg A-r$.

### Proposition 32 (Formule de Leibniz)

Si $A$ et $B$ sont deux polynômes de $\mathbb{K}[X]$, alors on a, pour tout $r \in \mathbb{N}$ :

$$
(A B)^{(r)} = \sum_{k = 0}^{r} \binom {r} {k} A^{(k)} B^{(r - k)}.
$$

Démonstration. Par récurrence sur $r$, à partir de $(PQ)' = P'Q + PQ'$ et de la relation de Pascal, comme dans la démonstration de la formule de Leibniz pour les fonctions de classe $\mathcal{C}^n$.

<!-- p. 18 -->
### Chapitre 20. Polynômes

**Proposition 33 (Formule de Taylor)**

Soit $A$ un polynôme de $\mathbb{K}[X]$ et $\alpha$ un élément de $\mathbb{K}$. On a :

Exo 20.16

$$
A = \sum_{k = 0}^{+ \infty} \frac {A^{(k)} (\alpha)}{k !} (X - \alpha)^{k}.
$$

.Démonstration page 733-

Principe de démonstration. On vérifie d'abord la formule pour $A = X^{p}$.

### Remarques

- Malgré les apparences, la somme $\sum_{k=0}^{+\infty} \frac{A^{(k)}(\alpha)}{k!}(X - \alpha)^k$ est finie car le poly-nôme $A^{(k)}$ est nul dès que $k > \deg A$.

- On peut également écrire la formule sous la forme $A(\alpha + X) = \sum_{k=0}^{+\infty} \frac{A^{(k)}(\alpha)}{k!} X^k$.

### 3 Caractérisation de l'ordre d'une racine

**Proposition 34**

Soit $r \in \mathbb{N}^*$ et $A \in \mathbb{K}[X]$ un polynôme non constant. Si $\alpha \in \mathbb{K}$ est racine d'ordre $r$ de $A$, alors $\alpha$ est racine d'ordre $r - 1$ du polynôme dérivé $A'$.

Démonstration page 733

Principe de démonstration. Dériver la relation $A = (X - \alpha)^{r} B$.

**Proposition 35**

Soit $A$ un polynôme de $\mathbb{K}[X]$. Pour $\alpha \in \mathbb{K}$ et $r \in \mathbb{N}^*$, il est équivalent de dire :

(i) $\alpha$ est racine d'ordre au moins $r$ de $A$ ;

$(ii) A(\alpha) = A'(\alpha) = \cdots = A^{(r - 1)}(\alpha) = 0.$

.Démonstration page 733.

### Principe de démonstration.

(i) $\Rightarrow$ (ii) On applique la proposition 34.

(ii) $\Rightarrow$ (i) On utilise la formule de Taylor.

### Çorollaire 36

Soit $A$ un polynôme de $\mathbb{K}[X]$. Pour $\alpha \in \mathbb{K}$ et $r \in \mathbb{N}^*$, il est équivalent de dire :

(i) α est racine d'ordre r de A ;

(ii) $A(\alpha) = A'(\alpha) = \cdots = A^{(r-1)}(\alpha) = 0 \text{ et } A^{(r)}(\alpha) \neq 0.$

Démonstration. On utilise la proposition 35, en sachant que $\alpha$ est racine de $A$ d'ordre $r$ signifie que $\alpha$ est racine d'ordre au moins $r$, mais pas d'ordre au moins $r + 1$.

### Remarque

En particulier, $\alpha$ est racine simple de $A$ si, et seulement si, $A(\alpha) = 0$ et $A'(\alpha) \neq 0$.

<!-- p. 19 -->
Point méthode Soit $A \in \mathbb{K}[X]$ un polynôme non nul de et $\alpha \in K$ une racine de A. Pour déterminer l'ordre de cette racine :

Exo 20.17

- si $A$ est écrit sous forme factorisée, on cherche la plus grande puissance de $(X - \alpha)$ qui divise le polynôme $A$ ;

Exo 20.18

- si $A$ est écrit sous forme développée, il est plus naturel de s'intéresser aux évaluations en $\alpha$ des polynômes dérivés successifs de $A$.

Étant donné un polynôme $A \in \mathbb{R}[X]$, on peut s'intéresser à ses racines dans $\mathbb{C}$. Celles-ci possèdent une propriété de symétrie fondamentale.

**Proposition 37**

Soit $A \in \mathbb{R}[X]$, $\alpha \in \mathbb{C}$ et $r \in \mathbb{N}$. Alors $\alpha$ est racine de $A$ d'ordre $r$ si, et seulement si, $\overline{\alpha}$ est racine de $A$ d'ordre $r$.

.Démonstration page 734.

## L2 p. 31, lignes 1604-1726
divisible par $\prod_{k=1}^{p}(X-\alpha_{k})^{r_{k}}$. Il existe donc $Q\in\mathbb{K}[X]$ tel que $A=\left(\prod_{k=1}^{p}(X-\alpha_{k})^{r_{k}}\right)Q$.

Puisque $\sum_{i=1}^{p}r_{i}=n$, le degré du polynôme $\prod_{k=1}^{p}(X-\alpha_{k})^{r_{k}}$ vaut n, et donc deg Q=0.

Par suite, Q est constant non nul, et A est scindé.

Proposition 25

- Supposons $\deg A = n$, avec $n \geqslant 1$. On écrit alors $A = \sum_{k=0}^{n} a_k X^k$ avec $a_n \neq 0$.

Comme $A' = \sum_{k=1}^{n} ka_k X^{k-1}$ avec $na_n \neq 0$, on en déduit que $A \neq 0$ et $\deg A' = n - 1$.

- Si $A$ est un polynôme constant, alors il est immédiat par définition que $A' = 0$.

Proposition 27 On note $A = \sum_{k=0}^{+\infty} a_k X^k$ et $B = \sum_{k=0}^{+\infty} b_k X^k$. On a alors :

- $\lambda A + \mu B = \sum_{k=0}^{+\infty} (\lambda a_k + \mu b_k) X^k \text{ donc } (\lambda A + \mu B)' = \sum_{k=1}^{+\infty} k (\lambda a_k + \mu b_k) X^{k-1}$ ;

- $A' = \sum_{k=1}^{+\infty} ka_k X^{k-1}$ et $B' = \sum_{k=1}^{+\infty} kb_k X^{k-1}$, d'où $\lambda A' + \mu B' = \sum_{k=1}^{+\infty} k(\lambda a_k + \mu b_k) X^{k-1}$.

<!-- p. 32 -->
### Proposition 28

- Soit $(p,q)\in\mathbb{N}^{2}$. Vérifions la formule dans le cas $A=X^{p}$ et $B=X^{q}$.

\* Si $p = 0$, on a $(AB)' = B'$ et $A'B + AB' = 0B + 1B' = B'$, donc la formule est correcte. Il en va de même si $q = 0$.

\* Supposons $(p,q)\in(\mathbb{N}^{*})^{2}$. On a alors $AB=(X^{p+q})^{\prime}=(p+q)X^{p+q-1}$ et :

$$
A^{\prime} B + A B^{\prime} = p X^{p - 1} X^{q} + X^{p} q X^{q - 1} = (p + q) X^{p + q - 1}.
$$

- Notons $A = \sum_{k=0}^{n} a_k X^k$ et $B = \sum_{\ell=0}^{m} b_\ell X^\ell$, avec $(n, m) \in \mathbb{N}^2$.

On a, par linéarité de la dérivation (proposition 27 de la page 716) :

$$
(A B)^{\prime} = \left(\sum_{k = 0}^{n} \sum_{\ell = 0}^{m} a_{k} b_{\ell} X^{k} X^{\ell}\right)^{\prime} = \sum_{k = 0}^{n} \sum_{\ell = 0}^{m} a_{k} b_{\ell} \left(X^{k} X^{\ell}\right)^{\prime}.
$$

En appliquant le premier point de la démonstration, il vient :

$$
\begin{array}{l} (A B)^{\prime} = \sum_{k = 0}^{n} \sum_{\ell = 0}^{m} a_{k} b_{\ell} \left((X^{k})^{\prime} X^{\ell} + X^{k} \left(X^{\ell}\right)^{\prime}\right) \\ = \left(\sum_{k = 0}^{n} a_{k} (X^{k})^{\prime}\right) \left(\sum_{\ell = 0}^{m} b_{\ell} X^{\ell}\right) + \left(\sum_{k = 0}^{n} a_{k} X^{k}\right) \left(\sum_{\ell = 0}^{m} b_{\ell} (X^{\ell})^{\prime}\right) \\ = \left(\sum_{k = 0}^{n} a_{k} X^{k}\right)^{\prime} \left(\sum_{\ell = 0}^{m} b_{\ell} X^{\ell}\right) + \left(\sum_{k = 0}^{n} a_{k} X^{k}\right) \left(\sum_{\ell = 0}^{m} b_{\ell} X^{\ell}\right)^{\prime} = A^{\prime} B + A B^{\prime}. \end{array}
$$

### Proposition 30

- Supposons $A = \sum_{k=0}^{n} a_k X^k$ avec $\deg A = n \geqslant r$. On a donc $a_n \neq 0$.

La proposition 29 de la page 717 et le calcul de $(X^{k})^{(r)}$ montrent qu'alors :

$$
A^{(r)} = \sum_{k = r}^{n} k (k - 1) \dots (k - r + 1) a_{k} X^{k - r},
$$

avec $n(n-1)\cdots(n-r+1)a_{n}\neq0$, d'où l'on déduit $A^{(r)}\neq0$ et $\deg A^{(r)}=n-r$.

- Si $\deg A < r$, tous les $X^k$ apparaissant dans la somme définissant $A$ ont un polynôme dérivé d'ordre $r$ nul donc, d'après la proposition 29 de la page 717, $A^{(r)} = 0$.

<!-- p. 33 -->
### Proposition 33

- Soit $p \in \mathbb{N}$. Montrons la formule de Taylor pour $X^p$.

On a, notamment grâce à la formule du binôme :

$$
\begin{array}{c} \sum_{k = 0}^{+ \infty} \frac {(X^{p})^{(k)} (\alpha)}{k !} (X - \alpha)^{k} = \sum_{k = 0}^{p} \frac {p (p - 1) \cdots (p - k + 1) \alpha^{p - k}}{k !} (X - \alpha)^{k} \\ = \sum_{k = 0}^{p} \binom {p} {k} (X - \alpha)^{k} \alpha^{p - k} = ((X - \alpha) + \alpha)^{p} = X^{p}. \end{array}
$$

- Soit maintenant $A \in \mathbb{K}[X]$, que l'on écrit $A = \sum_{p=0}^{n} a_p X^p$, avec $n \in \mathbb{N}$. On a alors :

$$
\begin{array}{r l} & {\sum_{k = 0}^{+ \infty} \frac {A^{(k)} (\alpha)}{k !} (X - \alpha)^{k} = \sum_{k = 0}^{+ \infty} \sum_{p = 0}^{n} a_{p} \frac {(X^{p})^{(k)} (\alpha)}{k !} (X - \alpha)^{k}} \\ & {\qquad = \sum_{p = 0}^{n} a_{p} \sum_{k = 0}^{+ \infty} \frac {(X^{p})^{(k)} (\alpha)}{k !} (X - \alpha)^{k} = \sum_{p = 0}^{n} a_{p} X^{p} = A,} \end{array}
$$

en utilisant le premier point, et en n'oubliant pas que la somme portant sur k est, malgré les apparences, une somme finie.

Proposition 34 Soit α une racine d'ordre r du polynôme non constant A. On peut écrire :

$$
A = (X - \alpha)^{r} B \quad \text { avec } \quad B (\alpha) \neq 0.
$$

Alors, en dérivant la relation précédente, on obtient :

$$
A^{\prime} = (X - \alpha)^{r - 1} \bigl (r B + (X - \alpha) B^{\prime} \bigr) = (X - \alpha)^{r - 1} B_{1},
$$

avec $B_{1}(\alpha) = rB(\alpha) \neq 0$ puisque $r \geqslant 1$ et $B(\alpha) \neq 0$. Cela prouve le résultat.

### Proposition 35

(i) $\Rightarrow$ (ii) Soit $\alpha$ une racine d'ordre au moins r de A. À l'aide de la proposition 34 de la page 718 et par une récurrence finie, on obtient que, pour tout $k \in [0, r]$, le scalaire $\alpha$ est racine d'ordre au moins r - k de $A^{(k)}$.

Donc $\alpha$ est racine des polynômes $A, A', \ldots, A^{(r-1)}$.

(ii) $\Rightarrow$ (i) Supposons (ii). La formule de Taylor permet d'écrire :

$$
A = \sum_{k = 0}^{+ \infty} \frac {A^{(k)} (\alpha)}{k !} (X - \alpha)^{k}.
$$

Puisque $\forall k\in [0,r - 1]$ $A^{(k)}(\alpha) = 0$, on a :

$$
A = \sum_{k = r}^{+ \infty} \frac {A^{(k)} (\alpha)}{k !} (X - \alpha)^{k} = (X - \alpha)^{r} \sum_{k = r}^{+ \infty} \frac {A^{(k)} (\alpha)}{k !} (X - \alpha)^{k - r}.
$$

Par suite, $A$ est divisible par $(X-\alpha)^{r}$, donc $\alpha$ est racine d'ordre au moins $r$ de $A$.

<!-- p. 34 -->
Proposition 37 Pour tout polynôme $B \in \mathbb{R}[X]$, on a, d'après les propriétés de la conjugaison des nombres complexes, que $\overline{B(\alpha)} = B(\overline{\alpha})$. En particulier, $\alpha$ est racine de $B$ si, et seulement si, son conjugué $\overline{\alpha}$ l'est. En appliquant cette propriété aux différents polynômes dérivés de $A$, on a :

$$
\begin{array}{r l} \alpha \text { racine d'ordre r de A} & \Longleftrightarrow \left(A (\alpha) = A^{\prime} (\alpha) = \dots = A^{(r - 1)} (\alpha) = 0 \quad \text { et } \quad A^{(r)} (\alpha) \neq 0\right) \\ & \Longleftrightarrow \left(A (\overline {{\alpha}}) = A^{\prime} (\overline {{\alpha}}) = \dots = A^{(r - 1)} (\overline {{\alpha}}) = 0 \quad \text { et } \quad A^{(r)} (\overline {{\alpha}}) \neq 0\right) \\ & \Longleftrightarrow \overline {{\alpha}} \text { racine d'ordre r de A. } \end{array}
$$

## L3 p. 1, lignes 10-64
Définition : Un polynôme est une expression de la forme $P = a_{0} + a_{1}X + a_{2}X^{2} + \cdots + a_{n}X^{n}$, où n est un entier naturel, $(a_{0}, a_{1}, \ldots, a_{n}) \in \mathbb{K}^{n}$ sont les coefficients de $P$ et $X$ est l'indéterminée.

Le degré d'un polynôme non nul P est le plus grand entier k tel que $a_{k} \neq 0$. On note d°P cet entier. On convient que le polynôme nul a pour degré $-\infty$.

Notation : On note également P la fonction polynomiale associée.

Définition : Soit $P = \sum_{k=0}^{n} a_k X^k$, $Q = \sum_{k=0}^{m} b_k X^k$ deux polynômes et $\lambda \in \mathbb{K}$, on définit :

- $P + Q = \sum_{k=0}^{\max\{n,m\}} (a_k + b_k) X^k$ • $P' = \sum_{k=1}^{n} k.a_k X^{k-1} = \sum_{k=0}^{n-1} (k+1)a_{k+1} X^k$

- $\lambda \cdot P = \sum_{k=0}^{n} \lambda a_k X^k$

$$
P \times Q = \sum_{k = 0}^{n + m} c_{k} X^{k}, o \dot {u} c_{k} = \sum_{i = 0}^{k} a_{i} \times b_{k - i}
$$

Proposition 16.1.— Soit $(P,Q)\in\mathbb{K}[X]^{2}$ et $\lambda\in\mathbb{K}^{\star}$. Alors

- $d^{\circ}(P+Q)\leqslant\max\{d^{\circ}P,d^{\circ}Q\}$ avec égalité si $d^{\circ}P\neq d^{\circ}Q$ • $d^{\circ}\big(\lambda P\big)=d^{\circ}P$

- $d^{\circ}P'=d^{\circ}P-1$ si P est non constant, $d^{\circ}P'=-\infty$ sinon • $d^{\circ}(P\times Q)=d^{\circ}P+d^{\circ}Q$

### Dérivées successives et formule de Taylor

Proposition 16.2.— Soit $P \in \mathbb{K}[X]$, $P = \sum_{k=0}^{n} a_k X^k$. Alors $P^{(p)}$ est nul si $p > n$ et si $p \in [[0, n]]$,

$$
P^{(p)} = \sum_{k = p}^{n} a_{k} k (k - 1) \ldots (k - p + 1) X^{k - p} = \sum_{k = p}^{n} a_{k} \frac {k !}{(k - p) !} X^{k - p}
$$

Proposition 16.3.— Soit $(P, Q) \in \mathbb{K}[X]^{2}$, $n \in \mathbb{N}$. Alors :

$$
(P + Q)^{(n)} = P^{(n)} + Q^{(n)}
$$

$$
\bullet \quad (P \times Q)^{(n)} = \sum_{k = 0}^{n} {\binom {n} {k}} P^{(k)} \times Q^{(n - k)}
$$

Théorème 16.4.— Soit $P \in \mathbb{K}[X]$ un polynôme de degré inférieur ou égal à $n$ et $\alpha \in \mathbb{K}$. Alors :

$$
\boxed {P = P (\alpha) + \frac {P^{\prime} (\alpha)}{1 !} (X - \alpha) + \frac {P^{\prime \prime} (\alpha)}{2 !} (X - \alpha)^{2} + \dots + \frac {P^{(n)} (\alpha)}{n !} (X - \alpha)^{n} = \sum_{k = 0}^{n} \frac {P^{(k)} (\alpha)}{k !} (X - \alpha)^{k}}
$$

### Divisibilité dans $\mathbb{K}[X]$

Définition : Soit $(A, B) \in \mathbb{K}[X]^{2}$ deux polynômes. B divise A s'il existe un polynôme $Q \in \mathbb{K}[X]$ tel que $A = B \times Q$. On note $B \mid A$ cette relation.

<!-- p. 2 -->
Théorème 16.5.— Division euclidienne —. Soit $(A, B) \in \mathbb{K}[X] \times (\mathbb{K}[X] \setminus \{0\})$.

## L3 p. 2, lignes 71-89
Définition : Soit $P \in \mathbb{K}[X]$ et $\alpha \in \mathbb{K}$. $\alpha$ est racine de $P$ si $P(\alpha) = 0$.

Théorème 16.6.— Caractérisation des racines —. Soit $P \in \mathbb{K}[X]$ et $\alpha \in \mathbb{K}$.

$\alpha$ est racine de $P$ si et seulement si $(X - \alpha)$ divise $P$

Définition : Soit $P \in \mathbb{K}[X]$, $\alpha \in \mathbb{K}$. L'ordre de multiplicité de $\alpha$ comme racine de $P$ est le plus grand entier $k \in \mathbb{N}$ tel que $(X - \alpha)^{k}$ divise $P$.

Théorème 16.7.— Caractérisation des racines multiples —. Soit $P \in \mathbb{K}[X]$, $\alpha \in \mathbb{K}$ et $k \in \mathbb{N}^{\star}$.

$\alpha$ est racine d'ordre $k$ de $P$ ssi $\left\{ \begin{array}{ll} \bullet & P(\alpha) = P'(\alpha) = \cdots = P^{(k-1)}(\alpha) = 0 \\ \bullet & P^{(k)}(\alpha) \neq 0 \end{array} \right.$

Corollaire 16.8.— Nombre de racines et degré —. Soit $P \in \mathbb{K}_n[X]$.

- Si $d^\circ P = n$, alors $P$ admet au plus $n$ racines comptées avec multiplicité.

- Si le nombre de racines de $P$ comptées avec multiplicité est supérieur à $n + 1$ alors $P = 0$.

Polynôme scindé

## L3 p. 4, lignes 176-201
Les règles de calcul dans $\mathbb{K}[X]$ sont les mêmes que dans $\mathbb{Z}$ : commutativité et associativité des opérations, distributivité (donc mise en facteur commun, etc...), ainsi que formule du binôme de Newton et autres identités remarquables ...

Méthode 16.1.— Comment déterminer le degré d'un polynôme

▶ La proposition 16.1 permet de conclure la plupart du temps.

- Parfois, il est nécessaire de revenir à la définition. On peut alors expliciter le monôme dominant de $P$ pour en déduire son degré.

Méthode 16.2.— Comment calculer les dérivées successives d'un polynôme
Vous pouvez suivant les cas :

- appliquer la formule pour la dérivée $p$ -ième de $P$ ;

▶ dériver terme à terme ;

- utiliser la formule de Leibniz si $P$ est présenté sous la forme d'un produit;

▶ conjecturer une expression pour la dérivée n-ième et la démontrer par récurrence.

Méthode 16.3.— Comment montrer qu'un polynôme P est nul
Vous pouvez utiliser l'une des caractérisations suivantes :

▶ les coefficients de P sont tous nuls;

▶ P est de degré strictement négatif;

## L3 p. 5, lignes 221-239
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

## L3 p. 5, lignes 241-261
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

## L4 p. 3, lignes 109-208
$$
P: \left| \begin{array}{ccc} \mathbf {K} & \longrightarrow & \mathbf {K} \\ x & \longmapsto & \sum_{k = 0}^{n} a_{k} x^{k} \end{array} . \right.
$$

Remarque. Dans la pratique, on confond polynôme et fonction polynomiale.

On peut ainsi parler de la composition de deux polynômes, le polynôme $P \circ Q$ étant le polynôme correspondant à la composée des deux fonctions polynomiales associées à P et Q.

Définition 17.5 (Dérivée formelle).

Soit $P = \sum_{k=0}^{n} a_k X^k$, on appelle polynôme dérivé de $P$ et on note $P'$ le polynôme défini par :

$$
P^{\prime} = \left\{ \begin{array}{l l} \sum_{k = 1}^{n} k a_{k} X^{k - 1} = a_{1} + 2 a_{2} X + \dots + n a_{n} X^{n - 1} & s i P n^{\prime} e s t p a s c o n s t a n t \\ 0 & s i n o n \end{array} . \right.
$$

Remarques.

— On retrouve la formule analogue de la dérivée usuelle de la fonction :

$$
f: \left| \begin{array}{ccc} \mathbf {K} & \longrightarrow & \mathbf {K} \\ x & \longmapsto & a_{0} + a_{1} x + \dots + a_{n} x^{n} \end{array} \right..
$$

— $\deg(P') = \begin{cases} \deg(P) - 1 & \text{si } P \text{ n'est pas un polynôme constant} \\ -\infty & \text{sinon} \end{cases}$.

Proposition 17.3 (Propriétés de la dérivée).

Pour $P, Q \in \mathbf{K}[X]$ et $\lambda \in \mathbf{K}$, on $a$ :

(i) $(P + Q)' = P' + Q'$ ;

(ii) $(\lambda P)' = \lambda P'$.

(iii) $(P\times Q)' = P' \times Q + P \times Q'$.

(iv) $(P \circ Q)' = Q' \times (P' \circ Q)$.

Remarque. En particulier, pour $\alpha\in\mathbf{K}$, $(P(X+\alpha))'$ = $P'(X+\alpha)$.

Définition 17.6 (Dérivée d'ordre supérieur).

Soient $n \in \mathbf{N}$ et $P$ un polynôme de $\mathbf{K}[X]$.

On définit par récurrence les dérivées successives de P, ainsi la dérivée $(n+1)$ -ième de P est la dérivée de la dérivée n-ième :

$$
P^{(n + 1)} = \left(P^{(n)}\right)^{\prime} e t p a r c o n v e n t i o n P^{(0)} = P.
$$

<!-- p. 4 -->
Proposition 17.4 (Résultat à connaître).

$$
\forall n, p \in \mathbf {N} , \left| \begin{array}{l l l} s i & p \leqslant n & (X^{n})^{(p)} = \frac {n !}{(n - p) !} X^{n - p} \\ s i & p > n & (X^{n})^{(p)} = 0 \end{array} \right..
$$

Proposition 17.5 (Formule de Leibniz).

Soient P et Q deux polynômes de K[X] et $n \in N$. Alors :

$$
(P \times Q)^{(n)} = \sum_{k = 0}^{n} {\binom {n} {k}} P^{(k)} \times Q^{(n - k)}.
$$

Théorème 17.1 (Formule de Taylor).

Soient $P$ un polynôme de $\mathbf{K}[X]$ de degré $n$ et $\alpha\in\mathbf{K}$. Alors :

$$
P = P (\alpha) + P^{\prime} (\alpha) (X - \alpha) + \frac {P^{\prime \prime} (\alpha)}{2 !} (X - \alpha)^{2} + \dots + \frac {P^{(n)} (\alpha)}{n !} (X - \alpha)^{n}.
$$

PREUVE.

- Soit $P = \sum_{i=0}^{n} a_i X^i$. Pour tout $k \in [0, n]$, on a :

$$
P^{(k)} = \sum_{i = 0}^{n} a_{i} (X^{i})^{(k)} = \sum_{i = k}^{n} a_{i} \frac {i !}{(i - k) !} X^{i - k},
$$

car $\left(X^{i}\right)^{(k)}=0\text{ si }i<k.$ En écrivant $P^{(k)}=a_{k}k!+X\sum_{i=k+1}^{n}a_{i}\frac{i!}{(i-k)!}X^{i-k-1}$ puis en évaluant ce polynôme en 0, on obtient $a_{k}=\frac{P^{(k)}(0)}{k!}$. On vient donc de démontrer la formule de Taylor en 0 :

$$
P = \sum_{k = 0}^{n} \frac {P^{(k)} (0)}{k !} X^{k}.
$$

- Démontrons maintenant cette même formule de Taylor en $\alpha$. Considérons le polynôme $Q = P(X + \alpha)$ qui a le même degré que le polynôme $P$, d'après ce qui précède $Q = \sum_{k=0}^{\deg(Q)} \frac{Q^{(k)}(0)}{k!} X^k$. Or $Q^{(k)}(0) = P^{(k)}(\alpha)$, alors $P(X + \alpha) = \sum_{k=0}^{\deg(P)} \frac{P^{(k)}(\alpha)}{k!} X^k$ et en remplaçant l'indéterminée $X$ par $X - \alpha$, il vient :

$$
P = \sum_{k = 0}^{\deg (P)} \frac {P^{(k)} (\alpha)}{k !} (X - \alpha)^{k}.
$$

<!-- p. 5 -->
### 3 Division euclidienne - Racine d'un polynôme

Définition 17.7 (Divisibilité).

## L4 p. 7, lignes 313-386
Soient $P \in K[X]$, $\alpha \in K$ et $k \in N^{*}$.

— On dit que $\alpha$ est une racine de multiplicité $k$ (ou racine d'ordre $k$ ) de $P$ si $(X - \alpha)^{k}$ divise $P$ et $(X - \alpha)^{k+1}$ ne divise pas $P$.

— Lorsque k = 1, on dit que α est une racine simple de P.

— Si $k \geqslant 2$, on dit que $\alpha$ est une racine multiple de $P$.

Proposition 17.9 (Multiplicité d'une racine et dérivées successives).

Soient $P$ un polynôme de $\mathbf{K}[X]$ et $\alpha\in\mathbf{K}$.

Il y a équivalence entre :

(i) α est une racine multiple de P d'ordre k.

(ii) Il existe $Q \in \mathbf{K}[X]$ tel que $P = (X - \alpha)^k Q$, avec $Q(\alpha) \neq 0$.

(iii) $P(\alpha) = P'(\alpha) = \cdots = P^{(k-1)}(\alpha) = 0$ et $P^{(k)}(\alpha) \neq 0$.

PREUVE.

(i) $\Longrightarrow$ (ii)

Par définition, $(X-\alpha)^{k}$ divise P cela signifie qu'il existe $Q\in K[X]$ tel que $P=(X-\alpha)^{k}Q$. Si $Q(\alpha)=0$, cela entraînerait d'après la proposition 17.7 que $(X-\alpha)|Q$ et par suite $(X-\alpha)^{k+1}$ divise P ce qui est contraire à notre hypothèse. Donc $Q(\alpha)\neq0$.

(ii) $\Longrightarrow$ (iii)

D'après le théorème de la division euclidienne de $P$ par $(X-\alpha)^{k}$, il existe un unique couple de polynômes $(Q,R)\in\mathbf{K}[X]^{2}$ tel que $P=(X-\alpha)^{k}Q+R$ et $\deg(R)<k$. D'autre part, la formule de Taylor appliquée à $P$ en $\alpha$ donne :

$$
P = P (\alpha) + \dots + \frac {P^{(k - 1)} (\alpha)}{(k - 1) !} (X - \alpha)^{k - 1} + (X - \alpha)^{k} \sum_{i = k}^{\deg (P)} \frac {P^{(i)} (\alpha)}{i !} (X - \alpha)^{i - k}.
$$

En invoquant l'unicité de $Q$ et $R$ dans la division euclidienne de $P$ par $(X-\alpha)^{k}$, on en déduit que :

$$
R = P (\alpha) + P^{\prime} (\alpha) (X - \alpha) + \dots + \frac {P^{(k - 1)} (\alpha)}{(k - 1) !} (X - \alpha)^{k - 1}
$$

$$
Q = \frac {P^{(k)} (\alpha)}{k !} + \frac {P^{(k + 1)} (\alpha)}{(k + 1) !} (X - \alpha) + \dots + \frac {P^{(n)} (\alpha)}{i !} (X - \alpha)^{n - k},
$$

avec $\deg(P) = n$. Par hypothèse, $P = (X - \alpha)^{k}Q$, donc $R = 0$ et par conséquent :

$$
P (\alpha) = 0, P^{\prime} (\alpha) = 0, \dots , P^{(k - 1)} (\alpha) = 0.
$$

Toujours par hypothèse, $Q(\alpha) \neq 0$ d'où $P^{(k)}(\alpha) \neq 0$.

<!-- p. 8 -->
(iii) $\Longrightarrow$ (i)

La formule de Taylor appliquée à P en α donne :

$$
P = (X - \alpha)^{k} \sum_{i = k}^{\deg (P)} \frac {P^{(i)} (\alpha)}{i !} (X - \alpha)^{i - k} = (X - \alpha)^{k} Q,
$$

$$
\text { avec } Q = \frac {P^{(k)} (\alpha)}{k !} + \frac {P^{(k + 1)} (\alpha)}{(k + 1) !} (X - \alpha) + \dots + \frac {P^{(n)} (\alpha)}{n !} (X - \alpha)^{n - k} \text { et } n = \deg (P).
$$

Donc $(X-\alpha)^{k}$ divise P. Sachant que $P^{(k)}(\alpha)\neq0$, alors $Q(\alpha)\neq0$ ce qui signifie que Q n'est pas divisible par $X-\alpha$. On conclut donc que $(X-\alpha)^{k+1}$ ne divise pas P.

Théorème 17.3 (Théorème de d'Alembert-Gauss).

Tout polynôme de C[X] de degré $n \geqslant 1$ (c'est-à-dire non constant) possède au moins une racine dans C. Il admet exactement n racines si l'on compte chaque racine avec sa multiplicité.

Définition 17.11 (Polynôme scindé).

## L4 p. 10, lignes 511-541
$$
2 X^{4} + 7 X^{3} + 11 X^{2} + 9 X - 2 = (X^{2} + 2 X + 3) (2 X^{3} + 3 X - 1) + (2 X + 1).
$$

<!-- p. 11 -->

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

## L4 p. 11, lignes 551-580
### Méthode 3 : Savoir montrer qu'un polynôme est nul

Pour cela, il suffit d'établir que le nombre de ses racines comptées avec leurs multiplicités dépasse le degré de $P$.

Remarque. En particulier, tout polynôme qui admet une infinité de racines est nul.

### Exemple 17.4

Soit $\alpha\in\mathbf{K}$. Trouver tous les polynômes $P\in\mathbf{K}_{n}[X]$ qui vérifient :

$$
P (\alpha) = P^{\prime} (\alpha) = \dots = P^{n} (\alpha) = 0.
$$

<!-- p. 12 -->
### Solution :

L'hypothèse $P(\alpha) = P'(\alpha) = \cdots = P^{n}(\alpha) = 0$ implique que $\alpha$ est racine de P de multiplicité au moins égale à $n + 1$.

Or, le polynôme P étant de degré inférieur ou égal à n, il admet au plus n racines (distinctes ou non), donc P est le polynôme nul.

### Exemple 17.5

Déterminer tous les polynômes $P \in \mathbf{K}[X]$ qui vérifient :

$$
\int_{0}^{1} (P (t))^{2} e^{-t} d t = 0.
$$

## L5 p. 10, lignes 541-650
La flèche  $\rightarrow$  signifie  $\times x_{0}$.

Méthode

Pour démontrer qu'un polynôme $A$ est divisible par un polynôme $B$, on peut effectuer la division euclidienne de $A$ par $B$ et montrer que le reste est nul.

### 3. Polynôme dérivé

On ne peut pas utiliser la notion de dérivée usuelle pour les polynômes formels car elle nécessite d'utiliser des propriétés de R, en particulier des calculs de limite. On va alors donner une définition de la dérivée formelle d'un polynôme. Celle-ci s'obtient en dérivant terme à terme. On reconnaît bien sûr la dérivée de la fonction polynôme correspondante de R dans R.

### 3.1. Dérivation dans $K[X]$

Definition : Derivée d'un polynôme

Soit  $P = a_{0} + a_{1}X + a_{2}X^{2} + \ldots + a_{n}X^{n} = \sum_{k=0}^{n} a_{k}X^{k} \in K[X]$.

On appelle polynôme dérivé de P le polynôme :  $P' = a_{1} + 2a_{2}X + \ldots + na_{n}X^{n-1} = \sum_{k=1}^{n} ka_{k}X^{k-1}$.

Remarques : • P' se lit « P prime » et se note aussi parfois $P^{(1)}$.

- En dérivant, on fera attention aux indices. Forcément, on perd un terme !

- En changeant l'indice, on a aussi $P' = \sum_{k=0}^{n-1}(k+1)a_{k+1}X^k$, ce qui permet de mieux visualiser le degré de $P'$.

Théorème

Soit $P \in K[X]$.

- $P' = 0 \Leftrightarrow P$ est constant.

- Si $P$ n'est pas constant, $\deg(P') = \deg(P) - 1$.

### 3.2. Opérations

Théorème

(i) Linéarité de la dérivation : $\forall (P;Q)\in K[X]^2,\forall (\lambda ;\mu)\in K^2,(\lambda P + \mu Q)' = \lambda P' + \mu Q'$. (ii) $\forall (P;Q)\in K[X]^2,(PQ)' = P'Q + PQ'$.

Remarque : Même si la démonstration du calcul de la dérivée de PQ n'a rien à voir avec la démonstration de la dérivée du produit de deux fonctions fg, en définitive, on retrouve la même façon de dériver.

### 3. 3. Dérivées successives

- La dérivée de $P$ se note $P$ (et se lit « $P$ seconde ») ou $P^{(2)}$.

- Pour $k \in \mathbb{N}^*$, la dérivée $k$-ième de $P$, notée $P^{(k)}$ est définie par $P^{(k)} = (P^{(k-1)})'$.

- Par convention $P^{(0)} = P$.

Déterminons la dérivée de n'importe quel ordre du polynôme $X^{n}$ pour tout entier naturel $n$. Nous allons voir que plusieurs expressions sont possibles. Mais pour des valeurs de $k$ et de $n$ différentes.

On a évidemment : pour $n\in\mathbb{N}$, $(X^n)^{(0)}=X^n$ ; pour $n\in\mathbb{N}^*$, $(X^n)^{(1)}=(X^n)'=nX^{n-1}$ ; pour $n\in\mathbb{N}$ et $n\geqslant2$, $(X^n)^{(2)}=(X^n)''=n(n-1)X^{n-2}$.

<!-- p. 11 -->
Propriétés à retenir

Soit  $n \in N^{*}$.

(i)  $\forall k \in [[1; n]], (X^{n})^{(k)} = n(n-1)(n-2) \ldots (n-k+1)X^{n-k} = \prod_{j=0}^{k-1}(n-j)X^{n-k} = \prod_{p=n-k+1}^{n} pX^{n-k} = \frac{n!}{(n-k)!}X^{n-k}$.

Soit  $n \in N$.

(i*)  $\forall k \in [[0; n]], (X^{n})^{(k)} = \frac{n!}{(n-k)!} X^{n-k}$.

(ii) En particulier,  $(X^{n})^{(n)} = n!$  et  $(X^{n})^{(n+1)} = 0$.

(iii)  $\forall k \in N, k \geq n + 1, (X^{n})^{(k)} = 0.$

(iv) Si P est de degré au plus n, alors  $P^{(n+1)} = 0$.

Remarque : C'est vrai qu'on peut aussi écrire : $\forall n \in \mathbb{N}^*$, $\forall k \in [[0; n]]$, $(X^n)^{(k)} = k!\binom{n}{k}X^{n-k}$.

MAIS si on prend la convention

$$
\binom {n} {k} = 0 \text { pour } k > n.
$$

Alors les cas $(i)$, $(i^{*})$, $(ii)$ et $(iii)$ peuvent se résumer en un seul cas: $\forall n \in \mathbb{N}$, $\forall k \in \mathbb{N}$, $(X^n)^{(k)} = k! \binom{n}{k} X^{n - k}$.

**Conséquence**

$\operatorname{Si} P \in \mathbf{K}_n[X]$ tel que $P = \sum_{j=0}^{n} a_j X^j$, alors $P^{(k)} = \sum_{j=k}^{n} a_j (X^j)^{(k)} = \sum_{j=k}^{n} a_j \frac{j!}{(j-k)!} X^{j-k}$.

### 3.4. Formule de Taylor

Théorème : Formule de Taylor

Soit  $n \in N$  et  $P \in K_n[X]$. Soit  $a \in K$. Alors  $P = \sum_{k=0}^{n} \left( \frac{\tilde{P}^{(k)}(a)}{k!}(X - a)^k \right)$.

On notera que la formule ne convient pas pour le seul polynôme nul.

Et le cas particulier où $a = 0$ donne :

Conséquence : Formule de Mac-Laurin

Soit  $P \in K_{n}[X]$. Alors  $P = \sum_{k=0}^{n} \left( \frac{\tilde{p}^{(k)}(0)}{k!} X^{k} \right)$.

### 3.5. Formule de Leibniz

Théorème : Formule de Leibniz

Soit  $n \in N$  et  $(P, Q) \in K[X]^{2}$, alors  $(PQ)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} P^{(k)} Q^{(n-k)}$.

### 4. Racines d'un polynôme

4. 1. Racine d'un polynôme

Définition : Racine d'un polynôme

Soit  $P \in K[X]$  et  $\alpha \in K$.

## L5 p. 12, lignes 713-731
• $(X-\alpha)$ ne divise pas $Q$. • $\alpha$ n'est pas racine de $Q$.

Théorème

Soit $P\in\mathbf{K}[X]$, $\alpha\in\mathbf{K}$ et $p\in\mathbb{N}^*$.

α est une racine d'ordre exactement p de P ssi il existe un polynôme Q tel que $P = (X - \alpha)^{p}Q$ et $\widetilde{Q}(\alpha) \neq 0$.

### Méthode

Pour démontrer qu'un scalaire $\alpha$ est racine d'ordre $p$ d'un polynôme $P$, on peut factoriser par $(X - \alpha)^{p}$, par exemple en montrant que le reste de la division euclidienne de $P$ par $(X - \alpha)^{p}$ est nul.

### Théorème

$$
p_{1}, p_{2}, \dots , p_{k}
$$

$$

## L5 p. 13, lignes 761-795
Remarque : Jean Le Rond d'Alembert (1717-1783) en a donné une première démonstration malheureusement incomplète. La première démonstration rigoureuse est due à Carl-Friedrich Gauss (1777-1855). Ce théorème est admis car il nécessite pour sa démonstration, malgré son nom, des outils d'analyse, en dehors de l'algèbre.

Théorème : Théorème de factorisation dans $\mathbb{C}[X]$

Soit $P \in \mathbb{C}[X]$ et $\alpha_{1}, \alpha_{2}, \ldots, \alpha_{k}$ sont des racines d'ordres $p_{1}, p_{2}, \ldots, p_{k}$ de $P$ avec $\alpha_{i} \neq \alpha_{j}$ si $i \neq j$ et $a_{n}$ le coefficient dominant de $P$ avec $n = \sum_{i=1}^{k} p_{i}$, alors $P = a_{n} \prod_{i=1}^{k} (X - \alpha_{i})^{p_{i}}$. On dit qu'on a factorisé $P$ sur le corps $\mathbb{C}$.

Pour factoriser un polynôme $P$ dans $\mathbb{C}[X]$, on peut résoudre l'équation $P(z) = 0$ dans $\mathbb{C}$. Si $n$ est le degré de $P$, $a_{n}$ son coefficient dominant et $\alpha_{i}$ (avec $i \in [1; n]$ ses $n$ racines), alors $P = a_{n} \prod_{i=1}^{n}(X - \alpha_{i})$.

### 4. 4. Caractérisation des racines multiples

Une autre façon, plus pratique, plus rapide de déterminer si un nombre est une racine multiple d'un polynôme (c'est-à-dire une autre caractérisation des racines multiples) :

Théorème : Racines multiples et dérivées

Soit $P \in K[X]$, $\alpha \in K$ et $k \in \mathbb{N}$.

Alors la racine $\alpha$ est une racine d'ordre au moins $k \underline{\mathbf{ssi}} \widetilde{P} (\alpha) = \widetilde{P}'(\alpha) = \ldots = \widetilde{P}^{(k-1)}(\alpha) = 0$.

Méthode

Pour démontrer qu'un scalaire $\alpha$ est racine d'ordre (au moins) $k$ d'un polynôme $P$, on peut montrer que les dérivées successives de $P$ évaluées en $\alpha$ sont toutes nulles jusqu'à la $(k-1)$ -ième.

Théorème : Racines multiples et dérivées

Soit $P \in K[X]$, $\alpha \in K$ et $k \in \mathbb{N}$.

Alors la racine $\alpha$ est une racine d'ordre exactement $k \underline{\mathbf{ssi}} \widetilde{P}(\alpha) = \widetilde{P}'(\alpha) = \ldots = \widetilde{P}^{(k-1)}(\alpha) = 0$ et $\widetilde{P}^{(k)}(\alpha) \neq 0$.

### 5. Décomposition dans $\mathbb{R}[X]$

### 5. 1. Racines conjuguées

Théorème : Racines d'un polynôme de $\mathbb{R}[X]$

Theoreme : Racines d'un polynome de $\mathbb{R}[X]$
