# Dossier de la partie V

## Plan

I. Divisibilité et division euclidienne
II. PGCD et théorème de Bézout
III. Lemme de Gauss, PPCM et équations
IV. Nombres premiers
V. Congruences
  A. Congruence modulo n
    1. Définition et classes
    2. Division euclidienne et représentants
    3. Compatibilité avec les opérations
    4. Critères de divisibilité et calculs de restes
  B. Équations de congruence
    1. Inverse modulo n
    2. Cas général
  C. Petit théorème de Fermat
    1. Coefficients binomiaux modulo p
    2. Théorème et applications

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
| III, IV, V | PPCM de a et b | a ∨ b | ppcm(a, b) |
| III, V | inconnues entières | x, y | k (L4) |
| III, V | solution particulière | (x_0, y_0) | (x_0, k_0) |
| IV, V | nombre premier | p | |
| V | module d'une congruence | n | |
| V | congruence modulo n | a ≡ b [n] | a ≡ b (mod n), a = b (mod n) |
| V | paramètre entier décrivant les solutions | ℓ | |
| V | entier écrit en base 10 et ses chiffres | N ; c_0, …, c_s | n et a_i (L3) ; N et a_i (L4) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | toutes | R2, R12 | Deux conventions, aucune erreur : 𝒟(a) = diviseurs dans ℕ (L1 p.2) ou dans ℤ (L3 p.2) ; programme : diviseurs dans ℕ, sans notation. Retenu : 𝒟(a) = diviseurs dans ℤ ; écrire « diviseurs positifs » ou 𝒟(a) ∩ ℕ pour les listes et les dénombrements. Le PGCD et l'égalité 𝒟(a) ∩ 𝒟(b) = 𝒟(a ∧ b) ne dépendent pas du choix. |
| C4 | V | R164, R169 | Deux conventions, aucune erreur : module n entier relatif puis naturel (L3 p.17) ou n ≥ 2 (L4 p.9) ; programme silencieux. Retenu : n entier naturel, n non nul dès qu'il est question de classes, de restes ou d'inverses ; signaler que n = 0 donne l'égalité et n = 1 la relation toujours vraie. |
| D2 | toutes | - | La source L2 ne porte que sur les polynômes et les fractions rationnelles : entièrement écartée à la demande de l'utilisatrice, aucune notion ni comparaison avec les polynômes. |
| D6 | toutes | - | Supprimer les renvois aux pages et aux numéros des livres sources (« page 644 », « théorème 6 », « section 2.3 ») : renvoyer à l'énoncé du cours. |
| N3 | V | R183, R186, R187, R192, R194, R175 | Changement de lettres : l'équation s'écrit ax ≡ c [n], car b est l'inverse de a ; l'inconnue auxiliaire k de L4 devient y et le paramètre reste ℓ ; dans le théorème de Fermat l'entier se note a, car n est le module ; les chiffres d'un entier se notent c_i. |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L3:l27-993 | les entiers sont relatifs sauf mention contraire ; 𝒟(a) désigne les diviseurs dans ℤ |
| L3:l877-993 | le module n est un entier naturel (non nul pour les classes et les inverses) |
| L4:l556-743 | le module n est un entier supérieur ou égal à 2 |
| L4:l703-761 | p est un nombre premier |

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

## Erreurs des sources déjà repérées

ERREUR | R172 | - | L4 p.10 | il existe ℓ tel que c ≡ d + ℓn | c = d + ℓn | même ligne : a = b + kn
ERREUR | R194 | - | L3 p.24 | d'après la proposition 32, il existe k tel que nk ≡ 1 [p] | c'est la proposition 31 (existence d'un inverse) | L3 p.17

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R164 | congruence modulo n | définition | L3:l867-877,L4:l556-572 | V.A.1 | contradiction C4 |
| R165 | n divise a si et seulement si a est congru à 0 modulo n | propriété | L4:l574 | V.A.1 | garder L4 |
| R166 | modulo n et modulo -n donnent la même relation | remarque | L3:l877 | V.A.1 | garder L3 |
| R167 | la congruence modulo n est une relation d'équivalence | proposition + preuve | L3:l877,L4:l576-584,l600-602 | V.A.1 | garder L4 ; à compléter : L4 écrit seulement « utiliser la définition » |
| R168 | classes de congruence modulo n | définition | L3:l877 | V.A.1 | garder L3 |
| R169 | il y a exactement n classes : tout entier est congru à un unique r entre 0 et n - 1 | proposition + preuve | L3:l879-885 | V.A.2 | garder L3 |
| R170 | trouver le représentant entre 0 et n - 1 par division euclidienne | méthode | L4:l637-639 | V.A.2 | garder L4 |
| R171 | compatibilité avec l'addition et la multiplication | proposition + preuve | L3:l887-899,L4:l586-588 | V.A.3 | garder L3 |
| R172 | compatibilité avec la multiplication, en développant (b + kn)(d + ℓn) | preuve | L4:l586-588,l600-607 | V.A.3 | autre preuve de R171 (L4 laisse l'addition au lecteur) |
| R173 | compatibilité avec les puissances | propriété + preuve | L4:l578,l590,l609 | V.A.3 | garder L4 |
| R174 | premiers exemples de congruences | exemple | L4:l592-598 | V.A.3 | garder L4, remplacer l'année 20xx par un exposant naturel quelconque |
| R175 | critère de divisibilité par 9 | propriété + preuve | L3:l901-913,L4:l613-627 | V.A.4 | garder L3 (même preuve dans L4) |
| R176 | 488889 est divisible par 9 | exemple | L4:l629-635 | V.A.4 | garder L4 |
| R177 | critère de divisibilité par 3 | propriété | L4:l767 | V.A.4 | garder L4, énoncé laissé à démontrer (même preuve que R175, 10 est congru à 1 modulo 3) |
| R178 | calculer une puissance modulo n : réductions successives, exposant écrit en base 2 | méthode | L4:l641-649 | V.A.4 | garder L4 |
| R179 | reste de 2^21 modulo 37 | exemple | L4:l641-649 | V.A.4 | garder L4 |
| R180 | inverse de a modulo n | définition | L3:l917-921 | V.B.1 | garder L3 |
| R181 | a admet un inverse modulo n si et seulement si a et n sont premiers entre eux | proposition + preuve | L3:l923-934 | V.B.1 | garder L3 |
| R182 | trouver un inverse modulo n par une relation de Bézout | méthode | L3:l936 | V.B.1 | garder L3 |
| R183 | résolution de ax congru à c modulo n lorsque a est inversible | proposition + preuve | L3:l938-946 | V.B.1 | garder L3 |
| R184 | unicité de la solution modulo n | remarque | L3:l948-950 | V.B.1 | garder L3 ; à compléter : seulement si a et n sont premiers entre eux |
| R185 | équation 3x congru à 2 modulo 7 | exemple | L3:l952-958 | V.B.1 | garder L3 |
| R186 | équation ax congru à c modulo n, cas général | proposition + preuve | L4:l652-660,l686-698 | V.B.2 | garder L4, second membre renommé selon N3 |
| R187 | équation 9x congru à 6 modulo 24 | exemple | L4:l662-676 | V.B.2 | garder L4 |
| R188 | équation 9x congru à 6 modulo 24 vue sur les classes | remarque | L4:l678-684 | V.B.2 | garder L4 |
| R189 | p divise les coefficients binomiaux p parmi k pour k entre 1 et p - 1 | lemme + preuve | L3:l964-968,l974,l1322-1330,L4:l721-723 | V.C.1 | garder L3 |
| R190 | p divise p parmi k, par le lemme d'Euclide et les factorielles | preuve | L4:l721-725 | V.C.1 | autre preuve de R189 |
| R191 | (a + b)^p congru à a^p + b^p modulo p | proposition + preuve | L3:l964-966,l970,l1332-1336 | V.C.1 | garder L3 |
| R192 | petit théorème de Fermat | théorème + preuve | L3:l976-984,l1338-1352,L4:l703-711 | V.C.2 | garder L3 |
| R193 | petit théorème de Fermat par récurrence directe avec la formule du binôme | preuve | L4:l703-711,l727-743 | V.C.2 | autre preuve de R192 ; à compléter : le cas a < 0 n'est qu'annoncé (L3 le règle : a est congru à un entier naturel) |
| R194 | si p ne divise pas a, alors a^(p-1) est congru à 1 modulo p | corollaire + preuve | L3:l986-992,l1354-1358,L4:l713-719 | V.C.2 | garder L3 |
| R195 | reste de 14^3141 modulo 17 | exemple | L4:l747-761 | V.C.2 | garder L4 |
| R196 | application au cryptage : clé formée du produit de deux grands nombres premiers | remarque | L4:l12-22 | V.C.2 | garder L4 |

# Extraits des sources

## L3 p. 16, lignes 859-1000
On peut utiliser la deuxième, même si seul l'un des deux nombres a une décomposition simple.

Ex. 15. Calculons le PGCD de $a = 201387$ et $b = 3000$. La décomposition de $b$ en facteurs premiers est immédiate: $3000 = 2^{3} \times 3 \times 5^{3}$. Le PGCD recherché est donc de la forme $2^{\alpha} \times 3^{\beta} \times 5^{\gamma}$, avec $\alpha \leqslant 3$, $\beta \leqslant 1$ et $\gamma \leqslant 3$. Comme ni 2 ni 5 ne divisent $a$ mais que 3 le divise (la somme des chiffres est un multiple de 3), on en déduit $a \wedge b = 3$.

<!-- p. 17 -->
### IV Congruences

### 1 Définition, compatibilité

### Définition 10

Soit  $n \in Z$. On dit que deux entiers relatifs a et b sont congrus modulo n si n divise b - a, c'est-à-dire s'il existe un entier  $k \in Z$  tel que  $b = a + kn$. On écrit  $a \equiv b$  [n].

Nous avons vu dans l'exemple 49 de la page 49 que la congruence modulo n est une relation d'équivalence sur Z. Les classes d'équivalence sont appelées classes de congruence modulo n. Les relations de congruence modulo n et modulo -n sont évidemment identiques. Dans la suite, on peut donc supposer $n \in N$.

### Proposition 29

Soit  $n \in N^{*}$. Il existe exactement n classes de congruence modulo n.

Plus précisément : $\forall k\in \mathbb{Z}$ $\exists !r\in [[0,n - 1]]$ $k\equiv r[n]$

Démonstration. C'est le théorème de la division euclidienne.

### Proposition 30

Soit $n \in N$. La congruence modulo n est compatible avec l'addition et la multiplication de Z, ce qui signifie :

Exo 17.8

$$
\forall (a, b, a^{\prime}, b^{\prime}) \in \mathbb {Z}^{2} \quad \left\{ \begin{array}{l} a \equiv a^{\prime} [ n ] \\ b \equiv b^{\prime} [ n ] \end{array} \right. \Longrightarrow \left\{ \begin{array}{l} a + b \equiv a^{\prime} + b^{\prime} [ n ] \\ a \times b \equiv a^{\prime} \times b^{\prime} [ n ]. \end{array} \right.
$$

Démonstration. Supposons $a \equiv a' [n]$ et $b \equiv b' [n]$. Alors $a' - a$ et $b' - b$ sont des multiples de $n$ donc il en est de même de :

$(a^{\prime} + b^{\prime}) - (a + b) = (a^{\prime} - a) + (b^{\prime} - b)$ et $a^{\prime}b^{\prime} - ab = a^{\prime}(b^{\prime} - b) + (a^{\prime} - a)b.$

Ex. 16. Soit n un entier naturel qui s'écrit $\overline{a_{k}\ldots a_{1}a_{0}}$ en base 10, de sorte que :

$$
n = a_{0} + 10 a_{1} + \dots + 1 0^{k} a_{k}.
$$

Comme $10 \equiv 1$ [9], on a, par produit, $\forall i \in N$ $10^{i} \equiv 1$ [9].

Donc  $n \equiv a_{0} + \cdots + a_{k}$  [9].

On obtient ainsi un critère de divisibilité par 9 : un nombre entier est divisible par 9 si, et seulement si, la somme de ses chiffres est divisible par 9.

### 2 Inverse modulo n

### Définition 11

Soit $(a,b)\in \mathbb{Z}^2$ et $n\in \mathbb{N}^*$. On dit que $b$ est inverse de $\pmb{a}$ modulo $\pmb{n}$ si $ab\equiv 1[n]$.

### Proposition 31

Proposition 31

Soit $(a, n) \in \mathbb{Z} \times \mathbb{N}^*$.

Alors $a$ admet un inverse modulo $n$ si, et seulement si, $a \wedge n = 1$.

<!-- p. 18 -->
### Chapitre 17. Arithmétique dans Z

Démonstration. L'entier $a$ admet un inverse modulo $n$ si, et seulement s'il existe $(q,b)\in\mathbb{Z}^{2}$ tel que $ab=1+nq$, ce qui, d'après le théorème de Bézout, équivaut à $a\wedge n=1$.

Point méthode Conformément à la démonstration précédente, pour déterminer explicitement un inverse de a modulo n (sous réserve d'existence), on pourra expliciter une relation de Bézout pour le couple $(a, n)$.

### Proposition 32

Soit $(a,b,c)\in\mathbb{Z}^{3}$ et $n\in IN^{*}$. On suppose que b est inverse de a modulo n. Alors:

$$
\forall x \in \mathbb {Z} \quad a x \equiv c [ n ] \iff x \equiv b c [ n ].
$$

Démonstration. Soit $x \in \mathbb{Z}$. Le sens direct découle du fait que si $ax \equiv c[n]$, alors, en multipliant de part et d'autre par $b$, on obtient $x \equiv bc[n]$. Le sens réciproque s'obtient de même en multipliant par $a$.

### Remarque

L'équation $ax \equiv c[n]$ d'inconnue $x \in \mathbb{Z}$ admet donc une unique solution modulo $n$.

Ex. 17. On cherche à résoudre l'équation $3x \equiv 2$ [7] d'inconnue $x \in \mathbb{Z}$.

Tout d'abord, on observe que 5 est inverse de 3 modulo 7 puisque $3 \times 5 = 15 \equiv 1$ [7].

Ensuite, d'après la proposition 32, les solutions sont exactement les entiers relatifs congrus à 10 modulo 7 c'est-à-dire congrus à 3 modulo 7.

### 3 Petit théorème de Fermat

Proposition 33

Soit p un nombre premier.

1. Pour tout $k \in [1, p - 1]$, le coefficient binomial $\binom{p}{k}$ est divisible par $p$.

2. Pour tout $(a,b)\in \mathbb{Z}^2$, on a $(a + b)^p\equiv a^p +b^p$ [p].

.Démonstration page 664.

Principe de démonstration. Exploiter la relation $k\binom{p}{k}=p\binom{p-1}{k-1}$.

Çorollaire 34 (Petit théorème de Fermat) \_\_\_\_

Pour tout nombre premier $p$ et tout entier relatif $n$, on a $n^p \equiv n[p]$.

Principe de démonstration.

Se ramener à $n \in N$ puis faire une récurrence en utilisant $(n + 1)^{p} \equiv n^{p} + 1^{p} [p]$.

Corollaire 35

Soit $p$ un nombre premier et $n$ un entier non multiple de $p$. Alors $n^{p-1} \equiv 1[p]$.

Principe de démonstration. Introduire un entier k tel que $nk \equiv 1[p]$.

<!-- p. 19 -->
## Démonstrations

### Proposition 1

- Supposons $a \mid b$ et $b \mid a$. Il existe alors des entiers relatifs $k$ et $k'$ tels que $b = ka$ et $a = k'b$, ce qui donne $a = k'ka$.

## L3 p. 23, lignes 1314-1358
ce qui prouve que tous ces ensembles sont finis.

Le premier point prouve que d est un diviseur de a et b et que tout diviseur commun à a et b divise d. Donc $d = a \wedge b$.

De la même façon, on a $m = a \vee b$.

<!-- p. 24 -->
Proposition 33 1. Si $k \in [1, p - 1]$, les égalités :

$$
\binom {p} {k} = \overbrace {\frac {p (p - 1) (p - 2) \cdots}{k !}}^{k \text {facteurs}} = \overbrace {\frac {p (p - 1) (p - 2) \cdots}{k (k - 1) !}}^{k - 1 \text {facteurs}} = \frac {p}{k} \binom {p - 1} {k - 1}
$$

donnent $k\binom{p}{k}=p\binom{p-1}{k-1}$ et prouvent donc que p divise $k\binom{p}{k}$.

Comme p et k sont premiers entre eux, le lemme de Gauss entraîne $p \mid \binom{p}{k}$

2. C'est une conséquence immédiate de la formule du binôme de Newton :

$$
(a + b)^{p} = a^{p} + \sum_{k = 1}^{p - 1} \binom {p} {k} a^{k} b^{p - k} + b^{p} \equiv a^{p} + b^{p} [ p ].
$$

Corollaire 34 Par compatibilité de la congruence avec la multiplication, la classe de $n^p$ modulo $p$ ne dépend que de la classe de $n$. Comme tout entier relatif est congru modulo $p$ à un entier naturel d'après la proposition 29 de la page 657, il suffit donc de prouver le résultat lorsque $n$ est un entier naturel.

Démontrons donc par récurrence la propriété $H_{n}:\ll n^{p}\equiv n[p]$

- $H_{0}$ est évident.

- Soit $n \in \mathbb{N}$ ; supposons $H_{n}$.

Alors, d'après la proposition précédente $(n+1)^{p} \equiv n^{p} + 1^{p} \equiv n^{p} + 1[p]$ puis, d'après $H_{n}$

$$
(n + 1)^{p} \equiv n + 1 [ p ].
$$

D'où $H_{n+1}$.

### Corollaire 35

- Comme $n$ n'est pas multiple de $p$ premier, on a $n \wedge p = 1$. D'après la proposition 32 de la page 658, il existe $k \in \mathbb{Z}$ tel que $nk \equiv 1[p]$.

- En multipliant la relation $n^p \equiv n[p]$ par $k$ et en utilisant la compatibilité de la congruence avec la multiplication, on obtient $n^{p-1} \equiv 1[p]$.

## L4 p. 1, lignes 4-30
```txt
Vidéo ■ partie 1. Division euclidienne et pgcd
Vidéo ■ partie 2. Théorème de Bézout
Vidéo ■ partie 3. Nombres premiers
Vidéo ■ partie 4. Congruences
Fiche d'exercices ♦ Arithmétique dans Z
```

### Préambule

Une motivation : l'arithmétique est au cœur du cryptage des communications. Pour crypter un message on commence par le transformer en un –ou plusieurs– nombres. Le processus de codage et décodage fait appel à plusieurs notions de ce chapitre :

- On choisit deux nombres premiers $p$ et $q$ que l'on garde secrets et on pose $n = p \times q$. Le principe étant que même connaissant $n$ il est très difficile de retrouver $p$ et $q$ (qui sont des nombres ayant des centaines de chiffres).

- La clé secrète et la clé publique se calculent à l'aide de l'algorithme d'Euclide et des coefficients de Bézout.

- Les calculs de cryptage se feront modulo $n$.

- Le décodage fonctionne grâce à une variante du petit théorème de Fermat.

### 1. Division euclidienne et pgcd

### 1.1. Divisibilité et division euclidienne

Définition 1.

Soient $a, b \in \mathbb{Z}$. On dit que $b$ divise $a$ et on note $b|a$ s'il existe $q \in \mathbb{Z}$ tel que

## L4 p. 9, lignes 548-775
2. Trouver tous les nombres premiers $\leqslant 103$.

3. Décomposer $a = 2340$ et $b = 15288$ en facteurs premiers. Calculer leur pgcd et leur ppcm.

4. Décomposer 48400 en produit de facteurs premiers. Combien 48400 admet-il de diviseurs ?

5. Soient $a, b \geqslant 0$. À l'aide de la décomposition en facteurs premiers, reprouver la formule $\operatorname{pgcd}(a, b) \times \operatorname{ppcm}(a, b) = a \times b$.

### 4. Congruences

### 4.1. Définition

Définition 6.

Soit $n \geqslant 2$ un entier. On dit que a est congru à b modulo n, si n divise b - a. On note alors

$$
a \equiv b \pmod {n}.
$$

On note aussi parfois $a = b \pmod{n}$ ou $a \equiv b[n]$. Une autre formulation est

$$
a \equiv b (\mathrm{mod} n) \quad \Longleftrightarrow \quad \exists k \in \mathbb {Z} \quad a = b + k n.
$$

Remarquez que $n$ divise $a$ si et seulement si $a \equiv 0 \pmod{n}$.

Proposition 6.

1. La relation « congru modulo n » est une relation d'équivalence :

- (Réflexivité) $a \equiv a \pmod{n}$,

- (Symétrie) si $a \equiv b \pmod{n}$ alors $b \equiv a \pmod{n}$,

- (Transitivité) si $a \equiv b \pmod{n}$ et $b \equiv c \pmod{n}$ alors $a \equiv c \pmod{n}$.

2. Si $a \equiv b \pmod{n}$ et $c \equiv d \pmod{n}$ alors $a + c \equiv b + d \pmod{n}$.

3. Si $a \equiv b \pmod{n}$ et $c \equiv d \pmod{n}$ alors $a \times c \equiv b \times d \pmod{n}$.

4. Si $a \equiv b \pmod{n}$ alors pour tout $k \geqslant 0$, $a^k \equiv b^k \pmod{n}$.

### Exemple 13.

- $15 \equiv 1 \pmod{7}$, $72 \equiv 2 \pmod{7}$, $3 \equiv -11 \pmod{7}$,

- $5x + 8 \equiv 3 \pmod{5}$ pour tout $x \in \mathbb{Z}$,

- $11^{20xx} \equiv 1^{20xx} \equiv 1 \pmod{10}$, où $20xx$ est l'année en cours.

Démonstration.

1. Utiliser la définition.

2. Idem.

<!-- p. 10 -->
3. Prouvons la propriété multiplicative : $a \equiv b \pmod{n}$ donc il existe $k \in Z$ tel que $a = b + kn$ et $c \equiv d \pmod{n}$ donc il existe $\ell \in Z$ tel que $c \equiv d + \ell n$. Alors $a \times c = (b + kn) \times (d + \ell n) = bd + (b\ell + dk + k\ell n)n$ qui est bien de la forme $bd + mn$ avec $m \in Z$. Ainsi $ac \equiv bd \pmod{n}$.

4. C'est une conséquence du point précédent : avec $a = c$ et $b = d$ on obtient $a^2 \equiv b^2 \pmod{n}$. On continue par récurrence.

### Exemple 14.

Critère de divisibilité par 9.

N est divisible par 9 si et seulement si la somme de ses chiffres est divisible par 9.

Pour prouver cela nous utilisons les congruences. Remarquons d'abord que 9|N équivaut à N ≡ 0 (mod 9) et notons aussi que 10 ≡ 1 (mod 9), $10^{2} \equiv 1 \pmod{9}$, $10^{3} \equiv 1 \pmod{9}$ ,...

Nous allons donc calculer N modulo 9. Écrivons N en base $10 : N = a_{k} \cdots a_{2} a_{1} a_{0}$ ( $a_{0}$ est le chiffre des unités, $a_{1}$ celui des dizaines,...) alors $N = 10^{k} a_{k} + \cdots + 10^{2} a_{2} + 10^{1} a_{1} + a_{0}$. Donc

$$
\begin{array}{r} N = 1 0^{k} a_{k} + \dots + 1 0^{2} a_{2} + 1 0^{1} a_{1} + a_{0} \\ \equiv a_{k} + \dots + a_{2} + a_{1} + a_{0} \pmod 9 \end{array}
$$

Donc N est congru à la somme de ses chiffres modulo 9. Ainsi $N \equiv 0 \pmod{9}$ si et seulement si la somme des chiffres vaut 0 modulo 9.

Voyons cela sur un exemple : N = 488889. Ici $a_{0} = 9$ est le chiffre des unités, $a_{1} = 8$ celui des dizaines,... Cette écriture décimale signifie $N = 4 \cdot 10^{5} + 8 \cdot 10^{4} + 8 \cdot 10^{3} + 8 \cdot 10^{2} + 8 \cdot 10 + 9$.

$$
\begin{array}{r l} N & = 4 \cdot 1 0^{5} + 8 \cdot 1 0^{4} + 8 \cdot 1 0^{3} + 8 \cdot 1 0^{2} + 8 \cdot 1 0 + 9 \\ & \equiv 4 + 8 + 8 + 8 + 8 + 9 \pmod {9} \\ & \equiv 4 5 \pmod {9} \qquad \text {et on refait la somme des chiffres de 45} \\ & \equiv 9 \pmod {9} \\ & \equiv 0 \pmod {9} \end{array}
$$

Ainsi nous savons que 488 889 est divisible par 9 sans avoir effectué de division euclidienne.

### Remarque.

Pour trouver un « bon » représentant de $a$ (mod $n$ ) on peut aussi faire la division euclidienne de $a$ par $n: a = bn + r$ alors $a \equiv r$ (mod $n$ ) et $0 \leqslant r < n$.

### Exemple 15.

Les calculs bien menés avec les congruences sont souvent très rapides. Par exemple on souhaite calculer $2^{21}$ (mod 37) (plus exactement on souhaite trouver $0 \leqslant r < 37$ tel que $2^{21} \equiv r \pmod{37}$ ). Plusieurs méthodes :

1. On calcule $2^{21}$, puis on fait la division euclidienne de $2^{21}$ par 37, le reste est notre résultat. C'est laborieux!

2. On calcule successivement les $2^{k}$ modulo 37 : $2^{1} \equiv 2 \pmod{37}$, $2^{2} \equiv 4 \pmod{37}$, $2^{3} \equiv 8 \pmod{37}$, $2^{4} \equiv 16 \pmod{37}$, $2^{5} \equiv 32 \pmod{37}$. Ensuite on n'oublie pas d'utiliser les congruences : $2^{6} \equiv 64 \equiv 27 \pmod{37}$. $2^{7} \equiv 2 \cdot 2^{6} \equiv 2 \cdot 27 \equiv 54 \equiv 17 \pmod{37}$ et ainsi de suite en utilisant le calcul précédent à chaque étape. C'est assez efficace et on peut raffiner : par exemple on trouve $2^{8} \equiv 34 \pmod{37}$ mais donc aussi $2^{8} \equiv -3 \pmod{37}$ et donc $2^{9} \equiv 2 \cdot 2^{8} \equiv 2 \cdot (-3) \equiv -6 \equiv 31 \pmod{37}$, ...

3. Il existe une méthode encore plus efficace, on écrit l'exposant 21 en base $2: 21 = 2^4 + 2^2 + 2^0 = 16 + 4 + 1$. Alors $2^{21} = 2^{16} \cdot 2^4 \cdot 2^1$. Et il est facile de calculer successivement chacun de ces termes car les exposants sont des puissances de 2. Ainsi $2^8 \equiv (2^4)^2 \equiv 16^2 \equiv 256 \equiv 34 \equiv -3 \pmod{37}$ et $2^{16} \equiv (2^8)^2 \equiv (-3)^2 \equiv 9 \pmod{37}$. Nous obtenons $2^{21} \equiv 2^{16} \cdot 2^4 \cdot 2^1 \equiv 9 \times 16 \times 2 \equiv 288 \equiv 29 \pmod{37}$.

<!-- p. 11 -->
### 4.2. Équation de congruence $ax \equiv b \pmod{n}$

### Proposition 7.

Soit $a \in \mathbb{Z}^*$, $b \in \mathbb{Z}$ fixés et $n \geqslant 2$. Considérons l'équation $\boxed{ax \equiv b (\text{mod } n)}$ d'inconnue $x \in \mathbb{Z}$ :

1. Il existe des solutions si et seulement si pgcd(a, n)|b.

2. Les solutions sont de la forme $x = x_{0} + \ell \frac{n}{\operatorname{pgcd}(a,n)}$, $\ell \in Z$ où $x_{0}$ est une solution particulière. Il existe donc $\operatorname{pgcd}(a,n)$ classes de solutions.

### Exemple 16.

Résolvons l'équation $9x \equiv 6 \pmod{24}$. Comme pgcd(9,24) = 3 divise 6 la proposition ci-dessus nous affirme qu'il existe des solutions. Nous allons les calculer. (Il est toujours préférable de refaire rapidement les calculs que d'apprendre la formule). Trouver x tel que $9x \equiv 6 \pmod{24}$ est équivalent à trouver x et k tels que $9x = 6 + 24k$. Mis sous la forme $9x - 24k = 6$ il s'agit alors d'une équation que nous avons étudiée en détails (voir section 2.3). Il y a bien des solutions car pgcd(9,24) = 3 divise 6. En divisant par le pgcd on obtient l'équation équivalente :

$$
3 x - 8 k = 2.
$$

Pour le calcul du pgcd et d'une solution particulière nous utilisons normalement l'algorithme d'Euclide et sa remontée. Ici il est facile de trouver une solution particulière $(x_{0}=6, k_{0}=2)$ à la main.

On termine comme pour les équations de la section 2.3. Si $(x,k)$ est une solution de $3x-8k=2$ alors par soustraction on obtient $3(x-x_{0})-8(k-k_{0})=0$ et on trouve $x=x_{0}+8\ell$, avec $\ell\in\mathbb{Z}$ (le terme k ne nous intéresse pas). Nous avons donc trouvé les x qui sont solutions de $3x-8k=2$, ce qui équivaut à $9x-24k=6$, ce qui équivaut encore à $9x\equiv6$ (mod 24). Les solutions sont de la forme $x=6+8\ell$. On préfère les regrouper en 3 classes modulo 24 :

$$
x_{1} = 6 + 24 m, \quad x_{2} = 14 + 24 m, \quad x_{3} = 22 + 24 m \quad \text { avec } m \in \mathbb {Z}.
$$

### Remarque.

Expliquons le terme de « classe » utilisé ici. Nous avons considéré ici que l'équation $9x \equiv 6 \pmod{24}$ est une équation d'entiers. On peut aussi considérer que 9, x, 6 sont des classes d'équivalence modulo 24, et l'on noterait alors $\overline{9x} = \overline{6}$. On trouverait comme solutions trois classes d'équivalence :

$$
\overline {{x_{1}}} = \overline {{6}}, \quad \overline {{x_{2}}} = \overline {{14}}, \quad \overline {{x_{3}}} = \overline {{22}}.
$$

Démonstration.

1.

$$
\begin{array}{l} x \in \mathbb {Z} \text { est un solution de l'équation } a x \equiv b \pmod {n} \\ \Longleftrightarrow \exists k \in \mathbb {Z} \quad a x = b + k n \\ \Longleftrightarrow \exists k \in \mathbb {Z} \quad a x - k n = b \\ \Longleftrightarrow \operatorname{pgcd} (a, n) | b \quad \text { par la proposition } 1 \end{array}
$$

Nous avons juste transformé notre équation $ax \equiv b \pmod{n}$ en une équation $ax - kn = b$ étudiée auparavant (voir section 2.3), seules les notations changent : $au + bv = c$ devient $ax - kn = b$.

2. Supposons qu'il existe des solutions. Nous allons noter $d = \gcd(a, n)$ et écrire $a = da'$, $n = dn'$ et $b = db'$ (car par le premier point $d|b$ ). L'équation $ax - kn = b$ d'inconnues $x, k \in \mathbb{Z}$ est alors équivalente à l'équation $a'x - kn' = b'$, notée ( $\star$ ). Nous savons résoudre cette équation (voir de nouveau la proposition 1), si $(x_0, k_0)$ est une solution particulière de ( $\star$ ) alors on connaît tous les $(x, k)$ solutions. En particulier $x = x_0 + \ell n'$ avec $\ell \in \mathbb{Z}$ (les $k$ ne nous intéressent pas ici).

Ainsi les solutions $x \in \mathbb{Z}$ sont de la forme $x = x_0 + \ell \frac{n}{\operatorname{pgcd}(a,n)}$, $\ell \in \mathbb{Z}$ où $x_0$ est une solution particulière de $ax \equiv b \pmod{n}$. Et modulo $n$ cela donne bien $\operatorname{pgcd}(a,n)$ classes distinctes.

<!-- p. 12 -->
### 4.3. Petit théorème de Fermat

Théorème 4 (Petit théorème de Fermat).

Si $p$ est un nombre premier et $a \in \mathbb{Z}$ alors

$$
a^{p} \equiv a (\mathrm{mod} p)
$$

Corollaire 4.

Si p ne divise pas a alors

$$
a^{p - 1} \equiv 1 (\mathrm{mod} p)
$$

### Lemme 3.

$p \text{ divise } \binom{p}{k} \text{ pour } 1 \leqslant k \leqslant p - 1, c' \text{ est-à-dire } \binom{p}{k} \equiv 0 \ (\text{mod } p).$

Démonstration. $\binom{p}{k} = \frac{p!}{k!(p-k)!}$ donc $p! = k!(p-k)! \binom{p}{k}$. Ainsi $p|k!(p-k)! \binom{p}{k}$. Or comme $1 \leqslant k \leqslant p-1$ alors p ne divise pas $k!$ (sinon p divise l'un des facteurs de $k!$ mais il sont tous < p). De même p ne divise pas $(p-k)!$, donc par le lemme d'Euclide p divise $\binom{p}{k}$.

Preuve du théorème. Nous le montrons par récurrence pour les $a \geqslant 0$.

- Si a = 0 alors $0 \equiv 0 \pmod{p}$.

- Fixons $a \geqslant 0$ et supposons que $a^p \equiv a \pmod{p}$. Calculons $(a + 1)^p$ à l'aide de la formule du binôme de Newton :

$$
(a + 1)^{p} = a^{p} + \binom {p} {p - 1} a^{p - 1} + \binom {p} {p - 2} a^{p - 2} + \dots + \binom {p} {1} + 1
$$

Réduisons maintenant modulo p :

$$
\begin{array}{r l} (a + 1)^{p} & \equiv a^{p} + \binom {p} {p - 1} a^{p - 1} + \binom {p} {p - 2} a^{p - 2} + \dots + \binom {p} {1} + 1 \pmod {p} \\ & \equiv a^{p} + 1 \pmod {p} \quad \text {grâce au lemme 3} \\ & \equiv a + 1 \pmod {p} \quad \text {à cause de l'hypothèse de récurrence} \end{array}
$$

- Par le principe de récurrence nous avons démontré le petit théorème de Fermat pour tout $a \geqslant 0$. Il n'est pas dur d'en déduire le cas des $a \leqslant 0$.

### Exemple 17.

Calculons 14 $^{3141}$ (mod 17). Le nombre 17 étant premier on sait par le petit théorème de Fermat que 14 $^{16} \equiv 1$ (mod 17). Écrivons la division euclidienne de 3141 par 16 :

$$
3 1 4 1 = 16 \times 1 9 6 + 5.
$$

Alors

$$
\begin{array}{r l} 1 4^{3141} & \equiv 1 4^{16 \times 196 + 5} \equiv 1 4^{16 \times 196} \times 1 4^{5} \\ & \equiv (1 4^{16})^{196} \times 1 4^{5} \equiv 1^{196} \times 1 4^{5} \\ & \equiv 1 4^{5} \pmod {17} \end{array}
$$

Il ne reste plus qu'à calculer $14^{5}$ modulo 17. Cela peut se faire rapidement: $14 \equiv -3 \pmod{17}$ donc $14^{2} \equiv (-3)^{2} \equiv 9 \pmod{17}$, $14^{3} \equiv 14^{2} \times 14 \equiv 9 \times (-3) \equiv -27 \equiv 7 \pmod{17}$, $14^{5} \equiv 14^{2} \times 14^{3} \equiv 9 \times 7 \equiv 63 \equiv 12 \pmod{17}$. Conclusion: $14^{3141} \equiv 14^{5} \equiv 12 \pmod{17}$.

Mini-exercices.

1. Calculer les restes modulo 10 de $122 + 455$, $122 \times 455$, $122^{455}$. Mêmes calculs modulo 11, puis modulo 12.

2. Prouver qu'un entier est divisible par 3 si et seulement si la somme de ses chiffres est divisible par 3.

3. Calculer $3^{10}$ (mod 23).

4. Calculer $3^{100}$ (mod 23).

<!-- p. 13 -->
