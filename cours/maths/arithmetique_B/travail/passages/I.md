# Dossier de la partie I

## Plan

I. Divisibilité et division euclidienne
  A. Diviseurs et multiples
    1. Définitions et premiers exemples
    2. Opérations et divisibilité
    3. Divisibilité et ordre
  B. Division euclidienne
    1. Théorème de la division euclidienne
    2. Propriétés du quotient et du reste
II. PGCD et théorème de Bézout
III. Lemme de Gauss, PPCM et équations
IV. Nombres premiers
V. Congruences

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | entiers étudiés | a, b, c | |
| global | entier auxiliaire (a = kb, facteur commun, indice du binôme) | k | λ, ℓ |
| global | b divise a | b ∣ a | |
| global | ensemble des diviseurs de a dans ℤ | 𝒟(a) | |
| global | quotient de la division euclidienne | q | |
| global | reste de la division euclidienne | r | |
| global | partie de ℤ dont on prend le maximum ou le minimum | A | 𝒩 et 𝒟 (L4) |
| global | PGCD de a et b | a ∧ b | pgcd(a, b), gcd(a, b) |
| global | valeur du PGCD | d | |
| global | coefficients de Bézout | u, v | |
| global | nombre d'éléments d'une famille finie | s | k et r (L1, L3), r (L4) |
| global | famille finie d'entiers | a_1, …, a_s | a_1, …, a_k |
| global | propriété de récurrence au rang n | H_n | |
| I, II, III, IV | entier quelconque (diviseur commun, multiple commun, entier à décomposer) | n | d (diviseur commun) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | toutes | R2, R12 | Deux conventions, aucune erreur : 𝒟(a) = diviseurs dans ℕ (L1 p.2) ou dans ℤ (L3 p.2) ; programme : diviseurs dans ℕ, sans notation. Retenu : 𝒟(a) = diviseurs dans ℤ ; écrire « diviseurs positifs » ou 𝒟(a) ∩ ℕ pour les listes et les dénombrements. Le PGCD et l'égalité 𝒟(a) ∩ 𝒟(b) = 𝒟(a ∧ b) ne dépendent pas du choix. |
| D2 | toutes | - | La source L2 ne porte que sur les polynômes et les fractions rationnelles : entièrement écartée à la demande de l'utilisatrice, aucune notion ni comparaison avec les polynômes. |
| D6 | toutes | - | Supprimer les renvois aux pages et aux numéros des livres sources (« page 644 », « théorème 6 », « section 2.3 ») : renvoyer à l'énoncé du cours. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ch_arithmetique-p2-1.jpg | à gauche, division posée de 6789 par 34 (restes partiels 338, 329, 23 ; produits 34, 306, 306 soustraits ; quotient 199) ; à droite, la même potence avec les mots dividende, diviseur, quotient, reste | R22 |

## Programme officiel (pour latex/attendus.tex)

## Programme PTSI (lignes 350-366)

```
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
```

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-414 | tous les entiers sont des entiers naturels ; 𝒟(a) y désigne les diviseurs dans ℕ |
| L3:l27-993 | les entiers sont relatifs sauf mention contraire ; 𝒟(a) désigne les diviseurs dans ℤ |
| L3:l253-407 | a et b sont des entiers relatifs ; leur PGCD est celui de leurs valeurs absolues |

## Énoncés des autres parties (pour les renvois)

R26 existence d'un plus grand diviseur commun
R35 lemme d'Euclide pour le reste : a et b ont les mêmes diviseu
R42 le PGCD est le dernier reste non nul
R46 les diviseurs communs à a et b sont exactement les diviseurs
R47 le PGCD est le seul entier strictement positif vérifiant cet
R48 caractérisation du PGCD de deux entiers relatifs
R50 PGCD de ka et kb
R53 existence des coefficients de Bézout
R67 si a et b sont premiers entre eux, tout diviseur de a est pr
R68 théorème de Bézout : a et b premiers entre eux si et seuleme
R72 a = da' et b = db' avec a' et b' premiers entre eux
R75 un entier premier avec b et avec c est premier avec bc
R76 un produit est premier avec a si et seulement si chacun de s
R77 des puissances de deux entiers premiers entre eux sont premi
R82 les diviseurs communs à une famille finie sont les diviseurs
R83 calcul du PGCD de proche en proche
R84 identité de Bézout pour une famille finie
R89 premiers entre eux dans leur ensemble si et seulement si une
R90 lemme de Gauss
R93 forme irréductible d'un rationnel : existence, divisibilité
R95 existence d'un plus petit multiple commun strictement positi
R101 les multiples communs à a et b sont exactement les multiples
R102 le PPCM est le seul entier naturel vérifiant cette équivalen
R104 si a et b divisent c, alors leur PPCM divise c
R106 PPCM de ka et kb
R107 si a et b sont premiers entre eux, leur PPCM est ab et tout
R108 produit du PGCD et du PPCM
R110 équation ax + by = c : existence et forme des solutions enti
R121 un nombre premier est premier avec tout entier qu'il ne divi
R123 un nombre premier divise un produit si et seulement s'il div
R124 lemme d'Euclide : si p premier divise ab, alors p divise a o
R128 tout entier n ≥ 2 est un produit de nombres premiers
R129 tout entier n ≥ 2 admet un diviseur premier
R131 l'ensemble des nombres premiers est infini
R137 décomposition en facteurs premiers : existence et unicité
R148 caractérisation : n = p^k w avec w premier avec p
R149 les exposants de la décomposition sont les valuations
R153 valuation d'un produit
R154 b divise a si et seulement si toutes les valuations de b son
R155 valuations du PGCD et du PPCM
R156 divisibilité lue sur les exposants
R157 forme des diviseurs d'un entier décomposé
R158 nombre de diviseurs positifs
R159 PGCD et PPCM à partir des décompositions
R165 n divise a si et seulement si a est congru à 0 modulo n
R167 la congruence modulo n est une relation d'équivalence
R169 il y a exactement n classes : tout entier est congru à un un
R171 compatibilité avec l'addition et la multiplication
R173 compatibilité avec les puissances
R175 critère de divisibilité par 9
R177 critère de divisibilité par 3
R181 a admet un inverse modulo n si et seulement si a et n sont p
R183 résolution de ax congru à c modulo n lorsque a est inversibl
R186 équation ax congru à c modulo n, cas général
R189 p divise les coefficients binomiaux p parmi k pour k entre 1
R191 (a + b)^p congru à a^p + b^p modulo p
R192 petit théorème de Fermat
R194 si p ne divise pas a, alors a^(p-1) est congru à 1 modulo p

## Erreurs des sources déjà repérées

ERREUR | R17 | - | L4 p.1 | a = bq + r et 0 ≤ r | a = bq + r et 0 ≤ r < b | L3 p.3 et preuve de L4 p.2
ERREUR | R17 | - | L3 p.19 | valeur absolue de a fois b ≤ - valeur absolue de a ≤ a | - (valeur absolue de a) b ≤ - (valeur absolue de a) ≤ a | la ligne conclut que A contient - (valeur absolue de a)

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | diviseur, multiple, divisibilité dans ℤ (cas des naturels) | définition | L1:l20-24,L3:l32-36,L4:l28-34 | I.A.1 | mixte : énoncé dans ℤ (L3), puis préciser que pour a et b naturels on peut prendre k naturel (L1) |
| R2 | ensemble 𝒟(a) des diviseurs et ensemble bℤ (ou bℕ) des multiples | définition | L1:l26-30,L3:l38-42 | I.A.1 | mixte, convention de C1 |
| R3 | exemples de divisibilité (7 et 21, 6 et 48, nombres pairs) | exemple | L4:l36-38 | I.A.1 | garder L4 |
| R4 | 1 et -1 divisent tout entier et ne sont divisibles que par 1 et -1 | remarque | L1:l32-34,L3:l44-46,L4:l40-42 | I.A.1 | mixte |
| R5 | 0 est multiple de tout entier et n'est diviseur que de lui-même | remarque | L1:l36,L3:l48,L4:l40 | I.A.1 | mixte |
| R6 | a et -a ont les mêmes diviseurs et les mêmes multiples : on peut se limiter à ℕ | remarque | L3:l69,l255 | I.A.1 | garder L3 |
| R7 | transitivité de la divisibilité | propriété | L1:l38-42,L4:l46 | I.A.2 | mixte |
| R8 | si a divise b et c, alors a divise b + c | propriété | L4:l48 | I.A.2 | garder L4 |
| R9 | tout diviseur commun à a et b divise au + bv | proposition + preuve | L3:l79-87,l1007-1009 | I.A.2 | garder L3 ; à compléter : dans l'énoncé source, d n'est pas introduit (entier relatif) |
| R10 | simplification par un entier non nul : bn divise an si et seulement si b divise a | proposition + preuve | L3:l79-81,l89-95,l1011-1013 | I.A.2 | garder L3 ; la preuve source prend n > 0, elle vaut pour tout n non nul |
| R11 | si a est non nul et si b divise a, alors valeur absolue de b inférieure ou égale à celle de a | propriété + preuve | L1:l44,L3:l50 | I.A.3 | mixte |
| R12 | un entier non nul n'a qu'un nombre fini de diviseurs, mais 𝒟(0) est infini | remarque | L1:l46,L3:l52 | I.A.3 | mixte, convention de C1 |
| R13 | a divise b et b divise a si et seulement si a et b ont même valeur absolue | proposition + preuve | L3:l54-62,l997-1005,L4:l44 | I.A.3 | garder L3 |
| R14 | entiers associés | définition | L3:l58 | I.A.3 | garder L3 |
| R15 | la divisibilité est une relation d'ordre sur ℕ mais pas sur ℤ | remarque | L3:l65-67 | I.A.3 | garder L3, sans les renvois de pages |
| R16 | sur ℕ*, a divise b entraîne a ≤ b, mais c'est faux dans ℕ (1 divise 0) | remarque | L3:l71-77 | I.A.3 | garder L3 |
| R17 | théorème de la division euclidienne dans ℤ | théorème + preuve | L3:l97-107,l115,l1015-1043,L4:l50-56 | I.B.1 | garder L3 |
| R18 | quotient et reste de la division euclidienne | définition | L1:l61-63,L3:l109-111,L4:l59 | I.B.1 | mixte |
| R19 | division euclidienne de deux entiers naturels : le couple (q, r) est dans ℕ × ℕ | preuve | L1:l49-57,l67,l311-341 | I.B.1 | autre preuve de R17, énoncé restreint à a naturel (cas du programme) |
| R20 | division euclidienne : existence par le maximum d'un ensemble fini, unicité par encadrement de q - q' | preuve | L4:l50-56,l75-87 | I.B.1 | autre preuve de R17 ; à compléter : l'existence n'y est prouvée que pour a ≥ 0, le dire et renvoyer à R17 pour a < 0 |
| R21 | division de 6789 par 34 | exemple | L4:l63-71 | I.B.1 | garder L4 |
| R22 | division posée de 6789 par 34 et disposition dividende, diviseur, quotient, reste | figure | L4:l63-73 | I.B.1 | garder L4 |
| R23 | le quotient est la partie entière de a/b | remarque | L1:l69,L3:l117-119 | I.B.2 | mixte |
| R24 | si a est naturel, le quotient est naturel | remarque | L3:l117,l121 | I.B.2 | garder L3 |
| R25 | b divise a si et seulement si le reste est nul | proposition + preuve | L1:l71-75,l343-349,L3:l123-127,l1045-1051,L4:l61 | I.B.2 | garder L3 (preuves L1 et L3 identiques) |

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

## L3 p. 6, lignes 247-263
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

## L3 p. 18, lignes 989-1059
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
