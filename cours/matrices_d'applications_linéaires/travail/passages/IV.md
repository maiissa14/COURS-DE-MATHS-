# Dossier de la partie IV

## Plan

I. Matrice d'une application linéaire
II. Calcul matriciel et applications linéaires
III. Noyau, image et rang d'une matrice
IV. Calcul du rang et systèmes linéaires
  A. Opérations conservant le rang
    1. Opérations élémentaires
    2. Transposition
  B. Calcul du rang
    1. Matrices échelonnées
    2. Méthodes
    3. Exemples
  C. Matrices extraites
    1. Définition
    2. Rang et matrices extraites
  D. Systèmes linéaires
    1. Rang et ensemble des solutions
    2. Équation de l'image d'une matrice
V. Changements de bases

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires (R ou C) | $\mathbb{K}$ | IK, K |
| global | espaces vectoriels de départ, d'arrivée, troisième espace | $E, F, G$ | $E_p$, $F_n$ (L12) |
| global | dimension de E au départ | $p$ | |
| global | dimension de F à l'arrivée, et de E pour un endomorphisme | $n$ | |
| global | dimension de G | $q$ | |
| global | bases de E, F, G | $\mathcal{B}=(e_1,\ldots,e_p),\ \mathcal{C}=(f_1,\ldots,f_n),\ \mathcal{D}=(g_1,\ldots,g_q)$ | $\mathcal{B}_E,\mathcal{B}_F,\mathcal{B}_G$ (L13, L16), $\mathcal{E},\mathcal{F},\mathcal{G}$ (L12), $\mathcal{B},\mathcal{B}',\mathcal{B}''$ (L14) |
| global | base canonique | $\mathcal{B}_0$ | $\mathcal{B}_p$, $\mathcal{B}_n$ (L15), $\mathcal{B}$ (L14) |
| global | applications linéaires | $u, v, w$ | $f, g$ (L14, L10, L2), $a, b$ (L12) |
| global | matrice d'un vecteur, d'une famille | $\operatorname{Mat}_{\mathcal{B}}(x),\ \operatorname{Mat}_{\mathcal{B}}(x_1,\ldots,x_p)$ | $\mathsf{M}_{\mathcal{E}}$ (L12) |
| global | matrice d'une application linéaire (base de départ, puis d'arrivée) | $\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(u)$ | $\mathsf{M}_{\mathcal{E},\mathcal{F}}$ (L12), Mat(f) (L10) |
| global | matrice d'un endomorphisme | $\operatorname{Mat}_{\mathcal{B}}(u)$ | |
| global | matrice colonne de x, de y | $X, Y$ | |
| global | application linéaire canoniquement associée à A | $u_A$ | $\widehat{A}$ (L2, L15) |
| global | matrices de taille (n,p) | $\mathcal{M}_{n,p}(\mathbb{K})$ | $M_{n,p}$ (L10, L14) |
| global | matrices inversibles | $\mathrm{GL}_n(\mathbb{K})$ | GL cursif (L13, L16) |
| global | groupe linéaire de E | $\mathrm{GL}(E)$ | |
| global | matrice identité | $I_n$ | $I$ |
| global | transposée | $A^{\mathsf{T}}$ | $A^T$, $A^\top$ |
| global | colonnes, lignes de A | $C_1,\ldots,C_p,\ L_1,\ldots,L_n$ | $v_j$, $w_i$ (L14), $\ell_i$, $c_j$ (L10), $A_j$ (L2) |
| global | identité de E | $\operatorname{Id}_E$ | $\mathrm{id}_E$ |
| global | noyau, image, rang | $\operatorname{Ker},\ \operatorname{Im},\ \operatorname{rg}$ | Rg (L12) |
| global | sous-espace engendré | $\operatorname{Vect}(x_1,\ldots,x_p)$ | |
| global | intervalle d'entiers | $\llbracket 1,n\rrbracket$ | $[1,n]$, $[[1,n]]$ |
| global | rang fixé | $r$ | |
| IV | matrices déduites par opérations élémentaires | $A\sim B$ | |
| IV | matrice extraite, sous-matrice | $\widetilde{A}$ | $B$, $A'$ (L2) |
| IV | système linéaire | $AX=B$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C4 | IV | R164,R168 | L9 l25 : indices i de 1 à p (il n'y a que p coefficients diagonaux, n ≥ p). Preuve : les p premières lignes forment une matrice triangulaire inversible, donc les colonnes sont libres. Dans L12, la forme réduite avec r pivots non nuls sur la diagonale demande aussi des échanges de colonnes (pour les lignes) ou de lignes (pour les colonnes), qui conservent le rang ; sans échange, on obtient une forme échelonnée et le rang est le nombre de lignes (ou de colonnes) non nulles. |
| D1 | toutes | - | Le chapitre vient après Espaces vectoriels, Applications linéaires et Dimension finie. Sont supposés connus, à utiliser sans les redémontrer : application linéaire définie par l'image d'une base, image d'une base et bijectivité, théorème du rang, rang d'une famille et d'une application linéaire, rang d'une composée, endomorphisme injectif ou surjectif en dimension finie, projecteurs et symétries, bases adaptées, équations linéaires. Le calcul matriciel et le pivot de Gauss sont connus aussi. |
| D2 | toutes | - | Ni déterminant, ni valeur propre, ni vecteur propre, ni diagonalisation : chapitres suivants. Montrer une inversibilité par le pivot, un produit égal à I_n, le noyau ou le rang. |
| D3 | toutes | - | Notations de L13, L16 et L15 : u, v pour les applications linéaires, E de dimension p et F de dimension n quand il y a deux espaces, E de dimension n pour un endomorphisme. Renommer f, g de L14, L10, L2 et a, b de L12 en u, v ; les vecteurs de la base de F restent f_1,...,f_n. |
| D16 | IV | R158 | Dans L2 l323, B est dans M_{n,r}(K) ; traiter à part A = 0. Énoncé admis en PTSI : garder la preuve. |
| D17 | IV | R180 | La preuve utilise le rang des lignes (R159), donc la transposition vient avant. |
| D18 | IV | R181 | L2 l300 : (E'_1,...,E'_n) est la base canonique de M_{n,1}(K) et non de M_{n',1}(K). |
| D19 | IV | R182 | L16 l1283 : lire rg(Ã) ≤ rg(A). Noter la taille k et non p. |
| D20 | IV | R177 | La colonne 4X^3 est remplacée par X^3 dans la famille : elle est proportionnelle, le rang ne change pas. |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L13:l20-934,L16:l17-1071 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n,p\in\mathbb{N}^*$, les espaces vectoriels sont de dimension finie ; sauf mention contraire $E$ est de dimension $n$ |
| L13:l937-1142,L16:l1074-1318 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n,p\in\mathbb{N}^*$, les espaces vectoriels sont de dimension finie |
| L12:l6-391 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$ ; les espaces vectoriels sont de dimension finie, $E_p$ désigne un espace de dimension $p$ et $F_n$ un espace de dimension $n$ |
| L14:l14-256,L10:l527-652 | les vecteurs sont ceux d'un $\mathbb{K}$-espace vectoriel, les colonnes d'une matrice de taille $(n,p)$ sont des vecteurs de $\mathbb{K}^n$ |
| L2:l265-331 | $A\in\mathcal{M}_{n,p}(\mathbb{K})$ |
| L9:l2-27 | $A\in\mathcal{M}_{n,p}(\mathbb{K})$ avec $n\geq p$ pour la définition d'une matrice échelonnée |

## Énoncés des autres parties (pour les renvois)

R6 x donne Mat(x) est un isomorphisme de E sur K^n
R32 Matrice d'une combinaison linéaire d'applications linéaires
R33 Isomorphisme de L(E,F) sur les matrices de taille (n,p)
R35 Dimension de L(E,F)
R36 Cas des endomorphismes : dimension de L(E)
R38 A est la matrice de son application associée dans les bases
R39 Le produit de A par le j-ième vecteur canonique est la j-ièm
R44 Application de R^p dans R^n donnée par n expressions linéair
R46 Une application de R^p dans R^n est linéaire si et seulement
R47 Les colonnes sont les images des vecteurs de la base canoniq
R63 Y=AX équivaut à y=u(x)
R70 Matrice d'une composée
R72 Application associée à un produit AB
R75 Matrice d'une composée de deux endomorphismes
R76 Isomorphisme d'anneaux de L(E) sur M_n(K)
R77 Matrice d'une puissance d'un endomorphisme
R85 u bijective si et seulement si sa matrice est inversible, ma
R86 Cas d'un endomorphisme
R89 A inversible si et seulement si u_A est un automorphisme de
R90 Inversible, AX=0 a une seule solution, AX=Y a une unique sol
R92 Matrice de la réciproque dans la base canonique
R96 n vecteurs forment une base si et seulement si leur matrice
R101 Matrice de Vandermonde : inversible si et seulement si les x
R102 Blocs A et B nuls si et seulement si E_1 est contenu dans Ke
R103 Blocs B et D nuls si et seulement si Im u est contenue dans
R104 Bloc B nul si et seulement si E_1 est stable par u
R105 Matrices d'une projection et d'une symétrie dans une base ad
R110 L'image est engendrée par les colonnes
R113 Les lignes donnent un système d'équations du noyau
R118 Théorème du rang pour une matrice
R123 rg(A) est inférieur ou égal à min(n,p)
R125 Rang d'une famille de vecteurs et rang de sa matrice
R126 rg(A)=rg(u) si A est une matrice de u
R132 rg(AB) est inférieur ou égal à min(rg A, rg B)
R133 A inversible si et seulement si rg(A)=n
R136 A inversible si et seulement si ses colonnes engendrent K^n,
R137 A inversible si et seulement si AX=0 entraîne X=0
R138 Reformulation : Ker A réduit à zéro
R141 Récapitulatif : caractérisations des matrices inversibles
R144 AB=I_n suffit pour que A et B soient inversibles et inverses
R146 Critère d'inversibilité d'une matrice triangulaire
R147 L'inverse d'une matrice triangulaire inversible est triangul
R193 La matrice de passage est la matrice de l'identité, bases in
R195 Inverse d'une matrice de passage
R197 Produit de matrices de passage
R198 Toute matrice inversible est la matrice de passage vers une
R203 Changement de base pour un vecteur : X=PX'
R207 Changement de bases pour une application linéaire
R211 Changement de base pour un endomorphisme
R218 Bases dans lesquelles la matrice de u est J_r
R220 L'équivalence des matrices est une relation d'équivalence
R224 De rang r si et seulement si équivalente à J_r
R225 Équivalentes si et seulement si même rang
R228 La similitude est une relation d'équivalence
R229 Deux matrices semblables sont équivalentes et ont même rang
R231 Deux matrices d'un même endomorphisme sont semblables
R232 Réciproque : une matrice semblable représente le même endomo
R235 Puissances de deux matrices semblables
R241 La trace est une forme linéaire
R242 tr(AB)=tr(BA)
R244 Deux matrices semblables ont même trace
R247 Linéarité et trace d'une composée d'endomorphismes
R248 La trace d'un projecteur est égale à son rang

## Erreurs des sources déjà repérées

ERREUR | R164 | - | L9 p.14 | a_{i,i} ≠ 0 pour i ∈ [1;n] | i ∈ [1;p] | la matrice a p colonnes et n ≥ p
ERREUR | R181 | - | L2 p.14 | (E'_i) base canonique de M_{n',1}(K) | base canonique de M_{n,1}(K) | le produit U'^T A doit être défini

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R148 | Multiplier à droite par une matrice inversible conserve l'image et le rang | théorème + preuve | L13:l539-543,L13:l1095-1099,L16:l512-516,L16:l1186-1190 | IV.A.1 | garder L16 |
| R149 | Les opérations sur les colonnes conservent l'image et le rang | corollaire + preuve | L13:l545,L16:l518,L14:l110-121,L10:l621-634,L9:l12-16 | IV.A.1 | mixte |
| R150 | Preuve directe par égalité des sous-espaces engendrés | preuve | L14:l123-133,L10:l636-646 | IV.A.1 | autre preuve de R149 |
| R151 | Multiplier à gauche par une matrice inversible conserve le noyau et le rang | théorème + preuve | L13:l547-551,L13:l1101-1121,L16:l520-524,L16:l1192-1212 | IV.A.1 | garder L16 |
| R152 | Les opérations sur les lignes conservent le noyau et le rang | corollaire + preuve | L13:l553,L16:l526 | IV.A.1 | garder L16 |
| R153 | Les opérations élémentaires conservent le rang | corollaire | L13:l555-557,L16:l528-530,L12:l118-124,L2:l265 | IV.A.1 | mixte |
| R154 | Preuve par le rang d'une composée avec un automorphisme | preuve | L2:l267 | IV.A.1 | autre preuve de R153 |
| R155 | Lien avec la composition par un isomorphisme | remarque | L13:l559 | IV.A.1 | garder L13 |
| R156 | Retirer une colonne nulle ou combinaison linéaire des autres conserve le rang | propriété | L9:l13,l17 | IV.A.1 | à compléter : une phrase de preuve par le sous-espace engendré |
| R157 | Notation pour deux matrices qui se déduisent par opérations élémentaires | définition | L12:l389 | IV.A.1 | garder L12 |
| R158 | Une matrice et sa transposée ont même rang | théorème + preuve | L2:l310-312,L2:l321-323,L13:l564-568,L16:l780-784,L12:l126,L14:l242-254 | IV.A.2 | garder L2 |
| R159 | Le rang est celui de la famille des lignes | corollaire + preuve | L13:l570,L16:l786,L14:l242-254 | IV.A.2 | garder L16 |
| R160 | Lignes et colonnes engendrent des espaces de même dimension mais différents | mise en garde | L14:l256 | IV.A.2 | garder L14 |
| R161 | Récapitulatif : toutes les expressions du rang d'une matrice | remarque | L13:l572-580,L16:l788-796 | IV.A.2 | garder L16 |
| R162 | Matrice échelonnée par colonnes | définition | L14:l85-96,L10:l598-609 | IV.B.1 | garder L14 |
| R163 | Rang d'une matrice échelonnée par colonnes | proposition + preuve | L14:l98-104,L14:l106,L10:l611-617,L10:l619 | IV.B.1 | à compléter : écrire pourquoi les colonnes non nulles sont libres |
| R164 | Matrice à p colonnes, nulle sous la diagonale, à coefficients diagonaux non nuls : rang p | proposition | L9:l21,L9:l23-27 | IV.B.1 | à compléter : indices de 1 à p et preuve par les lignes, voir décision C4 |
| R165 | Calculer un rang par opérations élémentaires | méthode | L13:l584-586,L16:l818-820,L9:l20 | IV.B.2 | mixte |
| R166 | Pivot de Gauss sur les colonnes | méthode | L14:l135-137,L10:l648-650 | IV.B.2 | garder L14 |
| R167 | Colonnes de A et lignes de la transposée | remarque | L14:l139,L10:l652 | IV.B.2 | garder L14 |
| R168 | Pivot de Gauss sur les lignes ou les colonnes, forme réduite | méthode | L12:l372-387 | IV.B.2 | à compléter : échanges de colonnes et de lignes permis, voir décision C4 |
| R169 | rg(A)=1+rg de la sous-matrice sous un pivot | proposition + preuve | L13:l615-631,L13:l633-643,L16:l851-869,L16:l871-881 | IV.B.2 | garder L16 |
| R170 | Algorithme du pivot : retirer une ligne et une colonne à chaque étape | méthode | L2:l269-288 | IV.B.2 | garder L2 |
| R171 | Rang d'une matrice 4x4 par opérations sur les lignes | exemple | L13:l588-608,L16:l825-847 | IV.B.3 | garder L13 |
| R172 | Rang d'une matrice 4x4 à paramètres a, b, c | exemple | L13:l645-673,L16:l886-914 | IV.B.3 | garder L13 |
| R173 | Rang d'une matrice 4x3 | exemple | L12:l391 | IV.B.3 | garder L12 |
| R174 | Rang de cinq vecteurs de R^4 et base du sous-espace engendré | exemple | L14:l144-186 | IV.B.3 | garder L14 |
| R175 | Trois vecteurs libres de R^5 | exemple | L14:l188-203 | IV.B.3 | garder L14 |
| R176 | Quatre vecteurs engendrant R^3 | exemple | L14:l205-219 | IV.B.3 | garder L14 |
| R177 | Rang d'une matrice 5x4 et dimension d'un sous-espace de polynômes | exemple | L2:l290-294 | IV.B.3 | garder L2 |
| R178 | Matrice extraite, ou sous-matrice | définition | L2:l296 | IV.C.1 | garder L2 |
| R179 | Matrice 2x2 extraite d'une matrice 3x4 | exemple | L2:l306 | IV.C.1 | garder L2 |
| R180 | Le rang d'une matrice extraite est inférieur ou égal à celui de A | théorème + preuve | L16:l800-802,L16:l1265-1269,L2:l298 | IV.C.2 | garder L16 |
| R181 | Preuve par produits à gauche et à droite | preuve | L2:l300-304 | IV.C.2 | autre preuve de R180 |
| R182 | Le rang est la taille maximale des matrices inversibles extraites | théorème + preuve | L16:l804-814,L16:l1271-1283,L2:l310,l314-316 | IV.C.2 | garder L16 |
| R183 | Preuve par l'équivalence avec rg(A) au moins r | preuve | L2:l325-331 | IV.C.2 | autre preuve de R182 |
| R184 | Minorer un rang par une matrice extraite inversible | exemple | L2:l308 | IV.C.2 | garder L2 |
| R185 | Rang d'un système linéaire | définition | L13:l894-900,L16:l534-540,L12:l332-352 | IV.D.1 | garder L16 |
| R186 | Solutions du système homogène : Ker A, dimension p moins le rang | propriété + preuve | L13:l894-898,l902,L16:l534-538,l542 | IV.D.1 | garder L16 |
| R187 | AX=B est compatible si et seulement si B appartient à Im A | propriété + preuve | L13:l904,L16:l544 | IV.D.1 | garder L16 |
| R188 | Ensemble des solutions : solution particulière plus Ker A | propriété + preuve | L13:l906-910,L16:l546-552 | IV.D.1 | à compléter : une ligne de preuve par différence de deux solutions |
| R189 | Système de Cramer | définition | L13:l912,L16:l554 | IV.D.1 | garder L16 |
| R190 | Équation de l'image d'une matrice de rang 2 | exemple | L13:l914-932,L16:l557-573 | IV.D.2 | garder L16 |

# Extraits des sources

## L2 p. 13, lignes 257-339
Démonstration

(i)  $\operatorname{Im}(f \circ \varphi) = \left\{ f \circ \varphi(x) \mid x \in E' \right\} \subset \left\{ f(y) \mid y \in E \right\} = \operatorname{Im} f, \quad \text{donc } \operatorname{rg}(f \circ \varphi) \leqslant \operatorname{rg}(f).$  Et si de plus  $\varphi$  est un isomorphisme, alors  $\operatorname{Im} \varphi = E,$  donc  $\operatorname{Im}(f \circ \varphi) = \operatorname{Im} f,$  donc  $\operatorname{rg}(f \circ \varphi) = \operatorname{rg}(f).$

(ii)  $\operatorname{Im}(\psi \circ f) = \left\{\psi \circ f(x) \mid x \in E\right\} = \left\{\psi(y) \mid y \in \operatorname{Im} f\right\} = \operatorname{Im} \psi_{|\operatorname{Im} f}, \quad \operatorname{donc}:$ $\operatorname{rg}(\psi \circ f) = \operatorname{rg}\big(\psi_{\operatorname{Im} f}\big) \leqslant \dim \operatorname{Im} f = \operatorname{rg}(f).$

Et si de plus  $\psi$  est un isomorphisme, alors  $\psi$  est injective, donc  $\psi|_{Imf}$  est un isomorphisme de Im f sur son image  $\operatorname{Im} \psi|_{\operatorname{Im} f} = \operatorname{Im}(\psi \circ f),$  donc  $\operatorname{rg}(\psi \circ f) = \operatorname{rg}(f).$

Théorème (Les opérations élémentaires préservent le rang) Toute opération élémentaire sur les lignes ou les colonnes d'une matrice en préserve le rang.

Démonstration Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. Nous avons déjà vu que toute opération élémentaire sur les lignes de $A$ peut être obtenue par multiplication à gauche par une certaine matrice inversible. Soit donc $P \in \mathrm{GL}_n(\mathbb{K})$. Parce que $P$ est inversible, son application linéaire canoniquement associée $\widehat{P}$ est un automorphisme de $\mathbb{K}^n$, donc $\mathrm{rg}(PA) = \mathrm{rg}(\widehat{PA}) = \mathrm{rg}(\widehat{P} \circ \widehat{A}) = \mathrm{rg}(\widehat{A}) = \mathrm{rg}(A)$. On procéderait de même sur les colonnes.

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. L'algorithme qui suit est une adaptation de l'algorithme du pivot et ramène tout rang de matrice au rang d'une matrice plus petite. Le procédé est répété à l'identique jusqu'à obtention du résultat.

0) Si A = 0, évidemment $\operatorname{rg}(A) = 0$ et on sort de l'algorithme.

1) Dans le cas contraire, au moins un coefficient de $A$ est non nul, disons $a$, et va pouvoir nous servir de pivot. On le place en position (1, 1) par une éventuelle permutation de lignes et colonnes.

<!-- p. 14 -->
2) À l'aide du pivot $a$, on annule par des opérations élémentaires sur les lignes tous les termes de la première colonne situés sous $a$.

Ensuite, toujours à l'aide du pivot $a$, on annule par des opérations élémentaires sur les colonnes tous les termes de la première ligne situés à droite de $a$. Cette deuxième série d'opérations est en réalité cachée en pratique, elle est utile à mon explication mais on ne l'écrit jamais.

3) À ce stade, la première colonne de la matrice obtenue n'est clairement pas combinaison linéaire des autres colonnes, donc la sous-matrice $A'$ obtenue par oubli des première ligne et colonne est de rang $\mathrm{rg}(A') = \mathrm{rg}(A) - 1$.

L'algorithme ainsi décrit se termine avec certitude car $A'$ est strictement plus petite en taille que $A$.

$$
\operatorname{rg} (A) = \operatorname{rg} \left( \begin{array}{cccc} a & \times & \dots & \times \\ \times & \times & \dots & \times \\ \vdots & \vdots & & \vdots \\ \times & \times & \dots & \times \end{array} \right) = \operatorname{rg} \left( \begin{array}{cccc} a & \times & \dots & \times \\ 0 & & & \\ \vdots & & A^{\prime} \\ 0 & & \end{array} \right) = \operatorname{rg} \left( \begin{array}{cccc} a & 0 & \dots & 0 \\ 0 & & & \\ \vdots & & A^{\prime} \\ 0 & & \end{array} \right) = \operatorname{rg} (A^{\prime}) + 1.
$$

Une dernière remarque. Alors que vous devez choisir de travailler sur les lignes ou-exclusif sur les colonnes pour inverser une matrice, vous pouvez ici mélanger librement les opérations sur les lignes et celles sur les colonnes.

$$
\begin{array}{l} \text {Example} \quad \operatorname{rg} \left( \begin{array}{cccc} 0 & 0 & 1 & 3 \\ 1 & 0 & -1 & 2 \\ 0 & 0 & 1 & 2 \\ -2 & 4 & -4 & 1 \\ -1 & 0 & 3 & 0 \end{array} \right) = \operatorname{rg} \left( \begin{array}{cccc} 0 & 0 & 1 & 3 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 1 & 2 \\ 4 & -2 & -4 & 1 \\ 0 & -1 & 3 & 0 \end{array} \right) \quad C_{1} \leftrightarrow C_{2} \qquad = \operatorname{rg} \left( \begin{array}{cccc} 4 & -2 & -4 & 1 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 1 & 3 \\ 0 & -1 & 3 & 0 \end{array} \right) \quad L_{1} \leftrightarrow L_{4} \\ \qquad = 1 + \operatorname{rg} \left( \begin{array}{ccc} 1 & -1 & 2 \\ 0 & 1 & 2 \\ 0 & 1 & 3 \\ -1 & 3 & 0 \end{array} \right) \qquad = 1 + \operatorname{rg} \left( \begin{array}{ccc} 1 & -1 & 2 \\ 0 & 1 & 2 \\ 0 & 1 & 3 \\ 0 & 1 & 1 \end{array} \right) \quad L_{4} \leftarrow \frac {1}{2} L_{1} + \frac {1}{2} L_{4} \qquad = 2 + \operatorname{rg} \left( \begin{array}{cc} 1 & 2 \\ 1 & 3 \\ 1 & 1 \end{array} \right) = 2 + 2 = 4. \end{array}
$$

Il découle par exemple de ce calcul que $\dim\operatorname{Vect}\left(-X^{4}-2X^{3}+X,X^{3},3X^{4}-4X^{3}+X^{2}-X+1,X^{3}+2X^{2}+2X+3\right)=4$ après écriture matricielle dans la base canonique $(1,X,X^{2},X^{3},X^{4})$. Jusqu'ici, nous aurions plutôt utilisé l'algorithme de la base incomplète pour calculer cette dimension.

Définition-théorème (Matrices extraites) Soient $A \in \mathcal{M}_{n,p}(\mathbb{K})$. On appelle matrice extraite de $A$ toute matrice de la forme $\begin{pmatrix} a_{i_1j_1} & \cdots & a_{i_1j_{p'}} \\ \vdots & & \vdots \\ a_{i_{n'}j_1} & \cdots & a_{i_{n'}j_{p'}} \end{pmatrix}$ où $i_1, \ldots, i_{n'}, j_1, \ldots, j_{p'}$ satisfont les inégalités $1 \leqslant i_1 < \ldots < i_{n'} \leqslant n$ et $1 \leqslant j_1 < \ldots < j_{p'} \leqslant p$.

Rang d'une matrice extraite : Pour toute matrice $B$ extraite de $A$ : $\operatorname{rg}(B) \leqslant \operatorname{rg}(A)$.

Démonstration Soit $B$ une matrice extraite de $A$, avec les mêmes notations que dans la définition. Notons $(E_1, \ldots, E_p)$ la base canonique de $\mathcal{M}_{p,1}(\mathbb{K})$ et $(E_1', \ldots, E_{n'}')$ celle de $\mathcal{M}_{n',1}(\mathbb{K})$, et posons enfin $U = (E_{j_1} \cdots E_{j_{p'}})$ et $U' = (E_{i_1}' \cdots E_{i_{n'}}')$. Aussitôt, $AU = (C_{j_1}(A) \cdots C_{j_{p'}}(A))$ donc :

$$
U^{\prime \top} A U = \left( \begin{array}{ccc} a_{i_{1} j_{1}} & \dots & a_{i_{1} j_{p^{\prime}}} \\ \vdots & & \vdots \\ a_{i_{n^{\prime}} j_{1}} & \dots & a_{i_{n^{\prime}} j_{p^{\prime}}} \end{array} \right) = B, \quad \text {donc} \operatorname{rg} (B) = \operatorname{rg} \bigl (\widehat {B} \bigr) = \operatorname{rg} \bigl (\widehat {U^{\prime \top}} \circ \widehat {A} \circ \widehat {U} \bigr) \leqslant \operatorname{rg} \bigl (\widehat {A} \bigr) = \operatorname{rg} (A).
$$

Exemple La matrice $\begin{pmatrix}4 & 10 \\ 5 & 11\end{pmatrix}$ est extraite de $\begin{pmatrix}1 & 4 & 7 & 10 \\ 2 & 5 & 8 & 11 \\ 3 & 6 & 9 & 12\end{pmatrix}$ — on a retenu les lignes 1 et 2 et les colonnes 2 et 4.

Exemple $\operatorname{rg}\left( \begin{array}{cccc}1 & 1 & 2 & 0\\ 2 & 3 & 1 & 0\\ 1 & 0 & 3 & 1\\ 3 & 0 & 0 & 2 \end{array} \right)\geqslant 3$ car la matrice extraite $\left( \begin{array}{ccc}3 & 1 & 0\\ 0 & 3 & 1\\ 0 & 0 & 2 \end{array} \right)$ est inversible — pourquoi, d'ailleurs?

Théorème (Invariance du rang par transposition et caractérisation par les matrices extraites inversibles) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$.

(i) Invariance du rang par transposition: $\operatorname{rg}(A^{\top}) = \operatorname{rg}(A)$.

(ii) Caractérisation du rang par les matrices extraites inversibles : Le rang de $A$ est la taille maximale des matrices inversibles qu'on peut extraire de $A$.

L'assertion (ii) est au programme, mais inutile.

<!-- p. 15 -->

Démonstration

(i) Notons $r$ le rang de $A$ et $A_1, \ldots, A_p$ ses colonnes. Grâce à l'algorithme de la base incomplète, nous pouvons noter $B$ une matrice de $\mathcal{M}_{n,r}(\mathbb{R})$ dont les colonnes $B_1, \ldots, B_r$ forment une base de $\operatorname{Im}A$. Pour tout $j \in [[1,p]]$, $A_j$ est combinaison linéaire de $B_1, \ldots, B_r$, donc $A_j = c_{1j}B_1 + \ldots + c_{rj}B_r$ pour certains $c_{1j}, \ldots, c_{rj} \in \mathbb{K}$, donc $A_j = BC_j$ si on pose $C_j = \begin{pmatrix} c_{1j} \\ \vdots \\ c_{rj} \end{pmatrix}$. A fortiori, $A = BC$ si on note $C$ la matrice de $\mathcal{M}_{r,p}(\mathbb{K})$ de colonnes $C_1, \ldots, C_p$, donc $\operatorname{rg}(A^\top) = \operatorname{rg}(C^\top B^\top) \leqslant \operatorname{rg}(C^\top) \leqslant r = \operatorname{rg}(A)$ car $C^\top \in \mathcal{M}_{p,r}(\mathbb{K})$. Remplaçons enfin $A$ par $A^\top$ dans ce résultat: $\operatorname{rg}(A) = \operatorname{rg}(A^\top\top) \leqslant \operatorname{rg}(A^\top)$, d'où l'égalité des rangs.

(ii) Il nous suffit d'établir l'équivalence suivante pour tout $r \in N^{*}$ :

$\operatorname{rg}(A) \geqslant r \quad \Longleftrightarrow \quad \text{On peut extraire de } A \text{ une matrice inversible de taille } r.$

- Si on peut extraire de $A$ une matrice inversible de taille $r$, alors $\mathrm{rg}(A) \geqslant r$ d'après le théorème précédent.

- Réciproquement, supposons $\mathrm{rg}(A) \geqslant r$. On peut donc extraire de la famille des colonnes de $A$ une famille libre de $r$ vecteurs, i.e. matriciellement extraire de $A$ une matrice $B \in \mathcal{M}_{n,r}(\mathbb{K})$ de rang $r$ par suppression de certaines colonnes. En raisonnant de même, puisque $\mathrm{rg}(B^{\top}) = \mathrm{rg}(B) = r$, nous pouvons extraire de $B^{\top}$ une matrice $C \in \mathcal{M}_r(\mathbb{K})$ de rang $r$ par suppression de certaines colonnes — i.e. par suppression de certaines lignes de $B$. La matrice carrée $C^{\top}$ est finalement extraite de $A$ et inversible de taille $r$.

### 2.4 COMPLÉMENTS SUR LES NOYAUX ET LES IMAGES

Ce paragraphe regroupe quelques petits résultats sur les noyaux et les images que nous avons déjà prouvés en TD, mais que je juge assez importants pour figurer dans ce cours.

Théorème (Deux petits résultats bien utiles) Soient $E, F$ et $G$ trois $\mathbb{K}$-espaces vectoriels, $f \in \mathcal{L}(E, F)$ et $g \in \mathcal{L}(F, G)$.

(i) $g \circ f = 0_{\mathcal{L}(E, G)}$ si et seulement si $\operatorname{Im} f \subset \operatorname{Ker} g$.

## L9 p. 14, lignes 4-35
Définition : Rang d'une matrice

Soit  $A \in \mathcal{M}_{n,p}(K)$  une matrice à n lignes et p colonnes.

On note  $C_{1}, C_{2}, \ldots, C_{p}$  les vecteurs colonnes de A que l'on considère comme des vecteurs de  $K^{n}$.

On appelle rang de la matrice A et on note rg(A) le rang de la famille formée par ses vecteurs.

```txt
On ne change pas le rang d'une matrice :
(i) en échangeant deux colonnes de la matrice.
(ii) en multipliant une colonne par un scalaire non nul.
(iii) en ajoutant à une colonne une combinaison linéaire des autres colonnes.
(iv) en enlevant de la matrice une colonne de zéros ou une colonne qui est combinaison linéaire des autres.
```

Plus généralement, pour calculer le rang d'une matrice, on ajoutera aux colonnes de la matrice un multiple d'une autre colonne pour faire apparaître des zéros suivant le même principe que celui qu'on utilise pour calculer des déterminants. L'objectif est de se ramener à une matrice échelonnée.
Une matrice de $\mathcal{M}_{n,p}(\boldsymbol{K})$ échelonnée présente donc un « triangle » de zéros au-dessous de la diagonale principale. On notera que $n \geq p$. Le cas n = p correspond à une matrice triangulaire supérieure.

Théorème

Soit A une matrice échelonnée de  $\mathcal{M}_{n,p}(\mathbf{K})$. On suppose que  $a_{i,i} \neq 0$  pour tout  $i \in [1; n]$. Alors  $\operatorname{rg}(A) = p$.

Autrement dit, le rang d'une matrice échelonnée de p colonnes, dont aucun pivot n'est nul, a pour rang p.

### 4. Sous-espace vectoriel de dimension finie

### 4. 2. Dimension d'un sous-espace vectoriel

Théorème

Soit E un K-espace vectoriel de dimension finie.

## L10 p. 66, lignes 590-652
$$
A = \left( \begin{array}{cccc} 1 & 2 & -\frac {1}{2} & 0 \\ 2 & 4 & -1 & 0 \end{array} \right) \in M_{2, 4} (\mathbb {K})
$$

est par définition le rang de la famille de vecteurs de $\mathbb{K}^2: \left\{v_1 = \binom{1}{2}, v_2 = \binom{2}{4}, v_3 = \binom{-\frac{1}{2}}{-1}, v_4 = \binom{0}{0}\right\}$. Tous ces vecteurs sont colinéaires à $v_1$, donc le rang de la famille $\{v_1, v_2, v_3, v_4\}$ est 1 et ainsi $\operatorname{rg} A = 1$.

Réciproquement, on se donne une famille de p vecteurs $\{v_{1},\ldots,v_{p}\}$ d'un espace vectoriel E de dimension n. Fixons une base $B=\{e_{1},\ldots,e_{n}\}$ de E. Chaque vecteur $v_{j}$ se décompose dans la base $B:v_{j}=a_{1j}e_{1}+$ $\cdots+a_{ij}e_{i}+\cdots+a_{nj}e_{n}$, ce que l'on note $v_{j}=\begin{pmatrix}a_{1j}\\ \vdots\\ a_{ij}\\ \vdots\\ a_{nj}\end{pmatrix}_{B}$. En juxtaposant ces vecteurs colonnes, on obtient une matrice $A\in M_{n,p}(\mathbb{K})$. Le rang de la famille $\{v_{1},\ldots,v_{p}\}$ est égal au rang de la matrice A.

### Définition 3.

On dit qu'une matrice est échelonnée par rapport aux colonnes si le nombre de zéros commençant une colonne croît strictement colonne après colonne, jusqu'à ce qu'il ne reste plus que des zéros. Autrement dit, la matrice transposée est échelonnée par rapport aux lignes.

Voici un exemple d'une matrice échelonnée par colonnes ; les \* désignent des coefficients quelconques, les +

<!-- p. 67 -->
des coefficients non nuls :

$$
\left( \begin{array}{cccccc} + & 0 & 0 & 0 & 0 & 0 \\ * & 0 & 0 & 0 & 0 & 0 \\ * & + & 0 & 0 & 0 & 0 \\ * & * & + & 0 & 0 & 0 \\ * & * & * & 0 & 0 & 0 \\ * & * & * & + & 0 & 0 \end{array} \right)
$$

Le rang d'une matrice échelonnée est très simple à calculer.

### Proposition 2.

Le rang d'une matrice échelonnée par colonnes est égal au nombre de colonnes non nulles.

Par exemple, dans la matrice échelonnée donnée en exemple ci-dessus, 4 colonnes sur 6 sont non nulles, donc le rang de cette matrice est 4.

La preuve de cette proposition consiste à remarquer que les vecteurs colonnes non nuls sont linéairement indépendants, ce qui au vu de la forme échelonnée de la matrice est facile.

### 1.3. Opérations conservant le rang

### Proposition 3.

Le rang d'une matrice ayant les colonnes $C_1, C_2, \ldots, C_p$ n'est pas modifié par les trois opérations élémentaires suivantes sur les vecteurs :

1. $C_{i} \leftarrow \lambda C_{i}$ avec $\lambda \neq 0$ : on peut multiplier une colonne par un scalaire non nul.

2. $C_{i} \leftarrow C_{i} + \lambda C_{j}$ avec $\lambda \in K$ (et $j \neq i$ ): on peut ajouter à la colonne $C_{i}$ un multiple d'une autre colonne $C_{j}$.
3. $C_{i} \leftrightarrow C_{j}$ : on peut échanger deux colonnes.

Plus généralement, l'opération $C_{i} \leftarrow C_{i} + \sum_{i \neq j} \lambda_{j} C_{j}$ conserve le rang de la matrice.

On a même un résultat plus fort, comme vous le verrez dans la preuve : l'espace vectoriel engendré par les vecteurs colonnes est conservé par ces opérations.

Démonstration. Le premier et troisième point de la proposition sont faciles.

Pour simplifier l'écriture de la démonstration du deuxième point, montrons que l'opération $C_1 \leftarrow C_1 + \lambda C_2$ ne change pas le rang. Notons $v_i$ le vecteur correspondant à la colonne $C_i$ d'une matrice $A$. L'opération sur les colonnes $C_1 \leftarrow C_1 + \lambda C_2$ change la matrice $A$ en une matrice $A'$ dont les vecteurs colonnes sont : $v_1 + \lambda v_2, v_2, v_3, \ldots, v_p$.

Il s'agit de montrer que les sous-espaces $F = \text{Vect}(v_1, v_2, \ldots, v_p)$ et $G = \text{Vect}(v_1 + \lambda v_2, v_2, v_3, \ldots, v_p)$ ont la même dimension. Nous allons montrer qu'ils sont égaux!

- Tout générateur de $G$ est une combinaison linéaire des $v_i$, donc $G \subset F$.

- Pour montrer que $F \subset G$, il suffit de montrer $v_1$ est combinaison linéaire des générateurs de $G$, ce qui s'écrit : $v_1 = (v_1 + \lambda v_2) - \lambda v_2$.

Conclusion : $F = G$ et donc $\dim F = \dim G$.

Méthodologie. Comment calculer le rang d'une matrice ou d'un système de vecteurs ?

Il s'agit d'appliquer la méthode de Gauss sur les colonnes de la matrice A (considérée comme une juxtaposition de vecteurs colonnes). Le principe de la méthode de Gauss affirme que par les opérations élémentaires $C_{i} \leftarrow \lambda C_{i}, C_{i} \leftarrow C_{i} + \lambda C_{j}, C_{i} \leftrightarrow C_{j}$, on transforme la matrice A en une matrice échelonnée par rapport aux colonnes. Le rang de la matrice est alors le nombre de colonnes non nulles.

Remarque : la méthode de Gauss classique concerne les opérations sur les lignes et aboutit à une matrice échelonnée par rapport aux lignes. Les opérations sur les colonnes de A correspondent aux opérations sur les lignes de la matrice transposée $A^{T}$.

## L12 p. 3, lignes 110-134
Théorème-Définition 19.11.— Rang d'une matrice —. Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ une matrice à $p$ colonnes notées $A_1, \ldots, A_p$. Notons $(a_1, a_2, \ldots, a_p)$ les vecteurs canoniquement associés aux colonnes de $A$ et $a \in \mathcal{L}(\mathbb{K}^p, \mathbb{K}^n)$ l'application linéaire canoniquement associée à $A$. Alors $\mathrm{Rg}a = \mathrm{Rg}(a_1, a_2, \ldots, a_p)$. On pose

$$
\left| \operatorname{Rg} A = \operatorname{Rg} a = \operatorname{Rg} \left(a_{1}, a_{2}, \dots , a_{p}\right) \right|
$$

### Calcul du rang

Proposition 19.12.— Invariance du rang par opérations élémentaires —. Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. On ne change pas le rang de la matrice $A$ lorsqu'on effectue une opération élémentaire :

- échanger deux lignes (resp. deux colonnes) de $A$ ;

- remplacer une ligne (resp. colonne) de $A$ par un multiple non nul de cette ligne (resp. colonne) ;

- ajouter à une ligne (resp. colonne) un multiple d'une autre ligne (resp. colonne).

Proposition 19.13.— Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$, alors $A$ et sa transposée $A^T$ ont même rang.

### Rang et matrices inversibles

Théorème 19.14.— Caractérisations des matrices carrées inversibles —. Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice carrée d'ordre $n$. Les assertions suivantes sont équivalentes :

<!-- p. 4 -->
### Méthodes

## L12 p. 8, lignes 324-360
3 On sait que $\operatorname{Im} f = \operatorname{Vect}\{(-1, 3, -2), (1, -2, 1), (1, -4, 3)\}$. En particulier, $v = (-1, 3, -2)$ et $w = (1, -2, 1)$ forment une famille libre (car ces deux vecteurs sont visiblement non colinéaires) de $\operatorname{Im} f$. Il s'agit donc d'une base de $\operatorname{Im}(f)$.

Mise en œuvre : exercice 19.15.

### Rang d'une matrice et applications

### Différentes notions de rang

Au fil des chapitres d'algèbre linéaire, nous avons vu plusieurs notions de rang. Rappelons-les ici pour la convenance du lecteur :

- Soit $\mathcal{A} = (a_1, \ldots, a_p)$ une famille de $p$ vecteurs de $E_n$. On appelle rang de $\mathcal{A}$, le nombre entier, noté $\mathrm{Rg}(\mathcal{A})$, égal à la dimension du sous-espace vectoriel de $E_n$ engendré par $\mathcal{A}$.

$$
\operatorname{Rg} (\mathcal {A}) = \dim \operatorname{Vect} (a_{1}, \dots , a_{n})
$$

- Soit $a \in \mathcal{L}(E_p, F_n)$ une application linéaire $E_p$ vers $F_n$. On appelle rang de $a$, le nombre entier, noté $\operatorname{Rg}(a)$, égal à la dimension de l'image de $a$.

$$
\operatorname{Rg} (a) = \dim \operatorname{Im} (a)
$$

- Lorsque $A \in \mathcal{M}_{n,p}(\mathbb{K})$ est une matrice, elle est canoniquement associée à une application linéaire $a \in \mathcal{L}(\mathbb{K}^p, \mathbb{K}^n)$ et également à une famille de $p$ vecteurs de $\mathbb{K}^n$, $\mathcal{A} = (a_1, \ldots, a_p)$. En ce cas, d'après le théorème-définition 19.11, on a

$$
\operatorname{Rg} (A) = \operatorname{Rg} (a) = \operatorname{Rg} (\mathcal {A})
$$

- Enfin, si $(S)$ est un système de $n$ équations linéaires à $p$ inconnues, $(S)AX = B$, alors le rang du système $(S)$ est celui de la matrice $A$.

### Calcul du rang d'une famille de vecteurs, d'une application linéaire

Par définition, le rang d'un système d'équations linéaires est celui de la matrice des coefficients. Plus généralement, tout calcul de rang se ramène à celui d'une matrice :

<!-- p. 9 -->
Méthode 19.7.— Comment calculer le rang d'une famille de vecteurs $\mathcal{A} = (a_{1}, \ldots, a_{p})$ une famille de p vecteurs de $E_{n}$. Pour calculer le rang de A : ① Déterminer la matrice A représentative de A dans une base E de $E_{p}$.

## L12 p. 9, lignes 364-393
Méthode 19.8.— Comment calculer le rang d'une application linéaire
Soit $a \in \mathcal{L}(E_p, F_n)$ une application linéaire de $E_p$ vers $F_n$. Pour calculer le rang de $a$ :
① Déterminer la matrice $A$ représentative de $a$ relative à des bases $\mathcal{E}$ et $\mathcal{F}$ de $E_p$ et $F_n$.
② Calculer le rang $r$ de $A$ grâce à la méthode 19.9.

3 Conclure $\operatorname{Rg}(a) = \operatorname{Rg}(A) = r$.

### Calcul du rang d'une matrice par la méthode de Gauss

Grâce à l'utilisation répétée de la proposition 19.12 sur les lignes et/ou sur les colonnes, la méthode du pivot de Gauss permet d'échelonner une matrice de proche en proche en conservant le rang à chaque étape. Le rang de A est alors égal au rang de sa réduite de Gauss E :

Méthode 19.9.— Comment calculer le rang de A par la méthode de Gauss
Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$.

1 À l'aide d'opérations élémentaires sur les lignes (ou sur les colonnes), on échelonne A de proche en proche jusqu'à obtenir sa réduite de Gauss, il s'agit d'une matrice échelonnée E de la forme :

$$
E = \left( \begin{array}{cccccc} a_{1, 1} & a_{1, 2} & \dots & a_{1, r} & \dots & a_{1, p} \\ 0 & a_{2, 2} & \dots & a_{2, r} & \dots & a_{2, p} \\ & 0 & \ddots & \vdots & & \vdots \\ \vdots & & \ddots & a_{\boldsymbol {r}, \boldsymbol {r}} & \dots & a_{r, p} \\ \vdots & & & 0 & \dots & 0 \\ & & & & \ddots & \vdots \\ 0 & & \dots & \dots & & 0 \end{array} \right) \quad \text {ou} \quad E = \left( \begin{array}{ccccccc} a_{1, 1} & 0 & \dots & \dots & 0 \\ a_{2, 1} & a_{2, 2} & \ddots & & \\ \vdots & \vdots & \ddots & 0 & \\ a_{r, 1} & a_{r, 2} & \dots & a_{\boldsymbol {r}, \boldsymbol {r}} & 0 \\ \vdots & \vdots & & \vdots & \ddots \\ a_{n, 1} & a_{n, 2} & \dots & a_{n, r} & 0 & \dots & 0 \end{array} \right)
$$

où les coefficients diagonaux $a_{i,i}$ pour $1 \leqslant i \leqslant r$ sont non nuls.

② Comme le rang est préservé, on peut alors conclure $\mathrm{Rg}(A)=\mathrm{Rg}(E)=r$.

Notation : On note $A \sim B$ lorsque $B$ se déduit de $A$ par opérations élémentaires, sur les lignes ou les colonnes.

Example: $\operatorname{Rg}\left( \begin{array}{rrr}2 & -3 & -4\\ 3 & 1 & 5\\ -1 & 0 & -1\\ 0 & 2 & 4 \end{array} \right) = \operatorname{Rg}\left( \begin{array}{rrr}1 & 0 & 1\\ 2 & -3 & -4\\ 3 & 1 & 5\\ 0 & 2 & 4 \end{array} \right) = \operatorname{Rg}\left( \begin{array}{rrr}1 & 0 & 1\\ 0 & -3 & -6\\ 0 & 1 & 2\\ 0 & 2 & 4 \end{array} \right) = \operatorname{Rg}\left( \begin{array}{rrr}1 & 0 & 1\\ 0 & 1 & 2\\ 0 & 0 & 0\\ 0 & 0 & 0 \end{array} \right) = 2.$

Mise en œuvre : exercice 19.14 et exercice 19.15.

## L13 p. 12, lignes 531-681
Si $(A,B)\in \mathcal{M}_n(\mathbb{IK})^2$ vérifient $AB = I_n$, alors $A$ et $B$ sont inversibles et inverses l'une de l'autre.

Démonstration page 862

Principe de démonstration. En notant u et v les endomorphismes canoniquement associés à A et B respectivement, commencer par montrer, au choix, que u est surjectif ou que v est injectif.

### 3 Rang et opérations élémentaires

Proposition 16

Multiplier une matrice à droite par une matrice inversible conserve son image, donc son rang.

.Démonstration page 862.

Conséquence Effectuer une opération élémentaire sur les colonnes d'une matrice conserve son image, donc son rang, puisque cela revient à la multiplier à droite par la matrice d'opération élémentaire associée.

Proposition 17

Multiplier une matrice à gauche par une matrice inversible conserve son noyau, donc son rang.

Démonstration page 862

Conséquence Effectuer une opération élémentaire sur les lignes d'une matrice conserve son noyau, donc son rang, puisque cela revient à la multiplier à gauche par la matrice d'opération élémentaire associée.

Corollaire 18

Les opérations élémentaires conservent le rang.

Remarque La conservation du rang par multiplication par une matrice inversible (donnée par les deux propositions précédentes) est la traduction matricielle de l'invariance du rang par composition par un isomorphisme (proposition 18 de la page 824).

<!-- p. 13 -->
### 4 Rang et transposition

La démonstration de la proposition suivante est hors-programme. Elle est néanmoins proposée dans l'exercice 24.16 de la page 866.

Proposition 19

Une matrice et sa transposée ont même rang.

Conséquence Puisque les vecteurs colonnes de $A^{T}$ sont les transposés des vecteurs lignes de A, l'invariance du rang par transposition nous dit que le rang de A, dont on sait déjà qu'il vaut le rang de la famille de ses colonnes, est aussi égal au rang de la famille de ses lignes.

Remarque Pour récapituler, le rang d'une matrice $A \in \mathcal{M}_{n,p}(\mathbb{K})$ est égal :

- au rang de la famille de ses colonnes;

- au rang de la famille de ses lignes;

- au rang de toute application linéaire représentée par $A$ ;

- au rang de toute famille de vecteurs dont $A$ est la matrice dans une base.

### 5 Méthodes pratiques de calcul de rang

Rappelons qu'appliquer une opération élémentaire sur les lignes ou les colonnes d'une matrice ne modifie pas son rang (cf. corollaire 18 de la page précédente).

Point méthode Pour calculer le rang d'une matrice, on peut chercher à la transformer, par opérations élémentaires, en une matrice dont le rang est plus simple à déterminer.

Ex. 17. Illustrons le point méthode précédent : déterminons le rang de $A = \left( \begin{array}{cccc}1 & 2 & -1 & 3\\ 2 & 1 & 0 & 4\\ 4 & 5 & -2 & 10\\ 3 & 0 & 1 & 5 \end{array} \right)$ en la transformant en une matrice dont le rang est plus

simple à calculer. Les opérations élémentaires :

$$
L_{2} \leftarrow L_{2} - 2 L_{1}, \quad L_{3} \leftarrow L_{3} - 4 L_{1} \quad \text { et } \quad L_{4} \leftarrow L_{4} - 3 L_{1}
$$

transforment A en la matrice suivante (qui a même rang que A) :

$$
\left( \begin{array}{cccc} 1 & 2 & -1 & 3 \\ 0 & -3 & 2 & -2 \\ 0 & -3 & 2 & -2 \\ 0 & -6 & 4 & -4 \end{array} \right).
$$

Les opérations élémentaires $L_{3} \leftarrow L_{3} - L_{2}$ et $L_{4} \leftarrow L_{4} - 2L_{2}$ donnent alors la matrice :

$$
\left( \begin{array}{cccc} 1 & 2 & -1 & 3 \\ 0 & -3 & 2 & -2 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right).
$$

Cette matrice étant de rang 2 (les deux premières lignes ne sont pas proportionnelles, et les deux dernières sont nulles), on a donc rg A = 2.

<!-- p. 14 -->
### Chapitre 24. Représentation matricielle

Lorsque l'on veut calculer le rang d'une matrice, la proposition suivante peut se révéler utile.

Proposition 20

Soit $A = (a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} \in \mathcal{M}_{n,p}(\mathbb{K})$ vérifiant :

$a_{1,1} \neq 0 \quad \text{et} \quad \forall i \in [2,n] \quad a_{i,1} = 0.$

Alors on a :

$\operatorname{rg}(A) = 1 + \operatorname{rg}(\widetilde{A})$

où $\widetilde{A}$ est la sous-matrice $\tilde{A} = (a_{i,j})_{\substack{2 \leqslant i \leqslant n \\ 2 \leqslant j \leqslant p}}$.

$$
A = \left( \begin{array}{cc} a_{1, 1} & (\star) \\ \hline 0 & \\ \vdots & \widetilde {A} \\ 0 & \end{array} \right)
$$

Démonstration. Notons $(L_{1},\ldots ,L_{n})$ la famille des lignes de $A$. Le fait que $a_{1,1}\neq 0$ assure que $L_{1}\notin \mathrm{Vect}(L_{2},\dots ,L_{n})$. On a donc:

$$
\operatorname{rg} \left(L_{1}, \dots , L_{n}\right) = 1 + \dim \operatorname{Vect} \left(L_{2}, \dots , L_{n}\right) \quad c^{\prime} \text {est-à-dire} \quad \operatorname{rg} A = 1 + \operatorname{rg} \left(L_{2}, \dots , L_{n}\right).
$$

Or, la matrice de taille $(n-1,p)$ dont les lignes sont $L_{2},\ldots,L_{n}$ est la matrice dont la première colonne est nulle, et les autres celles de $\widetilde{A}$. On a donc $\operatorname{rg}(L_{2},\ldots,L_{n})=\operatorname{rg}\widetilde{A}$, puis :

$$
\mathrm{rg} A = 1 + \mathrm{rg} \widetilde {A}.
$$

$\sqrt{\text{Ex. 18. Soit } (a, b, c) \in \mathbb{R}^3}$. Déterminons le rang de la matrice $A = \left( \begin{array}{cccc}1 & 2 & 3 & 4\\ 2 & 3 & 4 & 5\\ 3 & 4 & 5 & 6\\ a & b & a & c \end{array} \right)$

Les opérations élémentaires :

$$
L_{2} \leftarrow L_{2} - 2 L_{1}, \quad L_{3} \leftarrow L_{3} - 3 L_{1} \quad \text { et } \quad L_{4} \leftarrow L_{4} - a L_{1},
$$

transforment A en la matrice (qui a même rang que A) :

$$
\left( \begin{array}{cccc} 1 & 2 & 3 & 4 \\ 0 & -1 & -2 & -3 \\ 0 & -2 & -4 & -6 \\ 0 & b - 2 a & -2 a & c - 4 a \end{array} \right).
$$

La proposition 20 offre alors $\operatorname{rg} A = 1 + \operatorname{rg} A_1$ avec $A_1 = \left( \begin{array}{ccc} -1 & -2 & -3 \\ -2 & -4 & -6 \\ b - 2a & -2a & c - 4a \end{array} \right)$.

Les opérations $L_{2} \leftarrow L_{2}-2L_{1}$ et $L_{3} \leftarrow L_{3}+(b-2a)L_{1}$ transforment alors $A_{1}$ en la matrice:

$$
\left( \begin{array}{ccc} - 1 & -2 & -3 \\ 0 & 0 & 0 \\ 0 & 2 (a - b) & 2 a - 3 b + c \end{array} \right).
$$

On en déduit que $\operatorname{rg} A_1 = 1 + \operatorname{rg} A_2$ avec $A_2 = \left( \begin{array}{cc}0 & 0\\ 2(a - b) & 2a - 3b + c \end{array} \right)$.

On obtient finalement :

- si $a = b$ et $2a - 3b + c = 0$, i.e. si $a = b = c$, alors $\operatorname{rg} A_2 = 0$ puis $\operatorname{rg} A = 2$,

- sinon, on a $\operatorname{rg} A_2 = 1$ donc $\operatorname{rg} A = 3$.

<!-- p. 15 -->
### III Changements de bases

### 1 Matrice de changement de base

## L13 p. 18, lignes 886-940
Ainsi, les deux matrices A et D sont semblables.

<!-- p. 19 -->
### IV Lien avec les systèmes linéaires

Soit (S) un système linéaire d'écriture matricielle :

$$
(\mathcal {S}): A X = B \quad \text { avec } \quad A \in \mathcal {M}_{n, p} (\mathbb {K}) \quad \text { et } \quad B \in \mathbb {K}^{n}.
$$

- On appelle rang de $(\mathcal{S})$ le rang de sa matrice associée $A$ ; on le note rg $\mathcal{S}$.

- Le système homogène $(\mathcal{S}_0):AX = 0$ a pour ensemble solution $S_0 = \mathrm{Ker}(A)$ ; c'est donc un sous-espace vectoriel de $\mathbb{K}^p$, de dimension $p - \mathrm{rg}A$, i.e. $p - \mathrm{rg}\mathcal{S}$.

- L'ensemble $\{AX \mid X \in \mathbb{K}^p\}$ n'est rien d'autre que $\operatorname{Im}(A)$ ; ainsi, le système $(\mathcal{S})$ est compatible si, et seulement si, $B \in \operatorname{Im} A$.

- Si $X_{1}$ est une solution de $(\mathcal{S})$, alors l'ensemble $S$ des solutions de $(\mathcal{S})$ est :

$$
S = \left\{X_{1} + X_{0} \quad \text { avec } \quad X_{0} \in S_{0} \right\} = X_{1} + S_{0} ;
$$

- Dans le cas où $n = p$, la matrice $A$ est carrée; si elle est inversible, alors le système ( $S$ ) possède une unique solution, donnée par $A^{-1}B$ ; dans ce cas, on dit que le système linéaire ( $S$ ) est un système de Cramer.

$\sqrt{\text{Ex. 23. Soit } A = \left( \begin{array}{ccc}1 & 2 & 3\\ 3 & 2 & 5\\ -1 & 2 & 1 \end{array} \right)\in \mathcal{M}_3(\mathbb{R})$. Les deux premières colonnes étant non propor-

tionnelles, mais la troisième étant somme des deux premières, on a rg A = 2. Déterminons une équation de Im A. Pour $Y \in IR^{3}$, on a $Y \in Im A$ si, et seulement si, le système (S) : AX = Y

est compatible. En notant $X = \left( \begin{array}{c}x_{1}\\ x_{2}\\ x_{3} \end{array} \right)$ et $Y = \left( \begin{array}{c}y_{1}\\ y_{2}\\ y_{3} \end{array} \right)$, on a :

$$
(\mathcal {S}) \Longleftrightarrow \left\{ \begin{array}{r c l} x_{1} + 2 x_{2} + 3 x_{3} & = & y_{1} \\ 3 x_{1} + 2 x_{2} + 5 x_{3} & = & y_{2} \\ -x_{1} + 2 x_{2} + x_{3} & = & y_{3}. \end{array} \right.
$$

Les opérations élémentaires $L_{2} \leftarrow L_{2} - 3L_{1}$ et $L_{3} \leftarrow L_{3} + L_{1}$ dans un premier temps, puis $L_{3} \leftarrow L_{3} + L_{2}$ dans un second temps, donnent :

$$
(\mathcal {S}) \Longleftrightarrow \left\{ \begin{array}{r c l} x_{1} + 2 x_{2} + 3 x_{3} & = & y_{1} \\ -4 x_{2} - 4 x_{3} & = & -3 y_{1} + y_{2} \\ 4 x_{2} + 4 x_{3} & = & y_{1} + y_{3} \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{r c l} x_{1} + 2 x_{2} + 3 x_{3} & = & y_{1} \\ -4 x_{2} - 4 x_{3} & = & -3 y_{1} + y_{2} \\ 0 & = & -2 y_{1} + y_{2} + y_{3}. \end{array} \right.
$$

Le système est compatible si, et seulement si, $-2y_{1} + y_{2} + y_{3} = 0$. Autrement dit, pour tout $Y = \begin{pmatrix} y_{1} \\ y_{2} \\ y_{3} \end{pmatrix} \in IR^{3}$, on a $Y \in Im A \iff -2y_{1} + y_{2} + y_{3} = 0$.

Une équation de Im A est donc $-2y_{1} + y_{2} + y_{3} = 0$.

<!-- p. 20 -->
## Démonstrations

Proposition 1 Notons $\mathcal{B} = (e_1, \ldots, e_n)$.

## L13 p. 22, lignes 1087-1129
$$

c'est-à-dire $\dim\operatorname{Im}u=\dim\operatorname{Im}A$, ou encore $\operatorname{rg}u=\operatorname{rg}A$.

Proposition 15 Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ et $B \in \mathcal{M}_{n}(\mathbb{K})$ vérifiant $AB = I_{n}$.

Désignons par $u$ et $v$ les endomorphismes de $\mathbb{K}^n$ canoniquement associés à $A$ et $B$ respectivement. Alors l'hypothèse $AB = I_n$ entraîne $u \circ v = \mathrm{Id}_{\mathbb{K}^n}$. L'endomorphisme $u$ est donc surjectif et, comme c'est un endomorphisme d'un espace vectoriel de dimension finie, on en déduit qu'il est bijectif. Par suite, $A$ est inversible. En multipliant alors la relation $AB = I_n$ par $A^{-1}$ à gauche, on obtient $B = A^{-1}$. On en déduit donc que $B$ est inversible et, en passant à l'inverse dans la relation précédente, on a $B^{-1} = A$.

Proposition 16 Soit $(A, B) \in \mathcal{M}_{n,p}(\mathbb{IK}) \times \mathcal{GL}_p(\mathbb{IK})$. Montrons que $\operatorname{Im}(AB) = \operatorname{Im}(A)$. Notons $u \in \mathcal{L}(\mathbb{IK}^p, \mathbb{IK}^n)$ et $v \in \mathcal{L}(\mathbb{IK}^p)$ les applications linéaires canoniquement associées à $A$ et $B$ respectivement. Alors la matrice $AB$ est la matrice de $u \circ v$ dans les bases canoniques de $\mathbb{IK}^p$ et $\mathbb{IK}^n$ ; on a donc $\operatorname{Im}(AB) = \operatorname{Im}(u \circ v)$. De plus, $B$ est inversible, donc $v$ est un automorphisme; en particulier, la surjectivité de $v$ donne $\operatorname{Im} v = \mathbb{IK}^p$, d'où:

$$
\begin{array}{c} \operatorname{Im} (A B) = \operatorname{Im} (u \circ v) = u (\operatorname{Im} v) \\ = u (\mathbb {K}^{p}) = \operatorname{Im} u = \operatorname{Im} A. \end{array}
$$

Proposition 17 Soit $(A,B)\in \mathcal{M}_{n,p}(\mathbb{K})\times \mathcal{GL}_n(\mathbb{K})$

- Montrons que $\operatorname{Ker}(BA) = \operatorname{Ker}(A)$. Notons $u \in \mathcal{L}(\mathbb{IK}^p, \mathbb{IK}^n)$ et $v \in \mathcal{L}(\mathbb{IK}^n)$ les applications linéaires canoniquement associées à $A$ et $B$ respectivement. Alors $BA$ est la matrice de $v \circ u$ dans les bases canoniques de $\mathbb{IK}^p$ et $\mathbb{IK}^n$ ; on a donc :

$$
\operatorname{Ker} (B A) = \operatorname{Ker} (v \circ u).
$$

Comme B est inversible, v est un automorphisme, donc en particulier injectif. Pour $x \in K^{p}$, on a alors, en utilisant le fait que $\operatorname{Ker} v = \{0\}$ :

$$
(v \circ u) (x) = 0 \Longleftrightarrow u (x) \in \operatorname{Ker} v \Longleftrightarrow u (x) = 0.
$$

Cela prouve que $\operatorname{Ker}(v \circ u) = \operatorname{Ker}(u)$, i.e. $\operatorname{Ker}(BA) = \operatorname{Ker}(A)$.

- Le fait que BA et A aient même rang provient alors du théorème du rang puisque, ces deux matrices ayant p colonnes, on a :

$$
\operatorname{rg} A = p - \dim \operatorname{Ker} (A) \quad \text { et } \quad \operatorname{rg} (B A) = p - \dim \operatorname{Ker} (B A).
$$

<!-- p. 23 -->
Proposition 21 Notons $X = \left( \begin{array}{c}x_{1}\\ \vdots \\ x_{n} \end{array} \right),X^{\prime} = \left( \begin{array}{c}x_{1}^{\prime}\\ \vdots \\ x_{n}^{\prime} \end{array} \right)$ et $P = (p_{i,j})_{1\leqslant i,j\leqslant n}$. On a :

$$
x = \sum_{j = 1}^{n} x_{j}^{\prime} e_{j}^{\prime} = \sum_{j = 1}^{n} x_{j}^{\prime} \left(\sum_{i = 1}^{n} p_{i, j} e_{i}\right) = \sum_{i = 1}^{n} \left(\sum_{j = 1}^{n} p_{i, j} x_{j}^{\prime}\right) e_{i},
$$

## L14 p. 2, lignes 77-227
$$
A = \left( \begin{array}{cccc} 1 & 2 & -\frac {1}{2} & 0 \\ 2 & 4 & -1 & 0 \end{array} \right) \in M_{2, 4} (\mathbb {K})
$$

est par définition le rang de la famille de vecteurs de $\mathbb{K}^2: \left\{v_1 = \binom{1}{2}, v_2 = \binom{2}{4}, v_3 = \binom{-\frac{1}{2}}{-1}, v_4 = \binom{0}{0}\right\}$. Tous ces vecteurs sont colinéaires à $v_1$, donc le rang de la famille $\{v_1, v_2, v_3, v_4\}$ est 1 et ainsi $\operatorname{rg} A = 1$.

Réciproquement, on se donne une famille de p vecteurs $\{v_{1},\ldots,v_{p}\}$ d'un espace vectoriel E de dimension n. Fixons une base $B=\{e_{1},\ldots,e_{n}\}$ de E. Chaque vecteur $v_{j}$ se décompose dans la base $B:v_{j}=a_{1j}e_{1}+$ $\cdots+a_{ij}e_{i}+\cdots+a_{nj}e_{n}$, ce que l'on note $v_{j}=\begin{pmatrix}a_{1j}\\ \vdots\\ a_{ij}\\ \vdots\\ a_{nj}\end{pmatrix}_{B}$. En juxtaposant ces vecteurs colonnes, on obtient une matrice $A\in M_{n,p}(\mathbb{K})$. Le rang de la famille $\{v_{1},\ldots,v_{p}\}$ est égal au rang de la matrice A.

### Définition 3.

On dit qu'une matrice est échelonnée par rapport aux colonnes si le nombre de zéros commençant une colonne croît strictement colonne après colonne, jusqu'à ce qu'il ne reste plus que des zéros. Autrement dit, la matrice transposée est échelonnée par rapport aux lignes.

Voici un exemple d'une matrice échelonnée par colonnes ; les \* désignent des coefficients quelconques, les +

<!-- p. 3 -->
des coefficients non nuls :

$$
\left( \begin{array}{cccccc} + & 0 & 0 & 0 & 0 & 0 \\ * & 0 & 0 & 0 & 0 & 0 \\ * & + & 0 & 0 & 0 & 0 \\ * & * & + & 0 & 0 & 0 \\ * & * & * & 0 & 0 & 0 \\ * & * & * & + & 0 & 0 \end{array} \right)
$$

Le rang d'une matrice échelonnée est très simple à calculer.

### Proposition 2.

Le rang d'une matrice échelonnée par colonnes est égal au nombre de colonnes non nulles.

Par exemple, dans la matrice échelonnée donnée en exemple ci-dessus, 4 colonnes sur 6 sont non nulles, donc le rang de cette matrice est 4.

La preuve de cette proposition consiste à remarquer que les vecteurs colonnes non nuls sont linéairement indépendants, ce qui au vu de la forme échelonnée de la matrice est facile.

### 1.3. Opérations conservant le rang

### Proposition 3.

Le rang d'une matrice ayant les colonnes $C_1, C_2, \ldots, C_p$ n'est pas modifié par les trois opérations élémentaires suivantes sur les vecteurs :

1. $C_{i} \leftarrow \lambda C_{i}$ avec $\lambda \neq 0$ : on peut multiplier une colonne par un scalaire non nul.

2. $C_{i} \leftarrow C_{i} + \lambda C_{j}$ avec $\lambda \in K$ (et $j \neq i$ ): on peut ajouter à la colonne $C_{i}$ un multiple d'une autre colonne $C_{j}$.
3. $C_{i} \leftrightarrow C_{j}$ : on peut échanger deux colonnes.

Plus généralement, l'opération $C_i \leftarrow C_i + \sum_{i \neq j} \lambda_j C_j$ conserve le rang de la matrice.

On a même un résultat plus fort, comme vous le verrez dans la preuve : l'espace vectoriel engendré par les vecteurs colonnes est conservé par ces opérations.

Démonstration. Le premier et troisième point de la proposition sont faciles.

Pour simplifier l'écriture de la démonstration du deuxième point, montrons que l'opération $C_1 \leftarrow C_1 + \lambda C_2$ ne change pas le rang. Notons $v_i$ le vecteur correspondant à la colonne $C_i$ d'une matrice $A$. L'opération sur les colonnes $C_1 \leftarrow C_1 + \lambda C_2$ change la matrice $A$ en une matrice $A'$ dont les vecteurs colonnes sont : $v_1 + \lambda v_2, v_2, v_3, \ldots, v_p$.

Il s'agit de montrer que les sous-espaces $F = \text{Vect}(v_1, v_2, \ldots, v_p)$ et $G = \text{Vect}(v_1 + \lambda v_2, v_2, v_3, \ldots, v_p)$ ont la même dimension. Nous allons montrer qu'ils sont égaux!

- Tout générateur de $G$ est une combinaison linéaire des $v_i$, donc $G \subset F$.

- Pour montrer que $F \subset G$, il suffit de montrer $v_1$ est combinaison linéaire des générateurs de $G$, ce qui s'écrit : $v_1 = (v_1 + \lambda v_2) - \lambda v_2$.

Conclusion : $F = G$ et donc $\dim F = \dim G$.

Méthodologie. Comment calculer le rang d'une matrice ou d'un système de vecteurs ?

Il s'agit d'appliquer la méthode de Gauss sur les colonnes de la matrice A (considérée comme une juxtaposition de vecteurs colonnes). Le principe de la méthode de Gauss affirme que par les opérations élémentaires $C_{i} \leftarrow \lambda C_{i}, C_{i} \leftarrow C_{i} + \lambda C_{j}, C_{i} \leftrightarrow C_{j}$, on transforme la matrice A en une matrice échelonnée par rapport aux colonnes. Le rang de la matrice est alors le nombre de colonnes non nulles.

Remarque : la méthode de Gauss classique concerne les opérations sur les lignes et aboutit à une matrice échelonnée par rapport aux lignes. Les opérations sur les colonnes de A correspondent aux opérations sur les lignes de la matrice transposée $A^{T}$.

<!-- p. 4 -->
### 1.4. Exemples

### Exemple 3.

Quel est le rang de la famille des 5 vecteurs suivants de $\mathbb{R}^{4}$ ?

$$
v_{1} = \left( \begin{array}{c} 1 \\ 1 \\ 1 \\ 1 \end{array} \right) \qquad v_{2} = \left( \begin{array}{c} - 1 \\ 2 \\ 0 \\ 1 \end{array} \right) \qquad v_{3} = \left( \begin{array}{c} 3 \\ 2 \\ -1 \\ -3 \end{array} \right) \qquad v_{4} = \left( \begin{array}{c} 3 \\ 5 \\ 0 \\ -1 \end{array} \right) \qquad v_{5} = \left( \begin{array}{c} 3 \\ 8 \\ 1 \\ 1 \end{array} \right)
$$

On est ramené à calculer le rang de la matrice :

$$
\left( \begin{array}{ccccc} 1 & -1 & 3 & 3 & 3 \\ 1 & 2 & 2 & 5 & 8 \\ 1 & 0 & -1 & 0 & 1 \\ 1 & 1 & -3 & -1 & 1 \end{array} \right)
$$

En faisant les opérations $C_2 \leftarrow C_2 + C_1$, $C_3 \leftarrow C_3 - 3C_1$, $C_4 \leftarrow C_4 - 3C_1$, $C_5 \leftarrow C_5 - 3C_1$, on obtient des zéros sur la première ligne à droite du premier pivot :

$$
\left( \begin{array}{ccccc} 1 & -1 & 3 & 3 & 3 \\ 1 & 2 & 2 & 5 & 8 \\ 1 & 0 & -1 & 0 & 1 \\ 1 & 1 & -3 & -1 & 1 \end{array} \right) \sim \left( \begin{array}{ccccc} 1 & 0 & 0 & 0 & 0 \\ 1 & 3 & -1 & 2 & 5 \\ 1 & 1 & -4 & -3 & -2 \\ 1 & 2 & -6 & -4 & -2 \end{array} \right)
$$

On échange $C_{2}$ et $C_{3}$ par l'opération $C_{2} \leftrightarrow C_{3}$ pour avoir le coefficient -1 en position de pivot et ainsi éviter d'introduire des fractions.

$$
\left( \begin{array}{ccccc} 1 & 0 & 0 & 0 & 0 \\ 1 & 3 & -1 & 2 & 5 \\ 1 & 1 & -4 & -3 & -2 \\ 1 & 2 & -6 & -4 & -2 \end{array} \right) \sim \left( \begin{array}{ccccc} 1 & 0 & 0 & 0 & 0 \\ 1 & -1 & 3 & 2 & 5 \\ 1 & -4 & 1 & -3 & -2 \\ 1 & -6 & 2 & -4 & -2 \end{array} \right)
$$

En faisant les opérations $C_{3} \leftarrow C_{3} + 3C_{2}$, $C_{4} \leftarrow C_{4} + 2C_{2}$ et $C_{5} \leftarrow C_{5} + 5C_{2}$, on obtient des zéros à droite de ce deuxième pivot :

$$
\left( \begin{array}{ccccc} 1 & 0 & 0 & 0 & 0 \\ 1 & -1 & 3 & 2 & 5 \\ 1 & -4 & 1 & -3 & -2 \\ 1 & -6 & 2 & -4 & -2 \end{array} \right) \sim \left( \begin{array}{ccccc} 1 & 0 & 0 & 0 & 0 \\ 1 & -1 & 0 & 0 & 0 \\ 1 & -4 & -11 & -11 & -22 \\ 1 & -6 & -16 & -16 & -32 \end{array} \right)
$$

Enfin, en faisant les opérations $C_4 \leftarrow C_4 - C_3$ et $C_5 \leftarrow C_5 - 2C_3$, on obtient une matrice échelonnée par colonnes :

$$
\left( \begin{array}{ccccc} 1 & 0 & 0 & 0 & 0 \\ 1 & -1 & 0 & 0 & 0 \\ 1 & -4 & -11 & -11 & -22 \\ 1 & -6 & -16 & -16 & -32 \end{array} \right) \sim \left( \begin{array}{ccccc} 1 & 0 & 0 & 0 & 0 \\ 1 & -1 & 0 & 0 & 0 \\ 1 & -4 & -11 & 0 & 0 \\ 1 & -6 & -16 & 0 & 0 \end{array} \right)
$$

Il y a 3 colonnes non nulles : on en déduit que le rang de la famille de vecteurs $\{v_{1}, v_{2}, v_{3}, v_{4}, v_{5}\}$ est 3. En fait, nous avons même démontré que

$$
\mathrm{Vect} (\nu_{1}, \nu_{2}, \nu_{3}, \nu_{4}, \nu_{5}) = \mathrm{Vect} \left(\left( \begin{array}{c} 1 \\ 1 \\ 1 \\ 1 \end{array} \right), \left( \begin{array}{c} 0 \\ -1 \\ -4 \\ -6 \end{array} \right), \left( \begin{array}{c} 0 \\ 0 \\ -11 \\ -16 \end{array} \right)\right).
$$

### Exemple 4.

Considérons les trois vecteurs suivants dans $\mathbb{R}^{5}: v_{1} = (1,2,1,2,0)$, $v_{2} = (1,0,1,4,4)$ et $v_{3} = (1,1,1,0,0)$. Montrons que la famille $\{v_{1}, v_{2}, v_{3}\}$ est libre dans $\mathbb{R}^{5}$. Pour cela, calculons le rang de cette famille de vecteurs ou, ce qui revient au même, celui de la matrice suivante :

<!-- p. 5 -->
$$
\left( \begin{array}{ccc} 1 & 1 & 1 \\ 2 & 0 & 1 \\ 1 & 1 & 1 \\ 2 & 4 & 0 \\ 0 & 4 & 0 \end{array} \right).
$$

Par des opérations élémentaires sur les colonnes, on obtient :

$$
\left( \begin{array}{ccc} 1 & 1 & 1 \\ 2 & 0 & 1 \\ 1 & 1 & 1 \\ 2 & 4 & 0 \\ 0 & 4 & 0 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 0 & 0 \\ 2 & -2 & -1 \\ 1 & 0 & 0 \\ 2 & 2 & -2 \\ 0 & 4 & 0 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 0 & 0 \\ 2 & -1 & -1 \\ 1 & 0 & 0 \\ 2 & 1 & -2 \\ 0 & 2 & 0 \end{array} \right) \sim \left( \begin{array}{ccc} 1 & 0 & 0 \\ 2 & -1 & 0 \\ 1 & 0 & 0 \\ 2 & 1 & -3 \\ 0 & 2 & -2 \end{array} \right)
$$

Comme la dernière matrice est échelonnée par colonnes et que ses 3 colonnes sont non nulles, on en déduit que la famille $\{v_{1}, v_{2}, v_{3}\}$ constituée de 3 vecteurs est de rang 3, et donc qu'elle est libre dans $\mathbb{R}^{5}$.

### Exemple 5.

Considérons les quatre vecteurs suivants dans $\mathbb{R}^{3}: \nu_{1} = (1,2,3)$, $\nu_{2} = (2,0,6)$, $\nu_{3} = (3,2,1)$ et $\nu_{4} = (-1,2,2)$. Montrons que la famille $\{\nu_{1}, \nu_{2}, \nu_{3}, \nu_{4}\}$ engendre $\mathbb{R}^{3}$. Pour cela, calculons le rang de cette famille de vecteurs ou, ce qui revient au même, celui de la matrice suivante :

$$
\left( \begin{array}{cccc} 1 & 2 & 3 & -1 \\ 2 & 0 & 2 & 2 \\ 3 & 6 & 1 & 2 \end{array} \right).
$$

Par des opérations élémentaires sur les colonnes, on obtient :

$$
\left( \begin{array}{cccc} 1 & 2 & 3 & -1 \\ 2 & 0 & 2 & 2 \\ 3 & 6 & 1 & 2 \end{array} \right) \sim \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 2 & -4 & -4 & 4 \\ 3 & 0 & -8 & 5 \end{array} \right) \sim \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 2 & -4 & 0 & 0 \\ 3 & 0 & -8 & 5 \end{array} \right) \sim \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 2 & -4 & 0 & 0 \\ 3 & 0 & -8 & 0 \end{array} \right)
$$

La famille $\{v_{1}, v_{2}, v_{3}, v_{4}\}$ est donc de rang 3. Cela signifie que $\operatorname{Vect}(v_{1}, v_{2}, v_{3}, v_{4})$ est un sous-espace vectoriel de dimension 3 de $R^{3}$. On a donc $\operatorname{Vect}(v_{1}, v_{2}, v_{3}, v_{4}) = \mathbb{R}^{3}$. Autrement dit, la famille $\{v_{1}, v_{2}, v_{3}, v_{4}\}$ engendre $R^{3}$.

### 1.5. Rang et matrice inversible

Nous anticipons sur la suite, pour énoncer un résultat important :

Théorème 1 (Matrice inversible et rang).

Une matrice carrée de taille n est inversible si et seulement si elle est de rang n.

## L14 p. 5, lignes 234-264
\begin{array}{r c l} A \text {de rang} n & \Longleftrightarrow & f \text {de rang} n \\ & \Longleftrightarrow & f \text {surjective} \\ & \Longleftrightarrow & f \text {bijective} \\ & \Longleftrightarrow & A \text {inversible.} \end{array}
$$

Nous avons utilisé le fait qu'un endomorphisme d'un espace vectoriel de dimension finie est bijectif si et seulement s'il est surjectif et le théorème sur la caractérisation de la matrice d'un isomorphisme.

<!-- p. 6 -->
### 1.6. Rang engendré par les vecteurs lignes

On a considéré jusqu'ici une matrice $A \in M_{n,p}(\mathbb{K})$ comme une juxtaposition de vecteurs colonnes $(v_{1},\ldots,v_{p})$ et défini rgA = dimVect( $v_{1},\ldots,v_{p}$ ). Considérons maintenant que A est aussi une superposition de vecteurs lignes $(w_{1},\ldots,w_{n})$.

Proposition 4.

$\operatorname{rg} A = \dim \operatorname{Vect}(w_1, \ldots, w_n)$

Nous admettrons ce résultat. Autrement dit : l'espace vectoriel engendré par les vecteurs colonnes et l'espace vectoriel engendré par les vecteurs lignes sont de même dimension.

Une formulation plus théorique est que le rang d'une matrice égale le rang de sa transposée :

$$
\boxed {\operatorname{rg} A = \operatorname{rg} A^{T}}
$$

Attention! Les dimensions dim $\operatorname{Vect}(v_1, \ldots, v_p)$ et dim $\operatorname{Vect}(w_1, \ldots, w_n)$ sont égales, mais les espaces vectoriels $\operatorname{Vect}(v_1, \ldots, v_p)$ et $\operatorname{Vect}(w_1, \ldots, w_n)$ ne sont pas les mêmes.

Mini-exercices.

1. Quel est le rang de la famille de vecteurs $\left(\left(\begin{array}{c}1\\2\end{array}\right),\left(\begin{array}{c}3\\4\end{array}\right),\left(\begin{array}{c}0\\-2\\-1\end{array}\right),\left(\begin{array}{c}2\\2\end{array}\right)\right)$ ?

Même question pour $\left(\binom{1}{t},\binom{t}{1},\binom{1}{t}\right)$ en fonction du paramètre $t\in \mathbb{R}$.

2. Mettre sous forme échelonnée par rapport aux colonnes la matrice $\begin{pmatrix}1&2&-4&-2&-1\\0&-2&4&2&0\\1&1&-2&-1&1\end{pmatrix}$. Calculer

## L16 p. 12, lignes 504-581
Si $(A,B)\in \mathcal{M}_n(\mathbb{IK})^2$ vérifient $AB = I_n$, alors $A$ et $B$ sont inversibles et inverses l'une de l'autre.

Démonstration page 966

Principe de démonstration. En notant u et v les endomorphismes canoniquement associés à A et B respectivement, commencer par montrer, au choix, que u est surjectif ou que v est injectif.

### 4 Rang et opérations élémentaires

Proposition 15

Multiplier une matrice à droite par une matrice inversible conserve son image, et donc son rang.

Démonstration page 967

Conséquence Effectuer une opération élémentaire sur les colonnes d'une matrice conserve son image, et donc son rang, puisque cela revient à la multiplier à droite par la matrice d'opération élémentaire associée.

Proposition 16

Multiplier une matrice à gauche par une matrice inversible conserve son noyau, et donc son rang.

Démonstration page 967

Conséquence Effectuer une opération élémentaire sur les lignes d'une matrice conserve son noyau, et donc son rang, puisque cela revient à la multiplier à gauche par la matrice d'opération élémentaire associée.

Corollaire 17

Les opérations élémentaires conservent le rang.

### 5 Lien avec les systèmes linéaires

Soit (S) un système linéaire d'écriture matricielle :

$$
(\mathcal {S}): A X = B \quad \text { avec } \quad A \in \mathcal {M}_{n, p} (\mathbb {K}) \quad \text { et } \quad B \in \mathbb {K}^{n}.
$$

- On appelle rang de $(\mathcal{S})$ le rang de sa matrice associée $A$ ; on le note rg $\mathcal{S}$.

- Le système homogène $(\mathcal{S}_0):AX = 0$ a pour ensemble solution $S_0 = \mathrm{Ker}(A)$ ; c'est donc un sous-espace vectoriel de $\mathbb{K}^p$, de dimension $p - \mathrm{rg}A$, i.e. $p - \mathrm{rg}\mathcal{S}$.

- L'ensemble $\{AX \mid X \in \mathbb{K}^p\}$ n'est rien d'autre que $\operatorname{Im}(A)$ ; ainsi, le système $(\mathcal{S})$ est compatible si, et seulement si, $B \in \operatorname{Im} A$.

- Si $X_{1}$ est une solution de $(\mathcal{S})$, alors l'ensemble $S$ des solutions de $(\mathcal{S})$ est :

$$
S = X_{1} + S_{0};
$$

autrement dit, $S$ est le sous-espace affine passant par $X_{1}$ et dirigé par $S_{0}$.

- Dans le cas où $n = p$, la matrice $A$ est carrée; si elle est inversible, alors le système ( $S$ ) possède une unique solution, donnée par $A^{-1}B$ ; dans ce cas, on dit que le système linéaire ( $S$ ) est un système de Cramer.

<!-- p. 13 -->
Ex. 16. Soit $A = \left( \begin{array}{ccc} 1 & 2 & 3 \\ 3 & 2 & 5 \\ -1 & 2 & 1 \end{array} \right) \in \mathcal{M}_3(\mathbb{R})$. Les deux premières colonnes étant non proportionnelles, mais la troisième étant somme des deux premières, on a rg $A = 2$. Déterminons une équation de l'hyperplan Im $A$. Pour $Y \in \mathbb{R}^3$, on a $Y \in \operatorname{Im} A$ si, et seulement si, le système ( $S$ ) : $AX = Y$ est compatible. En notant $X = \left( \begin{array}{c} x_1 \\ x_2 \\ x_3 \end{array} \right)$ et $Y = \left( \begin{array}{c} y_1 \\ y_2 \\ y_3 \end{array} \right)$, on a :

$$
(\mathcal {S}) \Longleftrightarrow \left\{ \begin{array}{r c l} x_{1} + 2 x_{2} + 3 x_{3} & = & y_{1} \\ 3 x_{1} + 2 x_{2} + 5 x_{3} & = & y_{2} \\ -x_{1} + 2 x_{2} + x_{3} & = & y_{3}. \end{array} \right.
$$

Les opérations élémentaires $L_{2} \leftarrow L_{2} - 3L_{1}$ et $L_{3} \leftarrow L_{3} + L_{1}$ dans un premier temps, puis $L_{3} \leftarrow L_{3} + L_{2}$ dans un second temps, donnent :

$$
(\mathcal {S}) \Longleftrightarrow \left\{ \begin{array}{r c l} x_{1} + 2 x_{2} + 3 x_{3} & = & y_{1} \\ -4 x_{2} - 4 x_{3} & = & -3 y_{1} + y_{2} \\ 4 x_{2} + 4 x_{3} & = & y_{1} + y_{3} \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{r c l} x_{1} + 2 x_{2} + 3 x_{3} & = & y_{1} \\ -4 x_{2} - 4 x_{3} & = & -3 y_{1} + y_{2} \\ 0 & = & -2 y_{1} + y_{2} + y_{3}. \end{array} \right.
$$

Le système est compatible si, et seulement si, $-2y_{1} + y_{2} + y_{3} = 0$. Autrement dit, pour

tout $Y = \left( \begin{array}{c} y_{1} \\ y_{2} \\ y_{3} \end{array} \right) \in \mathbb{R}^{3}$, on a $Y \in \operatorname{Im} A \iff -2y_{1} + y_{2} + y_{3} = 0$.

Une équation de Im A est donc $-2y_{1} + y_{2} + y_{3} = 0$.

### II Changements de bases, équivalence et similitude

### 1 Matrice de changement de base

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$.

## L16 p. 16, lignes 772-922
Démonstration. Soit $(A,B)\in \mathcal{M}_{n,p}(\mathbb{K})^2$

- Si $\operatorname{rg}(A) = \operatorname{rg}(B) = r$, alors $A$ et $B$ sont équivalentes à $J_r$. Par transitivité de la relation « être équivalente à » (cf. remarque de la présente page), $A$ et $B$ sont alors équivalentes.

<!-- p. 17 -->
- Réciproquement, si $A$ et $B$ sont équivalentes, il existe $(P,Q)\in\mathcal{GL}_{n}(\mathbb{K})\times\mathcal{GL}_{p}(\mathbb{K})$ tel que $B=PAQ$. Alors $\mathrm{rg}(A)=\mathrm{rg}(B)$ par invariance du rang par multiplication par une matrice inversible (cf. propositions 15 et 16 de la page 954 page 954).

Corollaire 25

Une matrice et sa transposée ont même rang.

Démonstration page 968.

Conséquence Puisque les vecteurs colonnes de $A^{T}$ sont les transposés des vecteurs lignes de A, l'invariance du rang par transposition nous dit que le rang de A, dont on sait déjà qu'il vaut le rang de la famille de ses colonnes, est aussi égal au rang de la famille de ses lignes.

Remarque Pour récapituler, le rang d'une matrice $A \in \mathcal{M}_{n,p}(\mathbb{K})$ est égal :

- au rang de la famille de ses colonnes;

- au rang de la famille de ses lignes ;

- au rang de toute application linéaire représentée par $A$ ;

- au rang de toute famille de vecteurs dont $A$ est la matrice dans une base.

### Rang et sous-matrices

Proposition 26

Soit $A \in \mathcal{M}_{n,p}(\mathbb{IK})$. Si $\widetilde{A}$ est une sous-matrice de $A$, alors $\operatorname{rg}(\widetilde{A}) \leqslant \operatorname{rg}(A)$. Démonstration page 968.

### Proposition 27

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. Le rang de $A$ est la taille maximale des sous-matrices carrées inversibles que l'on peut extraire de $A$.

Démonstration page 968

Principe de démonstration. En notant $r = \operatorname{rg}(A)$,

- on prouve qu'il existe une sous-matrice de $A$, carrée inversible et de taille $r$ ;

- parmi les sous-matrices carrées de $A$ de taille strictement supérieure à $r$, aucune n'est inversible.

### Méthodes pratiques de calcul de rang

Rappelons qu'appliquer une opération élémentaire sur les lignes ou les colonnes d'une matrice ne modifie pas son rang (cf. corollaire 17 de la page 954).

Point méthode Pour calculer le rang d'une matrice, on peut chercher à la transformer, par opérations élémentaires, en une matrice dont le rang est plus simple à déterminer.

<!-- p. 18 -->
### Chapitre 25. Représentation matricielle

Ex. 21. Illustrons le point méthode précédent : déterminons le rang de $A = \left( \begin{array}{cccc}1 & 2 & -1 & 3\\ 2 & 1 & 0 & 4\\ 4 & 5 & -2 & 10\\ 3 & 0 & 1 & 5 \end{array} \right)$ en la transformant en une matrice dont le rang est plus

simple à calculer.

Les opérations élémentaires :

$$
L_{2} \leftarrow L_{2} - 2 L_{1}, \quad L_{3} \leftarrow L_{3} - 4 L_{1} \quad \mathsf {e t} \quad L_{4} \leftarrow L_{4} - 3 L_{1}
$$

transforment A en la matrice suivante (qui a même rang que A) :

$$
\left( \begin{array}{cccc} 1 & 2 & -1 & 3 \\ 0 & -3 & 2 & -2 \\ 0 & -3 & 2 & -2 \\ 0 & -6 & 4 & -4 \end{array} \right).
$$

Les opérations élémentaires $L_{3} \leftarrow L_{3} - L_{2}$ et $L_{4} \leftarrow L_{4} - 2L_{2}$ donnent alors la matrice :

$$
\left( \begin{array}{cccc} 1 & 2 & -1 & 3 \\ 0 & -3 & 2 & -2 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right).
$$

Cette matrice étant de rang 2 (les deux premières lignes ne sont pas proportionnelles, et les deux dernières sont nulles), on a donc rg A = 2.

Lorsque l'on veut calculer le rang d'une matrice, la proposition suivante peut se révéler utile.

### Proposition 28

Proposition 28

Soit $A = (a_{i,j})_{\substack{1 \leqslant i \leqslant n \\ 1 \leqslant j \leqslant p}} \in \mathcal{M}_{n,p}(\mathbb{K})$ vérifiant:

$a_{1,1} \neq 0$ et $\forall i \in [[2,n]] a_{i,1} = 0$.

Alors on a :

$\operatorname{rg}(A) = 1 + \operatorname{rg}(\widetilde{A})$

où $\widetilde{A}$ est la sous-matrice $\tilde{A} = (a_{i,j})_{\substack{2 \leqslant i \leqslant n \\ 2 \leqslant j \leqslant p}}$.

$$
A = \left( \begin{array}{cc} a_{1, 1} & (\star) \\ \hline 0 & \\ \vdots & \widetilde {A} \\ 0 & \end{array} \right)
$$

Démonstration. Notons $(L_{1},\ldots,L_{n})$ la famille des lignes de A. Le fait que $a_{1,1}\neq0$ assure que $L_{1}\notin\operatorname{Vect}(L_{2},\ldots,L_{n})$. On a donc :

$$
\operatorname{rg} \left(L_{1}, \dots , L_{n}\right) = 1 + \dim \operatorname{Vect} \left(L_{2}, \dots , L_{n}\right) \quad c^{\prime} \text {est-à-dire} \quad \operatorname{rg} A = 1 + \operatorname{rg} \left(L_{2}, \dots , L_{n}\right).
$$

Or, la matrice de taille $(n-1,p)$ dont les lignes sont $L_{2},\ldots,L_{n}$ est aussi la matrice dont la première colonne est nulle, et les autres celles de $\widetilde{A}$. On a donc $\operatorname{rg}(L_{2},\ldots,L_{n})=\operatorname{rg}\widetilde{A}$, puis :

$$
\operatorname{rg} A = 1 + \operatorname{rg} \widetilde {A}.
$$

<!-- p. 19 -->
$\sqrt{\text{Ex. 22. Soit } (a, b, c) \in \mathbb{R}^3}$. Déterminons le rang de la matrice $A = \left( \begin{array}{cccc}1 & 2 & 3 & 4\\ 2 & 3 & 4 & 5\\ 3 & 4 & 5 & 6\\ a & b & a & c \end{array} \right)$

Les opérations élémentaires :

$$
L_{2} \leftarrow L_{2} - 2 L_{1}, \quad L_{3} \leftarrow L_{3} - 3 L_{1} \quad \text { et } \quad L_{4} \leftarrow L_{4} - a L_{1},
$$

transforment A en la matrice (qui a même rang que A) :

$$
\left( \begin{array}{cccc} 1 & 2 & 3 & 4 \\ 0 & -1 & -2 & -3 \\ 0 & -2 & -4 & -6 \\ 0 & b - 2 a & -2 a & c - 4 a \end{array} \right).
$$

La proposition 28 offre alors $\operatorname{rg} A = 1 + \operatorname{rg} A_1$ avec $A_1 = \left( \begin{array}{ccc} -1 & -2 & -3 \\ -2 & -4 & -6 \\ b - 2a & -2a & c - 4a \end{array} \right)$.

Les opérations $L_{2} \leftarrow L_{2}-2L_{1}$ et $L_{3} \leftarrow L_{3}+(b-2a)L_{1}$ transforment alors $A_{1}$ en la matrice:

$$
\left( \begin{array}{ccc} - 1 & -2 & -3 \\ 0 & 0 & 0 \\ 0 & 2 (a - b) & 2 a - 3 b + c \end{array} \right).
$$

On en déduit que $\operatorname{rg} A_1 = 1 + \operatorname{rg} A_2$ avec $A_2 = \left( \begin{array}{cc}0 & 0\\ 2(a - b) & 2a - 3b + c \end{array} \right)$.

On obtient finalement :

- si $a = b$ et $2a - 3b + c = 0$, i.e. si $a = b = c$, alors $\operatorname{rg} A_2 = 0$ puis $\operatorname{rg} A = 2$,

- sinon, on a $\operatorname{rg} A_2 = 1$ et donc $\operatorname{rg} A = 3$.

### 4 Matrices semblables et trace

### Matrices semblables

Définition 9

## L16 p. 24, lignes 1178-1220
On en déduit $\dim(\operatorname{Ker} A) = \dim(\operatorname{Ker} u)$, puis par théorème du rang, $\operatorname{rg} A = \operatorname{rg} u$.

Proposition 14 Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ et $B \in \mathcal{M}_{n}(\mathbb{K})$ vérifiant $AB = I_{n}$.

Désignons par $u$ et $v$ les endomorphismes de $\mathbb{K}^n$ canoniquement associés à $A$ et $B$ respectivement. Alors l'hypothèse $AB = I_n$ entraîne $u \circ v = \mathrm{Id}_{\mathbb{K}^n}$. L'endomorphisme $u$ est donc surjectif et, comme c'est un endomorphisme d'un espace vectoriel de dimension finie, on en déduit qu'il est bijectif. Par suite $A$ est inversible. En multipliant alors la relation $AB = I_n$ par $A^{-1}$ à gauche, on obtient $B = A^{-1}$. On en déduit donc que $B$ est inversible et, en passant à l'inverse dans la relation précédente, on a $B^{-1} = A$.

<!-- p. 25 -->
Proposition 15 Soit $(A, B) \in \mathcal{M}_{n,p}(\mathbb{K}) \times \mathcal{GL}_p(\mathbb{K})$. Montrons que $\operatorname{Im}(AB) = \operatorname{Im}(A)$. Notons $u \in \mathcal{L}(\mathbb{K}^p, \mathbb{K}^n)$ et $v \in \mathcal{L}(\mathbb{K}^p)$ les applications linéaires canoniquement associées à $A$ et $B$ respectivement. Alors la matrice $AB$ est la matrice de $u \circ v$ dans les bases canoniques de $\mathbb{K}^p$ et $\mathbb{K}^n$ ; on a donc $\operatorname{Im}(AB) = \operatorname{Im}(u \circ v)$. De plus, $B$ est inversible, donc $v$ est un automorphisme; en particulier, la surjectivité de $v$ donne $\operatorname{Im} v = \mathbb{K}^p$, d'où:

$$
\begin{array}{c} \operatorname{Im} (A B) = \operatorname{Im} (u \circ v) = u (\operatorname{Im} v) \\ = u (\mathbb {K}^{p}) = \operatorname{Im} u = \operatorname{Im} A. \end{array}
$$

Proposition 16 Soit $(A,B)\in \mathcal{M}_{n,p}(\mathbb{K})\times \mathcal{GL}_n(\mathbb{K})$

- Montrons que $\operatorname{Ker}(BA) = \operatorname{Ker}(A)$. Notons $u \in \mathcal{L}(\mathbb{IK}^p, \mathbb{IK}^n)$ et $v \in \mathcal{L}(\mathbb{IK}^n)$ les applications linéaires canoniquement associées à $A$ et $B$ respectivement. Alors $BA$ est la matrice de $v \circ u$ dans les bases canoniques de $\mathbb{IK}^p$ et $\mathbb{IK}^n$ ; on a donc :

$$
\operatorname{Ker} (B A) = \operatorname{Ker} (v \circ u).
$$

Comme B est inversible, v est un automorphisme, donc en particulier injectif. Pour $x \in K^{p}$, on a alors, en utilisant le fait que $\operatorname{Ker} v = \{0\}$ :

$$
(v \circ u) (x) = 0 \Longleftrightarrow u (x) \in \operatorname{Ker} v \Longleftrightarrow u (x) = 0.
$$

Cela prouve que $\operatorname{Ker}(v \circ u) = \operatorname{Ker}(u)$, i.e. $\operatorname{Ker}(BA) = \operatorname{Ker}(A)$.

- Le fait que $BA$ et $A$ aient même rang provient alors du théorème du rang puisque, ces deux matrices ayant $p$ colonnes, on a :

$$
\operatorname{rg} A = p - \dim \operatorname{Ker} (A) \quad \text { et } \quad \operatorname{rg} (B A) = p - \dim \operatorname{Ker} (B A).
$$

Proposition 18 Notons $X = \left( \begin{array}{c}x_{1}\\ \vdots \\ x_{n} \end{array} \right),X^{\prime} = \left( \begin{array}{c}x_{1}^{\prime}\\ \vdots \\ x_{n}^{\prime} \end{array} \right)$ et $P = (p_{i,j})_{1\leqslant i,j\leqslant n}$. On a :

$$
x = \sum_{j = 1}^{n} x_{j}^{\prime} e_{j}^{\prime} = \sum_{j = 1}^{n} x_{j}^{\prime} \left(\sum_{i = 1}^{n} p_{i, j} e_{i}\right) = \sum_{i = 1}^{n} \left(\sum_{j = 1}^{n} p_{i, j} x_{j}^{\prime}\right) e_{i}
$$

ce qui, par unicité de la décomposition dans la base B, donne :

## L16 p. 26, lignes 1257-1291
Corollaire 25 Soit $A \in \mathcal{M}_{n,p}(\mathbb{IK})$. Notons $r = \operatorname{rg}(A)$. On sait alors que la matrice $A$ est équivalente à $J_r^{(n,p)}$. Soit $(P,Q) \in \mathcal{GL}_n(\mathbb{IK}) \times \mathcal{GL}_p(\mathbb{IK})$ tel que $A = PJ_r^{(n,p)}Q$. Transposons :

$$
A^{T} = Q^{T} J_{r}^{(n, p)^{T}} P^{T} \quad i. e. \quad A^{T} = Q^{T} J_{r}^{(p, n)} P^{T}.
$$

Puisque les matrices $P^{T}$ et $Q^{T}$ sont inversibles (car la transposition préserve l'inversibilité), les matrices $A^{T}$ et $J_{r}^{(p,n)}$ sont équivalentes, autrement dit $\operatorname{rg}\left(A^{T}\right)=r$.

Proposition 26 Toute sous-matrice de A est obtenue, à partir de A, en supprimant certaines colonnes et lignes. Par récurrence finie, il suffit de traiter le cas où $\widetilde{A}$ est obtenue, à partir de A, par suppression d'une colonne ou d'une ligne.

- Dans le cas de la suppression d'une colonne, la famille des colonnes de $\widetilde{A}$ est une sous-famille de celle des colonnes de $A$. On a donc $\operatorname{rg}(\widetilde{A}) \leqslant \operatorname{rg}(A)$.

- Dans le cas de la suppression d'une ligne, c'est la famille des lignes de $\tilde{A}$ qui est une sous-famille de celle des lignes de $A$, avec la même conséquence : $\mathrm{rg}(\widetilde{A}) \leqslant \mathrm{rg}(A)$.

Proposition 27 Notons $r = \operatorname{rg}(A)$.

- Prouvons qu'il existe une sous-matrice de $A$, carrée inversible et de taille $r$.

\* Puisque $\operatorname{rg}(A) = r$, on peut trouver une famille libre constituée de $r$ colonnes de $A$. Par suite, il existe une sous-matrice $A_{1}$ extraite de $A$, de taille $n \times r$, et dont les colonnes forment une famille libre. On a alors $\operatorname{rg} A_{1} = r$.

\* Comme $r$ est aussi le rang de la famille des lignes de $A_1$, on peut trouver $r$ lignes de $A_1$ formant une famille libre. En extrayant la sous-matrice $r \times r$ correspondante, on obtient une matrice carrée de taille $r$ et de rang $r$, qui est donc inversible.

- Il reste à prouver que si $\widetilde{A} \in \mathcal{GL}_p(\mathbb{IK})$ est une sous-matrice carrée et inversible de $A$, alors $p \leqslant r$. Soit $\widetilde{A} \in \mathcal{GL}_p(\mathbb{IK})$ une telle sous-matrice. Alors :

\* d'une part, par inversibilité de $\widetilde{A}$, on a $p = \mathrm{rg}(\widetilde{A})$ ;

\* d'autre part, d'après la proposition 26 de la page 959, on a $\operatorname{rg}(A) \leqslant \operatorname{rg}(A)$.

<!-- p. 27 -->
Proposition 31 Notons $A = (a_{i,j})_{(i,j)\in [[1,n]]\times [[1,p]]}$ et $B = (b_{i,j})_{(i,j)\in [[1,p]]\times [[1,n]]}$.

Pour tout $i \in [[1, n]]$, on a $[AB]_{i,i} = \sum_{j=1}^{p} a_{i,j} b_{j,i}$, donc :

$$
\operatorname{tr}\left(AB\right) = \sum_{i = 1}^{n}\sum_{j = 1}^{p}a_{i,j}b_{j,i} = \sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}a_{i,j}b_{j,i}.
