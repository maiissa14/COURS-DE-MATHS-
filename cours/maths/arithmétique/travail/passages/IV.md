# Partie IV : lignes du tableau

| R77 | Nombre premier : entier naturel différent de 1 dont les seuls diviseurs positifs sont 1 et lui-même | définition | L1:p5,L2:p12 | IV.A.1 | mixte ; garder « positifs » (L2) |
| R78 | Exemples de nombres premiers : 2, 3, 5, 7, 11, 65 537, 314 159, 2 718 281 | exemple | L1:p5,L2:p12 | IV.A.1 | mixte |
| R79 | Ensemble 𝒫 des nombres premiers | notation | L1:p5,L2:p12 | IV.A.1 | mixte |
| R80 | p premier est premier avec tout entier qu'il ne divise pas ; en particulier avec 1, ..., p-1 | proposition + preuve | L2:p13 | IV.A.2 | garder L2 |
| R81 | Deux nombres premiers distincts sont premiers entre eux | exemple | L2:p13 | IV.A.2 | garder L2 |
| R82 | Un nombre premier divise un produit si et seulement s'il divise l'un des facteurs | corollaire + preuve | L2:p13 | IV.A.2 | garder L2 ; HP PT/PTSI (repose sur R62) |
| R83 | Contre-exemple : 6 divise 4 × 3 sans diviser 4 ni 3 | exemple | L2:p13 | IV.A.2 | garder L2 ; HP PT/PTSI (illustre R82) |
| R84 | Reconnaître un nombre premier (p = ab entraîne a = 1 ou b = 1) ; n ≥ 2 non premier si et seulement si n = ab avec a, b entre 2 et n-1 | méthode | L1:p5,L2:p13 | IV.A.2 | mixte : L2 contient les deux critères, L1 le second |
| R85 | Tout entier n ≥ 2 est un produit de nombres premiers | proposition + preuve | L1:p5,8,L2:p13,22 | IV.A.3 | mixte (énoncés et preuves identiques) ; principe de démonstration donné ; démonstration HP PT/PTSI (existence de la décomposition) |
| R86 | Tout entier n ≥ 2 admet un diviseur premier | corollaire | L1:p5,L2:p13 | IV.A.3 | mixte ; pas de preuve dans les sources |
| R87 | L'ensemble des nombres premiers est infini | proposition + preuve | L1:p5,8,L2:p13,23 | IV.A.3 | mixte (énoncés et preuves identiques) ; principe de démonstration donné ; au programme PTSI |
| R88 | Montrer que des entiers sont premiers entre eux : aucun diviseur premier commun | méthode | L2:p13 | IV.A.3 | garder L2 |
| R89 | Crible d'Ératosthène | méthode | L2:p14 | IV.A.4 | garder L2 |
| R90 | Théorème de décomposition en facteurs premiers : existence et unicité ; facteurs premiers de n | théorème + définition + preuve | L1:p5,L2:p14,23 | IV.B.1 | mixte ; énoncé au programme PTSI, sans mention ; démonstration HP PT/PTSI (écrite noir sur blanc) ; L1 ne donne pas la preuve d'unicité, L2 oui |
| R91 | Autres écritures : exposants nuls permis ; écriture de 1 ; deux entiers avec les mêmes nombres premiers | remarque | L1:p6,L2:p14 | IV.B.2 | mixte |
| R92 | Décomposition de 7007 | exemple | L1:p6,L2:p14 | IV.B.1 | mixte |
| R93 | Valuation p-adique v_p(n) (avec justification de l'existence) | définition + preuve | L2:p15 | IV.B.3 | garder L2 ; HP PT/PTSI |
| R94 | v_p(n) = k si et seulement si n = p^k q avec q ∈ ℕ* premier avec p | lemme + preuve | L2:p15 | IV.B.3 | garder L2 ; HP PT/PTSI |
| R95 | Valuations et décomposition : v_{p_i}(n) = α_i ; n est le produit des p^{v_p(n)} pour p ∈ 𝒫 | remarque + preuve | L2:p15 | IV.B.3 | garder L2 ; coquille signalée (ERREUR) ; HP PT/PTSI |
| R96 | Valuations de 7007 ; v_p(1) = 0 | exemple | L2:p15 | IV.B.3 | garder L2 (Ex. 11 et Ex. 12, deux exemples) ; HP PT/PTSI |
| R97 | v_p(ab) = v_p(a) + v_p(b) | proposition + preuve | L2:p15,23 | IV.B.3 | garder L2 ; principe de démonstration donné ; HP PT/PTSI |
| R98 | b divise a si et seulement si v_p(b) ≤ v_p(a) pour tout p ; v_p du PGCD (min) et du PPCM (max) | proposition + preuve | L2:p16,23 | IV.B.3 | garder L2 ; HP PT/PTSI |
| R99 | PGCD et PPCM par la décomposition : produits des p_i^min et des p_i^max | proposition + preuve | L1:p6,9,L2:p16 | IV.B.4 | mixte ; au programme PTSI ; première preuve : L1 p9 ; deuxième façon : conséquence de R98 (L2 p16, HP PT/PTSI) |
| R100 | Divisibilité par les exposants : a divise b si et seulement si α_i ≤ β_i pour tout i | propriété | L2:p16 | IV.B.4 | garder L2 ; conséquence de R98 ; ligne séparée de R101 |
| R101 | Diviseurs de n = p_1^α_1 ... p_k^α_k : exposants δ_i entre 0 et α_i | proposition + preuve | L1:p6,9,L2:p16 | IV.B.4 | garder L1 (énoncé, principe et preuve) ; L2 le donne en exemple (Ex. 13), « diviseurs positifs » ; coquille de L2 signalée (ERREUR) |
| R102 | Nombre de diviseurs positifs de n : produit des (1 + α_i) | propriété + preuve | L1:p6,L2:p16 | IV.B.4 | mixte ; énoncé à compléter : diviseurs positifs (L2) |
| R103 | Deux méthodes pour le PGCD : algorithme d'Euclide ou décomposition (même si un seul des deux nombres se décompose facilement) | méthode | L1:p7,L2:p16 | IV.B.4 | mixte |
| R104 | PGCD de 201387 et 3000 par la décomposition | exemple | L1:p7,L2:p16 | IV.B.4 | mixte |

# Passages sources

## L1 p. 5
III Nombres premiers

1 Définition

**Définition 4**
On appelle **nombre premier** tout entier naturel différent de $1$ n'admettant pour diviseurs que $1$ et lui-même.

**Ex. 5.**
Les entiers $2$, $3$, $5$, $7$, $11$, $\ldots$, $65\,537$, $\ldots$, $314\,159$, $\ldots$, $2\,718\,281$, $\ldots$ sont premiers.

**Notation** L'ensemble des nombres premiers est noté $\mathcal{P}$.

**Point méthode** Un entier $n \geqslant 2$ est non premier si, et seulement si :
$$\exists (a,b) \in [\![2, n-1]\!]^2 \quad n = ab.$$

**Proposition 4**
Tout entier naturel $n \geqslant 2$ est un produit de nombres premiers.
Démonstration page 658

**Principe de démonstration.** Par récurrence forte, en utilisant le point méthode ci-dessus.

**Conséquence** Tout entier naturel $n \geqslant 2$ admet un diviseur premier.

**Proposition 5**
L'ensemble des nombres premiers est infini.
Démonstration page 658

**Principe de démonstration.** Pour $n \in \mathbb{N}$, considérer un diviseur premier de $n! + 1$.

2 Décomposition en produit de facteurs premiers

Dans la proposition 4, il a été établi que tout entier naturel $n \geqslant 2$ est un produit de nombres premiers :
$$n = q_1 \cdots q_k.$$
Le résultat qui suit, dont la démonstration est hors-programme, donne l'unicité d'une telle décomposition en produit de facteurs premiers, appelée plus simplement **décomposition en facteurs premiers**.

**Théorème 6**
Soit $n$ un entier naturel supérieur ou égal à $2$. Il existe un entier naturel $r$ non nul ainsi que des nombres premiers $p_1 < \cdots < p_r$ et des entiers naturels $\alpha_1, \ldots, \alpha_r$ non nuls tels que :
$$n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$$
et cette décomposition est unique.
Les nombres premiers $p_1, \ldots, p_r$ sont appelés les **facteurs premiers** de $n$.

## L1 p. 6
**Autres écritures**
- Si $\{p_1, \ldots, p_r\}$ est un ensemble de nombres premiers contenant tous les facteurs premiers de $n$, on peut aussi écrire :
  $$n = p_1^{\alpha_1} \cdots p_r^{\alpha_r},$$
  en prenant $\alpha_i = 0$ si $p_i$ n'est pas un diviseur de $n$.
- Avec cette convention, $1$ peut s'écrire sous cette forme en prenant tous les $\alpha_i$ nuls.
- Étant donné deux entiers naturels $a$ et $b$ non nuls, on peut écrire :
  $$a = p_1^{\alpha_1} \cdots p_r^{\alpha_r} \quad\text{et}\quad b = p_1^{\beta_1} \cdots p_r^{\beta_r},$$
  en utilisant les mêmes nombres premiers. Il suffit pour cela de prendre tous les facteurs premiers du produit $ab$.

**Ex. 6.** On a $7007 = 7 \times 7 \times 11 \times 13 = 7^2 \times 11^1 \times 13^1$.

Le théorème suivant caractérise les diviseurs d'un entier naturel non nul dont on connait la décomposition en facteurs premiers.

**Proposition 7**
Soit $n \in \mathbb{N}^*$ dont la décomposition en facteurs premiers est :
$$n = p_1^{\alpha_1} \cdots p_k^{\alpha_k}.$$
Alors, les diviseurs de $n$ sont les entiers $d$ qui s'écrivent :
$$d = p_1^{\delta_1} \cdots p_k^{\delta_k} \quad\text{avec}\quad \forall i \in [\![1,k]\!] \quad 0 \leqslant \delta_i \leqslant \alpha_i.$$
Démonstration page 659

**Principe de démonstration.** Exploiter la remarque précédente et le théorème d'unicité de la décomposition en facteurs premiers.

[FIGURE p.6 : pictogramme de marge (livre) surmonté du nombre 908, à côté de la remarque suivante]

**Remarque**
Un diviseur $d$ est donc déterminé par le $k$-uplet $(\delta_1, \ldots, \delta_k)$ appartenant à :
$$E = [\![0,\alpha_1]\!] \times \cdots \times [\![0,\alpha_k]\!]$$
et donc, le nombre de diviseurs de $n$ est $\operatorname{card} E = \displaystyle\prod_{i=1}^{k} (1 + \alpha_i)$.

**Proposition 8**
Soit deux entiers naturels non nuls :
$$a = p_1^{\alpha_1} \cdots p_k^{\alpha_k} \quad\text{et}\quad b = p_1^{\beta_1} \cdots p_k^{\beta_k},$$
où $p_1, \ldots, p_k$ sont des nombres premiers distincts. Alors on a :
$$a \wedge b = \prod_{i=1}^{k} p_i^{\min(\alpha_i,\beta_i)} \quad\text{et}\quad a \vee b = \prod_{i=1}^{k} p_i^{\max(\alpha_i,\beta_i)}.$$
Démonstration page 659

## L1 p. 7
**Point méthode** Pour déterminer le PGCD de deux entiers, nous disposons donc de deux méthodes : l'algorithme d'Euclide, et la décomposition en facteurs premiers.
On peut utiliser la deuxième, même si seul l'un des deux nombres a une décomposition simple.

**Ex. 7.** Calculons le PGCD de $a = 201387$ et $b = 3000$. La décomposition de $b$ en facteurs premiers est immédiate : $3000 = 2^3 \times 3 \times 5^3$. Le PGCD recherché est donc de la forme $2^\alpha \times 3^\beta \times 5^\gamma$, avec $\alpha \leqslant 3$, $\beta \leqslant 1$ et $\gamma \leqslant 3$. Comme ni $2$ ni $5$ ne divisent $a$ mais que $3$ le divise (la somme des chiffres est un multiple de $3$), on en déduit $a \wedge b = 3$.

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

## L1 p. 9
**Proposition 7**
- Les entiers de la forme :
  $$d = p_1^{\delta_1} \cdots p_k^{\delta_k} \quad\text{avec}\quad \forall i \in [\![1,k]\!] \quad 0 \leqslant \delta_i \leqslant \alpha_i.$$
  sont évidemment des diviseurs de $n$.
- Soit $d$ un diviseur de $n$ et $c \in \mathbb{N}^*$ tel que $n = dc$.
  Les décompositions en facteurs premiers de $n$, $d$ et $c$ peuvent s'écrire (cf. page 656) :
  $$n = p_1^{\alpha_1} \cdots p_j^{\alpha_j}, \quad d = p_1^{\delta_1} \cdots p_j^{\delta_j} \quad\text{et}\quad c = p_1^{\gamma_1} \cdots p_j^{\gamma_j}$$
  avec $j \geqslant k$, $p_{k+1}, \ldots, p_j$ des nombres premiers distincts (et aussi distincts de $p_1, \ldots, p_k$) et $\alpha_{k+1}, \ldots, \alpha_j, \delta_1, \ldots, \delta_j, \gamma_1, \ldots, \gamma_j$ des entiers naturels.
  De l'égalité $n = dc$ et par unicité de la décomposition en facteurs premiers, on a :
  - pour tout $i \in [\![1,k]\!]$, $\alpha_i = \delta_i + \gamma_i$ et en particulier, $\delta_i \in [\![0,\alpha_i]\!]$ ;
  - pour tout $i \in [\![k+1,j]\!]$, $\delta_i + \gamma_i = \alpha_i = 0$ puis, par positivité, $\forall i \in [\![k+1,j]\!] \quad \delta_i = \gamma_i = 0$.

  On en déduit que $d = p_1^{\delta_1} \cdots p_k^{\delta_k}$, ce qui conclut.

**Proposition 8** Posons $d = \displaystyle\prod_{i=1}^{k} p_i^{\min(\alpha_i,\beta_i)}$ et $d'$ un diviseur positif commun à $a$ et à $b$.
D'après la proposition 7 de la page 656, il existe :
$$(\delta_1, \ldots, \delta_k) \in [\![0, \min(\alpha_1,\beta_1)]\!] \times \cdots \times [\![0, \min(\alpha_k,\beta_k)]\!]$$
tel que $d' = p_1^{\delta_1} \cdots p_k^{\delta_k}$.
On a alors directement $d' \leqslant d$.
Par ailleurs, $d$ est évidemment un diviseur commun à $a$ et $b$, ce qui conclut.
On démontre de même que $\mu = \displaystyle\prod_{i=1}^{k} p_i^{\max(\alpha_i,\beta_i)}$ est le PPCM de $a$ et $b$.

## L2 p. 12
### 9 Lemme de Gauss

**Théorème 18 (Lemme de Gauss).** Soit $a$, $b$ et $c$ trois entiers relatifs.
Si $a$ divise $bc$ et si $a$ est premier avec $b$, alors $a$ divise $c$.
*(Démonstration page 662)*

*Principe de démonstration.* Écrire $c=acu+bcv$ à l’aide d’une relation de Bézout.

**Proposition 19.** Soit $r$ un nombre rationnel.
1. Il existe un couple $(a,b)\in\mathbb{Z}\times\mathbb{N}^*$ tel que $r=a/b$, avec $a$ et $b$ premiers entre eux. La fraction $a/b$ est alors appelée **forme irréductible** de $r$.
2. Si $(a',b')\in\mathbb{Z}\times\mathbb{Z}^*$ est un autre couple tel que $r=a'/b'$, alors $a\mid a'$ et $b\mid b'$.
3. En particulier, $r$ admet une unique forme irréductible.

*(Démonstration page 662)*

*Principe de démonstration.* Pour obtenir une forme irréductible de $r$, il suffit de diviser son numérateur et son dénominateur par leur PGCD.
L’unicité est une conséquence du lemme de Gauss.

**Proposition 20.** Soit $a$ et $b$ deux entiers naturels non nuls.
1. Si $a$ et $b$ sont premiers entre eux, alors $a\vee b=ab$ et en particulier :
   $$\forall n\in\mathbb{Z}\quad (a\mid n \text{ et } b\mid n)\implies ab\mid n.$$
2. *(Exo 17.3)* Plus généralement, on a $(a\vee b)(a\wedge b)=ab$.

*(Démonstration page 662)*

## III Nombres premiers
### 1 Définition

**Définition 8.** On appelle **nombre premier** tout entier naturel différent de $1$ n’admettant pour diviseurs positifs que $1$ et lui-même.

**Ex. 7.** Les entiers $2$, $3$, $5$, $7$, $11$, …, $65\,537$, …, $314\,159$, …, $2\,718\,281$, … sont premiers.

**Notation.** L’ensemble des nombres premiers est noté $\mathcal{P}$.

## L2 p. 13
### 2 Propriétés

**Proposition 21.** Si $p\in\mathcal{P}$, alors $p$ est premier avec tous les entiers qu’il ne divise pas. En particulier :
$$\forall k\in[\![1,p-1]\!]\quad k\wedge p=1.$$

*Démonstration.* Soit $k$ un entier non multiple de $p$. Considérons $d$ un diviseur positif commun à $k$ et $p$ et montrons que $d=1$. Un tel entier $d$ est un diviseur positif de $p$ donc vaut $1$ ou $p$ (car $p$ est premier). Si $d$ était égal à $p$, alors $k$ serait multiple de $p$, ce qui est impossible, donc $d=1$. $\square$

**Ex. 8.** Deux nombres premiers distincts sont premiers entre eux puisqu’aucun des deux ne divise l’autre.

**Corollaire 22.** Un nombre premier divise un produit si, et seulement s’il divise l’un de ses facteurs.

*Démonstration.* S’il ne divise aucun des facteurs, il est premier avec chacun d’entre eux et donc avec leur produit, ce qui, d’après la proposition 21, prouve qu’il ne divise pas ce produit.
La réciproque est évidente. $\square$

**Ex. 9.** Le résultat est faux sans l’hypothèse « premier ». Par exemple, $6$ divise $4\times3$ mais ne divise ni $4$ ni $3$.

**Point méthode.** Un entier $p$ est premier si $p\geqslant2$ et si :
$$\forall(a,b)\in\mathbb{N}^2\quad p=ab\implies(a=1 \text{ ou } b=1).$$
Par contraposée, un entier $n\geqslant2$ est non premier si, et seulement s’il existe $(a,b)\in[\![2,n-1]\!]^2$ tel que $n=ab$.

**Proposition 23.** Tout entier naturel $n\geqslant2$ est un produit de nombres premiers.
*(Démonstration page 662)*

*Principe de démonstration.* Par récurrence forte, en utilisant le point méthode ci-dessus.

*(Exo 17.4)*
**Conséquence.** Tout entier naturel $n\geqslant2$ admet un diviseur premier.

**Proposition 24.** L’ensemble des nombres premiers est infini.
*(Démonstration page 663)*

*Principe de démonstration.* Pour $n\in\mathbb{N}$, considérer un diviseur premier de $n!+1$.

*(Exo 17.5)*
**Point méthode.** Pour démontrer que des entiers sont premiers entre eux, il suffit de montrer qu’ils n’ont aucun diviseur premier en commun.

## L2 p. 14
#### Crible d’Ératosthène

Pour donner la liste des nombres premiers strictement inférieurs à un entier $n$ donné, on peut utiliser l’algorithme suivant, appelé **crible d’Ératosthène**.
1. Écrire tous les entiers de $2$ à $n-1$.
2. $p=2$ est premier ; barrer tous ses multiples stricts.
3. Le premier nombre non barré suivant $p$ est un nombre premier. On le note à nouveau $p$ et l’on barre tous ses multiples stricts.
4. Tant qu’il reste un nombre non barré après $p$, on reprend à l’étape 3.
5. Les nombres premiers strictement inférieurs à $n$ sont les nombres non barrés.

### 3 Décomposition en produit de facteurs premiers

Dans la proposition 23 de la page précédente, il a été établi que tout entier naturel $n\geqslant2$ est un produit de nombres premiers :
$$n=q_1\cdots q_k.$$
On s’intéresse dans cette partie à l’unicité d’une telle décomposition en produit de facteurs premiers, appelée plus simplement **décomposition en facteurs premiers**.

**Théorème 25.** Soit $n$ un entier naturel supérieur ou égal à $2$. Il existe un entier naturel $r$ non nul ainsi que des nombres premiers $p_1<\cdots<p_r$ et des entiers naturels $\alpha_1,\dots,\alpha_r$ non nuls tels que :
$$n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}$$
et cette décomposition est unique.
Les nombres premiers $p_1,\dots,p_r$ sont appelés les **facteurs premiers** de $n$.
*(Démonstration page 663)*

**Autres écritures**
- Si $\{p_1,\dots,p_r\}$ est un ensemble de nombres premiers contenant tous les facteurs premiers de $n$, on peut aussi écrire :
  $$n=p_1^{\alpha_1}\cdots p_r^{\alpha_r},$$
  en prenant $\alpha_i=0$ si $p_i$ n’est pas un diviseur de $n$.
- Avec cette convention, $1$ peut s’écrire sous cette forme en prenant tous les $\alpha_i$ nuls.
- Étant donné deux entiers naturels $a$ et $b$ non nuls, on peut écrire :
  $$a=p_1^{\alpha_1}\cdots p_r^{\alpha_r}\quad\text{et}\quad b=p_1^{\beta_1}\cdots p_r^{\beta_r},$$
  en utilisant les mêmes nombres premiers. Il suffit pour cela de prendre tous les facteurs premiers du produit $ab$.

**Ex. 10.** $7007=7\times7\times11\times13=7^2\times11^1\times13^1$.

## L2 p. 15
Soit $p$ un nombre premier et $n$ un entier naturel non nul. L’ensemble des entiers naturels $k$ tels que $p^k$ divise $n$ est non vide (il contient $0$) et majoré (par exemple par $n$ puisque $p^n\geqslant n$ par une récurrence évidente). Il possède donc un plus grand élément, ce qui justifie la définition suivante.

*(Exo 17.6)*
**Définition 9.** Soit $p$ un nombre premier. Pour tout entier naturel $n$ non nul, on appelle **valuation $p$-adique** de $n$, que l’on note $v_p(n)$, le plus grand entier $k\in\mathbb{N}$ tel que $p^k$ divise $n$.

**Lemme 26.** Étant donné $p\in\mathcal{P}$ et $n\in\mathbb{N}^*$, on a $v_p(n)=k$ si, et seulement s’il existe $q\in\mathbb{N}^*$ premier avec $p$ tel que $n=p^kq$.

*Démonstration.* Si $k=v_p(n)$, alors $p^k\mid n$. Écrivons donc $n=p^kq$ ; alors $p$ ne divise pas $q$ puisque $p^{k+1}$ ne divise pas $n$, donc $p$ est premier avec $q$ puisque $p$ est premier.
Réciproquement, supposons $n=p^kq$, avec $p\wedge q=1$. Alors $n$ est divisible par $p^k$ mais pas par $p^{k+1}$ puisque $p$ ne divise pas $q$. $\square$

**Remarques.** Soit $n\in\mathbb{N}^*$.
- Si $n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}$ où $p_1<\cdots<p_r$ sont des nombres premiers et $\alpha_1,\dots,\alpha_r$ des entiers naturels non nuls, alors :
  $$\forall i\in[\![1,r]\!]\quad v_{p_i}(n)=\alpha_i.$$
  En effet, pour tout $i\in[\![1,r]\!]$, on a $n=p_i^{\alpha_i}q$, avec $q=\prod_{j\neq i}p_j^{\alpha_j}$ premier avec $p$, ce qui donne le résultat d’après le lemme 26.
  Ainsi, on a $\displaystyle n=\prod_{i=1}^{r}p_i^{v_{p_i}(n)}$.
- Pour tout $p\in\mathcal{P}\setminus\{p_1,\dots,p_r\}$, on a $v_p(n)=0$. La décomposition en facteurs premiers de $n$ peut donc se réécrire $\displaystyle n=\prod_{p\in\mathcal{P}}p^{v_p(n)}$, ce produit ayant bien un sens puisqu’il n’y a qu’un nombre fini de $p\in\mathcal{P}$ tels que $v_p(n)$ soit non nul, c’est-à-dire tels que $p^{v_p(n)}\neq1$.

**Ex. 11.** $v_7(7007)=2$, $v_{11}(7007)=v_{13}(7007)=1$ et $\forall p\in\mathcal{P}\setminus\{7,11,13\}\quad v_p(7007)=0$.

**Ex. 12.** Pour tout nombre premier $p$, on a $v_p(1)=0$.

**Proposition 27.** Soit $p\in\mathcal{P}$ et $(a,b)\in(\mathbb{N}^*)^2$. Alors :
$$v_p(ab)=v_p(a)+v_p(b).$$
*(Démonstration page 663)*

*Principe de démonstration.* Utiliser le lemme 26 pour écrire $a=p^{v_p(a)}q$ et $b=p^{v_p(b)}r$, avec $q$ et $r$ premiers avec $p$.

## L2 p. 16
**Proposition 28.** Étant donné deux entiers naturels non nuls $a$ et $b$, on a :
1. $b\mid a\iff\forall p\in\mathcal{P}\quad v_p(b)\leqslant v_p(a)$,
2. $\forall p\in\mathcal{P}\quad v_p(a\wedge b)=\min(v_p(a),v_p(b))$ et $v_p(a\vee b)=\max(v_p(a),v_p(b))$.

*(Démonstration page 663)*

Ainsi, si :
$$a=p_1^{\alpha_1}\cdots p_k^{\alpha_k}\quad\text{et}\quad b=p_1^{\beta_1}\cdots p_k^{\beta_k},$$
où $p_1,\dots,p_k$ sont des nombres premiers distincts, alors on a :
1. $a\mid b\iff\forall i\in[\![1,k]\!]\quad\alpha_i\leqslant\beta_i$ ;
2. $\displaystyle a\wedge b=\prod_{i=1}^{k}p_i^{\min(\alpha_i,\beta_i)}$ et $\displaystyle a\vee b=\prod_{i=1}^{k}p_i^{\max(\alpha_i,\beta_i)}$.

**Ex. 13.** Étant donné $n\in\mathbb{N}^*$ dont la décomposition en facteurs premiers est :
$$n=p_1^{\alpha_1}\cdots p_k^{\alpha_k},$$
les diviseurs $d$ de $a$ s’écrivent :
$$d=p_1^{\delta_1}\cdots p_k^{\delta_k}\quad\text{avec}\quad\forall i\in[\![1,k]\!]\quad0\leqslant\delta_i\leqslant\alpha_i.$$
Un diviseur $d$ est donc déterminé par le $k$-uplet $(\delta_1,\dots,\delta_k)$ appartenant à :
$$E=[\![0,\alpha_1]\!]\times\cdots\times[\![0,\alpha_k]\!]$$
et donc, le nombre de diviseurs positifs de $n$ est le cardinal de $E$, c’est-à-dire $\displaystyle\prod_{i=1}^{k}(1+\alpha_i)$.

**Ex. 14.** Étant donné deux entiers naturels non nuls $a$ et $b$, on retrouve la formule :
$$(a\wedge b)(a\vee b)=ab,$$
puisque pour tout couple d’entiers $(\alpha,\beta)$, on a :
$$\max(\alpha,\beta)+\min(\alpha,\beta)=\alpha+\beta.$$

**Point méthode.** Pour déterminer le PGCD de deux entiers, nous disposons donc de deux méthodes : l’algorithme d’Euclide, et la décomposition en facteurs premiers.
On peut utiliser la deuxième, même si seul l’un des deux nombres a une décomposition simple.

**Ex. 15.** Calculons le PGCD de $a=201387$ et $b=3000$. La décomposition de $b$ en facteurs premiers est immédiate : $3000=2^3\times3\times5^3$. Le PGCD recherché est donc de la forme $2^\alpha\times3^\beta\times5^\gamma$, avec $\alpha\leqslant3$, $\beta\leqslant1$ et $\gamma\leqslant3$. Comme ni $2$ ni $5$ ne divisent $a$ mais que $3$ le divise (la somme des chiffres est un multiple de $3$), on en déduit $a\wedge b=3$.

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

## L2 p. 23
**Proposition 24** Si $n$ est un entier naturel, l’entier $N=n!+1$ admet un diviseur premier $p$ (éventuellement lui-même). Si $p\leqslant n$, alors $p$ divise $N$ et $n!$ et donc leur différence $1$, ce qui est impossible. Donc $p>n$.
On a montré que, pour tout entier $n$, il existe un nombre premier $p$ strictement supérieur à $n$, ce qui prouve que l’ensemble des nombres premiers est non majoré, donc infini.

**Théorème 25**
**Existence.** L’existence est justifiée par la proposition 23 de la page 653. L’écriture du théorème 25 de la page 654 s’obtient en regroupant les nombres premiers identiques et en les rangeant par ordre croissant.
**Unicité.** Soit $n=q_1\cdots q_k$ une décomposition en facteurs premiers de $n$. Chaque nombre premier $q_i$ divise $n$. Réciproquement, si un nombre premier $p$ divise $n$, alors, d’après le corollaire 22 de la page 653, il divise l’un des $q_i$ donc lui est égal puisqu’il s’agit de deux nombres premiers. Les facteurs premiers intervenant dans une telle décomposition sont donc tous les diviseurs premiers de $n$.
Soit alors deux décompositions de $n$, que l’on peut donc écrire :
$$n=p_1^{\alpha_1}\cdots p_r^{\alpha_r}=p_1^{\beta_1}\cdots p_r^{\beta_r},$$
où les $p_i$ sont des nombres premiers vérifiant $p_1<\cdots<p_r$.
Si, pour un entier $i$, on a $\alpha_i\neq\beta_i$, par exemple $\alpha_i<\beta_i$, alors on a :
$$\prod_{j\neq i}p_j^{\alpha_j}=p_i^{\beta_i-\alpha_i}\prod_{j\neq i}p_j^{\beta_j},$$
et donc $p_i$ divise $\displaystyle\prod_{j\neq i}p_j^{\alpha_j}$, ce qui est impossible puisque si $j\neq i$, les entiers $p_i$ et $p_j$ sont premiers entre eux.
Par suite $\forall i\in[\![1,r]\!]\quad\alpha_i=\beta_i$, ce qui montre l’unicité de la décomposition.

**Proposition 27** Le lemme 26 de la page 655 permet d’écrire $a=p^{v_p(a)}q$ et $b=p^{v_p(b)}r$, avec $q$ et $r$ premiers avec $p$. Alors $ab=p^{v_p(a)+v_p(b)}(qr)$. En vertu de la proposition 11 de la page 648, $qr$ est premier avec $p$ puisque $q\wedge p=r\wedge p=1$. Le même lemme permet d’en déduire $v_p(ab)=v_p(a)+v_p(b)$.

**Proposition 28**
1. Si $b\mid a$, alors pour tout $p\in\mathcal{P}$, $p^{v_p(b)}$ divise $b$, donc divise $a$. Donc $v_p(a)\geqslant v_p(b)$.
   Réciproquement, supposons que l’on ait $\forall p\in\mathcal{P}\quad v_p(b)\leqslant v_p(a)$.
   On peut alors poser $\displaystyle c=\prod_{p\in\mathcal{P}}p^{v_p(a)-v_p(b)}$ puisque :
   $$\{p\in\mathcal{P} : v_p(a)-v_p(b)>0\}\subset\{p\in\mathcal{P} : v_p(a)>0\}$$
   est un ensemble fini. Il est alors immédiat que $a=bc$.
2. Posons $\displaystyle d=\prod_{p\in\mathcal{P}}p^{\min(v_p(a),v_p(b))}$ et $\displaystyle m=\prod_{p\in\mathcal{P}}p^{\max(v_p(a),v_p(b))}$. Cela a bien un sens car :
   $$\begin{aligned}
   \{p\in\mathcal{P} : \min(v_p(a),v_p(b))>0\}&\subset\{p\in\mathcal{P} : \max(v_p(a),v_p(b))>0\}\\
   &\subset\{p\in\mathcal{P} : v_p(a)>0\}\cup\{p\in\mathcal{P} : v_p(b)>0\},
   \end{aligned}$$
   ce qui prouve que tous ces ensembles sont finis.
   Le premier point prouve que $d$ est un diviseur de $a$ et $b$ et que tout diviseur commun à $a$ et $b$ divise $d$. Donc $d=a\wedge b$.
   De la même façon, on a $m=a\vee b$.
