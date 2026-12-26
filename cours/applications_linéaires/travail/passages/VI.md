# Dossier de la partie VI

## Plan

I. Applications linéaires : définition et exemples
II. Opérations et isomorphismes
III. Noyau, image et équations linéaires
IV. Applications linéaires et familles de vecteurs
V. Endomorphismes
VI. Projecteurs et symétries
  A. Projecteurs
    1. Définition
    2. Propriétés
    3. Caractérisation
    4. Exemples
  B. Symétries
    1. Définition
    2. Propriétés
    3. Caractérisation
    4. Exemples
  C. Polynômes d'un endomorphisme
    1. Définition et règles de calcul
    2. Décomposition des noyaux
VII. Formes linéaires et hyperplans

## Notations

| contexte | rôle | notation | variantes renommées |
|---|---|---|---|
| global | corps des scalaires (R ou C) | $\mathbb{K}$ | IK, K |
| global | espaces vectoriels de départ, d'arrivée, troisième espace | $E, F, G$ | |
| global | applications linéaires | $u, v, w$ | f, g (L2, L8, L10) |
| global | ensemble des applications linéaires | $\mathcal{L}(E,F)$ | |
| global | ensemble des endomorphismes | $\mathcal{L}(E)$ | |
| global | groupe linéaire | $\mathrm{GL}(E)$ | GL cursif (L1, L3) |
| global | identité | $\mathrm{Id}_E$ | id_E (L8, L10) |
| global | vecteurs quelconques | $x, y$ | u, v (L10) |
| global | composantes d'un vecteur de K^n | $(x_1,\dots,x_n)$ | |
| global | composantes d'un vecteur de R^2 ou R^3 | $(x,y,z)$ | |
| global | vecteurs nuls | $0_E, 0_F$ | 0 quand il n'y a pas d'ambiguïté |
| global | scalaires | $\lambda, \mu, \alpha$ | β, a, b |
| global | noyau, image | $\operatorname{Ker} u, \operatorname{Im} u$ | |
| global | sous-espaces vectoriels de E et de F | $E', F'$ | A, B (L2) |
| global | sous-espace engendré | $\operatorname{Vect}(x_1,\dots,x_n)$ | |
| global | base de E | $\mathcal{B}=(e_i)_{i\in I}$ | |
| global | coordonnées dans une base | $(\lambda_i)_{i\in I}$ | |
| global | fonctions réelles | $f, g$ | |
| global | fonctions paires, fonctions impaires | $\mathcal{P},\ \mathcal{I}$ | P, I gothiques (L2) |
| global | fonctions de R dans R | $\mathbb{R}^{\mathbb{R}}$ | F(R, R) cursif (L10) |
| global | applications de E dans F | $F^{E}$ | F(E, F) cursif (L10) |
| global | fonctions de classe C^k | $\mathcal{C}^k(I,\mathbb{R})$ | |
| global | polynômes, polynômes de degré au plus n | $\mathbb{K}[X],\ \mathbb{K}_n[X]$ | |
| global | matrices | $\mathcal{M}_{n,p}(\mathbb{K})$ | M_{n,p} (L10) |
| global | matrices symétriques, antisymétriques | $\mathcal{S}_n(\mathbb{K}),\ \mathcal{A}_n(\mathbb{K})$ | |
| global | transposée | $M^{\mathsf{T}}$ | |
| global | restriction | $u_{\vert E'}$ | |
| global | intervalle d'entiers | $\llbracket 1,n \rrbracket$ | [1, n] |
| VI | sous-espaces supplémentaires d'un projecteur ou d'une symétrie | $F_1, F_2$ | F, G (L2, L8, L10) |
| VI | décomposition d'un vecteur | $x = x_1 + x_2$ | f + g (L2), x_F + x_G (L8), v + w (L10) |
| VI | projecteur, projecteur associé | $p, q$ | p' (L2) |
| VI | symétrie | $s$ | |
| VI | polynôme évalué en un endomorphisme | $P(u)$ | P(f) (L2) |

## Décisions

| id | parties | notions | décision |
|---|---|---|---|
| D1 | toutes | - | K désigne R ou C ; familles et bases finies, sauf dans R150 et R253 (base infinie, hors programme) |
| D2 | toutes | - | dimension, rang, matrice d'une application, noyau et image d'une matrice : autres chapitres, ne pas les utiliser, même dans une preuve ou une remarque. « Espace de dimension 1 » devient « droite vectorielle » |
| D3 | toutes | - | le chapitre Espaces vectoriels vient avant : sous-espaces, Vect, familles libres et génératrices, bases, supplémentaires et sous-espaces affines sont connus. X donne AX et l'inverse d'une matrice sont connus aussi |
| D18 | VI | R187, R214, R191, R218 | F_1 et F_2 partout, et x = x_1+x_2, aussi dans les figures |
| D19 | VI | R208 | L2 l480 : lire « projection sur F », et non « par rapport à F » |
| D20 | VI | R213 | L8 l338-345 : la phrase est coupée par le changement de page ; lire l338, puis l343, puis l341. Si Q est constant, l'image est {0} |
| D21 | VI | R234, R238 | la section VI.C est hors programme : ne rien en utiliser ailleurs |
| D22 | VI | R238 | L2 l629 : lire (U_1P_1)(u)(x) dans Ker P_2(u) ; il manque (x) |

## Figures à insérer dans cette partie (toutes)

| image | ce qu'elle montre | notion |
|---|---|---|
| appli-1-p11-2.jpg | droites F1 et F2, parallélogramme, x = x_1+x_2, x_1 = p(x) sur F1 | R190 |
| appli-1-p13-2.jpg | droites F1 et F2, x, x_1 = p(x), x_2, -x_2 et s(x) = x_1-x_2 | R217 |
| appli-5-p17-1.jpg | deux dessins : plan F et droite G, x = f+g ; à gauche p(x) = f, à droite s(x) = f-g ; renommer F en F_1, G en F_2, f en x_1, g en x_2 | R191, R187, R214 |
| appli-5-p18-1.jpg | plan R_2[X], droite X^3R[X], 2X^3+X²-4 projeté sur X²-4 | R212 |
| appli-5-p19-1.jpg | plan S_n(K), droite A_n(K), M = S+A et son image S-A | R233 |
| appli-5-p19-3.jpg | plan F et droite G, p(x), p'(x), -p'(x) et s(x) | R218, R198 |
| appli-p9-5.jpg | même dessin que appli-1-p11-2.jpg, à ne tracer qu'une fois | R190 |
| appli-p11-4.jpg | même dessin que appli-1-p13-2.jpg, à ne tracer qu'une fois | R217 |
| ev-appli-2-p5-2.jpg | plan F, droite G, x, p(x) et s(x) sur un seul dessin ; même idée que appli-5-p17-1.jpg | R191 |
| ev-dim-finie-appli-3-p37-2.jpg | droites F et G, u = v+w, v = p(u) ; même dessin que appli-1-p11-2.jpg | R190 |
| ev-dim-finie-appli-3-p38-1.jpg | plan F, droite G passant par 0, (x,y,z) et son image p(x,y,z) dans F, segment parallèle à G | R210 |
| ev-dim-finie-appli-3-p41-1.jpg | même dessin que ev-dim-finie-appli-3-p37-2.jpg, à ne tracer qu'une fois | R190 |

## Cadre des sources (hypothèses valables dans toute la zone)

| zone | cadre |
|---|---|
| L1:l24-1312 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L3:l27-1392 | K est R ou C ; E, F, G sont des K-espaces vectoriels |
| L2:l1-459 | K est un corps quelconque dans la source ; ici K est R ou C |
| L2:l463-592 | E est un K-espace vectoriel, F et G sont supplémentaires dans E |
| L2:l594-649 | E est un K-espace vectoriel, f est un endomorphisme de E |
| L8:l1-118 | E et F sont des K-espaces vectoriels |
| L8:l295-323 | f est un endomorphisme de E |
| L10:l555-1113 | K est un corps quelconque dans la source ; ici K est R ou C |
| L10:l854-1003 | E et F sont des K-espaces vectoriels, f est une application linéaire de E dans F |

## Énoncés des autres parties (pour les renvois)

R5 Images de 0_E et de -x
R8 Image d'une combinaison linéaire finie
R9 Restriction d'une application linéaire à un sous-espace vect
R10 Caractérisation avec un seul scalaire
R12 Caractérisation avec deux scalaires
R22 Forme générale des applications linéaires de R^p dans R^n
R64 L(E,F) est un espace vectoriel
R65 Combinaison linéaire d'applications linéaires
R66 Composée de deux applications linéaires
R67 Bilinéarité de la composition
R73 Réciproque d'un isomorphisme
R74 Composée de deux isomorphismes
R76 Être isomorphe est une relation d'équivalence
R86 Image directe d'un sous-espace vectoriel
R87 Image réciproque d'un sous-espace vectoriel
R90 Le noyau et l'image sont des sous-espaces vectoriels
R93 Surjective si et seulement si Im u = F
R94 Injective si et seulement si Ker u = {0_E}
R97 Inclusions entre noyaux et entre images d'une composée
R98 v∘u est nulle si et seulement si Im u est inclus dans Ker v
R99 Noyau d'une restriction
R124 Ensemble des solutions de u(x) = b
R132 Image d'un sous-espace engendré par une famille finie
R134 Image d'une famille génératrice ; Im u avec une base
R135 Surjectivité et familles génératrices
R136 Image d'une famille libre par une application injective
R137 Injectivité, surjectivité, bijectivité avec l'image d'une ba
R138 Application (x_1,…,x_n) donne x_1e_1+…+x_ne_n, famille libre
R142 Existence et unicité de u avec u(e_i) = f_i sur une base
R145 u est nulle si et seulement si elle s'annule sur une base
R151 Application linéaire définie sur deux sous-espaces supplémen
R154 Application linéaire définie sur une somme directe de p sous
R155 Combinaisons linéaires et composées d'endomorphismes
R156 L'identité est élément neutre pour la composition
R164 Anneau et algèbre des endomorphismes
R166 Règles de calcul sur les itérés
R167 Formule du binôme pour deux endomorphismes qui commutent
R168 Factorisation de u^n - v^n pour deux endomorphismes qui comm
R174 Réciproque d'un automorphisme
R175 Composée de deux automorphismes
R177 Puissances d'un automorphisme
R184 Une homothétie commute avec tout endomorphisme
R185 Réciproque d'une homothétie de rapport non nul
R186 Si u(x) est colinéaire à x pour tout x, alors u est une homo
R247 Une forme linéaire est nulle ou surjective
R250 e_i^* donne la coordonnée d'indice i ; x est la somme des e_
R255 Base duale d'une base finie
R263 Un sous-espace est un hyperplan si et seulement s'il a une d
R265 Toute droite non incluse dans H est un supplémentaire de H
R270 Deux formes linéaires non nulles de même noyau sont proporti
R273 Avec une base finie, un hyperplan est décrit par une équatio

## Erreurs des sources déjà repérées

ERREUR | R238 | - | L2 p.20 | (U_1P_1)(f) est dans Ker P_2(f) | (U_1P_1)(f)(x) est dans Ker P_2(f) | le noyau contient des vecteurs

## Lignes du tableau

| id | notion | nature | sources | place | décision |
|---|---|---|---|---|---|
| R187 | Projection sur F_1 parallèlement à F_2 | définition | L1:l533-543,L2:l466-472,L3:l460-470,L8:l60-62,l78,L10:l726-728 | VI.A.1 | garder L1 |
| R188 | La projection est bien définie | remarque | L1:l545-549,L3:l472 | VI.A.1 | garder L1 |
| R189 | Base et direction d'une projection ou d'une symétrie | définition | L2:l474 | VI.A.1 | garder L2 |
| R190 | Projection dans le plan | figure | L1:l551,L3:l474,L10:l730,L10:l956 | VI.A.1 | garder L1 |
| R191 | Projection et symétrie dans l'espace | figure | L2:l476-478,L8:l96 | VI.A.1 | garder L2 |
| R192 | Projecteur, sans préciser les sous-espaces | définition | L1:l626-628,L3:l538-540 | VI.A.1 | garder L1 |
| R193 | Projection sur E et projection sur {0_E} | remarque | L1:l589-593,L3:l512-516 | VI.A.1 | garder L1 |
| R194 | Un projecteur est linéaire ; son image, son noyau et ses vecteurs invariants | proposition + preuve | L1:l598-608,L1:l1122-1154,L2:l494-500,L3:l518-530,L3:l1128-1160,L10:l732-744,L10:l952-954,l958-966 | VI.A.2 | garder L1 |
| R195 | Propriétés d'un projecteur avec ses restrictions à F_1 et F_2 | preuve | L2:l515-521 | VI.A.2 | autre preuve de R194 |
| R196 | Un projecteur vérifie p∘p = p | propriété + preuve | L2:l494-500,L2:l515-521,L8:l64,l80-82,L10:l746-748 | VI.A.2 | garder L10 |
| R197 | Projecteurs associés p et Id_E - p | propriété | L1:l610-614,L3:l532-536 | VI.A.2 | à compléter : preuve avec x = x_1 + x_2 |
| R198 | p + q = Id_E et p∘q = q∘p = 0 pour deux projecteurs associés | propriété | L2:l582-590 | VI.A.2 | à compléter : preuve |
| R199 | Noyau de u - λ Id_E | remarque | L2:l509-513 | VI.A.2 | garder L2 |
| R200 | Projecteurs et symétries définis par leurs restrictions | exemple | L1:l925-935,L3:l841-852 | VI.A.2 | garder L1 |
| R201 | Caractérisation des projecteurs par p linéaire et p∘p = p | théorème + preuve | L1:l630-640,L1:l1156-1182,L2:l525-527,L3:l543-555,L3:l1162-1190,L8:l104-112 | VI.A.3 | garder L1 |
| R202 | E = Im p ⊕ Ker p par analyse-synthèse | preuve | L2:l529-535 | VI.A.3 | autre preuve de R201 |
| R203 | Décomposition x = p(x) + (x - p(x)) | remarque | L1:l642-646,L2:l525-527,L3:l557-561 | VI.A.3 | garder L1 |
| R204 | Caractériser un projecteur | méthode | L8:l311-323 | VI.A.3 | garder L8 |
| R205 | Projection de R^3 sur Vect((1,0,0)) | exemple | L1:l553-567,L3:l479-491 | VI.A.4 | garder L1 |
| R206 | Partie réelle et partie imaginaire, projecteurs associés de C | exemple | L1:l569-575,L1:l616-622,L3:l493-496 | VI.A.4 | mixte |
| R207 | Projections sur les fonctions paires et sur les fonctions impaires | exemple | L1:l577-585,L3:l498-508,L10:l769-775 | VI.A.4 | garder L1 |
| R208 | Projection sur le plan x+y+z = 0 parallèlement à Vect((1,1,1)) | exemple | L2:l480-492 | VI.A.4 | à compléter : donner la formule en coordonnées, sans matrice d'application |
| R209 | Projection sur le plan x-y-z = 0 | exemple | L10:l751-765 | VI.A.4 | garder L10 |
| R210 | Projection sur un plan de R^3 parallèlement à une droite | figure | L10:l767 | VI.A.4 | garder L10 |
| R211 | Projecteur de R[X] sur R_2[X] de direction X^3R[X] | exemple | L2:l537-539,l543 | VI.A.4 | garder L2 |
| R212 | Projecteur de R[X] sur R_2[X] | figure | L2:l541 | VI.A.4 | garder L2 |
| R213 | Reste dans la division euclidienne par Q | exemple | L8:l325-349 | VI.A.4 | garder L8 |
| R214 | Symétrie par rapport à F_1 parallèlement à F_2 | définition | L1:l649-663,L2:l466-472,L3:l563-573,L8:l78,l84-94 | VI.B.1 | garder L1 |
| R215 | La symétrie est bien définie | remarque | L1:l667,L3:l577 | VI.B.1 | garder L1 |
| R216 | Relation s = 2p - Id_E | propriété + preuve | L1:l669-675,L2:l582-590,L3:l579-585 | VI.B.1 | garder L1 |
| R217 | Symétrie dans le plan | figure | L1:l677,L3:l587 | VI.B.1 | garder L1 |
| R218 | Projections associées et symétrie dans l'espace | figure | L2:l592 | VI.B.1 | garder L2 |
| R219 | Symétrie, sans préciser les sous-espaces | définition | L1:l720-722,L3:l638-640 | VI.B.1 | garder L1 |
| R220 | Une symétrie est linéaire ; vecteurs invariants et vecteurs changés en leur opposé | proposition + preuve | L1:l697-715,L1:l1185-1199,L2:l494,l502-506,L3:l618-636,L3:l1193-1207 | VI.B.2 | garder L1 |
| R221 | Propriétés d'une symétrie avec ses restrictions à F_1 et F_2 | preuve | L2:l523 | VI.B.2 | autre preuve de R220 ; à compléter : fin de la preuve laissée au lecteur |
| R222 | Une symétrie est un automorphisme et s^{-1} = s | corollaire + preuve | L1:l768-772,L2:l494,l502-506,L3:l687-691,L8:l98-102 | VI.B.2 | garder L1 |
| R223 | Caractérisation des symétries par s linéaire et s∘s = Id_E | théorème + preuve | L1:l724-736,L1:l1201-1215,L2:l545-549,L3:l642-654,L3:l1209-1223,L8:l114-118 | VI.B.3 | garder L1 |
| R224 | E = Ker(s-Id_E) ⊕ Ker(s+Id_E) par analyse-synthèse | preuve | L2:l551-562 | VI.B.3 | autre preuve de R223 |
| R225 | E est somme directe de Ker(s-Id_E) et de Ker(s+Id_E) | remarque | L1:l744-750,L2:l545-549,L3:l664-670 | VI.B.3 | garder L1 |
| R226 | Caractériser une symétrie | méthode | L8:l295-309 | VI.B.3 | garder L8 |
| R227 | Montrer que deux sous-espaces sont supplémentaires avec un projecteur ou une symétrie | méthode | L1:l752,L3:l672 | VI.B.3 | garder L1 |
| R228 | Symétrie de R^3 par rapport à Vect((1,0,0)) | exemple | L1:l683-687,L3:l591-603 | VI.B.4 | garder L1 |
| R229 | Conjugaison dans C | exemple | L1:l689,L3:l608 | VI.B.4 | garder L1 |
| R230 | f(x) donne f(-x), symétrie par rapport aux fonctions paires | exemple | L1:l691-697,L2:l572-580,L3:l610-614 | VI.B.4 | garder L2 |
| R231 | L'échange des coordonnées de K^2 est une symétrie | exemple | L1:l738-740,L3:l656-660 | VI.B.4 | à compléter : donner Ker(s-Id) et Ker(s+Id) |
| R232 | La transposition est une symétrie de M_n(K) | exemple | L1:l756-764,L2:l564-568,L3:l675-683 | VI.B.4 | garder L1 |
| R233 | Transposition, symétrie de M_n(K) | figure | L2:l570 | VI.B.4 | garder L2 |
| R234 | Polynômes d'un endomorphisme | définition | L2:l197 | VI.C.1 | HP PT/PTSI |
| R235 | Règles de calcul sur P(u) | propriété | L2:l600-608 | VI.C.1 | HP PT/PTSI |
| R236 | Polynôme annulateur d'un endomorphisme | définition | L2:l594-596 | VI.C.1 | HP PT/PTSI |
| R237 | Polynômes annulateurs des projecteurs et des symétries | exemple | L2:l598 | VI.C.1 | HP PT/PTSI |
| R238 | Lemme de décomposition des noyaux | théorème + preuve | L2:l611-617,L2:l619-631 | VI.C.2 | HP PT/PTSI |
| R239 | Lemme des noyaux, cas de r polynômes | preuve | L2:l633-635 | VI.C.2 | HP PT/PTSI ; à compléter : écrire les étapes du cas général sur le modèle de deux polynômes |
| R240 | Équation y''-3y'+2y = 0 par le lemme des noyaux | exemple | L2:l637-649 | VI.C.2 | HP PT/PTSI |

# Extraits des sources

## L1 p. 10, lignes 525-780
### Remarques

- Une homothétie commute avec tout endomorphisme.

- Si $\lambda \neq 0$ alors l'homothétie de rapport $\lambda$ est un automorphisme dont la réciproque est l'homothétie de rapport $\frac{1}{\lambda}$.

<!-- p. 11 -->
### Projecteurs ou projections

**Définition 5**

Soit $F_{1}$ et $F_{2}$ deux sous-espaces vectoriels supplémentaires de $E$. L'application :

$$
\begin{array}{r l r} {E = F_{1} \oplus F_{2}} & {\longrightarrow} & {E} \\ {x = x_{1} + x_{2}} & {\longmapsto} & {x_{1}} \end{array}
$$

est appelée projection (ou projecteur) sur $F_{1}$ parallèlement à $F_{2}$.

Remarque Une telle application est bien définie car tout vecteur x s'écrit de manière unique :

$$
x = x_{1} + x_{2} \quad \mathrm{avec} \quad (x_{1}, x_{2}) \in F_{1} \times F_{2}.
$$

![Figure](figures/appli-1-p11-2.jpg)

Ex. 21. Dans IR $^{3}$, les sous-espaces vectoriels :

$$
F_{1} = \operatorname{Vect} ((1, 0, 0)) \quad \text { et } \quad F_{2} = \operatorname{Vect} ((0, 1, 0), (0, 0, 1))
$$

sont supplémentaires et tout vecteur $(x,y,z)\in\mathbb{R}^{3}$ s'écrit de manière unique :

$$
(x, y, z) = \underbrace {(x , 0 , 0)}_{\in F_{1}} + \underbrace {(0 , y , z)}_{\in F_{2}}.
$$

Ainsi, la projection sur $F_{1}$ parallèlement à $F_{2}$ est l'application $\mathbb{R}^{3}\longrightarrow\mathbb{R}^{3}$ $(x,y,z)\longmapsto(x,0,0).$

Ex. 22. Dans le IR-espace vectoriel C, les applications :

$$
\begin{array}{ccc} \mathbb {C} & \longrightarrow & \mathbb {C} \\ z & \longmapsto & \operatorname{Re} z \end{array} \qquad \text {et} \qquad \begin{array}{ccc} \mathbb {C} & \longrightarrow & \mathbb {C} \\ z & \longmapsto & i \operatorname{Im} z \end{array}
$$

sont respectivement la projection sur le sous-espace IR parallèlement au sous-espace iIR et la projection sur le sous-espace iIR parallèlement au sous-espace IR

Ex. 23. Dans $E = \mathbb{R}^{\mathbb{R}}$, l'ensemble $\mathcal{P}$ des fonctions paires et l'ensemble $\mathcal{I}$ des fonctions impaires sont deux sous-espaces vectoriels supplémentaires (cf. exercice 1.3 de la page 26). Alors : - la projection $p$ sur $\mathcal{P}$ parallèlement à $\mathcal{I}$,

- la projection $q$ sur $\mathcal{I}$ parallèlement à $\mathcal{P}$,

sont respectivement données par :

$$
\begin{array}{cccc} p: & E & \longrightarrow & E \\ & f & \longmapsto & \left(x \mapsto \frac {f (x) + f (-x)}{2}\right) \end{array} \quad \text {et} \quad q: \quad \begin{array}{cccc} E & \longrightarrow & E \\ & f & \longmapsto & \left(x \mapsto \frac {f (x) - f (-x)}{2}\right). \end{array}
$$

### Remarques

- La projection sur $E$ parallèlement à $\{0\}$ est $\mathrm{Id}_E$.

- La projection sur $\{0\}$ parallèlement à $E$ est l'endomorphisme nul.

<!-- p. 12 -->
### Chapitre 22. Applications linéaires

Proposition 16

Soit $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires dans $E$ et $p$ le projecteur sur $F_1$ parallèlement à $F_2$. Alors :

- $p$ est linéaire (autrement dit, $p$ est un endomorphisme de $E$);

- $F_1 = \text{Im } p = \text{Ker}(p - \text{Id}_E) = \{x \in E : p(x) = x\}$;

- $F_2 = \text{Ker } p$.

Démonstration page 801

Remarque Si $p$ est le projecteur sur $F_{1}$ parallèlement à $F_{2}$, alors $q = \mathrm{Id}_{E} - p$ est le projecteur sur $F_{2}$ parallèlement à $F_{1}$. Les deux projecteurs $p$ et $q$ sont dits associés et l'on a :

$$
F_{1} = \operatorname{Im} p = \operatorname{Ker} q \qquad \text {et} \qquad F_{2} = \operatorname{Ker} p = \operatorname{Im} q.
$$

Ex. 24. Dans le IR-espace vectoriel C, les deux projecteurs suivants sont associés :

$$
\begin{array}{ccc} \mathbb {C} & \longrightarrow & \mathbb {C} \\ z & \longmapsto & \operatorname{Re} z \end{array} \qquad \text {et} \qquad \begin{array}{ccc} \mathbb {C} & \longrightarrow & \mathbb {C} \\ z & \longmapsto & i \operatorname{Im} z. \end{array}
$$

### Définition 6

Une application $p: E \to E$ est appelée projection ou projecteur s'il existe $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires dans $E$ tels que $p$ soit la projection sur $F_1$ parallèlement à $F_2$.

Proposition 17 (Caractérisation des projecteurs) \_\_\_\_

Soit $p: E \rightarrow E$ une application. Alors les assertions suivantes sont équivalentes :

(i) p est un projecteur ;

(ii) p est linéaire et $p \circ p = p$.

.Démonstration page 801

Principe de démonstration. Pour l'implication $(ii) \Rightarrow (i)$, il s'agit essentiellement de prouver que si p est linéaire et vérifie $p \circ p = p$ alors $E = \operatorname{Im} p \oplus \operatorname{Ker} p$.

Remarque Si $p \in \mathcal{L}(E)$ vérifie $p \circ p = p$, alors on a $E = \operatorname{Im} p \oplus \operatorname{Ker} p$ et $p$ est le projecteur sur $\operatorname{Im} p$ parallèlement à $\operatorname{Ker} p$. De plus, la décomposition de tout vecteur $x \in E$ selon cette somme directe est :

$$
x = \underbrace {p (x)}_{\in \operatorname{Im} p} + \underbrace {(x - p (x))}_{\in \operatorname{Ker} p}.
$$

<!-- p. 13 -->
### Symétries

**Définition 7**

Soit $F_{1}$ et $F_{2}$ deux sous-espaces vectoriels supplémentaires de $E$. L'application :

$$
E = F_{1} \oplus F_{2} \longrightarrow E
$$

$$
x = x_{1} + x_{2} \quad \longmapsto \quad x_{1} - x_{2}
$$

est appelée symétrie par rapport à $F_{1}$ parallèlement à $F_{2}$.

### Remarques

- Comme pour les projecteurs, une telle application est bien définie car tout vecteur $x$ s'écrit de manière unique $x = x_{1} + x_{2}$ avec $(x_{1}, x_{2}) \in F_{1} \times F_{2}$.

- Si $p$ est la projection sur $F_{1}$ parallèlement à $F_{2}$ alors on a, pour $x \in E$ :

$$
x_{1} - x_{2} = 2 x_{1} - \left(x_{1} + x_{2}\right) = 2 p (x) - x.
$$

Ainsi, une application $s: E \to E$ est la symétrie par rapport à $F_{1}$ parallèlement à $F_{2}$ si, et seulement si, $s = 2p - \mathrm{Id}_{E}$, ce qui s'écrit aussi $p = \frac{1}{2}(s + \mathrm{Id}_{E})$.

![Figure](figures/appli-1-p13-2.jpg)

Reprenons les exemples de sous-espaces vectoriels supplémentaires de la page 791 pour donner quelques exemples de symétries.

Ex. 25. Dans $\mathbb{R}^3$, la symétrie par rapport au sous-espace vectoriel $F_1 = \operatorname{Vect}\left((1,0,0)\right)$ parallèlement à $F_2 = \operatorname{Vect}\left((0,1,0),(0,0,1)\right)$ est l'application $\mathbb{R}^3 \longrightarrow \mathbb{R}^3$

$$
(x, y, z) \quad \longmapsto \quad (x,-y,-z).
$$

Ex. 26. Dans le IR-espace vectoriel C, la conjugaison est la symétrie par rapport à IR parallèlement à iIR.

Ex. 27. Dans $E = \mathbb{R}^{\mathbb{R}}$, la symétrie $s$ par rapport à $\mathcal{P}$, le sous-espace vectoriel des fonctions paires, parallèlement à $\mathcal{I}$, le sous-espace vectoriel des fonctions impaires, est donnée par :

$$
\begin{array}{cccc} s: & E & \longrightarrow & E \\ & f & \longmapsto & \big (x \mapsto f (-x) \big). \end{array}
$$

$f \longmapsto \big(x \mapsto f(-x)\big)$. **Proposition 18**

Soit $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires dans $E$ et $s$ la symétrie par rapport à $F_1$ parallèlement à $F_2$. Alors :

- $s$ est linéaire;

$$
\bullet \quad F_{1} = \operatorname{Ker} (s - \operatorname{Id}_{E}) = \left\{x \in E: s (x) = x \right\};
$$

$$
\bullet \quad F_{2} = \operatorname{Ker} (s + \operatorname{Id}_{E}) = \{x \in E: s (x) = -x \}.
$$

.Démonstration page 802.

Principe de démonstration.

Utiliser la relation $s = 2p - \mathrm{Id}_E$ entre $s$ et le projecteur $p$ sur $F_1$ parallèlement à $F_2$.

<!-- p. 14 -->
### Chapitre 22. Applications linéaires

### Définition 8

Une application $s: E \to E$ est appelée symétrie s'il existe $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires dans $E$ tels que $s$ soit la symétrie par rapport à $F_1$ parallèlement à $F_2$.

Proposition 19 (Caractérisation des symétries) \_\_\_\_

Soit $s: E \to E$ une application. Alors les assertions suivantes sont équivalentes :

(i) s est une symétrie ;

(ii) $s$ est linéaire et $s \circ s = \operatorname{Id}_E$.

.Démonstration page 802.

### Principe de démonstration.

Se déduit de la caractérisation des projecteurs, en utilisant le lien entre projecteur et symétrie.

Ex. 28. L'endomorphisme $s: \begin{array}{ccc}\mathbb{K}^{2} & \longrightarrow & \mathbb{K}^{2}\\ (x,y) & \longmapsto & (y,x) \end{array}$ vérifie $s\circ s = \mathrm{Id}_{\mathbb{K}^{2}}$ donc $s$ est une symétrie

de $\mathbb{K}^2$

Remarque Si $s \in \mathcal{L}(E)$ vérifie $s \circ s = \operatorname{Id}_{E}$, alors :

$$
E = \operatorname{Ker} (s - \operatorname{Id}_{E}) \oplus \operatorname{Ker} (s + \operatorname{Id}_{E})
$$

et $s$ est la symétrie par rapport à $\operatorname{Ker}(s - \operatorname{Id}_E)$ parallèlement à $\operatorname{Ker}(s + \operatorname{Id}_E)$.

Point méthode Pour montrer que deux sous-espaces vectoriels sont supplémentaires, il peut être efficace de montrer que ce sont les noyau et image d'un projecteur ou bien les noyaux de $s - \text{Id}$ et $s + \text{Id}$ où $s$ est une symétrie.

Ex. 29. La transposition $\tau: \mathcal{M}_{n}(\mathbb{K}) \longrightarrow \mathcal{M}_{n}(\mathbb{K})$ est linéaire et vérifie $\tau \circ \tau = \operatorname{Id}_{\mathcal{M}_{n}(\mathbb{K})}$ $M \longmapsto M^{T}$

donc $\tau$ est une symétrie de $\mathcal{M}_{n}(\mathbb{IK})$. De plus, on a :

- $\operatorname{Ker}\left(\tau -\operatorname{Id}_{\mathcal{M}_n(\mathbb{K})}\right) = \{M\in \mathcal{M}_n(\mathbb{K}):M^T = M\} = \mathcal{S}_n(\mathbb{K});$

- $\operatorname{Ker}\left(\tau +\operatorname{Id}_{\mathcal{M}_n(\mathbb{K})}\right) = \{M\in \mathcal{M}_n(\mathbb{K}):M^T = -M\} = \mathcal{A}_n(\mathbb{K}).$

On retrouve ainsi que $\mathcal{S}_{n}(\mathbb{K})$ et $\mathcal{A}_{n}(\mathbb{K})$ sont supplémentaires dans $\mathcal{M}_{n}(\mathbb{K})$.

**Corollaire 20**

Une symétrie $s$ est un automorphisme et $s^{-1} = s$.

Démonstration. Immédiat puisqu'une symétrie est linéaire et l'on a $s \circ s = Id_{E}$. ☐

<!-- p. 15 -->
## III Applications linéaires et familles de vecteurs

On considère dans cette partie un ensemble fini I.

### 1 Image d'une famille de vecteurs

## L1 p. 17, lignes 917-943
Principe de démonstration. Raisonner par analyse-synthèse à partir de la décomposition d'un vecteur $x = x_{1} + x_{2}$ avec $(x_{1}, x_{2}) \in E_{1} \times E_{2}$.

### Point méthode

- Pour définir une application linéaire sur $E$, il suffit de la définir sur deux sous-espaces vectoriels supplémentaires de $E$.

- Deux applications linéaires, définies sur $E$, sont égales dès qu'elles coïncident sur deux sous-espaces vectoriels supplémentaires de $E$.

Ex. 31. La proposition précédente permet de donner une caractérisation des projecteurs et symétries (qui aurait pu en être la définition). En effet, étant donné $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires de $E$, le projecteur sur $F_1$ parallèlement à $F_2$ est l'unique endomorphisme $p$ de $E$ tel que :

$$
\forall x \in F_{1} \quad p (x) = x \qquad \text { et } \qquad \forall x \in F_{2} \quad p (x) = 0,
$$

et la symétrie par rapport à $F_{1}$ parallèlement à $F_{2}$ est l'unique endomorphisme $s$ de $E$ tel que :

$$
\forall x \in F_{1} \quad s (x) = x \qquad \text {et} \qquad \forall x \in F_{2} \quad s (x) = -x.
$$

<!-- p. 18 -->
Proposition 28

Soit $u \in \mathcal{L}(E, F)$ et $b \in F$. Si l'ensemble $\mathcal{F}_b$ des solutions de l'équation linéaire $u(x) = b$ est non vide, alors on a:

## L1 p. 21, lignes 1114-1223
\* Comme u est linéaire, on a $u(0) = 0 \in F'$ donc $0 \in u^{-1}(F')$.

\* Soit $(x_{1}, x_{2}) \in u^{-1}(F')^{2}$ et $\lambda \in K$. On a alors $u(\lambda x_{1} + x_{2}) = \lambda u(x_{1}) + u(x_{2})$.

Étant donné que $\left(u(x_1), u(x_2)\right) \in F'^2$ et que $F'$ est un sous-espace vectoriel, on en déduit que $u(\lambda x_1 + x_2) \in F'$, c'est-à-dire $\lambda x_1 + x_2 \in u^{-1}(F')$.

Par suite, $u^{-1}(F')$ est un sous-espace vectoriel de E.

### Proposition 16

- Soit $(x,y)\in E^{2}$ et $\lambda\in\mathbb{K}$.

Écrivons $x = x_{1} + x_{2}$ et $y = y_{1} + y_{2}$ avec $\left((x_{1}, x_{2}), (y_{1}, y_{2})\right) \in (F_{1} \times F_{2})^{2}$.

On a alors $\lambda x + y = \underbrace{\lambda x_{1} + y_{1}}_{\in F_{1}} + \underbrace{\lambda x_{2} + y_{2}}_{\in F_{2}}$ donc :

$$
p (\lambda x + y) = \lambda x_{1} + y_{1} = \lambda p (x) + p (y)
$$

et ainsi p est linéaire.

- Soit $x \in F_1$. Alors la décomposition $x = x + 0$ avec $(x, 0) \in F_1 \times F_2$ montre que $x = p(x)$ ; on en déduit $F_1 \subset \{x \in E : p(x) = x\}$.

L'inclusion $\{x\in E:p(x)=x\}\subset\operatorname{Im}p$ étant évidente, on a $F_{1}\subset\operatorname{Im}p$.

Or, par définition, on a $\operatorname{Im} p \subset F_1$, donc :

$$
F_{1} = \operatorname{Im} p = \{x \in E: p (x) = x \}.
$$

Remarquons enfin que, pour $x \in E$, on a :

$$
x \in \operatorname{Ker} (p - \operatorname{Id}_{E}) \iff (p - \operatorname{Id}_{E}) (x) = 0 \iff p (x) - x = 0 \iff p (x) = x
$$

donc $\operatorname{Ker}(p-\operatorname{Id}_{E})=\{x\in E:p(x)=x\}$.

- Soit $x \in F_2$ ; on a $x = 0 + x$ avec $(0, x) \in F_1 \times F_2$ donc $p(x) = 0$ et ainsi $x \in \operatorname{Ker} p$. Réciproquement, soit $x \in \operatorname{Ker} p$. Écrivons $x = x_1 + x_2$ avec $(x_1, x_2) \in F_1 \times F_2$. On a $p(x) = 0$ ; or $p(x) = x_1$, donc $x_1 = 0$ et ainsi $x = x_2$, ce qui montre $x \in F_2$. Par suite, on a prouvé $F_2 = \operatorname{Ker} p$.

### Proposition 17

- Supposons que $p$ soit un projecteur. On a prouvé dans la proposition 16 de la page 792 que $p$ était linéaire. De plus, pour $x \in E$, on a $p(x) \in \operatorname{Im} p = \{y \in E : p(y) = y\}$ donc $p(p(x)) = p(x)$ et ainsi $p \circ p = p$.

- Supposons que $p$ soit linéaire et vérifie $p \circ p = p$.

\* Les ensembles Im p et Ker p sont des sous-espaces vectoriels de E.

\* Soit $y \in \operatorname{Ker} p \cap \operatorname{Im} p$. Comme $y \in \operatorname{Im} p$, il existe $x \in E$ tel que $y = p(x)$. De plus, comme $p \circ p = p$ et $y \in \operatorname{Ker} p$, on a :

$$
y = p (x) = (p \circ p) (x) = p (y) = 0
$$

donc $\operatorname{Ker} p \cap \operatorname{Im} p = \{0\}$.

\* Soit $x \in E$. On a alors :

$$
x = p (x) + \bigl (x - p (x) \bigr).\tag{*}
$$

$(*)$

Or $p(x) \in \operatorname{Im} p$ et l'on a $p(x - p(x)) = p(x) - (p \circ p)(x) = 0$ donc $x - p(x) \in \operatorname{Ker} p$. Ainsi, on a $x \in \operatorname{Im} p + \operatorname{Ker} p$ donc $E = \operatorname{Im} p + \operatorname{Ker} p$.

On en déduit que $E = \operatorname{Im} p \oplus \operatorname{Ker} p$, et la relation (\*) montre alors que l'application $x \mapsto p(x)$ est la projection sur $\operatorname{Im} p$ parallèlement à $\operatorname{Ker} p$. Donc $p$ est un projecteur.

<!-- p. 22 -->
Proposition 18 Notons $p$ le projecteur sur $F_{1}$ parallèlement à $F_{2}$. D'après la remarque de la page 793, on a $s = 2p - \mathrm{Id}_E$. Par conséquent :

- $s$ est linéaire en tant que combinaison linéaire d'applications linéaires;

- on a $p = \frac{1}{2} (s + \mathrm{Id}_E)$, et ainsi, en utilisant la proposition 16 de la page 792 :

$$
F_{1} = \operatorname{Ker} (p - \operatorname{Id}_{E}) = \operatorname{Ker} \left(\frac {1}{2} (s - \operatorname{Id}_{E})\right) = \operatorname{Ker} (s - \operatorname{Id}_{E});
$$

- de même :

$$
F_{2} = \operatorname{Ker} p = \operatorname{Ker} \left(\frac {1}{2} (s + \operatorname{Id}_{E})\right) = \operatorname{Ker} \left(s + \operatorname{Id}_{E}\right).
$$

### Proposition 19

- Supposons que $s$ soit une symétrie. On a déjà prouvé que $s$ était linéaire (cf. proposition 18 de la page 793). Montrons que l'on a $s \circ s = \mathrm{Id}_E$. Pour cela, considérons l'application $p = \frac{1}{2}(s + \mathrm{Id}_E)$. D'après la remarque de la page 793, $p$ est un projecteur, donc $p \circ p = p$ et ainsi :

$$
s \circ s = (2 p - \operatorname{Id}_{E}) \circ (2 p - \operatorname{Id}_{E}) = 4 (p \circ p) - 4 p + \operatorname{Id}_{E} = \operatorname{Id}_{E}.
$$

- Réciproquement, supposons que $s$ soit linéaire et vérifie $s \circ s = \mathrm{Id}_E$. Posons $p = \frac{1}{2}(s + \mathrm{Id}_E)$. Alors $p$ est une application linéaire en tant que combinaison linéaire d'applications linéaires. De plus, on a :

$$
p \circ p = \frac {1}{2} (s + \mathrm{Id}_{E}) \circ \frac {1}{2} (s + \mathrm{Id}_{E}) = \frac {1}{4} (s \circ s + 2 s + \mathrm{Id}_{E}) = \frac {1}{2} (s + \mathrm{Id}_{E}) = p
$$

donc p est un projecteur. Or $s = 2p - Id_{E}$ donc, toujours d'après la remarque de la page 793, on peut affirmer que s est une symétrie.

Proposition 24 Supposons $u$ injective. Soit $(e_i)_{i \in I}$ une famille libre; montrons que $\left(u(e_i)\right)_{i \in I}$ est libre. Soit $(\lambda_i)_{i \in I} \in \mathbb{K}^I$ tel que $\sum_{i \in I} \lambda_i u(e_i) = 0$. Puisque $u$ est linéaire, on a :

$$
u \left(\sum_{i \in I} \lambda_{i} e_{i}\right) = 0 \quad \text { donc } \quad \sum_{i \in I} \lambda_{i} e_{i} \in \operatorname{Ker} u.
$$

L'application $u$ étant injective, on a $\operatorname{Ker} u = \{0\}$, ce qui entraîne $\sum_{i \in I} \lambda_i e_i = 0$. La famille $(e_i)_{i \in I}$ étant libre, on en déduit que la famille $(\lambda_i)_{i \in I}$ est nulle, ce qui prouve que la famille $(u(e_i))_{i \in I}$ est libre.

## L2 p. 4, lignes 189-205
Théorème (Algèbre $\mathcal{L}(E)$) Soit $E$ un $\mathbb{K}$-espace vectoriel.

- Le quadruplet $(\mathcal{L}(E), +, \cdot, \circ)$ est une $\mathbb{K}$-algèbre d'élément neutre multiplicatif $1_{\mathcal{L}(E)} = \mathrm{Id}_E$, non commutative en général.

- $\mathrm{GL}(E)$ est le groupe des inversibles de l'anneau $\mathcal{L}(E): \quad \mathrm{U}(\mathcal{L}(E)) = \mathrm{GL}(E)$.

On omet souvent de noter le symbole $\circ$ de composition en notant $gf$ à la place de $g \circ f$ pour tous $f, g \in \mathcal{L}(E)$.

La loi produit de $\mathcal{L}(E)$ est la composition. Pour tous $f \in \mathcal{L}(E)$ et $n \in \mathbb{N}$, $f^n$ désigne donc $\mathrm{Id}_E$ si $n = 0$ et $f \circ \ldots \circ f$ ( $n$ termes) si $n \geqslant 1$. On définit ensuite les polynômes en $f$ de la même manière qu'on a défini les polynômes en $A$ pour une matrice carrée $A$. L'ensemble des polynômes en $f$ est noté $\mathbb{K}[f]$.

Comme dans tout anneau, deux formules importantes sont vraies dans $\mathcal{L}(E)$ :

$$
(f + g)^{n} = \sum_{k = 0}^{n} \binom {n} {k} f^{k} g^{n - k} \quad (\text {formule du binôme}) \qquad \text {et} \qquad f^{n} - g^{n} = (f - g) \sum_{k = 0}^{n - 1} f^{k} g^{n - k - 1}
$$

pour tous $f, g \in \mathcal{L}(E)$ QUI COMMUTENT. Il est essentiel que $f$ et $g$ commutent. Pour montrer que $(f + g)(f - g) = f^2 - g^2$ par exemple, il faut pouvoir simplifier $fg$ avec $gf$.

## L2 p. 9, lignes 458-657
(i) Par hypothèse, on peut se donner un isomorphisme $f$ de $E$ sur $F$ et une base finie $\mathcal{B}$ de $E$. Comme voulu, $f(\mathcal{B})$ est une base de $F$ d'après le théorème précédent.

(ii) Soient $E$ et $F$ deux $\mathbb{K}$ -espaces vectoriels de même dimension finie $n$. Nous allons montrer que $E$ est isomorphe à $\mathbb{K}^n$, $F$ le sera aussi par symétrie et $E$ et $F$ seront alors isomorphes tout court.

<!-- p. 17 -->
### 3 PROJECTEURS, SYMÉTRIES ET AU-DELÀ

### 3.1 PROJECTEURS, SYMÉTRIES

Définition (Projecteur et symétrie) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $F$ et $G$ deux sous-espaces vectoriels supplémentaires de $E$. Tout élément $x \in E$ s'écrit d'une et une seule manière comme la somme $x = f + g$ d'un élément $f \in F$ et d'un élément $g \in G$. Avec ces notations :

— l'application de E dans E qui à x associe f est appelée projection sur F parallèlement à G ou encore projecteur sur F de direction G,

— l'application de E dans E qui à x associe f - g est appelée symétrie par rapport à F parallèlement à G ou encore symétrie par rapport à F de direction G.

Dans les deux cas, F est appelé la base et G la direction de la projection ou de la symétrie.

On comprend mieux ces définitions sur quelques figures. Notons $p$ la projection sur $F$ parallèlement à $G$ et $s$ la symétrie par rapport à $F$ parallèlement à $G$.

![Figure](figures/appli-5-p17-1.jpg)

Exemple La projection de $\mathbb{R}^3$ par rapport à $F = \left\{(x,y,z) \in \mathbb{R}^3 \mid x + y + z = 0\right\}$ parallèlement à $G = \operatorname{Vect}\bigl((1,1,1)\bigr)$ est l'application linéaire canoniquement associée à la matrice $\frac{1}{3}\begin{pmatrix} 2 & -1 & -1 \\ -1 & 2 & -1 \\ -1 & -1 & 2 \end{pmatrix}$.

Démonstration Montrons d'abord que $F$ et $G$ sont supplémentaires dans $\mathbb{R}^{3}$, le reste en découlera. Soit $(x,y,z)\in\mathbb{R}^{3}$. Pour tous $(a,b,c)\in\mathbb{R}^{3}$ et $\lambda\in\mathbb{R}$ :

$$
\begin{array}{r c l} (x, y, z) = (a, b, c) + \lambda (1, 1, 1) & \Longleftrightarrow & \left\{ \begin{array}{cccccccc} a & & & & + & \lambda & = & x \\ & & b & & + & \lambda & = & y \\ & & & c & + & \lambda & = & z \\ a & + & b & + & c & & = & 0 \\ \end{array} \right. \\ & \Longleftrightarrow & \left\{ \begin{array}{ccccccc} a & & & + & \lambda & = & x \\ & b & & + & \lambda & = & y \\ & & c & + & \lambda & = & z \\ & & & \lambda & = & \frac {x + y + z}{3} & L_{4} \leftarrow \frac {1}{3} \left(L_{1} + L_{2} + L_{3} - L_{4}\right) \\ \end{array} \right. \\ & \Longleftrightarrow & (a, b, c) = \left(\frac {2 x - y - z}{3}, \frac {-x + 2 y - z}{3}, \frac {-x - y + 2 z}{3}\right) \text {et} \lambda = \frac {x + y + z}{3} \end{array}
$$

La supplémentarité de $F$ et $G$ dans $\mathbb{R}^3$ est ainsi démontrée, et comme le projeté de $(x,y,z)$ par rapport à $F$ parallèlement à $G$ est par définition le vecteur $(a,b,c)$, la projection cherchée est finalement l'application :

$$
(x, y, z) \longmapsto \left(\frac {2 x - y - z}{3}, \frac {-x + 2 y - z}{3}, \frac {-x - y + 2 z}{3}\right).
$$

Théorème (Propriétés des projecteurs et des symétries) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $F$ et $G$ deux sous-espaces vectoriels supplémentaires de $E$. On note $p$ la projection sur $F$ parallèlement à $G$ et $s$ la symétrie par rapport à $F$ parallèlement à $G$.

(i) Propriétés des projecteurs : p est un endomorphisme de E et $p^{2} = p$.

$$
F = \operatorname{Im} p = \operatorname{Ker} \left(p - \operatorname{Id}_{E}\right) = \left\{x \in E \mid p (x) = x \right\} \quad \text {et} \quad G = \operatorname{Ker} p.
$$

(ii) Propriétés des symétries : s est un automorphisme de E et $s^{2} = Id_{E}$, i.e. $s^{-1} = s$.

$$
F = \operatorname{Ker} \big (s - \operatorname{Id}_{E} \big) = \Big \{x \in E \mid s (x) = x \Big \} \qquad \text {et} \qquad G = \operatorname{Ker} \big (s + \operatorname{Id}_{E} \big) = \Big \{x \in E \mid s (x) = -x \Big \}.
$$

<!-- p. 18 -->
De façon plus générale, habituez-vous à l'idée que pour tous $f \in \mathcal{L}(E)$ et $\lambda \in \mathbb{K}$ :

$$
\operatorname{Ker} \big (f - \lambda \mathrm{Id}_{E} \big) = \Big \{x \in E \mid (f - \lambda \mathrm{Id}_{E}) (x) = 0_{E} \Big \} = \Big \{x \in E \mid f (x) = \lambda x \Big \}.
$$

Démonstration

(i) Par construction, $p$ est l'unique endomorphisme de $E$ pour lequel $p|_F = \mathrm{Id}_F$ et $p|_G = 0_{\mathcal{L}(G,E)}$.

Montrons que $p^2 = p$. Soit $x = f + g \in E$ avec $f \in F$ et $g \in G$. Aussitôt, $p(x) = f = f + 0_E$ avec $f \in F$ et $0_E \in G$, donc $p^2(x) = p(p(x)) = f = p(x)$.

Par définition de $p$, si on y réfléchit deux secondes : $\operatorname{Im} p \subset F \subset \left\{ x \in E \mid p(x) = x \right\} \subset \operatorname{Im} p$, donc les trois ensembles mentionnés sont égaux. L'égalité $G = \operatorname{Ker} p$ paraît tout aussi claire.

(ii) Par construction, $s$ est l'unique endomorphisme de $E$ pour lequel $s|_{F} = \mathrm{Id}_{F}$ et $s|_{G} = -\mathrm{Id}_{G}$. Pour le reste, à vous de jouer!

Théorème (Caractérisation algébrique des projecteurs) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $p:E\longrightarrow E$ une application. $p$ est un projecteur si et seulement si $p$ est linéaire et $p^{2}=p$.

Dans ce cas, Imp et Kerp sont supplémentaires dans E et p est la projection sur Imp parallèlement à Kerp. Concrètement, pour tout  $x \in E: \quad x = \underbrace{p(x)}_{\in \operatorname{Im} p} + \underbrace{x - p(x)}_{\in \operatorname{Ker} p}$.

Démonstration Nous n'avons plus qu'une implication à prouver. Faisons l'hypothèse que $p$ est linéaire et que $p^2 = p$ et montrons d'abord par analyse-synthèse que $E = \operatorname{Im} p \oplus \operatorname{Ker} p$. Soit $x \in E$.

- Analyse : Soient $i \in \text{Imp}$ et $k \in \text{Ker} p$ pour lesquels $x = i + k$. Aussitôt, $p(k) = 0_E$ et $i = p(t)$ pour un certain $t \in E$, donc $p(x) = p(i)$ par linéarité, puis $i = p(t) = p^2(t) = p(i) = p(x)$, et enfin $k = x - i = x - p(x)$.

- Synthèse : Posons $i = p(x)$ et $k = x - p(x)$. Clairement, $x = i + k$ et $i \in \operatorname{Im} p$. En outre, $x - p(x) \in \operatorname{Ker} p$ car $p(x - p(x)) = p(x) - p^2(x) = p(x) - p(x) = 0_E$.

Conclusion : $E = \operatorname{Im} p \oplus \operatorname{Ker} p$, et la décomposition de x cherchée est $x = p(x) + (x - p(x))$, donc en effet, $p(x)$ est le projeté de x sur $\operatorname{Im} p$ parallèlement à $\operatorname{Ker} p$ par définition des projections.

Exemple Pour tout $P = \sum_{k=0}^{+\infty} a_k X^k \in R[X]$, on pose $\tau(P) = a_2 X^2 + a_1 X + a_0$. L'application $\tau$ ainsi définie est le projecteur de R[X] sur $R_2[X]$ de direction $X^3 R[X]$. Par exemple: $\tau(X^4 - 4X^3 + X^2 + 1) = X^2 + 1$.

Démonstration D'après le théorème de la division euclidienne par $X^3$ : $\mathbb{R}[X] = X^3\mathbb{R}[X] \oplus \mathbb{R}_2[X]$, donc $\tau$ est l'unique endomorphisme de $\mathbb{R}[X]$ pour lequel $\tau|_{\mathbb{R}_2[X]} = \mathrm{Id}_{\mathbb{R}_2[X]}$ et $\tau|_{X^3\mathbb{R}[X]} = 0_{\mathcal{L}(X^3\mathbb{R}[X],\mathbb{R}[X])}$. À ce titre, c'est un projecteur.

![Figure](figures/appli-5-p18-1.jpg)

Les points fixes de $\tau$ sont exactement les polynômes de degré au plus 2, donc $\operatorname{Im} \tau = \mathbb{R}_2[X]$. Enfin, $\operatorname{Ker} \tau$ est constitué des ceux dont les trois premiers coefficients sont nuls, i.e. qu'on peut factoriser par $X^3$, donc $\operatorname{Ker} \tau = X^3\mathbb{R}[X]$.

Théorème (Caractérisation algébrique des symétries) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $s:E\longrightarrow E$ une application.

s est une symétrie si et seulement si s est linéaire et $s^{2} = Id_{E}$.

Dans ce cas, $\operatorname{Ker}\left(s-\operatorname{Id}_{E}\right)$ et $\operatorname{Ker}\left(s+\operatorname{Id}_{E}\right)$ sont supplémentaires dans E et s est la symétrie par rapport à $\operatorname{Ker}\left(s-\operatorname{Id}_{E}\right)$ parallèlement à $\operatorname{Ker}\left(s+\operatorname{Id}_{E}\right)$.

Démonstration Nous n'avons plus qu'une implication à prouver. Faisons l'hypothèse que $s$ est linéaire et que $s^2 = \mathrm{Id}_E$ et montrons d'abord par analyse-synthèse que $E = \mathrm{Ker}(s - \mathrm{Id}_E) \oplus \mathrm{Ker}(s + \mathrm{Id}_E)$. Soit $x \in E$.

- Analyse : Soient $x^{+} \in \text{Ker}(s - \text{Id}_{E})$ et $x^{-} \in \text{Ker}(s + \text{Id}_{E})$ pour lesquels $x = x^{+} + x^{-}$. Aussitôt, $s(x^{+}) = x^{+}$

et $s(x^{-}) = -x^{-}$, donc $s(x) = x^{+} - x^{-}$, donc $x^{+} = \frac{x + s(x)}{2}$ et $x^{-} = \frac{x - s(x)}{2}$.

- Synthèse: Posons $x^{+} = \frac{x + s(x)}{2}$ et $x^{-} = \frac{x - s(x)}{2}$. Ainsi $x = x^{+} + x^{-}$, et $x^{+} \in \operatorname{Ker}(s - \operatorname{Id}_{E})$ car:

$s(x^{+}) = s\left(\frac{x + s(x)}{2}\right) = \frac{s(x) + s^{2}(x)}{2} = \frac{x + s(x)}{2} = x^{+}. \quad \text{On montre de même que } x^{-} \in \operatorname{Ker}(s + \operatorname{Id}_{E}).$

<!-- p. 19 -->
Conclusion : $E = \text{Ker}(s - \text{Id}_E) \oplus \text{Ker}(s + \text{Id}_E)$, et la décomposition de x cherchée est $x = \frac{x + s(x)}{2} + \frac{x - s(x)}{2}$, donc en effet, $\frac{x + s(x)}{2} - \frac{x - s(x)}{2} = s(x)$ est le symétrique de x par rapport à $\text{Ker}(s - \text{Id}_E)$ parallèlement à $\text{Ker}(s + \text{Id}_E)$.

Exemple La transposition $M \stackrel{t}{\longmapsto} M^{\top}$ est une symétrie de $\mathcal{M}_{n}(\mathbb{K})$, en l'occurrence par rapport à $\mathcal{S}_{n}(\mathbb{K})$ parallèlement à $\mathcal{A}_{n}(\mathbb{K})$.

En particulier : $\mathcal{M}_{n}(\mathbb{K})=\mathcal{S}_{n}(\mathbb{K})\oplus\mathcal{A}_{n}(\mathbb{K}).$

Démonstration La linéarité de $t$ est connue $\operatorname{ett}^{2} = \operatorname{Id}_{\mathcal{M}_{n}(\mathbb{K})}$, donc $t$ est une symétrie et les égalités $\operatorname{Ker}\left(t - \operatorname{Id}_{\mathcal{M}_{n}(\mathbb{K})}\right) = \mathcal{S}_{n}(\mathbb{K})$ et $\operatorname{Ker}\left(t + \operatorname{Id}_{\mathcal{M}_{n}(\mathbb{K})}\right) = \mathcal{A}_{n}(\mathbb{K})$ sont immédiates.

![Figure](figures/appli-5-p19-1.jpg)

Exemple L'application $\sigma$ qui associe à toute fonction $f: \mathbb{R} \longrightarrow \mathbb{R}$ la fonction $x \longmapsto f(-x)$ est une symétrie de $\mathbb{R}^{\mathbb{R}}$, en l'occurrence par rapport à l'ensemble $\mathscr{P}$ des fonctions paires parallèlement à l'ensemble $\mathscr{I}$ des fonctions impaires.

En particulier :

$$
\mathbb {R}^{\mathbb {R}} = \mathscr {P} \oplus \mathscr {I}.
$$

Démonstration La linéarité de $\sigma$ est claire, de même que la relation $\sigma^2 = \mathrm{Id}_{\mathbb{R}^{\mathbb{R}}}$, donc $\sigma$ est une symétrie et les égalités $\operatorname{Ker}\left(\sigma - \mathrm{Id}_{\mathbb{R}^{\mathbb{R}}}\right) = \mathscr{P}$ et $\operatorname{Ker}\left(\sigma + \mathrm{Id}_{\mathbb{R}^{\mathbb{R}}}\right) = \mathscr{I}$ découlent aisément de la définition de $\sigma$.

Le dernier résultat du paragraphe se comprend bien sur la figure, je vous laisse y réfléchir.

### Théorème (Lien projecteur/symétrie)

Soient $E$ un $\mathbb{K}$ -espace vectoriel et $F$ et $G$ deux sous-espaces vectoriels supplémentaires de $E$. On note $p$ la projection sur $F$ parallèlement à $G$, $p'$ la projection sur $G$ parallèlement à $F$ et $s$ la symétrie par rapport à $F$ parallèlement à $G$. Dans ces conditions :

$$
p + p^{\prime} = \mathrm{Id}_{E}, \qquad p \circ p^{\prime} = p^{\prime} \circ p = 0_{\mathcal {L} (E)} \qquad \mathrm{et} \qquad p = \frac {s + \mathrm{Id}_{E}}{2}.
$$

![Figure](figures/appli-5-p19-3.jpg)

### 3.2 LE LEMME DE DÉCOMPOSITION DES NOYAUX

Définition-théorème (Polynômes annulateurs d'un endomorphisme) Soient $E$ un $\mathbb{K}$ -espace vectoriel et $f \in \mathcal{L}(E)$. On appelle polynôme annulateur de $f$ tout polynôme $P \in \mathbb{K}[X]$ pour lequel $P(f) = 0_{\mathcal{L}(E)}$.

Par exemple, les projecteurs sont annulés par $X^2 - X = X(X - 1)$ et les symétries par $X^2 - 1 = (X - 1)(X + 1)$. Cette factorisation fait étrangement écho aux décompositions $E = \operatorname{Ker} p \oplus \operatorname{Ker}(p - \operatorname{Id}_E)$ et $E = \operatorname{Ker}(s - \operatorname{Id}_E) \oplus \operatorname{Ker}(s + \operatorname{Id}_E)$ du paragraphe précédent. Serait-ce un hasard? Non, bien sûr! Le lemme de décomposition des noyaux offre un cadre général à ce type de résultat. Officiellement, ce théorème relève du programme de MP.

Commençons cela dit par quelques précisions sur les notations. Soient $E$ un $\mathbb{K}$ -espace vectoriel, $f \in \mathcal{L}(E)$ et $x \in E$. Rappelons tout d'abord que la composition fait office de produit dans l'anneau $\mathcal{L}(E)$.

— f est un endomorphisme de E, donc $P(f)$ est aussi.

— $P(f)(x)$ est l'image du vecteur $x$ de $E$ par l'endomorphisme $P(f)$, c'est donc aussi un vecteur de $E$.

— La notation $P(f(x))$ n'a aucun sens en revanche, car $f(x)$ est un vecteur de $E$ et on ne sait pas le multiplier par lui-même pour calculer ses puissances dans un espace vectoriel abstrait.

— L'application $P \longmapsto P(f)$ est un morphisme d'algèbres de K[X] dans $\mathbb{K}[f] \subset \mathcal{L}(E)$, donc si Q est un autre polynôme de K[X], alors $(PQ)(f) = P(f) \circ Q(f)$. Produit polynomial d'un côté, composition de l'autre. Cette relation montre en passant que $P(f)$ et $Q(f)$ commutent dans $\mathcal{L}(E)$ car P et Q commutent dans K[X].

<!-- p. 20 -->
Théorème (Lemme de décomposition des noyaux) Soient $E$ un $\mathbb{K}$ -espace vectoriel, $f \in \mathcal{L}(E)$ et $P_1, \ldots, P_r \in \mathbb{K}[X]$ des polynômes premiers entre eux deux à deux. Alors :

$$
\operatorname{Ker} (P_{1} \dots P_{r}) (f) = \bigoplus_{i = 1}^{r} \operatorname{Ker} P_{i} (f).
$$

En particulier, si $P_{1}\ldots P_{r}$ annule f, c'est E lui-même qui se trouve décomposé : $E = \operatorname{Ker} P_{1}(f) \oplus \ldots \oplus \operatorname{Ker} P_{r}(f)$.

### Démonstration

- Focalisons-nous d'abord sur le cas de deux polynômes. Par hypothèse, $P_{1} \wedge P_{2} = 1$ donc $U_{1}P_{1} + U_{2}P_{2} = 1$ pour certains $U_{1}, U_{2} \in \mathbb{K}[X]$. Le théorème est entièrement dans cette relation de Bézout!

Montrons que $\operatorname{Ker} P_1(f) + \operatorname{Ker} P_2(f) \subset \operatorname{Ker}(P_1 P_2)(f)$. Par symétrie des rôles de $P_1$ et $P_2$, il nous suffit d'ailleurs de montrer que $\operatorname{Ker} P_1(f) \subset \operatorname{Ker}(P_1 P_2)(f)$. Or pour tout $x \in \operatorname{Ker} P_1(f)$ :

$$
(P_{1} P_{2}) (f) (x) = (P_{2} P_{1}) (f) (x) = P_{2} (f) \circ P_{1} (f) (x) = P_{2} (f) (0_{E}) = 0_{E}.
$$

Pour l'inclusion réciproque, soit $x \in \operatorname{Ker}(P_1P_2)(f)$. Après évaluation en $f$, la relation $U_1P_1 + U_2P_2 = 1$ devient $(U_1P_1)(f) + (U_2P_2)(f) = \operatorname{Id}_E$, puis après évaluation en $x: x = (U_1P_1)(f)(x) + (U_2P_2)(f)(x)$. Or $P_1(f)\big((U_2P_2)(f)(x)\big) = U_2(f) \circ (P_1P_2)(f)(x) = U_2(f)(0_E) = 0_E$, donc $(U_2P_2)(f)(x) \in \operatorname{Ker} P_1(f)$, et on montre de même que $(U_1P_1)(f) \in \operatorname{Ker} P_2(f)$.

Montrons enfin que $\operatorname{Ker} P_{1}(f)$ et $\operatorname{Ker} P_{2}(f)$ sont en somme directe. Pour tout $x \in \operatorname{Ker} P_{1}(f) \cap \operatorname{Ker} P_{2}(f)$, comme à l'instant : $x = (U_{1}P_{1})(f)(x) + (U_{2}P_{2})(f)(x) = U_{1}(f)(0_{E}) + U_{2}(f)(0_{E}) = 0_{E}$.

- Revenons maintenant au cas général et posons $Q_i = P_1 \ldots P_{i-1} P_{i+1} \ldots P_r$ pour tout $i \in [1, r]$. Comme nous allons le voir, $Q_1, \ldots, Q_r$ sont premiers entre eux DANS LEUR ENSEMBLE, donc $V_1 Q_1 + \ldots + V_r Q_r = 1$ pour certains $V_1, \ldots, V_r \in \mathbb{K}[X]$. Le lemme se démontre alors avec $r$ polynômes comme on l'a prouvé avec deux.

Pour montrer que $Q_1 \wedge \ldots \wedge Q_r = 1$, observons d'abord que $P_i$ est premier à $P_1, \ldots, P_{i-1}, P_{i+1}, \ldots, P_r$ pour tout $i \in [[1, r]]$, donc à leur produit $Q_i$. Supposons $Q_1 \wedge \ldots \wedge Q_r \neq 1$ par l'absurde. Nous pouvons ainsi nous donner un diviseur irréductible $D$ de ce PGCD. En particulier, $D$ divise $Q_1$, donc $D$ divise $P_i$ pour un certain $i \in [[2, r]]$. Cela dit, $D$ divise $Q_i$ et $P_i \wedge Q_i = 1$, donc $D$ divise 1, mais cela contredit l'irréductibilité de $D$.

Exemple Nous n'avons pas encore étudié les équations différentielles linéaires, mais le lemme de décomposition des noyaux est plein de promesses dans ce cadre. Intéressons-nous par exemple à l'équation différentielle $y'' - 3y' + 2y = 0$ d'inconnue $y: \mathbb{R} \longrightarrow \mathbb{R}$ deux fois dérivable. La relation $y'' = 3y' - 2y$ montre que toute solution est mieux que deux fois dérivable. En effet, si $y$ est solution, $3y' - 2y$ est dérivable, donc $y'' = 3y' - 2y$ aussi, donc $y$ est trois fois dérivable, donc $3y' - 2y$ est deux fois dérivable, donc $y'' = 3y' - 2y$ aussi, donc $y$ est quatre fois dérivable... Par récurrence, $y$ est de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$.

Notons à présent $E$ le $\mathbb{R}$ -espace vectoriel $\mathcal{C}^{\infty}(\mathbb{R},\mathbb{R})$ et $D$ l'endomorphisme $y\longmapsto y'$ de $E$. L'application $y\longmapsto y''-3y'+2y$ n'est alors rien d'autre qu'un polynôme en $D$, à savoir $D^{2}-3D+2\mathrm{Id}_{E}=(D-\mathrm{Id}_{E})(D-2\mathrm{Id}_{E})$, et son noyau est l'ensemble des solutions de l'équation différentielle étudiée. Les polynômes $X-1$ et $X-2$ étant premiers entre eux, le lemme de décomposition des noyaux montre que: $\operatorname{Ker}\left(D^{2}-3D+2\mathrm{Id}_{E}\right)=\operatorname{Ker}\left(D-\mathrm{Id}_{E}\right)\oplus\operatorname{Ker}\left(D-2\mathrm{Id}_{E}\right)$, i.e. que:

$$
\left\{y \in E \mid y^{\prime \prime} - 3 y^{\prime} + 2 y = 0 \right\} = \left\{y \in E \mid y^{\prime} - y = 0 \right\} \oplus \left\{y \in E \mid y^{\prime} - 2 y = 0 \right\}.
$$

En d'autres termes, pour résoudre l'équation différentielle $y'' - 3y' + 2y = 0$ d'ordre 2, il suffit de savoir résoudre deux équations différentielles d'ordre 1, en l'occurrence $y' - y = 0$ et $y' - 2y = 0$. Vous qui résolvez quotidiennement ce genre d'équations différentielles dans les autres disciplines, vous ne devriez pas être surpris. Vous savez bien que :

$$
\operatorname{Ker} \left(D - \operatorname{Id}_{E}\right) = \operatorname{Vect} \left(x \longmapsto \mathrm{e}^{x}\right), \quad \operatorname{Ker} \left(D - 2 \operatorname{Id}_{E}\right) = \operatorname{Vect} \left(x \longmapsto \mathrm{e}^{2 x}\right) \quad \text {et} \quad \operatorname{Ker} \left(D^{2} - 3 D + 2 \operatorname{Id}_{E}\right) = \operatorname{Vect} \left(x \longmapsto \mathrm{e}^{x}, x \longmapsto \mathrm{e}^{2 x}\right).
$$

### 4 FORMES LINÉAIRES ET HYPERPLANS

Rappelons pour commencer qu'une forme linéaire n'est jamais qu'une application linéaire à valeurs dans K.

Définition-théorème (Dual d'un espace vectoriel) Soient $E$ un $\mathbb{K}$ -espace vectoriel. Le $\mathbb{K}$ -espace vectoriel $\mathcal{L}(E, \mathbb{K})$ des formes linéaires de $E$ est appelé le dual de $E$ et noté $E^{\star}$.

Si $E$ est de dimension finie $n$, alors pour toute base $(e_{1},\ldots,e_{n})$ de $E$, la famille $(e_{1}^{\star},\ldots,e_{n}^{\star})$ des formes coordonnées associée est une base de $E^{\star}$ appelée la base duale de $(e_{1},\ldots,e_{n})$. En particulier, $\dim E^{\star}=\dim E$.

## L3 p. 9, lignes 452-699
Soit $\lambda\in\mathbb{K}$. L'endomorphisme $\lambda$ Id $_{E}$ est appelée homothétie de rapport $\lambda$.

### Remarques

- Une homothétie commute avec tout endomorphisme.

- Si $\lambda \neq 0$ alors l'homothétie de rapport $\lambda$ est un automorphisme dont la réciproque est l'homothétie de rapport $\frac{1}{\lambda}$.

### Projecteurs ou projections

**Définition 4**

Étant donné $F_{1}$ et $F_{2}$ deux sous-espaces vectoriels supplémentaires de E, l'application :

$$
\begin{array}{ccc} E = F_{1} \oplus F_{2} & \longrightarrow & E \\ x = x_{1} + x_{2} & \longmapsto & x_{1} \end{array}
$$

est appelée projection (ou projecteur) sur $F_{1}$ parallèlement à $F_{2}$.

Remarque Une telle application est bien définie car tout vecteur x s'écrit de manière unique $x = x_{1} + x_{2}$ avec $(x_{1}, x_{2}) \in F_{1} \times F_{2}$.

![Figure](figures/appli-p9-5.jpg)

<!-- p. 10 -->

Ex. 19. Dans IR $^{3}$, les sous-espaces vectoriels :

$$
F_{1} = \operatorname{Vect} ((1, 0, 0)) \quad \text { et } \quad F_{2} = \operatorname{Vect} ((0, 1, 0), (0, 0, 1))
$$

sont supplémentaires et tout vecteur $(x,y,z)\in\mathbb{R}^{3}$ s'écrit de manière unique :

$$
(x, y, z) = \underbrace {(x , 0 , 0)}_{\in F_{1}} + \underbrace {(0 , y , z)}_{\in F_{2}}.
$$

Ainsi, la projection sur $F_{1}$ parallèlement à $F_{2}$ est l'application $\mathbb{R}^{3}\longrightarrow\mathbb{R}^{3}$ $(x,y,z)\longmapsto(x,0,0).$

Ex. 20. Dans le IR-espace vectoriel C, l'application Re : C → C est la projection
z ↦ Re z

sur le sous-espace IR parallèlement au sous-espace iIR.

Ex. 21. Dans $E = \mathbb{R}^{\mathbb{R}}$, l'ensemble $\mathcal{P}$ des fonctions paires et l'ensemble $\mathcal{I}$ des fonctions impaires sont deux sous-espaces vectoriels supplémentaires (cf. exercice 1.3). Alors :

- la projection $p$ de $E$ sur $\mathcal{P}$ parallèlement à $\mathcal{I}$,

- la projection $q$ de $E$ sur $\mathcal{I}$ parallèlement à $\mathcal{P}$,

sont respectivement données par :

$$
\begin{array}{cccc} p: & E & \longrightarrow & E \\ & f & \longmapsto & \left(x \mapsto \frac {f (x) + f (-x)}{2}\right) \end{array} \quad \text {et} \quad q: \quad \begin{array}{cccc} E & \longrightarrow & E \\ & f & \longmapsto & \left(x \mapsto \frac {f (x) - f (-x)}{2}\right). \end{array}
$$

### Remarques

- La projection sur $E$ parallèlement à $\{0\}$ est l'identité.

- La projection sur $\{0\}$ parallèlement à $E$ est l'endomorphisme nul.

**Proposition 12**

Soit $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires dans $E$ et $p$ le projecteur sur $F_1$ parallèlement à $F_2$. Alors :

- $p$ est linéaire (autrement dit, $p$ est un endomorphisme de $E$ );

$$
\bullet \quad F_{1} = \operatorname{Im} p = \operatorname{Ker} (p - \operatorname{Id}_{E}) = \left\{x \in E: p (x) = x \right\};
$$

- $F_{2} = \mathrm{Ker} p$.

-Démonstration page 891.

Remarque Si $p$ est le projecteur sur $F_{1}$ parallèlement à $F_{2}$, alors $q = \mathrm{Id}_{E} - p$ est le projecteur sur $F_{2}$ parallèlement à $F_{1}$. Les deux projecteurs $p$ et $q$ sont dits associés et l'on a :

$$
F_{1} = \operatorname{Im} p = \operatorname{Ker} q \qquad \text {et} \qquad F_{2} = \operatorname{Ker} p = \operatorname{Im} q.
$$

**Définition 5**

Une application $p: E \to E$ est appelée projection ou projecteur s'il existe $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires dans $E$ tels que $p$ soit la projection sur $F_1$ parallèlement à $F_2$.

<!-- p. 11 -->
**Proposition 13 (Caractérisation des projecteurs)**

Soit $p: E \to E$ une application. Alors les assertions suivantes sont équivalentes :

(i) p est un projecteur ;

(ii) $p$ est linéaire et $p \circ p = p$.

Démonstration page 891

### Principe de démonstration.

Pour l'implication $(ii) \Rightarrow (i)$, il faut essentiellement prouver que $E = \operatorname{Im} p \oplus \operatorname{Ker} p$.

Remarque Si $p$ est linéaire et vérifie $p \circ p = p$, alors on a $E = \operatorname{Im} p \oplus \operatorname{Ker} p$ et $p$ est le projecteur sur $\operatorname{Im} p$ parallèlement à $\operatorname{Ker} p$. De plus, la décomposition de tout vecteur $x \in E$ selon cette somme directe est :

$$
x = \underbrace {p (x)}_{\in \operatorname{Im} p} + \underbrace {(x - p (x))}_{\in \operatorname{Ker} p}.
$$

### Symétries

**Définition 6**

Étant donné $F_{1}$ et $F_{2}$ deux sous-espaces vectoriels supplémentaires de E, l'application :

$$
\begin{array}{ccc} E = F_{1} \oplus F_{2} & \longrightarrow & E \\ x = x_{1} + x_{2} & \longmapsto & x_{1} - x_{2} \end{array}
$$

est appelée symétrie par rapport à $F_{1}$ parallèlement à $F_{2}$.

### Remarques

- Comme pour les projecteurs, une telle application est bien définie car tout vecteur $x$ s'écrit de manière unique $x = x_{1} + x_{2}$ avec $(x_{1}, x_{2}) \in F_{1} \times F_{2}$.

- Si $p$ est la projection sur $F_{1}$ parallèlement à $F_{2}$ alors on a, pour $x \in E$ :

$$
x_{1} - x_{2} = 2 x_{1} - (x_{1} + x_{2}) = 2 p (x) - x.
$$

Ainsi, une application $s: E \to E$ est la symétrie par rapport $F_{1}$ parallèlement à $F_{2}$ si, et seulement si, $s = 2p - \mathrm{Id}_{E}$, c'est-à-dire si, et seulement si, l'application $\frac{1}{2}(s + \mathrm{Id}_{E})$ est la projection sur $F_{1}$ parallèlement à $F_{2}$.

![Figure](figures/appli-p11-4.jpg)

$\mathbb{R}^{3}$

$F_{2} = \operatorname {Vect}\left((0,1,0),(0,0,1)\right)$

$F_{1} = \operatorname {Vect}\left((1,0,0)\right)$

$(x,y,z)\quad\longmapsto\quad(x,-y,-z).$

$\mathbb{R}^{3}\longrightarrow \mathbb{R}^{3}$

Reprenons les exemples de sous-espaces vectoriels supplémentaires de la page 880 pour donner quelques exemples de symétries.

Ex. 22. Dans $\mathbb{R}^3$, la symétrie par rapport au sous-espace vectoriel $F_1 = \operatorname{Vect}\left((1,0,0)\right)$ parallèlement à $F_2 = \operatorname{Vect}\left((0,1,0),(0,0,1)\right)$ est l'application $\mathbb{R}^3 \longrightarrow \mathbb{R}^3$

<!-- p. 12 -->
### Chapitre 23. Applications linéaires

Ex. 23. Dans le IR-espace vectoriel C, la conjugaison est la symétrie par rapport à IR parallèlement à iIR.

Ex. 24. Dans $E = \mathbb{R}^{\mathbb{R}}$, la symétrie $s$ par rapport à $\mathcal{P}$, le sous-espace vectoriel des fonctions paires, parallèlement à $\mathcal{I}$, le sous-espace vectoriel des fonctions impaires, est donnée par :

$$
\begin{array}{r c l} s: & E & \longrightarrow & E \\ & f & \longmapsto & \big (x \mapsto f (-x) \big). \end{array}
$$

**Proposition 14**

Soit $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires dans $E$ et $s$ la symétrie par rapport à $F_1$ parallèlement à $F_2$. Alors :

- $s$ est linéaire;

$$
\bullet \quad F_{1} = \operatorname{Ker} (s - \operatorname{Id}_{E}) = \left\{x \in E: s (x) = x \right\};
$$

$$
\bullet \quad F_{2} = \operatorname{Ker} (s + \operatorname{Id}_{E}) = \left\{x \in E: s (x) = -x \right\}.
$$

Démonstration page 892

### Principe de démonstration.

Utiliser la relation $s = 2p - \mathrm{Id}_E$ entre $s$ et le projecteur $p$ sur $F_1$ parallèlement à $F_2$.

### Définition 7

Une application $s: E \to E$ est appelée symétrie s'il existe $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires dans $E$ tels que $s$ soit la symétrie par rapport à $F_1$ parallèlement à $F_2$.

Proposition 15 (Caractérisation des symétries) \_\_\_\_

Soit $s: E \to E$ une application. Alors les assertions suivantes sont équivalentes :

(i) s est une symétrie ;

(ii) $s$ est linéaire et $s \circ s = \operatorname{Id}_E$.

.Démonstration page 892.

### Principe de démonstration.

Se déduit de la caractérisation des projecteurs, en utilisant le lien entre projecteur et symétrie.

Ex. 25. L'endomorphisme $s: \mathbb{K}^2 \longrightarrow \mathbb{K}^2$ vérifie $s \circ s = \mathrm{Id}_{\mathbb{K}^2}$ donc $s$ est une symétrie $(x, y) \longmapsto (y, x)$

de $\mathbb{IK}^2$

Remarque Si s est linéaire et vérifie $s \circ s = Id_{E}$, alors :

$$
E = \operatorname{Ker} (s - \operatorname{Id}_{E}) \oplus \operatorname{Ker} (s + \operatorname{Id}_{E})
$$

et $s$ est la symétrie par rapport à $\operatorname{Ker}(s - \operatorname{Id}_E)$ parallèlement à $\operatorname{Ker}(s + \operatorname{Id}_E)$.

Point méthode Pour montrer que deux sous-espaces vectoriels sont supplémentaires, il peut être efficace de montrer que ce sont les noyau et image d'un projecteur ou bien les noyaux de s - Id et $s + Id$ où s est une symétrie.

<!-- p. 13 -->
Ex. 26. La transposition $\tau: \mathcal{M}_n(\mathbb{K}) \longrightarrow \mathcal{M}_n(\mathbb{K})$ est linéaire et vérifie $\tau \circ \tau = \operatorname{Id}_{\mathcal{M}_n(\mathbb{K})}$ $M \longmapsto M^T$

donc $\tau$ est une symétrie de $\mathcal{M}_{n}(\mathbb{I}\mathsf{K})$. De plus, on a :

- $\operatorname{Ker}(\tau - \operatorname{Id}) = \{M \in \mathcal{M}_n(\mathbb{K}) : M^T = M\} = \mathcal{S}_n(\mathbb{K})$ ;

- $\operatorname{Ker}(\tau + \operatorname{Id}) = \{M \in \mathcal{M}_n(\mathbb{K}) : M^T = -M\} = \mathcal{A}_n(\mathbb{K})$.

On retrouve ainsi que $\mathcal{S}_{n}(\mathbb{K})$ et $\mathcal{A}_{n}(\mathbb{K})$ sont supplémentaires dans $\mathcal{M}_{n}(\mathbb{K})$.

### Çorollaire 16

Une symétrie $s$ est un automorphisme et $s^{-1} = s$.

Démonstration. Immédiat puisqu'une symétrie est linéaire et l'on a $s \circ s = \mathrm{Id}_E$.

### III Applications linéaires et familles de vecteurs

### 1 Image d'une famille de vecteurs

### Proposition 17

Soit $(e_i)_{i\in I}$ une famille d'éléments de $E$ et $u\in \mathcal{L}(E,F)$. Alors l'image par $u$ de $\mathrm{Vect}\left((e_i)_{i\in I}\right)$ est le sous-espace vectoriel de $F$ engendré par $\left(u(e_i)\right)_{i\in I}$.

## L3 p. 15, lignes 833-860
Point méthode

- Pour définir une application linéaire sur $E$, il suffit de la définir sur deux sous-espaces vectoriels supplémentaires de $E$.

Exo 23.6

- Deux applications linéaires, définies sur $E$, sont égales dès qu'elles coïncident sur deux sous-espaces vectoriels supplémentaires de $E$.

Ex. 29. La proposition précédente permet de donner une caractérisation des projecteurs et symétries (qui aurait pu en être la définition). En effet, étant donné deux $F_1$ et $F_2$ deux sous-espaces vectoriels supplémentaires de E, le projecteur sur $F_{1}$ parallèlement à $F_{2}$ est l'unique endomorphisme p de E tel que :

<!-- p. 16 -->
$$
\forall x \in F_{1} \quad p (x) = x \qquad \text { et } \qquad \forall x \in F_{2} \quad p (x) = 0,
$$

et la symétrie par rapport à $F_{1}$ parallèlement à $F_{2}$ est l'unique endomorphisme $s$ de $E$ tel que :

$$
\forall x \in F_{1} \quad s (x) = x \qquad \mathsf {e t} \qquad \forall x \in F_{2} \quad s (x) = -x.
$$

### V Formes linéaires et hyperplans

### 1 Formes linéaires

**Définition 8**

## L3 p. 21, lignes 1120-1231
$$
u (\lambda x_{1} + x_{2}) = \lambda u (x_{1}) + u (x_{2}).
$$

Étant donné que $u(x_1) \in F'$ et $u(x_2) \in F'$, et que $F'$ est un sous-espace vectoriel, on en déduit que $u(\lambda x_1 + x_2) \in F'$ donc $\lambda x_1 + x_2 \in u^{-1}(F')$.

Par suite, $u^{-1}(F')$ est un sous-espace vectoriel de E.

### Proposition 12

- Soit $(x,y)\in E^{2}$ et $\lambda\in\mathbb{K}$.

Écrivons $x = x_{1} + x_{2}$ et $y = y_{1} + y_{2}$ avec $\left((x_{1}, x_{2}), (y_{1}, y_{2})\right) \in (F_{1} \times F_{2})^{2}$.

On a alors $\lambda x + y = \underbrace{\lambda x_1 + y_1}_{\in F_1} + \underbrace{\lambda x_2 + y_2}_{\in F_2}$ donc :

$$
p (\lambda x + y) = \lambda x_{1} + y_{1} = \lambda p (x) + p (y)
$$

et ainsi p est linéaire.

- Soit $x \in F_1$. Alors la décomposition $x = x + 0$ avec $(x, 0) \in F_1 \times F_2$ montre que $x = p(x)$ ; on en déduit $F_1 \subset \{x \in E : p(x) = x\}$.

L'inclusion $\{x\in E:p(x) = x\} \subset \operatorname {Im}p$ étant évidente, on a :

$$
F_{1} \subset \{x \in E: p (x) = x \} \subset \operatorname{Im} p.
$$

Or, par définition, on a $\operatorname{Im} p \subset F_1$, donc :

$$
F_{1} = \operatorname{Im} p = \{x \in E: p (x) = x \}.
$$

Remarquons enfin que, par définition d'un noyau, on a $\operatorname{Ker}(p - \operatorname{Id}_E) = \{x \in E : p(x) = x\}$.

- Soit $x \in F_2$ ; on a $x = 0 + x$ avec $(0, x) \in F_1 \times F_2$ donc $p(x) = 0$ et ainsi $x \in \operatorname{Ker} p$. Réciproquement, soit $x \in \operatorname{Ker} p$. Écrivons $x = x_1 + x_2$ avec $(x_1, x_2) \in F_1 \times F_2$. On a $p(x) = 0$ ; or $p(x) = x_1$, donc $x_1 = 0$ et ainsi $x = x_2$, ce qui montre $x \in F_2$.

Par suite, on a prouvé $F_{2} = \operatorname{Ker} p$.

### Proposition 13

- Supposons que $p$ soit un projecteur. On a déjà prouvé que $p$ était linéaire. De plus, pour $x \in E$, on a $p(x) \in \operatorname{Im} p = \{y \in E : p(y) = y\}$ donc $p(p(x)) = p(x)$ et ainsi $p \circ p = p$.

- Supposons que $p$ soit linéaire et vérifie $p \circ p = p$.

\* Les ensembles Im p et Ker p sont des sous-espaces vectoriels de E.

\* Soit $y \in \operatorname{Ker} p \cap \operatorname{Im} p$.

Comme $y \in Imp$, il existe $x \in E$ tel que $y = p(x)$. De plus, comme $p \circ p = p$ et $y \in \operatorname{Ker} p$, on a :

$$
y = p (x) = (p \circ p) (x) = p (y) = 0
$$

donc $\operatorname{Ker} p \cap \operatorname{Im} p = \{0\}$.

\* Soit $x \in E$. On a alors :

$$
x = p (x) + \bigl (x - p (x) \bigr).\tag{*}
$$

$(*)$

Or $p(x) \in \operatorname{Im} p$ et l'on a $p(x - p(x)) = p(x) - (p \circ p)(x) = 0$ donc $x - p(x) \in \operatorname{Ker} p$. Ainsi, on a $x \in \operatorname{Im} p + \operatorname{Ker} p$ donc $E = \operatorname{Im} p + \operatorname{Ker} p$.

On en déduit que $E = \operatorname{Im} p \oplus \operatorname{Ker} p$, et la relation (\*) montre alors que l'application $x \mapsto p(x)$ est la projection sur $\operatorname{Im} p$ parallèlement à $\operatorname{Ker} p$. Donc $p$ est un projecteur.

<!-- p. 22 -->
Proposition 14 Notons $p$ le projecteur sur $F_{1}$ parallèlement à $F_{2}$. D'après la remarque de la page 881, on a $s = 2p - \mathrm{Id}_E$. Par conséquent :

- $s$ est linéaire en tant que combinaison linéaire d'applications linéaires;

- on a $p = \frac{1}{2} (s + \mathrm{Id}_E)$, et ainsi, en utilisant la proposition 12 de la page 880 :

$$
F_{1} = \mathrm{Ker} (p - \mathrm{Id}_{E}) = \mathrm{Ker} \left(\frac {1}{2} (s - \mathrm{Id}_{E})\right) = \mathrm{Ker} (s - \mathrm{Id}_{E});
$$

- de même :

$$
F_{2} = \operatorname{Ker} p = \operatorname{Ker} \left(\frac {1}{2} (s + \operatorname{Id}_{E})\right) = \operatorname{Ker} (s + \operatorname{Id}_{E}).
$$

### Proposition 15

- Supposons que $s$ soit une symétrie. On a déjà prouvé que $s$ était linéaire. Montrons que l'on a $s \circ s = \mathrm{Id}_E$. Pour cela, considérons l'application $p = \frac{1}{2} (s + \mathrm{Id}_E)$. D'après la remarque de la page 881, $p$ est un projecteur, donc $p \circ p = p$ et ainsi :

$$
s \circ s = (2 p - \operatorname{Id}_{E}) \circ (2 p - \operatorname{Id}_{E}) = 4 (p \circ p) - 4 p + \operatorname{Id}_{E} = \operatorname{Id}_{E}.
$$

- Réciproquement, supposons que $s$ soit linéaire et vérifie $s \circ s = \mathrm{Id}_E$. Posons $p = \frac{1}{2} (s + \mathrm{Id}_E)$. Alors $p$ est une application linéaire en tant que combinaison linéaire d'applications linéaires. De plus, on a :

$$
p \circ p = \frac {1}{2} (s + \mathrm{Id}_{E}) \circ \frac {1}{2} (s + \mathrm{Id}_{E}) = \frac {1}{4} (s \circ s + 2 s + \mathrm{Id}_{E}) = \frac {1}{2} (s + \mathrm{Id}_{E}) = p
$$

donc p est un projecteur. Or $s = 2p - Id_{E}$ donc, toujours d'après la remarque de la page 881, s est une symétrie.

Proposition 20 Supposons u injective. Soit $(e_{i})_{i\in I}$ une famille libre; montrons que $(u(e_{i}))_{i\in I}$ est libre. Soit $(\lambda_{i})_{i\in I}\in\mathbb{K}^{(I)}$ tel que $\sum_{i\in I}\lambda_{i}u(e_{i})=0$. Puisque u est linéaire, on a :

$$
u \left(\sum_{i \in I} \lambda_{i} e_{i}\right) = 0 \quad \text {donc} \quad \sum_{i \in I} \lambda_{i} e_{i} \in \operatorname{Ker} u.
$$

L'application $u$ étant injective, on a $\operatorname{Ker} u = \{0\}$, ce qui entraîne $\sum_{i \in I} \lambda_i e_i = 0$. La famille $(e_i)_{i \in I}$ étant libre, on en déduit que la famille $(\lambda_i)_{i \in I}$ est nulle, ce qui prouve que la famille $(u(e_i))_{i \in I}$ est libre.

## L8 p. 4, lignes 52-126
Théorème 17.14.— Caractérisation des applications linéaires injectives/surjectives
Soit E, F des K-espaces vectoriels et f ∈ L(E, F) une application linéaire de E vers F, alors

- $f: E \to F$ est surjective si et seulement si. Im $f = F$.

- $f: E \to F$ est injective si et seulement si. Ker $f = \{0_E\}$.

<!-- p. 5 -->
- La projection (ou projecteur) de $E$ sur $F$ parallèlement à $G$ est l'application, notée $p: E \to E$ définie par :

Pour tout $x \in E$ tel que $x = x_F + x_G$, $p(x) = x_F$.

La projection $p$ est un endomorphisme de $E$ qui vérifie

### Projecteurs, symétries, homothéties

Parmi les endomorphismes de $E$ certains sont de nature plus géométrique.

Proposition-Définition 17.15.— Soit E est un K-espace vectoriel,  $\lambda \in K$  un scalaire.

L'homothétie de rapport  $\lambda$  est l'application  $h : E \to E$  définie par :

Pour tout vecteur x de E,  $h(x) = \lambda \cdot x$.

Si  $\lambda \neq 0$, l'homothétie h est un automorphisme de E. Son automorphisme réciproque est l'homothétie de rapport  $\frac{1}{\lambda}$.

Proposition-Définition 17.16.— Soit E est un K-espace vectoriel. Soit F et G deux sous-espaces vectoriels supplémentaires de E, de sorte que tout vecteur  $x \in E$  se décompose, de manière unique, sous la forme  $x = x_{F} + x_{G}$, avec  $x_{F} \in F$  et  $x_{G} \in G$.

$$
p \circ p = p.
$$

- La symétrie de $E$ par rapport à $F$ parallèlement à $G$ est l'application, notée $s:E\to E$ définie par :

$$
x \in E
$$

Pour tout $x\in E$ tel que

$$
x = x_{F} + x_{G}, \quad s (x) = x_{F} - x_{G}.
$$

![Figure](figures/ev-appli-2-p5-2.jpg)

La symétrie $s$ est un automorphisme de $E$ qui vérifie

$$
s \circ s = i d_{E}.
$$

$$
f \in \mathcal {L} (E)
$$

**Proposition 17.17. — Caractérisation des projections —.** Soit $f\in\mathcal{L}(E)$ un endomorphisme. Alors

$f$ est un projecteur si et seulement si $f^2 = f$

L'application $f$ est alors le projecteur de $E$ sur $F = \operatorname{Im} f = \operatorname{Ker}(f - id_E)$, parallèlement à $G = \operatorname{Ker} f$.

### Proposition 17.18.— Caractérisation des symétries —. Soit $f \in \mathcal{L}(E)$ un endomorphisme. Alors

$f$ est une symétrie si et seulement si $f^2 = id_E$

L'application $f$ est alors la symétrie de $E$ par rapport à $F = \operatorname{Ker}(f - id_E)$ et parallèlement à $G = \operatorname{Ker}(f + id_E)$.

<!-- p. 9 -->
### Applications linéaires

### Reconnaître une application linéaire

Pour montrer qu'une application $f: E \to F$ entre $\mathbb{K}$ -espaces vectoriels est linéaire, on peut parfois utiliser les théorèmes d'opérations :

## L8 p. 11, lignes 287-349
- Adopter le point de vue application réciproque et montrer qu'il existe une application $g: F \to E$ telle que $g \circ f = id_E$ et $f \circ g = id_F$.

### Exemples d'applications linéaires

Montrer qu'un endomorphisme $f: E \to E$ est une homothétie et simple. Il s'agit de démontrer l'existence d'un sclaire $\lambda \in \mathbb{K}$ tel que $\forall x \in E, f(x) = \lambda \cdot x$. On peut même se contenter de prouver que pour chaque vecteur $x$ de $E$, $f(x)$ est colinéaire à $x$.

<!-- p. 12 -->
En revanche, démontrer qu'un endomorphisme est une symétrie ou une projection et déterminer le cas échéant ses éléments caractéristiques (base et direction) nécessite plus de travail.

☐ Méthode 17.11.— Comment caractériser une symétrie

Soit f dans $\mathcal{L}(E)$ un endomorphisme de E.

① Pour montrer que f est une symétrie, il s'agit de vérifier que $f \circ f = id_E$. Pour cela, on prend un vecteur x arbitraire dans E et on montre que $f(f(x)) = x$.

② Pour déterminer les éléments caractéristique de cette symétrie :

- déterminer l'ensemble F des vecteurs x de E tels que $f(x) = x$;

- déterminer l'ensemble G des vecteurs x de E tels que $f(x) = -x$.

③ On peut conclure que f est la symétrie de E par rapport à F parallèlement à G (avec $F \oplus G = E$).

☐ Méthode 17.12.— Comment caractériser un projecteur

Soit f dans $\mathcal{L}(E)$ un endomorphisme de $E$.

① Pour montrer que f est un projecteur, il s'agit de vérifier que $f \circ f = f$. Pour cela, on prend un vecteur x arbitraire dans $E$ et on montre que $f(f(x)) = f(x)$.

② Pour déterminer les éléments caractéristiques de $f$:

- déterminer le noyau Ker $f$;

- déterminer l'image $\operatorname{Im} f = \operatorname{Ker}(f - id_E)$.

③ On peut alors conclure que f est le projection de $E$ sur $\operatorname{Im} f$ parallèlement à $\operatorname{Ker} f$ (avec $\operatorname{Ker} f \oplus \operatorname{Im} f = E$).

### Mise en œuvre : exercice 17.13

Exemple : soit $Q(X) \in \mathbb{K}[X]$ un polynôme non nul. On définit l'application $f$ qui à tout polynôme $P(X)$ associe le polynôme $f(P(X))$ égal au reste dans la division euclidienne de $P(X)$ par le polynôme $Q(X)$. Montrer que l'application $f$ est un endomorphisme dans $\mathcal{L}(\mathbb{K}[X])$ et le caractériser.

0 L'application $f$ est bien définie de $\mathbb{K}[X]$ dans lui-même. Montrons qu'elle est linéaire.

Soit $P_{1}(X)$ et $P_{2}(X)$ deux polynômes dans $\mathbb{K}[X]$, $\lambda$ un scalaire.

On peut écrire les divisions euclidiennes suivantes : $P_1(X) = R_1(X) \cdot Q(X) + f(P_1(X))$ et $P_2(X) = R_2(X) \cdot Q(X) + f(P_2(X))$, avec deux polynômes $R_1(X)$ et $R_2(X)$. On en déduit : $(P_1 + \lambda \cdot P_2) = (R_1 + \lambda \cdot R_2) \cdot Q(X) + (f(P_1(X)) + \lambda \cdot f(P_2(X)))$. Le polynôme $(f(P_1(X)) + \lambda \cdot f(P_2(X)))$ est de degré strictement inférieur à celui de $Q(X)$. L'écriture précédente est exactement la division euclidienne du polynôme $(P_1 + \lambda \cdot P_2)$ par le polynôme $Q(X)$. Le reste est censé être égal par définition à : $f(P_1 + \lambda \cdot P_2)$, d'où : $f(P_1 + \lambda \cdot P_2) = f(P_1(X)) + \lambda \cdot f(P_2(X))$ et l'application $f$ est linéaire.

① Il est évident que pour tout polynôme $P(X)$ dans $\mathbb{K}[X]$, alors $\deg(f(P)) < \deg Q$ et donc: $f(f(P)) = f(P)$ car le quotient de $f(P)$ par $Q(X)$ est nul. L'application $f$ est un projecteur!
② On va déterminer le noyau et l'image du projecteur $f$ :

- Soit $P(X)$ dans $\operatorname{Ker} f$. Alors, $f(P(X)) = 0$, ce qui signifie que le reste dans la division euclidienne

<!-- p. 13 -->
Réciproquement, si $Q(X)$ divise $P(X)$, alors $f(P(X)) = 0$ et $P(X)$ appartient à $\operatorname{Ker} f$.

de $P(X)$ par $Q(X)$ ) est nul : le polynôme $P(X)$ est multiple de $Q(X)$.

Finalement, le noyau de $f$ est formé exclusivement des multiples de $Q(X):\operatorname{Ker}f = Q(X)\cdot \mathbb{K}[X]$.

- L'image Im $f$ est formé des polynômes de degrés strictement inférieurs à $\deg(Q)$ : cet espace est noté $\mathbb{K}_{\deg(Q)-1}[X]$

3 En conclusion, l'application $f$ est le projecteur de $\mathbb{K}[X]$ sur $\mathbb{K}_{\deg(Q)-1}[X]$ parallèlement à $Q(X)\cdot\mathbb{K}[X]$.

## L10 p. 37, lignes 718-783
- $\lambda = -1$, on retrouve la symétrie centrale.

Preuve que $f_{\lambda}$ est une application linéaire :

$$
f_{\lambda} (\alpha u + \beta v) = \lambda (\alpha u + \beta v) = \alpha (\lambda u) + \beta (\lambda v) = \alpha f_{\lambda} (u) + \beta f_{\lambda} (v).
$$

Projection.

Soient $E$ un $\mathbb{K}$ -espace vectoriel et $F$ et $G$ deux sous-espaces vectoriels supplémentaires dans $E$, c'est-à-dire $E = F \oplus G$. Tout vecteur $u$ de $E$ s'écrit de façon unique $u = v + w$ avec $v \in F$ et $w \in G$. La projection sur $F$ parallèlement à $G$ est l'application $p: E \to E$ définie par $p(u) = v$.

![Figure](figures/ev-dim-finie-appli-3-p37-2.jpg)

- Une projection est une application linéaire.

En effet, soient $u, u' \in E$, $\lambda, \mu \in \mathbb{K}$. On décompose $u$ et $u'$ en utilisant que $E = F \oplus G : u = v + w$, $u' = v' + w'$ avec $v, v' \in F$, $w, w' \in G$. Commençons par écrire

$$
\lambda u + \mu u^{\prime} = \lambda (v + w) + \mu (v^{\prime} + w^{\prime}) = (\lambda v + \mu v^{\prime}) + (\lambda w + \mu w^{\prime}).
$$

Comme $F$ et $G$ sont des un sous-espaces vectoriels de $E$, alors $\lambda v + \mu v' \in F$ et $\lambda w + \mu w' \in G$. Ainsi :

$$
p (\lambda u + \mu u^{\prime}) = \lambda v + \mu v^{\prime} = \lambda p (u) + \mu p (u^{\prime}).
$$

- Une projection $p$ vérifie l'égalité $p^2 = p$.

Note : $p^2 = p$ signifie $p \circ p = p$, c'est-à-dire pour tout $u \in E : p(p(u)) = p(u)$. Il s'agit juste de remarquer que si $v \in F$ alors $p(v) = v$ (car $v = v + 0$, avec $v \in F$ et $0 \in G$ ). Maintenant, pour $u \in E$, on a $u = v + w$ avec $v \in F$ et $w \in G$. Par définition $p(u) = v$. Mais alors $p(p(u)) = p(v) = v$. Bilan : $p \circ p(u) = v = p(u)$. Donc $p \circ p = p$.

<!-- p. 38 -->
### Exemple 25.

Nous avons vu que les sous-espaces vectoriels $F$ et $G$ de $\mathbb{R}^3$ définis par

$$
F = \left\{(x, y, z) \in \mathbb {R}^{3} \mid x - y - z = 0 \right\} \quad \text { et } \quad G = \left\{(x, y, z) \in \mathbb {R}^{3} \mid y = z = 0 \right\}
$$

sont supplémentaires dans $\mathbb{R}^{3}:\mathbb{R}^{3}=F\oplus G$ (exemple 18). Nous avions vu que la décomposition s'écrivait :

$$
(x, y, z) = (y + z, y, z) + (x - y - z, 0, 0).
$$

Si $p$ est la projection sur $F$ parallèlement à $G$, alors on a $p(x,y,z)=(y+z,y,z)$.

![Figure](figures/ev-dim-finie-appli-3-p38-1.jpg)

### Exemple 26.

Nous avons vu dans l'exemple 19 que l'ensemble des fonctions paires $\mathcal{P}$ et l'ensemble des fonctions impaires $\mathcal{I}$ sont des sous-espaces vectoriels supplémentaires dans $\mathcal{F}(\mathbb{R},\mathbb{R})$. Notons $p$ la projection sur $\mathcal{P}$ parallèlement à $\mathcal{I}$. Si $f$ est un élément de $\mathcal{F}(\mathbb{R},\mathbb{R})$, on a $p(f)=g$ où

$$
\begin{array}{r c l} g: \mathbb {R} & \to & \mathbb {R} \\ x & \mapsto & \frac {f (x) + f (-x)}{2}. \end{array}
$$

### 7.2. Autres exemples

1. La dérivation. Soient $E = \mathcal{C}^1(\mathbb{R},\mathbb{R})$ l'espace vectoriel des fonctions $f: \mathbb{R} \longrightarrow \mathbb{R}$ dérivables avec $f'$ continue et $F = \mathcal{C}^0(\mathbb{R},\mathbb{R})$ l'espace vectoriel des fonctions continues. Soit

$$
\begin{array}{r c l} d: \mathcal {C}^{1} (\mathbb {R}, \mathbb {R}) & \longrightarrow & \mathcal {C}^{0} (\mathbb {R}, \mathbb {R}) \\ f & \longmapsto & f^{\prime} \end{array}
$$

## L10 p. 40, lignes 944-974
<!-- p. 41 -->
Le noyau fournit une nouvelle façon d'obtenir des sous-espaces vectoriels.

### Exemple 29.

Un plan $\mathcal{P}$ passant par l'origine, d'équation $(ax + by + cz = 0)$, est un sous-espace vectoriel de $\mathbb{R}^3$. En effet, soit $f: \mathbb{R}^3 \to \mathbb{R}$ l'application définie par $f(x, y, z) = ax + by + cz$. Il est facile de vérifier que $f$ est linéaire, de sorte que $\operatorname{Ker} f = \left\{(x, y, z) \in \mathbb{R}^3 \mid ax + by + cz = 0\right\} = \mathcal{P}$ est un sous-espace vectoriel.

### Exemple 30.

Soient $E$ un $\mathbb{K}$ -espace vectoriel, $F$ et $G$ deux sous-espaces vectoriels de $E$, supplémentaires: $E = F \oplus G$. Soit $p$ la projection sur $F$ parallèlement à $G$. Déterminons le noyau et l'image de $p$.

![Figure](figures/ev-dim-finie-appli-3-p41-1.jpg)

Un vecteur $u$ de $E$ s'écrit d'une manière unique $u = v + w$ avec $v \in F$ et $w \in G$ et par définition $p(u) = v$.

- $\operatorname{Ker}(p) = G$ : le noyau de $p$ est l'ensemble des vecteurs $u$ de $E$ tels que $\nu = 0$, c'est donc $G$.

- $\operatorname{Im}(p) = F$. Il est immédiat que $\operatorname{Im}(p) \subset F$. Réciproquement, si $u \in F$ alors $p(u) = u$, donc $F \subset \operatorname{Im}(p)$. Conclusion :

$$
\operatorname{Ker} (p) = G \qquad \text {et} \qquad \operatorname{Im} (p) = F.
$$

Théorème 5 (Caractérisation des applications linéaires injectives).

Soient E et F deux K-espaces vectoriels et f une application linéaire de E dans F. Alors :

$$
f \text {injective} \iff \operatorname{Ker} (f) = \left\{0_{E} \right\}
$$
