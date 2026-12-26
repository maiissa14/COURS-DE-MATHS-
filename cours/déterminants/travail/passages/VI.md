# Dossier de la partie VI

## Plan

I. Déterminant d'une matrice carrée
II. Propriétés du déterminant
III. Calcul et applications des déterminants
IV. Familles de vecteurs et endomorphismes
V. Groupe symétrique
VI. Formes multilinéaires alternées et déterminant
  A. Formes multilinéaires alternées
    1. Formes multilinéaires
    2. Formes alternées
    3. Expression en dimension n
  B. Retour au déterminant
    1. Déterminant d'une famille
    2. Déterminant d'une matrice
    3. Autres démonstrations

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
| IV, VI | famille de vecteurs | $(u_1,\ldots,u_n)$ | (x_1, …, x_n), (a_1, …, a_n), 𝓧, 𝓕 |
| V, VI | groupe symétrique | $S_n$ | 𝔖_n |
| V, VI | permutation | $\sigma$ | aucune |
| V, VI | transposition | $\tau$ | aucune |
| V, VI | signature | $\varepsilon(\sigma)$ | aucune |
| VI | forme multilinéaire | $\varphi$ | f, g, ψ |
| VI | endomorphisme | $f$ | u |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | toutes | Écrire le déterminant $\det(A)$ ; garder les barres pour les tableaux. |
| D2 | toutes | R8 | Définition retenue : linéaire par rapport à chaque colonne, antisymétrique, valeur 1 en $I_n$ (programme). La version alternée est équivalente par R10. |
| D19 | III, VI | R104,R264 | Première preuve en III par un produit de matrices ; la preuve par les formes alternées est en VI. |
| D24 | V, VI | R198,R244 | Les parties V et VI sont un complément hors programme, logiquement indépendant de la définition retenue en I ; signaler en VI que les deux définitions donnent le même déterminant. |
| D26 | VI | R243 | Notation : $a_{\sigma(j),j}$, indice de ligne en premier. |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L5:l142-170,l223-340 | E est de dimension n, B une base de E, A la matrice de la famille dans B |
| L5:l403-442 | B_n est la base canonique de K^n |
| L6:l96-351 | E est un K-espace vectoriel de dimension finie n non nulle |
| L9:l284-408,l1374-1412 | E est un K-espace vectoriel, K = R ou C |
| L9:l412-516,l1414-1465 | E est de dimension n non nulle |
| L9:l521-660,l1467-1534 | E est de dimension finie n |
| L9:l664-751,l1536-1580 | E est de dimension n non nulle |
| L9:l756-928 | n non nul, E de dimension n, K = R ou C |
| L9:l982-1095,l1613-1678 | n est supérieur ou égal à 2 |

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
R204 Deux cycles à supports disjoints commutent
R206 Relation d'équivalence associée à une permutation
R207 Orbites d'une permutation
R209 Décomposition en cycles à supports disjoints
R212 Un cycle est un produit de transpositions
R213 Toute permutation est un produit de transpositions
R217 Signature
R220 Signature d'un produit de p transpositions
R221 Signature d'un cycle
R222 Signature d'un produit de cycles

## Erreurs des sources déjà repérées

ERREUR | R241 | - | L5 p.3 | signes manquants pour la seconde permutation | signes successifs -, +, - donc résultat -f(e1,e2,e3,e4) | 4-cycle de signature -1
ERREUR | R262 | - | L5 p.8 | produit a_1 … a_n | produit a_{1,1} … a_{n,n} | coefficients diagonaux
ERREUR | R245 | - | L5 p.5 | forme n-alternée | forme n-linéaire alternée | même titre
ERREUR | R234 | - | L9 p.26 | étiquettes d'équation (*) mal converties | relation (*) de la preuve | aucune conséquence

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R225 | Forme bilinéaire | définition | L9:l286-302 | VI.A.1 | garder L9 ; HP PT/PTSI |
| R226 | Application multilinéaire, forme p-linéaire | définition | L5:l83-87,L9:l364-374 | VI.A.1 | mixte ; HP PT/PTSI |
| R227 | Applications bilinéaires usuelles | exemple | L5:l89-99 | VI.A.1 | garder L5 ; HP PT/PTSI |
| R228 | Produits scalaires de R^2 et R^3 | exemple | L9:l305-321 | VI.A.1 | garder L9 ; HP PT/PTSI |
| R229 | Forme x1 y2 - x2 y1 en dimension 2 | exemple | L9:l323-327 | VI.A.1 | garder L9 ; HP PT/PTSI |
| R230 | Trace d'un produit de matrices | exemple | L9:l329-333 | VI.A.1 | garder L9 ; HP PT/PTSI |
| R231 | Intégrale d'un produit de fonctions | exemple | L9:l335 | VI.A.1 | garder L9 ; HP PT/PTSI |
| R232 | Expression d'une forme bilinéaire dans une base | proposition + preuve | L9:l337-359 | VI.A.1 | garder L9 ; HP PT/PTSI |
| R233 | Produit de p formes linéaires | exemple | L9:l376-384 | VI.A.1 | garder L9 ; HP PT/PTSI |
| R234 | Expression d'une forme p-linéaire dans une base | proposition + preuve | L9:l388-402,L9:l1374-1412 | VI.A.1 | garder L9 ; HP PT/PTSI |
| R235 | Réciproque de l'expression d'une forme p-linéaire | remarque | L9:l404-408 | VI.A.1 | garder L9 ; HP PT/PTSI |
| R236 | Forme n-linéaire alternée | définition | L5:l101,L9:l412-420 | VI.A.2 | mixte ; HP PT/PTSI |
| R237 | Une forme alternée est antisymétrique | proposition + preuve | L5:l109-113,L5:l129-137,L9:l423-433,L9:l1414-1436 | VI.A.2 | mixte ; HP PT/PTSI |
| R238 | Une forme antisymétrique est alternée | remarque + preuve | L9:l435-447 | VI.A.2 | garder L9 ; HP PT/PTSI |
| R239 | Une forme alternée est nulle sur une famille liée | proposition + preuve | L5:l103-107,L5:l115-127,L9:l480-486,L9:l1438-1446 | VI.A.2 | mixte ; HP PT/PTSI |
| R240 | Ajout à un vecteur d'une combinaison des autres | corollaire + preuve | L5:l103-107,L5:l115-127,L9:l488-492,L9:l1449-1465 | VI.A.2 | mixte ; HP PT/PTSI |
| R241 | Deux permutations défaites par échanges | exemple | L5:l158-170 | VI.A.2 | garder L5 ; à compléter : signes manquants, donnés dans les erreurs repérées ; HP PT/PTSI |
| R242 | Effet d'une permutation sur une forme alternée | théorème + preuve | L5:l223-231,L9:l449-457,L9:l459-475 | VI.A.2 | mixte ; HP PT/PTSI |
| R243 | Expression d'une forme n-linéaire alternée en dimension n | théorème + preuve | L5:l142-156,L5:l233,L9:l494-516 | VI.A.3 | mixte ; HP PT/PTSI |
| R244 | Unique forme n-linéaire alternée valant 1 sur une base | théorème + preuve | L5:l236-244,L5:l246-254,L6:l117-121,L9:l521-537,L9:l1467-1515,L9:l1520-1534 | VI.B.1 | garder L9 ; HP PT/PTSI |
| R245 | Toute forme n-linéaire alternée est multiple du déterminant | théorème + preuve | L5:l256-265,L6:l117-121,L9:l521-537,L9:l1467-1515 | VI.B.1 | mixte ; HP PT/PTSI |
| R246 | Déterminant d'une famille par la somme sur les permutations | définition | L5:l236-244,L6:l109-115,L9:l539-545,L9:l547-557 | VI.B.1 | mixte ; HP PT/PTSI |
| R247 | Tailles 2 et 3 par la somme sur les permutations | proposition + preuve | L5:l267-297,L9:l559-573 | VI.B.1 | garder L5 ; HP PT/PTSI |
| R248 | Effet d'une permutation des vecteurs sur le déterminant | proposition | L9:l580-586 | VI.B.1 | garder L9 ; HP PT/PTSI |
| R249 | Déterminant d'une matrice par la somme sur les permutations | définition | L5:l367-371,L6:l145-151,L9:l756-762,L9:l770-780 | VI.B.2 | mixte ; HP PT/PTSI |
| R250 | Lien entre déterminant de matrice et de famille | théorème + preuve | L5:l375-377,L9:l811-815 | VI.B.2 | garder L5 ; HP PT/PTSI |
| R251 | Le déterminant est un polynôme en les coefficients | remarque | L6:l153 | VI.B.2 | garder L6 ; HP PT/PTSI |
| R252 | Endomorphisme permutant une base | exemple | L9:l690-696 | VI.B.2 | garder L9 ; HP PT/PTSI |
| R253 | Matrice diagonale par la multilinéarité | preuve | L9:l817-831 | VI.B.2 | autre preuve de R17 ; démonstration HP PT/PTSI |
| R254 | Le déterminant est alterné par rapport aux lignes | proposition + preuve | L9:l882-894 | VI.B.2 | garder L9 ; HP PT/PTSI |
| R255 | Déterminant d'un produit par les formes alternées | preuve | L5:l407-431 | VI.B.3 | autre preuve de R66 ; démonstration HP PT/PTSI |
| R256 | Scalaire associé à un endomorphisme par les formes alternées | preuve | L9:l668-684,L9:l1536-1574 | VI.B.3 | autre preuve de R180 ; démonstration HP PT/PTSI |
| R257 | Composée et lambda f par le déterminant d'une famille | preuve | L9:l1576-1580 | VI.B.3 | autre preuve de R182 ; démonstration HP PT/PTSI |
| R258 | Produit et lambda A par les endomorphismes associés | preuve | L9:l1582-1600 | VI.B.3 | autre preuve de R66 ; démonstration HP PT/PTSI |
| R259 | Inversibilité par l'endomorphisme associé | preuve | L9:l1603-1611 | VI.B.3 | autre preuve de R70 ; démonstration HP PT/PTSI |
| R260 | Transposée par changement d'indice dans la somme | preuve | L5:l399,L5:l438-442,L9:l914-928 | VI.B.3 | autre preuve de R82 ; démonstration HP PT/PTSI |
| R261 | Transposée par proportionnalité des formes alternées | preuve | L9:l900-912 | VI.B.3 | autre preuve de R82 ; démonstration HP PT/PTSI |
| R262 | Déterminant triangulaire par les permutations | preuve | L5:l454-462,L6:l180-188 | VI.B.3 | autre preuve de R61 ; démonstration HP PT/PTSI |
| R263 | Dernière colonne nulle sauf le coefficient diagonal, par les permutations | preuve | L9:l982-996,L9:l1613-1635 | VI.B.3 | autre preuve de R91 ; démonstration HP PT/PTSI |
| R264 | Déterminant triangulaire par blocs par les formes alternées | preuve | L5:l464-478 | VI.B.3 | autre preuve de R104 ; démonstration HP PT/PTSI |

# Extraits des sources

## L5 p. 1, lignes 75-178
\Longleftrightarrow \det_{\mathscr {B}} (u, v) > 0.
$$

$(u,v,w)$ est une base directe de l'espace $\iff \det_{\mathcal{B}}(u,v,w) > 0$.

<!-- p. 2 -->
### 2 FORMES MULTILINÉAIRES ALTERNÉES

Prenons maintenant de la hauteur en abandonnant le strict point de vue d'une géométrie du plan et de l'espace. Par quoi les notions d'aire et volume orientés pourraient-elles bien être remplacées en dimension finie quelconque?

Définition (Application multilinéaire) Soient $E_1, \ldots, E_n$ et $F$ des $\mathbb{K}$-espaces vectoriels et $f: E_1 \times \ldots \times E_n \longrightarrow F$ une application. On dit que $f$ est $n$-linéaire si : pour tout $k \in [1, n]$ et pour tout $(x_1, \ldots, x_{k-1}, x_{k+1}, \ldots, x_n) \in E_1 \times \ldots \times E_{k-1} \times E_{k+1} \times \ldots \times E_n$ fixé, l'application $x \longmapsto f(x_1, \ldots, x_{k-1}, x, x_{k+1}, \ldots, x_n)$ est linéaire de $E_k$ dans $F$. On dit que $f$ est bilinéaire si $n = 2$, trilinéaire si $n = 3$, et si $F = \mathbb{K}$, que $f$ est une forme $n$-linéaire.

En résumé, pour tout $k \in [[1, n]]$, $f$ est linéaire par rapport à sa $k^{\text{ème}}$ variable quand on fixe les $n - 1$ variables restantes. Bien sûr, une application 1-linéaire n'est rien d'autre qu'une application linéaire.

Exemple

- Dans l'espace, le produit scalaire et le produit vectoriel sont bilinéaires.

- Pour tout $\mathbb{K}$ -espace vectoriel $E$, la multiplication par un scalaire $(\lambda, x) \longmapsto \lambda x$ est bilinéaire de $\mathbb{K} \times E$ dans $E$.

- Dans une K-algèbre A, l'application $(x,y)\longmapsto xy$ est bilinéaire de $A\times A$ dans A. Par exemple, le produit fonctionnel $(f,g)\longmapsto fg$ est bilinéaire de $R^{R}\times R^{R}$ dans $R^{R}$.

- Le produit matriciel $(A,B)\longmapsto AB$ est bilinéaire de $\mathcal{M}_{p,q}(\mathbb{K})\times \mathcal{M}_{q,r}(\mathbb{K})$ dans $\mathcal{M}_{p,r}(\mathbb{K})$.

- Pour tous $\mathbb{K}$ -espaces vectoriels $E, E'$ et $E''$, la composition $(f, g) \longmapsto g \circ f$ est bilinéaire de $\mathcal{L}(E, E') \times \mathcal{L}(E', E'')$ dans $\mathcal{L}(E, E'')$.

Définition (Forme multilinéaire alternée) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $f$ une forme $n$ -linéaire de $E^n$. On dit que $f$ est alternée si $f$ est nulle sur toute famille de vecteurs dont au moins deux sont égaux.

Théorème (Propriétés des formes multilinéaires alternées) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $f$ une forme $n$ -linéaire alternée de $E^n$.

(i) f est nulle sur toute famille liée.

(ii) On ne change pas la valeur de $f$ quand on ajoute à l'une de ses variables une combinaison linéaire des autres.

(iii) $f$ est antisymétrique, ce qui signifie que pour tous $x_{1},\ldots ,x_{n}\in E$ et $i,j\in [[1,n]]$ pour lesquels $i < j$ :

$$
f (\dots , x_{j}, \dots , x_{i}, \dots) = -f (\dots , x_{i}, \dots , x_{j}, \dots).
$$

Démonstration

(i) Soit $(x_{1},\ldots ,x_{n})$ une famille liée de $E$, avec disons $x_{k} = \sum_{i\neq k}\lambda_{i}x_{i}$ pour un certain $k\in [[1,n]]$ et pour certains $\lambda_1,\ldots ,\lambda_{k - 1},\lambda_{k + 1},\ldots ,\lambda \in \mathbb{K}$. Alors:

$$
f (x_{1}, \ldots , x_{n}) = f \bigg (\ldots , x_{k - 1}, \sum_{i \neq k} \lambda_{i} x_{i} , x_{k + 1}, \ldots \bigg) \overset {n \text {-linearité}} {=} \sum_{i \neq k} \lambda_{i} \overbrace {f (\ldots , x_{k - 1} , x_{i} , x_{k + 1} , \ldots)}^{x_{i} \text {figure 2 fois}} = 0.
$$

(ii) Soient $x_{1},\ldots,x_{n}\in E$ et $\lambda_{1},\ldots,\lambda_{k-1},\lambda_{k+1},\ldots,\lambda_{n}\in K$. Seule la $k^{ème}$ variable est explicitée ci-après :

$$
f \bigg (\ldots , x_{k} + \sum_{i \neq k} \lambda_{i} x_{i}, \ldots \bigg) \overset {n \text {-linéarité}} {=} f (\ldots , x_{k}, \ldots) + \sum_{i \neq k} \lambda_{i} \underbrace {f (\ldots , x_{i} , \ldots)}_{x_{i} \text {figure 2 fois}} = f (\ldots , x_{k}, \ldots).
$$

(iii) Seules les $i^{ème}$ et $j^{ème}$ variables sont explicitées ci-après. Par n-linéarité et caractère alternée de f :

$$
\underbrace {f (\ldots , x_{i} + x_{j} , \ldots , x_{i} + x_{j} , \ldots)}_{= 0} = \underbrace {f (\ldots , x_{i} , \ldots , x_{i} , \ldots)}_{= 0} + f (\ldots , x_{i}, \ldots , x_{j}, \ldots) + f (\ldots , x_{j}, \ldots , x_{i}, \ldots) + \underbrace {f (\ldots , x_{j} , \ldots , x_{j} , \ldots)}_{= 0},
$$

$$
\operatorname{donc} f \left(\dots , x_{j}, \dots , x_{i}, \dots\right) = -f \left(\dots , x_{i}, \dots , x_{j}, \dots\right).
$$

<!-- p. 3 -->

À présent, afin de généraliser les notions d'aire orientée dans le plan et de volume orienté dans l'espace, tâchons de déterminer toutes les formes $\overline{n}$ -linéaires alternées d'un K-espace vectoriel E de dimension finie $\overline{n}$.

Soient donc $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n, f$ une forme $n$ -linéaire alternée de $E^n$, $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$ et $(x_1, \ldots, x_n)$ une famille de $n$ vecteurs de $E$ de matrice $A$ dans $\mathcal{B}$. Par $n$ -linéarité de $f$ :

$$
f(x_{1},\ldots ,x_{n}) = f\Bigg(\sum_{k_{1} = 1}^{n}a_{k_{1}1}e_{k_{1}},\ldots ,\sum_{k_{n} = 1}^{n}a_{k_{n}n}e_{k_{n}}\Bigg) = \sum_{\substack{(k_{1},\ldots ,k_{n})\\ \in [ [1,n] ]^{n}}}a_{k_{1}1}\ldots a_{k_{n}n}f\big(e_{k_{1}},\ldots ,e_{k_{n}}\big).
$$

Dans cette somme, $f\big(e_{k_1}, \ldots, e_{k_n}\big)$ est nul dès que deux des vecteurs $e_{k_i}$ sont égaux, donc nous pouvons ne conserver que les $n$ -listes $(k_1, \ldots, k_n)$ d'éléments distincts, i.e. les $n$ -arrangements de $[[1, n]]$. Or se donner un $n$ -arrangement $(k_1, \ldots, k_n)$ de $[[1, n]]$ revient à se donner une permutation $\sigma$ de $[[1, n]]$ via la relation $\sigma(i) = k_i$ pour tout $i \in [[1, n]]$. Par conséquent :

$$
f (x_{1}, \ldots , x_{n}) = \sum_{\sigma \in S_{n}} \left(\prod_{i = 1}^{n} a_{\sigma (i) i}\right) f \bigl (e_{\sigma (1)}, \ldots , e_{\sigma (n)} \bigr),
$$

où l'on rappelle que $S_{n}$ désigne le groupe symétrique de $[[1,n]]$, i.e. l'ensemble des permutations de $[[1,n]]$. Pour aller plus loin, nous allons devoir étudier davantage les quantités $f(e_{\sigma(1)},\ldots,e_{\sigma(n)})$. Donnons-en deux exemples dans le cas $n = 4$. L'outil principal des calculs qui suivent, c'est l'antisymétrie de $f$.

— Si $\sigma$ est définie par les relations: $\sigma(1)=3$, $\sigma(2)=4$, $\sigma(3)=1$ et $\sigma(4)=2$, alors:

$$
f \big (e_{\sigma (1)}, e_{\sigma (2)}, e_{\sigma (3)}, e_{\sigma (4)} \big) = f \big (e_{3}, e_{4}, e_{1}, e_{2} \big) \stackrel {{e_{1} \leftrightarrow e_{3}}} {{=}} - f \big (e_{1}, e_{4}, e_{3}, e_{2} \big) \stackrel {{e_{2} \leftrightarrow e_{4}}} {{=}} \boxed {+} f (e_{1}, e_{2}, e_{3}, e_{4}).
$$

— Si $\sigma$ est définie par les relations : $\sigma(1)=2,\quad\sigma(2)=4,\quad\sigma(3)=1$ et $\sigma(4)=3,\quad\text{alors}$ :

$$
f \left(e_{\sigma (1)}, e_{\sigma (2)}, e_{\sigma (3)}, e_{\sigma (4)}\right) = f \left(e_{2}, e_{4}, e_{1}, e_{3}\right)^{e_{1} \leftrightarrow e_{2}} - f \left(e_{1}, e_{4}, e_{2}, e_{3}\right)^{e_{2} \leftrightarrow e_{4}} f \left(e_{1}, e_{2}, e_{4}, e_{3}\right)^{e_{3} \leftrightarrow e_{4}} \square f \left(e_{1}, e_{2}, e_{3}, e_{4}\right).
$$

Deux questions s'imposent après ces exemples. D'abord, peut-on « défaire » toute permutation par des échanges successifs de deux valeurs ? Que dire ensuite des signes + et — que les calculs précédents mettent en évidence ? Un petit détour par le groupe symétrique s'impose.

### 3 TRANSPOSITIONS ET SIGNATURE

Nous avons déjà étudié un peu le groupe symétrique $S_{n}$ au chapitre « Groupes et anneaux ». Nous y avons notamment énoncé l'existence et l'unicité ; à l'ordre près, de la décomposition de toute permutation en produit de cycles disjoints.

Théorème (Engendrement par les transpositions) $S_{n}$ est engendré par ses transpositions. En d'autres termes, toute permutation de $[1, n]$ peut être décomposée comme un produit de transpositions.

En d'autres termes, quand on permute n objets — quelle que soit la complexité apparente de la permutation — on peut toujours le faire pas à pas par des échanges de deux objets.

## L5 p. 4, lignes 215-305
**Théorème (Signature d'un cycle)** Soit $p\in[\![2,n]\!]$. La signature d'un $p$-cycle de $S_n$ est $(-1)^{p-1}$.

Démonstration Pour tous $x_1, \ldots, x_p \in [1, n]$ distincts: $(x_1 \ldots x_p) = (x_1 x_2)(x_2 x_3) \ldots (x_{p-1} x_p)$ et cette décomposition fait intervenir $p-1$ transpositions, donc $\varepsilon\big((x_1 \ldots x_p)\big) = (-1)^{p-1}$.

Exemple (153)(2461) est une permutation paire car $\varepsilon\big((153)(2461)\big)=\varepsilon\big((153)\big)\varepsilon\big((2461)\big)=(-1)^{3-1}(-1)^{4-1}=1.$

### 4 DÉTERMINANT D'UNE FAMILLE DE VECTEURS DANS UNE BASE

Nous avons quitté les formes n-linéaires sur une question à laquelle nous sommes maintenant en mesure de répondre.

Théorème (Effet d'une permutation sur une forme multilinéaire alternée) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $f$ une forme $n$ -linéaire alternée de $E^n$. Pour tous $x_1, \ldots, x_n \in E$ et $\sigma \in S_n: f(x_{\sigma(1)}, \ldots, x_{\sigma(n)}) = \varepsilon(\sigma)f(x_1, \ldots, x_n)$.

Démonstration Soient $x_{1},\ldots,x_{n}\in E$ et $\sigma\in S_{n}$. Si $\sigma$ est une transposition, le résultat est vrai par antisymétrie: $f(x_{\sigma(1)},\ldots,x_{\sigma(n)})=-f(x_{1},\ldots,x_{n})=\varepsilon(\sigma)f(x_{1},\ldots,x_{n})$. Dans le cas général, $\sigma=\tau_{1}\ldots\tau_{p}$ pour certaines transpositions $\tau_{1},\ldots,\tau_{p}$, donc:

$$
\begin{array}{r} f \big (x_{\sigma (1)}, \ldots , x_{\sigma (n)} \big) = \varepsilon (\tau_{p}) f \big (x_{\tau_{1} \ldots \tau_{p - 1} (1)}, \ldots , x_{\tau_{1} \ldots \tau_{p - 1} (n)} \big) = \varepsilon (\tau_{p - 1}) \varepsilon (\tau_{p}) f \big (x_{\tau_{1} \ldots \tau_{p - 2} (1)}, \ldots , x_{\tau_{1} \ldots \tau_{p - 2} (n)} \big) \\ = \varepsilon (\tau_{1}) \ldots \varepsilon (\tau_{p}) f (x_{1}, \ldots , x_{n}) = \varepsilon (\tau_{1} \ldots \tau_{p}) f (x_{1}, \ldots , x_{n}) = \varepsilon (\sigma) f (x_{1}, \ldots , x_{n}). \end{array}
$$

Ce résultat nous permet de conclure le calcul savant amorcé plus haut. Si $E$ est un $\mathbb{K}$ -espace vectoriel de dimension $n$, $f$ une forme $n$ -linéaire alternée de $E^n$, $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$ et $(x_1, \ldots, x_n)$ une famille de $n$ vecteurs de $E$ de matrice $A$ dans $\mathcal{B}$, alors: $f(x_1, \ldots, x_n) = \sum_{\sigma \in S_n} \left( \prod_{i=1}^{n} a_{\sigma(i)i} \right) f(e_{\sigma(1)}, \ldots, e_{\sigma(n)}) = \left( \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i)i} \right) f(e_1, \ldots, e_n)$.

<!-- p. 5 -->
Définition-théorème (Déterminant d'une famille de vecteurs dans une base) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$ et $\mathcal{B}$ une base de $E$. Pour toute famille $\mathcal{X}$ de $n$ vecteurs de $E$ de matrice $A$ dans $\mathcal{B}$, on appelle déterminant de $\mathcal{X}$ dans $\mathcal{B}$ le scalaire :

$$
\det_{\mathcal {B}} (\mathcal {X}) = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i) i}.
$$

L'application det $_{B}$ ainsi définie sur $E^{n}$ est une forme n-linéaire alternée de $E^{n}$ et det $_{B}(\mathcal{B})=1$.

✗ Attention ! Seul le déterminant d'une famille de n vecteurs dans un espace vectoriel de dimension n est ainsi défini.

Démonstration Vous montrerez la multilinéarité seuls si vous voulez vous en convaincre.

- Caractère alterné : Nous supposerons pour simplifier que le corps $\mathbb{K}$ n'est pas de caractéristique 2, i.e. que $2 \neq 0$ dans $\mathbb{K}$. Soient $x_1, \ldots, x_n \in E$. Faisons l'hypothèse que $x_u = x_v$ pour certains $u, v \in [[1, n]]$ distincts et posons $\tau = (u \nu)$. Dans le calcul suivant, on effectue le changement d'indice $j = \tau(i)$ associé à la bijection $\tau$, puis le changement d'indice $\theta = \sigma \tau^{-1}$ associé à la bijection $\sigma \longmapsto \sigma \tau^{-1}$ de $S_n$ sur lui-même.

$$
\begin{array}{l} \det_{\mathcal {B}} (x_{1}, \ldots , x_{n}) = \det_{\mathcal {B}} \big (x_{\tau (1)}, \ldots , x_{\tau (n)} \big) = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i) \tau (i)} \stackrel {{j = \tau (i)}} {{=}} \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{j = 1}^{n} a_{\sigma \tau^{-1} (j) j} \stackrel {{\theta = \sigma \tau^{-1}}} {{=}} \sum_{\theta \in S_{n}} \varepsilon (\theta \tau) \prod_{j = 1}^{n} a_{\theta (j) j} \\ = \sum_{\theta \in S_{n}} \varepsilon (\theta) \varepsilon (\tau) \prod_{j = 1}^{n} a_{\theta (j) j} = -\sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i) i} = -\det_{\mathcal {B}} (x_{1}, \ldots , x_{n}), \qquad \text {donc} \det_{\mathcal {B}} (x_{1}, \ldots , x_{n}) = 0 \\ \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \text {car} 2 \neq 0. \end{array}
$$

- Calcul de $\det_{\mathcal{B}}(\mathcal{B})$ : Sachant que $\operatorname{Mat}_{\mathcal{B}}(\mathcal{B}) = I_n$, $\prod_{i=1}^{n} b_{\sigma(i)i} = 0$ pour tout $\sigma \in S_n \setminus \{\mathrm{Id}\}$ car l'un des termes de ce produit au moins est nul. Par conséquent: $\det_{\mathcal{B}}(\mathcal{B}) = \sum_{\sigma \in S_n} \varepsilon(\sigma) \prod_{i=1}^{n} b_{\sigma(i)i} = \varepsilon(\mathrm{Id}) \prod_{i=1}^{n} b_{\mathrm{Id}(i)i} = 1$.

Théorème (Toute forme multilinéaire alternée est un multiple du déterminant dans une base donnée)
Soient E un K-espace vectoriel de dimension n, B une base de E et f une forme n-alternée de $E^{n}$. Alors $f = f(\mathcal{B})\det_{\mathcal{B}}$.

On peut exprimer le résultat de façon plus abstraite en disant que l'ensemble des formes $n$ -linéaires alternées d'un $\mathbb{K}$ -espace vectoriel $E$ de dimension $n$ est une droite vectorielle engendrée par det $_{\mathcal{B}}$ pour toute base $\mathcal{B}$ de $E$.

Démonstration Résultat déjà prouvé :

$$
f (x_{1}, \ldots , x_{n}) = \left(\sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i) i}\right) f (e_{1}, \ldots , e_{n}).
$$

Théorème (Déterminants en dimensions 2 et 3)

(i) Dimension 2: Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension 2 de base $\mathcal{B}$ et $x, y \in E$ de coordonnées respectives $(x_1, x_2)$ et $(y_1, y_2)$ dans $\mathcal{B}$. Alors :

$$
\det_{\mathscr {B}} (x, y) = x_{1} y_{2} - x_{2} y_{1}, \quad \text { quantité que l'on note aussi } \left| \begin{array}{cc} x_{1} & y_{1} \\ x_{2} & y_{2} \end{array} \right|.
$$

(ii) Dimension 3 : Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension 3 de base $\mathcal{B}$ et $x, y, z \in E$ de coordonnées respectives $(x_1, x_2, x_3)$, $(y_1, y_2, y_3)$ et $(z_1, z_2, z_3)$ dans $\mathcal{B}$. Alors :

$$
\det_{\mathcal {B}} (x, y, z) = \underbrace {(x_{1} y_{2} z_{3} + x_{2} y_{3} z_{1} + x_{3} y_{1} z_{2})}_{\llcorner \text {Diagonales descendantes} \gg} - \underbrace {(x_{3} y_{2} z_{1} + x_{2} y_{1} z_{3} + x_{1} y_{3} z_{2})}_{\llcorner \text {Diagonales montantes} \gg}
$$

(règle de Sarrus),

quantité que l'on note aussi $\begin{vmatrix} x_{1} & y_{1} & z_{1} \\ x_{2} & y_{2} & z_{2} \\ x_{3} & y_{3} & z_{3} \end{vmatrix}$.

Démonstration

(i)

$$
\det_{\mathscr {B}} (x, y) = \sum_{\sigma \in S_{2}} \varepsilon (\sigma) x_{\sigma (1)} y_{\sigma (2)}, \quad \text {or} S_{2} = \bigl \{\operatorname{Id}, (1 2) \bigr \}, \text {donc} \det_{\mathscr {B}} (x, y) = \underbrace {x_{1} y_{2}}_{\operatorname{Id}} - \underbrace {x_{2} y_{1}}_{(12)}.\tag{ii}
$$

(ii)

$$
\begin{array}{c} \det_{\mathcal {B}} (x, y, z) = \sum_{\sigma \in S_{3}} \varepsilon (\sigma) x_{\sigma (1)} y_{\sigma (2)} z_{\sigma (3)}, \quad \text {or} S_{3} = \bigl \{\mathrm{Id}, (1 2 3), (1 3 2), (1 3), (1 2), (2 3) \bigr \}, \text {donc}: \\ \det_{\mathcal {B}} (x, y, z) = \underbrace {x_{1} y_{2} z_{3}}_{\text {Id}} + \underbrace {x_{2} y_{3} z_{1}}_{(123)} + \underbrace {x_{3} y_{1} z_{2}}_{(132)} - \underbrace {x_{3} y_{2} z_{1}}_{(13)} - \underbrace {x_{2} y_{1} z_{3}}_{(12)} - \underbrace {x_{1} y_{3} z_{2}}_{(23)}. \end{array}
$$

Nous avons motivé l'introduction des déterminants par les notions d'aire orientée en dimension 2 et de volume orienté en dimension 3. La notion abstraite de déterminant que nous venons d'introduire est-elle a posteriori satisfaisante ? Notons $\mathcal{B}_{2}$ la base canonique de $\mathbb{R}^{2}$. Le petit carré élémentaire que $\mathcal{B}_{2}$ engendre est à nos yeux, dans le monde physique, d'aire orientée 1. Nous nous attendons donc à ce que l'application det $_{\mathcal{B}_{2}}$ soit une mesure de l'aire orientée des parallélogrammes au sens le plus intuitif du terme. Les figures ci-dessous sont particulièrement convaincantes. Rappelons au passage que l'aire d'un parallélogramme peut être calculée comme un produit « base × hauteur ».

<!-- p. 6 -->
![Figure](figures/determinants-6-p6-1.jpg)

$\left| \begin{array}{cc}0 & 2\\ \frac{3}{2} & 0 \end{array} \right| = -3$

## L5 p. 6, lignes 359-385
- Deux classes d'équivalence : Il s'agit de montrer que si $\mathcal{B}$ n'a pas la même orientation que $\mathcal{B}'$ et $\mathcal{B}''$, alors $\mathcal{B}'$ et $\mathcal{B}''$ ont la même orientation. Or en effet, si $\det_{\mathcal{B}}(\mathcal{B}') < 0$ et $\det_{\mathcal{B}}(\mathcal{B}''') < 0$, alors $\mathcal{B}'$ et $\mathcal{B}''$ ont la même orientation car $\det_{\mathcal{B}'}(\mathcal{B}''') = \det_{\mathcal{B}'}(\mathcal{B})\det_{\mathcal{B}}(\mathcal{B}''') = \frac{\det_{\mathcal{B}}(\mathcal{B}'')}{\det_{\mathcal{B}}(\mathcal{B}')} > 0$.

<!-- p. 7 -->
### 5 DÉTERMINANT D'UNE MATRICE CARRÉE

### 5.1 DÉFINITION ET PREMIÈRES PROPRIÉTÉS

Définition (Déterminant d'une matrice carrée) Soit $A \in \mathcal{M}_{n}(\mathbb{K})$. On appelle déterminant de A le déterminant de la famille de ses colonnes dans la base canonique de $K^{n}$, noté det(A) ou $\begin{vmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nn} \end{vmatrix}$ ou $\begin{vmatrix} a_{11} & \cdots & a_{1n} \\ \vdots & \ddots & \vdots \\ a_{n1} & \cdots & a_{nn} \end{vmatrix}_{[n]}$.

Par définition, donc : $\det(A) = \sum_{\sigma \in S_{n}} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i)i}$.

✗ Attention ! Seul le déterminant d'une matrice carrée est ainsi défini.

Exemple En notant $B_{n}$ la base canonique de $K^{n}$ : $\det(I_{n}) = \det_{\mathcal{B}_{n}}(\mathcal{B}_{n}) = 1$.

Théorème (Lien entre le déterminant d'une matrice carrée et celui d'une famille de vecteurs dans une base) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$, $\mathcal{B}$ une base de $E$ et $\mathcal{X}$ une famille de $n$ vecteurs de $E$. Alors $\det_{\mathcal{B}}(\mathcal{X}) = \det(\mathrm{Mat}_{\mathcal{B}}(\mathcal{X}))$.

Démonstration Les colonnes de $\mathrm{Mat}_{\mathcal{B}}(\mathcal{X})$ sont exactement les coordonnées des vecteurs de $\mathcal{X}$ dans $\mathcal{B}$ et les deux déterminants sont définis par la même formule.

Théorème (Premières propriétés du déterminant d'une matrice carrée) Soient $A, B \in \mathcal{M}_n(\mathbb{K})$.

(i) Multilinéarité par rapport aux colonnes : L'application $A \longmapsto \det(A)$ sur $\mathcal{M}_n(\mathbb{K})$ est $n$-linéaire par rapport aux colonnes de $A$.

En particulier, pour tout $\lambda \in \mathbb{K}$: $\det(\lambda A) = \lambda^n \det(A)$.

(ii) Déterminant d'un produit : $\det(AB) = \det(A) \det(B)$.

## L5 p. 7, lignes 391-486
(iv) Invariance par similitude : Deux matrices semblables de $\mathcal{M}_n(\mathbb{K})$ ont même déterminant.

(v) Invariance par transposition : $\det(A^\top) = \det(A)$.

A fortiori, l'application $A \longmapsto \det(A)$ sur $\mathcal{M}_n(\mathbb{K})$ est $n$-linéaire par rapport aux lignes de $A$.

D'après (ii) et (iii), det $_{|_{\mathrm{GL}_{n}(\mathbb{K})}}$ est un morphisme de groupes de $\mathrm{GL}_{n}(\mathbb{K})$ dans $K^{*}$.

L'invariance du déterminant par transposition signifie que dans l'expression $\sum_{\sigma\in S_{n}}\varepsilon(\sigma)\prod_{i=1}^{n}a_{\sigma(i)i}$, on peut si on le souhaite remplacer $a_{\sigma(i)i}$ par $a_{i\sigma(i)}$.

✗ Attention ! Le déterminant n'est pas linéaire. En général, pour $\lambda, \mu \in \mathbb{K}$ : $\det(\lambda A + \mu B) \neq \lambda \det(A) + \mu \det(B)$.

Démonstration Notons $\mathcal{B}_n$ la base canonique de $\mathbb{K}^n$.

(i) L'application det $\mathcal{B}_n$ est $n$ -linéaire, c'est tout!

(ii) Notons $A_{1},\ldots ,A_{n}$ les colonnes de $A$ et $B_{1},\ldots ,B_{n}$ celles de $B$. Montrons que $(C_1,\dots ,C_n)\stackrel {\varphi}{\longmapsto}\operatorname *{det}_{\mathcal{B}_n}(AC_1,\dots ,AC_n)$ est une forme $n$ -linéaire alternée de $(\mathbb{K}^n)^n$, le résultat en découlera.

- Multilinéarité : Pour tous $k \in [1, n]$, $C_k, C_k' \in \mathbb{K}^n$ et $\lambda \in \mathbb{K}$ — les autres variables étant fixées :

$$
\varphi (\dots , \lambda C_{k} + C_{k}^{\prime}, \dots) = \det_{\mathscr {B}_{n}} \big (\dots , A (\lambda C_{k} + C_{k}^{\prime}), \dots \big) = \det_{\mathscr {B}_{n}} (\dots , \lambda A C_{k} + A C_{k}^{\prime}, \dots)
$$

$$
= \lambda \det_{\mathscr {B}_{n}} (\dots , A C_{k}, \dots) + \det_{\mathscr {B}_{n}} (\dots , A C_{k}^{\prime}, \dots) = \lambda \varphi (\dots , C_{k}, \dots) + \varphi (\dots , C_{k}^{\prime}, \dots).
$$

- Caractère alterné : Si deux des colonnes $C_1, \ldots, C_n$ sont égales, $\varphi(C_1, \ldots, C_n) = 0$ car det $\mathscr{B}_n$ est alterné.

Sachant que det $\mathcal{B}_n$ est une base de la droite vectorielle des formes $n$ -linéaires alternées de $(\mathbb{K}^n)^n$ :

$$
\varphi = \varphi (\mathscr {B}_{n}) \det_{\mathscr {B}_{n}} = \det_{\mathscr {B}_{n}} (A_{1}, \dots , A_{n}) \det_{\mathscr {B}_{n}} = \det (A) \det_{\mathscr {B}_{n}},
$$

donc de

$$
\mathrm{t} (A B) = \det_{\mathscr {B}_{n}} \left(A B_{1}, \dots , A B_{n}\right) = \varphi \left(B_{1}, \dots , B_{n}\right) = \det (A) \det_{\mathscr {B}_{n}} \left(B_{1}, \dots , B_{n}\right) = \det (A) \det (B).
$$

<!-- p. 8 -->
(iii) Pour les familles de vecteurs, le résultat a été démontré dans les paragraphes précédents et $A$ est inversible si et seulement si la famille de ses colonnes est une base de $\mathbb{K}^n$.

(iv) Pour tous $A \in \mathcal{M}_n(\mathbb{K})$ et $P \in \mathrm{GL}_n(\mathbb{K})$, $\det(P^{-1}AP) = \det(P)^{-1} \det(A) \det(P) = \det(A)$ d'après (ii) et (iii).

(v) On veut montrer que $\sum_{\sigma\in S_{n}}\varepsilon(\sigma)\prod_{i=1}^{n}a_{\sigma(i)i}=\sum_{\sigma\in S_{n}}\varepsilon(\sigma)\prod_{i=1}^{n}a_{i\sigma(i)}$. On effectue ci-dessous le changement d'indice $j=\sigma(i)$ associé à la bijection $\sigma$, puis le changement d'indice $\varphi=\sigma^{-1}$ associé à la bijection $\sigma\longmapsto\sigma^{-1}$ de $S_{n}$ sur $S_{n}$ (de réciproque elle-même). Remarquons par ailleurs que pour tout $\varphi\in S_{n},\;\varepsilon(\varphi)=\pm1$ donc $\varepsilon(\varphi^{-1})=\varepsilon(\varphi)^{-1}=\varepsilon(\varphi)$.

$$
\sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i) i} \stackrel {{j = \sigma (i)}} {{=}} \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{j = 1}^{n} a_{j \sigma^{-1} (j)} \stackrel {{\varphi = \sigma^{-1}}} {{=}} \sum_{\varphi \in S_{n}} \varepsilon \bigl (\varphi^{-1} \bigr) \prod_{j = 1}^{n} a_{j \varphi (j)} = \sum_{\varphi \in S_{n}} \varepsilon (\varphi) \prod_{j = 1}^{n} a_{j \varphi (j)} = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{i \sigma (i)}.
$$

### 5.2 DÉTERMINANT D'UNE MATRICE TRIANGULAIRE PAR BLOCS

Théorème (Déterminant d'une matrice triangulaire par blocs) Pour tous $A_{1} \in \mathcal{M}_{p_{1}}(\mathbb{K}), \ldots, A_{r} \in \mathcal{M}_{p_{r}}(\mathbb{K})$ :

$$
\left| \begin{array}{cccc} A_{1} & \times & \dots & \times \\ & \ddots & \ddots & \vdots \\ & & \ddots & \times \\ & & & A_{r} \end{array} \right| = \left| \begin{array}{cccc} A_{1} & & & \\ \times & \ddots & & \\ \vdots & \ddots & \ddots & \\ \times & \dots & \times & A_{r} \end{array} \right| = \det (A_{1}) \ldots \det (A_{r}).
$$

En particulier, le déterminant d'une matrice triangulaire est le produit de ses coefficients diagonaux.

Démonstration L'invariance par transposition permet de ne travailler qu'avec des matrices triangulaires supérieures par blocs.

- Cas d'une matrice triangulaire tout court : Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ triangulaire supérieure. Dans la relation $\det(A) = \sum_{\sigma \in S_{n}} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i)i}$, si le terme associé à une permutation $\sigma$ est non nul, alors $a_{\sigma(i)i} \neq 0$ pour tout $i \in [[1, n]]$, donc $\sigma(i) \leqslant i$, mais nous montrons ci-dessous par récurrence forte qu'en réalité $\sigma(i) = i$.

Initialisation: $\sigma(1) = 1$ car $\sigma(1) \leqslant 1$ et $\sigma(1) \in [1, n]$.

Hérédité : Soit $i \in [1, n-1]$. On suppose que $\sigma(j) = j$ pour tous $j \in [1, i]$. Que vaut $\sigma(i+1)$ ? Nous savons d'une part que $\sigma(i+1) \leqslant i+1$, mais aussi d'autre part que $\sigma(i+1) \notin [1, i]$ par hypothèse de récurrence et injectivité de $\sigma$, donc $\sigma(i+1) = i+1$.

En d'autres termes, si le terme associé à une permutation $\sigma$ est non nul dans la définition de $\det(A)$, forcément $\sigma = \text{Id}$. Comme voulu: $\det(A) = \varepsilon(\text{Id}) \prod_{i=1}^{n} a_{\text{Id}(i)i} = a_1 \ldots a_n$.

- Cas d'une matrice triangulaire par blocs : Prouvons le résultat pour $r=2$, le cas général s'en déduit par récurrence. Fixons $A\in\mathcal{M}_{p}(\mathbb{K})$, $B\in\mathcal{M}_{q}(\mathbb{K})$ et $X\in\mathcal{M}_{p,q}(\mathbb{K})$, et notons $\mathcal{B}_{p}$ (resp. $\mathcal{B}_{q}$ ) la base canonique de $\mathbb{K}^{p}$ (resp. $\mathbb{K}^{q}$ ). On veut montrer que $\begin{vmatrix}A&X\\0&B\end{vmatrix}=\det(A)\det(B)$.

En notant $M$ la matrice de colonnes $M_1, \ldots, M_p$, l'application $(M_1, \ldots, M_p) \stackrel{\varphi}{\longmapsto} \left| \begin{array}{cc} M & X \\ 0 & B \end{array} \right|$ est une forme $p$ -linéaire alternée de $\mathbb{K}^p$, donc $\varphi = \varphi(\mathcal{B}_p) \det_{\mathcal{B}_p}$. En particulier, en notant $A_1, \ldots, A_p$ les colonnes de $A$ :

$$
\left| \begin{array}{cc} A & X \\ 0 & B \end{array} \right| = \varphi (A_{1}, \ldots , A_{p}) = \varphi (\mathcal {B}_{p}) \det_{\mathcal {B}_{p}} (A_{1}, \ldots , A_{p}) = \left| \begin{array}{cc} I_{p} & X \\ 0 & B \end{array} \right| \det (A).
$$

De même, en notant $N$ la matrice de lignes $N_{1},\ldots ,N_{q}$, l'application $(N_{1},\ldots ,N_{q})\stackrel {\psi}{\longmapsto}\left| \begin{array}{cc}I_{p} & X\\ 0 & N \end{array} \right|$ est une forme $q$ -linéaire alternée de $\mathbb{K}^q$, donc $\psi = \psi (\mathcal{B}_q)\det_{\mathcal{B}_q}$. En particulier, en notant $B_{1},\ldots ,B_{q}$ les lignes de $B$ :

$$
\left| \begin{array}{cc} A & X \\ 0 & B \end{array} \right| = \det (A) \left| \begin{array}{cc} I_{p} & X \\ 0 & B \end{array} \right| = \det (A) \psi (B_{1}, \ldots , B_{q}) = \det (A) \psi (\mathcal {B}_{q}) \det_{\mathcal {B}_{q}} (B_{1}, \ldots , B_{q}) = \det (A) \det (B) \left| \begin{array}{cc} I_{p} & X \\ 0 & I_{q} \end{array} \right|,
$$

or la matrice $\begin{pmatrix} I_{p} & X \\ 0 & I_{q} \end{pmatrix}$ est vraiment triangulaire de déterminant 1, donc $\begin{vmatrix} A & X \\ 0 & B \end{vmatrix} = \det(A) \det(B)$.

Exemple

$$
\left| \begin{array}{ccc} 2 & 4 & 7 \\ 0 & 1 & 3 \\ 0 & 0 & -1 \end{array} \right| = 2 \times 1 \times (-1) = -2 \qquad \text {et} \qquad \left| \begin{array}{cccc} 2 & 4 & -2 & 3 \\ 3 & -1 & 2 & 5 \\ 0 & 0 & 4 & 1 \\ 0 & 0 & 1 & 0 \end{array} \right| = \left| \begin{array}{cc} 2 & 4 \\ 3 & -1 \end{array} \right| \times \left| \begin{array}{cc} 4 & 1 \\ 1 & 0 \end{array} \right| = (-1 4) \times (-1) = 14.
$$

<!-- p. 9 -->

## L6 p. 2, lignes 101-129
$$
\left| \begin{array}{c c c c c} \left( \begin{array}{ccccc} 1 & 2 & 3 & 4 & 5 \\ 4 & 1 & 5 & 3 & 2 \end{array} \right) = ( \begin{array}{cc} 1 & 2 \end{array} ) ( \begin{array}{cc} 1 & 4 \end{array} ) ( \begin{array}{cc} 4 & 3 \end{array} ) ( \begin{array}{cc} 3 & 5 \end{array} ) = ( \begin{array}{cc} 1 & 2 \end{array} ) ( \begin{array}{cc} 1 & 2 \end{array} ) ( \begin{array}{cc} 4 & 3 \end{array} ) ( \begin{array}{cc} 3 & 1 \end{array} ) ( \begin{array}{cc} 2 & 5 \end{array} ) ( \begin{array}{cc} 3 & 2 \end{array} ) \end{array} \right.
$$

On appelle signature l'application $\varepsilon : \mathfrak{S}_n \to \{-1, 1\}$ définie par $\varepsilon(\sigma) = 1$ si le nombre de transpositions dans une décomposition de $\sigma$ est pair, $\varepsilon(\sigma) = -1$ sinon. La signature est un morphisme de groupes.

<!-- p. 3 -->
### Définition 5.5

Pour toute famille $\mathcal{F}$ de $n$ vecteurs de $E$ de matrice $A$ dans une base $\mathcal{B}$ de $E$, on appelle déterminant de $\mathcal{F}$ dans la base $\mathcal{B}$ le scalaire :

$$
\det_{\mathcal {B}} (\mathcal {F}) = \sum_{\sigma \in \mathfrak {S}_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i), i}
$$

### Théorème 5.6

Pour une base $\mathcal{B}$ de $E$, $\operatorname{det}_{\mathcal{B}}$ est l'unique forme $n$ -linéaire alternée sur $E$ vérifiant de plus $\operatorname{det}_{\mathcal{B}}(\mathcal{B}) = 1$.

On montre en fait que les formes n-linéaires alternées sont toutes proportionnelles et qu'une seule d'entre elles prend la valeur 1 en B : c'est l'application « déterminant dans la base B ».

Théorème 5.7 : Bases et déterminant

Soient $\mathcal{F}=(u_{1},\ldots,u_{n})$ une famille de $n$ vecteurs de $E$ et $\mathcal{B}$, $\mathcal{B}'$ deux bases de $E$.

- Formule de changement de base: $\operatorname{det}_{\mathcal{B}}(\bullet) = \operatorname{det}_{\mathcal{B}}(\mathcal{B}') \times \operatorname{det}_{\mathcal{B}'}(\bullet)$

- Caractérisation d'une base :

## L6 p. 3, lignes 137-161
On notera la proportionnalité des deux applications det $_{B}$ et det $_{B'}$ : elles sont identiques, à une constante multiplicative près.

On dit que les bases $\mathcal{B}$ et $\mathcal{B}'$ définissent la même orientation si, et seulement si, $\det_{\mathcal{B}}(\mathcal{B}') > 0$. On définit de la sorte une relation d'équivalence (elle est en particulier bien symétrique).

B – Déterminant d'une matrice carrée

1 – Définition et premières propriétés

Définition 5.8

Soit $A \in \mathcal{M}_n(\mathbb{K})$. On appelle déterminant de $A$ le scalaire :

$$
\det (A) = \sum_{\sigma \in \mathfrak {S}_{n}} \varepsilon (\sigma) \prod_{i = 1}^{n} a_{\sigma (i), i}
$$

Le déterminant de A est le déterminant dans la base canonique de $K^{n}$ de la famille de ses vecteurs colonnes. On remarquera que $\det(A)$ est un « polynôme en les coefficients de la matrice », cette observation sera par la suite riche de conséquences.

Théorème 5.9

Soient $A, B \in \mathcal{M}_n(\mathbb{K})$ et $\lambda \in \mathbb{K}$.

(i) le déterminant est n-linéaire par rapport aux colonnes. En particulier, $\det(\lambda A) = \lambda^{n} \det(A)$.

(ii) $\det(AB)=\det(A)\times\det(B).$

## L6 p. 4, lignes 172-196
### 2 – Calcul pratique d'un déterminant

Commençons par le plus simple, le cas des matrices triangulaires (et donc, parmi elles, les matrices diagonales).

— Proposition 5.10 : Déterminant triangulaire

Si $A \in \mathcal{M}_{n}(\mathbb{K})$ est triangulaire alors $\det(A) = a_{1,1} \times a_{2,2} \times \cdots \times a_{n,n}$.

### Démonstration

Supposons $A$ triangulaire, mettons triangulaire supérieure. Par définition, $\det(A) = \sum_{\sigma \in \mathfrak{S}_n} \varepsilon(\sigma) \prod_{i=1}^{n} a_{\sigma(i),i}$. Le produit est nul dès lors qu'il existe $i_0$ tel que $\sigma(i_0) > i_0$. On montre par récurrence que :

$$
\forall i \in [ [ 1, n ] ], \quad \sigma (i) \leqslant i \quad \Longrightarrow \quad \forall i \in [ [ 1, n ] ], \quad \sigma (i) = i \quad c^{\prime} \text { est - à - dire } \quad \sigma = \text { id }
$$

Ainsi, $\det(A)=\varepsilon(\mathrm{id})\prod_{i=1}^{n}a_{\mathrm{id}(i),i}=a_{1,1}\times a_{2,2}\times\cdots\times a_{n,n}.$

On généralise ce résultat aux déterminants triangulaires par blocs. Ce résultat est utilisé à tour de bras dès lors qu'il est question de sous-espaces stables.

**Théorème 5.11 : Déterminant triangulaire par blocs**

Soit A une matrice triangulaire par blocs, c'est-à-dire de la forme :

$$

## L9 p. 6, lignes 278-594
Exo 26.3

Point méthode Pour déterminer la signature d'une permutation, il suffit donc de la décomposer en un produit de cycles.

### II Formes p-linéaires alternées

Dans cette partie, E désigne un K-espace vectoriel.

### 1 Formes 2-linéaires ou bilinéaires

**Définition 3**

Une forme 2-linéaire ou bilinéaire sur E est une application f de $E \times E$ dans K telle que :

1. pour tout x fixé dans E, l'application $E \longrightarrow \mathbb{K}$ soit linéaire;

$$
y \longmapsto f (x, y)
$$

2. pour tout y fixé dans E, l'application $E \longrightarrow K$ soit linéaire.

$$
x \longmapsto f (x, y)
$$

<!-- p. 7 -->
Ex. 4. L'application :

$$
\begin{array}{ccc} \mathbb {R}^{2} \times \mathbb {R}^{2} & \longrightarrow & \mathbb {R} \\ \big ((x_{1}, x_{2}), (y_{1}, y_{2}) \big) & \longmapsto & x_{1} y_{1} + x_{2} y_{2} \end{array}
$$

est une forme bilinéaire sur $IR^{2}$, qui définit le produit scalaire usuel sur $IR^{2}$.

De la même manière, l'application :

$$
\begin{array}{r c l} \mathbb {R}^{3} \times \mathbb {R}^{3} & \longrightarrow & \mathbb {R} \\ \big ((x_{1}, x_{2}, x_{3}), (y_{1}, y_{2}, y_{3}) \big) & \longmapsto & x_{1} y_{1} + x_{2} y_{2} + x_{3} y_{3} \end{array}
$$

est une forme bilinéaire sur $IR^{3}$, qui définit le produit scalaire usuel sur $IR^{3}$.

Ex. 5. Si E est de dimension 2 et $(e_{1}, e_{2})$ une base de E, l'application suivante est une forme bilinéaire sur E :

$$
\left(x_{1} e_{1} + x_{2} e_{2}, y_{1} e_{1} + y_{2} e_{2}\right) \longmapsto x_{1} y_{2} - x_{2} y_{1}.
$$

Ex. 6. Soit $q$ un entier naturel non nul. L'application suivante est une forme bilinéaire sur $\mathcal{M}_{q}(\mathbb{K})$ :

$$
\begin{array}{r c l} \left(\mathcal {M}_{q} (\mathbb {K})\right)^{2} & \longrightarrow & \mathbb {K} \\ (A, B) & \longmapsto & \operatorname{tr} (A B). \end{array}
$$

Ex. 7. L'application qui, à tout couple $(f,g)$ de fonctions continues sur $[0,1]$ à valeurs dans $\mathbb{R}$, associe $\int_0^1 f(t)g(t)\mathrm{d}t$, est une forme bilinéaire sur $\mathcal{C}^0 ([0,1],\mathbb{R})$.

### Expression d'une forme bilinéaire dans une base de E

On suppose $E$ de dimension $n$ muni d'une base $(e_i)_{1 \leqslant i \leqslant n}$. Soit $f$ une forme bilinéaire sur $E$.

- Si $u$ et $v$ sont des vecteurs de $E$, il existe des familles de scalaires $(a_i)_{1 \leqslant i \leqslant n}$ et $(b_i)_{1 \leqslant i \leqslant n}$ telles que :

$$
u = \sum_{i = 1}^{n} a_{i} e_{i} \quad \text { et } \quad v = \sum_{i = 1}^{n} b_{i} e_{i}.
$$

Alors, on a :

$$
\begin{array}{r l} & f (u, v) = f \bigg (\sum_{k = 1}^{n} a_{k} e_{k}, \sum_{\ell = 1}^{n} b_{\ell} e_{\ell} \bigg) \\ & \qquad = \sum_{k = 1}^{n} a_{k} f \bigg (e_{k}, \sum_{\ell = 1}^{n} b_{\ell} e_{\ell} \bigg) \\ & \qquad = \sum_{k = 1}^{n} a_{k} \left(\sum_{\ell = 1}^{n} b_{\ell} f (e_{k}, e_{\ell})\right) = \sum_{k = 1}^{n} \sum_{\ell = 1}^{n} a_{k} b_{\ell} f (e_{k}, e_{\ell}). \end{array}
$$

- Réciproquement, si $(y_{i,j})_{(i,j)\in [[1,n]]^2}$ est une famille de scalaires, l'application :

$$
\left(\sum_{i = 1}^{n} a_{i} e_{i}, \sum_{j = 1}^{n} b_{j} e_{j}\right) \longmapsto \sum_{(i, j) \in [ [ 1, n ] ]^{2}} a_{i} b_{j} y_{i, j}
$$

est une forme bilinéaire sur E.

<!-- p. 8 -->
### 2 Formes p-linéaires

Soit $p \in IN^{*}$.

**Définition 4**

Une forme $p$ -linéaire sur $E$ est une application $f$ de $E^p$ dans $\mathbb{K}$ telle que, pour toute famille $(u_1, \ldots, u_p) \in E^p$ et pour tout $i \in [1, p]$, l'application :

$$
\begin{array}{r c l} E & \longrightarrow & \mathbb {K} \\ x & \longmapsto & f (u_{1}, \ldots , u_{i - 1}, x, u_{i + 1}, \ldots , u_{p}) \end{array}
$$

soit une application linéaire.

Ex. 8. Soit $f_{1},\ldots,f_{p}$ des formes linéaires sur $E$. Alors l'application :

$$
\begin{array}{r c l} E^{p} & \longrightarrow & \mathbb {K} \\ (x_{1}, \ldots , x_{p}) & \longmapsto & \prod_{k = 1}^{p} f_{k} (x_{k}) \end{array}
$$

est une forme $p$ -linéaire sur $E$.

### Expression d'une forme p-linéaire en dimension finie

On suppose $E$ de dimension $n$ muni d'une base $\mathcal{B}=(e_{i})_{1\leqslant i\leqslant n}$.

Proposition 11

Soit f une forme p-linéaire sur E et  $u_{1},\ldots,u_{p}$  des vecteurs de E, que l'on écrit dans la base B:

$\forall j\in[1,p]\quad u_{j}=\sum_{i=1}^{n}a_{i,j}e_{i}.$

Alors, on a :

$f(u_{1},\ldots,u_{p})=\sum_{(i_{1},\ldots,i_{p})\in[1,n]^{p}}a_{i_{1},1}\ldots a_{i_{p},p}f(e_{i_{1}},\ldots,e_{i_{p}}).$

Démonstration page 1006

Remarque Si $(y_{\varphi})_{\varphi \in [[1,n]]^{[1,p]}}$ est une famille de scalaires, l'application suivante est une forme $p$ -linéaire sur $E$ :

$$
\left(\sum_{i = 1}^{n} a_{i, 1} e_{i}, \dots , \sum_{i = 1}^{n} a_{i, p} e_{i}\right) \longmapsto \sum_{\varphi \in [ [ 1, n ] ]^{[ [ 1, p ] ]}} a_{\varphi (1), 1} \dots a_{\varphi (p), p} y_{\varphi}.
$$

### 3 Formes n-linéaires alternées en dimension n

Soit $n \in \mathbb{N}^*$. On suppose $E$ de dimension $n$.

**Définition 5**

Une forme $n$ -linéaire $f$ sur $E$ est dite alternée si, pour tout $(u_1, \ldots, u_n) \in E^n$ et pour tout $(i, j) \in [1, n]^2$ avec $i \neq j$, on a :

$$
u_{i} = u_{j} \Longrightarrow f (u_{1}, \dots , u_{n}) = 0.
$$

<!-- p. 9 -->
### Proposition 12

Si $f$ est une forme $n$ -linéaire alternée, alors elle est antisymétrique, c'est-à-dire qu'elle vérifie, pour tout $(u_{1},\ldots,u_{n})\in E^{n}$ et pour tout $(i,j)\in\mathbb{N}^{2}$ tel que $1\leqslant i<j\leqslant n$ :

$$
f(u_{1},\ldots ,u_{i},\ldots u_{j},\ldots ,u_{n}) = -f(u_{1},\ldots ,u_{j},\ldots ,u_{i},\ldots ,u_{n}).\\ i\text{-ème} \quad j\text{-ème}\qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad i\text{-ème} \quad j\text{-ème}
$$

(Démonstration page 1006)

Principe de démonstration. Pour un n-uplet $(u_{1},\ldots,u_{n})$ de $E^{n}$ tel que $u_{i}=u_{j}$ avec i<j, calculer $f(u_{1},\ldots,\underbrace{u_{i}+u_{j}}_{i-\text{ème}},\ldots,\underbrace{u_{j}+u_{i}}_{j-\text{ème}},\ldots,u_{n})$.

Remarque La réciproque est vraie. Soit en effet $f$ une forme $n$ -linéaire antisymétrique. Si $(u_{1},\ldots,u_{n})\in E^{n}$ et $1\leqslant i<j\leqslant n$ sont tels que $u_{i}=u_{j}$, alors:

$$
f(u_{1},\ldots ,u_{i},\ldots ,u_{j},\ldots ,u_{n}) = -f(u_{1},\ldots ,u_{j},\ldots ,u_{i},\ldots ,u_{n}).\\ i\text{-ème} \quad j\text{-ème}\qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \text{$i$ -ème $\qquad$ $j$ -ème}
$$

Par ailleurs, puisque $u_{i} = u_{j}$ :

$$
f(u_{1},\ldots ,u_{i},\ldots ,u_{j},\ldots ,u_{n}) = f(u_{1},\ldots ,u_{j},\ldots ,u_{i},\ldots ,u_{n}).\\ \underset {i\text{-ème}}{\uparrow}\quad \underset {j\text{-ème}}{\uparrow}\quad \underset {i\text{-ème}}{\uparrow}\quad \underset {j\text{-ème}}{\uparrow}
$$

On en déduit que $f(u_{1},\ldots,u_{i},\ldots u_{j},\ldots,u_{n})=0$, ce qui prouve que f est alternée.

### 4 Propriétés des formes n-linéaires alternées

La proposition 12 implique que, si $f$ est une forme $n$ -linéaire alternée sur $E$, alors, pour toute transposition $\tau \in S_n$ et pour tout $(u_1, \ldots, u_n) \in E^n$, on a $f(u_{\tau(1)}, \ldots, u_{\tau(n)}) = -f(u_1, \ldots, u_n)$, c'est-à-dire :

$$
f (u_{\tau (1)}, \dots , u_{\tau (n)}) = \varepsilon (\tau) f (u_{1}, \dots , u_{n}),
$$

où $\varepsilon(\tau)$ désigne la signature de $\tau$.

Comme toute permutation s'écrit comme un produit de transpositions, en utilisant le corollaire 9 de la page 986, on obtient la proposition suivante.

Proposition 13

Soit $f$ une forme $n$ -linéaire alternée sur $E$ et $\sigma \in S_n$. Alors :

$$
\forall (u_{1}, \dots , u_{n}) \in E^{n} f (u_{\sigma (1)}, \dots , u_{\sigma (n)}) = \varepsilon (\sigma) f (u_{1}, \dots , u_{n}).
$$

Démonstration. Soit $\sigma' \in S_n$, $\tau$ une transposition de $[1, n]$ et $(u_1, \ldots, u_n) \in E^n$. Pour tout $i \in [1, n]$, notons $v_i = u_{\sigma'(i)}$. Alors:

$$
\begin{array}{r l} & f (u_{\sigma^{\prime} (1)}, \ldots , u_{\sigma^{\prime} (n)}) = f (v_{1}, \ldots , v_{n}) \\ & \qquad = -f (v_{\tau (1)}, \ldots , v_{\tau (n)}) \\ & \qquad = -f (u_{\sigma^{\prime} \tau (1)}, \ldots , u_{\sigma^{\prime} \tau (n)}). \end{array}
$$

On démontre ensuite le résultat par récurrence sur le nombre de facteurs apparaissant dans une décomposition de $\sigma$ en produit de transpositions.

<!-- p. 10 -->
### Chapitre 26. Déterminants

### Proposition 14

Soit $f$ une forme $n$ -linéaire alternée sur $E$. Si $(u_1, \ldots, u_n)$ est une famille liée de vecteurs de $E$, alors $f(u_1, \ldots, u_n) = 0$.

.Démonstration page 1006.

Principe de démonstration. La famille étant liée, un des vecteurs est combinaison linéaire des autres. On utilise alors le caractère « n -linéaire alterné » de f.

### Çorollaire 15

Étant donné une forme $n$ -linéaire alternée $f$ sur $E$ et $(u_1, \ldots, u_n) \in E^n$, le scalaire $f(u_1, \ldots, u_n)$ est inchangé si l'on ajoute à l'un des vecteurs de la famille une combinaison linéaire des autres.

.Démonstration page 1007.

### 5 Expression d'une forme n-linéaire alternée

Soit $E$ un espace vectoriel de dimension $n$ muni d'une base $(e_{1},\ldots ,e_{n})$. Soit $\varphi$ une forme $n$ -linéaire alternée sur $E$ et $u_{1},\ldots ,u_{n}$ des vecteurs de $E$. On peut écrire :

$$
\forall j \in [ [ 1, n ] ] \quad u_{j} = \sum_{i = 1}^{n} a_{i, j} e_{i} \quad \text { avec } \quad (a_{i, j})_{1 \leqslant i, j \leqslant n} \in \mathcal {M}_{n} (\mathbb {K}).
$$

Alors on a, d'après la proposition 11 de la page 988 :

$$
\begin{array}{l} \varphi (u_{1}, \ldots , u_{n}) = \sum_{(i_{1}, \ldots , i_{n}) \in [ [ 1, n ] ]^{n}} a_{i_{1}, 1} \ldots a_{i_{n}, n} \varphi (e_{i_{1}}, \ldots , e_{i_{n}}) \\ = \sum_{\sigma \in [ [ 1, n ] ]^{[ [ 1, n ] ]}} a_{\sigma (1), 1} \ldots a_{\sigma (n), n} \varphi (e_{\sigma (1)}, \ldots , e_{\sigma (n)}) \\ = \sum_{\sigma \in S_{n}} a_{\sigma (1), 1} \ldots a_{\sigma (n), n} \varphi (e_{\sigma (1)}, \ldots , e_{\sigma (n)}), \end{array}
$$

la dernière égalité venant du fait que, lorsque $\sigma$ n'est pas bijective, la famille $(e_{\sigma(1)},\ldots,e_{\sigma(n)})$ possède au moins deux vecteurs égaux et alors son image par l'application $n$ -linéaire alternée $\varphi$ est nulle.

La proposition 13 de la page précédente nous donne alors :

$$
\varphi (u_{1}, \dots , u_{n}) = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) a_{\sigma (1), 1} \dots a_{\sigma (n), n} \varphi (e_{1}, \dots , e_{n}).\tag{*}
$$

(*)

<!-- p. 11 -->
## III Déterminant d'une famille de vecteurs

Dans cette partie, E désigne un K-espace vectoriel de dimension finie notée n.

### 1 Définition

L'héorème 16

Soit $(e_1, \ldots, e_n)$ une base de $E$.

- Il existe une unique forme $n$-linéaire alternée $\varphi_0$ sur $E$ telle que:

$\varphi_0(e_1, \ldots, e_n) = 1$.

- Toute forme $n$-linéaire alternée sur $E$ est proportionnelle à $\varphi_0$.

Démonstration page 1007

Principe de démonstration. La démonstration de l'existence n'est pas exigible. Pour l'unicité et le deuxième point, utiliser l'expression d'une forme $n$-linéaire alternée.

**Définition 6**

Soit $\mathcal{B}$ une base de $E$ et $\varphi_0$ l'unique forme $n$-linéaire alternée sur $E$ telle que $\varphi_0(\mathcal{B}) = 1$. Si $(u_1, \ldots, u_n)$ est une famille de vecteurs de $E$, le scalaire $\varphi_0(u_1, \ldots, u_n)$ s'appelle déterminant de la famille de vecteurs $(u_1, \ldots, u_n)$ par rapport à la base $\mathcal{B}$ et se note $\det_{\mathcal{B}}(u_1, \ldots, u_n)$. On note $\det_{\mathcal{B}}$ l'application de $E^n$ dans $\mathbb{K}$ définie par :

$$
(u_{1}, \dots , u_{n}) \mapsto \det_{\mathcal {B}} (u_{1}, \dots , u_{n}).
$$

En reprenant la formule (*) de la page ci-contre, on obtient la proposition suivante.

Proposition 17

Soit $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$ et $u_1, \ldots, u_n$ des vecteurs de $E$, que l'on écrit dans la base $\mathcal{B}$:

$\forall j \in [1, n] \quad u_j = \sum_{i=1}^{n} a_{i,j} e_i$.

Alors, on a:

$\det_{\mathcal{B}}(u_1, \ldots, u_n) = \sum_{\sigma \in S_n} \varepsilon(\sigma) a_{\sigma(1),1} a_{\sigma(2),2} \ldots a_{\sigma(n),n}$.

Reprenons les notations de la proposition précédente :

Ex. 9. Pour $n = 2$, $\det_{\mathcal{B}}(u_1, u_2) = a_{1,1}a_{2,2} - a_{1,2}a_{2,1}$.

On notera $\det_{\mathcal{B}}(u_{1},u_{2})=\left|\begin{matrix}a_{1,1}&a_{1,2}\\ a_{2,1}&a_{2,2}\end{matrix}\right|$.

Ex. 10. Pour n = 3 :

$$
\begin{array}{r l} \det_{\mathcal {B}} (u_{1}, u_{2}, u_{3}) = & a_{1, 1} a_{2, 2} a_{3, 3} + a_{1, 2} a_{2, 3} a_{3, 1} + a_{1, 3} a_{2, 1} a_{3, 2} \\ & -a_{1, 1} a_{2, 3} a_{3, 2} - a_{1, 2} a_{2, 1} a_{3, 3} - a_{1, 3} a_{2, 2} a_{3, 1}. \end{array}
$$

Ce résultat se retrouve facilement grâce à la règle de Sarrus de la page 995, mais on peut souvent s'en passer en pratique.

<!-- p. 12 -->
### 2 Propriétés

En reprenant les propriétés des formes n-linéaires alternées de la page 989, on obtient les deux propositions suivantes.

Proposition 18

Soit B une base de E. Pour tout  $\sigma\in S_{n}$  et pour tout  $(u_{1},\ldots,u_{n})\in E^{n}$, on a :

$\det_{\mathcal{B}}(u_{\sigma(1)},\ldots,u_{\sigma(n)})=\varepsilon(\sigma)\det_{\mathcal{B}}(u_{1},\ldots,u_{n}).$

**Proposition 19**

Soit B une base de E et $(u_{1},\ldots,u_{n})\in E^{n}$. Le scalaire $\det_{\mathcal{B}}(u_{1},\ldots,u_{n})$ est in-changé si l'on ajoute à l'un des vecteurs une combinaison linéaire des autres.

Proposition 20

Soit B et B' deux bases de E.

## L9 p. 13, lignes 660-704
Remarque De même, si $A$, $B$, $C$, $D$ sont quatre points de l'espace $\mathbb{R}^3$ qu'on munit de sa base canonique notée $\mathcal{B}$, alors $\det_{\mathcal{B}}(\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD})$ est appelé volume orienté du parallélépipède construit sur les trois vecteurs $\overrightarrow{AB},\overrightarrow{AC},\overrightarrow{AD}$.

### IV Déterminant d'un endomorphisme

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n \geqslant 1$.

### 1 Définition

**Proposition 23**

Soit $f \in \mathcal{L}(E)$. Il existe alors un unique scalaire $\lambda$, appelé déterminant de $f$, tel que pour toute base $\mathcal{B}$ de $E$ et pour tout $(u_1, \ldots, u_n) \in E^n$, on ait :

$$
\det_{\mathcal {B}} \bigl (f (u_{1}), \dots , f (u_{n}) \bigr) = \lambda \det_{\mathcal {B}} (u_{1}, \dots , u_{n}).
$$

Le déterminant de $f$ se note $\det(f)$ et, pour toute base $\mathcal{B}$ de $E$, on a :

Exo 26.5

$$
\det (f) = \det_{\mathcal {B}} \bigl (f (\mathcal {B}) \bigr).
$$

-Démonstration page 1008.

Ex. 11. Comme $\operatorname{det}_{\mathcal{B}}(\mathcal{B}) = 1$, on obtient que $\operatorname{det} \operatorname{Id}_E = 1$.

Ex. 12. Soit $\sigma \in S_n$ et $\mathcal{B}$ une base de $E$. L'endomorphisme de $E$ défini par :

$$
\forall i \in [ [ 1, n ] ] \quad f (e_{i}) = e_{\sigma (i)}
$$

a pour déterminant $\det f = \det_{\mathcal{B}}(e_{\sigma(1)}, e_{\sigma(2)}, \ldots, e_{\sigma(n)}) = \varepsilon(\sigma)$.

<!-- p. 14 -->
### 2 Propriétés

Proposition 24

## L9 p. 14, lignes 748-788
### Remarque

L'application det induit donc un morphisme de groupes de $(\mathcal{GL}(E),\times)$ vers $(\mathbb{K}^{*},\times)$

<!-- p. 15 -->
## V Déterminant d'une matrice carrée

Soit $n \in N^{*}$ et E un K-espace vectoriel de dimension n.

### 1 Définition

**Définition 7**

Pour $A \in \mathcal{M}_{n}(\mathbb{IK})$, on appelle déterminant de $A$, et l'on note $\det(A)$, le déterminant de la famille de ses vecteurs colonnes dans la base canonique de $\mathbb{IK}^{n}$.

Notation Si $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$, le déterminant de A se note :

$$
\det A = \left| \begin{array}{ccccc} a_{1, 1} & \dots & a_{1, j} & \dots & a_{1, n} \\ \vdots & & \vdots & & \vdots \\ a_{i, 1} & \dots & a_{i, j} & \dots & a_{i, n} \\ \vdots & & \vdots & & \vdots \\ a_{n, 1} & \dots & a_{n, j} & \dots & a_{n, n} \end{array} \right|.
$$

**Proposition 26**

Si $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$ est une matrice carrée de taille $n$, on a :

Exo 26.6

$$
\det A = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) a_{\sigma (1), 1} a_{\sigma (2), 2} \dots a_{\sigma (n), n}.
$$

Démonstration. C'est la formule démontrée à la page 1007.

Ex. 14.

$$

## L9 p. 15, lignes 803-839
![Figure](figures/determinants-10-p15-5.jpg)

<!-- p. 16 -->
### Chapitre 26. Déterminants

**Corollaire 27**

Si $(u_{1},\ldots ,u_{n})$ est une famille de $n$ vecteurs de $E$ dont $A$ est la matrice dans une base $\mathcal{B}$, alors $\det A = \det_{\mathcal{B}}(u_1,\dots,u_n)$.

Démonstration. Ce résultat est une conséquence de la formule trouvée dans la démonstration du théorème 16 de la page 991.

Ex. 16. Si D est la matrice diagonale d'éléments diagonaux $\lambda_{1},\ldots,\lambda_{n}$, on a :

$$
\det D = \prod_{i = 1}^{n} \lambda_{i}.
$$

En effet, si l'on note $\mathcal{B} = (e_1, \ldots, e_n)$ la base canonique de $\mathbb{K}^n$, $D$ est la matrice de la famille $(\lambda_1 e_1, \ldots, \lambda_n e_n)$ par rapport à la base $\mathcal{B}$ et l'on a donc :

$$
\begin{array}{l} \det D = \det_{\mathcal {B}} (\lambda_{1} e_{1}, \ldots , \lambda_{n} e_{n}) \\ \qquad = \left(\prod_{i = 1}^{n} \lambda_{i}\right) \det_{\mathcal {B}} (e_{1}, \ldots , e_{n}) = \prod_{i = 1}^{n} \lambda_{i}. \end{array}
$$

En particulier, det $I_{n}=1$.

**Proposition 28**

Soit $f \in \mathcal{L}(E)$ et $\mathcal{B} = (e_i)_{1 \leqslant i \leqslant n}$ une base de $E$. Si $A$ est la matrice de $f$ dans la base $\mathcal{B}$, alors $\det f = \det A$.

Démonstration. Par définition de la matrice d'un endomorphisme dans une base, on a :

## L9 p. 16, lignes 874-936
Utiliser une propriété similaire démontrée pour les endomorphismes.

<!-- p. 17 -->
### Remarque

L'application det induit donc un morphisme de groupes de $(\mathcal{GL}_n(\mathbb{K}),\times)$ vers $(\mathbb{K}^*,\times)$

### Proposition 31

L'application qui à une matrice carrée de taille n associe son déterminant est une forme n-linéaire alternée sur l'espace vectoriel des matrices lignes.

Démonstration. La formule :

$$
\det A = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) a_{\sigma (1), 1} a_{\sigma (2), 2} \dots a_{\sigma (n), n}
$$

montre que $A \mapsto \det A$ permet de définir une forme $n$ -linéaire sur l'espace vectoriel des matrices lignes, puisque dans tous les produits ci-dessus intervient un et un seul élément de chaque ligne de $A$. D'autre part, si deux lignes sont égales, alors la matrice n'est pas inversible et donc son déterminant est nul, ce qui prouve que cette forme $n$ -linéaire est alternée.

Remarque Par définition, $A \mapsto \det(A)$ est aussi une forme n-linéaire alternée sur l'espace vectoriel des matrices colonnes.

### Çorollaire 32

Étant donné une matrice $A \in \mathcal{M}_n(\mathbb{K})$, on a $\det A = \det\left(A^T\right)$.

Démonstration. Les applications :

$$
(C_{1}, \ldots , C_{n}) \mapsto \det (C_{1} \ldots C_{n}) \quad \text { et } \quad (C_{1}, \ldots , C_{n}) \mapsto \det \left( \begin{array}{c} C_{1}^{T} \\ \vdots \\ C_{n}^{T} \end{array} \right)
$$

sont des formes n-linéaires alternées non nulles sur l'espace vectoriel des matrices colonnes. Elles sont donc proportionnelles et il existe un scalaire $\lambda$ tel que :

$$
\forall A \in \mathcal {M}_{n} (\mathbb {K}) \quad \det A = \lambda \det \left(A^{T}\right).
$$

En prenant $A = I_{n}$, on en déduit $\lambda = 1$.

### Remarque

La relation det $A = \det(A^{T})$ s'écrit aussi :

$$
\sum_{\sigma \in S_{n}} \varepsilon (\sigma) a_{\sigma (1), 1} \dots a_{\sigma (n), n} = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) a_{1, \sigma (1)} \dots a_{n, \sigma (n)};
$$

elle peut donc se retrouver en remarquant que, pour $\sigma\in S_{n}$, on a :

$$
a_{\sigma (1), 1} \dots a_{\sigma (n), n} = a_{1, \sigma^{-1} (1)} \dots a_{n, \sigma^{-1} (n)}
$$

par permutation des termes dans le produit et, comme $s \mapsto s^{-1}$ est une bijection de $S_{n}$ sur lui-même, on peut effectuer le changement d'indice $[\sigma' = \sigma^{-1}]$ dans la somme.

<!-- p. 18 -->
### VI Calcul des déterminants

### 1 Opérations sur les lignes ou les colonnes

L'application qui à une matrice carrée associe son déterminant pouvant être vue comme une forme n-linéaire alternée sur l'espace vectoriel des matrices colonnes ou des matrices lignes, les propriétés des formes n-linéaires alternées permettent d'énon-cer les règles suivantes.

## L9 p. 18, lignes 974-1004
donc det(A) = 0.

<!-- p. 19 -->
### 2 Développement suivant une colonne ou une ligne

On suppose dans cette partie $n \geqslant 2$.

Proposition 33

Soit A une matrice carrée de la forme :

$$
A = \left( \begin{array}{cccc} & & & 0 \\ & A^{\prime} & & \vdots \\ & & & 0 \\ \hline * & \dots & * & a_{n, n} \end{array} \right).
$$

Alors det $A = a_{n,n}$ det $A'$.

.Démonstration page 1009.

Principe de démonstration. On utilise la formule de la proposition 26 de la page 995 en distinguant les permutations $\sigma$ telles que $\sigma(n) = n$ des autres.

Çorollaire 34

Soit $A = (a_{i,j})_{1\leqslant i,j\leqslant n}$ une matrice triangulaire de $\mathcal{M}_n(\mathbb{K})$. Alors on a :

$$
\det A = \prod_{i = 1}^{n} a_{i, i}.
$$

## L9 p. 25, lignes 1366-1643
\varepsilon (\sigma^{\prime} \sigma) = \varepsilon (\tau_{1} \tau_{2} \dots \tau_{p} \sigma) = -\varepsilon (\tau_{2} \dots \tau_{p} \sigma) = \dots = (-1)^{p} \varepsilon (\sigma)
$$

où $\tau_{1}\tau_{2}\cdots\tau_{p}$ est une décomposition de $\sigma'$ en produit de transpositions.

Donc, $\varepsilon(\sigma' \sigma) = \varepsilon(\sigma') \varepsilon(\sigma)$. L'application $\varepsilon$ vérifie donc les conditions du théorème.

<!-- p. 26 -->
Proposition 11 Vérifions cette formule par récurrence sur p.

- Soit $f$ une forme 1-linéaire sur $E$, c'est-à-dire une forme linéaire sur $E$.

Si $u_{1} = \sum_{i=1}^{n} a_{i,1} e_{i}$, on a $f(u_{1}) = \sum_{i=1}^{n} a_{i,1} f(e_{i})$, ce qui démontre la relation pour $p = 1$.

- Supposons la formule vérifiée au rang $p - 1$, avec $p \geqslant 2$. Soit $f$ une forme $p$ -linéaire sur $E$ et $u_1, \ldots, u_p$ des vecteurs de $E$, que l'on décompose dans la base $\mathcal{B}$ :

$$
\forall j \in [ 1, p ] u_{j} = \sum_{i = 1}^{n} a_{i, j} e_{i}.
$$

La linéarité de l'application $x \mapsto f(u_{1}, \ldots, u_{p-1}, x)$ implique :

$$
f (u_{1}, \dots , u_{p}) = \sum_{i_{p} = 1}^{n} a_{i_{p}, p} f (u_{1}, \dots , u_{p - 1}, e_{i_{p}}).\tag{$(*) \}
$$

(*)

Pour tout entier $i_{p}\in\llbracket1,n\rrbracket$, l'application :

$$
(x_{1}, \ldots , x_{p - 1}) \mapsto f (x_{1}, \ldots , x_{p - 1}, e_{i_{p}})
$$

est une application $(p - 1)$ -linéaire et l'hypothèse de récurrence donne alors :

$$
f (u_{1}, \ldots , u_{p - 1}, e_{i_{p}}) = \sum_{1 \leqslant i_{1}, \ldots , i_{p - 1} \leqslant n} a_{i_{1}, 1} \ldots a_{i_{p - 1}, p - 1} f (e_{i_{1}}, \ldots , e_{i_{p}})
$$

ce qui, en remplaçant dans l'égalité (\*), donne :

$$
f (u_{1}, \dots , u_{p}) = \sum_{i_{p} = 1}^{n} a_{i_{p}, p} \left(\sum_{1 \leqslant i_{1}, \dots , i_{p - 1} \leqslant n} a_{i_{1}, 1} \dots a_{i_{p - 1}, p - 1} f (e_{i_{1}}, \dots , e_{i_{p}})\right)
$$

et prouve la relation au rang p.

Proposition 12 Étant donné $i$ et $j$ tels que $1 \leqslant i < j \leqslant n$, fixons $u_1, \ldots, u_n$ dans $E$. L'application :

$$
\begin{array}{cccc} g: & E^{2} & \longrightarrow & \mathbb {K} \\ & (x, y) & \longmapsto & f (u_{1}, \ldots , x, \ldots , y, \ldots , u_{n}) \\ & & & i \text {-ème} j \text {-ème} \end{array}
$$

est une forme bilinéaire sur E vérifiant, puisque f est alternée :

$$
\forall x \in E g (x, x) = 0.
$$

Montrons que $g(u_{i}, u_{j}) = -g(u_{j}, u_{i})$. La bilinéarité de g nous donne :

$$
g (u_{i} + u_{j}, u_{i} + u_{j}) = g (u_{i}, u_{i}) + g (u_{i}, u_{j}) + g (u_{j}, u_{i}) + g (u_{j}, u_{j}),
$$

ce qui prouve le résultat, puisque :

$$
g (u_{i}, u_{i}) = g (u_{j}, u_{j}) = g (u_{i} + u_{j}, u_{i} + u_{j}) = 0.
$$

Proposition 14 Comme la famille $(u_{1},\ldots ,u_{n})$ est liée, il existe $i\in [1,n]$ tel que $u_{i}$ soit combinaison linéaire des autres vecteurs. En écrivant que $u_{i} = \sum_{k\neq i}\lambda_{k}u_{k}$, on obtient :

$$
\begin{array}{c} f (u_{1}, \ldots , u_{n}) = f \big (u_{1}, \ldots , u_{i - 1}, \sum_{k \neq i} \lambda_{k} u_{k}, u_{i + 1}, \ldots , u_{n} \big) \\ = \sum_{k \neq i} \lambda_{k} f (u_{1}, \ldots , u_{i - 1}, u_{k}, u_{i + 1}, \ldots u_{n}). \end{array}
$$

Pour tout $k \in [1, n] \setminus \{i\}$, les familles $(u_1, \ldots, u_{i-1}, u_k, u_{i+1}, \ldots, u_n)$ contiennent deux vecteurs égaux; par suite, comme $f$ est alternée, $f(u_1, \ldots, u_{i-1}, u_k, u_{i+1}, \ldots, u_n) = 0$.

Donc, d'après l'égalité précédente, $f(u_{1},\ldots,u_{n})=0$.

<!-- p. 27 -->
Corollaire 15 Si x est une combinaison linéaire des vecteurs de la famille :

$$
\left(u_{1}, \dots , u_{j - 1}, u_{j + 1}, \dots , u_{n}\right),
$$

alors, d'après la proposition précédente :

$$
f (u_{1}, \ldots , u_{j - 1}, x, u_{j + 1}, \ldots , u_{n}) = 0,
$$

et, par n-linéarité de f, on a :

$$
\begin{array}{r l} f (u_{1}, \ldots , u_{j - 1}, u_{j} + x, u_{j + 1}, \ldots , u_{n}) & = f (u_{1}, \ldots , u_{j - 1}, u_{j}, u_{j + 1}, \ldots , u_{n}) \\ & \quad + f (u_{1}, \ldots , u_{j - 1}, x, u_{j + 1}, \ldots , u_{n}) \\ & = f (u_{1}, \ldots , u_{j - 1}, u_{j}, u_{j + 1}, \ldots , u_{n}). \end{array}
$$

Théorème 16 Soit $(u_1, \ldots, u_n) \in E^n$. Il existe alors une famille de scalaires $(a_{i,j})_{1 \leqslant i,j \leqslant n}$ telle

que, pour tout $j \in [1, n]$, $u_j = \sum_{i=1}^{n} a_{i,j} e_i$.

- Si l'on note $\varphi_0$ l'application de $E^n$ dans $\mathbb{K}$ définie par :

$$
\varphi_{0} (u_{1}, \dots , u_{n}) = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) a_{\sigma (1), 1} \dots a_{\sigma (n), n},
$$

la formule (\*) de la page 990 montre que toute forme n-linéaire alternée $\varphi$ est proportionnelle à $\varphi_0$, et plus précisément que l'on a :

$$
\varphi = \varphi (e_{1}, \dots , e_{n}) \varphi_{0}.
$$

En particulier, si $\varphi(e_{1},\ldots,e_{n})=1$, on a $\varphi=\varphi_{0}$, ce qui prouve l'unicité.

- Il ne reste plus qu'à montrer que $\varphi_0$ est une forme $n$ -linéaire alternée et qu'elle vérifie $\varphi_0(e_1, \ldots, e_n) = 1$. Cette partie de la démonstration n'est pas exigible des étudiants.

\* L'expression de $\varphi_{0}$ prouve que c'est une forme $n$ -linéaire.

\* Montrons que si, pour $i \neq j$, l'on a $u_i = u_j$, alors $\varphi_0(u_1, \ldots, u_n) = 0$.

Notons $A_{n}$ l'ensemble des permutations de signature 1. Soit $\tau=(i j)$. L'application :

$$
\begin{array}{ccc} S_{n} & \longrightarrow & S_{n} \\ \sigma & \longmapsto & \sigma \tau \end{array}
$$

est une involution. Sa restriction à $A_{n}$ est encore injective et définit une bijection de $A_{n}$ sur son image, qui est l'ensemble des permutations de signature $-1$. On peut donc écrire :

$$
\begin{aligned} \varphi_{0}(u_{1},\ldots ,u_{n}) & = \sum_{\sigma \in S_{n}}\varepsilon (\sigma)\prod_{k = 1}^{n}a_{\sigma (k),k}\\ & = \sum_{\substack{\sigma \in S_{n}\\ \varepsilon (\sigma) = 1}}\varepsilon (\sigma)\prod_{k = 1}^{n}a_{\sigma (k),k} + \sum_{\substack{\sigma \in S_{n}\\ \varepsilon (\sigma) = -1}}\varepsilon (\sigma)\prod_{k = 1}^{n}a_{\sigma (k),k}\\ & = \sum_{\sigma \in A_{n}}\prod_{k = 1}^{n}a_{\sigma (k),k} - \sum_{\sigma \in A_{n}}\prod_{k = 1}^{n}a_{\sigma \tau (k),k}. \end{aligned}
$$

Or, on a, pour $\sigma\in S_{n}$ fixé, puisque $u_{i}=u_{j}$ :

$$
a_{\sigma \tau (i), i} = a_{\sigma (j), i} = a_{\sigma (j), j} \qquad \text {et} \qquad a_{\sigma \tau (j), j} = a_{\sigma (i), j} = a_{\sigma (i), i}.
$$

Par ailleurs, $a_{\sigma\tau(k),k}=a_{\sigma(k),k}$ pour $k\notin\{i,j\}$ donc :

$$
\prod_{k = 1}^{n} a_{\sigma \tau (k), k} = \prod_{k = 1}^{n} a_{\sigma (k), k}
$$

et, par suite, $\varphi_0(u_1,\ldots ,u_n) = 0$

<!-- p. 28 -->
### Chapitre 26. Déterminants

\* Enfin, vérifions que $\varphi_0(e_1, e_2, \ldots, e_n) = 1$. Par définition de $\varphi_0$, on a :

$$
\varphi_{0} (e_{1}, \dots , e_{n}) = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) \delta_{\sigma (1), 1} \dots \delta_{\sigma (n), n},
$$

où $(\delta_{i,j})_{1\leqslant i,j\leqslant n}=I_{n}$ est la matrice de $(e_{1},\ldots,e_{n})$ dans la base $(e_{1},\ldots,e_{n})$.

Dans la somme précédente :

$\star$ si $\sigma \neq \mathrm{Id}$, alors il existe $i \in [[1, n]]$ tel que $\sigma(i) \neq i$ et donc $\delta_{\sigma(i), i} = 0$ ; par suite, le produit $\varepsilon(\sigma)\delta_{\sigma(1), 1} \ldots \delta_{\sigma(n), n}$ est nul;

$\star$ si $\sigma = \mathrm{Id}$, alors on a $\varepsilon (\sigma)\delta_{\sigma (1),1}\ldots \delta_{\sigma (n),n} = 1$.

Donc $\varphi_{0}(e_{1},\ldots,e_{n})=1$.

### Proposition 23 Soit B une base de E.

Unicité. Si λ convient, alors on a :

$$
\forall (u_{1}, \dots , u_{n}) \in E^{n} \quad \det_{\mathcal {B}} \bigl (f (u_{1}), \dots , f (u_{n}) \bigr) = \lambda \det_{\mathcal {B}} (u_{1}, \dots , u_{n})
$$

et, en particulier, pour $(u_{1},\ldots ,u_{n}) = \mathcal{B}$, on obtient $\lambda = \det_{\mathcal{B}}\big(f(\mathcal{B})\big)$.

Cela prouve l'unicité ainsi que le dernier résultat.

Existence.

- Par linéarité de $f$, l'application de $E^{n}$ dans $\mathbb{K}$ :

$$
\left(u_{1}, \dots , u_{n}\right) \longmapsto \det_{\mathcal {B}} \left(f \left(u_{1}\right), \dots , f \left(u_{n}\right)\right)
$$

est clairement une forme $n$ -linéaire alternée; elle est donc proportionnelle à $\det_{\mathcal{B}}$. Par suite, il existe un scalaire $\lambda$ tel que, pour tout $(u_1, \ldots, u_n) \in E^n$, on ait :

$$
\det_{\mathcal {B}} \left(f (u_{1}), \dots , f (u_{n})\right) = \lambda \det_{\mathcal {B}} \left(u_{1}, \dots , u_{n}\right).\tag{$(*)\}
$$

(*)

- Il reste à prouver que le scalaire $\lambda$ ne dépend pas de la base $\mathcal{B}$ considérée.

Soit $\mathcal{B}'$ une base quelconque de $E$. La forme $n$ -linéaire $\det_{\mathcal{B}'}$ est proportionnelle à $\det_{\mathcal{B}}$ et donc il existe un scalaire $\alpha$ tel que $\det_{\mathcal{B}'} = \alpha \det_{\mathcal{B}}$.

En multipliant la relation (\*) par $\alpha$, on obtient, pour tout $(u_{1},\ldots,u_{n})\in E^{n}$ :

$$
\det_{\mathcal {B}^{\prime}} \left(f (u_{1}), \dots , f (u_{n})\right) = \lambda \det_{\mathcal {B}^{\prime}} \left(u_{1}, \dots , u_{n}\right),
$$

ce qui prouve le résultat.

Proposition 24 Soit $\mathcal{B}=(e_{i})_{1\leqslant i\leqslant n}$ une base de $E$. On a :

$$
\begin{array}{c} \det (\lambda f) = \det_{\mathcal {B}} \bigl (\lambda f (e_{1}), \ldots , \lambda f (e_{n}) \bigr) = \lambda^{n} \det_{\mathcal {B}} \bigl (f (e_{1}), \ldots , f (e_{n}) \bigr) = \lambda^{n} \det f. \\ \det (f \circ g) = \det_{\mathcal {B}} \biggl ((f \circ g) (e_{1}), \ldots , (f \circ g) (e_{n}) \biggr) \\ = \det_{\mathcal {B}} \biggl (f \bigl (g (e_{1}) \bigr), \ldots , f \bigl (g (e_{n}) \bigr) \biggr) = \det (f) \det_{\mathcal {B}} \bigl (g (e_{1}), \ldots , g (e_{n}) \bigr) = \det f \det g. \end{array}
$$

Proposition 29 Soit $f$ et $g$ les endomorphismes de $\mathbb{K}^{n}$ canoniquement associés à $A$ et $B$.

- La matrice de $\lambda f$ dans la base canonique de $\mathbb{K}^n$ est $\lambda A$ et l'on a :

$$
\det (\lambda A) = \det (\lambda f) = \lambda^{n} \det f = \lambda^{n} \det A.
$$

- La matrice de $f \circ g$ dans la base canonique de $\mathbb{K}^{n}$ est $AB$ et l'on a :

$$
\det (A B) = \det (f \circ g) = \det f \det g = \det A \det B.
$$

- On applique le résultat précédent :

$$
\det (P^{-1} A P) = \det (P^{-1} A) \det (P) = \det (P) \det (P^{-1} A) = \det (P P^{-1} A) = \det (A).
$$

<!-- p. 29 -->
Proposition 30 Soit f l'endomorphisme de $\mathbb{K}^{n}$ canoniquement associé à $A$.

On sait déjà que det $A = \det f$ et que $A$ est inversible si, et seulement si, $f$ est bijectif. Grâce au résultat précédent, on en déduit que $A$ est inversible si, et seulement si, $\det A \neq 0$. La proposition 29 de la page 996 permet alors d'écrire :

$$
\det A \det \left(A^{-1}\right) = \det I_{n} = 1,
$$

et donc $\operatorname{det}\left(A^{-1}\right) = (\operatorname{det}A)^{-1}$.

Proposition 33 On a, d'après la formule de la proposition 26 de la page 995 :

$$
\det A = \sum_{\sigma \in S_{n}} \varepsilon (\sigma) a_{\sigma (1), 1} a_{\sigma (2), 2} \dots a_{\sigma (n), n},
$$

et, comme par hypothèse :

$$
\forall \sigma \in S_{n} \quad \sigma (n) \neq n \Longrightarrow a_{\sigma (n), n} = 0,
$$

la relation précédente s'écrit :

$$
\det A = \sum_{\substack{\sigma \in S_{n}\\ \sigma (n) = n}}\varepsilon (\sigma)a_{\sigma (1),1} a_{\sigma (2),2}\dots a_{\sigma (n - 1),n - 1} a_{n,n}.
$$

Or, la restriction à $[1, n-1]$ de toute permutation $\sigma$ vérifiant $\sigma(n) = n$ est une permutation $s$ de $[1, n-1]$. Réciproquement, en prolongeant une permutation $s \in S_{n-1}$ par $s(n) = n$, on obtient une permutation $\sigma \in S_n$. De plus, on a alors $\varepsilon(s) = \varepsilon(\sigma)$ puisqu'une décomposition de $s$ en produit de $k$ transpositions donne également une décomposition de $\sigma$ en produit de $k$ transpositions. Ainsi, $\sigma \mapsto \sigma_{|_{[1,n-1]}}$ permet de définir une bijection de $\{\sigma \in S_n : \sigma(n) = n\}$ vers $S_{n-1}$ et l'on peut effectuer le changement d'indice $[s = \sigma_{|_{[1,n-1]}}]$ :

$$
\det A = \sum_{s \in S_{n - 1}} \varepsilon (s) a_{s (1), 1} a_{s (2), 2} \dots a_{s (n - 1), n - 1} a_{n, n} = a_{n, n} \det A^{\prime}.
$$

Théorème 35 Notons $\mathcal{B} = (e_i)_{1\leqslant i\leqslant n}$ la base canonique de $\mathbb{IK}^n$ et $C_1,\ldots ,C_n$ les colonnes de $A$. Fixons $j\in [[1,n]]$. Puisque $C_j = \sum_{i = 1}^{n}a_{i,j}e_i$, la linéarité du déterminant par rapport à la $j$ -ème place donne :

$$
\begin{array}{l} \det A = \det_{\mathcal {B}} \left(C_{1}, \ldots , C_{j - 1}, \sum_{i = 1}^{n} a_{i, j} e_{i}, C_{j + 1}, \ldots , C_{n}\right) \\ = \sum_{i = 1}^{n} a_{i, j} \underbrace {\det_{\mathcal {B}} (C_{1} , \ldots , C_{j - 1} , e_{i} , C_{j + 1} , \ldots , C_{n})}_{:= D_{i, j}}. \end{array}
$$

Pour conclure, prouvons que : $\forall i\in[1,n]\quad D_{i,j}=(-1)^{i+j}\Delta_{i,j}$. Fixons $i\in[1,n]$.
