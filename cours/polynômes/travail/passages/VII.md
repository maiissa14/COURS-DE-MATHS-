# Dossier de la partie VII

## Plan

I. Ensemble des polynômes à une indéterminée
II. Divisibilité et division euclidienne
III. Fonctions polynomiales et racines
IV. Multiplicité et polynômes scindés
V. Dérivation
VI. Factorisation dans C[X] et R[X]
VII. Décomposition en éléments simples
  A. Fonctions rationnelles
    1. Définitions
    2. Partie entière
  B. Cas des pôles simples
    1. Théorème de décomposition
    2. Calcul des coefficients
  C. Autres décompositions
    1. Pôle multiple
    2. Facteur irréductible de degré 2
    3. Autres relations entre les coefficients
    4. Forme générale de la décomposition
  D. Applications
    1. Primitives et dérivées n-ièmes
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
| VII | fonction rationnelle | $f$ | F (L3) |
| VII | partie entière | $E$ | |
| VII | coefficients de la décomposition | $\lambda_k$ | a_i (L3) |
| VII | quotient de Q par X-α_k | $Q_k$ | Q̂ (L3) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | définir un polynôme comme expression a_0+a_1X+…+a_nX^n ; la construction par les suites reste au I.A.4 seulement |
| D2 | toutes | - | deg(0) = -∞, avec -∞ + n = -∞ ; le polynôme nul n'a ni coefficient dominant ni ordre de multiplicité |
| D15 | VII | R227, R113 | la preuve de la décomposition utilise l'interpolation de Lagrange (III.C) : y renvoyer, sans la refaire |
| D16 | VII | R218, R217 | écrire les décompositions avec f(x), x hors des pôles ; F(X) de L3 devient f(x) |
| D17 | VII | R238, R241, R239, R242, R244 | la forme de la décomposition est donnée, jamais à retrouver |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L2:l30-1830 | K est R ou C |
| L2:l1103-1142 | P et Q sont des polynômes de K[X], Q est non nul |
| L2:l1144-1179 | Q est scindé à racines simples α_1,…,α_p, E est la partie entière de P/Q |
| L2:l1772-1830 | Q est scindé à racines simples α_1,…,α_p, de coefficient dominant μ |
| L3:l1-516 | K est R ou C |
| L3:l380-398 | F = P/Q sous forme irréductible, Q scindé à racines simples |
| L3:l427-443 | α est un pôle d'ordre p de F, Q = (X-α)^p Q̂ avec Q̂(α) non nul |
| L3:l445-460 | K = R, X^2+βX+γ est sans racine réelle et ne divise pas Q̂ |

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
R253 Polynôme annulateur : polynômes en A et inversibilité
R262 Toute fonction de F_p dans F_p est polynomiale

## Erreurs des sources déjà repérées

ERREUR | R234 | - | L3 p.9 | X^2+2X+5 = (X^2-3X+2)+5X+7 | X^2+2X+5 = (X^2-3X+2)+5X+3 | 2+3 = 5
ERREUR | R231 | - | L3 p.8 | (X-a_i)P(X)/Q(X) | (X-α_i)P(X)/Q(X) | α_i est le pôle
ERREUR | R247 | - | L2 p.25 | intervalle [-2,1[ | intervalle ]-2,1[ | f n'est pas définie en -2
ERREUR | R246 | - | L2 p.27 | R_1,…,R_p irréductibles de degré 2 | R_1,…,R_q | le produit va de 1 à q

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R217 | Fonction rationnelle | définition | L2:l1081-1091 | VII.A.1 | garder L2 |
| R218 | Fraction rationnelle, forme irréductible | définition | L3:l153-155 | VII.A.1 | garder L3 |
| R219 | Zéros et pôles d'une fraction rationnelle | définition | L3:l157 | VII.A.1 | garder L3 |
| R220 | (x^3+x^2-1)/((x-1)(x+2)) est rationnelle | exemple | L2:l1093 | VII.A.1 | garder L2 |
| R221 | 1/(z-i) est rationnelle sur C privé de i | exemple | L2:l1097 | VII.A.1 | garder L2 |
| R222 | Toute fonction polynomiale est rationnelle | remarque | L2:l1099 | VII.A.1 | garder L2 |
| R223 | Fonction rationnelle définie par un couple (P,Q) | exemple | L2:l1101 | VII.A.1 | garder L2 |
| R224 | Partie entière d'une fonction rationnelle | proposition + preuve | L2:l1103-1115,L2:l1118,L2:l1120,L2:l1751-1769,L3:l165-167 | VII.A.2 | mixte |
| R225 | Partie entière de x^5/(x^2+x+1) | exemple | L2:l1122-1134 | VII.A.2 | garder L2 |
| R226 | Degré de la partie entière | remarque | L2:l1138-1142,L3:l378 | VII.A.2 | à compléter : preuve par les degrés |
| R227 | Décomposition en éléments simples, dénominateur scindé à racines simples | théorème + preuve | L2:l1144-1158,L2:l1772-1830,L3:l159-165 | VII.B.1 | démonstration HP PT/PTSI |
| R228 | Vocabulaire : décomposition en éléments simples, pôles simples | définition | L2:l1160-1164 | VII.B.1 | garder L2 |
| R229 | Autre expression du coefficient relatif à un pôle simple | propriété + preuve | L2:l1166-1168 | VII.B.1 | garder L2 |
| R230 | Décomposer en éléments simples : démarche générale | méthode | L3:l360-376,L3:l380-390 | VII.B.2 | garder L3 |
| R231 | Calculer le coefficient relatif à un pôle simple | méthode | L2:l1171-1179,L3:l392-398 | VII.B.2 | mixte |
| R232 | Décomposition de (x^3-2x+7)/(x^2+x-2) | exemple | L2:l1181-1208 | VII.B.2 | garder L2 |
| R233 | Décomposition de 1/(z^3-1) sur C | exemple | L2:l1210-1234 | VII.B.2 | garder L2 |
| R234 | Décomposition de (X^2+2X+5)/(X^2-3X+2) | exemple | L3:l401-423 | VII.B.2 | garder L3 |
| R235 | Décomposition de Q'/Q, racines simples | exemple | L2:l1237-1247 | VII.B.2 | garder L2 |
| R236 | Décomposition de Q'/Q quand Q est scindé | remarque | L2:l1249 | VII.B.2 | à compléter : énoncé somme des r_k/(x-α_k) et preuve |
| R237 | Pôle multiple : forme de la décomposition fournie | remarque | L2:l1292-1296,L3:l427-435 | VII.C.1 | mixte |
| R238 | Coefficient du terme de plus haut ordre d'un pôle multiple | méthode | L3:l437-443 | VII.C.1 | garder L3 |
| R239 | Décomposition de (x^2+2)/(x(x-1)^3) | exemple | L2:l1336-1363 | VII.C.1 | garder L2 |
| R240 | Facteur irréductible de degré 2 : forme de la décomposition | remarque | L3:l445-451 | VII.C.2 | garder L3 |
| R241 | Coefficients relatifs à un facteur irréductible de degré 2 | méthode | L3:l453-460 | VII.C.2 | garder L3 |
| R242 | Décomposition de (x+1)/(x^3-1) sur R | exemple | L2:l1300-1334 | VII.C.2 | garder L2 |
| R243 | Autres relations : valeurs simples, limite à l'infini, parité, conjugaison | méthode | L3:l462-476 | VII.C.3 | garder L3 |
| R244 | Décomposition de (X^2+X-1)/(X(X-1)^2(X^2+1)) | exemple | L3:l478-514 | VII.C.3 | garder L3 |
| R245 | Décomposition en éléments simples, dénominateur scindé | théorème | L2:l1367-1371,L2:l1373-1379 | VII.C.4 | HP PT/PTSI |
| R246 | Décomposition en éléments simples d'une fonction rationnelle réelle | théorème | L2:l1381-1395 | VII.C.4 | HP PT/PTSI |
| R247 | Primitive de (x^3-2x+7)/(x^2+x-2) sur ]-2,1[ | exemple | L2:l1253-1274 | VII.D.1 | garder L2 |
| R248 | Dérivée n-ième de (x^3-2x+7)/(x^2+x-2) | exemple | L2:l1277-1289 | VII.D.1 | garder L2 |

# Extraits des sources

## L2 p. 22, lignes 1073-1403
On en déduit la factorisation de $X^4 + 1$ dans $\mathbb{R}[X]$ en développant $(X - e^{i\pi /4})(X - e^{-i\pi /4})$ et $(X - e^{3i\pi /4})(X - e^{-3i\pi /4})$ :

$$
\begin{array}{r l} & X^{4} + 1 = \left(X^{2} - 2 \cos \left(\frac {\pi}{4}\right) X + 1\right) \left(X^{2} - 2 \cos \left(\frac {3 \pi}{4}\right) X + 1\right) \\ & \qquad = (X^{2} - \sqrt {2} X + 1) (X^{2} + \sqrt {2} X + 1). \end{array}
$$

## VI Fonctions rationnelles : décomposition en éléments simples

**Définition 17**

Soit $A$ une partie infinie de $\mathbb{K}$. Une fonction $f: A \to \mathbb{K}$ est dite fonction rationnelle s'il existe deux polynômes $(P, Q) \in \mathbb{K}[X]^2$ vérifiant :

$$
\forall x \in A Q (x) \neq 0 \text {et} f (x) = \frac {P (x)}{Q (x)}.
$$

Remarque Dans la définition précédente, la partie A étant non vide, le polynôme Q est nécessairement non nul.

Ex. 17. La fonction $f: \mathbb{R} \setminus \{-2, 1\} \longrightarrow \mathbb{R}$ est une fonction rationnelle. $x \longmapsto \frac{x^3 + x^2 - 1}{(x - 1)(x + 2)}$

Ex. 18. La fonction $f: \mathbb{C} \setminus \{i\} \longrightarrow \mathbb{C}$ est une fonction rationnelle. $z \longmapsto \frac{1}{z - i}$

Ex. 19. Toute fonction polynomiale est en particulier une fonction rationnelle.

Ex. 20. Tout couple $(P, Q) \in \mathbb{K}[X]^2$ avec $Q \neq 0$ permet de définir naturellement une fonction rationnelle sur $\mathbb{K} \setminus \{x \in \mathbb{K} : Q(x) = 0\}$ par $f(x) = \frac{P(x)}{Q(x)}$.

### Partie entière

**Proposition 43**

Soit $(P, Q) \in \mathbb{K}[X]^2$ avec $Q \neq 0$. Il existe un unique couple $(E, R) \in \mathbb{K}[X]^2$, avec $\deg R < \deg Q$, tel que, pour tout $x \in \mathbb{K}$ vérifiant $Q(x) \neq 0$, on ait:

$$
{\frac {P (x)}{Q (x)}} = E (x) + {\frac {R (x)}{Q (x)}}.
$$

-Démonstration page 734-

Principe de démonstration. Mettre en évidence que le couple $(E, R)$ recherché n'est rien d'autre que le couple (quotient, reste) dans la division euclidienne de P par Q.

<!-- p. 23 -->
Terminologie Avec les notations précédentes, le polynôme $E$ s'appelle la partie entière de la fonction rationnelle $x \mapsto \frac{P(x)}{Q(x)}$.

Point méthode Comme on peut le voir dans la démonstration, la partie entière d'une fonction rationnelle $x \mapsto \frac{P(x)}{Q(x)}$ est le quotient dans la division euclidienne de P par Q.

Ex. 21. Considérons la fonction rationnelle $f: x \mapsto \frac{x^{5}}{x^{2}+x+1}$ définie sur IR. La fonction $f$ est de la forme $x \mapsto \frac{P(x)}{Q(x)}$ avec $P = X^{5}$ et $Q = X^{2} + X + 1$.

La division euclidienne de P par Q s'écrit :

$$
P = (X^{3} - X^{2} + 1) Q - (X + 1).
$$

Ainsi, la partie entière de $f$ est $X^{3}-X^{2}+1$, et l'on a :

$$
\forall x \in \mathbb {R} f (x) = x^{3} - x^{2} + 1 - \frac {x + 1}{x^{2} + x + 1}.
$$

Remarque En considérant $x \mapsto \frac{P(x)}{Q(x)}$ une fonction rationnelle et en notant E sa partie entière :

- si $\deg P < \deg Q$, alors E = 0 ;

- si $\deg P \geqslant \deg Q$, alors $\deg E = \deg P - \deg Q$.

### Décomposition en éléments simples

$$
Q
$$

**Proposition 44 (Cas où $Q$ est scindé à racines simples)**

Soit $(P, Q) \in \mathbb{K}[X]^2$ avec $Q$ non nul. Supposons le polynôme $Q$ scindé à racines simples. Alors, en notant $E$ la partie entière de $x \mapsto \frac{P(x)}{Q(x)}$ et $\alpha_1, \ldots, \alpha_p$ les racines de $Q$, on a, pour tout $x \in \mathbb{K} \setminus \{\alpha_1, \ldots, \alpha_p\}$ :

$$
\frac {P (x)}{Q (x)} = E (x) + \sum_{k = 1}^{p} \frac {\lambda_{k}}{x - \alpha_{k}} \quad \text { avec } \quad \forall k \in [ [ 1, p ] ] \quad \lambda_{k} = \frac {P (\alpha_{k})}{Q^{\prime} (\alpha_{k})}.
$$

.Démonstration (non exigible) page 735-

### Terminologie

- La forme donnée par la proposition précédente s'appelle décomposition en éléments simples de la fonction rationnelle $f$.

- Si $Q$ est un polynôme scindé à racines simples, toute fonction rationnelle de la forme $x \mapsto \frac{P(x)}{Q(x)}$ est dite à pôles simples.

Remarque Reprenons les notations de la proposition précédente, en notant $\mu$ le coefficient dominant de $Q$. Fixons $k \in [1, p]$. On peut écrire $Q = (X - \alpha_k)Q_k$, pour un certain polynôme $Q_k$. On a alors $Q' = Q_k + (X - \alpha_k)Q'_k$ et donc $Q'(\alpha_k) = Q_k(\alpha_k)$.

On obtient ainsi, pour le coefficient $\lambda_{k}$, une autre expression: $\boxed{\lambda_k = \frac{P(\alpha_k)}{Q_k(\alpha_k)}}$.

<!-- p. 24 -->
Point méthode En reprenant les notations précédentes :

- la formule $\lambda_{k} = \frac{P(\alpha_{k})}{Q_{k}(\alpha_{k})}$ est utilisée lorsque le dénominateur est factorisé;

Exo 20.26

- en revanche, on utilise $\lambda_{k} = \frac{P(\alpha_{k})}{Q'(\alpha_{k})}$ lorsque le dénominateur apparaît sous forme développée, donc facile à dériver.

Ex. 22. Considérons la fonction rationnelle :

$$
f: x \mapsto \frac {x^{3} - 2 x + 7}{x^{2} + x - 2} = \frac {P (x)}{Q (x)} \quad \text {avec} \quad P = X^{3} - 2 X + 7 \quad \text {et} \quad Q = X^{2} + X - 2.
$$

- La partie entière de $f$, quotient dans la division euclidienne de $P$ par $Q$, vaut $X - 1$.
- On a $Q = (X - 1)(X + 2)$, donc $Q$ est scindé à racines simples.

Ainsi, la proposition 44 de la page précédente assure qu'il existe $(a,b)\in\mathbb{R}^{2}$ tel que :

$$
\forall x \in \mathbb {R} \setminus \{-2, 1 \} f (x) = x - 1 + \frac {a}{x - 1} + \frac {b}{x + 2}.
$$

Pour trouver $a$ et $b$, utilisons la première formule du point méthode précédent :

$$
a = \frac {1^{3} - 2 \times 1 + 7}{1 + 2} = 2 \quad \text {et} \quad b = \frac {(-2)^{3} - 2 \times (-2) + 7}{-2 - 1} = -1.
$$

La décomposition en éléments simples de $f$ est donc :

$$
\forall x \in \mathbb {R} \setminus \{-2, 1 \} f (x) = x - 1 + \frac {2}{x - 1} - \frac {1}{x + 2}.
$$

Ex. 23. Considérons la fonction rationnelle $f: z \mapsto \frac{1}{z^{3} - 1}$, définie sur $\mathbb{C} \setminus \{1, j, \bar{j}\}$.

On a $f(z) = \frac{P(z)}{Q(z)}$ avec $P = 1$ et $Q = X^3 - 1$.

- Puisque $\deg P = 0$ et $\deg Q = 3$, on a $\deg P < \deg Q$ et la partie entière de $f$ est nulle.

- Le polynôme $Q$ admet 3 racines distinctes : 1, $j$ et $\bar{j}$, donc $Q$ est scindé à racines simples.

La proposition 44 de la page précédente assure l'existence de $(a,b,c)\in\mathbb{C}^{3}$ tel que :

$$
\forall z \in \mathbb {C} \setminus \{1, j, \bar {\jmath} \} f (z) = \frac {a}{z - 1} + \frac {b}{z - j} + \frac {c}{z - \bar {\jmath}}.
$$

Puisque $Q = X^{3} - 1$, on a $Q' = 3X^{2}$, ce qui donne :

$$
a = \frac {P (1)}{Q^{\prime} (1)} = \frac {1}{3}; b = \frac {P (j)}{Q^{\prime} (j)} = \frac {1}{3 j^{2}} = \frac {j}{3} \text {et} c = \frac {P (\bar {j})}{Q^{\prime} (\bar {j})} = \frac {1}{3 j} = \bar {b}.
$$

On obtient la décomposition en éléments simples suivante :

$$
\forall z \in \mathbb {C} \setminus \{1, j, \bar {j} \} \quad \frac {1}{z^{3} - 1} = \frac {1}{3} \bigg (\frac {1}{z - 1} + \frac {j}{z - j} + \frac {\bar {j}}{z - \bar {j}} \bigg).
$$

<!-- p. 25 -->
Ex. 24. Soit $Q = \prod_{k=1}^{p} (X - \alpha_k)$ où $\alpha_1, \ldots, \alpha_p$ sont des scalaires distincts ( $p \geqslant 1$ ). Alors on a :

$$
\forall x \in \mathbb {K} \setminus \{\alpha_{1}, \ldots , \alpha_{p} \} \frac {Q^{\prime} (x)}{Q (x)} = \sum_{k = 1}^{p} \frac {1}{x - \alpha_{k}}.
$$

En effet, la proposition 44 de la page 723 s'applique et donne :

$$
\forall x \in \mathbb {K} \setminus \{\alpha_{1}, \dots , \alpha_{p} \} \quad \frac {Q^{\prime} (x)}{Q (x)} = 0 + \sum_{k = 1}^{p} \frac {\lambda_{k}}{x - \alpha_{k}} \quad \text { avec } \quad \forall k \in [ [ 1, p ] ] \quad \lambda_{k} = \frac {Q^{\prime} (\alpha_{k})}{Q^{\prime} (\alpha_{k})} = 1.
$$

Remarque La décomposition en éléments simples d'une fonction rationnelle de la forme $x \mapsto \frac{Q'(x)}{Q(x)}$ sera obtenue, dans l'exercice 20.28 de la page 738, dans le cas général où Q est scindé.

### Application au calcul de primitives et de dérivées n-ièmes

Reprenons la fonction rationnelle $f: x \mapsto \frac{x^{3}-2x+7}{x^{2}+x-2}$, définie sur $\mathbb{R} \setminus \{-2,1\}$, dont on a obtenu précédemment la décomposition en éléments simples (cf. exemple 22):

$$
\forall x \in \mathbb {R} \setminus \{-2, 1 \} \quad f (x) = x - 1 + \frac {2}{x - 1} - \frac {1}{x + 2}.
$$

Ex. 25. Déterminons une primitive de $f$ sur l'intervalle $[-2,1[$.

Des primitives sur ]-2, 1[ des fonctions $x \mapsto \frac{1}{x-1}$ et $x \mapsto \frac{1}{x+2}$ sont respectivement $x \mapsto \ln |x-1|$ et $x \mapsto \ln |x+2|$. On en déduit une primitive de $f$ sur ]-2, 1[ :

$$
F: x \mapsto \frac {x^{2}}{2} - x + 2 \ln | x - 1 | - \ln | x + 2 |,
$$

ou encore, puisque l'on travaille sur l'intervalle ]-2, 1[ :

$$
F: x \mapsto \frac {x^{2}}{2} - x + 2 \ln (1 - x) - \ln (x + 2).
$$

Ex. 26. Déterminons, pour $n \geqslant 2$, l'expression de la dérivée $n$ -ième de $f$. Les dérivées $n$ -ièmes des fonctions $x \mapsto \frac{1}{x-1}$ et $x \mapsto \frac{1}{x+2}$ sont respectivement :

$$
x \mapsto \frac {(-1)^{n} n !}{(x - 1)^{n + 1}} \quad \text { et } \quad x \mapsto \frac {(-1)^{n} n !}{(x + 2)^{n + 1}}.
$$

La fonction polynomiale $x \mapsto x - 1$ ayant toutes ses dérivées nulles à partir de l'ordre 2, on obtient l'expression suivante pour la dérivée n-ième de f pour $n \geqslant 2$ :

$$
f^{(n)} (x) = (-1)^{n} n! \left(\frac {2}{(x - 1)^{n + 1}} - \frac {1}{(x + 2)^{n + 1}}\right).
$$

$f^{(n)}(x)=(-1)^n n!\left(\frac{2}{(x-1)^{n+1}}-\frac{1}{(x+2)^{n+1}}\right)$.

<!-- p. 26 -->
### Approfondissement : d'autres types de décompositions en éléments simples

Toutes les fonctions rationnelles ne rentrent pas dans le cadre de la proposition 44 de la page 723 puisque celle-ci ne s'applique qu'à celles de la forme $x \mapsto \frac{P(x)}{Q(x)}$ avec $Q$ scindé à racines simples.

Le cas général est hors programme (il fait néanmoins l'objet des résultats énoncés dans le dernier paragraphe de ce chapitre). Illustrons sur deux exemples quelques techniques qui, en admettant la forme de la décomposition en éléments simples recherchée, permettent d'en déterminer les coefficients.

Ex. 27. Considérons la fonction rationnelle $f: x \mapsto \frac{x+1}{x^3-1} = \frac{x+1}{(x-1)(x^2+x+1)}$, définie sur $\mathbb{R} \setminus \{1\}$. Admettons qu'il existe trois réels $a, b$ et $c$ tels que :

$$
\forall x \in \mathbb {R} \setminus \{1 \} f (x) = \frac {a}{x - 1} + \frac {b x + c}{x^{2} + x + 1}.\tag{★}
$$

$(\star)$

- En multipliant la relation $(\star)$ par $x - 1$, on obtient, pour tout $x \in \mathbb{R} \setminus \{1\}$ :

$$
(x - 1) f (x) = a + (x - 1) \frac {b x + c}{x^{2} + x + 1} \quad i. e. \quad \frac {x + 1}{x^{2} + x + 1} = a + (x - 1) \frac {b x + c}{x^{2} + x + 1}.
$$

En passant à la limite quand $x \rightarrow 1$, il vient $a = \frac{2}{3}$.

- En multipliant $(\star)$ par $x$, on obtient, pour tout $x \in \mathbb{R} \setminus \{1\}$ :

$$
{\frac {x (x + 1)}{x^{3} - 1}} = {\frac {a x}{x - 1}} + {\frac {(b x + c) x}{x^{2} + x + 1}}.
$$

En passant à la limite quand $x \to +\infty$, on obtient $0 = a + b$, donc $b = -\frac{2}{3}$.

- Pour déterminer le dernier coefficient $c$, évaluons $(\star)$ en $x = 0$ :

$$
- 1 = -a + c \qquad i. e. \qquad c = a - 1 = -\frac {1}{3}.
$$

On obtient :

$$
f (x) = \frac {1}{3} \left(\frac {2}{x - 1} - \frac {2 x + 1}{x^{2} + x + 1}\right).
$$

Ex. 28. Considérons la fonction rationnelle $f: x \mapsto \frac{x^2 + 2}{x(x - 1)^3}$ définie sur $\mathbb{R} \setminus \{0, 1\}$. Admettons qu'il existe quatre réels $a, b, c$ et $d$ tels que :

$$
\forall x \in \mathbb {R} \setminus \{0, 1 \} f (x) = \frac {a}{x} + \frac {b}{x - 1} + \frac {c}{(x - 1)^{2}} + \frac {d}{(x - 1)^{3}}.\tag{★}
$$

$(\star)$

<!-- p. 27 -->
- Les coefficients $a$ et $d$ se déterminent comme le coefficient $a$ de l'exemple précédent :

\* en multipliant par $x$ puis en passant à la limite quand $x \to 0$, on obtient $a = -2$ ;

\* en multipliant par $(x-1)^{3}$ puis en passant à la limite quand $x\to1$, on obtient d=3.

- En multipliant par $x$ puis en passant à la limite quand $x \to +\infty$, on obtient $0 = a + b$, donc $b = 2$.

- Pour déterminer le dernier coefficient $c$, évaluons $(\star)$ en $-1$ :

$$
\frac {3}{8} = -a - \frac {b}{2} + \frac {c}{4} - \frac {d}{8} \quad \text { ce qui donne } \quad c = -1.
$$

On a donc obtenu :

$$
\forall x \in \mathbb {R} \setminus \{0, 1 \} f (x) = \frac {-2}{x} + \frac {2}{x - 1} - \frac {1}{(x - 1)^{2}} + \frac {3}{(x - 1)^{3}}.
$$

### Hors programme : les théorèmes de décomposition en éléments simples

### dans le cas général

Pour finir, donnons deux théorèmes indiquant la forme de la décomposition en éléments simples dans le cas général. Ces théorèmes étant hors programme, l'élève pourra faire l'impasse dessus. Néanmoins, il sera intéressant de comprendre qu'ils sont cohérents avec les décompositions en éléments simples obtenues dans les exemples 27 et 28 de la page précédente.

### Proposition 45 (Cas où Q est scindé)

Soit $(P,Q)\in\mathbb{K}[X]^{2}$ avec $Q\neq0$. Supposons que le polynôme Q soit scindé. Alors, en notant E la partie entière de $x\mapsto\frac{P(x)}{Q(x)}$, $\alpha_{1},\ldots,\alpha_{p}$ les racines de Q, et $r_{1},\ldots,r_{p}$ les multiplicités associées, il existe des scalaires $\lambda_{k,\ell}$ tels que :

$$
\forall x \in \mathbb {K} \setminus \{\alpha_{1}, \ldots , \alpha_{p} \} \frac {P (x)}{Q (x)} = E (x) + \sum_{k = 1}^{p} \sum_{\ell = 1}^{r_{k}} \frac {\lambda_{k , \ell}}{(x - \alpha_{k})^{\ell}}.
$$

### Proposition 46 (Cas général d'une fonction rationnelle réelle)

Soit $(P,Q)\in\mathbb{R}[X]^{2}$ avec $Q\neq0$. Supposons que le polynôme Q ait l'écriture suivante comme produit de polynômes irréductibles dans $\mathbb{R}[X]$ :

$$
Q = \prod_{k = 1}^{p} (X - \alpha_{k})^{r_{k}} \prod_{k = 1}^{q} R_{k}^{s_{k}},
$$

où $\alpha_{1},\ldots,\alpha_{p}$ sont les racines distinctes de Q, et $R_{1},\ldots,R_{p}$ des polynômes irréductibles de degré 2, unitaires et distincts.

Alors, en notant $E$ la partie entière de $x \mapsto \frac{P(x)}{Q(x)}$, il existe des réels $\lambda_{k,\ell}$, $a_{k,\ell}$ et $b_{k,\ell}$ tels que, pour tout $x \in \mathbb{R} \setminus \{\alpha_1, \ldots, \alpha_p\}$ :

$$
\frac {P (x)}{Q (x)} = E (x) + \sum_{k = 1}^{p} \sum_{\ell = 1}^{r_{k}} \frac {\lambda_{k , \ell}}{(x - \alpha_{k})^{\ell}} + \sum_{k = 1}^{q} \sum_{\ell = 1}^{s_{k}} \frac {a_{k , \ell} x + b_{k , \ell}}{R_{k} (x)^{\ell}}.
$$

<!-- p. 28 -->
## Démonstrations

Proposition 1 Les suites $A = (a_{k})_{k\in \mathbb{N}}$ et $B = (b_{k})_{k\in \mathbb{N}}$ étant nulles à partir d'un certain rang, on peut trouver $(n,m)\in \mathbb{N}^{2}$ tel que :

$$
\forall k > n \quad a_{k} = 0 \quad \text { et } \quad \forall k > m \quad b_{k} = 0.

## L2 p. 34, lignes 1743-1830
- Il reste à prouver que si $P \in \mathbb{R}[X]$ est de degré au moins 3, il n'est pas irréductible. Soit $P$ un tel polynôme. D'après le théorème de d'Alembert-Gauss, $P$ admet au moins une racine complexe $\lambda$.

\* Si $\lambda \in \mathbb{R}$, alors $P$ est divisible par $X - \lambda$.

\* Si $\lambda \in \mathbb{C} \backslash \mathbb{R}$, alors comme $P$ est à coefficients réels, $\overline{\lambda}$ est aussi racine de $P$. Mais alors $P$ est divisible par le polynôme $(X - \lambda)(X - \overline{\lambda}) = X^2 - 2\operatorname{Re}(\lambda)X + |\lambda|^2$, puisque $\overline{\lambda} \neq \lambda$ vu que $\lambda$ n'est pas réel.

Donc $P$ n'est pas irréductible, puisqu'il admet un diviseur de degré 2 (et $1 \leqslant 2 < \deg P$ ).

Proposition 43 Notons $A = \{x \in \mathbb{K} : Q(x) \neq 0\}$. Si $(E, R) \in \mathbb{K}[X]^{2}$ est un couple de polynômes vérifiant la condition souhaitée, alors on a $\deg R < \deg Q$ et :

$$
\forall x \in A \frac {P (x)}{Q (x)} = E (x) + \frac {R (x)}{Q (x)}.
$$

En multipliant par $Q(x)$, on a :

$$
\forall x \in A P (x) = E (x) Q (x) + R (x).
$$

L'ensemble A étant infini (car, Q étant non nul, il possède un nombre fini de racines), on en déduit l'égalité de polynômes suivante :

$$
P = E Q + R.
$$

Comme deg $R < \deg Q$, il vient que $(E, R)$ n'est rien d'autre que le couple « (quotient, reste) » de la division euclidienne de $P$ par $Q$. Cela offre l'unicité, mais également l'existence puisqu'il est immédiat que ce couple convient.

<!-- p. 35 -->
Proposition 44 Cette démonstration utilise les résultats de l'exercice 20.24 de la page 737 sur les polynômes de Lagrange.

Effectuons la division euclidienne de $P$ par $Q: P = EQ + R$ avec $\deg R < \deg Q$. En notant $A = \mathbb{K} \setminus \{\alpha_1, \ldots, \alpha_p\}$, on a alors :

$$
\forall x \in A \frac {P (x)}{Q (x)} = E (x) + \frac {R (x)}{Q (x)}.
$$

Notons $L_{1},\ldots,L_{p}$ les polynômes de Lagrange associés à la famille $(\alpha_{1},\ldots,\alpha_{p})$.

Puisque $\deg R < \deg Q$, on a $R \in K_{p-1}[X]$ et donc (cf. exercice 20.24):

$$
R = \sum_{k = 1}^{p} R (\alpha_{k}) L_{k}.
$$

On peut écrire :

$$
\forall x \in A \quad \frac {P (x)}{Q (x)} = E (x) + \sum_{k = 1}^{p} R (\alpha_{k}) \frac {L_{k} (x)}{Q (x)}.\tag{★}
$$

$(\star)$

Or, pour tout $k \in [1, p]$, on a, en notant $\mu$ le coefficient dominant de $Q$ :

$$
L_{k} = \prod_{\substack{1\leqslant j\leqslant p\\ j\neq k}}\left(\frac{X - \alpha_{j}}{\alpha_{k} - \alpha_{j}}\right)\qquad \text{et}\qquad Q = \mu \prod_{j = 1}^{p}(X - \alpha_{j}),
$$

donc pour tout $x \in A$ :

$$
\frac{L_{k}(x)}{Q(x)} = \frac{\gamma_{k}}{\mu(x - \alpha_{k})}\quad \text{avec}\quad \gamma_{k} = \prod_{\substack{1\leqslant j\leqslant p\\ j\neq k}}\Big(\frac{1}{\alpha_{k} - \alpha_{j}}\Big).
$$

La relation ( $\star$ ) donne alors :

$$
\forall x \in A \quad \frac {P (x)}{Q (x)} = E (x) + \sum_{k = 1}^{p} \frac {\lambda_{k}}{x - \alpha_{k}} \quad \text { avec } \quad \lambda_{k} = \frac {R (\alpha_{k}) \gamma_{k}}{\mu}.
$$

Cela montre l'existence de la décomposition annoncée. Il reste à voir que, pour tout $k \in [1, p]$, on a $\lambda_k = \frac{P(\alpha_k)}{Q'(\alpha_k)}$. Pour cela, il suffit de montrer que, pour tout $k \in [1, p]$ :

$$
R (\alpha_{k}) = P (\alpha_{k}) \quad \text { et } \quad \gamma_{k} = \frac {\mu}{Q^{\prime} (\alpha_{k})}.
$$

- Tout d'abord, le fait que $R(\alpha_k) = P(\alpha_k)$ vient de la division euclidienne $P = EQ + R$, et du fait que $\alpha_k$ est racine de $Q$.

- D'autre part, on a :

$$
Q = \mu \prod_{j = 1}^{p}(X - \alpha_{j})\qquad \text{donc}\qquad Q^{\prime} = \mu \sum_{i = 1}^{p}\prod_{\substack{1\leqslant j\leqslant p\\ j\neq i}}(X - \alpha_{j}).
$$

En évaluant en $\alpha_{k}$, il vient alors $Q'(\alpha_{k}) = \mu \prod_{\substack{1 \leqslant j \leqslant p \\ j \neq k}} (\alpha_{k} - \alpha_{j})$, c'est-à-dire $Q'(\alpha_{k}) = \frac{\mu}{\gamma_{k}}$.

D'où le résultat.

## L3 p. 3, lignes 145-175
Corollaire 16.13.— Polynômes irréductibles de K[X] —.

```txt
▶ [K = C] Les polynômes irréductibles de C[X] sont les polynômes de degré 1.
▶ [K = R] Les polynômes irréductibles de R[X] sont les polynômes de degré 1 et les polynômes de degré 2 de discriminant strictement négatif.
```

### Fractions rationnelles

Définition : Une fraction rationnelle à coefficients dans K et d'indéterminée X est une expression de la forme $F = P/Q$, où $(P,Q) \in \mathbb{K}[X]^{2}$ et $Q$ n'est pas le polynôme nul. $F$ est présentée sous forme irréductible si de plus $P$ et $Q$ sont premiers entre eux et $Q$ est unitaire.

Définition : Soit $F = P/Q$ une fraction rationnelle irréductible et $\alpha \in \mathbb{K}$. $\alpha$ est un zéro (resp. pôle) de $F$ de multiplicité $p$ si $\alpha$ est une racine de $P$ (resp. $Q$ ) d'ordre de multiplicité $p$.

Théorème 16.14.— Décomposition en éléments simples —. Soit $F = \frac{P}{Q} \in \mathbb{K}(X)$ une fraction rationnelle non nulle présentée sous forme irréductible. On suppose que $Q$ est scindé à racines simples décomposé sous la forme $Q(X) = \prod_{i=1}^{n}(X - \alpha_i)$. Alors, il existe $a_1, \ldots, a_n$ dans $\mathbb{K}$, un polynôme $E \in \mathbb{K}[X]$, uniques tels que :

$$
\boxed {F (X) = E (X) + \sum_{i = 1}^{n} \frac {a_{i}}{(X - \alpha_{i})}}
$$

où $E(X)$ est appelée la partie entière de $F$.

Remarque : si $F = P/Q$, sa partie entière est le quotient dans la division euclidienne de $P$ par $Q$.

<!-- p. 4 -->
## Méthodes

### Opérations et degré

### Calculs dans $\mathbb{K}[X]$

## L3 p. 7, lignes 352-516
$$
P (X) = \left[ X^{4} + 2 X^{2} + 1 \right] - X^{2} = \left[ X^{2} + 1 \right]^{2} - X^{2} = \left(X^{2} + X + 1\right) \times \left(X^{2} - X + 1\right)
$$

Les deux facteurs de degré 2 sont irréductibles sur R car leurs discriminants sont strictement négatifs. Il s'agit donc de la décomposition primaire de P dans R[X].

<!-- p. 8 -->
## Décomposition d'une fraction rationnelle en éléments simples (DES)

### Démarche générale

Étant donné une fraction rationnelle $F(X) = \frac{P(X)}{Q(X)}$, on va la décomposer en une combinaison linéaire de fractions plus simples, notamment plus simples à primitiver.

Méthode 16.10.— Décomposer une fraction dans $\mathbb{K}(X)$, démarche générale Soit $F \in \mathbb{K}(X)$. Pour obtenir la DES de $F$,

☐ Si nécessaire, présenter F = P/Q sous forme irréductible. Il suffit pour cela de simplifier autant que possible numérateur et dénominateur.

① Déterminer la partie entière de F. E est le quotient de la division euclidienne de P par Q.

② Décomposer Q en produits d'irréductibles de K[X] à l'aide de la méthode 16.8 ou de la méthode 16.9.

③ Exprimer la DES de F à l'aide de coefficients inconnus (donnée par le théorème 16.14 dans le cas d'un dénominateur scindé à racines simples ou par l'énoncé).

4 Déterminer ces coefficients inconnus.

Remarque : lorsque $F = P/Q$, la partie entière de $F$ est tout simplement le quotient de la division euclidienne de $P$ par $Q$. En particulier, lorsque $d^{\circ}(P) < d^{\circ}(Q)$, la partie entière de $F$ est nulle.

Cas particulier d'une fraction dont le dénominateur est scindé à racines simples

12 On suppose que les deux premières étapes de la démarche générale ont permis de calculer la partie entière $E$ et de vérifier que $Q(X) = \prod_{i=1}^{n}(X - \alpha_i)$ est scindé à racines simples. En ce cas,

3 Le théorème 16.14 fournit l'expression de la DES à l'aide de coefficients à déterminer :

$$
F (X) = \frac {P (X)}{Q (X)} = E (X) + \sum_{i = 1}^{n} \frac {a_{i}}{(X - \alpha_{i})}
$$

Pour déterminer les coefficients inconnus $a_{i}$, il suffit d'obtenir des relations entre ces coefficients en nombre suffisant. Le secret consiste à jouer sur les deux expressions ci-dessus de $F$, soit sous forme quotient, soit sous forme d'une somme. On peut par exemple évaluer $F$ en des points non polaires. Nous présentons ci-dessous quelques méthodes efficaces.

Méthode 16.11.— Comment obtenir le coefficient $a_{i}$ relatif à un pôle simple Soit $F = P/Q \in \mathbb{K}(X)$ présentée sous forme irréductible et $\alpha_{i}$ un pôle simple de $F$.

- La fraction $(X - \alpha_{i})F(X) = \frac{(X - a_{i})P(X)}{Q(X)}$ peut être simplifiée par $(X - \alpha_{i})$.

- On trouve après simplification $(X - \alpha_{i})F(X) = \frac{P(X)}{\hat{Q}(X)}$, où $\hat{Q}$ est un polynôme.

- En évaluant cette fraction en $\alpha_{i}$, on trouve $a_{i} = \frac{P(\alpha_{i})}{\hat{Q}(\alpha_{i})}$.

<!-- p. 9 -->
Exemple : déterminons la DES de la fraction $F(X) = \frac{X^{2} + 2X + 5}{X^{2} - 3X + 2}$.

1 Un calcul rapide montre que $E(X) = 1$, puisque $X^2 + 2X + 5 = 1 \times (X^2 - 3X + 2) + 5X + 7$.

2 $X^{2}-3X+2=(X-1)(X-2).$

3 On a donc $F(X)=\frac{X^{2}+2X+5}{(X-1)(X-2)}=1+\frac{a_{1}}{X-1}+\frac{a_{2}}{X-2}.$

4 On détermine $a_{1}$ et $a_{2}$ :

$$
\blacktriangleright (X - 1) F (X) = \frac {X^{2} + 2 X + 5}{X - 2} \xrightarrow [ x = 1 ]{} a_{1} = -8
$$

$$
(X - 2) F (X) = \frac {X^{2} + 2 X + 5}{X - 1} \xrightarrow [ x = 2 ]{} a_{2} = 13
$$

Finalement

$$
F (X) = 1 - \frac {8}{X - 1} + \frac {13}{X - 2}
$$

Mise en œuvre : exercice 16.14 et exercice 16.15.

### Cas particulier d'un pôle multiple

La méthode 16.11 se généralise au cas de pôles doubles ou triples de la façon suivante. Soit $\alpha$ un pôle d'ordre $p$ de $F$ de sorte que $Q(X) = (X - \alpha)^{p} \hat{Q}(X)$, où $\hat{Q}(\alpha) \neq 0$. $F$ s'écrit alors de deux manières différentes :

$$
F (X) = G (X) + \frac {a_{0}}{(X - \alpha)^{p}} + \frac {a_{1}}{(X - \alpha)^{p - 1}} + \dots + \frac {a_{p - 1}}{(X - \alpha)} \text { et } F (X) = \frac {P (X)}{(X - \alpha)^{p} \hat {Q} (X)}.
$$

Conformément au programme, la première expression qui fait apparaître une fraction rationnelle G qui n'a pas de pôle en $\alpha$ doit être fournie par l'énoncé. La deuxième expression de F donne que $(X - \alpha)^{p}F(X) = \frac{P(X)}{\hat{Q}(X)}$ n'a pas de pôle en $\alpha$. On peut donc l'évaluer en ce point. On voit à l'aide de la première expression de F que l'on obtient $a_{0}$.

Méthode 16.12.— Comment obtenir le coefficient $a_{0}$ pour un pôle d'ordre $p$ Avec les notations ci-dessus,

$$
\blacktriangleright (X - \alpha)^{p} F (X) = \frac {\dot {P} (X)}{\hat {Q} (X)} \xrightarrow [ x = \alpha ]{} a_{0} = \frac {P (\alpha)}{\hat {Q} (\alpha)}
$$

Remarque : dès lors que $a_{0}$ est connu, on peut se ramener à un pôle d'ordre strictement inférieur à p en considérant la fraction rationnelle $F(X) - \frac{a_{0}}{(X - \alpha)^{p}}$.

### Cas particulier d'un dénominateur non scindé

Lorsque $\mathbb{K}=\mathbb{R}$, la décomposition primaire de $Q$ peut faire apparaître des polynômes irréductibles de degré 2. En ce cas, la DES de $F(X)$ peut prendre l'allure suivante :

$$
F (X) = G (X) + \frac {b_{0} + c_{0} X}{X^{2} + \beta X + \gamma} = \frac {P (X)}{(X^{2} + \beta X + \gamma) \hat {Q} (X)}
$$

<!-- p. 10 -->
Méthode 16.13.— Comment obtenir les coefficients $b_{0}, c_{0}$

Avec les notations ci-dessus. Soit $\alpha \in \mathbb{C}$ une racine complexe de $X^{2} + \beta X + \gamma$. Alors

$\blacktriangleright (X^{2} + \beta X + \gamma)F(X) = \frac{P(X)}{\hat{Q}(X)} \xrightarrow[x=\alpha]{\longrightarrow} b_{0} + c_{0}\alpha = \cdots$

Comme $b_{0}$ et $c_{0}$ sont réels tandis que $\alpha$ est complexe, on en déduit le valeurs de $b_{0}$ et $c_{0}$ par identification.

### Autres méthodes pour déterminer les coefficients

S'il reste des coefficients à déterminer, on cherche d'autres relations entre les coefficients de $F$.

### Méthode 16.14.— Comment obtenir d'autres relations sur les coefficients

Pour obtenir des relations supplémentaires entre les coefficients de la DES de F, on peut :

▶ évaluer $F(X)$ en des valeurs simples ;

▶ utiliser une limite à l'infini, lorsque F est de degré strictement négatif;

▶ utiliser la parité de F : on écrit $F(-X) = \pm F(X)$, puis on en déduit une relation par unicité de la DES;

- lorsqu'on cherche la DES dans $\mathbb{C}(X)$ d'une fraction à coefficients réels, les pôles sont réels ou conjugués. Par unicité de la DES, les parties polaires relatives à des pôles conjugués ont des coefficients conjugués.

Exemple : décomposons $F(X) = \frac{X^{2} + X - 1}{X(X - 1)^{2}(X^{2} + 1)}$ en éléments simples de $\mathbb{R}(X)$.

1 Comme le degré du dénominateur est strictement supérieur à celui du numérateur, la partie entière de $F$ est nulle.

② $Q(X) = X(X - 1)^{2}(X^{2} + 1)$ est décomposé en produits de polynômes irréductibles de R[X]. Il y a un facteur irréductible de degré 2.

3 On admet que la DES dans $\mathbb{R}(X)$ s'écrit $F(X) = \frac{a_0}{X} +\frac{b_0}{(X - 1)^2} +\frac{b_1}{X - 1} +\frac{c_0 + d_0X}{X^2 + 1}$.

$$
X F (X) \quad = \frac {X^{2} + X - 1}{(X - 1)^{2} (X^{2} + 1)} \xrightarrow [ x = 0 ]{} a_{0} = -1
$$

$$
(X - 1)^{2} F (X) = \frac {X^{2} + X - 1}{X (X^{2} + 1)}
$$

$(X-1)^2F(X)=\frac{X^2+X-1}{X(X^2+1)}\xrightarrow[x=1]{} b_0=\frac12$

$$
(X^{2} + 1) F (X) = \frac {X^{2} + X - 1}{X (X - 1)^{2}}
$$

$$
\underset {x = i} {\longrightarrow} c_{0} + d_{0} i = \frac {i - 2}{2}
$$

$$
b_{1} = \frac {1}{2}
$$

d'où l'on tire $c_0=-1,\ d_0=\frac12$ ; $XF(X)=\frac{X^2+X-1}{(X-1)^2(X^2+1)}\xrightarrow[x\to\infty]{} a_0+b_1+d_0=0$, d'où l'on tire finalement $b_1=$

En définitive, on a $F(X) = -\frac{1}{X} + \frac{1}{2(X - 1)^2} + \frac{1}{2(X - 1)} + \frac{X - 2}{2(X^2 + 1)}$.

Mise en œuvre : exercice 16.16.
