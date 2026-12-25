# Dossier de la partie IV

## Plan

I. Divisibilité et division euclidienne
II. PGCD et théorème de Bézout
III. Lemme de Gauss, PPCM et équations
IV. Nombres premiers
  A. Définition et propriétés
    1. Définition et exemples
    2. Nombres premiers et divisibilité
    3. Diviseurs premiers et infinité
    4. Reconnaître les nombres premiers
  B. Décomposition en facteurs premiers
    1. Théorème de décomposition
    2. Autres écritures
  C. Valuation p-adique
    1. Définition et lien avec la décomposition
    2. Propriétés
  D. Applications de la décomposition
    1. Diviseurs d'un entier
    2. Calcul du PGCD et du PPCM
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
| II, III, IV | quotients de a et b par leur PGCD | a', b' | |
| III, IV, V | PPCM de a et b | a ∨ b | ppcm(a, b) |
| III, IV | valeur du PPCM | m | μ |
| IV | ensemble des nombres premiers | 𝒫 | P |
| IV, V | nombre premier | p | |
| IV | facteurs premiers et exposants | p_1, …, p_s ; α_1, …, α_s ; β_1, …, β_s | |
| IV | seconde décomposition | q_1, …, q_t ; β_1, …, β_t | |
| IV | diviseur de n et ses exposants | e ; δ_1, …, δ_s | d |
| IV | valuation p-adique de n | v_p(n) | |
| IV | cofacteur premier avec p | w, w' | q, r (L3) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | toutes | R2, R12 | Deux conventions, aucune erreur : 𝒟(a) = diviseurs dans ℕ (L1 p.2) ou dans ℤ (L3 p.2) ; programme : diviseurs dans ℕ, sans notation. Retenu : 𝒟(a) = diviseurs dans ℤ ; écrire « diviseurs positifs » ou 𝒟(a) ∩ ℕ pour les listes et les dénombrements. Le PGCD et l'égalité 𝒟(a) ∩ 𝒟(b) = 𝒟(a ∧ b) ne dépendent pas du choix. |
| D1 | IV | R128, R137, R138 | Programme PTSI p.8 : la démonstration de l'existence et de l'unicité de la décomposition est hors programme ; le théorème et son application au PGCD et au PPCM sont au programme. |
| D2 | toutes | - | La source L2 ne porte que sur les polynômes et les fractions rationnelles : entièrement écartée à la demande de l'utilisatrice, aucune notion ni comparaison avec les polynômes. |
| D4 | II, IV | R35, R124 | Deux énoncés portent le nom « lemme d'Euclide » : le réserver à R124 (nombre premier divisant un produit) ; nommer R35 « lemme de l'algorithme d'Euclide ». |
| D5 | III, IV | R108, R160 | Le produit du PGCD et du PPCM est prouvé en III (deux preuves) ; la partie IV en donne une troisième par les exposants, avec un renvoi. |
| D6 | toutes | - | Supprimer les renvois aux pages et aux numéros des livres sources (« page 644 », « théorème 6 », « section 2.3 ») : renvoyer à l'énoncé du cours. |
| N2 | IV | R157, R158, R159, R148, R153 | Changement de lettres : un diviseur de n se note e, avec les exposants δ_i, car d est le PGCD ; le cofacteur premier avec p se note w, car q et r sont le quotient et le reste ; le nombre de facteurs premiers se note s. |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l1-414 | tous les entiers sont des entiers naturels ; 𝒟(a) y désigne les diviseurs dans ℕ |
| L3:l27-993 | les entiers sont relatifs sauf mention contraire ; 𝒟(a) désigne les diviseurs dans ℤ |
| L3:l744-862 | p est un nombre premier et les entiers étudiés sont des entiers naturels non nuls |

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

ERREUR | R134 | - | L4 p.7 | listes du crible collées, symboles entourés mal lus, 2 non entouré et 24, 25 absents de la dernière liste | nombres de 2 à 25 ; restent 2, 3, 5, 7, 11, 13, 17, 19, 23 | texte de L4 p.7
ERREUR | R149 | - | L3 p.15 | q produit des p_j^{α_j} pour j ≠ i, premier avec p | premier avec p_i | lemme 26, L3 p.15
ERREUR | R157 | - | L3 p.16 | les diviseurs d de a s'écrivent | les diviseurs positifs de n s'écrivent | L1 p.6

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R116 | nombre premier | définition | L1:l170-174,L3:l612-616,L4:l396-398 | IV.A.1 | mixte |
| R117 | exemples de nombres premiers : 2, 3, 5, 7, 11, 65537, 314159, 2718281 | exemple | L1:l176-178,L3:l618-620,L4:l400 | IV.A.1 | mixte |
| R118 | 4, 6 et 8 ne sont pas premiers | exemple | L4:l400 | IV.A.1 | garder L4 |
| R119 | ensemble 𝒫 des nombres premiers | définition | L1:l180,L3:l622 | IV.A.1 | garder L3 |
| R120 | n ≥ 2 est non premier si et seulement si n = ab avec a et b entre 2 et n - 1 | méthode | L1:l182-186,L3:l649-655 | IV.A.1 | garder L3 |
| R121 | un nombre premier est premier avec tout entier qu'il ne divise pas | proposition + preuve | L3:l625-635 | IV.A.2 | garder L3 |
| R122 | deux nombres premiers distincts sont premiers entre eux | exemple | L3:l637 | IV.A.2 | garder L3 |
| R123 | un nombre premier divise un produit si et seulement s'il divise l'un des facteurs | corollaire + preuve | L3:l639-645 | IV.A.2 | garder L3 |
| R124 | lemme d'Euclide : si p premier divise ab, alors p divise a ou b | proposition + preuve | L4:l459-463 | IV.A.2 | garder L4 |
| R125 | 6 divise 4 × 3 sans diviser 4 ni 3 | exemple | L3:l647 | IV.A.2 | garder L3 |
| R126 | la racine carrée d'un nombre premier est irrationnelle | exemple | L4:l465-469 | IV.A.2 | garder L4 avec sa preuve |
| R127 | prouver que des entiers sont premiers entre eux : aucun diviseur premier commun | méthode | L3:l679 | IV.A.2 | garder L3 |
| R128 | tout entier n ≥ 2 est un produit de nombres premiers | proposition + preuve | L1:l188-194,l357-365,L3:l657-663,l1254-1260 | IV.A.3 | démonstration HP PT/PTSI ; garder L3 (preuves identiques) |
| R129 | tout entier n ≥ 2 admet un diviseur premier | corollaire | L1:l196,L3:l667 | IV.A.3 | garder L3 |
| R130 | tout entier n ≥ 2 admet un diviseur premier : le plus petit diviseur supérieur ou égal à 2 | preuve | L4:l402-414 | IV.A.3 | autre preuve de R129, sans la décomposition |
| R131 | l'ensemble des nombres premiers est infini | proposition + preuve | L1:l198-204,l367-369,L3:l669-675,l1263-1265 | IV.A.3 | garder L3 (preuves identiques) |
| R132 | infinité des nombres premiers par l'absurde (produit des premiers plus 1) | preuve | L4:l416-420 | IV.A.3 | autre preuve de R131 |
| R133 | crible d'Ératosthène | méthode | L3:l682-694 | IV.A.4 | garder L3 |
| R134 | crible d'Ératosthène de 2 à 25 | exemple | L4:l422-452 | IV.A.4 | garder L4 ; tableaux abîmés par la conversion (voir ERREUR), refaire chaque étape |
| R135 | un entier n non premier a un facteur inférieur ou égal à la racine carrée de n : test de primalité | remarque | L4:l455-457 | IV.A.4 | garder L4 avec sa preuve |
| R136 | 89 est premier | exemple | L4:l457 | IV.A.4 | garder L4 |
| R137 | décomposition en facteurs premiers : existence et unicité | théorème + preuve | L1:l206-224,L3:l696-714,l1267-1291,L4:l473-481 | IV.B.1 | démonstration HP PT/PTSI ; garder L3 |
| R138 | décomposition en facteurs premiers : récurrence sur n, puis sur la somme des exposants | preuve | L4:l473-481,l489-515 | IV.B.1 | autre preuve de R137 ; démonstration HP PT/PTSI |
| R139 | facteurs premiers d'un entier | définition | L1:l226,L3:l716 | IV.B.1 | garder L3 |
| R140 | décompositions de 24 et de 36 | exemple | L4:l483 | IV.B.1 | garder L4 |
| R141 | pourquoi 1 n'est pas un nombre premier | remarque | L4:l485-487 | IV.B.1 | garder L4 |
| R142 | décomposition avec des exposants nuls | remarque | L1:l229-237,L3:l720-728 | IV.B.2 | garder L3 |
| R143 | écriture de 1 | remarque | L1:l239,L3:l730 | IV.B.2 | garder L3 |
| R144 | décomposer deux entiers avec les mêmes nombres premiers | remarque | L1:l241-247,L3:l732-738 | IV.B.2 | garder L3 |
| R145 | décomposition de 7007 | exemple | L1:l249-251,L3:l740-742 | IV.B.2 | garder L3 |
| R146 | justification de l'existence de la valuation p-adique | remarque | L3:l745 | IV.C.1 | garder L3 |
| R147 | valuation p-adique | définition | L3:l747-751 | IV.C.1 | garder L3 |
| R148 | caractérisation : n = p^k w avec w premier avec p | lemme + preuve | L3:l753-759 | IV.C.1 | garder L3 |
| R149 | les exposants de la décomposition sont les valuations | propriété + preuve | L3:l761-773 | IV.C.1 | garder L3 ; indice à corriger (voir ERREUR) |
| R150 | écriture de n comme produit sur tous les nombres premiers | remarque | L3:l775 | IV.C.1 | garder L3 |
| R151 | valuations de 7007 | exemple | L3:l777 | IV.C.1 | garder L3 |
| R152 | valuations de 1 | exemple | L3:l781 | IV.C.1 | garder L3 |
| R153 | valuation d'un produit | proposition + preuve | L3:l783-795,l1293 | IV.C.2 | garder L3 |
| R154 | b divise a si et seulement si toutes les valuations de b sont inférieures ou égales à celles de a | proposition + preuve | L3:l800-804,l1295-1307 | IV.C.2 | garder L3 |
| R155 | valuations du PGCD et du PPCM | proposition + preuve | L3:l800-802,l806-808,l1309-1319 | IV.C.2 | garder L3 ; une inclusion illisible dans la preuve (voir ILLISIBLE) |
| R156 | divisibilité lue sur les exposants | corollaire | L3:l810-818 | IV.D.1 | garder L3 |
| R157 | forme des diviseurs d'un entier décomposé | proposition + preuve | L1:l253-271,l372-398,L3:l824-834 | IV.D.1 | garder L1 (théorème prouvé), lettres selon N2 |
| R158 | nombre de diviseurs positifs | propriété + preuve | L1:l275-283,L3:l836-842 | IV.D.1 | mixte, préciser diviseurs positifs |
| R159 | PGCD et PPCM à partir des décompositions | proposition + preuve | L1:l285-299,l400-414,L3:l810-816,l820 | IV.D.2 | garder L1 (preuve directe sans valuations) ; L3 le déduit de R155 |
| R160 | produit du PGCD et du PPCM par les exposants | preuve | L3:l844-854 | IV.D.2 | autre preuve de R108 |
| R161 | deux méthodes pour un PGCD : algorithme d'Euclide ou facteurs premiers | méthode | L1:l302-304,L3:l858-860 | IV.D.2 | garder L3 |
| R162 | PGCD de 201387 et 3000 | exemple | L1:l306,L3:l862 | IV.D.2 | garder L3 |
| R163 | PGCD et PPCM de 504 et 300 | exemple | L4:l520-542 | IV.D.2 | garder L4 |

# Extraits des sources

## L1 p. 4, lignes 162-314
782 \wedge 2 2 1 = 221 \wedge 1 1 9 = 119 \wedge 1 0 2 = 102 \wedge 1 7 = 17 \wedge 0 = 17.
$$

<!-- p. 5 -->
### III Nombres premiers

### 1 Définition

Définition 4

On appelle nombre premier tout entier naturel différent de 1 n'admettant pour diviseurs que 1 et lui-même.

Ex. 5.

Les entiers 2, 3, 5, 7, 11, ..., 65 537, ..., 314 159, ..., 2 718 281, ... sont premiers.

Notation L'ensemble des nombres premiers est noté P.

Point méthode Un entier $n \geqslant 2$ est non premier si, et seulement si :

$$
\exists (a, b) \in [ [ 2, n - 1 ] ]^{2} \quad n = a b.
$$

Proposition 4

Tout entier naturel $n \geqslant 2$ est un produit de nombres premiers.

-Démonstration page 658.

Principe de démonstration. Par récurrence forte, en utilisant le point méthode ci-dessus.

Conséquence Tout entier naturel $n \geqslant 2$ admet un diviseur premier.

Proposition 5

L'ensemble des nombres premiers est infini.

Principe de démonstration. Pour $n \in \mathbb{N}$, considérer un diviseur premier de $n! + 1$.

### 2 Décomposition en produit de facteurs premiers

Dans la proposition 4, il a été établi que tout entier naturel $n \geqslant 2$ est un produit de nombres premiers :

$$
n = q_{1} \dots q_{k}.
$$

Le résultat qui suit, dont la démonstration est hors-programme, donne l'unicité d'une telle décomposition en produit de facteurs premiers, appelée plus simplement décomposition en facteurs premiers.

### Théorème 6

Soit n un entier naturel supérieur ou égal à 2. Il existe un entier naturel r non nul ainsi que des nombres premiers $p_{1} < \cdots < p_{r}$ et des entiers naturels $\alpha_{1}, \ldots, \alpha_{r}$ non nuls tels que :

$$
n = p_{1}^{\alpha_{1}} \dots p_{r}^{\alpha_{r}}
$$

et cette décomposition est unique.

Les nombres premiers $p_{1},\ldots,p_{r}$ sont appelés les facteurs premiers de n.

<!-- p. 6 -->
### Autres écritures

- Si $\{p_1, \ldots, p_r\}$ est un ensemble de nombres premiers contenant tous les facteurs premiers de $n$, on peut aussi écrire :

$$
n = p_{1}^{\alpha_{1}} \cdot \cdot \cdot p_{r}^{\alpha_{r}},
$$

en prenant $\alpha_{i}=0$ si $p_{i}$ n'est pas un diviseur de $n$.

- Avec cette convention, 1 peut s'écrire sous cette forme en prenant tous les $\alpha_{i}$ nuls.

- Étant donné deux entiers naturels $a$ et $b$ non nuls, on peut écrire :

$$
a = p_{1}^{\alpha_{1}} \cdot \cdot \cdot p_{r}^{\alpha_{r}} \qquad \mathrm{et} \qquad b = p_{1}^{\beta_{1}} \cdot \cdot \cdot p_{r}^{\beta_{r}},
$$

en utilisant les mêmes nombres premiers. Il suffit pour cela de prendre tous les facteurs premiers du produit ab.

$$
\text { Ex. 6. On a } 7 0 0 7 = 7 \times 7 \times 1 1 \times 1 3 = 7^{2} \times 1 1^{1} \times 1 3^{1}.
$$

Le théorème suivant caractérise les diviseurs d'un entier naturel non nul dont on connaît la décomposition en facteurs premiers.

Proposition 7

Soit $n \in \mathbb{N}^*$ dont la décomposition en facteurs premiers est :

$$
n = p_{1}^{\alpha_{1}} \dots p_{k}^{\alpha_{k}}.
$$

Alors, les diviseurs de n sont les entiers d qui s'écrivent :

$$
d = p_{1}^{\delta_{1}} \dots p_{k}^{\delta_{k}} \qquad \mathrm{avec} \qquad \forall i \in [ [ 1, k ] ] \quad 0 \leqslant \delta_{i} \leqslant \alpha_{i}.
$$

.Démonstration page 659.

Principe de démonstration. Exploiter la remarque précédente et le théorème d'unicité de la décomposition en facteurs premiers.

### Remarque

Un diviseur $d$ est donc déterminé par le $k$ -uplet $(\delta_1, \ldots, \delta_k)$ appartenant à :

$$
E = [ [ 0, \alpha_{1} ] ] \times \dots \times [ [ 0, \alpha_{k} ] ]
$$

et donc, le nombre de diviseurs de n est card $E = \prod_{i=1}^{k} (1 + \alpha_{i})$.

Proposition 8

Soit deux entiers naturels non nuls :

$$
a = p_{1}^{\alpha_{1}} \dots p_{k}^{\alpha_{k}} \qquad \text {et} \qquad b = p_{1}^{\beta_{1}} \dots p_{k}^{\beta_{k}},
$$

où $p_{1},\ldots,p_{k}$ sont des nombres premiers distincts. Alors on a :

$$
a \wedge b = \prod_{i = 1}^{k} p_{i}^{\min (\alpha_{i}, \beta_{i})} \qquad \text {et} \qquad a \vee b = \prod_{i = 1}^{k} p_{i}^{\max (\alpha_{i}, \beta_{i})}.
$$

.Démonstration page 659.

<!-- p. 7 -->
Point méthode Pour déterminer le PGCD de deux entiers, nous disposons donc de deux méthodes : l'algorithme d'Euclide, et la décomposition en facteurs premiers.

On peut utiliser la deuxième, même si seul l'un des deux nombres a une décomposition simple.

Ex. 7. Calculons le PGCD de $a = 201387$ et $b = 3000$. La décomposition de $b$ en facteurs premiers est immédiate: $3000 = 2^{3} \times 3 \times 5^{3}$. Le PGCD recherché est donc de la forme $2^{\alpha} \times 3^{\beta} \times 5^{\gamma}$, avec $\alpha \leqslant 3$, $\beta \leqslant 1$ et $\gamma \leqslant 3$. Comme ni 2 ni 5 ne divisent $a$ mais que 3 le divise (la somme des chiffres est un multiple de 3), on en déduit $a \wedge b = 3$.

<!-- p. 8 -->
## Démonstrations

Théorème 1 Soit $A = \{n \in \mathbb{N} : bn \leqslant a\}$.

## L1 p. 8, lignes 349-414
On a donc l'équivalence $b \mid a \Longleftrightarrow r = 0$.

Lemme 3 L'entier b est non nul donc $a \wedge b = \max \left( \mathcal{D}(a) \cap \mathcal{D}(b) \right)$ et $b \wedge r = \max \left( \mathcal{D}(b) \cap \mathcal{D}(r) \right)$ existent.

La relation $a = bq + r$ montre que tout diviseur commun à b et r est un diviseur de a (et de b) donc $\mathcal{D}(b) \cap \mathcal{D}(r) \subset \mathcal{D}(a) \cap \mathcal{D}(b)$.

L'inclusion réciproque provient de même de la relation $r = a - bq$.

Proposition 4 Pour tout $n \geqslant 2$, on note $\mathcal{H}_{n}$ la propriété « $n$ est un produit de nombres premiers».

Initialisation $H_{2}$ est vérifiée car 2 est un nombre premier.

Hérédité Soit $n \geqslant 3$ tel que $H_{k}$ soit vérifiée pour tout $k \in [2, n - 1]$.

Si n est un nombre premier, comme pour l'initialisation, il n'y a rien à faire.

Sinon, il existe $(a,b)\in\left[2,n-1\right]^{2}$ tel que n=ab. Par hypothèse de récurrence forte, a et b sont des produits de nombres premiers donc n l'est aussi.

Proposition 5 Si n est un entier naturel, l'entier $N = n! + 1$ admet un diviseur premier p (éventuellement lui-même). Si $p \leqslant n$, alors p divise N et n! et donc leur différence 1, ce qui est impossible. Donc p > n.

On a montré que, pour tout entier n, il existe un nombre premier p strictement supérieur à n, ce qui prouve que l'ensemble des nombres premiers est non majoré, donc infini.

<!-- p. 9 -->
### Proposition 7

- Les entiers de la forme :

$$
d = p_{1}^{\delta_{1}} \dots p_{k}^{\delta_{k}} \quad \text { avec } \quad \forall i \in [ [ 1, k ] ] \quad 0 \leqslant \delta_{i} \leqslant \alpha_{i}.
$$

sont évidemment des diviseurs de n.

- Soit $d$ un diviseur de $n$ et $c \in \mathbb{N}^*$ tel que $n = dc$.

Les décompositions en facteurs premiers de n, d et c peuvent s'écrire (cf. page 656) :

$$
n = p_{1}^{\alpha_{1}} \dots p_{j}^{\alpha_{j}}, \quad d = p_{1}^{\delta_{1}} \dots p_{j}^{\delta_{j}} \quad \mathsf {e t} \quad c = p_{1}^{\gamma_{1}} \dots p_{j}^{\gamma_{j}}
$$

avec $j \geqslant k$, $p_{k+1}, \ldots, p_j$ des nombres premiers distincts (et aussi distincts de $p_1, \ldots, p_k$ ) et $\alpha_{k+1}, \ldots, \alpha_j, \delta_1, \ldots, \delta_j, \gamma_1, \ldots, \gamma_j$ des entiers naturels.

De l'égalité $n = dc$ et par unicité de la décomposition en facteurs premiers, on a :

\* pour tout $i \in [[1, k]]$, $\alpha_i = \delta_i + \gamma_i$ et en particulier, $\delta_i \in [[0, \alpha_i]]$ ;

\* pour tout $i \in [[k+1, j]]$, $\delta_i + \gamma_i = \alpha_i = 0$ puis, par positivité, $\forall i \in [[k+1, j]]$ $\delta_i = \gamma_i = 0$.

On en déduit que $d = p_{1}^{\delta_{1}} \cdots p_{k}^{\delta_{k}}$, ce qui conclut.

Proposition 8 Posons $d = \prod_{i=1}^{k} p_i^{\min(\alpha_i, \beta_i)}$ et $d'$ un diviseur positif commun à $a$ et à $b$.

D'après la proposition 7 de la page 656, il existe :

$$
(\delta_{1}, \dots , \delta_{k}) \in [ [ 0, \min (\alpha_{1}, \beta_{1}) ] ] \times \dots \times [ [ 0, \min (\alpha_{k}, \beta_{k}) ] ]
$$

tel que $d' = p_{1}^{\delta_{1}} \cdots p_{k}^{\delta_{k}}$.

On a alors directement $d' \leqslant d$.

Par ailleurs, d est évidemment un diviseur commun à a et b, ce qui conclut.

On démontre de même que $\mu = \prod_{i=1}^{k} p_i^{\max(\alpha_i, \beta_i)}$ est le PPCM de $a$ et $b$.

## L3 p. 12, lignes 604-870
Exo 17.3

2. Plus généralement, on a $(a \vee b)(a \wedge b) = ab$.

.Démonstration page 662.

### III Nombres premiers

### 1 Définition

Définition 8

On appelle nombre premier tout entier naturel différent de 1 n'admettant pour diviseurs positifs que 1 et lui-même.

Ex. 7.

Les entiers 2, 3, 5, 7, 11, ..., 65 537, ..., 314 159, ..., 2 718 281, ... sont premiers.

Notation L'ensemble des nombres premiers est noté P.

<!-- p. 13 -->
### 2 Propriétés

Proposition 21

Si $p \in \mathcal{P}$, alors $p$ est premier avec tous les entiers qu'il ne divise pas. En particulier :

$$
\forall k \in [ [ 1, p - 1 ] ] \quad k \land p = 1.
$$

Démonstration. Soit k un entier non multiple de p. Considérons d un diviseur positif commun à k et p et montrons que d = 1. Un tel entier d est un diviseur positif de p donc vaut 1 ou p (car p est premier). Si d était égal à p, alors k serait multiple de p, ce qui est impossible, donc d = 1.

Ex. 8. Deux nombres premiers distincts sont premiers entre eux puisqu'aucun des deux ne divise l'autre.

Corollaire 22

Un nombre premier divise un produit si, et seulement s'il divise l'un de ses facteurs.

Démonstration. S'il ne divise aucun des facteurs, il est premier avec chacun d'entre eux et donc avec leur produit, ce qui, d'après la proposition 21, prouve qu'il ne divise pas ce produit.

La réciproque est évidente.

Ex. 9. Le résultat est faux sans l'hypothèse « premier ». Par exemple, 6 divise 4 × 3 mais ne divise ni 4 ni 3.

Point méthode Un entier p est premier si $p \geqslant 2$ et si :

$$
\forall (a, b) \in \mathbb {N}^{2} \quad p = a b \Longrightarrow (a = 1 \quad \text { ou } \quad b = 1).
$$

Par contraposée, un entier $n \geqslant 2$ est non premier si, et seulement s'il existe $(a,b) \in [2,n-1]^{2}$ tel que $n = ab$.

Proposition 23

Tout entier naturel $n \geqslant 2$ est un produit de nombres premiers.

Principe de démonstration. Par récurrence forte, en utilisant le point méthode ci-dessus.

Exo 17.4

Conséquence Tout entier naturel $n \geqslant 2$ admet un diviseur premier.

Proposition 24

L'ensemble des nombres premiers est infini.

Principe de démonstration. Pour $n \in \mathbb{N}$, considérer un diviseur premier de $n! + 1$.

Exo 17.5

Point méthode Pour démontrer que des entiers sont premiers entre eux, il suffit de montrer qu'ils n'ont aucun diviseur premier en commun.

<!-- p. 14 -->
### Crible d'Ératosthène

Pour donner la liste des nombres premiers strictement inférieurs à un entier n donné, on peut utiliser l'algorithme suivant, appelé crible d'Ératosthène.

1 Écrire tous les entiers de 2 à n - 1.

2 $p = 2$ est premier; barrer tous ses multiples stricts.

3 Le premier nombre non barré suivant $p$ est un nombre premier. On le note à nouveau $p$ et l'on barre tous ses multiples stricts.

4 Tant qu'il reste un nombre non barré après $p$, on reprend à l'étape 3.

5 Les nombres premiers strictement inférieurs à n sont les nombres non barrés.

### 3 Décomposition en produit de facteurs premiers

Dans la proposition 23 de la page précédente, il a été établi que tout entier naturel $n \geqslant 2$ est un produit de nombres premiers :

$$
n = q_{1} \dots q_{k}.
$$

On s'intéresse dans cette partie à l'unicité d'une telle décomposition en produit de facteurs premiers, appelée plus simplement décomposition en facteurs premiers.

### Théorème 25

Soit n un entier naturel supérieur ou égal à 2. Il existe un entier naturel r non nul ainsi que des nombres premiers $p_{1} < \cdots < p_{r}$ et des entiers naturels $\alpha_{1}, \ldots, \alpha_{r}$ non nuls tels que :

$$
n = p_{1}^{\alpha_{1}} \dots p_{r}^{\alpha_{r}}
$$

et cette décomposition est unique.

Les nombres premiers $p_{1},\ldots,p_{r}$ sont appelés les facteurs premiers de n.

-Démonstration page 663.

### Autres écritures

- Si $\{p_1, \ldots, p_r\}$ est un ensemble de nombres premiers contenant tous les facteurs premiers de $n$, on peut aussi écrire :

$$
n = p_{1}^{\alpha_{1}} \dots p_{r}^{\alpha_{r}},
$$

en prenant $\alpha_{i}=0$ si $p_{i}$ n'est pas un diviseur de n.

- Avec cette convention, 1 peut s'écrire sous cette forme en prenant tous les $\alpha_{i}$ nuls.

- Étant donné deux entiers naturels $a$ et $b$ non nuls, on peut écrire :

$$
a = p_{1}^{\alpha_{1}} \cdot \cdot \cdot p_{r}^{\alpha_{r}} \qquad \mathrm{et} \qquad b = p_{1}^{\beta_{1}} \cdot \cdot \cdot p_{r}^{\beta_{r}},
$$

en utilisant les mêmes nombres premiers. Il suffit pour cela de prendre tous les facteurs premiers du produit ab.

$$
\text { Ex. 10. } 7 0 0 7 = 7 \times 7 \times 1 1 \times 1 3 = 7^{2} \times 1 1^{1} \times 1 3^{1}.
$$

<!-- p. 15 -->
Soit p un nombre premier et n un entier naturel non nul. L'ensemble des entiers naturels k tels que $p^{k}$ divise n est non vide (il contient 0) et majoré (par exemple par n puisque $p^{n} \geqslant n$ par une récurrence évidente). Il possède donc un plus grand élément, ce qui justifie la définition suivante.

### Définition 9

Exo 17.6

Soit $p$ un nombre premier. Pour tout entier naturel $n$ non nul, on appelle valuation $p$ -adique de $n$, que l'on note $v_{p}(n)$, le plus grand entier $k \in \mathbb{N}$ tel que $p^{k}$ divise $n$.

### Lemme 26

Étant donné $p \in \mathcal{P}$ et $n \in \mathbb{N}^*$, on a $v_p(n) = k$ si, et seulement s'il existe $q \in \mathbb{N}^*$ premier avec $p$ tel que $n = p^k q$.

Démonstration. Si $k = v_{p}(n)$, alors $p^{k} \mid n$. Écrivons donc $n = p^{k} q$ ; alors p ne divise pas q puisque $p^{k+1}$ ne divise pas n, donc p est premier avec q puisque p est premier.

Réciproquement, supposons $n = p^k q$, avec $p \wedge q = 1$. Alors $n$ est divisible par $p^k$ mais pas par $p^{k+1}$ puisque $p$ ne divise pas $q$.

### Remarques Soit $n \in IN^{*}$.

- Si $n = p_1^{\alpha_1} \cdots p_r^{\alpha_r}$ où $p_1 < \cdots < p_r$ sont des nombres premiers

et $\alpha_{1},\ldots ,\alpha_{r}$ des entiers naturels non nuls, alors:

$$
\forall i \in [ [ 1, r ] ] \quad v_{p_{i}} (n) = \alpha_{i}.
$$

En effet, pour tout $i \in [1, r]$, on a $n = p_{i}^{\alpha_{i}} q$, avec $q = \prod_{j \neq i} p_{j}^{\alpha_{j}}$ premier avec p, ce qui donne le résultat d'après le lemme 26.

Ainsi, on a $n = \prod_{i=1}^{r} p_i^{v_{p_i}(n)}$.

- Pour tout $p \in \mathcal{P} \setminus \{p_1, \ldots, p_r\}$, on a $v_p(n) = 0$. La décomposition en facteurs premiers de $n$ peut donc se réécrire $n = \prod_{p \in \mathcal{P}} p^{v_p(n)}$, ce produit ayant bien un sens puisqu'il n'y a qu'un nombre fini de $p \in \mathcal{P}$ tels que $v_p(n)$ soit non nul, c'est-à-dire tels que $p^{v_p(n)} \neq 1$.

Ex. 11. $v_{7}(7007) = 2$, $v_{11}(7007) = v_{13}(7007) = 1$ et $\forall p \in \mathcal{P} \setminus \{7, 11, 13\}$ $v_{p}(7007) = 0$.

Ex. 12. Pour tout nombre premier p, on a $v_{p}(1)=0$.

Proposition 27

Soit $p\in \mathcal{P}$ et $(a,b)\in (\mathbb{IN}^{*})^{2}$. Alors:

$$
v_{p} (a b) = v_{p} (a) + v_{p} (b).
$$

Principe de démonstration. Utiliser le lemme 26 pour écrire $a = p^{v_p(a)} q$ et $b = p^{v_p(b)} r$, avec $q$ et $r$ premiers avec $p$.

<!-- p. 16 -->
### Chapitre 17. Arithmétique dans Z

Proposition 28

Étant donné deux entiers naturels non nuls a et b, on a:

1.  $b \mid a \Longleftrightarrow \forall p \in P \quad v_{p}(b) \leqslant v_{p}(a)$,

2.  $\forall p \in \mathcal{P} \quad v_{p}(a \land b) = \min(v_{p}(a), v_{p}(b)) \text{ et } v_{p}(a \lor b) = \max(v_{p}(a), v_{p}(b))$.

Démonstration page 663

Ainsi, si :

$$
a = p_{1}^{\alpha_{1}} \dots p_{k}^{\alpha_{k}} \qquad \text {et} \qquad b = p_{1}^{\beta_{1}} \dots p_{k}^{\beta_{k}},
$$

où $p_{1},\ldots,p_{k}$ sont des nombres premiers distincts, alors on a :

1. $a \mid b \Longleftrightarrow \forall i \in [1, k]$ $\alpha_{i} \leqslant \beta_{i}$ ;

2. $a \wedge b = \prod_{i=1}^{k} p_i^{\min(\alpha_i, \beta_i)}$ et $a \vee b = \prod_{i=1}^{k} p_i^{\max(\alpha_i, \beta_i)}$.

Ex. 13. Étant donné $n \in \mathbb{N}^{*}$ dont la décomposition en facteurs premiers est :

$$
n = p_{1}^{\alpha_{1}} \dots p_{k}^{\alpha_{k}},
$$

les diviseurs d de a s'écrivent :

$$
d = p_{1}^{\delta_{1}} \dots p_{k}^{\delta_{k}} \quad \text { avec } \quad \forall i \in [ [ 1, k ] ] \quad 0 \leqslant \delta_{i} \leqslant \alpha_{i}.
$$

Un diviseur d est donc déterminé par le k-uplet $(\delta_{1},\ldots,\delta_{k})$ appartenant à :

$$
E = \llbracket 0, \alpha_{1} \rrbracket \times \dots \times \llbracket 0, \alpha_{k} \rrbracket
$$

et donc, le nombre de diviseurs positifs de $n$ est le cardinal de $E$, c'est-à-dire $\prod_{i=1}^{k}(1+\alpha_i)$.

Ex. 14. Étant donné deux entiers naturels non nuls a et b, on retrouve la formule :

$$
(a \wedge b) (a \vee b) = a b,
$$

puisque pour tout couple d'entiers $(\alpha,\beta)$, on a :

$$
\max (\alpha , \beta) + \min (\alpha , \beta) = \alpha + \beta .
$$

Point méthode Pour déterminer le PGCD de deux entiers, nous disposons donc de deux méthodes : l'algorithme d'Euclide, et la décomposition en facteurs premiers.

On peut utiliser la deuxième, même si seul l'un des deux nombres a une décomposition simple.

Ex. 15. Calculons le PGCD de $a = 201387$ et $b = 3000$. La décomposition de $b$ en facteurs premiers est immédiate: $3000 = 2^{3} \times 3 \times 5^{3}$. Le PGCD recherché est donc de la forme $2^{\alpha} \times 3^{\beta} \times 5^{\gamma}$, avec $\alpha \leqslant 3$, $\beta \leqslant 1$ et $\gamma \leqslant 3$. Comme ni 2 ni 5 ne divisent $a$ mais que 3 le divise (la somme des chiffres est un multiple de 3), on en déduit $a \wedge b = 3$.

<!-- p. 17 -->
### IV Congruences

### 1 Définition, compatibilité

## L3 p. 22, lignes 1246-1327
2. On a $d = a \land b \neq 0$.

Ainsi, on peut écrire $a = da'$ et $b = db'$ avec $a' \wedge b' = 1$. On a alors :

$$
\begin{array}{r l r} a b = d^{2} a^{\prime} b^{\prime} = d^{2} (a^{\prime} \vee b^{\prime}) & & \text {(d'après le point précédent)} \\ = d ((d a^{\prime}) \vee (d b^{\prime})) & & \text {(d'après l'exemple 6 de la page 651)} \\ = d (a \vee b). \end{array}
$$

Proposition 23 Pour tout $n \geqslant 2$, on note $\mathcal{H}_{n}$ la propriété « $n$ est un produit de nombres premiers». Initialisation $\mathcal{H}_{2}$ est vérifiée car 2 est un nombre premier.

Hérédité Soit $n \geqslant 3$ tel que $H_{k}$ soit vérifiée pour tout $k \in [2, n - 1]$.

Si n est un nombre premier, comme pour l'initialisation, il n'y a rien à faire.

Sinon, il existe $(a,b)\in\left[2,n-1\right]^{2}$ tel que n=ab. Par hypothèse de récurrence forte, a et b sont des produits de nombres premiers donc n l'est aussi.

<!-- p. 23 -->
Proposition 24 Si n est un entier naturel, l'entier $N = n! + 1$ admet un diviseur premier p (éventuellement lui-même). Si $p \leqslant n$, alors p divise N et n! et donc leur différence 1, ce qui est impossible. Donc p > n.

On a montré que, pour tout entier n, il existe un nombre premier p strictement supérieur à n, ce qui prouve que l'ensemble des nombres premiers est non majoré, donc infini.

### Théorème 25

Existence. L'existence est justifiée par la proposition 23 de la page 653. L'écriture du théorème 25 de la page 654 s'obtient en regroupant les nombres premiers identiques et en les rangeant par ordre croissant.

Unicité. Soit $n = q_{1} \cdots q_{k}$ une décomposition en facteurs premiers de n. Chaque nombre premier $q_{i}$ divise n. Réciproquement, si un nombre premier p divise n, alors, d'après le corollaire 22 de la page 653, il divise l'un des $q_{i}$ donc lui est égal puisqu'il s'agit de deux nombres premiers. Les facteurs premiers intervenant dans une telle décomposition sont donc tous les diviseurs premiers de n.

Soit alors deux décompositions de n, que l'on peut donc écrire :

$$
n = p_{1}^{\alpha_{1}} \dots p_{r}^{\alpha_{r}} = p_{1}^{\beta_{1}} \dots p_{r}^{\beta_{r}},
$$

où les $p_{i}$ sont des nombres premiers vérifiant $p_{1} < \cdots < p_{r}$.

Si, pour un entier i, on a $\alpha_{i} \neq \beta_{i}$, par exemple $\alpha_{i} < \beta_{i}$, alors on a :

$$
\prod_{j \neq i} p_{j}^{\alpha_{j}} = p_{i}^{\beta_{i} - \alpha_{i}} \prod_{j \neq i} p_{j}^{\beta_{j}},
$$

et donc $p_{i}$ divise $\prod_{j\neq i}p_{j}^{\alpha_{j}}$, ce qui est impossible puisque si $j\neq i$, les entiers $p_{i}$ et $p_{j}$ sont

premiers entre eux.

Par suite $\forall i\in[1,r]\quad\alpha_{i}=\beta_{i}$, ce qui montre l'unicité de la décomposition.

Proposition 27 Le lemme 26 de la page 655 permet d'écrire $a = p^{v_p(a)} q$ et $b = p^{v_p(b)} r$, avec $q$ et $r$ premiers avec $p$. Alors $ab = p^{v_p(a) + v_p(b)}(qr)$. En vertu de la proposition 11 de la page 648, $qr$ est premier avec $p$ puisque $q \wedge p = r \wedge p = 1$. Le même lemme permet d'en déduire $v_p(ab) = v_p(a) + v_p(b)$.

### Proposition 28

1. Si $b \mid a$, alors pour tout $p \in \mathcal{P}$, $p^{v_p(b)}$ divise $b$, donc divise $a$. Donc $v_p(a) \geqslant v_p(b)$.

Réciproquement, supposons que l'on ait $\forall p\in\mathcal{P}\quad v_{p}(b)\leqslant v_{p}(a)$.

On peut alors poser $c = \prod_{p \in \mathcal{P}} p^{v_p(a) - v_p(b)}$ puisque :

$$
\left\{p \in \mathcal {P}: v_{p} (a) - v_{p} (b) > 0 \right\} \subset \left\{p \in \mathcal {P}: v_{p} (a) > 0 \right\}
$$

est un ensemble fini. Il est alors immédiat que a = bc.

2. Posons $d = \prod_{p \in \mathcal{P}} p^{\min\left(v_p(a), v_p(b)\right)}$ et $m = \prod_{p \in \mathcal{P}} p^{\max\left(v_p(a), v_p(b)\right)}$. Cela a bien un sens car :

$$
\begin{array}{c} \big \{p \in \mathcal {P}: \min \big (v_{p} (a), v_{p} (b) \big) > 0 \big \} \subset \big \{p \in \mathcal {P}: \max \big (v_{p} (a), v_{p} (b) \big) > 0 \big \} \\ \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \\ \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qend{array}
$$

ce qui prouve que tous ces ensembles sont finis.

Le premier point prouve que d est un diviseur de a et b et que tout diviseur commun à a et b divise d. Donc $d = a \wedge b$.

De la même façon, on a $m = a \vee b$.

<!-- p. 24 -->
Proposition 33 1. Si $k \in [1, p - 1]$, les égalités :

$$
\binom {p} {k} = \overbrace {\frac {p (p - 1) (p - 2) \cdots}{k !}}^{k \text {facteurs}} = \overbrace {\frac {p (p - 1) (p - 2) \cdots}{k (k - 1) !}}^{k - 1 \text {facteurs}} = \frac {p}{k} \binom {p - 1} {k - 1}
$$

## L4 p. 6, lignes 388-550
<!-- p. 7 -->
### 3. Nombres premiers

Les nombres premiers sont –en quelque sorte– les briques élémentaires des entiers : tout entier s'écrit comme produit de nombres premiers.

### 3.1. Une infinité de nombres premiers

### Définition 5.

Un nombre premier p est un entier $\geqslant$ 2 dont les seuls diviseurs positifs sont 1 et p.

Exemples : 2, 3, 5, 7, 11 sont premiers, $4 = 2 \times 2$, $6 = 2 \times 3$, $8 = 2 \times 4$ ne sont pas premiers.

### Lemme 2.

Tout entier $n \geqslant 2$ admet un diviseur qui est un nombre premier.

Démonstration. Soit $\mathcal{D}$ l'ensemble des diviseurs de $n$ qui sont $\geqslant 2$ :

$$
\mathscr {D} = \left\{k \geqslant 2 \mid k | n \right\}.
$$

L'ensemble $\mathcal{D}$ est non vide (car $n\in \mathcal{D}$ ), notons alors $p = \min \mathcal{D}$.

Supposons, par l'absurde, que $p$ ne soit pas un nombre premier alors $p$ admet un diviseur $q$ tel que $1 < q < p$ mais alors $q$ est aussi un diviseur de $n$ et donc $q \in \mathcal{D}$ avec $q < p$. Ce qui donne une contradiction car $p$ est le minimum. Conclusion : $p$ est un nombre premier. Et comme $p \in \mathcal{D}$, $p$ divise $n$.

### Proposition 4.

Il existe une infinité de nombres premiers.

Démonstration. Par l'absurde, supposons qu'il n'y ait qu'un nombre fini de nombres premiers que l'on note $p_{1}=2$, $p_{2}=3$, $p_{3},\ldots,p_{n}$. Considérons l'entier $N=p_{1}\times p_{2}\times\cdots\times p_{n}+1$. Soit p un diviseur premier de N (un tel p existe par le lemme précédent), alors d'une part p est l'un des entiers $p_{i}$ donc $p|p_{1}\times\cdots\times p_{n}$, d'autre part p|N donc p divise la différence $N-p_{1}\times\cdots\times p_{n}=1$. Cela implique que p=1, ce qui contredit que p soit un nombre premier. Cette contradiction nous permet de conclure qu'il existe une infinité de nombres premiers.

### 3.2. Eratosthène et Euclide

Comment trouver les nombres premiers ? Le crible d'Eratosthène permet de trouver les premiers nombres premiers. Pour cela on écrit les premiers entiers : pour notre exemple de 2 à 25.

$$
\begin{array}{l} 2 \quad 3 \quad 4 \quad 5 \quad 6 \quad 7 \quad 8 \quad 9 \quad 1 0 \quad 1 1 \quad 1 2 \quad 1 3 \quad 1 4 \quad 1 5 \quad 1 6 \quad 1 7 \quad 1 8 \quad 1 9 \quad 2 0 \quad 2 1 \quad 2 2 \quad 2 3 \quad 2 4 \quad 2 5 \end{array}
$$

Rappelons-nous qu'un diviseur positif d'un entier n est inférieur ou égal à n. Donc 2 ne peut avoir comme diviseurs que 1 et 2 et est donc premier. On entoure 2. Ensuite on raye (ici en grisé) tous les multiples suivants de 2 qui ne seront donc pas premiers (car divisible par 2) :

$$
Ⓩ 3 4 5 6 7 8 9 1 0 1 1 1 2 1 3 1 4 1 5 1 6 1 7 1 8 1 9 2 0 2 1 2 2 2 3 2 4 2 5
$$

Le premier nombre restant de la liste est 3 et est nécessairement premier : il n'est pas divisible par un diviseur plus petit (sinon il serait rayé). On entoure 3 et on raye tous les multiples de 3 (6, 9, 12, ...).

$$
Ⓩ 2 \quad ⓢ 4 5 6 7 8 9 1 0 1 1 1 2 1 3 1 4 1 5 1 6 1 7 1 8 1 9 2 0 2 1 2 2 2 3 2 4 2 5
$$

Le premier nombre restant est 5 et est donc premier. On raye les multiples de 5.

$$
Ⓩ 2 \quad ⓢ 4 \quad Ⓟ 6 7 8 9 1 0 1 1 1 2 1 3 1 4 1 5 1 6 1 7 1 8 1 9 2 0 2 1 2 2 2 3 2 4 2 5
$$

7 est donc premier, on raye les multiples de 7 (ici pas de nouveaux nombres à barrer). Ainsi de suite : 11, 13, 17, 19, 23 sont premiers.

$$
2 \boxed {3} 4 \boxed {5} 6 \boxed {7} 8 9 1 0 \boxed {11} 1 2 \boxed {13} 1 4 1 5 1 6 \boxed {17} 1 8 \boxed {19} 2 0 2 1 2 2 \boxed {23}
$$

<!-- p. 8 -->
### Remarque.

Si un nombre n n'est pas premier alors un de ses facteurs est $\leqslant\sqrt{n}$. En effet si $n=a\times b$ avec $a,b\geqslant2$ alors $a\leqslant\sqrt{n}$ ou $b\leqslant\sqrt{n}$ (réfléchissez par l'absurde!). Par exemple pour tester si un nombre $\leqslant100$ est premier il suffit de tester les diviseurs $\leqslant10$. Et comme il suffit de tester les diviseurs premiers, il suffit en fait de tester la divisibilité par 2,3,5 et 7. Exemple : 89 n'est pas divisible par 2,3,5,7 et est donc un nombre premier.

Proposition 5 (Lemme d'Euclide).

Soit p un nombre premier. Si p|ab alors p|a ou p|b.

Démonstration. Si $p$ ne divise pas $a$ alors $p$ et $a$ sont premiers entre eux (en effet les diviseurs de $p$ sont 1 et $p$, mais seul 1 divise aussi $a$, donc $\gcd(a, p) = 1$ ). Ainsi par le lemme de Gauss $p|b$.

### Exemple 11.

Si $p$ est un nombre premier, $\sqrt{p}$ n'est pas un nombre rationnel.

La preuve se fait par l'absurde : écrivons $\sqrt{p} = \frac{a}{b}$ avec $a \in \mathbb{Z}, b \in \mathbb{N}^*$ et $\operatorname{pgcd}(a, b) = 1$. Alors $p = \frac{a^2}{b^2}$ donc $pb^2 = a^2$. Ainsi $p|a^2$ donc par le lemme d'Euclide $p|a$. On peut alors écrire $a = pa'$ avec $a'$ un entier. De l'équation $pb^2 = a^2$ on tire alors $b^2 = pa'^2$. Ainsi $p|b^2$ et donc $p|b$. Maintenant $p|a$ et $p|b$ donc $a$ et $b$ ne sont pas premiers entre eux. Ce qui contredit $\operatorname{pgcd}(a, b) = 1$. Conclusion $\sqrt{p}$ n'est pas rationnel.

### 3.3. Décomposition en facteurs premiers

### Théorème 3.

Soit $n \geqslant 2$ un entier. Il existe des nombres premiers $p_{1} < p_{2} < \cdots < p_{r}$ et des exposants entiers $\alpha_{1}, \alpha_{2}, \ldots, \alpha_{r} \geqslant 1$ tels que :

$$
n = p_{1}^{\alpha_{1}} \times p_{2}^{\alpha_{2}} \times \dots \times p_{r}^{\alpha_{r}}.
$$

De plus les $p_i$ et les $\alpha_i$ ( $i = 1, \ldots, r$ ) sont uniques.

Exemple : $24 = 2^{3} \times 3$ est la décomposition en facteurs premiers. Par contre $36 = 2^{2} \times 9$ n'est pas la décomposition en facteurs premiers, c'est $2^{2} \times 3^{2}$.

### Remarque.

La principale raison pour laquelle on choisit de dire que 1 n'est pas un nombre premier, c'est que sinon il n'y aurait plus unicité de la décomposition : $24 = 2^{3} \times 3 = 1 \times 2^{3} \times 3 = 1^{2} \times 2^{3} \times 3 = \cdots$

### Démonstration.

Existence. Nous allons démontrer l'existence de la décomposition par une récurrence sur n.

L'entier n = 2 est déjà décomposé. Soit $n \geqslant 3$, supposons que tout entier < n admette une décomposition en facteurs premiers. Notons $p_{1}$ le plus petit nombre premier divisant n (voir le lemme 2). Si n est un nombre premier alors $n = p_{1}$ et c'est fini. Sinon on définit l'entier $n' = \frac{n}{p_{1}} < n$ et on applique notre hypothèse de récurrence à $n'$ qui admet une décomposition en facteurs premiers. Alors $n = p_{1} \times n'$ admet aussi une décomposition.

Unicité. Nous allons démontrer qu'une telle décomposition est unique en effectuant cette fois une récurrence sur la somme des exposants $\sigma = \sum_{i=1}^{r} \alpha_{i}$.

Si $\sigma = 1$ cela signifie $n = p_{1}$ qui est bien l'unique écriture possible.

Soit $\sigma \geqslant 2$. On suppose que les entiers dont la somme des exposants est $< \sigma$ ont une unique décomposition. Soit $n$ un entier dont la somme des exposants vaut $\sigma$. Écrivons le avec deux décompositions :

$$
n = p_{1}^{\alpha_{1}} \times p_{2}^{\alpha_{2}} \times \dots \times p_{r}^{\alpha_{r}} = q_{1}^{\beta_{1}} \times q_{2}^{\beta_{2}} \times \dots \times q_{s}^{\beta_{s}}.
$$

(On a $p_{1}<p_{2}<\cdots$ et $q_{1}<q_{2}<\cdots$ .)

Si $p_{1} < q_{1}$ alors $p_{1} < q_{j}$ pour tous les $j = 1, \ldots, s$. Ainsi $p_{1}$ divise $p_{1}^{\alpha_{1}} \times p_{2}^{\alpha_{2}} \times \cdots \times p_{r}^{\alpha_{r}} = n$ mais ne divise pas $q_{1}^{\beta_{1}} \times q_{2}^{\beta_{2}} \times \cdots \times q_{s}^{\beta_{s}} = n$. Ce qui est absurde. Donc $p_{1} \geqslant q_{1}$.

Si $p_1 > q_1$ un même raisonnement conduit aussi à une contradiction. On conclut que $p_1 = q_1$. On pose alors

$$
n^{\prime} = \frac {n}{p_{1}} = p_{1}^{\alpha_{1} - 1} \times p_{2}^{\alpha_{2}} \times \dots \times p_{r}^{\alpha_{r}} = q_{1}^{\beta_{1} - 1} \times q_{2}^{\beta_{2}} \times \dots \times q_{s}^{\beta_{s}}
$$

L'hypothèse de récurrence qui s'applique à $n'$ implique que ces deux décompositions sont les mêmes. Ainsi $r = s$ et $p_i = q_i$, $\alpha_i = \beta_i$, $i = 1, \ldots, r$.

<!-- p. 9 -->

### Exemple 12.

$$
5 0 4 = 2^{3} \times 3^{2} \times 7, \quad 3 0 0 = 2^{2} \times 3 \times 5^{2}.
$$

Pour calculer le pgcd on réécrit ces décompositions :

$$
5 0 4 = 2^{3} \times 3^{2} \times 5^{0} \times 7^{1}, \quad 3 0 0 = 2^{2} \times 3^{1} \times 5^{2} \times 7^{0}.
$$

Le pgcd est le nombre obtenu en prenant le plus petit exposant de chaque facteur premier :

$$
\operatorname{pgcd} (5 0 4, 3 0 0) = 2^{2} \times 3^{1} \times 5^{0} \times 7^{0} = 12.
$$

Pour le ppcm on prend le plus grand exposant de chaque facteur premier :

$$
\mathrm{ppcm} (5 0 4, 3 0 0) = 2^{3} \times 3^{2} \times 5^{2} \times 7^{1} = 1 2 6 0 0
$$

Mini-exercices.

1. Montrer que $n! + 1$ n'est divisible par aucun des entiers $2, 3, \ldots, n$. Est-ce toujours un nombre premier?

2. Trouver tous les nombres premiers $\leqslant 103$.

3. Décomposer $a = 2340$ et $b = 15288$ en facteurs premiers. Calculer leur pgcd et leur ppcm.
