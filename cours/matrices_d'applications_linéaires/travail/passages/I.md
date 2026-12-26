# Dossier de la partie I

## Plan

I. Matrice d'une application linéaire
  A. Matrice d'un vecteur, d'une famille de vecteurs
    1. Matrice d'un vecteur dans une base
    2. Matrice d'une famille de vecteurs dans une base
  B. Matrice d'une application linéaire dans des bases
    1. Définition et lecture
    2. Exemples
    3. Matrice d'un endomorphisme dans une base
  C. Isomorphisme entre applications linéaires et matrices
    1. Linéarité et bijectivité
    2. Dimension de l'espace des applications linéaires
  D. Application linéaire canoniquement associée à une matrice
    1. Définition
    2. Applications linéaires de R^p dans R^n
    3. Transformations du plan et de l'espace
II. Calcul matriciel et applications linéaires
III. Noyau, image et rang d'une matrice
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
| I | isomorphisme de E sur K^n, de L(E,F) sur les matrices | $\Phi$ | $\varphi$ (L13, L16), $\Psi$ (L12) |
| I,II | angle de rotation | $\theta$ | |
| I,II | rotation d'angle θ et sa matrice | $r_\theta,\ R_\theta$ | $\mathrm{Rot}_\theta$ (L12) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C1 | I | R16 | La matrice est perdue dans L15 l28. La reconstruire à partir des images : colonnes de f(1)=3X+1, f(X)=4X^2+X, f(X^2)=5X^2+4X+2 dans (1,X,X^2), soit les lignes (1 0 2), (3 1 4), (0 4 5). |
| D1 | toutes | - | Le chapitre vient après Espaces vectoriels, Applications linéaires et Dimension finie. Sont supposés connus, à utiliser sans les redémontrer : application linéaire définie par l'image d'une base, image d'une base et bijectivité, théorème du rang, rang d'une famille et d'une application linéaire, rang d'une composée, endomorphisme injectif ou surjectif en dimension finie, projecteurs et symétries, bases adaptées, équations linéaires. Le calcul matriciel et le pivot de Gauss sont connus aussi. |
| D2 | toutes | - | Ni déterminant, ni valeur propre, ni vecteur propre, ni diagonalisation : chapitres suivants. Montrer une inversibilité par le pivot, un produit égal à I_n, le noyau ou le rang. |
| D3 | toutes | - | Notations de L13, L16 et L15 : u, v pour les applications linéaires, E de dimension p et F de dimension n quand il y a deux espaces, E de dimension n pour un endomorphisme. Renommer f, g de L14, L10, L2 et a, b de L12 en u, v ; les vecteurs de la base de F restent f_1,...,f_n. |
| D4 | I | R11 | L12 l24 écrit a(e_n) comme dernier vecteur : lire a(e_p), dernier vecteur de la base de E. |
| D5 | I | R44,R46 | L10 prend l'écriture par n expressions linéaires comme définition d'une application linéaire. Ici la définition est celle du chapitre Applications linéaires : présenter l'écriture X ↦ AX comme une caractérisation, démontrée en R46. |
| D6 | I | R37,R38 | Définition par X ↦ AX (L2, L12) ; la définition de L13 et L16 par la matrice dans les bases canoniques devient le théorème R38. |
| D7 | I | R27,R57 | R27 donne la matrice par les images de la base, R57 la retrouve par la trigonométrie. L12 l243 : le second vecteur est l'image de j. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-appli-3-p6-1.jpg | point (x,y) et son image (-x,y) par la réflexion d'axe (Oy) | R52 |
| ev-dim-finie-appli-3-p6-2.jpg | point (x,y) et son image (x,-y) par la réflexion d'axe (Ox) | R53 |
| ev-dim-finie-appli-3-p6-3.jpg | point (x,y) et son image (y,x), droite y=x en pointillés | R54 |
| ev-dim-finie-appli-3-p7-1.jpg | point (x,y) et son image (λx,λy) sur la même demi-droite issue de O | R55 |
| ev-dim-finie-appli-3-p7-2.jpg | point (x,y) à distance r de O, d'angle α, et son image (x',y') tournée de θ | R57 |
| ev-dim-finie-appli-3-p8-1.jpg | point (x,y) projeté orthogonalement en (x,0) sur l'axe (Ox) | R58 |
| ev-dim-finie-appli-3-p9-1.jpg | dans l'espace, point (x,y,z) projeté orthogonalement en (x,y,0) sur le plan (Oxy) | R59 |

## Programme officiel (pour latex/attendus.tex)

## Programme PTSI (lignes 1566-1637)

```
Matrices et déterminants
Les objectifs de cette section sont les suivants :
  – présenter les liens entre applications linéaires et matrices, de manière à exploiter les changements de registres
     (géométrique, numérique, formel) ;
  – étudier l’effet d’un changement de bases sur la représentation matricielle d’une application linéaire et d’un vecteur ;
F – introduire la notion de déterminant d’une matrice carrée et en établir les principales propriétés.F

A - Matrices et applications linéaires

                           C ONTENUS                                                C APACITÉS & COMMENTAIRES

a) Matrice d’une application linéaire dans des bases

Matrice d’un vecteur, d’une famille de vecteurs dans une           Exemple : matrice d’une rotation vectorielle du plan,
base, d’une application linéaire dans un couple de bases,          d’une homothétie.
d’un endomorphisme dans une base.
Isomorphisme de L (E , F ) sur Mn,p (K) induit par le choix        Application au calcul de la dimension de L (E , F ).
d’un couple de bases.
Matrice d’une combinaison linéaire d’applications li-
néaires.
Coordonnées de l’image d’un vecteur par une application
linéaire.
Matrice d’une composée d’applications linéaires. Lien              Cas particulier des endomorphismes.
entre matrices inversibles et isomorphismes.                       Matrice de la réciproque d’un isomorphisme.

b) Application linéaire canoniquement associée à une matrice, rang d’une matrice

Application linéaire canoniquement associée à une ma-              On identifie ici Mn,1 (K) et Kn .
trice.
Noyau, image et rang d’une matrice.                                Les colonnes engendrent l’image, les lignes donnent un
                                                                   système d’équations du noyau.
Une matrice de Mn (K) est inversible si et seulement si            Retour sur la condition d’inversibilité d’une matrice tri-
son noyau est réduit au sous-espace nul, ou si et seule-           angulaire.
ment si ses colonnes engendrent l’espace Kn ou si et               Lien entre les diverses notions de rang.
seulement si son rang est n.
Toute matrice carrée inversible à gauche ou à droite est
inversible.
Les opérations élémentaires sur les colonnes (resp. lignes)        Application : calcul du rang.
conservent l’image (resp. le noyau). Les opérations élé-
mentaires conservent le rang.
Invariance du rang par transposition.                              Ce résultat est admis.

c) Changements de bases

Matrice de passage d’une base à une autre.
Inversibilité et inverse d’une matrice de passage.
Effet d’un changement de base sur la matrice d’un vec-
teur.
Effet d’un changement du couple de bases sur la matrice
d’une application linéaire.
Effet d’un changement de base sur la matrice d’un endo-            Exemples de recherche d’une base dans laquelle la ma-
morphisme.                                                         trice d’un endomorphisme donné est simple.



C ONTENUS                                                C APACITÉS & C OMMENTAIRES
Matrices semblables.                                               Exemples de recherche d’une matrice simple semblable
                                                                   à une matrice donnée.

d) Systèmes linéaires

Interprétation de l’ensemble des solutions d’un système
homogène comme noyau d’une matrice. Rang d’un tel
système, dimension de l’espace des solutions.
Le système AX = B est compatible si et seulement si B
appartient à l’image de A.
Si A est carrée et inversible, le système AX = B possède           Dans ce cas, le système est dit de Cramer.
une unique solution.
```

## Programme PT (lignes 289-301)

```
b) Sous-espaces stables

Sous-espace stable par un endomorphisme. Endomor-                  Les étudiants doivent savoir interpréter une forme matri-
phisme induit. Matrice dans une base adaptée.                      cielle par blocs en termes de stabilité d’un sous-espace
                                                                   et, inversement, traduire cette stabilité sous forme matri-
                                                                   cielle.

c) Trace

Trace d’une matrice carrée.                                        Notation tr(A).
Linéarité de la trace, relation tr(AB ) = tr(B A).
Deux matrices semblables ont même trace.
Trace d’un endomorphisme en dimension finie.
```

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L13:l20-934,L16:l17-1071 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n,p\in\mathbb{N}^*$, les espaces vectoriels sont de dimension finie ; sauf mention contraire $E$ est de dimension $n$ |
| L13:l937-1142,L16:l1074-1318 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n,p\in\mathbb{N}^*$, les espaces vectoriels sont de dimension finie |
| L12:l6-391 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$ ; les espaces vectoriels sont de dimension finie, $E_p$ désigne un espace de dimension $p$ et $F_n$ un espace de dimension $n$ |
| L14:l319-1016 | tous les espaces vectoriels sont de dimension finie |
| L15:l4-395 | $n,p,q$ sont des entiers naturels non nuls ; le corps est $\mathbb{R}$ ou $\mathbb{C}$ dans ce cours |
| L10:l26-506 | toutes les applications vont de $\mathbb{R}^p$ dans $\mathbb{R}^n$ et les matrices sont celles dans les bases canoniques |

## Énoncés des autres parties (pour les renvois)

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

## Erreurs des sources déjà repérées

ERREUR | R27 | - | L12 p.6 | deux fois Rot(i) | la seconde est Rot(j) | matrice obtenue ensuite

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R1 | Matrice d'un vecteur dans une base | définition | L13:l27-37,L13:l39,L16:l24-34,L16:l36,L12:l10,L14:l675-683 | I.A.1 | garder L16 |
| R2 | Vecteur (5,1) de R^2 dans deux bases | exemple | L13:l41-45,L16:l38-42 | I.A.1 | garder L13 |
| R3 | La matrice d'un vecteur dépend de la base | remarque | L13:l49,L16:l46 | I.A.1 | garder L16 |
| R4 | Matrice d'un vecteur de K^n dans la base canonique | exemple | L13:l52,L16:l49 | I.A.1 | garder L16 |
| R5 | Identification des matrices colonnes et de K^n | remarque | L13:l56,L16:l53 | I.A.1 | garder L16 |
| R6 | x donne Mat(x) est un isomorphisme de E sur K^n | théorème + preuve | L13:l58-68,L13:l939-955,L12:l12-16 | I.A.1 | garder L13 |
| R7 | Matrice d'une famille de vecteurs dans une base | définition | L13:l70-72,L16:l55-57,L12:l10 | I.A.2 | garder L16 |
| R8 | Construire la matrice d'une famille de vecteurs | méthode | L12:l141-152 | I.A.2 | garder L12 |
| R9 | Schéma pour lire la matrice d'une famille | remarque | L12:l154-160 | I.A.2 | garder L12 |
| R10 | Une application linéaire est déterminée par np coefficients | remarque | L14:l321-339 | I.B.1 | garder L14 |
| R11 | Matrice d'une application linéaire dans des bases | définition | L13:l76-78,L16:l61-63,L12:l24,L14:l342-352,L15:l8-26 | I.B.1 | mixte |
| R12 | Taille de la matrice et lecture par colonnes | remarque | L13:l80-90,L16:l65-75,L12:l26 | I.B.1 | à compléter : la formule de L13 et L16 est abîmée, écrire u(e_j) = somme des a_{i,j} f_i pour tout j |
| R13 | La taille ne dépend que des dimensions, les coefficients dépendent des bases | remarque | L14:l354-358 | I.B.1 | garder L14 |
| R14 | Construire la matrice d'une application linéaire | méthode | L12:l196-207 | I.B.1 | garder L12 |
| R15 | Schéma pour lire la matrice d'une application linéaire | remarque | L12:l210-216 | I.B.1 | garder L12 |
| R16 | Retrouver l'application à partir de sa matrice, exemple dans R_2[X] | exemple | L15:l28 | I.B.1 | à compléter : matrice perdue, voir décision C1 |
| R17 | Application de K^3 dans K^2, bases canoniques | exemple | L13:l92-105,L16:l77-87 | I.B.2 | garder L13 |
| R18 | P donne (P(a),P'(a),P''(a)) de K_2[X] dans K^3 | exemple | L13:l107-115,L16:l92-100 | I.B.2 | garder L13 |
| R19 | Application de R^3 dans R^2 dans les bases canoniques | exemple | L14:l360-388 | I.B.2 | garder L14 |
| R20 | La même application dans d'autres bases | exemple | L14:l360-366,l390-409 | I.B.2 | garder L14 |
| R21 | Matrice d'un endomorphisme dans une base | définition | L13:l119-129,L16:l104-112,L12:l28,L14:l535-541 | I.B.3 | garder L16 |
| R22 | Matrice carrée, même base au départ et à l'arrivée, colonnes | remarque | L13:l131-135,L16:l114-120 | I.B.3 | garder L16 |
| R23 | Matrice représentant un endomorphisme | définition | L13:l137,L16:l122 | I.B.3 | garder L16 |
| R24 | Matrice de l'identité, attention si les deux bases diffèrent | exemple | L13:l141,L16:l126,L15:l30,L14:l543-549 | I.B.3 | mixte |
| R25 | Homothétie et symétrie centrale | exemple | L14:l543-549 | I.B.3 | garder L14 |
| R26 | Endomorphisme (x1+x2, x1-x2) de K^2 | exemple | L13:l143-147,L16:l128-132 | I.B.3 | garder L13 |
| R27 | Rotation d'angle thêta dans une base orthonormée directe | exemple | L13:l149-159,L12:l238-246,L14:l543,l551-555 | I.B.3 | mixte |
| R28 | z donne (a+ib)z dans la base (1,i) de C | exemple | L16:l134-142 | I.B.3 | garder L16 |
| R29 | Dérivation sur K_3[X] | exemple | L13:l162-172,L16:l145-155 | I.B.3 | garder L13 |
| R30 | P donne XP'+P(1) sur R_2[X] | exemple | L15:l32 | I.B.3 | garder L15 |
| R31 | P donne (2X+1)P+(1-X^2)P' sur R_2[X] | exemple | L12:l218-224 | I.B.3 | à compléter : f(P) est bien de degré au plus 2, calcul de f(X^2) |
| R32 | Matrice d'une combinaison linéaire d'applications linéaires | propriété | L14:l413-433,L15:l118-124 | I.C.1 | mixte |
| R33 | Isomorphisme de L(E,F) sur les matrices de taille (n,p) | théorème + preuve | L13:l176-190,L13:l957-999,L16:l159-173,L16:l1076-1118,L12:l30,L15:l105-107 | I.C.1 | garder L16 |
| R34 | Existence et unicité de l'application de matrice donnée | remarque | L13:l192-196,L16:l175-179,L12:l32,L15:l118-124 | I.C.1 | garder L16 |
| R35 | Dimension de L(E,F) | corollaire + preuve | L13:l198-204,L13:l206,L16:l181-187,L16:l189,L12:l34,L15:l118-124 | I.C.2 | garder L16 |
| R36 | Cas des endomorphismes : dimension de L(E) | corollaire | L13:l208-214,L16:l191-197 | I.C.2 | garder L16 |
| R37 | Application linéaire canoniquement associée à une matrice | définition | L2:l28-30,L13:l302-306,L13:l308-318,L16:l295-299,L16:l303-307,L12:l71-81 | I.D.1 | mixte |
| R38 | A est la matrice de son application associée dans les bases canoniques | théorème + preuve | L15:l34-36,L13:l308-318,L16:l303-307 | I.D.1 | à compléter : la preuve de L15 est absente, utiliser AE_j = j-ième colonne de A |
| R39 | Le produit de A par le j-ième vecteur canonique est la j-ième colonne | propriété | L13:l308-318,L16:l303-307 | I.D.1 | garder L16 |
| R40 | Endomorphisme canoniquement associé à une matrice carrée | définition | L13:l320 | I.D.1 | garder L13 |
| R41 | Application associée à une matrice de taille (2,3) | exemple | L2:l40 | I.D.1 | garder L2 |
| R42 | Matrice de l'application associée dans d'autres bases | exemple | L15:l38-46 | I.D.1 | garder L15 |
| R43 | Application de R^p dans R^n et fonctions composantes | remarque | L10:l26-48 | I.D.2 | garder L10 |
| R44 | Application de R^p dans R^n donnée par n expressions linéaires, écriture AX | propriété | L10:l52-58,L10:l61-73,L10:l79 | I.D.2 | garder L10 |
| R45 | Vecteurs de la base canonique de R^p | définition | L10:l420-428 | I.D.2 | garder L10 |
| R46 | Une application de R^p dans R^n est linéaire si et seulement si elle s'écrit X donne AX | théorème + preuve | L10:l410-418,L10:l477-500 | I.D.2 | garder L10 |
| R47 | Les colonnes sont les images des vecteurs de la base canonique | corollaire | L10:l430-440 | I.D.2 | garder L10 |
| R48 | L'image du vecteur nul est nulle | remarque | L10:l77 | I.D.2 | garder L10 |
| R49 | Application de R^4 dans R^3 | exemple | L10:l81-93 | I.D.2 | garder L10 |
| R50 | Identité et application nulle | exemple | L10:l95-99 | I.D.2 | garder L10 |
| R51 | Application de R^3 dans R^4 | exemple | L10:l442-461 | I.D.2 | garder L10 |
| R52 | Réflexion par rapport à l'axe (Oy) | exemple | L10:l103-115,L10:l118 | I.D.3 | garder L10 |
| R53 | Réflexion par rapport à l'axe (Ox) | exemple | L10:l120-126,L10:l128 | I.D.3 | garder L10 |
| R54 | Réflexion par rapport à la droite y=x | exemple | L10:l130-142,L10:l144 | I.D.3 | garder L10 |
| R55 | Homothétie de rapport lambda du plan | exemple | L10:l147-159,L10:l161 | I.D.3 | garder L10 |
| R56 | Une translation de vecteur non nul n'est pas linéaire | mise en garde | L10:l163-171 | I.D.3 | garder L10 |
| R57 | Rotation d'angle thêta : matrice obtenue par la trigonométrie | exemple | L10:l173-204,L10:l177 | I.D.3 | garder L10 |
| R58 | Projection orthogonale du plan sur (Ox) | exemple | L10:l206-220,L10:l208 | I.D.3 | garder L10 |
| R59 | Projection orthogonale de l'espace sur (Oxy) | exemple | L10:l222-232,L10:l235 | I.D.3 | garder L10 |
| R60 | Projections orthogonales sur (Oxz) et (Oyz) | exemple | L10:l237-245 | I.D.3 | garder L10 |
| R61 | Réflexion par rapport au plan (Oxy) | exemple | L10:l247-259 | I.D.3 | garder L10 |
| R62 | Réflexions par rapport aux plans (Oxz) et (Oyz) | exemple | L10:l261-269 | I.D.3 | garder L10 |

# Extraits des sources

## L2 p. 2, lignes 20-48
- L'application $u \longmapsto \lim_{n \to +\infty} u_n$ est une forme linéaire du $\mathbb{R}$ -espace vectoriel des suites réelles convergentes.

Exemple

- L'application $(x,y)\stackrel{\varphi}{\longmapsto}x + y + 1$ n'est pas linéaire de $\mathbb{R}^2$ dans $\mathbb{R}$ car $\varphi(0,0) = 1 \neq 0$.

- L'application $(x, y) \stackrel{\psi}{\longleftrightarrow} x^2 + y^2$ n'est pas linéaire de $\mathbb{R}^2$ dans $\mathbb{R}$ car $\psi(2(1,1)) = \psi(2,2) = 8 \neq 4 = 2\psi(1,1)$.

Définition-théorème (Application linéaire canoniquement associée à une matrice) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. L'application $X \longmapsto AX$ est linéaire de $\mathbb{K}^p$ dans $\mathbb{K}^n$ et appelée l'application linéaire canoniquement associée à $A$. Je la noterai souvent $\widehat{A}$ dans ce cours, mais cette notation est tout à fait personnelle.

L'application $X \longmapsto AX$ est définie de $\mathbb{K}^p$ dans $\mathbb{K}^n$ et non l'inverse pour une simple raison de compatibilité des formats.

Pour tous $A \in \mathcal{M}_{p,q}(\mathbb{K})$ et $B \in \mathcal{M}_{q,r}(\mathbb{K})$ : $\widehat{AB} = \widehat{A} \circ \widehat{B}$

car pour tout $X \in \mathbb{K}^r$ :

$$
\widehat {A B} (X) = (A B) X = A (B X) = \widehat {A} (B X) = \widehat {A} \circ \widehat {B} (X).
$$

Exemple L'application linéaire canoniquement associée à $\begin{pmatrix}0&1&2\\3&4&5\end{pmatrix}$ est l'application $(x,y,z)\longmapsto(y+2z,3x+4y+5z)$ de $R^{3}$ dans $R^{2}$.

Définition-théorème (Formes coordonnées relativement à une base) Soit $E$ un $\mathbb{K}$ -espace vectoriel. On suppose que $E$ possède une base $\mathcal{B} = (e_i)_{i \in I}$. Pour tout $i \in I$, l'application qui associe à tout vecteur de $E$ sa coordonnée dans $\mathcal{B}$ selon $e_i$ est une forme linéaire de $E$ appelée la $i^{\text{ème}}$ forme coordonnée de $E$ (dans $\mathcal{B}$ ). Pour tout $x \in E: x = \sum_{i \in I} e_i^*(x)e_i$.

Démonstration Soient $x, y \in E$ de coordonnées respectives $(x_i)_{i \in I}, (y_i)_{i \in I}$ dans $\mathcal{B}$ et $\lambda \in \mathbb{K}$. Le vecteur $\lambda x + y$ admet $(\lambda x_i + y_i)_{i \in I}$ pour coordonnées dans $\mathcal{B}$ car: $\lambda x + y = \lambda \sum_{i \in I} x_i e_i + \sum_{i \in I} y_i e_i = \sum_{i \in I} (\lambda x_i + y_i) e_i$. En particulier, pour tout $i \in I$, la coordonnée selon $e_i$ de $\lambda x + y$ est $\lambda x_i + y_i$. C'est la linéarité souhaitée!

Exemple

- Les formes coordonnées de $\mathbb{R}^n$ pour sa base canonique sont, dans cet ordre, les applications $(x_1,\ldots ,x_n)\longmapsto x_1$, $(x_{1},\ldots ,x_{n})\longmapsto x_{2},\ldots ,(x_{1},\ldots ,x_{n})\longmapsto x_{n}$.

## L10 p. 4, lignes 18-277
2. Faire la même chose pour $R^{3}$.

3. Montrer que le produit scalaire vérifie $\langle u \mid v\rangle = \langle v \mid u\rangle$, $\langle u + v \mid w\rangle = \langle u \mid w\rangle + \langle v \mid w\rangle$, $\langle \lambda u \mid v\rangle = \lambda \langle u \mid v\rangle$ pour tout $u, v, w \in R^{n}$ et $\lambda \in R$.

4. Soit $u \in \mathbb{R}^n$. Montrer que $\langle u \mid u \rangle \geqslant 0$. Montrer $\langle u \mid u \rangle = 0$ si et seulement si $u$ est le vecteur nul.

### 2. Exemples d'applications linéaires

Soient

$$
f_{1}: \mathbb {R}^{p} \longrightarrow \mathbb {R} \quad f_{2}: \mathbb {R}^{p} \longrightarrow \mathbb {R} \quad \dots \quad f_{n}: \mathbb {R}^{p} \longrightarrow \mathbb {R}
$$

n fonctions de p variables réelles à valeurs réelles ; chaque $f_{i}$ est une fonction :

$$
f_{i}: \mathbb {R}^{p} \longrightarrow \mathbb {R}, (x_{1}, x_{2}, \ldots , x_{p}) \mapsto f_{i} (x_{1}, \ldots , x_{p})
$$

On construit une application

$$
f: \mathbb {R}^{p} \longrightarrow \mathbb {R}^{n}
$$

définie par

$$
f (x_{1}, \ldots , x_{p}) = \left(f_{1} (x_{1}, \ldots , x_{p}), \ldots , f_{n} (x_{1}, \ldots , x_{p})\right).
$$

### 2.1. Applications linéaires

Définition 2.

Une application $f: \mathbb{R}^{p} \longrightarrow \mathbb{R}^{n}$ définie par $f(x_{1}, \ldots, x_{p}) = (y_{1}, \ldots, y_{n})$ est dite une application linéaire si

$$
\left\{ \begin{array}{r c l r c l r c l} y_{1} & = & a_{11} x_{1} & + & a_{12} x_{2} & + & \dots & + & a_{1 p} x_{p} \\ y_{2} & = & a_{21} x_{1} & + & a_{22} x_{2} & + & \dots & + & a_{2 p} x_{p} \\ \vdots & & \vdots & & \vdots & & & & \vdots \\ y_{n} & = & a_{n 1} x_{1} & + & a_{n 2} x_{2} & + & \dots & + & a_{n p} x_{p}. \end{array} \right.
$$

<!-- p. 5 -->
En notation matricielle, on a

$$
f \left( \begin{array}{c} x_{1} \\ x_{2} \\ \vdots \\ x_{p} \end{array} \right) = \left( \begin{array}{c} y_{1} \\ y_{2} \\ \vdots \\ y_{n} \end{array} \right) = \left( \begin{array}{cccc} a_{11} & a_{12} & \dots & a_{1 p} \\ a_{21} & a_{22} & \dots & a_{2 p} \\ \vdots & \vdots & & \vdots \\ a_{n 1} & a_{n 2} & \dots & a_{n p} \end{array} \right) \left( \begin{array}{c} x_{1} \\ x_{2} \\ \vdots \\ x_{p} \end{array} \right),
$$

ou encore, si on note $X = \begin{pmatrix} x_{1} \\ \vdots \\ x_{p} \end{pmatrix}$ et $A \in M_{n,p}(\mathbb{R})$ la matrice $(a_{ij})$,

$$
f (X) = A X.
$$

Autrement dit, une application linéaire $\mathbb{R}^{p}\to\mathbb{R}^{n}$ peut s'écrire $X\mapsto AX$. La matrice $A\in M_{n,p}(\mathbb{R})$ est appelée la matrice de l'application linéaire $f$.

Remarque.

- On a toujours $f(0, \ldots, 0) = (0, \ldots, 0)$. Si on note 0 pour le vecteur nul dans $\mathbb{R}^p$ et aussi dans $\mathbb{R}^n$, alors une application linéaire vérifie toujours $f(0) = 0$.

- Le nom complet de la matrice $A$ est : la matrice de l'application linéaire $f$ de la base canonique de $\mathbb{R}^p$ vers la base canonique de $\mathbb{R}^n$ !

Exemple 1.

La fonction $f:\mathbb{R}^{4}\longrightarrow\mathbb{R}^{3}$ définie par

$$
\left\{ \begin{array}{l c l} y_{1} & = & -2 x_{1} + 5 x_{2} + 2 x_{3} - 7 x_{4} \\ y_{2} & = & 4 x_{1} + 2 x_{2} - 3 x_{3} + 3 x_{4} \\ y_{3} & = & 7 x_{1} - 3 x_{2} + 9 x_{3} \end{array} \right.
$$

s'exprime sous forme matricielle comme suit :

$$
\left( \begin{array}{c} y_{1} \\ y_{2} \\ y_{3} \end{array} \right) = \left( \begin{array}{cccc} - 2 & 5 & 2 & -7 \\ 4 & 2 & -3 & 3 \\ 7 & -3 & 9 & 0 \end{array} \right) \quad \left( \begin{array}{c} x_{1} \\ x_{2} \\ x_{3} \\ x_{4} \end{array} \right).
$$

Exemple 2.

- Pour l'application linéaire identité $\mathbb{R}^n \to \mathbb{R}^n$, $(x_1, \ldots, x_n) \mapsto (x_1, \ldots, x_n)$, sa matrice associée est l'identité $I_n$ (car $I_nX = X$ ).

- Pour l'application linéaire nulle $\mathbb{R}^p\to \mathbb{R}^n$, $(x_{1},\ldots ,x_{p})\mapsto (0,\dots ,0)$, sa matrice associée est la matrice nulle $0_{n,p}$ (car $0_{n,p}X = 0$ ).

### 2.2. Exemples d'applications linéaires

Réflexion par rapport à l'axe (Oy)

La fonction

$$
f: \mathbb {R}^{2} \longrightarrow \mathbb {R}^{2} \qquad \binom{x}{y} \mapsto \binom{-x}{y}
$$

est la réflexion par rapport à l'axe des ordonnées (Oy), et sa matrice est

$$
\left( \begin{array}{cc} - 1 & 0 \\ 0 & 1 \end{array} \right) \qquad \text {car} \qquad \left( \begin{array}{cc} - 1 & 0 \\ 0 & 1 \end{array} \right) \binom{x}{y} = \binom{-x}{y}.
$$

<!-- p. 6 -->
![Figure](figures/ev-dim-finie-appli-3-p6-1.jpg)

Réflexion par rapport à l'axe (Ox)

La réflexion par rapport à l'axe des abscisses (Ox) est donnée par la matrice

$$
\left( \begin{array}{cc} 1 & 0 \\ 0 & -1 \end{array} \right).
$$

![Figure](figures/ev-dim-finie-appli-3-p6-2.jpg)

Réflexion par rapport à la droite (y = x)

La réflexion par rapport à la droite $(y = x)$ est donnée par

$$
f: \mathbb {R}^{2} \longrightarrow \mathbb {R}^{2}, \qquad \binom{x}{y} \mapsto \binom{y}{x}
$$

et sa matrice est

$$
\left( \begin{array}{cc} 0 & 1 \\ 1 & 0 \end{array} \right).
$$

![Figure](figures/ev-dim-finie-appli-3-p6-3.jpg)

<!-- p. 7 -->
### Homothéties

L'homothétie de rapport λ centrée à l'origine est :

$$
f: \mathbb {R}^{2} \longrightarrow \mathbb {R}^{2}, \qquad \binom{x}{y} \mapsto \binom{\lambda x}{\lambda y}.
$$

On peut donc écrire $f\binom{x}{y} = \left( \begin{array}{cc}\lambda & 0 \\ 0 & \lambda \end{array} \right) \binom{x}{y}$. Alors la matrice de l'homothétie est :

$$
\left( \begin{array}{cc} \lambda & 0 \\ 0 & \lambda \end{array} \right).
$$

![Figure](figures/ev-dim-finie-appli-3-p7-1.jpg)

### Remarque.

La translation de vecteur $\left( \begin{array}{c}u_0\\ v_0 \end{array} \right)$ est l'application

$$
f: \mathbb {R}^{2} \to \mathbb {R}^{2}, \qquad \binom{x}{y} \mapsto \binom{x}{y} + \binom{u_{0}}{v_{0}} = \binom{x + u_{0}}{y + v_{0}}.
$$

Si c'est une translation de vecteur non nul, c'est-à-dire $\binom{u_{0}}{v_{0}}\neq\binom{0}{0}$, alors ce n'est pas une application linéaire, car $f\binom{0}{0}\neq\binom{0}{0}$.

### Rotations

Soit $f:\mathbb{R}^{2}\longrightarrow\mathbb{R}^{2}$ la rotation d'angle $\theta$, centrée à l'origine.

![Figure](figures/ev-dim-finie-appli-3-p7-2.jpg)

Si le vecteur $\binom{x}{y}$ fait un angle $\alpha$ avec l'horizontale et que le point $\binom{x}{y}$ est à une distance r de l'origine, alors

$$
\left\{ \begin{array}{r c l} x & = & r \cos \alpha \\ y & = & r \sin \alpha \end{array} \right..
$$

<!-- p. 8 -->
Si $\binom{x'}{y'}$ dénote l'image de $\binom{x}{y}$ par la rotation d'angle $\theta$, on obtient :

$$
\left\{ \begin{array}{r c l} x^{\prime} & = & r \cos (\alpha + \theta) \\ y^{\prime} & = & r \sin (\alpha + \theta) \end{array} \right. \qquad \text {donc} \qquad \left\{ \begin{array}{r c l} x^{\prime} & = & r \cos \alpha \cos \theta - r \sin \alpha \sin \theta \\ y^{\prime} & = & r \cos \alpha \sin \theta + r \sin \alpha \cos \theta \end{array} \right.
$$

(où l'on a appliqué les formules de trigonométrie pour $\cos(\alpha + \theta)$ et $\sin(\alpha + \theta)$ ).

On aboutit à

$$
\left\{ \begin{array}{r c l} x^{\prime} & = & x \cos \theta - y \sin \theta \\ y^{\prime} & = & x \sin \theta + y \cos \theta \end{array} \right. \qquad \text { donc } \qquad \binom{x^{\prime}}{y^{\prime}} = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right) \binom{x}{y}.
$$

Autrement dit, la rotation d'angle $\theta$ est donnée par la matrice

$$
\left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right).
$$

Projections orthogonales

![Figure](figures/ev-dim-finie-appli-3-p8-1.jpg)

L'application

$$
f: \mathbb {R}^{2} \longrightarrow \mathbb {R}^{2}, \qquad \binom{x}{y} \mapsto \binom{x}{0}
$$

est la projection orthogonale sur l'axe (Ox). C'est une application linéaire donnée par la matrice

$$
\left( \begin{array}{cc} 1 & 0 \\ 0 & 0 \end{array} \right).
$$

L'application linéaire

$$
f: \mathbb {R}^{3} \longrightarrow \mathbb {R}^{3}, \qquad \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \mapsto \left( \begin{array}{c} x \\ y \\ 0 \end{array} \right)
$$

est la projection orthogonale sur le plan (Oxy) et sa matrice est

$$
\left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{array} \right).
$$

<!-- p. 9 -->
![Figure](figures/ev-dim-finie-appli-3-p9-1.jpg)

De même, la projection orthogonale sur le plan $(Oxz)$ est donnée par la matrice de gauche ; la projection orthogonale sur le plan $(Oyz)$ par la matrice de droite :

$$
\left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{array} \right)
$$

$$
\left( \begin{array}{ccc} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right).
$$

Réflexions dans l'espace

L'application

$$
f: \mathbb {R}^{3} \longrightarrow \mathbb {R}^{3}, \qquad \left( \begin{array}{c} x \\ y \\ z \end{array} \right) \mapsto \left( \begin{array}{c} x \\ y \\ -z \end{array} \right)
$$

est la réflexion par rapport au plan (Oxy). C'est une application linéaire et sa matrice est

$$
\left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{array} \right).
$$

De même, les réflexions par rapport aux plans (Oxz) (à gauche) et (Oyz) (à droite) sont données par les matrices :

$$
\left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{array} \right)
$$

$$
\left( \begin{array}{ccc} - 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{array} \right).
$$

Mini-exercices.

1. Soit $A = \begin{pmatrix} 1 & 2 \\ 1 & 3 \end{pmatrix}$ et soit $f$ l'application linéaire associée. Calculer et dessiner l'image par $f$ de $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$, puis $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$ et plus généralement de $\begin{pmatrix} x \\ y \end{pmatrix}$. Dessiner l'image par $f$ du carré de sommets $\begin{pmatrix} 0 \\ 0 \end{pmatrix} \begin{pmatrix} 1 \\ 0 \end{pmatrix} \begin{pmatrix} 1 \\ 1 \end{pmatrix} \begin{pmatrix} 0 \\ 1 \end{pmatrix}$. Dessiner l'image par $f$ du cercle inscrit dans ce carré.

2. Soit $A = \begin{pmatrix} 1 & 2 & -1 \\ 0 & 1 & 0 \\ 2 & 1 & 1 \end{pmatrix}$ et soit $f$ l'application linéaire associée. Calculer l'image par $f$ de $\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$, $\begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$, $\begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}$ et plus généralement de $\begin{pmatrix} x \\ y \\ z \end{pmatrix}$.

3. Écrire la matrice de la rotation du plan d'angle $\frac{\pi}{4}$ centrée à l'origine. Idem dans l'espace avec la rotation d'angle $\frac{\pi}{4}$ d'axe (Ox).

## L10 p. 12, lignes 402-508
Voici donc la preuve du théorème 2.

Démonstration. • Si A est inversible, alors pour tout vecteur Y le système AX = Y a une unique solution X, autrement dit pour tout Y, il existe un unique X tel que $f(X) = AX = Y$. f est donc bijective.

- Si $A$ n'est pas inversible, alors il existe un vecteur $X$ non nul tel que $AX = 0$. En conséquence on a $X \neq 0$ mais $f(X) = f(0) = 0$. $f$ n'est pas injective donc pas bijective.

### 3.3. Caractérisation des applications linéaires

Théorème 4.

Une application $f: \mathbb{R}^{p} \longrightarrow \mathbb{R}^{n}$ est linéaire si et seulement si pour tous les vecteurs $u, v$ de $\mathbb{R}^{p}$ et pour tout scalaire $\lambda \in \mathbb{R}$, on $a$

(i) $f(u + v) = f(u) + f(v),$

(ii) $f(\lambda u) = \lambda f(u)$.

Dans le cadre général des espaces vectoriels, ce sont ces deux propriétés (i) et (ii) qui définissent une application linéaire.

Définition 3.

Les vecteurs

$$
e_{1} = \left( \begin{array}{c} 1 \\ 0 \\ \vdots \\ 0 \end{array} \right) \qquad e_{2} = \left( \begin{array}{c} 0 \\ 1 \\ 0 \\ \vdots \\ 0 \end{array} \right) \qquad \dots \qquad e_{p} = \left( \begin{array}{c} 0 \\ \vdots \\ 0 \\ 1 \end{array} \right)
$$

sont appelés les vecteurs de la base canonique de $\mathbb{R}^{p}$.

La démonstration du théorème impliquera :

Corollaire 2.

Soit $f: \mathbb{R}^{p} \longrightarrow \mathbb{R}^{n}$ une application linéaire, et soient $e_{1}, \ldots, e_{p}$ les vecteurs de base canonique de $\mathbb{R}^{p}$. Alors la matrice de $f$ (dans les bases canoniques de $\mathbb{R}^{p}$ vers $\mathbb{R}^{n}$ ) est donnée par

$$
\operatorname{Mat} (f) = \left( \begin{array}{cccc} f (e_{1}) & f (e_{2}) & \dots & f (e_{p}) \end{array} \right);
$$

autrement dit les vecteurs colonnes de $\operatorname{Mat}(f)$ sont les images par $f$ des vecteurs de la base canonique $(e_1, \ldots, e_p)$.

Exemple 6.

<!-- p. 13 -->
Considérons l'application linéaire $f:\mathbb{R}^{3}\to\mathbb{R}^{4}$ définie par

$$
\left\{ \begin{array}{ccccc} y_{1} & = & 2 x_{1} & + x_{2} & -x_{3} \\ y_{2} & = & -x_{1} & -4 x_{2} \\ y_{3} & = & 5 x_{1} & + x_{2} & + x_{3} \\ y_{4} & = & & 3 x_{2} & + 2 x_{3}. \end{array} \right.
$$

Calculons les images des vecteurs de la base canonique $\left( \begin{array}{c}1\\ 0\\ 0 \end{array} \right),\left( \begin{array}{c}0\\ 1\\ 0 \end{array} \right),\left( \begin{array}{c}0\\ 0\\ 1 \end{array} \right)$ :

$$
f \left( \begin{array}{c} 1 \\ 0 \\ 0 \end{array} \right) = \left( \begin{array}{c} 2 \\ -1 \\ 5 \\ 0 \end{array} \right) \qquad f \left( \begin{array}{c} 0 \\ 1 \\ 0 \end{array} \right) = \left( \begin{array}{c} 1 \\ -4 \\ 1 \\ 3 \end{array} \right) \qquad f \left( \begin{array}{c} 0 \\ 0 \\ 1 \end{array} \right) = \left( \begin{array}{c} - 1 \\ 0 \\ 1 \\ 2 \end{array} \right).
$$

Donc la matrice de f est :

$$
\operatorname{Mat} (f) = \left( \begin{array}{ccc} 2 & 1 & -1 \\ -1 & -4 & 0 \\ 5 & 1 & 1 \\ 0 & 3 & 2 \end{array} \right).
$$

Exemple 7.

Soit $f: \mathbb{R}^2 \to \mathbb{R}^2$ la réflexion par rapport à la droite ( $y = x$ ) et soit $g$ la rotation du plan d'angle $\frac{\pi}{6}$ centrée à l'origine. Calculons la matrice de l'application $f \circ g$. La base canonique de $\mathbb{R}^2$ est formée des vecteurs $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ et $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$.

$$
f \circ g \binom{1}{0} = f \binom{\frac {\sqrt {3}}{2}}{\frac {1}{2}} = \binom{\frac {1}{2}}{\frac {\sqrt {3}}{2}} \qquad f \circ g \binom{0}{1} = f \binom{-\frac {1}{2}}{\frac {\sqrt {3}}{2}} = \binom{\frac {\sqrt {3}}{2}}{-\frac {1}{2}}
$$

Donc la matrice de $f \circ g$ est :

$$
\operatorname{Mat} (f) = \left( \begin{array}{cc} \frac {1}{2} & \frac {\sqrt {3}}{2} \\ \frac {\sqrt {3}}{2} & -\frac {1}{2} \end{array} \right).
$$

Voici la preuve du théorème 4.

Démonstration. Supposons $f: \mathbb{R}^{p} \longrightarrow \mathbb{R}^{n}$ linéaire, et soit $A$ sa matrice. On a $f(u + v) = A(u + v) = Au + Av = f(u) + f(v)$ et $f(\lambda u) = A(\lambda u) = \lambda Au = \lambda f(u)$.

Réciproquement, soit $f : R^{p} \longrightarrow R^{n}$ une application qui vérifie (i) et (ii). Nous devons construire une matrice A telle que $f(u) = Au$. Notons d'abord que (i) implique que $f(v_{1} + v_{2} + \cdots + v_{r}) = f(v_{1}) + f(v_{2}) + \cdots + f(v_{r})$. Notons $(e_{1}, \ldots, e_{p})$ les vecteurs de la base canonique de $R^{p}$.

Soit A la matrice $n \times p$ dont les colonnes sont

$$
f (e_{1}), f (e_{2}), \dots , f (e_{p}).
$$

$$
\text {Pour} \quad X = \left( \begin{array}{c} x_{1} \\ x_{2} \\ \vdots \\ x_{p} \end{array} \right) \in \mathbb {R}^{p}, \qquad \text {alors} \qquad X = x_{1} e_{1} + x_{2} e_{2} + \dots + x_{p} e_{p}
$$

et donc

$$
\begin{array}{r c l} {A X} & {=} & {A (x_{1} e_{1} + x_{2} e_{2} + \dots + x_{p} e_{p})} \\ & {=} & {A x_{1} e_{1} + A x_{2} e_{2} + \dots + A x_{p} e_{p}} \\ & {=} & {x_{1} A e_{1} + x_{2} A e_{2} + \dots + x_{p} A e_{p}} \\ & {=} & {x_{1} f (e_{1}) + x_{2} f (e_{2}) + \dots + x_{p} f (e_{p})} \\ & {=} & {f (x_{1} e_{1}) + f (x_{2} e_{2}) + \dots + f (x_{p} e_{p})} \\ & {=} & {f (x_{1} e_{1} + x_{2} e_{2} + \dots + x_{p} e_{p}) = f (X).} \end{array}
$$

<!-- p. 14 -->
On a alors $f(X) = AX$, et $f$ est bien une application linéaire (de matrice $A$ ).

### Mini-exercices.

1. Soit $f$ la réflexion du plan par rapport à l'axe ( $Ox$ ) et soit $g$ la rotation d'angle $\frac{2\pi}{3}$ centrée à l'origine. Calculer la matrice de $f \circ g$ de deux façons différentes (produit de matrices et image de la base canonique). Cette matrice est-elle inversible ? Si oui, calculer l'inverse. Interprétation géométrique. Même question avec $g \circ f$.

2. Soit $f$ la projection orthogonale de l'espace sur le plan ( $Oxz$ ) et soit $g$ la rotation d'angle $\frac{\pi}{2}$ d'axe ( $Oy$ ). Calculer la matrice de $f \circ g$ de deux façons différentes (produit de matrices et image de la base canonique). Cette matrice est-elle inversible ? Si oui, calculer l'inverse. Interprétation géométrique. Même question avec $g \circ f$.

- révisé et reformaté par Arnaud Bodin, relu par Vianney Combet.

## L12 p. 1, lignes 2-42
## Résumé de cours

### Représentations matricielles en dimensions finies

Dans tout le chapitre, K dénote R ou C.

Représentation des familles de vecteurs

Définition : Soit E un K-espace vectoriel de dimension finie muni d'une base E. La matrice représentative $\mathsf{M}_{\mathcal{E}}(a) \in \mathcal{M}_{n,1}(\mathbb{K})$ d'un vecteur a de E est la matrice-colonne dont les coefficients sont les coordonnées de a dans la base E. Plus généralement, on définit la matrice $\mathsf{M}_{\mathcal{E}}(a_{1}, \ldots, a_{p}) \in \mathcal{M}_{n,p}(\mathbb{K})$ représentative d'une famille de p vecteurs en rangeant leurs coordonnées dans la base E en colonnes.

Proposition 19.1.— Soit E un K-espace vectoriel de dimension n et  $\mathcal{E}=(e_{1},\ldots,e_{n})$  une base de E. L'application  $\Phi:E\to\mathcal{M}_{n,1}(\mathbb{K})$  qui à tout vecteur x de  $E_{n}$  associe sa matrice-colonne

$x\mapsto\mathbf{M}_{\mathcal{E}}(x)$

représentative est un isomorphisme de K-espaces vectoriels.

Théorème 19.2.— Caractérisation matricielle des bases —. Soit E un K-espace vectoriel de dimension finie et  $\mathcal{E} = (e_{1}, \ldots, e_{n})$  une base de E. Soit  $\mathcal{A} = (a_{1}, \ldots, a_{n})$  une famille de n vecteurs de E. Notons  $A = \mathsf{M}_{\mathcal{E}}(a_{1}, \ldots, a_{n})$. Alors

A est une base de E si et seulement si A est inversible

### Représentation matricielle des applications linéaires

Définition : Soit $E_{p}$ et $F_{n}$ des $\mathbb{K}$ -espaces vectoriels de dimensions finies munis des bases $\mathcal{E} = (e_{1},\ldots ,e_{p})$ et $\mathcal{F} = (f_{1},\ldots ,f_{n})$. On définit la matrice $\mathsf{M}_{\mathcal{E},\mathcal{F}}(a)\in \mathcal{M}_{n,p}(\mathbb{K})$, représentative de $a\in \mathcal{L}(E_p,F_n)$ dans les bases $\mathcal{E}$ et $\mathcal{F}$ par $\mathsf{M}_{\mathcal{E},\mathcal{F}}(a) = \mathsf{M}_{\mathcal{F}}(a(e_1),a(e_2),\ldots ,a(e_n))$.

Remarque : la $j$ -ième colonne de la matrice $\mathsf{M}_{\mathcal{E},\mathcal{F}}(a)$ est constituée des coordonnées du vecteur $a(e_j)$ dans la base $(f_1,\ldots ,f_n)$.

Notation : lorsque a est un endomorphisme de $E_{n}$, on peut prendre une seule base $\mathcal{E}$ au départ et à l'arrivée. En ce cas, on note simplement $\mathsf{M}_{\mathcal{E}}(a)$ à la place de $\mathsf{M}_{\mathcal{E},\mathcal{E}}(a)$.

Théorème 19.3.— Soit  $E_p$  et  $F_n$  des  $\mathbb{K}$ -espaces vectoriels de dimensions finies  $p$  et  $n$. Fixons  $\mathcal{E}$  et  $\mathcal{F}$ des bases de  $E_p$  et  $F_n$. Alors l’application  $\Psi : \begin{array}{c} \mathcal{L}(E_p, F_n) \\ a \end{array} \to \begin{array}{c} \mathcal{M}_{n,p}(\mathbb{K}) \\ \mapsto \mathbf{M}_{\mathcal{E},\mathcal{F}}(a) \end{array}$  est un isomorphisme de  $\mathbb{K}$ -espaces vectoriels.

Remarque : ainsi une application linéaire entre espaces de dimensions finies est entièrement déterminée par sa matrice représentative relative à des bases $\mathcal{E}$ et $\mathcal{F}$. Inversement, toute matrice $A \in \mathcal{M}_{n,p}(\mathbb{K})$ représente dans les bases $\mathcal{E}$ et $\mathcal{F}$ une unique application linéaire $a \in \mathcal{L}(E_p, F_n)$.

Théorème 19.4.— $\mathcal{L}(E_p,F_n)$ est un $\mathbb{K}$ -espace vectoriel sur $\mathbb{K}$ de dimension $n\times p$.

<!-- p. 2 -->
Calcul de l'image d'un vecteur, matrice représentative d'une composée

Théorème 19.5.— Soit E, F, G des K-espaces vectoriels de dimensions finies rapportés aux bases E, F, G. Étant donné  $a \in \mathcal{L}(E, F)$,  $b \in \mathcal{L}(F, G)$  et  $x \in E$, on a:

- $\mathsf{M}_{\mathcal{F}}(a(x)) = \mathsf{M}_{\mathcal{E},\mathcal{F}}(a) \times \mathsf{M}_{\mathcal{E}}(x)$  •  $\mathsf{M}_{\mathcal{E},\mathcal{G}}(b \circ a) = \mathsf{M}_{\mathcal{F},\mathcal{G}}(b) \times \mathsf{M}_{\mathcal{E},\mathcal{F}}(a)$

## L12 p. 2, lignes 63-89
- Soit  $a \in \mathcal{L}(E,F)$. On note  $A = \mathsf{M}_{\mathcal{E},\mathcal{F}}(a)$,  $A' = \mathsf{M}_{\mathcal{E}',\mathcal{F}'}(a)$. Alors  $A' = Q^{-1} \times A \times P$.

Définition : $A, B \in \mathcal{M}_{n}(\mathbb{K})$ sont dites semblables s'il existe $P \in \mathrm{GL}_{n}(\mathbb{K})$ tel que $B = P^{-1} \times A \times P$.

Remarque : les matrices représentatives d'un endomorphisme dans des bases différentes sont semblables. Inversement, deux matrices A et B sont semblables si elles représentent le même endomorphisme de $K^{n}$ dans des bases différentes.

### Noyau et image d'une matrice

Application linéaire a canoniquement associée à une matrice

Proposition-Définition 19.8.— Soit  $A \in \mathcal{M}_{n,p}(\mathbb{K})$  et  $a : K^{p} \to K^{n}$  l'application définie par

$\forall(x_{1},\ldots,x_{p}) \in \mathbb{K}^{p}, a(x_{1},\ldots,x_{p}) = (y_{1},\ldots,y_{n}),$

où les coefficients  $y_{1},\ldots,y_{n}$  de l'image sont obtenus grâce à la relation matricielle ci-contre.

$\left(\begin{array}{ccc}a_{1,1}&\cdots&a_{1,p}\\ \vdots&&\vdots\\ a_{n,1}&\cdots&a_{n,p}\end{array}\right) \times \left(\begin{array}{c}x_{1}\\ \vdots\\ x_{p}\end{array}\right) = \left(\begin{array}{c}y_{1}\\ \vdots\\ y_{n}\end{array}\right)$

Alors  $a : K^{p} \to K^{n}$  est une application linéaire, dite canoniquement associée à A.

<!-- p. 3 -->
- A est inversible

- Ker $A$ est réduit au sous-espace nul : $\operatorname{Ker} A = \{0_{\mathbb{K}^n}\}$

- Les colonnes de $A$ engendrent $\mathbb{K}^n: \operatorname{Im} A = \mathbb{K}^n$

## L12 p. 4, lignes 133-168
### Méthodes

Nombre de questions d'algèbre linéaire dans $\mathbb{K}^{n}$ se traduisent par des systèmes d'équations linéaires, qui peuvent s'écrire sous la forme d'équation matricielle. L'existence de bases en dimension finie permet de généraliser ces constructions et nous retrouvons les trois points de vue :

![Figure](figures/matrices-dappli-1-p4-1.jpg)

- Matrices et familles de vecteurs

Représentation matricielle d'une famille de vecteurs

Méthode 19.1.— Comment construire la matrice d'une famille de vecteurs
Soit E une base de $E_{n}$ et $\mathcal{A} = (a_{1}, \ldots, a_{p})$ une famille de p vecteurs de $E_{n}$, pour déterminer la matrice $A = \mathbf{M}_{\mathcal{E}}(\mathcal{A})$, représentative de A dans la base E :

$\boxed{1}$ On décompose $a_{1}, \ldots, a_{p}$ dans la base E $\left\{\begin{aligned}a_{1}&=a_{1,1}\cdot e_{1}+\cdots+a_{n,1}\cdot e_{n}\\ &\vdots\\ a_{p}&=a_{1,p}\cdot e_{1}+\cdots+a_{n,p}\cdot e_{n}\end{aligned}\right.$

② On range les coordonnées de ces vecteurs en colonnes pour avoir la matrice

$$
A = \mathsf {M}_{\mathcal {E}} (a_{1}, \ldots , a_{p}) = \left( \begin{array}{cccc} a_{1, 1} & a_{1, 2} & \ldots & a_{1, p} \\ a_{2, 1} & a_{2, 2} & \ldots & a_{2, p} \\ \vdots & \vdots & & \vdots \\ a_{n, 1} & a_{n, 2} & \ldots & a_{n, p} \end{array} \right)
$$

Remarque : inversement, pour interpréter une matrice $A \in \mathcal{M}_{n,p}(\mathbb{K})$ comme matrice représentative d'une famille de vecteurs dans $E$, il peut être utile de retenir le schéma suivant :

$$
\mathsf {M}_{\mathcal {E}} (a_{1}, \ldots , a_{p}) = \left( \begin{array}{cccc} \swarrow^{a_{1}} & \swarrow^{a_{2}} & & \swarrow^{a_{p}} \\ a_{1, 1} & a_{1, 2} & \ldots & a_{1, p} \\ a_{2, 1} & a_{2, 2} & \ldots & a_{2, p} \\ \vdots & \vdots & & \vdots \\ a_{n, 1} & a_{n, 2} & \ldots & a_{n, p} \end{array} \right) / e_{1}
$$

Ainsi dans la première colonne, se trouvent rangées les coordonnées du vecteur $a_{1}$ dans la base $\mathcal{E} = (e_{1}, e_{2}, \ldots, e_{n})$ ; dans la deuxième colonne on trouve les coordonnées de $a_{2}$ dans la base $\mathcal{E}$, etc.

Soit $\mathcal{A} = (a_{1},\ldots ,a_{n})$ une famille de $n$ vecteurs d'un espace vectoriel $E$ de dimension $n$. Pour montrer que $\mathcal{A}$ est une base de $E$, on peut utiliser sa matrice représentative dans une base de $E$.

<!-- p. 5 -->
### Étude matricielle d'une famille de vecteurs

Méthode 19.2.— Comment démontrer qu'une famille est une base
Soit $\mathcal{A} = (a_1, \ldots, a_n)$ une famille de $n$ vecteurs d'un espace vectoriel $E$ de dimension $n$. Pour montrer que $\mathcal{A}$ est une base de $E$ :

## L12 p. 5, lignes 188-254
② On vérifie que $\mathrm{Rg}(M)=3$. Par conséquent M est inversible. D'après la caractérisation matricielle des bases (théorème 19.2), ceci prouve que A est une base de E.

Remarque : plus généralement, l'étude du système $AX = 0_{n,1}$ (ou $AX = Y$ ), avec $A \in \mathcal{M}_{n,p}(\mathbb{K})$ la matrice d'une famille $\mathcal{A}$ de $p$ vecteurs de $E_n$, permet de savoir si $\mathcal{A}$ est libre (ou génératrice).

### Matrices et applications linéaires

### Représentation matricielle d'une application linéaire

Étant donné deux $\mathbb{K}$ -espaces vectoriels $E_{p}$ et $F_{n}$ de bases respectives $\mathcal{E} = (e_1, \ldots, e_p)$ et $\mathcal{F} = (f_1, \ldots, f_n)$, on sait qu'une application linéaire $a \in \mathbb{K}(E_p, F_n)$ est entièrement déterminée par les images des vecteurs de la base $\mathcal{E}$. Ces $p$ vecteurs, $a(e_1), \ldots, a(e_p)$ appartenant à $F_{n}$ sont eux-mêmes entièrement déterminés par leurs coordonnées dans la base $\mathcal{F}$. La matrice représentative de $a$ est formée de ces coordonnées. Plus précisément :

Méthode 19.3.— Comment construire la matrice d'une application linéaire
Soit $a \in \mathcal{L}(E_p, F_n)$, $\mathcal{E}$ une base de $E_p$ et $\mathcal{F}$ une base de $F_n$. Pour déterminer la matrice $A = \mathsf{M}_{\mathcal{E}, \mathcal{F}}(a)$ représentative de $a$ connaissant les images des vecteurs de la base, dans ces bases

On décompose $a(e_1),\ldots ,a(e_p)$ dans $\mathcal{F}\left\{ \begin{array}{c}a(e_1) = a_{1,1}\cdot f_1 + a_{2,1}f_2 + \dots +a_{n,1}f_n\\ a(e_2) = a_{1,2}f_1 + a_{2,2}f_2 + \dots +a_{n,2}f_n\\ \vdots \qquad \vdots \qquad \vdots \qquad \vdots \\ a(e_p) = a_{1,p}f_1 + a_{2,p}f_2 + \dots +a_{n,p}f_n \end{array} \right.$

② On range les coordonnées de ces p vecteurs de F en colonnes

$$
A = \mathsf {M}_{\mathcal {F}} (a (e_{1}), \ldots , a (e_{p})) = \left( \begin{array}{cccc} a_{1, 1} & a_{1, 2} & \ldots & a_{1, p} \\ a_{2, 1} & a_{2, 2} & \ldots & a_{2, p} \\ \vdots & \vdots & & \vdots \\ a_{n, 1} & a_{n, 2} & \ldots & a_{n, p} \end{array} \right)
$$

<!-- p. 6 -->
En pratique : vous devez savoir construire la matrice représentative d'une application linéaire dans des bases $\mathcal{E}$ et $\mathcal{F}$.

Inversement, il est indispensable de savoir interpréter une matrice $A \in \mathcal{M}_{n,p}(\mathbb{K})$ comme matrice représentative d'une telle application. Retenez le schéma ci-contre.

$$
\mathsf {M}_{\mathcal {E}, \mathcal {F}} (f) = \left( \begin{array}{cccc} f (e_{1}) & f (e_{2}) & & f (e_{p}) \\ \swarrow & \swarrow & & \swarrow \\ a_{1, 1} & a_{1, 2} & \ldots & a_{1, p} \\ a_{2, 1} & a_{2, 2} & \ldots & a_{2, p} \\ \vdots & \vdots & & \vdots \\ a_{n, 1} & a_{n, 2} & \ldots & a_{n, p} \end{array} \right) / \begin{array}{c} f_{1} \\ / f_{2} \\ / f_{n} \end{array}
$$

Exemple : soit $E = \mathbb{R}_{2}[X]$ et $f$ l'application définie par $\forall P \in E$, $f(P) = (2X + 1)P + (1 - X^{2})P'$. On vérifie aisément que $f$ est un endomorphisme de $E$. Pour déterminer la matrice représentative de $f$ dans la base canonique $\mathcal{B} = (P_{0}, P_{1}, P_{2})$ de $\mathbb{R}_{2}[X]$, on calcule les images de ces vecteurs

$$
\begin{array}{r c l r c l} f (1) & = & 2 X + 1 & = & 1 \cdot P_{0} + 2 \cdot P_{1} + 0 \cdot P_{2} \\ f (X) & = & X^{2} + X + 1 & = & 1 \cdot P_{0} + 1 \cdot P_{1} + 1 \cdot P_{2} \\ f (X^{2}) & = & X^{2} + 2 X & = & 0 \cdot P_{0} + 2 \cdot P_{1} + 1 \cdot P_{2} \end{array}
$$

En rangeant en colonnes les coordonnées, il vient $\mathbf{M}_{\mathcal{B}}(f)=\left(\begin{array}{ccc}1 & 1 & 0 \\ 2 & 1 & 2 \\ 0 & 1 & 1\end{array}\right)$

Mise en œuvre : exercice 19.5.

Méthode 19.4.— Comment déterminer la matrice d'une composée

Soit $a: E \to F$, $b: F \to G$ des applications linéaires définies sur des $\mathbb{K}$-espaces vectoriels rapportés à des bases $\mathcal{E}, \mathcal{F}, \mathcal{G}$. On obtient directement la matrice représentative de $b \circ a$ à partir de celles de $a$ et $b$.

① Déterminer $A = \mathsf{M}_{\mathcal{E},\mathcal{F}}(a)$, $B = \mathsf{M}_{\mathcal{F},\mathcal{G}}(b)$.

② On a $\mathsf{M}_{\mathcal{E},\mathcal{G}}(b \circ a) = B \times A$.

Remarque : en particulier, si $a \in \mathcal{L}(E)$ est un endomorphisme de E, la matrice représentative dans une base E de E de $a^{n}: a \circ a \circ \cdots \circ a$ est la puissance n-ième A, matrice représentative de a dans la base E.

Exemple : on se place dans le plan vectoriel $\vec{\mathcal{P}}$ usuel, rapporté à une base orthonormée directe $\mathcal{B} = (\vec{i},\vec{j})$. Pour $\theta \in \mathbb{R}$, on note $Rot_{\theta}:\vec{\mathcal{P}}\to \vec{\mathcal{P}}$ la rotation d'angle $\theta$.

1 Déterminons la matrice $R_{\theta}$ représentative de $\text{Rot}_{\theta}$ dans la base $\mathcal{B}$. On a :

$$
R o t_{\theta} (\vec {i}) = \cos (\theta) \cdot \vec {i} + \sin (\theta) \cdot \vec {j} \quad R o t_{\theta} (\vec {i}) = -\sin (\theta) \cdot \vec {i} + \cos (\theta) \cdot \vec {j}
$$

On en déduit que $R_{\theta}=\left(\begin{array}{cc}\cos(\theta)&-\sin(\theta)\\\sin(\theta)&\cos(\theta)\end{array}\right)$.

② Déterminons la matrice représentative de la composée de deux rotations d'angles $\theta$ et $\varphi$. Pour cela effectuons le produit matriciel $R_{\theta} \times R_{\varphi}$. En utilisant les formules d'addition pour cos et sin, il vient :

$$
R_{\theta} \times R_{\varphi} = \left( \begin{array}{cc} \cos (\theta + \varphi) & -\sin (\theta + \varphi) \\ \sin (\theta + \varphi) & \cos (\theta + \varphi) \end{array} \right) = R_{\theta + \varphi}
$$

Ainsi, la composée de deux rotations vectorielles est une rotation vectorielle.

## L13 p. 1, lignes 19-222
<!-- p. 2 -->
Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, et $n$ et $p$ des entiers naturels non nuls. Sauf mention plus précise, les espaces vectoriels considérés sont de dimension finie.

### I Matrices et applications linéaires

### 1 Matrice d'un vecteur, d'une famille de vecteurs

Dans cette partie, et sauf mention plus précise, E désigne un $\mathbb{K}$ -espace vectoriel de dimension n.

Définition 1

Soit $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$. Si $x \in E$ s'écrit $x = \sum_{k=1}^{n} x_k e_k$, on appelle matrice de $x$ dans la base $\mathcal{B}$, et l'on note $\mathrm{Mat}_{\mathcal{B}}(x)$, la matrice colonne:

Exo 24.1

$$
\operatorname{Mat}_{\mathcal {B}} (x) = \left( \begin{array}{c} x_{1} \\ \vdots \\ x_{n} \end{array} \right) \in \mathcal {M}_{n, 1} (\mathbb {K}).
$$

Remarque La matrice $\operatorname{Mat}_{\mathcal{B}}(x)$ est donc la matrice colonne constituée des coordonnées de x dans la base B.

Ex. 1. Plaçons-nous dans $\mathbb{R}^2$. Les vecteurs $u_1 = (1,1)$ et $u_2 = (1,-1)$ étant non colinéaires, la famille $\mathcal{B} = (u_1,u_2)$ est libre. Puisqu'elle est de cardinal 2, c'est une base de $\mathbb{R}^2$. Notons $\mathcal{B}_0 = (e_1,e_2)$ la base canonique de $\mathbb{R}^2$. Le vecteur $x = (5,1)$ s'écrivant $x = 5e_1 + e_2$ et $x = 3u_1 + 2u_2$, on a :

$$
\operatorname{Mat}_{\mathcal {B}_{0}} (x) = \binom{5}{1} \qquad \text { et } \qquad \operatorname{Mat}_{\mathcal {B}} (x) = \binom{3}{2}.
$$

Remarque Comme on le voit sur l'exemple précédent, la matrice d'un vecteur dans une base n'est pas intrinsèque à ce vecteur, mais dépend de la base dans laquelle on se place.

<!-- p. 3 -->
Ex. 2. Plaçons-nous dans $\mathbb{K}^n$ muni de sa base canonique $\mathcal{B}_0 = (e_1, \ldots, e_n)$. Soit $x \in \mathbb{K}^n$ ; notons $X$ la matrice de $x$ dans la base $\mathcal{B}_0$. Si l'on écrit $x = (x_1, \ldots, x_n) \in \mathbb{K}^n$, alors on a $x = \sum_{k=1}^{n} x_k e_k$, et donc on a simplement $X = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix}$.

Convention Dans la pratique, on identifie $\mathcal{M}_{n,1}(\mathbb{I}\mathsf{K})$ et $I\mathsf{K}^{n}$ (ce qui explique l'écriture en colonne d'un élément de $I\mathsf{K}^{n}$ parfois utilisée). Cette identification sera en particulier utilisée lorsque l'on considérera l'application linéaire canoniquement associée à une matrice (page 847).

Proposition 1

Soit $\mathcal{B}$ une base de $E$. L'application :

$$
\begin{array}{cccc} \varphi : & E & \longrightarrow & \mathbb {K}^{n} \\ & x & \longmapsto & \operatorname{Mat}_{\mathcal {B}} (x) \end{array}
$$

est un isomorphisme.

.Démonstration page 860.

### Définition 2

Soit $\mathcal{B}$ une base de $E$ et $\mathcal{F} = (f_1, \ldots, f_p)$ une famille de vecteurs de $E$. On appelle matrice de $\mathcal{F}$ dans la base $\mathcal{B}$, et l'on note $\mathrm{Mat}_{\mathcal{B}}(\mathcal{F})$, la matrice de taille $(n, p)$ dont, pour tout $j \in [1, p]$, la $j$ -ème colonne vaut $\mathrm{Mat}_{\mathcal{B}}(f_j)$.

### 2 Matrice d'une application linéaire

Définition 3

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels, de dimensions respectives $p$ et $n$. Soit $\mathcal{B}_E = (e_1, \ldots, e_p)$ une base de $E$, et $\mathcal{B}_F$ une base de $F$. Étant donné $u \in \mathcal{L}(E, F)$, on appelle matrice de $u$ dans les bases $\mathcal{B}_E$ et $\mathcal{B}_F$, et l'on note $\mathrm{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)$, la matrice de la famille $(u(e_1), \ldots, u(e_p))$ dans la base $\mathcal{B}_F$.

### Remarques

Avec les notations de la définition précédente, la matrice $\mathrm{Mat}_{\mathcal{B}_E,\mathcal{B}_F}(u)$ :

- appartient à $\mathcal{M}_{n,p}(\mathbb{K})$ ;

- nous permet de lire, colonne par colonne, les coordonnées, dans la base $\mathcal{B}_F$ de l'espace d'arrivée, des images par $u$ des vecteurs de la base $\mathcal{B}_E$ de l'espace de départ. Si l'on note $(a_{i,j})_{1\leqslant i\leqslant n}$ cette matrice, alors on a :

$$
\begin{array}{l l} 1 \leqslant j \leqslant p \\ \forall j \in [ [ 1, p ] ] & u (e_{j}) = \sum_{i = 1}^{n} a_{i, j} f_{i}. \end{array}
$$

Ex. 3. Notons $\mathcal{B}_{2}$ et $\mathcal{B}_{3} = (e_{1}, e_{2}, e_{3})$ les bases canoniques de $\mathbb{K}^{2}$ et $\mathbb{K}^{3}$ respectivement.

Considérons l'application $u \in \mathcal{L}(\mathbb{K}^{3}, \mathbb{K}^{2})$ définie par $u : \left( \begin{array}{c} x_{1} \\ x_{2} \\ x_{3} \end{array} \right) \mapsto \left( \begin{array}{c} x_{1} + x_{2} + x_{3} \\ x_{1} + 2x_{2} + 3x_{3} \end{array} \right)$.

<!-- p. 4 -->
### Chapitre 24. Représentation matricielle

Alors, on a $u(e_1) = \left( \begin{array}{l} 1 \\ 1 \end{array} \right)$, $u(e_2) = \left( \begin{array}{l} 1 \\ 2 \end{array} \right)$ et $u(e_3) = \left( \begin{array}{l} 1 \\ 3 \end{array} \right)$, donc :

$$
\operatorname{Mat}_{\mathcal {B}_{3}, \mathcal {B}_{2}} (u) = \left( \begin{array}{ccc} 1 & 1 & 1 \\ 1 & 2 & 3 \end{array} \right).
$$

Ex. 4. Soit $a \in \mathbb{K}$. L'application linéaire :

$$
\begin{array}{cccc} u: & \mathbb {K}_{2} [ X ] & \longrightarrow & \mathbb {K}^{3} \\ & P & \longmapsto & \big (P (a), P^{\prime} (a), P^{\prime \prime} (a) \big) \end{array}
$$

vérifie $u(1) = (1, 0, 0)$, $u(X) = (a, 1, 0)$ et $u(X^{2}) = (a^{2}, 2a, 2)$. Par suite, la matrice de u dans

les bases canoniques de $\mathbb{K}_2[X]$ et $\mathbb{K}^3$ est $\left( \begin{array}{ccc}1 & a & a^2\\ 0 & 1 & 2a\\ 0 & 0 & 2 \end{array} \right)$.

Définition 4 (Matrice d'un endomorphisme dans une base)

Exo 24.2

Soit $\mathcal{B}$ une base de $E$. Étant donné $u \in \mathcal{L}(E)$, on appelle matrice de $u$ dans la base $\mathcal{B}$, et l'on note $\mathrm{Mat}_{\mathcal{B}}(u)$, la matrice de $u$ dans les bases $\mathcal{B}$ et $\mathcal{B}$ :

Exo 24.3

$$
\operatorname{Mat}_{\mathcal {B}} (u) = \operatorname{Mat}_{\mathcal {B}, \mathcal {B}} (u).
$$

### Remarques

- On a $\operatorname{Mat}_{\mathcal{B}}(u) \in \mathcal{M}_n(\mathbb{K})$ (où $n = \dim E$ ).

- Si l'on note $\mathcal{B} = (e_1, \ldots, e_n)$, alors $\mathrm{Mat}_{\mathcal{B}}(u)$ est la matrice dans la base $\mathcal{B}$ de la famille de vecteurs $(u(e_1), \ldots, u(e_n))$. Autrement dit, la $j$ -ème colonne de $\mathrm{Mat}_{\mathcal{B}}(u)$ est constituée des coordonnées dans la base $\mathcal{B}$ du vecteur $u(e_j)$.

Terminologie Pour signifier que $A = \text{Mat}_{\mathcal{B}}(u)$, on dit que A représente l'endomorphisme u dans la base B. On dit simplement que A représente u pour signifier qu'il existe une base B telle que $A = \text{Mat}_{\mathcal{B}}(u)$.

Ex. 5. Pour toute base $\mathcal{B}$ de $E$, on a $\operatorname{Mat}_{\mathcal{B}}(\operatorname{Id}_E) = I_n$ (où $n = \dim E$ ).

Ex. 6. Notons $\mathcal{B}_0 = (e_1, e_2)$ la base canonique de $\mathbb{K}^2$. Soit $u$ l'endomorphisme de $\mathbb{K}^2$ défini par $u: \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} \mapsto \begin{pmatrix} x_1 + x_2 \\ x_1 - x_2 \end{pmatrix}$. On a $u(e_1) = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ et $u(e_2) = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$, donc :

$$
\operatorname{Mat}_{\mathcal {B}_{0}} (u) = \left( \begin{array}{cc} 1 & 1 \\ 1 & -1 \end{array} \right).
$$

Ex. 7. Dans $\mathbb{R}^2$ muni de sa base canonique $\mathcal{B}_0 = (e_1, e_2)$, on appelle rotation d'angle $\theta$ l'endomorphisme $r_\theta$ défini par :

$$
r_{\theta} (e_{1}) = \cos (\theta) e_{1} + \sin (\theta) e_{2} \quad \text { et } \quad r_{\theta} (e_{2}) = -\sin (\theta) e_{1} + \cos (\theta) e_{2}.
$$

Autrement dit $r_{\theta}$ a pour matrice dans la base $B_{0}$ :

$$
\operatorname{Mat}_{\mathcal {B}_{0}} (r_{\theta}) = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right).
$$

<!-- p. 5 -->
Ex. 8. Notons $\mathcal{B}_{0} = (1, X, X^{2}, X^{3})$ la base canonique de $\mathbb{IK}_{3}[X]$. L'endomorphisme $D$ de $\mathbb{IK}_{3}[X]$ défini par $D: P \mapsto P'$ vérifie :

$$
D (1) = 0, \qquad D (X) = 1, \qquad D (X^{2}) = 2 X \qquad \text { et } \qquad D (X^{3}) = 3 X^{2},
$$

donc on a :

$$
\operatorname{Mat}_{\mathcal {B}_{0}} (D) = \left( \begin{array}{cccc} 0 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 3 \\ 0 & 0 & 0 & 0 \end{array} \right).
$$

Isomorphisme d'espaces vectoriels de $\mathcal{L}(E,F)$ dans $\mathcal{M}_{n,p}(\mathbb{IK})$

Proposition 2

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions respectives $p$ et $n$, et $\mathcal{B}_E$ et $\mathcal{B}_F$ des bases de $E$ et $F$ respectivement. Alors l'application :

$$
\begin{array}{r c l} \varphi : & \mathcal {L} (E, F) & \longrightarrow \\ & u & \longmapsto \end{array} \begin{array}{l} \mathcal {M}_{n, p} (\mathbb {K}) \\ \operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) \end{array}
$$

est un isomorphisme d'espaces vectoriels.

.Démonstration page 860.

Principe de démonstration. On prouve la linéarité, puis la bijectivité.

Conséquences En reprenant les notations du résultat précédent, alors :

- la surjectivité de $\varphi$ exprime le fait que, pour toute matrice $A \in \mathcal{M}_{n,p}(\mathbb{K})$, il existe une application linéaire $u \in \mathcal{L}(E,F)$ dont $A$ est la matrice dans les bases $\mathcal{B}_E$ et $\mathcal{B}_F$ ;

- l'injectivité de $\varphi$ assure que si $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(E, F)$ ont la même matrice dans les bases $\mathcal{B}_E$ et $\mathcal{B}_F$, alors $u = v$.

Corollaire 3

Si $E$ et $F$ sont deux $\mathbb{K}$ -espaces vectoriels de dimension finie, alors l'espace vectoriel $\mathcal{L}(E,F)$ est de dimension finie et l'on a :

$$
\dim \mathcal {L} (E, F) = \dim E \times \dim F.
$$

Démonstration. En notant $p = \dim E$ et $n = \dim F$, les espaces $\mathcal{L}(E, F)$ et $\mathcal{M}_{n,p}(\mathbb{K})$ étant isomorphes, et l'un étant de dimension finie, l'autre l'est aussi et ils ont même dimension. De plus on sait que $\dim \mathcal{M}_{n,p}(\mathbb{K}) = np = \dim E \times \dim F$.

Cas des endomorphismes Si B est une base de E, et en notant $n = \dim E$, on dispose de l'isomorphisme suivant :

$$
\begin{array}{cccc} \varphi : & \mathcal {L} (E) & \longrightarrow & \mathcal {M}_{n} (\mathbb {K}) \\ & u & \longmapsto & \operatorname{Mat}_{\mathcal {B}} (u) \end{array}
$$

et par conséquent $\dim \mathcal{L}(E) = \dim (E)^2$.

<!-- p. 6 -->
### Chapitre 24. Représentation matricielle

### Coordonnées de l'image d'un vecteur

### Proposition 4

## L13 p. 7, lignes 294-328
On montre alors que cette matrice est inversible (cf. exercice 19.12 de la page 695), ce qui prouve que F est une base.

### II Application linéaire canoniquement associée, rang

### 1 Définitions

On rappelle l'identification de $\mathcal{M}_{n,1}(\mathbb{K})$ à $\mathbb{K}^n$. Ainsi, on pourra écrire le produit matriciel $AX$ avec $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $X \in \mathbb{K}^p$.

Définition 5

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. On appelle application linéaire canoniquement associée à $A$ l'application linéaire de $\mathbb{K}^p$ dans $\mathbb{K}^n$ dont $A$ est la matrice dans leurs bases canoniques respectives.

### Remarques

- Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. Si $(E_1, \ldots, E_p)$ désigne la base canonique de $\mathbb{K}^p$, alors, pour $j \in [[1, p]]$, le produit matriciel $AE_j$ est la $j$ -ème colonne de $A$.

Par conséquent, l'application linéaire canoniquement associée à $A$ n'est rien d'autre que l'application linéaire :

$$
\begin{array}{ccc} \mathbb {K}^{p} & \longrightarrow & \mathbb {K}^{n} \\ X & \longmapsto & A X. \end{array}
$$

- Lorsque la matrice $A$ est carrée $(n=p)$, son application linéaire canoniquement associée est un endomorphisme de $\mathbb{K}^{n}$. On parle alors de l'endomorphisme canoniquement associé à $A$.

<!-- p. 8 -->
### Chapitre 24. Représentation matricielle

Ex. 10. En considérant son endomorphisme canoniquement associé, calculons les puissances

## L13 p. 19, lignes 931-1007
Une équation de Im A est donc $-2y_{1} + y_{2} + y_{3} = 0$.

<!-- p. 20 -->
## Démonstrations

Proposition 1 Notons $\mathcal{B} = (e_1, \ldots, e_n)$.

- Linéarité. Soit $(x,y,\lambda)\in E^{2}\times \mathbb{K}$. Écrivons $x = \sum_{k=1}^{n} x_{k}e_{k}$ et $y = \sum_{k=1}^{n} y_{k}e_{k}$. On a alors :

$$
\lambda x + y = \lambda \sum_{k = 1}^{n} x_{k} e_{k} + \sum_{k = 1}^{n} y_{k} e_{k} = \sum_{k = 1}^{n} (\lambda x_{k} + y_{k}) e_{k}.
$$

On en déduit que :

$$
\operatorname{Mat}_{\mathcal {B}} (\lambda x + y) = \left( \begin{array}{c} \lambda x_{1} + y_{1} \\ \vdots \\ \lambda x_{n} + y_{n} \end{array} \right) = \lambda \left( \begin{array}{c} x_{1} \\ \vdots \\ x_{n} \end{array} \right) + \left( \begin{array}{c} y_{1} \\ \vdots \\ y_{n} \end{array} \right) = \lambda \operatorname{Mat}_{\mathcal {B}} (x) + \operatorname{Mat}_{\mathcal {B}} (y),
$$

autrement dit $\varphi(\lambda x + y) = \lambda\varphi(x) + \varphi(y)$, d'où la linéarité de $\varphi$.

- Bijectivité. Comme $\mathcal{B}$ est une base, l'application $(x_1, \ldots, x_n) \mapsto \sum_{k=1}^{n} x_k e_k$ est une bijection de $\mathbb{K}^n$ sur $E$. L'application $\varphi$, qui est sa réciproque, est donc également bijective.

Proposition 2 Notons $\mathcal{B}_E = (e_1, \ldots, e_p)$ et $\mathcal{B}_F = (f_1, \ldots, f_n)$.

Linéarité. Étant donné $(u,v)\in\mathcal{L}(E,F)^{2}$ ainsi que $\lambda\in IK$, posons :

$$
A = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) = (a_{i, j})_{(i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ]}
$$

$$
B = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (v) = (b_{i, j})_{(i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ]}
$$

$$
C = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (\lambda u + v) = (c_{i, j})_{(i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ]}.
$$

Il s'agit de montrer que $\lambda A + B = C$. Soit $j \in [1, p]$. On a d'une part :

$$
(\lambda u + v) (e_{j}) = \sum_{i = 1}^{n} c_{i, j} f_{i},
$$

et d'autre part :

$$
\begin{array}{c} (\lambda u + v) (e_{j}) = \lambda u (e_{j}) + v (e_{j}) = \lambda \sum_{i = 1}^{n} a_{i, j} f_{i} + \sum_{i = 1}^{n} b_{i, j} f_{i} \\ = \sum_{i = 1}^{n} (\lambda a_{i, j} + b_{i, j}) f_{i}. \end{array}
$$

Par unicité de la décomposition dans une base, on en déduit :

$$
\forall (i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ] c_{i, j} = \lambda a_{i, j} + b_{i, j}.
$$

Il en résulte que $\lambda A + B = C$, ce qui prouve que $\varphi$ est une application linéaire.

Bijectivité. Soit $A = (a_{i,j})_{(i,j) \in [[1,n]] \times [[1,p]]} \in \mathcal{M}_{n,p}(\mathbb{K})$. Une application linéaire étant entièrement déterminée par son comportement sur une base, il existe une unique application linéaire $u \in \mathcal{L}(E,F)$ vérifiant :

$$
\forall j \in [ [ 1, p ] ] u (e_{j}) = \sum_{i = 1}^{n} a_{i, j} f_{i},
$$

autrement dit, il existe un unique antécédent $u$ de $A$ par $\varphi$. D'où la bijectivité de $\varphi$.

<!-- p. 21 -->
Proposition 4 Notons $p = \dim E$, $n = \dim F$, $\mathcal{B}_E = (e_1, \ldots, e_p)$ et $\mathcal{B}_F = (f_1, \ldots, f_n)$. Notons également $A = (a_{i,j})_{(i,j) \in [1,n] \times [1,p]}$, $X = (x_i)_{1 \leqslant i \leqslant p}$ et $Y = (y_i)_{1 \leqslant i \leqslant n}$. On a:

$$
\begin{array}{r l r} & & {u (x) = u \left(\sum_{j = 1}^{p} x_{j} e_{j}\right) = \sum_{j = 1}^{p} x_{j} u (e_{j}) = \sum_{j = 1}^{p} x_{j} \left(\sum_{i = 1}^{n} a_{i, j} f_{i}\right)} \\ & & {\qquad = \sum_{j = 1}^{p} \sum_{i = 1}^{n} x_{j} a_{i, j} f_{i} = \sum_{i = 1}^{n} \left(\sum_{j = 1}^{p} x_{j} a_{i, j}\right) f_{i}.} \end{array}
$$

## L14 p. 12, lignes 313-441
- Une application linéaire injective $f: \mathbb{R}^5 \to \mathbb{R}^8$.

- Une application linéaire surjective $f: \mathbb{R}^4 \to \mathbb{R}^4$.

- Une application linéaire injective $f: \mathbb{R}^{6} \to \mathbb{R}^{6}$.

### 3. Matrice d'une application linéaire

Nous allons voir qu'il existe un lien étroit entre les matrices et les applications linéaires. À une matrice on associe naturellement une application linéaire. Et réciproquement, étant donné une application linéaire, et des bases pour les espaces vectoriels de départ et d'arrivée, on associe une matrice.

Dans cette section, tous les espaces vectoriels sont de dimension finie.

### 3.1. Matrice associée à une application linéaire

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie. Soient $p$ la dimension de $E$ et $\mathcal{B} = (e_1, \ldots, e_p)$ une base de $E$. Soient $n$ la dimension de $F$ et $\mathcal{B}' = (f_1, \ldots, f_n)$ une base de $F$. Soit enfin $f: E \to F$ une application linéaire.

Les propriétés des applications linéaires entre deux espaces de dimension finie permettent d'affirmer que :

- l'application linéaire $f$ est déterminée de façon unique par l'image d'une base de $E$, donc par les vecteurs $f(e_1), f(e_2), \ldots, f(e_p)$.

- Pour $j \in \{1, \ldots, p\}$, $f(e_j)$ est un vecteur de $F$ et s'écrit de manière unique comme combinaison linéaire des vecteurs de la base $\mathcal{B}' = (f_1, f_2, \ldots, f_n)$ de $F$.

Il existe donc n scalaires uniques $a_{1,j}, a_{2,j}, \ldots, a_{n,j}$ (parfois aussi notés $a_{1j}, a_{2j}, \ldots, a_{nj}$ ) tels que

$$
f (e_{j}) = a_{1, j} f_{1} + a_{2, j} f_{2} + \dots + a_{n, j} f_{n} = \left( \begin{array}{c} a_{1, j} \\ a_{2, j} \\ \vdots \\ a_{n, j} \end{array} \right)_{\mathcal {B}^{\prime}}.
$$

<!-- p. 13 -->
Ainsi, l'application linéaire $f$ est entièrement déterminée par les coefficients $(a_{i,j})_{(i,j)\in\{1,\ldots,n\}\times\{1,\ldots,p\}}$. Il est donc naturel d'introduire la définition suivante :

### Définition 4.

La matrice de l'application linéaire $f$ par rapport aux bases $\mathcal{B}$ et $\mathcal{B}'$ est la matrice $(a_{i,j})\in M_{n,p}(\mathbb{K})$ dont la $j$ -ème colonne est constituée par les coordonnées du vecteur $f(e_j)$ dans la base $\mathcal{B}'=(f_1,f_2,\ldots,f_n)$ :

$$
\begin{array}{cccccc} & f (e_{1}) & \ldots & f (e_{j}) & \ldots & f (e_{p}) \\ f_{1} & a_{11} & & a_{1 j} & \ldots & a_{1 p} \\ f_{2} & a_{21} & & a_{2 j} & \ldots & a_{2 p} \\ \vdots & \vdots & \vdots & \vdots & & \vdots \\ f_{n} & a_{n 1} & & a_{n j} & \ldots & a_{n p} \end{array}
$$

En termes plus simples : c'est la matrice dont les vecteurs colonnes sont l'image par f des vecteurs de la base de départ B, exprimée dans la base d'arrivée $B'$. On note cette matrice $\text{Mat}_{\mathcal{B},\mathcal{B}'}(f)$.

### Remarque.

- La taille de la matrice $\operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$ dépend uniquement de la dimension de $E$ et de celle de $F$.

- Par contre, les coefficients de la matrice dépendent du choix de la base $\mathcal{B}$ de $E$ et de la base $\mathcal{B}'$ de $F$.

### Exemple 12.

Soit f l'application linéaire de $R^{3}$ dans $R^{2}$ définie par

$$
\begin{array}{r c l} f & : & \mathbb {R}^{3} \quad \longrightarrow \quad \mathbb {R}^{2} \\ (x_{1}, x_{2}, x_{3}) & \longmapsto & (x_{1} + x_{2} - x_{3}, x_{1} - 2 x_{2} + 3 x_{3}) \end{array}
$$

Il est utile d'identifier vecteurs lignes et vecteurs colonnes; ainsi $f$ peut être vue comme l'application $f: \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix} \mapsto \begin{pmatrix} x_1 + x_2 - x_3 \\ x_1 - 2x_2 + 3x_3 \end{pmatrix}$.

Soient $\mathcal{B} = (e_1, e_2, e_3)$ la base canonique de $\mathbb{R}^3$ et $\mathcal{B}' = (f_1, f_2)$ la base canonique de $\mathbb{R}^2$. C'est-à-dire :

$$
e_{1} = \left( \begin{array}{c} 1 \\ 0 \\ 0 \end{array} \right) \quad e_{2} = \left( \begin{array}{c} 0 \\ 1 \\ 0 \end{array} \right) \quad e_{3} = \left( \begin{array}{c} 0 \\ 0 \\ 1 \end{array} \right) \qquad f_{1} = \binom{1}{0} \quad f_{2} = \binom{0}{1}
$$

1. Quelle est la matrice de $f$ dans les bases $\mathcal{B}$ et $\mathcal{B}'$ ?

- On a $f(e_1) = f(1,0,0) = (1,1) = f_1 + f_2$. La première colonne de la matrice $\operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$ est donc $\binom{1}{1}$.

- De même $f(e_2) = f(0,1,0) = (1,-2) = f_1 - 2f_2$. La deuxième colonne de la matrice $\operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$ est donc $\left(\frac{1}{-2}\right)$.

- Enfin $f(e_3) = f(0,0,1) = (-1,3) = -f_1 + 3f_2$. La troisième colonne de la matrice $\operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$ est donc $\binom{-1}{3}$.

Ainsi :

$$
\operatorname{Mat}_{\mathcal {B}, \mathcal {B}^{\prime}} (f) = \left( \begin{array}{ccc} 1 & 1 & -1 \\ 1 & -2 & 3 \end{array} \right)
$$

2. On va maintenant changer la base de l'espace de départ et celle de l'espace d'arrivée. Soient les vecteurs

$$
\epsilon_{1} = \left( \begin{array}{c} 1 \\ 1 \\ 0 \end{array} \right) \quad \epsilon_{2} = \left( \begin{array}{c} 1 \\ 0 \\ 1 \end{array} \right) \quad \epsilon_{3} = \left( \begin{array}{c} 0 \\ 1 \\ 1 \end{array} \right) \qquad \phi_{1} = \binom{1}{0} \quad \phi_{2} = \binom{1}{1}
$$

On montre facilement que $\mathcal{B}_0 = (\epsilon_1, \epsilon_2, \epsilon_3)$ est une base de $\mathbb{R}^3$ et $\mathcal{B}_0' = (\phi_1, \phi_2)$ est une base de $\mathbb{R}^2$. Quelle est la matrice de $f$ dans les bases $\mathcal{B}_0$ et $\mathcal{B}_0'$ ?

$$
f (\epsilon_{1}) = f (1, 1, 0) = (2,-1) = 3 \phi_{1} - \phi_{2}, f (\epsilon_{2}) = f (1, 0, 1) = (0, 4) = -4 \phi_{1} + 4 \phi_{2}, f (\epsilon_{3}) = f (0, 1, 1) =
$$

$(0,1) = -\phi_{1} + \phi_{2},\mathrm{donc}$

$$
\operatorname{Mat}_{\mathcal {B}_{0}, \mathcal {B}_{0}^{\prime}} (f) = \left( \begin{array}{ccc} 3 & -4 & -1 \\ -1 & 4 & 1 \end{array} \right).
$$

<!-- p. 14 -->
Cet exemple illustre bien le fait que la matrice dépend du choix des bases.

### 3.2. Opérations sur les applications linéaires et les matrices

### Proposition 8.

Soient $f, g: E \to F$ deux applications linéaires et soient $\mathcal{B}$ une base de $E$ et $\mathcal{B}'$ une base de $F$. Alors :

- $\operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f + g) = \operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f) + \operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(g)$

- $\operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(\lambda f) = \lambda \operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$

Autrement dit, si on note :

$$
A = \operatorname{Mat}_{\mathscr {B}, \mathscr {B}^{\prime}} (f) \quad B = \operatorname{Mat}_{\mathscr {B}, \mathscr {B}^{\prime}} (g) \quad C = \operatorname{Mat}_{\mathscr {B}, \mathscr {B}^{\prime}} (f + g) \quad D = \operatorname{Mat}_{\mathscr {B}, \mathscr {B}^{\prime}} (\lambda f)
$$

Alors :

$$
C = A + B \quad D = \lambda A
$$

Autrement dit : la matrice associée à la somme de deux applications linéaires est la somme des matrices (à condition de considérer la même base sur l'espace de départ pour les deux applications et la même base sur l'espace d'arrivée). Idem avec le produit par un scalaire.

Le plus important sera la composition des applications linéaires.

### Proposition 9.

Soient $f: E \to F$ et $g: F \to G$ deux applications linéaires et soient $\mathcal{B}$ une base de $E$, $\mathcal{B}'$ une base de $F$ et $\mathcal{B}''$ une base de $G$. Alors :

$$

## L14 p. 15, lignes 527-563
$$
\mathrm{Mat}_{\mathcal {B}, \mathcal {B}^{\prime \prime}} (g \circ f) = C = B \times A = \left( \begin{array}{ccc} 2 & -1 & 0 \\ 3 & 1 & 2 \end{array} \right) \times \left( \begin{array}{cc} 1 & 0 \\ 1 & 1 \\ 0 & 2 \end{array} \right) = \left( \begin{array}{cc} 1 & -1 \\ 4 & 5 \end{array} \right)
$$

Cet exemple met bien en évidence le gain, en termes de quantité de calculs, réalisé en passant par l'intermédiaire des matrices.

<!-- p. 16 -->
### 3.3. Matrice d'un endomorphisme

Dans cette section, on étudie le cas où l'espace de départ et l'espace d'arrivée sont identiques : $f:E\to E$ est un endomorphisme. Si $\dim E=n$, alors chaque matrice associée à $f$ est une matrice carrée de taille $n\times n$. Deux situations :

- Si on choisit la même base $\mathcal{B}$ au départ et à l'arrivée, alors on note simplement $\mathrm{Mat}_{\mathcal{B}}(f)$ la matrice associée à $f$.

- Mais on peut aussi choisir deux bases distinctes pour le même espace vectoriel $E$ ; on note alors comme précédemment $\operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$.

### Exemple 14.

- Cas de l'identité : id : $E \to E$ est définie par $\text{id}(x) = x$. Alors quelle que soit la base $\mathcal{B}$ de $E$, la matrice associée est la matrice identité : $\text{Mat}_{\mathcal{B}}(\text{id}) = I_n$. (Attention ! Ce n'est plus vrai si la base d'arrivée est différente de la base de départ.)

- Cas d'une homothétie $h_{\lambda}: E \to E$, $h_{\lambda}(x) = \lambda \cdot x$ (où $\lambda \in \mathbb{K}$ est le rapport de l'homothétie): $\text{Mat}_{\mathscr{B}}(h_{\lambda}) = \lambda I_n$.

- Cas d'une symétrie centrale $s: E \to E$, $s(x) = -x: \mathrm{Mat}_{\mathcal{B}}(s) = -I_n$.

- Cas de $r_{\theta} : \mathbb{R}^2 \longrightarrow \mathbb{R}^2$ la rotation d'angle $\theta$, centrée à l'origine, dans l'espace vectoriel $\mathbb{R}^2$ muni de la base canonique $\mathcal{B}$. Alors $r_{\theta}(x, y) = (x \cos \theta - y \sin \theta, x \sin \theta + y \cos \theta)$. On a

$$
\operatorname{Mat}_{\mathscr {B}} (r_{\theta}) = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right).
$$

Dans le cas particulier de la puissance d'un endomorphisme de E, nous obtenons :

### Corollaire 1.

Soient $E$ un espace vectoriel de dimension finie et $\mathcal{B}$ une base de $E$. Soit $f:E\to E$ une application linéaire. Alors, quel que soit $p\in\mathbb{N}$ :

$$

## L14 p. 18, lignes 667-691
(c) $f_{3}$ la rotation d'axe (Oz) d'angle $-\frac{\pi}{2}$,

(d) $f_{4}$ la projection orthogonale sur le plan (Oyz).

### 4. Changement de bases

### 4.1. Application linéaire, matrice, vecteur

Soit $E$ un espace vectoriel de dimension finie et soit $\mathcal{B} = (e_1, e_2, \ldots, e_p)$ une base de $E$. Pour chaque $x \in E$, il existe un $p$ -uplet unique d'éléments de $\mathbb{K}(x_1, x_2, \ldots, x_p)$ tel que

$$
x = x_{1} e_{1} + x_{2} e_{2} + \dots + x_{p} e_{p}.
$$

La matrice des coordonnées de $x$ est un vecteur colonne, noté $\operatorname{Mat}_{\mathcal{B}}(x)$ ou encore $\left( \begin{array}{c}x_{1}\\ x_{2}\\ \vdots \\ x_{p} \end{array} \right)_{\mathcal{B}}$.

Dans $\mathbb{R}^p$, si $\mathcal{B}$ est la base canonique, alors on note simplement $\left( \begin{array}{c}x_1\\ x_2\\ \vdots \\ x_p \end{array} \right)$ en omettant de mentionner la base.

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie et $f:E\to F$ une application linéaire. Le but de ce paragraphe est de traduire l'égalité vectorielle $y=f(x)$ par une égalité matricielle. Soient $\mathcal{B}$ une base de $E$ et $\mathcal{B}'$ une base de $F$.

Proposition 10.

- Soit $A = \operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$.

- Pour $x \in E$, notons $X = \mathrm{Mat}_{\mathcal{B}}(x) = \begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_p \end{pmatrix}_{\mathcal{B}}$.

## L15 p. 1, lignes 1-54
<!-- p. 1 -->
## REPRÉSENTATION MATRICIELLE DES APPLICATIONS LINÉAIRES

Dans ce chapitre, $\mathbb{K}$ est un corps quelconque, mais en pratique, nous travaillerons essentiellement avec les corps $\mathbb{R}$ et $\mathbb{C}$. Les lettres $n,p,q\ldots$ désignent des entiers naturels non nuls.

### 1 MATRICE D'UNE APPLICATION LINÉAIRE DANS DES BASES

Définition (Matrice d'une application linéaire dans des bases finies) ; au-dessus des colonnes de la matrice : $u(e_1)$, $u(e_j)$, $u(e_p)$

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions respectives $p$ et $n$, $\mathcal{B} = (e_1, \ldots, e_p)$ une base de $E$, $\mathcal{C} = (f_1, \ldots, f_n)$ une base de $F$ et $u \in \mathcal{L}(E, F)$. On appelle matrice de $u$ dans $\mathcal{B}$ et $\mathcal{C}$ et on note $\mathrm{Mat}_{\mathcal{B}, \mathcal{C}}(u)$ la matrice de la famille $u(\mathcal{B}) = (u(e_1), \ldots, u(e_p))$ dans la base $\mathcal{C}$.

Si $E = F$ et $\mathcal{B} = \mathcal{C}$, la matrice $\mathrm{Mat}_{\mathcal{B}, \mathcal{B}}(u)$ est simplement notée $\mathrm{Mat}_{\mathcal{B}}(u)$.

$$
u (e_{1})
$$

$$
u (e_{j})
$$

$$
\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(u) = \operatorname{Mat}_{\mathcal{C}}\big(u(\mathcal{B})\big) = \\ \left( \begin{array}{ccccc}a_{11} & \dots & \framebox {a_{1j}} & \dots & a_{1p}\\ \vdots & & \framebox{\vdots} & & \vdots \\ a_{i1} & \dots & \framebox{a_{ij}} & \dots & a_{ip}\\ \vdots & & \framebox{\vdots} & & \vdots \\ a_{n1} & \dots & \framebox{a_{nj}} & \dots & a_{np} \end{array} \right)\xleftarrow{} f_{1}\\ \xleftarrow{} f_{i}\\ \xleftarrow{} f_{n}\\ \text{Coordonnées de $u(e_{j})$ dans $\mathcal{C}$}\\ \text{écrites en colonne}
$$

On connaît tout d'une application linéaire quand on connaît l'image d'une base, donc quand on connaît sa matrice dans deux bases données. Un exercice peut ainsi commencer ainsi : « On note f l'endomorphisme de $R_{2}[X]$ de matrice dans la base canonique. » Il faut ici comprendre que $f(1)=3X+1$, $f(X)=4X^{2}+X$ et $f(X^{2})=5X^{2}+4X+2$.

Exemple Pour tout K-espace vectoriel E de dimension finie n et pour toute base B de E : $\operatorname{Mat}_{\mathcal{B}}(\operatorname{Id}_{E}) = I_{n}$.

Example En notant $T$ l'endomorphisme $P \longmapsto XP' + P(1)$ de $\mathbb{R}_2[X]$ : $\operatorname{Mat}_{(1,X,X^2)}(T) = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}$ car $T(1) = 1$, $T(X) = X + 1$ et $T(X^2) = 2X^2 + 1$.

Théorème (Matrice dans les bases canoniques de l'application linéaire canoniquement associée à une matrice) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. Si on note $\widehat{A}$ l'application linéaire canoniquement associée à $A$ et $\mathcal{B}_p$ et $\mathcal{B}_n$ les bases canoniques respectives de $\mathbb{K}^p$ et $\mathbb{K}^n$, alors $A = \operatorname{Mat}_{\mathcal{B}_p, \mathcal{B}_n}(\widehat{A})$.

Démonstration Réfléchissez, il suffit d'appliquer scrupuleusement la définition.

Exemple On note $\varphi$ l'application linéaire canoniquement associée à la matrice $\begin{pmatrix} 1 & 0 \\ 1 & 1 \\ -1 & 1 \end{pmatrix}$, $\mathcal{B}_2'$ la famille $(0,1),(1,0))$ et $\mathcal{B}_3'$ la famille $((1,1,1),(1,1,0),(1,0,0))$. Ces familles $\mathcal{B}_2'$ et $\mathcal{B}_3'$ sont alors respectivement des bases de $\mathbb{R}^2$ et $\mathbb{R}^3$, et $\mathrm{Mat}_{\mathcal{B}_2',\mathcal{B}_3'}(\varphi) = \begin{pmatrix} 1 & -1 \\ 0 & 2 \\ -1 & 0 \end{pmatrix}$. En résumé, si on change les bases, on change la matrice!

Démonstration

- La famille $\mathcal{B}_{2}^{\prime}$ est une base de $\mathbb{R}^{2}$ car sa matrice $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ dans la base canonique est inversible — d'inverse elle-même. On procède de la même manière avec $\mathcal{B}_{3}^{\prime}$, de matrice $\begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}$ inversible car triangulaire à coefficients diagonaux non nuls après échange des première et troisième colonne.

- Ensuite: $\varphi(0,1) = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ -1 & 1 \end{pmatrix} \begin{pmatrix} 0 \\ 1 \end{pmatrix} = (0,1,1) = (1,1,1) - (1,0,0)$.

De même : $\varphi(1,0) = (1,1,-1) = -(1,1,1)+2(1,1,0)$. Les coordonnées de $\varphi(0,1)$ dans $\mathcal{B}_{3}^{\prime}$ sont donc $(1,0,-1)$ et celles de $\varphi(1,0)$ sont $(-1,2,0)$. C'est le résultat voulu.

<!-- p. 2 -->
Théorème (Rang d'une application linéaire, rang d'une matrice associée) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions finies non nulles, $\mathcal{B}$ une base de $E$, $\mathcal{C}$ une base de $F$ et $u \in \mathcal{L}(E,F)$. Alors $\mathrm{rg}(u) = \mathrm{rg}(\mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u))$.

Tout rang d'application linéaire peut donc être calculé comme le rang d'une matrice grâce à l'algorithme du pivot.

Démonstration D'après le théorème analogue pour les familles de vecteurs :

## L15 p. 2, lignes 97-132
donc de nouveau, $\operatorname{Ker} f = \operatorname{Vect}(X^2 - 2X)$.

✗ Attention ! Deux remarques sur cet exemple.

- Les coordonnées de $aX^{2} + bX + c$ dans la base canonique de $\mathbb{R}_{2}[X]$ sont $(c, b, a)$ dans cet ordre et non pas $(a, b, c)$.

- On raisonne matriciellement sur un squelette numérique, mais il ne faut pas oublier à la fin de réincarner le résultat dans le monde vectoriel $\mathbb{R}_2[X]$. La réponse $\operatorname{Ker} f = \operatorname{Vect}\big((0, -2, 1)\big)$ n'est pas correcte.

### Théorème (Un dictionnaire entre les points de vue vectoriel et matriciel sur les applications linéaires)

(i) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions finies respectives $p$ et $n$, $\mathcal{B}$ une base de $E$ et $\mathcal{C}$ une base de $F$. L'application $u \longmapsto \operatorname{Mat}_{\mathcal{B}, \mathcal{C}}(u)$ est un isomorphisme de $\mathcal{L}(E, F)$ sur $\mathcal{M}_{n,p}(\mathbb{K})$.

(ii) Soient $E, F, G$ trois $\mathbb{K}$ -espaces vectoriels de dimensions finies non nulles de bases respectives $\mathcal{B}, \mathcal{C}, \mathcal{D}$ et $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$. Alors $\operatorname{Mat}_{\mathcal{B}, \mathcal{D}}(v \circ u) = \operatorname{Mat}_{\mathcal{C}, \mathcal{D}}(v) \times \operatorname{Mat}_{\mathcal{B}, \mathcal{C}}(u)$.

En particulier, l'application $u \longmapsto \operatorname{Mat}_{\mathcal{B}}(u)$ est un isomorphisme d'anneaux de $\mathcal{L}(E)$ sur $\mathcal{M}_n(\mathbb{K})$ si on pose $n = \dim E$.

(iii) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de MÊMES DIMENSIONS finies non nulles, $\mathcal{B}$ une base de $E$, $\mathcal{C}$ une base de $F$ et $u \in \mathcal{L}(E, F)$. Alors $u$ est un isomorphisme de $E$ sur $F$ si et seulement si $\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(u)$ est inversible.

Dans ce cas : $\operatorname{Mat}_{\mathcal{C},\mathcal{B}}(u^{-1})=\left(\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(u)\right)^{-1}$

<!-- p. 3 -->
En dépit de son apparence abstraite, l'assertion (i) énonce deux faits simples :

— une propriété de linéarité : $\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(\lambda u + \mu\nu) = \lambda \operatorname{Mat}_{\mathcal{B},\mathcal{C}}(u) + \mu \operatorname{Mat}_{\mathcal{B},\mathcal{C}}(\nu)$ avec des notations évidentes,

— une propriété de bijectivité déjà mentionnée informellement — on connaît entièrement $f$ quand on connaît $\text{Mat}_{\mathcal{B},\mathcal{C}}(u)$.

Elle relie en passant deux résultats bien connus : $\dim \mathcal{M}_{n,p}(\mathbb{K}) = np$ et $\dim \mathcal{L}(E,F) = \dim E\times \dim F$.

L'assertion (ii) montre que le produit est aux matrices ce que la composition est aux applications linéaires. Nous connais- sions déjà ce résultat dans le cas particulier des applications linéaires canoniquement associées à des matrices.

Démonstration Je vous laisse démontrer seuls l'assertion (i).

(ii) Introduisons les vecteurs de $\mathcal{B}$ : $\mathcal{B} = (e_1, \ldots, e_n)$. Pour tout $j \in [[1, n]]$ :

![Figure](figures/matrices-dappli-4-p3-1.jpg)

## L16 p. 1, lignes 16-205
<!-- p. 2 -->
Dans tout le chapitre, $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, et $n$ et $p$ des entiers naturels non nuls. Sauf mention plus précise, les espaces vectoriels considérés sont de dimension finie.

### I Matrices et applications linéaires

### 1 Matrice d'un vecteur, d'une famille de vecteurs

Dans cette partie, et sauf mention plus précise, E désigne un $\mathbb{K}$ -espace vectoriel de dimension $n \in N^{*}$.

Définition 1

Soit $\mathcal{B} = (e_1, \ldots, e_n)$ une base de $E$. Si $x \in E$ s'écrit $x = \sum_{k=1}^{n} x_k e_k$, on appelle matrice de $x$ dans la base $\mathcal{B}$, et l'on note $\mathrm{Mat}_{\mathcal{B}}(x)$, la matrice colonne:

Exo 25.1

$$
\operatorname{Mat}_{\mathcal {B}} (x) = \left( \begin{array}{c} x_{1} \\ \vdots \\ x_{n} \end{array} \right) \in \mathcal {M}_{n, 1} (\mathbb {K}).
$$

Remarque La matrice $\operatorname{Mat}_{\mathcal{B}}(x)$ est donc la matrice colonne constituée des coordonnées de x dans la base B.

Ex. 1. Plaçons-nous dans $\mathbb{R}^2$. Les vecteurs $u_1 = (1,1)$ et $u_2 = (1,-1)$ étant non colinéaires, la famille $\mathcal{B} = (u_1,u_2)$ est libre, donc est une base de $\mathbb{R}^2$. Notons $\mathcal{B}_0 = (e_1,e_2)$ la base canonique de $\mathbb{R}^2$. Le vecteur $x = (5,1)$ s'écrivant $x = 5e_{1} + e_{2}$ et $x = 3u_{1} + 2u_{2}$, on a :

$$
\operatorname{Mat}_{\mathcal {B}_{0}} (x) = \binom{5}{1} \qquad \text { et } \qquad \operatorname{Mat}_{\mathcal {B}} (x) = \binom{3}{2}.
$$

Remarque Comme on le voit sur l'exemple précédent, la matrice d'un vecteur dans une base n'est pas intrinsèque à ce vecteur, mais dépend de la base dans laquelle on se place.

<!-- p. 3 -->
Ex. 2. Plaçons-nous dans $\mathbb{K}^n$ muni de sa base canonique $\mathcal{B}_0 = (e_1, \ldots, e_n)$. Soit $x \in \mathbb{K}^n$ ; notons $X$ la matrice de $x$ dans la base $\mathcal{B}_0$. Si l'on écrit $x = (x_1, \ldots, x_n) \in \mathbb{K}^n$, alors on a $x = \sum_{k=1}^{n} x_k e_k$, et donc on a simplement $X = \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix}$.

Convention Dans la pratique, on identifie $\mathcal{M}_{n,1}(\mathbb{I}\mathsf{K})$ et $I\mathsf{K}^{n}$ (ce qui explique l'écriture en colonne d'un élément de $I\mathsf{K}^{n}$ parfois utilisée). Cette identification sera en particulier utilisée lorsque l'on considérera l'application linéaire canoniquement associée à une matrice (page 949).

Définition 2

Soit $\mathcal{B}$ une base de $E$ et $\mathcal{F} = (f_1, \ldots, f_p)$ une famille de vecteurs de $E$. On appelle matrice de $\mathcal{F}$ dans la base $\mathcal{B}$, et l'on note $\mathrm{Mat}_{\mathcal{B}}(\mathcal{F})$, la matrice de taille $(n, p)$ dont, pour tout $j \in [1, p]$, la $j$ -ème colonne vaut $\mathrm{Mat}_{\mathcal{B}}(f_j)$.

### 2 Matrice d'une application linéaire

Définition 3

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels, de dimensions $p$ et $n$ respectivement. Soit $\mathcal{B}_E = (e_1, \ldots, e_p)$ une base de $E$, et $\mathcal{B}_F$ une base de $F$. Étant donné $u \in \mathcal{L}(E, F)$, on appelle matrice de $u$ dans les bases $\mathcal{B}_E$ et $\mathcal{B}_F$, et l'on note $\mathrm{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)$, la matrice de la famille $(u(e_1), \ldots, u(e_p))$ dans la base $\mathcal{B}_F$.

### Remarques

Avec les notations de la définition précédente, la matrice $\mathrm{Mat}_{\mathcal{B}_E,\mathcal{B}_F}(u)$ :

- appartient à $\mathcal{M}_{n,p}(\mathbb{K})$ ;

- nous permet de lire, colonne par colonne, les coordonnées, dans la base $\mathcal{B}_F$ de l'espace d'arrivée, des images par $u$ des vecteurs de la base $\mathcal{B}_E$ de l'espace de départ. Si l'on note $(a_{i,j})_{1\leqslant i\leqslant n}$ cette matrice, alors on a :

$$
\begin{array}{l l} 1 \leqslant j \leqslant p \\ \forall j \in [ [ 1, p ] ] & u (e_{j}) = \sum_{i = 1}^{n} a_{i, j} f_{i}. \end{array}
$$

Ex. 3. Notons $\mathcal{B}_2$ et $\mathcal{B}_3 = (e_1, e_2, e_3)$ les bases canoniques de $\mathbb{K}^2$ et $\mathbb{K}^3$ respectivement.

Considérons l'application $u \in \mathcal{L}(\mathbb{K}^{3}, \mathbb{K}^{2})$ définie par $u : \left( \begin{array}{c} x_{1} \\ x_{2} \\ x_{3} \end{array} \right) \mapsto \left( \begin{array}{c} x_{1} + x_{2} + x_{3} \\ x_{1} + 2x_{2} + 3x_{3} \end{array} \right)$.

Alors, on a $u(e_1) = \left( \begin{array}{l} 1 \\ 1 \end{array} \right)$, $u(e_2) = \left( \begin{array}{l} 1 \\ 2 \end{array} \right)$ et $u(e_3) = \left( \begin{array}{l} 1 \\ 3 \end{array} \right)$, donc :

$$
\operatorname{Mat}_{\mathcal {B}_{3}, \mathcal {B}_{2}} (u) = \left( \begin{array}{ccc} 1 & 1 & 1 \\ 1 & 2 & 3 \end{array} \right).
$$

<!-- p. 4 -->
### Chapitre 25. Représentation matricielle

Ex. 4. Soit $a \in \mathbb{K}$. L'application linéaire :

$$
\begin{array}{r c l} u: & \mathbb {K}_{2} [ X ] & \longrightarrow & \mathbb {K}^{3} \\ & P & \longmapsto & \big (P (a), P^{\prime} (a), P^{\prime \prime} (a) \big) \end{array}
$$

vérifie $u(1) = (1, 0, 0)$, $u(X) = (a, 1, 0)$ et $u(X^{2}) = (a^{2}, 2a, 2)$. Par suite, la matrice de u dans

les bases canoniques de $\mathbb{K}_2[X]$ et $\mathbb{K}^3$ est $\left( \begin{array}{ccc}1 & a & a^2\\ 0 & 1 & 2a\\ 0 & 0 & 2 \end{array} \right)$.

Définition 4 (Matrice d'un endomorphisme dans une base)

Soit $\mathcal{B}$ une base de $E$. Étant donné $u \in \mathcal{L}(E)$, on appelle matrice de $u$ dans la base $\mathcal{B}$, et l'on note $\mathrm{Mat}_{\mathcal{B}}(u)$, la matrice de $u$ dans les bases $\mathcal{B}$ et $\mathcal{B}$ :

Exo 25.2

$$
\operatorname{Mat}_{\mathcal {B}} (u) = \operatorname{Mat}_{\mathcal {B}, \mathcal {B}} (u).
$$

### Remarques

- On a $\operatorname{Mat}_{\mathcal{B}}(u) \in \mathcal{M}_n(\mathbb{K})$ (où $n = \dim E$ ).

- Considérer la matrice de $u$ dans la base $\mathcal{B}$ signifie que l'on prend $\mathcal{B}$ comme base de $E$, vu à la fois comme espace de départ et comme espace d'arrivée de $u$. C'est ce que l'on fait presque toujours lorsque l'on écrit la matrice d'un endomorphisme.

- Si l'on note $\mathcal{B} = (e_1, \ldots, e_n)$, alors $\mathrm{Mat}_{\mathcal{B}}(u)$ est la matrice dans la base $\mathcal{B}$ de la famille de vecteurs $(u(e_1), \ldots, u(e_n))$. Autrement dit, la $j$ -ème colonne de $\mathrm{Mat}_{\mathcal{B}}(u)$ est constituée des coordonnées dans la base $\mathcal{B}$ du vecteur $u(e_j)$.

Terminologie Pour signifier que $A = \text{Mat}_{\mathcal{B}}(u)$, on dit que A représente l'endomorphisme u dans la base B. On dit simplement que A représente u pour signifier qu'il existe une base B telle que $A = \text{Mat}_{\mathcal{B}}(u)$.

Ex. 5. Pour toute base $\mathcal{B}$ de $E$, on a $\operatorname{Mat}_{\mathcal{B}}(\operatorname{Id}_E) = I_n$ (où $n = \dim E$ ).

Ex. 6. Notons $\mathcal{B}_0 = (e_1, e_2)$ la base canonique de $\mathbb{K}^2$. Soit $u$ l'endomorphisme de $\mathbb{K}^2$ défini par $u: \begin{pmatrix} x_1 \\ x_2 \end{pmatrix} \mapsto \begin{pmatrix} x_1 + x_2 \\ x_1 - x_2 \end{pmatrix}$. On a $u(e_1) = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ et $u(e_2) = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$, donc :

$$
\operatorname{Mat}_{\mathcal {B}_{0}} (u) = \left( \begin{array}{cc} 1 & 1 \\ 1 & -1 \end{array} \right).
$$

Ex. 7. Plaçons-nous dans $\mathbb{C}$ vu comme un IR-espace vectoriel de dimension 2, muni de la base $(1,i)$. Pour $(a,b)\in\mathbb{R}^{2}$, la similitude directe $u:\quad\mathbb{C}\quad\longrightarrow\quad\mathbb{C}\quad$ est un endomor- $z\quad\longmapsto\quad(a+ib)z$

phisme de C. Puisque :

$$
u (1) = a + b i \quad \text { et } \quad u (i) = -b + a i,
$$

la matrice de $u$ dans la base $(1, i)$ est $\operatorname{Mat}_{(1, i)}(u) = \left( \begin{array}{cc} a & -b \\ b & a \end{array} \right)$.

<!-- p. 5 -->
Ex. 8. Notons $\mathcal{B}_{0} = (1, X, X^{2}, X^{3})$ la base canonique de $\mathbb{IK}_{3}[X]$. L'endomorphisme $D$ de $\mathbb{IK}_{3}[X]$ défini par $D: P \mapsto P'$ vérifie :

$$
D (1) = 0, \qquad D (X) = 1, \qquad D (X^{2}) = 2 X \qquad \text {et} \qquad D (X^{3}) = 3 X^{2},
$$

donc on a :

$$
\operatorname{Mat}_{\mathcal {B}_{0}} (D) = \left( \begin{array}{cccc} 0 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 3 \\ 0 & 0 & 0 & 0 \end{array} \right).
$$

Isomorphisme d'espaces vectoriels de $\mathcal{L}(E,F)$ dans $\mathcal{M}_{n,p}(\mathbb{IK})$

Proposition 1

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions respectives $p$ et $n$, et $\mathcal{B}_E$ et $\mathcal{B}_F$ des bases de $E$ et $F$ respectivement. Alors l'application :

$$
\begin{array}{r c l} \varphi : & \mathcal {L} (E, F) & \longrightarrow \\ & u & \longmapsto \end{array} \begin{array}{r c l} \mathcal {M}_{n, p} (\mathbb {K}) \\ \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) \end{array}
$$

est un isomorphisme d'espaces vectoriels.

-Démonstration page 965.

Principe de démonstration. On prouve la linéarité, puis la bijectivité.

Conséquences En reprenant les notations du résultat précédent, alors :

- la surjectivité de $\varphi$ exprime le fait que pour toute matrice $A \in \mathcal{M}_{n,p}(\mathbb{IK})$, il existe une application linéaire $u \in \mathcal{L}(E,F)$ dont $A$ est la matrice dans les bases $\mathcal{B}_E$ et $\mathcal{B}_F$ ;

- l'injectivité de $\varphi$ assure que si $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(E, F)$ ont la même matrice dans les bases $\mathcal{B}_E$ et $\mathcal{B}_F$, alors $u = v$.

Corollaire 2

Si $E$ et $F$ sont deux $\mathbb{K}$ -espaces vectoriels de dimension finie, alors l'espace vectoriel $\mathcal{L}(E,F)$ est de dimension finie et l'on a :

$$
\dim \mathcal {L} (E, F) = \dim E \times \dim F.
$$

Démonstration. En notant $p = \dim E$ et $n = \dim F$, les espaces $\mathcal{L}(E, F)$ et $\mathcal{M}_{n,p}(\mathbb{K})$ étant isomorphes, et l'un étant de dimension finie, l'autre l'est aussi et ils ont même dimension. De plus on sait que $\dim \mathcal{M}_{n,p}(\mathbb{K}) = np = \dim E \times \dim F$.

Cas des endomorphismes Si B est une base de E, et en notant $n = \dim E$, on dispose de l'isomorphisme suivant :

$$
\begin{array}{cccc} \varphi : & \mathcal {L} (E) & \longrightarrow & \mathcal {M}_{n} (\mathbb {K}) \\ & u & \longmapsto & \operatorname{Mat}_{\mathcal {B}} (u) \end{array}
$$

et par conséquent $\dim\mathcal{L}(E)=\dim(E)^{2}$.

<!-- p. 6 -->
### Chapitre 25. Représentation matricielle

### Coordonnées de l'image d'un vecteur

### Proposition 3

## L16 p. 7, lignes 287-315
$$

On montre alors que cette matrice est inversible (cf. exercice 19.12 de la page 733), ce qui prouve que F est une base.

### 3 Application linéaire canoniquement associée

On rappelle l'identification de $\mathcal{M}_{n,1}(\mathbb{K})$ à $K^{n}$. Ainsi, on pourra écrire le produit matriciel AX avec $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $X \in K^{p}$.

Définition 5

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. On appelle application linéaire canoniquement associée à $A$ l'application linéaire de $\mathbb{K}^p$ dans $\mathbb{K}^n$ dont $A$ est la matrice dans leurs bases canoniques respectives.

Remarque Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$. Si $(E_1, \ldots, E_p)$ désigne la base canonique de $\mathbb{K}^p$, alors, pour $j \in [1, p]$, le produit matriciel $AE_j$ est la $j$ -ème colonne de $A$. Par conséquent, l'application linéaire canoniquement associée à $A$ n'est rien d'autre que l'application linéaire :

$$
\begin{array}{ccc} \mathbb {K}^{p} & \longrightarrow & \mathbb {K}^{n} \\ X & \longmapsto & A X. \end{array}
$$

<!-- p. 8 -->
### Chapitre 25. Représentation matricielle

Ex. 10. En considérant l'application linéaire canoniquement associée, calculons les puissances

## L16 p. 22, lignes 1068-1126
Il est alors immédiat que $\operatorname{tr}(p) = \operatorname{tr}\left(\operatorname{Mat}_{\mathcal{B}}(p)\right) = r$, c'est-à-dire $\operatorname{tr}(p) = \operatorname{rg}(p)$.

Exo 25.18. Il est alors immédiat que $\operatorname{tr}(p)=\operatorname{tr}(\operatorname{Mat}_{\mathcal{B}}(p))=r$, c'est-à-dire $\operatorname{tr}(p)=\operatorname{rg}(p)$ (accolade « $r$ termes »).

<!-- p. 23 -->
### Démonstrations

Proposition 1 Notons $\mathcal{B}_E = (e_1, \ldots, e_p)$ et $\mathcal{B}_F = (f_1, \ldots, f_n)$.

Linéarité. Étant donné $(u,v)\in\mathcal{L}(E,F)^{2}$ ainsi que $\lambda\in IK$, posons :

$$
A = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) = (a_{i, j})_{(i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ]}
$$

$$
B = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (v) = (b_{i, j})_{(i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ]}
$$

$$
C = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (\lambda u + v) = (c_{i, j})_{(i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ]}.
$$

Il s'agit de montrer que $\lambda A + B = C$. Soit $j \in [1, p]$. On a d'une part :

$$
(\lambda u + v) (e_{j}) = \sum_{i = 1}^{n} c_{i, j} f_{i},
$$

et d'autre part :

$$
\begin{array}{c} (\lambda u + v) (e_{j}) = \lambda u (e_{j}) + v (e_{j}) = \lambda \sum_{i = 1}^{n} a_{i, j} f_{i} + \sum_{i = 1}^{n} b_{i, j} f_{i} \\ = \sum_{i = 1}^{n} (\lambda a_{i, j} + b_{i, j}) f_{i}. \end{array}
$$

Par unicité de la décomposition dans une base, on en déduit :

$$
\forall (i, j) \in [ [ 1, n ] ] \times [ [ 1, p ] ] c_{i, j} = \lambda a_{i, j} + b_{i, j}.
$$

Il en résulte que $\lambda A + B = C$, ce qui prouve que $\varphi$ est une application linéaire.

Bijectivité. Soit $A = (a_{i,j})_{(i,j) \in [1,n] \times [1,p]} \in \mathcal{M}_{n,p}(\mathbb{K})$. Une application linéaire étant entièrement déterminée par son comportement sur une base, il existe une unique application linéaire $u \in \mathcal{L}(E,F)$ vérifiant :

$$
\forall j \in [ [ 1, p ] ] u (e_{j}) = \sum_{i = 1}^{n} a_{i, j} f_{i},
$$

autrement dit, il existe un unique antécédent $u$ de $A$ par $\varphi$. D'où la bijectivité de $\varphi$.

Proposition 3 Notons $p = \dim E$, $n = \dim F$, $\mathcal{B}_E = (e_1, \ldots, e_p)$ et $\mathcal{B}_F = (f_1, \ldots, f_n)$. Notons également $A = (a_{i,j})_{(i,j) \in [1,n] \times [1,p]}$, $X = (x_i)_{1 \leqslant i \leqslant p}$ et $Y = (y_i)_{1 \leqslant i \leqslant n}$. On a:

$$
\begin{array}{c} u (x) = u \left(\sum_{j = 1}^{p} x_{j} e_{j}\right) = \sum_{j = 1}^{p} x_{j} u (e_{j}) = \sum_{j = 1}^{p} x_{j} \left(\sum_{i = 1}^{n} a_{i, j} f_{i}\right) \\ = \sum_{j = 1}^{p} \sum_{i = 1}^{n} x_{j} a_{i, j} f_{i} = \sum_{i = 1}^{n} \left(\sum_{j = 1}^{p} x_{j} a_{i, j}\right) f_{i}. \end{array}
$$

Il apparaît alors que $\operatorname{Mat}_{\mathcal{B}_F}(u(x)) = AX$, et donc :
