# Dossier de la partie III

## Plan

I. Dimension d'un espace vectoriel
II. Sous-espaces vectoriels en dimension finie
III. Applications linéaires en dimension finie
  A. Isomorphismes et dimension
    1. Espaces vectoriels isomorphes
    2. Dimension de l'espace des applications linéaires
  B. Rang d'une application linéaire
    1. Définition et inégalités
    2. Rang d'une composée
  C. Théorème du rang
    1. Forme géométrique
    2. Théorème du rang
    3. Détermination du noyau et de l'image
    4. Théorème du rang sur un sous-espace vectoriel
  D. Applications linéaires entre espaces de même dimension
    1. Équivalence entre injectivité, surjectivité et bijectivité
    2. Montrer qu'une application linéaire est un isomorphisme
    3. Inversibilité à gauche ou à droite
  E. Noyaux et images itérés
    1. Deux résultats sur les noyaux et les images
    2. Indice et décomposition de Fitting
    3. Endomorphismes nilpotents
IV. Formes linéaires et hyperplans en dimension finie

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
| III | espace d'arrivée | $F$ | |
| III | seconde application linéaire à composer | $g$ | $v$, $\varphi$, $\psi$ |
| III | supplémentaire du noyau | $S$ | $I$ |
| III | indice d'un endomorphisme, indice de nilpotence | $p$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | Le chapitre vient après Espaces vectoriels et Applications linéaires, avant Matrices d'applications linéaires. Familles libres, génératrices, bases, coordonnées, sommes, noyau, image, isomorphismes, application linéaire définie par l'image d'une base et lien entre l'image d'une base et l'injectivité ou la surjectivité sont supposés connus : les utiliser sans les redémontrer. |
| D2 | toutes | - | Ne pas utiliser la matrice d'une application linéaire, l'application canoniquement associée à une matrice, ni le rang d'une matrice : ils viennent au chapitre suivant. Le pivot de Gauss, les systèmes et l'inverse d'une matrice sont connus. |
| D9 | III | R129,R137,R152,R126,R138 | Remplacer toute matrice A par l'application linéaire f de R^3 (ou R^4) donnée par ses coordonnées, « colonnes de A » par les vecteurs f(e_i), « rang de A » par rang de la famille (f(e_i)) et la seconde preuve de R152 par : (φ(e1),φ(e2),φ(e3)) est libre, donc une base de R^3. Pour R126, les vecteurs de la base canonique de R^3 ont trois composantes : e1 = (1,0,0). |
| D10 | III | R169,R170 | Au lieu de l'application canoniquement associée, utiliser l'endomorphisme X ↦ AX de M_{n,1}(K). |
| D11 | III | R167 | La fin de L2 l363 est illisible. Écrire : Ker f restreint à Im f^p = Im f^p ∩ Ker f ⊂ Im f^p ∩ Ker f^p = {0_E}, donc la restriction de f à Im f^p est injective, et c'est un automorphisme car Im f^p est de dimension finie. |
| D13 | III | R143 | Avec g = restriction de f^i à Ker f^{i+j} : Ker g = Ker f^i et Im g ⊂ Ker f^j (et non Im f^j), puis théorème du rang à g. |
| D14 | III | R120 | Donner la preuve de L2 (isomorphisme de L(E,F) sur F^p, avec p = dim E) ; L4 et L6 renvoient la preuve au chapitre suivant. Base de F notée (f_1,...,f_n), n = dim F : les indices de la base de F^p dans L2 l76 vont de 1 à n, et non de 1 à p. Appeler les vecteurs de la base de F (ε_1,...,ε_n) pour éviter la confusion avec l'application f. |
| D15 | III | R168 | f^p injectif si f l'est, surjectif si f l'est : lire ainsi L2 l379 (« donc f^p aussi »), avec f^p = 0. |
| D16 | III | R141 | Rappeler en une phrase la structure des solutions de f(x) = a (solution particulière + Ker f), vue au chapitre Applications linéaires. |
| D19 | III | R135 | Dans la méthode, le nombre de vecteurs de la base du noyau est noté p et dim E est noté n. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| appli-5-p10-1.jpg | deux schémas : E contracté sur Im f contenue dans F ; E envoyé fidèlement sur Im f contenue dans F, f injective si et seulement si rg f = dim E | R124 |
| appli-5-p10-2.jpg | E envoyé sur F tout entier, F = Im f, f surjective si et seulement si rg f = dim F | R124 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L4:l18-926 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $E$ est un $\mathbb{K}$-espace vectoriel, $n,p\in\mathbb{N}$, toutes les familles sont finies |
| L6:l23-1280 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $E$ est un $\mathbb{K}$-espace vectoriel, $n,p\in\mathbb{N}$ |
| L4:l538-544,L6:l636-643 | $E,F$ sont deux $\mathbb{K}$-espaces vectoriels et $f\in\mathcal{L}(E,F)$ |
| L4:l649-667,L6:l752-768 | $n\in\mathbb{N}^*$ et $x_1,\ldots,x_n$ sont des éléments distincts de $\mathbb{K}$ |
| L5:l424-495 | $E$ et $F$ sont de dimension finie |
| L14:l154-290 | $f:E\to F$ est linéaire et $E$ est de dimension finie |
| L2:l326-363 | $E$ est de dimension finie $n\geq 1$ et $f\in\mathcal{L}(E)$ |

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
R172 Les formes coordonnées forment une base de L(E,K)
R173 Expression d'une forme linéaire dans une base
R176 H hyperplan de E si et seulement si dim H = dim E - 1
R180 Caractérisation d'un hyperplan par une équation dans une bas
R184 Hyperplans égaux si et seulement si équations proportionnell
R187 L'intersection de m hyperplans est de dimension au moins n-m
R191 Tout sous-espace de dimension n-m est l'intersection de m hy
R194 Isomorphisme de E sur son bidual
R195 Base antéduale : existence et unicité
R197 Anté-orthogonal et sa dimension
R198 Dimension exacte d'une intersection d'hyperplans par le rang

## Erreurs des sources déjà repérées

ERREUR | R143 | - | L2 p.12 | Im(f^i restreint à Ker f^{i+j}) ⊂ Im f^j | Im(f^i restreint à Ker f^{i+j}) ⊂ Ker f^j | la phrase précédente montre y ∈ Ker f^j
ERREUR | R120 | - | L2 p.10 | base de F notée (f_1,...,f_p) dans la base de F^p | (f_1,...,f_n) avec n = dim F | l'énoncé donne n vecteurs à la base de F
ERREUR | R126 | - | L14 p.8 | e1 à deux composantes (1,0) | e1 = (1,0,0) | base canonique de R^3
ERREUR | R139 | - | L14 p.10 | dim Ker f = 2 pour tout n | supposer n ≥ 1 | pour n = 0 le noyau est de dimension 1

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R84 | Dimension de E_1 x ... x E_p, par récurrence et isomorphisme | preuve | L6:l586-606 | III.A.1 | preuve de R83, à compléter : rédiger la récurrence sur p |
| R110 | Espaces isomorphes et dimension | théorème + preuve | L4:l493-501,L4:l872-882,L6:l563-571,L6:l1176-1186,L2:l40-44,L5:l127,L14:l293-299 | III.A.1 | mixte |
| R111 | Un isomorphisme conserve la dimension, par double inégalité | preuve | L14:l301 | III.A.1 | autre preuve de R110 |
| R112 | Même dimension donc isomorphes, en passant par K^n | preuve | L2:l46-53 | III.A.1 | autre preuve de R110 |
| R113 | Isomorphisme de K^n sur E associé à une base, coordonnées | propriété + preuve | L4:l520-526,L6:l614-620,L2:l6-18,L10:l386-393 | III.A.1 | mixte |
| R114 | Tout espace de dimension n est isomorphe à K^n | corollaire | L4:l516-518,L6:l610-612,L2:l40-44 | III.A.1 | mixte |
| R115 | Classification des espaces vectoriels de dimension finie | remarque | L2:l38 | III.A.1 | garder L2 |
| R116 | Calculer une dimension par un isomorphisme | méthode | L2:l55,L5:l319-334 | III.A.1 | mixte |
| R117 | Suites récurrentes linéaires d'ordre 2 : dimension 2 par isomorphisme | exemple | L4:l504-512,L6:l576-584 | III.A.1 | garder L6 |
| R118 | Suites u_{n+2}=u_{n+1}+u_n : plan vectoriel, base et terme général | exemple | L5:l336-356 | III.A.1 | garder L5 |
| R119 | Matrices triangulaires par blocs : dimension 3n^2 | exemple | L2:l57-59 | III.A.1 | garder L2 |
| R120 | Dimension et base de L(E,F) | théorème + preuve | L4:l708-718,L6:l813-823,L2:l61-63,L2:l65-79,L5:l88,l92 | III.A.2 | mixte |
| R121 | Im f engendrée par l'image d'une famille génératrice | proposition + preuve | L5:l121,L14:l87-89,L14:l91-103,L14:l105-108 | III.B.1 | mixte |
| R122 | Application linéaire de rang fini, rang | définition | L4:l528-538,L6:l622-632,L2:l81,L5:l117-119 | III.B.1 | mixte |
| R123 | Le rang de f est le rang de l'image d'une base | remarque | L2:l83,L14:l91-103 | III.B.1 | mixte |
| R124 | rg f au plus min(dim E, dim F), cas d'égalité | théorème + preuve | L4:l542,L4:l544,L6:l636-640,L6:l643,L2:l85-89,L2:l91,L2:l99-101,L2:l104-108,L14:l110-118 | III.B.1 | mixte |
| R125 | Une application linéaire contracte son espace de départ | remarque | L2:l93-97 | III.B.1 | garder L2 |
| R126 | Rang d'une application linéaire de R^3 dans R^2 | exemple | L14:l120-152 | III.B.1 | garder L14 |
| R127 | Majoration du rang d'une composée | proposition + preuve | L4:l565-573,L4:l884-898,L6:l663-671,L6:l1189-1203,L2:l222-226,L2:l228-234 | III.B.2 | mixte |
| R128 | Invariance du rang par composition par un isomorphisme | proposition + preuve | L4:l549-557,L4:l559-563,L6:l647-655,L6:l657-661,L2:l222-226,L2:l228-234 | III.B.2 | mixte |
| R129 | Relation entre noyau et image sur un exemple 3x3 | exemple | L2:l152-154 | III.C.1 | garder L2 |
| R130 | Forme géométrique du théorème du rang | théorème + preuve | L4:l575-583,L4:l900-920,L6:l673-677,l685,L6:l1205-1227,L2:l157-159,L2:l165-169 | III.C.1 | mixte |
| R131 | Interprétation de la forme géométrique | remarque | L2:l161-163 | III.C.1 | garder L2 |
| R132 | Théorème du rang | théorème + preuve | L4:l588-598,L4:l600-604,L6:l689-701,L6:l703-707,L2:l171-173,l179,L2:l181,L5:l123-125,L14:l154-179 | III.C.2 | mixte |
| R133 | Théorème du rang, par la base incomplète | preuve | L14:l264-290 | III.C.2 | autre preuve de R132 |
| R134 | Le théorème du rang, loi de conservation de la dimension | remarque | L2:l175-177 | III.C.2 | garder L2 |
| R135 | Déterminer le noyau et l'image d'une application linéaire | méthode | L5:l424-426,L5:l428-446 | III.C.3 | garder L5 |
| R136 | Noyau et image d'un endomorphisme de R^3 | exemple | L5:l448-462 | III.C.3 | garder L5 |
| R137 | Noyau et image d'une application donnée par un tableau 3x3 | exemple | L2:l183-193 | III.C.3 | garder L2 |
| R138 | Rang et noyau d'une application de R^4 dans R^3, deux méthodes | exemple | L14:l181-235 | III.C.3 | garder L14 |
| R139 | Rang et noyau de la dérivée seconde sur R_n[X], deux méthodes | exemple | L14:l238-262 | III.C.3 | à compléter : supposer n au moins 1 |
| R140 | Noyau et image de P(X+1)-P(X) sur R_n[X] | exemple | L4:l609-621,L6:l712-724 | III.C.3 | garder L6 |
| R141 | Résolution de P(X+1) = XP'(X)+1 dans R[X] | exemple | L5:l512-558 | III.C.3 | garder L5 |
| R142 | Théorème du rang appliqué à un sous-espace A de E | remarque | L2:l195 | III.C.4 | garder L2 |
| R143 | dim Ker f^{i+j} au plus dim Ker f^i + dim Ker f^j | exemple | L2:l197-201 | III.C.4 | à compléter : corriger l'inclusion dans Ker f^j |
| R144 | Injective, surjective, bijective entre espaces de même dimension finie | théorème + preuve | L4:l625-631,L4:l633-643,L6:l728-734,L6:l736-746,L2:l110-114,L2:l128-130,L5:l129-133,L14:l303-317,L14:l319 | III.D.1 | mixte |
| R145 | Analogie avec la caractérisation des bases | remarque | L2:l124 | III.D.1 | garder L2 |
| R146 | Endomorphisme injectif, surjectif, bijectif en dimension finie | corollaire | L4:l674-676,L6:l773-775 | III.D.1 | garder L6 |
| R147 | Résultat faux en dimension infinie | mise en garde | L4:l678-682,L6:l777-781 | III.D.1 | garder L6 |
| R148 | P donne XP est injectif et non surjectif sur K[X] | exemple | L4:l684-690,L6:l783-789 | III.D.1 | garder L6 |
| R149 | P donne P' est surjectif et non injectif sur K[X] | exemple | L4:l692-698,L6:l791-795 | III.D.1 | garder L6 |
| R150 | Montrer que f est un isomorphisme en dimension finie | méthode | L4:l645-647,L6:l748-750,L5:l465-475 | III.D.2 | mixte |
| R151 | (x,y) donne (x-y,x+y) est un isomorphisme de R^2 | exemple | L14:l321-329 | III.D.2 | garder L14 |
| R152 | (x,y,z) donne (x+y,-x+y,z) est un automorphisme de R^3 | exemple | L2:l134-140 | III.D.2 | garder L2 |
| R153 | P donne XP'+P(0) est un automorphisme de K_n[X] | exemple | L2:l142-150 | III.D.2 | garder L2 |
| R154 | P donne P(X+1)+P(X) est un automorphisme de R_n[X] | exemple | L5:l477-495 | III.D.2 | garder L5 |
| R155 | Interpolation de Lagrange par l'injectivité | exemple | L4:l649-667,L6:l752-768 | III.D.2 | garder L6 |
| R156 | Interpolation de Lagrange par l'image d'une base | preuve | L2:l36 | III.D.2 | autre preuve de R155 |
| R157 | Endomorphisme inversible à gauche ou à droite en dimension finie | théorème + preuve | L4:l702-706,L4:l922-926,L6:l799-811,L6:l1229-1233,L2:l116-122,L2:l132 | III.D.3 | mixte |
| R158 | Analogie avec AB = I_n pour les matrices carrées | remarque | L2:l126 | III.D.3 | garder L2 |
| R159 | Une matrice carrée inversible à droite est inversible | exemple | L14:l331-352 | III.D.3 | garder L14 |
| R160 | g o f = 0 si et seulement si Im f est inclus dans Ker g | proposition + preuve | L2:l304-310,L2:l314-316 | III.E.1 | garder L2 |
| R161 | Si f^3 = 0 alors rg f + rg f^2 est au plus dim E | exemple | L2:l320-322 | III.E.1 | garder L2 |
| R162 | Si f et g commutent, Im g et Ker g sont stables par f | proposition + preuve | L2:l312,L2:l318 | III.E.1 | garder L2 |
| R163 | Noyaux itérés et indice d'un endomorphisme | théorème + preuve | L2:l324-328,L2:l343-355 | III.E.2 | à compléter : supposer n au moins 1 |
| R164 | L'indice vaut au moins 1, même si f est injectif | mise en garde | L2:l336 | III.E.2 | garder L2 |
| R165 | Images itérées | théorème + preuve | L2:l330,L2:l357-359 | III.E.2 | garder L2 |
| R166 | Noyaux et images itérés de la dérivation sur K[X] | exemple | L2:l365-369 | III.E.2 | à compléter : Ker D^k = K_{k-1}[X] et Im D^k = K[X] |
| R167 | Décomposition de Fitting | théorème + preuve | L2:l332-334,L2:l361-363 | III.E.2 | à compléter : fin de la preuve illisible, voir D11 |
| R168 | Noyau, image et indice d'un endomorphisme nilpotent | théorème + preuve | L2:l371-375,L2:l377-381 | III.E.3 | garder L2 |
| R169 | Si A est nilpotente de taille n alors A^n = 0 | exemple | L2:l383-385 | III.E.3 | garder L2 |
| R170 | Une matrice nilpotente de taille 3 sans racine carrée | exemple | L2:l387-389 | III.E.3 | garder L2 |

# Extraits des sources

## L2 p. 9, lignes 1-26
<!-- p. 9 -->
### 2 CE QU'ON PERD D'UN CÔTÉ, ON LE GAGNE DE L'AUTRE

### 2.1 EFFET D'UNE APPLICATION LINÉAIRE SUR LA DIMENSION, NOTION DE RANG

Soient $E$ un $\mathbb{K}$ -espace vectoriel et $e_1, \ldots, e_n \in E$. Notons $\varphi$ l'application $(x_1, \ldots, x_n) \longmapsto x_1 e_1 + \ldots + x_n e_n$ de $\mathbb{K}^n$ dans $E$. Avec cette expression, $\varphi$ est l'unique application linéaire de $\mathbb{K}^n$ dans $E$ qui envoie la base canonique de $\mathbb{K}^n$ sur la famille $(e_1, \ldots, e_n)$. À quelle condition $\varphi$ est-elle surjective/injective?

— D'abord, $\varphi$ est surjective si et seulement si: $\forall x\in E,\quad\exists(x_{1},\ldots,x_{n})\in\mathbb{K}^{n},\quad x=x_{1}e_{1}+\ldots+x_{n}e_{n},\quad i.e.$ si et seulement si la famille $(e_{1},\ldots,e_{n})$ engendre $E$.

— Ensuite, $\varphi$ est injective si et seulement si $\operatorname{Ker} \varphi = \{(0, \ldots, 0)\}$, i.e. si et seulement si :

$$
\forall (x_{1}, \ldots , x_{n}) \in \mathbb {K}^{n}, \quad x_{1} e_{1} + \ldots + x_{n} e_{n} = 0_{E} \quad \Longrightarrow \quad x_{1} = \ldots = x_{n} = 0,
$$

i.e. si et seulement si la famille $(e_{1},\ldots,e_{n})$ est libre.

Cet exemple mérite d'être médité avec soin même si le théorème qui suit le généralise largement.

Théorème (Caractérisation de l'injectivité/surjectivité d'une application linéaire par l'image d'une base) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$. On suppose que $E$ possède une base $(e_i)_{i \in I}$.

(i) $f$ est surjective de $E$ sur $F$ si et seulement $\mathrm{si}\left(f(e_i)\right)_{i\in I}$ engendre $F$.

(ii) $f$ est injective sur $E$ si seulement $\mathrm{si}\left(f(e_i)\right)_{i\in I}$ est libre.

(iii) $f$ est un isomorphisme de $E$ sur $F$ si et seulement $\mathrm{si}\left(f(e_i)\right)_{i\in I}$ est une base de $F$.

## L2 p. 9, lignes 28-209
Démonstration

(i) $\operatorname{Im} f = \operatorname{Vect}\big(f(e_i)\big)_{i \in I}$, donc $\operatorname{Im} f = F$ si et seulement $\operatorname{si}\big(f(e_i)\big)_{i \in I}$ engendre $F$.

(ii) Supposons $f$ injective et montrons que $(f(e_i))_{i \in I}$ est libre. Soit $(\lambda_i)_{i \in I} \in \mathbb{K}^I$ une famille presque nulle. Si $\sum_{i \in I} \lambda_i f(e_i) = 0_F$, alors $f\left(\sum_{i \in I} \lambda_i e_i\right) = 0_F$ par linéarité, i.e. $\sum_{i \in I} \lambda_i e_i \in \text{Ker } f$, donc $\sum_{i \in I} \lambda_i e_i = 0_E$ par injectivité de $f$, et enfin $\lambda_i = 0$ pour tout $i \in I$ par liberté de $(e_i)_{i \in I}$.

Réciproquement, supposons $\left(f(e_{i})\right)_{i\in I}$ libre et montrons que f est injective. Soient $x\in Ker f$ de coordonnées $(x_{i})_{i\in I}$ dans $(e_{i})_{i\in I}$. Ainsi: $0_{F}=f(x)=f\left(\sum_{i\in I}x_{i}e_{i}\right)=\sum_{i\in I}x_{i}f(e_{i}),\quad\text{donc }x_{i}=0\text{ pour tout }i\in I\text{ par liberté de } \left(f(e_{i})\right)_{i\in I}$. A fortiori, $x=0_{E}$.

Exemple Pour tous $x_1, \ldots, x_n \in \mathbb{K}$ distincts, l'application $P \longmapsto (P(x_1), \ldots, P(x_n))$ est un isomorphisme de $\mathbb{K}_{n-1}[X]$ sur $\mathbb{K}^n$. Démonstration Linéaire, cette application transforme la base $(L_1, \ldots, L_n)$ des polynômes de Lagrange de $x_1, \ldots, x_n$ en une base de $\mathbb{K}^n$, à savoir la base canonique de $\mathbb{K}^n$ car $L_i(x_j) = \delta_{ij}$ pour tous $i, j \in [1, n]$.

D'après la classification des espaces vectoriels de dimension finie que voici, les K-espaces vectoriels de dimension finie sont tous isomorphes à un et un seul $K^{n}$. En d'autres termes, à isomorphisme près, on connaît tout d'un espace vectoriel de dimension finie quand on connaît sa dimension. Une telle classification est à la fois satisfaisante — chouette, $K^{n}$ est une grande vérité des mathématiques — et décevante — bof, quel manque d'exotisme!

Théorème (Effet d'un isomorphisme sur la dimension)

(i) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. Si $E$ est de dimension finie et si $F$ est isomorphe à $E$, alors $F$ est de dimension finie et $\dim E = \dim F$.

(ii) Réciproquement, deux $\mathbb{K}$ -espaces vectoriels de MÊMES dimensions finies sont isomorphes. En particulier, tout $\mathbb{K}$ -espace vectoriel de dimension finie $n$ est isomorphe à $\mathbb{K}^n$.

Démonstration

(i) Par hypothèse, on peut se donner un isomorphisme $f$ de $E$ sur $F$ et une base finie $\mathcal{B}$ de $E$. Comme voulu, $f(\mathcal{B})$ est une base de $F$ d'après le théorème précédent.

(ii) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de même dimension finie $n$. Nous allons montrer que $E$ est isomorphe à $\mathbb{K}^n$, $F$ le sera aussi par symétrie et $E$ et $F$ seront alors isomorphes tout court.

<!-- p. 10 -->
Tout simplement, donnons-nous une base $(e_{1},\ldots,e_{n})$ de E. Comme nous l'avons vu au début de ce paragraphe, l'application $(x_{1},\ldots,x_{n})\longmapsto x_{1}e_{1}+\ldots+x_{n}e_{n}$ est un isomorphisme de $K^{n}$ sur E.

En pratique, ce résultat signifie que pour calculer la dimension d'un espace vectoriel, au lieu d'en exhiber une base, on peut montrer qu'il est isomorphe à un espace vectoriel de dimension connue.

Exemple L'ensemble $\mathcal{T}$ des matrices par blocs de la forme $\begin{pmatrix} A & B \\ 0 & C \end{pmatrix}$, $(A, B, C)$ décrivant $\mathcal{M}_n(\mathbb{K})^3$, est un sous-espace vectoriel de dimension $3n^2$ de $\mathcal{M}_{2n}(\mathbb{K})$.

Démonstration L'application $(A,B,C)\stackrel {f}{\longmapsto}\left( \begin{array}{cc}A & B\\ 0 & C \end{array} \right)$ est linéaire et injective sur $\mathcal{M}_n(\mathbb{K})^3$ et admet $\mathcal{T}$ pour image. Il en découle à la fois que $\mathcal{T}$ est un sous-espace vectoriel de $\mathcal{M}_{2n}(\mathbb{K})$ et que $f$ est un isomorphisme de $\mathcal{M}_n(\mathbb{K})^3$ sur $\mathcal{T}$. En particulier, $\dim \mathcal{T} = \dim \mathcal{M}_n(\mathbb{K})^3 = 3\dim \mathcal{M}_n(\mathbb{K}) = 3n^2$.

Théorème (Dimension d'un espace vectoriel d'applications linéaires) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie. Alors $\mathcal{L}(E,F)$ est de dimension finie et: $\dim \mathcal{L}(E,F) = \dim E \times \dim F$.

En outre, pour toutes bases $(e_1,\ldots ,e_p)$ de $E$ et $(f_{1},\dots,f_{n})$ de $F$, la famille $(e_i^\star f_j)_{\substack{1\leqslant i\leqslant p\\ 1\leqslant j\leqslant n}}$ est une base de $\mathcal{L}(E,F)$.

Démonstration L'application $u \stackrel{\varphi}{\longmapsto} (u(e_1), \ldots, u(e_p))$ est clairement linéaire de $\mathcal{L}(E, F)$ dans $F^p$ et elle est bijective d'après la caractérisation d'une application linéaire par l'image d'une base :

$$
\forall (f_{1}, \dots , f_{p}) \in F^{p}, \quad \exists ! u \in \mathscr {L} (E, F), \quad \varphi (u) = (f_{1}, \dots , f_{p}).
$$

Ainsi, $\varphi$ est un isomorphisme de $\mathcal{L}(E,F)$ sur $F^p$, or $F^p$ est de dimension finie car $F$ l'est, donc $\mathcal{L}(E,F)$ est lui aussi de dimension finie par isomorphisme et $\dim \mathcal{L}(E,F) = \dim F^p = p \times \dim F = \dim E \times \dim F$.

Pour trouver une base de $\mathcal{L}(E,F)$, intéressons-nous maintenant à la base suivante de $F^{p}$, que $\varphi^{-1}$ va transformer en une base de $\mathcal{L}(E,F)$ :

$$
\underbrace {(f_{1} , 0_{F} , \ldots) , \ldots , (f_{p} , 0_{F} , \ldots)}_{\text {Base de $F\times\{0_{F}\}^{p - 1}}}, \underbrace {(0_{F} , f_{1} , 0_{F} , \ldots) , \ldots , (0_{F} , f_{p} , 0_{F} , \ldots)}_{\text {Base de$\{0_{F}\} \times F\times\{0_{F}\}^{p - 2}}}, \ldots , \underbrace {(\ldots , 0_{F} , f_{1}) , \ldots , (\ldots , 0_{F} , f_{p})}_{\text {Base de $\{0_{F}\}^{p - 1}\times F$}}.
$$

Pour tous $i \in [[1, p]]$ et $j \in [[1, n]]$, $\varphi^{-1}(\ldots, 0_F, f_j, 0_F, \ldots)$ est l'unique application linéaire de $E$ dans $F$ qui envoie $e_1, \ldots, e_{i-1}, e_{i+1}, \ldots, e_p$ sur $0_E$ et $e_i$ sur $f_j$, mais il se trouve que l'application linéaire $x \longmapsto e_i^*(x)f_j$ fait la même chose, donc $\varphi^{-1}(\ldots, 0_F, f_j, 0_F, \ldots) = e_i^*f_j$.

Définition (Application linéaire de rang fini, rang) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels pas nécessairement de dimension finie et $f \in \mathcal{L}(E, F)$. On dit que $f$ est de rang fini si $\operatorname{Im} f$ est de dimension finie. Le cas échéant, l'entier $\dim \operatorname{Im} f$ est appelé le rang de $f$ et noté $\operatorname{rg}(f)$.

Les notions de rang d'une famille de vecteurs et de rang d'une application linéaire ne sont pas sans rapport. Dans le cas où $E$ est de dimension finie et de base $\mathcal{B}$ : $\operatorname{rg}(f) = \dim \operatorname{Im} f = \dim \operatorname{Vect}(f(\mathcal{B})) = \operatorname{rg}(f(\mathcal{B}))$.

Théorème (Inégalités sur le rang et cas d'égalité) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$.

(i) Si $F$ est de dimension finie, $f$ est de rang fini et $\operatorname{rg}(f) \leqslant \dim F$, avec égalité si et seulement si $f$ est surjective.

(ii) Si $E$ est de dimension finie, $f$ est de rang fini et $\operatorname{rg}(f) \leqslant \dim E$, avec égalité si et seulement si $f$ est injective.

![Figure](figures/appli-5-p10-1.jpg)

En général, une application ne peut que « contracter » son ensemble de définition, donc si E et F sont de dimension finie :

$$
\operatorname{rg} (f) \leqslant \dim E \quad \text { et } \quad \operatorname{rg} (f) \leqslant \dim F.
$$

![Figure](figures/appli-5-p10-2.jpg)

$f$ est surjective si et seulement si $\operatorname{rg}(f) = \dim F$.

<!-- p. 11 -->
Démonstration

(i) Inclus dans $F$, $\operatorname{Im} f$ est de dimension finie et $\operatorname{rg}(f) = \dim \operatorname{Im} f \leqslant \dim F$, avec égalité si et seulement si $\operatorname{Im} f = F$, i.e. si et seulement si $f$ est surjective.

(ii) Donnons-nous une base $(e_1, \ldots, e_n)$ de $E$. Alors $\operatorname{Im} f = \operatorname{Vect}\big(f(e_1), \ldots, f(e_n)\big)$, donc $\operatorname{Im} f$ est de dimension finie et $\operatorname{rg}(f) = \dim \operatorname{Im} f \leqslant n = \dim E$, avec égalité si et seulement si $\big(f(e_1), \ldots, f(e_n)\big)$ est libre, i.e. si et seulement si $f$ est injective.

Théorème (Applications linéaires entre espaces vectoriels de mêmes dimensions finies)

(i) Soient E et F deux K-espaces vectoriels de dimensions finies ÉGALES et  $f \in \mathcal{L}(E, F)$.

f est bijective  $\Longleftrightarrow$  f est injective  $\Longleftrightarrow$  f est surjective.

(ii) Soient E un K-espace vectoriel de dimension finie et  $f \in \mathcal{L}(E)$.

$f \in \mathrm{GL}(E) \quad \Longleftrightarrow \quad f \text{ est invertible à gauche dans } \mathcal{L}(E) \quad \Longleftrightarrow \quad f \text{ est invertible à droite dans } \mathcal{L}(E)$

i.e.:  $\exists g \in \mathcal{L}(E), \quad g \circ f = \operatorname{Id}_E$

i.e.:  $\exists g \in \mathcal{L}(E), \quad f \circ g = \operatorname{Id}_E$.

L'assertion (i) est la version applications linéaires de la caractérisation des bases en dimension finie selon laquelle une famille de n vecteurs en dimension $n \neq 0$ est une base si et seulement si elle est libre ou génératrice. Cette fois, on ne dit pas que bijectif = surjectif = injectif en toute généralité, mais que c'est vrai pour les applications linéaires dont les espaces de départ et d'arrivée ont MÊME DIMENSION FINIE.

L'assertion (ii) est quant à elle la version endomorphismes du résultat sur les matrices carrées selon lequel pour tous $A, B \in \mathcal{M}_n(K)$, $A$ et $B$ sont inversibles si $AB = I_n$.

Démonstration

(i) $f$ est injective si et seulement si $\operatorname{rg}(f) = \dim E$, i.e. par hypothèse si et seulement si $\operatorname{rg}(f) = \dim F$, i.e. si et seulement si $f$ est surjective.

(ii) Si $f \circ g = \operatorname{Id}_E$ pour un certain $g \in \mathcal{L}(E)$, nous savons que $f$ est surjective, et si $g \circ f = \operatorname{Id}_E$, que $f$ est injective. Le résultat découle donc de l'assertion (i).

Exemple L'application $(x,y,z)\stackrel{\varphi}{\longmapsto}(x+y,-x+y,z)$ est un automorphisme de $R^{3}$.

Démonstration

- Preuve n°1 : ENDOMorphisme EN DIMENSION FINIE, $\varphi$ sera bijective si nous montrons simplement qu'elle est injective. Or pour tout $(x,y,z) \in \operatorname{Ker} \varphi: \quad \varphi(x,y,z) = (x + y, -x + y,z) = (0,0,0)$, donc rapidement $x = y = z = 0$. Comme voulu, $\operatorname{Ker} \varphi = \{(0,0,0)\}$.

- Preuve n°2 : φ n'est jamais que l'application linéaire canoniquement associée à la matrice $\begin{pmatrix}1 & 1 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & 1\end{pmatrix}$, invertible car la famille de ses colonnes est clairement libre.

Exemple L'application $P \stackrel{\psi}{\longmapsto} XP' + P(0)$ est un automorphisme de $K_{n}[X]$ pour tout $n \in N$.

Démonstration Fixons $n \in \mathbb{N}$. L'application $\psi$ est bien à valeurs dans $\mathbb{K}_n[X]$ car pour tout $P \in \mathbb{K}_n[X]$ :

$$
\deg \left(X P^{\prime} + P (0)\right) \leqslant \max \left\{\deg \left(X P^{\prime}\right), \deg (P (0)) \right\} \leqslant \max \left\{1 + \deg \left(P^{\prime}\right), \deg (P (0)) \right\} \leqslant \deg (P) \leqslant n.
$$

Comme $\psi$ est un ENDOMorphisme EN DIMENSION FINIE, $\psi$ sera bijective si nous montrons simplement qu'elle est injective. Soit $P \in \operatorname{Ker} \psi$. Aussitôt, $XP' = -P(0)$ donc $1 + \deg(P') \leqslant 0$, ce qui n'est possible que si $P$ est constant. En retour, $\psi(P) = P(0) = 0$ donc $P = 0$. Comme voulu, $\operatorname{Ker} \psi = \{0\}$.

### 2.2 LE THÉORÈME DU RANG

Le noyau et l'image d'une application linéaire sont fortement liés, on s'en rend déjà bien compte sur l'exemple des matrices. Notons par exemple A la matrice $\begin{pmatrix}1&1&2\\2&-1&1\\1&2&3\end{pmatrix}$ de colonnes $C_{1}, C_{2}$ et $C_{3}$. La relation $C_{3}=C_{1}+C_{2}$ montre que $\operatorname{Im}A=\operatorname{Vect}(C_{1},C_{2},C_{3})=\operatorname{Vect}(C_{1},C_{2})$, donc ImA est de dimension au plus 2. Cela dit, la relation $C_{3}=C_{1}+C_{2}$ indique aussi que $\begin{pmatrix}1\\1\\-1\end{pmatrix}\in\operatorname{Ker}A$, donc que KerA est au moins de dimension 1. Ainsi, ce qu'on perd d'un côté, on le gagne de l'autre.

<!-- p. 12 -->
Théorème (Forme géométrique du théorème du rang) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels pas nécessairement de dimension finie et $f \in \mathcal{L}(E, F)$.

Si Ker $f$ possède un supplémentaire $I$ dans $E$, $f|_{I}$ est un isomorphisme de $I$ sur $\operatorname{Im} f$.

Dans l'égalité $E = I \oplus \operatorname{Ker} f$, $\operatorname{Ker} f$ est l'ensemble des éléments de $E$ que $f$ ne voit pas, donc $f$ ne voit passer que $I$, et comme $I$ ne touche $\operatorname{Ker} f$ que du bout de son zéro, $f$ est injective sur $I$, donc envoie bijectivement $I$ sur $\operatorname{Im} f$.

De manière moins imagée, $\left(f|_{I}\right)^{-1}$ est l'application qui associe à tout élément de Im $f$ son unique antécédent dans $I$.

Démonstration Par restriction, $f|_{I}$ est linéaire de $I$ dans $\operatorname{Im} f$.

- Injectivité : $\operatorname{Ker} f|_I = I \cap \operatorname{Ker} f = \{0_E\}$ car $I$ et $\operatorname{Ker} f$ sont en somme directe.

- Surjectivité : Soit $y \in \operatorname{Im} f$. Alors $y = f(x)$ pour un certain $x \in E$ et $x = i + k$ pour certains $i \in I$ et $k \in \operatorname{Ker} f$ car $E = I + \operatorname{Ker} f$, donc $y = f(x) = f(i) + f(k) = f(i) + 0_F = f|_I(i)$.

Théorème (Théorème du rang) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $f \in \mathcal{L}(E, F)$.

Si E est de dimension finie : $\dim E = \dim \operatorname{Ker} f + \operatorname{rg}(f)$.

Morale de l'histoire : Si je connais le noyau, je connais un peu l'image — et vice versa.

Plus précisément, le théorème du rang est une loi de conservation de la dimension au départ au même titre qu'il existe une loi de conservation de l'énergie en mécanique newtonienne pour un système isolé.

L'hypothèse selon laquelle E est de dimension finie garantit que Ker f et Im f le sont aussi.

Démonstration Comme $E$ est de dimension finie, $\operatorname{Ker} f$ possède un supplémentaire $I$ dans $E$. Ensuite, $f|_{I}$ est un isomorphisme de $I$ sur $\operatorname{Im} f$ d'après la forme géométrique du théorème du rang, donc $\dim I = \dim \operatorname{Im} f$, et enfin $\operatorname{rg}(f) = \dim \operatorname{Im} f = \dim I = \dim E - \dim \operatorname{Ker} f$ par supplémentarité de $I$ et $\operatorname{Ker} f$ dans $E$.

Example On pose $A = \begin{pmatrix} 1 & 2 & -1 \\ 2 & -1 & 8 \\ 1 & 1 & 1 \end{pmatrix}$. Alors $\operatorname{Ker} A = \operatorname{Vect}\bigl((3, -2, -1)\bigr)$ et $\operatorname{Im} A = \operatorname{Vect}\bigl((1, 2, 1), (2, -1, 1)\bigr)$.

Démonstration

- Noyau :

$$
\begin{array}{l} \operatorname{Ker} A = \operatorname{Ker} \left( \begin{array}{ccc} 1 & 2 & -1 \\ 2 & -1 & 8 \\ 1 & 1 & 1 \end{array} \right) = \operatorname{Ker} \left( \begin{array}{ccc} 1 & 2 & -1 \\ 0 & 5 & -10 \\ 0 & 1 & -2 \end{array} \right) \quad L_{2} \gets 2 L_{1} - L_{2} \\ = \operatorname{Ker} \left( \begin{array}{ccc} 1 & 0 & 3 \\ 0 & 1 & -2 \end{array} \right) \quad L_{1} \gets L_{1} - 2 L_{2} = \Bigl \{(x, y, z) \in \mathbb {R}^{3} | x + 3 z = 0 \text {et} y - 2 z = 0 \Bigr \} \\ = \Bigl \{(-3 z, 2 z, z) | z \in \mathbb {R} \Bigr \} = \operatorname{Vect} \bigl ((3,-2,-1) \bigr). \end{array}
$$

- Image : $\operatorname{Im} A = \operatorname{Vect}\bigl((1,2,1),(2,-1,1),(-1,8,1)\bigr)$, et par ailleurs, $\dim \operatorname{Im} A = 3 - \dim \operatorname{Ker} A = 2$ d'après le théorème du rang. La famille $\bigl((1,2,1),(2,-1,1)\bigr)$ étant libre, elle constitue ainsi une base de $\operatorname{Im} A$.

Étant donné $f \in \mathcal{L}(E, F)$, il arrive régulièrement qu'on applique le théorème du rang non pas sur $E$ tout entier, mais sur un sous-espace vectoriel plus petit $A$. La formule s'écrit alors : $\dim A = \dim \operatorname{Ker} f|_A + \dim \operatorname{Im} f|_A = \dim (A \cap \operatorname{Ker} f) + \dim f(A)$.

Exemple Soient $E$ un $\mathbb{K}$ -espaces vectoriels de dimension finie et $f \in \mathcal{L}(E)$. Pour tous $i, j \in \mathbb{N}$ :

$\dim \operatorname{Ker} f^{i+j} \leqslant \dim \operatorname{Ker} f^i + \dim \operatorname{Ker} f^j.$

Démonstration Le résultat nous suggère d'appliquer le théorème du rang à $f^i$ sur l'espace de départ Ker $f^{i+j}$, donc à $(f^i)_{\text{Ker } f^{i+j}}$. Observons en amont que $\text{Ker}(f^i)_{\text{Ker } f^{i+j}} = \text{Ker } f^{i+j} \cap \text{Ker } f^i = \text{Ker } f^i$ car pour tout $x \in \text{Ker } f^i$ : $f^{i+j}(x) = f^j(f^i(x)) = f^j(0_E) = 0_E$, donc $\text{Ker } f^i \subset \text{Ker } f^{i+j}$. Observons aussi que pour tout $y \in \text{Im}(f^i)_{\text{Ker } f^{i+j}}$, $y = f^i(x)$ pour un certain $x \in \text{Ker } f^{i+j}$, donc $f^j(y) = f^{i+j}(x) = 0_E$, i.e. $y \in \text{Ker } f^j$. Bref, $\text{Im}(f^i)_{\text{Ker } f^{i+j}} \subset \text{Im } f^j$. Finalement: $\dim \text{Ker } f^{i+j} = \dim \text{Ker}(f^i)_{\text{Ker } f^{i+j}} + \dim \text{Im}(f^i)_{\text{Ker } f^{i+j}} \leqslant \dim \text{Ker } f^i + \dim \text{Ker } f^j$.

<!-- p. 13 -->
### 2.3 RANG D'UNE MATRICE

Définition (Rang d'une matrice) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$.

(i) Définition : Le rang de l'application linéaire canoniquement associée à $A$ est égal au rang de la famille des colonnes de $A$. On appelle rang de $A$, noté $\operatorname{rg}(A)$, la valeur commune de ces deux rangs.

## L2 p. 13, lignes 214-242
Démonstration Pour (i), nous savons déjà que $\operatorname{Im} A = \operatorname{Vect}\big(C_1(A), \ldots, C_p(A)\big)$, et pour (ii) avec $p = n$, que $A$ est inversible si et seulement si $(C_1(A), \ldots, C_n(A))$ est libre, i.e. si et seulement si $\operatorname{rg}\big(C_1(A), \ldots, C_n(A)\big) = n$.

Théorème (Rang d'une famille de vecteurs, rang d'une matrice associée) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie, $\mathcal{B}$ une base de $E$ et $\mathcal{X}$ une famille finie de vecteurs de $E$. Alors $\mathrm{rg}(\mathcal{X}) = \mathrm{rg}\big(\mathrm{Mat}_{\mathcal{B}}(\mathcal{X})\big)$.

Démonstration Introduisons les vecteurs de $\mathcal{B}$ et $\mathcal{X}$ : $\mathcal{B} = (e_1, \ldots, e_n)$ et $\mathcal{X} = (x_1, \ldots, x_p)$, ainsi que les colonnes $C_1, \ldots, C_p$ de $\mathrm{Mat}_{\mathcal{B}}(\mathcal{X})$ et $\varphi$ l'isomorphisme $(\lambda_1, \ldots, \lambda_n) \longmapsto \lambda_1 e_1 + \ldots + \lambda_n e_n$ de $\mathbb{K}^n$ sur $E$. Pour tout $j \in [[1, p]]$ : $\varphi(C_j) = x_j$, donc $\varphi_{|\mathrm{Vect}(C_1, \ldots, C_p)}$ est un isomorphisme de $\mathrm{Vect}(C_1, \ldots, C_p)$ sur $\mathrm{Vect}(\mathcal{X})$, donc $\mathrm{rg}(\mathcal{X}) = \dim \mathrm{Vect}(\mathcal{X}) = \dim \mathrm{Vect}(C_1, \ldots, C_p) = \mathrm{rg}(C_1, \ldots, C_p) = \mathrm{rg}(\mathrm{Mat}_{\mathcal{B}}(\mathcal{X}))$.

Le gros problème de la définition qui précède, c'est qu'elle ne nous donne pas d'algorithme de calcul du rang d'une matrice. Le résultat qui suit, en apparence éloigné du sujet, va nous en fournir un.

Théorème (Rang d'une composée) Soient $E, F, E', F'$ des $\mathbb{K}$-espaces vectoriels de dimension finie et $f \in \mathcal{L}(E, F)$.

(i) Pour tout $\varphi \in \mathcal{L}(E', E): \quad \mathrm{rg}(f \circ \varphi) \leqslant \mathrm{rg}(f)$ avec égalité si $\varphi$ est un isomorphisme.

(ii) Pour tout $\psi \in \mathcal{L}(F, F'): \quad \mathrm{rg}(\psi \circ f) \leqslant \mathrm{rg}(f)$ avec égalité si $\psi$ est un isomorphisme.

Démonstration

(i)  $\operatorname{Im}(f \circ \varphi) = \left\{ f \circ \varphi(x) \mid x \in E' \right\} \subset \left\{ f(y) \mid y \in E \right\} = \operatorname{Im} f, \quad \text{donc } \operatorname{rg}(f \circ \varphi) \leqslant \operatorname{rg}(f).$  Et si de plus  $\varphi$  est un isomorphisme, alors  $\operatorname{Im} \varphi = E,$  donc  $\operatorname{Im}(f \circ \varphi) = \operatorname{Im} f,$  donc  $\operatorname{rg}(f \circ \varphi) = \operatorname{rg}(f).$

(ii)  $\operatorname{Im}(\psi \circ f) = \left\{\psi \circ f(x) \mid x \in E\right\} = \left\{\psi(y) \mid y \in \operatorname{Im} f\right\} = \operatorname{Im} \psi_{|\operatorname{Im} f}, \quad \operatorname{donc}:$ $\operatorname{rg}(\psi \circ f) = \operatorname{rg}\big(\psi_{\operatorname{Im} f}\big) \leqslant \dim \operatorname{Im} f = \operatorname{rg}(f).$

Et si de plus  $\psi$  est un isomorphisme, alors  $\psi$  est injective, donc  $\psi|_{Imf}$  est un isomorphisme de Im f sur son image  $\operatorname{Im} \psi|_{\operatorname{Im} f} = \operatorname{Im}(\psi \circ f),$  donc  $\operatorname{rg}(\psi \circ f) = \operatorname{rg}(f).$

Théorème (Les opérations élémentaires préservent le rang) Toute opération élémentaire sur les lignes ou les colonnes d'une matrice en préserve le rang.

Démonstration Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. Nous avons déjà vu que toute opération élémentaire sur les lignes de $A$ peut être obtenue par multiplication à gauche par une certaine matrice inversible. Soit donc $P \in \mathrm{GL}_n(\mathbb{K})$. Parce que $P$ est inversible, son application linéaire canoniquement associée $\widehat{P}$ est un automorphisme de $\mathbb{K}^n$, donc $\mathrm{rg}(PA) = \mathrm{rg}(\widehat{PA}) = \mathrm{rg}(\widehat{P} \circ \widehat{A}) = \mathrm{rg}(\widehat{A}) = \mathrm{rg}(A)$. On procéderait de même sur les colonnes.

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. L'algorithme qui suit est une adaptation de l'algorithme du pivot et ramène tout rang de matrice au rang d'une matrice plus petite. Le procédé est répété à l'identique jusqu'à obtention du résultat.

0) Si A = 0, évidemment $\operatorname{rg}(A) = 0$ et on sort de l'algorithme.

## L2 p. 15, lignes 296-397
(ii) Il nous suffit d'établir l'équivalence suivante pour tout $r \in N^{*}$ :

$\operatorname{rg}(A) \geqslant r \quad \Longleftrightarrow \quad \text{On peut extraire de } A \text{ une matrice inversible de taille } r.$

- Si on peut extraire de $A$ une matrice inversible de taille $r$, alors $\mathrm{rg}(A) \geqslant r$ d'après le théorème précédent.

- Réciproquement, supposons $\mathrm{rg}(A) \geqslant r$. On peut donc extraire de la famille des colonnes de $A$ une famille libre de $r$ vecteurs, i.e. matriciellement extraire de $A$ une matrice $B \in \mathcal{M}_{n,r}(\mathbb{K})$ de rang $r$ par suppression de certaines colonnes. En raisonnant de même, puisque $\mathrm{rg}(B^{\top}) = \mathrm{rg}(B) = r$, nous pouvons extraire de $B^{\top}$ une matrice $C \in \mathcal{M}_r(\mathbb{K})$ de rang $r$ par suppression de certaines colonnes — i.e. par suppression de certaines lignes de $B$. La matrice carrée $C^{\top}$ est finalement extraite de $A$ et inversible de taille $r$.

### 2.4 COMPLÉMENTS SUR LES NOYAUX ET LES IMAGES

Ce paragraphe regroupe quelques petits résultats sur les noyaux et les images que nous avons déjà prouvés en TD, mais que je juge assez importants pour figurer dans ce cours.

Théorème (Deux petits résultats bien utiles) Soient $E, F$ et $G$ trois $\mathbb{K}$-espaces vectoriels, $f \in \mathcal{L}(E, F)$ et $g \in \mathcal{L}(F, G)$.

(i) $g \circ f = 0_{\mathcal{L}(E, G)}$ si et seulement si $\operatorname{Im} f \subset \operatorname{Ker} g$.

(ii) Ici, $E = F = G$. Si $f$ et $g$ commutent, alors $\operatorname{Im} g$ et $\operatorname{Ker} g$ sont stables par $f$.

Démonstration

(i) Simple jeu d'écriture: $g \circ f = 0_{\mathscr{L}(E,G)} \quad \Longleftrightarrow \quad \forall x \in E, \quad g(f(x)) = 0_G$ $\Longleftrightarrow \quad \forall y \in \operatorname{Im} f, \quad g(y) = 0_G \quad \Longleftrightarrow \quad \operatorname{Im} f \subset \operatorname{Ker} g.$

(ii) Pour commencer, $\operatorname{Ker} g$ est stable par $f$ car pour tout $x \in \operatorname{Ker} g: g(f(x)) = f(g(x)) = f(0_E) = 0_E$, donc $f(x) \in \operatorname{Ker} g$. Ensuite, $\operatorname{Im} g$ est stable par $f$, car pour tout $y \in \operatorname{Im} g$, $y = g(x)$ pour un certain $x \in E$, donc $f(y) = f(g(x)) = g(f(x)) \in \operatorname{Im} g$.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie et $f \in \mathcal{L}(E)$. Si $f^3 = 0_{\mathcal{L}(E)}$, alors $\operatorname{rg}(f) + \operatorname{rg}(f^2) \leqslant \dim E$.

Démonstration L'égalité $f \circ f^2 = 0_{\mathcal{L}(E)}$ montre que $\operatorname{Im} f^2 \subset \operatorname{Ker} f$, et donc en particulier que $\operatorname{rg}(f^2) \leqslant \dim \operatorname{Ker} f$. Ainsi, d'après le théorème du rang à $f$, $E$ étant de dimension finie : $\dim E = \dim \operatorname{Ker} f + \operatorname{rg}(f) \geqslant \operatorname{rg}(f) + \operatorname{rg}(f^2)$.

Ci-dessous, la notion d'indice et la décomposition de Fitting sont hors programme, mais ce sont de grands classiques!

Théorème (Noyaux itérés, images itérées et décomposition de Fitting) Soient $E$ un $\mathbb{K}$-espace vectoriel de dimension finie et $f \in \mathcal{L}(E)$.

(i) Noyaux itérés : La suite $(\text{Ker } f^k)_{k \in \mathbb{N}}$ est croissante. Plus précisément, elle croît strictement pendant un certain temps, puis stationne. Le plus petit entier $p \in [[1, n]]$ pour lequel $\text{Ker } f^p = \text{Ker } f^{p+1}$ est appelé l'indice de $f$.

(ii) Images itérées : La suite $(\text{Im } f^k)_{k \in \mathbb{N}}$ est décroissante. Plus précisément, elle est strictement décroissante jusqu'au rang $p$, puis constante.

(iii) Décomposition de Fitting de $E$ par rapport à $f: E = \text{Im } f^p \oplus \text{Ker } f^p$.

En outre, $f|_{\text{Im } f^p}$ est un automorphisme de $\text{Im } f^p$ et $f|_{\text{Ker } f^p}$ est un endomorphisme nilpotent de $\text{Ker } f^p$.

Attention, l'indice $p$ de $f$ est supérieur à 1 par définition, il ne vaut jamais 0. Pourtant, si $f$ est injectif, alors $\operatorname{Ker} f^k = \{0_E\}$ pour tout $k \in \mathbb{N}$, donc $\operatorname{Ker} f^0 = \operatorname{Ker} f^1$. La suite $(\operatorname{Ker} f^k)_{k \in \mathbb{N}}$ a beau stationner dès le rang 0, on considère quand même que $p = 1$.

<!-- p. 16 -->

Démonstration

(i) Soit $k \in \mathbb{N}$. Montrons que $\operatorname{Ker} f^k \subset \operatorname{Ker} f^{k+1}$. Pour tout $x \in \operatorname{Ker} f^k: f^{k+1}(x) = f(f^k(x)) = f(0\_E) = 0\_E$, donc $x \in \operatorname{Ker} f^{k+1}$. Montrons maintenant l'existence du rang $p$.

— Si $f$ est injectif, $f^2$ l'est aussi, donc $\operatorname{Ker} f = \operatorname{Ker} f^2 = \{0\_E\}$. Le plus petit entier cherché existe et vaut 1.

— Supposons $f$ non injectif, i.e. dim $\operatorname{Ker} f > 0$. Comme toute partie non vide de $\mathbb{N}$ possède un plus petit élément, il nous suffit de montrer l'existence d'un entier $k \in [[1, n]]$ pour lequel $\operatorname{Ker} f^k = \operatorname{Ker} f^{k+1}$. Or par l'absurde, si $\operatorname{Ker} f^k \neq \operatorname{Ker} f^{k+1}$ pour tout $k \in [[1, n]]$, alors par croissance de la suite des noyaux itérés: $0 < \dim \operatorname{Ker} f < \dim \operatorname{Ker} f^2 < \ldots < \dim \operatorname{Ker} f^{n+1}$, donc $\dim \operatorname{Ker} f^{n+1} \geqslant n + 1 > \dim E - \text{contradiction}$.

Montrons enfin par récurrence que $\operatorname{Ker} f^k = \operatorname{Ker} f^p$ pour tout $k \geqslant p$, i.e. que $\operatorname{Ker} f^k \subset \operatorname{Ker} f^p$ par croissance.

Initialisation: $\operatorname{Ker} f^p \subset \operatorname{Ker} f^p$.

Hérédité: Soit $k \geqslant p$. Si $\operatorname{Ker} f^k \subset \operatorname{Ker} f^p$, alors pour tout $x \in \operatorname{Ker} f^{k+1}: f(x) \in \operatorname{Ker} f^k \stackrel{\mathrm{HDR}}{\subset} \operatorname{Ker} f^p$, donc $f^{p+1}(x) = 0\_E$, i.e. $x \in \operatorname{Ker} f^{p+1} = \operatorname{Ker} f^p$, et cela montre bien que $\operatorname{Ker} f^{k+1} \subset \operatorname{Ker} f^p$.

(ii) Soit $k \in \mathbb{N}$. Montrons que $\operatorname{Im} f^{k+1} \subset \operatorname{Im} f^k$. Pour tout $y \in \operatorname{Im} f^{k+1}, y = f^{k+1}(x)$ pour un certain $x \in E$, donc $y = f^k(f(x)) \in \operatorname{Im} f^k$.

Ensuite, $\dim \operatorname{Im} f^k = \dim E - \dim \operatorname{Ker} f^k$ pour tout $k \in \mathbb{N}$ d'après le théorème du rang, donc la stationnarité après croissance stricte de $(\operatorname{Ker} f^k)\_{k \in \mathbb{N}}$ se traduit en stationnarité après décroissance stricte sur $(\operatorname{Im} f^k)\_{k \in \mathbb{N}}$.

(iii) D'après le théorème du rang, il suffit de montrer que $\operatorname{Ker} f^p$ et $\operatorname{Im} f^p$ sont en somme directe. Or pour tout $x \in \operatorname{Ker} f^p \cap \operatorname{Im} f^p, x = f^p(t)$ pour un certain $t \in E,$ donc $f^{2p}(t) = f^p(x) = 0\_E,$ donc $t \in \operatorname{Ker} f^{2p} = \operatorname{Ker} f^p$ car $2p \geqslant p, t$ enfin $x = f^p(t) = 0\_E$.

Observons à présent que $f$ et $f^p$ commutent, donc $\operatorname{Im} f^p$ et $\operatorname{Ker} f^p$ sont stables par $f$. Ainsi, $f|\_{\operatorname{Ker} f^p}$ et $f|\_{\operatorname{Im} f^p}$ sont des endomorphismes. Ensuite, pour tout $x \in \operatorname{Ker} f^p: (f|\_{\operatorname{Ker} f^p})^p(x) = f^p(x) = 0\_E,$ donc $f|\_{\operatorname{Ker} f^p}$ est nilpotent. Enfin: $\operatorname{Ker} f|\_{\operatorname{Im} f^p} = \operatorname{Im} f^p \cap \operatorname{Ker} f < \operatorname{Im} f^p < \operatorname{Ker} f^p = 0\_E$, donc $|Im\_{f^p}| > 0\_E, |Im\_{f^p}| > 0\_E, |Im\_{f^p}| > 0\_E, |Im\_{f^p}| > 0\_E, |Im\_{f^p}| > 0\_E, |Im\_{f^p}| > 0\_E, |Im\_{f^p}| > 0\_E, |Im\_{f^p}| > 0\_E, |Im\_{f^p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p)| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| = 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > 0\_E, |Im\_{g,p}| > m\_n!^\prime$

En dimension infine, la suite des noyaux reste croissante et celles des images décroissante, mais on ne ne de plus en général. Par exemple, en notant $D$ l'endomorphisme $P \longmapsto P'$ sur $K[X] , K\_R D^k = K\_{k-1}[X] et [ ]$ pour tout $k\in\mathbb{N},\;donc(\operatorname{Ker}\ D^k)\_ {k\in\mathbb{N}}\;est\ strictement\;croissante\;alors\;que(\operatorname{Im}\ D^k)\_ {k\in\mathbb{N}}\;est\ constante.

$$
D^{k} = \mathbb {K} [ X ]
$$

Théorème (Deux propriétés des endomorphismes nilpotents) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $f \in \mathcal{L}(E)$ nilpotent.

(i) Noyau et image: Si $E \neq \{0_{E}\}$, alors Ker $f \neq \{0_{E}\}$ et Im $f \neq E$.

(ii) Indice : Si $E$ est de dimension finie $n$, l'indice de nilpotence de $f$ coïncide avec son indice au sens de la décomposition de Fitting. En particulier, l'indice de nilpotence de $f$ est inférieur à $n$ et $f^n = 0_{\mathcal{L}(E)}$.

Démonstration Notons p l'indice de nilpotence de f.

(i) Par contraposition, si $\operatorname{Ker} f = \{0_E\}$, alors $f$ est injectif, donc $f^p = 0_{\mathscr{L}(E)}$ aussi, donc $E = \operatorname{Ker} f^p = \{0_E\}$. De même, si $\operatorname{Im} f = E$, alors $f$ est surjectif, donc $f^p = 0_{\mathscr{L}(E)}$ aussi, donc $E = \operatorname{Im} f^p = \{0_E\}$.

(ii) Pour commencer, $\operatorname{Ker} f^{p-1} \neq \operatorname{Ker} f^p = \operatorname{Ker} f^{p+1} = E$ car $f^p = 0_{\mathscr{L}(E)}$ et $f^{p-1} \neq 0_{\mathscr{L}(E)}$, donc $p$ est l'indice de $f$ au sens de Fitting. En particulier, $p \leqslant n$ donc $\operatorname{Ker} f^n = \operatorname{Ker} f^p = E$, autrement dit $f^n = 0_{\mathscr{L}(E)}$.

Example Soit $A \in \mathcal{M}_n(\mathbb{K})$. Si $A$ est nilpotente, alors $A^n = 0$.

Démonstration Pour tout $k \in \mathbb{N}^*: \widehat{A}^k = \widehat{A}^k$, donc si $A$ est nilpotente, $\widehat{A}$ l'est aussi, donc $\widehat{A^n} = \widehat{A}^n = 0_{\mathscr{L}(\mathbb{K}^n)}$ d'après le théorème précédent. En particulier, en notant $(E_1, \ldots, E_n)$ la base canonique de $\mathbb{K}^n$, $C_j(A^n) = \widehat{A^n}(E_j) = 0$ pour tout $j \in [[1, n]]$, donc $A^n = 0$.

Exemple Il n'existe pas de matrice $M \in \mathcal{M}_{3}(\mathbb{K})$ pour laquelle $M^{2} = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$.

Démonstration La matrice de droite de l'équation, disons $N$, est nilpotente d'indice 3 car $N^{2} \neq 0$ mais $N^{3} = 0$. S'il existe une matrice $M \in \mathcal{M}_{3}(\mathbb{K})$ pour laquelle $M^{2} = N$, $M$ est donc nilpotente d'indice 5 ou 6 car $M^{4} \neq 0$ mais $M^{6} = 0$ — contradiction car l'indice de nilpotence d'une matrice carrée de taille 3 est inférieur à 3.

<!-- p. 22 -->
Exemple Pour tout $n \in N$, pour une raison de dimension, $K_{n}[X]$ est un hyperplan de $K_{n+1}[X]$ et $K^{n} \times \{0\}$ un hyperplan de $K^{n+1}$.

Exemple

- L'ensemble $\left\{(x,y,z,t)\in\mathbb{R}^{4}\mid2x+y=z+t\right\}$ est un sous-espace vectoriel de $\mathbb{R}^{4}$ de dimension $4-1=3$ en tant que noyau de la forme linéaire non nulle $(x,y,z,t)\longmapsto2x+y-z-t$.

## L4 p. 10, lignes 485-726
- ils sont en somme directe car les vecteurs (1,0) et (1,1) ne sont pas proportionnels.

### II Applications linéaires et dimension finie

### 1 Dimension finie et isomorphismes

$$
F = \dim E
$$

Proposition 16. Soit $E$ et $F$ deux $\mathbb{K}$-espaces vectoriels. Si $E$ est de dimension finie, alors $F$ est isomorphe à $E$ si, et seulement si, $F$ est de dimension finie avec $\dim F = \dim E$.

\_Démonstration page 830.

Principe de démonstration. L'image d'une base par un isomorphisme est une base.

<!-- p. 11 -->
Ex. 29. Soit $(a,b)\in\mathbb{K}^{2}$. On considère E l'espace vectoriel des suites à valeurs dans IK vérifiant la relation de récurrence linéaire d'ordre 2 :

$$
\forall n \in \mathbb {N} u_{n + 2} = a u_{n + 1} + b u_{n}.
$$

Pour justifier que $\dim E = 2$, on peut considérer l'application $\varphi: \begin{array}{ccc} E & \longrightarrow & \mathbb{K}^{2} \\ u & \longmapsto & (u_{0}, u_{1}). \end{array}$

En effet, $\varphi$ est linéaire, et elle est bijective car pour tout $(a,b)\in\mathbb{K}^{2}$, il existe une unique suite $(u_{n})_{n\in\mathbb{N}}$ dans $E$ telle que $(u_{0},u_{1})=(a,b)$. Par suite, $\varphi$ est un isomorphisme, ce qui entraîne $\dim E=\dim\mathbb{K}^{2}=2$.

Corollaire 17

Tout $\mathbb{K}$ -espace vectoriel de dimension $n$ est isomorphe à $\mathbb{K}^n$.

Remarque Si E est un K-espace vectoriel de dimension n et si $\mathcal{B} = (e_{1}, \ldots, e_{n})$ est une base de E, alors l'application suivante est un isomorphisme de $K^{n}$ vers E :

$$
\begin{array}{r c l} \mathbb {K}^{n} & \longrightarrow & E \\ (x_{1}, \ldots , x_{n}) & \longmapsto & \sum_{k = 1}^{n} x_{k} e_{k}, \end{array}
$$

dont l'isomorphisme réciproque est l'application qui à un vecteur de $E$ associe la liste de ses coordonnées dans la base $\mathcal{B}$.

### 2 Rang d'une application linéaire, théorème du rang Rang d'une application linéaire

Définition 3

Soit E et F deux K-espaces vectoriels et  $u \in \mathcal{L}(E, F)$.

On dit que u est de rang fini si son image Im u est de dimension finie.

On appelle alors rang de u, et l'on note rg u, la dimension de Im u.

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $u \in \mathcal{L}(E, F)$.

Ex. 30. Si F est de dimension finie, alors u est de rang fini, et l'on a $\operatorname{rg}(u) \leqslant \dim F$, avec égalité si, et seulement si, u est surjective.

Ex. 31. Si E est de dimension finie, alors u est de rang fini, et l'on a $\operatorname{rg}(u) \leqslant \dim E$, avec égalité si, et seulement si, u est injective. En effet, si $(e_{1}, \ldots, e_{n})$ est une base de E, alors $\operatorname{Im} u = \operatorname{Vect}\left(u(e_{1}), \ldots, u(e_{n})\right)$. On a donc $\operatorname{rg} u \leqslant n$, avec égalité si, et seulement si, la famille $(u(e_{1}), \ldots, u(e_{n}))$ est libre, ce qui, puisque $(e_{1}, \ldots, e_{n})$ est une base de E, équivaut à l'injectivité de u.

<!-- p. 12 -->
### Composition d'applications linéaires et rang

### Proposition 18

Soit $E$, $F$ et $G$ des $\mathbb{K}$ -espaces vectoriels, ainsi que $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$

- Si $u$ est un isomorphisme et si $v$ est de rang fini, alors $v \circ u$ est de rang fini, et $\operatorname{rg}(v \circ u) = \operatorname{rg} v$.

- Si $v$ est un isomorphisme et si $u$ est de rang fini, alors $v \circ u$ est de rang fini, et $\operatorname{rg}(v \circ u) = \operatorname{rg} u$.

Démonstration. On a $\operatorname{Im}(v \circ u) = \left\{ v(u(x)) \mid x \in E \right\} = \left\{ v(y) \mid y \in \operatorname{Im} u \right\} = v(\operatorname{Im} u)$.

- Si $u$ est bijective, alors $\operatorname{Im} u = F$ et donc $\operatorname{Im}(v \circ u) = v(F) = \operatorname{Im} v$. D'où $\operatorname{rg}(v \circ u) = \operatorname{rg} v$.

- Si $v$ est bijective, alors $v$ induit un isomorphisme de $\operatorname{Im} u$ sur $v(\operatorname{Im} u)$. Ces deux sous-espaces vectoriels ont donc même dimension, d'où $\operatorname{rg}(v \circ u) = \operatorname{rg} u$.

### Proposition 19

Soit $E$, $F$ et $G$ trois $\mathbb{K}$ -espaces vectoriels ainsi que $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$ deux applications linéaires de rang fini. Alors $v \circ u$ est de rang fini et :

$$
\operatorname{rg} (v \circ u) \leqslant \min (\operatorname{rg} v, \operatorname{rg} u).
$$

.Démonstration page 830.

### Théorème du rang

### Proposition 20

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels, et $u \in \mathcal{L}(E, F)$. Si $S$ est un supplémentaire de $\operatorname{Ker} u$ dans $E$, alors $u$ induit un isomorphisme de $S$ sur $\operatorname{Im} u$.

Démonstration page 830

Principe de démonstration. Considérer l'application linéaire $v: S \longrightarrow \operatorname{Im} u$ $x \longmapsto u(x)$.

Exo
23.10

### Théorème 21 (Théorème du rang ou formule du rang)

Exo 23.11

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels avec $E$ de dimension finie et $u \in \mathcal{L}(E, F)$. Alors $u$ est de rang fini, et l'on a :

Exo 23.12

$$
\dim E = \operatorname{rg} u + \dim (\operatorname{Ker} u).
$$

Démonstration. Comme $E$ est de dimension finie, on peut considérer $S$ un supplémentaire de Ker $u$ dans $E$. D'après la proposition précédente, les sous-espaces vectoriels $S$ et Im $u$ sont isomorphes. Comme $S$ est de dimension finie, Im $u$ l'est aussi et $\dim(\text{Im } u) = \dim S$. Par suite :

$$
\dim E = \dim S + \dim (\operatorname{Ker} u) = \dim (\operatorname{Im} u) + \dim (\operatorname{Ker} u) = \operatorname{rg} u + \dim (\operatorname{Ker} u).
$$

<!-- p. 13 -->
Ex. 32. Soit $n \in \mathbb{N}^{*}$. Considérons l'endomorphisme $\Delta$ de $\mathbb{R}_{n}[X]$ défini par :

$$
\forall P \in \mathbb {R}_{n} [ X ] \quad \Delta (P) = P (X + 1) - P (X).
$$

- Il est évident que $\mathbb{R}_{0}[X] \subset \operatorname{Ker} \Delta$. Montrons l'inclusion réciproque.

Soit donc $P \in \mathbb{R}[X]$ tel que $\Delta(P) = 0$. Alors on a $P(X + 1) = P(X)$ et le polynôme $P(X) - P(0)$ possède une infinité de racines : tous les entiers.

Par suite, il est nul et P est constant. Ainsi, on a $\operatorname{Ker}\Delta = \mathbb{R}_{0}[X]$.

- D'après la formule du rang, on a $\dim \operatorname{Im} \Delta = n$. Comme $\operatorname{Im} \Delta$ est évidemment incluse dans $\mathbb{R}_{n-1}[X]$ (car les polynômes $P(X)$ et $P(X+1)$ ont le même coefficient en $X^n$ ), on en déduit, par égalité des dimensions, que $\operatorname{Im} \Delta = \mathbb{R}_{n-1}[X]$.

### 3 Isomorphismes et endomorphismes en dimension finie

Théorème 22

Soit E et F deux K-espaces vectoriels de même dimension finie. Étant donné  $u \in \mathcal{L}(E, F)$, les trois assertions suivantes sont équivalentes :

(i) u est injective, (ii) u est surjective, (iii) u est bijective.

Démonstration. Il suffit de montrer que (i) et (ii) sont équivalentes. D'après le théorème du rang et par égalité des dimensions de E et de F, on a :

$$
\operatorname{rg} u + \dim (\operatorname{Ker} u) = \dim E = \dim F.\tag{★}
$$

$(\star)$

- Si $u$ est injective, alors $\dim(\text{Ker } u) = 0$, et $(\star)$ donne $\text{rg } u = \dim F$, i.e. $u$ surjective.

- Si $u$ est surjective, alors $\operatorname{rg}(u) = \dim F$, et $(\star)$ donne $\dim(\operatorname{Ker} u) = 0$, i.e. $u$ injective.

### Point méthode

Sous les hypothèses du théorème précédent, on montre le plus souvent l'injectivité pour en déduire la bijectivité (et donc que u est un isomorphisme de E vers F).

Polynômes interpolateurs de Lagrange Montrons que, pour tout $(y_{1},\ldots,y_{n})\in\mathbb{K}^{n}$, il existe un unique $P\in\mathbb{K}_{n-1}[X]$ tel que :

$$
\forall i \in [ [ 1, n ] ] \quad P (x_{i}) = y_{i}.
$$

Pour cela, considérons l'application $\varphi : \mathbb{K}_{n-1}[X] \longrightarrow \mathbb{K}^n$

$$
P \longmapsto \left(P (x_{1}), \dots , P (x_{n})\right).
$$

- L'application $\varphi$ est clairement linéaire.

- Elle est injective : en effet, si $P \in \operatorname{Ker} \varphi$, alors le polynôme $P$ possède $n$ racines distinctes et, comme $P \in \mathbb{IK}_{n-1}[X]$, on en déduit $P = 0$.

- Comme $\dim \mathbb{K}_{n-1}[X] = n = \dim \mathbb{K}^n$, l'application linéaire $\varphi$ est donc bijective, ce qui prouve le résultat souhaité.

<!-- p. 14 -->
### Chapitre 23. Dimension finie

### Corollaire 23

Si $u$ est un endomorphisme d'un espace vectoriel de dimension finie, il est équivalent de dire que $u$ est injectif, que $u$ est surjectif ou que $u$ est bijectif (ou encore que $u$ est un automorphisme de $E$ ).

Attention Le résultat précédent n'est valable qu'en dimension finie. Si un $\mathbb{K}$ -espace vectoriel $E$ n'est pas de dimension finie :

- un endomorphisme de $E$ peut être injectif sans être surjectif;

- un endomorphisme de $E$ peut être surjectif sans être injectif.

Ex. 33. L'endomorphisme $u: \mathbb{K}[X] \longrightarrow \mathbb{K}[X]$ est injectif mais non surjectif. En effet : $P \longmapsto XP$

- si $P \in \operatorname{Ker} u$ vérifie donc $XP = 0$, alors, par intégrité de $\mathbb{IK}[X]$ (cf. page 707), on a $P = 0$ ; d'où l'injectivité de $u$ ;

- en revanche, $u$ n'est pas surjectif, car tout polynôme de la forme $XP$ possède 0 comme racine, ce qui n'est pas le cas, par exemple, du polynôme constant 1.

Ex. 34. L'endomorphisme $v: \mathbb{K}[X] \longrightarrow \mathbb{K}[X]$ est surjectif mais non injectif. En effet : $P \longmapsto P'$

- l'endomorphisme $v$ est surjectif, puisque tout polynôme $P = \sum_{k=0}^{n} a_k X^k$ a au moins un

antécédent par $v$, par exemple $\sum_{k=0}^{n}\frac{a_k}{k+1}X^{k+1}$ ;

- en revanche, Ker $v$ contient le polynôme non nul 1, donc $v$ n'est pas injectif.

### Çorollaire 24

Supposons $E$ de dimension finie. Soit $u$ un endomorphisme de $E$. Alors les assertions suivantes sont équivalentes : (i) $u$ est inversible (i.e. $u$ est un automorphisme de $E$); (ii) $u$ est inversible à gauche (i.e. il existe $v \in \mathcal{L}(E)$ tel que $v \circ u = \mathrm{Id}_E$); (iii) $u$ est inversible à droite (i.e. il existe $v \in \mathcal{L}(E)$ tel que $u \circ v = \mathrm{Id}_E$). Démonstration page 830

Principe de démonstration. Les relations $v \circ u = \mathrm{Id}_E$ et $u \circ v = \mathrm{Id}_E$ entraînent respectivement l'injectivité et la surjectivité de $u$.

### 4 Dimension de $\mathcal{L}(E,F)$

Concernant le résultat suivant, nous nous contentons dans ce chapitre de l'énoncer, sans en faire sa démonstration : celle-ci sera faite lors du chapitre suivant « Représentation matricielle » qui offre un cadre plus agréable (cf. corollaire 3 de la page 845).

### Théorème 25

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie. Alors le $\mathbb{K}$ -espace vectoriel $\mathcal{L}(E,F)$ est de dimension finie et l'on a :

$$
\dim \mathcal {L} (E, F) = \dim (E) \times \dim (F).
$$

<!-- p. 15 -->
## Démonstrations

Proposition 1 Notons $\Omega$ l'ensemble des sous-familles libres de $\mathcal{G}$ contenant $\mathcal{F}$. Il s'agit de montrer qu'il existe une famille $\mathcal{A} \in \Omega$ telle que $\mathcal{A}$ soit une base de $E$.

- L'ensemble $\Gamma = \{\text{card } \mathcal{A} \mid \mathcal{A} \in \Omega\}$ est une partie de IN, non vide (car card $\mathcal{F} \in \Gamma$ ) et majoré (par card $\mathcal{G}$ ). Par suite, $\Gamma$ admet un plus grand élément, que nous notons $p$.

## L4 p. 17, lignes 864-926
\mathrm{n} (F \cap G) = \dim F + \dim G - \dim (F + G) = 0
$$

et donc $F \cap G = \{0\}$, ce qui entraîne (i).

<!-- p. 18 -->
### Chapitre 23. Dimension finie

### Proposition 16

- S'il existe un isomorphisme $u$ de $E$ dans $F$ et si $(e_i)_{1 \leqslant i \leqslant n}$ est une base de $E$, alors, d'après le corollaire 25 de la page 796, la famille $(u(e_i))_{1 \leqslant i \leqslant n}$ est une base de $F$, donc $F$ est de dimension finie $n$.

- Supposons $\dim E = \dim F = n$. Soit $(e_i)_{1 \leqslant i \leqslant n}$ une base de $E$ et $(f_i)_{1 \leqslant i \leqslant n}$ une base de $F$. Il existe une (unique) application linéaire $u$ de $E$ dans $F$ telle que :

$$
\forall i \in [ [ 1, n ] ] \quad u (e_{i}) = f_{i}.
$$

Comme $\left(u(e_i)\right)_{1\leqslant i\leqslant n}$ est une base de $F$, d'après le corollaire 25 de la page 796, l'application linéaire $u$ est un isomorphisme de $E$ dans $F$.

Proposition 19 On a :

$$
\operatorname{Im} (v \circ u) = v \bigl (u (E) \bigr) \subset v (F) = \operatorname{Im} v.
$$

- Comme $\operatorname{Im}(v \circ u) \subset \operatorname{Im} v$, l'application $v \circ u$ est de rang fini et $\operatorname{rg}(v \circ u) \leqslant \operatorname{rg} v$.

- Comme $\operatorname{Im}(v \circ u) = v(u(E)) = v(\operatorname{Im} u)$, on a :

$$
\operatorname{rg} (v \circ u) = \dim v (\operatorname{Im} u) \leqslant \dim \operatorname{Im} u = \operatorname{rg} u,
$$

l'inégalité précédente provenant du fait que si $(f_{1},\ldots,f_{p})$ est une base de Im u, alors la famille $(v(f_{1}),\ldots,v(f_{p}))$ est une famille génératrice de $v(\text{Im } u)$.

### Proposition 20

Comme, pour tout $x \in E$, on a $u(x) \in \operatorname{Im} u$, on peut considérer v : $S \longrightarrow \operatorname{Im} u$ $x \longmapsto u(x).$

L'application v est évidemment linéaire puisque u l'est ; montrons qu'elle est bijective.

- Injectivité. Le noyau de $v$ est :

$$
\operatorname{Ker} v = \left\{x \in S: u (x) = 0 \right\} = S \cap \operatorname{Ker} u.
$$

Comme S et Ker u sont en somme directe, on a $S \cap \operatorname{Ker} u = \{0\}$ ; par suite, v est injective.

- Surjectivité. Soit $y \in \operatorname{Im} u$. Alors il existe $x \in E$ tel que $y = u(x)$. Puisque $E = S \oplus \operatorname{Ker} u$, il existe $(s, h) \in S \times \operatorname{Ker} u$ tel que $x = s + h$. On a alors :

$$
y = u (x) = u (s) + \underbrace {u (h)}_{= 0} = u (s).
$$

Puisque $s \in S$, il s'agit d'un antécédent de $y$ par $v$, ce qui montre la surjectivité de $v$. Par suite, $v$ est un isomorphisme de $S$ sur $\operatorname{Im} u$.

### Corollaire 24 Les implications $(i) \Longrightarrow (ii)$ et $(i) \Longrightarrow (iii)$ sont immédiates.

(ii) $\Longrightarrow$ (i) Supposons qu'il existe $v \in \mathcal{L}(E)$ tel que $v \circ u = \operatorname{Id}_E$ et montrons que u est inversible. Puisque u est un endomorphisme d'un IK-espace vectoriel de dimension finie, prouver son injectivité suffit. Soit $x \in \operatorname{Ker} u$. Alors, par linéarité de v, on a $(v \circ u)(x) = 0$ donc x = 0 puisque $v \circ u = \operatorname{Id}_E$. D'où l'injectivité de u.

(iii) $\Longrightarrow$ (i) Supposons qu'il existe $v \in \mathcal{L}(E)$ tel que $u \circ v = \operatorname{Id}_E$, et montrons que u est inversible. Puisque u est un endomorphisme d'un IK-espace vectoriel de dimension finie, prouver sa surjectivité suffit. C'est le cas puisque, pour tout $x \in E$, on a $x = (u \circ v)(x) = u(v(x))$.

## L5 p. 2, lignes 80-100
Proposition 18.8.— Formule de Grassmann —. Soit F et G deux sous-espaces d'un espace E de dimension finie. Alors F, G, $F \cap G$ et $F + G$ sont de dimensions finies et :

$\dim (F + G) = \dim F + \dim G - \dim (F \cap G)$

Théorème 18.9.— Caractérisation des supplémentaires en dimension finie —. Soit $F$ et $G$ deux sous-espaces d'un espace $E$ de dimension finie. Alors

$F$ et $G$ sont supplémentaires si et seulement si $\left\{ \begin{array}{ll}\bullet & F\cap G = \{0_E\} \\ \bullet & \dim F + \dim G = \dim E \end{array} \right.$

Proposition 18.10.— Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions finies.

- L'espace produit $E \times F$ est de dimension finie et $\dim (E \times F) = \dim E + \dim F$.

- L'espace $\mathcal{L}(E,F)$ est un espace vectoriel de dimension finie et $\dim \mathcal{L}(E,F) = \dim (E)\times$ $\dim (F)$. En particulier: $\dim \mathcal{L}(E) = (\dim (E))^2$.

<!-- p. 3 -->
### Applications linéaires en dimension finie

### Construction d'applications linéaires

Théorème 18.11.— Soit E et F deux espaces vectoriels sur le corps K. On suppose que E est de dimension finie. On note  $\mathcal{B}=(e_{1},e_{2},\ldots,e_{p})$  une base de E.

## L5 p. 3, lignes 109-141
Proposition 18.12.— Soit E et F deux K-espaces vectoriels, avec E de dimension finie, une base  $\mathcal{B} = (e_{1}, \ldots, e_{p})$  de E et  $f \in \mathcal{L}(E, F)$  une application linéaire. On note  $f(\mathcal{B}) = (f(e_{1}), \ldots, f(e_{p}))$  l'image de la base B par f. Alors:

- f est injective si et seulement si la famille  $f(\mathcal{B})$  est libre;

- f est surjective si et seulement si la famille  $f(\mathcal{B})$  est génératrice dans F;

- f est un isomorphisme si et seulement si la famille  $f(\mathcal{B})$  est une base de F.

### Rang d'une application linéaire

Proposition-Définition 18.13.— Soit $f: E \to F$ une application linéaire. On suppose que $E$ est de dimension finie. Alors, Im $f$ de $F$ est un espace vectoriel de dimension finie (même si $F$ n'est pas de dimension finie). On appelle rang de $f$, la dimension de Im $f$. On note Rg $f = \dim \operatorname{Im} f$.

Proposition 18.14.— Soit $f \in \mathcal{L}(E, F)$ une application linéaire, avec $E$ un espace de dimension finie. Alors, pour toute famille génératrice $(e_i)_{i \in I}$ de $E$, la famille $(f(e_i))_{i \in I}$ est une famille génératrice de l'espace $\operatorname{Im} f$.

Théorème 18.15.— Théorème du rang —. Soit E et F deux espaces vectoriels, avec E de dimension finie. Soit $f: E \rightarrow F$ une application linéaire. Alors :

$\dim E = \dim \operatorname{Ker} f + \dim \operatorname{Im} f$

Corollaire 18.16.— Soit E et F deux espaces vectoriels, avec E de dimension finie. Si $f: E \to F$ est un isomorphisme, alors F est de dimension finie et dim F = dim E.

### Théorème 18.17.— Caractérisation des isomorphismes en dimension finie —.

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de même dimension finie et $f \in \mathcal{L}(E, F)$ une application linéaire. Les assertions suivantes sont équivalentes :

$f$ est bijective $\iff f$ est injective $\iff f$ est surjective

<!-- p. 4 -->
### Équations linéaires

Définition : On appelle équation linéaire, une équation de la forme $f(x) = y_0$, où $f: E \to F$ est une application linéaire entre deux $\mathbb{K}$ -espaces vectoriels, $y_0$ est un vecteur de $F$ et $x \in E$ est l'inconnue de l'équation.

Si p et n sont deux entiers naturels, on appelle système d'équations linéaires de n équations à p inconnues $x_{1}, \cdots, x_{p}$, toute équation de la forme :

## L5 p. 7, lignes 311-364
- $E = \mathbb{K}_n[X]$ est de dimension finie $n + 1$. Une base de $E$ est donnée par $\mathcal{B} = (1, X, X^2, \ldots, X^n)$. $\mathcal{B}$ est appelée la base canonique de $\mathbb{K}_n[X]$.

Remarque : dans $\mathbb{K}[X]$, la famille $(X^{k})_{k\in\mathbb{N}}$ forme également une base. Comme cette famille est infinie, $\mathbb{K}[X]$ est de dimension infinie.

- $E = \mathcal{M}_{n,p}(\mathbb{K})$ est de dimension finie $n \times p$. En effet, les $np$ matrices élémentaires ( $E_{i,j}$ ) forment une base de $M_{n,p}(\mathbb{K})$ appelée base canonique de $\mathcal{M}_{n,p}(\mathbb{K})$.

<!-- p. 8 -->
Méthode 18.5.— Comment calculer la dimension d'un espace vectoriel E
Pour montrer que E est de dimension finie et calculer sa dimension, on peut parfois utiliser des opérations. C'est notamment le cas lorsque :

▶ E est un produit cartésien : $\dim(E_{1} \times E_{2}) = \dim(E_{1}) + \dim(E_{2})$ ;

▶ E est une somme directe : $\dim(E_{1} \oplus E_{2}) = \dim(E_{1}) + \dim(E_{2})$ ;

▶ E est une intersection $\dim(E_{1} \cap E_{2}) = \dim(E_{1}) + \dim(E_{2}) - \dim(E_{1} \cap E_{2})$.

Mais on utilise le plus souvent l'une des méthodes suivantes :

▶ Déterminer une base B de E. Alors dim E est égal au nombre de vecteurs de B;

- Construire un isomorphisme entre $E$ et un espace vectoriel de référence $F$ et conclure que $E$ est de dimension finie et $\dim E = \dim F$.

### Mise en œuvre : exercice 18.4, exercice 18.5

Exemple : pour illustrer la dernière méthode considérons l'ensemble $\mathcal{F}$ des suites réelles $(u_n)_{n\in\mathbb{N}}$ telles que $\forall n\in\mathbb{N}$, $u_{n+2}=u_{n+1}+u_n$ et montrons que $\mathcal{F}$ est un plan vectoriel.

- On vérifie d'abord que $\mathcal{F}$ est un sous-espace vectoriel du $\mathbb{R}$ -espace $\mathbb{R}^{\mathbb{N}}$ des suites réelles (on ne détaille pas cette étape).

- Il est par ailleurs clair qu'une suite $(u_n)_{n\in \mathbb{N}}$ de l'ensemble $\mathcal{F}$ est uniquement déterminée par ses deux premiers termes $u_0$ et $u_1$ (pour s'en convaincre, faire une récurrence faisant intervenir les rangs $n$ et $(n + 1)$ ).

- L'application $f: (u_n)_{n \in \mathbb{N}} \mapsto (u_0, u_1)$ est linéaire de $\mathcal{F}$ vers $\mathbb{R}^2$ et la remarque ci-dessus nous apprend que c'est un isomorphisme, car pour tout $(x, y)$ dans $\mathbb{R}^2$, l'équation $f(u) = (x, y)$ d'inconnue $u \in \mathcal{F}$ a une seule solution. Les espaces $\mathcal{F}$ et $\mathbb{R}^2$ ont la même dimension : $\dim \mathcal{F} = 2$.

- On vérifie facilement que si $\lambda$ est une racine réelle du polynôme $P(X) = X^2 - X - 1$, alors la suite géométrique $(\lambda^n)_{n \in \mathbb{N}}$ est un élément de $\mathcal{F}$. Les deux suites $u = \left(\left(\frac{1 + \sqrt{5}}{2}\right)^n\right)_{n \in \mathbb{N}}$ et $v = \left(\left(\frac{1 - \sqrt{5}}{2}\right)^n\right)_{n \in \mathbb{N}}$ sont donc dans $\mathcal{F}$.

- Enfin, si $\alpha \cdot u + \beta \cdot v = 0$ est une combinaison linéaire nulle entre les vecteurs de la famille $(u, v)$, alors: $\forall n \in \mathbb{N}, \quad \alpha \cdot \left( \frac{1 + \sqrt{5}}{2} \right)^n + \beta \cdot \left( \frac{1 - \sqrt{5}}{2} \right)^n = 0$.

En particulier, en prenant n = 0 et n = 1, on obtient $\alpha + \beta = 0$ et $\alpha - \beta = 0$, d'où il découle que $\alpha = \beta = 0$. Ainsi, la famille $(u, v)$ est libre à deux vecteurs dans un espace de dimension 2 : c'est une base!

- Résultat des courses : tout élément $(w_{n})_{n\in \mathbb{N}}$ de $\mathcal{F}$ est de la forme :

$$
\forall n \in \mathbb {N}, w_{n} = \alpha \cdot \left(\frac {1 + \sqrt {5}}{2}\right)^{n} + \beta \cdot \left(\frac {1 - \sqrt {5}}{2}\right)^{n},
$$

avec deux constantes réelles $\alpha$ et $\beta$ déterminées par $w_{0}$ et $w_{1}$.

<!-- p. 9 -->
### Sous-espaces supplémentaires

☐ Méthode 18.6.— Comment montrer que $E = F \oplus G$

Soit E un espace vectoriel de dimension finie, F et G deux sous-espaces. Pour montrer que F et G sont supplémentaires, on peut :

## L5 p. 9, lignes 416-558
3 On peut donc poser $D = \text{Vect}(u_{3})$. Cette droite vectorielle est un supplémentaire de H :

$$
\mathbb {R}^{3} = H \oplus D.
$$

<!-- p. 10 -->
### Applications linéaires en dimension finie

Avant toute étude d'une application linéaire $f: E \to F$ entre espaces vectoriels de dimensions finies, vous devez penser à la formule du rang, absolument incontournable dans ce contexte. Grâce à ce théorème, on obtient ainsi de nouvelles méthodes pour des problèmes déjà abordés au chapitre précédent.

### Image et noyau d'une application linéaire

☐ Méthode 18.8.— Comment déterminer image et noyau de f

Soit  $f \in \mathcal{L}(E, F)$  une application linéaire définie sur un espace vectoriel de dimension finie n rapporté à une base  $\mathcal{B} = (e_1, \ldots, e_n)$.

- Pour déterminer Ker f

☐ Soit  $x \in E$, décomposé dans la base B sous la forme  $x = x_1 \cdot e_1 + \cdots + x_n \cdot e_n$. On traduit l'équation vectorielle  $f(x) = 0_F$  sous la forme d'un système d'équations linéaires.

☐ On résout ce système par la méthode de Gauss pour en déduire une base  $\mathcal{L} = (u_1, \ldots, u_p)$  de Ker f (méthode 18.4). En particulier, on obtient également dim Ker f = p

- Pour déterminer Im f. On sait d'une part, qu'elle est engendrée par les images des vecteurs de B :

Im  $f = \text{Vect}(f(e_1), \ldots, f(e_n))$

D'autre part, d'après la formule du rang que Im f est de dimension n - p. On obtient une base de Im f en choisissant n - p vecteurs linéairement indépendants parmi  $f(e_1), \ldots, f(e_n)$.

### Mise en œuvre : exercice 18.8

Exemple : déterminons l'image et le noyau de l'endomorphisme $f$ de $\mathbb{R}^{3}$, défini pour tout $x = (x_{1}, x_{2}, x_{3})$ par

$$
f (x_{1}, x_{2}, x_{3}) = (-x_{1} + x_{2} + x_{3}, 3 x_{1} - 2 x_{2} - 4 x_{3},-2 x_{1} + x_{2} + 3 x_{3}).
$$

- Soit $x = (x_{1}, x_{2}, x_{3}) \in \mathbb{R}^{3}$.

$$
\begin{array}{r c l} x \in \operatorname{Ker} f & \Longleftrightarrow & f (x_{1}, x_{2}, x_{3}) = (0, 0, 0) \\ & \Longleftrightarrow & \left\{ \begin{array}{r c l} - x_{1} + x_{2} + x_{3} & = & 0 \\ 3 x_{1} - 2 x_{2} - 4 x_{3} & = & 0 \\ -2 x_{1} + x_{2} + 3 x_{3} & = & 0 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{r c l} - 1 x_{1} + x_{2} + x_{3} & = & 0 \\ 1 x_{2} - x_{3} & = & 0 \\ 0 & = & 0 \end{array} \right. \end{array}
$$

Ce système est de rang 2, il y a une variable libre, $x_3$. On la passe au second membre et on résout par remontée. Il vient $x = (x_1, x_2, x_3) \in \operatorname{Ker} f$ si et seulement si $x_1 = 2x_3$ et $x_2 = x_3$, soit $(x_1, x_2, x_3) = (2x_3, x_3, x_3) = x_3 \cdot (2, 1, 1)$. Le noyau de $f$ est donc la droite vectorielle engendrée par $(2, 1, 1)$ donc $\dim \operatorname{Ker} f = 1$, donc $\dim \operatorname{Im} f = \operatorname{Rg} f = 2$.

- L'image de $f$ est le plan vectoriel engendré par $f(1,0,0) = (-1,3,-2)$, $f(0,1,0) = (1,-2,1)$ et $f(0,0,1) = (1,-4,3)$. Une base de $\operatorname{Im} f$ est donc donnée par $((-1,3,-2),(1,-2,1))$ car c'est une famille libre maximale de $\operatorname{Im} f$.

<!-- p. 11 -->
### Isomorphismes d'espaces vectoriels de dimension finie

Méthode 18.9.— Comment montrer que $f \in \mathcal{L}(E, F)$ est un isomorphisme. Soit $f \in \mathcal{L}(E, F)$ une application linéaire entre deux espaces vectoriels de dimensions finies. La caractérisation des isomorphismes en dimension finie est incontournable. Pour prouver que $f$ est un isomorphisme de $E$ sur $F$.

1 On vérifie que $\dim E = \dim F$ (sinon, il ne peut exister d'isomorphisme de E sur F!)

② On montre que $f: E \to F$ est injective (en vérifiant que son noyau est réduit à $\{0_{E}\}$ ).

3 On peut conclure à l'aide du théorème 18.17.

Mise en œuvre : exercice 18.13

Exemple : soit $E = \mathbb{R}_{n}[X]$ $\Phi$ l'application qui à tout polynôme $P$ de $\mathbb{R}_{n}[X]$ associe le polynôme $\Phi(P)$ défini par $\Phi(P)(X) = P(X + 1) + P(X)$. Montrons que $\Phi$ est un automorphisme de $E$.

☐ Montrons que $\Phi$ est un endomorphisme de E.

- On vérifie tout d'abord que $\Phi$ est une application linéaire :

Spot $(P, Q) \in E^2$, $(\lambda, \mu) \in \mathbb{R}^2$. On a

$$
\begin{array}{r c l} \Phi (\lambda \cdot P + \mu \cdot Q) (X) & = & (\lambda \cdot P + \mu \cdot Q) (X + 1) + (\lambda \cdot P + \mu \cdot Q) (X) \\ & = & \lambda \cdot P (X + 1) + \mu \cdot Q (X + 1) + \lambda \cdot P (X) + \mu \cdot Q (X) \\ & = & \lambda [ P (X + 1) + P (X) ] + \mu [ Q (X + 1) + Q (X) ] \end{array}
$$

Ainsi $\Phi(\lambda \cdot P + \mu \cdot Q) = \lambda \Phi(P) + \mu \Phi(Q)$. $\Phi$ est bien linéaire.

- De plus, pour tout $P \in \mathbb{R}_n[X]$, $\Phi(P) \in \mathbb{R}_n[X]$. Plus précisément, on vérifie aisément que pour tout polynôme $P \in \mathbb{R}_n[X]$, $\Phi(P)$ a le même degré que $P$.

$\boxed{1}$ Déterminons le noyau de $\Phi$. Soit $P \in E$, tel que $\Phi(P) = 0_{\mathbb{R}_n[X]}$. Comme $P$ et $\Phi(P)$ ont même degré, une solution de cette équation a pour degré $-\infty$ (le degré du polynôme nul). Ainsi, $P$ est nécessairement le polynôme nul. Par conséquent $\text{Ker } \Phi = \{0_{\mathbb{R}_n[X]}\}$. $\Phi$ est donc injectif.

② On peut conclure à l'aide du théorème 18.17 que $\Phi: E \to E$ est un automorphisme de $E$.

### Équations linéaires

### Méthode 18.10.— Comment résoudre une équation linéaire

Étant donné une équation de la forme $f(x)=a$, avec $f:E\to F$ une application linéaire et $a\in F$, le principe de résolution est toujours le même :

① Trouver une solution particulière $x_{0}$ à l'équation ; lorsque ceci est impossible, l'équation n'admet aucune solution.

[2] Résoudre alors l'équation $f(x) = a \iff f(x) = f(x_0) \iff f(x - x_0) = 0 \iff x - x_0 \in \operatorname{Ker} f$ en détaillant le noyau $\operatorname{Ker} f$.

3 Les solutions sont la somme d'une solution particulière $x_0$ avec les solutions à l'équation $f(u) = 0$.

Mise en œuvre : exercice 18.14

<!-- p. 12 -->
Exemple : résolvons dans $\mathbb{R}[X]$ l'équation $P(X+1)=X\cdot P'(X)+1$.

Posons l'application $f: \begin{array}{ccc} \mathbb{R}[X] & \to & \mathbb{R}[X] \\ P(X) & \mapsto & P(X + 1) - X \cdot P'(X) \end{array}$. Il est clair que cette application

est linéaire. L'équation à résoudre se transforme donc en l'équation :

$$
f (P) = 1, \text { d'inconnue } P (X) \in \mathbb {R} [ X ].
$$

On est en présence d'une équation affine.

1 Recherche d'une solution particulière : une solution évidente est le polynôme $P(X)=1$ 2 Calcul de $\operatorname{Ker} f$ :

Soit $P_{0}(X)$ dans $\operatorname{Ker} f$. On désigne par $d$ un entier strictement positif et supérieur ou égal à $\deg(P_{0})$ de sorte que l'application :

$$
\begin{array}{r c l} f_{d}: \mathbb {R}_{d} [ X ] & \to & \mathbb {R}_{d} [ X ] \\ P (X) & \mapsto & P (X + 1) - X \cdot P^{\prime} (X) \end{array}
$$

est bien définie puisque si $P(X)$ est de degré inférieur ou égal à $d$, il en est de même de $f_{d}(P)$. De plus, le polynôme $P_{0}(X) \in \mathbb{R}_{d}[X]$ appartient au noyau de $f_{d}$. On vient ainsi de transposer le problème en dimension finie égale à dim $(\mathbb{R}_{d}[X]) = d + 1$.

Étudions l'endomorphisme $f_{d}$ en examinant par exemple l'image par $f_{d}$ de la base canonique $(1, X, \cdots, X^{d})$.

Si l'entier $k$ est fixé entre 0 et $d$, alors on peut appliquer la formule du binôme de Newton dans $\mathbb{R}[X]$, ce qui donne :

$$
f_{d} (X^{k}) = (X + 1)^{k} - k \cdot X^{k} = \sum_{j = 0}^{k - 1} \binom{k}{j} \cdot X^{j} + (1 - k) \cdot X^{k}.
$$

On en déduit que la famille des polynômes $(f_{d}(1), f_{d}(X^{2}), \cdots, f_{d}(X^{d}))$ est à degrés deux à deux distincts, ce qui implique que cette famille est libre. De plus, il s'agit d'une famille de vecteurs dans l'image Im $(f_{d})$. Le rang de l'endomorphisme $f_{d}$ est supérieur ou égal à d et par le théorème du rang :

$$
\dim (\operatorname{Ker} (f_{d})) \leqslant 1.
$$

Enfin, les polynômes $f_d(1) = 1$ et $f_d(X) = 1$ sont égaux, ou encore $f_d(X - 1) = 0$. On en déduit que le noyau $\operatorname{Ker} f_d$ n'est pas réduit à $\{0\}$ et donc $\dim (\operatorname{Ker}(f_d)) = 1$. En outre, l'inclusion $\operatorname{Vect}(X - 1) \subset \operatorname{Ker}(f_d)$ se transforme en égalité d'ensembles par les dimensions.

On conclut que $P_{0}(X)\in\mathrm{Vect}(X-1)$ et donc:

$$
\operatorname{Ker} (f) = \operatorname{Vect} (X - 1).
$$

### 3 Conclusion :

La structure affine de l'équation envisagée implique que les solutions forment un sous-espace affine de $\mathbb{R}[X]$. Plus précisément, il s'agit du sous-espace affine passant par le polynôme constant égal à 1 et dirigé par $\operatorname{Vect}(X - 1)$. Les solutions sont exactement les polynômes $1 + \lambda \cdot (X - 1)$, lorsque $\lambda$ décrit $\mathbb{R}$.

## L6 p. 11, lignes 555-831
- ces deux sous-espaces vectoriels de $\mathbb{K}^2$ sont de dimension 1, et donc la somme de leurs dimensions est égale à celle de $\mathbb{K}^2$ ;

- ils sont en somme directe car les vecteurs (1,0) et (1,1) ne sont pas proportionnels.

### III Applications linéaires et dimension finie

### 1 Dimension finie et isomorphismes

Proposition 20

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. Si $E$ est de dimension finie, alors $F$ est isomorphe à $E$ si, et seulement si, $F$ est de dimension finie avec $\dim F = \dim E$.

\_Démonstration page 928.

Principe de démonstration. L'image d'une base par un isomorphisme est une base.

<!-- p. 12 -->

Ex. 32. Soit $(a,b)\in\mathbb{K}^{2}$. On considère E l'espace vectoriel des suites à valeurs dans IK vérifiant la relation de récurrence linéaire d'ordre 2 :

$$
\forall n \in \mathbb {N} u_{n + 2} = a u_{n + 1} + b u_{n}.
$$

Pour justifier que $\dim E = 2$, on peut considérer l'application $\varphi: \begin{array}{ccc} E & \longrightarrow & \mathbb{K}^{2} \\ u & \longmapsto & (u_{0}, u_{1}). \end{array}$

En effet, $\varphi$ est linéaire, et elle est bijective car pour tout $(a,b)\in\mathbb{IK}^{2}$, il existe une unique suite $(u_{n})_{n\in\mathbb{N}}$ dans $E$ telle que $(u_{0},u_{1})=(a,b)$. Par suite, $\varphi$ est un isomorphisme, ce qui entraîne $\dim E=\dim\mathbb{IK}^{2}=2$.

Ex. 33. Esquissons ici une preuve de la proposition 12 de la page 914.

Soit $E_{1}, \ldots, E_{p}$ des IK-espaces vectoriels de dimension finie. Montrons que $E_{1} \times \cdots \times E_{p}$ est de dimension finie et que :

$$
\dim (E_{1} \times \dots \times E_{p}) = \dim E_{1} + \dots + \dim E_{p}.
$$

On peut démontrer que l'application :

$$
\begin{array}{r c l} \varphi : & E_{1} \times \dots \times E_{p} & \longrightarrow \quad (E_{1} \times \dots \times E_{p - 1}) \times E_{p} \\ & (x_{1}, \ldots , x_{p}) & \longmapsto \quad ((x_{1}, \ldots , x_{p - 1}), x_{p}) \end{array}
$$

est un isomorphisme d'espaces vectoriels. Ainsi, si l'on sait que $E_{1} \times \cdots \times E_{p-1}$ est de dimension finie, alors la proposition 11 de la page 914 nous assure que $E_{1} \times \cdots \times E_{p}$ l'est aussi et donne :

$$
\dim (E_{1} \times \dots \times E_{p}) = \dim (E_{1} \times \dots \times E_{p - 1}) + \dim E_{p}.
$$

Une preuve complète consiste donc à faire une récurrence sur p.

### Çorollaire 21

Tout $\mathbb{K}$ -espace vectoriel de dimension $n$ est isomorphe à $\mathbb{K}^n$.

Remarque Si E est un K-espace vectoriel de dimension n et si $\mathcal{B} = (e_{1}, \ldots, e_{n})$ est une base de E, alors l'application suivante est un isomorphisme de $K^{n}$ vers E :

$$
\begin{array}{r c l} \mathbb {K}^{n} & \longrightarrow & E \\ (x_{1}, \ldots , x_{n}) & \longmapsto & \sum_{k = 1}^{n} x_{k} e_{k}, \end{array}
$$

dont l'isomorphisme réciproque est l'application qui à un vecteur de E associe la liste de ses coordonnées dans la base B.

### 2 Rang d'une application linéaire, théorème du rang

### Rang d'une application linéaire

Définition 3

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $u \in \mathcal{L}(E, F)$.

On dit que u est de rang fini si son image Im u est de dimension finie.

On appelle alors rang de u, et l'on note rg u, la dimension de Im u.

Ex. 34. Si $F$ est de dimension finie, alors $u$ est de rang fini, et l'on a $\mathrm{rg}(u) \leqslant \dim F$, avec égalité si, et seulement si, $u$ est surjective.

$u\in \mathcal{L}(E,F)$

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et $u \in \mathcal{L}(E, F)$.

<!-- p. 13 -->
Ex. 35. Si E est de dimension finie, alors u est de rang fini, et l'on a $\operatorname{rg}(u) \leqslant \dim E$, avec égalité si, et seulement si, u est injective. En effet, si $(e_{1}, \ldots, e_{n})$ est une base de E, alors $\operatorname{Im} u = \operatorname{Vect}\left(u(e_{1}), \ldots, u(e_{n})\right)$. On a donc $\operatorname{rg} u \leqslant n$, avec égalité si, et seulement si, la famille $(u(e_{1}), \ldots, u(e_{n}))$ est libre, ce qui, puisque $(e_{1}, \ldots, e_{n})$ est une base de E, équivaut à l'injectivité de u.

### Composition d'applications linéaires et rang

### Proposition 22

Soit $E$, $F$ et $G$ des $\mathbb{K}$ -espaces vectoriels, ainsi que $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$

- Si $u$ est un isomorphisme et si $v$ est de rang fini, alors $v \circ u$ est de rang fini, et $\operatorname{rg}(v \circ u) = \operatorname{rg} v$.

- Si $v$ est un isomorphisme et si $u$ est de rang fini, alors $v \circ u$ est de rang fini, et $\operatorname{rg}(v \circ u) = \operatorname{rg} u$.

Démonstration. On a $\operatorname{Im}(v \circ u) = \left\{ v(u(x)) \mid x \in E \right\} = \left\{ v(y) \mid y \in \operatorname{Im} u \right\} = v(\operatorname{Im} u)$.

- Si $u$ est bijective, alors $\operatorname{Im} u = F$ et donc $\operatorname{Im}(v \circ u) = v(F) = \operatorname{Im} v$. D'où $\operatorname{rg}(v \circ u) = \operatorname{rg} v$.

- Si $v$ est bijective, alors $v$ induit un isomorphisme de $\operatorname{Im} u$ sur $v(\operatorname{Im} u)$. Ces deux sous-espaces vectoriels ont donc même dimension, d'où $\operatorname{rg}(v \circ u) = \operatorname{rg} u$.

### Proposition 23

Soit $E$, $F$ et $G$ trois $\mathbb{K}$ -espaces vectoriels ainsi que $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$ deux applications linéaires de rang fini. Alors $v \circ u$ est de rang fini et :

$$
\operatorname{rg} (v \circ u) \leqslant \min (\operatorname{rg} v, \operatorname{rg} u).
$$

.Démonstration page 929

### Théorème du rang

### Proposition 24

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels, et $u \in \mathcal{L}(E, F)$. Si $S$ est un supplémentaire de $\operatorname{Ker} u$ dans $E$, alors $u$ induit un isomorphisme de $S$ sur $\operatorname{Im} u$.

Exo 24.12

Démonstration page 929

Exo

Principe de démonstration. Considérer l'application linéaire $v: S \longrightarrow \operatorname{Im} u$ $x \longmapsto u(x)$.

24.13

### Théorème 25 (Théorème du rang ou formule du rang)

Exo

24.14

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels avec $E$ de dimension finie et $u \in \mathcal{L}(E, F)$. Alors $u$ est de rang fini, et l'on a :

Exo 24.15

$$
\dim E = \operatorname{rg} u + \dim (\operatorname{Ker} u).
$$

Démonstration. Comme $E$ est de dimension finie, on peut considérer $S$ un supplémentaire de Ker $u$ dans $E$. D'après la proposition précédente, les sous-espaces vectoriels $S$ et Im $u$ sont isomorphes. Comme $S$ est de dimension finie, Im $u$ l'est aussi et $\dim(\text{Im } u) = \dim S$. Par suite :

$$
\dim E = \dim S + \dim (\operatorname{Ker} u) = \dim (\operatorname{Im} u) + \dim (\operatorname{Ker} u) = \operatorname{rg} u + \dim (\operatorname{Ker} u).
$$

<!-- p. 14 -->
Ex. 36. Soit $n \in \mathbb{N}^{*}$. Considérons l'endomorphisme $\Delta$ de $\mathbb{R}_{n}[X]$ défini par :

$$
\forall P \in \mathbb {R}_{n} [ X ] \quad \Delta (P) = P (X + 1) - P (X).
$$

- Il est évident que $\mathbb{R}_0[X] \subset \operatorname{Ker} \Delta$. Montrons l'inclusion réciproque.

Soit donc $P \in \mathbb{R}[X]$ tel que $\Delta(P) = 0$. Alors on a $P(X + 1) = P(X)$ et le polynôme $P(X) - P(0)$ possède une infinité de racines : tous les entiers.

Par suite, il est nul et $P$ est constant. Ainsi, on a $\operatorname{Ker} \Delta = \mathbb{R}_0[X]$.

- D'après la formule du rang, on a $\dim \operatorname{Im} \Delta = n$. Comme $\operatorname{Im} \Delta$ est évidemment incluse dans $\mathbb{R}_{n-1}[X]$ (car les polynômes $P(X)$ et $P(X+1)$ ont le même coefficient en $X^n$ ), on en déduit, par égalité des dimensions, que $\operatorname{Im} \Delta = \mathbb{R}_{n-1}[X]$.

### 3 Isomorphismes et endomorphismes en dimension finie

Theoreme 26

Soit E et F deux K-espaces vectoriels de même dimension finie. Étant donné  $u \in \mathcal{L}(E, F)$, les trois assertions suivantes sont équivalentes :

(i) u est injective, (ii) u est surjective, (iii) u est bijective.

Démonstration. Il suffit de montrer que (i) et (ii) sont équivalentes. D'après le théorème du rang et par égalité des dimensions de E et de F, on a :

$$
\operatorname{rg} u + \dim (\operatorname{Ker} u) = \dim E = \dim F.\tag{★}
$$

$(\star)$

- Si $u$ est injective, alors $\dim(\text{Ker } u) = 0$, et $(\star)$ donne $\text{rg } u = \dim F$, i.e. $u$ surjective.

- Si $u$ est surjective, alors $\operatorname{rg}(u) = \dim F$, et $(\star)$ donne $\dim(\operatorname{Ker} u) = 0$, i.e. $u$ injective.

### Point méthode

Sous les hypothèses du théorème précédent, on montre le plus souvent l'injectivité pour en déduire la bijectivité (et donc que u est un isomorphisme de E vers F).

Polynômes interpolateurs de Lagrange Donnons une autre démonstration du théorème 18 de la page 752. Soit $n \in \mathbb{N}^*$ ainsi que $x_1, \ldots, x_n$ des éléments de IK distincts.

Montrons que pour tout $(y_{1},\ldots,y_{n})\in\mathbb{K}^{n}$, il existe un unique $P\in\mathbb{K}_{n-1}[X]$ tel que :

$$
\forall i \in [ [ 1, n ] ] \quad P (x_{i}) = y_{i}.
$$

Pour cela, considérons l'application $\varphi : \mathbb{IK}_{n-1}[X] \longrightarrow \mathbb{IK}^n$ $P \longmapsto (P(x_1), \ldots, P(x_n))$.

- L'application $\varphi$ est clairement linéaire.

- Elle est injective : en effet, si $P \in \operatorname{Ker} \varphi$, alors le polynôme $P$ possède $n$ racines distinctes et, comme $P \in \mathbb{IK}_{n-1}[X]$, on en déduit $P = 0$.

- Comme $\dim \mathbb{K}_{n-1}[X] = n = \dim \mathbb{K}^n$, l'application linéaire $\varphi$ est donc bijective, ce qui prouve le résultat souhaité.

<!-- p. 15 -->
### Corollaire 27

Si $u$ est un endomorphisme d'un espace vectoriel de dimension finie, il est équivalent de dire que $u$ est injectif, que $u$ est surjectif ou que $u$ est bijectif (ou encore que $u$ est un automorphisme de $E$ ).

Attention Le résultat précédent n'est valable qu'en dimension finie. Si un $\mathbb{K}$ -espace vectoriel $E$ n'est pas de dimension finie :

- un endomorphisme de $E$ peut être injectif sans être surjectif;

- un endomorphisme de $E$ peut être surjectif sans être injectif.

Ex. 37. L'endomorphisme $u: \mathbb{K}[X] \longrightarrow \mathbb{K}[X]$ est injectif mais non surjectif. En effet : $P \longmapsto XP$

- si $P \in \operatorname{Ker} u$ vérifie donc $XP = 0$, alors, par intégrité de $\mathbb{K}[X]$, on a $P = 0$ ; d'où l'injectivité de $u$ ;

- en revanche, $u$ n'est pas surjectif, car tout polynôme de la forme $XP$ possède 0 comme racine, ce qui n'est pas le cas, par exemple, du polynôme constant 1.

Ex. 38. L'endomorphisme $v: \mathbb{K}[X] \longrightarrow \mathbb{K}[X]$ est surjectif mais non injectif. En effet : $P \longmapsto P'$

- l'endomorphisme $v$ est surjectif, puisque tout polynôme $P = \sum_{k=0}^{n} a_k X^k$ a au moins un antécédent par $v$, par exemple $\sum_{k=0}^{n} \frac{a_k}{k+1} X^{k+1}$ ;

- en revanche, Ker $v$ contient le polynôme non nul 1, donc $v$ n'est pas injectif.

### Corollaire 28

Supposons E de dimension finie. Soit u un endomorphisme de E. Alors les assertions suivantes sont équivalentes :

(i) u est inversible (i.e. u est un automorphisme de E);

(ii) u est inversible à gauche (i.e. il existe  $v \in \mathcal{L}(E)$  tel que  $v \circ u = \operatorname{Id}_E$ );

(iii) u est inversible à droite (i.e. il existe  $v \in \mathcal{L}(E)$  tel que  $u \circ v = \operatorname{Id}_E$ ).

Démonstration page 929

Principe de démonstration. Les relations $v \circ u = \mathrm{Id}_E$ et $u \circ v = \mathrm{Id}_E$ entraînent respectivement l'injectivité et la surjectivité de $u$.

### 4 Dimension de $\mathcal{L}(E,F)$

Concernant le résultat suivant, nous nous contentons dans ce chapitre de l'énoncer, sans en faire sa démonstration : celle-ci sera faite lors du chapitre suivant « Représentation matricielle » qui offre un cadre plus agréable (cf. corollaire 2 de la page 947).

### Théorème 29

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie. Alors le $\mathbb{K}$ -espace vectoriel $\mathcal{L}(E,F)$ est de dimension finie et l'on a :

$$
\dim \mathcal {L} (E, F) = \dim (E) \times \dim (F).
$$

<!-- p. 16 -->
Proposition 30

Proposition 31

## L6 p. 22, lignes 1168-1241
- $(iii) \Rightarrow (i)$. Supposons $(iii)$, i.e. $F + G = E$ et $\dim E = \dim F + \dim G$ ; alors on a :

$$
\dim (F \cap G) = \dim F + \dim G - \dim (F + G) = 0
$$

et donc $F \cap G = \{0\}$, ce qui entraîne (i).

### Proposition 20

- S'il existe un isomorphisme $u$ de $E$ dans $F$ et si $(e_i)_{1 \leqslant i \leqslant n}$ est une base de $E$, alors d'après le corollaire 21 de la page 884, la famille $(u(e_i))_{1 \leqslant i \leqslant n}$ est une base de $F$, donc $F$ est de dimension finie $n$.

- Supposons $\dim E = \dim F = n$. Soit $(e_i)_{1 \leqslant i \leqslant n}$ une base de $E$ et $(f_i)_{1 \leqslant i \leqslant n}$ une base de $F$. Il existe une (unique) application linéaire $u$ de $E$ dans $F$ telle que :

$$
\forall i \in [ [ 1, n ] ] \quad u (e_{i}) = f_{i}.
$$

Comme $\left(u(e_i)\right)_{1\leqslant i\leqslant n}$ est une base de $F$, d'après le corollaire 21 de la page 884, l'application linéaire $u$ est un isomorphisme de $E$ dans $F$.

<!-- p. 23 -->
Proposition 23 On a :

$$
\operatorname{Im} (v \circ u) = v (u (E)) \subset v (F) = \operatorname{Im} v.
$$

- Comme $\operatorname{Im}(v \circ u) \subset \operatorname{Im} v$, l'application $v \circ u$ est de rang fini et $\operatorname{rg}(v \circ u) \leqslant \operatorname{rg} v$.

- Comme $\operatorname{Im}(v \circ u) = v(u(E)) = v(\operatorname{Im} u)$, on $a$ :

$$
\operatorname{rg} (v \circ u) = \dim v (\operatorname{Im} u) \leqslant \dim \operatorname{Im} u = \operatorname{rg} u,
$$

l'inégalité précédente provenant du fait que si $(f_{1},\ldots,f_{p})$ est une base de Im u, alors la famille $(v(f_{1}),\ldots,v(f_{p}))$ est une famille génératrice de $v(\text{Im } u)$.

### Proposition 24

Comme, pour tout $x \in E$, on a $u(x) \in \operatorname{Im} u$, on peut considérer v : $S \longrightarrow \operatorname{Im} u$ $x \longmapsto u(x)$.

L'application v est évidemment linéaire puisque u l'est ; montrons qu'elle est bijective.

- Injectivité. Le noyau de $v$ est :

$$
\operatorname{Ker} v = \left\{x \in S: u (x) = 0 \right\} = S \cap \operatorname{Ker} u.
$$

Comme S et Ker u sont en somme directe, on a $S \cap \operatorname{Ker} u = \{0\}$ ; par suite, v est injective.

- Surjectivité. Soit $y \in \operatorname{Im} u$. Alors il existe $x \in E$ tel que $y = u(x)$. Puisque $E = S \oplus \operatorname{Ker} u$, il existe $(s, h) \in S \times \operatorname{Ker} u$ tel que $x = s + h$. On a alors :

$$
y = u (x) = u (s) + \underbrace {u (h)}_{= 0} = u (s).
$$

Puisque $s \in S$, il s'agit d'un antécédent de $y$ par $v$, ce qui montre la surjectivité de $v$.

Par suite, v est un isomorphisme de S sur Im u.

### Corollaire 28 Les implications (i) $\Longrightarrow$ (ii) et (i) $\Longrightarrow$ (iii) sont immédiates.

(ii) $\Longrightarrow$ (i) Supposons qu'il existe $v \in \mathcal{L}(E)$ tel que $v \circ u = \operatorname{Id}_E$ et montrons que u est inversible. Puisque u est un endomorphisme d'un IK-espace vectoriel de dimension finie, prouver son injectivité suffit. Soit $x \in \operatorname{Ker} u$. Alors, par linéarité de v, on a $(v \circ u)(x) = 0$ donc x = 0 puisque $v \circ u = \operatorname{Id}_E$. D'où l'injectivité de u.

(iii) $\Longrightarrow$ (i) Supposons qu'il existe $v \in \mathcal{L}(E)$ tel que $u \circ v = \operatorname{Id}_E$, et montrons que u est inversible. Puisque u est un endomorphisme d'un IK-espace vectoriel de dimension finie, prouver sa surjectivité suffit. C'est le cas puisque, pour tout $x \in E$, on a $x = (u \circ v)(x) = u(v(x))$.

### Proposition 31 Par définition, H est un hyperplan de E si, et seulement si, H possède un supplémentaire de dimension 1.

Étant donné qu'en dimension finie, tout sous-espace vectoriel possède un supplémentaire et que la dimension d'une somme directe est la somme des dimensions, on en déduit que H est un hyperplan si, et seulement si, $\dim H = \dim E - 1$.

<!-- p. 24 -->
Proposition 33 Soit $\varphi$ et $\psi$ les deux formes linéaires non nulles définies sur $E$ par :

## L10 p. 51, lignes 378-401
$$

### Remarque.

1. $(\lambda_{1},\ldots,\lambda_{n})$ s'appellent les coordonnées du vecteur v dans la base B.

2. Il faut observer que pour une base $\mathcal{B} = (v_{1}, v_{2}, \ldots, v_{n})$ on introduit un ordre sur les vecteurs. Bien sûr, si on permutait les vecteurs on obtiendrait toujours une base, mais il faudrait aussi permuter les coordonnées.

3. Notez que l'application

$$
\begin{array}{r c l}\phi&:&\mathbb {K}^{n} \quad \rightarrow \quad E\\(\lambda_{1}, \lambda_{2}, \ldots , \lambda_{n})&\mapsto&\lambda_{1} \nu_{1} + \lambda_{2} \nu_{2} + \dots + \lambda_{n} \nu_{n}\end{array}
$$

<!-- p. 52 -->
est un isomorphisme de l'espace vectoriel $K^{n}$ vers l'espace vectoriel E.

Preuve du théorème 2.

- Par définition, $\mathcal{B}$ est une famille génératrice de $E$, donc pour tout $\nu \in E$ il existe $\lambda_1, \ldots, \lambda_n \in \mathbb{K}$ tels que

$$
\nu = \lambda_{1} \nu_{1} + \lambda_{2} \nu_{2} + \dots + \lambda_{n} \nu_{n}.
$$

## L14 p. 7, lignes 79-360
$$
\begin{array}{r c l} (\lambda x + \mu y) & = & f \left(\sum_{i = 1}^{n} (\lambda x_{i} + \mu y_{i}) e_{i}\right) = \sum_{i = 1}^{n} (\lambda x_{i} + \mu y_{i}) f (e_{i}) \\ & = & \lambda \sum_{i = 1}^{n} x_{i} f (e_{i}) + \mu \sum_{i = 1}^{n} y_{i} f (e_{i}) = \lambda f (x) + \mu f (y). \end{array}
$$

Enfin les coordonnées de $e_i$ sont $(0, \ldots, 0, 1, 0, \ldots, 0)$ (avec un 1 en $i$ -ème position), donc $f(e_i) = 1 \cdot v_i = v_i$. Ce qui termine la preuve du théorème.

### 2.2. Rang d'une application linéaire

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels et soit $f:E\to F$ une application linéaire. On rappelle que l'on note $f(E)$ par $\operatorname{Im}f$, c'est-à-dire $\operatorname{Im}f=\left\{f(x)|x\in E\right\}$. $\operatorname{Im}f$ est un sous-espace vectoriel de $F$.

Proposition 5.

Si E est de dimension finie, alors :

- $\operatorname{Im} f = f(E)$ est un espace vectoriel de dimension finie.

- $Si(e_1, \ldots, e_n)$ est une base de $E$, alors $\operatorname{Im} f = \operatorname{Vect}\big(f(e_1), \ldots, f(e_n)\big)$.

La dimension de cet espace vectoriel Im f est appelée rang de f :

$$
\operatorname{rg} (f) = \dim \operatorname{Im} f = \dim \operatorname{Vect} \left(f (e_{1}), \ldots , f (e_{n})\right)
$$

Démonstration. Il suffit de démontrer que tout élément de Im f est combinaison linéaire des vecteurs $f(e_{1}),\ldots,f(e_{n})$.

<!-- p. 8 -->
Soit y un élément quelconque de Im f. Il existe donc un élément x de E tel que $y = f(x)$. Comme $(e_{1}, \ldots, e_{n})$ est une base de E, il existe des scalaires $(x_{1}, \ldots, x_{n})$ tels que $x = \sum_{i=1}^{n} x_{i} e_{i}$. En utilisant la linéarité de f, on en déduit que $y = f(x) = \sum_{i=1}^{n} x_{i} f(e_{i})$, ce qui achève la démonstration.

Le rang est plus petit que la dimension de E et aussi plus petit que la dimension de F, si F est de dimension finie :

### Proposition 6.

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie et $f:E\to F$ une application linéaire. On a

$$
\operatorname{rg} (f) \leqslant \min (\dim E, \dim F)
$$

### Exemple 7.

Soit $f: \mathbb{R}^{3} \to \mathbb{R}^{2}$ l'application linéaire définie par $f(x, y, z) = (3x - 4y + 2z, 2x - 3y - z)$. Quel est le rang de $f$ ?

Si on note $e_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $e_2 = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ et $e_3 = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$, alors $(e_1, e_2, e_3)$ est la base canonique de $\mathbb{R}^3$.

Il s'agit de trouver le rang de la famille $\{v_{1}, v_{2}, v_{3}\}$ :

$$
\nu_{1} = f (e_{1}) = f \left( \begin{array}{c} 1 \\ 0 \\ 0 \end{array} \right) = \binom{3}{2}, \nu_{2} = f (e_{2}) = f \left( \begin{array}{c} 0 \\ 1 \\ 0 \end{array} \right) = \binom{-4}{-3}, \nu_{3} = f (e_{3}) = f \left( \begin{array}{c} 0 \\ 0 \\ 1 \end{array} \right) = \binom{2}{-1}
$$

ou, ce qui revient au même, trouver le rang de la matrice

$$
A = \left( \begin{array}{ccc} 3 & -4 & 2 \\ 2 & -3 & -1 \end{array} \right).
$$

Commençons par estimer le rang sans faire de calculs.

- Nous avons une famille de 3 vecteurs donc $\operatorname{rg} f \leqslant 3$.

- Mais en fait les vecteurs $v_1, v_2, v_3$ vivent dans un espace de dimension 2 donc $\operatorname{rg} f \leqslant 2$.

- $f$ n'est pas l'application linéaire nulle (autrement dit $v_1, v_2, v_3$ ne sont pas tous nuls) donc rg $f \geqslant 1$.

Donc le rang de $f$ vaut 1 ou 2. Il est facile de voir que $v_1$ et $v_2$ sont linéairement indépendants, donc le rang est 2 :

$$
\operatorname{rg} f = \operatorname{rg} \left(f (e_{1}), f (e_{2}), f (e_{3})\right) = \dim \operatorname{Vect} (\nu_{1}, \nu_{2}, \nu_{3}) = 2
$$

Remarque : il est encore plus facile de voir que le rang de la matrice A est 2 en remarquant que ses deux seules lignes ne sont pas colinéaires.

### 2.3. Théorème du rang

Le théorème du rang est un résultat fondamental dans la théorie des applications linéaires en dimension finie.

On se place toujours dans la même situation :

- $f:E\to F$ est une application linéaire entre deux $\mathbb{K}$ -espaces vectoriels,

- $E$ est un espace vectoriel de dimension finie,

- le noyau de $f$ est $\operatorname{Ker} f = \left\{ x \in E \mid f(x) = 0_F \right\}$ ; c'est un sous-espace vectoriel de $E$, donc $\operatorname{Ker} f$ est de dimension finie,

- l'image de $f$ est $\operatorname{Im} f = f(E) = \{f(x) \mid x \in E\}$ ; c'est un sous-espace vectoriel de $F$ et est de dimension finie.

Le théorème du rang donne une relation entre la dimension du noyau et la dimension de l'image de $f$.

Théorème 3 (Théorème du rang).

Soit $f:E\to F$ une application linéaire entre deux $\mathbb{K}$ -espaces vectoriels, $E$ étant de dimension finie. Alors

<!-- p. 9 -->
### $\dim E = \dim \operatorname{Ker} f + \dim \operatorname{Im} f$

Autrement dit : $\dim E = \dim \operatorname{Ker} f + \operatorname{rg} f$

Dans la pratique, cette formule sert à déterminer la dimension du noyau connaissant le rang, ou bien le rang connaissant la dimension du noyau.

### Exemple 8.

Soit l'application linéaire

$$
\begin{array}{r c l} f & : & \mathbb {R}^{4} \longrightarrow \mathbb {R}^{3} \\ (x_{1}, x_{2}, x_{3}, x_{4}) & \longmapsto & (x_{1} - x_{2} + x_{3}, 2 x_{1} + 2 x_{2} + 6 x_{3} + 4 x_{4},-x_{1} - 2 x_{3} - x_{4}) \end{array}
$$

Calculons le rang de $f$ et la dimension du noyau de $f$.

- Première méthode. On calcule d'abord le noyau :

$$
\begin{array}{r l} (x_{1}, x_{2}, x_{3}, x_{4}) \in \mathrm{Ker} f & \Longleftrightarrow f (x_{1}, x_{2}, x_{3}, x_{4}) = (0, 0, 0) \\ & \Longleftrightarrow \left\{ \begin{array}{ccccccccc} x_{1} & - & x_{2} & + & x_{3} & & = & 0 \\ 2 x_{1} & + & 2 x_{2} & + & 6 x_{3} & + & 4 x_{4} & = & 0 \\ -x_{1} & & & - & 2 x_{3} & - & x_{4} & = & 0 \end{array} \right. \end{array}
$$

On résout ce système et on trouve qu'il est équivalent à

$$
\left\{ \begin{array}{r c c c c c c c} x_{1} & - & x_{2} & + & x_{3} & & = & 0 \\ & & x_{2} & + & x_{3} & + & x_{4} & = & 0 \end{array} \right.
$$

On choisit $x_{3}$ et $x_{4}$ comme paramètres et on trouve :

$$
\begin{array}{l} \operatorname{Ker} f = \left\{(-2 x_{3} - x_{4},-x_{3} - x_{4}, x_{3}, x_{4}) \mid x_{3}, x_{4} \in \mathbb {R} \right\} \\ \qquad = \left\{x_{3} \left( \begin{array}{c} - 2 \\ -1 \\ 1 \\ 0 \end{array} \right) + x_{4} \left( \begin{array}{c} - 1 \\ -1 \\ 0 \\ 1 \end{array} \right) \mid x_{3}, x_{4} \in \mathbb {R} \right\} \\ \qquad = \operatorname{Vect} \left(\left( \begin{array}{c} - 2 \\ -1 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{c} - 1 \\ -1 \\ 0 \\ 1 \end{array} \right)\right) \end{array}
$$

Les deux vecteurs définissant le noyau sont linéairement indépendants, donc dim Ker f = 2.

On applique maintenant le théorème du rang pour en déduire sans calculs la dimension de l'image : $\dim \operatorname{Im} f = \dim \mathbb{R}^{4} - \dim \operatorname{Ker} f = 4 - 2 = 2$. Donc le rang de f est 2.

- Deuxième méthode. On calcule d'abord l'image. On note $(e_1, e_2, e_3, e_4)$ la base canonique de $\mathbb{R}^4$. Calculons $v_i = f(e_i)$ :

$$
\nu_{1} = f (e_{1}) = f \left( \begin{array}{c} 1 \\ 0 \\ 0 \\ 0 \end{array} \right) = \left( \begin{array}{c} 1 \\ 2 \\ -1 \end{array} \right) \quad \nu_{2} = f (e_{2}) = f \left( \begin{array}{c} 0 \\ 1 \\ 0 \\ 0 \end{array} \right) = \left( \begin{array}{c} - 1 \\ 2 \\ 0 \end{array} \right)
$$

$$
\nu_{3} = f (e_{3}) = f \left( \begin{array}{c} 0 \\ 0 \\ 1 \\ 0 \end{array} \right) = \left( \begin{array}{c} 1 \\ 6 \\ -2 \end{array} \right) \quad \nu_{4} = f (e_{4}) = f \left( \begin{array}{c} 0 \\ 0 \\ 0 \\ 1 \end{array} \right) = \left( \begin{array}{c} 0 \\ 4 \\ -1 \end{array} \right)
$$

On réduit la matrice A, formée des vecteurs colonnes, sous une forme échelonnée :

$$
A = \left( \begin{array}{cccc} 1 & -1 & 1 & 0 \\ 2 & 2 & 6 & 4 \\ -1 & 0 & -2 & -1 \end{array} \right) \sim \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 2 & 4 & 0 & 0 \\ -1 & -1 & 0 & 0 \end{array} \right)
$$

Donc le rang de A est 2, ainsi

$$
\operatorname{rg} f = \dim \operatorname{Im} f = \dim \operatorname{Vect} \left(f (e_{1}), f (e_{2}), f (e_{3}), f (e_{4})\right) = 2
$$

Maintenant, par le théorème du rang, $\dim\operatorname{Ker}f=\dim\mathbb{R}^{4}-\operatorname{rg}f=4-2=2$. On trouve bien sûr le même résultat par les deux méthodes.

<!-- p. 10 -->
Exemple 9.

Soit l'application linéaire

$$
\begin{array}{r c l} f: \mathbb {R}_{n} [ X ] & \longrightarrow & \mathbb {R}_{n} [ X ] \\ P (X) & \longmapsto & P^{\prime \prime} (X) \end{array}
$$

où $P''(X)$ est la dérivée seconde de $P(X)$. Quel est le rang et la dimension du noyau de f ?

- Première méthode. On calcule d'abord le noyau :

$$
\begin{array}{r l} {P (X) \in \mathrm{Ker} f} & {\Longleftrightarrow f (P (X)) = 0} \\ & {\Longleftrightarrow P^{\prime \prime} (X) = 0} \\ & {\Longleftrightarrow P^{\prime} (X) = a} \\ & {\Longleftrightarrow P (X) = a X + b} \end{array}
$$

où $a, b \in \mathbb{R}$ sont des constantes. Cela prouve que $\operatorname{Ker} f$ est engendré par les deux polynômes : 1 (le polynôme constant) et $X$. Ainsi $\operatorname{Ker} f = \operatorname{Vect}(1, X)$. Donc $\dim \operatorname{Ker} f = 2$. Par le théorème du rang, $\operatorname{rg} f = \dim \operatorname{Im} f = \dim \mathbb{R}_n[X] - \dim \operatorname{Ker} f = (n + 1) - 2 = n - 1$.

- Deuxième méthode. On calcule d'abord l'image : $(1, X, X^2, \ldots, X^n)$ est une base de l'espace de départ $\mathbb{R}_n[X]$, donc

$$
\operatorname{rg} f = \dim \operatorname{Im} f = \dim \operatorname{Vect} (f (1), f (X), \dots , f (X^{n})).
$$

Tout d'abord, $f(1) = 0$ et $f(X) = 0$. Pour $k \geqslant 2$, $f(X^k) = k(k - 1)X^{k-2}$. Comme les degrés sont échelonnés, il est clair que $\{f(X^2), f(X^3), \ldots, f(X^n)\} = \{2, 6X, 12X^2, \ldots, n(n - 1)X^{n-2}\}$ engendre un espace de dimension $n - 1$, donc $\operatorname{rg} f = n - 1$. Par le théorème du rang, $\dim \operatorname{Ker} f = \dim \mathbb{R}_n[X] - \operatorname{rg} f = (n + 1) - (n - 1) = 2$.

Preuve du théorème du rang.

- Premier cas : $f$ est injective.

En désignant par $(e_{1},\ldots,e_{n})$ une base de E, nous avons vu que la famille à n éléments $(f(e_{1}),\ldots,f(e_{n}))$ est une famille libre de F (car f est injective), donc une famille libre de Im f. De plus, $\{f(e_{1}),\ldots,f(e_{n})\}$ est une partie génératrice de Im f. Donc $(f(e_{1}),\ldots,f(e_{n}))$ est une base de Im f. Ainsi dim Im f = n, et comme f est injective, dim Ker f = 0, et ainsi le théorème du rang est vrai.

- Deuxième cas : $f$ n'est pas injective.

Dans ce cas le noyau de $f$ est un sous-espace de $E$ de dimension $p$ avec $1 \leqslant p \leqslant n$. Soit $(\epsilon_1, \ldots, \epsilon_p)$ une base de $\operatorname{Ker} f$. D'après le théorème de la base incomplète, il existe $n - p$ vecteurs $\epsilon_{p+1}, \ldots, \epsilon_n$ de $E$ tels que $(\epsilon_1, \epsilon_2, \ldots, \epsilon_n)$ soit une base de $E$.

Alors Im f est engendrée par les vecteurs $f(\epsilon_{1}), f(\epsilon_{2}), \ldots, f(\epsilon_{n})$. Mais, comme pour tout i vérifiant $1 \leqslant i \leqslant p$ on a $f(\epsilon_{i}) = 0$, Im f est engendrée par les vecteurs $f(\epsilon_{p+1}), \ldots, f(\epsilon_{n})$.

Montrons que ces vecteurs forment une famille libre. Soient $\alpha_{p+1},\ldots,\alpha_{n}$ des scalaires tels que

$$
\alpha_{p + 1} f (\epsilon_{p + 1}) + \dots + \alpha_{n} f (\epsilon_{n}) = 0.
$$

Puisque f est une application linéaire, cette égalité équivaut à l'égalité $f\left(\alpha_{p+1}\epsilon_{p+1}+\cdots+\alpha_{n}\epsilon_{n}\right)=0$, qui prouve que le vecteur $\alpha_{p+1}\epsilon_{p+1}+\cdots+\alpha_{n}\epsilon_{n}$ appartient au noyau de f. Il existe donc des scalaires $\lambda_{1},\ldots,\lambda_{p}$ tels que

$$
\alpha_{p + 1} \epsilon_{p + 1} + \dots + \alpha_{n} \epsilon_{n} = \lambda_{1} \epsilon_{1} + \dots + \lambda_{p} \epsilon_{p}.
$$

Comme $(\epsilon_{1},\epsilon_{2},\ldots,\epsilon_{n})$ est une base de E, les vecteurs $\epsilon_{1},\epsilon_{2},\ldots,\epsilon_{n}$ sont linéairement indépendants et par conséquent pour tout $i=1,\ldots,p$, $\lambda_{i}=0$, et pour tout $i=p+1,\ldots,n$, $\alpha_{i}=0$. Les vecteurs $f(\epsilon_{p+1}),\ldots,f(\epsilon_{n})$ définissent donc bien une base de Im f. Ainsi le sous-espace vectoriel Im f est de dimension n-p, ce qui achève la démonstration.

On remarquera le rôle essentiel joué par le théorème de la base incomplète dans cette démonstration. □

<!-- p. 11 -->
### 2.4. Application linéaire entre deux espaces de même dimension

Rappelons qu'un isomorphisme est une application linéaire bijective. Un isomorphisme implique que les espaces vectoriels de départ et d'arrivée ont la même dimension. La bijection réciproque est aussi une application linéaire.

### Proposition 7.

Soit $f: E \to F$ un isomorphisme d'espaces vectoriels. Si $E$ (respectivement $F$ ) est de dimension finie, alors $F$ (respectivement $E$ ) est aussi de dimension finie et on a $\dim E = \dim F$.

Démonstration. Si $E$ est de dimension finie, alors comme $f$ est surjective, $F = \operatorname{Im} f$, donc $F$ est engendré par l'image d'une base de $E$. On a donc $F$ de dimension finie et $\dim F \leqslant \dim E$. De même $f^{-1}: F \to E$ est un isomorphisme, donc $f^{-1}(F) = E$, ce qui prouve cette fois $\dim E \leqslant \dim F$. Si c'est $F$ qui est de dimension finie, on fait le même raisonnement avec $f^{-1}$.

Nous allons démontrer une sorte de réciproque, qui est extrêmement utile.

### Théorème 4.

Soit $f:E\to F$ une application linéaire avec $E$ et $F$ de dimension finie.

Supposons $\dim E = \dim F$. Alors les assertions suivantes sont équivalentes :

(i) $f$ est bijective

(ii) $f$ est injective

(iii) $f$ est surjective

Autrement dit, dans le cas d'une application linéaire entre deux espaces de même dimension, pour démontrer qu'elle est bijective, il suffit de démontrer l'une des deux propriétés : injectivité ou surjectivité.

Démonstration. C'est immédiat à partir du théorème du rang. En effet, la propriété $f$ injective équivaut à $\operatorname{Ker} f = \{0\}$, donc d'après le théorème du rang, $f$ est injective si et seulement si $\dim \operatorname{Im} f = \dim E$. D'après l'hypothèse sur l'égalité des dimensions de $E$ et de $F$, ceci équivaut à $\dim \operatorname{Im} f = \dim F$. Cela équivaut donc à $\operatorname{Im} f = F$, c'est-à-dire $f$ est surjective.

### Exemple 10.

Soit $f: \mathbb{R}^2 \to \mathbb{R}^2$ définie par $f(x, y) = (x - y, x + y)$. Une façon simple de montrer que l'application linéaire $f$ est bijective est de remarquer que l'espace de départ et l'espace d'arrivée ont même dimension. Ensuite on calcule le noyau :

$$
\begin{array}{r l} (x, y) \in \operatorname{Ker} f & \Longleftrightarrow f (x, y) = 0 \Longleftrightarrow (x - y, x + y) = (0, 0) \\ & \Longleftrightarrow \left\{ \begin{array}{l l} x + y & = 0 \\ x - y & = 0 \end{array} \right. \Longleftrightarrow (x, y) = (0, 0) \end{array}
$$

Ainsi $\operatorname{Ker} f = \{(0,0)\}$ est réduit au vecteur nul, ce qui prouve que $f$ est injective et donc, par le théorème 4, que $f$ est un isomorphisme.

### Exemple 11.

On termine par la justification que si une matrice admet un inverse à droite, alors c'est aussi un inverse à gauche. La preuve se fait en deux temps : (1) l'existence d'un inverse à gauche ; (2) l'égalité des inverses. Soit $A \in M_n(\mathbb{K})$ une matrice admettant un inverse à droite, c'est-à-dire il existe $B \in M_n(\mathbb{K})$ tel que $AB = I$.

1. Soit $f: M_{n}(\mathbb{K}) \to M_{n}(\mathbb{K})$ définie par $f(M) = MA$.

(a) $f$ est une application linéaire, $\operatorname{car} f(\lambda M + \mu N) = (\lambda M + \mu N)A = \lambda f(M) + \mu f(N)$.

(b) $f$ est injective : en effet supposons $f(M)=O$ (où $O$ est la matrice nulle), cela donne $MA=O$. On multiplie cette égalité par $B$ à droite, ainsi $MAB=OB$, donc $MI=O$, donc $M=O$.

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
