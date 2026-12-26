# Dossier de la partie V

## Plan

I. Structure d'espace vectoriel
II. Sous-espaces vectoriels
III. Familles finies de vecteurs
IV. Somme de deux sous-espaces vectoriels
V. Compléments
  A. Sous-espaces affines
    1. Translation
    2. Sous-espace affine
    3. Intersection
  B. Parties génératrices et parties libres
    1. Parties génératrices
    2. Parties libres
  C. Familles infinies de vecteurs
    1. Combinaisons linéaires
    2. Familles génératrices
    3. Familles libres
    4. Bases

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires (R ou C) | $\mathbb{K}$ | IK, K, K gras |
| global | espace vectoriel ambiant | $E$ | |
| global | sous-espaces vectoriels de E | $F, G$ | F_1, F_2 (L7, L11) |
| global | troisième sous-espace vectoriel | $H$ | G (L7, L11 dans les preuves) |
| global | famille de sous-espaces vectoriels | $(F_i)_{i\in I}$ | |
| global | vecteurs quelconques de E | $x, y$ | u, v (L9, L10) |
| global | vecteurs de K^n donnés par leurs composantes | $u, v, w$ | x (L7, L11) |
| global | composantes d'un vecteur de K^n | $(\alpha_1,\dots,\alpha_n)$ | (x_1,…,x_n) (L7, L8, L11), u_i (L10) |
| global | composantes d'un vecteur de R^2 ou R^3 | $(x,y,z)$ | |
| global | vecteur nul | $0_E$ | 0 quand il n'y a pas d'ambiguïté |
| global | scalaires | $\lambda, \mu$ | a, b (L9) |
| global | famille finie de vecteurs | $(x_1,\dots,x_n)$ | (u_1,…,u_p) (L9), (v_1,…,v_n) (L10), (a_i), (g_i) (L11) |
| global | coefficients d'une combinaison linéaire | $\lambda_1,\dots,\lambda_n$ | a_i, x_i (L9) |
| global | nom donné à une famille de vecteurs | $\mathcal{A}$ | F cursif (L7, L8, L9, L11), Z (L9) |
| global | famille génératrice nommée | $\mathcal{G}$ | F cursif (L9) |
| global | base | $\mathcal{B}$ | B, B gothique (L9) |
| global | vecteurs d'une base | $(e_1,\dots,e_n)$ | |
| global | matrices élémentaires | $E_{i,j}$ | |
| global | sous-espace engendré | $\operatorname{Vect}(x_1,\dots,x_n)$ | |
| global | applications de Ω dans E | $E^{\Omega}$ | F(Ω, E) cursif (L8, L9, L10) |
| global | fonctions de R dans R | $\mathbb{R}^{\mathbb{R}}$ | F(R, R) cursif (L8, L9, L10) |
| global | suites à valeurs dans K | $\mathbb{K}^{\mathbb{N}}$ | S cursif (L10) |
| global | matrices de taille (n,p) | $\mathcal{M}_{n,p}(\mathbb{K})$ | M_{n,p} (L10) |
| global | matrices symétriques, antisymétriques | $\mathcal{S}_n(\mathbb{K}),\ \mathcal{A}_n(\mathbb{K})$ | S_n (L10) |
| global | matrices triangulaires supérieures, inférieures | $\mathcal{T}_n^{+}(\mathbb{K}),\ \mathcal{T}_n^{-}(\mathbb{K})$ | |
| global | polynômes de degré au plus n | $\mathbb{K}_n[X]$ | |
| global | intervalle d'entiers | $\llbracket 1,n \rrbracket$ | [1, n] |
| global | fonctions paires, fonctions impaires | $\mathcal{P},\ \mathcal{I}$ | P, I gothiques (L8) |
| global | décomposition d'un vecteur sur F et G | $x = x_F + x_G$ | x_1 + x_2 (L7, L11), f + g (L9), v + w (L10) |
| global | somme directe | $F \oplus G$ | |
| global | transposée | $M^{\mathsf{T}}$ | |
| V | translation de vecteur a | $t_a$ | |
| V | sous-espaces affines de directions F et G | $\mathcal{V},\ \mathcal{W}$ | F et G cursifs (L11) |
| II, V | partie de E | $A$ | |
| V | familles presque nulles | $\mathbb{K}^{(I)}$ | |
| V | fonction indicatrice d'un singleton | $\mathbb{1}_{\{a\}}$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C partout (L10 prend un corps quelconque) |
| D2 | toutes | - | applications linéaires, dimension, rang, hyperplans : autres chapitres, ne pas les utiliser dans une preuve. « Espace de dimension n » (L10 p.1) : dire seulement R^n |
| D15 | III, V | R114, R205 | la version pour les parties va au V.B ; au III, seulement les familles |
| D16 | V | R194, R197, R203 | dans L11, le sous-espace affine et sa direction s'écrivent parfois avec la même lettre F (l1184, l1218, l1224, l1513) : distinguer toujours le sous-espace affine et sa direction |
| D17 | V | R210, R218 | familles infinies : tout le V.C est hors programme ; ne rien en utiliser dans les parties I à IV |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-p24-1.jpg | droite affine passant par a, droite vectorielle parallèle passant par O, vecteur x-a | R194, R197 |
| ev-p25-2.jpg | droite et plan affines : intersection vide, droite contenue dans le plan, un point a | R204, R203 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L11:l24-1513 | K est R ou C |
| L11:l77-1513 | E est un K-espace vectoriel |
| L11:l670-717 | n est un entier supérieur ou égal à 1, familles et parties finies |

## Énoncés des autres parties (pour les renvois)

R4 Huit propriétés des opérations de R^n
R13 Unicité du vecteur nul
R14 Unicité de l'opposé d'un vecteur
R16 Produits par 0, par le vecteur nul et par un opposé
R18 Produit nul : λx = 0 si et seulement si λ = 0 ou x = 0
R19 Soustraction de vecteurs et distributivité
R24 K^n est un K-espace vectoriel
R26 Espace vectoriel produit
R28 Espace vectoriel des applications d'un ensemble dans E
R31 Espace vectoriel des suites à valeurs dans K
R32 Espace vectoriel des matrices de taille (n,p)
R33 Espace vectoriel K[X]
R53 Caractérisation par la stabilité par combinaison linéaire
R55 Un sous-espace vectoriel est un espace vectoriel
R63 Solutions d'un système linéaire homogène
R76 K_n[X] sous-espace vectoriel de K[X]
R78 Intersection de deux sous-espaces vectoriels
R79 Intersection d'une famille de sous-espaces vectoriels
R84 Condition pour que la réunion soit un sous-espace vectoriel
R86 Sous-espace vectoriel engendré par une famille finie
R87 Écriture de Vect et caractérisation de ses éléments
R91 Vect est le plus petit sous-espace contenant la famille
R103 Existence du plus petit sous-espace contenant une partie
R104 Vect A est l'ensemble des combinaisons linéaires de vecteurs
R106 Traduction avec l'existence de coefficients
R114 Sur-famille d'une famille génératrice
R117 Comparaison à une famille génératrice connue
R120 Opérations qui conservent une famille génératrice
R123 Famille liée : scalaires non tous nuls
R134 Famille d'un seul vecteur
R138 Famille liée de deux vecteurs
R140 Famille liée si et seulement si un vecteur est combinaison d
R141 Famille liée de trois vecteurs
R145 Sous-famille d'une famille libre, sur-famille d'une famille
R146 Une famille contenant le vecteur nul est liée
R148 Ajout d'un vecteur à une famille libre
R149 Famille de polynômes de degrés deux à deux distincts
R150 Unicité de la décomposition sur une famille libre
R154 Décomposition d'un vecteur dans une base
R156 Base si et seulement si tout vecteur s'écrit de façon unique
R157 Une famille libre est une base du sous-espace qu'elle engend
R162 Base de K_n[X] formée de polynômes de degrés 0, 1, …, n
R165 F+G est le plus petit sous-espace vectoriel contenant F et G
R166 Commutativité, F+{0}, F+E, F+F
R167 Somme de deux sous-espaces engendrés
R173 Caractérisations de la somme directe
R178 Caractérisations des sous-espaces supplémentaires
R231 Une famille de plus de n vecteurs de R^n est liée
R234 K[X] n'a pas de famille génératrice finie

## Erreurs des sources déjà repérées

ERREUR | R212 | - | L11 p.5 | somme sur i dans J des λ_j a_j | somme sur j dans J des λ_j a_j | indice de sommation différent
ERREUR | R194 | - | L11 p.24 | x ∈ F = a+F si et seulement si x-a ∈ F | x ∈ a+F si et seulement si x-a ∈ F | même lettre pour le sous-espace affine et sa direction
ERREUR | R199 | - | L11 p.24 | si a' ∈ F alors a'-a ∈ F | si a' ∈ a+F alors a'-a ∈ F | même lettre pour le sous-espace affine et sa direction
ERREUR | R203 | - | L11 p.29 | F∩G = a + F∩G | l'intersection des sous-espaces affines est a + (F∩G) | même lettre pour le sous-espace affine et sa direction

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R192 | Translation de vecteur a | définition | L11:l1151-1155 | V.A.1 | garder L11 |
| R193 | Composée et réciproque de translations | proposition + preuve | L11:l1157-1161,L11:l1163-1171 | V.A.1 | garder L11 |
| R194 | Ensemble a+F | définition | L11:l1176-1184,L11:l1186 | V.A.2 | garder L11 |
| R195 | a+F est un sous-espace vectoriel si et seulement si a appartient à F | lemme + preuve | L11:l1188-1192,L11:l1473-1481 | V.A.2 | garder L11 |
| R196 | Égalité de a+F et a'+F' | lemme + preuve | L11:l1194-1198,L11:l1483-1505 | V.A.2 | garder L11 |
| R197 | Sous-espace affine, direction | définition | L11:l1200-1206 | V.A.2 | garder L11 |
| R198 | Non vide, cas d'un singleton | remarque | L11:l1208-1212 | V.A.2 | garder L11 |
| R199 | Tout point du sous-espace affine peut servir de point de départ | proposition + preuve | L11:l1214-1218 | V.A.2 | garder L11 |
| R200 | Droite affine | définition | L11:l1220 | V.A.2 | garder L11 |
| R201 | Sous-espaces vectoriels parmi les sous-espaces affines | exemple | L11:l1224 | V.A.2 | à compléter : preuve du sens réciproque par R195 |
| R202 | Droite affine de R^3 donnée par un paramètre | exemple | L11:l1226 | V.A.2 | garder L11 |
| R203 | Intersection de deux sous-espaces affines | proposition + preuve | L11:l1231-1241,L11:l1507-1513 | V.A.3 | garder L11 |
| R204 | Trois positions d'une droite et d'un plan de l'espace | exemple | L11:l1243-1251,L11:l1245 | V.A.3 | garder L11 |
| R205 | Partie génératrice | définition | L11:l660-668,L11:l670-684,L11:l719-729,L11:l751-757,L11:l760-764 | V.B.1 | garder L11 |
| R206 | Partie libre, partie liée | définition | L11:l1023-1029,L11:l1033-1035 | V.B.2 | garder L11 |
| R207 | Famille liée dont l'ensemble des vecteurs est une partie libre | mise en garde | L11:l1037 | V.B.2 | garder L11 |
| R208 | Partie d'une partie libre, partie contenant une partie liée | propriété | L11:l1039-1043 | V.B.2 | à compléter : une justification courte par les familles |
| R209 | Montrer qu'une partie est libre, montrer qu'elle est liée | méthode | L11:l1031,L11:l1045 | V.B.2 | garder L11 |
| R210 | Support d'une famille de scalaires, famille presque nulle | définition | L11:l205-213,L11:l221 | V.C.1 | HP PT/PTSI |
| R211 | Exemples de familles presque nulles ou non | exemple | L11:l215,L11:l217,L11:l219 | V.C.1 | HP PT/PTSI |
| R212 | Combinaison linéaire d'une famille quelconque | définition | L11:l203,L11:l223-229,L11:l231-241 | V.C.1 | HP PT/PTSI |
| R213 | Un polynôme est combinaison linéaire des X^n | exemple | L11:l243-247 | V.C.1 | HP PT/PTSI |
| R214 | Sous-espace engendré par une famille quelconque | définition | L11:l609-613,L11:l615-627 | V.C.1 | HP PT/PTSI |
| R215 | Famille génératrice quelconque | propriété | L11:l731-735 | V.C.2 | HP PT/PTSI |
| R216 | (X^k) engendre K[X] | exemple | L11:l739 | V.C.2 | HP PT/PTSI |
| R217 | Fonctions indicatrices de singletons et sous-espace engendré | exemple | L11:l741-747 | V.C.2 | HP PT/PTSI |
| R218 | Famille libre quelconque | définition | L11:l986-992 | V.C.3 | HP PT/PTSI |
| R219 | Montrer qu'une famille indexée par N est libre | méthode | L11:l994 | V.C.3 | HP PT/PTSI |
| R220 | (X^k) est libre dans K[X] | exemple | L11:l996 | V.C.3 | HP PT/PTSI |
| R221 | Les fonctions indicatrices de singletons forment une famille libre | exemple | L11:l1000-1006 | V.C.3 | HP PT/PTSI |
| R222 | Unicité de la décomposition sur une famille libre quelconque | théorème + preuve | L11:l1010-1018,L11:l1020 | V.C.3 | HP PT/PTSI |
| R223 | Décomposition dans une base quelconque | théorème | L11:l1131-1143 | V.C.4 | HP PT/PTSI ; à compléter : preuve par R215 et R222 |
| R224 | Base canonique de K[X] | exemple | L11:l1145 | V.C.4 | HP PT/PTSI |

# Extraits des sources

## L11 p. 5, lignes 195-255
Terminologie On dit aussi que x est combinaison linéaire des vecteurs $x_{1},\ldots,x_{n}$. Remarque Si n=0 alors la famille est vide; toute combinaison linéaire de la famille vide est égale au vecteur nul.

Ex. 1. Dans le IR-espace vectoriel $\mathbb{R}^3$, le vecteur $x = (2, -3, -4)$ est une combinaison linéaire des vecteurs $x_1 = (1, 0, 1)$ et $x_2 = (0, 1, 2)$. En effet, on a $x = 2x_1 - 3x_2$.

Ex. 2. Dans $\mathbb{K}[X]$, un polynôme de degré au plus $n$ est une combinaison linéaire de la famille $(1, X, X^2, \ldots, X^n)$.

Ex. 3. Les fonctions ch et sh sont des combinaisons linéaires des fonctions $x \mapsto e^x$ et $x \mapsto e^{-x}$.

Plus généralement, si A est une famille quelconque d'éléments de E, éventuellement infinie, on peut définir la notion de combinaison linéaire d'éléments de A. Néanmoins, en algèbre linéaire, on ne considérera que des sommes finies. Ainsi, il est nécessaire de définir au préalable la notion de famille presque nulle.

Définition 3

Soit $(\lambda_i)_{i \in I}$ une famille de scalaires indexée par un ensemble $I$.

- On appelle support de la famille $(\lambda_i)_{i \in I}$ l'ensemble $\{j \in I : \lambda_j \neq 0\}$.

- La famille $(\lambda_i)_{i \in I}$ est presque nulle ou à support fini si son support est fini.

Notation On note $\mathbb{K}^{(I)}$ l'ensemble des familles presque nulles de $\mathbb{K}^I$.

Ex. 4. La suite des coefficients d'un polynôme de $\mathbb{K}[X]$ est une famille presque nulle, c'est donc un élément de $\mathbb{K}^{(\mathbb{N})}$.

Ex. 5. La suite $(1 + (-1)^n)_{n \in \mathbb{N}}$ n'est pas élément de $\mathbb{K}^{(\mathbb{N})}$ car son support est $2\mathbb{N}$.

Ex. 6. Une famille indexée par $\mathbb{N}$ est presque nulle si, et seulement si, elle est nulle à partir d'un certain rang, car les parties finies de $\mathbb{N}$ sont les parties majorées de $\mathbb{N}$.

Remarque Une famille indexée par un ensemble fini est évidemment à support fini.

Définition 4

Soit $\mathcal{A} = (a_i)_{i \in I}$ une famille d'éléments de $E$. On dit que $x \in E$ est une combinaison linéaire de la famille $\mathcal{A}$ s'il existe une famille presque nulle $(\lambda_i)_{i \in I} \in \mathbb{K}^{(I)}$ telle que:

$x = \sum_{i \in I} \lambda_i a_i = \sum_{i \in J} \lambda_j a_j$

où $J$ désigne le support de $(\lambda_i)_{i \in I}$ (ou n'importe quelle partie finie de $I$ contenant le support).

Remarques

- Dans cette définition, la somme $\sum_{i\in I}\lambda_i a_i$ est bien une somme finie puisque la fa-

$$
\left(\lambda_{i}\right)_{i \in I} \in \mathbb {K}^{(I)}
$$

famille $(\lambda_i)_{i\in I} \in \mathbb{K}^{(I)}$ est à support fini.

- On rappelle qu'une somme indexée par l'ensemble vide est égale au vecteur nul.

$$
\left(X^{n}\right)_{n \in \mathbb {N}}
$$

Ex. 7. Un polynôme est une combinaison linéaire de la famille $(X^n)_{n\in\mathbb{N}}$.

<!-- p. 6 -->
### II Sous-espaces vectoriels

Exo22.2

Exo22.3

## L11 p. 12, lignes 601-635
Définition 9 (Droite vectorielle)

Si $a$ est un vecteur non nul de $E$, alors le sous-espace vectoriel $\operatorname{Vect}\{a\}$ est appelé droite vectorielle engendrée par $a$.

Notation On note aussi $\mathbb{K}a$ la droite vectorielle engendrée par $a$.

<!-- p. 13 -->
### Sous-espace vectoriel engendré par une famille

### Définition 10

Étant donné une famille $\mathcal{A} = (a_i)_{i \in I}$ de vecteurs de $E$, on appelle sous-espace vectoriel engendré par $\mathcal{A}$ le sous-espace vectoriel engendré par la partie $A = \{a_i \mid i \in I\}$. On le note $\operatorname{Vect} \mathcal{A}$.

On déduit immédiatement de la proposition 12 le corollaire suivant.

Çorollaire 13 (Description du sous-espace engendré par une famille)

Si $\mathcal{A}=(a_{i})_{i\in I}$ est une famille de vecteurs de E, alors le sous-espace vectoriel Vect A est l'ensemble des combinaisons linéaires de la famille A :

$$
\operatorname{Vect} \mathcal {A} = \left\{\sum_{i \in I} \lambda_{i} a_{i} \mid (\lambda_{i})_{i \in I} \in \mathbb {K}^{(I)} \right\}.
$$

### Remarques

- Les sommes qui apparaissent dans cette dernière description sont bien finies puisqu'il s'agit de familles de scalaires presque nulles.

- Ainsi, dans le cas particulier d'une famille finie $(x_{1},\ldots ,x_{n})\in E^{n}$, on a :

$$
\operatorname{Vect} \left(x_{1}, \dots , x_{n}\right) = \left\{\sum_{i = 1}^{n} \lambda_{i} x_{i} \mid \left(\lambda_{1}, \dots , \lambda_{n}\right) \in \mathbb {K}^{n} \right\}.
$$

Ex. 29. Le sous-espace vectoriel de $\mathbb{K}[X]$ engendré par $(1, X, \ldots, X^n)$ est $\mathbb{K}_n[X]$, puisque :

## L11 p. 13, lignes 652-692
il est immédiat que $F = \text{Vect}(u, v)$ où $u = (1, 2, 3)$ et $v = (-2, 1, -2)$. En particulier, F est un sous-espace vectoriel de $IR^{3}$.

<!-- p. 14 -->
### III Familles de vecteurs

### 1 Parties et familles génératrices

Définition 11

- On dit que $A$ est une partie génératrice de $E$ si $A$ est une partie de $E$ telle que $E = \operatorname{Vect}(A)$.

- On dit que $\mathcal{G}$ est une famille génératrice de $E$ si $\mathcal{G}$ est une famille d'éléments de $E$ telle que $E = \operatorname{Vect}(\mathcal{G})$.

Terminologie Lorsqu'une partie ou une famille est génératrice de E, on dit aussi qu'elle engendre l'espace vectoriel E.

### Parties et familles génératrices finies

Soit $n \in \mathbb{N}^*$. D'après le paragraphe précédent, nous pouvons énoncer les résultats suivants.

- Une partie $A = \{g_1, \ldots, g_n\}$ de $E$ est génératrice de $E$ si, et seulement si :

$$
\forall x \in E \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n} \quad x = \sum_{i = 1}^{n} \lambda_{i} g_{i}.
$$

- Une famille $\mathcal{G} = (g_1, \ldots, g_n)$ de vecteurs de $E$ est une famille génératrice de $E$ si, et seulement si :

$$
\forall x \in E \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {K}^{n} \quad x = \sum_{i = 1}^{n} \lambda_{i} g_{i}.
$$

Remarque Le caractère générateur d'une famille finie de vecteurs ne dépend pas de l'ordre dans lequel sont donnés les vecteurs de cette famille.

Ex. 31. Soit $n \in \mathbb{N}^{*}$. Dans l'espace vectoriel $\mathbb{K}^{n}$, la famille $(e_{i})_{1 \leqslant i \leqslant n}$ définie par :

$$

## L11 p. 14, lignes 711-772
<!-- p. 15 -->
Attention Par définition, une famille $\mathcal{G}$ génératrice de $E$ est une famille de vecteurs de $E$. Même si tout vecteur de $E$ est combinaison linéaire de la famille $\mathcal{G}$, on n'oubliera pas de s'assurer que les vecteurs de $\mathcal{G}$ appartiennent à bien à $E$ avant de conclure que $\mathcal{G}$ est génératrice de $E$.

Ex. 35. L'ensemble $E = \{(x, y) \in \mathbb{K}^2 : x = y\}$ est un $\mathbb{K}$ -espace vectoriel en tant que sous-espace vectoriel de $\mathbb{K}^2$. Si l'on pose $e_1 = (1, 0)$ et $e_2 = (0, 1)$, il est clair que tout vecteur de $E$ est combinaison linéaire de la famille $(e_1, e_2)$ car tout vecteur de $\mathbb{K}^2$ l'est. Néanmoins, $(e_1, e_2)$ n'est pas une famille génératrice de $E$ car $e_1 \notin E$ (et $e_2 \notin E$ ).

### Familles et parties génératrices quelconques

On généralise ce qui précède dans le cas des familles et parties quelconques.

- Une partie non vide $A$ de l'espace vectoriel $E$ est une partie génératrice de $E$ si, et seulement si :

$$
\forall x \in E \quad \exists n \in \mathbb {N}^{*} \quad \exists (g_{i})_{i \in [ [ 1, n ] ]} \in A^{n} \quad \exists (\lambda_{i})_{i \in [ [ 1, n ] ]} \in \mathbb {K}^{n} \quad x = \sum_{i = 1}^{n} \lambda_{i} g_{i}.
$$

Contrairement au cas fini, ici le « n » dépend de x.

- Dans le cas d'une famille quelconque, on utilise la notion de famille à support fini. Ainsi, une famille $\mathcal{G} = (g_i)_{i \in I}$ de vecteurs de $E$ est une famille génératrice de $E$ si, et seulement si :

$$
\forall x \in E \quad \exists (\lambda_{i})_{i \in I} \in \mathbb {K}^{(I)} \quad x = \sum_{i \in I} \lambda_{i} g_{i}.
$$

Ex. 36. La famille $(X^{k})_{k\in \mathbb{N}}$ est génératrice de $\mathbb{IK}[X]$ puisque tout polynôme est combinaison linéaire (finie) de monômes de la forme $X^k$ avec $k\in \mathbb{IN}$.

Ex. 37. Le sous-espace vectoriel de $\mathbb{R}^{\mathbb{R}}$ engendré par l'ensemble $\{\mathbb{1}_{\{a\}} \mid a \in \mathbb{R}\}$, des fonctions indicatrices de chaque singleton de $\mathbb{R}$, est l'ensemble des $f \in \mathbb{R}^{\mathbb{R}}$ vérifiant :

$$
\exists n \in \mathbb {N}^{*} \quad \exists (a_{1}, \dots , a_{n}) \in \mathbb {R}^{n} \quad \exists (\lambda_{1}, \dots , \lambda_{n}) \in \mathbb {R}^{n} \quad f = \sum_{k = 1}^{n} \lambda_{k} \mathbb {1}_{\{a_{k} \}}.
$$

Il ne s'agit donc pas de l'espace vectoriel $IR^{R}$, mais du sous-espace vectoriel des fonctions nulles sauf en un nombre fini de points.

### 2 Propriétés des familles génératrices

Proposition 14

- Soit $A$ et $B$ deux parties de $E$. Si $A$ est une partie génératrice de $E$ et si $A \subset B$, alors $B$ est une partie génératrice de $E$.

- Soit $\mathcal{G}$ et $\mathcal{G}'$ deux familles de vecteurs de $E$. Si $\mathcal{G}$ est génératrice de $E$ et si $\mathcal{G}$ est une sous-famille de $\mathcal{G}'$, alors $\mathcal{G}'$ engendre aussi $E$.

<!-- p. 16 -->
### Démonstration.

- On a $A \subset B \subset \operatorname{Vect} B$. Étant donné que $\operatorname{Vect} B$ est un sous-espace vectoriel de $E$ et que $\operatorname{Vect} A$ est le plus petit sous-espace vectoriel de $E$ contenant $A$, on en déduit que l'on a $E = \operatorname{Vect} A \subset \operatorname{Vect} B$. Ainsi $B$ est une partie génératrice de $E$.

- Conséquence du premier point puisque si l'on note $A$ (respectivement $B$ ) l'ensemble des vecteurs de la famille $\mathcal{G}$ (respectivement $\mathcal{G}'$ ), alors $\operatorname{Vect} \mathcal{G} = \operatorname{Vect} A$ et $\operatorname{Vect} \mathcal{G}' = \operatorname{Vect} B$.

Ex. 38. Comme la famille $(1, X, X^{2})$ est une famille génératrice de l'espace vectoriel $\mathbb{IK}_{2}[X]$, la sur-famille $(1, X, X^{2}, X^{2} - 3X + 1)$ est aussi une famille génératrice de $\mathbb{IK}_{2}[X]$.

Ex. 39. Dans le IR-espace vectoriel C, la partie $\{1,i,1+i\}$ est génératrice de C puisqu'elle contient $\{1,i\}$ qui est déjà génératrice.

## L11 p. 20, lignes 978-1053
Pour tout $(\lambda_i)_{i\in [\![ 1,n]\! ]}\in \mathbb{K}^n$ et tout $(\mu_i)_{i\in [\![ 1,n]\! ]}\in \mathbb{K}^n$, on a:

$$
\Big (\sum_{i = 1}^{n} \lambda_{i} x_{i} = \sum_{i = 1}^{n} \mu_{i} x_{i} \Big) \Longrightarrow \big (\forall i \in [ [ 1, n ] ] \quad \lambda_{i} = \mu_{i} \big).
$$

Démonstration. Si $\left(\sum_{i=1}^{n}\lambda_{i}x_{i}=\sum_{i=1}^{n}\mu_{i}x_{i}\right)$ alors $\sum_{i=1}^{n}\left(\lambda_{i}-\mu_{i}\right)x_{i}=0$, ce qui, par liberté de la famille $(x_{1},\ldots,x_{n})$, implique $\forall i\in[[1,n]]\quad\lambda_{i}=\mu_{i}$.

### Familles libres quelconques

Définition 14

Une famille d'éléments de E est dite libre si toutes ses sous-familles finies sont libres. Elle est dite liée dans le cas contraire, c'est-à-dire si elle possède une sous-famille finie liée.

Remarque Il est immédiat de vérifier que la proposition 17 de la page précédente se généralise aux familles quelconques.

Point méthode Pour montrer qu'une famille $(x_{i})_{i\in\mathbb{N}}$ indexée par IN est libre, il suffit de vérifier que toutes les familles de la forme $(x_{i})_{i\in[0,n]}$ sont libres car toute partie finie de IN est contenue dans une partie de la forme $[0,n]$ avec $n\in IN$.

Ex. 52. La famille $(X^{k})_{k\in \mathbb{N}}$ est une famille libre de $\mathbb{IK}[X]$ puisque, pour tout $n\geqslant 0$, la famille finie $(X^{k})_{k\in [[0,n]]}$ est libre, comme on l'a déjà montré précédemment.

Ex. 53. La famille des fonctions indicatrices $(\mathbb{1}_{\{a\}})_{a\in \mathbb{R}}$ est libre. En effet, étant donné $n\in \mathbb{N}^*$ et $a_1,\ldots ,a_n$ des réels distincts, si $(\lambda_1,\dots ,\lambda_n)\in \mathbb{R}^n$ vérifie $\sum_{i = 1}^{n}\lambda_i\mathbb{1}_{\{a_i\}} = 0$, alors on a :

$$
\forall j \in [ [ 1, n ] ] \quad \lambda_{j} = \sum_{i = 1}^{n} \lambda_{i} \mathbb {1}_{\{a_{i} \}} (a_{j}) = 0
$$

donc $(\mathbb{1}_{\{a_{1}\}}, \ldots, \mathbb{1}_{\{a_{n}\}})$ est libre.

Dans le cas d'une famille quelconque, on peut énoncer le théorème d'unicité de décomposition à l'aide de familles à support fini.

Théorème 21

Étant donné une famille libre $(x_{i})_{i\in I}$ de vecteurs de E et deux familles de scalaires presque nulles $(\lambda_{i})_{i\in I}$ et $(\mu_{i})_{i\in I}$, on a :

$$
\left(\sum_{i \in I} \lambda_{i} x_{i} = \sum_{i \in I} \mu_{i} x_{i}\right) \Longrightarrow (\forall i \in I \quad \lambda_{i} = \mu_{i}) .
$$

Démonstration. Conséquence immédiate du théorème 20 puisque toutes les sommes intervenant dans cette propriété sont en fait finies.

<!-- p. 21 -->
### Parties libres

### Définition 15

Une partie A non vide de E est libre si la famille $(a)_{a\in A}$ est libre. Dans le cas contraire, elle est liée.

Remarque Comme la famille vide est libre, l'ensemble vide ∅ est une partie libre de E.

Point méthode Pour montrer qu'une partie A est libre, il suffit de vérifier que, pour tout $n \in IN^{*}$ et pour toute partie $\{a_{1}, \ldots, a_{n}\}$ de A à n éléments (donc deux à deux distincts), la famille $(a_{1}, \ldots, a_{n})$ est libre.

### Remarques

- Lorsque $A$ est une partie finie non vide de $E$, on peut noter $a_1, \ldots, a_n$ ses éléments (supposés distincts deux à deux). La partie $A$ est alors libre si, et seulement si, la famille $(a_1, \ldots, a_n)$ est libre.

- En revanche, si $a_{1},\ldots,a_{n}$ sont des éléments quelconques de $E$, il se peut que la famille $(a_{1},\ldots,a_{n})$ soit liée tandis que la partie $\{a_{1},\ldots,a_{n}\}$ est libre. Par exemple, si $a$ est un vecteur non nul de $E$, alors la famille $(a,a)$ est liée alors que $\{a,a\}=\{a\}$ est libre.

Propriétés Les propriétés des familles libres se traduisent naturellement en termes de parties libres. En particulier :

- toute partie d'une partie libre de $E$ est une partie libre;

- toute partie de $E$ contenant une partie liée est liée.

Point méthode Pour montrer qu'une partie A est liée, il suffit de montrer qu'il existe un entier $n \in N^{*}$ et des éléments $a_{1}, \ldots, a_{n}$ de A deux à deux distincts tels que la famille $(a_{1}, \ldots, a_{n})$ soit liée.

### 4 Bases

### Définition

Soit $\mathcal{B} = (e_i)_{i\in I}$ une famille d'éléments de $E$. On a vu que :

- tout élément du sous-espace vectoriel $\operatorname{Vect}(\mathcal{B})$ s'écrit sous la forme d'une combinaison linéaire des $e_i$ ;

## L11 p. 23, lignes 1123-1259
$$

On en déduit que $P = \tilde{P}$ et par conséquent $P$ est une combinaison linéaire de $(L_1, \ldots, L_n)$. De plus, pour tout $k \in [1, n]$, on a $\deg(L_k) = n - 1$ donc $L_k \in \mathbb{IK}_{n-1}[X]$. On en déduit que la famille $(L_1, \ldots, L_n)$ est génératrice de $\mathbb{IK}_{n-1}[X]$.

Finalement, on a montré que $(L_1, \ldots, L_n)$ est une base de $\mathbb{IK}_{n-1}[X]$ et la famille des coordonnées dans cette base d'un polynôme $P$ de $\mathbb{IK}_{n-1}[X]$ est $(P(x_1), \ldots, P(x_n))$.

### Décomposition dans une base quelconque

Dans le cas d'une famille quelconque, on peut énoncer le théorème de décomposition (analogue au théorème 22 de la page ci-contre) à l'aide de familles à support fini.

Théorème 23 (Décomposition dans une base quelconque)

Si $(e_i)_{i\in I}$ est une base de $E$, alors, pour tout vecteur $x\in E$, il existe une unique famille presque nulle $(\lambda_i)_{i\in I}\in \mathbb{K}^{(I)}$ telle que :

$$
x = \sum_{i \in I} \lambda_{i} e_{i}.
$$

Terminologie La famille à support fini $(\lambda_{i})_{i\in I}$ ci-dessus est aussi appelée famille des coordonnées (ou composantes) de x dans la base $(e_{i})_{i\in I}$.

Ex. 59. La famille $(X^{k})_{k\in \mathbb{N}}$ est une base de $\mathbb{IK}[X]$, appelée base canonique de $\mathbb{IK}[X]$. Les coefficients d'un polynôme $P\in \mathbb{IK}[X]$ sont les coordonnées de ce polynôme dans la base canonique de $\mathbb{IK}[X]$.

### IV Sous-espaces affines

### 1 Translation

Définition 18

Si $a$ est un élément d'un espace vectoriel $E$, l'application de $E$ dans $E$ définie par $x \mapsto a + x$ est appelée translation de vecteur $a$. On la note $t_a$.

Proposition 24

- Pour tout $a \in E$ et $b \in E$, on a $t_a \circ t_b = t_{a+b} = t_b \circ t_a$.

- Pour tout $a \in E$, la translation $t_a$ est bijective et $t_a^{-1} = t_{-a}$.

Démonstration.

- On constate que, pour $x \in E$, on a $(t_a \circ t_b)(x) = a + (b + x)$, $t_{a+b}(x) = (a + b) + x$ et $(t_b \circ t_a)(x) = b + (a + x)$. On conclut par associativité et commutativité de la loi +.

- La translation $t_a$ est bijective et admet pour réciproque la translation $t_{-a}$, puisque :

$$
t_{a} \circ t_{-a} = t_{-a} \circ t_{a} = t_{0} = \operatorname{Id}_{E}.
$$

<!-- p. 24 -->
### 2 Sous-espace affine

Notation Pour $a \in E$, et pour $F$ sous-espace vectoriel de $E$, on note:

$$
a + F = \{a + f \mid f \in F \} = t_{a} (F).
$$

Remarque Pour $x \in E$, on a $x \in F = a + F$ si, et seulement si, $x - a \in F$.

![Figure](figures/ev-p24-1.jpg)

### Lemme 25

Soit $a \in E$ et $F$ un sous-espace vectoriel de $E$. L'ensemble $a + F$ est un sous-espace vectoriel de $E$ si, et seulement si, $a \in F$ ; dans ce cas on a $a + F = F$.

Démonstration page 859.

### Lemme 26

Soit $a \in E$ et $a' \in E$ ainsi que $F$ et $F'$ deux sous-espaces vectoriels de $E$. Alors, on a $a + F = a' + F'$ si, et seulement si, $F = F'$ et $a' - a \in F$.

Démonstration page 859.

### Définition 19

On dit qu'une partie $\mathcal{F}$ de $E$ est un sous-espace affine de $E$ s'il existe un vecteur $a \in E$ et un sous-espace vectoriel $F$ de $E$ tels que $\mathcal{F} = a + F$.

Exo 22.13

Terminologie Une telle partie $\mathcal{F}$ est alors appelée sous-espace affine de $E$ passant par $a$ et dirigé par $F$. D'après le lemme précédent, le sous-espace vectoriel $F$ est unique; il est appelé la direction du sous-espace affine $\mathcal{F}$.

### Remarques

- Un sous-espace affine $\mathcal{F} = a + F$ est non vide puisqu'il contient le vecteur $a$.

- Un singleton est un sous-espace affine dont la direction est le sous-espace trivial $\{0\}$.

Proposition 27

Si $\mathcal{F}$ est le sous-espace affine de $E$ passant par $a \in E$ et dirigé par un sous-espace vectoriel $F$ de $E$, alors pour tout $a' \in \mathcal{F}$, on a $\mathcal{F} = a' + F$.

Démonstration. Conséquence du lemme précédent puisque si $a' \in F$ alors $a' - a \in F$. ☐

Droite affine Lorsque la direction $F$ de $\mathcal{F}$ est une droite vectorielle, c'est-à-dire lorsqu'il existe un vecteur $u$ non nul tel que $F = \operatorname{Vect}\{u\}$, le sous-espace affine $\mathcal{F}$ est appelé droite affine.

Ex. 60. Tout sous-espace vectoriel F de E est un sous-espace affine de E, et il est sa propre direction, comme le prouve l'égalité $F = 0 + F$. Inversement, un sous-espace affine F est un sous-espace vectoriel si, et seulement si, $0 \in F$.

Ex. 61. L'ensemble $\mathcal{F} = \left\{(1 + t, -4 - 2t, 3t) \mid t \in \mathbb{R}\right\}$ est un sous-espace affine de $\mathbb{R}^3$ : c'est le sous-espace affine passant par le point $(1, -4, 0)$ et dirigé par la droite vectorielle $\operatorname{Vect}\left((1, -2, 3)\right)$. Ici, $\mathcal{F}$ est donc une droite affine.

<!-- p. 25 -->
### 3 Intersection de deux sous-espaces affines

Proposition 28

Soit $\mathcal{F}$ et $\mathcal{G}$ deux sous-espaces affines de $E$, de directions respectives $F$ et $G$. Alors :

- soit $\mathcal{F} \cap \mathcal{G}$ est vide;

- soit $\mathcal{F} \cap \mathcal{G}$ est un sous-espace affine de direction $F \cap G$.

-Démonstration page 859.

### Interprétation graphique dans l'espace IR $^{3}$

![Figure](figures/ev-p25-2.jpg)

- Dans le premier cas, $\mathcal{F} \cap \mathcal{G}$ est vide.

- Dans le deuxième, on a $\mathcal{F} \subset \mathcal{G}$. L'intersection est le sous-espace affine $\mathcal{F}$, qui est dirigé par une droite vectorielle. C'est donc une droite affine.

- Dans le troisième cas, $\mathcal{F} \cap \mathcal{G}$ est réduit à un point. Le sous-espace affine $\mathcal{F} \cap \mathcal{G}$ est donc dirigé par le sous-espace vectoriel $\{0\}$.

<!-- p. 26 -->
### Démonstrations

### Proposition 3

- Muni de l'addition, l'ensemble $E_1 \times \cdots \times E_n$ est un groupe commutatif en tant que groupe produit (cf. page 683).

## L11 p. 29, lignes 1465-1513
\* Par suite, α est non nul et l'on peut alors écrire :

$$
x = -\sum_{i = 1}^{n} \frac {\lambda_{i}}{\alpha} x_{i},
$$

ce qui prouve $x \in \text{Vect}(x_{1}, \ldots, x_{n})$.

Lemme 25 Supposons que $a + F$ soit un sous-espace vectoriel. Alors il contient 0 et il existe alors $f \in F$ tel que $a + f = 0$ donc $a = -f$ ; on en déduit $a \in F$.

Réciproquement, supposons $a \in F$. Alors :

- tout $a + f$ avec $f \in F$ est élément de $F$ puisque $F$ est un sous-espace vectoriel;

- si $f \in F$, alors l'écriture $f = a + (f - a)$ montre que $f \in a + F$.

On en déduit que $a + F = F$, ce qui prouve la réciproque ainsi que la dernière affirmation.

### Lemme 26

- Supposons $a + F = a' + F'$.

\* Comme $a' \in a' + F' = a + F$, on a $a' \in a + F$ et donc $a' - a \in F$. Par symétrie, on a aussi $a - a' \in F'$.

\* Montrons que $F' \subset F$. Soit $x' \in F'$. On a alors $a' + x' \in a' + F'$ et donc $a' + x' \in a + F$. Par suite, il existe $x \in F$ tel que $a' + x' = a + x$ et donc $x' = a - a' + x$. Comme $a - a'$ et $x$ sont éléments du sous-espace vectoriel $F$, on en déduit $x' \in F$.

$$
F \subset F^{\prime}
$$

$$
F = F^{\prime}
$$

Par symétrie, on obtient $F \subset F'$, ce qui entraîne $F = F'$.

- Réciproquement, supposons $F = F'$ et $a' - a \in F$. On a alors $a' - a \in F'$.

\* Montrons $a + F \subset a' + F'$. Soit $x \in a + F$. Il existe alors $y \in F$ tel que $x = a + y$ et donc $x = a' + (a - a' + y)$. Comme $a' - a$ et $y$ sont deux éléments du sous-espace vectoriel $F = F'$, on en déduit $a - a' + y \in F'$ et donc $x \in a' + F'$.

\* Par symétrie, on obtient $a' + F' \subset a + F$, ce qui entraîne $a' + F' = a + F$.

Proposition 28 Supposons $\mathcal{F} \cap \mathcal{G} \neq \emptyset$ ; soit donc $a \in \mathcal{F} \cap \mathcal{G}$. Pour tout $x$ de $E$, on a :

$$
x \in \mathcal {F} \Leftrightarrow x - a \in F \quad \text { et } \quad x \in \mathcal {G} \Leftrightarrow x - a \in G.
$$

Ainsi, $x \in F \cap G \Leftrightarrow x - a \in F \cap G$. On en déduit que $F \cap G = a + F \cap G$.
