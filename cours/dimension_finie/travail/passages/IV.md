# Dossier de la partie IV

## Plan

I. Dimension d'un espace vectoriel
II. Sous-espaces vectoriels en dimension finie
III. Applications linéaires en dimension finie
IV. Formes linéaires et hyperplans en dimension finie
  A. Formes linéaires et bases
    1. Formes linéaires coordonnées
    2. Expression d'une forme linéaire dans une base
  B. Hyperplans
    1. Dimension d'un hyperplan
    2. Équations d'un hyperplan
  C. Intersections d'hyperplans
    1. Dimension minimale d'une intersection
    2. Sous-espace vectoriel défini par des équations
  D. Dualité
    1. Dual et bidual
    2. Base antéduale
    3. Anté-orthogonal
    4. Dimension exacte d'une intersection d'hyperplans

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires | $\mathbb{K}$ | $K$, $\mathbf{K}$, $IK$ |
| global | espace vectoriel étudié | $E$ | |
| global | vecteur nul de E | $0_E$ | $0$ |
| global | dimension de E | $n$ | |
| global | dimension | $\dim E$ | $\dim_{\mathbb{K}} E$ seulement si le corps est ambigu |
| global | nombre d'éléments d'une famille | $\operatorname{Card}\mathcal{F}$ | card |
| global | base de E | $\mathcal{B}=(e_1,\ldots,e_n)$ | $\mathfrak{B}$, $(\epsilon_i)$, $(v_i)$, $\{v_1,\ldots,v_n\}$ |
| global | famille de vecteurs | $\mathcal{F}$ | $\mathfrak{F}$, $\{v_1,\ldots,v_p\}$ |
| global | famille génératrice | $\mathcal{G}$ | |
| global | sous-espace engendré | $\operatorname{Vect}(u_1,\ldots,u_p)$ | $\operatorname{Vect}\{u\}$, $\mathbb{K}u$ |
| global | intervalle d'entiers | $[\![1,n]\!]$ | $[1,n]$, $[[1,n]]$ |
| global | rang | $\operatorname{rg}$ | Rg |
| global | application linéaire | $f$ | $u$ |
| global | espace des applications linéaires de E dans F | $\mathcal{L}(E,F)$ | $\mathscr{L}(E,F)$ |
| global | identité de E | $\operatorname{Id}_E$ | $\mathrm{id}_E$ |
| global | base canonique de $\mathcal{M}_{n,p}(\mathbb{K})$ | $(E_{i,j})$ | $(M_1,M_2,M_3,M_4)$ |
| IV | sous-espace vectoriel de E | $F$ | |
| IV | hyperplan | $H$ | |
| IV | nombre d'hyperplans | $m$ | $p$ |
| IV | formes linéaires | $\varphi$, $\psi$ | $f$, $a$ |
| IV | formes linéaires coordonnées, base duale | $(e_1^*,\ldots,e_n^*)$ | $e_i^\star$ |
| IV | dual | $E^*$ | $E^\star$ |
| IV | bidual | $E^{**}$ | |
| IV | évaluation en x | $\mathrm{ev}_x$ | |
| IV | anté-orthogonal de A | $A^{\circ}$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | Le chapitre vient après Espaces vectoriels et Applications linéaires, avant Matrices d'applications linéaires. Familles libres, génératrices, bases, coordonnées, sommes, noyau, image, isomorphismes, application linéaire définie par l'image d'une base et lien entre l'image d'une base et l'injectivité ou la surjectivité sont supposés connus : les utiliser sans les redémontrer. |
| D2 | toutes | - | Ne pas utiliser la matrice d'une application linéaire, l'application canoniquement associée à une matrice, ni le rang d'une matrice : ils viennent au chapitre suivant. Le pivot de Gauss, les systèmes et l'inverse d'une matrice sont connus. |
| D12 | IV | R196 | Indices de 0 à n partout : λ_0,...,λ_n et i, j dans [[0,n]]. |
| D17 | IV | R197,R198 | L'anté-orthogonal est traité avant la dimension exacte d'une intersection d'hyperplans, qui l'utilise. |
| D18 | IV | R187,R191,R198,R188 | Une seule lettre m pour le nombre d'hyperplans ou de formes linéaires (p dans L2), n = dim E. |
| D21 | IV | R184 | Énoncé par les équations (L6) et par les formes linéaires (L2) dans la même proposition ; la seconde preuve n'utilise pas la dimension finie. |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L6:l23-1280 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $E$ est un $\mathbb{K}$-espace vectoriel, $n,p\in\mathbb{N}$ |
| L6:l832-966,L6:l1235-1280 | $E$ est de dimension $n\in\mathbb{N}^*$ et $\mathcal{B}=(e_1,\ldots,e_n)$ est une base de $E$ |
| L10:l539-1040 | les espaces vectoriels ne sont pas réduits à $\{0\}$ ; $E$ admet une famille génératrice finie |
| L2:l408-430,L2:l485-495 | $E$ est de dimension finie $n\geq 1$ |
| L2:l441-483 | $E$ est de dimension finie $n$ et $E^{*}=\mathcal{L}(E,\mathbb{K})$ |

## Énoncés des autres parties (pour les renvois)

R11 Compléter une sous-famille libre d'une famille génératrice f
R12 Théorème de la base incomplète
R13 Théorème de la base extraite
R14 Existence d'une base en dimension finie
R15 Compléter une famille libre par des vecteurs d'une famille g
R19 Dans un espace engendré par n vecteurs, n+1 vecteurs sont li
R21 Card L inférieur ou égal à Card G pour L libre et G génératr
R22 Dans R^n, plus de n vecteurs forment une famille liée
R23 En dimension finie, toute famille libre et toute base sont f
R24 Théorème de la dimension et définition de la dimension
R39 Caractérisation de la dimension infinie par une suite libre
R40 Cardinal d'une famille libre, d'une famille génératrice en d
R47 Caractérisation des bases en dimension n
R65 Dimension d'un sous-espace vectoriel et cas d'égalité
R75 Le rang est au plus le nombre de vecteurs, cas d'égalité
R76 Le rang est au plus min(nombre de vecteurs, dim E)
R77 Minorer le rang par une sous-famille libre
R78 Rang d'une famille libre, d'une famille génératrice
R79 Opérations qui ne changent pas le rang d'une famille
R81 Dimension de E x F
R83 Dimension de E_1 x ... x E_p
R85 Dimension de E^p
R87 Base fractionnée, bases concaténées, base adaptée à une somm
R89 Une famille libre coupée en deux donne deux sous-espaces en
R90 Dimension d'une somme directe
R91 Dimension d'une somme directe de n sous-espaces
R92 Existence d'un supplémentaire
R94 Dimensions de deux sous-espaces supplémentaires
R100 Formule de Grassmann (théorème des quatre dimensions)
R103 dim(F+G) au plus dim F + dim G, cas d'égalité
R106 Caractérisation dimensionnelle des supplémentaires
R107 Supplémentaires si et seulement si la réunion des bases est
R110 Espaces isomorphes et dimension
R113 Isomorphisme de K^n sur E associé à une base, coordonnées
R114 Tout espace de dimension n est isomorphe à K^n
R120 Dimension et base de L(E,F)
R121 Im f engendrée par l'image d'une famille génératrice
R124 rg f au plus min(dim E, dim F), cas d'égalité
R127 Majoration du rang d'une composée
R128 Invariance du rang par composition par un isomorphisme
R130 Forme géométrique du théorème du rang
R132 Théorème du rang
R144 Injective, surjective, bijective entre espaces de même dimen
R146 Endomorphisme injectif, surjectif, bijectif en dimension fin
R157 Endomorphisme inversible à gauche ou à droite en dimension f
R160 g o f = 0 si et seulement si Im f est inclus dans Ker g
R162 Si f et g commutent, Im g et Ker g sont stables par f
R163 Noyaux itérés et indice d'un endomorphisme
R165 Images itérées
R167 Décomposition de Fitting
R168 Noyau, image et indice d'un endomorphisme nilpotent

## Erreurs des sources déjà repérées

ERREUR | R196 | - | L2 p.23 | λ_1,...,λ_n et i,j ∈ [[1,n]] | λ_0,...,λ_n et i,j ∈ [[0,n]] | la famille a n+1 formes

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R171 | Formes linéaires coordonnées dans une base | définition | L6:l836-842 | IV.A.1 | garder L6 |
| R172 | Les formes coordonnées forment une base de L(E,K) | proposition + preuve | L6:l826,l844,L6:l846-850 | IV.A.1 | garder L6 |
| R173 | Expression d'une forme linéaire dans une base | propriété | L6:l852-858 | IV.A.2 | garder L6 |
| R174 | L'expression d'une forme linéaire dépend de la base | mise en garde | L6:l860 | IV.A.2 | garder L6 |
| R175 | Expression de x1+x2 dans la base ((1,1),(1,-1)) | exemple | L6:l862-870 | IV.A.2 | garder L6 |
| R176 | H hyperplan de E si et seulement si dim H = dim E - 1 | proposition + preuve | L6:l494,L6:l828,l872-876,L6:l1235-1237,L10:l930 | IV.B.1 | mixte |
| R177 | Hyperplans en dimension 2 et en dimension 3 | exemple | L6:l879,L6:l883 | IV.B.1 | garder L6 |
| R178 | K_n[X] hyperplan de K_{n+1}[X], K^n x {0} hyperplan de K^{n+1} | exemple | L2:l392 | IV.B.1 | garder L2 |
| R179 | Dimension de deux noyaux de formes linéaires non nulles | exemple | L2:l394-398 | IV.B.1 | garder L2 |
| R180 | Caractérisation d'un hyperplan par une équation dans une base | corollaire + preuve | L6:l887-897,L6:l899 | IV.B.2 | garder L6 |
| R181 | Équation d'un hyperplan dans une base | définition | L6:l901-903 | IV.B.2 | garder L6 |
| R182 | Équation d'une droite vectorielle en dimension 2 | exemple | L6:l905 | IV.B.2 | garder L6 |
| R183 | Équation d'un plan vectoriel en dimension 3 | exemple | L6:l909 | IV.B.2 | garder L6 |
| R184 | Hyperplans égaux si et seulement si équations proportionnelles | proposition + preuve | L6:l913-927,L6:l929,L6:l1240-1252,L2:l400 | IV.B.2 | mixte |
| R185 | Formes linéaires de même noyau proportionnelles, preuve directe | preuve | L2:l404-406 | IV.B.2 | autre preuve de R184 |
| R186 | Un hyperplan n'a qu'une seule vraie équation | remarque | L2:l402 | IV.B.2 | garder L2 |
| R187 | L'intersection de m hyperplans est de dimension au moins n-m | proposition + preuve | L6:l932-946,L6:l1254-1268,L2:l408-410,L2:l420-422 | IV.C.1 | mixte |
| R188 | Intersection de noyaux de formes linéaires, éventuellement nulles | exemple | L6:l948-954 | IV.C.1 | garder L6 |
| R189 | Dimension de l'espace des solutions d'un système homogène | remarque | L6:l958 | IV.C.1 | garder L6 |
| R190 | Équations redondantes d'un système linéaire | remarque | L2:l414-418 | IV.C.1 | garder L2 |
| R191 | Tout sous-espace de dimension n-m est l'intersection de m hyperplans | proposition + preuve | L6:l960-966,L6:l1270-1280,L2:l412,L2:l424-430 | IV.C.2 | mixte |
| R192 | Dual et bidual d'un espace vectoriel | définition | L2:l441 | IV.D.1 | garder L2 |
| R193 | Objet de la dualité | remarque | L2:l449 | IV.D.1 | garder L2 |
| R194 | Isomorphisme de E sur son bidual | théorème + preuve | L2:l443,L2:l451-461 | IV.D.1 | garder L2 |
| R195 | Base antéduale : existence et unicité | théorème + preuve | L2:l445,L2:l463-469 | IV.D.2 | garder L2 |
| R196 | Formes P donne P(x_i) et polynômes de Lagrange | exemple | L2:l497,L2:l499-501 | IV.D.2 | à compléter : corriger les indices, voir D12 |
| R197 | Anté-orthogonal et sa dimension | théorème + preuve | L2:l447,L2:l471-483 | IV.D.3 | garder L2 |
| R198 | Dimension exacte d'une intersection d'hyperplans par le rang | théorème + preuve | L2:l432-434,L2:l485-495 | IV.D.4 | garder L2 |
| R199 | Redondance des équations et rang dans le dual | remarque | L2:l436,L2:l439 | IV.D.4 | garder L2 |

# Extraits des sources

## L2 p. 16, lignes 384-501
Démonstration Pour tout $k \in \mathbb{N}^*: \widehat{A}^k = \widehat{A}^k$, donc si $A$ est nilpotente, $\widehat{A}$ l'est aussi, donc $\widehat{A^n} = \widehat{A}^n = 0_{\mathscr{L}(\mathbb{K}^n)}$ d'après le théorème précédent. En particulier, en notant $(E_1, \ldots, E_n)$ la base canonique de $\mathbb{K}^n$, $C_j(A^n) = \widehat{A^n}(E_j) = 0$ pour tout $j \in [[1, n]]$, donc $A^n = 0$.

Exemple Il n'existe pas de matrice $M \in \mathcal{M}_{3}(\mathbb{K})$ pour laquelle $M^{2} = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$.

Démonstration La matrice de droite de l'équation, disons $N$, est nilpotente d'indice 3 car $N^{2} \neq 0$ mais $N^{3} = 0$. S'il existe une matrice $M \in \mathcal{M}_{3}(\mathbb{K})$ pour laquelle $M^{2} = N$, $M$ est donc nilpotente d'indice 5 ou 6 car $M^{4} \neq 0$ mais $M^{6} = 0$ — contradiction car l'indice de nilpotence d'une matrice carrée de taille 3 est inférieur à 3.

<!-- p. 22 -->
Exemple Pour tout $n \in N$, pour une raison de dimension, $K_{n}[X]$ est un hyperplan de $K_{n+1}[X]$ et $K^{n} \times \{0\}$ un hyperplan de $K^{n+1}$.

Exemple

- L'ensemble $\left\{(x,y,z,t)\in\mathbb{R}^{4}\mid2x+y=z+t\right\}$ est un sous-espace vectoriel de $\mathbb{R}^{4}$ de dimension $4-1=3$ en tant que noyau de la forme linéaire non nulle $(x,y,z,t)\longmapsto2x+y-z-t$.

- L'ensemble $\left\{P \in \mathbb{R}_4[X] \mid P(0) = P(1)\right\}$ est un sous-espace vectoriel de $\mathbb{R}_4[X]$ de dimension $5 - 1 = 4$ en tant que noyau de la forme linéaire non nulle $P \longmapsto P(1) - P(0)$.

Théorème (Comparaison des équations d'un hyperplan) Soient $E$ un $\mathbb{K}$ -espace vectoriel, $H$ un hyperplan de $E$ et $\varphi, \psi$ deux formes linéaires non nulles de $E$ dont $H$ est le noyau. Alors $\psi = \lambda \varphi$ pour un certain $\lambda \in \mathbb{K}^*$.

En résumé, tout hyperplan possède une et une seule « vraie » équation, toutes ses équations sont multiples les unes des autres. En géométrie analytique plane, le plan d'équation $x + y + 2z = 0$ et le plan d'équation $2x + 2y + 4z = 0$ sont un seul et même plan et ce plan n'a pas d'autre équation réellement différente.

Démonstration Grâce au théorème précédent, $E = H \oplus \operatorname{Vect}(v)$ pour un certain $v \in E$. La forme linéaire $\varphi(v)\psi - \psi(v)\varphi$ est alors nulle sur $H$ par définition de $\varphi$ et $\psi$, mais également nulle en $v$, donc nulle sur $E$ tout

entier par linéarité. Or $\varphi(v) \neq 0$ — sans quoi $\varphi$ serait nulle sur $E$ tout entier — donc $\psi = \lambda \varphi$ avec $\lambda = \frac{\psi(v)}{\varphi(v)}$.

Théorème (Intersections d'hyperplans) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n \geqslant 1$ et $p \in [[1, n]]$.

(i) L'intersection de $p$ hyperplans de $E$ est un sous-espace vectoriel de $E$ de dimension AU MOINS $n - p$.

(ii) Tout sous-espace vectoriel de E de dimension n - p est l'intersection d'exactement p hyperplans de E.

Dans $\mathbb{R}^3$, nous savons bien qu'une équation scalaire décrit un plan et que deux telles équations, pour peu qu'elles ne soient pas multiples l'une de l'autre, décrivent une droite. L'idée générale du théorème ci-dessus, c'est que dans un système linéaire, chaque équation occasionne potentiellement la perte d'une dimension par rapport au nombre total d'inconnues. Pourquoi potentiellement ? Parce que certaines équations peuvent être redondantes et ne pas compter vraiment dans le système. Par

exemple, le système linéaire $\left\{\begin{array}{ccccccc}x & + & y & - & 2z & = & 0 \\ 2x & - & y & + & z & = & 0 \\ 3x & & & - & z & = & 0\end{array}\right.$ d'inconnue $(x,y,z)\in\mathbb{R}^{3}$ décrit une droite et non un point de

$R^{3}$ car la troisième équation n'est jamais que la somme des deux premières.

Démonstration

(i) Soient $H_{1},\ldots ,H_{p}$ des hyperplans de $E$. Pour tout $k\in [[1,p]]$, notons $\varphi_{k}$ une forme linéaire non nulle de $E$ dont $H_{k}$ est le noyau. L'application $x\xmap{\Phi}(\varphi_{1}(x),\ldots ,\varphi_{p}(x))$ est linéaire de $E$ dans $\mathbb{K}^p$ de noyau $H_{1}\cap \ldots \cap H_{p}$, donc d'après le théorème du rang: $\dim (H_1\cap \ldots \cap H_p) = \dim E - \mathrm{rg}(\Phi)\geqslant \dim E - \dim \mathbb{K}^p = n - p.$

(ii) Soit $F$ un sous-espace vectoriel de $E$ de dimension $n-p$. Donnons-nous une base $(e_1, \ldots, e_n)$ de $E$ dont les $n-p$ derniers vecteurs forment une base de $F$ et pour tout $i \in [[1, n]]$, notons $e_i^\star$ la $i^{\text{ème}}$ forme coordonnée associée. Pour tout $x \in E: x \in F \iff x \in \text{Vect}(e_{p+1}, \ldots, e_n) \iff e_1^\star(x) = \ldots = e_p^\star(x) = 0 \iff x \in \text{Ker} e_\star^\star \cap \ldots \cap \text{Ker} e_\star^\star$.

$$
\Longleftrightarrow \quad x \in \operatorname{Ker} e_{1}^{\star} \cap \dots \cap \operatorname{Ker} e_{p}^{\star}.
$$

Conclusion : $F = \operatorname{Ker} e_{1}^{\star} \cap \ldots \cap \operatorname{Ker} e_{p}^{\star}$, ce qui fait bien de F l'intersection de p hyperplans de E.

Sur ces questions d'hyperplans, le programme de MPSI s'arrête ici et les programmes de MP et PSI ne vont pas plus loin, mais nous, nous allons tâcher d'en comprendre un peu plus. Donnons-nous l'objectif suivant.

Théorème (Dimension d'une intersection d'hyperplans) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n \geqslant 1$ et $\varphi_1, \ldots, \varphi_p \in E^\star$. Alors $\dim (\operatorname{Ker} \varphi_1 \cap \ldots \cap \operatorname{Ker} \varphi_p) = n - \operatorname{rg}(\varphi_1, \ldots, \varphi_p)$.

Je parlais de redondance un peu plus haut. Dans un système linéaire, une équation peut être supprimée quand la contrainte qu'elle exprime est déjà portée par les autres équations. Le théorème ci-dessus précise que la redondance des équations associées aux formes linéaires $\varphi_{1},\ldots,\varphi_{p}$ se mesure en termes de rang de la famille $(\varphi_{1},\ldots,\varphi_{p})$ dans le dual $E^{*}$. En particulier, dire que les équations sont non redondantes, c'est dire que la famille $(\varphi_{1},\ldots,\varphi_{p})$ est libre.

<!-- p. 23 -->
Finalement, pour savoir ce qui se passe géométriquement quand on intersecte des hyperplans de E, on a associé à chacun d'eux une forme linéaire de E, i.e. un vecteur d'un autre espace vectoriel, le dual $E^{\star}$. Car oui, les hyperplans sont en quelque sorte des vecteurs, mais dans le dual. L'idée selon laquelle des hyperplans intersectés sont redondants les uns par rapport aux autres restait floue tant qu'on la formulait dans E, mais quelle clarté quand on la formule dans $E^{\star}$ en termes de rang!

Théorème (Rudiments de dualité) Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie. Le dual de $E^{*}$, concrètement $\mathcal{L}(\mathcal{L}(E,\mathbb{K}),\mathbb{K})$, est appelé le bidual de $E$ et noté $E^{**}$.

(i) En notant $ev_{x}$ l'application $\varphi \longmapsto \varphi(x)$ pour tout $x \in E$, l'application $x \longmapsto ev_{x}$ est un isomorphisme de E sur $E^{**}$.

(ii) Pour toute base $\mathcal{F}$ de $E^{\star}$, il existe une et une seule base $\mathcal{B}$ de $E$, appelée la base antéduale de $\mathcal{F}$, dont $\mathcal{F}$ est la base duale, i.e. pour laquelle $\mathcal{F} = \mathcal{B}^{\star}$.

(iii) Soit $A$ un sous-espace vectoriel de $E^{\star}$. L'ensemble $A^{\circ} = \left\{x \in E \mid \forall a \in A, a(x) = 0\right\} = \bigcap_{a \in A} \operatorname{Ker} a$ est un sous-espace vectoriel de $E$ appelé l'anté-orthogonal de $A$. En outre: $\dim A + \dim A^{\circ} = \dim E$.

La dualité est une branche de l'algèbre linéaire hors programme dont l'objet est d'approfondir le lien qui unit $E$ à $E^{\star}$.

Démonstration

(i) Clairement, $\dim E^{**} = \dim E^* = \dim E$. Pour montrer que l'application $x \stackrel{\mathrm{ev}}{\longleftrightarrow} \mathrm{ev}_x$ est un isomorphisme de $E$ sur $E^{**}$, il nous suffit donc de montrer que cette application est linéaire et injective.

- Pour la linéarité, soient $x, y \in E$ et $\lambda \in \mathbb{K}$. Alors $\mathrm{ev}_{\lambda x + y} = \lambda \mathrm{ev}_x + \mathrm{ev}_y$ car pour tout $f \in E^*$ :

$$
\operatorname{ev}_{\lambda x + y} (f) = f (\lambda x + y) = \lambda f (x) + f (y) = \lambda \operatorname{ev}_{x} (f) + \operatorname{ev}_{y} (f) = (\lambda \operatorname{ev}_{x} + \operatorname{ev}_{y}) (f).
$$

- Pour l'injectivité, soit $x \in \operatorname{Ker}$ ev. Ainsi $\mathrm{ev}_x = 0_{E^{**}}$, donc $f(x) = 0$ pour tout $f \in E^*$. Raisonnons par l'absurde en supposant $x \neq 0_E$. Nous pouvons alors compléter la famille libre $(x)$ en une base $\mathcal{B}$ de $E$ et noter $f_x$ l'unique forme linéaire de $E$ de valeur 1 en $x$ et 0 en les autres vecteurs de $\mathcal{B}$. Par construction, $f_x(x) = 1 \neq 0$ — contradiction — donc $x = 0_E$.

(ii) Introduisons les éléments de $\mathcal{F}$ : $\mathcal{F} = (f_1, \ldots, f_n)$. Pour toute base $\mathcal{B} = (e_1, \ldots, e_n)$ de $E$ :

$$
\begin{array}{l l l l l} \mathcal {F} = \mathcal {B}^{\star} & \iff & \mathcal {F} \text {est la base duale de} \mathcal {B} & \iff & \forall i, j \in [ [ 1, n ] ], f_{i} (e_{j}) = \delta_{i j} \\ & \iff & \forall i, j \in [ [ 1, n ] ], \mathrm{ev}_{e_{j}} (f_{i}) = \delta_{i j} & \iff & (\mathrm{ev}_{e_{j}})_{1 \leqslant j \leqslant n} \text {est la base duale de} \mathcal {F} \\ & \iff & \forall j \in [ [ 1, n ] ], \mathrm{ev}_{e_{j}} = f_{j}^{\star} & \iff & \forall j \in [ [ 1, n ] ], e_{j} = \mathrm{ev}^{-1} (f_{j}^{\star}). \end{array}
$$

Ces équivalences prouvent à la fois l'existence et l'unicité de la base antéduale de F.

(iii) Donnons-nous une base $(a_{1},\ldots,a_{p})$ de A, éventuellement vide, et complétons-la en une base $(a_{1},\ldots,a_{n})$

e $E^{\star}$, puis notons $\mathcal{B} = (e_1, \ldots, e_n)$ la base antéduale de $(a_1, \ldots, a_n)$. Pour tout $x \in E$ :

$x \in A^\circ \iff \forall a \in A,\ a(x) = 0 \iff \forall i \in [\![1, p]\!],\ a_i(x) = 0$ (car $(a_1, \ldots, a_p)$ engendre $A$) $\iff \forall i \in [\![1, p]\!],\ e_i^\star(x) = 0$ (par définition de $\mathcal{B}$)

$\Longleftrightarrow$ Les $p$ premières coordonnées de $x$ dans $\mathcal{B}$ sont nulles

$$
\Longleftrightarrow \quad x \in \operatorname{Vect} (e_{p + 1}, \dots , e_{n}). \quad \text { Conclusion : } A^{\circ} = \operatorname{Vect} (e_{p + 1}, \dots , e_{n}).
$$

Libre, $(e_{p+1},\ldots,e_{n})$ est finalement une base de $A^{\circ}$, donc $\dim A^{\circ}=n-p=\dim E-\dim A$.

Démonstration (Dimension d'une intersection d'hyperplans)

$$
\begin{array}{l} \text {Ker} \varphi_{1} \cap \ldots \cap \text {Ker} \varphi_{p} = \left\{x \in E \mid \quad \forall i \in [ [ 1, p ] ], \quad \varphi_{i} (x) = 0 \right\} = \left\{x \in E \mid \quad \forall \psi \in \text {Vect} (\varphi_{1}, \ldots , \varphi_{p}), \quad \psi (x) = 0 \right\} \\ = \text {Vect} (\varphi_{1}, \ldots , \varphi_{p})^{\circ}, \end{array}
$$

donc d'après l'assertion (iii) du théorème précédent :

$$
\dim \left(\operatorname{Ker} \varphi_{1} \cap \dots \cap \operatorname{Ker} \varphi_{p}\right) = \dim \operatorname{Vect} \left(\varphi_{1}, \dots , \varphi_{p}\right)^{\circ} = \dim E - \dim \operatorname{Vect} \left(\varphi_{1}, \dots , \varphi_{p}\right) = n - \operatorname{rg} \left(\varphi_{1}, \dots , \varphi_{p}\right).
$$

Exemple Soient $x_0, \ldots, x_n \in \mathbb{K}$ distincts. Les formes linéaires $P \stackrel{\varphi_i}{\longmapsto} P(x_i)$, $i$ décrivant $[0, n]$, forment une base de $\mathbb{K}_n[X]^*$ et sa base antéduale est la famille $(L_0, \ldots, L_n)$ des polynômes de Lagrange de $x_0, \ldots, x_n$.

Démonstration Les formes linéaires étudiées sont linéairement indépendantes car pour tous $\lambda_1, \ldots, \lambda_n \in \mathbb{K}$, si $\lambda_0 \varphi_0 + \ldots + \lambda_n \varphi_n = 0_{\mathbb{K}_n[X]^\star}$, alors $\lambda_0 L_j(x_0) + \ldots + \lambda_n L_j(x_n) = 0$ pour tout $j \in [0, n]$ après évaluation en $L_j$, donc $\lambda_j = 0$. Composée de $n + 1 = \dim \mathbb{K}_n[X] = \dim \mathbb{K}_n[X]^{\star}$ vecteurs, la famille $(\varphi_0, \ldots, \varphi_n)$ est ainsi une base de $\mathbb{K}_n[X]^{\star}$.

D'après le théorème d'interpolation de Lagrange, la famille $(L_0,\ldots ,L_n)$ est quant à elle une base de $\mathbb{K}_n[X]$. Enfin, pour tous $i,j\in [[1,n]]:\varphi_i(L_j) = L_j(x_i) = \delta_{ij} = L_i^{\star}(L_j)$, donc $\varphi_{i} = L_{i}^{\star}$, ce qui achève de montrer que $(L_0,\ldots ,L_n)$ est la base antéduale de $(\varphi_0,\ldots ,\varphi_n)$.

## L6 p. 10, lignes 486-502
Ex. 28. En particulier, si E est de dimension finie, et si F et G sont deux sous-espaces supplémentaires dans E, alors on a :

$$
\dim E = \dim F + \dim G.
$$

Ex. 29. Soit E un espace vectoriel de dimension n. On sait qu'un sous-espace vectoriel H de E est un hyperplan si, et seulement s'il possède un supplémentaire de dimension 1. Ainsi, H est un hyperplan si, et seulement si, dim H = n - 1. On retrouvera ce résultat à la proposition 31 de la page 922.

Proposition 17 (Formule de Grassmann)

Soit $F$ et $G$ deux sous-espaces vectoriels de $E$. Si $F$ et $G$ sont de dimension finie, alors $F + G$ est aussi de dimension finie, et l'on a :

Exo 24.7

## L6 p. 15, lignes 818-974
Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie. Alors le $\mathbb{K}$ -espace vectoriel $\mathcal{L}(E,F)$ est de dimension finie et l'on a :

$$
\dim \mathcal {L} (E, F) = \dim (E) \times \dim (F).
$$

<!-- p. 16 -->
Proposition 30

Proposition 31

### IV Formes linéaires et hyperplans en dimension finie

Dans cette partie, $E$ est un $\mathbb{K}$ -espace vectoriel de dimension $n \in \mathbb{N}^*$, et $\mathcal{B} = (e_1, \ldots, e_n)$ est une base de $E$.

### 1 Expression d'une forme linéaire dans une base

Rappels On désigne par $e_1^*, \ldots, e_n^*$ les formes linéaires coordonnées dans la base $\mathcal{B}$. Pour $i \in [1, n]$, la forme linéaire $e_i^*$ est définie par son comportement sur la base $\mathcal{B}$ par :

$$
e_{i}^{*} (e_{i}) = 1 \qquad \text { et } \qquad \forall j \in [ [ 1, n ] ] \setminus \{i \} \quad e_{i}^{*} (e_{j}) = 0.
$$

La famille $(e_1^*,\ldots ,e_n^*)$ est une base de $\mathcal{L}(E,\mathbb{K})$.

Démonstration. Puisque $\dim\mathcal{L}(E,\mathbb{K})=\dim E=n$, et comme la famille $(e_{1}^{*},\ldots,e_{n}^{*})$ est de cardinal n, il suffit de démontrer qu'elle est libre.

Soit $(a_{1},\ldots ,a_{n})\in \mathbb{IK}^{n}$ tel que $\sum_{i = 1}^{n}a_{i}e_{i}^{*} = 0$. Pour $j\in [[1,n]]$, en évaluant la relation précédente

(qui est une égalité entre deux formes linéaires) en $e_j$, et par définition des formes linéaires coordonnées $e_1^*, \ldots, e_n^*$, il vient directement $a_j = 0$. D'où la liberté.

Conséquence Toute forme linéaire $\varphi\in\mathcal{L}(E,\mathbb{K})$ s'écrit de manière unique :

$$
\varphi = \sum_{k = 1}^{n} a_{k} e_{k}^{*} \quad \text { avec } \quad (a_{1}, \dots , a_{n}) \in \mathbb {K}^{n}.
$$

Pour tout vecteur $x \in E$ s'écrivant $x = \sum_{k=1}^{n} x_k e_k$, on a alors $\varphi(x) = \sum_{k=1}^{n} a_k x_k$ ; on parle de l'expression de $\varphi$ dans la base B.

Attention L'expression d'une forme linéaire dans une base dépend évidemment de la base utilisée.

Ex. 39. Soit f la forme linéaire : $\mathbb{R}^{2} \longrightarrow \mathbb{R}$ $(x_{1}, x_{2}) \longmapsto x_{1} + x_{2}.$

Donnons l'expression de $f$ dans la base $(u,v)$ avec $u=(1,1)$ et $v=(1,-1)$ (la famille $(u,v)$ est bien une base de $\mathbb{R}^{2}$ puisqu'elle est formée de deux vecteurs non colinéaires). On a :

$$
f (u) = 2 \quad \text { et } \quad f (v) = 0.
$$

Donc, pour $x \in IR^{2}$, en notant $(x_{1}^{\prime}, x_{2}^{\prime})$ ses coordonnées dans la base $(u, v)$, on a $f(x) = 2x_{1}^{\prime}$.

### 2 Hyperplans vectoriels et dimension finie Dimension

Un sous-espace vectoriel $H$ de l'espace vectoriel $E$ est un hyperplan (vectoriel) de $E$ si, et seulement si, $\dim H = \dim E - 1$.

.Démonstration page 929.

<!-- p. 17 -->
Ex. 40. En dimension 2, les hyperplans sont les droites vectorielles.

Ex. 41. En dimension 3, les hyperplans sont les sous-espaces vectoriels de dimension 2, i.e. les plans vectoriels.

### Équations d'un hyperplan

### Çorollaire 32

Une partie $H$ de $E$ est un hyperplan si, et seulement s'il existe une famille $(a_{1},\ldots ,a_{n})\in \mathbb{K}^{n}$ de scalaires non tous nuls telle que :

$$
\forall x \in E \quad \Big (x \in H \Longleftrightarrow \sum_{i = 1}^{n} a_{i} x_{i} = 0 \Big),
$$

où $(x_{1},\ldots ,x_{n})$ désigne la liste des coordonnées de $x$ dans la base $\mathcal{B}$.

Démonstration. Conséquence du fait qu'un hyperplan est le noyau d'une forme linéaire non nulle et de l'expression d'une forme linéaire dans la base B.

### Terminologie

La relation $\sum_{i=1}^{n}a_{i}x_{i}=0$ est appelée équation de H dans la base B.

Ex. 42. En dimension 2, une droite vectorielle possède une équation de la forme $ax + by = 0$ avec $(a, b) \neq (0, 0)$.

Ex. 43. En dimension 3, un plan vectoriel possède une équation de la forme $ax + by + cz = 0$ avec $(a, b, c) \neq (0, 0, 0)$.

### Proposition 33

Soit $(a_{1},\ldots ,a_{n})\in \mathbb{K}^{n}\setminus \{0\}$ et $(b_{1},\dots ,b_{n})\in \mathbb{K}^{n}\setminus \{0\}$.

Les hyperplans d'équations respectives :

$$
\sum_{i = 1}^{n} a_{i} x_{i} = 0 \quad \text {et} \quad \sum_{i = 1}^{n} b_{i} x_{i} = 0
$$

sont égaux si, et seulement si, $\exists\lambda\in\mathbb{K}^{*}\quad(b_{1},\ldots,b_{n})=\lambda(a_{1},\ldots,a_{n})$.

Démonstration page 930

Principe de démonstration. C'est une conséquence de la proposition 27 de la page 888.

Reformulation Deux hyperplans sont égaux si, et seulement si, leurs équations dans une même base sont proportionnelles.

<!-- p. 18 -->
### Intersection d'hyperplans

Proposition 34

Soit $m \in N^{*}$ ainsi que $H_{1}, \ldots, H_{m}$ des hyperplans de E. Alors :

$$
\dim \left(\bigcap_{i = 1}^{m} H_{i}\right) \geqslant \dim E - m.
$$

.Démonstration page 930.

Principe de démonstration.

Utiliser le rang de $u: \begin{array}{lll} E & \longrightarrow & \mathbb{K}^m \\ x & \longmapsto & (\varphi_1(x), \ldots, \varphi_m(x)) \end{array}$ avec $H_i = \operatorname{Ker} \varphi_i$.

Ex. 44. Si $\varphi_{1},\ldots\varphi_{m}$ sont des formes linéaires sur $E$, alors :

$$
\dim \left(\bigcap_{i = 1}^{m} \operatorname{Ker} \varphi_{i}\right) \geqslant \dim E - m.
$$

Plus précisément, on a $\dim\left(\bigcap_{i=1}^{m}\operatorname{Ker}\varphi_{i}\right)\geqslant\dim E-k$, où k est le nombre de formes linéaires non nulles de la famille $(\varphi_{1},\ldots,\varphi_{m})$.

Remarque Dans un système linéaire homogène à n équations (non nulles) et p inconnues, chacune des n équations apparaît comme équation d'un hyperplan de $R^{p}$. Ainsi, l'ensemble des solutions du système est l'intersection de n hyperplans de $R^{p}$. La proposition 34 assure que le sous-espace vectoriel des solutions d'un tel système est de dimension au moins p - n.

Proposition 35

Soit $m \in \mathbb{N}^*$. Si $F$ est un sous-espace vectoriel de $E$, avec $\dim F = n - m$, alors il existe $m$ hyperplans $H_1, \ldots, H_m$ de $E$ tels que $F = \bigcap_{i=1}^{m} H_i$.

-Démonstration page 930.

Principe de démonstration. Partir d'une base de F.

<!-- p. 19 -->
## Démonstrations

Proposition 1 Notons $\Omega$ l'ensemble des sous-familles libres de $\mathcal{G}$ contenant $\mathcal{F}$. Il s'agit de montrer qu'il existe une famille $\mathcal{A} \in \Omega$ telle que $\mathcal{A}$ soit une base de $E$.

- L'ensemble $\Gamma = \{\text{card } \mathcal{A} \mid \mathcal{A} \in \Omega\}$ est une partie de IN, non vide (car card $\mathcal{F} \in \Gamma$ ) et majoré (par card $\mathcal{G}$ ). Par suite, $\Gamma$ admet un plus grand élément, que nous notons $p$.

## L6 p. 23, lignes 1227-1280
Par suite, v est un isomorphisme de S sur Im u.

### Corollaire 28 Les implications (i) $\Longrightarrow$ (ii) et (i) $\Longrightarrow$ (iii) sont immédiates.

(ii) $\Longrightarrow$ (i) Supposons qu'il existe $v \in \mathcal{L}(E)$ tel que $v \circ u = \operatorname{Id}_E$ et montrons que u est inversible. Puisque u est un endomorphisme d'un IK-espace vectoriel de dimension finie, prouver son injectivité suffit. Soit $x \in \operatorname{Ker} u$. Alors, par linéarité de v, on a $(v \circ u)(x) = 0$ donc x = 0 puisque $v \circ u = \operatorname{Id}_E$. D'où l'injectivité de u.

(iii) $\Longrightarrow$ (i) Supposons qu'il existe $v \in \mathcal{L}(E)$ tel que $u \circ v = \operatorname{Id}_E$, et montrons que u est inversible. Puisque u est un endomorphisme d'un IK-espace vectoriel de dimension finie, prouver sa surjectivité suffit. C'est le cas puisque, pour tout $x \in E$, on a $x = (u \circ v)(x) = u(v(x))$.

### Proposition 31 Par définition, H est un hyperplan de E si, et seulement si, H possède un supplémentaire de dimension 1.

Étant donné qu'en dimension finie, tout sous-espace vectoriel possède un supplémentaire et que la dimension d'une somme directe est la somme des dimensions, on en déduit que H est un hyperplan si, et seulement si, $\dim H = \dim E - 1$.

<!-- p. 24 -->
Proposition 33 Soit $\varphi$ et $\psi$ les deux formes linéaires non nulles définies sur $E$ par :

$$
\forall x \in E \quad \varphi (x) = \sum_{i = 1}^{n} a_{i} x_{i} \quad \text { et } \quad \psi (x) = \sum_{i = 1}^{n} b_{i} x_{i},
$$

ce qui s'écrit encore :

$$
\varphi = \sum_{i = 1}^{n} a_{i} e_{i}^{*} \quad \text { et } \quad \psi = \sum_{i = 1}^{n} b_{i} e_{i}^{*}.
$$

On sait (cf. proposition 27 de la page 888) que les deux hyperplans d'équations respectives $\varphi(x)=0$ et $\psi(x)=0$ sont égaux si, et seulement si, les formes linéaires $\varphi$ et $\psi$ sont proportionnelles. On en déduit le résultat puisque $(a_{1},\ldots,a_{n})$ et $(b_{1},\ldots,b_{n})$ sont les coordonnées respectives de $\varphi$ et de $\psi$ dans la base $(e_{i}^{*})_{i\in[1,n]}$.

Proposition 34 Pour tout $i \in [1, m]$, soit $\varphi_i \in \mathcal{L}(E, \mathbb{K})$ tel que $H_i = \operatorname{Ker} \varphi_i$.

Considérons l'application u : E $\longrightarrow$ IK $^{m}$

$$
x \quad \longmapsto \quad \left(\varphi_{1} (x), \dots , \varphi_{m} (x)\right).
$$

Il est facile de vérifier que $u$ est linéaire et que $\operatorname{Ker} u = \bigcap_{i=1}^{m} H_i$.

Comme $\operatorname{Im} u \subset \mathbb{K}^{m}$, on a $\operatorname{rg} u \leqslant m$, et le théorème du rang nous donne :

$$
\dim \left(\bigcap_{i = 1}^{m} H_{i}\right) = \dim (\operatorname{Ker} u) = \dim E - \operatorname{rg} u \geqslant \dim E - m.
$$

Proposition 35 Soit $(e_{m+1},\ldots,e_n)$ une base de F.

Complétons-la en une base $(e_{1},\ldots,e_{n})$ de E. On peut alors construire la famille des formes linéaires coordonnées $(e_{1}^{*},\ldots,e_{n}^{*})$. Pour $x=\sum_{i=1}^{n}x_{i}e_{i}$, on a alors $x\in F$ si, et seulement si :

$$
\forall i \in [ [ 1, m ] ] \quad x_{i} = 0 \qquad \text { ce qui équivaut à } \qquad \forall i \in [ [ 1, m ] ] \quad e_{i}^{*} (x) = 0.
$$

Par suite, on a $F = \bigcap_{i=1}^{m} \operatorname{Ker} e_{i}^{*}$, où chaque $e_{i}^{*}$ est une forme linéaire non nulle.

Ainsi, $F$ est l'intersection de la famille des hyperplans $(\operatorname{Ker} e_i^*)_{i \in [1, m]}$.

## L10 p. 61, lignes 922-938
Si $E$ est un $\mathbb{K}$ -espace vectoriel de dimension 2, les sous-espaces vectoriels de $E$ sont :

- soit de dimension 0 : c'est alors le sous-espace {0} ;

- soit de dimension 1 : ce sont les droites vectorielles, c'est-à-dire les sous-espaces $\mathbb{K}u = \operatorname{Vect}\{u\}$ engendrés par les vecteurs non nuls $u$ de $E$ ;

- soit de dimension 2 : c'est alors l'espace $E$ tout entier.

Vocabulaire. Plus généralement, dans un K-espace vectoriel E de dimension $n (n \geqslant 2)$, tout sous-espace vectoriel de E de dimension 1 est appelé droite vectorielle de E et tout sous-espace vectoriel de E de dimension 2 est appelé plan vectoriel de E. Tout sous-espace vectoriel de E de dimension n - 1 est appelé hyperplan de E. Pour n = 3, un hyperplan est un plan vectoriel; pour n = 2, un hyperplan est une droite vectorielle.

Le théorème 8 précédent permet de déduire le corollaire suivant :

### Corollaire 2.

Soit $E$ un $\mathbb{K}$ -espace vectoriel. Soient $F$ et $G$ deux sous-espaces vectoriels de $E$. On suppose que $F$ est de dimension finie et que $G \subset F$. Alors :

$$
