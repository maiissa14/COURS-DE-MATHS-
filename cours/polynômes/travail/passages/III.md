# Dossier de la partie III

## Plan

I. Ensemble des polynômes à une indéterminée
II. Divisibilité et division euclidienne
III. Fonctions polynomiales et racines
  A. Évaluation et fonction polynomiale
    1. Évaluation en un point
    2. Fonction polynomiale
    3. Méthode de Horner
  B. Racines d'un polynôme
    1. Racine et division par X-α
    2. Nombre de racines distinctes
    3. Montrer que deux polynômes sont égaux
  C. Interpolation de Lagrange
    1. Polynômes de Lagrange
    2. Polynôme d'interpolation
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
| III | polynômes de Lagrange | $L_i$ | |
| III | points d'interpolation | $x_i$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | définir un polynôme comme expression a_0+a_1X+…+a_nX^n ; la construction par les suites reste au I.A.4 seulement |
| D2 | toutes | - | deg(0) = -∞, avec -∞ + n = -∞ ; le polynôme nul n'a ni coefficient dominant ni ordre de multiplicité |
| D15 | VII | R227, R113 | la preuve de la décomposition utilise l'interpolation de Lagrange (III.C) : y renvoyer, sans la refaire |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| Cours-Polynomes-et-racines-p12-1.jpg | courbe de L_0 sur [0,4] : 1 en 0, nulle en 1,2,3,4 | R112 |
| Cours-Polynomes-et-racines-p12-2.jpg | courbe de L_1 sur [0,4] : 1 en 1, nulle en 0,2,3,4 | R112 |
| Cours-Polynomes-et-racines-p12-3.jpg | courbe de L_2 sur [0,4] : 1 en 2, nulle en 0,1,3,4 | R112 |
| Cours-Polynomes-et-racines-p12-4.jpg | courbe de L_3 sur [0,4] : 1 en 3, nulle en 0,1,2,4 | R112 |
| Cours-Polynomes-et-racines-p12-5.jpg | courbe de L_4 sur [0,4] : 1 en 4, nulle en 0,1,2,3 | R112 |
| Cours-Polynomes-et-racines-p12-6.jpg | deux courbes : y = sin(xπ/2) en pointillés et y = L_1(x)-L_3(x), mêmes valeurs en 0,1,2,3,4 | R112 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-650 | K est R ou C |
| L1:l555-601 | x_1,…,x_n sont des éléments distincts de K |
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

ERREUR | R106 | - | L1 p.8 | produit sans indice de départ | produit pour k de 1 à n+1 des X-k | racines 1,…,n+1
ERREUR | R107 | - | L4 p.12 | P dans K[X], (P(t))^2 positif | P dans R[X] | si K = C, P = 1+ct non nul convient pour c racine complexe de m_0+2c m_1+c^2 m_2 = 0, m_k intégrale de t^k e^{-t}

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R78 | Évaluation d'un polynôme en un scalaire | définition | L1:l132-136,L2:l299-309 | III.A.1 | mixte |
| R79 | Évaluation d'une combinaison linéaire et d'un produit | proposition + preuve | L1:l140-146,L2:l327-345,L2:l1454-1467 | III.A.1 | mixte |
| R80 | Fonction polynomiale associée à un polynôme | définition | L1:l138,L2:l472-474,L3:l14,L4:l105-113,L5:l226-228 | III.A.2 | mixte |
| R81 | Fonction associée à X^4+5X+10 | exemple | L2:l476 | III.A.2 | garder L2 |
| R82 | Fonction polynomiale sur une partie de K | définition | L2:l478 | III.A.2 | garder L2 |
| R83 | (x^2-1)/(x-1) est polynomiale sur R privé de 1 | exemple | L2:l480 | III.A.2 | garder L2 |
| R84 | Fonction associée à une composée de polynômes | propriété | L1:l165,L4:l115 | III.A.2 | à compléter : preuve par évaluation |
| R85 | Méthode de Horner pour évaluer un polynôme | méthode | L2:l311-315,L5:l230-256 | III.A.3 | mixte |
| R86 | Évaluation de 3X^3-4X^2-7X+2 en 3 | exemple | L2:l317-323 | III.A.3 | garder L2 |
| R87 | Reste de la division euclidienne par X-α | théorème + preuve | L1:l279,L1:l281,L4:l276-280,L5:l451-452,l502 | III.B.1 | mixte |
| R88 | Racine d'un polynôme | définition | L1:l283-285,L2:l482-484,L3:l71,L4:l282-284,L5:l648-652 | III.B.1 | mixte |
| R89 | Racine et divisibilité par X-α | théorème + preuve | L2:l486-498,L3:l73-75,L4:l286-294,L5:l654-660,L3:l243-247 | III.B.1 | mixte |
| R90 | Préciser le corps où l'on cherche les racines | mise en garde | L1:l287 | III.B.1 | garder L1 |
| R91 | Quotient par X-x0 avec l'algorithme de Horner | méthode + preuve | L5:l516-541 | III.B.1 | garder L5 |
| R92 | Calculer un reste par évaluation aux racines du diviseur | méthode | L1:l289,L3:l221-227 | III.B.1 | mixte |
| R93 | Reste de X^n par X^2-3X+2 | exemple | L1:l291,L1:l293-294 | III.B.1 | garder L1 |
| R94 | Divisibilité par le produit des X-α_i, racines distinctes | proposition + preuve | L2:l466-470,l502-504,L2:l1537-1557,L4:l296-304,L5:l671 | III.B.2 | mixte |
| R95 | Racines -1, 1, 2 et factorisation ; réciproque | exemple | L5:l662-664 | III.B.2 | garder L5 |
| R96 | Un polynôme de degré n a au plus n racines distinctes | corollaire + preuve | L2:l509-513,L4:l306,L5:l684-686 | III.B.2 | mixte |
| R97 | Polynôme nul : n+1 racines ou une infinité de racines | corollaire | L2:l515-519,L4:l308,L5:l688-695 | III.B.2 | à compléter : preuve par contraposée |
| R98 | Degré au plus 4 et cinq racines : polynôme nul | exemple | L5:l697 | III.B.2 | garder L5 |
| R99 | Le polynôme nul admet une infinité de racines | remarque | L5:l666-669 | III.B.2 | garder L5 |
| R100 | Polynôme de degré n ayant n racines distinctes | corollaire | L5:l678-682 | III.B.2 | à compléter : preuve par le degré du quotient |
| R101 | Montrer qu'un polynôme est nul ou que deux polynômes sont égaux | méthode | L1:l412,L2:l521-529,L3:l195-206,L4:l553-557 | III.B.3 | mixte |
| R102 | Un polynôme est déterminé par sa fonction polynomiale | théorème + preuve | L1:l36,L1:l440,L1:l442,L2:l555-559 | III.B.3 | mixte |
| R103 | Unicité du polynôme A tel que A(cos x) = cos(nx) | exemple | L2:l531-551 | III.B.3 | garder L2 |
| R104 | P(n) = n^3-n^2+1 pour tout entier naturel n | exemple | L1:l407,L1:l409 | III.B.3 | garder L1 |
| R105 | La racine cubique de x^2+1 n'est pas polynomiale | exemple | L1:l414,L1:l416 | III.B.3 | garder L1 |
| R106 | Calcul de P(-1) quand P(k) = 1/k pour k de 1 à n+1 | exemple | L1:l418-420,L1:l422-438 | III.B.3 | garder L1 |
| R107 | Polynômes dont l'intégrale de P^2 e^(-t) sur [0,1] est nulle | exemple | L4:l574-586 | III.B.3 | à compléter : prendre P à coefficients réels, traiter K = C à part |
| R108 | Problème de l'interpolation | remarque | L1:l555-557 | III.C.1 | garder L1 |
| R109 | Polynômes de Lagrange et valeurs aux points | définition + propriété | L1:l559,L1:l561-563 | III.C.1 | à compléter : preuve de L_i(x_j) = δ_ij et degré n-1 |
| R110 | Polynômes de Lagrange pour n = 3 | exemple | L1:l565 | III.C.1 | garder L1 |
| R111 | Polynôme d'interpolation de Lagrange de degré minimal | théorème + preuve | L1:l567-569,L1:l571-575 | III.C.2 | garder L1 |
| R112 | Interpolation de sin(xπ/2) aux points 0 à 4 | exemple | L1:l577-583,L1:l585-595 | III.C.2 | garder L1 |
| R113 | Détermination d'un polynôme par ses valeurs | théorème + preuve | L1:l597-599,L1:l601 | III.C.2 | garder L1 |

# Extraits des sources

## L1 p. 1, lignes 28-44
Définition (Polynôme à une indéterminée à coefficients dans $\mathbb{K}$ ) On appelle polynôme (à une indéterminée) à coefficients dans $\mathbb{K}$ toute suite presque nulle d'éléments de $\mathbb{K}$, i.e. toute suite $(a_k)_{k\in \mathbb{N}}$ d'éléments de $\mathbb{K}$ dont les éléments sont nuls à partir d'un certain rang. Pour tout $k\in \mathbb{N}$, le coefficient $a_{k}$ est appelé le coefficient de degré $k$ du polynôme.

On note généralement $X$ l'indéterminée $X = (0,1,0,0,\ldots)$ et $\mathbb{K}[X]$ l'ensemble des polynômes à coefficients dans $\mathbb{K}$, mais parfois on préférera les noter $T$ et $\mathbb{K}[T]$, etc.

Identification des coefficients : Deux polynômes sont égaux si et seulement si leurs coefficients sont égaux.

Avec cette définition, un polynôme est une suite $(a_{0}, a_{1}, \ldots, a_{n}, 0, 0, \ldots)$ à coefficients dans K que nous noterons bientôt $a_{n}X^{n} + \ldots + a_{1}X + a_{0}$. Gardez cet objectif en tête, il vous aidera à comprendre les prochaines définitions. Pour tout $\lambda \in K$, notons au moins dès à présent $\lambda$ le polynôme constant $(\lambda, 0, 0, \ldots)$. En particulier, le polynôme 0 est appelé le polynôme nul.

Le principe d'identification des coefficients est une trivialité maintenant que les polynômes sont des suites. Au lycée, on vous a énoncé un principe plus délicat d'identification des coefficients propre aux fonctions polynomiales, plus délicat car la connaissance d'une fonction polynomiale n'équivaut pas à la connaissance de son expression, i.e. de ses coefficients. Nous prouverons ce résultat plus loin.

Définition (Degré d'un polynôme, coefficient dominant, polynôme unitaire)

- Degré du polynôme nul : On convient que $\deg(0) = -\infty$.

- Degré d'un polynôme non nul : Soit $P = (a_k)_{k \in \mathbb{N}} \in \mathbb{K}[X]$ un polynôme non nul. Le plus grand indice $k$ pour lequel $a_k \neq 0$ est appelé le degré de $P$ et noté deg( $P$ ).

Le coefficient de degré $\deg(P)$ de P est appelé son coefficient dominant. S'il est égal à 1, on dit que P est unitaire.

## L1 p. 3, lignes 124-154
Démonstration Pour commencer, $\mathbb{K}[X]$ est un anneau non nul. Ensuite, pour tous $P, Q \in \mathbb{K}[X]$, si $PQ = 0$, alors $\deg(P) + \deg(Q) = \deg(PQ) = -\infty$, donc $\deg(P)$ ou $\deg(Q)$ vaut $-\infty$, donc $P$ ou $Q$ est nul.

Ce résultat serait nettement plus difficile à prouver si on travaillait avec des fonctions polynomiales et non avec des polynômes. En effet, si $P(x)Q(x)=0$ pour tout $x\in R$, alors en tout point l'une des fonctions P et Q s'annule, mais qui nous dit que l'une des deux s'annule tout le temps? Rien a priori.

### 1.2 ÉVALUATION POLYNOMIALE

Définition-théorème (Évaluation polynomiale, fonction polynomiale)

- Évaluation : On pose $P(\lambda) = \sum_{k=0}^{+\infty} a_k \lambda^k$ pour tous $P = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{K}[X]$ et $\lambda \in \mathbb{K}$.

Le résultat $P(\lambda)$ obtenu est un élément de $\mathbb{K}$, et comme toujours, la somme est faussement infinie.

- Fonction polynomiale : Pour tout $P \in \mathbb{K}[X]$, la fonction $x \longmapsto P(x)$ de $\mathbb{K}$ dans $\mathbb{K}$ est appelée la fonction polynomiale associée à $P$. On la note souvent $P$ par abus et parfois $\widetilde{P}$ quand on veut la distinguer du polynôme $P$.

- Deux morphismes d'anneaux importants : Pour tout $x \in \mathbb{K}$, l'application d'évaluation $P \longmapsto P(x)$ est un morphisme d'anneaux de $\mathbb{K}[X]$ dans $\mathbb{K}$.

Également, l'application $P \longmapsto \widetilde{P}$ est un morphisme d'anneaux de $\mathbb{K}[X]$ dans l'anneau $\mathbb{K}^{\mathbb{K}}$.

Concrètement, dire que l'application $P \longmapsto P(x)$ est un morphisme d'anneaux, c'est dire qu'elle envoie le polynôme 1 sur le nombre 1, et surtout que pour tous $P, Q \in \mathbb{K}[X] : (P + Q)(x) = P(x) + Q(x)$ et $(PQ)(x) = P(x)Q(x)$.

Même chose avec l'autre morphisme : $\widetilde{P+Q}=\widetilde{P}+\widetilde{Q}$ et $\widetilde{PQ}=\widetilde{P}\widetilde{Q}$.

× Attention!

X N'EST PAS UN NOMBRE!

On ne dit pas « Posons X = 1 », mais « Évaluons en 1 ».

## L1 p. 4, lignes 157-173
### 1.3 COMPOSITION, DÉRIVATION, CONJUGAISON

Dans ce paragraphe, on apprend à composer les polynômes et à les dériver, mais les polynômes ne sont pas des fonctions!

Définition-théorème (Composition) On pose $P \circ Q = \sum_{k=0}^{+\infty} a_k Q^k$ pour tous $P = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{K}[X]$ et $Q \in \mathbb{K}[X]$.

(i) Degré : Si Q n'est pas constant, alors $\deg(P \circ Q) = \deg(P) \times \deg(Q)$.

(ii) Lien avec la composition des fonctions : $\widetilde{P \circ Q} = \widetilde{P} \circ \widetilde{Q}$. Le symbole o a deux sens très différents ici!

Démonstration Pour (i), supposons $Q$ non constant et posons $m = \deg(P)$. Par produit, $\deg(Q^k) = k \deg(Q)$ pour tout $k \in \mathbb{N}$, donc comme $\deg(Q) \geqslant 1$ et $a_m \neq 0$ : Inégalité STRICTE!

$$
\deg \left(a_{m - 1} Q^{m - 1} + \dots + a_{1} Q + a_{0}\right) \leqslant (m - 1) \deg (Q) < m \deg (Q) = \deg \left(a_{m} Q^{m}\right).
$$

donc: $\deg(P \circ Q) = \deg\big(a_m Q^m + \ldots + a_1 Q + a_0\big) = \max \big\{\deg\big(a_m Q^m\big), \deg\big(a_{m-1} Q^{m-1} + \ldots + a_1 Q + a_0\big)\big\}$, enfin $\deg(P \circ Q) = \deg(P) \times \deg(Q)$.

## L1 p. 6, lignes 271-302
À partir de ce théorème dans $\mathbb{K}[X]$ identique à celui que nous avons démontré dans $\mathbb{Z}$, deux chemins naturels d'étude de $\mathbb{K}[X]$ se présentent à nous. Nous pourrions suivre la piste arithmétique des PGCD, relations de Bézout, lemme d'Euclide et prouver que les polynômes possèdent une et une seule factorisation irréductible, cet analogue polynomial de la factorisation première dans $\mathbb{Z}$. Le long de ce chemin, les preuves sont essentiellement les mêmes que dans $\mathbb{Z}$, mais nous verrons cela plus tard au chapitre « Arithmétique des polynômes et fractions rationnelles ». L'autre chemin que nous suivons à présent, c'est celui des racines, très spécifique aux polynômes et qui nous permet de contourner l'arithmétique encore quelques temps.

### 3 RACINES

### 3.1 RACINES ET MULTIPLICITÉS

Théorème (Division euclidienne par $X - \lambda$ ) Soient $\lambda \in \mathbb{K}$ et $P \in \mathbb{K}[X]$. Le reste de la division euclidienne de $P$ par $X - \lambda$ est $P(\lambda)$.

Démonstration La division de $P$ par $X-\lambda$ s'écrit $P=(X-\lambda)Q+a$ pour certains $Q\in\mathbb{K}[X]$ et $a\in\mathbb{K}$. L'application d'évaluation $T\longmapsto T(\lambda)$ étant un morphisme d'anneaux: $P(\lambda)=(\lambda-\lambda)Q(\lambda)+a=a$.

De ce résultat découle la double définition suivante.

Définition (Racine) Soient $P \in \mathbb{K}[X]$ et $\lambda \in \mathbb{K}$. On dit que $\lambda$ est une racine de $P$ (dans $\mathbb{K}$ ) si l'une des deux assertions équivalentes suivantes est vraie : $P(\lambda) = 0$ ou bien : $P$ est divisible par $X - \lambda$.

✗ Attention ! La précision « racine DANS K » n'est pas superflue. Le polynôme $X^{2} + 1$ n'a pas de racine dans R, mais il en a deux dans C, à savoir i et -i.

Via la notion de racine, on ramène souvent les problèmes de divisibilité à des problèmes d'évaluation — et vice versa.

Exemple Pour tout $n \in N$, le reste de la division euclidienne de $X^{n}$ par $X^{2} - 3X + 2$ vaut $(2^{n} - 1)X - (2^{n} - 2)$.

<!-- p. 7 -->
Démonstration Soit $n \in \mathbb{N}$. La division euclidienne de $X^n$ par $X^2 - 3X + 2$ s'écrit $X^n = (X - 1)(X - 2)Q + aX + b$ pour certains $Q \in \mathbb{R}[X]$ et $a, b \in \mathbb{R}$. Après évaluation en 1 et 2, $1 = a + b$ et $2^n = 2a + b$, donc $a = 2^n - 1$ et $b = 2 - 2^n$.

- Définition-théorème (Multiplicité) Soient $P \in \mathbb{K}[X]$ non nul et $\lambda \in \mathbb{K}$.

- Définition : L'ensemble $\left\{ k \in \mathbb{N} \mid (X - \lambda)^k \text{ divise } P \right\}$ possède un plus grand élément $m$ appelé la multiplicité de $\lambda$ dans $P$. Pour résumer, on dit souvent que $m$ est la plus grande puissance de $X - \lambda$ qui divise $P$.

En particulier, dire que $\lambda$ est de multiplicité 0 dans $P$, c'est dire que $\lambda$ n'est pas racine de $P$. Une racine est dite simple si elle est de multiplicité 1, double si elle est de multiplicité 2, etc.

## L1 p. 8, lignes 399-450
Théorème (Rigidité de $\mathbb{K}[X]$) Un polynôme NON NUL $P \in \mathbb{K}[X]$ possède au plus deg($P$) racines comptées avec multiplicité. En particulier, seul le polynôme nul possède une infinité de racines.

### × Attention!

En dépit des apparences, ce théorème est l'un des plus importants du chapitre!

Un polynôme de degré n ne possède pas forcément n racines comptées avec multiplicité. Nous verrons que c'est le cas si K = C, mais pas si K = R. Par exemple, le polynôme réel $X^{2} + 1$ est de degré 2 mais n'a pas de racine réelle.

Exemple Soit $P \in \mathbb{C}[X]$. On suppose que $P(n) = n^3 - n^2 + 1$ pour tout $n \in \mathbb{N}$. Alors $P = X^3 - X^2 + 1$, donc après coup, $P(z) = z^3 - z^2 + 1$ pour tout $z \in \mathbb{C}!$

Démonstration On connaît les valeurs et même une expression polynomiale de P sur N, mais un polynôme n'est pas une fonction. Les coefficients de l'expression de P sur N sont-ils les coefficients de P tout court? La réponse est oui par rigidité. Par hypothèse, le polynôme $P - X^{3} + X^{2} - 1$ admet tout entier naturel pour racine, il possède donc une infinité de racines, donc il est nul par rigidité. En d'autres termes, $P = X^{3} - X^{2} + 1$.

<!-- p. 9 -->
On le voit bien sur cet exemple, la rigidité de $\mathbb{K}[X]$ est un principe de « dés-évaluation » — le terme n'existe pas, je l'invente. Évaluer, c'est passer d'une égalité polynomiale à une égalité de nombres. Dés-évaluer, c'est faire le contraire et remonter d'une collection d'égalités de nombres à une égalité polynomiale. Concrètement, quand on connaît certaines valeurs d'un polynôme $P$, il est souvent fructueux de les interpréter en termes de racines d'un autre polynôme $Q$. Si $Q$ a trop de racines, il est nul par rigidité et on en tire des informations sur $P$.

Exemple La fonction $x \longmapsto \sqrt[3]{x^{2} + 1}$ n'est pas polynomiale sur R.

Démonstration Supposons par l'absurde qu'il existe un polynôme $P \in \mathbb{R}[X]$ pour lequel $P(x) = \sqrt[3]{x^2 + 1}$ pour tout $x \in \mathbb{R}$. Le polynôme $P^3 - X^2 - 1$ possède alors une infinité de racines, en l'occurrence tous les réels, il est donc nul par rigidité, et ainsi $P^3 = X^2 + 1$. En particulier, $3\deg(P) = 2$ donc $\deg(P) = \frac{2}{3}$ — contradiction.

Exemple Soit $P \in \mathbb{R}[X]$. On suppose que $P$ est de degré $n$ entier et que $P(k) = \frac{1}{k}$ pour tout $k \in [[1, n + 1]]$.

Dans ces conditions : $P(-1) = n + 1$.

Démonstration

- Analyse des hypothèses : Le polynôme $XP(X) - 1$ admet $1,2,\ldots,n + 1$ pour racines, soit déjà $n + 1$ racines distinctes. Cela dit, il est justement de degré $n + 1$, donc $XP(X) - 1 = \lambda \prod_{n+1}^{n+1}(X - k)$ pour un certain $\lambda \in \mathbb{R}^*$.

Évaluons en 0 : $-1 = \lambda \prod_{k=1}^{n+1} (-k)$, i.e. $\lambda = \frac{(-1)^n}{(n+1)!}$. Conclusion: $X P(X) = 1 + \frac{(-1)^n}{(n+1)!} \prod_{k=1}^{n+1} (X - k)$.

- Calcul de $P(-1)$ : Évaluons ce résultat en $-1$ :

$$
- P (-1) = 1 + \frac {(-1)^{n}}{(n + 1) !} \prod_{k = 1}^{n + 1} (- (k + 1)) = 1 + \frac {(-1)^{n}}{(n + 1) !} \times (-1)^{n + 1} (n + 2)! = 1 - (n + 2),
$$

donc

$$
P (-1) = n + 1
$$

Théorème (Identification polynôme/fonction polynomiale) Le morphisme d'anneaux $P \longmapsto \widetilde{P}$ est injectif de K[X] dans $K^{K}$. En d'autres termes, pour tous $P, Q \in K[X]$, si les fonctions polynomiales $\widetilde{P}$ et $\widetilde{Q}$ sont égales, les polynômes P et Q eux-mêmes le sont, i.e. ont les mêmes coefficients.

Démonstration Montrons que $\operatorname{Ker} f = \{0\}$. Soit $P \in \operatorname{Ker} f$. La fonction $f(P) = \widetilde{P}$ est identiquement nulle sur $\mathbb{K}$, donc $P$ possède une infinité de racines car ici $\mathbb{K} \in \{\mathbb{R}, \mathbb{C}\}$, donc $P = 0$ par rigidité.

### 3.3 POLYNÔMES SCINDÉS ET THÉORÈME DE D'ALEMBERT-GAUSS

Définition (Polynôme scindé) Soit $P \in K[X]$. On dit que P est scindé (sur K) s'il est non nul et possède exactement deg(P) racines (dans K) comptées avec multiplicité.

Il est équivalent d'exiger que $P$ puisse être écrit sous la forme $P = a(X - \lambda_1)^{m_1} \ldots (X - \lambda_r)^{m_r}$ avec $a$ le coefficient dominant de $P$, $\lambda_1, \ldots, \lambda_r$ ses racines distinctes dans $\mathbb{K}$ — éventuellement aucune — et $m_1, \ldots, m_r$ leurs multiplicités respectives.

Forme scindée = 3 INFORMATIONS (racines, multiplicités, coefficient dominant)

## L1 p. 11, lignes 547-609
Dans les trois cas, P est entièrement déterminé par une collection de $n + 1$ nombres — soit $n + 1$ coefficients, soit le coefficient dominant et les n racines complexes comptées avec multiplicité, soit $n + 1$ valeurs. À mes yeux, cette trinité de points de vue est très importante, car manipuler des polynômes, c'est jongler avec les points de vue.

Si on creuse un peu, pourtant, il est très curieux que les deux premiers points de vue soient équivalents. Pour la clarté du propos, supposons $P$ unitaire, i.e. que $a_{n} = 1$. Connaître $P$ revient alors connaître au choix soit ses coefficients $a_{0},\ldots ,a_{n - 1}$, soit ses racines $\lambda_1,\dots ,\lambda_n$. La bizarrerie de l'affaire, c'est qu'on modifie $P = X^n +a_{n - 1}X^{n - 1} + \ldots +a_0 = (X - \lambda_1)\ldots (X - \lambda_n)$ quand on modifie l'ordre des coefficients mais pas quand on modifie l'ordre des racines, indiscernables par commutativité de $\mathbb{K}[X]$. Il y a ainsi autant d'information dans la collection ordonnée des coefficients que dans la collection non ordonnée des racines alors qu'on manipule $n$ nombres dans les deux cas.

Le point intéressant, c'est que $a_0, \ldots, a_{n-1}$ et $\lambda_1, \ldots, \lambda_n$ ont beau déterminer entièrement $P$, on ne connaît pas $P$ de la même manière selon qu'on connaît les uns ou les autres. Quand on connaît $\lambda_1, \ldots, \lambda_n$, on n'a qu'à développer le produit $P = (X - \lambda_1) \ldots (X - \lambda_n)$ pour calculer $a_0, \ldots, a_{n-1}$. Le résultat, ce sont les relations coefficients-racines, mais à défaut d'exprimer chaque racine individuellement en fonction des coefficients, ces relations donnent à toutes les racines le même rôle. En sens inverse, on ne sait pas faire, on ne sait pas calculer les racines à partir des coefficients et cette affirmation est fortement liée à l'indiscernabilité des racines. On aurait bien aimé pouvoir exprimer les racines à partir des coefficients à l'aide des symboles $+, \times, \div$ et $\sqrt[k]{\cdot}$ comme on sait le faire avec les polynômes de degré 2. Des formules sont disponibles jusqu'au degré $n = 4$, mais à partir de $n = 5$, un théorème profond énonce qu'aucune formule ne saurait convenir.

<!-- p. 12 -->
### 4.2 INTERPOLATION DE LAGRANGE

Étant donnés des réels $x_1, \ldots, x_n$ pour lesquels $x_1 < \ldots < x_n$ et des réels $y_1, \ldots, y_n$ quelconques, le problème de l'interpolation consiste à construire des fonctions $f: [x_1, x_n] \longrightarrow \mathbb{R}$ pour lesquelles $f(x_i) = y_i$ pour tout $i \in [[1, n]]$. Il existe bien sûr beaucoup de fonctions de ce genre, on peut par exemple en construire une en reliant linéairement les points de coordonnées $(x_1, y_1), \ldots, (x_n, y_n)$. La méthode d'interpolation de Lagrange de ce paragraphe propose une autre approche.

Définition (Polynômes de Lagrange d'une famille de points distincts) Soient $x_1, \ldots, x_n \in \mathbb{K}$ distincts. Pour tout $i \in [[1, n]]$, on pose $L_i = \prod_{\substack{1 \leqslant k \leqslant n \\ k \neq i}} \frac{X - x_k}{x_i - x_k}$. Les polynômes $L_1, \ldots, L_n$ sont appelés les polynômes de Lagrange de $x_1, \ldots, x_n$.

Propriété fondamentale: Pour tous $i, j \in [[1, n]]: L_i(x_j) = \delta_{ij}$.

En particulier, $L_i$ admet $x_1, \ldots, x_{i-1}, x_{i+1}, \ldots, x_n$ pour racines.

Pour $n = 3: L_1 = \frac{(X - x_2)(X - x_3)}{(x_1 - x_2)(x_1 - x_3)}, L_2 = \frac{(X - x_1)(X - x_3)}{(x_2 - x_1)(x_2 - x_3)}$ et $L_3 = \frac{(X - x_1)(X - x_2)}{(x_3 - x_1)(x_3 - x_2)}$.

Théorème (Polynôme d'interpolation de Lagrange de degré minimal) Soient $x_1, \ldots, x_n \in \mathbb{K}$ distincts. On note $L_1, \ldots, L_n$ leurs polynômes de Lagrange. Pour tous $y_1, \ldots, y_n \in \mathbb{K}$, $y_1L_1 + \ldots + y_nL_n$ est le seul polynôme $P \in \mathbb{K}_{n-1}[X]$ pour lequel $P(x_i) = y_i$ pour tout $i \in [[1, n]]$.

On rappelle que $\mathbb{K}_{n-1}[X]$ est l'ensemble des polynômes de degré AU PLUS $n-1$ de $\mathbb{K}[X]$.

Démonstration Fixons $y_{1},\ldots ,y_{n}\in \mathbb{K}$ quelconques.

- Existence : Posons $P = y_1 L_1 + \ldots + y_n L_n$. Les polynômes $L_1, \ldots, L_n$ sont de degré au plus $n - 1$, donc $P$ aussi. Ensuite, pour tout $j \in [1, n]$ : $P(x_j) = y_1 L_1(x_j) + \ldots + y_n L_n(x_j) = y_j$.

- Unicité : Soient $P, Q \in \mathbb{K}_{n-1}[X]$ deux polynômes pour lesquels $P(x_i) = Q(x_i) = y_i$ pour tout $i \in [[1, n]]$. Le polynôme $P - Q$ est lui aussi de degré au plus $n-1$ et admet $x_1, \ldots, x_n$ pour racines distinctes, il est donc nul par rigidité, autrement dit $P = Q$.

Exemple Notons $f$ la fonction $x \longmapsto \sin \frac{x\pi}{2}$ sur [0,4], pour laquelle: $f(0) = f(2) = f(4) = 0$, $f(1) = 1$ et $f(3) = -1$. Notons ensuite $L_0, \ldots, L_4$ les polynômes de Lagrange de $0, \ldots, 4$. Le polynôme d'interpolation de Lagrange de $f$ aux points $0, \ldots, 4$ vaut alors $f(0)L_0 + \ldots + f(4)L_4 = L_1 - L_3$. Or :

$$
L_{1} = -\frac {1}{6} X (X - 2) (X - 3) (X - 4) \qquad \text {et} \qquad L_{3} = -\frac {1}{6} X (X - 1) (X - 2) (X - 4),
$$

donc $L_{1} - L_{3} = -\frac{1}{6} X(X - 2)(X - 3)(X - 4) + \frac{1}{6} X(X - 1)(X - 2)(X - 4) = \frac{1}{3} X(X - 2)(X - 4)$.

![Figure](figures/Cours-Polynomes-et-racines-p12-1.jpg)

![Figure](figures/Cours-Polynomes-et-racines-p12-2.jpg)

![Figure](figures/Cours-Polynomes-et-racines-p12-3.jpg)

![Figure](figures/Cours-Polynomes-et-racines-p12-4.jpg)

![Figure](figures/Cours-Polynomes-et-racines-p12-5.jpg)

![Figure](figures/Cours-Polynomes-et-racines-p12-6.jpg)

Théorème (Détermination d'un polynôme par ses valeurs) Soient $x_{1},\ldots,x_{n}\in\mathbb{K}$ distincts. On note $L_{1},\ldots,L_{n}$ leurs polynômes de Lagrange.

Pour tout $P \in \mathbb{K}_{n-1}[X]$ : $P = \sum_{i=1}^{n} P(x_i) L_i$, et aucun autre polynôme de la forme $\sum_{i=1}^{n} y_i L_i$ ne coïncide avec P.

Démonstration Pour tout $P \in \mathbb{K}_{n-1}[X]$, $P$ envoie $x_i$ sur $P(x_i)$ pour tout $i \in [[1, n]]$, donc d'après le théorème précédent, $P = P(x_1)L_1 + \ldots + P(x_n)L_n$.

<!-- p. 13 -->
### 5 POLYNÔMES ANNULATEURS D'UNE MATRICE CARRÉE

Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. Pour tout $P = \sum_{k=0}^{+\infty} a_{k} X^{k} \in \mathbb{K}[X]$, on pose $P(A) = \sum_{k=0}^{+\infty} a_{k} A^{k}$. Le résultat de cette évaluation en $A$ est une matrice carrée et non pas un polynôme, mais on dit que cette matrice carrée est un polynôme en $A$. L'ensemble des polynômes en $A$ est quant à lui noté $\mathbb{K}[A]$.

✗ Attention ! Évalué en A, le polynôme constant 1 se change en $I_{n}$. Par exemple, si $P = X^{2} + 3$, alors $P(A) = A^{2} + 3I_{n}$.

## L2 p. 7, lignes 291-353
\forall (A, B, C) \in \mathbb {K} [ X ]^{3} \quad \left(A C = B C \quad \text { et } \quad C \neq 0\right) \Rightarrow A = B.
$$

Démonstration.

Il suffit d'écrire $AC = BC$ sous la forme $(A - B)C = 0$ et d'appliquer la proposition 9.

<!-- p. 8 -->
### 4 Évaluation en un point

**Définition 6**

Soit $A = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{K}[X]$ et $\alpha \in \mathbb{K}$.

On appelle évaluation de $A$ en $\alpha$ le scalaire $A(\alpha) = \sum_{k=0}^{+\infty} a_k \alpha^k$.

### Remarques

- Malgré les apparences, la somme définissant $A(\alpha)$ est finie : pour tout entier naturel $n$ supérieur ou égal à $\deg A$, on a $A(\alpha) = \sum_{k=0}^{n} a_k \alpha^k$.

- Soit $n \in \mathbb{N}$. L'évaluation en $\alpha \in \mathbb{K}$ d'un polynôme $A = \sum_{k=0}^{n} a_k X^k$ de degré au plus $n$ peut s'effectuer à l'aide de $n$ multiplications et $n$ additions (ou soustractions) dans $\mathbb{K}$, grâce à la méthode de Horner :

$$
A (\alpha) = \left(\left(\dots \left((a_{n} \times \alpha + a_{n - 1}) \times \alpha + a_{n - 2}\right) \times \alpha + \dots\right) \times \alpha + a_{1}\right) \times \alpha + a_{0}.
$$

Ex. 2. Si $A = 3X^{3} - 4X^{2} - 7X + 2$ et $\alpha = 3$, on calcule :

$$
A (\alpha) = \left((3 \times 3 - 4) \times 3 - 7\right) \times 3 + 2 = 26
$$

en 3 additions et 3 multiplications, au lieu des 3 additions et 5 multiplications demandées par la méthode la plus naïve (deux multiplications pour calculer les puissances $\alpha^{2}$ et $\alpha^{3}$, puis trois multiplications par les coefficients).

**Proposition 11**

Soit $A$ et $B$ deux polynômes de $\mathbb{K}[X]$ ainsi que $(\alpha, \lambda, \mu) \in \mathbb{K}^3$. On a :

$$
(\lambda A + \mu B) (\alpha) = \lambda A (\alpha) + \mu B (\alpha) \quad \text { et } \quad (A B) (\alpha) = A (\alpha) B (\alpha).
$$

-Démonstration page 728-

Principe de démonstration. C'est une vérification directe à partir de la définition des opérations sur les polynômes.

Remarque Le premier point de la proposition indique que, pour tout $\alpha\in\mathbb{K}$ l'application $\mathbb{K}[X]\longrightarrow\mathbb{K}$ est linéaire.

$$
A \mapsto A (\alpha)
$$

<!-- p. 9 -->
### 5 Composition

### Définition 7

Soit $A = \sum_{k=0}^{+\infty} a_k X^k$ et $P$ deux polynômes de $\mathbb{K}[X]$. On pose:

## L2 p. 10, lignes 458-567
<!-- p. 11 -->

**Définition 10**

**Définition 11**

Proposition 15

Soit $A \in \mathbb{K}[X]$ et $p \in \mathbb{N}^*$. Si $\alpha_1, \ldots, \alpha_p$ sont $p$ racines distinctes de $A$, alors $A$ est divisible par $\prod_{i=1}^{p} (X - \alpha_i)$.

Démonstration page 730

### III Fonctions polynomiales et racines 1 Fonction polynomiale

Soit A un polynôme de $\mathbb{K}[X]$. La fonction $\widetilde{A}: \begin{array}{ccc} \mathbb{K} & \longrightarrow & \mathbb{K} \\ x & \longmapsto & A(x) \end{array}$ est appelée fonction polynomiale associée au polynôme $A$.

Ex. 4. La fonction définie sur $\mathbb{K}$ par $x \mapsto x^4 + 5x + 10$ est la fonction polynomiale associée au polynôme $X^4 + 5X + 10$.

Soit $\mathcal{I}$ une partie de $\mathbb{K}$ et $f\in \mathbb{K}^{\mathcal{I}}$. La fonction $f$ est dite polynomiale s'il existe un polynôme $P\in \mathbb{K}[X]$ tel que $\forall x\in \mathcal{I}\quad f(x) = P(x)$.

Ex. 5. La fonction $f$ définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \frac{x^2 - 1}{x - 1}$ est polynomiale. En effet, en posant $P = X + 1$, on a $\forall x \in \mathbb{R} \setminus \{1\}$ $f(x) = P(x)$.

### 2 Racines

Soit $A \in \mathbb{K}[X]$. Un élément $\alpha$ de $\mathbb{K}$ est dit racine de $A$ si $A(\alpha) = 0$.

Proposition 14

Soit $A \in \mathbb{K}[X]$. Un élément $\alpha$ de $\mathbb{K}$ est racine de $A$ si, et seulement si, $(X - \alpha)$ divise $A$.

Démonstration. On sait (cf. proposition 13 de la page précédente) que $X - \alpha$ divise $A$ si, et seulement si, le reste de la division euclidienne de $A$ par $X - \alpha$ est nul. Cette division euclidienne s'écrit :

$$
A = (X - \alpha) Q + R \quad \text { avec } \quad \deg R < \deg (X - \alpha) = 1.
$$

Le polynôme $R$ est donc constant, et, en évaluant en $\alpha$, on obtient $R(\alpha) = A(\alpha)$. Ainsi, le reste $R$ est le polynôme constant $A(\alpha)$. Ce reste est donc le polynôme nul si, et seulement si, $\alpha$ est racine de $A$. D'où le résultat.

Remarque Ce résultat avait déjà été obtenu dans le chapitre sur les nombres complexes (cf. proposition 22 de la page 168).

Exo 20.7

.Démonstration page 730.

Principe de démonstration. Par récurrence sur p.

<!-- p. 12 -->
### Chapitre 20. Polynômes

**Corollaire 16**

Soit $n \in N$. Un polynôme de degré n admet au plus n racines distinctes.

Démonstration. Si $A \in \mathbb{K}[X]$ non nul admet $p$ racines distinctes $\alpha_{1}, \ldots, \alpha_{p}$, la proposition 15 de la page précédente montre qu'il est divisible par le produit $\prod_{i=1}^{p}(X - \alpha_{i})$, d'où $p \leqslant \deg A$.

**Corollaire 17**

- Pour $n \in \mathbb{N}$, un polynôme de $\mathbb{K}_n[X]$ admettant au moins $n + 1$ racines est nul.

- Un polynôme de $\mathbb{K}[X]$ admettant une infinité de racines est nul.

Point méthode On applique souvent ce corollaire à la différence A - B pour montrer que deux polynômes A et B sont égaux :

Exo 20.8

- soit, si l'on sait que $A$ et $B$ appartiennent à $\mathbb{IK}_{n}[X]$, en montrant que $A$ et $B$ coïncident en $n + 1$ points;

Exo 20.9

- soit en montrant que $A$ et $B$ coïncident en une infinité de points.

Ex. 6. Soit $n \in \mathbb{N}$. On peut montrer (cf. exercice 5.16 de la page 183), qu'il existe un polynôme $A \in \mathbb{R}[X]$ tel que :

Ex. 6.

$$
\forall x \in \mathbb {R} A (\cos x) = \cos (n x).
$$

Montrons son unicité. S'il existe deux tels polynômes A et B, on a alors :

$$
\forall x \in \mathbb {R} A (\cos x) = B (\cos x)
$$

donc, comme la fonction cosinus a pour image $[-1, 1]$ :

$$
\forall u \in [ - 1, 1 ] A (u) = B (u).
$$

Ainsi, les polynômes A et B coïncident sur une infinité de points, donc A = B.

### Çorollaire 18 (Détermination d'un polynôme par sa fonction polynomiale)

Si $A$ et $B$ sont deux polynômes de $\mathbb{K}[X]$ dont les fonctions polynomiales associées coïncident sur une partie $infinie$ de $\mathbb{K}$, alors $A = B$.

Conséquence Un polynôme de $\mathbb{K}[X]$ est entièrement déterminé par la donnée de la fonction polynomiale associée.

### 3 Ordre de multiplicité d'une racine

Soit $A \in \mathbb{K}[X]$ un polynôme non nul et $\alpha \in \mathbb{K}$ une racine de $A$.

L'ensemble $\{k\in\mathbb{N}^{*}:(X-\alpha)^{k}\mid A\}$ est une partie de $\mathbb{N}$ non vide (elle contient 1) et majorée par deg $A$ d'après la remarque de la page 709. Cet ensemble admet donc un plus grand élément, ce qui justifie les définitions suivantes.

<!-- p. 13 -->

## L2 p. 28, lignes 1446-1475
Sinon, posons $n = \deg A$ et $m = \deg B$ et écrivons $A = \sum_{k=0}^{n} a_k X^k$ et $B = \sum_{k=0}^{m} b_k X^k$.

\* Les calculs faits dans la démonstration de la proposition 1 prouvent que les coefficients de $AB$ de rang strictement supérieur à $n+m$ sont nuls, ce qui donne déjà $\deg(AB) \leqslant n+m$.

\* Le coefficient de AB en $X^{n+m}$ vaut $\sum_{\substack{(i,j)\in[[0,n]]\times[[0,m]]\\ i+j=n+m}}a_{i}b_{j}$, donc est égal à $a_{n}b_{m}$ car le

seul couple $(i,j)\in[[0,n]\times[[0,m]]$ tel que $i+j=n+m$ est $(n,m)$. Il est donc non nul en tant que produit de deux éléments non nuls de IK. Ainsi, $\deg(AB)=n+m$.

Proposition 11 La première propriété est immédiate, via les règles de calcul dans $\mathbb{K}[X]$ et dans $\mathbb{K}$.

Pour le produit, si $A = \sum_{k=0}^{n} a_k X^k$ et $B = \sum_{\ell=0}^{m} b_\ell X^\ell$, alors :

$$
A B = \sum_{k = 0}^{n} \sum_{\ell = 0}^{m} a_{k} b_{\ell} X^{k + \ell}
$$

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

## L2 p. 29, lignes 1529-1565
$$

Proposition 13 Soit A et B deux polynômes de $\mathbb{K}[X]$ avec $B \neq 0$.

- Si le reste de la division euclidienne de $A$ par $B$ est nul, il existe $Q \in \mathbb{IK}[X]$ tel que $A = BQ$ donc $B$ divise $A$.

- Réciproquement, si $B$ divise $A$, il existe un polynôme $Q$ tel que $A = BQ$ et l'unicité de la division euclidienne prouve que $Q$ et 0 sont respectivement les quotient et reste de la division euclidienne de $A$ par $B$, puisque $\deg 0 = -\infty < \deg B \in \mathbb{N}$.

<!-- p. 30 -->
Proposition 15 Démontrons par récurrence sur $p \in \mathbb{N}^*$ qu'un polynôme admettant $p$ racines distinctes, notées $\alpha_1, \ldots, \alpha_p$, est divisible par $\prod_{i=1}^{p} (X - \alpha_i)$.

- C'est vrai pour $p = 1$ d'après la proposition 14 de la page 711.

- Supposons le résultat vrai pour $p \in \mathbb{N}^*$ et démontrons-le pour $p + 1$. Soit $A$ un polynôme admettant $p + 1$ racines distinctes; notons-les $\alpha_0, \alpha_1, \ldots, \alpha_p$.
D'après l'hypothèse de récurrence, il existe un polynôme $B_1 \in \mathbb{K}[X]$ tel que :

$$
A = B_{1} \prod_{i = 1}^{p} (X - \alpha_{i}).
$$

Comme $\alpha_0$ est racine de $A$, on a $B_1(\alpha_0)\prod_{i=1}^{p}(\alpha_0 - \alpha_i) = 0$, ce qui prouve $B_1(\alpha_0) = 0$ puisque $\prod_{i=1}^{p}(\alpha_0 - \alpha_i)$ est un élément non nul de $\mathbb{IK}$.

Par suite, $B_1$ est divisible par $(X - \alpha_0)$ : en écrivant $B_1 = (X - \alpha_0)B_2$ avec $B_2 \in \mathbb{K}[X]$, on obtient alors :

$$
A = B_{2} \prod_{i = 0}^{p} (X - \alpha_{i}),
$$

ce qui termine la récurrence.

### Proposition 19

- Le premier point est immédiat à partir de la définition.

- Avant de montrer le second point, fixons $B \in \mathbb{K}[X]$ et montrons que $\alpha$ est racine d'ordre au moins $p + 1$ du polynôme $(X - \alpha)^p B$ si, et seulement si, $B(\alpha) = 0$.

\* Supposons que $\alpha$ soit racine d'ordre au moins $p+1$ de $(X-\alpha)^{p}B$. On peut alors trouver un polynôme $B_{1}\in\mathbb{IK}[X]$ tel que $(X-\alpha)^{p}B=(X-\alpha)^{p+1}B_{1}$. Le polynôme $(X-\alpha)^{p}$ n'étant pas nul, en utilisant l'intégrité de $\mathbb{IK}[X]$ (corollaire 10 de la page 707), on en déduit que $(X-\alpha)B_{1}=B$ et donc $B(\alpha)=0$.

## L3 p. 1, lignes 6-22
Dans ce chapitre, K désigne le corps de base, R ou C.

Opérations dans $\mathbb{K}[X]$ et degré des polynômes

Définition : Un polynôme est une expression de la forme $P = a_{0} + a_{1}X + a_{2}X^{2} + \cdots + a_{n}X^{n}$, où n est un entier naturel, $(a_{0}, a_{1}, \ldots, a_{n}) \in \mathbb{K}^{n}$ sont les coefficients de $P$ et $X$ est l'indéterminée.

Le degré d'un polynôme non nul P est le plus grand entier k tel que $a_{k} \neq 0$. On note d°P cet entier. On convient que le polynôme nul a pour degré $-\infty$.

Notation : On note également P la fonction polynomiale associée.

Définition : Soit $P = \sum_{k=0}^{n} a_k X^k$, $Q = \sum_{k=0}^{m} b_k X^k$ deux polynômes et $\lambda \in \mathbb{K}$, on définit :

- $P + Q = \sum_{k=0}^{\max\{n,m\}} (a_k + b_k) X^k$ • $P' = \sum_{k=1}^{n} k.a_k X^{k-1} = \sum_{k=0}^{n-1} (k+1)a_{k+1} X^k$

- $\lambda \cdot P = \sum_{k=0}^{n} \lambda a_k X^k$

$$

## L3 p. 2, lignes 63-83
Théorème 16.5.— Division euclidienne —. Soit $(A, B) \in \mathbb{K}[X] \times (\mathbb{K}[X] \setminus \{0\})$.

Il existe un couple $(Q,R)\in \mathbb{K}[X]^2$, unique tel que $\left\{ \begin{array}{ll}A = B\times Q + R\\ d^{\circ}R < d^{\circ}B \end{array} \right.$

Remarque : si $B \neq 0$, alors $B \mid A$ ssi le reste de la division euclidienne de $A$ par $B$ est nul.

- Racines d'un polynôme

Définition : Soit $P \in \mathbb{K}[X]$ et $\alpha \in \mathbb{K}$. $\alpha$ est racine de $P$ si $P(\alpha) = 0$.

Théorème 16.6.— Caractérisation des racines —. Soit $P \in \mathbb{K}[X]$ et $\alpha \in \mathbb{K}$.

$\alpha$ est racine de $P$ si et seulement si $(X - \alpha)$ divise $P$

Définition : Soit $P \in \mathbb{K}[X]$, $\alpha \in \mathbb{K}$. L'ordre de multiplicité de $\alpha$ comme racine de $P$ est le plus grand entier $k \in \mathbb{N}$ tel que $(X - \alpha)^{k}$ divise $P$.

Théorème 16.7.— Caractérisation des racines multiples —. Soit $P \in \mathbb{K}[X]$, $\alpha \in \mathbb{K}$ et $k \in \mathbb{N}^{\star}$.

$\alpha$ est racine d'ordre $k$ de $P$ ssi $\left\{ \begin{array}{ll} \bullet & P(\alpha) = P'(\alpha) = \cdots = P^{(k-1)}(\alpha) = 0 \\ \bullet & P^{(k)}(\alpha) \neq 0 \end{array} \right.$

Corollaire 16.8.— Nombre de racines et degré —. Soit $P \in \mathbb{K}_n[X]$.

## L3 p. 4, lignes 187-255
- appliquer la formule pour la dérivée $p$ -ième de $P$ ;

▶ dériver terme à terme ;

- utiliser la formule de Leibniz si $P$ est présenté sous la forme d'un produit;

▶ conjecturer une expression pour la dérivée n-ième et la démontrer par récurrence.

Méthode 16.3.— Comment montrer qu'un polynôme P est nul
Vous pouvez utiliser l'une des caractérisations suivantes :

▶ les coefficients de P sont tous nuls;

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

▶ Par définition : $\alpha$ est racine de P ssi $P(\alpha)=0$.

▶ D'après la caractérisation : $\alpha$ est racine de P ssi $(X - \alpha)$ divise P.

Méthode 16.7.— Comment calculer l'ordre de multiplicité d'une racine $\alpha$ de $P$ Pour établir que $\alpha$ est racine d'ordre $k$ de $P$, vous utilisez définition ou caractérisation :

▶ s'il existe $Q \in K[X]$ tel que $P = Q \times (X - \alpha)^{k}$ et $Q(\alpha) \neq 0$ ;

▶ si $P(\alpha) = P'(\alpha) = \cdots = P^{(k-1)}(\alpha) = 0$ et $P^{(k)}(\alpha) \neq 0$.

<!-- p. 6 -->

## L4 p. 2, lignes 97-123
(i) $\deg(P \times Q) = \deg(P) + \deg(Q);$

(ii) $\deg(P+Q)\leqslant\max(\deg(P),\deg(Q))$.

<!-- p. 3 -->
### 2 Dérivation

Définition 17.4 (Fonction polynomiale).

Soit $P = \sum_{k=0}^{n} a_k X^k$ un élément de $\mathbf{K}[X]$, on appelle fonction polynomiale associée au polynôme $P$ la fonction que l'on note encore $P$ et définie par :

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

## L4 p. 6, lignes 268-316
$$

Ainsi $Q = \frac{a_{n+1}}{b_m} X^{n-m} + Q_1$ et $R = R_1 \text{ avec } \deg(R) < \deg(B) \text{ conviennent.}$

- Conclusion, d'après le principe de récurrence, la propriété $\mathcal{P}(n)$ est vraie pour tout $n \in \mathbf{N}$.

Proposition 17.6 (Division par $(X - \alpha)$ ).

Soit $\alpha\in\mathbf{K}$, le reste de la division euclidienne de $P\in\mathbf{K}[X]$ par $X-\alpha$ est $P(\alpha)$.

PREUVE. La division euclidienne de $P$ par $X-\alpha$ donne un unique $(Q,R)\in\mathbf{K}[X]^{2}$ tel que $P=(X-\alpha)Q+R$ où $R$ est une constante car $\deg(R)<\deg(X-\alpha)=1$. Ainsi $P(\alpha)=R$.

Définition 17.9 (Racine d'un polynôme).

Soient $P \in \mathbf{K}[X]$ et $\alpha \in \mathbf{K}$. On dit que $\alpha$ est une racine (ou un zéro) de $P$ si $P(\alpha) = 0$.

Proposition 17.7 (C.N.S de divisibilité par $X-\alpha$ ).

Soient $P \in \mathbf{K}[X]$ et $\alpha \in \mathbf{K}$. Les assertions suivantes sont équivalentes :

(i) $P(\alpha)=0.$

(ii) $(X - \alpha)|P$, autrement dit on peut factoriser P par $X - \alpha$.

PREUVE. D'après la proposition 17.6, la division euclidienne de $P$ par $X-\alpha$ donne $P=(X-\alpha)Q+P(\alpha)$. Ainsi $P(\alpha)=0$ équivaut à $(X-\alpha)|P$.

Proposition 17.8 (Nombre de racines d'un polynôme).

Soit P un polynôme de K[X].

(i) Si $\alpha_{1},\ldots ,\alpha_{n}$ sont $n$ racines distinctes de $P$, alors :

$$
(X - \alpha_{1}) \dots (X - \alpha_{n}) | P.
$$

(ii) Si P est de degré n, alors il admet au plus n racines distinctes. Autrement dit, si le nombre des racines distinctes de P est supérieur à son degré alors P = 0.

Remarque. En particulier, si un polynôme possède une infinité de racines distinctes, alors il est nul.

<!-- p. 7 -->
Définition 17.10 (Racine multiple).

Soient $P \in K[X]$, $\alpha \in K$ et $k \in N^{*}$.

— On dit que $\alpha$ est une racine de multiplicité $k$ (ou racine d'ordre $k$ ) de $P$ si $(X - \alpha)^{k}$ divise $P$ et $(X - \alpha)^{k+1}$ ne divise pas $P$.

## L4 p. 11, lignes 545-594
$$
{ \begin{array}{r l} {P (j)} & {= 5 \mathrm{e}^{\mathrm{i} 4 \pi} + 3 \mathrm{e}^{\mathrm{i} {\frac {8 \pi}{3}}} + \mathrm{e}^{\mathrm{i} {\frac {4 \pi}{3}}} - 2 \mathrm{e}^{\mathrm{i} {\frac {2 \pi}{3}}} - 4} \\ & {= 5 + 3 \alpha + \alpha^{2} - 2 \alpha - 4 = \alpha^{2} + \alpha + 1 = 0.} \end{array} }
$$

On en déduit d'après la propriété 17.11 page 526 que l'on a aussi $P(\overline{j}) = 0$ et donc $(X^2 + X + 1)|P$.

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

### Solution :

La fonction $t \mapsto (P(t))^2 e^{-t}$ étant continue et positive sur [0, 1], on en déduit qu'elle est nulle sur [0, 1].

Comme $e^{-t}$ ne s'annule jamais, on en déduit que P admet une infinité de racines, donc que c'est le polynôme nul.

### Méthode 4 : Savoir factoriser un polynôme de R[X] dans C[X]

Soit $P$ un polynôme de $\mathbf{R}[X]$ de degré $n$ que l'on veut factoriser dans $\mathbf{C}[X]$. Pour cela, on peut suivre la démarche suivante :

1. commencer par chercher les racines complexes de P, sachant que pour chaque racine complexe $\alpha$ trouvée, $\overline{\alpha}$ est aussi racine de P;

2. chercher la multiplicité de chacune des racines trouvées;

## L5 p. 5, lignes 218-264
<!-- p. 6 -->
### Utilité : Identification de coefficients

En calculant un polynôme de deux façons différentes, et en identifiant les coefficients, on peut en déduire des formules (souvent des égalités contenant des coefficients binomiaux. Voir § 1.3. Produits)

Remarque : Deux polynômes égaux ont le même degré.

Définition : Fonction polynomiale associée

Soit $P = \sum_{k=0}^{n} a_k X^k \in K[X]$. On définit $\widetilde{P}$ la fonction polynomiale associée à $P$ la fonction de $K$ dans $K$ telle que $\forall x \in K$, $\widetilde{P}(x) = \sum_{k=0}^{n} a_k x^k$. Dans la pratique, on écrit souvent $\widetilde{P} = P$. Pour calculer $\widetilde{P}(a)$ avec $a \in K$, on dit qu'on substitue $a$ à $X$.

Astuce : Méthode de Horner ou de Ruffini

Soit  $P = a_{n}X^{n} + a_{n-1}X^{n-1} + \ldots + a_{1}X + a_{0} = (((a_{n}X + a_{n-1})X + a_{n-2})X + \ldots)X + a_{1})X + a_{0}$.

Ainsi pour calculer  $\widetilde{P}(x_{0})$, on calcule  $(((a_{n}x_{0} + a_{n-1})x_{0} + a_{n-2})x_{0} + \ldots)x_{0} + a_{1})x_{0} + a_{0}$.

On peut présenter les calculs dans le tableau suivant :

<table><tr><td> $a_n$ </td><td> $a_{n-1}$ </td><td> $a_{n-2}$ </td><td>...</td><td> $a_1$ </td><td> $a_0$ </td></tr><tr><td> $a_n$ </td><td> $b_{n-1} = a_n x_0 + a_{n-1}$ </td><td> $b_{n-2} = b_{n-1} x_0 + a_{n-2}$ </td><td>...</td><td> $b_1 = b_2 x_0 + a_1$ </td><td> $b_1 x_0 + a_0$ </td></tr></table>

Méthode de Horner

Soit $n \in \mathbb{N}^*$. On écrit le polynôme $P$ de degré $n$ dans l'ordre des puissances décroissantes.

Soit $x_0 \in K$. Pour calculer $\widetilde{P}(x_0)$, on dresse un tableau de 3 lignes :

- Dans la $1^{\text{ère}}$ ligne : on écrit les $n+1$ coefficients des termes.

- Dans la $2^{\text{ème}}$ ligne : on écrit le coefficient dominant dans la $1^{\text{ère}}$ colonne.

- puis le coefficient de la $3^{\text{ème}}$ ligne de la colonne précédente multiplié par $x_0$.

- Dans la $3^{\text{ème}}$ ligne : on calcule la somme des cellules des lignes 1 et 2.

Alors $\widetilde{P}(x_0)$ est le dernier nombre de la $3^{\text{ème}}$ ligne.

<table><tr><td>an</td><td>an-1</td><td>an-2</td><td>...</td><td>a1</td><td>a0</td></tr><tr><td></td><td>×x0</td><td>×x0</td><td>... ×x0</td><td>×x0</td><td></td></tr><tr><td>an</td><td>+</td><td>+</td><td>...</td><td>+</td><td>+ = P(x0)</td></tr></table>

### 1. 2. Combinaison linéaire

1. 2. 1. Somme

Definition : Somme de deux polynômes

Soit  $P = \sum_{k=0}^{n} a_k X^k$  et  $Q = \sum_{k=0}^{n} b_k X^k$  deux polynômes de  $K_n[X]$.

## L5 p. 8, lignes 443-460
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

## L5 p. 9, lignes 494-549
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

Ainsi pour calculer $Q = q_{n-1}X^{n-1} + q_{n-2}X^{n-2} + \ldots + q_{1}X + q_{0}$, on identifie les coefficients de même degré dans les deux membres.

$$
a_{n} X^{n} + a_{n - 1} X^{n - 1} + \dots + a_{1} X + a_{0} = (X - x_{0}) \left(q_{n - 1} X^{n - 1} + q_{n - 2} X^{n - 2} + \dots + q_{1} X + q_{0}\right) + \widetilde {P} (x_{0}).
$$

$$
a_{n} X^{n} + a_{n - 1} X^{n - 1} + \dots + a_{1} X + a_{0} = q_{n - 1} X^{n} + (q_{n - 2} - x_{0} q_{n - 1}) X^{n - 1} + \dots + (q_{0} - x_{0} q_{1}) X + \widetilde {P} (x_{0}) - q_{0} x_{0}.
$$

<!-- p. 10 -->
Par identification : $q_{n - 1} = a_n$ ce qui donne $q_{n - 1} = a_n$ $\cdots$ $q_{k - 1} - q_kx_0 = a_k$ pour $0 < k < n$ $q_{k - 1} = a_k + q_kx_0$ $\cdots$ $\widetilde{P}(x_0) - q_0x_0 = a_0.$ $\widetilde{P}(x_0) = a_0 + q_0x_0$

Ainsi les n valeurs de la suite $(q_{k})_{0\leq k\leq n-1}$ sont les n valeurs calculées par l'algorithme de Horner.

<table><tr><td>Coefficients de  $P$ </td><td> $a_n$ </td><td> $a_{n-1}$ </td><td>...</td><td> $a_2$ </td><td> $a_1$ </td><td> $a_0$ </td></tr><tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>Coefficients de  $Q$ </td><td> $q_{n-1}$ </td><td> $q_{n-2} = a_{n-1} + q_{n-1}x_0$ </td><td>...</td><td> $q_1 = a_2 + q_2x_0$ </td><td> $q_0 = a_1 + q_1x_0$ </td><td>Reste $\widetilde{P}(x_0) = a_0 + q_0x_0$ </td></tr></table>

La flèche  $\rightarrow$  signifie  $\times x_{0}$.

Méthode

Pour démontrer qu'un polynôme $A$ est divisible par un polynôme $B$, on peut effectuer la division euclidienne de $A$ par $B$ et montrer que le reste est nul.

### 3. Polynôme dérivé

On ne peut pas utiliser la notion de dérivée usuelle pour les polynômes formels car elle nécessite d'utiliser des propriétés de R, en particulier des calculs de limite. On va alors donner une définition de la dérivée formelle d'un polynôme. Celle-ci s'obtient en dérivant terme à terme. On reconnaît bien sûr la dérivée de la fonction polynôme correspondante de R dans R.

## L5 p. 11, lignes 640-705
Théorème : Formule de Leibniz

Soit  $n \in N$  et  $(P, Q) \in K[X]^{2}$, alors  $(PQ)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} P^{(k)} Q^{(n-k)}$.

### 4. Racines d'un polynôme

4. 1. Racine d'un polynôme

Définition : Racine d'un polynôme

Soit  $P \in K[X]$  et  $\alpha \in K$.

On dit que  $\alpha$  est une racine de P si  $\widetilde{P}(\alpha) = 0$.

Théorème : Factorisation d'un polynôme

Soit  $P \in K[X]$  et  $\alpha \in K$.

$\alpha$  est racine de  $P \mathbf{ssi}(X - \alpha)$  divise P.

$ie \mathbf{ssi} \exists Q \in K[X], P = (X - \alpha)Q.$

Autrement dit, si $-1$, 1 et 2 sont racines de $P$, alors il existe un polynôme $Q \in K[X]$ tel que $P = (X + 1)(X - 1)(X - 2)Q$. De plus $\deg(Q) = \deg(P) - 3$.

Et réciproquement, si $X(X + 3)(X - 4)$ | $P$, alors 0, -3 et 4 sont des racines de $P$.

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

Le nombre de racines d'un polynôme ne peut excéder son degré.

```txt
Conséquence
Si deg(P) ≤ n et P admet au moins n + 1 racines distinctes, alors P = 0.
```

Attention ! Cette propriété n'a l'air de rien, mais elle peut être très utile dans des exercices un peu théoriques, voire des démonstrations de théorèmes.

Elle exprime le fait que : si on a un polynôme P de degré n et qu'on trouve $n + 1$ racines (ou davantage), alors P est le polynôme nul.

Ainsi, par exemple, si $P$ est un polynôme tel que $\deg(P) \leq 4$ et si $P$ admet pour racines $0, -1, 6, 7$ et 12. Alors on peut conclure que $P = 0$.

### 4.2. Racines multiples

Definition : Racine multiple

Soit  $P \in K[X]$,  $\alpha \in K$  et  $p \in N^{*}$.

- On dit que  $\alpha$  est racine d'ordre au moins p de P si  $(X - \alpha)^{p}$  divise P.
