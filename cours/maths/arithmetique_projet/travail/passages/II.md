# Dossier de la partie II

## Plan

I. Divisibilité et division euclidienne
II. PGCD et algorithme d'Euclide
  A. Définition et premiers exemples
  B. Algorithme d'Euclide
  C. Caractérisation du PGCD par la divisibilité
  D. Extension aux entiers relatifs
III. Théorèmes de Bézout et de Gauss, PPCM
IV. Nombres premiers
V. Congruences

## Notations

| contexte | rôle | notation | variantes renommées |
| --|---|---|---|
| global | b divise a | $b \mid a$ | |
| global | ensemble des diviseurs de a | $\mathcal{D}(a)$ | div(a) |
| global | ensemble des multiples de b | $b\mathbb{N}$ dans N, $b\mathbb{Z}$ dans Z | |
| global | quotient de la division euclidienne | $q$ | |
| global | reste de la division euclidienne | $r$ | |
| global | partie entière de x | $\lfloor x \rfloor$ | |
| global | PGCD de a et b | $a \wedge b$ | pgcd(a, b), gcd(a, b) |
| global | PPCM de a et b | $a \vee b$ | ppcm(a, b) |
| global | intervalle d'entiers | $\llbracket 1, n \rrbracket$ | [1, n] pour des entiers |
| global | ensemble des nombres premiers | $\mathcal{P}$ | P |
| global | nombre premier | $p$ | |
| II, III | restes successifs de l'algorithme d'Euclide | $r_k$ avec $r_0 = a$, $r_1 = b$ | $a_k$ (L3), $r_1$ premier reste (L4) |
| II, III | quotients successifs de l'algorithme d'Euclide | $q_k$ avec $r_{k-1} = q_k r_k + r_{k+1}$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | L2 traite des polynômes : rien n'en est repris, sauf la phrase sur les entiers citée en R137. Aucun énoncé sur les polynômes dans le cours |
| D2 | toutes | - | Hors programme : le programme PTSI se limite à N (divisibilité, division euclidienne, PGCD, PPCM, algorithme d'Euclide, nombres premiers, décomposition). Extension à Z, caractérisations par la divisibilité, Bézout, Gauss, valuations, congruences et Fermat le dépassent. Suivre la colonne décision du tableau |
| D4 | II | R42,R46 | Le PGCD est défini pour (a, b) différent de (0, 0) ; la convention 0 pour le PGCD de 0 et 0 vient après la caractérisation |
| D7 | II, III | R31,R35,R50 | Une seule indexation des restes : celle de notations.md, dans l'algorithme comme dans la remontée |
| D13 | toutes | - | Les renvois des sources à des pages, propositions et exemples numérotés sont remplacés par des renvois internes au cours |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l15-414 | a, b, n, k sont des entiers naturels, D(a) est l'ensemble des diviseurs naturels de a |
| L3:l130-251 | a et b sont des entiers naturels non tous les deux nuls |
| L3:l253-407 | a et b sont des entiers relatifs |
| L3:l491-548 | a et b sont des entiers naturels non nuls |

## Énoncés des autres parties (pour les renvois)

R5 Diviseurs et multiples de 1 et de -1
R6 0 est multiple de tous les entiers et ne divise que lui-même
R7 Transitivité de la divisibilité
R8 Un diviseur commun de a et b divise au + bv, en particulier
R9 Simplification : bn divise an si et seulement si b divise a,
R10 Divisibilité mutuelle dans Z, entiers associés
R12 Un diviseur d'un entier non nul est majoré par lui (valeurs
R16 Division euclidienne dans N, quotient et reste
R17 Division euclidienne dans Z par un entier naturel non nul
R20 Quotient égal à la partie entière de a/b
R22 b divise a si et seulement si le reste de la division de a p
R48 Coefficients de Bézout, existence
R57 Les diviseurs d'entiers premiers entre eux sont premiers ent
R58 Identité de Bézout, caractérisation des entiers premiers ent
R61 Écriture a = da' et b = db' avec a' et b' premiers entre eux
R63 Réciproque : si a = ka' et b = kb' avec a' et b' premiers en
R64 Un entier premier avec b et c est premier avec bc
R65 Un entier est premier avec un produit si et seulement s'il l
R66 Puissances d'entiers premiers entre eux
R67 Lemme de Gauss
R69 Forme irréductible d'un rationnel, existence et unicité
R70 L'équation ax + by = c a des solutions entières si et seulem
R71 Ensemble des solutions entières de ax + by = c
R75 Existence du PGCD d'une famille
R77 Les diviseurs communs d'une famille sont les diviseurs de so
R78 Calcul du PGCD d'une famille de proche en proche
R79 Relation de Bézout pour une famille
R83 Identité de Bézout pour une famille
R84 Existence du plus petit multiple commun strictement positif
R87 Les multiples communs de a et b sont les multiples du PPCM,
R89 PPCM de ka et kb
R92 Si a et b sont premiers entre eux, leur PPCM est ab et ab di
R94 Produit du PGCD et du PPCM
R100 Tout entier supérieur ou égal à 2 a un diviseur premier
R101 Tout entier supérieur ou égal à 2 est un produit de nombres
R102 L'ensemble des nombres premiers est infini
R105 Un entier non premier a un facteur premier inférieur ou égal
R109 Un nombre premier est premier avec tout entier qu'il ne divi
R111 Lemme d'Euclide : un nombre premier divise un produit si et
R115 La racine carrée d'un nombre premier est irrationnelle
R116 Décomposition en facteurs premiers, existence et unicité
R123 Diviseurs d'un entier dont on connaît la décomposition
R124 Nombre de diviseurs d'un entier
R125 Divisibilité lue sur les exposants
R126 PGCD et PPCM lus sur les exposants
R132 Caractérisation de la valuation : n = p^k q avec q premier a
R134 Les exposants de la décomposition sont les valuations
R135 Décomposition écrite comme produit sur tous les nombres prem
R136 Valuation d'un produit
R138 Divisibilité et valuations
R139 Valuations du PGCD et du PPCM
R141 n divise a si et seulement si a est congru à 0
R142 La congruence est une relation d'équivalence, classes de con
R143 Il existe exactement n classes modulo n
R146 Compatibilité avec l'addition et la multiplication
R148 Compatibilité avec les puissances
R149 Critère de divisibilité par 9
R151 Critère de divisibilité par 3
R155 a a un inverse modulo n si et seulement si a et n sont premi
R157 Résolution de ax ≡ c avec un inverse de a, solution unique m
R159 L'équation ax ≡ b modulo n a des solutions si et seulement s
R160 Solutions de ax ≡ b modulo n, nombre de classes
R163 p divise les coefficients binomiaux de p et k, k entre 1 et
R165 Puissance p d'une somme modulo p
R166 Petit théorème de Fermat
R167 Fermat quand p ne divise pas a : a puissance p - 1 congru à

## Erreurs des sources déjà repérées

ERREUR | R32 | - | L1 p.4, L3 p.5 | la ligne (a,b) = (b,a%b) est au même niveau que while | l'indenter dans la boucle while | erreur de syntaxe Python sinon
ERREUR | R33 | - | L4 p.3 | à chaque étape le reste est plus petit que le quotient | le reste est strictement plus petit que le diviseur | 9945 = 3003 × 3 + 936 : le reste 936 dépasse le quotient 3
ERREUR | R31 | - | L4 p.3 | dernière division r_{k-1} = r_k q_k + 0 | r_{k-1} = r_k q_{k+1} + 0 | q_k sert déjà à la ligne précédente

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R23 | Existence du plus grand diviseur commun | propriété + preuve | L1:l79-83,L3:l134-136 | II.A | mixte |
| R24 | PGCD de deux entiers naturels non tous deux nuls | définition | L1:l85-89,L3:l138-142,L4:l91-93 | II.A | mixte |
| R25 | Le PGCD est supérieur ou égal à 1 | remarque | L1:l91-93,L3:l152 | II.A | mixte |
| R26 | PGCD de 12 et 15 | exemple | L1:l95,L3:l146 | II.A | mixte |
| R27 | PGCD de (21,14), (12,32) et (21,26) | exemple | L4:l95-97 | II.A | garder L4 |
| R28 | PGCD de a et 0, de a et 1, de a et ka | propriété | L1:l99,L3:l148,L4:l99,L4:l101 | II.A | mixte, a non nul pour a et 0 |
| R29 | Écriture irréductible d'une fraction | exemple | L1:l102-112 | II.A | garder L1 |
| R30 | Lemme d'Euclide pour le calcul : si a = bq + r, le PGCD de a et b est celui de b et r | lemme + preuve | L1:l126-132,L1:l351-355,L3:l156-162,L3:l1053-1057,L4:l105-111,L4:l113,L4:l115-120 | II.B | mixte |
| R31 | Algorithme d'Euclide | méthode | L1:l134,L3:l231,L4:l122-138 | II.B | mixte |
| R32 | Programme Python de l'algorithme d'Euclide | méthode | L1:l134-141,L3:l231-238 | II.B | mixte |
| R33 | Terminaison de l'algorithme d'Euclide | propriété + preuve | L1:l143-145,L3:l249,L4:l140 | II.B | mixte |
| R34 | Le PGCD est le dernier reste non nul | propriété | L1:l147,L3:l251 | II.B | mixte |
| R35 | Cas b nul et cas a inférieur à b dans l'algorithme | remarque | L3:l243-245,L3:l247 | II.B | garder L3 |
| R36 | PGCD de 782 et 221 par l'algorithme d'Euclide | exemple | L1:l149-163 | II.B | garder L1 |
| R37 | PGCD de 600 et 124 par l'algorithme d'Euclide | exemple | L4:l142-150 | II.B | garder L4 |
| R38 | PGCD de 9945 et 3003 par l'algorithme d'Euclide | exemple | L4:l152-162 | II.B | garder L4 |
| R39 | Les diviseurs communs de a et b sont les diviseurs du PGCD, caractérisation | théorème + preuve | L3:l164-176,L3:l180,L3:l1060-1078 | II.C | garder L3 ; HP PT/PTSI |
| R41 | 4 divise le PGCD de 16 et 24 | exemple | L4:l245 | II.C | garder L4 ; HP PT/PTSI |
| R42 | Convention pour le PGCD de 0 et 0 | remarque | L3:l182-186,L3:l227 | II.C | garder L3 ; HP PT/PTSI |
| R43 | Montrer qu'un entier est le PGCD de a et b | méthode | L3:l189-195 | II.C | garder L3 ; HP PT/PTSI |
| R44 | PGCD de ka et kb | proposition + preuve | L3:l197-205,L3:l207-211,L3:l1080-1088 | II.C | garder L3 ; HP PT/PTSI |
| R45 | Le PGCD est le plus grand diviseur commun pour l'ordre naturel et pour la divisibilité | remarque | L3:l213-225,L3:l499-501 | II.C | garder L3 ; HP PT/PTSI |
| R46 | PGCD de deux entiers relatifs | définition | L3:l253-261,L4:l91-93 | II.D | garder L3 ; HP PT/PTSI |
| R47 | Caractérisation du PGCD de deux entiers relatifs | propriété | L3:l263-267 | II.D | à compléter : preuve par passage aux valeurs absolues ; HP PT/PTSI |

# Extraits des sources

## L1 p. 3, lignes 71-171
Proposition 2

Étant donné $a \in \mathbb{N}$ et $b \in \mathbb{N}^*$, on a $b \mid a$ si, et seulement si, le reste de la division euclidienne de $a$ par $b$ est nul.

.Démonstration page 658.

### II PGCD, PPCM

### 1 Définitions

Soit a et b deux entiers naturels non tous les deux nuls.

L'ensemble des diviseurs communs à $a$ et $b$ est une partie de $\mathbb{N}$, non vide puisqu'elle contient 1, et majorée, par exemple, par $\max(a,b)$ (et même par $\min(a,b)$, si $a$ et $b$ sont tous les deux non nuls). Elle possède donc un plus grand élément, supérieur ou égal à 1.

Définition 2

Soit a et b deux entiers naturels non tous les deux nuls.

Le PGCD de a et b, noté $a \wedge b$, est le plus grand des diviseurs communs à a et b.

### Remarque

Deux entiers non tous les deux nuls ont toujours un PGCD supérieur ou égal à 1.

Ex. 1. L'ensemble des diviseurs de 12 est $\{1,2,3,4,6,12\}$ et celui de 15 est $\{1,3,5,15\}$, donc 1 et 3 sont les seuls diviseurs communs à 12 et 15 et le plus grand d'entre eux est 3 donc $12 \wedge 15 = 3$.

Ex. 2. Si $a$ est un entier naturel non nul, on a $a \wedge 0 = a$ puisque $a$ est le plus grand diviseur de $a$ et qu'il divise également 0.

<!-- p. 4 -->
### Ex. 3. Écriture sous forme irréductible d'une fraction

Soit $(a,b)\in\mathbb{N}\times\mathbb{N}^{*}$, $d=a\wedge b$ et $(a',b')\in\mathbb{N}\times\mathbb{N}^{*}$ tel que :

$$
a = a^{\prime} d \quad \mathsf {e t} \quad b = b^{\prime} d.
$$

L'entier d étant non nul, on a $\frac{a}{b} = \frac{a'}{b'}$. Par ailleurs, $a' \wedge b'$ est un diviseur commun à $a'$ et $b'$ donc $(a' \wedge b')d$ est un diviseur commun à a et b. Par maximalité de d, il vient $a' \wedge b' = 1$.

On dit de $\frac{a'}{b'}$ que c'est une fraction irréductible.

Soit $a$ et $b$ deux entiers naturels non nuls.

L'ensemble des multiples strictement positifs communs à $a$ et $b$ est une partie de $\mathbb{N}$, non vide car elle contient $ab$, ce qui justifie l'existence de son plus petit élément.

### Définition 3

Le PPCM de deux entiers naturels non nuls $a$ et $b$, noté $a \vee b$, est le plus petit des multiples strictement positifs communs à $a$ et $b$.

### 2 Algorithme d'Euclide

Lemme 3

Soit a, b deux entiers naturels, avec  $b \neq 0$. On suppose  $a = bq + r$, avec q et r des entiers naturels.

Alors  $\mathcal{D}(a) \cap \mathcal{D}(b) = \mathcal{D}(b) \cap \mathcal{D}(r)$  et, en particulier,  $a \wedge b = b \wedge r$.

Démonstration page 658

L'algorithme d'Euclide, donné ci-contre en Python, permet de calculer un PGCD à l'aide du lemme 3 et de la division euclidienne : si b est non nul, le PGCD de a et b est le même que celui de b et du reste r de la division euclidienne de a par b. Il suffit donc de remplacer $(a,b)$ par $(b,r)$ et de recommencer.

```python
def pgcd(a,b):
    while b != 0:
    (a,b) = (b,a%b)
    return a
```

### Remarques

- La terminaison de l'algorithme est assurée par le fait que la variable entière $b$ est positive à partir de la première itération, diminue strictement à chaque itération et donc finit par s'annuler.

- Le PGCD est alors le dernier reste non nul.

Ex. 4. Calculons 782 ∧ 221 en utilisant l'algorithme d'Euclide.

On a les divisions euclidiennes successives suivantes :

$$
7 8 2 = 3 \times 2 2 1 + 119, \quad 2 2 1 = 119 + 102, \quad 1 1 9 = 102 + 1 7 \quad \text { et } \quad 1 0 2 = 6 \times 1 7 + 0.
$$

On en déduit :

$$
782 \wedge 2 2 1 = 221 \wedge 1 1 9 = 119 \wedge 1 0 2 = 102 \wedge 1 7 = 17 \wedge 0 = 17.
$$

<!-- p. 5 -->
### III Nombres premiers

### 1 Définition

## L1 p. 8, lignes 343-363
Proposition 2 Notons q et r le quotient et le reste de la division euclidienne de a par b.

- Si r = 0, alors a = bq et donc b | a.

- Réciproquement, si $b \mid a$, alors on a $a = bk + 0$ avec $k \in \mathbb{N}$ et $0 \leqslant 0 < b$. L'unicité de la division euclidienne nous donne donc $k = q$ et $r = 0$.

On a donc l'équivalence $b \mid a \Longleftrightarrow r = 0$.

Lemme 3 L'entier b est non nul donc $a \wedge b = \max \left( \mathcal{D}(a) \cap \mathcal{D}(b) \right)$ et $b \wedge r = \max \left( \mathcal{D}(b) \cap \mathcal{D}(r) \right)$ existent.

La relation $a = bq + r$ montre que tout diviseur commun à b et r est un diviseur de a (et de b) donc $\mathcal{D}(b) \cap \mathcal{D}(r) \subset \mathcal{D}(a) \cap \mathcal{D}(b)$.

L'inclusion réciproque provient de même de la relation $r = a - bq$.

Proposition 4 Pour tout $n \geqslant 2$, on note $\mathcal{H}_{n}$ la propriété « $n$ est un produit de nombres premiers».

Initialisation $H_{2}$ est vérifiée car 2 est un nombre premier.

Hérédité Soit $n \geqslant 3$ tel que $H_{k}$ soit vérifiée pour tout $k \in [2, n - 1]$.

Si n est un nombre premier, comme pour l'initialisation, il n'y a rien à faire.

## L3 p. 3, lignes 126-275
-Démonstration page 659.

<!-- p. 4 -->
### II PGCD, PPCM

### 1 Définition du PGCD

Soit $a$ et $b$ deux entiers naturels non tous les deux nuls.

L'ensemble des diviseurs communs à $a$ et $b$ est une partie de $\mathbb{Z}$, non vide puisqu'elle contient 1, et majorée par exemple par $\max(a,b)$ (et même par $\min(a,b)$, si $a$ et $b$ sont tous les deux non nuls). Elle possède donc un plus grand élément, supérieur ou égal à 1.

Définition 2

Soit a et b deux entiers naturels non tous les deux nuls.

Le PGCD de $a$ et $b$, noté $a \wedge b$, est le plus grand des diviseurs communs à $a$ et $b$.

Ex. 1. L'ensemble des diviseurs positifs de 12 est $\{1,2,3,4,6,12\}$ et celui de 15 est $\{1,3,5,15\}$, donc 1 et 3 sont les seuls diviseurs positifs communs à 12 et 15 et le plus grand d'entre eux est $12 \wedge 15 = 3$.

Ex. 2. Si $a$ est un entier naturel non nul, on a $a \wedge 0 = a$ puisque $a$ est le plus grand diviseur de $a$ et qu'il divise également 0.

Remarque Deux entiers naturels non tous les deux nuls ont toujours un PGCD supérieur ou égal à 1.

### 2 Caractérisation du PGCD

Lemme 5

Soit a, b deux entiers naturels, avec  $b \neq 0$. On suppose  $a = bq + r$, avec q et r des entiers naturels.

Alors  $\mathcal{D}(a) \cap \mathcal{D}(b) = \mathcal{D}(b) \cap \mathcal{D}(r)$  et, en particulier,  $a \wedge b = b \wedge r$.

Démonstration page 659

Théorème 6

Soit a et b deux entiers naturels non tous les deux nuls et d leur PGCD.

Alors $\mathcal{D}(d) = \mathcal{D}(a) \cap \mathcal{D}(b)$, c'est-à-dire :

$$
\forall n \in \mathbb {N} \quad (n \mid a \text { et } n \mid b) \Longleftrightarrow n \mid d.\tag{$(*)\}
$$

(*)

Le PGCD de $a$ et $b$ est le seul élément $d \in \mathbb{N}^*$ à vérifier l'équivalence (\*).

Principe de démonstration. On démontre par récurrence forte la propriété $H_{b}$ : « pour tout a, on a $\mathcal{D}(a) \cap \mathcal{D}(b) = \mathcal{D}(a \wedge b)$ » en utilisant la division euclidienne de a par b.

Remarque Si $a = b = 0$, on a $\mathcal{D}(a) \cap \mathcal{D}(b) = \mathbb{Z} = \mathcal{D}(0)$. On peut donc poser, par convention, $0 \wedge 0 = 0$, ce qui permet d'avoir, dans tous les cas :

$$
\mathcal {D} (a) \cap \mathcal {D} (b) = \mathcal {D} (a \wedge b).
$$

<!-- p. 5 -->
Point méthode Dans la pratique, pour déterminer le PGCD de deux entiers $a$ et $b$ non tous les deux nuls, il suffit d'exhiber un diviseur $d$ commun à $a$ et $b$ qui vérifie l'implication :

$$
\forall n \in \mathbb {N} (n \mid a \text {et} n \mid b) \Longrightarrow n \mid d.
$$

L'implication réciproque (indispensable pour déterminer le PGCD d'après le théorème 6 de la page ci-contre) est alors une conséquence immédiate du fait que $d$ divise $a$ et $b$.

### Proposition 7

Soit $a$ et $b$ deux entiers naturels non tous les deux nuls et $k \in \mathbb{N}^*$. Alors :

$$
(k a) \wedge (k b) = k (a \wedge b).
$$

-Démonstration page 660-

Principe de démonstration. On note $d$ le quotient de la division de $(ka) \wedge (kb)$ par $k$. Vérifier que $d$ divise $a$ et $b$ et aussi l'implication :

$$
\forall n \in \mathbb {N} \quad (n \mid a \quad \text { et } \quad n \mid b) \Longrightarrow n \mid d.
$$

### Remarques

- Soit $a$ et $b$ deux entiers naturels non tous les deux nuls. Posons $d = a \wedge b$. D'après la définition 2 de la page précédente, $d$ est le plus grand élément de $\mathcal{D}(a) \cap \mathcal{D}(b)$ au sens de l'ordre naturel $\leqslant$ de $\mathbb{N}$.

De plus, on a l'implication :

$$
n \in \mathcal {D} (a) \cap \mathcal {D} (b) \implies n \mid d,
$$

donc d est aussi le plus grand élément de $\mathcal{D}(a) \cap \mathcal{D}(b)$, au sens de la divisibilité.

Ainsi, le pgcd de $a$ et $b$ est le plus grand élément de $\mathcal{D}(a) \cap \mathcal{D}(b)$ à la fois pour l'ordre naturel et pour la relation de divisibilité.

- En revanche, lorsque $a = b = 0$, parmi les diviseurs communs à $a$ et $b$ (c'est-à-dire tous les entiers), il n'en existe pas de plus grand pour l'ordre naturel de IN, mais 0 est bien le plus grand d'entre eux pour la relation de divisibilité. La convention $0 \wedge 0 = 0$ (remarque de la page ci-contre) prend alors tout son sens.

### 3 Algorithme d'Euclide

L'algorithme d'Euclide, donné ci-contre en Python 3, permet de calculer un PGCD à l'aide du lemme 5 de la page précédente et de la division euclidienne : si b est non nul, le PGCD de a et b est le même que celui de b et du reste r de la division euclidienne de a par b. Il suffit donc de remplacer $(a,b)$ par $(b,r)$ et de recommencer.

```python
def pgcd(a,b):
    while b != 0:
    (a,b) = (b,a%b)
    return a
```

<!-- p. 6 -->
### Chapitre 17. Arithmétique dans Z

### Remarques

- Lorsque $b = 0$, on n'effectue aucune division et le résultat obtenu est bien $a = a \wedge 0$.

- Lorsque $a < b$, la première division donne $a$ pour reste et l'algorithme commence donc par échanger $a$ et $b$. Par la suite, on a toujours $a > b$.

- La terminaison de l'algorithme est assurée par le fait que la variable entière $b$ diminue strictement à chaque itération et donc finit par s'annuler.

- Le PGCD est alors le dernier reste non nul.

### 4 Extension au cas des entiers relatifs

Les diviseurs et les multiples d'un entier $a$ sont les mêmes que ceux de $-a$. On peut donc étendre les définitions des PGCD aux entiers relatifs de la façon suivante.

```txt
Définition 3
Soit a et b deux entiers relatifs.
Le PGCD de a et b, noté a∧b, est le PGCD de |a| et |b|.
```

On conserve de façon évidente le résultat fondamental suivant : si $a$ et $b$ sont deux entiers relatifs, leur PGCD est l'unique entier naturel $d$ tel que $\mathcal{D}(d) = \mathcal{D}(a) \cap \mathcal{D}(b)$, c'est-à-dire tel que $d$ divise $a$ et $b$ et :

$$
\forall n \in \mathbb {Z} (n \mid a \text {et} n \mid b) \Longrightarrow n \mid d.
$$

### 5 Coefficients de Bézout

Théorème 8

Soit $a$ et $b$ deux entiers relatifs. Il existe des entiers relatifs $u$ et $v$ tels que :

$$

## L3 p. 10, lignes 491-509
### 8 PPCM

Définition 7

Le PPCM de deux entiers naturels non nuls $a$ et $b$, noté $a \vee b$, est le plus petit des multiples strictement positifs communs à $a$ et $b$.

Démonstration. L'ensemble des multiples strictement positifs communs à $a$ et $b$ est une partie de IN, non vide car elle contient $a b$, ce qui justifie l'existence de son plus petit élément. $\square$

Remarques Soit a et b des entiers naturels non nuls.

- On a vu que le PGCD de $a$ et $b$ est le plus grand des diviseurs positifs communs à $a$ et $b$, aussi bien pour l'ordre naturel de $\mathbb{N}^*$ que pour la divisibilité.

- Le PPCM est le plus petit des multiples strictement positifs communs à $a$ et $b$. Mais est-il aussi le plus petit pour l'ordre de divisibilité, c'est-à-dire a-t-on :

$$
\forall n \in \mathbb {N} \quad (a \mid n \text { et } b \mid n) \Longleftrightarrow a \vee b \mid n?
$$

Le théorème suivant répond (positivement) à la question.

## L3 p. 19, lignes 1045-1096
Proposition 4 Notons q et r le quotient et le reste de la division euclidienne de a par b.

- Si r = 0, alors a = bq et donc b | a.

- Réciproquement, si $b \mid a$, alors on a $a = kb + 0$ avec $k \in \mathbb{Z}$ et $0 \leqslant 0 < b$. L'unicité de la division euclidienne nous donne donc $k = q$ et $r = 0$.

On a donc l'équivalence $b \mid a \Longleftrightarrow r = 0$.

Lemme 5 L'entier b est non nul donc $a \wedge b = \max \mathcal{D}(a) \cap \mathcal{D}(b)$ et $b \wedge r = \max \mathcal{D}(b) \cap \mathcal{D}(r)$ existent.

La relation $a = qb + r$ montre que tout diviseur commun à $b$ et $r$ est un diviseur de $a$ (et de $b$ ) donc $\mathcal{D}(b) \cap \mathcal{D}(r) \subset \mathcal{D}(a) \cap \mathcal{D}(b)$.

L'inclusion réciproque provient de même de la relation $r = b(-q) + a$.

<!-- p. 20 -->
Théorème 6 Pour tout $b \in \mathbb{N}$, on définit la propriété :

$H_{b} : \ll$ pour tout entier naturel $a$ (non nul si $b = 0$ ), on a $\mathcal{D}(a) \cap \mathcal{D}(b) = \mathcal{D}(a \wedge b)$.

- Supposons $b = 0$.

Soit $a \in \mathbb{N}^*$ ; alors $d = a \wedge b = a$, donc $\mathcal{D}(a) \cap \mathcal{D}(b) = \mathcal{D}(a) = \mathcal{D}(d)$ ce qui prouve $H_0$.

- Soit $b \in \mathbb{N}^*$ ; supposons $H_r$, pour tout $r \in \mathbb{N}$ tel que $r < b$. Soit $a \in \mathbb{N}$. En considérant le quotient $q$ et le reste $r$ de la division euclidienne de $a$ par $b$ (supposé non nul), on a $a = bq + r$ et $0 \leqslant r < b$.

L'hypothèse $H_{r}$ nous dit que $\mathcal{D}(b) \cap \mathcal{D}(r) = \mathcal{D}(b \wedge r)$ et le lemme 5 de la page 644 assure alors que :

$$
\mathcal {D} (a) \cap \mathcal {D} (b) = \mathcal {D} (b) \cap \mathcal {D} (r) = \mathcal {D} (b \wedge r) = \mathcal {D} (a \wedge b).
$$

D'où la propriété $H_{b}$.

Enfin, deux entiers naturels $d$ et $d'$ vérifiant (\*) sont égaux. En effet, puisque $d \mid d$, on a $d \mid a$ et $d \mid b$ et par suite $d \mid d'$. Par symétrie, on a aussi $d' \mid d$, ce qui prouve que $d$ et $d'$ sont associés puis égaux puisqu'ils sont positifs.

### Proposition 7

- Comme $k$ divise $ka$ et $kb$, il divise leur PGCD. On peut donc trouver un entier $d$ tel que $(ka) \wedge (kb) = kd$.

- Comme $kd$ divise $ka$ et $kb$, la proposition 2 de la page 643 implique que $d$ est un diviseur commun à $a$ et $b$ (on a $k$ non nul par hypothèse).

- Montrons que $d$ vérifie l'implication du point méthode de la page 645. Soit $n$ un diviseur commun à $a$ et $b$. Alors $kn$ divise $ka$ et $kb$, donc leur PGCD, qui vaut $kd$ d'après le premier point. De la même façon que précédemment, on en déduit que $n$ divise $d$.

- Ainsi, $d$ est le PGCD de $a$ et $b$, ce qui donne la relation souhaitée.

Théorème 8 Démontrons, par récurrence sur $b \in \mathbb{N}$, la propriété $H_b$ : « pour tout $a \in \mathbb{N}$, il existe $(u,v) \in \mathbb{Z}^2$ tel que $au + bv = a \wedge b$. »

- $H_0$ est vraie car, pour tout $a \in \mathbb{N}$, on a $a \times 1 + 0 \times 0 = a = a \wedge 0$.

- Soit $b \in \mathbb{N}^*$. Supposons la propriété vraie jusqu'au rang $b - 1$. Soit $a \in \mathbb{N}$ ; notons $d = a \wedge b$. On effectue la division euclidienne de $a$ par $b$ :

$$

## L4 p. 2, lignes 83-170
$$

On définit alors $r = a - qb$, $r$ vérifie alors $0 \leqslant r = a - qb < b$.

Unicité. Supposons que $q', r'$ soient deux entiers qui vérifient les conditions du théorème. Tout d'abord $a = bq + r = bq' + r'$ et donc $b(q - q') = r' - r$. D'autre part $0 \leqslant r' < b$ et $0 \leqslant r < b$ donc $-b < r' - r < b$ (notez au passage la manipulation des inégalités). Mais $r' - r = b(q - q')$ donc on obtient $-b < b(q - q') < b$. On peut diviser par $b > 0$ pour avoir $-1 < q - q' < 1$. Comme $q - q'$ est un entier, la seule possibilité est $q - q' = 0$ et donc $q = q'$. Repartant de $r' - r = b(q - q')$ on obtient maintenant $r = r'$.

### 1.2. pgcd de deux entiers

### Définition 2.

Soient $a, b \in \mathbb{Z}$ deux entiers, non tous les deux nuls. Le plus grand entier qui divise à la fois $a$ et $b$ s'appelle le plus grand diviseur commun de $a, b$ et se note $\operatorname{pgcd}(a, b)$.

### Exemple 3.

- pgcd(21, 14) = 7, pgcd(12, 32) = 4, pgcd(21, 26) = 1.

- $\operatorname{pgcd}(a,ka) = a$, pour tout $k \in \mathbb{Z}$ et $a \geqslant 0$.

- Cas particuliers. Pour tout $a \geqslant 0: \operatorname{pgcd}(a,0) = a$ et $\operatorname{pgcd}(a,1) = 1$.

### 1.3. Algorithme d'Euclide

Lemme 1.

Soient $a, b \in \mathbb{N}^{*}$. Écrivons la division euclidienne $a = bq + r$. Alors

$$
\operatorname{pgcd} (a, b) = \operatorname{pgcd} (b, r)
$$

En fait on a même $\gcd(a,b)=\gcd(b,a-qb)$ pour tout $q\in Z$. Mais pour optimiser l'algorithme d'Euclide on applique le lemme avec q le quotient.

Démonstration. Nous allons montrer que les diviseurs de $a$ et de $b$ sont exactement les mêmes que les diviseurs de $b$ et $r$. Cela impliquera le résultat car les plus grands diviseurs seront bien sûr les mêmes.

- Soit $d$ un diviseur de $a$ et de $b$. Alors $d$ divise $b$ donc aussi $bq$, en plus $d$ divise $a$ donc $d$ divise $a - bq = r$.

<!-- p. 3 -->
- Soit $d$ un diviseur de $b$ et de $r$. Alors $d$ divise aussi $bq + r = a$.

### Algorithm d'Euclide.

On souhaite calculer le pgcd de $a, b \in \mathbb{N}^{*}$. On peut supposer $a \geqslant b$. On calcule des divisions euclidiennes successives. Le pgcd sera le dernier reste non nul.

- division de $a$ par $b$, $a = bq_{1} + r_{1}$. Par le lemme 1, $\operatorname{pgcd}(a, b) = \operatorname{pgcd}(b, r_{1})$ et si $r_{1} = 0$ alors $\operatorname{pgcd}(a, b) = b$ sinon on continue:

- $b = r_1q_2 + r_2, \quad \text{pgcd}(a,b) = \text{pgcd}(b,r_1) = \text{pgcd}(r_1,r_2),$

- $r_1 = r_2q_3 + r_3,$ $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(r_2,r_3),$

- ...

- $r_{k - 2} = r_{k - 1}q_k + r_k$, $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(r_{k - 1},r_k)$,

$$
r_{k - 1} = r_{k} q_{k} + 0. \operatorname{pgcd} (a, b) = \operatorname{pgcd} \left(r_{k}, 0\right) = r_{k}.
$$

Comme à chaque étape le reste est plus petit que le quotient on sait que $0 \leqslant r_{i+1} < r_i$. Ainsi l'algorithme se termine car nous sommes sûrs d'obtenir un reste nul, les restes formant une suite décroissante d'entiers positifs ou nuls : $b > r_1 > r_2 > \cdots \geqslant 0$.

### Exemple 4.

Calculons le pgcd de a = 600 et b = 124.

$$
\begin{array}{r c l r c l} 6 0 0 & = & 1 2 4 & \times & 4 & + & 1 0 4 \\ 1 2 4 & = & 1 0 4 & \times & 1 & + & 2 0 \\ 1 0 4 & = & 2 0 & \times & 5 & + & 4 \\ 2 0 & = & 4 & \times & 5 & + & 0 \end{array}
$$

Ainsi pgcd(600, 124) = 4.

Voici un exemple plus compliqué :

Exemple 5.

Calculons pgcd(9945, 3003).

$$
\begin{array}{ccccccc}9945 & = & 3003 & \times & 3 & + & 936 \\ 3003 & = & 936 & \times & 3 & + & 195 \\ 936 & = & 195 & \times & 4 & + & 156 \\ 195 & = & 156 & \times & 1 & + & 39 \\ 156 & = & 39 & \times & 4 & + & 0 \\ \end{array}
$$

Ainsi pgcd(9945,3003) = 39.

### 1.4. Nombres premiers entre eux

### Définition 3.

Deux entiers $a, b$ sont premiers entre eux si $\operatorname{pgcd}(a, b) = 1$.

### Exemple 6.

## L4 p. 4, lignes 237-253
À vous de finir les calculs. On obtient $9945 \times (-16) + 3003 \times 53 = 39$.

### 2.2. Corollaires du théorème de Bézout

### Corollaire 1.

Si d|a et d|b alors d|pgcd(a,b).

Exemple : 4|16 et 4|24 donc 4 doit diviser pgcd(16,24) qui effectivement vaut 8.

<!-- p. 5 -->

$au + bv = 1$

Si $a|bc$ et $\operatorname{pgcd}(a,b) = 1$ alors $a|c$
