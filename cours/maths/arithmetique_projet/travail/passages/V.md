# Dossier de la partie V

## Plan

I. Divisibilité et division euclidienne
II. PGCD et algorithme d'Euclide
III. Théorèmes de Bézout et de Gauss, PPCM
IV. Nombres premiers
V. Congruences
  A. Relation de congruence
    1. Définition et classes
    2. Compatibilité avec les opérations
    3. Critères de divisibilité et calculs de puissances
  B. Équations de congruence
    1. Inverse modulo n
    2. Équation ax ≡ b modulo n
  C. Petit théorème de Fermat
    1. Énoncés et démonstrations
    2. Applications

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
| V | a congru à b modulo n | $a \equiv b \ [n]$ | $a \equiv b \pmod n$, $a = b \pmod n$ |
| V | coefficient binomial | $\binom{p}{k}$ | |
| V | classe de x modulo n | $\overline{x}$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | L2 traite des polynômes : rien n'en est repris, sauf la phrase sur les entiers citée en R137. Aucun énoncé sur les polynômes dans le cours |
| D2 | toutes | - | Hors programme : le programme PTSI se limite à N (divisibilité, division euclidienne, PGCD, PPCM, algorithme d'Euclide, nombres premiers, décomposition). Extension à Z, caractérisations par la divisibilité, Bézout, Gauss, valuations, congruences et Fermat le dépassent. Suivre la colonne décision du tableau |
| D11 | V | R140 | Congruence définie pour n entier naturel (L3) ; n non nul pour les classes et les inverses. L4 prend n supérieur ou égal à 2 : simple convention. Signaler que n et -n donnent la même relation |
| D12 | V | R145 | Remplacer « 20xx, année en cours » par un entier naturel k quelconque |
| D13 | toutes | - | Les renvois des sources à des pages, propositions et exemples numérotés sont remplacés par des renvois internes au cours |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L3:l877-895 | n est un entier naturel |
| L3:l917-958 | n est un entier naturel non nul |
| L4:l556-698 | n est un entier supérieur ou égal à 2 |
| L4:l703-761 | p est un nombre premier |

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

## Erreurs des sources déjà repérées

ERREUR | R146 | - | L3 p.17 | (a, b, a', b') dans Z^2 | (a, b, a', b') dans Z^4 | quatre entiers
ERREUR | R147 | - | L4 p.10 | c ≡ d + ln | c = d + ln | l'égalité est utilisée juste après

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R140 | Congruence modulo n, formulation avec k, notations | définition | L3:l871-875,L4:l560-566,L4:l568-572 | V.A.1 | mixte ; HP PT/PTSI |
| R141 | n divise a si et seulement si a est congru à 0 | propriété | L4:l574 | V.A.1 | garder L4 ; HP PT/PTSI |
| R142 | La congruence est une relation d'équivalence, classes de congruence, signe de n | proposition + preuve | L3:l877,L4:l576-584,L4:l600-604 | V.A.1 | à compléter : preuve (réflexivité, symétrie, transitivité), la source dit « utiliser la définition » ; HP PT/PTSI |
| R143 | Il existe exactement n classes modulo n | proposition + preuve | L3:l879-883,L3:l885 | V.A.1 | à compléter : détail du passage par la division euclidienne ; HP PT/PTSI |
| R144 | Trouver le représentant entre 0 et n - 1 par division euclidienne | méthode | L4:l637-639 | V.A.1 | garder L4 ; HP PT/PTSI |
| R145 | Exemples de congruences | exemple | L4:l592-598 | V.A.1 | garder L4 ; HP PT/PTSI |
| R146 | Compatibilité avec l'addition et la multiplication | proposition + preuve | L3:l887-895,L3:l897-899,L4:l576,l586,L4:l576,l588 | V.A.2 | garder L3 ; HP PT/PTSI |
| R147 | Compatibilité avec la multiplication, avec a = b + kn | preuve | L4:l607 | V.A.2 | autre preuve de R146, partie produit ; HP PT/PTSI |
| R148 | Compatibilité avec les puissances | propriété + preuve | L4:l576,l590,L4:l609 | V.A.2 | garder L4 ; HP PT/PTSI |
| R149 | Critère de divisibilité par 9 | proposition + preuve | L3:l901-913,L4:l613-627 | V.A.3 | mixte ; HP PT/PTSI |
| R150 | 488889 est divisible par 9 | exemple | L4:l629-635 | V.A.3 | garder L4 ; HP PT/PTSI |
| R151 | Critère de divisibilité par 3 | propriété | L4:l767 | V.A.3 | à compléter : preuve sur le modèle du critère par 9 ; HP PT/PTSI |
| R152 | Calculer une puissance modulo n : calcul direct, puissances successives, exposant en base 2 | méthode | L4:l641-649 | V.A.3 | garder L4 ; HP PT/PTSI |
| R153 | Reste de 2 puissance 21 modulo 37 | exemple | L4:l641-649 | V.A.3 | garder L4 ; HP PT/PTSI |
| R154 | Inverse modulo n | définition | L3:l919-921 | V.B.1 | garder L3 ; HP PT/PTSI |
| R155 | a a un inverse modulo n si et seulement si a et n sont premiers entre eux | proposition + preuve | L3:l923-929,L3:l934 | V.B.1 | garder L3 ; HP PT/PTSI |
| R156 | Calculer un inverse modulo n par Bézout | méthode | L3:l936 | V.B.1 | garder L3 ; HP PT/PTSI |
| R157 | Résolution de ax ≡ c avec un inverse de a, solution unique modulo n | proposition + preuve | L3:l938-944,L3:l946,L3:l948-950 | V.B.1 | garder L3, la solution unique suppose a et n premiers entre eux ; HP PT/PTSI |
| R158 | Résolution de 3x ≡ 2 modulo 7 | exemple | L3:l952-958 | V.B.1 | garder L3 ; HP PT/PTSI |
| R159 | L'équation ax ≡ b modulo n a des solutions si et seulement si le PGCD de a et n divise b | proposition + preuve | L4:l652-658,L4:l686-694 | V.B.2 | garder L4 ; HP PT/PTSI |
| R160 | Solutions de ax ≡ b modulo n, nombre de classes | proposition + preuve | L4:l654-656,l660,L4:l696-698 | V.B.2 | à compléter : les classes obtenues sont distinctes et en nombre égal au PGCD ; HP PT/PTSI |
| R161 | Résolution de 9x ≡ 6 modulo 24 | exemple | L4:l662-676 | V.B.2 | garder L4 ; HP PT/PTSI |
| R162 | Solutions vues comme des classes d'équivalence | remarque | L4:l678-684 | V.B.2 | garder L4 ; HP PT/PTSI |
| R163 | p divise les coefficients binomiaux de p et k, k entre 1 et p - 1 | lemme + preuve | L3:l964-968,L3:l974,L3:l1322-1330,L4:l721-723 | V.C.1 | garder L3 ; HP PT/PTSI |
| R164 | p divise les coefficients binomiaux, par les factorielles et le lemme d'Euclide | preuve | L4:l725 | V.C.1 | autre preuve de R163 ; HP PT/PTSI |
| R165 | Puissance p d'une somme modulo p | proposition + preuve | L3:l964-966,l970-972,L3:l974,L3:l1332-1336 | V.C.1 | garder L3 ; HP PT/PTSI |
| R166 | Petit théorème de Fermat | théorème + preuve | L3:l976-978,L3:l982-984,L3:l1338-1352,L4:l705-711,L4:l727-743 | V.C.1 | mixte ; HP PT/PTSI |
| R167 | Fermat quand p ne divise pas a : a puissance p - 1 congru à 1 | corollaire + preuve | L3:l986-988,L3:l992,L3:l1354-1358,L4:l713-719 | V.C.1 | mixte ; HP PT/PTSI |
| R168 | Calculer une grande puissance modulo un nombre premier | méthode | L4:l747-761 | V.C.2 | garder L4 ; HP PT/PTSI |
| R169 | Reste de 14 puissance 3141 modulo 17 | exemple | L4:l747-761 | V.C.2 | garder L4 ; HP PT/PTSI |
| R170 | Principe du cryptage par deux nombres premiers secrets | remarque | L4:l12-22 | V.C.2 | garder L4 ; HP PT/PTSI |

# Extraits des sources

## L3 p. 16, lignes 863-1000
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

## L4 p. 9, lignes 552-775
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
