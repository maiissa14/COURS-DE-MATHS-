# Dossier de la partie IV

## Plan

I. Ensemble des polynômes à une indéterminée
II. Divisibilité et division euclidienne
III. Fonctions polynomiales et racines
IV. Multiplicité et polynômes scindés
  A. Multiplicité d'une racine
    1. Ordre de multiplicité
    2. Racines comptées avec multiplicité
  B. Polynômes scindés
    1. Définition et caractérisations
    2. Somme et produit des racines
    3. Relations générales entre coefficients et racines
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
| IV | fonctions symétriques élémentaires | $\sigma_k$ | |
| IV, VI | racines n-ièmes de l'unité | $\mathbb{U}_n$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | définir un polynôme comme expression a_0+a_1X+…+a_nX^n ; la construction par les suites reste au I.A.4 seulement |
| D2 | toutes | - | deg(0) = -∞, avec -∞ + n = -∞ ; le polynôme nul n'a ni coefficient dominant ni ordre de multiplicité |
| D4 | IV, VI | R129, R130, R193 | un polynôme scindé est non nul ; les constantes non nulles sont scindées (L1, L2). L4 demande non constant : simple convention |
| D5 | IV | R114, R118 | ordre 0 : α n'est pas racine |
| D6 | IV, V | R114, R169, R168 | en IV, multiplicité par la divisibilité ; la caractérisation par les dérivées vient au V.C |
| D7 | IV, VI | R133 | factorisation de X^n-1 faite au IV.B.1 ; le VI.B y renvoie |
| D18 | IV | R138 | L1 p.11, texte abîmé : les relations s'écrivent X^n-1 = X^n-σ_1X^{n-1}+…+(-1)^nσ_n ; preuve de L2 suffisante, avec la somme et le produit des racines |
| D20 | IV | R140, R139 | hors programme : fonctions symétriques élémentaires ; seuls somme et produit sont au programme |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-650 | K est R ou C |
| L1:l298-348 | P est un polynôme non nul de K[X], λ est un élément de K |
| L1:l483-534 | polynômes de C[X], racines comptées avec multiplicité |
| L2:l30-1830 | K est R ou C |
| L2:l561-602 | A est un polynôme non nul |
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

ERREUR | R134 | - | L1 p.9 | X^3+27 = (X-3)(X-3e^{iπ/3})(X-3e^{-iπ/3}) | (X+3)(X-3e^{iπ/3})(X-3e^{-iπ/3}) | -3 est racine, 3 ne l'est pas
ERREUR | R144 | - | L1 p.11 | relations du polynôme X^3-2X+5 | relations du polynôme X^3-3X+4 | σ_2 = -3 et σ_3 = -4
ERREUR | R140 | - | L1 p.10 | terme de degré k avec k fois X et n-k coefficients ; coefficient de degré k égal à (-1)^k σ_k | terme de degré n-k avec n-k fois X et k facteurs -λ_i ; coefficient de degré n-k égal à (-1)^k σ_k | cas k = 1
ERREUR | R128 | - | L5 p.12 | chaque racine de B est racine de P suffit | B scindé, et chaque racine de B a dans P une multiplicité au moins égale | B = (X-1)^2 et P = X-1

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R114 | Ordre de multiplicité d'une racine, existence | définition + preuve | L1:l298-300,L1:l316-318,L2:l561-570,L3:l77,L4:l311-315,L5:l701-709 | IV.A.1 | mixte |
| R115 | Racine simple, double, multiple | définition | L1:l302,L2:l580,L4:l317-319 | IV.A.1 | mixte |
| R116 | Caractérisation de l'ordre par P = (X-α)^m Q et Q(α) non nul | proposition + preuve | L1:l304-308,L2:l582-592,L2:l572-574,L2:l1559-1571,L4:l321-329,L4:l335-337,L5:l711-719 | IV.A.1 | mixte |
| R117 | Caractérisation d'une racine simple par factorisation | exemple | L2:l594-598 | IV.A.1 | garder L2 |
| R118 | Ordre 0 et majoration de l'ordre par le degré | remarque | L1:l302,L2:l576-578 | IV.A.1 | mixte |
| R119 | Cas du polynôme nul : pas d'ordre de multiplicité | remarque | L2:l602 | IV.A.1 | garder L2 |
| R120 | Factorisation par les racines avec multiplicités | théorème + preuve | L1:l371,L1:l373,L1:l375-387,L2:l604-612,L2:l1574-1596,L5:l725-739 | IV.A.2 | mixte |
| R121 | Compter les racines : distinctes ou avec multiplicité | définition | L2:l614-618 | IV.A.2 | garder L2 |
| R122 | Racines de (X-1)^4 X^2 (X+2) | exemple | L1:l397 | IV.A.2 | garder L1 |
| R123 | Racines de (X-1)(X-2)^2(X-3)^3 | exemple | L2:l623-629 | IV.A.2 | garder L2 |
| R124 | Au plus deg P racines comptées avec multiplicité | théorème | L1:l399-403,L2:l633-637,L3:l83-85,L5:l741 | IV.A.2 | à compléter : preuve par le degré du produit |
| R125 | Polynôme de K_n[X] ayant n+1 racines comptées avec multiplicité | corollaire | L2:l639,L3:l87 | IV.A.2 | mixte |
| R126 | A de degré au plus 4 divisible par (X-2)^3 et (X-1)^2 | exemple | L2:l641 | IV.A.2 | garder L2 |
| R127 | Un polynôme de degré n n'a pas toujours n racines | mise en garde | L1:l405,L5:l745-752 | IV.A.2 | mixte |
| R128 | Montrer que Q divise P en comparant les racines | méthode | L3:l237,L5:l674-676 | IV.A.2 | à compléter : Q scindé et multiplicités comparées, oubliés par L5 |
| R129 | Polynôme scindé sur K | définition | L1:l446-450,L2:l647-655,L2:l657-664,L3:l91,L4:l386-394,L5:l817-821 | IV.B.1 | mixte |
| R130 | Scindé si et seulement si la somme des ordres vaut le degré | proposition + preuve | L2:l667-671,L2:l1598-1608,L5:l823-825 | IV.B.1 | mixte |
| R131 | Polynôme de K_n[X] ayant n racines distinctes : scindé | corollaire | L2:l676-678 | IV.B.1 | à compléter : preuve, polynôme non nul donc de degré n |
| R132 | Scindé sur C mais pas sur R : X^2+1 | mise en garde | L1:l452,L5:l831-833 | IV.B.1 | mixte |
| R133 | Factorisation de X^n-1 dans C[X] | exemple | L1:l454,L1:l456,L2:l680-684,L3:l278-296 | IV.B.1 | mixte |
| R134 | Forme scindée de X^3+27 sur C | exemple | L1:l458,L1:l460-466 | IV.B.1 | garder L1 |
| R135 | Somme et produit des racines d'un polynôme scindé | proposition + preuve | L1:l503-507,L2:l688-706,L3:l93-97,L4:l478-484 | IV.B.2 | mixte |
| R136 | Somme et produit des racines en degré 2 | propriété + preuve | L1:l485-487,L2:l708-722,L5:l835-841 | IV.B.2 | mixte |
| R137 | Système somme-produit : deux nombres de somme et produit donnés | théorème | L3:l99-126,L5:l843-847 | IV.B.2 | à compléter : preuve |
| R138 | Somme et produit des racines n-ièmes de l'unité | exemple | L1:l516-518,L1:l520-524,L2:l724-736 | IV.B.2 | mixte |
| R139 | Relations coefficients-racines en degré 3 | propriété + preuve | L1:l489,L5:l849-853 | IV.B.3 | HP PT/PTSI |
| R140 | Relations coefficients-racines en degré n, fonctions symétriques élémentaires | théorème + preuve | L1:l491-497,L1:l499-501,L1:l503-507,L5:l855-863 | IV.B.3 | HP PT/PTSI |
| R141 | Fonctions symétriques élémentaires pour n = 4 | exemple | L1:l509-514 | IV.B.3 | HP PT/PTSI |
| R142 | Polynôme dont les racines ont des fonctions symétriques données | propriété | L5:l869-873 | IV.B.3 | à compléter : preuve ; HP PT/PTSI |
| R143 | Ces relations ne donnent pas chaque racine séparément | remarque | L1:l503,L5:l865-867 | IV.B.3 | HP PT/PTSI |
| R144 | Polynôme de racines xy, xz, yz pour X^3-3X+4 | exemple | L1:l526-528,L1:l530-534 | IV.B.3 | HP PT/PTSI |

# Extraits des sources

## L1 p. 6, lignes 290-326
Exemple Pour tout $n \in N$, le reste de la division euclidienne de $X^{n}$ par $X^{2} - 3X + 2$ vaut $(2^{n} - 1)X - (2^{n} - 2)$.

<!-- p. 7 -->
Démonstration Soit $n \in \mathbb{N}$. La division euclidienne de $X^n$ par $X^2 - 3X + 2$ s'écrit $X^n = (X - 1)(X - 2)Q + aX + b$ pour certains $Q \in \mathbb{R}[X]$ et $a, b \in \mathbb{R}$. Après évaluation en 1 et 2, $1 = a + b$ et $2^n = 2a + b$, donc $a = 2^n - 1$ et $b = 2 - 2^n$.

- Définition-théorème (Multiplicité) Soient $P \in \mathbb{K}[X]$ non nul et $\lambda \in \mathbb{K}$.

- Définition : L'ensemble $\left\{ k \in \mathbb{N} \mid (X - \lambda)^k \text{ divise } P \right\}$ possède un plus grand élément $m$ appelé la multiplicité de $\lambda$ dans $P$. Pour résumer, on dit souvent que $m$ est la plus grande puissance de $X - \lambda$ qui divise $P$.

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

## L1 p. 8, lignes 363-413
$$
\begin{array}{l l} (X - \lambda)^{k} \text {divise} P & \iff \exists Q \in \mathbb {C} [ X ], \quad P = (X - \lambda)^{k} Q \\ & \iff \exists Q \in \mathbb {C} [ X ], \quad \overline {{P}} = \left(X - \overline {{\lambda}}\right)^{k} \overline {{Q}} \end{array} \qquad \Longleftrightarrow \qquad \begin{array}{l l} \exists Q \in \mathbb {C} [ X ], \quad \overline {{P}} = \overline {{(X - \lambda)^{k} Q}} \\ & \iff \left(X - \overline {{\lambda}}\right)^{k} \text {divise} \overline {{P}}, \end{array}
$$

donc en effet, $\lambda$ et $\overline{\lambda}$ ont la même multiplicité dans P.

### 3.2 NOMBRE MAXIMAL DE RACINES

On dit souvent qu'on factorise par les racines, mais en réalité, ce ne sont pas les racines $\lambda$ qu'on met en facteur, ce sont les polynômes $X - \lambda$.

Théorème (Factorisation par les racines) Soient $P \in \mathbb{K}[X]$ non nul et $\lambda_1, \ldots, \lambda_r$ des racines distinctes de $P$ de multiplicités respectives $m_1, \ldots, m_r$. Alors $(X - \lambda_1)^{m_1} \ldots (X - \lambda_r)^{m_r}$ divise $P$. En particulier, $m_1 + \ldots + m_r \leqslant \deg(P)$.

Démonstration Montrons par récurrence que pour tout $k \in [[1, r]]$, $(X - \lambda_1)^{m_1} \ldots (X - \lambda_k)^{m_k}$ divise $P$.

Initialisation: $\lambda_1$ est racine de $P$ de multiplicité $m_1$, donc $(X - \lambda_1)^{m_1}$ divise $P$.

Hérédité: Soit $k \in [[1, r-1]]$. Faisons l'hypothèse que $(X - \lambda_1)^{m_1} \ldots (X - \lambda_k)^{m_k}$ divise $P$.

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

Un polynôme de degré n ne possède pas forcément n racines comptées avec multiplicité. Nous verrons que c'est le cas si K = C, mais pas si K = R. Par exemple, le polynôme réel $X^{2} + 1$ est de degré 2 mais n'a pas de racine réelle.

Exemple Soit $P \in \mathbb{C}[X]$. On suppose que $P(n) = n^3 - n^2 + 1$ pour tout $n \in \mathbb{N}$. Alors $P = X^3 - X^2 + 1$, donc après coup, $P(z) = z^3 - z^2 + 1$ pour tout $z \in \mathbb{C}!$

Démonstration On connaît les valeurs et même une expression polynomiale de P sur N, mais un polynôme n'est pas une fonction. Les coefficients de l'expression de P sur N sont-ils les coefficients de P tout court? La réponse est oui par rigidité. Par hypothèse, le polynôme $P - X^{3} + X^{2} - 1$ admet tout entier naturel pour racine, il possède donc une infinité de racines, donc il est nul par rigidité. En d'autres termes, $P = X^{3} - X^{2} + 1$.

<!-- p. 9 -->
On le voit bien sur cet exemple, la rigidité de $\mathbb{K}[X]$ est un principe de « dés-évaluation » — le terme n'existe pas, je l'invente. Évaluer, c'est passer d'une égalité polynomiale à une égalité de nombres. Dés-évaluer, c'est faire le contraire et remonter d'une collection d'égalités de nombres à une égalité polynomiale. Concrètement, quand on connaît certaines valeurs d'un polynôme $P$, il est souvent fructueux de les interpréter en termes de racines d'un autre polynôme $Q$. Si $Q$ a trop de racines, il est nul par rigidité et on en tire des informations sur $P$.

## L1 p. 9, lignes 438-474
$$

Théorème (Identification polynôme/fonction polynomiale) Le morphisme d'anneaux $P \longmapsto \widetilde{P}$ est injectif de K[X] dans $K^{K}$. En d'autres termes, pour tous $P, Q \in K[X]$, si les fonctions polynomiales $\widetilde{P}$ et $\widetilde{Q}$ sont égales, les polynômes P et Q eux-mêmes le sont, i.e. ont les mêmes coefficients.

Démonstration Montrons que $\operatorname{Ker} f = \{0\}$. Soit $P \in \operatorname{Ker} f$. La fonction $f(P) = \widetilde{P}$ est identiquement nulle sur $\mathbb{K}$, donc $P$ possède une infinité de racines car ici $\mathbb{K} \in \{\mathbb{R}, \mathbb{C}\}$, donc $P = 0$ par rigidité.

### 3.3 POLYNÔMES SCINDÉS ET THÉORÈME DE D'ALEMBERT-GAUSS

Définition (Polynôme scindé) Soit $P \in K[X]$. On dit que P est scindé (sur K) s'il est non nul et possède exactement deg(P) racines (dans K) comptées avec multiplicité.

Il est équivalent d'exiger que $P$ puisse être écrit sous la forme $P = a(X - \lambda_1)^{m_1} \ldots (X - \lambda_r)^{m_r}$ avec $a$ le coefficient dominant de $P$, $\lambda_1, \ldots, \lambda_r$ ses racines distinctes dans $\mathbb{K}$ — éventuellement aucune — et $m_1, \ldots, m_r$ leurs multiplicités respectives.

Forme scindée = 3 INFORMATIONS (racines, multiplicités, coefficient dominant)

✗ Attention ! La précision « scindé SUR K » n'est pas superflue car un polynôme peut avoir des racines complexes mais aucune réelle. Par exemple, $X^{2} + 1 = (X + \mathrm{i})(X - \mathrm{i})$ est scindé sur C, mais pas sur R.

Exemple Le polynôme $X^{n}-1$ est scindé sur C pour tout $n\in N^{*}$ : $X^{n}-1=\prod_{\omega\in\mathbb{U}_{n}}(X-\omega)=\prod_{k=0}^{n-1}\left(X-\mathrm{e}^{\frac{2ik\pi}{n}}\right)$.

Démonstration $X^n - 1$ est non nul et admet les $n$ éléments de $\mathbb{U}_n$ pour racines distinctes. Cela dit, $X^n - 1$ possède au plus $n$ racines comptées avec multiplicité pour une raison de degré, donc forcément, il en possède exactement $n$, donc est scindé sur $\mathbb{C}$.

Exemple Le polynôme $X^{3} + 27$ est scindé sur C et sa forme scindée est $X^{3} + 27 = (X - 3)(X - 3e^{\frac{i\pi}{3}})(X - 3e^{-\frac{i\pi}{3}})$.

Démonstration. Pour tout $r\in\mathbb{C}$ : $r^3+27=0\iff r^3=-27=\left(3e^{\frac{i\pi}{3}}\right)^3$

$$
\Longleftrightarrow \exists k \in [ [ 0, 2 ] ], r = 3 \mathrm{e}^{\frac {\mathrm{i} \pi}{3} + \frac {2 \mathrm{i} k \pi}{3}}.
$$

Les racines complexes de $X^{3} + 27$ sont ainsi $3 e^{\frac{1\pi}{3}}$ pour k = 0, -3 pour k = 1 et $3 e^{-\frac{1\pi}{3}}$ pour k = 2. Ces trois racines sont distinctes et $X^{3} + 27$ est de degré 3, donc scindé sur C à racines simples, et par ailleurs unitaire.

<!-- p. 10 -->
Mais finalement, tout polynôme possède-t-il une racine ? Question essentielle à laquelle nous n'avons pas encore répondu. La réponse affirmative suivante est un théorème majeur de l'algèbre.

Théorème (Théorème de d'Alembert-Gauss) Tout polynôme non constant de $\mathbb{C}[X]$ possède une racine COMPLEXE. A fortiori, tout polynôme non nul de $\mathbb{C}[X]$ est scindé sur $\mathbb{C}$.

Démonstration Nous démontrerons la première partie du théorème au chapitre « Topologie de R et C ». Le caractère scindé de tout polynôme non nul de C[X] en découle aisément par récurrence.

## L1 p. 10, lignes 477-542
Les multiplicités sont aux polynômes ce que les valuations p-adiques sont aux entiers. Le critère de divisibilité qui suit se démontre ainsi dans $C[X]$ comme son analogue dans Z.

Théorème (Divisibilité dans $\mathbb{C}[X]$ et racines) Soient $A, B \in \mathbb{C}[X]$ non nuls. Alors $A$ divise $B$ si et seulement si pour tout $\lambda \in \mathbb{C}$, la multiplicité de $\lambda$ dans $A$ est inférieure à sa multiplicité dans $B$.

Ce théorème ramène toute question de divisibilité à une comparaison de multiplicités, mais une telle réduction n'est possible que dans $\mathbb{C}[X]$ car grâce au théorème de d'Alembert-Gauss, on connaît tout d'un polynôme complexe quand on connaît son coefficient dominant, ses racines et leurs multiplicités. Ici, les coefficients dominants ne servent à rien car la relation de divisibilité n'y est pas sensible.

### 3.4 RELATIONS COEFFICIENTS-RACINES

Le théorème de d'Alembert-Gauss nous permet d'explorer dans ce paragraphe quelques relations universelles liant les coefficients d'un polynôme de $\mathbb{C}[X]$ à ses racines.

- Polynômes de degré 2 : Soit $P = a_2X^2 + a_1X + a_0 \in \mathbb{C}[X]$ de racines $\lambda_1$ et $\lambda_2$ comptées avec multiplicité. Alors : $P = a_2(X - \lambda_1)(X - \lambda_2) = a_2X^2 - a_2(\lambda_1 + \lambda_2)X + a_2\lambda_1\lambda_2$, donc après identification : $\lambda_1 + \lambda_2 = -\frac{a_1}{a_2}$ et $\lambda_1\lambda_2 = \frac{a_0}{a_2}$.

- Polynômes de degré 3 : Soit $P = a_3X^3 + a_2X^2 + a_1X + a_0 \in \mathbb{C}[X]$ de racines $\lambda_1, \lambda_2, \lambda_3$ comptées avec multiplicité. Alors : $P = a_3(X - \lambda_1)(X - \lambda_2)(X - \lambda_3) = a_3X^3 - a_3(\lambda_1 + \lambda_2 + \lambda_3)X^2 + a_3(\lambda_1\lambda_2 + \lambda_1\lambda_3 + \lambda_2\lambda_3)X - a_3\lambda_1\lambda_2\lambda_3$, donc après identification : $\lambda_1 + \lambda_2 + \lambda_3 = -\frac{a_2}{a_3}, \quad \lambda_1\lambda_2\lambda_3 = -\frac{a_0}{a_3} \quad \text{et} \quad \lambda_1\lambda_2 + \lambda_1\lambda_3 + \lambda_2\lambda_3 = \frac{a_1}{a_3}$.

Le résultat qui suit généralise les calculs précédents par « simple » développement du produit $(X - \lambda_{1})\ldots(X - \lambda_{n})$.

Théorème (Relations coefficients-racines) Soit $P = a_n X^n + \ldots + a_1 X + a_0 \in \mathbb{C}[X]$ de degré $n \geqslant 1$ et de racines $\lambda_1, \ldots, \lambda_n$ comptées avec multiplicité. Si on pose $\sigma_k = \sum \lambda_{i_1} \ldots \lambda_{i_k}$ pour tout $k \in [1, n]$, alors :

$$
P = a_{n} \prod_{i = 1}^{n} (X - \lambda_{i}) = a_{n} \left(X^{n} - \sigma_{1} X^{n - 1} + \sigma_{2} X^{n - 2} - \sigma_{3} X^{n - 3} + \ldots + (-1)^{n} \sigma_{n}\right).
$$

Démonstration En développant $(X - \lambda_1) \ldots (X - \lambda_n)$, on obtient $2^n$ termes dont chacun repose sur un choix de $X$ ou $-\lambda_1$, puis $X$ ou $-\lambda_2, \ldots$, et enfin $X$ ou $-\lambda_n$. Un terme de degré $k \in [[1, n]]$ apparaît chaque fois qu'on choisit $k$ fois l'indéterminée $X$ et $n - k$ coefficients $-\lambda_i$, donc le coefficient de degré $k$ de $(X - \lambda_1) \ldots (X - \lambda_n)$ est la somme des mini-contributions $(-1)^k \sum_{i=1}^{\infty} \lambda_{i_1} \ldots \lambda_{i_k}$. Le résultat en découle.

(indices de la somme : $1\leqslant i_1<\ldots<i_k\leqslant n$)

La relation obtenue n'exprime pas les racines $\lambda_1, \ldots, \lambda_n$ de $P$ en fonction de ses coefficients $a_0, \ldots, a_n$, mais par identification, nous pouvons en tirer $\sigma_k$ en fonction de $a_0, \ldots, a_n$ pour tout $k \in [1, n]$ : $\sigma_k = (-1)^k \frac{a_{n-k}}{a_n}$. Vues comme fonctions de $\lambda_1, \ldots, \lambda_n$, les expressions $\sigma_1, \ldots, \sigma_n$ sont appelées les fonctions symétriques élémentaires de $\lambda_1, \ldots, \lambda_n$ — symétriques parce qu'elles ne dépendent pas de l'ordre dans lequel on a rangé $\lambda_1, \ldots, \lambda_n$. Deux d'entre elles sont particulièrement naturelles :

$$
\sigma_{1} = \sum_{k = 1}^{n} \lambda_{k} \quad (\text { somme des racines }) \qquad \text { et } \qquad \sigma_{n} = \prod_{k = 1}^{n} \lambda_{k} \quad (\text { produit des racines }).
$$

<!-- p. 11 -->
Mais pour que tout soit bien clair, détaillons $\sigma_{1},\sigma_{2},\sigma_{3}$ et $\sigma_4$ dans le cas où $n = 4$ : $\sigma_{1} = \lambda_{1} + \lambda_{2} + \lambda_{3} + \lambda_{4},$

$$
\sigma_{2} = \lambda_{1} \lambda_{2} + \lambda_{1} \lambda_{3} + \lambda_{1} \lambda_{4} + \lambda_{2} \lambda_{3} + \lambda_{2} \lambda_{4} + \lambda_{3} \lambda_{4}, \qquad \sigma_{3} = \lambda_{1} \lambda_{2} \lambda_{3} + \lambda_{1} \lambda_{2} \lambda_{4} + \lambda_{1} \lambda_{3} \lambda_{4} + \lambda_{2} \lambda_{3} \lambda_{4} \qquad \mathrm{et} \qquad \sigma_{4} = \lambda_{1} \lambda_{2} \lambda_{3} \lambda_{4}.
$$

$$
\text {Example} \quad \text {Pour tout} n \geqslant 2: \quad \sum_{k = 0}^{n - 1} \mathrm{e}^{\frac {2 \mathrm{i} k \pi}{n}} = \sum_{\omega \in \mathbb {U}_{n}} \omega = 0 \quad \text {et} \quad \prod_{k = 0}^{n - 1} \mathrm{e}^{\frac {2 \mathrm{i} k \pi}{n}} = \prod_{\omega \in \mathbb {U}_{n}} \omega = (-1)^{n + 1}.
$$

Démonstration Nous avons déjà calculé ces deux quantités à la main, mais notre but est différent ici. Dans le contexte du polynôme scindé $X^n - 1: \sigma_1 = \sum_{\omega \in \mathbb{U}_n} \omega$ et $\sigma_n = \prod_{\omega \in \mathbb{U}_n} \omega$ et les relations coefficients-racines d'écrivables $X^n - 1: X^n - 1: X^{n-1} + (x - 1)^n$, dans le contexte $x \in (x - 1)^{n+1}$.

$$
s^{\prime} \text {écrivent}: X^{n} - 1 = X^{n} - \sigma_{1} X^{n - 1} + \dots + (-1)^{n} \sigma_{n}, \quad \text {donc} \sigma_{1} = 0 \text {et} \sigma_{n} = (-1)^{n + 1}.
$$

Exemple Le polynôme $X^{3}-3X+4$ est scindé sur C d'après le théorème de d'Alembert-Gauss — mais pas forcément sur R — et nous pouvons noter x, y et z ses trois racines complexes comptées avec multiplicité. L'unique polynôme unitaire de degré 3 dont les racines sont xy, xz et yz est alors le polynôme $X^{3}+3X^{2}-16$.

Vous verrez ci-dessous qu'on arrive au résultat sans jamais avoir eu la moindre idée de ce que valent x, y et z.

Démonstration Il s'agit de calculer explicitement les coefficients du polynôme $(X - xy)(X - xz)(X - yz)$. Posons pour cela $\sigma_{1} = x + y + z$, $\sigma_{2} = xy + yz + zx$ et $\sigma_{3} = xyz$. Les relations coefficients-racines du polynôme $X^{3} - 2X + 5$ s'écrivent : $\sigma_{1} = 0$, $\sigma_{2} = -3$ et $\sigma_{3} = -4$, donc :

$$
\begin{array}{r} (X - x y) (X - x z) (X - y z) = X^{3} - (x y + x z + y z) X^{2} + \big (x^{2} y z + x y^{2} z + x y z^{2} \big) X - x^{2} y^{2} z^{2} \\ = X^{3} - \sigma_{2} X^{2} + \sigma_{1} \sigma_{3} X - \sigma_{3}^{2} = X^{3} + 3 X^{2} - 16. \end{array}
$$

### 4 UN POLYNÔME, C'EST COMBIEN D'INFORMATIONS?

### 4.1 RÉSUMÉ DU CHAPITRE ET PERSPECTIVES

Donnons-nous un polynôme $P \in \mathbb{C}[X]$ non nul de degré $n$. Que suffit-il de connaître pour connaître $P$ entièrement? On peut répondre de trois manières à cette question.

— Par définition, P est entièrement déterminé par ses coefficients : $P = a_{n}X^{n} + \ldots + a_{1}X + a_{0}$.

## L2 p. 12, lignes 553-744
### Çorollaire 18 (Détermination d'un polynôme par sa fonction polynomiale)

Si $A$ et $B$ sont deux polynômes de $\mathbb{K}[X]$ dont les fonctions polynomiales associées coïncident sur une partie $infinie$ de $\mathbb{K}$, alors $A = B$.

Conséquence Un polynôme de $\mathbb{K}[X]$ est entièrement déterminé par la donnée de la fonction polynomiale associée.

### 3 Ordre de multiplicité d'une racine

Soit $A \in \mathbb{K}[X]$ un polynôme non nul et $\alpha \in \mathbb{K}$ une racine de $A$.

L'ensemble $\{k\in\mathbb{N}^{*}:(X-\alpha)^{k}\mid A\}$ est une partie de $\mathbb{N}$ non vide (elle contient 1) et majorée par deg $A$ d'après la remarque de la page 709. Cet ensemble admet donc un plus grand élément, ce qui justifie les définitions suivantes.

<!-- p. 13 -->
**Définition 12**

Soit $A \in \mathbb{K}[X]$ un polynôme non nul et $\alpha \in \mathbb{K}$ une racine de $A$. L'ordre de multiplicité de $\alpha$ est le plus grand entier $p$ tel que $(X - \alpha)^p$ divise $A$. On dit alors que $\alpha$ est racine d'ordre $p$ de $A$.

Remarques Soit $A \in \mathbb{K}[X]$ non nul.

- Un scalaire $\alpha$ est racine d'ordre $p$ de $A$ si, et seulement si, $(X - \alpha)^{p}$ divise $A$ et $(X - \alpha)^{p + 1}$ ne divise pas $A$.

- Par extension, si $\alpha$ n'est pas racine de $A$, on dit qu'un scalaire $\alpha$ est racine d'ordre 0 de $A$.

- L'ordre de multiplicité d'une racine de $A$ est inférieur ou égal à deg $A$.

Terminologie On dit qu'une racine est simple (respectivement double, triple, etc.) si son ordre de multiplicité est 1 (respectivement 2, 3, etc.). Elle est dite multiple si elle est d'ordre au moins 2.

Proposition 19

Soit $A \in \mathbb{K}[X]$ un polynôme non nul, $\alpha \in \mathbb{K}$ et $p \in \mathbb{N}^*$.

$\alpha$ est racine d'ordre au moins $p$ de $A$ si, et seulement s'il existe $B \in \mathbb{K}[X]$ tel que $A = (X - \alpha)^p B$.

$\alpha$ est racine d'ordre $p$ de $A$ si, et seulement s'il existe $B \in \mathbb{K}[X]$ tel que $A = (X - \alpha)^p B$ et $B(\alpha) \neq 0$.

Démonstration page 730

Principe de démonstration. Le premier point est une reformulation de la définition. Pour le deuxième, le fait crucial est qu'un polynôme  $(X - \alpha)^{p} B$  est divisible par  $(X - \alpha)^{p+1}$  si, et seulement si,  $B(\alpha) = 0$.

Ex. 7. Un élément $\alpha \in \mathbb{K}$ est racine simple (racine d'ordre 1) de $A$ si, et seulement si :

$$
\exists B \in \mathbb {K} [ X ] A = (X - \alpha) B \text {et} B (\alpha) \neq 0.
$$

Cas du polynôme nul Soit $\alpha \in \mathbb{K}$. Pour tout $p \in \mathbb{N}$, le polynôme $(X - \alpha)^p$ divise le polynôme nul. Le scalaire $\alpha$ ne possède donc pas d'ordre de multiplicité en tant que racine du polynôme nul. En revanche, nous pouvons dire, pour tout $p \in \mathbb{N}$, que $\alpha$ est racine d'ordre au moins $p$ du polynôme nul.

Proposition 20

Soit $A \in \mathbb{K}[X]$ un polynôme. Si $\alpha_{1},\ldots,\alpha_{p}$ sont des racines distinctes de $A$ d'ordres de multiplicité respectivement au moins $r_{1},\ldots,r_{p}$, alors $A$ est divisible par $\prod\limits_{i=1}^{p}(X-\alpha_{i})^{r_{i}}$.

Démonstration page 731

-Démonstration page 731.

Principe de démonstration. Par récurrence sur p.

Lorsque l'on dénombre les racines d'un polynôme non nul, on peut :

- soit compter le nombre de racines distinctes ;

- soit compter chaque racine avec son ordre de multiplicité; dans ce cas, une racine d'ordre $r$ compte comme $r$ racines.

<!-- p. 14 -->
### Chapitre 20. Polynômes

Ex. 8. Le polynôme $(X-1)(X-2)^{2}(X-3)^{3}$ possède :

\* 3 racines distinctes : 1, 2, 3 ;

\* 6 racines comptées avec leur ordre de multiplicité : 1, 2, 2, 3, 3, 3.

De même que pour les racines distinctes, on a les deux résultats suivants, qui se démontrent de manière analogue.

### Çorollaire 21

Soit $n \in IN$. Un polynôme de degré n possède au plus n racines comptées avec leur ordre de multiplicité.

Point méthode Un polynôme de $\mathbb{K}_{n}[X]$ admettant au moins $n+1$ racines comptées avec leur ordre de multiplicité est le polynôme nul.

Ex. 9. Soit $A \in \mathbb{IK}_4[X]$ tel que les polynômes $(X - 2)^3$ et $(X - 1)^2$ divisent $A$. On en déduit que 2 est racine d'ordre au moins 3 de $A$, et que 1 est racine d'ordre au moins 2 de $A$. La somme des ordres de multiplicité des racines de $A$ vaut donc au moins 5. Comme $\deg A \leqslant 4$, on en déduit que $A$ est nul.

### 4 Polynômes scindés

Définition 13

Un polynôme $A$ de $\mathbb{K}[X]$ est dit scindé sur $\mathbb{K}$ s'il existe un entier naturel $n$, un élément $\lambda \in \mathbb{K}$ non nul et des éléments $\alpha_{1}, \ldots, \alpha_{n}$ de $\mathbb{K}$ tels que :

$$
A = \lambda \prod_{i = 1}^{n} (X - \alpha_{i}).
$$

Reformulation Un polynôme scindé est donc soit un polynôme constant non nul, soit un polynôme s'écrivant sous forme de produit de polynômes de degré 1.

Remarque Soit A un polynôme scindé, de coefficient dominant $\lambda$.

- Dans l'écriture de $A$ sous la forme $A = \lambda \prod_{i=1}^{n}(X - \alpha_i)$, les scalaires $\alpha_1, \ldots, \alpha_n$ sont les racines de $A$, comptées avec multiplicité.

- Plutôt que de considérer les racines de $A$ comptées avec multiplicité, on préfère parfois considérer ses racines distinctes. Si $\beta_{1},\ldots,\beta_{p}$ sont les racines distinctes de $A$, et $r_{1},\ldots,r_{p}$ les ordres de multiplicité associés, alors on a :

$$
A = \lambda \prod_{k = 1}^{p} (X - \beta_{k})^{r_{k}}.
$$

Proposition 22

Un polynôme non nul est scindé si, et seulement si, la somme des ordres de multiplicité de ses racines est égale à son degré.

-Démonstration page 731

<!-- p. 15 -->
Exo 20.10

**Corollaire 23**

Si un polynôme non nul de $\mathbb{K}_{n}[X]$ admet n racines distinctes, alors il est scindé.

Ex. 10. Pour $n \in \mathbb{N}^*$, les racines complexes du polynôme $X^n - 1$ sont les racines $n$ -ièmes de l'unité, qui sont au nombre de $n$. Comme $X^n - 1$ est de degré $n$ et unitaire, on en déduit :

$$
X^{n} - 1 = \prod_{k = 0}^{n - 1} \left(X - e^{\frac {2 i k \pi}{n}}\right).
$$

### Somme et produit des racines d'un polynôme scindé

**Proposition 24**

Soit A un polynôme scindé de degré n, que l'on écrit sous forme développée et sous forme factorisée :

$$
A = \sum_{k = 0}^{n} a_{k} X^{k} = a_{n} \prod_{i = 1}^{n} (X - \alpha_{i}),
$$

où $\alpha_{1},\ldots ,\alpha_{n}$ sont les racines de $A$ comptées avec multiplicité. Alors :

Exo 20.11

$$
\sum_{i = 1}^{n} \alpha_{i} = -\frac {a_{n - 1}}{a_{n}} \quad \mathrm{et} \quad \prod_{i = 1}^{n} \alpha_{i} = (-1)^{n} \frac {a_{0}}{a_{n}}.
$$

Démonstration. On développe l'expression $a_{n}\prod_{i=1}^{n}(X-\alpha_{i})$, puis on identifie les coefficients de A devant $X^{n-1}$ et devant $X^{0}$.

Ex. 11. Pour n = 2, avec les notations précédentes, si :

$$
A = a_{2} X^{2} + a_{1} X + a_{0} = a_{2} (X - \alpha_{1}) (X - \alpha_{2}),
$$

alors on a :

$$
\alpha_{1} + \alpha_{2} = -\frac {a_{1}}{a_{2}} \quad \mathrm{et} \quad \alpha_{1} \alpha_{2} = \frac {a_{0}}{a_{2}}.
$$

On retrouve en particulier que le polynôme unitaire ayant $\alpha_{1}$ et $\alpha_{2}$ comme racines (non nécessairement distinctes) est $X^{2} - sX + p$, avec $s = \alpha_{1} + \alpha_{2}$ et $p = \alpha_{1}\alpha_{2}$.

Ex. 12. Produit et somme des racines n-ièmes de l'unité

Soit $n \geqslant 2$. Le polynôme $X^n - 1$ étant unitaire, de degré $n$, et ayant comme racines les $n$ racines $n$ -ièmes de l'unité, on a la factorisation :

$$
X^{n} - 1 = \prod_{\omega \in \mathbf {U}_{n}} (X - \omega).
$$

Les expressions de la somme et du produit des racines en fonction des coefficients donnent alors :

$$
\prod_{\omega \in \mathbf {U}_{n}} \omega = (-1)^{n - 1} \quad \text { et } \quad \sum_{\omega \in \mathbf {U}_{n}} \omega = 0.
$$

<!-- p. 16 -->
### IV Dérivation

### 1 Polynôme dérivé

## L2 p. 30, lignes 1551-1616
Par suite, $B_1$ est divisible par $(X - \alpha_0)$ : en écrivant $B_1 = (X - \alpha_0)B_2$ avec $B_2 \in \mathbb{K}[X]$, on obtient alors :

$$
A = B_{2} \prod_{i = 0}^{p} (X - \alpha_{i}),
$$

ce qui termine la récurrence.

### Proposition 19

- Le premier point est immédiat à partir de la définition.

- Avant de montrer le second point, fixons $B \in \mathbb{K}[X]$ et montrons que $\alpha$ est racine d'ordre au moins $p + 1$ du polynôme $(X - \alpha)^p B$ si, et seulement si, $B(\alpha) = 0$.

\* Supposons que $\alpha$ soit racine d'ordre au moins $p+1$ de $(X-\alpha)^{p}B$. On peut alors trouver un polynôme $B_{1}\in\mathbb{IK}[X]$ tel que $(X-\alpha)^{p}B=(X-\alpha)^{p+1}B_{1}$. Le polynôme $(X-\alpha)^{p}$ n'étant pas nul, en utilisant l'intégrité de $\mathbb{IK}[X]$ (corollaire 10 de la page 707), on en déduit que $(X-\alpha)B_{1}=B$ et donc $B(\alpha)=0$.

\* Réciproquement, si $B(\alpha) = 0$, on peut trouver $B_1 \in \mathbb{IK}[X]$ tel que $B = (X - \alpha)B_1$, et alors $(X - \alpha)^p B = (X - \alpha)^{p+1}B_1$, ce qui montre que $\alpha$ est racine d'ordre au moins $p+1$ de $(X - \alpha)^p B$.

- Montrons alors le second point. Supposons que $\alpha$ soit racine d'ordre $p$ de $A$. D'après le premier point, on peut trouver $B \in \mathbb{IK}[X]$ tel que $A = (X - \alpha)^p B$, et ce qui précède donne alors $B(\alpha) \neq 0$.

Réciproquement, s'il existe $B \in \mathbb{K}[X]$ tel que $A = (X - \alpha)^p B$ et $B(\alpha) \neq 0$, la racine $\alpha$ est d'ordre au moins $p$, mais pas d'ordre au moins $p + 1$, donc elle est d'ordre $p$.

<!-- p. 31 -->
Proposition 20 La propriété est vraie si A est le polynôme nul, car alors A est divisible par tout polynôme. Supposons $A \neq 0$. Procédons par récurrence sur p.

- Si $p = 1$, la propriété est vraie par définition de l'ordre d'une racine.

- Supposons la propriété vraie au rang $p \in \mathbb{N}^*$ et considérons $\alpha_0, \alpha_1, \ldots, \alpha_p$ des racines distinctes de $A$, d'ordre de multiplicité respectivement au moins égaux à $r_0, r_1, \ldots, r_p$. D'après l'hypothèse de récurrence, il existe un polynôme $B_1 \in \mathbb{K}[X]$ tel que :

$$
A = B_{1} \prod_{i = 1}^{p} (X - \alpha_{i})^{r_{i}}.
$$

Comme $A \neq 0$, on a $B_{1} \neq 0$. Notons $r$ l'ordre de multiplicité (éventuellement nul) de $\alpha_{0}$ en tant de racine de $B_{1}$ ; il existe alors $B \in \mathbb{K}[X]$ vérifiant :

$$
B_{1} = \left(X - \alpha_{0}\right)^{r} B \quad \text { et } \quad B (\alpha_{0}) \neq 0.
$$

En posant $B_{2} = B\prod_{i = 1}^{p}(X - \alpha_{i})^{r_{i}}$, on a :

$$
A = \left(X - \alpha_{0}\right)^{r} B_{2} \quad \text { avec } \quad B_{2} (\alpha_{0}) \neq 0 \quad \text { car les } \alpha_{i} \text { sont distincts. }
$$

Donc $\alpha_0$ est racine de $A$ d'ordre $r$. Cela prouve $r \geqslant r_0$. Par suite, le polynôme $\prod_{i=0}^{p} (X - \alpha_i)^{r_i}$ divise $(X-\alpha_{0})^{r}\prod_{i=1}^{p}(X-\alpha_{i})^{r_{i}}$ et donc aussi A. On a ainsi montré la propriété au rang $p+1$, ce qui achève la récurrence.

Proposition 22 Soit $A \in \mathbb{K}[X]$ non nul. Notons $n = \deg A$, $\lambda$ le coefficient dominant de $A$, ainsi que $\alpha_{1}, \ldots, \alpha_{p}$ ses racines distinctes et $r_{1}, \ldots, r_{p}$ les ordres de multiplicité respectifs.

- Si $A$ est scindé, alors on a $A = \lambda \prod_{k=1}^{p} (X - \alpha_k)^{r_k}$, et donc immédiatement $\sum_{k=1}^{p} r_k = n$.

- Réciproquement, supposons que $\sum_{k=1}^{p} r_k = n$. D'après la proposition 20 de la page 713, $A$ est

divisible par $\prod_{k=1}^{p}(X-\alpha_{k})^{r_{k}}$. Il existe donc $Q\in\mathbb{K}[X]$ tel que $A=\left(\prod_{k=1}^{p}(X-\alpha_{k})^{r_{k}}\right)Q$.

Puisque $\sum_{i=1}^{p}r_{i}=n$, le degré du polynôme $\prod_{k=1}^{p}(X-\alpha_{k})^{r_{k}}$ vaut n, et donc deg Q=0.

Par suite, Q est constant non nul, et A est scindé.

Proposition 25

- Supposons $\deg A = n$, avec $n \geqslant 1$. On écrit alors $A = \sum_{k=0}^{n} a_k X^k$ avec $a_n \neq 0$.

Comme $A' = \sum_{k=1}^{n} ka_k X^{k-1}$ avec $na_n \neq 0$, on en déduit que $A \neq 0$ et $\deg A' = n - 1$.

## L3 p. 2, lignes 69-134
- Racines d'un polynôme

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

Définition : Un polynôme $P \in K[X]$ est scindé s'il peut s'écrire sous la forme d'un produit de polynômes de degré 1 : $P = \lambda (X - x_{1}) \times \cdots \times (X - x_{n})$.

Théorème 16.9.— Soit $P = a_n X^n + \cdots + a_1 X + a_0 = a_n (X - x_1) \times \cdots \times (X - x_n)$ un polynôme scindé de degré $n \in \mathbb{N}^\star$ ( $a_n \neq 0$ ). Alors

- La somme des racines de P est donnée par $x_{1} + \cdots + x_{n} = -\frac{a_{n-1}}{a_{n}}$ ;

- Le produit des racines de P est donné par $x_{1} \times \cdots \times x_{n} = (-1)^{n} \frac{a_{0}}{a_{n}}$.

**Proposition 16.10 (Système somme-produit)** Soit

$$
(s, p) \in \mathbb {K}^{2}
$$

$$
\left\{ \begin{array}{l l} x_{1} + x_{2} & = s \\ x_{1} \times x_{2} & = p \end{array} \right.
$$

$$
(x_{1}, x_{2}) \in \mathbb {K}^{2}
$$

$$
x_{1}
$$

$$
x_{2}
$$

Les solutions du système $\begin{cases}x_1+x_2=s\\ x_1\times x_2=p\end{cases}$ sont les couples $(x_1,x_2)\in\mathbb{K}^2$, où $x_1$ et $x_2$ sont les

solutions (éventuellement confondues) de l'équation du deuxième degré

$$
x^{2} - s x + p = 0.
$$

<!-- p. 3 -->
### Factorisation des polynômes

Théorème fondamental de l'algèbre et décompositions primaires

Théorème 16.11.— Tout polynôme $P \in \mathbb{C}[X]$ non constant admet une racine complexe.

## L3 p. 5, lignes 229-245
- S'il vous en manque, c'est que B a des racines multiples. Vous pouvez alors dériver la relation $A = B \times Q + R$ et évaluer en $\alpha$ pour obtenir plus d'équations.

Exemple : calculons le reste de la division euclidienne de $A = X^{n} + 2X - 2$ par $B = (X - 1)^{2}$. D'après le théorème 16.5, A s'écrit $A = B \times Q + R$, où $R = aX + b$ est un polynôme de degré inférieur à 1. En évaluant cette égalité polynomiale ainsi que sa dérivée en $\alpha = 1$, on obtient que $a = n + 2$ et $b = -n - 1$. Finalement, $R(X) = (n + 2)X - (n + 1)$.

### ☐ Méthode 16.5.— Comment montrer que Q divise P

- À l'aide de la division euclidienne de $P$ par $Q$ : si le reste est nul, alors $Q$ divise $P$.

▶ Lorsque Q est scindé $Q = \prod_{k=1}^{p}(X - \alpha_k)^{r_k}$, les $\alpha_k$ étant deux à deux distincts, il suffit de vérifier que les $\alpha_1, \ldots, \alpha_p$ sont racines de P de multiplicités supérieures à $r_1, \ldots r_p$ respectivement. Le théorème 16.7 permet alors de conclure que $Q \mid P$.

▶ Si les décompositions primaires de P et Q sont connues, il suffit de vérifier que tout facteur irréductible de Q apparaît dans la décomposition de P avec un exposant supérieur.

### Racines d'un polynôme

☐ Méthode 16.6.— Comment montrer que $\alpha$ est racine de P

▶ Par définition : $\alpha$ est racine de P ssi $P(\alpha)=0$.

## L3 p. 6, lignes 270-304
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

Ainsi, les racines de $P$ sont les racines $n$ -ièmes de 1. D'après le théorème 4.13, il s'agit de 1, $\omega$, $\omega^2$, $\ldots$, $\omega^{n-1}$, où on a noté $\omega = e^{\frac{2i\pi}{n}}$.

② Nous avons donc obtenu n racines distinctes. Comme P est visiblement de degré n, on a toutes les racines et elles sont toutes simples.

3 En conséquence, $P(X) = a_{n} \prod_{k=0}^{K} (X - \omega^{k})$.

4 Enfin, un simple examen des coefficients dominants des deux polynômes permet de conclure que $a_{n}=1$. Ainsi :

$$
X^{n} - 1 = \prod_{k = 0}^{n - 1} (X - \omega^{k})
$$

Lorsque le polynôme est à coefficients réels, on souhaite obtenir sa décomposition en produits de polynômes irréductibles de $\mathbb{R}[X]$. Pour cela, la démarche générale est la suivante :

### Méthode 16.9.— Comment obtenir la décomposition primaire dans $\mathbb{R}[X]$

Vous savez que $\mathbb{R}[X] \subset \mathbb{C}[X]$, vous pouvez donc considérer $P \in \mathbb{R}[X]$ comme un polynôme à coefficients complexes.

$\boxed{1}$ Décomposez $P$ en produit de facteurs $(X - \zeta_i)^{p_i}$, où les $\zeta_i$ sont les racines réelles ou complexes de $P$ dans $\mathbb{C}[X]$.

## L4 p. 6, lignes 303-345
(X - \alpha_{1}) \dots (X - \alpha_{n}) | P.
$$

(ii) Si P est de degré n, alors il admet au plus n racines distinctes. Autrement dit, si le nombre des racines distinctes de P est supérieur à son degré alors P = 0.

Remarque. En particulier, si un polynôme possède une infinité de racines distinctes, alors il est nul.

<!-- p. 7 -->
Définition 17.10 (Racine multiple).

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

## L4 p. 8, lignes 378-402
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

## L4 p. 9, lignes 470-492
Corollaire (Polynôme de degré impair).

Tout polynôme de R[X] de degré impair admet au moins une racine réelle.

<!-- p. 10 -->
Théorème 17.6 (Relations entre coefficients et somme et produit des racines).

Soit un polynôme $P = a_{n}X^{n} + a_{n-1}X^{n-1} + \cdots + a_{2}X^{2} + a_{1}X + a_{0} \in \mathbf{K}[X]$ de degré $n \geqslant 1$. Si $\alpha_{1}, \alpha_{2}, \ldots, \alpha_{n}$ sont les racines distinctes ou non de P, alors :

$$
\alpha_{1} + \alpha_{2} + \dots + \alpha_{n} = -\frac {a_{n - 1}}{a_{n}} e t \alpha_{1} \times \alpha_{2} \times \dots \times \alpha_{n} = (-1)^{n} \frac {a_{0}}{a_{n}}.
$$

### Méthodes

### Méthode 1 : Savoir effectuer une division euclidienne

Pour faire la division euclidienne de $A \in \mathbf{K}[X]$ par $B \in \mathbf{K}[X] \setminus \{0\}$, on applique l'algorithme qui a permis de prouver l'existence de $Q$ et $R$ tels que $A = BQ + R$ et $\deg(R) < \deg(B)$ voir théorème 17.2. Le principe de cet algorithme est la construction progressive des monômes $c_r X^r$ de $Q$ tels que le monôme de plus haut degré de $c_r X^r \times B$ soit égal au monôme de plus haut degré du dividende.

## L5 p. 11, lignes 666-684
```txt
Conséquence immédiate
Le polynôme nul admet une infinité de racines.
```

Soit $P \in \mathbf{K}[X]$ et $\alpha_{1}, \alpha_{2}, \ldots, \alpha_{k}$ des éléments de $\mathbf{K}$, distincts deux à deux. $\alpha_{1}, \alpha_{2}, \ldots, \alpha_{k}$ sont des racines de $P \underline{\mathbf{ssi}} \prod_{i=1}^{k}(X - \alpha_{i})$ divise $P$.

<!-- p. 12 -->
### Méthode

Pour démontrer qu'un polynôme P est divisible par un polynôme B, on peut vérifier que chaque racine de B est aussi une racine de P.

### Conséquence

Soit $n \in \mathbb{N}$ et $P \in K[X] \setminus \{0\}$ avec $\deg(P) = \boldsymbol{n}$. Soit $a_n$ le coefficient dominant de $P$. Si $P$ admet $\boldsymbol{n}$ racines deux à deux distinctes $\alpha_1, \alpha_2, \ldots, \alpha_n$ alors $P = a_n \prod_{i=1}^n (X - \alpha_i)$.

Autrement dit, si on connaît les n racines deux à deux distinctes d'un polynôme de degré n et son coefficient dominant, alors on connaît le polynôme entièrement.

**Conséquence**

## L5 p. 12, lignes 693-760
Attention ! Cette propriété n'a l'air de rien, mais elle peut être très utile dans des exercices un peu théoriques, voire des démonstrations de théorèmes.

Elle exprime le fait que : si on a un polynôme P de degré n et qu'on trouve $n + 1$ racines (ou davantage), alors P est le polynôme nul.

Ainsi, par exemple, si $P$ est un polynôme tel que $\deg(P) \leq 4$ et si $P$ admet pour racines $0, -1, 6, 7$ et 12. Alors on peut conclure que $P = 0$.

### 4.2. Racines multiples

Definition : Racine multiple

Soit  $P \in K[X]$,  $\alpha \in K$  et  $p \in N^{*}$.

- On dit que  $\alpha$  est racine d'ordre au moins p de P si  $(X - \alpha)^{p}$  divise P.

- On dit que  $\alpha$  est racine d'ordre exactement p de P si  $(X - \alpha)^{p}$  divise P et  $(X - \alpha)^{p+1}$  ne divise pas P.

On dit que l'ordre de multiplicité de  $\alpha$  est p.

Autrement dit, si $\alpha$ est racine d'ordre $p$ de $P$, alors il existe un polynôme $Q$ tel que $P = (X - \alpha)^{p}Q$. Et si $\alpha$ est d'ordre exactement $p$, alors $\bullet$ on ne peut plus mettre $(X - \alpha)$ en facteur dans $Q$, ie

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
\alpha_{i} \neq \alpha_{j}
$$

$$
\prod_{i = 1}^{k} (X - \alpha_{i})^{p_{i}}
$$

Si $\alpha_1,\alpha_2,\ldots,\alpha_k$ sont des racines d'ordres $p_1,p_2,\ldots,p_k$ de $P$ avec $\alpha_i\neq\alpha_j$ si $i\neq j$, alors $\prod_{i=1}^k(X-\alpha_i)^{p_i}$ divise $P$.

Remarque : Un polynôme ne peut donc pas avoir plus de racines, comptées avec leur ordre de multiplicité, que son degré. ie $\deg(P) \geq \sum_{i=1}^{k} p_i$.

### 4. 3. Théorème fondamental de l'algèbre

La question qu'on peut se poser est alors :

Un polynôme admet-il autant de racines que son degré ?

ou encore

Un polynôme admet n toujours des racines :
Sur R, ce n'est pas vrai. Par exemple, $X^{2} + 1$ n'a pas de racines. En revanche, sur C, c'est différent. C'est vrai. Le résultat est connu sous le nom de :

<!-- p. 13 -->
Théorème de d'Alembert-Gauss ou Théorème fondamental de l'algèbre

Soit  $P \in C[X]$  un polynôme à coefficients dans C.

Alors P admet autant de racines (comptées avec leur ordre de multiplicité) que son degré.

## L5 p. 13, lignes 809-873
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

Soit un polynôme P du second degré  $P = aX^{2} + bX + c$  admettant deux racines  $\alpha_{1}$  et  $\alpha_{2}$  dans K.

Alors  $\alpha_{1} + \alpha_{2} = -\frac{b}{a}$  et  $\alpha_{1}\alpha_{2} = \frac{c}{a}$.

Théorème

Soit  $(P; S) \in K^{2}$  et  $(\alpha_{1}; \alpha_{2}) \in K^{2}$.

$\alpha_{1} + \alpha_{2} = S$  et  $\alpha_{1}\alpha_{2} = P$  si et seulement si  $\alpha_{1}$  et  $\alpha_{2}$  sont racines du polynôme  $X^{2} - SX + P$.

### 6. 3. Polynôme de degré 3 (hors programme)

Propriété

Si un polynôme $P$ du troisième degré $P = aX^3 + bX^2 + cX + d$ admet trois racines $\alpha_1, \alpha_2$ et $\alpha_3$ dans $K$, Alors $\alpha_1 + \alpha_2 + \alpha_3 = -\frac{b}{a}$, $\alpha_1\alpha_2 + \alpha_2\alpha_3 + \alpha_3\alpha_1 = \frac{c}{a}$ et $\alpha_1\alpha_2\alpha_3 = -\frac{d}{a}$.

### 6. 4. Polynôme de degré n (Hors programme)

De façon plus général, si $P = a_n X^n + a_{n-1} X^{n-1} + \ldots + a_1 x + a_0$ est un polynôme de degré $n$, scindé sur $K$, de racines $\alpha_1, \alpha_2, \ldots, \alpha_n$, alors on a les formules suivantes :

$$
\left\{ \begin{array}{l l} & \sigma_{1} = \alpha_{1} + \alpha_{2} + \ldots + \alpha_{n} = -\frac {a_{n - 1}}{a_{n}}. \\ & \sigma_{2} = \alpha_{1} \alpha_{2} + \alpha_{2} \alpha_{3} + \ldots + \alpha_{n} \alpha_{1} = \frac {a_{n - 2}}{a_{n}}. \\ & \ldots \\ & \sigma_{n} = \alpha_{1} \alpha_{2} \ldots \alpha_{n} = (-1)^{n} \frac {a_{0}}{a_{n}}. \end{array} \right.
$$

On remarque l'alternance des signes.

On constate que les racines d'un polynôme scindé sont liées aux coefficients.

Cependant ces relations font intervenir des expressions symétriques en les racines et non pas directement une racine. Rien ne permet de privilégier une racine à une autre.

Réciproquement, si l'on connaît les $\sigma_{1},\ldots,\sigma_{n}$, alors $\alpha_{1},\alpha_{2},\ldots,\alpha_{n}$ sont racines du polynôme :

$$
X^{n} - \sigma_{1} X^{n - 1} + \sigma_{2} X^{n - 2} + \dots + (-1)^{n} \sigma_{n}.
$$
