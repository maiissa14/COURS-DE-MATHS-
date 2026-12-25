# Dossier de la partie I

## Plan

I. Divisibilité et division euclidienne
  A. Divisibilité
    1. Définition et notations
    2. Premières propriétés
    3. Divisibilité et ordre
  B. Division euclidienne
    1. Théorème de la division euclidienne
    2. Quotient, reste et divisibilité
II. PGCD et algorithme d'Euclide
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

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | L2 traite des polynômes : rien n'en est repris, sauf la phrase sur les entiers citée en R137. Aucun énoncé sur les polynômes dans le cours |
| D2 | toutes | - | Hors programme : le programme PTSI se limite à N (divisibilité, division euclidienne, PGCD, PPCM, algorithme d'Euclide, nombres premiers, décomposition). Extension à Z, caractérisations par la divisibilité, Bézout, Gauss, valuations, congruences et Fermat le dépassent. Suivre la colonne décision du tableau |
| D3 | I | R1,R2,R16,R17 | Énoncer d'abord dans N (programme), puis l'extension à Z |
| D13 | toutes | - | Les renvois des sources à des pages, propositions et exemples numérotés sont remplacés par des renvois internes au cours |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ch_arithmetique-p2-1.jpg | division posée de 6789 par 34 (quotient 199, reste 23) et schéma dividende, diviseur, quotient, reste | R19 |

## Programme officiel (pour latex/attendus.tex)

## Programme PTSI (lignes 312-316)

```
Cette section regroupe les différents points de vocabulaire, notations, outils et raisonnements nécessaires aux étudiants
pour la conception et la rédaction efficace d’une démonstration mathématique. Ces notions doivent être introduites de
manière progressive. Leur acquisition est un objectif pour la fin du premier semestre.
Le programme se limite strictement aux notions de base figurant ci-dessous. Toute étude systématique de la logique, de la
théorie des ensembles ou de l’arithmétique est hors programme.
```

## Programme PTSI (lignes 349-368)

```
C ONTENUS                                                  C APACITÉS & C OMMENTAIRES


c) Ensembles de nombres usuels

Entiers naturels, divisibilité dans N, diviseurs, multiples.
Théorème de la division euclidienne.
PGCD de deux entiers naturels dont l’un au moins est               Le PGCD de a et b est défini comme étant le plus grand
non nul.                                                           élément (pour l’ordre naturel dans N) de l’ensemble des
                                                                   diviseurs communs à a et b.
PPCM.
Algorithme d’Euclide.
Nombre premier.
L’ensemble des nombres premiers est infini.
Existence et unicité de la décomposition d’un entier na-           La démonstration est hors programme.
turel non nul en produit de nombres premiers.                      Application au calcul du PGCD et du PPCM.
Entiers relatifs, nombres décimaux, rationnels, réels, irra-       La construction des ensembles de nombres usuels, en
tionnels.                                                          particulier celle de R, est hors programme.

d) Applications
```

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l15-414 | a, b, n, k sont des entiers naturels, D(a) est l'ensemble des diviseurs naturels de a |
| L3:l27-127 | a et b sont des entiers relatifs, D(a) est l'ensemble des diviseurs relatifs de a |

## Énoncés des autres parties (pour les renvois)

R23 Existence du plus grand diviseur commun
R28 PGCD de a et 0, de a et 1, de a et ka
R30 Lemme d'Euclide pour le calcul : si a = bq + r, le PGCD de a
R33 Terminaison de l'algorithme d'Euclide
R34 Le PGCD est le dernier reste non nul
R39 Les diviseurs communs de a et b sont les diviseurs du PGCD,
R44 PGCD de ka et kb
R47 Caractérisation du PGCD de deux entiers relatifs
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

ERREUR | R17 | - | L3 p.19 | abs(a) b ≤ -abs(a) ≤ a, pour montrer que A n'est pas vide | -abs(a) b ≤ -abs(a) ≤ a | signe moins oublié ; faux pour a = 1, b = 1

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | Divisibilité dans N, diviseur, multiple | définition | L1:l20-24 | I.A.1 | garder L1 |
| R2 | Divisibilité dans Z | définition | L3:l32-36,L4:l28-34 | I.A.1 | mixte ; HP PT/PTSI |
| R3 | Ensembles des diviseurs D(a) et des multiples bN (et bZ) | définition | L1:l26-30,L3:l38-42 | I.A.1 | mixte |
| R4 | Exemples de divisibilité, nombres pairs | exemple | L4:l36-38 | I.A.1 | garder L4 |
| R5 | Diviseurs et multiples de 1 et de -1 | propriété | L1:l32-34,L3:l44-46,L4:l40,L4:l42 | I.A.2 | mixte, dans N puis dans Z |
| R6 | 0 est multiple de tous les entiers et ne divise que lui-même | propriété | L1:l36,L3:l48,L4:l40 | I.A.2 | mixte |
| R7 | Transitivité de la divisibilité | propriété | L1:l38-42,L4:l46 | I.A.2 | à compléter : preuve (absente des sources) |
| R8 | Un diviseur commun de a et b divise au + bv, en particulier a + b | propriété + preuve | L3:l79-87,L3:l1007-1009,L4:l48 | I.A.2 | mixte |
| R9 | Simplification : bn divise an si et seulement si b divise a, n non nul | propriété + preuve | L3:l79-81,l89-95,L3:l1011-1013 | I.A.2 | garder L3 |
| R10 | Divisibilité mutuelle dans Z, entiers associés | proposition + preuve | L3:l54-58,L3:l62,L3:l995-1005,L4:l44 | I.A.2 | mixte ; HP PT/PTSI |
| R11 | On peut se limiter à N : un entier et son opposé ont mêmes diviseurs et mêmes multiples | remarque | L3:l69 | I.A.2 | garder L3 |
| R12 | Un diviseur d'un entier non nul est majoré par lui (valeurs absolues dans Z) | propriété + preuve | L1:l44,L3:l50 | I.A.3 | mixte |
| R13 | Un entier non nul a un nombre fini de diviseurs, 0 en a une infinité | remarque | L1:l46,L3:l52 | I.A.3 | mixte |
| R14 | Divisibilité et ordre naturel sur N*, faux pour 0 | mise en garde | L3:l71-77 | I.A.3 | garder L3 |
| R15 | La divisibilité est une relation d'ordre sur N, pas sur Z | remarque | L3:l65-67 | I.A.3 | à compléter : justification sur N et contre-exemple dans Z (les exemples cités sont hors des sources) |
| R16 | Division euclidienne dans N, quotient et reste | théorème + preuve | L1:l51-63,L1:l67,L1:l311-341,L4:l75-85 | I.B.1 | garder L1 |
| R17 | Division euclidienne dans Z par un entier naturel non nul | théorème + preuve | L3:l99-111,L3:l115,L3:l1015-1043,L4:l50-59 | I.B.1 | garder L3 ; HP PT/PTSI |
| R18 | Unicité de la division euclidienne par encadrement de r' - r | preuve | L4:l87 | I.B.1 | autre preuve de R17, partie unicité (vaut aussi pour R16) |
| R19 | Division posée de 6789 par 34 | exemple | L4:l63-73,L4:l73 | I.B.1 | garder L4 |
| R20 | Quotient égal à la partie entière de a/b | propriété + preuve | L1:l69,L3:l117-119 | I.B.2 | mixte |
| R21 | Le quotient est naturel quand a est naturel | remarque | L3:l121 | I.B.2 | garder L3 |
| R22 | b divise a si et seulement si le reste de la division de a par b est nul | proposition + preuve | L1:l71-75,L1:l343-349,L3:l123-127,L3:l1045-1051,L4:l61 | I.B.2 | mixte |

# Extraits des sources

## L1 p. 1, lignes 12-83
2 Décomposition en produit de facteurs premiers 655
Exercices 660

<!-- p. 2 -->
### I Divisibilité dans IN

### 1 Diviseurs, multiples

### Définition 1

Étant donné deux entiers naturels $a$ et $b$, on dit que $b$ divise $a$, et l'on note $b \mid a$, s'il existe $k \in \mathbb{N}$ tel que $a = kb$.

On dit aussi que b est un diviseur de a, ou que a est un multiple de b.

### Notations

- L'ensemble des diviseurs de $a \in \mathbb{N}$ sera noté $\mathcal{D}(a)$.

- L'ensemble des multiples de $b \in \mathbb{N}$ sera noté $b\mathbb{N} = \left\{ bq \mid q \in \mathbb{N} \right\}$.

### Remarques

- 1 divise tous les entiers, mais n'est divisible que par 1.

- 0 est un multiple de tous les entiers, mais n'est diviseur que de lui-même.

- Transitivité de la divisibilité. Étant donné trois entiers $a$, $b$ et $c$, on $a$ :

$$
(a \mid b \quad \text { et } \quad b \mid c) \implies a \mid c.
$$

- Si $a$ est un entier naturel non nul et si $b$ divise $a$, alors $b \leqslant a$. En effet, il existe un entier naturel $k$ tel que $a = kb$, et puisque $a \neq 0$, on a $k \neq 0$ donc $k \geqslant 1$.

Les diviseurs d'un entier non nul sont donc en nombre fini (alors que $\mathcal{D}(0) = \mathbb{N}$ est infini).

<!-- p. 3 -->
### 2 Division euclidienne sur IN

### Théorème 1

Soit $a$ un entier naturel et $b$ un entier naturel non nul. Il existe un unique couple d'entiers naturels $(q,r)$ tel que :

$$
a = b q + r \quad \text { et } \quad 0 \leqslant r < b.\tag{*}
$$

(*)

- $q$ est appelé quotient de la division euclidienne de $a$ par $b$,

- $r$ est appelé reste de la division euclidienne de $a$ par $b$.

Principe de démonstration. On peut procéder par analyse-synthèse : si le couple $(q, r)$ convient, alors q est le plus grand entier n tel que $bn \leqslant a$ et r = a - bq. On vérifie alors qu'un tel couple existe et convient.

Remarque Si $q$ désigne le quotient de la division euclidienne de $a$ par $b \in \mathbb{N}^*$, on a $bq \leqslant a < bq + b$, c'est-à-dire $q \leqslant \frac{a}{b} < q + 1$. Donc $q = \left\lfloor \frac{a}{b} \right\rfloor$ où $\lfloor x \rfloor$ est la partie entière de $x$.

Proposition 2

Étant donné $a \in \mathbb{N}$ et $b \in \mathbb{N}^*$, on a $b \mid a$ si, et seulement si, le reste de la division euclidienne de $a$ par $b$ est nul.

.Démonstration page 658.

### II PGCD, PPCM

### 1 Définitions

Soit a et b deux entiers naturels non tous les deux nuls.

L'ensemble des diviseurs communs à $a$ et $b$ est une partie de $\mathbb{N}$, non vide puisqu'elle contient 1, et majorée, par exemple, par $\max(a,b)$ (et même par $\min(a,b)$, si $a$ et $b$ sont tous les deux non nuls). Elle possède donc un plus grand élément, supérieur ou égal à 1.

## L1 p. 7, lignes 303-357
On peut utiliser la deuxième, même si seul l'un des deux nombres a une décomposition simple.

Ex. 7. Calculons le PGCD de $a = 201387$ et $b = 3000$. La décomposition de $b$ en facteurs premiers est immédiate: $3000 = 2^{3} \times 3 \times 5^{3}$. Le PGCD recherché est donc de la forme $2^{\alpha} \times 3^{\beta} \times 5^{\gamma}$, avec $\alpha \leqslant 3$, $\beta \leqslant 1$ et $\gamma \leqslant 3$. Comme ni 2 ni 5 ne divisent $a$ mais que 3 le divise (la somme des chiffres est un multiple de 3), on en déduit $a \wedge b = 3$.

<!-- p. 8 -->
## Démonstrations

Théorème 1 Soit $A = \{n \in \mathbb{N} : bn \leqslant a\}$.

Unicité. Soit $(q,r)\in\mathbb{N}^{2}$ tel que $a=bq+r$ et $0\leqslant r<b$. Alors $bq\leqslant a$, ce qui prouve que q est dans A, et, pour tout $n\geqslant q+1$ :

$$
a < b q + b = b (q + 1) \leqslant n b \quad \text { donc } \quad n \notin A.
$$

Ainsi, q est le plus grand élément de A, ce qui prouve son unicité. Alors r = a - bq est aussi unique.

Existence. L'ensemble $A$ est une partie de IN non vide et majorée. En effet, puisque $b \geqslant 1$ et $a \geqslant 0$, on a $ab \geqslant a$ et ainsi :

- $0 \in A$ car $a \geqslant 0$, donc $A$ est non vide;

- $(1 + a)b > ab \geqslant a$, donc :

$$
\forall n \in \mathbb {N} \quad n \geqslant 1 + a \Longrightarrow b n > a \Longrightarrow n \notin A,
$$

ce qui prouve que A est majorée par $1 + a$.

Donc A admet un plus grand élément q qui vérifie alors :

- $bq \leqslant a$ puisque $q \in A$,

- $b(q+1) > a$ puisque $q + 1 \notin A$.

En posant r = a - bq, on a alors $a = bq + r$ et $0 \leqslant r < b(q + 1) - bq = b$.

Proposition 2 Notons q et r le quotient et le reste de la division euclidienne de a par b.

- Si r = 0, alors a = bq et donc b | a.

- Réciproquement, si $b \mid a$, alors on a $a = bk + 0$ avec $k \in \mathbb{N}$ et $0 \leqslant 0 < b$. L'unicité de la division euclidienne nous donne donc $k = q$ et $r = 0$.

On a donc l'équivalence $b \mid a \Longleftrightarrow r = 0$.

Lemme 3 L'entier b est non nul donc $a \wedge b = \max \left( \mathcal{D}(a) \cap \mathcal{D}(b) \right)$ et $b \wedge r = \max \left( \mathcal{D}(b) \cap \mathcal{D}(r) \right)$ existent.

La relation $a = bq + r$ montre que tout diviseur commun à b et r est un diviseur de a (et de b) donc $\mathcal{D}(b) \cap \mathcal{D}(r) \subset \mathcal{D}(a) \cap \mathcal{D}(b)$.

L'inclusion réciproque provient de même de la relation $r = a - bq$.

Proposition 4 Pour tout $n \geqslant 2$, on note $\mathcal{H}_{n}$ la propriété « $n$ est un produit de nombres premiers».

## L3 p. 1, lignes 24-135
3 Petit théorème de Fermat ..... 658
Exercices ..... 665

<!-- p. 2 -->
### I Divisibilité dans Z

### 1 Diviseurs, multiples

### Définition 1

Étant donné deux entiers relatifs $a$ et $b$, on dit que $b$ $\mathbf{divise}$ $a$, et l'on note $b \mid a$, s'il existe $k \in \mathbb{Z}$ tel que $a = kb$.

On dit aussi que b est un diviseur de a, ou que a est un multiple de b.

### Notations

- L'ensemble des diviseurs de $a \in \mathbb{Z}$ est noté $\mathcal{D}(a)$.

- L'ensemble des multiples de $b \in \mathbb{Z}$ est noté $b\mathbb{Z} = \{bq \mid q \in \mathbb{Z}\}$.

### Remarques

- 1 et -1 divisent tous les entiers, mais ne sont divisibles que par 1 et -1.

- 0 est un multiple de tous les entiers, mais n'est diviseur que de lui-même.

- Si $a$ est non nul et si $b$ divise $a$, alors $|b| \leqslant |a|$. En effet, il existe un entier $k$ tel que $a = kb$, et puisque $a \neq 0$, on a $k \neq 0$ donc $|k| \geqslant 1$.

Les diviseurs d'un entier $a$ non nul sont donc en nombre fini (alors que $\mathcal{D}(0) = \mathbb{Z}$ est infini).

### Proposition 1

Soit $(a,b)\in \mathbb{Z}^2$

On a $(a \mid b \quad \text{et} \quad b \mid a) \Longleftrightarrow |a| = |b|$. Deux tels entiers sont dits associés.

Principe de démonstration. Deux entiers $k$ et $k'$ tels que $kk' = 1$ sont égaux à $\pm 1$.

<!-- p. 3 -->
### Remarques

- La divisibilité est une relation d'ordre sur IN, mais pas sur Z (voir les exemples 55 de la page 50 et 2.25 de la page 56).

- Pour tout ce qui concerne la divisibilité, on peut se limiter à IN puisqu'un entier a les mêmes diviseurs et les mêmes multiples que son opposé.

- La divisibilité sur $\mathbb{N}^*$ est liée à l'ordre naturel de $\mathbb{N}^*$ par la relation :

$$
a \mid b \Longrightarrow a \leqslant b.
$$

Ce résultat est faux dans IN puisque, par exemple, 1 | 0.

### Proposition 2

Soit $(a,b)\in \mathbb{Z}^2$

- Si $(u,v)\in \mathbb{Z}^2$, alors :

$$
\left(d \mid a \quad \text { et } \quad d \mid b\right) \Longrightarrow d \mid a u + b v.
$$

- Si $n$ est un entier non nul, alors :

$$
b n \mid a n \Longleftrightarrow b \mid a.
$$

.Démonstration page 659.

### 2 Division euclidienne sur Z

### Théorème 3

Soit $a$ un entier relatif et $b$ un entier naturel non nul. Il existe un unique couple d'entiers relatifs $(q,r)$ tel que :

$$
a = b q + r \quad \text { et } \quad 0 \leqslant r < b.\tag{$(*)\}
$$

(*)

- $q$ est appelé quotient de la division euclidienne de $a$ par $b$,

- $r$ est appelé reste de la division euclidienne de $a$ par $b$.

Principe de démonstration. On peut procéder par analyse-synthèse : si le couple $(q, r)$ convient, alors q est le plus grand entier n tel que $nb \leqslant a$ et r = a - bq. On vérifie alors qu'un tel couple existe et convient.

### Remarques

- Si $q$ est le quotient de la division euclidienne de $a$ par $b \in \mathbb{N}^*$, on a $bq \leqslant a < bq + b$ c'est-à-dire $q \leqslant \frac{a}{b} < q + 1$. Donc $q = \left\lfloor \frac{a}{b} \right\rfloor$ où $\lfloor x \rfloor$ désigne la partie entière de $x$.

- Si $(a, b) \in \mathbb{N} \times \mathbb{N}^*$, le quotient de la division euclidienne de $a$ par $b$ est un entier naturel.

### Proposition 4

Étant donné $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$, on a $b \mid a$ si, et seulement si, le reste de la division euclidienne de $a$ par $b$ est nul.

-Démonstration page 659.

<!-- p. 4 -->
### II PGCD, PPCM

### 1 Définition du PGCD

Soit $a$ et $b$ deux entiers naturels non tous les deux nuls.

## L3 p. 18, lignes 987-1059
Soit $p$ un nombre premier et $n$ un entier non multiple de $p$. Alors $n^{p-1} \equiv 1[p]$.

Principe de démonstration. Introduire un entier k tel que $nk \equiv 1[p]$.

<!-- p. 19 -->
## Démonstrations

### Proposition 1

- Supposons $a \mid b$ et $b \mid a$. Il existe alors des entiers relatifs $k$ et $k'$ tels que $b = ka$ et $a = k'b$, ce qui donne $a = k'ka$.

\* Si $a = 0$, alors $b = k0 = 0$ et $|a| = |b| = 0$.

\* Si $a \neq 0$, alors $k' k = 1$. Comme $k$ et $k'$ sont des entiers relatifs, on en déduit $|k| = |k'| = 1$, ce qui montre que $|a| = |b|$.

- Si $|a| = |b|$, alors a = b ou a = -b. Donc a | b et b | a.

### Proposition 2

- Supposons que $d$ divise $a$ et $b$. Il existe donc deux entiers $k$ et $k'$ tels que $a = kd$ et $b = k'd$. Alors pour tout $(u,v) \in \mathbb{Z}^2$, on a $au + bv = (ku + k'v)d$, donc $d$ divise $au + bv$.

- Soit $n \in \mathbb{N}^*$. Si $bn$ divise $an$, alors il existe un entier $k$ tel que $an = kbn$. En simplifiant par $n \neq 0$, on obtient $a = kb$, donc $b$ divise $a$.

La réciproque est immédiate (et ne nécessite d'ailleurs pas l'hypothèse $n \neq 0$ ).

Théorème 3 Soit $A = \{n \in \mathbb{Z} : n b \leqslant a\}$.

Unicité. Soit $(q,r)\in \mathbb{Z}^2$ tel que $a = bq + r$ et $0\leqslant r < b$. Alors $bq\leqslant a$, ce qui prouve que $q$ est dans $A$, et, pour tout $n\geqslant q + 1$ :

$$
a < b q + b = b (q + 1) \leqslant n b \quad \text { donc } \quad n \notin A.
$$

Ainsi, q est le plus grand élément de A, ce qui prouve son unicité. Alors r = a - bq est aussi unique.

Existence. L'ensemble $A$ est une partie de $\mathbb{Z}$ non vide et majorée. En effet, puisque $b \geqslant 1$, on a $|a| b \geqslant |a|$ et ainsi :

- $|a| b \leqslant -|a| \leqslant a$, ce qui prouve que $A$ contient $-|a|$ donc est non vide,

- $(1 + |a|) b > |a| b \geqslant |a| \geqslant a, \text{donc} :$

$$
\forall n \in \mathbb {Z} \quad n \geqslant 1 + | a | \Longrightarrow n b > a \Longrightarrow n \notin A,
$$

ce qui prouve que A est majorée par $1 + |a|$.

Donc A admet un plus grand élément q qui vérifie alors :

- $qb \leqslant a$ puisque $q \in A$,

- $(q+1)b>a$ puisque $q+1\notin A$.

En posant r = a - bq, on a alors $a = bq + r$ et $0 \leqslant r < (q + 1)b - bq = b$.

Proposition 4 Notons q et r le quotient et le reste de la division euclidienne de a par b.

- Si r = 0, alors a = bq et donc b | a.

- Réciproquement, si $b \mid a$, alors on a $a = kb + 0$ avec $k \in \mathbb{Z}$ et $0 \leqslant 0 < b$. L'unicité de la division euclidienne nous donne donc $k = q$ et $r = 0$.

On a donc l'équivalence $b \mid a \Longleftrightarrow r = 0$.

Lemme 5 L'entier b est non nul donc $a \wedge b = \max \mathcal{D}(a) \cap \mathcal{D}(b)$ et $b \wedge r = \max \mathcal{D}(b) \cap \mathcal{D}(r)$ existent.

La relation $a = qb + r$ montre que tout diviseur commun à $b$ et $r$ est un diviseur de $a$ (et de $b$ ) donc $\mathcal{D}(b) \cap \mathcal{D}(r) \subset \mathcal{D}(a) \cap \mathcal{D}(b)$.

L'inclusion réciproque provient de même de la relation $r = b(-q) + a$.

<!-- p. 20 -->

## L4 p. 1, lignes 20-95
- Les calculs de cryptage se feront modulo $n$.

- Le décodage fonctionne grâce à une variante du petit théorème de Fermat.

### 1. Division euclidienne et pgcd

### 1.1. Divisibilité et division euclidienne

Définition 1.

Soient $a, b \in \mathbb{Z}$. On dit que $b$ divise $a$ et on note $b|a$ s'il existe $q \in \mathbb{Z}$ tel que

$a = bq$.

$a = bq$.

### Exemple 1.

- 7|21; 6|48; $a$ est pair si et seulement si 2| $a$.

- Pour tout $a \in \mathbb{Z}$ on a $a|0$ et aussi $1|a$.

- Si $a|1$ alors $a = +1$ ou $a = -1$.

- $(a|b \text{ et } b|a) \implies b = \pm a$

- $(a|b$ et $b|c) \Longrightarrow a|c$

- $(a|b \text{ et } a|c) \implies a|b + c$

Théorème 1 (Division euclidienne).

Soit $a \in \mathbb{Z}$ et $b \in \mathbb{N} \setminus \{0\}$. Il existe des entiers $q, r \in \mathbb{Z}$ tels que

<table><tr><td>a=bq+r</td><td>et</td><td>0≤r</td></tr></table>

De plus q et r sont uniques.

<!-- p. 2 -->
Terminologie : q est le quotient et r est le reste.

Nous avons donc l'équivalence : r = 0 si et seulement si b divise a.

### Exemple 2.

Pour calculer $q$ et $r$ on pose la division « classique ». Si $a = 6789$ et $b = 34$ alors

$$
6 7 8 9 = 34 \times 1 9 9 + 23
$$

On a bien $0 \leqslant 23 < 34$ (sinon c'est que l'on n'a pas été assez loin dans les calculs).

![Figure](figures/ch_arithmetique-p2-1.jpg)

Démonstration.

Existence. On peut supposer $a \geqslant 0$ pour simplifier. Soit $\mathcal{N} = \{n \in \mathbb{N} \mid bn \leqslant a\}$. C'est un ensemble non vide car $n = 0 \in \mathcal{N}$. De plus pour $n \in \mathcal{N}$, on a $n \leqslant a$. Il y a donc un nombre fini d'éléments dans $\mathcal{N}$, notons $q = \max \mathcal{N}$ le plus grand élément.

Alors $qb \leqslant a$ car $q \in N$, et $(q + 1)b > a$ car $q + 1 \notin N$, donc

$$
q b \leqslant a < (q + 1) b = q b + b.
$$

On définit alors $r = a - qb$, $r$ vérifie alors $0 \leqslant r = a - qb < b$.

Unicité. Supposons que $q', r'$ soient deux entiers qui vérifient les conditions du théorème. Tout d'abord $a = bq + r = bq' + r'$ et donc $b(q - q') = r' - r$. D'autre part $0 \leqslant r' < b$ et $0 \leqslant r < b$ donc $-b < r' - r < b$ (notez au passage la manipulation des inégalités). Mais $r' - r = b(q - q')$ donc on obtient $-b < b(q - q') < b$. On peut diviser par $b > 0$ pour avoir $-1 < q - q' < 1$. Comme $q - q'$ est un entier, la seule possibilité est $q - q' = 0$ et donc $q = q'$. Repartant de $r' - r = b(q - q')$ on obtient maintenant $r = r'$.

### 1.2. pgcd de deux entiers

### Définition 2.

Soient $a, b \in \mathbb{Z}$ deux entiers, non tous les deux nuls. Le plus grand entier qui divise à la fois $a$ et $b$ s'appelle le plus grand diviseur commun de $a, b$ et se note $\operatorname{pgcd}(a, b)$.

### Exemple 3.
