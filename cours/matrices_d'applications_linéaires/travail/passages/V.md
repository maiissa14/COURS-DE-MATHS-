# Dossier de la partie V

## Plan

I. Matrice d'une application linéaire
II. Calcul matriciel et applications linéaires
III. Noyau, image et rang d'une matrice
IV. Calcul du rang et systèmes linéaires
V. Changements de bases
  A. Matrice de passage
    1. Définition
    2. Inverse et produit
    3. Exemples
  B. Formules de changement de bases
    1. Coordonnées d'un vecteur
    2. Matrice d'une application linéaire
    3. Matrice d'un endomorphisme
  C. Matrices équivalentes
    1. Matrice J_r
    2. Équivalence et rang
  D. Matrices semblables
    1. Définition et propriétés
    2. Interprétation par les endomorphismes
    3. Puissances et exemples
  E. Trace
    1. Trace d'une matrice carrée
    2. Trace d'un endomorphisme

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
| V | nouvelles bases de E et de F | $\mathcal{B}',\ \mathcal{C}'$ | $\mathcal{B}_E'$, $\mathcal{B}_F'$ |
| V | matrice de passage | $P_{\mathcal{B}\to\mathcal{B}'}$ | $P_{\mathcal{B},\mathcal{B}'}$ (L14), $P_{\mathcal{B}}^{\mathcal{B}'}$ (L15), P cursif (L13, L16) |
| V | matrice de passage au départ, à l'arrivée | $P, Q$ | |
| V | nouvelle matrice de u | $A'$ | $B$ (L14) |
| V | matrice de taille (n,p) de rang r réduite | $J_r$ | $J_r^{(n,p)}$ quand la taille est à préciser |
| V | trace | $\operatorname{tr}$ | |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | Le chapitre vient après Espaces vectoriels, Applications linéaires et Dimension finie. Sont supposés connus, à utiliser sans les redémontrer : application linéaire définie par l'image d'une base, image d'une base et bijectivité, théorème du rang, rang d'une famille et d'une application linéaire, rang d'une composée, endomorphisme injectif ou surjectif en dimension finie, projecteurs et symétries, bases adaptées, équations linéaires. Le calcul matriciel et le pivot de Gauss sont connus aussi. |
| D2 | toutes | - | Ni déterminant, ni valeur propre, ni vecteur propre, ni diagonalisation : chapitres suivants. Montrer une inversibilité par le pivot, un produit égal à I_n, le noyau ou le rang. |
| D3 | toutes | - | Notations de L13, L16 et L15 : u, v pour les applications linéaires, E de dimension p et F de dimension n quand il y a deux espaces, E de dimension n pour un endomorphisme. Renommer f, g de L14, L10, L2 et a, b de L12 en u, v ; les vecteurs de la base de F restent f_1,...,f_n. |
| D21 | V | R219,R220,R224,R225,R226 | Convention B = Q^{-1}AP avec P dans GL_p(K) et Q dans GL_n(K) (L15), cohérente avec la formule de changement de bases. L16 écrit B = PAQ : même notion, adapter ses preuves. |
| D22 | V | R218 | L16 l1240 prend H = Vect(e_{r+1},...,e_p), qui est Ker u : faux. Le supplémentaire de Ker u est Vect(e_1,...,e_r) (version de L15). |
| D23 | V | R206 | L15 utilise le déterminant pour montrer que la famille est une base : écrire plutôt R_θ R_{-θ} = I_2. |
| D24 | V | R207,R208,R212 | Dans L14, les indices des bases sont abîmés (l905-915) : P est la matrice de passage de l'ancienne à la nouvelle base de E, Q celle de F. Appeler A' la nouvelle matrice. |
| D25 | V | R213 | L15 l237 parle de réduction : garder l'idée de choisir une bonne base, sans définir la diagonalisation. |
| D26 | V | R237,R238 | Les sous-espaces sont supplémentaires dans K^n (L13 et L16 écrivent E). Appeler r la dimension de Ker(s - Id), pas p. |
| D27 | V | R247 | La trace est une forme linéaire sur L(E) (L16 l1049 écrit sur E). |
| D28 | V | R229,R244 | L15 donne rang et trace dans le même énoncé : rang en V.D.1, trace en V.E.1. |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| matrices-dappli-4-p5-3.jpg | base (i,j) et base (u_θ,v_θ) obtenue en la tournant de l'angle θ | R206 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L13:l20-934,L16:l17-1071 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n,p\in\mathbb{N}^*$, les espaces vectoriels sont de dimension finie ; sauf mention contraire $E$ est de dimension $n$ |
| L13:l937-1142,L16:l1074-1318 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$, $n,p\in\mathbb{N}^*$, les espaces vectoriels sont de dimension finie |
| L12:l6-391 | $\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$ ; les espaces vectoriels sont de dimension finie, $E_p$ désigne un espace de dimension $p$ et $F_n$ un espace de dimension $n$ |
| L14:l319-1016 | tous les espaces vectoriels sont de dimension finie |
| L14:l872-894 | $\mathcal{B}$ et $\mathcal{B}'$ sont deux bases de $E$, $X=\operatorname{Mat}_{\mathcal{B}}(x)$, $X'=\operatorname{Mat}_{\mathcal{B}'}(x)$ |
| L15:l4-395 | $n,p,q$ sont des entiers naturels non nuls ; le corps est $\mathbb{R}$ ou $\mathbb{C}$ dans ce cours |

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

## Erreurs des sources déjà repérées

ERREUR | R247 | - | L16 p.22 | forme linéaire sur E | forme linéaire sur L(E) | l'application va de L(E) dans K

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R191 | Matrice de passage d'une base à une autre | définition | L13:l682-688,L16:l581-587,L12:l53,L14:l756-769,L15:l250-252 | V.A.1 | mixte |
| R192 | Matrice carrée, coordonnées des nouveaux vecteurs en colonnes | remarque | L13:l690-698,L16:l589-597,L14:l756-769 | V.A.1 | garder L16 |
| R193 | La matrice de passage est la matrice de l'identité, bases inversées | proposition + preuve | L14:l795-807,L14:l809-815,L13:l690-698,L16:l589-597,L12:l53,L15:l250-252 | V.A.1 | garder L14 |
| R194 | Passage depuis la base canonique : aucun calcul | remarque | L13:l714,L16:l614-616 | V.A.1 | garder L16 |
| R195 | Inverse d'une matrice de passage | théorème + preuve | L14:l817-832,L14:l837-839,L13:l733-741,L16:l634-642,L12:l55,L15:l254-256,L15:l262-264 | V.A.2 | garder L14 |
| R196 | Preuve par le produit des deux matrices de l'identité | preuve | L13:l1136-1142,L16:l1226-1232 | V.A.2 | autre preuve de R195 |
| R197 | Produit de matrices de passage | théorème + preuve | L14:l817,l835,L14:l842-848,L15:l256-260,L15:l266-270 | V.A.2 | garder L14 |
| R198 | Toute matrice inversible est la matrice de passage vers une unique base | théorème + preuve | L15:l272,L13:l743-747,L16:l644-648 | V.A.2 | à compléter : unicité, les colonnes de P donnent les vecteurs de la base |
| R199 | Preuve par un automorphisme | preuve | L15:l274 | V.A.2 | autre preuve de R198 |
| R200 | Matrices de passage entre deux bases de R^2, base canonique | exemple | L13:l700-710,L16:l600-610 | V.A.3 | garder L13 |
| R201 | Matrice de passage entre deux bases quelconques de R^2 | exemple | L14:l771-793 | V.A.3 | garder L14 |
| R202 | Passage entre deux bases de R^3 par la base canonique | exemple | L14:l850-870 | V.A.3 | garder L14 |
| R203 | Changement de base pour un vecteur : X=PX' | théorème + preuve | L13:l716-724,L13:l1124-1134,L16:l618-626,L16:l1214-1224,L12:l57-59,L14:l872-888,L15:l276 | V.B.1 | garder L16 |
| R204 | Preuve par la matrice de l'identité | preuve | L14:l890-894,L15:l278 | V.B.1 | autre preuve de R203 |
| R205 | P donne les nouveaux vecteurs mais calcule les anciennes coordonnées | mise en garde | L13:l727-731,L16:l628-632 | V.B.1 | garder L16 |
| R206 | Coordonnées dans une base tournée d'un angle thêta | exemple | L15:l280-286,L15:l284 | V.B.1 | garder L15 |
| R207 | Changement de bases pour une application linéaire | théorème + preuve | L13:l751-765,L13:l767-791,L16:l651-665,L16:l667-691,L12:l57,l63,L14:l899-921,L15:l288 | V.B.2 | garder L16 |
| R208 | Preuve par la factorisation u = Id o u o Id | preuve | L14:l923-935,L15:l295-299 | V.B.2 | autre preuve de R207 |
| R209 | Départ, arrivée, anciennes bases, nouvelles bases | remarque | L15:l293 | V.B.2 | garder L15 |
| R210 | Ne pas confondre les deux formules de changement de bases | mise en garde | L15:l301 | V.B.2 | garder L15 |
| R211 | Changement de base pour un endomorphisme | corollaire | L13:l796-812,L16:l693-709,L12:l57,l61,L14:l937-955 | V.B.3 | garder L16 |
| R212 | Endomorphisme de R^3 dans une base où sa matrice est simple | exemple | L14:l957-986 | V.B.3 | garder L14 |
| R213 | Intérêt : choisir une base où la matrice est simple | remarque | L14:l988,L15:l237 | V.B.3 | mixte |
| R214 | Endomorphisme nilpotent d'indice 2 en dimension 2 | exemple | L15:l239,L15:l242-244 | V.B.3 | garder L15 |
| R215 | Matrice J_r et son rang | définition | L16:l713-721,l738 | V.C.1 | garder L16 |
| R216 | J_2 de tailles (2,3), (3,3) et (3,4) | exemple | L16:l726-730 | V.C.1 | garder L16 |
| R217 | Cas extrêmes : J_0 nulle et J_n égale à I_n | exemple | L16:l732-734 | V.C.1 | garder L16 |
| R218 | Bases dans lesquelles la matrice de u est J_r | théorème + preuve | L16:l740-750,L15:l303,L15:l305-311,L16:l1234-1246 | V.C.1 | garder L15 |
| R219 | Matrices équivalentes | définition | L16:l752-754,L15:l315-317 | V.C.2 | garder L15 |
| R220 | L'équivalence des matrices est une relation d'équivalence | proposition + preuve | L15:l327-329,L15:l338-348,L16:l756-762 | V.C.2 | garder L15 |
| R221 | Opérations élémentaires et matrices équivalentes | exemple | L15:l319,L15:l323 | V.C.2 | garder L15 |
| R222 | Deux matrices d'une même application linéaire sont équivalentes | exemple | L15:l321,L15:l323 | V.C.2 | garder L15 |
| R223 | Les changements de bases au départ et à l'arrivée sont indépendants | remarque | L15:l325 | V.C.2 | garder L15 |
| R224 | De rang r si et seulement si équivalente à J_r | théorème + preuve | L16:l764-767,L16:l1251-1255,L15:l331-333,L15:l350 | V.C.2 | garder L16 |
| R225 | Équivalentes si et seulement si même rang | corollaire + preuve | L16:l769-771,L16:l773-778,L15:l331-333 | V.C.2 | garder L16 |
| R226 | Invariance du rang par transposition par l'équivalence à J_r | preuve | L16:l1257-1263 | V.C.2 | autre preuve de R158 |
| R227 | Matrices semblables | définition | L13:l816-820,L16:l922-926,L12:l65,L14:l992-996,L15:l354-356 | V.D.1 | garder L16 |
| R228 | La similitude est une relation d'équivalence | proposition + preuve | L16:l928-934,L14:l998-1010,L15:l366-368,L15:l372-374 | V.D.1 | garder L16 |
| R229 | Deux matrices semblables sont équivalentes et ont même rang | propriété + preuve | L15:l370,L15:l376 | V.D.1 | garder L15 |
| R230 | Ne pas confondre équivalence et similitude | mise en garde | L15:l362 | V.D.1 | garder L15 |
| R231 | Deux matrices d'un même endomorphisme sont semblables | propriété + preuve | L13:l834-836,L16:l949-951,L15:l358,L15:l360,L12:l67 | V.D.2 | garder L16 |
| R232 | Réciproque : une matrice semblable représente le même endomorphisme | théorème + preuve | L13:l838-847,L13:l849-853,L16:l953-959,L16:l961-965,L14:l1012-1016 | V.D.2 | garder L16 |
| R233 | Deux matrices semblables : un même endomorphisme dans deux bases | remarque | L13:l857,L16:l969,L14:l1012-1016,L12:l67 | V.D.2 | mixte |
| R234 | Sens géométrique : même base au départ et à l'arrivée | remarque | L15:l364 | V.D.2 | garder L15 |
| R235 | Puissances de deux matrices semblables | propriété + preuve | L13:l822-832,L16:l937-945 | V.D.3 | à compléter : écrire la récurrence annoncée |
| R236 | Preuve par l'endomorphisme canoniquement associé | preuve | L13:l861-863,L16:l973-975 | V.D.3 | autre preuve de R235 |
| R237 | Une matrice vérifiant A^2=A est semblable à J_r | exemple | L13:l865-873,L16:l978-986 | V.D.3 | garder L16 |
| R238 | Une matrice vérifiant A^2=I_n est semblable à une matrice diagonale de 1 et -1 | exemple | L13:l875-887,L16:l988-1000 | V.D.3 | garder L16 |
| R239 | Trois matrices semblables par changement de base | exemple | L15:l380-383 | V.D.3 | garder L15 |
| R240 | Trace d'une matrice carrée | définition | L16:l1006 | V.E.1 | garder L16 |
| R241 | La trace est une forme linéaire | proposition + preuve | L16:l1008-1012 | V.E.1 | à compléter : écrire le calcul sur les coefficients |
| R242 | tr(AB)=tr(BA) | théorème + preuve | L16:l1016-1022,L16:l1286-1300 | V.E.1 | garder L16 |
| R243 | AB et BA peuvent être de tailles différentes | remarque | L16:l1024 | V.E.1 | garder L16 |
| R244 | Deux matrices semblables ont même trace | corollaire + preuve | L16:l1029-1031,L16:l1033-1037,L15:l370,L15:l376 | V.E.1 | garder L16 |
| R245 | Matrices équivalentes mais non semblables | exemple | L15:l378 | V.E.1 | garder L15 |
| R246 | Trace d'un endomorphisme | définition + preuve | L16:l1041-1043,L16:l1045,L15:l385,L15:l391 | V.E.2 | garder L16 |
| R247 | Linéarité et trace d'une composée d'endomorphismes | théorème + preuve | L16:l1047-1057,L16:l1302-1318,L15:l387-389 | V.E.2 | à compléter : déduire la trace du conjugué v o u o v^{-1}, donnée par L15 |
| R248 | La trace d'un projecteur est égale à son rang | théorème + preuve | L16:l1059-1061,L16:l1063-1071,L15:l393,L15:l395 | V.E.2 | garder L16 |

# Extraits des sources

## L12 p. 2, lignes 45-75
Alors :

a est un isomorphisme de E sur F si et seulement si A est inversible.

En ce cas  $\mathsf{M}_{\mathcal{F},\mathcal{E}}(a^{-1}) = A^{-1}$.

Formules de changement de bases

Définition : Soit $\mathcal{E}$ et $\mathcal{E}'$ deux bases d'un espace vectoriel de dimension finie $E$. On appelle matrice de passage de la base $\mathcal{E}$ vers la base $\mathcal{E}'$, et on note $P_{\mathcal{E} \to \mathcal{E}'}$ la matrice représentative de $\mathcal{E}'$ dans la base $\mathcal{E}$. On $a: P_{\mathcal{E} \to \mathcal{E}'} = \mathbf{M}_{\mathcal{E}}(\mathcal{E}') = \mathbf{M}_{\mathcal{E}', \mathcal{E}}(id_E)$

Remarque : en particulier, $P_{\mathcal{E} \to \mathcal{E}'}$ est inversible et $(P_{\mathcal{E} \to \mathcal{E}'})^{-1} = P_{\mathcal{E}' \to \mathcal{E}}$

Théorème 19.7.— Formules de changement de base —. Soit E, F des K-espaces vectoriels de dimensions finies,  $E,E'$  deux bases de E,  $F,F'$  deux bases de F,  $P=P_{E\to E'}$  et  $Q=P_{F\to F'}$.

- Soit  $x \in E$. On note  $X = \mathsf{M}_{\mathcal{E}}(x)$,  $X' = \mathsf{M}_{\mathcal{E}'}(x)$. Alors  $X' = P^{-1} \times X$.

- Soit  $a \in \mathcal{L}(E)$. On note  $A = \mathsf{M}_{\mathcal{E}}(a)$,  $A' = \mathsf{M}_{\mathcal{E}'}(a)$. Alors  $A' = P^{-1} \times A \times P$.

- Soit  $a \in \mathcal{L}(E,F)$. On note  $A = \mathsf{M}_{\mathcal{E},\mathcal{F}}(a)$,  $A' = \mathsf{M}_{\mathcal{E}',\mathcal{F}'}(a)$. Alors  $A' = Q^{-1} \times A \times P$.

Définition : $A, B \in \mathcal{M}_{n}(\mathbb{K})$ sont dites semblables s'il existe $P \in \mathrm{GL}_{n}(\mathbb{K})$ tel que $B = P^{-1} \times A \times P$.

Remarque : les matrices représentatives d'un endomorphisme dans des bases différentes sont semblables. Inversement, deux matrices A et B sont semblables si elles représentent le même endomorphisme de $K^{n}$ dans des bases différentes.

### Noyau et image d'une matrice

Application linéaire a canoniquement associée à une matrice

Proposition-Définition 19.8.— Soit  $A \in \mathcal{M}_{n,p}(\mathbb{K})$  et  $a : K^{p} \to K^{n}$  l'application définie par

$\forall(x_{1},\ldots,x_{p}) \in \mathbb{K}^{p}, a(x_{1},\ldots,x_{p}) = (y_{1},\ldots,y_{n}),$

## L13 p. 14, lignes 674-895
<!-- p. 15 -->
### III Changements de bases

### 1 Matrice de changement de base

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$.

Définition 7

Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. On appelle matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ la matrice de la famille $\mathcal{B}'$ dans la base $\mathcal{B}$.

Notation Dans la suite, la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ sera notée $\mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$.

### Remarques

- Une matrice de passage est toujours une matrice carrée.

- On a, par définition, $\mathcal{P}_{\mathcal{B}\to \mathcal{B}^{\prime}} = \mathrm{Mat}_{\mathcal{B}}(\mathcal{B}^{\prime})$. Ainsi :

\* la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ s'obtient en écrivant, colonne par colonne, les coordonnées, dans la base $\mathcal{B}$, des vecteurs de la base $\mathcal{B}'$ ;

\* on a aussi $\mathcal{P}_{\mathcal{B}\to \mathcal{B}^{\prime}} = \mathrm{Mat}_{\mathcal{B}}\big(\mathrm{Id}_{E}(\mathcal{B}^{\prime})\big) = \mathrm{Mat}_{\mathcal{B}^{\prime},\mathcal{B}}(\mathrm{Id}_{E})$

Ex. 19. Dans $\mathbb{R}^2$, notons $\mathcal{B}_0 = (e_1, e_2)$ la base canonique et $\mathcal{B} = (u_1, u_2)$ avec $u_1 = \left( \begin{array}{c}3\\ 2 \end{array} \right)$ et $u_2 = \left( \begin{array}{c}1\\ -1 \end{array} \right)$. Les vecteurs $u_1$ et $u_2$ n'étant pas colinéaires, $\mathcal{B}$ est bien une base de $\mathbb{R}^2$.

- La matrice de passage $\mathcal{P}_{\mathcal{B}_0 \to \mathcal{B}}$ s'écrit immédiatement : $\mathcal{P}_{\mathcal{B}_0 \to \mathcal{B}} = \left( \begin{array}{cc} 3 & 1 \\ 2 & -1 \end{array} \right)$.

- Pour déterminer la matrice de passage $\mathcal{P}_{\mathcal{B}\to\mathcal{B}_{0}}$, décomposons $e_{1}$ et $e_{2}$ dans la base $\mathcal{B}$ :

$$
e_{1} = \frac {1}{5} (u_{1} + 2 u_{2}) \quad \text { et } \quad e_{2} = \frac {1}{5} (u_{1} - 3 u_{2}).
$$

Par suite, on a $\mathcal{P}_{\mathcal{B}\to \mathcal{B}_0} = \frac{1}{5}\left( \begin{array}{cc}1 & 1\\ 2 & -3 \end{array} \right)$.

Remarque Dans $\mathbb{K}^n$, les vecteurs sont le plus souvent donnés par leur écriture dans la base canonique $\mathcal{B}_0$ ; comme on le voit sur l'exemple précédent, l'écriture d'une matrice de passage du type $\mathcal{P}_{\mathcal{B}_0 \to \mathcal{B}}$ se fait alors sans aucun calcul. Cette remarque vaut aussi pour $\mathbb{K}_n[X]$ et $\mathcal{M}_{n,p}(\mathbb{K})$.

Cette matrice permet d'écrire les formules de changement de base.

Proposition 21

Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$ et $x\in E$. Si l'on note $X = \mathrm{Mat}_{\mathcal{B}}(x)$, $X' = \mathrm{Mat}_{\mathcal{B}'}(x)$ et $P = \mathcal{P}_{\mathcal{B}\to \mathcal{B}'}$, alors on a $X = PX'$.

Démonstration page 863

Principe de démonstration. Partir de l'expression de x dans la base $B'$, puis exprimer chaque vecteur de $B'$ dans la base B.

<!-- p. 16 -->
Attention En conservant les notations précédentes, on retiendra que la matrice de passage $P_{B\to B'}$ :

- donne les coordonnées des vecteurs de $\mathcal{B}'$ dans la base $\mathcal{B}$ ;

- mais permet d'obtenir les coordonnées dans $\mathcal{B}$ d'un vecteur de $E$ à partir de ses coordonnées dans $\mathcal{B}'$, et non l'inverse.

Proposition 22

Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. La matrice de passage $\mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$ est inversible et :

$$
\left(\mathcal {P}_{\mathcal {B} \to \mathcal {B}^{\prime}}\right)^{-1} = \mathcal {P}_{\mathcal {B}^{\prime} \to \mathcal {B}}.
$$

.Démonstration page 863-

Remarques Soit $A \in \mathcal{GL}_n(\mathbb{K})$ et $\mathcal{B}$ est une base de $E$.

- Il existe une base $\mathcal{B}'$ de $E$ telle que $A = \mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$. En effet, si l'on considère $\mathcal{B}'$ la famille dont la matrice dans la base $\mathcal{B}$ est $A$ (i.e. la famille dont le $j$ -ème vecteur a pour coordonnées dans $\mathcal{B}$ la $j$ -ème colonne de $A$ ), alors $\mathcal{B}'$ est une base de $E$ car $A$ est inversible, et l'on a $A = \mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$.

- Il existe une base $\mathcal{B}'$ de $E$ telle que $A = \mathcal{P}_{\mathcal{B}' \to \mathcal{B}}$. En effet, selon le premier point, on peut considérer $\mathcal{B}'$ une base de $E$ telle que $A^{-1} = \mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$. D'après la proposition 22, on a alors $A = \mathcal{P}_{\mathcal{B}' \to \mathcal{B}}$.

### 2 Changement de bases et applications linéaires

### Cas général

Proposition 23

Soit E et F deux K-espaces vectoriels de dimension finie ainsi que  $u \in \mathcal{L}(E, F)$.

Soit  $B_{E}$  et  $B_{E}^{\prime}$  deux bases de E, ainsi que  $B_{F}$  et  $B_{F}^{\prime}$  deux bases de F.

Si l'on note :

$A = \text{Mat}_{\mathcal{B}_{E}, \mathcal{B}_{F}}(u), \quad A' = \text{Mat}_{\mathcal{B}_{E}^{\prime}, \mathcal{B}_{F}^{\prime}}(u), \quad P = \mathcal{P}_{\mathcal{B}_{E} \to \mathcal{B}_{E}^{\prime}} \quad \text{et} \quad Q = \mathcal{P}_{\mathcal{B}_{F} \to \mathcal{B}_{F}^{\prime}},$

alors on a :

$A' = Q^{-1}AP.$

Démonstration. Soit $x \in E$. Notons :

$$
X = \operatorname{Mat}_{\mathcal {B}_{E}} (x), \quad X^{\prime} = \operatorname{Mat}_{\mathcal {B}_{E}^{\prime}} (x), \quad Y = \operatorname{Mat}_{\mathcal {B}_{F}} \bigl (u (x) \bigr) \quad \text {et} \quad Y^{\prime} = \operatorname{Mat}_{\mathcal {B}_{F}^{\prime}} \bigl (u (x) \bigr).
$$

- Par définition de la matrice $A$, on a $Y = AX$. D'autre part, par définition des matrices $P$ et $Q$, on a :

$$
X = P X^{\prime} \quad \text { et } \quad Y = Q Y^{\prime}.
$$

La relation $Y = AX$ s'écrit donc $QY' = APX'$, ou encore $Y' = Q^{-1}APX'$.

- D'autre part, par définition de la matrice $A'$, on a $Y' = A'X'$. On obtient donc :

$$
A^{\prime} X^{\prime} = Q^{-1} A P X^{\prime}.
$$

Le vecteur $x$ ayant été pris quelconque dans $E$, cette relation est vraie pour toute matrice $X' \in \mathcal{M}_{p,1}(\mathbb{IK})$ (en notant $p = \dim E$ ). On en déduit l'égalité des applications linéaires canoniquement associées aux matrices $A'$ et $Q^{-1}AP$, donc des matrices elles-mêmes :

$$
A^{\prime} = Q^{-1} A P.
$$

<!-- p. 17 -->
### Cas des endomorphismes

Le résultat suivant est un cas particulier de la proposition 23.

### Çorollaire 24

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie et $u \in \mathcal{L}(E)$. Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. Si l'on note:

$$
A = \operatorname{Mat}_{\mathcal {B}} (u), \quad A^{\prime} = \operatorname{Mat}_{\mathcal {B}^{\prime}} (u) \qquad \text {et} \qquad P = \mathcal {P}_{\mathcal {B} \to \mathcal {B}^{\prime}},
$$

alors on a :

$$
A^{\prime} = P^{-1} A P.
$$

### 3 Matrices semblables

Définition 8

Exo 24.17

Soit $(A, B) \in \mathcal{M}_n(\mathbb{K})^2$. On dit que $A$ et $B$ sont semblables s'il existe une ma-trice $P \in \mathcal{GL}_n(\mathbb{K})$ telle que $B = P^{-1}AP$.

### Remarques

- Soit $A \in \mathcal{M}_n(\mathbb{IK})$. Si $P \in \mathcal{GL}_n(\mathbb{IK})$ et $B \in \mathcal{M}_n(\mathbb{IK})$ vérifient $A = PBP^{-1}$, alors l'associativité du produit matriciel donne, pour tout $k \in \mathbb{IN}^*$ :

$$
\begin{array}{l} A^{k} = (P B P^{-1})^{k} = \underbrace {(P B P^{-1}) \cdots (P B P^{-1})}_{k \text {facteurs}} \\ \qquad = P B \underbrace {(P^{-1} P)}_{= I_{n}} B \dots B \underbrace {(P^{-1} P)}_{= I_{n}} B P^{-1} = P B^{k} P^{-1}. \end{array}
$$

Si $B^{k}$ est aisée à calculer (par exemple si elle est diagonale), cela offre un moyen efficace de calculer $A^{k}$.

- Une récurrence permet d'établir rigoureusement : $\forall k \in \mathbb{N}$ $A^k = PB^k P^{-1}$.

### Interprétation en termes de matrices d'endomorphismes

Remarque Si $u$ est un endomorphisme de $E$ de dimension finie, et si $A$ et $B$ représentent toutes deux l'endomorphisme $u$, alors $A$ et $B$ sont semblables. En effet, si $\mathcal{B}$ et $\mathcal{B}'$ sont deux bases de $E$ telles que $A = \operatorname{Mat}_{\mathcal{B}}(u)$ et $B = \operatorname{Mat}_{\mathcal{B}'}(u)$, alors on a $B = P^{-1}AP$ avec $P = \mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$.

Le résultat suivant donne en quelque sorte la réciproque de la remarque précédente.

<!-- p. 18 -->
### Chapitre 24. Représentation matricielle

Proposition 25

Exo 24.18

Soit $A \in \mathcal{M}_n(\mathbb{K})$ et $u \in \mathcal{L}(E)$. Supposons que $\mathcal{B}$ soit une base de $E$ telle que $A = \mathrm{Mat}_{\mathcal{B}}(u)$. Si $B \in \mathcal{M}_n(\mathbb{K})$ est une matrice semblable à $A$, alors il existe une base $\mathcal{B}'$ de $E$ telle que $B = \mathrm{Mat}_{\mathcal{B}'}(u)$.

Démonstration. Les matrices $A$ et $B$ étant semblables, on peut considérer $P \in \mathcal{GL}_n(\mathbb{K})$ telle que $B = P^{-1}AP$. Soit alors $\mathcal{B}'$ la base de $E$ tel que $\mathcal{P}_{\mathcal{B} \to \mathcal{B}'} = P$ (cf. remarque de la page 856). D'après la formule de changement de base pour les endomorphismes (cf. corollaire 24 de la page précédente), on a :

$$
\operatorname{Mat}_{\mathcal {B}^{\prime}} (u) = P^{-1} A P \quad \text { et donc } \quad B = \operatorname{Mat}_{\mathcal {B}^{\prime}} (u).
$$

Remarque C'est essentiellement comme cela qu'il faut comprendre le fait que deux matrices sont semblables : elles représentent le même endomorphisme dans deux bases différentes.

Ex. 20. Retrouvons, à l'aide des endomorphismes, le fait que si $A \in \mathcal{M}_n(\mathbb{IK})$ et $B \in \mathcal{M}_n(\mathbb{IK})$ vérifient $A = PBP^{-1}$ avec $P \in \mathcal{GL}_n(\mathbb{IK})$, alors on a : $\forall k \in \mathbb{IN} \quad A^k = PB^kP^{-1}$ (ce qui a été obtenu de manière calculatoire dans une remarque de la page précédente). Notons $u \in \mathcal{L}(\mathbb{IK}^n)$ l'endomorphisme canoniquement associé à $A$. Si $\mathcal{B}$ est la base de $\mathbb{IK}^n$ telle que $P = \mathcal{P}_{\mathcal{B}_0 \to \mathcal{B}}$ ( $\mathcal{B}_0$ désignant la base canonique), alors on a $B = \text{Mat}_{\mathcal{B}}(u)$.

Pour $k \in \mathbb{N}$, on a alors $A^k = \mathrm{Mat}_{\mathcal{B}_0}(u^k)$ et $B^k = \mathrm{Mat}_{\mathcal{B}}(u^k)$. Par suite, la formule de changement de base pour les endomorphismes donne $A^k = PB^k P^{-1}$.

Ex. 21. Soit $A \in \mathcal{M}_n(\mathbb{K})$ vérifiant $A^2 = A$. En notant $p \in \mathcal{L}(\mathbb{K}^n)$ l'endomorphisme canoniquement associé à $A$, on a $p^2 = p$, autrement dit $p$ est un projecteur. Par suite, les deux sous-espaces vectoriels $\text{Ker}(p - \text{Id}_{\mathbb{K}^n})$ et $\text{Ker}(p)$ sont supplémentaires dans $E$.

En notant $r = \operatorname{rg}(A) = \operatorname{rg}(p)$, si $\mathcal{B} = (e_1, \ldots, e_r, e_{r+1}, \ldots, e_n)$ est une base de $\mathbb{K}^n$ adaptée à la décomposition $\mathbb{K}^n = \operatorname{Ker}(p - \operatorname{Id}_{\mathbb{K}^n}) \oplus \operatorname{Ker}(p)$, on a alors :

$$
\operatorname{Mat}_{\mathcal {B}} (p) = D \qquad \text {où} \qquad D = \operatorname{Diag} (\underbrace {1 , \ldots , 1}_{r \text {termes}}, 0, \ldots , 0).
$$

Ainsi, les matrices $A$ et $D$ sont semblables.

Ex. 22. Sur le même principe, si $A \in \mathcal{M}_{n}(\mathbb{K})$ vérifie $A^{2} = I_{n}$, alors l'endomorphisme $s$ canoniquement associé à $A$ vérifie $s^{2} = \mathrm{Id}_{\mathbb{K}^{n}}$, donc est une symétrie. Par suite, on a :

$$
\mathbb {K}^{n} = \operatorname{Ker} (s - \operatorname{Id}_{\mathbb {K}^{n}}) \oplus \operatorname{Ker} (s + \operatorname{Id}_{\mathbb {K}^{n}}).
$$

Si B est une base adaptée à cette décomposition, alors on a :

$$
\operatorname{Mat}_{\mathcal {B}} (s) = D \quad \text {où} \quad D = \operatorname{Diag} (\underbrace {1 , \ldots , 1}_{p \text {termes}},-1, \ldots ,-1) \quad \text {avec} \quad p = \dim \operatorname{Ker} (s - \operatorname{Id}_{\mathbb {K}^{n}}).
$$

Ainsi, les deux matrices A et D sont semblables.

<!-- p. 19 -->
### IV Lien avec les systèmes linéaires

Soit (S) un système linéaire d'écriture matricielle :

## L13 p. 22, lignes 1116-1142
- Le fait que BA et A aient même rang provient alors du théorème du rang puisque, ces deux matrices ayant p colonnes, on a :

$$
\operatorname{rg} A = p - \dim \operatorname{Ker} (A) \quad \text { et } \quad \operatorname{rg} (B A) = p - \dim \operatorname{Ker} (B A).
$$

<!-- p. 23 -->
Proposition 21 Notons $X = \left( \begin{array}{c}x_{1}\\ \vdots \\ x_{n} \end{array} \right),X^{\prime} = \left( \begin{array}{c}x_{1}^{\prime}\\ \vdots \\ x_{n}^{\prime} \end{array} \right)$ et $P = (p_{i,j})_{1\leqslant i,j\leqslant n}$. On a :

$$
x = \sum_{j = 1}^{n} x_{j}^{\prime} e_{j}^{\prime} = \sum_{j = 1}^{n} x_{j}^{\prime} \left(\sum_{i = 1}^{n} p_{i, j} e_{i}\right) = \sum_{i = 1}^{n} \left(\sum_{j = 1}^{n} p_{i, j} x_{j}^{\prime}\right) e_{i},
$$

ce qui, par unicité de la décomposition dans la base B, donne :

$$
\forall i \in [ [ 1, n ] ] \quad x_{i} = \sum_{j = 1}^{n} p_{i, j} x_{j}^{\prime} \qquad i. e. \qquad X = P X^{\prime}.
$$

Proposition 22 On a $\mathcal{P}_{\mathcal{B}\to \mathcal{B}^{\prime}} = \mathrm{Mat}_{\mathcal{B}^{\prime},\mathcal{B}}(\mathrm{Id}_E)$ et $\mathcal{P}_{\mathcal{B}^{\prime}\to \mathcal{B}} = \mathrm{Mat}_{\mathcal{B},\mathcal{B}^{\prime}}(\mathrm{Id}_E)$. Ainsi on a (cf. proposition 5 de la page 846):

$$
\begin{array}{r l} & {\mathcal {P}_{\mathcal {B}^{\prime} \to \mathcal {B}} \mathcal {P}_{\mathcal {B} \to \mathcal {B}^{\prime}} = \mathrm{Mat}_{\mathcal {B}, \mathcal {B}^{\prime}} (\mathrm{Id}_{E}) \mathrm{Mat}_{\mathcal {B}^{\prime}, \mathcal {B}} (\mathrm{Id}_{E})} \\ & {\qquad = \mathrm{Mat}_{\mathcal {B}^{\prime}, \mathcal {B}^{\prime}} (\mathrm{Id}_{E} \circ \mathrm{Id}_{E}) = \mathrm{Mat}_{\mathcal {B}^{\prime}} (\mathrm{Id}_{E}) = I_{n}.} \end{array}
$$

D'où le résultat, d'après la proposition 15 de la page 852.

## L14 p. 19, lignes 748-1024
$$
\begin{array}{c} \text {Ker} f = \left\{x_{1} e_{1} + x_{2} e_{2} + x_{3} e_{3} \in E \mid x_{1} + 2 x_{2} + x_{3} = 0 \text {et} x_{2} + x_{3} = 0 \right\} \\ = \left\{\binom{t}{-t} \mid t \in \mathbb {K} \right\} = \text {Vect} \left(\binom{1}{-1}_{\mathcal {B}}\right) \end{array}
$$

Le noyau est donc de dimension 1. Par le théorème du rang, l'image Im f est de dimension 2. Les deux premiers vecteurs de la matrice A étant linéairement indépendants, ils engendrent Im f : Im f = Vect $\left(\begin{pmatrix}1\\ 2\\ 1\end{pmatrix}_{\mathcal{B}},\begin{pmatrix}2\\ 3\\ 1\end{pmatrix}_{\mathcal{B}}\right)$.

### 4.2. Matrice de passage d'une base à une autre

Soit E un espace vectoriel de dimension finie n. On sait que toutes les bases de E ont n éléments.

### Définition 5.

Soit B une base de E. Soit $B'$ une autre base de E.

On appelle matrice de passage de la base B vers la base $B'$, et on note $P_{B,B'}$, la matrice carrée de taille $n \times n$ dont la j-ème colonne est formée des coordonnées du j-ème vecteur de la base $B'$, par rapport à la base B.

On résume en :

<!-- p. 20 -->
La matrice de passage $P_{B,B'}$ contient - en colonnes - les coordonnées des vecteurs de la nouvelle base $B'$ exprimés dans l'ancienne base B.

C'est pourquoi on note parfois aussi $\mathrm{P}_{\mathcal{B},\mathcal{B}^{\prime}}$ par $\operatorname{Mat}_{\mathcal{B}}(\mathcal{B}^{\prime})$.

### Exemple 18.

Soit l'espace vectoriel réel $\mathbb{R}^{2}$. On considère

$$
e_{1} = \binom{1}{0} \qquad e_{2} = \binom{1}{1} \qquad \qquad \epsilon_{1} = \binom{1}{2} \qquad \epsilon_{2} = \binom{5}{4}.
$$

On considère la base $\mathcal{B} = (e_1, e_2)$ et la base $\mathcal{B}' = (\epsilon_1, \epsilon_2)$.

Quelle est la matrice de passage de la base $\mathcal{B}$ vers la base $\mathcal{B}'$ ?

Il faut exprimer $\epsilon_{1}$ et $\epsilon_{2}$ en fonction de $(e_{1}, e_{2})$. On calcule que :

$$
\epsilon_{1} = -e_{1} + 2 e_{2} = \binom{-1}{2}_{\mathcal {B}} \qquad \epsilon_{2} = e_{1} + 4 e_{2} = \binom{1}{4}_{\mathcal {B}}
$$

La matrice de passage est donc :

$$
\mathrm{P}_{\mathcal {B}, \mathcal {B}^{\prime}} = \left( \begin{array}{cc} - 1 & 1 \\ 2 & 4 \end{array} \right)
$$

On va interpréter une matrice de passage comme la matrice associée à l'application identité de E par rapport à des bases bien choisies.

### Proposition 11.

La matrice de passage $P_{B,B'}$ de la base B vers la base $B'$ est la matrice associée à l'identité $id_{E}:(E,\mathcal{B}')\to(E,\mathcal{B})$ où E est l'espace de départ muni de la base $B'$, et E est aussi l'espace d'arrivée, mais muni de la base B :

$$
\mathrm{P}_{\mathcal {B}, \mathcal {B}^{\prime}} = \mathrm{Mat}_{\mathcal {B}^{\prime}, \mathcal {B}} (\mathrm{id}_{E})
$$

Faites bien attention à l'inversion de l'ordre des bases!

Cette interprétation est un outil fondamental pour ce qui suit. Elle permet d'obtenir les résultats de façon très élégante et avec un minimum de calculs.

Démonstration. On pose $\mathcal{B} = (e_1, e_2, \ldots, e_n)$ et $\mathcal{B}' = (e_1', e_2', \ldots, e_n')$. On considère

$$
\begin{array}{r c l} \mathrm{id}_{E} & : & (E, \mathcal {B}^{\prime}) \longrightarrow (E, \mathcal {B}) \\ & & x \longmapsto \mathrm{id}_{E} (x) = x \end{array}
$$

On a $\mathrm{id}_E(e_j') = e_j' = \sum_{i=1}^{n} a_{i,j} e_i$ et $\operatorname{Mat}_{\mathcal{B}', \mathcal{B}}(\mathrm{id}_E)$ est la matrice dont la $j$ -ème colonne est formée des coordonnées de $e_j'$ par rapport à $\mathcal{B}$, soit $\begin{pmatrix} a_{1,j} \\ a_{2,j} \\ \vdots \\ a_{n,j} \end{pmatrix}$. Cette colonne est la $j$ -ème colonne de $\mathrm{P}_{\mathcal{B}, \mathcal{B}'}$.

### Proposition 12.

$$
\mathcal {B}^{\prime}
$$

1. La matrice de passage d'une base $\mathcal{B}$ vers une base $\mathcal{B}'$ est inversible et son inverse est égale à la matrice

$$
\mathcal {B}^{\prime}
$$

de passage de la base $\mathcal{B}'$ vers la base $\mathcal{B}$

$$
\boxed {\mathrm{P}_{\mathcal {B}^{\prime}, \mathcal {B}} = \left(\mathrm{P}_{\mathcal {B}, \mathcal {B}^{\prime}}\right)^{-1}}
$$

2. Si $\mathcal{B}$, $\mathcal{B}'$ et $\mathcal{B}''$ sont trois bases, alors $\boxed{\mathrm{P}_{\mathcal{B},\mathcal{B}''} = \mathrm{P}_{\mathcal{B},\mathcal{B}'} \times \mathrm{P}_{\mathcal{B}',\mathcal{B}''}}$

Démonstration.

1. On a $P_{\mathcal{B},\mathcal{B}^{\prime}} = \text{Mat}_{\mathcal{B}^{\prime},\mathcal{B}} (\text{id}_{E})$. Donc, d'après le théorème 5 caractérisant la matrice d'un isomorphisme, $\mathrm{P}_{\mathcal{B},\mathcal{B}^{\prime}}^{-1} = \left(\text{Mat}_{\mathcal{B}^{\prime},\mathcal{B}} (\text{id}_{E})\right)^{-1} = \text{Mat}_{\mathcal{B},\mathcal{B}^{\prime}} (\text{id}_{E}^{-1})$. Or $id_{E}^{-1} = id_{E}$, donc $\mathrm{P}_{\mathcal{B},\mathcal{B}^{\prime}}^{-1} = \text{Mat}_{\mathcal{B},\mathcal{B}^{\prime}} (\text{id}_{E}) = \mathrm{P}_{\mathcal{B}^{\prime},\mathcal{B}}$.

<!-- p. 21 -->
2. $\mathrm{id}_E:(E,\mathcal{B}'')\to (E,\mathcal{B})$ se factorise de la façon suivante:

$$
(E, \mathcal {B}^{\prime \prime}) \xrightarrow {\mathrm{id}_{E}} (E, \mathcal {B}^{\prime}) \xrightarrow {\mathrm{id}_{E}} (E, \mathcal {B}).
$$

Autrement dit, on écrit $id_{E} = id_{E} \circ id_{E}$. Cette factorisation permet d'écrire l'égalité suivante : $\text{Mat}_{\mathcal{B}''}, \mathcal{B}(id_{E}) = \text{Mat}_{\mathcal{B}'}, \mathcal{B}(id_{E}) \times \text{Mat}_{\mathcal{B}'', \mathcal{B}'}(id_{E})$, soit $P_{\mathcal{B}, \mathcal{B}''} = P_{\mathcal{B}, \mathcal{B}'} \times P_{\mathcal{B}', \mathcal{B}''}$.

Exemple 19.

Soit $E = \mathbb{R}^{3}$ muni de sa base canonique $\mathcal{B}$. Définissons

$$
\mathcal {B}_{1} = \left(\left( \begin{array}{c} 1 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{c} 0 \\ -1 \\ 0 \end{array} \right), \left( \begin{array}{c} 3 \\ 2 \\ -1 \end{array} \right)\right) \qquad \text {et} \qquad \mathcal {B}_{2} = \left(\left( \begin{array}{c} 1 \\ -1 \\ 0 \end{array} \right), \left( \begin{array}{c} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{c} 0 \\ 0 \\ -1 \end{array} \right)\right).
$$

Quelle est la matrice de passage de $\mathcal{B}_1$ vers $\mathcal{B}_2$ ?

On a d'abord

$$
\mathrm{P}_{\mathcal {B}, \mathcal {B}_{1}} = \left( \begin{array}{ccc} 1 & 0 & 3 \\ 1 & -1 & 2 \\ 0 & 0 & -1 \end{array} \right) \qquad \text {et} \qquad \mathrm{P}_{\mathcal {B}, \mathcal {B}_{2}} = \left( \begin{array}{ccc} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & -1 \end{array} \right).
$$

La proposition 12 implique que $P_{B,B_{2}} = P_{B,B_{1}} \times P_{B_{1},B_{2}}$. Donc on a $P_{B_{1},B_{2}} = P_{B,B_{1}}^{-1} \times P_{B,B_{2}}$. En appliquant la méthode de Gauss pour calculer $P_{B,B_{1}}^{-1}$, on trouve alors :

$$
\begin{array}{c} \mathrm{P}_{\mathcal {B}_{1}, \mathcal {B}_{2}} = \left( \begin{array}{ccc} 1 & 0 & 3 \\ 1 & -1 & 2 \\ 0 & 0 & -1 \end{array} \right)^{-1} \times \left( \begin{array}{ccc} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & -1 \end{array} \right) \\ = \left( \begin{array}{ccc} 1 & 0 & 3 \\ 1 & -1 & 1 \\ 0 & 0 & -1 \end{array} \right) \times \left( \begin{array}{ccc} 1 & 0 & 0 \\ -1 & 1 & 0 \\ 0 & 0 & -1 \end{array} \right) = \left( \begin{array}{ccc} 1 & 0 & -3 \\ 2 & -1 & -1 \\ 0 & 0 & 1 \end{array} \right). \end{array}
$$

Nous allons maintenant étudier l'effet d'un changement de bases sur les coordonnées d'un vecteur.

- Soient $\mathcal{B} = (e_1, e_2, \ldots, e_n)$ et $\mathcal{B}' = (e_1', e_2', \ldots, e_n')$ deux bases d'un même $\mathbb{K}$ -espace vectoriel $E$.

- Soit $\mathrm{P}_{\mathcal{B},\mathcal{B}'}$ la matrice de passage de la base $\mathcal{B}$ vers la base $\mathcal{B}'$.

- Pour $x \in E$, il se décompose en $x = \sum_{i=1}^{n} x_i e_i$ dans la base $\mathcal{B}$ et on note $X = \text{Mat}_{\mathcal{B}}(x) = \begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{pmatrix}_{\mathcal{B}}$.

- Ce même $x \in E$ se décompose en $x = \sum_{i=1}^{n} x_i' e_i'$ dans la base $\mathcal{B}'$ et on note $X' = \text{Mat}_{\mathcal{B}'}(x) = \begin{pmatrix} x_1' \\ x_2' \\ \vdots \\ x_n' \end{pmatrix}_{\mathcal{B}'}$.

Proposition 13.

$$
X = \mathrm{P}_{\mathcal {B}, \mathcal {B}^{\prime}} \times X^{\prime}
$$

Notez bien l'ordre!

Démonstration. $P_{\mathcal{B},\mathcal{B}'}$ est la matrice de $\mathrm{id}_{E}:(E,\mathcal{B}^{\prime})\to(E,\mathcal{B})$. On utilise que $x=\mathrm{id}_{E}(x)$ et la proposition 10. On a :

$$
X = \mathrm{Mat}_{\mathcal {B}} (x) = \mathrm{Mat}_{\mathcal {B}} \left(\mathrm{id}_{E} (x)\right) = \mathrm{Mat}_{\mathcal {B^{\prime}}, \mathcal {B}} (\mathrm{id}_{E}) \times \mathrm{Mat}_{\mathcal {B^{\prime}}} (x) = \mathrm{P}_{\mathcal {B}, \mathcal {B^{\prime}}} \times X^{\prime}
$$

<!-- p. 22 -->
### 4.3. Formule de changement de base

- Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimension finie.

- Soit $f:E\to F$ une application linéaire.

- Soient $\mathcal{B}_E$, $\mathcal{B}_F'$ deux bases de $E$.

- Soient $\mathcal{B}_F$, $\mathcal{B}_F'$ deux bases de $F$.

- Soit $P = \mathrm{P}_{\mathcal{B}_E, \mathcal{B}_F'}$ la matrice de passage de $\mathcal{B}_E$ à $\mathcal{B}_F'$.

- Soit $Q = \mathrm{P}_{\mathcal{B}_F, \mathcal{B}_F'}$ la matrice de passage de $\mathcal{B}_F$ à $\mathcal{B}_F'$.

- Soit $A = \text{Mat}_{\mathcal{B}_F, \mathcal{B}_F}(f)$ la matrice de l'application linéaire $f$ de la base $\mathcal{B}_E$ vers la base $\mathcal{B}_F$.

- Soit $B = \text{Mat}_{\mathcal{B}_F', \mathcal{B}_F'}(f)$ la matrice de l'application linéaire $f$ de la base $\mathcal{B}_E'$ vers la base $\mathcal{B}_F'$.

Théorème 6 (Formule de changement de base).

$$
B = Q^{-1} A P
$$

Démonstration. L'application $f:(E,\mathcal{B}_{F}^{\prime})\to(F,\mathcal{B}_{F}^{\prime})$ se factorise de la façon suivante :

$$
\left(E, \mathcal {B}_{E}^{\prime}\right) \xrightarrow {\mathrm{id}_{E}} \left(E, \mathcal {B}_{E}\right) \xrightarrow {f} \left(F, \mathcal {B}_{F}\right) \xrightarrow {\mathrm{id}_{F}} \left(F, \mathcal {B}_{F}^{\prime}\right),
$$

c'est-à-dire que $f = \mathrm{id}_F \circ f \circ \mathrm{id}_E$.

On a donc l'égalité de matrices suivante :

$$
\begin{array}{r c l} B & = & \mathrm{Mat}_{\mathcal {B}_{E}^{\prime}, \mathcal {B}_{F}^{\prime}} (f) \\ & = & \mathrm{Mat}_{\mathcal {B}_{F}, \mathcal {B}_{F}^{\prime}} (\mathrm{id}_{F}) \times \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (f) \times \mathrm{Mat}_{\mathcal {B}_{E}^{\prime}, \mathcal {B}_{E}} (\mathrm{id}_{E}) \\ & = & \mathrm{P}_{\mathcal {B}_{F}^{\prime}, \mathcal {B}_{F}} \times \mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (f) \times \mathrm{P}_{\mathcal {B}_{E}, \mathcal {B}_{E}^{\prime}} \\ & = & Q^{-1} A P \end{array}
$$

Dans le cas particulier d'un endomorphisme, nous obtenons une formule plus simple :

- Soit $f:E\to E$ une application linéaire.

- Soient $\mathcal{B}$, $\mathcal{B}'$ deux bases de $E$.

- Soit $P = \mathrm{P}_{\mathcal{B},\mathcal{B}'}$ la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$.

- Soit $A = \operatorname{Mat}_{\mathcal{B}}(f)$ la matrice de l'application linéaire $f$ dans la base $\mathcal{B}$.

- Soit $B = \text{Mat}_{\mathcal{B}'}(f)$ la matrice de l'application linéaire $f$ dans la base $\mathcal{B}'$.

Le théorème 6 devient alors :

Corollaire 3.

$$
B = P^{-1} A P
$$

Exemple 20.

Reprenons les deux bases de $\mathbb{R}^3$ de l'exemple 19 :

$$
\mathcal {B}_{1} = \left(\left( \begin{array}{c} 1 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{c} 0 \\ -1 \\ 0 \end{array} \right), \left( \begin{array}{c} 3 \\ 2 \\ -1 \end{array} \right)\right) \qquad \text {et} \qquad \mathcal {B}_{2} = \left(\left( \begin{array}{c} 1 \\ -1 \\ 0 \end{array} \right), \left( \begin{array}{c} 0 \\ 1 \\ 0 \end{array} \right), \left( \begin{array}{c} 0 \\ 0 \\ -1 \end{array} \right)\right).
$$

Soit $f:\mathbb{R}^{3}\to\mathbb{R}^{3}$ l'application linéaire dont la matrice dans la base $\mathcal{B}_{1}$ est :

$$
A = \operatorname{Mat}_{\mathcal {B}_{1}} (f) = \left( \begin{array}{ccc} 1 & 0 & -6 \\ -2 & 2 & -7 \\ 0 & 0 & 3 \end{array} \right)
$$

Que vaut la matrice de $f$ dans la base $\mathcal{B}_{2}$, $B = \operatorname{Mat}_{\mathcal{B}_{2}}(f)$ ?

<!-- p. 23 -->
1. Nous avions calculé que la matrice de passage de $\mathcal{B}_1$ vers $\mathcal{B}_2$ était

$$
P = \mathrm{P}_{\mathcal {B}_{1}, \mathcal {B}_{2}} = \left( \begin{array}{ccc} 1 & 0 & -3 \\ 2 & -1 & -1 \\ 0 & 0 & 1 \end{array} \right).
$$

2. On calcule aussi $P^{-1} = \begin{pmatrix} 1 & 0 & 3 \\ 2 & -1 & 5 \\ 0 & 0 & 1 \end{pmatrix}$.

3. On applique la formule du changement de base du corollaire 3 :

$$
B = P^{-1} A P = \left( \begin{array}{ccc} 1 & 0 & 3 \\ 2 & -1 & 5 \\ 0 & 0 & 1 \end{array} \right) \times \left( \begin{array}{ccc} 1 & 0 & -6 \\ -2 & 2 & -7 \\ 0 & 0 & 3 \end{array} \right) \times \left( \begin{array}{ccc} 1 & 0 & -3 \\ 2 & -1 & -1 \\ 0 & 0 & 1 \end{array} \right) = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{array} \right)
$$

C'est souvent l'intérêt des changements de base, se ramener à une matrice plus simple. Par exemple ici, il est facile de calculer les puissances $B^{k}$, pour en déduire les $A^{k}$.

### 4.4. Matrices semblables

Les matrices considérées dans ce paragraphe sont des matrices carrées, éléments de $M_{n}(\mathbb{K})$.

Définition 6.

Soient $A$ et $B$ deux matrices de $M_{n}(\mathbb{K})$. On dit que la matrice $B$ est semblable à la matrice $A$ s'il existe une matrice inversible $P \in M_{n}(\mathbb{K})$ telle que $B = P^{-1}AP$.

C'est un bon exercice de montrer que la relation « être semblable » est une relation d'équivalence dans l'ensemble $M_{n}(\mathbb{K})$ :

### Proposition 14.

- La relation est réflexive : une matrice A est semblable à elle-même.

- La relation est symétrique : si $A$ est semblable à $B$, alors $B$ est semblable à $A$.

- La relation est transitive : si A est semblable à B, et B est semblable à C, alors A est semblable à C.

### Vocabulaire :

Compte tenu de ces propriétés, on peut dire indifféremment que la matrice A est semblable à la matrice B ou que les matrices A et B sont semblables.

Le corollaire 3 se reformule ainsi :

### Corollaire 4.

Deux matrices semblables représentent le même endomorphisme, mais exprimé dans des bases différentes.

Mini-exercices.

Soit $f: \mathbb{R}^2 \to \mathbb{R}^2$ définie par $f(x, y) = (2x + y, 3x - 2y)$, Soit $v = \left( \begin{array}{c} 3 \\ -4 \end{array} \right) \in \mathbb{R}^2$ avec ses coordonnées dans la base canonique $\mathcal{B}_0$ de $\mathbb{R}^2$. Soit $\mathcal{B}_1 = \left( \begin{matrix} 3 \\ 2 \end{matrix}, \begin{matrix} 2 \\ 2 \end{matrix} \right)$ une autre base de $\mathbb{R}^2$.

1. Calculer la matrice de f dans la base canonique.

2. Calculer les coordonnées de $f(v)$ dans la base canonique.

## L15 p. 4, lignes 229-403
Et à quoi ça sert, finalement? Tout simplement, si un sous-espace vectoriel $A$ de $E$ est stable par $f$, $f|_{A}$ est encore un endomorphisme, mais de $A$. De nombreux résultats d'algèbre linéaire sont ainsi démontrés par récurrence sur la dimension.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle, $u \in \mathcal{L}(E)$ et $P_1, P_2 \in \mathbb{K}[X]$ premiers entre eux. Faisons l'hypothèse que $P_1P_2$ annule $u$.

- D'après le lemme de décomposition des noyaux : $E = \text{Ker } P_1(u) \oplus \text{Ker } P_2(u)$. Donnons-nous une base $\mathcal{B}_1$ de $\text{Ker } P_1(u)$ et une base $\mathcal{B}_2$ de $\text{Ker } P_2(u)$, puis notons $\mathcal{B}$ leur concatenation. Ensuite, $u$ commute à $P_1(u)$ et $P_2(u)$, donc $\text{Ker } P_1(u)$ et $\text{Ker } P_2(u)$ sont stables par $u$, ce qui nous permet de poser $A_1 = \text{Mat}_{\mathcal{B}_1}(u|_{\text{Ker } P_1(u)})$ et $A_2 = \text{Mat}_{\mathcal{B}_2}(u|_{\text{Ker } P_2(u)})$. Avec ces notations : $\text{Mat}_{\mathcal{B}}(u) = \begin{pmatrix} A_1 & \\ & A_2 \end{pmatrix}$. La morale de l'histoire, c'est que si on sait couper un polynôme annulateur de $u$ en morceaux, on sait couper $u$ lui-même en morceaux.

- Faisons l'hypothèse supplémentaire que $P_1 = X - \lambda_1$ et $P_2 = X - \lambda_2$ avec $\lambda_1 \neq \lambda_2$ et posons $n_1 = \dim \operatorname{Ker}(u - \lambda_1 \operatorname{Id}_E)$ et $n_2 = \dim \operatorname{Ker}(u - \lambda_2 \operatorname{Id}_E)$. Pour tout $x \in \operatorname{Ker}(u - \lambda_1 \operatorname{Id}_E)$ : $u(x) = \lambda_1 x$, donc $A_1 = \lambda_1 I_{n_1}$, et de même $A_2 = \lambda_2 I_{n_2}$. A fortiori: $\operatorname{Mat}_{\mathcal{B}}(u) = \operatorname{diag}(\lambda_1, \ldots, \lambda_1, \lambda_2, \ldots, \lambda_2)$. On dit qu'on a diagonalisé $u$, mais nous y reviendrons.

Les exemples qui précèdent et le suivant sont emblématiques de nombreux problèmes d'algèbre linéaire. En dimension finie, on peut calculer la matrice d'un endomorphisme dans n'importe quelle base, mais le résultat n'est-il pas plus éclairant dans certaines bases bien choisies? La réponse à cette question relève d'une branche de l'algèbre linéaire qu'on appelle la réduction des endomorphismes. Réduire un endomorphisme, c'est trouver une base dans laquelle sa matrice est facile à interpréter géométriquement — par exemple diagonale, triangulaire, pleine de zéros... On peut aussi réduire une matrice carrée, c'est-à-dire réduire l'endomorphisme qui lui est canoniquement associé.

Exemple Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension 2 et $f \in \mathcal{L}(E)$. Si $f$ est nilpotent d'indice 2, alors $f$ a pour matrice $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ dans une certaine base de $E$.

<!-- p. 5 -->
Démonstration On cherche une base $(e_{1}, e_{2})$ de E pour laquelle $f(e_{1}) = 0_{E}$ et $f(e_{2}) = e_{1}$. Si une telle base existe, on peut aussi l'écrire $(f(e_{2}), e_{2})$ où $e_{2}$ est un vecteur de E pour lequel $f(e_{2}) = e_{1} \neq 0_{E}$, i.e. n'appartenant pas à Ker f. Un tel choix de vecteur $e_{2}$ est-il cependant possible? Oui, $f \neq 0_{\mathscr{L}(E)}$ car f est nilpotent d'indice 2, donc Ker $f \neq E$. Donnons-nous donc un vecteur $e_{2}$ de $E \smallsetminus$ Ker f et posons $e_{1} = f(e_{2})$. Dans ces conditions, si jamais $(e_{1}, e_{2})$ est une base de E: $\text{Mat}_{(e_{1}, e_{2})}(f) = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ car $f(e_{1}) = f^{2}(e_{2}) = 0_{E}$ et $f(e_{2}) = e_{1}$ par construction.

Pour une raison de dimension, il ne nous reste plus qu'à montrer la liberté de la famille $(e_{1}, e_{2})$. Soient $\lambda, \mu \in K$. Faisons l'hypothèse que $\lambda e_{1} + \mu e_{2} = 0_{E}$. Alors $\mu e_{1} = 0_{E}$ après composition par f, or $e_{1} \neq 0_{E}$, donc $\mu = 0$. En retour, $\lambda e_{1} = 0_{E}$ donc $\lambda = 0$.

### 2 CHANGEMENTS DE BASES, ÉQUIVALENCE ET SIMILITUDE

### 2.1 CHANGEMENTS DE BASES

Définition-théorème (Matrice de passage d'une base à une autre) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle et $\mathcal{B}$, $\mathcal{B}'$ et $\mathcal{B}''$ trois bases de $E$.

On appelle matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ la matrice $\mathrm{Mat}_{\mathcal{B}}(\mathcal{B}') = \mathrm{Mat}_{\mathcal{B}',\mathcal{B}}(\mathrm{Id}_E)$, souvent notée $P_{\mathcal{B}}^{\mathcal{B}'}$.

(i) $P_{B}^{B'}$ est inversible d'inverse $P_{B'}^{B}$.

Deux choses à savoir : (i) $P_{\mathcal{B}}^{\mathcal{B}'}$ est inversible d'inverse $P_{\mathcal{B}'}^{\mathcal{B}}$. (ii)

$$
P_{\mathcal {B}}^{\mathcal {B}^{\prime}} P_{\mathcal {B}^{\prime}}^{\mathcal {B}^{\prime \prime}} = P_{\mathcal {B}}^{\mathcal {B}^{\prime \prime}}.
$$

Démonstration

(i) $P_{B}^{B'}$ est la matrice d'un isomorphisme : $\left(P_{B}^{B'}\right)^{-1} = \left(\text{Mat}_{B', B}(Id_E)\right)^{-1} = \text{Mat}_{B, B'}(Id_E)^{Id_E^{-1}} =^{Id_E} P_{B'}^{B}.$

$$
P_{\mathcal {B}}^{\mathcal {B}^{\prime}} P_{\mathcal {B}^{\prime}}^{\mathcal {B}^{\prime \prime}} = \operatorname{Mat}_{\mathcal {B}^{\prime}, \mathcal {B}} \bigl (\operatorname{Id}_{E} \bigr) \times \operatorname{Mat}_{\mathcal {B}^{\prime \prime}, \mathcal {B}^{\prime}} \bigl (\operatorname{Id}_{E} \bigr) = \operatorname{Mat}_{\mathcal {B}^{\prime \prime}, \mathcal {B}} \bigl (\operatorname{Id}_{E} \circ \operatorname{Id}_{E} \bigr) = \operatorname{Mat}_{\mathcal {B}^{\prime \prime}, \mathcal {B}} \bigl (\operatorname{Id}_{E} \bigr) = P_{\mathcal {B}}^{\mathcal {B}^{\prime \prime}}.
$$

(ii) $P_{\mathcal{B}}^{\mathcal{B}'}P_{\mathcal{B}'}^{\mathcal{B}''} = \operatorname{Mat}_{\mathcal{B}',\mathcal{B}}(\mathrm{Id}_E)\times\operatorname{Mat}_{\mathcal{B}'',\mathcal{B}'}(\mathrm{Id}_E) = \operatorname{Mat}_{\mathcal{B}'',\mathcal{B}}(\mathrm{Id}_E\circ\mathrm{Id}_E) = \operatorname{Mat}_{\mathcal{B}'',\mathcal{B}}(\mathrm{Id}_E) = P_{\mathcal{B}}^{\mathcal{B}''}$.

Théorème (Toute matrice inversible est une matrice de passage) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n \geqslant 1$, $\mathcal{B}$ une base de $E$ et $P \in \mathrm{GL}_n(\mathbb{K})$. Il existe une et une seule base $\mathcal{B}'$ de $E$ pour laquelle $P_{\mathcal{B}}^{\mathcal{B}'} = P$.

Démonstration L'application $\operatorname{Mat}_{\mathcal{B}}$ est un isomorphisme de $\mathcal{L}(E)$ sur $\mathcal{M}_n(\mathbb{K})$, donc nous pouvons noter $u$ l'unique endomorphisme de $E$ pour lequel $\operatorname{Mat}_{\mathcal{B}}(u) = P$. Par inversibilité de $P$, $u$ est un automorphisme de $E$, donc $u(\mathcal{B})$ est une base de $E$ et $P_{\mathcal{B}}^{u(\mathcal{B})} = \operatorname{Mat}_{\mathcal{B}}(u(\mathcal{B})) = \operatorname{Mat}_{\mathcal{B}}(u) = P$. Je vous laisse montrer l'unicité.

Théorème (Changement de base pour un vecteur) Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle et $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. On pose $P = P_{\mathcal{B}}^{\mathcal{B}'}$. Pour tout $x \in E$ de coordonnées $X$ dans $\mathcal{B}$ et $X'$ dans $\mathcal{B}'$ : $X = PX'$.

Démonstration L'égalité $x = \mathrm{Id}_{E}(x)$ s'écrit matriciellement dans les bases adaptées $X = PX'$.

Exemple Soit $\theta \in \mathbb{R}$ fixé. Notons $\mathcal{B} = (\vec{\imath},\vec{j})$ la base canonique de $\mathbb{R}^2$ et posons: $\left\{ \begin{array}{l} \overrightarrow{u_{\theta}} = \cos \theta \overrightarrow{\imath} + \sin \theta \overrightarrow{j}\\ \overrightarrow{v_{\theta}} = -\sin \theta \overrightarrow{\imath} + \cos \theta \overrightarrow{j}. \end{array} \right.$ On définit ainsi une base $\mathcal{B}_{\theta} = (\overrightarrow{u_{\theta}},\overrightarrow{v_{\theta}})$ de $\mathbb{R}^2$.

En outre, soit $\vec{u} = (x,y) \in \mathbb{R}^2$. Les coordonnées de $\vec{u}$ dans $\mathcal{B}$ sont bien sûr $X = \binom{x}{y}$. Si nous notons $X_\theta = \binom{x_\theta}{y_\theta}$ les coordonnées de $\vec{u}$ dans la base $\mathcal{B}_\theta$ : $\left\{ \begin{array}{l} x = x_\theta \cos \theta - y_\theta \sin \theta \\ y = x_\theta \sin \theta + y_\theta \cos \theta \end{array} \right.$ et $\left\{ \begin{array}{l} x_\theta = x \cos \theta + y \sin \theta \\ y_\theta = -x \sin \theta + y \cos \theta. \end{array} \right.$

![Figure](figures/matrices-dappli-4-p5-3.jpg)

Démonstration D'abord: $\operatorname{Mat}_{\mathcal{B}}(\mathcal{B}_{\theta}) = \begin{pmatrix} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{pmatrix}$, et cette matrice est inversible car son déterminant vaut $\cos^2 \theta + \sin^2 \theta = 1 \neq 0$. Comme voulu, $\mathcal{B}_{\theta}$ est une base de $\mathbb{R}^2$. Ensuite: $X = P_{\mathcal{B}}^{\mathcal{B}_{\theta}} X' = \begin{pmatrix} \cos \theta & -\sin \theta \\ \sin \theta & \cos \theta \end{pmatrix} X'$. Pour l'autre formule, simplement calculer l'inverse de $P_{\mathcal{B}}^{\mathcal{B}_{\theta}}: P_{\mathcal{B}_{\theta}}^{\mathcal{B}} = (P_{\mathcal{B}}^{\mathcal{B}_{\theta}})^{-1} = \begin{pmatrix} \cos \theta & \sin \theta \\ -\sin \theta & \cos \theta \end{pmatrix}$.

Théorème (Changement de bases pour une application linéaire) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions finies non nulles, $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$, $\mathcal{C}$ et $\mathcal{C}'$ deux bases de $F$ et $u \in \mathcal{L}(E, F)$. On pose: $P = P_{\mathcal{B}}^{\mathcal{B}'}$, $Q = P_{\mathcal{C}}^{\mathcal{C}'}$, $A = \operatorname{Mat}_{\mathcal{B}, \mathcal{C}}(u)$ et $A' = \operatorname{Mat}_{\mathcal{B}', \mathcal{C}'}(u)$. Alors $A' = Q^{-1}AP$.

<!-- p. 6 -->

Il est important de se donner des mots pour décrire chacune des données de cet énoncé. Tout simplement, $E$ est l'espace de départ de $u$, $F$ son espace d'arrivée, $\mathcal{B}$ et $\mathcal{C}$ sont les « anciennes » bases, i.e. les bases avant changement de bases, et $\mathcal{B}'$ et $\mathcal{C}'$ les « nouvelles » bases, i.e. les bases après changement. Départ/arrivée/ancien/nouveau!

$$
\begin{array}{c} E, \mathcal {B}^{\prime} \xrightarrow {\operatorname{Id}_{E} , P} E, \mathcal {B} \\ u, A^{\prime} \Biggl \downarrow \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad \qquad F, \mathcal {C}^{\prime} \xrightarrow {\operatorname{Id}_{F} , Q} F, \mathcal {C} \end{array}
$$

Démonstration Le diagramme ci-contre peut presque tenir lieu de preuve. L'égalité $u \circ \mathrm{Id}_E = \mathrm{Id}_F \circ u$ s'écrit matriciellement $AP = QA'$, i.e. $A' = Q^{-1}AP$.

✗ Attention ! Il y a deux formules de changement de bases, une pour les vecteurs et une pour les applications linéaires, merci de ne pas les confondre!

Théorème (Changement de bases et matrice $J_r$ ) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions respectives $p$ et $n$ et $u \in \mathcal{L}(E, F)$ de rang $r$. Pour une certaine base $\mathcal{B}$ de $E$ et une certaine base $\mathcal{C}$ de $F: \quad \mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u) = J_r$ où $J_r = \begin{pmatrix} I_r & 0 \\ 0 & 0 \end{pmatrix} \in \mathcal{M}_{n,p}(\mathbb{K})$.

Démonstration Soient $\mathcal{B} = (e_i)_{1\leqslant j\leqslant p}$ une base de $E$ et $\mathcal{C} = (f_i)_{1\leqslant i\leqslant n}$ une base de $F$. Est-il possible d'imposer à ces bases que la matrice de $u$ y soit $J_r$ ?

- Pour que les $p-r$ dernières colonnes de $\mathrm{Mat}_{\mathcal{B},\mathcal{C}}(u)$ soient nulles, il faut et il suffit que les vecteurs $e_{r+1},\ldots,e_{p}$ soient éléments de $\mathrm{Ker}u$ et linéairement indépendants. Comme $\mathrm{Ker}u$ est de dimension $p-r$ d'après le théorème du rang, nous n'avons qu'à choisir pour famille $(e_{j})_{r+1\leqslant j\leqslant p}$ une base de $\mathrm{Ker}u$ et la compléter simplement en une base $\mathcal{B}$ de $E$.

- Pour que les $r$ premières colonnes de $\mathrm{Mat}_{\mathscr{B},\mathscr{C}}(u)$ soient ce qu'on veut, on peut poser $f_j = u(e_j)$ pour tout $j \in [[1,r]]$, puis compléter en une base $\mathscr{C}$ de $F$, mais ce n'est possible que si la famille $(f_j)_{1 \leqslant j \leqslant r}$ est libre. Or la famille $(e_j)_{1 \leqslant j \leqslant r}$ engendre par construction un supplémentaire $I$ de $\operatorname{Ker} u$ dans $E$, donc $u|_I$ est un isomorphisme de $I$ sur $\operatorname{Im} u$. La famille $(f_j)_{1 \leqslant j \leqslant r} = (u(e_j))_{1 \leqslant j \leqslant r}$ est ainsi libre.

Ces deux points garantissent bien l'existence de deux bases $\mathcal{B}$ et $\mathcal{C}$ pour lesquelles $\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(u)=J_{r}$.

### 2.2 MATRICES ÉQUIVALENTES

Définition-théorème (Matrices équivalentes)

- Définition : Soient $A, B \in \mathcal{M}_{n,p}(\mathbb{K})$. On dit que $B$ est équivalente à $A$ s'il existe deux matrices $P \in \mathrm{GL}_p(\mathbb{K})$ et $Q \in \mathrm{GL}_n(\mathbb{K})$ inversibles pour lesquelles $B = Q^{-1}AP$.

- Premier exemple fondamental : Si B a été obtenue à partir de A après une série d'opérations élémentaires, alors B est équivalente à A.

- Deuxième exemple fondamental : Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions finies non nulles, $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$, $\mathcal{C}$ et $\mathcal{C}'$ deux bases de $F$ et $u \in \mathcal{L}(E,F)$. La matrice $\operatorname{Mat}_{\mathcal{B}',\mathcal{C}'}(u)$ est équivalente à la matrice $\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(u)$.

Démonstration Pour le premier exemple fondamental, se souvenir du fait que les opérations élémentaires peuvent être vues comme des multiplications par des matrices inversibles. Le deuxième exemple fondamental n'est qu'une reformulation du théorème de changement de base pour une application linéaire.

Montrer qu'une matrice B est équivalente à une matrice A, c'est les interpréter toutes les deux comme des applications linéaires et tâcher de passer de A à B en changeant de bases au départ avec P ET à l'arrivée avec Q INDÉPENDAMMENT. Cette indépendance du changement de base qu'on effectue au départ et de celui qu'on effectue à l'arrivée fait de l'équivalence un concept souple.

Théorème (Propriétés de la relation d'équivalence)

(i) Relation d'équivalence : La relation d'équivalence sur $\mathcal{M}_{n,p}(\mathbb{K})$ est une... relation d'équivalence — mais pas dans le même sens!

(ii) Caractérisation par le rang : Deux matrices de $\mathcal{M}_{n,p}(\mathbb{K})$ sont équivalentes si et seulement si elles ont le même rang. Cela revient aussi à dire que toute matrice de $\mathcal{M}_{n,p}(\mathbb{K})$ de rang r est équivalente à $J_{r}$.

En résumé, le concept d'équivalence est si souple qu'un seul entier — le rang — suffit à le caractériser.

<!-- p. 7 -->

Démonstration

(i) Soient $A, B, C \in \mathcal{M}_{n,p}(\mathbb{K})$.

Réflexivité : A est équivalente à A car $I_{p}$ et $I_{n}$ sont inversibles et $A = I_{n}^{-1}AI_{p}$.

Symétrie : Si $B$ est équivalente à $A$, i.e. $B = Q^{-1}AP$ pour certaines matrices $P \in \mathrm{GL}_p(\mathbb{K})$ et $Q \in \mathrm{GL}_n(\mathbb{K})$, alors $P^{-1}$ et $Q^{-1}$ sont inversibles et $A = (Q^{-1})^{-1}BP^{-1}$, donc $A$ est équivalente à $B$.

Transitivité : Si $B$ est équivalente à $A$ et $C$ équivalente à $B$, i.e. $B = Q^{-1}AP$ et $C = Q'^{-1}BP'$ pour certaines matrices $P, P' \in \mathrm{GL}_p(\mathbb{K})$ et $Q, Q' \in \mathrm{GL}_n(\mathbb{K})$, alors $PP'$ et $QQ'$ sont inversibles et :

$C = Q'^{-1}BP' = Q'^{-1}Q^{-1}APP' = (QQ')^{-1}A(PP'),\quad \text{donc } C \text{ est équivalente à } A.$

(ii) Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ de rang $r$. Notons $\widehat{A}$ l'application linéaire canoniquement associée à $A$ et $\mathcal{B}_n$ et $\mathcal{B}_p$ les bases canoniques respectives de $\mathbb{K}^n$ et $\mathbb{K}^p$. On rappelle que $\mathrm{Mat}_{\mathcal{B}_p, \mathcal{B}_n}(\widehat{A}) = A$. Or d'après un théorème précédent, $\mathrm{Mat}_{\mathcal{B}, \mathcal{C}}(\widehat{A}) = J_r$ pour certaines bases $\mathcal{B}$ de $\mathbb{K}^p$ et $\mathcal{C}$ de $\mathbb{K}^n$, donc si on pose $P = P_{\mathcal{B}_p}^{\mathcal{B}}$ et $Q = P_{\mathcal{B}_n}^{\mathcal{C}}$, alors $J_r = Q^{-1}AP$ par changement de base, donc $A$ et $J_r$ sont équivalentes.

### 2.3 MATRICES SEMBLABLES ET TRACE D'UN ENDOMORPHISME

Définition-théorème (Matrices semblables)

- Définition : Soient $A, B \in \mathcal{M}_{n}(\mathbb{K})$. On dit que $B$ est semblable à $A$ (sur $\mathbb{K}$ ) s'il existe une matrice $P \in \mathrm{GL}_{n}(\mathbb{K})$ inversible pour laquelle $B = P^{-1}AP$.

- Exemple fondamental : Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle, $u \in \mathcal{L}(E)$ et $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. Les matrices $\operatorname{Mat}_{\mathcal{B}}(u)$ et $\operatorname{Mat}_{\mathcal{B}'}(u)$ sont alors semblables.

Démonstration Dans l'exemple fondamental, si on pose $P = P_{\mathcal{B}'}$, alors $\text{Mat}_{\mathcal{B}'}(u) = P^{-1}\text{Mat}_{\mathcal{B}}(u)P$ par changement de base.

✗ Attention ! On a vite fait de confondre équivalence et similitude. La relation de similitude n'est définie que pour des matrices CARRÉES, et dans l'exemple fondamental, on travaille avec des ENDOMorphismes et on a les MÊMES BASES AU DÉPART ET À L'ARRIVÉE — donc deux bases B et B' au lieu des quatre B, C, B' et C' de l'équivalence.

La similitude offre ainsi beaucoup moins de souplesse que l'équivalence. Toute base est un point de vue depuis lequel on peut observer et mesurer le monde ambiant et toute matrice carrée/tout endomorphisme est une manière de transformer ce monde, de le tordre. Pour comprendre géométriquement un endomorphisme $u$, on part d'une base $\mathcal{B}$, on la transforme en la passant par $u$ et on compare le résultat obtenu à $\mathcal{B}$. L'écart entrée-sortie observé est alors caractéristique de $u$, mais une autre base de référence aurait pu être choisie. Ce qui compte avec la similitude, c'est qu'on travaille avec LA MÊME BASE AU DÉPART ET À L'ARRIVÉE. On transforme cette base, puis on la compare au résultat obtenu.

Théorème (Propriétés de la relation de similitude)

(i) Relation d'équivalence : La relation de similitude sur $\mathcal{M}_{n}(\mathbb{K})$ est une relation d'équivalence.

(ii) Invariance du rang et de la trace par similitude : Deux matrices semblables de $\mathcal{M}_{n}(\mathbb{K})$ ont même trace et même rang.

Démonstration

(i) Reprendre la preuve du résultat analogue pour les matrices équivalentes.

(ii) Soient $A, B \in \mathcal{M}_n(\mathbb{K})$. Si $A$ et $B$ sont semblables, disons $B = P^{-1}AP$ avec $P \in \mathrm{GL}_n(\mathbb{K})$, elles sont équivalentes, donc de même rang, et $\operatorname{tr}(B) = \operatorname{tr}\big(P^{-1}(AP)\big) = \operatorname{tr}\big((AP)P^{-1}\big) = \operatorname{tr}(A)$ d'après les propriétés de la trace.

Exemple Les matrices $\begin{pmatrix}1&2&3\\1&1&3\\2&2&0\end{pmatrix}$ et $\begin{pmatrix}1&2&3\\2&2&0\\1&1&3\end{pmatrix}$ ne sont pas semblables car elles n'ont pas la même trace, mais elles sont équivalentes car on peut passer de l'une à l'autre par une opération élémentaire très simple.

Example Les matrices $\begin{pmatrix}0&1&1\\0&0&0\\0&0&1\end{pmatrix},\begin{pmatrix}1&0&0\\1&0&1\\0&0&0\end{pmatrix}$ et $\begin{pmatrix}0&4&2\\0&0&0\\0&0&1\end{pmatrix}$ sont semblables.

<!-- p. 8 -->
Démonstration Notons $(e_1, e_2, e_3)$ la base canonique de $\mathbb{R}^3$ et $f$ l'endomorphisme de $\mathbb{R}^3$ canoniquement associé à la matrice $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$. Comme: $f(e_1) = (0, 0, 0)$, $f(e_2) = e_1$ et $f(e_3) = e_1 + e_3$, la matrice de $f$ dans la base $(e_3, e_1, e_2)$ est la matrice $\begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$, donc $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$ sont semblables. De la même manière: $f(e_1) = (0, 0, 0)$, $f(4e_2) = 4e_1$ et $f(2e_3) = 2e_1 + 2e_3$, donc la matrice de $f$ dans la base $(e_1, 4e_2, 2e_3)$ est $\begin{pmatrix} 0 & 4 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, donc les matrices $\begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ et $\begin{pmatrix} 0 & 4 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ sont semblables.

Définition (Trace d'un endomorphisme en dimension finie) Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie non nulle. Pour tout $u \in \mathcal{L}(E)$, la trace de la matrice $\operatorname{Mat}_{\mathcal{B}}(u)$ ne dépend pas du choix de la base $\mathcal{B}$ de $E$ choisie. On l'appelle trace de $u$, notée $\operatorname{tr}(u)$.

- Linéarité : Pour tous $u, v \in \mathcal{L}(E)$ et $\lambda, \mu \in \mathbb{K}$ : $\operatorname{tr}(\lambda u + \mu v) = \lambda \operatorname{tr}(u) + \mu \operatorname{tr}(v)$.

- Effet sur une composée : Pour tous $u, v \in \mathcal{L}(E)$ et $g \in \mathrm{GL}(E)$ : $\operatorname{tr}(uv) = \operatorname{tr}(vu)$ et $\operatorname{tr}(gug^{-1}) = \operatorname{tr}(u)$.

Démonstration Il nous suffit de justifier la définition. Or pour toutes bases $\mathcal{B}$ et $\mathcal{B}'$ de $E$, les matrices $\operatorname{Mat}_{\mathcal{B}}(u)$ et $\operatorname{Mat}_{\mathcal{B}'}(u)$ étant semblables, nous venons de voir qu'elles ont même trace.

Exemple Soient E un K-espace vectoriel de dimension finie et p un projecteur de E. Alors $\operatorname{tr}(p) = \operatorname{rg}(p)$.

Démonstration Donnons-nous une base $\mathcal{B}$ de $E$ adaptée à la décomposition $E = \operatorname{Imp} \oplus \operatorname{Ker} p$ et posons $n = \dim E$ et $r = \operatorname{rg}(p)$. Alors $\operatorname{Mat}_{\mathcal{B}}(p) = \begin{pmatrix} I_r & \\ & 0_{n-r} \end{pmatrix}$. A fortiori: $\operatorname{tr}(p) = \operatorname{tr}\bigl (\operatorname{Mat}_{\mathcal{B}}(p)\bigr) = \operatorname{tr}\begin{pmatrix} I_r & \\ & 0_{n-r} \end{pmatrix} = r = \operatorname{rg}(p)$.

### 3 INTRODUCTION À LA DIAGONALISATION

### D'UN ENDOMORPHISME OU D'UNE MATRICE CARRÉE

Les concepts de ce dernier paragraphe ne figurent pas au programme de MPSI, il font partie du domaine de la réduction évoqué plus haut et vous les étudierez avec plus de profondeur en deuxième année, mais je crois qu'il vaut mieux les découvrir en première année si on souhaite comprendre les tenants et les aboutissants du chapitre en cours.

Pour comprendre un endomorphisme, on l'a vu, on peut envisager de le casser en endomorphismes plus petits par restriction à des sous-espaces stables. Qu'en est-il en particulier des droites stables? Quelle lumière une droite stable jette-t-elle sur un endomorphisme? Soient $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie $n \geqslant 1$ et $u \in \mathcal{L}(E)$. Faisons l'hypothèse que $u$ possède une droite stable $\mathrm{Vect}(e_1)$ avec $e_1 \in E$ non nul. Dans ces conditions, $u(e_1) \in \mathrm{Vect}(e_1)$ par stabilité, donc $u(e_1) = \lambda_1 e_1$ pour un certain $\lambda_1 \in \mathbb{K}$. Complétons maintenant $(e_1)$ en une base $\mathcal{B} = (e_1, \ldots, e_n)$ de $E$. La matrice de $u$ dans $\mathcal{B}$ s'écrit alors :

## L16 p. 13, lignes 573-786
Une équation de Im A est donc $-2y_{1} + y_{2} + y_{3} = 0$.

### II Changements de bases, équivalence et similitude

### 1 Matrice de changement de base

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension $n$.

Définition 7

Soit B et $B'$ deux bases de E. On appelle matrice de passage de B à $B'$ la matrice de la famille $B'$ dans la base B.

Notation Dans la suite, la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ sera notée $\mathcal{P}_{B\to B'}$.

### Remarques

- Une matrice de passage est toujours une matrice carrée.

- On a, par définition, $\mathcal{P}_{\mathcal{B}\to\mathcal{B}^{\prime}}=\mathrm{Mat}_{\mathcal{B}}(\mathcal{B}^{\prime})$. Ainsi :

\* la matrice de passage de $\mathcal{B}$ à $\mathcal{B}'$ s'obtient en écrivant, colonne par colonne, les coordonnées, dans la base $\mathcal{B}$, des vecteurs de la base $\mathcal{B}'$ ;

\* on a aussi $\mathcal{P}_{\mathcal{B}\to \mathcal{B}^{\prime}} = \mathrm{Mat}_{\mathcal{B}}\big(\mathrm{Id}_{E}(\mathcal{B}^{\prime})\big) = \mathrm{Mat}_{\mathcal{B}^{\prime},\mathcal{B}}(\mathrm{Id}_{E})$

<!-- p. 14 -->
$\sqrt{\text{Ex. 17. Dans } \mathbb{R}^2}$, notons $\mathcal{B}_0 = (e_1, e_2)$ la base canonique et $\mathcal{B} = (u_1, u_2)$ avec $u_1 = \left( \begin{array}{c}3\\ 2 \end{array} \right)$ et $u_2 = \left( \begin{array}{c}1\\ -1 \end{array} \right)$. Les vecteurs $u_1$ et $u_2$ n'étant pas colinéaires, $\mathcal{B}$ est bien une base de $\mathbb{R}^2$.

- La matrice de passage $\mathcal{P}_{\mathcal{B}_0 \to \mathcal{B}}$ s'écrit immédiatement : $\mathcal{P}_{\mathcal{B}_0 \to \mathcal{B}} = \left( \begin{array}{cc} 3 & 1 \\ 2 & -1 \end{array} \right)$.

- Pour déterminer la matrice de passage $\mathcal{P}_{\mathcal{B}\to\mathcal{B}_{0}}$, décomposons $e_{1}$ et $e_{2}$ dans la base $\mathcal{B}$ :

$$
e_{1} = \frac {1}{5} (u_{1} + 2 u_{2}) \quad \text { et } \quad e_{2} = \frac {1}{5} (u_{1} - 3 u_{2}).
$$

Par suite, on a $P_{B\to B_{0}}=\frac{1}{5}\left(\begin{array}{cc}1 & 1 \\ 2 & -3\end{array}\right)$.

Remarque Dans $\mathbb{IK}^n$, les vecteurs sont le plus souvent donnés par leur écriture dans la base canonique $\mathcal{B}_0$ ; comme on le voit sur l'exemple précédent, l'écriture d'une matrice de passage du type $\mathcal{P}_{\mathcal{B}_0\to \mathcal{B}}$ se fait alors sans aucun calcul.

Cette remarque vaut aussi pour $\mathbb{K}_n[X]$ et $\mathcal{M}_{n,p}(\mathbb{K})$.

Cette matrice permet d'écrire les formules de changement de base.

Proposition 18

Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$ et $x\in E$. Si l'on note $X = \mathrm{Mat}_{\mathcal{B}}(x)$, $X' = \mathrm{Mat}_{\mathcal{B}'}(x)$ et $P = \mathcal{P}_{\mathcal{B}\to \mathcal{B}'}$, alors on a $X = PX'$.

Démonstration page 967

Principe de démonstration. Partir de l'expression de x dans la base $B'$, puis exprimer chaque vecteur de $B'$ dans la base B.

Attention En conservant les notations précédentes, on retiendra que la matrice de passage $\mathcal{P}_{\mathcal{B}\to\mathcal{B}^{\prime}}$ :

- donne les coordonnées des vecteurs de $\mathcal{B}'$ dans la base $\mathcal{B}$ ;

- mais, étant donné un vecteur $x$, permet d'obtenir ses coordonnées dans $\mathcal{B}$ à partir de ses coordonnées dans $\mathcal{B}'$, et non l'inverse.

Proposition 19

Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. La matrice de passage $\mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$ est inversible et :

$$
\left(\mathcal {P}_{\mathcal {B} \to \mathcal {B}^{\prime}}\right)^{-1} = \mathcal {P}_{\mathcal {B}^{\prime} \to \mathcal {B}}.
$$

Démonstration page 967

Remarques Soit $A \in \mathcal{GL}_n(\mathbb{IK})$ et $\mathcal{B}$ est une base de $E$.

- Il existe une base $\mathcal{B}'$ de $E$ telle que $A = \mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$. En effet, si l'on considère $\mathcal{B}'$ la famille dont la matrice dans la base $\mathcal{B}$ est $A$ (i.e. la famille dont le $j$ -ème vecteur a pour coordonnées dans $\mathcal{B}$ la $j$ -ème colonne de $A$ ), alors $\mathcal{B}'$ est une base de $E$ car $A$ est inversible, et l'on a $A = \mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$.

- Il existe une base $\mathcal{B}'$ de $E$ telle que $A = \mathcal{P}_{\mathcal{B}' \to \mathcal{B}}$. En effet, selon le premier point, on peut considérer $\mathcal{B}'$ une base de $E$ telle que $A^{-1} = \mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$. D'après la proposition 19, on a alors $A = \mathcal{P}_{\mathcal{B}' \to \mathcal{B}}$.

<!-- p. 15 -->
### 2 Changement de bases et applications linéaires Cas général

Proposition 20

Soit E et F deux K-espaces vectoriels de dimension finie ainsi que  $u \in \mathcal{L}(E, F)$.

Soit  $B_{E}$  et  $B_{E}^{\prime}$  deux bases de E, ainsi que  $B_{F}$  et  $B_{F}^{\prime}$  deux bases de F.

Si l'on note :

$A = \text{Mat}_{\mathcal{B}_{E}, \mathcal{B}_{F}}(u), \quad A' = \text{Mat}_{\mathcal{B}_{E}^{\prime}, \mathcal{B}_{F}^{\prime}}(u), \quad P = \mathcal{P}_{\mathcal{B}_{E} \to \mathcal{B}_{E}^{\prime}} \quad \text{et} \quad Q = \mathcal{P}_{\mathcal{B}_{F} \to \mathcal{B}_{F}^{\prime}},$

alors on a :

$A' = Q^{-1}AP.$

Démonstration. Soit $x \in E$. Notons :

$$
X = \operatorname{Mat}_{\mathcal {B}_{E}} (x), \quad X^{\prime} = \operatorname{Mat}_{\mathcal {B}_{E}^{\prime}} (x), \quad Y = \operatorname{Mat}_{\mathcal {B}_{F}} \bigl (u (x) \bigr) \quad \text {et} \quad Y^{\prime} = \operatorname{Mat}_{\mathcal {B}_{F}^{\prime}} \bigl (u (x) \bigr).
$$

- Par définition de la matrice $A$, on a $Y = AX$. D'autre part, par définition des matrices $P$ et $Q$, on a :

$$
X = P X^{\prime} \quad \text { et } \quad Y = Q Y^{\prime}.
$$

La relation $Y = AX$ s'écrit donc $QY' = APX'$, ou encore $Y' = Q^{-1}APX'$.

- D'autre part, par définition de la matrice $A'$, on a $Y' = A'X'$. On obtient donc :

$$
A^{\prime} X^{\prime} = Q^{-1} A P X^{\prime}.
$$

Le vecteur $x$ ayant été pris quelconque dans $E$, cette relation est vraie pour toute ma-trice $X' \in \mathcal{M}_{p,1}(\mathbb{K})$ (en notant $p = \dim E$ ). On en déduit l'égalité des applications linéaires canoniquement associées aux matrices $A'$ et $Q^{-1}AP$, donc des matrices elles-mêmes :

$$
A^{\prime} = Q^{-1} A P.
$$

### Cas des endomorphismes

Le résultat suivant est un cas particulier de la proposition 20.

Corollaire 21

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie et $u \in \mathcal{L}(E)$. Soit $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$. Si l'on note:

$$
A = \mathrm{Mat}_{\mathcal {B}} (u), \quad A^{\prime} = \mathrm{Mat}_{\mathcal {B}^{\prime}} (u) \qquad \mathrm{et} \qquad P = \mathcal {P}_{\mathcal {B} \to \mathcal {B}^{\prime}},
$$

alors on a :

$$
A^{\prime} = P^{-1} A P.
$$

### 3 Matrices équivalentes et rang

Équivalence à $J_{r}$ pour une matrice de rang $r$

Soit $r\in [[0,\min (n,p)]$

On note $J_{r}^{(n,p)}$ la matrice de $\mathcal{M}_{n,p}(\mathbb{K})$ dont les r premières colonnes sont les r premiers vecteurs de la base canonique de $K^{n}$ et les p-r dernières sont nulles; il est immédiat que le rang de la matrice $J_{r}^{(n,p)}$ vaut r.

$$
J_{r}^{(n, p)} = \left( \begin{array}{cccccc} 1 & 0 & \dots & \dots & \dots & 0 \\ 0 & \ddots & \ddots & & & \vdots \\ \vdots & \ddots & 1 & 0 & \dots & 0 \\ \vdots & & 0 & 0 & \dots & 0 \\ \vdots & & \vdots & \vdots & & \vdots \\ 0 & \dots & 0 & 0 & \dots & 0 \\ \hline r & & & p - r \end{array} \right) \Bigg ] r
$$

<!-- p. 16 -->

Ex. 18. Quelques exemples concrets de matrices $J_{2}^{(\cdot)}$ :

$$
J_{2}^{(2, 3)} = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \end{array} \right) ; \quad J_{2}^{(3, 3)} = \left( \begin{array}{ccc} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{array} \right) \quad \text {et} \quad J_{2}^{(3, 4)} = \left( \begin{array}{cccc} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array} \right).
$$

Ex. 19. Pour tout $(n,p) \in (\mathbb{N}^{*})^{2}$, la matrice $J_{0}^{(n,p)}$ est la matrice nulle.

Ex. 20. Pour tout $n \in \mathbb{N}^*$, on a $J_n^{(n,n)} = I_n$.

Notation En général, il n'y a pas d'ambiguïté sur la taille des matrices manipulées. On s'autorise alors à noter simplement $J_r$ au lieu de $J_r^{(n,p)}$.

Proposition 22

Soit $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de dimensions respectives $p$ et $n$, ainsi que $u \in \mathcal{L}(E, F)$. Si $r = \operatorname{rg}(u)$, alors il existe deux bases $\mathcal{B}_E$ et $\mathcal{B}_F$, de $E$ et $F$ respectivement, telles que :

$$
\mathrm{Mat}_{\mathcal {B}_{E}, \mathcal {B}_{F}} (u) = J_{r}.
$$

Démonstration page 967

Principe de démonstration. On suppose $\operatorname{rg} u = r$ et l'on construit une base $\mathcal{B}_E$ de $E$ et $\mathcal{B}_F$ une base de $F$ telles que $\operatorname{Mat}_{\mathcal{B}_E, \mathcal{B}_F}(u) = J_r$. La base $\mathcal{B}_E$ sera construite en complétant une base de $\operatorname{Ker} u$ en une base de $E$.

Définition 8

Soit $(A, B) \in \mathcal{M}_{n,p}(\mathbb{K})^2$. On dit que les matrices $A$ et $B$ sont équivalentes s'il existe $(P, Q) \in \mathcal{GL}_n(\mathbb{K}) \times \mathcal{GL}_p(\mathbb{K})$ tel que $B = PAQ$.

Remarque La relation « être équivalente à » est une relation d'équivalence sur l'ensemble $\mathcal{M}_{n,p}(\mathbb{IK})$ :

réflexivité : toute matrice A est équivalente à elle-même, puisque $A = I_{n}AI_{p}$ ;

symétrie : si B = PAQ, alors $A = P^{-1}BQ^{-1}$ ;

transitivité : si $B = P_{1}AQ_{1}$ et $C = P_{2}BQ_{2}$, alors $C = \underbrace{P_{2}P_{1}}_{\in\mathcal{G}\mathcal{L}_{n}(\mathbb{K})} A \underbrace{Q_{1}Q_{2}}_{\in\mathcal{G}\mathcal{L}_{p}(\mathbb{K})}$.

Proposition 23

Une matrice est de rang r si, et seulement si, elle est équivalente à la matrice $J_{r}$.
Démonstration page 968.

Corollaire 24

Deux matrices de même taille sont équivalentes si, et seulement si, elles ont même rang.

Démonstration. Soit $(A,B)\in \mathcal{M}_{n,p}(\mathbb{K})^2$

- Si $\operatorname{rg}(A) = \operatorname{rg}(B) = r$, alors $A$ et $B$ sont équivalentes à $J_r$. Par transitivité de la relation « être équivalente à » (cf. remarque de la présente page), $A$ et $B$ sont alors équivalentes.

<!-- p. 17 -->
- Réciproquement, si $A$ et $B$ sont équivalentes, il existe $(P,Q)\in\mathcal{GL}_{n}(\mathbb{K})\times\mathcal{GL}_{p}(\mathbb{K})$ tel que $B=PAQ$. Alors $\mathrm{rg}(A)=\mathrm{rg}(B)$ par invariance du rang par multiplication par une matrice inversible (cf. propositions 15 et 16 de la page 954 page 954).

Corollaire 25

Une matrice et sa transposée ont même rang.

Démonstration page 968.

Conséquence Puisque les vecteurs colonnes de $A^{T}$ sont les transposés des vecteurs lignes de A, l'invariance du rang par transposition nous dit que le rang de A, dont on sait déjà qu'il vaut le rang de la famille de ses colonnes, est aussi égal au rang de la famille de ses lignes.

## L16 p. 19, lignes 914-1079
- sinon, on a $\operatorname{rg} A_2 = 1$ et donc $\operatorname{rg} A = 3$.

### 4 Matrices semblables et trace

### Matrices semblables

Définition 9

Exo 25.16

Soit $(A,B)\in\mathcal{M}_{n}(\mathbb{K})^{2}$. On dit que A et B sont semblables s'il existe une ma-trice $P\in\mathcal{GL}_{n}(\mathbb{K})$ telle que $B=P^{-1}AP$.

Remarque La relation « être semblable à » est une relation d’équivalence sur $\mathcal{M}_{n}(\mathbb{I}\mathsf{K})$ :

réflexivité : toute matrice A est semblable à elle-même, puisque $A = I_{n}^{-1}AI_{n}$ ;

symétrie : si $B = P^{-1}AP$, alors $A = Q^{-1}BQ$ avec $Q = P^{-1}$ ;

transitivité : si $B = P^{-1}AP$ et $C = Q^{-1}BQ$, alors $C = R^{-1}AR$ avec R = PQ.

<!-- p. 20 -->
Ex. 23. Soit $A \in \mathcal{M}_{n}(\mathbb{IK})$. Si $P \in \mathcal{GL}_{n}(\mathbb{IK})$ et $B \in \mathcal{M}_{n}(\mathbb{IK})$ vérifient $A = PBP^{-1}$, alors l'associativité du produit matriciel donne, pour tout $k \in \mathbb{IN}^{*}$ :

$$
\begin{array}{r l} & A^{k} = (P B P^{-1})^{k} = \underbrace {(P B P^{-1}) \cdots (P B P^{-1})}_{k \text {facteurs}} \\ & \qquad = P B \underbrace {(P^{-1} P)}_{= I_{n}} B \dots B \underbrace {(P^{-1} P)}_{= I_{n}} B P^{-1} = P B^{k} P^{-1}. \end{array}
$$

Si $B^{k}$ est aisée à calculer (par exemple si elle est diagonale), cela offre un moyen efficace de calculer $A^{k}$.

Remarque Une récurrence permet d'établir rigoureusement : $\forall k\in\mathbb{N}\quad A^{k}=PB^{k}P^{-1}$.

### Interprétation en termes de matrices d'endomorphismes

Remarque Si $u$ est un endomorphisme de $E$ de dimension finie, et si $A$ et $B$ représentent toutes deux l'endomorphisme $u$, alors $A$ et $B$ sont semblables. En effet, si $\mathcal{B}$ et $\mathcal{B}'$ sont deux bases de $E$ telles que $A = \mathrm{Mat}_{\mathcal{B}}(u)$ et $B = \mathrm{Mat}_{\mathcal{B}'}(u)$, alors on a $B = P^{-1}AP$ avec $P = \mathcal{P}_{\mathcal{B} \to \mathcal{B}'}$.

Le résultat suivant donne en quelque sorte la réciproque de la remarque précédente.

Proposition 29

Soit $A \in \mathcal{M}_n(\mathbb{K})$ et $u \in \mathcal{L}(E)$. Supposons que $\mathcal{B}$ soit une base de $E$ telle que $A = \mathrm{Mat}_{\mathcal{B}}(u)$. Si $B \in \mathcal{M}_n(\mathbb{K})$ est une matrice semblable à $A$, alors il existe une base $\mathcal{B}'$ de $E$ telle que $B = \mathrm{Mat}_{\mathcal{B}'}(u)$.

Démonstration. Les matrices $A$ et $B$ étant semblables, on peut considérer $P \in \mathcal{GL}_n(\mathbb{K})$ telle que $B = P^{-1}AP$. Soit alors $\mathcal{B}'$ la base de $E$ tel que $\mathcal{P}_{\mathcal{B} \to \mathcal{B}'} = P$ (cf. remarque de la page 956). D'après la formule de changement de base pour les endomorphismes (cf. corollaire 21 de la page 957), on a :

$$
\operatorname{Mat}_{\mathcal {B}^{\prime}} (u) = P^{-1} A P \qquad \text {et donc} \qquad B = \operatorname{Mat}_{\mathcal {B}^{\prime}} (u).
$$

Remarque C'est essentiellement comme cela qu'il faut comprendre le fait que deux matrices sont semblables : elles représentent le même endomorphisme dans deux bases différentes.

Ex. 24. Retrouvons, à l'aide des endomorphismes, le fait que si $A \in \mathcal{M}_{n}(\mathbb{K})$ et $B \in \mathcal{M}_{n}(\mathbb{K})$ vérifient $A = PBP^{-1}$ avec $P \in \mathcal{GL}_{n}(\mathbb{K})$, alors on a : $\forall k \in \mathbb{N}$. $A^{k} = PB^{k}P^{-1}$ (ce qui a été obtenu de manière calculatoire à l'exemple 23). Notons $u \in \mathcal{L}(\mathbb{K}^{n})$ l'endomorphisme canoniquement associé à $A$. Si $\mathcal{B}$ est la base de $\mathbb{K}^{n}$ telle que $P = \mathcal{P}_{\mathcal{B}_{0} \to \mathcal{B}}$ ( $\mathcal{B}_{0}$ désignant la base canonique), alors on a $B = \text{Mat}_{\mathcal{B}}(u)$.

Pour $k \in IN$, on a alors $A^{k} = \operatorname{Mat}_{\mathcal{B}_{0}}(u^{k})$ et $B^{k} = \operatorname{Mat}_{\mathcal{B}}(u^{k})$. Par suite, la formule de changement de base pour les endomorphismes donne $A^{k} = PB^{k}P^{-1}$.

<!-- p. 21 -->
Ex. 25. Soit $A \in \mathcal{M}_n(\mathbb{K})$ vérifiant $A^2 = A$. En notant $p \in \mathcal{L}(\mathbb{K}^n)$ l'endomorphisme canoniquement associé à $A$, on a $p^2 = p$, autrement dit $p$ est un projecteur. Par suite, les deux sous-espaces vectoriels $\text{Ker}(p - \text{Id}_{\mathbb{K}^n})$ et $\text{Ker}(p)$ sont supplémentaires dans $E$.

En notant $r = \operatorname{rg}(A) = \operatorname{rg}(p)$, si $\mathcal{B} = (e_1, \ldots, e_r, e_{r+1}, \ldots, e_n)$ est une base de $\mathbb{K}^n$ adaptée à la décomposition $\mathbb{K}^n = \operatorname{Ker}(p - \operatorname{Id}_{\mathbb{K}^n}) \oplus \operatorname{Ker}(p)$, on a alors :

$$
\operatorname{Mat}_{\mathcal {B}} (p) = \operatorname{Diag} (\underbrace {1 , \ldots , 1}_{r \text {termes}}, 0, \ldots , 0) \qquad i. e. \qquad \operatorname{Mat}_{\mathcal {B}} (p) = J_{r}.
$$

La matrice A est donc semblable à $J_{r}$.

Ex. 26. Sur le même principe, si $A \in \mathcal{M}_{n}(\mathbb{K})$ vérifie $A^{2} = I_{n}$, alors l'endomorphisme $s$ canoniquement associé à $A$ vérifie $s^{2} = \mathrm{Id}_{\mathbb{K}^{n}}$, donc est une symétrie. Par suite, on a :

$$
\mathbb {K}^{n} = \operatorname{Ker} (s - \operatorname{Id}_{\mathbb {K}^{n}}) \oplus \operatorname{Ker} (s + \operatorname{Id}_{\mathbb {K}^{n}}).
$$

Si B est une base adaptée à cette décomposition, alors on a :

$$
\operatorname{Mat}_{\mathcal {B}} (s) = D \quad \text {où} \quad D = \operatorname{Diag} (\underbrace {1 , \ldots , 1}_{p \text {termes}},-1, \ldots ,-1) \quad \text {avec} \quad p = \dim \operatorname{Ker} (s - \operatorname{Id}_{\mathbb {K}^{n}}).
$$

Ainsi, les deux matrices A et D sont semblables.

### Trace

La trace d'une matrice carrée A, notée tr A, est la somme de ses coefficients diagonaux; autrement dit, si  $A = (a_{i,j})_{1 \leqslant i,j \leqslant n}$, alors on a tr  $A = \sum_{i=1}^{n} a_{i,i}$.

Proposition 30

L'application tr : $\mathcal{M}_{n}(\mathbb{K})\to \mathbb{K}$ est une forme linéaire sur $\mathcal{M}_{n}(\mathbb{K})$.

Démonstration. Immédiat en introduisant les coefficients des matrices.

Proposition 31

Pour tout $(A,B)\in \mathcal{M}_{n,p}\times \mathcal{M}_{p,n}(\mathbb{K})$, on a $\operatorname {tr}(AB) = \operatorname {tr}(BA)$.

.Démonstration page 969.

Principe de démonstration. On exprime tr(AB) à l'aide d'une somme double, et l'on constate que tr(BA) s'exprime à l'aide de la même somme.

Remarque Dans la proposition précédente, si $n \neq p$, les matrices A et B sont de tailles différentes, mais les matrices AB et BA sont bien carrées : on a $AB \in \mathcal{M}_{n}(\mathbb{K})$ et $BA \in \mathcal{M}_{p}(\mathbb{K})$.

<!-- p. 22 -->
### Chapitre 25. Représentation matricielle

Deux matrices semblables ont même trace.

Corollaire 32 : Deux matrices semblables ont même trace.

Démonstration. Soit $(A, B) \in \mathcal{M}_{n}(\mathbb{K})^{2}$. Supposons A et B semblables. Soit $P \in \mathcal{GL}_{n}(\mathbb{K})$ telle que $B = P^{-1}AP$. Par associativité du produit matriciel et en utilisant la proposition 31 :

$$
\begin{array}{r l} & {\operatorname{tr} (B) = \operatorname{tr} (P^{-1} A P) = \operatorname{tr} \big ((P^{-1}) (A P) \big)} \\ & {\qquad = \operatorname{tr} \big ((A P) (P^{-1}) \big) = \operatorname{tr} \big ((A) (P P^{-1}) \big) = \operatorname{tr} (A I_{n}) = \operatorname{tr} (A).} \end{array}
$$

Définition 11

Soit $u \in \mathcal{L}(E)$. On appelle trace de $u$, et l'on note $\operatorname{tr}(u)$, la trace commune des matrices représentant $u$ dans une base de $E$.

Démonstration. La validité de cette définition vient du fait que si $\mathcal{B}$ et $\mathcal{B}'$ sont deux bases de $E$, alors pour tout $u \in \mathcal{L}(E)$, les matrices $\mathrm{Mat}_{\mathcal{B}}(u)$ et $\mathrm{Mat}_{\mathcal{B}'}(u)$ sont semblables, d'après la formule de changement de base pour les endomorphismes; elles ont donc même trace d'après le corollaire 32.

Proposition 33

Soit $E$ un $\mathbb{K}$ -espace vectoriel de dimension finie. L'application $\operatorname{tr}:\mathcal{L}(E)\to\mathbb{K}$ est une forme linéaire sur $E$ et vérifie de plus:

$$
\forall (u, v) \in \mathcal {L} (E)^{2} \quad \operatorname{tr} (u \circ v) = \operatorname{tr} (v \circ u).
$$

Démonstration page 969

Principe de démonstration. Si l'on fixe $\mathcal{B}$ une base de $E$, alors $\operatorname{tr}(u) = \operatorname{tr}\left(\operatorname{Mat}_{\mathcal{B}}(u)\right)$

### Proposition 34

La trace d'un projecteur est égale à son rang.

Démonstration. Soit $p$ un projecteur d'un $\mathbb{K}$ -espace vectoriel $E$ de dimension $n$. Puisque $p$ est un projecteur, $\operatorname{Ker} p$ et $\operatorname{Im} p$ sont supplémentaires dans $E$. Par suite, si l'on note $r = \dim \operatorname{Im} p = \operatorname{rg} p$, et si l'on considère une base $\mathcal{B} = (e_1, \ldots, e_n)$ adaptée à la décomposition $E = \operatorname{Im} p \oplus \operatorname{Ker} p$, alors on a :

$$
\mathrm{Mat}_{\mathcal {B}} (p) = \mathrm{Diag} (\underbrace {1 , \ldots , 1}_{r \text {termes}}, 0, \ldots , 0) = J_{r}.
$$

Il est alors immédiat que $\operatorname{tr}(p) = \operatorname{tr}\left(\operatorname{Mat}_{\mathcal{B}}(p)\right) = r$, c'est-à-dire $\operatorname{tr}(p) = \operatorname{rg}(p)$.

Exo 25.18. Il est alors immédiat que $\operatorname{tr}(p)=\operatorname{tr}(\operatorname{Mat}_{\mathcal{B}}(p))=r$, c'est-à-dire $\operatorname{tr}(p)=\operatorname{rg}(p)$ (accolade « $r$ termes »).

<!-- p. 23 -->
### Démonstrations

Proposition 1 Notons $\mathcal{B}_E = (e_1, \ldots, e_p)$ et $\mathcal{B}_F = (f_1, \ldots, f_n)$.

Linéarité. Étant donné $(u,v)\in\mathcal{L}(E,F)^{2}$ ainsi que $\lambda\in IK$, posons :

## L16 p. 25, lignes 1206-1271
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

$$
\forall i \in [ [ 1, n ] ] \quad x_{i} = \sum_{j = 1}^{n} p_{i, j} x_{j}^{\prime} \qquad i. e. \qquad X = P X^{\prime}.
$$

Proposition 19 On a $\mathcal{P}_{\mathcal{B}\to \mathcal{B}^{\prime}} = \mathrm{Mat}_{\mathcal{B}^{\prime},\mathcal{B}}(\mathrm{Id}_E)$ et $\mathcal{P}_{\mathcal{B}^{\prime}\to \mathcal{B}} = \mathrm{Mat}_{\mathcal{B},\mathcal{B}^{\prime}}(\mathrm{Id}_E)$. Ainsi on a (cf. proposition 4 de la page 948):

$$
\begin{array}{r l} & {\mathcal {P}_{\mathcal {B}^{\prime} \to \mathcal {B}} \mathcal {P}_{\mathcal {B} \to \mathcal {B}^{\prime}} = \mathrm{Mat}_{\mathcal {B}, \mathcal {B}^{\prime}} (\mathrm{Id}_{E}) \mathrm{Mat}_{\mathcal {B}^{\prime}, \mathcal {B}} (\mathrm{Id}_{E})} \\ & {\qquad = \mathrm{Mat}_{\mathcal {B}^{\prime}, \mathcal {B}^{\prime}} (\mathrm{Id}_{E} \circ \mathrm{Id}_{E}) = \mathrm{Mat}_{\mathcal {B}^{\prime}} (\mathrm{Id}_{E}) = I_{n}.} \end{array}
$$

D'où le résultat, d'après la proposition 14 de la page 954.

Proposition 22 Le théorème du rang donne dim $\operatorname{Ker} u = \dim E - \operatorname{rg} u$, i.e. dim $\operatorname{Ker} u = p - r$. Soit $(e_{r+1}, e_{r+2}, \ldots, e_p)$ une base de $\operatorname{Ker} u$. Complétons cette famille libre en une base de $E$ :

$$
\mathcal {B}_{E} = (e_{1}, \dots , e_{r}, e_{r + 1}, \dots , e_{p}).
$$

Pour tout $i \in [1, r]$, posons alors $f_i = u(e_i)$. Le sous-espace $H = \text{Vect}(e_{r+1}, \ldots, e_p)$ étant un supplémentaire de $\text{Ker } u$ dans $E$, la restriction de $u$ à $H$ est injective, donc la famille $(f_1, \ldots, f_r)$ est libre; on peut donc la compléter en une base de $F$ :

$$
\mathcal {B}_{F} = (f_{1}, \dots , f_{r}, f_{r + 1}, \dots , f_{n}).
$$

Par construction, on a alors $\operatorname{Mat}_{\mathcal{B}_{E},\mathcal{B}_{F}}(u)=J_{r}$. D'où le résultat.

<!-- p. 26 -->
### Chapitre 25. Représentation matricielle

Proposition 23 Soit $A \in \mathcal{M}_{n,p}(\mathbb{K})$ ; notons $u \in \mathcal{L}(\mathbb{K}^p, \mathbb{K}^n)$ son application linéaire canoniquement associée.

- Supposons $\operatorname{rg} A = r$. On a alors $\operatorname{rg} u = r$. D'après la proposition 22 de la page 958, il existe deux bases $\mathcal{B}$ et $\mathcal{C}$, de $\mathbb{K}^p$ et $\mathbb{K}^n$ respectivement, telles que $\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(u) = J_r$. La formule de changement de bases pour les applications linéaires donne alors le résultat annoncé : en effet, en notant $P$ la matrice de passage de la base canonique de $\mathbb{K}^p$ à $\mathcal{B}$, et $Q$ la matrice de passage de la base canonique de $\mathbb{K}^n$ à $\mathcal{C}$, on a $J_r = Q^{-1}AP$.

- Réciproquement, si $M$ et $J_r$ sont équivalentes, alors il existe $(P,Q) \in \mathcal{GL}_n(\mathbb{IK}) \times \mathcal{GL}_p(\mathbb{IK})$ tel que $M = PJ_rQ$. On a alors $\operatorname{rg}(M) = \operatorname{rg}(J_r) = r$, car la multiplication par une matrice invertible ne modifie pas le rang (cf. propositions 15 et 16 page 954).

Corollaire 25 Soit $A \in \mathcal{M}_{n,p}(\mathbb{IK})$. Notons $r = \operatorname{rg}(A)$. On sait alors que la matrice $A$ est équivalente à $J_r^{(n,p)}$. Soit $(P,Q) \in \mathcal{GL}_n(\mathbb{IK}) \times \mathcal{GL}_p(\mathbb{IK})$ tel que $A = PJ_r^{(n,p)}Q$. Transposons :

$$
A^{T} = Q^{T} J_{r}^{(n, p)^{T}} P^{T} \quad i. e. \quad A^{T} = Q^{T} J_{r}^{(p, n)} P^{T}.
$$

Puisque les matrices $P^{T}$ et $Q^{T}$ sont inversibles (car la transposition préserve l'inversibilité), les matrices $A^{T}$ et $J_{r}^{(p,n)}$ sont équivalentes, autrement dit $\operatorname{rg}\left(A^{T}\right)=r$.

Proposition 26 Toute sous-matrice de A est obtenue, à partir de A, en supprimant certaines colonnes et lignes. Par récurrence finie, il suffit de traiter le cas où $\widetilde{A}$ est obtenue, à partir de A, par suppression d'une colonne ou d'une ligne.

- Dans le cas de la suppression d'une colonne, la famille des colonnes de $\widetilde{A}$ est une sous-famille de celle des colonnes de $A$. On a donc $\operatorname{rg}(\widetilde{A}) \leqslant \operatorname{rg}(A)$.

- Dans le cas de la suppression d'une ligne, c'est la famille des lignes de $\tilde{A}$ qui est une sous-famille de celle des lignes de $A$, avec la même conséquence : $\mathrm{rg}(\widetilde{A}) \leqslant \mathrm{rg}(A)$.

Proposition 27 Notons $r = \operatorname{rg}(A)$.

## L16 p. 26, lignes 1278-1318
- Il reste à prouver que si $\widetilde{A} \in \mathcal{GL}_p(\mathbb{IK})$ est une sous-matrice carrée et inversible de $A$, alors $p \leqslant r$. Soit $\widetilde{A} \in \mathcal{GL}_p(\mathbb{IK})$ une telle sous-matrice. Alors :

\* d'une part, par inversibilité de $\widetilde{A}$, on a $p = \mathrm{rg}(\widetilde{A})$ ;

\* d'autre part, d'après la proposition 26 de la page 959, on a $\operatorname{rg}(A) \leqslant \operatorname{rg}(A)$.

<!-- p. 27 -->
Proposition 31 Notons $A = (a_{i,j})_{(i,j)\in [[1,n]]\times [[1,p]]}$ et $B = (b_{i,j})_{(i,j)\in [[1,p]]\times [[1,n]]}$.

Pour tout $i \in [[1, n]]$, on a $[AB]_{i,i} = \sum_{j=1}^{p} a_{i,j} b_{j,i}$, donc :

$$
\operatorname{tr}\left(AB\right) = \sum_{i = 1}^{n}\sum_{j = 1}^{p}a_{i,j}b_{j,i} = \sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}a_{i,j}b_{j,i}.
$$

De même, pour tout $j \in [[1, p]]$, on a $[BA]_{j,j} = \sum_{i=1}^{n} b_{j,i} a_{i,j}$, donc :

$$
\operatorname{tr}\left(BA\right) = \sum_{j = 1}^{p}\sum_{i = 1}^{n}b_{j,i} a_{i,j} = \sum_{\substack{1\leqslant i\leqslant n\\ 1\leqslant j\leqslant p}}a_{i,j} b_{j,i}.
$$

On a donc obtenu tr (AB) = tr (BA).

Proposition 33 Soit B une base de E. L'application tr : $\mathcal{L}(E) \to \mathbb{K}$ vérifie :

$$
\forall u \in \mathcal {L} (E) \quad \operatorname{tr} (u) = \operatorname{tr} \left(\operatorname{Mat}_{\mathcal {B}} (u)\right).
$$

L'application tr : $\mathcal{L}(E) \to \mathbb{K}$ est donc linéaire, comme composée des deux applications linéaires :

$$
\begin{array}{ccc} \mathcal {L} (E) & \longrightarrow & \mathcal {M}_{n} (\mathbb {K}) \\ u & \longmapsto & \operatorname{Mat}_{\mathcal {B}} (u) \end{array} \qquad \text {et} \qquad \begin{array}{ccc} \mathcal {M}_{n} (\mathbb {K}) & \longrightarrow & \mathbb {K} \\ A & \longmapsto & \operatorname{tr} (A). \end{array}
$$

D'autre part, pour $(u,v)\in\mathcal{L}(E)^{2}$, on a :

$$
\begin{array}{l l} \operatorname{tr} (u \circ v) = \operatorname{tr} \left(\operatorname{Mat}_{\mathcal {B}} (u \circ v)\right) = \operatorname{tr} \left(\operatorname{Mat}_{\mathcal {B}} (u) \operatorname{Mat}_{\mathcal {B}} (v)\right) & \text {(matrice d^{\prime} une composée)} \\ = \operatorname{tr} \left(\operatorname{Mat}_{\mathcal {B}} (v) \operatorname{Mat}_{\mathcal {B}} (u)\right) & \text {(propriété de la trace)} \\ = \operatorname{tr} \left(\operatorname{Mat}_{\mathcal {B}} (v \circ u)\right) = \operatorname{tr} (v \circ u). \end{array}
$$
