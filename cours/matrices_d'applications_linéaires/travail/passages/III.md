# Dossier de la partie III

## Plan

I. Matrice d'une application linéaire
II. Calcul matriciel et applications linéaires
III. Noyau, image et rang d'une matrice
  A. Noyau et image d'une matrice
    1. Définitions
    2. Image et colonnes
    3. Noyau et lignes
    4. Théorème du rang
  B. Rang d'une matrice
    1. Définition
    2. Rang d'une famille, d'une application linéaire
    3. Rang d'un produit
  C. Matrices inversibles
    1. Caractérisations par le noyau, l'image et le rang
    2. Inversibilité à gauche ou à droite
    3. Matrices triangulaires
IV. Calcul du rang et systèmes linéaires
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
| III | sous-espaces d'un drapeau | $E_k=\operatorname{Vect}(e_1,\ldots,e_k)$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | Le chapitre vient après Espaces vectoriels, Applications linéaires et Dimension finie. Sont supposés connus, à utiliser sans les redémontrer : application linéaire définie par l'image d'une base, image d'une base et bijectivité, théorème du rang, rang d'une famille et d'une application linéaire, rang d'une composée, endomorphisme injectif ou surjectif en dimension finie, projecteurs et symétries, bases adaptées, équations linéaires. Le calcul matriciel et le pivot de Gauss sont connus aussi. |
| D2 | toutes | - | Ni déterminant, ni valeur propre, ni vecteur propre, ni diagonalisation : chapitres suivants. Montrer une inversibilité par le pivot, un produit égal à I_n, le noyau ou le rang. |
| D3 | toutes | - | Notations de L13, L16 et L15 : u, v pour les applications linéaires, E de dimension p et F de dimension n quand il y a deux espaces, E de dimension n pour un endomorphisme. Renommer f, g de L14, L10, L2 et a, b de L12 en u, v ; les vecteurs de la base de F restent f_1,...,f_n. |
| D12 | III | R145 | Début à écrire : AB = I_n ; l'endomorphisme φ : X ↦ XA de M_n(K) est injectif car XA = 0 donne X = XAB = 0 ; en dimension finie il est donc surjectif, d'où C avec CA = I_n, puis C = CAB = B. |
| D14 | III | R127 | L13 l1086 : le dernier vecteur est u(e_p) et non u(e_j). |
| D15 | III | R126 | L16 l1173 : l'isomorphisme va de E dans M_{p,1}(K) (L13 l1066). |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L13:l20-934,L16:l17-1071 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n,p\in\mathbb{N}^*$, les espaces vectoriels sont de dimension finie ; sauf mention contraire $E$ est de dimension $n$ |
| L13:l937-1142,L16:l1074-1318 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n,p\in\mathbb{N}^*$, les espaces vectoriels sont de dimension finie |
| L12:l6-391 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$ ; les espaces vectoriels sont de dimension finie, $E_p$ désigne un espace de dimension $p$ et $F_n$ un espace de dimension $n$ |
| L14:l14-256,L10:l527-652 | les vecteurs sont ceux d'un $\mathbb{K}$-espace vectoriel, les colonnes d'une matrice de taille $(n,p)$ sont des vecteurs de $\mathbb{K}^n$ |
| L15:l4-395 | $n,p,q$ sont des entiers naturels non nuls ; le corps est $\mathbb{R}$ ou $\mathbb{C}$ dans ce cours |
| L12:l289-307 | $f$ est l'endomorphisme de $\mathbb{K}^n$ canoniquement associé à $A\in\mathcal{M}_n(\mathbb{K})$ |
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
R148 Multiplier à droite par une matrice inversible conserve l'im
R149 Les opérations sur les colonnes conservent l'image et le ran
R151 Multiplier à gauche par une matrice inversible conserve le n
R152 Les opérations sur les lignes conservent le noyau et le rang
R153 Les opérations élémentaires conservent le rang
R156 Retirer une colonne nulle ou combinaison linéaire des autres
R158 Une matrice et sa transposée ont même rang
R159 Le rang est celui de la famille des lignes
R163 Rang d'une matrice échelonnée par colonnes
R164 Matrice à p colonnes, nulle sous la diagonale, à coefficient
R169 rg(A)=1+rg de la sous-matrice sous un pivot
R180 Le rang d'une matrice extraite est inférieur ou égal à celui
R182 Le rang est la taille maximale des matrices inversibles extr
R186 Solutions du système homogène : Ker A, dimension p moins le
R187 AX=B est compatible si et seulement si B appartient à Im A
R188 Ensemble des solutions : solution particulière plus Ker A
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

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R109 | Noyau et image d'une matrice | définition | L13:l347-359,L16:l334-346,L2:l116,L2:l210,L12:l94 | III.A.1 | garder L16 |
| R110 | L'image est engendrée par les colonnes | théorème + preuve | L13:l390-392,L13:l394-400,L16:l377-379,L16:l381-387,L2:l118,L2:l120-124,L12:l98 | III.A.2 | mixte |
| R111 | Calculer une image par opérations sur les colonnes | méthode | L2:l126 | III.A.2 | garder L2 |
| R112 | Image d'une matrice de taille (3,4) | exemple | L2:l128-130 | III.A.2 | garder L2 |
| R113 | Les lignes donnent un système d'équations du noyau | propriété | L13:l361,L16:l348,L2:l212,L12:l96 | III.A.3 | mixte |
| R114 | Calculer un noyau : système AX=0 ou opérations sur les lignes | méthode | L13:l363,L16:l350,L2:l214 | III.A.3 | mixte |
| R115 | Noyau d'une matrice de taille (3,3) | exemple | L13:l365-373,L16:l352-360 | III.A.3 | à compléter : détailler la résolution du système |
| R116 | Noyau d'une matrice de taille (3,4) par opérations sur les lignes | exemple | L2:l216-220 | III.A.3 | garder L2 |
| R117 | Lire des vecteurs du noyau sur les colonnes | remarque | L2:l222-226 | III.A.3 | garder L2 |
| R118 | Théorème du rang pour une matrice | théorème + preuve | L13:l433-437,L13:l455,L16:l432-436,L16:l438,L12:l100-106 | III.A.4 | garder L16 |
| R119 | Déterminer noyau, rang et image d'un endomorphisme de K^n | méthode | L12:l289-307 | III.A.4 | garder L12 |
| R120 | Noyau, rang et image d'un endomorphisme de R^3 | exemple | L12:l310-324 | III.A.4 | garder L12 |
| R121 | Rang, image et noyau d'une matrice de taille (2,3) | exemple | L13:l439-449 | III.A.4 | garder L13 |
| R122 | Rang d'une matrice : rang de l'application associée et des colonnes | définition | L13:l347-359,L13:l402,L16:l334-346,L16:l389,L2:l233-237,L2:l243,L12:l110-114,L14:l65-71,L10:l578-584,L9:l2-10 | III.B.1 | mixte |
| R123 | rg(A) est inférieur ou égal à min(n,p) | propriété | L2:l235,l239 | III.B.1 | à compléter : une phrase de preuve par les dimensions |
| R124 | Matrice de taille (2,4) de rang 1 | exemple | L14:l73-81,L10:l586-594 | III.B.1 | garder L14 |
| R125 | Rang d'une famille de vecteurs et rang de sa matrice | théorème + preuve | L2:l245,L2:l247,L14:l83,L10:l596 | III.B.2 | garder L2 |
| R126 | rg(A)=rg(u) si A est une matrice de u | théorème + preuve | L13:l457-463,L13:l1054-1069,L16:l422-424,l440-442,L16:l1173-1179,L15:l49-51 | III.B.2 | garder L13 |
| R127 | Preuve sans le théorème du rang, par l'isomorphisme de F sur K^n | preuve | L13:l1071-1089 | III.B.2 | autre preuve de R126 |
| R128 | Preuve par le rang de la famille image d'une base | preuve | L15:l53-57 | III.B.2 | autre preuve de R126 |
| R129 | Calculer le rang d'une famille de vecteurs | méthode | L12:l354-363 | III.B.2 | garder L12 |
| R130 | Calculer le rang d'une application linéaire | méthode | L12:l365-370 | III.B.2 | garder L12 |
| R131 | Les différentes notions de rang : famille, application, matrice, système | remarque | L12:l332-352 | III.B.2 | garder L12 |
| R132 | rg(AB) est inférieur ou égal à min(rg A, rg B) | propriété + preuve | L13:l376-386,L16:l363-373 | III.B.3 | garder L13 |
| R133 | A inversible si et seulement si rg(A)=n | théorème + preuve | L13:l467-469,L13:l471,L16:l426-428,L16:l446,L14:l223-229,L2:l241 | III.C.1 | garder L16 |
| R134 | Preuve par équivalences passant par la surjectivité | preuve | L14:l231-237 | III.C.1 | autre preuve de R133 |
| R135 | Preuve par la liberté des colonnes | preuve | L2:l243 | III.C.1 | autre preuve de R133 |
| R136 | A inversible si et seulement si ses colonnes engendrent K^n, ou sont libres | corollaire + preuve | L13:l473,L16:l448 | III.C.1 | garder L16 |
| R137 | A inversible si et seulement si AX=0 entraîne X=0 | théorème + preuve | L13:l475-484,L13:l486-492,L16:l450-456,L16:l458-464 | III.C.1 | garder L16 |
| R138 | Reformulation : Ker A réduit à zéro | corollaire | L13:l494,L16:l466 | III.C.1 | garder L16 |
| R139 | Inversibilité et système homogène AX=0 | remarque | L13:l496-498,L16:l468-470 | III.C.1 | garder L16 |
| R140 | AX est combinaison linéaire des colonnes, lien avec leur liberté | remarque | L13:l500-508,L16:l473-479 | III.C.1 | garder L16 |
| R141 | Récapitulatif : caractérisations des matrices inversibles | théorème | L12:l84-90,l130 | III.C.1 | garder L12 |
| R142 | Étudier l'inversibilité par les colonnes ou les lignes | méthode | L13:l510-514,L16:l481-485 | III.C.1 | garder L16 |
| R143 | Inversibilité d'une matrice 3x3 par le système AX=0 | exemple | L13:l518,L16:l487 | III.C.1 | garder L13 |
| R144 | AB=I_n suffit pour que A et B soient inversibles et inverses | théorème + preuve | L13:l529-535,L13:l1091-1093,L16:l502-508,L16:l1181-1183 | III.C.2 | garder L16 |
| R145 | Preuve par l'endomorphisme X donne XA de M_n(K) | preuve | L14:l287-297 | III.C.2 | autre preuve de R144 ; à compléter : le début manque, voir décision D12 |
| R146 | Critère d'inversibilité d'une matrice triangulaire | théorème + preuve | L13:l521-525,L16:l491-495 | III.C.3 | garder L13 |
| R147 | L'inverse d'une matrice triangulaire inversible est triangulaire | théorème + preuve | L13:l404-426,L16:l391-413 | III.C.3 | à compléter : justifier que A est triangulaire supérieure si et seulement si chaque E_k est stable |

# Extraits des sources

## L2 p. 4, lignes 108-138
<!-- p. 6 -->
Exemple Pour tout $n \in N^{*}$, l'image de la dérivation D des polynômes sur $K_{n}[X]$ est $K_{n-1}[X]$.

$$
\begin{array}{l} \text {Démonstration} \quad \text {Comme} (1, X, \ldots , X^{n}) \text {est une base de} \mathbb {K}_{n} [ X ]: \\ \qquad \operatorname{Im} D = \operatorname{Vect} \bigl (D (1), D (X), \ldots , D \bigl (X^{n} \bigr) \bigr) = \operatorname{Vect} \bigl (0, 1, 2 X, \ldots , n X^{n - 1} \bigr) = \operatorname{Vect} \bigl (1, X, \ldots , X^{n - 1} \bigr) = \mathbb {K}_{n - 1} [ X ]. \end{array}
$$

Définition-théorème (Image d'une matrice) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. On appelle image de $A$ et on note Im $A$ l'image de son application linéaire canoniquement associée $X \longmapsto AX$ de $\mathbb{K}^p$ dans $\mathbb{K}^n$.

L'image de $A$ se calcule aisément à partir des colonnes de $A$ : $\operatorname{Im} A = \operatorname{Vect}\big(C_1(A), \ldots, C_p(A)\big)$.

Démonstration En notant $(E_{1},\ldots,E_{p})$ la base canonique de $K^{p}$ :

$$
\operatorname{Im} A = \operatorname{Vect} \left(\widehat {A} \left(E_{1}\right), \dots , \widehat {A} \left(E_{p}\right)\right) = \operatorname{Vect} \left(A E_{1}, \dots , A E_{p}\right) = \operatorname{Vect} \left(C_{1} (A), \dots , C_{p} (A)\right).
$$

Les Vect tolèrent très bien qu'on y permute les vecteurs et qu'on y remplace un vecteur x par une combinaison linéaire des autres à condition de ne pas faire disparaître x complètement. Pour ces raisons, l'image d'une matrice peut être calculée rapidement par des opérations élémentaires sur les colonnes.

$$
\begin{array}{r l} \text {Example} & \operatorname{Im} \left( \begin{array}{cccc} 1 & 2 & 4 & 0 \\ 1 & -1 & 0 & 1 \\ 2 & 1 & 4 & 1 \end{array} \right) = \operatorname{Im} \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 1 & 3 & 4 & 1 \\ 2 & 3 & 4 & 1 \end{array} \right) \quad C_{2} \leftarrow 2 C_{1} - C_{2} \\ & = \operatorname{Im} \left( \begin{array}{cc} 1 & 0 \\ 1 & 1 \\ 2 & 1 \end{array} \right) = \operatorname{Im} \left( \begin{array}{cc} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{array} \right) \quad C_{1} \leftarrow C_{1} - C_{2} \\ & = \operatorname{Vect} \big ((1, 0, 1), (0, 1, 1) \big). \end{array}
$$

### 1.4 ÉQUATIONS LINÉAIRES ET NOYAU

En tant que morphisme de groupes additifs, toute application linéaire possède un noyau et on sait déjà que celui-ci caractérise l'injectivité.

Théorème (Image réciproque d'un sous-espace vectoriel par une application linéaire et noyau) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$. Pour tout sous-espace vectoriel $B$ de $F$, l'image réciproque $f^{-1}(B)$ de $B$ par $f$ est un sous-espace vectoriel de $E$.

En particulier, le noyau $\operatorname{Ker} f = f^{-1}\bigl(\{0_F\}\bigr) = \left\{x \in E \mid f(x) = 0_F\right\}$ de $f$ est un sous-espace vectoriel de $E$ et $f$ est injective sur $E$ si et seulement si $\operatorname{Ker} f = \{0_E\}$.

## L2 p. 7, lignes 202-255
$$

Exemple On note $(u_n)_{n\in \mathbb{N}}$ la suite définie par $u_0 = 1$, $u_1 = 0$ et $u_{n + 2} = u_{n + 1} + 2u_n - 4$ pour tout $n\in \mathbb{N}$. Pour tout $n\in \mathbb{N}$ : $u_{n} = 2 - 2^{n}$.

Démonstration L'application $(x_{n})_{n\in \mathbb{N}}\stackrel {T}{\longleftrightarrow}\big(x_{n + 2} - x_{n + 1} - 2x_{n}\big)_{n\in \mathbb{N}}$ est linéaire de $\mathbb{R}^{\mathbb{N}}$ dans $\mathbb{R}^{\mathbb{N}}$, donc $(u_{n})_{n\in \mathbb{N}}$ est solution de l'équation linéaire $T\big((x_n)_{n\in \mathbb{N}}\big) = (-4)_{n\in \mathbb{N}}$ d'inconnue $(x_{n})_{n\in \mathbb{N}}\in \mathbb{R}^{\mathbb{N}}$. Or les solutions de l'équation homogène associée sont les suites récurrentes linéaires de polynôme caractéristique $X^{2} - X - 2 = (X + 1)(X - 2)$, i.e. les suites $\left(2^{n}\lambda +(-1)^{n}\mu\right)_{n\in \mathbb{N}},\lambda$ et $\mu$ décrivant $\mathbb{R}$, mais d'autre part, il est facile de vérifier que la suite constante $(2)_{n\in \mathbb{N}}$ est solution de l'équation complète. La suite $(u_{n})_{n\in \mathbb{N}}$ étudiée est ainsi de la forme $\left(2^{n}\lambda +(-1)^{n}\mu +2\right)_{n\in \mathbb{N}}$ pour certains $\lambda ,\mu \in \mathbb{R}$. Les égalités $u_0 = 1$ et $u_{1} = 0$ montrent enfin que $\lambda = -1$ et $\mu = 0$.

Définition-théorème (Noyau d'une matrice) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. On appelle noyau de $A$ et on note Ker $A$ le noyau de son application linéaire canoniquement associée $X \longmapsto AX$ de $\mathbb{K}^p$ dans $\mathbb{K}^n$.

Les lignes de A décrivent les équations du système linéaire homogène dont KerA est l'ensemble des solutions.

Calculer KerA revient à résoudre un système linéaire et cela se fait naturellement par des opérations élémentaires sur les équations. Matriciellement, il est cela dit équivalent d'effectuer les mêmes opérations sur les lignes de A et on peut préférer procéder ainsi à condition de bien comprendre ce que les calculs désincarnés cachent.

Exemple

$$
\begin{array}{l l} \operatorname{Ker} \left( \begin{array}{cccc} 1 & 2 & 1 & 0 \\ 1 & -1 & 0 & 1 \\ 2 & 1 & 1 & 1 \end{array} \right) = \operatorname{Ker} \left( \begin{array}{cccc} 1 & 2 & 1 & 0 \\ 1 & 2 & 1 & 0 \\ 2 & 1 & 1 & 1 \end{array} \right) \quad L_{2} \gets L_{3} - L_{2} & = \operatorname{Ker} \left( \begin{array}{cccc} 1 & 2 & 1 & 0 \\ 2 & 1 & 1 & 1 \end{array} \right) = \operatorname{Ker} \left( \begin{array}{cccc} 1 & 2 & 1 & 0 \\ 1 & -1 & 0 & 1 \end{array} \right) \quad L_{2} \gets L_{2} - L_{1} \\ & = \Big \{(x, y, z, t) \in \mathbb {R}^{4} | z = -x - 2 y \text {et} t = -x + y \Big \} = \Big \{(x, y,-x - 2 y,-x + y) | x, y \in \mathbb {R} \Big \} \\ & = \operatorname{Vect} \big ((1, 0,-1,-1), (0, 1,-2, 1) \big). \end{array}
$$

Observons pour finir que le noyau d'une matrice se lit parfois bien sur ses coefficients. Notons A la matrice $\begin{pmatrix}1&2&3&-6\\0&1&1&-2\\1&1&2&-4\end{pmatrix}$ et $C_{1},C_{2},C_{3},C_{4}$ ses colonnes.

$C_{1}, C_{2}, C_{3}, C_{4}$ ses colonnées.
— Tout d'abord, $C_{3} = C_{1} + C_{2}$ donc $C_{1} + C_{2} - C_{3} = 0$, donc $(1, 1, -1, 0) \in \operatorname{Ker} A$ car $A\left( \begin{array}{c}1\\ 1\\ -1\\ 0 \end{array} \right) = \left( \begin{array}{c}0\\ 0\\ 0 \end{array} \right)$.
— De même, $C_{1} + C_{2} + C_{3} + C_{4} = 0$ donc $(1, 1, 1, 1) \in \operatorname{Ker} A$.

### 1.5 CARACTÉRISATION D'UNE APPLICATION LINÉAIRE SUR UNE BASE OU UNE SOMME DIRECTE

Pour connaître une application en général, on n'a pas tellement d'autre choix que de connaître l'ensemble de ses valeurs point par point. Pour une application linéaire en revanche, ce lot considérable d'informations peut être réduit à un nombre restreint de valeurs stratégiques. Par exemple, on connaît parfaitement l'application $(x,y,z)\longmapsto(2x+y+z,3x-z)$ de $R^{3}$ dans $R^{2}$ si on sait qu'elle est linéaire et si on sait que: $f(1,0,0)=(2,3)$, $f(0,1,0)=(1,0)$ et $f(0,0,1)=(1,-1)$. En effet, pour tout $(x,y,z)\in\mathbb{R}^{3}$ : $f(x,y,z)=f\big(x(1,0,0)+y(0,1,0)+z(0,0,1)\big)=xf(1,0,0)+yf(0,1,0)+zf(0,0,1)$ $=x(2,3)+y(1,0)+z(1,-1)=(2x+y+z,3x-z).$

<!-- p. 13 -->
### 2.3 RANG D'UNE MATRICE

Définition (Rang d'une matrice) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$.

(i) Définition : Le rang de l'application linéaire canoniquement associée à $A$ est égal au rang de la famille des colonnes de $A$. On appelle rang de $A$, noté $\operatorname{rg}(A)$, la valeur commune de ces deux rangs.

En particulier : $\operatorname{rg}(A) \leqslant \min \{n, p\}$.

(ii) Lien avec l'inversibilité : Si $A$ est carrée de taille $n$, $A$ est inversible si et seulement si $\operatorname{rg}(A) = n$.

Démonstration Pour (i), nous savons déjà que $\operatorname{Im} A = \operatorname{Vect}\big(C_1(A), \ldots, C_p(A)\big)$, et pour (ii) avec $p = n$, que $A$ est inversible si et seulement si $(C_1(A), \ldots, C_n(A))$ est libre, i.e. si et seulement si $\operatorname{rg}\big(C_1(A), \ldots, C_n(A)\big) = n$.

Théorème (Rang d'une famille de vecteurs, rang d'une matrice associée) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie, $\mathcal{B}$ une base de $E$ et $\mathcal{X}$ une famille finie de vecteurs de $E$. Alors $\mathrm{rg}(\mathcal{X}) = \mathrm{rg}\big(\mathrm{Mat}_{\mathcal{B}}(\mathcal{X})\big)$.

Démonstration Introduisons les vecteurs de $\mathcal{B}$ et $\mathcal{X}$ : $\mathcal{B} = (e_1, \ldots, e_n)$ et $\mathcal{X} = (x_1, \ldots, x_p)$, ainsi que les colonnes $C_1, \ldots, C_p$ de $\mathrm{Mat}_{\mathcal{B}}(\mathcal{X})$ et $\varphi$ l'isomorphisme $(\lambda_1, \ldots, \lambda_n) \longmapsto \lambda_1 e_1 + \ldots + \lambda_n e_n$ de $\mathbb{K}^n$ sur $E$. Pour tout $j \in [[1, p]]$ : $\varphi(C_j) = x_j$, donc $\varphi_{|\mathrm{Vect}(C_1, \ldots, C_p)}$ est un isomorphisme de $\mathrm{Vect}(C_1, \ldots, C_p)$ sur $\mathrm{Vect}(\mathcal{X})$, donc $\mathrm{rg}(\mathcal{X}) = \dim \mathrm{Vect}(\mathcal{X}) = \dim \mathrm{Vect}(C_1, \ldots, C_p) = \mathrm{rg}(C_1, \ldots, C_p) = \mathrm{rg}(\mathrm{Mat}_{\mathcal{B}}(\mathcal{X}))$.

Le gros problème de la définition qui précède, c'est qu'elle ne nous donne pas d'algorithme de calcul du rang d'une matrice. Le résultat qui suit, en apparence éloigné du sujet, va nous en fournir un.

Théorème (Rang d'une composée) Soient $E, F, E', F'$ des $\mathbb{K}$-espaces vectoriels de dimension finie et $f \in \mathcal{L}(E, F)$.

(i) Pour tout $\varphi \in \mathcal{L}(E', E): \quad \mathrm{rg}(f \circ \varphi) \leqslant \mathrm{rg}(f)$ avec égalité si $\varphi$ est un isomorphisme.

(ii) Pour tout $\psi \in \mathcal{L}(F, F'): \quad \mathrm{rg}(\psi \circ f) \leqslant \mathrm{rg}(f)$ avec égalité si $\psi$ est un isomorphisme.

## L9 p. 14, lignes 1-18
<!-- p. 14 -->
### 3.5. Rang d'une matrice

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

## L10 p. 66, lignes 570-604
- Mais comme il n'y a que 3 vecteurs alors $\mathrm{rg}(\nu_1, \nu_2, \nu_3) \leqslant 3$.

- Le vecteur $v_{1}$ est non nul donc $\mathrm{rg}(v_{1}, v_{2}, v_{3}) \geqslant 1$.

- Il est clair que $v_1$ et $v_2$ sont linéairement indépendants donc $\text{rg}(v_1, v_2, v_3) \geqslant \text{rg}(v_1, v_2) = 2$.

Il reste donc à déterminer si le rang vaut 2 ou 3. On cherche si la famille $\{v_1, v_2, v_3\}$ est libre ou liée en résolvant le système linéaire $\lambda_1 v_1 + \lambda_2 v_2 + \lambda_3 v_3 = 0$. On trouve $v_1 - v_2 + v_3 = 0$. La famille est donc liée. Ainsi $\operatorname{Vect}(v_1, v_2, v_3) = \operatorname{Vect}(v_1, v_2)$, donc $\operatorname{rg}(v_1, v_2, v_3) = \dim \operatorname{Vect}(v_1, v_2, v_3) = 2$.

### 1.2. Rang d'une matrice

Une matrice peut être vue comme une juxtaposition de vecteurs colonnes.

### Définition 2.

On définit le rang d'une matrice comme étant le rang de ses vecteurs colonnes.

### Exemple 2.

Le rang de la matrice

$$
A = \left( \begin{array}{cccc} 1 & 2 & -\frac {1}{2} & 0 \\ 2 & 4 & -1 & 0 \end{array} \right) \in M_{2, 4} (\mathbb {K})
$$

est par définition le rang de la famille de vecteurs de $\mathbb{K}^2: \left\{v_1 = \binom{1}{2}, v_2 = \binom{2}{4}, v_3 = \binom{-\frac{1}{2}}{-1}, v_4 = \binom{0}{0}\right\}$. Tous ces vecteurs sont colinéaires à $v_1$, donc le rang de la famille $\{v_1, v_2, v_3, v_4\}$ est 1 et ainsi $\operatorname{rg} A = 1$.

Réciproquement, on se donne une famille de p vecteurs $\{v_{1},\ldots,v_{p}\}$ d'un espace vectoriel E de dimension n. Fixons une base $B=\{e_{1},\ldots,e_{n}\}$ de E. Chaque vecteur $v_{j}$ se décompose dans la base $B:v_{j}=a_{1j}e_{1}+$ $\cdots+a_{ij}e_{i}+\cdots+a_{nj}e_{n}$, ce que l'on note $v_{j}=\begin{pmatrix}a_{1j}\\ \vdots\\ a_{ij}\\ \vdots\\ a_{nj}\end{pmatrix}_{B}$. En juxtaposant ces vecteurs colonnes, on obtient une matrice $A\in M_{n,p}(\mathbb{K})$. Le rang de la famille $\{v_{1},\ldots,v_{p}\}$ est égal au rang de la matrice A.

### Définition 3.

On dit qu'une matrice est échelonnée par rapport aux colonnes si le nombre de zéros commençant une colonne croît strictement colonne après colonne, jusqu'à ce qu'il ne reste plus que des zéros. Autrement dit, la matrice transposée est échelonnée par rapport aux lignes.

Voici un exemple d'une matrice échelonnée par colonnes ; les \* désignent des coefficients quelconques, les +

<!-- p. 67 -->

## L12 p. 2, lignes 76-138
où les coefficients  $y_{1},\ldots,y_{n}$  de l'image sont obtenus grâce à la relation matricielle ci-contre.

$\left(\begin{array}{ccc}a_{1,1}&\cdots&a_{1,p}\\ \vdots&&\vdots\\ a_{n,1}&\cdots&a_{n,p}\end{array}\right) \times \left(\begin{array}{c}x_{1}\\ \vdots\\ x_{p}\end{array}\right) = \left(\begin{array}{c}y_{1}\\ \vdots\\ y_{n}\end{array}\right)$

Alors  $a : K^{p} \to K^{n}$  est une application linéaire, dite canoniquement associée à A.

<!-- p. 3 -->
- A est inversible

- Ker $A$ est réduit au sous-espace nul : $\operatorname{Ker} A = \{0_{\mathbb{K}^n}\}$

- Les colonnes de $A$ engendrent $\mathbb{K}^n: \operatorname{Im} A = \mathbb{K}^n$

- $A$ est de rang maximal $n: \operatorname{Rg} A = n$

### Noyau et image d'une matrice

Proposition-Définition 19.9.— Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ une matrice, $a \in \mathcal{L}(\mathbb{K}^p, \mathbb{K}^n)$ l'application linéaire canoniquement associée. Par définition, l'image et le noyau de $A$ sont ceux de $a$.

- $\operatorname{Ker} A \subset \mathbb{K}^p$ est le sous-espace vectoriel des solutions du système linéaire homogène $A \times X = 0$.

- Im $A \subset \mathbb{K}^n$ est le sous-espace vectoriel engendré par les vecteurs $a_1, a_2, \ldots, a_n$, canoniquement associés aux colonnes de $A$.

En appliquant le théorème du rang à l'application canoniquement associée à une matrice, il vient :

Théorème 19.10.— Formule du rang —. Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. Alors

$$
p = \dim (\operatorname{Ker} A) + \dim (\operatorname{Im} A)
$$

### Rang d'une matrice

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

Nombre de questions d'algèbre linéaire dans $\mathbb{K}^{n}$ se traduisent par des systèmes d'équations linéaires, qui peuvent s'écrire sous la forme d'équation matricielle. L'existence de bases en dimension finie permet de généraliser ces constructions et nous retrouvons les trois points de vue :

![Figure](figures/matrices-dappli-1-p4-1.jpg)

## L12 p. 7, lignes 281-378
- On en déduit l'image d'un polynôme $P(X) = aX^{2} + bX + X$ par $f^{-1}$ en effectuant le produit matriciel $M^{-1} \times \left( \begin{array}{c}a\\ b\\ c \end{array} \right)$. Il en résulte que :

$$
f^{-1} (a X^{2} + b X + c) = (a + b - 2 c) X^{2} + (2 a - b + 2 c) X - (2 a - b - c)
$$

Mise en œuvre : exercice 19.4 et exercice 19.5.

### Étude de l'endomorphisme canoniquement associée à une matrice carrée

Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice carrée à coefficients dans $\mathbb{K}$. On note $f \in \mathcal{L}(\mathbb{K}^{n})$ l'endomorphisme de $\mathbb{K}^{n}$ canoniquement associé à $A$.

### Méthode 19.6.— Comment déterminer image, noyau et rang de f

On commence par l'étude du noyau. Ker f est l'ensemble des solutions du système d'équations linéaires homogène

$$
A \times X = O_{n, 1} \quad \text { d'inconnue } X \in \mathcal {M}_{n, 1} (\mathbb {K})
$$

On résout ce système homogène à l'aide de l'algorithme de Gauss-Jordan. On en déduit une base de Ker f, et donc sa dimension.

2 À l'aide de la formule du Rang, on en déduit le rang de $f: \operatorname{Rg}(f) = n - \dim(\operatorname{Ker} f)$.

3 On sait que les vecteurs de $K^{n}$ canoniquement associés aux colonnes de la matrice

A forment une famille génératrice de Im f. Connaissant en outre Rg (f) = dim Im f, on peut aisément extraire une base de Im f de cette famille génératrice.

<!-- p. 8 -->
Exemple : soit f l'endomorphisme de $R^{3}$ canoniquement associé à la matrice $A = \begin{pmatrix} -1 & 1 & 1 \\ 3 & -2 & -4 \\ -2 & 1 & 3 \end{pmatrix}$

Déterminons le rang, l'image et le noyau de f.

1 Ker $f$. Soit $(x,y,z) \in \mathbb{R}^3$. On a

$$
\begin{array}{r l} (x, y, z) \in \operatorname{Ker} f & \Longleftrightarrow \left\{ \begin{array}{ccc} - x & + y & + z = 0 \\ 3 x & -2 y & -4 z = 0 \\ -2 x & + y & + 3 z = 0 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{ccc} - 1 x & + y & + z = 0 \\ & + y & -z = 0 \\ & -y & + z = 0 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{ccc} - 1 x & + y & + z = 0 \\ & 1 y & -z = 0 \\ & & 0 = 0 \end{array} \right. \\ & \Longleftrightarrow \left\{ \begin{array}{cc} x & = 2 z \\ & y = z \end{array} \right. \end{array}
$$

Ainsi $\operatorname{Ker} f = \{(2z, z, z) ; z \in \mathbb{R}\} = \operatorname{Vect}(2, 1, 1)$. Comme $u = (2, 1, 1)$ est non nul, il forme une base de $\operatorname{Ker} f$.

② D'après la formule du rang, il s'ensuit que Rg f = 2.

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

② Calculer le rang r de A grâce à la méthode 19.9.

3 Conclure $\operatorname{Rg}(\mathcal{A}) = \operatorname{Rg}(A) = r$.

Méthode 19.8.— Comment calculer le rang d'une application linéaire
Soit $a \in \mathcal{L}(E_p, F_n)$ une application linéaire de $E_p$ vers $F_n$. Pour calculer le rang de $a$ :
① Déterminer la matrice $A$ représentative de $a$ relative à des bases $\mathcal{E}$ et $\mathcal{F}$ de $E_p$ et $F_n$.
② Calculer le rang $r$ de $A$ grâce à la méthode 19.9.

3 Conclure $\operatorname{Rg}(a) = \operatorname{Rg}(A) = r$.

### Calcul du rang d'une matrice par la méthode de Gauss

Grâce à l'utilisation répétée de la proposition 19.12 sur les lignes et/ou sur les colonnes, la méthode du pivot de Gauss permet d'échelonner une matrice de proche en proche en conservant le rang à chaque étape. Le rang de A est alors égal au rang de sa réduite de Gauss E :

Méthode 19.9.— Comment calculer le rang de A par la méthode de Gauss
Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$.

## L13 p. 8, lignes 339-543
$$
J^{2} = \left( \begin{array}{cccc} 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \qquad J^{3} = \left( \begin{array}{cccc} 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \qquad \text {puis} \qquad \forall n \geqslant 4 \quad J^{n} = 0.
$$

### Noyau, image et rang d'une matrice

Définition 6

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ ; notons $u$ l'application linéaire canoniquement associée à $A$.

- Le noyau de $A$ est le noyau de $u$ (c'est donc un sous-espace vectoriel de $\mathbb{K}^{p}$ )

- L'image de $A$ est l'image de $u$ (c'est donc un sous-espace vectoriel de $\mathbb{K}^n$ ).

- Le rang de $A$ est le rang de $u$.

### Notations

On note respectivement Ker A, Im A et rg A le noyau, l'image et le rang de A.

Remarque Un vecteur $X \in R^{p}$ appartient à Ker A si, et seulement si, AX = 0. Les lignes de A fournissent donc un système d'équations de son noyau.

Point méthode Déterminer le noyau de A revient à résoudre le système linéaire homogène AX = 0.

Ex. 11. Considérons $A = \left( \begin{array}{rrr}1 & 4 & 3\\ -1 & 4 & 2\\ 3 & -4 & -1 \end{array} \right) \in \mathcal{M}_3(\mathbb{R})$. Pour $X = \left( \begin{array}{c}x\\ y\\ z \end{array} \right) \in \mathbb{R}^3$, on a :

$$
X \in \operatorname{Ker} A \Longleftrightarrow A X = 0 \Longleftrightarrow \left\{ \begin{array}{r c l} x + 4 y + 3 z & = & 0 \\ -x + 4 y + 2 z & = & 0 \\ 3 x - 4 y - z & = & 0. \end{array} \right.
$$

La résolution du système linéaire homogène obtenu donne alors $\operatorname{Ker} A = \operatorname{Vect}\left( \begin{array}{r}4\\ 5\\ -8 \end{array} \right)$.

<!-- p. 9 -->
Ex. 12. Pour toutes matrices $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathcal{M}_{p,q}(\mathbb{K})$, on a :

$$
\operatorname{rg} (A B) \leqslant \min (\operatorname{rg} A, \operatorname{rg} B).
$$

En effet, en notant u et v les applications linéaires canoniquement associées à A et B respectivement, on a rg A = rg u, rg B = rg v et rg(AB) = rg(u ∘ v). Cela fournit bien la relation rg(AB) ≤ min(rg A, rg B) souhaitée, car (cf. proposition 19 de la page 824):

$$
\operatorname{rg} (u \circ v) \leqslant \min (\operatorname{rg} u, \operatorname{rg} v).
$$

Proposition 10

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. L'image de $A$ est le sous-espace vectoriel de $\mathbb{K}^n$ engendré par ses colonnes.

Démonstration. Notons $u$ l'endomorphisme canoniquement associé à $A$. Alors on $a$, en notant $(e_1, \ldots, e_p)$ la base canonique de $\mathbb{K}^p$ :

$$
\operatorname{Im} A = \operatorname{Im} u = \operatorname{Vect} \left(u (e_{1}), \dots , u (e_{p})\right).
$$

Cela donne le résultat, car $u(e_{1}),\ldots,u(e_{p})$ ne sont rien d'autre que les colonnes de A. ☐

Conséquence Le rang de A est le rang de la famille de ses colonnes.

Ex. 13. Retrouvons ici le fait que l'inverse d'une matrice triangulaire inversible est encore triangulaire (cf. proposition 27 de la page 687). Quitte à transposer, donnons-nous $A \in \mathcal{M}_{n}(\mathbb{IK})$ une matrice triangulaire supérieure inversible. Notons $u \in \mathcal{L}(\mathbb{IK}^{n})$ canoniquement associé à $A$, $\mathcal{B}_{0} = (e_{1}, \ldots, e_{n})$ la base canonique de $\mathbb{IK}^{n}$ et, pour tout $k \in [[1, n]]$, posons :

$$
E_{k} = \operatorname{Vect} (e_{1}, \dots , e_{k}).
$$

Le caractère triangulaire supérieur de $A$ s'interprète par la stabilité par $u$ de chaque sous-espace $E_k$ (cf. exercice 24.2 de la page 864). Pour prouver que $A^{-1}$ est encore triangulaire supérieure, prouvons que $u^{-1}$ (qui est canoniquement associé à $A^{-1}$ ) laisse stable chaque sous-espace $E_k$. Fixons $k \in [1, n]$. Soit $x \in E_k$. Par stabilité de $E_k$ par $u$, on a :

$$
\forall i \in [ [ 1, k ] ] \quad u (e_{i}) \in E_{k}.
$$

Par injectivité de $u$, la famille $(u(e_1), \ldots, u(e_k))$ est libre; comme son cardinal vaut la dimension de $E_k$, c'en est une base. Par suite, $x$ peut s'écrire comme combinaison linéaire des vecteurs $u(e_1), \ldots, u(e_k)$ :

$$
x = \sum_{i = 1}^{k} \lambda_{i} u (e_{i}).
$$

Par linéarité de $u$, cela donne $x = u\left(\sum_{i=1}^{k} \lambda_i e_i\right)$. Cette dernière relation nous explicite l'antécédent de $x$ par $u$, ou encore son image par $u^{-1}$, et offre le résultat souhaité :

$$
u^{-1} (x) = \sum_{i = 1}^{k} \lambda_{i} e_{i} \in E_{k}.
$$

<!-- p. 10 -->
### Chapitre 24. Représentation matricielle

Proposition 11

Pour tout  $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on a :

$\dim(\operatorname{Ker} A) + \operatorname{rg}(A) = p.$

Ex. 14. Donnons le rang de la matrice $A = \begin{pmatrix} 1 & 2 & 5 \\ 1 & 2 & 5 \end{pmatrix}$ ainsi que des bases de Im $A$ et Ker $A$.

- L'image de $A$ étant engendrée par ses vecteurs colonnes, tous proportionnels au vecteur non nul $e = \left( \begin{array}{l}1\\ 1 \end{array} \right)$, on a $\operatorname{rg}(A) = 1$, et la famille $(e)$ est une base de $\operatorname{Im} A$.

- La matrice $A$ ayant 3 colonnes, le théorème du rang donne $\dim \operatorname{Ker} A = 3 - \operatorname{rg} A$, donc $\dim \operatorname{Ker} A = 2$. En notant $C_1, C_2$ et $C_3$ les colonnes de $A$, on constate que :

$$
2 C_{1} - C_{2} = 0 \qquad \text {et} \qquad 5 C_{1} - C_{3} = 0.
$$

On en déduit que les deux vecteurs $\left(\begin{array}{c}2\\-1\\0\end{array}\right)$ et $\left(\begin{array}{c}5\\0\\-1\end{array}\right)$ appartiennent à Ker A. Ces deux vecteurs étant non colinéaires, ils forment une base de Ker A.

Exo 24.6

Démonstration. Il suffit d'appliquer le théorème du rang à l'application linéaire $u: \mathbb{K}^{p} \to \mathbb{K}^{n}$ canoniquement associée à $A$.

Proposition 12
Soit E et F deux K-espaces vectoriels de dimension finie, munis respectivement de bases $B_{E}$ et $B_{F}$. Si $u \in \mathcal{L}(E, F)$, et si $A = \text{Mat}_{\mathcal{B}_{E}, \mathcal{B}_{F}}(u)$, alors $\text{rg}(A) = \text{rg}(u)$.
Démonstration page 861

Démonstration page 861

Principe de démonstration. Montrer que $\dim(\operatorname{Ker} A) = \dim(\operatorname{Ker} u)$, puis appliquer le théorème du rang.

### 2 Condition d'inversibilité d'une matrice

Proposition 13

Une matrice carrée $A \in \mathcal{M}_n(\mathbb{K})$ est inversible si, et seulement si, $\operatorname{rg}(A) = n$.

Démonstration. Si $u \in \mathcal{L}(\mathbb{IK}^n)$ désigne l'endomorphisme canoniquement associé à $A$, on sait que $u$ est bijectif si, et seulement si, $\mathrm{rg}(u) = n$. Cela donne le résultat puisque $\mathrm{rg}(A) = \mathrm{rg}(u)$ par définition, et car $A$ est inversible si, et seulement si, $u$ est bijectif.

Conséquence Une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ est inversible si, et seulement si, la famille de ses colonnes est génératrice de $K^{n}$, ce qui équivaut à sa liberté puisqu'il s'agit d'une famille à n éléments d'un espace de dimension n.

Le résultat suivant donne une autre condition nécessaire et suffisante pour qu'une matrice carrée soit inversible, et offre ainsi une méthode utile et efficace pour étudier l'inversibilité d'une matrice, qui vient compléter ce qui a déjà été présenté dans le chapitre « Calcul matriciel et systèmes linéaires » (page 683 et suivantes).

<!-- p. 11 -->
Proposition 14

Une matrice carrée $A \in \mathcal{M}_{n}(\mathbb{K})$ est inversible si, et seulement si :

$$
\forall X \in \mathbb {K}^{n} \quad A X = 0 \Longrightarrow X = 0.
$$

Démonstration. Soit $A \in \mathcal{M}_{n}(\mathbb{IK})$. En notant $u \in \mathcal{L}(\mathbb{IK}^{n})$ l'endomorphisme canoniquement associé, la propriété :

$$
\forall X \in \mathbb {K}^{n} A X = 0 \Longrightarrow X = 0.
$$

traduit l'injectivité de $u$, et donc sa bijectivité puisqu'il s'agit d'un endomorphisme en dimension finie. Cela donne le résultat, puisque la bijectivité de $u$ équivaut à l'inversibilité de $A$.

Reformulation Une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ est inversible si, et seulement si, $\operatorname{Ker} A \subset \{0\}$ (ce qui revient à $\operatorname{Ker} A = \{0\}$, puisque l'inclusion $\supset$ est vraie par linéarité).

Remarques Soit $A \in \mathcal{M}_n(\mathbb{K})$.

- L'équation $AX = 0$ est l'écriture matricielle du système linéaire homogène dont la matrice associée est $A$. Ainsi, la matrice $A$ est inversible si, et seulement si, le système linéaire $AX = 0$ admet comme unique solution la solution nulle.

- En notant $C_1, \ldots, C_n$ les colonnes de $A$ et $X = \left( \begin{array}{c} x_1 \\ \vdots \\ x_n \end{array} \right)$, on a $AX = \sum_{k=1}^{n} x_k C_k$.

Par conséquent, la propriété :

$$
\forall X \in \mathcal {M}_{n, 1} (\mathbb {K}) A X = 0 \Longrightarrow X = 0
$$

équivaut à la liberté de la famille des colonnes de A, ce qui rejoint ce qui a déjà été dit en conséquence de la proposition 13.

Point méthode Soit $A \in \mathcal{M}_n(\mathbb{K})$.

- La matrice $A$ est inversible si, et seulement si, ses vecteurs colonnes forment une base de $\mathbb{K}^{n}$ ; comme il y en a $n$, cela équivaut à dire qu'ils forment une famille libre.

- Comme $A$ est inversible si, et seulement si, sa transposée l'est (cf. proposition 20 de la page 682), on en déduit que $A$ est inversible si, et seulement si, ses vecteurs lignes forment une famille libre.

Ex. 15. Prouvons que la matrice $A = \left( \begin{array}{ccc} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{array} \right)$ est inversible, en montrant que le système linéaire $AX = 0$ admet comme unique solution la solution nulle. Prenons $(x, y, z) \in \mathbb{R}^3$ une solution du système linéaire $(\mathcal{S}) : \left\{ \begin{array}{l} 2x + y + z = 0 \\ x + 2y + z = 0 \\ x + y + 2z = 0 \end{array} \right.$ et montrons que $(x, y, z) = (0, 0, 0)$. En faisant la somme des trois équations, puis en divisant par 4, on obtient $x + y + z = 0$. En retranchant alors cette nouvelle équation aux trois équations initiales du système, on obtient immédiatement $x = y = z = 0$.

<!-- p. 12 -->
Ex. 16. Retrouvons ici le critère d'inversibilité d'une matrice triangulaire (cf. proposition 26 de la page 687). Quitte à transposer, donnons-nous $A = \begin{pmatrix} \lambda_1 & & (\star) \\ & \ddots & \\ (0) & & \lambda_n \end{pmatrix} \in \mathcal{T}_n^+(\mathbb{K})$.

- Le système (S) : $AX = 0$ est un système triangulaire homogène. Si les $\lambda_{i}$ sont tous non nuls, alors on voit, en résolvant (S) du bas vers le haut, qu'il admet comme unique solution la solution nulle. Dans ce cas, $A$ est inversible d'après la proposition 14.

- S'il existe $i_0 \in [1, n]$ tel que $\lambda_{i_0} = 0$, alors la famille des $i_0$ premières colonnes de $A$ est liée, car il s'agit d'une famille de $i_0$ vecteurs de $\mathbb{K}^n$ appartenant au sous-espace de dimension $i_0 - 1$ engendré par les $i_0 - 1$ premiers vecteurs de la base canonique. Dans ce cas, $A$ n'est pas inversible.

Proposition 15

Si $(A,B)\in \mathcal{M}_n(\mathbb{IK})^2$ vérifient $AB = I_n$, alors $A$ et $B$ sont inversibles et inverses l'une de l'autre.

Démonstration page 862

Principe de démonstration. En notant u et v les endomorphismes canoniquement associés à A et B respectivement, commencer par montrer, au choix, que u est surjectif ou que v est injectif.

### 3 Rang et opérations élémentaires

Proposition 16

Multiplier une matrice à droite par une matrice inversible conserve son image, donc son rang.

.Démonstration page 862.

## L13 p. 21, lignes 1046-1101
$$

$$
\operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{E}} (v \circ u) = \operatorname{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{E}} (v) \operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) = I_{n} = \operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{E}} (\operatorname{Id}_{E})
$$

offrent respectivement $u \circ v = Id_{F}$ et $v \circ u = Id_{E}$. Conclusion : u est bijective et $u^{-1} = v$.

Proposition 12 Pour $x \in E$, on a, en notant $X = \operatorname{Mat}_{\mathcal{B}_E}(x)$ :

$$
x \in \operatorname{Ker} u \iff u (x) = 0 \iff A X = 0 \iff X \in \operatorname{Ker} A.
$$

<!-- p. 22 -->
### Chapitre 24. Représentation matricielle

Notons $p = \dim E$. En considérant l'isomorphisme :

$$
\begin{array}{r c l} \varphi : & E & \longrightarrow \\ & x & \longmapsto \end{array} \begin{array}{r c l} \mathbb {K}^{p} \\ \mathrm{Mat}_{\mathcal {B}_{E}} (x), \end{array}
$$

on a donc $\varphi(\text{Ker } u) = \text{Ker } A$. On en déduit $\dim(\text{Ker } A) = \dim(\text{Ker } u)$, puis, par théorème du rang, $\operatorname{rg} A = \operatorname{rg} u$.

Remarque Montrons qu'on peut se passer de l'utilisation du théorème du rang ici. Notons $p = \dim E$, $n = \dim F$, $\mathcal{B}_E = (e_1, \ldots, e_p)$, ainsi que $C_1, \ldots, C_p$ les colonnes de la matrice $A$. Introduisons l'isomorphisme $\psi: F \longrightarrow \mathbb{K}^n$

$$
x \quad \longmapsto \quad \operatorname{Mat}_{\mathcal {B}_{F}} (x).
$$

Alors on a :

$$
\forall j \in [ 1, p ] \quad \Psi (u (e_{j})) = C_{j}.
$$

Étant un isomorphisme, Ψ est en particulier injectif, ce qui offre :

$$
\dim \operatorname{Vect} \left(u (e_{1}), \dots , u (e_{j})\right) = \dim \operatorname{Vect} \left(C_{1}, \dots , C_{p}\right),
$$

c'est-à-dire $\dim\operatorname{Im}u=\dim\operatorname{Im}A$, ou encore $\operatorname{rg}u=\operatorname{rg}A$.

Proposition 15 Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ et $B \in \mathcal{M}_{n}(\mathbb{K})$ vérifiant $AB = I_{n}$.

Désignons par $u$ et $v$ les endomorphismes de $\mathbb{K}^n$ canoniquement associés à $A$ et $B$ respectivement. Alors l'hypothèse $AB = I_n$ entraîne $u \circ v = \mathrm{Id}_{\mathbb{K}^n}$. L'endomorphisme $u$ est donc surjectif et, comme c'est un endomorphisme d'un espace vectoriel de dimension finie, on en déduit qu'il est bijectif. Par suite, $A$ est inversible. En multipliant alors la relation $AB = I_n$ par $A^{-1}$ à gauche, on obtient $B = A^{-1}$. On en déduit donc que $B$ est inversible et, en passant à l'inverse dans la relation précédente, on a $B^{-1} = A$.

Proposition 16 Soit $(A, B) \in \mathcal{M}_{n,p}(\mathbb{IK}) \times \mathcal{GL}_p(\mathbb{IK})$. Montrons que $\operatorname{Im}(AB) = \operatorname{Im}(A)$. Notons $u \in \mathcal{L}(\mathbb{IK}^p, \mathbb{IK}^n)$ et $v \in \mathcal{L}(\mathbb{IK}^p)$ les applications linéaires canoniquement associées à $A$ et $B$ respectivement. Alors la matrice $AB$ est la matrice de $u \circ v$ dans les bases canoniques de $\mathbb{IK}^p$ et $\mathbb{IK}^n$ ; on a donc $\operatorname{Im}(AB) = \operatorname{Im}(u \circ v)$. De plus, $B$ est inversible, donc $v$ est un automorphisme; en particulier, la surjectivité de $v$ donne $\operatorname{Im} v = \mathbb{IK}^p$, d'où:

$$
\begin{array}{c} \operatorname{Im} (A B) = \operatorname{Im} (u \circ v) = u (\operatorname{Im} v) \\ = u (\mathbb {K}^{p}) = \operatorname{Im} u = \operatorname{Im} A. \end{array}
$$

Proposition 17 Soit $(A,B)\in \mathcal{M}_{n,p}(\mathbb{K})\times \mathcal{GL}_n(\mathbb{K})$

## L14 p. 2, lignes 57-91
- Mais comme il n'y a que 3 vecteurs alors $\mathrm{rg}(\nu_1, \nu_2, \nu_3) \leqslant 3$.

- Le vecteur $v_{1}$ est non nul donc $\mathrm{rg}(v_{1}, v_{2}, v_{3}) \geqslant 1$.

- Il est clair que $v_1$ et $v_2$ sont linéairement indépendants donc $\text{rg}(v_1, v_2, v_3) \geqslant \text{rg}(v_1, v_2) = 2$.

Il reste donc à déterminer si le rang vaut 2 ou 3. On cherche si la famille $\{v_1, v_2, v_3\}$ est libre ou liée en résolvant le système linéaire $\lambda_1 v_1 + \lambda_2 v_2 + \lambda_3 v_3 = 0$. On trouve $v_1 - v_2 + v_3 = 0$. La famille est donc liée. Ainsi $\operatorname{Vect}(v_1, v_2, v_3) = \operatorname{Vect}(v_1, v_2)$, donc $\operatorname{rg}(v_1, v_2, v_3) = \dim \operatorname{Vect}(v_1, v_2, v_3) = 2$.

### 1.2. Rang d'une matrice

Une matrice peut être vue comme une juxtaposition de vecteurs colonnes.

### Définition 2.

On définit le rang d'une matrice comme étant le rang de ses vecteurs colonnes.

### Exemple 2.

Le rang de la matrice

$$
A = \left( \begin{array}{cccc} 1 & 2 & -\frac {1}{2} & 0 \\ 2 & 4 & -1 & 0 \end{array} \right) \in M_{2, 4} (\mathbb {K})
$$

est par définition le rang de la famille de vecteurs de $\mathbb{K}^2: \left\{v_1 = \binom{1}{2}, v_2 = \binom{2}{4}, v_3 = \binom{-\frac{1}{2}}{-1}, v_4 = \binom{0}{0}\right\}$. Tous ces vecteurs sont colinéaires à $v_1$, donc le rang de la famille $\{v_1, v_2, v_3, v_4\}$ est 1 et ainsi $\operatorname{rg} A = 1$.

Réciproquement, on se donne une famille de p vecteurs $\{v_{1},\ldots,v_{p}\}$ d'un espace vectoriel E de dimension n. Fixons une base $B=\{e_{1},\ldots,e_{n}\}$ de E. Chaque vecteur $v_{j}$ se décompose dans la base $B:v_{j}=a_{1j}e_{1}+$ $\cdots+a_{ij}e_{i}+\cdots+a_{nj}e_{n}$, ce que l'on note $v_{j}=\begin{pmatrix}a_{1j}\\ \vdots\\ a_{ij}\\ \vdots\\ a_{nj}\end{pmatrix}_{B}$. En juxtaposant ces vecteurs colonnes, on obtient une matrice $A\in M_{n,p}(\mathbb{K})$. Le rang de la famille $\{v_{1},\ldots,v_{p}\}$ est égal au rang de la matrice A.

### Définition 3.

On dit qu'une matrice est échelonnée par rapport aux colonnes si le nombre de zéros commençant une colonne croît strictement colonne après colonne, jusqu'à ce qu'il ne reste plus que des zéros. Autrement dit, la matrice transposée est échelonnée par rapport aux lignes.

Voici un exemple d'une matrice échelonnée par colonnes ; les \* désignent des coefficients quelconques, les +

<!-- p. 3 -->

## L14 p. 5, lignes 215-245
$$
\left( \begin{array}{cccc} 1 & 2 & 3 & -1 \\ 2 & 0 & 2 & 2 \\ 3 & 6 & 1 & 2 \end{array} \right) \sim \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 2 & -4 & -4 & 4 \\ 3 & 0 & -8 & 5 \end{array} \right) \sim \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 2 & -4 & 0 & 0 \\ 3 & 0 & -8 & 5 \end{array} \right) \sim \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 2 & -4 & 0 & 0 \\ 3 & 0 & -8 & 0 \end{array} \right)
$$

La famille $\{v_{1}, v_{2}, v_{3}, v_{4}\}$ est donc de rang 3. Cela signifie que $\operatorname{Vect}(v_{1}, v_{2}, v_{3}, v_{4})$ est un sous-espace vectoriel de dimension 3 de $R^{3}$. On a donc $\operatorname{Vect}(v_{1}, v_{2}, v_{3}, v_{4}) = \mathbb{R}^{3}$. Autrement dit, la famille $\{v_{1}, v_{2}, v_{3}, v_{4}\}$ engendre $R^{3}$.

### 1.5. Rang et matrice inversible

Nous anticipons sur la suite, pour énoncer un résultat important :

Théorème 1 (Matrice inversible et rang).

Une matrice carrée de taille n est inversible si et seulement si elle est de rang n.

La preuve repose sur plusieurs résultats qui seront vus au fil de ce chapitre.

Démonstration. Soit A une matrice carrée d'ordre n. Soit f l'endomorphisme de $K^{n}$ dont la matrice dans la base canonique est A. On a les équivalences suivantes :

$$
\begin{array}{r c l} A \text {de rang} n & \Longleftrightarrow & f \text {de rang} n \\ & \Longleftrightarrow & f \text {surjective} \\ & \Longleftrightarrow & f \text {bijective} \\ & \Longleftrightarrow & A \text {inversible.} \end{array}
$$

Nous avons utilisé le fait qu'un endomorphisme d'un espace vectoriel de dimension finie est bijectif si et seulement s'il est surjectif et le théorème sur la caractérisation de la matrice d'un isomorphisme.

<!-- p. 6 -->
### 1.6. Rang engendré par les vecteurs lignes

On a considéré jusqu'ici une matrice $A \in M_{n,p}(\mathbb{K})$ comme une juxtaposition de vecteurs colonnes $(v_{1},\ldots,v_{p})$ et défini rgA = dimVect( $v_{1},\ldots,v_{p}$ ). Considérons maintenant que A est aussi une superposition de vecteurs lignes $(w_{1},\ldots,w_{n})$.

Proposition 4.

## L14 p. 6, lignes 279-305
Une application linéaire $f: E \to F$, d'un espace vectoriel de dimension finie dans un espace vectoriel quelconque, est entièrement déterminée par les images des vecteurs d'une base de l'espace vectoriel $E$ de départ. C'est ce qu'affirme le théorème suivant :

Théorème 2 (Construction d'une application linéaire).

Soient E et F deux espaces vectoriels sur un même corps K. On suppose que l'espace vectoriel E est de dimension finie n et que $(e_{1},\ldots,e_{n})$ est une base de E. Alors pour tout choix $(v_{1},\ldots,v_{n})$ de n vecteurs de F, il existe une et une seule application linéaire $f:E\to F$ telle que, pour tout $i=1,\ldots,n$ :

<!-- p. 12 -->
(c) Par le théorème 4, f est donc aussi surjective.

(d) Comme $f$ est surjective, alors en particulier l'identité est dans l'image de $f$. C'est-à-dire il existe $C \in M_n(\mathbb{K})$ tel que $f(C) = I$. Ce qui est exactement dire que $C$ est un inverse à gauche de $A: CA = I$.

2. Nous avons AB = I et CA = I. Montrons B = C. Calculons CAB de deux façons :

$$
(C A) B = I B = B \quad \text { et } C (A B) = C I = C
$$

donc B = C.

### Mini-exercices.

1. Soit $(e_{1}, e_{2}, e_{3})$ la base canonique de $R^{3}$. Donner l'expression de $f(x, y, z)$ où $f : R^{3} \to R^{3}$ est l'application linéaire qui envoie $e_{1}$ sur son opposé, qui envoie $e_{2}$ sur le vecteur nul et qui envoie $e_{3}$ sur la somme des trois vecteurs $e_{1}, e_{2}, e_{3}$.

2. Soit $f: \mathbb{R}^3 \to \mathbb{R}^2$ définie par $f(x, y, z) = (x - 2y - 3z, 2y + 3z)$. Calculer une base du noyau de $f$, une base de l'image de $f$ et vérifier le théorème du rang.

3. Même question avec $f : R^{3} \to R^{3}$ définie par $f(x, y, z) = (-y + z, x + z, x + y)$.

## L15 p. 1, lignes 41-65
- La famille $\mathcal{B}_{2}^{\prime}$ est une base de $\mathbb{R}^{2}$ car sa matrice $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ dans la base canonique est inversible — d'inverse elle-même. On procède de la même manière avec $\mathcal{B}_{3}^{\prime}$, de matrice $\begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}$ inversible car triangulaire à coefficients diagonaux non nuls après échange des première et troisième colonne.

- Ensuite: $\varphi(0,1) = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 0 \\ 1 \end{pmatrix} = (0,1,1) = (1,1,1) - (1,0,0)$.

De même : $\varphi(1,0) = (1,1,-1) = -(1,1,1)+2(1,1,0)$. Les coordonnées de $\varphi(0,1)$ dans $\mathcal{B}_{3}^{\prime}$ sont donc $(1,0,-1)$ et celles de $\varphi(1,0)$ sont $(-1,2,0)$. C'est le résultat voulu.

<!-- p. 2 -->
Théorème (Rang d'une application linéaire, rang d'une matrice associée) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions finies non nulles, $\mathcal{B}$ une base de $E$, $\mathcal{C}$ une base de $F$ et $u \in \mathcal{L}(E,F)$. Alors $\mathrm{rg}(u) = \mathrm{rg}(\mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u))$.

Tout rang d'application linéaire peut donc être calculé comme le rang d'une matrice grâce à l'algorithme du pivot.

Démonstration D'après le théorème analogue pour les familles de vecteurs :

$$
\operatorname{rg} \bigl (\operatorname{Mat}_{\mathscr {B}, \mathscr {C}} (u) \bigr) = \operatorname{rg} \bigl (\operatorname{Mat}_{\mathscr {C}} \bigl (u (\mathscr {B}) \bigr) \bigr) = \operatorname{rg} \bigl (u (\mathscr {B}) \bigr) = \dim \operatorname{Vect} \bigl (u (\mathscr {B}) \bigr) = \dim \operatorname{Im} u = \operatorname{rg} (u).
$$

Théorème (Calcul matriciel de l'image d'un vecteur par une application linéaire) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions finies non nulles, $\mathcal{B}$ une base de $E$, $\mathcal{C}$ une base de $F$, $u \in \mathcal{L}(E,F)$ et $x \in E$. Alors :

$$
\operatorname{Mat}_{\mathcal {C}} (u (x)) = \operatorname{Mat}_{\mathcal {B}, \mathcal {C}} (u) \times \operatorname{Mat}_{\mathcal {B}} (x).
$$

En d'autres termes, l'ÉVALUATION par une application linéaire se traduit matriciellement en termes de PRODUIT.

## L16 p. 8, lignes 326-516
$$
J^{2} = \left( \begin{array}{cccc} 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \qquad J^{3} = \left( \begin{array}{cccc} 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \qquad \text {puis} \qquad \forall n \geqslant 4 \quad J^{n} = 0.
$$

### Noyau, image et rang d'une matrice

Définition 6

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ ; notons $u$ l'application linéaire canoniquement associée à $A$.

- Le noyau de $A$ est le noyau de $u$ (c'est donc un sous-espace vectoriel de $\mathbb{K}^{p}$ )

- L'image de $A$ est l'image de $u$ (c'est donc un sous-espace vectoriel de $\mathbb{K}^n$ ).

- Le rang de $A$ est le rang de $u$.

### Notations

On note respectivement Ker A, Im A et rg A le noyau, l'image et le rang de A.

Remarque Un vecteur $X \in R^{p}$ appartient à Ker A si, et seulement si, AX = 0. Les lignes de A fournissent donc un système d'équations de son noyau.

Point méthode Déterminer le noyau de A revient à résoudre le système linéaire homogène AX = 0.

Ex. 11. Considérons $A = \left( \begin{array}{rrr}1 & 4 & 3 \\ -1 & 4 & 2 \\ 3 & -4 & -1 \end{array} \right) \in \mathcal{M}_3(\mathbb{R})$. Pour $X = \left( \begin{array}{c}x\\ y\\ z \end{array} \right) \in \mathbb{R}^3$, on a :

$$
X \in \operatorname{Ker} A \Longleftrightarrow A X = 0 \Longleftrightarrow \left\{ \begin{array}{r c l} x + 4 y + 3 z & = & 0 \\ -x + 4 y + 2 z & = & 0 \\ 3 x - 4 y - z & = & 0. \end{array} \right.
$$

La résolution du système linéaire homogène obtenu donne alors $\operatorname{Ker} A = \operatorname{Vect}\left( \begin{array}{r}4\\ 5\\ -8 \end{array} \right)$.

<!-- p. 9 -->
Ex. 12. Pour toutes matrices $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $B \in \mathcal{M}_{p,q}(\mathbb{K})$, on a :

$$
\operatorname{rg} (A B) \leqslant \min (\operatorname{rg} A, \operatorname{rg} B).
$$

En effet, en notant $f$ et $g$ les applications linéaires canoniquement associées à $A$ et $B$ respectivement, on a $\operatorname{rg} A = \operatorname{rg} f$, $\operatorname{rg} B = \operatorname{rg} g$ et $\operatorname{rg}(AB) = \operatorname{rg}(f \circ g)$. Cela fournit bien la relation $\operatorname{rg}(AB) \leqslant \min(\operatorname{rg} A, \operatorname{rg} B)$ souhaitée, car (cf. proposition 23 de la page 919):

$$
\operatorname{rg} (f \circ g) \leqslant \min (\operatorname{rg} f, \operatorname{rg} g).
$$

Proposition 9

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. L'image de $A$ est le sous-espace vectoriel de $\mathbb{K}^n$ engendré par ses colonnes.

Démonstration. Notons $u$ l'endomorphisme canoniquement associé à $A$. Alors on $a$, en notant $(e_1, \ldots, e_p)$ la base canonique de $\mathbb{K}^p$ :

$$
\operatorname{Im} A = \operatorname{Im} u = \operatorname{Vect} \left(u (e_{1}), \dots , u (e_{p})\right).
$$

Cela donne le résultat, car $u(e_{1}),\ldots,u(e_{p})$ ne sont rien d'autre que les colonnes de A. ☐

Conséquence Le rang de A est le rang de la famille de ses colonnes.

Ex. 13. Retrouvons ici le fait que l'inverse d'une matrice triangulaire inversible est encore triangulaire (cf. proposition 27 de la page 725). Quitte à transposer, donnons-nous $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice triangulaire supérieure inversible. Notons $u \in \mathcal{L}(\mathbb{K}^{n})$ canoniquement associé à $A$, $\mathcal{B}_{0} = (e_{1}, \ldots, e_{n})$ la base canonique de $\mathbb{K}^{n}$ et, pour tout $k \in [[1, n]]$, posons :

$$
E_{k} = \operatorname{Vect} (e_{1}, \dots , e_{k}).
$$

Le caractère triangulaire supérieur de $A$ s'interprète par la stabilité par $u$ de chaque sous-espace $E_{k}$ (cf. exercice 25.2 de la page 970). Pour prouver que $A^{-1}$ est encore triangulaire supérieure, prouvons que $u^{-1}$ (qui est canoniquement associé à $A^{-1}$ ) laisse stable chaque sous-espace $E_{k}$. Fixons $k \in [1, n]$. Soit $x \in E_{k}$. Par stabilité de $E_{k}$ par $u$, on a :

$$
\forall i \in [ [ 1, k ] ] \quad u (e_{i}) \in E_{k}.
$$

Par injectivité de $u$, la famille $(u(e_1), \ldots, u(e_k))$ est libre; comme son cardinal vaut la dimension de $E_k$, c'en est une base. Par suite, $x$ peut s'écrire comme combinaison linéaire des vecteurs $u(e_1), \ldots, u(e_k)$ :

$$
x = \sum_{i = 1}^{k} \lambda_{i} u (e_{i}).
$$

Par linéarité de $u$, cela donne $x = u\left(\sum_{i=1}^{k} \lambda_i e_i\right)$. Cette dernière relation nous explicite l'antécédent de $x$ par $u$, ou encore son image par $u^{-1}$, et offre le résultat souhaité :

$$
u^{-1} (x) = \sum_{i = 1}^{k} \lambda_{i} e_{i} \in E_{k}.
$$

<!-- p. 10 -->

Proposition 11

Démonstration page 966

Proposition 12

Une matrice carrée  $A \in \mathcal{M}_{n}(\mathbb{K})$  est inversible si, et seulement si,  $\operatorname{rg}(A) = n$.

### Chapitre 25. Représentation matricielle

Proposition 10

Pour tout  $A \in \mathcal{M}_{n,p}(\mathbb{K})$, on a :

$\dim(\operatorname{Ker} A) + \operatorname{rg}(A) = p.$

Démonstration. Il suffit d'appliquer le théorème du rang à l'application linéaire $u: \mathbb{K}^{p} \to \mathbb{K}^{n}$ canoniquement associée à $A$.

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie, munis respectivement de bases $\mathcal{B}_E$ et $\mathcal{B}_F$. Si $u \in \mathcal{L}(E,F)$, et si $A = \mathrm{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)$, alors $\mathrm{rg}(A) = \mathrm{rg}(u)$.

Principe de démonstration. Montrer que $\dim(\operatorname{Ker} A) = \dim(\operatorname{Ker} u)$, puis appliquer le théorème du rang.

### Condition d'inversibilité d'une matrice

Démonstration. Si $u \in \mathcal{L}(\mathbb{IK}^n)$ désigne l'endomorphisme canoniquement associé à $A$, on sait que $u$ est bijectif si, et seulement si, $\mathrm{rg}(u) = n$. Cela donne le résultat puisque $\mathrm{rg}(A) = \mathrm{rg}(u)$ par définition, et car $A$ est inversible si, et seulement si, $u$ est bijectif.

Conséquence Une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ est inversible si, et seulement si, la famille de ses colonnes est génératrice de $K^{n}$, ce qui équivaut à sa liberté puisqu'il s'agit d'une famille à n éléments d'un espace de dimension n.

Le résultat suivant donne une autre condition nécessaire et suffisante pour qu'une matrice carrée soit inversible, et offre ainsi une méthode utile et efficace pour étudier l'inversibilité d'une matrice, qui vient compléter ce qui a déjà été présenté dans le chapitre « Calcul matriciel et systèmes linéaires » (page 721 et suivantes).

Proposition 13

Une matrice carrée  $A \in \mathcal{M}_{n}(\mathbb{IK})$  est inversible si, et seulement si :

$\forall X \in \mathbb{IK}^{n} \quad AX = 0 \Longrightarrow X = 0.$

Démonstration. Soit $A \in \mathcal{M}_{n}(\mathbb{IK})$. En notant $u \in \mathcal{L}(\mathbb{IK}^{n})$ l'endomorphisme canoniquement associé, la propriété :

$$
\forall X \in \mathbb {K}^{n} A X = 0 \Longrightarrow X = 0.
$$

traduit l'injectivité de $u$, et donc sa bijectivité puisqu'il s'agit d'un endomorphisme en dimension finie. Cela donne le résultat, puisque la bijectivité de $u$ équivaut à l'inversibilité de $A$.

Reformulation Une matrice $A \in \mathcal{M}_{n}(\mathbb{K})$ est inversible si, et seulement si, $\operatorname{Ker} A \subset \{0\}$ (ce qui revient à $\operatorname{Ker} A = \{0\}$, puisque l'inclusion $\supset$ est vraie par linéarité.

Remarques Soit $A \in \mathcal{M}_n(\mathbb{K})$.

- L'équation $AX = 0$ est l'écriture matricielle du système linéaire homogène dont la matrice associée est $A$. Ainsi, la matrice $A$ est inversible si, et seulement si, le système linéaire $AX = 0$ admet comme unique solution la solution nulle.

<!-- p. 11 -->
- En notant $C_1, \ldots, C_n$ les colonnes de $A$ et $X = \left( \begin{array}{c} x_1 \\ \vdots \\ x_n \end{array} \right)$, on a $AX = \sum_{k=1}^{n} x_k C_k$. Par conséquent, la propriété :

$$
\forall X \in \mathcal {M}_{n, 1} (\mathbb {K}) A X = 0 \Longrightarrow X = 0
$$

équivaut à la liberté de la famille des colonnes de A, ce qui rejoint ce qui a déjà été dit en conséquence de la proposition 12.

Point méthode Soit $A \in \mathcal{M}_{n}(\mathbb{K})$.

- La matrice $A$ est inversible si, et seulement si, ses vecteurs colonnes forment une base de $\mathbb{IK}^n$ ; comme il y en a $n$, cela équivaut à dire qu'ils forment une famille libre.

- Comme $A$ est inversible si, et seulement si, sa transposée l'est (cf. proposition 19 de la page 720), on en déduit que $A$ est inversible si, et seulement si, ses vecteurs lignes forment une famille libre.

Ex. 14. Prouvons que la matrice $A = \left( \begin{array}{ccc} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{array} \right)$ est inversible, en montrant que le système linéaire $AX = 0$ admet comme unique solution la solution nulle. Prenons $(x, y, z) \in \mathbb{R}^3$ une solution du système linéaire $(\mathcal{S}) : \left\{ \begin{array}{l} 2x + y + z = 0 \\ x + 2y + z = 0 \\ x + y + 2z = 0 \end{array} \right.$ et montrons que $(x, y, z) = (0, 0, 0)$. En faisant la somme des trois équations, puis en divisant par 4, on obtient $x + y + z = 0$. En retranchant alors cette nouvelle équation aux trois équations initiales du système, on obtient immédiatement $x = y = z = 0$.

Ex. 15. Retrouvons ici le critère d'inversibilité d'une matrice triangulaire (cf. proposition 26 de la page 725). Quitte à transposer, donnons-nous $A = \begin{pmatrix} \lambda_1 & & (\star) \\ & \ddots & \\ (0) & & \lambda_n \end{pmatrix} \in \mathcal{T}_n^+(\mathbb{K})$.

- Le système $(\mathcal{S}) : AX = 0$ est un système triangulaire homogène. Si les $\lambda_{i}$ sont tous non nuls, alors on voit, en résolvant $(\mathcal{S})$ du bas vers le haut, qu'il admet comme unique solution la solution nulle. Dans ce cas, $A$ est inversible d'après la proposition 13.

- S'il existe $i_0 \in [1, n]$ tel que $\lambda_{i_0} = 0$, alors la famille des $i_0$ premières colonnes de $A$ est liée, car il s'agit d'une famille de $i_0$ vecteurs de $\mathbb{K}^n$ appartenant au sous-espace de dimension $i_0 - 1$ engendré par les $i_0 - 1$ premiers vecteurs de la base canonique. Dans ce cas, $A$ n'est pas inversible.

<!-- p. 12 -->
### Chapitre 25. Représentation matricielle

Proposition 14

Si $(A,B)\in \mathcal{M}_n(\mathbb{IK})^2$ vérifient $AB = I_n$, alors $A$ et $B$ sont inversibles et inverses l'une de l'autre.

Démonstration page 966

Principe de démonstration. En notant u et v les endomorphismes canoniquement associés à A et B respectivement, commencer par montrer, au choix, que u est surjectif ou que v est injectif.

### 4 Rang et opérations élémentaires

Proposition 15

Multiplier une matrice à droite par une matrice inversible conserve son image, et donc son rang.

Démonstration page 967

## L16 p. 24, lignes 1165-1191
$$

$$
\mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{E}} (v \circ u) = \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{E}} (v) \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) = I_{n} = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{E}} (\mathrm{Id}_{E}),
$$

offrent respectivement $u \circ v = \operatorname{Id}_F$ et $v \circ u = \operatorname{Id}_E$. Conclusion: $u$ est bijective et $u^{-1} = v$.

Proposition 11 L'isomorphisme $\varphi: \mathbb{K}^{p} \longrightarrow \mathcal{M}_{p,1}(\mathbb{K})$ vérifie $\varphi(\text{Ker } u) = \text{Ker } A$, puisque: $x \longmapsto \text{Mat}_{\mathcal{B}_E}(x)$

$$
\forall x \in E \quad x \in \operatorname{Ker} u \Longleftrightarrow A \operatorname{Mat}_{\mathcal {B}_{E}} (x) = 0 \Longleftrightarrow \operatorname{Mat}_{\mathcal {B}_{E}} (x) \in \operatorname{Ker} A.
$$

On en déduit $\dim(\operatorname{Ker} A) = \dim(\operatorname{Ker} u)$, puis par théorème du rang, $\operatorname{rg} A = \operatorname{rg} u$.

Proposition 14 Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ et $B \in \mathcal{M}_{n}(\mathbb{K})$ vérifiant $AB = I_{n}$.

Désignons par $u$ et $v$ les endomorphismes de $\mathbb{K}^n$ canoniquement associés à $A$ et $B$ respectivement. Alors l'hypothèse $AB = I_n$ entraîne $u \circ v = \mathrm{Id}_{\mathbb{K}^n}$. L'endomorphisme $u$ est donc surjectif et, comme c'est un endomorphisme d'un espace vectoriel de dimension finie, on en déduit qu'il est bijectif. Par suite $A$ est inversible. En multipliant alors la relation $AB = I_n$ par $A^{-1}$ à gauche, on obtient $B = A^{-1}$. On en déduit donc que $B$ est inversible et, en passant à l'inverse dans la relation précédente, on a $B^{-1} = A$.

<!-- p. 25 -->
Proposition 15 Soit $(A, B) \in \mathcal{M}_{n,p}(\mathbb{K}) \times \mathcal{GL}_p(\mathbb{K})$. Montrons que $\operatorname{Im}(AB) = \operatorname{Im}(A)$. Notons $u \in \mathcal{L}(\mathbb{K}^p, \mathbb{K}^n)$ et $v \in \mathcal{L}(\mathbb{K}^p)$ les applications linéaires canoniquement associées à $A$ et $B$ respectivement. Alors la matrice $AB$ est la matrice de $u \circ v$ dans les bases canoniques de $\mathbb{K}^p$ et $\mathbb{K}^n$ ; on a donc $\operatorname{Im}(AB) = \operatorname{Im}(u \circ v)$. De plus, $B$ est inversible, donc $v$ est un automorphisme; en particulier, la surjectivité de $v$ donne $\operatorname{Im} v = \mathbb{K}^p$, d'où:

$$
\begin{array}{c} \operatorname{Im} (A B) = \operatorname{Im} (u \circ v) = u (\operatorname{Im} v) \\ = u (\mathbb {K}^{p}) = \operatorname{Im} u = \operatorname{Im} A. \end{array}
$$
