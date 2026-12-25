# Dossier de la partie III

## Plan

I. Divisibilité et division euclidienne
II. PGCD et algorithme d'Euclide
III. Théorèmes de Bézout et de Gauss, PPCM
  A. Théorèmes de Bézout et de Gauss
    1. Coefficients de Bézout
    2. Entiers premiers entre eux
    3. Lemme de Gauss
    4. Équations ax + by = c
  B. PGCD d'une famille finie d'entiers
    1. Définition et propriétés
    2. Entiers premiers entre eux dans leur ensemble
  C. PPCM
    1. Définition
    2. Caractérisation du PPCM par la divisibilité
    3. Lien entre PGCD et PPCM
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
| III | coefficients de Bézout | $(u, v)$ | |
| III | quotients de Bézout après division par le PGCD | $a', b'$ | |
| II, III | restes successifs de l'algorithme d'Euclide | $r_k$ avec $r_0 = a$, $r_1 = b$ | $a_k$ (L3), $r_1$ premier reste (L4) |
| II, III | quotients successifs de l'algorithme d'Euclide | $q_k$ avec $r_{k-1} = q_k r_k + r_{k+1}$ | |
| III | PGCD d'une famille | $a_1 \wedge \cdots \wedge a_k$ | |
| III | solution particulière de ax + by = c | $(x_0, y_0)$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | III | R85 | PPCM : le plus petit multiple commun strictement positif (L1, L3). La version de L4 (plus petit entier positif ou nul) donnerait toujours 0 ; ppcm(12, 9) = 36 |
| D1 | toutes | - | L2 traite des polynômes : rien n'en est repris, sauf la phrase sur les entiers citée en R137. Aucun énoncé sur les polynômes dans le cours |
| D2 | toutes | - | Hors programme : le programme PTSI se limite à N (divisibilité, division euclidienne, PGCD, PPCM, algorithme d'Euclide, nombres premiers, décomposition). Extension à Z, caractérisations par la divisibilité, Bézout, Gauss, valuations, congruences et Fermat le dépassent. Suivre la colonne décision du tableau |
| D5 | III | R91,R92 | Le PPCM est défini pour a et b non nuls ; convention 0 si l'un est nul, à donner après la caractérisation |
| D6 | III | R94,R95 | Énoncé pour a et b naturels non nuls ; avec les conventions, le produit vaut la valeur absolue de ab dans Z |
| D7 | II, III | R31,R35,R50 | Une seule indexation des restes : celle de notations.md, dans l'algorithme comme dans la remontée |
| D8 | III, IV | R94,R129 | R129 redonne la formule de R94 (partie III) par les exposants : renvoyer à R94, ne pas répéter l'énoncé |
| D13 | toutes | - | Les renvois des sources à des pages, propositions et exemples numérotés sont remplacés par des renvois internes au cours |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l15-414 | a, b, n, k sont des entiers naturels, D(a) est l'ensemble des diviseurs naturels de a |
| L3:l253-407 | a et b sont des entiers relatifs |
| L3:l410-489 | famille finie d'entiers relatifs non tous nuls |
| L3:l491-548 | a et b sont des entiers naturels non nuls |
| L3:l1177-1193 | les entiers de la famille sont supposés tous non nuls |
| L4:l276-347 | (a, b) est différent de (0, 0), hypothèse non écrite dans la source |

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
R23 Existence du plus grand diviseur commun
R28 PGCD de a et 0, de a et 1, de a et ka
R30 Lemme d'Euclide pour le calcul : si a = bq + r, le PGCD de a
R33 Terminaison de l'algorithme d'Euclide
R34 Le PGCD est le dernier reste non nul
R39 Les diviseurs communs de a et b sont les diviseurs du PGCD,
R44 PGCD de ka et kb
R47 Caractérisation du PGCD de deux entiers relatifs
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

ERREUR | R78 | - | L3 p.9 | a_1 ∧ a_1 ∧ … ∧ a_{k+1} | a_1 ∧ a_2 ∧ … ∧ a_{k+1} | indice répété, aussi dans la preuve de R79 (L3 p.21)

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R40 | Tout diviseur commun divise le PGCD, par Bézout | preuve | L4:l241-243,L4:l254 | III.A.1 | autre preuve de R39 ; HP PT/PTSI |
| R48 | Coefficients de Bézout, existence | théorème + preuve | L3:l271-281,L3:l283,L3:l1090-1112,L4:l203-211 | III.A.1 | mixte ; HP PT/PTSI |
| R49 | Non-unicité des coefficients de Bézout | remarque | L3:l285,L4:l211 | III.A.1 | mixte ; HP PT/PTSI |
| R50 | Remonter l'algorithme d'Euclide pour obtenir des coefficients de Bézout, cas général | méthode | L3:l289-293,L3:l322-340,L4:l211 | III.A.1 | mixte ; HP PT/PTSI |
| R51 | Présenter et vérifier la remontée de l'algorithme | méthode | L4:l223-225,L4:l227 | III.A.1 | garder L4 ; HP PT/PTSI |
| R52 | Coefficients de Bézout de 19 et 7 | exemple | L3:l296-318 | III.A.1 | garder L3 ; HP PT/PTSI |
| R53 | Coefficients de Bézout de 600 et 124 | exemple | L4:l213-221 | III.A.1 | garder L4 ; HP PT/PTSI |
| R54 | Coefficients de Bézout de 9945 et 3003 | exemple | L4:l229-237 | III.A.1 | à compléter : lignes intermédiaires de la remontée, laissées au lecteur ; HP PT/PTSI |
| R55 | Une relation au + bv = d ne donne pas d = PGCD | mise en garde | L4:l264-266 | III.A.1 | garder L4 ; HP PT/PTSI |
| R56 | Entiers premiers entre eux | définition | L3:l345-347,L4:l166-168 | III.A.2 | mixte |
| R57 | Les diviseurs d'entiers premiers entre eux sont premiers entre eux | propriété | L3:l349 | III.A.2 | à compléter : preuve |
| R58 | Identité de Bézout, caractérisation des entiers premiers entre eux | théorème + preuve | L3:l351-353,L3:l1114-1118,L4:l250,l256-258,L4:l260-262 | III.A.2 | mixte ; HP PT/PTSI |
| R59 | Deux entiers consécutifs sont premiers entre eux, par Bézout | exemple | L3:l357-365,L4:l383 | III.A.2 | garder L3 ; HP PT/PTSI |
| R60 | Deux entiers consécutifs sont premiers entre eux, par un diviseur commun | exemple | L4:l170-172 | III.A.2 | garder L4 |
| R61 | Écriture a = da' et b = db' avec a' et b' premiers entre eux | proposition + preuve | L3:l369-373,L3:l375,L3:l1120-1124,L4:l174-182 | III.A.2 | mixte ; HP PT/PTSI |
| R62 | Se ramener à deux entiers premiers entre eux | méthode | L3:l379 | III.A.2 | garder L3 |
| R63 | Réciproque : si a = ka' et b = kb' avec a' et b' premiers entre eux, k est le PGCD | propriété | L3:l381 | III.A.2 | à compléter : preuve par le PGCD de ka' et kb' ; HP PT/PTSI |
| R64 | Un entier premier avec b et c est premier avec bc | proposition + preuve | L3:l383-385,L3:l389-391,L3:l1127-1135 | III.A.2 | garder L3 ; HP PT/PTSI |
| R65 | Un entier est premier avec un produit si et seulement s'il l'est avec chaque facteur | corollaire + preuve | L3:l393-395,L3:l399,L3:l1137-1141 | III.A.2 | garder L3 ; HP PT/PTSI |
| R66 | Puissances d'entiers premiers entre eux | corollaire | L3:l401-407 | III.A.2 | à compléter : preuve par le corollaire précédent ; HP PT/PTSI |
| R67 | Lemme de Gauss | théorème + preuve | L3:l569-574,L3:l576,L3:l1214-1220,L4:l252,l268-270,L4:l274 | III.A.3 | mixte ; HP PT/PTSI |
| R68 | Si 4 divise 7c, alors 4 divise c | exemple | L4:l272 | III.A.3 | garder L4 ; HP PT/PTSI |
| R69 | Forme irréductible d'un rationnel, existence et unicité | proposition + preuve | L3:l578-588,L3:l590-592,L3:l1222-1234 | III.A.3 | garder L3 ; HP PT/PTSI |
| R70 | L'équation ax + by = c a des solutions entières si et seulement si le PGCD divise c | proposition | L4:l276-290,L4:l294 | III.A.4 | à compléter : hypothèse (a, b) non nul, preuve complète par Bézout ; HP PT/PTSI |
| R71 | Ensemble des solutions entières de ax + by = c | proposition | L4:l278-288,l292,L4:l294 | III.A.4 | à compléter : hypothèse (a, b) non nul, valeurs alpha = b/d et bêta = -a/d, preuve générale sur le modèle de l'exemple ; HP PT/PTSI |
| R72 | Résoudre une équation ax + by = c en trois étapes | méthode | L4:l294,L4:l296-347 | III.A.4 | garder L4 ; HP PT/PTSI |
| R73 | Résolution de 161x + 368y = 115 | exemple | L4:l296-347 | III.A.4 | garder L4 ; HP PT/PTSI |
| R74 | PGCD d'une famille finie d'entiers relatifs non tous nuls | définition | L3:l412-414,L3:l436-438 | III.B.1 | garder L3 ; HP PT/PTSI |
| R75 | Existence du PGCD d'une famille | propriété + preuve | L3:l416-418 | III.B.1 | garder L3 ; HP PT/PTSI |
| R76 | Famille d'un seul entier, suppression des termes nuls | remarque | L3:l420,L3:l422 | III.B.1 | garder L3 ; HP PT/PTSI |
| R77 | Les diviseurs communs d'une famille sont les diviseurs de son PGCD | proposition + preuve | L3:l424-430,L3:l434,L3:l1143-1175 | III.B.1 | garder L3 ; HP PT/PTSI |
| R78 | Calcul du PGCD d'une famille de proche en proche | propriété | L3:l440-446 | III.B.1 | garder L3, preuve dans celle de R77 ; HP PT/PTSI |
| R79 | Relation de Bézout pour une famille | proposition + preuve | L3:l448-456,L3:l460-464,L3:l1177-1193 | III.B.1 | garder L3 ; HP PT/PTSI |
| R80 | Entiers premiers entre eux dans leur ensemble | définition | L3:l469-471 | III.B.2 | garder L3 ; HP PT/PTSI |
| R81 | Premiers entre eux dans leur ensemble ou deux à deux | mise en garde | L3:l473-475 | III.B.2 | garder L3 ; HP PT/PTSI |
| R82 | 6, 10 et 15 : premiers entre eux dans leur ensemble, pas deux à deux | exemple | L3:l477 | III.B.2 | garder L3 ; HP PT/PTSI |
| R83 | Identité de Bézout pour une famille | proposition + preuve | L3:l481-487,L3:l489 | III.B.2 | garder L3 ; HP PT/PTSI |
| R84 | Existence du plus petit multiple commun strictement positif | propriété + preuve | L1:l116-118,L3:l497 | III.C.1 | mixte |
| R85 | PPCM de deux entiers naturels non nuls | définition | L1:l120-122,L3:l493-495,L4:l351-353 | III.C.1 | contradiction C1 |
| R86 | PPCM de 12 et 9 | exemple | L4:l355 | III.C.1 | garder L4 |
| R87 | Les multiples communs de a et b sont les multiples du PPCM, caractérisation | théorème + preuve | L3:l499,l503-509,L3:l512-522,L3:l526,L3:l1196-1212,L4:l371-375 | III.C.2 | garder L3 ; HP PT/PTSI |
| R88 | Montrer qu'un entier est le PPCM de a et b | méthode | L3:l528-534 | III.C.2 | garder L3 ; HP PT/PTSI |
| R89 | PPCM de ka et kb | propriété + preuve | L3:l536-546 | III.C.2 | garder L3 ; HP PT/PTSI |
| R90 | PPCM de deux entiers relatifs non nuls | définition | L3:l550-556 | III.C.2 | garder L3 ; HP PT/PTSI |
| R91 | Convention pour le PPCM avec 0 | remarque | L3:l550,l558-564 | III.C.2 | garder L3 ; HP PT/PTSI |
| R92 | Si a et b sont premiers entre eux, leur PPCM est ab et ab divise tout multiple commun | proposition + preuve | L3:l594-602,L3:l1236-1244 | III.C.3 | garder L3 ; HP PT/PTSI |
| R93 | Le produit ab ne divise pas toujours un multiple commun : 6, 9 et 36 | mise en garde | L4:l377 | III.C.3 | garder L4 |
| R94 | Produit du PGCD et du PPCM | théorème + preuve | L3:l594-596,l606-608,L3:l1236,l1246-1252,L4:l357-365 | III.C.3 | démonstration HP PT/PTSI, mixte ; preuve sans Gauss en R129 |
| R95 | Produit du PGCD et du PPCM, par le lemme de Gauss | preuve | L4:l367-369 | III.C.3 | autre preuve de R94 ; HP PT/PTSI |

# Extraits des sources

## L1 p. 4, lignes 108-130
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

## L3 p. 6, lignes 263-616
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

(*)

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

## L3 p. 20, lignes 1082-1260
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

## L4 p. 3, lignes 158-190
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

## L4 p. 4, lignes 195-391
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

### 2.3. Équations $ax + by = c$

Proposition 1.

Considérons l'équation

$$
a x + b y = c\tag{E}
$$

(E)

$où a, b, c \in Z.$

1. L'équation (E) possède des solutions $(x,y)\in\mathbb{Z}^{2}$ si et seulement si pgcd(a,b)|c.

2. Si pgcd(a, b)|c alors il existe même une infinité de solutions entières et elles sont exactement les $(x, y) = (x_{0} + \alpha k, y_{0} + \beta k)$ avec $x_{0}, y_{0}, \alpha, \beta \in Z$ fixés et k parcourant Z.

Le premier point est une conséquence du théorème de Bézout. Nous allons voir sur un exemple comment prouver le second point et calculer explicitement les solutions. Il est bon de refaire toutes les étapes de la démonstration à chaque fois.

### Exemple 10.

Trouver les solutions entières de

$$
161 x + 368 y = 115\tag{E}
$$

(E)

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

4. Trouver les couples $(a, b)$ vérifiant pgcd $(a, b) = 12$ et ppmc $(a, b) = 360$.

<!-- p. 7 -->
### 3. Nombres premiers
