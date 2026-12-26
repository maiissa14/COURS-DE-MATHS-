# Dossier de la partie I

## Plan

I. Dimension d'un espace vectoriel
  A. Espaces vectoriels de dimension finie
    1. Définition et premiers exemples
    2. Théorèmes de la base incomplète et de la base extraite
    3. Construction algorithmique d'une base
  B. Dimension
    1. Nombre maximal de vecteurs d'une famille libre
    2. Définition de la dimension
    3. Dimensions de référence
    4. Espaces vectoriels de dimension infinie
  C. Familles de vecteurs en dimension finie
    1. Cardinal d'une famille libre, d'une famille génératrice
    2. Caractérisation des bases
    3. Trouver une base, calculer une dimension
    4. Espaces de solutions en analyse
II. Sous-espaces vectoriels en dimension finie
III. Applications linéaires en dimension finie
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
| I | famille libre à compléter | $\mathcal{L}$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | I | R56 | L5 l326 écrit dim(E1 ∩ E2) = dim E1 + dim E2 - dim(E1 ∩ E2) : faux (E1 = K x {0} et E2 = {0} x K dans K^2 : 0 à gauche, 2 à droite). Écrire dim(E1 ∩ E2) = dim E1 + dim E2 - dim(E1 + E2), déduit de la formule de Grassmann (L5 l82, L4, L6). |
| C2 | I | R15 | L9 l412 écrit L ⊂ B ⊂ G : faux si L n'est pas contenue dans G (G base canonique de K^2, L = ((1,1))). Écrire L ⊂ B ⊂ L ∪ G, version de L10 l565. |
| D1 | toutes | - | Le chapitre vient après Espaces vectoriels et Applications linéaires, avant Matrices d'applications linéaires. Familles libres, génératrices, bases, coordonnées, sommes, noyau, image, isomorphismes, application linéaire définie par l'image d'une base et lien entre l'image d'une base et l'injectivité ou la surjectivité sont supposés connus : les utiliser sans les redémontrer. |
| D2 | toutes | - | Ne pas utiliser la matrice d'une application linéaire, l'application canoniquement associée à une matrice, ni le rang d'une matrice : ils viennent au chapitre suivant. Le pivot de Gauss, les systèmes et l'inverse d'une matrice sont connus. |
| D3 | I | R1,R2,R3 | Convention : les familles sont finies sauf mention contraire. La définition retenue est l'existence d'une famille génératrice finie ; l'existence d'une base finie lui est équivalente (R14). |
| D4 | I | R30 | dim C = 1 (L9) vaut pour le corps C, dim C = 2 (L4, L6) pour le corps R : préciser toujours le corps. |
| D5 | I,II | R27,R13,R24,R65 | L9 et L10 excluent l'espace nul, L4 et L6 l'incluent avec la base vide : garder les énoncés de L4 et L6, valables aussi pour l'espace nul. |
| D6 | I | R56 | La formule des produits, des sommes directes et de Grassmann, ainsi que les isomorphismes, sont démontrés dans les parties II et III : les citer dans la méthode comme annoncés, avec renvoi. |
| D7 | I | R53 | Le déterminant n'est pas encore connu : montrer l'inversibilité de la matrice par le pivot. |

## Programme officiel (pour latex/attendus.tex)

## Programme PTSI (lignes 1380-1391)

```
Espaces vectoriels et applications linéaires
Les objectifs de cette section sont les suivants :
   – acquérir les notions de base relatives aux espaces vectoriels et à l’indépendance linéaire ;
   – reconnaître les problèmes linéaires et les traduire à l’aide des notions d’espace vectoriel et d’application linéaire ;
   – définir la notion de dimension, qui décrit le nombre de degrés de liberté d’un problème linéaire ; on insistera sur les
      méthodes de calcul de dimension et on fera apparaître que ces méthodes reposent sur deux types de représentation :
      paramétrisation linéaire d’un sous-espace, description d’un sous-espace par équations linéaires.
En petite dimension, l’intuition géométrique permet d’interpréter les notions de l’algèbre linéaire, ce qui facilite leur
extension au cas général : on en tirera parti par de nombreuses figures.
K désigne R ou C. Tout développement théorique sur les espaces de dimension infinie est hors programme.
```

## Programme PTSI (lignes 1440-1483)

```
B - Espaces de dimension finie

                              C ONTENUS                                                    C APACITÉS & COMMENTAIRES

a) Existence de bases

Un espace vectoriel est dit de dimension finie s’il possède
une famille génératrice finie.
Si (x i )1…i …n engendre© E et si     ™ (x i )i 2I est libre pour une   Existence de bases en dimension finie.
certaine
               ™   I de  1, . . . , n  , alors il existe une partie J   Théorèmes de la base extraite (de toute famille généra-
de 1, . . . , n contenant I pour laquelle (x j ) j 2J est une           trice on peut extraire une base), de la base incomplète
base de E .                                                             (toute famille libre peut être complétée en une base).

b) Dimension d’un espace de dimension finie

Dans un espace engendré par n vecteurs, toute famille
de n + 1 vecteurs est liée.
Dimension d’un espace de dimension finie.                               Dimension de Kn , de Kn [X ], de Mn,p (K).
                                                                        Dimension de l’espace des solutions d’une équation dif-
                                                                        férentielle linéaire homogène d’ordre 1, de l’espace des
                                                                        solutions d’une équation différentielle linéaire homogène
                                                                        d’ordre 2 à coefficients constants, de l’espace des suites
                                                                        vérifiant une relation de récurrence linéaire homogène
                                                                        d’ordre 2 à coefficients constants.
Dans un espace de dimension n, caractérisation des
bases comme familles libres ou génératrices de n vec-
teurs.
Rang d’une famille finie de vecteurs.                                   Notation rg(x 1 , . . . , x n ).

c) Sous-espaces et dimension

Dimension d’un sous-espace d’un espace de dimension
finie, cas d’égalité.
Dimension d’une somme de deux sous-espaces : formule
de Grassmann.
Tout sous-espace d’un espace de dimension finie possède
un supplémentaire. Caractérisation dimensionnelle des
couples de sous-espaces supplémentaires.
Base adaptée à un sous-espace, à une décomposition en
somme directe de deux sous-espaces.
```

## Programme PTSI (lignes 1522-1547)

```
c) Détermination d’une application linéaire lorsque E est de dimension finie

Si (e i )i 2I est une base de E et ( f i )i 2I une famille de            Caractérisation de l’injectivité, de la surjectivité, de la
vecteurs de F , alors il existe une unique application                   bijectivité de u.
u 2 L (E , F ) telle que, pour tout i 2 I , u(e i ) = f i .
Espaces vectoriels isomorphes, caractérisation par la di-
mension.
Pour une application linéaire entre deux espaces de
même dimension finie, équivalence entre injectivité, sur-
jectivité et bijectivité.
Un endomorphisme d’un espace de dimension finie in-
versible à gauche ou à droite est inversible.
Dimension de L (E , F ) si E et F sont de dimension finie.               La démonstration peut être traitée plus tard, à l’aide de la
                                                                         dimension de Mn,p (K).
Si E 1 et E 2 sont des sous-espaces de E tels que E = E 1 © E 2 ,
si u 1 2 L (E 1 , F ), u 2 2 L (E 2 , F ), il existe une unique appli-
cation u 2 L (E , F ) coïncidant avec u 1 sur E 1 et avec u 2
sur E 2 .

d) Théorème du rang

Forme géométrique du théorème du rang : si u 2 L (E , F )
et si S est un supplémentaire de Ker u dans E , alors u
induit un isomorphisme de S sur Im u.
Théorème du rang : si E est de dimension finie n et
u 2 L (E , F ), alors n = dim Ker u + rg(u).
```

## Programme PT (lignes 281-287)

```
Produit d’un nombre fini d’espaces vectoriels. Dimension
dans le cas où ces espaces sont de dimension finie.
Somme d’un nombre fini de sous-espaces vectoriels.
Somme directe.                                                     Caractérisation par l’unicité de la décomposition du vec-
En dimension finie, base adaptée à une décomposition               teur nul. Pour la somme de plus de trois sous-espaces,
en somme directe. Dimension d’une somme directe.                   toute autre caractérisation est hors programme.
```

## Programme PT (lignes 303-312)

```
d) Hyperplans en dimension finie

Hyperplan d’un espace vectoriel de dimension finie, dé-
fini comme sous-espace admettant une droite comme
supplémentaire.
Équations d’un hyperplan.
Si E est de dimension n, l’intersection de p hyperplans            Système d’équations d’un sous-espace vectoriel.
est de dimension au moins n ° p. Réciproquement, tout              Interprétation géométrique de l’ensemble des solutions
sous-espace de E de dimension n ° p est l’intersection             d’un système d’équations linéaires.
de p hyperplans.
```

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L4:l18-926 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $E$ est un $\mathbb{K}$-espace vectoriel, $n,p\in\mathbb{N}$, toutes les familles sont finies |
| L6:l23-1280 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $E$ est un $\mathbb{K}$-espace vectoriel, $n,p\in\mathbb{N}$ |
| L5:l175-256 | $\mathcal{F}=(u_1,\ldots,u_p)$ est une famille finie de vecteurs de $E$ |
| L9:l388-487 | $E\neq\{0_E\}$ |
| L10:l539-1040 | les espaces vectoriels ne sont pas réduits à $\{0\}$ ; $E$ admet une famille génératrice finie |

## Énoncés des autres parties (pour les renvois)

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

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | Cardinal, longueur, taille d'une famille finie | définition | L4:l21,L6:l26 | I.A.1 | garder L6 |
| R2 | Caractère libre ou générateur : familles finies en PTSI | remarque | L4:l53 | I.A.1 | garder L4 |
| R3 | Espace vectoriel de dimension finie, de dimension infinie | définition | L4:l27-29,L6:l32-34,L5:l30-32,L9:l137,L9:l374-380,L10:l13,L10:l641-649 | I.A.1 | garder L6 |
| R4 | Un espace possédant une base finie est de dimension finie | remarque | L4:l31,L6:l36 | I.A.1 | garder L6 |
| R5 | K^n, K_n[X], M_{n,p}(K) sont de dimension finie | exemple | L4:l35,L6:l40,L10:l301-303 | I.A.1 | mixte |
| R6 | C est un R-espace vectoriel de dimension finie | exemple | L4:l37,L6:l42 | I.A.1 | garder L6 |
| R7 | L'espace nul est de dimension finie | exemple | L4:l39,L6:l44 | I.A.1 | garder L6 |
| R8 | Vect(e1,...,ep) est de dimension finie | exemple | L4:l41,L6:l46 | I.A.1 | garder L6 |
| R9 | K[X] est de dimension infinie | exemple | L4:l43-49,L6:l48-54,L10:l301-303 | I.A.1 | mixte |
| R10 | Savoir si un espace vectoriel est de dimension finie | méthode | L9:l382-384 | I.A.1 | garder L9 |
| R11 | Compléter une sous-famille libre d'une famille génératrice finie | proposition + preuve | L4:l56-58,l62,L4:l723-731,L6:l58-64,L6:l971-979 | I.A.2 | garder L6 |
| R12 | Théorème de la base incomplète | théorème + preuve | L4:l64-66,L4:l68,L6:l67-69,L6:l71,L5:l34-36,L5:l40,L9:l141,L10:l547-555 | I.A.2 | mixte |
| R13 | Théorème de la base extraite | théorème + preuve | L4:l70-72,L4:l74,L6:l73-75,L6:l77,L5:l34,l38,L5:l40,L9:l139,L9:l390-396,L10:l551-553,l557 | I.A.2 | mixte |
| R14 | Existence d'une base en dimension finie | corollaire + preuve | L4:l76-78,L4:l80,L6:l79-81,L6:l83,L5:l42,L9:l390-396,L10:l539-545 | I.A.2 | mixte |
| R15 | Compléter une famille libre par des vecteurs d'une famille génératrice G | théorème + preuve | L9:l402-412,L10:l559-565,L10:l580-604 | I.A.3 | contradiction C2 |
| R16 | Base incomplète et base extraite déduites du théorème précédent | preuve | L10:l567-578 | I.A.3 | autre preuve de R12 |
| R17 | Extraire une base d'une famille génératrice | méthode | L9:l398-400 | I.A.3 | garder L9 |
| R18 | Extraire une base d'une famille de cinq polynômes | exemple | L10:l606-629 | I.A.3 | garder L10 |
| R19 | Dans un espace engendré par n vecteurs, n+1 vecteurs sont liés | lemme + preuve | L4:l84-86,l90,L4:l733-765,L6:l87-93,L6:l981-1013,L9:l143-145,L9:l414-418,L9:l420-422 | I.B.1 | mixte |
| R20 | n+1 vecteurs liés : récurrence à partir de n=1 | preuve | L10:l806-851 | I.B.1 | autre preuve de R19 |
| R21 | Card L inférieur ou égal à Card G pour L libre et G génératrice | lemme | L10:l716-724 | I.B.1 | à compléter : le déduire du lemme R19 (une sous-famille de Card G + 1 vecteurs de L serait liée) |
| R22 | Dans R^n, plus de n vecteurs forment une famille liée | proposition + preuve | L10:l206-208,L10:l210-228 | I.B.1 | garder L10 |
| R23 | En dimension finie, toute famille libre et toute base sont finies | corollaire | L9:l431-435 | I.B.1 | à compléter : le déduire du lemme R19 |
| R24 | Théorème de la dimension et définition de la dimension | théorème + preuve | L4:l101-105,L4:l107,L6:l95-103,L6:l105-109,L5:l44-45,L9:l148-150,L9:l437-439,L9:l441-445,L10:l651-655,L10:l657-659,L10:l743-747 | I.B.2 | mixte |
| R25 | Toutes les bases ont même cardinal, par l'encadrement du cardinal | preuve | L10:l749 | I.C.1 | autre preuve de R24 |
| R26 | Notation dim_K E, dim E | définition | L4:l109,L6:l112 | I.B.2 | garder L6 |
| R27 | Dimension 0 et base vide de l'espace nul | remarque | L4:l162-166,L6:l160-164,L9:l386-388,L9:l447,L10:l663 | I.B.2 | mixte |
| R28 | Droite vectorielle, plan vectoriel | définition | L4:l156-160,L6:l154-158,L5:l47,L9:l449,L10:l930 | I.B.2 | mixte |
| R29 | K est un K-espace vectoriel de dimension 1 | exemple | L4:l113,L6:l116 | I.B.3 | garder L6 |
| R30 | C : dimension 2 sur R, dimension 1 sur C | exemple | L4:l115-117,L6:l118-120,L9:l425-427 | I.B.3 | mixte |
| R31 | Dimension de K^n et base canonique | exemple | L4:l119,L6:l122,L5:l304-310,L9:l425-427,L10:l490-498,L10:l665-671,L10:l673 | I.B.3 | mixte |
| R32 | Dimension de K_n[X] et base canonique | exemple | L4:l121,L6:l124,L5:l312,L9:l429,L10:l512-516,L10:l675 | I.B.3 | mixte |
| R33 | Dimension de M_{n,p}(K) et base canonique | exemple | L4:l123,L6:l126,L5:l316,L9:l429,L10:l521-531 | I.B.3 | mixte |
| R34 | Dimensions de S_n(K) et A_n(K) | exemple | L4:l125-129,L6:l128-132 | I.B.3 | garder L6 |
| R35 | Somme des dimensions de S_n(K) et A_n(K) | remarque | L4:l131,L6:l134 | I.B.3 | garder L6 |
| R36 | Prouver qu'un espace vectoriel est de dimension infinie | méthode | L4:l94 | I.B.4 | garder L4 |
| R37 | K[X] est de dimension infinie : famille libre des X^k | exemple | L4:l97,L6:l223,L5:l314 | I.B.4 | mixte |
| R38 | R[X], F(R,R) et R^N ne sont pas de dimension finie | exemple | L10:l678-686 | I.B.4 | garder L10 |
| R39 | Caractérisation de la dimension infinie par une suite libre | proposition + preuve | L6:l173-183,l217-221,L6:l1016-1028 | I.B.4 | HP PT/PTSI |
| R40 | Cardinal d'une famille libre, d'une famille génératrice en dimension n | proposition + preuve | L4:l168-178,L4:l180-184,L6:l167,l185-193,L6:l195-199,L5:l50-56,L9:l152-154,L9:l451-455,L10:l726-734 | I.C.1 | mixte |
| R41 | Cardinal d'une famille libre ou génératrice, par le lemme Card L, Card G | preuve | L10:l736-740 | I.C.1 | autre preuve de R40 |
| R42 | Plus de n vecteurs : liée ; moins de n vecteurs : non génératrice | remarque | L4:l186-190,L6:l201-205,L5:l50-56,L5:l193,L5:l211 | I.C.1 | mixte |
| R43 | Encadrer la dimension par le cardinal d'une famille | méthode | L4:l200-204,L6:l211-215 | I.C.1 | garder L6 |
| R44 | Trois polynômes n'engendrent pas K_3[X] | exemple | L4:l192,L6:l207 | I.C.1 | garder L6 |
| R45 | Trois vecteurs d'un plan vectoriel forment une famille liée | exemple | L4:l196,L6:l209 | I.C.1 | garder L6 |
| R46 | Famille libre maximale, famille génératrice minimale | définition | L5:l58-62,L5:l64 | I.C.2 | garder L5 |
| R47 | Caractérisation des bases en dimension n | théorème + preuve | L4:l209-221,L4:l768-772,L6:l230-244,L6:l1030-1034,L5:l66-72,L9:l156-158,L9:l457-461,L10:l751-763,L10:l765-775 | I.C.2 | mixte |
| R48 | Deux vecteurs non colinéaires d'un plan vectoriel en forment une base | exemple | L4:l225,L6:l248 | I.C.2 | garder L6 |
| R49 | Polynômes P_0,...,P_n avec deg P_k = k : base de K_n[X] | exemple | L4:l227-231,L6:l250-254 | I.C.2 | garder L6 |
| R50 | Base (1, 1+X, ..., 1+X+...+X^n) de R_n[X] | exemple | L10:l518 | I.C.2 | à compléter : justifier par les degrés |
| R51 | Montrer qu'une famille est une base | méthode | L5:l234-258,L9:l463-469 | I.C.2 | mixte |
| R52 | Base de R^3 selon la valeur d'un paramètre t | exemple | L10:l779-804 | I.C.2 | garder L10 |
| R53 | Trois vecteurs de R^3 forment une base : système et matrice inversible | exemple | L10:l423-488 | I.C.2 | garder L10 |
| R54 | n vecteurs de R^n et matrice inversible, avec application | méthode | L10:l500-510 | I.C.2 | à compléter : traiter l'application (matrice triangulaire à coefficients diagonaux non nuls) |
| R55 | Une base de M_2(R) autre que la base canonique | exemple | L10:l533-537 | I.C.2 | à compléter : vérifier la liberté puis conclure par la dimension 4 |
| R56 | Calculer la dimension d'un espace vectoriel | méthode | L5:l300-302,L5:l319-334,L10:l661 | I.C.3 | contradiction C1 |
| R57 | Trouver une base d'un espace vectoriel défini par des équations | méthode | L5:l260-269 | I.C.3 | garder L5 |
| R58 | Base et dimension de l'hyperplan x1+x2+x3+x4=0 de R^4 | exemple | L4:l133-151,L6:l136-150 | I.C.3 | à compléter : vérifier la liberté de (f1,f2,f3) |
| R59 | Base d'un sous-espace de R^4 défini par deux équations | exemple | L5:l272-294 | I.C.3 | garder L5 |
| R60 | Dimension de l'espace des solutions d'un système homogène | exemple | L10:l688-714 | I.C.3 | garder L10 |
| R61 | Solutions de y'-a(x)y=0 : droite vectorielle | exemple | L4:l235-249,L6:l258-272,L5:l154 | I.C.4 | mixte |
| R62 | Solutions de ay''+by'+cy=0 : plan vectoriel | exemple | L4:l251-257,L6:l274-280,L5:l156 | I.C.4 | mixte |
| R63 | Suites récurrentes linéaires d'ordre 2 : plan vectoriel | exemple | L4:l259-265,L6:l282-288 | I.C.4 | garder L6 |

# Extraits des sources

## L4 p. 1, lignes 13-273
2 Rang d'une application linéaire, théorème du rang .... 823
3 Isomorphismes et endomorphismes en dimension finie .. 825
4 Dimension de $\mathcal{L}(E,F)$ .... 826
Exercices .... 831

<!-- p. 2 -->
Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n$ et $p$ des entiers naturels, et $E$ désigne un $\mathbb{K}$ -espace vectoriel.

Terminologie Étant donné une famille finie $(a_{i})_{i\in I}$, le nombre d'éléments de I est appelé le cardinal de la famille, ou encore sa longueur ou sa taille.

### I Dimension d'un espace vectoriel

### 1 Espace vectoriel de dimension finie

Définition 1

Le $\mathbb{K}$ -espace vectoriel $E$ est dit de dimension finie s'il admet une famille génératrice (finie) $^{1}$. Dans le cas contraire, on dit que $E$ est de dimension infinie.

Remarque Une base étant en particulier une famille génératrice, si E possède une base, alors il est de dimension finie.

Ex. 1. Les $\mathbb{K}$ -espaces vectoriels de référence suivants possèdent une base, donc sont de dimension finie : $\mathbb{K}^n$, $\mathbb{K}_n[X]$, $\mathcal{M}_{n,p}(\mathbb{K})$.

Ex. 2. Le IR-espace vectoriel C est de dimension finie, puisqu'une base en est $(1, i)$.

Ex. 3. Le IK-espace vectoriel réduit au vecteur nul est de dimension finie, car admet comme famille génératrice la famille vide.

Ex. 4. Pour tout $(e_{1},\ldots,e_{p})\in E^{p}$, l'espace vectoriel $\operatorname{Vect}(e_{1},\ldots,e_{p})$ est de dimension finie.

Ex. 5. Le $\mathbb{K}$ -espace vectoriel $\mathbb{K}[X]$ est de dimension infinie. En effet, pour toute famille $(P_1, \ldots, P_n)$ de polynômes, en notant $d = \max\{0, \deg P_1, \ldots, \deg P_n\}$, on a :

$$
X^{d + 1} \notin \operatorname{Vect} (P_{1}, \dots , P_{n}),
$$

donc la famille $(P_{1},\ldots,P_{n})$ n'est pas génératrice de $\mathbb{K}[X]$.

1. Contrairement au programme de MPSI, le programme de PTSI n'envisage le caractère libre / générateur que pour des familles finies. Dans la suite de ce chapitre, le caractère fini des familles considérées ne sera plus précisé.

<!-- p. 3 -->
Proposition 1

Soit $\mathcal{G}$ une famille génératrice de $E$. Toute sous-famille libre de $\mathcal{G}$ peut, à l'aide d'éléments de $\mathcal{G}$, être complétée en une base de $E$.

.Démonstration page 827.

Principe de démonstration. Si $\mathcal{F}$ est une sous-famille libre de $\mathcal{G}$, considérer une sous-famille libre de $\mathcal{G}$ contenant $\mathcal{F}$ et de cardinal maximal, et montrer qu'elle est génératrice de $E$.

Théorème 2 (Théorème de la base incomplète)

Supposons E de dimension finie. Toute famille libre de E peut être complétée en une base de E.

Démonstration. Soit $\mathcal{F}$ une famille libre. Puisque $E$ est de dimension finie, on dispose d'une famille génératrice $\mathcal{G}$. Notons $\mathcal{G}'$ la famille obtenue en adjoignant les éléments de $\mathcal{F}$ à ceux de $\mathcal{G}$. Alors $\mathcal{G}'$ est une sur-famille de $\mathcal{G}$, donc est génératrice de $E$, et contient $\mathcal{F}$. D'après la proposition précédente, la famille $\mathcal{F}$ peut être complétée en une base de $E$ (à l'aide d'éléments de $\mathcal{G}'$ ).

Théorème 3 (Théorème de la base extraite)

De toute famille génératrice de E on peut extraire une base de E.

Démonstration. Soit $\mathcal{G}$ une famille génératrice de $E$. En utilisant la proposition 1, on peut compléter la famille vide (qui est une sous-famille libre de $\mathcal{G}$ ) en une base de $E$ à l'aide d'éléments de $\mathcal{G}$ ; on obtient ainsi une base de $E$ constituée d'éléments de $\mathcal{G}$.

Corollaire 4

Si E est de dimension finie, alors E admet une base.

Démonstration. Par définition, tout IK-espace vectoriel de dimension finie possède une famille génératrice ; le théorème de la base extraite nous assure alors qu'on peut en extraire une base.

### 2 Définition de la dimension

Lemme 5

Soit $n \in N$. Dans un K-espace vectoriel engendré par n vecteurs, toute famille de cardinal $n + 1$ est liée.

Démonstration page 827.

Principe de démonstration. Par récurrence sur n.

Exo 23.1

Point méthode Pour prouver que E est de dimension infinie, il suffit de prouver que, pour tout $p \in N^{*}$, il existe dans E une famille libre de cardinal p.

<!-- p. 4 -->
Ex. 6. On retrouve ainsi que $\mathbb{IK}[X]$ est de dimension infinie. En effet, pour tout $p \in \mathbb{IN}^*$, la famille $(1, X, \ldots, X^{p-1})$ est libre.

Avant d'énoncer le résultat suivant, rappelons que, par le théorème de la base incomplète, tout espace vectoriel de dimension finie possède au moins une base.

Si E est de dimension finie, alors toutes les bases de E ont même cardinal. Ce cardinal commun est appelé dimension de E.

Théorème 6

Démonstration. Supposons $E$ de dimension finie. Prouvons que toutes les bases de $E$ ont même cardinal. Soit $\mathcal{B}_1$ et $\mathcal{B}_2$ deux bases de $E$. Puisque $\mathcal{B}_2$ est génératrice de $E$, tout élément de $\mathcal{B}_1$ en est combinaison linéaire. Comme $\mathcal{B}_1$ est libre, le lemme 5 assure que card $\mathcal{B}_1 \leqslant \text{card } \mathcal{B}_2$. Vu les rôles symétriques joués par ces deux bases, on a l'inégalité inverse et donc l'égalité.

Notation La dimension du $\mathbb{K}$ -espace vectoriel $E$ se note $\dim_{\mathbb{K}} E$, ou plus simplement $\dim E$ s'il n'y a pas d'ambiguïté sur ce qu'est $\mathbb{K}$.

Ex. 7. Le IK-espace vectoriel IK est de dimension 1. Il admet pour base la famille (1), et plus généralement toute famille formée d'un unique élément non nul.

Ex. 8. Le IR-espace vectoriel C est de dimension 2 ; il admet pour base $(1, i)$.

Mais, C est aussi un C-espace vectoriel de dimension 1 d'après l'exemple qui précède.

Ex. 9. Le $\mathbb{IK}$ -espace vectoriel $\mathbb{IK}^n$ est de dimension $n$, puisqu'il admet pour base sa base canonique, constituée de $n$ vecteurs.

Ex. 10. Le $\mathbb{K}$ -espace vectoriel $\mathbb{K}_n[X]$ est de dimension $n + 1$, puisqu'il admet pour base sa base canonique $(X^k)_{0 \leqslant k \leqslant n}$, de cardinal $n + 1$.

Ex. 11. Le $\mathbb{K}$ -espace vectoriel $\mathcal{M}_{n,p}(\mathbb{IK})$ est de dimension $np$, puisqu'il admet pour base sa base canonique $\left(E_{i,j}\right)_{(i,j)\in [[1,n]]\times [[1,p]]}$, de cardinal $np$. En particulier, on a $\dim \mathcal{M}_n(\mathbb{IK}) = n^2$.

Ex. 12. Dans $\mathcal{M}_{n}(\mathbb{IK})$, les sous-espaces vectoriels $\mathcal{S}_{n}(\mathbb{IK})$ et $\mathcal{A}_{n}(\mathbb{IK})$ admettent respectivement pour bases les familles $\left(E_{i,j} + E_{j,i}\right)_{\substack{1\leqslant i\leqslant n\\ i\leqslant j\leqslant n}}$ et $\left(E_{i,j} - E_{j,i}\right)_{\substack{1\leqslant i\leqslant n\\ i < j\leqslant n}}$. On en déduit que :

$$
\dim \mathcal {S}_{n} (\mathbb {K}) = \frac {n (n + 1)}{2} \qquad \text {et} \qquad \dim \mathcal {A}_{n} (\mathbb {K}) = \frac {n (n - 1)}{2}.
$$

Remarque On retrouve bien $\dim\mathcal{S}_{n}(\mathbb{IK})+\dim\mathcal{A}_{n}(\mathbb{IK})=n^{2}=\dim\mathcal{M}_{n}(\mathbb{IK})$, ce qui est cohérent avec le fait que $\mathcal{S}_{n}(\mathbb{IK})$ et $\mathcal{A}_{n}(\mathbb{IK})$ sont supplémentaires (cf. page 757).

Ex. 13. Dans $E = \mathbb{R}^{4}$, considérons le sous-espace vectoriel :

$$
F = \left\{\left(x_{1}, x_{2}, x_{3}, x_{4}\right): x_{1} + x_{2} + x_{3} + x_{4} = 0 \right\}.
$$

Un vecteur $x = (x_{1}, x_{2}, x_{3}, x_{4}) \in \mathbb{R}^{4}$ appartient à F si, et seulement s'il s'écrit :

$$
x = (x_{1}, x_{2}, x_{3},-x_{1} - x_{2} - x_{3}) = x_{1} f_{1} + x_{2} f_{2} + x_{3} f_{3},
$$

$$
f_{3} = (0, 0, 1,-1)
$$

avec $f_1 = (1,0,0,-1)$, $f_2 = (0,1,0,-1)$ et $f_3 = (0,0,1,-1)$.

Par conséquent, la famille $(f_{1}, f_{2}, f_{3})$ est génératrice de F. De plus, on peut facilement montrer qu'elle est libre. Ainsi, c'est une base de F, et l'on a dim F = 3.

<!-- p. 5 -->
### Terminologie

- Un $\mathbb{K}$ -espace vectoriel de dimension 1 est appelé droite vectorielle.

- Un $\mathbb{K}$ -espace vectoriel de dimension 2 est appelé plan vectoriel.

### Au sujet de la dimension 0

Rappelons que $\{0\} = \operatorname{Vect}(\varnothing)$, et que card $\varnothing = 0$. Ainsi, l'espace vectoriel $\{0\}$ est de dimension 0. Le seul sous-espace vectoriel de E de dimension 0 est le sous-espace vectoriel réduit à $\{0\}$.

Si $E$ est de dimension finie $p \in \mathbb{N}$, et si $(e_1, \ldots, e_p)$ en est une base, nous convenons, lorsque $p = 0$, que la famille $(e_1, \ldots, e_p)$ désigne la base vide de l'espace vectoriel $\{0\}$.

### Cardinal d'une famille génératrice, d'une famille libre

Proposition 7

Supposons $E$ de dimension $n$. Alors:

Exo 23.4

- toute famille génératrice a au moins $n$ éléments;

- toute famille libre a au plus $n$ éléments.

Démonstration. On sait que toute base de E est de cardinal n. Par conséquent :

- toute famille génératrice de $E$ est de cardinal au moins $n$ car on peut en extraire une base (cf. théorème de la base extraite, théorème 3 de la page 815);

- toute famille libre est de cardinal au plus $n$ car on peut la compléter en une base (cf. théorème de la base incomplète, proposition 1 de la page 815).

Reformulation Si E est de dimension n et si $(x_{1},\ldots,x_{p})$ est une famille de p éléments de E, alors :

- si $p < n$, la famille $(x_1, \ldots, x_p)$ n'est pas génératrice de $E$ ;

- si p > n, la famille $(x_{1}, \ldots, x_{p})$ est liée.

Ex. 14. La famille $(X+1,2X^{2}-1,X^{3}+X+1)$ n'est pas génératrice de $\mathbb{IK}_{3}[X]$ puisqu'elle ne comporte que 3 éléments, alors que $\dim\mathbb{IK}_{3}[X]=4$.

Ex. 15. Trois vecteurs d'un même plan vectoriel forment une famille liée.

Point méthode Soit $(x_{1},\ldots,x_{p})$ une famille de p éléments d'un espace vectoriel E de dimension finie.

- Si la famille $(x_{1},\ldots ,x_{p})$ est génératrice de $E$, alors on a $\dim E\leqslant p$.

- Si la famille $(x_{1},\ldots ,x_{p})$ est libre, alors on a $\dim E\geqslant p$

<!-- p. 6 -->
### 3 Caractérisation des bases en dimension finie

### Théorème 8

```txt
Supposons E de dimension n. Soit B une famille d'éléments de E. Les assertions suivantes sont équivalentes :
(i) la famille B est une base de E ;
(ii) la famille B est libre et possède n éléments ;
(iii) la famille B est génératrice de E et possède n éléments.
Démonstration page 828
```

Principe de démonstration. Conséquence du théorème de la base incomplète et du théorème de la base extraite.

Ex. 16. Si E est un plan vectoriel, alors toute famille formée de deux vecteurs non colinéaires est une base de E.

Ex. 17. Dans le $\mathbb{K}$ -espace vectoriel $\mathbb{K}_n[X]$, considérons une famille $(P_0, \ldots, P_n)$ de $n + 1$ polynômes tels que, pour tout $k \in [[0, n]]$, on ait $\deg P_k = k$.

- Cette famille est échelonnée en degré, donc libre (cf. page 764).

- Comme $\dim \mathbb{IK}_n[X] = n + 1$, on en déduit immédiatement que cette famille de $n + 1$ éléments de $\mathbb{IK}_n[X]$ en est une base.

### Reformulation de certains résultats d'analyse en termes de dimension

Ex. 18. Soit a une fonction numérique continue sur un intervalle non trivial I.

Si l'on désigne par $A$ une primitive de la fonction continue $a$ sur l'intervalle $I$ et si l'on pose $y_{0}: x \mapsto \exp(A(x))$, alors l'équation différentielle homogène :

$$
y^{\prime} - a (x) y = 0
$$

a pour ensemble de solutions $S = \{k y_0 \mid k \in \mathbb{R}\} = \operatorname{Vect}(y_0)$ (cf. page 266).

Autrement dit, l'ensemble des solutions de cette équation différentielle est la droite vectorielle engendrée par la fonction non nulle $y_{0}$.

Ex. 19. Pour $(a, b, c) \in \mathbb{K}^{3}$ avec $a \neq 0$, l'équation différentielle homogène :

$$
a y^{\prime \prime} + b y^{\prime} + c y = 0
$$

admet pour ensemble de solutions un plan vectoriel, car engendré par deux fonctions non colinéaires (cf. page 274).

Ex. 20. Pour $(a, b) \in \mathbb{R}^2$, l'ensemble des suites $(u_n)_{n \in \mathbb{N}}$ vérifiant une relation de récurrence d'ordre 2 de la forme :

$$
\forall n \in \mathbb {N} u_{n + 2} = a u_{n + 1} + b u_{n}
$$

est un plan vectoriel, car engendré par deux suites non colinéaires (cf. page 325).

<!-- p. 7 -->
### 4 Sous-espace vectoriel d'un espace de dimension finie

Théorème 9

## L4 p. 14, lignes 715-780
$$
\dim \mathcal {L} (E, F) = \dim (E) \times \dim (F).
$$

<!-- p. 15 -->
## Démonstrations

Proposition 1 Notons $\Omega$ l'ensemble des sous-familles libres de $\mathcal{G}$ contenant $\mathcal{F}$. Il s'agit de montrer qu'il existe une famille $\mathcal{A} \in \Omega$ telle que $\mathcal{A}$ soit une base de $E$.

- L'ensemble $\Gamma = \{\text{card } \mathcal{A} \mid \mathcal{A} \in \Omega\}$ est une partie de IN, non vide (car card $\mathcal{F} \in \Gamma$ ) et majoré (par card $\mathcal{G}$ ). Par suite, $\Gamma$ admet un plus grand élément, que nous notons $p$.

- Soit $\mathcal{A} \in \Omega$ telle que card $\mathcal{A} = p$. Montrons que $\mathcal{A}$ est génératrice de $E$.

Pour cela, puisque $\mathcal{G}$ est génératrice, il suffit de montrer que tout vecteur $\mathcal{G}$ appartient à $\operatorname{Vect}(\mathcal{A})$. Soit $x \in \mathcal{G}$. En adjoignant le vecteur $x$ à la famille $\mathcal{A}$, on obtient une sous-famille de $\mathcal{G}$ contenant $\mathcal{F}$ et de cardinal $p+1$ ; par définition de $p$, cette famille est liée. La famille $\mathcal{A}$ étant libre, on a donc $x \in \operatorname{Vect}(\mathcal{A})$. D'où le caractère générateur de $\mathcal{A}$.

- La famille $\mathcal{A}$ appartenant à $\Omega$, elle est de plus libre, donc est une base de $E$. D'où le résultat.

Lemme 5 Soit $H_{n}$ la propriété à démontrer. Procédons par récurrence sur $n\in\mathbb{N}$.

- $H_0$ est triviale ; en effet, si $E$ est un IK-espace vectoriel engendré par la famille vide, alors $E$ est l'espace nul, et donc la seule famille à un élément de $E$ est la famille (0), qui est liée.

- Soit $n \geqslant 1$. Supposons $H_{n-1}$ et montrons $H_n$.

Soit $E = \text{Vect}(g_1, \ldots, g_n)$ un $\mathbb{K}$ -espace vectoriel engendré par $n$ vecteurs. Soit également $\mathcal{F} = (x_0, \ldots, x_n)$ une famille de $n + 1$ vecteurs de $E$. Montrons que $\mathcal{F}$ est liée.

Pour $k \in [0, n]$, il existe $\alpha_k \in \mathbb{K}$ et $z_k \in \text{Vect}(g_1, \ldots, g_{n-1})$ tels que :

$$
x_{k} = z_{k} + \alpha_{k} g_{n}.
$$

\* Si tous les scalaires $\alpha_{k}$ sont nuls, alors $(x_{1},\ldots,x_{n})$ est une famille de $n$ vecteurs appartenant à $\operatorname{Vect}(g_{1},\ldots,g_{n-1})$ ; elle est donc liée d'après $H_{n-1}$. A fortiori, la sur-famille $(x_{0},\ldots,x_{n})$ est liée.

\* Sinon, l'un au moins des $\alpha_{k}$ est non nul. Quitte à permuter les vecteurs, on peut alors supposer $\alpha_{0} \neq 0$. Si, pour tout $k \in [1, n]$, on pose $y_{k} = x_{k} - \frac{\alpha_{k}}{\alpha_{0}} x_{0}$, on a alors :

$$
y_{k} = (z_{k} + \alpha_{k} g_{n}) - \frac {\alpha_{k}}{\alpha_{0}} (z_{0} + \alpha_{0} g_{n}) = z_{k} - \frac {\alpha_{k}}{\alpha_{0}} z_{0}.
$$

Par suite, $(y_{1},\ldots,y_{n})$ est une famille de n vecteurs appartenant à $\operatorname{Vect}(g_{1},\ldots,g_{n-1})$. D'après $H_{n-1}$, cette famille est liée ; il existe donc des scalaires $\lambda_{1},\ldots,\lambda_{n}$ non tous nuls tels que :

$$
\sum_{k = 1}^{n} \lambda_{k} y_{k} = 0.
$$

En posant alors $\lambda_0 = -\sum_{j=1}^{n} \frac{\alpha_j \lambda_j}{\alpha_0}$, on a $\sum_{k=0}^{n} \lambda_k x_k = 0$. Cela prouve le caractère

lié de la famille $(x_{0},\ldots,x_{n})$, puisqu'au moins l'un des n derniers scalaires de la famille $(\lambda_{0},\ldots,\lambda_{n})$ est non nul.

Cela prouve $H_{n}$ et termine la récurrence.

<!-- p. 16 -->
Théorème 8 Les implications $(i) \Rightarrow (ii)$ et $(i) \Rightarrow (iii)$ sont immédiates.

(ii) $\Rightarrow$ (i) Supposons (ii). Comme B est une famille libre d'éléments de E, on peut, par le théorème de la base incomplète, la compléter en une base $B'$ de E. Comme dim E = n, on a card $B' = n$. Ainsi, B et $B'$ ont même cardinal. Comme l'une est une sous-famille de l'autre, on a donc nécessairement $B = B'$ ; en particulier, B est une base de E.

$(iii) \Rightarrow (i)$ Supposons $(iii)$. Puisque $\mathcal{B}$ est une famille génératrice de $E$, on peut, grâce au théorème de la base extraite, en extraire une base $\mathcal{B}'$. Comme $\dim E = n$, on a card $\mathcal{B}' = n$. Ainsi, $\mathcal{B}$ et $\mathcal{B}'$ ont même cardinal. Comme l'une est une sous-famille de l'autre, on a donc nécessairement $\mathcal{B} = \mathcal{B}'$ ; en particulier, $\mathcal{B}$ est une base de $E$.

### Théorème 9

- Toute famille libre de $F$ est aussi une famille libre de $E$, donc admet au plus $n$ éléments. Considérons-en une de cardinal maximal noté $p \leqslant n$ ; notons-la $(x_{1}, \ldots, x_{p})$.

- Pour tout élément $x$ de $F$, la famille $(x_1, \ldots, x_p, x)$ possède $p + 1$ éléments; elle n'est donc pas libre par définition de $p$. Par liberté de $(x_1, \ldots, x_p)$, on a alors $x \in \text{Vect}(x_1, \ldots, x_p)$. Par suite, la famille libre $(x_1, \ldots, x_p)$ est génératrice de $F$ ; il s'agit donc d'une base de $F$. Cela prouve que $F$ est de dimension finie et que $\dim F = p \leqslant n$.

- Prouvons maintenant que $F = E$ si, et seulement si, $p = n$.

## L5 p. 1, lignes 22-80
$$
\forall (\lambda_{1}, \dots , \lambda_{p}) \in \mathbb {K}^{p}, \quad \lambda_{1} \cdot x_{1} + \lambda_{2} \cdot x_{2} + \dots + \lambda_{p} \cdot x_{p} = 0_{E} \quad \Rightarrow \quad \lambda_{1} = \dots = \lambda_{p} = 0
$$

- $\mathcal{F}$ est une base de $E$ si elle est à la fois libre et génératrice.

Vocabulaire : Soit $\mathcal{B} = (e_1, \ldots, e_p)$ une base de $E$. Les scalaires $(x_1, \ldots, x_p)$ tels que $x = \sum_{i=1}^{p} x_i \cdot e_i$ s'appellent les coordonnées du vecteur $x$ dans la base $\mathcal{B}$.

### Espaces vectoriels de dimension finie

Définition : Un espace vectoriel est dit de dimension finie s'il a une famille génératrice finie.

Théorème 18.2.— Théorèmes de la base incomplète et de la base extraite —. Soit E un K-espace vectoriel de dimension finie.

- Si $\mathcal{L}$ est libre dans $E$, alors il existe une base $\mathcal{B}$ de $E$ telle que $\mathcal{L} \subset \mathcal{B}$.

- Si $\mathcal{G}$ est génératrice dans $E$, alors il existe une base $\mathcal{B}$ de $E$ telle que $\mathcal{B} \subset \mathcal{G}$.

Remarque : autrement dit, dans un espace de dimension finie, toute famille libre peut-être complétée en une base et de toute famille génératrice on peut extraire une base.

Corollaire 18.3.— Tout espace de dimension finie possède des bases.

Théorème-Définition 18.4.— Théorème de la dimension —. Soit E un espace vectoriel de dimension finie. Toutes les bases de E comportent exactement le même nombre fini d'éléments.
On appelle dimension de l'espace vectoriel E, le nombre commun de vecteurs à toutes les bases de E. Cet entier naturel est noté dim E.

Vocabulaire : Si dim E = 1 (resp. 2) E est appelé droite vectorielle (resp. un plan vectoriel).

<!-- p. 2 -->
### Familles de vecteurs en dimension finie

Proposition 18.5.— Familles libres et génératrices en dimension finie —. Soit E un espace vectoriel de dimension n et  $\mathcal{F}=(x_{1},\ldots,x_{p})$  une famille de p vecteurs de E.

- si F est libre, alors  $p \leqslant n$ ; • si p > n, alors F est liée;

- si F est génératrice, alors  $p \geqslant n$ ; • si p < n, alors F n'est pas génératrice.

Définition : Soit F une famille de p vecteurs d'un espace vectoriel E de dimension finie n.

- $\mathcal{F}$ est dite libre maximale, si $\mathcal{F}$ est libre et de cardinal $n$ ;

- $\mathcal{F}$ est dite génératrice minimale, si $\mathcal{F}$ est génératrice et de cardinal $n$.

Remarque : Si $\mathcal{F}$ est une base de $E$, alors Card $\mathcal{F} = \dim E$.

Théorème 18.6.— Caractérisation des bases en dimension finie —. Soit $E$ un espace vectoriel de dimension finie et $\mathcal{F}$ une famille de vecteurs de $E$. Les assertions suivantes sont équivalentes :

```txt
• F est une base
• F est génératrice minimale
• F est libre maximale
```

### Sous-espaces vectoriels en dimension finie

Proposition 18.7.— Dimension des sous-espaces —. Soit E un espace vectoriel de dimension finie. Soit  $F \subset E$  un sous-espace de E. Alors

$\dim F \leqslant \dim E$, avec égalité si et seulement si F = E

Proposition 18.8.— Formule de Grassmann —. Soit F et G deux sous-espaces d'un espace E de dimension finie. Alors F, G, $F \cap G$ et $F + G$ sont de dimensions finies et :

## L5 p. 4, lignes 146-164
avec les coefficients $a_{i,j} \in \mathbb{K}$ et $y_j$ connus.

### Exemples :

- Les droites du plan sont caractérisées par la donnée d'un système d'une équation à deux inconnues de la forme $a \cdot x + b \cdot y = c$, où le vecteur $(a, b)$ est non nul.

- Les plans de l'espace sont caractérisé par un système d'une seule équation à trois inconnues de la forme $a \cdot x + b \cdot y + c \cdot z = d$ où le vecteur $(a, b, c)$ est non nul. Les droites de l'espace $\mathbb{R}^3$ sont caractérisées par un système de deux équations linéaires à trois inconnues, de la forme $\left\{ \begin{array}{c} a \cdot x + b \cdot y + c \cdot z = d \\ a' \cdot x + b' \cdot y + c' \cdot z = d' \end{array} \right.$, avec les vecteurs $(a, b, c)$ et $(a', b', c')$ non colinéaires.

- Toute équation différentielle linéaire d'ordre 1 de la forme $a(x) \cdot y' + b(x) \cdot y = f(x)$ définie sur un intervalle $I$ où la fonction continue $a(\cdot)$ ne s'annule pas (les deux autres fonctions $b(\cdot)$ et $f(\cdot)$ étant également continues) peut être interprétée comme une équation linéaire dont les solutions de l'équation homogène associée forment un espace vectoriel de dimension 1.

- De même, toute équation différentielle d'ordre 2 de la forme $a \cdot y'' + b \cdot y' + c \cdot y = f(x)$, avec $a \neq 0$ correspond à une équation linéaire. L'ensemble des solutions de l'équation homogène associée forment un espace de dimension 2.

<!-- p. 5 -->
Méthodes

### Familles de vecteurs en dimension finie

### Familles finies de vecteurs libres, génératrices

## L5 p. 5, lignes 185-201
$$

② On traduit cette égalité vectorielle (on obtient souvent un système linéaire homogène).

3 On montre que la seule solution est $\lambda_{1}=\cdots=\lambda_{p}=0$.

On conclut que la seule combinaison linéaire de $u_{1}, \ldots, u_{p}$ qui donne le vecteur nul de E est la combinaison linéaire triviale $0 \cdot u_{1} + \cdots + 0 \cdot u_{p} = 0_{E}$. La famille F est libre.

Remarque : si la dimension de E est connue, une condition nécessaire pour que F soit libre est que Card F soit inférieur à dim E. Ainsi, si p = Card F > dim E, alors F est forcément liée!

### Méthode 18.2.— Comment montrer que F est une famille est génératrice de E

$\mathcal{F}$ engendre $E$ lorsque tout vecteur de $E$ peut s'écrire comme combinaison linéaire des vecteurs $u_{1},\ldots ,u_{p}$. Pour le vérifier :

☐ Soit $x \in E$ arbitraire. On cherche $(\lambda_{1}, \ldots, \lambda_{p})$ des scalaires tels que

$$

## L5 p. 5, lignes 203-219
$$

② On traduit cette égalité vectorielle, vous obtenez (souvent) un système linéaire.

3 On montre que ce système est compatible, c'est-à-dire qu'il possède (au moins) une solution (que l'on ne cherche pas à calculer). Pour cela, on peut échelonner ce système et montrer qu'il est compatible.

Ainsi, tout vecteur x de E peut s'écrire comme combinaison linéaire des vecteurs de F : cette famille est génératrice de E.

Remarque : si la dimension de E est connue, une condition nécessaire pour que F soit génératrice est que Card F soit supérieur à dim E. Ainsi, si p = Card F < dim E, alors F ne peut être génératrice!

<!-- p. 6 -->
### Bases d'un espace vectoriel de dimension finie

La notion de base est essentielle en algèbre linéaire de dimension finie. En effet, si E est un espace vectoriel de dimension finie, rapporté à une base $\mathcal{B} = (e_{1}, \ldots, e_{n})$ tout vecteur x de E s'écrit de façon unique sous la forme

$$
x = \sum_{i = 1}^{n} x_{i} \cdot e_{i}

## L5 p. 6, lignes 226-342
$$

désignent les coordonnées de $x$ et

$$
y.
$$

Méthode 18.3.— Comment montrer que B est une famille est une base de E

Soit  $\mathcal{B} = (e_1, \ldots, e_p)$  une famille finie de vecteurs de E. Pour montrer que B est une base, tout dépend si la dimension de E est connue.

▶ Si dim E n'est pas connue, vous pouvez montrer que B est libre et génératrice, ou bien utiliser la caractérisation des bases (théorème 18.1):

① Soit  $x \in E$  arbitraire. On cherche  $(\lambda_1, \ldots, \lambda_p)$  des scalaires tels que

$\lambda_1 \cdot e_1 + \lambda_2 \cdot e_2 + \cdots + \lambda_p \cdot e_p = x$.

② On traduit cette égalité vectorielle sous la forme d'un système linéaire.

③ On montre qu'il admet une unique solution.

Ainsi, tout vecteur de E s'écrit de manière unique comme combinaison linéaire de  $e_1, \ldots, e_p$. Par conséquent B est une base de E et dim E = p.

▶ Si dim E est connue, vous utilisez la caractérisation des bases (théorème 18.6):

① On vérifie que B a exactement n vecteurs (si  $n \neq p$, B n'est pas une base de E).

② On montre, au choix, que B est libre ou que B est génératrice.

Ainsi, B est libre maximale ou génératrice minimale, c'est donc une base de E.

### Mise en œuvre : exercice 18.4

```txt
Méthode 18.4.— Comment trouver une base d'un espace vectoriel
Lorsqu'un espace vectoriel E est donné par des équations :
① Considérer un vecteur x.
② Résoudre les équations relativement au vecteur x : il s'agit d'un système linéaire que l'on résout à l'aide du pivot de Gauss : les variables principales s'expriment en fonction des variables libres (paramètres).
③ Exprimer le vecteur x comme combinaison linéaire d'une famille B de vecteurs en faisant intervenir les paramètres.
Ainsi tout vecteur de E s'écrit de manière unique comme combinaison linéaire de vecteurs de B, c'est une base de E.
```

### Mise en œuvre : exercice 18.2.

<!-- p. 7 -->
Exemple : déterminer une base de l'espace vectoriel :

$$
E = \left\{x = (x_{1}, x_{2}, x_{3}, x_{4}) \in \mathbb {R}^{4} \mid x_{1} - 2 x_{2} + x_{4} = x_{1} - 4 x_{2} - x_{3} + 3 x_{4} = 0 \right\}.
$$

1 Soit $x = (x_{1}, x_{2}, x_{3}, x_{4}) \in \mathbb{R}^{4}$.

② Appliquons l'algorithme de Gauss, il vient :

$$
x \in E \iff \left\{ \begin{array}{l l} x_{1} & -2 x_{2} \\ x_{1} & -4 x_{2} \end{array} \right. \quad \begin{array}{r l} + x_{4} & = 0 \\ -x_{3} & + 3 x_{4} \end{array} \quad \Longleftrightarrow \quad \left\{ \begin{array}{l l} 1 x_{1} & -2 x_{2} \\ & -2 x_{2} \end{array} \right. \quad \begin{array}{r l} + x_{4} & = 0 \\ + 2 x_{4} & = 0 \end{array}
$$

Ce système est de rang 2, il y a 2 variables principales, $x_{1}$ et $x_{2}$ et 2 variables libres, $x_{3}$ et $x_{4}$. On les passe au second membre et on résout par remontée pour obtenir :

$$
x \in E \iff \left\{ \begin{array}{r r r r} x_{1} & -2 x_{2} & = & -x_{4} \\ & -2 x_{2} & = x_{3} & -2 x_{4} \end{array} \right. \iff \left\{ \begin{array}{r r r r} x_{1} & = -x_{3} & + x_{4} \\ & x_{2} & = -\frac {1}{2} x_{3} & + x_{4} \end{array} \right.
$$

3 Ainsi $x = (-x_{3} + x_{4},-\frac{1}{2} x_{3} + x_{4}, x_{3}, x_{4}) = x_{3} \cdot (-1,-\frac{1}{2}, 1, 0) + x_{4} \cdot (1, 1, 0, 1) = x_{3} \cdot u_{1} + x_{4} \cdot u_{2}$, où on a noté $u_{1} = (-1,-\frac{1}{2}, 1, 0)$ et $u_{2} = (1, 1, 0, 1)$.

La famille à deux vecteurs $(u_{1}, u_{2})$ est donc génératrice dans E. Comme ces deux vecteurs ne sont pas colinéaires, la famille est libre. C'est une base de E.

Remarque : lorsque $E$ est donné comme une somme directe de sous-espaces vectoriels, on obtient une base de $E$ en regroupant des bases de chacun des sous-espaces (méthode 18.7).

### Espaces et sous-espaces vectoriels en dimension finie

### Dimension

Comme nous allons le voir, il existe plusieurs méthodes pour calculer de la dimension d'un espace vectoriel E, la plus directe est d'utiliser le théorème de la dimension. Cela revient à compter le nombre de vecteurs d'une de ses bases. C'est ainsi que l'on démontre que les espaces suivants sont de dimension finie :

- $E = \mathbb{K}^n$ est de dimension finie $n$. Une base de $E$ est donnée par $\mathcal{B} = (e_1, e_2, \ldots, e_n)$ où

$$
\begin{array}{r c l} e_{1} & = & (1, 0, 0, \ldots , 0, 0) \\ e_{2} & = & (0, 1, 0, \ldots , 0, 0) \\ & \vdots & \ddots \\ e_{n} & = & (0, 0, 0, \ldots , 0, 1) \end{array}
$$

B est appelée la base canonique de $E = K^{n}$.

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

## L6 p. 1, lignes 18-296
IV Formes linéaires et hyperplans en dimension finie .. 922
1 Expression d'une forme linéaire dans une base ..... 922
2 Hyperplans vectoriels et dimension finie ..... 922
Exercices ..... 931

<!-- p. 2 -->
Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n$ et $p$ des entiers naturels, et $E$ désigne un $\mathbb{K}$ -espace vectoriel.

Terminologie Étant donné une famille finie $(a_{i})_{i\in I}$, le nombre d'éléments de I est appelé le cardinal de la famille, ou encore sa longueur ou sa taille.

### I Dimension d'un espace vectoriel

### 1 Espace vectoriel de dimension finie

Définition 1

Le $\mathbb{K}$ -espace vectoriel $E$ est dit de dimension finie s'il admet une famille génératrice finie. Dans le cas contraire, on dit que $E$ est de dimension infinie.

Remarque Une base étant en particulier une famille génératrice, si E possède une base finie, alors il est de dimension finie.

Ex. 1. Les $\mathbb{K}$ -espaces vectoriels de référence suivants possèdent une base finie, donc sont de dimension finie: $\mathbb{K}^n$, $\mathbb{K}_n[X]$, $\mathcal{M}_{n,p}(\mathbb{K})$.

Ex. 2. Le IR-espace vectoriel $\mathbb{C}$ est de dimension finie, puisqu'une base en est $(1,i)$.

Ex. 3. Le IK-espace vectoriel réduit au vecteur nul est de dimension finie, car admet comme famille génératrice la famille vide.

Ex. 4. Pour tout $(e_{1},\ldots,e_{p})\in E^{p}$, l'espace vectoriel $\operatorname{Vect}(e_{1},\ldots,e_{p})$ est de dimension finie.

Ex. 5. Le $\mathbb{K}$ -espace vectoriel $\mathbb{K}[X]$ est de dimension infinie. En effet, si $(P_1, \ldots, P_n)$ est une famille finie de polynômes, alors en notant $d = \max\{0, \deg P_1, \ldots, \deg P_n\}$, on a :

$$
X^{d + 1} \notin \operatorname{Vect} (P_{1}, \dots , P_{n}),
$$

donc la famille $(P_{1},\ldots,P_{n})$ n'est pas génératrice de $\mathbb{K}[X]$.

Proposition 1

Soit $\mathcal{G}$ une famille génératrice finie de $E$. Toute sous-famille libre de $\mathcal{G}$ peut, à l'aide d'éléments de $\mathcal{G}$, être complétée en une base de $E$.

Démonstration page 925

Principe de démonstration. Si $\mathcal{F}$ est une sous-famille libre de $\mathcal{G}$, considérer une sous-famille libre de $\mathcal{G}$ contenant $\mathcal{F}$ et de cardinal maximal, et montrer qu'elle est génératrice de $E$.

<!-- p. 3 -->
Théorème 2 (Théorème de la base incomplète)

Supposons E de dimension finie. Toute famille libre finie de E peut être complétée en une base de E.

Démonstration. Soit $\mathcal{F}$ une famille libre finie. Puisque $E$ est de dimension finie, on dispose d'une famille génératrice finie $\mathcal{G}$. Notons $\mathcal{G}'$ la famille finie obtenue en adjoignant les éléments de $\mathcal{F}$ à ceux de $\mathcal{G}$. Alors $\mathcal{G}'$ est une sur-famille de $\mathcal{G}$, donc est génératrice de $E$, et contient $\mathcal{F}$. D'après la proposition précédente, la famille $\mathcal{F}$ peut être complétée en une base de $E$ (à l'aide d'éléments de $\mathcal{G}'$ ).

Théorème 3 (Théorème de la base extraite)

De toute famille génératrice finie de E on peut extraire une base de E.

Démonstration. Soit $\mathcal{G}$ une famille génératrice finie de $E$. En utilisant la proposition 1, on peut compléter la famille vide (qui est une sous-famille libre de $\mathcal{G}$ ) en une base de $E$ à l'aide d'éléments de $\mathcal{G}$ ; on obtient ainsi une base de $E$ constituée d'éléments de $\mathcal{G}$.

Corollaire 4

Si E est de dimension finie, alors E admet une base finie.

Démonstration. Par définition, tout IK-espace vectoriel de dimension finie possède une famille génératrice finie ; le théorème de la base extraite nous assure alors qu'on peut en extraire une base finie.

### 2 Définition de la dimension

Lemme 5

Soit $n \in N$. Dans un K-espace vectoriel engendré par n vecteurs, toute famille de cardinal $n + 1$ est liée.

Démonstration page 925

Principe de démonstration. Par récurrence sur n.

Avant d'énoncer le résultat suivant, rappelons que, par le théorème de la base incomplète, tout espace vectoriel de dimension finie possède au moins une base finie.

Exo 24.1

Théorème 6

Exo 24.2

Si E est de dimension finie, alors toutes les bases de E sont finies et ont même cardinal. Ce cardinal commun est appelé dimension de E.

Démonstration. Supposons E de dimension finie.

- Prouvons que toute base de $E$ est finie. L'espace $E$ est de dimension finie, il possède une famille génératrice $\mathcal{G}$ finie. Si $\mathcal{F}$ est une famille infinie d'éléments de $E$, alors on peut en extraire une sous-famille finie de cardinal card $\mathcal{G} + 1$. D'après le lemme précédent, cette sous-famille est liée; la famille $\mathcal{F}$ est donc liée aussi, donc n'est pas une base de $E$.

- Prouvons maintenant que toutes les bases de $E$ ont même cardinal. Soit $\mathcal{B}_{1}$ et $\mathcal{B}_{2}$ deux bases de $E$. Puisque $\mathcal{B}_{2}$ est génératrice de $E$, tout élément de $\mathcal{B}_{1}$ en est combinaison linéaire. Comme $\mathcal{B}_{1}$ est libre, le lemme 5 assure que card $\mathcal{B}_{1} \leqslant$ card $\mathcal{B}_{2}$. Vu les rôles symétriques joués par ces deux bases, on a l'inégalité inverse et donc l'égalité.

<!-- p. 4 -->
Notation La dimension du $\mathbb{K}$ -espace vectoriel $E$ se note $\dim_{\mathbb{K}} E$, ou plus simplement $\dim E$ s'il n'y a pas d'ambiguïté sur ce qu'est le corps $\mathbb{K}$.

Ex. 6. Le IK-espace vectoriel IK est de dimension 1. Il admet pour base la famille (1), et plus généralement toute famille formée d'un unique élément non nul.

Ex. 7. Le IR-espace vectoriel C est de dimension 2 ; il admet pour base $(1, i)$.

Mais, C est aussi un C-espace vectoriel de dimension 1 d'après l'exemple qui précède.

Ex. 8. Le $\mathbb{K}$ -espace vectoriel $\mathbb{K}^n$ est de dimension $n$, puisqu'il admet pour base sa base canonique, constituée de $n$ vecteurs.

Ex. 9. Le $\mathbb{K}$ -espace vectoriel $\mathbb{K}_n[X]$ est de dimension $n + 1$, puisqu'il admet pour base sa base canonique $(X^k)_{0 \leqslant k \leqslant n}$, de cardinal $n + 1$.

Ex. 10. Le $\mathbb{K}$ -espace vectoriel $\mathcal{M}_{n,p}(\mathbb{K})$ est de dimension $np$, puisqu'il admet pour base sa base canonique $\left(E_{i,j}\right)_{(i,j)\in[[1,n]]\times[[1,p]]}$, de cardinal $np$. En particulier, on a $\dim \mathcal{M}_n(\mathbb{K}) = n^2$.

Ex. 11. Dans $\mathcal{M}_{n}(\mathbb{IK})$, les sous-espaces vectoriels $\mathcal{S}_{n}(\mathbb{IK})$ et $\mathcal{A}_{n}(\mathbb{IK})$ admettent respectivement pour bases les familles $\left(E_{i,j} + E_{j,i}\right)_{\substack{1\leqslant i\leqslant n\\ i\leqslant j\leqslant n}}$ et $\left(E_{i,j} - E_{j,i}\right)_{\substack{1\leqslant i\leqslant n\\ i < j\leqslant n}}$. On en déduit que :

$$
\dim \mathcal {S}_{n} (\mathbb {K}) = \frac {n (n + 1)}{2} \qquad \mathrm{et} \qquad \dim \mathcal {A}_{n} (\mathbb {K}) = \frac {n (n - 1)}{2}.
$$

Remarque On retrouve bien $\dim \mathcal{S}_n(\mathbb{IK}) + \dim \mathcal{A}_n(\mathbb{IK}) = n^2 = \dim \mathcal{M}_n(\mathbb{IK})$, ce qui est cohérent avec le fait que $\mathcal{S}_n(\mathbb{IK})$ et $\mathcal{A}_n(\mathbb{IK})$ sont supplémentaires (cf. page 840)..

Ex. 12. Dans $E = \mathbb{R}^4$, considérons le sous-espace vectoriel :

$$
F = \left\{\left(x_{1}, x_{2}, x_{3}, x_{4}\right): x_{1} + x_{2} + x_{3} + x_{4} = 0 \right\}.
$$

Un vecteur $x = (x_{1}, x_{2}, x_{3}, x_{4}) \in \mathbb{R}^{4}$ appartient à F si, et seulement s'il s'écrit :

$$
x = (x_{1}, x_{2}, x_{3},-x_{1} - x_{2} - x_{3}) = x_{1} f_{1} + x_{2} f_{2} + x_{3} f_{3},
$$

avec $f_{1} = (1,0,0,-1)$, $f_{2} = (0,1,0,-1)$ et $f_{3} = (0,0,1,-1)$.

Par conséquent, la famille $(f_{1}, f_{2}, f_{3})$ est génératrice de F. De plus, on peut facilement montrer qu'elle est libre. Ainsi, c'est une base de F, et l'on a dim F = 3.

### Terminologie

- Un $\mathbb{K}$ -espace vectoriel de dimension 1 est appelé droite vectorielle.

- Un $\mathbb{K}$ -espace vectoriel de dimension 2 est appelé plan vectoriel.

### Au sujet de la dimension 0

Rappelons que $\{0\} = \operatorname{Vect}(\varnothing)$, et que card $\varnothing = 0$. Ainsi, l'espace vectoriel $\{0\}$ est de dimension 0. Le seul sous-espace vectoriel de E de dimension 0 est le sous-espace vectoriel réduit à $\{0\}$.

Si $E$ est de dimension finie $p \in \mathbb{N}$, et si $(e_1, \ldots, e_p)$ en est une base, nous convenons, lorsque $p = 0$, que la famille $(e_1, \ldots, e_p)$ désigne la base vide de l'espace vectoriel $\{0\}$.

<!-- p. 5 -->
Proposition 7

Proposition 8

Les propositions suivantes sont équivalentes :

(i) E est de dimension infinie;

(ii) il existe une suite  $(x_{n})_{n\in\mathbb{N}}$  d'éléments de E qui est libre;

(iii) pour tout  $n\in IN^{*}$, il existe une famille de n éléments de E qui est libre.

Démonstration page 926

### Cardinal d'une famille génératrice, d'une famille libre

Supposons $E$ de dimension $n$. Alors:

Exo 24.3

- toute famille génératrice a au moins $n$ éléments;

- toute famille libre est finie, et a au plus $n$ éléments.

Démonstration. On sait que toute base de E est de cardinal n. Par conséquent :

- toute famille libre est de cardinal au plus n car on peut la compléter en une base (cf. théorème de la base incomplète, proposition 1 de la page 908);

- toute famille génératrice de $E$ est de cardinal au moins $n$ car on peut en extraire une base (cf. théorème de la base extraite, théorème 3 de la page 909).

Reformulation Si E est de dimension n et si $(x_{1},\ldots,x_{p})$ est une famille de p éléments de E, alors :

- si $p < n$, la famille $(x_1, \ldots, x_p)$ n'est pas génératrice de $E$ ;

- si $p > n$, la famille $(x_1, \ldots, x_p)$ est liée.

Ex. 13. La famille $(X+1,2X^{2}-1,X^{3}+X+1)$ n'est pas génératrice de $\mathbb{IK}_{3}[X]$ puisqu'elle ne comporte que 3 éléments, alors que $\dim\mathbb{IK}_{3}[X]=4$.

Ex. 14. Trois vecteurs d'un même plan vectoriel forment une famille liée.

Point méthode Soit $(x_{1},\ldots,x_{p})$ une famille de p éléments d'un espace vectoriel E de dimension finie.

- Si la famille $(x_{1},\ldots ,x_{p})$ est génératrice de $E$, alors on a $\dim E\leqslant p$.

- Si la famille $(x_{1},\ldots ,x_{p})$ est libre, alors on a $\dim E\geqslant p$.

### Espaces vectoriels de dimension infinie

Exo 24.4

Principe de démonstration. Si E est de dimension infinie, on peut construire par récurrence une suite $(x_{n})_{n\in\mathbb{N}}$ répondant au problème.

Ex. 15. On retrouve que $\mathbb{IK}[X]$ est de dimension infinie (cf. exemple 5 de la page 908) puisque la famille $(X^k)_{k\in \mathbb{N}}$ est libre.

<!-- p. 6 -->
### 3 Caractérisation des bases en dimension finie

### Théorème 9

```txt
Supposons E de dimension n. Soit B une famille d'éléments de E. Les assertions suivantes sont équivalentes :
(i) la famille B est une base de E ;
(ii) la famille B est libre et possède n éléments ;
(iii) la famille B est génératrice de E et possède n éléments.
Démonstration page 926
```

Principe de démonstration. Conséquence du théorème de la base incomplète et du théorème de la base extraite.

Ex. 16. Si E est un plan vectoriel, alors toute famille formée de deux vecteurs non colinéaires est une base de E.

Ex. 17. Dans le $\mathbb{K}$ -espace vectoriel $\mathbb{K}_n[X]$, considérons une famille $(P_0, \ldots, P_n)$ de $n + 1$ polynômes tels que, pour tout $k \in [[0, n]]$, on ait $\deg P_k = k$.

- Cette famille est échelonnée en degré, donc libre (cf. page 849).

- Comme $\dim \mathbb{IK}_n[X] = n + 1$, on en déduit immédiatement que cette famille de $n + 1$ éléments de $\mathbb{IK}_n[X]$ en est une base.

### Reformulation de certains résultats d'analyse en termes de dimension

Ex. 18. Soit a une fonction numérique continue sur un intervalle non trivial I.

Si l'on désigne par $A$ une primitive de la fonction continue $a$ sur l'intervalle $I$ et si l'on pose $y_{0}: x \mapsto \exp(A(x))$, alors l'équation différentielle homogène :

$$
y^{\prime} - a (x) y = 0
$$

a pour ensemble de solutions $S = \{k y_0 \mid k \in \mathbb{R}\} = \operatorname{Vect}(y_0)$ (cf. page 278).

Autrement dit, l'ensemble des solutions de cette équation différentielle est la droite vectorielle engendrée par la fonction non nulle $y_{0}$.

Ex. 19. Pour $(a, b, c) \in \mathbb{K}^{3}$ avec $a \neq 0$, l'équation différentielle homogène :

$$
a y^{\prime \prime} + b y^{\prime} + c y = 0
$$

admet pour ensemble de solutions un plan vectoriel, car engendré par deux fonctions non colinéaires (cf. page 286).

Ex. 20. Pour $(a,b)\in\mathbb{R}^{2}$, l'ensemble des suites $(u_{n})_{n\in\mathbb{N}}$ vérifiant une relation de récurrence d'ordre 2 de la forme :

$$
\forall n \in \mathbb {N} u_{n + 2} = a u_{n + 1} + b u_{n}
$$

est un plan vectoriel, car engendré par deux suites non colinéaires (cf. page 339).

<!-- p. 7 -->
### 4 Sous-espace vectoriel d'un espace de dimension finie

Théorème 10

## L6 p. 18, lignes 963-1042
-Démonstration page 930.

Principe de démonstration. Partir d'une base de F.

<!-- p. 19 -->
## Démonstrations

Proposition 1 Notons $\Omega$ l'ensemble des sous-familles libres de $\mathcal{G}$ contenant $\mathcal{F}$. Il s'agit de montrer qu'il existe une famille $\mathcal{A} \in \Omega$ telle que $\mathcal{A}$ soit une base de $E$.

- L'ensemble $\Gamma = \{\text{card } \mathcal{A} \mid \mathcal{A} \in \Omega\}$ est une partie de IN, non vide (car card $\mathcal{F} \in \Gamma$ ) et majoré (par card $\mathcal{G}$ ). Par suite, $\Gamma$ admet un plus grand élément, que nous notons $p$.

- Soit $\mathcal{A} \in \Omega$ telle que card $\mathcal{A} = p$. Montrons que $\mathcal{A}$ est génératrice de $E$.

Pour cela, puisque $\mathcal{G}$ est génératrice, il suffit de montrer que tout vecteur $\mathcal{G}$ appartient à $\operatorname{Vect}(\mathcal{A})$. Soit $x \in \mathcal{G}$. En adjoignant le vecteur $x$ à la famille $\mathcal{A}$, on obtient une sous-famille de $\mathcal{G}$ contenant $\mathcal{F}$ et de cardinal $p+1$ ; par définition de $p$, cette famille est liée. La famille $\mathcal{A}$ étant libre, on a donc $x \in \operatorname{Vect}(\mathcal{A})$. D'où le caractère générateur de $\mathcal{A}$.

- La famille $\mathcal{A}$ appartenant à $\Omega$, elle est de plus libre, donc est une base de $E$. D'où le résultat.

Lemme 5 Soit $H_{n}$ la propriété à démontrer. Procédons par récurrence sur $n \in \mathbb{N}$.

- $H_0$ est triviale ; en effet, si $E$ est un IK-espace vectoriel engendré par la famille vide, alors $E$ est l'espace nul, et donc la seule famille à un élément de $E$ est la famille (0), qui est liée.

- Soit $n \geqslant 1$. Supposons $H_{n-1}$ et montrons $H_n$.

Soit $E = \text{Vect}(g_1, \ldots, g_n)$ un $\mathbb{K}$ -espace vectoriel engendré par $n$ vecteurs. Soit également $\mathcal{F} = (x_0, \ldots, x_n)$ une famille de $n + 1$ vecteurs de $E$. Montrons que $\mathcal{F}$ est liée.

Pour $k \in [0, n]$, il existe $\alpha_k \in \mathbb{K}$ et $z_k \in \text{Vect}(g_1, \ldots, g_{n-1})$ tels que :

$$
x_{k} = z_{k} + \alpha_{k} g_{n}.
$$

\* Si tous les scalaires $\alpha_{k}$ sont nuls, alors $(x_{1},\ldots,x_{n})$ est une famille de $n$ vecteurs appartenant à $\operatorname{Vect}(g_{1},\ldots,g_{n-1})$ ; elle est donc liée d'après $H_{n-1}$. A fortiori, la sur-famille $(x_{0},\ldots,x_{n})$ est liée.

\* Sinon, l'un au moins des $\alpha_{k}$ est non nul. Quitte à permuter les vecteurs, on peut alors supposer $\alpha_{0} \neq 0$. Si, pour tout $k \in [1, n]$, on pose $y_{k} = x_{k} - \frac{\alpha_{k}}{\alpha_{0}} x_{0}$, on a alors :

$$
y_{k} = (z_{k} + \alpha_{k} g_{n}) - \frac {\alpha_{k}}{\alpha_{0}} (z_{0} + \alpha_{0} g_{n}) = z_{k} - \frac {\alpha_{k}}{\alpha_{0}} z_{0}.
$$

Par suite, $(y_{1},\ldots,y_{n})$ est une famille de n vecteurs appartenant à $\operatorname{Vect}(g_{1},\ldots,g_{n-1})$. D'après $H_{n-1}$, cette famille est liée ; il existe donc des scalaires $\lambda_{1},\ldots,\lambda_{n}$ non tous nuls tels que :

$$
\sum_{k = 1}^{n} \lambda_{k} y_{k} = 0.
$$

En posant alors $\lambda_0 = -\sum_{j=1}^{n} \frac{\alpha_j \lambda_j}{\alpha_0}$, on a $\sum_{k=0}^{n} \lambda_k x_k = 0$. Cela prouve le caractère

lié de la famille $(x_{0},\ldots,x_{n})$, puisqu'au moins l'un des n derniers scalaires de la famille $(\lambda_{0},\ldots,\lambda_{n})$ est non nul.

Cela prouve $H_{n}$ et termine la récurrence.

<!-- p. 20 -->
### Proposition 8

$(i) \Rightarrow (ii)$ Supposons $E$ de dimension infinie et construisons par récurrence une suite $(x_n)_{n \in \mathbb{N}}$ libre.

- Puisque $E$ n'est pas de dimension finie, il n'est pas réduit à $\{0\}$ et l'on peut y trouver un élément $x_{0}$ non nul. Ainsi $(x_{0})$ est libre.

- Supposons construite une famille libre $(x_0, \ldots, x_k)$. Comme $E$ n'est pas de dimension finie, $(x_0, \ldots, x_k)$ n'est pas une famille génératrice de $E$. Il existe donc un $x_{k+1} \in E$ tel que $x_{k+1} \notin \operatorname{Vect}(x_0, \ldots, x_k)$. Par suite, $(x_0, \ldots, x_{k+1})$ est libre.

La suite $(x_{n})_{n\in\mathbb{N}}$ ainsi construite est libre puisque, pour tout $k\in IN$, la famille $(x_{0},\ldots,x_{k})$ est libre.

(ii) $\Rightarrow$ (iii) Immédiat.

$(iii) \Rightarrow (i)$ Par la contraposée. Si E est de dimension finie, alors en notant $n = \dim E$, toute famille d'éléments de E contenant strictement plus de n éléments est liée (cf. proposition 7 de la page 911).

Théorème 9 Les implications $(i) \Rightarrow (ii)$ et $(i) \Rightarrow (iii)$ sont immédiates.

(ii) $\Rightarrow$ (i) Supposons (ii). Comme B est une famille libre finie d'éléments de E, on peut, par le théorème de la base incomplète, la compléter en une base $B'$ de E. Comme dim E = n, on a card $B' = n$. Ainsi, B et $B'$ ont même cardinal. Comme l'une est une sous-famille de l'autre, on a donc nécessairement $B = B'$ ; en particulier, B est une base de E.

$(iii) \Rightarrow (i)$ Supposons $(iii)$. Puisque $\mathcal{B}$ est une famille génératrice finie de $E$, on peut, grâce au théorème de la base extraite, en extraire une base $\mathcal{B}'$. Comme $\dim E = n$, on a card $\mathcal{B}' = n$. Ainsi, $\mathcal{B}$ et $\mathcal{B}'$ ont même cardinal. Comme l'une est une sous-famille de l'autre, on a donc nécessairement $\mathcal{B} = \mathcal{B}'$ ; en particulier, $\mathcal{B}$ est une base de $E$.

### Théorème 10

- Toute famille libre de $F$ est aussi une famille libre de $E$, donc admet au plus $n$ éléments. Considérons-en une de cardinal maximal noté $p \leqslant n$ ; notons-la $(x_{1}, \ldots, x_{p})$.

- Pour tout élément $x$ de $F$, la famille $(x_1, \ldots, x_p, x)$ possède $p + 1$ éléments; elle n'est donc pas libre par définition de $p$. Par liberté de $(x_1, \ldots, x_p)$, on a alors $x \in \text{Vect}(x_1, \ldots, x_p)$. Par suite, la famille libre $(x_1, \ldots, x_p)$ est génératrice de $F$ ; il s'agit donc d'une base de $F$. Cela prouve que $F$ est de dimension finie et que $\dim F = p \leqslant n$.

- Prouvons maintenant que $F = E$ si, et seulement si, $p = n$.

## L9 p. 4, lignes 129-166
- Déf : Famille liée.

- Déf : Base.

- Th : Caractérisation : une famille de vecteurs est une base ssi cette famille est libre et génératrice.

- Prop : Soit $\mathcal{B}$ une famille de vecteurs et $F = \operatorname{Vect}(\mathcal{B})$. B est une base de $F$ ssi $\mathcal{B}$ est une famille libre de $F$.

- Déf : Espace vectoriel de dimension finie.

– Th : Théorème de la base extraite.

– Th : Théorème de la base incomplète.

- Prop : Une famille de $n+1$ vecteurs qui sont combinaison linéaire de $n$ vecteurs, est liée.

- Prop : Si un espace vectoriel possède une famille génératrice à $n$ éléments, alors toute famille d'au moins $n+1$ éléments est liée.

<!-- p. 5 -->
– Th : Théorème de la dimension. Toutes les bases d'un espace vectoriel non nul, de dimension finie, sont finies et ont le même nombre de vecteurs.

- Déf : Dimension d'un espace vectoriel.

- Th : Soit $E$ un espace vectoriel de dimension $n$ et $\mathcal{F}$ une famille de $p$ vecteurs.

Si F est une famille génératrice de E, alors $p \geq n$ et si F est libre, alors $p \leq n$.

- Th : Soit $E$ un espace vectoriel de dimension $n$ et $\mathcal{F}$ une famille de $n$ vecteurs.

F est une base ssi F est une famille libre ssi F est une famille génératrice de E.

– Déf : Rang d'une famille de vecteurs.

– Th : Soit F une famille de n vecteurs.

- $\mathcal{F}$ est libre ssi rg(F) = n.

- $\mathcal{F}$ est une famille génératrice de $E$ ssi $\operatorname{rg}(\mathcal{F}) = \dim E$.

## L9 p. 12, lignes 366-477
Alors la famille  $(f_{1} ; \ldots ; f_{p} ; g_{p+1} ; \ldots ; g_{n})$  est une base de E.

On dit que cette base est une base adaptée à la somme directe  $F \oplus G$.

Propriété : Réciproque

Soit $E$ un $\pmb{K}$-espace vectoriel. Soit $n \in \mathbb{N}$ et $n \geq 2$ et $k \in [[1; n]]$. Si $(e_1 ; \ldots ; e_k ; e_{k+1} ; \ldots e_n)$ est une famille libre de $E$. Alors $\mathrm{Vect}(e_1 ; \ldots ; e_k)$ et $\mathrm{Vect}(e_{k+1} ; \ldots ; e_n)$ sont en somme directe.

### 2. Espace vectoriel de dimension finie 2. 1. Définition

Définition : Espace vectoriel de dimension finie

- Un espace vectoriel est de dimension finie s'il est engendré par un nombre fini de vecteurs. ie s'il admet une famille génératrice finie.

- Les espaces de dimension finie sont les espaces de la forme $\operatorname{Vect}(u_1, u_2, ..., u_n)$ avec $n \in \mathbb{N}^*$.

Méthode

Pour savoir si un espace vectoriel est de dimension finie, on peut l'écrire sous la forme $\mathrm{Vect}(u_1; \ldots; u_n)$. On peut aussi regarder si une base (et pourquoi pas la base canonique) contient un nombre fini de vecteurs.

### 2. 2. Théorème de la base extraite

Par convention, pour l'espace vectoriel nul $E = \{0_E\}$, $\varnothing$ est une base de $E$. Dans la suite, on suppose que $E \neq \{0_E\}$.

Théorème : Théorème de la base extraite - Existence d'une base

Soit  $E \neq \{0_{E}\}$  un espace vectoriel de dimension finie.

Alors E possède une base.

De plus, de toute famille génératrice, on peut extraire une base.

Méthode

Pour extraire une base d'un espace vectoriel, on en détermine une famille génératrice et on enlève un par un des vecteurs combinaisons linéaires des autres.

### 2. 3. Théorème de la base incomplète

A l'inverse, en partant d'une famille libre $\mathcal{L}=(u_{1},u_{2},\ldots,u_{n})$ de $E$, on peut la compléter pour obtenir une base de $E$.

Théorème de la base incomplète

Soit E un K-espace vectoriel de dimension finie, engendré par la famille  $\mathcal{G} = (e_{1}, e_{2}, ..., e_{n})$.

Soit  $\mathcal{L} = (u_{1}, u_{2}, ..., u_{p})$  une famille libre de E. Alors L peut être complétée par des vecteurs de G pour former une base de E.

Autrement dit, on peut trouver une base B de E telle que  $L \subset B \subset G$.

### 3. Dimension d'un espace vectoriel / Rang d'une famille 3. 1. Définition

Lemme

Si  $n + 1$  vecteurs sont combinaisons linéaires de n vecteurs, alors ils forment une famille liée.

Conséquence

Si $E$ admet une famille génératrice à $n$ éléments, alors toute famille d'au moins $n + 1$ éléments est liée.

<!-- p. 13 -->
Exemples : Des dimensions d'espaces vectoriels à connaître.

a. dim  $K^{n}=n$. Et en particulier, dim R=1, dim  $R^{2}=2$, dim  $R^{3}=3$, dim C=1.

b. dim  $K_{n}[X]=n+1$. c. dim  $\mathcal{M}_{n,p}(\boldsymbol{K})=np$.

```txt
Conséquence
Si E est de dimension finie, toute famille libre est finie.
Toute base est finie.
```

Théorème : Théorème de la dimension

Soit $E \neq \{0\}$ un espace vectoriel de dimension finie. Alors toutes les bases de $E$ sont finies et ont le même nombre de vecteurs.

Définition : Dimension d'un espace vectoriel

On appelle dimension d'un espace vectoriel $E \neq \{0\}$, le nombre commun d'éléments à toutes les bases de $E$.

On le note dim $E$.

Par convention, dim $\{0_E\} = 0$.

On appelle droite vectorielle tout espace vectoriel de dimension 1 et plan vectoriel tout espace vectoriel de dimension 2.

Soit $E$ un espace vectoriel de dimension $n$ et $\mathcal{F} = (u_1, u_2, \ldots, u_p)$ une famille de vecteurs de $E$.

(i) Si $\mathcal{F}$ est génératrice de $E$, alors $p \geq n$.

(ii) Si $\mathcal{F}$ est libre, alors $p \leq n$.

Théorème

Soit $E$ un espace vectoriel de dimension finie $n \in \mathbb{N}^*$. Soit $\mathfrak{F} = (u_1, u_2, \ldots, u_n)$ une famille de $n$ vecteurs de $E$. Alors $\mathfrak{F}$ est une base de $E$ $\underline{\mathbf{ssi}}$ $\mathfrak{F}$ est libre $\mathbf{ou}$ génératrice.

Autrement dit, une famille contenant autant de vecteurs que les bases de E est une base ssi elle est libre ssi elle est génératrice.

Résumé : Méthodes

Pour démontrer qu'une famille de vecteurs $\mathfrak{F}$ est une base de l'espace vectoriel $E$.

(i) Montrer que $\mathfrak{F}$ est une famille libre et génératrice.

(ii) Si on connaît $n = \dim E$ et si $\mathfrak{F}$ contient $n$ vecteurs, montrer que $\mathfrak{F}$ est une famille libre (ou génératrice).

### 3. 3. Rang d'une famille

Définition : Rang d'une famille de vecteurs

Soit $\mathfrak{F} = (u_1, u_2, \ldots, u_n)$ une famille de $n$ vecteurs d'un espace vectoriel $E$. On appelle rang de la famille $\mathfrak{F}$, la dimension de l'espace qu'elle engendre, ie Vect($\mathfrak{F}$). On note $\mathrm{rg}(u_1, u_2, \ldots, u_n) = \dim(\mathrm{Vect}(u_1, u_2, \ldots, u_n))$.

Théorème

## L10 p. 45, lignes 5-21
Vidéo ■ partie 1. Famille libre
Vidéo ■ partie 2. Famille génératrice
Vidéo ■ partie 3. Base
Vidéo ■ partie 4. Dimension d'un espace vectoriel
Vidéo ■ partie 5. Dimension des sous-espaces vectoriels
Fiche d'exercices ♦ Espaces vectoriels de dimension finie
```

Les espaces vectoriels qui sont engendrés par un nombre fini de vecteurs sont appelés espaces vectoriels de dimension finie. Pour ces espaces, nous allons voir comment calculer une base, c'est-à-dire une famille minimale de vecteurs qui engendrent tout l'espace. Le nombre de vecteurs dans une base s'appelle la dimension et nous verrons comment calculer la dimension des espaces et des sous-espaces.

### 1. Famille libre

### 1.1. Combinaison linéaire (rappel)

Soit E un K-espace vectoriel.

Définition 1.

## L10 p. 48, lignes 198-236
- Dans $\mathbb{R}^2$ ou $\mathbb{R}^3$, deux vecteurs sont linéairement dépendants si et seulement s'ils sont colinéaires. Ils sont donc sur une même droite vectorielle.

- Dans $\mathbb{R}^3$, trois vecteurs sont linéairement dépendants si et seulement s'ils sont coplanaires. Ils sont donc dans un même plan vectoriel.

Proposition 2.

Soit $\mathcal{F} = \{v_1, v_2, \ldots, v_p\}$ une famille de vecteurs de $\mathbb{R}^n$. Si $\mathcal{F}$ contient plus de $n$ éléments ( $c'$ -est-à-dire $p > n$ ), alors $\mathcal{F}$ est une famille liée.

Démonstration. Supposons que

$$
v_{1} = \left( \begin{array}{c} v_{11} \\ v_{21} \\ \vdots \\ v_{n 1} \end{array} \right) \qquad v_{2} = \left( \begin{array}{c} v_{12} \\ v_{22} \\ \vdots \\ v_{n 2} \end{array} \right) \quad \ldots \quad v_{p} = \left( \begin{array}{c} v_{1 p} \\ v_{2 p} \\ \vdots \\ v_{n p} \end{array} \right).
$$

L'équation

$$
x_{1} v_{1} + x_{2} v_{2} + \dots + x_{p} v_{p} = 0
$$

donne alors le système suivant

$$
\left\{ \begin{array}{r c l} {v_{11} x_{1} + v_{12} x_{2} + \dots + v_{1 p} x_{p}} & = & 0 \\ {v_{21} x_{1} + v_{22} x_{2} + \dots + v_{2 p} x_{p}} & = & 0 \\ {\vdots} \\ {v_{n 1} x_{1} + v_{n 2} x_{2} + \dots + v_{n p} x_{p}} & = & 0 \end{array} \right.
$$

C'est un système homogène de n équations à p inconnues. Lorsque p > n, ce système a des solutions non triviales (voir le chapitre « Systèmes linéaires », dernier théorème) ce qui montre que la famille F est une famille liée.

<!-- p. 49 -->
### Mini-exercices.

1. Pour quelles valeurs de $t \in R$, $\left\{\binom{-1}{t}, \binom{t^{2}}{-t}\right\}$ est une famille libre de $R^{2}$ ? Même question avec la famille $\left\{\binom{1}{t}, t^{2}\binom{t^{2}}{1}, t^{2}\binom{1}{1}\right\}$ de $R^{3}$.

2. Montrer que toute famille contenant une famille liée est liée.

## L10 p. 50, lignes 293-311
$$
\left\{ \begin{array}{r c l} 2 \lambda + \mu & = & x \\ \lambda + \mu & = & y \end{array} \right.
$$

l a pour solution $\lambda = x - y$ et $\mu = -x + 2y$, et ceci, quels que soient les réels $x$ et $y$.

Ceci prouve qu'il peut exister plusieurs familles finies différentes, non incluses les unes dans les autres, engendrant le même espace vectoriel.

### Exemple 9.

Soit $R_{n}[X]$ l'espace vectoriel des polynômes de degré $\leqslant n$. Alors les polynômes $\{1,X,\ldots,X^{n}\}$ forment une famille génératrice. Par contre, l'espace vectoriel $R[X]$ de tous les polynômes ne possède pas de famille finie génératrice.

### 2.3. Liens entre familles génératrices

La proposition suivante est souvent utile :

Proposition 3.

Soit $\mathcal{F} = \left\{v_{1}, v_{2}, \ldots, v_{p}\right\}$ une famille génératrice de $E$. Alors $\mathcal{F}' = \left\{v_{1}', v_{2}', \ldots, v_{q}'\right\}$ est aussi une famille génératrice de $E$ si et seulement si tout vecteur de $\mathcal{F}$ est une combinaison linéaire de vecteurs de $\mathcal{F}'$.

## L10 p. 52, lignes 415-859
2. Soient les vecteurs $v_{1}=\binom{3}{1}$ et $v_{2}=\binom{1}{2}$. Alors $(v_{1},v_{2})$ forment aussi une base de $R^{2}$.

3. De même dans $\mathbb{R}^3$, si $e_1 = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$, $e_2 = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$, $e_3 = \begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$, alors $(e_1, e_2, e_3)$ forment la base canonique de $\mathbb{R}^3$.

Exemple 11.

Soient $v_{1}=\begin{pmatrix}1\\2\\1\end{pmatrix}$, $v_{2}=\begin{pmatrix}2\\9\\0\end{pmatrix}$ et $v_{3}=\begin{pmatrix}3\\3\\4\end{pmatrix}$. Montrons que la famille $\mathcal{B}=(v_{1},v_{2},v_{3})$ est une base de $R^{3}$. Dans les deux premiers points, nous ramenons le problème à l'étude d'un système linéaire.

1. Montrons d'abord que $\mathcal{B}$ est une famille génératrice de $\mathbb{R}^3$. Soit $v = \begin{pmatrix} a_1 \\ a_2 \\ a_3 \end{pmatrix}$ un vecteur quelconque de $\mathbb{R}^3$. On cherche $\lambda_1, \lambda_2, \lambda_3 \in \mathbb{R}$ tels que

$$
\nu = \lambda_{1} \nu_{1} + \lambda_{2} \nu_{2} + \lambda_{3} \nu_{3}.
$$

Ceci se reformule comme suit :

$$
\left( \begin{array}{c} a_{1} \\ a_{2} \\ a_{3} \end{array} \right) = \lambda_{1} \left( \begin{array}{c} 1 \\ 2 \\ 1 \end{array} \right) + \lambda_{2} \left( \begin{array}{c} 2 \\ 9 \\ 0 \end{array} \right) + \lambda_{3} \left( \begin{array}{c} 3 \\ 3 \\ 4 \end{array} \right) = \left( \begin{array}{c} \lambda_{1} + 2 \lambda_{2} + 3 \lambda_{3} \\ 2 \lambda_{1} + 9 \lambda_{2} + 3 \lambda_{3} \\ \lambda_{1} + 4 \lambda_{3} \end{array} \right).
$$

Ceci conduit au système suivant :

$$
\left\{ \begin{array}{r c l r c l r c l} \lambda_{1} & + & 2 \lambda_{2} & + & 3 \lambda_{3} & = & a_{1} \\ 2 \lambda_{1} & + & 9 \lambda_{2} & + & 3 \lambda_{3} & = & a_{2} \\ \lambda_{1} & & & + & 4 \lambda_{3} & = & a_{3}. \end{array} \right.\tag{S}
$$

$(S)$

Il nous restera à montrer que ce système a une solution $\lambda_{1},\lambda_{2},\lambda_{3}$.

<!-- p. 53 -->
2. Pour montrer que B est une famille libre, il faut montrer que l'unique solution de

$$
\lambda_{1} v_{1} + \lambda_{2} v_{2} + \lambda_{3} v_{3} = 0
$$

est

$$
\lambda_{1} = \lambda_{2} = \lambda_{3} = 0.
$$

Ceci équivaut à montrer que le système

$$
\left\{ \begin{array}{r c c c c c c} \lambda_{1} & + & 2 \lambda_{2} & + & 3 \lambda_{3} & = & 0 \\ 2 \lambda_{1} & + & 9 \lambda_{2} & + & 3 \lambda_{3} & = & 0 \\ \lambda_{1} & & & + & 4 \lambda_{3} & = & 0 \end{array} \right.\tag{S'}
$$

$(S')$

a une unique solution

$$
\lambda_{1} = \lambda_{2} = \lambda_{3} = 0.
$$

3. Nous pouvons maintenant répondre à la question sans explicitement résoudre les systèmes.

Remarquons que les deux systèmes ont la même matrice de coefficients. On peut donc montrer simultanément que $\mathcal{B}$ est une famille génératrice et une famille libre de $\mathbb{R}^3$ en montrant que la matrice des coefficients est inversible. En effet, si la matrice des coefficients est inversible, alors (S) admet une solution $(\lambda_1, \lambda_2, \lambda_3)$ quel que soit $(a_1, a_2, a_3)$ et d'autre part (S') admet la seule solution $(0, 0, 0)$.

Cette matrice est

$$
A = \left( \begin{array}{ccc} 1 & 2 & 3 \\ 2 & 9 & 3 \\ 1 & 0 & 4 \end{array} \right).
$$

Pour montrer qu'elle est inversible, on peut calculer son inverse ou seulement son déterminant qui vaut detA = -1 (le déterminant étant non nul la matrice est inversible).

Conclusion : B est une famille libre et génératrice ; c'est une base de $R^{3}$.

### Exemple 12.

Les vecteurs de $\mathbb{K}^{n}$ :

$$
e_{1} = \left( \begin{array}{c} 1 \\ 0 \\ \vdots \\ 0 \end{array} \right) \quad e_{2} = \left( \begin{array}{c} 0 \\ 1 \\ \vdots \\ 0 \end{array} \right) \quad \ldots \quad e_{n} = \left( \begin{array}{c} 0 \\ \vdots \\ 0 \\ 1 \end{array} \right)
$$

forment une base de $K^{n}$, appelée la base canonique de $K^{n}$.

### Remarque.

L'exemple 11 se généralise de la façon suivante. Pour montrer que n vecteurs de $R^{n}$ forment une base de $R^{n}$, il suffit de montrer la chose suivante : la matrice A constituée des composantes de ces vecteurs (chaque vecteur formant une colonne de A) est inversible.

Application : montrer que les vecteurs

$$
v_{1} = \left( \begin{array}{c} 1 \\ 0 \\ 0 \\ \vdots \\ 0 \end{array} \right) \qquad v_{2} = \left( \begin{array}{c} 1 \\ 2 \\ 0 \\ \vdots \\ 0 \end{array} \right) \qquad \ldots \qquad v_{n} = \left( \begin{array}{c} 1 \\ 2 \\ 3 \\ \vdots \\ n \end{array} \right)
$$

forment aussi une base de $\mathbb{R}^n$.

Voici quelques autres exemples :

Exemple 13.

1. La base canonique de $\mathbb{R}_n[X]$ est $\mathcal{B} = (1, X, X^2, \ldots, X^n)$. Attention, il y a $n + 1$ vecteurs!

2. Voici une autre base de $\mathbb{R}_{n}[X]:(1,1+X,1+X+X^{2},\ldots,1+X+X^{2}+\cdots+X^{n})$.

<!-- p. 54 -->
3. L'espace vectoriel $M_{2}(\mathbb{R})$ des matrices $2 \times 2$ admet une base formée des vecteurs :

$$
M_{1} = \left( \begin{array}{cc} 1 & 0 \\ 0 & 0 \end{array} \right) \qquad M_{2} = \left( \begin{array}{cc} 0 & 1 \\ 0 & 0 \end{array} \right) \qquad M_{3} = \left( \begin{array}{cc} 0 & 0 \\ 1 & 0 \end{array} \right) \qquad M_{4} = \left( \begin{array}{cc} 0 & 0 \\ 0 & 1 \end{array} \right).
$$

En effet, n'importe quelle matrice $M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ de $M_{2}(\mathbb{R})$ se décompose de manière unique en

$$
M = a M_{1} + b M_{2} + c M_{3} + d M_{4}.
$$

4. C'est un bon exercice de prouver que les quatre matrices suivantes forment aussi une base de $M_2(\mathbb{R})$ :

$$
M_{1}^{\prime} = \left( \begin{array}{cc} 1 & 0 \\ 1 & 0 \end{array} \right) \qquad M_{2}^{\prime} = \left( \begin{array}{cc} 1 & 0 \\ 0 & 1 \end{array} \right) \qquad M_{3}^{\prime} = \left( \begin{array}{cc} 0 & 1 \\ 1 & 0 \end{array} \right) \qquad M_{4}^{\prime} = \left( \begin{array}{cc} 1 & 3 \\ 4 & 2 \end{array} \right).
$$

### 3.3. Existence d'une base

Voyons maintenant un théorème d'existence d'une base finie. Dans la suite, les espaces vectoriels sont supposés non réduits à $\{0\}$.

Théorème 3 (Théorème d'existence d'une base).

Tout espace vectoriel admettant une famille finie génératrice admet une base.

### 3.4. Théorème de la base incomplète

Une version importante et plus générale de ce qui précède est le théorème suivant :

Théorème 4 (Théorème de la base incomplète).

Soit E un K-espace vectoriel admettant une famille génératrice finie.

1. Toute famille libre $\mathcal{L}$ peut être complétée en une base. C'est-à-dire qu'il existe une famille $\mathcal{F}$ telle que $\mathcal{L} \cup \mathcal{F}$ soit une famille libre et génératrice de $E$.

2. De toute famille génératrice $\mathcal{G}$ on peut extraire une base de $E$. C'est-à-dire qu'il existe une famille $\mathcal{B} \subset \mathcal{G}$ telle que $\mathcal{B}$ soit une famille libre et génératrice de $E$.

### 3.5. Preuves

Les deux théorèmes précédents sont la conséquence d'un résultat encore plus général :

Théorème 5.

Soit $\mathcal{G}$ une famille génératrice finie de $E$ et $\mathcal{L}$ une famille libre de $E$. Alors il existe une famille $\mathcal{F}$ de $\mathcal{G}$ telle que $\mathcal{L} \cup \mathcal{F}$ soit une base de $E$.

Le théorème 4 de la base incomplète se déduit du théorème 5 ainsi :

1. On sait qu'il existe une famille génératrice de $E$ : notons-la $\mathcal{G}$. On applique le théorème 5 avec ce $\mathcal{L}$ et ce $\mathcal{G}$.

2. On applique le théorème 5 avec $\mathcal{L}=\varnothing$ et la famille $\mathcal{G}$ de l'énoncé.

En particulier, le théorème 3 d'existence d'une base se démontre comme le point (2) ci-dessus avec $\mathcal{L}=\emptyset$ et $\mathcal{G}$ une famille génératrice de $E$.

<!-- p. 55 -->
### 3.6. Preuves (suite)

Nous avons : Théorème 5 $\Longrightarrow$ Théorème 4 $\Longrightarrow$ Théorème 3.

Il nous reste donc à prouver le théorème 5. La démonstration que nous en donnons est un algorithme.

Démonstration.

- Étape 0. Si $\mathcal{L}$ est une famille génératrice de $E$, on pose $\mathcal{F} = \emptyset$ et c'est fini puisque $\mathcal{L}$ est une famille génératrice et libre, donc une base. Sinon on passe à l'étape suivante.

- Étape 1. Comme $\mathcal{L}$ n'est pas une famille génératrice, alors il existe au moins un élément $g_1$ de $\mathcal{G}$ qui n'est pas combinaison linéaire des éléments de $\mathcal{L}$. (En effet, par l'absurde, si tous les éléments de $\mathcal{G}$ sont dans Vect $\mathcal{L}$, alors $\mathcal{L}$ serait aussi une famille génératrice.) On pose $\mathcal{L}_1 = \mathcal{L} \cup \{g_1\}$. Alors la famille $\mathcal{L}_1$ vérifie les propriétés suivantes :

(i) $\mathcal{L} \subsetneq \mathcal{L}_1 \subset E$ : la famille $\mathcal{L}_1$ est strictement plus grande que $\mathcal{L}$.

(ii) $\mathcal{L}_1$ est une famille libre. (En effet, si $\mathcal{L}_1$ n'était pas une famille libre, alors une combinaison linéaire nulle impliquerait que $g_1 \in \operatorname{Vect} \mathcal{L}$ .)

On recommence le même raisonnement à partir de $\mathcal{L}_1$ : si $\mathcal{L}_1$ est une famille génératrice de $E$, alors on pose $\mathcal{F} = \{g_1\}$ et on s'arrête. Sinon on passe à l'étape suivante.

- Étape 2. Il existe au moins un élément $g_2$ de $\mathcal{G}$ qui n'est pas combinaison linéaire des éléments de $\mathcal{L}_1$. Alors la famille $\mathcal{L}_2 = \mathcal{L}_1 \cup \{g_2\} = \mathcal{L} \cup \{g_1, g_2\}$ est strictement plus grande que $\mathcal{L}_1$ et est encore une famille libre.

Si $\mathcal{L}_2$ est une famille génératrice, on pose $\mathcal{F} = \{g_1, g_2\}$ et c'est fini. Sinon on passe à l'étape d'après.

L'algorithme consiste donc à construire une suite, strictement croissante pour l'inclusion, de familles libres, où, si $L_{k-1}$ n'engendre pas E, alors $L_{k}$ est construite partir de $L_{k-1}$ en lui ajoutant un vecteur $g_{k}$ de G, de sorte que $L_{k} = L_{k-1} \cup \{g_{k}\}$ reste une famille libre.

- L'algorithme se termine. Comme la famille $\mathcal{G}$ est finie, le processus s'arrête en moins d'étapes qu'il y a d'éléments dans $\mathcal{G}$. Notez que, comme $\mathcal{G}$ est une famille génératrice, dans le pire des cas on peut être amené à prendre $\mathcal{F} = \mathcal{G}$.

- L'algorithme est correct. Lorsque l'algorithme s'arrête, disons à l'étape $s$ : on a $\mathcal{L}_s = \mathcal{L} \cup \mathcal{F}$ où $\mathcal{F} = \{g_1, \ldots, g_s\}$. Par construction, $\mathcal{L}_s$ est une famille finie, libre et aussi génératrice (car c'est la condition d'arrêt). Donc $\mathcal{L} \cup \mathcal{F}$ est une base de $E$.

### Exemple 14.

Soit $\mathbb{R}[X]$ le $\mathbb{R}$ -espace vectoriel des polynômes réels et $E$ le sous-espace de $\mathbb{R}[X]$ engendré par la famille $\mathcal{G} = \{P_1, P_2, P_3, P_4, P_5\}$ définie par :

$$
P_{1} (X) = 1 \qquad P_{2} (X) = X \qquad P_{3} (X) = X + 1 \qquad P_{4} (X) = 1 + X^{3} \qquad P_{5} (X) = X - X^{3}
$$

Partons de $\mathcal{L} = \emptyset$ et cherchons $\mathcal{F} \subset \mathcal{G}$ telle que $\mathcal{F}$ soit une base de $E$.

- Étape 0. Comme $\mathcal{L}$ n'est pas génératrice (vu que $\mathcal{L} = \emptyset$ ), on passe à l'étape suivante.

- Étape 1. On pose $\mathcal{L}_1 = \mathcal{L} \cup \{P_1\} = \{P_1\}$. Comme $P_1$ est non nul, $\mathcal{L}_1$ est une famille libre.

- Étape 2. Considérons $P_{2}$. Comme les éléments $P_{1}$ et $P_{2}$ sont linéairement indépendants, $\mathcal{L}_{2}=\{P_{1},P_{2}\}$ est une famille libre.

- Étape 3. Considérons $P_3$ : ce vecteur est combinaison linéaire des vecteurs $P_1$ et $P_2$ car $P_3(X) = X + 1 = P_1(X) + P_2(X)$ donc $\{P_1, P_2, P_3\}$ est une famille liée. Considérons alors $P_4$. Un calcul rapide prouve que les vecteurs $P_1, P_2$ et $P_4$ sont linéairement indépendants. Alors $\mathcal{L}_3 = \{P_1, P_2, P_4\}$ est une famille libre. Il ne reste que le vecteur $P_5$ à considérer. Il s'agit, pour pouvoir conclure, d'étudier l'indépendance linéaire des vecteurs $P_1, P_2, P_4, P_5$. Or un calcul rapide montre l'égalité

$$
P_{1} + P_{2} - P_{4} - P_{5} = 0,
$$

<!-- p. 56 -->
ce qui prouve que la famille $\{P_{1}, P_{2}, P_{4}, P_{5}\}$ est liée. Donc avec les notations de l'algorithme, s = 3 et $L_{3} = \{P_{1}, P_{2}, P_{4}\}$ est une base de E.

### Mini-exercices.

1. Trouver toutes les façons d'obtenir une base de $\mathbb{R}^2$ avec les vecteurs suivants: $v_1 = \binom{-1}{-3}$, $v_2 = \binom{3}{3}$, $v_3 = \binom{0}{0}$, $v_4 = \binom{2}{0}$, $v_5 = \binom{2}{6}$.

2. Montrer que la famille $\{v_{1}, v_{2}, v_{3}, v_{4}\}$ des vecteurs $v_{1} = \begin{pmatrix} 2 \\ 1 \\ -3 \end{pmatrix}$, $v_{2} = \begin{pmatrix} 2 \\ 3 \\ -1 \end{pmatrix}$, $v_{3} = \begin{pmatrix} -1 \\ 2 \\ 4 \end{pmatrix}$, $v_{4} = \begin{pmatrix} 1 \\ 1 \\ -1 \end{pmatrix}$ est une famille génératrice du sous-espace vectoriel d'équation $2x - y + z = 0$ de $R^{3}$. En extraire une base.

3. Déterminer une base du sous-espace vectoriel $E_{1}$ de $R^{3}$ d'équation $x + 3y - 2z = 0$. Compléter cette base en une base de $R^{3}$. Idem avec $E_{2}$ vérifiant les deux équations $x + 3y - 2z = 0$ et y = z.

4. Donner une base de l'espace vectoriel des matrices $3 \times 3$ ayant une diagonale nulle. Idem avec l'espace vectoriel des polynômes $P \in R_{n}[X]$ vérifiant $P(0) = 0$, $P'(0) = 0$.

### 4. Dimension d'un espace vectoriel

### 4.1. Définition

### Définition 5.

Un K-espace vectoriel E admettant une base ayant un nombre fini d'éléments est dit de dimension finie.

Par le théorème 3 d'existence d'une base, c'est équivalent à l'existence d'une famille finie génératrice. On va pouvoir parler de la dimension d'un espace vectoriel grâce au théorème suivant :

Théorème 6 (Théorème de la dimension).

Toutes les bases d'un espace vectoriel E de dimension finie ont le même nombre d'éléments.

Nous détaillerons la preuve un peu plus loin.

### Définition 6.

La dimension d'un espace vectoriel de dimension finie E, notée dim E, est par définition le nombre d'éléments d'une base de E.

Méthodologie. Pour déterminer la dimension d'un espace vectoriel, il suffit de trouver une base de E (une famille à la fois libre et génératrice) : le cardinal (nombre d'éléments) de cette famille donne la dimension de E. Le théorème 6 de la dimension prouve que même si on choisissait une base différente alors ces deux bases auraient le même nombre d'éléments.

Convention. On convient d'attribuer à l'espace vectoriel $\{0\}$ la dimension 0.

### 4.2. Exemples

### Exemple 15.

1. La base canonique de $\mathbb{R}^2$ est $\left(\binom{1}{0},\binom{0}{1}\right)$. La dimension de $\mathbb{R}^2$ est donc 2.

2. Les vecteurs $\left(\binom{2}{1},\binom{1}{1}\right)$ forment aussi une base de $R^{2}$, et illustrent qu'une autre base contient le même nombre d'éléments.

3. Plus généralement, $K^{n}$ est de dimension n, car par exemple sa base canonique $(e_{1}, e_{2}, \ldots, e_{n})$ contient n éléments.

4. $\dim\mathbb{R}_{n}[X]=n+1$ car une base de $\mathbb{R}_{n}[X]$ est $(1,X,X^{2},\ldots,X^{n})$, qui contient $n+1$ éléments.

<!-- p. 57 -->
### Exemple 16.

Les espaces vectoriels suivants ne sont pas de dimension finie :

- $\mathbb{R}[X]$ : l'espace vectoriel de tous les polynômes,

- $\mathcal{F}(\mathbb{R},\mathbb{R})$ : l'espace vectoriel des fonctions de $\mathbb{R}$ dans $\mathbb{R}$,

- $\mathcal{S} = \mathcal{F}(\mathbb{N},\mathbb{R})$ : l'espace vectoriel des suites réelles.

### Exemple 17.

Nous avons vu que l'ensemble des solutions d'un système d'équations linéaires homogène est un espace vectoriel. On considère par exemple le système

$$
\left\{ \begin{array}{ccccccccccc} 2 x_{1} & + & 2 x_{2} & - & x_{3} & & & + & x_{5} & = & 0 \\ -x_{1} & - & x_{2} & + & 2 x_{3} & - & 3 x_{4} & + & x_{5} & = & 0 \\ x_{1} & + & x_{2} & - & 2 x_{3} & & & - & x_{5} & = & 0 \\ & & & & x_{3} & + & x_{4} & + & x_{5} & = & 0. \end{array} \right.
$$

On vérifie que la solution générale de ce système est

$$
x_{1} = -s - t \qquad x_{2} = s \qquad x_{3} = -t \qquad x_{4} = 0 \qquad x_{5} = t.
$$

Donc les vecteurs solutions s'écrivent sous la forme

$$
\left( \begin{array}{c} x_{1} \\ x_{2} \\ x_{3} \\ x_{4} \\ x_{5} \end{array} \right) = \left( \begin{array}{c} - s - t \\ s \\ -t \\ 0 \\ t \end{array} \right) = \left( \begin{array}{c} - s \\ s \\ 0 \\ 0 \\ 0 \end{array} \right) + \left( \begin{array}{c} - t \\ 0 \\ -t \\ 0 \\ t \end{array} \right) = s \left( \begin{array}{c} - 1 \\ 1 \\ 0 \\ 0 \\ 0 \end{array} \right) + t \left( \begin{array}{c} - 1 \\ 0 \\ -1 \\ 0 \\ 1 \end{array} \right).
$$

Ceci montre que les vecteurs

$$
v_{1} = \left( \begin{array}{c} - 1 \\ 1 \\ 0 \\ 0 \\ 0 \end{array} \right) \quad \text {et} \quad v_{2} = \left( \begin{array}{c} - 1 \\ 0 \\ -1 \\ 0 \\ 1 \end{array} \right)
$$

engendrent l'espace des solutions du système. D'autre part, on vérifie que $v_{1}$ et $v_{2}$ sont linéairement indépendants. Donc $(v_{1}, v_{2})$ est une base de l'espace des solutions du système. Ceci montre que cet espace vectoriel est de dimension 2.

### 4.3. Compléments

Lorsqu'un espace vectoriel est de dimension finie, le fait de connaître sa dimension est une information très riche ; les propriétés suivantes montrent comment exploiter cette information.

Le schéma de preuve sera : Lemme 1 $\Longrightarrow$ Proposition 5 $\Longrightarrow$ Théorème 6.

Lemme 1.

Soit E un espace vectoriel. Soit L une famille libre et soit G une famille génératrice finie de E. Alors Card $L \leqslant$ Card G.

### Ce lemme implique le résultat important :

### Proposition 5.

Soit E un K-espace vectoriel admettant une base ayant n éléments. Alors :

1. Toute famille libre de E a au plus n éléments.

2. Toute famille génératrice de E a au moins n éléments.

En effet, soit $\mathcal{B}$ une base de $E$ telle que Card $\mathcal{B}=n$.

1. On applique le lemme 1 à la famille $\mathcal{B}$ considérée génératrice; alors une famille libre $\mathcal{L}$ vérifie Card $\mathcal{L} \leqslant$ Card $\mathcal{B} = n$.

2. On applique le lemme 1 à la famille B considérée maintenant comme une famille libre, alors une famille génératrice G vérifie $n = \text{Card } B \leqslant \text{Card } G$.

<!-- p. 58 -->
Cette proposition impliquera bien le théorème 6 de la dimension :

### Corollaire 1.

Si E est un espace vectoriel admettant une base ayant n éléments, alors toute base de E possède n éléments.

La preuve du corollaire (et donc du théorème 6 de la dimension) est la suivante : par la proposition 5, si B est une base quelconque de E, alors B est à la fois une famille libre et génératrice, donc possède à la fois au plus n éléments et au moins n éléments, donc exactement n éléments.

Il reste à énoncer un résultat important et très utile :

### Théorème 7.

Soient E un K-espace vectoriel de dimension n, et $\mathcal{F} = (v_{1},\ldots,v_{n})$ une famille de $n$ vecteurs de E. Il y a équivalence entre :

(i) $\mathcal{F}$ est une base de $E$,

(ii) $\mathcal{F}$ est une famille libre de $E$,

(iii) F est une famille génératrice de E.

La preuve sera une conséquence du théorème 6 de la dimension et du théorème 4 de la base incomplète. Autrement dit, lorsque le nombre de vecteurs considéré est exactement égal à la dimension de l'espace vectoriel, l'une des deux conditions – être libre ou bien génératrice – suffit pour que ces vecteurs déterminent une base de E.

Démonstration.

- Les implications (i) $\Longrightarrow$ (ii) et (i) $\Longrightarrow$ (iii) découlent de la définition d'une base.

- Voici la preuve de (ii) $\Longrightarrow$ (i).

Si $\mathcal{F}$ est une famille libre ayant $n$ éléments, alors par le théorème de la base incomplète (théorème 4) il existe une famille $\mathcal{F}'$ telle que $\mathcal{F} \cup \mathcal{F}'$ soit une base de $E$. D'une part $\mathcal{F} \cup \mathcal{F}'$ est une base de $E$ qui est de dimension $n$, donc par le théorème 6, $\operatorname{Card}\left(\mathcal{F} \cup \mathcal{F}'\right) = n$. Mais d'autre part $\operatorname{Card}\left(\mathcal{F} \cup \mathcal{F}'\right) = \operatorname{Card} \mathcal{F} + \operatorname{Card} \mathcal{F}'$ (par l'algorithme du théorème 4) et par hypothèse $\operatorname{Card} \mathcal{F} = n$. Donc $\operatorname{Card} \mathcal{F}' = 0$, ce qui implique que $\mathcal{F}' = \emptyset$ et donc que $\mathcal{F}$ est déjà une base de $E$.

- Voici la preuve de (iii) $\Longrightarrow$ (i).

Par hypothèse, $\mathcal{F}$ est cette fois une famille génératrice. Toujours par le théorème 4, on peut extraire de cette famille une base $\mathcal{B} \subset \mathcal{F}$. Puis par le théorème 6, Card $\mathcal{B} = n$, donc $n = \text{Card } \mathcal{B} \leqslant \text{Card } \mathcal{F} = n$. Donc $\mathcal{B} = \mathcal{F}$ et $\mathcal{F}$ est bien une base.

### Exemple 18.

Pour quelles valeurs de $t \in R$ les vecteurs $(\nu_{1}, \nu_{2}, \nu_{3})$ suivants forment une base de $R^{3}$ ?

$$
v_{1} = \left( \begin{array}{c} 1 \\ 1 \\ 4 \end{array} \right) \qquad v_{2} = \left( \begin{array}{c} 1 \\ 3 \\ t \end{array} \right) \qquad v_{3} = \left( \begin{array}{c} 1 \\ 1 \\ t \end{array} \right)
$$

- Nous avons une famille de 3 vecteurs dans l'espace $\mathbb{R}^3$ de dimension 3. Donc pour montrer que la famille $(\nu_1, \nu_2, \nu_3)$ est une base, par le théorème 7, il suffit de montrer que la famille est libre ou bien de montrer qu'elle est génératrice. Dans la pratique, il est souvent plus facile de vérifier qu'une famille est libre.

- À quelle condition la famille $\{v_{1}, v_{2}, v_{3}\}$ est libre? Soient $\lambda_{1}, \lambda_{2}, \lambda_{3} \in \mathbb{R}$ tels que $\lambda_{1}v_{1} + \lambda_{2}v_{2} + \lambda_{3}v_{3} = 0$. Cela implique le système

$$
\left\{ \begin{array}{r c l} \lambda_{1} + \lambda_{2} + \lambda_{3} & = & 0 \\ \lambda_{1} + 3 \lambda_{2} + \lambda_{3} & = & 0 \\ 4 \lambda_{1} + t \lambda_{2} + t \lambda_{3} & = & 0 \end{array} \right..
$$

<!-- p. 59 -->
Ce système est équivalent à :

$$
\left\{ \begin{array}{r c l} \lambda_{1} + \lambda_{2} + \lambda_{3} & = & 0 \\ 2 \lambda_{2} & = & 0 \\ (t - 4) \lambda_{2} + (t - 4) \lambda_{3} & = & 0 \end{array} \right. \Longleftrightarrow \left\{ \begin{array}{r c l} \lambda_{1} + \lambda_{3} & = & 0 \\ \lambda_{2} & = & 0 \\ (t - 4) \lambda_{3} & = & 0 \end{array} \right.
$$

- Il est clair que si $t \neq 4$, alors la seule solution est $(\lambda_1, \lambda_2, \lambda_3) = (0, 0, 0)$ et donc $\{\nu_1, \nu_2, \nu_3\}$ est une famille libre. Si $t = 4$, alors par exemple $(\lambda_1, \lambda_2, \lambda_3) = (1, 0, -1)$ est une solution non nulle, donc la famille n'est pas libre.

- Conclusion : si $t \neq 4$ la famille est libre, donc par le théorème 7 la famille $(v_1, v_2, v_3)$ est en plus génératrice, donc c'est une base de $\mathbb{R}^3$. Si $t = 4$, la famille n'est pas libre et n'est donc pas une base.

### 4.4. Preuve

Il nous reste la preuve du lemme 1. La démonstration est délicate et hors-programme.

Démonstration. La preuve de ce lemme se fait en raisonnant par récurrence.

On démontre par récurrence que, pour tout $n \geqslant 1$, la propriété suivante est vraie : « Dans un espace vectoriel engendré par n vecteurs, toute famille ayant $n + 1$ éléments est liée. »

Initialisation. On vérifie que la propriété est vraie pour n = 1. Soit E un espace vectoriel engendré par un vecteur noté $g_{1}$, et soit $\{v_{1}, v_{2}\}$ une famille de E ayant deux éléments. Les vecteurs $v_{1}$ et $v_{2}$ peuvent s'écrire comme combinaisons linéaires du vecteur $g_{1}$ ; autrement dit, il existe des scalaires $\alpha_{1}, \alpha_{2}$ tels que $v_{1} = \alpha_{1}g_{1}$ et $v_{2} = \alpha_{2}g_{1}$, ce qui donne la relation : $\alpha_{2}v_{1} - \alpha_{1}v_{2} = 0_{E}$. En supposant $v_{2}$ non nul (sinon il est évident que $\{v_{1}, v_{2}\}$ est liée), le scalaire $\alpha_{2}$ est donc non nul. On a trouvé une combinaison linéaire nulle des vecteurs $v_{1}, v_{2}$, avec des coefficients non tous nuls. Donc la famille $\{v_{1}, v_{2}\}$ est liée.

Hérédité. On démontre maintenant que si la propriété est vraie au rang $n-1$ ( $n \geqslant 2$ ), alors elle vraie au rang $n$. Soit $E$ un espace vectoriel engendré par $n$ vecteurs notés $g_{1}, g_{2}, \ldots, g_{n}$, et soit $\{v_{1}, v_{2}, \ldots, v_{n}, v_{n+1}\}$ une famille de $E$ ayant $n+1$ éléments. Tout vecteur $v_{j}$, pour $j=1,2,\ldots,n+1$, est combinaison linéaire de $g_{1}, g_{2}, \ldots, g_{n}$, donc il existe des scalaires $\alpha_{1}^{j}, \alpha_{2}^{j}, \ldots, \alpha_{n}^{j}$ tels que :

$$
\nu_{j} = \alpha_{1}^{j} g_{1} + \alpha_{2}^{j} g_{2} + \dots + \alpha_{n}^{j} g_{n}.
$$

Remarque. On est contraint d'utiliser ici deux indices $i$, $j$ pour les scalaires (attention! $j$ n'est pas un exposant) car deux informations sont nécessaires : l'indice $j$ indique qu'il s'agit de la décomposition du vecteur $v_j$, et $i$ indique à quel vecteur de la famille génératrice est associé ce coefficient.

En particulier, pour $j = n + 1$, le vecteur $\nu_{n+1}$ s'écrit :

$$
\nu_{n + 1} = \alpha_{1}^{n + 1} g_{1} + \alpha_{2}^{n + 1} g_{2} + \dots + \alpha_{n}^{n + 1} g_{n}.
$$

Si $v_{n+1}$ est nul, c'est terminé, la famille est liée; sinon, $v_{n+1}$ est non nul, et au moins un des coefficients $\alpha_j^{n+1}$ est non nul. On suppose, pour alléger l'écriture, que $\alpha_n^{n+1}$ est non nul (sinon il suffit de changer l'ordre des vecteurs). On construit une nouvelle famille de $n$ vecteurs de $E$ de telle sorte que ces vecteurs soient combinaisons linéaires de $g_1, g_2, \ldots, g_{n-1}$, c'est-à-dire appartiennent au sous-espace engendré par $\{g_1, g_2, \ldots, g_{n-1}\}$. Pour $j = 1, 2, \ldots, n$, on définit $w_j$ par :

$$
w_{j} = \alpha_{n}^{n + 1} v_{j} - \alpha_{n}^{j} v_{n + 1} = \sum_{k = 1}^{n} (\alpha_{n}^{n + 1} \alpha_{k}^{j} - \alpha_{n}^{j} \alpha_{k}^{n + 1}) g_{k}.
$$

Le coefficient de $g_{n}$ est nul. Donc $w_{j}$ est bien combinaison linéaire de $g_{1}, g_{2}, \ldots, g_{n-1}$. On a n vecteurs qui appartiennent à un espace vectoriel engendré par n-1 vecteurs; on peut appliquer l'hypothèse de récurrence : la famille $\{w_{1}, w_{2}, \ldots, w_{n}\}$ est liée. Par conséquent, il existe des scalaires non tous nuls $\lambda_{1}, \lambda_{2}, \ldots, \lambda_{n}$ tels que

$$
\lambda_{1} w_{1} + \lambda_{2} w_{2} + \dots + \lambda_{n} w_{n} = 0.
$$

<!-- p. 60 -->
En remplaçant les $w_j$ par leur expression en fonction des vecteurs $v_i$, on obtient :

$$
\alpha_{n}^{n + 1} \lambda_{1} v_{1} + \alpha_{n}^{n + 1} \lambda_{2} v_{2} + \dots + \alpha_{n}^{n + 1} \lambda_{n} v_{n} - (\lambda_{1} \alpha_{n}^{1} + \dots + \lambda_{n} \alpha_{n}^{n}) v_{n + 1} = 0_{E}
$$

Le coefficient $\alpha_{n}^{n+1}$ a été supposé non nul et au moins un des scalaires $\lambda_{1}, \lambda_{2}, \ldots, \lambda_{n}$ est non nul; on a donc une combinaison linéaire nulle des vecteurs $v_{1}, v_{2}, \ldots, v_{n}, v_{n+1}$ avec des coefficients qui ne sont pas tous nuls, ce qui prouve que ces vecteurs forment une famille liée.

Conclusion. La démonstration par récurrence est ainsi achevée.

### Mini-exercices.

Dire si les assertions suivantes sont vraies ou fausses. Justifier votre réponse par un résultat du cours ou un contre-exemple :

1. Une famille de $p \geqslant n$ vecteurs dans un espace vectoriel de dimension n est génératrice.

2. Une famille de p > n vecteurs dans un espace vectoriel de dimension n est liée.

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
