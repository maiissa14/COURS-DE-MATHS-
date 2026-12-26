# Dossier de la partie V

## Plan

I. Déterminant d'une matrice carrée
II. Propriétés du déterminant
III. Calcul et applications des déterminants
IV. Familles de vecteurs et endomorphismes
V. Groupe symétrique
  A. Permutations, cycles et transpositions
  B. Décomposition d'une permutation
  C. Signature
VI. Formes multilinéaires alternées et déterminant

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps de base | $\mathbb{K}$ ($\mathbb{R}$ ou $\mathbb{C}$) | K |
| global | déterminant d'une matrice | $\det(A)$ ou tableau entre barres | Det A, detA |
| global | coefficients d'une matrice | $A=(a_{i,j})_{1\leqslant i,j\leqslant n}$ | a_{ij} |
| global | colonnes d'une matrice | $C_1,\ldots,C_n$ et $A=(C_1 \mid \cdots \mid C_n)$ | [C_1, …, C_n], A_1, …, A_n |
| global | lignes d'une matrice | $L_1,\ldots,L_n$ | aucune |
| global | opération élémentaire | $C_j\leftarrow C_j+\lambda C_k$, $C_i\leftrightarrow C_j$ | aucune |
| global | transposée | $A^{\top}$ | ᵗA, A^T |
| global | ensemble des matrices | $\mathcal{M}_n(\mathbb{K})$ | M_n(K) |
| global | matrices inversibles | $\mathrm{GL}_n(\mathbb{K})$ | 𝒢ℒ_n(K) |
| global | intervalle d'entiers | $[\![1,n]\!]$ | [1, n], {1, …, n} |
| global | base | $\mathcal{B}$, $\mathcal{B}'$ | B, B' |
| global | déterminant dans une base | $\det_{\mathcal{B}}(u_1,\ldots,u_n)$ | Det_B, det₃ |
| global | matrice d'une famille ou d'un endomorphisme | $\mathrm{Mat}_{\mathcal{B}}$ | M_B, H_at |
| V, VI | groupe symétrique | $S_n$ | 𝔖_n |
| V, VI | permutation | $\sigma$ | aucune |
| V, VI | transposition | $\tau$ | aucune |
| V, VI | signature | $\varepsilon(\sigma)$ | aucune |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | toutes | Écrire le déterminant $\det(A)$ ; garder les barres pour les tableaux. |
| D2 | toutes | R8 | Définition retenue : linéaire par rapport à chaque colonne, antisymétrique, valeur 1 en $I_n$ (programme). La version alternée est équivalente par R10. |
| D24 | V, VI | R198,R244 | Les parties V et VI sont un complément hors programme, logiquement indépendant de la définition retenue en I ; signaler en VI que les deux définitions donnent le même déterminant. |
| D25 | V | R205 | Le produit va de $i=1$ à $r$ (L9 écrit n par erreur). |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L6:l96-351 | E est un K-espace vectoriel de dimension finie n non nulle |
| L9:l42-280,l1194-1371 | S_n groupe des permutations, n supérieur ou égal à 2 |

## Énoncés des autres parties (pour les renvois)

R8 Existence et unicité du déterminant
R10 Nul si deux colonnes égales équivaut à antisymétrique (linéa
R12 Linéarité par rapport à une colonne, écrite avec les colonne
R16 Déterminants de la matrice nulle et de l'identité
R17 Déterminant d'une matrice diagonale, cas de lambda I_n
R19 Existence du déterminant par une formule de récurrence
R21 Existence et unicité écrites en taille 2
R22 Formule du déterminant de taille 2
R25 Existence et unicité écrites en taille 3
R26 Formule du déterminant de taille 3
R32 Bilinéarité, antisymétrie et bases du plan
R33 Expression dans une base orthonormée directe du plan
R34 Aire algébrique du parallélogramme, lien avec les bases
R35 L'aire du parallélogramme est la valeur absolue du détermina
R39 Trilinéarité, antisymétrie et bases de l'espace
R40 Expression dans une base orthonormée directe de l'espace
R41 Volume algébrique du parallélépipède, lien avec les bases
R46 Caractérisation géométrique des bases
R47 Caractère alterné, antisymétrie et multilinéarité géométriqu
R48 Signe du déterminant et bases directes
R49 Deux colonnes égales : déterminant nul
R50 Colonne nulle : déterminant nul
R51 Colonne combinaison linéaire des autres : déterminant nul
R53 Ajouter à une colonne une combinaison linéaire des autres
R54 Multiplier une colonne par lambda
R55 Échanger deux colonnes
R58 Matrices équivalentes par colonnes : nullité simultanée
R59 Déterminant de lambda A
R61 Déterminant d'une matrice triangulaire
R63 Déterminants des matrices élémentaires, produit par une matr
R65 Une application linéaire et antisymétrique est proportionnel
R66 Déterminant d'un produit
R69 Déterminant d'une puissance entière naturelle
R70 Inversibilité et déterminant de l'inverse
R72 Déterminant nul équivaut à colonnes liées
R74 Puissances relatives d'une matrice inversible
R75 Inversibilité et inverse d'une matrice de taille 2
R79 Deux matrices semblables ont même déterminant
R82 Déterminant de la transposée
R84 Mêmes règles pour les lignes que pour les colonnes
R90 Dernière ligne nulle sauf le coefficient diagonal
R91 Dernière colonne nulle sauf le coefficient diagonal
R93 Développement suivant une ligne ou une colonne
R104 Déterminant triangulaire par blocs
R132 Valeur du déterminant de Vandermonde
R133 Inversibilité de la matrice de Vandermonde
R138 Produit d'une matrice et de la transposée de sa comatrice
R139 Inverse par la comatrice
R142 Règle de Cramer
R148 Famille libre de p vecteurs et mineur d'ordre p
R149 Rang et ordre maximal d'un mineur non nul
R151 Rang de la transposée
R157 Linéarité, antisymétrie, ajout d'une combinaison des autres
R158 Caractérisation des bases
R159 Famille liée et déterminant nul
R160 Bases de K^n
R166 Formule de changement de base
R167 Déterminants mutuels de deux bases inverses l'un de l'autre
R171 Le déterminant de la matrice de f ne dépend pas de la base
R174 Déterminant de f et images des vecteurs de base
R175 Endomorphisme canoniquement associé à une matrice
R180 Effet d'un endomorphisme sur le déterminant d'une famille
R182 Déterminant d'une composée et de lambda f
R186 Caractérisation des automorphismes, déterminant de la récipr
R189 Synthèse des équivalences
R194 Polynôme caractéristique d'une matrice carrée
R197 Polynôme caractéristique d'un endomorphisme
R232 Expression d'une forme bilinéaire dans une base
R234 Expression d'une forme p-linéaire dans une base
R237 Une forme alternée est antisymétrique
R239 Une forme alternée est nulle sur une famille liée
R240 Ajout à un vecteur d'une combinaison des autres
R242 Effet d'une permutation sur une forme alternée
R243 Expression d'une forme n-linéaire alternée en dimension n
R244 Unique forme n-linéaire alternée valant 1 sur une base
R245 Toute forme n-linéaire alternée est multiple du déterminant
R247 Tailles 2 et 3 par la somme sur les permutations
R248 Effet d'une permutation des vecteurs sur le déterminant
R250 Lien entre déterminant de matrice et de famille
R254 Le déterminant est alterné par rapport aux lignes

## Erreurs des sources déjà repérées

ERREUR | R211 | - | L9 p.5 | orbite 3, 4, 5 puis 1 | orbite 3, 4, 5 puis 3 | la matrice donne sigma(5) = 3

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R198 | Groupe symétrique, cardinal, non-commutativité | définition | L9:l42,L9:l44-50 | V.A | garder L9 ; à compléter : preuve ; HP PT/PTSI |
| R199 | Notations des permutations | définition | L9:l52-62 | V.A | garder L9 ; HP PT/PTSI |
| R200 | Cycle et support | définition | L9:l65-85 | V.A | garder L9 ; HP PT/PTSI |
| R201 | Transposition | définition | L9:l87-93 | V.A | garder L9 ; HP PT/PTSI |
| R202 | Remarques sur les cycles et les transpositions | remarque | L9:l95-107 | V.A | garder L9 ; HP PT/PTSI |
| R203 | Groupes S2 et S3 | exemple | L9:l109-119 | V.A | garder L9 ; HP PT/PTSI |
| R204 | Deux cycles à supports disjoints commutent | proposition + preuve | L9:l123-129,L9:l1194-1214 | V.B | garder L9 ; HP PT/PTSI |
| R205 | Produit de cycles à supports disjoints | remarque | L9:l134-138 | V.B | garder L9 ; HP PT/PTSI |
| R206 | Relation d'équivalence associée à une permutation | proposition + preuve | L9:l140-146,L9:l1216-1224 | V.B | garder L9 ; HP PT/PTSI |
| R207 | Orbites d'une permutation | proposition + preuve | L9:l148-160,L9:l1226-1257 | V.B | garder L9 ; HP PT/PTSI |
| R208 | Orbites et cycles d'une permutation de S8 | exemple | L9:l162-184 | V.B | garder L9 ; HP PT/PTSI |
| R209 | Décomposition en cycles à supports disjoints | théorème + preuve | L9:l189-193,L9:l1260-1284 | V.B | garder L9 ; HP PT/PTSI |
| R210 | Décomposer une permutation en cycles | méthode | L9:l195 | V.B | garder L9 ; HP PT/PTSI |
| R211 | Décomposition d'une permutation de S6 | exemple | L9:l197-211 | V.B | garder L9 ; HP PT/PTSI |
| R212 | Un cycle est un produit de transpositions | lemme + preuve | L5:l172-180,L9:l215-225,L9:l1286-1300 | V.B | garder L9 ; HP PT/PTSI |
| R213 | Toute permutation est un produit de transpositions | théorème + preuve | L5:l172-180,L6:l98,L9:l227-231,L9:l1302-1315 | V.B | mixte ; HP PT/PTSI |
| R214 | Décomposition non unique, parité invariante | mise en garde | L5:l182,L6:l98,L9:l233,L9:l256 | V.B | mixte ; HP PT/PTSI |
| R215 | Décomposer une permutation en transpositions | méthode | L9:l235 | V.B | garder L9 ; HP PT/PTSI |
| R216 | Deux décompositions d'une permutation de S5 | exemple | L6:l100-104 | V.B | garder L6 ; HP PT/PTSI |
| R217 | Signature | théorème + preuve | L5:l184-186,L6:l106,L9:l240-250,L9:l1317-1371 | V.C | garder L9 ; à compléter : effet de (a b) sur un cycle, exercice 26.4 absent ; HP PT/PTSI |
| R218 | Signature par le produit des accroissements | preuve | L5:l191-211 | V.C | autre preuve de R217 ; démonstration HP PT/PTSI |
| R219 | Permutation paire, impaire | définition | L5:l188 | V.C | garder L5 ; HP PT/PTSI |
| R220 | Signature d'un produit de p transpositions | corollaire | L9:l252-254 | V.C | garder L9 ; HP PT/PTSI |
| R221 | Signature d'un cycle | théorème + preuve | L5:l213-217,L9:l258-264 | V.C | garder L5 ; HP PT/PTSI |
| R222 | Signature d'un produit de cycles | corollaire | L9:l268-276 | V.C | garder L9 ; HP PT/PTSI |
| R223 | Déterminer la signature d'une permutation | méthode | L9:l280 | V.C | garder L9 ; HP PT/PTSI |
| R224 | Signature de (1 5 3)(2 4 6 1) | exemple | L5:l219 | V.C | garder L5 ; HP PT/PTSI |

# Extraits des sources

## L5 p. 3, lignes 164-227
— Si $\sigma$ est définie par les relations : $\sigma(1)=2,\quad\sigma(2)=4,\quad\sigma(3)=1$ et $\sigma(4)=3,\quad\text{alors}$ :

$$
f \left(e_{\sigma (1)}, e_{\sigma (2)}, e_{\sigma (3)}, e_{\sigma (4)}\right) = f \left(e_{2}, e_{4}, e_{1}, e_{3}\right)^{e_{1} \leftrightarrow e_{2}} - f \left(e_{1}, e_{4}, e_{2}, e_{3}\right)^{e_{2} \leftrightarrow e_{4}} f \left(e_{1}, e_{2}, e_{4}, e_{3}\right)^{e_{3} \leftrightarrow e_{4}} \square f \left(e_{1}, e_{2}, e_{3}, e_{4}\right).
$$

Deux questions s'imposent après ces exemples. D'abord, peut-on « défaire » toute permutation par des échanges successifs de deux valeurs ? Que dire ensuite des signes + et — que les calculs précédents mettent en évidence ? Un petit détour par le groupe symétrique s'impose.

### 3 TRANSPOSITIONS ET SIGNATURE

Nous avons déjà étudié un peu le groupe symétrique $S_{n}$ au chapitre « Groupes et anneaux ». Nous y avons notamment énoncé l'existence et l'unicité ; à l'ordre près, de la décomposition de toute permutation en produit de cycles disjoints.

Théorème (Engendrement par les transpositions) $S_{n}$ est engendré par ses transpositions. En d'autres termes, toute permutation de $[1, n]$ peut être décomposée comme un produit de transpositions.

En d'autres termes, quand on permute n objets — quelle que soit la complexité apparente de la permutation — on peut toujours le faire pas à pas par des échanges de deux objets.

Démonstration Sachant que $S_{n}$ est engendré par ses cycles, il nous suffit de montrer que tout cycle est un produit de transpositions. Or pour tous $x_{1},\ldots ,x_{p}\in [[1,n]]$ distincts: $(x_{1}\dots x_{p}) = (x_{1}x_{2})(x_{2}x_{3})\dots (x_{p - 1}x_{p})$.

Attention, la décomposition d'une permutation en produit de transpositions n'est pas du tout unique, par exemple : $(1\ 2\ 3)=(1\ 2)(2\ 3)=(1\ 3)(1\ 2)$. À défaut d'unicité, cela dit, deux décompositions en produit de transpositions d'une même permutation n'ont-elles rien de commun? Nous allons voir que si. Deux décompositions de ce genre ne font pas forcément intervenir les mêmes nombres p et $p'$ de transpositions, mais p et $p'$ ont toujours la même parité.

### Définition-théorème (Signature)

- Signature : Il existe un et un seul morphisme de groupes de $S_{n}$ dans $\{\pm 1\}$ qui donne à toute transposition la valeur -1. On le note $\varepsilon$ et on l'appelle la signature de $S_{n}$.

- Permutation paire/impaire : Pour tout $\sigma \in S_n$, on dit que $\sigma$ est paire si $\varepsilon(\sigma) = 1$ et impaire si $\varepsilon(\sigma) = -1$.

<!-- p. 4 -->
Démonstration

- Notons $\mathcal{P}$ l'ensemble des paires $\{i,j\}$ d'entiers $i,j\in [[1,n]]$ distincts, et pour toute permutation $\sigma\in S_{n},\mu_{\sigma}$ l'application $\left\{\begin{array}{ccc}\mathcal{P}&\longrightarrow&\mathcal{P}\\ \{i,j\}&\longmapsto&\{\sigma(i),\sigma(j)\}\end{array}\right.$, bijective de réciproque $\mu_{\sigma^{-1}}$. Cette bijectivité nous autorise à effectuer le changement d'indice $\{u,v\}=\mu_{\sigma}\big(\{i,j\}\big):\prod_{\{i,j\}\in\mathcal{P}}|\sigma(j)-\sigma(i)|=\prod_{\{u,v\}\in\mathcal{P}}|v-u|=\prod_{\{i,j\}\in\mathcal{P}}|j-i|$. Ainsi, le produit $\varepsilon(\sigma)=\prod_{\{i,j\}\in\mathcal{P}}\frac{\sigma(j)-\sigma(i)}{j-i}$ vaut $\pm 1$.

- Montrons que $\varepsilon$ est un morphisme de groupes. Pour tous $\sigma, \sigma' \in S_n$ :

$\varepsilon (\sigma \sigma^{\prime}) = \prod_{\{i,j\} \in \mathcal{P}}\frac{\sigma\sigma^{\prime}(j) - \sigma\sigma^{\prime}(i)}{j - i} = \prod_{\{i,j\} \in \mathcal{P}}\frac{\sigma\sigma^{\prime}(j) - \sigma\sigma^{\prime}(i)}{\sigma^{\prime}(j) - \sigma^{\prime}(i)}\times \prod_{\{i,j\} \in \mathcal{P}}\frac{\sigma^{\prime}(j) - \sigma^{\prime}(i)}{j - i}\\ = \prod_{\{u,v\} \in \mathcal{P}}\frac{\sigma(v) - \sigma(u)}{v - u}\times \prod_{\{i,j\} \in \mathcal{P}}\frac{\sigma^{\prime}(j) - \sigma^{\prime}(i)}{j - i} = \varepsilon (\sigma)\varepsilon (\sigma^{\prime})\qquad \text{via le changement d'indice}\{u,v\} = \mu_{\sigma^{\prime}}\big(\{i,j\} \big).$

- Soit $\tau = (a b) \in S_n$ une transposition avec $a < b$. Pour montrer que $\varepsilon(\tau) = -1$, passons simplement en revue les termes du produit qui définit $\varepsilon(\tau)$.

— Si $\{i,j\}$ ne contient ni a ni b, alors $\frac{\tau(j)-\tau(i)}{j-i}=\frac{j-i}{j-i}=1$.

— Pour tout $i \in [[1, n]]$ distinct de a et b, regroupons les termes d'indices $\{i, a\}$ et $\{i, b\}$. Leur contribution au produit vaut $\frac{\tau(a) - \tau(i)}{a - i} \times \frac{\tau(b) - \tau(i)}{b - i} = \frac{b - i}{a - i} \times \frac{a - i}{b - i} = 1$.

— Pour finir, le terme d'indice $\{a, b\}$ vaut -1 car $\frac{\tau(b) - \tau(a)}{b - a} = \frac{a - b}{b - a} = -1$.

$$
\varepsilon (\tau) = -1
$$

- Pour l'unicité de la signature, soient $\eta$ et $\eta'$ deux morphismes de groupes de $S_n$ dans $\{\pm 1\}$ qui envoient toute transposition sur $-1$. Pour tout $\sigma \in S_n$, $\sigma = \tau_1 \ldots \tau_p$ pour certaines transpositions $\tau_1, \ldots, \tau_p$, donc $\eta(\sigma) = \eta(\tau_1) \ldots \eta(\tau_p) = (-1)^p = \eta'(\tau_1) \ldots \eta'(\tau_p) = \eta'(\tau_1 \ldots \tau_p) = \eta'(\sigma)$. Comme voulu, $\eta = \eta'$.

Théorème (Signature d'un cycle) Soit $p \in [[2, n]]$. La signature d'un $p$ -cycle de $S_n$ est $(-1)^{p-1}$.

**Théorème (Signature d'un cycle)** Soit $p\in[\![2,n]\!]$. La signature d'un $p$-cycle de $S_n$ est $(-1)^{p-1}$.

Démonstration Pour tous $x_1, \ldots, x_p \in [1, n]$ distincts: $(x_1 \ldots x_p) = (x_1 x_2)(x_2 x_3) \ldots (x_{p-1} x_p)$ et cette décomposition fait intervenir $p-1$ transpositions, donc $\varepsilon\big((x_1 \ldots x_p)\big) = (-1)^{p-1}$.

Exemple (153)(2461) est une permutation paire car $\varepsilon\big((153)(2461)\big)=\varepsilon\big((153)\big)\varepsilon\big((2461)\big)=(-1)^{3-1}(-1)^{4-1}=1.$

### 4 DÉTERMINANT D'UNE FAMILLE DE VECTEURS DANS UNE BASE

Nous avons quitté les formes n-linéaires sur une question à laquelle nous sommes maintenant en mesure de répondre.

Théorème (Effet d'une permutation sur une forme multilinéaire alternée) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $f$ une forme $n$ -linéaire alternée de $E^n$. Pour tous $x_1, \ldots, x_n \in E$ et $\sigma \in S_n: f(x_{\sigma(1)}, \ldots, x_{\sigma(n)}) = \varepsilon(\sigma)f(x_1, \ldots, x_n)$.

Démonstration Soient $x_{1},\ldots,x_{n}\in E$ et $\sigma\in S_{n}$. Si $\sigma$ est une transposition, le résultat est vrai par antisymétrie: $f(x_{\sigma(1)},\ldots,x_{\sigma(n)})=-f(x_{1},\ldots,x_{n})=\varepsilon(\sigma)f(x_{1},\ldots,x_{n})$. Dans le cas général, $\sigma=\tau_{1}\ldots\tau_{p}$ pour certaines transpositions $\tau_{1},\ldots,\tau_{p}$, donc:

## L6 p. 2, lignes 90-114
$$

### II | Généralisation de la notion de déterminant

### A – Déterminant d'une famille de vecteurs dans une base

E désignera dorénavant un K-espace vectoriel de dimension finie n, avec $n \in N^{*}$.

On rappelle que toute permutation $\sigma$ de $[1, n]$ peut s'écrire comme composée de transpositions. Cette décomposition n'est pas unique, mais la parité du nombre de transpositions est, quant à elle, invariante.

Exemple

$$
\left| \begin{array}{c c c c c} \left( \begin{array}{ccccc} 1 & 2 & 3 & 4 & 5 \\ 4 & 1 & 5 & 3 & 2 \end{array} \right) = ( \begin{array}{cc} 1 & 2 \end{array} ) ( \begin{array}{cc} 1 & 4 \end{array} ) ( \begin{array}{cc} 4 & 3 \end{array} ) ( \begin{array}{cc} 3 & 5 \end{array} ) = ( \begin{array}{cc} 1 & 2 \end{array} ) ( \begin{array}{cc} 1 & 2 \end{array} ) ( \begin{array}{cc} 4 & 3 \end{array} ) ( \begin{array}{cc} 3 & 1 \end{array} ) ( \begin{array}{cc} 2 & 5 \end{array} ) ( \begin{array}{cc} 3 & 2 \end{array} ) \end{array} \right.
$$

On appelle signature l'application $\varepsilon : \mathfrak{S}_n \to \{-1, 1\}$ définie par $\varepsilon(\sigma) = 1$ si le nombre de transpositions dans une décomposition de $\sigma$ est pair, $\varepsilon(\sigma) = -1$ sinon. La signature est un morphisme de groupes.

<!-- p. 3 -->
### Définition 5.5

Pour toute famille $\mathcal{F}$ de $n$ vecteurs de $E$ de matrice $A$ dans une base $\mathcal{B}$ de $E$, on appelle déterminant de $\mathcal{F}$ dans la base $\mathcal{B}$ le scalaire :

$$
\det_{\mathcal {B}} (\mathcal {F}) = \sum_{\sigma \in \mathfrak {S}_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i), i}

## L9 p. 2, lignes 34-288
Dans tout ce chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.

### I Groupe symétrique

### 1 Définition

Notation Soit $n \in N^{*}$. On note $S_{n}$ l'ensemble des permutations de l'ensemble $[1, n]$, c'est-à-dire l'ensemble des bijections de $[1, n]$ dans lui-même. Immédiatement, on a $S_{1} = \{Id\}$. Dans toute la suite, nous supposerons $n \geqslant 2$.

### Proposition 1

Muni de la composition des applications, $S_{n}$ est un groupe de cardinal $n!$, que l'on appelle groupe symétrique.

Si $n \geqslant 3$, le groupe $S_{n}$ n'est pas commutatif.

Démonstration. Cela a été démontré à la proposition 7 de la page 683

### Notations

1. Si $(\sigma, \tau) \in S_n^2$, la composée $\sigma \circ \tau$ est notée $\sigma \tau$ et appelée produit de $\sigma$ et $\tau$.

2. Lorsque $p \in Z$, on notera $\sigma^{p}$ l'itéré p-ième d'une permutation $\sigma$.

3. Une permutation $\sigma$ de $S_{n}$ pourra se noter de la manière suivante :

$$
\sigma = \left( \begin{array}{cccc} 1 & 2 & \dots & n \\ \sigma (1) & \sigma (2) & \dots & \sigma (n) \end{array} \right).
$$

<!-- p. 3 -->
### Définition 1

Étant donné un entier $p \geqslant 2$, ainsi que $a_1, \ldots, a_p$ des éléments de $[1, n]$ distincts deux à deux, l'application $\sigma$ définie sur $[1, n]$ par :

$$
\forall x \in [ [ 1, n ] ] \setminus \{a_{1}, \dots , a_{p} \} \quad \sigma (x) = x,
$$

$$
\forall i \in [ [ 1, p - 1 ] ] \quad \sigma (a_{i}) = a_{i + 1},
$$

$$
\sigma (a_{p}) = a_{1},
$$

est une permutation de $[1, n]$ que l'on note $(a_1 a_2 \cdots a_p)$.

Une telle permutation est appelée p-cycle ou cycle d'ordre p.

On appelle support du cycle $\sigma$ l'ensemble $\{a_1, \ldots, a_p\}$.

### Définition 2

Un 2-cycle $\tau$ de $S_{n}$ est appelée transposition. Il existe alors deux éléments distincts $i$ et $j$ de $[1,n]$ tels que :

$$
\tau (i) = j \quad , \quad \tau (j) = i \quad \text { et } \quad \forall x \not \in \{i, j \} \quad \tau (x) = x.
$$

### Remarques

- Une transposition $\tau$ vérifie $\tau^2 = \text{Id}$ ; on a donc $\tau^{-1} = \tau$ (c'est une involution).

- Par définition, Id n'est pas un cycle.

- Il y a plusieurs façons d'écrire le même $p$ -cycle. Par exemple, les cycles suivants sont identiques :

$$
(a_{1} a_{2} \dots a_{p}) (a_{2} a_{3} \dots a_{p} a_{1}) \dots (a_{p} a_{1} \dots a_{p - 1}).
$$

- Le support d'un cycle est l'ensemble des éléments $x \in [1, n]$ tels que $\sigma(x) \neq x$.

### Étude de $S_{2}$ et $S_{3}$

- On a $S_{2} = \{ \text{Id}, (1\ 2) \}$ et l'on remarque que le groupe $(S_{2}, \circ)$ est commutatif.

- Les 6 éléments de $S_{3}$ sont :

\* l'application Id ;

\* les trois transpositions $\tau_{1} = (23)$, $\tau_{2} = (13)$ et $\tau_{3} = (12)$ ;

\* les deux 3-cycles $\sigma_{1} = (1\ 2\ 3)$ et $\sigma_{2} = \sigma_{1}^{-1} = (3\ 2\ 1)$.

### 2 Décomposition d'une permutation

### Proposition 2

Deux cycles à supports disjoints commutent.

.Démonstration page 1003.

Principe de démonstration. Soit $c_1$ et $c_2$ des cycles à supports respectifs $A_1$ et $A_2$. On suppose que $A_1 \cap A_2 = \varnothing$. Soit $x \in [1, n]$. On montre que $(c_1 \circ c_2)(x) = (c_2 \circ c_1)(x)$ en distinguant les cas $x \notin A_1 \cup A_2$ et $x \in A_1 \cup A_2$.

<!-- p. 4 -->
### Chapitre 26. Déterminants

Remarque Soit $c_{1}, c_{2}, \ldots, c_{r}$ des cycles à supports disjoints deux à deux. Comme ces permutations commutent deux à deux, la permutation obtenue en composant tous ces cycles peut s'écrire $\prod_{i=1}^{n} c_{i}$.

$$
\prod_{i \in [ [ 1, r ] ]} c_{i}
$$

Proposition 3

Soit σ une permutation de [[1, n]]. On définit sur [[1, n]] la relation suivante :

$x \mathcal{R}_{\sigma} y \Longleftrightarrow \exists k \in \mathbb{Z} \quad y = \sigma^{k}(x).$

Cette relation  $R_{\sigma}$  est une relation d'équivalence sur [[1, n]]. Démonstration page 1003

```txt
Proposition 4
Soit σ une permutation de [[1, n]] et x ∈ [[1, n]].
Il existe un entier naturel non nul p tel que :
    x, σ(x), ..., σ^{p-1}(x) soient deux à deux distincts    et    σ^p(x) = x.
La classe d'équivalence de x pour la relation d'équivalence Rσ est alors l'ensemble {x, σ(x), ..., σ^{p-1}(x)}, appelé orbite de x .
Si σ(x) ≠ x, la restriction de σ à l'orbite de x est le cycle (x σ(x) ⋯ σ^{p-1}(x)).
Démonstration page 1003
```

### Principe de démonstration.

Montrer que le plus petit élément de l'ensemble $\{q\in\mathbb{N}^{*}:\sigma^{q}(x)=x\}$ convient.

Ex. 1.

Soit $\sigma = \left( \begin{array}{cccccccc}1 & 2 & 3 & 4 & 5 & 6 & 7 & 8\\ 7 & 2 & 8 & 5 & 1 & 3 & 4 & 6 \end{array} \right)$.

Pour la relation d'équivalence $\mathcal{R}_{\sigma}$, on $a$, en notant $cl(x)$ l'orbite de $x$ :

$$
c l (1) = \{1, 7, 4, 5 \} = c l (4) = c l (5) = c l (7);
$$

$$
c l (3) = \{3, 8, 6 \} = c l (6) = c l (8);
$$

$$
c l (2) = \{2 \}.
$$

Tout élément de [[1,8]] a la même image par $\sigma$ et par (1 7 4 5)(3 8 6) ; ces applications sont donc égales.

Les cycles apparaissant dans la décomposition de $\sigma$ ont pour support les orbites de $\sigma$ non réduites à un point.

<!-- p. 5 -->
L'exemple précédent est, en fait, une illustration du théorème suivant.

Théorème 5 (Décomposition en produit de cycles à supports disjoints) \_\_\_\_
Toute permutation de [[1, n]] autre que l'identité se décompose, de manière unique à l'ordre près des facteurs, en un produit de cycles à supports deux à deux disjoints.
Démonstration (non exigible) page 1004.

Point méthode Pour décomposer une permutation en produit de cycles à supports disjoints, on considère les orbites de $\sigma$ de cardinal au moins égal à 2 ; puis on construit les cycles associés. On sait alors que $\sigma$ est le produit des cycles ainsi construits.

Ex. 2. Pour décomposer en produit de cycles à supports disjoints la permutation :

$$
\sigma = \left( \begin{array}{cccccc} 1 & 2 & 3 & 4 & 5 & 6 \\ 2 & 6 & 4 & 5 & 3 & 1 \end{array} \right),
$$

on commence par expliciter les orbites non triviales :

$$
1 \stackrel {\sigma} {\longmapsto} 2 \stackrel {\sigma} {\longmapsto} 6 \stackrel {\sigma} {\longmapsto} 1 \qquad \text {puis} \qquad 3 \stackrel {\sigma} {\longmapsto} 4 \stackrel {\sigma} {\longmapsto} 5 \stackrel {\sigma} {\longmapsto} 1.
$$

On en déduit que $\sigma = (1\ 2\ 6)(3\ 4\ 5)$.

Pour terminer ce paragraphe, on démontre que toute permutation peut s'écrire comme produit de transpositions en utilisant le théorème de décomposition précédemment démontré.

**Lemme 6**

Soit $p \geqslant 2$ et $a_1, \ldots, a_p$ des éléments de $[1, n]$ distincts deux à deux. Alors :

$$
(a_{1} a_{2}) (a_{2} a_{3}) \dots (a_{p - 1} a_{p}) = (a_{1} a_{2} \dots a_{p}).
$$

.Démonstration page 1004.

### Proposition 7 (Décomposition en produit de transpositions)

Toute permutation de $[1, n]$ est un produit de transpositions.

(Démonstration page 1004)

Attention La décomposition en produit de transpositions n'est pas unique. Par exemple, $(1\ 2\ 3)=(1\ 3)(1\ 2)=(1\ 2)(2\ 3)$.

Point méthode Pour décomposer une permutation en produit de transpositions, on peut d'abord décomposer la permutation en produit de cycles, puis utiliser l'écriture d'un cycle sous forme de produit de transpositions du lemme 6.

<!-- p. 6 -->
### 3 Signature

**Théorème 8**

Il existe un unique morphisme de groupes $\varepsilon$ de $S_{n}$ dans $\{-1, + 1\}$ tel que :

$$
\varepsilon (\tau) = -1 \text { pour toute transposition } \tau .
$$

On appelle signature cette application.

.Démonstration (non exigible) page 1005.

### Çorollaire 9

Si $\sigma = \tau_{1} \cdots \tau_{p}$ est une décomposition en produit de transpositions de la permutation $\sigma$, alors $\varepsilon(\sigma) = (-1)^{p}$.

Remarque Pour une permutation $\sigma$, il n'y a pas unicité de la décomposition en produit de transpositions. En revanche, la parité du nombre de transpositions intervenant dans un tel produit est indépendante de la décomposition.

Ex. 3. La signature du p-cycle $(a_{1} a_{2} \cdots a_{p})$ est $(-1)^{p-1}$, car on peut écrire :

$$
(a_{1} a_{2} \dots a_{p}) = (a_{1} a_{2}) (a_{2} a_{3}) \dots (a_{p - 1} a_{p}).
$$

On en déduit alors, aisément, le corollaire qui suit.

Çorollaire 10

Soit $c_{1},\ldots,c_{p}$ des cycles de longueurs respectives $\ell_{1},\ldots,\ell_{p}$. Alors la permutation $\sigma=c_{1}\cdots c_{p}$ a pour signature:

$$
\varepsilon (\sigma) = (-1)^{\alpha} \quad \text { avec } \quad \alpha = \sum_{i = 1}^{p} (\ell_{i} - 1).
$$

Exo 26.3

Point méthode Pour déterminer la signature d'une permutation, il suffit donc de la décomposer en un produit de cycles.

### II Formes p-linéaires alternées

Dans cette partie, E désigne un K-espace vectoriel.

### 1 Formes 2-linéaires ou bilinéaires

**Définition 3**

## L9 p. 22, lignes 1186-1379
Remarque En pratique, à l'exception de ce cas des matrices $2 \times 2$, on utilise rarement la formule précédente pour inverser une matrice. La plupart du temps, il est préférable de résoudre un système linéaire. Néanmoins cette formule peut être utile pour résoudre des questions d'ordre théorique.

<!-- p. 23 -->
## Démonstrations

Proposition 2 Soit $c_1$ et $c_2$ des cycles à supports respectifs $A_1$ et $A_2$. On suppose que $A_1 \cap A_2 = \varnothing$. Soit $x \in [1, n]$.

Premier cas : $x \notin A_{1} \cup A_{2}$. Alors x est invariant par $c_{1}$ et $c_{2}$, donc aussi par la composée de ces deux permutations. Dans ce cas :

$$
(c_{1} \circ c_{2}) (x) = x = (c_{2} \circ c_{1}) (x).
$$

Deuxième cas : $x \in A_1 \cup A_2$. Alors $x$ est dans l'un de ces deux ensembles, mais pas dans l'autre. Supposons, par exemple, $x \in A_1$ et $x \notin A_2$.

Alors, $c_{2}(x) = x$ et $(c_{1} \circ c_{2})(x) = c_{1}(x)$.

Par ailleurs, $c_1(x) \neq x$, donc $(c_1 \circ c_1)(x) \neq c_1(x)$ par injectivité de $c_1$, ce qui implique que $c_1(x) \in A_1$ et donc $c_1(x) \notin A_2$. On a alors $(c_2 \circ c_1)(x) = c_1(x)$.

Dans ce cas :

$$
(c_{1} \circ c_{2}) (x) = c_{1} (x) = (c_{2} \circ c_{1}) (x).
$$

L'étude des deux cas précédents permet de conclure que $c_{1} \circ c_{2} = c_{2} \circ c_{1}$.

Proposition 3 La relation $\mathcal{R}_{\sigma}$ vérifie les propriétés suivantes :

Réflexivité. Pour tout $x \in [1, n]$, $x\mathcal{R}_{\sigma}x$ puisque $x = \sigma^{0}(x)$.

Symétrie. Soit $(x,y)\in\llbracket1,n\rrbracket^{2}$ tel que $xR_{\sigma}y$. Il existe $k\in Z$ tel que $y=\sigma^{k}(x)$ ; on a alors $x=\sigma^{-k}(y)$, donc $yR_{\sigma}x$.

Transitivité. Soit $(x,y,z)\in[[1,n]]^{3}$ tel que $xR_{\sigma}y$ et $yR_{\sigma}z$. Il existe k et $k'$ entiers relatifs tels que $y=\sigma^{k}(x)$ et $z=\sigma^{k'}(y)$ ; on a alors $z=\sigma^{k+k'}(x)$ ; par suite, $xR_{\sigma}z$.

Donc $R_{\sigma}$ est une relation d'équivalence.

Proposition 4 L'application IN $\longrightarrow$ $[1, n]$ est une application non injective puisque IN est
k $\longmapsto$ $\sigma^{k}(x)$

un ensemble infini. Par suite, il existe deux entiers distincts $k$ et $\ell$ tels que $\sigma^{k}(x) = \sigma^{\ell}(x)$. Quitte à échanger $k$ et $\ell$, on peut supposer que $k < \ell$. Dans ce cas, on a :

$$
\sigma^{\ell - k} (x) = x \quad \text { et } \quad \ell - k \in \mathbb {N}^{*}.
$$

L'ensemble $A = \{q \in \mathbb{N}^* : \sigma^q(x) = x\}$ est donc une partie non vide de $\mathbb{N}^*$ qui admet alors un plus petit élément que l'on notera $p$.

L'entier p vérifie alors les propriétés suivantes :

- comme $p \in A$, $\sigma^{p}(x) = x$ ;

- les éléments $x, \sigma(x), \ldots, \sigma^{p-1}(x)$ sont deux à deux distincts. En effet, si l'on avait des entiers $i$ et $j$ tels que $0 \leqslant i < j \leqslant p-1$ et $\sigma^i(x) = \sigma^j(x)$, alors $\sigma^{j-i}(x) = x$ et $0 < j - i < p$, ce qui contredirait la définition de $p$.

Les éléments de l'orbite de $x$ sont bien dans la classe d'équivalence de $x$ pour la relation $\mathcal{R}_{\sigma}$. Réciproquement, si $y$ appartient à la classe d'équivalence de $x$, il existe $k \in \mathbb{Z}$ tel que $y = \sigma^{k}(x)$. Appelons $r$ le reste de la division euclidienne de $k$ par $p$ et $q$ le quotient. Alors :

$$
y = \sigma^{p q + r} (x) = \sigma^{r} \big (\sigma^{p q} (x) \big) = \sigma^{r} (x) \quad \text { et } \quad r \in [ 0, p - 1 ].
$$

Donc, y est dans l'orbite de x.

L'orbite de $x$ est donc la classe d'équivalence de $x$ pour la relation $\mathcal{R}_{\sigma}$.

Enfin, si $\sigma(x) \neq x$, $\sigma \text{ et } (x \sigma(x) \cdots \sigma^{p-1}(x)) \text{ coïncident sur } \{x, \ldots, \sigma^{p-1}(x)\}$, en particulier puisque :

$$
\sigma (\sigma^{p - 1} (x)) = \sigma^{p} (x) = x.
$$

<!-- p. 24 -->
Théorème 5 Soit $\sigma$ une permutation de $[1, n]$ autre que l'identité.

Unicité Supposons qu'il existe des cycles $c_{1},\ldots,c_{r}$ à supports deux à deux disjoints tels que $\sigma=\prod_{i\in[[1,r]]}c_{i}$.

- Soit $j \in [[1, r]]$. Notons $A_j$ le support de $c_j$ et posons $x \in A_j$. On a alors $c_i(x) = x$ si $i \neq j$ donc $\sigma(x) = \left( \prod_{i \in [[1, r]]} c_i \right)(x) = c_j \left( \left( \prod_{i \in [[1, r]] \setminus \{j\}} c_i \right)(x) \right) = c_j(x)$, ce qui démontre que $A_{j}$ est stable par $\sigma$, que $\sigma|_{A_{j}} = c_{j}|_{A_{i}}$ et que $A_{j}$ est une orbite non triviale.

- Maintenant, soit $x \in [1, n]$ dont on note $\omega(x)$ l'orbite. Si $x$ est un point fixe de $\sigma$, alors $\omega(x) = \{x\}$. Sinon, il existe un unique $j \in [1, r]$ tel que $c_j(x) \neq x$. Alors $x \in A_j$ et comme précédemment, $\omega(x) = A_j$.

- On conclut que $r$ est précisément le nombre d'orbites non réduites à un point et que, à l'ordre près, $c_1, \ldots, c_r$ sont les cycles induits par les restrictions de $\sigma$ à ses orbites non triviales.

Existence Considérons les orbites de $\sigma$ de cardinal au moins 2 (il y en a au moins une puisque $\sigma \neq \mathrm{Id}$ ). Notons $r$ le nombre de ces orbites. D'après la proposition 4 de la page 984, les restrictions de $\sigma$ à chacune des orbites sont $r$ cycles $(c_i)_{1 \leqslant i \leqslant r}$ dont les supports sont des orbites de $\sigma$. Par définition des orbites (classes d'équivalence de la relation $\mathcal{R}_{\sigma}$ ), les supports de ces cycles sont deux à deux disjoints. Notons $\sigma' = \prod_{i=1}^{r} c_i$.

$$
\sigma^{\prime} = \prod_{i \in [ [ 1, r ] ]} c_{i}
$$

- Soit $x \in [[1, n]]$ invariant par $\sigma$. Alors l'orbite de $x$ étant réduite à $\{x\}$, l'élément $x$ n'appartient à aucun support des cycles définis ci-dessus et donc, $x$ est invariant par $\sigma'$. On a alors $\sigma(x) = x = \sigma'(x)$.

- Soit $x \in [1, n]$ non invariant par $\sigma$. Alors $x$ appartient au support d'un (et un seul) cycle $c_j$. On obtient alors :

$$
\sigma^{\prime} (x) = c_{j} \left(\left(\prod_{i \in [ [ 1, r ] ] \setminus \{j \}} c_{i}\right) (x)\right) = c_{j} (x) = \sigma (x).
$$

On en déduit que $\sigma = \sigma'$.

Lemme 6 Posons $\sigma=(a_{1}\ a_{2}\cdots,a_{p})$ et $\sigma_{1}=(a_{1}\ a_{2})(a_{2}\ a_{3})\cdots(a_{p-1}\ a_{p})$.

Les éléments de $\left[\left[1,n\right]\setminus\left\{a_{1},a_{2},\cdots,a_{p}\right\}\right.$ sont fixes par ces deux permutations.

Soit $j \in [1, p]$. Cherchons l'image par $\sigma_1$ de $a_j$. On obtient :

- si $j \neq p$, alors $\sigma_{1}(a_{j}) = \left( \prod_{i=1}^{j} (a_{i} a_{i+1}) \right) (a_{j}) = a_{j+1} = \sigma(a_{j})$ ;

- si $j = p$, alors on montre par récurrence (descendante) sur $k \in [1, p - 1]$ que :

$$
\sigma_{1} (a_{p}) = \left(\prod_{i = 1}^{k} (a_{i} a_{i + 1})\right) (a_{k + 1}) = a_{1} = \sigma (a_{p}).
$$

On a donc bien prouvé que $\forall x\in[1,n]\quad\sigma_{1}(x)=\sigma(x)$. Les deux applications sont en fait égales.

Proposition 7 Soit $\sigma \in S_n$.

- Si $\sigma = Id$, alors $\mathrm{Id} = (1\ 2)(1\ 2)$.

- Si $\sigma$ est un cycle de longueur $p$, alors, en reprenant les calculs faits dans le lemme 6 de la page 985, on obtient que $\sigma = (a_1 a_2 \cdots a_p)$ se décompose en :

$$
\sigma = (a_{1} a_{2}) (a_{2} a_{3}) \dots (a_{p - 1} a_{p}).
$$

Donc, $\sigma$ est bien un produit de transpositions.

<!-- p. 25 -->
- Dans le cas général, le théorème 5 de la page 985 montre qu'il existe une décomposition de $\sigma$ en produit de cycles. D'après le point précédent, chaque cycle s'écrit alors comme un produit de transpositions et finalement on obtient l'écriture de la permutation $\sigma$ sous forme d'un produit de transpositions.

Théorème 8 La démonstration utilise l'exercice 26.4 de la page 1012.

Unicité Supposons qu'il existe une application ε vérifiant les propriétés du théorème.

Soit $\sigma\in S_{n}$. La permutation $\sigma$ se décompose en produit de transpositions sous la forme :

$$
\sigma = \tau_{1} \cdot \cdot \cdot \tau_{r}.
$$

Cela donne $\varepsilon(\sigma)=\varepsilon(\tau_{1})\cdots\varepsilon(\tau_{r})=(-1)^{r}$ et prouve l'unicité.

Existence Soit $\sigma$ une permutation. Notons $nb(\sigma)$ le nombre d'orbites de $\sigma$.

En posant $\varepsilon(\sigma) = (-1)^{n - nb(\sigma)}$, on définit une application $\varepsilon$ de $S_{n}$ dans $\{-1, + 1\}$.

- Toute transposition $\tau$ admet $n - 1$ orbites. Donc, $\varepsilon(\tau) = (-1)^{n - nb(\tau)} = -1$.

- Soit $\tau = (a b)$ une transposition et $\sigma$ une permutation de $S_{n}$ dont la décomposition en produit de cycles à supports disjoints est $\sigma = \prod_{i\in [1,x]}c_{i}$.

Remarquons qu'alors $nb(\sigma) = r + k$, où k est le nombre de points fixes de $\sigma$.

\* Si $a$ et $b$ sont fixes par $\sigma$, alors $\tau\sigma$ est une décomposition en produit de cycles à supports disjoints; il y a donc un cycle de plus dans la décomposition en produits de cycles à supports disjoints de $\tau\sigma$ que dans celle de $\sigma$, mais $\tau\sigma$ a une orbite de moins que $\sigma$ puisque $a$ et $b$ ne sont plus des points fixes de $\tau\sigma$. On a alors :

$$
\varepsilon (\tau \sigma) = -\varepsilon (\sigma).
$$

\* Si $b$ est fixe par $\sigma$, mais pas $a$, alors quitte à permuter l'ordre des cycles apparaissant dans la décomposition de $\sigma$, on peut supposer que $a$ appartient au support de $c_{1}$ (et uniquement à celui-ci). Alors $(a b)c_{1}$ est un cycle d'après l'exercice 26.4 de la page 1012; le nombre de cycles intervenant dans la décomposition de $\tau\sigma$ et de $\sigma$ est le même, mais on perd un point fixe. Donc, $nb(\tau\sigma) = nb(\sigma) - 1$. On a alors $\varepsilon(\tau\sigma) = -\varepsilon(\sigma)$.

\* Si ni a ni b ne sont des points fixes de σ, on est amené à distinguer deux cas.

$\star$ Si $a$ et $b$ appartiennent au support du même cycle, alors, d'après l'exercice 26.4 de la page 1012, $nb(\tau \sigma) = nb(\sigma) + 1$. On a alors $\varepsilon (\tau \sigma) = -\varepsilon (\sigma)$.

$\star$ Si $a$ et $b$ appartiennent aux supports de deux cycles différents, et quitte à réordonner les cycles dans le produit, on peut supposer que $c_{1} = (a x_{1} \cdots x_{p})$ et $c_{2} = (b y_{1} \cdots y_{q})$. Alors, on obtient :

$$
\begin{array}{c} (a b) (a x_{1} \dots x_{p}) (b y_{1} \dots y_{q}) = (a x_{1} \dots x_{p} b) (b y_{1} \dots y_{q}) \\ = (a x_{1} \dots x_{p} b y_{1} \dots y_{q}). \end{array}
$$

La décomposition en produit de cycles de $\tau\sigma$ comporte donc un cycle de moins que celle de $\sigma$, le nombre de points fixes est le même.

On a alors $\varepsilon(\tau\sigma) = -\varepsilon(\sigma)$.

Dans tous les cas de figure, $\varepsilon(\tau\sigma) = -\varepsilon(\sigma) = \varepsilon(\tau)\varepsilon(\sigma)$.

- Soit $\sigma$ et $\sigma'$ des permutations de $S_{n}$. En décomposant $\sigma'$ en produit de transpositions, on montre alors, de proche en proche, que :

$$
\varepsilon (\sigma^{\prime} \sigma) = \varepsilon (\tau_{1} \tau_{2} \dots \tau_{p} \sigma) = -\varepsilon (\tau_{2} \dots \tau_{p} \sigma) = \dots = (-1)^{p} \varepsilon (\sigma)
$$

où $\tau_{1}\tau_{2}\cdots\tau_{p}$ est une décomposition de $\sigma'$ en produit de transpositions.

Donc, $\varepsilon(\sigma' \sigma) = \varepsilon(\sigma') \varepsilon(\sigma)$. L'application $\varepsilon$ vérifie donc les conditions du théorème.

<!-- p. 26 -->
Proposition 11 Vérifions cette formule par récurrence sur p.

- Soit $f$ une forme 1-linéaire sur $E$, c'est-à-dire une forme linéaire sur $E$.

Si $u_{1} = \sum_{i=1}^{n} a_{i,1} e_{i}$, on a $f(u_{1}) = \sum_{i=1}^{n} a_{i,1} f(e_{i})$, ce qui démontre la relation pour $p = 1$.
