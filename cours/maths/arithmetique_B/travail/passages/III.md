# Dossier de la partie III

## Plan

I. Divisibilité et division euclidienne
II. PGCD et théorème de Bézout
III. Lemme de Gauss, PPCM et équations
  A. Lemme de Gauss
    1. Énoncé et premier exemple
    2. Forme irréductible d'un rationnel
  B. PPCM
    1. Définition et conventions
    2. Caractérisation par la divisibilité
    3. Lien avec le PGCD
  C. Équations ax + by = c
    1. Structure des solutions
    2. Méthode et exemple complet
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
| II, III | restes successifs de l'algorithme d'Euclide | r_0 = a, r_1 = b, r_2, …, r_N | a_0, a_1, …, a_N et c, d, e (L3) ; r_1, r_2, … décalés d'un rang (L4) |
| II, III | quotients successifs de l'algorithme d'Euclide | q_1, …, q_N | |
| II, III, IV | quotients de a et b par leur PGCD | a', b' | |
| III, IV, V | PPCM de a et b | a ∨ b | ppcm(a, b) |
| III, IV | valeur du PPCM | m | μ |
| III | nombre rationnel | t | r (L3) |
| III, V | inconnues entières | x, y | k (L4) |
| III, V | solution particulière | (x_0, y_0) | (x_0, k_0) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | toutes | R2, R12 | Deux conventions, aucune erreur : 𝒟(a) = diviseurs dans ℕ (L1 p.2) ou dans ℤ (L3 p.2) ; programme : diviseurs dans ℕ, sans notation. Retenu : 𝒟(a) = diviseurs dans ℤ ; écrire « diviseurs positifs » ou 𝒟(a) ∩ ℕ pour les listes et les dénombrements. Le PGCD et l'égalité 𝒟(a) ∩ 𝒟(b) = 𝒟(a ∧ b) ne dépendent pas du choix. |
| C2 | II, III | R34, R33, R72, R52 | Deux conventions, aucune erreur : le PGCD de 0 et 0 n'est pas défini (L1 p.3, L4 p.2, programme : l'un au moins est non nul) ou vaut 0 par convention (L3 p.4). Retenu : définition pour des entiers non tous les deux nuls, puis convention 0 ∧ 0 = 0 énoncée comme telle ; préciser quand un énoncé s'en sert. |
| C3 | III | R96, R99 | version de L4 p.6 fausse (plus petit entier supérieur ou égal à 0 divisible par a et b) ; contre-exemple : a = 12, b = 9, l'entier 0 est divisible par 12 et par 9 et serait donc le PPCM, alors que L4 écrit ensuite ppcm(12, 9) = 36 ; bonne version : L1 p.4 et L3 p.10, plus petit multiple commun strictement positif, pour a et b non nuls. Programme silencieux sur la définition. Le cas a = 0 ou b = 0 relève de la convention a ∨ b = 0 (L3 p.11). |
| D2 | toutes | - | La source L2 ne porte que sur les polynômes et les fractions rationnelles : entièrement écartée à la demande de l'utilisatrice, aucune notion ni comparaison avec les polynômes. |
| D3 | II, III | R35, R46, R53, R90 | Ordre imposé : algorithme d'Euclide, caractérisation, Bézout, premiers entre eux, puis Gauss et PPCM. Ne pas utiliser les nombres premiers avant la partie IV. |
| D5 | III, IV | R108, R160 | Le produit du PGCD et du PPCM est prouvé en III (deux preuves) ; la partie IV en donne une troisième par les exposants, avec un renvoi. |
| D6 | toutes | - | Supprimer les renvois aux pages et aux numéros des livres sources (« page 644 », « théorème 6 », « section 2.3 ») : renvoyer à l'énoncé du cours. |
| N1 | II, III | R39, R61, R62, R55 | Changement de lettres : restes successifs r_0 = a, r_1 = b, puis r_{k-1} = q_k r_k + r_{k+1}, le PGCD étant r_N. Le premier reste noté r_1 dans L4 devient r_2 ; les lettres c, d, e de l'exemple 19 et 7 deviennent r_2, r_3, r_4. |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-414 | tous les entiers sont des entiers naturels ; 𝒟(a) y désigne les diviseurs dans ℕ |
| L3:l27-993 | les entiers sont relatifs sauf mention contraire ; 𝒟(a) désigne les diviseurs dans ℤ |
| L3:l491-548 | a et b sont des entiers naturels non nuls |

## Énoncés des autres parties (pour les renvois)

R7 transitivité de la divisibilité
R8 si a divise b et c, alors a divise b + c
R9 tout diviseur commun à a et b divise au + bv
R10 simplification par un entier non nul : bn divise an si et se
R11 si a est non nul et si b divise a, alors valeur absolue de b
R13 a divise b et b divise a si et seulement si a et b ont même
R17 théorème de la division euclidienne dans ℤ
R25 b divise a si et seulement si le reste est nul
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

ERREUR | R90 | - | L4 p.5 | énoncé du lemme de Gauss placé avant la preuve du corollaire 1 | le replacer sous le titre du corollaire 3, avec a, b, c entiers relatifs | L3 p.12
ERREUR | R96 | - | L4 p.6 | plus petit entier ≥ 0 divisible par a et par b | plus petit entier > 0 divisible par a et par b, a et b non nuls | L1 p.4, L3 p.10, décision C3
ERREUR | R113 | - | L4 p.5 | tableau de la remontée : la ligne 23 = 161 - 3 × 46 apparaît deux fois | 23 = 161 - 3 × 46 = 161 + (368 - 2 × 161) × (-3) = 161 × 7 + 368 × (-3) | résultat repris L4 p.6

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R90 | lemme de Gauss | théorème + preuve | L3:l567-576,l1214-1220,L4:l252,l268-270,l274 | III.A.1 | garder L3 (preuves L3 et L4 identiques) |
| R91 | si 4 divise 7c, alors 4 divise c | exemple | L4:l272 | III.A.1 | garder L4 |
| R92 | écriture irréductible d'une fraction d'entiers naturels, par maximalité du PGCD | exemple | L1:l102-112 | III.A.2 | garder L1 avec sa preuve directe (sans Bézout) |
| R93 | forme irréductible d'un rationnel : existence, divisibilité et unicité | proposition + preuve | L3:l578-592,l1222-1234 | III.A.2 | garder L3 |
| R94 | forme irréductible d'un rationnel | définition | L1:l112,L3:l582 | III.A.2 | garder L3 |
| R95 | existence d'un plus petit multiple commun strictement positif | proposition + preuve | L1:l116-118,L3:l497 | III.B.1 | garder L3 |
| R96 | PPCM de deux entiers naturels non nuls | définition | L1:l120-122,L3:l493-495,L4:l349-353 | III.B.1 | contradiction C3 |
| R97 | PPCM de 12 et 9 | exemple | L4:l355 | III.B.1 | garder L4 |
| R98 | PPCM de deux entiers relatifs non nuls | définition | L3:l550-556 | III.B.1 | garder L3 |
| R99 | convention : le PPCM est nul si a ou b est nul | remarque | L3:l558-564 | III.B.1 | garder L3, voir C3 |
| R100 | le PPCM est-il le plus petit pour la divisibilité ? | remarque | L3:l499-509 | III.B.1 | garder L3 |
| R101 | les multiples communs à a et b sont exactement les multiples de leur PPCM | théorème + preuve | L3:l512-518,l524-526,l1196-1210 | III.B.2 | garder L3 |
| R102 | le PPCM est le seul entier naturel vérifiant cette équivalence | proposition + preuve | L3:l514-522,l1212 | III.B.2 | garder L3 |
| R103 | prouver qu'un entier est le PPCM : multiple commun qui divise tout multiple commun | méthode | L3:l528-534 | III.B.2 | garder L3 |
| R104 | si a et b divisent c, alors leur PPCM divise c | proposition | L4:l371-375 | III.B.2 | garder L4 ; conséquence de R101, L4 signale une preuve par les facteurs premiers sans la donner |
| R105 | a et b divisent c n'entraîne pas que ab divise c (6, 9 et 36) | mise en garde | L4:l377 | III.B.2 | garder L4 |
| R106 | PPCM de ka et kb | proposition + preuve | L3:l536-546 | III.B.2 | garder L3 |
| R107 | si a et b sont premiers entre eux, leur PPCM est ab et tout multiple commun est multiple de ab | proposition + preuve | L3:l594-602,l1236-1244 | III.B.3 | garder L3 |
| R108 | produit du PGCD et du PPCM | proposition + preuve | L3:l596,l606-608,l1246-1252,L4:l357-365 | III.B.3 | garder L3 pour la preuve ; énoncé de L4 avec la valeur absolue de ab pour des entiers relatifs |
| R109 | produit du PGCD et du PPCM, en vérifiant que ab/d est le plus petit multiple commun | preuve | L4:l357-369 | III.B.3 | autre preuve de R108 |
| R110 | équation ax + by = c : existence et forme des solutions entières | proposition + preuve | L4:l276-294,l329-345 | III.C.1 | garder L4 ; à compléter : supposer (a, b) non nul ; donner les coefficients explicites b/d et -a/d (la source dit seulement « fixés ») ; preuve générale calquée sur la troisième étape de l'exemple |
| R111 | résoudre ax + by = c en trois étapes : PGCD, solution particulière, toutes les solutions | méthode | L4:l294,l306,l314,l329 | III.C.2 | garder L4 |
| R112 | 161x + 368y = 115 : existence de solutions | exemple | L4:l296-312 | III.C.2 | garder L4 |
| R113 | 161x + 368y = 115 : solution particulière | exemple | L4:l314-327 | III.C.2 | garder L4 ; tableau de la remontée abîmé (voir ERREUR) |
| R114 | 161x + 368y = 115 : toutes les solutions | exemple | L4:l329-347 | III.C.2 | garder L4 |
| R115 | ne pas oublier de simplifier par le PGCD avant d'appliquer le lemme de Gauss | mise en garde | L4:l335-341 | III.C.2 | garder L4 |

# Extraits des sources

## L1 p. 3, lignes 94-130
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

## L3 p. 10, lignes 485-616
$$
\sum_{i = 1}^{k} u_{i} a_{i} = 1.
$$

Démonstration. L'implication directe est une conséquence de la proposition 15 de la page précédente. La réciproque est évidente.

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

<!-- p. 11 -->
### Théorème 17

Soit $a$ et $b$ des entiers naturels non nuls et $m$ leur PPCM. Les multiples de $m$ sont exactement les multiples communs à $a$ et $b$, c'est-à-dire :

$$
\forall n \in \mathbb {N} \quad (a \mid n \text { et } b \mid n) \Longleftrightarrow m \mid n.\tag{*}
$$

Le PPCM de $a$ et $b$ est le seul élément $m \in \mathbb{N}$ à vérifier l'équivalence (\*).

.Démonstration page 662.

Principe de démonstration. On montre que le reste de la division euclidienne par m de tout multiple commun à a et b est nul.

Point méthode Dans la pratique, pour déterminer le PPCM de deux entiers non nuls $a$ et $b$, il suffit d'exhiber un multiple $m$ commun à $a$ et $b$ qui vérifie l'implication :

$$
\forall n \in \mathbb {N} \quad (a \mid n \text { et } b \mid n) \Longrightarrow m \mid n.
$$

L'implication réciproque est alors une conséquence immédiate du fait que $a$ et $b$ divisent $m$.

### Ex. 6.

Soit $(a,b,k)\in(\mathbb{IN}^{*})^{3}$. Comme dans la proposition 7 de la page 645, on a :

$$
(k a) \vee (k b) = k (a \vee b).
$$

En effet, posons $m = a \vee b$. C'est un multiple de a et b, donc km est un multiple de ka et kb. Soit n un multiple de ka et kb. C'est en particulier un multiple de k et l'on peut donc écrire n = kc, avec $c \in IN$. On a donc ka | kc et kb | kc, avec $k \neq 0$, ce qui prouve que c est un multiple commun à a et b. Ainsi, c est un multiple de $m = a \vee b$. Par suite n = kc est un multiple de km. Donc $(ka) \vee (kb) = km = k (a \vee b)$.

### Remarques

- On peut définir le PPCM de deux entiers relatifs non nuls $a$ et $b$ comme le PPCM de $|a|$ et $|b|$. On a alors évidemment la relation :

$$
\forall n \in \mathbb {Z} (a \mid n \text { et } b \mid n) \Longleftrightarrow m \mid n.
$$

- Lorsque $a = 0$ ou $b = 0$, on pose par convention $a \vee b = 0$ et la propriété caractéristique :

$$
\forall n \in \mathbb {Z} (a \mid n \text { et } b \mid n) \Longleftrightarrow m \mid n
$$

est encore vérifiée.

<!-- p. 12 -->
### 9 Lemme de Gauss

```txt
Théorème 18 (Lemme de Gauss)
Soit a, b et c trois entiers relatifs.
Si a divise bc et si a est premier avec b, alors a divise c.
Démonstration page 662.
```

Principe de démonstration. Écrire $c = a \, cu + b \, cv$ à l'aide d'une relation de Bézout.

### Proposition 19

Soit r un nombre rationnel.

1. Il existe un couple $(a,b)\in\mathbb{Z}\times\mathbb{N}^{*}$ tel que r=a/b, avec a et b premiers entre eux. La fraction a/b est alors appelée forme irréductible de r.

2. Si $(a', b') \in \mathbb{Z} \times \mathbb{Z}^*$ est un autre couple tel que $r = a' / b'$, alors $a \mid a'$ et $b \mid b'$.

3. En particulier, r admet une unique forme irréductible.

.Démonstration page 662.

Principe de démonstration. Pour obtenir une forme irréductible de r, il suffit de diviser son numérateur et son dénominateur par leur PGCD.

L'unicité est une conséquence du lemme de Gauss.

### Proposition 20

Soit $a$ et $b$ deux entiers naturels non nuls.

1. Si $a$ et $b$ sont premiers entre eux, alors $a \vee b = ab$ et en particulier :

$$
\forall n \in \mathbb {Z} \quad (a \mid n \text { et } b \mid n) \Longrightarrow a b \mid n.
$$

Exo 17.3

2. Plus généralement, on a $(a \vee b)(a \wedge b) = ab$.

.Démonstration page 662.

### III Nombres premiers

### 1 Définition

Définition 8

On appelle nombre premier tout entier naturel différent de 1 n'admettant pour diviseurs positifs que 1 et lui-même.

## L3 p. 21, lignes 1188-1260
l'identité de Bézout (cf. théorème 9 de la page 648) nous fournit $(u_{k+1}, v_{k+1}) \in \mathbb{Z}^2$ tels que $d' v_{k+1} + a_{k+1} u_{k+1} = d$. On obtient alors :

$$
d = a_{1} u_{1} + \dots + a_{k + 1} u_{k + 1} \qquad \mathsf {a v e c} \qquad \forall i \in [ [ 1, k ] ] \quad u_{i} = u_{i}^{\prime} v_{k + 1}.
$$

<!-- p. 22 -->
### Théorème 17

- Puisque $m$ est un multiple de $a$ et $b$, on a l'implication :

$$
\forall n \in \mathbb {N} \quad m \mid n \Longrightarrow (a \mid n \quad \text { et } \quad b \mid n).
$$

- Soit $n \in \mathbb{N}$ tel que $a \mid n$ et $b \mid n$. En effectuant la division euclidienne de $n$ par $m$, on a l'égalité :

$$
n = q m + r \quad \text { avec } \quad 0 \leqslant r < m.
$$

Alors $r = n - qm$ est un multiple commun à $a$ et $b$ positif ou nul et strictement inférieur à $m$. Par définition de $m$, on en déduit $r = 0$ et donc $n = qm$ est un multiple de $m$.

S'il existe deux entiers naturels $m$ et $m'$ vérifiant (\*), alors, comme dans le cas du PGCD, on a $m \mid m'$ et $m' \mid m$ puis $m = m'$.

Théorème 18 Supposons $a \mid bc$ et $a \wedge b = 1$. D'après l'identité de Bézout, il existe deux entiers relatifs $u$ et $v$ tels que $au + bv = 1$, ce qui implique $acu + bcv = c$.

Comme a | bc, on a a | b cv et donc :

$$
a \mid a c u + b c v = c.
$$

Proposition 19 Soit $a_{0}\in\mathbb{Z}$ et $b_{0}\in\mathbb{N}^{*}$ tels que $r=a_{0}/b_{0}$.

1. En notant d le PGCD de $a_{0}$ et $b_{0}$, il existe deux entiers a et b tels que $a_{0} = da$ et $b_{0} = db$. On a directement l'égalité :

$$
r = \frac {a_{0}}{b_{0}} = \frac {d a}{d b} = \frac {a}{b},
$$

et $b$ est strictement positif (car $b_0$ et $d$ le sont). D'autre part, d'après la proposition 10 de la page 648, $a$ et $b$ sont premiers entre eux.

2. Si $r = a' / b'$, alors $ba' = ab'$. Donc $b$ divise $ab'$ ; comme il est premier avec $a$, il divise $b'$. Soit $k \in \mathbb{Z}$ tel que $b' = kb$. En divisant par $b \neq 0$ l'égalité $ba' = akb$, on obtient $a' = ka$, donc $a$ divise $a'$.

3. Si $a' / b'$ est une autre forme irréductible de $r$, alors $b$ divise $b'$ et $b'$ divise $b$ d'après ce qui précède, donc $b = b'$ (ce sont des entiers positifs). On en déduit alors $a = a'$.

### Proposition 20

1. Supposons $a \wedge b = 1$. Tout d'abord, $ab$ est un multiple de $a$ et $b$. Il reste à montrer que :

$$
\forall n \in \mathbb {N} \quad (a \mid n \quad \text { et } \quad b \mid n) \Longrightarrow a b \mid n.
$$

Soit n un multiple de a et b. Alors il existe $k \in IN$ tel que n = ka et b divise donc ka. Comme il est premier avec a, il divise k. En écrivant $k = k' b$, on obtient $n = k'(ab)$.

2. On a $d = a \land b \neq 0$.

Ainsi, on peut écrire $a = da'$ et $b = db'$ avec $a' \wedge b' = 1$. On a alors :

$$
\begin{array}{r l r} a b = d^{2} a^{\prime} b^{\prime} = d^{2} (a^{\prime} \vee b^{\prime}) & & \text {(d'après le point précédent)} \\ = d ((d a^{\prime}) \vee (d b^{\prime})) & & \text {(d'après l'exemple 6 de la page 651)} \\ = d (a \vee b). \end{array}
$$

Proposition 23 Pour tout $n \geqslant 2$, on note $\mathcal{H}_{n}$ la propriété « $n$ est un produit de nombres premiers». Initialisation $\mathcal{H}_{2}$ est vérifiée car 2 est un nombre premier.

Hérédité Soit $n \geqslant 3$ tel que $H_{k}$ soit vérifiée pour tout $k \in [2, n - 1]$.

Si n est un nombre premier, comme pour l'initialisation, il n'y a rien à faire.

Sinon, il existe $(a,b)\in\left[2,n-1\right]^{2}$ tel que n=ab. Par hypothèse de récurrence forte, a et b sont des produits de nombres premiers donc n l'est aussi.

## L4 p. 4, lignes 244-385
Exemple : 4|16 et 4|24 donc 4 doit diviser pgcd(16,24) qui effectivement vaut 8.

<!-- p. 5 -->

$au + bv = 1$

Si $a|bc$ et $\operatorname{pgcd}(a,b) = 1$ alors $a|c$

Démonstration. Comme $d|au$ et $d|bv$ donc $d|au + bv$. Par le théorème de Bézout $d|\mathrm{pgcd}(a,b)$.

### Corollaire 2.

Soient $a, b$ deux entiers. $a$ et $b$ sont premiers entre eux $si$ et seulement $si$ il existe $u, v \in \mathbb{Z}$ tels que

Démonstration. Le sens $\Rightarrow$ est une conséquence du théorème de Bézout.

Pour le sens $\Leftarrow$ on suppose qu'il existe $u, v$ tels que $au + bv = 1$. Comme $\operatorname{pgcd}(a, b)|a$ alors $\operatorname{pgcd}(a, b)|au$. De même $\operatorname{pgcd}(a, b)|bv$. Donc $\operatorname{pgcd}(a, b)|au + bv = 1$. Donc $\operatorname{pgcd}(a, b) = 1$.

### Remarque.

Si on trouve deux entiers $u', v'$ tels que $au' + bv' = d$, cela n'implique pas que $d = \text{pgcd}(a, b)$. On sait seulement alors que $\text{pgcd}(a, b)|d$. Par exemple $a = 12$, $b = 8$ ; $12 \times 1 + 8 \times 3 = 36$ et $\text{pgcd}(a, b) = 4$.

Corollaire 3 (Lemme de Gauss).

Soient $a, b, c \in \mathbb{Z}$.

Exemple : si $4|7 \times c$, et comme 4 et 7 sont premiers entre eux, alors $4|c$.

Démonstration. Comme pgcd(a, b) = 1 alors il existe u, v ∈ Z tels que au + bv = 1. On multiplie cette égalité par c pour obtenir acu + bcv = c. Mais a|acu et par hypothèse a|bcv donc a divise acu + bcv = c.

### 2.3. Équations $ax + by = c$

Proposition 1.

Considérons l'équation

$$
a x + b y = c\tag{E}
$$

$où a, b, c \in Z.$

1. L'équation (E) possède des solutions $(x,y)\in\mathbb{Z}^{2}$ si et seulement si pgcd(a,b)|c.

2. Si pgcd(a, b)|c alors il existe même une infinité de solutions entières et elles sont exactement les $(x, y) = (x_{0} + \alpha k, y_{0} + \beta k)$ avec $x_{0}, y_{0}, \alpha, \beta \in Z$ fixés et k parcourant Z.

Le premier point est une conséquence du théorème de Bézout. Nous allons voir sur un exemple comment prouver le second point et calculer explicitement les solutions. Il est bon de refaire toutes les étapes de la démonstration à chaque fois.

### Exemple 10.

Trouver les solutions entières de

$$
161 x + 368 y = 115\tag{E}
$$

- Première étape. Y a-t-il des solutions ? L'algorithme d'Euclide. On effectue l'algorithme d'Euclide pour calculer le pgcd de $a = 161$ et $b = 368$.

$$
\begin{array}{r c l r c l r} 3 6 8 & = & 1 6 1 & \times & 2 & + & 4 6 \\ 1 6 1 & = & 4 6 & \times & 3 & + & 2 3 \\ 4 6 & = & 2 3 & \times & 2 & + & 0 \end{array}
$$

Donc pgcd(368, 161) = 23. Comme 115 = 5 × 23 alors pgcd(368, 161)|115. Par le théorème de Bézout, l'équation (E) admet des solutions entières.

- Deuxième étape. Trouver une solution particulière : la remontée de l'algorithme d'Euclide. On effectue la remontée de l'algorithme d'Euclide pour calculer les coefficients de Bézout.

$$
\begin{array}{r c l r c l r c l} & & & & & & 2 3 & = & \left| \begin{array}{l} 1 6 1 \times 7 + 368 \times (-3) \\ 1 6 1 + (3 6 8 - 2 \times 1 6 1) \times (-3) \end{array} \right. \\ 3 6 8 & = & 1 6 1 & \times & 2 & + & 4 6 \\ 1 6 1 & = & 4 6 & \times & 3 & + & 2 3 \\ 4 6 & = & 2 3 & \times & 2 & + & 0 \end{array} \qquad \qquad \begin{array}{r c l} 2 3 & = & 1 6 1 - 3 \times 4 6 \\ 2 3 & = & 1 6 1 - 3 \times 4 6 \end{array}
$$

<!-- p. 6 -->
On trouve donc $161 \times 7 + 368 \times (-3) = 23$. Comme $115 = 5 \times 23$ en multipliant par 5 on obtient :

$$
161 \times 3 5 + 368 \times (-1 5) = 115
$$

Ainsi $(x_{0}, y_{0}) = (35, -15)$ est une solution particulière de (E).

- Troisième étape. Recherche de toutes les solutions. Soit $(x,y)\in \mathbb{Z}^2$ une solution de (E). Nous savons que $(x_0,y_0)$ est aussi solution. Ainsi :

$$
161 x + 368 y = 1 1 5 \quad \text { et } \quad 1 6 1 x_{0} + 368 y_{0} = 115
$$

(on n'a aucun intérêt à remplacer $x_0$ et $y_0$ par leurs valeurs). La différence de ces deux égalités conduit à

$$
\begin{array}{r l} & 161 \times (x - x_{0}) + 368 \times (y - y_{0}) = 0 \\ \Longrightarrow & 23 \times 7 \times (x - x_{0}) + 23 \times 1 6 \times (y - y_{0}) = 0 \\ \Longrightarrow & 7 (x - x_{0}) = -1 6 (y - y_{0}) \quad (*) \end{array}
$$

Nous avons simplifié par 23 qui est le pgcd de 161 et 368. (Attention, n'oubliez surtout pas cette simplification, sinon la suite du raisonnement serait fausse.)

Ainsi $7|16(y-y_{0})$, or pgcd(7,16)=1 donc par le lemme de Gauss $7|y-y_{0}$. Il existe donc $k\in Z$ tel que $y-y_{0}=7\times k$. Repartant de l'équation (\*): $7(x-x_{0})=-16(y-y_{0})$. On obtient maintenant $7(x-x_{0})=-16\times7\times k$. D'où $x-x_{0}=-16k$. (C'est le même k pour x et pour y.) Nous avons donc $(x,y)=(x_{0}-16k,y_{0}+7k)$. Il n'est pas dur de voir que tout couple de cette forme est solution de l'équation (E). Il reste donc juste à substituer $(x_{0},y_{0})$ par sa valeur et nous obtenons :

Les solutions entières de $161x + 368y = 115$ sont les $(x, y) = (35 - 16k, -15 + 7k)$, k parcourant Z.

Pour se rassurer, prenez une valeur de k au hasard et vérifiez que vous obtenez bien une solution de l'équation.

### 2.4. ppcm

Définition 4.

Le $\operatorname{ppcm}(a,b)$ (plus petit multiple commun) est le plus petit entier $\geqslant 0$ divisible par a et par b.

Par example ppcm(12,9) = 36.

Le pgcd et le ppcm sont liés par la formule suivante :

Proposition 2.

Si $a, b$ sont des entiers (non tous les deux nuls) alors

$$
\operatorname{pgcd} (a, b) \times p p c m (a, b) = | a b |
$$

Démonstration. Posons $d = \gcd(a, b)$ et $m = \frac{|ab|}{\gcd(a, b)}$. Pour simplifier on suppose $a > 0$ et $b > 0$. On écrit $a = da'$ et $b = db'$. Alors $ab = d^2a'b'$ et donc $m = da'b'$. Ainsi $m = ab' = a'b$ est un multiple de $a$ et de $b$.

Il reste à montrer que c'est le plus petit multiple. Si n est un autre multiple de a et de b alors $n = ka = \ell b$ donc $kda' = \ell db'$ et $ka' = \ell b'$. Or $\gcd(a', b') = 1$ et $a'|\ell b'$ donc $a'|\ell$. Donc $a'b|\ell b$ et ainsi $m = a'b|\ell b = n$. ☐

Voici un autre résultat concernant le ppcm qui se démontre en utilisant la décomposition en facteurs premiers :

Proposition 3.

Si a|c et b|c alors $\text{ppcm}(a, b)|c$.

Il serait faux de penser que $ab|c$. Par exemple 6|36, 9|36 mais $6 \times 9$ ne divise pas 36. Par contre $\mathrm{ppcm}(6,9) = 18$ divise bien 36.

Mini-exercices.

1. Calculer les coefficients de Bézout correspondant à pgcd(560, 133), pgcd(12121, 789).

2. Montrer à l'aide d'un corollaire du théorème de Bézout que $\gcd(a, a + 1) = 1$.

3. Résoudre les équations : $407x + 129y = 1$ ; $720x + 54y = 6$ ; $216x + 92y = 8$.
