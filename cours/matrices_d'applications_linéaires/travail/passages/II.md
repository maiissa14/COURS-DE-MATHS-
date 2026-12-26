# Dossier de la partie II

## Plan

I. Matrice d'une application linéaire
II. Calcul matriciel et applications linéaires
  A. Image d'un vecteur
    1. Traduction matricielle
    2. Calculs de noyaux et d'images
  B. Composée et produit matriciel
    1. Matrice d'une composée
    2. Cas des endomorphismes
    3. Exemples
  C. Isomorphismes et matrices inversibles
    1. Matrice d'un isomorphisme
    2. Automorphismes de K^n
    3. Bases et matrices inversibles
  D. Matrices par blocs et sous-espaces stables
    1. Interprétation des blocs
    2. Projecteurs et symétries
    3. Sous-espaces stables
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
| I,II | angle de rotation | $\theta$ | |
| I,II | rotation d'angle θ et sa matrice | $r_\theta,\ R_\theta$ | $\mathrm{Rot}_\theta$ (L12) |
| II | sous-espaces supplémentaires d'une décomposition par blocs | $E_1, E_2$ | $F, G$ (L15) |
| II | blocs de la matrice de u | $A, B, C, D$ | |
| II | symétrie | $s$ | |
| II | matrice de Vandermonde | $V(x_1,\ldots,x_n)$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| C2 | II | R87 | L12 l281-284 est faux : la colonne de P = aX^2+bX+c dans (1,X,X^2) est (c,b,a) et le facteur 1/3 manque. Écrire u^{-1}(aX^2+bX+c) = (1/3)[(a+b-2c)X^2 + (2a-b+2c)X + (-2a+b+c)]. Le reste (M et M^{-1}) est juste. |
| C3 | II | R99 | Supposer n ≥ 2 (pour n=1 la famille est (0)). Inversibilité : J^2 = nJ donne (J-I_n)(J-(n-1)I_n) = (n-1)I_n, donc (J-I_n)^{-1} = (1/(n-1))J - I_n. |
| D1 | toutes | - | Le chapitre vient après Espaces vectoriels, Applications linéaires et Dimension finie. Sont supposés connus, à utiliser sans les redémontrer : application linéaire définie par l'image d'une base, image d'une base et bijectivité, théorème du rang, rang d'une famille et d'une application linéaire, rang d'une composée, endomorphisme injectif ou surjectif en dimension finie, projecteurs et symétries, bases adaptées, équations linéaires. Le calcul matriciel et le pivot de Gauss sont connus aussi. |
| D2 | toutes | - | Ni déterminant, ni valeur propre, ni vecteur propre, ni diagonalisation : chapitres suivants. Montrer une inversibilité par le pivot, un produit égal à I_n, le noyau ou le rang. |
| D3 | toutes | - | Notations de L13, L16 et L15 : u, v pour les applications linéaires, E de dimension p et F de dimension n quand il y a deux espaces, E de dimension n pour un endomorphisme. Renommer f, g de L14, L10, L2 et a, b de L12 en u, v ; les vecteurs de la base de F restent f_1,...,f_n. |
| D8 | II | R80 | Utiliser R_θ R_φ = R_{θ+φ} (R79). |
| D9 | II | R83 | L10 l474 : la matrice écrite est celle de la composée, pas de f. |
| D10 | II | R102,R103,R104,R105,R108 | Noter E_1 et E_2 les supplémentaires (F et G dans L15), F désigne déjà l'espace d'arrivée. L15 l195 : u(e_j) = 0_E et non 0_F. |
| D11 | II | R106 | L15 l164 : ω est f. Vérifié : A^2 = I_4, Ker(f-Id) = Vect(X^2+1, X^3+X-1) = Vect(X^3+X^2+X, X^2+1), Ker(f+Id) = Vect(X^3+X+1, X^3+X^2). |
| D13 | II | R107,R108 | Le résultat « si u et v commutent, Ker v et Im v sont stables par u » et le lemme de décomposition des noyaux sont démontrés dans les chapitres précédents : les citer. |
| D29 | II | R76 | Définir en une phrase : bijection linéaire qui respecte le produit et envoie Id_E sur I_n. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| ev-dim-finie-appli-3-p10-2.jpg | X=(1,0), f(X)=(0,1), g(X) à π/3 de X, fog(X) à π/6 de X, gof(X) à 5π/6 de X, droite y=x en pointillés | R81 |
| ev-dim-finie-appli-3-p11-1.jpg | trois points de même abscisse x projetés sur le même point (x,0) de l'axe (Ox) | R95 |
| matrices-dappli-1-p4-1.jpg | triangle de doubles flèches entre équation vectorielle, équation matricielle et système d'équations linéaires | R64 |
| matrices-dappli-4-p3-1.jpg | Mat_B(e_j) : colonne de 0 avec un 1 en position j | R71 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L13:l20-934,L16:l17-1071 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n,p\in\mathbb{N}^*$, les espaces vectoriels sont de dimension finie ; sauf mention contraire $E$ est de dimension $n$ |
| L13:l937-1142,L16:l1074-1318 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n,p\in\mathbb{N}^*$, les espaces vectoriels sont de dimension finie |
| L12:l6-391 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$ ; les espaces vectoriels sont de dimension finie, $E_p$ désigne un espace de dimension $p$ et $F_n$ un espace de dimension $n$ |
| L14:l319-1016 | tous les espaces vectoriels sont de dimension finie |
| L15:l4-395 | $n,p,q$ sont des entiers naturels non nuls ; le corps est $\mathbb{R}$ ou $\mathbb{C}$ dans ce cours |
| L15:l191-213 | $E=F\oplus G$ avec $\dim F=p$ et $\dim G=q$, $\mathcal{B}$ est une base de $E$ adaptée à cette décomposition, $u\in\mathcal{L}(E)$ |
| L10:l26-506 | toutes les applications vont de $\mathbb{R}^p$ dans $\mathbb{R}^n$ et les matrices sont celles dans les bases canoniques |
| L10:l290-351 | $f:\mathbb{R}^p\to\mathbb{R}^n$ et $g:\mathbb{R}^q\to\mathbb{R}^p$ sont linéaires |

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

ERREUR | R87 | - | L12 p.7 | f^{-1}(aX^2+bX+c) = (a+b-2c)X^2+(2a-b+2c)X-(2a-b-c), colonne (a,b,c) | facteur 1/3 et colonne (c,b,a) | la matrice M^{-1} de la même page porte le facteur 1/3
ERREUR | R99 | - | L13 p.7, L16 p.7 | base de K^n pour tout n | supposer n ≥ 2 | pour n = 1 la famille est (0)
ERREUR | R83 | - | L10 p.13 | Mat(f) | Mat(f ∘ g) | l'énoncé demande la matrice de la composée

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R63 | Y=AX équivaut à y=u(x) | théorème + preuve | L13:l221-229,L13:l1002-1012,L16:l204-212,L16:l1120-1130,L12:l39-41,L14:l685-707,L14:l709-728,L15:l59-65,L15:l67-73 | II.A.1 | garder L16 |
| R64 | Équation vectorielle, équation matricielle, système linéaire | remarque | L12:l135,L12:l137 | II.A.1 | garder L12 |
| R65 | Utiliser la matrice d'une application linéaire | méthode | L12:l261-269 | II.A.1 | garder L12 |
| R66 | Noyau et image d'un endomorphisme donné dans une base | exemple | L14:l730-752 | II.A.2 | à compléter : troisième coordonnée perdue, Ker u est engendré par e1-e2+e3 |
| R67 | Image et noyau d'un endomorphisme de R_2[X] | exemple | L15:l75-97 | II.A.2 | garder L15 |
| R68 | Ordre des coordonnées d'un polynôme, retour aux vecteurs | mise en garde | L15:l99-103 | II.A.2 | garder L15 |
| R69 | Coefficient d'un produit : ligne de A fois colonne de B | remarque | L10:l2-12 | II.B.1 | à compléter : rappeler que le coefficient (i,j) de AB est la somme des a_{i,k} b_{k,j} |
| R70 | Matrice d'une composée | théorème + preuve | L13:l233-241,L13:l1014-1026,L16:l216-224,L16:l1133-1145,L12:l39-41,L14:l435-459,L14:l461-476,L15:l109 | II.B.1 | garder L16 |
| R71 | Preuve colonne par colonne avec la matrice de l'image d'un vecteur | preuve | L15:l128-152,L15:l132 | II.B.1 | autre preuve de R70 |
| R72 | Application associée à un produit AB | propriété + preuve | L2:l32-38,L10:l290-322 | II.B.1 | mixte |
| R73 | Le produit matriciel est défini pour traduire la composition | remarque | L10:l324,L14:l435-459,L15:l126 | II.B.1 | mixte |
| R74 | Déterminer la matrice d'une composée | méthode | L12:l228-234 | II.B.1 | garder L12 |
| R75 | Matrice d'une composée de deux endomorphismes | corollaire | L13:l243-251,L16:l226-234 | II.B.2 | garder L16 |
| R76 | Isomorphisme d'anneaux de L(E) sur M_n(K) | corollaire | L16:l236-248,L15:l111 | II.B.2 | garder L16 |
| R77 | Matrice d'une puissance d'un endomorphisme | corollaire + preuve | L14:l557-571,L12:l236 | II.B.2 | à compléter : écrire la récurrence annoncée par L14 |
| R78 | Composée calculée de deux façons | exemple | L14:l478-532 | II.B.3 | garder L14 |
| R79 | Composée de deux rotations | exemple | L12:l238,l248-254 | II.B.3 | garder L12 |
| R80 | Puissances d'une rotation | exemple | L14:l573-587 | II.B.3 | à compléter : récurrence à partir de la composée de deux rotations |
| R81 | Réflexion et rotation d'angle pi/3 : fog et gof | exemple | L10:l326-349,L10:l336 | II.B.3 | garder L10 |
| R82 | La composition n'est pas commutative en général | remarque | L10:l351 | II.B.3 | garder L10 |
| R83 | Composée calculée par les images de la base canonique | exemple | L10:l463-475 | II.B.3 | garder L10 |
| R84 | Puissances de la matrice J de taille 4 | exemple | L13:l325-341,L16:l312-328 | II.B.3 | garder L13 |
| R85 | u bijective si et seulement si sa matrice est inversible, matrice de la réciproque | théorème + preuve | L13:l253-267,L13:l1028-1052,L16:l250-264,L16:l1147-1171,L12:l43-49,L14:l591-602,L14:l628-644,L15:l113-115,L15:l154-156 | II.C.1 | garder L16 |
| R86 | Cas d'un endomorphisme | corollaire | L13:l269-277,L16:l267-275,L14:l604-612 | II.C.1 | garder L16 |
| R87 | Réciproque de l'automorphisme (2X+1)P+(1-X^2)P' | exemple | L12:l271-285 | II.C.1 | à compléter : colonne (c,b,a) et facteur 1/3, voir décision C2 |
| R88 | Réciproque de la composée d'une réflexion et d'une rotation | exemple | L14:l614-626 | II.C.1 | garder L14 |
| R89 | A inversible si et seulement si u_A est un automorphisme de K^n | théorème + preuve | L2:l57,L2:l59-63,L10:l355-357 | II.C.2 | garder L2 |
| R90 | Inversible, AX=0 a une seule solution, AX=Y a une unique solution | théorème | L10:l392-400 | II.C.2 | garder L10 |
| R91 | Preuve par les systèmes en distinguant A inversible ou non | preuve | L10:l389,l402-406 | II.C.2 | autre preuve de R89 |
| R92 | Matrice de la réciproque dans la base canonique | corollaire + preuve | L10:l359-367 | II.C.2 | garder L10 |
| R93 | Automorphisme (3x+y, 5x+2y) de R^2 et sa réciproque | exemple | L2:l65-67 | II.C.2 | garder L2 |
| R94 | Réciproque d'une rotation | exemple | L10:l369-379 | II.C.2 | garder L10 |
| R95 | La projection sur (Ox) n'est pas bijective | exemple | L10:l381-387,L10:l385 | II.C.2 | garder L10 |
| R96 | n vecteurs forment une base si et seulement si leur matrice est inversible | théorème + preuve | L13:l280-282,L13:l284,L16:l277-279,L16:l281,L12:l18-20 | II.C.3 | garder L16 |
| R97 | Démontrer qu'une famille est une base | méthode | L12:l162-172 | II.C.3 | garder L12 |
| R98 | Trois vecteurs formant une base en dimension 3 | exemple | L12:l174-188 | II.C.3 | à compléter : montrer l'inversibilité par le pivot |
| R99 | Famille des sommes des e_j pour j différent de i | exemple | L13:l286-294,L16:l283-289 | II.C.3 | à compléter : supposer n au moins 2 et montrer que J-I_n est inversible, voir décision C3 |
| R100 | Étudier AX=0 ou AX=Y pour une famille de p vecteurs | remarque | L12:l190 | II.C.3 | garder L12 |
| R101 | Matrice de Vandermonde : inversible si et seulement si les x_i sont distincts | théorème + preuve | L15:l178-180,L15:l182-188 | II.C.3 | garder L15 |
| R102 | Blocs A et B nuls si et seulement si E_1 est contenu dans Ker u | propriété + preuve | L15:l191-199 | II.D.1 | garder L15 |
| R103 | Blocs B et D nuls si et seulement si Im u est contenue dans E_1 | propriété + preuve | L15:l191-193,l201-205 | II.D.1 | garder L15 |
| R104 | Bloc B nul si et seulement si E_1 est stable par u | propriété + preuve | L15:l191-193,l207-213 | II.D.1 | garder L15 |
| R105 | Matrices d'une projection et d'une symétrie dans une base adaptée | propriété + preuve | L15:l215,L15:l217 | II.D.2 | garder L15 |
| R106 | Symétrie de R_3[X] reconnue par sa matrice | exemple | L15:l158-176 | II.D.2 | à compléter : calcul de A^2 et de Ker(A+I_4) à détailler |
| R107 | Exemples et utilité des sous-espaces stables | remarque | L15:l223-229 | II.D.3 | garder L15 |
| R108 | Polynôme annulateur produit de deux facteurs premiers entre eux : matrice par blocs | exemple | L15:l231-233 | II.D.3 | HP PT/PTSI |

# Extraits des sources

## L2 p. 2, lignes 24-46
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

## L2 p. 2, lignes 49-75
- Les formes coordonnées de $\mathbb{R}_n[X]$ pour sa base canonique sont, dans cet ordre, les applications $P \longmapsto a_0$, $P \longmapsto a_1$, ..., $P \longmapsto a_n$ si on note $a_0, \ldots, a_n$ les coefficients de $P: P = a_nX^n + \ldots + a_1X + a_0$.

<!-- p. 4 -->
Exemple L'application $f \longmapsto \int_{0}^{1} f(t^2) \, \mathrm{d}t$ est linéaire de $\mathcal{C}([0,1],\mathbb{R})$ dans $\mathbb{R}$.

Démonstration Les applications $f \stackrel{\alpha}{\longmapsto} f \circ (t \longmapsto t^2)$ et $f \stackrel{\beta}{\longmapsto} \int_{0}^{1} f(x) \, \mathrm{d}x$ sont linéaires, donc $\beta \circ \alpha$ aussi.

Théorème (Traduction de l'inversibilité en termes d'application linéaire canoniquement associée) Une matrice $A \in \mathcal{M}_n(\mathbb{K})$ est inversible si et seulement si l'application linéaire $\widehat{A}$ canoniquement associée à $A$ est un automorphisme de $\mathbb{K}^n$. Dans ce cas, $\widehat{A}^{-1} = \widehat{A^{-1}}$.

Démonstration D'après la caractérisation de l'inversibilité en termes de systèmes linéaires :

A est inversible  $\Longleftrightarrow \forall Y \in K^{n}, \exists! X \in K^{n}, Y = AX \Longleftrightarrow \forall Y \in K^{n}, \exists! X \in K^{n}, Y = \widehat{A}(X)$ $\Longleftrightarrow \widehat{A}$  est un automorphisme de  $K^{n}$.

Dans ce cas,  $\widehat{A} \circ \widehat{A^{-1}} = \widehat{A A^{-1}} = \widehat{I_{n}} = \operatorname{Id}_{\mathbb{K}^{n}}$  et de même  $\widehat{A^{-1}} \circ \widehat{A} = \operatorname{Id}_{\mathbb{K}^{n}}$, donc  $\widehat{A}^{-1} = \widehat{A^{-1}}$.

Exemple L'application  $(x, y) \longmapsto (3x + y, 5x + 2y)$  est un automorphisme de  $R^{2}$.

Sa réciproque est l'application  $(x, y) \longmapsto (2x - y, -5x + 3y)$  car  $\begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$  est inversible d'inverse  $\begin{pmatrix} 2 & -1 \\ -5 & 3 \end{pmatrix}$.

Théorème (Combinaisons linéaires d'applications linéaires) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels. L'ensemble $\mathcal{L}(E, F)$ est un sous-espace vectoriel de $F^E$, donc un $\mathbb{K}$ -espace vectoriel. En d'autres termes, toute combinaison linéaire d'applications linéaires de $E$ dans $F$ est une application linéaire de $E$ dans $F$.

Démonstration Pour commencer, $\mathcal{L}(E,F)\subset F^{E}$ et l'application nulle $x\longmapsto 0_{F}$ est linéaire de $E$ dans $F$. Pour la stabilité par combinaison linéaire, soient $f,g\in \mathcal{L}(E,F)$ et $\lambda \in \mathbb{K}$. Montrons que $\lambda f + g\in \mathcal{L}(E,F)$, i.e. que $\lambda f + g$ est linéaire. Pour tous $x,y\in E$ et $\alpha \in \mathbb{K}$ :

$$
\begin{array}{r l} & {(\lambda f + g) (a x + y) = \lambda f (a x + y) + g (a x + y) = \lambda (\alpha f (x) + f (y)) + (\alpha g (x) + g (y))} \\ & {\qquad = \alpha (\lambda f (x) + g (x)) + (\lambda f (y) + g (y)) = \alpha (\lambda f + g) (x) + (\lambda f + g) (y).} \end{array}
$$

## L10 p. 4, lignes 1-20
<!-- p. 4 -->
Remarquons que ceci est aussi le produit matriciel :

$$
\left( \begin{array}{cccc} a_{i 1} & a_{i 2} & \dots & a_{i p} \end{array} \right) \times \left( \begin{array}{c} b_{1 j} \\ b_{2 j} \\ \vdots \\ b_{p j} \end{array} \right).
$$

Autrement dit, c'est le produit scalaire du i-ème vecteur ligne de A avec le j-ème vecteur colonne de B. Notons $\ell_{1},\ldots,\ell_{n}$ les vecteurs lignes formant la matrice A, et $c_{1},\ldots,c_{q}$ les vecteurs colonnes formant la matrice B. On a alors

$$
A B = \left( \begin{array}{cccc} \langle \ell_{1} | c_{1} \rangle & \langle \ell_{1} | c_{2} \rangle & \dots & \langle \ell_{1} | c_{q} \rangle \\ \langle \ell_{2} | c_{1} \rangle & \langle \ell_{2} | c_{2} \rangle & \dots & \langle \ell_{2} | c_{q} \rangle \\ \vdots & \vdots & & \vdots \\ \langle \ell_{n} | c_{1} \rangle & \langle \ell_{n} | c_{2} \rangle & \dots & \langle \ell_{n} | c_{q} \rangle \end{array} \right).
$$

Mini-exercices.

1. Faire un dessin pour chacune des 8 propriétés qui font de $\mathbb{R}^2$ un espace vectoriel.

2. Faire la même chose pour $R^{3}$.

3. Montrer que le produit scalaire vérifie $\langle u \mid v\rangle = \langle v \mid u\rangle$, $\langle u + v \mid w\rangle = \langle u \mid w\rangle + \langle v \mid w\rangle$, $\langle \lambda u \mid v\rangle = \lambda \langle u \mid v\rangle$ pour tout $u, v, w \in R^{n}$ et $\lambda \in R$.

## L10 p. 10, lignes 282-414
5. Écrire la matrice de la projection orthogonale de l'espace sur l'axe (Oy).

### 3. Propriétés des applications linéaires

### 3.1. Composition d'applications linéaires et produit de matrices

Soient

$$
f: \mathbb {R}^{p} \longrightarrow \mathbb {R}^{n} \quad \text { et } \quad g: \mathbb {R}^{q} \longrightarrow \mathbb {R}^{p}
$$

deux applications linéaires. Considérons leur composition :

$$
\mathbb {R}^{q} \xrightarrow {g} \mathbb {R}^{p} \xrightarrow {f} \mathbb {R}^{n} \quad f \circ g: \mathbb {R}^{q} \longrightarrow \mathbb {R}^{n}.
$$

L'application $f \circ g$ est une application linéaire. Notons :

- $A = \text{Mat}(f) \in M_{n,p}(\mathbb{R})$ la matrice associée à $f$,

- $B = \text{Mat}(g) \in M_{p,q}(\mathbb{R})$ la matrice associée à $g$,

- $C = \text{Mat}(f \circ g) \in M_{n,q}(\mathbb{R})$ la matrice associée à $f \circ g$.

On a pour un vecteur $X \in R^{q}$ :

$$
(f \circ g) (X) = f (g (X)) = f (B X) = A (B X) = (A B) X.
$$

Donc la matrice associée à $f \circ g$ est $C = AB$.

Autrement dit, la matrice associée à la composition de deux applications linéaires est égale au produit de leurs matrices :

$$
\operatorname{Mat} (f \circ g) = \operatorname{Mat} (f) \times \operatorname{Mat} (g)
$$

En fait le produit de matrices, qui au premier abord peut sembler bizarre et artificiel, est défini exactement pour vérifier cette relation.

Exemple 3.

Soit $f : R^{2} \longrightarrow R^{2}$ la réflexion par rapport à la droite (y = x) et soit $g : R^{2} \longrightarrow R^{2}$ la rotation d'angle $\theta = \frac{\pi}{3}$ (centrée à l'origine). Les matrices sont

$$
A = \operatorname{Mat} (f) = \left( \begin{array}{cc} 0 & 1 \\ 1 & 0 \end{array} \right) \qquad \text {et} \qquad B = \operatorname{Mat} (g) = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right) = \left( \begin{array}{cc} \frac {1}{2} & -\frac {\sqrt {3}}{2} \\ \frac {\sqrt {3}}{2} & \frac {1}{2} \end{array} \right).
$$

Voici pour $X = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ les images $f(X)$, $g(X)$, $f \circ g(X)$, $g \circ f(X)$ :

![Figure](figures/ev-dim-finie-appli-3-p10-2.jpg)

<!-- p. 11 -->
Alors

$$
C = \mathrm{Mat} (f \circ g) = \mathrm{Mat} (f) \times \mathrm{Mat} (g) = \left( \begin{array}{cc} 0 & 1 \\ 1 & 0 \end{array} \right) \times \left( \begin{array}{cc} \frac {1}{2} & -\frac {\sqrt {3}}{2} \\ \frac {\sqrt {3}}{2} & \frac {1}{2} \end{array} \right) = \left( \begin{array}{cc} \frac {\sqrt {3}}{2} & \frac {1}{2} \\ \frac {1}{2} & -\frac {\sqrt {3}}{2} \end{array} \right).
$$

Notons que si l'on considère la composition $g \circ f$ alors

$$
D = \mathrm{Mat} (g \circ f) = \mathrm{Mat} (g) \times \mathrm{Mat} (f) = \left( \begin{array}{cc} \frac {1}{2} & -\frac {\sqrt {3}}{2} \\ \frac {\sqrt {3}}{2} & \frac {1}{2} \end{array} \right) \times \left( \begin{array}{cc} 0 & 1 \\ 1 & 0 \end{array} \right) = \left( \begin{array}{cc} - \frac {\sqrt {3}}{2} & \frac {1}{2} \\ \frac {1}{2} & \frac {\sqrt {3}}{2} \end{array} \right).
$$

Les matrices $C = AB$ et $D = BA$ sont distinctes, ce qui montre que la composition d'applications linéaires, comme la multiplication des matrices, n'est pas commutative en général.

### 3.2. Application linéaire bijective et matrice inversible

Théorème 2.

Une application linéaire $f: \mathbb{R}^{n} \to \mathbb{R}^{n}$ est bijective si et seulement si sa matrice associée $A = \text{Mat}(f) \in M_{n}(\mathbb{R})$ est inversible.

L'application $f$ est définie par $f(X) = AX$. Donc si $f$ est bijective, alors d'une part $f(X) = Y \iff X = f^{-1}(Y)$, mais d'autre part $AX = Y \iff X = A^{-1}Y$. Conséquence : la matrice de $f^{-1}$ est $A^{-1}$.

Corollaire 1.

Si f est bijective, alors

$$
\operatorname{Mat} (f^{-1}) = \big (\operatorname{Mat} (f) \big)^{-1}.
$$

Exemple 4.

Soit $f:\mathbb{R}^{2}\longrightarrow\mathbb{R}^{2}$ la rotation d'angle $\theta$. Alors $f^{-1}:\mathbb{R}^{2}\longrightarrow\mathbb{R}^{2}$ est la rotation d'angle $-\theta$. On a

$$
\operatorname{Mat} (f) = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right),
$$

$$
\operatorname{Mat} (f^{-1}) = \big (\operatorname{Mat} (f) \big)^{-1} = \left( \begin{array}{cc} \cos \theta & \sin \theta \\ -\sin \theta & \cos \theta \end{array} \right) = \left( \begin{array}{cc} \cos (-\theta) & -\sin (-\theta) \\ \sin (-\theta) & \cos (-\theta) \end{array} \right).
$$

Exemple 5.

Soit $f: \mathbb{R}^{2} \longrightarrow \mathbb{R}^{2}$ la projection sur l'axe ( $Ox$ ). Alors $f$ n'est pas injective. En effet, pour $x$ fixé et tout $y \in \mathbb{R}$, $f\left(\begin{matrix} x \\ y \end{matrix}\right) = \binom{x}{0}$. L'application $f$ n'est pas non plus surjective : ceci se vérifie aisément car aucun point en-dehors de l'axe ( $Ox$ ) n'est dans l'image de $f$.

![Figure](figures/ev-dim-finie-appli-3-p11-1.jpg)

La matrice de $f$ est $\left( \begin{array}{cc}1 & 0\\ 0 & 0 \end{array} \right)$ ; elle n'est pas inversible.

La preuve du théorème 2 est une conséquence directe du théorème suivant, vu dans le chapitre sur les matrices :

<!-- p. 12 -->
Théorème 3.

Les assertions suivantes sont équivalentes :

(i) La matrice A est inversible.

(ii) Le système linéaire $AX = \begin{pmatrix} 0 \\ \vdots \\ 0 \end{pmatrix}$ a une unique solution $X = \begin{pmatrix} 0 \\ \vdots \\ 0 \end{pmatrix}$.

(iii) Pour tout second membre Y, le système linéaire AX = Y a une unique solution X.

Voici donc la preuve du théorème 2.

Démonstration. • Si A est inversible, alors pour tout vecteur Y le système AX = Y a une unique solution X, autrement dit pour tout Y, il existe un unique X tel que $f(X) = AX = Y$. f est donc bijective.

- Si $A$ n'est pas inversible, alors il existe un vecteur $X$ non nul tel que $AX = 0$. En conséquence on a $X \neq 0$ mais $f(X) = f(0) = 0$. $f$ n'est pas injective donc pas bijective.

### 3.3. Caractérisation des applications linéaires

Théorème 4.

Une application $f: \mathbb{R}^{p} \longrightarrow \mathbb{R}^{n}$ est linéaire si et seulement si pour tous les vecteurs $u, v$ de $\mathbb{R}^{p}$ et pour tout scalaire $\lambda \in \mathbb{R}$, on $a$

(i) $f(u + v) = f(u) + f(v),$

## L10 p. 13, lignes 455-483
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

## L12 p. 1, lignes 10-28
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

## L12 p. 1, lignes 31-57
Remarque : ainsi une application linéaire entre espaces de dimensions finies est entièrement déterminée par sa matrice représentative relative à des bases $\mathcal{E}$ et $\mathcal{F}$. Inversement, toute matrice $A \in \mathcal{M}_{n,p}(\mathbb{K})$ représente dans les bases $\mathcal{E}$ et $\mathcal{F}$ une unique application linéaire $a \in \mathcal{L}(E_p, F_n)$.

Théorème 19.4.— $\mathcal{L}(E_p,F_n)$ est un $\mathbb{K}$ -espace vectoriel sur $\mathbb{K}$ de dimension $n\times p$.

<!-- p. 2 -->
Calcul de l'image d'un vecteur, matrice représentative d'une composée

Théorème 19.5.— Soit E, F, G des K-espaces vectoriels de dimensions finies rapportés aux bases E, F, G. Étant donné  $a \in \mathcal{L}(E, F)$,  $b \in \mathcal{L}(F, G)$  et  $x \in E$, on a:

- $\mathsf{M}_{\mathcal{F}}(a(x)) = \mathsf{M}_{\mathcal{E},\mathcal{F}}(a) \times \mathsf{M}_{\mathcal{E}}(x)$  •  $\mathsf{M}_{\mathcal{E},\mathcal{G}}(b \circ a) = \mathsf{M}_{\mathcal{F},\mathcal{G}}(b) \times \mathsf{M}_{\mathcal{E},\mathcal{F}}(a)$

Théorème 19.6.— Caractérisation matricielle des isomorphismes —. Soit E et F des K-espaces vectoriels de même dimension n, de bases respectives E et F et  $a \in \mathcal{L}(E, F)$. On note  $A = \mathsf{M}_{\mathcal{E}, \mathcal{F}}(a)$.

Alors :

a est un isomorphisme de E sur F si et seulement si A est inversible.

En ce cas  $\mathsf{M}_{\mathcal{F},\mathcal{E}}(a^{-1}) = A^{-1}$.

Formules de changement de bases

Définition : Soit $\mathcal{E}$ et $\mathcal{E}'$ deux bases d'un espace vectoriel de dimension finie $E$. On appelle matrice de passage de la base $\mathcal{E}$ vers la base $\mathcal{E}'$, et on note $P_{\mathcal{E} \to \mathcal{E}'}$ la matrice représentative de $\mathcal{E}'$ dans la base $\mathcal{E}$. On $a: P_{\mathcal{E} \to \mathcal{E}'} = \mathbf{M}_{\mathcal{E}}(\mathcal{E}') = \mathbf{M}_{\mathcal{E}', \mathcal{E}}(id_E)$

Remarque : en particulier, $P_{\mathcal{E} \to \mathcal{E}'}$ est inversible et $(P_{\mathcal{E} \to \mathcal{E}'})^{-1} = P_{\mathcal{E}' \to \mathcal{E}}$

Théorème 19.7.— Formules de changement de base —. Soit E, F des K-espaces vectoriels de dimensions finies,  $E,E'$  deux bases de E,  $F,F'$  deux bases de F,  $P=P_{E\to E'}$  et  $Q=P_{F\to F'}$.

## L12 p. 3, lignes 127-145
### Rang et matrices inversibles

Théorème 19.14.— Caractérisations des matrices carrées inversibles —. Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice carrée d'ordre $n$. Les assertions suivantes sont équivalentes :

<!-- p. 4 -->
### Méthodes

Nombre de questions d'algèbre linéaire dans $\mathbb{K}^{n}$ se traduisent par des systèmes d'équations linéaires, qui peuvent s'écrire sous la forme d'équation matricielle. L'existence de bases en dimension finie permet de généraliser ces constructions et nous retrouvons les trois points de vue :

![Figure](figures/matrices-dappli-1-p4-1.jpg)

- Matrices et familles de vecteurs

Représentation matricielle d'une famille de vecteurs

Méthode 19.1.— Comment construire la matrice d'une famille de vecteurs
Soit E une base de $E_{n}$ et $\mathcal{A} = (a_{1}, \ldots, a_{p})$ une famille de p vecteurs de $E_{n}$, pour déterminer la matrice $A = \mathbf{M}_{\mathcal{E}}(\mathcal{A})$, représentative de A dans la base E :

## L12 p. 4, lignes 154-198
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

① On construit la matrice représentative de $\mathcal{A}$ dans une base $\mathcal{B}$ de $E: A = \mathsf{M}_{\mathcal{B}}(\mathcal{A})$.

② On montre que $A$ est inversible et on conclut à l'aide du théorème 19.2.

Exemple : soit E un K-espace vectoriel de dimension 3 et $\mathcal{B} = (e_{1}, e_{2}, e_{3})$ une base de E. On pose

$$
\varepsilon_{1} = e_{1} + e_{2} + e_{3}, \varepsilon_{2} = 2 e_{1} - e_{2} - e_{3} \mathrm{et} \varepsilon_{3} = -e_{1} + 2 \cdot e_{2} - e_{3}
$$

Montrons que $\mathcal{A} = (\varepsilon_1, \varepsilon_2, \varepsilon_3)$ est une base de $E$ en utilisant les outils du calcul matriciel.

1 Construisons la matrice représentative de $\mathcal{A}$ dans la base $\mathcal{B}$ :

$$
\mathbf {M}_{\mathcal {B}} (\mathcal {A}) = M = \left( \begin{array}{ccc} 1 & 2 & -1 \\ 1 & -1 & 2 \\ 1 & -1 & -1 \end{array} \right).
$$

② On vérifie que $\mathrm{Rg}(M)=3$. Par conséquent M est inversible. D'après la caractérisation matricielle des bases (théorème 19.2), ceci prouve que A est une base de E.

Remarque : plus généralement, l'étude du système $AX = 0_{n,1}$ (ou $AX = Y$ ), avec $A \in \mathcal{M}_{n,p}(\mathbb{K})$ la matrice d'une famille $\mathcal{A}$ de $p$ vecteurs de $E_n$, permet de savoir si $\mathcal{A}$ est libre (ou génératrice).

### Matrices et applications linéaires

### Représentation matricielle d'une application linéaire

Étant donné deux $\mathbb{K}$ -espaces vectoriels $E_{p}$ et $F_{n}$ de bases respectives $\mathcal{E} = (e_1, \ldots, e_p)$ et $\mathcal{F} = (f_1, \ldots, f_n)$, on sait qu'une application linéaire $a \in \mathbb{K}(E_p, F_n)$ est entièrement déterminée par les images des vecteurs de la base $\mathcal{E}$. Ces $p$ vecteurs, $a(e_1), \ldots, a(e_p)$ appartenant à $F_{n}$ sont eux-mêmes entièrement déterminés par leurs coordonnées dans la base $\mathcal{F}$. La matrice représentative de $a$ est formée de ces coordonnées. Plus précisément :

Méthode 19.3.— Comment construire la matrice d'une application linéaire

## L12 p. 6, lignes 220-293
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

Mise en œuvre : exercice 19.7 et exercice 19.8.

<!-- p. 7 -->
### Étude matricielle d'une application linéaire

### Méthode 19.5.— Comment utiliser la matrice d'une application linéaire

Lorsque la matrice représentative d'une application linéaire est connue, le calcul vectoriel se ramène à du calcul matriciel. Par ce biais, on pourra :

▶ calculer l'image d'un vecteur par l'application linéaire a ;

▶ vérifier une relation polynomiale ;

▶ déterminer si a est un isomorphisme et déterminer son isomorphisme réciproque.

Exemple : reprenons l'exemple de l'endomorphisme de $\mathbb{R}_{2}[X]$ défini par $\forall P\in E$, $f(P)=(2X+1)P+(1-X^{2})P'$. Montrons que $f$ est un automorphisme de $E$ et déterminons son isomorphisme réciproque.

- La matrice $M = \mathsf{M}_{\mathcal{B}}(f)$ est inversible et on montre à l'aide du point de vue SEL ou de l'algorithme de Gauss-Jordan (méthode 12.3 ou méthode 12.4) que

$$
M^{-1} = \mathbf {M}_{\mathcal {B}} (f^{-1}) = \frac {1}{3} \left( \begin{array}{ccc} 1 & 1 & -2 \\ 2 & -1 & 2 \\ -2 & 1 & 1 \end{array} \right)
$$

- En conséquence $f \in \mathrm{GL}(E)$ est un automorphisme de $E$ et la matrice représentative de $f^{-1}$ dans la base canonique de $\mathbb{R}_2[X]$ est $M^{-1}$.

- On en déduit l'image d'un polynôme $P(X) = aX^{2} + bX + X$ par $f^{-1}$ en effectuant le produit matriciel $M^{-1} \times \left( \begin{array}{c}a\\ b\\ c \end{array} \right)$. Il en résulte que :

$$
f^{-1} (a X^{2} + b X + c) = (a + b - 2 c) X^{2} + (2 a - b + 2 c) X - (2 a - b - c)
$$

Mise en œuvre : exercice 19.4 et exercice 19.5.

### Étude de l'endomorphisme canoniquement associée à une matrice carrée

Soit $A \in \mathcal{M}_{n}(\mathbb{K})$ une matrice carrée à coefficients dans $\mathbb{K}$. On note $f \in \mathcal{L}(\mathbb{K}^{n})$ l'endomorphisme de $\mathbb{K}^{n}$ canoniquement associé à $A$.

### Méthode 19.6.— Comment déterminer image, noyau et rang de f

## L13 p. 5, lignes 213-302
et par conséquent $\dim \mathcal{L}(E) = \dim (E)^2$.

<!-- p. 6 -->
### Chapitre 24. Représentation matricielle

### Coordonnées de l'image d'un vecteur

### Proposition 4

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie, munis respectivement de bases $\mathcal{B}_E$ et $\mathcal{B}_F$, ainsi que $u \in \mathcal{L}(E,F)$. Soit $(x,y) \in E \times F$. Si l'on note $A = \mathrm{Mat}_{\mathcal{B}_E,\mathcal{B}_F}(u)$, $X = \mathrm{Mat}_{\mathcal{B}_E}(x)$ et $Y = \mathrm{Mat}_{\mathcal{B}_F}(y)$, alors on a:

$$
Y = A X \Longleftrightarrow y = u (x).
$$

.Démonstration page 861

### Composition, inversibilité

### Proposition 5

Soit $E$, $F$ et $G$ trois $\mathbb{K}$ -espaces vectoriels de dimension finie, respectivement munis de bases $\mathcal{B}_{E}$, $\mathcal{B}_{F}$ et $\mathcal{B}_{G}$. Pour $u \in \mathcal{L}(E, F)$ et $v \in \mathcal{L}(F, G)$, on a :

$$
\operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{G}} (v \circ u) = \operatorname{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{G}} (v) \operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u).
$$

.Démonstration page 861

On en déduit le cas particulier où u et v sont des endomorphismes :

### Corollaire 6

Soit $\mathcal{B}$ une base de $E$. Pour tout $(u,v)\in\mathcal{L}(E)^{2}$, on a :

$$
\operatorname{Mat}_{\mathcal {B}} (v \circ u) = \operatorname{Mat}_{\mathcal {B}} (v) \operatorname{Mat}_{\mathcal {B}} (u).
$$

### Proposition 7

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de même dimension, munis respectivement de bases $\mathcal{B}_{E}$ et $\mathcal{B}_{F}$. Une application linéaire $u \in \mathcal{L}(E, F)$ est bijective si, et seulement si, la matrice $\mathrm{Mat}_{\mathcal{B}_{E}, \mathcal{B}_{F}}(u)$ est inversible, et l'on a alors :

$$
\left(\operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u)\right)^{-1} = \operatorname{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{E}} \left(u^{-1}\right).
$$

.Démonstration page 861

### Principe de démonstration.

- Si $u$ est bijective, traduire matriciellement les relations $u \circ u^{-1} = \mathrm{Id}_F$ et $u^{-1} \circ u = \mathrm{Id}_E$.

- Si la matrice $\operatorname{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)$ est inversible, considérer $v \in \mathcal{L}(F, E)$ telle que $\operatorname{Mat}_{\mathcal{B}_F, \mathcal{B}_E}(v)$ soit $\left(\operatorname{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)\right)^{-1}$.

### Corollaire 8

Soit $\mathcal{B}$ une base de $E$. Un endomorphisme $u \in \mathcal{L}(E)$ est bijectif si, et seulement si, la matrice $\operatorname{Mat}_{\mathcal{B}}(u)$ est inversible, et alors :

Exo 24.4

$$
\left(\operatorname{Mat}_{\mathcal {B}} (u)\right)^{-1} = \operatorname{Mat}_{\mathcal {B}} \left(u^{-1}\right).
$$

<!-- p. 7 -->
### Proposition 9

Notons $n = \dim E$. Soit $\mathcal{B}$ une base de $E$. Une famille $(x_1, \ldots, x_n)$ de $n$ vecteurs de $E$ est une base de $E$ si, et seulement si, la matrice $\mathrm{Mat}_{\mathcal{B}}(x_1, \ldots, x_n)$ est inversible.

Démonstration. La matrice $\operatorname{Mat}_{\mathcal{B}}(x_{1},\ldots,x_{n})$ est la matrice dans la base B de l'endomorphisme $u\in\mathcal{L}(E)$ qui transforme la base B en $(x_{1},\ldots,x_{n})$. La famille $(x_{1},\ldots,x_{n})$ est donc une base de E si, et seulement si, l'endomorphisme u est bijectif, ce qui, d'après le corollaire 8, équivaut à dire que la matrice $\operatorname{Mat}_{\mathcal{B}}(u)$, autrement dit $\operatorname{Mat}_{\mathcal{B}}(x_{1},\ldots,x_{n})$, est inversible. □

Ex. 9. On se place dans $\mathbb{K}^n$, dont on note $\mathcal{B}_0 = (e_1, \ldots, e_n)$ la base canonique. Justifions que la famille $\mathcal{F} = \left( \sum_{j \neq i} e_j \right)_{1 \leqslant i \leqslant n}$ est une base de $\mathbb{K}^n$. En notant $J \in \mathcal{M}_n(\mathbb{K})$ la matrice dont

tous les coefficients valent 1, la matrice de F dans la base $B_{0}$ est :

$$
\mathrm{Mat}_{\mathcal {B}_{0}} (\mathcal {F}) = J - I_{n}.
$$

On montre alors que cette matrice est inversible (cf. exercice 19.12 de la page 695), ce qui prouve que F est une base.

### II Application linéaire canoniquement associée, rang

### 1 Définitions

On rappelle l'identification de $\mathcal{M}_{n,1}(\mathbb{K})$ à $\mathbb{K}^n$. Ainsi, on pourra écrire le produit matriciel $AX$ avec $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $X \in \mathbb{K}^p$.

## L13 p. 7, lignes 317-349
\begin{array}{ccc} \mathbb {K}^{p} & \longrightarrow & \mathbb {K}^{n} \\ X & \longmapsto & A X. \end{array}
$$

- Lorsque la matrice $A$ est carrée $(n=p)$, son application linéaire canoniquement associée est un endomorphisme de $\mathbb{K}^{n}$. On parle alors de l'endomorphisme canoniquement associé à $A$.

<!-- p. 8 -->
### Chapitre 24. Représentation matricielle

Ex. 10. En considérant son endomorphisme canoniquement associé, calculons les puissances

positives de la matrice $J = \left( \begin{array}{cccc} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{array} \right)$.

Représentons de manière informelle la manière dont l'endomorphisme $u$ canoniquement associé à $J$ et ses itérés transforment la base canonique de $\mathbb{R}^{4}$, notée $(e_{1}, e_{2}, e_{3}, e_{4})$ :

$$
\begin{array}{ccccccccc} & u & & u & & u & & u \\ e_{1} & \mapsto & 0 & \mapsto & 0 & \mapsto & 0 & \mapsto & 0 \\ e_{2} & \mapsto & e_{1} & \mapsto & 0 & \mapsto & 0 & \mapsto & 0 \\ e_{3} & \mapsto & e_{2} & \mapsto & e_{1} & \mapsto & 0 & \mapsto & 0 \\ e_{4} & \mapsto & e_{3} & \mapsto & e_{2} & \mapsto & e_{1} & \mapsto & 0. \end{array}
$$

Cela se traduit matriciellement par :

$$
J^{2} = \left( \begin{array}{cccc} 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \qquad J^{3} = \left( \begin{array}{cccc} 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \qquad \text {puis} \qquad \forall n \geqslant 4 \quad J^{n} = 0.
$$

### Noyau, image et rang d'une matrice

Définition 6

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ ; notons $u$ l'application linéaire canoniquement associée à $A$.

## L13 p. 20, lignes 994-1060
$$
\forall j \in [ [ 1, p ] ] u (e_{j}) = \sum_{i = 1}^{n} a_{i, j} f_{i},
$$

autrement dit, il existe un unique antécédent $u$ de $A$ par $\varphi$. D'où la bijectivité de $\varphi$.

<!-- p. 21 -->
Proposition 4 Notons $p = \dim E$, $n = \dim F$, $\mathcal{B}_E = (e_1, \ldots, e_p)$ et $\mathcal{B}_F = (f_1, \ldots, f_n)$. Notons également $A = (a_{i,j})_{(i,j) \in [1,n] \times [1,p]}$, $X = (x_i)_{1 \leqslant i \leqslant p}$ et $Y = (y_i)_{1 \leqslant i \leqslant n}$. On a:

$$
\begin{array}{r l r} & & {u (x) = u \left(\sum_{j = 1}^{p} x_{j} e_{j}\right) = \sum_{j = 1}^{p} x_{j} u (e_{j}) = \sum_{j = 1}^{p} x_{j} \left(\sum_{i = 1}^{n} a_{i, j} f_{i}\right)} \\ & & {\qquad = \sum_{j = 1}^{p} \sum_{i = 1}^{n} x_{j} a_{i, j} f_{i} = \sum_{i = 1}^{n} \left(\sum_{j = 1}^{p} x_{j} a_{i, j}\right) f_{i}.} \end{array}
$$

Il apparaît alors que $\mathrm{Mat}_{\mathcal{B}_F}(u(x)) = AX$, et donc :

$$
Y = A X \Longleftrightarrow \operatorname{Mat}_{\mathcal {B}_{F}} (y) = \operatorname{Mat}_{\mathcal {B}_{F}} (u (x)) \Longleftrightarrow y = u (x).
$$

Proposition 5 Notons $\mathcal{B}_E = (e_1, \ldots, e_p)$, $\mathcal{B}_F = (f_1, \ldots, f_n)$ et $\mathcal{B}_G = (g_1, \ldots, g_q)$. Posons:

$$
A = \operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u); \quad B = \operatorname{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{G}} (v) \qquad \text { et } \qquad C = \operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{G}} (v \circ u).
$$

Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ des matrices $A$, $B$ et $C$ respectivement. Soit $k \in [[1,p]]$. On a, par définition des matrices $A$ et $B$, et par linéarité de $v$ :

$$
\begin{array}{l} (v \circ u) (e_{k}) = v \big (u (e_{k}) \big) = v \left(\sum_{j = 1}^{n} a_{j, k} f_{j}\right) = \sum_{j = 1}^{n} a_{j, k} v (f_{j}) \\ \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad = \sum_{j = 1}^{n} a_{j, k} \left(\sum_{i = 1}^{q} b_{i, j} g_{i}\right) \\ \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad = \sum_{j = 1}^{n} \sum_{i = 1}^{q} a_{j, k} b_{i, j} g_{i} = \sum_{i = 1}^{q} \left(\sum_{j = 1}^{n} b_{i, j} a_{j, k}\right) g_{i}. \end{array}
$$

Ainsi, le coefficient d'indice $(i,k)$ de la matrice C vaut $\sum_{j=1}^{n} b_{i,j} a_{j,k}$. Par définition du produit matriciel, cela prouve que C = BA.

Proposition 7 Notons $n = \dim E = \dim F$.

- Si $u$ est bijective, alors on a les deux relations suivantes :

$$
\mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{E}} (u^{-1}) = \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{F}} (u \circ u^{-1}) = \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{F}} (\mathrm{Id}_{F}) = I_{n}
$$

$$
\mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{E}} (u^{-1}) \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{E}} (u^{-1} \circ u) = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{E}} (\mathrm{Id}_{E}) = I_{n}
$$

ce qui prouve que $\operatorname{Mat}_{\mathcal{B}_{E},\mathcal{B}_{F}}(u)$ est inversible et que sa matrice inverse est $\operatorname{Mat}_{\mathcal{B}_{F},\mathcal{B}_{E}}(u^{-1})$

- Réciproquement, supposons $\operatorname{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)$ invertible. Considérons $v \in \mathcal{L}(F, E)$ dont la ma-trice dans les bases $\mathcal{B}_F$ et $\mathcal{B}_E$ est $\left(\operatorname{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)\right)^{-1}$. Alors les deux calculs :

$$
\mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{F}} (u \circ v) = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{E}} (v) = I_{n} = \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{F}} (\mathrm{Id}_{F})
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

## L14 p. 14, lignes 427-540
Alors :

$$
C = A + B \quad D = \lambda A
$$

Autrement dit : la matrice associée à la somme de deux applications linéaires est la somme des matrices (à condition de considérer la même base sur l'espace de départ pour les deux applications et la même base sur l'espace d'arrivée). Idem avec le produit par un scalaire.

Le plus important sera la composition des applications linéaires.

### Proposition 9.

Soient $f: E \to F$ et $g: F \to G$ deux applications linéaires et soient $\mathcal{B}$ une base de $E$, $\mathcal{B}'$ une base de $F$ et $\mathcal{B}''$ une base de $G$. Alors :

$$
\operatorname{Mat}_{\mathcal {B}, \mathcal {B}^{\prime \prime}} (g \circ f) = \operatorname{Mat}_{\mathcal {B}^{\prime}, \mathcal {B}^{\prime \prime}} (g) \times \operatorname{Mat}_{\mathcal {B}, \mathcal {B}^{\prime}} (f)
$$

Autrement dit, si on note :

$$
A = \operatorname{Mat}_{\mathscr {B}, \mathscr {B}^{\prime}} (f) \quad B = \operatorname{Mat}_{\mathscr {B}^{\prime}, \mathscr {B}^{\prime \prime}} (g) \quad C = \operatorname{Mat}_{\mathscr {B}, \mathscr {B}^{\prime \prime}} (g \circ f)
$$

Alors

$$
C = B \times A
$$

Autrement dit, à condition de bien choisir les bases, la matrice associée à la composition de deux applications linéaires est le produit des matrices associées à chacune d'elles, dans le même ordre.

En fait, le produit de matrices, qui semble compliqué au premier abord, est défini afin de correspondre à la composition des applications linéaires.

Démonstration. Posons $p = \dim(E)$ et $\mathcal{B} = (e_1, \ldots, e_p)$ une base de $E$ ; $n = \dim F$ et $\mathcal{B}' = (f_1, \ldots, f_n)$ une base de $F$ ; $q = \dim G$ et $\mathcal{B}'' = (g_1, \ldots, g_q)$ une base de $G$. Écrivons $A = \text{Mat}_{\mathcal{B}, \mathcal{B}'}(f) = (a_{ij}) \in M_{n,p}(\mathbb{K})$ la matrice de $f$, $B = \text{Mat}_{\mathcal{B}', \mathcal{B}''}(g) = (b_{ij}) \in M_{q,n}(\mathbb{K})$ la matrice de $g$, $C = \text{Mat}_{\mathcal{B}, \mathcal{B}''}(g \circ f) = (c_{ij}) \in M_{q,p}(\mathbb{K})$ la matrice de $g \circ f$.

On a

$$
\begin{array}{r c l} (g \circ f) (e_{1}) & = & g \big (f (e_{1}) \big) \\ & = & g (a_{11} f_{1} + \dots + a_{n 1} f_{n}) \\ & = & a_{11} g (f_{1}) + \dots + a_{n 1} g (f_{n}) \\ & = & a_{11} \bigg (b_{11} g_{1} + \dots + b_{q 1} g_{q} \bigg) + \dots + a_{n 1} \bigg (b_{1 n} g_{1} + \dots + b_{q n} g_{q} \bigg) \end{array}
$$

Ainsi, la première colonne de $C = \mathrm{Mat}_{\mathcal{B},\mathcal{B}''}(g \circ f)$ est

$$
\left( \begin{array}{c} a_{11} b_{11} + \dots + a_{n 1} b_{1 n} \\ a_{11} b_{21} + \dots + a_{n 1} b_{2 n} \\ \vdots \\ a_{11} b_{q 1} + \dots + a_{n 1} b_{q n} \end{array} \right).
$$

<!-- p. 15 -->
Mais ceci est aussi la première colonne de la matrice BA. En faisant la même chose avec les autres colonnes, on remarque que $C = \text{Mat}_{\mathcal{B}, \mathcal{B}''}(g \circ f)$ et BA sont deux matrices ayant leurs colonnes égales. On a donc bien l'égalité cherchée.

### Exemple 13.

On considère deux applications linéaires: $f: \mathbb{R}^2 \to \mathbb{R}^3$ et $g: \mathbb{R}^3 \to \mathbb{R}^2$. On pose $E = \mathbb{R}^2$, $F = \mathbb{R}^3$, $G = \mathbb{R}^2$ avec $f: E \to F$, $g: F \to G$. On se donne des bases: $\mathcal{B} = (e_1, e_2)$ une base de $E$, $\mathcal{B}' = (f_1, f_2, f_3)$ une base de $F$, et $\mathcal{B}'' = (g_1, g_2)$ une base de $G$.

On suppose connues les matrices de $f$ et $g$ :

$$
A = \operatorname{Mat}_{\mathcal {B}, \mathcal {B}^{\prime}} (f) = \left( \begin{array}{cc} 1 & 0 \\ 1 & 1 \\ 0 & 2 \end{array} \right) \in M_{3, 2} \qquad B = \operatorname{Mat}_{\mathcal {B}^{\prime}, \mathcal {B}^{\prime \prime}} (g) = \left( \begin{array}{ccc} 2 & -1 & 0 \\ 3 & 1 & 2 \end{array} \right) \in M_{2, 3}
$$

Calculons la matrice associée à $g \circ f: E \to G$, $C = \operatorname{Mat}_{\mathcal{B}, \mathcal{B}''}(g \circ f)$, de deux façons différentes.

1. Première méthode. Revenons à la définition de la matrice de l'application linéaire $g \circ f$. Il s'agit d'exprimer l'image des vecteurs de la base de départ $\mathcal{B}$ dans la base d'arrivée $\mathcal{B}''$. C'est-à-dire qu'il faut exprimer $g \circ f(e_j)$ dans la base $(g_1, g_2)$.

- Calcul des $f(e_j)$. On sait par définition de la matrice $A$ que $f(e_1)$ correspond au premier vecteur colonne : plus précisément, $f(e_1) = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}_{\mathcal{B}'} = 1f_1 + 1f_2 + 0f_3 = f_1 + f_2$.

De même, $f(e_2) = \begin{pmatrix} 0 \\ 1 \\ 2 \end{pmatrix}_{\mathcal{B}'} = 0f_1 + 1f_2 + 2f_3 = f_2 + 2f_3$.

- Calcul des $g(f_j)$. Par définition, $g(f_j)$ correspond à la $j$ -ème colonne de la matrice $B$ :

$$
\begin{array}{r l} & {-g (f_{1}) = \binom {2} {3}_{\mathcal {B}^{\prime \prime}} = 2 g_{1} + 3 g_{2}} \\ & {-g (f_{2}) = \binom {-1} {1}_{\mathcal {B}^{\prime \prime}} = -g_{1} + g_{2}} \\ & {-g (f_{3}) = \binom {0} {2}_{\mathcal {B}^{\prime \prime}} = 2 g_{2}} \end{array}
$$

- Calcul des $g \circ f(e_j)$. Pour cela on combine les deux séries de calculs précédents :

$$
g \circ f (e_{1}) = g (f_{1} + f_{2}) = g (f_{1}) + g (f_{2}) = (2 g_{1} + 3 g_{2}) + (-g_{1} + g_{2}) = g_{1} + 4 g_{2}
$$

$$
g \circ f (e_{2}) = g (f_{2} + 2 f_{3}) = g (f_{2}) + 2 g (f_{3}) = (-g_{1} + g_{2}) + 2 (2 g_{2}) = -g_{1} + 5 g_{2}
$$

- Calcul de la matrice $C = \text{Mat}_{\mathcal{B}, \mathcal{B}''}(g \circ f)$ : cette matrice est composée des vecteurs $g \circ f(e_j)$ exprimés dans la base $\mathcal{B}''$. Comme

$$
g \circ f (e_{1}) = g_{1} + 4 g_{2} = \binom{1}{4}_{\mathcal {B}^{\prime \prime}} \quad g \circ f (e_{2}) = -g_{1} + 5 g_{2} = \binom{-1}{5}_{\mathcal {B}^{\prime \prime}}
$$

alors

$$
C = \left( \begin{array}{cc} 1 & -1 \\ 4 & 5 \end{array} \right)
$$

On trouve bien une matrice de taille $2 \times 2$ (car l'espace de départ et d'arrivée de $g \circ f$ est $R^{2}$ ).

2. Deuxième méthode. Utilisons le produit de matrices : on sait que C = BA. Donc

$$
\mathrm{Mat}_{\mathcal {B}, \mathcal {B}^{\prime \prime}} (g \circ f) = C = B \times A = \left( \begin{array}{ccc} 2 & -1 & 0 \\ 3 & 1 & 2 \end{array} \right) \times \left( \begin{array}{cc} 1 & 0 \\ 1 & 1 \\ 0 & 2 \end{array} \right) = \left( \begin{array}{cc} 1 & -1 \\ 4 & 5 \end{array} \right)
$$

Cet exemple met bien en évidence le gain, en termes de quantité de calculs, réalisé en passant par l'intermédiaire des matrices.

<!-- p. 16 -->
### 3.3. Matrice d'un endomorphisme

Dans cette section, on étudie le cas où l'espace de départ et l'espace d'arrivée sont identiques : $f:E\to E$ est un endomorphisme. Si $\dim E=n$, alors chaque matrice associée à $f$ est une matrice carrée de taille $n\times n$. Deux situations :

- Si on choisit la même base $\mathcal{B}$ au départ et à l'arrivée, alors on note simplement $\mathrm{Mat}_{\mathcal{B}}(f)$ la matrice associée à $f$.

## L14 p. 16, lignes 549-652
- Cas d'une symétrie centrale $s: E \to E$, $s(x) = -x: \mathrm{Mat}_{\mathcal{B}}(s) = -I_n$.

- Cas de $r_{\theta} : \mathbb{R}^2 \longrightarrow \mathbb{R}^2$ la rotation d'angle $\theta$, centrée à l'origine, dans l'espace vectoriel $\mathbb{R}^2$ muni de la base canonique $\mathcal{B}$. Alors $r_{\theta}(x, y) = (x \cos \theta - y \sin \theta, x \sin \theta + y \cos \theta)$. On a

$$
\operatorname{Mat}_{\mathscr {B}} (r_{\theta}) = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right).
$$

Dans le cas particulier de la puissance d'un endomorphisme de E, nous obtenons :

### Corollaire 1.

Soient $E$ un espace vectoriel de dimension finie et $\mathcal{B}$ une base de $E$. Soit $f:E\to E$ une application linéaire. Alors, quel que soit $p\in\mathbb{N}$ :

$$
\operatorname{Mat}_{\mathcal {B}} (f^{p}) = \left(\operatorname{Mat}_{\mathcal {B}} (f)\right)^{p}
$$

Autrement dit, si A est la matrice associée à f, alors la matrice associée à $f^{p} = \underbrace{f \circ f \circ \cdots \circ f}_{p \text{occurrences}}$ est $A^{p} = A \times A \times \cdots \times A$. La démonstration est une récurrence sur p en utilisant la proposition 9.

$$
\underbrace {A \times A \times \cdots \times A}_{p \text { facteurs }}.
$$

### Exemple 15.

Soit $r_{\theta}$ la matrice de la rotation d'angle $\theta$ dans $\mathbb{R}^{2}$. La matrice de $r_{\theta}^{p}$ est :

$$
\operatorname{Mat}_{\mathscr {B}} (r_{\theta}^{p}) = \big (\operatorname{Mat}_{\mathscr {B}} (r_{\theta}) \big)^{p} = \left( \begin{array}{cc} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{array} \right)^{p}
$$

Un calcul par récurrence montre ensuite que

$$
\mathrm{Mat}_{\mathcal {B}} (r_{\theta}^{p}) = \left( \begin{array}{cc} \cos (p \theta) & -\sin (p \theta) \\ \sin (p \theta) & \cos (p \theta) \end{array} \right),
$$

ce qui est bien la matrice de la rotation d'angle $p\theta$ : composer p fois la rotation d'angle $\theta$ revient à effectuer une rotation d'angle $p\theta$.

### 3.4. Matrice d'un isomorphisme

Passons maintenant aux isomorphismes. Rappelons qu'un isomorphisme $f:E\to F$ est une application linéaire bijective. Nous avons vu que cela entraîne $\dim E=\dim F$.

Théorème 5 (Caractérisation de la matrice d'un isomorphisme).

Soient E et F deux K-espaces vectoriels de même dimension finie. Soit $f : E \to F$ une application linéaire.

<!-- p. 17 -->
Soient $\mathcal{B}$ une base de $E$, $\mathcal{B}'$ une base de $F$ et $A = \operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$.

1. $f$ est bijective si et seulement si la matrice $A$ est inversible. Autrement dit, $f$ est un isomorphisme si et seulement si sa matrice associée $\operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$ est inversible.

2. De plus, si $f: E \to F$ est bijective, alors la matrice de l'application linéaire $f^{-1}: F \to E$ est la matrice $A^{-1}$. Autrement dit, $\operatorname{Mat}_{\mathcal{B}', \mathcal{B}}(f^{-1}) = \left(\operatorname{Mat}_{\mathcal{B}, \mathcal{B}'}(f)\right)^{-1}$.

Voici le cas particulier très important d'un endomorphisme $f: E \to E$ où $E$ est muni de la même base $\mathcal{B}$ au départ et à l'arrivée et $A = \operatorname{Mat}_{\mathcal{B}}(f)$.

### Corollaire 2.

- $f$ est bijective si et seulement si $A$ est inversible.

- Si $f$ est bijective, alors la matrice associée à $f^{-1}$ dans la base $\mathcal{B}$ est $A^{-1}$.

Autrement dit : $\mathrm{Mat}_{\mathcal{B}}(f^{-1}) = \left(\mathrm{Mat}_{\mathcal{B}}(f)\right)^{-1}$.

### Exemple 16.

Soient $r: \mathbb{R}^2 \to \mathbb{R}^2$ la rotation d'angle $\frac{\pi}{6}$ (centrée à l'origine) et $s$ la réflexion par rapport à l'axe ( $y = x$ ). Quelle est la matrice associée à $(s \circ r)^{-1}$ dans la base canonique $\mathcal{B}$ ?

- Pour $\theta = \frac{\pi}{6}$, on trouve la matrice $A = \operatorname{Mat}_{\mathcal{B}}(r) = \begin{pmatrix} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{pmatrix} = \begin{pmatrix} \frac{\sqrt{3}}{2} & -\frac{1}{2} \\ \frac{1}{2} & \frac{\sqrt{3}}{2} \end{pmatrix}$.

- La matrice associée à la réflexion est $B = \text{Mat}_{\mathscr{B}}(s) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$.

- La matrice de $s \circ r$ est $B \times A = \left( \begin{array}{cc}\frac{1}{2} & \frac{\sqrt{3}}{2}\\ \frac{\sqrt{3}}{2} & -\frac{1}{2} \end{array} \right)$.

- La matrice de $(s \circ r)^{-1}$ est $(BA)^{-1} = \left( \begin{array}{cc}\frac{1}{2} & \frac{\sqrt{3}}{2}\\ \frac{\sqrt{3}}{2} & -\frac{1}{2} \end{array} \right)^{-1} = \left( \begin{array}{cc}\frac{1}{2} & \frac{\sqrt{3}}{2}\\ \frac{\sqrt{3}}{2} & -\frac{1}{2} \end{array} \right)$. On aurait aussi pu calculer ainsi: $(BA)^{-1} = A^{-1}B^{-1} = \dots$

- On note que $(BA)^{-1} = BA$ ce qui, en termes d'applications linéaires, signifie que $(s \circ r)^{-1} = s \circ r$. Autrement dit, $s \circ r$ est son propre inverse.

Preuve du théorème 5. On note $A = \operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$.

- Si $f$ est bijective, notons $B = \operatorname{Mat}_{\mathcal{B}', \mathcal{B}}(f^{-1})$. Alors par la proposition 9 on sait que

$$
B A = \operatorname{Mat}_{\mathscr {B}^{\prime}, \mathscr {B}} (f^{-1}) \times \operatorname{Mat}_{\mathscr {B}, \mathscr {B}^{\prime}} (f) = \operatorname{Mat}_{\mathscr {B}, \mathscr {B}} (f^{-1} \circ f) = \operatorname{Mat}_{\mathscr {B}, \mathscr {B}} (\mathrm{id}_{E}) = I.
$$

De même $AB = I$. Ainsi $A = \operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$ est inversible et son inverse est $B = \operatorname{Mat}_{\mathcal{B}',\mathcal{B}}(f^{-1})$.

- Réciproquement, si $A = \operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$ est une matrice inversible, notons $B = A^{-1}$. Soit $g: F \to E$ l'application linéaire telle que $B = \operatorname{Mat}_{\mathcal{B}',\mathcal{B}}(g)$. Alors, toujours par la proposition 9 :

$$
\operatorname{Mat}_{\mathscr {B}, \mathscr {B}} (g \circ f) = \operatorname{Mat}_{\mathscr {B}^{\prime}, \mathscr {B}} (g) \times \operatorname{Mat}_{\mathscr {B}, \mathscr {B}^{\prime}} (f) = B A = I
$$

Donc la matrice de $g \circ f$ est l'identité, ce qui implique $g \circ f = id_{E}$. De même $f \circ g = id_{F}$. Ainsi f est bijective (et sa bijection réciproque est g).

### Mini-exercices.

1. Calculer la matrice associée aux applications linéaires $f_{i}: R^{2} \to R^{2}$ dans la base canonique :

(a) $f_{1}$ la symétrie par rapport à l'axe (Oy),

(b) $f_{2}$ la symétrie par rapport à l'axe (y = x),

## L14 p. 18, lignes 677-760
$$
x = x_{1} e_{1} + x_{2} e_{2} + \dots + x_{p} e_{p}.
$$

La matrice des coordonnées de $x$ est un vecteur colonne, noté $\operatorname{Mat}_{\mathcal{B}}(x)$ ou encore $\left( \begin{array}{c}x_{1}\\ x_{2}\\ \vdots \\ x_{p} \end{array} \right)_{\mathcal{B}}$.

Dans $\mathbb{R}^p$, si $\mathcal{B}$ est la base canonique, alors on note simplement $\left( \begin{array}{c}x_1\\ x_2\\ \vdots \\ x_p \end{array} \right)$ en omettant de mentionner la base.

Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie et $f:E\to F$ une application linéaire. Le but de ce paragraphe est de traduire l'égalité vectorielle $y=f(x)$ par une égalité matricielle. Soient $\mathcal{B}$ une base de $E$ et $\mathcal{B}'$ une base de $F$.

Proposition 10.

- Soit $A = \operatorname{Mat}_{\mathcal{B},\mathcal{B}'}(f)$.

- Pour $x \in E$, notons $X = \mathrm{Mat}_{\mathcal{B}}(x) = \begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_p \end{pmatrix}_{\mathcal{B}}$.

- Pour $y \in F$, notons $Y = \mathrm{Mat}_{\mathcal{B}'}(y) = \begin{pmatrix} y_1 \\ y_2 \\ \vdots \\ y_n \end{pmatrix}_{\mathcal{B}'}$.

Alors, si $y = f(x)$, on a

$$
Y = A X
$$

$Y = AX$

Autrement dit :

$$
\operatorname{Mat}_{\mathcal {B}^{\prime}} (f (x)) = \operatorname{Mat}_{\mathcal {B}, \mathcal {B}^{\prime}} (f) \times \operatorname{Mat}_{\mathcal {B}} (x)
$$

Démonstration.

- On pose $\mathcal{B} = (e_1, \ldots, e_p)$, $\mathcal{B}' = (f_1, f_2, \ldots, f_n)$, $A = (a_{i,j}) = \mathrm{Mat}_{\mathcal{B}, \mathcal{B}'}(f)$ et $X = \mathrm{Mat}_{\mathcal{B}}(x) = \begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_p \end{pmatrix}$.

- On a

$$
f (x) = f \left(\sum_{j = 1}^{p} x_{j} e_{j}\right) = \sum_{j = 1}^{p} x_{j} f (e_{j}) = \sum_{j = 1}^{p} x_{j} \left(\sum_{i = 1}^{n} a_{i, j} f_{i}\right).
$$

<!-- p. 19 -->
En utilisant la commutativité de K, on a

$$
f (x) = \left(\sum_{j = 1}^{p} a_{1, j} x_{j}\right) f_{1} + \dots + \left(\sum_{j = 1}^{p} a_{n, j} x_{j}\right) f_{n}.
$$

- La matrice colonne des coordonnées de $y = f(x)$ dans la base $(f_1, f_2, \ldots, f_n)$ est $\begin{pmatrix} \sum_{j=1}^{p} a_{1,j} x_j \\ \sum_{j=1}^{p} a_{2,j} x_j \\ \vdots \\ \sum_{j=1}^{p} a_{n,j} x_j \end{pmatrix}$.

- Ainsi la matrice $Y = \mathrm{Mat}_{\mathcal{B}'}(f(x)) = \begin{pmatrix} \sum_{j=1}^{p} a_{1,j} x_j \\ \sum_{j=1}^{p} a_{2,j} x_j \\ \vdots \\ \sum_{j=1}^{p} a_{n,j} x_j \end{pmatrix}$ n'est autre que $A\begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_p \end{pmatrix}$.

### Exemple 17.

Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension 3 et $\mathcal{B} = (e_1, e_2, e_3)$ une base de $E$. Soit $f$ l'endomorphisme de $E$ dont la matrice dans la base $\mathcal{B}$ est égale à

$$
A = \operatorname{Mat}_{\mathcal {B}} (f) = \left( \begin{array}{ccc} 1 & 2 & 1 \\ 2 & 3 & 1 \\ 1 & 1 & 0 \end{array} \right).
$$

On se propose de déterminer le noyau de f et l'image de f.

Les éléments $x$ de $E$ sont des combinaisons linéaires de $e_1$, $e_2$ et $e_3: x = x_1 e_1 + x_2 e_2 + x_3 e_3$. On a

$$
\begin{array}{r l} {x \in \mathrm{Ker} f} & {\Longleftrightarrow f (x) = 0_{E} \Longleftrightarrow \mathrm{Mat}_{\mathcal {B}} \big (f (x) \big) = \left( \begin{array}{l} 0 \\ 0 \\ 0 \end{array} \right)} \\ & {\Longleftrightarrow A X = \left( \begin{array}{l} 0 \\ 0 \\ 0 \end{array} \right) \Longleftrightarrow A \left( \begin{array}{l} x_{1} \\ x_{2} \\ x_{3} \end{array} \right) = \left( \begin{array}{l} 0 \\ 0 \\ 0 \end{array} \right)} \\ & {\Longleftrightarrow \left\{ \begin{array}{l l l l l l} x_{1} & + & 2 x_{2} & + & x_{3} & = & 0 \\ 2 x_{1} & + & 3 x_{2} & + & x_{3} & = & 0 \\ x_{1} & + & x_{2} & & & = & 0 \end{array} \right.} \end{array}
$$

On résout ce système par la méthode du pivot de Gauss. On trouve

$$
\begin{array}{c} \text {Ker} f = \left\{x_{1} e_{1} + x_{2} e_{2} + x_{3} e_{3} \in E \mid x_{1} + 2 x_{2} + x_{3} = 0 \text {et} x_{2} + x_{3} = 0 \right\} \\ = \left\{\binom{t}{-t} \mid t \in \mathbb {K} \right\} = \text {Vect} \left(\binom{1}{-1}_{\mathcal {B}}\right) \end{array}
$$

Le noyau est donc de dimension 1. Par le théorème du rang, l'image Im f est de dimension 2. Les deux premiers vecteurs de la matrice A étant linéairement indépendants, ils engendrent Im f : Im f = Vect $\left(\begin{pmatrix}1\\ 2\\ 1\end{pmatrix}_{\mathcal{B}},\begin{pmatrix}2\\ 3\\ 1\end{pmatrix}_{\mathcal{B}}\right)$.

### 4.2. Matrice de passage d'une base à une autre

Soit E un espace vectoriel de dimension finie n. On sait que toutes les bases de E ont n éléments.

### Définition 5.

Soit B une base de E. Soit $B'$ une autre base de E.

## L15 p. 2, lignes 51-241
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

Démonstration Introduisons les vecteurs de $\mathcal{B}$ et $\mathcal{C}$, ainsi que les coordonnées de $x$ dans $\mathcal{B}$ et la matrice de $u$ dans les bases $\mathcal{B}$ et $\mathcal{C}: \quad \mathcal{B} = (e_1, \ldots, e_p)$, $\quad \mathcal{C} = (f_1, \ldots, f_n)$, $X = \text{Mat}_{\mathcal{B}}(x)$ et $U = \text{Mat}_{\mathcal{B}, \mathcal{C}}(u)$.

$$
u (x) = u \left(\sum_{j = 1}^{p} x_{j} e_{j}\right) = \sum_{j = 1}^{p} x_{j} u \left(e_{j}\right) = \sum_{j = 1}^{p} x_{j} \sum_{i = 1}^{n} u_{i j} f_{i} = \sum_{i = 1}^{n} \left(\sum_{j = 1}^{p} u_{i j} x_{j}\right) f_{i},
$$

donc les coordonnées de $u(x)$ dans $\mathcal{C}$ sont $\left(\sum_{j=1}^{p} u_{1j} x_j, \ldots, \sum_{j=1}^{p} u_{nj} x_j\right)$, i.e. le produit $\operatorname{Mat}_{\mathcal{B}, \mathcal{C}}(u) \times \operatorname{Mat}_{\mathcal{B}}(x)$.

Exemple On note $f$ l'endomorphisme de $\mathbb{R}_2[X]$ de matrice $A = \begin{pmatrix} 3 & 3 & 6 \\ 0 & 1 & 2 \\ 0 & 2 & 4 \end{pmatrix}$ dans la base canonique.

Alors $\operatorname{Im} f = \operatorname{Vect}(1, 2X^2 + X)$ et $\operatorname{Ker} f = \operatorname{Vect}(X^2 - 2X)$.

Démonstration Pour commencer :

$$
\operatorname{Im} f = \operatorname{Vect} (f (1), f (X), f (X^{2})) = \operatorname{Vect} (3, 2 X^{2} + X + 3, 4 X^{2} + 2 X + 6) = \operatorname{Vect} (1, 2 X^{2} + X + 3) = \operatorname{Vect} (1, 2 X^{2} + X).
$$

Ensuite, pour tout $P = aX^{2} + bX + c \in R_{2}[X]$ : $P \in \operatorname{Ker} f \quad \Longleftrightarrow \quad f(P) = 0 \quad \Longleftrightarrow \quad \begin{pmatrix} 3 & 3 & 6 \\ 0 & 1 & 2 \\ 0 & 2 & 4 \end{pmatrix} \begin{pmatrix} c \\ b \\ a \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}$

$$
\Longleftrightarrow \quad \left\{ \begin{array}{r c l r c l} 3 c & + & 3 b & + & 6 a & = & 0 \\ & & b & + & 2 a & = & 0 \\ & & 2 b & + & 4 a & = & 0 \end{array} \right. \qquad \stackrel {{L_{1} \leftarrow L_{1} - 3 L_{2}}} {{\Longleftrightarrow}} \qquad c = 0 \quad \text {et} \quad b = -2 a \qquad \Longleftrightarrow \qquad P = a X^{2} - 2 a X.
$$

Conclusion : $\operatorname{Ker} f = \operatorname{Vect}(X^{2} - 2X)$. On pouvait aussi commencer par calculer KerA, qui habite dans $R^{3}$, puis le transporter dans $R_{2}[X]$ pour obtenir Ker f. Concrètement :

$$
\operatorname{Ker} A = \operatorname{Ker} \left( \begin{array}{ccc} 3 & 0 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{array} \right) \begin{array}{l} L_{1} \leftarrow L_{1} - 3 L_{2} \\ L_{3} \leftarrow L_{3} - 2 L_{2} \end{array} = \Big \{(x, y, z) \in \mathbb {R}^{3} | 3 x = 0 \text {et} y + 2 z = 0 \Big \} = \operatorname{Vect} \big ((0,-2, 1) \big),
$$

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

$$
\operatorname{Mat}_{\mathscr {B}, \mathscr {D}} (v \circ u) \times \operatorname{Mat}_{\mathscr {B}} (e_{j}) = \operatorname{Mat}_{\mathscr {D}} (v \circ u (e_{j})) = \operatorname{Mat}_{\mathscr {C}, \mathscr {D}} (v) \times \operatorname{Mat}_{\mathscr {C}} (u (e_{j})) = \operatorname{Mat}_{\mathscr {C}, \mathscr {D}} (v) \times \operatorname{Mat}_{\mathscr {B}, \mathscr {C}} (u) \times \operatorname{Mat}_{\mathscr {B}} (e_{j}),
$$

$$
j^{\text { èmes }}
$$

mais $\mathrm{Mat}_{\mathcal{B}}(e_j)$ est le $j^{\text{ème}}$ vecteur de la base canonique de $\mathbb{K}^n$, donc $\mathrm{Mat}_{\mathcal{B},\mathcal{D}}(v\circ u)$ et $\mathrm{Mat}_{\mathcal{C},\mathcal{D}}(v)\times \mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u)$

$$
j \in [ [ 1, n ] ]
$$

ont les mêmes $j$-èmes colonnes, et ce pour tout $j\in[[1,n]]$. Bref :

$$
\operatorname{Mat}_{\mathscr {B}, \mathscr {D}} (\nu \circ u) = \operatorname{Mat}_{\mathscr {C}, \mathscr {D}} (\nu) \times \operatorname{Mat}_{\mathscr {B}, \mathscr {C}} (u).
$$

(iii) Si $u$ est bijective et si on pose $n = \dim F$, alors $\mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u) \times \mathrm{Mat}_{\mathcal{C},\mathcal{B}}(u^{-1}) = \mathrm{Mat}_{\mathcal{C}}(\mathrm{Id}_F) = I_n$, donc $\mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u)$ est inversible d'inverse $\mathrm{Mat}_{\mathcal{C},\mathcal{B}}(u^{-1})$.

Réciproquement, si $A = \text{Mat}_{\mathcal{B},\mathcal{C}}(u)$ est inversible, notons $v$ l'unique application linéaire de $F$ dans $E$ pour laquelle $\text{Mat}_{\mathcal{C},\mathcal{B}}(v) = A^{-1}$. Aussitôt $\text{Mat}_{\mathcal{B}}(v \circ u) = \text{Mat}_{\mathcal{C},\mathcal{B}}(v) \times \text{Mat}_{\mathcal{B},\mathcal{C}}(u) = A^{-1}A = I_n$, et de même $\text{Mat}_{\mathcal{C}}(u \circ v) = I_n$, donc $v \circ u = \text{Id}_E$ et $u \circ v = \text{Id}_F$, autrement dit $u$ est bijective de $E$ sur $F$.

Exemple L'endomorphisme $f$ de $\mathbb{R}_3[X]$ dont la matrice dans la base canonique de $\mathbb{R}_3[X]$ est $A = \begin{pmatrix} 0 & 0 & 1 & -1 \\ -1 & 1 & 1 & -1 \\ 0 & 2 & 1 & -2 \\ -1 & 2 & 1 & -2 \end{pmatrix}$ est la symétrie par rapport à $\operatorname{Vect}(X^3 + X^2 + X, X^2 + 1)$ parallèlement à $\operatorname{Vect}(X^3 + X + 1, X^3 + X^2)$.

Démonstration

- Par définition, $f$ est linéaire. Montrer que c'est une symétrie revient donc à montrer que $f^2 = \mathrm{Id}_{\mathbb{R}_3[X]}$, ou encore matriciellement que $A^2 = I_4$ — ce qui est très facile à vérifier.

- Étudions le sous-espace vectoriel $\operatorname{Ker}\left(\omega -\operatorname{Id}_{\mathbb{R}_3[X]}\right)$ de $\mathbb{R}_3[X]$ par rapport auquel $\omega$ est une symétrie. Pour commencer : $(1,0,1,1)$ (1,0,1,1)

$$
\operatorname{Ker} \left(A - I_{4}\right) = \operatorname{Ker} \left( \begin{array}{cccc} - 1 & 0 & 1 & -1 \\ -1 & 0 & 1 & -1 \\ 0 & 2 & 0 & -2 \\ -1 & 2 & 1 & -3 \end{array} \right) = \operatorname{Ker} \left( \begin{array}{cccc} - 1 & 0 & 1 & -1 \\ -1 & 0 & 1 & -1 \\ 0 & 2 & 0 & -2 \\ -1 & 0 & 1 & -1 \end{array} \right) \quad L_{4} \gets L_{4} - L_{3} \quad = \operatorname{Ker} \left( \begin{array}{cccc} - 1 & 0 & 1 & -1 \\ 0 & 2 & 0 & -2 \end{array} \right)
$$

$$
= \left\{(x, y, z, t) \in \mathbb {R}^{4} \mid x = z - t \text {et} y = t \right\} = \left\{(z - t, t, z, t) \mid z, t \in \mathbb {R} \right\} = \operatorname{Vect} ((1, 0, 1, 0), (-1, 1, 0, 1)).
$$

donc $\operatorname{Ker}\left(f - \operatorname{Id}_{\mathbb{R}_3[X]}\right) = \operatorname{Vect}\left(X^2 + 1, X^3 + X - 1\right)$ après réincarnation dans $\mathbb{R}_3[X]$ — attention à l'ordre des vecteurs de la base canonique!

- On montre de même que $\operatorname{Ker}\left(f + \operatorname{Id}_{\mathbb{R}_3[X]}\right) = \operatorname{Vect}\left(X^3 + X + 1, X^3 + X^2\right)$.

Définition-théorème (Condition nécessaire et suffisante d'inversibilité d'une matrice de Vandermonde) Soient $x_{1},\ldots ,x_{n}\in \mathbb{K}$. $\left( \begin{array}{ccccc}1 & x_1 & x_1^2 & \dots & x_1^{n - 1} \end{array} \right)$

$x_{1},\ldots ,x_{n}\in \mathbb{K}.$ On appelle matrice de Vandermonde de $x_{1},\ldots ,x_{n}$ la matrice carrée $\left(x_i^{j - 1}\right)_{1\leqslant i,j\leqslant n} = \left( \begin{array}{ccccc}1 & x_1 & x_1^2 & \dots & x_1^{n - 1}\\ 1 & x_2 & x_2^2 & \dots & x_2^{n - 1}\\ \vdots & \vdots & \vdots & & \vdots \\ 1 & x_n & x_n^2 & \dots & x_n^{n - 1} \end{array} \right),$ qui est inversible si et seulement si les scalaires $x_{1},\ldots ,x_{n}$ sont distincts.

### Démonstration

- Si deux des scalaires $x_{1},\ldots,x_{n}$ sont égaux, leur matrice de Vandermonde possède deux lignes égales, donc n'est pas inversible.

- Réciproquement, supposons $x_1, \ldots, x_n$ distincts et notons $\varphi$ l'application linéaire $P \longmapsto (P(x_1), \ldots, P(x_n))$ de $\mathbb{K}_{n-1}[X]$ dans $\mathbb{K}^n$. Cette application est injective car pour tout $P \in \operatorname{Ker} \varphi$, $P$ admet $x_1, \ldots, x_n$ pour racines distinctes alors qu'il est de degré au plus $n-1$, donc $P = 0$. Comme $\dim \mathbb{K}_{n-1}[X] = n = \dim \mathbb{K}^n$, cette injectivité fait de $\varphi$ un isomorphisme de $\mathbb{K}_{n-1}[X]$ sur $\mathbb{K}^n$.

En particulier, la matrice de $\varphi$ dans la base canonique de $\mathbb{K}_{n-1}[X]$ au départ et la base canonique de $\mathbb{K}^n$ à l'arrivée est inversible d'après le théorème précédent et on conclut en observant que cette matrice est exactement la matrice de Vandermonde de $x_1, \ldots, x_n$.

<!-- p. 4 -->
Quelques mots à présent sur l'interprétation géométrique des blocs qu'on peut lire sur une matrice d'application linéaire. Soient $E$ un $\mathbb{K}$ -espace vectoriel, $F$ et $G$ deux sous-espaces vectoriels supplémentaires de $E$ de dimensions respectives $p$ et $q$ et $\mathcal{B} = (e_1, \ldots, e_{p+q})$ une base de $E$ adaptée à la décomposition $E = F \oplus G$. Pour rappel, cela signifie que $(e_1, \ldots, e_p)$ est une base de $F$ et $(e_{p+1}, \ldots, e_{p+q})$ une base de $G$.

Soit $u \in \mathcal{L}(E)$. La matrice de $u$ dans $\mathcal{B}$ s'écrit $\operatorname{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} A & C \\ B & D \end{pmatrix}$ avec $A \in \mathcal{M}_p(\mathbb{K})$, $B \in \mathcal{M}_{q,p}(\mathbb{K})$, $C \in \mathcal{M}_{p,q}(\mathbb{K})$ et $D \in \mathcal{M}_q(\mathbb{K})$.

- À quelle condition a-t-on $A = 0$ et $B = 0$ ? $\quad A = 0$ et $B = 0 \iff \forall j \in [1, p]$, $u(e_j) = 0_F$

$$
\Longleftrightarrow \quad \forall j \in [ [ 1, p ] ], \quad e_{j} \in \mathrm{Ker} u \quad \Longleftrightarrow \quad F \subset \mathrm{Ker} u.
$$

- À quelle condition a-t-on $B = 0$ et $D = 0$ ? $\quad B = 0$ et $D = 0 \iff \forall j \in [[1, p + q]]$, $u(e_j) \in F$

$$
\Longleftrightarrow \quad \operatorname{Im} u \subset F.
$$

- À quelle condition a-t-on $B = 0$ ? $\quad B = 0 \iff \forall j \in [1, p]$, $u(e_j) \in F$

$$
\Longleftrightarrow \quad \forall x \in F, \quad u (x) \in F \quad \Longleftrightarrow \quad F \text { est stable par } u.
$$

Dans ces conditions, $u|_F$ est un endomorphisme de $F$ et $A = \mathrm{Mat}_{(e_1,\dots,e_p)}(u|_F)$.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle, $F$ et $G$ deux sous-espaces vectoriels supplémentaires de $E$ de dimensions respectives $m$ et $n$ et $\mathcal{B}$ une base de $E$ adaptée à la décomposition $E = F \oplus G$. Notons $p$ la projection sur $F$ parallèlement à $G$ et $s$ la symétrie par rapport à $F$ parallèlement à $G$. Alors $\operatorname{Mat}_{\mathcal{B}}(p) = \begin{pmatrix} I_m & \\ & 0_n \end{pmatrix}$ et $\operatorname{Mat}_{\mathcal{B}}(s) = \begin{pmatrix} I_m & \\ & -I_n \end{pmatrix}$.

Démonstration Clairement, $F$ et $G$ sont stables par $p$ et $s$, et plus précisément: $p|_{F} = \mathrm{Id}_{F}$, $p|_{G} = 0_{\mathscr{L}(G)}$, $s|_{F} = \mathrm{Id}_{F}$ et $s|_{G} = -\mathrm{Id}_{G}$. Le résultat en découle.

Le petit résultat qui suit a déjà été présenté au chapitre « Applications linéaires », mais c'est plutôt dans le chapitre en cours qu'il libère ses arômes.

Théorème (À quoi ça sert qu'ils commutent ? À produire des sous-espaces stables !) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $f, g \in \mathcal{L}(E)$. Si $f$ et $g$ commutent, alors $\operatorname{Im} g$ et $\operatorname{Ker} g$ sont stables par $f$.

D'accord, mais plus généralement, à quoi ça ressemble un sous-espace stable ? Ça peut ressembler à plein de choses, mais les plus courants sont de deux sortes.

Pour tout $P \in \mathbb{K}[X]$, $\operatorname{Ker} P(u)$ et $\operatorname{Im} P(u)$ sont stables par $u$ car $u$ et $P(u)$ commutent.

Pour tout $x \in E$, $\operatorname{Vect}\big(u^i(x)\big)_{i \in \mathbb{N}}$ est stable par $u$.

Et à quoi ça sert, finalement? Tout simplement, si un sous-espace vectoriel $A$ de $E$ est stable par $f$, $f|_{A}$ est encore un endomorphisme, mais de $A$. De nombreux résultats d'algèbre linéaire sont ainsi démontrés par récurrence sur la dimension.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle, $u \in \mathcal{L}(E)$ et $P_1, P_2 \in \mathbb{K}[X]$ premiers entre eux. Faisons l'hypothèse que $P_1P_2$ annule $u$.

- D'après le lemme de décomposition des noyaux : $E = \text{Ker } P_1(u) \oplus \text{Ker } P_2(u)$. Donnons-nous une base $\mathcal{B}_1$ de $\text{Ker } P_1(u)$ et une base $\mathcal{B}_2$ de $\text{Ker } P_2(u)$, puis notons $\mathcal{B}$ leur concatenation. Ensuite, $u$ commute à $P_1(u)$ et $P_2(u)$, donc $\text{Ker } P_1(u)$ et $\text{Ker } P_2(u)$ sont stables par $u$, ce qui nous permet de poser $A_1 = \text{Mat}_{\mathcal{B}_1}(u|_{\text{Ker } P_1(u)})$ et $A_2 = \text{Mat}_{\mathcal{B}_2}(u|_{\text{Ker } P_2(u)})$. Avec ces notations : $\text{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} A_1 & \\ & A_2 \end{pmatrix}$. La morale de l'histoire, c'est que si on sait couper un polynôme annulateur de $u$ en morceaux, on sait couper $u$ lui-même en morceaux.

- Faisons l'hypothèse supplémentaire que $P_1 = X - \lambda_1$ et $P_2 = X - \lambda_2$ avec $\lambda_1 \neq \lambda_2$ et posons $n_1 = \dim \operatorname{Ker}(u - \lambda_1 \operatorname{Id}_E)$ et $n_2 = \dim \operatorname{Ker}(u - \lambda_2 \operatorname{Id}_E)$. Pour tout $x \in \operatorname{Ker}(u - \lambda_1 \operatorname{Id}_E)$ : $u(x) = \lambda_1 x$, donc $A_1 = \lambda_1 I_{n_1}$, et de même $A_2 = \lambda_2 I_{n_2}$. A fortiori: $\operatorname{Mat}_{\mathcal{B}}(u) = \operatorname{diag}(\lambda_1, \ldots, \lambda_1, \lambda_2, \ldots, \lambda_2)$. On dit qu'on a diagonalisé $u$, mais nous y reviendrons.

Les exemples qui précèdent et le suivant sont emblématiques de nombreux problèmes d'algèbre linéaire. En dimension finie, on peut calculer la matrice d'un endomorphisme dans n'importe quelle base, mais le résultat n'est-il pas plus éclairant dans certaines bases bien choisies? La réponse à cette question relève d'une branche de l'algèbre linéaire qu'on appelle la réduction des endomorphismes. Réduire un endomorphisme, c'est trouver une base dans laquelle sa matrice est facile à interpréter géométriquement — par exemple diagonale, triangulaire, pleine de zéros... On peut aussi réduire une matrice carrée, c'est-à-dire réduire l'endomorphisme qui lui est canoniquement associé.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension 2 et $f \in \mathcal{L}(E)$. Si $f$ est nilpotent d'indice 2, alors $f$ a pour matrice $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ dans une certaine base de $E$.

<!-- p. 5 -->

## L16 p. 5, lignes 196-297
et par conséquent $\dim\mathcal{L}(E)=\dim(E)^{2}$.

<!-- p. 6 -->
### Chapitre 25. Représentation matricielle

### Coordonnées de l'image d'un vecteur

### Proposition 3

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie, munis respectivement de bases $\mathcal{B}_E$ et $\mathcal{B}_F$, ainsi que $u \in \mathcal{L}(E,F)$. Soit $(x,y) \in E \times F$. Si l'on note $A = \mathrm{Mat}_{\mathcal{B}_E,\mathcal{B}_F}(u)$, $X = \mathrm{Mat}_{\mathcal{B}_E}(x)$ et $Y = \mathrm{Mat}_{\mathcal{B}_F}(y)$, alors on a:

$$
Y = A X \Longleftrightarrow y = u (x).
$$

.Démonstration page 965.

### Composition, inversibilité

### Proposition 4

Proposition 4

Soit E, F et G trois K-espaces vectoriels de dimension finie, respectivement munis de bases  $B_{E}$,  $B_{F}$  et  $B_{G}$. Pour  $u \in \mathcal{L}(E, F)$  et  $v \in \mathcal{L}(F, G)$, on a:

$\operatorname{Mat}_{\mathcal{B}_{E}, \mathcal{B}_{G}}(v \circ u) = \operatorname{Mat}_{\mathcal{B}_{F}, \mathcal{B}_{G}}(v) \operatorname{Mat}_{\mathcal{B}_{E}, \mathcal{B}_{F}}(u).$

Démonstration page 966

On en déduit le cas particulier où u et v sont des endomorphismes :

Corollaire 5

Soit $\mathcal{B}$ une base de $E$. Pour tout $(u,v)\in\mathcal{L}(E)^{2}$, on a :

$$
\operatorname{Mat}_{\mathcal {B}} (v \circ u) = \operatorname{Mat}_{\mathcal {B}} (v) \operatorname{Mat}_{\mathcal {B}} (u).
$$

Conséquence Si B est une base de E, alors l'application :

$$
\begin{array}{r c l} \varphi : & \mathcal {L} (E) & \longrightarrow \\ & u & \longmapsto \end{array} \begin{array}{r c l} \mathcal {M}_{n} (\mathbb {K}) \\ \mathrm{Mat}_{\mathcal {B}} (u), \end{array}
$$

dont on sait déjà que c'est un isomorphisme d'espaces vectoriels, vérifie également :

$$
\forall (u, v) \in \mathcal {L} (E)^{2} \quad \varphi (v \circ u) = \varphi (v) \varphi (u).
$$

Comme de plus $\varphi (\mathrm{Id}_E) = \mathrm{Mat}_{\mathcal{B}}(\mathrm{Id}_E) = I_n$, $\varphi$ est un isomorphisme d'anneaux.

### Proposition 6

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de même dimension $n$, munis respectivement de bases $\mathcal{B}_E$ et $\mathcal{B}_F$. Une application linéaire $u \in \mathcal{L}(E, F)$ est bijective si, et seulement si, la matrice $\mathrm{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)$ est inversible, et l'on a alors :

$$
\left(\operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u)\right)^{-1} = \operatorname{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{E}} \left(u^{-1}\right).
$$

-Démonstration page 966.

### Principe de démonstration.

- Si $u$ est bijective, traduire matriciellement les relations $u \circ u^{-1} = \mathrm{Id}_F$ et $u^{-1} \circ u = \mathrm{Id}_E$.

- Si la matrice $\operatorname{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)$ est inversible, considérer $v \in \mathcal{L}(F, E)$ telle que $\operatorname{Mat}_{\mathcal{B}_F, \mathcal{B}_E}(v)$ soit $\left(\operatorname{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)\right)^{-1}$.

<!-- p. 7 -->
### Corollaire 7

Soit $\mathcal{B}$ une base de $E$. Un endomorphisme $u \in \mathcal{L}(E)$ est bijectif si, et seulement si, la matrice $\operatorname{Mat}_{\mathcal{B}}(u)$ est inversible, et alors :

Exo 25.3

$$
\left(\operatorname{Mat}_{\mathcal {B}} (u)\right)^{-1} = \operatorname{Mat}_{\mathcal {B}} \left(u^{-1}\right).
$$

### Proposition 8

Soit B une base de E. Une famille $(x_{1},\ldots,x_{n})$ de n vecteurs de E est une base de E si, et seulement si, la matrice $\operatorname{Mat}_{\mathcal{B}}(x_{1},\ldots,x_{n})$ est inversible.

Démonstration. La matrice $\operatorname{Mat}_{\mathcal{B}}(x_{1},\ldots,x_{n})$ est la matrice dans la base B de l'endomorphisme $u\in\mathcal{L}(E)$ qui transforme la base B en $(x_{1},\ldots,x_{n})$. La famille $(x_{1},\ldots,x_{n})$ est donc une base de E si, et seulement si, l'endomorphisme u est bijectif, ce qui, d'après le corollaire 7, équivaut à dire que la matrice $\operatorname{Mat}_{\mathcal{B}}(u)$, autrement dit $\operatorname{Mat}_{\mathcal{B}}(x_{1},\ldots,x_{n})$, est inversible. □

Ex. 9. On se place dans $\mathbb{K}^n$, dont on note $\mathcal{B}_0 = (e_1, \ldots, e_n)$ la base canonique. Justifions que la famille $\mathcal{F} = \left( \sum_{j \neq i} e_j \right)_{1 \leqslant i \leqslant n}$ est une base de $\mathbb{K}^n$. En notant $J \in \mathcal{M}_n(\mathbb{K})$ la matrice dont tous les coefficients valent 1, la matrice de $\mathcal{F}$ dans la base $\mathcal{B}_0$ est :

$$
\operatorname{Mat}_{\mathcal {B}_{0}} (\mathcal {F}) = J - I_{n}.
$$

On montre alors que cette matrice est inversible (cf. exercice 19.12 de la page 733), ce qui prouve que F est une base.

### 3 Application linéaire canoniquement associée

On rappelle l'identification de $\mathcal{M}_{n,1}(\mathbb{K})$ à $K^{n}$. Ainsi, on pourra écrire le produit matriciel AX avec $A \in \mathcal{M}_{n,p}(\mathbb{K})$ et $X \in K^{p}$.

Définition 5

## L16 p. 7, lignes 304-336
$$
\begin{array}{ccc} \mathbb {K}^{p} & \longrightarrow & \mathbb {K}^{n} \\ X & \longmapsto & A X. \end{array}
$$

<!-- p. 8 -->
### Chapitre 25. Représentation matricielle

Ex. 10. En considérant l'application linéaire canoniquement associée, calculons les puissances

positives de $J = \left( \begin{array}{cccc} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{array} \right)$

Représentons de manière informelle la manière dont l'endomorphisme $u$ canoniquement associé à $J$ et ses itérés transforment la base canonique de $\mathbb{R}^{4}$, notée $(e_{1}, e_{2}, e_{3}, e_{4})$ :

$$
\begin{array}{ccccccccc} & u & & u & & u & & u \\ e_{1} & \mapsto & 0 & \mapsto & 0 & \mapsto & 0 & \mapsto & 0 \\ e_{2} & \mapsto & e_{1} & \mapsto & 0 & \mapsto & 0 & \mapsto & 0 \\ e_{3} & \mapsto & e_{2} & \mapsto & e_{1} & \mapsto & 0 & \mapsto & 0 \\ e_{4} & \mapsto & e_{3} & \mapsto & e_{2} & \mapsto & e_{1} & \mapsto & 0. \end{array}
$$

Cela se traduit matriciellement par :

$$
J^{2} = \left( \begin{array}{cccc} 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \qquad J^{3} = \left( \begin{array}{cccc} 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right) \qquad \text {puis} \qquad \forall n \geqslant 4 \quad J^{n} = 0.
$$

### Noyau, image et rang d'une matrice

Définition 6

Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ ; notons $u$ l'application linéaire canoniquement associée à $A$.

## L16 p. 23, lignes 1112-1179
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

$$
Y = A X \Longleftrightarrow \operatorname{Mat}_{\mathcal {B}_{F}} (y) = \operatorname{Mat}_{\mathcal {B}_{F}} (u (x)) \Longleftrightarrow y = u (x).
$$

<!-- p. 24 -->
Proposition 4 Notons $\mathcal{B}_E = (e_1, \ldots, e_p)$, $\mathcal{B}_F = (f_1, \ldots, f_n)$ et $\mathcal{B}_G = (g_1, \ldots, g_q)$. Posons:

$$
A = \operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) ; B = \operatorname{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{G}} (v) \qquad \texttt {e t} \qquad C = \operatorname{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{G}} (v \circ u).
$$

Notons $a_{i,j}$, $b_{i,j}$ et $c_{i,j}$ les coefficients d'indice $(i,j)$ des matrices $A$, $B$ et $C$ respectivement. Soit $k \in [[1,p]]$. On a, par définition des matrices $A$ et $B$, et par linéarité de $v$ :

$$
\begin{array}{r l} (v \circ u) (e_{k}) = v \big (u (e_{k}) \big) & = v \left(\sum_{j = 1}^{n} a_{j, k} f_{j}\right) = \sum_{j = 1}^{n} a_{j, k} v (f_{j}) \\ & = \sum_{j = 1}^{n} a_{j, k} \left(\sum_{i = 1}^{q} b_{i, j} g_{i}\right) \\ & = \sum_{j = 1}^{n} \sum_{i = 1}^{q} a_{j, k} b_{i, j} g_{i} = \sum_{i = 1}^{q} \left(\sum_{j = 1}^{n} b_{i, j} a_{j, k}\right) g_{i}. \end{array}
$$

Ainsi, le coefficient d'indice $(i,k)$ de la matrice C vaut $\sum_{j=1}^{n} b_{i,j} a_{j,k}$. Par définition du produit matriciel, cela prouve que C = BA.

### Proposition 6

- Si $u$ est bijective, alors on a les deux relations suivantes :

$$
\mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{E}} (u^{-1}) = \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{F}} (u \circ u^{-1}) = \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{F}} (\mathrm{Id}_{F}) = I_{n}
$$

$$
\mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{E}} (u^{-1}) \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{E}} (u^{-1} \circ u) = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{E}} (\mathrm{Id}_{E}) = I_{n}
$$

ce qui prouve que $\operatorname{Mat}_{\mathcal{B}_{E},\mathcal{B}_{F}}(u)$ est inversible et que sa matrice inverse est $\operatorname{Mat}_{\mathcal{B}_{F},\mathcal{B}_{E}}(u^{-1})$

- Réciproquement, supposons $\operatorname{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)$ invertible. Considérons $v \in \mathcal{L}(F, E)$ dont la ma-trice dans les bases $\mathcal{B}_F$ et $\mathcal{B}_E$ est $\left(\operatorname{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u)\right)^{-1}$. Alors les deux calculs :

$$
\mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{F}} (u \circ v) = \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{E}} (v) = I_{n} = \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{F}} (\mathrm{Id}_{F})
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
