# Partie I : lignes du tableau

| R1 | Divisibilité dans ℕ : b divise a, diviseur, multiple (k ∈ ℕ) | définition | L1:p2 | I.A.1 | garder L1 ; version du programme PTSI |
| R2 | Notations : ensemble des diviseurs naturels de a ∈ ℕ ; ensemble bℕ des multiples | notation | L1:p2 | I.A.1 | garder L1 ; écrire 𝒟_ℕ(a) (voir notations.md) |
| R3 | 1 divise tous les entiers naturels et n'est divisible que par 1 ; 0 multiple de tous, diviseur que de lui-même | remarque | L1:p2 | I.A.1 | garder L1 |
| R4 | a naturel non nul et b divise a : b ≤ a (avec justification) ; nombre fini de diviseurs ; 𝒟_ℕ(0) = ℕ infini | propriété + preuve | L1:p2,L2:p3 | I.A.1 | mixte : hypothèse a ≠ 0 de L1, énoncé dans ℕ* et mise en garde de L2 (faux dans ℕ : 1 divise 0) |
| R5 | Divisibilité dans ℤ : b divise a, diviseur, multiple (k ∈ ℤ) | définition | L2:p2 | I.A.2 | garder L2 ; ligne séparée de R1 (cadre différent) |
| R6 | Notations 𝒟(a) pour a ∈ ℤ et bℤ | notation | L2:p2 | I.A.2 | garder L2 |
| R7 | 1 et -1 divisent tous les entiers et ne sont divisibles que par 1 et -1 ; 0 multiple de tous, diviseur que de lui-même | remarque | L2:p2 | I.A.2 | garder L2 |
| R8 | a non nul et b divise a : valeur absolue de b ≤ valeur absolue de a (avec justification) ; nombre fini de diviseurs ; 𝒟(0) = ℤ infini | propriété + preuve | L2:p2 | I.A.2 | garder L2 ; ligne séparée de R4 |
| R9 | On peut se limiter à ℕ : un entier et son opposé ont les mêmes diviseurs et les mêmes multiples | remarque | L2:p3,6 | I.A.2 | garder L2 |
| R10 | Transitivité de la divisibilité | propriété | L1:p2 | I.A.3 | garder L1 ; pas de preuve dans les sources ; énoncé pour « trois entiers » |
| R11 | a divise b et b divise a équivaut à égalité des valeurs absolues ; entiers associés | proposition + définition + preuve | L2:p2,19 | I.A.3 | garder L2 ; principe de démonstration donné |
| R12 | La divisibilité est une relation d'ordre sur ℕ, pas sur ℤ | remarque | L2:p3 | I.A.3 | garder L2 ; retirer les renvois à des exemples d'autres chapitres du livre |
| R13 | d diviseur commun à a et b : d divise au + bv | proposition + preuve | L2:p3,19 | I.A.3 | garder L2 ; énoncé à compléter : introduire d ∈ ℤ |
| R14 | n non nul : bn divise an équivaut à b divise a | proposition + preuve | L2:p3,19 | I.A.3 | garder L2 ; énoncé : n entier non nul, preuve écrite pour n ∈ ℕ* (ERREUR signalée) |
| R15 | Théorème de la division euclidienne dans ℕ ; quotient et reste | théorème + définition + preuve | L1:p3,8 | I.B.1 | garder L1 ; version du programme PTSI ; principe de démonstration donné |
| R16 | a ∈ ℕ, b ∈ ℕ* : le quotient est la partie entière de a/b (avec justification) | remarque | L1:p3 | I.B.1 | garder L1 |
| R17 | Théorème de la division euclidienne dans ℤ (a ∈ ℤ, b ∈ ℕ*) ; quotient et reste | théorème + définition + preuve | L2:p3,19 | I.B.2 | garder L2 ; ligne séparée de R15 ; principe de démonstration donné |
| R18 | a ∈ ℤ, b ∈ ℕ* : le quotient est la partie entière de a/b (avec justification) | remarque | L2:p3 | I.B.2 | garder L2 |
| R19 | Si a ∈ ℕ et b ∈ ℕ*, le quotient est un entier naturel | remarque | L2:p3 | I.B.2 | garder L2 |
| R20 | a ∈ ℕ, b ∈ ℕ* : b divise a si et seulement si le reste est nul | proposition + preuve | L1:p3,8 | I.B.3 | garder L1 |
| R21 | a ∈ ℤ, b ∈ ℕ* : b divise a si et seulement si le reste est nul | proposition + preuve | L2:p3,19 | I.B.3 | garder L2 ; ligne séparée de R20 (cadre différent) |

# Passages sources

## L1 p. 2
Arithmétique dans $\mathbb{N}$ (chapitre 18)

I Divisibilité dans $\mathbb{N}$

1 Diviseurs, multiples

**Définition 1**
Étant donné deux entiers naturels $a$ et $b$, on dit que $b$ **divise** $a$, et l'on note $b \mid a$, s'il existe $k \in \mathbb{N}$ tel que $a = kb$.
On dit aussi que $b$ est un **diviseur** de $a$, ou que $a$ est un **multiple** de $b$.

**Notations**
- L'ensemble des diviseurs de $a \in \mathbb{N}$ sera noté $\mathcal{D}(a)$.
- L'ensemble des multiples de $b \in \mathbb{N}$ sera noté $b\mathbb{N} = \{ bq \mid q \in \mathbb{N} \}$.

**Remarques**
- $1$ divise tous les entiers, mais n'est divisible que par $1$.
- $0$ est un multiple de tous les entiers, mais n'est diviseur que de lui-même.
- **Transitivité de la divisibilité.** Étant donné trois entiers $a$, $b$ et $c$, on a :
  $$(a \mid b \quad\text{et}\quad b \mid c) \implies a \mid c.$$
- Si $a$ est un entier naturel non nul et si $b$ divise $a$, alors $b \leqslant a$. En effet, il existe un entier naturel $k$ tel que $a = kb$, et puisque $a \neq 0$, on a $k \neq 0$ donc $k \geqslant 1$.
  Les diviseurs d'un entier non nul sont donc en nombre fini (alors que $\mathcal{D}(0) = \mathbb{N}$ est infini).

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

## L2 p. 2
Arithmétique dans $\mathbb{Z}$ — 17

[FIGURE p.2 : pastille décorative portant le numéro de chapitre « 17 »]

## I Divisibilité dans $\mathbb{Z}$
### 1 Diviseurs, multiples

**Définition 1.** Étant donné deux entiers relatifs $a$ et $b$, on dit que $b$ **divise** $a$, et l’on note $b \mid a$, s’il existe $k\in\mathbb{Z}$ tel que $a = kb$.
On dit aussi que $b$ est un **diviseur** de $a$, ou que $a$ est un **multiple** de $b$.

**Notations**
- L’ensemble des diviseurs de $a\in\mathbb{Z}$ est noté $\mathcal{D}(a)$.
- L’ensemble des multiples de $b\in\mathbb{Z}$ est noté $b\mathbb{Z} = \{bq \mid q\in\mathbb{Z}\}$.

**Remarques**
- $1$ et $-1$ divisent tous les entiers, mais ne sont divisibles que par $1$ et $-1$.
- $0$ est un multiple de tous les entiers, mais n’est diviseur que de lui-même.
- Si $a$ est non nul et si $b$ divise $a$, alors $|b|\leqslant|a|$. En effet, il existe un entier $k$ tel que $a=kb$, et puisque $a\neq0$, on a $k\neq0$ donc $|k|\geqslant1$.
  Les diviseurs d’un entier $a$ non nul sont donc en nombre fini (alors que $\mathcal{D}(0)=\mathbb{Z}$ est infini).

**Proposition 1.** Soit $(a,b)\in\mathbb{Z}^2$.
On a $(a\mid b \text{ et } b\mid a) \iff |a|=|b|$. Deux tels entiers sont dits **associés**.
*(Démonstration page 659)*

*Principe de démonstration.* Deux entiers $k$ et $k'$ tels que $kk'=1$ sont égaux à $\pm1$.

## L2 p. 3
**Remarques**
- La divisibilité est une relation d’ordre sur $\mathbb{N}$, mais pas sur $\mathbb{Z}$ (voir les exemples 55 de la page 50 et 2.25 de la page 56).
- Pour tout ce qui concerne la divisibilité, on peut se limiter à $\mathbb{N}$ puisqu’un entier a les mêmes diviseurs et les mêmes multiples que son opposé.
- La divisibilité sur $\mathbb{N}^*$ est liée à l’ordre naturel de $\mathbb{N}^*$ par la relation :
  $$a\mid b \implies a\leqslant b.$$
  Ce résultat est faux dans $\mathbb{N}$ puisque, par exemple, $1\mid0$.

**Proposition 2.** Soit $(a,b)\in\mathbb{Z}^2$.
- Si $(u,v)\in\mathbb{Z}^2$, alors : $$(d\mid a \text{ et } d\mid b) \implies d\mid au+bv.$$
- Si $n$ est un entier *non nul*, alors : $$bn\mid an \iff b\mid a.$$

*(Démonstration page 659)*

### 2 Division euclidienne sur $\mathbb{Z}$

**Théorème 3.** Soit $a$ un entier relatif et $b$ un entier naturel *non nul*. Il existe un unique couple d’entiers relatifs $(q,r)$ tel que :
$$a=bq+r \quad\text{et}\quad 0\leqslant r<b. \qquad (*)$$
- $q$ est appelé **quotient de la division euclidienne** de $a$ par $b$,
- $r$ est appelé **reste de la division euclidienne** de $a$ par $b$.

*(Démonstration page 659)*

*Principe de démonstration.* On peut procéder par analyse-synthèse : si le couple $(q,r)$ convient, alors $q$ est le plus grand entier $n$ tel que $nb\leqslant a$ et $r=a-bq$. On vérifie alors qu’un tel couple existe et convient.

**Remarques**
- Si $q$ est le quotient de la division euclidienne de $a$ par $b\in\mathbb{N}^*$, on a $bq\leqslant a<bq+b$ c’est-à-dire $q\leqslant\dfrac{a}{b}<q+1$. Donc $q=\left\lfloor\dfrac{a}{b}\right\rfloor$ où $\lfloor x\rfloor$ désigne la partie entière de $x$.
- Si $(a,b)\in\mathbb{N}\times\mathbb{N}^*$, le quotient de la division euclidienne de $a$ par $b$ est un entier naturel.

**Proposition 4.** Étant donné $a\in\mathbb{Z}$ et $b\in\mathbb{N}^*$, on a $b\mid a$ si, et seulement si, le reste de la division euclidienne de $a$ par $b$ est nul.
*(Démonstration page 659)*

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
