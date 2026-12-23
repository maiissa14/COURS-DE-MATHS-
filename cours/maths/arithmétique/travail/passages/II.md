# Partie II : lignes du tableau

| R26 | Existence du plus grand diviseur commun de deux entiers naturels non tous les deux nuls (partie non vide et majorée) | propriété + preuve | L1:p3,L2:p4 | II.A.1 | mixte (même argument) |
| R27 | PGCD de deux entiers naturels non tous les deux nuls, noté a ∧ b | définition | L1:p3,L2:p4 | II.A.1 | mixte (énoncés identiques) ; version du programme PTSI |
| R28 | Le PGCD de deux entiers naturels non tous les deux nuls est supérieur ou égal à 1 | remarque | L1:p3,L2:p4 | II.A.1 | mixte ; préciser « naturels » (L2) |
| R29 | PGCD de 12 et 15 par les listes de diviseurs | exemple | L1:p3,L2:p4 | II.A.1 | mixte |
| R30 | PGCD de 21 et 14 (7), de 12 et 32 (4), de 21 et 26 (1) | exemple | L4:p2 | II.A.1 | garder L4 |
| R31 | a naturel non nul : a ∧ 0 = a | exemple | L1:p3,L2:p4,L4:p2 | II.A.1 | mixte ; L4 écrit « pour tout a ≥ 0 » : le cas a = 0 demande la convention R36 (ERREUR signalée) |
| R32 | a ∧ (ka) = a pour k ∈ ℤ et a ≥ 0 ; a ∧ 1 = 1 | exemple | L4:p2 | II.A.1 | garder L4 ; le cas a = 0 de la première égalité demande la convention R36 (ERREUR signalée) |
| R33 | Lemme : a = bq + r, b ≠ 0 : mêmes diviseurs communs, a ∧ b = b ∧ r | lemme + preuve | L1:p4,8,L2:p4,19,L4:p2-3 | II.A.2 | mixte : énoncé de L1 et L2 (q et r naturels quelconques), plus général que celui de L4 (division euclidienne, a et b non nuls) ; 𝒟 au sens de ℤ, vrai aussi avec 𝒟_ℕ ; deux preuves : première L1 et L2 (inclusions), deuxième L4 (diviseur d) |
| R34 | a ∧ b = b ∧ (a - qb) pour tout q ∈ ℤ ; le quotient euclidien est choisi pour optimiser l'algorithme | remarque | L4:p2 | II.A.2 | garder L4 ; pas de preuve dans la source ; énoncé à compléter : a, b ∈ ℕ* (contexte du lemme 1 de L4) |
| R35 | Caractérisation du PGCD : 𝒟(d) = 𝒟(a) ∩ 𝒟(b), et unicité de d ∈ ℕ* | théorème + preuve | L2:p4,20 | II.A.2 | garder L2 ; principe de démonstration donné |
| R36 | Convention 0 ∧ 0 = 0 | remarque | L2:p4 | II.A.2 | garder L2 ; convention en plus de R27 (le programme définit le PGCD quand l'un au moins est non nul) |
| R37 | Déterminer un PGCD : exhiber un diviseur commun d tel que tout diviseur commun divise d | méthode | L2:p5 | II.A.2 | garder L2 |
| R38 | (ka) ∧ (kb) = k (a ∧ b) pour k ∈ ℕ* | proposition + preuve | L2:p5,20 | II.A.2 | garder L2 ; principe de démonstration donné |
| R39 | Le PGCD est le plus grand diviseur commun pour l'ordre naturel et pour la divisibilité | remarque | L2:p5 | II.A.2 | garder L2 |
| R40 | Cas a = b = 0 : 0 est le plus grand diviseur commun pour la divisibilité, sens de la convention | remarque | L2:p5 | II.A.2 | garder L2 |
| R41 | PGCD de deux entiers relatifs : PGCD des valeurs absolues | définition | L2:p6 | II.A.3 | garder L2 |
| R42 | PGCD de deux entiers relatifs non tous les deux nuls : plus grand entier qui divise à la fois a et b | définition | L4:p2 | II.A.3 | garder L4 ; ligne séparée de R41 (définition directe dans ℤ, sans valeur absolue) ; même PGCD ; signaler la notation pgcd(a, b) |
| R43 | Caractérisation du PGCD de deux entiers relatifs : unique d ∈ ℕ tel que 𝒟(d) = 𝒟(a) ∩ 𝒟(b) | propriété | L2:p6 | II.A.3 | garder L2 ; pas de preuve détaillée dans la source |
| R44 | PPCM de deux entiers naturels non nuls, noté a ∨ b (avec justification de l'existence) | définition + preuve | L1:p4,L2:p10,L4:p6 | II.B.1 | mixte : énoncé de L1 et L2 (« strictement positifs ») ; L4 écrit « plus petit entier ≥ 0 », ce qui donnerait toujours 0 (ERREUR signalée) ; au programme PTSI |
| R45 | 12 ∨ 9 = 36 | exemple | L4:p6 | II.B.1 | garder L4 |
| R46 | Le PPCM est-il aussi le plus petit pour la divisibilité ? (question résolue par R47) | remarque | L2:p10 | II.B.1 | garder L2 |
| R47 | Caractérisation du PPCM : a et b divisent n équivaut à m divise n, et unicité de m ∈ ℕ | théorème + preuve | L2:p11,22,L4:p6 | II.B.2 | garder L2 ; la Prop. 3 de L4 (a divise c et b divise c entraînent a ∨ b divise c) est le sens direct, sans preuve (L4 dit seulement qu'elle se démontre par la décomposition en facteurs premiers) ; principe de démonstration donné |
| R48 | a divise c et b divise c n'entraînent pas ab divise c | mise en garde | L4:p6 | II.B.2 | garder L4 ; renvoyer à R100 (vrai si a et b sont premiers entre eux) |
| R49 | 6 et 9 divisent 36, 6 × 9 ne divise pas 36, mais 6 ∨ 9 = 18 divise 36 | exemple | L4:p6 | II.B.2 | garder L4 |
| R50 | Déterminer un PPCM : exhiber un multiple commun m qui divise tout multiple commun | méthode | L2:p11 | II.B.2 | garder L2 |
| R51 | (ka) ∨ (kb) = k (a ∨ b) pour a, b, k ∈ ℕ* | propriété + preuve | L2:p11 | II.B.2 | garder L2 ; donnée comme « Ex. 6 » mais c'est une propriété générale démontrée : énoncé au corps, preuve à l'Annexe A |
| R52 | PPCM de deux entiers relatifs non nuls et caractérisation dans ℤ | remarque + définition | L2:p11 | II.B.3 | garder L2 |
| R53 | Convention a ∨ b = 0 si a = 0 ou b = 0 ; caractérisation encore vérifiée | remarque | L2:p11 | II.B.3 | garder L2 |
| R54 | Algorithme d'Euclide : principe (remplacer (a,b) par (b,r)) et programme Python | méthode | L1:p4,L2:p5 | II.C.1 | mixte ; au programme PTSI ; le programme Python est identique dans L1 et L2 |
| R55 | Algorithme d'Euclide à la main : divisions euclidiennes successives jusqu'à un reste nul, égalités des PGCD à chaque étape | méthode | L4:p3 | II.C.1 | garder L4 ; ligne séparée de R54 (écriture par la suite des restes) ; restes notés a_0, a_1, ... (voir notations.md) ; au programme PTSI |
| R56 | Calcul de 782 ∧ 221 par l'algorithme d'Euclide | exemple | L1:p4 | II.C.1 | garder L1 |
| R57 | Calcul de 600 ∧ 124 par l'algorithme d'Euclide (résultat 4) | exemple | L4:p3 | II.C.1 | garder L4 |
| R58 | Flèches entre les divisions successives : diviseur et reste deviennent dividende et diviseur | figure | L4:p3 | II.C.1 | figure à extraire, dans l'exemple R57 (Annexe B) |
| R59 | Calcul de 9945 ∧ 3003 par l'algorithme d'Euclide (résultat 39) | exemple | L4:p3 | II.C.1 | garder L4 |
| R60 | Cas b = 0 (aucune division) et cas a < b (échange de a et b) | remarque | L2:p6 | II.C.2 | garder L2 |
| R61 | Terminaison de l'algorithme d'Euclide | remarque | L1:p4,L2:p6,L4:p3 | II.C.2 | mixte ; L1 précise que b est positif à partir de la première itération ; L4 : suite strictement décroissante de restes positifs ou nuls (ERREUR signalée : « plus petit que le quotient ») |
| R62 | Le PGCD est le dernier reste non nul | remarque | L1:p4,L2:p6,L4:p3 | II.C.2 | mixte ; à lire avec R60 (si b = 0, aucune division) |

# Passages sources

## L1 p. 3
2 Division euclidienne sur $\mathbb{N}$

**Théorème 1**
Soit $a$ un entier naturel et $b$ un entier naturel *non nul*. Il existe un unique couple d'entiers naturels $(q, r)$ tel que :
$$a = bq + r \quad\text{et}\quad 0 \leqslant r < b. \qquad (*)$$
- $q$ est appelé **quotient de la division euclidienne** de $a$ par $b$,
- $r$ est appelé **reste de la division euclidienne** de $a$ par $b$.

Démonstration page 658

**Principe de démonstration.** On peut procéder par analyse-synthèse : si le couple $(q, r)$ convient, alors $q$ est le plus grand entier $n$ tel que $bn \leqslant a$ et $r = a - bq$. On vérifie alors qu'un tel couple existe et convient.

**Remarque** Si $q$ désigne le quotient de la division euclidienne de $a$ par $b \in \mathbb{N}^*$, on a $bq \leqslant a < bq + b$, c'est-à-dire $q \leqslant \dfrac{a}{b} < q + 1$. Donc $q = \left\lfloor \dfrac{a}{b} \right\rfloor$ où $\lfloor x \rfloor$ est la partie entière de $x$.

**Proposition 2**
Étant donné $a \in \mathbb{N}$ et $b \in \mathbb{N}^*$, on a $b \mid a$ si, et seulement si, le reste de la division euclidienne de $a$ par $b$ est nul.
Démonstration page 658

II PGCD, PPCM

1 Définitions

Soit $a$ et $b$ deux entiers naturels non tous les deux nuls.
L'ensemble des diviseurs communs à $a$ et $b$ est une partie de $\mathbb{N}$, non vide puisqu'elle contient $1$, et majorée, par exemple, par $\max(a,b)$ (et même par $\min(a,b)$, si $a$ et $b$ sont tous les deux non nuls). Elle possède donc un plus grand élément, supérieur ou égal à $1$.

**Définition 2**
Soit $a$ et $b$ deux entiers naturels *non tous les deux nuls*.
Le **PGCD** de $a$ et $b$, noté $a \wedge b$, est le plus grand des diviseurs communs à $a$ et $b$.

**Remarque**
Deux entiers non tous les deux nuls ont toujours un PGCD supérieur ou égal à $1$.

**Ex. 1.** L'ensemble des diviseurs de $12$ est $\{1,2,3,4,6,12\}$ et celui de $15$ est $\{1,3,5,15\}$, donc $1$ et $3$ sont les seuls diviseurs communs à $12$ et $15$ et le plus grand d'entre eux est $3$ donc $12 \wedge 15 = 3$.

**Ex. 2.** Si $a$ est un entier naturel non nul, on a $a \wedge 0 = a$ puisque $a$ est le plus grand diviseur de $a$ et qu'il divise également $0$.

## L1 p. 4
**Ex. 3. Écriture sous forme irréductible d'une fraction**
Soit $(a,b) \in \mathbb{N} \times \mathbb{N}^*$, $d = a \wedge b$ et $(a', b') \in \mathbb{N} \times \mathbb{N}^*$ tel que :
$$a = a'd \quad\text{et}\quad b = b'd.$$
L'entier $d$ étant non nul, on a $\frac{a}{b} = \frac{a'}{b'}$. Par ailleurs, $a' \wedge b'$ est un diviseur commun à $a'$ et $b'$ donc $(a' \wedge b')d$ est un diviseur commun à $a$ et $b$. Par maximalité de $d$, il vient $a' \wedge b' = 1$.
On dit de $\frac{a'}{b'}$ que c'est une **fraction irréductible**.

Soit $a$ et $b$ deux entiers naturels non nuls.
L'ensemble des multiples strictement positifs communs à $a$ et $b$ est une partie de $\mathbb{N}$, non vide car elle contient $ab$, ce qui justifie l'existence de son plus petit élément.

**Définition 3**
Le **PPCM** de deux entiers naturels non nuls $a$ et $b$, noté $a \vee b$, est le plus petit des multiples *strictement positifs* communs à $a$ et $b$.

2 Algorithme d'Euclide

**Lemme 3**
Soit $a$, $b$ deux entiers naturels, avec $b \neq 0$. On suppose $a = bq + r$, avec $q$ et $r$ des entiers naturels.
Alors $\mathcal{D}(a) \cap \mathcal{D}(b) = \mathcal{D}(b) \cap \mathcal{D}(r)$ et, en particulier, $a \wedge b = b \wedge r$.
Démonstration page 658

L'**algorithme d'Euclide**, donné ci-contre en Python, permet de calculer un PGCD à l'aide du lemme 3 et de la division euclidienne : si $b$ est non nul, le PGCD de $a$ et $b$ est le même que celui de $b$ et du reste $r$ de la division euclidienne de $a$ par $b$. Il suffit donc de remplacer $(a,b)$ par $(b,r)$ et de recommencer.

```python
def pgcd(a,b):
   while b != 0:
      (a,b) = (b,a%b)
   return a
```

**Remarques**
- La terminaison de l'algorithme est assurée par le fait que la variable entière $b$ est positive à partir de la première itération, diminue strictement à chaque itération et donc finit par s'annuler.
- Le PGCD est alors le dernier reste non nul.

**Ex. 4.** Calculons $782 \wedge 221$ en utilisant l'algorithme d'Euclide.
On a les divisions euclidiennes successives suivantes :
$$782 = 3 \times 221 + 119, \quad 221 = 119 + 102, \quad 119 = 102 + 17 \quad\text{et}\quad 102 = 6 \times 17 + 0.$$
On en déduit :
$$782 \wedge 221 = 221 \wedge 119 = 119 \wedge 102 = 102 \wedge 17 = 17 \wedge 0 = 17.$$

## L1 p. 8
Démonstrations

**Théorème 1** Soit $A = \{ n \in \mathbb{N} : bn \leqslant a \}$.

**Unicité.** Soit $(q,r) \in \mathbb{N}^2$ tel que $a = bq + r$ et $0 \leqslant r < b$. Alors $bq \leqslant a$, ce qui prouve que $q$ est dans $A$, et, pour tout $n \geqslant q+1$ :
$$a < bq + b = b(q+1) \leqslant nb \quad\text{donc}\quad n \notin A.$$
Ainsi, $q$ est le plus grand élément de $A$, ce qui prouve son unicité. Alors $r = a - bq$ est aussi unique.

**Existence.** L'ensemble $A$ est une partie de $\mathbb{N}$ non vide et majorée. En effet, puisque $b \geqslant 1$ et $a \geqslant 0$, on a $ab \geqslant a$ et ainsi :
- $0 \in A$ car $a \geqslant 0$, donc $A$ est non vide ;
- $(1+a)b > ab \geqslant a$, donc :
  $$\forall n \in \mathbb{N} \quad n \geqslant 1 + a \implies bn > a \implies n \notin A,$$
  ce qui prouve que $A$ est majorée par $1 + a$.

Donc $A$ admet un plus grand élément $q$ qui vérifie alors :
- $bq \leqslant a$ puisque $q \in A$,
- $b(q+1) > a$ puisque $q + 1 \notin A$.

En posant $r = a - bq$, on a alors $a = bq + r$ et $0 \leqslant r < b(q+1) - bq = b$.

**Proposition 2** Notons $q$ et $r$ le quotient et le reste de la division euclidienne de $a$ par $b$.
- Si $r = 0$, alors $a = bq$ et donc $b \mid a$.
- Réciproquement, si $b \mid a$, alors on a $a = bk + 0$ avec $k \in \mathbb{N}$ et $0 \leqslant 0 < b$. L'unicité de la division euclidienne nous donne donc $k = q$ et $r = 0$.

On a donc l'équivalence $b \mid a \iff r = 0$.

**Lemme 3** L'entier $b$ est non nul donc $a \wedge b = \max (\mathcal{D}(a) \cap \mathcal{D}(b))$ et $b \wedge r = \max (\mathcal{D}(b) \cap \mathcal{D}(r))$ existent.
La relation $a = bq + r$ montre que tout diviseur commun à $b$ et $r$ est un diviseur de $a$ (et de $b$) donc $\mathcal{D}(b) \cap \mathcal{D}(r) \subset \mathcal{D}(a) \cap \mathcal{D}(b)$.
L'inclusion réciproque provient de même de la relation $r = a - bq$.

**Proposition 4** Pour tout $n \geqslant 2$, on note $\mathcal{H}_n$ la propriété « $n$ est un produit de nombres premiers ».
**Initialisation** $\mathcal{H}_2$ est vérifiée car $2$ est un nombre premier.
**Hérédité** Soit $n \geqslant 3$ tel que $H_k$ soit vérifiée pour tout $k \in [\![2, n-1]\!]$.
Si $n$ est un nombre premier, comme pour l'initialisation, il n'y a rien à faire.
Sinon, il existe $(a,b) \in [\![2, n-1]\!]^2$ tel que $n = ab$. Par hypothèse de récurrence forte, $a$ et $b$ sont des produits de nombres premiers donc $n$ l'est aussi.

**Proposition 5** Si $n$ est un entier naturel, l'entier $N = n! + 1$ admet un diviseur premier $p$ (éventuellement lui-même). Si $p \leqslant n$, alors $p$ divise $N$ et $n!$ et donc leur différence $1$, ce qui est impossible. Donc $p > n$.
On a montré que, pour tout entier $n$, il existe un nombre premier $p$ strictement supérieur à $n$, ce qui prouve que l'ensemble des nombres premiers est non majoré, donc infini.

## L2 p. 4
## II PGCD, PPCM
### 1 Définition du PGCD

Soit $a$ et $b$ deux entiers naturels non tous les deux nuls.
L’ensemble des diviseurs communs à $a$ et $b$ est une partie de $\mathbb{Z}$, non vide puisqu’elle contient $1$, et majorée par exemple par $\max(a,b)$ (et même par $\min(a,b)$, si $a$ et $b$ sont tous les deux non nuls). Elle possède donc un plus grand élément, supérieur ou égal à $1$.

**Définition 2.** Soit $a$ et $b$ deux entiers naturels *non tous les deux nuls*.
Le **PGCD** de $a$ et $b$, noté $a\wedge b$, est le plus grand des diviseurs communs à $a$ et $b$.

**Ex. 1.** L’ensemble des diviseurs positifs de $12$ est $\{1,2,3,4,6,12\}$ et celui de $15$ est $\{1,3,5,15\}$, donc $1$ et $3$ sont les seuls diviseurs positifs communs à $12$ et $15$ et le plus grand d’entre eux est $12\wedge15=3$.

**Ex. 2.** Si $a$ est un entier naturel non nul, on a $a\wedge0=a$ puisque $a$ est le plus grand diviseur de $a$ et qu’il divise également $0$.

**Remarque.** Deux entiers naturels non tous les deux nuls ont toujours un PGCD supérieur ou égal à $1$.

### 2 Caractérisation du PGCD

**Lemme 5.** Soit $a$, $b$ deux entiers naturels, avec $b\neq0$. On suppose $a=bq+r$, avec $q$ et $r$ des entiers naturels.
Alors $\mathcal{D}(a)\cap\mathcal{D}(b)=\mathcal{D}(b)\cap\mathcal{D}(r)$ et, en particulier, $a\wedge b=b\wedge r$.
*(Démonstration page 659)*

**Théorème 6.** Soit $a$ et $b$ deux entiers naturels non tous les deux nuls et $d$ leur PGCD.
Alors $\mathcal{D}(d)=\mathcal{D}(a)\cap\mathcal{D}(b)$, c’est-à-dire :
$$\forall n\in\mathbb{N}\quad (n\mid a \text{ et } n\mid b)\iff n\mid d. \qquad (*)$$
Le PGCD de $a$ et $b$ est le seul élément $d\in\mathbb{N}^*$ à vérifier l’équivalence $(*)$.
*(Démonstration page 660)*

*Principe de démonstration.* On démontre par récurrence forte la propriété $H_b$ : « pour tout $a$, on a $\mathcal{D}(a)\cap\mathcal{D}(b)=\mathcal{D}(a\wedge b)$ » en utilisant la division euclidienne de $a$ par $b$.

**Remarque.** Si $a=b=0$, on a $\mathcal{D}(a)\cap\mathcal{D}(b)=\mathbb{Z}=\mathcal{D}(0)$. On peut donc poser, par convention, $0\wedge0=0$, ce qui permet d’avoir, dans tous les cas :
$$\mathcal{D}(a)\cap\mathcal{D}(b)=\mathcal{D}(a\wedge b).$$

## L2 p. 5
**Point méthode.** Dans la pratique, pour déterminer le PGCD de deux entiers $a$ et $b$ non tous les deux nuls, il suffit d’exhiber un diviseur $d$ commun à $a$ et $b$ qui vérifie l’implication :
$$\forall n\in\mathbb{N}\quad (n\mid a \text{ et } n\mid b)\implies n\mid d.$$
L’implication réciproque (indispensable pour déterminer le PGCD d’après le théorème 6 de la page ci-contre) est alors une conséquence immédiate du fait que $d$ divise $a$ et $b$.

**Proposition 7.** Soit $a$ et $b$ deux entiers naturels non tous les deux nuls et $k\in\mathbb{N}^*$. Alors :
$$(ka)\wedge(kb)=k\,(a\wedge b).$$
*(Démonstration page 660)*

*Principe de démonstration.* On note $d$ le quotient de la division de $(ka)\wedge(kb)$ par $k$. Vérifier que $d$ divise $a$ et $b$ et aussi l’implication :
$$\forall n\in\mathbb{N}\quad (n\mid a \text{ et } n\mid b)\implies n\mid d.$$

**Remarques**
- Soit $a$ et $b$ deux entiers naturels non tous les deux nuls. Posons $d=a\wedge b$. D’après la définition 2 de la page précédente, $d$ est le plus grand élément de $\mathcal{D}(a)\cap\mathcal{D}(b)$ au sens de l’ordre naturel $\leqslant$ de $\mathbb{N}$.
  De plus, on a l’implication :
  $$n\in\mathcal{D}(a)\cap\mathcal{D}(b)\implies n\mid d,$$
  donc $d$ est aussi le plus grand élément de $\mathcal{D}(a)\cap\mathcal{D}(b)$, au sens de la divisibilité.
  Ainsi, le pgcd de $a$ et $b$ est le plus grand élément de $\mathcal{D}(a)\cap\mathcal{D}(b)$ à la fois pour l’ordre naturel et pour la relation de divisibilité.
- En revanche, lorsque $a=b=0$, parmi les diviseurs communs à $a$ et $b$ (c’est-à-dire tous les entiers), il n’en existe pas de plus grand pour l’ordre naturel de $\mathbb{N}$, mais $0$ est bien le plus grand d’entre eux pour la relation de divisibilité. La convention $0\wedge0=0$ (remarque de la page ci-contre) prend alors tout son sens.

### 3 Algorithme d’Euclide

L’**algorithme d’Euclide**, donné ci-contre en Python 3, permet de calculer un PGCD à l’aide du lemme 5 de la page précédente et de la division euclidienne : si $b$ est non nul, le PGCD de $a$ et $b$ est le même que celui de $b$ et du reste $r$ de la division euclidienne de $a$ par $b$. Il suffit donc de remplacer $(a,b)$ par $(b,r)$ et de recommencer.

```python
def pgcd(a,b):
   while b != 0:
      (a,b) = (b,a%b)
   return a
```

## L2 p. 6
**Remarques**
- Lorsque $b=0$, on n’effectue aucune division et le résultat obtenu est bien $a=a\wedge0$.
- Lorsque $a<b$, la première division donne $a$ pour reste et l’algorithme commence donc par échanger $a$ et $b$. Par la suite, on a toujours $a>b$.
- La terminaison de l’algorithme est assurée par le fait que la variable entière $b$ diminue strictement à chaque itération et donc finit par s’annuler.
- Le PGCD est alors le dernier reste non nul.

### 4 Extension au cas des entiers relatifs

Les diviseurs et les multiples d’un entier $a$ sont les mêmes que ceux de $-a$. On peut donc étendre les définitions des PGCD aux entiers relatifs de la façon suivante.

**Définition 3.** Soit $a$ et $b$ deux entiers relatifs.
Le PGCD de $a$ et $b$, noté $a\wedge b$, est le PGCD de $|a|$ et $|b|$.

On conserve de façon évidente le résultat fondamental suivant : si $a$ et $b$ sont deux entiers relatifs, leur PGCD est l’unique entier naturel $d$ tel que $\mathcal{D}(d)=\mathcal{D}(a)\cap\mathcal{D}(b)$, c’est-à-dire tel que $d$ divise $a$ et $b$ et :
$$\forall n\in\mathbb{Z}\quad (n\mid a \text{ et } n\mid b)\implies n\mid d.$$

### 5 Coefficients de Bézout

**Théorème 8.** Soit $a$ et $b$ deux entiers relatifs. Il existe des entiers relatifs $u$ et $v$ tels que :
$$au+bv=a\wedge b.$$
Un tel $(u,v)$ est appelé un couple de **coefficients de Bézout** de $a$ et $b$.
*(Démonstration page 660)*

*Principe de démonstration.* Quitte à remplacer $a$ par $|a|$ et $b$ par $|b|$, il suffit de traiter le cas où $a$ et $b$ sont des entiers naturels. On démontre l’existence de $u$ et $v$ par une récurrence sur $b$ similaire à celle du théorème 6 de la page 644 : si $a=bq+r$ et si l’on dispose d’un couple $(u',v')$ tel que $bu'+rv'=d$, où $d=a\wedge b=b\wedge r$, alors on trouve facilement $u$ et $v$ tels que $au+bv=d$.

**Remarque.** Il n’y a pas unicité d’un tel couple de coefficients de Bézout. En effet, si $(u,v)$ est un tel couple, alors $(u-b,v+a)$ en est un autre car $a(u-b)+b(v+a)=d$.

*(Exo 17.1)*
#### Obtention des coefficients de Bézout par l’algorithme d’Euclide

Comme on l’a vu dans la démonstration précédente, lorsque l’on connaît un couple de coefficients de Bézout de $b$ et $r$, avec $a=bq+r$, on connaît un couple de coefficients de Bézout de $a$ et $b$.
Dans l’algorithme d’Euclide, il suffit donc de remonter les calculs en partant de la fin.

## L2 p. 10
**Définition 6.** Les entiers $a_1,\dots,a_k$ sont **premiers entre eux dans leur ensemble** s’ils n’ont pas de diviseurs communs autres que $1$ ou $-1$, c’est-à-dire si leur PGCD est égal à $1$.

**Attention.** Soit $k\geqslant2$ et $(a_1,\dots,a_k)\in\mathbb{Z}^k$. Ne pas confondre la propriété « les entiers $a_1,\dots,a_k$ sont premiers entre eux dans leur ensemble » avec le fait que les entiers $a_i$ soient **premiers entre eux deux à deux**, c’est-à-dire que $\forall(i,j)\in[\![1,k]\!]^2\quad i\neq j\implies a_i\wedge a_j=1$.
Il est clair que si les $a_i$ sont premiers entre eux deux à deux, alors ils sont premiers entre eux dans leur ensemble, mais la réciproque est fausse.

**Ex. 5.** En prenant $a=6$, $b=10$ et $c=15$, on a $a\wedge b\wedge c=1$ tandis que $a\wedge b=2$, $a\wedge c=3$ et $b\wedge c=5$.

**Proposition 16 (Identité de Bézout).** Les entiers $a_1,\dots,a_k$ sont premiers entre eux dans leur ensemble si, et seulement s’il existe une famille $(u_i)_{1\leqslant i\leqslant k}$ d’entiers relatifs telle que :
$$\sum_{i=1}^{k}u_ia_i=1.$$

*Démonstration.* L’implication directe est une conséquence de la proposition 15 de la page précédente. La réciproque est évidente. $\square$

### 8 PPCM

**Définition 7.** Le **PPCM** de deux entiers naturels non nuls $a$ et $b$, noté $a\vee b$, est le plus petit des multiples strictement positifs communs à $a$ et $b$.

*Démonstration.* L’ensemble des multiples strictement positifs communs à $a$ et $b$ est une partie de $\mathbb{N}$, non vide car elle contient $ab$, ce qui justifie l’existence de son plus petit élément. $\square$

**Remarques.** Soit $a$ et $b$ des entiers naturels non nuls.
- On a vu que le PGCD de $a$ et $b$ est le plus grand des diviseurs positifs communs à $a$ et $b$, aussi bien pour l’ordre naturel de $\mathbb{N}^*$ que pour la divisibilité.
- Le PPCM est le plus petit des multiples strictement positifs communs à $a$ et $b$. Mais est-il aussi le plus petit pour l’ordre de divisibilité, c’est-à-dire a-t-on :
  $$\forall n\in\mathbb{N}\quad (a\mid n \text{ et } b\mid n)\iff a\vee b\mid n \ ?$$
  Le théorème suivant répond (positivement) à la question.

## L2 p. 11
**Théorème 17.** Soit $a$ et $b$ des entiers naturels non nuls et $m$ leur PPCM. Les multiples de $m$ sont exactement les multiples communs à $a$ et $b$, c’est-à-dire :
$$\forall n\in\mathbb{N}\quad (a\mid n \text{ et } b\mid n)\iff m\mid n. \qquad (*)$$
Le PPCM de $a$ et $b$ est le seul élément $m\in\mathbb{N}$ à vérifier l’équivalence $(*)$.
*(Démonstration page 662)*

*Principe de démonstration.* On montre que le reste de la division euclidienne par $m$ de tout multiple commun à $a$ et $b$ est nul.

**Point méthode.** Dans la pratique, pour déterminer le PPCM de deux entiers non nuls $a$ et $b$, il suffit d’exhiber un multiple $m$ commun à $a$ et $b$ qui vérifie l’implication :
$$\forall n\in\mathbb{N}\quad (a\mid n \text{ et } b\mid n)\implies m\mid n.$$
L’implication réciproque est alors une conséquence immédiate du fait que $a$ et $b$ divisent $m$.

**Ex. 6.** Soit $(a,b,k)\in(\mathbb{N}^*)^3$. Comme dans la proposition 7 de la page 645, on a :
$$(ka)\vee(kb)=k\,(a\vee b).$$
En effet, posons $m=a\vee b$. C’est un multiple de $a$ et $b$, donc $km$ est un multiple de $ka$ et $kb$.
Soit $n$ un multiple de $ka$ et $kb$. C’est en particulier un multiple de $k$ et l’on peut donc écrire $n=kc$, avec $c\in\mathbb{N}$. On a donc $ka\mid kc$ et $kb\mid kc$, avec $k\neq0$, ce qui prouve que $c$ est un multiple commun à $a$ et $b$. Ainsi, $c$ est un multiple de $m=a\vee b$. Par suite $n=kc$ est un multiple de $km$. Donc $(ka)\vee(kb)=km=k(a\vee b)$.

**Remarques**
- On peut définir le PPCM de deux entiers relatifs non nuls $a$ et $b$ comme le PPCM de $|a|$ et $|b|$. On a alors évidemment la relation :
  $$\forall n\in\mathbb{Z}\quad (a\mid n \text{ et } b\mid n)\iff m\mid n.$$
- Lorsque $a=0$ ou $b=0$, on pose par convention $a\vee b=0$ et la propriété caractéristique :
  $$\forall n\in\mathbb{Z}\quad (a\mid n \text{ et } b\mid n)\iff m\mid n$$
  est encore vérifiée.

## L2 p. 19
## Démonstrations

**Proposition 1**
- Supposons $a\mid b$ et $b\mid a$. Il existe alors des entiers relatifs $k$ et $k'$ tels que $b=ka$ et $a=k'b$, ce qui donne $a=k'ka$.
  - Si $a=0$, alors $b=k\,0=0$ et $|a|=|b|=0$.
  - Si $a\neq0$, alors $k'k=1$. Comme $k$ et $k'$ sont des entiers relatifs, on en déduit $|k|=|k'|=1$, ce qui montre que $|a|=|b|$.
- Si $|a|=|b|$, alors $a=b$ ou $a=-b$. Donc $a\mid b$ et $b\mid a$.

**Proposition 2**
- Supposons que $d$ divise $a$ et $b$. Il existe donc deux entiers $k$ et $k'$ tels que $a=kd$ et $b=k'd$. Alors pour tout $(u,v)\in\mathbb{Z}^2$, on a $au+bv=(ku+k'v)d$, donc $d$ divise $au+bv$.
- Soit $n\in\mathbb{N}^*$. Si $bn$ divise $an$, alors il existe un entier $k$ tel que $an=kbn$. En simplifiant par $n\neq0$, on obtient $a=kb$, donc $b$ divise $a$.
  La réciproque est immédiate (et ne nécessite d’ailleurs pas l’hypothèse $n\neq0$).

**Théorème 3** Soit $A=\{n\in\mathbb{Z} : nb\leqslant a\}$.

**Unicité.** Soit $(q,r)\in\mathbb{Z}^2$ tel que $a=bq+r$ et $0\leqslant r<b$. Alors $bq\leqslant a$, ce qui prouve que $q$ est dans $A$, et, pour tout $n\geqslant q+1$ :
$$a<bq+b=b(q+1)\leqslant nb\quad\text{donc}\quad n\notin A.$$
Ainsi, $q$ est le plus grand élément de $A$, ce qui prouve son unicité. Alors $r=a-bq$ est aussi unique.

**Existence.** L’ensemble $A$ est une partie de $\mathbb{Z}$ non vide et majorée. En effet, puisque $b\geqslant1$, on a $|a|b\geqslant|a|$ et ainsi :
- $-|a|b\leqslant-|a|\leqslant a$, ce qui prouve que $A$ contient $-|a|$ donc est non vide,
- $(1+|a|)b>|a|b\geqslant|a|\geqslant a$, donc :
  $$\forall n\in\mathbb{Z}\quad n\geqslant1+|a|\implies nb>a\implies n\notin A,$$
  ce qui prouve que $A$ est majorée par $1+|a|$.

Donc $A$ admet un plus grand élément $q$ qui vérifie alors :
- $qb\leqslant a$ puisque $q\in A$,
- $(q+1)b>a$ puisque $q+1\notin A$.

En posant $r=a-bq$, on a alors $a=bq+r$ et $0\leqslant r<(q+1)b-bq=b$.

**Proposition 4** Notons $q$ et $r$ le quotient et le reste de la division euclidienne de $a$ par $b$.
- Si $r=0$, alors $a=bq$ et donc $b\mid a$.
- Réciproquement, si $b\mid a$, alors on a $a=kb+0$ avec $k\in\mathbb{Z}$ et $0\leqslant0<b$. L’unicité de la division euclidienne nous donne donc $k=q$ et $r=0$.

On a donc l’équivalence $b\mid a\iff r=0$.

**Lemme 5** L’entier $b$ est non nul donc $a\wedge b=\max\mathcal{D}(a)\cap\mathcal{D}(b)$ et $b\wedge r=\max\mathcal{D}(b)\cap\mathcal{D}(r)$ existent.
La relation $a=qb+r$ montre que tout diviseur commun à $b$ et $r$ est un diviseur de $a$ (et de $b$) donc $\mathcal{D}(b)\cap\mathcal{D}(r)\subset\mathcal{D}(a)\cap\mathcal{D}(b)$.
L’inclusion réciproque provient de même de la relation $r=b(-q)+a$.

## L2 p. 20
**Théorème 6** Pour tout $b\in\mathbb{N}$, on définit la propriété :
$H_b$ : « pour tout entier naturel $a$ (non nul si $b=0$), on a $\mathcal{D}(a)\cap\mathcal{D}(b)=\mathcal{D}(a\wedge b)$ ».
- Supposons $b=0$.
  Soit $a\in\mathbb{N}^*$ ; alors $d=a\wedge b=a$, donc $\mathcal{D}(a)\cap\mathcal{D}(b)=\mathcal{D}(a)=\mathcal{D}(d)$ ce qui prouve $H_0$.
- Soit $b\in\mathbb{N}^*$ ; supposons $H_r$, pour tout $r\in\mathbb{N}$ tel que $r<b$. Soit $a\in\mathbb{N}$. En considérant le quotient $q$ et le reste $r$ de la division euclidienne de $a$ par $b$ (supposé non nul), on a $a=bq+r$ et $0\leqslant r<b$.
  L’hypothèse $H_r$ nous dit que $\mathcal{D}(b)\cap\mathcal{D}(r)=\mathcal{D}(b\wedge r)$ et le lemme 5 de la page 644 assure alors que :
  $$\mathcal{D}(a)\cap\mathcal{D}(b)=\mathcal{D}(b)\cap\mathcal{D}(r)=\mathcal{D}(b\wedge r)=\mathcal{D}(a\wedge b).$$
  D’où la propriété $H_b$.

Enfin, deux entiers naturels $d$ et $d'$ vérifiant $(*)$ sont égaux. En effet, puisque $d\mid d$, on a $d\mid a$ et $d\mid b$ et par suite $d\mid d'$. Par symétrie, on a aussi $d'\mid d$, ce qui prouve que $d$ et $d'$ sont associés puis égaux puisqu’ils sont positifs.

**Proposition 7**
- Comme $k$ divise $ka$ et $kb$, il divise leur PGCD. On peut donc trouver un entier $d$ tel que $(ka)\wedge(kb)=kd$.
- Comme $kd$ divise $ka$ et $kb$, la proposition 2 de la page 643 implique que $d$ est un diviseur commun à $a$ et $b$ (on a $k$ non nul par hypothèse).
- Montrons que $d$ vérifie l’implication du point méthode de la page 645. Soit $n$ un diviseur commun à $a$ et $b$. Alors $kn$ divise $ka$ et $kb$, donc leur PGCD, qui vaut $kd$ d’après le premier point. De la même façon que précédemment, on en déduit que $n$ divise $d$.
- Ainsi, $d$ est le PGCD de $a$ et $b$, ce qui donne la relation souhaitée.

**Théorème 8** Démontrons, par récurrence sur $b\in\mathbb{N}$, la propriété $H_b$ : « pour tout $a\in\mathbb{N}$, il existe $(u,v)\in\mathbb{Z}^2$ tel que $au+bv=a\wedge b$. »
- $H_0$ est vraie car, pour tout $a\in\mathbb{N}$, on a $a\times1+0\times0=a=a\wedge0$.
- Soit $b\in\mathbb{N}^*$. Supposons la propriété vraie jusqu’au rang $b-1$. Soit $a\in\mathbb{N}$ ; notons $d=a\wedge b$. On effectue la division euclidienne de $a$ par $b$ :
  $$a=bq+r\quad\text{avec}\quad0\leqslant r<b.$$
  D’après le lemme 5 de la page 644, on a donc $d=b\wedge r$ et la propriété $H_r$ montre qu’il existe $(u',v')\in\mathbb{Z}^2$ tel que :
  $$bu'+rv'=d.$$
  On a donc :
  $$bu'+(a-bq)v'=d,$$
  ce qui donne $au+bv=d$ avec $u=v'$ et $v=u'-qv'$. D’où $H_b$.

**Théorème 9**
- Si $a$ et $b$ sont premiers entre eux, alors $a\wedge b=1$ et, d’après le théorème 8 de la page 646, il existe $(u,v)\in\mathbb{Z}^2$ tel que $au+bv=a\wedge b=1$.
- S’il existe deux entiers relatifs $u$ et $v$ tels que $au+bv=1$, alors tout diviseur commun à $a$ et $b$ divise $au+bv$ donc est égal à $1$ ou à $-1$. On en déduit que $a$ et $b$ sont premiers entre eux.

**Proposition 10**
- Dans le cas où $(a,b)=(0,0)$, on choisit $a'=b'=1$ et l’on a directement $a'\wedge b'=1\wedge1=1$.
- Sinon, comme $d$ divise $a$ et $b$, il est clair qu’il existe $a'$ et $b'$ tels que $a=da'$ et $b=db'$. Puisque $d$ est le PGCD de $a$ et $b$, il existe $u$ et $v$ entiers tels que $d=au+bv$. Comme $a$ ou $b$ est non nul, on a $d\neq0$ donc $1=a'u+b'v$, puis $a'\wedge b'=1$.

## L2 p. 22
**Théorème 17**
- Puisque $m$ est un multiple de $a$ et $b$, on a l’implication :
  $$\forall n\in\mathbb{N}\quad m\mid n\implies(a\mid n \text{ et } b\mid n).$$
- Soit $n\in\mathbb{N}$ tel que $a\mid n$ et $b\mid n$. En effectuant la division euclidienne de $n$ par $m$, on a l’égalité :
  $$n=qm+r\quad\text{avec}\quad0\leqslant r<m.$$
  Alors $r=n-qm$ est un multiple commun à $a$ et $b$ positif ou nul et strictement inférieur à $m$. Par définition de $m$, on en déduit $r=0$ et donc $n=qm$ est un multiple de $m$.

S’il existe deux entiers naturels $m$ et $m'$ vérifiant $(*)$, alors, comme dans le cas du PGCD, on a $m\mid m'$ et $m'\mid m$ puis $m=m'$.

**Théorème 18** Supposons $a\mid bc$ et $a\wedge b=1$. D’après l’identité de Bézout, il existe deux entiers relatifs $u$ et $v$ tels que $au+bv=1$, ce qui implique $acu+bcv=c$.
Comme $a\mid bc$, on a $a\mid bcv$ et donc :
$$a\mid acu+bcv=c.$$

**Proposition 19** Soit $a_0\in\mathbb{Z}$ et $b_0\in\mathbb{N}^*$ tels que $r=a_0/b_0$.
1. En notant $d$ le PGCD de $a_0$ et $b_0$, il existe deux entiers $a$ et $b$ tels que $a_0=da$ et $b_0=db$. On a directement l’égalité :
   $$r=\frac{a_0}{b_0}=\frac{da}{db}=\frac{a}{b},$$
   et $b$ est strictement positif (car $b_0$ et $d$ le sont). D’autre part, d’après la proposition 10 de la page 648, $a$ et $b$ sont premiers entre eux.
2. Si $r=a'/b'$, alors $ba'=ab'$. Donc $b$ divise $ab'$ ; comme il est premier avec $a$, il divise $b'$. Soit $k\in\mathbb{Z}$ tel que $b'=kb$. En divisant par $b\neq0$ l’égalité $ba'=akb$, on obtient $a'=ka$, donc $a$ divise $a'$.
3. Si $a'/b'$ est une autre forme irréductible de $r$, alors $b$ divise $b'$ et $b'$ divise $b$ d’après ce qui précède, donc $b=b'$ (ce sont des entiers positifs). On en déduit alors $a=a'$.

**Proposition 20**
1. Supposons $a\wedge b=1$. Tout d’abord, $ab$ est un multiple de $a$ et $b$. Il reste à montrer que :
   $$\forall n\in\mathbb{N}\quad(a\mid n \text{ et } b\mid n)\implies ab\mid n.$$
   Soit $n$ un multiple de $a$ et $b$. Alors il existe $k\in\mathbb{N}$ tel que $n=ka$ et $b$ divise donc $ka$. Comme il est premier avec $a$, il divise $k$. En écrivant $k=k'b$, on obtient $n=k'(ab)$.
2. On a $d=a\wedge b\neq0$.
   Ainsi, on peut écrire $a=da'$ et $b=db'$ avec $a'\wedge b'=1$. On a alors :
   $$\begin{aligned}
   ab=d^2a'b'&=d^2(a'\vee b')&&\text{(d’après le point précédent)}\\
   &=d\,((da')\vee(db'))&&\text{(d’après l’exemple 6 de la page 651)}\\
   &=d\,(a\vee b).
   \end{aligned}$$

**Proposition 23** Pour tout $n\geqslant2$, on note $\mathcal{H}_n$ la propriété « $n$ est un produit de nombres premiers ».
**Initialisation** $\mathcal{H}_2$ est vérifiée car $2$ est un nombre premier.
**Hérédité** Soit $n\geqslant3$ tel que $H_k$ soit vérifiée pour tout $k\in[\![2,n-1]\!]$.
Si $n$ est un nombre premier, comme pour l’initialisation, il n’y a rien à faire.
Sinon, il existe $(a,b)\in[\![2,n-1]\!]^2$ tel que $n=ab$. Par hypothèse de récurrence forte, $a$ et $b$ sont des produits de nombres premiers donc $n$ l’est aussi.

## L4 p. 2
Terminologie : $q$ est le **quotient** et $r$ est le **reste**.
Nous avons donc l'équivalence : $r = 0$ si et seulement si $b$ divise $a$.

Exemple 2.
Pour calculer $q$ et $r$ on pose la division « classique ». Si $a = 6789$ et $b = 34$ alors
$$6789 = 34 \times 199 + 23$$
On a bien $0 \le 23 < 34$ (sinon c'est que l'on n'a pas été assez loin dans les calculs).

[FIGURE p.2 : division euclidienne posée de 6789 par 34 (retraits successifs 34, 306, 306 ; restes partiels 338, 329 ; quotient 199 ; reste 23), à côté du schéma légendé « dividende, diviseur, quotient, reste »]

Démonstration.
**Existence.** On peut supposer $a \ge 0$ pour simplifier. Soit $\mathcal{N} = \{n \in \mathbb{N} \mid bn \le a\}$. C'est un ensemble non vide car $n = 0 \in \mathcal{N}$. De plus pour $n \in \mathcal{N}$, on a $n \le a$. Il y a donc un nombre fini d'éléments dans $\mathcal{N}$, notons $q = \max \mathcal{N}$ le plus grand élément.
Alors $qb \le a$ car $q \in \mathcal{N}$, et $(q+1)b > a$ car $q+1 \notin \mathcal{N}$, donc
$$qb \le a < (q+1)b = qb + b.$$
On définit alors $r = a - qb$, $r$ vérifie alors $0 \le r = a - qb < b$.
**Unicité.** Supposons que $q', r'$ soient deux entiers qui vérifient les conditions du théorème. Tout d'abord $a = bq + r = bq' + r'$ et donc $b(q - q') = r' - r$. D'autre part $0 \le r' < b$ et $0 \le r < b$ donc $-b < r' - r < b$ (notez au passage la manipulation des inégalités). Mais $r' - r = b(q - q')$ donc on obtient $-b < b(q - q') < b$. On peut diviser par $b > 0$ pour avoir $-1 < q - q' < 1$. Comme $q - q'$ est un entier, la seule possibilité est $q - q' = 0$ et donc $q = q'$. Repartant de $r' - r = b(q - q')$ on obtient maintenant $r = r'$. $\square$

1.2. pgcd de deux entiers

Définition 2.
Soient $a, b \in \mathbb{Z}$ deux entiers, non tous les deux nuls. Le plus grand entier qui divise à la fois $a$ et $b$ s'appelle le **plus grand diviseur commun** de $a$, $b$ et se note $\mathrm{pgcd}(a,b)$.

Exemple 3.
- $\mathrm{pgcd}(21,14) = 7$, $\mathrm{pgcd}(12,32) = 4$, $\mathrm{pgcd}(21,26) = 1$.
- $\mathrm{pgcd}(a,ka) = a$, pour tout $k \in \mathbb{Z}$ et $a \ge 0$.
- Cas particuliers. Pour tout $a \ge 0$ : $\mathrm{pgcd}(a,0) = a$ et $\mathrm{pgcd}(a,1) = 1$.

1.3. Algorithme d'Euclide

Lemme 1.
Soient $a, b \in \mathbb{N}^*$. Écrivons la division euclidienne $a = bq + r$. Alors
$$\boxed{\mathrm{pgcd}(a,b) = \mathrm{pgcd}(b,r)}$$

En fait on a même $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(b, a - qb)$ pour tout $q \in \mathbb{Z}$. Mais pour optimiser l'algorithme d'Euclide on applique le lemme avec $q$ le quotient.

Démonstration. Nous allons montrer que les diviseurs de $a$ et de $b$ sont exactement les mêmes que les diviseurs de $b$ et $r$. Cela impliquera le résultat car les plus grands diviseurs seront bien sûr les mêmes.
- Soit $d$ un diviseur de $a$ et de $b$. Alors $d$ divise $b$ donc aussi $bq$, en plus $d$ divise $a$ donc $d$ divise $a - bq = r$.

## L4 p. 3
- Soit $d$ un diviseur de $b$ et de $r$. Alors $d$ divise aussi $bq + r = a$. $\square$

**Algorithme d'Euclide.**
On souhaite calculer le pgcd de $a, b \in \mathbb{N}^*$. On peut supposer $a \ge b$. On calcule des divisions euclidiennes successives. Le pgcd sera le dernier reste non nul.
- division de $a$ par $b$, $a = bq_1 + r_1$. Par le lemme 1, $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(b,r_1)$ et si $r_1 = 0$ alors $\mathrm{pgcd}(a,b) = b$ sinon on continue :
- $b = r_1 q_2 + r_2$, $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(b,r_1) = \mathrm{pgcd}(r_1,r_2)$,
- $r_1 = r_2 q_3 + r_3$, $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(r_2,r_3)$,
- ...
- $r_{k-2} = r_{k-1} q_k + r_k$, $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(r_{k-1},r_k)$,
- $r_{k-1} = r_k q_k + 0$. $\mathrm{pgcd}(a,b) = \mathrm{pgcd}(r_k,0) = r_k$.

Comme à chaque étape le reste est plus petit que le quotient on sait que $0 \le r_{i+1} < r_i$. Ainsi l'algorithme se termine car nous sommes sûrs d'obtenir un reste nul, les restes formant une suite décroissante d'entiers positifs ou nuls : $b > r_1 > r_2 > \cdots \ge 0$.

Exemple 4.
Calculons le pgcd de $a = 600$ et $b = 124$.
$$\begin{aligned} 600 &= 124 \times 4 + 104 \\ 124 &= 104 \times 1 + 20 \\ 104 &= 20 \times 5 + \mathbf{4} \\ 20 &= 4 \times 5 + 0 \end{aligned}$$
[FIGURE p.3 : flèches obliques sur les divisions de l'Exemple 4, montrant que le diviseur et le reste d'une ligne deviennent le dividende et le diviseur de la ligne suivante ; dernier reste non nul 4 en rouge]

Ainsi $\mathrm{pgcd}(600,124) = 4$.
Voici un exemple plus compliqué :

Exemple 5.
Calculons $\mathrm{pgcd}(9945,3003)$.
$$\begin{aligned} 9945 &= 3003 \times 3 + 936 \\ 3003 &= 936 \times 3 + 195 \\ 936 &= 195 \times 4 + 156 \\ 195 &= 156 \times 1 + \mathbf{39} \\ 156 &= 39 \times 4 + 0 \end{aligned}$$
Ainsi $\mathrm{pgcd}(9945,3003) = 39$.

1.4. Nombres premiers entre eux

Définition 3.
Deux entiers $a, b$ sont **premiers entre eux** si $\mathrm{pgcd}(a,b) = 1$.

Exemple 6.
Pour tout $a \in \mathbb{Z}$, $a$ et $a+1$ sont premiers entre eux. En effet soit $d$ un diviseur commun à $a$ et à $a+1$. Alors $d$ divise aussi $a+1-a$. Donc $d$ divise 1 mais alors $d = -1$ ou $d = +1$. Le plus grand diviseur de $a$ et $a+1$ est donc 1. Et donc $\mathrm{pgcd}(a,a+1) = 1$.

Si deux entiers ne sont pas premiers entre eux, on peut s'y ramener en divisant par leur pgcd :

Exemple 7.
Pour deux entiers quelconques $a, b \in \mathbb{Z}$, notons $d = \mathrm{pgcd}(a,b)$. La décomposition suivante est souvent utile :
$$\boxed{\begin{cases} a = a'd \\ b = b'd \end{cases} \quad \text{avec} \quad a', b' \in \mathbb{Z} \text{ et } \mathrm{pgcd}(a',b') = 1}$$

Mini-exercices.
1. Écrire la division euclidienne de 111 111 par $20xx$, où $20xx$ est l'année en cours.
2. Montrer qu'un diviseur positif de 10 008 et de 10 014 appartient nécessairement à $\{1,2,3,6\}$.

## L4 p. 6
On trouve donc $161 \times 7 + 368 \times (-3) = 23$. Comme $115 = 5 \times 23$ en multipliant par 5 on obtient :
$$161 \times 35 + 368 \times (-15) = 115$$
Ainsi $(x_0,y_0) = (35,-15)$ est une **solution particulière** de $(E)$.
- **Troisième étape. Recherche de toutes les solutions.** Soit $(x,y) \in \mathbb{Z}^2$ une solution de $(E)$. Nous savons que $(x_0,y_0)$ est aussi solution. Ainsi :
$$161x + 368y = 115 \quad \text{et} \quad 161x_0 + 368y_0 = 115$$
(on n'a aucun intérêt à remplacer $x_0$ et $y_0$ par leurs valeurs). La différence de ces deux égalités conduit à
$$\begin{aligned} & 161 \times (x - x_0) + 368 \times (y - y_0) = 0 \\ \implies\ & 23 \times 7 \times (x - x_0) + 23 \times 16 \times (y - y_0) = 0 \\ \implies\ & 7(x - x_0) = -16(y - y_0) \qquad (*) \end{aligned}$$
Nous avons simplifié par 23 qui est le pgcd de 161 et 368. (Attention, n'oubliez surtout pas cette simplification, sinon la suite du raisonnement serait fausse.)
Ainsi $7|16(y - y_0)$, or $\mathrm{pgcd}(7,16) = 1$ donc par le lemme de Gauss $7|y - y_0$. Il existe donc $k \in \mathbb{Z}$ tel que $y - y_0 = 7 \times k$. Repartant de l'équation $(*)$ : $7(x - x_0) = -16(y - y_0)$. On obtient maintenant $7(x - x_0) = -16 \times 7 \times k$. D'où $x - x_0 = -16k$. (C'est le même $k$ pour $x$ et pour $y$.) Nous avons donc $(x,y) = (x_0 - 16k, y_0 + 7k)$. Il n'est pas dur de voir que tout couple de cette forme est solution de l'équation $(E)$. Il reste donc juste à substituer $(x_0,y_0)$ par sa valeur et nous obtenons :
$$\boxed{\text{Les solutions entières de } 161x + 368y = 115 \text{ sont les } (x,y) = (35 - 16k, -15 + 7k),\ k \text{ parcourant } \mathbb{Z}.}$$

Pour se rassurer, prenez une valeur de $k$ au hasard et vérifiez que vous obtenez bien une solution de l'équation.

2.4. ppcm

Définition 4.
Le $\mathrm{ppcm}(a,b)$ (**plus petit multiple commun**) est le plus petit entier $\ge 0$ divisible par $a$ et par $b$.

Par exemple $\mathrm{ppcm}(12,9) = 36$.
Le pgcd et le ppcm sont liés par la formule suivante :

Proposition 2.
Si $a, b$ sont des entiers (non tous les deux nuls) alors
$$\boxed{\mathrm{pgcd}(a,b) \times \mathrm{ppcm}(a,b) = |ab|}$$

Démonstration. Posons $d = \mathrm{pgcd}(a,b)$ et $m = \frac{|ab|}{\mathrm{pgcd}(a,b)}$. Pour simplifier on suppose $a > 0$ et $b > 0$. On écrit $a = da'$ et $b = db'$. Alors $ab = d^2 a'b'$ et donc $m = da'b'$. Ainsi $m = ab' = a'b$ est un multiple de $a$ et de $b$.
Il reste à montrer que c'est le plus petit multiple. Si $n$ est un autre multiple de $a$ et de $b$ alors $n = ka = \ell b$ donc $kda' = \ell db'$ et $ka' = \ell b'$. Or $\mathrm{pgcd}(a',b') = 1$ et $a'|\ell b'$ donc $a'|\ell$. Donc $a'b|\ell b$ et ainsi $m = a'b|\ell b = n$. $\square$

Voici un autre résultat concernant le ppcm qui se démontre en utilisant la décomposition en facteurs premiers :

Proposition 3.
Si $a|c$ et $b|c$ alors $\mathrm{ppcm}(a,b)|c$.

Il serait faux de penser que $ab|c$. Par exemple $6|36$, $9|36$ mais $6 \times 9$ ne divise pas 36. Par contre $\mathrm{ppcm}(6,9) = 18$ divise bien 36.

Mini-exercices.
1. Calculer les coefficients de Bézout correspondant à $\mathrm{pgcd}(560,133)$, $\mathrm{pgcd}(12\,121,789)$.
2. Montrer à l'aide d'un corollaire du théorème de Bézout que $\mathrm{pgcd}(a,a+1) = 1$.
3. Résoudre les équations : $407x + 129y = 1$ ; $720x + 54y = 6$ ; $216x + 92y = 8$.
4. Trouver les couples $(a,b)$ vérifiant $\mathrm{pgcd}(a,b) = 12$ et $\mathrm{ppcm}(a,b) = 360$.
