# Dossier de la partie I

## Plan

I. Ensemble des polynômes à une indéterminée
  A. Polynômes et opérations
    1. Polynômes, coefficients, égalité
    2. Somme, produit et multiplication par un scalaire
    3. Règles de calcul
    4. Construction de l'ensemble des polynômes
  B. Degré d'un polynôme
    1. Degré et coefficient dominant
    2. Degré d'une somme et d'un produit
    3. Polynômes de degré au plus n
    4. Intégrité
    5. Valuation
  C. Composition et conjugaison
    1. Composée de deux polynômes
    2. Polynôme conjugué
II. Divisibilité et division euclidienne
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
| I | valuation | $\operatornameR49(P)$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | I | R54 | contradiction : L5 donne deg(P∘Q) = deg P × deg Q pour P et Q non nuls. Faux si Q est constant : P = X-1 et Q = 1 donnent P∘Q = 0. Garder L1 : Q non constant |
| D1 | toutes | - | définir un polynôme comme expression a_0+a_1X+…+a_nX^n ; la construction par les suites reste au I.A.4 seulement |
| D2 | toutes | - | deg(0) = -∞, avec -∞ + n = -∞ ; le polynôme nul n'a ni coefficient dominant ni ordre de multiplicité |

## Programme officiel (pour latex/attendus.tex)

## Programme PTSI (lignes 1310-1374)

```
Polynômes
L’objectif de cette section est d’étudier les propriétés de base des polynômes et de les exploiter pour la résolution de
problèmes portant sur les équations algébriques et les fonctions numériques.
 On présente la décomposition en éléments simples des fonctions rationnelles, uniquement dans des situations simples.
L’objectif est de présenter aux étudiants un outil qui leur permette de mener à bien des calculs d’intégration, de dérivation,
de somme, etc.
Le programme se limite aux polynômes à coefficients dans K où K désigne R ou C.

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Ensemble des polynômes à une indéterminée

Ensemble K[X ].                                                    La construction de K[X ] est hors programme.
Combinaison linéaire et produit de polynômes, formule
du binôme.
Degré, coefficient dominant, polynôme unitaire.                    Ensemble Kn [X ] des polynômes de degré au plus n.
Degré d’une somme, d’un produit.                                   Le produit de deux polynômes non nuls est non nul.
Composition.

b) Divisibilité et division euclidienne

Divisibilité dans K[X ], diviseurs, multiples.
Théorème de la division euclidienne.                               Algorithme de la division euclidienne.

c) Fonctions polynomiales et racines

Fonction polynomiale associée à un polynôme. Racine                Lien avec l’introduction aux équations algébriques de la
(ou zéro) d’un polynôme, caractérisation en termes de              section « Nombres complexes ».
divisibilité.                                                      Méthode de Horner pour l’évaluation polynomiale.
Le nombre de racines d’un polynôme non nul est majoré              Détermination d’un polynôme par la fonction polyno-
par son degré.                                                     miale associée.
Multiplicité d’une racine.
Polynôme scindé.
Expressions de la somme et du produit des racines d’un             Les fonctions symétriques élémentaires sont hors pro-
polynôme scindé en fonction de ses coefficients.                   gramme.




C ONTENUS                                                C APACITÉS & C OMMENTAIRES
d) Dérivation

Dérivée formelle d’un polynôme.                                    Pour K = R, lien avec la dérivée de la fonction polyno-
                                                                   miale associée.
Opérations sur les polynômes dérivés : combinaison li-
néaire, produit. Formule de Leibniz.
Formule de Taylor polynomiale.
Caractérisation de la multiplicité d’une racine par les
polynômes dérivés successifs.

e) Polynômes irréductibles de C[X ] et R[X ]

Théorème de d’Alembert-Gauss.                                      La démonstration est hors programme.
Polynômes irréductibles de C[X ]. Théorème de décom-               Factorisation de X n ° 1 dans C[X ].
position en facteurs irréductibles dans C[X ].
Polynômes irréductibles de R[X ]. Théorème de décom-               Deux racines complexes conjuguées d’un polynôme
position en facteurs irréductibles dans R[X ].                     de R[X ] ont même multiplicité.

f ) Décomposition en éléments simples de certaines fonctions rationnelles

Expression de la décomposition en éléments simples                 La démonstration est hors programme.
sur C et R des fonctions rationnelles à pôles simples.             Dans le cas où le dénominateur possède une racine mul-
```

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-650 | K est R ou C |
| L1:l224-228 | K = C |
| L2:l30-1830 | K est R ou C |
| L3:l1-516 | K est R ou C |
| L4:l1-692 | K est R ou C |
| L5:l149-873 | K est R ou C |

## Énoncés des autres parties (pour les renvois)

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
R253 Polynôme annulateur : polynômes en A et inversibilité
R262 Toute fonction de F_p dans F_p est polynomiale

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | Polynôme formel, distinct de la fonction polynomiale | remarque | L1:l10-14,L2:l40-42,L5:l155-157 | I.A.1 | mixte |
| R2 | Polynôme à une indéterminée, coefficients, ensemble K[X] | définition | L2:l34-38,L2:l138-140,l155,L3:l10,L4:l10-22,L5:l159-165,L5:l183-189 | I.A.1 | mixte |
| R3 | Écriture d'un polynôme par une somme jusqu'à +∞ | remarque | L2:l146 | I.A.1 | garder L2 |
| R4 | Égalité de deux polynômes et identification des coefficients | propriété | L1:l32,L2:l55,L4:l24,L5:l211-217,L5:l220-222 | I.A.1 | mixte |
| R5 | L'indéterminée X n'est pas un nombre | mise en garde | L1:l59,L1:l150-154,L4:l34 | I.A.1 | mixte |
| R6 | Polynôme nul, polynômes constants, inclusion de K dans K[X] | définition | L1:l34,L2:l157-159,L2:l161-169,L4:l26,l36,L5:l177,l197 | I.A.1 | mixte |
| R7 | Monôme, binôme, trinôme | définition | L2:l142,L4:l47,L5:l146 | I.A.1 | mixte |
| R8 | Inclusion de R[X] dans C[X] | remarque | L2:l171-173,L4:l39 | I.A.1 | mixte |
| R9 | Noms des degrés et du nombre d'indéterminées | remarque | L5:l142-145,l157 | I.A.1 | garder L5 |
| R10 | Somme de deux polynômes | définition | L1:l16-22,L3:l16-18,L4:l53-62,L5:l260-270 | I.A.2 | mixte |
| R11 | Produit d'un polynôme par un scalaire | définition | L3:l20,L4:l64-68,L5:l297-303 | I.A.2 | mixte |
| R12 | Produit de deux polynômes | définition | L3:l22-24,L4:l70-74,L5:l329-339,L5:l289-291,L1:l16-22 | I.A.2 | mixte |
| R13 | Coefficients complétés par des zéros dans les opérations | remarque | L4:l82 | I.A.2 | garder L4 |
| R14 | Somme et produit écrits avec des sommes jusqu'à +∞ | exemple | L2:l149-153 | I.A.2 | garder L2 |
| R15 | Combinaison linéaire de deux polynômes | définition | L5:l293-295 | I.A.2 | garder L5 |
| R16 | K[X] est un espace vectoriel | propriété | L5:l311-316 | I.A.2 | à compléter : vérification rapide des axiomes par les coefficients |
| R17 | Règles de calcul de l'addition : commutativité, associativité, neutre, opposé | proposition | L2:l75-91,L2:l104-108,L4:l84-88,L5:l272-286 | I.A.3 | à compléter : vérification sur les coefficients |
| R18 | Anneau commutatif K[X] : règles de calcul du produit | théorème + preuve | L1:l57,L1:l61-81,L2:l75-91,L2:l96-102,L2:l104-108,L3:l174-176,L4:l84-92,L5:l341-353 | I.A.3 | mixte |
| R19 | Puissances d'un polynôme | définition | L2:l110-112 | I.A.3 | garder L2 |
| R20 | Formule du binôme | proposition + preuve | L2:l114-122,L5:l355-361 | I.A.3 | à compléter : preuve par récurrence sur n |
| R21 | Identités remarquables | propriété | L5:l355-357 | I.A.3 | garder L5 |
| R22 | Formule de Bernoulli pour P^n - Q^n | propriété | L5:l359,l363 | I.A.3 | à compléter : preuve par télescopage, cas des polynômes nuls |
| R23 | Formule de Vandermonde par identification de coefficients | exemple | L1:l91-95,L1:l97-102 | I.A.3 | garder L1 |
| R24 | Construction : polynôme comme suite presque nulle | définition | L1:l26-30,l34,L2:l45-57,L5:l181 | I.A.4 | HP PT/PTSI |
| R25 | Construction : somme, produit, multiplication par un scalaire de suites presque nulles | proposition + preuve | L2:l59-73,L2:l1398-1412 | I.A.4 | HP PT/PTSI |
| R26 | Construction : stabilité par différence et par produit, sous-groupe des suites | preuve | L1:l53-55 | I.A.4 | autre preuve de R25 ; HP PT/PTSI |
| R27 | Construction : X comme suite et écriture polynomiale unique | proposition + preuve | L1:l83-87,L1:l89,L2:l124-136,L2:l144 | I.A.4 | HP PT/PTSI |
| R28 | Degré d'un polynôme, degré du polynôme nul | définition | L1:l38-42,L2:l175-187,L3:l12,L4:l28-30,L5:l167,l175 | I.B.1 | mixte |
| R29 | Coefficient dominant, polynôme unitaire | définition | L1:l44,L2:l200-208,L4:l28,l43-45,L5:l171-173 | I.B.1 | mixte |
| R30 | Le polynôme nul n'a pas de coefficient dominant | mise en garde | L1:l49,L2:l210,L5:l175 | I.B.1 | mixte |
| R31 | Degré et coefficient dominant de 7X^3+2X^2-X+5 | exemple | L1:l51 | I.B.1 | garder L1 |
| R32 | Polynômes de degré 0 : constantes non nulles | remarque | L2:l192-196,L4:l36 | I.B.1 | mixte |
| R33 | Écrire une somme jusqu'à n donne un degré au plus n | mise en garde | L2:l198,L5:l199-203,L5:l205-209 | I.B.1 | mixte |
| R34 | Normaliser un polynôme | définition | L5:l305-309 | I.B.1 | garder L5 |
| R35 | Deux polynômes égaux ont le même degré | remarque | L5:l224 | I.B.1 | garder L5 |
| R36 | Degré d'une somme, cas d'égalité | théorème + preuve | L1:l104-108,L1:l112-114,L2:l212-218,L2:l222-226,L2:l1414-1432,L3:l26-28,L4:l94-96,l100,L5:l318-325 | I.B.2 | mixte |
| R37 | Degré d'un produit | théorème + preuve | L1:l110,L1:l112,l116-118,L2:l220-222,L2:l228,L2:l1434-1452,L3:l30,L4:l98,L5:l370-376 | I.B.2 | mixte |
| R38 | Degré de λP | propriété | L1:l110,L2:l256-258,L3:l28 | I.B.2 | mixte |
| R39 | Somme de deux polynômes de même degré : chute possible | mise en garde | L2:l232-233 | I.B.2 | garder L2 |
| R40 | Degré d'un produit de plusieurs polynômes | remarque | L2:l230 | I.B.2 | garder L2 |
| R41 | Déterminer le degré d'un polynôme | méthode | L2:l260-266,L3:l178-182 | I.B.2 | mixte |
| R42 | Ensemble K_n[X] des polynômes de degré au plus n | définition | L1:l46,L2:l236,L4:l49-51,L5:l169 | I.B.3 | mixte |
| R43 | K_0[X] est l'ensemble des polynômes constants | remarque | L2:l238,L5:l197 | I.B.3 | mixte |
| R44 | Inclusions entre les K_n[X] | propriété | L5:l191-195 | I.B.3 | garder L5 |
| R45 | Stabilité de K_n[X] par combinaison linéaire, sous-espace vectoriel | proposition + preuve | L2:l240-248,L2:l250-254 | I.B.3 | garder L2 |
| R46 | Intégrité de K[X] : produit de facteurs nul | théorème + preuve | L1:l120-124,L2:l268-286,L5:l378-387 | I.B.4 | mixte |
| R47 | Fonctions de R dans R et matrices carrées : pas d'intégrité | exemple | L1:l126,L5:l389-395 | I.B.4 | mixte |
| R48 | Simplification par un polynôme non nul | corollaire + preuve | L2:l288-296 | I.B.4 | garder L2 |
| R49 | Valuation d'un polynôme | définition | L5:l179 | I.B.5 | garder L5 |
| R50 | Valuation d'une somme et d'un produit | propriété | L5:l327,L5:l366-368 | I.B.5 | à compléter : preuve sur les coefficients |
| R51 | Composée de deux polynômes | définition | L1:l159-161,L2:l350-360,L4:l76-80,L5:l397-407 | I.C.1 | mixte |
| R52 | Composée : somme finie, notation A(X) | remarque | L2:l362-370 | I.C.1 | garder L2 |
| R53 | Composée d'une combinaison linéaire et d'un produit | propriété | L2:l372-376 | I.C.1 | à compléter : preuve par les coefficients |
| R54 | Degré d'une composée | proposition + preuve | L1:l163,L1:l167-173,L5:l409-413 | I.C.1 | contradiction C1 ; garder L1 |
| R55 | Ne pas confondre composée P(X+1) et produit par X+1 | mise en garde | L5:l415-419 | I.C.1 | garder L5 |
| R56 | Polynôme conjugué et opérations | définition + théorème | L1:l224-228 | I.C.2 | à compléter : preuve par les coefficients |

# Extraits des sources

## L1 p. 1, lignes 2-134
## POLYNÔMES ET RACINES

Dans ce chapitre, K est l'un des corps R ou C, sauf dans la dernière partie où une généralisation au cas des corps finis $F_{p}$ est abordée.

### 1 CONSTRUCTION DES ANNEAUX DE POLYNÔMES

Jusqu'ici, vous n'avez jamais distingué les polynômes des fonctions polynomiales, et pourtant nous allons faire en sorte que les polynômes ne soient plus des fonctions.

La fonction polynomiale $x \stackrel{P}{\longmapsto} 3x^{2} + 4x + 1$ est définie de R dans R, mais de nouvelles formes d'objets $P(x)$ apparaîtront dans les prochains mois dans lesquels x est autre chose qu'un nombre. Par exemple, pour tout $M \in \mathcal{M}_{n}(\mathbb{R})$, on aura envie et besoin de noter $P(M)$ la matrice $3M^{2} + 4M + I_{n}$. Plus généralement, dans tout anneau A dans lequel on sait multiplier par un réel, l'objet $3a^{2} + 4a + 1_{A}$ mérite d'être noté $P(a)$ pour tout $a \in A$. Le polynôme P gagnerait ainsi à être défini comme une recette de calcul dont les ingrédients sont les coefficients 1, 4 et 3 plutôt que comme une fonction.

Quand on est habitué aux fonctions polynomiales, on a l'impression qu'en connaissant la fonction $x \longmapsto 3x^{2} + 4x + 1$, on connaît ses coefficients, mais c'est l'inverse qui est vrai. Si vous connaissez 1, 4 et 3, vous pouvez calculer $3x^{2} + 4x + 1$ pour tout $x \in R$, mais si on vous donne la fonction à proprement parler et non pas son expression, vous savez juste quel réel elle associe à tout x. Cela ne vous donne en aucun cas l'expression de la fonction et ses coefficients. Bref, renonçons aux fonctions et tâchons de créer un objet polynôme ouvert sur l'extérieur dont les coefficients seront l'essentiel.

Bien sûr, nos polynômes ne seront intéressants que si nous pouvons les additionner et les multiplier. Nous donnerons bientôt un sens rigoureux aux calculs suivants, qui relèvent seulement du désir pour l'instant. Étant donnés deux polynômes $P = a_{n}X^{n} + \ldots + a_{1}X + a_{0}$ et $Q = b_{n}X^{n} + \ldots + b_{1}X + b_{0}$ de degré au plus n, voilà ce que nous voulons pouvoir écrire :

$$
P + Q = \sum_{k = 0}^{n} (a_{k} + b_{k}) X^{k} \qquad \text {et} \qquad P \times Q = \sum_{k = 0}^{2 n} \bigl (a_{0} b_{k} + \ldots + a_{k} b_{0} \bigr) X^{k} = \sum_{k = 0}^{2 n} \left(\sum_{i = 0}^{k} a_{i} b_{k - i}\right) X^{k},
$$

où les termes ont été regroupés par degré. Y a plus qu'à forcer le destin.

### 1.1 DÉFINITION DE L'ANNEAU K[X]

Définition (Polynôme à une indéterminée à coefficients dans $\mathbb{K}$ ) On appelle polynôme (à une indéterminée) à coefficients dans $\mathbb{K}$ toute suite presque nulle d'éléments de $\mathbb{K}$, i.e. toute suite $(a_k)_{k\in \mathbb{N}}$ d'éléments de $\mathbb{K}$ dont les éléments sont nuls à partir d'un certain rang. Pour tout $k\in \mathbb{N}$, le coefficient $a_{k}$ est appelé le coefficient de degré $k$ du polynôme.

On note généralement $X$ l'indéterminée $X = (0,1,0,0,\ldots)$ et $\mathbb{K}[X]$ l'ensemble des polynômes à coefficients dans $\mathbb{K}$, mais parfois on préférera les noter $T$ et $\mathbb{K}[T]$, etc.

Identification des coefficients : Deux polynômes sont égaux si et seulement si leurs coefficients sont égaux.

Avec cette définition, un polynôme est une suite $(a_{0}, a_{1}, \ldots, a_{n}, 0, 0, \ldots)$ à coefficients dans K que nous noterons bientôt $a_{n}X^{n} + \ldots + a_{1}X + a_{0}$. Gardez cet objectif en tête, il vous aidera à comprendre les prochaines définitions. Pour tout $\lambda \in K$, notons au moins dès à présent $\lambda$ le polynôme constant $(\lambda, 0, 0, \ldots)$. En particulier, le polynôme 0 est appelé le polynôme nul.

Le principe d'identification des coefficients est une trivialité maintenant que les polynômes sont des suites. Au lycée, on vous a énoncé un principe plus délicat d'identification des coefficients propre aux fonctions polynomiales, plus délicat car la connaissance d'une fonction polynomiale n'équivaut pas à la connaissance de son expression, i.e. de ses coefficients. Nous prouverons ce résultat plus loin.

Définition (Degré d'un polynôme, coefficient dominant, polynôme unitaire)

- Degré du polynôme nul : On convient que $\deg(0) = -\infty$.

- Degré d'un polynôme non nul : Soit $P = (a_k)_{k \in \mathbb{N}} \in \mathbb{K}[X]$ un polynôme non nul. Le plus grand indice $k$ pour lequel $a_k \neq 0$ est appelé le degré de $P$ et noté deg( $P$ ).

Le coefficient de degré $\deg(P)$ de P est appelé son coefficient dominant. S'il est égal à 1, on dit que P est unitaire.

Pour tout $n \in \mathbb{N}$, l'ensemble des polynômes de degré AU PLUS $n$ de $\mathbb{K}[X]$ est noté $\mathbb{K}_n[X]$.

<!-- p. 2 -->
Attention, le polynôme nul n'a pas de coefficient dominant. Quand on veut utiliser le coefficient dominant d'un polynôme P dans un raisonnement, il faut supposer P non nul.

Exemple $7X^{3} + 2X^{2} - X + 5$ a pour degré 3 et coefficient dominant 7, tandis que $X^{2} + 3X - 1$ est unitaire.

Il est facile à présent de définir une loi d'addition sur $\mathbb{K}[X]$. L'ensemble $\mathbb{K}^{\mathbb{N}}$ des suites à valeurs dans $\mathbb{K}$ est un groupe pour la loi héritée de $\mathbb{K}$ définie par la relation $(u_k)_{k\in \mathbb{N}} + (v_k)_{k\in \mathbb{N}} = (u_k + v_k)_{k\in \mathbb{N}}$ pour tous $(u_k)_{k\in \mathbb{N}}, (v_k)_{k\in \mathbb{N}} \in \mathbb{K}^{\mathbb{N}}$. Montrons que $\mathbb{K}[X]$ en est un sous-groupe. Or déjà, $0 = (0)_{n\in \mathbb{N}} \in \mathbb{K}[X]$. Pour la stabilité par différence, soient $P = (a_k)_{k\in \mathbb{N}}, Q = (b_k)_{k\in \mathbb{N}} \in \mathbb{K}[X]$. Ainsi, $a_k = b_k = 0$ à partir d'un certain rang $N$, donc $a_k - b_k = 0$ pour tout $k \geqslant N$, donc $P - Q \in \mathbb{K}[X]$.

Pour tous $P = (a_k)_{k \in \mathbb{N}}, Q = (b_k)_{k \in \mathbb{N}} \in \mathbb{K}[X]$, posons maintenant $P \times Q = \left( \sum_{i=0}^{k} a_i b_{k-i} \right)_{k \in \mathbb{N}} = (a_0 b_k + \ldots + a_k b_0)_{k \in \mathbb{N}}$. S'agit-il bien d'un polynôme? Autrement dit, la famille $P \times Q$ est-elle bien presque nulle? Eh bien oui, car si on note $N$ un rang à partir duquel $a_k = b_k = 0$, alors pour tout $k \geqslant 2N: \sum_{i=0}^{k} a_i b_{k-i} = \sum_{i=0}^{N-1} a_i \underbrace{b_{k-i}}_{= 0\text{ car }} + \sum_{i=N}^{k} \underbrace{a_i}_{= 0} b_{k-i} = 0$.

Théorème (Anneau $\mathbb{K}[X]$ et notation polynomiale) Le triplet $(\mathbb{K}[X], +, \times)$ est un anneau commutatif d'éléments neutres additif le polynôme nul 0 et multiplicatif le polynôme constant 1. Pour tout $P = (a_k)_{k \in \mathbb{N}} \in \mathbb{K}[X]$ : $P = \sum_{k=0}^{+\infty} a_k X^k$, écriture unique dans laquelle la somme est faussement infinie car $P$ est une suite presque nulle. En outre, pour tout $\lambda \in \mathbb{K}$ : $\lambda P = \sum_{k=0}^{+\infty} \lambda a_k X^k$.

✗ Attention ! (X N'EST PAS UN NOMBRE!) Ôtez-vous une fois pour toutes cette idée de la tête.

Démonstration Fixons une fois pour toutes $P = (a_k)_{k \in \mathbb{N}}, Q = (b_k)_{k \in \mathbb{N}}, R = (c_k)_{k \in \mathbb{N}} \in \mathbb{K}[X]$.

- Commutativité de $\times$ : Pour tout $k \in \mathbb{N}$ : $\sum_{i=0}^{k} a_i b_{k-i} \overset{j=k-i}{=} \sum_{j=0}^{k} b_j a_{k-j}$, donc $PQ = QP$.

- Multiplication par un scalaire et élément neutre pour × : Soit $\lambda \in K$. Pour tout $k \in N$, le coefficient de degré k de $\lambda \times P = (\lambda, 0, 0, \ldots) \times (a_k)_{k \in \mathbb{N}}$ vaut $\lambda a_k + 0.a_{k-1} + \ldots + 0.a_0 = \lambda a_k$, donc $\lambda P = (\lambda a_k)_{k \in \mathbb{N}}$. En particulier, $1 \times P = P \times 1 = P$.

- Associativité de $\times$ : Pour tout $k \in \mathbb{N}$, le coefficient de degré $k$ de $(PQ)R$ vaut :

$$
\sum_{i = 0}^{k} \left(\sum_{j = 0}^{i} a_{j} b_{i - j}\right) c_{k - i} = \sum_{0 \leqslant j \leqslant i \leqslant k} a_{j} b_{i - j} c_{k - i} = \sum_{j = 0}^{k} a_{j} \left(\sum_{i = j}^{k} b_{i - j} c_{k - i}\right) \stackrel {{l = i - j}} {{=}} \sum_{j = 0}^{k} a_{j} \left(\sum_{l = 0}^{k - j} b_{l} c_{(k - j) - l}\right),
$$

donc est égal au coefficient de degré k de P(QR). Par conséquent, $(PQ)R = P(QR)$.

- Distributivité de $\times$ sur + : Pour tout $k \in \mathbb{N}$, le coefficient de degré $k$ de $P(Q + R)$ vaut :

$$
\sum_{i = 0}^{k} a_{i} (b_{k - i} + c_{k - i}) = \sum_{i = 0}^{k} a_{i} b_{k - i} + \sum_{i = 0}^{k} a_{i} c_{k - i},
$$

donc est égal au coefficient de degré k de $(PQ)+(PR)$. Par conséquent, $P(Q+R)=(PQ)+(PR)$.

- Notation polynomiale : Sachant que $X = (0,1,0,0,\ldots)$, il n'est pas dur de montrer par récurrence que $X^{k} = (0,\ldots,0,1,0,0,\ldots)$ pour tout $k \in \mathbb{N}$, où le 1 apparaît au degré $k$. Ainsi, pour tout $P = (a_{k})_{k \in \mathbb{N}} \in \mathbb{K}[X]$ :

$$
P = \sum_{k = 0}^{+ \infty} (0, \ldots , 0, a_{k}, 0, 0, \ldots) = \sum_{k = 0}^{+ \infty} (a_{k}, 0, 0, \ldots) \times (0, \ldots , 0, 1, 0, 0, \ldots) = \sum_{k = 0}^{+ \infty} a_{k} X^{k}.
$$

En dépit de la construction qui précède, abstenez-vous impérativement de penser que les polynômes sont des suites presque nulles. Nous les avons construits ainsi, mais d'autres constructions sont possibles. Soyez juste convaincus que les fonctions polynomiales sont une chose et les polynômes une autre.

Exemple Pour tous $a, b, n \in \mathbb{N}$ : $\sum_{k=0}^{n} \binom{a}{k} \binom{b}{n-k} = \binom{a+b}{n}$ (formule de Vandermonde).

En particulier, $\sum_{k=0}^{n}\binom{n}{k}^{2}=\binom{2n}{n}$ pour $a=b=n$.

Nous avons déjà prouvé ces formules par double comptage au chapitre « Dénombrement ».

<!-- p. 3 -->
Démonstration  $\sum_{k=0}^{a+b}\binom{a+b}{k}X^{k}=(X+1)^{a+b}=(X+1)^{a}(X+1)^{b}=\sum_{i=0}^{a}\binom{a}{i}X^{i}\times\sum_{j=0}^{b}\binom{b}{j}X^{j}.$

Or que vaut le coefficient de degré n des deux côtés de cette identité?

Il vaut  $\binom{a+b}{n}$  à gauche et  $\sum_{i=0}^{n}\binom{a}{i}\binom{b}{n-i}$  à droite par définition du produit de deux polynômes.

Théorème (Degré d'une somme et d'un produit) Soient $P, Q \in \mathbb{K}[X]$.

(i) Degré d'une somme : $\deg(P + Q) \leqslant \max \{\deg(P), \deg(Q)\}$.

Cette inégalité est une égalité notamment quand $\deg(P) > \deg(Q)$ ou $\deg(Q) > \deg(P)$.

(ii) Degré d'un produit : $\deg(PQ) = \deg(P) + \deg(Q)$. En particulier, $\deg(\lambda P) = \deg(P)$ pour tout $\lambda \in \mathbb{K}^*$.

Démonstration Le résultat est évident si $P$ ou $Q$ est nul. Supposons-les non nuls et notons $m$ le degré de $P$ et $n$ celui de $Q$. Introduisons aussi leurs coefficients: $P = \sum_{k=0}^{+\infty} a_k X^k$, $Q = \sum_{k=0}^{+\infty} b_k X^k$ et $PQ = \sum_{k=0}^{+\infty} c_k X^k$.

(i) $a_k + b_k = 0$ pour tout $k > \max \{m, n\}$, donc $\deg(P + Q) \leqslant \max \{m, n\} = \max \{\deg(P), \deg(Q)\}$.

(ii) Pour tout $k > m + n$: $c_k = \sum_{i=0}^{k} a_i b_{k-i} = \sum_{i=0}^{m} a_i \underbrace{b_{k-i}}_{= 0} + \sum_{i=m+1}^{k} \underbrace{a_i}_{= 0} b_{k-i} = 0$, donc $\deg(PQ) \leqslant m + n$.

Inversement: $c_{m+n} = \sum_{i=0}^{m-1} a_i \overbrace{b_{m+n-i}}^{= 0} + a_m b_n + \sum_{i=m+1}^{m+n} \overbrace{a_i}^{= 0} b_{m+n-i} = a_mb_n$ avec $a_m \neq 0$ et $b_n \neq 0$, donc $c_{m+n} \neq 0$, donc $\deg(PQ) \geqslant m + n$.

Théorème (Intégrité de $\mathbb{K}[X]$ ) L'anneau $\mathbb{K}[X]$ est intègre : $\forall P, Q \in \mathbb{K}[X]$, $(PQ = 0 \implies P = 0$ ou $Q = 0)$.

**Théorème (Intégrité de $\mathbb{K}[X]$)** L'anneau $\mathbb{K}[X]$ est intègre : $\forall P,Q\in\mathbb{K}[X],\ (PQ=0\implies P=0$ ou $Q=0)$.

Démonstration Pour commencer, $\mathbb{K}[X]$ est un anneau non nul. Ensuite, pour tous $P, Q \in \mathbb{K}[X]$, si $PQ = 0$, alors $\deg(P) + \deg(Q) = \deg(PQ) = -\infty$, donc $\deg(P)$ ou $\deg(Q)$ vaut $-\infty$, donc $P$ ou $Q$ est nul.

Ce résultat serait nettement plus difficile à prouver si on travaillait avec des fonctions polynomiales et non avec des polynômes. En effet, si $P(x)Q(x)=0$ pour tout $x\in R$, alors en tout point l'une des fonctions P et Q s'annule, mais qui nous dit que l'une des deux s'annule tout le temps? Rien a priori.

### 1.2 ÉVALUATION POLYNOMIALE

Définition-théorème (Évaluation polynomiale, fonction polynomiale)

- Évaluation : On pose $P(\lambda) = \sum_{k=0}^{+\infty} a_k \lambda^k$ pour tous $P = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{K}[X]$ et $\lambda \in \mathbb{K}$.

## L1 p. 3, lignes 142-181
Également, l'application $P \longmapsto \widetilde{P}$ est un morphisme d'anneaux de $\mathbb{K}[X]$ dans l'anneau $\mathbb{K}^{\mathbb{K}}$.

Concrètement, dire que l'application $P \longmapsto P(x)$ est un morphisme d'anneaux, c'est dire qu'elle envoie le polynôme 1 sur le nombre 1, et surtout que pour tous $P, Q \in \mathbb{K}[X] : (P + Q)(x) = P(x) + Q(x)$ et $(PQ)(x) = P(x)Q(x)$.

Même chose avec l'autre morphisme : $\widetilde{P+Q}=\widetilde{P}+\widetilde{Q}$ et $\widetilde{PQ}=\widetilde{P}\widetilde{Q}$.

× Attention!

X N'EST PAS UN NOMBRE!

On ne dit pas « Posons X = 1 », mais « Évaluons en 1 ».

<!-- p. 4 -->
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

et

Définition-théorème (Dérivation) On pose  $P' = \sum_{k=0}^{+\infty} ka_k X^{k-1}$  pour tout  $P = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{K}[X]$.

Attention, on convient ici que  $0 \cdot X^{-1} = 0$  pour k = 0 — fausse apparition de  $X^{-1}$, donc.

À partir de là, on définit les polynômes dérivés successifs de P en posant  $P^{(0)} = P$  et  $P^{(n+1)} = (P^{(n)})'$  pour tout  $n \in N$.

## L1 p. 5, lignes 216-236
(iv) Cas où $\lambda = 0$ : En notant $P = \sum_{i=0}^{+\infty} a_i X^i$, dérivons $k$ fois pour tout $k \in \mathbb{N}$ : $P^{(k)} = \sum_{i=k}^{+\infty} a_i \frac{i!}{(i-k)!} X^{i-k}$, puis évaluons en $0: P^{(k)}(0) = \underbrace{a_k k!}_{i=k}$. Aussitôt, $a_k = \frac{P^{(k)}(0)}{k!}$ donc $P = \sum_{k=0}^{+\infty} \frac{P^{(k)}(0)}{k!} X^k$.

Cas général : Posons $Q = P(X + \lambda)$. Pour tout $k \in \mathbb{N}$ : $Q^{(k)} = P^{(k)}(X + \lambda)$, donc :

$$
Q = \sum_{k = 0}^{+ \infty} \frac {Q^{(k)} (0)}{k !} X^{k} = \sum_{k = 0}^{+ \infty} \frac {P^{(k)} (\lambda)}{k !} X^{k},
$$

Pour la conjugaison des polynômes, on suppose que $\mathbb{K}=\mathbb{C}$.

Définition-théorème (Conjugaison) On pose $\overline{P} = \sum_{k=0}^{+\infty} \overline{a}_k X^k$ pour tout $P = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{C}[X]$. Pour tous $P, Q \in \mathbb{C}[X]$ : $\overline{\lambda P + Q} = \overline{\lambda} \overline{P} + \overline{Q}$, $\overline{PQ} = \overline{P} \overline{Q}$ et $\overline{P \circ Q} = \overline{P} \circ \overline{Q}$.

Seuls les coefficients sont vraiment conjugués. En particulier, $\overline{X}=X$.

### 2 DIVISIBILITÉ ET DIVISION EUCLIDIENNE DANS K[X]

Si on veut une définition simple et générale, l'arithmétique est la théorie de la divisibilité dans les anneaux. La notion de divisibilité peut être définie dans n'importe quel anneau, et pas seulement dans $\mathbb{Z}$, et les anneaux sont plus ou moins semblables ou dissemblables selon les propriétés de leur relation de divisibilité. Nous nous contenterons quant à nous des anneaux $\mathbb{Z}$ et $\mathbb{K}[X]$ et verrons peu à peu qu'ils sont quasiment identiques d'un point de vue arithmétique. À quoi cela tient-il? Ces deux anneaux partagent un même théorème de la division euclidienne.

Définition-théorème (Relation de divisibilité) Soient $A, B \in \mathbb{K}[X]$. On dit que $A$ divise $B$, ce qu'on note $A \mid B$, si $B = AP$ pour un certain $P \in \mathbb{K}[X]$. On dit aussi que $A$ est un diviseur de $B$, que $B$ est divisible par $A$ ou que $B$ est un multiple de $A$.

- Relation d'ordre : La relation de divisibilité | est réflexive et transitive sur $\mathbb{K}[X]$, mais pas antisymétrique car pour tous $A, B \in \mathbb{K}[X]$ :

## L2 p. 1, lignes 26-304
VI Fonctions rationnelles : décomposition en éléments simples ..... 722
Exercices ..... 736

<!-- p. 2 -->
Dans tout ce chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

### I Ensemble des polynômes à une indéterminée

### 1 Qu'est-ce qu'un polynôme ?

Un polynôme (en l'indéterminée $X$ ) est une expression comme $1 + 3X$, $1 - 2X + X^2$ ou $1 + X + X^2 + \cdots + X^{1000}$, c'est-à-dire une expression obtenue en formant une combinaison linéaire (cf. page 751) de puissances $X^0 = 1$, $X^1 = X$, $X^2$, $X^3$, etc. de l'indéterminée $X$.

À ce titre, on peut l'écrire comme une somme $\sum_{k=0}^{+\infty} a_k X^k$, où $(a_k)_{k \in \mathbb{N}}$ est une suite d'éléments de $\mathbb{K}$ nulle à partir d'un certain rang.

La notion de polynôme est une abstraction de celle de fonction polynomiale. On verra d'ailleurs que les différentes opérations définies sur les polynômes (somme, produit, évaluation, composition, dérivation) seront des calques des opérations du même nom définies sur les fonctions. De fait, tout polynôme définira une fonction polynomiale qui – sous certaines conditions – le déterminera entièrement.

On donne ainsi plus de souplesse à la notion de fonction polynomiale. En voyant par exemple le polynôme $X^{2}-X$ comme l'instruction calculatoire « élever l'objet au carré, puis faire la différence de ce résultat et de l'objet initial », on peut l'appliquer à des nombres, des fonctions, des matrices carrées, etc. Ainsi, ce polynôme pourra aussi bien s'incarner dans la fonction numérique $x\mapsto x^{2}-x$ (de IK dans IK) que dans la fonction matricielle $A\mapsto A^{2}-A$ (de $\mathcal{M}_{n}(\mathbb{I}\mathbb{K})$ dans $\mathcal{M}_{n}(\mathbb{I}\mathbb{K})$ ) ou dans l'opérateur $f\mapsto f^{2}-f$ (de $\mathcal{C}(I,\mathbb{I}\mathbb{K})$ dans $\mathcal{C}(I,\mathbb{I}\mathbb{K})$, par exemple).

<!-- p. 3 -->
### 2 Construction de l'ensemble des polynômes

La construction de l'ensemble des polynômes, détaillée ici, est hors programme. Pour construire formellement l'ensemble des polynômes, on va « encoder » un polynôme comme $4 + 2X + X^{2}$ en ne retenant de lui que la suite (nulle à partir d'un certain rang) de ses coefficients $(4, 2, 1, 0, 0, \ldots)$.

### Définition 1

On appelle polynôme à une indéterminée à coefficients dans $\mathbb{K}$ toute suite d'éléments de $\mathbb{K}$ nulle à partir d'un certain rang.

Les éléments de la suite sont appelés les coefficients du polynôme.

Remarque Par construction, deux polynômes seront donc égaux si, et seulement s'ils ont les mêmes coefficients.

Notation On désigne par 0 le polynôme nul, c'est-à-dire le polynôme associé à la suite nulle $(0)_{k\in\mathbb{N}}$, et par 1 le polynôme associé à la suite $(1,0,0,\ldots)$.

### Proposition 1 (Somme, produit, multiplication par un scalaire)

Soit $A = (a_{k})_{k\in \mathbb{N}}$, $B = (b_{k})_{k\in \mathbb{N}}$ deux polynômes et $\lambda$ un élément de $\mathbb{K}$.

Les suites $S = (s_k)_{k \in \mathbb{N}}$, $P = (p_k)_{k \in \mathbb{N}}$ et $Q = (q_k)_{k \in \mathbb{N}}$ définies par :

$$
s_{k} = a_{k} + b_{k}; \qquad p_{k} = \sum_{i = 0}^{k} a_{i} b_{k - i} \qquad \mathrm{et} \qquad q_{k} = \lambda a_{k}
$$

sont des polynômes, notés respectivement $A + B$, $A \times B$ (ou AB) et $\lambda A$.

Démonstration page 728

Principe de démonstration. Montrer que $S$, $P$ et $Q$ sont des polynômes revient à montrer que les suites $(s_k)_{k \in \mathbb{N}}$, $(p_k)_{k \in \mathbb{N}}$ et $(q_k)_{k \in \mathbb{N}}$ sont nulles à partir d'un certain rang.

### Propriétés de calcul

Les quatre propositions suivantes s'obtiennent à partir de la définition de la somme, du produit et de la multiplication par un scalaire.

Proposition 2 (Commutativité de l'addition et du produit) \_\_\_\_

Étant donné deux polynômes A et B, on a $A + B = B + A$ et AB = BA.

### Proposition 3 (Associativité de l'addition et du produit)

Étant donné trois polynômes A, B et C, on a :

$$
(A + B) + C = A + (B + C) \quad \text { et } \quad (A B) C = A (B C).
$$

Notation Pour la somme et le produit des trois polynômes A, B et C, on notera donc simplement $A + B + C$ et ABC (et de même pour quatre ou plus).

<!-- p. 4 -->
### Chapitre 20. Polynômes

**Proposition 4 (Distributivité)**

Étant donné trois polynômes A, B et C, on a :

$$
(A + B) C = A C + B C \quad \text { et } \quad A (B + C) = A B + A C.
$$

**Proposition 5**

Pour tout polynôme $A$, on a $A + 0 = A$ et $1 \times A = A$.

Terminologie On dit que le polynôme nul est élément neutre pour l'addition, et que le polynôme constant 1 est élément neutre pour la multiplication.

Puissances d'un polynôme Si A est un polynôme et k un entier naturel, on pose $A^{k} = \underbrace{A \times \cdots \times A}_{\text{ }}$, avec la convention $A^{0} = 1$.

(sous-accolade : $k$ termes)

**Proposition 6 (Formule du binôme)**

Étant donné $A$ et $B$ deux polynômes et $n \in \mathbb{N}$, on a :

$$
(A + B)^{n} = \sum_{k = 0}^{n} {\binom {n} {k}} A^{k} B^{n - k}.
$$

Démonstration. Les propriétés de calcul vérifiées par les polynômes permettent une démonstration similaire à celle faite dans le cas réel (cf. proposition 9 de la page 112).

### Notation définitive des polynômes

En posant $X = (0,1,0,0,\ldots)$, on vérifie par récurrence que :

$$
\forall k \in \mathbb {N} \quad X^{k} = (0, 0, 0, \ldots , 0, 1, 0, \ldots).
$$

(rappelons que, par convention, on a $X^{0} = (1, 0, 0, \ldots) = 1$ ). Ainsi, si $A = (a_{k})_{k \in \mathbb{N}}$ est un polynôme, et si $n \in N$ est tel que $\forall k > n \quad a_{k} = 0$, alors on peut écrire :

$$
A = \sum_{k = 0}^{n} a_{k} X^{k}.
$$

### Terminologie

- $X$ s'appelle l'indéterminée.

- Un polynôme de la forme $\lambda X^{k}$ avec $\lambda \in \mathbb{K}^{*}$ est appelé monôme.

En pratique, on oubliera que les polynômes ont été définis comme des suites nulles à partir d'un certain rang, et l'on utilisera exclusivement cette notation.

Remarque Si A est un polynôme s'écrivant $A = \sum_{k=0}^{n} a_k X^k$, il nous arrivera d'écrire $A = \sum_{k=0}^{+\infty} a_k X^k$. Malgré son apparence, cette dernière somme est finie, car il n'y a qu'un nombre fini de coefficients $a_k$ non nuls. Cette écriture se révèle pratique lorsque l'on ne veut pas particulariser un rang à partir duquel les coefficients sont nuls.

<!-- p. 5 -->
Ex. 1. Étant donné deux polynômes A et B, écrire $A = \sum_{k=0}^{+\infty} a_k X^k$ et $B = \sum_{k=0}^{+\infty} b_k X^k$ peut se révéler pratique pour écrire leur somme et leur produit :

$$
A + B = \sum_{k = 0}^{+\infty}(a_{k} + b_{k})X^{k}\quad \text{et}\quad AB = \sum_{k = 0}^{+\infty}c_{k}X^{k}\quad \text{avec}\quad c_{k} = \sum_{j = 0}^{k}a_{j}b_{k - j} = \sum_{\substack{0\leqslant i,j\leqslant k\\ i + j = k}}a_{i}b_{j}.
$$

Notation On note $\mathbb{K}[X]$ l'ensemble des polynômes à coefficients dans $\mathbb{K}$.

### Définition 2

On appelle polynôme constant tout polynôme de la forme $\lambda X^{0}$, avec $\lambda \in \mathbb{K}$, c'est-à-dire tout polynôme dont les coefficients sont nuls à partir du rang 1.

### Inclusion de $\mathbb{K}$ dans $\mathbb{K}[X]$

Dans l'ensemble des polynômes constants, l'addition et la multiplication des polynômes ont « le même effet » que l'addition et la multiplication dans $\mathbb{K}$. On identifie alors l'élément $\lambda$ de $\mathbb{K}$ avec le polynôme constant $\lambda X^0$, ce qui permet d'écrire :

$$
\sum_{k = 0}^{n} a_{k} X^{k} = a_{0} + a_{1} X + \dots + a_{n} X^{n}.
$$

On peut alors vérifier que multiplier un polynôme P par un élément $\lambda$ de K revient à multiplier ce polynôme par le polynôme constant $\lambda$ : on a $(\lambda X^{0})P = \lambda P$.

Inclusion de $\mathbb{R}[X]$ dans $\mathbb{C}[X]$

Comme $R \subset C$, un polynôme à coefficients dans IR peut aussi être vu comme un polynôme à coefficients dans C. On a donc $\mathbb{R}[X] \subset \mathbb{C}[X]$.

### 3 Degré d'un polynôme

Soit $A = \sum_{k=0}^{+\infty} a_k X^k$ un polynôme non nul. L'ensemble $\{k \in N : a_k \neq 0\}$ est une partie non vide de IN, majorée puisque la suite $(a_k)_{k \in \mathbb{N}}$ est nulle à partir d'un certain rang; cet ensemble admet donc un plus grand élément.

### Définition 3

Soit $A = \sum_{k=0}^{+\infty} a_k X^k$ un polynôme non nul de $\mathbb{K}[X]$. On définit le degré de A, noté deg A, par :

$$
\deg A = \max \{k \in \mathbb {N}: a_{k} \neq 0 \}.
$$

Par convention, le degré du polynôme nul est $-\infty$.

<!-- p. 6 -->
### Chapitre 20. Polynômes

### Remarques

- Si $A \in \mathbb{K}[X]$ et $A \neq 0$, alors $\deg A \in \mathbb{N}$.

- Les polynômes de degré nul sont exactement les polynômes constants non nuls.

- Soit $n \in \mathbb{N}$. Un polynôme peut s'écrire $\sum_{k=0}^{n} a_k X^k$ si, et seulement s'il est de degré inférieur ou égal à $n$ ; il est alors de degré $n$ si, et seulement si, $a_n \neq 0$.

**Définition 4**

Soit $A = \sum_{k=0}^{+\infty} a_k X^k$ un polynôme non nul de $\mathbb{K}[X]$. Notons $n = \deg A$.

Le coefficient (non nul) $a_{n}$ s'appelle le coefficient dominant de $A$.

**Définition 5**

Un polynôme non nul est dit unitaire si son coefficient dominant vaut 1.

Remarque Le polynôme nul est le seul polynôme qui n'a pas de coefficient dominant. En particulier, il n'est pas unitaire.

Proposition 7

Soit A et B deux polynômes de $\mathbb{K}[X]$. On a:

- $\deg(A + B) \leqslant \max(\deg A, \deg B)$;

- de plus, si $\deg A \neq \deg B$, alors $\deg(A + B) = \max(\deg A, \deg B)$;

- $\deg(AB) = \deg A + \deg B$.

Démonstration page 728

Principe de démonstration. Distinguér d'abord le cas où $A$ ou $B$ est nul.

- Pour la somme, on pose $n = \max(\deg A, \deg B) \in \mathbb{N}$ et l'on montre que les coefficients de $A + B$ sont nuls à partir du rang $n$ ; on étudie ensuite le coefficient $a_n + b_n$ en $X^n$.

- Pour le produit, si l'on pose $n = \deg A$ et $m = \deg B$, on a déjà montré que les coefficients de $AB$ sont nuls à partir du rang $n + m + 1$. Il reste à déterminer le coefficient en $X^{n+m}$ et prouver qu'il est non nul.

Remarque La formule $\deg AB = \deg A + \deg B$ donne, par récurrence, que, pour tous polynômes $A_{1}, \ldots, A_{p}$, on a $\deg \prod_{k=1}^{p} A_{k} = \sum_{k=1}^{p} \deg A_{k}$. En particulier, si $\alpha_{1}, \ldots, \alpha_{p}$ sont des scalaires, le polynôme $\prod_{k=1}^{p} (X - \alpha_{k})$ est de degré p, comme produit de p polynômes de degré 1.

Attention Quand deux polynômes A et B sont de même degré, le degré de leur somme peut être strictement inférieur à leur degré commun, comme le montrent $A = 3X^{3} + 3X - 2$ et $B = -3X^{3} + X^{2}$, ou encore l'exemple extrême de A et -A.
Cela se produit exactement quand A et B ont des coefficients dominants opposés.

<!-- p. 7 -->
Notation Soit $n \in N$. On note $K_{n}[X]$ l'ensemble des polynômes de degré inférieur ou égal à n. On a en particulier $0 \in K_{n}[X]$, puisque $-\infty \leqslant n$.

Remarque $\mathbb{K}_{0}[X]$ est l'ensemble des polynômes constants.

**Proposition 8**

Soit $A$ et $B$ deux polynômes de $\mathbb{K}_n[X]$. On a alors :

$$
\forall (\lambda , \mu) \in \mathbb {K}^{2} \quad \lambda A + \mu B \in \mathbb {K}_{n} [ X ].
$$

Démonstration. Cela résulte immédiatement des propriétés sur les degrés.

### Remarques

- Comme il contient en outre le polynôme nul, l'ensemble $\mathbb{K}_{n}[X]$ est un sous-espace vectoriel de l'espace vectoriel $\mathbb{K}[X]$.

- Si $A \in \mathbb{K}[X]$ est de degré $n$ et $\lambda \in \mathbb{K}$, on a $\deg(\lambda A) \leqslant n$.

Plus précisément, on a $\deg(\lambda A)=n$ si $\lambda\neq0$, et $\deg(\lambda A)=-\infty$ si $\lambda=0$.

Point méthode Pour montrer qu'un polynôme P est de degré n, il peut être utile de procéder en deux temps :

- d'abord, montrer que $\deg P \leqslant n$, c'est-à-dire que $P \in \mathbb{K}_n[X]$ ;

- ensuite, montrer que le coefficient en $X^n$ de $P$ est non nul.

### Proposition 9

Le produit de deux polynômes non nuls est non nul. Autrement dit :

$$
\forall (A, B) \in \mathbb {K} [ X ]^{2} \quad A B = 0 \Rightarrow (A = 0 \text { ou } B = 0).
$$

Démonstration. La formule $\deg(AB)=\deg A+\deg B$ entraîne immédiatement :

$$
(A \neq 0 \quad \text { et } \quad B \neq 0) \Rightarrow A B \neq 0.
$$

La deuxième formulation se déduit par contraposition de la première.

Remarque Cette propriété est connue sous le nom d'intégrité de $\mathbb{K}[X]$.

**Corollaire 10**

$$
\forall (A, B, C) \in \mathbb {K} [ X ]^{3} \quad \left(A C = B C \quad \text { et } \quad C \neq 0\right) \Rightarrow A = B.
$$

Démonstration.

Il suffit d'écrire $AC = BC$ sous la forme $(A - B)C = 0$ et d'appliquer la proposition 9.

<!-- p. 8 -->
### 4 Évaluation en un point

**Définition 6**

Soit $A = \sum_{k=0}^{+\infty} a_k X^k \in \mathbb{K}[X]$ et $\alpha \in \mathbb{K}$.

## L2 p. 8, lignes 342-384
$$
A \mapsto A (\alpha)
$$

<!-- p. 9 -->
### 5 Composition

### Définition 7

Soit $A = \sum_{k=0}^{+\infty} a_k X^k$ et $P$ deux polynômes de $\mathbb{K}[X]$. On pose:

Exo 20.2

$$
A \circ P = \sum_{k = 0}^{+ \infty} a_{k} P^{k} \in \mathbb {K} [ X ].
$$

Notation Le polynôme $A \circ P$ se note également $A(P)$.

### Remarques

- La somme définissant $A \circ P$ est en fait finie. On a, en utilisant le fait que $P^0 = 1$ :

$$
\forall n \in \mathbb {N} \quad n \geqslant \deg A \implies A \circ P = \sum_{k = 0}^{n} a_{k} P^{k} = a_{0} + a_{1} P + \dots + a_{n} P^{n}.
$$

- Dans le cas particulier où $P = X$, le polynôme $A(P) = A(X)$ est donc égal à $A$, c'est pourquoi on utilise aussi bien $A$ que $A(X)$ pour désigner ce dernier polynôme.

- Comme dans la proposition 11 de la page ci-contre et avec une démonstration similaire, on a, pour $(A,B,P)\in\mathbb{IK}[X]^{3}$ et $(\lambda,\mu)\in\mathbb{IK}^{2}$ :

$$
(\lambda A + \mu B) (P) = \lambda A (P) + \mu B (P) \quad \text { et } \quad (A B) (P) = A (P) B (P).
$$

### II Divisibilité et division euclidienne

### 1 Multiples, diviseurs

### Définition 8

Soit $A$ et $B$ deux polynômes de $\mathbb{K}[X]$. On dit que $B$ divise $A$ ou que $A$ est multiple de $B$, et l'on note $B \mid A$, s'il existe $C \in \mathbb{K}[X]$ tel que $A = BC$. On dit aussi que $B$ est un diviseur de $A$ ou que $A$ est un multiple de $B$.

## L2 p. 27, lignes 1390-1460
Alors, en notant $E$ la partie entière de $x \mapsto \frac{P(x)}{Q(x)}$, il existe des réels $\lambda_{k,\ell}$, $a_{k,\ell}$ et $b_{k,\ell}$ tels que, pour tout $x \in \mathbb{R} \setminus \{\alpha_1, \ldots, \alpha_p\}$ :

$$
\frac {P (x)}{Q (x)} = E (x) + \sum_{k = 1}^{p} \sum_{\ell = 1}^{r_{k}} \frac {\lambda_{k , \ell}}{(x - \alpha_{k})^{\ell}} + \sum_{k = 1}^{q} \sum_{\ell = 1}^{s_{k}} \frac {a_{k , \ell} x + b_{k , \ell}}{R_{k} (x)^{\ell}}.
$$

<!-- p. 28 -->
## Démonstrations

Proposition 1 Les suites $A = (a_{k})_{k\in \mathbb{N}}$ et $B = (b_{k})_{k\in \mathbb{N}}$ étant nulles à partir d'un certain rang, on peut trouver $(n,m)\in \mathbb{N}^{2}$ tel que :

$$
\forall k > n \quad a_{k} = 0 \quad \text { et } \quad \forall k > m \quad b_{k} = 0.
$$

- $S$ est un polynôme, car on a: $\forall k > \max(n, m)$ $s_k = a_k + b_k = 0$.

- On prouve que $P$ est un polynôme en montrant: $\forall k > n + m$ $p_k = 0$.

Soit en effet $k > n + m$. Pour tout $i \in [[0, k]]$, puisque $i + (k - i) = k > n + m$, on a $i > n$ ou $k - i > m$ ; l'un au moins des scalaires $a_i$ et $b_{k-i}$ est donc nul, donc le produit $a_i b_{k-i}$ est nul. Tous les termes de la somme $\sum_{i=0}^{k} a_i b_{k-i}$ étant nuls, on en déduit $p_k = 0$.

- Q est un polynôme, car on a : $\forall k > n$ $q_{k} = \lambda a_{k} = 0$.

### Proposition 7

- Si $A = B = 0$, alors $A + B = 0$ et le résultat est évident car :

$$
\deg (A + B) = -\infty = \max (\deg A, \deg B).
$$

Sinon, posons $n = \max(\deg A, \deg B) \in \mathbb{N}$ ; on peut alors écrire :

$$
A = \sum_{k = 0}^{n} a_{k} X^{k} \quad \text { et } \quad B = \sum_{k = 0}^{n} b_{k} X^{k}.
$$

Cela donne $A + B = \sum_{k=0}^{n}(a_k + b_k)X^k$ et prouve que $\deg(A + B) \leqslant n$.

De plus, le coefficient en $X^{n}$ de $A + B$ est $a_{n} + b_{n}$.

Si $\deg A \neq \deg B$, alors l'un des scalaires $a_{n}$ et $b_{n}$ est nul mais pas l'autre, donc leur somme $a_{n} + b_{n}$ est non nulle; dans ce cas, $A + B$ est de degré $n = \max(\deg A, \deg B)$.

- Si A = 0 ou B = 0, alors AB = 0 et :

$$
\deg (A B) = \deg (0) = -\infty = \deg A + \deg B,
$$

car, avec l'extension des opérations arithmétiques sur $\overline{\mathbb{R}}$ (cf. page 310), on a :

$$
\forall n \in \mathbb {N} \cup \{-\infty \} \quad n + (-\infty) = -\infty + n = -\infty .
$$

Sinon, posons $n = \deg A$ et $m = \deg B$ et écrivons $A = \sum_{k=0}^{n} a_k X^k$ et $B = \sum_{k=0}^{m} b_k X^k$.

\* Les calculs faits dans la démonstration de la proposition 1 prouvent que les coefficients de $AB$ de rang strictement supérieur à $n+m$ sont nuls, ce qui donne déjà $\deg(AB) \leqslant n+m$.

\* Le coefficient de AB en $X^{n+m}$ vaut $\sum_{\substack{(i,j)\in[[0,n]]\times[[0,m]]\\ i+j=n+m}}a_{i}b_{j}$, donc est égal à $a_{n}b_{m}$ car le

seul couple $(i,j)\in[[0,n]\times[[0,m]]$ tel que $i+j=n+m$ est $(n,m)$. Il est donc non nul en tant que produit de deux éléments non nuls de IK. Ainsi, $\deg(AB)=n+m$.

Proposition 11 La première propriété est immédiate, via les règles de calcul dans $\mathbb{K}[X]$ et dans $\mathbb{K}$.

Pour le produit, si $A = \sum_{k=0}^{n} a_k X^k$ et $B = \sum_{\ell=0}^{m} b_\ell X^\ell$, alors :

$$
A B = \sum_{k = 0}^{n} \sum_{\ell = 0}^{m} a_{k} b_{\ell} X^{k + \ell}
$$

## L3 p. 1, lignes 2-38
## Résumé de cours

### Ensemble des polynômes à coefficients dans K

Dans ce chapitre, K désigne le corps de base, R ou C.

Opérations dans $\mathbb{K}[X]$ et degré des polynômes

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

## L3 p. 3, lignes 166-190
Remarque : si $F = P/Q$, sa partie entière est le quotient dans la division euclidienne de $P$ par $Q$.

<!-- p. 4 -->
## Méthodes

### Opérations et degré

### Calculs dans $\mathbb{K}[X]$

Les règles de calcul dans $\mathbb{K}[X]$ sont les mêmes que dans $\mathbb{Z}$ : commutativité et associativité des opérations, distributivité (donc mise en facteur commun, etc...), ainsi que formule du binôme de Newton et autres identités remarquables ...

Méthode 16.1.— Comment déterminer le degré d'un polynôme

▶ La proposition 16.1 permet de conclure la plupart du temps.

- Parfois, il est nécessaire de revenir à la définition. On peut alors expliciter le monôme dominant de $P$ pour en déduire son degré.

Méthode 16.2.— Comment calculer les dérivées successives d'un polynôme
Vous pouvez suivant les cas :

- appliquer la formule pour la dérivée $p$ -ième de $P$ ;

▶ dériver terme à terme ;

## L4 p. 1, lignes 2-108
## Chapitre 17

## Polynômes

## Les fondamentaux du cours

### 1 L'ensemble K[X]

Définition 17.1 (Polynôme- Degré).

On appelle polynôme à une indéterminée X et à coefficients dans K toute expression de la forme :

$$
P = a_{n} X^{n} + a_{n - 1} X^{n - 1} + \dots + a_{2} X^{2} + a_{1} X + a_{0},
$$

avec $n \in N$.

— Les $a_{i}$ sont des éléments de K appelés coefficients du polynôme.

— L'ensemble des polynômes est noté K[X].

— Deux polynômes sont égaux si leurs coefficients respectifs sont égaux.

— Lorsque tous les coefficients sont nuls on dit que P est le polynôme nul et on note P = 0.

— On appelle degré d'un polynôme $P$ non nul le plus grand entier naturel $k$ tel que $a_{k} \neq 0$ ; on le note $\deg(P)$. Le coefficient $a_{\deg(P)}$ est appelé coefficient du terme de plus haut degré (ou coefficient dominant).

Par convention, on pose $\deg(0) = -\infty$.

### Remarques.

— Le symbole X est une indéterminée, ce n'est ni une valeur ni une variable, c'est un objet mathématique à part.

— On identifie K avec l'ensemble des polynômes constants. Le degré d'un polynôme constant non nul vaut zéro.

<!-- p. 2 -->
— Tout polynôme de R[X] peut être considéré comme polynôme de C[X].

Définition 17.2 (Vocabulaire).

Soit un polynôme $P = a_{n}X^{n} + a_{n-1}X^{n-1} + \cdots + a_{2}X^{2} + a_{1}X + a_{0} \in \mathbf{K}[X]$ de degré $n \in N$.

— Si le coefficient dominant $a_{n}$ vaut 1, on dit que $P$ est un polynôme unitaire (ou normalisé).

— Les polynômes comportant un seul terme non nul (du type $a_{k}X^{k}$ ) sont appelés monômes.

Remarques.

On note $\mathbf{K}_{n}[X]=\{P\in\mathbf{K}[X];\deg(P)\leqslant n\}$.

Définition 17.3 (Opérations sur les polynômes).

Soient $P = \sum_{k=0}^{p} a_k X^k$ et $Q = \sum_{k=0}^{q} b_k X^k$ deux polynômes de K[X], avec $(p, q) \in \mathbf{N}^2$.
On définit :

— la somme de deux polynômes par :

$$
P + Q = \sum_{k = 0}^{\max (p, q)} (a_{k} + b_{k}) X^{k}.
$$

— La multiplication par un scalaire :

$$
s i \lambda \in \mathbf {K}, a l o r s \lambda \times P = \sum_{k = 0}^{p} \lambda a_{k} X^{k}.
$$

— Le produit de deux polynômes par :

$$
P \times Q = \sum_{k = 0}^{p + q} c_{k} X^{k}, a v e c c_{k} = \sum_{i = 0}^{k} a_{i} b_{k - i} = \sum_{i + j = k} a_{i} b_{j}.
$$

— La composée de deux polynômes par :

$$
P \circ Q = \sum_{k = 0}^{p} a_{k} Q^{k}.
$$

Remarque. Dans ces définitions, les polynômes sont complétés par des zéros si besoin, par exemple si p < q on pose $a_{p+1} = 0, \cdots, a_q = 0$.

Proposition 17.1 (Propriétés de l'addition et de la multiplication).

Pour $P, Q, R \in \mathbf{K}[X]$, on $a$ :

(i) $0 + P = P,\quad P + Q = Q + P,\quad (P + Q) + R = P + (Q + R);$

(ii) $1 \times P = P,\quad P \times Q = Q \times P,\quad (P \times Q) \times R = P \times (Q \times R);$

(iii) $P \times (Q + R) = P \times Q + P \times R.$

Proposition 17.2 (Degré d'une somme et d'un produit).

Soient P et Q deux polynômes de K[X] :

(i) $\deg(P \times Q) = \deg(P) + \deg(Q);$

(ii) $\deg(P+Q)\leqslant\max(\deg(P),\deg(Q))$.

<!-- p. 3 -->
### 2 Dérivation

Définition 17.4 (Fonction polynomiale).

Soit $P = \sum_{k=0}^{n} a_k X^k$ un élément de $\mathbf{K}[X]$, on appelle fonction polynomiale associée au polynôme $P$ la fonction que l'on note encore $P$ et définie par :

## L5 p. 4, lignes 134-232
- Utiliser le fait qu'on trouve une racine complexe d'un polynôme de $\mathbb{R}[X]$ pour en déduire que son conjugué est racine.

- Justifier qu'un polynôme est scindé ou non sur $\mathbb{R}$.

- Utiliser le lien entre coefficients et racines d'un polynôme du second degré.

<!-- p. 5 -->
**Vocabulaire (culture générale !)** Les noms pour les degrés : degré 0 : constant ; degré 1 : affine ; degré 2 : quadratique ; degré 3 : cubique ; degré 4 : quartique ; degré 5 : quintique ; degré 6 : sextique…

```txt
- Les noms pour le nombre d'indéterminées (l'arité) : unaire, binaire, ternaire, 4-aire, 5-aire...
- Les noms pour le nombre de termes : monôme, binôme, trinôme...
```

Dans tout ce chapitre, K désignera le corps des réels R ou celui des complexes C.

### 1. Polynôme formel

### 1. 1. L'ensemble K[X]

Le but de ce chapitre est d'approfondir et de systématiser les connaissances sur les polynômes. Jusqu'à présent, les polynômes ont été vus comme des fonctions de R dans R. Ici, nous les considérerons d'un point de vue algébrique, comme des objets mathématiques sur lesquels sont définies des opérations (addition, multiplication, division euclidienne...) On parle alors de polynômes formels.

Pour indiquer qu'il s'agit d'un polynôme formel, la variable sera noté X à la place de x et prendra le nom d'indéterminée. On peut aussi trouver des polynômes à plusieurs indéterminées. Par exemple $X^{2} + 3XYZ + 5X^{2}Y$.

- Un polynôme de l'indéterminée $X$, à coefficients dans $\mathbf{K}$ est une expression de la forme : $a_0 + a_1X + a_2X^2 + \ldots + a_nX^n$ où $n \in \mathbb{N}$ et tous les $a_i \in \mathbf{K}$.

On peut aussi noter : $\sum_{k=0}^{n} a_k X^k$.

Ce polynôme peut être noté indifféremment $P$ ou $P(X)$.

- L'ensemble des polynômes à coefficients dans $\mathbf{K}$ est noté $\mathbf{K}[X]$.

- Le degré d'un polynôme est l'indice du dernier coefficient non nul. On le note deg($P$).

- L'ensemble des polynômes à coefficients dans $\mathbf{K}$, de degré au plus $n$, est noté $\mathbf{K}_n[X]$.

- Le coefficient du terme de plus haut degré est appelé coefficient dominant.

Quand le coefficient dominant vaut 1, on dit que le polynôme est unitaire.

Par convention, le degré du polynôme nul est $-\infty$. Il n'a pas de coefficient dominant.

- Un polynôme de degré 0 est un polynôme constant.

- Le plus petit entier $k$ tel que $a_k \neq 0$ s'appelle la valuation. On note val($P$). Par convention val(0) = $+\infty$.

Remarque : En réalité un polynôme est la donnée d'une liste de scalaires de K, tous nuls à partir d'un certain rang.

Notation : Soit  $P = \sum_{k=0}^{n} a_k X^k$  un polynôme de K[X].

Alors, par définition il existe  $n \in N$  et  $(a_0; a_1; \ldots; a_n) \in K^{n+1}$, tels que  $P = a_0 + a_1 X + a_2 X^2 + \ldots + a_n X^n$.

Mais on peut aussi écrire :

$P = a_n X^n + a_{n-1} X^{n-1} + \ldots + a_2 X^2 + a_1 X + a_0.$

Conséquences immédiates

Soit  $n \in N$.

- $K_n[X] \subset K[X]$. •  $K_n[X] \subset K_{n+1}[X]$. •  $K_0[X] \subset K_n[X]$.

Remarque : L'ensemble des coefficients constants est $K_{0}[X]$. Il peut être identifié à $K$.

Remarque : • Si P est un polynôme de degré au plus n, on peut l'écrire sous la forme  $P = \sum_{k=0}^{n} a_k X^k$.

Ainsi  $P \in K_n[X] \Leftrightarrow$  il existe un  $(n+1)$ -uplet  $(a_0; a_1; \ldots; a_n) \in K^n$  tel que  $P = \sum_{k=0}^{n} a_k X^k$.

- Si P est un polynôme de degré exactement n, on peut l'écrire sous la forme  $P = \sum_{k=0}^{n} a_k X^k$  avec  $a_n \neq 0$.

Attention!

- Quand on écrit un polynôme sous la forme $\sum_{k=0}^{n} a_k X^k$, cela ne signifie pas que son degré est $n$. Mais que son degré est $\leq n$.

- En revanche, si on écrit un polynôme sous la forme $\sum_{k=0}^{n} a_k X^k$, en précisant que $a_n \neq 0$, cela signifie que son degré est $n$.

Définition : Égalité de deux polynômes

```txt
Deux polynômes sont égaux s'ils ont les mêmes coefficients.
```

Autrement écrit, $P = \sum_{k=0}^{n} a_k X^k$ et $Q = \sum_{k=0}^{n} b_k X^k$ sont égaux si $\forall k \in [0; n]$, $a_k = b_k$.

<!-- p. 6 -->
### Utilité : Identification de coefficients

En calculant un polynôme de deux façons différentes, et en identifiant les coefficients, on peut en déduire des formules (souvent des égalités contenant des coefficients binomiaux. Voir § 1.3. Produits)

Remarque : Deux polynômes égaux ont le même degré.

Définition : Fonction polynomiale associée

Soit $P = \sum_{k=0}^{n} a_k X^k \in K[X]$. On définit $\widetilde{P}$ la fonction polynomiale associée à $P$ la fonction de $K$ dans $K$ telle que $\forall x \in K$, $\widetilde{P}(x) = \sum_{k=0}^{n} a_k x^k$. Dans la pratique, on écrit souvent $\widetilde{P} = P$. Pour calculer $\widetilde{P}(a)$ avec $a \in K$, on dit qu'on substitue $a$ à $X$.

Astuce : Méthode de Horner ou de Ruffini

Soit  $P = a_{n}X^{n} + a_{n-1}X^{n-1} + \ldots + a_{1}X + a_{0} = (((a_{n}X + a_{n-1})X + a_{n-2})X + \ldots)X + a_{1})X + a_{0}$.

## L5 p. 6, lignes 252-427
- Dans la $3^{\text{ème}}$ ligne : on calcule la somme des cellules des lignes 1 et 2.

Alors $\widetilde{P}(x_0)$ est le dernier nombre de la $3^{\text{ème}}$ ligne.

<table><tr><td>an</td><td>an-1</td><td>an-2</td><td>...</td><td>a1</td><td>a0</td></tr><tr><td></td><td>×x0</td><td>×x0</td><td>... ×x0</td><td>×x0</td><td></td></tr><tr><td>an</td><td>+</td><td>+</td><td>...</td><td>+</td><td>+ = P(x0)</td></tr></table>

### 1. 2. Combinaison linéaire

1. 2. 1. Somme

Definition : Somme de deux polynômes

Soit  $P = \sum_{k=0}^{n} a_k X^k$  et  $Q = \sum_{k=0}^{n} b_k X^k$  deux polynômes de  $K_n[X]$.

On définit la somme de P et Q et on note  $P + Q$, le polynôme:  $\sum_{k=0}^{n} (a_k + b_k) X^k$.

Autrement dit, on ajoute deux polynômes comme on ajoute deux fonctions polynomiales, ou deux expressions algébriques polynomiales.

On retrouve la propriété de linéarité de la somme:  $\sum_{k=0}^{n} (a_k + b_k) X^k = \sum_{k=0}^{n} a_k X^k + \sum_{k=0}^{n} b_k X^k$.

Propriétés

- La somme est commutative.

Autrement dit, $\forall (P;Q)\in (\mathbf{K}[X])^2$, $P+Q=Q+P$.

- La somme est associative.

Autrement dit, $\forall (P;Q;R)\in (\mathbf{K}[X])^3$, $(P+Q)+R=P+(Q+R)$.

- L'élément neutre est le polynôme nul.

Autrement dit, $\forall P\in\mathbf{K}[X]$, $P+0=0+P=P$.

- L'opposé de $P=\sum_{k=0}^{n}a_{k}X^{k}$ est le polynôme noté $-P$ et égal à $\sum_{k=0}^{n}(-a_{k})X^{k}$. C'est le polynôme $Q$ tel que $P+Q=Q+P=0$.

<!-- p. 7 -->
```txt
Pratiquement, pour calculer le produit de deux polynômes, on distribue comme on a l'habitude de le faire avec des calculs de sommes.
```

On retrouve la propriété de linéarité de la somme : $\sum_{k=0}^{n} (\lambda a_k + \mu b_k) X^k = \lambda \sum_{k=0}^{n} a_k X^k + \mu \sum_{k=0}^{n} b_k X^k$.

Soit $P = \sum_{k=0}^{n} a_k X^k$ et $Q = \sum_{k=0}^{n} b_k X^k \in K_n[X]$ et $(\lambda; \mu) \in K^2$. On définit la combinaison linéaire de $P$ et $Q$, notée $\lambda P + \mu Q$ comme le polynôme: $\sum_{k=0}^{n} (\lambda a_k + \mu b_k) X^k$.

### 1. 2. 2. Produit par un scalaire

Définition : Produit d'un polynôme par un scalaire

Si  $P = \sum_{k=0}^{n} a_k X^k \in K_n[X]$  et  $\lambda \in K$. On définit le produit noté  $\lambda P$  comme le polynôme :  $\sum_{k=0}^{n} \lambda a_k X^k$.

On retrouve la propriété de linéarité de la somme : $\sum_{k=0}^{n}\lambda a_{k}X^{k}=\lambda\sum_{k=0}^{n}a_{k}X^{k}$.

### Définition

```txt
Normaliser un polynôme, c'est le diviser par son coefficient dominant de façon à le rendre unitaire.
```

### 1. 2. 3. Combinaison linéaire

```txt
Conséquence
Le triplet (K[X], +, .) forme un K-espace vectoriel.
```

Que peut-on dire du degré d'une somme de deux polynômes ? Cela dépend bien sûr des degrés des deux polynômes.

```txt
Propriété : Degré d'une somme
Soit P et Q deux polynômes non nuls.
• deg(P + Q) ≤ max(deg(P) ; deg(Q)).
• Si deg(P) ≠ deg(Q), alors deg(P + Q) = max(deg(P) ; deg(Q)).
```

Remarque :  $\text{val}(P + Q) \geq \min(\text{val}(P) ; \text{val}(Q))$.

### 1.3. Produit

L'idée est de définir le produit de deux polynômes en adéquation avec le produit de deux sommes de réels ou complexes.

Définition : Produit de deux polynômes

Soit  $P = \sum_{k=0}^{n} a_k X^k$  et  $Q = \sum_{k=0}^{n} b_k X^k$  deux polynômes de  $K_n[X]$.

On définit le produit de P et Q et on note PQ, le polynôme:  $\sum_{k=0}^{2n} c_k X^k$  où  $\forall k \in [[0; 2n]]$,  $c_k = \sum_{i=0}^{k} a_i b_{k-i}$.

Autrement dit, on distribue les coefficients de P sur ceux de Q comme un calcul dans R.

**Propriétés**

- Le produit est commutatif.

Autrement dit, $\forall (P;Q)\in (\mathbf{K}[X])^2$, $PQ = QP$.

- Le produit est associatif.

Autrement dit, $\forall (P;Q;R)\in (\mathbf{K}[X])^3$, $(PQ)R = P(QR)$.

- L'élément neutre est le polynôme constant 1.

Autrement dit, $\forall P\in \mathbf{K}[X]$, $P\times 1 = 1\times P = P$.

**Propriétés**

- Identités remarquables: $(P + Q)^2 = P^2 + 2PQ + Q^2$. $(P - Q)^2 = P^2 - 2PQ + Q^2$. $(P + Q)(P - Q) = P^2 - Q^2$.

- Pour $n \in \mathbb{N}^*$, $P \neq 0$ et $Q \neq 0$:

Binôme de Newton: $(P + Q)^n = \sum_{k=0}^{n} \binom{n}{k} P^k Q^{n-k} = \sum_{k=0}^{n} \binom{n}{k} Q^k P^{n-k}$.

Formule de Bernoulli: $P^n - Q^n = (P - Q)\sum_{k=0}^{n-1} P^k Q^{n-1-k} = (P - Q)\sum_{k=0}^{n-1} Q^k P^{n-1-k}$.

<!-- p. 8 -->
**Convention**

Remarque : val(PQ) = val(P) + val(Q).

Propriété : Degré d'un produit

Soit P et Q deux polynômes de K[X].

$\deg(PQ) = \deg(P) + \deg(Q)$.

Si $P = 0$, alors $\deg(P) = -\infty$. On admet que $\forall n \in \mathbb{N}, -\infty + n = -\infty$ et $(-\infty) + (-\infty) = -\infty$.

Théorème : Produit de facteurs nul

Soit P et Q dans K[X].

$PQ = 0 \Leftrightarrow P = 0$  ou Q = 0.

```txt
Vocabulaire
On dit que K[X] est intègre.
```

Rappel : Un ensemble intègre est un ensemble dans lequel le théorème du produit de facteurs nul s'applique. L'ensemble des matrices carrées n'est pas intègre, ni l'ensemble des fonctions de R dans R.

Prenons par exemple les fonctions $f\colon\mathbb{R}\to\mathbb{R}:x\mapsto\begin{cases}0,\text{ si }x<0\\x^{2},\text{ si }x\geq 0\end{cases}\text{ et }g:\mathbb{R}\to\mathbb{R}:x\mapsto\begin{cases}x^{2},\text{ si }x<0\\0,\text{ si }x\geq 0\end{cases}$.

Ni f, ni g n'est pas fonction nulle, mais fg est la fonction nulle.

En revanche R et C sont intègres.

### 1.4. Composée

Définition : Composée de deux polynômes

Soit  $P = \sum_{k=0}^{n} a_k X^k$  et  $Q = \sum_{k=0}^{m} b_k X^k$  deux polynômes non nuls de K[X].

On définit la composée de P par Q et on note  $P \circ Q$, le polynôme :  $\sum_{k=0}^{n} a_k (\sum_{i=0}^{m} b_i X^i)^k$.

ie on remplace X par  $Q(X)$  dans P.

On dit qu'on compose P à droite par Q ou bien qu'on compose Q à gauche par P.

Propriété : Degré d'une composée

Soit P et Q deux polynômes non nuls de K[X].

$\deg(P \circ Q) = \deg(P) \times \deg(Q)$.

Remarque : On peut avoir des problèmes de confusions et d'ambiguïtés dus aux notations :

Il ne faut pas confondre  $P(X+1)$, la composée de P par  $X+1$, avec  $P(X+1)$, le produit de P par  $X+1$.

Pour éviter cette ambiguïté, on écrira plutôt  $(X+1)P$  dans le cas d'un produit. On peut aussi écrire  $P_{\circ}(X+1)$.

### 2. Divisibilité dans K[X]

Le fait de pouvoir factoriser des expressions polynomiales permet d'introduire un vocabulaire similaire à celui des entiers naturels (diviseurs, multiple, quotient, reste, division euclidienne, algorithme d'Euclide, PGCD, ...) avec quelques nuances.

### 2.1. Diviseurs

```txt
