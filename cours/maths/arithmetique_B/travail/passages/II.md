# Dossier de la partie II

## Plan

I. Divisibilité et division euclidienne
II. PGCD et théorème de Bézout
  A. PGCD de deux entiers
    1. Définition et premiers calculs
    2. Algorithme d'Euclide
    3. Caractérisation par la divisibilité
  B. Coefficients de Bézout
    1. Existence et conséquences
    2. Calcul par remontée de l'algorithme d'Euclide
  C. Entiers premiers entre eux
    1. Définition et théorème de Bézout
    2. Réduction à des entiers premiers entre eux
    3. Produits et puissances
  D. Extension à un nombre fini d'entiers
    1. PGCD d'une famille finie
    2. Entiers premiers entre eux dans leur ensemble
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
| II, III | restes successifs de l'algorithme d'Euclide | r_0 = a, r_1 = b, r_2, …, r_N | a_0, a_1, …, a_N et c, d, e (L3) ; r_1, r_2, … décalés d'un rang (L4) |
| II, III | quotients successifs de l'algorithme d'Euclide | q_1, …, q_N | |
| II, III, IV | quotients de a et b par leur PGCD | a', b' | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | toutes | R2, R12 | Deux conventions, aucune erreur : 𝒟(a) = diviseurs dans ℕ (L1 p.2) ou dans ℤ (L3 p.2) ; programme : diviseurs dans ℕ, sans notation. Retenu : 𝒟(a) = diviseurs dans ℤ ; écrire « diviseurs positifs » ou 𝒟(a) ∩ ℕ pour les listes et les dénombrements. Le PGCD et l'égalité 𝒟(a) ∩ 𝒟(b) = 𝒟(a ∧ b) ne dépendent pas du choix. |
| C2 | II, III | R34, R33, R72, R52 | Deux conventions, aucune erreur : le PGCD de 0 et 0 n'est pas défini (L1 p.3, L4 p.2, programme : l'un au moins est non nul) ou vaut 0 par convention (L3 p.4). Retenu : définition pour des entiers non tous les deux nuls, puis convention 0 ∧ 0 = 0 énoncée comme telle ; préciser quand un énoncé s'en sert. |
| D2 | toutes | - | La source L2 ne porte que sur les polynômes et les fractions rationnelles : entièrement écartée à la demande de l'utilisatrice, aucune notion ni comparaison avec les polynômes. |
| D3 | II, III | R35, R46, R53, R90 | Ordre imposé : algorithme d'Euclide, caractérisation, Bézout, premiers entre eux, puis Gauss et PPCM. Ne pas utiliser les nombres premiers avant la partie IV. |
| D4 | II, IV | R35, R124 | Deux énoncés portent le nom « lemme d'Euclide » : le réserver à R124 (nombre premier divisant un produit) ; nommer R35 « lemme de l'algorithme d'Euclide ». |
| D6 | toutes | - | Supprimer les renvois aux pages et aux numéros des livres sources (« page 644 », « théorème 6 », « section 2.3 ») : renvoyer à l'énoncé du cours. |
| N1 | II, III | R39, R61, R62, R55 | Changement de lettres : restes successifs r_0 = a, r_1 = b, puis r_{k-1} = q_k r_k + r_{k+1}, le PGCD étant r_N. Le premier reste noté r_1 dans L4 devient r_2 ; les lettres c, d, e de l'exemple 19 et 7 deviennent r_2, r_3, r_4. |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-414 | tous les entiers sont des entiers naturels ; 𝒟(a) y désigne les diviseurs dans ℕ |
| L3:l27-993 | les entiers sont relatifs sauf mention contraire ; 𝒟(a) désigne les diviseurs dans ℤ |
| L3:l130-252 | a et b sont deux entiers naturels non tous les deux nuls |
| L3:l253-407 | a et b sont des entiers relatifs ; leur PGCD est celui de leurs valeurs absolues |
| L3:l410-489 | famille finie d'entiers relatifs non tous nuls ; on peut supposer tous les entiers non nuls |
| L3:l1059-1088 | a et b sont des entiers naturels |
| L4:l89-162 | a et b sont deux entiers non tous les deux nuls |

## Énoncés des autres parties (pour les renvois)

R7 transitivité de la divisibilité
R8 si a divise b et c, alors a divise b + c
R9 tout diviseur commun à a et b divise au + bv
R10 simplification par un entier non nul : bn divise an si et se
R11 si a est non nul et si b divise a, alors valeur absolue de b
R13 a divise b et b divise a si et seulement si a et b ont même
R17 théorème de la division euclidienne dans ℤ
R25 b divise a si et seulement si le reste est nul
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

ERREUR | R38 | - | L1 p.4 | return a placé dans la boucle while | sortir return a de la boucle : corps « (a,b) = (b,a%b) » indenté sous while, puis return a au niveau du while | L1 p.4 et L3 p.5 : il faut recommencer jusqu'à b nul
ERREUR | R38 | - | L3 p.5 | return a placé dans la boucle while | même correction que pour L1 p.4 | texte de L3 p.5
ERREUR | R41 | - | L4 p.3 | à chaque étape le reste est plus petit que le quotient | le reste est plus petit que le diviseur | théorème de la division euclidienne, L4 p.1
ERREUR | R83 | - | L3 p.9 | a_1 ∧ a_1 ∧ … ∧ a_{k+1} | a_1 ∧ a_2 ∧ … ∧ a_{k+1} | L3 p.9, principe de démonstration de la proposition 15
ERREUR | R84 | - | L3 p.21 | k + 1 entiers non nuls a_1, a_1, …, a_{k+1} | a_1, a_2, …, a_{k+1} | même preuve, ligne suivante
ERREUR | R84 | - | L3 p.21 | l'identité de Bézout (théorème 9) donne d'v + a_{k+1}u = d | c'est le théorème 8 (coefficients de Bézout pour un PGCD quelconque) | L3 p.6
ERREUR | R68 | - | L4 p.5 | formule au + bv = 1 séparée de l'énoncé du corollaire 2 | la replacer après « il existe u, v tels que » | preuve du corollaire 2, L4 p.5

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R26 | existence d'un plus grand diviseur commun | proposition + preuve | L1:l79-83,L3:l132-136 | II.A.1 | garder L3 |
| R27 | PGCD de deux entiers naturels non tous les deux nuls | définition | L1:l85-89,L3:l138-142 | II.A.1 | garder L3, signaler la notation pgcd(a, b) |
| R28 | PGCD de deux entiers relatifs | définition | L3:l253-261,L4:l91-93 | II.A.1 | mixte : le plus grand diviseur commun (L4) est aussi le PGCD des valeurs absolues (L3) |
| R29 | un PGCD est toujours supérieur ou égal à 1 | remarque | L1:l91-93,L3:l152 | II.A.1 | garder L3 |
| R30 | PGCD de 12 et 15 par les listes de diviseurs | exemple | L1:l95,L3:l146 | II.A.1 | garder L3 |
| R31 | PGCD de 21 et 14, de 12 et 32, de 21 et 26 | exemple | L4:l95-97 | II.A.1 | garder L4 |
| R32 | PGCD de a et 0 | exemple | L1:l99,L3:l148,L4:l101 | II.A.1 | mixte |
| R33 | PGCD de a et ka, PGCD de a et 1 | exemple | L4:l99-101 | II.A.1 | garder L4 ; à compléter : prendre a > 0, ou a ≥ 0 avec la convention R34 |
| R34 | convention : le PGCD de 0 et 0 vaut 0 | remarque | L3:l182-186 | II.A.1 | contradiction C2 |
| R35 | lemme d'Euclide pour le reste : a et b ont les mêmes diviseurs communs que b et r | lemme + preuve | L1:l126-132,l351-357,L3:l156-162,l1053-1057 | II.A.2 | garder L3 |
| R36 | PGCD de a et b égal au PGCD de b et r, par double inclusion des diviseurs communs | preuve | L4:l105-111,l115-120 | II.A.2 | autre preuve de R35 |
| R37 | le PGCD de a et b est celui de b et a - qb pour tout entier q | remarque | L4:l113 | II.A.2 | garder L4 |
| R38 | algorithme d'Euclide et programme Python | méthode | L1:l124,l134-141,L3:l229-238 | II.A.2 | mixte ; indentation du programme à rétablir (voir ERREUR) |
| R39 | écriture de l'algorithme d'Euclide par divisions successives | méthode | L4:l122-138 | II.A.2 | garder L4, indices décalés selon N1 |
| R40 | algorithme d'Euclide : cas b = 0 et cas a < b | remarque | L3:l243-247 | II.A.2 | garder L3 |
| R41 | terminaison de l'algorithme d'Euclide | remarque | L1:l143-145,L3:l249,L4:l140 | II.A.2 | mixte |
| R42 | le PGCD est le dernier reste non nul | propriété | L1:l147,L3:l251,L4:l124,l136-138 | II.A.2 | mixte |
| R43 | PGCD de 782 et 221 par l'algorithme d'Euclide | exemple | L1:l149-163 | II.A.2 | garder L1 |
| R44 | PGCD de 600 et 124 par l'algorithme d'Euclide | exemple | L4:l142-150 | II.A.2 | garder L4 |
| R45 | PGCD de 9945 et 3003 par l'algorithme d'Euclide | exemple | L4:l152-162 | II.A.2 | garder L4 |
| R46 | les diviseurs communs à a et b sont exactement les diviseurs de leur PGCD | théorème + preuve | L3:l164-174,l178-180,l1060-1076 | II.A.3 | garder L3 |
| R47 | le PGCD est le seul entier strictement positif vérifiant cette équivalence | proposition + preuve | L3:l170-176,l1078 | II.A.3 | garder L3 |
| R48 | caractérisation du PGCD de deux entiers relatifs | propriété | L3:l263-267 | II.A.3 | garder L3 |
| R49 | prouver qu'un entier est le PGCD : diviseur commun que tout diviseur commun divise | méthode | L3:l189-195 | II.A.3 | garder L3 |
| R50 | PGCD de ka et kb | proposition + preuve | L3:l197-211,l1080-1088 | II.A.3 | garder L3 |
| R51 | le PGCD est le plus grand diviseur commun pour l'ordre naturel et pour la divisibilité | remarque | L3:l213-225 | II.A.3 | garder L3 |
| R52 | cas a = b = 0 : 0 est le plus grand diviseur commun pour la divisibilité seulement | remarque | L3:l227 | II.A.3 | garder L3 |
| R53 | existence des coefficients de Bézout | théorème + preuve | L3:l269-277,l283,l1090-1112,L4:l201-209 | II.B.1 | garder L3 |
| R54 | couple de coefficients de Bézout | définition | L3:l273-279,L4:l211 | II.B.1 | garder L3 |
| R55 | existence des coefficients de Bézout en remontant l'algorithme d'Euclide | preuve | L4:l203-211,L3:l291-293,l322-340 | II.B.1 | autre preuve de R53, idée donnée par L4 et calcul général par L3 |
| R56 | un couple de coefficients de Bézout n'est pas unique | remarque | L3:l285,L4:l211 | II.B.1 | garder L3 |
| R57 | au + bv = d n'entraîne pas que d est le PGCD, seulement que le PGCD divise d | mise en garde | L4:l264-266 | II.B.1 | garder L4 |
| R58 | tout diviseur commun à a et b divise leur PGCD, par Bézout | preuve | L4:l241-243,l254 | II.B.1 | autre preuve de R46 (sens direct seulement) |
| R59 | 4 divise 16 et 24, donc divise leur PGCD 8 | exemple | L4:l245 | II.B.1 | garder L4 |
| R60 | obtenir des coefficients de Bézout en remontant l'algorithme d'Euclide | méthode | L3:l289-293,L4:l211 | II.B.2 | garder L3 |
| R61 | coefficients de Bézout de 19 et 7 | exemple | L3:l296-318 | II.B.2 | garder L3, lettres selon N1 |
| R62 | remontée générale de l'algorithme d'Euclide | méthode | L3:l322-340 | II.B.2 | garder L3, lettres selon N1 |
| R63 | coefficients de Bézout de 600 et 124 | exemple | L4:l213-221 | II.B.2 | garder L4 |
| R64 | reformater chaque ligne de la remontée et vérifier le résultat final | méthode | L4:l223-227 | II.B.2 | garder L4 |
| R65 | coefficients de Bézout de 9945 et 3003 | exemple | L4:l229-237 | II.B.2 | garder L4 ; à compléter : les deux lignes intermédiaires de la remontée sont laissées en pointillés |
| R66 | entiers premiers entre eux | définition | L3:l343-347,L4:l166-168 | II.C.1 | garder L3 |
| R67 | si a et b sont premiers entre eux, tout diviseur de a est premier avec tout diviseur de b | propriété | L3:l349 | II.C.1 | garder L3 |
| R68 | théorème de Bézout : a et b premiers entre eux si et seulement si au + bv = 1 pour certains u et v | théorème + preuve | L3:l351-353,l1114-1118,L4:l250,l256-258 | II.C.1 | garder L3 |
| R69 | théorème de Bézout : réciproque en faisant diviser au + bv par le PGCD | preuve | L4:l250,l256-262 | II.C.1 | autre preuve de R68 |
| R70 | deux entiers consécutifs sont premiers entre eux | exemple | L3:l357-365 | II.C.1 | garder L3 |
| R71 | deux entiers consécutifs sont premiers entre eux, sans Bézout | preuve | L4:l170-172 | II.C.1 | autre preuve de R70 |
| R72 | a = da' et b = db' avec a' et b' premiers entre eux | proposition + preuve | L3:l369-375,l1120-1124,L4:l174-182 | II.C.2 | garder L3 ; le cas a = b = 0 utilise la convention R34 |
| R73 | se ramener à deux entiers premiers entre eux en divisant par le PGCD | méthode | L3:l379,L4:l174 | II.C.2 | garder L3 |
| R74 | réciproque : si a = ka' et b = kb' avec a' et b' premiers entre eux, alors k est le PGCD | remarque | L3:l381 | II.C.2 | garder L3 |
| R75 | un entier premier avec b et avec c est premier avec bc | proposition + preuve | L3:l383-391,l1127-1135 | II.C.3 | garder L3 |
| R76 | un produit est premier avec a si et seulement si chacun de ses facteurs l'est | corollaire + preuve | L3:l393-399,l1137-1141 | II.C.3 | garder L3 |
| R77 | des puissances de deux entiers premiers entre eux sont premières entre elles | corollaire | L3:l401-407 | II.C.3 | garder L3 ; la source ne donne pas de preuve (appliquer R76 deux fois) |
| R78 | PGCD d'un nombre fini d'entiers non tous nuls | définition | L3:l410-414,l436-438 | II.D.1 | garder L3 |
| R79 | existence du PGCD d'un nombre fini d'entiers | remarque | L3:l416-418 | II.D.1 | garder L3 |
| R80 | PGCD d'un seul entier | remarque | L3:l420 | II.D.1 | garder L3 |
| R81 | supprimer les entiers nuls ne change pas le PGCD | remarque | L3:l422 | II.D.1 | garder L3 |
| R82 | les diviseurs communs à une famille finie sont les diviseurs de son PGCD | proposition + preuve | L3:l424-434,l1143-1175 | II.D.1 | garder L3 |
| R83 | calcul du PGCD de proche en proche | propriété | L3:l440-446 | II.D.1 | garder L3 ; prouvé dans R82 ; indice à corriger (voir ERREUR) |
| R84 | identité de Bézout pour une famille finie | proposition + preuve | L3:l448-464,l1177-1193 | II.D.1 | garder L3 |
| R85 | entiers premiers entre eux dans leur ensemble | définition | L3:l469-471 | II.D.2 | garder L3 |
| R86 | entiers premiers entre eux deux à deux | définition | L3:l473 | II.D.2 | garder L3 |
| R87 | premiers entre eux deux à deux entraîne dans leur ensemble, réciproque fausse | mise en garde | L3:l473-475 | II.D.2 | garder L3 |
| R88 | 6, 10 et 15 sont premiers entre eux dans leur ensemble mais pas deux à deux | exemple | L3:l477 | II.D.2 | garder L3 |
| R89 | premiers entre eux dans leur ensemble si et seulement si une combinaison entière vaut 1 | proposition + preuve | L3:l481-489 | II.D.2 | garder L3 |

# Extraits des sources

## L1 p. 3, lignes 71-107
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

## L1 p. 4, lignes 116-171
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

## L1 p. 8, lignes 343-365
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

Sinon, il existe $(a,b)\in\left[2,n-1\right]^{2}$ tel que n=ab. Par hypothèse de récurrence forte, a et b sont des produits de nombres premiers donc n l'est aussi.

## L3 p. 3, lignes 124-497
Étant donné $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$, on a $b \mid a$ si, et seulement si, le reste de la division euclidienne de $a$ par $b$ est nul.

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
a u + b v = a \wedge b.
$$

Un tel $(u,v)$ est appelé un couple de coefficients de Bézout de a et b.

-Démonstration page 660-

Principe de démonstration. Quitte à remplacer $a$ par $|a|$ et $b$ par $|b|$, il suffit de traiter le cas où $a$ et $b$ sont des entiers naturels. On démontre l'existence de $u$ et $v$ par une récurrence sur $b$ similaire à celle du théorème 6 de la page 644 : si $a = bq + r$ et si l'on dispose d'un couple $(u', v')$ tel que $bu' + rv' = d$, où $d = a \wedge b = b \wedge r$, alors on trouve facilement $u$ et $v$ tels que $au + bv = d$.

Remarque Il n'y a pas unicité d'un tel couple de coefficients de Bézout. En effet, si $(u,v)$ est un tel couple, alors $(u-b,v+a)$ en est un autre car $a(u-b)+b(v+a)=d$.

### Obtention des coefficients de Bézout par l'algorithme d'Euclide

Comme on l'a vu dans la démonstration précédente, lorsque l'on connaît un couple de coefficients de Bézout de b et r, avec $a = bq + r$, on connaît un couple de coefficients de Bézout de a et b.

Dans l'algorithme d'Euclide, il suffit donc de remonter les calculs en partant de la fin.

<!-- p. 7 -->
Ex. 3. Soit a = 19 et b = 7.

- La première division euclidienne s'écrit $a = bq_{1} + c$, avec $q_{1} = 2$ et $c = 5$.

- La deuxième est $b = cq_2 + d$, avec $q_2 = 1$ et $d = 2$.

- Enfin, $c = dq_3 + e$, avec $q_3 = 2$ et $e = 1$.

Le PGCD de a et b est donc 1.

- On écrit alors $1 = c - 2d$.

- Mais, $d = b - c$, ce qui donne $1 = c - 2(b - c) = -2b + 3c$.

- Enfin, $c = a - 2b$, donc $1 = -2b + 3(a - 2b) = 3a - 8b$.

$$
\begin{array}{cc} 1 9 = 2 \times 7 + ⑤ & 1 = \quad 3 \times 1 9 - 8 \times 7 \\ 7 = 1 \times 5 + ② & 1 = -2 \times 7 + 3 \times ⑤ \\ 5 = 2 \times 2 + 1 & 1 = \quad 1 \times 5 - 2 \times ② \end{array}
$$

(Dans les équations de droite, on remplace l'entier entouré par la valeur tirée de l'équation de gauche correspondante.)

Pour généraliser l'exemple, notons $(a_{0}, a_{1}, a_{2}, a_{3}, a_{4})$ à la place de $(a, b, c, d, e)$. Les divisions euclidiennes s'écrivent alors :

$$
a_{0} = q_{1} a_{1} + a_{2} \qquad a_{1} = q_{2} a_{2} + a_{3} \quad \mathrm{et} \quad a_{2} = q_{3} a_{3} + a_{4}.
$$

Pour trouver le PGCD et un couple de coefficients de Bézout de deux entiers $a$ et $b$, on peut utiliser l'algorithme suivant. On pose $a_0 = a$, $a_1 = b$ et l'on effectue les divisions euclidiennes successives de $a_{k-1}$ par $a_k$ jusqu'à obtenir un reste nul :

$$
\begin{array}{c} {a_{0} = q_{1} a_{1} + a_{2}} \\ {a_{1} = q_{2} a_{2} + a_{3}} \\ \vdots \\ {a_{N - 3} = q_{N - 2} a_{N - 2} + a_{N - 1}} \\ {a_{N - 2} = q_{N - 1} a_{N - 1} + a_{N}} \\ {a_{N - 1} = q_{N} a_{N} + a_{N + 1} \qquad \mathrm{avec} \qquad a_{N + 1} = 0.} \end{array}
$$

Le PGCD de $a$ et $b$ est donc $d = a_{N}$ ; l'avant-dernière équation donne immédiatement $a_{N} = a_{N-2} - q_{N-1} a_{N-1}$ soit :

$$
d = u_{N - 1} a_{N - 2} + v_{N - 1} a_{N - 1} \quad \text { avec } \quad (u_{N - 1}, v_{N - 1}) = (1,-q_{N - 1}).
$$

En utilisant l'équation précédente, on peut exprimer $a_{N-1}$ en fonction de $a_{N-3}$ et $a_{N-2}$, ce qui donne une nouvelle relation du type $d = u_{N-2} a_{N-3} + v_{N-2} a_{N-2}$. De proche en proche, on arrive ainsi à la relation de Bézout $d = u_{1} a_{0} + v_{1} a_{1}$ que l'on cherchait.

<!-- p. 8 -->
### 6 Entiers premiers entre eux

Définition 4

Les entiers relatifs $a$ et $b$ sont premiers entre eux si le seul diviseur positif commun à $a$ et $b$ est 1, c'est-à-dire si $a \wedge b = 1$.

Il est immédiat que si deux entiers $a$ et $b$ sont premiers entre eux, alors tout diviseur de $a$ est premier avec tout diviseur de $b$.

Théorème 9 (Identité de Bézout)

Les entiers relatifs $a$ et $b$ sont premiers entre eux si, et seulement s'il existe $(u,v)\in\mathbb{Z}^{2}$ tel que $au+bv=1$.

Ex. 4. Deux entiers consécutifs sont premiers entre eux. En effet, si $n \in \mathbb{Z}$, on peut écrire :

$$
1 = 1 \times (n + 1) + (-1) \times n,
$$

ce qui constitue une identité de Bézout et permet de conclure.

Proposition 10

Soit $(a,b)\in \mathbb{Z}^2$ et $d = a\wedge b$

Alors il existe deux entiers $a'$ et $b'$ premiers entre eux tels que $a = da'$ et $b = db'$. Démonstration page 660.

Principe de démonstration. L'existence est immédiate. Pour montrer que $a'$ et $b'$ sont premiers entre eux, on utilise une relation de Bézout entre $a$ et $b$.

Exo 17.2

Point méthode Soit $a$ et $b$ deux entiers non tous les deux nuls. On peut se ramener à deux entiers premiers entre eux en considérant $a' = \frac{a}{a \wedge b}$ et $b' = \frac{b}{a \wedge b}$.

Remarque Réciproquement, si $a = ka'$ et $b = kb'$, avec $a' \wedge b' = 1$ et $k \in \mathbb{N}^*$, alors $a \wedge b = k$ d'après la proposition 7 de la page 645.

Proposition 11

Soit $a$, $b$ et $c$ trois entiers relatifs. Si $a \wedge b = a \wedge c = 1$, alors $a \wedge (bc) = 1$

Principe de démonstration.

Multiplier les identités de Bézout correspondant aux couples $(a, b)$ et $(a, c)$.

Corollaire 12

Un produit est premier avec un entier $a$ si, et seulement si, chacun de ses facteurs est premier avec $a$.

Principe de démonstration. Récurrence sur le nombre de facteurs.

Çorollaire 13

Si $a$ et $b$ sont deux entiers relatifs premiers entre eux, alors on $a$ :

$$
\forall (m, n) \in \mathbb {N}^{2} \quad a^{m} \wedge b^{n} = 1.
$$

<!-- p. 9 -->
### 7 Extension à un nombre fini d'entiers

Définition 5

Soit $k \in \mathbb{N}^*$ et $(a_1, \ldots, a_k) \in \mathbb{Z}^k \setminus \{(0, 0, \ldots, 0)\}$. Le PGCD de $a_1, \ldots, a_k$ est le plus grand diviseur positif commun à tous les $a_i$.

### Remarques

- L'existence est justifiée par le fait que l'ensemble des diviseurs positifs communs à tous les $a_{i}$ est non vide (puisqu'il contient 1), et majoré, par exemple par $\max(|a_{1}|, \ldots, |a_{k}|)$.

- Lorsque $k = 1$, le PGCD est évidemment $d = |a_1|$.

- Il est clair que si l'un des $a_i$ est nul, on peut le supprimer de la famille sans changer le PGCD, puisque tout entier est un diviseur de 0. On pourra donc dans la suite se limiter au cas où tous les $a_i$ sont non nuls.

Proposition 14

Soit $(a_{1},\ldots ,a_{k})\in \mathbb{Z}^{k}\setminus \{(0,\dots ,0)\}$ et $d$ leur PGCD. On a:

$$
\mathcal {D} (d) = \bigcap_{i = 1}^{k} \mathcal {D} (a_{i}).
$$

.Démonstration page 661.

Principe de démonstration. Récurrence sur $k$ après s'être ramené à des entiers tous non nuls. On montre que le PGCD de $(a_{1}, a_{2}, \ldots, a_{k+1})$ est $d' \wedge a_{k+1}$, où $d'$ est le PGCD de $(a_{1}, \ldots, a_{k})$.

Notation Soit $(a_{1},\ldots ,a_{k})\in \mathbb{Z}^{k}\setminus \{(0,\dots ,0)\}$

On note $a_{1} \wedge \cdots \wedge a_{k}$ ou $\bigwedge_{i=1}^{k} a_{i}$ leur PGCD.

La démonstration précédente montre que lorsque $a_{1},\ldots,a_{k+1}$ sont tous non nuls, alors :

$$
a_{1} \wedge a_{1} \wedge \dots \wedge a_{k + 1} = (a_{1} \wedge \dots \wedge a_{k}) \wedge a_{k + 1},
$$

ce qui permet de calculer le PGCD par récurrence.

Proposition 15

Soit $(a_{1},\ldots ,a_{k})\in \mathbb{Z}^{k}\setminus \{(0,\dots ,0)\}$ et $d$ leur PGCD.

On a l'identité de Bézout :

$$
\exists (u_{1}, \dots , u_{k}) \in \mathbb {Z}^{k} d = a_{1} u_{1} + \dots + a_{k} u_{k}.
$$

.Démonstration page 661.

Principe de démonstration. Par récurrence en utilisant la relation :

$$
\left(a_{1} \wedge \dots \wedge a_{k}\right) \wedge a_{k + 1} = a_{1} \wedge \dots \wedge a_{k + 1}.
$$

<!-- p. 10 -->
### Chapitre 17. Arithmétique dans Z

Définition 6

Les entiers $a_{1},\ldots,a_{k}$ sont premiers entre eux dans leur ensemble s'ils n'ont pas de diviseurs communs autres que 1 ou $-1$, c'est-à-dire si leur PGCD est égal à 1.

Attention Soit $k \geqslant 2$ et $(a_1, \ldots, a_k) \in \mathbb{Z}^k$. Ne pas confondre la propriété « les entiers $a_1, \ldots, a_k$ sont premiers entre eux dans leur ensemble » avec le fait que les entiers $a_i$ soient premiers entre eux deux à deux, c'est-à-dire que $\forall (i, j) \in [1, k]^2$ $i \neq j \Longrightarrow a_i \wedge a_j = 1$.

Il est clair que si les $a_{i}$ sont premiers entre eux deux à deux, alors ils sont premiers entre eux dans leur ensemble, mais la réciproque est fausse.

Ex. 5. En prenant $a = 6$, $b = 10$ et $c = 15$, on a $a \wedge b \wedge c = 1$ tandis que $a \wedge b = 2$, $a \wedge c = 3$ et $b \wedge c = 5$.

### Proposition 16 (Identité de Bézout)

Les entiers $a_{1},\ldots,a_{k}$ sont premiers entre eux dans leur ensemble si, et seulement s'il existe une famille $(u_{i})_{1\leqslant i\leqslant k}$ d'entiers relatifs telle que :

$$
\sum_{i = 1}^{k} u_{i} a_{i} = 1.
$$

Démonstration. L'implication directe est une conséquence de la proposition 15 de la page précédente. La réciproque est évidente.

### 8 PPCM

Définition 7

Le PPCM de deux entiers naturels non nuls $a$ et $b$, noté $a \vee b$, est le plus petit des multiples strictement positifs communs à $a$ et $b$.

Démonstration. L'ensemble des multiples strictement positifs communs à $a$ et $b$ est une partie de IN, non vide car elle contient $a b$, ce qui justifie l'existence de son plus petit élément. $\square$

## L3 p. 19, lignes 1045-1201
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
a = b q + r \quad \text { avec } \quad 0 \leqslant r < b.
$$

D'après le lemme 5 de la page 644, on a donc $d = b \wedge r$ et la propriété $H_r$ montre qu'il existe $(u', v') \in \mathbb{Z}^2$ tel que :

$$
b u^{\prime} + r v^{\prime} = d.
$$

On a donc :

$$
b u^{\prime} + (a - b q) v^{\prime} = d,
$$

ce qui donne $au + bv = d$ avec $u = v'$ et $v = u' - q v'$. D'où $H_b$.

### Théorème 9

- Si $a$ et $b$ sont premiers entre eux, alors $a \wedge b = 1$ et, d'après le théorème 8 de la page 646, il existe $(u, v) \in \mathbb{Z}^2$ tel que $au + bv = a \wedge b = 1$.

- S'il existe deux entiers relatifs $u$ et $v$ tels que $au + bv = 1$, alors tout diviseur commun à $a$ et $b$ divise $au + bv$ donc est égal à 1 ou à -1. On en déduit que $a$ et $b$ sont premiers entre eux.

### Proposition 10

- Dans le cas où $(a, b) = (0, 0)$, on choisit $a' = b' = 1$ et l'on a directement $a' \wedge b' = 1 \wedge 1 = 1$.

- Sinon, comme $d$ divise $a$ et $b$, il est clair qu'il existe $a'$ et $b'$ tels que $a = da'$ et $b = db'$. Puisque $d$ est le PGCD de $a$ et $b$, il existe $u$ et $v$ entiers tels que $d = au + bv$. Comme $a$ ou $b$ est non nul, on a $d \neq 0$ donc $1 = a'u + b'v$, puis $a' \wedge b' = 1$.

<!-- p. 21 -->
Proposition 11 Supposons $a \wedge b = 1$ et $a \wedge c = 1$.

D'après l'identité de Bézout, il existe $(u,v,u',v')\in\mathbb{Z}^{4}$ tel que :

$$
a u + b v = 1 \qquad \mathsf {e t} \qquad a u^{\prime} + c v^{\prime} = 1.
$$

En multipliant membre à membre ces deux égalités, on obtient alors immédiatement une relation du type $aU + bcV = 1$, avec U et V entiers, ce qui prouve que a et bc sont premiers entre eux.

Corollaire 12 Si un entier $a$ est premier avec un produit $c = b_{1} \cdots b_{k}$, il est premier avec tous les $b_{i}$ puisque ce sont des diviseurs de $c$. Pour la réciproque, démontrons par récurrence sur $k$ la propriété $H_{k}$ : « Si $b_{1}, \ldots, b_{k}$ sont des entiers premiers avec $a$, alors $b_{1} \cdots b_{k}$ est premier avec $a$. »

- La propriété $H_{1}$ est évidente.

- Soit $k \in \mathbb{N}^*$ ; supposons $H_k$. Soit $b_1, \ldots, b_{k+1}$ premiers avec $a$. L'hypothèse $H_k$, nous dit que $b_1 \cdots b_k$ est premier avec $a$. Comme $b_{k+1}$ est aussi premier avec $a$, le produit $(b_1 \cdots b_k) b_{k+1}$ est premier avec $a$ d'après la proposition précédente. D'où $H_{k+1}$.

Proposition 14 Conformément à la remarque précédente, on peut supposer tous les $a_{i}$ non nuls. Raisonnons par récurrence sur $k$.

- Pour k = 1, le résultat est trivial.

- Soit $k \in \mathbb{N}^*$. Supposons le résultat vrai pour n'importe quel $k$ -uplet d'entiers non nuls.

Considérons $k + 1$ entiers non nuls $a_{1}, \ldots, a_{k+1}$.

Notons $d'$ le PGCD de $(a_{1},\ldots ,a_{k})$. L'hypothèse de récurrence donne donc :

$$
\mathcal {D} (d^{\prime}) = \mathcal {D} (a_{1}) \cap \dots \cap \mathcal {D} (a_{k}).
$$

Alors $\mathcal{D}(d' \wedge a_{k+1}) = \mathcal{D}(d') \cap \mathcal{D}(a_{k+1})$ d'après le théorème 6 de la page 644. On en déduit :

$$
\mathcal {D} \left(d^{\prime} \wedge a_{k + 1}\right) = \mathcal {D} \left(a_{1}\right) \cap \dots \cap \mathcal {D} \left(a_{k + 1}\right),
$$

et comme $d' \wedge a_{k+1}$ est un entier strictement positif, c'est le plus grand élément de l'ensemble :

$$
\mathcal {D} (a_{1}) \cap \dots \cap \mathcal {D} (a_{k + 1}).
$$

On en déduit que le PGCD de $(a_{1},\ldots,a_{k+1})$ est $d=d'\wedge a_{k+1}$ et donc que :

$$
\mathcal {D} (d) = \bigcap_{i = 1}^{k + 1} \mathcal {D} (a_{i}),
$$

ce qui montre le résultat pour $k + 1$.

Proposition 15 Comme précédemment, on peut supposer les $a_{i}$ tous non nuls.

- Le résultat est immédiat si $k = 1$ puisqu'alors $d = |a_1|$ et qu'il suffit donc de prendre $u_1 = \pm 1$.

- Soit $k \in \mathbb{N}^*$. Supposons le résultat vrai pour tout $k$ -uplet d'entiers non nuls. Considérons $k+1$ entiers non nuls $a_1, a_1, \ldots, a_{k+1}$. Notons $d'$ le PGCD de $(a_1, \ldots, a_k)$. L'hypothèse de récurrence donne l'existence d'entiers $u_1', \ldots, u_k'$ tels que $d' = a_1 u_1' + \cdots + a_k u_k'$.

D'autre part, en notant :

$$
d = a_{1} \wedge \dots \wedge a_{k + 1} = (a_{1} \wedge \dots \wedge a_{k}) \wedge a_{k + 1} = d^{\prime} \wedge a_{k + 1},
$$

l'identité de Bézout (cf. théorème 9 de la page 648) nous fournit $(u_{k+1}, v_{k+1}) \in \mathbb{Z}^2$ tels que $d' v_{k+1} + a_{k+1} u_{k+1} = d$. On obtient alors :

$$
d = a_{1} u_{1} + \dots + a_{k + 1} u_{k + 1} \qquad \mathsf {a v e c} \qquad \forall i \in [ [ 1, k ] ] \quad u_{i} = u_{i}^{\prime} v_{k + 1}.
$$

<!-- p. 22 -->
### Théorème 17

- Puisque $m$ est un multiple de $a$ et $b$, on a l'implication :

$$
\forall n \in \mathbb {N} \quad m \mid n \Longrightarrow (a \mid n \quad \text { et } \quad b \mid n).

## L4 p. 2, lignes 83-190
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

Pour tout $a \in Z$, a et $a + 1$ sont premiers entre eux. En effet soit d un diviseur commun à a et à $a + 1$. Alors d divise aussi $a + 1 - a$. Donc d divise 1 mais alors d = -1 ou d = +1. Le plus grand diviseur de a et $a + 1$ est donc 1. Et donc $\gcd(a, a + 1) = 1$.

Si deux entiers ne sont pas premiers entre eux, on peut s'y ramener en divisant par leur pgcd :

### Exemple 7.

Pour deux entiers quelconques $a, b \in \mathbb{Z}$, notons $d = \operatorname{pgcd}(a, b)$. La décomposition suivante est souvent utile :

$$
\boxed { \begin{array}{l} \left\{ \begin{array}{r c l} a & = & a^{\prime} d \\ b & = & b^{\prime} d \end{array} \right. \quad \text {avec} \quad a^{\prime}, b^{\prime} \in \mathbb {Z} \text {et} \operatorname{pgcd} (a^{\prime}, b^{\prime}) = 1 \end{array} }
$$

Mini-exercices.

1. Écrire la division euclidienne de 111 111 par 20xx, où 20xx est l'année en cours.

2. Montrer qu'un diviseur positif de 10 008 et de 10 014 appartient nécessairement à $\{1, 2, 3, 6\}$.

## L4 p. 4, lignes 193-274
3. Calculer pgcd(560, 133), pgcd(12121, 789), pgcd(99999, 1110).

4. Trouver tous les entiers $1 \leqslant a \leqslant 50$ tels que a et 50 soient premiers entre eux. Même question avec 52.

### 2. Théorème de Bézout

### 2.1. Théorème de Bézout

Théorème 2 (Théorème de Bézout).

Soient $a, b$ des entiers. Il existe des entiers $u, v \in \mathbb{Z}$ tels que

$$
a u + b \nu = \operatorname{pgcd} (a, b)
$$

La preuve découle de l'algorithme d'Euclide. Les entiers $u, v$ ne sont pas uniques. Les entiers $u, v$ sont des coefficients de Bézout. Ils s'obtiennent en « remontant » l'algorithme d'Euclide.

### Exemple 8.

Calculons les coefficients de Bézout pour a = 600 et b = 124. Nous reprenons les calculs effectués pour trouver pgcd(600, 124) = 4. La partie gauche est l'algorithme d'Euclide. La partie droite s'obtient de bas en haut. On exprime le pgcd à l'aide de la dernière ligne où le reste est non nul. Puis on remplace le reste de la ligne précédente, et ainsi de suite jusqu'à arriver à la première ligne.

$$
\begin{array}{l} 6 0 0 = 124 \times 4 + 104 \\ 1 2 4 = 104 \times 1 + 20 \\ 1 0 4 = 20 \times 5 + 4 \\ 2 0 = 4 \times 5 + 0 \end{array} \quad \begin{array}{l} 4 = \left[ \begin{array}{l} 6 0 0 \times 6 + 124 \times (-2 9) \\ 124 \times (-5) + (6 0 0 - 124 \times 4) \times 6 \end{array} \right. \\ 4 = \left[ \begin{array}{l} 1 2 4 \times (-5) + 104 \times 6 \\ 1 0 4 - (1 2 4 - 104 \times 1) \times 5 \end{array} \right. \\ 4 = \left[ \begin{array}{l} 1 0 4 - 20 \times 5 \end{array} \right. \end{array}
$$

Ainsi pour $u = 6$ et $v = -29$ alors $600 \times 6 + 124 \times (-29) = 4$.

### Remarque.

- Soignez vos calculs et leur présentation. C'est un algorithme : vous devez aboutir au bon résultat ! Dans la partie droite, il faut à chaque ligne bien la reformater. Par exemple 104—(124—104×1)×5 se réécrit en 124×(−5)+104×6 afin de pouvoir remplacer ensuite 104.

- N'oubliez pas de vérifier vos calculs! C'est rapide et vous serez certains que vos calculs sont exacts. Ici on vérifie à la fin que $600 \times 6 + 124 \times (-29) = 4$.

### Exemple 9.

Calculons les coefficients de Bézout correspondant à pgcd(9945, 3003) = 39.

$$
\begin{array}{l l l l l} 9 9 4 5 = & 3003 \times 3 + 9 3 6 & 3 9 = & 9945 \times (-1 6) + 3003 \times 5 3 \\ 3 0 0 3 = & 936 \times 3 + 1 9 5 & 3 9 = & \dots \\ 9 3 6 = & 195 \times 4 + 1 5 6 & 3 9 = & \dots \\ 1 9 5 = & 156 \times 1 + 3 9 & 3 9 = & 1 9 5 - 156 \times 1 \\ 1 5 6 = & 39 \times 4 + 0 \end{array}
$$

À vous de finir les calculs. On obtient $9945 \times (-16) + 3003 \times 53 = 39$.

### 2.2. Corollaires du théorème de Bézout

### Corollaire 1.

Si d|a et d|b alors d|pgcd(a,b).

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
